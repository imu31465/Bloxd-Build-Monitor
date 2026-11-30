export const id = 34;
export const ids = [34];
export const modules = {
  9555: (ss, Qs, fs) => {
    var Ts = {
      "./nintendo/A.svg": 9563,
      "./nintendo/B.svg": 9572,
      "./nintendo/Down.svg": 9581,
      "./nintendo/Home.svg": 9588,
      "./nintendo/LB.svg": 9597,
      "./nintendo/LS.svg": 9601,
      "./nintendo/LT.svg": 9607,
      "./nintendo/Left.svg": 9611,
      "./nintendo/LeftStick.svg": 9616,
      "./nintendo/Menu.svg": 9623,
      "./nintendo/RB.svg": 9625,
      "./nintendo/RS.svg": 9631,
      "./nintendo/RT.svg": 9640,
      "./nintendo/Right.svg": 9647,
      "./nintendo/RightStick.svg": 9656,
      "./nintendo/Up.svg": 9661,
      "./nintendo/View.svg": 9666,
      "./nintendo/X.svg": 9668,
      "./nintendo/Y.svg": 9677,
      "./playstation/A.svg": 9685,
      "./playstation/B.svg": 9691,
      "./playstation/Down.svg": 9694,
      "./playstation/Home.svg": 9697,
      "./playstation/LB.svg": 9703,
      "./playstation/LS.svg": 9709,
      "./playstation/LT.svg": 9718,
      "./playstation/Left.svg": 9725,
      "./playstation/LeftStick.svg": 9730,
      "./playstation/Menu.svg": 9736,
      "./playstation/RB.svg": 9745,
      "./playstation/RS.svg": 9751,
      "./playstation/RT.svg": 9753,
      "./playstation/Right.svg": 9762,
      "./playstation/RightStick.svg": 9768,
      "./playstation/Up.svg": 9777,
      "./playstation/View.svg": 9786,
      "./playstation/X.svg": 9788,
      "./playstation/Y.svg": 9790,
      "./steamdeck/A.svg": 9799,
      "./steamdeck/B.svg": 9806,
      "./steamdeck/Down.svg": 9812,
      "./steamdeck/Home.svg": 9819,
      "./steamdeck/LB.svg": 9828,
      "./steamdeck/LS.svg": 9834,
      "./steamdeck/LT.svg": 9838,
      "./steamdeck/Left.svg": 9843,
      "./steamdeck/LeftStick.svg": 9845,
      "./steamdeck/Menu.svg": 9854,
      "./steamdeck/RB.svg": 9858,
      "./steamdeck/RS.svg": 9865,
      "./steamdeck/RT.svg": 9874,
      "./steamdeck/Right.svg": 9878,
      "./steamdeck/RightStick.svg": 9883,
      "./steamdeck/Up.svg": 9886,
      "./steamdeck/View.svg": 9894,
      "./steamdeck/X.svg": 9896,
      "./steamdeck/Y.svg": 9901,
      "./xbox/A.svg": 9904,
      "./xbox/B.svg": 9913,
      "./xbox/Down.svg": 9921,
      "./xbox/Home.svg": 9929,
      "./xbox/LB.svg": 9938,
      "./xbox/LS.svg": 9943,
      "./xbox/LT.svg": 9948,
      "./xbox/Left.svg": 9955,
      "./xbox/LeftStick.svg": 9958,
      "./xbox/Menu.svg": 9963,
      "./xbox/RB.svg": 9969,
      "./xbox/RS.svg": 9973,
      "./xbox/RT.svg": 9978,
      "./xbox/Right.svg": 9986,
      "./xbox/RightStick.svg": 9994,
      "./xbox/Up.svg": 9998,
      "./xbox/View.svg": 1e4,
      "./xbox/X.svg": 10004,
      "./xbox/Y.svg": 10006
    };

    function ws(ss) {
      var Qs = Ds(ss);
      return fs(Qs)
    }

    function Ds(ss) {
      if (!fs.o(Ts, ss)) {
        var Qs = new Error("Cannot find module '" + ss + "'");
        throw Qs.code = "MODULE_NOT_FOUND", Qs
      }
      return Ts[ss]
    }
    ws.keys = function() {
      return Object.keys(Ts)
    }, ws.resolve = Ds, ss.exports = ws, ws.id = 9555
  },
  10170: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => us,
      e: () => Ls,
      f: () => ds
    });
    var Ts = fs(53),
      ws = fs(5591),
      Ds = fs(1183),
      Ks = fs(1600),
      ls = fs(28),
      Fs = fs(4916),
      vs = fs(3178),
      Us = fs(1319),
      Hs = fs(3734),
      as = fs(2147),
      Bs = fs(2192),
      Os = fs(1260),
      As = fs(20),
      Ms = fs(1794),
      ys = fs(1165),
      es = fs.n(ys),
      ns = fs(10178),
      Ns = fs(10186),
      cs = fs(10193),
      Gs = fs(10077),
      Cs = fs(10195),
      ks = fs(4522),
      hs = (fs(10200), fs(1357));
    let Zs = null;

    function Ls() {
      return null !== Zs
    }

    function ds() {
      return "pad" === Zs
    }

    function ts() {
      return "inGame" === As.d.get("gameState") && !(0, Ms.j)()
    }

    function rs(ss) {
      return (0, Ns.u)(ss, Us.n, Ns.e, Ns.h, Ns.i)
    }
    const us = (0, Ts.memo)((function() {
      const {
        t: ss
      } = (0, Os.D)(), {
        userContext: Qs
      } = (0, Ds.e)(), [fs, As] = (0, Ts.useState)(null), [ys, Ls] = (0, Ts.useState)(null), ds = (0, Ts.useRef)(null), us = (0, Ts.useCallback)((ss => {
        ds.current = ss, Ls(ss)
      }), []), Is = (0, Ts.useRef)(0), ps = (0, Ts.useRef)(null), xs = (0, Ts.useRef)({
        x: 0,
        y: 0
      }), [qs, ms] = (0, Ts.useState)(0), is = (0, Ts.useMemo)((() => function(ss) {
        const Qs = [];
        for (let Ts = 0; Ts < Us.n; Ts++) {
          var fs;
          Qs.push(null !== (fs = ss[Ts]) && void 0 !== fs ? fs : null)
        }
        return Qs
      }((0, Hs.j)(Qs.getPlayerCosmetics().emote))), [Qs, qs]);
      (0, Bs.b)("cosmeticsUpdated", (ss => {
        ss.some((ss => ss.local && "emote" === ss.IQ)) && ms((ss => ss + 1))
      }));
      const Vs = (0, Ts.useRef)(!1),
        Es = (0, Ts.useCallback)((function(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          "pad" === ss && (0, cs.c)(), Vs.current = Qs, xs.current = {
            x: 0,
            y: 0
          }, us(null), As(ss)
        }), [us]),
        zs = (0, Ts.useCallback)((() => {
          As(null), us(null), xs.current = {
            x: 0,
            y: 0
          }
        }), [us]),
        Ys = (0, Ts.useCallback)((ss => {
          if (Date.now() < Is.current) return;
          const Qs = (0, vs.g)(ss),
            fs = !!Qs.holdUntilMove,
            Ts = fs ? 600 : Math.ceil(1e3 * Qs.animation.animation_length / vs.d) + 200;
          Is.current = Date.now() + Ts, ps.current = ss, as.gameBridge.send("playEmote", ss), as.gameBridge.send("applyTemporaryThirdPerson", fs ? {} : {
            durationMs: Ts
          })
        }), []);
      (0, Ks.f)("requestToggleEmoteWheel", (() => {
        null === fs ? ts() && Es("click") : zs()
      })), (0, Ks.f)("requestEmoteWheelHoldOpen", (() => {
        null === fs && ts() && Es((0, ns.d)() ? "hold" : "click")
      })), (0, Ks.f)("requestEmoteWheelPadOpen", (ss => {
        null !== fs || !ts() || (0, Gs.c)() || (0, Cs.o)() || Es("pad", ss)
      })), (0, Ks.f)("requestEmoteRepeatLast", (() => {
        if (null !== fs || !ts() || (0, Gs.c)() || (0, Cs.o)()) return;
        const ss = ps.current;
        null !== ss && is.includes(ss) ? Ys(ss) : Es("pad", !0)
      }));
      const gs = () => {
        const ss = ds.current,
          Qs = null !== ss ? is[ss] : null;
        null !== Qs && "pad" === fs && Date.now() < Is.current || (zs(), null !== Qs && Ys(Qs))
      };
      (0, Ks.f)("emoteWheelPadAim", (ss => {
        if ("pad" !== fs) return;
        const Qs = (0, Ns.F)(ss, Us.n, ds.current);
        us(null !== Qs && null !== is[Qs] ? Qs : null)
      })), (0, Ks.f)("requestEmoteWheelPadCommit", (ss => {
        "pad" !== fs || ss && Vs.current || gs()
      })), (0, Ks.f)("appManagerUpdated|activeInputDevice", (ss => {
        null !== fs && "pad" === fs !== ("gamepad" === ss) && zs()
      })), (0, Ts.useLayoutEffect)((() => (Zs = fs, (0, Fs.q)("emoteWheel", "pad" === fs), ls.k.oU(Fs.m), () => {
        Zs = null, (0, Fs.q)("emoteWheel", !1), ls.k.oU(Fs.m)
      })), [fs]), (0, Ks.f)("requestEmoteWheelHoldRelease", (() => {
        "hold" === fs && gs()
      })), (0, Ks.f)("requestEmoteWheelClose", (() => {
        null !== fs && zs()
      })), (0, Ks.f)("appManagerUpdated|gameState", (ss => {
        "inGame" !== ss && zs()
      }));
      const bs = () => {
        (0, Ms.j)() && zs()
      };
      if ((0, Ks.f)("appManagerUpdated|openEverythingMenuName", bs), (0, Ks.f)("appManagerUpdated|openInGameMenuName", bs), (0, Ks.f)("pointerLockUpdate", (ss => {
          ss || "hold" !== fs || zs()
        })), (0, Ts.useEffect)((() => {
          if (null === fs) return;
          const ss = ss => {
            "Escape" === ss.key && (ss.stopImmediatePropagation(), ss.preventDefault(), zs())
          };
          return document.addEventListener("keydown", ss, !0), () => {
            document.removeEventListener("keydown", ss, !0)
          }
        }), [fs, zs]), (0, ws.b)(!0, "click" === fs, "EmoteWheelOverlay"), (0, Ts.useEffect)((() => {
          if ("hold" === fs) return as.gameBridge.send("holdEmoteWheel", !0), () => {
            as.gameBridge.send("holdEmoteWheel", !1)
          }
        }), [fs]), (0, Ts.useEffect)((() => {
          if ("hold" !== fs) return;
          const ss = parseFloat(window.getComputedStyle(document.documentElement).fontSize),
            Qs = Ns.q * ss,
            Ts = Ns.o * ss,
            ws = ss => {
              let fs = xs.current.x + ss.movementX,
                ws = xs.current.y + ss.movementY;
              const Ds = Math.hypot(fs, ws);
              if (Ds > Qs) {
                const ss = Qs / Ds;
                fs *= ss, ws *= ss
              }
              xs.current = {
                x: fs,
                y: ws
              }, us(function(ss, Qs, fs, Ts) {
                if (Math.hypot(ss, Qs) < fs) return null;
                const ws = (0, Ns.w)(ss, Qs, Us.n);
                return null === Ts[ws] ? null : ws
              }(fs, ws, Ts, is))
            };
          return document.addEventListener("mousemove", ws), () => {
            document.removeEventListener("mousemove", ws)
          }
        }), [fs, is, us]), null === fs) return null;
      const Ws = "hold" === fs || "pad" === fs,
        Xs = null !== ys ? is[ys] : null,
        Rs = null !== Xs ? (0, vs.g)(Xs).displayName : ss("emotes:pickEmote");
      return (0, hs.jsx)("div", {
        className: es()("EmoteWheelOverlay", {
          EmoteWheelOverlayPad: "pad" === fs
        }),
        onMouseDown: ss => {
          ss.target === ss.currentTarget && zs()
        },
        children: (0, hs.jsxs)("div", {
          className: "EmoteWheel",
          style: {
            width: 2 * Ns.q + "rem",
            height: 2 * Ns.q + "rem"
          },
          children: [(0, hs.jsxs)("svg", {
            className: "EmoteWheelSvg",
            viewBox: `0 0 ${Ns.k} ${Ns.k}`,
            children: [is.map(((Qs, fs) => {
              const Ts = null !== Qs,
                ws = Ws && fs === ys;
              return (0, hs.jsx)("path", {
                d: rs(fs),
                className: es()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: ws,
                  EmoteWheelWedgeDisabled: !Ts
                }),
                onClick: ss => {
                  ss.stopPropagation(), null !== Qs && (ss => {
                    zs(), Ys(ss)
                  })(Qs)
                },
                "aria-label": null !== Qs ? (0, vs.g)(Qs).displayName : ss("emotes:emptySlot")
              }, fs)
            })), (0, hs.jsx)("circle", {
              className: "EmoteWheelOuterRing",
              cx: Ns.e,
              cy: Ns.e,
              r: Ns.i
            }), (0, hs.jsx)("circle", {
              className: "EmoteWheelInnerRing",
              cx: Ns.e,
              cy: Ns.e,
              r: Ns.h
            }), Ws && null !== ys && (0, hs.jsx)("path", {
              className: "EmoteWheelWedgeOutline",
              d: rs(ys)
            })]
          }), is.map(((ss, Qs) => {
            const fs = null !== ss,
              Ts = Ws && Qs === ys,
              ws = (0, Ns.y)(Qs, Us.n),
              Ds = Ns.b * Math.cos(ws),
              Ks = Ns.b * Math.sin(ws);
            return (0, hs.jsx)("div", {
              className: es()("EmoteWheelSlotIcon", {
                EmoteWheelSlotIconHighlighted: Ts,
                EmoteWheelSlotIconDisabled: !fs
              }),
              style: {
                left: `calc(50% + ${Ds}rem)`,
                top: `calc(50% + ${Ks}rem)`,
                backgroundImage: fs ? `url(${(0,ks.g)("emote",ss)})` : void 0
              },
              "aria-hidden": !0
            }, Qs)
          })), (0, hs.jsx)("div", {
            className: "EmoteWheelHint SmallTextBold",
            children: Rs
          })]
        })
      })
    }))
  },
  6123: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Os,
      e: () => Ns,
      f: () => As,
      h: () => ns
    });
    var Ts = fs(53),
      ws = fs(6127),
      Ds = fs(5372),
      Ks = fs(1531),
      ls = fs(4408),
      Fs = fs(1165),
      vs = fs.n(Fs),
      Us = fs(1521),
      Hs = fs(1921),
      as = fs(6148),
      Bs = fs(1357);

    function Os(ss) {
      let {
        label: Qs,
        onClick: fs,
        checked: Ts,
        circleInfoText: ws,
        className: ls,
        disabled: Fs,
        note: Us
      } = ss;
      return (0, Bs.jsxs)("div", {
        "aria-disabled": Fs || void 0,
        "data-pad-focusable": !0,
        className: vs()("SettingBox CheckboxContainer", {
          [ls]: ls,
          SettingBoxDisabled: Fs
        }),
        onClick: () => {
          Fs || fs(!Ts)
        },
        children: [(0, Bs.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, Bs.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, Bs.jsx)(Ds.e, {
              className: "SettingsCheckbox",
              checked: Ts,
              disabled: Fs,
              onChange: () => {}
            })
          }), (0, Bs.jsxs)("div", {
            className: "CheckboxText",
            children: [Qs, ws && (0, Bs.jsx)("span", {
              onClick: ss => ss.stopPropagation(),
              children: (0, Bs.jsx)(Ks.d, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: ws
              })
            })]
          })]
        }), Us && (0, Bs.jsx)("div", {
          className: "SettingNote",
          children: Us
        })]
      })
    }

    function As(ss) {
      let {
        name: Qs,
        onChange: fs,
        min: ws,
        max: Ds,
        step: ls,
        initValue: Fs,
        circleInfoText: Us,
        format: Hs,
        className: as,
        padStep: Os,
        disabled: As = !1,
        selectableMax: Ms,
        cappedNote: ys,
        note: ns,
        onChangeComplete: Ns,
        labelAction: cs
      } = ss;
      const [Gs, Cs] = (0, Ts.useState)(Fs), ks = (0, Ts.useRef)(Fs);
      (0, Ts.useEffect)((() => {
        ks.current = Fs, Cs(Fs)
      }), [Fs]);
      const hs = void 0 !== Ms && Ms < Ds,
        Zs = hs ? {
          "--slider-selectable": (Ms - ws) / (Ds - ws)
        } : void 0,
        Ls = hs && ys ? ys : ns,
        ds = (0, Bs.jsxs)("div", {
          className: "SliderText",
          children: [`${Qs}: ${Hs?Hs(Gs):Gs}`, Us && (0, Bs.jsx)(Ks.d, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Us
          })]
        });
      return (0, Bs.jsxs)("div", {
        className: vs()("SettingBox SettingsSliderDiv", {
          [as]: as,
          SettingBoxDisabled: As,
          SliderCapped: hs
        }),
        style: Zs,
        children: [void 0 === cs && ds, void 0 !== cs && (0, Bs.jsxs)("div", {
          className: "SliderHeader",
          children: [ds, cs]
        }), (0, Bs.jsx)("div", {
          className: "SliderDiv",
          children: (0, Bs.jsx)(es, {
            value: Gs,
            min: ws,
            max: Ds,
            step: ls,
            onChange: ss => {
              if (hs && ss >= Ms && Gs === Ms) return;
              const Qs = hs ? Math.min(ss, Ms) : ss;
              ks.current = Qs, Cs(Qs), fs(Qs)
            },
            onChangeComplete: Ns && (() => {
              Ns(ks.current)
            }),
            format: Hs,
            padStep: Os,
            disabled: As
          })
        }), Ls && (0, Bs.jsx)("div", {
          className: "SettingNote",
          children: Ls
        })]
      })
    }
    const Ms = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function ys(ss) {
      var Qs;
      return (null !== (Qs = String(ss).split(".")[1]) && void 0 !== Qs ? Qs : "").length
    }

    function es(ss) {
      let {
        value: Qs,
        min: fs,
        max: Ds,
        step: Ks,
        onChange: ls,
        orientation: Fs,
        reverse: vs,
        setIsChanging: Us,
        tooltip: Hs,
        labels: Os,
        handleLabel: As,
        format: es,
        onChangeStart: ns,
        onChangeComplete: Ns,
        padStep: cs,
        disabled: Gs = !1
      } = ss;
      const Cs = (0, Ts.useRef)(null),
        ks = (0, Ts.useRef)(null);
      (0, Ts.useLayoutEffect)((() => {
        var ss, Qs, fs;
        const Ts = null !== (ss = null === (Qs = Cs.current) || void 0 === Qs ? void 0 : Qs.querySelector(".rangeslider")) && void 0 !== ss ? ss : null;
        null === Ts || void 0 === Ts || Ts.setAttribute("data-pad-slider", ""), null === Ts || void 0 === Ts || Ts.setAttribute("data-pad-focusable", ""), null === Ts || void 0 === Ts || null === (fs = Ts.querySelector(".rangeslider__handle")) || void 0 === fs || fs.setAttribute("data-pad-slider-handle", ""), ks.current = Ts
      }), []), (0, Ts.useLayoutEffect)((() => {
        var ss, Qs;
        Gs ? null === (ss = ks.current) || void 0 === ss || ss.setAttribute("aria-disabled", "true") : null === (Qs = ks.current) || void 0 === Qs || Qs.removeAttribute("aria-disabled")
      }), [Gs]);
      const hs = Math.max(ys(Ks), ys(fs)),
        Zs = ss => {
          if (ss >= Ds) return Ds;
          if (ss <= fs) return fs;
          const Qs = Number((Math.round((ss - fs) / Ks) * Ks + fs).toFixed(hs));
          return Math.min(Ds, Math.max(fs, Qs))
        },
        Ls = (0, Ts.useRef)(Ns);
      Ls.current = Ns, (0, Ts.useEffect)((() => {
        const ss = Cs.current;
        if (!ss) return;
        const Qs = ss => {
          var Qs;
          Ms.has(ss.key) && (null === (Qs = Ls.current) || void 0 === Qs || Qs.call(Ls))
        };
        return ss.addEventListener("keyup", Qs), () => {
          ss.removeEventListener("keyup", Qs)
        }
      }), []);
      const ds = (0, Ts.useRef)(null),
        ts = (0, Ts.useRef)((() => {}));
      ts.current = () => {
        null === Us || void 0 === Us || Us(!1), null === Ns || void 0 === Ns || Ns()
      }, (0, Ts.useLayoutEffect)((() => {
        const ss = ds.current,
          Qs = Cs.current;
        let fs = !1;
        const Ts = () => {
            ss.state.active && ss.handleEnd()
          },
          ws = ss => {
            fs = Array.from(ss.touches).some((ss => ss.target instanceof Node && Qs.contains(ss.target))), "touchcancel" !== ss.type || fs || Ts()
          },
          Ds = () => {
            fs || document.hasFocus() || Ts()
          },
          Ks = ss => {
            fs || ss.buttons !== 1 << [0, 2, 1][ss.button] || Ts()
          };
        return Qs.addEventListener("touchstart", ws, !0), Qs.addEventListener("touchend", ws, !0), Qs.addEventListener("touchcancel", ws, !0), window.addEventListener("blur", Ds), document.addEventListener("mousedown", Ks, !0), () => {
          Qs.removeEventListener("touchstart", ws, !0), Qs.removeEventListener("touchend", ws, !0), Qs.removeEventListener("touchcancel", ws, !0), window.removeEventListener("blur", Ds), document.removeEventListener("mousedown", Ks, !0), document.removeEventListener("mousemove", ss.handleDrag), document.removeEventListener("mouseup", ss.handleEnd), ss.state.active && ts.current()
        }
      }), []);
      const rs = (0, Ts.useRef)(!1);
      return (0, as.i)(ks, {
        adjust: ss => {
          if (Gs) return;
          const Ts = null !== cs && void 0 !== cs ? cs : Math.max(Ks, Math.round((Ds - fs) / 20 / Ks) * Ks),
            ws = Zs(Qs + ss * Ts * (vs ? -1 : 1));
          ws !== Qs && (null === ns || void 0 === ns || ns(), ls(ws), null === Ns || void 0 === Ns || Ns())
        },
        setFraction: ss => {
          if (Gs) return;
          const Ts = Zs(fs + (vs ? 1 - ss : ss) * (Ds - fs));
          Ts !== Qs && (rs.current || (rs.current = !0, null === ns || void 0 === ns || ns()), ls(Ts))
        },
        endDrag: () => {
          rs.current && (rs.current = !1, null === Ns || void 0 === Ns || Ns())
        }
      }), (0, Bs.jsx)("div", {
        ref: Cs,
        style: {
          display: "contents"
        },
        children: (0, Bs.jsx)(ws.d, {
          ref: ds,
          value: Qs,
          min: fs,
          max: Ds,
          step: Ks,
          onChange: (ss, Qs) => {
            if ("keydown" !== Qs.type) {
              if ("mousemove" === Qs.type && 0 === Qs.buttons) return void ds.current.handleEnd();
              if (ds.current.state.limit <= 0) return
            }
            ls(Zs(ss))
          },
          orientation: Fs,
          reverse: vs,
          tooltip: Hs,
          labels: Os,
          handleLabel: As,
          format: es,
          onChangeStart: () => {
            null === ns || void 0 === ns || ns(), null === Us || void 0 === Us || Us(!0)
          },
          onChangeComplete: () => {
            ts.current()
          }
        })
      })
    }
    async function ns() {
      const ss = Us.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await ss.getResult() && (0, Hs.reloadBloxd)()
    }

    function Ns(ss) {
      let {
        label: Qs,
        options: fs,
        value: Ts,
        onChange: ws,
        circleInfoText: Ds
      } = ss;
      return (0, Bs.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, Bs.jsxs)("div", {
          className: "SliderText",
          children: [Qs, Ds && (0, Bs.jsx)(Ks.d, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Ds
          })]
        }), (0, Bs.jsx)(ls.c, {
          ariaLabel: Qs,
          options: fs,
          value: Ts,
          onChange: ws
        })]
      })
    }
  },
  10114: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ks,
      e: () => Ds
    });
    var Ts = fs(2216);
    const ws = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      Ds = ss => "string" === typeof ss.icon && "" !== ss.icon && "string" === typeof ss.keycode && ws.test(ss.keycode),
      Ks = ss => "Space" === ss ? "_" : Ts.h[ss]
  },
  10178: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ws
    });
    var Ts = fs(20);

    function ws() {
      return !Ts.d.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  10186: (ss, Qs, fs) => {
    fs.d(Qs, {
      B: () => as,
      F: () => Bs,
      b: () => Ds,
      e: () => ls,
      h: () => vs,
      i: () => Fs,
      k: () => Ks,
      o: () => ws,
      q: () => Ts,
      u: () => Os,
      w: () => Hs,
      y: () => Us
    });
    const Ts = 14,
      ws = 6,
      Ds = (Ts + ws) / 2,
      Ks = 200,
      ls = Ks / 2,
      Fs = Ks / 2 - 1,
      vs = ws / Ts * (Ks / 2),
      Us = (ss, Qs) => -Math.PI / 2 + 2 * ss * Math.PI / Qs,
      Hs = (ss, Qs, fs) => {
        const Ts = 2 * Math.PI / fs;
        return (Math.round((Math.atan2(Qs, ss) + Math.PI / 2) / Ts) % fs + fs) % fs
      },
      as = .5,
      Bs = (ss, Qs, fs) => Math.hypot(ss.x, ss.y) < as ? fs : Hs(ss.x, ss.y, Qs),
      Os = (ss, Qs, fs, Ts, ws) => {
        const Ds = Math.PI / Qs,
          Ks = Us(ss, Qs),
          ls = Ks - Ds,
          Fs = Ks + Ds,
          vs = (ss, Qs) => `${fs+ss*Math.cos(Qs)} ${fs+ss*Math.sin(Qs)}`;
        return [`M ${vs(Ts,ls)}`, `L ${vs(ws,ls)}`, `A ${ws} ${ws} 0 0 1 ${vs(ws,Fs)}`, `L ${vs(Ts,Fs)}`, `A ${Ts} ${Ts} 0 0 0 ${vs(Ts,ls)}`, "Z"].join(" ")
      }
  },
  10218: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ks
    });
    var Ts = fs(53),
      ws = fs(10150),
      Ds = fs(3519);

    function Ks() {
      const ss = (0, Ds.i)("shopInfo"),
        [, Qs] = (0, Ts.useState)((() => (0, ws.b)(ss)));
      return (0, Ds.f)("shopInfo", (ss => {
        Qs((0, ws.b)(ss))
      })), !(0, ws.b)(ss)
    }
  },
  9515: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ks,
      e: () => ws,
      g: () => Ds,
      h: () => as,
      k: () => Hs,
      o: () => vs,
      r: () => ls,
      s: () => Ts,
      t: () => Bs,
      v: () => Os
    });
    const Ts = ["menuConfirm", "menuBack", "menuTabPrevious", "menuTabNext", "menuPageUp", "menuPageDown", "menuSecondary", "menuToggleCursor"],
      ws = [{
        group: "gameplay",
        actions: ["jump", "sneak", "sneakToggle", "zoom", "sprint", "attack", "use", "hotbarPrevious", "hotbarNext", "inventory", "actionButton", "perspective", "pickBlock", "drop", "emoteWheel", "chat", "pause", "leaderboard"]
      }, {
        group: "menu",
        actions: Ts
      }, {
        group: "inventory",
        actions: ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryClose", "inventoryPanelPrevious", "inventoryPanelNext", "inventoryDrop", "inventoryHotbarSwap"]
      }, {
        group: "keyboard",
        actions: ["keyboardType", "keyboardBackspace", "keyboardSpace", "keyboardCaretLeft", "keyboardCaretRight", "keyboardShift", "keyboardSymbols", "keyboardSubmit", "keyboardClose", "keyboardChannel"]
      }],
      Ds = {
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
      Ks = [
        ["pickBlock", "perspective"],
        ["zoom", "sneakToggle"]
      ],
      ls = ss => {
        var Qs;
        return null !== (Qs = Ks.find((Qs => Qs.includes(ss)))) && void 0 !== Qs ? Qs : [ss]
      },
      Fs = Object.fromEntries(ws.flatMap((ss => {
        let {
          group: Qs,
          actions: fs
        } = ss;
        return fs.map((ss => [ss, Qs]))
      }))),
      vs = ss => Fs[ss],
      Us = {
        pause: ["menu"],
        leaderboard: ["menu"],
        inventory: ["menu"],
        menuPageUp: ["inventory"],
        menuPageDown: ["inventory"]
      },
      Hs = ss => {
        var Qs;
        return [vs(ss), ...null !== (Qs = Us[ss]) && void 0 !== Qs ? Qs : []]
      },
      as = new Set(["menu", "inventory", "keyboard"]),
      Bs = {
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
      Os = new Set(["forward", "backward", "left", "right"])
  },
  9506: (ss, Qs, fs) => {
    fs.d(Qs, {
      B: () => Zs,
      C: () => Us,
      F: () => hs,
      H: () => ts,
      d: () => es,
      h: () => cs,
      j: () => as,
      l: () => Bs,
      p: () => us,
      q: () => ds,
      r: () => Ls,
      s: () => Ns,
      w: () => rs,
      y: () => ks,
      z: () => ns
    });
    var Ts = fs(9515),
      ws = fs(9520),
      Ds = fs(9495),
      Ks = fs(9529);
    const ls = ss => {
        var Qs, fs;
        return null !== (Qs = null === (fs = Ts.c.find((Qs => {
          let [fs] = Qs;
          return fs === ss
        }))) || void 0 === fs ? void 0 : fs[1]) && void 0 !== Qs ? Qs : ss
      },
      Fs = (ss, Qs) => {
        var fs;
        const ws = ls(Qs);
        return null !== (fs = ss[ws]) && void 0 !== fs ? fs : Ts.g[ws]
      },
      vs = new Map([
        ["menuConfirm", "menuBack"],
        ["inventoryPrimary", "inventoryClose"],
        ["keyboardType", "keyboardClose"]
      ].flatMap((ss => {
        let [Qs, fs] = ss;
        return [
          [Qs, fs],
          [fs, Qs]
        ]
      }))),
      Us = (ss, Qs) => null !== ss && void 0 !== ss ? ss : "nintendo" === Qs,
      Hs = ss => Us((0, ws.e)().swapConfirmBack, (0, ws.f)()) && vs.get(ss) || ss,
      as = ss => Fs((0, ws.e)().bindings, Hs(ss)),
      Bs = ss => Ts.g[ls(Hs(ss))],
      Os = Object.keys(Ts.g),
      As = ss => "gameplay" === (0, Ts.o)(ss) ? ["gameplay"] : (0, Ts.k)(ss),
      Ms = (ss, Qs) => {
        const fs = As(Qs);
        return As(ss).some((ss => fs.includes(ss)))
      },
      ys = (ss, Qs, fs) => {
        const ws = Fs(ss, Qs),
          Ks = new Set((0, Ts.r)(Qs)),
          vs = [...Ks];
        for (let Ts = vs.pop(); Ts; Ts = vs.pop())
          for (const Qs of Os) {
            const Ds = Fs(ss, Qs);
            Ks.has(Qs) || Ds !== fs && Ds !== ws || !Ms(Ts, Qs) || (Ks.add(Qs), vs.push(Qs))
          }
        const Us = {
          ...ss
        };
        for (const Hs of Ks) {
          const Qs = Fs(ss, Hs) === ws ? fs : ws,
            Ks = (0, Ts.k)(Hs).some((ss => Ts.h.has(ss)));
          if ((0, Ds.G)(Qs) && Ks) return null;
          Us[ls(Hs)] = Qs
        }
        for (const Ds of Object.keys(Us)) Us[Ds] === Ts.g[Ds] && delete Us[Ds];
        return Us
      },
      es = (ss, Qs) => null !== ys((0, ws.e)().bindings, Hs(ss), Qs),
      ns = (ss, Qs) => {
        if (as(ss) === Qs) return !0;
        const fs = ys((0, ws.e)().bindings, Hs(ss), Qs);
        return !!fs && ((0, ws.h)({
          bindings: fs
        }), !0)
      },
      Ns = (ss, Qs) => {
        const fs = (0, Ts.r)(Qs);
        return Os.filter((Qs => ls(Qs) === Qs && !fs.includes(Qs) && Fs(ss, Hs(Qs)) !== as(Qs)))
      },
      cs = ["southpaw", "triggersSwapped"],
      Gs = {
        southpaw: {
          sprint: "RS",
          sneakToggle: "LS"
        },
        triggersSwapped: {
          attack: "LT",
          use: "RT"
        }
      },
      Cs = ss => Object.keys(Gs[ss]),
      ks = (ss, Qs) => "southpaw" === ss ? Qs.swapSticks : Cs(ss).every((fs => Fs(Qs.bindings, fs) === Gs[ss][fs])),
      hs = (ss, Qs) => {
        const fs = (0, ws.e)();
        let Ds = fs.bindings;
        for (const ws of Cs(ss)) {
          const fs = Qs ? Gs[ss][ws] : Ts.g[ws];
          if (Ds = ys(Ds, ws, fs), !Ds) return !1
        }
        return (0, ws.h)({
          swapSticks: "southpaw" === ss ? Qs : fs.swapSticks,
          bindings: Ds
        }), !0
      },
      Zs = () => {
        (0, ws.h)({
          swapSticks: !1,
          bindings: {}
        })
      },
      Ls = () => (0, ws.e)().swapSticks ? "RightStick" : "LeftStick",
      ds = () => (0, ws.e)().swapSticks ? "LeftStick" : "RightStick",
      ts = ss => (0, ws.e)().swapSticks && (0, Ds.G)(ss),
      rs = ss => ts(ss) ? Ls() : ds(),
      us = ss => {
        if (Ts.v.has(ss)) return Ls();
        const Qs = Ts.t[ss];
        return Qs && ("leaderboard" !== Qs || (0, Ks.c)(ss, (0, Ks.b)())) ? as(Qs) : null
      }
  },
  9481: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      ControllerCategory: () => jl,
      ControllerGlyph: () => Zw,
      ControllerRoot: () => jK,
      PadLobbyShortcuts: () => iK,
      PadSneakChip: () => tK,
      PadTooltip: () => rK,
      attachPressToContinue: () => XK,
      getBoundButton: () => Us.j,
      getControllerSettings: () => as.e,
      getGlyphForNoaAction: () => Us.p,
      getInventoryCursorState: () => kl,
      getMenuShortcutButton: () => Xf,
      getPadGlyphIconName: () => ZK,
      getPadGlyphIconUrl: () => LK,
      getPadRepeatTiming: () => As.d,
      handOverPadFocus: () => Zl,
      hasActivePad: () => Cl,
      isPadSteppingSlots: () => hl
    });
    const Ts = JSON.parse('{"controller":{"inventoryTake":"Take","inventoryTakeHalf":"Take half","inventoryPlace":"Place","inventoryPlaceOne":"Place one","inventoryQuickMove":"Quick move","inventoryToHotbar":"To hotbar","inventoryPutBack":"Put back","inventoryHotbarSwap":"Swap with hotbar","inventorySwapHere":"Swap here","inventoryCancel":"Cancel","inventoryClose":"Close","inventoryDrop":"Drop (hold: stack)","inventorySelect":"Select","inventoryCraft":"Craft (hold to repeat)","inventoryCraftAll":"Craft all","inventoryChooseRecipe":"Choose","inventoryBackToRecipes":"Back to recipes","inventoryType":"Type","inventoryPanels":"Switch panel","inventoryCategory":"Category","inventoryPage":"Page","disconnected":"Controller disconnected","gameplayReload":"Reload","gameplayActionWheelHint":"(hold for more)","gameplaySneaking":"Sneaking","gameplayLoadFailedTitle":"Controller unavailable","gameplayLoadFailedSubtitle":"Reload the page to play with your controller.","gameplayDropStack":"Keep holding to drop the stack","gameplayAttackLatched":"Attacking","gameplayPickBlock":"Pick block","padButtonView":"View","padButtonMenu":"Menu","padButtonHome":"Home","padButtonCreate":"Create","padButtonOptions":"Options","padButtonDpadUp":"D-pad \u2191","padButtonDpadDown":"D-pad \u2193","padButtonDpadLeft":"D-pad \u2190","padButtonDpadRight":"D-pad \u2192","padButtonLeftStick":"L Stick","padButtonRightStick":"R Stick","settingsLook":"Look","settingsLookSensitivityX":"Look sensitivity (horizontal)","settingsLookSensitivityY":"Look sensitivity (vertical)","settingsAimLookSensitivity":"Look sensitivity while aiming (use held)","settingsInvertLookX":"Invert horizontal look","settingsInvertLookY":"Invert vertical look","settingsLookCurve":"Look curve","settingsLookCurveHint":"Steep gives finer aim near the centre, Linear turns at an even rate, and Boost turns faster when you hold the stick all the way.","settingsCurveExponential":"Steep","settingsCurveLinear":"Linear","settingsCurveBoost":"Boost","settingsLookDeadzone":"Look deadzone","settingsGyro":"Gyro aiming","settingsGyroToggle":"Aim by moving the controller","settingsGyroToggleInfo":"Turn and tilt the controller to aim, on top of the right stick.","settingsGyroTogglePhone":"Aim by moving your phone or tablet","settingsGyroToggleInfoPhone":"Turn and tilt your phone or tablet to aim, on top of the right stick.","settingsGyroUnsupported":"Gyro aiming needs Chrome or Edge.","settingsGyroBlocked":"Gyro aiming isn\'t available on this site.","settingsGyroPhoneNeedsController":"Connect a controller to aim by moving your phone or tablet.","settingsGyroSteamHint":"If Steam already turns your gyro into mouse movement, leave this off.","settingsGyroConnect":"Connect motion controller","settingsGyroConnectHint":"Works with DualSense, DualShock 4 and Switch controllers.","settingsGyroConnectNeedsClick":"Click Connect with your mouse: the browser asks before sharing a controller.","settingsGyroOpenFailed":"Another app is using the controller. Close apps such as Steam or DS4Windows, then try again.","settingsGyroConnected":"Aiming with {{name}}.","settingsGyroAllowMotion":"Allow motion sensor","settingsGyroAllowNeedsTap":"Tap Allow motion sensor on your screen to turn it on.","settingsGyroPhoneOn":"Aiming with this device\'s motion sensor.","settingsGyroPhoneWaiting":"Waiting for this device\'s motion sensor\u2026","settingsGyroPhoneNoSensor":"No motion sensor found on this device.","settingsGyroPhoneDenied":"Motion access is blocked. Allow it in your browser settings.","settingsGyroSensitivity":"Gyro sensitivity","settingsGyroActivation":"Gyro turns on","settingsGyroAlways":"Always","settingsGyroWhileAiming":"While aiming","settingsGyroWhileButton":"While holding a button","settingsGyroAimingHint":"Hold {{button}} to aim with motion.","settingsGyroButton":"Gyro button","settingsGyroButtonHint":"While gyro aiming is on, this button only turns the gyro on in game, so pick one you rarely use.","settingsMovement":"Movement","settingsMoveDeadzone":"Move deadzone","settingsAutoSprint":"Sprint at full tilt","settingsAutoSprintInfo":"Push the movement stick all the way to sprint.","settingsSneak":"Sneak","settingsSneakHold":"Hold","settingsSneakToggle":"Toggle","settingsButtons":"Buttons","settingsPromptFamily":"Button prompts","settingsPromptAuto":"Match my controller","settingsPromptXbox":"Xbox","settingsPromptPlayStation":"PlayStation","settingsPromptNintendo":"Nintendo","settingsPromptSteamDeck":"Steam Deck","settingsPromptGeneric":"Generic","settingsHideButtonHints":"Hide button hints","settingsVibration":"Vibration","settingsCursorSpeed":"Virtual cursor speed","settingsCursorMagnetism":"Cursor snaps onto buttons","settingsMenuBackToCategories":"Back returns to the category list first","settingsAccessibility":"Accessibility","settingsSwapConfirmBack":"Swap confirm and back","settingsSwapToast":"Select and Back have swapped buttons.","settingsLayoutRefusedToast":"This layout doesn\'t fit your current buttons. Reset them to use it.","settingsSwapConfirmBackInfo":"Select with the right face button and go back with the bottom one, in menus, the inventory and the on-screen keyboard. On by default for Nintendo controllers.","settingsButtonRepeat":"Button repeat","settingsButtonRepeatHint":"How a held button repeats in menus, sliders, the on-screen keyboard and crafting. Off acts once per press, and holding drop in game drops just one item.","settingsButtonRepeatDefault":"Default","settingsButtonRepeatSlow":"Slow (0.8 s, then 4 a second)","settingsButtonRepeatOff":"Off (once per press)","settingsTapHoldTime":"Tap/hold time","settingsTapHoldTimeHint":"How long to hold the chat, emote or action button to open its wheel, or the view button to change view where a tap picks a block. Dropping a whole stack takes 0.8, 1 or 1.3 s.","settingsTapHoldShort":"Short (0.25 s)","settingsTapHoldMedium":"Medium (0.5 s)","settingsTapHoldLong":"Long (0.8 s)","settingsEmoteButton":"Emote button","settingsEmoteButtonTapHoldHint":"Tap to repeat your last emote, or hold to open the emote wheel.","settingsEmoteButtonWheelHint":"Any press opens the emote wheel, with no hold to time. Pick with the stick, then select.","settingsEmoteButtonTapHold":"Tap repeats, hold opens wheel","settingsEmoteButtonWheel":"Opens the wheel","settingsAttackMode":"Attack / mine","settingsAttackHoldHint":"Hold attack to keep attacking or mining.","settingsAttackToggleHint":"Press attack once to keep attacking or mining, and again to stop.","settingsAttackHold":"Hold","settingsAttackToggle":"Toggle","settingsLargePointer":"Large pointer and focus","settingsLargePointerInfo":"A bigger menu cursor, thicker selection brackets and bigger button hints.","settingsRemap":"Remap buttons","settingsRemapHint":"Select an action, then press a button. If that button is taken, the two swap.","settingsLayoutSouthpaw":"Southpaw (move with the right stick)","settingsLayoutTriggersSwapped":"Triggers swapped (attack with the left trigger)","settingsCapturePrompt":"Press a button","settingsCaptureCancelHint":"Press {{button}} to cancel","settingsCaptureCancelOrBindHint":"Tap {{button}} to cancel, or hold it to choose it","settingsReset":"Reset","settingsSwapNotice":"{{action}} moved to {{button}}","settingsResetAll":"Reset all buttons and sticks","settingsGroupGameplay":"Movement & gameplay","settingsGroupMenus":"Menus","settingsGroupInventory":"Inventory","settingsGroupKeyboard":"On-screen keyboard","settingsActionMove":"Move","settingsActionLook":"Look around","settingsActionJump":"Jump","settingsActionSneak":"Sneak","settingsActionSneakToggle":"Toggle sneak","settingsActionZoom":"Zoom (hold)","settingsActionSprint":"Sprint","settingsActionAttack":"Attack / mine","settingsActionUse":"Use / place","settingsActionHotbarPrevious":"Previous hotbar slot","settingsActionHotbarNext":"Next hotbar slot","settingsActionInventory":"Inventory","settingsActionActionButton":"Game action","settingsActionPerspective":"Change view","settingsActionPickBlock":"Pick block (creative)","settingsActionDrop":"Drop item","settingsActionEmoteWheel":"Emotes","settingsActionChat":"Chat","settingsActionPause":"Pause menu","settingsActionLeaderboard":"Shop / leaderboard","settingsActionMenuConfirm":"Select","settingsActionMenuBack":"Back","settingsActionMenuTabPrevious":"Previous tab","settingsActionMenuTabNext":"Next tab","settingsActionMenuPageUp":"Page up","settingsActionMenuPageDown":"Page down","settingsActionMenuSecondary":"Secondary action","settingsActionMenuToggleCursor":"Switch to virtual cursor","settingsActionInventoryPrimary":"Pick up / place","settingsActionInventorySecondary":"Pick up half / place one","settingsActionInventoryQuickMove":"Quick move","settingsActionInventoryHotbarSwap":"Swap with hotbar slot","settingsActionInventoryClose":"Close","settingsActionInventoryPanelPrevious":"Previous panel","settingsActionInventoryPanelNext":"Next panel","settingsActionInventoryDrop":"Drop item","settingsActionKeyboardType":"Type key","settingsActionKeyboardBackspace":"Backspace","settingsActionKeyboardSpace":"Space","settingsActionKeyboardCaretLeft":"Move cursor left","settingsActionKeyboardCaretRight":"Move cursor right","settingsActionKeyboardShift":"Shift","settingsActionKeyboardSymbols":"Accents and symbols","settingsActionKeyboardSubmit":"Send","settingsActionKeyboardClose":"Close keyboard","settingsActionKeyboardChannel":"Chat channel","settingsAlternatives":"Try alternatives","settingsAlternativesHint":"Try each way of playing and keep the one that feels best.","settingsMenuNavigation":"Menu navigation","settingsMenuNavigationHint":"Steer a cursor with the stick and jump between buttons with the D-pad, or use just one.","settingsNavHybrid":"Cursor and D-pad","settingsMenuNavFocus":"Jump between buttons","settingsVirtualCursor":"Virtual cursor","settingsInventoryNavigation":"Inventory","settingsInventoryNavigationHint":"Steer a cursor with the stick and step slot by slot with the D-pad, or use just one.","settingsInventoryNavSlot":"Slot by slot","settingsQuickChat":"Hold chat button","settingsQuickChatHint":"Hold the chat button to pick a quick phrase. Tapping it still opens chat.","settingsQuickChatWheel":"Quick chat wheel","settingsQuickChatOff":"Off","settingsLeaderboardButton":"Shop / leaderboard button","settingsLeaderboardButtonHint":"Open the shop in one press in games that have one. The lobby leaderboard is still in the pause menu.","settingsLeaderboardButtonShop":"Shop, in games with one","settingsLeaderboardButtonLeaderboard":"Always the leaderboard","settingsTester":"Gamepad tester","settingsTesterNoPad":"Connect a gamepad and press any button to test it.","settingsTesterFamily":"Detected: {{family}}","settingsTesterHint":"Start a test to try every button and stick without moving through the menu.","settingsTesterStart":"Start test","settingsTesterStop":"Stop test","settingsTesterTesting":"Press anything to see it light up. To stop, hold {{button}} or press it three times.","settingsControlsNote":"Playing with a gamepad? Change its buttons and feel in Gamepad settings.","settingsOpenController":"Gamepad settings","keyboardSpace":"Space","keyboardSend":"Send","keyboardDone":"Done","keyboardTargetChat":"Chat","keyboardTargetSign":"Sign","keyboardTargetNameTag":"Name tag","keyboardTargetBook":"Book page","keyboardTargetBookTitle":"Book title","keyboardTargetText":"Text","quickChatPick":"Pick a phrase","actionWheelPick":"Pick an action","wheelReleaseToPick":"Release to pick","wheelClose":"Close","wheelChoose":"Choose","menusSelect":"Select","menusBack":"Back","menusClose":"Close","menusQuickChat":"Quick chat (hold)","menusSkipTutorial":"Skip tutorial","menusTabs":"Tabs","menusRows":"Rows","menusCursorMode":"Cursor","menusFocusMode":"Focus","menusClick":"Click","menusRightClick":"Right-click","menusScroll":"Scroll","menusFriends":"Friends","menusSearch":"Search","menusSettings":"Settings","menusLeaveGameTitle":"Leave the game?","menusLeaveGameLeave":"Leave","menusLeaveGameStay":"Stay","menusNotifications":"Notifications","menusLobby":"Lobby","menusShop":"Shop","menusTasks":"Tasks & leaderboards","menusInvite":"Invite friends","menusAdjust":"Adjust","menusFavourite":"Favourite","screensPressToContinue":"Press {{button}} to continue","screensPressToEnterGame":"Press {{button}} to enter game","screensEnterGame":"Enter game","screensBackToGames":"Back to games","tutorialMine":"Mine","tutorialPlace":"Place / Use","tutorialInventory":"Inventory","tutorialPause":"Pause","menusUseMouse":"Use a mouse or touch here"}}');
    var ws = fs(1260),
      Ds = fs(1559),
      Ks = fs(9487),
      ls = fs(73),
      Fs = fs(20),
      vs = fs(28),
      Us = fs(9506),
      Hs = fs(9535),
      as = fs(9520),
      Bs = fs(9537),
      Os = fs(9495),
      As = fs(10021),
      Ms = fs(10030),
      ys = fs(1826);
    const es = (ss, Qs, fs) => Math.max(Qs, Math.min(fs, ss)),
      ns = ss => Math.min(ss.width, ss.height) / 720,
      Ns = ss => Math.max(.15, ss);
    class cs {
      constructor() {
        this.locked = !1
      }
      lock() {
        this.locked = !0
      }
      update(ss, Qs) {
        const fs = Math.hypot(ss.x, ss.y) >= (ss => Math.max(.3, ss))(Qs);
        return this.locked ? (this.locked = fs, !1) : fs
      }
    }
    const Gs = (ss, Qs) => {
        const fs = es(Qs.dtMs, 0, 100),
          Ts = fs / 1e3,
          ws = ns(Qs.viewport) * (Qs.cursorSpeedPercent / 100),
          Ds = (0, Os.j)(Qs.stick, Ns(Qs.moveDeadzone)),
          Ks = Math.hypot(Ds.x, Ds.y),
          ls = ((ss, Qs, fs) => {
            if (Qs < .3) return 0;
            const Ts = fs / 350;
            return Qs >= .85 ? Math.min(1, ss + Ts) : Math.max(0, ss - Ts)
          })(ss.speedRamp, Ks, fs);
        let Fs = ss.x,
          vs = ss.y;
        if (Ks > 0) {
          const ss = .45 + .55 * ls,
            fs = Qs.context.overInteractive ? .45 : 1,
            Us = 1400 * (ss => {
              const Qs = es(ss, 0, 1);
              return .3 * Qs + .7 * Qs * Qs
            })(Ks) * ws * ss * fs;
          Fs += Ds.x / Ks * Us * Ts, vs += Ds.y / Ks * Us * Ts
        }
        const Us = Math.hypot(Qs.dpad.x, Qs.dpad.y);
        if (Us > 0) {
          const ss = 500 * ws;
          Fs += Qs.dpad.x / Us * ss * Ts, vs += Qs.dpad.y / Us * ss * Ts
        }
        const Hs = Qs.context.magnetTarget;
        if (Hs && Ks < .3 && 0 === Us) {
          const ss = ((ss, Qs, fs, Ts, ws) => {
            const Ds = Qs.x - ss.x,
              Ks = Qs.y - ss.y,
              ls = Math.hypot(Ds, Ks);
            if (0 === ls) return {
              x: 0,
              y: 0
            };
            const Fs = Math.min(ls, ws * (1 - Ts / .3));
            let vs = Ds / ls * Fs,
              Us = Ks / ls * Fs;
            if (Ts > 0) {
              const ss = fs.x / Ts,
                Qs = fs.y / Ts,
                ws = vs * ss + Us * Qs;
              ws < 0 && (vs -= ws * ss, Us -= ws * Qs)
            }
            return {
              x: vs,
              y: Us
            }
          })({
            x: Fs,
            y: vs
          }, Hs, Ds, Ks, 120 * ns(Qs.viewport) * Ts);
          Fs += ss.x, vs += ss.y
        }
        return {
          x: es(Fs, 0, Math.max(0, Qs.viewport.width - 1)),
          y: es(vs, 0, Math.max(0, Qs.viewport.height - 1)),
          speedRamp: ls
        }
      },
      Cs = ss => {
        const Qs = (0, Os.j)(ss, .2);
        return 0 !== Qs.x || 0 !== Qs.y
      },
      ks = (ss, Qs) => {
        const fs = (0, Os.j)(ss, .2),
          Ts = Math.hypot(fs.x, fs.y);
        if (0 === Ts) return {
          x: 0,
          y: 0
        };
        const ws = Ts * Ts * 1600,
          Ds = es(Qs, 0, 100) / 1e3;
        return {
          x: fs.x / Ts * ws * Ds,
          y: fs.y / Ts * ws * Ds
        }
      },
      hs = (ss, Qs) => "y" === Qs ? ss.scrollHeight > ss.clientHeight + 1 : ss.scrollWidth > ss.clientWidth + 1,
      Zs = (ss, Qs) => {
        if (!hs(ss, Qs)) return !1;
        const fs = getComputedStyle(ss),
          Ts = "y" === Qs ? fs.overflowY : fs.overflowX;
        return "auto" === Ts || "scroll" === Ts
      },
      Ls = (ss, Qs, fs) => {
        for (let Ds = ss instanceof HTMLElement ? ss : null !== (Ts = null === ss || void 0 === ss ? void 0 : ss.parentElement) && void 0 !== Ts ? Ts : null; Ds; Ds = Ds.parentElement) {
          var Ts;
          if (Zs(Ds, Qs)) return Ds;
          if (Ds === fs) return null
        }
        if (fs) return null;
        const ws = document.scrollingElement;
        return ws instanceof HTMLElement && hs(ws, Qs) ? ws : null
      },
      ds = new WeakMap,
      ts = (ss, Qs) => {
        const fs = performance.now(),
          Ts = ds.get(ss);
        if (Ts && Ts.axis === Qs && fs - Ts.atMs < 500 && (!Ts.container || Ts.container.isConnected)) return Ts.container;
        const ws = rs(ss, Qs);
        return ds.set(ss, {
          axis: Qs,
          atMs: fs,
          container: ws
        }), ws
      },
      rs = (ss, Qs) => {
        let fs = Zs(ss, Qs) ? ss : null,
          Ts = fs ? fs.clientWidth * fs.clientHeight : 0;
        for (const ws of ss.querySelectorAll("*")) {
          const ss = ws.clientWidth * ws.clientHeight;
          ss > Ts && Zs(ws, Qs) && (fs = ws, Ts = ss)
        }
        return fs
      },
      us = (ss, Qs, fs) => "y" === Qs ? fs < 0 ? ss.scrollTop > 0 : ss.scrollTop + ss.clientHeight < ss.scrollHeight - 1 : fs < 0 ? ss.scrollLeft > 0 : ss.scrollLeft + ss.clientWidth < ss.scrollWidth - 1,
      Is = (ss, Qs, fs) => {
        "y" === Qs ? ss.scrollBy({
          top: fs,
          behavior: "instant"
        }) : ss.scrollBy({
          left: fs,
          behavior: "instant"
        })
      },
      ps = ss => {
        if (!ss || ss === document.scrollingElement) return new DOMRect(0, 0, window.innerWidth, window.innerHeight);
        const Qs = ss.getBoundingClientRect(),
          fs = Math.max(0, Qs.left),
          Ts = Math.max(0, Qs.top);
        return new DOMRect(fs, Ts, Math.min(window.innerWidth, Qs.right) - fs, Math.min(window.innerHeight, Qs.bottom) - Ts)
      },
      xs = (ss, Qs) => ss.left < Qs.right && Qs.left < ss.right && ss.top < Qs.bottom && Qs.top < ss.bottom;
    var qs = fs(53),
      ms = fs(1165),
      is = fs.n(ms),
      Vs = fs(1357);
    let Es = 0,
      zs = !1;
    class Ys {
      constructor() {
        this.element = null, this.shownKey = "", this.gap = null
      }
      setElement(ss) {
        this.element = ss, this.shownKey = "", this.gap = null
      }
      show(ss) {
        const Qs = this.element;
        if (!Qs) return;
        const fs = ss ? this.keepOnScreen(Qs, ss) : null,
          Ts = fs ? `${fs.left},${fs.top},${fs.width},${fs.height}` : "";
        if (Ts === this.shownKey) return;
        const ws = "" === this.shownKey;
        this.shownKey = Ts, Qs.classList.toggle("Visible", null !== fs), fs && (Qs.classList.toggle("Snap", ws), Qs.style.width = `${fs.width}px`, Qs.style.height = `${fs.height}px`, Qs.style.transform = `translate(${fs.left}px, ${fs.top}px)`, ws && (Qs.offsetWidth, Qs.classList.remove("Snap")))
      }
      hide() {
        this.show(null)
      }
      keepOnScreen(ss, Qs) {
        var fs;
        const Ts = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!zs){zs=!0;const ss=document.createElement("div");ss.setAttribute("aria-hidden","true"),ss.style.cssText="position: fixed; top: 0; left: 0; width: 1rem; height: 0; visibility: hidden; pointer-events: none",document.body.appendChild(ss),new ResizeObserver((()=>{Es++})).observe(ss)}return String(Es)})()}`;
        (null === (fs = this.gap) || void 0 === fs ? void 0 : fs.key) !== Ts && (this.gap = {
          px: parseFloat(getComputedStyle(ss).paddingLeft) || 0,
          key: Ts
        });
        const ws = this.gap.px + 2,
          Ds = Math.max(Qs.left, ws),
          Ks = Math.max(Qs.top, ws),
          ls = Math.min(Qs.left + Qs.width, window.innerWidth - ws),
          Fs = Math.min(Qs.top + Qs.height, window.innerHeight - ws);
        return ls <= Ds || Fs <= Ks ? Qs : {
          left: Ds,
          top: Ks,
          width: ls - Ds,
          height: Fs - Ks
        }
      }
    }
    const gs = ss => {
      let {
        placer: Qs,
        className: fs
      } = ss;
      const Ts = (0, qs.useCallback)((ss => {
        Qs.setElement(ss)
      }), [Qs]);
      return (0, Vs.jsx)("div", {
        ref: Ts,
        className: is()("PadReticle", fs),
        "aria-hidden": !0
      })
    };
    var bs = fs(10038);
    const Ws = {
      x: 0,
      y: 0,
      visible: !1,
      pressed: !1
    };
    const Xs = new class {
      constructor() {
        this.state = Ws, this.listeners = new Set
      }
      get() {
        return this.state
      }
      set(ss) {
        if (Qs = this.state, fs = ss, (Qs.visible || fs.visible) && (Qs.visible !== fs.visible || Qs.x !== fs.x || Qs.y !== fs.y || Qs.pressed !== fs.pressed)) {
          var Qs, fs;
          this.state = ss;
          for (const Qs of this.listeners) Qs(ss)
        }
      }
      hide() {
        this.set(Ws)
      }
      subscribe(ss) {
        return this.listeners.add(ss), () => {
          this.listeners.delete(ss)
        }
      }
    };
    var Rs = fs(10047);
    const Ps = (ss, Qs) => {
        let {
          kind: fs,
          holding: Ts,
          hasPress: ws,
          hasBack: Ds,
          slotHasItem: Ks
        } = Qs;
        switch (ss) {
          case "primary":
            return "slot" === fs ? "slotPrimary" : "recipe" === fs || "button" === fs ? ws ? "pressPrimary" : "click" : "textField" === fs ? "openKeyboard" : null;
          case "secondary":
            return "slot" === fs ? "slotSecondary" : "button" !== fs && "recipe" !== fs || !ws ? null : "pressSecondary";
          case "quickMove":
            return "slot" === fs && Ks ? "slotQuickMove" : null;
          case "hotbarSwap":
            return "slot" === fs && Ks && !Ts ? "hotbarPick" : null;
          case "openButton":
            return "close";
          case "back":
            return Ts ? "cancel" : Ds ? "pressBack" : "close"
        }
      },
      os = ss => {
        const Qs = [];
        if (ss.hotbarPicking) return Qs.push({
          actions: ["inventoryPrimary", "inventoryHotbarSwap"],
          labelKey: "inventorySwapHere"
        }), Qs.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryCancel"
        }), Qs;
        if (ss.holding) "slot" === ss.kind ? (Qs.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryPlace"
        }), Qs.push({
          actions: ["inventorySecondary"],
          labelKey: "inventoryPlaceOne"
        })) : "textField" === ss.kind && Qs.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryType"
        }), Qs.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryPutBack"
        }), Qs.push({
          actions: ["inventoryDrop"],
          labelKey: "inventoryDrop"
        }), ss.openButtonCloses && Qs.push({
          actions: ["inventory"],
          labelKey: "inventoryClose"
        });
        else {
          var fs;
          "slot" === ss.kind && ss.slotHasItem ? (Qs.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryTake"
          }), Qs.push({
            actions: ["inventorySecondary"],
            labelKey: "inventoryTakeHalf"
          }), Qs.push({
            actions: ["inventoryQuickMove"],
            labelKey: ss.quickMoveToHotbar ? "inventoryToHotbar" : "inventoryQuickMove"
          }), Qs.push({
            actions: ["inventoryHotbarSwap"],
            labelKey: "inventoryHotbarSwap"
          }), Qs.push({
            actions: ["inventoryDrop"],
            labelKey: "inventoryDrop"
          })) : "button" !== ss.kind && "recipe" !== ss.kind || !ss.pressHints ? "button" === ss.kind || "recipe" === ss.kind ? Qs.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventorySelect"
          }) : "textField" === ss.kind && Qs.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryType"
          }) : (ss.pressHints.primary && Qs.push({
            actions: ["inventoryPrimary"],
            labelKey: ss.pressHints.primary
          }), ss.pressHints.secondary && Qs.push({
            actions: ["inventorySecondary"],
            labelKey: ss.pressHints.secondary
          }));
          const Ts = null === (fs = ss.pressHints) || void 0 === fs ? void 0 : fs.back;
          Ts && Qs.push({
            actions: ["inventoryClose"],
            labelKey: Ts
          });
          const ws = [];
          ss.openButtonCloses && ws.push("inventory"), Ts || ws.push("inventoryClose"), ws.length > 0 && Qs.push({
            actions: ws,
            labelKey: "inventoryClose"
          })
        }
        return Qs.push({
          actions: ["inventoryPanelPrevious", "inventoryPanelNext"],
          labelKey: "inventoryPanels"
        }), ss.hasCategories ? Qs.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryCategory"
        }) : ss.hasList && Qs.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryPage"
        }), Qs
      };
    var Ss = fs(10049),
      sQ = fs(3431);
    class QQ {
      constructor(ss) {
        this.probes = ss, this.byContainer = new Map, this.byParent = new Map
      }
      find(ss, Qs) {
        const fs = Ls(ss, "y", Qs);
        if (!fs) return null;
        let Ts = this.byContainer.get(fs);
        return Ts || (this.probes.push({
          element: fs,
          rect: DQ(fs.getBoundingClientRect())
        }), Ts = {
          container: fs,
          box: ps(fs),
          group: wQ(fs)
        }, this.byContainer.set(fs, Ts)), Ts
      }
      findForParent(ss, Qs) {
        let fs = this.byParent.get(ss);
        return void 0 === fs && (fs = this.find(ss, Qs), this.byParent.set(ss, fs)), fs
      }
    }
    const fQ = new WeakMap;
    let TQ = 0;
    const wQ = ss => {
        let Qs = fQ.get(ss);
        return Qs || (Qs = "el:" + TQ++, fQ.set(ss, Qs)), Qs
      },
      DQ = ss => ({
        left: ss.left,
        top: ss.top,
        width: ss.width,
        height: ss.height
      }),
      KQ = ss => ss.width > 0 && ss.height > 0,
      lQ = (ss, Qs) => KQ(ss) && ss.left + ss.width > 0 && ss.top + ss.height > 0 && ss.left < Qs.width && ss.top < Qs.height,
      FQ = (ss, Qs, fs) => {
        const Ts = ss.top + ss.height / 2;
        return lQ(ss, Qs) && (!fs || Ts >= fs.top && Ts <= fs.bottom)
      },
      vQ = ss => ({
        x: ss.left + ss.width / 2,
        y: ss.top + ss.height / 2
      }),
      UQ = (ss, Qs, fs) => ss < 0 ? fs >= 0 ? 0 : Qs - 1 : ((ss + fs) % Qs + Qs) % Qs,
      HQ = ss => "Left" === ss || "Right" === ss,
      aQ = (ss, Qs, fs) => {
        const Ts = HQ(fs),
          ws = Ts ? ss.top : ss.left,
          Ds = Ts ? ss.height : ss.width,
          Ks = Ts ? Qs.top : Qs.left,
          ls = Ts ? Qs.height : Qs.width,
          Fs = Math.max(0, Math.max(Ks - (ws + Ds), ws - (Ks + ls)));
        return Ds > 1.5 * ls ? {
          gap: Fs,
          offset: Math.max(0, Ks - ws) + .1 * Math.max(0, ws - Ks)
        } : {
          gap: Fs,
          offset: Math.abs(Ks + ls / 2 - (ws + Ds / 2))
        }
      },
      BQ = (ss, Qs, fs) => {
        const Ts = ((ss, Qs, fs) => {
          const Ts = vQ(ss),
            ws = vQ(Qs),
            Ds = HQ(fs) ? Math.min(ss.width, Qs.width) / 4 : Math.min(ss.height, Qs.height) / 4;
          switch (fs) {
            case "Right":
              return ws.x - Ts.x >= Ds ? Math.max(0, Qs.left - (ss.left + ss.width)) : null;
            case "Left":
              return Ts.x - ws.x >= Ds ? Math.max(0, ss.left - (Qs.left + Qs.width)) : null;
            case "Down":
              return ws.y - Ts.y >= Ds ? Math.max(0, Qs.top - (ss.top + ss.height)) : null;
            case "Up":
              return Ts.y - ws.y >= Ds ? Math.max(0, ss.top - (Qs.top + Qs.height)) : null
          }
        })(ss, Qs, fs);
        if (null === Ts) return null;
        const ws = aQ(ss, Qs, fs);
        return Ts + 3 * ws.gap + .5 * ws.offset
      },
      OQ = (ss, Qs) => Qs.visible || null !== Qs.scrollGroup && Qs.scrollGroup === ss.scrollGroup,
      AQ = (ss, Qs, fs, Ts) => {
        let ws = null,
          Ds = 1 / 0;
        for (const Ks of Qs) {
          if (Ks.key === ss.key || !OQ(ss, Ks) || !Ts(Ks)) continue;
          const Qs = BQ(ss.rect, Ks.rect, fs);
          null !== Qs && Qs < Ds && (ws = Ks, Ds = Qs)
        }
        return ws
      },
      MQ = (ss, Qs, fs) => {
        const Ts = AQ(ss, Qs, fs, (() => !0));
        if (!Ts || HQ(fs) || null === ss.scrollGroup || Ts.scrollGroup === ss.scrollGroup) return Ts;
        const ws = AQ(ss, Qs, fs, (Qs => 0 === aQ(ss.rect, Qs.rect, fs).gap));
        return null !== ws && void 0 !== ws ? ws : Ts
      },
      yQ = (ss, Qs, fs) => {
        let Ts = null,
          ws = 1 / 0;
        for (const Ds of Qs) {
          if (!Ds.visible || fs && !fs(Ds)) continue;
          const Qs = vQ(Ds.rect),
            Ks = Math.hypot(Qs.x - ss.x, Qs.y - ss.y);
          Ks < ws && (Ts = Ds, ws = Ks)
        }
        return Ts
      },
      eQ = ss => {
        const {
          rect: Qs,
          clip: fs
        } = ss;
        if (!fs) return Qs;
        const Ts = Math.max(Qs.left, fs.left),
          ws = Math.max(Qs.top, fs.top);
        return {
          left: Ts,
          top: ws,
          width: Math.min(Qs.left + Qs.width, fs.left + fs.width) - Ts,
          height: Math.min(Qs.top + Qs.height, fs.top + fs.height) - ws
        }
      },
      nQ = (ss, Qs) => Qs.x >= ss.left && Qs.x < ss.left + ss.width && Qs.y >= ss.top && Qs.y < ss.top + ss.height,
      NQ = (ss, Qs) => {
        let fs = null,
          Ts = 1 / 0;
        for (const ws of Qs) {
          const Qs = eQ(ws);
          (ws.visible || ws.clip) && nQ(Qs, ss) && (Qs.width * Qs.height < Ts && (fs = ws, Ts = Qs.width * Qs.height))
        }
        return fs
      },
      cQ = ss => {
        let Qs = null;
        for (const fs of ss) {
          if (!fs.visible) continue;
          if (!Qs) {
            Qs = fs;
            continue
          }
          const ss = Math.min(Qs.rect.height, fs.rect.height) / 2,
            Ts = fs.rect.top - Qs.rect.top;
          (Ts < -ss || Math.abs(Ts) <= ss && fs.rect.left < Qs.rect.left) && (Qs = fs)
        }
        return Qs
      },
      GQ = (ss, Qs, fs, Ts, ws) => {
        const Ds = ws % Qs,
          Ks = Math.floor(ws / Qs);
        return {
          left: ss.left + Ds * fs,
          top: ss.top + Ks * Ts,
          width: ss.width,
          height: ss.height
        }
      },
      jQ = ".EntireInventoryWrapper .Inventory, .HotBarGameItemsContainer",
      CQ = ".LazyLoadedItemWrapper",
      kQ = ["[data-inven-idx]", "[data-recipe-key]", "[role=button]", "button", "input:not([type=hidden])", "textarea", ".CreativeCategoryTab", ".CreativeCategoryDropdownButton", ".CreativeCategoryDropdownOption", "[data-craft-ingredient]"].join(","),
      hQ = [
        ["hotbar", ".HotBarGameItemsContainer"],
        ["gameButtons", ".ClientGameInventoryButtons"],
        ["categories", ".CreativeCategoryRail"],
        ["recipe", ".CraftableInfo"],
        ["armour", ".ArmourItemSlots"],
        ["main", ".InvenBodyRight"],
        ["left", ".InvenLeftSide"]
      ],
      ZQ = ["gameButtons", "categories", "left", "recipe", "armour", "main", "hotbar"],
      LQ = ss => ss.hasAttribute("data-inven-idx") ? "slot" : ss.hasAttribute("data-recipe-key") ? "recipe" : ss.hasAttribute("data-craft-ingredient") || (0, sQ.w)(ss) ? "info" : (0, bs.U)(ss) ? "textField" : "button",
      dQ = (ss, Qs) => "slot" === Qs ? Number(ss.getAttribute("data-inven-idx")) : null,
      tQ = ss => ss.matches(CQ) ? ss.querySelector(kQ) : ss,
      JQ = ss => {
        var Qs, fs;
        return {
          element: ss,
          recipe: null !== (Qs = ss && (null === (fs = tQ(ss)) || void 0 === fs ? void 0 : fs.getAttribute("data-recipe-key"))) && void 0 !== Qs ? Qs : null
        }
      },
      rQ = ss => {
        const Qs = tQ(ss);
        if (!Qs) return {
          kind: "pending",
          idx: null
        };
        const fs = LQ(Qs);
        return {
          kind: fs,
          idx: dQ(Qs, fs)
        }
      },
      uQ = ss => {
        const Qs = [];
        for (const [fs, Ts] of hQ) {
          ss.matches(Ts) && Qs.push([fs, ss]);
          for (const ws of ss.querySelectorAll(Ts)) Qs.push([fs, ws])
        }
        return Qs
      },
      IQ = (ss, Qs) => {
        for (const [fs, Ts] of ss)
          if (Ts.contains(Qs)) return fs;
        return "other"
      },
      pQ = (ss, Qs, fs, Ts, ws, Ds, Ks, ls) => {
        var Fs;
        const vs = ss.children,
          Us = DQ(vs[0].getBoundingClientRect()),
          Hs = [{
            element: vs[0],
            rect: Us
          }];
        if (Ds.push(Hs[0]), 0 === Us.width || 0 === Us.height) return;
        let as = 1;
        for (; as < vs.length && Math.abs(vs[as].getBoundingClientRect().top - Us.top) < 1;) as++;
        const Bs = ss => {
            const Qs = {
              element: vs[ss],
              rect: DQ(vs[ss].getBoundingClientRect())
            };
            return Ds.push(Qs), Hs.push(Qs), Qs.rect
          },
          Os = as > 1 ? Bs(1).left - Us.left : Us.width,
          As = vs.length > as ? Bs(as).top - Us.top : Us.height,
          Ms = Ks.find(ss, Qs);
        let ys = null;
        if (Ms) {
          var es;
          const {
            container: ss,
            box: Qs
          } = Ms;
          ys = null !== (es = ls.get(ss)) && void 0 !== es ? es : null, ys || (ys = {
            top: ss.scrollTop,
            left: ss.scrollLeft,
            box: Qs,
            viewport: Ts,
            targets: [],
            probes: [],
            holdsOthers: !1
          }, ls.set(ss, ys)), ys.probes.push(...Hs)
        }
        const ns = ws.length;
        for (let Cs = 0; Cs < vs.length; Cs++) {
          var Ns, cs, Gs;
          const ss = vs[Cs],
            Qs = GQ(Us, as, Os, As, Cs),
            Ds = ss.firstElementChild ? ss.querySelector(kQ) : null,
            Ks = Ds ? LQ(Ds) : "pending";
          ws.push({
            key: wQ(ss),
            rect: Qs,
            panel: fs,
            scrollGroup: null !== (Ns = null === Ms || void 0 === Ms ? void 0 : Ms.group) && void 0 !== Ns ? Ns : null,
            visible: FQ(Qs, Ts, null === Ms || void 0 === Ms ? void 0 : Ms.box),
            clip: null !== (cs = null === Ms || void 0 === Ms ? void 0 : Ms.box) && void 0 !== cs ? cs : null,
            element: ss,
            kind: Ks,
            idx: Ds ? dQ(Ds, Ks) : null,
            scrollContainer: null !== (Gs = null === Ms || void 0 === Ms ? void 0 : Ms.container) && void 0 !== Gs ? Gs : null
          })
        }
        null === (Fs = ys) || void 0 === Fs || Fs.targets.push(...ws.slice(ns))
      },
      xQ = ss => ss instanceof Element && null !== ss.closest(CQ),
      qQ = ss => null !== ss.scrollContainer && xQ(ss.element);
    class mQ {
      constructor() {
        this.latched = null, this.presses = 0
      }
      press(ss, Qs, fs, Ts) {
        this.latched = {
          source: ss,
          focusKey: Qs,
          sinceMs: fs,
          hold: {
            id: ++this.presses,
            holdMs: Ts
          }
        }
      }
      update(ss, Qs, fs) {
        const Ts = this.latched;
        return Ts ? ss && Qs === Ts.focusKey ? fs - Ts.sinceMs < Ts.hold.holdMs ? null : (this.latched = null, Ts.source) : (this.latched = null, null) : null
      }
      getHold() {
        var ss, Qs;
        return null !== (ss = null === (Qs = this.latched) || void 0 === Qs ? void 0 : Qs.hold) && void 0 !== ss ? ss : null
      }
      reset() {
        this.latched = null
      }
    }
    var iQ = fs(10055);
    const VQ = {
        kind: "none"
      },
      EQ = ss => ({
        x: ss.clientX,
        y: ss.clientY
      }),
      zQ = () => 2 * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
    class YQ {
      constructor() {
        this.hovered = VQ, this.signature = "", this.holding = !1, this.lastPoint = {
          clientX: 0,
          clientY: 0
        }
      }
      sync(ss, Qs, fs, Ts, ws) {
        const Ds = null !== Qs ? {
            kind: "slot",
            idx: Qs
          } : fs ? {
            kind: "element",
            element: fs
          } : VQ,
          Ks = `${ws}|${Math.round(Ts.clientX)},${Math.round(Ts.clientY)}`,
          ls = (Fs = this.hovered, vs = Ds, "slot" === Fs.kind && "slot" === vs.kind ? Fs.idx === vs.idx : "element" === Fs.kind && "element" === vs.kind ? Fs.element === vs.element : Fs.kind === vs.kind);
        var Fs, vs;
        if (ls && Ks === this.signature) return;
        const Us = !ls || ws !== this.holding || "" === this.signature;
        this.signature = Ks, this.holding = ws, this.lastPoint = Ts;
        const Hs = this.hovered;
        if (this.hovered = Ds, "slot" === Ds.kind) return this.leaveElement(Hs, null, Ts), void(Us ? ss.hover(Ds.idx, Ts) : ss.moveTo(Ts));
        if (ls) return void("element" === Ds.kind ? (0, bs.t)(Ds.element, Ds.element, EQ(Ts)) : ss.hover(null, Ts));
        ss.hover(null, Ts);
        const as = "element" === Ds.kind ? Ds.element : null;
        "element" === Hs.kind ? (0, bs.t)(Hs.element, as, EQ(Ts)) : as && (0, bs.t)(null, as, EQ(Ts))
      }
      invalidate() {
        this.signature = ""
      }
      clear(ss) {
        const Qs = this.hovered;
        this.hovered = VQ, this.signature = "", "none" !== Qs.kind && (this.leaveElement(Qs, null, this.lastPoint), ss && "slot" === Qs.kind && ss.hover(null, this.lastPoint))
      }
      leaveElement(ss, Qs, fs) {
        "element" === ss.kind && (0, bs.t)(ss.element, Qs, EQ(fs))
      }
    }
    class gQ {
      constructor() {
        this.lastTiltedMs = -1 / 0
      }
      update(ss, Qs) {
        Cs(ss) && (this.lastTiltedMs = Qs)
      }
      allowsClick(ss) {
        return ss - this.lastTiltedMs > 150
      }
    }
    class bQ {
      constructor() {
        this.remainder = 0, this.container = null
      }
      isScrolling(ss) {
        return 0 !== (0, Os.j)(ss, .2).y
      }
      step(ss, Qs, fs) {
        ss !== this.container && (this.container = ss, this.remainder = 0);
        const Ts = ks(Qs, fs).y;
        if (0 === Ts) return this.remainder = 0, !1;
        const ws = this.remainder + Ts,
          Ds = Math.trunc(ws);
        if (this.remainder = ws - Ds, 0 === Ds) return !1;
        const Ks = ss.scrollTop;
        return ss.scrollTop = Ks + Ds, ss.scrollTop !== Ks
      }
      current() {
        var ss;
        return null !== (ss = this.container) && void 0 !== ss && ss.isConnected ? this.container : null
      }
      reset() {
        this.remainder = 0, this.container = null
      }
    }
    var WQ = fs(10058);
    const XQ = "[data-pad-inventory-default]",
      RQ = ".HotBarGameItemsContainer .InvenItem.Selected",
      PQ = {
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
      oQ = [
        ["primary", "inventoryPrimary"],
        ["secondary", "inventorySecondary"],
        ["quickMove", "inventoryQuickMove"],
        ["hotbarSwap", "inventoryHotbarSwap"],
        ["back", "inventoryClose"],
        ["openButton", "inventory"]
      ],
      SQ = ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryHotbarSwap", "inventoryClose", "inventoryDrop"],
      sf = ["inventoryPanelPrevious", "inventoryPanelNext", "menuPageUp", "menuPageDown"],
      Qf = [...SQ, ...sf],
      ff = () => {
        return ss = (0, Us.j)("inventory"), !Qf.map(Us.j).includes(ss) && !(0, Os.G)(ss);
        var ss
      },
      Tf = new Set(["slotPrimary", "slotSecondary", "slotQuickMove", "pressPrimary", "pressSecondary", "openKeyboard"]),
      wf = (ss, Qs) => {
        const fs = !(null === Qs || void 0 === Qs || !Qs.isHolding());
        return function(ss, Qs) {
          const fs = ss.find((ss => ss.visible && Qs(ss)));
          if (fs) return fs;
          for (var Ts = arguments.length, ws = new Array(Ts > 2 ? Ts - 2 : 0), Ds = 2; Ds < Ts; Ds++) ws[Ds - 2] = arguments[Ds];
          for (const Ks of ws) {
            const Qs = cQ(ss.filter(Ks));
            if (Qs) return Qs
          }
          return cQ(ss)
        }(ss, (ss => {
          const {
            element: Qs
          } = ss;
          return Qs.matches(XQ) || null !== Qs.querySelector(XQ) || Qs.matches(RQ)
        }), (ss => "slot" === ss.kind ? fs || null !== ss.idx && !(null === Qs || void 0 === Qs || !Qs.hasItemAt(ss.idx)) : "recipe" === ss.kind || "pending" === ss.kind), (ss => "slot" === ss.kind || "button" === ss.kind))
      };
    class Df {
      constructor() {
        this.set = null, this.observer = new MutationObserver((ss => {
          ss.some((ss => !xQ(ss.target))) && (this.set = null)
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
              Qs = [];
            let fs = !1;
            const Ts = {
                width: window.innerWidth,
                height: window.innerHeight
              },
              ws = new Map,
              Ds = new QQ(Qs);
            for (const Hs of document.querySelectorAll(jQ)) {
              const Us = uQ(Hs);
              fs ||= null !== Hs.querySelector(".CreativeCategoryTab");
              for (const fs of Hs.querySelectorAll(`${CQ}:first-child`)) {
                const Ks = fs.parentElement;
                pQ(Ks, Hs, IQ(Us, Ks), Ts, ss, Qs, Ds, ws)
              }
              for (const fs of Hs.querySelectorAll(kQ)) {
                var Ks, ls, Fs, vs;
                if (fs.closest(CQ) || fs.closest("[data-pad-ignore]")) continue;
                const as = null === (Ks = fs.parentElement) || void 0 === Ks ? void 0 : Ks.closest(kQ);
                if (as && Hs.contains(as)) continue;
                const Bs = LQ(fs),
                  Os = dQ(fs, Bs);
                if (-1 === Os) continue;
                const As = DQ(fs.getBoundingClientRect());
                Qs.push({
                  element: fs,
                  rect: As
                });
                const Ms = Ds.findForParent(fs.parentElement, Hs),
                  ys = Ms && !ws.has(Ms.container) ? Ms : null;
                (ys ? KQ(As) : lQ(As, Ts)) && ss.push({
                  key: wQ(fs),
                  rect: As,
                  panel: IQ(Us, fs),
                  scrollGroup: null !== (ls = null === ys || void 0 === ys ? void 0 : ys.group) && void 0 !== ls ? ls : null,
                  visible: FQ(As, Ts, null === ys || void 0 === ys ? void 0 : ys.box),
                  clip: null !== (Fs = null === ys || void 0 === ys ? void 0 : ys.box) && void 0 !== Fs ? Fs : null,
                  element: fs,
                  kind: Bs,
                  idx: Os,
                  scrollContainer: null !== (vs = null === ys || void 0 === ys ? void 0 : ys.container) && void 0 !== vs ? vs : null
                })
              }
            }
            for (const [Hs, as] of ws) as.holdsOthers = Qs.some((ss => ss.element !== Hs && Hs.contains(ss.element) && !ss.element.closest(CQ)));
            const Us = new Map;
            for (const Hs of ss) Us.set(Hs.element, Hs);
            return {
              targets: ss,
              byElement: Us,
              hasCategories: fs,
              probes: Qs,
              scrollers: ws
            }
          })(), this.observer.disconnect();
          for (const ss of document.querySelectorAll(jQ)) this.observer.observe(ss, {
            childList: !0,
            subtree: !0,
            attributes: !0,
            attributeFilter: ["class", "disabled", "aria-disabled", "tabindex", "data-inven-idx"]
          })
        }
        return this.set
      }
      scrolled(ss) {
        !this.set || ss instanceof Element && ((ss, Qs) => {
          const fs = ss.scrollers.get(Qs);
          if (!fs || fs.holdsOthers || Qs.scrollLeft !== fs.left) return !1;
          const Ts = Qs.scrollTop - fs.top;
          if (0 === Ts) return !0;
          fs.top = Qs.scrollTop;
          for (const ws of fs.probes) ws.rect.top -= Ts;
          for (const ws of fs.targets) ws.rect.top -= Ts, ws.visible = FQ(ws.rect, fs.viewport, fs.box);
          return !0
        })(this.set, ss) || (this.set = null)
      }
      revalidate() {
        this.set && this.set.probes.some((ss => {
          return Qs = ss.rect, fs = ss.element.getBoundingClientRect(), !(Qs.left === fs.left && Qs.top === fs.top && Qs.width === fs.width && Qs.height === fs.height);
          var Qs, fs
        })) && (this.set = null)
      }
      disconnect() {
        this.observer.disconnect(), this.set = null
      }
    }
    const Kf = new class {
        constructor() {
          this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(Os.B.map((ss => [ss, (0, As.b)(Os.F)]))), this.stickRepeat = new Os.d((0, As.b)(Os.hb)), this.pageUpTimer = (0, As.b)(Os.cb), this.pageDownTimer = (0, As.b)(Os.cb), this.stickGate = new cs, this.pointer = null, this.activePress = null, this.dropLatch = new mQ, this.scroller = new bQ, this.scrollStickClick = new gQ, this.hover = new YQ, this.lastRealPointer = null, this.placeAfterCategory = null, this.hotbarPick = null, this.ring = new Ys, this.targets = new Df, this.hasCategories = !1, this.wasShowing = !1, this.state = iQ.b, this.isActive = () => (0, Ss.i)(), this.isShowing = () => "inventory" === Hs.b.getActiveConsumerName() && (0, Bs.j)(), this.getState = () => this.state, this.isSteppingSlots = () => this.isShowing() && null === this.pointer, this.onDeactivate = () => {
            this.endInteraction((0, Ss.h)()), (0, Ss.i)() || this.forgetSurface()
          }, this.forgetSurface = () => {
            var ss;
            this.reopenSlotIdx = null !== (ss = this.focused ? rQ(this.focused).idx : null) && void 0 !== ss ? ss : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, Ss.q)(), this.panelMemory.clear(), this.targets.disconnect()
          }, this.onFrame = ss => {
            (0, ls.unstable_batchedUpdates)((() => {
              this.frame(ss)
            }))
          }, this.shouldBlockRealPointer = ss => ss.isTrusted && !(0, ys.p)(ss) && this.isShowing(), this.noteRealPointer = ss => {
            ss instanceof MouseEvent && ss.isTrusted && !(0, ys.p)(ss) && (this.lastRealPointer ??= {
              x: 0,
              y: 0
            }, this.lastRealPointer.x = ss.clientX, this.lastRealPointer.y = ss.clientY)
          }, this.wakePressActs = ss => {
            var Qs;
            return ss === (0, Us.j)("inventoryClose") ? !(null !== (Qs = (0, Ss.h)()) && void 0 !== Qs && Qs.isHolding()) : !(ss !== (0, Us.j)("inventory") || !ff()) || ((0, Os.G)(ss) ? this.isNavButton(ss) : sf.some((Qs => (0, Us.j)(Qs) === ss)))
          }
        }
        frame(ss) {
          var Qs, fs, Ts, ws, Ds;
          const Ks = (0, Ss.h)();
          if (!(0, Bs.j)()) return void(this.wasShowing && (this.endInteraction(Ks), this.rehoverRealPointer()));
          this.wasShowing = !0, this.applyFocusRequest(), ss.wokeDevice && this.focusWakePointer(!(null === Ks || void 0 === Ks || !Ks.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, as.e)().inventoryNavigation || this.pointer || this.engagePointer();
          const ls = performance.now();
          this.handleNavigation(ss, ls), this.handlePanels(ss), this.handlePaging(ss, ls), this.handleScroll(ss), this.handleButtons(ss, ls, Ks), this.applyFocusRequest(), this.pointer && this.hoverAtPointer();
          const Fs = this.ensureFocus(),
            vs = this.focusContext(Ks);
          this.ring.show(Fs);
          const Hs = "slot" === vs.kind ? vs.idx : null,
            Os = null !== (Qs = null === (fs = vs.actionElement) || void 0 === fs ? void 0 : fs.querySelector(".DoCraftItem")) && void 0 !== Qs ? Qs : vs.actionElement;
          this.pointer ? (this.hover.sync(Ks, Hs, Os, ((ss, Qs) => {
            const fs = Qs ? zQ() : 0;
            return {
              clientX: ss.x - fs,
              clientY: ss.y - fs
            }
          })(this.pointer, vs.holding), vs.holding), Xs.set({
            x: this.pointer.x,
            y: this.pointer.y,
            visible: !0,
            pressed: ss.isHeld((0, Us.j)("inventoryPrimary"))
          })) : Fs && this.focused && this.hover.sync(Ks, Hs, Os, ((ss, Qs) => {
            if (!Qs) return {
              clientX: ss.left + ss.width - 10,
              clientY: ss.top + ss.height / 2 - 10
            };
            const fs = zQ();
            return {
              clientX: ss.left + ss.width / 2 - fs,
              clientY: ss.top + ss.height / 2 - fs
            }
          })(Fs, vs.holding), vs.holding), this.publishState({
            showing: !0,
            kind: vs.kind,
            holding: vs.holding,
            slotHasItem: vs.slotHasItem,
            pressHints: null !== (Ts = null === (ws = vs.press) || void 0 === ws ? void 0 : ws.hints) && void 0 !== Ts ? Ts : null,
            hasCategories: this.hasCategories,
            hasList: !!this.focusTarget && qQ(this.focusTarget),
            openButtonCloses: ff(),
            steppingSlots: null === this.pointer,
            quickMoveToHotbar: "slot" === vs.kind && !(null === (Ds = vs.actionElement) || void 0 === Ds || !Ds.closest(".CreativeItemSlots")),
            dropStackHold: this.dropLatch.getHold(),
            hotbarPicking: null !== this.hotbarPick
          })
        }
        focusWakePointer(ss) {
          var Qs;
          const fs = (0, Bs.e)();
          if (!fs) return;
          this.targets.revalidate();
          const Ts = this.getTargets().targets;
          this.setFocus(null !== (Qs = NQ(fs, Ts)) && void 0 !== Qs ? Qs : ss ? yQ(fs, Ts, (ss => {
            let {
              rect: Qs
            } = ss;
            const Ts = Math.max(Qs.left - fs.x, 0, fs.x - (Qs.left + Qs.width)),
              ws = Math.max(Qs.top - fs.y, 0, fs.y - (Qs.top + Qs.height));
            return Math.hypot(Ts, ws) <= Math.min(Qs.width, Qs.height) / 2
          })) : null, !1), "cursor" === (0, as.e)().inventoryNavigation && (this.pointer = {
            x: fs.x,
            y: fs.y,
            speedRamp: 0
          })
        }
        rehoverRealPointer() {
          const ss = this.lastRealPointer;
          if (!ss || "keyboardMouse" !== Fs.d.get("activeInputDevice")) return;
          const Qs = document.elementFromPoint(ss.x, ss.y);
          Qs && (0, bs.t)(null, Qs, ss)
        }
        endInteraction(ss) {
          this.wasShowing = !1, this.hotbarPick = null, this.releasePress(), this.dropLatch.reset(), this.scroller.reset();
          for (const Qs of this.dpadTimers.values()) Qs.reset();
          this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(ss), this.ring.hide(), this.releasePointer(), this.publishState(iQ.b)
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
          if (null === ss || void 0 === ss || !ss.isConnected || !ss.closest(jQ)) return null;
          const Qs = ss.getBoundingClientRect();
          return Qs.width > 0 && Qs.height > 0 ? {
            left: Qs.left,
            top: Qs.top,
            width: Qs.width,
            height: Qs.height
          } : null
        }
        ensureFocus() {
          const ss = this.readFocusRect();
          if (ss || this.pointer) return ss;
          const {
            targets: Qs,
            byElement: fs
          } = this.getTargets();
          let Ts = null,
            ws = !1;
          if (this.lastRect) Ts = yQ(vQ(this.lastRect), Qs);
          else {
            var Ds, Ks;
            const ss = ((ss, Qs) => {
                const fs = document.querySelector(".EntireInventoryWrapper [data-pad-inventory-start]");
                return fs ? wf(ss.filter((ss => fs.contains(ss.element))), Qs) : null
              })(Qs, (0, Ss.h)()),
              ls = Qs.find((ss => null !== ss.idx && ss.idx === this.reopenSlotIdx)),
              Fs = document.querySelector(RQ);
            ws = null !== ss || void 0 !== ls, Ts = null !== (Ds = null !== (Ks = null !== ss && void 0 !== ss ? ss : ls) && void 0 !== Ks ? Ks : Fs && fs.get(Fs)) && void 0 !== Ds ? Ds : cQ(Qs)
          }
          return this.setFocus(Ts, ws), this.lastRect
        }
        setFocus(ss) {
          let Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          ss && (this.focused = ss.element, this.focusTarget = ss, this.panelMemory.set(ss.panel, ss.element), Qs && ss.scrollContainer && ((ss, Qs) => {
            const fs = ss.getBoundingClientRect(),
              Ts = ps(Qs),
              ws = Qs.scrollTop;
            return fs.top < Ts.top ? Qs.scrollTop -= Ts.top - fs.top : fs.bottom > Ts.bottom && (Qs.scrollTop += fs.bottom - Ts.bottom), Qs.scrollTop !== ws
          })(ss.element, ss.scrollContainer) && this.targets.invalidate(), this.lastRect = this.readFocusRect(), this.followFocusJump())
        }
        followFocusJump() {
          if (this.pointer)
            if ("cursor" === (0, as.e)().inventoryNavigation) {
              if (this.lastRect) {
                const ss = vQ(this.lastRect);
                this.pointer = {
                  x: ss.x,
                  y: ss.y,
                  speedRamp: 0
                }
              }
            } else this.releasePointer()
        }
        engagePointer() {
          const ss = this.lastRect ? vQ(this.lastRect) : {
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
          this.pointer = null, Xs.hide()
        }
        hoverAtPointer() {
          var ss;
          const Qs = NQ(this.pointer, this.getTargets().targets);
          this.focusTarget = Qs, (null === Qs || void 0 === Qs ? void 0 : Qs.element) !== this.focused && (this.focused = null !== (ss = null === Qs || void 0 === Qs ? void 0 : Qs.element) && void 0 !== ss ? ss : null, Qs && (this.panelMemory.set(Qs.panel, Qs.element), this.lastRect = this.readFocusRect()))
        }
        moveCursor(ss, Qs) {
          const fs = this.focusTarget,
            Ts = fs && (0, as.e)().cursorMagnetism ? vQ(eQ(fs)) : null;
          this.pointer = Gs(this.pointer, {
            stick: ss.leftStick,
            moveDeadzone: (0, as.e)().moveDeadzone,
            dpad: Qs,
            dtMs: ss.dtMs,
            cursorSpeedPercent: (0, as.e)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: {
              overInteractive: !1,
              magnetTarget: Ts
            }
          })
        }
        move(ss) {
          this.targets.revalidate();
          const Qs = this.currentTarget();
          Qs && this.setFocus(MQ(Qs, this.getTargets().targets, ss))
        }
        step(ss) {
          const Qs = this.pointer;
          if (Qs && (this.releasePointer(), !this.focused)) return this.targets.revalidate(), void this.setFocus(((ss, Qs, fs) => {
            var Ts;
            const ws = {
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
            return null !== (Ts = MQ(ws, Qs, fs)) && void 0 !== Ts ? Ts : yQ(ss, Qs)
          })(Qs, this.getTargets().targets, ss));
          this.move(ss)
        }
        isNavButton(ss) {
          return !SQ.some((Qs => (0, Us.j)(Qs) === ss)) && !(ss === (0, Us.j)("inventory") && ff())
        }
        handleNavigation(ss, Qs) {
          const fs = (0, as.e)().inventoryNavigation,
            Ts = {
              x: 0,
              y: 0
            };
          let ws = null;
          for (const Fs of Os.B) {
            const Ds = this.isNavButton(Fs) && ss.isHeld(Fs);
            Ds && (Ts.x += PQ[Fs].x, Ts.y += PQ[Fs].y), this.dpadTimers.get(Fs).update(Ds, Qs) && "cursor" !== fs && (ws ??= Fs)
          }
          const Ds = this.stickGate.update(ss.leftStick, (0, as.e)().moveDeadzone);
          if (ws && (this.step(ws), this.stickGate.lock()), "slot" !== fs) {
            const Qs = ((ss, Qs, fs, Ts) => "hybrid" !== ss ? "cursor" === ss : !Ts && (Qs || fs))(fs, null !== this.pointer, Ds, null !== ws);
            return Qs && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(ss, "cursor" === fs ? Ts : {
              x: 0,
              y: 0
            }))
          }
          const Ks = (0, Os.j)(ss.leftStick, (0, as.e)().moveDeadzone),
            ls = this.stickRepeat.update(Ds ? (0, Os.ib)(Ks) : null, Qs);
          ls && this.move(ls)
        }
        applyCategoryPlace() {
          const ss = this.placeAfterCategory;
          if (!ss) return;
          this.placeAfterCategory = null, this.targets.invalidate();
          const Qs = yQ(vQ(ss.rect), this.getTargets().targets, (Qs => Qs.scrollGroup === ss.scrollGroup));
          this.setFocus(Qs, !1)
        }
        applyFocusRequest() {
          const ss = (0, Ss.q)();
          ss && (this.targets.invalidate(), this.setFocus((0, Ss.d)(this.getTargets().targets, ss)))
        }
        handlePanels(ss) {
          var Qs, fs, Ts;
          const ws = ss.wasPressed((0, Us.j)("inventoryPanelPrevious")),
            Ds = ss.wasPressed((0, Us.j)("inventoryPanelNext"));
          if (!ws && !Ds) return;
          const {
            targets: Ks
          } = this.getTargets(), ls = (Fs = ((ss, Qs) => {
            const fs = [];
            for (const ws of ss) ws.visible && !fs.includes(ws.panel) && fs.push(ws.panel);
            const Ts = ss => {
              const Ts = Qs.indexOf(ss);
              return -1 === Ts ? Qs.length + fs.indexOf(ss) : Ts
            };
            return fs.sort(((ss, Qs) => Ts(ss) - Ts(Qs)))
          })(Ks, ZQ), vs = null !== (Qs = null === (fs = this.focusTarget) || void 0 === fs ? void 0 : fs.panel) && void 0 !== Qs ? Qs : null, Hs = Ds ? 1 : -1, 0 === Fs.length ? null : Fs[UQ(null === vs ? -1 : Fs.indexOf(vs), Fs.length, Hs)]);
          var Fs, vs, Hs;
          if (null === ls) return;
          const as = this.panelMemory.get(ls),
            Bs = Ks.filter((ss => ss.panel === ls)),
            Os = null !== (Ts = Bs.find((ss => ss.element === as && ss.visible))) && void 0 !== Ts ? Ts : wf(Bs, (0, Ss.h)());
          this.setFocus(Os)
        }
        handlePaging(ss, Qs) {
          const fs = (0, Us.j)("menuPageUp"),
            Ts = (0, Us.j)("menuPageDown"),
            ws = this.pageUpTimer.update(ss.isHeld(fs), Qs),
            Ds = this.pageDownTimer.update(ss.isHeld(Ts), Qs);
          if (!ws && !Ds) return;
          const Ks = Ds ? 1 : -1;
          if (!ss.wasPressed(Ds ? Ts : fs) && this.hasCategories) return;
          if ((ss => {
              const Qs = Array.from(document.querySelectorAll(".EntireInventoryWrapper .CreativeCategoryTab"));
              if (0 === Qs.length) return !1;
              const fs = Qs.findIndex((ss => ss.classList.contains("Selected"))),
                Ts = Qs[UQ(fs, Qs.length, ss)];
              return (0, bs.r)(Ts, (0, bs.E)(Ts)), !0
            })(Ks)) {
            var ls, Fs;
            this.targets.invalidate();
            const ss = null !== (ls = null === (Fs = this.focusTarget) || void 0 === Fs ? void 0 : Fs.scrollGroup) && void 0 !== ls ? ls : null,
              Qs = this.readFocusRect();
            return void(this.placeAfterCategory = null !== ss && Qs && !this.pointer ? {
              rect: Qs,
              scrollGroup: ss
            } : null)
          }
          const {
            targets: vs
          } = this.getTargets(), Hs = this.currentTarget(), as = Hs && qQ(Hs) ? Hs : vs.find((ss => qQ(ss) && ss.visible));
          if (!as) return;
          const Bs = ((ss, Qs, fs, Ts) => {
            if (null === ss.scrollGroup) return null;
            const ws = vQ(ss.rect),
              Ds = ws.x,
              Ks = ws.y + ("Down" === fs ? Ts : -Ts);
            let ls = null,
              Fs = 1 / 0;
            for (const vs of Qs) {
              if (vs.scrollGroup !== ss.scrollGroup || vs.key === ss.key) continue;
              const Qs = vQ(vs.rect);
              if ("Down" === fs ? Qs.y <= ws.y : Qs.y >= ws.y) continue;
              const Ts = Math.hypot(Qs.x - Ds, Qs.y - Ks);
              Ts < Fs && (ls = vs, Fs = Ts)
            }
            return ls
          })(as, vs, Ks > 0 ? "Down" : "Up", as.scrollContainer.clientHeight);
          this.setFocus(null !== Bs && void 0 !== Bs ? Bs : as)
        }
        handleScroll(ss) {
          var Qs, fs, Ts, ws, Ds, Ks;
          if (!this.scroller.isScrolling(ss.rightStick)) return void this.scroller.reset();
          const {
            targets: ls
          } = this.getTargets(), Fs = this.pointer, vs = !Fs && this.focusTarget && qQ(this.focusTarget) ? this.focusTarget.scrollContainer : null, Us = Fs && (null === (Qs = ls.find((ss => ss.clip && nQ(ss.clip, Fs)))) || void 0 === Qs ? void 0 : Qs.scrollContainer), Hs = null !== (fs = null !== (Ts = null !== (ws = this.scroller.current()) && void 0 !== ws ? ws : Us) && void 0 !== Ts ? Ts : vs) && void 0 !== fs ? fs : null === (Ds = ls.find(qQ)) || void 0 === Ds ? void 0 : Ds.scrollContainer;
          if (!Hs || !this.scroller.step(Hs, ss.rightStick, ss.dtMs)) return;
          this.targets.scrolled(Hs);
          const as = Fs || (null === (Ks = this.focusTarget) || void 0 === Ks ? void 0 : Ks.scrollContainer) !== Hs ? null : this.readFocusRect();
          if (!as) return;
          const Bs = ps(Hs),
            Os = vQ(as);
          if (Os.y < Bs.top || Os.y > Bs.bottom) {
            const ss = this.focusTarget.scrollGroup,
              Qs = yQ(Os, this.getTargets().targets, (Qs => Qs.scrollGroup === ss));
            this.setFocus(Qs, !1)
          }
        }
        focusContext(ss) {
          const {
            kind: Qs,
            idx: fs
          } = this.focused ? rQ(this.focused) : {
            kind: null,
            idx: null
          }, Ts = this.focused ? tQ(this.focused) : null, ws = Ts ? (0, WQ.c)(Ts) : null;
          return {
            kind: Qs,
            idx: fs,
            actionElement: Ts,
            press: ws,
            hasPress: null !== ws,
            hasBack: !(null === ws || void 0 === ws || !ws.back),
            holding: ss.isHolding(),
            slotHasItem: null !== fs && ss.hasItemAt(fs)
          }
        }
        handleButtons(ss, Qs, fs) {
          var Ts, ws;
          if (!this.activePress || ss.isHeld(this.activePress.button) && (Ts = this.activePress.target, ws = this.focused, null !== Ts.recipe ? JQ(ws).recipe === Ts.recipe : ws === Ts.element) || this.releasePress(), this.scrollStickClick.update(ss.rightStick, Qs), !this.handleHotbarPick(ss, fs)) {
            for (const [Ts, ws] of oQ) {
              const Ds = (0, Us.j)(ws);
              if (!ss.wasPressed(Ds) || "openButton" === Ts && !ff()) continue;
              if ("RS" === Ds && !this.scrollStickClick.allowsClick(Qs)) continue;
              const Ks = this.focusContext(fs),
                ls = Ps(Ts, Ks);
              ls && this.runIntent(ls, Ks, Ds, fs)
            }
            this.handleDrop(ss, Qs, fs)
          }
        }
        handleHotbarPick(ss, Qs) {
          const fs = this.hotbarPick;
          if (!fs) return !1;
          const Ts = ss.wasPressed((0, Us.j)("inventoryPrimary")) || ss.wasPressed((0, Us.j)("inventoryHotbarSwap"));
          if (!Ts && !ss.wasPressed((0, Us.j)("inventoryClose")) && !Qs.isHolding()) return !(ss.wasPressed((0, Us.j)("inventory")) && ff());
          const ws = this.focusTarget;
          Ts && "hotbar" === (null === ws || void 0 === ws ? void 0 : ws.panel) && null !== ws.idx && ws.idx !== fs.idx && (Qs.swapWithHotbar(ws.idx, fs.idx), this.afterAction()), this.hotbarPick = null;
          const Ds = fs.element.isConnected ? this.getTargets().byElement.get(fs.element) : void 0;
          return Ds && this.setFocus(Ds), !0
        }
        startHotbarPick(ss) {
          var Qs;
          const {
            targets: fs,
            byElement: Ts
          } = this.getTargets(), ws = document.querySelector(RQ), Ds = null !== (Qs = ws && Ts.get(ws)) && void 0 !== Qs ? Qs : fs.find((ss => "hotbar" === ss.panel));
          Ds && this.focused && (this.hotbarPick = {
            idx: ss,
            element: this.focused
          }, this.setFocus(Ds))
        }
        focusKey() {
          return this.focused ? wQ(this.focused) : null
        }
        handleDrop(ss, Qs, fs) {
          const Ts = (0, Us.j)("inventoryDrop");
          if (ss.wasPressed(Ts)) {
            const ss = (ws = this.focusContext(fs)).holding ? {
              kind: "Vl"
            } : "slot" === ws.kind && ws.slotHasItem && null !== ws.idx ? {
              kind: "slot",
              idx: ws.idx
            } : null;
            return void(ss && (this.dropFrom(ss, !1, fs), this.dropLatch.press(ss, this.focusKey(), Qs, Ms.b[(0, as.e)().tapHoldTime].dropStackMs), this.afterAction()))
          }
          var ws;
          const Ds = this.dropLatch.update(ss.isHeld(Ts), this.focusKey(), Qs);
          Ds && ((ss, Qs, fs) => "Vl" === ss.kind ? Qs : !Qs && fs(ss.idx))(Ds, fs.isHolding(), fs.hasItemAt) && (this.dropFrom(Ds, !0, fs), this.afterAction())
        }
        dropFrom(ss, Qs, fs) {
          "Vl" === ss.kind ? fs.dropHeld(Qs, this.slotPoint()) : fs.dropSlot(ss.idx, Qs)
        }
        slotPoint() {
          return this.pointer ? {
            clientX: this.pointer.x,
            clientY: this.pointer.y
          } : this.lastRect ? (ss => {
            const Qs = vQ(ss);
            return {
              clientX: Qs.x,
              clientY: Qs.y
            }
          })(this.lastRect) : {
            clientX: 0,
            clientY: 0
          }
        }
        runIntent(ss, Qs, fs, Ts) {
          const ws = Qs.idx,
            Ds = Qs.actionElement;
          switch (Ds && Tf.has(ss) && (0, ys.t)(Ds), ss) {
            case "slotPrimary":
              Ts.primary(ws, this.slotPoint());
              break;
            case "slotSecondary":
              Ts.secondary(ws, this.slotPoint());
              break;
            case "slotQuickMove":
              Ts.quickMove(ws, this.slotPoint());
              break;
            case "hotbarPick":
              this.startHotbarPick(ws);
              break;
            case "pressPrimary":
            case "pressSecondary":
              this.startPress(Qs.press, "pressPrimary" === ss ? "primary" : "secondary", fs);
              break;
            case "click":
              (0, bs.r)(Ds, (0, bs.E)(Ds));
              break;
            case "openKeyboard":
              (0, bs.U)(Ds) && (0, bs.Q)(Ds);
              break;
            case "pressBack":
              Qs.press.back();
              break;
            case "cancel":
              Ts.cancel();
              break;
            case "close":
              return this.releasePress(), void Ts.close()
          }
          this.afterAction()
        }
        startPress(ss, Qs, fs) {
          this.releasePress(), ss.press(Qs) && (this.activePress = {
            handlers: ss,
            button: fs,
            target: JQ(this.focused)
          })
        }
        releasePress() {
          var ss, Qs, fs;
          null === (ss = this.activePress) || void 0 === ss || null === (Qs = (fs = ss.handlers).release) || void 0 === Qs || Qs.call(fs), this.activePress = null
        }
        afterAction() {
          this.targets.invalidate(), this.hover.invalidate()
        }
        publishState(ss) {
          ((ss, Qs) => {
            var fs, Ts, ws, Ds, Ks, ls;
            return ss.showing === Qs.showing && ss.kind === Qs.kind && ss.holding === Qs.holding && ss.slotHasItem === Qs.slotHasItem && (null === (fs = ss.pressHints) || void 0 === fs ? void 0 : fs.primary) === (null === (Ts = Qs.pressHints) || void 0 === Ts ? void 0 : Ts.primary) && (null === (ws = ss.pressHints) || void 0 === ws ? void 0 : ws.secondary) === (null === (Ds = Qs.pressHints) || void 0 === Ds ? void 0 : Ds.secondary) && (null === (Ks = ss.pressHints) || void 0 === Ks ? void 0 : Ks.back) === (null === (ls = Qs.pressHints) || void 0 === ls ? void 0 : ls.back) && ss.hasCategories === Qs.hasCategories && ss.hasList === Qs.hasList && ss.openButtonCloses === Qs.openButtonCloses && ss.steppingSlots === Qs.steppingSlots && ss.hotbarPicking === Qs.hotbarPicking && ss.quickMoveToHotbar === Qs.quickMoveToHotbar && ss.dropStackHold === Qs.dropStackHold
          })(ss, this.state) || (this.state = ss, vs.k.oU(iQ.e, ss))
        }
      },
      lf = ["pointermove", "pointerover", "pointerout", "mouseover", "mouseout"];
    var Ff = fs(10061),
      vf = fs(340),
      Uf = fs(1794),
      Hf = fs(9515);
    const af = "[data-pad-secondary]",
      Bf = ss => ss instanceof HTMLElement && (0, sQ.s)(ss) && !(0, sQ.w)(ss),
      Of = ss => {
        const Qs = ss.querySelector(af);
        if (Qs && Bf(Qs)) return Qs;
        for (const ws of null !== (fs = null === (Ts = ss.parentElement) || void 0 === Ts ? void 0 : Ts.children) && void 0 !== fs ? fs : []) {
          var fs, Ts;
          if (ws !== ss && ws.matches(af) && Bf(ws)) return ws
        }
        return null
      },
      Af = (ss, Qs, fs, Ts) => Math.max(0, Math.max(ss, fs) - Math.min(Qs, Ts)),
      Mf = (ss, Qs, fs, Ts) => Math.max(0, Math.min(Qs, Ts) - Math.max(ss, fs)),
      yf = (ss, Qs, fs) => {
        const Ts = (ss.left + ss.right) / 2,
          ws = (ss.top + ss.bottom) / 2,
          Ds = (Qs.left + Qs.right) / 2,
          Ks = (Qs.top + Qs.bottom) / 2;
        if ("Left" === fs || "Right" === fs) {
          const ls = "Right" === fs ? 1 : -1;
          return {
            forwardGap: "Right" === fs ? Qs.left - ss.right : ss.left - Qs.right,
            centreForward: (Ds - Ts) * ls,
            sidewaysGap: Af(ss.top, ss.bottom, Qs.top, Qs.bottom),
            sidewaysOverlap: Mf(ss.top, ss.bottom, Qs.top, Qs.bottom),
            centreSideways: Math.abs(Ks - ws),
            startSideways: Math.abs(Qs.top - ss.top),
            fromSidewaysSize: ss.bottom - ss.top,
            toSidewaysSize: Qs.bottom - Qs.top,
            toLength: Qs.right - Qs.left
          }
        }
        const ls = "Down" === fs ? 1 : -1;
        return {
          forwardGap: "Down" === fs ? Qs.top - ss.bottom : ss.top - Qs.bottom,
          centreForward: (Ks - ws) * ls,
          sidewaysGap: Af(ss.left, ss.right, Qs.left, Qs.right),
          sidewaysOverlap: Mf(ss.left, ss.right, Qs.left, Qs.right),
          centreSideways: Math.abs(Ds - Ts),
          startSideways: Math.abs(Qs.left - ss.left),
          fromSidewaysSize: ss.right - ss.left,
          toSidewaysSize: Qs.right - Qs.left,
          toLength: Qs.bottom - Qs.top
        }
      },
      ef = ss => ss.centreForward > .5 && ss.forwardGap >= -ss.toLength / 2,
      nf = ss => {
        const Qs = ss.sidewaysOverlap > 0 ? 0 : 2 * ss.fromSidewaysSize,
          fs = ss.fromSidewaysSize > 1.5 * ss.toSidewaysSize ? ss.startSideways : ss.centreSideways;
        return Math.max(0, ss.forwardGap) + 3 * ss.sidewaysGap + Qs + .1 * fs
      },
      Nf = (ss, Qs) => Mf(ss.top, ss.bottom, Qs.top, Qs.bottom) > 0 || Qs.bottom - Qs.top > Qs.right - Qs.left,
      Gf = (ss, Qs, fs, Ts, ws, Ds) => {
        const Ks = ws ? Cf(ss, Qs, fs, ws) : new Set,
          ls = hf(ss, Qs, fs, Ks);
        return ls < 0 && Ks.size > 0 && Ds ? jf(ss, Qs, fs, Ds) : Ts && ls >= 0 ? kf(ss, Qs, fs, Ts, ls, Ks) : ls
      },
      jf = (ss, Qs, fs, Ts) => {
        const ws = new Set,
          Ds = hf(ss, Qs, "Up", ws) >= 0,
          Ks = hf(ss, Qs, "Down", ws) >= 0,
          ls = new Set;
        return Qs.forEach(((Qs, fs) => {
          const ws = Qs.top + Qs.bottom < ss.top + ss.bottom;
          Ts[fs] && !(ws ? Ds : Ks) || ls.add(fs)
        })), hf(ss, Qs, fs, ls)
      },
      Cf = (ss, Qs, fs, Ts) => {
        const ws = new Set;
        return "Left" !== fs && "Right" !== fs || Qs.forEach(((Qs, fs) => {
          Ts[fs] && Mf(ss.top, ss.bottom, Qs.top, Qs.bottom) <= 0 && ws.add(fs)
        })), ws
      },
      kf = (ss, Qs, fs, Ts, ws, Ds) => {
        const Ks = yf(ss, Qs[ws], fs).forwardGap;
        let ls = ws,
          Fs = Ts[ws],
          vs = 1 / 0;
        return Qs.forEach(((Qs, Us) => {
          const Hs = Ts[Us];
          if (Ds.has(Us) || Hs < Fs || Hs === Fs && ls === ws) return;
          const as = yf(ss, Qs, fs);
          if (!ef(as) || as.forwardGap < 0 || as.forwardGap >= Ks) return;
          const Bs = nf(as);
          (Hs > Fs || Bs < vs) && (ls = Us, Fs = Hs, vs = Bs)
        })), ls
      },
      hf = (ss, Qs, fs, Ts) => {
        let ws = -1,
          Ds = 1 / 0;
        if (Qs.forEach(((Qs, Ks) => {
            const ls = ((ss, Qs, fs) => {
              const Ts = yf(ss, Qs, fs);
              if (!ef(Ts)) return null;
              const ws = Math.max(0, Ts.forwardGap);
              return Ts.sidewaysOverlap <= 0 && Ts.sidewaysGap > 2 * (ws + 1) ? null : nf(Ts)
            })(ss, Qs, fs);
            null !== ls && ls < Ds && !Ts.has(Ks) && (Ds = ls, ws = Ks)
          })), ws < 0) return -1;
        const Ks = Qs[ws],
          ls = yf(ss, Ks, fs).forwardGap;
        let Fs = ls,
          vs = ws;
        return Qs.forEach(((Qs, Ds) => {
          if (Ds === ws || Ts.has(Ds) || !((ss, Qs, fs) => {
              const Ts = "Left" === fs || "Right" === fs,
                ws = Ts ? Mf(ss.top, ss.bottom, Qs.top, Qs.bottom) : Mf(ss.left, ss.right, Qs.left, Qs.right),
                Ds = Ts ? Math.min(ss.bottom - ss.top, Qs.bottom - Qs.top) : Math.min(ss.right - ss.left, Qs.right - Qs.left);
              return ws > 0 && ws >= Ds / 2
            })(Qs, Ks, fs)) return;
          const Us = yf(ss, Qs, fs);
          ef(Us) && Us.forwardGap + Us.toLength <= ls + 1 && Us.forwardGap < Fs && (Fs = Us.forwardGap, vs = Ds)
        })), vs
      },
      Zf = (ss, Qs) => {
        let fs = -1,
          Ts = 1 / 0;
        return Qs.forEach(((Qs, ws) => {
          const Ds = Math.max(Qs.left - ss.x, 0, ss.x - Qs.right),
            Ks = Math.max(Qs.top - ss.y, 0, ss.y - Qs.bottom),
            ls = Math.hypot(Ds, Ks);
          ls < Ts && (Ts = ls, fs = ws)
        })), fs
      },
      Lf = (ss, Qs) => {
        const fs = Math.min(ss.bottom - ss.top, Qs.bottom - Qs.top) / 2;
        return Math.abs(ss.top - Qs.top) > fs ? ss.top - Qs.top : ss.left - Qs.left
      },
      df = ss => {
        let Qs = -1;
        for (let fs = 0; fs < ss.length; fs++)(Qs < 0 || Lf(ss[fs], ss[Qs]) < 0) && (Qs = fs);
        return Qs
      };
    var tf = fs(1848),
      Jf = fs(10070),
      rf = fs(10077);
    const uf = ss => {
        if ("death" !== ss || "inGame" !== Fs.d.get("gameState") || "off" === (0, as.e)().quickChat || null === (0, tf.c)()) return !1;
        const Qs = (0, Us.j)("chat");
        return Qs !== (0, Us.j)("menuConfirm") && Qs !== (0, Us.j)("menuBack")
      },
      If = new Jf.d;
    var pf = fs(5243),
      xf = fs(10086),
      qf = fs(10092);
    const mf = ss => {
        let Qs = null;
        for (const fs of ss.querySelectorAll("[data-pad-tabs]"))(0, sQ.s)(fs) && (!Qs || Number(fs.dataset.padTabs) < Number(Qs.dataset.padTabs)) && (Qs = fs);
        return Qs
      },
      Vf = (ss, Qs, fs, Ts) => {
        ss.focusWhenFound((() => {
          const ws = ss.pickInitial(Qs);
          if (ws && !fs.has(ws) && (null === Ts || void 0 === Ts || !Ts.contains(ws))) return ws;
          const Ds = ((ss, Qs) => {
              const fs = Qs => ss.getEnabledCandidates(Qs).filter((ss => !ss.closest("[data-pad-tabs]")));
              for (const Ts of (0, sQ.m)(Qs)) {
                const ss = fs(Ts);
                if (ss.length > 0) return ss
              }
              return fs(Qs)
            })(ss, Qs).filter((ss => !fs.has(ss))),
            Ks = df(Ds.map((ss => ss.getBoundingClientRect())));
          return Ks >= 0 ? Ds[Ks] : null
        }), 3e3)
      },
      Ef = (ss, Qs, fs, Ts) => {
        var ws;
        const Ds = ((ss, Qs) => {
          if (0 === ss.length) return null;
          const fs = ss.findIndex((ss => "true" === ss.dataset.padSelected));
          return fs < 0 ? Qs > 0 ? ss[0] : ss[ss.length - 1] : ss[(fs + Qs + ss.length) % ss.length]
        })([...fs.querySelectorAll("[data-pad-tab]")].filter((ss => (0, sQ.s)(ss) && !(0, sQ.w)(ss))), Ts);
        if (!Ds) return;
        const Ks = null !== (ws = null === ss || void 0 === ss ? void 0 : ss.getFocused()) && void 0 !== ws ? ws : null,
          ls = !(null === Ks || void 0 === Ks || !Ks.isConnected) && fs.contains(Ks),
          Fs = ss && !ls ? new Set(ss.getEnabledCandidates(Qs)) : null;
        (0, bs.e)(Ds), ss && (Fs ? Vf(ss, Qs, Fs, fs) : ss.setFocus(Ds, {
          byUser: !0
        }))
      },
      zf = ss => {
        var Qs;
        const fs = ps(null !== (Qs = Ls(ss, "x")) && void 0 !== Qs ? Qs : ss),
          Ts = (0, sQ.i)(ss).filter((ss => !(0, sQ.w)(ss))),
          ws = Ts.filter((ss => xs(ss.getBoundingClientRect(), fs)));
        return (ws.length > 0 ? ws : Ts).sort(((ss, Qs) => Lf(ss.getBoundingClientRect(), Qs.getBoundingClientRect())))
      },
      Yf = (ss, Qs, fs) => {
        const Ts = [...Qs.querySelectorAll("[data-pad-row]")].filter(sQ.s),
          ws = ss.getFocused(),
          Ds = ws ? Ts.findIndex((ss => ss.contains(ws))) : -1;
        let Ks = 0,
          ls = fs > 0 ? 0 : Ts.length - 1;
        if (Ds >= 0 && ws) Ks = Math.max(0, zf(Ts[Ds]).indexOf(ws)), ls = Ds + fs;
        else if (ws) {
          const ss = ws.getBoundingClientRect(),
            Qs = Ts.map((Qs => {
              const Ts = Qs.getBoundingClientRect();
              return fs > 0 ? Ts.top >= ss.top : Ts.bottom <= ss.bottom
            }));
          ls = fs > 0 ? Qs.indexOf(!0) : Qs.lastIndexOf(!0)
        }
        for (let Fs = ls; Fs >= 0 && Fs < Ts.length; Fs += fs) {
          const Qs = zf(Ts[Fs]);
          if (Qs.length > 0) return void ss.setFocus(Qs[Math.min(Ks, Qs.length - 1)], {
            byUser: !0
          })
        }
      },
      gf = (ss, Qs, fs) => {
        var Ts, ws;
        const Ds = null !== (Ts = null === ss || void 0 === ss ? void 0 : ss.getFocused()) && void 0 !== Ts ? Ts : null,
          Ks = null !== Ds && void 0 !== Ds && Ds.closest("[data-pad-row]") ? "x" : "y",
          ls = null !== (ws = Ds ? Ls(Ds, Ks, Qs) : null) && void 0 !== ws ? ws : ts(Qs, Ks);
        if (!ls) return;
        const Fs = Ds ? (0, bs.E)(Ds) : null;
        if (Is(ls, Ks, fs * ("y" === Ks ? ls.clientHeight : ls.clientWidth) * .85), !ss || !Fs) return;
        const vs = ps(ls),
          Us = ss.getEnabledCandidates(Qs).filter((ss => ls.contains(ss) && xs(ss.getBoundingClientRect(), vs))),
          Hs = Zf(Fs, Us.map((ss => ss.getBoundingClientRect())));
        Hs >= 0 && ss.setFocus(Us[Hs], {
          scroll: !1,
          byUser: !0
        })
      };
    let bf = null;
    const Wf = (ss, Qs) => {
        var fs, Ts;
        const ws = Qs.querySelector("[data-pad-friends-column]"),
          Ds = ss.getFocused();
        if (!ws || !Ds || !ws.contains(Ds)) return !1;
        const Ks = ss.getEnabledCandidates(Qs).filter((ss => !ws.contains(ss))),
          ls = Zf((0, bs.E)(Ds), Ks.map((ss => ss.getBoundingClientRect()))),
          Fs = null === (fs = bf) || void 0 === fs ? void 0 : fs.deref();
        return ss.setFocus(null !== Fs && void 0 !== Fs && Fs.isConnected ? Fs : null !== (Ts = Ks[ls]) && void 0 !== Ts ? Ts : null, {
          byUser: !0
        }), !0
      },
      Xf = ss => {
        const Qs = (0, Us.j)(ss);
        return (0, Os.G)(Qs) || Hf.s.some((ss => (0, Us.j)(ss) === Qs)) ? null : Qs
      },
      Rf = (ss, Qs) => {
        const fs = Xf(Qs);
        return null !== fs && ss.wasPressed(fs)
      },
      Pf = function(ss, Qs, fs) {
        let Ts = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const ws = (ss => {
            var Qs, fs;
            return null !== (Qs = null === (fs = mf(ss)) || void 0 === fs ? void 0 : fs.querySelector("[data-pad-tab][data-pad-selected='true']")) && void 0 !== Qs ? Qs : null
          })(Qs),
          Ds = ss && ws ? new Set(ss.getEnabledCandidates(Qs)) : null;
        (0, Ff.c)(), fs === vf.p.SETTINGS && (0, Uf.g)(Fs.d.get("openEverythingMenuName")) ? Fs.d.set({
          openEverythingMenuName: fs
        }) : (0, Uf.A)((0, qf.e)("padMenuShortcut"), fs, Ts), ss && Ds && ws && Vf(ss, Qs, Ds, ws.closest("[data-pad-tabs]"))
      },
      of = ss => null !== ss.closest(".Dropdown-root") || null !== ss.querySelector(".Dropdown-root.is-open"),
      Sf = ss => null !== (0, xf.d)() && "popup" !== ss.layer.kind && !mf(ss.root) && !of(ss.root),
      sT = (0, As.b)(Os.cb),
      QT = (0, As.b)(Os.cb),
      fT = (ss, Qs, fs) => {
        if (((ss, Qs) => {
            const fs = (0, Us.j)("chat");
            return uf(Qs) && ss.isHeld(fs) ? "hold" === If.update(ss.wasPressed(fs), ss.isHeld(fs), performance.now(), Ms.b[(0, as.e)().tapHoldTime].wheelMs) && (Hs.b.consumeButton(fs), vs.k.oU(rf.j), !0) : (If.release(), !1)
          })(Qs, fs.layer.kind)) return !0;
        const Ts = fs.root;
        for (const [Ks, ls] of [
            ["menuTabPrevious", -1],
            ["menuTabNext", 1]
          ])
          if (Qs.wasPressed((0, Us.j)(Ks))) {
            const Qs = of(Ts) ? null : mf(Ts);
            if (Qs) Ef(ss, Ts, Qs, ls);
            else if (Sf(fs)) {
              var ws;
              const Qs = ss ? new Set(ss.getEnabledCandidates(Ts)) : null;
              null !== (ws = (0, xf.d)()) && void 0 !== ws && ws(ls) && ss && Qs && Vf(ss, Ts, Qs, null)
            } else ss && Yf(ss, Ts, ls);
            return !0
          } for (const [Ks, ls, Fs] of [
            ["menuPageUp", -1, sT],
            ["menuPageDown", 1, QT]
          ]) {
          const fs = (0, Us.j)(Ks);
          if (Qs.wasPressed(fs) && Fs.reset(), Fs.update(Qs.isHeld(fs), performance.now())) return gf(ss, Ts, ls), !0
        }
        const Ds = "popup" === fs.layer.kind;
        return Rf(Qs, "pause") ? (Ds || (0, Uf.n)() && "menu" !== fs.layer.kind || Pf(ss, Ts, (0, Uf.n)() ? vf.p.SETTINGS : (0, pf.e)()), !0) : !!Rf(Qs, "leaderboard") && ("home" === fs.layer.kind ? (ss => {
          const Qs = [...ss.querySelectorAll("[data-pad-notifications]")].find(sQ.s);
          Qs && (0, bs.e)(Qs)
        })(Ts) : Ds || Pf(ss, Ts, vf.p.LOBBY_LEADERBOARD, "inGame" === Fs.d.get("gameState")), !0)
      },
      TT = (ss, Qs, fs) => {
        if (fT(ss, Qs, fs)) return !0;
        const Ts = "home" === fs.layer.kind;
        if (Qs.wasPressed((0, Us.j)("menuSecondary"))) {
          const Qs = ss.getFocused(),
            ws = Qs ? Of(Qs) : null;
          if (ws) return (0, bs.e)(ws), !0;
          if (Ts) {
            const Qs = fs.root.querySelector("[data-pad-search] input");
            return Qs && (0, sQ.t)(Qs, fs.root) ? (ss.setFocus(Qs, {
              byUser: !0
            }), (0, bs.e)(Qs)) : Fs.d.set({
              searchOpen: !0
            }), !0
          }
        }
        return !(!Ts || !Rf(Qs, "inventory")) && (((ss, Qs) => {
          var fs, Ts;
          const ws = Qs.querySelector("[data-pad-friends-column]");
          if (!ws || !(0, sQ.s)(ws)) return void(0, Uf.A)((0, qf.e)("padMenuShortcut"), vf.p.SOCIAL);
          if (Wf(ss, Qs)) return;
          const Ds = null !== (fs = null === (Ts = ws.querySelector("[data-pad-friends-start]")) || void 0 === Ts ? void 0 : Ts.getBoundingClientRect().top) && void 0 !== fs ? fs : -1 / 0,
            Ks = ss.getEnabledCandidates(ws),
            ls = Ks.filter((ss => ss.getBoundingClientRect().top >= Ds)),
            Fs = ls.length > 0 ? ls : Ks,
            vs = df(Fs.map((ss => ss.getBoundingClientRect())));
          ss.setFocus(vs >= 0 ? Fs[vs] : null, {
            byUser: !0
          })
        })(ss, fs.root), !0)
      },
      wT = ss => {
        var Qs, fs, Ts;
        const ws = (0, bs.G)(ss);
        if (null !== ws) return ws;
        const Ds = (null !== (Qs = null !== (fs = null !== (Ts = ss.getAttribute("aria-label")) && void 0 !== Ts ? Ts : ss.getAttribute("title")) && void 0 !== fs ? fs : ss.textContent) && void 0 !== Qs ? Qs : "").replace(/\s+/g, " ").trim();
        return Ds ? `${ss.tagName}:${Ds.slice(0,100)}` : null
      };
    class DT {
      constructor() {
        this.remembered = new Map, this.history = []
      }
      enter(ss) {
        const Qs = this.history.indexOf(ss);
        if (Qs >= 0) {
          for (const ss of this.history.splice(Qs + 1)) this.remembered.delete(ss);
          return !0
        }
        return this.remembered.delete(ss), this.history.push(ss), this.history.length > 32 && this.forget(this.history[0]), !1
      }
      forget(ss) {
        this.remembered.delete(ss);
        const Qs = this.history.indexOf(ss);
        Qs >= 0 && this.history.splice(Qs, 1)
      }
      remember(ss, Qs, fs, Ts) {
        const ws = wT(Qs),
          Ds = (0, bs.G)(Qs),
          Ks = null !== Ds && ((ss, Qs) => {
            let fs = 0;
            for (const Ts of ss.querySelectorAll("[data-pad-key], [href]"))
              if ((Ts.getAttribute("data-pad-key") === Qs || Ts.getAttribute("href") === Qs) && (fs++, fs > 1)) return !0;
            return !1
          })(fs, Ds) ? Math.max(0, this.twins(Ts(), Ds).indexOf(Qs)) : 0;
        this.remembered.set(ss, {
          element: new WeakRef(Qs),
          identity: ws,
          ordinal: Ks
        })
      }
      has(ss) {
        return this.remembered.has(ss)
      }
      recall(ss, Qs) {
        var fs, Ts;
        const ws = this.remembered.get(ss);
        if (!ws) return null;
        const Ds = ws.element.deref();
        if (Ds && Qs.includes(Ds)) return Ds;
        if (null === ws.identity) return null;
        const Ks = this.twins(Qs, ws.identity);
        return null !== (fs = null !== (Ts = Ks[ws.ordinal]) && void 0 !== Ts ? Ts : Ks[0]) && void 0 !== fs ? fs : null
      }
      twins(ss, Qs) {
        return ss.filter((ss => wT(ss) === Qs))
      }
    }
    var KT = fs(1345);
    const lT = ss => {
        const Qs = [];
        let fs = ss;
        for (; fs && fs !== document.body;) {
          const ss = getComputedStyle(fs).zIndex;
          "auto" !== ss && Qs.push(Number(ss) || 0), fs = fs.parentElement
        }
        return Qs.reverse()
      },
      FT = (ss, Qs) => {
        const fs = ((ss, Qs) => {
          const fs = Math.max(ss.length, Qs.length);
          for (let Ds = 0; Ds < fs; Ds++) {
            var Ts, ws;
            const fs = (null !== (Ts = ss[Ds]) && void 0 !== Ts ? Ts : 0) - (null !== (ws = Qs[Ds]) && void 0 !== ws ? ws : 0);
            if (0 !== fs) return fs
          }
          return 0
        })(lT(ss), lT(Qs));
        if (0 !== fs) return fs > 0;
        if (ss.contains(Qs)) return !1;
        if (Qs.contains(ss)) return !0;
        const Ts = ss.compareDocumentPosition(Qs);
        return !!(Ts & Node.DOCUMENT_POSITION_PRECEDING) || !(Ts & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      vT = (ss, Qs) => {
        var fs;
        return null !== (fs = FT(ss.root, Qs.root)) && void 0 !== fs ? fs : ss.order > Qs.order
      },
      UT = (ss, Qs) => Qs.some((Qs => !Qs.contains(ss) && !ss.contains(Qs) && !0 === FT(Qs, ss)));
    let HT = null,
      aT = null,
      BT = -1;
    const OT = () => {
        var ss;
        const Qs = null === (ss = document.timeline) || void 0 === ss ? void 0 : ss.currentTime,
          fs = "number" === typeof Qs ? Qs : null;
        if (null !== fs && fs === aT && BT === (0, KT.b)()) return HT;
        let Ts = null;
        const ws = [],
          Ds = [...document.querySelectorAll("[data-pad-covers]")].filter(sQ.s);
        for (const Ks of (0, KT.f)()) {
          const ss = Ks.getRoot(),
            Qs = !!ss && (0, sQ.s)(ss) && !UT(ss, Ds);
          if (Ks.shown && !Qs && ws.push(Ks), Ks.shown = Qs, !ss || !Qs) continue;
          const fs = {
            layer: Ks,
            root: ss,
            order: Ks.order
          };
          Ts && !vT(fs, Ts) || (Ts = fs)
        }
        HT = Ts, aT = fs, BT = (0, KT.b)();
        for (const Ks of ws)(0, KT.j)(Ks);
        return HT
      },
      AT = () => {
        const ss = OT();
        return !(null === ss || void 0 === ss || !ss.layer.close) && (ss.layer.close(), aT = null, !0)
      },
      MT = () => {
        var ss, Qs;
        return null !== (ss = null === (Qs = OT()) || void 0 === Qs ? void 0 : Qs.root) && void 0 !== ss ? ss : null
      },
      yT = ss => ss ? {
        ...ss,
        root: MT()
      } : null;
    let eT = null,
      nT = null,
      NT = (0, as.e)().menuNavigation,
      cT = null;
    const GT = new cs;
    let jT = null;
    vs.k.subscribe(as.d, (() => {
      const ss = (0, as.e)().menuNavigation;
      ss !== NT && (NT = ss, eT = null, nT = null)
    }));
    const CT = () => {
        var ss;
        return null !== (ss = eT) && void 0 !== ss ? ss : (0, as.e)().menuNavigation
      },
      kT = ss => {
        if (dT()) {
          if (cT = yT(ss), "hybrid" === CT()) return GT.lock(), void(nT = nT ? null : MT());
          eT = "focus" === CT() ? "cursor" : "focus"
        }
      },
      hT = () => {
        const ss = cT;
        return cT = null, ss
      };
    let ZT = {
      root: null,
      firstSeenMs: -1 / 0,
      atMs: -1 / 0,
      has: !1
    };
    const LT = function(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const fs = ZT.root === ss,
          Ts = fs ? ZT.firstSeenMs : Qs,
          ws = ZT.has || Qs - Ts > 1e3;
        return (!fs || !ws || Qs - ZT.atMs > 250) && (ZT = {
          root: ss,
          firstSeenMs: Ts,
          atMs: Qs,
          has: (0, sQ.n)(ss)
        }), ZT.has
      },
      dT = () => {
        const ss = MT();
        return null !== ss && LT(ss)
      },
      tT = () => {
        const ss = OT();
        return nT && (null === ss || void 0 === ss ? void 0 : ss.root) !== nT && (nT = null), (ss => {
          let {
            mode: Qs,
            hasLayer: fs,
            hasCandidates: Ts,
            hybridCursorEngaged: ws
          } = ss;
          return fs ? "cursor" !== Qs && Ts() ? "hybrid" === Qs && ws ? "cursor" : "focus" : "cursor" : null
        })({
          mode: CT(),
          hasLayer: null !== ss,
          hasCandidates: () => null !== ss && LT(ss.root),
          hybridCursorEngaged: null !== nT
        })
      },
      JT = () => "hybrid" === CT() && dT(),
      rT = "pad-focused";
    var uT = fs(5595),
      IT = fs(6148);
    const pT = "[data-pad-destructive]",
      xT = `${pT}, [data-pad-back]`,
      qT = ss => ({
        rect: ss.getBoundingClientRect(),
        destructive: ss.matches(pT),
        closes: null !== ss.closest("[data-pad-close-button]"),
        unavailable: ss.matches("[data-pad-unavailable]")
      }),
      mT = ss => {
        let {
          destructive: Qs,
          closes: fs,
          unavailable: Ts
        } = ss;
        return Qs ? fs ? 2 : 3 : Ts ? 1 : 0
      },
      iT = ss => {
        let Qs = -1;
        for (let fs = 0; fs < ss.length; fs++) {
          if (Qs < 0) {
            Qs = fs;
            continue
          }
          const Ts = ss[fs],
            ws = ss[Qs];
          mT(Ts) === mT(ws) ? Lf(Ts.rect, ws.rect) < 0 && (Qs = fs) : mT(Ts) < mT(ws) && (Qs = fs)
        }
        return Qs
      },
      VT = "[data-pad-tabs]",
      ET = "[data-pad-tab]",
      zT = (ss, Qs) => {
        const fs = ss.querySelector(`${ET}[data-pad-selected='true']`);
        return fs && Qs.includes(fs) ? fs : null
      },
      YT = (ss, Qs) => {
        let fs = Qs;
        for (let Ts = Qs.parentElement; Ts && !Ts.contains(ss); Ts = Ts.parentElement) fs = Ts;
        return fs
      };
    class gT {
      constructor() {
        this.contentReturn = null
      }
      redirect(ss, Qs, fs, Ts) {
        var ws, Ds;
        const Ks = ss.closest(VT),
          ls = Qs.closest(VT);
        var Fs;
        if (ls && ls !== Ks) return Ks || (this.contentReturn = new WeakRef(ss)), null !== (Fs = zT(ls, fs)) && void 0 !== Fs ? Fs : Qs;
        if (!Ks || ls) return Qs;
        const vs = YT(ss, Qs),
          Us = null === (ws = this.contentReturn) || void 0 === ws ? void 0 : ws.deref();
        return Us && vs.contains(Us) && fs.includes(Us) ? Us : null !== (Ds = this.pickRegionStart(vs, Ls(Qs, "y", Ts), fs)) && void 0 !== Ds ? Ds : Qs
      }
      findTabContent(ss, Qs, fs) {
        const Ts = ss.closest(VT);
        if (!Ts || !ss.matches(ET) || Ts.contains(Qs)) return null;
        const ws = Qs.closest(VT);
        if (ws && Number(ws.dataset.padTabs) <= Number(Ts.dataset.padTabs)) return null;
        const Ds = YT(ss, Qs);
        return fs.some((ss => Ds.contains(ss) && !ss.closest(xT))) || !Qs.closest(xT) ? Ds : null
      }
      pickContentStart(ss, Qs, fs) {
        return this.contentReturn = null, this.pickRegionStart(ss, Ls(ss, "y", fs), Qs)
      }
      pickReplacedContentStart(ss, Qs, fs, Ts) {
        if (!Qs.contains(ss)) return null;
        const ws = YT(Qs, ss),
          Ds = fs.filter((ss => Qs.contains(ss) && !ws.contains(ss) && !ss.closest(xT)));
        return 0 === Ds.length ? null : (this.contentReturn = null, this.pickRegionStart(Qs, Ls(Ds[0], "y", Ts), Ds))
      }
      backToStrip(ss, Qs, fs) {
        if (ss.closest(VT)) return null;
        const Ts = mf(fs);
        for (const ws of fs.querySelectorAll(VT)) {
          if (Number(ws.dataset.padTabs) <= 1 || ws === Ts) continue;
          const Ds = zT(ws, Qs),
            Ks = Ds ? YT(ss, ws).parentElement : null;
          if (Ds && Ks && Ks !== fs && fs.contains(Ks)) return this.contentReturn = new WeakRef(ss), Ds
        }
        return null
      }
      pickRegionStart(ss, Qs, fs) {
        const Ts = ps(Qs),
          ws = ss => {
            const Qs = fs.filter((Qs => ss.contains(Qs) && !Qs.closest(VT) && xs(Qs.getBoundingClientRect(), Ts))),
              ws = iT(Qs.map(qT));
            return ws >= 0 ? Qs[ws] : null
          };
        for (const Ds of (0, sQ.m)(ss)) {
          const ss = ws(Ds);
          if (ss) return ss
        }
        for (const Ds of ss.querySelectorAll(VT)) {
          const ss = zT(Ds, fs);
          if (ss) return ss
        }
        return ws(ss)
      }
    }
    const bT = "[data-pad-default-focus], .Dropdown-option.is-selected",
      WT = ".Dropdown-root.is-open > .Dropdown-menu",
      XT = "[data-pad-no-step-in]",
      RT = "[data-pad-tabs]",
      PT = "[data-pad-press-area]",
      oT = ss => {
        let Qs = ss;
        for (let fs = 0; Qs && fs <= 4; fs++, Qs = Qs.parentElement) {
          const fs = Qs.querySelector(".CircleInfo");
          if (fs) return Qs === ss || Qs.querySelectorAll(sQ.e).length <= 1 ? fs : null;
          if (Qs !== ss && Qs.querySelectorAll(sQ.e).length > 1) return null
        }
        return null
      },
      ST = (ss, Qs, fs) => {
        (0, bs.t)(ss, Qs, fs);
        const Ts = null !== ss && void 0 !== ss && ss.isConnected ? oT(ss) : null,
          ws = oT(Qs);
        Ts !== ws && (0, bs.t)(Ts, ws, ws ? (0, bs.E)(ws) : fs, {
          leaveBelow: ss,
          enterBelow: Qs
        })
      },
      sw = ss => ss.getBoundingClientRect(),
      Qw = (ss, Qs, fs) => {
        const Ts = new Set(fs);
        for (let ws = ss; ws; ws = ws === Qs ? null : ws.parentElement)
          if (Ts.has(ws)) return ws;
        return null
      },
      fw = (ss, Qs) => !ss.root || ss.root === Qs || Qs.matches(WT) && ss.root.contains(Qs);
    const Tw = new class {
      constructor() {
        this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new DT, this.tabStripNav = new gT, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepeatKey = null, this.confirmRepeated = !1, this.confirmRepeat = (0, As.b)(Os.t), this.dpadRepeats = new Map(Os.B.map((ss => [ss, (0, As.b)(Os.F)]))), this.stickRepeat = new Os.d((0, As.b)(Os.hb)), this.lastRefocusCheckMs = -1 / 0, this.enteredLayerAtMs = 0, this.lastFocusedCentre = null, this.lastActivatedKey = null, this.lastActivated = null, this.lastActivatedAtMs = -1 / 0, this.pendingFocus = null, this.tabOpenWait = null, this.retryMove = null, this.scrollRemainder = {
          x: 0,
          y: 0
        }, this.wasActive = !1, this.layerKind = null, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.listeners = new Set, this.dropdownLayers = new WeakMap, this.dropdownLayerCounter = 0
      }
      install() {
        const ss = Hs.b.register({
            name: "focus",
            isActive: () => (0, Bs.j)() && "focus" === tT(),
            onFrame: ss => {
              this.onFrame(ss)
            },
            onDeactivate: () => {
              this.deactivate()
            },
            wakePressActs: ss => (0, Hs.c)(ss) || ss === (0, Us.j)("menuConfirm") && (0, bs.M)((0, Bs.e)())
          }),
          Qs = (0, KT.l)((ss => {
            const Qs = (0, KT.o)(ss);
            null === ss.memoryKey && this.memory.forget(Qs), Qs === this.layerKey && (this.layerKey = null)
          }));
        let fs = -1 / 0;
        const Ts = Ks.e.onFrame((ss => {
            (0, Bs.j)() || ss.timestampMs - fs < 100 || (fs = ss.timestampMs, OT())
          })),
          ws = ss => {
            ss.isTrusted && ss.target instanceof Element && Ks.e.getActivePad() && this.noteChosenStop(ss.target)
          };
        return document.addEventListener("click", ws, !0), () => {
          ss(), Qs(), Ts(), document.removeEventListener("click", ws, !0), this.deactivate()
        }
      }
      noteChosenStop(ss) {
        var Qs, fs;
        const Ts = OT();
        if (!Ts || !Ts.root.contains(ss)) return;
        const ws = null !== (Qs = null === (fs = ss.closest(".Dropdown-root")) || void 0 === fs ? void 0 : fs.querySelector(".Dropdown-control")) && void 0 !== Qs ? Qs : ss,
          Ds = Qw(ws, Ts.root, this.getEnabledCandidates(Ts.root));
        if (!Ds) return;
        const Ks = (0, KT.o)(Ts.layer);
        Ks === this.layerKey && Ts.root === this.layerRoot || this.beginLayer(Ts, Ks), this.wasActive ? this.setFocus(Ds, {
          scroll: !1,
          byUser: !0
        }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = Ds, this.lastFocusedCentre = (0, bs.E)(Ds), this.rememberFocus(Ds), this.notify())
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
          this.stickRepeat.reset(), null !== (ss = this.focused) && void 0 !== ss && ss.isConnected && ST(this.focused, null, (0, bs.E)(this.focused)), this.notify()
        }
      }
      setFocus(ss) {
        var Qs;
        let {
          scroll: fs = !0,
          byUser: Ts = !1
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (Ts && (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1), ss === this.focused) return;
        const ws = null !== (Qs = this.focused) && void 0 !== Qs && Qs.isConnected ? this.focused : null;
        if (this.focused = ss, ss) {
          fs && (ss.classList.add(rT), ss.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: "instant"
          })), Ts && ((ss, Qs) => {
            const fs = Qs.closest("[data-pad-friends-column]");
            fs && ss && !fs.contains(ss) && (bf = new WeakRef(ss))
          })(ws, ss);
          const Qs = (0, bs.E)(ss);
          this.lastFocusedCentre = Qs, this.movedInLayer && this.rememberFocus(ss), ST(ws, ss, Qs), "false" === ss.getAttribute("aria-pressed") && ss.closest("[data-pad-select-on-focus]") && (0, bs.e)(ss)
        } else ws && ST(ws, null, (0, bs.E)(ws));
        this.notify()
      }
      rememberFocus(ss) {
        const Qs = this.layerRoot;
        this.layerKey && Qs && this.memory.remember(this.layerKey, ss, Qs, (() => this.getEnabledCandidates(Qs)))
      }
      noteCursorActivation(ss) {
        const Qs = OT();
        if (!Qs || !Qs.root.contains(ss)) return;
        const fs = this.getEnabledCandidates(Qs.root),
          Ts = new Set(fs);
        let ws = ss;
        for (; ws && !Ts.has(ws);) ws = ws === Qs.root ? null : ws.parentElement;
        if (!(ws instanceof HTMLElement)) return;
        const Ds = (0, KT.o)(Qs.layer);
        this.memory.enter(Ds), this.memory.remember(Ds, ws, Qs.root, (() => fs))
      }
      notePageEnteredByCursor(ss) {
        return this.memory.enter(ss)
      }
      recallStop(ss, Qs) {
        return this.findRemembered(ss, Qs)
      }
      focusWhenFound(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500,
          fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.pendingFocus = {
          find: ss,
          untilMs: performance.now() + Qs,
          holdWhile: fs
        }
      }
      getEnabledCandidates(ss) {
        return (0, sQ.i)(ss).filter((ss => !(0, sQ.w)(ss)))
      }
      onFrame(ss) {
        var Qs;
        const fs = OT();
        if (!fs) return;
        const Ts = null !== (Qs = this.findOpenDropdown(fs)) && void 0 !== Qs ? Qs : fs,
          ws = performance.now(),
          Ds = (0, KT.o)(Ts.layer);
        if (Ds !== this.layerKey || Ts.root !== this.layerRoot) {
          const Qs = this.focused;
          if (null !== this.layerKey && Ts.root === this.layerRoot && Qs && (0, sQ.t)(Qs, Ts.root)) this.continueLayer(Ds, Qs), this.wasActive || this.resume(Ts.root, ws);
          else {
            const Qs = !this.wasActive && !ss.wokeDevice,
              Ks = "death" === this.layerKind || Qs,
              ls = this.enterLayer(Ts, Ds);
            "popup" !== Ts.layer.kind || Ts !== fs || ls ? "menu" === Ts.layer.kind && Ks && "inGame" === Fs.d.get("gameState") && !(0, Ff.d)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = ws + uT.b) : (this.pressGuardExtends = Qs, this.pressGuardUntilMs = ws + (Qs ? uT.b : Ks ? 500 : 250))
          }
        } else this.wasActive || this.resume(Ts.root, ws);
        if (this.layerKind = Ts.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), ss.wokeDevice && this.focusPointedStop(Ts.root), this.validateFocus(Ts, ws), ws < this.pressGuardUntilMs && this.pressGuardExtends && (ss.wasPressed((0, Us.j)("menuConfirm")) || ss.wasPressed((0, Us.j)("menuBack"))) && (this.pressGuardUntilMs = ws + uT.b), ws >= this.pressGuardUntilMs && this.handleButtons(ss, Ts)) return;
        const Ks = "hybrid" === CT();
        if (Ks && (ss => {
            const Qs = MT();
            return Qs !== jT && (jT = Qs, GT.lock()), GT.update(ss, (0, as.e)().moveDeadzone)
          })(ss.leftStick)) return ls = this.getHandoff(), cT = yT(ls), nT = MT(), void Hs.b.handOffHeldInput();
        var ls;
        this.handleDirections(ss, Ts, ws, !Ks), this.handleScroll(ss, Ts)
      }
      findOpenDropdown(ss) {
        const Qs = ss.root.querySelector(WT);
        if (!Qs || !(0, sQ.s)(Qs)) return null;
        let fs = this.dropdownLayers.get(Qs);
        return fs || (this.dropdownLayerCounter++, fs = {
          id: `dropdown-${this.dropdownLayerCounter}`,
          kind: ss.layer.kind,
          getRoot: () => Qs,
          close: () => {
            (0, bs.n)(Qs)
          },
          memoryKey: null
        }, this.dropdownLayers.set(Qs, fs)), {
          layer: fs,
          root: Qs,
          order: ss.order
        }
      }
      focusPointedStop(ss) {
        const Qs = (0, Bs.e)(),
          fs = Qs ? document.elementFromPoint(Qs.x, Qs.y) : null;
        if (!fs || !ss.contains(fs)) return;
        const Ts = Qw(fs, ss, this.getEnabledCandidates(ss));
        Ts && this.setFocus(Ts, {
          scroll: !1,
          byUser: !0
        })
      }
      enterLayer(ss, Qs) {
        const fs = this.beginLayer(ss, Qs),
          Ts = hT();
        return Ts && fw(Ts, ss.root) ? (this.takeOver(ss.root, Ts, this.enteredLayerAtMs), fs) : (this.restoreLayerFocus(ss.root, fs), fs)
      }
      beginLayer(ss, Qs) {
        return this.layerKey = Qs, this.layerRoot = ss.root, this.lastActivatedKey = null, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoreOnFocusLoss = !1, this.retryMove = null, this.pendingFocus = null, this.confirmPressedOn = null, this.lastRefocusCheckMs = -1 / 0, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.enteredLayerAtMs = performance.now(), this.lastFocusedCentre = null, this.memory.enter(Qs)
      }
      restoreLayerFocus(ss, Qs) {
        const fs = Qs && this.layerKey ? this.findRemembered(ss, this.layerKey) : null;
        this.restoredFromMemory = null !== fs, this.setFocus(null !== fs && void 0 !== fs ? fs : this.pickInitial(ss, {
          waitForContent: !0
        }))
      }
      continueLayer(ss, Qs) {
        this.layerKey = ss;
        const fs = this.memory.enter(ss);
        this.restoreOnFocusLoss = fs, this.movedInLayer && !fs && this.rememberFocus(Qs)
      }
      resume(ss, Qs) {
        var fs;
        const Ts = hT();
        Ts && fw(Ts, ss) ? this.takeOver(ss, Ts, Qs) : null !== (fs = this.focused) && void 0 !== fs && fs.isConnected && ST(null, this.focused, (0, bs.E)(this.focused))
      }
      pickPreferred(ss) {
        var Qs;
        return null !== (Qs = this.layerKey ? this.findRemembered(ss, this.layerKey) : null) && void 0 !== Qs ? Qs : this.pickInitial(ss, {
          waitForContent: !0
        })
      }
      findRemembered(ss, Qs) {
        return this.memory.has(Qs) ? this.memory.recall(Qs, this.getEnabledCandidates(ss)) : null
      }
      getHandoff() {
        var ss, Qs, fs;
        const Ts = null !== (ss = this.focused) && void 0 !== ss && ss.isConnected ? this.focused : null,
          ws = null !== (Qs = this.layerRoot) && void 0 !== Qs && Qs.isConnected ? this.layerRoot : null;
        return {
          point: Ts ? (0, bs.E)(Ts) : null !== (fs = this.lastFocusedCentre) && void 0 !== fs ? fs : this.getLayerStartPoint(ws),
          element: Ts,
          direction: null
        }
      }
      getLayerStartPoint(ss) {
        if (!ss) return {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2
        };
        const Qs = this.pickInitial(ss, {
          includeDisabled: !0
        });
        return (0, bs.E)(null !== Qs && void 0 !== Qs ? Qs : ss)
      }
      takeOver(ss, Qs, fs) {
        const {
          element: Ts,
          direction: ws,
          point: Ds
        } = Qs, Ks = Ts instanceof HTMLElement && (0, sQ.t)(Ts, ss) ? Ts : null;
        if (!ws) {
          const Qs = this.focused;
          return Ks ? this.setFocus(Ks, {
            scroll: !1,
            byUser: !0
          }) : this.focusNearest(ss, Ds), void(this.focused && this.focused === Qs && this.focused.isConnected && ST(null, this.focused, (0, bs.E)(this.focused)))
        }
        if (this.dpadRepeats.get(ws).update(!0, fs), Ks) return this.setFocus(Ks, {
          scroll: !1,
          byUser: !0
        }), void this.move(ss, ws, fs, !0);
        const ls = this.getEnabledCandidates(ss),
          Fs = ls.map(sw),
          vs = Gf(new DOMRect(Ds.x, Ds.y, 0, 0), Fs, ws),
          Us = vs >= 0 ? vs : Zf(Ds, Fs);
        this.setFocus(Us >= 0 ? ls[Us] : this.pickInitial(ss), {
          byUser: !0
        })
      }
      focusNearest(ss, Qs) {
        const fs = this.getEnabledCandidates(ss),
          Ts = Zf(Qs, fs.map(sw));
        this.setFocus(Ts >= 0 ? fs[Ts] : this.pickInitial(ss), {
          byUser: !0
        })
      }
      pickDefault(ss) {
        let {
          includeDisabled: Qs = !1,
          exclude: fs = null
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Ts = [...ss.querySelectorAll(bT)].filter((Ts => (null === fs || void 0 === fs || !fs.has(Ts)) && (Qs ? (0, sQ.z)(Ts, ss) : (0, sQ.t)(Ts, ss)))),
          ws = iT(Ts.map(qT));
        return ws >= 0 ? Ts[ws] : null
      }
      pickNewAreaStart(ss, Qs) {
        const fs = [...ss.querySelectorAll(PT)].filter(sQ.s);
        for (const Ts of [...(0, sQ.m)(ss), ...fs]) {
          if (Qs.has(Ts)) continue;
          const ss = this.getEnabledCandidates(Ts),
            fs = iT(ss.map(qT));
          if (fs >= 0) return ss[fs]
        }
        return null
      }
      pickInitial(ss) {
        let {
          includeDisabled: Qs = !1,
          waitForContent: fs = !1,
          enteredAtMs: Ts = this.enteredLayerAtMs
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const ws = this.pickDefault(ss, {
          includeDisabled: Qs
        });
        if (ws) return ws;
        const Ds = ss => Qs ? (0, sQ.i)(ss) : this.getEnabledCandidates(ss);
        let Ks = [];
        for (const as of(0, sQ.m)(ss))
          if (Ks = Ds(as), Ks.length > 0) break;
        if (0 === Ks.length) {
          if (fs && performance.now() - Ts < 1e4 && (0, sQ.r)(ss)) return null;
          Ks = Ds(ss)
        }
        const ls = Ks.map(sw),
          Fs = ps(null),
          vs = Ks.filter(((ss, Qs) => xs(ls[Qs], Fs))),
          Us = vs.length > 0 ? vs : Ks,
          Hs = iT(Us.map(qT));
        return Hs >= 0 ? Us[Hs] : null
      }
      validateFocus(ss, Qs) {
        if (this.pendingFocus) {
          var fs, Ts;
          const ws = this.pendingFocus.find();
          if (ws && (0, sQ.t)(ws, ss.root)) return this.pendingFocus = null, void this.setFocus(ws, {
            byUser: !0
          });
          Qs > this.pendingFocus.untilMs && (null === (fs = (Ts = this.pendingFocus).holdWhile) || void 0 === fs || !fs.call(Ts)) && (this.pendingFocus = null)
        }
        const ws = this.focused,
          Ds = !!ws && (0, sQ.t)(ws, ss.root);
        if (!(!Ds && ws && ws === this.lastActivated && Qs - this.lastActivatedAtMs < 5e3 && ss.root.contains(ws) && (0, sQ.s)(ws) && (0, sQ.w)(ws))) {
          if (!Ds && this.restoreOnFocusLoss && this.layerKey) return this.restoreOnFocusLoss = !1, this.movedInLayer = !1, this.scrolledInLayer = !1, this.enteredLayerAtMs = Qs, void this.restoreLayerFocus(ss.root, !0);
          if ((!Ds || !this.movedInLayer && !this.scrolledInLayer) && !(Qs - this.lastRefocusCheckMs < (Ds ? 200 : 50)))
            if (this.lastRefocusCheckMs = Qs, Ds) {
              const fs = Qs - this.enteredLayerAtMs < 15e3 ? this.pickPreferred(ss.root) : null,
                Ts = null !== fs && void 0 !== fs ? fs : this.restoredFromMemory ? null : this.pickDefault(ss.root);
              Ts && Ts !== ws && this.setFocus(Ts)
            } else {
              if (this.lastFocusedCentre && this.movedInLayer) {
                const Qs = this.pendingFocus;
                return this.focusNearest(ss.root, this.lastFocusedCentre), void(this.pendingFocus = Qs)
              }
              this.setFocus(this.pickPreferred(ss.root))
            }
        }
      }
      handleButtons(ss, Qs) {
        if (ss.wasPressed((0, Us.j)("menuToggleCursor"))) return kT(this.getHandoff()), !0;
        if (ss.wasPressed((0, Us.j)("menuBack"))) {
          const ss = (0, bs.n)(Qs.root);
          return ss ? this.setFocus(ss, {
            byUser: !0
          }) : Wf(this, Qs.root) || ((0, bs.i)(Qs.root) ? this.returnToOpener(Qs.root) : this.backToStrip(Qs.root) || AT()), !0
        }
        const fs = (0, Us.j)("menuConfirm");
        var Ts, ws;
        ss.wasPressed(fs) && (this.confirmPressedOn = this.focused, this.confirmRepeatKey = null !== (Ts = null === (ws = this.focused) || void 0 === ws ? void 0 : ws.getAttribute("data-pad-repeat")) && void 0 !== Ts ? Ts : null, this.confirmRepeated = ss.wokeDevice, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now()));
        if (ss.wasReleased(fs)) {
          const ss = this.confirmPressedOn;
          if (this.confirmPressedOn = null, ss && !this.confirmRepeated && ss === this.focused && ss.isConnected && !(0, sQ.w)(ss)) {
            const fs = ss.matches("[data-pad-tab]") ? ss.closest(RT) : null;
            fs ? this.enterTab(ss, fs, Qs.root, performance.now()) : this.activate(ss)
          }
          return !0
        }
        return this.repeatConfirm(ss, fs), TT(this, ss, Qs)
      }
      repeatConfirm(ss, Qs) {
        const fs = this.confirmPressedOn;
        fs && null !== this.confirmRepeatKey && ss.isHeld(Qs) && (fs === this.focused && fs.isConnected && !(0, sQ.w)(fs) && fs.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? fs.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.confirmRepeated = !0, this.activate(fs)) : this.confirmRepeatKey = null)
      }
      backToStrip(ss) {
        const Qs = this.focused;
        if (!(0, as.e)().menuBackToCategories) return !1;
        const fs = null !== Qs && void 0 !== Qs && Qs.isConnected ? this.tabStripNav.backToStrip(Qs, this.getEnabledCandidates(ss), ss) : null;
        return fs && this.setFocus(fs, {
          byUser: !0
        }), null !== fs
      }
      returnToOpener(ss) {
        const Qs = this.lastActivatedKey;
        Qs && (this.lastActivatedKey = null, this.focusWhenFound((() => {
          var fs;
          return null !== (fs = this.getEnabledCandidates(ss).find((ss => (0, bs.G)(ss) === Qs))) && void 0 !== fs ? fs : null
        })))
      }
      activate(ss) {
        var Qs;
        if ((0, IT.e)(ss) || (0, bs.I)(ss)) return;
        this.lastActivatedKey = null !== (Qs = (0, bs.G)(ss)) && void 0 !== Qs ? Qs : this.lastActivatedKey, this.lastActivated = ss, this.lastActivatedAtMs = performance.now(), this.rememberFocus(ss);
        const fs = this.layerRoot;
        if (fs) {
          const Qs = new Set(fs.querySelectorAll(bT)),
            Ts = new Set(fs.querySelectorAll(`[data-pad-initial-area], ${PT}`)),
            ws = this.lastActivatedAtMs;
          this.focusWhenFound((() => {
            var ws;
            return (0, sQ.t)(ss, fs) ? null : null !== (ws = this.pickDefault(fs, {
              exclude: Qs
            })) && void 0 !== ws ? ws : this.pickNewAreaStart(fs, Ts)
          }), 5e3, (() => ss.isConnected && (0, sQ.w)(ss) && performance.now() - ws < 6e4))
        }(0, bs.e)(ss), (0, bs.j)(ss)
      }
      handleDirections(ss, Qs, fs, Ts) {
        const ws = uf(Qs.layer.kind) ? (0, Us.j)("chat") : null;
        for (const ls of Os.B) {
          this.dpadRepeats.get(ls).update(ss.isHeld(ls), fs) && (ls !== ws || ss.wasPressed(ls)) && this.move(Qs.root, ls, fs, !0)
        }
        const Ds = Ts ? (0, Os.j)(ss.leftStick, (0, as.e)().moveDeadzone) : {
            x: 0,
            y: 0
          },
          Ks = this.stickRepeat.update((0, Os.ib)(Ds), fs);
        if (Ks && this.move(Qs.root, Ks, fs, !0), this.retryMove && fs >= this.retryMove.atMs) {
          const {
            direction: ss
          } = this.retryMove;
          this.retryMove = null, this.move(Qs.root, ss, fs, !1)
        }
      }
      move(ss, Qs, fs, Ts) {
        var ws;
        let Ds = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.pendingFocus && this.pendingFocus === (null === (ws = this.tabOpenWait) || void 0 === ws ? void 0 : ws.wait) && Qs === this.tabOpenWait.direction) return;
        this.pendingFocus = null;
        const Ks = this.focused;
        if (!Ks || !Ks.isConnected) {
          const Qs = this.pickInitial(ss);
          return void(Qs && this.setFocus(Qs, {
            byUser: !0
          }))
        }
        const ls = "Left" === Qs || "Right" === Qs,
          Fs = ls ? (0, IT.e)(Ks) : null;
        if (Fs) return void Fs.adjust("Left" === Qs ? -1 : 1);
        const vs = ss => null !== ss.closest("[data-pad-friends-column]"),
          Us = vs(Ks),
          Hs = sw(Ks),
          as = ls || Ks.closest(RT) ? null : (ss => {
            const Qs = new Map;
            return fs => {
              const Ts = fs.closest(RT);
              if (!Ts) return !1;
              let ws = Qs.get(Ts);
              if (void 0 === ws) {
                const fs = sw(Ts);
                ws = Nf(ss, fs) && (fs.right <= ss.left || fs.left >= ss.right), Qs.set(Ts, ws)
              }
              return ws
            }
          })(Hs),
          Bs = null !== Ks.closest(XT),
          Os = this.getEnabledCandidates(ss).filter((ss => ss !== Ks && (ls || vs(ss) === Us) && !(null !== as && void 0 !== as && as(ss)) && (Bs || !ss.closest(XT)))),
          As = Os.map(sw),
          Ms = Ls(Ks, "y", ss),
          ys = ps(Ms);
        if (!Ds && !xs(Hs, ys)) {
          const ss = Os.filter(((ss, Qs) => xs(As[Qs], ys)));
          if (ss.length > 0) {
            const Qs = {
              x: ys.left + ys.width / 2,
              y: ys.top + ys.height / 2
            };
            return void this.setFocus(ss[Zf(Qs, ss.map(sw))], {
              byUser: !0
            })
          }
        }
        const es = ls ? ((ss, Qs, fs) => {
            const Ts = sw(ss),
              ws = ss.closest(RT),
              Ds = ws ? sw(ws) : null;
            return Qs.map(((Qs, Ks) => {
              const ls = fs[Ks];
              if (ls.bottom > Ts.top && ls.top < Ts.bottom) return !0;
              const Fs = Qs.closest(RT);
              if (ws && Ds) return Fs !== ws && (null !== Fs || ls.bottom <= Ds.top || ls.top >= Ds.bottom);
              if (Fs) return !Nf(Ts, sw(Fs));
              let vs = ss;
              for (let fs = ss.parentElement; fs && !fs.contains(Qs); fs = fs.parentElement) vs = fs;
              const Us = sw(vs);
              return ls.right > Us.left && ls.left < Us.right
            }))
          })(Ks, Os, As) : void 0,
          ns = ls && !Ks.closest(RT) ? (ss => ss.map((ss => !ss.closest(xT))))(Os) : void 0,
          Ns = ((ss, Qs) => {
            const fs = [];
            for (let ws = ss; ws; ws = ws.parentElement) fs.push(ws);
            const Ts = new Map;
            return fs.forEach(((ss, Qs) => {
              Ts.set(ss, fs.length - 1 - Qs)
            })), Qs.map((ss => {
              for (let Qs = ss; Qs; Qs = Qs.parentElement) {
                const ss = Ts.get(Qs);
                if (void 0 !== ss) return ss
              }
              return -1
            }))
          })(Ks, Os),
          cs = ls ? "x" : "y",
          Gs = Ls(Ks, cs, ss);
        let Cs = Gf(Hs, As, Qs, Ns, es, ns);
        if (Cs >= 0 && Gs && !Gs.contains(Os[Cs])) {
          const ss = Os.flatMap(((ss, Qs) => Gs.contains(ss) ? [Qs] : [])),
            fs = Qs => Qs && ss.map((ss => Qs[ss])),
            Ts = Gf(Hs, ss.map((ss => As[ss])), Qs, ss.map((ss => Ns[ss])), fs(es), fs(ns));
          Cs = Ts >= 0 ? ss[Ts] : Cs
        }
        if (Cs >= 0) return void this.moveTo(Ks, Os[Cs], Os, ss, Qs, Ds);
        if (!Ts) return;
        const ks = "Right" === Qs || "Down" === Qs ? 1 : -1;
        if (Gs && us(Gs, cs, ks)) {
          const ss = "y" === cs ? Gs.clientHeight : Gs.clientWidth;
          Is(Gs, cs, ks * ss * .5), this.retryMove = {
            direction: Qs,
            atMs: fs + 80
          }
        }
      }
      moveTo(ss, Qs, fs, Ts, ws, Ds) {
        const Ks = this.tabStripNav.findTabContent(ss, Qs, fs);
        Ks && "true" !== ss.dataset.padSelected ? this.openTab(ss, Ks, Ts, ws) : Ds && !Ks || this.setFocus(this.tabStripNav.redirect(ss, Qs, fs, Ts), {
          byUser: !0
        })
      }
      openTab(ss, Qs, fs, Ts) {
        const ws = Qs.parentElement;
        (0, bs.e)(ss), this.focusWhenFound((() => "true" !== ss.dataset.padSelected ? null : Qs.isConnected ? this.tabStripNav.pickContentStart(Qs, this.getEnabledCandidates(fs), fs) : ws ? this.tabStripNav.pickReplacedContentStart(ss, ws, this.getEnabledCandidates(fs), fs) : null), 3e3), this.tabOpenWait = {
          wait: this.pendingFocus,
          direction: Ts
        }
      }
      enterTab(ss, Qs, fs, Ts) {
        this.move(fs, (ss => {
          const Qs = [...ss.querySelectorAll(ET)].filter((Qs => Qs.closest(VT) === ss));
          if (Qs.length >= 2) {
            const ss = Qs[0].getBoundingClientRect(),
              fs = Qs[1].getBoundingClientRect();
            return Math.abs(fs.top - ss.top) > Math.abs(fs.left - ss.left) ? "Right" : "Down"
          }
          const fs = ss.getBoundingClientRect();
          return fs.height > fs.width ? "Right" : "Down"
        })(Qs), Ts, !1, !0), this.focused !== ss || this.pendingFocus || this.activate(ss)
      }
      handleScroll(ss, Qs) {
        const fs = (0, Os.j)(ss.rightStick, .2);
        if (0 === fs.x && 0 === fs.y) return void(this.scrollRemainder = {
          x: 0,
          y: 0
        });
        const Ts = ss.dtMs / 1e3;
        for (const Ds of ["x", "y"]) {
          var ws;
          const ss = fs[Ds];
          if (0 === ss) continue;
          const Ks = null !== (ws = Ls(this.focused, Ds, Qs.root)) && void 0 !== ws ? ws : ts(Qs.root, Ds);
          if (!Ks) continue;
          const ls = Math.sign(ss) * ss * ss * 1500 * Ts + this.scrollRemainder[Ds],
            Fs = Math.trunc(ls);
          this.scrollRemainder[Ds] = ls - Fs, 0 !== Fs && (Is(Ks, Ds, Fs), this.scrolledInLayer = !0)
        }
      }
    };
    var ww = fs(9542);
    var Dw = fs(10099);
    const Kw = {
        duration: 80,
        strongMagnitude: .2,
        weakMagnitude: .2,
        needsPadInUse: !1
      },
      lw = {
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
          ...Kw,
          minIntervalMs: 1e3
        },
        preview: {
          ...Kw,
          minIntervalMs: 0
        }
      };
    const Fw = new class {
        constructor(ss) {
          this.deps = ss, this.lastPlayedMs = {}, this.loggedFailure = !1, this.logFailure = ss => {
            this.loggedFailure || (this.loggedFailure = !0, console.warn("Controller vibration failed; further failures are not logged.", ss))
          }
        }
        play(ss, Qs) {
          const fs = lw[ss];
          if (!this.deps.isVibrationOn() || fs.needsPadInUse && !this.deps.isPadInUse()) return !1;
          const Ts = this.lastPlayedMs[ss];
          if (void 0 !== Ts && Qs - Ts < fs.minIntervalMs) return !1;
          const ws = this.deps.getActuator();
          if (!ws) return !1;
          this.lastPlayedMs[ss] = Qs;
          const {
            duration: Ds,
            strongMagnitude: Ks,
            weakMagnitude: ls
          } = fs;
          try {
            ws.playEffect("dual-rumble", {
              duration: Ds,
              strongMagnitude: Ks,
              weakMagnitude: ls
            }).catch(this.logFailure)
          } catch (Fs) {
            this.logFailure(Fs)
          }
          return !0
        }
      }({
        getActuator: () => (ss => {
          const Qs = null === ss || void 0 === ss ? void 0 : ss.vibrationActuator;
          return "function" === typeof(null === Qs || void 0 === Qs ? void 0 : Qs.playEffect) ? Qs : null
        })(Ks.e.getActiveGamepad()),
        isVibrationOn: () => (0, as.e)().vibration,
        isPadInUse: Bs.j
      }),
      vw = ss => {
        Fw.play(ss, performance.now())
      };
    var Uw = fs(9551),
      Hw = fs(4183),
      aw = fs(109),
      Bw = fs(34),
      Ow = fs(701);
    class Aw {
      constructor(ss) {
        this.deps = ss
      }
      check() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const Qs = this.deps.isPadActive() ? this.deps.getPadFamily() : null;
        if (!Qs) return "skipped";
        const fs = ss ? this.deps.getVisitId() : this.deps.peekVisitId();
        return null === fs || this.deps.readReportedVisitId() === fs ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(fs), this.deps.KH(Qs, this.deps.getInputType()), "reported") : "notReady"
      }
    }
    const Mw = "controllerUsageReportedVisit";
    var yw = fs(1521),
      ew = fs(1921),
      nw = fs(676),
      Nw = fs(1600),
      Gw = fs(1326);
    const jw = ss => ({
        translationKey: `controller:${ss}`
      }),
      Cw = {
        A: "A",
        B: "B",
        X: "X",
        Y: "Y",
        LB: "LB",
        RB: "RB",
        LT: "LT",
        RT: "RT",
        View: jw("padButtonView"),
        Menu: jw("padButtonMenu"),
        LS: "L3",
        RS: "R3",
        Up: jw("padButtonDpadUp"),
        Down: jw("padButtonDpadDown"),
        Left: jw("padButtonDpadLeft"),
        Right: jw("padButtonDpadRight"),
        Home: jw("padButtonHome"),
        LeftStick: jw("padButtonLeftStick"),
        RightStick: jw("padButtonRightStick")
      },
      kw = {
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
          View: jw("padButtonCreate"),
          Menu: jw("padButtonOptions")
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
      hw = (ss, Qs) => {
        var fs;
        const Ts = null !== (fs = kw[ss][Qs]) && void 0 !== fs ? fs : Cw[Qs];
        return "string" === typeof Ts ? Ts : (0, ws.A)(Gw.e.get().getCurrentLanguageCode(), Ts.translationKey)
      },
      Zw = ss => {
        let {
          glyph: Qs,
          family: fs,
          className: Ts
        } = ss;
        const ws = (0, Bs.x)(),
          Ds = null !== fs && void 0 !== fs ? fs : ws,
          Ks = (0, Uw.c)(Ds, Qs);
        return (0, Vs.jsx)("span", {
          className: is()("ControllerGlyph", Ts),
          role: "img",
          "aria-label": hw(Ds, Qs),
          style: {
            "--pad-glyph-mask": `url(${Ks})`,
            "--pad-glyph-aspect": (0, Uw.b)(Ds, Qs)
          }
        })
      };
    var Lw = fs(2118);
    const dw = ss => {
      let {
        action: Qs
      } = ss;
      const {
        t: fs
      } = (0, ws.D)();
      switch (Qs.kind) {
        case "reload":
          return (0, Vs.jsx)("span", {
            children: fs("controller:gameplayReload")
          });
        case "specialAction":
          return null;
        case "customButton":
          return (0, Vs.jsx)(Lw.e, {
            text: Qs.description ? [{
              icon: Qs.icon
            }, ` ${Qs.description}`] : [{
              icon: Qs.icon
            }]
          });
        case "touchButton":
          return (0, Vs.jsx)(Lw.e, {
            text: Qs.label
          })
      }
    };
    var tw = fs(10104);
    const Jw = ss => {
      let {
        hold: Qs
      } = ss;
      return (0, Vs.jsx)("div", {
        className: "DropStackFillTrack",
        style: {
          "--pad-drop-stack-hold": `${Qs.holdMs}ms`
        },
        children: (0, Vs.jsx)("div", {
          className: "DropStackFillBar"
        })
      }, Qs.id)
    };
    var rw = fs(10131),
      uw = fs(10137),
      Iw = fs(10143),
      pw = fs(10123);
    const xw = () => {
        const {
          gameState: ss
        } = (0, Fs.o)(["gameState"]), Qs = (0, Bs.v)(), [Ts, ws] = (0, qs.useState)(!1), [Ds, Ks] = (0, qs.useState)(!1);
        return (0, qs.useEffect)((() => {
          "inGame" === ss && ws(!0)
        }), [ss]), (0, qs.useEffect)((() => {
          if (!Ts) return;
          let ss = null,
            Qs = !1;
          return (nw.G ? Promise.all([fs.e(86), fs.e(106), fs.e(313), fs.e(216), fs.e(264), fs.e(252), fs.e(105)]).then((() => fs(42935))).then((ss => ss.startWasmPadGameplay)) : Promise.all([fs.e(86), fs.e(272), fs.e(271), fs.e(114), fs.e(90), fs.e(87), fs.e(88), fs.e(89), fs.e(212), fs.e(268), fs.e(92), fs.e(106), fs.e(261), fs.e(247), fs.e(113), fs.e(274), fs.e(213), fs.e(265), fs.e(137), fs.e(103), fs.e(91), fs.e(182), fs.e(183), fs.e(264), fs.e(262)]).then((() => fs(43062))).then((ss => ss.startPadGameplay))).then((fs => {
            Qs || (ss = fs())
          })).catch((ss => {
            console.error("Pad gameplay failed to load", ss), Qs || Ks(!0)
          })), () => {
            var fs;
            Qs = !0, null === (fs = ss) || void 0 === fs || fs()
          }
        }), [Ts]), (0, qs.useEffect)((() => {
          Ds && Qs && (Ks(!1), yw.NotificationProvider.showPromptPopup({
            title: "controller:gameplayLoadFailedTitle",
            subtitle: "controller:gameplayLoadFailedSubtitle",
            confirmText: "settingsMenu:reloadPagePopupConfirm",
            confirmTooltip: "",
            cancelText: "general:cancel",
            cancelTooltip: ""
          }).getResult().then((ss => {
            !0 === ss && (0, ew.reloadBloxd)()
          })))
        }), [Ds, Qs]), (0, Vs.jsxs)(Vs.Fragment, {
          children: [(0, Vs.jsx)(qw, {}), (0, Vs.jsx)(mw, {}), (0, Vs.jsx)(iw, {})]
        })
      },
      qw = () => {
        const {
          t: ss
        } = (0, ws.D)(), Qs = (0, Bs.v)(), {
          gameState: fs,
          isUiHidden: Ts
        } = (0, Fs.o)(["gameState", "isUiHidden"]), {
          hideButtonHints: Ds
        } = (0, as.i)(), Ks = (0, tw.e)(), ls = (0, tw.h)(), [vs, Hs] = (0, qs.useState)(Iw.d);
        return (0, Nw.f)(pw.j, Hs), !Qs || Ds || Ts || "inGame" !== fs || !Ks && !vs ? null : (0, Vs.jsxs)("div", {
          className: "PadActionHint SmallTextBold",
          children: [Ks && (0, Vs.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, Vs.jsx)(Zw, {
              glyph: (0, Us.j)("actionButton")
            }), (0, Vs.jsx)(dw, {
              action: Ks
            }), ls && (0, Vs.jsx)("span", {
              className: "PadActionHintMore",
              children: ss("controller:gameplayActionWheelHint")
            })]
          }), vs && (0, Vs.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, Vs.jsx)(Zw, {
              glyph: (0, Us.j)("pickBlock")
            }), (0, Vs.jsx)("span", {
              children: ss("controller:gameplayPickBlock")
            })]
          })]
        })
      },
      mw = () => {
        const {
          t: ss
        } = (0, ws.D)(), Qs = (0, Bs.v)(), {
          gameState: fs,
          isUiHidden: Ts
        } = (0, Fs.o)(["gameState", "isUiHidden"]), [Ds, Ks] = (0, qs.useState)(rw.d);
        return (0, Nw.f)(pw.h, Ks), Qs && !Ts && "inGame" === fs && Ds ? (0, Vs.jsxs)("div", {
          className: "PadDropStackFill SmallTextBold",
          children: [(0, Vs.jsx)("span", {
            children: ss("controller:gameplayDropStack")
          }), (0, Vs.jsx)(Jw, {
            hold: Ds
          })]
        }) : null
      },
      iw = () => {
        const {
          t: ss
        } = (0, ws.D)(), Qs = (0, Bs.v)(), {
          gameState: fs,
          isUiHidden: Ts
        } = (0, Fs.o)(["gameState", "isUiHidden"]), {
          hideButtonHints: Ds
        } = (0, as.i)(), [Ks, ls] = (0, qs.useState)(uw.e);
        return (0, Nw.f)(pw.g, ls), Qs && !Ts && "inGame" === fs && Ks ? (0, Vs.jsxs)("div", {
          className: "PadAttackLatchedHint SmallTextBold",
          children: [!Ds && (0, Vs.jsx)(Zw, {
            glyph: (0, Us.j)("attack")
          }), (0, Vs.jsx)("span", {
            children: ss("controller:gameplayAttackLatched")
          })]
        }) : null
      };
    var Vw = fs(10150),
      Ew = fs(2169),
      zw = fs(3519),
      Yw = fs(9529);
    const gw = ss => ss && !(0, Vw.b)(Ew.b.get("shopInfo")),
      bw = () => {
        const ss = "inGame" === (0, Fs.o)(["gameState"]).gameState;
        return (0, zw.f)("shopInfo", (() => {
          (0, Yw.d)(gw(ss))
        })), (0, qs.useEffect)((() => {
          (0, Yw.d)(gw(ss))
        }), [ss]), null
      },
      Ww = () => {
        const {
          t: ss
        } = (0, ws.D)(), {
          hideButtonHints: Qs
        } = (0, as.i)();
        (0, Bs.x)();
        const fs = (0, iQ.l)();
        return (0, qs.useEffect)((() => (() => {
          const ss = Hs.b.register({
              name: "inventory",
              isActive: Kf.isActive,
              onFrame: Kf.onFrame,
              onDeactivate: Kf.onDeactivate,
              wakePressActs: Kf.wakePressActs
            }),
            Qs = ss => {
              Kf.noteRealPointer(ss), Kf.shouldBlockRealPointer(ss) && ss.stopPropagation()
            };
          for (const Ks of lf) window.addEventListener(Ks, Qs, !0);
          const fs = (0, Ss.j)((() => {
              "inventory" !== Hs.b.getActiveConsumerName() && Kf.forgetSurface()
            })),
            Ts = ss => {
              const Qs = ss.target;
              (0, Bs.j)() && (0, Rs.j)(Qs) && Qs.closest(jQ) && (0, Ss.i)() && (0, Ss.o)(Qs)
            };
          document.addEventListener("focusout", Ts, !0);
          const {
            invalidate: ws,
            onScroll: Ds
          } = Kf.targets;
          return document.addEventListener("scroll", Ds, !0), window.addEventListener("resize", ws), () => {
            ss(), fs();
            for (const ss of lf) window.removeEventListener(ss, Qs, !0);
            document.removeEventListener("scroll", Ds, !0), document.removeEventListener("focusout", Ts, !0), window.removeEventListener("resize", ws), Kf.targets.disconnect()
          }
        })()), []), (0, Vs.jsxs)(Vs.Fragment, {
          children: [(0, Vs.jsx)(gs, {
            placer: Kf.ring,
            className: "InventorySlotCursorRing"
          }), fs.showing && !Qs && (0, Vs.jsx)("div", {
            className: "InventorySlotCursorHints SmallTextBold",
            children: os(fs).map((Qs => {
              let {
                actions: Ts,
                labelKey: ws
              } = Qs;
              return (0, Vs.jsxs)("div", {
                className: "InventorySlotCursorHint",
                children: [Ts.map((ss => (0, Vs.jsx)(Zw, {
                  glyph: (0, Us.j)(ss)
                }, ss))), (0, Vs.jsx)("span", {
                  children: ss(`controller:${ws}`)
                }), "inventoryDrop" === ws && fs.dropStackHold && (0, Vs.jsx)(Jw, {
                  hold: fs.dropStackHold
                })]
              }, ws)
            }))
          })]
        })
      },
      Xw = [{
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
      Rw = ss => Array.from(ss).map((ss => ({
        type: "char",
        char: ss,
        width: 1
      }))),
      Pw = function(ss) {
        return {
          type: "command",
          command: ss,
          width: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1
        }
      },
      ow = [Pw("page", 2), Pw("otherPage"), Pw("caretLeft"), Pw("space", 3), Pw("caretRight"), Pw("close", 1.5), Pw("submit", 1.5)],
      Sw = [Pw("page", 2), Pw("otherPage"), Pw("caretLeft"), Pw("space", 2), Pw("caretRight"), Pw("newline"), Pw("close", 1.5), Pw("submit", 1.5)],
      sD = [
        [...Rw("1234567890"), Pw("backspace")], Rw("qwertyuiop/"), Rw("asdfghjkl'?"), [Pw("shift", 2), ...Rw("zxcvbnm,.")]
      ],
      QD = [
        [...Rw("1234567890"), Pw("backspace")], Rw("!@#$%^&*()/"), Rw('-_=+[]{};:"'), Rw("~`|\\<>'\u20ac\xa3,.")
      ],
      fD = {
        letters: sD,
        accents: [
          [...Rw("1234567890"), Pw("backspace")], Rw("\xe1\xe9\xed\xf3\xfa\xe0\xe8\xec\xf2\xf9\xf1"), Rw("\xe2\xea\xee\xf4\xfb\xe4\xeb\xef\xf6\xfc\xe7"), [Pw("shift", 2), ...Rw("\xe3\xf5\xdf\u0153\u011f\u015f\u0131\xbf\xa1")]
        ],
        symbols: QD
      },
      TD = new Set(["de", "es", "fr", "it", "nl", "pt", "pt-BR", "tr", "vi"]),
      wD = (ss, Qs) => "letters" === ss ? Qs ? {
        page: "accents",
        otherPage: "symbols"
      } : {
        page: "symbols",
        otherPage: "accents"
      } : {
        page: "letters",
        otherPage: "accents" === ss ? "symbols" : "accents"
      },
      DD = function(ss, Qs) {
        const fs = ((ss, Qs) => [...fD[ss], Qs ? Sw : ow])(ss, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
        if (0 === Qs) return fs;
        const Ts = Math.min(2, KD(fs[0]) / Qs);
        return [Array.from({
          length: Qs
        }, ((ss, Qs) => ({
          type: "phrase",
          phraseIndex: Qs,
          width: Ts
        }))), ...fs]
      },
      KD = ss => ss.reduce(((ss, Qs) => ss + Qs.width), 0),
      lD = ss => Math.max(...ss.map(KD)),
      FD = (ss, Qs) => {
        const fs = ss[Qs.row];
        let Ts = (lD(ss) - KD(fs)) / 2;
        for (let ws = 0; ws < Qs.col; ws++) Ts += fs[ws].width;
        return Ts + fs[Qs.col].width / 2
      },
      vD = (ss, Qs, fs) => {
        let Ts = 0,
          ws = 1 / 0;
        for (let Ds = 0; Ds < ss[Qs].length; Ds++) {
          const Ks = Math.abs(FD(ss, {
            row: Qs,
            col: Ds
          }) - fs);
          Ks < ws - 1e-9 && (Ts = Ds, ws = Ks)
        }
        return Ts
      },
      UD = (ss, Qs) => {
        const fs = Math.max(0, Math.min(ss.length - 1, Qs.row));
        return {
          row: fs,
          col: Math.max(0, Math.min(ss[fs].length - 1, Qs.col))
        }
      },
      HD = (ss, Qs, fs) => "once" === ss && Qs - fs <= 400 ? "caps" : "off" === ss ? "once" : "off",
      aD = (ss, Qs) => "once" === ss && (ss => ss.toLowerCase() !== ss.toUpperCase())(Qs) ? "off" : ss,
      BD = (ss, Qs, fs) => {
        if ("symbols" === Qs || "off" === fs) return ss;
        const Ts = ss.toUpperCase();
        return 1 === Ts.length ? Ts : ss
      };
    var OD = fs(10013),
      AD = fs(10158);
    const MD = {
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
      yD = ["CK", "nameTag"],
      eD = ss => {
        const Qs = ss.target instanceof HTMLTextAreaElement && !yD.includes(ss.kind);
        return DD(ss.page, "chat" === ss.kind ? AD.h.length : 0, Qs)
      },
      nD = ss => {
        const Qs = ss.getBoundingClientRect(),
          fs = window.innerHeight,
          Ts = Qs.top + Qs.height / 2 < fs / 2 ? "bottom" : "top",
          ws = "bottom" === Ts ? fs - Qs.bottom - 6 : Qs.top - 6;
        return {
          placement: Ts,
          maxHeightPx: Math.min(.46 * fs, Math.max(.3 * fs, ws))
        }
      },
      ND = ss => {
        (0, tf.k)(ss) ? (0, tf.c)().close(): (Tw.noteChosenStop(ss), ss.blur())
      };
    class cD {
      constructor(ss) {
        this.host = ss, this.lastShiftPressMs = -1 / 0, this.phraseTexts = [], this.phrasesFill = !1
      }
      setPhraseRow(ss, Qs) {
        this.phraseTexts = ss, this.phrasesFill = Qs
      }
      pressKey(ss) {
        const Qs = this.host.getState(),
          fs = eD(Qs),
          Ts = fs[ss.row][ss.col];
        this.host.setState({
          ...Qs,
          focus: ss,
          preferredX: FD(fs, ss)
        }), "char" === Ts.type ? this.typeChar(Ts.char) : "command" === Ts.type ? this.runCommand(Ts.command) : this.sendPhrase(Ts.phraseIndex)
      }
      runCommand(ss) {
        const Qs = this.host.getState();
        switch (ss) {
          case "backspace":
            (0, Rs.b)(Qs.target);
            break;
          case "space":
            (0, Rs.f)(Qs.target, " ");
            break;
          case "newline":
            (0, Rs.f)(Qs.target, "\n");
            break;
          case "caretLeft":
            (0, Rs.k)(Qs.target, -1);
            break;
          case "caretRight":
            (0, Rs.k)(Qs.target, 1);
            break;
          case "shift": {
            const ss = performance.now();
            this.host.setState({
              ...Qs,
              shift: HD(Qs.shift, ss, this.lastShiftPressMs)
            }), this.lastShiftPressMs = ss;
            break
          }
          case "page":
          case "otherPage": {
            const fs = wD(Qs.page, Qs.accentsFirst)[ss];
            this.host.setState({
              ...Qs,
              page: fs,
              focus: UD(eD({
                ...Qs,
                page: fs
              }), Qs.focus)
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
            (0, tf.k)(Qs.target) && (0, tf.c)().selectNextChannel()
        }
      }
      submit() {
        var ss, Qs;
        const {
          target: fs
        } = this.host.getState();
        this.host.hide(), (0, tf.k)(fs) ? (0, tf.c)().submit() : (Tw.noteChosenStop(fs), null === (ss = (Qs = (0, tf.g)(fs)).submit) || void 0 === ss || ss.call(Qs), document.activeElement === fs && fs.blur())
      }
      close() {
        const {
          target: ss
        } = this.host.getState();
        this.host.hide(), ND(ss)
      }
      typeChar(ss) {
        const {
          target: Qs,
          page: fs,
          shift: Ts
        } = this.host.getState();
        (0, Rs.f)(Qs, BD(ss, fs, Ts)), this.host.setState({
          ...this.host.getState(),
          shift: aD(Ts, ss)
        })
      }
      sendPhrase(ss) {
        if (this.phrasesFill) {
          const {
            target: Qs
          } = this.host.getState(), fs = this.phraseTexts[ss];
          fs && (Qs.setSelectionRange(0, Qs.value.length), (0, Rs.f)(Qs, fs))
        } else AD.j.claim(performance.now()) && (this.host.hide(), (0, tf.c)().sendLine(this.phraseTexts[ss]))
      }
    }
    var GD = fs(10044);
    const jD = {
        initialDelayMs: 380,
        intervalMs: 85
      },
      CD = {
        initialDelayMs: 400,
        intervalMs: 55
      };
    class kD {
      constructor(ss, Qs) {
        this.host = ss, this.editor = Qs, this.lastDirection = null, this.navRepeat = new Os.d((0, As.b)(jD)), this.commandRepeats = new Map(Xw.filter((ss => {
          let {
            repeats: Qs
          } = ss;
          return Qs
        })).map((ss => {
          let {
            command: Qs
          } = ss;
          return [Qs, (0, As.b)(CD)]
        })))
      }
      reset() {
        this.navRepeat.reset();
        for (const ss of this.commandRepeats.values()) ss.reset()
      }
      onVisibleFrame(ss) {
        const Qs = performance.now();
        for (const {
            command: ws,
            action: Ds
          }
          of Xw) {
          const fs = (0, Us.j)(Ds),
            Ts = this.commandRepeats.get(ws);
          if ((Ts ? Ts.update(ss.isHeld(fs), Qs) : ss.wasPressed(fs)) && (this.editor.runCommand(ws), !this.host.getState().visible)) return
        }
        if (ss.wasPressed((0, Us.j)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
        const fs = this.readNavDirection(ss);
        this.lastDirection = fs;
        const Ts = this.navRepeat.update(fs, Qs);
        Ts && this.navigate(Ts)
      }
      onHiddenFrame(ss, Qs) {
        var fs;
        if (ss.wasPressed((0, Us.j)("keyboardClose"))) return void ND(Qs);
        const Ts = (0, Us.j)("keyboardType");
        if (ss.wasPressed(Ts)) return Hs.b.consumeButton(Ts), void this.host.open(Qs);
        const ws = this.readNavDirection(ss),
          Ds = null !== ws && ws !== this.lastDirection;
        if (this.lastDirection = ws, !Ds || (0, tf.k)(Qs)) return;
        const Ks = (null === (fs = OT()) || void 0 === fs ? void 0 : fs.root.contains(Qs)) || null !== Qs.closest(".EntireInventoryWrapper");
        ND(Qs), Ks && Hs.b.handOffHeldInput()
      }
      navigate(ss) {
        const Qs = this.host.getState();
        if ("Up" === ss && 0 === Qs.focus.row && "chat" === Qs.kind) return (0, tf.c)().stepHistory(), void this.host.setState({
          ...Qs
        });
        const fs = ((ss, Qs, fs, Ts) => {
          if ("Left" === fs || "Right" === fs) {
            const Ts = ss[Qs.row].length,
              ws = (Qs.col + ("Right" === fs ? 1 : -1) + Ts) % Ts,
              Ds = {
                row: Qs.row,
                col: ws
              };
            return {
              pos: Ds,
              preferredX: FD(ss, Ds)
            }
          }
          const ws = (Qs.row + ("Down" === fs ? 1 : -1) + ss.length) % ss.length;
          return {
            pos: {
              row: ws,
              col: vD(ss, ws, Ts)
            },
            preferredX: Ts
          }
        })(eD(Qs), Qs.focus, ss, Qs.preferredX);
        this.host.setState({
          ...Qs,
          focus: fs.pos,
          preferredX: fs.preferredX
        })
      }
      readNavDirection(ss) {
        for (const Qs of Os.B)
          if (ss.isHeld(Qs)) return Qs;
        return (0, Os.ib)((0, Os.j)(ss.leftStick, (0, as.e)().moveDeadzone))
      }
    }
    const hD = ["Up", "Down", "Left", "Right"],
      ZD = new Set(["CapsLock", "Control", "Fn", "FnLock", "Hyper", "NumLock", "ScrollLock", "Shift", "Super"]);
    const LD = new class {
      constructor() {
        this.state = MD, this.listeners = new Set, this.ownedField = null, this.pendingChatInput = null, this.pendingChatTimeout = 0, this.savedInputMode = null, this.editor = new cD(this), this.padInput = new kD(this, this.editor)
      }
      getState() {
        return this.state
      }
      setState(ss) {
        const Qs = ss.visible !== this.state.visible;
        this.state = ss;
        for (const fs of this.listeners) fs();
        Qs && vs.k.oU(GD.e, ss.visible)
      }
      subscribe(ss) {
        return this.listeners.add(ss), () => {
          this.listeners.delete(ss)
        }
      }
      install() {
        const ss = Hs.b.register({
            name: "keyboard",
            isActive: () => this.state.visible || (0, Rs.j)(document.activeElement),
            onFrame: ss => {
              this.onFrame(ss)
            },
            onDeactivate: () => {
              this.padInput.reset()
            },
            wakePressActs: ss => hD.includes(ss) || !this.state.visible && ss === (0, Us.j)("keyboardType")
          }),
          Qs = ss => {
            const Qs = ss.target;
            (0, Rs.j)(Qs) && (Qs === this.pendingChatInput || (0, Bs.j)() ? this.open(Qs) : this.state.visible && Qs !== this.state.target && (this.ownedField = null, this.hide()))
          },
          fs = () => {
            setTimeout((() => {
              this.releaseLostField()
            }), 0)
          },
          Ts = ss => {
            ss.isTrusted && this.state.visible && (ss => !ss.repeat && !ZD.has(ss.key) && !(0, OD.e)(ss.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(ss.key))(ss) && this.hide()
          },
          ws = () => {
            this.state.visible && this.setState({
              ...this.state,
              ...nD(this.state.target)
            })
          };
        document.addEventListener("focusin", Qs, !0), document.addEventListener("focusout", fs, !0), window.addEventListener("keydown", Ts, !0), window.addEventListener("resize", ws);
        const Ds = vs.k.subscribe(pw.c, (() => {
            this.openChat()
          })),
          Ks = vs.k.subscribe(GD.f, (ss => {
            this.openForField(ss)
          }));
        return () => {
          ss(), document.removeEventListener("focusin", Qs, !0), document.removeEventListener("focusout", fs, !0), window.removeEventListener("keydown", Ts, !0), window.removeEventListener("resize", ws), vs.k.unsubscribe(Ds), vs.k.unsubscribe(Ks), this.clearPendingChat(), this.hide(), this.ownedField = null
        }
      }
      openChat() {
        const ss = (0, tf.c)();
        ss ? document.activeElement !== ss.input ? (this.clearPendingChat(), this.pendingChatInput = ss.input, this.pendingChatTimeout = window.setTimeout((() => {
          this.pendingChatInput = null
        }), 250), ss.open()) : this.open(ss.input) : console.warn("controllerOpenChat with no chat mounted")
      }
      openForField(ss) {
        (0, Rs.j)(ss) ? (document.activeElement !== ss && ss.focus(), document.activeElement === ss && this.open(ss)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", ss)
      }
      open(ss) {
        var Qs;
        if (this.clearPendingChat(), this.ownedField = ss, this.state.visible && this.state.target === ss) return;
        this.restoreInputMode(), (0, Rs.o)(ss), this.savedInputMode = ss.getAttribute("inputmode"), ss.setAttribute("inputmode", "none");
        const fs = {
          ...MD,
          visible: !0,
          target: ss,
          kind: (0, tf.k)(ss) ? "chat" : null !== (Qs = (0, tf.g)(ss).kind) && void 0 !== Qs ? Qs : null,
          accentsFirst: (Ts = Gw.e.get().getCurrentLanguageCode(), TD.has(Ts)),
          ...nD(ss)
        };
        var Ts;
        const ws = eD(fs),
          Ds = ((ss, Qs) => {
            for (let fs = 0; fs < ss.length; fs++) {
              const Ts = ss[fs].findIndex((ss => "char" === ss.type && ss.char === Qs));
              if (-1 !== Ts) return {
                row: fs,
                col: Ts
              }
            }
            return null
          })(ws, "q");
        this.padInput.reset(), this.setState({
          ...fs,
          focus: Ds,
          preferredX: FD(ws, Ds)
        })
      }
      hide() {
        this.state.visible && (this.restoreInputMode(), this.padInput.reset(), this.setState(MD))
      }
      onFrame(ss) {
        if (this.releaseLostField()) return;
        const Qs = document.activeElement;
        this.state.visible ? this.padInput.onVisibleFrame(ss) : (0, Rs.j)(Qs) && this.padInput.onHiddenFrame(ss, Qs)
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
    var dD = fs(10162),
      tD = fs(3971);
    const JD = new Map(Xw.map((ss => {
        let {
          command: Qs,
          action: fs
        } = ss;
        return [Qs, fs]
      }))),
      rD = {
        letters: "ABC",
        accents: "\xe0\xe9",
        symbols: "&123"
      },
      uD = {
        chat: "controller:keyboardTargetChat",
        sign: "controller:keyboardTargetSign",
        nameTag: "controller:keyboardTargetNameTag",
        book: "controller:keyboardTargetBook",
        CK: "controller:keyboardTargetBookTitle"
      },
      ID = ss => {
        const Qs = (() => {
          const [, ss] = (0, qs.useReducer)((ss => ss + 1), 0);
          return ss
        })();
        (0, qs.useEffect)((() => {
          if (!ss) return;
          const fs = ["input", "select", "selectionchange", "keyup", "pointerup"];
          for (const ws of fs) ss.addEventListener(ws, Qs);
          document.addEventListener("selectionchange", Qs);
          const Ts = new MutationObserver(Qs);
          return Ts.observe(ss, {
            attributeFilter: ["placeholder"]
          }), () => {
            Ts.disconnect();
            for (const Ts of fs) ss.removeEventListener(Ts, Qs);
            document.removeEventListener("selectionchange", Qs)
          }
        }), [ss, Qs])
      },
      pD = ss => {
        ss.preventDefault()
      },
      xD = ss => {
        "mouse" !== ss.pointerType && ss.preventDefault()
      },
      qD = () => {
        var ss;
        const {
          t: Qs
        } = (0, ws.D)(), fs = (() => {
          const [ss, Qs] = (0, qs.useState)(LD.getState());
          return (0, qs.useEffect)((() => LD.subscribe((() => {
            Qs(LD.getState())
          }))), []), ss
        })(), Ts = (0, Bs.v)(), Ds = (0, qs.useRef)(null);
        (0, as.i)(), (0, Bs.x)(), (0, qs.useEffect)((() => {
          const ss = LD.install(),
            Qs = null;
          return () => {
            ss(), null === Qs || void 0 === Qs || Qs()
          }
        }), []);
        const Ks = (0, dD.o)(),
          ls = fs.visible && "chat" === fs.kind ? fs.target : null;
        ID(ls);
        const Fs = null !== (ss = null === ls || void 0 === ls ? void 0 : ls.value) && void 0 !== ss ? ss : "",
          vs = (0, AD.e)(Fs, Fs.startsWith("/") ? (0, tD.e)() : [], AD.h.length),
          Hs = Fs.startsWith("/"),
          Os = Hs ? AD.h.map(((ss, Qs) => {
            var fs;
            return null !== (fs = vs[Qs]) && void 0 !== fs ? fs : ""
          })) : Ks;
        if ((0, qs.useEffect)((() => {
            LD.editor.setPhraseRow(Os, Hs)
          })), (0, qs.useEffect)((() => {
            const ss = Ds.current;
            if (ss) return ss.addEventListener("touchstart", pD, {
              passive: !1
            }), () => {
              ss.removeEventListener("touchstart", pD)
            }
          }), [fs.visible]), !fs.visible) return null;
        const As = eD(fs),
          Ms = lD(As),
          ys = ss => "char" === ss.type ? BD(ss.char, fs.page, fs.shift) : "phrase" === ss.type ? Os[ss.phraseIndex] : (ss => {
            switch (ss) {
              case "backspace":
                return "\u232b";
              case "shift":
                return "caps" === fs.shift ? "\u21ea" : "\u21e7";
              case "page":
              case "otherPage":
                return rD[wD(fs.page, fs.accentsFirst)[ss]];
              case "space":
                return Qs("controller:keyboardSpace");
              case "caretLeft":
                return "\u2190";
              case "caretRight":
                return "\u2192";
              case "newline":
                return "\u21b5";
              case "submit":
                return Qs("chat" === fs.kind ? "controller:keyboardSend" : "controller:keyboardDone");
              case "close":
                return "\u2715";
              case "channel":
                return "\u21c4"
            }
          })(ss.command),
          es = ss => {
            LD.editor.pressKey(ss)
          };
        return (0, Vs.jsxs)("div", {
          ref: Ds,
          className: is()(tf.q, "top" === fs.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
            PadKeyboardMultiline: fs.target instanceof HTMLTextAreaElement
          }),
          style: {
            "--pad-keyboard-rows": As.length,
            "--pad-keyboard-height": `${fs.maxHeightPx}px`
          },
          onPointerDown: xD,
          onMouseDown: pD,
          children: [(0, Vs.jsx)(mD, {
            target: fs.target,
            label: fs.kind ? Qs(uD[fs.kind]) : fs.target.placeholder || Qs("controller:keyboardTargetText")
          }), (0, Vs.jsx)("div", {
            className: "PadKeyboardRows",
            children: As.map(((ss, Qs) => (0, Vs.jsx)("div", {
              className: is()("PadKeyboardRow", {
                PadKeyboardPhraseRow: "phrase" === ss[0].type
              }),
              children: ss.map(((ss, ws) => {
                const Ds = Ts && fs.focus.row === Qs && fs.focus.col === ws,
                  Ks = "command" === ss.type ? JD.get(ss.command) : void 0;
                return (0, Vs.jsx)("div", {
                  className: "PadKeyboardKeySlot",
                  style: {
                    width: ss.width / Ms * 100 + "%"
                  },
                  children: (0, Vs.jsxs)("div", {
                    className: is()("PadKeyboardKey", {
                      PadKeyboardKeyFocused: Ds,
                      PadKeyboardKeyCommand: "command" === ss.type,
                      PadKeyboardKeyPhrase: "phrase" === ss.type,
                      PadKeyboardKeyActive: "command" === ss.type && "shift" === ss.command && "off" !== fs.shift,
                      PadKeyboardKeySubmit: "command" === ss.type && "submit" === ss.command
                    }),
                    role: "button",
                    onClick: () => {
                      es({
                        row: Qs,
                        col: ws
                      })
                    },
                    onTouchEnd: ss => {
                      var fs, Ts;
                      ss.preventDefault(), fs = ss.changedTouches[0], Ts = ss.currentTarget.getBoundingClientRect(), fs && fs.clientX >= Ts.left && fs.clientX <= Ts.right && fs.clientY >= Ts.top && fs.clientY <= Ts.bottom && es({
                        row: Qs,
                        col: ws
                      })
                    },
                    children: [(0, Vs.jsx)("span", {
                      className: "PadKeyboardKeyLabel",
                      children: ys(ss)
                    }), Ts && Ks && (0, Vs.jsx)(Zw, {
                      className: "PadKeyboardKeyGlyph",
                      glyph: (0, Us.j)(Ks)
                    })]
                  })
                }, ws)
              }))
            }, Qs)))
          })]
        })
      },
      mD = ss => {
        let {
          target: Qs,
          label: fs
        } = ss;
        ID(Qs);
        const Ts = (0, qs.useRef)(null),
          ws = (0, qs.useRef)(null),
          Ds = Qs instanceof HTMLTextAreaElement;
        (0, qs.useLayoutEffect)((() => {
          const ss = Ts.current,
            Qs = ws.current;
          Ds ? ss.scrollTop = Qs.offsetTop - ss.clientHeight / 2 : ss.scrollLeft = Qs.offsetLeft - ss.clientWidth / 2
        }));
        const {
          value: Ks,
          start: ls,
          end: Fs
        } = (0, Rs.q)(Qs), vs = "password" === Qs.type ? "\u2022".repeat(Ks.length) : Ks;
        return (0, Vs.jsxs)("div", {
          className: "PadKeyboardPreview",
          children: [(0, Vs.jsx)("div", {
            className: "PadKeyboardPreviewLabel SmallTextBold",
            children: fs
          }), (0, Vs.jsxs)("div", {
            ref: Ts,
            className: is()("PadKeyboardPreviewText", {
              PadKeyboardPreviewMultiline: Ds
            }),
            children: [(0, Vs.jsx)("span", {
              children: vs.slice(0, ls)
            }), (0, Vs.jsx)("span", {
              ref: ws,
              className: "PadKeyboardCaret"
            }), ls !== Fs && (0, Vs.jsx)("span", {
              className: "PadKeyboardPreviewSelection",
              children: vs.slice(ls, Fs)
            }), (0, Vs.jsx)("span", {
              children: vs.slice(Fs)
            }), 0 === vs.length && Qs.placeholder && Qs.placeholder !== fs && (0, Vs.jsx)("span", {
              className: "PadKeyboardPreviewPlaceholder",
              children: Qs.placeholder
            })]
          })]
        })
      };
    var iD = fs(1544),
      VD = fs(4916);
    const ED = function() {
        for (var ss = arguments.length, Qs = new Array(ss), fs = 0; fs < ss; fs++) Qs[fs] = arguments[fs];
        return Qs.map(Us.j)
      },
      zD = (ss, Qs) => {
        const fs = Xf(ss);
        return fs ? [{
          glyphs: [fs],
          labelKey: Qs
        }] : []
      },
      YD = [".BottomMiddleElements", ".BottomLeftElements > *", ".BottomRightElements > *", ".MiddleTextBottom .MiddleText"],
      gD = "--pad-hint-bar-clearance",
      bD = "[data-pad-hint-bar-avoid]",
      WD = ss => {
        const Qs = [];
        for (const fs of ss)(0, sQ.s)(fs) && Qs.push(fs.getBoundingClientRect());
        return Qs
      },
      XD = ss => {
        if (!ss) return null;
        const Qs = OT(),
          fs = Qs ? WD(((ss, Qs) => {
            const fs = ss.closest(bD);
            return fs ? [fs] : ("popup" === Qs ? document : ss).querySelectorAll(bD)
          })(Qs.root, Qs.layer.kind)) : [],
          Ts = !Qs || Qs.root.hasAttribute("data-pad-shows-hud");
        if (((0, VD.i)(null === Qs || void 0 === Qs ? void 0 : Qs.layer.kind, (0, VD.j)()) || Ts) && fs.push(...WD(document.querySelectorAll(YD.join(",")))), 0 === fs.length) return null;
        const {
          width: ws,
          height: Ds
        } = ss.getBoundingClientRect(), Ks = window.innerHeight - 8, ls = (0, VD.n)(Ks, {
          width: ws,
          height: Ds
        }, window.innerWidth / 2, fs, 8);
        return ls === Ks ? null : Math.round(window.innerHeight - ls)
      },
      RD = ss => {
        const Qs = document.documentElement.style,
          fs = ss ? `${Math.round(window.innerHeight-ss.getBoundingClientRect().top)}px` : "";
        Qs.getPropertyValue(gD) !== fs && (fs ? Qs.setProperty(gD, fs) : Qs.removeProperty(gD))
      },
      PD = () => {
        const {
          t: ss
        } = (0, ws.D)(), {
          hideButtonHints: Qs
        } = (0, as.i)(), fs = (0, Bs.v)(), [Ts, Ds] = (0, qs.useState)(!1), [Ks, vs] = (0, qs.useState)([]), [As, Ms] = (0, qs.useState)(null), ys = (0, qs.useRef)(null), es = (0, qs.useRef)(null);
        (0, Nw.f)(GD.e, (ss => {
          Ds(ss)
        })), (0, Nw.f)(VD.m, (() => {
          var ss;
          null === (ss = es.current) || void 0 === ss || ss.call(es)
        }));
        const ns = fs && !Qs && !Ts;
        return (0, qs.useEffect)((() => {
          if (!ns) return;
          let ss = null;
          const Qs = () => {
            const Qs = (() => {
                var ss;
                const Qs = Hs.b.getActiveConsumerName(),
                  fs = (0, VD.f)();
                if (fs) {
                  const ss = (0, Us.j)(fs),
                    Qs = "emoteWheel" === fs && "wheel" === (0, as.e)().emoteButton || !(0, Os.K)(Hs.b.getLastFrame().values, ss) ? {
                      glyphs: ED("menuConfirm"),
                      labelKey: "controller:menusSelect"
                    } : {
                      glyphs: [ss],
                      labelKey: "controller:wheelReleaseToPick"
                    };
                  return [{
                    glyphs: [(0, Us.w)(ss)],
                    labelKey: "controller:wheelChoose"
                  }, Qs, {
                    glyphs: ED("menuBack"),
                    labelKey: "controller:wheelClose"
                  }]
                }
                const Ts = OT();
                if (!Ts || "focus" !== Qs && "cursor" !== Qs) return (0, VD.c)(Us.j);
                const ws = [],
                  Ds = {
                    glyphs: ED("menuBack"),
                    labelKey: "controller:menusBack"
                  },
                  Ks = (0, bs.D)(Ts.root),
                  ls = Ks ? !(0, sQ.w)(Ks) : Boolean(Ts.layer.close),
                  vs = !Ks && Ts.layer.closeLabelKey ? Ts.layer.closeLabelKey : Ds.labelKey,
                  Bs = ls ? [{
                    ...Ds,
                    labelKey: vs
                  }] : [],
                  As = uf(Ts.layer.kind) ? [{
                    glyphs: ED("chat"),
                    labelKey: "controller:menusQuickChat"
                  }] : [];
                if ("cursor" === Qs) return ws.push({
                  glyphs: ED("menuConfirm"),
                  labelKey: "controller:menusClick"
                }), ws.push({
                  glyphs: ED("menuSecondary"),
                  labelKey: "controller:menusRightClick"
                }), ws.push(...Bs), ws.push(...As), ws.push({
                  glyphs: ["RightStick"],
                  labelKey: "controller:menusScroll"
                }), dT() && ws.push({
                  glyphs: ED("menuToggleCursor"),
                  labelKey: "controller:menusFocusMode"
                }), ws;
                const Ms = Tw.getFocused();
                Ms && (0, IT.e)(Ms) ? ws.push({
                  glyphs: ["Left", "Right"],
                  labelKey: "controller:menusAdjust"
                }) : Ms && (0, bs.I)(Ms) ? ws.push({
                  glyphs: [],
                  labelKey: "controller:menusUseMouse"
                }) : ws.push({
                  glyphs: ED("menuConfirm"),
                  labelKey: "controller:menusSelect"
                });
                const ys = Ms ? null === (ss = Of(Ms)) || void 0 === ss ? void 0 : ss.dataset.padSecondary : void 0;
                ys && ws.push({
                  glyphs: ED("menuSecondary"),
                  labelKey: ys
                }), ws.push(...null !== Ms && void 0 !== Ms && Ms.closest("[data-pad-friends-column]") ? [Ds] : Bs), ws.push(...As);
                const es = "home" === Ts.layer.kind;
                of(Ts.root) || !mf(Ts.root) && !Sf(Ts) ? es && ws.push({
                  glyphs: ED("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusRows"
                }) : ws.push({
                  glyphs: ED("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusTabs"
                }), es && (ws.push(...zD("inventory", "controller:menusFriends")), ys || ws.push({
                  glyphs: ED("menuSecondary"),
                  labelKey: "controller:menusSearch"
                }), ws.push(...zD("pause", "controller:menusSettings")), ws.push(...zD("leaderboard", "controller:menusNotifications")));
                const ns = Fs.d.get("openEverythingMenuName");
                return "inGame" === Fs.d.get("gameState") && "popup" !== Ts.layer.kind && null !== ns && ((0, Uf.g)(ns) ? ws.push(...zD("leaderboard", "controller:menusClose")) : ns !== vf.p.LOBBY_LEADERBOARD && ws.push(...zD("leaderboard", "controller:menusLobby"))), ws.push({
                  glyphs: ED("menuToggleCursor"),
                  labelKey: "controller:menusCursorMode"
                }), ws
              })(),
              fs = XD(ys.current),
              Ts = ((ss, Qs) => `${ss.map((ss=>`${ss.glyphs.join("+")}:${ss.labelKey}`)).join("|")}@${Qs}`)(Qs, fs);
            Ts !== ss && (ss = Ts, (0, ls.unstable_batchedUpdates)((() => {
              vs(Qs), Ms(fs)
            }))), RD(ys.current)
          };
          Qs(), es.current = Qs;
          const fs = requestAnimationFrame(Qs),
            Ts = setInterval(Qs, 150);
          return () => {
            es.current = null, cancelAnimationFrame(fs), clearInterval(Ts), RD(null)
          }
        }), [ns]), (0, qs.useLayoutEffect)((() => {
          if (!ns) return;
          if (0 === Ks.length) return void RD(null);
          const ss = XD(ys.current);
          ss === As ? RD(ys.current) : Ms(ss)
        }), [ns, Ks, As]), ns && 0 !== Ks.length ? (0, Vs.jsx)("div", {
          ref: ys,
          className: "PadButtonHintBar SmallTextBold",
          style: null === As ? void 0 : {
            bottom: As
          },
          "aria-hidden": !0,
          children: Ks.map((Qs => (0, Vs.jsxs)("div", {
            className: "PadButtonHint",
            children: [Qs.glyphs.map((ss => (0, Vs.jsx)(Zw, {
              glyph: ss,
              className: "PadButtonHintGlyph"
            }, ss))), (0, Vs.jsx)("span", {
              children: ss(Qs.labelKey)
            })]
          }, Qs.labelKey)))
        }) : null
      };
    var oD = fs(1925);
    const SD = [sQ.e, "label", "[data-pad-slider]"].join(","),
      sK = "data-pad-cursor-probe",
      QK = ss => {
        var Qs;
        const fs = (ss => {
          const Qs = [];
          for (let Ts = ss; Ts && Ts !== document.body && Ts !== document.documentElement && (Qs.push(Ts), !(Qs.length > 8)); Ts = Ts.parentElement);
          const fs = document.documentElement.classList.contains(Bs.p) ? Qs[Qs.length - 1] : void 0;
          null === fs || void 0 === fs || fs.setAttribute(sK, "");
          try {
            return Qs.map((ss => ({
              element: ss,
              cursor: getComputedStyle(ss).cursor
            })))
          } finally {
            null === fs || void 0 === fs || fs.removeAttribute(sK)
          }
        })(ss);
        if ("pointer" !== (null === (Qs = fs[0]) || void 0 === Qs ? void 0 : Qs.cursor)) return null;
        let Ts = 0;
        for (; Ts + 1 < fs.length && "pointer" === fs[Ts + 1].cursor;) Ts++;
        return fs[Ts].element
      },
      fK = (ss, Qs, fs, Ts) => {
        const ws = Ts.root.contains(ss) ? Ts.root : null;
        for (let Ds = ss; Ds && Ds !== document.body && Ds !== document.documentElement; Ds = Ds.parentElement) {
          if (Ds instanceof HTMLElement && Zs(Ds, Qs) && us(Ds, Qs, fs)) return Ds;
          if (Ds === ws) break
        }
        return "home" === Ts.layer.kind || "gamePage" === Ts.layer.kind ? ((ss, Qs) => {
          const fs = document.scrollingElement;
          return fs instanceof HTMLElement && ![document.documentElement, document.body].some((Qs => {
            const fs = getComputedStyle(Qs),
              Ts = "y" === ss ? fs.overflowY : fs.overflowX;
            return "hidden" === Ts || "clip" === Ts
          })) && us(fs, ss, Qs) ? fs : null
        })(Qs, fs) : null
      };
    const TK = new class {
        constructor() {
          this.state = {
            x: 0,
            y: 0,
            speedRamp: 0
          }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this.confirmRepeat = (0, As.b)(Os.t), this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.layerRoot = null, this.layerOrder = 0, this.layerPoints = new WeakMap, this.page = null, this.pendingPageStart = null
        }
        install() {
          const ss = Hs.b.register({
              name: "cursor",
              isActive: () => "cursor" === tT(),
              onFrame: ss => {
                this.onFrame(ss)
              },
              onDeactivate: () => {
                this.deactivate()
              },
              wakePressActs: ss => (0, Hs.c)(ss) || ss === (0, Us.j)("menuConfirm") && (0, bs.M)((0, Bs.e)())
            }),
            Qs = (0, KT.l)((ss => {
              const Qs = ss.getRoot();
              Qs && this.layerPoints.delete(Qs), Qs === this.layerRoot && (this.layerRoot = null)
            })),
            fs = vs.k.subscribe("appManagerUpdated|activeInputDevice", (ss => {
              "gamepad" !== ss && this.active && !this.hidden && this.hide()
            }));
          return () => {
            ss(), Qs(), vs.k.unsubscribe(fs), this.deactivate()
          }
        }
        getHighlighted() {
          return this.isVisible() ? this.interactive : null
        }
        isVisible() {
          return this.active && !this.hidden && (0, Bs.j)()
        }
        getPoint() {
          return {
            x: this.state.x,
            y: this.state.y
          }
        }
        hide() {
          this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.oU()
        }
        activate(ss) {
          this.active = !0, this.hidden = !1;
          const Qs = hT();
          !Qs || Qs.root && Qs.root !== ss.root ? this.jumpTo(this.hasPosition ? this.getPoint() : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          }) : (this.setLayer(ss), this.jumpTo(Qs.point))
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
          }, this.oU())
        }
        onFrame(ss) {
          const Qs = OT();
          if (!Qs) return;
          if (this.active || this.activate(Qs), this.followPage(Qs)) return;
          this.followLayer(Qs);
          const fs = ss.wokeDevice ? (0, Bs.e)() : null;
          if (fs && this.jumpTo(fs), !(0, Bs.j)()) return void this.hide();
          const Ts = (0, Us.j)("menuToggleCursor");
          if (ss.wasPressed(Ts)) return Hs.b.consumeButton(Ts), void kT(this.getHandoff(null));
          if (this.handBackToFocus(ss)) return;
          const ws = (0, Us.j)("menuConfirm"),
            Ds = (0, Us.j)("menuSecondary");
          if (ss.wasPressed((0, Us.j)("menuBack"))) return (0, bs.n)(Qs.root) || (0, bs.i)(Qs.root) || AT(), void this.oU();
          if (fT(null, ss, Qs)) return ss.wasReleased(ws) && this.press && (this.updateHit(!1), this.updateConfirm(ss, ws)), void this.oU();
          if (document.pointerLockElement) return void this.hide();
          const Ks = JT() ? {
              x: 0,
              y: 0
            } : (ss => {
              const Qs = (ss, Qs) => (ss ? 1 : 0) - (Qs ? 1 : 0);
              return {
                x: Qs(ss.isHeld("Right"), ss.isHeld("Left")),
                y: Qs(ss.isHeld("Down"), ss.isHeld("Up"))
              }
            })(ss),
            ls = (0, as.e)().moveDeadzone,
            Fs = ((ss, Qs) => {
              const fs = (0, Os.j)(ss, Ns(Qs));
              return Math.hypot(fs.x, fs.y)
            })(ss.leftStick, ls) > 0 || 0 !== Ks.x || 0 !== Ks.y;
          if (this.hidden) {
            const Qs = ss.wasPressed(ws),
              fs = ss.wasPressed(Ds);
            if (!Fs && !Cs(ss.rightStick) && !Qs && !fs && !ss.wokeDevice) return void this.oU();
            if (this.hidden = !1, this.updateHit(!1), Qs || fs) return Qs && (this.press = {
              kind: "ignored"
            }, ss.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.oU()
          }
          this.movePendingPageStart(Fs);
          const vs = this.getPoint();
          this.state = Gs(this.state, {
            stick: ss.leftStick,
            moveDeadzone: ls,
            dpad: Ks,
            dtMs: ss.dtMs,
            cursorSpeedPercent: (0, as.e)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: this.getAssistContext()
          });
          const As = this.state.x !== vs.x || this.state.y !== vs.y,
            Ms = [ws, Ds].some((Qs => ss.wasPressed(Qs) || ss.wasReleased(Qs)));
          (As || Ms || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(As), this.updateConfirm(ss, ws), this.updateSecondary(ss, Ds), this.updateScroll(ss, Qs), this.oU()
        }
        followPage(ss) {
          const Qs = "home" === ss.layer.kind || "gamePage" === ss.layer.kind,
            fs = this.page;
          if (this.page = Qs ? {
              key: (0, KT.o)(ss.layer),
              root: ss.root
            } : null, !this.page || !fs || fs.root !== ss.root || fs.key === this.page.key) return !1;
          if (this.cancelPress(), this.secondaryArmed = !1, this.setLayer(ss), "hybrid" === CT()) return cT = null, nT = null, GT.lock(), !0;
          const {
            key: Ts
          } = this.page;
          return this.pendingPageStart = {
            root: ss.root,
            key: Ts,
            returning: Tw.notePageEnteredByCursor(Ts),
            enteredAtMs: performance.now()
          }, !1
        }
        movePendingPageStart(ss) {
          const Qs = this.pendingPageStart;
          if (!Qs) return;
          if (ss || Qs.root !== this.layerRoot) return void(this.pendingPageStart = null);
          const fs = Qs.returning ? Tw.recallStop(Qs.root, Qs.key) : null;
          if (!fs && Qs.returning && performance.now() - Qs.enteredAtMs < 1e3) return;
          const Ts = null !== fs && void 0 !== fs ? fs : Tw.pickInitial(Qs.root, {
            includeDisabled: !0,
            waitForContent: !0,
            enteredAtMs: Qs.enteredAtMs
          });
          Ts && (this.pendingPageStart = null, this.jumpTo((0, bs.E)(Ts)))
        }
        setLayer(ss) {
          this.layerRoot = ss.root, this.layerOrder = ss.order
        }
        followLayer(ss) {
          var Qs;
          if (ss.root === this.layerRoot) return;
          null !== (Qs = this.layerRoot) && void 0 !== Qs && Qs.isConnected && this.layerPoints.set(this.layerRoot, this.getPoint()), this.cancelPress(), this.draggedSlider = null, this.secondaryArmed = !1;
          const fs = this.layerPoints.get(ss.root),
            Ts = fs && ss.order <= this.layerOrder ? fs : Tw.getLayerStartPoint(ss.root);
          this.setLayer(ss), this.jumpTo(Ts)
        }
        getHandoff(ss) {
          var Qs;
          return {
            point: this.getPoint(),
            element: null !== (Qs = this.interactive) && void 0 !== Qs ? Qs : this.findDraggedSliderNearby(),
            direction: ss
          }
        }
        findDraggedSliderNearby() {
          const ss = this.draggedSlider;
          if (null === ss || void 0 === ss || !ss.isConnected) return null;
          const Qs = ss.getBoundingClientRect(),
            {
              y: fs
            } = this.getPoint();
          return fs >= Qs.top - 40 && fs <= Qs.bottom + 40 ? ss : null
        }
        handBackToFocus(ss) {
          if (!JT()) return !1;
          const Qs = Os.B.find((Qs => ss.wasPressed(Qs)));
          return !!Qs && (fs = this.getHandoff(Qs), cT = yT(fs), nT = null, GT.lock(), Hs.b.handOffHeldInput(), !0);
          var fs
        }
        getAssistContext() {
          const ss = this.interactive;
          if (null === ss || void 0 === ss || !ss.isConnected) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const Qs = ss.getBoundingClientRect();
          if (Qs.width > .4 * window.innerWidth || Qs.height > .4 * window.innerHeight) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const fs = (0, as.e)().cursorMagnetism && !(0, oD.e)(ss) && !ss.closest("[data-pad-slider]"),
            Ts = this.magnet && this.magnet !== ss && this.magnet.isConnected ? this.magnet.getBoundingClientRect() : Qs;
          return {
            overInteractive: !0,
            magnetTarget: fs ? {
              x: Ts.left + Ts.width / 2,
              y: Ts.top + Ts.height / 2
            } : null
          }
        }
        updateHit(ss) {
          this.lastHitTestMs = performance.now();
          const Qs = this.getPoint(),
            fs = document.elementFromPoint(Qs.x, Qs.y),
            Ts = fs && !(0, ys.n)(fs) && (ss => {
              var Qs;
              const fs = OT();
              return !(fs && !fs.root.contains(ss) && !ss.closest(".tooltip-container")) || !(null !== (Qs = document.getElementById("root")) && void 0 !== Qs && Qs.contains(ss))
            })(fs) ? fs : null;
          if (Ts !== this.hit) return (0, bs.t)(this.hit, Ts, Qs), this.hit = Ts, void this.setInteractive(Ts ? (ss => {
            const Qs = ss.closest(SD);
            if (Qs) {
              var fs, Ts;
              const ss = null !== (fs = null === (Ts = Qs.parentElement) || void 0 === Ts ? void 0 : Ts.closest("[data-pad-focusable]")) && void 0 !== fs ? fs : Qs;
              return (0, sQ.w)(ss) ? {
                element: null,
                magnet: null
              } : {
                element: ss,
                magnet: Qs
              }
            }
            const ws = QK(ss);
            return {
              element: ws,
              magnet: ws
            }
          })(Ts) : {
            element: null,
            magnet: null
          });
          ss && Ts && (0, bs.t)(Ts, Ts, Qs)
        }
        setInteractive(ss) {
          let {
            element: Qs,
            magnet: fs
          } = ss;
          this.interactive = Qs, this.magnet = fs
        }
        clearHover() {
          this.hit && (0, bs.t)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
            element: null,
            magnet: null
          })
        }
        beginPress() {
          const ss = this.hit;
          if (!ss || (0, bs.I)(ss)) return {
            kind: "ignored"
          };
          const Qs = (0, IT.e)(ss),
            fs = ss.closest("[data-pad-slider]");
          return Qs && fs ? {
            kind: "slider",
            slider: fs,
            adjuster: Qs
          } : ((0, bs.w)(ss, this.getPoint()), {
            kind: "pointer",
            target: ss
          })
        }
        applySliderFraction(ss) {
          var Qs;
          const fs = ss.slider.getBoundingClientRect(),
            Ts = fs.height > fs.width,
            ws = null === (Qs = ss.slider.querySelector("[data-pad-slider-handle]")) || void 0 === Qs ? void 0 : Qs.getBoundingClientRect(),
            Ds = ws ? Ts ? ws.height : ws.width : 0,
            Ks = (Ts ? fs.height : fs.width) - Ds;
          if (Ks <= 0) return;
          const ls = Ts ? fs.bottom - Ds / 2 - this.state.y : this.state.x - fs.left - Ds / 2;
          ss.adjuster.setFraction(Math.max(0, Math.min(1, ls / Ks)))
        }
        updateConfirm(ss, Qs) {
          ss.wasPressed(Qs) && (this.press = ss.wokeDevice ? {
            kind: "ignored"
          } : this.beginPress(), this.draggedSlider = "slider" === this.press.kind ? this.press.slider : null, this.beginRepeat());
          const fs = this.press;
          if (!fs) return;
          if (ss.isHeld(Qs)) return "slider" === fs.kind && this.applySliderFraction(fs), void this.updateRepeat();
          this.press = null;
          const Ts = this.repeated;
          if (this.endRepeat(), !ss.wasReleased(Qs)) return void this.endPressWithoutClick(fs);
          const ws = this.getPoint(),
            Ds = this.hit;
          if ("slider" === fs.kind && fs.adjuster.endDrag(), "pointer" === fs.kind) {
            const ss = null !== Ds && void 0 !== Ds ? Ds : fs.target.isConnected ? fs.target : null;
            ss && (0, bs.A)(ss, ws);
            const Qs = Ds && fs.target.isConnected && !Ts ? ((ss, Qs) => {
              for (let fs = ss; fs; fs = fs.parentElement)
                if (fs.contains(Qs)) return fs;
              return null
            })(fs.target, Ds) : null;
            Qs && (Tw.noteCursorActivation(Qs), (0, ys.f)(Qs, new MouseEvent("click", (0, bs.X)(ws, 0, 0))), (0, bs.j)(Qs), (0, bs.U)(Qs) && (0, bs.Q)(Qs))
          }
        }
        beginRepeat() {
          var ss, Qs, fs;
          const Ts = null !== (ss = null === (Qs = this.hit) || void 0 === Qs ? void 0 : Qs.closest("[data-pad-repeat]")) && void 0 !== ss ? ss : null;
          this.repeatStop = Ts, this.repeatKey = null !== (fs = null === Ts || void 0 === Ts ? void 0 : Ts.getAttribute("data-pad-repeat")) && void 0 !== fs ? fs : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
        }
        updateRepeat() {
          const ss = this.repeatStop;
          if (!ss) return;
          const Qs = this.hit;
          ss.isConnected && !(0, sQ.w)(ss) && ss.getAttribute("data-pad-repeat") === this.repeatKey && Qs && ss.contains(Qs) ? ss.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, Tw.noteCursorActivation(ss), (0, ys.f)(ss, new MouseEvent("click", (0, bs.X)(this.getPoint(), 0, 0)))) : this.repeatStop = null
        }
        endRepeat() {
          this.repeatStop = null, this.repeated = !1
        }
        endPressWithoutClick(ss) {
          "slider" === ss.kind && ss.adjuster.endDrag(), "pointer" === ss.kind && ss.target.isConnected && (0, bs.A)(ss.target, this.getPoint())
        }
        cancelPress() {
          this.endRepeat(), this.press && (this.endPressWithoutClick(this.press), this.press = null)
        }
        updateSecondary(ss, Qs) {
          ss.wasPressed(Qs) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !ss.isHeld(Qs) && (this.secondaryArmed = !1, ss.wasReleased(Qs) && this.hit && (0, bs.r)(this.hit, this.getPoint(), 2))
        }
        updateScroll(ss, Qs) {
          const fs = ks(ss.rightStick, ss.dtMs);
          if (0 === fs.x && 0 === fs.y) return void(this.scrollRemainder = {
            x: 0,
            y: 0
          });
          this.scrollRemainder = {
            x: this.scrollRemainder.x + fs.x,
            y: this.scrollRemainder.y + fs.y
          };
          const Ts = Math.trunc(this.scrollRemainder.x),
            ws = Math.trunc(this.scrollRemainder.y);
          this.scrollRemainder = {
            x: this.scrollRemainder.x - Ts,
            y: this.scrollRemainder.y - ws
          };
          const Ds = this.hit;
          if (!Ds) return;
          let Ks = !1;
          if (0 !== ws) {
            const ss = fK(Ds, "y", ws > 0 ? 1 : -1, Qs);
            ss && (ss.scrollBy({
              top: ws,
              behavior: "instant"
            }), Ks = !0)
          }
          if (0 !== Ts) {
            const ss = fK(Ds, "x", Ts > 0 ? 1 : -1, Qs);
            ss && (ss.scrollBy({
              left: Ts,
              behavior: "instant"
            }), Ks = !0)
          }
          Ks && (this.lastHitTestMs = -1 / 0)
        }
        oU() {
          Xs.set({
            x: this.state.x,
            y: this.state.y,
            visible: this.isVisible(),
            pressed: null !== this.press && "ignored" !== this.press.kind
          })
        }
      },
      wK = () => {
        const ss = (0, qs.useMemo)((() => new Ys), []),
          Qs = (0, Bs.v)();
        return (0, qs.useEffect)((() => {
          if (!Qs) return;
          let fs = 0,
            Ts = {
              of: null,
              atMs: 0,
              list: []
            };
          const ws = document.getElementsByClassName(rT),
            Ds = ss => {
              for (const Qs of [...ws]) Qs !== ss && Qs.classList.remove(rT)
            },
            Ks = () => {
              var Qs;
              fs = requestAnimationFrame(Ks);
              const ws = (() => {
                const ss = Tw.getFocused();
                if (Tw.isActive() && null !== ss && void 0 !== ss && ss.isConnected) return ss;
                const Qs = TK.getHighlighted();
                return null !== Qs && void 0 !== Qs && Qs.isConnected ? Qs : null
              })();
              Ds(ws), ws && !ws.classList.contains(rT) && ws.classList.add(rT);
              const ls = null !== (Qs = null === ws || void 0 === ws ? void 0 : ws.closest("[data-pad-reticle-box]")) && void 0 !== Qs ? Qs : ws;
              ss.show(ls ? ((ss, Qs) => {
                let fs = ss.left,
                  Ts = ss.top,
                  ws = ss.right,
                  Ds = ss.bottom;
                for (const Ks of Qs) {
                  if (!Ks) continue;
                  const ss = ps(Ks);
                  fs = Math.max(fs, ss.left), Ts = Math.max(Ts, ss.top), ws = Math.min(ws, ss.right), Ds = Math.min(Ds, ss.bottom)
                }
                return ws <= fs || Ds <= Ts ? null : {
                  left: fs,
                  top: Ts,
                  width: ws - fs,
                  height: Ds - Ts
                }
              })(ls.getBoundingClientRect(), (ss => {
                const Qs = performance.now();
                return (Ts.of !== ss || Qs - Ts.atMs > 500) && (Ts = {
                  of: ss,
                  atMs: Qs,
                  list: [Ls(ss, "y"), Ls(ss, "x")]
                }), Ts.list
              })(ls)) : null)
            };
          return fs = requestAnimationFrame(Ks), () => {
            cancelAnimationFrame(fs), Ds(null), ss.hide()
          }
        }), [Qs, ss]), (0, Vs.jsx)(gs, {
          placer: ss,
          className: "PadFocusRing"
        })
      },
      DK = (ss, Qs) => {
        ss.style.transform = `translate3d(${Qs.x}px, ${Qs.y}px, 0)`, ss.classList.toggle("Visible", Qs.visible), ss.classList.toggle("Pressed", Qs.pressed)
      },
      KK = () => {
        const ss = (0, qs.useRef)(null);
        return (0, qs.useEffect)((() => {
          const Qs = Xs.subscribe((Qs => {
            ss.current && DK(ss.current, Qs)
          }));
          return ss.current && DK(ss.current, Xs.get()), Qs
        }), []), (0, Vs.jsx)("div", {
          ref: ss,
          className: "PadCursorView",
          "aria-hidden": "true",
          children: (0, Vs.jsx)("div", {
            className: "PadCursorGlyph",
            children: "+"
          })
        })
      },
      lK = [{
        id: "google-consent",
        find: () => document.querySelector(".fc-consent-root"),
        startSelectors: [".fc-cta-do-not-consent", ".fc-cta-manage-options"]
      }],
      FK = "PadOverThirdParty",
      vK = new Set(lK.map((ss => ss.id))),
      UK = () => {
        const ss = lK.map((ss => {
            let {
              id: Qs,
              find: fs,
              startSelectors: Ts
            } = ss;
            return (0, KT.m)({
              id: Qs,
              kind: "popup",
              getRoot: () => {
                const ss = fs(),
                  Qs = ss ? ((ss, Qs) => {
                    var fs;
                    for (const Ts of Qs) {
                      const Qs = ss.querySelector(Ts);
                      if (Qs) return Qs
                    }
                    return null !== (fs = [...ss.querySelectorAll("button")].find((ss => !ss.matches(".fc-cta-consent")))) && void 0 !== fs ? fs : null
                  })(ss, Ts) : null;
                if (ss && Qs && !Qs.hasAttribute("data-pad-default-focus")) {
                  for (const Qs of ss.querySelectorAll("[data-pad-default-focus]")) Qs.removeAttribute("data-pad-default-focus");
                  for (const Qs of ss.querySelectorAll("[data-pad-hint-bar-avoid]")) Qs.removeAttribute("data-pad-hint-bar-avoid");
                  Qs.setAttribute("data-pad-default-focus", ""), ((ss, Qs) => {
                    let fs = ss;
                    for (let Ts = ss.parentElement; Ts && Qs.contains(Ts) && !(Ts.getBoundingClientRect().height >= window.innerHeight / 2); Ts = Ts.parentElement) fs = Ts;
                    return fs
                  })(Qs, ss).setAttribute("data-pad-hint-bar-avoid", "")
                }
                return ss
              },
              close: null,
              memoryKey: null
            })
          })),
          Qs = document.documentElement,
          fs = Ks.e.onFrame((() => {
            const ss = (0, Bs.j)() ? OT() : null,
              fs = !!ss && (Ts = ss.layer, vK.has(Ts.id));
            var Ts;
            Qs.classList.contains(FK) !== fs && Qs.classList.toggle(FK, fs)
          }));
        return () => {
          for (const Qs of ss) Qs();
          fs(), Qs.classList.remove(FK)
        }
      },
      HK = "PadLargePointer",
      aK = () => {
        (0, qs.useEffect)((() => {
          const ss = (0, ys.j)(document.body),
            Qs = Tw.install(),
            fs = TK.install(),
            Ts = UK();
          return () => {
            ss(), Qs(), fs(), Ts()
          }
        }), []);
        const {
          largePointer: ss
        } = (0, as.i)(), Qs = (0, iD.r)() && ss;
        return (0, qs.useEffect)((() => {
          if (Qs) return document.documentElement.classList.add(HK), () => {
            document.documentElement.classList.remove(HK)
          }
        }), [Qs]), (0, ls.createPortal)((0, Vs.jsxs)(Vs.Fragment, {
          children: [(0, Vs.jsx)(PD, {}), (0, Vs.jsx)(wK, {}), (0, Vs.jsx)(KK, {})]
        }), document.body)
      };
    var BK = fs(10170),
      OK = fs(10195),
      AK = fs(10186);
    fs(10200);
    const MK = (ss, Qs) => {
        const [fs, Ts] = (0, qs.useState)(!1), [ws, Ds] = (0, qs.useState)(null), Ks = (0, qs.useRef)(null), ls = (0, qs.useCallback)((ss => {
          Ks.current = ss, Ds(ss)
        }), []), Fs = (0, qs.useCallback)((() => {
          Ts(!1), ls(null)
        }), [ls]), Us = (0, qs.useCallback)((() => {
          Ts(!0)
        }), []), Hs = (0, qs.useCallback)(((ss, Qs) => {
          ls((0, AK.F)(ss, Qs, Ks.current))
        }), [ls]);
        (0, qs.useLayoutEffect)((() => (Qs(fs), (0, VD.q)(ss, fs), vs.k.oU(VD.m), () => {
          Qs(!1), (0, VD.q)(ss, !1), vs.k.oU(VD.m)
        })), [fs, ss, Qs]), (0, Nw.f)("appManagerUpdated|activeInputDevice", (ss => {
          "gamepad" !== ss && Fs()
        })), (0, Nw.f)("appManagerUpdated|gameState", (ss => {
          "inGame" !== ss && Fs()
        }));
        const as = () => {
          (0, Uf.j)() && Fs()
        };
        return (0, Nw.f)("appManagerUpdated|openEverythingMenuName", as), (0, Nw.f)("appManagerUpdated|openInGameMenuName", as), {
          open: fs,
          picked: ws,
          pickedRef: Ks,
          show: Us,
          aim: Hs,
          close: Fs
        }
      },
      yK = ss => {
        let {
          className: Qs,
          slotCount: fs,
          picked: Ts,
          slotLabel: ws,
          renderSlot: Ds,
          centre: Ks
        } = ss;
        const ls = Array.from({
          length: fs
        }, ((ss, Qs) => Qs));
        return (0, Vs.jsx)("div", {
          className: is()("EmoteWheelOverlay PadRadialWheel", Qs),
          children: (0, Vs.jsxs)("div", {
            className: "EmoteWheel",
            style: {
              width: 2 * AK.q + "rem",
              height: 2 * AK.q + "rem"
            },
            children: [(0, Vs.jsxs)("svg", {
              className: "EmoteWheelSvg",
              viewBox: `0 0 ${AK.k} ${AK.k}`,
              children: [ls.map((ss => (0, Vs.jsx)("path", {
                d: (0, AK.u)(ss, fs, AK.e, AK.h, AK.i),
                className: is()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: ss === Ts
                }),
                "aria-label": ws(ss)
              }, ss))), (0, Vs.jsx)("circle", {
                className: "EmoteWheelOuterRing",
                cx: AK.e,
                cy: AK.e,
                r: AK.i
              }), (0, Vs.jsx)("circle", {
                className: "EmoteWheelInnerRing",
                cx: AK.e,
                cy: AK.e,
                r: AK.h
              }), null !== Ts && (0, Vs.jsx)("path", {
                className: "EmoteWheelWedgeOutline",
                d: (0, AK.u)(Ts, fs, AK.e, AK.h, AK.i)
              })]
            }), ls.map((ss => {
              const Qs = (0, AK.y)(ss, fs);
              return (0, Vs.jsx)("div", {
                className: is()("PadRadialWheelSlot SmallTextBold", {
                  PadRadialWheelSlotPicked: ss === Ts
                }),
                style: {
                  left: `calc(50% + ${AK.b*Math.cos(Qs)}rem)`,
                  top: `calc(50% + ${AK.b*Math.sin(Qs)}rem)`
                },
                "aria-hidden": !0,
                children: Ds(ss)
              }, ss)
            })), (0, Vs.jsx)("div", {
              className: "EmoteWheelHint SmallTextBold",
              children: Ks
            })]
          })
        })
      },
      eK = AD.h.length,
      nK = () => {
        const {
          t: ss
        } = (0, ws.D)(), Qs = MK("chat", rf.l), fs = (0, dD.o)();
        return (0, Nw.f)(rf.j, (() => {
          Qs.open || (0, BK.e)() || (0, OK.o)() || "inGame" !== Fs.d.get("gameState") || (0, Uf.j)() || !(0, tf.c)() || Qs.show()
        })), (0, Nw.f)(rf.e, (ss => {
          Qs.open && Qs.aim(ss, eK)
        })), (0, Nw.f)(rf.i, (() => {
          var ss;
          if (!Qs.open) return;
          const Ts = Qs.pickedRef.current;
          null !== Ts ? AD.j.claim(performance.now()) && (Qs.close(), null === (ss = (0, tf.c)()) || void 0 === ss || ss.sendLine(fs[Ts])) : Qs.close()
        })), (0, Nw.f)(rf.g, Qs.close), Qs.open ? (0, Vs.jsx)(yK, {
          className: "QuickChatWheel",
          slotCount: eK,
          picked: Qs.picked,
          slotLabel: ss => fs[ss],
          renderSlot: ss => fs[ss],
          centre: null !== Qs.picked ? fs[Qs.picked] : ss("controller:quickChatPick")
        }) : null
      },
      NK = () => {
        const {
          t: ss
        } = (0, ws.D)(), Qs = MK("actionButton", OK.q), [fs, Ts] = (0, qs.useState)([]);
        if ((0, Nw.f)(OK.l, (ss => {
            Qs.open || (0, BK.e)() || (0, rf.c)() || "inGame" !== Fs.d.get("gameState") || (0, Uf.j)() || (Ts(ss), Qs.show())
          })), (0, Nw.f)(OK.e, (ss => {
            Qs.open && Qs.aim(ss, fs.length)
          })), (0, Nw.f)(OK.k, (() => {
            if (!Qs.open) return;
            const ss = Qs.pickedRef.current;
            Qs.close(), null !== ss && vs.k.oU(OK.m, fs[ss])
          })), (0, Nw.f)(OK.g, Qs.close), !Qs.open) return null;
        const Ds = null !== Qs.picked ? fs[Qs.picked] : null;
        return (0, Vs.jsx)(yK, {
          className: "ActionWheel",
          slotCount: fs.length,
          picked: Qs.picked,
          slotLabel: Qs => {
            const Ts = fs[Qs];
            return "reload" === Ts.kind ? ss("controller:gameplayReload") : "customButton" === Ts.kind ? Ts.description || Ts.icon : "touchButton" === Ts.kind && "string" === typeof Ts.label ? Ts.label : ""
          },
          renderSlot: ss => (0, Vs.jsx)(dw, {
            action: fs[ss]
          }),
          centre: Ds ? (0, Vs.jsx)(dw, {
            action: Ds
          }) : ss("controller:actionWheelPick")
        })
      };
    var cK = fs(101);
    const GK = () => ((0, qs.useEffect)((() => {
        var ss, Qs;
        const fs = (0, ys.j)(document.getElementById("root")),
          Ts = (0, Bs.f)(),
          ws = (() => {
            const ss = [vs.k.subscribe(Dw.c, (() => {
                vw("blockBreak")
              })), vs.k.subscribe("damagedByOtherPlayer", (() => {
                vw("damage")
              })), vs.k.subscribe("yourAttackHit", (ss => {
                let {
                  hitSelf: Qs
                } = ss;
                Qs || vw("hit")
              }))],
              Qs = Ks.e.onActivePadChanged((ss => {
                ss && vw("connect")
              }));
            return () => {
              for (const Qs of ss) vs.k.unsubscribe(Qs);
              Qs()
            }
          })(),
          Ds = (() => {
            const ss = new Aw({
              getVisitId: Ow.getVisitSessionId,
              peekVisitId: Ow.peekVisitSessionId,
              readReportedVisitId: () => {
                const ss = Bw.o.getItem(Mw);
                return "string" === typeof ss ? ss : null
              },
              writeReportedVisitId: ss => {
                Bw.o.setItem(Mw, ss)
              },
              isPadActive: Bs.j,
              getPadFamily: () => {
                var ss, Qs;
                return null !== (ss = null === (Qs = Ks.e.getActivePad()) || void 0 === Qs ? void 0 : Qs.family) && void 0 !== ss ? ss : null
              },
              canReport: Hw.isBloxdGa4Ready,
              getInputType: aw.d,
              KH: Hw.logControllerUsedToGtag
            });
            let Qs = 0,
              fs = null;
            const Ts = ws => {
                null === fs && ("notReady" !== ss.check(ws) || null !== fs || Qs >= 20 || (Qs++, fs = setTimeout((() => {
                  fs = null, Ts(!1)
                }), 3e3)))
              },
              ws = vs.k.subscribe("appManagerUpdated|activeInputDevice", (() => {
                Ts(!0)
              })),
              Ds = (0, Ow.onVisitStarted)((() => {
                Qs = 0, Ts(!0)
              }));
            return () => {
              vs.k.unsubscribe(ws), Ds(), null !== fs && clearTimeout(fs)
            }
          })(),
          ls = Ks.e.onFrame(((ss, Qs, fs) => {
            const Ts = (0, Bs.n)(ss, fs);
            Hs.b.dispatch(ss, Qs, Ts)
          }));
        let Us = null !== (ss = null === (Qs = Ks.e.getActivePad()) || void 0 === Qs ? void 0 : Qs.family) && void 0 !== ss ? ss : null;
        const Os = Ks.e.onActivePadChanged((ss => {
            var Qs, fs;
            (Hs.b.reset(), (0, Bs.t)(), vs.k.oU(Ks.c, ss), (null !== (Qs = null === ss || void 0 === ss ? void 0 : ss.family) && void 0 !== Qs ? Qs : null) !== Us) && (Us = null !== (fs = null === ss || void 0 === ss ? void 0 : ss.family) && void 0 !== fs ? fs : null, vs.k.oU(as.b, (0, as.e)()));
            !ss && (0, Bs.j)() && (0, Bs.u)(Fs.d.get("isTouchScreen") ? "touch" : "keyboardMouse")
          })),
          As = () => {
            "visible" !== document.visibilityState && Hs.b.clear()
          },
          Ms = () => {
            Hs.b.clear()
          };
        document.addEventListener("visibilitychange", As), window.addEventListener("blur", Ms), Ks.e.start(), (0, Uw.h)();
        const es = null;
        return () => {
          fs(), Ts(), ws(), Ds(), ls(), Os(), document.removeEventListener("visibilitychange", As), window.removeEventListener("blur", Ms), Ks.e.stop(), null === es || void 0 === es || es()
        }
      }), []), (0, Vs.jsxs)("div", {
        className: "ControllerRoot",
        children: [(0, Vs.jsx)(xw, {}), (0, Vs.jsx)(bw, {}), (0, Vs.jsx)(Ww, {}), (0, Vs.jsx)(qD, {}), (0, Vs.jsx)(aK, {}), (0, Vs.jsx)(nK, {}), (0, Vs.jsx)(NK, {})]
      })),
      jK = () => cK.featureFlags.useControllerSupport ? (0, Vs.jsx)(GK, {}) : null;
    var CK = fs(9523),
      kK = fs(10207);
    const hK = new Set(Uw.d),
      ZK = ss => `${kK.q}${(0,as.f)()}/${ss}`,
      LK = ss => {
        if (!(0, kK.n)(ss)) return null;
        const [Qs, fs] = ss.slice(kK.q.length).split("/");
        return (0, CK.e)(Qs) && hK.has(fs) ? (0, Uw.c)(Qs, fs) : null
      };
    var dK = fs(10214);
    const tK = () => {
        const {
          t: ss
        } = (0, ws.D)(), Qs = (0, Bs.v)(), {
          gameState: fs,
          isUiHidden: Ts
        } = (0, Fs.o)(["gameState", "isUiHidden"]), {
          hideButtonHints: Ds,
          sneakMode: Ks
        } = (0, as.i)(), [ls, vs] = (0, qs.useState)(dK.d);
        return (0, Nw.f)(pw.l, vs), Qs && !Ts && "inGame" === fs && ls ? (0, Vs.jsxs)("div", {
          className: "PadSneakChip SmallTextBold",
          children: [!Ds && (0, Vs.jsx)(Zw, {
            glyph: (0, Us.j)("toggle" === Ks ? "sneak" : "sneakToggle")
          }), (0, Vs.jsx)("span", {
            children: ss("controller:gameplaySneaking")
          })]
        }) : null
      },
      JK = 12,
      rK = ss => {
        let {
          trigger: Qs,
          className: fs,
          children: Ts
        } = ss;
        const ws = (0, qs.useRef)(null);
        return (0, qs.useEffect)((() => {
          let ss = 0;
          const fs = Ls(Qs, "y"),
            Ts = () => {
              ss = requestAnimationFrame(Ts);
              const Ds = ws.current;
              if (!Ds || null === Qs || void 0 === Qs || !Qs.isConnected) return;
              const {
                left: Ks,
                top: ls
              } = function(ss, Qs, fs) {
                let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                  ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const Ds = ss.left + ss.width / 2,
                  Ks = Math.max(JK, fs.width - JK - Qs.width),
                  ls = Math.min(Math.max(Ds - Qs.width / 2, JK), Ks),
                  Fs = fs.height - Ts;
                let vs = 0,
                  Us = Fs;
                if (ws) {
                  const ss = Math.max(0, ws.top),
                    Ts = Math.min(Fs, ws.bottom);
                  Ts - ss >= Math.max(fs.height / 2, Qs.height + 24) && (vs = ss, Us = Ts)
                }
                const Hs = ss.top + ss.height / 2 < (vs + Us) / 2 ? Us - JK - Qs.height : vs + JK;
                return {
                  left: ls,
                  top: Math.max(JK, Hs)
                }
              }(Qs.getBoundingClientRect(), {
                width: Ds.offsetWidth,
                height: Ds.offsetHeight
              }, {
                width: window.innerWidth,
                height: window.innerHeight
              }, parseFloat(document.documentElement.style.getPropertyValue(gD)) || 0, null !== fs && void 0 !== fs && fs.isConnected ? fs.getBoundingClientRect() : null);
              Ds.style.transform = `translate3d(${Math.round(Ks)}px, ${Math.round(ls)}px, 0)`, Ds.style.visibility = "visible"
            };
          return Ts(), () => {
            cancelAnimationFrame(ss)
          }
        }), [Qs]), (0, Vs.jsx)("div", {
          ref: ws,
          className: fs,
          style: {
            position: "fixed",
            left: 0,
            top: 0,
            visibility: "hidden"
          },
          children: Ts
        })
      };
    var uK = fs(1500),
      IK = fs(10218),
      pK = fs(1602),
      xK = fs(10223),
      qK = fs(10231);
    const mK = {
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
      iK = () => {
        const {
          t: ss
        } = (0, ws.D)(), Qs = (0, Bs.v)(), fs = (0, IK.b)(), Ts = (0, zw.i)("_tasks"), Ds = (0, zw.i)("_availableLeaderboards");
        if (!Qs) return null;
        const Ks = (ss => {
          let {
            hasShop: Qs,
            hasTasksOrLeaderboards: fs,
            canInvite: Ts
          } = ss;
          const ws = [];
          return Qs && ws.push("shop"), fs && ws.push("tasks"), Ts && ws.push("invite"), ws.push("leave"), ws
        })({
          hasShop: fs,
          hasTasksOrLeaderboards: !(!Ts && !Ds),
          canInvite: !!cK.featureFlags.canUseInviteLinks
        });
        return (0, Vs.jsx)("div", {
          className: "PadLobbyShortcuts",
          children: Ks.map((Qs => {
            const {
              icon: fs,
              labelKey: Ts
            } = mK[Qs], ws = "leave" === Qs ? pK.J : pK.h;
            return (0, Vs.jsx)(ws, {
              className: "PadLobbyShortcut",
              onClick: () => {
                (ss => {
                  switch (ss) {
                    case "shop":
                      return vs.k.oU(qK.g), void Fs.d.set({
                        openEverythingMenuName: vf.p.SHOP
                      });
                    case "tasks":
                      return void vs.k.oU("toggleMenu", "retentionFeatures");
                    case "invite":
                      return void vs.k.oU("toggleMenu", "inviteLink");
                    case "leave":
                      (0, xK.c)()
                  }
                })(Qs)
              },
              children: (0, Vs.jsxs)("div", {
                className: "PadLobbyShortcutInner",
                children: [(0, Vs.jsx)(uK.e, {
                  name: fs
                }), (0, Vs.jsx)("span", {
                  children: ss(Ts)
                })]
              })
            }, Qs)
          }))
        })
      };
    var VK = fs(2207);
    const EK = Os.y,
      zK = ["forward", "backward", "left", "right", "sprint"],
      YK = ss => ss.ctrlKey || ss.altKey || "Alt" === ss.key || "ArrowUp" === ss.key || "ArrowDown" === ss.key || "Tab" === ss.code || "/" === ss.key || "Slash" === ss.code;
    class gK {
      constructor() {
        this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(Os.ab).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
      }
      setArmed(ss) {
        this.armed = ss
      }
      blocksGameplay() {
        return this.armed || this.consumeNextFrame
      }
      onKeyDown(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return !this.armed || Qs ? !ss.repeat && this.swallowedKeys.delete(ss.code) ? {
          swallow: !1,
          continues: !1
        } : {
          swallow: this.swallowedKeys.has(ss.code),
          continues: !1
        } : "Escape" === ss.key || ss.repeat && !this.swallowedKeys.has(ss.code) ? {
          swallow: !1,
          continues: !1
        } : fs ? {
          swallow: !1,
          continues: !0
        } : (this.swallowedKeys.add(ss.code), {
          swallow: !0,
          continues: (0, Bs.g)(ss)
        })
      }
      onKeyUp(ss) {
        return this.swallowedKeys.delete(ss.code)
      }
      forgetKeys() {
        this.swallowedKeys.clear()
      }
      onPadFrame(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Ts = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const ws = (0, Os.r)(ss.values, this.previousHeld),
          Ds = null === fs ? -1 : (0, Os.l)(fs),
          Ks = Ds >= 0 && ws[Ds] && !this.previousHeld[Ds],
          ls = ws.some(((ss, Qs) => ss && !this.previousHeld[Qs] && Qs !== Ds)),
          Fs = Math.hypot(ss.leftStick.x, ss.leftStick.y) >= EK,
          vs = Math.hypot(ss.rightStick.x, ss.rightStick.y) >= EK,
          Us = Fs && !this.leftStickWasPressed || vs && !this.rightStickWasPressed;
        this.previousHeld = ws, this.leftStickWasPressed = Fs, this.rightStickWasPressed = vs;
        let Hs = !1;
        this.consumeNextFrame && (this.consumeNextFrame = !1, Hs = !0);
        const as = !Qs && Ks && !Ts,
          Bs = !as && this.armed && !Qs && (ls || Us);
        return (as || Bs) && (this.consumeNextFrame = !0, this.consumeAfterContinue = Bs, Hs = !0), {
          continues: Bs,
          back: as,
          consumeHeld: Hs
        }
      }
      consumeLeavesMoveStick() {
        return this.consumeAfterContinue
      }
    }
    const bK = new Set([...VK.k, ...VK.D]),
      WK = ss => ((ss, Qs, fs) => {
        const Ts = Object.keys(Qs).filter((Ts => !fs.has(Ts) && Qs[Ts].includes(ss)));
        return Ts.length > 0 && Ts.every((ss => zK.includes(ss)))
      })(ss, VK.s, bK),
      XK = (ss, Qs, fs) => {
        const Ts = new gK,
          ws = ss => {
            if (!ss.isTrusted) return;
            const {
              swallow: fs,
              continues: ws
            } = Ts.onKeyDown(ss, !(0, Bs.y)(ss) || (0, ww.h)() || (0, Uf.j)(), WK(ss.code));
            fs && (ss.stopImmediatePropagation(), YK(ss) && ss.preventDefault()), ws && ((0, Bs.u)("keyboardMouse"), Qs())
          },
          Ds = ss => {
            ss.isTrusted && Ts.onKeyUp(ss) && (ss.stopImmediatePropagation(), YK(ss) && ss.preventDefault())
          },
          ls = () => {
            Ts.forgetKeys()
          };
        window.addEventListener("keydown", ws, !0), window.addEventListener("keyup", Ds, !0), window.addEventListener("blur", ls);
        const Fs = Ks.e.onFrame((ss => {
            const ws = Hs.b.getActiveConsumerName(),
              Ds = fs(),
              Ks = Ds ? (0, Us.j)("menuBack") : null,
              ls = null !== ws && "gameplay" !== ws,
              {
                continues: Fs,
                back: vs,
                consumeHeld: Os
              } = Ts.onPadFrame(ss, ls, Ks, (0, Bs.k)(ss));
            if (Os) {
              const ss = (0, as.e)().swapSticks ? "right" : "left";
              Hs.b.consumeAllHeld(Ts.consumeLeavesMoveStick() ? ss : null)
            }
            vs ? null === Ds || void 0 === Ds || Ds() : Fs && Qs()
          })),
          vs = (0, ww.i)(`pressToContinue:${ss}`, (() => Ts.blocksGameplay()));
        return {
          setArmed: ss => {
            Ts.setArmed(ss)
          },
          dispose: () => {
            window.removeEventListener("keydown", ws, !0), window.removeEventListener("keyup", Ds, !0), window.removeEventListener("blur", ls), Fs(), vs()
          }
        }
      };
    var RK = fs(6123),
      PK = fs(4918),
      oK = fs(4549),
      SK = fs(9525);
    const sl = ss => {
        let {
          text: Qs
        } = ss;
        return (0, Vs.jsx)("div", {
          className: "ControllerSettingsHeading",
          children: Qs
        })
      },
      Ql = ss => {
        let {
          label: Qs,
          hint: fs,
          options: Ts,
          value: Ds,
          onChange: Ks
        } = ss;
        const {
          t: ls
        } = (0, ws.D)();
        return (0, Vs.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, Vs.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: [(0, Vs.jsxs)("div", {
              className: "ControllerChoiceText",
              children: [(0, Vs.jsx)("div", {
                className: "SliderText",
                children: Qs
              }), fs && (0, Vs.jsx)("div", {
                className: "ControllerSettingsHint",
                children: fs
              })]
            }), (0, Vs.jsx)(oK.d, {
              options: Ts.map((ss => ({
                label: "label" in ss ? ss.label : ls(ss.labelKey),
                value: ss.value
              }))),
              value: Ds,
              onChange: ss => {
                Ks(ss.value)
              }
            })]
          })
        })
      },
      fl = ss => {
        let {
          settingKey: Qs,
          label: fs,
          range: Ts,
          format: ws
        } = ss;
        const Ds = (0, as.i)();
        return (0, Vs.jsx)(RK.f, {
          name: fs,
          min: Ts.min,
          max: Ts.max,
          step: Ts.step,
          padStep: Ts.step,
          initValue: Ds[Qs],
          format: ws,
          onChange: ss => {
            (0, as.h)({
              [Qs]: (0, SK.u)(ss, Ts)
            })
          }
        })
      };
    var Tl = fs(10239),
      wl = fs(10248);
    const Dl = ss => ss instanceof DOMException && ("SecurityError" === ss.name || "NotAllowedError" === ss.name),
      Kl = ss => {
        const [Qs] = [...ss.controllers].sort(((ss, Qs) => wl.n[ss] - wl.n[Qs]));
        return wl.m[Qs]
      },
      ll = ss => {
        (0, Tl.b)().allowPhoneMotion().catch((Qs => {
          ss && Dl(Qs) ? ss() : console.warn("Could not enable the motion sensor", Qs)
        }))
      },
      Fl = {
        waiting: "controller:settingsGyroPhoneWaiting",
        noSensor: "controller:settingsGyroPhoneNoSensor",
        on: "controller:settingsGyroPhoneOn",
        denied: "controller:settingsGyroPhoneDenied"
      },
      vl = ss => {
        let {
          status: Qs
        } = ss;
        const {
          t: fs
        } = (0, ws.D)(), [Ts, Ds] = (0, qs.useState)(null), Ks = `${Qs.controllers.join(",")}|${Qs.phoneMotion}`;
        (0, qs.useEffect)((() => {
          Ds(null)
        }), [Ks]);
        const ls = () => {
          (0, Tl.b)().connectController().then((ss => {
            Ds(ss > 0 ? "openFailed" : null)
          })).catch((ss => {
            Dl(ss) ? Ds("needsClick") : console.warn("Could not connect motion controller", ss)
          }))
        };
        if (Qs.hidSupported) {
          let ss = fs("controller:settingsGyroConnectHint");
          return "needsClick" === Ts ? ss = fs("controller:settingsGyroConnectNeedsClick") : "openFailed" === Ts ? ss = fs("controller:settingsGyroOpenFailed") : Qs.controllers.length > 0 && (ss = fs("controller:settingsGyroConnected", {
            name: Kl(Qs)
          })), (0, Vs.jsx)("div", {
            className: "SettingBox ControllerChoiceSetting",
            children: (0, Vs.jsxs)("div", {
              className: "ControllerChoiceRow",
              children: [(0, Vs.jsx)("div", {
                className: "ControllerSettingsHint",
                children: ss
              }), (0, Vs.jsx)(pK.h, {
                onClick: ls,
                children: fs("controller:settingsGyroConnect")
              })]
            })
          })
        }
        if ("needsPermission" === Qs.phoneMotion) return (0, Vs.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, Vs.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: ["needsTap" === Ts && (0, Vs.jsx)("div", {
              className: "ControllerSettingsHint",
              children: fs("controller:settingsGyroAllowNeedsTap")
            }), (0, Vs.jsx)(pK.h, {
              onClick: () => {
                ll((() => {
                  Ds("needsTap")
                }))
              },
              children: fs("controller:settingsGyroAllowMotion")
            })]
          })
        });
        const Fs = Fl[Qs.phoneMotion];
        return Fs ? (0, Vs.jsx)("div", {
          className: "ControllerSettingsHint",
          children: fs(Fs)
        }) : null
      },
      Ul = () => {
        const {
          t: ss
        } = (0, ws.D)(), Qs = (0, as.i)(), fs = (0, Tl.e)(), Ts = (0, Bs.x)(), Ds = !fs.hidSupported && fs.phoneSupported && !fs.padConnected, Ks = (fs.hidSupported || fs.phoneSupported) && !Ds, ls = (0, Us.j)("pause");
        return (0, Vs.jsxs)(Vs.Fragment, {
          children: [(0, Vs.jsx)(sl, {
            text: ss("controller:settingsGyro")
          }), Ds && (0, Vs.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ss("controller:settingsGyroPhoneNeedsController")
          }), !Ks && !Ds && (0, Vs.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ss(fs.hidBlocked || fs.phoneBlocked ? "controller:settingsGyroBlocked" : "controller:settingsGyroUnsupported")
          }), Ks && (0, Vs.jsx)(RK.c, {
            label: ss(fs.hidSupported ? "controller:settingsGyroToggle" : "controller:settingsGyroTogglePhone"),
            checked: Qs.gyroAiming,
            onClick: ss => {
              var Qs, fs;
              (0, as.h)({
                gyroAiming: ss
              });
              const Ts = null === (Qs = null === (fs = navigator.userActivation) || void 0 === fs ? void 0 : fs.isActive) || void 0 === Qs || Qs;
              if (!ss || !Ts) return;
              const ws = (0, Tl.b)(),
                Ds = ws.getStatus();
              Ds.hidSupported ? ws.connectControllerIfNoneGranted().catch((ss => {
                console.warn("Motion controller picker unavailable", ss)
              })) : "needsPermission" === Ds.phoneMotion && ll()
            },
            circleInfoText: ss(fs.hidSupported ? "controller:settingsGyroToggleInfo" : "controller:settingsGyroToggleInfoPhone")
          }), Ks && fs.hidSupported && (0, Vs.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ss("controller:settingsGyroSteamHint")
          }), Ks && Qs.gyroAiming && (0, Vs.jsxs)(Vs.Fragment, {
            children: [(0, Vs.jsx)(vl, {
              status: fs
            }), (0, Vs.jsx)(fl, {
              settingKey: "gyroSensitivity",
              label: ss("controller:settingsGyroSensitivity"),
              range: SK.L,
              format: SK.E
            }), (0, Vs.jsx)(Ql, {
              label: ss("controller:settingsGyroActivation"),
              hint: "aiming" === Qs.gyroActivation && (0, Vs.jsx)(PK.d, {
                text: ss("controller:settingsGyroAimingHint", {
                  button: PK.h
                }),
                glyph: (0, Us.j)("use")
              }),
              options: SK.J,
              value: Qs.gyroActivation,
              onChange: ss => {
                (0, as.h)({
                  gyroActivation: ss
                })
              }
            }), "button" === Qs.gyroActivation && (0, Vs.jsx)(Ql, {
              label: ss("controller:settingsGyroButton"),
              hint: ss("controller:settingsGyroButtonHint"),
              options: SK.o.filter((ss => ss !== ls || ss === Qs.gyroButton)).map((ss => ({
                label: hw(Ts, ss),
                value: ss
              }))),
              value: Qs.gyroButton,
              onChange: ss => {
                (0, as.h)({
                  gyroButton: ss
                })
              }
            })]
          })]
        })
      };
    var Hl = fs(2075);
    const al = () => {
      const {
        t: ss
      } = (0, ws.D)(), Qs = (0, as.i)(), fs = (0, Bs.x)();
      return (0, Vs.jsxs)(Vs.Fragment, {
        children: [(0, Vs.jsx)(sl, {
          text: ss("controller:settingsAccessibility")
        }), (0, Vs.jsx)(RK.c, {
          label: ss("controller:settingsSwapConfirmBack"),
          checked: (0, Us.C)(Qs.swapConfirmBack, fs),
          onClick: ss => {
            (0, as.h)({
              swapConfirmBack: ss === (0, Us.C)(null, fs) ? null : ss
            }), Hl.g.showMessage({
              translationKey: "controller:settingsSwapToast"
            })
          },
          circleInfoText: ss("controller:settingsSwapConfirmBackInfo")
        }), (0, Vs.jsx)(Ql, {
          label: ss("controller:settingsButtonRepeat"),
          hint: ss("controller:settingsButtonRepeatHint"),
          options: SK.m,
          value: Qs.buttonRepeat,
          onChange: ss => {
            (0, as.h)({
              buttonRepeat: ss
            })
          }
        }), (0, Vs.jsx)(Ql, {
          label: ss("controller:settingsTapHoldTime"),
          hint: ss("controller:settingsTapHoldTimeHint"),
          options: SK.pb,
          value: Qs.tapHoldTime,
          onChange: ss => {
            (0, as.h)({
              tapHoldTime: ss
            })
          }
        }), (0, Vs.jsx)(Ql, {
          label: ss("controller:settingsEmoteButton"),
          hint: ss("wheel" === Qs.emoteButton ? "controller:settingsEmoteButtonWheelHint" : "controller:settingsEmoteButtonTapHoldHint"),
          options: SK.A,
          value: Qs.emoteButton,
          onChange: ss => {
            (0, as.h)({
              emoteButton: ss
            })
          }
        }), (0, Vs.jsx)(Ql, {
          label: ss("controller:settingsAttackMode"),
          hint: ss("toggle" === Qs.attackMode ? "controller:settingsAttackToggleHint" : "controller:settingsAttackHoldHint"),
          options: SK.l,
          value: Qs.attackMode,
          onChange: ss => {
            (0, as.h)({
              attackMode: ss
            })
          }
        }), (0, Vs.jsx)(RK.c, {
          label: ss("controller:settingsLargePointer"),
          checked: Qs.largePointer,
          onClick: ss => {
            (0, as.h)({
              largePointer: ss
            })
          },
          circleInfoText: ss("controller:settingsLargePointerInfo")
        })]
      })
    };
    var Bl = fs(10251);
    const Ol = new class {
        constructor(ss) {
          this.router = ss, this.current = null
        }
        claim(ss, Qs) {
          const fs = this.current;
          fs && (this.current = null, fs.release(), fs.onTakenOver());
          const Ts = this.router.register({
              ...ss,
              name: "capture"
            }),
            ws = {
              release: Ts,
              onTakenOver: Qs
            };
          return this.current = ws, () => {
            this.current === ws && (this.current = null), Ts()
          }
        }
      }(Hs.b),
      Al = ss => {
        (0, qs.useEffect)((() => {
          if (!ss) return;
          const Qs = ss();
          let fs = !1;
          const Ts = () => {
              fs || (fs = !0, Qs.onEnd())
            },
            ws = Ol.claim({
              isActive: () => !fs,
              onFrame: ss => {
                Qs.onFrame(ss, Ts)
              }
            }, Ts),
            Ds = void 0 === Qs.timeoutMs ? void 0 : window.setTimeout(Ts, Qs.timeoutMs),
            Ks = ss => {
              "Escape" === ss.key && (ss.preventDefault(), ss.stopPropagation(), Ts())
            };
          return window.addEventListener("keydown", Ks, !0), () => {
            fs = !0, ws(), window.clearTimeout(Ds), window.removeEventListener("keydown", Ks, !0)
          }
        }), [ss])
      },
      Ml = ss => {
        let {
          row: Qs,
          capturing: fs,
          onCapture: Ts,
          holdFillRef: Ds,
          onRebind: Ks,
          swapped: ls
        } = ss;
        const {
          t: Fs
        } = (0, ws.D)();
        if ("fixed" === Qs.kind) return (0, Vs.jsx)("div", {
          className: "ControlRow PadControlRow PadControlRowFixed",
          children: (0, Vs.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, Vs.jsx)("div", {
              className: "ControlName",
              children: Fs(Qs.labelKey)
            }), (0, Vs.jsx)("div", {
              className: "ControlBindingsContainer",
              children: (0, Vs.jsx)("div", {
                className: "ControlBindingsList",
                children: (0, Vs.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  children: (0, Vs.jsx)(Zw, {
                    glyph: "move" === Qs.stick ? (0, Us.r)() : (0, Us.q)()
                  })
                })
              })
            })]
          })
        });
        const {
          action: vs
        } = Qs, Hs = (0, Us.j)(vs), as = (0, Us.l)(vs), Bs = Hs !== as && (0, Us.d)(vs, as);
        return (0, Vs.jsxs)("div", {
          className: is()("ControlRow PadControlRow", {
            Capturing: fs
          }),
          children: [(0, Vs.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, Vs.jsx)("div", {
              className: "ControlName",
              children: Fs(SK.f[vs])
            }), (0, Vs.jsxs)("div", {
              className: "ControlBindingsContainer",
              children: [!fs && (0, Vs.jsxs)("div", {
                className: "ControlBindingsList",
                children: [(0, Vs.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    Ts(vs)
                  },
                  children: (0, Vs.jsx)(Zw, {
                    glyph: Hs
                  })
                }), Bs && (0, Vs.jsx)("div", {
                  className: "ControlBinding PadBindingReset",
                  title: Fs("controller:settingsReset"),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    Ks(vs, as)
                  },
                  children: (0, Vs.jsx)(uK.e, {
                    name: "arrows-rotate"
                  })
                })]
              }), fs && (0, Vs.jsxs)("div", {
                className: "ControlBindingAddInput",
                children: [(0, Vs.jsxs)("div", {
                  className: "PadCaptureBox",
                  children: [(0, Vs.jsx)("span", {
                    children: Fs("controller:settingsCapturePrompt")
                  }), (0, Vs.jsx)("div", {
                    ref: Ds,
                    className: "PadCaptureHoldFill"
                  })]
                }), (0, Vs.jsx)("div", {
                  className: "ControlBindingAddCancel",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    Ts(null)
                  },
                  children: "\xd7"
                })]
              }), fs && (0, Vs.jsx)("div", {
                className: "PadCaptureHint",
                children: (0, Vs.jsx)(PK.d, {
                  text: Fs((0, Us.d)(vs, (0, Us.j)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
                    button: PK.h
                  }),
                  glyph: (0, Us.j)("menuBack")
                })
              })]
            })]
          }), ls.map((ss => (0, Vs.jsx)("div", {
            className: "ControlRowWarning PadSwapNotice",
            children: (0, Vs.jsx)(PK.d, {
              text: Fs("controller:settingsSwapNotice", {
                action: Fs(SK.f[ss]),
                button: PK.h
              }),
              glyph: (0, Us.j)(ss)
            })
          }, ss))), fs && (0, Vs.jsx)("div", {
            className: "PadCaptureTimer",
            style: {
              animationDuration: `${SK.s}ms`
            }
          })]
        })
      },
      yl = [],
      el = ss => {
        let {
          layoutSetting: Qs
        } = ss;
        const {
          t: fs
        } = (0, ws.D)(), Ts = (0, as.i)();
        (0, Bs.x)();
        const Ds = (0, qs.useRef)(null),
          [Ks, ls] = (0, qs.useState)(null),
          Fs = (0, qs.useCallback)(((ss, Qs) => {
            const fs = (0, as.e)().bindings;
            (0, Us.z)(ss, Qs);
            const Ts = (0, Us.s)(fs, ss);
            ls(Ts.length > 0 ? {
              action: ss,
              swapped: Ts
            } : null)
          }), []),
          [vs, As] = ((ss, Qs) => {
            const [fs, Ts] = (0, qs.useState)(null), ws = (0, qs.useMemo)((() => fs ? () => {
              const ws = (0, Us.j)("menuBack"),
                Ds = new SK.d(ws, (0, Us.j)("menuConfirm"), (ss => (0, Us.d)(fs, ss)));
              return {
                onFrame: (Ts, Ks) => {
                  var ls;
                  const Fs = Ts.frame.timestampMs,
                    vs = Ds.update({
                      ...Ts,
                      isDown: ss => (0, Os.K)(Ts.frame.values, ss)
                    }, Fs);
                  null === (ls = ss.current) || void 0 === ls || ls.style.setProperty("width", 100 * Ds.getBindHoldProgress(Fs) + "%"), vs && ("bind" === vs.kind ? (Hs.b.consumeButton(vs.button), Qs(fs, vs.button)) : Hs.b.consumeButton(ws), Ks())
                },
                onEnd: () => {
                  Ts(null)
                },
                timeoutMs: SK.s
              }
            } : null), [fs, ss, Qs]);
            return Al(ws), [fs, Ts]
          })(Ds, Fs),
          Ms = ss => {
            ss && ls(null), As(ss)
          };
        (0, qs.useEffect)((() => {
          if (!Ks) return;
          const ss = window.setTimeout((() => {
            ls(null)
          }), SK.mb);
          return () => {
            window.clearTimeout(ss)
          }
        }), [Ks]);
        const ys = !Ts.swapSticks && 0 === Object.keys(Ts.bindings).length;
        return (0, Vs.jsxs)("div", {
          className: "ControlsContainer PadControlsContainer",
          children: [(0, Vs.jsx)("div", {
            className: "SliderText",
            children: fs("controller:settingsRemap")
          }), (0, Vs.jsx)("div", {
            className: "ControllerSettingsHint",
            children: fs("controller:settingsRemapHint")
          }), (0, Vs.jsx)(pK.J, {
            className: "ResetBindingsButton PadResetAllButton",
            disabled: ys,
            onClick: () => {
              Ms(null), ls(null), (0, Us.B)()
            },
            children: fs("controller:settingsResetAll")
          }), Qs, SK.gb.map(((ss, Qs) => (0, Vs.jsx)(Bl.c, {
            title: fs(ss.titleKey),
            defaultOpen: 0 === Qs,
            children: ss.rows.map((ss => (0, Vs.jsx)(Ml, {
              row: ss,
              capturing: "action" === ss.kind && ss.action === vs,
              onCapture: Ms,
              holdFillRef: Ds,
              onRebind: Fs,
              swapped: "action" === ss.kind && (null === Ks || void 0 === Ks ? void 0 : Ks.action) === ss.action ? Ks.swapped : yl
            }, "action" === ss.kind ? ss.action : ss.labelKey)))
          }, ss.titleKey)))]
        })
      },
      nl = ss => {
        let {
          deadzone: Qs,
          dotRef: fs,
          labelKey: Ts
        } = ss;
        const {
          t: Ds
        } = (0, ws.D)();
        return (0, Vs.jsxs)("div", {
          className: "ControllerTesterStick",
          children: [(0, Vs.jsxs)("div", {
            className: "ControllerTesterStickCircle",
            children: [(0, Vs.jsx)("div", {
              className: "ControllerTesterDeadzone",
              style: {
                width: 100 * Qs + "%",
                height: 100 * Qs + "%"
              }
            }), (0, Vs.jsx)("div", {
              ref: fs,
              className: "ControllerTesterDot"
            })]
          }), (0, Vs.jsx)("div", {
            className: "ControllerTesterStickLabel",
            children: Ds(Ts)
          })]
        })
      },
      Nl = (ss, Qs, fs, Ts) => {
        var ws;
        ss && (ss.style.left = 50 + 50 * Math.max(-1, Math.min(1, Qs.x)) + "%", ss.style.top = 50 + 50 * Math.max(-1, Math.min(1, Qs.y)) + "%", null === (ws = ss.parentElement) || void 0 === ws || ws.classList.toggle("Active", Ts || Math.hypot(Qs.x, Qs.y) > fs))
      },
      cl = ss => {
        const Qs = {
            deadzone: ss.moveDeadzone,
            labelKey: "controller:settingsActionMove"
          },
          fs = {
            deadzone: ss.lookDeadzone,
            labelKey: "controller:settingsActionLook"
          };
        return ss.swapSticks ? {
          left: fs,
          right: Qs
        } : {
          left: Qs,
          right: fs
        }
      },
      Gl = () => {
        const {
          t: ss
        } = (0, ws.D)(), Qs = (() => {
          const [ss, Qs] = (0, qs.useState)((() => Ks.e.getActivePad()));
          return (0, Nw.f)(Ks.c, (() => {
            Qs(Ks.e.getActivePad())
          })), ss
        })(), fs = cl((0, as.i)()), Ts = (0, qs.useRef)(null), Ds = (0, qs.useRef)(null), ls = (0, qs.useRef)([]), Fs = (0, qs.useRef)(null), vs = (0, qs.useRef)(null), [Bs, As] = (ss => {
          const [Qs, fs] = (0, qs.useState)(!1), Ts = (0, qs.useMemo)((() => Qs ? () => {
            const Qs = (0, Us.j)("menuBack"),
              Ts = new SK.e;
            return {
              onFrame: (fs, ws) => {
                var Ds;
                const Ks = Ts.update({
                  pressed: fs.wasPressed(Qs),
                  Vl: fs.isHeld(Qs)
                }, fs.frame.timestampMs);
                null === (Ds = ss.current) || void 0 === Ds || Ds.style.setProperty("width", 100 * Ks + "%"), Ks >= 1 && (Hs.b.consumeButton(Qs), ws())
              },
              onEnd: () => {
                fs(!1)
              }
            }
          } : null), [Qs, ss]);
          return Al(Ts), [Qs, fs]
        })(Ds);
        (0, qs.useEffect)((() => {
          const ss = ss => {
            for (const fs of Os.bb) {
              const Qs = (0, Os.l)(fs),
                Ts = ls.current[Qs];
              if (!Ts) continue;
              const ws = ss.values[Qs];
              Ts.classList.toggle("Pressed", ws >= Os.y), (0, Os.N)(Qs) && Ts.style.setProperty("--trigger-fill", `${Math.round(100*ws)}%`)
            }
            const Qs = cl((0, as.e)());
            Nl(Fs.current, ss.leftStick, Qs.left.deadzone, ss.values[(0, Os.l)("LS")] >= Os.y), Nl(vs.current, ss.rightStick, Qs.right.deadzone, ss.values[(0, Os.l)("RS")] >= Os.y)
          };
          return Qs || ss((0, Os.w)()), Ks.e.onFrame(ss)
        }), [Qs]), (0, qs.useEffect)((() => {
          Qs || As(!1)
        }), [Qs, As]), (0, qs.useEffect)((() => {
          var ss;
          Bs && (null === (ss = Ts.current) || void 0 === ss || ss.scrollIntoView({
            block: "nearest"
          }))
        }), [Bs]);
        const Ms = SK.cb.find((ss => ss.value === (null === Qs || void 0 === Qs ? void 0 : Qs.family)));
        return (0, Vs.jsxs)("div", {
          ref: Ts,
          className: is()("SettingBox ControllerTester", {
            Testing: Bs
          }),
          children: [(0, Vs.jsxs)("div", {
            className: "ControllerTesterHeader",
            children: [(0, Vs.jsxs)("div", {
              className: "ControllerTesterInfo",
              children: [Qs && (0, Vs.jsx)("div", {
                children: ss("controller:settingsTesterFamily", {
                  family: Ms ? ss(Ms.labelKey) : Qs.family
                })
              }), Qs && (0, Vs.jsx)("div", {
                className: "ControllerTesterPadId",
                children: Qs.id
              }), !Qs && (0, Vs.jsx)("div", {
                children: ss("controller:settingsTesterNoPad")
              })]
            }), (Qs || Bs) && (0, Vs.jsx)(pK.h, {
              className: "ControllerTesterToggle",
              onClick: () => {
                As(!Bs)
              },
              children: ss(Bs ? "controller:settingsTesterStop" : "controller:settingsTesterStart")
            })]
          }), Qs && !Bs && (0, Vs.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ss("controller:settingsTesterHint")
          }), Bs && (0, Vs.jsxs)("div", {
            className: "ControllerTesterBanner",
            children: [(0, Vs.jsx)(PK.d, {
              text: ss("controller:settingsTesterTesting", {
                button: PK.h
              }),
              glyph: (0, Us.j)("menuBack")
            }), (0, Vs.jsx)("div", {
              ref: Ds,
              className: "ControllerTesterExitFill"
            })]
          }), (0, Vs.jsxs)("div", {
            className: "ControllerTesterBody",
            children: [(0, Vs.jsx)(nl, {
              deadzone: fs.left.deadzone,
              dotRef: Fs,
              labelKey: fs.left.labelKey
            }), (0, Vs.jsx)("div", {
              className: "ControllerTesterButtons",
              children: Os.bb.map((ss => {
                const fs = (0, Os.l)(ss);
                return (0, Vs.jsx)("div", {
                  ref: ss => {
                    ls.current[fs] = ss
                  },
                  className: (0, Os.N)(fs) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
                  children: (0, Vs.jsx)(Zw, {
                    glyph: ss,
                    family: null === Qs || void 0 === Qs ? void 0 : Qs.family
                  })
                }, ss)
              }))
            }), (0, Vs.jsx)(nl, {
              deadzone: fs.right.deadzone,
              dotRef: vs,
              labelKey: fs.right.labelKey
            })]
          })]
        })
      },
      jl = (0, qs.memo)((function() {
        const {
          t: ss
        } = (0, ws.D)(), Qs = (0, as.i)(), [fs, Ts] = (0, qs.useState)(!1);
        return (0, qs.useEffect)((() => {
          if (!fs) return;
          const ss = window.setTimeout((() => {
            Ts(!1)
          }), SK.mb);
          return () => {
            window.clearTimeout(ss)
          }
        }), [fs]), (0, Vs.jsxs)("div", {
          className: "SettingsMenuRightInner ControllerCategory",
          children: [(0, Vs.jsx)(sl, {
            text: ss("controller:settingsLook")
          }), (0, Vs.jsx)(fl, {
            settingKey: "lookSensitivityX",
            label: ss("controller:settingsLookSensitivityX"),
            range: SK.hb,
            format: SK.H
          }), (0, Vs.jsx)(fl, {
            settingKey: "lookSensitivityY",
            label: ss("controller:settingsLookSensitivityY"),
            range: SK.hb,
            format: SK.H
          }), (0, Vs.jsx)(fl, {
            settingKey: "aimLookSensitivity",
            label: ss("controller:settingsAimLookSensitivity"),
            range: SK.j,
            format: SK.H
          }), (0, Vs.jsx)(Ql, {
            label: ss("controller:settingsLookCurve"),
            hint: ss("controller:settingsLookCurveHint"),
            options: SK.X,
            value: Qs.lookCurve,
            onChange: ss => {
              (0, as.h)({
                lookCurve: ss
              })
            }
          }), (0, Vs.jsx)(RK.c, {
            label: ss("controller:settingsInvertLookX"),
            checked: Qs.invertLookX,
            onClick: ss => {
              (0, as.h)({
                invertLookX: ss
              })
            }
          }), (0, Vs.jsx)(RK.c, {
            label: ss("controller:settingsInvertLookY"),
            checked: Qs.invertLookY,
            onClick: ss => {
              (0, as.h)({
                invertLookY: ss
              })
            }
          }), (0, Vs.jsx)(fl, {
            settingKey: "lookDeadzone",
            label: ss("controller:settingsLookDeadzone"),
            range: SK.z,
            format: SK.C
          }), (0, Vs.jsx)(Ul, {}), (0, Vs.jsx)(sl, {
            text: ss("controller:settingsMovement")
          }), (0, Vs.jsx)(fl, {
            settingKey: "moveDeadzone",
            label: ss("controller:settingsMoveDeadzone"),
            range: SK.z,
            format: SK.C
          }), (0, Vs.jsx)(RK.c, {
            label: ss("controller:settingsAutoSprint"),
            checked: Qs.autoSprint,
            onClick: ss => {
              (0, as.h)({
                autoSprint: ss
              })
            },
            circleInfoText: ss("controller:settingsAutoSprintInfo")
          }), (0, Vs.jsx)(Ql, {
            label: ss("controller:settingsSneak"),
            options: SK.kb,
            value: Qs.sneakMode,
            onChange: ss => {
              (0, as.h)({
                sneakMode: ss
              })
            }
          }), (0, Vs.jsx)(sl, {
            text: ss("controller:settingsButtons")
          }), (0, Vs.jsx)(Ql, {
            label: ss("controller:settingsPromptFamily"),
            options: SK.cb,
            value: Qs.promptFamily,
            onChange: ss => {
              (0, as.h)({
                promptFamily: ss
              })
            }
          }), (0, Vs.jsx)(RK.c, {
            label: ss("controller:settingsHideButtonHints"),
            checked: Qs.hideButtonHints,
            onClick: ss => {
              (0, as.h)({
                hideButtonHints: ss
              })
            }
          }), (0, Vs.jsx)(RK.c, {
            label: ss("controller:settingsVibration"),
            checked: Qs.vibration,
            onClick: ss => {
              (0, as.h)({
                vibration: ss
              }), ss && vw("preview")
            }
          }), (0, Vs.jsx)(fl, {
            settingKey: "cursorSpeed",
            label: ss("controller:settingsCursorSpeed"),
            range: SK.y,
            format: SK.H
          }), (0, Vs.jsx)(RK.c, {
            label: ss("controller:settingsCursorMagnetism"),
            checked: Qs.cursorMagnetism,
            onClick: ss => {
              (0, as.h)({
                cursorMagnetism: ss
              })
            }
          }), (0, Vs.jsx)(RK.c, {
            label: ss("controller:settingsMenuBackToCategories"),
            checked: Qs.menuBackToCategories,
            onClick: ss => {
              (0, as.h)({
                menuBackToCategories: ss
              })
            }
          }), (0, Vs.jsx)(el, {
            layoutSetting: (0, Vs.jsxs)(Vs.Fragment, {
              children: [Us.h.map((fs => (0, Vs.jsx)(RK.c, {
                label: ss(SK.P[fs]),
                checked: (0, Us.y)(fs, Qs),
                onClick: ss => {
                  Ts(!(0, Us.F)(fs, ss))
                }
              }, fs))), fs && (0, Vs.jsx)("div", {
                className: "PadLayoutRefusedNotice",
                role: "status",
                children: ss("controller:settingsLayoutRefusedToast")
              })]
            })
          }), (0, Vs.jsx)(al, {}), (0, Vs.jsx)(sl, {
            text: ss("controller:settingsAlternatives")
          }), (0, Vs.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ss("controller:settingsAlternativesHint")
          }), (0, Vs.jsx)(Ql, {
            label: ss("controller:settingsMenuNavigation"),
            hint: ss("controller:settingsMenuNavigationHint"),
            options: SK.$,
            value: Qs.menuNavigation,
            onChange: ss => {
              (0, as.h)({
                menuNavigation: ss
              })
            }
          }), (0, Vs.jsx)(Ql, {
            label: ss("controller:settingsInventoryNavigation"),
            hint: ss("controller:settingsInventoryNavigationHint"),
            options: SK.O,
            value: Qs.inventoryNavigation,
            onChange: ss => {
              (0, as.h)({
                inventoryNavigation: ss
              })
            }
          }), (0, Vs.jsx)(Ql, {
            label: ss("controller:settingsQuickChat"),
            hint: ss("controller:settingsQuickChatHint"),
            options: SK.db,
            value: Qs.quickChat,
            onChange: ss => {
              (0, as.h)({
                quickChat: ss
              })
            }
          }), (0, Vs.jsx)(Ql, {
            label: ss("controller:settingsLeaderboardButton"),
            hint: ss("controller:settingsLeaderboardButtonHint"),
            options: SK.T,
            value: Qs.leaderboardButton,
            onChange: ss => {
              (0, as.h)({
                leaderboardButton: ss
              })
            }
          }), (0, Vs.jsx)(sl, {
            text: ss("controller:settingsTester")
          }), (0, Vs.jsx)(Gl, {})]
        })
      }));
    (0, ws.c)(Ts);
    for (const Ll of (0, Ds.s)()) Ll.connected ? Ks.e.handleConnectionEvent(Ll) : Ks.e.handleDisconnectionEvent(Ll);
    const Cl = () => null !== Ks.e.getActivePad(),
      kl = () => Kf.getState(),
      hl = () => Kf.isSteppingSlots(),
      Zl = (ss, Qs) => {
        const fs = Tw.getFocused();
        Tw.isActive() && fs && ss.contains(fs) && Tw.setFocus(Qs, {
          scroll: !1
        })
      }
  },
  9502: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Fs,
      g: () => vs
    });
    var Ts = fs(1578),
      ws = fs(1570);
    const Ds = {
        "054c": "playstation",
        "057e": "nintendo"
      },
      Ks = "28de",
      ls = new Set(["1205"]),
      Fs = (ss, Qs) => {
        const fs = (0, Ts.e)(ss);
        if ((null === fs || void 0 === fs ? void 0 : fs.vendor) === Ks) return ls.has(fs.product) ? "steamdeck" : "xbox";
        if (fs && Ds[fs.vendor]) return Ds[fs.vendor];
        if ((0, ws.d)(ss)) return "nintendo";
        const Fs = `${ss} ${null!==Qs&&void 0!==Qs?Qs:""}`.toLowerCase();
        return /dualsense|dualshock|playstation|sony/.test(Fs) ? "playstation" : /nintendo|switch|joy-con|pro controller/.test(Fs) ? "nintendo" : /steam deck/.test(Fs) ? "steamdeck" : "xbox"
      },
      vs = ss => {
        var Qs;
        return (null === (Qs = (0, Ts.e)(ss)) || void 0 === Qs ? void 0 : Qs.vendor) === Ks
      }
  },
  9535: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => vs,
      c: () => ls
    });
    var Ts = fs(9495);
    const ws = ["capture", "keyboard", "wheel", "inventory", "cursor", "focus", "gameplay"],
      Ds = new Set(["capture", "gameplay"]),
      Ks = ["Up", "Down", "Left", "Right"],
      ls = ss => Ks.includes(ss),
      Fs = .25;
    const vs = new class {
      constructor() {
        this.consumers = new Map, this.activeName = null, this.Vl = new Array(Ts.ab).fill(!1), this.previousHeld = new Array(Ts.ab).fill(!1), this.consumedButtons = new Array(Ts.ab).fill(!1), this.suppressedReleases = new Array(Ts.ab).fill(!1), this.wakeOwned = new Array(Ts.ab).fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.peek = null, this.lastFrame = (0, Ts.w)()
      }
      register(ss) {
        return this.consumers.has(ss.name) && console.warn(`Controller consumer "${ss.name}" registered twice; the newer one replaces it.`), this.consumers.set(ss.name, ss), () => {
          var Qs;
          this.consumers.get(ss.name) === ss && (this.activeName === ss.name ? (this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()) : (null === (Qs = this.peek) || void 0 === Qs ? void 0 : Qs.over) === ss.name && (this.peek = null), this.consumers.delete(ss.name))
        }
      }
      getActiveConsumerName() {
        return this.activeName
      }
      isButtonHeld(ss) {
        return this.Vl[(0, Ts.l)(ss)]
      }
      getLastFrame() {
        return this.lastFrame
      }
      clear() {
        this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()
      }
      reset() {
        this.deactivateCurrent(), this.activeName = null, this.Vl = new Array(Ts.ab).fill(!1), this.previousHeld = new Array(Ts.ab).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.lastFrame = (0, Ts.w)()
      }
      dispatch(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.lastFrame = ss, this.previousHeld = this.Vl, this.Vl = (0, Ts.r)(ss.values, this.previousHeld);
        for (let Ds = 0; Ds < Ts.ab; Ds++) this.suppressedReleases[Ds] = !this.Vl[Ds] && this.consumedButtons[Ds], this.Vl[Ds] || (this.consumedButtons[Ds] = !1), this.wakeOwned[Ds] && (this.Vl[Ds] ? (this.consumedButtons[Ds] = !0, this.wakeOwned[Ds] = !1) : ss.values[Ds] < Ts.Y && (this.wakeOwned[Ds] = !1));
        Math.hypot(ss.leftStick.x, ss.leftStick.y) < Fs && (this.leftStickConsumed = !1), Math.hypot(ss.rightStick.x, ss.rightStick.y) < Fs && (this.rightStickConsumed = !1);
        const ws = this.pickActive();
        if ((null === ws || void 0 === ws ? void 0 : ws.name) !== this.activeName) {
          var Ks, ls, vs, Us, Hs, as;
          const ss = this.activeName,
            Qs = {
              left: !this.leftStickConsumed,
              right: !this.rightStickConsumed
            },
            fs = null !== (Ks = null === ws || void 0 === ws || null === (ls = ws.peek) || void 0 === ls ? void 0 : ls.call(ws)) && void 0 !== Ks ? Ks : null,
            Ds = null === ss && !!fs && !(null === (vs = this.consumers.get(fs.over)) || void 0 === vs || !vs.onPeekFrame),
            Fs = fs && (fs.over === ss || Ds) ? fs : null,
            Bs = null !== this.peek && this.peek.over === (null === ws || void 0 === ws ? void 0 : ws.name) ? this.peek : null;
          this.deactivateCurrent(null !== Fs, null !== Bs), this.activeName = null !== (Us = null === ws || void 0 === ws ? void 0 : ws.name) && void 0 !== Us ? Us : null, null === ss || this.handOffPending || this.consumeAllHeld();
          const Os = null === (Hs = null !== Fs && void 0 !== Fs ? Fs : Bs) || void 0 === Hs ? void 0 : Hs.stick;
          "left" === Os && Qs.left ? this.leftStickConsumed = !1 : "right" === Os && Qs.right && (this.rightStickConsumed = !1), this.peek = Fs, ws || null === ss ? ws && (null === (as = this.idleResume) || void 0 === as ? void 0 : as.name) === ws.name && (this.idleResume.left && (this.leftStickConsumed = !1), this.idleResume.right && (this.rightStickConsumed = !1)) : this.idleResume = {
            name: ss,
            left: Qs.left && this.leftStickConsumed,
            right: Qs.right && this.rightStickConsumed
          }, ws && (this.idleResume = null);
          for (let ws = 0; ws < Ts.ab; ws++) this.previousHeld[ws] && !this.Vl[ws] && (this.suppressedReleases[ws] = !0)
        }
        var Bs, Os;
        (this.handOffPending = !1, ws) && (fs && !Ds.has(ws.name) && this.consumeWakePress(ws), ws.onFrame(this.buildInput(ss, Qs, fs)), this.peek && (null === (Bs = this.consumers.get(this.peek.over)) || void 0 === Bs || null === (Os = Bs.onPeekFrame) || void 0 === Os || Os.call(Bs, this.buildInput(ss, Qs, !1, this.peek.stick))))
      }
      consumeWakePress(ss) {
        for (let ws = 0; ws < Ts.ab; ws++) {
          var Qs, fs;
          const Ds = Ts.bb[ws];
          (null !== (Qs = null === (fs = ss.wakePressActs) || void 0 === fs ? void 0 : fs.call(ss, Ds)) && void 0 !== Qs ? Qs : Ks.includes(Ds)) || (this.Vl[ws] ? this.consumedButtons[ws] = !0 : this.lastFrame.values[ws] >= Ts.U && (this.wakeOwned[ws] = !0))
        }
      }
      pickActive() {
        for (const ss of ws) {
          const Qs = this.consumers.get(ss);
          if (Qs && Qs.isActive()) return Qs
        }
        return null
      }
      deactivateCurrent() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var fs, Ts, ws, Ds;
        this.activeName && (null === (fs = this.consumers.get(this.activeName)) || void 0 === fs || null === (Ts = fs.onDeactivate) || void 0 === Ts || Ts.call(fs, ss));
        this.peek && !Qs && (null === (ws = this.consumers.get(this.peek.over)) || void 0 === ws || null === (Ds = ws.onDeactivate) || void 0 === Ds || Ds.call(ws, !1));
        this.peek = null
      }
      consumeAllHeld() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.idleResume = null;
        for (let ws = 0; ws < Ts.ab; ws++) this.Vl[ws] && (this.consumedButtons[ws] = !0);
        const {
          leftStick: Qs,
          rightStick: fs
        } = this.lastFrame;
        this.leftStickConsumed = "left" !== ss && (this.leftStickConsumed || Math.hypot(Qs.x, Qs.y) >= Fs), this.rightStickConsumed = "right" !== ss && (this.rightStickConsumed || Math.hypot(fs.x, fs.y) >= Fs)
      }
      handOffHeldInput() {
        this.handOffPending = !0
      }
      consumeButton(ss) {
        const Qs = (0, Ts.l)(ss);
        this.Vl[Qs] && (this.consumedButtons[Qs] = !0)
      }
      buildInput(ss, Qs, fs, ws) {
        const Ds = this.Vl,
          Ks = this.previousHeld,
          ls = ws ? new Array(Ts.ab).fill(!0) : [...this.consumedButtons],
          Fs = ws ? ls : [...this.suppressedReleases],
          vs = !this.leftStickConsumed && (!ws || "left" === ws),
          Us = !this.rightStickConsumed && (!ws || "right" === ws);
        return {
          frame: ss,
          dtMs: Qs,
          isHeld: ss => {
            const Qs = (0, Ts.l)(ss);
            return Ds[Qs] && !ls[Qs]
          },
          wasPressed: ss => {
            const Qs = (0, Ts.l)(ss);
            return Ds[Qs] && !Ks[Qs] && !ls[Qs]
          },
          wasReleased: ss => {
            const Qs = (0, Ts.l)(ss);
            return !Ds[Qs] && Ks[Qs] && !Fs[Qs]
          },
          value: Qs => {
            const fs = (0, Ts.l)(Qs);
            return ls[fs] ? 0 : ss.values[fs]
          },
          leftStick: vs ? ss.leftStick : {
            x: 0,
            y: 0
          },
          rightStick: Us ? ss.rightStick : {
            x: 0,
            y: 0
          },
          wokeDevice: fs
        }
      }
    }
  },
  9520: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Hs.e,
      d: () => Hs.i,
      e: () => Ls,
      f: () => ds,
      h: () => ts,
      i: () => rs
    });
    var Ts = fs(53),
      ws = fs(28),
      Ds = fs(1600),
      Ks = fs(34),
      ls = fs(9523),
      Fs = fs(9495),
      vs = fs(9515),
      Us = fs(9487),
      Hs = fs(2235),
      as = fs(9525);
    const Bs = {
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
      Os = "controllerSettings",
      As = ["bindings", "promptFamily", "hideButtonHints", "swapSticks", "swapConfirmBack", "leaderboardButton"],
      Ms = ["auto", ...ls.c],
      ys = (ss, Qs) => "string" === typeof Qs && ss.includes(Qs),
      es = ss => Qs => "number" === typeof Qs && Number.isFinite(Qs) ? (0, as.u)(Qs, ss) : void 0,
      ns = ss => "boolean" === typeof ss ? ss : void 0,
      Ns = ss => Qs => ys(ss, Qs) ? Qs : void 0,
      cs = {
        lookSensitivityX: es(as.hb),
        lookSensitivityY: es(as.hb),
        aimLookSensitivity: es(as.j),
        invertLookX: ns,
        invertLookY: ns,
        lookCurve: Ns(Fs.Q),
        lookDeadzone: es(as.z),
        moveDeadzone: es(as.z),
        swapSticks: ns,
        autoSprint: ns,
        sneakMode: Ns(["toggle", "hold"]),
        tapHoldTime: Ns(["short", "medium", "long"]),
        attackMode: Ns(["hold", "toggle"]),
        promptFamily: Ns(Ms),
        hideButtonHints: ns,
        vibration: ns,
        cursorSpeed: es(as.y),
        cursorMagnetism: ns,
        buttonRepeat: Ns(Fs.n),
        largePointer: ns,
        menuBackToCategories: ns,
        swapConfirmBack: ns,
        menuNavigation: Ns(["hybrid", "focus", "cursor"]),
        inventoryNavigation: Ns(["hybrid", "slot", "cursor"]),
        quickChat: Ns(["wheel", "off"]),
        leaderboardButton: Ns(["shop", "leaderboard"]),
        gyroAiming: ns,
        gyroSensitivity: es(as.L),
        gyroActivation: Ns(["always", "aiming", "button"]),
        gyroButton: Ns(Fs.bb),
        emoteButton: Ns(["tapHold", "wheel"])
      },
      Gs = [{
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
      Cs = ss => {
        const Qs = {};
        if ("object" !== typeof ss || null === ss) return Qs;
        for (const [fs, Ts] of Object.entries(ss)) Object.prototype.hasOwnProperty.call(vs.g, fs) && ys(Fs.bb, Ts) && (Qs[fs] = Ts);
        return Qs
      },
      ks = ss => {
        const Qs = {};
        for (const fs of Object.keys(Bs))("bindings" === fs ? Object.keys(ss.bindings).length > 0 : ss[fs] !== Bs[fs]) && (Qs[fs] = ss[fs]);
        0 !== Object.keys(Qs).length ? Ks.k.setItem(Os, Qs) : Ks.k.removeItem(Os)
      };
    let hs = (() => {
        const ss = Ks.k.getItem(Os),
          Qs = (ss => {
            const Qs = "object" === typeof ss && null !== ss ? ss : {},
              fs = {
                ...Bs,
                bindings: Cs(Qs.bindings)
              };
            for (const ws of Object.keys(cs)) {
              const ss = cs[ws](Qs[ws]);
              void 0 !== ss && (fs[ws] = ss)
            }
            const Ts = Object.keys(Qs).filter((ss => !!Object.prototype.hasOwnProperty.call(Bs, ss) && ("bindings" === ss ? "object" !== typeof Qs.bindings || null === Qs.bindings || Object.keys(Qs.bindings).length !== Object.keys(fs.bindings).length : fs[ss] !== Qs[ss])));
            return Ts.length > 0 && console.warn(`Stored controller settings had invalid values, replaced with defaults: ${Ts.join(", ")}`), fs
          })(ss);
        return null !== ss && void 0 !== ss && ks(Qs), Qs
      })(),
      Zs = {
        ...hs,
        ...(() => {
          if ("undefined" === typeof window) return {};
          const ss = {},
            Qs = new URLSearchParams(window.location.search);
          for (const {
              param: fs,
              key: Ts
            }
            of Gs) {
            const ws = cs[Ts](Qs.get(fs));
            void 0 !== ws && (ss[Ts] = ws)
          }
          return ss
        })()
      };
    const Ls = () => Zs,
      ds = () => {
        var ss, Qs;
        const fs = Ls().promptFamily;
        return "auto" !== fs ? fs : null !== (ss = null === (Qs = Us.e.getActivePad()) || void 0 === Qs ? void 0 : Qs.family) && void 0 !== ss ? ss : "xbox"
      },
      ts = ss => {
        const Qs = Zs;
        hs = {
          ...hs,
          ...ss
        }, ks(hs), Zs = {
          ...Zs,
          ...ss
        }, (ss => {
          ws.k.oU(Hs.i, Zs), As.some((Qs => ss[Qs] !== Zs[Qs])) && ws.k.oU(Hs.e, Zs)
        })(Qs)
      },
      rs = () => {
        const [ss, Qs] = (0, Ts.useState)(Zs);
        return (0, Ds.f)(Hs.i, Qs), ss
      }
  },
  10013: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => ws
    });
    const Ts = new Set(["Alt", "AltGraph", "Meta", "OS", "AudioVolumeUp", "AudioVolumeDown", "AudioVolumeMute", "MediaPlayPause", "MediaPlay", "MediaPause", "MediaStop", "MediaTrackNext", "MediaTrackPrevious", "BrowserBack", "BrowserForward", "BrowserHome", "GoBack", "LaunchApplication1", "LaunchApplication2", "LaunchMail", "PrintScreen", "Unidentified"]),
      ws = ss => Ts.has(ss)
  },
  9487: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => As.d,
      e: () => ns
    });
    var Ts = fs(9495),
      ws = fs(9502);
    const Ds = .1,
      Ks = .3;
    class ls {
      constructor() {
        this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
      }
      observe(ss, Qs) {
        const fs = null === this.lastMs ? 0 : Math.min(Math.max(0, Qs - this.lastMs), 100);
        this.lastMs = Qs;
        const Ts = Math.hypot(ss.x, ss.y);
        if (Ts >= Ks) return this.anchor = null, void(this.returning = !0);
        Ts >= Ds || (this.returning = !1);
        const ws = this.anchor;
        if (!ws || Math.hypot(ss.x - ws.x, ss.y - ws.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
          x: ss.x,
          y: ss.y
        }, this.steadyMs = 0, void(this.anchorLearned = !1);
        if (this.steadyMs += fs, this.steadyMs < 1e3) return;
        const ls = Math.max(Ts, Math.hypot(ws.x, ws.y));
        ls < Ds ? this.deadzone = 0 : this.returning && (this.deadzone = ls + .05, this.anchorLearned = !0)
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
    const Fs = (ss, Qs) => {
        var fs, Ts;
        return null !== (fs = ss && (null === (Ts = Object.getOwnPropertyDescriptor(ss, Qs)) || void 0 === Ts ? void 0 : Ts.get)) && void 0 !== fs ? fs : null
      },
      vs = ss => {
        const Qs = ss.vendorName;
        return "string" === typeof Qs ? Qs : void 0
      },
      Us = ((ss, Qs) => {
        const fs = Fs(ss, "index"),
          Ts = Fs(ss, "id"),
          ws = Fs(ss, "connected"),
          Ds = Fs(ss, "mapping"),
          Ks = Fs(ss, "buttons"),
          ls = Fs(ss, "axes"),
          Us = Fs(Qs, "pressed"),
          Hs = Fs(Qs, "value");
        return fs && Ts && ws && Ds && Ks && ls && Us && Hs ? ss => {
          const Qs = Ks.call(ss),
            Fs = ls.call(ss),
            as = {
              index: Number(fs.call(ss)),
              id: String(Ts.call(ss)),
              connected: !0 === ws.call(ss),
              mapping: String(Ds.call(ss)),
              buttons: [],
              axes: [],
              vendorName: vs(ss)
            };
          for (let fs = 0; fs < Qs.length; fs++) as.buttons.push({
            pressed: !0 === Us.call(Qs[fs]),
            value: Number(Hs.call(Qs[fs]))
          });
          for (let fs = 0; fs < Fs.length; fs++) as.axes.push(Number(Fs[fs]));
          return as
        } : null
      })("undefined" === typeof Gamepad ? null : Gamepad.prototype, "undefined" === typeof GamepadButton ? null : GamepadButton.prototype),
      Hs = "undefined" === typeof Navigator ? null : Navigator.prototype.getGamepads;
    var as = fs(1565),
      Bs = fs(1570);
    const Os = ss => ({
      pressed: ss,
      value: ss ? 1 : 0
    });
    var As = fs(2235);
    const Ms = Ks,
      ys = ss => {
        const Qs = new Array(Ts.ab).fill(0);
        for (let fs = 0; fs < Ts.ab && fs < ss.buttons.length; fs++) {
          const ws = ss.buttons[fs];
          Qs[fs] = ws.pressed && !(0, Ts.N)(fs) ? Math.max(ws.value, Ts.y) : ws.value
        }
        return Qs
      },
      es = (ss, Qs) => {
        var fs, Ts;
        return {
          x: null !== (fs = ss.axes[Qs]) && void 0 !== fs ? fs : 0,
          y: null !== (Ts = ss.axes[Qs + 1]) && void 0 !== Ts ? Ts : 0
        }
      };
    const ns = new class {
      constructor(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Us;
        this.readGamepads = ss, this.requireTrustedPads = Qs, this.nativeReader = fs, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, this.loggedReadError = !1, this.frameListeners = new Set, this.connectionListeners = new Set, this.anyPadConnected = !1, this.connectedListeners = new Set, this.handleConnectionEvent = ss => {
          ss.isTrusted && this.trustedIndices.add(ss.gamepad.index), this.wake()
        }, this.handleDisconnectionEvent = ss => {
          this.trustedIndices.delete(ss.gamepad.index)
        }, this.kH = ss => {
          if (this.rafId = 0, !this.running) return;
          const Qs = 0 === this.lastTimestampMs ? 16 : Math.min(100, ss - this.lastTimestampMs);
          this.lastTimestampMs = ss;
          try {
            this.poll(ss, Qs)
          } finally {
            this.anyPadConnected && (this.rafId = requestAnimationFrame(this.kH))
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
          Qs = ss ? this.readPad(ss) : null;
        return Qs && Qs.id === this.activeInfo.id ? ss : null
      }
      poll(ss, Qs) {
        var fs, ws;
        const Ds = this.readPads();
        let Ks = null,
          Fs = !1;
        const vs = [],
          Us = Math.max(Ds.length, this.slots.length);
        for (let ns = 0; ns < Us; ns++) {
          var Hs;
          const Qs = ns < Ds.length ? Ds[ns] : null,
            fs = Qs ? this.readPad(Qs) : null;
          if (!fs || !fs.connected || !this.isUsable(fs)) {
            this.slots[ns] = null;
            continue
          }
          let ws = this.slots[ns];
          ws && ws.id === fs.id || (ws = {
            id: fs.id,
            Vl: [],
            leftSettled: !1,
            rightSettled: !1,
            leftRest: new ls,
            rightRest: new ls
          }, this.slots[ns] = ws);
          const Us = es(fs, 0),
            as = es(fs, 2);
          !ws.leftSettled && Math.hypot(Us.x, Us.y) < Ms && (ws.leftSettled = !0), !ws.rightSettled && Math.hypot(as.x, as.y) < Ms && (ws.rightSettled = !0), ws.leftRest.observe(Us, ss), ws.rightRest.observe(as, ss);
          const Bs = ys(fs),
            Os = (0, Ts.r)(Bs, ws.Vl),
            As = ws.Vl,
            Ns = Os.map(((ss, Qs) => ss && !As[Qs]));
          ws.Vl = Os;
          const cs = {
            pad: fs,
            slot: ws,
            values: Bs
          };
          ns === (null === (Hs = this.activeInfo) || void 0 === Hs ? void 0 : Hs.index) && fs.id === this.activeInfo.id ? (Ks = cs, Fs = Ns.includes(!0)) : Ns.includes(!0) && vs.push({
            polled: cs,
            rose: Ns
          })
        }
        const as = this.slots.some((ss => null !== ss));
        if (as !== this.anyPadConnected) {
          this.anyPadConnected = as;
          for (const ss of this.connectedListeners) ss()
        }
        const Bs = null !== (fs = null === (ws = Ks) || void 0 === ws ? void 0 : ws.slot.Vl) && void 0 !== fs ? fs : [],
          Os = Fs ? void 0 : vs.find((ss => {
            let {
              rose: Qs
            } = ss;
            return Qs.some(((ss, Qs) => ss && !Bs[Qs]))
          }));
        if (Os ? (Ks = Os.polled, this.setActive(Os.polled.pad)) : this.activeInfo && !Ks && this.setActive(null), !Ks || !this.activeInfo) return;
        const As = ((ss, Qs) => {
          let {
            pad: fs,
            slot: ws,
            values: Ds
          } = ss;
          const Ks = (0, Ts.w)(Qs);
          return Ks.values = Ds, ws.leftSettled && (Ks.leftStick = ws.leftRest.apply(es(fs, 0))), ws.rightSettled && (Ks.rightStick = ws.rightRest.apply(es(fs, 2))), Ks
        })(Ks, ss);
        for (const Ts of this.frameListeners) Ts(As, Qs, this.activeInfo)
      }
      readPad(ss) {
        const Qs = this.readSnapshot(ss);
        return Qs && (0, Bs.f)(Qs) ? (ss => {
          const Qs = Qs => {
              var fs;
              return null !== (fs = ss.buttons[Qs]) && void 0 !== fs ? fs : Os(!1)
            },
            fs = Qs => {
              var fs;
              return null !== (fs = ss.axes[Qs]) && void 0 !== fs ? fs : 0
            },
            Ts = ss.axes.length > 9,
            ws = Ts ? (ss => {
              const Qs = 0 !== ss;
              return {
                up: Qs && (ss >= -1 && ss < -.7 || ss >= .95 && ss <= 1),
                right: Qs && ss >= -.75 && ss < -.1,
                down: Qs && ss >= -.2 && ss < .45,
                left: Qs && ss >= .4 && ss <= 1
              }
            })(fs(9)) : {
              up: fs(5) < -.5,
              down: fs(5) > .5,
              left: fs(4) < -.5,
              right: fs(4) > .5
            };
          return {
            ...ss,
            mapping: "standard",
            buttons: [Qs(1), Qs(2), Qs(0), Qs(3), Qs(4), Qs(5), Qs(6), Qs(7), Qs(8), Qs(9), Qs(10), Qs(11), Os(ws.up), Os(ws.down), Os(ws.left), Os(ws.right), Qs(12)],
            axes: [fs(0), fs(1), fs(2), fs(Ts ? 5 : 3)]
          }
        })(Qs) : Qs
      }
      readSnapshot(ss) {
        if (this.nativeReader) try {
          return this.nativeReader(ss)
        } catch {
          if (this.requireTrustedPads) return null
        }
        return this.requireTrustedPads ? null : (ss => {
          const Qs = ss;
          return {
            index: Qs.index,
            id: Qs.id,
            connected: Qs.connected,
            mapping: Qs.mapping,
            buttons: Array.from(Qs.buttons, (ss => ({
              pressed: ss.pressed,
              value: ss.value
            }))),
            axes: Array.from(Qs.axes),
            vendorName: vs(ss)
          }
        })(ss)
      }
      isUsable(ss) {
        return !(0, as.e)(ss.id) && ("standard" !== ss.mapping ? (this.warnedNonStandardIds.has(ss.id) || (this.warnedNonStandardIds.add(ss.id), console.warn(`Controller "${ss.id}" has no standard button mapping, so it is ignored.`)), !1) : !this.requireTrustedPads || this.trustedIndices.has(ss.index))
      }
      setActive(ss) {
        this.activeInfo = ss ? {
          index: ss.index,
          id: ss.id,
          family: (0, ws.d)(ss.id, ss.vendorName)
        } : null;
        for (const Qs of this.connectionListeners) Qs(this.activeInfo)
      }
      readPads() {
        try {
          return this.readGamepads()
        } catch (ss) {
          return this.loggedReadError || (this.loggedReadError = !0, console.warn("Reading gamepads failed; controller input is unavailable.", ss)), []
        }
      }
      wake() {
        this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.kH))
      }
    }((() => Hs ? Hs.call(navigator) : []), !0);
    ns.listenForConnections()
  },
  10110: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ds,
      g: () => Ks,
      i: () => ls,
      l: () => ws
    });
    var Ts = fs(10114);
    const ws = ss => {
        const Qs = [];
        ss.holdingGun && Qs.push({
          kind: "reload"
        }), ss.touchscreenActionButton && Qs.push({
          kind: "touchButton",
          label: ss.touchscreenActionButton
        });
        for (const Ds of null !== (fs = null === (ws = ss.customButtons) || void 0 === ws ? void 0 : ws.filter(Ts.e)) && void 0 !== fs ? fs : []) {
          var fs, ws;
          Qs.push({
            kind: "customButton",
            id: Ds.id,
            icon: Ds.icon,
            description: Ds.description
          })
        }
        return Qs
      },
      Ds = ss => ss.length >= 2,
      Ks = ss => "specialAction" !== ss.kind,
      ls = (ss, Qs) => {
        if (null === ss || null === Qs) return ss === Qs;
        if (ss.kind !== Qs.kind) return !1;
        switch (ss.kind) {
          case "reload":
            return !0;
          case "specialAction":
            return ss.action === Qs.action;
          case "customButton":
            return ss.id === Qs.id && ss.icon === Qs.icon;
          case "touchButton":
            return ss.label === Qs.label
        }
      }
  },
  10030: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ts
    });
    const Ts = {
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
  10104: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Us,
      c: () => Bs,
      e: () => Hs,
      h: () => Os
    });
    var Ts = fs(53),
      ws = fs(28),
      Ds = fs(1600),
      Ks = fs(10110),
      ls = fs(10123);
    let Fs = null;
    const vs = () => Fs,
      Us = ss => {
        (0, Ks.i)(Fs, ss) || (Fs = ss, ws.k.oU(ls.d, Fs))
      },
      Hs = () => {
        const [ss, Qs] = (0, Ts.useState)(vs);
        return (0, Ds.f)(ls.d, Qs), ss
      };
    let as = !1;
    const Bs = ss => {
        ss !== as && (as = ss, ws.k.oU(ls.f, ss))
      },
      Os = () => {
        const [ss, Qs] = (0, Ts.useState)(as);
        return (0, Ds.f)(ls.f, Qs), ss
      }
  },
  10137: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ks,
      i: () => ls
    });
    var Ts = fs(28),
      ws = fs(10123);
    let Ds = !1;
    const Ks = () => Ds,
      ls = ss => {
        ss !== Ds && (Ds = ss, Ts.k.oU(ws.g, Ds))
      }
  },
  10131: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ls,
      e: () => Fs
    });
    var Ts = fs(28),
      ws = fs(10123);
    let Ds = null,
      Ks = 0;
    const ls = () => Ds,
      Fs = ss => {
        null === ss && null === Ds || (Ds = null === ss ? null : {
          id: ++Ks,
          holdMs: ss
        }, Ts.k.oU(ws.h, Ds))
      }
  },
  10123: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ds,
      d: () => Ts,
      f: () => ws,
      g: () => ls,
      h: () => Fs,
      j: () => vs,
      l: () => Ks
    });
    const Ts = "controllerActionHintChanged",
      ws = "controllerActionWheelHintChanged",
      Ds = "controllerOpenChat",
      Ks = "controllerSneakToggledChanged",
      ls = "controllerAttackLatchedChanged",
      Fs = "controllerDropStackHoldChanged",
      vs = "controllerPickBlockHintChanged"
  },
  10143: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ks,
      h: () => ls
    });
    var Ts = fs(28),
      ws = fs(10123);
    let Ds = !1;
    const Ks = () => Ds,
      ls = ss => {
        ss !== Ds && (Ds = ss, Ts.k.oU(ws.j, Ds))
      }
  },
  10214: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ks,
      f: () => ls
    });
    var Ts = fs(28),
      ws = fs(10123);
    let Ds = !1;
    const Ks = () => Ds,
      ls = ss => {
        ss !== Ds && (Ds = ss, Ts.k.oU(ws.l, Ds))
      }
  },
  10070: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ts
    });
    class Ts {
      constructor() {
        this.downAtMs = null
      }
      update(ss, Qs, fs, Ts) {
        if (ss) return this.downAtMs = fs, null;
        if (null === this.downAtMs) return null;
        const ws = fs - this.downAtMs >= Ts;
        return Qs ? ws ? (this.downAtMs = null, "hold") : null : (this.downAtMs = null, ws ? "hold" : "tap")
      }
      release() {
        this.downAtMs = null
      }
    }
  },
  9551: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Hs,
      c: () => as,
      d: () => ls,
      h: () => ns,
      i: () => es
    });
    var Ts = fs(34),
      ws = fs(9523),
      Ds = fs(9495);
    const Ks = (() => {
        try {
          return fs(9555)
        } catch {
          return null
        }
      })(),
      ls = [...Ds.bb, "LeftStick", "RightStick"],
      Fs = new Map,
      vs = {
        xbox: "xbox",
        playstation: "playstation",
        nintendo: "nintendo",
        steamdeck: "steamdeck",
        generic: "xbox"
      },
      Us = (new Set(Object.values(vs)), {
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
      Hs = (ss, Qs) => {
        var fs, Ts;
        return null !== (fs = null === (Ts = Us[vs[ss]]) || void 0 === Ts ? void 0 : Ts[Qs]) && void 0 !== fs ? fs : 1
      },
      as = (ss, Qs) => {
        const fs = `./${vs[ss]}/${Qs}.svg`;
        let Ts = Fs.get(fs);
        return void 0 === Ts && (Ts = Ks ? Ks(fs) : "", Fs.set(fs, Ts)), Ts
      },
      Bs = new Set,
      Os = [],
      As = ss => {
        if (!Bs.has(ss)) {
          Bs.add(ss);
          for (const Qs of ls) {
            const fs = as(ss, Qs);
            if (fs) {
              const ss = new Image;
              ss.crossOrigin = "anonymous", ss.src = fs, Os.push(ss)
            }
          }
        }
      },
      Ms = "controllerGlyphFamily";
    let ys = null;
    const es = ss => {
        ss !== ys && (ys = ss, Ts.k.setItem(Ms, ss), As(ss))
      },
      ns = () => {
        const ss = Ts.k.getItem(Ms);
        (0, ws.e)(ss) && ss !== ys && (ys = ss, As(ss))
      }
  },
  10239: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => is,
      e: () => Vs
    });
    var Ts = fs(53),
      ws = fs(28),
      Ds = fs(1600),
      Ks = fs(9506),
      ls = fs(9487),
      Fs = fs(9535),
      vs = fs(9520);
    const Us = {
        x: 0,
        y: 0,
        z: 0
      },
      Hs = Math.PI / 180,
      as = ss => Math.hypot(ss.x, ss.y, ss.z),
      Bs = (ss, Qs) => ({
        x: ss.x * Qs,
        y: ss.y * Qs,
        z: ss.z * Qs
      }),
      Os = (ss, Qs) => ({
        x: ss.x + Qs.x,
        y: ss.y + Qs.y,
        z: ss.z + Qs.z
      }),
      As = (ss, Qs) => ({
        x: ss.x - Qs.x,
        y: ss.y - Qs.y,
        z: ss.z - Qs.z
      }),
      Ms = ss => {
        const Qs = as(ss);
        return 0 === Qs ? Us : Bs(ss, 1 / Qs)
      },
      ys = ss => ({
        min: {
          ...ss
        },
        max: {
          ...ss
        }
      }),
      es = (ss, Qs) => ({
        min: {
          x: Math.min(ss.min.x, Qs.x),
          y: Math.min(ss.min.y, Qs.y),
          z: Math.min(ss.min.z, Qs.z)
        },
        max: {
          x: Math.max(ss.max.x, Qs.x),
          y: Math.max(ss.max.y, Qs.y),
          z: Math.max(ss.max.z, Qs.z)
        }
      }),
      ns = (ss, Qs) => ss.max.x - ss.min.x <= Qs && ss.max.y - ss.min.y <= Qs && ss.max.z - ss.min.z <= Qs;
    class Ns {
      constructor() {
        this.bias = Us, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = Us, this.windowSec = 0
      }
      update(ss) {
        const Qs = this.gyroRange ? es(this.gyroRange, ss.gyro) : ys(ss.gyro),
          fs = ss.accel ? this.accelRange ? es(this.accelRange, ss.accel) : ys(ss.accel) : null;
        if (!ns(Qs, 1) || fs && !ns(fs, .01)) return void this.restartWindow(ss);
        if (this.gyroRange = Qs, this.accelRange = fs, this.sum = Os(this.sum, Bs(ss.gyro, ss.dtSec)), this.windowSec += ss.dtSec, this.windowSec < 1) return;
        const Ts = Bs(this.sum, 1 / this.windowSec);
        if (as(Ts) > 5) return;
        const ws = As(Ts, this.bias);
        let Ds = 0;
        !this.calibrated || this.windowSec >= 3 ? Ds = 1 : as(ws) <= 1 && (Ds = Math.min(1, ss.dtSec / 1)), this.bias = Os(this.bias, Bs(ws, Ds)), this.calibrated = this.calibrated || Ds > 0
      }
      correct(ss) {
        return As(ss, this.bias)
      }
      getBias() {
        return this.bias
      }
      isCalibrated() {
        return this.calibrated
      }
      reset() {
        this.bias = Us, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = Us, this.windowSec = 0
      }
      restartWindow(ss) {
        this.gyroRange = ys(ss.gyro), this.accelRange = ss.accel ? ys(ss.accel) : null, this.sum = Us, this.windowSec = 0
      }
    }
    class cs {
      constructor() {
        this.down = null
      }
      update(ss, Qs, fs) {
        const Ts = Ms(Bs(Qs, -1));
        if (!this.down) return this.down = Ts, Ts;
        const ws = Bs(ss, Hs * fs),
          Ds = this.down,
          Ks = {
            x: Ds.x - (ws.y * Ds.z - ws.z * Ds.y),
            y: Ds.y - (ws.z * Ds.x - ws.x * Ds.z),
            z: Ds.z - (ws.x * Ds.y - ws.y * Ds.x)
          },
          ls = 0 === as(Ts) ? 0 : Math.min(1, fs / .25);
        var Fs, vs;
        return this.down = Ms((vs = ls, Os(Fs = Ks, Bs(As(Ts, Fs), vs)))), this.down
      }
      reset() {
        this.down = null
      }
    }
    class Gs {
      constructor() {
        this.entries = [], this.windowSec = 0
      }
      apply(ss, Qs, fs) {
        const Ts = Math.hypot(ss, Qs),
          ws = Math.max(0, Math.min(1, (Ts - 2) / 2)),
          Ds = {
            yaw: ss * (1 - ws),
            pitch: Qs * (1 - ws),
            dtSec: fs
          };
        for (this.entries.push(Ds), this.windowSec += fs; this.entries.length > 1 && this.windowSec - this.entries[0].dtSec >= .125;) this.windowSec -= this.entries[0].dtSec, this.entries.shift();
        let Ks = 0,
          ls = 0;
        for (const vs of this.entries) Ks += vs.yaw * vs.dtSec, ls += vs.pitch * vs.dtSec;
        const Fs = this.windowSec > 0 ? {
          yaw: Ks / this.windowSec,
          pitch: ls / this.windowSec
        } : {
          yaw: Ds.yaw,
          pitch: Ds.pitch
        };
        return {
          yaw: ss * ws + Fs.yaw,
          pitch: Qs * ws + Fs.pitch
        }
      }
      reset() {
        this.entries = [], this.windowSec = 0
      }
    }
    class Cs {
      constructor() {
        this.calibrator = new Ns, this.gravity = new cs, this.smoother = new Gs
      }
      process(ss, Qs, fs) {
        const Ts = Math.max(0, Math.min(.05, Qs));
        this.calibrator.update({
          ...ss,
          dtSec: Ts
        });
        const ws = this.calibrator.correct(ss.gyro);
        let Ds = ws.y;
        "player" === fs && ss.accel && (Ds = ((ss, Qs) => {
          const fs = ss.y * Qs.y + ss.z * Qs.z;
          return -Math.sign(fs) * Math.min(1.41 * Math.abs(fs), Math.hypot(ss.y, ss.z))
        })(ws, this.gravity.update(ws, ss.accel, Ts)));
        const Ks = this.smoother.apply(Ds, ws.x, Ts),
          ls = ((ss, Qs) => {
            const fs = Math.hypot(ss, Qs);
            if (fs >= 1) return {
              yaw: ss,
              pitch: Qs
            };
            const Ts = fs / 1;
            return {
              yaw: ss * Ts,
              pitch: Qs * Ts
            }
          })(Ks.yaw, Ks.pitch);
        return {
          yawDeg: ls.yaw * Ts,
          pitchDeg: ls.pitch * Ts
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
    const ks = (ss, Qs) => {
      var fs, Ts, ws;
      const Ds = Qs * Hs,
        Ks = null !== (fs = ss.beta) && void 0 !== fs ? fs : 0,
        ls = null !== (Ts = ss.gamma) && void 0 !== Ts ? Ts : 0;
      return {
        x: Ks * Math.cos(Ds) - ls * Math.sin(Ds),
        y: Ks * Math.sin(Ds) + ls * Math.cos(Ds),
        z: null !== (ws = ss.alpha) && void 0 !== ws ? ws : 0
      }
    };
    var hs = fs(10248);
    class Zs {
      constructor(ss, Qs, fs) {
        this.hid = ss, this.sink = Qs, this.onControllersChanged = fs, this.controllers = new Map, this.running = !1, this.openedCount = 0, this.opening = new Set, this.disconnectedWhileOpening = new Set, this.switchPacketCounter = 0, this.onConnect = ss => {
          this.openController(ss.device).catch((ss => {
            console.warn("Could not open motion controller", ss)
          }))
        }, this.onDisconnect = ss => {
          this.opening.has(ss.device) && this.disconnectedWhileOpening.add(ss.device);
          const Qs = this.controllers.get(ss.device);
          Qs && (this.forget(Qs), this.onControllersChanged())
        }
      }
      async start() {
        if (this.running) return;
        this.running = !0, this.hid.addEventListener("connect", this.onConnect), this.hid.addEventListener("disconnect", this.onDisconnect);
        const ss = await this.hid.getDevices();
        for (const Qs of ss) await this.openController(Qs).catch((ss => {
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
          filters: hs.i
        });
        let Qs = 0;
        for (const fs of ss) await this.openController(fs).catch((ss => {
          console.warn("Could not open motion controller", ss), Qs++
        }));
        return Qs
      }
      async hasGrantedController() {
        return (await this.hid.getDevices()).some((ss => null !== (0, hs.d)(ss.vendorId, ss.productId)))
      }
      getConnectedKinds() {
        return [...this.controllers.values()].map((ss => ss.kind))
      }
      forget(ss) {
        ss.device.removeEventListener("inputreport", ss.onReport), this.controllers.get(ss.device) === ss && this.controllers.delete(ss.device)
      }
      async openController(ss) {
        const Qs = (0, hs.d)(ss.vendorId, ss.productId);
        if (!Qs || !this.running || this.controllers.has(ss) || this.opening.has(ss)) return;
        this.opening.add(ss);
        let fs = !1;
        try {
          ss.opened || await ss.open()
        } finally {
          this.opening.delete(ss), fs = this.disconnectedWhileOpening.delete(ss)
        }
        if (fs) return void ss.close().catch((ss => {
          console.debug("Could not close an unplugged motion controller", ss)
        }));
        if (!this.running) return;
        const Ts = {
          device: ss,
          kind: Qs,
          lastClock: null,
          lastEventMs: null,
          lastReadingMs: -1 / 0,
          openedOrder: this.openedCount++,
          onReport: ss => {
            this.onReport(Ts, ss)
          }
        };
        this.controllers.set(ss, Ts), ss.addEventListener("inputreport", Ts.onReport), this.onControllersChanged();
        try {
          await this.enableMotion(Ts)
        } catch (ws) {
          console.warn(`Could not turn on motion for ${Qs}`, ws), this.controllers.get(ss) === Ts && (this.forget(Ts), this.onControllersChanged())
        }
      }
      async enableMotion(ss) {
        let {
          device: Qs,
          kind: fs
        } = ss;
        if ((0, hs.h)(fs))
          for (const Ts of hs.u[fs]) await Qs.receiveFeatureReport(Ts).catch((ss => {
            console.debug(`Motion controller feature report ${Ts} unavailable`, ss)
          }));
        else
          for (let Ts = 0; Ts < 2; Ts++)
            for (const {
                subcommand: ss,
                args: fs
              }
              of hs.v) await Qs.sendReport(hs.y, (0, hs.c)(this.switchPacketCounter++, ss, fs)), await new Promise((ss => {
              setTimeout(ss, 60)
            }))
      }
      onReport(ss, Qs) {
        const fs = (0, hs.r)(ss.kind, Qs.reportId, Qs.data, ss.device.productId);
        if (!fs) return;
        const Ts = null === ss.lastEventMs ? 0 : (Qs.timeStamp - ss.lastEventMs) / 1e3;
        ss.lastEventMs = Qs.timeStamp;
        let ws = fs.dtSec;
        if (null !== ws && Ts > 0 && (ws = Math.max(.001, Math.min(.017, Ts / fs.readings.length))), null === ws && null !== fs.sensorClock && (0, hs.h)(ss.kind)) {
          const Qs = (0, hs.t)(ss.kind, ss.lastClock, fs.sensorClock);
          ss.lastClock = fs.sensorClock, ws = 0 === Qs ? null : Qs
        }
        if (ss.lastReadingMs = Qs.timeStamp, this.isPreferred(ss, Qs.timeStamp))
          for (const Ks of fs.readings) {
            var Ds;
            this.sink(Ks, null !== (Ds = ws) && void 0 !== Ds ? Ds : Ts, `hid${ss.openedOrder}`)
          }
      }
      isPreferred(ss, Qs) {
        const fs = ss => 1e6 * hs.n[ss.kind] + ss.openedOrder;
        for (const Ts of this.controllers.values())
          if (Ts !== ss && Qs - Ts.lastReadingMs < 500 && fs(Ts) < fs(ss)) return !1;
        return !0
      }
    }
    var Ls = fs(101);
    const ds = () => DeviceMotionEvent,
      ts = () => "undefined" !== typeof window && "undefined" !== typeof DeviceMotionEvent && window.isSecureContext && (0, Ls.isMobile)(),
      rs = () => {
        var ss;
        const Qs = null === (ss = window.screen.orientation) || void 0 === ss ? void 0 : ss.angle;
        return "number" === typeof Qs ? Qs : "number" === typeof window.orientation ? window.orientation : 0
      };
    class us {
      constructor(ss, Qs) {
        this.sink = ss, this.onStateChanged = Qs, this.state = "off", this.lastEventMs = null, this.noSensorTimer = null, this.wanted = !1, this.permissionRequest = null, this.granted = !1, this.onGesture = () => {
          this.requestPermission().catch((ss => {
            console.warn("Could not enable the motion sensor", ss)
          }))
        }, this.onMotion = ss => {
          const Qs = ss.rotationRate;
          if (!Qs || null === Qs.alpha && null === Qs.beta && null === Qs.gamma) return;
          const fs = null === this.lastEventMs ? 0 : (ss.timeStamp - this.lastEventMs) / 1e3;
          this.lastEventMs = ss.timeStamp, this.clearNoSensorTimer(), this.setState("on"), this.sink({
            gyro: ks(Qs, rs()),
            accel: null
          }, fs, "phone")
        }
      }
      getState() {
        return this.state
      }
      start() {
        if (this.wanted = !0, "off" === this.state) return "function" !== typeof ds().requestPermission || this.granted ? void this.listen() : (this.setState("needsPermission"), void this.armGestureRequest())
      }
      requestPermission() {
        return this.permissionRequest || (this.permissionRequest = this.askPermission().finally((() => {
          this.permissionRequest = null
        }))), this.permissionRequest
      }
      async askPermission() {
        const ss = ds().requestPermission;
        if (!this.wanted) return;
        if ("function" !== typeof ss) return void this.listen();
        let Qs;
        this.disarmGestureRequest();
        try {
          Qs = await ss.call(DeviceMotionEvent)
        } catch (fs) {
          throw this.wanted && "needsPermission" === this.state && this.armGestureRequest(), fs
        }
        this.wanted && ("granted" === Qs ? (this.granted = !0, this.listen()) : this.setState("denied"))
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
    const Is = "controllerGyroStatusChanged",
      ps = {
        Qq: 0,
        wq: 0
      },
      xs = ss => {
        var Qs, fs;
        return "undefined" === typeof document || (null === (Qs = null === (fs = document.featurePolicy) || void 0 === fs ? void 0 : fs.allowsFeature(ss)) || void 0 === Qs || Qs)
      };
    class qs {
      constructor() {
        this.processor = new Cs, this.hid = void 0, this.hidBlocked = void 0, this.phone = void 0, this.phoneBlocked = void 0, this.source = null, this.pendingYawDeg = 0, this.pendingPitchDeg = 0, this.lastDrainMs = -1 / 0, this.lastHidReadingMs = -1 / 0, this.running = !1, this.phoneRunning = !1, this.syncWithSettings = ss => {
          const Qs = ss.gyroAiming && ls.e.hasConnectedPad();
          var fs, Ts;
          Qs !== this.phoneRunning && (this.phoneRunning = Qs, Qs ? null === (fs = this.phone) || void 0 === fs || fs.start() : null === (Ts = this.phone) || void 0 === Ts || Ts.stop());
          if (ss.gyroAiming !== this.running) {
            var ws, Ds;
            if (this.running = ss.gyroAiming, this.running) null === (ws = this.hid) || void 0 === ws || ws.start().catch((ss => {
              console.warn("Could not open motion controllers", ss)
            }));
            else null === (Ds = this.hid) || void 0 === Ds || Ds.stop(), this.processor.reset(), this.source = null, this.discardPending();
            this.publishStatus()
          }
        }, this.publishStatus = () => {
          ws.k.oU(Is, this.getStatus())
        };
        const ss = (() => {
            var ss;
            return "undefined" !== typeof navigator && window.isSecureContext && null !== (ss = navigator.hid) && void 0 !== ss ? ss : null
          })(),
          Qs = xs("hid");
        this.hidBlocked = null !== ss && !Qs, this.hid = ss && Qs ? new Zs(ss, ((ss, Qs, fs) => {
          this.lastHidReadingMs = performance.now(), this.feed(ss, Qs, "player", fs)
        }), this.publishStatus) : null;
        const fs = xs("accelerometer") && xs("gyroscope");
        this.phoneBlocked = ts() && !fs, this.phone = ts() && fs ? new us(((ss, Qs, fs) => {
          performance.now() - this.lastHidReadingMs >= 500 && this.feed(ss, Qs, "local", fs)
        }), this.publishStatus) : null, ws.k.subscribe(vs.d, this.syncWithSettings), ls.e.onConnectedPadsChanged((() => {
          this.syncWithSettings((0, vs.e)()), this.publishStatus()
        })), this.syncWithSettings((0, vs.e)())
      }
      isSupported() {
        return null !== this.hid || null !== this.phone
      }
      getStatus() {
        var ss, Qs, fs, Ts;
        return {
          hidSupported: null !== this.hid,
          hidBlocked: this.hidBlocked,
          phoneSupported: null !== this.phone,
          phoneBlocked: this.phoneBlocked,
          controllers: null !== (ss = null === (Qs = this.hid) || void 0 === Qs ? void 0 : Qs.getConnectedKinds()) && void 0 !== ss ? ss : [],
          phoneMotion: null !== (fs = null === (Ts = this.phone) || void 0 === Ts ? void 0 : Ts.getState()) && void 0 !== fs ? fs : "off",
          padConnected: ls.e.hasConnectedPad()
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
        const Qs = {
          yawDeg: this.pendingYawDeg,
          pitchDeg: this.pendingPitchDeg
        };
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0;
        const fs = (0, vs.e)();
        return fs.gyroAiming && (ss => {
          let {
            activation: Qs,
            isHeld: fs,
            useButton: Ts,
            gyroButton: ws
          } = ss;
          return "always" === Qs || fs("aiming" === Qs ? Ts : ws)
        })({
          activation: fs.gyroActivation,
          isHeld: ss => Fs.b.isButtonHeld(ss),
          useButton: (0, Ks.j)("use"),
          gyroButton: fs.gyroButton
        }) ? ((ss, Qs) => ({
          Qq: -ss.yawDeg * Qs * Hs,
          wq: -ss.pitchDeg * Qs * Hs
        }))(Qs, fs.gyroSensitivity) : ps
      }
      discardPending() {
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0
      }
      injectMotion(ss, Qs) {
        this.feed(ss, Qs, "local", "injected")
      }
      getCalibration() {
        return this.processor.getCalibration()
      }
      feed(ss, Qs, fs, Ts) {
        this.source !== Ts && (this.processor.reset(), this.source = Ts);
        const ws = this.processor.process(ss, Qs, fs);
        this.pendingYawDeg += ws.yawDeg, this.pendingPitchDeg += ws.pitchDeg
      }
    }
    let ms = null;
    const is = () => (ms || (ms = new qs), ms),
      Vs = () => {
        const [ss, Qs] = (0, Ts.useState)((() => is().getStatus()));
        return (0, Ds.f)(Is, Qs), (0, Ts.useEffect)((() => {
          Qs(is().getStatus())
        }), []), ss
      }
  },
  10248: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => cs,
      d: () => Fs,
      h: () => Ts,
      i: () => ls,
      m: () => vs,
      n: () => Us,
      r: () => es,
      t: () => Ms,
      u: () => Cs,
      v: () => Gs,
      y: () => ns
    });
    const Ts = ss => "dualShock4" === ss || "dualSense" === ss,
      ws = 1356,
      Ds = 1406,
      Ks = [{
        vendorId: ws,
        productId: 1476,
        kind: "dualShock4"
      }, {
        vendorId: ws,
        productId: 2508,
        kind: "dualShock4"
      }, {
        vendorId: ws,
        productId: 2976,
        kind: "dualShock4"
      }, {
        vendorId: ws,
        productId: 3302,
        kind: "dualSense"
      }, {
        vendorId: ws,
        productId: 3570,
        kind: "dualSense"
      }, {
        vendorId: Ds,
        productId: 8201,
        kind: "switchPro"
      }, {
        vendorId: Ds,
        productId: 8198,
        kind: "joyConLeft"
      }, {
        vendorId: Ds,
        productId: 8199,
        kind: "joyConRight"
      }],
      ls = Ks.map((ss => {
        let {
          vendorId: Qs,
          productId: fs
        } = ss;
        return {
          vendorId: Qs,
          productId: fs
        }
      })),
      Fs = (ss, Qs) => {
        var fs, Ts;
        return null !== (fs = null === (Ts = Ks.find((fs => fs.vendorId === ss && fs.productId === Qs))) || void 0 === Ts ? void 0 : Ts.kind) && void 0 !== fs ? fs : null
      },
      vs = {
        dualShock4: "DualShock 4",
        dualSense: "DualSense",
        switchPro: "Switch Pro Controller",
        joyConLeft: "Joy-Con (L)",
        joyConRight: "Joy-Con (R)"
      },
      Us = {
        dualSense: 0,
        dualShock4: 0,
        switchPro: 0,
        joyConRight: 1,
        joyConLeft: 2
      },
      Hs = 2e3 / 32767,
      as = 1 / 8192,
      Bs = 936 / 13371,
      Os = (ss, Qs, fs) => ({
        x: ss.getInt16(Qs, !0) * fs,
        y: ss.getInt16(Qs + 2, !0) * fs,
        z: ss.getInt16(Qs + 4, !0) * fs
      }),
      As = ss => 0 === ss.x && 0 === ss.y && 0 === ss.z,
      Ms = (ss, Qs, fs) => null === Qs ? null : "dualShock4" === ss ? 16 * (fs - Qs & 65535) / 3 / 1e6 : (fs - Qs >>> 0) / 3 / 1e6,
      ys = (ss, Qs) => "joyConRight" === Qs ? {
        x: ss.y,
        y: -ss.z,
        z: -ss.x
      } : {
        x: -ss.y,
        y: ss.z,
        z: -ss.x
      },
      es = (ss, Qs, fs, ws) => Ts(ss) ? ((ss, Qs, fs, Ts) => {
        const ws = ((ss, Qs, fs) => "dualShock4" === ss ? 1 === Qs && fs >= 63 ? 0 : 17 === Qs && fs >= 65 ? 2 : null : 1 === Qs && fs >= 62 ? 0 : 49 === Qs && fs >= 63 ? 1 : null)(ss, Qs, fs.byteLength);
        if (null === ws) return null;
        if (2976 === Ts && 1 === Qs && 0 !== (4 & fs.getUint8(30))) return null;
        const Ds = ws + ("dualShock4" === ss ? 12 : 15),
          Ks = Os(fs, Ds, Hs),
          ls = Os(fs, Ds + 6, as);
        return As(Ks) && As(ls) ? null : {
          readings: [{
            gyro: Ks,
            accel: ls
          }],
          dtSec: null,
          sensorClock: "dualShock4" === ss ? fs.getUint16(ws + 9, !0) : fs.getUint32(ws + 27, !0)
        }
      })(ss, Qs, fs, ws) : ((ss, Qs, fs) => {
        if (48 !== Qs && 49 !== Qs || fs.byteLength < 48) return null;
        const Ts = [];
        for (let ws = 0; ws < 3; ws++) {
          const Qs = Os(fs, 12 + 12 * ws, 244e-6),
            Ds = Os(fs, 18 + 12 * ws, Bs);
          if (As(Ds) && As(Qs)) return null;
          Ts.push({
            gyro: ys(Ds, ss),
            accel: ys(Qs, ss)
          })
        }
        return {
          readings: Ts,
          dtSec: .005,
          sensorClock: null
        }
      })(ss, Qs, fs),
      ns = 1,
      Ns = [0, 1, 64, 64, 0, 1, 64, 64],
      cs = (ss, Qs, fs) => new Uint8Array([15 & ss, ...Ns, Qs, ...fs]),
      Gs = [{
        subcommand: 64,
        args: [1]
      }, {
        subcommand: 3,
        args: [48]
      }],
      Cs = {
        dualShock4: [2, 5],
        dualSense: [5]
      }
  },
  9537: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => qs,
      f: () => gs,
      g: () => Gs,
      j: () => Bs.i,
      k: () => Vs,
      n: () => is,
      p: () => Cs,
      t: () => Es,
      u: () => Bs.m,
      v: () => Bs.r,
      x: () => bs,
      y: () => Bs.w,
      B: () => us
    });
    var Ts = fs(53),
      ws = fs(20),
      Ds = fs(28),
      Ks = fs(1600),
      ls = fs(1369),
      Fs = fs(9520),
      vs = fs(9542),
      Us = fs(9502),
      Hs = fs(9487),
      as = fs(9551),
      Bs = fs(1544),
      Os = fs(9495),
      As = fs(10013),
      Ms = fs(5383),
      ys = fs(109);
    class es {
      constructor(ss) {
        this.deps = ss, this.pads = new Map
      }
      observe(ss, Qs, fs) {
        if (!this.deps.touchOnly) return;
        const Ts = this.pads.get(Qs.id);
        "proven" !== Ts && fs ? (this.pads.set(Qs.id, "proven"), void 0 !== Ts && this.deps.onReleased(Qs, ss, ss.timestampMs - Ts)) : void 0 === Ts && (this.pads.set(Qs.id, ss.timestampMs), this.deps.onHeld(Qs, ss)), this.deps.setMayHide("proven" === this.pads.get(Qs.id))
      }
    }
    const ns = ss => ss.values.flatMap(((ss, Qs) => ss >= Os.U ? [String(Qs)] : [])).join(",") || "none",
      Ns = (ss, Qs, Ts, ws, Ds) => {
        const Ks = (0, Bs.f)(),
          ls = document.visibilityState,
          Fs = document.hasFocus(),
          vs = "Vl" === ss ? "touch HUD pad held" : "touch HUD pad released";
        Promise.all([Promise.resolve().then((() => fs(4183))), Promise.resolve().then((() => fs(1384))), Promise.resolve().then((() => fs(128)))]).then((fs => {
          let [{
            logControllerHudHoldToGtag: Us
          }, {
            logClientLineFromEveryPage: Hs
          }, {
            siteUsed: as
          }] = fs;
          Us(ss, Qs.family, null === Ds ? void 0 : Math.round(Ds / 1e3)), Hs(vs, cs(Qs, Ts, ws, Ds, Ks, ls, Fs, as))
        }), (() => {}))
      },
      cs = (ss, Qs, fs, Ts, ws, Ds, Ks, ls) => {
        var Fs;
        const vs = {
          pad_id: ss.id.slice(0, 120),
          pad_family: ss.family,
          pad_mapping: null !== (Fs = null === fs || void 0 === fs ? void 0 : fs.mapping) && void 0 !== Fs ? Fs : "unread",
          pad_axes: fs ? String(fs.axes.length) : "unread",
          pad_buttons: fs ? String(fs.buttons.length) : "unread",
          pressed: ns(Qs),
          ms_since_touch: null === ws ? "none" : String(Math.round(Qs.timestampMs - ws)),
          visibility: Ds,
          focused: String(Ks),
          site: ls
        };
        return null !== Ts && (vs.held_ms = String(Math.round(Ts))), vs
      };
    const Gs = ss => !ss.repeat && !(0, As.e)(ss.key),
      Cs = "PadHidesCursor";
    let ks = !1;
    const hs = ss => {
        ss !== ks && (ks = ss, document.documentElement.classList.toggle(Cs, ss))
      },
      Zs = new class {
        constructor() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
        observe(ss) {
          let Qs = !1,
            fs = !1;
          ss.values.forEach(((ss, Ts) => {
            const ws = ss >= (this.buttonsDown[Ts] ? Os.Y : Os.U);
            ws && !this.buttonsDown[Ts] && (Qs = !0, fs = !0), this.buttonsDown[Ts] = ws
          }));
          return [ss.leftStick, ss.rightStick].forEach(((ss, Ts) => {
            const ws = this.stickAnchors[Ts];
            Math.hypot(ss.x, ss.y) < (ws ? Os.Y : .3) ? this.stickAnchors[Ts] = null : (!ws || Math.hypot(ss.x - ws.x, ss.y - ws.y) >= .3) && (this.stickAnchors[Ts] = {
              x: ss.x,
              y: ss.y
            }, Qs = !0, fs ||= !ws)
          })), Qs && (this.lastActivityMs = ss.timestampMs), this.onlyMovedOn = Qs && !fs, Qs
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
      Ls = (ds = () => Hs.e.getActiveGamepad(), new es({
        touchOnly: "touchOnly" === (0, ys.d)(),
        setMayHide: Bs.p,
        onHeld: (ss, Qs) => {
          Ns("Vl", ss, Qs, ds(), null)
        },
        onReleased: (ss, Qs, fs) => {
          Ns("released", ss, Qs, ds(), fs)
        }
      }));
    var ds;
    let ts = null,
      rs = !1;
    const us = () => rs;
    let Is = null,
      ps = !1,
      xs = null;
    const qs = () => xs;
    let ms = !1;
    const is = (ss, Qs) => {
        if (!Zs.observe(ss)) return !1;
        if (Ls.observe(ss, Qs, Zs.isStickOffRest()), ms && Zs.wasOnlyMoveOn() && !(0, Bs.i)()) return !1;
        ms = !1, rs = !1;
        const fs = !(0, Bs.i)();
        return fs && (ts = ss, xs = !ks && ps && Is ? {
          ...Is
        } : null), ps = !1, (0, Bs.m)("gamepad"), hs(!0), (0, as.i)((0, Fs.f)()), fs
      },
      Vs = ss => !(0, Bs.i)() || ss === ts,
      Es = () => {
        Zs.reset()
      },
      zs = () => {
        const ss = ws.d.get("activeInputDevice"),
          Qs = "gamepad" === ss ? Hs.e.getActivePad() : null;
        return {
          device: ss,
          inGame: (0, ls.q)(),
          padMovesMouse: null !== Qs && (0, Us.g)(Qs.id)
        }
      },
      Ys = ss => {
        document.pointerLockElement ? Is = null : (Is ??= {
          x: 0,
          y: 0
        }, Is.x = ss.clientX, Is.y = ss.clientY)
      },
      gs = () => {
        const ss = new Ms.c,
          Qs = Qs => {
            ss.reset(), ms = !1, (0, Bs.m)(Qs)
          },
          fs = ss => {
            if (ss.isTrusted) {
              if (ss instanceof KeyboardEvent) {
                if ((0, Bs.l)(ss), !Gs(ss)) return;
                rs = !0
              }
              if (ss instanceof PointerEvent && "touch" === ss.pointerType) return Is = null, void Qs("touch");
              ss instanceof PointerEvent && (Ys(ss), ps = !0), ("pointerdown" !== ss.type || (ss => {
                let {
                  device: Qs,
                  inGame: fs,
                  padMovesMouse: Ts
                } = ss;
                return !("gamepad" === Qs && Ts && fs)
              })(zs())) && Qs("keyboardMouse")
            }
          },
          Ts = ss => {
            ss.isTrusted && (Is = null, Qs("touch"))
          },
          Ks = ss => {
            ss.isTrusted && "touch" !== ss.pointerType && !ss.relatedTarget && (Is = null)
          },
          ls = fs => {
            if (!fs.isTrusted || "touch" === fs.pointerType) return;
            Ys(fs);
            const Ts = fs.movementX || 0,
              Ds = fs.movementY || 0;
            if (0 === Ts && 0 === Ds) return;
            if (ps = !0, hs(!1), "keyboardMouse" === ws.d.get("activeInputDevice")) return;
            const Ks = Zs.isHolding(fs.timeStamp),
              ls = zs(),
              Fs = (ss => {
                let {
                  device: Qs,
                  inGame: fs,
                  padMovesMouse: Ts,
                  padHolding: ws
                } = ss;
                return ("gamepad" !== Qs || !Ts) && "keyboardMouse" !== Qs && (fs || !ws)
              })({
                ...ls,
                inGame: ls.inGame && (0, vs.g)(),
                padHolding: Ks
              });
            Fs && ss.add(Ts, Ds, fs.timeStamp) && (Qs("keyboardMouse"), ms = Zs.isStickOffRest())
          },
          Fs = ss => {
            hs("gamepad" === ss)
          },
          Us = {
            capture: !0,
            passive: !0
          };
        window.addEventListener("keydown", fs, Us), window.addEventListener("pointerdown", fs, Us), window.addEventListener("wheel", fs, Us), window.addEventListener("touchstart", Ts, Us), window.addEventListener("pointermove", ls, Us), window.addEventListener("pointerout", Ks, Us);
        const Hs = Ds.k.subscribe("appManagerUpdated|activeInputDevice", Fs);
        return Fs(ws.d.get("activeInputDevice")), () => {
          window.removeEventListener("keydown", fs, Us), window.removeEventListener("pointerdown", fs, Us), window.removeEventListener("wheel", fs, Us), window.removeEventListener("touchstart", Ts, Us), window.removeEventListener("pointermove", ls, Us), window.removeEventListener("pointerout", Ks, Us), Is = null, Ds.k.unsubscribe(Hs), hs(!1)
        }
      },
      bs = () => {
        const [ss, Qs] = (0, Ts.useState)(Fs.f);
        return (0, Ks.f)(Fs.b, (() => {
          Qs((0, Fs.f)())
        })), (0, Ks.f)(Hs.c, (() => {
          Qs((0, Fs.f)())
        })), ss
      }
  },
  9523: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ts,
      e: () => ws
    });
    const Ts = ["xbox", "playstation", "nintendo", "steamdeck", "generic"],
      ws = ss => Ts.includes(ss)
  },
  10055: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ks,
      e: () => Ds,
      h: () => Fs,
      l: () => ls
    });
    var Ts = fs(1600),
      ws = fs(1559);
    const Ds = "controllerInventoryCursorChanged",
      Ks = {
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
      ls = () => {
        var ss, Qs;
        return (0, Ts.i)(Ds, null !== (ss = null === (Qs = (0, ws.f)()) || void 0 === Qs ? void 0 : Qs.getInventoryCursorState()) && void 0 !== ss ? ss : Ks)
      },
      Fs = () => {
        var ss, Qs;
        return null !== (ss = null === (Qs = (0, ws.f)()) || void 0 === Qs ? void 0 : Qs.isPadSteppingSlots()) && void 0 !== ss && ss
      }
  },
  10049: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => as,
      h: () => ls,
      i: () => Fs,
      j: () => Ks,
      n: () => Ds,
      o: () => Us,
      q: () => Hs
    });
    let Ts = null;
    const ws = new Set,
      Ds = ss => (Ts = ss, () => {
        if (Ts === ss) {
          Ts = null;
          for (const ss of ws) ss()
        }
      }),
      Ks = ss => (ws.add(ss), () => {
        ws.delete(ss)
      }),
      ls = () => Ts,
      Fs = () => null !== Ts;
    let vs = null;
    const Us = ss => {
        vs = ss
      },
      Hs = () => {
        const ss = vs;
        return vs = null, ss
      },
      as = (ss, Qs) => {
        var fs, Ts;
        return null !== (fs = null !== (Ts = ss.find((ss => ss.element === Qs))) && void 0 !== Ts ? Ts : ss.find((ss => ss.element.contains(Qs)))) && void 0 !== fs ? fs : null
      }
  },
  10058: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ds,
      f: () => Ks
    });
    var Ts = fs(53);
    const ws = new WeakMap,
      Ds = ss => {
        var Qs, fs;
        return null !== (Qs = null === (fs = ws.get(ss)) || void 0 === fs ? void 0 : fs.current) && void 0 !== Qs ? Qs : null
      },
      Ks = (ss, Qs) => {
        const fs = (0, Ts.useRef)(Qs);
        fs.current = Qs;
        const Ds = (0, Ts.useRef)(null);
        (0, Ts.useEffect)((() => {
          const Qs = ss.current,
            Ts = Ds.current;
          Qs !== Ts && (Ts && ws.get(Ts) === fs && ws.delete(Ts), Ds.current = Qs, Qs && ws.set(Qs, fs))
        })), (0, Ts.useEffect)((() => () => {
          const ss = Ds.current;
          ss && ws.get(ss) === fs && ws.delete(ss), Ds.current = null
        }), [])
      }
  },
  10207: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ls,
      g: () => vs,
      k: () => Hs,
      n: () => Us,
      q: () => Fs,
      s: () => Bs
    });
    var Ts = fs(28),
      ws = fs(2235),
      Ds = fs(1559),
      Ks = fs(1544);
    const ls = ss => {
        var Qs, fs;
        return (0, Ks.i)() && null !== (Qs = null === (fs = (0, Ds.f)()) || void 0 === fs ? void 0 : fs.getGlyphForNoaAction(ss)) && void 0 !== Qs ? Qs : null
      },
      Fs = "controllerGlyph:",
      vs = ss => {
        var Qs, fs;
        return null !== (Qs = null === (fs = (0, Ds.f)()) || void 0 === fs ? void 0 : fs.getPadGlyphIconName(ss)) && void 0 !== Qs ? Qs : `${Fs}xbox/${ss}`
      },
      Us = ss => ss.startsWith(Fs),
      Hs = ss => {
        var Qs, fs;
        return Us(ss) && null !== (Qs = null === (fs = (0, Ds.f)()) || void 0 === fs ? void 0 : fs.getPadGlyphIconUrl(ss)) && void 0 !== Qs ? Qs : null
      },
      as = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", Ks.b, ws.e, ws.d],
      Bs = ss => {
        const Qs = as.map((Qs => Ts.k.subscribe(Qs, ss)));
        return () => {
          for (const ss of Qs) Ts.k.unsubscribe(ss)
        }
      }
  },
  9542: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => vs,
      g: () => Us,
      h: () => Fs,
      i: () => ls
    });
    var Ts = fs(20),
      ws = fs(1794),
      Ds = fs(1925);
    const Ks = new Map,
      ls = (ss, Qs) => (Ks.has(ss) && console.warn(`Gameplay blocker "${ss}" registered twice; the newer one replaces it.`), Ks.set(ss, Qs), () => {
        Ks.get(ss) === Qs && Ks.delete(ss)
      }),
      Fs = () => (0, Ds.e)(document.activeElement),
      vs = function() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const [Qs, fs] of Ks)
          if (!ss.includes(Qs) && fs()) return Qs;
        return null
      },
      Us = function() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return "inGame" === Ts.d.get("gameState") && (!(0, ws.j)() && (!Fs() && null === vs(ss)))
      }
  },
  9495: (ss, Qs, fs) => {
    fs.d(Qs, {
      B: () => ns,
      F: () => ts,
      G: () => Ns,
      K: () => ys,
      N: () => Ms,
      Q: () => vs,
      U: () => as,
      Y: () => Bs,
      ab: () => ws,
      bb: () => Ts,
      cb: () => Gs,
      d: () => us,
      db: () => Ls,
      e: () => ds,
      f: () => Us,
      hb: () => rs,
      ib: () => cs,
      j: () => Fs,
      l: () => ls,
      n: () => ks,
      r: () => es,
      t: () => Cs,
      w: () => Ds,
      y: () => Hs
    });
    const Ts = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "View", "Menu", "LS", "RS", "Up", "Down", "Left", "Right", "Home"],
      ws = Ts.length,
      Ds = function() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return {
          values: new Array(ws).fill(0),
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
      Ks = Object.fromEntries(Ts.map(((ss, Qs) => [ss, Qs]))),
      ls = ss => Ks[ss],
      Fs = function(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .95;
        const Ts = Math.hypot(ss.x, ss.y);
        if (Ts <= Qs) return {
          x: 0,
          y: 0
        };
        const ws = Math.min(1, (Ts - Qs) / Math.max(1e-4, fs - Qs));
        return {
          x: ss.x / Ts * ws,
          y: ss.y / Ts * ws
        }
      },
      vs = ["exponential", "linear", "boost"],
      Us = (ss, Qs) => {
        const fs = Math.hypot(ss.x, ss.y);
        if (0 === fs) return {
          x: 0,
          y: 0
        };
        const Ts = ((ss, Qs) => {
          const fs = Math.max(0, Math.min(1, ss));
          return "linear" === Qs ? fs : fs * fs
        })(fs, Qs);
        return {
          x: ss.x / fs * Ts,
          y: ss.y / fs * Ts
        }
      },
      Hs = .5,
      as = .3,
      Bs = .2,
      Os = ls("LT"),
      As = ls("RT"),
      Ms = ss => ss === Os || ss === As,
      ys = (ss, Qs) => {
        const fs = ls(Qs);
        return Ms(fs) ? ss[fs] > .35 : ss[fs] >= Hs
      },
      es = (ss, Qs) => ss.map(((ss, fs) => Ms(fs) ? Qs[fs] ? ss > .35 : ss >= .55 : ss >= Hs)),
      ns = ["Up", "Down", "Left", "Right"],
      Ns = ss => ns.includes(ss),
      cs = function(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .5;
        return Math.hypot(ss.x, ss.y) < Qs ? null : Math.abs(ss.x) > Math.abs(ss.y) ? ss.x > 0 ? "Right" : "Left" : ss.y > 0 ? "Down" : "Up"
      },
      Gs = {
        initialDelayMs: 350,
        intervalMs: 120
      },
      Cs = {
        initialDelayMs: 350,
        intervalMs: 150
      },
      ks = ["default", "slow", "off"],
      hs = 800,
      Zs = 250,
      Ls = (ss, Qs) => "off" === Qs ? null : "slow" === Qs ? {
        initialDelayMs: Math.max(ss.initialDelayMs, hs),
        intervalMs: Math.max(ss.intervalMs, Zs)
      } : ss;
    class ds {
      constructor(ss) {
        this.readTiming = ss, this.Vl = !1, this.timing = null, this.nextFireMs = 0
      }
      update(ss, Qs) {
        return ss ? this.Vl ? !!(this.timing && Qs >= this.nextFireMs) && (this.nextFireMs = Qs + this.timing.intervalMs, !0) : (this.Vl = !0, this.timing = this.readTiming(), this.nextFireMs = Qs + (null !== (fs = null === (Ts = this.timing) || void 0 === Ts ? void 0 : Ts.initialDelayMs) && void 0 !== fs ? fs : 0), !0) : (this.Vl = !1, !1);
        var fs, Ts
      }
      reset() {
        this.Vl = !1
      }
    }
    const ts = {
        initialDelayMs: 350,
        intervalMs: 80
      },
      rs = {
        initialDelayMs: 400,
        intervalMs: 90
      };
    class us {
      constructor(ss) {
        this.timer = ss, this.direction = null
      }
      update(ss, Qs) {
        return ss !== this.direction && (this.timer.reset(), this.direction = ss), this.timer.update(null !== ss, Qs) ? ss : null
      }
      reset() {
        this.timer.reset(), this.direction = null
      }
    }
  },
  10061: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ws,
      d: () => Ds
    });
    let Ts = -1 / 0;
    const ws = () => {
        Ts = performance.now()
      },
      Ds = ss => performance.now() - Ts < ss
  },
  10021: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ks,
      d: () => Ds
    });
    var Ts = fs(9520),
      ws = fs(9495);
    const Ds = ss => (0, ws.db)(ss, (0, Ts.e)().buttonRepeat),
      Ks = ss => new ws.e((() => Ds(ss)))
  },
  9529: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Fs,
      c: () => Ds,
      d: () => ls
    });
    var Ts = fs(28),
      ws = fs(9520);
    const Ds = (ss, Qs) => "OpenShop" === ss ? "shop" === Qs : "OpenLobbyLeaderboard" !== ss || "leaderboard" === Qs;
    let Ks = !1;
    const ls = ss => {
        ss !== Ks && (Ks = ss, Ts.k.oU(ws.b, (0, ws.e)()))
      },
      Fs = () => ((ss, Qs) => "shop" === ss && Qs ? "shop" : "leaderboard")((0, ws.e)().leaderboardButton, Ks)
  },
  9525: (ss, Qs, fs) => {
    fs.d(Qs, {
      $: () => Ms,
      A: () => cs,
      C: () => as,
      E: () => Bs,
      H: () => Hs,
      J: () => Ns,
      L: () => vs,
      O: () => ys,
      P: () => Zs,
      T: () => ns,
      X: () => As,
      cb: () => Os,
      d: () => ps,
      db: () => es,
      e: () => qs,
      f: () => Ls,
      gb: () => rs,
      hb: () => Ds,
      j: () => Ks,
      kb: () => Gs,
      l: () => hs,
      m: () => Cs,
      mb: () => xs,
      o: () => us,
      pb: () => ks,
      s: () => Is,
      u: () => Us,
      y: () => Fs,
      z: () => ls
    });
    var Ts = fs(9515),
      ws = fs(9495);
    const Ds = {
        min: 25,
        max: 500,
        step: 5
      },
      Ks = {
        min: 25,
        max: 100,
        step: 5
      },
      ls = {
        min: 0,
        max: .4,
        step: .01
      },
      Fs = {
        min: 25,
        max: 300,
        step: 5
      },
      vs = {
        min: .5,
        max: 6,
        step: .1
      },
      Us = (ss, Qs) => {
        if (!Number.isFinite(ss)) return Qs.min;
        const fs = Qs.min + Math.round((ss - Qs.min) / Qs.step) * Qs.step,
          Ts = Math.min(Qs.max, Math.max(Qs.min, fs));
        return Math.round(1e3 * Ts) / 1e3
      },
      Hs = ss => `${Math.round(ss)}%`,
      as = ss => Hs(100 * ss),
      Bs = ss => `${ss.toFixed(1)}\xd7`,
      Os = [{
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
      As = [{
        value: "exponential",
        labelKey: "controller:settingsCurveExponential"
      }, {
        value: "linear",
        labelKey: "controller:settingsCurveLinear"
      }, {
        value: "boost",
        labelKey: "controller:settingsCurveBoost"
      }],
      Ms = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "focus",
        labelKey: "controller:settingsMenuNavFocus"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      ys = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "slot",
        labelKey: "controller:settingsInventoryNavSlot"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      es = [{
        value: "wheel",
        labelKey: "controller:settingsQuickChatWheel"
      }, {
        value: "off",
        labelKey: "controller:settingsQuickChatOff"
      }],
      ns = [{
        value: "shop",
        labelKey: "controller:settingsLeaderboardButtonShop"
      }, {
        value: "leaderboard",
        labelKey: "controller:settingsLeaderboardButtonLeaderboard"
      }],
      Ns = [{
        value: "always",
        labelKey: "controller:settingsGyroAlways"
      }, {
        value: "aiming",
        labelKey: "controller:settingsGyroWhileAiming"
      }, {
        value: "button",
        labelKey: "controller:settingsGyroWhileButton"
      }],
      cs = [{
        value: "tapHold",
        labelKey: "controller:settingsEmoteButtonTapHold"
      }, {
        value: "wheel",
        labelKey: "controller:settingsEmoteButtonWheel"
      }],
      Gs = [{
        value: "toggle",
        labelKey: "controller:settingsSneakToggle"
      }, {
        value: "hold",
        labelKey: "controller:settingsSneakHold"
      }],
      Cs = [{
        value: "default",
        labelKey: "controller:settingsButtonRepeatDefault"
      }, {
        value: "slow",
        labelKey: "controller:settingsButtonRepeatSlow"
      }, {
        value: "off",
        labelKey: "controller:settingsButtonRepeatOff"
      }],
      ks = [{
        value: "short",
        labelKey: "controller:settingsTapHoldShort"
      }, {
        value: "medium",
        labelKey: "controller:settingsTapHoldMedium"
      }, {
        value: "long",
        labelKey: "controller:settingsTapHoldLong"
      }],
      hs = [{
        value: "hold",
        labelKey: "controller:settingsAttackHold"
      }, {
        value: "toggle",
        labelKey: "controller:settingsAttackToggle"
      }],
      Zs = {
        southpaw: "controller:settingsLayoutSouthpaw",
        triggersSwapped: "controller:settingsLayoutTriggersSwapped"
      },
      Ls = {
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
      ds = {
        gameplay: "controller:settingsGroupGameplay",
        menu: "controller:settingsGroupMenus",
        inventory: "controller:settingsGroupInventory",
        keyboard: "controller:settingsGroupKeyboard"
      },
      ts = [{
        kind: "fixed",
        stick: "move",
        labelKey: "controller:settingsActionMove"
      }, {
        kind: "fixed",
        stick: "look",
        labelKey: "controller:settingsActionLook"
      }],
      rs = Ts.e.map((ss => {
        let {
          group: Qs,
          actions: fs
        } = ss;
        const Ts = fs.map((ss => ({
          kind: "action",
          action: ss
        })));
        return {
          titleKey: ds[Qs],
          rows: "gameplay" === Qs ? [...ts, ...Ts] : Ts
        }
      })),
      us = ws.bb.filter((ss => "Home" !== ss)),
      Is = 1e4;
    class ps {
      constructor(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
        this.cancelButton = ss, this.openButton = Qs, this.accepts = fs, this.startMs = null, this.ignoredUntilMs = new Map, this.cancelDownAtMs = null
      }
      update(ss, Qs) {
        var fs;
        this.updateIgnored(ss, Qs);
        const Ts = Qs - (null !== (fs = this.startMs) && void 0 !== fs ? fs : Qs) >= 250;
        for (const ws of us)
          if (ws !== this.cancelButton && Ts && !this.ignoredUntilMs.has(ws) && ss.wasPressed(ws) && this.accepts(ws)) return {
            kind: "bind",
            button: ws
          };
        if (this.ignoredUntilMs.has(this.cancelButton)) return null;
        if (ss.wasPressed(this.cancelButton)) {
          if (!this.accepts(this.cancelButton)) return {
            kind: "cancel"
          };
          this.cancelDownAtMs = Qs
        }
        return null === this.cancelDownAtMs ? null : ss.isHeld(this.cancelButton) && Qs - this.cancelDownAtMs >= 700 ? (this.cancelDownAtMs = null, {
          kind: "bind",
          button: this.cancelButton
        }) : ss.wasReleased(this.cancelButton) ? (this.cancelDownAtMs = null, {
          kind: "cancel"
        }) : null
      }
      getBindHoldProgress(ss) {
        return null === this.cancelDownAtMs ? 0 : Math.min(1, (ss - this.cancelDownAtMs) / 700)
      }
      updateIgnored(ss, Qs) {
        if (null === this.startMs) {
          this.startMs = Qs;
          for (const Qs of us) ss.isDown(Qs) && this.ignoredUntilMs.set(Qs, 1 / 0);
          this.openButton && !this.ignoredUntilMs.has(this.openButton) && this.ignoredUntilMs.set(this.openButton, Qs + 250)
        }
        for (const [fs, Ts] of this.ignoredUntilMs) {
          const ws = ss.isDown(fs);
          Ts === 1 / 0 ? ws || fs !== this.openButton ? ws || this.ignoredUntilMs.delete(fs) : this.ignoredUntilMs.set(fs, Qs + 250) : Qs >= Ts ? this.ignoredUntilMs.delete(fs) : ws && this.ignoredUntilMs.set(fs, 1 / 0)
        }
      }
    }
    const xs = 6e3;
    class qs {
      constructor() {
        this.downAtMs = null, this.pressesAtMs = []
      }
      update(ss, Qs) {
        let {
          pressed: fs,
          Vl: Ts
        } = ss;
        if (fs) {
          const ss = this.pressesAtMs.at(-1);
          if (this.pressesAtMs = void 0 !== ss && Qs - ss < 1500 ? [...this.pressesAtMs, Qs] : [Qs], this.pressesAtMs.length >= 3) return 1
        }
        return Ts ? (this.downAtMs ??= Qs, Math.min(1, (Qs - this.downAtMs) / 1500)) : (this.downAtMs = null, 0)
      }
    }
  },
  10086: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ds,
      g: () => ws
    });
    let Ts = null;
    const ws = function(ss) {
        const Qs = {
          cycle: ss,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Ts = Qs, () => {
          Ts === Qs && (Ts = null)
        }
      },
      Ds = () => {
        var ss;
        return null !== (ss = Ts) && void 0 !== ss && ss.canCycle() ? Ts.cycle : null
      }
  },
  6148: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ds,
      i: () => Ks
    });
    var Ts = fs(53);
    const ws = new WeakMap,
      Ds = ss => {
        var Qs;
        const fs = ss.closest("[data-pad-slider]");
        return fs && null !== (Qs = ws.get(fs)) && void 0 !== Qs ? Qs : null
      },
      Ks = (ss, Qs) => {
        const fs = (0, Ts.useRef)(Qs);
        fs.current = Qs, (0, Ts.useEffect)((() => {
          if (ss.current) return ((ss, Qs) => (ws.set(ss, Qs), () => {
            ws.get(ss) === Qs && ws.delete(ss)
          }))(ss.current, {
            adjust: ss => {
              fs.current.adjust(ss)
            },
            setFraction: ss => {
              fs.current.setFraction(ss)
            },
            endDrag: () => {
              fs.current.endDrag()
            }
          })
        }), [ss])
      }
  },
  10195: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => ws,
      g: () => Ks,
      k: () => Ds,
      l: () => Ts,
      m: () => ls,
      o: () => vs,
      q: () => Us
    });
    const Ts = "controllerActionWheelOpen",
      ws = "controllerActionWheelAim",
      Ds = "controllerActionWheelCommit",
      Ks = "controllerActionWheelClose",
      ls = "controllerActionWheelPick";
    let Fs = !1;
    const vs = () => Fs,
      Us = ss => {
        Fs = ss
      }
  },
  10193: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ds,
      c: () => ws
    });
    let Ts = 0;
    const ws = () => {
        Ts++
      },
      Ds = () => Ts
  },
  10077: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Fs,
      e: () => ws,
      g: () => Ks,
      i: () => Ds,
      j: () => Ts,
      l: () => vs
    });
    const Ts = "controllerQuickChatWheelOpen",
      ws = "controllerQuickChatWheelAim",
      Ds = "controllerQuickChatWheelCommit",
      Ks = "controllerQuickChatWheelClose";
    let ls = !1;
    const Fs = () => ls,
      vs = ss => {
        ls = ss
      }
  },
  10099: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ds,
      c: () => ws
    });
    var Ts = fs(28);
    const ws = "localBlockBroken";

    function Ds() {
      return {
        onPlayerChangeBlock(ss, Qs, fs, Ds, Ks, ls) {
          "Air" === ls && Ts.k.oU(ws)
        }
      }
    }
  },
  10092: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => ws
    });
    var Ts = fs(1328);

    function ws(ss, Qs) {
      var fs, ws;
      try {
        const fs = (0, Ts.d)();
        if ("function" === typeof fs) {
          const Ts = new fs(ss, Qs);
          if (Ts.type === ss) return Ts
        }
      } catch {}
      const Ds = document.createEvent("Event");
      return Ds.initEvent(ss, null !== (fs = null === Qs || void 0 === Qs ? void 0 : Qs.bubbles) && void 0 !== fs && fs, null !== (ws = null === Qs || void 0 === Qs ? void 0 : Qs.cancelable) && void 0 !== ws && ws), Ds
    }
  },
  10150: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ks
    });
    var Ts = fs(10155),
      ws = fs(641),
      Ds = fs(128);

    function Ks(ss) {
      var Qs, fs;
      if ((0, ws.O)(ss)) return !0;
      const Ks = null !== (Qs = null === (fs = Ds.siteUsedData[Ds.siteUsed]) || void 0 === fs ? void 0 : fs.adConfig.showRewardedAds) && void 0 !== Qs && Qs;
      for (const ws in ss) {
        const Qs = ss[ws];
        if (null !== Qs && void 0 !== Qs && Qs.items)
          for (const ss in Qs.items)
            if ((0, Ts.l)(Qs.items[ss], Ks)) return !1
      }
      return !0
    }
  },
  10200: () => {},
  9563: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/A.926fb88933484dfbde14.svg"
  },
  9572: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/B.9f5ec099f78f84e44427.svg"
  },
  9581: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  9588: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  9597: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/LB.3a20b15927b55d5d8b60.svg"
  },
  9601: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  9607: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/LT.9fdc5e69011b9d41f50a.svg"
  },
  9611: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  9616: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  9623: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Menu.c903a662eb685211e52e.svg"
  },
  9625: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/RB.bba470ddb76ceec5d168.svg"
  },
  9631: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  9640: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/RT.e5a9fbcc3c79550111ca.svg"
  },
  9647: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  9656: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  9661: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  9666: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/View.0c9378b5d720a636d50d.svg"
  },
  9668: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/X.c9377519af94e6dce1d7.svg"
  },
  9677: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Y.62d8c17731dd2e172426.svg"
  },
  9685: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/A.958a6de9474f8d0c9caf.svg"
  },
  9691: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/B.d05958bfa88a1162b47a.svg"
  },
  9694: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Down.db68fb3980768eb54671.svg"
  },
  9697: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  9703: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/LB.37a3c5128c958ec2a0c2.svg"
  },
  9709: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/LS.15b0cc5bf3f2fe7bbd8b.svg"
  },
  9718: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/LT.5412ae5222c69f8c833f.svg"
  },
  9725: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Left.4457b2895ce94a5df32e.svg"
  },
  9730: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  9736: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Menu.1e8427f8133c9d456c53.svg"
  },
  9745: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/RB.c96c4aa2590209e930c7.svg"
  },
  9751: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/RS.8d70d147cf1ab136e845.svg"
  },
  9753: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/RT.1e4691bb5a7c049693df.svg"
  },
  9762: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Right.a1e101413040c540b879.svg"
  },
  9768: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  9777: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Up.7544a65ad4f611a55775.svg"
  },
  9786: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/View.003cae39de89cae0b9d8.svg"
  },
  9788: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/X.d88b6e62dd8fb4bda32a.svg"
  },
  9790: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Y.428d3e70775877892f82.svg"
  },
  9799: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  9806: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  9812: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  9819: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Home.ea8b009cfa9562aa644e.svg"
  },
  9828: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/LB.f283d355d22fc107d6d6.svg"
  },
  9834: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  9838: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/LT.13e66c122e7ee04bb876.svg"
  },
  9843: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  9845: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  9854: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Menu.90fc4e918900eb5062a0.svg"
  },
  9858: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/RB.918a7f16dc054d96b6f3.svg"
  },
  9865: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  9874: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/RT.a0523211130959598bed.svg"
  },
  9878: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  9883: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  9886: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  9894: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/View.0bc952e292c28c3baac2.svg"
  },
  9896: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  9901: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  },
  9904: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  9913: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  9921: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  9929: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Home.8898f76b20962fe52ab7.svg"
  },
  9938: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/LB.689ba3703ae248f2e4cc.svg"
  },
  9943: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  9948: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/LT.9c2d10d335ab5c590525.svg"
  },
  9955: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  9958: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  9963: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Menu.9e485791ea97009871ca.svg"
  },
  9969: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/RB.7ee5ce48dd551f993f80.svg"
  },
  9973: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  9978: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/RT.903ecadc55a9e9e00f07.svg"
  },
  9986: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  9994: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  9998: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  1e4: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/View.3c5eeb34f0413bde4a65.svg"
  },
  10004: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  10006: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);