export const id = 37;
export const ids = [37];
export const modules = {
  10264: (ss, ds, xs) => {
    var fs = {
      "./nintendo/A.svg": 10269,
      "./nintendo/B.svg": 10278,
      "./nintendo/Down.svg": 10287,
      "./nintendo/Home.svg": 10295,
      "./nintendo/LB.svg": 10303,
      "./nintendo/LS.svg": 10310,
      "./nintendo/LT.svg": 10314,
      "./nintendo/Left.svg": 10316,
      "./nintendo/LeftStick.svg": 10318,
      "./nintendo/Menu.svg": 10324,
      "./nintendo/RB.svg": 10333,
      "./nintendo/RS.svg": 10337,
      "./nintendo/RT.svg": 10344,
      "./nintendo/Right.svg": 10350,
      "./nintendo/RightStick.svg": 10355,
      "./nintendo/Up.svg": 10359,
      "./nintendo/View.svg": 10364,
      "./nintendo/X.svg": 10373,
      "./nintendo/Y.svg": 10378,
      "./playstation/A.svg": 10383,
      "./playstation/B.svg": 10389,
      "./playstation/Down.svg": 10398,
      "./playstation/Home.svg": 10405,
      "./playstation/LB.svg": 10411,
      "./playstation/LS.svg": 10419,
      "./playstation/LT.svg": 10427,
      "./playstation/Left.svg": 10436,
      "./playstation/LeftStick.svg": 10442,
      "./playstation/Menu.svg": 10446,
      "./playstation/RB.svg": 10453,
      "./playstation/RS.svg": 10459,
      "./playstation/RT.svg": 10465,
      "./playstation/Right.svg": 10474,
      "./playstation/RightStick.svg": 10476,
      "./playstation/Up.svg": 10483,
      "./playstation/View.svg": 10492,
      "./playstation/X.svg": 10499,
      "./playstation/Y.svg": 10504,
      "./steamdeck/A.svg": 10509,
      "./steamdeck/B.svg": 10513,
      "./steamdeck/Down.svg": 10517,
      "./steamdeck/Home.svg": 10519,
      "./steamdeck/LB.svg": 10523,
      "./steamdeck/LS.svg": 10531,
      "./steamdeck/LT.svg": 10539,
      "./steamdeck/Left.svg": 10541,
      "./steamdeck/LeftStick.svg": 10546,
      "./steamdeck/Menu.svg": 10555,
      "./steamdeck/RB.svg": 10560,
      "./steamdeck/RS.svg": 10567,
      "./steamdeck/RT.svg": 10572,
      "./steamdeck/Right.svg": 10575,
      "./steamdeck/RightStick.svg": 10579,
      "./steamdeck/Up.svg": 10586,
      "./steamdeck/View.svg": 10592,
      "./steamdeck/X.svg": 10596,
      "./steamdeck/Y.svg": 10603,
      "./xbox/A.svg": 10606,
      "./xbox/B.svg": 10613,
      "./xbox/Down.svg": 10618,
      "./xbox/Home.svg": 10622,
      "./xbox/LB.svg": 10628,
      "./xbox/LS.svg": 10631,
      "./xbox/LT.svg": 10636,
      "./xbox/Left.svg": 10640,
      "./xbox/LeftStick.svg": 10648,
      "./xbox/Menu.svg": 10652,
      "./xbox/RB.svg": 10659,
      "./xbox/RS.svg": 10668,
      "./xbox/RT.svg": 10672,
      "./xbox/Right.svg": 10679,
      "./xbox/RightStick.svg": 10685,
      "./xbox/Up.svg": 10687,
      "./xbox/View.svg": 10694,
      "./xbox/X.svg": 10697,
      "./xbox/Y.svg": 10706
    };

    function Bs(ss) {
      var ds = Gs(ss);
      return xs(ds)
    }

    function Gs(ss) {
      if (!xs.o(fs, ss)) {
        var ds = new Error("Cannot find module '" + ss + "'");
        throw ds.code = "MODULE_NOT_FOUND", ds
      }
      return fs[ss]
    }
    Bs.keys = function() {
      return Object.keys(fs)
    }, Bs.resolve = Gs, ss.exports = Bs, Bs.id = 10264
  },
  10854: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ts,
      g: () => cs,
      i: () => Hs
    });
    var fs = xs(66),
      Bs = xs(5948),
      Gs = xs(1331),
      Ys = xs(1765),
      Xs = xs(19),
      rs = xs(5297),
      Es = xs(3505),
      qs = xs(776),
      Ns = xs(4029),
      Ks = xs(2367),
      ws = xs(2421),
      Ls = xs(1418),
      Vs = xs(16),
      Fs = xs(1956),
      is = xs(1311),
      Os = xs.n(is),
      ps = xs(10860),
      us = xs(10862),
      gs = xs(10865),
      es = xs(10782),
      Rs = xs(10872),
      Ss = xs(4387),
      bs = (xs(10874), xs(1518));
    let Ws = null;

    function cs() {
      return null !== Ws
    }

    function Hs() {
      return "pad" === Ws
    }

    function vs() {
      return "inGame" === Vs.c.get("gameState") && !(0, Fs.s)()
    }

    function Us(ss) {
      return (0, us.q)(ss, qs.m, us.g, us.h, us.i)
    }
    const Ts = (0, fs.memo)((function() {
      const {
        t: ss
      } = (0, Ls.I)(), {
        userContext: ds
      } = (0, Gs.d)(), [xs, Vs] = (0, fs.useState)(null), [is, cs] = (0, fs.useState)(null), Hs = (0, fs.useRef)(null), Ts = (0, fs.useCallback)((ss => {
        Hs.current = ss, cs(ss)
      }), []), ys = (0, fs.useRef)(0), Zs = (0, fs.useRef)(null), Cs = (0, fs.useRef)({
        x: 0,
        y: 0
      }), [As, zs] = (0, fs.useState)(0), as = (0, fs.useMemo)((() => function(ss) {
        const ds = [];
        for (let fs = 0; fs < qs.m; fs++) {
          var xs;
          ds.push(null !== (xs = ss[fs]) && void 0 !== xs ? xs : null)
        }
        return ds
      }((0, Ns.e)(ds.getPlayerCosmetics().emote))), [ds, As]);
      (0, ws.d)("cosmeticsUpdated", (ss => {
        ss.some((ss => ss.local && "emote" === ss.pj)) && zs((ss => ss + 1))
      }));
      const ls = (0, fs.useRef)(!1),
        os = (0, fs.useCallback)((function(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          "pad" === ss && (0, gs.c)(), ls.current = ds, Cs.current = {
            x: 0,
            y: 0
          }, Ts(null), Vs(ss)
        }), [Ts]),
        ms = (0, fs.useCallback)((() => {
          Vs(null), Ts(null), Cs.current = {
            x: 0,
            y: 0
          }
        }), [Ts]),
        Is = (0, fs.useCallback)((ss => {
          if (Date.now() < ys.current) return;
          const ds = (0, Es.l)(ss),
            xs = !!ds.holdUntilMove,
            fs = xs ? 600 : Math.ceil(1e3 * ds.animation.animation_length / Es.e) + 200;
          ys.current = Date.now() + fs, Zs.current = ss, Ks.gameBridge.send("playEmote", ss), Ks.gameBridge.send("applyTemporaryThirdPerson", xs ? {} : {
            durationMs: fs
          })
        }), []);
      (0, Ys.e)("requestToggleEmoteWheel", (() => {
        null === xs ? vs() && os("click") : ms()
      })), (0, Ys.e)("requestEmoteWheelHoldOpen", (() => {
        null === xs && vs() && os((0, ps.d)() ? "hold" : "click")
      })), (0, Ys.e)("requestEmoteWheelPadOpen", (ss => {
        null !== xs || !vs() || (0, es.d)() || (0, Rs.t)() || os("pad", ss)
      })), (0, Ys.e)("requestEmoteRepeatLast", (() => {
        if (null !== xs || !vs() || (0, es.d)() || (0, Rs.t)()) return;
        const ss = Zs.current;
        null !== ss && as.includes(ss) ? Is(ss) : os("pad", !0)
      }));
      const Qs = () => {
        const ss = Hs.current,
          ds = null !== ss ? as[ss] : null;
        null !== ds && "pad" === xs && Date.now() < ys.current || (ms(), null !== ds && Is(ds))
      };
      (0, Ys.e)("emoteWheelPadAim", (ss => {
        if ("pad" !== xs) return;
        const ds = (0, us.x)(ss, qs.m, Hs.current);
        Ts(null !== ds && null !== as[ds] ? ds : null)
      })), (0, Ys.e)("requestEmoteWheelPadCommit", (ss => {
        "pad" !== xs || ss && ls.current || Qs()
      })), (0, Ys.e)("appManagerUpdated|activeInputDevice", (ss => {
        null !== xs && "pad" === xs !== ("gamepad" === ss) && ms()
      })), (0, fs.useLayoutEffect)((() => (Ws = xs, (0, rs.t)("emoteWheel", "pad" === xs), Xs.k.EE(rs.l), () => {
        Ws = null, (0, rs.t)("emoteWheel", !1), Xs.k.EE(rs.l)
      })), [xs]), (0, Ys.e)("requestEmoteWheelHoldRelease", (() => {
        "hold" === xs && Qs()
      })), (0, Ys.e)("requestEmoteWheelClose", (() => {
        null !== xs && ms()
      })), (0, Ys.e)("appManagerUpdated|gameState", (ss => {
        "inGame" !== ss && ms()
      }));
      const ks = () => {
        (0, Fs.s)() && ms()
      };
      if ((0, Ys.e)("appManagerUpdated|openEverythingMenuName", ks), (0, Ys.e)("appManagerUpdated|openInGameMenuName", ks), (0, Ys.e)("pointerLockUpdate", (ss => {
          ss || "hold" !== xs || ms()
        })), (0, fs.useEffect)((() => {
          if (null === xs) return;
          const ss = ss => {
            "Escape" === ss.key && (ss.stopImmediatePropagation(), ss.preventDefault(), ms())
          };
          return document.addEventListener("keydown", ss, !0), () => {
            document.removeEventListener("keydown", ss, !0)
          }
        }), [xs, ms]), (0, Bs.c)(!0, "click" === xs, "EmoteWheelOverlay"), (0, fs.useEffect)((() => {
          if ("hold" === xs) return Ks.gameBridge.send("holdEmoteWheel", !0), () => {
            Ks.gameBridge.send("holdEmoteWheel", !1)
          }
        }), [xs]), (0, fs.useEffect)((() => {
          if ("hold" !== xs) return;
          const ss = parseFloat(window.getComputedStyle(document.documentElement).fontSize),
            ds = us.n * ss,
            fs = us.m * ss,
            Bs = ss => {
              let xs = Cs.current.x + ss.movementX,
                Bs = Cs.current.y + ss.movementY;
              const Gs = Math.hypot(xs, Bs);
              if (Gs > ds) {
                const ss = ds / Gs;
                xs *= ss, Bs *= ss
              }
              Cs.current = {
                x: xs,
                y: Bs
              }, Ts(function(ss, ds, xs, fs) {
                if (Math.hypot(ss, ds) < xs) return null;
                const Bs = (0, us.r)(ss, ds, qs.m);
                return null === fs[Bs] ? null : Bs
              }(xs, Bs, fs, as))
            };
          return document.addEventListener("mousemove", Bs), () => {
            document.removeEventListener("mousemove", Bs)
          }
        }), [xs, as, Ts]), null === xs) return null;
      const Ps = "hold" === xs || "pad" === xs,
        ns = null !== is ? as[is] : null,
        Ms = null !== ns ? (0, Es.l)(ns).displayName : ss("emotes:pickEmote");
      return (0, bs.jsx)("div", {
        className: Os()("EmoteWheelOverlay", {
          EmoteWheelOverlayPad: "pad" === xs
        }),
        onMouseDown: ss => {
          ss.target === ss.currentTarget && ms()
        },
        children: (0, bs.jsxs)("div", {
          className: "EmoteWheel",
          style: {
            width: 2 * us.n + "rem",
            height: 2 * us.n + "rem"
          },
          children: [(0, bs.jsxs)("svg", {
            className: "EmoteWheelSvg",
            viewBox: `0 0 ${us.k} ${us.k}`,
            children: [as.map(((ds, xs) => {
              const fs = null !== ds,
                Bs = Ps && xs === is;
              return (0, bs.jsx)("path", {
                d: Us(xs),
                className: Os()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: Bs,
                  EmoteWheelWedgeDisabled: !fs
                }),
                onClick: ss => {
                  ss.stopPropagation(), null !== ds && (ss => {
                    ms(), Is(ss)
                  })(ds)
                },
                "aria-label": null !== ds ? (0, Es.l)(ds).displayName : ss("emotes:emptySlot")
              }, xs)
            })), (0, bs.jsx)("circle", {
              className: "EmoteWheelOuterRing",
              cx: us.g,
              cy: us.g,
              r: us.i
            }), (0, bs.jsx)("circle", {
              className: "EmoteWheelInnerRing",
              cx: us.g,
              cy: us.g,
              r: us.h
            }), Ps && null !== is && (0, bs.jsx)("path", {
              className: "EmoteWheelWedgeOutline",
              d: Us(is)
            })]
          }), as.map(((ss, ds) => {
            const xs = null !== ss,
              fs = Ps && ds === is,
              Bs = (0, us.v)(ds, qs.m),
              Gs = us.e * Math.cos(Bs),
              Ys = us.e * Math.sin(Bs);
            return (0, bs.jsx)("div", {
              className: Os()("EmoteWheelSlotIcon", {
                EmoteWheelSlotIconHighlighted: fs,
                EmoteWheelSlotIconDisabled: !xs
              }),
              style: {
                left: `calc(50% + ${Gs}rem)`,
                top: `calc(50% + ${Ys}rem)`,
                backgroundImage: xs ? `url(${(0,Ss.e)("emote",ss)})` : void 0
              },
              "aria-hidden": !0
            }, ds)
          })), (0, bs.jsx)("div", {
            className: "EmoteWheelHint SmallTextBold",
            children: Ms
          })]
        })
      })
    }))
  },
  6799: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ls,
      i: () => us,
      l: () => Vs,
      o: () => ps
    });
    var fs = xs(66),
      Bs = xs(6802),
      Gs = xs(5695),
      Ys = xs(1646),
      Xs = xs(4846),
      rs = xs(1311),
      Es = xs.n(rs),
      qs = xs(1636),
      Ns = xs(2102),
      Ks = xs(6824),
      ws = xs(1518);

    function Ls(ss) {
      let {
        label: ds,
        onClick: xs,
        checked: fs,
        circleInfoText: Bs,
        className: Xs,
        disabled: rs,
        note: qs
      } = ss;
      return (0, ws.jsxs)("div", {
        "aria-disabled": rs || void 0,
        "data-pad-focusable": !0,
        className: Es()("SettingBox CheckboxContainer", {
          [Xs]: Xs,
          SettingBoxDisabled: rs
        }),
        onClick: () => {
          rs || xs(!fs)
        },
        children: [(0, ws.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, ws.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, ws.jsx)(Gs.e, {
              className: "SettingsCheckbox",
              checked: fs,
              disabled: rs,
              onChange: () => {}
            })
          }), (0, ws.jsxs)("div", {
            className: "CheckboxText",
            children: [ds, Bs && (0, ws.jsx)("span", {
              onClick: ss => ss.stopPropagation(),
              children: (0, ws.jsx)(Ys.b, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: Bs
              })
            })]
          })]
        }), qs && (0, ws.jsx)("div", {
          className: "SettingNote",
          children: qs
        })]
      })
    }

    function Vs(ss) {
      let {
        name: ds,
        onChange: xs,
        min: Bs,
        max: Gs,
        step: Xs,
        initValue: rs,
        circleInfoText: qs,
        format: Ns,
        className: Ks,
        padStep: Ls,
        disabled: Vs = !1,
        selectableMax: Fs,
        cappedNote: is,
        note: ps,
        onChangeComplete: us,
        labelAction: gs
      } = ss;
      const [es, Rs] = (0, fs.useState)(rs), Ss = (0, fs.useRef)(rs);
      (0, fs.useEffect)((() => {
        Ss.current = rs, Rs(rs)
      }), [rs]);
      const bs = void 0 !== Fs && Fs < Gs,
        Ws = bs ? {
          "--slider-selectable": (Fs - Bs) / (Gs - Bs)
        } : void 0,
        cs = bs && is ? is : ps,
        Hs = (0, ws.jsxs)("div", {
          className: "SliderText",
          children: [`${ds}: ${Ns?Ns(es):es}`, qs && (0, ws.jsx)(Ys.b, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: qs
          })]
        });
      return (0, ws.jsxs)("div", {
        className: Es()("SettingBox SettingsSliderDiv", {
          [Ks]: Ks,
          SettingBoxDisabled: Vs,
          SliderCapped: bs
        }),
        style: Ws,
        children: [void 0 === gs && Hs, void 0 !== gs && (0, ws.jsxs)("div", {
          className: "SliderHeader",
          children: [Hs, gs]
        }), (0, ws.jsx)("div", {
          className: "SliderDiv",
          children: (0, ws.jsx)(Os, {
            value: es,
            min: Bs,
            max: Gs,
            step: Xs,
            onChange: ss => {
              if (bs && ss >= Fs && es === Fs) return;
              const ds = bs ? Math.min(ss, Fs) : ss;
              Ss.current = ds, Rs(ds), xs(ds)
            },
            onChangeComplete: us && (() => {
              us(Ss.current)
            }),
            format: Ns,
            padStep: Ls,
            disabled: Vs
          })
        }), cs && (0, ws.jsx)("div", {
          className: "SettingNote",
          children: cs
        })]
      })
    }
    const Fs = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function is(ss) {
      var ds;
      return (null !== (ds = String(ss).split(".")[1]) && void 0 !== ds ? ds : "").length
    }

    function Os(ss) {
      let {
        value: ds,
        min: xs,
        max: Gs,
        step: Ys,
        onChange: Xs,
        orientation: rs,
        reverse: Es,
        setIsChanging: qs,
        tooltip: Ns,
        labels: Ls,
        handleLabel: Vs,
        format: Os,
        onChangeStart: ps,
        onChangeComplete: us,
        padStep: gs,
        disabled: es = !1
      } = ss;
      const Rs = (0, fs.useRef)(null),
        Ss = (0, fs.useRef)(null);
      (0, fs.useLayoutEffect)((() => {
        var ss, ds, xs;
        const fs = null !== (ss = null === (ds = Rs.current) || void 0 === ds ? void 0 : ds.querySelector(".rangeslider")) && void 0 !== ss ? ss : null;
        null === fs || void 0 === fs || fs.setAttribute("data-pad-slider", ""), null === fs || void 0 === fs || fs.setAttribute("data-pad-focusable", ""), null === fs || void 0 === fs || null === (xs = fs.querySelector(".rangeslider__handle")) || void 0 === xs || xs.setAttribute("data-pad-slider-handle", ""), Ss.current = fs
      }), []), (0, fs.useLayoutEffect)((() => {
        var ss, ds;
        es ? null === (ss = Ss.current) || void 0 === ss || ss.setAttribute("aria-disabled", "true") : null === (ds = Ss.current) || void 0 === ds || ds.removeAttribute("aria-disabled")
      }), [es]);
      const bs = Math.max(is(Ys), is(xs)),
        Ws = ss => {
          if (ss >= Gs) return Gs;
          if (ss <= xs) return xs;
          const ds = Number((Math.round((ss - xs) / Ys) * Ys + xs).toFixed(bs));
          return Math.min(Gs, Math.max(xs, ds))
        },
        cs = (0, fs.useRef)(us);
      cs.current = us, (0, fs.useEffect)((() => {
        const ss = Rs.current;
        if (!ss) return;
        const ds = ss => {
          var ds;
          Fs.has(ss.key) && (null === (ds = cs.current) || void 0 === ds || ds.call(cs))
        };
        return ss.addEventListener("keyup", ds), () => {
          ss.removeEventListener("keyup", ds)
        }
      }), []);
      const Hs = (0, fs.useRef)(null),
        vs = (0, fs.useRef)((() => {}));
      vs.current = () => {
        null === qs || void 0 === qs || qs(!1), null === us || void 0 === us || us()
      }, (0, fs.useLayoutEffect)((() => {
        const ss = Hs.current,
          ds = Rs.current;
        let xs = !1;
        const fs = () => {
            ss.state.active && ss.handleEnd()
          },
          Bs = ss => {
            xs = Array.from(ss.touches).some((ss => ss.target instanceof Node && ds.contains(ss.target))), "touchcancel" !== ss.type || xs || fs()
          },
          Gs = () => {
            xs || document.hasFocus() || fs()
          },
          Ys = ss => {
            xs || ss.buttons !== 1 << [0, 2, 1][ss.button] || fs()
          };
        return ds.addEventListener("touchstart", Bs, !0), ds.addEventListener("touchend", Bs, !0), ds.addEventListener("touchcancel", Bs, !0), window.addEventListener("blur", Gs), document.addEventListener("mousedown", Ys, !0), () => {
          ds.removeEventListener("touchstart", Bs, !0), ds.removeEventListener("touchend", Bs, !0), ds.removeEventListener("touchcancel", Bs, !0), window.removeEventListener("blur", Gs), document.removeEventListener("mousedown", Ys, !0), document.removeEventListener("mousemove", ss.handleDrag), document.removeEventListener("mouseup", ss.handleEnd), ss.state.active && vs.current()
        }
      }), []);
      const Us = (0, fs.useRef)(!1);
      return (0, Ks.f)(Ss, {
        adjust: ss => {
          if (es) return;
          const fs = null !== gs && void 0 !== gs ? gs : Math.max(Ys, Math.round((Gs - xs) / 20 / Ys) * Ys),
            Bs = Ws(ds + ss * fs * (Es ? -1 : 1));
          Bs !== ds && (null === ps || void 0 === ps || ps(), Xs(Bs), null === us || void 0 === us || us())
        },
        setFraction: ss => {
          if (es) return;
          const fs = Ws(xs + (Es ? 1 - ss : ss) * (Gs - xs));
          fs !== ds && (Us.current || (Us.current = !0, null === ps || void 0 === ps || ps()), Xs(fs))
        },
        endDrag: () => {
          Us.current && (Us.current = !1, null === us || void 0 === us || us())
        }
      }), (0, ws.jsx)("div", {
        ref: Rs,
        style: {
          display: "contents"
        },
        children: (0, ws.jsx)(Bs.b, {
          ref: Hs,
          value: ds,
          min: xs,
          max: Gs,
          step: Ys,
          onChange: (ss, ds) => {
            if ("keydown" !== ds.type) {
              if ("mousemove" === ds.type && 0 === ds.buttons) return void Hs.current.handleEnd();
              if (Hs.current.state.limit <= 0) return
            }
            Xs(Ws(ss))
          },
          orientation: rs,
          reverse: Es,
          tooltip: Ns,
          labels: Ls,
          handleLabel: Vs,
          format: Os,
          onChangeStart: () => {
            null === ps || void 0 === ps || ps(), null === qs || void 0 === qs || qs(!0)
          },
          onChangeComplete: () => {
            vs.current()
          }
        })
      })
    }
    async function ps() {
      const ss = qs.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await ss.getResult() && (0, Ns.reloadBloxd)()
    }

    function us(ss) {
      let {
        label: ds,
        options: xs,
        value: fs,
        onChange: Bs,
        circleInfoText: Gs
      } = ss;
      return (0, ws.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, ws.jsxs)("div", {
          className: "SliderText",
          children: [ds, Gs && (0, ws.jsx)(Ys.b, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Gs
          })]
        }), (0, ws.jsx)(Xs.d, {
          ariaLabel: ds,
          options: xs,
          value: fs,
          onChange: Bs
        })]
      })
    }
  },
  10800: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ys,
      h: () => Gs
    });
    var fs = xs(2342);
    const Bs = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      Gs = ss => "string" === typeof ss.icon && "" !== ss.icon && "string" === typeof ss.keycode && Bs.test(ss.keycode),
      Ys = ss => "Space" === ss ? "_" : fs.j[ss]
  },
  10860: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Bs
    });
    var fs = xs(16);

    function Bs() {
      return !fs.c.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  10862: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Gs,
      g: () => Xs,
      h: () => Es,
      i: () => rs,
      k: () => Ys,
      m: () => Bs,
      n: () => fs,
      q: () => Ls,
      r: () => Ns,
      v: () => qs,
      w: () => Ks,
      x: () => ws
    });
    const fs = 14,
      Bs = 6,
      Gs = (fs + Bs) / 2,
      Ys = 200,
      Xs = Ys / 2,
      rs = Ys / 2 - 1,
      Es = Bs / fs * (Ys / 2),
      qs = (ss, ds) => -Math.PI / 2 + 2 * ss * Math.PI / ds,
      Ns = (ss, ds, xs) => {
        const fs = 2 * Math.PI / xs;
        return (Math.round((Math.atan2(ds, ss) + Math.PI / 2) / fs) % xs + xs) % xs
      },
      Ks = .5,
      ws = (ss, ds, xs) => Math.hypot(ss.x, ss.y) < Ks ? xs : Ns(ss.x, ss.y, ds),
      Ls = (ss, ds, xs, fs, Bs) => {
        const Gs = Math.PI / ds,
          Ys = qs(ss, ds),
          Xs = Ys - Gs,
          rs = Ys + Gs,
          Es = (ss, ds) => `${xs+ss*Math.cos(ds)} ${xs+ss*Math.sin(ds)}`;
        return [`M ${Es(fs,Xs)}`, `L ${Es(Bs,Xs)}`, `A ${Bs} ${Bs} 0 0 1 ${Es(Bs,rs)}`, `L ${Es(fs,rs)}`, `A ${fs} ${fs} 0 0 0 ${Es(fs,Xs)}`, "Z"].join(" ")
      }
  },
  10886: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Ys
    });
    var fs = xs(66),
      Bs = xs(10831),
      Gs = xs(3847);

    function Ys() {
      const ss = (0, Gs.g)("shopInfo"),
        [, ds] = (0, fs.useState)((() => (0, Bs.b)(ss)));
      return (0, Gs.d)("shopInfo", (ss => {
        ds((0, Bs.b)(ss))
      })), !(0, Bs.b)(ss)
    }
  },
  10213: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ys,
      g: () => Bs,
      i: () => Gs,
      k: () => Ks,
      m: () => Ns,
      n: () => Es,
      p: () => Xs,
      t: () => fs,
      u: () => ws,
      v: () => Ls
    });
    const fs = ["menuConfirm", "menuBack", "menuTabPrevious", "menuTabNext", "menuPageUp", "menuPageDown", "menuSecondary", "menuToggleCursor"],
      Bs = [{
        group: "gameplay",
        actions: ["jump", "sneak", "sneakToggle", "zoom", "sprint", "attack", "use", "hotbarPrevious", "hotbarNext", "inventory", "actionButton", "perspective", "pickBlock", "drop", "emoteWheel", "chat", "pause", "leaderboard"]
      }, {
        group: "menu",
        actions: fs
      }, {
        group: "inventory",
        actions: ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryClose", "inventoryPanelPrevious", "inventoryPanelNext", "inventoryDrop", "inventoryHotbarSwap"]
      }, {
        group: "keyboard",
        actions: ["keyboardType", "keyboardBackspace", "keyboardSpace", "keyboardCaretLeft", "keyboardCaretRight", "keyboardShift", "keyboardSymbols", "keyboardSubmit", "keyboardClose", "keyboardChannel"]
      }],
      Gs = {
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
      Ys = [
        ["pickBlock", "perspective"],
        ["zoom", "sneakToggle"]
      ],
      Xs = ss => {
        var ds;
        return null !== (ds = Ys.find((ds => ds.includes(ss)))) && void 0 !== ds ? ds : [ss]
      },
      rs = Object.fromEntries(Bs.flatMap((ss => {
        let {
          group: ds,
          actions: xs
        } = ss;
        return xs.map((ss => [ss, ds]))
      }))),
      Es = ss => rs[ss],
      qs = {
        pause: ["menu"],
        leaderboard: ["menu"],
        inventory: ["menu"],
        menuPageUp: ["inventory"],
        menuPageDown: ["inventory"]
      },
      Ns = ss => {
        var ds;
        return [Es(ss), ...null !== (ds = qs[ss]) && void 0 !== ds ? ds : []]
      },
      Ks = new Set(["menu", "inventory", "keyboard"]),
      ws = {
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
      Ls = new Set(["forward", "backward", "left", "right"])
  },
  10209: (ss, ds, xs) => {
    xs.d(ds, {
      B: () => Ss,
      F: () => ps,
      G: () => Ws,
      H: () => qs,
      I: () => bs,
      M: () => vs,
      b: () => Os,
      d: () => gs,
      h: () => Ks,
      k: () => ws,
      o: () => Ts,
      r: () => Hs,
      u: () => cs,
      v: () => us,
      y: () => Us
    });
    var fs = xs(10213),
      Bs = xs(10216),
      Gs = xs(10197),
      Ys = xs(10237);
    const Xs = ss => {
        var ds, xs;
        return null !== (ds = null === (xs = fs.c.find((ds => {
          let [xs] = ds;
          return xs === ss
        }))) || void 0 === xs ? void 0 : xs[1]) && void 0 !== ds ? ds : ss
      },
      rs = (ss, ds) => {
        var xs;
        const Bs = Xs(ds);
        return null !== (xs = ss[Bs]) && void 0 !== xs ? xs : fs.i[Bs]
      },
      Es = new Map([
        ["menuConfirm", "menuBack"],
        ["inventoryPrimary", "inventoryClose"],
        ["keyboardType", "keyboardClose"]
      ].flatMap((ss => {
        let [ds, xs] = ss;
        return [
          [ds, xs],
          [xs, ds]
        ]
      }))),
      qs = (ss, ds) => null !== ss && void 0 !== ss ? ss : "nintendo" === ds,
      Ns = ss => qs((0, Bs.l)().swapConfirmBack, (0, Bs.m)()) && Es.get(ss) || ss,
      Ks = ss => rs((0, Bs.l)().bindings, Ns(ss)),
      ws = ss => fs.i[Xs(Ns(ss))],
      Ls = Object.keys(fs.i),
      Vs = ss => "gameplay" === (0, fs.n)(ss) ? ["gameplay"] : (0, fs.m)(ss),
      Fs = (ss, ds) => {
        const xs = Vs(ds);
        return Vs(ss).some((ss => xs.includes(ss)))
      },
      is = (ss, ds, xs) => {
        const Bs = rs(ss, ds),
          Ys = new Set((0, fs.p)(ds)),
          Es = [...Ys];
        for (let fs = Es.pop(); fs; fs = Es.pop())
          for (const ds of Ls) {
            const Gs = rs(ss, ds);
            Ys.has(ds) || Gs !== xs && Gs !== Bs || !Fs(fs, ds) || (Ys.add(ds), Es.push(ds))
          }
        const qs = {
          ...ss
        };
        for (const Ns of Ys) {
          const ds = rs(ss, Ns) === Bs ? xs : Bs,
            Ys = (0, fs.m)(Ns).some((ss => fs.k.has(ss)));
          if ((0, Gs.F)(ds) && Ys) return null;
          qs[Xs(Ns)] = ds
        }
        for (const Gs of Object.keys(qs)) qs[Gs] === fs.i[Gs] && delete qs[Gs];
        return qs
      },
      Os = (ss, ds) => null !== is((0, Bs.l)().bindings, Ns(ss), ds),
      ps = (ss, ds) => {
        if (Ks(ss) === ds) return !0;
        const xs = is((0, Bs.l)().bindings, Ns(ss), ds);
        return !!xs && ((0, Bs.o)({
          bindings: xs
        }), !0)
      },
      us = (ss, ds) => {
        const xs = (0, fs.p)(ds);
        return Ls.filter((ds => Xs(ds) === ds && !xs.includes(ds) && rs(ss, Ns(ds)) !== Ks(ds)))
      },
      gs = ["southpaw", "triggersSwapped"],
      es = {
        southpaw: {
          sprint: "RS",
          sneakToggle: "LS"
        },
        triggersSwapped: {
          attack: "LT",
          use: "RT"
        }
      },
      Rs = ss => Object.keys(es[ss]),
      Ss = (ss, ds) => "southpaw" === ss ? ds.swapSticks : Rs(ss).every((xs => rs(ds.bindings, xs) === es[ss][xs])),
      bs = (ss, ds) => {
        const xs = (0, Bs.l)();
        let Gs = xs.bindings;
        for (const Bs of Rs(ss)) {
          const xs = ds ? es[ss][Bs] : fs.i[Bs];
          if (Gs = is(Gs, Bs, xs), !Gs) return !1
        }
        return (0, Bs.o)({
          swapSticks: "southpaw" === ss ? ds : xs.swapSticks,
          bindings: Gs
        }), !0
      },
      Ws = () => {
        (0, Bs.o)({
          swapSticks: !1,
          bindings: {}
        })
      },
      cs = () => (0, Bs.l)().swapSticks ? "RightStick" : "LeftStick",
      Hs = () => (0, Bs.l)().swapSticks ? "LeftStick" : "RightStick",
      vs = ss => (0, Bs.l)().swapSticks && (0, Gs.F)(ss),
      Us = ss => vs(ss) ? cs() : Hs(),
      Ts = ss => {
        if (fs.v.has(ss)) return cs();
        const ds = fs.u[ss];
        return ds && ("leaderboard" !== ds || (0, Ys.f)(ss, (0, Ys.d)())) ? Ks(ds) : null
      }
  },
  10187: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      ControllerCategory: () => RG,
      ControllerGlyph: () => bf,
      ControllerRoot: () => eB,
      PadLobbyShortcuts: () => oB,
      PadSneakChip: () => vB,
      PadTooltip: () => TB,
      attachPressToContinue: () => tB,
      getBoundButton: () => qs.h,
      getControllerSettings: () => Ks.l,
      getGlyphForNoaAction: () => qs.o,
      getInventoryCursorState: () => bG,
      getMenuShortcutButton: () => nd,
      getPadGlyphIconName: () => WB,
      getPadGlyphIconUrl: () => cB,
      getPadRepeatTiming: () => Vs.g,
      handOverPadFocus: () => cG,
      hasActivePad: () => SG,
      isPadSteppingSlots: () => WG
    });
    const fs = JSON.parse('{"controller":{"inventoryTake":"Take","inventoryTakeHalf":"Take half","inventoryPlace":"Place","inventoryPlaceOne":"Place one","inventoryQuickMove":"Quick move","inventoryToHotbar":"To hotbar","inventoryPutBack":"Put back","inventoryHotbarSwap":"Swap with hotbar","inventorySwapHere":"Swap here","inventoryCancel":"Cancel","inventoryClose":"Close","inventoryDrop":"Drop (hold: stack)","inventorySelect":"Select","inventoryCraft":"Craft (hold to repeat)","inventoryCraftAll":"Craft all","inventoryChooseRecipe":"Choose","inventoryBackToRecipes":"Back to recipes","inventoryType":"Type","inventoryPanels":"Switch panel","inventoryCategory":"Category","inventoryPage":"Page","disconnected":"Controller disconnected","gameplayReload":"Reload","gameplayActionWheelHint":"(hold for more)","gameplaySneaking":"Sneaking","gameplayLoadFailedTitle":"Controller unavailable","gameplayLoadFailedSubtitle":"Reload the page to play with your controller.","gameplayDropStack":"Keep holding to drop the stack","gameplayAttackLatched":"Attacking","gameplayPickBlock":"Pick block","padButtonView":"View","padButtonMenu":"Menu","padButtonHome":"Home","padButtonCreate":"Create","padButtonOptions":"Options","padButtonDpadUp":"D-pad \u2191","padButtonDpadDown":"D-pad \u2193","padButtonDpadLeft":"D-pad \u2190","padButtonDpadRight":"D-pad \u2192","padButtonLeftStick":"L Stick","padButtonRightStick":"R Stick","settingsLook":"Look","settingsLookSensitivityX":"Look sensitivity (horizontal)","settingsLookSensitivityY":"Look sensitivity (vertical)","settingsAimLookSensitivity":"Look sensitivity while aiming (use held)","settingsInvertLookX":"Invert horizontal look","settingsInvertLookY":"Invert vertical look","settingsLookCurve":"Look curve","settingsLookCurveHint":"Steep gives finer aim near the centre, Linear turns at an even rate, and Boost turns faster when you hold the stick all the way.","settingsCurveExponential":"Steep","settingsCurveLinear":"Linear","settingsCurveBoost":"Boost","settingsLookDeadzone":"Look deadzone","settingsGyro":"Gyro aiming","settingsGyroToggle":"Aim by moving the controller","settingsGyroToggleInfo":"Turn and tilt the controller to aim, on top of the right stick.","settingsGyroTogglePhone":"Aim by moving your phone or tablet","settingsGyroToggleInfoPhone":"Turn and tilt your phone or tablet to aim, on top of the right stick.","settingsGyroUnsupported":"Gyro aiming needs Chrome or Edge.","settingsGyroBlocked":"Gyro aiming isn\'t available on this site.","settingsGyroPhoneNeedsController":"Connect a controller to aim by moving your phone or tablet.","settingsGyroSteamHint":"If Steam already turns your gyro into mouse movement, leave this off.","settingsGyroConnect":"Connect motion controller","settingsGyroConnectHint":"Works with DualSense, DualShock 4 and Switch controllers.","settingsGyroConnectNeedsClick":"Click Connect with your mouse: the browser asks before sharing a controller.","settingsGyroOpenFailed":"Another app is using the controller. Close apps such as Steam or DS4Windows, then try again.","settingsGyroConnected":"Aiming with {{name}}.","settingsGyroAllowMotion":"Allow motion sensor","settingsGyroAllowNeedsTap":"Tap Allow motion sensor on your screen to turn it on.","settingsGyroPhoneOn":"Aiming with this device\'s motion sensor.","settingsGyroPhoneWaiting":"Waiting for this device\'s motion sensor\u2026","settingsGyroPhoneNoSensor":"No motion sensor found on this device.","settingsGyroPhoneDenied":"Motion access is blocked. Allow it in your browser settings.","settingsGyroSensitivity":"Gyro sensitivity","settingsGyroActivation":"Gyro turns on","settingsGyroAlways":"Always","settingsGyroWhileAiming":"While aiming","settingsGyroWhileButton":"While holding a button","settingsGyroAimingHint":"Hold {{button}} to aim with motion.","settingsGyroButton":"Gyro button","settingsGyroButtonHint":"While gyro aiming is on, this button only turns the gyro on in game, so pick one you rarely use.","settingsMovement":"Movement","settingsMoveDeadzone":"Move deadzone","settingsAutoSprint":"Sprint at full tilt","settingsAutoSprintInfo":"Push the movement stick all the way to sprint.","settingsSneak":"Sneak","settingsSneakHold":"Hold","settingsSneakToggle":"Toggle","settingsButtons":"Buttons","settingsPromptFamily":"Button prompts","settingsPromptAuto":"Match my controller","settingsPromptXbox":"Xbox","settingsPromptPlayStation":"PlayStation","settingsPromptNintendo":"Nintendo","settingsPromptSteamDeck":"Steam Deck","settingsPromptGeneric":"Generic","settingsHideButtonHints":"Hide button hints","settingsVibration":"Vibration","settingsCursorSpeed":"Virtual cursor speed","settingsCursorMagnetism":"Cursor snaps onto buttons","settingsMenuBackToCategories":"Back returns to the category list first","settingsAccessibility":"Accessibility","settingsSwapConfirmBack":"Swap confirm and back","settingsSwapToast":"Select and Back have swapped buttons.","settingsLayoutRefusedToast":"This layout doesn\'t fit your current buttons. Reset them to use it.","settingsSwapConfirmBackInfo":"Select with the right face button and go back with the bottom one, in menus, the inventory and the on-screen keyboard. On by default for Nintendo controllers.","settingsButtonRepeat":"Button repeat","settingsButtonRepeatHint":"How a held button repeats in menus, sliders, the on-screen keyboard and crafting. Off acts once per press, and holding drop in game drops just one item.","settingsButtonRepeatDefault":"Default","settingsButtonRepeatSlow":"Slow (0.8 s, then 4 a second)","settingsButtonRepeatOff":"Off (once per press)","settingsTapHoldTime":"Tap/hold time","settingsTapHoldTimeHint":"How long to hold the chat, emote or action button to open its wheel, or the view button to change view where a tap picks a block. Dropping a whole stack takes 0.8, 1 or 1.3 s.","settingsTapHoldShort":"Short (0.25 s)","settingsTapHoldMedium":"Medium (0.5 s)","settingsTapHoldLong":"Long (0.8 s)","settingsEmoteButton":"Emote button","settingsEmoteButtonTapHoldHint":"Tap to repeat your last emote, or hold to open the emote wheel.","settingsEmoteButtonWheelHint":"Any press opens the emote wheel, with no hold to time. Pick with the stick, then select.","settingsEmoteButtonTapHold":"Tap repeats, hold opens wheel","settingsEmoteButtonWheel":"Opens the wheel","settingsAttackMode":"Attack / mine","settingsAttackHoldHint":"Hold attack to keep attacking or mining.","settingsAttackToggleHint":"Press attack once to keep attacking or mining, and again to stop.","settingsAttackHold":"Hold","settingsAttackToggle":"Toggle","settingsLargePointer":"Large pointer and focus","settingsLargePointerInfo":"A bigger menu cursor, thicker selection brackets and bigger button hints.","settingsRemap":"Remap buttons","settingsRemapHint":"Select an action, then press a button. If that button is taken, the two swap.","settingsLayoutSouthpaw":"Southpaw (move with the right stick)","settingsLayoutTriggersSwapped":"Triggers swapped (attack with the left trigger)","settingsCapturePrompt":"Press a button","settingsCaptureCancelHint":"Press {{button}} to cancel","settingsCaptureCancelOrBindHint":"Tap {{button}} to cancel, or hold it to choose it","settingsReset":"Reset","settingsSwapNotice":"{{action}} moved to {{button}}","settingsResetAll":"Reset all buttons and sticks","settingsGroupGameplay":"Movement & gameplay","settingsGroupMenus":"Menus","settingsGroupInventory":"Inventory","settingsGroupKeyboard":"On-screen keyboard","settingsActionMove":"Move","settingsActionLook":"Look around","settingsActionJump":"Jump","settingsActionSneak":"Sneak","settingsActionSneakToggle":"Toggle sneak","settingsActionZoom":"Zoom (hold)","settingsActionSprint":"Sprint","settingsActionAttack":"Attack / mine","settingsActionUse":"Use / place","settingsActionHotbarPrevious":"Previous hotbar slot","settingsActionHotbarNext":"Next hotbar slot","settingsActionInventory":"Inventory","settingsActionActionButton":"Game action","settingsActionPerspective":"Change view","settingsActionPickBlock":"Pick block (creative)","settingsActionDrop":"Drop item","settingsActionEmoteWheel":"Emotes","settingsActionChat":"Chat","settingsActionPause":"Pause menu","settingsActionLeaderboard":"Shop / leaderboard","settingsActionMenuConfirm":"Select","settingsActionMenuBack":"Back","settingsActionMenuTabPrevious":"Previous tab","settingsActionMenuTabNext":"Next tab","settingsActionMenuPageUp":"Page up","settingsActionMenuPageDown":"Page down","settingsActionMenuSecondary":"Secondary action","settingsActionMenuToggleCursor":"Switch to virtual cursor","settingsActionInventoryPrimary":"Pick up / place","settingsActionInventorySecondary":"Pick up half / place one","settingsActionInventoryQuickMove":"Quick move","settingsActionInventoryHotbarSwap":"Swap with hotbar slot","settingsActionInventoryClose":"Close","settingsActionInventoryPanelPrevious":"Previous panel","settingsActionInventoryPanelNext":"Next panel","settingsActionInventoryDrop":"Drop item","settingsActionKeyboardType":"Type key","settingsActionKeyboardBackspace":"Backspace","settingsActionKeyboardSpace":"Space","settingsActionKeyboardCaretLeft":"Move cursor left","settingsActionKeyboardCaretRight":"Move cursor right","settingsActionKeyboardShift":"Shift","settingsActionKeyboardSymbols":"Accents and symbols","settingsActionKeyboardSubmit":"Send","settingsActionKeyboardClose":"Close keyboard","settingsActionKeyboardChannel":"Chat channel","settingsAlternatives":"Try alternatives","settingsAlternativesHint":"Try each way of playing and keep the one that feels best.","settingsMenuNavigation":"Menu navigation","settingsMenuNavigationHint":"Steer a cursor with the stick and jump between buttons with the D-pad, or use just one.","settingsNavHybrid":"Cursor and D-pad","settingsMenuNavFocus":"Jump between buttons","settingsVirtualCursor":"Virtual cursor","settingsInventoryNavigation":"Inventory","settingsInventoryNavigationHint":"Steer a cursor with the stick and step slot by slot with the D-pad, or use just one.","settingsInventoryNavSlot":"Slot by slot","settingsQuickChat":"Hold chat button","settingsQuickChatHint":"Hold the chat button to pick a quick phrase. Tapping it still opens chat.","settingsQuickChatWheel":"Quick chat wheel","settingsQuickChatOff":"Off","settingsLeaderboardButton":"Shop / leaderboard button","settingsLeaderboardButtonHint":"Open the shop in one press in games that have one. The lobby leaderboard is still in the pause menu.","settingsLeaderboardButtonShop":"Shop, in games with one","settingsLeaderboardButtonLeaderboard":"Always the leaderboard","settingsTester":"Gamepad tester","settingsTesterNoPad":"Connect a gamepad and press any button to test it.","settingsTesterFamily":"Detected: {{family}}","settingsTesterHint":"Start a test to try every button and stick without moving through the menu.","settingsTesterStart":"Start test","settingsTesterStop":"Stop test","settingsTesterTesting":"Press anything to see it light up. To stop, hold {{button}} or press it three times.","settingsControlsNote":"Playing with a gamepad? Change its buttons and feel in Gamepad settings.","settingsOpenController":"Gamepad settings","keyboardSpace":"Space","keyboardSend":"Send","keyboardDone":"Done","keyboardTargetChat":"Chat","keyboardTargetSign":"Sign","keyboardTargetNameTag":"Name tag","keyboardTargetBook":"Book page","keyboardTargetBookTitle":"Book title","keyboardTargetText":"Text","quickChatPick":"Pick a phrase","actionWheelPick":"Pick an action","wheelReleaseToPick":"Release to pick","wheelClose":"Close","wheelChoose":"Choose","menusSelect":"Select","menusBack":"Back","menusClose":"Close","menusQuickChat":"Quick chat (hold)","menusSkipTutorial":"Skip tutorial","menusTabs":"Tabs","menusRows":"Rows","menusCursorMode":"Cursor","menusFocusMode":"Focus","menusClick":"Click","menusRightClick":"Right-click","menusScroll":"Scroll","menusFriends":"Friends","menusSearch":"Search","menusSettings":"Settings","menusLeaveGameTitle":"Leave the game?","menusLeaveGameLeave":"Leave","menusLeaveGameStay":"Stay","menusNotifications":"Notifications","menusLobby":"Lobby","menusShop":"Shop","menusTasks":"Tasks & leaderboards","menusInvite":"Invite friends","menusAdjust":"Adjust","menusFavourite":"Favourite","screensPressToContinue":"Press {{button}} to continue","screensPressToEnterGame":"Press {{button}} to enter game","screensEnterGame":"Enter game","screensBackToGames":"Back to games","tutorialMine":"Mine","tutorialPlace":"Place / Use","tutorialInventory":"Inventory","tutorialPause":"Pause","menusUseMouse":"Use a mouse or touch here"}}');
    var Bs = xs(1418),
      Gs = xs(1725),
      Ys = xs(10192),
      Xs = xs(88),
      rs = xs(16),
      Es = xs(19),
      qs = xs(10209),
      Ns = xs(10243),
      Ks = xs(10216),
      ws = xs(10250),
      Ls = xs(10197),
      Vs = xs(10716),
      Fs = xs(10722),
      is = xs(2017);
    const Os = (ss, ds, xs) => Math.max(ds, Math.min(xs, ss)),
      ps = ss => Math.min(ss.width, ss.height) / 720,
      us = ss => Math.max(.15, ss);
    class gs {
      constructor() {
        this.locked = !1
      }
      lock() {
        this.locked = !0
      }
      update(ss, ds) {
        const xs = Math.hypot(ss.x, ss.y) >= (ss => Math.max(.3, ss))(ds);
        return this.locked ? (this.locked = xs, !1) : xs
      }
    }
    const es = (ss, ds) => {
        const xs = Os(ds.dtMs, 0, 100),
          fs = xs / 1e3,
          Bs = ps(ds.viewport) * (ds.cursorSpeedPercent / 100),
          Gs = (0, Ls.i)(ds.stick, us(ds.moveDeadzone)),
          Ys = Math.hypot(Gs.x, Gs.y),
          Xs = ((ss, ds, xs) => {
            if (ds < .3) return 0;
            const fs = xs / 350;
            return ds >= .85 ? Math.min(1, ss + fs) : Math.max(0, ss - fs)
          })(ss.speedRamp, Ys, xs);
        let rs = ss.x,
          Es = ss.y;
        if (Ys > 0) {
          const ss = .45 + .55 * Xs,
            xs = ds.context.overInteractive ? .45 : 1,
            qs = 1400 * (ss => {
              const ds = Os(ss, 0, 1);
              return .3 * ds + .7 * ds * ds
            })(Ys) * Bs * ss * xs;
          rs += Gs.x / Ys * qs * fs, Es += Gs.y / Ys * qs * fs
        }
        const qs = Math.hypot(ds.dpad.x, ds.dpad.y);
        if (qs > 0) {
          const ss = 500 * Bs;
          rs += ds.dpad.x / qs * ss * fs, Es += ds.dpad.y / qs * ss * fs
        }
        const Ns = ds.context.magnetTarget;
        if (Ns && Ys < .3 && 0 === qs) {
          const ss = ((ss, ds, xs, fs, Bs) => {
            const Gs = ds.x - ss.x,
              Ys = ds.y - ss.y,
              Xs = Math.hypot(Gs, Ys);
            if (0 === Xs) return {
              x: 0,
              y: 0
            };
            const rs = Math.min(Xs, Bs * (1 - fs / .3));
            let Es = Gs / Xs * rs,
              qs = Ys / Xs * rs;
            if (fs > 0) {
              const ss = xs.x / fs,
                ds = xs.y / fs,
                Bs = Es * ss + qs * ds;
              Bs < 0 && (Es -= Bs * ss, qs -= Bs * ds)
            }
            return {
              x: Es,
              y: qs
            }
          })({
            x: rs,
            y: Es
          }, Ns, Gs, Ys, 120 * ps(ds.viewport) * fs);
          rs += ss.x, Es += ss.y
        }
        return {
          x: Os(rs, 0, Math.max(0, ds.viewport.width - 1)),
          y: Os(Es, 0, Math.max(0, ds.viewport.height - 1)),
          speedRamp: Xs
        }
      },
      Rs = ss => {
        const ds = (0, Ls.i)(ss, .2);
        return 0 !== ds.x || 0 !== ds.y
      },
      Ss = (ss, ds) => {
        const xs = (0, Ls.i)(ss, .2),
          fs = Math.hypot(xs.x, xs.y);
        if (0 === fs) return {
          x: 0,
          y: 0
        };
        const Bs = fs * fs * 1600,
          Gs = Os(ds, 0, 100) / 1e3;
        return {
          x: xs.x / fs * Bs * Gs,
          y: xs.y / fs * Bs * Gs
        }
      },
      bs = (ss, ds) => "y" === ds ? ss.scrollHeight > ss.clientHeight + 1 : ss.scrollWidth > ss.clientWidth + 1,
      Ws = (ss, ds) => {
        if (!bs(ss, ds)) return !1;
        const xs = getComputedStyle(ss),
          fs = "y" === ds ? xs.overflowY : xs.overflowX;
        return "auto" === fs || "scroll" === fs
      },
      cs = (ss, ds, xs) => {
        for (let Gs = ss instanceof HTMLElement ? ss : null !== (fs = null === ss || void 0 === ss ? void 0 : ss.parentElement) && void 0 !== fs ? fs : null; Gs; Gs = Gs.parentElement) {
          var fs;
          if (Ws(Gs, ds)) return Gs;
          if (Gs === xs) return null
        }
        if (xs) return null;
        const Bs = document.scrollingElement;
        return Bs instanceof HTMLElement && bs(Bs, ds) ? Bs : null
      },
      Hs = new WeakMap,
      vs = (ss, ds) => {
        const xs = performance.now(),
          fs = Hs.get(ss);
        if (fs && fs.axis === ds && xs - fs.atMs < 500 && (!fs.container || fs.container.isConnected)) return fs.container;
        const Bs = Us(ss, ds);
        return Hs.set(ss, {
          axis: ds,
          atMs: xs,
          container: Bs
        }), Bs
      },
      Us = (ss, ds) => {
        let xs = Ws(ss, ds) ? ss : null,
          fs = xs ? xs.clientWidth * xs.clientHeight : 0;
        for (const Bs of ss.querySelectorAll("*")) {
          const ss = Bs.clientWidth * Bs.clientHeight;
          ss > fs && Ws(Bs, ds) && (xs = Bs, fs = ss)
        }
        return xs
      },
      Ts = (ss, ds, xs) => "y" === ds ? xs < 0 ? ss.scrollTop > 0 : ss.scrollTop + ss.clientHeight < ss.scrollHeight - 1 : xs < 0 ? ss.scrollLeft > 0 : ss.scrollLeft + ss.clientWidth < ss.scrollWidth - 1,
      ys = (ss, ds, xs) => {
        "y" === ds ? ss.scrollBy({
          top: xs,
          behavior: "instant"
        }) : ss.scrollBy({
          left: xs,
          behavior: "instant"
        })
      },
      Zs = ss => {
        if (!ss || ss === document.scrollingElement) return new DOMRect(0, 0, window.innerWidth, window.innerHeight);
        const ds = ss.getBoundingClientRect(),
          xs = Math.max(0, ds.left),
          fs = Math.max(0, ds.top);
        return new DOMRect(xs, fs, Math.min(window.innerWidth, ds.right) - xs, Math.min(window.innerHeight, ds.bottom) - fs)
      },
      Cs = (ss, ds) => ss.left < ds.right && ds.left < ss.right && ss.top < ds.bottom && ds.top < ss.bottom;
    var As = xs(66),
      zs = xs(1311),
      as = xs.n(zs),
      ls = xs(1518);
    let os = 0,
      ms = !1;
    class Is {
      constructor() {
        this.element = null, this.shownKey = "", this.gap = null
      }
      setElement(ss) {
        this.element = ss, this.shownKey = "", this.gap = null
      }
      show(ss) {
        const ds = this.element;
        if (!ds) return;
        const xs = ss ? this.keepOnScreen(ds, ss) : null,
          fs = xs ? `${xs.left},${xs.top},${xs.width},${xs.height}` : "";
        if (fs === this.shownKey) return;
        const Bs = "" === this.shownKey;
        this.shownKey = fs, ds.classList.toggle("Visible", null !== xs), xs && (ds.classList.toggle("Snap", Bs), ds.style.width = `${xs.width}px`, ds.style.height = `${xs.height}px`, ds.style.transform = `translate(${xs.left}px, ${xs.top}px)`, Bs && (ds.offsetWidth, ds.classList.remove("Snap")))
      }
      hide() {
        this.show(null)
      }
      keepOnScreen(ss, ds) {
        var xs;
        const fs = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!ms){ms=!0;const ss=document.createElement("div");ss.setAttribute("aria-hidden","true"),ss.style.cssText="position: fixed; top: 0; left: 0; width: 1rem; height: 0; visibility: hidden; pointer-events: none",document.body.appendChild(ss),new ResizeObserver((()=>{os++})).observe(ss)}return String(os)})()}`;
        (null === (xs = this.gap) || void 0 === xs ? void 0 : xs.key) !== fs && (this.gap = {
          px: parseFloat(getComputedStyle(ss).paddingLeft) || 0,
          key: fs
        });
        const Bs = this.gap.px + 2,
          Gs = Math.max(ds.left, Bs),
          Ys = Math.max(ds.top, Bs),
          Xs = Math.min(ds.left + ds.width, window.innerWidth - Bs),
          rs = Math.min(ds.top + ds.height, window.innerHeight - Bs);
        return Xs <= Gs || rs <= Ys ? ds : {
          left: Gs,
          top: Ys,
          width: Xs - Gs,
          height: rs - Ys
        }
      }
    }
    const Qs = ss => {
      let {
        placer: ds,
        className: xs
      } = ss;
      const fs = (0, As.useCallback)((ss => {
        ds.setElement(ss)
      }), [ds]);
      return (0, ls.jsx)("div", {
        ref: fs,
        className: as()("PadReticle", xs),
        "aria-hidden": !0
      })
    };
    var ks = xs(10728);
    const Ps = {
      x: 0,
      y: 0,
      visible: !1,
      pressed: !1
    };
    const ns = new class {
      constructor() {
        this.state = Ps, this.listeners = new Set
      }
      get() {
        return this.state
      }
      set(ss) {
        if (ds = this.state, xs = ss, (ds.visible || xs.visible) && (ds.visible !== xs.visible || ds.x !== xs.x || ds.y !== xs.y || ds.pressed !== xs.pressed)) {
          var ds, xs;
          this.state = ss;
          for (const ds of this.listeners) ds(ss)
        }
      }
      hide() {
        this.set(Ps)
      }
      subscribe(ss) {
        return this.listeners.add(ss), () => {
          this.listeners.delete(ss)
        }
      }
    };
    var Ms = xs(10739);
    const ts = (ss, ds) => {
        let {
          kind: xs,
          holding: fs,
          hasPress: Bs,
          hasBack: Gs,
          slotHasItem: Ys
        } = ds;
        switch (ss) {
          case "primary":
            return "slot" === xs ? "slotPrimary" : "recipe" === xs || "button" === xs ? Bs ? "pressPrimary" : "click" : "textField" === xs ? "openKeyboard" : null;
          case "secondary":
            return "slot" === xs ? "slotSecondary" : "button" !== xs && "recipe" !== xs || !Bs ? null : "pressSecondary";
          case "quickMove":
            return "slot" === xs && Ys ? "slotQuickMove" : null;
          case "hotbarSwap":
            return "slot" === xs && Ys && !fs ? "hotbarPick" : null;
          case "openButton":
            return "close";
          case "back":
            return fs ? "cancel" : Gs ? "pressBack" : "close"
        }
      },
      hs = ss => {
        const ds = [];
        if (ss.hotbarPicking) return ds.push({
          actions: ["inventoryPrimary", "inventoryHotbarSwap"],
          labelKey: "inventorySwapHere"
        }), ds.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryCancel"
        }), ds;
        if (ss.holding) "slot" === ss.kind ? (ds.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryPlace"
        }), ds.push({
          actions: ["inventorySecondary"],
          labelKey: "inventoryPlaceOne"
        })) : "textField" === ss.kind && ds.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryType"
        }), ds.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryPutBack"
        }), ds.push({
          actions: ["inventoryDrop"],
          labelKey: "inventoryDrop"
        }), ss.openButtonCloses && ds.push({
          actions: ["inventory"],
          labelKey: "inventoryClose"
        });
        else {
          var xs;
          "slot" === ss.kind && ss.slotHasItem ? (ds.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryTake"
          }), ds.push({
            actions: ["inventorySecondary"],
            labelKey: "inventoryTakeHalf"
          }), ds.push({
            actions: ["inventoryQuickMove"],
            labelKey: ss.quickMoveToHotbar ? "inventoryToHotbar" : "inventoryQuickMove"
          }), ds.push({
            actions: ["inventoryHotbarSwap"],
            labelKey: "inventoryHotbarSwap"
          }), ds.push({
            actions: ["inventoryDrop"],
            labelKey: "inventoryDrop"
          })) : "button" !== ss.kind && "recipe" !== ss.kind || !ss.pressHints ? "button" === ss.kind || "recipe" === ss.kind ? ds.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventorySelect"
          }) : "textField" === ss.kind && ds.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryType"
          }) : (ss.pressHints.primary && ds.push({
            actions: ["inventoryPrimary"],
            labelKey: ss.pressHints.primary
          }), ss.pressHints.secondary && ds.push({
            actions: ["inventorySecondary"],
            labelKey: ss.pressHints.secondary
          }));
          const fs = null === (xs = ss.pressHints) || void 0 === xs ? void 0 : xs.back;
          fs && ds.push({
            actions: ["inventoryClose"],
            labelKey: fs
          });
          const Bs = [];
          ss.openButtonCloses && Bs.push("inventory"), fs || Bs.push("inventoryClose"), Bs.length > 0 && ds.push({
            actions: Bs,
            labelKey: "inventoryClose"
          })
        }
        return ds.push({
          actions: ["inventoryPanelPrevious", "inventoryPanelNext"],
          labelKey: "inventoryPanels"
        }), ss.hasCategories ? ds.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryCategory"
        }) : ss.hasList && ds.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryPage"
        }), ds
      };
    var Ds = xs(10746),
      sj = xs(3773);
    class jj {
      constructor(ss) {
        this.probes = ss, this.byContainer = new Map, this.byParent = new Map
      }
      find(ss, ds) {
        const xs = cs(ss, "y", ds);
        if (!xs) return null;
        let fs = this.byContainer.get(xs);
        return fs || (this.probes.push({
          element: xs,
          rect: Jj(xs.getBoundingClientRect())
        }), fs = {
          container: xs,
          box: Zs(xs),
          group: fj(xs)
        }, this.byContainer.set(xs, fs)), fs
      }
      findForParent(ss, ds) {
        let xs = this.byParent.get(ss);
        return void 0 === xs && (xs = this.find(ss, ds), this.byParent.set(ss, xs)), xs
      }
    }
    const dj = new WeakMap;
    let xj = 0;
    const fj = ss => {
        let ds = dj.get(ss);
        return ds || (ds = "el:" + xj++, dj.set(ss, ds)), ds
      },
      Jj = ss => ({
        left: ss.left,
        top: ss.top,
        width: ss.width,
        height: ss.height
      }),
      Bj = ss => ss.width > 0 && ss.height > 0,
      Gj = (ss, ds) => Bj(ss) && ss.left + ss.width > 0 && ss.top + ss.height > 0 && ss.left < ds.width && ss.top < ds.height,
      Yj = (ss, ds, xs) => {
        const fs = ss.top + ss.height / 2;
        return Gj(ss, ds) && (!xs || fs >= xs.top && fs <= xs.bottom)
      },
      Xj = ss => ({
        x: ss.left + ss.width / 2,
        y: ss.top + ss.height / 2
      }),
      rj = (ss, ds, xs) => ss < 0 ? xs >= 0 ? 0 : ds - 1 : ((ss + xs) % ds + ds) % ds,
      Ej = ss => "Left" === ss || "Right" === ss,
      qj = (ss, ds, xs) => {
        const fs = Ej(xs),
          Bs = fs ? ss.top : ss.left,
          Gs = fs ? ss.height : ss.width,
          Ys = fs ? ds.top : ds.left,
          Xs = fs ? ds.height : ds.width,
          rs = Math.max(0, Math.max(Ys - (Bs + Gs), Bs - (Ys + Xs)));
        return Gs > 1.5 * Xs ? {
          gap: rs,
          offset: Math.max(0, Ys - Bs) + .1 * Math.max(0, Bs - Ys)
        } : {
          gap: rs,
          offset: Math.abs(Ys + Xs / 2 - (Bs + Gs / 2))
        }
      },
      Nj = (ss, ds, xs) => {
        const fs = ((ss, ds, xs) => {
          const fs = Xj(ss),
            Bs = Xj(ds),
            Gs = Ej(xs) ? Math.min(ss.width, ds.width) / 4 : Math.min(ss.height, ds.height) / 4;
          switch (xs) {
            case "Right":
              return Bs.x - fs.x >= Gs ? Math.max(0, ds.left - (ss.left + ss.width)) : null;
            case "Left":
              return fs.x - Bs.x >= Gs ? Math.max(0, ss.left - (ds.left + ds.width)) : null;
            case "Down":
              return Bs.y - fs.y >= Gs ? Math.max(0, ds.top - (ss.top + ss.height)) : null;
            case "Up":
              return fs.y - Bs.y >= Gs ? Math.max(0, ss.top - (ds.top + ds.height)) : null
          }
        })(ss, ds, xs);
        if (null === fs) return null;
        const Bs = qj(ss, ds, xs);
        return fs + 3 * Bs.gap + .5 * Bs.offset
      },
      Kj = (ss, ds) => ds.visible || null !== ds.scrollGroup && ds.scrollGroup === ss.scrollGroup,
      wj = (ss, ds, xs, fs) => {
        let Bs = null,
          Gs = 1 / 0;
        for (const Ys of ds) {
          if (Ys.key === ss.key || !Kj(ss, Ys) || !fs(Ys)) continue;
          const ds = Nj(ss.rect, Ys.rect, xs);
          null !== ds && ds < Gs && (Bs = Ys, Gs = ds)
        }
        return Bs
      },
      Lj = (ss, ds, xs) => {
        const fs = wj(ss, ds, xs, (() => !0));
        if (!fs || Ej(xs) || null === ss.scrollGroup || fs.scrollGroup === ss.scrollGroup) return fs;
        const Bs = wj(ss, ds, xs, (ds => 0 === qj(ss.rect, ds.rect, xs).gap));
        return null !== Bs && void 0 !== Bs ? Bs : fs
      },
      Vj = (ss, ds, xs) => {
        let fs = null,
          Bs = 1 / 0;
        for (const Gs of ds) {
          if (!Gs.visible || xs && !xs(Gs)) continue;
          const ds = Xj(Gs.rect),
            Ys = Math.hypot(ds.x - ss.x, ds.y - ss.y);
          Ys < Bs && (fs = Gs, Bs = Ys)
        }
        return fs
      },
      Fj = ss => {
        const {
          rect: ds,
          clip: xs
        } = ss;
        if (!xs) return ds;
        const fs = Math.max(ds.left, xs.left),
          Bs = Math.max(ds.top, xs.top);
        return {
          left: fs,
          top: Bs,
          width: Math.min(ds.left + ds.width, xs.left + xs.width) - fs,
          height: Math.min(ds.top + ds.height, xs.top + xs.height) - Bs
        }
      },
      ij = (ss, ds) => ds.x >= ss.left && ds.x < ss.left + ss.width && ds.y >= ss.top && ds.y < ss.top + ss.height,
      Oj = (ss, ds) => {
        let xs = null,
          fs = 1 / 0;
        for (const Bs of ds) {
          const ds = Fj(Bs);
          (Bs.visible || Bs.clip) && ij(ds, ss) && (ds.width * ds.height < fs && (xs = Bs, fs = ds.width * ds.height))
        }
        return xs
      },
      pj = ss => {
        let ds = null;
        for (const xs of ss) {
          if (!xs.visible) continue;
          if (!ds) {
            ds = xs;
            continue
          }
          const ss = Math.min(ds.rect.height, xs.rect.height) / 2,
            fs = xs.rect.top - ds.rect.top;
          (fs < -ss || Math.abs(fs) <= ss && xs.rect.left < ds.rect.left) && (ds = xs)
        }
        return ds
      },
      uj = (ss, ds, xs, fs, Bs) => {
        const Gs = Bs % ds,
          Ys = Math.floor(Bs / ds);
        return {
          left: ss.left + Gs * xs,
          top: ss.top + Ys * fs,
          width: ss.width,
          height: ss.height
        }
      },
      gj = ".EntireInventoryWrapper .Inventory, .HotBarGameItemsContainer",
      ej = ".LazyLoadedItemWrapper",
      Rj = ["[data-inven-idx]", "[data-recipe-key]", "[role=button]", "button", "input:not([type=hidden])", "textarea", ".CreativeCategoryTab", ".CreativeCategoryDropdownButton", ".CreativeCategoryDropdownOption", "[data-craft-ingredient]"].join(","),
      Sj = [
        ["hotbar", ".HotBarGameItemsContainer"],
        ["gameButtons", ".ClientGameInventoryButtons"],
        ["categories", ".CreativeCategoryRail"],
        ["recipe", ".CraftableInfo"],
        ["armour", ".ArmourItemSlots"],
        ["main", ".InvenBodyRight"],
        ["left", ".InvenLeftSide"]
      ],
      bj = ["gameButtons", "categories", "left", "recipe", "armour", "main", "hotbar"],
      Wj = ss => ss.hasAttribute("data-inven-idx") ? "slot" : ss.hasAttribute("data-recipe-key") ? "recipe" : ss.hasAttribute("data-craft-ingredient") || (0, sj.w)(ss) ? "info" : (0, ks.P)(ss) ? "textField" : "button",
      cj = (ss, ds) => "slot" === ds ? Number(ss.getAttribute("data-inven-idx")) : null,
      Hj = ss => ss.matches(ej) ? ss.querySelector(Rj) : ss,
      vj = ss => {
        var ds, xs;
        return {
          element: ss,
          recipe: null !== (ds = ss && (null === (xs = Hj(ss)) || void 0 === xs ? void 0 : xs.getAttribute("data-recipe-key"))) && void 0 !== ds ? ds : null
        }
      },
      Uj = ss => {
        const ds = Hj(ss);
        if (!ds) return {
          kind: "pending",
          idx: null
        };
        const xs = Wj(ds);
        return {
          kind: xs,
          idx: cj(ds, xs)
        }
      },
      Tj = ss => {
        const ds = [];
        for (const [xs, fs] of Sj) {
          ss.matches(fs) && ds.push([xs, ss]);
          for (const Bs of ss.querySelectorAll(fs)) ds.push([xs, Bs])
        }
        return ds
      },
      yj = (ss, ds) => {
        for (const [xs, fs] of ss)
          if (fs.contains(ds)) return xs;
        return "other"
      },
      Zj = (ss, ds, xs, fs, Bs, Gs, Ys, Xs) => {
        var rs;
        const Es = ss.children,
          qs = Jj(Es[0].getBoundingClientRect()),
          Ns = [{
            element: Es[0],
            rect: qs
          }];
        if (Gs.push(Ns[0]), 0 === qs.width || 0 === qs.height) return;
        let Ks = 1;
        for (; Ks < Es.length && Math.abs(Es[Ks].getBoundingClientRect().top - qs.top) < 1;) Ks++;
        const ws = ss => {
            const ds = {
              element: Es[ss],
              rect: Jj(Es[ss].getBoundingClientRect())
            };
            return Gs.push(ds), Ns.push(ds), ds.rect
          },
          Ls = Ks > 1 ? ws(1).left - qs.left : qs.width,
          Vs = Es.length > Ks ? ws(Ks).top - qs.top : qs.height,
          Fs = Ys.find(ss, ds);
        let is = null;
        if (Fs) {
          var Os;
          const {
            container: ss,
            box: ds
          } = Fs;
          is = null !== (Os = Xs.get(ss)) && void 0 !== Os ? Os : null, is || (is = {
            top: ss.scrollTop,
            left: ss.scrollLeft,
            box: ds,
            viewport: fs,
            targets: [],
            probes: [],
            holdsOthers: !1
          }, Xs.set(ss, is)), is.probes.push(...Ns)
        }
        const ps = Bs.length;
        for (let Rs = 0; Rs < Es.length; Rs++) {
          var us, gs, es;
          const ss = Es[Rs],
            ds = uj(qs, Ks, Ls, Vs, Rs),
            Gs = ss.firstElementChild ? ss.querySelector(Rj) : null,
            Ys = Gs ? Wj(Gs) : "pending";
          Bs.push({
            key: fj(ss),
            rect: ds,
            panel: xs,
            scrollGroup: null !== (us = null === Fs || void 0 === Fs ? void 0 : Fs.group) && void 0 !== us ? us : null,
            visible: Yj(ds, fs, null === Fs || void 0 === Fs ? void 0 : Fs.box),
            clip: null !== (gs = null === Fs || void 0 === Fs ? void 0 : Fs.box) && void 0 !== gs ? gs : null,
            element: ss,
            kind: Ys,
            idx: Gs ? cj(Gs, Ys) : null,
            scrollContainer: null !== (es = null === Fs || void 0 === Fs ? void 0 : Fs.container) && void 0 !== es ? es : null
          })
        }
        null === (rs = is) || void 0 === rs || rs.targets.push(...Bs.slice(ps))
      },
      Cj = ss => ss instanceof Element && null !== ss.closest(ej),
      Aj = ss => null !== ss.scrollContainer && Cj(ss.element);
    class zj {
      constructor() {
        this.latched = null, this.presses = 0
      }
      press(ss, ds, xs, fs) {
        this.latched = {
          source: ss,
          focusKey: ds,
          sinceMs: xs,
          hold: {
            id: ++this.presses,
            holdMs: fs
          }
        }
      }
      update(ss, ds, xs) {
        const fs = this.latched;
        return fs ? ss && ds === fs.focusKey ? xs - fs.sinceMs < fs.hold.holdMs ? null : (this.latched = null, fs.source) : (this.latched = null, null) : null
      }
      getHold() {
        var ss, ds;
        return null !== (ss = null === (ds = this.latched) || void 0 === ds ? void 0 : ds.hold) && void 0 !== ss ? ss : null
      }
      reset() {
        this.latched = null
      }
    }
    var aj = xs(10750);
    const lj = {
        kind: "none"
      },
      oj = ss => ({
        x: ss.clientX,
        y: ss.clientY
      }),
      mj = () => 2 * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
    class Ij {
      constructor() {
        this.hovered = lj, this.signature = "", this.holding = !1, this.lastPoint = {
          clientX: 0,
          clientY: 0
        }
      }
      sync(ss, ds, xs, fs, Bs) {
        const Gs = null !== ds ? {
            kind: "slot",
            idx: ds
          } : xs ? {
            kind: "element",
            element: xs
          } : lj,
          Ys = `${Bs}|${Math.round(fs.clientX)},${Math.round(fs.clientY)}`,
          Xs = (rs = this.hovered, Es = Gs, "slot" === rs.kind && "slot" === Es.kind ? rs.idx === Es.idx : "element" === rs.kind && "element" === Es.kind ? rs.element === Es.element : rs.kind === Es.kind);
        var rs, Es;
        if (Xs && Ys === this.signature) return;
        const qs = !Xs || Bs !== this.holding || "" === this.signature;
        this.signature = Ys, this.holding = Bs, this.lastPoint = fs;
        const Ns = this.hovered;
        if (this.hovered = Gs, "slot" === Gs.kind) return this.leaveElement(Ns, null, fs), void(qs ? ss.hover(Gs.idx, fs) : ss.moveTo(fs));
        if (Xs) return void("element" === Gs.kind ? (0, ks.q)(Gs.element, Gs.element, oj(fs)) : ss.hover(null, fs));
        ss.hover(null, fs);
        const Ks = "element" === Gs.kind ? Gs.element : null;
        "element" === Ns.kind ? (0, ks.q)(Ns.element, Ks, oj(fs)) : Ks && (0, ks.q)(null, Ks, oj(fs))
      }
      invalidate() {
        this.signature = ""
      }
      clear(ss) {
        const ds = this.hovered;
        this.hovered = lj, this.signature = "", "none" !== ds.kind && (this.leaveElement(ds, null, this.lastPoint), ss && "slot" === ds.kind && ss.hover(null, this.lastPoint))
      }
      leaveElement(ss, ds, xs) {
        "element" === ss.kind && (0, ks.q)(ss.element, ds, oj(xs))
      }
    }
    class Qj {
      constructor() {
        this.lastTiltedMs = -1 / 0
      }
      update(ss, ds) {
        Rs(ss) && (this.lastTiltedMs = ds)
      }
      allowsClick(ss) {
        return ss - this.lastTiltedMs > 150
      }
    }
    class kj {
      constructor() {
        this.remainder = 0, this.container = null
      }
      isScrolling(ss) {
        return 0 !== (0, Ls.i)(ss, .2).y
      }
      step(ss, ds, xs) {
        ss !== this.container && (this.container = ss, this.remainder = 0);
        const fs = Ss(ds, xs).y;
        if (0 === fs) return this.remainder = 0, !1;
        const Bs = this.remainder + fs,
          Gs = Math.trunc(Bs);
        if (this.remainder = Bs - Gs, 0 === Gs) return !1;
        const Ys = ss.scrollTop;
        return ss.scrollTop = Ys + Gs, ss.scrollTop !== Ys
      }
      current() {
        var ss;
        return null !== (ss = this.container) && void 0 !== ss && ss.isConnected ? this.container : null
      }
      reset() {
        this.remainder = 0, this.container = null
      }
    }
    var Pj = xs(10759);
    const nj = "[data-pad-inventory-default]",
      Mj = ".HotBarGameItemsContainer .InvenItem.Selected",
      tj = {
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
      hj = [
        ["primary", "inventoryPrimary"],
        ["secondary", "inventorySecondary"],
        ["quickMove", "inventoryQuickMove"],
        ["hotbarSwap", "inventoryHotbarSwap"],
        ["back", "inventoryClose"],
        ["openButton", "inventory"]
      ],
      Dj = ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryHotbarSwap", "inventoryClose", "inventoryDrop"],
      sd = ["inventoryPanelPrevious", "inventoryPanelNext", "menuPageUp", "menuPageDown"],
      jd = [...Dj, ...sd],
      dd = () => {
        return ss = (0, qs.h)("inventory"), !jd.map(qs.h).includes(ss) && !(0, Ls.F)(ss);
        var ss
      },
      xd = new Set(["slotPrimary", "slotSecondary", "slotQuickMove", "pressPrimary", "pressSecondary", "openKeyboard"]),
      fd = (ss, ds) => {
        const xs = !(null === ds || void 0 === ds || !ds.isHolding());
        return function(ss, ds) {
          const xs = ss.find((ss => ss.visible && ds(ss)));
          if (xs) return xs;
          for (var fs = arguments.length, Bs = new Array(fs > 2 ? fs - 2 : 0), Gs = 2; Gs < fs; Gs++) Bs[Gs - 2] = arguments[Gs];
          for (const Ys of Bs) {
            const ds = pj(ss.filter(Ys));
            if (ds) return ds
          }
          return pj(ss)
        }(ss, (ss => {
          const {
            element: ds
          } = ss;
          return ds.matches(nj) || null !== ds.querySelector(nj) || ds.matches(Mj)
        }), (ss => "slot" === ss.kind ? xs || null !== ss.idx && !(null === ds || void 0 === ds || !ds.hasItemAt(ss.idx)) : "recipe" === ss.kind || "pending" === ss.kind), (ss => "slot" === ss.kind || "button" === ss.kind))
      };
    class Jd {
      constructor() {
        this.set = null, this.observer = new MutationObserver((ss => {
          ss.some((ss => !Cj(ss.target))) && (this.set = null)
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
              ds = [];
            let xs = !1;
            const fs = {
                width: window.innerWidth,
                height: window.innerHeight
              },
              Bs = new Map,
              Gs = new jj(ds);
            for (const Ns of document.querySelectorAll(gj)) {
              const qs = Tj(Ns);
              xs ||= null !== Ns.querySelector(".CreativeCategoryTab");
              for (const xs of Ns.querySelectorAll(`${ej}:first-child`)) {
                const Ys = xs.parentElement;
                Zj(Ys, Ns, yj(qs, Ys), fs, ss, ds, Gs, Bs)
              }
              for (const xs of Ns.querySelectorAll(Rj)) {
                var Ys, Xs, rs, Es;
                if (xs.closest(ej) || xs.closest("[data-pad-ignore]")) continue;
                const Ks = null === (Ys = xs.parentElement) || void 0 === Ys ? void 0 : Ys.closest(Rj);
                if (Ks && Ns.contains(Ks)) continue;
                const ws = Wj(xs),
                  Ls = cj(xs, ws);
                if (-1 === Ls) continue;
                const Vs = Jj(xs.getBoundingClientRect());
                ds.push({
                  element: xs,
                  rect: Vs
                });
                const Fs = Gs.findForParent(xs.parentElement, Ns),
                  is = Fs && !Bs.has(Fs.container) ? Fs : null;
                (is ? Bj(Vs) : Gj(Vs, fs)) && ss.push({
                  key: fj(xs),
                  rect: Vs,
                  panel: yj(qs, xs),
                  scrollGroup: null !== (Xs = null === is || void 0 === is ? void 0 : is.group) && void 0 !== Xs ? Xs : null,
                  visible: Yj(Vs, fs, null === is || void 0 === is ? void 0 : is.box),
                  clip: null !== (rs = null === is || void 0 === is ? void 0 : is.box) && void 0 !== rs ? rs : null,
                  element: xs,
                  kind: ws,
                  idx: Ls,
                  scrollContainer: null !== (Es = null === is || void 0 === is ? void 0 : is.container) && void 0 !== Es ? Es : null
                })
              }
            }
            for (const [Ns, Ks] of Bs) Ks.holdsOthers = ds.some((ss => ss.element !== Ns && Ns.contains(ss.element) && !ss.element.closest(ej)));
            const qs = new Map;
            for (const Ns of ss) qs.set(Ns.element, Ns);
            return {
              targets: ss,
              byElement: qs,
              hasCategories: xs,
              probes: ds,
              scrollers: Bs
            }
          })(), this.observer.disconnect();
          for (const ss of document.querySelectorAll(gj)) this.observer.observe(ss, {
            childList: !0,
            subtree: !0,
            attributes: !0,
            attributeFilter: ["class", "disabled", "aria-disabled", "tabindex", "data-inven-idx"]
          })
        }
        return this.set
      }
      scrolled(ss) {
        !this.set || ss instanceof Element && ((ss, ds) => {
          const xs = ss.scrollers.get(ds);
          if (!xs || xs.holdsOthers || ds.scrollLeft !== xs.left) return !1;
          const fs = ds.scrollTop - xs.top;
          if (0 === fs) return !0;
          xs.top = ds.scrollTop;
          for (const Bs of xs.probes) Bs.rect.top -= fs;
          for (const Bs of xs.targets) Bs.rect.top -= fs, Bs.visible = Yj(Bs.rect, xs.viewport, xs.box);
          return !0
        })(this.set, ss) || (this.set = null)
      }
      revalidate() {
        this.set && this.set.probes.some((ss => {
          return ds = ss.rect, xs = ss.element.getBoundingClientRect(), !(ds.left === xs.left && ds.top === xs.top && ds.width === xs.width && ds.height === xs.height);
          var ds, xs
        })) && (this.set = null)
      }
      disconnect() {
        this.observer.disconnect(), this.set = null
      }
    }
    const Bd = new class {
        constructor() {
          this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(Ls.A.map((ss => [ss, (0, Vs.d)(Ls.B)]))), this.stickRepeat = new Ls.c((0, Vs.d)(Ls.ab)), this.pageUpTimer = (0, Vs.d)(Ls._), this.pageDownTimer = (0, Vs.d)(Ls._), this.stickGate = new gs, this.pointer = null, this.activePress = null, this.dropLatch = new zj, this.scroller = new kj, this.scrollStickClick = new Qj, this.hover = new Ij, this.lastRealPointer = null, this.placeAfterCategory = null, this.hotbarPick = null, this.ring = new Is, this.targets = new Jd, this.hasCategories = !1, this.wasShowing = !1, this.state = aj.d, this.isActive = () => (0, Ds.i)(), this.isShowing = () => "inventory" === Ns.d.getActiveConsumerName() && (0, ws.m)(), this.getState = () => this.state, this.isSteppingSlots = () => this.isShowing() && null === this.pointer, this.onDeactivate = () => {
            this.endInteraction((0, Ds.h)()), (0, Ds.i)() || this.forgetSurface()
          }, this.forgetSurface = () => {
            var ss;
            this.reopenSlotIdx = null !== (ss = this.focused ? Uj(this.focused).idx : null) && void 0 !== ss ? ss : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, Ds.p)(), this.panelMemory.clear(), this.targets.disconnect()
          }, this.onFrame = ss => {
            (0, Xs.unstable_batchedUpdates)((() => {
              this.frame(ss)
            }))
          }, this.shouldBlockRealPointer = ss => ss.isTrusted && !(0, is.v)(ss) && this.isShowing(), this.noteRealPointer = ss => {
            ss instanceof MouseEvent && ss.isTrusted && !(0, is.v)(ss) && (this.lastRealPointer ??= {
              x: 0,
              y: 0
            }, this.lastRealPointer.x = ss.clientX, this.lastRealPointer.y = ss.clientY)
          }, this.wakePressActs = ss => {
            var ds;
            return ss === (0, qs.h)("inventoryClose") ? !(null !== (ds = (0, Ds.h)()) && void 0 !== ds && ds.isHolding()) : !(ss !== (0, qs.h)("inventory") || !dd()) || ((0, Ls.F)(ss) ? this.isNavButton(ss) : sd.some((ds => (0, qs.h)(ds) === ss)))
          }
        }
        frame(ss) {
          var ds, xs, fs, Bs, Gs;
          const Ys = (0, Ds.h)();
          if (!(0, ws.m)()) return void(this.wasShowing && (this.endInteraction(Ys), this.rehoverRealPointer()));
          this.wasShowing = !0, this.applyFocusRequest(), ss.wokeDevice && this.focusWakePointer(!(null === Ys || void 0 === Ys || !Ys.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, Ks.l)().inventoryNavigation || this.pointer || this.engagePointer();
          const Xs = performance.now();
          this.handleNavigation(ss, Xs), this.handlePanels(ss), this.handlePaging(ss, Xs), this.handleScroll(ss), this.handleButtons(ss, Xs, Ys), this.applyFocusRequest(), this.pointer && this.hoverAtPointer();
          const rs = this.ensureFocus(),
            Es = this.focusContext(Ys);
          this.ring.show(rs);
          const Ns = "slot" === Es.kind ? Es.idx : null,
            Ls = null !== (ds = null === (xs = Es.actionElement) || void 0 === xs ? void 0 : xs.querySelector(".DoCraftItem")) && void 0 !== ds ? ds : Es.actionElement;
          this.pointer ? (this.hover.sync(Ys, Ns, Ls, ((ss, ds) => {
            const xs = ds ? mj() : 0;
            return {
              clientX: ss.x - xs,
              clientY: ss.y - xs
            }
          })(this.pointer, Es.holding), Es.holding), ns.set({
            x: this.pointer.x,
            y: this.pointer.y,
            visible: !0,
            pressed: ss.isHeld((0, qs.h)("inventoryPrimary"))
          })) : rs && this.focused && this.hover.sync(Ys, Ns, Ls, ((ss, ds) => {
            if (!ds) return {
              clientX: ss.left + ss.width - 10,
              clientY: ss.top + ss.height / 2 - 10
            };
            const xs = mj();
            return {
              clientX: ss.left + ss.width / 2 - xs,
              clientY: ss.top + ss.height / 2 - xs
            }
          })(rs, Es.holding), Es.holding), this.publishState({
            showing: !0,
            kind: Es.kind,
            holding: Es.holding,
            slotHasItem: Es.slotHasItem,
            pressHints: null !== (fs = null === (Bs = Es.press) || void 0 === Bs ? void 0 : Bs.hints) && void 0 !== fs ? fs : null,
            hasCategories: this.hasCategories,
            hasList: !!this.focusTarget && Aj(this.focusTarget),
            openButtonCloses: dd(),
            steppingSlots: null === this.pointer,
            quickMoveToHotbar: "slot" === Es.kind && !(null === (Gs = Es.actionElement) || void 0 === Gs || !Gs.closest(".CreativeItemSlots")),
            dropStackHold: this.dropLatch.getHold(),
            hotbarPicking: null !== this.hotbarPick
          })
        }
        focusWakePointer(ss) {
          var ds;
          const xs = (0, ws.e)();
          if (!xs) return;
          this.targets.revalidate();
          const fs = this.getTargets().targets;
          this.setFocus(null !== (ds = Oj(xs, fs)) && void 0 !== ds ? ds : ss ? Vj(xs, fs, (ss => {
            let {
              rect: ds
            } = ss;
            const fs = Math.max(ds.left - xs.x, 0, xs.x - (ds.left + ds.width)),
              Bs = Math.max(ds.top - xs.y, 0, xs.y - (ds.top + ds.height));
            return Math.hypot(fs, Bs) <= Math.min(ds.width, ds.height) / 2
          })) : null, !1), "cursor" === (0, Ks.l)().inventoryNavigation && (this.pointer = {
            x: xs.x,
            y: xs.y,
            speedRamp: 0
          })
        }
        rehoverRealPointer() {
          const ss = this.lastRealPointer;
          if (!ss || "keyboardMouse" !== rs.c.get("activeInputDevice")) return;
          const ds = document.elementFromPoint(ss.x, ss.y);
          ds && (0, ks.q)(null, ds, ss)
        }
        endInteraction(ss) {
          this.wasShowing = !1, this.hotbarPick = null, this.releasePress(), this.dropLatch.reset(), this.scroller.reset();
          for (const ds of this.dpadTimers.values()) ds.reset();
          this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(ss), this.ring.hide(), this.releasePointer(), this.publishState(aj.d)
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
          if (null === ss || void 0 === ss || !ss.isConnected || !ss.closest(gj)) return null;
          const ds = ss.getBoundingClientRect();
          return ds.width > 0 && ds.height > 0 ? {
            left: ds.left,
            top: ds.top,
            width: ds.width,
            height: ds.height
          } : null
        }
        ensureFocus() {
          const ss = this.readFocusRect();
          if (ss || this.pointer) return ss;
          const {
            targets: ds,
            byElement: xs
          } = this.getTargets();
          let fs = null,
            Bs = !1;
          if (this.lastRect) fs = Vj(Xj(this.lastRect), ds);
          else {
            var Gs, Ys;
            const ss = ((ss, ds) => {
                const xs = document.querySelector(".EntireInventoryWrapper [data-pad-inventory-start]");
                return xs ? fd(ss.filter((ss => xs.contains(ss.element))), ds) : null
              })(ds, (0, Ds.h)()),
              Xs = ds.find((ss => null !== ss.idx && ss.idx === this.reopenSlotIdx)),
              rs = document.querySelector(Mj);
            Bs = null !== ss || void 0 !== Xs, fs = null !== (Gs = null !== (Ys = null !== ss && void 0 !== ss ? ss : Xs) && void 0 !== Ys ? Ys : rs && xs.get(rs)) && void 0 !== Gs ? Gs : pj(ds)
          }
          return this.setFocus(fs, Bs), this.lastRect
        }
        setFocus(ss) {
          let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          ss && (this.focused = ss.element, this.focusTarget = ss, this.panelMemory.set(ss.panel, ss.element), ds && ss.scrollContainer && ((ss, ds) => {
            const xs = ss.getBoundingClientRect(),
              fs = Zs(ds),
              Bs = ds.scrollTop;
            return xs.top < fs.top ? ds.scrollTop -= fs.top - xs.top : xs.bottom > fs.bottom && (ds.scrollTop += xs.bottom - fs.bottom), ds.scrollTop !== Bs
          })(ss.element, ss.scrollContainer) && this.targets.invalidate(), this.lastRect = this.readFocusRect(), this.followFocusJump())
        }
        followFocusJump() {
          if (this.pointer)
            if ("cursor" === (0, Ks.l)().inventoryNavigation) {
              if (this.lastRect) {
                const ss = Xj(this.lastRect);
                this.pointer = {
                  x: ss.x,
                  y: ss.y,
                  speedRamp: 0
                }
              }
            } else this.releasePointer()
        }
        engagePointer() {
          const ss = this.lastRect ? Xj(this.lastRect) : {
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
          this.pointer = null, ns.hide()
        }
        hoverAtPointer() {
          var ss;
          const ds = Oj(this.pointer, this.getTargets().targets);
          this.focusTarget = ds, (null === ds || void 0 === ds ? void 0 : ds.element) !== this.focused && (this.focused = null !== (ss = null === ds || void 0 === ds ? void 0 : ds.element) && void 0 !== ss ? ss : null, ds && (this.panelMemory.set(ds.panel, ds.element), this.lastRect = this.readFocusRect()))
        }
        moveCursor(ss, ds) {
          const xs = this.focusTarget,
            fs = xs && (0, Ks.l)().cursorMagnetism ? Xj(Fj(xs)) : null;
          this.pointer = es(this.pointer, {
            stick: ss.leftStick,
            moveDeadzone: (0, Ks.l)().moveDeadzone,
            dpad: ds,
            dtMs: ss.dtMs,
            cursorSpeedPercent: (0, Ks.l)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: {
              overInteractive: !1,
              magnetTarget: fs
            }
          })
        }
        move(ss) {
          this.targets.revalidate();
          const ds = this.currentTarget();
          ds && this.setFocus(Lj(ds, this.getTargets().targets, ss))
        }
        step(ss) {
          const ds = this.pointer;
          if (ds && (this.releasePointer(), !this.focused)) return this.targets.revalidate(), void this.setFocus(((ss, ds, xs) => {
            var fs;
            const Bs = {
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
            return null !== (fs = Lj(Bs, ds, xs)) && void 0 !== fs ? fs : Vj(ss, ds)
          })(ds, this.getTargets().targets, ss));
          this.move(ss)
        }
        isNavButton(ss) {
          return !Dj.some((ds => (0, qs.h)(ds) === ss)) && !(ss === (0, qs.h)("inventory") && dd())
        }
        handleNavigation(ss, ds) {
          const xs = (0, Ks.l)().inventoryNavigation,
            fs = {
              x: 0,
              y: 0
            };
          let Bs = null;
          for (const rs of Ls.A) {
            const Gs = this.isNavButton(rs) && ss.isHeld(rs);
            Gs && (fs.x += tj[rs].x, fs.y += tj[rs].y), this.dpadTimers.get(rs).update(Gs, ds) && "cursor" !== xs && (Bs ??= rs)
          }
          const Gs = this.stickGate.update(ss.leftStick, (0, Ks.l)().moveDeadzone);
          if (Bs && (this.step(Bs), this.stickGate.lock()), "slot" !== xs) {
            const ds = ((ss, ds, xs, fs) => "hybrid" !== ss ? "cursor" === ss : !fs && (ds || xs))(xs, null !== this.pointer, Gs, null !== Bs);
            return ds && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(ss, "cursor" === xs ? fs : {
              x: 0,
              y: 0
            }))
          }
          const Ys = (0, Ls.i)(ss.leftStick, (0, Ks.l)().moveDeadzone),
            Xs = this.stickRepeat.update(Gs ? (0, Ls.cb)(Ys) : null, ds);
          Xs && this.move(Xs)
        }
        applyCategoryPlace() {
          const ss = this.placeAfterCategory;
          if (!ss) return;
          this.placeAfterCategory = null, this.targets.invalidate();
          const ds = Vj(Xj(ss.rect), this.getTargets().targets, (ds => ds.scrollGroup === ss.scrollGroup));
          this.setFocus(ds, !1)
        }
        applyFocusRequest() {
          const ss = (0, Ds.p)();
          ss && (this.targets.invalidate(), this.setFocus((0, Ds.e)(this.getTargets().targets, ss)))
        }
        handlePanels(ss) {
          var ds, xs, fs;
          const Bs = ss.wasPressed((0, qs.h)("inventoryPanelPrevious")),
            Gs = ss.wasPressed((0, qs.h)("inventoryPanelNext"));
          if (!Bs && !Gs) return;
          const {
            targets: Ys
          } = this.getTargets(), Xs = (rs = ((ss, ds) => {
            const xs = [];
            for (const Bs of ss) Bs.visible && !xs.includes(Bs.panel) && xs.push(Bs.panel);
            const fs = ss => {
              const fs = ds.indexOf(ss);
              return -1 === fs ? ds.length + xs.indexOf(ss) : fs
            };
            return xs.sort(((ss, ds) => fs(ss) - fs(ds)))
          })(Ys, bj), Es = null !== (ds = null === (xs = this.focusTarget) || void 0 === xs ? void 0 : xs.panel) && void 0 !== ds ? ds : null, Ns = Gs ? 1 : -1, 0 === rs.length ? null : rs[rj(null === Es ? -1 : rs.indexOf(Es), rs.length, Ns)]);
          var rs, Es, Ns;
          if (null === Xs) return;
          const Ks = this.panelMemory.get(Xs),
            ws = Ys.filter((ss => ss.panel === Xs)),
            Ls = null !== (fs = ws.find((ss => ss.element === Ks && ss.visible))) && void 0 !== fs ? fs : fd(ws, (0, Ds.h)());
          this.setFocus(Ls)
        }
        handlePaging(ss, ds) {
          const xs = (0, qs.h)("menuPageUp"),
            fs = (0, qs.h)("menuPageDown"),
            Bs = this.pageUpTimer.update(ss.isHeld(xs), ds),
            Gs = this.pageDownTimer.update(ss.isHeld(fs), ds);
          if (!Bs && !Gs) return;
          const Ys = Gs ? 1 : -1;
          if (!ss.wasPressed(Gs ? fs : xs) && this.hasCategories) return;
          if ((ss => {
              const ds = Array.from(document.querySelectorAll(".EntireInventoryWrapper .CreativeCategoryTab"));
              if (0 === ds.length) return !1;
              const xs = ds.findIndex((ss => ss.classList.contains("Selected"))),
                fs = ds[rj(xs, ds.length, ss)];
              return (0, ks.n)(fs, (0, ks.z)(fs)), !0
            })(Ys)) {
            var Xs, rs;
            this.targets.invalidate();
            const ss = null !== (Xs = null === (rs = this.focusTarget) || void 0 === rs ? void 0 : rs.scrollGroup) && void 0 !== Xs ? Xs : null,
              ds = this.readFocusRect();
            return void(this.placeAfterCategory = null !== ss && ds && !this.pointer ? {
              rect: ds,
              scrollGroup: ss
            } : null)
          }
          const {
            targets: Es
          } = this.getTargets(), Ns = this.currentTarget(), Ks = Ns && Aj(Ns) ? Ns : Es.find((ss => Aj(ss) && ss.visible));
          if (!Ks) return;
          const ws = ((ss, ds, xs, fs) => {
            if (null === ss.scrollGroup) return null;
            const Bs = Xj(ss.rect),
              Gs = Bs.x,
              Ys = Bs.y + ("Down" === xs ? fs : -fs);
            let Xs = null,
              rs = 1 / 0;
            for (const Es of ds) {
              if (Es.scrollGroup !== ss.scrollGroup || Es.key === ss.key) continue;
              const ds = Xj(Es.rect);
              if ("Down" === xs ? ds.y <= Bs.y : ds.y >= Bs.y) continue;
              const fs = Math.hypot(ds.x - Gs, ds.y - Ys);
              fs < rs && (Xs = Es, rs = fs)
            }
            return Xs
          })(Ks, Es, Ys > 0 ? "Down" : "Up", Ks.scrollContainer.clientHeight);
          this.setFocus(null !== ws && void 0 !== ws ? ws : Ks)
        }
        handleScroll(ss) {
          var ds, xs, fs, Bs, Gs, Ys;
          if (!this.scroller.isScrolling(ss.rightStick)) return void this.scroller.reset();
          const {
            targets: Xs
          } = this.getTargets(), rs = this.pointer, Es = !rs && this.focusTarget && Aj(this.focusTarget) ? this.focusTarget.scrollContainer : null, qs = rs && (null === (ds = Xs.find((ss => ss.clip && ij(ss.clip, rs)))) || void 0 === ds ? void 0 : ds.scrollContainer), Ns = null !== (xs = null !== (fs = null !== (Bs = this.scroller.current()) && void 0 !== Bs ? Bs : qs) && void 0 !== fs ? fs : Es) && void 0 !== xs ? xs : null === (Gs = Xs.find(Aj)) || void 0 === Gs ? void 0 : Gs.scrollContainer;
          if (!Ns || !this.scroller.step(Ns, ss.rightStick, ss.dtMs)) return;
          this.targets.scrolled(Ns);
          const Ks = rs || (null === (Ys = this.focusTarget) || void 0 === Ys ? void 0 : Ys.scrollContainer) !== Ns ? null : this.readFocusRect();
          if (!Ks) return;
          const ws = Zs(Ns),
            Ls = Xj(Ks);
          if (Ls.y < ws.top || Ls.y > ws.bottom) {
            const ss = this.focusTarget.scrollGroup,
              ds = Vj(Ls, this.getTargets().targets, (ds => ds.scrollGroup === ss));
            this.setFocus(ds, !1)
          }
        }
        focusContext(ss) {
          const {
            kind: ds,
            idx: xs
          } = this.focused ? Uj(this.focused) : {
            kind: null,
            idx: null
          }, fs = this.focused ? Hj(this.focused) : null, Bs = fs ? (0, Pj.c)(fs) : null;
          return {
            kind: ds,
            idx: xs,
            actionElement: fs,
            press: Bs,
            hasPress: null !== Bs,
            hasBack: !(null === Bs || void 0 === Bs || !Bs.back),
            holding: ss.isHolding(),
            slotHasItem: null !== xs && ss.hasItemAt(xs)
          }
        }
        handleButtons(ss, ds, xs) {
          var fs, Bs;
          if (!this.activePress || ss.isHeld(this.activePress.button) && (fs = this.activePress.target, Bs = this.focused, null !== fs.recipe ? vj(Bs).recipe === fs.recipe : Bs === fs.element) || this.releasePress(), this.scrollStickClick.update(ss.rightStick, ds), !this.handleHotbarPick(ss, xs)) {
            for (const [fs, Bs] of hj) {
              const Gs = (0, qs.h)(Bs);
              if (!ss.wasPressed(Gs) || "openButton" === fs && !dd()) continue;
              if ("RS" === Gs && !this.scrollStickClick.allowsClick(ds)) continue;
              const Ys = this.focusContext(xs),
                Xs = ts(fs, Ys);
              Xs && this.runIntent(Xs, Ys, Gs, xs)
            }
            this.handleDrop(ss, ds, xs)
          }
        }
        handleHotbarPick(ss, ds) {
          const xs = this.hotbarPick;
          if (!xs) return !1;
          const fs = ss.wasPressed((0, qs.h)("inventoryPrimary")) || ss.wasPressed((0, qs.h)("inventoryHotbarSwap"));
          if (!fs && !ss.wasPressed((0, qs.h)("inventoryClose")) && !ds.isHolding()) return !(ss.wasPressed((0, qs.h)("inventory")) && dd());
          const Bs = this.focusTarget;
          fs && "hotbar" === (null === Bs || void 0 === Bs ? void 0 : Bs.panel) && null !== Bs.idx && Bs.idx !== xs.idx && (ds.swapWithHotbar(Bs.idx, xs.idx), this.afterAction()), this.hotbarPick = null;
          const Gs = xs.element.isConnected ? this.getTargets().byElement.get(xs.element) : void 0;
          return Gs && this.setFocus(Gs), !0
        }
        startHotbarPick(ss) {
          var ds;
          const {
            targets: xs,
            byElement: fs
          } = this.getTargets(), Bs = document.querySelector(Mj), Gs = null !== (ds = Bs && fs.get(Bs)) && void 0 !== ds ? ds : xs.find((ss => "hotbar" === ss.panel));
          Gs && this.focused && (this.hotbarPick = {
            idx: ss,
            element: this.focused
          }, this.setFocus(Gs))
        }
        focusKey() {
          return this.focused ? fj(this.focused) : null
        }
        handleDrop(ss, ds, xs) {
          const fs = (0, qs.h)("inventoryDrop");
          if (ss.wasPressed(fs)) {
            const ss = (Bs = this.focusContext(xs)).holding ? {
              kind: "er"
            } : "slot" === Bs.kind && Bs.slotHasItem && null !== Bs.idx ? {
              kind: "slot",
              idx: Bs.idx
            } : null;
            return void(ss && (this.dropFrom(ss, !1, xs), this.dropLatch.press(ss, this.focusKey(), ds, Fs.c[(0, Ks.l)().tapHoldTime].dropStackMs), this.afterAction()))
          }
          var Bs;
          const Gs = this.dropLatch.update(ss.isHeld(fs), this.focusKey(), ds);
          Gs && ((ss, ds, xs) => "er" === ss.kind ? ds : !ds && xs(ss.idx))(Gs, xs.isHolding(), xs.hasItemAt) && (this.dropFrom(Gs, !0, xs), this.afterAction())
        }
        dropFrom(ss, ds, xs) {
          "er" === ss.kind ? xs.dropHeld(ds, this.slotPoint()) : xs.dropSlot(ss.idx, ds)
        }
        slotPoint() {
          return this.pointer ? {
            clientX: this.pointer.x,
            clientY: this.pointer.y
          } : this.lastRect ? (ss => {
            const ds = Xj(ss);
            return {
              clientX: ds.x,
              clientY: ds.y
            }
          })(this.lastRect) : {
            clientX: 0,
            clientY: 0
          }
        }
        runIntent(ss, ds, xs, fs) {
          const Bs = ds.idx,
            Gs = ds.actionElement;
          switch (Gs && xd.has(ss) && (0, is.y)(Gs), ss) {
            case "slotPrimary":
              fs.primary(Bs, this.slotPoint());
              break;
            case "slotSecondary":
              fs.secondary(Bs, this.slotPoint());
              break;
            case "slotQuickMove":
              fs.quickMove(Bs, this.slotPoint());
              break;
            case "hotbarPick":
              this.startHotbarPick(Bs);
              break;
            case "pressPrimary":
            case "pressSecondary":
              this.startPress(ds.press, "pressPrimary" === ss ? "primary" : "secondary", xs);
              break;
            case "click":
              (0, ks.n)(Gs, (0, ks.z)(Gs));
              break;
            case "openKeyboard":
              (0, ks.P)(Gs) && (0, ks.N)(Gs);
              break;
            case "pressBack":
              ds.press.back();
              break;
            case "cancel":
              fs.cancel();
              break;
            case "close":
              return this.releasePress(), void fs.close()
          }
          this.afterAction()
        }
        startPress(ss, ds, xs) {
          this.releasePress(), ss.press(ds) && (this.activePress = {
            handlers: ss,
            button: xs,
            target: vj(this.focused)
          })
        }
        releasePress() {
          var ss, ds, xs;
          null === (ss = this.activePress) || void 0 === ss || null === (ds = (xs = ss.handlers).release) || void 0 === ds || ds.call(xs), this.activePress = null
        }
        afterAction() {
          this.targets.invalidate(), this.hover.invalidate()
        }
        publishState(ss) {
          ((ss, ds) => {
            var xs, fs, Bs, Gs, Ys, Xs;
            return ss.showing === ds.showing && ss.kind === ds.kind && ss.holding === ds.holding && ss.slotHasItem === ds.slotHasItem && (null === (xs = ss.pressHints) || void 0 === xs ? void 0 : xs.primary) === (null === (fs = ds.pressHints) || void 0 === fs ? void 0 : fs.primary) && (null === (Bs = ss.pressHints) || void 0 === Bs ? void 0 : Bs.secondary) === (null === (Gs = ds.pressHints) || void 0 === Gs ? void 0 : Gs.secondary) && (null === (Ys = ss.pressHints) || void 0 === Ys ? void 0 : Ys.back) === (null === (Xs = ds.pressHints) || void 0 === Xs ? void 0 : Xs.back) && ss.hasCategories === ds.hasCategories && ss.hasList === ds.hasList && ss.openButtonCloses === ds.openButtonCloses && ss.steppingSlots === ds.steppingSlots && ss.hotbarPicking === ds.hotbarPicking && ss.quickMoveToHotbar === ds.quickMoveToHotbar && ss.dropStackHold === ds.dropStackHold
          })(ss, this.state) || (this.state = ss, Es.k.EE(aj.f, ss))
        }
      },
      Gd = ["pointermove", "pointerover", "pointerout", "mouseover", "mouseout"];
    var Yd = xs(10766),
      Xd = xs(447),
      rd = xs(1956),
      Ed = xs(10213);
    const qd = "[data-pad-secondary]",
      Nd = ss => ss instanceof HTMLElement && (0, sj.p)(ss) && !(0, sj.w)(ss),
      Kd = ss => {
        const ds = ss.querySelector(qd);
        if (ds && Nd(ds)) return ds;
        for (const Bs of null !== (xs = null === (fs = ss.parentElement) || void 0 === fs ? void 0 : fs.children) && void 0 !== xs ? xs : []) {
          var xs, fs;
          if (Bs !== ss && Bs.matches(qd) && Nd(Bs)) return Bs
        }
        return null
      },
      wd = (ss, ds, xs, fs) => Math.max(0, Math.max(ss, xs) - Math.min(ds, fs)),
      Ld = (ss, ds, xs, fs) => Math.max(0, Math.min(ds, fs) - Math.max(ss, xs)),
      Vd = (ss, ds, xs) => {
        const fs = (ss.left + ss.right) / 2,
          Bs = (ss.top + ss.bottom) / 2,
          Gs = (ds.left + ds.right) / 2,
          Ys = (ds.top + ds.bottom) / 2;
        if ("Left" === xs || "Right" === xs) {
          const Xs = "Right" === xs ? 1 : -1;
          return {
            forwardGap: "Right" === xs ? ds.left - ss.right : ss.left - ds.right,
            centreForward: (Gs - fs) * Xs,
            sidewaysGap: wd(ss.top, ss.bottom, ds.top, ds.bottom),
            sidewaysOverlap: Ld(ss.top, ss.bottom, ds.top, ds.bottom),
            centreSideways: Math.abs(Ys - Bs),
            startSideways: Math.abs(ds.top - ss.top),
            fromSidewaysSize: ss.bottom - ss.top,
            toSidewaysSize: ds.bottom - ds.top,
            toLength: ds.right - ds.left
          }
        }
        const Xs = "Down" === xs ? 1 : -1;
        return {
          forwardGap: "Down" === xs ? ds.top - ss.bottom : ss.top - ds.bottom,
          centreForward: (Ys - Bs) * Xs,
          sidewaysGap: wd(ss.left, ss.right, ds.left, ds.right),
          sidewaysOverlap: Ld(ss.left, ss.right, ds.left, ds.right),
          centreSideways: Math.abs(Gs - fs),
          startSideways: Math.abs(ds.left - ss.left),
          fromSidewaysSize: ss.right - ss.left,
          toSidewaysSize: ds.right - ds.left,
          toLength: ds.bottom - ds.top
        }
      },
      Fd = ss => ss.centreForward > .5 && ss.forwardGap >= -ss.toLength / 2,
      Od = ss => {
        const ds = ss.sidewaysOverlap > 0 ? 0 : 2 * ss.fromSidewaysSize,
          xs = ss.fromSidewaysSize > 1.5 * ss.toSidewaysSize ? ss.startSideways : ss.centreSideways;
        return Math.max(0, ss.forwardGap) + 3 * ss.sidewaysGap + ds + .1 * xs
      },
      pd = (ss, ds) => Ld(ss.top, ss.bottom, ds.top, ds.bottom) > 0 || ds.bottom - ds.top > ds.right - ds.left,
      ud = (ss, ds, xs, fs, Bs, Gs) => {
        const Ys = Bs ? ed(ss, ds, xs, Bs) : new Set,
          Xs = Sd(ss, ds, xs, Ys);
        return Xs < 0 && Ys.size > 0 && Gs ? gd(ss, ds, xs, Gs) : fs && Xs >= 0 ? Rd(ss, ds, xs, fs, Xs, Ys) : Xs
      },
      gd = (ss, ds, xs, fs) => {
        const Bs = new Set,
          Gs = Sd(ss, ds, "Up", Bs) >= 0,
          Ys = Sd(ss, ds, "Down", Bs) >= 0,
          Xs = new Set;
        return ds.forEach(((ds, xs) => {
          const Bs = ds.top + ds.bottom < ss.top + ss.bottom;
          fs[xs] && !(Bs ? Gs : Ys) || Xs.add(xs)
        })), Sd(ss, ds, xs, Xs)
      },
      ed = (ss, ds, xs, fs) => {
        const Bs = new Set;
        return "Left" !== xs && "Right" !== xs || ds.forEach(((ds, xs) => {
          fs[xs] && Ld(ss.top, ss.bottom, ds.top, ds.bottom) <= 0 && Bs.add(xs)
        })), Bs
      },
      Rd = (ss, ds, xs, fs, Bs, Gs) => {
        const Ys = Vd(ss, ds[Bs], xs).forwardGap;
        let Xs = Bs,
          rs = fs[Bs],
          Es = 1 / 0;
        return ds.forEach(((ds, qs) => {
          const Ns = fs[qs];
          if (Gs.has(qs) || Ns < rs || Ns === rs && Xs === Bs) return;
          const Ks = Vd(ss, ds, xs);
          if (!Fd(Ks) || Ks.forwardGap < 0 || Ks.forwardGap >= Ys) return;
          const ws = Od(Ks);
          (Ns > rs || ws < Es) && (Xs = qs, rs = Ns, Es = ws)
        })), Xs
      },
      Sd = (ss, ds, xs, fs) => {
        let Bs = -1,
          Gs = 1 / 0;
        if (ds.forEach(((ds, Ys) => {
            const Xs = ((ss, ds, xs) => {
              const fs = Vd(ss, ds, xs);
              if (!Fd(fs)) return null;
              const Bs = Math.max(0, fs.forwardGap);
              return fs.sidewaysOverlap <= 0 && fs.sidewaysGap > 2 * (Bs + 1) ? null : Od(fs)
            })(ss, ds, xs);
            null !== Xs && Xs < Gs && !fs.has(Ys) && (Gs = Xs, Bs = Ys)
          })), Bs < 0) return -1;
        const Ys = ds[Bs],
          Xs = Vd(ss, Ys, xs).forwardGap;
        let rs = Xs,
          Es = Bs;
        return ds.forEach(((ds, Gs) => {
          if (Gs === Bs || fs.has(Gs) || !((ss, ds, xs) => {
              const fs = "Left" === xs || "Right" === xs,
                Bs = fs ? Ld(ss.top, ss.bottom, ds.top, ds.bottom) : Ld(ss.left, ss.right, ds.left, ds.right),
                Gs = fs ? Math.min(ss.bottom - ss.top, ds.bottom - ds.top) : Math.min(ss.right - ss.left, ds.right - ds.left);
              return Bs > 0 && Bs >= Gs / 2
            })(ds, Ys, xs)) return;
          const qs = Vd(ss, ds, xs);
          Fd(qs) && qs.forwardGap + qs.toLength <= Xs + 1 && qs.forwardGap < rs && (rs = qs.forwardGap, Es = Gs)
        })), Es
      },
      bd = (ss, ds) => {
        let xs = -1,
          fs = 1 / 0;
        return ds.forEach(((ds, Bs) => {
          const Gs = Math.max(ds.left - ss.x, 0, ss.x - ds.right),
            Ys = Math.max(ds.top - ss.y, 0, ss.y - ds.bottom),
            Xs = Math.hypot(Gs, Ys);
          Xs < fs && (fs = Xs, xs = Bs)
        })), xs
      },
      Wd = (ss, ds) => {
        const xs = Math.min(ss.bottom - ss.top, ds.bottom - ds.top) / 2;
        return Math.abs(ss.top - ds.top) > xs ? ss.top - ds.top : ss.left - ds.left
      },
      cd = ss => {
        let ds = -1;
        for (let xs = 0; xs < ss.length; xs++)(ds < 0 || Wd(ss[xs], ss[ds]) < 0) && (ds = xs);
        return ds
      };
    var Hd = xs(2034),
      vd = xs(10775),
      Ud = xs(10782);
    const Td = ss => {
        if ("death" !== ss || "inGame" !== rs.c.get("gameState") || "off" === (0, Ks.l)().quickChat || null === (0, Hd.e)()) return !1;
        const ds = (0, qs.h)("chat");
        return ds !== (0, qs.h)("menuConfirm") && ds !== (0, qs.h)("menuBack")
      },
      yd = new vd.c;
    var Zd = xs(5544),
      Cd = xs(10785),
      Ad = xs(10790);
    const zd = ss => {
        let ds = null;
        for (const xs of ss.querySelectorAll("[data-pad-tabs]"))(0, sj.p)(xs) && (!ds || Number(xs.dataset.padTabs) < Number(ds.dataset.padTabs)) && (ds = xs);
        return ds
      },
      ld = (ss, ds, xs, fs) => {
        ss.focusWhenFound((() => {
          const Bs = ss.pickInitial(ds);
          if (Bs && !xs.has(Bs) && (null === fs || void 0 === fs || !fs.contains(Bs))) return Bs;
          const Gs = ((ss, ds) => {
              const xs = ds => ss.getEnabledCandidates(ds).filter((ss => !ss.closest("[data-pad-tabs]")));
              for (const fs of (0, sj.i)(ds)) {
                const ss = xs(fs);
                if (ss.length > 0) return ss
              }
              return xs(ds)
            })(ss, ds).filter((ss => !xs.has(ss))),
            Ys = cd(Gs.map((ss => ss.getBoundingClientRect())));
          return Ys >= 0 ? Gs[Ys] : null
        }), 3e3)
      },
      od = (ss, ds, xs, fs) => {
        var Bs;
        const Gs = ((ss, ds) => {
          if (0 === ss.length) return null;
          const xs = ss.findIndex((ss => "true" === ss.dataset.padSelected));
          return xs < 0 ? ds > 0 ? ss[0] : ss[ss.length - 1] : ss[(xs + ds + ss.length) % ss.length]
        })([...xs.querySelectorAll("[data-pad-tab]")].filter((ss => (0, sj.p)(ss) && !(0, sj.w)(ss))), fs);
        if (!Gs) return;
        const Ys = null !== (Bs = null === ss || void 0 === ss ? void 0 : ss.getFocused()) && void 0 !== Bs ? Bs : null,
          Xs = !(null === Ys || void 0 === Ys || !Ys.isConnected) && xs.contains(Ys),
          rs = ss && !Xs ? new Set(ss.getEnabledCandidates(ds)) : null;
        (0, ks.c)(Gs), ss && (rs ? ld(ss, ds, rs, xs) : ss.setFocus(Gs, {
          byUser: !0
        }))
      },
      md = ss => {
        var ds;
        const xs = Zs(null !== (ds = cs(ss, "x")) && void 0 !== ds ? ds : ss),
          fs = (0, sj.e)(ss).filter((ss => !(0, sj.w)(ss))),
          Bs = fs.filter((ss => Cs(ss.getBoundingClientRect(), xs)));
        return (Bs.length > 0 ? Bs : fs).sort(((ss, ds) => Wd(ss.getBoundingClientRect(), ds.getBoundingClientRect())))
      },
      Id = (ss, ds, xs) => {
        const fs = [...ds.querySelectorAll("[data-pad-row]")].filter(sj.p),
          Bs = ss.getFocused(),
          Gs = Bs ? fs.findIndex((ss => ss.contains(Bs))) : -1;
        let Ys = 0,
          Xs = xs > 0 ? 0 : fs.length - 1;
        if (Gs >= 0 && Bs) Ys = Math.max(0, md(fs[Gs]).indexOf(Bs)), Xs = Gs + xs;
        else if (Bs) {
          const ss = Bs.getBoundingClientRect(),
            ds = fs.map((ds => {
              const fs = ds.getBoundingClientRect();
              return xs > 0 ? fs.top >= ss.top : fs.bottom <= ss.bottom
            }));
          Xs = xs > 0 ? ds.indexOf(!0) : ds.lastIndexOf(!0)
        }
        for (let rs = Xs; rs >= 0 && rs < fs.length; rs += xs) {
          const ds = md(fs[rs]);
          if (ds.length > 0) return void ss.setFocus(ds[Math.min(Ys, ds.length - 1)], {
            byUser: !0
          })
        }
      },
      Qd = (ss, ds, xs) => {
        var fs, Bs;
        const Gs = null !== (fs = null === ss || void 0 === ss ? void 0 : ss.getFocused()) && void 0 !== fs ? fs : null,
          Ys = null !== Gs && void 0 !== Gs && Gs.closest("[data-pad-row]") ? "x" : "y",
          Xs = null !== (Bs = Gs ? cs(Gs, Ys, ds) : null) && void 0 !== Bs ? Bs : vs(ds, Ys);
        if (!Xs) return;
        const rs = Gs ? (0, ks.z)(Gs) : null;
        if (ys(Xs, Ys, xs * ("y" === Ys ? Xs.clientHeight : Xs.clientWidth) * .85), !ss || !rs) return;
        const Es = Zs(Xs),
          qs = ss.getEnabledCandidates(ds).filter((ss => Xs.contains(ss) && Cs(ss.getBoundingClientRect(), Es))),
          Ns = bd(rs, qs.map((ss => ss.getBoundingClientRect())));
        Ns >= 0 && ss.setFocus(qs[Ns], {
          scroll: !1,
          byUser: !0
        })
      };
    let kd = null;
    const Pd = (ss, ds) => {
        var xs, fs;
        const Bs = ds.querySelector("[data-pad-friends-column]"),
          Gs = ss.getFocused();
        if (!Bs || !Gs || !Bs.contains(Gs)) return !1;
        const Ys = ss.getEnabledCandidates(ds).filter((ss => !Bs.contains(ss))),
          Xs = bd((0, ks.z)(Gs), Ys.map((ss => ss.getBoundingClientRect()))),
          rs = null === (xs = kd) || void 0 === xs ? void 0 : xs.deref();
        return ss.setFocus(null !== rs && void 0 !== rs && rs.isConnected ? rs : null !== (fs = Ys[Xs]) && void 0 !== fs ? fs : null, {
          byUser: !0
        }), !0
      },
      nd = ss => {
        const ds = (0, qs.h)(ss);
        return (0, Ls.F)(ds) || Ed.t.some((ss => (0, qs.h)(ss) === ds)) ? null : ds
      },
      Md = (ss, ds) => {
        const xs = nd(ds);
        return null !== xs && ss.wasPressed(xs)
      },
      td = function(ss, ds, xs) {
        let fs = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const Bs = (ss => {
            var ds, xs;
            return null !== (ds = null === (xs = zd(ss)) || void 0 === xs ? void 0 : xs.querySelector("[data-pad-tab][data-pad-selected='true']")) && void 0 !== ds ? ds : null
          })(ds),
          Gs = ss && Bs ? new Set(ss.getEnabledCandidates(ds)) : null;
        (0, Yd.d)(), xs === Xd.u.SETTINGS && (0, rd.m)(rs.c.get("openEverythingMenuName")) ? rs.c.set({
          openEverythingMenuName: xs
        }) : (0, rd.T)((0, Ad.e)("padMenuShortcut"), xs, fs), ss && Gs && Bs && ld(ss, ds, Gs, Bs.closest("[data-pad-tabs]"))
      },
      hd = ss => null !== ss.closest(".Dropdown-root") || null !== ss.querySelector(".Dropdown-root.is-open"),
      Dd = ss => null !== (0, Cd.e)() && "popup" !== ss.layer.kind && !zd(ss.root) && !hd(ss.root),
      sx = (0, Vs.d)(Ls._),
      jx = (0, Vs.d)(Ls._),
      dx = (ss, ds, xs) => {
        if (((ss, ds) => {
            const xs = (0, qs.h)("chat");
            return Td(ds) && ss.isHeld(xs) ? "hold" === yd.update(ss.wasPressed(xs), ss.isHeld(xs), performance.now(), Fs.c[(0, Ks.l)().tapHoldTime].wheelMs) && (Ns.d.consumeButton(xs), Es.k.EE(Ud.l), !0) : (yd.release(), !1)
          })(ds, xs.layer.kind)) return !0;
        const fs = xs.root;
        for (const [Ys, Xs] of [
            ["menuTabPrevious", -1],
            ["menuTabNext", 1]
          ])
          if (ds.wasPressed((0, qs.h)(Ys))) {
            const ds = hd(fs) ? null : zd(fs);
            if (ds) od(ss, fs, ds, Xs);
            else if (Dd(xs)) {
              var Bs;
              const ds = ss ? new Set(ss.getEnabledCandidates(fs)) : null;
              null !== (Bs = (0, Cd.e)()) && void 0 !== Bs && Bs(Xs) && ss && ds && ld(ss, fs, ds, null)
            } else ss && Id(ss, fs, Xs);
            return !0
          } for (const [Ys, Xs, rs] of [
            ["menuPageUp", -1, sx],
            ["menuPageDown", 1, jx]
          ]) {
          const xs = (0, qs.h)(Ys);
          if (ds.wasPressed(xs) && rs.reset(), rs.update(ds.isHeld(xs), performance.now())) return Qd(ss, fs, Xs), !0
        }
        const Gs = "popup" === xs.layer.kind;
        return Md(ds, "pause") ? (Gs || (0, rd.w)() && "menu" !== xs.layer.kind || td(ss, fs, (0, rd.w)() ? Xd.u.SETTINGS : (0, Zd.b)()), !0) : !!Md(ds, "leaderboard") && ("home" === xs.layer.kind ? (ss => {
          const ds = [...ss.querySelectorAll("[data-pad-notifications]")].find(sj.p);
          ds && (0, ks.c)(ds)
        })(fs) : Gs || td(ss, fs, Xd.u.LOBBY_LEADERBOARD, "inGame" === rs.c.get("gameState")), !0)
      },
      xx = (ss, ds, xs) => {
        if (dx(ss, ds, xs)) return !0;
        const fs = "home" === xs.layer.kind;
        if (ds.wasPressed((0, qs.h)("menuSecondary"))) {
          const ds = ss.getFocused(),
            Bs = ds ? Kd(ds) : null;
          if (Bs) return (0, ks.c)(Bs), !0;
          if (fs) {
            const ds = xs.root.querySelector("[data-pad-search] input");
            return ds && (0, sj.s)(ds, xs.root) ? (ss.setFocus(ds, {
              byUser: !0
            }), (0, ks.c)(ds)) : rs.c.set({
              searchOpen: !0
            }), !0
          }
        }
        return !(!fs || !Md(ds, "inventory")) && (((ss, ds) => {
          var xs, fs;
          const Bs = ds.querySelector("[data-pad-friends-column]");
          if (!Bs || !(0, sj.p)(Bs)) return void(0, rd.T)((0, Ad.e)("padMenuShortcut"), Xd.u.SOCIAL);
          if (Pd(ss, ds)) return;
          const Gs = null !== (xs = null === (fs = Bs.querySelector("[data-pad-friends-start]")) || void 0 === fs ? void 0 : fs.getBoundingClientRect().top) && void 0 !== xs ? xs : -1 / 0,
            Ys = ss.getEnabledCandidates(Bs),
            Xs = Ys.filter((ss => ss.getBoundingClientRect().top >= Gs)),
            rs = Xs.length > 0 ? Xs : Ys,
            Es = cd(rs.map((ss => ss.getBoundingClientRect())));
          ss.setFocus(Es >= 0 ? rs[Es] : null, {
            byUser: !0
          })
        })(ss, xs.root), !0)
      },
      fx = ss => {
        var ds, xs, fs;
        const Bs = (0, ks.D)(ss);
        if (null !== Bs) return Bs;
        const Gs = (null !== (ds = null !== (xs = null !== (fs = ss.getAttribute("aria-label")) && void 0 !== fs ? fs : ss.getAttribute("title")) && void 0 !== xs ? xs : ss.textContent) && void 0 !== ds ? ds : "").replace(/\s+/g, " ").trim();
        return Gs ? `${ss.tagName}:${Gs.slice(0,100)}` : null
      };
    class Jx {
      constructor() {
        this.remembered = new Map, this.history = []
      }
      enter(ss) {
        const ds = this.history.indexOf(ss);
        if (ds >= 0) {
          for (const ss of this.history.splice(ds + 1)) this.remembered.delete(ss);
          return !0
        }
        return this.remembered.delete(ss), this.history.push(ss), this.history.length > 32 && this.forget(this.history[0]), !1
      }
      forget(ss) {
        this.remembered.delete(ss);
        const ds = this.history.indexOf(ss);
        ds >= 0 && this.history.splice(ds, 1)
      }
      remember(ss, ds, xs, fs) {
        const Bs = fx(ds),
          Gs = (0, ks.D)(ds),
          Ys = null !== Gs && ((ss, ds) => {
            let xs = 0;
            for (const fs of ss.querySelectorAll("[data-pad-key], [href]"))
              if ((fs.getAttribute("data-pad-key") === ds || fs.getAttribute("href") === ds) && (xs++, xs > 1)) return !0;
            return !1
          })(xs, Gs) ? Math.max(0, this.twins(fs(), Gs).indexOf(ds)) : 0;
        this.remembered.set(ss, {
          element: new WeakRef(ds),
          identity: Bs,
          ordinal: Ys
        })
      }
      has(ss) {
        return this.remembered.has(ss)
      }
      recall(ss, ds) {
        var xs, fs;
        const Bs = this.remembered.get(ss);
        if (!Bs) return null;
        const Gs = Bs.element.deref();
        if (Gs && ds.includes(Gs)) return Gs;
        if (null === Bs.identity) return null;
        const Ys = this.twins(ds, Bs.identity);
        return null !== (xs = null !== (fs = Ys[Bs.ordinal]) && void 0 !== fs ? fs : Ys[0]) && void 0 !== xs ? xs : null
      }
      twins(ss, ds) {
        return ss.filter((ss => fx(ss) === ds))
      }
    }
    var Bx = xs(1501);
    const Gx = ss => {
        const ds = [];
        let xs = ss;
        for (; xs && xs !== document.body;) {
          const ss = getComputedStyle(xs).zIndex;
          "auto" !== ss && ds.push(Number(ss) || 0), xs = xs.parentElement
        }
        return ds.reverse()
      },
      Yx = (ss, ds) => {
        const xs = ((ss, ds) => {
          const xs = Math.max(ss.length, ds.length);
          for (let Gs = 0; Gs < xs; Gs++) {
            var fs, Bs;
            const xs = (null !== (fs = ss[Gs]) && void 0 !== fs ? fs : 0) - (null !== (Bs = ds[Gs]) && void 0 !== Bs ? Bs : 0);
            if (0 !== xs) return xs
          }
          return 0
        })(Gx(ss), Gx(ds));
        if (0 !== xs) return xs > 0;
        if (ss.contains(ds)) return !1;
        if (ds.contains(ss)) return !0;
        const fs = ss.compareDocumentPosition(ds);
        return !!(fs & Node.DOCUMENT_POSITION_PRECEDING) || !(fs & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      Xx = (ss, ds) => {
        var xs;
        return null !== (xs = Yx(ss.root, ds.root)) && void 0 !== xs ? xs : ss.order > ds.order
      },
      rx = (ss, ds) => ds.some((ds => !ds.contains(ss) && !ss.contains(ds) && !0 === Yx(ds, ss)));
    let Ex = null,
      qx = null,
      Nx = -1;
    const Kx = () => {
        var ss;
        const ds = null === (ss = document.timeline) || void 0 === ss ? void 0 : ss.currentTime,
          xs = "number" === typeof ds ? ds : null;
        if (null !== xs && xs === qx && Nx === (0, Bx.c)()) return Ex;
        let fs = null;
        const Bs = [],
          Gs = [...document.querySelectorAll("[data-pad-covers]")].filter(sj.p);
        for (const Ys of (0, Bx.f)()) {
          const ss = Ys.getRoot(),
            ds = !!ss && (0, sj.p)(ss) && !rx(ss, Gs);
          if (Ys.shown && !ds && Bs.push(Ys), Ys.shown = ds, !ss || !ds) continue;
          const xs = {
            layer: Ys,
            root: ss,
            order: Ys.order
          };
          fs && !Xx(xs, fs) || (fs = xs)
        }
        Ex = fs, qx = xs, Nx = (0, Bx.c)();
        for (const Ys of Bs)(0, Bx.g)(Ys);
        return Ex
      },
      wx = () => {
        const ss = Kx();
        return !(null === ss || void 0 === ss || !ss.layer.close) && (ss.layer.close(), qx = null, !0)
      },
      Lx = () => {
        var ss, ds;
        return null !== (ss = null === (ds = Kx()) || void 0 === ds ? void 0 : ds.root) && void 0 !== ss ? ss : null
      },
      Vx = ss => ss ? {
        ...ss,
        root: Lx()
      } : null;
    let Fx = null,
      ix = null,
      Ox = (0, Ks.l)().menuNavigation,
      px = null;
    const ux = new gs;
    let gx = null;
    Es.k.subscribe(Ks.i, (() => {
      const ss = (0, Ks.l)().menuNavigation;
      ss !== Ox && (Ox = ss, Fx = null, ix = null)
    }));
    const ex = () => {
        var ss;
        return null !== (ss = Fx) && void 0 !== ss ? ss : (0, Ks.l)().menuNavigation
      },
      Rx = ss => {
        if (cx()) {
          if (px = Vx(ss), "hybrid" === ex()) return ux.lock(), void(ix = ix ? null : Lx());
          Fx = "focus" === ex() ? "cursor" : "focus"
        }
      },
      Sx = () => {
        const ss = px;
        return px = null, ss
      };
    let bx = {
      root: null,
      firstSeenMs: -1 / 0,
      atMs: -1 / 0,
      has: !1
    };
    const Wx = function(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const xs = bx.root === ss,
          fs = xs ? bx.firstSeenMs : ds,
          Bs = bx.has || ds - fs > 1e3;
        return (!xs || !Bs || ds - bx.atMs > 250) && (bx = {
          root: ss,
          firstSeenMs: fs,
          atMs: ds,
          has: (0, sj.k)(ss)
        }), bx.has
      },
      cx = () => {
        const ss = Lx();
        return null !== ss && Wx(ss)
      },
      Hx = () => {
        const ss = Kx();
        return ix && (null === ss || void 0 === ss ? void 0 : ss.root) !== ix && (ix = null), (ss => {
          let {
            mode: ds,
            hasLayer: xs,
            hasCandidates: fs,
            hybridCursorEngaged: Bs
          } = ss;
          return xs ? "cursor" !== ds && fs() ? "hybrid" === ds && Bs ? "cursor" : "focus" : "cursor" : null
        })({
          mode: ex(),
          hasLayer: null !== ss,
          hasCandidates: () => null !== ss && Wx(ss.root),
          hybridCursorEngaged: null !== ix
        })
      },
      vx = () => "hybrid" === ex() && cx(),
      Ux = "pad-focused";
    var Tx = xs(5952),
      yx = xs(6824);
    const Zx = "[data-pad-destructive]",
      Cx = `${Zx}, [data-pad-back]`,
      Ax = ss => ({
        rect: ss.getBoundingClientRect(),
        destructive: ss.matches(Zx),
        closes: null !== ss.closest("[data-pad-close-button]"),
        unavailable: ss.matches("[data-pad-unavailable]")
      }),
      zx = ss => {
        let {
          destructive: ds,
          closes: xs,
          unavailable: fs
        } = ss;
        return ds ? xs ? 2 : 3 : fs ? 1 : 0
      },
      ax = ss => {
        let ds = -1;
        for (let xs = 0; xs < ss.length; xs++) {
          if (ds < 0) {
            ds = xs;
            continue
          }
          const fs = ss[xs],
            Bs = ss[ds];
          zx(fs) === zx(Bs) ? Wd(fs.rect, Bs.rect) < 0 && (ds = xs) : zx(fs) < zx(Bs) && (ds = xs)
        }
        return ds
      },
      lx = "[data-pad-tabs]",
      ox = "[data-pad-tab]",
      mx = (ss, ds) => {
        const xs = ss.querySelector(`${ox}[data-pad-selected='true']`);
        return xs && ds.includes(xs) ? xs : null
      },
      Ix = (ss, ds) => {
        let xs = ds;
        for (let fs = ds.parentElement; fs && !fs.contains(ss); fs = fs.parentElement) xs = fs;
        return xs
      };
    class Qx {
      constructor() {
        this.contentReturn = null
      }
      redirect(ss, ds, xs, fs) {
        var Bs, Gs;
        const Ys = ss.closest(lx),
          Xs = ds.closest(lx);
        var rs;
        if (Xs && Xs !== Ys) return Ys || (this.contentReturn = new WeakRef(ss)), null !== (rs = mx(Xs, xs)) && void 0 !== rs ? rs : ds;
        if (!Ys || Xs) return ds;
        const Es = Ix(ss, ds),
          qs = null === (Bs = this.contentReturn) || void 0 === Bs ? void 0 : Bs.deref();
        return qs && Es.contains(qs) && xs.includes(qs) ? qs : null !== (Gs = this.pickRegionStart(Es, cs(ds, "y", fs), xs)) && void 0 !== Gs ? Gs : ds
      }
      findTabContent(ss, ds, xs) {
        const fs = ss.closest(lx);
        if (!fs || !ss.matches(ox) || fs.contains(ds)) return null;
        const Bs = ds.closest(lx);
        if (Bs && Number(Bs.dataset.padTabs) <= Number(fs.dataset.padTabs)) return null;
        const Gs = Ix(ss, ds);
        return xs.some((ss => Gs.contains(ss) && !ss.closest(Cx))) || !ds.closest(Cx) ? Gs : null
      }
      pickContentStart(ss, ds, xs) {
        return this.contentReturn = null, this.pickRegionStart(ss, cs(ss, "y", xs), ds)
      }
      pickReplacedContentStart(ss, ds, xs, fs) {
        if (!ds.contains(ss)) return null;
        const Bs = Ix(ds, ss),
          Gs = xs.filter((ss => ds.contains(ss) && !Bs.contains(ss) && !ss.closest(Cx)));
        return 0 === Gs.length ? null : (this.contentReturn = null, this.pickRegionStart(ds, cs(Gs[0], "y", fs), Gs))
      }
      backToStrip(ss, ds, xs) {
        if (ss.closest(lx)) return null;
        const fs = zd(xs);
        for (const Bs of xs.querySelectorAll(lx)) {
          if (Number(Bs.dataset.padTabs) <= 1 || Bs === fs) continue;
          const Gs = mx(Bs, ds),
            Ys = Gs ? Ix(ss, Bs).parentElement : null;
          if (Gs && Ys && Ys !== xs && xs.contains(Ys)) return this.contentReturn = new WeakRef(ss), Gs
        }
        return null
      }
      pickRegionStart(ss, ds, xs) {
        const fs = Zs(ds),
          Bs = ss => {
            const ds = xs.filter((ds => ss.contains(ds) && !ds.closest(lx) && Cs(ds.getBoundingClientRect(), fs))),
              Bs = ax(ds.map(Ax));
            return Bs >= 0 ? ds[Bs] : null
          };
        for (const Gs of (0, sj.i)(ss)) {
          const ss = Bs(Gs);
          if (ss) return ss
        }
        for (const Gs of ss.querySelectorAll(lx)) {
          const ss = mx(Gs, xs);
          if (ss) return ss
        }
        return Bs(ss)
      }
    }
    const kx = "[data-pad-default-focus], .Dropdown-option.is-selected",
      Px = ".Dropdown-root.is-open > .Dropdown-menu",
      nx = "[data-pad-no-step-in]",
      Mx = "[data-pad-tabs]",
      tx = "[data-pad-press-area]",
      hx = ss => {
        let ds = ss;
        for (let xs = 0; ds && xs <= 4; xs++, ds = ds.parentElement) {
          const xs = ds.querySelector(".CircleInfo");
          if (xs) return ds === ss || ds.querySelectorAll(sj.b).length <= 1 ? xs : null;
          if (ds !== ss && ds.querySelectorAll(sj.b).length > 1) return null
        }
        return null
      },
      Dx = (ss, ds, xs) => {
        (0, ks.q)(ss, ds, xs);
        const fs = null !== ss && void 0 !== ss && ss.isConnected ? hx(ss) : null,
          Bs = hx(ds);
        fs !== Bs && (0, ks.q)(fs, Bs, Bs ? (0, ks.z)(Bs) : xs, {
          leaveBelow: ss,
          enterBelow: ds
        })
      },
      sf = ss => ss.getBoundingClientRect(),
      jf = (ss, ds, xs) => {
        const fs = new Set(xs);
        for (let Bs = ss; Bs; Bs = Bs === ds ? null : Bs.parentElement)
          if (fs.has(Bs)) return Bs;
        return null
      },
      df = (ss, ds) => !ss.root || ss.root === ds || ds.matches(Px) && ss.root.contains(ds);
    const xf = new class {
      constructor() {
        this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new Jx, this.tabStripNav = new Qx, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepeatKey = null, this.confirmRepeated = !1, this.confirmRepeat = (0, Vs.d)(Ls.s), this.dpadRepeats = new Map(Ls.A.map((ss => [ss, (0, Vs.d)(Ls.B)]))), this.stickRepeat = new Ls.c((0, Vs.d)(Ls.ab)), this.lastRefocusCheckMs = -1 / 0, this.enteredLayerAtMs = 0, this.lastFocusedCentre = null, this.lastActivatedKey = null, this.lastActivated = null, this.lastActivatedAtMs = -1 / 0, this.pendingFocus = null, this.tabOpenWait = null, this.retryMove = null, this.scrollRemainder = {
          x: 0,
          y: 0
        }, this.wasActive = !1, this.layerKind = null, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.listeners = new Set, this.dropdownLayers = new WeakMap, this.dropdownLayerCounter = 0
      }
      install() {
        const ss = Ns.d.register({
            name: "focus",
            isActive: () => (0, ws.m)() && "focus" === Hx(),
            onFrame: ss => {
              this.onFrame(ss)
            },
            onDeactivate: () => {
              this.deactivate()
            },
            wakePressActs: ss => (0, Ns.f)(ss) || ss === (0, qs.h)("menuConfirm") && (0, ks.J)((0, ws.e)())
          }),
          ds = (0, Bx.j)((ss => {
            const ds = (0, Bx.p)(ss);
            null === ss.memoryKey && this.memory.forget(ds), ds === this.layerKey && (this.layerKey = null)
          }));
        let xs = -1 / 0;
        const fs = Ys.f.onFrame((ss => {
            (0, ws.m)() || ss.timestampMs - xs < 100 || (xs = ss.timestampMs, Kx())
          })),
          Bs = ss => {
            ss.isTrusted && ss.target instanceof Element && Ys.f.getActivePad() && this.noteChosenStop(ss.target)
          };
        return document.addEventListener("click", Bs, !0), () => {
          ss(), ds(), fs(), document.removeEventListener("click", Bs, !0), this.deactivate()
        }
      }
      noteChosenStop(ss) {
        var ds, xs;
        const fs = Kx();
        if (!fs || !fs.root.contains(ss)) return;
        const Bs = null !== (ds = null === (xs = ss.closest(".Dropdown-root")) || void 0 === xs ? void 0 : xs.querySelector(".Dropdown-control")) && void 0 !== ds ? ds : ss,
          Gs = jf(Bs, fs.root, this.getEnabledCandidates(fs.root));
        if (!Gs) return;
        const Ys = (0, Bx.p)(fs.layer);
        Ys === this.layerKey && fs.root === this.layerRoot || this.beginLayer(fs, Ys), this.wasActive ? this.setFocus(Gs, {
          scroll: !1,
          byUser: !0
        }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = Gs, this.lastFocusedCentre = (0, ks.z)(Gs), this.rememberFocus(Gs), this.notify())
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
          this.stickRepeat.reset(), null !== (ss = this.focused) && void 0 !== ss && ss.isConnected && Dx(this.focused, null, (0, ks.z)(this.focused)), this.notify()
        }
      }
      setFocus(ss) {
        var ds;
        let {
          scroll: xs = !0,
          byUser: fs = !1
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (fs && (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1), ss === this.focused) return;
        const Bs = null !== (ds = this.focused) && void 0 !== ds && ds.isConnected ? this.focused : null;
        if (this.focused = ss, ss) {
          xs && (ss.classList.add(Ux), ss.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: "instant"
          })), fs && ((ss, ds) => {
            const xs = ds.closest("[data-pad-friends-column]");
            xs && ss && !xs.contains(ss) && (kd = new WeakRef(ss))
          })(Bs, ss);
          const ds = (0, ks.z)(ss);
          this.lastFocusedCentre = ds, this.movedInLayer && this.rememberFocus(ss), Dx(Bs, ss, ds), "false" === ss.getAttribute("aria-pressed") && ss.closest("[data-pad-select-on-focus]") && (0, ks.c)(ss)
        } else Bs && Dx(Bs, null, (0, ks.z)(Bs));
        this.notify()
      }
      rememberFocus(ss) {
        const ds = this.layerRoot;
        this.layerKey && ds && this.memory.remember(this.layerKey, ss, ds, (() => this.getEnabledCandidates(ds)))
      }
      noteCursorActivation(ss) {
        const ds = Kx();
        if (!ds || !ds.root.contains(ss)) return;
        const xs = this.getEnabledCandidates(ds.root),
          fs = new Set(xs);
        let Bs = ss;
        for (; Bs && !fs.has(Bs);) Bs = Bs === ds.root ? null : Bs.parentElement;
        if (!(Bs instanceof HTMLElement)) return;
        const Gs = (0, Bx.p)(ds.layer);
        this.memory.enter(Gs), this.memory.remember(Gs, Bs, ds.root, (() => xs))
      }
      notePageEnteredByCursor(ss) {
        return this.memory.enter(ss)
      }
      recallStop(ss, ds) {
        return this.findRemembered(ss, ds)
      }
      focusWhenFound(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500,
          xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.pendingFocus = {
          find: ss,
          untilMs: performance.now() + ds,
          holdWhile: xs
        }
      }
      getEnabledCandidates(ss) {
        return (0, sj.e)(ss).filter((ss => !(0, sj.w)(ss)))
      }
      onFrame(ss) {
        var ds;
        const xs = Kx();
        if (!xs) return;
        const fs = null !== (ds = this.findOpenDropdown(xs)) && void 0 !== ds ? ds : xs,
          Bs = performance.now(),
          Gs = (0, Bx.p)(fs.layer);
        if (Gs !== this.layerKey || fs.root !== this.layerRoot) {
          const ds = this.focused;
          if (null !== this.layerKey && fs.root === this.layerRoot && ds && (0, sj.s)(ds, fs.root)) this.continueLayer(Gs, ds), this.wasActive || this.resume(fs.root, Bs);
          else {
            const ds = !this.wasActive && !ss.wokeDevice,
              Ys = "death" === this.layerKind || ds,
              Xs = this.enterLayer(fs, Gs);
            "popup" !== fs.layer.kind || fs !== xs || Xs ? "menu" === fs.layer.kind && Ys && "inGame" === rs.c.get("gameState") && !(0, Yd.g)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = Bs + Tx.b) : (this.pressGuardExtends = ds, this.pressGuardUntilMs = Bs + (ds ? Tx.b : Ys ? 500 : 250))
          }
        } else this.wasActive || this.resume(fs.root, Bs);
        if (this.layerKind = fs.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), ss.wokeDevice && this.focusPointedStop(fs.root), this.validateFocus(fs, Bs), Bs < this.pressGuardUntilMs && this.pressGuardExtends && (ss.wasPressed((0, qs.h)("menuConfirm")) || ss.wasPressed((0, qs.h)("menuBack"))) && (this.pressGuardUntilMs = Bs + Tx.b), Bs >= this.pressGuardUntilMs && this.handleButtons(ss, fs)) return;
        const Ys = "hybrid" === ex();
        if (Ys && (ss => {
            const ds = Lx();
            return ds !== gx && (gx = ds, ux.lock()), ux.update(ss, (0, Ks.l)().moveDeadzone)
          })(ss.leftStick)) return Xs = this.getHandoff(), px = Vx(Xs), ix = Lx(), void Ns.d.handOffHeldInput();
        var Xs;
        this.handleDirections(ss, fs, Bs, !Ys), this.handleScroll(ss, fs)
      }
      findOpenDropdown(ss) {
        const ds = ss.root.querySelector(Px);
        if (!ds || !(0, sj.p)(ds)) return null;
        let xs = this.dropdownLayers.get(ds);
        return xs || (this.dropdownLayerCounter++, xs = {
          id: `dropdown-${this.dropdownLayerCounter}`,
          kind: ss.layer.kind,
          getRoot: () => ds,
          close: () => {
            (0, ks.l)(ds)
          },
          memoryKey: null
        }, this.dropdownLayers.set(ds, xs)), {
          layer: xs,
          root: ds,
          order: ss.order
        }
      }
      focusPointedStop(ss) {
        const ds = (0, ws.e)(),
          xs = ds ? document.elementFromPoint(ds.x, ds.y) : null;
        if (!xs || !ss.contains(xs)) return;
        const fs = jf(xs, ss, this.getEnabledCandidates(ss));
        fs && this.setFocus(fs, {
          scroll: !1,
          byUser: !0
        })
      }
      enterLayer(ss, ds) {
        const xs = this.beginLayer(ss, ds),
          fs = Sx();
        return fs && df(fs, ss.root) ? (this.takeOver(ss.root, fs, this.enteredLayerAtMs), xs) : (this.restoreLayerFocus(ss.root, xs), xs)
      }
      beginLayer(ss, ds) {
        return this.layerKey = ds, this.layerRoot = ss.root, this.lastActivatedKey = null, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoreOnFocusLoss = !1, this.retryMove = null, this.pendingFocus = null, this.confirmPressedOn = null, this.lastRefocusCheckMs = -1 / 0, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.enteredLayerAtMs = performance.now(), this.lastFocusedCentre = null, this.memory.enter(ds)
      }
      restoreLayerFocus(ss, ds) {
        const xs = ds && this.layerKey ? this.findRemembered(ss, this.layerKey) : null;
        this.restoredFromMemory = null !== xs, this.setFocus(null !== xs && void 0 !== xs ? xs : this.pickInitial(ss, {
          waitForContent: !0
        }))
      }
      continueLayer(ss, ds) {
        this.layerKey = ss;
        const xs = this.memory.enter(ss);
        this.restoreOnFocusLoss = xs, this.movedInLayer && !xs && this.rememberFocus(ds)
      }
      resume(ss, ds) {
        var xs;
        const fs = Sx();
        fs && df(fs, ss) ? this.takeOver(ss, fs, ds) : null !== (xs = this.focused) && void 0 !== xs && xs.isConnected && Dx(null, this.focused, (0, ks.z)(this.focused))
      }
      pickPreferred(ss) {
        var ds;
        return null !== (ds = this.layerKey ? this.findRemembered(ss, this.layerKey) : null) && void 0 !== ds ? ds : this.pickInitial(ss, {
          waitForContent: !0
        })
      }
      findRemembered(ss, ds) {
        return this.memory.has(ds) ? this.memory.recall(ds, this.getEnabledCandidates(ss)) : null
      }
      getHandoff() {
        var ss, ds, xs;
        const fs = null !== (ss = this.focused) && void 0 !== ss && ss.isConnected ? this.focused : null,
          Bs = null !== (ds = this.layerRoot) && void 0 !== ds && ds.isConnected ? this.layerRoot : null;
        return {
          point: fs ? (0, ks.z)(fs) : null !== (xs = this.lastFocusedCentre) && void 0 !== xs ? xs : this.getLayerStartPoint(Bs),
          element: fs,
          direction: null
        }
      }
      getLayerStartPoint(ss) {
        if (!ss) return {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2
        };
        const ds = this.pickInitial(ss, {
          includeDisabled: !0
        });
        return (0, ks.z)(null !== ds && void 0 !== ds ? ds : ss)
      }
      takeOver(ss, ds, xs) {
        const {
          element: fs,
          direction: Bs,
          point: Gs
        } = ds, Ys = fs instanceof HTMLElement && (0, sj.s)(fs, ss) ? fs : null;
        if (!Bs) {
          const ds = this.focused;
          return Ys ? this.setFocus(Ys, {
            scroll: !1,
            byUser: !0
          }) : this.focusNearest(ss, Gs), void(this.focused && this.focused === ds && this.focused.isConnected && Dx(null, this.focused, (0, ks.z)(this.focused)))
        }
        if (this.dpadRepeats.get(Bs).update(!0, xs), Ys) return this.setFocus(Ys, {
          scroll: !1,
          byUser: !0
        }), void this.move(ss, Bs, xs, !0);
        const Xs = this.getEnabledCandidates(ss),
          rs = Xs.map(sf),
          Es = ud(new DOMRect(Gs.x, Gs.y, 0, 0), rs, Bs),
          qs = Es >= 0 ? Es : bd(Gs, rs);
        this.setFocus(qs >= 0 ? Xs[qs] : this.pickInitial(ss), {
          byUser: !0
        })
      }
      focusNearest(ss, ds) {
        const xs = this.getEnabledCandidates(ss),
          fs = bd(ds, xs.map(sf));
        this.setFocus(fs >= 0 ? xs[fs] : this.pickInitial(ss), {
          byUser: !0
        })
      }
      pickDefault(ss) {
        let {
          includeDisabled: ds = !1,
          exclude: xs = null
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const fs = [...ss.querySelectorAll(kx)].filter((fs => (null === xs || void 0 === xs || !xs.has(fs)) && (ds ? (0, sj.A)(fs, ss) : (0, sj.s)(fs, ss)))),
          Bs = ax(fs.map(Ax));
        return Bs >= 0 ? fs[Bs] : null
      }
      pickNewAreaStart(ss, ds) {
        const xs = [...ss.querySelectorAll(tx)].filter(sj.p);
        for (const fs of [...(0, sj.i)(ss), ...xs]) {
          if (ds.has(fs)) continue;
          const ss = this.getEnabledCandidates(fs),
            xs = ax(ss.map(Ax));
          if (xs >= 0) return ss[xs]
        }
        return null
      }
      pickInitial(ss) {
        let {
          includeDisabled: ds = !1,
          waitForContent: xs = !1,
          enteredAtMs: fs = this.enteredLayerAtMs
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Bs = this.pickDefault(ss, {
          includeDisabled: ds
        });
        if (Bs) return Bs;
        const Gs = ss => ds ? (0, sj.e)(ss) : this.getEnabledCandidates(ss);
        let Ys = [];
        for (const Ks of (0, sj.i)(ss))
          if (Ys = Gs(Ks), Ys.length > 0) break;
        if (0 === Ys.length) {
          if (xs && performance.now() - fs < 1e4 && (0, sj.o)(ss)) return null;
          Ys = Gs(ss)
        }
        const Xs = Ys.map(sf),
          rs = Zs(null),
          Es = Ys.filter(((ss, ds) => Cs(Xs[ds], rs))),
          qs = Es.length > 0 ? Es : Ys,
          Ns = ax(qs.map(Ax));
        return Ns >= 0 ? qs[Ns] : null
      }
      validateFocus(ss, ds) {
        if (this.pendingFocus) {
          var xs, fs;
          const Bs = this.pendingFocus.find();
          if (Bs && (0, sj.s)(Bs, ss.root)) return this.pendingFocus = null, void this.setFocus(Bs, {
            byUser: !0
          });
          ds > this.pendingFocus.untilMs && (null === (xs = (fs = this.pendingFocus).holdWhile) || void 0 === xs || !xs.call(fs)) && (this.pendingFocus = null)
        }
        const Bs = this.focused,
          Gs = !!Bs && (0, sj.s)(Bs, ss.root);
        if (!(!Gs && Bs && Bs === this.lastActivated && ds - this.lastActivatedAtMs < 5e3 && ss.root.contains(Bs) && (0, sj.p)(Bs) && (0, sj.w)(Bs))) {
          if (!Gs && this.restoreOnFocusLoss && this.layerKey) return this.restoreOnFocusLoss = !1, this.movedInLayer = !1, this.scrolledInLayer = !1, this.enteredLayerAtMs = ds, void this.restoreLayerFocus(ss.root, !0);
          if ((!Gs || !this.movedInLayer && !this.scrolledInLayer) && !(ds - this.lastRefocusCheckMs < (Gs ? 200 : 50)))
            if (this.lastRefocusCheckMs = ds, Gs) {
              const xs = ds - this.enteredLayerAtMs < 15e3 ? this.pickPreferred(ss.root) : null,
                fs = null !== xs && void 0 !== xs ? xs : this.restoredFromMemory ? null : this.pickDefault(ss.root);
              fs && fs !== Bs && this.setFocus(fs)
            } else {
              if (this.lastFocusedCentre && this.movedInLayer) {
                const ds = this.pendingFocus;
                return this.focusNearest(ss.root, this.lastFocusedCentre), void(this.pendingFocus = ds)
              }
              this.setFocus(this.pickPreferred(ss.root))
            }
        }
      }
      handleButtons(ss, ds) {
        if (ss.wasPressed((0, qs.h)("menuToggleCursor"))) return Rx(this.getHandoff()), !0;
        if (ss.wasPressed((0, qs.h)("menuBack"))) {
          const ss = (0, ks.l)(ds.root);
          return ss ? this.setFocus(ss, {
            byUser: !0
          }) : Pd(this, ds.root) || ((0, ks.g)(ds.root) ? this.returnToOpener(ds.root) : this.backToStrip(ds.root) || wx()), !0
        }
        const xs = (0, qs.h)("menuConfirm");
        var fs, Bs;
        ss.wasPressed(xs) && (this.confirmPressedOn = this.focused, this.confirmRepeatKey = null !== (fs = null === (Bs = this.focused) || void 0 === Bs ? void 0 : Bs.getAttribute("data-pad-repeat")) && void 0 !== fs ? fs : null, this.confirmRepeated = ss.wokeDevice, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now()));
        if (ss.wasReleased(xs)) {
          const ss = this.confirmPressedOn;
          if (this.confirmPressedOn = null, ss && !this.confirmRepeated && ss === this.focused && ss.isConnected && !(0, sj.w)(ss)) {
            const xs = ss.matches("[data-pad-tab]") ? ss.closest(Mx) : null;
            xs ? this.enterTab(ss, xs, ds.root, performance.now()) : this.activate(ss)
          }
          return !0
        }
        return this.repeatConfirm(ss, xs), xx(this, ss, ds)
      }
      repeatConfirm(ss, ds) {
        const xs = this.confirmPressedOn;
        xs && null !== this.confirmRepeatKey && ss.isHeld(ds) && (xs === this.focused && xs.isConnected && !(0, sj.w)(xs) && xs.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? xs.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.confirmRepeated = !0, this.activate(xs)) : this.confirmRepeatKey = null)
      }
      backToStrip(ss) {
        const ds = this.focused;
        if (!(0, Ks.l)().menuBackToCategories) return !1;
        const xs = null !== ds && void 0 !== ds && ds.isConnected ? this.tabStripNav.backToStrip(ds, this.getEnabledCandidates(ss), ss) : null;
        return xs && this.setFocus(xs, {
          byUser: !0
        }), null !== xs
      }
      returnToOpener(ss) {
        const ds = this.lastActivatedKey;
        ds && (this.lastActivatedKey = null, this.focusWhenFound((() => {
          var xs;
          return null !== (xs = this.getEnabledCandidates(ss).find((ss => (0, ks.D)(ss) === ds))) && void 0 !== xs ? xs : null
        })))
      }
      activate(ss) {
        var ds;
        if ((0, yx.c)(ss) || (0, ks.F)(ss)) return;
        this.lastActivatedKey = null !== (ds = (0, ks.D)(ss)) && void 0 !== ds ? ds : this.lastActivatedKey, this.lastActivated = ss, this.lastActivatedAtMs = performance.now(), this.rememberFocus(ss);
        const xs = this.layerRoot;
        if (xs) {
          const ds = new Set(xs.querySelectorAll(kx)),
            fs = new Set(xs.querySelectorAll(`[data-pad-initial-area], ${tx}`)),
            Bs = this.lastActivatedAtMs;
          this.focusWhenFound((() => {
            var Bs;
            return (0, sj.s)(ss, xs) ? null : null !== (Bs = this.pickDefault(xs, {
              exclude: ds
            })) && void 0 !== Bs ? Bs : this.pickNewAreaStart(xs, fs)
          }), 5e3, (() => ss.isConnected && (0, sj.w)(ss) && performance.now() - Bs < 6e4))
        }(0, ks.c)(ss), (0, ks.j)(ss)
      }
      handleDirections(ss, ds, xs, fs) {
        const Bs = Td(ds.layer.kind) ? (0, qs.h)("chat") : null;
        for (const Xs of Ls.A) {
          this.dpadRepeats.get(Xs).update(ss.isHeld(Xs), xs) && (Xs !== Bs || ss.wasPressed(Xs)) && this.move(ds.root, Xs, xs, !0)
        }
        const Gs = fs ? (0, Ls.i)(ss.leftStick, (0, Ks.l)().moveDeadzone) : {
            x: 0,
            y: 0
          },
          Ys = this.stickRepeat.update((0, Ls.cb)(Gs), xs);
        if (Ys && this.move(ds.root, Ys, xs, !0), this.retryMove && xs >= this.retryMove.atMs) {
          const {
            direction: ss
          } = this.retryMove;
          this.retryMove = null, this.move(ds.root, ss, xs, !1)
        }
      }
      move(ss, ds, xs, fs) {
        var Bs;
        let Gs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.pendingFocus && this.pendingFocus === (null === (Bs = this.tabOpenWait) || void 0 === Bs ? void 0 : Bs.wait) && ds === this.tabOpenWait.direction) return;
        this.pendingFocus = null;
        const Ys = this.focused;
        if (!Ys || !Ys.isConnected) {
          const ds = this.pickInitial(ss);
          return void(ds && this.setFocus(ds, {
            byUser: !0
          }))
        }
        const Xs = "Left" === ds || "Right" === ds,
          rs = Xs ? (0, yx.c)(Ys) : null;
        if (rs) return void rs.adjust("Left" === ds ? -1 : 1);
        const Es = ss => null !== ss.closest("[data-pad-friends-column]"),
          qs = Es(Ys),
          Ns = sf(Ys),
          Ks = Xs || Ys.closest(Mx) ? null : (ss => {
            const ds = new Map;
            return xs => {
              const fs = xs.closest(Mx);
              if (!fs) return !1;
              let Bs = ds.get(fs);
              if (void 0 === Bs) {
                const xs = sf(fs);
                Bs = pd(ss, xs) && (xs.right <= ss.left || xs.left >= ss.right), ds.set(fs, Bs)
              }
              return Bs
            }
          })(Ns),
          ws = null !== Ys.closest(nx),
          Ls = this.getEnabledCandidates(ss).filter((ss => ss !== Ys && (Xs || Es(ss) === qs) && !(null !== Ks && void 0 !== Ks && Ks(ss)) && (ws || !ss.closest(nx)))),
          Vs = Ls.map(sf),
          Fs = cs(Ys, "y", ss),
          is = Zs(Fs);
        if (!Gs && !Cs(Ns, is)) {
          const ss = Ls.filter(((ss, ds) => Cs(Vs[ds], is)));
          if (ss.length > 0) {
            const ds = {
              x: is.left + is.width / 2,
              y: is.top + is.height / 2
            };
            return void this.setFocus(ss[bd(ds, ss.map(sf))], {
              byUser: !0
            })
          }
        }
        const Os = Xs ? ((ss, ds, xs) => {
            const fs = sf(ss),
              Bs = ss.closest(Mx),
              Gs = Bs ? sf(Bs) : null;
            return ds.map(((ds, Ys) => {
              const Xs = xs[Ys];
              if (Xs.bottom > fs.top && Xs.top < fs.bottom) return !0;
              const rs = ds.closest(Mx);
              if (Bs && Gs) return rs !== Bs && (null !== rs || Xs.bottom <= Gs.top || Xs.top >= Gs.bottom);
              if (rs) return !pd(fs, sf(rs));
              let Es = ss;
              for (let xs = ss.parentElement; xs && !xs.contains(ds); xs = xs.parentElement) Es = xs;
              const qs = sf(Es);
              return Xs.right > qs.left && Xs.left < qs.right
            }))
          })(Ys, Ls, Vs) : void 0,
          ps = Xs && !Ys.closest(Mx) ? (ss => ss.map((ss => !ss.closest(Cx))))(Ls) : void 0,
          us = ((ss, ds) => {
            const xs = [];
            for (let Bs = ss; Bs; Bs = Bs.parentElement) xs.push(Bs);
            const fs = new Map;
            return xs.forEach(((ss, ds) => {
              fs.set(ss, xs.length - 1 - ds)
            })), ds.map((ss => {
              for (let ds = ss; ds; ds = ds.parentElement) {
                const ss = fs.get(ds);
                if (void 0 !== ss) return ss
              }
              return -1
            }))
          })(Ys, Ls),
          gs = Xs ? "x" : "y",
          es = cs(Ys, gs, ss);
        let Rs = ud(Ns, Vs, ds, us, Os, ps);
        if (Rs >= 0 && es && !es.contains(Ls[Rs])) {
          const ss = Ls.flatMap(((ss, ds) => es.contains(ss) ? [ds] : [])),
            xs = ds => ds && ss.map((ss => ds[ss])),
            fs = ud(Ns, ss.map((ss => Vs[ss])), ds, ss.map((ss => us[ss])), xs(Os), xs(ps));
          Rs = fs >= 0 ? ss[fs] : Rs
        }
        if (Rs >= 0) return void this.moveTo(Ys, Ls[Rs], Ls, ss, ds, Gs);
        if (!fs) return;
        const Ss = "Right" === ds || "Down" === ds ? 1 : -1;
        if (es && Ts(es, gs, Ss)) {
          const ss = "y" === gs ? es.clientHeight : es.clientWidth;
          ys(es, gs, Ss * ss * .5), this.retryMove = {
            direction: ds,
            atMs: xs + 80
          }
        }
      }
      moveTo(ss, ds, xs, fs, Bs, Gs) {
        const Ys = this.tabStripNav.findTabContent(ss, ds, xs);
        Ys && "true" !== ss.dataset.padSelected ? this.openTab(ss, Ys, fs, Bs) : Gs && !Ys || this.setFocus(this.tabStripNav.redirect(ss, ds, xs, fs), {
          byUser: !0
        })
      }
      openTab(ss, ds, xs, fs) {
        const Bs = ds.parentElement;
        (0, ks.c)(ss), this.focusWhenFound((() => "true" !== ss.dataset.padSelected ? null : ds.isConnected ? this.tabStripNav.pickContentStart(ds, this.getEnabledCandidates(xs), xs) : Bs ? this.tabStripNav.pickReplacedContentStart(ss, Bs, this.getEnabledCandidates(xs), xs) : null), 3e3), this.tabOpenWait = {
          wait: this.pendingFocus,
          direction: fs
        }
      }
      enterTab(ss, ds, xs, fs) {
        this.move(xs, (ss => {
          const ds = [...ss.querySelectorAll(ox)].filter((ds => ds.closest(lx) === ss));
          if (ds.length >= 2) {
            const ss = ds[0].getBoundingClientRect(),
              xs = ds[1].getBoundingClientRect();
            return Math.abs(xs.top - ss.top) > Math.abs(xs.left - ss.left) ? "Right" : "Down"
          }
          const xs = ss.getBoundingClientRect();
          return xs.height > xs.width ? "Right" : "Down"
        })(ds), fs, !1, !0), this.focused !== ss || this.pendingFocus || this.activate(ss)
      }
      handleScroll(ss, ds) {
        const xs = (0, Ls.i)(ss.rightStick, .2);
        if (0 === xs.x && 0 === xs.y) return void(this.scrollRemainder = {
          x: 0,
          y: 0
        });
        const fs = ss.dtMs / 1e3;
        for (const Gs of ["x", "y"]) {
          var Bs;
          const ss = xs[Gs];
          if (0 === ss) continue;
          const Ys = null !== (Bs = cs(this.focused, Gs, ds.root)) && void 0 !== Bs ? Bs : vs(ds.root, Gs);
          if (!Ys) continue;
          const Xs = Math.sign(ss) * ss * ss * 1500 * fs + this.scrollRemainder[Gs],
            rs = Math.trunc(Xs);
          this.scrollRemainder[Gs] = Xs - rs, 0 !== rs && (ys(Ys, Gs, rs), this.scrolledInLayer = !0)
        }
      }
    };
    var ff = xs(10254);
    var Jf = xs(10793);
    const Bf = {
        duration: 80,
        strongMagnitude: .2,
        weakMagnitude: .2,
        needsPadInUse: !1
      },
      Gf = {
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
          ...Bf,
          minIntervalMs: 1e3
        },
        preview: {
          ...Bf,
          minIntervalMs: 0
        }
      };
    const Yf = new class {
        constructor(ss) {
          this.deps = ss, this.lastPlayedMs = {}, this.loggedFailure = !1, this.logFailure = ss => {
            this.loggedFailure || (this.loggedFailure = !0, console.warn("Controller vibration failed; further failures are not logged.", ss))
          }
        }
        play(ss, ds) {
          const xs = Gf[ss];
          if (!this.deps.isVibrationOn() || xs.needsPadInUse && !this.deps.isPadInUse()) return !1;
          const fs = this.lastPlayedMs[ss];
          if (void 0 !== fs && ds - fs < xs.minIntervalMs) return !1;
          const Bs = this.deps.getActuator();
          if (!Bs) return !1;
          this.lastPlayedMs[ss] = ds;
          const {
            duration: Gs,
            strongMagnitude: Ys,
            weakMagnitude: Xs
          } = xs;
          try {
            Bs.playEffect("dual-rumble", {
              duration: Gs,
              strongMagnitude: Ys,
              weakMagnitude: Xs
            }).catch(this.logFailure)
          } catch (rs) {
            this.logFailure(rs)
          }
          return !0
        }
      }({
        getActuator: () => (ss => {
          const ds = null === ss || void 0 === ss ? void 0 : ss.vibrationActuator;
          return "function" === typeof(null === ds || void 0 === ds ? void 0 : ds.playEffect) ? ds : null
        })(Ys.f.getActiveGamepad()),
        isVibrationOn: () => (0, Ks.l)().vibration,
        isPadInUse: ws.m
      }),
      Xf = ss => {
        Yf.play(ss, performance.now())
      };
    var rf = xs(10256),
      Ef = xs(4644),
      qf = xs(788),
      Nf = xs(31),
      Kf = xs(1034);
    class wf {
      constructor(ss) {
        this.deps = ss
      }
      check() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const ds = this.deps.isPadActive() ? this.deps.getPadFamily() : null;
        if (!ds) return "skipped";
        const xs = ss ? this.deps.getVisitId() : this.deps.peekVisitId();
        return null === xs || this.deps.readReportedVisitId() === xs ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(xs), this.deps.iE(ds, this.deps.getInputType()), "reported") : "notReady"
      }
    }
    const Lf = "controllerUsageReportedVisit";
    var Vf = xs(1636),
      Ff = xs(2102),
      Of = xs(1015),
      pf = xs(1765),
      uf = xs(1477);
    const gf = ss => ({
        translationKey: `controller:${ss}`
      }),
      ef = {
        A: "A",
        B: "B",
        X: "X",
        Y: "Y",
        LB: "LB",
        RB: "RB",
        LT: "LT",
        RT: "RT",
        View: gf("padButtonView"),
        Menu: gf("padButtonMenu"),
        LS: "L3",
        RS: "R3",
        Up: gf("padButtonDpadUp"),
        Down: gf("padButtonDpadDown"),
        Left: gf("padButtonDpadLeft"),
        Right: gf("padButtonDpadRight"),
        Home: gf("padButtonHome"),
        LeftStick: gf("padButtonLeftStick"),
        RightStick: gf("padButtonRightStick")
      },
      Rf = {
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
          View: gf("padButtonCreate"),
          Menu: gf("padButtonOptions")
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
      Sf = (ss, ds) => {
        var xs;
        const fs = null !== (xs = Rf[ss][ds]) && void 0 !== xs ? xs : ef[ds];
        return "string" === typeof fs ? fs : (0, Bs.B)(uf.h.get().getCurrentLanguageCode(), fs.translationKey)
      },
      bf = ss => {
        let {
          glyph: ds,
          family: xs,
          className: fs
        } = ss;
        const Bs = (0, ws.C)(),
          Gs = null !== xs && void 0 !== xs ? xs : Bs,
          Ys = (0, rf.f)(Gs, ds);
        return (0, ls.jsx)("span", {
          className: as()("ControllerGlyph", fs),
          role: "img",
          "aria-label": Sf(Gs, ds),
          style: {
            "--pad-glyph-mask": `url(${Ys})`,
            "--pad-glyph-aspect": (0, rf.d)(Gs, ds)
          }
        })
      };
    var Wf = xs(2307);
    const Hf = ss => {
      let {
        action: ds
      } = ss;
      const {
        t: xs
      } = (0, Bs.I)();
      switch (ds.kind) {
        case "reload":
          return (0, ls.jsx)("span", {
            children: xs("controller:gameplayReload")
          });
        case "specialAction":
          return null;
        case "customButton":
          return (0, ls.jsx)(Wf.e, {
            text: ds.description ? [{
              icon: ds.icon
            }, ` ${ds.description}`] : [{
              icon: ds.icon
            }]
          });
        case "touchButton":
          return (0, ls.jsx)(Wf.e, {
            text: ds.label
          })
      }
    };
    var vf = xs(10795);
    const Uf = ss => {
      let {
        hold: ds
      } = ss;
      return (0, ls.jsx)("div", {
        className: "DropStackFillTrack",
        style: {
          "--pad-drop-stack-hold": `${ds.holdMs}ms`
        },
        children: (0, ls.jsx)("div", {
          className: "DropStackFillBar"
        })
      }, ds.id)
    };
    var Tf = xs(10807),
      yf = xs(10815),
      Zf = xs(10823),
      Cf = xs(10805);
    const Af = () => {
        const {
          gameState: ss
        } = (0, rs.o)(["gameState"]), ds = (0, ws.z)(), [fs, Bs] = (0, As.useState)(!1), [Gs, Ys] = (0, As.useState)(!1);
        return (0, As.useEffect)((() => {
          "inGame" === ss && Bs(!0)
        }), [ss]), (0, As.useEffect)((() => {
          if (!fs) return;
          let ss = null,
            ds = !1;
          return (Of.D ? Promise.all([xs.e(92), xs.e(116), xs.e(334), xs.e(335), xs.e(285), xs.e(226), xs.e(115)]).then((() => xs(44303))).then((ss => ss.startWasmPadGameplay)) : Promise.all([xs.e(92), xs.e(292), xs.e(291), xs.e(123), xs.e(96), xs.e(93), xs.e(97), xs.e(94), xs.e(95), xs.e(219), xs.e(288), xs.e(99), xs.e(116), xs.e(281), xs.e(142), xs.e(122), xs.e(294), xs.e(224), xs.e(140), xs.e(113), xs.e(98), xs.e(188), xs.e(189), xs.e(285), xs.e(223)]).then((() => xs(44428))).then((ss => ss.startPadGameplay))).then((xs => {
            ds || (ss = xs())
          })).catch((ss => {
            console.error("Pad gameplay failed to load", ss), ds || Ys(!0)
          })), () => {
            var xs;
            ds = !0, null === (xs = ss) || void 0 === xs || xs()
          }
        }), [fs]), (0, As.useEffect)((() => {
          Gs && ds && (Ys(!1), Vf.NotificationProvider.showPromptPopup({
            title: "controller:gameplayLoadFailedTitle",
            subtitle: "controller:gameplayLoadFailedSubtitle",
            confirmText: "settingsMenu:reloadPagePopupConfirm",
            confirmTooltip: "",
            cancelText: "general:cancel",
            cancelTooltip: ""
          }).getResult().then((ss => {
            !0 === ss && (0, Ff.reloadBloxd)()
          })))
        }), [Gs, ds]), (0, ls.jsxs)(ls.Fragment, {
          children: [(0, ls.jsx)(zf, {}), (0, ls.jsx)(af, {}), (0, ls.jsx)(lf, {})]
        })
      },
      zf = () => {
        const {
          t: ss
        } = (0, Bs.I)(), ds = (0, ws.z)(), {
          gameState: xs,
          isUiHidden: fs
        } = (0, rs.o)(["gameState", "isUiHidden"]), {
          hideButtonHints: Gs
        } = (0, Ks.q)(), Ys = (0, vf.i)(), Xs = (0, vf.j)(), [Es, Ns] = (0, As.useState)(Zf.e);
        return (0, pf.e)(Cf.q, Ns), !ds || Gs || fs || "inGame" !== xs || !Ys && !Es ? null : (0, ls.jsxs)("div", {
          className: "PadActionHint SmallTextBold",
          children: [Ys && (0, ls.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, ls.jsx)(bf, {
              glyph: (0, qs.h)("actionButton")
            }), (0, ls.jsx)(Hf, {
              action: Ys
            }), Xs && (0, ls.jsx)("span", {
              className: "PadActionHintMore",
              children: ss("controller:gameplayActionWheelHint")
            })]
          }), Es && (0, ls.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, ls.jsx)(bf, {
              glyph: (0, qs.h)("pickBlock")
            }), (0, ls.jsx)("span", {
              children: ss("controller:gameplayPickBlock")
            })]
          })]
        })
      },
      af = () => {
        const {
          t: ss
        } = (0, Bs.I)(), ds = (0, ws.z)(), {
          gameState: xs,
          isUiHidden: fs
        } = (0, rs.o)(["gameState", "isUiHidden"]), [Gs, Ys] = (0, As.useState)(Tf.d);
        return (0, pf.e)(Cf.n, Ys), ds && !fs && "inGame" === xs && Gs ? (0, ls.jsxs)("div", {
          className: "PadDropStackFill SmallTextBold",
          children: [(0, ls.jsx)("span", {
            children: ss("controller:gameplayDropStack")
          }), (0, ls.jsx)(Uf, {
            hold: Gs
          })]
        }) : null
      },
      lf = () => {
        const {
          t: ss
        } = (0, Bs.I)(), ds = (0, ws.z)(), {
          gameState: xs,
          isUiHidden: fs
        } = (0, rs.o)(["gameState", "isUiHidden"]), {
          hideButtonHints: Gs
        } = (0, Ks.q)(), [Ys, Xs] = (0, As.useState)(yf.d);
        return (0, pf.e)(Cf.l, Xs), ds && !fs && "inGame" === xs && Ys ? (0, ls.jsxs)("div", {
          className: "PadAttackLatchedHint SmallTextBold",
          children: [!Gs && (0, ls.jsx)(bf, {
            glyph: (0, qs.h)("attack")
          }), (0, ls.jsx)("span", {
            children: ss("controller:gameplayAttackLatched")
          })]
        }) : null
      };
    var of = xs(10831), mf = xs(2396), If = xs(3847), Qf = xs(10237);
    const kf = ss => ss && !(0, of.b)(mf.c.get("shopInfo")),
      Pf = () => {
        const ss = "inGame" === (0, rs.o)(["gameState"]).gameState;
        return (0, If.d)("shopInfo", (() => {
          (0, Qf.j)(kf(ss))
        })), (0, As.useEffect)((() => {
          (0, Qf.j)(kf(ss))
        }), [ss]), null
      },
      nf = () => {
        const {
          t: ss
        } = (0, Bs.I)(), {
          hideButtonHints: ds
        } = (0, Ks.q)();
        (0, ws.C)();
        const xs = (0, aj.h)();
        return (0, As.useEffect)((() => (() => {
          const ss = Ns.d.register({
              name: "inventory",
              isActive: Bd.isActive,
              onFrame: Bd.onFrame,
              onDeactivate: Bd.onDeactivate,
              wakePressActs: Bd.wakePressActs
            }),
            ds = ss => {
              Bd.noteRealPointer(ss), Bd.shouldBlockRealPointer(ss) && ss.stopPropagation()
            };
          for (const Ys of Gd) window.addEventListener(Ys, ds, !0);
          const xs = (0, Ds.m)((() => {
              "inventory" !== Ns.d.getActiveConsumerName() && Bd.forgetSurface()
            })),
            fs = ss => {
              const ds = ss.target;
              (0, ws.m)() && (0, Ms.i)(ds) && ds.closest(gj) && (0, Ds.i)() && (0, Ds.o)(ds)
            };
          document.addEventListener("focusout", fs, !0);
          const {
            invalidate: Bs,
            onScroll: Gs
          } = Bd.targets;
          return document.addEventListener("scroll", Gs, !0), window.addEventListener("resize", Bs), () => {
            ss(), xs();
            for (const ss of Gd) window.removeEventListener(ss, ds, !0);
            document.removeEventListener("scroll", Gs, !0), document.removeEventListener("focusout", fs, !0), window.removeEventListener("resize", Bs), Bd.targets.disconnect()
          }
        })()), []), (0, ls.jsxs)(ls.Fragment, {
          children: [(0, ls.jsx)(Qs, {
            placer: Bd.ring,
            className: "InventorySlotCursorRing"
          }), xs.showing && !ds && (0, ls.jsx)("div", {
            className: "InventorySlotCursorHints SmallTextBold",
            children: hs(xs).map((ds => {
              let {
                actions: fs,
                labelKey: Bs
              } = ds;
              return (0, ls.jsxs)("div", {
                className: "InventorySlotCursorHint",
                children: [fs.map((ss => (0, ls.jsx)(bf, {
                  glyph: (0, qs.h)(ss)
                }, ss))), (0, ls.jsx)("span", {
                  children: ss(`controller:${Bs}`)
                }), "inventoryDrop" === Bs && xs.dropStackHold && (0, ls.jsx)(Uf, {
                  hold: xs.dropStackHold
                })]
              }, Bs)
            }))
          })]
        })
      },
      Mf = [{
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
      tf = ss => Array.from(ss).map((ss => ({
        type: "char",
        char: ss,
        width: 1
      }))),
      hf = function(ss) {
        return {
          type: "command",
          command: ss,
          width: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1
        }
      },
      Df = [hf("page", 2), hf("otherPage"), hf("caretLeft"), hf("space", 3), hf("caretRight"), hf("close", 1.5), hf("submit", 1.5)],
      sJ = [hf("page", 2), hf("otherPage"), hf("caretLeft"), hf("space", 2), hf("caretRight"), hf("newline"), hf("close", 1.5), hf("submit", 1.5)],
      jJ = [
        [...tf("1234567890"), hf("backspace")], tf("qwertyuiop/"), tf("asdfghjkl'?"), [hf("shift", 2), ...tf("zxcvbnm,.")]
      ],
      dJ = [
        [...tf("1234567890"), hf("backspace")], tf("!@#$%^&*()/"), tf('-_=+[]{};:"'), tf("~`|\\<>'\u20ac\xa3,.")
      ],
      xJ = {
        letters: jJ,
        accents: [
          [...tf("1234567890"), hf("backspace")], tf("\xe1\xe9\xed\xf3\xfa\xe0\xe8\xec\xf2\xf9\xf1"), tf("\xe2\xea\xee\xf4\xfb\xe4\xeb\xef\xf6\xfc\xe7"), [hf("shift", 2), ...tf("\xe3\xf5\xdf\u0153\u011f\u015f\u0131\xbf\xa1")]
        ],
        symbols: dJ
      },
      fJ = new Set(["de", "es", "fr", "it", "nl", "pt", "pt-BR", "tr", "vi"]),
      JJ = (ss, ds) => "letters" === ss ? ds ? {
        page: "accents",
        otherPage: "symbols"
      } : {
        page: "symbols",
        otherPage: "accents"
      } : {
        page: "letters",
        otherPage: "accents" === ss ? "symbols" : "accents"
      },
      BJ = function(ss, ds) {
        const xs = ((ss, ds) => [...xJ[ss], ds ? sJ : Df])(ss, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
        if (0 === ds) return xs;
        const fs = Math.min(2, GJ(xs[0]) / ds);
        return [Array.from({
          length: ds
        }, ((ss, ds) => ({
          type: "phrase",
          phraseIndex: ds,
          width: fs
        }))), ...xs]
      },
      GJ = ss => ss.reduce(((ss, ds) => ss + ds.width), 0),
      YJ = ss => Math.max(...ss.map(GJ)),
      XJ = (ss, ds) => {
        const xs = ss[ds.row];
        let fs = (YJ(ss) - GJ(xs)) / 2;
        for (let Bs = 0; Bs < ds.col; Bs++) fs += xs[Bs].width;
        return fs + xs[ds.col].width / 2
      },
      rJ = (ss, ds, xs) => {
        let fs = 0,
          Bs = 1 / 0;
        for (let Gs = 0; Gs < ss[ds].length; Gs++) {
          const Ys = Math.abs(XJ(ss, {
            row: ds,
            col: Gs
          }) - xs);
          Ys < Bs - 1e-9 && (fs = Gs, Bs = Ys)
        }
        return fs
      },
      EJ = (ss, ds) => {
        const xs = Math.max(0, Math.min(ss.length - 1, ds.row));
        return {
          row: xs,
          col: Math.max(0, Math.min(ss[xs].length - 1, ds.col))
        }
      },
      qJ = (ss, ds, xs) => "once" === ss && ds - xs <= 400 ? "caps" : "off" === ss ? "once" : "off",
      NJ = (ss, ds) => "once" === ss && (ss => ss.toLowerCase() !== ss.toUpperCase())(ds) ? "off" : ss,
      KJ = (ss, ds, xs) => {
        if ("symbols" === ds || "off" === xs) return ss;
        const fs = ss.toUpperCase();
        return 1 === fs.length ? fs : ss
      };
    var wJ = xs(10712),
      LJ = xs(10842);
    const VJ = {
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
      FJ = ["WB", "nameTag"],
      iJ = ss => {
        const ds = ss.target instanceof HTMLTextAreaElement && !FJ.includes(ss.kind);
        return BJ(ss.page, "chat" === ss.kind ? LJ.i.length : 0, ds)
      },
      OJ = ss => {
        const ds = ss.getBoundingClientRect(),
          xs = window.innerHeight,
          fs = ds.top + ds.height / 2 < xs / 2 ? "bottom" : "top",
          Bs = "bottom" === fs ? xs - ds.bottom - 6 : ds.top - 6;
        return {
          placement: fs,
          maxHeightPx: Math.min(.46 * xs, Math.max(.3 * xs, Bs))
        }
      },
      pJ = ss => {
        (0, Hd.i)(ss) ? (0, Hd.e)().close(): (xf.noteChosenStop(ss), ss.blur())
      };
    class uJ {
      constructor(ss) {
        this.host = ss, this.lastShiftPressMs = -1 / 0, this.phraseTexts = [], this.phrasesFill = !1
      }
      setPhraseRow(ss, ds) {
        this.phraseTexts = ss, this.phrasesFill = ds
      }
      pressKey(ss) {
        const ds = this.host.getState(),
          xs = iJ(ds),
          fs = xs[ss.row][ss.col];
        this.host.setState({
          ...ds,
          focus: ss,
          preferredX: XJ(xs, ss)
        }), "char" === fs.type ? this.typeChar(fs.char) : "command" === fs.type ? this.runCommand(fs.command) : this.sendPhrase(fs.phraseIndex)
      }
      runCommand(ss) {
        const ds = this.host.getState();
        switch (ss) {
          case "backspace":
            (0, Ms.b)(ds.target);
            break;
          case "space":
            (0, Ms.f)(ds.target, " ");
            break;
          case "newline":
            (0, Ms.f)(ds.target, "\n");
            break;
          case "caretLeft":
            (0, Ms.j)(ds.target, -1);
            break;
          case "caretRight":
            (0, Ms.j)(ds.target, 1);
            break;
          case "shift": {
            const ss = performance.now();
            this.host.setState({
              ...ds,
              shift: qJ(ds.shift, ss, this.lastShiftPressMs)
            }), this.lastShiftPressMs = ss;
            break
          }
          case "page":
          case "otherPage": {
            const xs = JJ(ds.page, ds.accentsFirst)[ss];
            this.host.setState({
              ...ds,
              page: xs,
              focus: EJ(iJ({
                ...ds,
                page: xs
              }), ds.focus)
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
            (0, Hd.i)(ds.target) && (0, Hd.e)().selectNextChannel()
        }
      }
      submit() {
        var ss, ds;
        const {
          target: xs
        } = this.host.getState();
        this.host.hide(), (0, Hd.i)(xs) ? (0, Hd.e)().submit() : (xf.noteChosenStop(xs), null === (ss = (ds = (0, Hd.g)(xs)).submit) || void 0 === ss || ss.call(ds), document.activeElement === xs && xs.blur())
      }
      close() {
        const {
          target: ss
        } = this.host.getState();
        this.host.hide(), pJ(ss)
      }
      typeChar(ss) {
        const {
          target: ds,
          page: xs,
          shift: fs
        } = this.host.getState();
        (0, Ms.f)(ds, KJ(ss, xs, fs)), this.host.setState({
          ...this.host.getState(),
          shift: NJ(fs, ss)
        })
      }
      sendPhrase(ss) {
        if (this.phrasesFill) {
          const {
            target: ds
          } = this.host.getState(), xs = this.phraseTexts[ss];
          xs && (ds.setSelectionRange(0, ds.value.length), (0, Ms.f)(ds, xs))
        } else LJ.j.claim(performance.now()) && (this.host.hide(), (0, Hd.e)().sendLine(this.phraseTexts[ss]))
      }
    }
    var gJ = xs(10733);
    const eJ = {
        initialDelayMs: 380,
        intervalMs: 85
      },
      RJ = {
        initialDelayMs: 400,
        intervalMs: 55
      };
    class SJ {
      constructor(ss, ds) {
        this.host = ss, this.editor = ds, this.lastDirection = null, this.navRepeat = new Ls.c((0, Vs.d)(eJ)), this.commandRepeats = new Map(Mf.filter((ss => {
          let {
            repeats: ds
          } = ss;
          return ds
        })).map((ss => {
          let {
            command: ds
          } = ss;
          return [ds, (0, Vs.d)(RJ)]
        })))
      }
      reset() {
        this.navRepeat.reset();
        for (const ss of this.commandRepeats.values()) ss.reset()
      }
      onVisibleFrame(ss) {
        const ds = performance.now();
        for (const {
            command: Bs,
            action: Gs
          }
          of Mf) {
          const xs = (0, qs.h)(Gs),
            fs = this.commandRepeats.get(Bs);
          if ((fs ? fs.update(ss.isHeld(xs), ds) : ss.wasPressed(xs)) && (this.editor.runCommand(Bs), !this.host.getState().visible)) return
        }
        if (ss.wasPressed((0, qs.h)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
        const xs = this.readNavDirection(ss);
        this.lastDirection = xs;
        const fs = this.navRepeat.update(xs, ds);
        fs && this.navigate(fs)
      }
      onHiddenFrame(ss, ds) {
        var xs;
        if (ss.wasPressed((0, qs.h)("keyboardClose"))) return void pJ(ds);
        const fs = (0, qs.h)("keyboardType");
        if (ss.wasPressed(fs)) return Ns.d.consumeButton(fs), void this.host.open(ds);
        const Bs = this.readNavDirection(ss),
          Gs = null !== Bs && Bs !== this.lastDirection;
        if (this.lastDirection = Bs, !Gs || (0, Hd.i)(ds)) return;
        const Ys = (null === (xs = Kx()) || void 0 === xs ? void 0 : xs.root.contains(ds)) || null !== ds.closest(".EntireInventoryWrapper");
        pJ(ds), Ys && Ns.d.handOffHeldInput()
      }
      navigate(ss) {
        const ds = this.host.getState();
        if ("Up" === ss && 0 === ds.focus.row && "chat" === ds.kind) return (0, Hd.e)().stepHistory(), void this.host.setState({
          ...ds
        });
        const xs = ((ss, ds, xs, fs) => {
          if ("Left" === xs || "Right" === xs) {
            const fs = ss[ds.row].length,
              Bs = (ds.col + ("Right" === xs ? 1 : -1) + fs) % fs,
              Gs = {
                row: ds.row,
                col: Bs
              };
            return {
              pos: Gs,
              preferredX: XJ(ss, Gs)
            }
          }
          const Bs = (ds.row + ("Down" === xs ? 1 : -1) + ss.length) % ss.length;
          return {
            pos: {
              row: Bs,
              col: rJ(ss, Bs, fs)
            },
            preferredX: fs
          }
        })(iJ(ds), ds.focus, ss, ds.preferredX);
        this.host.setState({
          ...ds,
          focus: xs.pos,
          preferredX: xs.preferredX
        })
      }
      readNavDirection(ss) {
        for (const ds of Ls.A)
          if (ss.isHeld(ds)) return ds;
        return (0, Ls.cb)((0, Ls.i)(ss.leftStick, (0, Ks.l)().moveDeadzone))
      }
    }
    const bJ = ["Up", "Down", "Left", "Right"],
      WJ = new Set(["CapsLock", "Control", "Fn", "FnLock", "Hyper", "NumLock", "ScrollLock", "Shift", "Super"]);
    const cJ = new class {
      constructor() {
        this.state = VJ, this.listeners = new Set, this.ownedField = null, this.pendingChatInput = null, this.pendingChatTimeout = 0, this.savedInputMode = null, this.editor = new uJ(this), this.padInput = new SJ(this, this.editor)
      }
      getState() {
        return this.state
      }
      setState(ss) {
        const ds = ss.visible !== this.state.visible;
        this.state = ss;
        for (const xs of this.listeners) xs();
        ds && Es.k.EE(gJ.c, ss.visible)
      }
      subscribe(ss) {
        return this.listeners.add(ss), () => {
          this.listeners.delete(ss)
        }
      }
      install() {
        const ss = Ns.d.register({
            name: "keyboard",
            isActive: () => this.state.visible || (0, Ms.i)(document.activeElement),
            onFrame: ss => {
              this.onFrame(ss)
            },
            onDeactivate: () => {
              this.padInput.reset()
            },
            wakePressActs: ss => bJ.includes(ss) || !this.state.visible && ss === (0, qs.h)("keyboardType")
          }),
          ds = ss => {
            const ds = ss.target;
            (0, Ms.i)(ds) && (ds === this.pendingChatInput || (0, ws.m)() ? this.open(ds) : this.state.visible && ds !== this.state.target && (this.ownedField = null, this.hide()))
          },
          xs = () => {
            setTimeout((() => {
              this.releaseLostField()
            }), 0)
          },
          fs = ss => {
            ss.isTrusted && this.state.visible && (ss => !ss.repeat && !WJ.has(ss.key) && !(0, wJ.c)(ss.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(ss.key))(ss) && this.hide()
          },
          Bs = () => {
            this.state.visible && this.setState({
              ...this.state,
              ...OJ(this.state.target)
            })
          };
        document.addEventListener("focusin", ds, !0), document.addEventListener("focusout", xs, !0), window.addEventListener("keydown", fs, !0), window.addEventListener("resize", Bs);
        const Gs = Es.k.subscribe(Cf.e, (() => {
            this.openChat()
          })),
          Ys = Es.k.subscribe(gJ.g, (ss => {
            this.openForField(ss)
          }));
        return () => {
          ss(), document.removeEventListener("focusin", ds, !0), document.removeEventListener("focusout", xs, !0), window.removeEventListener("keydown", fs, !0), window.removeEventListener("resize", Bs), Es.k.unsubscribe(Gs), Es.k.unsubscribe(Ys), this.clearPendingChat(), this.hide(), this.ownedField = null
        }
      }
      openChat() {
        const ss = (0, Hd.e)();
        ss ? document.activeElement !== ss.input ? (this.clearPendingChat(), this.pendingChatInput = ss.input, this.pendingChatTimeout = window.setTimeout((() => {
          this.pendingChatInput = null
        }), 250), ss.open()) : this.open(ss.input) : console.warn("controllerOpenChat with no chat mounted")
      }
      openForField(ss) {
        (0, Ms.i)(ss) ? (document.activeElement !== ss && ss.focus(), document.activeElement === ss && this.open(ss)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", ss)
      }
      open(ss) {
        var ds;
        if (this.clearPendingChat(), this.ownedField = ss, this.state.visible && this.state.target === ss) return;
        this.restoreInputMode(), (0, Ms.m)(ss), this.savedInputMode = ss.getAttribute("inputmode"), ss.setAttribute("inputmode", "none");
        const xs = {
          ...VJ,
          visible: !0,
          target: ss,
          kind: (0, Hd.i)(ss) ? "chat" : null !== (ds = (0, Hd.g)(ss).kind) && void 0 !== ds ? ds : null,
          accentsFirst: (fs = uf.h.get().getCurrentLanguageCode(), fJ.has(fs)),
          ...OJ(ss)
        };
        var fs;
        const Bs = iJ(xs),
          Gs = ((ss, ds) => {
            for (let xs = 0; xs < ss.length; xs++) {
              const fs = ss[xs].findIndex((ss => "char" === ss.type && ss.char === ds));
              if (-1 !== fs) return {
                row: xs,
                col: fs
              }
            }
            return null
          })(Bs, "q");
        this.padInput.reset(), this.setState({
          ...xs,
          focus: Gs,
          preferredX: XJ(Bs, Gs)
        })
      }
      hide() {
        this.state.visible && (this.restoreInputMode(), this.padInput.reset(), this.setState(VJ))
      }
      onFrame(ss) {
        if (this.releaseLostField()) return;
        const ds = document.activeElement;
        this.state.visible ? this.padInput.onVisibleFrame(ss) : (0, Ms.i)(ds) && this.padInput.onHiddenFrame(ss, ds)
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
    var HJ = xs(10849),
      vJ = xs(4280);
    const UJ = new Map(Mf.map((ss => {
        let {
          command: ds,
          action: xs
        } = ss;
        return [ds, xs]
      }))),
      TJ = {
        letters: "ABC",
        accents: "\xe0\xe9",
        symbols: "&123"
      },
      yJ = {
        chat: "controller:keyboardTargetChat",
        sign: "controller:keyboardTargetSign",
        nameTag: "controller:keyboardTargetNameTag",
        book: "controller:keyboardTargetBook",
        WB: "controller:keyboardTargetBookTitle"
      },
      ZJ = ss => {
        const ds = (() => {
          const [, ss] = (0, As.useReducer)((ss => ss + 1), 0);
          return ss
        })();
        (0, As.useEffect)((() => {
          if (!ss) return;
          const xs = ["input", "select", "selectionchange", "keyup", "pointerup"];
          for (const Bs of xs) ss.addEventListener(Bs, ds);
          document.addEventListener("selectionchange", ds);
          const fs = new MutationObserver(ds);
          return fs.observe(ss, {
            attributeFilter: ["placeholder"]
          }), () => {
            fs.disconnect();
            for (const fs of xs) ss.removeEventListener(fs, ds);
            document.removeEventListener("selectionchange", ds)
          }
        }), [ss, ds])
      },
      CJ = ss => {
        ss.preventDefault()
      },
      AJ = ss => {
        "mouse" !== ss.pointerType && ss.preventDefault()
      },
      zJ = () => {
        var ss;
        const {
          t: ds
        } = (0, Bs.I)(), xs = (() => {
          const [ss, ds] = (0, As.useState)(cJ.getState());
          return (0, As.useEffect)((() => cJ.subscribe((() => {
            ds(cJ.getState())
          }))), []), ss
        })(), fs = (0, ws.z)(), Gs = (0, As.useRef)(null);
        (0, Ks.q)(), (0, ws.C)(), (0, As.useEffect)((() => {
          const ss = cJ.install(),
            ds = null;
          return () => {
            ss(), null === ds || void 0 === ds || ds()
          }
        }), []);
        const Ys = (0, HJ.r)(),
          Xs = xs.visible && "chat" === xs.kind ? xs.target : null;
        ZJ(Xs);
        const rs = null !== (ss = null === Xs || void 0 === Xs ? void 0 : Xs.value) && void 0 !== ss ? ss : "",
          Es = (0, LJ.e)(rs, rs.startsWith("/") ? (0, vJ.f)() : [], LJ.i.length),
          Ns = rs.startsWith("/"),
          Ls = Ns ? LJ.i.map(((ss, ds) => {
            var xs;
            return null !== (xs = Es[ds]) && void 0 !== xs ? xs : ""
          })) : Ys;
        if ((0, As.useEffect)((() => {
            cJ.editor.setPhraseRow(Ls, Ns)
          })), (0, As.useEffect)((() => {
            const ss = Gs.current;
            if (ss) return ss.addEventListener("touchstart", CJ, {
              passive: !1
            }), () => {
              ss.removeEventListener("touchstart", CJ)
            }
          }), [xs.visible]), !xs.visible) return null;
        const Vs = iJ(xs),
          Fs = YJ(Vs),
          is = ss => "char" === ss.type ? KJ(ss.char, xs.page, xs.shift) : "phrase" === ss.type ? Ls[ss.phraseIndex] : (ss => {
            switch (ss) {
              case "backspace":
                return "\u232b";
              case "shift":
                return "caps" === xs.shift ? "\u21ea" : "\u21e7";
              case "page":
              case "otherPage":
                return TJ[JJ(xs.page, xs.accentsFirst)[ss]];
              case "space":
                return ds("controller:keyboardSpace");
              case "caretLeft":
                return "\u2190";
              case "caretRight":
                return "\u2192";
              case "newline":
                return "\u21b5";
              case "submit":
                return ds("chat" === xs.kind ? "controller:keyboardSend" : "controller:keyboardDone");
              case "close":
                return "\u2715";
              case "channel":
                return "\u21c4"
            }
          })(ss.command),
          Os = ss => {
            cJ.editor.pressKey(ss)
          };
        return (0, ls.jsxs)("div", {
          ref: Gs,
          className: as()(Hd.m, "top" === xs.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
            PadKeyboardMultiline: xs.target instanceof HTMLTextAreaElement
          }),
          style: {
            "--pad-keyboard-rows": Vs.length,
            "--pad-keyboard-height": `${xs.maxHeightPx}px`
          },
          onPointerDown: AJ,
          onMouseDown: CJ,
          children: [(0, ls.jsx)(aJ, {
            target: xs.target,
            label: xs.kind ? ds(yJ[xs.kind]) : xs.target.placeholder || ds("controller:keyboardTargetText")
          }), (0, ls.jsx)("div", {
            className: "PadKeyboardRows",
            children: Vs.map(((ss, ds) => (0, ls.jsx)("div", {
              className: as()("PadKeyboardRow", {
                PadKeyboardPhraseRow: "phrase" === ss[0].type
              }),
              children: ss.map(((ss, Bs) => {
                const Gs = fs && xs.focus.row === ds && xs.focus.col === Bs,
                  Ys = "command" === ss.type ? UJ.get(ss.command) : void 0;
                return (0, ls.jsx)("div", {
                  className: "PadKeyboardKeySlot",
                  style: {
                    width: ss.width / Fs * 100 + "%"
                  },
                  children: (0, ls.jsxs)("div", {
                    className: as()("PadKeyboardKey", {
                      PadKeyboardKeyFocused: Gs,
                      PadKeyboardKeyCommand: "command" === ss.type,
                      PadKeyboardKeyPhrase: "phrase" === ss.type,
                      PadKeyboardKeyActive: "command" === ss.type && "shift" === ss.command && "off" !== xs.shift,
                      PadKeyboardKeySubmit: "command" === ss.type && "submit" === ss.command
                    }),
                    role: "button",
                    onClick: () => {
                      Os({
                        row: ds,
                        col: Bs
                      })
                    },
                    onTouchEnd: ss => {
                      var xs, fs;
                      ss.preventDefault(), xs = ss.changedTouches[0], fs = ss.currentTarget.getBoundingClientRect(), xs && xs.clientX >= fs.left && xs.clientX <= fs.right && xs.clientY >= fs.top && xs.clientY <= fs.bottom && Os({
                        row: ds,
                        col: Bs
                      })
                    },
                    children: [(0, ls.jsx)("span", {
                      className: "PadKeyboardKeyLabel",
                      children: is(ss)
                    }), fs && Ys && (0, ls.jsx)(bf, {
                      className: "PadKeyboardKeyGlyph",
                      glyph: (0, qs.h)(Ys)
                    })]
                  })
                }, Bs)
              }))
            }, ds)))
          })]
        })
      },
      aJ = ss => {
        let {
          target: ds,
          label: xs
        } = ss;
        ZJ(ds);
        const fs = (0, As.useRef)(null),
          Bs = (0, As.useRef)(null),
          Gs = ds instanceof HTMLTextAreaElement;
        (0, As.useLayoutEffect)((() => {
          const ss = fs.current,
            ds = Bs.current;
          Gs ? ss.scrollTop = ds.offsetTop - ss.clientHeight / 2 : ss.scrollLeft = ds.offsetLeft - ss.clientWidth / 2
        }));
        const {
          value: Ys,
          start: Xs,
          end: rs
        } = (0, Ms.q)(ds), Es = "password" === ds.type ? "\u2022".repeat(Ys.length) : Ys;
        return (0, ls.jsxs)("div", {
          className: "PadKeyboardPreview",
          children: [(0, ls.jsx)("div", {
            className: "PadKeyboardPreviewLabel SmallTextBold",
            children: xs
          }), (0, ls.jsxs)("div", {
            ref: fs,
            className: as()("PadKeyboardPreviewText", {
              PadKeyboardPreviewMultiline: Gs
            }),
            children: [(0, ls.jsx)("span", {
              children: Es.slice(0, Xs)
            }), (0, ls.jsx)("span", {
              ref: Bs,
              className: "PadKeyboardCaret"
            }), Xs !== rs && (0, ls.jsx)("span", {
              className: "PadKeyboardPreviewSelection",
              children: Es.slice(Xs, rs)
            }), (0, ls.jsx)("span", {
              children: Es.slice(rs)
            }), 0 === Es.length && ds.placeholder && ds.placeholder !== xs && (0, ls.jsx)("span", {
              className: "PadKeyboardPreviewPlaceholder",
              children: ds.placeholder
            })]
          })]
        })
      };
    var lJ = xs(1704),
      oJ = xs(5297);
    const mJ = function() {
        for (var ss = arguments.length, ds = new Array(ss), xs = 0; xs < ss; xs++) ds[xs] = arguments[xs];
        return ds.map(qs.h)
      },
      IJ = (ss, ds) => {
        const xs = nd(ss);
        return xs ? [{
          glyphs: [xs],
          labelKey: ds
        }] : []
      },
      QJ = [".BottomMiddleElements", ".BottomLeftElements > *", ".BottomRightElements > *", ".MiddleTextBottom .MiddleText"],
      kJ = "--pad-hint-bar-clearance",
      PJ = "[data-pad-hint-bar-avoid]",
      nJ = ss => {
        const ds = [];
        for (const xs of ss)(0, sj.p)(xs) && ds.push(xs.getBoundingClientRect());
        return ds
      },
      MJ = ss => {
        if (!ss) return null;
        const ds = Kx(),
          xs = ds ? nJ(((ss, ds) => {
            const xs = ss.closest(PJ);
            return xs ? [xs] : ("popup" === ds ? document : ss).querySelectorAll(PJ)
          })(ds.root, ds.layer.kind)) : [],
          fs = !ds || ds.root.hasAttribute("data-pad-shows-hud");
        if (((0, oJ.h)(null === ds || void 0 === ds ? void 0 : ds.layer.kind, (0, oJ.j)()) || fs) && xs.push(...nJ(document.querySelectorAll(QJ.join(",")))), 0 === xs.length) return null;
        const {
          width: Bs,
          height: Gs
        } = ss.getBoundingClientRect(), Ys = window.innerHeight - 8, Xs = (0, oJ.m)(Ys, {
          width: Bs,
          height: Gs
        }, window.innerWidth / 2, xs, 8);
        return Xs === Ys ? null : Math.round(window.innerHeight - Xs)
      },
      tJ = ss => {
        const ds = document.documentElement.style,
          xs = ss ? `${Math.round(window.innerHeight-ss.getBoundingClientRect().top)}px` : "";
        ds.getPropertyValue(kJ) !== xs && (xs ? ds.setProperty(kJ, xs) : ds.removeProperty(kJ))
      },
      hJ = () => {
        const {
          t: ss
        } = (0, Bs.I)(), {
          hideButtonHints: ds
        } = (0, Ks.q)(), xs = (0, ws.z)(), [fs, Gs] = (0, As.useState)(!1), [Ys, Es] = (0, As.useState)([]), [Vs, Fs] = (0, As.useState)(null), is = (0, As.useRef)(null), Os = (0, As.useRef)(null);
        (0, pf.e)(gJ.c, (ss => {
          Gs(ss)
        })), (0, pf.e)(oJ.l, (() => {
          var ss;
          null === (ss = Os.current) || void 0 === ss || ss.call(Os)
        }));
        const ps = xs && !ds && !fs;
        return (0, As.useEffect)((() => {
          if (!ps) return;
          let ss = null;
          const ds = () => {
            const ds = (() => {
                var ss;
                const ds = Ns.d.getActiveConsumerName(),
                  xs = (0, oJ.f)();
                if (xs) {
                  const ss = (0, qs.h)(xs),
                    ds = "emoteWheel" === xs && "wheel" === (0, Ks.l)().emoteButton || !(0, Ls.J)(Ns.d.getLastFrame().values, ss) ? {
                      glyphs: mJ("menuConfirm"),
                      labelKey: "controller:menusSelect"
                    } : {
                      glyphs: [ss],
                      labelKey: "controller:wheelReleaseToPick"
                    };
                  return [{
                    glyphs: [(0, qs.y)(ss)],
                    labelKey: "controller:wheelChoose"
                  }, ds, {
                    glyphs: mJ("menuBack"),
                    labelKey: "controller:wheelClose"
                  }]
                }
                const fs = Kx();
                if (!fs || "focus" !== ds && "cursor" !== ds) return (0, oJ.e)(qs.h);
                const Bs = [],
                  Gs = {
                    glyphs: mJ("menuBack"),
                    labelKey: "controller:menusBack"
                  },
                  Ys = (0, ks.w)(fs.root),
                  Xs = Ys ? !(0, sj.w)(Ys) : Boolean(fs.layer.close),
                  Es = !Ys && fs.layer.closeLabelKey ? fs.layer.closeLabelKey : Gs.labelKey,
                  ws = Xs ? [{
                    ...Gs,
                    labelKey: Es
                  }] : [],
                  Vs = Td(fs.layer.kind) ? [{
                    glyphs: mJ("chat"),
                    labelKey: "controller:menusQuickChat"
                  }] : [];
                if ("cursor" === ds) return Bs.push({
                  glyphs: mJ("menuConfirm"),
                  labelKey: "controller:menusClick"
                }), Bs.push({
                  glyphs: mJ("menuSecondary"),
                  labelKey: "controller:menusRightClick"
                }), Bs.push(...ws), Bs.push(...Vs), Bs.push({
                  glyphs: ["RightStick"],
                  labelKey: "controller:menusScroll"
                }), cx() && Bs.push({
                  glyphs: mJ("menuToggleCursor"),
                  labelKey: "controller:menusFocusMode"
                }), Bs;
                const Fs = xf.getFocused();
                Fs && (0, yx.c)(Fs) ? Bs.push({
                  glyphs: ["Left", "Right"],
                  labelKey: "controller:menusAdjust"
                }) : Fs && (0, ks.F)(Fs) ? Bs.push({
                  glyphs: [],
                  labelKey: "controller:menusUseMouse"
                }) : Bs.push({
                  glyphs: mJ("menuConfirm"),
                  labelKey: "controller:menusSelect"
                });
                const is = Fs ? null === (ss = Kd(Fs)) || void 0 === ss ? void 0 : ss.dataset.padSecondary : void 0;
                is && Bs.push({
                  glyphs: mJ("menuSecondary"),
                  labelKey: is
                }), Bs.push(...null !== Fs && void 0 !== Fs && Fs.closest("[data-pad-friends-column]") ? [Gs] : ws), Bs.push(...Vs);
                const Os = "home" === fs.layer.kind;
                hd(fs.root) || !zd(fs.root) && !Dd(fs) ? Os && Bs.push({
                  glyphs: mJ("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusRows"
                }) : Bs.push({
                  glyphs: mJ("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusTabs"
                }), Os && (Bs.push(...IJ("inventory", "controller:menusFriends")), is || Bs.push({
                  glyphs: mJ("menuSecondary"),
                  labelKey: "controller:menusSearch"
                }), Bs.push(...IJ("pause", "controller:menusSettings")), Bs.push(...IJ("leaderboard", "controller:menusNotifications")));
                const ps = rs.c.get("openEverythingMenuName");
                return "inGame" === rs.c.get("gameState") && "popup" !== fs.layer.kind && null !== ps && ((0, rd.m)(ps) ? Bs.push(...IJ("leaderboard", "controller:menusClose")) : ps !== Xd.u.LOBBY_LEADERBOARD && Bs.push(...IJ("leaderboard", "controller:menusLobby"))), Bs.push({
                  glyphs: mJ("menuToggleCursor"),
                  labelKey: "controller:menusCursorMode"
                }), Bs
              })(),
              xs = MJ(is.current),
              fs = ((ss, ds) => `${ss.map((ss=>`${ss.glyphs.join("+")}:${ss.labelKey}`)).join("|")}@${ds}`)(ds, xs);
            fs !== ss && (ss = fs, (0, Xs.unstable_batchedUpdates)((() => {
              Es(ds), Fs(xs)
            }))), tJ(is.current)
          };
          ds(), Os.current = ds;
          const xs = requestAnimationFrame(ds),
            fs = setInterval(ds, 150);
          return () => {
            Os.current = null, cancelAnimationFrame(xs), clearInterval(fs), tJ(null)
          }
        }), [ps]), (0, As.useLayoutEffect)((() => {
          if (!ps) return;
          if (0 === Ys.length) return void tJ(null);
          const ss = MJ(is.current);
          ss === Vs ? tJ(is.current) : Fs(ss)
        }), [ps, Ys, Vs]), ps && 0 !== Ys.length ? (0, ls.jsx)("div", {
          ref: is,
          className: "PadButtonHintBar SmallTextBold",
          style: null === Vs ? void 0 : {
            bottom: Vs
          },
          "aria-hidden": !0,
          children: Ys.map((ds => (0, ls.jsxs)("div", {
            className: "PadButtonHint",
            children: [ds.glyphs.map((ss => (0, ls.jsx)(bf, {
              glyph: ss,
              className: "PadButtonHintGlyph"
            }, ss))), (0, ls.jsx)("span", {
              children: ss(ds.labelKey)
            })]
          }, ds.labelKey)))
        }) : null
      };
    var DJ = xs(2106);
    const sB = [sj.b, "label", "[data-pad-slider]"].join(","),
      jB = "data-pad-cursor-probe",
      dB = ss => {
        var ds;
        const xs = (ss => {
          const ds = [];
          for (let fs = ss; fs && fs !== document.body && fs !== document.documentElement && (ds.push(fs), !(ds.length > 8)); fs = fs.parentElement);
          const xs = document.documentElement.classList.contains(ws.s) ? ds[ds.length - 1] : void 0;
          null === xs || void 0 === xs || xs.setAttribute(jB, "");
          try {
            return ds.map((ss => ({
              element: ss,
              cursor: getComputedStyle(ss).cursor
            })))
          } finally {
            null === xs || void 0 === xs || xs.removeAttribute(jB)
          }
        })(ss);
        if ("pointer" !== (null === (ds = xs[0]) || void 0 === ds ? void 0 : ds.cursor)) return null;
        let fs = 0;
        for (; fs + 1 < xs.length && "pointer" === xs[fs + 1].cursor;) fs++;
        return xs[fs].element
      },
      xB = (ss, ds, xs, fs) => {
        const Bs = fs.root.contains(ss) ? fs.root : null;
        for (let Gs = ss; Gs && Gs !== document.body && Gs !== document.documentElement; Gs = Gs.parentElement) {
          if (Gs instanceof HTMLElement && Ws(Gs, ds) && Ts(Gs, ds, xs)) return Gs;
          if (Gs === Bs) break
        }
        return "home" === fs.layer.kind || "gamePage" === fs.layer.kind ? ((ss, ds) => {
          const xs = document.scrollingElement;
          return xs instanceof HTMLElement && ![document.documentElement, document.body].some((ds => {
            const xs = getComputedStyle(ds),
              fs = "y" === ss ? xs.overflowY : xs.overflowX;
            return "hidden" === fs || "clip" === fs
          })) && Ts(xs, ss, ds) ? xs : null
        })(ds, xs) : null
      };
    const fB = new class {
        constructor() {
          this.state = {
            x: 0,
            y: 0,
            speedRamp: 0
          }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this.confirmRepeat = (0, Vs.d)(Ls.s), this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.layerRoot = null, this.layerOrder = 0, this.layerPoints = new WeakMap, this.page = null, this.pendingPageStart = null
        }
        install() {
          const ss = Ns.d.register({
              name: "cursor",
              isActive: () => "cursor" === Hx(),
              onFrame: ss => {
                this.onFrame(ss)
              },
              onDeactivate: () => {
                this.deactivate()
              },
              wakePressActs: ss => (0, Ns.f)(ss) || ss === (0, qs.h)("menuConfirm") && (0, ks.J)((0, ws.e)())
            }),
            ds = (0, Bx.j)((ss => {
              const ds = ss.getRoot();
              ds && this.layerPoints.delete(ds), ds === this.layerRoot && (this.layerRoot = null)
            })),
            xs = Es.k.subscribe("appManagerUpdated|activeInputDevice", (ss => {
              "gamepad" !== ss && this.active && !this.hidden && this.hide()
            }));
          return () => {
            ss(), ds(), Es.k.unsubscribe(xs), this.deactivate()
          }
        }
        getHighlighted() {
          return this.isVisible() ? this.interactive : null
        }
        isVisible() {
          return this.active && !this.hidden && (0, ws.m)()
        }
        getPoint() {
          return {
            x: this.state.x,
            y: this.state.y
          }
        }
        hide() {
          this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.EE()
        }
        activate(ss) {
          this.active = !0, this.hidden = !1;
          const ds = Sx();
          !ds || ds.root && ds.root !== ss.root ? this.jumpTo(this.hasPosition ? this.getPoint() : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          }) : (this.setLayer(ss), this.jumpTo(ds.point))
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
          }, this.EE())
        }
        onFrame(ss) {
          const ds = Kx();
          if (!ds) return;
          if (this.active || this.activate(ds), this.followPage(ds)) return;
          this.followLayer(ds);
          const xs = ss.wokeDevice ? (0, ws.e)() : null;
          if (xs && this.jumpTo(xs), !(0, ws.m)()) return void this.hide();
          const fs = (0, qs.h)("menuToggleCursor");
          if (ss.wasPressed(fs)) return Ns.d.consumeButton(fs), void Rx(this.getHandoff(null));
          if (this.handBackToFocus(ss)) return;
          const Bs = (0, qs.h)("menuConfirm"),
            Gs = (0, qs.h)("menuSecondary");
          if (ss.wasPressed((0, qs.h)("menuBack"))) return (0, ks.l)(ds.root) || (0, ks.g)(ds.root) || wx(), void this.EE();
          if (dx(null, ss, ds)) return ss.wasReleased(Bs) && this.press && (this.updateHit(!1), this.updateConfirm(ss, Bs)), void this.EE();
          if (document.pointerLockElement) return void this.hide();
          const Ys = vx() ? {
              x: 0,
              y: 0
            } : (ss => {
              const ds = (ss, ds) => (ss ? 1 : 0) - (ds ? 1 : 0);
              return {
                x: ds(ss.isHeld("Right"), ss.isHeld("Left")),
                y: ds(ss.isHeld("Down"), ss.isHeld("Up"))
              }
            })(ss),
            Xs = (0, Ks.l)().moveDeadzone,
            rs = ((ss, ds) => {
              const xs = (0, Ls.i)(ss, us(ds));
              return Math.hypot(xs.x, xs.y)
            })(ss.leftStick, Xs) > 0 || 0 !== Ys.x || 0 !== Ys.y;
          if (this.hidden) {
            const ds = ss.wasPressed(Bs),
              xs = ss.wasPressed(Gs);
            if (!rs && !Rs(ss.rightStick) && !ds && !xs && !ss.wokeDevice) return void this.EE();
            if (this.hidden = !1, this.updateHit(!1), ds || xs) return ds && (this.press = {
              kind: "ignored"
            }, ss.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.EE()
          }
          this.movePendingPageStart(rs);
          const Es = this.getPoint();
          this.state = es(this.state, {
            stick: ss.leftStick,
            moveDeadzone: Xs,
            dpad: Ys,
            dtMs: ss.dtMs,
            cursorSpeedPercent: (0, Ks.l)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: this.getAssistContext()
          });
          const Vs = this.state.x !== Es.x || this.state.y !== Es.y,
            Fs = [Bs, Gs].some((ds => ss.wasPressed(ds) || ss.wasReleased(ds)));
          (Vs || Fs || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(Vs), this.updateConfirm(ss, Bs), this.updateSecondary(ss, Gs), this.updateScroll(ss, ds), this.EE()
        }
        followPage(ss) {
          const ds = "home" === ss.layer.kind || "gamePage" === ss.layer.kind,
            xs = this.page;
          if (this.page = ds ? {
              key: (0, Bx.p)(ss.layer),
              root: ss.root
            } : null, !this.page || !xs || xs.root !== ss.root || xs.key === this.page.key) return !1;
          if (this.cancelPress(), this.secondaryArmed = !1, this.setLayer(ss), "hybrid" === ex()) return px = null, ix = null, ux.lock(), !0;
          const {
            key: fs
          } = this.page;
          return this.pendingPageStart = {
            root: ss.root,
            key: fs,
            returning: xf.notePageEnteredByCursor(fs),
            enteredAtMs: performance.now()
          }, !1
        }
        movePendingPageStart(ss) {
          const ds = this.pendingPageStart;
          if (!ds) return;
          if (ss || ds.root !== this.layerRoot) return void(this.pendingPageStart = null);
          const xs = ds.returning ? xf.recallStop(ds.root, ds.key) : null;
          if (!xs && ds.returning && performance.now() - ds.enteredAtMs < 1e3) return;
          const fs = null !== xs && void 0 !== xs ? xs : xf.pickInitial(ds.root, {
            includeDisabled: !0,
            waitForContent: !0,
            enteredAtMs: ds.enteredAtMs
          });
          fs && (this.pendingPageStart = null, this.jumpTo((0, ks.z)(fs)))
        }
        setLayer(ss) {
          this.layerRoot = ss.root, this.layerOrder = ss.order
        }
        followLayer(ss) {
          var ds;
          if (ss.root === this.layerRoot) return;
          null !== (ds = this.layerRoot) && void 0 !== ds && ds.isConnected && this.layerPoints.set(this.layerRoot, this.getPoint()), this.cancelPress(), this.draggedSlider = null, this.secondaryArmed = !1;
          const xs = this.layerPoints.get(ss.root),
            fs = xs && ss.order <= this.layerOrder ? xs : xf.getLayerStartPoint(ss.root);
          this.setLayer(ss), this.jumpTo(fs)
        }
        getHandoff(ss) {
          var ds;
          return {
            point: this.getPoint(),
            element: null !== (ds = this.interactive) && void 0 !== ds ? ds : this.findDraggedSliderNearby(),
            direction: ss
          }
        }
        findDraggedSliderNearby() {
          const ss = this.draggedSlider;
          if (null === ss || void 0 === ss || !ss.isConnected) return null;
          const ds = ss.getBoundingClientRect(),
            {
              y: xs
            } = this.getPoint();
          return xs >= ds.top - 40 && xs <= ds.bottom + 40 ? ss : null
        }
        handBackToFocus(ss) {
          if (!vx()) return !1;
          const ds = Ls.A.find((ds => ss.wasPressed(ds)));
          return !!ds && (xs = this.getHandoff(ds), px = Vx(xs), ix = null, ux.lock(), Ns.d.handOffHeldInput(), !0);
          var xs
        }
        getAssistContext() {
          const ss = this.interactive;
          if (null === ss || void 0 === ss || !ss.isConnected) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const ds = ss.getBoundingClientRect();
          if (ds.width > .4 * window.innerWidth || ds.height > .4 * window.innerHeight) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const xs = (0, Ks.l)().cursorMagnetism && !(0, DJ.c)(ss) && !ss.closest("[data-pad-slider]"),
            fs = this.magnet && this.magnet !== ss && this.magnet.isConnected ? this.magnet.getBoundingClientRect() : ds;
          return {
            overInteractive: !0,
            magnetTarget: xs ? {
              x: fs.left + fs.width / 2,
              y: fs.top + fs.height / 2
            } : null
          }
        }
        updateHit(ss) {
          this.lastHitTestMs = performance.now();
          const ds = this.getPoint(),
            xs = document.elementFromPoint(ds.x, ds.y),
            fs = xs && !(0, is.s)(xs) && (ss => {
              var ds;
              const xs = Kx();
              return !(xs && !xs.root.contains(ss) && !ss.closest(".tooltip-container")) || !(null !== (ds = document.getElementById("root")) && void 0 !== ds && ds.contains(ss))
            })(xs) ? xs : null;
          if (fs !== this.hit) return (0, ks.q)(this.hit, fs, ds), this.hit = fs, void this.setInteractive(fs ? (ss => {
            const ds = ss.closest(sB);
            if (ds) {
              var xs, fs;
              const ss = null !== (xs = null === (fs = ds.parentElement) || void 0 === fs ? void 0 : fs.closest("[data-pad-focusable]")) && void 0 !== xs ? xs : ds;
              return (0, sj.w)(ss) ? {
                element: null,
                magnet: null
              } : {
                element: ss,
                magnet: ds
              }
            }
            const Bs = dB(ss);
            return {
              element: Bs,
              magnet: Bs
            }
          })(fs) : {
            element: null,
            magnet: null
          });
          ss && fs && (0, ks.q)(fs, fs, ds)
        }
        setInteractive(ss) {
          let {
            element: ds,
            magnet: xs
          } = ss;
          this.interactive = ds, this.magnet = xs
        }
        clearHover() {
          this.hit && (0, ks.q)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
            element: null,
            magnet: null
          })
        }
        beginPress() {
          const ss = this.hit;
          if (!ss || (0, ks.F)(ss)) return {
            kind: "ignored"
          };
          const ds = (0, yx.c)(ss),
            xs = ss.closest("[data-pad-slider]");
          return ds && xs ? {
            kind: "slider",
            slider: xs,
            adjuster: ds
          } : ((0, ks.r)(ss, this.getPoint()), {
            kind: "pointer",
            target: ss
          })
        }
        applySliderFraction(ss) {
          var ds;
          const xs = ss.slider.getBoundingClientRect(),
            fs = xs.height > xs.width,
            Bs = null === (ds = ss.slider.querySelector("[data-pad-slider-handle]")) || void 0 === ds ? void 0 : ds.getBoundingClientRect(),
            Gs = Bs ? fs ? Bs.height : Bs.width : 0,
            Ys = (fs ? xs.height : xs.width) - Gs;
          if (Ys <= 0) return;
          const Xs = fs ? xs.bottom - Gs / 2 - this.state.y : this.state.x - xs.left - Gs / 2;
          ss.adjuster.setFraction(Math.max(0, Math.min(1, Xs / Ys)))
        }
        updateConfirm(ss, ds) {
          ss.wasPressed(ds) && (this.press = ss.wokeDevice ? {
            kind: "ignored"
          } : this.beginPress(), this.draggedSlider = "slider" === this.press.kind ? this.press.slider : null, this.beginRepeat());
          const xs = this.press;
          if (!xs) return;
          if (ss.isHeld(ds)) return "slider" === xs.kind && this.applySliderFraction(xs), void this.updateRepeat();
          this.press = null;
          const fs = this.repeated;
          if (this.endRepeat(), !ss.wasReleased(ds)) return void this.endPressWithoutClick(xs);
          const Bs = this.getPoint(),
            Gs = this.hit;
          if ("slider" === xs.kind && xs.adjuster.endDrag(), "pointer" === xs.kind) {
            const ss = null !== Gs && void 0 !== Gs ? Gs : xs.target.isConnected ? xs.target : null;
            ss && (0, ks.t)(ss, Bs);
            const ds = Gs && xs.target.isConnected && !fs ? ((ss, ds) => {
              for (let xs = ss; xs; xs = xs.parentElement)
                if (xs.contains(ds)) return xs;
              return null
            })(xs.target, Gs) : null;
            ds && (xf.noteCursorActivation(ds), (0, is.h)(ds, new MouseEvent("click", (0, ks.Q)(Bs, 0, 0))), (0, ks.j)(ds), (0, ks.P)(ds) && (0, ks.N)(ds))
          }
        }
        beginRepeat() {
          var ss, ds, xs;
          const fs = null !== (ss = null === (ds = this.hit) || void 0 === ds ? void 0 : ds.closest("[data-pad-repeat]")) && void 0 !== ss ? ss : null;
          this.repeatStop = fs, this.repeatKey = null !== (xs = null === fs || void 0 === fs ? void 0 : fs.getAttribute("data-pad-repeat")) && void 0 !== xs ? xs : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
        }
        updateRepeat() {
          const ss = this.repeatStop;
          if (!ss) return;
          const ds = this.hit;
          ss.isConnected && !(0, sj.w)(ss) && ss.getAttribute("data-pad-repeat") === this.repeatKey && ds && ss.contains(ds) ? ss.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, xf.noteCursorActivation(ss), (0, is.h)(ss, new MouseEvent("click", (0, ks.Q)(this.getPoint(), 0, 0)))) : this.repeatStop = null
        }
        endRepeat() {
          this.repeatStop = null, this.repeated = !1
        }
        endPressWithoutClick(ss) {
          "slider" === ss.kind && ss.adjuster.endDrag(), "pointer" === ss.kind && ss.target.isConnected && (0, ks.t)(ss.target, this.getPoint())
        }
        cancelPress() {
          this.endRepeat(), this.press && (this.endPressWithoutClick(this.press), this.press = null)
        }
        updateSecondary(ss, ds) {
          ss.wasPressed(ds) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !ss.isHeld(ds) && (this.secondaryArmed = !1, ss.wasReleased(ds) && this.hit && (0, ks.n)(this.hit, this.getPoint(), 2))
        }
        updateScroll(ss, ds) {
          const xs = Ss(ss.rightStick, ss.dtMs);
          if (0 === xs.x && 0 === xs.y) return void(this.scrollRemainder = {
            x: 0,
            y: 0
          });
          this.scrollRemainder = {
            x: this.scrollRemainder.x + xs.x,
            y: this.scrollRemainder.y + xs.y
          };
          const fs = Math.trunc(this.scrollRemainder.x),
            Bs = Math.trunc(this.scrollRemainder.y);
          this.scrollRemainder = {
            x: this.scrollRemainder.x - fs,
            y: this.scrollRemainder.y - Bs
          };
          const Gs = this.hit;
          if (!Gs) return;
          let Ys = !1;
          if (0 !== Bs) {
            const ss = xB(Gs, "y", Bs > 0 ? 1 : -1, ds);
            ss && (ss.scrollBy({
              top: Bs,
              behavior: "instant"
            }), Ys = !0)
          }
          if (0 !== fs) {
            const ss = xB(Gs, "x", fs > 0 ? 1 : -1, ds);
            ss && (ss.scrollBy({
              left: fs,
              behavior: "instant"
            }), Ys = !0)
          }
          Ys && (this.lastHitTestMs = -1 / 0)
        }
        EE() {
          ns.set({
            x: this.state.x,
            y: this.state.y,
            visible: this.isVisible(),
            pressed: null !== this.press && "ignored" !== this.press.kind
          })
        }
      },
      JB = () => {
        const ss = (0, As.useMemo)((() => new Is), []),
          ds = (0, ws.z)();
        return (0, As.useEffect)((() => {
          if (!ds) return;
          let xs = 0,
            fs = {
              of: null,
              atMs: 0,
              list: []
            };
          const Bs = document.getElementsByClassName(Ux),
            Gs = ss => {
              for (const ds of [...Bs]) ds !== ss && ds.classList.remove(Ux)
            },
            Ys = () => {
              var ds;
              xs = requestAnimationFrame(Ys);
              const Bs = (() => {
                const ss = xf.getFocused();
                if (xf.isActive() && null !== ss && void 0 !== ss && ss.isConnected) return ss;
                const ds = fB.getHighlighted();
                return null !== ds && void 0 !== ds && ds.isConnected ? ds : null
              })();
              Gs(Bs), Bs && !Bs.classList.contains(Ux) && Bs.classList.add(Ux);
              const Xs = null !== (ds = null === Bs || void 0 === Bs ? void 0 : Bs.closest("[data-pad-reticle-box]")) && void 0 !== ds ? ds : Bs;
              ss.show(Xs ? ((ss, ds) => {
                let xs = ss.left,
                  fs = ss.top,
                  Bs = ss.right,
                  Gs = ss.bottom;
                for (const Ys of ds) {
                  if (!Ys) continue;
                  const ss = Zs(Ys);
                  xs = Math.max(xs, ss.left), fs = Math.max(fs, ss.top), Bs = Math.min(Bs, ss.right), Gs = Math.min(Gs, ss.bottom)
                }
                return Bs <= xs || Gs <= fs ? null : {
                  left: xs,
                  top: fs,
                  width: Bs - xs,
                  height: Gs - fs
                }
              })(Xs.getBoundingClientRect(), (ss => {
                const ds = performance.now();
                return (fs.of !== ss || ds - fs.atMs > 500) && (fs = {
                  of: ss,
                  atMs: ds,
                  list: [cs(ss, "y"), cs(ss, "x")]
                }), fs.list
              })(Xs)) : null)
            };
          return xs = requestAnimationFrame(Ys), () => {
            cancelAnimationFrame(xs), Gs(null), ss.hide()
          }
        }), [ds, ss]), (0, ls.jsx)(Qs, {
          placer: ss,
          className: "PadFocusRing"
        })
      },
      BB = (ss, ds) => {
        ss.style.transform = `translate3d(${ds.x}px, ${ds.y}px, 0)`, ss.classList.toggle("Visible", ds.visible), ss.classList.toggle("Pressed", ds.pressed)
      },
      GB = () => {
        const ss = (0, As.useRef)(null);
        return (0, As.useEffect)((() => {
          const ds = ns.subscribe((ds => {
            ss.current && BB(ss.current, ds)
          }));
          return ss.current && BB(ss.current, ns.get()), ds
        }), []), (0, ls.jsx)("div", {
          ref: ss,
          className: "PadCursorView",
          "aria-hidden": "true",
          children: (0, ls.jsx)("div", {
            className: "PadCursorGlyph",
            children: "+"
          })
        })
      },
      YB = [{
        id: "google-consent",
        find: () => document.querySelector(".fc-consent-root"),
        startSelectors: [".fc-cta-do-not-consent", ".fc-cta-manage-options"]
      }],
      XB = "PadOverThirdParty",
      rB = new Set(YB.map((ss => ss.id))),
      EB = () => {
        const ss = YB.map((ss => {
            let {
              id: ds,
              find: xs,
              startSelectors: fs
            } = ss;
            return (0, Bx.m)({
              id: ds,
              kind: "popup",
              getRoot: () => {
                const ss = xs(),
                  ds = ss ? ((ss, ds) => {
                    var xs;
                    for (const fs of ds) {
                      const ds = ss.querySelector(fs);
                      if (ds) return ds
                    }
                    return null !== (xs = [...ss.querySelectorAll("button")].find((ss => !ss.matches(".fc-cta-consent")))) && void 0 !== xs ? xs : null
                  })(ss, fs) : null;
                if (ss && ds && !ds.hasAttribute("data-pad-default-focus")) {
                  for (const ds of ss.querySelectorAll("[data-pad-default-focus]")) ds.removeAttribute("data-pad-default-focus");
                  for (const ds of ss.querySelectorAll("[data-pad-hint-bar-avoid]")) ds.removeAttribute("data-pad-hint-bar-avoid");
                  ds.setAttribute("data-pad-default-focus", ""), ((ss, ds) => {
                    let xs = ss;
                    for (let fs = ss.parentElement; fs && ds.contains(fs) && !(fs.getBoundingClientRect().height >= window.innerHeight / 2); fs = fs.parentElement) xs = fs;
                    return xs
                  })(ds, ss).setAttribute("data-pad-hint-bar-avoid", "")
                }
                return ss
              },
              close: null,
              memoryKey: null
            })
          })),
          ds = document.documentElement,
          xs = Ys.f.onFrame((() => {
            const ss = (0, ws.m)() ? Kx() : null,
              xs = !!ss && (fs = ss.layer, rB.has(fs.id));
            var fs;
            ds.classList.contains(XB) !== xs && ds.classList.toggle(XB, xs)
          }));
        return () => {
          for (const ds of ss) ds();
          xs(), ds.classList.remove(XB)
        }
      },
      qB = "PadLargePointer",
      NB = () => {
        (0, As.useEffect)((() => {
          const ss = (0, is.n)(document.body),
            ds = xf.install(),
            xs = fB.install(),
            fs = EB();
          return () => {
            ss(), ds(), xs(), fs()
          }
        }), []);
        const {
          largePointer: ss
        } = (0, Ks.q)(), ds = (0, lJ.s)() && ss;
        return (0, As.useEffect)((() => {
          if (ds) return document.documentElement.classList.add(qB), () => {
            document.documentElement.classList.remove(qB)
          }
        }), [ds]), (0, Xs.createPortal)((0, ls.jsxs)(ls.Fragment, {
          children: [(0, ls.jsx)(hJ, {}), (0, ls.jsx)(JB, {}), (0, ls.jsx)(GB, {})]
        }), document.body)
      };
    var KB = xs(10854),
      wB = xs(10872),
      LB = xs(10862);
    xs(10874);
    const VB = (ss, ds) => {
        const [xs, fs] = (0, As.useState)(!1), [Bs, Gs] = (0, As.useState)(null), Ys = (0, As.useRef)(null), Xs = (0, As.useCallback)((ss => {
          Ys.current = ss, Gs(ss)
        }), []), rs = (0, As.useCallback)((() => {
          fs(!1), Xs(null)
        }), [Xs]), qs = (0, As.useCallback)((() => {
          fs(!0)
        }), []), Ns = (0, As.useCallback)(((ss, ds) => {
          Xs((0, LB.x)(ss, ds, Ys.current))
        }), [Xs]);
        (0, As.useLayoutEffect)((() => (ds(xs), (0, oJ.t)(ss, xs), Es.k.EE(oJ.l), () => {
          ds(!1), (0, oJ.t)(ss, !1), Es.k.EE(oJ.l)
        })), [xs, ss, ds]), (0, pf.e)("appManagerUpdated|activeInputDevice", (ss => {
          "gamepad" !== ss && rs()
        })), (0, pf.e)("appManagerUpdated|gameState", (ss => {
          "inGame" !== ss && rs()
        }));
        const Ks = () => {
          (0, rd.s)() && rs()
        };
        return (0, pf.e)("appManagerUpdated|openEverythingMenuName", Ks), (0, pf.e)("appManagerUpdated|openInGameMenuName", Ks), {
          open: xs,
          picked: Bs,
          pickedRef: Ys,
          show: qs,
          aim: Ns,
          close: rs
        }
      },
      FB = ss => {
        let {
          className: ds,
          slotCount: xs,
          picked: fs,
          slotLabel: Bs,
          renderSlot: Gs,
          centre: Ys
        } = ss;
        const Xs = Array.from({
          length: xs
        }, ((ss, ds) => ds));
        return (0, ls.jsx)("div", {
          className: as()("EmoteWheelOverlay PadRadialWheel", ds),
          children: (0, ls.jsxs)("div", {
            className: "EmoteWheel",
            style: {
              width: 2 * LB.n + "rem",
              height: 2 * LB.n + "rem"
            },
            children: [(0, ls.jsxs)("svg", {
              className: "EmoteWheelSvg",
              viewBox: `0 0 ${LB.k} ${LB.k}`,
              children: [Xs.map((ss => (0, ls.jsx)("path", {
                d: (0, LB.q)(ss, xs, LB.g, LB.h, LB.i),
                className: as()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: ss === fs
                }),
                "aria-label": Bs(ss)
              }, ss))), (0, ls.jsx)("circle", {
                className: "EmoteWheelOuterRing",
                cx: LB.g,
                cy: LB.g,
                r: LB.i
              }), (0, ls.jsx)("circle", {
                className: "EmoteWheelInnerRing",
                cx: LB.g,
                cy: LB.g,
                r: LB.h
              }), null !== fs && (0, ls.jsx)("path", {
                className: "EmoteWheelWedgeOutline",
                d: (0, LB.q)(fs, xs, LB.g, LB.h, LB.i)
              })]
            }), Xs.map((ss => {
              const ds = (0, LB.v)(ss, xs);
              return (0, ls.jsx)("div", {
                className: as()("PadRadialWheelSlot SmallTextBold", {
                  PadRadialWheelSlotPicked: ss === fs
                }),
                style: {
                  left: `calc(50% + ${LB.e*Math.cos(ds)}rem)`,
                  top: `calc(50% + ${LB.e*Math.sin(ds)}rem)`
                },
                "aria-hidden": !0,
                children: Gs(ss)
              }, ss)
            })), (0, ls.jsx)("div", {
              className: "EmoteWheelHint SmallTextBold",
              children: Ys
            })]
          })
        })
      },
      iB = LJ.i.length,
      OB = () => {
        const {
          t: ss
        } = (0, Bs.I)(), ds = VB("chat", Ud.m), xs = (0, HJ.r)();
        return (0, pf.e)(Ud.l, (() => {
          ds.open || (0, KB.g)() || (0, wB.t)() || "inGame" !== rs.c.get("gameState") || (0, rd.s)() || !(0, Hd.e)() || ds.show()
        })), (0, pf.e)(Ud.e, (ss => {
          ds.open && ds.aim(ss, iB)
        })), (0, pf.e)(Ud.k, (() => {
          var ss;
          if (!ds.open) return;
          const fs = ds.pickedRef.current;
          null !== fs ? LJ.j.claim(performance.now()) && (ds.close(), null === (ss = (0, Hd.e)()) || void 0 === ss || ss.sendLine(xs[fs])) : ds.close()
        })), (0, pf.e)(Ud.g, ds.close), ds.open ? (0, ls.jsx)(FB, {
          className: "QuickChatWheel",
          slotCount: iB,
          picked: ds.picked,
          slotLabel: ss => xs[ss],
          renderSlot: ss => xs[ss],
          centre: null !== ds.picked ? xs[ds.picked] : ss("controller:quickChatPick")
        }) : null
      },
      pB = () => {
        const {
          t: ss
        } = (0, Bs.I)(), ds = VB("actionButton", wB.v), [xs, fs] = (0, As.useState)([]);
        if ((0, pf.e)(wB.m, (ss => {
            ds.open || (0, KB.g)() || (0, Ud.d)() || "inGame" !== rs.c.get("gameState") || (0, rd.s)() || (fs(ss), ds.show())
          })), (0, pf.e)(wB.c, (ss => {
            ds.open && ds.aim(ss, xs.length)
          })), (0, pf.e)(wB.k, (() => {
            if (!ds.open) return;
            const ss = ds.pickedRef.current;
            ds.close(), null !== ss && Es.k.EE(wB.q, xs[ss])
          })), (0, pf.e)(wB.g, ds.close), !ds.open) return null;
        const Gs = null !== ds.picked ? xs[ds.picked] : null;
        return (0, ls.jsx)(FB, {
          className: "ActionWheel",
          slotCount: xs.length,
          picked: ds.picked,
          slotLabel: ds => {
            const fs = xs[ds];
            return "reload" === fs.kind ? ss("controller:gameplayReload") : "customButton" === fs.kind ? fs.description || fs.icon : "touchButton" === fs.kind && "string" === typeof fs.label ? fs.label : ""
          },
          renderSlot: ss => (0, ls.jsx)(Hf, {
            action: xs[ss]
          }),
          centre: Gs ? (0, ls.jsx)(Hf, {
            action: Gs
          }) : ss("controller:actionWheelPick")
        })
      };
    var uB = xs(117);
    const gB = () => ((0, As.useEffect)((() => {
        var ss, ds;
        const xs = (0, is.n)(document.getElementById("root")),
          fs = (0, ws.f)(),
          Bs = (() => {
            const ss = [Es.k.subscribe(Jf.e, (() => {
                Xf("blockBreak")
              })), Es.k.subscribe("damagedByOtherPlayer", (() => {
                Xf("damage")
              })), Es.k.subscribe("yourAttackHit", (ss => {
                let {
                  hitSelf: ds
                } = ss;
                ds || Xf("hit")
              }))],
              ds = Ys.f.onActivePadChanged((ss => {
                ss && Xf("connect")
              }));
            return () => {
              for (const ds of ss) Es.k.unsubscribe(ds);
              ds()
            }
          })(),
          Gs = (() => {
            const ss = new wf({
              getVisitId: Kf.getVisitSessionId,
              peekVisitId: Kf.peekVisitSessionId,
              readReportedVisitId: () => {
                const ss = Nf.m.getItem(Lf);
                return "string" === typeof ss ? ss : null
              },
              writeReportedVisitId: ss => {
                Nf.m.setItem(Lf, ss)
              },
              isPadActive: ws.m,
              getPadFamily: () => {
                var ss, ds;
                return null !== (ss = null === (ds = Ys.f.getActivePad()) || void 0 === ds ? void 0 : ds.family) && void 0 !== ss ? ss : null
              },
              canReport: Ef.isBloxdGa4Ready,
              getInputType: qf.d,
              iE: Ef.logControllerUsedToGtag
            });
            let ds = 0,
              xs = null;
            const fs = Bs => {
                null === xs && ("notReady" !== ss.check(Bs) || null !== xs || ds >= 20 || (ds++, xs = setTimeout((() => {
                  xs = null, fs(!1)
                }), 3e3)))
              },
              Bs = Es.k.subscribe("appManagerUpdated|activeInputDevice", (() => {
                fs(!0)
              })),
              Gs = (0, Kf.onVisitStarted)((() => {
                ds = 0, fs(!0)
              }));
            return () => {
              Es.k.unsubscribe(Bs), Gs(), null !== xs && clearTimeout(xs)
            }
          })(),
          Xs = Ys.f.onFrame(((ss, ds, xs) => {
            const fs = (0, ws.q)(ss, xs);
            Ns.d.dispatch(ss, ds, fs)
          }));
        let qs = null !== (ss = null === (ds = Ys.f.getActivePad()) || void 0 === ds ? void 0 : ds.family) && void 0 !== ss ? ss : null;
        const Ls = Ys.f.onActivePadChanged((ss => {
            var ds, xs;
            (Ns.d.reset(), (0, ws.u)(), Es.k.EE(Ys.e, ss), (null !== (ds = null === ss || void 0 === ss ? void 0 : ss.family) && void 0 !== ds ? ds : null) !== qs) && (qs = null !== (xs = null === ss || void 0 === ss ? void 0 : ss.family) && void 0 !== xs ? xs : null, Es.k.EE(Ks.e, (0, Ks.l)()));
            !ss && (0, ws.m)() && (0, ws.y)(rs.c.get("isTouchScreen") ? "touch" : "keyboardMouse")
          })),
          Vs = () => {
            "visible" !== document.visibilityState && Ns.d.clear()
          },
          Fs = () => {
            Ns.d.clear()
          };
        document.addEventListener("visibilitychange", Vs), window.addEventListener("blur", Fs), Ys.f.start(), (0, rf.l)();
        const Os = null;
        return () => {
          xs(), fs(), Bs(), Gs(), Xs(), Ls(), document.removeEventListener("visibilitychange", Vs), window.removeEventListener("blur", Fs), Ys.f.stop(), null === Os || void 0 === Os || Os()
        }
      }), []), (0, ls.jsxs)("div", {
        className: "ControllerRoot",
        children: [(0, ls.jsx)(Af, {}), (0, ls.jsx)(Pf, {}), (0, ls.jsx)(nf, {}), (0, ls.jsx)(zJ, {}), (0, ls.jsx)(NB, {}), (0, ls.jsx)(OB, {}), (0, ls.jsx)(pB, {})]
      })),
      eB = () => uB.featureFlags.useControllerSupport ? (0, ls.jsx)(gB, {}) : null;
    var RB = xs(10221),
      SB = xs(10876);
    const bB = new Set(rf.j),
      WB = ss => `${SB.o}${(0,Ks.m)()}/${ss}`,
      cB = ss => {
        if (!(0, SB.m)(ss)) return null;
        const [ds, xs] = ss.slice(SB.o.length).split("/");
        return (0, RB.g)(ds) && bB.has(xs) ? (0, rf.f)(ds, xs) : null
      };
    var HB = xs(10880);
    const vB = () => {
        const {
          t: ss
        } = (0, Bs.I)(), ds = (0, ws.z)(), {
          gameState: xs,
          isUiHidden: fs
        } = (0, rs.o)(["gameState", "isUiHidden"]), {
          hideButtonHints: Gs,
          sneakMode: Ys
        } = (0, Ks.q)(), [Xs, Es] = (0, As.useState)(HB.b);
        return (0, pf.e)(Cf.t, Es), ds && !fs && "inGame" === xs && Xs ? (0, ls.jsxs)("div", {
          className: "PadSneakChip SmallTextBold",
          children: [!Gs && (0, ls.jsx)(bf, {
            glyph: (0, qs.h)("toggle" === Ys ? "sneak" : "sneakToggle")
          }), (0, ls.jsx)("span", {
            children: ss("controller:gameplaySneaking")
          })]
        }) : null
      },
      UB = 12,
      TB = ss => {
        let {
          trigger: ds,
          className: xs,
          children: fs
        } = ss;
        const Bs = (0, As.useRef)(null);
        return (0, As.useEffect)((() => {
          let ss = 0;
          const xs = cs(ds, "y"),
            fs = () => {
              ss = requestAnimationFrame(fs);
              const Gs = Bs.current;
              if (!Gs || null === ds || void 0 === ds || !ds.isConnected) return;
              const {
                left: Ys,
                top: Xs
              } = function(ss, ds, xs) {
                let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                  Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const Gs = ss.left + ss.width / 2,
                  Ys = Math.max(UB, xs.width - UB - ds.width),
                  Xs = Math.min(Math.max(Gs - ds.width / 2, UB), Ys),
                  rs = xs.height - fs;
                let Es = 0,
                  qs = rs;
                if (Bs) {
                  const ss = Math.max(0, Bs.top),
                    fs = Math.min(rs, Bs.bottom);
                  fs - ss >= Math.max(xs.height / 2, ds.height + 24) && (Es = ss, qs = fs)
                }
                const Ns = ss.top + ss.height / 2 < (Es + qs) / 2 ? qs - UB - ds.height : Es + UB;
                return {
                  left: Xs,
                  top: Math.max(UB, Ns)
                }
              }(ds.getBoundingClientRect(), {
                width: Gs.offsetWidth,
                height: Gs.offsetHeight
              }, {
                width: window.innerWidth,
                height: window.innerHeight
              }, parseFloat(document.documentElement.style.getPropertyValue(kJ)) || 0, null !== xs && void 0 !== xs && xs.isConnected ? xs.getBoundingClientRect() : null);
              Gs.style.transform = `translate3d(${Math.round(Ys)}px, ${Math.round(Xs)}px, 0)`, Gs.style.visibility = "visible"
            };
          return fs(), () => {
            cancelAnimationFrame(ss)
          }
        }), [ds]), (0, ls.jsx)("div", {
          ref: Bs,
          className: xs,
          style: {
            position: "fixed",
            left: 0,
            top: 0,
            visibility: "hidden"
          },
          children: fs
        })
      };
    var yB = xs(1676),
      ZB = xs(10886),
      CB = xs(1774),
      AB = xs(3878),
      zB = xs(10893),
      aB = xs(10897);
    const lB = {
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
      oB = () => {
        const {
          t: ss
        } = (0, Bs.I)(), ds = (0, ws.z)(), xs = (0, ZB.d)(), fs = (0, If.g)("_tasks"), Gs = (0, If.g)("_availableLeaderboards");
        if (!ds) return null;
        const Ys = (ss => {
          let {
            hasShop: ds,
            hasTasksOrLeaderboards: xs,
            canInvite: fs
          } = ss;
          const Bs = [];
          return ds && Bs.push("shop"), xs && Bs.push("tasks"), fs && Bs.push("invite"), Bs.push("leave"), Bs
        })({
          hasShop: xs,
          hasTasksOrLeaderboards: !(!fs && !Gs),
          canInvite: (0, AB.b)()
        });
        return (0, ls.jsx)("div", {
          className: "PadLobbyShortcuts",
          children: Ys.map((ds => {
            const {
              icon: xs,
              labelKey: fs
            } = lB[ds], Bs = "leave" === ds ? CB.Q : CB.e;
            return (0, ls.jsx)(Bs, {
              className: "PadLobbyShortcut",
              onClick: () => {
                (ss => {
                  switch (ss) {
                    case "shop":
                      return Es.k.EE(aB.k), void rs.c.set({
                        openEverythingMenuName: Xd.u.SHOP
                      });
                    case "tasks":
                      return void Es.k.EE("toggleMenu", "retentionFeatures");
                    case "invite":
                      return void(0, AB.h)();
                    case "leave":
                      (0, zB.c)()
                  }
                })(ds)
              },
              children: (0, ls.jsxs)("div", {
                className: "PadLobbyShortcutInner",
                children: [(0, ls.jsx)(yB.e, {
                  name: xs
                }), (0, ls.jsx)("span", {
                  children: ss(fs)
                })]
              })
            }, ds)
          }))
        })
      };
    var mB = xs(2330);
    const IB = Ls.z,
      QB = ["forward", "backward", "left", "right", "sprint"],
      kB = ss => ss.ctrlKey || ss.altKey || "Alt" === ss.key || "ArrowUp" === ss.key || "ArrowDown" === ss.key || "Tab" === ss.code || "/" === ss.key || "Slash" === ss.code;
    class PB {
      constructor() {
        this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(Ls.W).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
      }
      setArmed(ss) {
        this.armed = ss
      }
      blocksGameplay() {
        return this.armed || this.consumeNextFrame
      }
      onKeyDown(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return !this.armed || ds ? !ss.repeat && this.swallowedKeys.delete(ss.code) ? {
          swallow: !1,
          continues: !1
        } : {
          swallow: this.swallowedKeys.has(ss.code),
          continues: !1
        } : "Escape" === ss.key || ss.repeat && !this.swallowedKeys.has(ss.code) ? {
          swallow: !1,
          continues: !1
        } : xs ? {
          swallow: !1,
          continues: !0
        } : (this.swallowedKeys.add(ss.code), {
          swallow: !0,
          continues: (0, ws.j)(ss)
        })
      }
      onKeyUp(ss) {
        return this.swallowedKeys.delete(ss.code)
      }
      forgetKeys() {
        this.swallowedKeys.clear()
      }
      onPadFrame(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          fs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Bs = (0, Ls.p)(ss.values, this.previousHeld),
          Gs = null === xs ? -1 : (0, Ls.k)(xs),
          Ys = Gs >= 0 && Bs[Gs] && !this.previousHeld[Gs],
          Xs = Bs.some(((ss, ds) => ss && !this.previousHeld[ds] && ds !== Gs)),
          rs = Math.hypot(ss.leftStick.x, ss.leftStick.y) >= IB,
          Es = Math.hypot(ss.rightStick.x, ss.rightStick.y) >= IB,
          qs = rs && !this.leftStickWasPressed || Es && !this.rightStickWasPressed;
        this.previousHeld = Bs, this.leftStickWasPressed = rs, this.rightStickWasPressed = Es;
        let Ns = !1;
        this.consumeNextFrame && (this.consumeNextFrame = !1, Ns = !0);
        const Ks = !ds && Ys && !fs,
          ws = !Ks && this.armed && !ds && (Xs || qs);
        return (Ks || ws) && (this.consumeNextFrame = !0, this.consumeAfterContinue = ws, Ns = !0), {
          continues: ws,
          back: Ks,
          consumeHeld: Ns
        }
      }
      consumeLeavesMoveStick() {
        return this.consumeAfterContinue
      }
    }
    const nB = new Set([...mB.o, ...mB.F]),
      MB = ss => ((ss, ds, xs) => {
        const fs = Object.keys(ds).filter((fs => !xs.has(fs) && ds[fs].includes(ss)));
        return fs.length > 0 && fs.every((ss => QB.includes(ss)))
      })(ss, mB.v, nB),
      tB = (ss, ds, xs) => {
        const fs = new PB,
          Bs = ss => {
            if (!ss.isTrusted) return;
            const {
              swallow: xs,
              continues: Bs
            } = fs.onKeyDown(ss, !(0, ws.E)(ss) || (0, ff.f)() || (0, rd.s)(), MB(ss.code));
            xs && (ss.stopImmediatePropagation(), kB(ss) && ss.preventDefault()), Bs && ((0, ws.y)("keyboardMouse"), ds())
          },
          Gs = ss => {
            ss.isTrusted && fs.onKeyUp(ss) && (ss.stopImmediatePropagation(), kB(ss) && ss.preventDefault())
          },
          Xs = () => {
            fs.forgetKeys()
          };
        window.addEventListener("keydown", Bs, !0), window.addEventListener("keyup", Gs, !0), window.addEventListener("blur", Xs);
        const rs = Ys.f.onFrame((ss => {
            const Bs = Ns.d.getActiveConsumerName(),
              Gs = xs(),
              Ys = Gs ? (0, qs.h)("menuBack") : null,
              Xs = null !== Bs && "gameplay" !== Bs,
              {
                continues: rs,
                back: Es,
                consumeHeld: Ls
              } = fs.onPadFrame(ss, Xs, Ys, (0, ws.n)(ss));
            if (Ls) {
              const ss = (0, Ks.l)().swapSticks ? "right" : "left";
              Ns.d.consumeAllHeld(fs.consumeLeavesMoveStick() ? ss : null)
            }
            Es ? null === Gs || void 0 === Gs || Gs() : rs && ds()
          })),
          Es = (0, ff.i)(`pressToContinue:${ss}`, (() => fs.blocksGameplay()));
        return {
          setArmed: ss => {
            fs.setArmed(ss)
          },
          dispose: () => {
            window.removeEventListener("keydown", Bs, !0), window.removeEventListener("keyup", Gs, !0), window.removeEventListener("blur", Xs), rs(), Es()
          }
        }
      };
    var hB = xs(6799),
      DB = xs(5306),
      sG = xs(5012),
      jG = xs(10229);
    const dG = ss => {
        let {
          text: ds
        } = ss;
        return (0, ls.jsx)("div", {
          className: "ControllerSettingsHeading",
          children: ds
        })
      },
      xG = ss => {
        let {
          label: ds,
          hint: xs,
          options: fs,
          value: Gs,
          onChange: Ys
        } = ss;
        const {
          t: Xs
        } = (0, Bs.I)();
        return (0, ls.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, ls.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: [(0, ls.jsxs)("div", {
              className: "ControllerChoiceText",
              children: [(0, ls.jsx)("div", {
                className: "SliderText",
                children: ds
              }), xs && (0, ls.jsx)("div", {
                className: "ControllerSettingsHint",
                children: xs
              })]
            }), (0, ls.jsx)(sG.d, {
              options: fs.map((ss => ({
                label: "label" in ss ? ss.label : Xs(ss.labelKey),
                value: ss.value
              }))),
              value: Gs,
              onChange: ss => {
                Ys(ss.value)
              }
            })]
          })
        })
      },
      fG = ss => {
        let {
          settingKey: ds,
          label: xs,
          range: fs,
          format: Bs
        } = ss;
        const Gs = (0, Ks.q)();
        return (0, ls.jsx)(hB.l, {
          name: xs,
          min: fs.min,
          max: fs.max,
          step: fs.step,
          padStep: fs.step,
          initValue: Gs[ds],
          format: Bs,
          onChange: ss => {
            (0, Ks.o)({
              [ds]: (0, jG.D)(ss, fs)
            })
          }
        })
      };
    var JG = xs(10906),
      BG = xs(10909);
    const GG = ss => ss instanceof DOMException && ("SecurityError" === ss.name || "NotAllowedError" === ss.name),
      YG = ss => {
        const [ds] = [...ss.controllers].sort(((ss, ds) => BG.n[ss] - BG.n[ds]));
        return BG.m[ds]
      },
      XG = ss => {
        (0, JG.c)().allowPhoneMotion().catch((ds => {
          ss && GG(ds) ? ss() : console.warn("Could not enable the motion sensor", ds)
        }))
      },
      rG = {
        waiting: "controller:settingsGyroPhoneWaiting",
        noSensor: "controller:settingsGyroPhoneNoSensor",
        on: "controller:settingsGyroPhoneOn",
        denied: "controller:settingsGyroPhoneDenied"
      },
      EG = ss => {
        let {
          status: ds
        } = ss;
        const {
          t: xs
        } = (0, Bs.I)(), [fs, Gs] = (0, As.useState)(null), Ys = `${ds.controllers.join(",")}|${ds.phoneMotion}`;
        (0, As.useEffect)((() => {
          Gs(null)
        }), [Ys]);
        const Xs = () => {
          (0, JG.c)().connectController().then((ss => {
            Gs(ss > 0 ? "openFailed" : null)
          })).catch((ss => {
            GG(ss) ? Gs("needsClick") : console.warn("Could not connect motion controller", ss)
          }))
        };
        if (ds.hidSupported) {
          let ss = xs("controller:settingsGyroConnectHint");
          return "needsClick" === fs ? ss = xs("controller:settingsGyroConnectNeedsClick") : "openFailed" === fs ? ss = xs("controller:settingsGyroOpenFailed") : ds.controllers.length > 0 && (ss = xs("controller:settingsGyroConnected", {
            name: YG(ds)
          })), (0, ls.jsx)("div", {
            className: "SettingBox ControllerChoiceSetting",
            children: (0, ls.jsxs)("div", {
              className: "ControllerChoiceRow",
              children: [(0, ls.jsx)("div", {
                className: "ControllerSettingsHint",
                children: ss
              }), (0, ls.jsx)(CB.e, {
                onClick: Xs,
                children: xs("controller:settingsGyroConnect")
              })]
            })
          })
        }
        if ("needsPermission" === ds.phoneMotion) return (0, ls.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, ls.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: ["needsTap" === fs && (0, ls.jsx)("div", {
              className: "ControllerSettingsHint",
              children: xs("controller:settingsGyroAllowNeedsTap")
            }), (0, ls.jsx)(CB.e, {
              onClick: () => {
                XG((() => {
                  Gs("needsTap")
                }))
              },
              children: xs("controller:settingsGyroAllowMotion")
            })]
          })
        });
        const rs = rG[ds.phoneMotion];
        return rs ? (0, ls.jsx)("div", {
          className: "ControllerSettingsHint",
          children: xs(rs)
        }) : null
      },
      qG = () => {
        const {
          t: ss
        } = (0, Bs.I)(), ds = (0, Ks.q)(), xs = (0, JG.d)(), fs = (0, ws.C)(), Gs = !xs.hidSupported && xs.phoneSupported && !xs.padConnected, Ys = (xs.hidSupported || xs.phoneSupported) && !Gs, Xs = (0, qs.h)("pause");
        return (0, ls.jsxs)(ls.Fragment, {
          children: [(0, ls.jsx)(dG, {
            text: ss("controller:settingsGyro")
          }), Gs && (0, ls.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ss("controller:settingsGyroPhoneNeedsController")
          }), !Ys && !Gs && (0, ls.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ss(xs.hidBlocked || xs.phoneBlocked ? "controller:settingsGyroBlocked" : "controller:settingsGyroUnsupported")
          }), Ys && (0, ls.jsx)(hB.e, {
            label: ss(xs.hidSupported ? "controller:settingsGyroToggle" : "controller:settingsGyroTogglePhone"),
            checked: ds.gyroAiming,
            onClick: ss => {
              var ds, xs;
              (0, Ks.o)({
                gyroAiming: ss
              });
              const fs = null === (ds = null === (xs = navigator.userActivation) || void 0 === xs ? void 0 : xs.isActive) || void 0 === ds || ds;
              if (!ss || !fs) return;
              const Bs = (0, JG.c)(),
                Gs = Bs.getStatus();
              Gs.hidSupported ? Bs.connectControllerIfNoneGranted().catch((ss => {
                console.warn("Motion controller picker unavailable", ss)
              })) : "needsPermission" === Gs.phoneMotion && XG()
            },
            circleInfoText: ss(xs.hidSupported ? "controller:settingsGyroToggleInfo" : "controller:settingsGyroToggleInfoPhone")
          }), Ys && xs.hidSupported && (0, ls.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ss("controller:settingsGyroSteamHint")
          }), Ys && ds.gyroAiming && (0, ls.jsxs)(ls.Fragment, {
            children: [(0, ls.jsx)(EG, {
              status: xs
            }), (0, ls.jsx)(fG, {
              settingKey: "gyroSensitivity",
              label: ss("controller:settingsGyroSensitivity"),
              range: jG._,
              format: jG.U
            }), (0, ls.jsx)(xG, {
              label: ss("controller:settingsGyroActivation"),
              hint: "aiming" === ds.gyroActivation && (0, ls.jsx)(DB.e, {
                text: ss("controller:settingsGyroAimingHint", {
                  button: DB.f
                }),
                glyph: (0, qs.h)("use")
              }),
              options: jG.Z,
              value: ds.gyroActivation,
              onChange: ss => {
                (0, Ks.o)({
                  gyroActivation: ss
                })
              }
            }), "button" === ds.gyroActivation && (0, ls.jsx)(xG, {
              label: ss("controller:settingsGyroButton"),
              hint: ss("controller:settingsGyroButtonHint"),
              options: jG.y.filter((ss => ss !== Xs || ss === ds.gyroButton)).map((ss => ({
                label: Sf(fs, ss),
                value: ss
              }))),
              value: ds.gyroButton,
              onChange: ss => {
                (0, Ks.o)({
                  gyroButton: ss
                })
              }
            })]
          })]
        })
      };
    var NG = xs(2268);
    const KG = () => {
      const {
        t: ss
      } = (0, Bs.I)(), ds = (0, Ks.q)(), xs = (0, ws.C)();
      return (0, ls.jsxs)(ls.Fragment, {
        children: [(0, ls.jsx)(dG, {
          text: ss("controller:settingsAccessibility")
        }), (0, ls.jsx)(hB.e, {
          label: ss("controller:settingsSwapConfirmBack"),
          checked: (0, qs.H)(ds.swapConfirmBack, xs),
          onClick: ss => {
            (0, Ks.o)({
              swapConfirmBack: ss === (0, qs.H)(null, xs) ? null : ss
            }), NG.g.showMessage({
              translationKey: "controller:settingsSwapToast"
            })
          },
          circleInfoText: ss("controller:settingsSwapConfirmBackInfo")
        }), (0, ls.jsx)(xG, {
          label: ss("controller:settingsButtonRepeat"),
          hint: ss("controller:settingsButtonRepeatHint"),
          options: jG.w,
          value: ds.buttonRepeat,
          onChange: ss => {
            (0, Ks.o)({
              buttonRepeat: ss
            })
          }
        }), (0, ls.jsx)(xG, {
          label: ss("controller:settingsTapHoldTime"),
          hint: ss("controller:settingsTapHoldTimeHint"),
          options: jG.Ab,
          value: ds.tapHoldTime,
          onChange: ss => {
            (0, Ks.o)({
              tapHoldTime: ss
            })
          }
        }), (0, ls.jsx)(xG, {
          label: ss("controller:settingsEmoteButton"),
          hint: ss("wheel" === ds.emoteButton ? "controller:settingsEmoteButtonWheelHint" : "controller:settingsEmoteButtonTapHoldHint"),
          options: jG.O,
          value: ds.emoteButton,
          onChange: ss => {
            (0, Ks.o)({
              emoteButton: ss
            })
          }
        }), (0, ls.jsx)(xG, {
          label: ss("controller:settingsAttackMode"),
          hint: ss("toggle" === ds.attackMode ? "controller:settingsAttackToggleHint" : "controller:settingsAttackHoldHint"),
          options: jG.s,
          value: ds.attackMode,
          onChange: ss => {
            (0, Ks.o)({
              attackMode: ss
            })
          }
        }), (0, ls.jsx)(hB.e, {
          label: ss("controller:settingsLargePointer"),
          checked: ds.largePointer,
          onClick: ss => {
            (0, Ks.o)({
              largePointer: ss
            })
          },
          circleInfoText: ss("controller:settingsLargePointerInfo")
        })]
      })
    };
    var wG = xs(10916);
    const LG = new class {
        constructor(ss) {
          this.router = ss, this.current = null
        }
        claim(ss, ds) {
          const xs = this.current;
          xs && (this.current = null, xs.release(), xs.onTakenOver());
          const fs = this.router.register({
              ...ss,
              name: "capture"
            }),
            Bs = {
              release: fs,
              onTakenOver: ds
            };
          return this.current = Bs, () => {
            this.current === Bs && (this.current = null), fs()
          }
        }
      }(Ns.d),
      VG = ss => {
        (0, As.useEffect)((() => {
          if (!ss) return;
          const ds = ss();
          let xs = !1;
          const fs = () => {
              xs || (xs = !0, ds.onEnd())
            },
            Bs = LG.claim({
              isActive: () => !xs,
              onFrame: ss => {
                ds.onFrame(ss, fs)
              }
            }, fs),
            Gs = void 0 === ds.timeoutMs ? void 0 : window.setTimeout(fs, ds.timeoutMs),
            Ys = ss => {
              "Escape" === ss.key && (ss.preventDefault(), ss.stopPropagation(), fs())
            };
          return window.addEventListener("keydown", Ys, !0), () => {
            xs = !0, Bs(), window.clearTimeout(Gs), window.removeEventListener("keydown", Ys, !0)
          }
        }), [ss])
      },
      FG = ss => {
        let {
          row: ds,
          capturing: xs,
          onCapture: fs,
          holdFillRef: Gs,
          onRebind: Ys,
          swapped: Xs
        } = ss;
        const {
          t: rs
        } = (0, Bs.I)();
        if ("fixed" === ds.kind) return (0, ls.jsx)("div", {
          className: "ControlRow PadControlRow PadControlRowFixed",
          children: (0, ls.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, ls.jsx)("div", {
              className: "ControlName",
              children: rs(ds.labelKey)
            }), (0, ls.jsx)("div", {
              className: "ControlBindingsContainer",
              children: (0, ls.jsx)("div", {
                className: "ControlBindingsList",
                children: (0, ls.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  children: (0, ls.jsx)(bf, {
                    glyph: "move" === ds.stick ? (0, qs.u)() : (0, qs.r)()
                  })
                })
              })
            })]
          })
        });
        const {
          action: Es
        } = ds, Ns = (0, qs.h)(Es), Ks = (0, qs.k)(Es), ws = Ns !== Ks && (0, qs.b)(Es, Ks);
        return (0, ls.jsxs)("div", {
          className: as()("ControlRow PadControlRow", {
            Capturing: xs
          }),
          children: [(0, ls.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, ls.jsx)("div", {
              className: "ControlName",
              children: rs(jG.k[Es])
            }), (0, ls.jsxs)("div", {
              className: "ControlBindingsContainer",
              children: [!xs && (0, ls.jsxs)("div", {
                className: "ControlBindingsList",
                children: [(0, ls.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    fs(Es)
                  },
                  children: (0, ls.jsx)(bf, {
                    glyph: Ns
                  })
                }), ws && (0, ls.jsx)("div", {
                  className: "ControlBinding PadBindingReset",
                  title: rs("controller:settingsReset"),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    Ys(Es, Ks)
                  },
                  children: (0, ls.jsx)(yB.e, {
                    name: "arrows-rotate"
                  })
                })]
              }), xs && (0, ls.jsxs)("div", {
                className: "ControlBindingAddInput",
                children: [(0, ls.jsxs)("div", {
                  className: "PadCaptureBox",
                  children: [(0, ls.jsx)("span", {
                    children: rs("controller:settingsCapturePrompt")
                  }), (0, ls.jsx)("div", {
                    ref: Gs,
                    className: "PadCaptureHoldFill"
                  })]
                }), (0, ls.jsx)("div", {
                  className: "ControlBindingAddCancel",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    fs(null)
                  },
                  children: "\xd7"
                })]
              }), xs && (0, ls.jsx)("div", {
                className: "PadCaptureHint",
                children: (0, ls.jsx)(DB.e, {
                  text: rs((0, qs.b)(Es, (0, qs.h)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
                    button: DB.f
                  }),
                  glyph: (0, qs.h)("menuBack")
                })
              })]
            })]
          }), Xs.map((ss => (0, ls.jsx)("div", {
            className: "ControlRowWarning PadSwapNotice",
            children: (0, ls.jsx)(DB.e, {
              text: rs("controller:settingsSwapNotice", {
                action: rs(jG.k[ss]),
                button: DB.f
              }),
              glyph: (0, qs.h)(ss)
            })
          }, ss))), xs && (0, ls.jsx)("div", {
            className: "PadCaptureTimer",
            style: {
              animationDuration: `${jG.z}ms`
            }
          })]
        })
      },
      iG = [],
      OG = ss => {
        let {
          layoutSetting: ds
        } = ss;
        const {
          t: xs
        } = (0, Bs.I)(), fs = (0, Ks.q)();
        (0, ws.C)();
        const Gs = (0, As.useRef)(null),
          [Ys, Xs] = (0, As.useState)(null),
          rs = (0, As.useCallback)(((ss, ds) => {
            const xs = (0, Ks.l)().bindings;
            (0, qs.F)(ss, ds);
            const fs = (0, qs.v)(xs, ss);
            Xs(fs.length > 0 ? {
              action: ss,
              swapped: fs
            } : null)
          }), []),
          [Es, Vs] = ((ss, ds) => {
            const [xs, fs] = (0, As.useState)(null), Bs = (0, As.useMemo)((() => xs ? () => {
              const Bs = (0, qs.h)("menuBack"),
                Gs = new jG.d(Bs, (0, qs.h)("menuConfirm"), (ss => (0, qs.b)(xs, ss)));
              return {
                onFrame: (fs, Ys) => {
                  var Xs;
                  const rs = fs.frame.timestampMs,
                    Es = Gs.update({
                      ...fs,
                      isDown: ss => (0, Ls.J)(fs.frame.values, ss)
                    }, rs);
                  null === (Xs = ss.current) || void 0 === Xs || Xs.style.setProperty("width", 100 * Gs.getBindHoldProgress(rs) + "%"), Es && ("bind" === Es.kind ? (Ns.d.consumeButton(Es.button), ds(xs, Es.button)) : Ns.d.consumeButton(Bs), Ys())
                },
                onEnd: () => {
                  fs(null)
                },
                timeoutMs: jG.z
              }
            } : null), [xs, ss, ds]);
            return VG(Bs), [xs, fs]
          })(Gs, rs),
          Fs = ss => {
            ss && Xs(null), Vs(ss)
          };
        (0, As.useEffect)((() => {
          if (!Ys) return;
          const ss = window.setTimeout((() => {
            Xs(null)
          }), jG.xb);
          return () => {
            window.clearTimeout(ss)
          }
        }), [Ys]);
        const is = !fs.swapSticks && 0 === Object.keys(fs.bindings).length;
        return (0, ls.jsxs)("div", {
          className: "ControlsContainer PadControlsContainer",
          children: [(0, ls.jsx)("div", {
            className: "SliderText",
            children: xs("controller:settingsRemap")
          }), (0, ls.jsx)("div", {
            className: "ControllerSettingsHint",
            children: xs("controller:settingsRemapHint")
          }), (0, ls.jsx)(CB.Q, {
            className: "ResetBindingsButton PadResetAllButton",
            disabled: is,
            onClick: () => {
              Fs(null), Xs(null), (0, qs.G)()
            },
            children: xs("controller:settingsResetAll")
          }), ds, jG.qb.map(((ss, ds) => (0, ls.jsx)(wG.c, {
            title: xs(ss.titleKey),
            defaultOpen: 0 === ds,
            children: ss.rows.map((ss => (0, ls.jsx)(FG, {
              row: ss,
              capturing: "action" === ss.kind && ss.action === Es,
              onCapture: Fs,
              holdFillRef: Gs,
              onRebind: rs,
              swapped: "action" === ss.kind && (null === Ys || void 0 === Ys ? void 0 : Ys.action) === ss.action ? Ys.swapped : iG
            }, "action" === ss.kind ? ss.action : ss.labelKey)))
          }, ss.titleKey)))]
        })
      },
      pG = ss => {
        let {
          deadzone: ds,
          dotRef: xs,
          labelKey: fs
        } = ss;
        const {
          t: Gs
        } = (0, Bs.I)();
        return (0, ls.jsxs)("div", {
          className: "ControllerTesterStick",
          children: [(0, ls.jsxs)("div", {
            className: "ControllerTesterStickCircle",
            children: [(0, ls.jsx)("div", {
              className: "ControllerTesterDeadzone",
              style: {
                width: 100 * ds + "%",
                height: 100 * ds + "%"
              }
            }), (0, ls.jsx)("div", {
              ref: xs,
              className: "ControllerTesterDot"
            })]
          }), (0, ls.jsx)("div", {
            className: "ControllerTesterStickLabel",
            children: Gs(fs)
          })]
        })
      },
      uG = (ss, ds, xs, fs) => {
        var Bs;
        ss && (ss.style.left = 50 + 50 * Math.max(-1, Math.min(1, ds.x)) + "%", ss.style.top = 50 + 50 * Math.max(-1, Math.min(1, ds.y)) + "%", null === (Bs = ss.parentElement) || void 0 === Bs || Bs.classList.toggle("Active", fs || Math.hypot(ds.x, ds.y) > xs))
      },
      gG = ss => {
        const ds = {
            deadzone: ss.moveDeadzone,
            labelKey: "controller:settingsActionMove"
          },
          xs = {
            deadzone: ss.lookDeadzone,
            labelKey: "controller:settingsActionLook"
          };
        return ss.swapSticks ? {
          left: xs,
          right: ds
        } : {
          left: ds,
          right: xs
        }
      },
      eG = () => {
        const {
          t: ss
        } = (0, Bs.I)(), ds = (() => {
          const [ss, ds] = (0, As.useState)((() => Ys.f.getActivePad()));
          return (0, pf.e)(Ys.e, (() => {
            ds(Ys.f.getActivePad())
          })), ss
        })(), xs = gG((0, Ks.q)()), fs = (0, As.useRef)(null), Gs = (0, As.useRef)(null), Xs = (0, As.useRef)([]), rs = (0, As.useRef)(null), Es = (0, As.useRef)(null), [ws, Vs] = (ss => {
          const [ds, xs] = (0, As.useState)(!1), fs = (0, As.useMemo)((() => ds ? () => {
            const ds = (0, qs.h)("menuBack"),
              fs = new jG.h;
            return {
              onFrame: (xs, Bs) => {
                var Gs;
                const Ys = fs.update({
                  pressed: xs.wasPressed(ds),
                  er: xs.isHeld(ds)
                }, xs.frame.timestampMs);
                null === (Gs = ss.current) || void 0 === Gs || Gs.style.setProperty("width", 100 * Ys + "%"), Ys >= 1 && (Ns.d.consumeButton(ds), Bs())
              },
              onEnd: () => {
                xs(!1)
              }
            }
          } : null), [ds, ss]);
          return VG(fs), [ds, xs]
        })(Gs);
        (0, As.useEffect)((() => {
          const ss = ss => {
            for (const xs of Ls.Z) {
              const ds = (0, Ls.k)(xs),
                fs = Xs.current[ds];
              if (!fs) continue;
              const Bs = ss.values[ds];
              fs.classList.toggle("Pressed", Bs >= Ls.z), (0, Ls.N)(ds) && fs.style.setProperty("--trigger-fill", `${Math.round(100*Bs)}%`)
            }
            const ds = gG((0, Ks.l)());
            uG(rs.current, ss.leftStick, ds.left.deadzone, ss.values[(0, Ls.k)("LS")] >= Ls.z), uG(Es.current, ss.rightStick, ds.right.deadzone, ss.values[(0, Ls.k)("RS")] >= Ls.z)
          };
          return ds || ss((0, Ls.w)()), Ys.f.onFrame(ss)
        }), [ds]), (0, As.useEffect)((() => {
          ds || Vs(!1)
        }), [ds, Vs]), (0, As.useEffect)((() => {
          var ss;
          ws && (null === (ss = fs.current) || void 0 === ss || ss.scrollIntoView({
            block: "nearest"
          }))
        }), [ws]);
        const Fs = jG.nb.find((ss => ss.value === (null === ds || void 0 === ds ? void 0 : ds.family)));
        return (0, ls.jsxs)("div", {
          ref: fs,
          className: as()("SettingBox ControllerTester", {
            Testing: ws
          }),
          children: [(0, ls.jsxs)("div", {
            className: "ControllerTesterHeader",
            children: [(0, ls.jsxs)("div", {
              className: "ControllerTesterInfo",
              children: [ds && (0, ls.jsx)("div", {
                children: ss("controller:settingsTesterFamily", {
                  family: Fs ? ss(Fs.labelKey) : ds.family
                })
              }), ds && (0, ls.jsx)("div", {
                className: "ControllerTesterPadId",
                children: ds.id
              }), !ds && (0, ls.jsx)("div", {
                children: ss("controller:settingsTesterNoPad")
              })]
            }), (ds || ws) && (0, ls.jsx)(CB.e, {
              className: "ControllerTesterToggle",
              onClick: () => {
                Vs(!ws)
              },
              children: ss(ws ? "controller:settingsTesterStop" : "controller:settingsTesterStart")
            })]
          }), ds && !ws && (0, ls.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ss("controller:settingsTesterHint")
          }), ws && (0, ls.jsxs)("div", {
            className: "ControllerTesterBanner",
            children: [(0, ls.jsx)(DB.e, {
              text: ss("controller:settingsTesterTesting", {
                button: DB.f
              }),
              glyph: (0, qs.h)("menuBack")
            }), (0, ls.jsx)("div", {
              ref: Gs,
              className: "ControllerTesterExitFill"
            })]
          }), (0, ls.jsxs)("div", {
            className: "ControllerTesterBody",
            children: [(0, ls.jsx)(pG, {
              deadzone: xs.left.deadzone,
              dotRef: rs,
              labelKey: xs.left.labelKey
            }), (0, ls.jsx)("div", {
              className: "ControllerTesterButtons",
              children: Ls.Z.map((ss => {
                const xs = (0, Ls.k)(ss);
                return (0, ls.jsx)("div", {
                  ref: ss => {
                    Xs.current[xs] = ss
                  },
                  className: (0, Ls.N)(xs) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
                  children: (0, ls.jsx)(bf, {
                    glyph: ss,
                    family: null === ds || void 0 === ds ? void 0 : ds.family
                  })
                }, ss)
              }))
            }), (0, ls.jsx)(pG, {
              deadzone: xs.right.deadzone,
              dotRef: Es,
              labelKey: xs.right.labelKey
            })]
          })]
        })
      },
      RG = (0, As.memo)((function() {
        const {
          t: ss
        } = (0, Bs.I)(), ds = (0, Ks.q)(), [xs, fs] = (0, As.useState)(!1);
        return (0, As.useEffect)((() => {
          if (!xs) return;
          const ss = window.setTimeout((() => {
            fs(!1)
          }), jG.xb);
          return () => {
            window.clearTimeout(ss)
          }
        }), [xs]), (0, ls.jsxs)("div", {
          className: "SettingsMenuRightInner ControllerCategory",
          children: [(0, ls.jsx)(dG, {
            text: ss("controller:settingsLook")
          }), (0, ls.jsx)(fG, {
            settingKey: "lookSensitivityX",
            label: ss("controller:settingsLookSensitivityX"),
            range: jG.rb,
            format: jG.Y
          }), (0, ls.jsx)(fG, {
            settingKey: "lookSensitivityY",
            label: ss("controller:settingsLookSensitivityY"),
            range: jG.rb,
            format: jG.Y
          }), (0, ls.jsx)(fG, {
            settingKey: "aimLookSensitivity",
            label: ss("controller:settingsAimLookSensitivity"),
            range: jG.o,
            format: jG.Y
          }), (0, ls.jsx)(xG, {
            label: ss("controller:settingsLookCurve"),
            hint: ss("controller:settingsLookCurveHint"),
            options: jG.hb,
            value: ds.lookCurve,
            onChange: ss => {
              (0, Ks.o)({
                lookCurve: ss
              })
            }
          }), (0, ls.jsx)(hB.e, {
            label: ss("controller:settingsInvertLookX"),
            checked: ds.invertLookX,
            onClick: ss => {
              (0, Ks.o)({
                invertLookX: ss
              })
            }
          }), (0, ls.jsx)(hB.e, {
            label: ss("controller:settingsInvertLookY"),
            checked: ds.invertLookY,
            onClick: ss => {
              (0, Ks.o)({
                invertLookY: ss
              })
            }
          }), (0, ls.jsx)(fG, {
            settingKey: "lookDeadzone",
            label: ss("controller:settingsLookDeadzone"),
            range: jG.K,
            format: jG.S
          }), (0, ls.jsx)(qG, {}), (0, ls.jsx)(dG, {
            text: ss("controller:settingsMovement")
          }), (0, ls.jsx)(fG, {
            settingKey: "moveDeadzone",
            label: ss("controller:settingsMoveDeadzone"),
            range: jG.K,
            format: jG.S
          }), (0, ls.jsx)(hB.e, {
            label: ss("controller:settingsAutoSprint"),
            checked: ds.autoSprint,
            onClick: ss => {
              (0, Ks.o)({
                autoSprint: ss
              })
            },
            circleInfoText: ss("controller:settingsAutoSprintInfo")
          }), (0, ls.jsx)(xG, {
            label: ss("controller:settingsSneak"),
            options: jG.ub,
            value: ds.sneakMode,
            onChange: ss => {
              (0, Ks.o)({
                sneakMode: ss
              })
            }
          }), (0, ls.jsx)(dG, {
            text: ss("controller:settingsButtons")
          }), (0, ls.jsx)(xG, {
            label: ss("controller:settingsPromptFamily"),
            options: jG.nb,
            value: ds.promptFamily,
            onChange: ss => {
              (0, Ks.o)({
                promptFamily: ss
              })
            }
          }), (0, ls.jsx)(hB.e, {
            label: ss("controller:settingsHideButtonHints"),
            checked: ds.hideButtonHints,
            onClick: ss => {
              (0, Ks.o)({
                hideButtonHints: ss
              })
            }
          }), (0, ls.jsx)(hB.e, {
            label: ss("controller:settingsVibration"),
            checked: ds.vibration,
            onClick: ss => {
              (0, Ks.o)({
                vibration: ss
              }), ss && Xf("preview")
            }
          }), (0, ls.jsx)(fG, {
            settingKey: "cursorSpeed",
            label: ss("controller:settingsCursorSpeed"),
            range: jG.G,
            format: jG.Y
          }), (0, ls.jsx)(hB.e, {
            label: ss("controller:settingsCursorMagnetism"),
            checked: ds.cursorMagnetism,
            onClick: ss => {
              (0, Ks.o)({
                cursorMagnetism: ss
              })
            }
          }), (0, ls.jsx)(hB.e, {
            label: ss("controller:settingsMenuBackToCategories"),
            checked: ds.menuBackToCategories,
            onClick: ss => {
              (0, Ks.o)({
                menuBackToCategories: ss
              })
            }
          }), (0, ls.jsx)(OG, {
            layoutSetting: (0, ls.jsxs)(ls.Fragment, {
              children: [qs.d.map((xs => (0, ls.jsx)(hB.e, {
                label: ss(jG.cb[xs]),
                checked: (0, qs.B)(xs, ds),
                onClick: ss => {
                  fs(!(0, qs.I)(xs, ss))
                }
              }, xs))), xs && (0, ls.jsx)("div", {
                className: "PadLayoutRefusedNotice",
                role: "status",
                children: ss("controller:settingsLayoutRefusedToast")
              })]
            })
          }), (0, ls.jsx)(KG, {}), (0, ls.jsx)(dG, {
            text: ss("controller:settingsAlternatives")
          }), (0, ls.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ss("controller:settingsAlternativesHint")
          }), (0, ls.jsx)(xG, {
            label: ss("controller:settingsMenuNavigation"),
            hint: ss("controller:settingsMenuNavigationHint"),
            options: jG.jb,
            value: ds.menuNavigation,
            onChange: ss => {
              (0, Ks.o)({
                menuNavigation: ss
              })
            }
          }), (0, ls.jsx)(xG, {
            label: ss("controller:settingsInventoryNavigation"),
            hint: ss("controller:settingsInventoryNavigationHint"),
            options: jG.$,
            value: ds.inventoryNavigation,
            onChange: ss => {
              (0, Ks.o)({
                inventoryNavigation: ss
              })
            }
          }), (0, ls.jsx)(xG, {
            label: ss("controller:settingsQuickChat"),
            hint: ss("controller:settingsQuickChatHint"),
            options: jG.pb,
            value: ds.quickChat,
            onChange: ss => {
              (0, Ks.o)({
                quickChat: ss
              })
            }
          }), (0, ls.jsx)(xG, {
            label: ss("controller:settingsLeaderboardButton"),
            hint: ss("controller:settingsLeaderboardButtonHint"),
            options: jG.gb,
            value: ds.leaderboardButton,
            onChange: ss => {
              (0, Ks.o)({
                leaderboardButton: ss
              })
            }
          }), (0, ls.jsx)(dG, {
            text: ss("controller:settingsTester")
          }), (0, ls.jsx)(eG, {})]
        })
      }));
    (0, Bs.b)(fs);
    for (const HG of (0, Gs.u)()) HG.connected ? Ys.f.handleConnectionEvent(HG) : Ys.f.handleDisconnectionEvent(HG);
    const SG = () => null !== Ys.f.getActivePad(),
      bG = () => Bd.getState(),
      WG = () => Bd.isSteppingSlots(),
      cG = (ss, ds) => {
        const xs = xf.getFocused();
        xf.isActive() && xs && ss.contains(xs) && xf.setFocus(ds, {
          scroll: !1
        })
      }
  },
  10204: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => rs,
      f: () => Es
    });
    var fs = xs(1747),
      Bs = xs(1742);
    const Gs = {
        "054c": "playstation",
        "057e": "nintendo"
      },
      Ys = "28de",
      Xs = new Set(["1205"]),
      rs = (ss, ds) => {
        const xs = (0, fs.e)(ss);
        if ((null === xs || void 0 === xs ? void 0 : xs.vendor) === Ys) return Xs.has(xs.product) ? "steamdeck" : "xbox";
        if (xs && Gs[xs.vendor]) return Gs[xs.vendor];
        if ((0, Bs.b)(ss)) return "nintendo";
        const rs = `${ss} ${null!==ds&&void 0!==ds?ds:""}`.toLowerCase();
        return /dualsense|dualshock|playstation|sony/.test(rs) ? "playstation" : /nintendo|switch|joy-con|pro controller/.test(rs) ? "nintendo" : /steam deck/.test(rs) ? "steamdeck" : "xbox"
      },
      Es = ss => {
        var ds;
        return (null === (ds = (0, fs.e)(ss)) || void 0 === ds ? void 0 : ds.vendor) === Ys
      }
  },
  10243: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Es,
      f: () => Xs
    });
    var fs = xs(10197);
    const Bs = ["capture", "keyboard", "wheel", "inventory", "cursor", "focus", "gameplay"],
      Gs = new Set(["capture", "gameplay"]),
      Ys = ["Up", "Down", "Left", "Right"],
      Xs = ss => Ys.includes(ss),
      rs = .25;
    const Es = new class {
      constructor() {
        this.consumers = new Map, this.activeName = null, this.er = new Array(fs.W).fill(!1), this.previousHeld = new Array(fs.W).fill(!1), this.consumedButtons = new Array(fs.W).fill(!1), this.suppressedReleases = new Array(fs.W).fill(!1), this.wakeOwned = new Array(fs.W).fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.peek = null, this.lastFrame = (0, fs.w)()
      }
      register(ss) {
        return this.consumers.has(ss.name) && console.warn(`Controller consumer "${ss.name}" registered twice; the newer one replaces it.`), this.consumers.set(ss.name, ss), () => {
          var ds;
          this.consumers.get(ss.name) === ss && (this.activeName === ss.name ? (this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()) : (null === (ds = this.peek) || void 0 === ds ? void 0 : ds.over) === ss.name && (this.peek = null), this.consumers.delete(ss.name))
        }
      }
      getActiveConsumerName() {
        return this.activeName
      }
      isButtonHeld(ss) {
        return this.er[(0, fs.k)(ss)]
      }
      getLastFrame() {
        return this.lastFrame
      }
      clear() {
        this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()
      }
      reset() {
        this.deactivateCurrent(), this.activeName = null, this.er = new Array(fs.W).fill(!1), this.previousHeld = new Array(fs.W).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.lastFrame = (0, fs.w)()
      }
      dispatch(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.lastFrame = ss, this.previousHeld = this.er, this.er = (0, fs.p)(ss.values, this.previousHeld);
        for (let Gs = 0; Gs < fs.W; Gs++) this.suppressedReleases[Gs] = !this.er[Gs] && this.consumedButtons[Gs], this.er[Gs] || (this.consumedButtons[Gs] = !1), this.wakeOwned[Gs] && (this.er[Gs] ? (this.consumedButtons[Gs] = !0, this.wakeOwned[Gs] = !1) : ss.values[Gs] < fs.V && (this.wakeOwned[Gs] = !1));
        Math.hypot(ss.leftStick.x, ss.leftStick.y) < rs && (this.leftStickConsumed = !1), Math.hypot(ss.rightStick.x, ss.rightStick.y) < rs && (this.rightStickConsumed = !1);
        const Bs = this.pickActive();
        if ((null === Bs || void 0 === Bs ? void 0 : Bs.name) !== this.activeName) {
          var Ys, Xs, Es, qs, Ns, Ks;
          const ss = this.activeName,
            ds = {
              left: !this.leftStickConsumed,
              right: !this.rightStickConsumed
            },
            xs = null !== (Ys = null === Bs || void 0 === Bs || null === (Xs = Bs.peek) || void 0 === Xs ? void 0 : Xs.call(Bs)) && void 0 !== Ys ? Ys : null,
            Gs = null === ss && !!xs && !(null === (Es = this.consumers.get(xs.over)) || void 0 === Es || !Es.onPeekFrame),
            rs = xs && (xs.over === ss || Gs) ? xs : null,
            ws = null !== this.peek && this.peek.over === (null === Bs || void 0 === Bs ? void 0 : Bs.name) ? this.peek : null;
          this.deactivateCurrent(null !== rs, null !== ws), this.activeName = null !== (qs = null === Bs || void 0 === Bs ? void 0 : Bs.name) && void 0 !== qs ? qs : null, null === ss || this.handOffPending || this.consumeAllHeld();
          const Ls = null === (Ns = null !== rs && void 0 !== rs ? rs : ws) || void 0 === Ns ? void 0 : Ns.stick;
          "left" === Ls && ds.left ? this.leftStickConsumed = !1 : "right" === Ls && ds.right && (this.rightStickConsumed = !1), this.peek = rs, Bs || null === ss ? Bs && (null === (Ks = this.idleResume) || void 0 === Ks ? void 0 : Ks.name) === Bs.name && (this.idleResume.left && (this.leftStickConsumed = !1), this.idleResume.right && (this.rightStickConsumed = !1)) : this.idleResume = {
            name: ss,
            left: ds.left && this.leftStickConsumed,
            right: ds.right && this.rightStickConsumed
          }, Bs && (this.idleResume = null);
          for (let Bs = 0; Bs < fs.W; Bs++) this.previousHeld[Bs] && !this.er[Bs] && (this.suppressedReleases[Bs] = !0)
        }
        var ws, Ls;
        (this.handOffPending = !1, Bs) && (xs && !Gs.has(Bs.name) && this.consumeWakePress(Bs), Bs.onFrame(this.buildInput(ss, ds, xs)), this.peek && (null === (ws = this.consumers.get(this.peek.over)) || void 0 === ws || null === (Ls = ws.onPeekFrame) || void 0 === Ls || Ls.call(ws, this.buildInput(ss, ds, !1, this.peek.stick))))
      }
      consumeWakePress(ss) {
        for (let Bs = 0; Bs < fs.W; Bs++) {
          var ds, xs;
          const Gs = fs.Z[Bs];
          (null !== (ds = null === (xs = ss.wakePressActs) || void 0 === xs ? void 0 : xs.call(ss, Gs)) && void 0 !== ds ? ds : Ys.includes(Gs)) || (this.er[Bs] ? this.consumedButtons[Bs] = !0 : this.lastFrame.values[Bs] >= fs.U && (this.wakeOwned[Bs] = !0))
        }
      }
      pickActive() {
        for (const ss of Bs) {
          const ds = this.consumers.get(ss);
          if (ds && ds.isActive()) return ds
        }
        return null
      }
      deactivateCurrent() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var xs, fs, Bs, Gs;
        this.activeName && (null === (xs = this.consumers.get(this.activeName)) || void 0 === xs || null === (fs = xs.onDeactivate) || void 0 === fs || fs.call(xs, ss));
        this.peek && !ds && (null === (Bs = this.consumers.get(this.peek.over)) || void 0 === Bs || null === (Gs = Bs.onDeactivate) || void 0 === Gs || Gs.call(Bs, !1));
        this.peek = null
      }
      consumeAllHeld() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.idleResume = null;
        for (let Bs = 0; Bs < fs.W; Bs++) this.er[Bs] && (this.consumedButtons[Bs] = !0);
        const {
          leftStick: ds,
          rightStick: xs
        } = this.lastFrame;
        this.leftStickConsumed = "left" !== ss && (this.leftStickConsumed || Math.hypot(ds.x, ds.y) >= rs), this.rightStickConsumed = "right" !== ss && (this.rightStickConsumed || Math.hypot(xs.x, xs.y) >= rs)
      }
      handOffHeldInput() {
        this.handOffPending = !0
      }
      consumeButton(ss) {
        const ds = (0, fs.k)(ss);
        this.er[ds] && (this.consumedButtons[ds] = !0)
      }
      buildInput(ss, ds, xs, Bs) {
        const Gs = this.er,
          Ys = this.previousHeld,
          Xs = Bs ? new Array(fs.W).fill(!0) : [...this.consumedButtons],
          rs = Bs ? Xs : [...this.suppressedReleases],
          Es = !this.leftStickConsumed && (!Bs || "left" === Bs),
          qs = !this.rightStickConsumed && (!Bs || "right" === Bs);
        return {
          frame: ss,
          dtMs: ds,
          isHeld: ss => {
            const ds = (0, fs.k)(ss);
            return Gs[ds] && !Xs[ds]
          },
          wasPressed: ss => {
            const ds = (0, fs.k)(ss);
            return Gs[ds] && !Ys[ds] && !Xs[ds]
          },
          wasReleased: ss => {
            const ds = (0, fs.k)(ss);
            return !Gs[ds] && Ys[ds] && !rs[ds]
          },
          value: ds => {
            const xs = (0, fs.k)(ds);
            return Xs[xs] ? 0 : ss.values[xs]
          },
          leftStick: Es ? ss.leftStick : {
            x: 0,
            y: 0
          },
          rightStick: qs ? ss.rightStick : {
            x: 0,
            y: 0
          },
          wokeDevice: xs
        }
      }
    }
  },
  10216: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ns.d,
      i: () => Ns.e,
      l: () => cs,
      m: () => Hs,
      o: () => vs,
      q: () => Us
    });
    var fs = xs(66),
      Bs = xs(19),
      Gs = xs(1765),
      Ys = xs(31),
      Xs = xs(10221),
      rs = xs(10197),
      Es = xs(10213),
      qs = xs(10192),
      Ns = xs(2364),
      Ks = xs(10229);
    const ws = {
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
      Ls = "controllerSettings",
      Vs = ["bindings", "promptFamily", "hideButtonHints", "swapSticks", "swapConfirmBack", "leaderboardButton"],
      Fs = ["auto", ...Xs.c],
      is = (ss, ds) => "string" === typeof ds && ss.includes(ds),
      Os = ss => ds => "number" === typeof ds && Number.isFinite(ds) ? (0, Ks.D)(ds, ss) : void 0,
      ps = ss => "boolean" === typeof ss ? ss : void 0,
      us = ss => ds => is(ss, ds) ? ds : void 0,
      gs = {
        lookSensitivityX: Os(Ks.rb),
        lookSensitivityY: Os(Ks.rb),
        aimLookSensitivity: Os(Ks.o),
        invertLookX: ps,
        invertLookY: ps,
        lookCurve: us(rs.R),
        lookDeadzone: Os(Ks.K),
        moveDeadzone: Os(Ks.K),
        swapSticks: ps,
        autoSprint: ps,
        sneakMode: us(["toggle", "hold"]),
        tapHoldTime: us(["short", "medium", "long"]),
        attackMode: us(["hold", "toggle"]),
        promptFamily: us(Fs),
        hideButtonHints: ps,
        vibration: ps,
        cursorSpeed: Os(Ks.G),
        cursorMagnetism: ps,
        buttonRepeat: us(rs.l),
        largePointer: ps,
        menuBackToCategories: ps,
        swapConfirmBack: ps,
        menuNavigation: us(["hybrid", "focus", "cursor"]),
        inventoryNavigation: us(["hybrid", "slot", "cursor"]),
        quickChat: us(["wheel", "off"]),
        leaderboardButton: us(["shop", "leaderboard"]),
        gyroAiming: ps,
        gyroSensitivity: Os(Ks._),
        gyroActivation: us(["always", "aiming", "button"]),
        gyroButton: us(rs.Z),
        emoteButton: us(["tapHold", "wheel"])
      },
      es = [{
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
      Rs = ss => {
        const ds = {};
        if ("object" !== typeof ss || null === ss) return ds;
        for (const [xs, fs] of Object.entries(ss)) Object.prototype.hasOwnProperty.call(Es.i, xs) && is(rs.Z, fs) && (ds[xs] = fs);
        return ds
      },
      Ss = ss => {
        const ds = {};
        for (const xs of Object.keys(ws))("bindings" === xs ? Object.keys(ss.bindings).length > 0 : ss[xs] !== ws[xs]) && (ds[xs] = ss[xs]);
        0 !== Object.keys(ds).length ? Ys.i.setItem(Ls, ds) : Ys.i.removeItem(Ls)
      };
    let bs = (() => {
        const ss = Ys.i.getItem(Ls),
          ds = (ss => {
            const ds = "object" === typeof ss && null !== ss ? ss : {},
              xs = {
                ...ws,
                bindings: Rs(ds.bindings)
              };
            for (const Bs of Object.keys(gs)) {
              const ss = gs[Bs](ds[Bs]);
              void 0 !== ss && (xs[Bs] = ss)
            }
            const fs = Object.keys(ds).filter((ss => !!Object.prototype.hasOwnProperty.call(ws, ss) && ("bindings" === ss ? "object" !== typeof ds.bindings || null === ds.bindings || Object.keys(ds.bindings).length !== Object.keys(xs.bindings).length : xs[ss] !== ds[ss])));
            return fs.length > 0 && console.warn(`Stored controller settings had invalid values, replaced with defaults: ${fs.join(", ")}`), xs
          })(ss);
        return null !== ss && void 0 !== ss && Ss(ds), ds
      })(),
      Ws = {
        ...bs,
        ...(() => {
          if ("undefined" === typeof window) return {};
          const ss = {},
            ds = new URLSearchParams(window.location.search);
          for (const {
              param: xs,
              key: fs
            }
            of es) {
            const Bs = gs[fs](ds.get(xs));
            void 0 !== Bs && (ss[fs] = Bs)
          }
          return ss
        })()
      };
    const cs = () => Ws,
      Hs = () => {
        var ss, ds;
        const xs = cs().promptFamily;
        return "auto" !== xs ? xs : null !== (ss = null === (ds = qs.f.getActivePad()) || void 0 === ds ? void 0 : ds.family) && void 0 !== ss ? ss : "xbox"
      },
      vs = ss => {
        const ds = Ws;
        bs = {
          ...bs,
          ...ss
        }, Ss(bs), Ws = {
          ...Ws,
          ...ss
        }, (ss => {
          Bs.k.EE(Ns.e, Ws), Vs.some((ds => ss[ds] !== Ws[ds])) && Bs.k.EE(Ns.d, Ws)
        })(ds)
      },
      Us = () => {
        const [ss, ds] = (0, fs.useState)(Ws);
        return (0, Gs.e)(Ns.e, ds), ss
      }
  },
  10712: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Bs
    });
    const fs = new Set(["Alt", "AltGraph", "Meta", "OS", "AudioVolumeUp", "AudioVolumeDown", "AudioVolumeMute", "MediaPlayPause", "MediaPlay", "MediaPause", "MediaStop", "MediaTrackNext", "MediaTrackPrevious", "BrowserBack", "BrowserForward", "BrowserHome", "GoBack", "LaunchApplication1", "LaunchApplication2", "LaunchMail", "PrintScreen", "Unidentified"]),
      Bs = ss => fs.has(ss)
  },
  10192: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Vs.b,
      f: () => ps
    });
    var fs = xs(10197),
      Bs = xs(10204);
    const Gs = .1,
      Ys = .3;
    class Xs {
      constructor() {
        this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
      }
      observe(ss, ds) {
        const xs = null === this.lastMs ? 0 : Math.min(Math.max(0, ds - this.lastMs), 100);
        this.lastMs = ds;
        const fs = Math.hypot(ss.x, ss.y);
        if (fs >= Ys) return this.anchor = null, void(this.returning = !0);
        fs >= Gs || (this.returning = !1);
        const Bs = this.anchor;
        if (!Bs || Math.hypot(ss.x - Bs.x, ss.y - Bs.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
          x: ss.x,
          y: ss.y
        }, this.steadyMs = 0, void(this.anchorLearned = !1);
        if (this.steadyMs += xs, this.steadyMs < 1e3) return;
        const Xs = Math.max(fs, Math.hypot(Bs.x, Bs.y));
        Xs < Gs ? this.deadzone = 0 : this.returning && (this.deadzone = Xs + .05, this.anchorLearned = !0)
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
    const rs = (ss, ds) => {
        var xs, fs;
        return null !== (xs = ss && (null === (fs = Object.getOwnPropertyDescriptor(ss, ds)) || void 0 === fs ? void 0 : fs.get)) && void 0 !== xs ? xs : null
      },
      Es = ss => {
        const ds = ss.vendorName;
        return "string" === typeof ds ? ds : void 0
      },
      qs = ((ss, ds) => {
        const xs = rs(ss, "index"),
          fs = rs(ss, "id"),
          Bs = rs(ss, "connected"),
          Gs = rs(ss, "mapping"),
          Ys = rs(ss, "buttons"),
          Xs = rs(ss, "axes"),
          qs = rs(ds, "pressed"),
          Ns = rs(ds, "value");
        return xs && fs && Bs && Gs && Ys && Xs && qs && Ns ? ss => {
          const ds = Ys.call(ss),
            rs = Xs.call(ss),
            Ks = {
              index: Number(xs.call(ss)),
              id: String(fs.call(ss)),
              connected: !0 === Bs.call(ss),
              mapping: String(Gs.call(ss)),
              buttons: [],
              axes: [],
              vendorName: Es(ss)
            };
          for (let xs = 0; xs < ds.length; xs++) Ks.buttons.push({
            pressed: !0 === qs.call(ds[xs]),
            value: Number(Ns.call(ds[xs]))
          });
          for (let xs = 0; xs < rs.length; xs++) Ks.axes.push(Number(rs[xs]));
          return Ks
        } : null
      })("undefined" === typeof Gamepad ? null : Gamepad.prototype, "undefined" === typeof GamepadButton ? null : GamepadButton.prototype),
      Ns = "undefined" === typeof Navigator ? null : Navigator.prototype.getGamepads;
    var Ks = xs(1734),
      ws = xs(1742);
    const Ls = ss => ({
      pressed: ss,
      value: ss ? 1 : 0
    });
    var Vs = xs(2364);
    const Fs = Ys,
      is = ss => {
        const ds = new Array(fs.W).fill(0);
        for (let xs = 0; xs < fs.W && xs < ss.buttons.length; xs++) {
          const Bs = ss.buttons[xs];
          ds[xs] = Bs.pressed && !(0, fs.N)(xs) ? Math.max(Bs.value, fs.z) : Bs.value
        }
        return ds
      },
      Os = (ss, ds) => {
        var xs, fs;
        return {
          x: null !== (xs = ss.axes[ds]) && void 0 !== xs ? xs : 0,
          y: null !== (fs = ss.axes[ds + 1]) && void 0 !== fs ? fs : 0
        }
      };
    const ps = new class {
      constructor(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : qs;
        this.readGamepads = ss, this.requireTrustedPads = ds, this.nativeReader = xs, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, this.loggedReadError = !1, this.frameListeners = new Set, this.connectionListeners = new Set, this.anyPadConnected = !1, this.connectedListeners = new Set, this.handleConnectionEvent = ss => {
          ss.isTrusted && this.trustedIndices.add(ss.gamepad.index), this.wake()
        }, this.handleDisconnectionEvent = ss => {
          this.trustedIndices.delete(ss.gamepad.index)
        }, this.zE = ss => {
          if (this.rafId = 0, !this.running) return;
          const ds = 0 === this.lastTimestampMs ? 16 : Math.min(100, ss - this.lastTimestampMs);
          this.lastTimestampMs = ss;
          try {
            this.poll(ss, ds)
          } finally {
            this.anyPadConnected && (this.rafId = requestAnimationFrame(this.zE))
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
          ds = ss ? this.readPad(ss) : null;
        return ds && ds.id === this.activeInfo.id ? ss : null
      }
      poll(ss, ds) {
        var xs, Bs;
        const Gs = this.readPads();
        let Ys = null,
          rs = !1;
        const Es = [],
          qs = Math.max(Gs.length, this.slots.length);
        for (let ps = 0; ps < qs; ps++) {
          var Ns;
          const ds = ps < Gs.length ? Gs[ps] : null,
            xs = ds ? this.readPad(ds) : null;
          if (!xs || !xs.connected || !this.isUsable(xs)) {
            this.slots[ps] = null;
            continue
          }
          let Bs = this.slots[ps];
          Bs && Bs.id === xs.id || (Bs = {
            id: xs.id,
            er: [],
            leftSettled: !1,
            rightSettled: !1,
            leftRest: new Xs,
            rightRest: new Xs
          }, this.slots[ps] = Bs);
          const qs = Os(xs, 0),
            Ks = Os(xs, 2);
          !Bs.leftSettled && Math.hypot(qs.x, qs.y) < Fs && (Bs.leftSettled = !0), !Bs.rightSettled && Math.hypot(Ks.x, Ks.y) < Fs && (Bs.rightSettled = !0), Bs.leftRest.observe(qs, ss), Bs.rightRest.observe(Ks, ss);
          const ws = is(xs),
            Ls = (0, fs.p)(ws, Bs.er),
            Vs = Bs.er,
            us = Ls.map(((ss, ds) => ss && !Vs[ds]));
          Bs.er = Ls;
          const gs = {
            pad: xs,
            slot: Bs,
            values: ws
          };
          ps === (null === (Ns = this.activeInfo) || void 0 === Ns ? void 0 : Ns.index) && xs.id === this.activeInfo.id ? (Ys = gs, rs = us.includes(!0)) : us.includes(!0) && Es.push({
            polled: gs,
            rose: us
          })
        }
        const Ks = this.slots.some((ss => null !== ss));
        if (Ks !== this.anyPadConnected) {
          this.anyPadConnected = Ks;
          for (const ss of this.connectedListeners) ss()
        }
        const ws = null !== (xs = null === (Bs = Ys) || void 0 === Bs ? void 0 : Bs.slot.er) && void 0 !== xs ? xs : [],
          Ls = rs ? void 0 : Es.find((ss => {
            let {
              rose: ds
            } = ss;
            return ds.some(((ss, ds) => ss && !ws[ds]))
          }));
        if (Ls ? (Ys = Ls.polled, this.setActive(Ls.polled.pad)) : this.activeInfo && !Ys && this.setActive(null), !Ys || !this.activeInfo) return;
        const Vs = ((ss, ds) => {
          let {
            pad: xs,
            slot: Bs,
            values: Gs
          } = ss;
          const Ys = (0, fs.w)(ds);
          return Ys.values = Gs, Bs.leftSettled && (Ys.leftStick = Bs.leftRest.apply(Os(xs, 0))), Bs.rightSettled && (Ys.rightStick = Bs.rightRest.apply(Os(xs, 2))), Ys
        })(Ys, ss);
        for (const fs of this.frameListeners) fs(Vs, ds, this.activeInfo)
      }
      readPad(ss) {
        const ds = this.readSnapshot(ss);
        return ds && (0, ws.f)(ds) ? (ss => {
          const ds = ds => {
              var xs;
              return null !== (xs = ss.buttons[ds]) && void 0 !== xs ? xs : Ls(!1)
            },
            xs = ds => {
              var xs;
              return null !== (xs = ss.axes[ds]) && void 0 !== xs ? xs : 0
            },
            fs = ss.axes.length > 9,
            Bs = fs ? (ss => {
              const ds = 0 !== ss;
              return {
                up: ds && (ss >= -1 && ss < -.7 || ss >= .95 && ss <= 1),
                right: ds && ss >= -.75 && ss < -.1,
                down: ds && ss >= -.2 && ss < .45,
                left: ds && ss >= .4 && ss <= 1
              }
            })(xs(9)) : {
              up: xs(5) < -.5,
              down: xs(5) > .5,
              left: xs(4) < -.5,
              right: xs(4) > .5
            };
          return {
            ...ss,
            mapping: "standard",
            buttons: [ds(1), ds(2), ds(0), ds(3), ds(4), ds(5), ds(6), ds(7), ds(8), ds(9), ds(10), ds(11), Ls(Bs.up), Ls(Bs.down), Ls(Bs.left), Ls(Bs.right), ds(12)],
            axes: [xs(0), xs(1), xs(2), xs(fs ? 5 : 3)]
          }
        })(ds) : ds
      }
      readSnapshot(ss) {
        if (this.nativeReader) try {
          return this.nativeReader(ss)
        } catch {
          if (this.requireTrustedPads) return null
        }
        return this.requireTrustedPads ? null : (ss => {
          const ds = ss;
          return {
            index: ds.index,
            id: ds.id,
            connected: ds.connected,
            mapping: ds.mapping,
            buttons: Array.from(ds.buttons, (ss => ({
              pressed: ss.pressed,
              value: ss.value
            }))),
            axes: Array.from(ds.axes),
            vendorName: Es(ss)
          }
        })(ss)
      }
      isUsable(ss) {
        return !(0, Ks.h)(ss.id) && ("standard" !== ss.mapping ? (this.warnedNonStandardIds.has(ss.id) || (this.warnedNonStandardIds.add(ss.id), console.warn(`Controller "${ss.id}" has no standard button mapping, so it is ignored.`)), !1) : !this.requireTrustedPads || this.trustedIndices.has(ss.index))
      }
      setActive(ss) {
        this.activeInfo = ss ? {
          index: ss.index,
          id: ss.id,
          family: (0, Bs.e)(ss.id, ss.vendorName)
        } : null;
        for (const ds of this.connectionListeners) ds(this.activeInfo)
      }
      readPads() {
        try {
          return this.readGamepads()
        } catch (ss) {
          return this.loggedReadError || (this.loggedReadError = !0, console.warn("Reading gamepads failed; controller input is unavailable.", ss)), []
        }
      }
      wake() {
        this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.zE))
      }
    }((() => Ns ? Ns.call(navigator) : []), !0);
    ps.listenForConnections()
  },
  10797: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Gs,
      i: () => Ys,
      l: () => Xs,
      o: () => Bs
    });
    var fs = xs(10800);
    const Bs = ss => {
        const ds = [];
        ss.holdingGun && ds.push({
          kind: "reload"
        }), ss.touchscreenActionButton && ds.push({
          kind: "touchButton",
          label: ss.touchscreenActionButton
        });
        for (const Gs of null !== (xs = null === (Bs = ss.customButtons) || void 0 === Bs ? void 0 : Bs.filter(fs.h)) && void 0 !== xs ? xs : []) {
          var xs, Bs;
          ds.push({
            kind: "customButton",
            id: Gs.id,
            icon: Gs.icon,
            description: Gs.description
          })
        }
        return ds
      },
      Gs = ss => ss.length >= 2,
      Ys = ss => "specialAction" !== ss.kind,
      Xs = (ss, ds) => {
        if (null === ss || null === ds) return ss === ds;
        if (ss.kind !== ds.kind) return !1;
        switch (ss.kind) {
          case "reload":
            return !0;
          case "specialAction":
            return ss.action === ds.action;
          case "customButton":
            return ss.id === ds.id && ss.icon === ds.icon;
          case "touchButton":
            return ss.label === ds.label
        }
      }
  },
  10722: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => fs
    });
    const fs = {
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
  10795: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => qs,
      e: () => ws,
      i: () => Ns,
      j: () => Ls
    });
    var fs = xs(66),
      Bs = xs(19),
      Gs = xs(1765),
      Ys = xs(10797),
      Xs = xs(10805);
    let rs = null;
    const Es = () => rs,
      qs = ss => {
        (0, Ys.l)(rs, ss) || (rs = ss, Bs.k.EE(Xs.h, rs))
      },
      Ns = () => {
        const [ss, ds] = (0, fs.useState)(Es);
        return (0, Gs.e)(Xs.h, ds), ss
      };
    let Ks = !1;
    const ws = ss => {
        ss !== Ks && (Ks = ss, Bs.k.EE(Xs.j, ss))
      },
      Ls = () => {
        const [ss, ds] = (0, fs.useState)(Ks);
        return (0, Gs.e)(Xs.j, ds), ss
      }
  },
  10815: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Ys,
      h: () => Xs
    });
    var fs = xs(19),
      Bs = xs(10805);
    let Gs = !1;
    const Ys = () => Gs,
      Xs = ss => {
        ss !== Gs && (Gs = ss, fs.k.EE(Bs.l, Gs))
      }
  },
  10807: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Xs,
      g: () => rs
    });
    var fs = xs(19),
      Bs = xs(10805);
    let Gs = null,
      Ys = 0;
    const Xs = () => Gs,
      rs = ss => {
        null === ss && null === Gs || (Gs = null === ss ? null : {
          id: ++Ys,
          holdMs: ss
        }, fs.k.EE(Bs.n, Gs))
      }
  },
  10805: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Gs,
      h: () => fs,
      j: () => Bs,
      l: () => Xs,
      n: () => rs,
      q: () => Es,
      t: () => Ys
    });
    const fs = "controllerActionHintChanged",
      Bs = "controllerActionWheelHintChanged",
      Gs = "controllerOpenChat",
      Ys = "controllerSneakToggledChanged",
      Xs = "controllerAttackLatchedChanged",
      rs = "controllerDropStackHoldChanged",
      Es = "controllerPickBlockHintChanged"
  },
  10823: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ys,
      h: () => Xs
    });
    var fs = xs(19),
      Bs = xs(10805);
    let Gs = !1;
    const Ys = () => Gs,
      Xs = ss => {
        ss !== Gs && (Gs = ss, fs.k.EE(Bs.q, Gs))
      }
  },
  10880: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ys,
      e: () => Xs
    });
    var fs = xs(19),
      Bs = xs(10805);
    let Gs = !1;
    const Ys = () => Gs,
      Xs = ss => {
        ss !== Gs && (Gs = ss, fs.k.EE(Bs.t, Gs))
      }
  },
  10775: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => fs
    });
    class fs {
      constructor() {
        this.downAtMs = null
      }
      update(ss, ds, xs, fs) {
        if (ss) return this.downAtMs = xs, null;
        if (null === this.downAtMs) return null;
        const Bs = xs - this.downAtMs >= fs;
        return ds ? Bs ? (this.downAtMs = null, "hold") : null : (this.downAtMs = null, Bs ? "hold" : "tap")
      }
      release() {
        this.downAtMs = null
      }
    }
  },
  10256: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Ns,
      f: () => Ks,
      j: () => Xs,
      l: () => ps,
      m: () => Os
    });
    var fs = xs(31),
      Bs = xs(10221),
      Gs = xs(10197);
    const Ys = (() => {
        try {
          return xs(10264)
        } catch {
          return null
        }
      })(),
      Xs = [...Gs.Z, "LeftStick", "RightStick"],
      rs = new Map,
      Es = {
        xbox: "xbox",
        playstation: "playstation",
        nintendo: "nintendo",
        steamdeck: "steamdeck",
        generic: "xbox"
      },
      qs = (new Set(Object.values(Es)), {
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
      Ns = (ss, ds) => {
        var xs, fs;
        return null !== (xs = null === (fs = qs[Es[ss]]) || void 0 === fs ? void 0 : fs[ds]) && void 0 !== xs ? xs : 1
      },
      Ks = (ss, ds) => {
        const xs = `./${Es[ss]}/${ds}.svg`;
        let fs = rs.get(xs);
        return void 0 === fs && (fs = Ys ? Ys(xs) : "", rs.set(xs, fs)), fs
      },
      ws = new Set,
      Ls = [],
      Vs = ss => {
        if (!ws.has(ss)) {
          ws.add(ss);
          for (const ds of Xs) {
            const xs = Ks(ss, ds);
            if (xs) {
              const ss = new Image;
              ss.crossOrigin = "anonymous", ss.src = xs, Ls.push(ss)
            }
          }
        }
      },
      Fs = "controllerGlyphFamily";
    let is = null;
    const Os = ss => {
        ss !== is && (is = ss, fs.i.setItem(Fs, ss), Vs(ss))
      },
      ps = () => {
        const ss = fs.i.getItem(Fs);
        (0, Bs.g)(ss) && ss !== is && (is = ss, Vs(ss))
      }
  },
  10906: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => as,
      d: () => ls
    });
    var fs = xs(66),
      Bs = xs(19),
      Gs = xs(1765),
      Ys = xs(10209),
      Xs = xs(10192),
      rs = xs(10243),
      Es = xs(10216);
    const qs = {
        x: 0,
        y: 0,
        z: 0
      },
      Ns = Math.PI / 180,
      Ks = ss => Math.hypot(ss.x, ss.y, ss.z),
      ws = (ss, ds) => ({
        x: ss.x * ds,
        y: ss.y * ds,
        z: ss.z * ds
      }),
      Ls = (ss, ds) => ({
        x: ss.x + ds.x,
        y: ss.y + ds.y,
        z: ss.z + ds.z
      }),
      Vs = (ss, ds) => ({
        x: ss.x - ds.x,
        y: ss.y - ds.y,
        z: ss.z - ds.z
      }),
      Fs = ss => {
        const ds = Ks(ss);
        return 0 === ds ? qs : ws(ss, 1 / ds)
      },
      is = ss => ({
        min: {
          ...ss
        },
        max: {
          ...ss
        }
      }),
      Os = (ss, ds) => ({
        min: {
          x: Math.min(ss.min.x, ds.x),
          y: Math.min(ss.min.y, ds.y),
          z: Math.min(ss.min.z, ds.z)
        },
        max: {
          x: Math.max(ss.max.x, ds.x),
          y: Math.max(ss.max.y, ds.y),
          z: Math.max(ss.max.z, ds.z)
        }
      }),
      ps = (ss, ds) => ss.max.x - ss.min.x <= ds && ss.max.y - ss.min.y <= ds && ss.max.z - ss.min.z <= ds;
    class us {
      constructor() {
        this.bias = qs, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = qs, this.windowSec = 0
      }
      update(ss) {
        const ds = this.gyroRange ? Os(this.gyroRange, ss.gyro) : is(ss.gyro),
          xs = ss.accel ? this.accelRange ? Os(this.accelRange, ss.accel) : is(ss.accel) : null;
        if (!ps(ds, 1) || xs && !ps(xs, .01)) return void this.restartWindow(ss);
        if (this.gyroRange = ds, this.accelRange = xs, this.sum = Ls(this.sum, ws(ss.gyro, ss.dtSec)), this.windowSec += ss.dtSec, this.windowSec < 1) return;
        const fs = ws(this.sum, 1 / this.windowSec);
        if (Ks(fs) > 5) return;
        const Bs = Vs(fs, this.bias);
        let Gs = 0;
        !this.calibrated || this.windowSec >= 3 ? Gs = 1 : Ks(Bs) <= 1 && (Gs = Math.min(1, ss.dtSec / 1)), this.bias = Ls(this.bias, ws(Bs, Gs)), this.calibrated = this.calibrated || Gs > 0
      }
      correct(ss) {
        return Vs(ss, this.bias)
      }
      getBias() {
        return this.bias
      }
      isCalibrated() {
        return this.calibrated
      }
      reset() {
        this.bias = qs, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = qs, this.windowSec = 0
      }
      restartWindow(ss) {
        this.gyroRange = is(ss.gyro), this.accelRange = ss.accel ? is(ss.accel) : null, this.sum = qs, this.windowSec = 0
      }
    }
    class gs {
      constructor() {
        this.down = null
      }
      update(ss, ds, xs) {
        const fs = Fs(ws(ds, -1));
        if (!this.down) return this.down = fs, fs;
        const Bs = ws(ss, Ns * xs),
          Gs = this.down,
          Ys = {
            x: Gs.x - (Bs.y * Gs.z - Bs.z * Gs.y),
            y: Gs.y - (Bs.z * Gs.x - Bs.x * Gs.z),
            z: Gs.z - (Bs.x * Gs.y - Bs.y * Gs.x)
          },
          Xs = 0 === Ks(fs) ? 0 : Math.min(1, xs / .25);
        var rs, Es;
        return this.down = Fs((Es = Xs, Ls(rs = Ys, ws(Vs(fs, rs), Es)))), this.down
      }
      reset() {
        this.down = null
      }
    }
    class es {
      constructor() {
        this.entries = [], this.windowSec = 0
      }
      apply(ss, ds, xs) {
        const fs = Math.hypot(ss, ds),
          Bs = Math.max(0, Math.min(1, (fs - 2) / 2)),
          Gs = {
            yaw: ss * (1 - Bs),
            pitch: ds * (1 - Bs),
            dtSec: xs
          };
        for (this.entries.push(Gs), this.windowSec += xs; this.entries.length > 1 && this.windowSec - this.entries[0].dtSec >= .125;) this.windowSec -= this.entries[0].dtSec, this.entries.shift();
        let Ys = 0,
          Xs = 0;
        for (const Es of this.entries) Ys += Es.yaw * Es.dtSec, Xs += Es.pitch * Es.dtSec;
        const rs = this.windowSec > 0 ? {
          yaw: Ys / this.windowSec,
          pitch: Xs / this.windowSec
        } : {
          yaw: Gs.yaw,
          pitch: Gs.pitch
        };
        return {
          yaw: ss * Bs + rs.yaw,
          pitch: ds * Bs + rs.pitch
        }
      }
      reset() {
        this.entries = [], this.windowSec = 0
      }
    }
    class Rs {
      constructor() {
        this.calibrator = new us, this.gravity = new gs, this.smoother = new es
      }
      process(ss, ds, xs) {
        const fs = Math.max(0, Math.min(.05, ds));
        this.calibrator.update({
          ...ss,
          dtSec: fs
        });
        const Bs = this.calibrator.correct(ss.gyro);
        let Gs = Bs.y;
        "player" === xs && ss.accel && (Gs = ((ss, ds) => {
          const xs = ss.y * ds.y + ss.z * ds.z;
          return -Math.sign(xs) * Math.min(1.41 * Math.abs(xs), Math.hypot(ss.y, ss.z))
        })(Bs, this.gravity.update(Bs, ss.accel, fs)));
        const Ys = this.smoother.apply(Gs, Bs.x, fs),
          Xs = ((ss, ds) => {
            const xs = Math.hypot(ss, ds);
            if (xs >= 1) return {
              yaw: ss,
              pitch: ds
            };
            const fs = xs / 1;
            return {
              yaw: ss * fs,
              pitch: ds * fs
            }
          })(Ys.yaw, Ys.pitch);
        return {
          yawDeg: Xs.yaw * fs,
          pitchDeg: Xs.pitch * fs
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
    const Ss = (ss, ds) => {
      var xs, fs, Bs;
      const Gs = ds * Ns,
        Ys = null !== (xs = ss.beta) && void 0 !== xs ? xs : 0,
        Xs = null !== (fs = ss.gamma) && void 0 !== fs ? fs : 0;
      return {
        x: Ys * Math.cos(Gs) - Xs * Math.sin(Gs),
        y: Ys * Math.sin(Gs) + Xs * Math.cos(Gs),
        z: null !== (Bs = ss.alpha) && void 0 !== Bs ? Bs : 0
      }
    };
    var bs = xs(10909);
    class Ws {
      constructor(ss, ds, xs) {
        this.hid = ss, this.sink = ds, this.onControllersChanged = xs, this.controllers = new Map, this.running = !1, this.openedCount = 0, this.opening = new Set, this.disconnectedWhileOpening = new Set, this.switchPacketCounter = 0, this.onConnect = ss => {
          this.openController(ss.device).catch((ss => {
            console.warn("Could not open motion controller", ss)
          }))
        }, this.onDisconnect = ss => {
          this.opening.has(ss.device) && this.disconnectedWhileOpening.add(ss.device);
          const ds = this.controllers.get(ss.device);
          ds && (this.forget(ds), this.onControllersChanged())
        }
      }
      async start() {
        if (this.running) return;
        this.running = !0, this.hid.addEventListener("connect", this.onConnect), this.hid.addEventListener("disconnect", this.onDisconnect);
        const ss = await this.hid.getDevices();
        for (const ds of ss) await this.openController(ds).catch((ss => {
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
          filters: bs.l
        });
        let ds = 0;
        for (const xs of ss) await this.openController(xs).catch((ss => {
          console.warn("Could not open motion controller", ss), ds++
        }));
        return ds
      }
      async hasGrantedController() {
        return (await this.hid.getDevices()).some((ss => null !== (0, bs.e)(ss.vendorId, ss.productId)))
      }
      getConnectedKinds() {
        return [...this.controllers.values()].map((ss => ss.kind))
      }
      forget(ss) {
        ss.device.removeEventListener("inputreport", ss.onReport), this.controllers.get(ss.device) === ss && this.controllers.delete(ss.device)
      }
      async openController(ss) {
        const ds = (0, bs.e)(ss.vendorId, ss.productId);
        if (!ds || !this.running || this.controllers.has(ss) || this.opening.has(ss)) return;
        this.opening.add(ss);
        let xs = !1;
        try {
          ss.opened || await ss.open()
        } finally {
          this.opening.delete(ss), xs = this.disconnectedWhileOpening.delete(ss)
        }
        if (xs) return void ss.close().catch((ss => {
          console.debug("Could not close an unplugged motion controller", ss)
        }));
        if (!this.running) return;
        const fs = {
          device: ss,
          kind: ds,
          lastClock: null,
          lastEventMs: null,
          lastReadingMs: -1 / 0,
          openedOrder: this.openedCount++,
          onReport: ss => {
            this.onReport(fs, ss)
          }
        };
        this.controllers.set(ss, fs), ss.addEventListener("inputreport", fs.onReport), this.onControllersChanged();
        try {
          await this.enableMotion(fs)
        } catch (Bs) {
          console.warn(`Could not turn on motion for ${ds}`, Bs), this.controllers.get(ss) === fs && (this.forget(fs), this.onControllersChanged())
        }
      }
      async enableMotion(ss) {
        let {
          device: ds,
          kind: xs
        } = ss;
        if ((0, bs.h)(xs))
          for (const fs of bs.w[xs]) await ds.receiveFeatureReport(fs).catch((ss => {
            console.debug(`Motion controller feature report ${fs} unavailable`, ss)
          }));
        else
          for (let fs = 0; fs < 2; fs++)
            for (const {
                subcommand: ss,
                args: xs
              }
              of bs.A) await ds.sendReport(bs.B, (0, bs.c)(this.switchPacketCounter++, ss, xs)), await new Promise((ss => {
              setTimeout(ss, 60)
            }))
      }
      onReport(ss, ds) {
        const xs = (0, bs.p)(ss.kind, ds.reportId, ds.data, ss.device.productId);
        if (!xs) return;
        const fs = null === ss.lastEventMs ? 0 : (ds.timeStamp - ss.lastEventMs) / 1e3;
        ss.lastEventMs = ds.timeStamp;
        let Bs = xs.dtSec;
        if (null !== Bs && fs > 0 && (Bs = Math.max(.001, Math.min(.017, fs / xs.readings.length))), null === Bs && null !== xs.sensorClock && (0, bs.h)(ss.kind)) {
          const ds = (0, bs.s)(ss.kind, ss.lastClock, xs.sensorClock);
          ss.lastClock = xs.sensorClock, Bs = 0 === ds ? null : ds
        }
        if (ss.lastReadingMs = ds.timeStamp, this.isPreferred(ss, ds.timeStamp))
          for (const Ys of xs.readings) {
            var Gs;
            this.sink(Ys, null !== (Gs = Bs) && void 0 !== Gs ? Gs : fs, `hid${ss.openedOrder}`)
          }
      }
      isPreferred(ss, ds) {
        const xs = ss => 1e6 * bs.n[ss.kind] + ss.openedOrder;
        for (const fs of this.controllers.values())
          if (fs !== ss && ds - fs.lastReadingMs < 500 && xs(fs) < xs(ss)) return !1;
        return !0
      }
    }
    var cs = xs(117);
    const Hs = () => DeviceMotionEvent,
      vs = () => "undefined" !== typeof window && "undefined" !== typeof DeviceMotionEvent && window.isSecureContext && (0, cs.isMobile)(),
      Us = () => {
        var ss;
        const ds = null === (ss = window.screen.orientation) || void 0 === ss ? void 0 : ss.angle;
        return "number" === typeof ds ? ds : "number" === typeof window.orientation ? window.orientation : 0
      };
    class Ts {
      constructor(ss, ds) {
        this.sink = ss, this.onStateChanged = ds, this.state = "off", this.lastEventMs = null, this.noSensorTimer = null, this.wanted = !1, this.permissionRequest = null, this.granted = !1, this.onGesture = () => {
          this.requestPermission().catch((ss => {
            console.warn("Could not enable the motion sensor", ss)
          }))
        }, this.onMotion = ss => {
          const ds = ss.rotationRate;
          if (!ds || null === ds.alpha && null === ds.beta && null === ds.gamma) return;
          const xs = null === this.lastEventMs ? 0 : (ss.timeStamp - this.lastEventMs) / 1e3;
          this.lastEventMs = ss.timeStamp, this.clearNoSensorTimer(), this.setState("on"), this.sink({
            gyro: Ss(ds, Us()),
            accel: null
          }, xs, "phone")
        }
      }
      getState() {
        return this.state
      }
      start() {
        if (this.wanted = !0, "off" === this.state) return "function" !== typeof Hs().requestPermission || this.granted ? void this.listen() : (this.setState("needsPermission"), void this.armGestureRequest())
      }
      requestPermission() {
        return this.permissionRequest || (this.permissionRequest = this.askPermission().finally((() => {
          this.permissionRequest = null
        }))), this.permissionRequest
      }
      async askPermission() {
        const ss = Hs().requestPermission;
        if (!this.wanted) return;
        if ("function" !== typeof ss) return void this.listen();
        let ds;
        this.disarmGestureRequest();
        try {
          ds = await ss.call(DeviceMotionEvent)
        } catch (xs) {
          throw this.wanted && "needsPermission" === this.state && this.armGestureRequest(), xs
        }
        this.wanted && ("granted" === ds ? (this.granted = !0, this.listen()) : this.setState("denied"))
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
    const ys = "controllerGyroStatusChanged",
      Zs = {
        bD: 0,
        zD: 0
      },
      Cs = ss => {
        var ds, xs;
        return "undefined" === typeof document || (null === (ds = null === (xs = document.featurePolicy) || void 0 === xs ? void 0 : xs.allowsFeature(ss)) || void 0 === ds || ds)
      };
    class As {
      constructor() {
        this.processor = new Rs, this.hid = void 0, this.hidBlocked = void 0, this.phone = void 0, this.phoneBlocked = void 0, this.source = null, this.pendingYawDeg = 0, this.pendingPitchDeg = 0, this.lastDrainMs = -1 / 0, this.lastHidReadingMs = -1 / 0, this.running = !1, this.phoneRunning = !1, this.syncWithSettings = ss => {
          const ds = ss.gyroAiming && Xs.f.hasConnectedPad();
          var xs, fs;
          ds !== this.phoneRunning && (this.phoneRunning = ds, ds ? null === (xs = this.phone) || void 0 === xs || xs.start() : null === (fs = this.phone) || void 0 === fs || fs.stop());
          if (ss.gyroAiming !== this.running) {
            var Bs, Gs;
            if (this.running = ss.gyroAiming, this.running) null === (Bs = this.hid) || void 0 === Bs || Bs.start().catch((ss => {
              console.warn("Could not open motion controllers", ss)
            }));
            else null === (Gs = this.hid) || void 0 === Gs || Gs.stop(), this.processor.reset(), this.source = null, this.discardPending();
            this.publishStatus()
          }
        }, this.publishStatus = () => {
          Bs.k.EE(ys, this.getStatus())
        };
        const ss = (() => {
            var ss;
            return "undefined" !== typeof navigator && window.isSecureContext && null !== (ss = navigator.hid) && void 0 !== ss ? ss : null
          })(),
          ds = Cs("hid");
        this.hidBlocked = null !== ss && !ds, this.hid = ss && ds ? new Ws(ss, ((ss, ds, xs) => {
          this.lastHidReadingMs = performance.now(), this.feed(ss, ds, "player", xs)
        }), this.publishStatus) : null;
        const xs = Cs("accelerometer") && Cs("gyroscope");
        this.phoneBlocked = vs() && !xs, this.phone = vs() && xs ? new Ts(((ss, ds, xs) => {
          performance.now() - this.lastHidReadingMs >= 500 && this.feed(ss, ds, "local", xs)
        }), this.publishStatus) : null, Bs.k.subscribe(Es.i, this.syncWithSettings), Xs.f.onConnectedPadsChanged((() => {
          this.syncWithSettings((0, Es.l)()), this.publishStatus()
        })), this.syncWithSettings((0, Es.l)())
      }
      isSupported() {
        return null !== this.hid || null !== this.phone
      }
      getStatus() {
        var ss, ds, xs, fs;
        return {
          hidSupported: null !== this.hid,
          hidBlocked: this.hidBlocked,
          phoneSupported: null !== this.phone,
          phoneBlocked: this.phoneBlocked,
          controllers: null !== (ss = null === (ds = this.hid) || void 0 === ds ? void 0 : ds.getConnectedKinds()) && void 0 !== ss ? ss : [],
          phoneMotion: null !== (xs = null === (fs = this.phone) || void 0 === fs ? void 0 : fs.getState()) && void 0 !== xs ? xs : "off",
          padConnected: Xs.f.hasConnectedPad()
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
        const ds = {
          yawDeg: this.pendingYawDeg,
          pitchDeg: this.pendingPitchDeg
        };
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0;
        const xs = (0, Es.l)();
        return xs.gyroAiming && (ss => {
          let {
            activation: ds,
            isHeld: xs,
            useButton: fs,
            gyroButton: Bs
          } = ss;
          return "always" === ds || xs("aiming" === ds ? fs : Bs)
        })({
          activation: xs.gyroActivation,
          isHeld: ss => rs.d.isButtonHeld(ss),
          useButton: (0, Ys.h)("use"),
          gyroButton: xs.gyroButton
        }) ? ((ss, ds) => ({
          bD: -ss.yawDeg * ds * Ns,
          zD: -ss.pitchDeg * ds * Ns
        }))(ds, xs.gyroSensitivity) : Zs
      }
      discardPending() {
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0
      }
      injectMotion(ss, ds) {
        this.feed(ss, ds, "local", "injected")
      }
      getCalibration() {
        return this.processor.getCalibration()
      }
      feed(ss, ds, xs, fs) {
        this.source !== fs && (this.processor.reset(), this.source = fs);
        const Bs = this.processor.process(ss, ds, xs);
        this.pendingYawDeg += Bs.yawDeg, this.pendingPitchDeg += Bs.pitchDeg
      }
    }
    let zs = null;
    const as = () => (zs || (zs = new As), zs),
      ls = () => {
        const [ss, ds] = (0, fs.useState)((() => as().getStatus()));
        return (0, Gs.e)(ys, ds), (0, fs.useEffect)((() => {
          ds(as().getStatus())
        }), []), ss
      }
  },
  10909: (ss, ds, xs) => {
    xs.d(ds, {
      A: () => es,
      B: () => ps,
      c: () => gs,
      e: () => rs,
      h: () => fs,
      l: () => Xs,
      m: () => Es,
      n: () => qs,
      p: () => Os,
      s: () => Fs,
      w: () => Rs
    });
    const fs = ss => "dualShock4" === ss || "dualSense" === ss,
      Bs = 1356,
      Gs = 1406,
      Ys = [{
        vendorId: Bs,
        productId: 1476,
        kind: "dualShock4"
      }, {
        vendorId: Bs,
        productId: 2508,
        kind: "dualShock4"
      }, {
        vendorId: Bs,
        productId: 2976,
        kind: "dualShock4"
      }, {
        vendorId: Bs,
        productId: 3302,
        kind: "dualSense"
      }, {
        vendorId: Bs,
        productId: 3570,
        kind: "dualSense"
      }, {
        vendorId: Gs,
        productId: 8201,
        kind: "switchPro"
      }, {
        vendorId: Gs,
        productId: 8198,
        kind: "joyConLeft"
      }, {
        vendorId: Gs,
        productId: 8199,
        kind: "joyConRight"
      }],
      Xs = Ys.map((ss => {
        let {
          vendorId: ds,
          productId: xs
        } = ss;
        return {
          vendorId: ds,
          productId: xs
        }
      })),
      rs = (ss, ds) => {
        var xs, fs;
        return null !== (xs = null === (fs = Ys.find((xs => xs.vendorId === ss && xs.productId === ds))) || void 0 === fs ? void 0 : fs.kind) && void 0 !== xs ? xs : null
      },
      Es = {
        dualShock4: "DualShock 4",
        dualSense: "DualSense",
        switchPro: "Switch Pro Controller",
        joyConLeft: "Joy-Con (L)",
        joyConRight: "Joy-Con (R)"
      },
      qs = {
        dualSense: 0,
        dualShock4: 0,
        switchPro: 0,
        joyConRight: 1,
        joyConLeft: 2
      },
      Ns = 2e3 / 32767,
      Ks = 1 / 8192,
      ws = 936 / 13371,
      Ls = (ss, ds, xs) => ({
        x: ss.getInt16(ds, !0) * xs,
        y: ss.getInt16(ds + 2, !0) * xs,
        z: ss.getInt16(ds + 4, !0) * xs
      }),
      Vs = ss => 0 === ss.x && 0 === ss.y && 0 === ss.z,
      Fs = (ss, ds, xs) => null === ds ? null : "dualShock4" === ss ? 16 * (xs - ds & 65535) / 3 / 1e6 : (xs - ds >>> 0) / 3 / 1e6,
      is = (ss, ds) => "joyConRight" === ds ? {
        x: ss.y,
        y: -ss.z,
        z: -ss.x
      } : {
        x: -ss.y,
        y: ss.z,
        z: -ss.x
      },
      Os = (ss, ds, xs, Bs) => fs(ss) ? ((ss, ds, xs, fs) => {
        const Bs = ((ss, ds, xs) => "dualShock4" === ss ? 1 === ds && xs >= 63 ? 0 : 17 === ds && xs >= 65 ? 2 : null : 1 === ds && xs >= 62 ? 0 : 49 === ds && xs >= 63 ? 1 : null)(ss, ds, xs.byteLength);
        if (null === Bs) return null;
        if (2976 === fs && 1 === ds && 0 !== (4 & xs.getUint8(30))) return null;
        const Gs = Bs + ("dualShock4" === ss ? 12 : 15),
          Ys = Ls(xs, Gs, Ns),
          Xs = Ls(xs, Gs + 6, Ks);
        return Vs(Ys) && Vs(Xs) ? null : {
          readings: [{
            gyro: Ys,
            accel: Xs
          }],
          dtSec: null,
          sensorClock: "dualShock4" === ss ? xs.getUint16(Bs + 9, !0) : xs.getUint32(Bs + 27, !0)
        }
      })(ss, ds, xs, Bs) : ((ss, ds, xs) => {
        if (48 !== ds && 49 !== ds || xs.byteLength < 48) return null;
        const fs = [];
        for (let Bs = 0; Bs < 3; Bs++) {
          const ds = Ls(xs, 12 + 12 * Bs, 244e-6),
            Gs = Ls(xs, 18 + 12 * Bs, ws);
          if (Vs(Gs) && Vs(ds)) return null;
          fs.push({
            gyro: is(Gs, ss),
            accel: is(ds, ss)
          })
        }
        return {
          readings: fs,
          dtSec: .005,
          sensorClock: null
        }
      })(ss, ds, xs),
      ps = 1,
      us = [0, 1, 64, 64, 0, 1, 64, 64],
      gs = (ss, ds, xs) => new Uint8Array([15 & ss, ...us, ds, ...xs]),
      es = [{
        subcommand: 64,
        args: [1]
      }, {
        subcommand: 3,
        args: [48]
      }],
      Rs = {
        dualShock4: [2, 5],
        dualSense: [5]
      }
  },
  10250: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => As,
      f: () => Qs,
      j: () => es,
      m: () => ws.j,
      n: () => ls,
      q: () => as,
      s: () => Rs,
      u: () => os,
      y: () => ws.n,
      z: () => ws.s,
      C: () => ks,
      E: () => ws.u,
      F: () => Ts
    });
    var fs = xs(66),
      Bs = xs(16),
      Gs = xs(19),
      Ys = xs(1765),
      Xs = xs(1530),
      rs = xs(10216),
      Es = xs(10254),
      qs = xs(10204),
      Ns = xs(10192),
      Ks = xs(10256),
      ws = xs(1704),
      Ls = xs(10197),
      Vs = xs(10712),
      Fs = xs(5707),
      is = xs(788);
    class Os {
      constructor(ss) {
        this.deps = ss, this.pads = new Map
      }
      observe(ss, ds, xs) {
        if (!this.deps.touchOnly) return;
        const fs = this.pads.get(ds.id);
        "proven" !== fs && xs ? (this.pads.set(ds.id, "proven"), void 0 !== fs && this.deps.onReleased(ds, ss, ss.timestampMs - fs)) : void 0 === fs && (this.pads.set(ds.id, ss.timestampMs), this.deps.onHeld(ds, ss)), this.deps.setMayHide("proven" === this.pads.get(ds.id))
      }
    }
    const ps = ss => ss.values.flatMap(((ss, ds) => ss >= Ls.U ? [String(ds)] : [])).join(",") || "none",
      us = (ss, ds, fs, Bs, Gs) => {
        const Ys = (0, ws.f)(),
          Xs = document.visibilityState,
          rs = document.hasFocus(),
          Es = "er" === ss ? "touch HUD pad held" : "touch HUD pad released";
        Promise.all([Promise.resolve().then((() => xs(4644))), Promise.resolve().then((() => xs(1538))), Promise.resolve().then((() => xs(803)))]).then((xs => {
          let [{
            logControllerHudHoldToGtag: qs
          }, {
            logClientLineFromEveryPage: Ns
          }, {
            siteUsed: Ks
          }] = xs;
          qs(ss, ds.family, null === Gs ? void 0 : Math.round(Gs / 1e3)), Ns(Es, gs(ds, fs, Bs, Gs, Ys, Xs, rs, Ks))
        }), (() => {}))
      },
      gs = (ss, ds, xs, fs, Bs, Gs, Ys, Xs) => {
        var rs;
        const Es = {
          pad_id: ss.id.slice(0, 120),
          pad_family: ss.family,
          pad_mapping: null !== (rs = null === xs || void 0 === xs ? void 0 : xs.mapping) && void 0 !== rs ? rs : "unread",
          pad_axes: xs ? String(xs.axes.length) : "unread",
          pad_buttons: xs ? String(xs.buttons.length) : "unread",
          pressed: ps(ds),
          ms_since_touch: null === Bs ? "none" : String(Math.round(ds.timestampMs - Bs)),
          visibility: Gs,
          focused: String(Ys),
          site: Xs
        };
        return null !== fs && (Es.held_ms = String(Math.round(fs))), Es
      };
    const es = ss => !ss.repeat && !(0, Vs.c)(ss.key),
      Rs = "PadHidesCursor";
    let Ss = !1;
    const bs = ss => {
        ss !== Ss && (Ss = ss, document.documentElement.classList.toggle(Rs, ss))
      },
      Ws = new class {
        constructor() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
        observe(ss) {
          let ds = !1,
            xs = !1;
          ss.values.forEach(((ss, fs) => {
            const Bs = ss >= (this.buttonsDown[fs] ? Ls.V : Ls.U);
            Bs && !this.buttonsDown[fs] && (ds = !0, xs = !0), this.buttonsDown[fs] = Bs
          }));
          return [ss.leftStick, ss.rightStick].forEach(((ss, fs) => {
            const Bs = this.stickAnchors[fs];
            Math.hypot(ss.x, ss.y) < (Bs ? Ls.V : .3) ? this.stickAnchors[fs] = null : (!Bs || Math.hypot(ss.x - Bs.x, ss.y - Bs.y) >= .3) && (this.stickAnchors[fs] = {
              x: ss.x,
              y: ss.y
            }, ds = !0, xs ||= !Bs)
          })), ds && (this.lastActivityMs = ss.timestampMs), this.onlyMovedOn = ds && !xs, ds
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
      cs = (Hs = () => Ns.f.getActiveGamepad(), new Os({
        touchOnly: "touchOnly" === (0, is.d)(),
        setMayHide: ws.p,
        onHeld: (ss, ds) => {
          us("er", ss, ds, Hs(), null)
        },
        onReleased: (ss, ds, xs) => {
          us("released", ss, ds, Hs(), xs)
        }
      }));
    var Hs;
    let vs = null,
      Us = !1;
    const Ts = () => Us;
    let ys = null,
      Zs = !1,
      Cs = null;
    const As = () => Cs;
    let zs = !1;
    const as = (ss, ds) => {
        if (!Ws.observe(ss)) return !1;
        if (cs.observe(ss, ds, Ws.isStickOffRest()), zs && Ws.wasOnlyMoveOn() && !(0, ws.j)()) return !1;
        zs = !1, Us = !1;
        const xs = !(0, ws.j)();
        return xs && (vs = ss, Cs = !Ss && Zs && ys ? {
          ...ys
        } : null), Zs = !1, (0, ws.n)("gamepad"), bs(!0), (0, Ks.m)((0, rs.m)()), xs
      },
      ls = ss => !(0, ws.j)() || ss === vs,
      os = () => {
        Ws.reset()
      },
      ms = () => {
        const ss = Bs.c.get("activeInputDevice"),
          ds = "gamepad" === ss ? Ns.f.getActivePad() : null;
        return {
          device: ss,
          inGame: (0, Xs.u)(),
          padMovesMouse: null !== ds && (0, qs.f)(ds.id)
        }
      },
      Is = ss => {
        document.pointerLockElement ? ys = null : (ys ??= {
          x: 0,
          y: 0
        }, ys.x = ss.clientX, ys.y = ss.clientY)
      },
      Qs = () => {
        const ss = new Fs.c,
          ds = ds => {
            ss.reset(), zs = !1, (0, ws.n)(ds)
          },
          xs = ss => {
            if (ss.isTrusted) {
              if (ss instanceof KeyboardEvent) {
                if ((0, ws.m)(ss), !es(ss)) return;
                Us = !0
              }
              if (ss instanceof PointerEvent && "touch" === ss.pointerType) return ys = null, void ds("touch");
              ss instanceof PointerEvent && (Is(ss), Zs = !0), ("pointerdown" !== ss.type || (ss => {
                let {
                  device: ds,
                  inGame: xs,
                  padMovesMouse: fs
                } = ss;
                return !("gamepad" === ds && fs && xs)
              })(ms())) && ds("keyboardMouse")
            }
          },
          fs = ss => {
            ss.isTrusted && (ys = null, ds("touch"))
          },
          Ys = ss => {
            ss.isTrusted && "touch" !== ss.pointerType && !ss.relatedTarget && (ys = null)
          },
          Xs = xs => {
            if (!xs.isTrusted || "touch" === xs.pointerType) return;
            Is(xs);
            const fs = xs.movementX || 0,
              Gs = xs.movementY || 0;
            if (0 === fs && 0 === Gs) return;
            if (Zs = !0, bs(!1), "keyboardMouse" === Bs.c.get("activeInputDevice")) return;
            const Ys = Ws.isHolding(xs.timeStamp),
              Xs = ms(),
              rs = (ss => {
                let {
                  device: ds,
                  inGame: xs,
                  padMovesMouse: fs,
                  padHolding: Bs
                } = ss;
                return ("gamepad" !== ds || !fs) && "keyboardMouse" !== ds && (xs || !Bs)
              })({
                ...Xs,
                inGame: Xs.inGame && (0, Es.c)(),
                padHolding: Ys
              });
            rs && ss.add(fs, Gs, xs.timeStamp) && (ds("keyboardMouse"), zs = Ws.isStickOffRest())
          },
          rs = ss => {
            bs("gamepad" === ss)
          },
          qs = {
            capture: !0,
            passive: !0
          };
        window.addEventListener("keydown", xs, qs), window.addEventListener("pointerdown", xs, qs), window.addEventListener("wheel", xs, qs), window.addEventListener("touchstart", fs, qs), window.addEventListener("pointermove", Xs, qs), window.addEventListener("pointerout", Ys, qs);
        const Ns = Gs.k.subscribe("appManagerUpdated|activeInputDevice", rs);
        return rs(Bs.c.get("activeInputDevice")), () => {
          window.removeEventListener("keydown", xs, qs), window.removeEventListener("pointerdown", xs, qs), window.removeEventListener("wheel", xs, qs), window.removeEventListener("touchstart", fs, qs), window.removeEventListener("pointermove", Xs, qs), window.removeEventListener("pointerout", Ys, qs), ys = null, Gs.k.unsubscribe(Ns), bs(!1)
        }
      },
      ks = () => {
        const [ss, ds] = (0, fs.useState)(rs.m);
        return (0, Ys.e)(rs.e, (() => {
          ds((0, rs.m)())
        })), (0, Ys.e)(Ns.e, (() => {
          ds((0, rs.m)())
        })), ss
      }
  },
  10221: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => fs,
      g: () => Bs
    });
    const fs = ["xbox", "playstation", "nintendo", "steamdeck", "generic"],
      Bs = ss => fs.includes(ss)
  },
  10750: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Ys,
      f: () => Gs,
      g: () => rs,
      h: () => Xs
    });
    var fs = xs(1765),
      Bs = xs(1725);
    const Gs = "controllerInventoryCursorChanged",
      Ys = {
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
      Xs = () => {
        var ss, ds;
        return (0, fs.f)(Gs, null !== (ss = null === (ds = (0, Bs.f)()) || void 0 === ds ? void 0 : ds.getInventoryCursorState()) && void 0 !== ss ? ss : Ys)
      },
      rs = () => {
        var ss, ds;
        return null !== (ss = null === (ds = (0, Bs.f)()) || void 0 === ds ? void 0 : ds.isPadSteppingSlots()) && void 0 !== ss && ss
      }
  },
  10746: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ks,
      h: () => Xs,
      i: () => rs,
      m: () => Ys,
      n: () => Gs,
      o: () => qs,
      p: () => Ns
    });
    let fs = null;
    const Bs = new Set,
      Gs = ss => (fs = ss, () => {
        if (fs === ss) {
          fs = null;
          for (const ss of Bs) ss()
        }
      }),
      Ys = ss => (Bs.add(ss), () => {
        Bs.delete(ss)
      }),
      Xs = () => fs,
      rs = () => null !== fs;
    let Es = null;
    const qs = ss => {
        Es = ss
      },
      Ns = () => {
        const ss = Es;
        return Es = null, ss
      },
      Ks = (ss, ds) => {
        var xs, fs;
        return null !== (xs = null !== (fs = ss.find((ss => ss.element === ds))) && void 0 !== fs ? fs : ss.find((ss => ss.element.contains(ds)))) && void 0 !== xs ? xs : null
      }
  },
  10759: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Gs,
      f: () => Ys
    });
    var fs = xs(66);
    const Bs = new WeakMap,
      Gs = ss => {
        var ds, xs;
        return null !== (ds = null === (xs = Bs.get(ss)) || void 0 === xs ? void 0 : xs.current) && void 0 !== ds ? ds : null
      },
      Ys = (ss, ds) => {
        const xs = (0, fs.useRef)(ds);
        xs.current = ds;
        const Gs = (0, fs.useRef)(null);
        (0, fs.useEffect)((() => {
          const ds = ss.current,
            fs = Gs.current;
          ds !== fs && (fs && Bs.get(fs) === xs && Bs.delete(fs), Gs.current = ds, ds && Bs.set(ds, xs))
        })), (0, fs.useEffect)((() => () => {
          const ss = Gs.current;
          ss && Bs.get(ss) === xs && Bs.delete(ss), Gs.current = null
        }), [])
      }
  },
  10876: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Xs,
      e: () => Es,
      i: () => Ns,
      m: () => qs,
      o: () => rs,
      p: () => ws
    });
    var fs = xs(19),
      Bs = xs(2364),
      Gs = xs(1725),
      Ys = xs(1704);
    const Xs = ss => {
        var ds, xs;
        return (0, Ys.j)() && null !== (ds = null === (xs = (0, Gs.f)()) || void 0 === xs ? void 0 : xs.getGlyphForNoaAction(ss)) && void 0 !== ds ? ds : null
      },
      rs = "controllerGlyph:",
      Es = ss => {
        var ds, xs;
        return null !== (ds = null === (xs = (0, Gs.f)()) || void 0 === xs ? void 0 : xs.getPadGlyphIconName(ss)) && void 0 !== ds ? ds : `${rs}xbox/${ss}`
      },
      qs = ss => ss.startsWith(rs),
      Ns = ss => {
        var ds, xs;
        return qs(ss) && null !== (ds = null === (xs = (0, Gs.f)()) || void 0 === xs ? void 0 : xs.getPadGlyphIconUrl(ss)) && void 0 !== ds ? ds : null
      },
      Ks = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", Ys.d, Bs.d, Bs.b],
      ws = ss => {
        const ds = Ks.map((ds => fs.k.subscribe(ds, ss)));
        return () => {
          for (const ss of ds) fs.k.unsubscribe(ss)
        }
      }
  },
  10254: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Es,
      c: () => qs,
      f: () => rs,
      i: () => Xs
    });
    var fs = xs(16),
      Bs = xs(1956),
      Gs = xs(2106);
    const Ys = new Map,
      Xs = (ss, ds) => (Ys.has(ss) && console.warn(`Gameplay blocker "${ss}" registered twice; the newer one replaces it.`), Ys.set(ss, ds), () => {
        Ys.get(ss) === ds && Ys.delete(ss)
      }),
      rs = () => (0, Gs.c)(document.activeElement),
      Es = function() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const [ds, xs] of Ys)
          if (!ss.includes(ds) && xs()) return ds;
        return null
      },
      qs = function() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return "inGame" === fs.c.get("gameState") && (!(0, Bs.s)() && (!rs() && null === Es(ss)))
      }
  },
  10197: (ss, ds, xs) => {
    xs.d(ds, {
      $: () => cs,
      A: () => ps,
      B: () => vs,
      F: () => us,
      J: () => is,
      N: () => Fs,
      R: () => Es,
      U: () => Ks,
      V: () => ws,
      W: () => Bs,
      Z: () => fs,
      _: () => es,
      ab: () => Us,
      c: () => Ts,
      cb: () => gs,
      f: () => Hs,
      g: () => qs,
      i: () => rs,
      k: () => Xs,
      l: () => Ss,
      p: () => Os,
      s: () => Rs,
      w: () => Gs,
      z: () => Ns
    });
    const fs = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "View", "Menu", "LS", "RS", "Up", "Down", "Left", "Right", "Home"],
      Bs = fs.length,
      Gs = function() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return {
          values: new Array(Bs).fill(0),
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
      Ys = Object.fromEntries(fs.map(((ss, ds) => [ss, ds]))),
      Xs = ss => Ys[ss],
      rs = function(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .95;
        const fs = Math.hypot(ss.x, ss.y);
        if (fs <= ds) return {
          x: 0,
          y: 0
        };
        const Bs = Math.min(1, (fs - ds) / Math.max(1e-4, xs - ds));
        return {
          x: ss.x / fs * Bs,
          y: ss.y / fs * Bs
        }
      },
      Es = ["exponential", "linear", "boost"],
      qs = (ss, ds) => {
        const xs = Math.hypot(ss.x, ss.y);
        if (0 === xs) return {
          x: 0,
          y: 0
        };
        const fs = ((ss, ds) => {
          const xs = Math.max(0, Math.min(1, ss));
          return "linear" === ds ? xs : xs * xs
        })(xs, ds);
        return {
          x: ss.x / xs * fs,
          y: ss.y / xs * fs
        }
      },
      Ns = .5,
      Ks = .3,
      ws = .2,
      Ls = Xs("LT"),
      Vs = Xs("RT"),
      Fs = ss => ss === Ls || ss === Vs,
      is = (ss, ds) => {
        const xs = Xs(ds);
        return Fs(xs) ? ss[xs] > .35 : ss[xs] >= Ns
      },
      Os = (ss, ds) => ss.map(((ss, xs) => Fs(xs) ? ds[xs] ? ss > .35 : ss >= .55 : ss >= Ns)),
      ps = ["Up", "Down", "Left", "Right"],
      us = ss => ps.includes(ss),
      gs = function(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .5;
        return Math.hypot(ss.x, ss.y) < ds ? null : Math.abs(ss.x) > Math.abs(ss.y) ? ss.x > 0 ? "Right" : "Left" : ss.y > 0 ? "Down" : "Up"
      },
      es = {
        initialDelayMs: 350,
        intervalMs: 120
      },
      Rs = {
        initialDelayMs: 350,
        intervalMs: 150
      },
      Ss = ["default", "slow", "off"],
      bs = 800,
      Ws = 250,
      cs = (ss, ds) => "off" === ds ? null : "slow" === ds ? {
        initialDelayMs: Math.max(ss.initialDelayMs, bs),
        intervalMs: Math.max(ss.intervalMs, Ws)
      } : ss;
    class Hs {
      constructor(ss) {
        this.readTiming = ss, this.er = !1, this.timing = null, this.nextFireMs = 0
      }
      update(ss, ds) {
        return ss ? this.er ? !!(this.timing && ds >= this.nextFireMs) && (this.nextFireMs = ds + this.timing.intervalMs, !0) : (this.er = !0, this.timing = this.readTiming(), this.nextFireMs = ds + (null !== (xs = null === (fs = this.timing) || void 0 === fs ? void 0 : fs.initialDelayMs) && void 0 !== xs ? xs : 0), !0) : (this.er = !1, !1);
        var xs, fs
      }
      reset() {
        this.er = !1
      }
    }
    const vs = {
        initialDelayMs: 350,
        intervalMs: 80
      },
      Us = {
        initialDelayMs: 400,
        intervalMs: 90
      };
    class Ts {
      constructor(ss) {
        this.timer = ss, this.direction = null
      }
      update(ss, ds) {
        return ss !== this.direction && (this.timer.reset(), this.direction = ss), this.timer.update(null !== ss, ds) ? ss : null
      }
      reset() {
        this.timer.reset(), this.direction = null
      }
    }
  },
  10766: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Bs,
      g: () => Gs
    });
    let fs = -1 / 0;
    const Bs = () => {
        fs = performance.now()
      },
      Gs = ss => performance.now() - fs < ss
  },
  10716: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Ys,
      g: () => Gs
    });
    var fs = xs(10216),
      Bs = xs(10197);
    const Gs = ss => (0, Bs.$)(ss, (0, fs.l)().buttonRepeat),
      Ys = ss => new Bs.f((() => Gs(ss)))
  },
  10237: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => rs,
      f: () => Gs,
      j: () => Xs
    });
    var fs = xs(19),
      Bs = xs(10216);
    const Gs = (ss, ds) => "OpenShop" === ss ? "shop" === ds : "OpenLobbyLeaderboard" !== ss || "leaderboard" === ds;
    let Ys = !1;
    const Xs = ss => {
        ss !== Ys && (Ys = ss, fs.k.EE(Bs.e, (0, Bs.l)()))
      },
      rs = () => ((ss, ds) => "shop" === ss && ds ? "shop" : "leaderboard")((0, Bs.l)().leaderboardButton, Ys)
  },
  10229: (ss, ds, xs) => {
    xs.d(ds, {
      $: () => is,
      Ab: () => Ss,
      D: () => qs,
      G: () => rs,
      K: () => Xs,
      O: () => gs,
      S: () => Ks,
      U: () => ws,
      Y: () => Ns,
      Z: () => us,
      _: () => Es,
      cb: () => Ws,
      d: () => Zs,
      gb: () => ps,
      h: () => As,
      hb: () => Vs,
      jb: () => Fs,
      k: () => cs,
      nb: () => Ls,
      o: () => Ys,
      pb: () => Os,
      qb: () => Us,
      rb: () => Gs,
      s: () => bs,
      ub: () => es,
      w: () => Rs,
      xb: () => Cs,
      y: () => Ts,
      z: () => ys
    });
    var fs = xs(10213),
      Bs = xs(10197);
    const Gs = {
        min: 25,
        max: 500,
        step: 5
      },
      Ys = {
        min: 25,
        max: 100,
        step: 5
      },
      Xs = {
        min: 0,
        max: .4,
        step: .01
      },
      rs = {
        min: 25,
        max: 300,
        step: 5
      },
      Es = {
        min: .5,
        max: 6,
        step: .1
      },
      qs = (ss, ds) => {
        if (!Number.isFinite(ss)) return ds.min;
        const xs = ds.min + Math.round((ss - ds.min) / ds.step) * ds.step,
          fs = Math.min(ds.max, Math.max(ds.min, xs));
        return Math.round(1e3 * fs) / 1e3
      },
      Ns = ss => `${Math.round(ss)}%`,
      Ks = ss => Ns(100 * ss),
      ws = ss => `${ss.toFixed(1)}\xd7`,
      Ls = [{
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
      Vs = [{
        value: "exponential",
        labelKey: "controller:settingsCurveExponential"
      }, {
        value: "linear",
        labelKey: "controller:settingsCurveLinear"
      }, {
        value: "boost",
        labelKey: "controller:settingsCurveBoost"
      }],
      Fs = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "focus",
        labelKey: "controller:settingsMenuNavFocus"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      is = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "slot",
        labelKey: "controller:settingsInventoryNavSlot"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      Os = [{
        value: "wheel",
        labelKey: "controller:settingsQuickChatWheel"
      }, {
        value: "off",
        labelKey: "controller:settingsQuickChatOff"
      }],
      ps = [{
        value: "shop",
        labelKey: "controller:settingsLeaderboardButtonShop"
      }, {
        value: "leaderboard",
        labelKey: "controller:settingsLeaderboardButtonLeaderboard"
      }],
      us = [{
        value: "always",
        labelKey: "controller:settingsGyroAlways"
      }, {
        value: "aiming",
        labelKey: "controller:settingsGyroWhileAiming"
      }, {
        value: "button",
        labelKey: "controller:settingsGyroWhileButton"
      }],
      gs = [{
        value: "tapHold",
        labelKey: "controller:settingsEmoteButtonTapHold"
      }, {
        value: "wheel",
        labelKey: "controller:settingsEmoteButtonWheel"
      }],
      es = [{
        value: "toggle",
        labelKey: "controller:settingsSneakToggle"
      }, {
        value: "hold",
        labelKey: "controller:settingsSneakHold"
      }],
      Rs = [{
        value: "default",
        labelKey: "controller:settingsButtonRepeatDefault"
      }, {
        value: "slow",
        labelKey: "controller:settingsButtonRepeatSlow"
      }, {
        value: "off",
        labelKey: "controller:settingsButtonRepeatOff"
      }],
      Ss = [{
        value: "short",
        labelKey: "controller:settingsTapHoldShort"
      }, {
        value: "medium",
        labelKey: "controller:settingsTapHoldMedium"
      }, {
        value: "long",
        labelKey: "controller:settingsTapHoldLong"
      }],
      bs = [{
        value: "hold",
        labelKey: "controller:settingsAttackHold"
      }, {
        value: "toggle",
        labelKey: "controller:settingsAttackToggle"
      }],
      Ws = {
        southpaw: "controller:settingsLayoutSouthpaw",
        triggersSwapped: "controller:settingsLayoutTriggersSwapped"
      },
      cs = {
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
      Hs = {
        gameplay: "controller:settingsGroupGameplay",
        menu: "controller:settingsGroupMenus",
        inventory: "controller:settingsGroupInventory",
        keyboard: "controller:settingsGroupKeyboard"
      },
      vs = [{
        kind: "fixed",
        stick: "move",
        labelKey: "controller:settingsActionMove"
      }, {
        kind: "fixed",
        stick: "look",
        labelKey: "controller:settingsActionLook"
      }],
      Us = fs.g.map((ss => {
        let {
          group: ds,
          actions: xs
        } = ss;
        const fs = xs.map((ss => ({
          kind: "action",
          action: ss
        })));
        return {
          titleKey: Hs[ds],
          rows: "gameplay" === ds ? [...vs, ...fs] : fs
        }
      })),
      Ts = Bs.Z.filter((ss => "Home" !== ss)),
      ys = 1e4;
    class Zs {
      constructor(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
        this.cancelButton = ss, this.openButton = ds, this.accepts = xs, this.startMs = null, this.ignoredUntilMs = new Map, this.cancelDownAtMs = null
      }
      update(ss, ds) {
        var xs;
        this.updateIgnored(ss, ds);
        const fs = ds - (null !== (xs = this.startMs) && void 0 !== xs ? xs : ds) >= 250;
        for (const Bs of Ts)
          if (Bs !== this.cancelButton && fs && !this.ignoredUntilMs.has(Bs) && ss.wasPressed(Bs) && this.accepts(Bs)) return {
            kind: "bind",
            button: Bs
          };
        if (this.ignoredUntilMs.has(this.cancelButton)) return null;
        if (ss.wasPressed(this.cancelButton)) {
          if (!this.accepts(this.cancelButton)) return {
            kind: "cancel"
          };
          this.cancelDownAtMs = ds
        }
        return null === this.cancelDownAtMs ? null : ss.isHeld(this.cancelButton) && ds - this.cancelDownAtMs >= 700 ? (this.cancelDownAtMs = null, {
          kind: "bind",
          button: this.cancelButton
        }) : ss.wasReleased(this.cancelButton) ? (this.cancelDownAtMs = null, {
          kind: "cancel"
        }) : null
      }
      getBindHoldProgress(ss) {
        return null === this.cancelDownAtMs ? 0 : Math.min(1, (ss - this.cancelDownAtMs) / 700)
      }
      updateIgnored(ss, ds) {
        if (null === this.startMs) {
          this.startMs = ds;
          for (const ds of Ts) ss.isDown(ds) && this.ignoredUntilMs.set(ds, 1 / 0);
          this.openButton && !this.ignoredUntilMs.has(this.openButton) && this.ignoredUntilMs.set(this.openButton, ds + 250)
        }
        for (const [xs, fs] of this.ignoredUntilMs) {
          const Bs = ss.isDown(xs);
          fs === 1 / 0 ? Bs || xs !== this.openButton ? Bs || this.ignoredUntilMs.delete(xs) : this.ignoredUntilMs.set(xs, ds + 250) : ds >= fs ? this.ignoredUntilMs.delete(xs) : Bs && this.ignoredUntilMs.set(xs, 1 / 0)
        }
      }
    }
    const Cs = 6e3;
    class As {
      constructor() {
        this.downAtMs = null, this.pressesAtMs = []
      }
      update(ss, ds) {
        let {
          pressed: xs,
          er: fs
        } = ss;
        if (xs) {
          const ss = this.pressesAtMs.at(-1);
          if (this.pressesAtMs = void 0 !== ss && ds - ss < 1500 ? [...this.pressesAtMs, ds] : [ds], this.pressesAtMs.length >= 3) return 1
        }
        return fs ? (this.downAtMs ??= ds, Math.min(1, (ds - this.downAtMs) / 1500)) : (this.downAtMs = null, 0)
      }
    }
  },
  10785: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Gs,
      i: () => Bs
    });
    let fs = null;
    const Bs = function(ss) {
        const ds = {
          cycle: ss,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return fs = ds, () => {
          fs === ds && (fs = null)
        }
      },
      Gs = () => {
        var ss;
        return null !== (ss = fs) && void 0 !== ss && ss.canCycle() ? fs.cycle : null
      }
  },
  6824: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Gs,
      f: () => Ys
    });
    var fs = xs(66);
    const Bs = new WeakMap,
      Gs = ss => {
        var ds;
        const xs = ss.closest("[data-pad-slider]");
        return xs && null !== (ds = Bs.get(xs)) && void 0 !== ds ? ds : null
      },
      Ys = (ss, ds) => {
        const xs = (0, fs.useRef)(ds);
        xs.current = ds, (0, fs.useEffect)((() => {
          if (ss.current) return ((ss, ds) => (Bs.set(ss, ds), () => {
            Bs.get(ss) === ds && Bs.delete(ss)
          }))(ss.current, {
            adjust: ss => {
              xs.current.adjust(ss)
            },
            setFraction: ss => {
              xs.current.setFraction(ss)
            },
            endDrag: () => {
              xs.current.endDrag()
            }
          })
        }), [ss])
      }
  },
  10872: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Bs,
      g: () => Ys,
      k: () => Gs,
      m: () => fs,
      q: () => Xs,
      t: () => Es,
      v: () => qs
    });
    const fs = "controllerActionWheelOpen",
      Bs = "controllerActionWheelAim",
      Gs = "controllerActionWheelCommit",
      Ys = "controllerActionWheelClose",
      Xs = "controllerActionWheelPick";
    let rs = !1;
    const Es = () => rs,
      qs = ss => {
        rs = ss
      }
  },
  10865: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Gs,
      c: () => Bs
    });
    let fs = 0;
    const Bs = () => {
        fs++
      },
      Gs = () => fs
  },
  10782: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => rs,
      e: () => Bs,
      g: () => Ys,
      k: () => Gs,
      l: () => fs,
      m: () => Es
    });
    const fs = "controllerQuickChatWheelOpen",
      Bs = "controllerQuickChatWheelAim",
      Gs = "controllerQuickChatWheelCommit",
      Ys = "controllerQuickChatWheelClose";
    let Xs = !1;
    const rs = () => Xs,
      Es = ss => {
        Xs = ss
      }
  },
  10793: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Gs,
      e: () => Bs
    });
    var fs = xs(19);
    const Bs = "localBlockBroken";

    function Gs() {
      return {
        onPlayerChangeBlock(ss, ds, xs, Gs, Ys, Xs) {
          "Air" === Xs && fs.k.EE(Bs)
        }
      }
    }
  },
  10790: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Bs
    });
    var fs = xs(1484);

    function Bs(ss, ds) {
      var xs, Bs;
      try {
        const xs = (0, fs.e)();
        if ("function" === typeof xs) {
          const fs = new xs(ss, ds);
          if (fs.type === ss) return fs
        }
      } catch {}
      const Gs = document.createEvent("Event");
      return Gs.initEvent(ss, null !== (xs = null === ds || void 0 === ds ? void 0 : ds.bubbles) && void 0 !== xs && xs, null !== (Bs = null === ds || void 0 === ds ? void 0 : ds.cancelable) && void 0 !== Bs && Bs), Gs
    }
  },
  10831: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ys
    });
    var fs = xs(10837),
      Bs = xs(744),
      Gs = xs(803);

    function Ys(ss) {
      var ds, xs;
      if ((0, Bs.P)(ss)) return !0;
      const Ys = null !== (ds = null === (xs = Gs.siteUsedData[Gs.siteUsed]) || void 0 === xs ? void 0 : xs.adConfig.showRewardedAds) && void 0 !== ds && ds;
      for (const Bs in ss) {
        const ds = ss[Bs];
        if (null !== ds && void 0 !== ds && ds.items)
          for (const ss in ds.items)
            if ((0, fs.j)(ds.items[ss], Ys)) return !1
      }
      return !0
    }
  },
  10874: () => {},
  10269: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/A.926fb88933484dfbde14.svg"
  },
  10278: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/B.9f5ec099f78f84e44427.svg"
  },
  10287: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  10295: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  10303: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/LB.3a20b15927b55d5d8b60.svg"
  },
  10310: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  10314: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/LT.9fdc5e69011b9d41f50a.svg"
  },
  10316: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  10318: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10324: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Menu.c903a662eb685211e52e.svg"
  },
  10333: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/RB.bba470ddb76ceec5d168.svg"
  },
  10337: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  10344: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/RT.e5a9fbcc3c79550111ca.svg"
  },
  10350: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  10355: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10359: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  10364: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/View.0c9378b5d720a636d50d.svg"
  },
  10373: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/X.c9377519af94e6dce1d7.svg"
  },
  10378: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Y.62d8c17731dd2e172426.svg"
  },
  10383: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/A.958a6de9474f8d0c9caf.svg"
  },
  10389: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/B.d05958bfa88a1162b47a.svg"
  },
  10398: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Down.db68fb3980768eb54671.svg"
  },
  10405: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  10411: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/LB.37a3c5128c958ec2a0c2.svg"
  },
  10419: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/LS.15b0cc5bf3f2fe7bbd8b.svg"
  },
  10427: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/LT.5412ae5222c69f8c833f.svg"
  },
  10436: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Left.4457b2895ce94a5df32e.svg"
  },
  10442: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10446: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Menu.1e8427f8133c9d456c53.svg"
  },
  10453: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/RB.c96c4aa2590209e930c7.svg"
  },
  10459: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/RS.8d70d147cf1ab136e845.svg"
  },
  10465: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/RT.1e4691bb5a7c049693df.svg"
  },
  10474: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Right.a1e101413040c540b879.svg"
  },
  10476: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10483: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Up.7544a65ad4f611a55775.svg"
  },
  10492: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/View.003cae39de89cae0b9d8.svg"
  },
  10499: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/X.d88b6e62dd8fb4bda32a.svg"
  },
  10504: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Y.428d3e70775877892f82.svg"
  },
  10509: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  10513: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  10517: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  10519: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Home.ea8b009cfa9562aa644e.svg"
  },
  10523: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/LB.f283d355d22fc107d6d6.svg"
  },
  10531: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  10539: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/LT.13e66c122e7ee04bb876.svg"
  },
  10541: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  10546: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10555: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Menu.90fc4e918900eb5062a0.svg"
  },
  10560: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/RB.918a7f16dc054d96b6f3.svg"
  },
  10567: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  10572: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/RT.a0523211130959598bed.svg"
  },
  10575: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  10579: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10586: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  10592: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/View.0bc952e292c28c3baac2.svg"
  },
  10596: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  10603: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  },
  10606: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  10613: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  10618: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  10622: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Home.8898f76b20962fe52ab7.svg"
  },
  10628: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/LB.689ba3703ae248f2e4cc.svg"
  },
  10631: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  10636: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/LT.9c2d10d335ab5c590525.svg"
  },
  10640: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  10648: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10652: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Menu.9e485791ea97009871ca.svg"
  },
  10659: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/RB.7ee5ce48dd551f993f80.svg"
  },
  10668: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  10672: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/RT.903ecadc55a9e9e00f07.svg"
  },
  10679: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  10685: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10687: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  10694: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/View.3c5eeb34f0413bde4a65.svg"
  },
  10697: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  10706: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);