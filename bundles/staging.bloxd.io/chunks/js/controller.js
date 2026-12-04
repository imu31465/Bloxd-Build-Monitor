export const id = 37;
export const ids = [37];
export const modules = {
  10126: (ss, Ms, qs) => {
    var Ps = {
      "./nintendo/A.svg": 10129,
      "./nintendo/B.svg": 10134,
      "./nintendo/Down.svg": 10143,
      "./nintendo/Home.svg": 10149,
      "./nintendo/LB.svg": 10152,
      "./nintendo/LS.svg": 10157,
      "./nintendo/LT.svg": 10164,
      "./nintendo/Left.svg": 10170,
      "./nintendo/LeftStick.svg": 10176,
      "./nintendo/Menu.svg": 10182,
      "./nintendo/RB.svg": 10189,
      "./nintendo/RS.svg": 10193,
      "./nintendo/RT.svg": 10196,
      "./nintendo/Right.svg": 10202,
      "./nintendo/RightStick.svg": 10209,
      "./nintendo/Up.svg": 10216,
      "./nintendo/View.svg": 10218,
      "./nintendo/X.svg": 10225,
      "./nintendo/Y.svg": 10234,
      "./playstation/A.svg": 10239,
      "./playstation/B.svg": 10248,
      "./playstation/Down.svg": 10253,
      "./playstation/Home.svg": 10259,
      "./playstation/LB.svg": 10264,
      "./playstation/LS.svg": 10273,
      "./playstation/LT.svg": 10275,
      "./playstation/Left.svg": 10277,
      "./playstation/LeftStick.svg": 10284,
      "./playstation/Menu.svg": 10292,
      "./playstation/RB.svg": 10300,
      "./playstation/RS.svg": 10304,
      "./playstation/RT.svg": 10308,
      "./playstation/Right.svg": 10317,
      "./playstation/RightStick.svg": 10319,
      "./playstation/Up.svg": 10328,
      "./playstation/View.svg": 10332,
      "./playstation/X.svg": 10339,
      "./playstation/Y.svg": 10348,
      "./steamdeck/A.svg": 10356,
      "./steamdeck/B.svg": 10363,
      "./steamdeck/Down.svg": 10368,
      "./steamdeck/Home.svg": 10376,
      "./steamdeck/LB.svg": 10379,
      "./steamdeck/LS.svg": 10387,
      "./steamdeck/LT.svg": 10389,
      "./steamdeck/Left.svg": 10397,
      "./steamdeck/LeftStick.svg": 10402,
      "./steamdeck/Menu.svg": 10410,
      "./steamdeck/RB.svg": 10417,
      "./steamdeck/RS.svg": 10419,
      "./steamdeck/RT.svg": 10426,
      "./steamdeck/Right.svg": 10431,
      "./steamdeck/RightStick.svg": 10440,
      "./steamdeck/Up.svg": 10446,
      "./steamdeck/View.svg": 10449,
      "./steamdeck/X.svg": 10457,
      "./steamdeck/Y.svg": 10463,
      "./xbox/A.svg": 10472,
      "./xbox/B.svg": 10477,
      "./xbox/Down.svg": 10482,
      "./xbox/Home.svg": 10485,
      "./xbox/LB.svg": 10491,
      "./xbox/LS.svg": 10500,
      "./xbox/LT.svg": 10507,
      "./xbox/Left.svg": 10513,
      "./xbox/LeftStick.svg": 10518,
      "./xbox/Menu.svg": 10526,
      "./xbox/RB.svg": 10533,
      "./xbox/RS.svg": 10537,
      "./xbox/RT.svg": 10546,
      "./xbox/Right.svg": 10551,
      "./xbox/RightStick.svg": 10557,
      "./xbox/Up.svg": 10565,
      "./xbox/View.svg": 10574,
      "./xbox/X.svg": 10580,
      "./xbox/Y.svg": 10587
    };

    function as(ss) {
      var Ms = Ys(ss);
      return qs(Ms)
    }

    function Ys(ss) {
      if (!qs.o(Ps, ss)) {
        var Ms = new Error("Cannot find module '" + ss + "'");
        throw Ms.code = "MODULE_NOT_FOUND", Ms
      }
      return Ps[ss]
    }
    as.keys = function() {
      return Object.keys(Ps)
    }, as.resolve = Ys, ss.exports = as, as.id = 10126
  },
  10747: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Is,
      f: () => ps,
      j: () => Hs
    });
    var Ps = qs(60),
      as = qs(5881),
      Ys = qs(1368),
      bs = qs(1777),
      gs = qs(28),
      vs = qs(5243),
      Fs = qs(3485),
      zs = qs(789),
      Xs = qs(4016),
      ds = qs(2375),
      os = qs(2431),
      Bs = qs(1467),
      Os = qs(25),
      is = qs(1985),
      Ds = qs(1345),
      ts = qs.n(Ds),
      Gs = qs(10749),
      Zs = qs(10752),
      Us = qs(10761),
      Qs = qs(10655),
      Ws = qs(10768),
      Es = qs(4354),
      cs = (qs(10773), qs(1552));
    let Ss = null;

    function ps() {
      return null !== Ss
    }

    function Hs() {
      return "pad" === Ss
    }

    function Ks() {
      return "inGame" === Os.d.get("gameState") && !(0, is.p)()
    }

    function ns(ss) {
      return (0, Zs.u)(ss, zs.m, Zs.g, Zs.k, Zs.m)
    }
    const Is = (0, Ps.memo)((function() {
      const {
        t: ss
      } = (0, Bs.H)(), {
        userContext: Ms
      } = (0, Ys.b)(), [qs, Os] = (0, Ps.useState)(null), [Ds, ps] = (0, Ps.useState)(null), Hs = (0, Ps.useRef)(null), Is = (0, Ps.useCallback)((ss => {
        Hs.current = ss, ps(ss)
      }), []), ks = (0, Ps.useRef)(0), xs = (0, Ps.useRef)(null), Ls = (0, Ps.useRef)({
        x: 0,
        y: 0
      }), [Ts, ls] = (0, Ps.useState)(0), As = (0, Ps.useMemo)((() => function(ss) {
        const Ms = [];
        for (let Ps = 0; Ps < zs.m; Ps++) {
          var qs;
          Ms.push(null !== (qs = ss[Ps]) && void 0 !== qs ? qs : null)
        }
        return Ms
      }((0, Xs.h)(Ms.getPlayerCosmetics().emote))), [Ms, Ts]);
      (0, os.c)("cosmeticsUpdated", (ss => {
        ss.some((ss => ss.local && "emote" === ss.Cq)) && ls((ss => ss + 1))
      }));
      const fs = (0, Ps.useRef)(!1),
        Rs = (0, Ps.useCallback)((function(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          "pad" === ss && (0, Us.g)(), fs.current = Ms, Ls.current = {
            x: 0,
            y: 0
          }, Is(null), Os(ss)
        }), [Is]),
        ys = (0, Ps.useCallback)((() => {
          Os(null), Is(null), Ls.current = {
            x: 0,
            y: 0
          }
        }), [Is]),
        Cs = (0, Ps.useCallback)((ss => {
          if (Date.now() < ks.current) return;
          const Ms = (0, Fs.d)(ss),
            qs = !!Ms.holdUntilMove,
            Ps = qs ? 600 : Math.ceil(1e3 * Ms.animation.animation_length / Fs.b) + 200;
          ks.current = Date.now() + Ps, xs.current = ss, ds.gameBridge.send("playEmote", ss), ds.gameBridge.send("applyTemporaryThirdPerson", qs ? {} : {
            durationMs: Ps
          })
        }), []);
      (0, bs.f)("requestToggleEmoteWheel", (() => {
        null === qs ? Ks() && Rs("click") : ys()
      })), (0, bs.f)("requestEmoteWheelHoldOpen", (() => {
        null === qs && Ks() && Rs((0, Gs.b)() ? "hold" : "click")
      })), (0, bs.f)("requestEmoteWheelPadOpen", (ss => {
        null !== qs || !Ks() || (0, Qs.b)() || (0, Ws.s)() || Rs("pad", ss)
      })), (0, bs.f)("requestEmoteRepeatLast", (() => {
        if (null !== qs || !Ks() || (0, Qs.b)() || (0, Ws.s)()) return;
        const ss = xs.current;
        null !== ss && As.includes(ss) ? Cs(ss) : Rs("pad", !0)
      }));
      const es = () => {
        const ss = Hs.current,
          Ms = null !== ss ? As[ss] : null;
        null !== Ms && "pad" === qs && Date.now() < ks.current || (ys(), null !== Ms && Cs(Ms))
      };
      (0, bs.f)("emoteWheelPadAim", (ss => {
        if ("pad" !== qs) return;
        const Ms = (0, Zs.C)(ss, zs.m, Hs.current);
        Is(null !== Ms && null !== As[Ms] ? Ms : null)
      })), (0, bs.f)("requestEmoteWheelPadCommit", (ss => {
        "pad" !== qs || ss && fs.current || es()
      })), (0, bs.f)("appManagerUpdated|activeInputDevice", (ss => {
        null !== qs && "pad" === qs !== ("gamepad" === ss) && ys()
      })), (0, Ps.useLayoutEffect)((() => (Ss = qs, (0, vs.r)("emoteWheel", "pad" === qs), gs.l.ez(vs.j), () => {
        Ss = null, (0, vs.r)("emoteWheel", !1), gs.l.ez(vs.j)
      })), [qs]), (0, bs.f)("requestEmoteWheelHoldRelease", (() => {
        "hold" === qs && es()
      })), (0, bs.f)("requestEmoteWheelClose", (() => {
        null !== qs && ys()
      })), (0, bs.f)("appManagerUpdated|gameState", (ss => {
        "inGame" !== ss && ys()
      }));
      const hs = () => {
        (0, is.p)() && ys()
      };
      if ((0, bs.f)("appManagerUpdated|openEverythingMenuName", hs), (0, bs.f)("appManagerUpdated|openInGameMenuName", hs), (0, bs.f)("pointerLockUpdate", (ss => {
          ss || "hold" !== qs || ys()
        })), (0, Ps.useEffect)((() => {
          if (null === qs) return;
          const ss = ss => {
            "Escape" === ss.key && (ss.stopImmediatePropagation(), ss.preventDefault(), ys())
          };
          return document.addEventListener("keydown", ss, !0), () => {
            document.removeEventListener("keydown", ss, !0)
          }
        }), [qs, ys]), (0, as.c)(!0, "click" === qs, "EmoteWheelOverlay"), (0, Ps.useEffect)((() => {
          if ("hold" === qs) return ds.gameBridge.send("holdEmoteWheel", !0), () => {
            ds.gameBridge.send("holdEmoteWheel", !1)
          }
        }), [qs]), (0, Ps.useEffect)((() => {
          if ("hold" !== qs) return;
          const ss = parseFloat(window.getComputedStyle(document.documentElement).fontSize),
            Ms = Zs.t * ss,
            Ps = Zs.r * ss,
            as = ss => {
              let qs = Ls.current.x + ss.movementX,
                as = Ls.current.y + ss.movementY;
              const Ys = Math.hypot(qs, as);
              if (Ys > Ms) {
                const ss = Ms / Ys;
                qs *= ss, as *= ss
              }
              Ls.current = {
                x: qs,
                y: as
              }, Is(function(ss, Ms, qs, Ps) {
                if (Math.hypot(ss, Ms) < qs) return null;
                const as = (0, Zs.v)(ss, Ms, zs.m);
                return null === Ps[as] ? null : as
              }(qs, as, Ps, As))
            };
          return document.addEventListener("mousemove", as), () => {
            document.removeEventListener("mousemove", as)
          }
        }), [qs, As, Is]), null === qs) return null;
      const Ns = "hold" === qs || "pad" === qs,
        us = null !== Ds ? As[Ds] : null,
        Vs = null !== us ? (0, Fs.d)(us).displayName : ss("emotes:pickEmote");
      return (0, cs.jsx)("div", {
        className: ts()("EmoteWheelOverlay", {
          EmoteWheelOverlayPad: "pad" === qs
        }),
        onMouseDown: ss => {
          ss.target === ss.currentTarget && ys()
        },
        children: (0, cs.jsxs)("div", {
          className: "EmoteWheel",
          style: {
            width: 2 * Zs.t + "rem",
            height: 2 * Zs.t + "rem"
          },
          children: [(0, cs.jsxs)("svg", {
            className: "EmoteWheelSvg",
            viewBox: `0 0 ${Zs.o} ${Zs.o}`,
            children: [As.map(((Ms, qs) => {
              const Ps = null !== Ms,
                as = Ns && qs === Ds;
              return (0, cs.jsx)("path", {
                d: ns(qs),
                className: ts()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: as,
                  EmoteWheelWedgeDisabled: !Ps
                }),
                onClick: ss => {
                  ss.stopPropagation(), null !== Ms && (ss => {
                    ys(), Cs(ss)
                  })(Ms)
                },
                "aria-label": null !== Ms ? (0, Fs.d)(Ms).displayName : ss("emotes:emptySlot")
              }, qs)
            })), (0, cs.jsx)("circle", {
              className: "EmoteWheelOuterRing",
              cx: Zs.g,
              cy: Zs.g,
              r: Zs.m
            }), (0, cs.jsx)("circle", {
              className: "EmoteWheelInnerRing",
              cx: Zs.g,
              cy: Zs.g,
              r: Zs.k
            }), Ns && null !== Ds && (0, cs.jsx)("path", {
              className: "EmoteWheelWedgeOutline",
              d: ns(Ds)
            })]
          }), As.map(((ss, Ms) => {
            const qs = null !== ss,
              Ps = Ns && Ms === Ds,
              as = (0, Zs.w)(Ms, zs.m),
              Ys = Zs.e * Math.cos(as),
              bs = Zs.e * Math.sin(as);
            return (0, cs.jsx)("div", {
              className: ts()("EmoteWheelSlotIcon", {
                EmoteWheelSlotIconHighlighted: Ps,
                EmoteWheelSlotIconDisabled: !qs
              }),
              style: {
                left: `calc(50% + ${Ys}rem)`,
                top: `calc(50% + ${bs}rem)`,
                backgroundImage: qs ? `url(${(0,Es.g)("emote",ss)})` : void 0
              },
              "aria-hidden": !0
            }, Ms)
          })), (0, cs.jsx)("div", {
            className: "EmoteWheelHint SmallTextBold",
            children: Vs
          })]
        })
      })
    }))
  },
  6707: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Bs,
      c: () => Zs,
      e: () => Os,
      h: () => Gs
    });
    var Ps = qs(60),
      as = qs(6716),
      Ys = qs(5654),
      bs = qs(1679),
      gs = qs(4808),
      vs = qs(1345),
      Fs = qs.n(vs),
      zs = qs(1666),
      Xs = qs(2114),
      ds = qs(6742),
      os = qs(1552);

    function Bs(ss) {
      let {
        label: Ms,
        onClick: qs,
        checked: Ps,
        circleInfoText: as,
        className: gs,
        disabled: vs,
        note: zs
      } = ss;
      return (0, os.jsxs)("div", {
        "aria-disabled": vs || void 0,
        "data-pad-focusable": !0,
        className: Fs()("SettingBox CheckboxContainer", {
          [gs]: gs,
          SettingBoxDisabled: vs
        }),
        onClick: () => {
          vs || qs(!Ps)
        },
        children: [(0, os.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, os.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, os.jsx)(Ys.e, {
              className: "SettingsCheckbox",
              checked: Ps,
              disabled: vs,
              onChange: () => {}
            })
          }), (0, os.jsxs)("div", {
            className: "CheckboxText",
            children: [Ms, as && (0, os.jsx)("span", {
              onClick: ss => ss.stopPropagation(),
              children: (0, os.jsx)(bs.c, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: as
              })
            })]
          })]
        }), zs && (0, os.jsx)("div", {
          className: "SettingNote",
          children: zs
        })]
      })
    }

    function Os(ss) {
      let {
        name: Ms,
        onChange: qs,
        min: as,
        max: Ys,
        step: gs,
        initValue: vs,
        circleInfoText: zs,
        format: Xs,
        className: ds,
        padStep: Bs,
        disabled: Os = !1,
        selectableMax: is,
        cappedNote: Ds,
        note: Gs,
        onChangeComplete: Zs,
        labelAction: Us
      } = ss;
      const [Qs, Ws] = (0, Ps.useState)(vs), Es = (0, Ps.useRef)(vs);
      (0, Ps.useEffect)((() => {
        Es.current = vs, Ws(vs)
      }), [vs]);
      const cs = void 0 !== is && is < Ys,
        Ss = cs ? {
          "--slider-selectable": (is - as) / (Ys - as)
        } : void 0,
        ps = cs && Ds ? Ds : Gs,
        Hs = (0, os.jsxs)("div", {
          className: "SliderText",
          children: [`${Ms}: ${Xs?Xs(Qs):Qs}`, zs && (0, os.jsx)(bs.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: zs
          })]
        });
      return (0, os.jsxs)("div", {
        className: Fs()("SettingBox SettingsSliderDiv", {
          [ds]: ds,
          SettingBoxDisabled: Os,
          SliderCapped: cs
        }),
        style: Ss,
        children: [void 0 === Us && Hs, void 0 !== Us && (0, os.jsxs)("div", {
          className: "SliderHeader",
          children: [Hs, Us]
        }), (0, os.jsx)("div", {
          className: "SliderDiv",
          children: (0, os.jsx)(ts, {
            value: Qs,
            min: as,
            max: Ys,
            step: gs,
            onChange: ss => {
              if (cs && ss >= is && Qs === is) return;
              const Ms = cs ? Math.min(ss, is) : ss;
              Es.current = Ms, Ws(Ms), qs(Ms)
            },
            onChangeComplete: Zs && (() => {
              Zs(Es.current)
            }),
            format: Xs,
            padStep: Bs,
            disabled: Os
          })
        }), ps && (0, os.jsx)("div", {
          className: "SettingNote",
          children: ps
        })]
      })
    }
    const is = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function Ds(ss) {
      var Ms;
      return (null !== (Ms = String(ss).split(".")[1]) && void 0 !== Ms ? Ms : "").length
    }

    function ts(ss) {
      let {
        value: Ms,
        min: qs,
        max: Ys,
        step: bs,
        onChange: gs,
        orientation: vs,
        reverse: Fs,
        setIsChanging: zs,
        tooltip: Xs,
        labels: Bs,
        handleLabel: Os,
        format: ts,
        onChangeStart: Gs,
        onChangeComplete: Zs,
        padStep: Us,
        disabled: Qs = !1
      } = ss;
      const Ws = (0, Ps.useRef)(null),
        Es = (0, Ps.useRef)(null);
      (0, Ps.useLayoutEffect)((() => {
        var ss, Ms, qs;
        const Ps = null !== (ss = null === (Ms = Ws.current) || void 0 === Ms ? void 0 : Ms.querySelector(".rangeslider")) && void 0 !== ss ? ss : null;
        null === Ps || void 0 === Ps || Ps.setAttribute("data-pad-slider", ""), null === Ps || void 0 === Ps || Ps.setAttribute("data-pad-focusable", ""), null === Ps || void 0 === Ps || null === (qs = Ps.querySelector(".rangeslider__handle")) || void 0 === qs || qs.setAttribute("data-pad-slider-handle", ""), Es.current = Ps
      }), []), (0, Ps.useLayoutEffect)((() => {
        var ss, Ms;
        Qs ? null === (ss = Es.current) || void 0 === ss || ss.setAttribute("aria-disabled", "true") : null === (Ms = Es.current) || void 0 === Ms || Ms.removeAttribute("aria-disabled")
      }), [Qs]);
      const cs = Math.max(Ds(bs), Ds(qs)),
        Ss = ss => {
          if (ss >= Ys) return Ys;
          if (ss <= qs) return qs;
          const Ms = Number((Math.round((ss - qs) / bs) * bs + qs).toFixed(cs));
          return Math.min(Ys, Math.max(qs, Ms))
        },
        ps = (0, Ps.useRef)(Zs);
      ps.current = Zs, (0, Ps.useEffect)((() => {
        const ss = Ws.current;
        if (!ss) return;
        const Ms = ss => {
          var Ms;
          is.has(ss.key) && (null === (Ms = ps.current) || void 0 === Ms || Ms.call(ps))
        };
        return ss.addEventListener("keyup", Ms), () => {
          ss.removeEventListener("keyup", Ms)
        }
      }), []);
      const Hs = (0, Ps.useRef)(null),
        Ks = (0, Ps.useRef)((() => {}));
      Ks.current = () => {
        null === zs || void 0 === zs || zs(!1), null === Zs || void 0 === Zs || Zs()
      }, (0, Ps.useLayoutEffect)((() => {
        const ss = Hs.current,
          Ms = Ws.current;
        let qs = !1;
        const Ps = () => {
            ss.state.active && ss.handleEnd()
          },
          as = ss => {
            qs = Array.from(ss.touches).some((ss => ss.target instanceof Node && Ms.contains(ss.target))), "touchcancel" !== ss.type || qs || Ps()
          },
          Ys = () => {
            qs || document.hasFocus() || Ps()
          },
          bs = ss => {
            qs || ss.buttons !== 1 << [0, 2, 1][ss.button] || Ps()
          };
        return Ms.addEventListener("touchstart", as, !0), Ms.addEventListener("touchend", as, !0), Ms.addEventListener("touchcancel", as, !0), window.addEventListener("blur", Ys), document.addEventListener("mousedown", bs, !0), () => {
          Ms.removeEventListener("touchstart", as, !0), Ms.removeEventListener("touchend", as, !0), Ms.removeEventListener("touchcancel", as, !0), window.removeEventListener("blur", Ys), document.removeEventListener("mousedown", bs, !0), document.removeEventListener("mousemove", ss.handleDrag), document.removeEventListener("mouseup", ss.handleEnd), ss.state.active && Ks.current()
        }
      }), []);
      const ns = (0, Ps.useRef)(!1);
      return (0, ds.e)(Es, {
        adjust: ss => {
          if (Qs) return;
          const Ps = null !== Us && void 0 !== Us ? Us : Math.max(bs, Math.round((Ys - qs) / 20 / bs) * bs),
            as = Ss(Ms + ss * Ps * (Fs ? -1 : 1));
          as !== Ms && (null === Gs || void 0 === Gs || Gs(), gs(as), null === Zs || void 0 === Zs || Zs())
        },
        setFraction: ss => {
          if (Qs) return;
          const Ps = Ss(qs + (Fs ? 1 - ss : ss) * (Ys - qs));
          Ps !== Ms && (ns.current || (ns.current = !0, null === Gs || void 0 === Gs || Gs()), gs(Ps))
        },
        endDrag: () => {
          ns.current && (ns.current = !1, null === Zs || void 0 === Zs || Zs())
        }
      }), (0, os.jsx)("div", {
        ref: Ws,
        style: {
          display: "contents"
        },
        children: (0, os.jsx)(as.d, {
          ref: Hs,
          value: Ms,
          min: qs,
          max: Ys,
          step: bs,
          onChange: (ss, Ms) => {
            if ("keydown" !== Ms.type) {
              if ("mousemove" === Ms.type && 0 === Ms.buttons) return void Hs.current.handleEnd();
              if (Hs.current.state.limit <= 0) return
            }
            gs(Ss(ss))
          },
          orientation: vs,
          reverse: Fs,
          tooltip: Xs,
          labels: Bs,
          handleLabel: Os,
          format: ts,
          onChangeStart: () => {
            null === Gs || void 0 === Gs || Gs(), null === zs || void 0 === zs || zs(!0)
          },
          onChangeComplete: () => {
            Ks.current()
          }
        })
      })
    }
    async function Gs() {
      const ss = zs.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await ss.getResult() && (0, Xs.reloadBloxd)()
    }

    function Zs(ss) {
      let {
        label: Ms,
        options: qs,
        value: Ps,
        onChange: as,
        circleInfoText: Ys
      } = ss;
      return (0, os.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, os.jsxs)("div", {
          className: "SliderText",
          children: [Ms, Ys && (0, os.jsx)(bs.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Ys
          })]
        }), (0, os.jsx)(gs.c, {
          ariaLabel: Ms,
          options: qs,
          value: Ps,
          onChange: as
        })]
      })
    }
  },
  10691: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => bs,
      f: () => Ys
    });
    var Ps = qs(2359);
    const as = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      Ys = ss => "string" === typeof ss.icon && "" !== ss.icon && "string" === typeof ss.keycode && as.test(ss.keycode),
      bs = ss => "Space" === ss ? "_" : Ps.g[ss]
  },
  10749: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => as
    });
    var Ps = qs(25);

    function as() {
      return !Ps.d.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  10752: (ss, Ms, qs) => {
    qs.d(Ms, {
      A: () => ds,
      C: () => os,
      e: () => Ys,
      g: () => gs,
      k: () => Fs,
      m: () => vs,
      o: () => bs,
      r: () => as,
      t: () => Ps,
      u: () => Bs,
      v: () => Xs,
      w: () => zs
    });
    const Ps = 14,
      as = 6,
      Ys = (Ps + as) / 2,
      bs = 200,
      gs = bs / 2,
      vs = bs / 2 - 1,
      Fs = as / Ps * (bs / 2),
      zs = (ss, Ms) => -Math.PI / 2 + 2 * ss * Math.PI / Ms,
      Xs = (ss, Ms, qs) => {
        const Ps = 2 * Math.PI / qs;
        return (Math.round((Math.atan2(Ms, ss) + Math.PI / 2) / Ps) % qs + qs) % qs
      },
      ds = .5,
      os = (ss, Ms, qs) => Math.hypot(ss.x, ss.y) < ds ? qs : Xs(ss.x, ss.y, Ms),
      Bs = (ss, Ms, qs, Ps, as) => {
        const Ys = Math.PI / Ms,
          bs = zs(ss, Ms),
          gs = bs - Ys,
          vs = bs + Ys,
          Fs = (ss, Ms) => `${qs+ss*Math.cos(Ms)} ${qs+ss*Math.sin(Ms)}`;
        return [`M ${Fs(Ps,gs)}`, `L ${Fs(as,gs)}`, `A ${as} ${as} 0 0 1 ${Fs(as,vs)}`, `L ${Fs(Ps,vs)}`, `A ${Ps} ${Ps} 0 0 0 ${Fs(Ps,gs)}`, "Z"].join(" ")
      }
  },
  10792: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => bs
    });
    var Ps = qs(60),
      as = qs(10721),
      Ys = qs(3819);

    function bs() {
      const ss = (0, Ys.i)("shopInfo"),
        [, Ms] = (0, Ps.useState)((() => (0, as.d)(ss)));
      return (0, Ys.h)("shopInfo", (ss => {
        Ms((0, as.d)(ss))
      })), !(0, as.d)(ss)
    }
  },
  10070: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => bs,
      g: () => as,
      k: () => Ys,
      m: () => ds,
      o: () => Xs,
      r: () => Fs,
      v: () => gs,
      w: () => Ps,
      x: () => os,
      y: () => Bs
    });
    const Ps = ["menuConfirm", "menuBack", "menuTabPrevious", "menuTabNext", "menuPageUp", "menuPageDown", "menuSecondary", "menuToggleCursor"],
      as = [{
        group: "gameplay",
        actions: ["jump", "sneak", "sneakToggle", "zoom", "sprint", "attack", "use", "hotbarPrevious", "hotbarNext", "inventory", "actionButton", "perspective", "pickBlock", "drop", "emoteWheel", "chat", "pause", "leaderboard"]
      }, {
        group: "menu",
        actions: Ps
      }, {
        group: "inventory",
        actions: ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryClose", "inventoryPanelPrevious", "inventoryPanelNext", "inventoryDrop", "inventoryHotbarSwap"]
      }, {
        group: "keyboard",
        actions: ["keyboardType", "keyboardBackspace", "keyboardSpace", "keyboardCaretLeft", "keyboardCaretRight", "keyboardShift", "keyboardSymbols", "keyboardSubmit", "keyboardClose", "keyboardChannel"]
      }],
      Ys = {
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
      bs = [
        ["pickBlock", "perspective"],
        ["zoom", "sneakToggle"]
      ],
      gs = ss => {
        var Ms;
        return null !== (Ms = bs.find((Ms => Ms.includes(ss)))) && void 0 !== Ms ? Ms : [ss]
      },
      vs = Object.fromEntries(as.flatMap((ss => {
        let {
          group: Ms,
          actions: qs
        } = ss;
        return qs.map((ss => [ss, Ms]))
      }))),
      Fs = ss => vs[ss],
      zs = {
        pause: ["menu"],
        leaderboard: ["menu"],
        inventory: ["menu"],
        menuPageUp: ["inventory"],
        menuPageDown: ["inventory"]
      },
      Xs = ss => {
        var Ms;
        return [Fs(ss), ...null !== (Ms = zs[ss]) && void 0 !== Ms ? Ms : []]
      },
      ds = new Set(["menu", "inventory", "keyboard"]),
      os = {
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
      Bs = new Set(["forward", "backward", "left", "right"])
  },
  10066: (ss, Ms, qs) => {
    qs.d(Ms, {
      B: () => Gs,
      E: () => Ss,
      I: () => zs,
      M: () => cs,
      N: () => Ks,
      b: () => ts,
      f: () => Us,
      j: () => ds,
      l: () => os,
      p: () => Is,
      r: () => Hs,
      s: () => ps,
      t: () => Zs,
      u: () => ns,
      y: () => Es
    });
    var Ps = qs(10070),
      as = qs(10079),
      Ys = qs(10050),
      bs = qs(10096);
    const gs = ss => {
        var Ms, qs;
        return null !== (Ms = null === (qs = Ps.d.find((Ms => {
          let [qs] = Ms;
          return qs === ss
        }))) || void 0 === qs ? void 0 : qs[1]) && void 0 !== Ms ? Ms : ss
      },
      vs = (ss, Ms) => {
        var qs;
        const as = gs(Ms);
        return null !== (qs = ss[as]) && void 0 !== qs ? qs : Ps.k[as]
      },
      Fs = new Map([
        ["menuConfirm", "menuBack"],
        ["inventoryPrimary", "inventoryClose"],
        ["keyboardType", "keyboardClose"]
      ].flatMap((ss => {
        let [Ms, qs] = ss;
        return [
          [Ms, qs],
          [qs, Ms]
        ]
      }))),
      zs = (ss, Ms) => null !== ss && void 0 !== ss ? ss : "nintendo" === Ms,
      Xs = ss => zs((0, as.k)().swapConfirmBack, (0, as.m)()) && Fs.get(ss) || ss,
      ds = ss => vs((0, as.k)().bindings, Xs(ss)),
      os = ss => Ps.k[gs(Xs(ss))],
      Bs = Object.keys(Ps.k),
      Os = ss => "gameplay" === (0, Ps.r)(ss) ? ["gameplay"] : (0, Ps.o)(ss),
      is = (ss, Ms) => {
        const qs = Os(Ms);
        return Os(ss).some((ss => qs.includes(ss)))
      },
      Ds = (ss, Ms, qs) => {
        const as = vs(ss, Ms),
          bs = new Set((0, Ps.v)(Ms)),
          Fs = [...bs];
        for (let Ps = Fs.pop(); Ps; Ps = Fs.pop())
          for (const Ms of Bs) {
            const Ys = vs(ss, Ms);
            bs.has(Ms) || Ys !== qs && Ys !== as || !is(Ps, Ms) || (bs.add(Ms), Fs.push(Ms))
          }
        const zs = {
          ...ss
        };
        for (const Xs of bs) {
          const Ms = vs(ss, Xs) === as ? qs : as,
            bs = (0, Ps.o)(Xs).some((ss => Ps.m.has(ss)));
          if ((0, Ys.N)(Ms) && bs) return null;
          zs[gs(Xs)] = Ms
        }
        for (const Ys of Object.keys(zs)) zs[Ys] === Ps.k[Ys] && delete zs[Ys];
        return zs
      },
      ts = (ss, Ms) => null !== Ds((0, as.k)().bindings, Xs(ss), Ms),
      Gs = (ss, Ms) => {
        if (ds(ss) === Ms) return !0;
        const qs = Ds((0, as.k)().bindings, Xs(ss), Ms);
        return !!qs && ((0, as.n)({
          bindings: qs
        }), !0)
      },
      Zs = (ss, Ms) => {
        const qs = (0, Ps.v)(Ms);
        return Bs.filter((Ms => gs(Ms) === Ms && !qs.includes(Ms) && vs(ss, Xs(Ms)) !== ds(Ms)))
      },
      Us = ["southpaw", "triggersSwapped"],
      Qs = {
        southpaw: {
          sprint: "RS",
          sneakToggle: "LS"
        },
        triggersSwapped: {
          attack: "LT",
          use: "RT"
        }
      },
      Ws = ss => Object.keys(Qs[ss]),
      Es = (ss, Ms) => "southpaw" === ss ? Ms.swapSticks : Ws(ss).every((qs => vs(Ms.bindings, qs) === Qs[ss][qs])),
      cs = (ss, Ms) => {
        const qs = (0, as.k)();
        let Ys = qs.bindings;
        for (const as of Ws(ss)) {
          const qs = Ms ? Qs[ss][as] : Ps.k[as];
          if (Ys = Ds(Ys, as, qs), !Ys) return !1
        }
        return (0, as.n)({
          swapSticks: "southpaw" === ss ? Ms : qs.swapSticks,
          bindings: Ys
        }), !0
      },
      Ss = () => {
        (0, as.n)({
          swapSticks: !1,
          bindings: {}
        })
      },
      ps = () => (0, as.k)().swapSticks ? "RightStick" : "LeftStick",
      Hs = () => (0, as.k)().swapSticks ? "LeftStick" : "RightStick",
      Ks = ss => (0, as.k)().swapSticks && (0, Ys.N)(ss),
      ns = ss => Ks(ss) ? ps() : Hs(),
      Is = ss => {
        if (Ps.y.has(ss)) return ps();
        const Ms = Ps.x[ss];
        return Ms && ("leaderboard" !== Ms || (0, bs.d)(ss, (0, bs.c)())) ? ds(Ms) : null
      }
  },
  10038: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      ControllerCategory: () => Zg,
      ControllerGlyph: () => Wa,
      ControllerRoot: () => Gb,
      PadLobbyShortcuts: () => lb,
      PadSneakChip: () => Sb,
      PadTooltip: () => Hb,
      attachPressToContinue: () => Nb,
      getBoundButton: () => zs.j,
      getControllerSettings: () => ds.k,
      getGlyphForNoaAction: () => zs.p,
      getInventoryCursorState: () => Qg,
      getMenuShortcutButton: () => Nq,
      getPadGlyphIconName: () => Wb,
      getPadGlyphIconUrl: () => Eb,
      getPadRepeatTiming: () => Os.f,
      handOverPadFocus: () => Eg,
      hasActivePad: () => Ug,
      isPadSteppingSlots: () => Wg
    });
    const Ps = JSON.parse('{"controller":{"inventoryTake":"Take","inventoryTakeHalf":"Take half","inventoryPlace":"Place","inventoryPlaceOne":"Place one","inventoryQuickMove":"Quick move","inventoryToHotbar":"To hotbar","inventoryPutBack":"Put back","inventoryHotbarSwap":"Swap with hotbar","inventorySwapHere":"Swap here","inventoryCancel":"Cancel","inventoryClose":"Close","inventoryDrop":"Drop (hold: stack)","inventorySelect":"Select","inventoryCraft":"Craft (hold to repeat)","inventoryCraftAll":"Craft all","inventoryChooseRecipe":"Choose","inventoryBackToRecipes":"Back to recipes","inventoryType":"Type","inventoryPanels":"Switch panel","inventoryCategory":"Category","inventoryPage":"Page","disconnected":"Controller disconnected","gameplayReload":"Reload","gameplayActionWheelHint":"(hold for more)","gameplaySneaking":"Sneaking","gameplayLoadFailedTitle":"Controller unavailable","gameplayLoadFailedSubtitle":"Reload the page to play with your controller.","gameplayDropStack":"Keep holding to drop the stack","gameplayAttackLatched":"Attacking","gameplayPickBlock":"Pick block","padButtonView":"View","padButtonMenu":"Menu","padButtonHome":"Home","padButtonCreate":"Create","padButtonOptions":"Options","padButtonDpadUp":"D-pad \u2191","padButtonDpadDown":"D-pad \u2193","padButtonDpadLeft":"D-pad \u2190","padButtonDpadRight":"D-pad \u2192","padButtonLeftStick":"L Stick","padButtonRightStick":"R Stick","settingsLook":"Look","settingsLookSensitivityX":"Look sensitivity (horizontal)","settingsLookSensitivityY":"Look sensitivity (vertical)","settingsAimLookSensitivity":"Look sensitivity while aiming (use held)","settingsInvertLookX":"Invert horizontal look","settingsInvertLookY":"Invert vertical look","settingsLookCurve":"Look curve","settingsLookCurveHint":"Steep gives finer aim near the centre, Linear turns at an even rate, and Boost turns faster when you hold the stick all the way.","settingsCurveExponential":"Steep","settingsCurveLinear":"Linear","settingsCurveBoost":"Boost","settingsLookDeadzone":"Look deadzone","settingsGyro":"Gyro aiming","settingsGyroToggle":"Aim by moving the controller","settingsGyroToggleInfo":"Turn and tilt the controller to aim, on top of the right stick.","settingsGyroTogglePhone":"Aim by moving your phone or tablet","settingsGyroToggleInfoPhone":"Turn and tilt your phone or tablet to aim, on top of the right stick.","settingsGyroUnsupported":"Gyro aiming needs Chrome or Edge.","settingsGyroBlocked":"Gyro aiming isn\'t available on this site.","settingsGyroPhoneNeedsController":"Connect a controller to aim by moving your phone or tablet.","settingsGyroSteamHint":"If Steam already turns your gyro into mouse movement, leave this off.","settingsGyroConnect":"Connect motion controller","settingsGyroConnectHint":"Works with DualSense, DualShock 4 and Switch controllers.","settingsGyroConnectNeedsClick":"Click Connect with your mouse: the browser asks before sharing a controller.","settingsGyroOpenFailed":"Another app is using the controller. Close apps such as Steam or DS4Windows, then try again.","settingsGyroConnected":"Aiming with {{name}}.","settingsGyroAllowMotion":"Allow motion sensor","settingsGyroAllowNeedsTap":"Tap Allow motion sensor on your screen to turn it on.","settingsGyroPhoneOn":"Aiming with this device\'s motion sensor.","settingsGyroPhoneWaiting":"Waiting for this device\'s motion sensor\u2026","settingsGyroPhoneNoSensor":"No motion sensor found on this device.","settingsGyroPhoneDenied":"Motion access is blocked. Allow it in your browser settings.","settingsGyroSensitivity":"Gyro sensitivity","settingsGyroActivation":"Gyro turns on","settingsGyroAlways":"Always","settingsGyroWhileAiming":"While aiming","settingsGyroWhileButton":"While holding a button","settingsGyroAimingHint":"Hold {{button}} to aim with motion.","settingsGyroButton":"Gyro button","settingsGyroButtonHint":"While gyro aiming is on, this button only turns the gyro on in game, so pick one you rarely use.","settingsMovement":"Movement","settingsMoveDeadzone":"Move deadzone","settingsAutoSprint":"Sprint at full tilt","settingsAutoSprintInfo":"Push the movement stick all the way to sprint.","settingsSneak":"Sneak","settingsSneakHold":"Hold","settingsSneakToggle":"Toggle","settingsButtons":"Buttons","settingsPromptFamily":"Button prompts","settingsPromptAuto":"Match my controller","settingsPromptXbox":"Xbox","settingsPromptPlayStation":"PlayStation","settingsPromptNintendo":"Nintendo","settingsPromptSteamDeck":"Steam Deck","settingsPromptGeneric":"Generic","settingsHideButtonHints":"Hide button hints","settingsVibration":"Vibration","settingsCursorSpeed":"Virtual cursor speed","settingsCursorMagnetism":"Cursor snaps onto buttons","settingsMenuBackToCategories":"Back returns to the category list first","settingsAccessibility":"Accessibility","settingsSwapConfirmBack":"Swap confirm and back","settingsSwapToast":"Select and Back have swapped buttons.","settingsLayoutRefusedToast":"This layout doesn\'t fit your current buttons. Reset them to use it.","settingsSwapConfirmBackInfo":"Select with the right face button and go back with the bottom one, in menus, the inventory and the on-screen keyboard. On by default for Nintendo controllers.","settingsButtonRepeat":"Button repeat","settingsButtonRepeatHint":"How a held button repeats in menus, sliders, the on-screen keyboard and crafting. Off acts once per press, and holding drop in game drops just one item.","settingsButtonRepeatDefault":"Default","settingsButtonRepeatSlow":"Slow (0.8 s, then 4 a second)","settingsButtonRepeatOff":"Off (once per press)","settingsTapHoldTime":"Tap/hold time","settingsTapHoldTimeHint":"How long to hold the chat, emote or action button to open its wheel, or the view button to change view where a tap picks a block. Dropping a whole stack takes 0.8, 1 or 1.3 s.","settingsTapHoldShort":"Short (0.25 s)","settingsTapHoldMedium":"Medium (0.5 s)","settingsTapHoldLong":"Long (0.8 s)","settingsEmoteButton":"Emote button","settingsEmoteButtonTapHoldHint":"Tap to repeat your last emote, or hold to open the emote wheel.","settingsEmoteButtonWheelHint":"Any press opens the emote wheel, with no hold to time. Pick with the stick, then select.","settingsEmoteButtonTapHold":"Tap repeats, hold opens wheel","settingsEmoteButtonWheel":"Opens the wheel","settingsAttackMode":"Attack / mine","settingsAttackHoldHint":"Hold attack to keep attacking or mining.","settingsAttackToggleHint":"Press attack once to keep attacking or mining, and again to stop.","settingsAttackHold":"Hold","settingsAttackToggle":"Toggle","settingsLargePointer":"Large pointer and focus","settingsLargePointerInfo":"A bigger menu cursor, thicker selection brackets and bigger button hints.","settingsRemap":"Remap buttons","settingsRemapHint":"Select an action, then press a button. If that button is taken, the two swap.","settingsLayoutSouthpaw":"Southpaw (move with the right stick)","settingsLayoutTriggersSwapped":"Triggers swapped (attack with the left trigger)","settingsCapturePrompt":"Press a button","settingsCaptureCancelHint":"Press {{button}} to cancel","settingsCaptureCancelOrBindHint":"Tap {{button}} to cancel, or hold it to choose it","settingsReset":"Reset","settingsSwapNotice":"{{action}} moved to {{button}}","settingsResetAll":"Reset all buttons and sticks","settingsGroupGameplay":"Movement & gameplay","settingsGroupMenus":"Menus","settingsGroupInventory":"Inventory","settingsGroupKeyboard":"On-screen keyboard","settingsActionMove":"Move","settingsActionLook":"Look around","settingsActionJump":"Jump","settingsActionSneak":"Sneak","settingsActionSneakToggle":"Toggle sneak","settingsActionZoom":"Zoom (hold)","settingsActionSprint":"Sprint","settingsActionAttack":"Attack / mine","settingsActionUse":"Use / place","settingsActionHotbarPrevious":"Previous hotbar slot","settingsActionHotbarNext":"Next hotbar slot","settingsActionInventory":"Inventory","settingsActionActionButton":"Game action","settingsActionPerspective":"Change view","settingsActionPickBlock":"Pick block (creative)","settingsActionDrop":"Drop item","settingsActionEmoteWheel":"Emotes","settingsActionChat":"Chat","settingsActionPause":"Pause menu","settingsActionLeaderboard":"Shop / leaderboard","settingsActionMenuConfirm":"Select","settingsActionMenuBack":"Back","settingsActionMenuTabPrevious":"Previous tab","settingsActionMenuTabNext":"Next tab","settingsActionMenuPageUp":"Page up","settingsActionMenuPageDown":"Page down","settingsActionMenuSecondary":"Secondary action","settingsActionMenuToggleCursor":"Switch to virtual cursor","settingsActionInventoryPrimary":"Pick up / place","settingsActionInventorySecondary":"Pick up half / place one","settingsActionInventoryQuickMove":"Quick move","settingsActionInventoryHotbarSwap":"Swap with hotbar slot","settingsActionInventoryClose":"Close","settingsActionInventoryPanelPrevious":"Previous panel","settingsActionInventoryPanelNext":"Next panel","settingsActionInventoryDrop":"Drop item","settingsActionKeyboardType":"Type key","settingsActionKeyboardBackspace":"Backspace","settingsActionKeyboardSpace":"Space","settingsActionKeyboardCaretLeft":"Move cursor left","settingsActionKeyboardCaretRight":"Move cursor right","settingsActionKeyboardShift":"Shift","settingsActionKeyboardSymbols":"Accents and symbols","settingsActionKeyboardSubmit":"Send","settingsActionKeyboardClose":"Close keyboard","settingsActionKeyboardChannel":"Chat channel","settingsAlternatives":"Try alternatives","settingsAlternativesHint":"Try each way of playing and keep the one that feels best.","settingsMenuNavigation":"Menu navigation","settingsMenuNavigationHint":"Steer a cursor with the stick and jump between buttons with the D-pad, or use just one.","settingsNavHybrid":"Cursor and D-pad","settingsMenuNavFocus":"Jump between buttons","settingsVirtualCursor":"Virtual cursor","settingsInventoryNavigation":"Inventory","settingsInventoryNavigationHint":"Steer a cursor with the stick and step slot by slot with the D-pad, or use just one.","settingsInventoryNavSlot":"Slot by slot","settingsQuickChat":"Hold chat button","settingsQuickChatHint":"Hold the chat button to pick a quick phrase. Tapping it still opens chat.","settingsQuickChatWheel":"Quick chat wheel","settingsQuickChatOff":"Off","settingsLeaderboardButton":"Shop / leaderboard button","settingsLeaderboardButtonHint":"Open the shop in one press in games that have one. The lobby leaderboard is still in the pause menu.","settingsLeaderboardButtonShop":"Shop, in games with one","settingsLeaderboardButtonLeaderboard":"Always the leaderboard","settingsTester":"Gamepad tester","settingsTesterNoPad":"Connect a gamepad and press any button to test it.","settingsTesterFamily":"Detected: {{family}}","settingsTesterHint":"Start a test to try every button and stick without moving through the menu.","settingsTesterStart":"Start test","settingsTesterStop":"Stop test","settingsTesterTesting":"Press anything to see it light up. To stop, hold {{button}} or press it three times.","settingsControlsNote":"Playing with a gamepad? Change its buttons and feel in Gamepad settings.","settingsOpenController":"Gamepad settings","keyboardSpace":"Space","keyboardSend":"Send","keyboardDone":"Done","keyboardTargetChat":"Chat","keyboardTargetSign":"Sign","keyboardTargetNameTag":"Name tag","keyboardTargetBook":"Book page","keyboardTargetBookTitle":"Book title","keyboardTargetText":"Text","quickChatPick":"Pick a phrase","actionWheelPick":"Pick an action","wheelReleaseToPick":"Release to pick","wheelClose":"Close","wheelChoose":"Choose","menusSelect":"Select","menusBack":"Back","menusClose":"Close","menusQuickChat":"Quick chat (hold)","menusSkipTutorial":"Skip tutorial","menusTabs":"Tabs","menusRows":"Rows","menusCursorMode":"Cursor","menusFocusMode":"Focus","menusClick":"Click","menusRightClick":"Right-click","menusScroll":"Scroll","menusFriends":"Friends","menusSearch":"Search","menusSettings":"Settings","menusLeaveGameTitle":"Leave the game?","menusLeaveGameLeave":"Leave","menusLeaveGameStay":"Stay","menusNotifications":"Notifications","menusLobby":"Lobby","menusShop":"Shop","menusTasks":"Tasks & leaderboards","menusInvite":"Invite friends","menusAdjust":"Adjust","menusFavourite":"Favourite","screensPressToContinue":"Press {{button}} to continue","screensPressToEnterGame":"Press {{button}} to enter game","screensEnterGame":"Enter game","screensBackToGames":"Back to games","tutorialMine":"Mine","tutorialPlace":"Place / Use","tutorialInventory":"Inventory","tutorialPause":"Pause","menusUseMouse":"Use a mouse or touch here"}}');
    var as = qs(1467),
      Ys = qs(1755),
      bs = qs(10045),
      gs = qs(74),
      vs = qs(25),
      Fs = qs(28),
      zs = qs(10066),
      Xs = qs(10100),
      ds = qs(10079),
      os = qs(10105),
      Bs = qs(10050),
      Os = qs(10594),
      is = qs(10597),
      Ds = qs(2036);
    const ts = (ss, Ms, qs) => Math.max(Ms, Math.min(qs, ss)),
      Gs = ss => Math.min(ss.width, ss.height) / 720,
      Zs = ss => Math.max(.15, ss);
    class Us {
      constructor() {
        this.locked = !1
      }
      lock() {
        this.locked = !0
      }
      update(ss, Ms) {
        const qs = Math.hypot(ss.x, ss.y) >= (ss => Math.max(.3, ss))(Ms);
        return this.locked ? (this.locked = qs, !1) : qs
      }
    }
    const Qs = (ss, Ms) => {
        const qs = ts(Ms.dtMs, 0, 100),
          Ps = qs / 1e3,
          as = Gs(Ms.viewport) * (Ms.cursorSpeedPercent / 100),
          Ys = (0, Bs.m)(Ms.stick, Zs(Ms.moveDeadzone)),
          bs = Math.hypot(Ys.x, Ys.y),
          gs = ((ss, Ms, qs) => {
            if (Ms < .3) return 0;
            const Ps = qs / 350;
            return Ms >= .85 ? Math.min(1, ss + Ps) : Math.max(0, ss - Ps)
          })(ss.speedRamp, bs, qs);
        let vs = ss.x,
          Fs = ss.y;
        if (bs > 0) {
          const ss = .45 + .55 * gs,
            qs = Ms.context.overInteractive ? .45 : 1,
            zs = 1400 * (ss => {
              const Ms = ts(ss, 0, 1);
              return .3 * Ms + .7 * Ms * Ms
            })(bs) * as * ss * qs;
          vs += Ys.x / bs * zs * Ps, Fs += Ys.y / bs * zs * Ps
        }
        const zs = Math.hypot(Ms.dpad.x, Ms.dpad.y);
        if (zs > 0) {
          const ss = 500 * as;
          vs += Ms.dpad.x / zs * ss * Ps, Fs += Ms.dpad.y / zs * ss * Ps
        }
        const Xs = Ms.context.magnetTarget;
        if (Xs && bs < .3 && 0 === zs) {
          const ss = ((ss, Ms, qs, Ps, as) => {
            const Ys = Ms.x - ss.x,
              bs = Ms.y - ss.y,
              gs = Math.hypot(Ys, bs);
            if (0 === gs) return {
              x: 0,
              y: 0
            };
            const vs = Math.min(gs, as * (1 - Ps / .3));
            let Fs = Ys / gs * vs,
              zs = bs / gs * vs;
            if (Ps > 0) {
              const ss = qs.x / Ps,
                Ms = qs.y / Ps,
                as = Fs * ss + zs * Ms;
              as < 0 && (Fs -= as * ss, zs -= as * Ms)
            }
            return {
              x: Fs,
              y: zs
            }
          })({
            x: vs,
            y: Fs
          }, Xs, Ys, bs, 120 * Gs(Ms.viewport) * Ps);
          vs += ss.x, Fs += ss.y
        }
        return {
          x: ts(vs, 0, Math.max(0, Ms.viewport.width - 1)),
          y: ts(Fs, 0, Math.max(0, Ms.viewport.height - 1)),
          speedRamp: gs
        }
      },
      Ws = ss => {
        const Ms = (0, Bs.m)(ss, .2);
        return 0 !== Ms.x || 0 !== Ms.y
      },
      Es = (ss, Ms) => {
        const qs = (0, Bs.m)(ss, .2),
          Ps = Math.hypot(qs.x, qs.y);
        if (0 === Ps) return {
          x: 0,
          y: 0
        };
        const as = Ps * Ps * 1600,
          Ys = ts(Ms, 0, 100) / 1e3;
        return {
          x: qs.x / Ps * as * Ys,
          y: qs.y / Ps * as * Ys
        }
      },
      cs = (ss, Ms) => "y" === Ms ? ss.scrollHeight > ss.clientHeight + 1 : ss.scrollWidth > ss.clientWidth + 1,
      Ss = (ss, Ms) => {
        if (!cs(ss, Ms)) return !1;
        const qs = getComputedStyle(ss),
          Ps = "y" === Ms ? qs.overflowY : qs.overflowX;
        return "auto" === Ps || "scroll" === Ps
      },
      ps = (ss, Ms, qs) => {
        for (let Ys = ss instanceof HTMLElement ? ss : null !== (Ps = null === ss || void 0 === ss ? void 0 : ss.parentElement) && void 0 !== Ps ? Ps : null; Ys; Ys = Ys.parentElement) {
          var Ps;
          if (Ss(Ys, Ms)) return Ys;
          if (Ys === qs) return null
        }
        if (qs) return null;
        const as = document.scrollingElement;
        return as instanceof HTMLElement && cs(as, Ms) ? as : null
      },
      Hs = new WeakMap,
      Ks = (ss, Ms) => {
        const qs = performance.now(),
          Ps = Hs.get(ss);
        if (Ps && Ps.axis === Ms && qs - Ps.atMs < 500 && (!Ps.container || Ps.container.isConnected)) return Ps.container;
        const as = ns(ss, Ms);
        return Hs.set(ss, {
          axis: Ms,
          atMs: qs,
          container: as
        }), as
      },
      ns = (ss, Ms) => {
        let qs = Ss(ss, Ms) ? ss : null,
          Ps = qs ? qs.clientWidth * qs.clientHeight : 0;
        for (const as of ss.querySelectorAll("*")) {
          const ss = as.clientWidth * as.clientHeight;
          ss > Ps && Ss(as, Ms) && (qs = as, Ps = ss)
        }
        return qs
      },
      Is = (ss, Ms, qs) => "y" === Ms ? qs < 0 ? ss.scrollTop > 0 : ss.scrollTop + ss.clientHeight < ss.scrollHeight - 1 : qs < 0 ? ss.scrollLeft > 0 : ss.scrollLeft + ss.clientWidth < ss.scrollWidth - 1,
      ks = (ss, Ms, qs) => {
        "y" === Ms ? ss.scrollBy({
          top: qs,
          behavior: "instant"
        }) : ss.scrollBy({
          left: qs,
          behavior: "instant"
        })
      },
      xs = ss => {
        if (!ss || ss === document.scrollingElement) return new DOMRect(0, 0, window.innerWidth, window.innerHeight);
        const Ms = ss.getBoundingClientRect(),
          qs = Math.max(0, Ms.left),
          Ps = Math.max(0, Ms.top);
        return new DOMRect(qs, Ps, Math.min(window.innerWidth, Ms.right) - qs, Math.min(window.innerHeight, Ms.bottom) - Ps)
      },
      Ls = (ss, Ms) => ss.left < Ms.right && Ms.left < ss.right && ss.top < Ms.bottom && Ms.top < ss.bottom;
    var Ts = qs(60),
      ls = qs(1345),
      As = qs.n(ls),
      fs = qs(1552);
    let Rs = 0,
      ys = !1;
    class Cs {
      constructor() {
        this.element = null, this.shownKey = "", this.gap = null
      }
      setElement(ss) {
        this.element = ss, this.shownKey = "", this.gap = null
      }
      show(ss) {
        const Ms = this.element;
        if (!Ms) return;
        const qs = ss ? this.keepOnScreen(Ms, ss) : null,
          Ps = qs ? `${qs.left},${qs.top},${qs.width},${qs.height}` : "";
        if (Ps === this.shownKey) return;
        const as = "" === this.shownKey;
        this.shownKey = Ps, Ms.classList.toggle("Visible", null !== qs), qs && (Ms.classList.toggle("Snap", as), Ms.style.width = `${qs.width}px`, Ms.style.height = `${qs.height}px`, Ms.style.transform = `translate(${qs.left}px, ${qs.top}px)`, as && (Ms.offsetWidth, Ms.classList.remove("Snap")))
      }
      hide() {
        this.show(null)
      }
      keepOnScreen(ss, Ms) {
        var qs;
        const Ps = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!ys){ys=!0;const ss=document.createElement("div");ss.setAttribute("aria-hidden","true"),ss.style.cssText="position: fixed; top: 0; left: 0; width: 1rem; height: 0; visibility: hidden; pointer-events: none",document.body.appendChild(ss),new ResizeObserver((()=>{Rs++})).observe(ss)}return String(Rs)})()}`;
        (null === (qs = this.gap) || void 0 === qs ? void 0 : qs.key) !== Ps && (this.gap = {
          px: parseFloat(getComputedStyle(ss).paddingLeft) || 0,
          key: Ps
        });
        const as = this.gap.px + 2,
          Ys = Math.max(Ms.left, as),
          bs = Math.max(Ms.top, as),
          gs = Math.min(Ms.left + Ms.width, window.innerWidth - as),
          vs = Math.min(Ms.top + Ms.height, window.innerHeight - as);
        return gs <= Ys || vs <= bs ? Ms : {
          left: Ys,
          top: bs,
          width: gs - Ys,
          height: vs - bs
        }
      }
    }
    const es = ss => {
      let {
        placer: Ms,
        className: qs
      } = ss;
      const Ps = (0, Ts.useCallback)((ss => {
        Ms.setElement(ss)
      }), [Ms]);
      return (0, fs.jsx)("div", {
        ref: Ps,
        className: As()("PadReticle", qs),
        "aria-hidden": !0
      })
    };
    var hs = qs(10601);
    const Ns = {
      x: 0,
      y: 0,
      visible: !1,
      pressed: !1
    };
    const us = new class {
      constructor() {
        this.state = Ns, this.listeners = new Set
      }
      get() {
        return this.state
      }
      set(ss) {
        if (Ms = this.state, qs = ss, (Ms.visible || qs.visible) && (Ms.visible !== qs.visible || Ms.x !== qs.x || Ms.y !== qs.y || Ms.pressed !== qs.pressed)) {
          var Ms, qs;
          this.state = ss;
          for (const Ms of this.listeners) Ms(ss)
        }
      }
      hide() {
        this.set(Ns)
      }
      subscribe(ss) {
        return this.listeners.add(ss), () => {
          this.listeners.delete(ss)
        }
      }
    };
    var Vs = qs(10615);
    const ws = (ss, Ms) => {
        let {
          kind: qs,
          holding: Ps,
          hasPress: as,
          hasBack: Ys,
          slotHasItem: bs
        } = Ms;
        switch (ss) {
          case "primary":
            return "slot" === qs ? "slotPrimary" : "recipe" === qs || "button" === qs ? as ? "pressPrimary" : "click" : "textField" === qs ? "openKeyboard" : null;
          case "secondary":
            return "slot" === qs ? "slotSecondary" : "button" !== qs && "recipe" !== qs || !as ? null : "pressSecondary";
          case "quickMove":
            return "slot" === qs && bs ? "slotQuickMove" : null;
          case "hotbarSwap":
            return "slot" === qs && bs && !Ps ? "hotbarPick" : null;
          case "openButton":
            return "close";
          case "back":
            return Ps ? "cancel" : Ys ? "pressBack" : "close"
        }
      },
      rs = ss => {
        const Ms = [];
        if (ss.hotbarPicking) return Ms.push({
          actions: ["inventoryPrimary", "inventoryHotbarSwap"],
          labelKey: "inventorySwapHere"
        }), Ms.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryCancel"
        }), Ms;
        if (ss.holding) "slot" === ss.kind ? (Ms.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryPlace"
        }), Ms.push({
          actions: ["inventorySecondary"],
          labelKey: "inventoryPlaceOne"
        })) : "textField" === ss.kind && Ms.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryType"
        }), Ms.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryPutBack"
        }), Ms.push({
          actions: ["inventoryDrop"],
          labelKey: "inventoryDrop"
        }), ss.openButtonCloses && Ms.push({
          actions: ["inventory"],
          labelKey: "inventoryClose"
        });
        else {
          var qs;
          "slot" === ss.kind && ss.slotHasItem ? (Ms.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryTake"
          }), Ms.push({
            actions: ["inventorySecondary"],
            labelKey: "inventoryTakeHalf"
          }), Ms.push({
            actions: ["inventoryQuickMove"],
            labelKey: ss.quickMoveToHotbar ? "inventoryToHotbar" : "inventoryQuickMove"
          }), Ms.push({
            actions: ["inventoryHotbarSwap"],
            labelKey: "inventoryHotbarSwap"
          }), Ms.push({
            actions: ["inventoryDrop"],
            labelKey: "inventoryDrop"
          })) : "button" !== ss.kind && "recipe" !== ss.kind || !ss.pressHints ? "button" === ss.kind || "recipe" === ss.kind ? Ms.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventorySelect"
          }) : "textField" === ss.kind && Ms.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryType"
          }) : (ss.pressHints.primary && Ms.push({
            actions: ["inventoryPrimary"],
            labelKey: ss.pressHints.primary
          }), ss.pressHints.secondary && Ms.push({
            actions: ["inventorySecondary"],
            labelKey: ss.pressHints.secondary
          }));
          const Ps = null === (qs = ss.pressHints) || void 0 === qs ? void 0 : qs.back;
          Ps && Ms.push({
            actions: ["inventoryClose"],
            labelKey: Ps
          });
          const as = [];
          ss.openButtonCloses && as.push("inventory"), Ps || as.push("inventoryClose"), as.length > 0 && Ms.push({
            actions: as,
            labelKey: "inventoryClose"
          })
        }
        return Ms.push({
          actions: ["inventoryPanelPrevious", "inventoryPanelNext"],
          labelKey: "inventoryPanels"
        }), ss.hasCategories ? Ms.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryCategory"
        }) : ss.hasList && Ms.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryPage"
        }), Ms
      };
    var ms = qs(10624),
      sM = qs(3748);
    class MM {
      constructor(ss) {
        this.probes = ss, this.byContainer = new Map, this.byParent = new Map
      }
      find(ss, Ms) {
        const qs = ps(ss, "y", Ms);
        if (!qs) return null;
        let Ps = this.byContainer.get(qs);
        return Ps || (this.probes.push({
          element: qs,
          rect: YM(qs.getBoundingClientRect())
        }), Ps = {
          container: qs,
          box: xs(qs),
          group: aM(qs)
        }, this.byContainer.set(qs, Ps)), Ps
      }
      findForParent(ss, Ms) {
        let qs = this.byParent.get(ss);
        return void 0 === qs && (qs = this.find(ss, Ms), this.byParent.set(ss, qs)), qs
      }
    }
    const qM = new WeakMap;
    let PM = 0;
    const aM = ss => {
        let Ms = qM.get(ss);
        return Ms || (Ms = "el:" + PM++, qM.set(ss, Ms)), Ms
      },
      YM = ss => ({
        left: ss.left,
        top: ss.top,
        width: ss.width,
        height: ss.height
      }),
      bM = ss => ss.width > 0 && ss.height > 0,
      gM = (ss, Ms) => bM(ss) && ss.left + ss.width > 0 && ss.top + ss.height > 0 && ss.left < Ms.width && ss.top < Ms.height,
      vM = (ss, Ms, qs) => {
        const Ps = ss.top + ss.height / 2;
        return gM(ss, Ms) && (!qs || Ps >= qs.top && Ps <= qs.bottom)
      },
      FM = ss => ({
        x: ss.left + ss.width / 2,
        y: ss.top + ss.height / 2
      }),
      zM = (ss, Ms, qs) => ss < 0 ? qs >= 0 ? 0 : Ms - 1 : ((ss + qs) % Ms + Ms) % Ms,
      XM = ss => "Left" === ss || "Right" === ss,
      dM = (ss, Ms, qs) => {
        const Ps = XM(qs),
          as = Ps ? ss.top : ss.left,
          Ys = Ps ? ss.height : ss.width,
          bs = Ps ? Ms.top : Ms.left,
          gs = Ps ? Ms.height : Ms.width,
          vs = Math.max(0, Math.max(bs - (as + Ys), as - (bs + gs)));
        return Ys > 1.5 * gs ? {
          gap: vs,
          offset: Math.max(0, bs - as) + .1 * Math.max(0, as - bs)
        } : {
          gap: vs,
          offset: Math.abs(bs + gs / 2 - (as + Ys / 2))
        }
      },
      oM = (ss, Ms, qs) => {
        const Ps = ((ss, Ms, qs) => {
          const Ps = FM(ss),
            as = FM(Ms),
            Ys = XM(qs) ? Math.min(ss.width, Ms.width) / 4 : Math.min(ss.height, Ms.height) / 4;
          switch (qs) {
            case "Right":
              return as.x - Ps.x >= Ys ? Math.max(0, Ms.left - (ss.left + ss.width)) : null;
            case "Left":
              return Ps.x - as.x >= Ys ? Math.max(0, ss.left - (Ms.left + Ms.width)) : null;
            case "Down":
              return as.y - Ps.y >= Ys ? Math.max(0, Ms.top - (ss.top + ss.height)) : null;
            case "Up":
              return Ps.y - as.y >= Ys ? Math.max(0, ss.top - (Ms.top + Ms.height)) : null
          }
        })(ss, Ms, qs);
        if (null === Ps) return null;
        const as = dM(ss, Ms, qs);
        return Ps + 3 * as.gap + .5 * as.offset
      },
      BM = (ss, Ms) => Ms.visible || null !== Ms.scrollGroup && Ms.scrollGroup === ss.scrollGroup,
      OM = (ss, Ms, qs, Ps) => {
        let as = null,
          Ys = 1 / 0;
        for (const bs of Ms) {
          if (bs.key === ss.key || !BM(ss, bs) || !Ps(bs)) continue;
          const Ms = oM(ss.rect, bs.rect, qs);
          null !== Ms && Ms < Ys && (as = bs, Ys = Ms)
        }
        return as
      },
      JM = (ss, Ms, qs) => {
        const Ps = OM(ss, Ms, qs, (() => !0));
        if (!Ps || XM(qs) || null === ss.scrollGroup || Ps.scrollGroup === ss.scrollGroup) return Ps;
        const as = OM(ss, Ms, qs, (Ms => 0 === dM(ss.rect, Ms.rect, qs).gap));
        return null !== as && void 0 !== as ? as : Ps
      },
      iM = (ss, Ms, qs) => {
        let Ps = null,
          as = 1 / 0;
        for (const Ys of Ms) {
          if (!Ys.visible || qs && !qs(Ys)) continue;
          const Ms = FM(Ys.rect),
            bs = Math.hypot(Ms.x - ss.x, Ms.y - ss.y);
          bs < as && (Ps = Ys, as = bs)
        }
        return Ps
      },
      DM = ss => {
        const {
          rect: Ms,
          clip: qs
        } = ss;
        if (!qs) return Ms;
        const Ps = Math.max(Ms.left, qs.left),
          as = Math.max(Ms.top, qs.top);
        return {
          left: Ps,
          top: as,
          width: Math.min(Ms.left + Ms.width, qs.left + qs.width) - Ps,
          height: Math.min(Ms.top + Ms.height, qs.top + qs.height) - as
        }
      },
      tM = (ss, Ms) => Ms.x >= ss.left && Ms.x < ss.left + ss.width && Ms.y >= ss.top && Ms.y < ss.top + ss.height,
      GM = (ss, Ms) => {
        let qs = null,
          Ps = 1 / 0;
        for (const as of Ms) {
          const Ms = DM(as);
          (as.visible || as.clip) && tM(Ms, ss) && (Ms.width * Ms.height < Ps && (qs = as, Ps = Ms.width * Ms.height))
        }
        return qs
      },
      ZM = ss => {
        let Ms = null;
        for (const qs of ss) {
          if (!qs.visible) continue;
          if (!Ms) {
            Ms = qs;
            continue
          }
          const ss = Math.min(Ms.rect.height, qs.rect.height) / 2,
            Ps = qs.rect.top - Ms.rect.top;
          (Ps < -ss || Math.abs(Ps) <= ss && qs.rect.left < Ms.rect.left) && (Ms = qs)
        }
        return Ms
      },
      UM = (ss, Ms, qs, Ps, as) => {
        const Ys = as % Ms,
          bs = Math.floor(as / Ms);
        return {
          left: ss.left + Ys * qs,
          top: ss.top + bs * Ps,
          width: ss.width,
          height: ss.height
        }
      },
      QM = ".EntireInventoryWrapper .Inventory, .HotBarGameItemsContainer",
      WM = ".LazyLoadedItemWrapper",
      EM = ["[data-inven-idx]", "[data-recipe-key]", "[role=button]", "button", "input:not([type=hidden])", "textarea", ".CreativeCategoryTab", ".CreativeCategoryDropdownButton", ".CreativeCategoryDropdownOption", "[data-craft-ingredient]"].join(","),
      cM = [
        ["hotbar", ".HotBarGameItemsContainer"],
        ["gameButtons", ".ClientGameInventoryButtons"],
        ["categories", ".CreativeCategoryRail"],
        ["recipe", ".CraftableInfo"],
        ["armour", ".ArmourItemSlots"],
        ["main", ".InvenBodyRight"],
        ["left", ".InvenLeftSide"]
      ],
      SM = ["gameButtons", "categories", "left", "recipe", "armour", "main", "hotbar"],
      pM = ss => ss.hasAttribute("data-inven-idx") ? "slot" : ss.hasAttribute("data-recipe-key") ? "recipe" : ss.hasAttribute("data-craft-ingredient") || (0, sM.s)(ss) ? "info" : (0, hs.S)(ss) ? "textField" : "button",
      HM = (ss, Ms) => "slot" === Ms ? Number(ss.getAttribute("data-inven-idx")) : null,
      KM = ss => ss.matches(WM) ? ss.querySelector(EM) : ss,
      nM = ss => {
        var Ms, qs;
        return {
          element: ss,
          recipe: null !== (Ms = ss && (null === (qs = KM(ss)) || void 0 === qs ? void 0 : qs.getAttribute("data-recipe-key"))) && void 0 !== Ms ? Ms : null
        }
      },
      IM = ss => {
        const Ms = KM(ss);
        if (!Ms) return {
          kind: "pending",
          idx: null
        };
        const qs = pM(Ms);
        return {
          kind: qs,
          idx: HM(Ms, qs)
        }
      },
      kM = ss => {
        const Ms = [];
        for (const [qs, Ps] of cM) {
          ss.matches(Ps) && Ms.push([qs, ss]);
          for (const as of ss.querySelectorAll(Ps)) Ms.push([qs, as])
        }
        return Ms
      },
      xM = (ss, Ms) => {
        for (const [qs, Ps] of ss)
          if (Ps.contains(Ms)) return qs;
        return "other"
      },
      LM = (ss, Ms, qs, Ps, as, Ys, bs, gs) => {
        var vs;
        const Fs = ss.children,
          zs = YM(Fs[0].getBoundingClientRect()),
          Xs = [{
            element: Fs[0],
            rect: zs
          }];
        if (Ys.push(Xs[0]), 0 === zs.width || 0 === zs.height) return;
        let ds = 1;
        for (; ds < Fs.length && Math.abs(Fs[ds].getBoundingClientRect().top - zs.top) < 1;) ds++;
        const os = ss => {
            const Ms = {
              element: Fs[ss],
              rect: YM(Fs[ss].getBoundingClientRect())
            };
            return Ys.push(Ms), Xs.push(Ms), Ms.rect
          },
          Bs = ds > 1 ? os(1).left - zs.left : zs.width,
          Os = Fs.length > ds ? os(ds).top - zs.top : zs.height,
          is = bs.find(ss, Ms);
        let Ds = null;
        if (is) {
          var ts;
          const {
            container: ss,
            box: Ms
          } = is;
          Ds = null !== (ts = gs.get(ss)) && void 0 !== ts ? ts : null, Ds || (Ds = {
            top: ss.scrollTop,
            left: ss.scrollLeft,
            box: Ms,
            viewport: Ps,
            targets: [],
            probes: [],
            holdsOthers: !1
          }, gs.set(ss, Ds)), Ds.probes.push(...Xs)
        }
        const Gs = as.length;
        for (let Ws = 0; Ws < Fs.length; Ws++) {
          var Zs, Us, Qs;
          const ss = Fs[Ws],
            Ms = UM(zs, ds, Bs, Os, Ws),
            Ys = ss.firstElementChild ? ss.querySelector(EM) : null,
            bs = Ys ? pM(Ys) : "pending";
          as.push({
            key: aM(ss),
            rect: Ms,
            panel: qs,
            scrollGroup: null !== (Zs = null === is || void 0 === is ? void 0 : is.group) && void 0 !== Zs ? Zs : null,
            visible: vM(Ms, Ps, null === is || void 0 === is ? void 0 : is.box),
            clip: null !== (Us = null === is || void 0 === is ? void 0 : is.box) && void 0 !== Us ? Us : null,
            element: ss,
            kind: bs,
            idx: Ys ? HM(Ys, bs) : null,
            scrollContainer: null !== (Qs = null === is || void 0 === is ? void 0 : is.container) && void 0 !== Qs ? Qs : null
          })
        }
        null === (vs = Ds) || void 0 === vs || vs.targets.push(...as.slice(Gs))
      },
      TM = ss => ss instanceof Element && null !== ss.closest(WM),
      lM = ss => null !== ss.scrollContainer && TM(ss.element);
    class AM {
      constructor() {
        this.latched = null, this.presses = 0
      }
      press(ss, Ms, qs, Ps) {
        this.latched = {
          source: ss,
          focusKey: Ms,
          sinceMs: qs,
          hold: {
            id: ++this.presses,
            holdMs: Ps
          }
        }
      }
      update(ss, Ms, qs) {
        const Ps = this.latched;
        return Ps ? ss && Ms === Ps.focusKey ? qs - Ps.sinceMs < Ps.hold.holdMs ? null : (this.latched = null, Ps.source) : (this.latched = null, null) : null
      }
      getHold() {
        var ss, Ms;
        return null !== (ss = null === (Ms = this.latched) || void 0 === Ms ? void 0 : Ms.hold) && void 0 !== ss ? ss : null
      }
      reset() {
        this.latched = null
      }
    }
    var fM = qs(10629);
    const RM = {
        kind: "none"
      },
      yM = ss => ({
        x: ss.clientX,
        y: ss.clientY
      }),
      CM = () => 2 * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
    class eM {
      constructor() {
        this.hovered = RM, this.signature = "", this.holding = !1, this.lastPoint = {
          clientX: 0,
          clientY: 0
        }
      }
      sync(ss, Ms, qs, Ps, as) {
        const Ys = null !== Ms ? {
            kind: "slot",
            idx: Ms
          } : qs ? {
            kind: "element",
            element: qs
          } : RM,
          bs = `${as}|${Math.round(Ps.clientX)},${Math.round(Ps.clientY)}`,
          gs = (vs = this.hovered, Fs = Ys, "slot" === vs.kind && "slot" === Fs.kind ? vs.idx === Fs.idx : "element" === vs.kind && "element" === Fs.kind ? vs.element === Fs.element : vs.kind === Fs.kind);
        var vs, Fs;
        if (gs && bs === this.signature) return;
        const zs = !gs || as !== this.holding || "" === this.signature;
        this.signature = bs, this.holding = as, this.lastPoint = Ps;
        const Xs = this.hovered;
        if (this.hovered = Ys, "slot" === Ys.kind) return this.leaveElement(Xs, null, Ps), void(zs ? ss.hover(Ys.idx, Ps) : ss.moveTo(Ps));
        if (gs) return void("element" === Ys.kind ? (0, hs.l)(Ys.element, Ys.element, yM(Ps)) : ss.hover(null, Ps));
        ss.hover(null, Ps);
        const ds = "element" === Ys.kind ? Ys.element : null;
        "element" === Xs.kind ? (0, hs.l)(Xs.element, ds, yM(Ps)) : ds && (0, hs.l)(null, ds, yM(Ps))
      }
      invalidate() {
        this.signature = ""
      }
      clear(ss) {
        const Ms = this.hovered;
        this.hovered = RM, this.signature = "", "none" !== Ms.kind && (this.leaveElement(Ms, null, this.lastPoint), ss && "slot" === Ms.kind && ss.hover(null, this.lastPoint))
      }
      leaveElement(ss, Ms, qs) {
        "element" === ss.kind && (0, hs.l)(ss.element, Ms, yM(qs))
      }
    }
    class hM {
      constructor() {
        this.lastTiltedMs = -1 / 0
      }
      update(ss, Ms) {
        Ws(ss) && (this.lastTiltedMs = Ms)
      }
      allowsClick(ss) {
        return ss - this.lastTiltedMs > 150
      }
    }
    class NM {
      constructor() {
        this.remainder = 0, this.container = null
      }
      isScrolling(ss) {
        return 0 !== (0, Bs.m)(ss, .2).y
      }
      step(ss, Ms, qs) {
        ss !== this.container && (this.container = ss, this.remainder = 0);
        const Ps = Es(Ms, qs).y;
        if (0 === Ps) return this.remainder = 0, !1;
        const as = this.remainder + Ps,
          Ys = Math.trunc(as);
        if (this.remainder = as - Ys, 0 === Ys) return !1;
        const bs = ss.scrollTop;
        return ss.scrollTop = bs + Ys, ss.scrollTop !== bs
      }
      current() {
        var ss;
        return null !== (ss = this.container) && void 0 !== ss && ss.isConnected ? this.container : null
      }
      reset() {
        this.remainder = 0, this.container = null
      }
    }
    var uM = qs(10634);
    const VM = "[data-pad-inventory-default]",
      wM = ".HotBarGameItemsContainer .InvenItem.Selected",
      rM = {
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
      jM = [
        ["primary", "inventoryPrimary"],
        ["secondary", "inventorySecondary"],
        ["quickMove", "inventoryQuickMove"],
        ["hotbarSwap", "inventoryHotbarSwap"],
        ["back", "inventoryClose"],
        ["openButton", "inventory"]
      ],
      mM = ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryHotbarSwap", "inventoryClose", "inventoryDrop"],
      sq = ["inventoryPanelPrevious", "inventoryPanelNext", "menuPageUp", "menuPageDown"],
      Mq = [...mM, ...sq],
      qq = () => {
        return ss = (0, zs.j)("inventory"), !Mq.map(zs.j).includes(ss) && !(0, Bs.N)(ss);
        var ss
      },
      Pq = new Set(["slotPrimary", "slotSecondary", "slotQuickMove", "pressPrimary", "pressSecondary", "openKeyboard"]),
      aq = (ss, Ms) => {
        const qs = !(null === Ms || void 0 === Ms || !Ms.isHolding());
        return function(ss, Ms) {
          const qs = ss.find((ss => ss.visible && Ms(ss)));
          if (qs) return qs;
          for (var Ps = arguments.length, as = new Array(Ps > 2 ? Ps - 2 : 0), Ys = 2; Ys < Ps; Ys++) as[Ys - 2] = arguments[Ys];
          for (const bs of as) {
            const Ms = ZM(ss.filter(bs));
            if (Ms) return Ms
          }
          return ZM(ss)
        }(ss, (ss => {
          const {
            element: Ms
          } = ss;
          return Ms.matches(VM) || null !== Ms.querySelector(VM) || Ms.matches(wM)
        }), (ss => "slot" === ss.kind ? qs || null !== ss.idx && !(null === Ms || void 0 === Ms || !Ms.hasItemAt(ss.idx)) : "recipe" === ss.kind || "pending" === ss.kind), (ss => "slot" === ss.kind || "button" === ss.kind))
      };
    class Yq {
      constructor() {
        this.set = null, this.observer = new MutationObserver((ss => {
          ss.some((ss => !TM(ss.target))) && (this.set = null)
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
              Ms = [];
            let qs = !1;
            const Ps = {
                width: window.innerWidth,
                height: window.innerHeight
              },
              as = new Map,
              Ys = new MM(Ms);
            for (const Xs of document.querySelectorAll(QM)) {
              const zs = kM(Xs);
              qs ||= null !== Xs.querySelector(".CreativeCategoryTab");
              for (const qs of Xs.querySelectorAll(`${WM}:first-child`)) {
                const bs = qs.parentElement;
                LM(bs, Xs, xM(zs, bs), Ps, ss, Ms, Ys, as)
              }
              for (const qs of Xs.querySelectorAll(EM)) {
                var bs, gs, vs, Fs;
                if (qs.closest(WM) || qs.closest("[data-pad-ignore]")) continue;
                const ds = null === (bs = qs.parentElement) || void 0 === bs ? void 0 : bs.closest(EM);
                if (ds && Xs.contains(ds)) continue;
                const os = pM(qs),
                  Bs = HM(qs, os);
                if (-1 === Bs) continue;
                const Os = YM(qs.getBoundingClientRect());
                Ms.push({
                  element: qs,
                  rect: Os
                });
                const is = Ys.findForParent(qs.parentElement, Xs),
                  Ds = is && !as.has(is.container) ? is : null;
                (Ds ? bM(Os) : gM(Os, Ps)) && ss.push({
                  key: aM(qs),
                  rect: Os,
                  panel: xM(zs, qs),
                  scrollGroup: null !== (gs = null === Ds || void 0 === Ds ? void 0 : Ds.group) && void 0 !== gs ? gs : null,
                  visible: vM(Os, Ps, null === Ds || void 0 === Ds ? void 0 : Ds.box),
                  clip: null !== (vs = null === Ds || void 0 === Ds ? void 0 : Ds.box) && void 0 !== vs ? vs : null,
                  element: qs,
                  kind: os,
                  idx: Bs,
                  scrollContainer: null !== (Fs = null === Ds || void 0 === Ds ? void 0 : Ds.container) && void 0 !== Fs ? Fs : null
                })
              }
            }
            for (const [Xs, ds] of as) ds.holdsOthers = Ms.some((ss => ss.element !== Xs && Xs.contains(ss.element) && !ss.element.closest(WM)));
            const zs = new Map;
            for (const Xs of ss) zs.set(Xs.element, Xs);
            return {
              targets: ss,
              byElement: zs,
              hasCategories: qs,
              probes: Ms,
              scrollers: as
            }
          })(), this.observer.disconnect();
          for (const ss of document.querySelectorAll(QM)) this.observer.observe(ss, {
            childList: !0,
            subtree: !0,
            attributes: !0,
            attributeFilter: ["class", "disabled", "aria-disabled", "tabindex", "data-inven-idx"]
          })
        }
        return this.set
      }
      scrolled(ss) {
        !this.set || ss instanceof Element && ((ss, Ms) => {
          const qs = ss.scrollers.get(Ms);
          if (!qs || qs.holdsOthers || Ms.scrollLeft !== qs.left) return !1;
          const Ps = Ms.scrollTop - qs.top;
          if (0 === Ps) return !0;
          qs.top = Ms.scrollTop;
          for (const as of qs.probes) as.rect.top -= Ps;
          for (const as of qs.targets) as.rect.top -= Ps, as.visible = vM(as.rect, qs.viewport, qs.box);
          return !0
        })(this.set, ss) || (this.set = null)
      }
      revalidate() {
        this.set && this.set.probes.some((ss => {
          return Ms = ss.rect, qs = ss.element.getBoundingClientRect(), !(Ms.left === qs.left && Ms.top === qs.top && Ms.width === qs.width && Ms.height === qs.height);
          var Ms, qs
        })) && (this.set = null)
      }
      disconnect() {
        this.observer.disconnect(), this.set = null
      }
    }
    const bq = new class {
        constructor() {
          this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(Bs.G.map((ss => [ss, (0, Os.e)(Bs.J)]))), this.stickRepeat = new Bs.e((0, Os.e)(Bs.lb)), this.pageUpTimer = (0, Os.e)(Bs.eb), this.pageDownTimer = (0, Os.e)(Bs.eb), this.stickGate = new Us, this.pointer = null, this.activePress = null, this.dropLatch = new AM, this.scroller = new NM, this.scrollStickClick = new hM, this.hover = new eM, this.lastRealPointer = null, this.placeAfterCategory = null, this.hotbarPick = null, this.ring = new Cs, this.targets = new Yq, this.hasCategories = !1, this.wasShowing = !1, this.state = fM.d, this.isActive = () => (0, ms.f)(), this.isShowing = () => "inventory" === Xs.d.getActiveConsumerName() && (0, os.i)(), this.getState = () => this.state, this.isSteppingSlots = () => this.isShowing() && null === this.pointer, this.onDeactivate = () => {
            this.endInteraction((0, ms.d)()), (0, ms.f)() || this.forgetSurface()
          }, this.forgetSurface = () => {
            var ss;
            this.reopenSlotIdx = null !== (ss = this.focused ? IM(this.focused).idx : null) && void 0 !== ss ? ss : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, ms.q)(), this.panelMemory.clear(), this.targets.disconnect()
          }, this.onFrame = ss => {
            (0, gs.unstable_batchedUpdates)((() => {
              this.frame(ss)
            }))
          }, this.shouldBlockRealPointer = ss => ss.isTrusted && !(0, Ds.t)(ss) && this.isShowing(), this.noteRealPointer = ss => {
            ss instanceof MouseEvent && ss.isTrusted && !(0, Ds.t)(ss) && (this.lastRealPointer ??= {
              x: 0,
              y: 0
            }, this.lastRealPointer.x = ss.clientX, this.lastRealPointer.y = ss.clientY)
          }, this.wakePressActs = ss => {
            var Ms;
            return ss === (0, zs.j)("inventoryClose") ? !(null !== (Ms = (0, ms.d)()) && void 0 !== Ms && Ms.isHolding()) : !(ss !== (0, zs.j)("inventory") || !qq()) || ((0, Bs.N)(ss) ? this.isNavButton(ss) : sq.some((Ms => (0, zs.j)(Ms) === ss)))
          }
        }
        frame(ss) {
          var Ms, qs, Ps, as, Ys;
          const bs = (0, ms.d)();
          if (!(0, os.i)()) return void(this.wasShowing && (this.endInteraction(bs), this.rehoverRealPointer()));
          this.wasShowing = !0, this.applyFocusRequest(), ss.wokeDevice && this.focusWakePointer(!(null === bs || void 0 === bs || !bs.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, ds.k)().inventoryNavigation || this.pointer || this.engagePointer();
          const gs = performance.now();
          this.handleNavigation(ss, gs), this.handlePanels(ss), this.handlePaging(ss, gs), this.handleScroll(ss), this.handleButtons(ss, gs, bs), this.applyFocusRequest(), this.pointer && this.hoverAtPointer();
          const vs = this.ensureFocus(),
            Fs = this.focusContext(bs);
          this.ring.show(vs);
          const Xs = "slot" === Fs.kind ? Fs.idx : null,
            Bs = null !== (Ms = null === (qs = Fs.actionElement) || void 0 === qs ? void 0 : qs.querySelector(".DoCraftItem")) && void 0 !== Ms ? Ms : Fs.actionElement;
          this.pointer ? (this.hover.sync(bs, Xs, Bs, ((ss, Ms) => {
            const qs = Ms ? CM() : 0;
            return {
              clientX: ss.x - qs,
              clientY: ss.y - qs
            }
          })(this.pointer, Fs.holding), Fs.holding), us.set({
            x: this.pointer.x,
            y: this.pointer.y,
            visible: !0,
            pressed: ss.isHeld((0, zs.j)("inventoryPrimary"))
          })) : vs && this.focused && this.hover.sync(bs, Xs, Bs, ((ss, Ms) => {
            if (!Ms) return {
              clientX: ss.left + ss.width - 10,
              clientY: ss.top + ss.height / 2 - 10
            };
            const qs = CM();
            return {
              clientX: ss.left + ss.width / 2 - qs,
              clientY: ss.top + ss.height / 2 - qs
            }
          })(vs, Fs.holding), Fs.holding), this.publishState({
            showing: !0,
            kind: Fs.kind,
            holding: Fs.holding,
            slotHasItem: Fs.slotHasItem,
            pressHints: null !== (Ps = null === (as = Fs.press) || void 0 === as ? void 0 : as.hints) && void 0 !== Ps ? Ps : null,
            hasCategories: this.hasCategories,
            hasList: !!this.focusTarget && lM(this.focusTarget),
            openButtonCloses: qq(),
            steppingSlots: null === this.pointer,
            quickMoveToHotbar: "slot" === Fs.kind && !(null === (Ys = Fs.actionElement) || void 0 === Ys || !Ys.closest(".CreativeItemSlots")),
            dropStackHold: this.dropLatch.getHold(),
            hotbarPicking: null !== this.hotbarPick
          })
        }
        focusWakePointer(ss) {
          var Ms;
          const qs = (0, os.c)();
          if (!qs) return;
          this.targets.revalidate();
          const Ps = this.getTargets().targets;
          this.setFocus(null !== (Ms = GM(qs, Ps)) && void 0 !== Ms ? Ms : ss ? iM(qs, Ps, (ss => {
            let {
              rect: Ms
            } = ss;
            const Ps = Math.max(Ms.left - qs.x, 0, qs.x - (Ms.left + Ms.width)),
              as = Math.max(Ms.top - qs.y, 0, qs.y - (Ms.top + Ms.height));
            return Math.hypot(Ps, as) <= Math.min(Ms.width, Ms.height) / 2
          })) : null, !1), "cursor" === (0, ds.k)().inventoryNavigation && (this.pointer = {
            x: qs.x,
            y: qs.y,
            speedRamp: 0
          })
        }
        rehoverRealPointer() {
          const ss = this.lastRealPointer;
          if (!ss || "keyboardMouse" !== vs.d.get("activeInputDevice")) return;
          const Ms = document.elementFromPoint(ss.x, ss.y);
          Ms && (0, hs.l)(null, Ms, ss)
        }
        endInteraction(ss) {
          this.wasShowing = !1, this.hotbarPick = null, this.releasePress(), this.dropLatch.reset(), this.scroller.reset();
          for (const Ms of this.dpadTimers.values()) Ms.reset();
          this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(ss), this.ring.hide(), this.releasePointer(), this.publishState(fM.d)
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
          if (null === ss || void 0 === ss || !ss.isConnected || !ss.closest(QM)) return null;
          const Ms = ss.getBoundingClientRect();
          return Ms.width > 0 && Ms.height > 0 ? {
            left: Ms.left,
            top: Ms.top,
            width: Ms.width,
            height: Ms.height
          } : null
        }
        ensureFocus() {
          const ss = this.readFocusRect();
          if (ss || this.pointer) return ss;
          const {
            targets: Ms,
            byElement: qs
          } = this.getTargets();
          let Ps = null,
            as = !1;
          if (this.lastRect) Ps = iM(FM(this.lastRect), Ms);
          else {
            var Ys, bs;
            const ss = ((ss, Ms) => {
                const qs = document.querySelector(".EntireInventoryWrapper [data-pad-inventory-start]");
                return qs ? aq(ss.filter((ss => qs.contains(ss.element))), Ms) : null
              })(Ms, (0, ms.d)()),
              gs = Ms.find((ss => null !== ss.idx && ss.idx === this.reopenSlotIdx)),
              vs = document.querySelector(wM);
            as = null !== ss || void 0 !== gs, Ps = null !== (Ys = null !== (bs = null !== ss && void 0 !== ss ? ss : gs) && void 0 !== bs ? bs : vs && qs.get(vs)) && void 0 !== Ys ? Ys : ZM(Ms)
          }
          return this.setFocus(Ps, as), this.lastRect
        }
        setFocus(ss) {
          let Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          ss && (this.focused = ss.element, this.focusTarget = ss, this.panelMemory.set(ss.panel, ss.element), Ms && ss.scrollContainer && ((ss, Ms) => {
            const qs = ss.getBoundingClientRect(),
              Ps = xs(Ms),
              as = Ms.scrollTop;
            return qs.top < Ps.top ? Ms.scrollTop -= Ps.top - qs.top : qs.bottom > Ps.bottom && (Ms.scrollTop += qs.bottom - Ps.bottom), Ms.scrollTop !== as
          })(ss.element, ss.scrollContainer) && this.targets.invalidate(), this.lastRect = this.readFocusRect(), this.followFocusJump())
        }
        followFocusJump() {
          if (this.pointer)
            if ("cursor" === (0, ds.k)().inventoryNavigation) {
              if (this.lastRect) {
                const ss = FM(this.lastRect);
                this.pointer = {
                  x: ss.x,
                  y: ss.y,
                  speedRamp: 0
                }
              }
            } else this.releasePointer()
        }
        engagePointer() {
          const ss = this.lastRect ? FM(this.lastRect) : {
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
          this.pointer = null, us.hide()
        }
        hoverAtPointer() {
          var ss;
          const Ms = GM(this.pointer, this.getTargets().targets);
          this.focusTarget = Ms, (null === Ms || void 0 === Ms ? void 0 : Ms.element) !== this.focused && (this.focused = null !== (ss = null === Ms || void 0 === Ms ? void 0 : Ms.element) && void 0 !== ss ? ss : null, Ms && (this.panelMemory.set(Ms.panel, Ms.element), this.lastRect = this.readFocusRect()))
        }
        moveCursor(ss, Ms) {
          const qs = this.focusTarget,
            Ps = qs && (0, ds.k)().cursorMagnetism ? FM(DM(qs)) : null;
          this.pointer = Qs(this.pointer, {
            stick: ss.leftStick,
            moveDeadzone: (0, ds.k)().moveDeadzone,
            dpad: Ms,
            dtMs: ss.dtMs,
            cursorSpeedPercent: (0, ds.k)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: {
              overInteractive: !1,
              magnetTarget: Ps
            }
          })
        }
        move(ss) {
          this.targets.revalidate();
          const Ms = this.currentTarget();
          Ms && this.setFocus(JM(Ms, this.getTargets().targets, ss))
        }
        step(ss) {
          const Ms = this.pointer;
          if (Ms && (this.releasePointer(), !this.focused)) return this.targets.revalidate(), void this.setFocus(((ss, Ms, qs) => {
            var Ps;
            const as = {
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
            return null !== (Ps = JM(as, Ms, qs)) && void 0 !== Ps ? Ps : iM(ss, Ms)
          })(Ms, this.getTargets().targets, ss));
          this.move(ss)
        }
        isNavButton(ss) {
          return !mM.some((Ms => (0, zs.j)(Ms) === ss)) && !(ss === (0, zs.j)("inventory") && qq())
        }
        handleNavigation(ss, Ms) {
          const qs = (0, ds.k)().inventoryNavigation,
            Ps = {
              x: 0,
              y: 0
            };
          let as = null;
          for (const vs of Bs.G) {
            const Ys = this.isNavButton(vs) && ss.isHeld(vs);
            Ys && (Ps.x += rM[vs].x, Ps.y += rM[vs].y), this.dpadTimers.get(vs).update(Ys, Ms) && "cursor" !== qs && (as ??= vs)
          }
          const Ys = this.stickGate.update(ss.leftStick, (0, ds.k)().moveDeadzone);
          if (as && (this.step(as), this.stickGate.lock()), "slot" !== qs) {
            const Ms = ((ss, Ms, qs, Ps) => "hybrid" !== ss ? "cursor" === ss : !Ps && (Ms || qs))(qs, null !== this.pointer, Ys, null !== as);
            return Ms && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(ss, "cursor" === qs ? Ps : {
              x: 0,
              y: 0
            }))
          }
          const bs = (0, Bs.m)(ss.leftStick, (0, ds.k)().moveDeadzone),
            gs = this.stickRepeat.update(Ys ? (0, Bs.ob)(bs) : null, Ms);
          gs && this.move(gs)
        }
        applyCategoryPlace() {
          const ss = this.placeAfterCategory;
          if (!ss) return;
          this.placeAfterCategory = null, this.targets.invalidate();
          const Ms = iM(FM(ss.rect), this.getTargets().targets, (Ms => Ms.scrollGroup === ss.scrollGroup));
          this.setFocus(Ms, !1)
        }
        applyFocusRequest() {
          const ss = (0, ms.q)();
          ss && (this.targets.invalidate(), this.setFocus((0, ms.b)(this.getTargets().targets, ss)))
        }
        handlePanels(ss) {
          var Ms, qs, Ps;
          const as = ss.wasPressed((0, zs.j)("inventoryPanelPrevious")),
            Ys = ss.wasPressed((0, zs.j)("inventoryPanelNext"));
          if (!as && !Ys) return;
          const {
            targets: bs
          } = this.getTargets(), gs = (vs = ((ss, Ms) => {
            const qs = [];
            for (const as of ss) as.visible && !qs.includes(as.panel) && qs.push(as.panel);
            const Ps = ss => {
              const Ps = Ms.indexOf(ss);
              return -1 === Ps ? Ms.length + qs.indexOf(ss) : Ps
            };
            return qs.sort(((ss, Ms) => Ps(ss) - Ps(Ms)))
          })(bs, SM), Fs = null !== (Ms = null === (qs = this.focusTarget) || void 0 === qs ? void 0 : qs.panel) && void 0 !== Ms ? Ms : null, Xs = Ys ? 1 : -1, 0 === vs.length ? null : vs[zM(null === Fs ? -1 : vs.indexOf(Fs), vs.length, Xs)]);
          var vs, Fs, Xs;
          if (null === gs) return;
          const ds = this.panelMemory.get(gs),
            os = bs.filter((ss => ss.panel === gs)),
            Bs = null !== (Ps = os.find((ss => ss.element === ds && ss.visible))) && void 0 !== Ps ? Ps : aq(os, (0, ms.d)());
          this.setFocus(Bs)
        }
        handlePaging(ss, Ms) {
          const qs = (0, zs.j)("menuPageUp"),
            Ps = (0, zs.j)("menuPageDown"),
            as = this.pageUpTimer.update(ss.isHeld(qs), Ms),
            Ys = this.pageDownTimer.update(ss.isHeld(Ps), Ms);
          if (!as && !Ys) return;
          const bs = Ys ? 1 : -1;
          if (!ss.wasPressed(Ys ? Ps : qs) && this.hasCategories) return;
          if ((ss => {
              const Ms = Array.from(document.querySelectorAll(".EntireInventoryWrapper .CreativeCategoryTab"));
              if (0 === Ms.length) return !1;
              const qs = Ms.findIndex((ss => ss.classList.contains("Selected"))),
                Ps = Ms[zM(qs, Ms.length, ss)];
              return (0, hs.k)(Ps, (0, hs.A)(Ps)), !0
            })(bs)) {
            var gs, vs;
            this.targets.invalidate();
            const ss = null !== (gs = null === (vs = this.focusTarget) || void 0 === vs ? void 0 : vs.scrollGroup) && void 0 !== gs ? gs : null,
              Ms = this.readFocusRect();
            return void(this.placeAfterCategory = null !== ss && Ms && !this.pointer ? {
              rect: Ms,
              scrollGroup: ss
            } : null)
          }
          const {
            targets: Fs
          } = this.getTargets(), Xs = this.currentTarget(), ds = Xs && lM(Xs) ? Xs : Fs.find((ss => lM(ss) && ss.visible));
          if (!ds) return;
          const os = ((ss, Ms, qs, Ps) => {
            if (null === ss.scrollGroup) return null;
            const as = FM(ss.rect),
              Ys = as.x,
              bs = as.y + ("Down" === qs ? Ps : -Ps);
            let gs = null,
              vs = 1 / 0;
            for (const Fs of Ms) {
              if (Fs.scrollGroup !== ss.scrollGroup || Fs.key === ss.key) continue;
              const Ms = FM(Fs.rect);
              if ("Down" === qs ? Ms.y <= as.y : Ms.y >= as.y) continue;
              const Ps = Math.hypot(Ms.x - Ys, Ms.y - bs);
              Ps < vs && (gs = Fs, vs = Ps)
            }
            return gs
          })(ds, Fs, bs > 0 ? "Down" : "Up", ds.scrollContainer.clientHeight);
          this.setFocus(null !== os && void 0 !== os ? os : ds)
        }
        handleScroll(ss) {
          var Ms, qs, Ps, as, Ys, bs;
          if (!this.scroller.isScrolling(ss.rightStick)) return void this.scroller.reset();
          const {
            targets: gs
          } = this.getTargets(), vs = this.pointer, Fs = !vs && this.focusTarget && lM(this.focusTarget) ? this.focusTarget.scrollContainer : null, zs = vs && (null === (Ms = gs.find((ss => ss.clip && tM(ss.clip, vs)))) || void 0 === Ms ? void 0 : Ms.scrollContainer), Xs = null !== (qs = null !== (Ps = null !== (as = this.scroller.current()) && void 0 !== as ? as : zs) && void 0 !== Ps ? Ps : Fs) && void 0 !== qs ? qs : null === (Ys = gs.find(lM)) || void 0 === Ys ? void 0 : Ys.scrollContainer;
          if (!Xs || !this.scroller.step(Xs, ss.rightStick, ss.dtMs)) return;
          this.targets.scrolled(Xs);
          const ds = vs || (null === (bs = this.focusTarget) || void 0 === bs ? void 0 : bs.scrollContainer) !== Xs ? null : this.readFocusRect();
          if (!ds) return;
          const os = xs(Xs),
            Bs = FM(ds);
          if (Bs.y < os.top || Bs.y > os.bottom) {
            const ss = this.focusTarget.scrollGroup,
              Ms = iM(Bs, this.getTargets().targets, (Ms => Ms.scrollGroup === ss));
            this.setFocus(Ms, !1)
          }
        }
        focusContext(ss) {
          const {
            kind: Ms,
            idx: qs
          } = this.focused ? IM(this.focused) : {
            kind: null,
            idx: null
          }, Ps = this.focused ? KM(this.focused) : null, as = Ps ? (0, uM.b)(Ps) : null;
          return {
            kind: Ms,
            idx: qs,
            actionElement: Ps,
            press: as,
            hasPress: null !== as,
            hasBack: !(null === as || void 0 === as || !as.back),
            holding: ss.isHolding(),
            slotHasItem: null !== qs && ss.hasItemAt(qs)
          }
        }
        handleButtons(ss, Ms, qs) {
          var Ps, as;
          if (!this.activePress || ss.isHeld(this.activePress.button) && (Ps = this.activePress.target, as = this.focused, null !== Ps.recipe ? nM(as).recipe === Ps.recipe : as === Ps.element) || this.releasePress(), this.scrollStickClick.update(ss.rightStick, Ms), !this.handleHotbarPick(ss, qs)) {
            for (const [Ps, as] of jM) {
              const Ys = (0, zs.j)(as);
              if (!ss.wasPressed(Ys) || "openButton" === Ps && !qq()) continue;
              if ("RS" === Ys && !this.scrollStickClick.allowsClick(Ms)) continue;
              const bs = this.focusContext(qs),
                gs = ws(Ps, bs);
              gs && this.runIntent(gs, bs, Ys, qs)
            }
            this.handleDrop(ss, Ms, qs)
          }
        }
        handleHotbarPick(ss, Ms) {
          const qs = this.hotbarPick;
          if (!qs) return !1;
          const Ps = ss.wasPressed((0, zs.j)("inventoryPrimary")) || ss.wasPressed((0, zs.j)("inventoryHotbarSwap"));
          if (!Ps && !ss.wasPressed((0, zs.j)("inventoryClose")) && !Ms.isHolding()) return !(ss.wasPressed((0, zs.j)("inventory")) && qq());
          const as = this.focusTarget;
          Ps && "hotbar" === (null === as || void 0 === as ? void 0 : as.panel) && null !== as.idx && as.idx !== qs.idx && (Ms.swapWithHotbar(as.idx, qs.idx), this.afterAction()), this.hotbarPick = null;
          const Ys = qs.element.isConnected ? this.getTargets().byElement.get(qs.element) : void 0;
          return Ys && this.setFocus(Ys), !0
        }
        startHotbarPick(ss) {
          var Ms;
          const {
            targets: qs,
            byElement: Ps
          } = this.getTargets(), as = document.querySelector(wM), Ys = null !== (Ms = as && Ps.get(as)) && void 0 !== Ms ? Ms : qs.find((ss => "hotbar" === ss.panel));
          Ys && this.focused && (this.hotbarPick = {
            idx: ss,
            element: this.focused
          }, this.setFocus(Ys))
        }
        focusKey() {
          return this.focused ? aM(this.focused) : null
        }
        handleDrop(ss, Ms, qs) {
          const Ps = (0, zs.j)("inventoryDrop");
          if (ss.wasPressed(Ps)) {
            const ss = (as = this.focusContext(qs)).holding ? {
              kind: "fb"
            } : "slot" === as.kind && as.slotHasItem && null !== as.idx ? {
              kind: "slot",
              idx: as.idx
            } : null;
            return void(ss && (this.dropFrom(ss, !1, qs), this.dropLatch.press(ss, this.focusKey(), Ms, is.d[(0, ds.k)().tapHoldTime].dropStackMs), this.afterAction()))
          }
          var as;
          const Ys = this.dropLatch.update(ss.isHeld(Ps), this.focusKey(), Ms);
          Ys && ((ss, Ms, qs) => "fb" === ss.kind ? Ms : !Ms && qs(ss.idx))(Ys, qs.isHolding(), qs.hasItemAt) && (this.dropFrom(Ys, !0, qs), this.afterAction())
        }
        dropFrom(ss, Ms, qs) {
          "fb" === ss.kind ? qs.dropHeld(Ms, this.slotPoint()) : qs.dropSlot(ss.idx, Ms)
        }
        slotPoint() {
          return this.pointer ? {
            clientX: this.pointer.x,
            clientY: this.pointer.y
          } : this.lastRect ? (ss => {
            const Ms = FM(ss);
            return {
              clientX: Ms.x,
              clientY: Ms.y
            }
          })(this.lastRect) : {
            clientX: 0,
            clientY: 0
          }
        }
        runIntent(ss, Ms, qs, Ps) {
          const as = Ms.idx,
            Ys = Ms.actionElement;
          switch (Ys && Pq.has(ss) && (0, Ds.y)(Ys), ss) {
            case "slotPrimary":
              Ps.primary(as, this.slotPoint());
              break;
            case "slotSecondary":
              Ps.secondary(as, this.slotPoint());
              break;
            case "slotQuickMove":
              Ps.quickMove(as, this.slotPoint());
              break;
            case "hotbarPick":
              this.startHotbarPick(as);
              break;
            case "pressPrimary":
            case "pressSecondary":
              this.startPress(Ms.press, "pressPrimary" === ss ? "primary" : "secondary", qs);
              break;
            case "click":
              (0, hs.k)(Ys, (0, hs.A)(Ys));
              break;
            case "openKeyboard":
              (0, hs.S)(Ys) && (0, hs.O)(Ys);
              break;
            case "pressBack":
              Ms.press.back();
              break;
            case "cancel":
              Ps.cancel();
              break;
            case "close":
              return this.releasePress(), void Ps.close()
          }
          this.afterAction()
        }
        startPress(ss, Ms, qs) {
          this.releasePress(), ss.press(Ms) && (this.activePress = {
            handlers: ss,
            button: qs,
            target: nM(this.focused)
          })
        }
        releasePress() {
          var ss, Ms, qs;
          null === (ss = this.activePress) || void 0 === ss || null === (Ms = (qs = ss.handlers).release) || void 0 === Ms || Ms.call(qs), this.activePress = null
        }
        afterAction() {
          this.targets.invalidate(), this.hover.invalidate()
        }
        publishState(ss) {
          ((ss, Ms) => {
            var qs, Ps, as, Ys, bs, gs;
            return ss.showing === Ms.showing && ss.kind === Ms.kind && ss.holding === Ms.holding && ss.slotHasItem === Ms.slotHasItem && (null === (qs = ss.pressHints) || void 0 === qs ? void 0 : qs.primary) === (null === (Ps = Ms.pressHints) || void 0 === Ps ? void 0 : Ps.primary) && (null === (as = ss.pressHints) || void 0 === as ? void 0 : as.secondary) === (null === (Ys = Ms.pressHints) || void 0 === Ys ? void 0 : Ys.secondary) && (null === (bs = ss.pressHints) || void 0 === bs ? void 0 : bs.back) === (null === (gs = Ms.pressHints) || void 0 === gs ? void 0 : gs.back) && ss.hasCategories === Ms.hasCategories && ss.hasList === Ms.hasList && ss.openButtonCloses === Ms.openButtonCloses && ss.steppingSlots === Ms.steppingSlots && ss.hotbarPicking === Ms.hotbarPicking && ss.quickMoveToHotbar === Ms.quickMoveToHotbar && ss.dropStackHold === Ms.dropStackHold
          })(ss, this.state) || (this.state = ss, Fs.l.ez(fM.g, ss))
        }
      },
      gq = ["pointermove", "pointerover", "pointerout", "mouseover", "mouseout"];
    var vq = qs(10642),
      Fq = qs(436),
      zq = qs(1985),
      Xq = qs(10070);
    const dq = "[data-pad-secondary]",
      oq = ss => ss instanceof HTMLElement && (0, sM.n)(ss) && !(0, sM.s)(ss),
      Bq = ss => {
        const Ms = ss.querySelector(dq);
        if (Ms && oq(Ms)) return Ms;
        for (const as of null !== (qs = null === (Ps = ss.parentElement) || void 0 === Ps ? void 0 : Ps.children) && void 0 !== qs ? qs : []) {
          var qs, Ps;
          if (as !== ss && as.matches(dq) && oq(as)) return as
        }
        return null
      },
      Oq = (ss, Ms, qs, Ps) => Math.max(0, Math.max(ss, qs) - Math.min(Ms, Ps)),
      Jq = (ss, Ms, qs, Ps) => Math.max(0, Math.min(Ms, Ps) - Math.max(ss, qs)),
      iq = (ss, Ms, qs) => {
        const Ps = (ss.left + ss.right) / 2,
          as = (ss.top + ss.bottom) / 2,
          Ys = (Ms.left + Ms.right) / 2,
          bs = (Ms.top + Ms.bottom) / 2;
        if ("Left" === qs || "Right" === qs) {
          const gs = "Right" === qs ? 1 : -1;
          return {
            forwardGap: "Right" === qs ? Ms.left - ss.right : ss.left - Ms.right,
            centreForward: (Ys - Ps) * gs,
            sidewaysGap: Oq(ss.top, ss.bottom, Ms.top, Ms.bottom),
            sidewaysOverlap: Jq(ss.top, ss.bottom, Ms.top, Ms.bottom),
            centreSideways: Math.abs(bs - as),
            startSideways: Math.abs(Ms.top - ss.top),
            fromSidewaysSize: ss.bottom - ss.top,
            toSidewaysSize: Ms.bottom - Ms.top,
            toLength: Ms.right - Ms.left
          }
        }
        const gs = "Down" === qs ? 1 : -1;
        return {
          forwardGap: "Down" === qs ? Ms.top - ss.bottom : ss.top - Ms.bottom,
          centreForward: (bs - as) * gs,
          sidewaysGap: Oq(ss.left, ss.right, Ms.left, Ms.right),
          sidewaysOverlap: Jq(ss.left, ss.right, Ms.left, Ms.right),
          centreSideways: Math.abs(Ys - Ps),
          startSideways: Math.abs(Ms.left - ss.left),
          fromSidewaysSize: ss.right - ss.left,
          toSidewaysSize: Ms.right - Ms.left,
          toLength: Ms.bottom - Ms.top
        }
      },
      Dq = ss => ss.centreForward > .5 && ss.forwardGap >= -ss.toLength / 2,
      tq = ss => {
        const Ms = ss.sidewaysOverlap > 0 ? 0 : 2 * ss.fromSidewaysSize,
          qs = ss.fromSidewaysSize > 1.5 * ss.toSidewaysSize ? ss.startSideways : ss.centreSideways;
        return Math.max(0, ss.forwardGap) + 3 * ss.sidewaysGap + Ms + .1 * qs
      },
      Gq = (ss, Ms) => Jq(ss.top, ss.bottom, Ms.top, Ms.bottom) > 0 || Ms.bottom - Ms.top > Ms.right - Ms.left,
      Zq = (ss, Ms, qs, Ps, as, Ys) => {
        const bs = as ? Qq(ss, Ms, qs, as) : new Set,
          gs = Eq(ss, Ms, qs, bs);
        return gs < 0 && bs.size > 0 && Ys ? Uq(ss, Ms, qs, Ys) : Ps && gs >= 0 ? Wq(ss, Ms, qs, Ps, gs, bs) : gs
      },
      Uq = (ss, Ms, qs, Ps) => {
        const as = new Set,
          Ys = Eq(ss, Ms, "Up", as) >= 0,
          bs = Eq(ss, Ms, "Down", as) >= 0,
          gs = new Set;
        return Ms.forEach(((Ms, qs) => {
          const as = Ms.top + Ms.bottom < ss.top + ss.bottom;
          Ps[qs] && !(as ? Ys : bs) || gs.add(qs)
        })), Eq(ss, Ms, qs, gs)
      },
      Qq = (ss, Ms, qs, Ps) => {
        const as = new Set;
        return "Left" !== qs && "Right" !== qs || Ms.forEach(((Ms, qs) => {
          Ps[qs] && Jq(ss.top, ss.bottom, Ms.top, Ms.bottom) <= 0 && as.add(qs)
        })), as
      },
      Wq = (ss, Ms, qs, Ps, as, Ys) => {
        const bs = iq(ss, Ms[as], qs).forwardGap;
        let gs = as,
          vs = Ps[as],
          Fs = 1 / 0;
        return Ms.forEach(((Ms, zs) => {
          const Xs = Ps[zs];
          if (Ys.has(zs) || Xs < vs || Xs === vs && gs === as) return;
          const ds = iq(ss, Ms, qs);
          if (!Dq(ds) || ds.forwardGap < 0 || ds.forwardGap >= bs) return;
          const os = tq(ds);
          (Xs > vs || os < Fs) && (gs = zs, vs = Xs, Fs = os)
        })), gs
      },
      Eq = (ss, Ms, qs, Ps) => {
        let as = -1,
          Ys = 1 / 0;
        if (Ms.forEach(((Ms, bs) => {
            const gs = ((ss, Ms, qs) => {
              const Ps = iq(ss, Ms, qs);
              if (!Dq(Ps)) return null;
              const as = Math.max(0, Ps.forwardGap);
              return Ps.sidewaysOverlap <= 0 && Ps.sidewaysGap > 2 * (as + 1) ? null : tq(Ps)
            })(ss, Ms, qs);
            null !== gs && gs < Ys && !Ps.has(bs) && (Ys = gs, as = bs)
          })), as < 0) return -1;
        const bs = Ms[as],
          gs = iq(ss, bs, qs).forwardGap;
        let vs = gs,
          Fs = as;
        return Ms.forEach(((Ms, Ys) => {
          if (Ys === as || Ps.has(Ys) || !((ss, Ms, qs) => {
              const Ps = "Left" === qs || "Right" === qs,
                as = Ps ? Jq(ss.top, ss.bottom, Ms.top, Ms.bottom) : Jq(ss.left, ss.right, Ms.left, Ms.right),
                Ys = Ps ? Math.min(ss.bottom - ss.top, Ms.bottom - Ms.top) : Math.min(ss.right - ss.left, Ms.right - Ms.left);
              return as > 0 && as >= Ys / 2
            })(Ms, bs, qs)) return;
          const zs = iq(ss, Ms, qs);
          Dq(zs) && zs.forwardGap + zs.toLength <= gs + 1 && zs.forwardGap < vs && (vs = zs.forwardGap, Fs = Ys)
        })), Fs
      },
      cq = (ss, Ms) => {
        let qs = -1,
          Ps = 1 / 0;
        return Ms.forEach(((Ms, as) => {
          const Ys = Math.max(Ms.left - ss.x, 0, ss.x - Ms.right),
            bs = Math.max(Ms.top - ss.y, 0, ss.y - Ms.bottom),
            gs = Math.hypot(Ys, bs);
          gs < Ps && (Ps = gs, qs = as)
        })), qs
      },
      Sq = (ss, Ms) => {
        const qs = Math.min(ss.bottom - ss.top, Ms.bottom - Ms.top) / 2;
        return Math.abs(ss.top - Ms.top) > qs ? ss.top - Ms.top : ss.left - Ms.left
      },
      pq = ss => {
        let Ms = -1;
        for (let qs = 0; qs < ss.length; qs++)(Ms < 0 || Sq(ss[qs], ss[Ms]) < 0) && (Ms = qs);
        return Ms
      };
    var Hq = qs(2054),
      Kq = qs(10650),
      nq = qs(10655);
    const Iq = ss => {
        if ("death" !== ss || "inGame" !== vs.d.get("gameState") || "off" === (0, ds.k)().quickChat || null === (0, Hq.d)()) return !1;
        const Ms = (0, zs.j)("chat");
        return Ms !== (0, zs.j)("menuConfirm") && Ms !== (0, zs.j)("menuBack")
      },
      kq = new Kq.c;
    var xq = qs(5533),
      Lq = qs(10662),
      Tq = qs(10664);
    const lq = ss => {
        let Ms = null;
        for (const qs of ss.querySelectorAll("[data-pad-tabs]"))(0, sM.n)(qs) && (!Ms || Number(qs.dataset.padTabs) < Number(Ms.dataset.padTabs)) && (Ms = qs);
        return Ms
      },
      Aq = (ss, Ms, qs, Ps) => {
        ss.focusWhenFound((() => {
          const as = ss.pickInitial(Ms);
          if (as && !qs.has(as) && (null === Ps || void 0 === Ps || !Ps.contains(as))) return as;
          const Ys = ((ss, Ms) => {
              const qs = Ms => ss.getEnabledCandidates(Ms).filter((ss => !ss.closest("[data-pad-tabs]")));
              for (const Ps of (0, sM.i)(Ms)) {
                const ss = qs(Ps);
                if (ss.length > 0) return ss
              }
              return qs(Ms)
            })(ss, Ms).filter((ss => !qs.has(ss))),
            bs = pq(Ys.map((ss => ss.getBoundingClientRect())));
          return bs >= 0 ? Ys[bs] : null
        }), 3e3)
      },
      fq = (ss, Ms, qs, Ps) => {
        var as;
        const Ys = ((ss, Ms) => {
          if (0 === ss.length) return null;
          const qs = ss.findIndex((ss => "true" === ss.dataset.padSelected));
          return qs < 0 ? Ms > 0 ? ss[0] : ss[ss.length - 1] : ss[(qs + Ms + ss.length) % ss.length]
        })([...qs.querySelectorAll("[data-pad-tab]")].filter((ss => (0, sM.n)(ss) && !(0, sM.s)(ss))), Ps);
        if (!Ys) return;
        const bs = null !== (as = null === ss || void 0 === ss ? void 0 : ss.getFocused()) && void 0 !== as ? as : null,
          gs = !(null === bs || void 0 === bs || !bs.isConnected) && qs.contains(bs),
          vs = ss && !gs ? new Set(ss.getEnabledCandidates(Ms)) : null;
        (0, hs.c)(Ys), ss && (vs ? Aq(ss, Ms, vs, qs) : ss.setFocus(Ys, {
          byUser: !0
        }))
      },
      Rq = ss => {
        var Ms;
        const qs = xs(null !== (Ms = ps(ss, "x")) && void 0 !== Ms ? Ms : ss),
          Ps = (0, sM.f)(ss).filter((ss => !(0, sM.s)(ss))),
          as = Ps.filter((ss => Ls(ss.getBoundingClientRect(), qs)));
        return (as.length > 0 ? as : Ps).sort(((ss, Ms) => Sq(ss.getBoundingClientRect(), Ms.getBoundingClientRect())))
      },
      yq = (ss, Ms, qs) => {
        const Ps = [...Ms.querySelectorAll("[data-pad-row]")].filter(sM.n),
          as = ss.getFocused(),
          Ys = as ? Ps.findIndex((ss => ss.contains(as))) : -1;
        let bs = 0,
          gs = qs > 0 ? 0 : Ps.length - 1;
        if (Ys >= 0 && as) bs = Math.max(0, Rq(Ps[Ys]).indexOf(as)), gs = Ys + qs;
        else if (as) {
          const ss = as.getBoundingClientRect(),
            Ms = Ps.map((Ms => {
              const Ps = Ms.getBoundingClientRect();
              return qs > 0 ? Ps.top >= ss.top : Ps.bottom <= ss.bottom
            }));
          gs = qs > 0 ? Ms.indexOf(!0) : Ms.lastIndexOf(!0)
        }
        for (let vs = gs; vs >= 0 && vs < Ps.length; vs += qs) {
          const Ms = Rq(Ps[vs]);
          if (Ms.length > 0) return void ss.setFocus(Ms[Math.min(bs, Ms.length - 1)], {
            byUser: !0
          })
        }
      },
      Cq = (ss, Ms, qs) => {
        var Ps, as;
        const Ys = null !== (Ps = null === ss || void 0 === ss ? void 0 : ss.getFocused()) && void 0 !== Ps ? Ps : null,
          bs = null !== Ys && void 0 !== Ys && Ys.closest("[data-pad-row]") ? "x" : "y",
          gs = null !== (as = Ys ? ps(Ys, bs, Ms) : null) && void 0 !== as ? as : Ks(Ms, bs);
        if (!gs) return;
        const vs = Ys ? (0, hs.A)(Ys) : null;
        if (ks(gs, bs, qs * ("y" === bs ? gs.clientHeight : gs.clientWidth) * .85), !ss || !vs) return;
        const Fs = xs(gs),
          zs = ss.getEnabledCandidates(Ms).filter((ss => gs.contains(ss) && Ls(ss.getBoundingClientRect(), Fs))),
          Xs = cq(vs, zs.map((ss => ss.getBoundingClientRect())));
        Xs >= 0 && ss.setFocus(zs[Xs], {
          scroll: !1,
          byUser: !0
        })
      };
    let eq = null;
    const hq = (ss, Ms) => {
        var qs, Ps;
        const as = Ms.querySelector("[data-pad-friends-column]"),
          Ys = ss.getFocused();
        if (!as || !Ys || !as.contains(Ys)) return !1;
        const bs = ss.getEnabledCandidates(Ms).filter((ss => !as.contains(ss))),
          gs = cq((0, hs.A)(Ys), bs.map((ss => ss.getBoundingClientRect()))),
          vs = null === (qs = eq) || void 0 === qs ? void 0 : qs.deref();
        return ss.setFocus(null !== vs && void 0 !== vs && vs.isConnected ? vs : null !== (Ps = bs[gs]) && void 0 !== Ps ? Ps : null, {
          byUser: !0
        }), !0
      },
      Nq = ss => {
        const Ms = (0, zs.j)(ss);
        return (0, Bs.N)(Ms) || Xq.w.some((ss => (0, zs.j)(ss) === Ms)) ? null : Ms
      },
      uq = (ss, Ms) => {
        const qs = Nq(Ms);
        return null !== qs && ss.wasPressed(qs)
      },
      Vq = function(ss, Ms, qs) {
        let Ps = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const as = (ss => {
            var Ms, qs;
            return null !== (Ms = null === (qs = lq(ss)) || void 0 === qs ? void 0 : qs.querySelector("[data-pad-tab][data-pad-selected='true']")) && void 0 !== Ms ? Ms : null
          })(Ms),
          Ys = ss && as ? new Set(ss.getEnabledCandidates(Ms)) : null;
        (0, vq.b)(), qs === Fq.q.SETTINGS && (0, zq.l)(vs.d.get("openEverythingMenuName")) ? vs.d.set({
          openEverythingMenuName: qs
        }) : (0, zq.P)((0, Tq.b)("padMenuShortcut"), qs, Ps), ss && Ys && as && Aq(ss, Ms, Ys, as.closest("[data-pad-tabs]"))
      },
      wq = ss => null !== ss.closest(".Dropdown-root") || null !== ss.querySelector(".Dropdown-root.is-open"),
      rq = ss => null !== (0, Lq.c)() && "popup" !== ss.layer.kind && !lq(ss.root) && !wq(ss.root),
      jq = (0, Os.e)(Bs.eb),
      mq = (0, Os.e)(Bs.eb),
      sP = (ss, Ms, qs) => {
        if (((ss, Ms) => {
            const qs = (0, zs.j)("chat");
            return Iq(Ms) && ss.isHeld(qs) ? "hold" === kq.update(ss.wasPressed(qs), ss.isHeld(qs), performance.now(), is.d[(0, ds.k)().tapHoldTime].wheelMs) && (Xs.d.consumeButton(qs), Fs.l.ez(nq.n), !0) : (kq.release(), !1)
          })(Ms, qs.layer.kind)) return !0;
        const Ps = qs.root;
        for (const [bs, gs] of [
            ["menuTabPrevious", -1],
            ["menuTabNext", 1]
          ])
          if (Ms.wasPressed((0, zs.j)(bs))) {
            const Ms = wq(Ps) ? null : lq(Ps);
            if (Ms) fq(ss, Ps, Ms, gs);
            else if (rq(qs)) {
              var as;
              const Ms = ss ? new Set(ss.getEnabledCandidates(Ps)) : null;
              null !== (as = (0, Lq.c)()) && void 0 !== as && as(gs) && ss && Ms && Aq(ss, Ps, Ms, null)
            } else ss && yq(ss, Ps, gs);
            return !0
          } for (const [bs, gs, vs] of [
            ["menuPageUp", -1, jq],
            ["menuPageDown", 1, mq]
          ]) {
          const qs = (0, zs.j)(bs);
          if (Ms.wasPressed(qs) && vs.reset(), vs.update(Ms.isHeld(qs), performance.now())) return Cq(ss, Ps, gs), !0
        }
        const Ys = "popup" === qs.layer.kind;
        return uq(Ms, "pause") ? (Ys || (0, zq.s)() && "menu" !== qs.layer.kind || Vq(ss, Ps, (0, zq.s)() ? Fq.q.SETTINGS : (0, xq.c)()), !0) : !!uq(Ms, "leaderboard") && ("home" === qs.layer.kind ? (ss => {
          const Ms = [...ss.querySelectorAll("[data-pad-notifications]")].find(sM.n);
          Ms && (0, hs.c)(Ms)
        })(Ps) : Ys || Vq(ss, Ps, Fq.q.LOBBY_LEADERBOARD, "inGame" === vs.d.get("gameState")), !0)
      },
      MP = (ss, Ms, qs) => {
        if (sP(ss, Ms, qs)) return !0;
        const Ps = "home" === qs.layer.kind;
        if (Ms.wasPressed((0, zs.j)("menuSecondary"))) {
          const Ms = ss.getFocused(),
            as = Ms ? Bq(Ms) : null;
          if (as) return (0, hs.c)(as), !0;
          if (Ps) {
            const Ms = qs.root.querySelector("[data-pad-search] input");
            return Ms && (0, sM.q)(Ms, qs.root) ? (ss.setFocus(Ms, {
              byUser: !0
            }), (0, hs.c)(Ms)) : vs.d.set({
              searchOpen: !0
            }), !0
          }
        }
        return !(!Ps || !uq(Ms, "inventory")) && (((ss, Ms) => {
          var qs, Ps;
          const as = Ms.querySelector("[data-pad-friends-column]");
          if (!as || !(0, sM.n)(as)) return void(0, zq.P)((0, Tq.b)("padMenuShortcut"), Fq.q.SOCIAL);
          if (hq(ss, Ms)) return;
          const Ys = null !== (qs = null === (Ps = as.querySelector("[data-pad-friends-start]")) || void 0 === Ps ? void 0 : Ps.getBoundingClientRect().top) && void 0 !== qs ? qs : -1 / 0,
            bs = ss.getEnabledCandidates(as),
            gs = bs.filter((ss => ss.getBoundingClientRect().top >= Ys)),
            vs = gs.length > 0 ? gs : bs,
            Fs = pq(vs.map((ss => ss.getBoundingClientRect())));
          ss.setFocus(Fs >= 0 ? vs[Fs] : null, {
            byUser: !0
          })
        })(ss, qs.root), !0)
      },
      qP = ss => {
        var Ms, qs, Ps;
        const as = (0, hs.E)(ss);
        if (null !== as) return as;
        const Ys = (null !== (Ms = null !== (qs = null !== (Ps = ss.getAttribute("aria-label")) && void 0 !== Ps ? Ps : ss.getAttribute("title")) && void 0 !== qs ? qs : ss.textContent) && void 0 !== Ms ? Ms : "").replace(/\s+/g, " ").trim();
        return Ys ? `${ss.tagName}:${Ys.slice(0,100)}` : null
      };
    class PP {
      constructor() {
        this.remembered = new Map, this.history = []
      }
      enter(ss) {
        const Ms = this.history.indexOf(ss);
        if (Ms >= 0) {
          for (const ss of this.history.splice(Ms + 1)) this.remembered.delete(ss);
          return !0
        }
        return this.remembered.delete(ss), this.history.push(ss), this.history.length > 32 && this.forget(this.history[0]), !1
      }
      forget(ss) {
        this.remembered.delete(ss);
        const Ms = this.history.indexOf(ss);
        Ms >= 0 && this.history.splice(Ms, 1)
      }
      remember(ss, Ms, qs, Ps) {
        const as = qP(Ms),
          Ys = (0, hs.E)(Ms),
          bs = null !== Ys && ((ss, Ms) => {
            let qs = 0;
            for (const Ps of ss.querySelectorAll("[data-pad-key], [href]"))
              if ((Ps.getAttribute("data-pad-key") === Ms || Ps.getAttribute("href") === Ms) && (qs++, qs > 1)) return !0;
            return !1
          })(qs, Ys) ? Math.max(0, this.twins(Ps(), Ys).indexOf(Ms)) : 0;
        this.remembered.set(ss, {
          element: new WeakRef(Ms),
          identity: as,
          ordinal: bs
        })
      }
      has(ss) {
        return this.remembered.has(ss)
      }
      recall(ss, Ms) {
        var qs, Ps;
        const as = this.remembered.get(ss);
        if (!as) return null;
        const Ys = as.element.deref();
        if (Ys && Ms.includes(Ys)) return Ys;
        if (null === as.identity) return null;
        const bs = this.twins(Ms, as.identity);
        return null !== (qs = null !== (Ps = bs[as.ordinal]) && void 0 !== Ps ? Ps : bs[0]) && void 0 !== qs ? qs : null
      }
      twins(ss, Ms) {
        return ss.filter((ss => qP(ss) === Ms))
      }
    }
    var aP = qs(1534);
    const YP = ss => {
        const Ms = [];
        let qs = ss;
        for (; qs && qs !== document.body;) {
          const ss = getComputedStyle(qs).zIndex;
          "auto" !== ss && Ms.push(Number(ss) || 0), qs = qs.parentElement
        }
        return Ms.reverse()
      },
      bP = (ss, Ms) => {
        const qs = ((ss, Ms) => {
          const qs = Math.max(ss.length, Ms.length);
          for (let Ys = 0; Ys < qs; Ys++) {
            var Ps, as;
            const qs = (null !== (Ps = ss[Ys]) && void 0 !== Ps ? Ps : 0) - (null !== (as = Ms[Ys]) && void 0 !== as ? as : 0);
            if (0 !== qs) return qs
          }
          return 0
        })(YP(ss), YP(Ms));
        if (0 !== qs) return qs > 0;
        if (ss.contains(Ms)) return !1;
        if (Ms.contains(ss)) return !0;
        const Ps = ss.compareDocumentPosition(Ms);
        return !!(Ps & Node.DOCUMENT_POSITION_PRECEDING) || !(Ps & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      gP = (ss, Ms) => {
        var qs;
        return null !== (qs = bP(ss.root, Ms.root)) && void 0 !== qs ? qs : ss.order > Ms.order
      },
      vP = (ss, Ms) => Ms.some((Ms => !Ms.contains(ss) && !ss.contains(Ms) && !0 === bP(Ms, ss)));
    let FP = null,
      zP = null,
      XP = -1;
    const dP = () => {
        var ss;
        const Ms = null === (ss = document.timeline) || void 0 === ss ? void 0 : ss.currentTime,
          qs = "number" === typeof Ms ? Ms : null;
        if (null !== qs && qs === zP && XP === (0, aP.c)()) return FP;
        let Ps = null;
        const as = [],
          Ys = [...document.querySelectorAll("[data-pad-covers]")].filter(sM.n);
        for (const bs of (0, aP.e)()) {
          const ss = bs.getRoot(),
            Ms = !!ss && (0, sM.n)(ss) && !vP(ss, Ys);
          if (bs.shown && !Ms && as.push(bs), bs.shown = Ms, !ss || !Ms) continue;
          const qs = {
            layer: bs,
            root: ss,
            order: bs.order
          };
          Ps && !gP(qs, Ps) || (Ps = qs)
        }
        FP = Ps, zP = qs, XP = (0, aP.c)();
        for (const bs of as)(0, aP.f)(bs);
        return FP
      },
      oP = () => {
        const ss = dP();
        return !(null === ss || void 0 === ss || !ss.layer.close) && (ss.layer.close(), zP = null, !0)
      },
      BP = () => {
        var ss, Ms;
        return null !== (ss = null === (Ms = dP()) || void 0 === Ms ? void 0 : Ms.root) && void 0 !== ss ? ss : null
      },
      OP = ss => ss ? {
        ...ss,
        root: BP()
      } : null;
    let JP = null,
      iP = null,
      DP = (0, ds.k)().menuNavigation,
      tP = null;
    const GP = new Us;
    let ZP = null;
    Fs.l.subscribe(ds.h, (() => {
      const ss = (0, ds.k)().menuNavigation;
      ss !== DP && (DP = ss, JP = null, iP = null)
    }));
    const UP = () => {
        var ss;
        return null !== (ss = JP) && void 0 !== ss ? ss : (0, ds.k)().menuNavigation
      },
      QP = ss => {
        if (SP()) {
          if (tP = OP(ss), "hybrid" === UP()) return GP.lock(), void(iP = iP ? null : BP());
          JP = "focus" === UP() ? "cursor" : "focus"
        }
      },
      WP = () => {
        const ss = tP;
        return tP = null, ss
      };
    let EP = {
      root: null,
      firstSeenMs: -1 / 0,
      atMs: -1 / 0,
      has: !1
    };
    const cP = function(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const qs = EP.root === ss,
          Ps = qs ? EP.firstSeenMs : Ms,
          as = EP.has || Ms - Ps > 1e3;
        return (!qs || !as || Ms - EP.atMs > 250) && (EP = {
          root: ss,
          firstSeenMs: Ps,
          atMs: Ms,
          has: (0, sM.k)(ss)
        }), EP.has
      },
      SP = () => {
        const ss = BP();
        return null !== ss && cP(ss)
      },
      pP = () => {
        const ss = dP();
        return iP && (null === ss || void 0 === ss ? void 0 : ss.root) !== iP && (iP = null), (ss => {
          let {
            mode: Ms,
            hasLayer: qs,
            hasCandidates: Ps,
            hybridCursorEngaged: as
          } = ss;
          return qs ? "cursor" !== Ms && Ps() ? "hybrid" === Ms && as ? "cursor" : "focus" : "cursor" : null
        })({
          mode: UP(),
          hasLayer: null !== ss,
          hasCandidates: () => null !== ss && cP(ss.root),
          hybridCursorEngaged: null !== iP
        })
      },
      HP = () => "hybrid" === UP() && SP(),
      KP = "pad-focused";
    var nP = qs(5888),
      IP = qs(6742);
    const kP = "[data-pad-destructive]",
      xP = `${kP}, [data-pad-back]`,
      LP = ss => ({
        rect: ss.getBoundingClientRect(),
        destructive: ss.matches(kP),
        closes: null !== ss.closest("[data-pad-close-button]"),
        unavailable: ss.matches("[data-pad-unavailable]")
      }),
      TP = ss => {
        let {
          destructive: Ms,
          closes: qs,
          unavailable: Ps
        } = ss;
        return Ms ? qs ? 2 : 3 : Ps ? 1 : 0
      },
      lP = ss => {
        let Ms = -1;
        for (let qs = 0; qs < ss.length; qs++) {
          if (Ms < 0) {
            Ms = qs;
            continue
          }
          const Ps = ss[qs],
            as = ss[Ms];
          TP(Ps) === TP(as) ? Sq(Ps.rect, as.rect) < 0 && (Ms = qs) : TP(Ps) < TP(as) && (Ms = qs)
        }
        return Ms
      },
      AP = "[data-pad-tabs]",
      fP = "[data-pad-tab]",
      RP = (ss, Ms) => {
        const qs = ss.querySelector(`${fP}[data-pad-selected='true']`);
        return qs && Ms.includes(qs) ? qs : null
      },
      yP = (ss, Ms) => {
        let qs = Ms;
        for (let Ps = Ms.parentElement; Ps && !Ps.contains(ss); Ps = Ps.parentElement) qs = Ps;
        return qs
      };
    class CP {
      constructor() {
        this.contentReturn = null
      }
      redirect(ss, Ms, qs, Ps) {
        var as, Ys;
        const bs = ss.closest(AP),
          gs = Ms.closest(AP);
        var vs;
        if (gs && gs !== bs) return bs || (this.contentReturn = new WeakRef(ss)), null !== (vs = RP(gs, qs)) && void 0 !== vs ? vs : Ms;
        if (!bs || gs) return Ms;
        const Fs = yP(ss, Ms),
          zs = null === (as = this.contentReturn) || void 0 === as ? void 0 : as.deref();
        return zs && Fs.contains(zs) && qs.includes(zs) ? zs : null !== (Ys = this.pickRegionStart(Fs, ps(Ms, "y", Ps), qs)) && void 0 !== Ys ? Ys : Ms
      }
      findTabContent(ss, Ms, qs) {
        const Ps = ss.closest(AP);
        if (!Ps || !ss.matches(fP) || Ps.contains(Ms)) return null;
        const as = Ms.closest(AP);
        if (as && Number(as.dataset.padTabs) <= Number(Ps.dataset.padTabs)) return null;
        const Ys = yP(ss, Ms);
        return qs.some((ss => Ys.contains(ss) && !ss.closest(xP))) || !Ms.closest(xP) ? Ys : null
      }
      pickContentStart(ss, Ms, qs) {
        return this.contentReturn = null, this.pickRegionStart(ss, ps(ss, "y", qs), Ms)
      }
      pickReplacedContentStart(ss, Ms, qs, Ps) {
        if (!Ms.contains(ss)) return null;
        const as = yP(Ms, ss),
          Ys = qs.filter((ss => Ms.contains(ss) && !as.contains(ss) && !ss.closest(xP)));
        return 0 === Ys.length ? null : (this.contentReturn = null, this.pickRegionStart(Ms, ps(Ys[0], "y", Ps), Ys))
      }
      backToStrip(ss, Ms, qs) {
        if (ss.closest(AP)) return null;
        const Ps = lq(qs);
        for (const as of qs.querySelectorAll(AP)) {
          if (Number(as.dataset.padTabs) <= 1 || as === Ps) continue;
          const Ys = RP(as, Ms),
            bs = Ys ? yP(ss, as).parentElement : null;
          if (Ys && bs && bs !== qs && qs.contains(bs)) return this.contentReturn = new WeakRef(ss), Ys
        }
        return null
      }
      pickRegionStart(ss, Ms, qs) {
        const Ps = xs(Ms),
          as = ss => {
            const Ms = qs.filter((Ms => ss.contains(Ms) && !Ms.closest(AP) && Ls(Ms.getBoundingClientRect(), Ps))),
              as = lP(Ms.map(LP));
            return as >= 0 ? Ms[as] : null
          };
        for (const Ys of (0, sM.i)(ss)) {
          const ss = as(Ys);
          if (ss) return ss
        }
        for (const Ys of ss.querySelectorAll(AP)) {
          const ss = RP(Ys, qs);
          if (ss) return ss
        }
        return as(ss)
      }
    }
    const eP = "[data-pad-default-focus], .Dropdown-option.is-selected",
      hP = ".Dropdown-root.is-open > .Dropdown-menu",
      NP = "[data-pad-no-step-in]",
      uP = "[data-pad-tabs]",
      VP = "[data-pad-press-area]",
      wP = ss => {
        let Ms = ss;
        for (let qs = 0; Ms && qs <= 4; qs++, Ms = Ms.parentElement) {
          const qs = Ms.querySelector(".CircleInfo");
          if (qs) return Ms === ss || Ms.querySelectorAll(sM.e).length <= 1 ? qs : null;
          if (Ms !== ss && Ms.querySelectorAll(sM.e).length > 1) return null
        }
        return null
      },
      rP = (ss, Ms, qs) => {
        (0, hs.l)(ss, Ms, qs);
        const Ps = null !== ss && void 0 !== ss && ss.isConnected ? wP(ss) : null,
          as = wP(Ms);
        Ps !== as && (0, hs.l)(Ps, as, as ? (0, hs.A)(as) : qs, {
          leaveBelow: ss,
          enterBelow: Ms
        })
      },
      jP = ss => ss.getBoundingClientRect(),
      mP = (ss, Ms, qs) => {
        const Ps = new Set(qs);
        for (let as = ss; as; as = as === Ms ? null : as.parentElement)
          if (Ps.has(as)) return as;
        return null
      },
      sa = (ss, Ms) => !ss.root || ss.root === Ms || Ms.matches(hP) && ss.root.contains(Ms);
    const Ma = new class {
      constructor() {
        this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new PP, this.tabStripNav = new CP, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepeatKey = null, this.confirmRepeated = !1, this.confirmRepeat = (0, Os.e)(Bs.u), this.dpadRepeats = new Map(Bs.G.map((ss => [ss, (0, Os.e)(Bs.J)]))), this.stickRepeat = new Bs.e((0, Os.e)(Bs.lb)), this.lastRefocusCheckMs = -1 / 0, this.enteredLayerAtMs = 0, this.lastFocusedCentre = null, this.lastActivatedKey = null, this.lastActivated = null, this.lastActivatedAtMs = -1 / 0, this.pendingFocus = null, this.tabOpenWait = null, this.retryMove = null, this.scrollRemainder = {
          x: 0,
          y: 0
        }, this.wasActive = !1, this.layerKind = null, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.listeners = new Set, this.dropdownLayers = new WeakMap, this.dropdownLayerCounter = 0
      }
      install() {
        const ss = Xs.d.register({
            name: "focus",
            isActive: () => (0, os.i)() && "focus" === pP(),
            onFrame: ss => {
              this.onFrame(ss)
            },
            onDeactivate: () => {
              this.deactivate()
            },
            wakePressActs: ss => (0, Xs.f)(ss) || ss === (0, zs.j)("menuConfirm") && (0, hs.L)((0, os.c)())
          }),
          Ms = (0, aP.j)((ss => {
            const Ms = (0, aP.p)(ss);
            null === ss.memoryKey && this.memory.forget(Ms), Ms === this.layerKey && (this.layerKey = null)
          }));
        let qs = -1 / 0;
        const Ps = bs.i.onFrame((ss => {
            (0, os.i)() || ss.timestampMs - qs < 100 || (qs = ss.timestampMs, dP())
          })),
          as = ss => {
            ss.isTrusted && ss.target instanceof Element && bs.i.getActivePad() && this.noteChosenStop(ss.target)
          };
        return document.addEventListener("click", as, !0), () => {
          ss(), Ms(), Ps(), document.removeEventListener("click", as, !0), this.deactivate()
        }
      }
      noteChosenStop(ss) {
        var Ms, qs;
        const Ps = dP();
        if (!Ps || !Ps.root.contains(ss)) return;
        const as = null !== (Ms = null === (qs = ss.closest(".Dropdown-root")) || void 0 === qs ? void 0 : qs.querySelector(".Dropdown-control")) && void 0 !== Ms ? Ms : ss,
          Ys = mP(as, Ps.root, this.getEnabledCandidates(Ps.root));
        if (!Ys) return;
        const bs = (0, aP.p)(Ps.layer);
        bs === this.layerKey && Ps.root === this.layerRoot || this.beginLayer(Ps, bs), this.wasActive ? this.setFocus(Ys, {
          scroll: !1,
          byUser: !0
        }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = Ys, this.lastFocusedCentre = (0, hs.A)(Ys), this.rememberFocus(Ys), this.notify())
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
          this.stickRepeat.reset(), null !== (ss = this.focused) && void 0 !== ss && ss.isConnected && rP(this.focused, null, (0, hs.A)(this.focused)), this.notify()
        }
      }
      setFocus(ss) {
        var Ms;
        let {
          scroll: qs = !0,
          byUser: Ps = !1
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (Ps && (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1), ss === this.focused) return;
        const as = null !== (Ms = this.focused) && void 0 !== Ms && Ms.isConnected ? this.focused : null;
        if (this.focused = ss, ss) {
          qs && (ss.classList.add(KP), ss.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: "instant"
          })), Ps && ((ss, Ms) => {
            const qs = Ms.closest("[data-pad-friends-column]");
            qs && ss && !qs.contains(ss) && (eq = new WeakRef(ss))
          })(as, ss);
          const Ms = (0, hs.A)(ss);
          this.lastFocusedCentre = Ms, this.movedInLayer && this.rememberFocus(ss), rP(as, ss, Ms), "false" === ss.getAttribute("aria-pressed") && ss.closest("[data-pad-select-on-focus]") && (0, hs.c)(ss)
        } else as && rP(as, null, (0, hs.A)(as));
        this.notify()
      }
      rememberFocus(ss) {
        const Ms = this.layerRoot;
        this.layerKey && Ms && this.memory.remember(this.layerKey, ss, Ms, (() => this.getEnabledCandidates(Ms)))
      }
      noteCursorActivation(ss) {
        const Ms = dP();
        if (!Ms || !Ms.root.contains(ss)) return;
        const qs = this.getEnabledCandidates(Ms.root),
          Ps = new Set(qs);
        let as = ss;
        for (; as && !Ps.has(as);) as = as === Ms.root ? null : as.parentElement;
        if (!(as instanceof HTMLElement)) return;
        const Ys = (0, aP.p)(Ms.layer);
        this.memory.enter(Ys), this.memory.remember(Ys, as, Ms.root, (() => qs))
      }
      notePageEnteredByCursor(ss) {
        return this.memory.enter(ss)
      }
      recallStop(ss, Ms) {
        return this.findRemembered(ss, Ms)
      }
      focusWhenFound(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500,
          qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.pendingFocus = {
          find: ss,
          untilMs: performance.now() + Ms,
          holdWhile: qs
        }
      }
      getEnabledCandidates(ss) {
        return (0, sM.f)(ss).filter((ss => !(0, sM.s)(ss)))
      }
      onFrame(ss) {
        var Ms;
        const qs = dP();
        if (!qs) return;
        const Ps = null !== (Ms = this.findOpenDropdown(qs)) && void 0 !== Ms ? Ms : qs,
          as = performance.now(),
          Ys = (0, aP.p)(Ps.layer);
        if (Ys !== this.layerKey || Ps.root !== this.layerRoot) {
          const Ms = this.focused;
          if (null !== this.layerKey && Ps.root === this.layerRoot && Ms && (0, sM.q)(Ms, Ps.root)) this.continueLayer(Ys, Ms), this.wasActive || this.resume(Ps.root, as);
          else {
            const Ms = !this.wasActive && !ss.wokeDevice,
              bs = "death" === this.layerKind || Ms,
              gs = this.enterLayer(Ps, Ys);
            "popup" !== Ps.layer.kind || Ps !== qs || gs ? "menu" === Ps.layer.kind && bs && "inGame" === vs.d.get("gameState") && !(0, vq.c)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = as + nP.e) : (this.pressGuardExtends = Ms, this.pressGuardUntilMs = as + (Ms ? nP.e : bs ? 500 : 250))
          }
        } else this.wasActive || this.resume(Ps.root, as);
        if (this.layerKind = Ps.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), ss.wokeDevice && this.focusPointedStop(Ps.root), this.validateFocus(Ps, as), as < this.pressGuardUntilMs && this.pressGuardExtends && (ss.wasPressed((0, zs.j)("menuConfirm")) || ss.wasPressed((0, zs.j)("menuBack"))) && (this.pressGuardUntilMs = as + nP.e), as >= this.pressGuardUntilMs && this.handleButtons(ss, Ps)) return;
        const bs = "hybrid" === UP();
        if (bs && (ss => {
            const Ms = BP();
            return Ms !== ZP && (ZP = Ms, GP.lock()), GP.update(ss, (0, ds.k)().moveDeadzone)
          })(ss.leftStick)) return gs = this.getHandoff(), tP = OP(gs), iP = BP(), void Xs.d.handOffHeldInput();
        var gs;
        this.handleDirections(ss, Ps, as, !bs), this.handleScroll(ss, Ps)
      }
      findOpenDropdown(ss) {
        const Ms = ss.root.querySelector(hP);
        if (!Ms || !(0, sM.n)(Ms)) return null;
        let qs = this.dropdownLayers.get(Ms);
        return qs || (this.dropdownLayerCounter++, qs = {
          id: `dropdown-${this.dropdownLayerCounter}`,
          kind: ss.layer.kind,
          getRoot: () => Ms,
          close: () => {
            (0, hs.j)(Ms)
          },
          memoryKey: null
        }, this.dropdownLayers.set(Ms, qs)), {
          layer: qs,
          root: Ms,
          order: ss.order
        }
      }
      focusPointedStop(ss) {
        const Ms = (0, os.c)(),
          qs = Ms ? document.elementFromPoint(Ms.x, Ms.y) : null;
        if (!qs || !ss.contains(qs)) return;
        const Ps = mP(qs, ss, this.getEnabledCandidates(ss));
        Ps && this.setFocus(Ps, {
          scroll: !1,
          byUser: !0
        })
      }
      enterLayer(ss, Ms) {
        const qs = this.beginLayer(ss, Ms),
          Ps = WP();
        return Ps && sa(Ps, ss.root) ? (this.takeOver(ss.root, Ps, this.enteredLayerAtMs), qs) : (this.restoreLayerFocus(ss.root, qs), qs)
      }
      beginLayer(ss, Ms) {
        return this.layerKey = Ms, this.layerRoot = ss.root, this.lastActivatedKey = null, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoreOnFocusLoss = !1, this.retryMove = null, this.pendingFocus = null, this.confirmPressedOn = null, this.lastRefocusCheckMs = -1 / 0, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.enteredLayerAtMs = performance.now(), this.lastFocusedCentre = null, this.memory.enter(Ms)
      }
      restoreLayerFocus(ss, Ms) {
        const qs = Ms && this.layerKey ? this.findRemembered(ss, this.layerKey) : null;
        this.restoredFromMemory = null !== qs, this.setFocus(null !== qs && void 0 !== qs ? qs : this.pickInitial(ss, {
          waitForContent: !0
        }))
      }
      continueLayer(ss, Ms) {
        this.layerKey = ss;
        const qs = this.memory.enter(ss);
        this.restoreOnFocusLoss = qs, this.movedInLayer && !qs && this.rememberFocus(Ms)
      }
      resume(ss, Ms) {
        var qs;
        const Ps = WP();
        Ps && sa(Ps, ss) ? this.takeOver(ss, Ps, Ms) : null !== (qs = this.focused) && void 0 !== qs && qs.isConnected && rP(null, this.focused, (0, hs.A)(this.focused))
      }
      pickPreferred(ss) {
        var Ms;
        return null !== (Ms = this.layerKey ? this.findRemembered(ss, this.layerKey) : null) && void 0 !== Ms ? Ms : this.pickInitial(ss, {
          waitForContent: !0
        })
      }
      findRemembered(ss, Ms) {
        return this.memory.has(Ms) ? this.memory.recall(Ms, this.getEnabledCandidates(ss)) : null
      }
      getHandoff() {
        var ss, Ms, qs;
        const Ps = null !== (ss = this.focused) && void 0 !== ss && ss.isConnected ? this.focused : null,
          as = null !== (Ms = this.layerRoot) && void 0 !== Ms && Ms.isConnected ? this.layerRoot : null;
        return {
          point: Ps ? (0, hs.A)(Ps) : null !== (qs = this.lastFocusedCentre) && void 0 !== qs ? qs : this.getLayerStartPoint(as),
          element: Ps,
          direction: null
        }
      }
      getLayerStartPoint(ss) {
        if (!ss) return {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2
        };
        const Ms = this.pickInitial(ss, {
          includeDisabled: !0
        });
        return (0, hs.A)(null !== Ms && void 0 !== Ms ? Ms : ss)
      }
      takeOver(ss, Ms, qs) {
        const {
          element: Ps,
          direction: as,
          point: Ys
        } = Ms, bs = Ps instanceof HTMLElement && (0, sM.q)(Ps, ss) ? Ps : null;
        if (!as) {
          const Ms = this.focused;
          return bs ? this.setFocus(bs, {
            scroll: !1,
            byUser: !0
          }) : this.focusNearest(ss, Ys), void(this.focused && this.focused === Ms && this.focused.isConnected && rP(null, this.focused, (0, hs.A)(this.focused)))
        }
        if (this.dpadRepeats.get(as).update(!0, qs), bs) return this.setFocus(bs, {
          scroll: !1,
          byUser: !0
        }), void this.move(ss, as, qs, !0);
        const gs = this.getEnabledCandidates(ss),
          vs = gs.map(jP),
          Fs = Zq(new DOMRect(Ys.x, Ys.y, 0, 0), vs, as),
          zs = Fs >= 0 ? Fs : cq(Ys, vs);
        this.setFocus(zs >= 0 ? gs[zs] : this.pickInitial(ss), {
          byUser: !0
        })
      }
      focusNearest(ss, Ms) {
        const qs = this.getEnabledCandidates(ss),
          Ps = cq(Ms, qs.map(jP));
        this.setFocus(Ps >= 0 ? qs[Ps] : this.pickInitial(ss), {
          byUser: !0
        })
      }
      pickDefault(ss) {
        let {
          includeDisabled: Ms = !1,
          exclude: qs = null
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Ps = [...ss.querySelectorAll(eP)].filter((Ps => (null === qs || void 0 === qs || !qs.has(Ps)) && (Ms ? (0, sM.u)(Ps, ss) : (0, sM.q)(Ps, ss)))),
          as = lP(Ps.map(LP));
        return as >= 0 ? Ps[as] : null
      }
      pickNewAreaStart(ss, Ms) {
        const qs = [...ss.querySelectorAll(VP)].filter(sM.n);
        for (const Ps of [...(0, sM.i)(ss), ...qs]) {
          if (Ms.has(Ps)) continue;
          const ss = this.getEnabledCandidates(Ps),
            qs = lP(ss.map(LP));
          if (qs >= 0) return ss[qs]
        }
        return null
      }
      pickInitial(ss) {
        let {
          includeDisabled: Ms = !1,
          waitForContent: qs = !1,
          enteredAtMs: Ps = this.enteredLayerAtMs
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const as = this.pickDefault(ss, {
          includeDisabled: Ms
        });
        if (as) return as;
        const Ys = ss => Ms ? (0, sM.f)(ss) : this.getEnabledCandidates(ss);
        let bs = [];
        for (const ds of (0, sM.i)(ss))
          if (bs = Ys(ds), bs.length > 0) break;
        if (0 === bs.length) {
          if (qs && performance.now() - Ps < 1e4 && (0, sM.m)(ss)) return null;
          bs = Ys(ss)
        }
        const gs = bs.map(jP),
          vs = xs(null),
          Fs = bs.filter(((ss, Ms) => Ls(gs[Ms], vs))),
          zs = Fs.length > 0 ? Fs : bs,
          Xs = lP(zs.map(LP));
        return Xs >= 0 ? zs[Xs] : null
      }
      validateFocus(ss, Ms) {
        if (this.pendingFocus) {
          var qs, Ps;
          const as = this.pendingFocus.find();
          if (as && (0, sM.q)(as, ss.root)) return this.pendingFocus = null, void this.setFocus(as, {
            byUser: !0
          });
          Ms > this.pendingFocus.untilMs && (null === (qs = (Ps = this.pendingFocus).holdWhile) || void 0 === qs || !qs.call(Ps)) && (this.pendingFocus = null)
        }
        const as = this.focused,
          Ys = !!as && (0, sM.q)(as, ss.root);
        if (!(!Ys && as && as === this.lastActivated && Ms - this.lastActivatedAtMs < 5e3 && ss.root.contains(as) && (0, sM.n)(as) && (0, sM.s)(as))) {
          if (!Ys && this.restoreOnFocusLoss && this.layerKey) return this.restoreOnFocusLoss = !1, this.movedInLayer = !1, this.scrolledInLayer = !1, this.enteredLayerAtMs = Ms, void this.restoreLayerFocus(ss.root, !0);
          if ((!Ys || !this.movedInLayer && !this.scrolledInLayer) && !(Ms - this.lastRefocusCheckMs < (Ys ? 200 : 50)))
            if (this.lastRefocusCheckMs = Ms, Ys) {
              const qs = Ms - this.enteredLayerAtMs < 15e3 ? this.pickPreferred(ss.root) : null,
                Ps = null !== qs && void 0 !== qs ? qs : this.restoredFromMemory ? null : this.pickDefault(ss.root);
              Ps && Ps !== as && this.setFocus(Ps)
            } else {
              if (this.lastFocusedCentre && this.movedInLayer) {
                const Ms = this.pendingFocus;
                return this.focusNearest(ss.root, this.lastFocusedCentre), void(this.pendingFocus = Ms)
              }
              this.setFocus(this.pickPreferred(ss.root))
            }
        }
      }
      handleButtons(ss, Ms) {
        if (ss.wasPressed((0, zs.j)("menuToggleCursor"))) return QP(this.getHandoff()), !0;
        if (ss.wasPressed((0, zs.j)("menuBack"))) {
          const ss = (0, hs.j)(Ms.root);
          return ss ? this.setFocus(ss, {
            byUser: !0
          }) : hq(this, Ms.root) || ((0, hs.d)(Ms.root) ? this.returnToOpener(Ms.root) : this.backToStrip(Ms.root) || oP()), !0
        }
        const qs = (0, zs.j)("menuConfirm");
        var Ps, as;
        ss.wasPressed(qs) && (this.confirmPressedOn = this.focused, this.confirmRepeatKey = null !== (Ps = null === (as = this.focused) || void 0 === as ? void 0 : as.getAttribute("data-pad-repeat")) && void 0 !== Ps ? Ps : null, this.confirmRepeated = ss.wokeDevice, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now()));
        if (ss.wasReleased(qs)) {
          const ss = this.confirmPressedOn;
          if (this.confirmPressedOn = null, ss && !this.confirmRepeated && ss === this.focused && ss.isConnected && !(0, sM.s)(ss)) {
            const qs = ss.matches("[data-pad-tab]") ? ss.closest(uP) : null;
            qs ? this.enterTab(ss, qs, Ms.root, performance.now()) : this.activate(ss)
          }
          return !0
        }
        return this.repeatConfirm(ss, qs), MP(this, ss, Ms)
      }
      repeatConfirm(ss, Ms) {
        const qs = this.confirmPressedOn;
        qs && null !== this.confirmRepeatKey && ss.isHeld(Ms) && (qs === this.focused && qs.isConnected && !(0, sM.s)(qs) && qs.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? qs.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.confirmRepeated = !0, this.activate(qs)) : this.confirmRepeatKey = null)
      }
      backToStrip(ss) {
        const Ms = this.focused;
        if (!(0, ds.k)().menuBackToCategories) return !1;
        const qs = null !== Ms && void 0 !== Ms && Ms.isConnected ? this.tabStripNav.backToStrip(Ms, this.getEnabledCandidates(ss), ss) : null;
        return qs && this.setFocus(qs, {
          byUser: !0
        }), null !== qs
      }
      returnToOpener(ss) {
        const Ms = this.lastActivatedKey;
        Ms && (this.lastActivatedKey = null, this.focusWhenFound((() => {
          var qs;
          return null !== (qs = this.getEnabledCandidates(ss).find((ss => (0, hs.E)(ss) === Ms))) && void 0 !== qs ? qs : null
        })))
      }
      activate(ss) {
        var Ms;
        if ((0, IP.d)(ss) || (0, hs.H)(ss)) return;
        this.lastActivatedKey = null !== (Ms = (0, hs.E)(ss)) && void 0 !== Ms ? Ms : this.lastActivatedKey, this.lastActivated = ss, this.lastActivatedAtMs = performance.now(), this.rememberFocus(ss);
        const qs = this.layerRoot;
        if (qs) {
          const Ms = new Set(qs.querySelectorAll(eP)),
            Ps = new Set(qs.querySelectorAll(`[data-pad-initial-area], ${VP}`)),
            as = this.lastActivatedAtMs;
          this.focusWhenFound((() => {
            var as;
            return (0, sM.q)(ss, qs) ? null : null !== (as = this.pickDefault(qs, {
              exclude: Ms
            })) && void 0 !== as ? as : this.pickNewAreaStart(qs, Ps)
          }), 5e3, (() => ss.isConnected && (0, sM.s)(ss) && performance.now() - as < 6e4))
        }(0, hs.c)(ss), (0, hs.f)(ss)
      }
      handleDirections(ss, Ms, qs, Ps) {
        const as = Iq(Ms.layer.kind) ? (0, zs.j)("chat") : null;
        for (const gs of Bs.G) {
          this.dpadRepeats.get(gs).update(ss.isHeld(gs), qs) && (gs !== as || ss.wasPressed(gs)) && this.move(Ms.root, gs, qs, !0)
        }
        const Ys = Ps ? (0, Bs.m)(ss.leftStick, (0, ds.k)().moveDeadzone) : {
            x: 0,
            y: 0
          },
          bs = this.stickRepeat.update((0, Bs.ob)(Ys), qs);
        if (bs && this.move(Ms.root, bs, qs, !0), this.retryMove && qs >= this.retryMove.atMs) {
          const {
            direction: ss
          } = this.retryMove;
          this.retryMove = null, this.move(Ms.root, ss, qs, !1)
        }
      }
      move(ss, Ms, qs, Ps) {
        var as;
        let Ys = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.pendingFocus && this.pendingFocus === (null === (as = this.tabOpenWait) || void 0 === as ? void 0 : as.wait) && Ms === this.tabOpenWait.direction) return;
        this.pendingFocus = null;
        const bs = this.focused;
        if (!bs || !bs.isConnected) {
          const Ms = this.pickInitial(ss);
          return void(Ms && this.setFocus(Ms, {
            byUser: !0
          }))
        }
        const gs = "Left" === Ms || "Right" === Ms,
          vs = gs ? (0, IP.d)(bs) : null;
        if (vs) return void vs.adjust("Left" === Ms ? -1 : 1);
        const Fs = ss => null !== ss.closest("[data-pad-friends-column]"),
          zs = Fs(bs),
          Xs = jP(bs),
          ds = gs || bs.closest(uP) ? null : (ss => {
            const Ms = new Map;
            return qs => {
              const Ps = qs.closest(uP);
              if (!Ps) return !1;
              let as = Ms.get(Ps);
              if (void 0 === as) {
                const qs = jP(Ps);
                as = Gq(ss, qs) && (qs.right <= ss.left || qs.left >= ss.right), Ms.set(Ps, as)
              }
              return as
            }
          })(Xs),
          os = null !== bs.closest(NP),
          Bs = this.getEnabledCandidates(ss).filter((ss => ss !== bs && (gs || Fs(ss) === zs) && !(null !== ds && void 0 !== ds && ds(ss)) && (os || !ss.closest(NP)))),
          Os = Bs.map(jP),
          is = ps(bs, "y", ss),
          Ds = xs(is);
        if (!Ys && !Ls(Xs, Ds)) {
          const ss = Bs.filter(((ss, Ms) => Ls(Os[Ms], Ds)));
          if (ss.length > 0) {
            const Ms = {
              x: Ds.left + Ds.width / 2,
              y: Ds.top + Ds.height / 2
            };
            return void this.setFocus(ss[cq(Ms, ss.map(jP))], {
              byUser: !0
            })
          }
        }
        const ts = gs ? ((ss, Ms, qs) => {
            const Ps = jP(ss),
              as = ss.closest(uP),
              Ys = as ? jP(as) : null;
            return Ms.map(((Ms, bs) => {
              const gs = qs[bs];
              if (gs.bottom > Ps.top && gs.top < Ps.bottom) return !0;
              const vs = Ms.closest(uP);
              if (as && Ys) return vs !== as && (null !== vs || gs.bottom <= Ys.top || gs.top >= Ys.bottom);
              if (vs) return !Gq(Ps, jP(vs));
              let Fs = ss;
              for (let qs = ss.parentElement; qs && !qs.contains(Ms); qs = qs.parentElement) Fs = qs;
              const zs = jP(Fs);
              return gs.right > zs.left && gs.left < zs.right
            }))
          })(bs, Bs, Os) : void 0,
          Gs = gs && !bs.closest(uP) ? (ss => ss.map((ss => !ss.closest(xP))))(Bs) : void 0,
          Zs = ((ss, Ms) => {
            const qs = [];
            for (let as = ss; as; as = as.parentElement) qs.push(as);
            const Ps = new Map;
            return qs.forEach(((ss, Ms) => {
              Ps.set(ss, qs.length - 1 - Ms)
            })), Ms.map((ss => {
              for (let Ms = ss; Ms; Ms = Ms.parentElement) {
                const ss = Ps.get(Ms);
                if (void 0 !== ss) return ss
              }
              return -1
            }))
          })(bs, Bs),
          Us = gs ? "x" : "y",
          Qs = ps(bs, Us, ss);
        let Ws = Zq(Xs, Os, Ms, Zs, ts, Gs);
        if (Ws >= 0 && Qs && !Qs.contains(Bs[Ws])) {
          const ss = Bs.flatMap(((ss, Ms) => Qs.contains(ss) ? [Ms] : [])),
            qs = Ms => Ms && ss.map((ss => Ms[ss])),
            Ps = Zq(Xs, ss.map((ss => Os[ss])), Ms, ss.map((ss => Zs[ss])), qs(ts), qs(Gs));
          Ws = Ps >= 0 ? ss[Ps] : Ws
        }
        if (Ws >= 0) return void this.moveTo(bs, Bs[Ws], Bs, ss, Ms, Ys);
        if (!Ps) return;
        const Es = "Right" === Ms || "Down" === Ms ? 1 : -1;
        if (Qs && Is(Qs, Us, Es)) {
          const ss = "y" === Us ? Qs.clientHeight : Qs.clientWidth;
          ks(Qs, Us, Es * ss * .5), this.retryMove = {
            direction: Ms,
            atMs: qs + 80
          }
        }
      }
      moveTo(ss, Ms, qs, Ps, as, Ys) {
        const bs = this.tabStripNav.findTabContent(ss, Ms, qs);
        bs && "true" !== ss.dataset.padSelected ? this.openTab(ss, bs, Ps, as) : Ys && !bs || this.setFocus(this.tabStripNav.redirect(ss, Ms, qs, Ps), {
          byUser: !0
        })
      }
      openTab(ss, Ms, qs, Ps) {
        const as = Ms.parentElement;
        (0, hs.c)(ss), this.focusWhenFound((() => "true" !== ss.dataset.padSelected ? null : Ms.isConnected ? this.tabStripNav.pickContentStart(Ms, this.getEnabledCandidates(qs), qs) : as ? this.tabStripNav.pickReplacedContentStart(ss, as, this.getEnabledCandidates(qs), qs) : null), 3e3), this.tabOpenWait = {
          wait: this.pendingFocus,
          direction: Ps
        }
      }
      enterTab(ss, Ms, qs, Ps) {
        this.move(qs, (ss => {
          const Ms = [...ss.querySelectorAll(fP)].filter((Ms => Ms.closest(AP) === ss));
          if (Ms.length >= 2) {
            const ss = Ms[0].getBoundingClientRect(),
              qs = Ms[1].getBoundingClientRect();
            return Math.abs(qs.top - ss.top) > Math.abs(qs.left - ss.left) ? "Right" : "Down"
          }
          const qs = ss.getBoundingClientRect();
          return qs.height > qs.width ? "Right" : "Down"
        })(Ms), Ps, !1, !0), this.focused !== ss || this.pendingFocus || this.activate(ss)
      }
      handleScroll(ss, Ms) {
        const qs = (0, Bs.m)(ss.rightStick, .2);
        if (0 === qs.x && 0 === qs.y) return void(this.scrollRemainder = {
          x: 0,
          y: 0
        });
        const Ps = ss.dtMs / 1e3;
        for (const Ys of ["x", "y"]) {
          var as;
          const ss = qs[Ys];
          if (0 === ss) continue;
          const bs = null !== (as = ps(this.focused, Ys, Ms.root)) && void 0 !== as ? as : Ks(Ms.root, Ys);
          if (!bs) continue;
          const gs = Math.sign(ss) * ss * ss * 1500 * Ps + this.scrollRemainder[Ys],
            vs = Math.trunc(gs);
          this.scrollRemainder[Ys] = gs - vs, 0 !== vs && (ks(bs, Ys, vs), this.scrolledInLayer = !0)
        }
      }
    };
    var qa = qs(10114);
    var Pa = qs(10672);
    const aa = {
        duration: 80,
        strongMagnitude: .2,
        weakMagnitude: .2,
        needsPadInUse: !1
      },
      Ya = {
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
          ...aa,
          minIntervalMs: 1e3
        },
        preview: {
          ...aa,
          minIntervalMs: 0
        }
      };
    const ba = new class {
        constructor(ss) {
          this.deps = ss, this.lastPlayedMs = {}, this.loggedFailure = !1, this.logFailure = ss => {
            this.loggedFailure || (this.loggedFailure = !0, console.warn("Controller vibration failed; further failures are not logged.", ss))
          }
        }
        play(ss, Ms) {
          const qs = Ya[ss];
          if (!this.deps.isVibrationOn() || qs.needsPadInUse && !this.deps.isPadInUse()) return !1;
          const Ps = this.lastPlayedMs[ss];
          if (void 0 !== Ps && Ms - Ps < qs.minIntervalMs) return !1;
          const as = this.deps.getActuator();
          if (!as) return !1;
          this.lastPlayedMs[ss] = Ms;
          const {
            duration: Ys,
            strongMagnitude: bs,
            weakMagnitude: gs
          } = qs;
          try {
            as.playEffect("dual-rumble", {
              duration: Ys,
              strongMagnitude: bs,
              weakMagnitude: gs
            }).catch(this.logFailure)
          } catch (vs) {
            this.logFailure(vs)
          }
          return !0
        }
      }({
        getActuator: () => (ss => {
          const Ms = null === ss || void 0 === ss ? void 0 : ss.vibrationActuator;
          return "function" === typeof(null === Ms || void 0 === Ms ? void 0 : Ms.playEffect) ? Ms : null
        })(bs.i.getActiveGamepad()),
        isVibrationOn: () => (0, ds.k)().vibration,
        isPadInUse: os.i
      }),
      ga = ss => {
        ba.play(ss, performance.now())
      };
    var va = qs(10120),
      Fa = qs(4604),
      za = qs(800),
      Xa = qs(36),
      da = qs(1072);
    class oa {
      constructor(ss) {
        this.deps = ss
      }
      check() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const Ms = this.deps.isPadActive() ? this.deps.getPadFamily() : null;
        if (!Ms) return "skipped";
        const qs = ss ? this.deps.getVisitId() : this.deps.peekVisitId();
        return null === qs || this.deps.readReportedVisitId() === qs ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(qs), this.deps.mz(Ms, this.deps.getInputType()), "reported") : "notReady"
      }
    }
    const Ba = "controllerUsageReportedVisit";
    var Oa = qs(1666),
      Ja = qs(2114),
      ia = qs(1048),
      Da = qs(1777),
      ta = qs(1511);
    const Ga = ss => ({
        translationKey: `controller:${ss}`
      }),
      Za = {
        A: "A",
        B: "B",
        X: "X",
        Y: "Y",
        LB: "LB",
        RB: "RB",
        LT: "LT",
        RT: "RT",
        View: Ga("padButtonView"),
        Menu: Ga("padButtonMenu"),
        LS: "L3",
        RS: "R3",
        Up: Ga("padButtonDpadUp"),
        Down: Ga("padButtonDpadDown"),
        Left: Ga("padButtonDpadLeft"),
        Right: Ga("padButtonDpadRight"),
        Home: Ga("padButtonHome"),
        LeftStick: Ga("padButtonLeftStick"),
        RightStick: Ga("padButtonRightStick")
      },
      Ua = {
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
          View: Ga("padButtonCreate"),
          Menu: Ga("padButtonOptions")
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
      Qa = (ss, Ms) => {
        var qs;
        const Ps = null !== (qs = Ua[ss][Ms]) && void 0 !== qs ? qs : Za[Ms];
        return "string" === typeof Ps ? Ps : (0, as.B)(ta.f.get().getCurrentLanguageCode(), Ps.translationKey)
      },
      Wa = ss => {
        let {
          glyph: Ms,
          family: qs,
          className: Ps
        } = ss;
        const as = (0, os.z)(),
          Ys = null !== qs && void 0 !== qs ? qs : as,
          bs = (0, va.e)(Ys, Ms);
        return (0, fs.jsx)("span", {
          className: As()("ControllerGlyph", Ps),
          role: "img",
          "aria-label": Qa(Ys, Ms),
          style: {
            "--pad-glyph-mask": `url(${bs})`,
            "--pad-glyph-aspect": (0, va.d)(Ys, Ms)
          }
        })
      };
    var Ea = qs(2334);
    const ca = ss => {
      let {
        action: Ms
      } = ss;
      const {
        t: qs
      } = (0, as.H)();
      switch (Ms.kind) {
        case "reload":
          return (0, fs.jsx)("span", {
            children: qs("controller:gameplayReload")
          });
        case "specialAction":
          return null;
        case "customButton":
          return (0, fs.jsx)(Ea.c, {
            text: Ms.description ? [{
              icon: Ms.icon
            }, ` ${Ms.description}`] : [{
              icon: Ms.icon
            }]
          });
        case "touchButton":
          return (0, fs.jsx)(Ea.c, {
            text: Ms.label
          })
      }
    };
    var Sa = qs(10678);
    const pa = ss => {
      let {
        hold: Ms
      } = ss;
      return (0, fs.jsx)("div", {
        className: "DropStackFillTrack",
        style: {
          "--pad-drop-stack-hold": `${Ms.holdMs}ms`
        },
        children: (0, fs.jsx)("div", {
          className: "DropStackFillBar"
        })
      }, Ms.id)
    };
    var Ha = qs(10703),
      Ka = qs(10712),
      na = qs(10718),
      Ia = qs(10697);
    const ka = () => {
        const {
          gameState: ss
        } = (0, vs.p)(["gameState"]), Ms = (0, os.w)(), [Ps, as] = (0, Ts.useState)(!1), [Ys, bs] = (0, Ts.useState)(!1);
        return (0, Ts.useEffect)((() => {
          "inGame" === ss && as(!0)
        }), [ss]), (0, Ts.useEffect)((() => {
          if (!Ps) return;
          let ss = null,
            Ms = !1;
          return (ia.J ? Promise.all([qs.e(92), qs.e(116), qs.e(333), qs.e(334), qs.e(284), qs.e(226), qs.e(115)]).then((() => qs(44074))).then((ss => ss.startWasmPadGameplay)) : Promise.all([qs.e(92), qs.e(291), qs.e(290), qs.e(123), qs.e(96), qs.e(93), qs.e(97), qs.e(94), qs.e(95), qs.e(219), qs.e(287), qs.e(99), qs.e(116), qs.e(280), qs.e(142), qs.e(122), qs.e(293), qs.e(224), qs.e(140), qs.e(113), qs.e(98), qs.e(188), qs.e(189), qs.e(284), qs.e(223)]).then((() => qs(44189))).then((ss => ss.startPadGameplay))).then((qs => {
            Ms || (ss = qs())
          })).catch((ss => {
            console.error("Pad gameplay failed to load", ss), Ms || bs(!0)
          })), () => {
            var qs;
            Ms = !0, null === (qs = ss) || void 0 === qs || qs()
          }
        }), [Ps]), (0, Ts.useEffect)((() => {
          Ys && Ms && (bs(!1), Oa.NotificationProvider.showPromptPopup({
            title: "controller:gameplayLoadFailedTitle",
            subtitle: "controller:gameplayLoadFailedSubtitle",
            confirmText: "settingsMenu:reloadPagePopupConfirm",
            confirmTooltip: "",
            cancelText: "general:cancel",
            cancelTooltip: ""
          }).getResult().then((ss => {
            !0 === ss && (0, Ja.reloadBloxd)()
          })))
        }), [Ys, Ms]), (0, fs.jsxs)(fs.Fragment, {
          children: [(0, fs.jsx)(xa, {}), (0, fs.jsx)(La, {}), (0, fs.jsx)(Ta, {})]
        })
      },
      xa = () => {
        const {
          t: ss
        } = (0, as.H)(), Ms = (0, os.w)(), {
          gameState: qs,
          isUiHidden: Ps
        } = (0, vs.p)(["gameState", "isUiHidden"]), {
          hideButtonHints: Ys
        } = (0, ds.q)(), bs = (0, Sa.i)(), gs = (0, Sa.m)(), [Fs, Xs] = (0, Ts.useState)(na.e);
        return (0, Da.f)(Ia.s, Xs), !Ms || Ys || Ps || "inGame" !== qs || !bs && !Fs ? null : (0, fs.jsxs)("div", {
          className: "PadActionHint SmallTextBold",
          children: [bs && (0, fs.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, fs.jsx)(Wa, {
              glyph: (0, zs.j)("actionButton")
            }), (0, fs.jsx)(ca, {
              action: bs
            }), gs && (0, fs.jsx)("span", {
              className: "PadActionHintMore",
              children: ss("controller:gameplayActionWheelHint")
            })]
          }), Fs && (0, fs.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, fs.jsx)(Wa, {
              glyph: (0, zs.j)("pickBlock")
            }), (0, fs.jsx)("span", {
              children: ss("controller:gameplayPickBlock")
            })]
          })]
        })
      },
      La = () => {
        const {
          t: ss
        } = (0, as.H)(), Ms = (0, os.w)(), {
          gameState: qs,
          isUiHidden: Ps
        } = (0, vs.p)(["gameState", "isUiHidden"]), [Ys, bs] = (0, Ts.useState)(Ha.d);
        return (0, Da.f)(Ia.r, bs), Ms && !Ps && "inGame" === qs && Ys ? (0, fs.jsxs)("div", {
          className: "PadDropStackFill SmallTextBold",
          children: [(0, fs.jsx)("span", {
            children: ss("controller:gameplayDropStack")
          }), (0, fs.jsx)(pa, {
            hold: Ys
          })]
        }) : null
      },
      Ta = () => {
        const {
          t: ss
        } = (0, as.H)(), Ms = (0, os.w)(), {
          gameState: qs,
          isUiHidden: Ps
        } = (0, vs.p)(["gameState", "isUiHidden"]), {
          hideButtonHints: Ys
        } = (0, ds.q)(), [bs, gs] = (0, Ts.useState)(Ka.d);
        return (0, Da.f)(Ia.n, gs), Ms && !Ps && "inGame" === qs && bs ? (0, fs.jsxs)("div", {
          className: "PadAttackLatchedHint SmallTextBold",
          children: [!Ys && (0, fs.jsx)(Wa, {
            glyph: (0, zs.j)("attack")
          }), (0, fs.jsx)("span", {
            children: ss("controller:gameplayAttackLatched")
          })]
        }) : null
      };
    var la = qs(10721),
      Aa = qs(2402),
      fa = qs(3819),
      Ra = qs(10096);
    const ya = ss => ss && !(0, la.d)(Aa.d.get("shopInfo")),
      Ca = () => {
        const ss = "inGame" === (0, vs.p)(["gameState"]).gameState;
        return (0, fa.h)("shopInfo", (() => {
          (0, Ra.f)(ya(ss))
        })), (0, Ts.useEffect)((() => {
          (0, Ra.f)(ya(ss))
        }), [ss]), null
      },
      ea = () => {
        const {
          t: ss
        } = (0, as.H)(), {
          hideButtonHints: Ms
        } = (0, ds.q)();
        (0, os.z)();
        const qs = (0, fM.m)();
        return (0, Ts.useEffect)((() => (() => {
          const ss = Xs.d.register({
              name: "inventory",
              isActive: bq.isActive,
              onFrame: bq.onFrame,
              onDeactivate: bq.onDeactivate,
              wakePressActs: bq.wakePressActs
            }),
            Ms = ss => {
              bq.noteRealPointer(ss), bq.shouldBlockRealPointer(ss) && ss.stopPropagation()
            };
          for (const bs of gq) window.addEventListener(bs, Ms, !0);
          const qs = (0, ms.h)((() => {
              "inventory" !== Xs.d.getActiveConsumerName() && bq.forgetSurface()
            })),
            Ps = ss => {
              const Ms = ss.target;
              (0, os.i)() && (0, Vs.i)(Ms) && Ms.closest(QM) && (0, ms.f)() && (0, ms.o)(Ms)
            };
          document.addEventListener("focusout", Ps, !0);
          const {
            invalidate: as,
            onScroll: Ys
          } = bq.targets;
          return document.addEventListener("scroll", Ys, !0), window.addEventListener("resize", as), () => {
            ss(), qs();
            for (const ss of gq) window.removeEventListener(ss, Ms, !0);
            document.removeEventListener("scroll", Ys, !0), document.removeEventListener("focusout", Ps, !0), window.removeEventListener("resize", as), bq.targets.disconnect()
          }
        })()), []), (0, fs.jsxs)(fs.Fragment, {
          children: [(0, fs.jsx)(es, {
            placer: bq.ring,
            className: "InventorySlotCursorRing"
          }), qs.showing && !Ms && (0, fs.jsx)("div", {
            className: "InventorySlotCursorHints SmallTextBold",
            children: rs(qs).map((Ms => {
              let {
                actions: Ps,
                labelKey: as
              } = Ms;
              return (0, fs.jsxs)("div", {
                className: "InventorySlotCursorHint",
                children: [Ps.map((ss => (0, fs.jsx)(Wa, {
                  glyph: (0, zs.j)(ss)
                }, ss))), (0, fs.jsx)("span", {
                  children: ss(`controller:${as}`)
                }), "inventoryDrop" === as && qs.dropStackHold && (0, fs.jsx)(pa, {
                  hold: qs.dropStackHold
                })]
              }, as)
            }))
          })]
        })
      },
      ha = [{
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
      Na = ss => Array.from(ss).map((ss => ({
        type: "char",
        char: ss,
        width: 1
      }))),
      ua = function(ss) {
        return {
          type: "command",
          command: ss,
          width: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1
        }
      },
      Va = [ua("page", 2), ua("otherPage"), ua("caretLeft"), ua("space", 3), ua("caretRight"), ua("close", 1.5), ua("submit", 1.5)],
      wa = [ua("page", 2), ua("otherPage"), ua("caretLeft"), ua("space", 2), ua("caretRight"), ua("newline"), ua("close", 1.5), ua("submit", 1.5)],
      ra = [
        [...Na("1234567890"), ua("backspace")], Na("qwertyuiop/"), Na("asdfghjkl'?"), [ua("shift", 2), ...Na("zxcvbnm,.")]
      ],
      ja = [
        [...Na("1234567890"), ua("backspace")], Na("!@#$%^&*()/"), Na('-_=+[]{};:"'), Na("~`|\\<>'\u20ac\xa3,.")
      ],
      ma = {
        letters: ra,
        accents: [
          [...Na("1234567890"), ua("backspace")], Na("\xe1\xe9\xed\xf3\xfa\xe0\xe8\xec\xf2\xf9\xf1"), Na("\xe2\xea\xee\xf4\xfb\xe4\xeb\xef\xf6\xfc\xe7"), [ua("shift", 2), ...Na("\xe3\xf5\xdf\u0153\u011f\u015f\u0131\xbf\xa1")]
        ],
        symbols: ja
      },
      sY = new Set(["de", "es", "fr", "it", "nl", "pt", "pt-BR", "tr", "vi"]),
      MY = (ss, Ms) => "letters" === ss ? Ms ? {
        page: "accents",
        otherPage: "symbols"
      } : {
        page: "symbols",
        otherPage: "accents"
      } : {
        page: "letters",
        otherPage: "accents" === ss ? "symbols" : "accents"
      },
      qY = function(ss, Ms) {
        const qs = ((ss, Ms) => [...ma[ss], Ms ? wa : Va])(ss, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
        if (0 === Ms) return qs;
        const Ps = Math.min(2, PY(qs[0]) / Ms);
        return [Array.from({
          length: Ms
        }, ((ss, Ms) => ({
          type: "phrase",
          phraseIndex: Ms,
          width: Ps
        }))), ...qs]
      },
      PY = ss => ss.reduce(((ss, Ms) => ss + Ms.width), 0),
      aY = ss => Math.max(...ss.map(PY)),
      YY = (ss, Ms) => {
        const qs = ss[Ms.row];
        let Ps = (aY(ss) - PY(qs)) / 2;
        for (let as = 0; as < Ms.col; as++) Ps += qs[as].width;
        return Ps + qs[Ms.col].width / 2
      },
      bY = (ss, Ms, qs) => {
        let Ps = 0,
          as = 1 / 0;
        for (let Ys = 0; Ys < ss[Ms].length; Ys++) {
          const bs = Math.abs(YY(ss, {
            row: Ms,
            col: Ys
          }) - qs);
          bs < as - 1e-9 && (Ps = Ys, as = bs)
        }
        return Ps
      },
      gY = (ss, Ms) => {
        const qs = Math.max(0, Math.min(ss.length - 1, Ms.row));
        return {
          row: qs,
          col: Math.max(0, Math.min(ss[qs].length - 1, Ms.col))
        }
      },
      vY = (ss, Ms, qs) => "once" === ss && Ms - qs <= 400 ? "caps" : "off" === ss ? "once" : "off",
      FY = (ss, Ms) => "once" === ss && (ss => ss.toLowerCase() !== ss.toUpperCase())(Ms) ? "off" : ss,
      zY = (ss, Ms, qs) => {
        if ("symbols" === Ms || "off" === qs) return ss;
        const Ps = ss.toUpperCase();
        return 1 === Ps.length ? Ps : ss
      };
    var XY = qs(10590),
      dY = qs(10731);
    const oY = {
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
      BY = ["Mg", "nameTag"],
      OY = ss => {
        const Ms = ss.target instanceof HTMLTextAreaElement && !BY.includes(ss.kind);
        return qY(ss.page, "chat" === ss.kind ? dY.f.length : 0, Ms)
      },
      JY = ss => {
        const Ms = ss.getBoundingClientRect(),
          qs = window.innerHeight,
          Ps = Ms.top + Ms.height / 2 < qs / 2 ? "bottom" : "top",
          as = "bottom" === Ps ? qs - Ms.bottom - 6 : Ms.top - 6;
        return {
          placement: Ps,
          maxHeightPx: Math.min(.46 * qs, Math.max(.3 * qs, as))
        }
      },
      iY = ss => {
        (0, Hq.k)(ss) ? (0, Hq.d)().close(): (Ma.noteChosenStop(ss), ss.blur())
      };
    class DY {
      constructor(ss) {
        this.host = ss, this.lastShiftPressMs = -1 / 0, this.phraseTexts = [], this.phrasesFill = !1
      }
      setPhraseRow(ss, Ms) {
        this.phraseTexts = ss, this.phrasesFill = Ms
      }
      pressKey(ss) {
        const Ms = this.host.getState(),
          qs = OY(Ms),
          Ps = qs[ss.row][ss.col];
        this.host.setState({
          ...Ms,
          focus: ss,
          preferredX: YY(qs, ss)
        }), "char" === Ps.type ? this.typeChar(Ps.char) : "command" === Ps.type ? this.runCommand(Ps.command) : this.sendPhrase(Ps.phraseIndex)
      }
      runCommand(ss) {
        const Ms = this.host.getState();
        switch (ss) {
          case "backspace":
            (0, Vs.b)(Ms.target);
            break;
          case "space":
            (0, Vs.e)(Ms.target, " ");
            break;
          case "newline":
            (0, Vs.e)(Ms.target, "\n");
            break;
          case "caretLeft":
            (0, Vs.m)(Ms.target, -1);
            break;
          case "caretRight":
            (0, Vs.m)(Ms.target, 1);
            break;
          case "shift": {
            const ss = performance.now();
            this.host.setState({
              ...Ms,
              shift: vY(Ms.shift, ss, this.lastShiftPressMs)
            }), this.lastShiftPressMs = ss;
            break
          }
          case "page":
          case "otherPage": {
            const qs = MY(Ms.page, Ms.accentsFirst)[ss];
            this.host.setState({
              ...Ms,
              page: qs,
              focus: gY(OY({
                ...Ms,
                page: qs
              }), Ms.focus)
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
            (0, Hq.k)(Ms.target) && (0, Hq.d)().selectNextChannel()
        }
      }
      submit() {
        var ss, Ms;
        const {
          target: qs
        } = this.host.getState();
        this.host.hide(), (0, Hq.k)(qs) ? (0, Hq.d)().submit() : (Ma.noteChosenStop(qs), null === (ss = (Ms = (0, Hq.g)(qs)).submit) || void 0 === ss || ss.call(Ms), document.activeElement === qs && qs.blur())
      }
      close() {
        const {
          target: ss
        } = this.host.getState();
        this.host.hide(), iY(ss)
      }
      typeChar(ss) {
        const {
          target: Ms,
          page: qs,
          shift: Ps
        } = this.host.getState();
        (0, Vs.e)(Ms, zY(ss, qs, Ps)), this.host.setState({
          ...this.host.getState(),
          shift: FY(Ps, ss)
        })
      }
      sendPhrase(ss) {
        if (this.phrasesFill) {
          const {
            target: Ms
          } = this.host.getState(), qs = this.phraseTexts[ss];
          qs && (Ms.setSelectionRange(0, Ms.value.length), (0, Vs.e)(Ms, qs))
        } else dY.i.claim(performance.now()) && (this.host.hide(), (0, Hq.d)().sendLine(this.phraseTexts[ss]))
      }
    }
    var tY = qs(10609);
    const GY = {
        initialDelayMs: 380,
        intervalMs: 85
      },
      ZY = {
        initialDelayMs: 400,
        intervalMs: 55
      };
    class UY {
      constructor(ss, Ms) {
        this.host = ss, this.editor = Ms, this.lastDirection = null, this.navRepeat = new Bs.e((0, Os.e)(GY)), this.commandRepeats = new Map(ha.filter((ss => {
          let {
            repeats: Ms
          } = ss;
          return Ms
        })).map((ss => {
          let {
            command: Ms
          } = ss;
          return [Ms, (0, Os.e)(ZY)]
        })))
      }
      reset() {
        this.navRepeat.reset();
        for (const ss of this.commandRepeats.values()) ss.reset()
      }
      onVisibleFrame(ss) {
        const Ms = performance.now();
        for (const {
            command: as,
            action: Ys
          }
          of ha) {
          const qs = (0, zs.j)(Ys),
            Ps = this.commandRepeats.get(as);
          if ((Ps ? Ps.update(ss.isHeld(qs), Ms) : ss.wasPressed(qs)) && (this.editor.runCommand(as), !this.host.getState().visible)) return
        }
        if (ss.wasPressed((0, zs.j)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
        const qs = this.readNavDirection(ss);
        this.lastDirection = qs;
        const Ps = this.navRepeat.update(qs, Ms);
        Ps && this.navigate(Ps)
      }
      onHiddenFrame(ss, Ms) {
        var qs;
        if (ss.wasPressed((0, zs.j)("keyboardClose"))) return void iY(Ms);
        const Ps = (0, zs.j)("keyboardType");
        if (ss.wasPressed(Ps)) return Xs.d.consumeButton(Ps), void this.host.open(Ms);
        const as = this.readNavDirection(ss),
          Ys = null !== as && as !== this.lastDirection;
        if (this.lastDirection = as, !Ys || (0, Hq.k)(Ms)) return;
        const bs = (null === (qs = dP()) || void 0 === qs ? void 0 : qs.root.contains(Ms)) || null !== Ms.closest(".EntireInventoryWrapper");
        iY(Ms), bs && Xs.d.handOffHeldInput()
      }
      navigate(ss) {
        const Ms = this.host.getState();
        if ("Up" === ss && 0 === Ms.focus.row && "chat" === Ms.kind) return (0, Hq.d)().stepHistory(), void this.host.setState({
          ...Ms
        });
        const qs = ((ss, Ms, qs, Ps) => {
          if ("Left" === qs || "Right" === qs) {
            const Ps = ss[Ms.row].length,
              as = (Ms.col + ("Right" === qs ? 1 : -1) + Ps) % Ps,
              Ys = {
                row: Ms.row,
                col: as
              };
            return {
              pos: Ys,
              preferredX: YY(ss, Ys)
            }
          }
          const as = (Ms.row + ("Down" === qs ? 1 : -1) + ss.length) % ss.length;
          return {
            pos: {
              row: as,
              col: bY(ss, as, Ps)
            },
            preferredX: Ps
          }
        })(OY(Ms), Ms.focus, ss, Ms.preferredX);
        this.host.setState({
          ...Ms,
          focus: qs.pos,
          preferredX: qs.preferredX
        })
      }
      readNavDirection(ss) {
        for (const Ms of Bs.G)
          if (ss.isHeld(Ms)) return Ms;
        return (0, Bs.ob)((0, Bs.m)(ss.leftStick, (0, ds.k)().moveDeadzone))
      }
    }
    const QY = ["Up", "Down", "Left", "Right"],
      WY = new Set(["CapsLock", "Control", "Fn", "FnLock", "Hyper", "NumLock", "ScrollLock", "Shift", "Super"]);
    const EY = new class {
      constructor() {
        this.state = oY, this.listeners = new Set, this.ownedField = null, this.pendingChatInput = null, this.pendingChatTimeout = 0, this.savedInputMode = null, this.editor = new DY(this), this.padInput = new UY(this, this.editor)
      }
      getState() {
        return this.state
      }
      setState(ss) {
        const Ms = ss.visible !== this.state.visible;
        this.state = ss;
        for (const qs of this.listeners) qs();
        Ms && Fs.l.ez(tY.d, ss.visible)
      }
      subscribe(ss) {
        return this.listeners.add(ss), () => {
          this.listeners.delete(ss)
        }
      }
      install() {
        const ss = Xs.d.register({
            name: "keyboard",
            isActive: () => this.state.visible || (0, Vs.i)(document.activeElement),
            onFrame: ss => {
              this.onFrame(ss)
            },
            onDeactivate: () => {
              this.padInput.reset()
            },
            wakePressActs: ss => QY.includes(ss) || !this.state.visible && ss === (0, zs.j)("keyboardType")
          }),
          Ms = ss => {
            const Ms = ss.target;
            (0, Vs.i)(Ms) && (Ms === this.pendingChatInput || (0, os.i)() ? this.open(Ms) : this.state.visible && Ms !== this.state.target && (this.ownedField = null, this.hide()))
          },
          qs = () => {
            setTimeout((() => {
              this.releaseLostField()
            }), 0)
          },
          Ps = ss => {
            ss.isTrusted && this.state.visible && (ss => !ss.repeat && !WY.has(ss.key) && !(0, XY.e)(ss.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(ss.key))(ss) && this.hide()
          },
          as = () => {
            this.state.visible && this.setState({
              ...this.state,
              ...JY(this.state.target)
            })
          };
        document.addEventListener("focusin", Ms, !0), document.addEventListener("focusout", qs, !0), window.addEventListener("keydown", Ps, !0), window.addEventListener("resize", as);
        const Ys = Fs.l.subscribe(Ia.e, (() => {
            this.openChat()
          })),
          bs = Fs.l.subscribe(tY.h, (ss => {
            this.openForField(ss)
          }));
        return () => {
          ss(), document.removeEventListener("focusin", Ms, !0), document.removeEventListener("focusout", qs, !0), window.removeEventListener("keydown", Ps, !0), window.removeEventListener("resize", as), Fs.l.unsubscribe(Ys), Fs.l.unsubscribe(bs), this.clearPendingChat(), this.hide(), this.ownedField = null
        }
      }
      openChat() {
        const ss = (0, Hq.d)();
        ss ? document.activeElement !== ss.input ? (this.clearPendingChat(), this.pendingChatInput = ss.input, this.pendingChatTimeout = window.setTimeout((() => {
          this.pendingChatInput = null
        }), 250), ss.open()) : this.open(ss.input) : console.warn("controllerOpenChat with no chat mounted")
      }
      openForField(ss) {
        (0, Vs.i)(ss) ? (document.activeElement !== ss && ss.focus(), document.activeElement === ss && this.open(ss)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", ss)
      }
      open(ss) {
        var Ms;
        if (this.clearPendingChat(), this.ownedField = ss, this.state.visible && this.state.target === ss) return;
        this.restoreInputMode(), (0, Vs.q)(ss), this.savedInputMode = ss.getAttribute("inputmode"), ss.setAttribute("inputmode", "none");
        const qs = {
          ...oY,
          visible: !0,
          target: ss,
          kind: (0, Hq.k)(ss) ? "chat" : null !== (Ms = (0, Hq.g)(ss).kind) && void 0 !== Ms ? Ms : null,
          accentsFirst: (Ps = ta.f.get().getCurrentLanguageCode(), sY.has(Ps)),
          ...JY(ss)
        };
        var Ps;
        const as = OY(qs),
          Ys = ((ss, Ms) => {
            for (let qs = 0; qs < ss.length; qs++) {
              const Ps = ss[qs].findIndex((ss => "char" === ss.type && ss.char === Ms));
              if (-1 !== Ps) return {
                row: qs,
                col: Ps
              }
            }
            return null
          })(as, "q");
        this.padInput.reset(), this.setState({
          ...qs,
          focus: Ys,
          preferredX: YY(as, Ys)
        })
      }
      hide() {
        this.state.visible && (this.restoreInputMode(), this.padInput.reset(), this.setState(oY))
      }
      onFrame(ss) {
        if (this.releaseLostField()) return;
        const Ms = document.activeElement;
        this.state.visible ? this.padInput.onVisibleFrame(ss) : (0, Vs.i)(Ms) && this.padInput.onHiddenFrame(ss, Ms)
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
    var cY = qs(10738),
      SY = qs(4251);
    const pY = new Map(ha.map((ss => {
        let {
          command: Ms,
          action: qs
        } = ss;
        return [Ms, qs]
      }))),
      HY = {
        letters: "ABC",
        accents: "\xe0\xe9",
        symbols: "&123"
      },
      KY = {
        chat: "controller:keyboardTargetChat",
        sign: "controller:keyboardTargetSign",
        nameTag: "controller:keyboardTargetNameTag",
        book: "controller:keyboardTargetBook",
        Mg: "controller:keyboardTargetBookTitle"
      },
      nY = ss => {
        const Ms = (() => {
          const [, ss] = (0, Ts.useReducer)((ss => ss + 1), 0);
          return ss
        })();
        (0, Ts.useEffect)((() => {
          if (!ss) return;
          const qs = ["input", "select", "selectionchange", "keyup", "pointerup"];
          for (const as of qs) ss.addEventListener(as, Ms);
          document.addEventListener("selectionchange", Ms);
          const Ps = new MutationObserver(Ms);
          return Ps.observe(ss, {
            attributeFilter: ["placeholder"]
          }), () => {
            Ps.disconnect();
            for (const Ps of qs) ss.removeEventListener(Ps, Ms);
            document.removeEventListener("selectionchange", Ms)
          }
        }), [ss, Ms])
      },
      IY = ss => {
        ss.preventDefault()
      },
      kY = ss => {
        "mouse" !== ss.pointerType && ss.preventDefault()
      },
      xY = () => {
        var ss;
        const {
          t: Ms
        } = (0, as.H)(), qs = (() => {
          const [ss, Ms] = (0, Ts.useState)(EY.getState());
          return (0, Ts.useEffect)((() => EY.subscribe((() => {
            Ms(EY.getState())
          }))), []), ss
        })(), Ps = (0, os.w)(), Ys = (0, Ts.useRef)(null);
        (0, ds.q)(), (0, os.z)(), (0, Ts.useEffect)((() => {
          const ss = EY.install(),
            Ms = null;
          return () => {
            ss(), null === Ms || void 0 === Ms || Ms()
          }
        }), []);
        const bs = (0, cY.r)(),
          gs = qs.visible && "chat" === qs.kind ? qs.target : null;
        nY(gs);
        const vs = null !== (ss = null === gs || void 0 === gs ? void 0 : gs.value) && void 0 !== ss ? ss : "",
          Fs = (0, dY.b)(vs, vs.startsWith("/") ? (0, SY.c)() : [], dY.f.length),
          Xs = vs.startsWith("/"),
          Bs = Xs ? dY.f.map(((ss, Ms) => {
            var qs;
            return null !== (qs = Fs[Ms]) && void 0 !== qs ? qs : ""
          })) : bs;
        if ((0, Ts.useEffect)((() => {
            EY.editor.setPhraseRow(Bs, Xs)
          })), (0, Ts.useEffect)((() => {
            const ss = Ys.current;
            if (ss) return ss.addEventListener("touchstart", IY, {
              passive: !1
            }), () => {
              ss.removeEventListener("touchstart", IY)
            }
          }), [qs.visible]), !qs.visible) return null;
        const Os = OY(qs),
          is = aY(Os),
          Ds = ss => "char" === ss.type ? zY(ss.char, qs.page, qs.shift) : "phrase" === ss.type ? Bs[ss.phraseIndex] : (ss => {
            switch (ss) {
              case "backspace":
                return "\u232b";
              case "shift":
                return "caps" === qs.shift ? "\u21ea" : "\u21e7";
              case "page":
              case "otherPage":
                return HY[MY(qs.page, qs.accentsFirst)[ss]];
              case "space":
                return Ms("controller:keyboardSpace");
              case "caretLeft":
                return "\u2190";
              case "caretRight":
                return "\u2192";
              case "newline":
                return "\u21b5";
              case "submit":
                return Ms("chat" === qs.kind ? "controller:keyboardSend" : "controller:keyboardDone");
              case "close":
                return "\u2715";
              case "channel":
                return "\u21c4"
            }
          })(ss.command),
          ts = ss => {
            EY.editor.pressKey(ss)
          };
        return (0, fs.jsxs)("div", {
          ref: Ys,
          className: As()(Hq.n, "top" === qs.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
            PadKeyboardMultiline: qs.target instanceof HTMLTextAreaElement
          }),
          style: {
            "--pad-keyboard-rows": Os.length,
            "--pad-keyboard-height": `${qs.maxHeightPx}px`
          },
          onPointerDown: kY,
          onMouseDown: IY,
          children: [(0, fs.jsx)(LY, {
            target: qs.target,
            label: qs.kind ? Ms(KY[qs.kind]) : qs.target.placeholder || Ms("controller:keyboardTargetText")
          }), (0, fs.jsx)("div", {
            className: "PadKeyboardRows",
            children: Os.map(((ss, Ms) => (0, fs.jsx)("div", {
              className: As()("PadKeyboardRow", {
                PadKeyboardPhraseRow: "phrase" === ss[0].type
              }),
              children: ss.map(((ss, as) => {
                const Ys = Ps && qs.focus.row === Ms && qs.focus.col === as,
                  bs = "command" === ss.type ? pY.get(ss.command) : void 0;
                return (0, fs.jsx)("div", {
                  className: "PadKeyboardKeySlot",
                  style: {
                    width: ss.width / is * 100 + "%"
                  },
                  children: (0, fs.jsxs)("div", {
                    className: As()("PadKeyboardKey", {
                      PadKeyboardKeyFocused: Ys,
                      PadKeyboardKeyCommand: "command" === ss.type,
                      PadKeyboardKeyPhrase: "phrase" === ss.type,
                      PadKeyboardKeyActive: "command" === ss.type && "shift" === ss.command && "off" !== qs.shift,
                      PadKeyboardKeySubmit: "command" === ss.type && "submit" === ss.command
                    }),
                    role: "button",
                    onClick: () => {
                      ts({
                        row: Ms,
                        col: as
                      })
                    },
                    onTouchEnd: ss => {
                      var qs, Ps;
                      ss.preventDefault(), qs = ss.changedTouches[0], Ps = ss.currentTarget.getBoundingClientRect(), qs && qs.clientX >= Ps.left && qs.clientX <= Ps.right && qs.clientY >= Ps.top && qs.clientY <= Ps.bottom && ts({
                        row: Ms,
                        col: as
                      })
                    },
                    children: [(0, fs.jsx)("span", {
                      className: "PadKeyboardKeyLabel",
                      children: Ds(ss)
                    }), Ps && bs && (0, fs.jsx)(Wa, {
                      className: "PadKeyboardKeyGlyph",
                      glyph: (0, zs.j)(bs)
                    })]
                  })
                }, as)
              }))
            }, Ms)))
          })]
        })
      },
      LY = ss => {
        let {
          target: Ms,
          label: qs
        } = ss;
        nY(Ms);
        const Ps = (0, Ts.useRef)(null),
          as = (0, Ts.useRef)(null),
          Ys = Ms instanceof HTMLTextAreaElement;
        (0, Ts.useLayoutEffect)((() => {
          const ss = Ps.current,
            Ms = as.current;
          Ys ? ss.scrollTop = Ms.offsetTop - ss.clientHeight / 2 : ss.scrollLeft = Ms.offsetLeft - ss.clientWidth / 2
        }));
        const {
          value: bs,
          start: gs,
          end: vs
        } = (0, Vs.r)(Ms), Fs = "password" === Ms.type ? "\u2022".repeat(bs.length) : bs;
        return (0, fs.jsxs)("div", {
          className: "PadKeyboardPreview",
          children: [(0, fs.jsx)("div", {
            className: "PadKeyboardPreviewLabel SmallTextBold",
            children: qs
          }), (0, fs.jsxs)("div", {
            ref: Ps,
            className: As()("PadKeyboardPreviewText", {
              PadKeyboardPreviewMultiline: Ys
            }),
            children: [(0, fs.jsx)("span", {
              children: Fs.slice(0, gs)
            }), (0, fs.jsx)("span", {
              ref: as,
              className: "PadKeyboardCaret"
            }), gs !== vs && (0, fs.jsx)("span", {
              className: "PadKeyboardPreviewSelection",
              children: Fs.slice(gs, vs)
            }), (0, fs.jsx)("span", {
              children: Fs.slice(vs)
            }), 0 === Fs.length && Ms.placeholder && Ms.placeholder !== qs && (0, fs.jsx)("span", {
              className: "PadKeyboardPreviewPlaceholder",
              children: Ms.placeholder
            })]
          })]
        })
      };
    var TY = qs(1740),
      lY = qs(5243);
    const AY = function() {
        for (var ss = arguments.length, Ms = new Array(ss), qs = 0; qs < ss; qs++) Ms[qs] = arguments[qs];
        return Ms.map(zs.j)
      },
      fY = (ss, Ms) => {
        const qs = Nq(ss);
        return qs ? [{
          glyphs: [qs],
          labelKey: Ms
        }] : []
      },
      RY = [".BottomMiddleElements", ".BottomLeftElements > *", ".BottomRightElements > *", ".MiddleTextBottom .MiddleText"],
      yY = "--pad-hint-bar-clearance",
      CY = "[data-pad-hint-bar-avoid]",
      eY = ss => {
        const Ms = [];
        for (const qs of ss)(0, sM.n)(qs) && Ms.push(qs.getBoundingClientRect());
        return Ms
      },
      hY = ss => {
        if (!ss) return null;
        const Ms = dP(),
          qs = Ms ? eY(((ss, Ms) => {
            const qs = ss.closest(CY);
            return qs ? [qs] : ("popup" === Ms ? document : ss).querySelectorAll(CY)
          })(Ms.root, Ms.layer.kind)) : [],
          Ps = !Ms || Ms.root.hasAttribute("data-pad-shows-hud");
        if (((0, lY.f)(null === Ms || void 0 === Ms ? void 0 : Ms.layer.kind, (0, lY.h)()) || Ps) && qs.push(...eY(document.querySelectorAll(RY.join(",")))), 0 === qs.length) return null;
        const {
          width: as,
          height: Ys
        } = ss.getBoundingClientRect(), bs = window.innerHeight - 8, gs = (0, lY.l)(bs, {
          width: as,
          height: Ys
        }, window.innerWidth / 2, qs, 8);
        return gs === bs ? null : Math.round(window.innerHeight - gs)
      },
      NY = ss => {
        const Ms = document.documentElement.style,
          qs = ss ? `${Math.round(window.innerHeight-ss.getBoundingClientRect().top)}px` : "";
        Ms.getPropertyValue(yY) !== qs && (qs ? Ms.setProperty(yY, qs) : Ms.removeProperty(yY))
      },
      uY = () => {
        const {
          t: ss
        } = (0, as.H)(), {
          hideButtonHints: Ms
        } = (0, ds.q)(), qs = (0, os.w)(), [Ps, Ys] = (0, Ts.useState)(!1), [bs, Fs] = (0, Ts.useState)([]), [Os, is] = (0, Ts.useState)(null), Ds = (0, Ts.useRef)(null), ts = (0, Ts.useRef)(null);
        (0, Da.f)(tY.d, (ss => {
          Ys(ss)
        })), (0, Da.f)(lY.j, (() => {
          var ss;
          null === (ss = ts.current) || void 0 === ss || ss.call(ts)
        }));
        const Gs = qs && !Ms && !Ps;
        return (0, Ts.useEffect)((() => {
          if (!Gs) return;
          let ss = null;
          const Ms = () => {
            const Ms = (() => {
                var ss;
                const Ms = Xs.d.getActiveConsumerName(),
                  qs = (0, lY.c)();
                if (qs) {
                  const ss = (0, zs.j)(qs),
                    Ms = "emoteWheel" === qs && "wheel" === (0, ds.k)().emoteButton || !(0, Bs.P)(Xs.d.getLastFrame().values, ss) ? {
                      glyphs: AY("menuConfirm"),
                      labelKey: "controller:menusSelect"
                    } : {
                      glyphs: [ss],
                      labelKey: "controller:wheelReleaseToPick"
                    };
                  return [{
                    glyphs: [(0, zs.u)(ss)],
                    labelKey: "controller:wheelChoose"
                  }, Ms, {
                    glyphs: AY("menuBack"),
                    labelKey: "controller:wheelClose"
                  }]
                }
                const Ps = dP();
                if (!Ps || "focus" !== Ms && "cursor" !== Ms) return (0, lY.b)(zs.j);
                const as = [],
                  Ys = {
                    glyphs: AY("menuBack"),
                    labelKey: "controller:menusBack"
                  },
                  bs = (0, hs.x)(Ps.root),
                  gs = bs ? !(0, sM.s)(bs) : Boolean(Ps.layer.close),
                  Fs = !bs && Ps.layer.closeLabelKey ? Ps.layer.closeLabelKey : Ys.labelKey,
                  os = gs ? [{
                    ...Ys,
                    labelKey: Fs
                  }] : [],
                  Os = Iq(Ps.layer.kind) ? [{
                    glyphs: AY("chat"),
                    labelKey: "controller:menusQuickChat"
                  }] : [];
                if ("cursor" === Ms) return as.push({
                  glyphs: AY("menuConfirm"),
                  labelKey: "controller:menusClick"
                }), as.push({
                  glyphs: AY("menuSecondary"),
                  labelKey: "controller:menusRightClick"
                }), as.push(...os), as.push(...Os), as.push({
                  glyphs: ["RightStick"],
                  labelKey: "controller:menusScroll"
                }), SP() && as.push({
                  glyphs: AY("menuToggleCursor"),
                  labelKey: "controller:menusFocusMode"
                }), as;
                const is = Ma.getFocused();
                is && (0, IP.d)(is) ? as.push({
                  glyphs: ["Left", "Right"],
                  labelKey: "controller:menusAdjust"
                }) : is && (0, hs.H)(is) ? as.push({
                  glyphs: [],
                  labelKey: "controller:menusUseMouse"
                }) : as.push({
                  glyphs: AY("menuConfirm"),
                  labelKey: "controller:menusSelect"
                });
                const Ds = is ? null === (ss = Bq(is)) || void 0 === ss ? void 0 : ss.dataset.padSecondary : void 0;
                Ds && as.push({
                  glyphs: AY("menuSecondary"),
                  labelKey: Ds
                }), as.push(...null !== is && void 0 !== is && is.closest("[data-pad-friends-column]") ? [Ys] : os), as.push(...Os);
                const ts = "home" === Ps.layer.kind;
                wq(Ps.root) || !lq(Ps.root) && !rq(Ps) ? ts && as.push({
                  glyphs: AY("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusRows"
                }) : as.push({
                  glyphs: AY("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusTabs"
                }), ts && (as.push(...fY("inventory", "controller:menusFriends")), Ds || as.push({
                  glyphs: AY("menuSecondary"),
                  labelKey: "controller:menusSearch"
                }), as.push(...fY("pause", "controller:menusSettings")), as.push(...fY("leaderboard", "controller:menusNotifications")));
                const Gs = vs.d.get("openEverythingMenuName");
                return "inGame" === vs.d.get("gameState") && "popup" !== Ps.layer.kind && null !== Gs && ((0, zq.l)(Gs) ? as.push(...fY("leaderboard", "controller:menusClose")) : Gs !== Fq.q.LOBBY_LEADERBOARD && as.push(...fY("leaderboard", "controller:menusLobby"))), as.push({
                  glyphs: AY("menuToggleCursor"),
                  labelKey: "controller:menusCursorMode"
                }), as
              })(),
              qs = hY(Ds.current),
              Ps = ((ss, Ms) => `${ss.map((ss=>`${ss.glyphs.join("+")}:${ss.labelKey}`)).join("|")}@${Ms}`)(Ms, qs);
            Ps !== ss && (ss = Ps, (0, gs.unstable_batchedUpdates)((() => {
              Fs(Ms), is(qs)
            }))), NY(Ds.current)
          };
          Ms(), ts.current = Ms;
          const qs = requestAnimationFrame(Ms),
            Ps = setInterval(Ms, 150);
          return () => {
            ts.current = null, cancelAnimationFrame(qs), clearInterval(Ps), NY(null)
          }
        }), [Gs]), (0, Ts.useLayoutEffect)((() => {
          if (!Gs) return;
          if (0 === bs.length) return void NY(null);
          const ss = hY(Ds.current);
          ss === Os ? NY(Ds.current) : is(ss)
        }), [Gs, bs, Os]), Gs && 0 !== bs.length ? (0, fs.jsx)("div", {
          ref: Ds,
          className: "PadButtonHintBar SmallTextBold",
          style: null === Os ? void 0 : {
            bottom: Os
          },
          "aria-hidden": !0,
          children: bs.map((Ms => (0, fs.jsxs)("div", {
            className: "PadButtonHint",
            children: [Ms.glyphs.map((ss => (0, fs.jsx)(Wa, {
              glyph: ss,
              className: "PadButtonHintGlyph"
            }, ss))), (0, fs.jsx)("span", {
              children: ss(Ms.labelKey)
            })]
          }, Ms.labelKey)))
        }) : null
      };
    var VY = qs(2117);
    const wY = [sM.e, "label", "[data-pad-slider]"].join(","),
      rY = "data-pad-cursor-probe",
      jY = ss => {
        var Ms;
        const qs = (ss => {
          const Ms = [];
          for (let Ps = ss; Ps && Ps !== document.body && Ps !== document.documentElement && (Ms.push(Ps), !(Ms.length > 8)); Ps = Ps.parentElement);
          const qs = document.documentElement.classList.contains(os.p) ? Ms[Ms.length - 1] : void 0;
          null === qs || void 0 === qs || qs.setAttribute(rY, "");
          try {
            return Ms.map((ss => ({
              element: ss,
              cursor: getComputedStyle(ss).cursor
            })))
          } finally {
            null === qs || void 0 === qs || qs.removeAttribute(rY)
          }
        })(ss);
        if ("pointer" !== (null === (Ms = qs[0]) || void 0 === Ms ? void 0 : Ms.cursor)) return null;
        let Ps = 0;
        for (; Ps + 1 < qs.length && "pointer" === qs[Ps + 1].cursor;) Ps++;
        return qs[Ps].element
      },
      mY = (ss, Ms, qs, Ps) => {
        const as = Ps.root.contains(ss) ? Ps.root : null;
        for (let Ys = ss; Ys && Ys !== document.body && Ys !== document.documentElement; Ys = Ys.parentElement) {
          if (Ys instanceof HTMLElement && Ss(Ys, Ms) && Is(Ys, Ms, qs)) return Ys;
          if (Ys === as) break
        }
        return "home" === Ps.layer.kind || "gamePage" === Ps.layer.kind ? ((ss, Ms) => {
          const qs = document.scrollingElement;
          return qs instanceof HTMLElement && ![document.documentElement, document.body].some((Ms => {
            const qs = getComputedStyle(Ms),
              Ps = "y" === ss ? qs.overflowY : qs.overflowX;
            return "hidden" === Ps || "clip" === Ps
          })) && Is(qs, ss, Ms) ? qs : null
        })(Ms, qs) : null
      };
    const sb = new class {
        constructor() {
          this.state = {
            x: 0,
            y: 0,
            speedRamp: 0
          }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this.confirmRepeat = (0, Os.e)(Bs.u), this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.layerRoot = null, this.layerOrder = 0, this.layerPoints = new WeakMap, this.page = null, this.pendingPageStart = null
        }
        install() {
          const ss = Xs.d.register({
              name: "cursor",
              isActive: () => "cursor" === pP(),
              onFrame: ss => {
                this.onFrame(ss)
              },
              onDeactivate: () => {
                this.deactivate()
              },
              wakePressActs: ss => (0, Xs.f)(ss) || ss === (0, zs.j)("menuConfirm") && (0, hs.L)((0, os.c)())
            }),
            Ms = (0, aP.j)((ss => {
              const Ms = ss.getRoot();
              Ms && this.layerPoints.delete(Ms), Ms === this.layerRoot && (this.layerRoot = null)
            })),
            qs = Fs.l.subscribe("appManagerUpdated|activeInputDevice", (ss => {
              "gamepad" !== ss && this.active && !this.hidden && this.hide()
            }));
          return () => {
            ss(), Ms(), Fs.l.unsubscribe(qs), this.deactivate()
          }
        }
        getHighlighted() {
          return this.isVisible() ? this.interactive : null
        }
        isVisible() {
          return this.active && !this.hidden && (0, os.i)()
        }
        getPoint() {
          return {
            x: this.state.x,
            y: this.state.y
          }
        }
        hide() {
          this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.ez()
        }
        activate(ss) {
          this.active = !0, this.hidden = !1;
          const Ms = WP();
          !Ms || Ms.root && Ms.root !== ss.root ? this.jumpTo(this.hasPosition ? this.getPoint() : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          }) : (this.setLayer(ss), this.jumpTo(Ms.point))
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
          }, this.ez())
        }
        onFrame(ss) {
          const Ms = dP();
          if (!Ms) return;
          if (this.active || this.activate(Ms), this.followPage(Ms)) return;
          this.followLayer(Ms);
          const qs = ss.wokeDevice ? (0, os.c)() : null;
          if (qs && this.jumpTo(qs), !(0, os.i)()) return void this.hide();
          const Ps = (0, zs.j)("menuToggleCursor");
          if (ss.wasPressed(Ps)) return Xs.d.consumeButton(Ps), void QP(this.getHandoff(null));
          if (this.handBackToFocus(ss)) return;
          const as = (0, zs.j)("menuConfirm"),
            Ys = (0, zs.j)("menuSecondary");
          if (ss.wasPressed((0, zs.j)("menuBack"))) return (0, hs.j)(Ms.root) || (0, hs.d)(Ms.root) || oP(), void this.ez();
          if (sP(null, ss, Ms)) return ss.wasReleased(as) && this.press && (this.updateHit(!1), this.updateConfirm(ss, as)), void this.ez();
          if (document.pointerLockElement) return void this.hide();
          const bs = HP() ? {
              x: 0,
              y: 0
            } : (ss => {
              const Ms = (ss, Ms) => (ss ? 1 : 0) - (Ms ? 1 : 0);
              return {
                x: Ms(ss.isHeld("Right"), ss.isHeld("Left")),
                y: Ms(ss.isHeld("Down"), ss.isHeld("Up"))
              }
            })(ss),
            gs = (0, ds.k)().moveDeadzone,
            vs = ((ss, Ms) => {
              const qs = (0, Bs.m)(ss, Zs(Ms));
              return Math.hypot(qs.x, qs.y)
            })(ss.leftStick, gs) > 0 || 0 !== bs.x || 0 !== bs.y;
          if (this.hidden) {
            const Ms = ss.wasPressed(as),
              qs = ss.wasPressed(Ys);
            if (!vs && !Ws(ss.rightStick) && !Ms && !qs && !ss.wokeDevice) return void this.ez();
            if (this.hidden = !1, this.updateHit(!1), Ms || qs) return Ms && (this.press = {
              kind: "ignored"
            }, ss.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.ez()
          }
          this.movePendingPageStart(vs);
          const Fs = this.getPoint();
          this.state = Qs(this.state, {
            stick: ss.leftStick,
            moveDeadzone: gs,
            dpad: bs,
            dtMs: ss.dtMs,
            cursorSpeedPercent: (0, ds.k)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: this.getAssistContext()
          });
          const Os = this.state.x !== Fs.x || this.state.y !== Fs.y,
            is = [as, Ys].some((Ms => ss.wasPressed(Ms) || ss.wasReleased(Ms)));
          (Os || is || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(Os), this.updateConfirm(ss, as), this.updateSecondary(ss, Ys), this.updateScroll(ss, Ms), this.ez()
        }
        followPage(ss) {
          const Ms = "home" === ss.layer.kind || "gamePage" === ss.layer.kind,
            qs = this.page;
          if (this.page = Ms ? {
              key: (0, aP.p)(ss.layer),
              root: ss.root
            } : null, !this.page || !qs || qs.root !== ss.root || qs.key === this.page.key) return !1;
          if (this.cancelPress(), this.secondaryArmed = !1, this.setLayer(ss), "hybrid" === UP()) return tP = null, iP = null, GP.lock(), !0;
          const {
            key: Ps
          } = this.page;
          return this.pendingPageStart = {
            root: ss.root,
            key: Ps,
            returning: Ma.notePageEnteredByCursor(Ps),
            enteredAtMs: performance.now()
          }, !1
        }
        movePendingPageStart(ss) {
          const Ms = this.pendingPageStart;
          if (!Ms) return;
          if (ss || Ms.root !== this.layerRoot) return void(this.pendingPageStart = null);
          const qs = Ms.returning ? Ma.recallStop(Ms.root, Ms.key) : null;
          if (!qs && Ms.returning && performance.now() - Ms.enteredAtMs < 1e3) return;
          const Ps = null !== qs && void 0 !== qs ? qs : Ma.pickInitial(Ms.root, {
            includeDisabled: !0,
            waitForContent: !0,
            enteredAtMs: Ms.enteredAtMs
          });
          Ps && (this.pendingPageStart = null, this.jumpTo((0, hs.A)(Ps)))
        }
        setLayer(ss) {
          this.layerRoot = ss.root, this.layerOrder = ss.order
        }
        followLayer(ss) {
          var Ms;
          if (ss.root === this.layerRoot) return;
          null !== (Ms = this.layerRoot) && void 0 !== Ms && Ms.isConnected && this.layerPoints.set(this.layerRoot, this.getPoint()), this.cancelPress(), this.draggedSlider = null, this.secondaryArmed = !1;
          const qs = this.layerPoints.get(ss.root),
            Ps = qs && ss.order <= this.layerOrder ? qs : Ma.getLayerStartPoint(ss.root);
          this.setLayer(ss), this.jumpTo(Ps)
        }
        getHandoff(ss) {
          var Ms;
          return {
            point: this.getPoint(),
            element: null !== (Ms = this.interactive) && void 0 !== Ms ? Ms : this.findDraggedSliderNearby(),
            direction: ss
          }
        }
        findDraggedSliderNearby() {
          const ss = this.draggedSlider;
          if (null === ss || void 0 === ss || !ss.isConnected) return null;
          const Ms = ss.getBoundingClientRect(),
            {
              y: qs
            } = this.getPoint();
          return qs >= Ms.top - 40 && qs <= Ms.bottom + 40 ? ss : null
        }
        handBackToFocus(ss) {
          if (!HP()) return !1;
          const Ms = Bs.G.find((Ms => ss.wasPressed(Ms)));
          return !!Ms && (qs = this.getHandoff(Ms), tP = OP(qs), iP = null, GP.lock(), Xs.d.handOffHeldInput(), !0);
          var qs
        }
        getAssistContext() {
          const ss = this.interactive;
          if (null === ss || void 0 === ss || !ss.isConnected) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const Ms = ss.getBoundingClientRect();
          if (Ms.width > .4 * window.innerWidth || Ms.height > .4 * window.innerHeight) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const qs = (0, ds.k)().cursorMagnetism && !(0, VY.e)(ss) && !ss.closest("[data-pad-slider]"),
            Ps = this.magnet && this.magnet !== ss && this.magnet.isConnected ? this.magnet.getBoundingClientRect() : Ms;
          return {
            overInteractive: !0,
            magnetTarget: qs ? {
              x: Ps.left + Ps.width / 2,
              y: Ps.top + Ps.height / 2
            } : null
          }
        }
        updateHit(ss) {
          this.lastHitTestMs = performance.now();
          const Ms = this.getPoint(),
            qs = document.elementFromPoint(Ms.x, Ms.y),
            Ps = qs && !(0, Ds.s)(qs) && (ss => {
              var Ms;
              const qs = dP();
              return !(qs && !qs.root.contains(ss) && !ss.closest(".tooltip-container")) || !(null !== (Ms = document.getElementById("root")) && void 0 !== Ms && Ms.contains(ss))
            })(qs) ? qs : null;
          if (Ps !== this.hit) return (0, hs.l)(this.hit, Ps, Ms), this.hit = Ps, void this.setInteractive(Ps ? (ss => {
            const Ms = ss.closest(wY);
            if (Ms) {
              var qs, Ps;
              const ss = null !== (qs = null === (Ps = Ms.parentElement) || void 0 === Ps ? void 0 : Ps.closest("[data-pad-focusable]")) && void 0 !== qs ? qs : Ms;
              return (0, sM.s)(ss) ? {
                element: null,
                magnet: null
              } : {
                element: ss,
                magnet: Ms
              }
            }
            const as = jY(ss);
            return {
              element: as,
              magnet: as
            }
          })(Ps) : {
            element: null,
            magnet: null
          });
          ss && Ps && (0, hs.l)(Ps, Ps, Ms)
        }
        setInteractive(ss) {
          let {
            element: Ms,
            magnet: qs
          } = ss;
          this.interactive = Ms, this.magnet = qs
        }
        clearHover() {
          this.hit && (0, hs.l)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
            element: null,
            magnet: null
          })
        }
        beginPress() {
          const ss = this.hit;
          if (!ss || (0, hs.H)(ss)) return {
            kind: "ignored"
          };
          const Ms = (0, IP.d)(ss),
            qs = ss.closest("[data-pad-slider]");
          return Ms && qs ? {
            kind: "slider",
            slider: qs,
            adjuster: Ms
          } : ((0, hs.p)(ss, this.getPoint()), {
            kind: "pointer",
            target: ss
          })
        }
        applySliderFraction(ss) {
          var Ms;
          const qs = ss.slider.getBoundingClientRect(),
            Ps = qs.height > qs.width,
            as = null === (Ms = ss.slider.querySelector("[data-pad-slider-handle]")) || void 0 === Ms ? void 0 : Ms.getBoundingClientRect(),
            Ys = as ? Ps ? as.height : as.width : 0,
            bs = (Ps ? qs.height : qs.width) - Ys;
          if (bs <= 0) return;
          const gs = Ps ? qs.bottom - Ys / 2 - this.state.y : this.state.x - qs.left - Ys / 2;
          ss.adjuster.setFraction(Math.max(0, Math.min(1, gs / bs)))
        }
        updateConfirm(ss, Ms) {
          ss.wasPressed(Ms) && (this.press = ss.wokeDevice ? {
            kind: "ignored"
          } : this.beginPress(), this.draggedSlider = "slider" === this.press.kind ? this.press.slider : null, this.beginRepeat());
          const qs = this.press;
          if (!qs) return;
          if (ss.isHeld(Ms)) return "slider" === qs.kind && this.applySliderFraction(qs), void this.updateRepeat();
          this.press = null;
          const Ps = this.repeated;
          if (this.endRepeat(), !ss.wasReleased(Ms)) return void this.endPressWithoutClick(qs);
          const as = this.getPoint(),
            Ys = this.hit;
          if ("slider" === qs.kind && qs.adjuster.endDrag(), "pointer" === qs.kind) {
            const ss = null !== Ys && void 0 !== Ys ? Ys : qs.target.isConnected ? qs.target : null;
            ss && (0, hs.t)(ss, as);
            const Ms = Ys && qs.target.isConnected && !Ps ? ((ss, Ms) => {
              for (let qs = ss; qs; qs = qs.parentElement)
                if (qs.contains(Ms)) return qs;
              return null
            })(qs.target, Ys) : null;
            Ms && (Ma.noteCursorActivation(Ms), (0, Ds.c)(Ms, new MouseEvent("click", (0, hs.T)(as, 0, 0))), (0, hs.f)(Ms), (0, hs.S)(Ms) && (0, hs.O)(Ms))
          }
        }
        beginRepeat() {
          var ss, Ms, qs;
          const Ps = null !== (ss = null === (Ms = this.hit) || void 0 === Ms ? void 0 : Ms.closest("[data-pad-repeat]")) && void 0 !== ss ? ss : null;
          this.repeatStop = Ps, this.repeatKey = null !== (qs = null === Ps || void 0 === Ps ? void 0 : Ps.getAttribute("data-pad-repeat")) && void 0 !== qs ? qs : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
        }
        updateRepeat() {
          const ss = this.repeatStop;
          if (!ss) return;
          const Ms = this.hit;
          ss.isConnected && !(0, sM.s)(ss) && ss.getAttribute("data-pad-repeat") === this.repeatKey && Ms && ss.contains(Ms) ? ss.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, Ma.noteCursorActivation(ss), (0, Ds.c)(ss, new MouseEvent("click", (0, hs.T)(this.getPoint(), 0, 0)))) : this.repeatStop = null
        }
        endRepeat() {
          this.repeatStop = null, this.repeated = !1
        }
        endPressWithoutClick(ss) {
          "slider" === ss.kind && ss.adjuster.endDrag(), "pointer" === ss.kind && ss.target.isConnected && (0, hs.t)(ss.target, this.getPoint())
        }
        cancelPress() {
          this.endRepeat(), this.press && (this.endPressWithoutClick(this.press), this.press = null)
        }
        updateSecondary(ss, Ms) {
          ss.wasPressed(Ms) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !ss.isHeld(Ms) && (this.secondaryArmed = !1, ss.wasReleased(Ms) && this.hit && (0, hs.k)(this.hit, this.getPoint(), 2))
        }
        updateScroll(ss, Ms) {
          const qs = Es(ss.rightStick, ss.dtMs);
          if (0 === qs.x && 0 === qs.y) return void(this.scrollRemainder = {
            x: 0,
            y: 0
          });
          this.scrollRemainder = {
            x: this.scrollRemainder.x + qs.x,
            y: this.scrollRemainder.y + qs.y
          };
          const Ps = Math.trunc(this.scrollRemainder.x),
            as = Math.trunc(this.scrollRemainder.y);
          this.scrollRemainder = {
            x: this.scrollRemainder.x - Ps,
            y: this.scrollRemainder.y - as
          };
          const Ys = this.hit;
          if (!Ys) return;
          let bs = !1;
          if (0 !== as) {
            const ss = mY(Ys, "y", as > 0 ? 1 : -1, Ms);
            ss && (ss.scrollBy({
              top: as,
              behavior: "instant"
            }), bs = !0)
          }
          if (0 !== Ps) {
            const ss = mY(Ys, "x", Ps > 0 ? 1 : -1, Ms);
            ss && (ss.scrollBy({
              left: Ps,
              behavior: "instant"
            }), bs = !0)
          }
          bs && (this.lastHitTestMs = -1 / 0)
        }
        ez() {
          us.set({
            x: this.state.x,
            y: this.state.y,
            visible: this.isVisible(),
            pressed: null !== this.press && "ignored" !== this.press.kind
          })
        }
      },
      Mb = () => {
        const ss = (0, Ts.useMemo)((() => new Cs), []),
          Ms = (0, os.w)();
        return (0, Ts.useEffect)((() => {
          if (!Ms) return;
          let qs = 0,
            Ps = {
              of: null,
              atMs: 0,
              list: []
            };
          const as = document.getElementsByClassName(KP),
            Ys = ss => {
              for (const Ms of [...as]) Ms !== ss && Ms.classList.remove(KP)
            },
            bs = () => {
              var Ms;
              qs = requestAnimationFrame(bs);
              const as = (() => {
                const ss = Ma.getFocused();
                if (Ma.isActive() && null !== ss && void 0 !== ss && ss.isConnected) return ss;
                const Ms = sb.getHighlighted();
                return null !== Ms && void 0 !== Ms && Ms.isConnected ? Ms : null
              })();
              Ys(as), as && !as.classList.contains(KP) && as.classList.add(KP);
              const gs = null !== (Ms = null === as || void 0 === as ? void 0 : as.closest("[data-pad-reticle-box]")) && void 0 !== Ms ? Ms : as;
              ss.show(gs ? ((ss, Ms) => {
                let qs = ss.left,
                  Ps = ss.top,
                  as = ss.right,
                  Ys = ss.bottom;
                for (const bs of Ms) {
                  if (!bs) continue;
                  const ss = xs(bs);
                  qs = Math.max(qs, ss.left), Ps = Math.max(Ps, ss.top), as = Math.min(as, ss.right), Ys = Math.min(Ys, ss.bottom)
                }
                return as <= qs || Ys <= Ps ? null : {
                  left: qs,
                  top: Ps,
                  width: as - qs,
                  height: Ys - Ps
                }
              })(gs.getBoundingClientRect(), (ss => {
                const Ms = performance.now();
                return (Ps.of !== ss || Ms - Ps.atMs > 500) && (Ps = {
                  of: ss,
                  atMs: Ms,
                  list: [ps(ss, "y"), ps(ss, "x")]
                }), Ps.list
              })(gs)) : null)
            };
          return qs = requestAnimationFrame(bs), () => {
            cancelAnimationFrame(qs), Ys(null), ss.hide()
          }
        }), [Ms, ss]), (0, fs.jsx)(es, {
          placer: ss,
          className: "PadFocusRing"
        })
      },
      qb = (ss, Ms) => {
        ss.style.transform = `translate3d(${Ms.x}px, ${Ms.y}px, 0)`, ss.classList.toggle("Visible", Ms.visible), ss.classList.toggle("Pressed", Ms.pressed)
      },
      Pb = () => {
        const ss = (0, Ts.useRef)(null);
        return (0, Ts.useEffect)((() => {
          const Ms = us.subscribe((Ms => {
            ss.current && qb(ss.current, Ms)
          }));
          return ss.current && qb(ss.current, us.get()), Ms
        }), []), (0, fs.jsx)("div", {
          ref: ss,
          className: "PadCursorView",
          "aria-hidden": "true",
          children: (0, fs.jsx)("div", {
            className: "PadCursorGlyph",
            children: "+"
          })
        })
      },
      ab = [{
        id: "google-consent",
        find: () => document.querySelector(".fc-consent-root"),
        startSelectors: [".fc-cta-do-not-consent", ".fc-cta-manage-options"]
      }],
      Yb = "PadOverThirdParty",
      bb = new Set(ab.map((ss => ss.id))),
      gb = () => {
        const ss = ab.map((ss => {
            let {
              id: Ms,
              find: qs,
              startSelectors: Ps
            } = ss;
            return (0, aP.m)({
              id: Ms,
              kind: "popup",
              getRoot: () => {
                const ss = qs(),
                  Ms = ss ? ((ss, Ms) => {
                    var qs;
                    for (const Ps of Ms) {
                      const Ms = ss.querySelector(Ps);
                      if (Ms) return Ms
                    }
                    return null !== (qs = [...ss.querySelectorAll("button")].find((ss => !ss.matches(".fc-cta-consent")))) && void 0 !== qs ? qs : null
                  })(ss, Ps) : null;
                if (ss && Ms && !Ms.hasAttribute("data-pad-default-focus")) {
                  for (const Ms of ss.querySelectorAll("[data-pad-default-focus]")) Ms.removeAttribute("data-pad-default-focus");
                  for (const Ms of ss.querySelectorAll("[data-pad-hint-bar-avoid]")) Ms.removeAttribute("data-pad-hint-bar-avoid");
                  Ms.setAttribute("data-pad-default-focus", ""), ((ss, Ms) => {
                    let qs = ss;
                    for (let Ps = ss.parentElement; Ps && Ms.contains(Ps) && !(Ps.getBoundingClientRect().height >= window.innerHeight / 2); Ps = Ps.parentElement) qs = Ps;
                    return qs
                  })(Ms, ss).setAttribute("data-pad-hint-bar-avoid", "")
                }
                return ss
              },
              close: null,
              memoryKey: null
            })
          })),
          Ms = document.documentElement,
          qs = bs.i.onFrame((() => {
            const ss = (0, os.i)() ? dP() : null,
              qs = !!ss && (Ps = ss.layer, bb.has(Ps.id));
            var Ps;
            Ms.classList.contains(Yb) !== qs && Ms.classList.toggle(Yb, qs)
          }));
        return () => {
          for (const Ms of ss) Ms();
          qs(), Ms.classList.remove(Yb)
        }
      },
      vb = "PadLargePointer",
      Fb = () => {
        (0, Ts.useEffect)((() => {
          const ss = (0, Ds.k)(document.body),
            Ms = Ma.install(),
            qs = sb.install(),
            Ps = gb();
          return () => {
            ss(), Ms(), qs(), Ps()
          }
        }), []);
        const {
          largePointer: ss
        } = (0, ds.q)(), Ms = (0, TY.B)() && ss;
        return (0, Ts.useEffect)((() => {
          if (Ms) return document.documentElement.classList.add(vb), () => {
            document.documentElement.classList.remove(vb)
          }
        }), [Ms]), (0, gs.createPortal)((0, fs.jsxs)(fs.Fragment, {
          children: [(0, fs.jsx)(uY, {}), (0, fs.jsx)(Mb, {}), (0, fs.jsx)(Pb, {})]
        }), document.body)
      };
    var zb = qs(10747),
      Xb = qs(10768),
      db = qs(10752);
    qs(10773);
    const ob = (ss, Ms) => {
        const [qs, Ps] = (0, Ts.useState)(!1), [as, Ys] = (0, Ts.useState)(null), bs = (0, Ts.useRef)(null), gs = (0, Ts.useCallback)((ss => {
          bs.current = ss, Ys(ss)
        }), []), vs = (0, Ts.useCallback)((() => {
          Ps(!1), gs(null)
        }), [gs]), zs = (0, Ts.useCallback)((() => {
          Ps(!0)
        }), []), Xs = (0, Ts.useCallback)(((ss, Ms) => {
          gs((0, db.C)(ss, Ms, bs.current))
        }), [gs]);
        (0, Ts.useLayoutEffect)((() => (Ms(qs), (0, lY.r)(ss, qs), Fs.l.ez(lY.j), () => {
          Ms(!1), (0, lY.r)(ss, !1), Fs.l.ez(lY.j)
        })), [qs, ss, Ms]), (0, Da.f)("appManagerUpdated|activeInputDevice", (ss => {
          "gamepad" !== ss && vs()
        })), (0, Da.f)("appManagerUpdated|gameState", (ss => {
          "inGame" !== ss && vs()
        }));
        const ds = () => {
          (0, zq.p)() && vs()
        };
        return (0, Da.f)("appManagerUpdated|openEverythingMenuName", ds), (0, Da.f)("appManagerUpdated|openInGameMenuName", ds), {
          open: qs,
          picked: as,
          pickedRef: bs,
          show: zs,
          aim: Xs,
          close: vs
        }
      },
      Bb = ss => {
        let {
          className: Ms,
          slotCount: qs,
          picked: Ps,
          slotLabel: as,
          renderSlot: Ys,
          centre: bs
        } = ss;
        const gs = Array.from({
          length: qs
        }, ((ss, Ms) => Ms));
        return (0, fs.jsx)("div", {
          className: As()("EmoteWheelOverlay PadRadialWheel", Ms),
          children: (0, fs.jsxs)("div", {
            className: "EmoteWheel",
            style: {
              width: 2 * db.t + "rem",
              height: 2 * db.t + "rem"
            },
            children: [(0, fs.jsxs)("svg", {
              className: "EmoteWheelSvg",
              viewBox: `0 0 ${db.o} ${db.o}`,
              children: [gs.map((ss => (0, fs.jsx)("path", {
                d: (0, db.u)(ss, qs, db.g, db.k, db.m),
                className: As()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: ss === Ps
                }),
                "aria-label": as(ss)
              }, ss))), (0, fs.jsx)("circle", {
                className: "EmoteWheelOuterRing",
                cx: db.g,
                cy: db.g,
                r: db.m
              }), (0, fs.jsx)("circle", {
                className: "EmoteWheelInnerRing",
                cx: db.g,
                cy: db.g,
                r: db.k
              }), null !== Ps && (0, fs.jsx)("path", {
                className: "EmoteWheelWedgeOutline",
                d: (0, db.u)(Ps, qs, db.g, db.k, db.m)
              })]
            }), gs.map((ss => {
              const Ms = (0, db.w)(ss, qs);
              return (0, fs.jsx)("div", {
                className: As()("PadRadialWheelSlot SmallTextBold", {
                  PadRadialWheelSlotPicked: ss === Ps
                }),
                style: {
                  left: `calc(50% + ${db.e*Math.cos(Ms)}rem)`,
                  top: `calc(50% + ${db.e*Math.sin(Ms)}rem)`
                },
                "aria-hidden": !0,
                children: Ys(ss)
              }, ss)
            })), (0, fs.jsx)("div", {
              className: "EmoteWheelHint SmallTextBold",
              children: bs
            })]
          })
        })
      },
      Ob = dY.f.length,
      Jb = () => {
        const {
          t: ss
        } = (0, as.H)(), Ms = ob("chat", nq.o), qs = (0, cY.r)();
        return (0, Da.f)(nq.n, (() => {
          Ms.open || (0, zb.f)() || (0, Xb.s)() || "inGame" !== vs.d.get("gameState") || (0, zq.p)() || !(0, Hq.d)() || Ms.show()
        })), (0, Da.f)(nq.e, (ss => {
          Ms.open && Ms.aim(ss, Ob)
        })), (0, Da.f)(nq.k, (() => {
          var ss;
          if (!Ms.open) return;
          const Ps = Ms.pickedRef.current;
          null !== Ps ? dY.i.claim(performance.now()) && (Ms.close(), null === (ss = (0, Hq.d)()) || void 0 === ss || ss.sendLine(qs[Ps])) : Ms.close()
        })), (0, Da.f)(nq.i, Ms.close), Ms.open ? (0, fs.jsx)(Bb, {
          className: "QuickChatWheel",
          slotCount: Ob,
          picked: Ms.picked,
          slotLabel: ss => qs[ss],
          renderSlot: ss => qs[ss],
          centre: null !== Ms.picked ? qs[Ms.picked] : ss("controller:quickChatPick")
        }) : null
      },
      ib = () => {
        const {
          t: ss
        } = (0, as.H)(), Ms = ob("actionButton", Xb.u), [qs, Ps] = (0, Ts.useState)([]);
        if ((0, Da.f)(Xb.l, (ss => {
            Ms.open || (0, zb.f)() || (0, nq.b)() || "inGame" !== vs.d.get("gameState") || (0, zq.p)() || (Ps(ss), Ms.show())
          })), (0, Da.f)(Xb.c, (ss => {
            Ms.open && Ms.aim(ss, qs.length)
          })), (0, Da.f)(Xb.j, (() => {
            if (!Ms.open) return;
            const ss = Ms.pickedRef.current;
            Ms.close(), null !== ss && Fs.l.ez(Xb.o, qs[ss])
          })), (0, Da.f)(Xb.f, Ms.close), !Ms.open) return null;
        const Ys = null !== Ms.picked ? qs[Ms.picked] : null;
        return (0, fs.jsx)(Bb, {
          className: "ActionWheel",
          slotCount: qs.length,
          picked: Ms.picked,
          slotLabel: Ms => {
            const Ps = qs[Ms];
            return "reload" === Ps.kind ? ss("controller:gameplayReload") : "customButton" === Ps.kind ? Ps.description || Ps.icon : "touchButton" === Ps.kind && "string" === typeof Ps.label ? Ps.label : ""
          },
          renderSlot: ss => (0, fs.jsx)(ca, {
            action: qs[ss]
          }),
          centre: Ys ? (0, fs.jsx)(ca, {
            action: Ys
          }) : ss("controller:actionWheelPick")
        })
      };
    var Db = qs(90);
    const tb = () => ((0, Ts.useEffect)((() => {
        var ss, Ms;
        const qs = (0, Ds.k)(document.getElementById("root")),
          Ps = (0, os.g)(),
          as = (() => {
            const ss = [Fs.l.subscribe(Pa.e, (() => {
                ga("blockBreak")
              })), Fs.l.subscribe("damagedByOtherPlayer", (() => {
                ga("damage")
              })), Fs.l.subscribe("yourAttackHit", (ss => {
                let {
                  hitSelf: Ms
                } = ss;
                Ms || ga("hit")
              }))],
              Ms = bs.i.onActivePadChanged((ss => {
                ss && ga("connect")
              }));
            return () => {
              for (const Ms of ss) Fs.l.unsubscribe(Ms);
              Ms()
            }
          })(),
          Ys = (() => {
            const ss = new oa({
              getVisitId: da.getVisitSessionId,
              peekVisitId: da.peekVisitSessionId,
              readReportedVisitId: () => {
                const ss = Xa.l.getItem(Ba);
                return "string" === typeof ss ? ss : null
              },
              writeReportedVisitId: ss => {
                Xa.l.setItem(Ba, ss)
              },
              isPadActive: os.i,
              getPadFamily: () => {
                var ss, Ms;
                return null !== (ss = null === (Ms = bs.i.getActivePad()) || void 0 === Ms ? void 0 : Ms.family) && void 0 !== ss ? ss : null
              },
              canReport: Fa.isBloxdGa4Ready,
              getInputType: za.c,
              mz: Fa.logControllerUsedToGtag
            });
            let Ms = 0,
              qs = null;
            const Ps = as => {
                null === qs && ("notReady" !== ss.check(as) || null !== qs || Ms >= 20 || (Ms++, qs = setTimeout((() => {
                  qs = null, Ps(!1)
                }), 3e3)))
              },
              as = Fs.l.subscribe("appManagerUpdated|activeInputDevice", (() => {
                Ps(!0)
              })),
              Ys = (0, da.onVisitStarted)((() => {
                Ms = 0, Ps(!0)
              }));
            return () => {
              Fs.l.unsubscribe(as), Ys(), null !== qs && clearTimeout(qs)
            }
          })(),
          gs = bs.i.onFrame(((ss, Ms, qs) => {
            const Ps = (0, os.n)(ss, qs);
            Xs.d.dispatch(ss, Ms, Ps)
          }));
        let zs = null !== (ss = null === (Ms = bs.i.getActivePad()) || void 0 === Ms ? void 0 : Ms.family) && void 0 !== ss ? ss : null;
        const Bs = bs.i.onActivePadChanged((ss => {
            var Ms, qs;
            (Xs.d.reset(), (0, os.q)(), Fs.l.ez(bs.e, ss), (null !== (Ms = null === ss || void 0 === ss ? void 0 : ss.family) && void 0 !== Ms ? Ms : null) !== zs) && (zs = null !== (qs = null === ss || void 0 === ss ? void 0 : ss.family) && void 0 !== qs ? qs : null, Fs.l.ez(ds.d, (0, ds.k)()));
            !ss && (0, os.i)() && (0, os.t)(vs.d.get("isTouchScreen") ? "touch" : "keyboardMouse")
          })),
          Os = () => {
            "visible" !== document.visibilityState && Xs.d.clear()
          },
          is = () => {
            Xs.d.clear()
          };
        document.addEventListener("visibilitychange", Os), window.addEventListener("blur", is), bs.i.start(), (0, va.h)();
        const ts = null;
        return () => {
          qs(), Ps(), as(), Ys(), gs(), Bs(), document.removeEventListener("visibilitychange", Os), window.removeEventListener("blur", is), bs.i.stop(), null === ts || void 0 === ts || ts()
        }
      }), []), (0, fs.jsxs)("div", {
        className: "ControllerRoot",
        children: [(0, fs.jsx)(ka, {}), (0, fs.jsx)(Ca, {}), (0, fs.jsx)(ea, {}), (0, fs.jsx)(xY, {}), (0, fs.jsx)(Fb, {}), (0, fs.jsx)(Jb, {}), (0, fs.jsx)(ib, {})]
      })),
      Gb = () => Db.featureFlags.useControllerSupport ? (0, fs.jsx)(tb, {}) : null;
    var Zb = qs(10084),
      Ub = qs(10782);
    const Qb = new Set(va.g),
      Wb = ss => `${Ub.n}${(0,ds.m)()}/${ss}`,
      Eb = ss => {
        if (!(0, Ub.l)(ss)) return null;
        const [Ms, qs] = ss.slice(Ub.n.length).split("/");
        return (0, Zb.e)(Ms) && Qb.has(qs) ? (0, va.e)(Ms, qs) : null
      };
    var cb = qs(10790);
    const Sb = () => {
        const {
          t: ss
        } = (0, as.H)(), Ms = (0, os.w)(), {
          gameState: qs,
          isUiHidden: Ps
        } = (0, vs.p)(["gameState", "isUiHidden"]), {
          hideButtonHints: Ys,
          sneakMode: bs
        } = (0, ds.q)(), [gs, Fs] = (0, Ts.useState)(cb.d);
        return (0, Da.f)(Ia.w, Fs), Ms && !Ps && "inGame" === qs && gs ? (0, fs.jsxs)("div", {
          className: "PadSneakChip SmallTextBold",
          children: [!Ys && (0, fs.jsx)(Wa, {
            glyph: (0, zs.j)("toggle" === bs ? "sneak" : "sneakToggle")
          }), (0, fs.jsx)("span", {
            children: ss("controller:gameplaySneaking")
          })]
        }) : null
      },
      pb = 12,
      Hb = ss => {
        let {
          trigger: Ms,
          className: qs,
          children: Ps
        } = ss;
        const as = (0, Ts.useRef)(null);
        return (0, Ts.useEffect)((() => {
          let ss = 0;
          const qs = ps(Ms, "y"),
            Ps = () => {
              ss = requestAnimationFrame(Ps);
              const Ys = as.current;
              if (!Ys || null === Ms || void 0 === Ms || !Ms.isConnected) return;
              const {
                left: bs,
                top: gs
              } = function(ss, Ms, qs) {
                let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                  as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const Ys = ss.left + ss.width / 2,
                  bs = Math.max(pb, qs.width - pb - Ms.width),
                  gs = Math.min(Math.max(Ys - Ms.width / 2, pb), bs),
                  vs = qs.height - Ps;
                let Fs = 0,
                  zs = vs;
                if (as) {
                  const ss = Math.max(0, as.top),
                    Ps = Math.min(vs, as.bottom);
                  Ps - ss >= Math.max(qs.height / 2, Ms.height + 24) && (Fs = ss, zs = Ps)
                }
                const Xs = ss.top + ss.height / 2 < (Fs + zs) / 2 ? zs - pb - Ms.height : Fs + pb;
                return {
                  left: gs,
                  top: Math.max(pb, Xs)
                }
              }(Ms.getBoundingClientRect(), {
                width: Ys.offsetWidth,
                height: Ys.offsetHeight
              }, {
                width: window.innerWidth,
                height: window.innerHeight
              }, parseFloat(document.documentElement.style.getPropertyValue(yY)) || 0, null !== qs && void 0 !== qs && qs.isConnected ? qs.getBoundingClientRect() : null);
              Ys.style.transform = `translate3d(${Math.round(bs)}px, ${Math.round(gs)}px, 0)`, Ys.style.visibility = "visible"
            };
          return Ps(), () => {
            cancelAnimationFrame(ss)
          }
        }), [Ms]), (0, fs.jsx)("div", {
          ref: as,
          className: qs,
          style: {
            position: "fixed",
            left: 0,
            top: 0,
            visibility: "hidden"
          },
          children: Ps
        })
      };
    var Kb = qs(1713),
      nb = qs(10792),
      Ib = qs(1785),
      kb = qs(3850),
      xb = qs(10798),
      Lb = qs(10806);
    const Tb = {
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
      lb = () => {
        const {
          t: ss
        } = (0, as.H)(), Ms = (0, os.w)(), qs = (0, nb.d)(), Ps = (0, fa.i)("_tasks"), Ys = (0, fa.i)("_availableLeaderboards");
        if (!Ms) return null;
        const bs = (ss => {
          let {
            hasShop: Ms,
            hasTasksOrLeaderboards: qs,
            canInvite: Ps
          } = ss;
          const as = [];
          return Ms && as.push("shop"), qs && as.push("tasks"), Ps && as.push("invite"), as.push("leave"), as
        })({
          hasShop: qs,
          hasTasksOrLeaderboards: !(!Ps && !Ys),
          canInvite: (0, kb.b)()
        });
        return (0, fs.jsx)("div", {
          className: "PadLobbyShortcuts",
          children: bs.map((Ms => {
            const {
              icon: qs,
              labelKey: Ps
            } = Tb[Ms], as = "leave" === Ms ? Ib.J : Ib.c;
            return (0, fs.jsx)(as, {
              className: "PadLobbyShortcut",
              onClick: () => {
                (ss => {
                  switch (ss) {
                    case "shop":
                      return Fs.l.ez(Lb.e), void vs.d.set({
                        openEverythingMenuName: Fq.q.SHOP
                      });
                    case "tasks":
                      return void Fs.l.ez("toggleMenu", "retentionFeatures");
                    case "invite":
                      return void(0, kb.e)();
                    case "leave":
                      (0, xb.e)()
                  }
                })(Ms)
              },
              children: (0, fs.jsxs)("div", {
                className: "PadLobbyShortcutInner",
                children: [(0, fs.jsx)(Kb.c, {
                  name: qs
                }), (0, fs.jsx)("span", {
                  children: ss(Ps)
                })]
              })
            }, Ms)
          }))
        })
      };
    var Ab = qs(2348);
    const fb = Bs.C,
      Rb = ["forward", "backward", "left", "right", "sprint"],
      yb = ss => ss.ctrlKey || ss.altKey || "Alt" === ss.key || "ArrowUp" === ss.key || "ArrowDown" === ss.key || "Tab" === ss.code || "/" === ss.key || "Slash" === ss.code;
    class Cb {
      constructor() {
        this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(Bs.bb).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
      }
      setArmed(ss) {
        this.armed = ss
      }
      blocksGameplay() {
        return this.armed || this.consumeNextFrame
      }
      onKeyDown(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return !this.armed || Ms ? !ss.repeat && this.swallowedKeys.delete(ss.code) ? {
          swallow: !1,
          continues: !1
        } : {
          swallow: this.swallowedKeys.has(ss.code),
          continues: !1
        } : "Escape" === ss.key || ss.repeat && !this.swallowedKeys.has(ss.code) ? {
          swallow: !1,
          continues: !1
        } : qs ? {
          swallow: !1,
          continues: !0
        } : (this.swallowedKeys.add(ss.code), {
          swallow: !0,
          continues: (0, os.h)(ss)
        })
      }
      onKeyUp(ss) {
        return this.swallowedKeys.delete(ss.code)
      }
      forgetKeys() {
        this.swallowedKeys.clear()
      }
      onPadFrame(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Ps = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const as = (0, Bs.r)(ss.values, this.previousHeld),
          Ys = null === qs ? -1 : (0, Bs.o)(qs),
          bs = Ys >= 0 && as[Ys] && !this.previousHeld[Ys],
          gs = as.some(((ss, Ms) => ss && !this.previousHeld[Ms] && Ms !== Ys)),
          vs = Math.hypot(ss.leftStick.x, ss.leftStick.y) >= fb,
          Fs = Math.hypot(ss.rightStick.x, ss.rightStick.y) >= fb,
          zs = vs && !this.leftStickWasPressed || Fs && !this.rightStickWasPressed;
        this.previousHeld = as, this.leftStickWasPressed = vs, this.rightStickWasPressed = Fs;
        let Xs = !1;
        this.consumeNextFrame && (this.consumeNextFrame = !1, Xs = !0);
        const ds = !Ms && bs && !Ps,
          os = !ds && this.armed && !Ms && (gs || zs);
        return (ds || os) && (this.consumeNextFrame = !0, this.consumeAfterContinue = os, Xs = !0), {
          continues: os,
          back: ds,
          consumeHeld: Xs
        }
      }
      consumeLeavesMoveStick() {
        return this.consumeAfterContinue
      }
    }
    const eb = new Set([...Ab.p, ...Ab.E]),
      hb = ss => ((ss, Ms, qs) => {
        const Ps = Object.keys(Ms).filter((Ps => !qs.has(Ps) && Ms[Ps].includes(ss)));
        return Ps.length > 0 && Ps.every((ss => Rb.includes(ss)))
      })(ss, Ab.z, eb),
      Nb = (ss, Ms, qs) => {
        const Ps = new Cb,
          as = ss => {
            if (!ss.isTrusted) return;
            const {
              swallow: qs,
              continues: as
            } = Ps.onKeyDown(ss, !(0, os.D)(ss) || (0, qa.i)() || (0, zq.p)(), hb(ss.code));
            qs && (ss.stopImmediatePropagation(), yb(ss) && ss.preventDefault()), as && ((0, os.t)("keyboardMouse"), Ms())
          },
          Ys = ss => {
            ss.isTrusted && Ps.onKeyUp(ss) && (ss.stopImmediatePropagation(), yb(ss) && ss.preventDefault())
          },
          gs = () => {
            Ps.forgetKeys()
          };
        window.addEventListener("keydown", as, !0), window.addEventListener("keyup", Ys, !0), window.addEventListener("blur", gs);
        const vs = bs.i.onFrame((ss => {
            const as = Xs.d.getActiveConsumerName(),
              Ys = qs(),
              bs = Ys ? (0, zs.j)("menuBack") : null,
              gs = null !== as && "gameplay" !== as,
              {
                continues: vs,
                back: Fs,
                consumeHeld: Bs
              } = Ps.onPadFrame(ss, gs, bs, (0, os.j)(ss));
            if (Bs) {
              const ss = (0, ds.k)().swapSticks ? "right" : "left";
              Xs.d.consumeAllHeld(Ps.consumeLeavesMoveStick() ? ss : null)
            }
            Fs ? null === Ys || void 0 === Ys || Ys() : vs && Ms()
          })),
          Fs = (0, qa.j)(`pressToContinue:${ss}`, (() => Ps.blocksGameplay()));
        return {
          setArmed: ss => {
            Ps.setArmed(ss)
          },
          dispose: () => {
            window.removeEventListener("keydown", as, !0), window.removeEventListener("keyup", Ys, !0), window.removeEventListener("blur", gs), vs(), Fs()
          }
        }
      };
    var ub = qs(6707),
      Vb = qs(5252),
      wb = qs(4947),
      rb = qs(10087);
    const jb = ss => {
        let {
          text: Ms
        } = ss;
        return (0, fs.jsx)("div", {
          className: "ControllerSettingsHeading",
          children: Ms
        })
      },
      mb = ss => {
        let {
          label: Ms,
          hint: qs,
          options: Ps,
          value: Ys,
          onChange: bs
        } = ss;
        const {
          t: gs
        } = (0, as.H)();
        return (0, fs.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, fs.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: [(0, fs.jsxs)("div", {
              className: "ControllerChoiceText",
              children: [(0, fs.jsx)("div", {
                className: "SliderText",
                children: Ms
              }), qs && (0, fs.jsx)("div", {
                className: "ControllerSettingsHint",
                children: qs
              })]
            }), (0, fs.jsx)(wb.d, {
              options: Ps.map((ss => ({
                label: "label" in ss ? ss.label : gs(ss.labelKey),
                value: ss.value
              }))),
              value: Ys,
              onChange: ss => {
                bs(ss.value)
              }
            })]
          })
        })
      },
      sg = ss => {
        let {
          settingKey: Ms,
          label: qs,
          range: Ps,
          format: as
        } = ss;
        const Ys = (0, ds.q)();
        return (0, fs.jsx)(ub.e, {
          name: qs,
          min: Ps.min,
          max: Ps.max,
          step: Ps.step,
          padStep: Ps.step,
          initValue: Ys[Ms],
          format: as,
          onChange: ss => {
            (0, ds.n)({
              [Ms]: (0, rb.w)(ss, Ps)
            })
          }
        })
      };
    var Mg = qs(10808),
      qg = qs(10812);
    const Pg = ss => ss instanceof DOMException && ("SecurityError" === ss.name || "NotAllowedError" === ss.name),
      ag = ss => {
        const [Ms] = [...ss.controllers].sort(((ss, Ms) => qg.m[ss] - qg.m[Ms]));
        return qg.j[Ms]
      },
      Yg = ss => {
        (0, Mg.e)().allowPhoneMotion().catch((Ms => {
          ss && Pg(Ms) ? ss() : console.warn("Could not enable the motion sensor", Ms)
        }))
      },
      bg = {
        waiting: "controller:settingsGyroPhoneWaiting",
        noSensor: "controller:settingsGyroPhoneNoSensor",
        on: "controller:settingsGyroPhoneOn",
        denied: "controller:settingsGyroPhoneDenied"
      },
      gg = ss => {
        let {
          status: Ms
        } = ss;
        const {
          t: qs
        } = (0, as.H)(), [Ps, Ys] = (0, Ts.useState)(null), bs = `${Ms.controllers.join(",")}|${Ms.phoneMotion}`;
        (0, Ts.useEffect)((() => {
          Ys(null)
        }), [bs]);
        const gs = () => {
          (0, Mg.e)().connectController().then((ss => {
            Ys(ss > 0 ? "openFailed" : null)
          })).catch((ss => {
            Pg(ss) ? Ys("needsClick") : console.warn("Could not connect motion controller", ss)
          }))
        };
        if (Ms.hidSupported) {
          let ss = qs("controller:settingsGyroConnectHint");
          return "needsClick" === Ps ? ss = qs("controller:settingsGyroConnectNeedsClick") : "openFailed" === Ps ? ss = qs("controller:settingsGyroOpenFailed") : Ms.controllers.length > 0 && (ss = qs("controller:settingsGyroConnected", {
            name: ag(Ms)
          })), (0, fs.jsx)("div", {
            className: "SettingBox ControllerChoiceSetting",
            children: (0, fs.jsxs)("div", {
              className: "ControllerChoiceRow",
              children: [(0, fs.jsx)("div", {
                className: "ControllerSettingsHint",
                children: ss
              }), (0, fs.jsx)(Ib.c, {
                onClick: gs,
                children: qs("controller:settingsGyroConnect")
              })]
            })
          })
        }
        if ("needsPermission" === Ms.phoneMotion) return (0, fs.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, fs.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: ["needsTap" === Ps && (0, fs.jsx)("div", {
              className: "ControllerSettingsHint",
              children: qs("controller:settingsGyroAllowNeedsTap")
            }), (0, fs.jsx)(Ib.c, {
              onClick: () => {
                Yg((() => {
                  Ys("needsTap")
                }))
              },
              children: qs("controller:settingsGyroAllowMotion")
            })]
          })
        });
        const vs = bg[Ms.phoneMotion];
        return vs ? (0, fs.jsx)("div", {
          className: "ControllerSettingsHint",
          children: qs(vs)
        }) : null
      },
      vg = () => {
        const {
          t: ss
        } = (0, as.H)(), Ms = (0, ds.q)(), qs = (0, Mg.f)(), Ps = (0, os.z)(), Ys = !qs.hidSupported && qs.phoneSupported && !qs.padConnected, bs = (qs.hidSupported || qs.phoneSupported) && !Ys, gs = (0, zs.j)("pause");
        return (0, fs.jsxs)(fs.Fragment, {
          children: [(0, fs.jsx)(jb, {
            text: ss("controller:settingsGyro")
          }), Ys && (0, fs.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ss("controller:settingsGyroPhoneNeedsController")
          }), !bs && !Ys && (0, fs.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ss(qs.hidBlocked || qs.phoneBlocked ? "controller:settingsGyroBlocked" : "controller:settingsGyroUnsupported")
          }), bs && (0, fs.jsx)(ub.b, {
            label: ss(qs.hidSupported ? "controller:settingsGyroToggle" : "controller:settingsGyroTogglePhone"),
            checked: Ms.gyroAiming,
            onClick: ss => {
              var Ms, qs;
              (0, ds.n)({
                gyroAiming: ss
              });
              const Ps = null === (Ms = null === (qs = navigator.userActivation) || void 0 === qs ? void 0 : qs.isActive) || void 0 === Ms || Ms;
              if (!ss || !Ps) return;
              const as = (0, Mg.e)(),
                Ys = as.getStatus();
              Ys.hidSupported ? as.connectControllerIfNoneGranted().catch((ss => {
                console.warn("Motion controller picker unavailable", ss)
              })) : "needsPermission" === Ys.phoneMotion && Yg()
            },
            circleInfoText: ss(qs.hidSupported ? "controller:settingsGyroToggleInfo" : "controller:settingsGyroToggleInfoPhone")
          }), bs && qs.hidSupported && (0, fs.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ss("controller:settingsGyroSteamHint")
          }), bs && Ms.gyroAiming && (0, fs.jsxs)(fs.Fragment, {
            children: [(0, fs.jsx)(gg, {
              status: qs
            }), (0, fs.jsx)(sg, {
              settingKey: "gyroSensitivity",
              label: ss("controller:settingsGyroSensitivity"),
              range: rb.N,
              format: rb.F
            }), (0, fs.jsx)(mb, {
              label: ss("controller:settingsGyroActivation"),
              hint: "aiming" === Ms.gyroActivation && (0, fs.jsx)(Vb.e, {
                text: ss("controller:settingsGyroAimingHint", {
                  button: Vb.i
                }),
                glyph: (0, zs.j)("use")
              }),
              options: rb.K,
              value: Ms.gyroActivation,
              onChange: ss => {
                (0, ds.n)({
                  gyroActivation: ss
                })
              }
            }), "button" === Ms.gyroActivation && (0, fs.jsx)(mb, {
              label: ss("controller:settingsGyroButton"),
              hint: ss("controller:settingsGyroButtonHint"),
              options: rb.q.filter((ss => ss !== gs || ss === Ms.gyroButton)).map((ss => ({
                label: Qa(Ps, ss),
                value: ss
              }))),
              value: Ms.gyroButton,
              onChange: ss => {
                (0, ds.n)({
                  gyroButton: ss
                })
              }
            })]
          })]
        })
      };
    var Fg = qs(2297);
    const zg = () => {
      const {
        t: ss
      } = (0, as.H)(), Ms = (0, ds.q)(), qs = (0, os.z)();
      return (0, fs.jsxs)(fs.Fragment, {
        children: [(0, fs.jsx)(jb, {
          text: ss("controller:settingsAccessibility")
        }), (0, fs.jsx)(ub.b, {
          label: ss("controller:settingsSwapConfirmBack"),
          checked: (0, zs.I)(Ms.swapConfirmBack, qs),
          onClick: ss => {
            (0, ds.n)({
              swapConfirmBack: ss === (0, zs.I)(null, qs) ? null : ss
            }), Fg.i.showMessage({
              translationKey: "controller:settingsSwapToast"
            })
          },
          circleInfoText: ss("controller:settingsSwapConfirmBackInfo")
        }), (0, fs.jsx)(mb, {
          label: ss("controller:settingsButtonRepeat"),
          hint: ss("controller:settingsButtonRepeatHint"),
          options: rb.n,
          value: Ms.buttonRepeat,
          onChange: ss => {
            (0, ds.n)({
              buttonRepeat: ss
            })
          }
        }), (0, fs.jsx)(mb, {
          label: ss("controller:settingsTapHoldTime"),
          hint: ss("controller:settingsTapHoldTimeHint"),
          options: rb.yb,
          value: Ms.tapHoldTime,
          onChange: ss => {
            (0, ds.n)({
              tapHoldTime: ss
            })
          }
        }), (0, fs.jsx)(mb, {
          label: ss("controller:settingsEmoteButton"),
          hint: ss("wheel" === Ms.emoteButton ? "controller:settingsEmoteButtonWheelHint" : "controller:settingsEmoteButtonTapHoldHint"),
          options: rb.D,
          value: Ms.emoteButton,
          onChange: ss => {
            (0, ds.n)({
              emoteButton: ss
            })
          }
        }), (0, fs.jsx)(mb, {
          label: ss("controller:settingsAttackMode"),
          hint: ss("toggle" === Ms.attackMode ? "controller:settingsAttackToggleHint" : "controller:settingsAttackHoldHint"),
          options: rb.m,
          value: Ms.attackMode,
          onChange: ss => {
            (0, ds.n)({
              attackMode: ss
            })
          }
        }), (0, fs.jsx)(ub.b, {
          label: ss("controller:settingsLargePointer"),
          checked: Ms.largePointer,
          onClick: ss => {
            (0, ds.n)({
              largePointer: ss
            })
          },
          circleInfoText: ss("controller:settingsLargePointerInfo")
        })]
      })
    };
    var Xg = qs(10814);
    const dg = new class {
        constructor(ss) {
          this.router = ss, this.current = null
        }
        claim(ss, Ms) {
          const qs = this.current;
          qs && (this.current = null, qs.release(), qs.onTakenOver());
          const Ps = this.router.register({
              ...ss,
              name: "capture"
            }),
            as = {
              release: Ps,
              onTakenOver: Ms
            };
          return this.current = as, () => {
            this.current === as && (this.current = null), Ps()
          }
        }
      }(Xs.d),
      og = ss => {
        (0, Ts.useEffect)((() => {
          if (!ss) return;
          const Ms = ss();
          let qs = !1;
          const Ps = () => {
              qs || (qs = !0, Ms.onEnd())
            },
            as = dg.claim({
              isActive: () => !qs,
              onFrame: ss => {
                Ms.onFrame(ss, Ps)
              }
            }, Ps),
            Ys = void 0 === Ms.timeoutMs ? void 0 : window.setTimeout(Ps, Ms.timeoutMs),
            bs = ss => {
              "Escape" === ss.key && (ss.preventDefault(), ss.stopPropagation(), Ps())
            };
          return window.addEventListener("keydown", bs, !0), () => {
            qs = !0, as(), window.clearTimeout(Ys), window.removeEventListener("keydown", bs, !0)
          }
        }), [ss])
      },
      Bg = ss => {
        let {
          row: Ms,
          capturing: qs,
          onCapture: Ps,
          holdFillRef: Ys,
          onRebind: bs,
          swapped: gs
        } = ss;
        const {
          t: vs
        } = (0, as.H)();
        if ("fixed" === Ms.kind) return (0, fs.jsx)("div", {
          className: "ControlRow PadControlRow PadControlRowFixed",
          children: (0, fs.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, fs.jsx)("div", {
              className: "ControlName",
              children: vs(Ms.labelKey)
            }), (0, fs.jsx)("div", {
              className: "ControlBindingsContainer",
              children: (0, fs.jsx)("div", {
                className: "ControlBindingsList",
                children: (0, fs.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  children: (0, fs.jsx)(Wa, {
                    glyph: "move" === Ms.stick ? (0, zs.s)() : (0, zs.r)()
                  })
                })
              })
            })]
          })
        });
        const {
          action: Fs
        } = Ms, Xs = (0, zs.j)(Fs), ds = (0, zs.l)(Fs), os = Xs !== ds && (0, zs.b)(Fs, ds);
        return (0, fs.jsxs)("div", {
          className: As()("ControlRow PadControlRow", {
            Capturing: qs
          }),
          children: [(0, fs.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, fs.jsx)("div", {
              className: "ControlName",
              children: vs(rb.j[Fs])
            }), (0, fs.jsxs)("div", {
              className: "ControlBindingsContainer",
              children: [!qs && (0, fs.jsxs)("div", {
                className: "ControlBindingsList",
                children: [(0, fs.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    Ps(Fs)
                  },
                  children: (0, fs.jsx)(Wa, {
                    glyph: Xs
                  })
                }), os && (0, fs.jsx)("div", {
                  className: "ControlBinding PadBindingReset",
                  title: vs("controller:settingsReset"),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    bs(Fs, ds)
                  },
                  children: (0, fs.jsx)(Kb.c, {
                    name: "arrows-rotate"
                  })
                })]
              }), qs && (0, fs.jsxs)("div", {
                className: "ControlBindingAddInput",
                children: [(0, fs.jsxs)("div", {
                  className: "PadCaptureBox",
                  children: [(0, fs.jsx)("span", {
                    children: vs("controller:settingsCapturePrompt")
                  }), (0, fs.jsx)("div", {
                    ref: Ys,
                    className: "PadCaptureHoldFill"
                  })]
                }), (0, fs.jsx)("div", {
                  className: "ControlBindingAddCancel",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    Ps(null)
                  },
                  children: "\xd7"
                })]
              }), qs && (0, fs.jsx)("div", {
                className: "PadCaptureHint",
                children: (0, fs.jsx)(Vb.e, {
                  text: vs((0, zs.b)(Fs, (0, zs.j)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
                    button: Vb.i
                  }),
                  glyph: (0, zs.j)("menuBack")
                })
              })]
            })]
          }), gs.map((ss => (0, fs.jsx)("div", {
            className: "ControlRowWarning PadSwapNotice",
            children: (0, fs.jsx)(Vb.e, {
              text: vs("controller:settingsSwapNotice", {
                action: vs(rb.j[ss]),
                button: Vb.i
              }),
              glyph: (0, zs.j)(ss)
            })
          }, ss))), qs && (0, fs.jsx)("div", {
            className: "PadCaptureTimer",
            style: {
              animationDuration: `${rb.s}ms`
            }
          })]
        })
      },
      Og = [],
      Jg = ss => {
        let {
          layoutSetting: Ms
        } = ss;
        const {
          t: qs
        } = (0, as.H)(), Ps = (0, ds.q)();
        (0, os.z)();
        const Ys = (0, Ts.useRef)(null),
          [bs, gs] = (0, Ts.useState)(null),
          vs = (0, Ts.useCallback)(((ss, Ms) => {
            const qs = (0, ds.k)().bindings;
            (0, zs.B)(ss, Ms);
            const Ps = (0, zs.t)(qs, ss);
            gs(Ps.length > 0 ? {
              action: ss,
              swapped: Ps
            } : null)
          }), []),
          [Fs, Os] = ((ss, Ms) => {
            const [qs, Ps] = (0, Ts.useState)(null), as = (0, Ts.useMemo)((() => qs ? () => {
              const as = (0, zs.j)("menuBack"),
                Ys = new rb.b(as, (0, zs.j)("menuConfirm"), (ss => (0, zs.b)(qs, ss)));
              return {
                onFrame: (Ps, bs) => {
                  var gs;
                  const vs = Ps.frame.timestampMs,
                    Fs = Ys.update({
                      ...Ps,
                      isDown: ss => (0, Bs.P)(Ps.frame.values, ss)
                    }, vs);
                  null === (gs = ss.current) || void 0 === gs || gs.style.setProperty("width", 100 * Ys.getBindHoldProgress(vs) + "%"), Fs && ("bind" === Fs.kind ? (Xs.d.consumeButton(Fs.button), Ms(qs, Fs.button)) : Xs.d.consumeButton(as), bs())
                },
                onEnd: () => {
                  Ps(null)
                },
                timeoutMs: rb.s
              }
            } : null), [qs, ss, Ms]);
            return og(as), [qs, Ps]
          })(Ys, vs),
          is = ss => {
            ss && gs(null), Os(ss)
          };
        (0, Ts.useEffect)((() => {
          if (!bs) return;
          const ss = window.setTimeout((() => {
            gs(null)
          }), rb.vb);
          return () => {
            window.clearTimeout(ss)
          }
        }), [bs]);
        const Ds = !Ps.swapSticks && 0 === Object.keys(Ps.bindings).length;
        return (0, fs.jsxs)("div", {
          className: "ControlsContainer PadControlsContainer",
          children: [(0, fs.jsx)("div", {
            className: "SliderText",
            children: qs("controller:settingsRemap")
          }), (0, fs.jsx)("div", {
            className: "ControllerSettingsHint",
            children: qs("controller:settingsRemapHint")
          }), (0, fs.jsx)(Ib.J, {
            className: "ResetBindingsButton PadResetAllButton",
            disabled: Ds,
            onClick: () => {
              is(null), gs(null), (0, zs.E)()
            },
            children: qs("controller:settingsResetAll")
          }), Ms, rb.mb.map(((ss, Ms) => (0, fs.jsx)(Xg.d, {
            title: qs(ss.titleKey),
            defaultOpen: 0 === Ms,
            children: ss.rows.map((ss => (0, fs.jsx)(Bg, {
              row: ss,
              capturing: "action" === ss.kind && ss.action === Fs,
              onCapture: is,
              holdFillRef: Ys,
              onRebind: vs,
              swapped: "action" === ss.kind && (null === bs || void 0 === bs ? void 0 : bs.action) === ss.action ? bs.swapped : Og
            }, "action" === ss.kind ? ss.action : ss.labelKey)))
          }, ss.titleKey)))]
        })
      },
      ig = ss => {
        let {
          deadzone: Ms,
          dotRef: qs,
          labelKey: Ps
        } = ss;
        const {
          t: Ys
        } = (0, as.H)();
        return (0, fs.jsxs)("div", {
          className: "ControllerTesterStick",
          children: [(0, fs.jsxs)("div", {
            className: "ControllerTesterStickCircle",
            children: [(0, fs.jsx)("div", {
              className: "ControllerTesterDeadzone",
              style: {
                width: 100 * Ms + "%",
                height: 100 * Ms + "%"
              }
            }), (0, fs.jsx)("div", {
              ref: qs,
              className: "ControllerTesterDot"
            })]
          }), (0, fs.jsx)("div", {
            className: "ControllerTesterStickLabel",
            children: Ys(Ps)
          })]
        })
      },
      Dg = (ss, Ms, qs, Ps) => {
        var as;
        ss && (ss.style.left = 50 + 50 * Math.max(-1, Math.min(1, Ms.x)) + "%", ss.style.top = 50 + 50 * Math.max(-1, Math.min(1, Ms.y)) + "%", null === (as = ss.parentElement) || void 0 === as || as.classList.toggle("Active", Ps || Math.hypot(Ms.x, Ms.y) > qs))
      },
      tg = ss => {
        const Ms = {
            deadzone: ss.moveDeadzone,
            labelKey: "controller:settingsActionMove"
          },
          qs = {
            deadzone: ss.lookDeadzone,
            labelKey: "controller:settingsActionLook"
          };
        return ss.swapSticks ? {
          left: qs,
          right: Ms
        } : {
          left: Ms,
          right: qs
        }
      },
      Gg = () => {
        const {
          t: ss
        } = (0, as.H)(), Ms = (() => {
          const [ss, Ms] = (0, Ts.useState)((() => bs.i.getActivePad()));
          return (0, Da.f)(bs.e, (() => {
            Ms(bs.i.getActivePad())
          })), ss
        })(), qs = tg((0, ds.q)()), Ps = (0, Ts.useRef)(null), Ys = (0, Ts.useRef)(null), gs = (0, Ts.useRef)([]), vs = (0, Ts.useRef)(null), Fs = (0, Ts.useRef)(null), [os, Os] = (ss => {
          const [Ms, qs] = (0, Ts.useState)(!1), Ps = (0, Ts.useMemo)((() => Ms ? () => {
            const Ms = (0, zs.j)("menuBack"),
              Ps = new rb.f;
            return {
              onFrame: (qs, as) => {
                var Ys;
                const bs = Ps.update({
                  pressed: qs.wasPressed(Ms),
                  fb: qs.isHeld(Ms)
                }, qs.frame.timestampMs);
                null === (Ys = ss.current) || void 0 === Ys || Ys.style.setProperty("width", 100 * bs + "%"), bs >= 1 && (Xs.d.consumeButton(Ms), as())
              },
              onEnd: () => {
                qs(!1)
              }
            }
          } : null), [Ms, ss]);
          return og(Ps), [Ms, qs]
        })(Ys);
        (0, Ts.useEffect)((() => {
          const ss = ss => {
            for (const qs of Bs.db) {
              const Ms = (0, Bs.o)(qs),
                Ps = gs.current[Ms];
              if (!Ps) continue;
              const as = ss.values[Ms];
              Ps.classList.toggle("Pressed", as >= Bs.C), (0, Bs.T)(Ms) && Ps.style.setProperty("--trigger-fill", `${Math.round(100*as)}%`)
            }
            const Ms = tg((0, ds.k)());
            Dg(vs.current, ss.leftStick, Ms.left.deadzone, ss.values[(0, Bs.o)("LS")] >= Bs.C), Dg(Fs.current, ss.rightStick, Ms.right.deadzone, ss.values[(0, Bs.o)("RS")] >= Bs.C)
          };
          return Ms || ss((0, Bs.y)()), bs.i.onFrame(ss)
        }), [Ms]), (0, Ts.useEffect)((() => {
          Ms || Os(!1)
        }), [Ms, Os]), (0, Ts.useEffect)((() => {
          var ss;
          os && (null === (ss = Ps.current) || void 0 === ss || ss.scrollIntoView({
            block: "nearest"
          }))
        }), [os]);
        const is = rb.hb.find((ss => ss.value === (null === Ms || void 0 === Ms ? void 0 : Ms.family)));
        return (0, fs.jsxs)("div", {
          ref: Ps,
          className: As()("SettingBox ControllerTester", {
            Testing: os
          }),
          children: [(0, fs.jsxs)("div", {
            className: "ControllerTesterHeader",
            children: [(0, fs.jsxs)("div", {
              className: "ControllerTesterInfo",
              children: [Ms && (0, fs.jsx)("div", {
                children: ss("controller:settingsTesterFamily", {
                  family: is ? ss(is.labelKey) : Ms.family
                })
              }), Ms && (0, fs.jsx)("div", {
                className: "ControllerTesterPadId",
                children: Ms.id
              }), !Ms && (0, fs.jsx)("div", {
                children: ss("controller:settingsTesterNoPad")
              })]
            }), (Ms || os) && (0, fs.jsx)(Ib.c, {
              className: "ControllerTesterToggle",
              onClick: () => {
                Os(!os)
              },
              children: ss(os ? "controller:settingsTesterStop" : "controller:settingsTesterStart")
            })]
          }), Ms && !os && (0, fs.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ss("controller:settingsTesterHint")
          }), os && (0, fs.jsxs)("div", {
            className: "ControllerTesterBanner",
            children: [(0, fs.jsx)(Vb.e, {
              text: ss("controller:settingsTesterTesting", {
                button: Vb.i
              }),
              glyph: (0, zs.j)("menuBack")
            }), (0, fs.jsx)("div", {
              ref: Ys,
              className: "ControllerTesterExitFill"
            })]
          }), (0, fs.jsxs)("div", {
            className: "ControllerTesterBody",
            children: [(0, fs.jsx)(ig, {
              deadzone: qs.left.deadzone,
              dotRef: vs,
              labelKey: qs.left.labelKey
            }), (0, fs.jsx)("div", {
              className: "ControllerTesterButtons",
              children: Bs.db.map((ss => {
                const qs = (0, Bs.o)(ss);
                return (0, fs.jsx)("div", {
                  ref: ss => {
                    gs.current[qs] = ss
                  },
                  className: (0, Bs.T)(qs) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
                  children: (0, fs.jsx)(Wa, {
                    glyph: ss,
                    family: null === Ms || void 0 === Ms ? void 0 : Ms.family
                  })
                }, ss)
              }))
            }), (0, fs.jsx)(ig, {
              deadzone: qs.right.deadzone,
              dotRef: Fs,
              labelKey: qs.right.labelKey
            })]
          })]
        })
      },
      Zg = (0, Ts.memo)((function() {
        const {
          t: ss
        } = (0, as.H)(), Ms = (0, ds.q)(), [qs, Ps] = (0, Ts.useState)(!1);
        return (0, Ts.useEffect)((() => {
          if (!qs) return;
          const ss = window.setTimeout((() => {
            Ps(!1)
          }), rb.vb);
          return () => {
            window.clearTimeout(ss)
          }
        }), [qs]), (0, fs.jsxs)("div", {
          className: "SettingsMenuRightInner ControllerCategory",
          children: [(0, fs.jsx)(jb, {
            text: ss("controller:settingsLook")
          }), (0, fs.jsx)(sg, {
            settingKey: "lookSensitivityX",
            label: ss("controller:settingsLookSensitivityX"),
            range: rb.ob,
            format: rb.H
          }), (0, fs.jsx)(sg, {
            settingKey: "lookSensitivityY",
            label: ss("controller:settingsLookSensitivityY"),
            range: rb.ob,
            format: rb.H
          }), (0, fs.jsx)(sg, {
            settingKey: "aimLookSensitivity",
            label: ss("controller:settingsAimLookSensitivity"),
            range: rb.l,
            format: rb.H
          }), (0, fs.jsx)(mb, {
            label: ss("controller:settingsLookCurve"),
            hint: ss("controller:settingsLookCurveHint"),
            options: rb.ab,
            value: Ms.lookCurve,
            onChange: ss => {
              (0, ds.n)({
                lookCurve: ss
              })
            }
          }), (0, fs.jsx)(ub.b, {
            label: ss("controller:settingsInvertLookX"),
            checked: Ms.invertLookX,
            onClick: ss => {
              (0, ds.n)({
                invertLookX: ss
              })
            }
          }), (0, fs.jsx)(ub.b, {
            label: ss("controller:settingsInvertLookY"),
            checked: Ms.invertLookY,
            onClick: ss => {
              (0, ds.n)({
                invertLookY: ss
              })
            }
          }), (0, fs.jsx)(sg, {
            settingKey: "lookDeadzone",
            label: ss("controller:settingsLookDeadzone"),
            range: rb.z,
            format: rb.E
          }), (0, fs.jsx)(vg, {}), (0, fs.jsx)(jb, {
            text: ss("controller:settingsMovement")
          }), (0, fs.jsx)(sg, {
            settingKey: "moveDeadzone",
            label: ss("controller:settingsMoveDeadzone"),
            range: rb.z,
            format: rb.E
          }), (0, fs.jsx)(ub.b, {
            label: ss("controller:settingsAutoSprint"),
            checked: Ms.autoSprint,
            onClick: ss => {
              (0, ds.n)({
                autoSprint: ss
              })
            },
            circleInfoText: ss("controller:settingsAutoSprintInfo")
          }), (0, fs.jsx)(mb, {
            label: ss("controller:settingsSneak"),
            options: rb.rb,
            value: Ms.sneakMode,
            onChange: ss => {
              (0, ds.n)({
                sneakMode: ss
              })
            }
          }), (0, fs.jsx)(jb, {
            text: ss("controller:settingsButtons")
          }), (0, fs.jsx)(mb, {
            label: ss("controller:settingsPromptFamily"),
            options: rb.hb,
            value: Ms.promptFamily,
            onChange: ss => {
              (0, ds.n)({
                promptFamily: ss
              })
            }
          }), (0, fs.jsx)(ub.b, {
            label: ss("controller:settingsHideButtonHints"),
            checked: Ms.hideButtonHints,
            onClick: ss => {
              (0, ds.n)({
                hideButtonHints: ss
              })
            }
          }), (0, fs.jsx)(ub.b, {
            label: ss("controller:settingsVibration"),
            checked: Ms.vibration,
            onClick: ss => {
              (0, ds.n)({
                vibration: ss
              }), ss && ga("preview")
            }
          }), (0, fs.jsx)(sg, {
            settingKey: "cursorSpeed",
            label: ss("controller:settingsCursorSpeed"),
            range: rb.y,
            format: rb.H
          }), (0, fs.jsx)(ub.b, {
            label: ss("controller:settingsCursorMagnetism"),
            checked: Ms.cursorMagnetism,
            onClick: ss => {
              (0, ds.n)({
                cursorMagnetism: ss
              })
            }
          }), (0, fs.jsx)(ub.b, {
            label: ss("controller:settingsMenuBackToCategories"),
            checked: Ms.menuBackToCategories,
            onClick: ss => {
              (0, ds.n)({
                menuBackToCategories: ss
              })
            }
          }), (0, fs.jsx)(Jg, {
            layoutSetting: (0, fs.jsxs)(fs.Fragment, {
              children: [zs.f.map((qs => (0, fs.jsx)(ub.b, {
                label: ss(rb.U[qs]),
                checked: (0, zs.y)(qs, Ms),
                onClick: ss => {
                  Ps(!(0, zs.M)(qs, ss))
                }
              }, qs))), qs && (0, fs.jsx)("div", {
                className: "PadLayoutRefusedNotice",
                role: "status",
                children: ss("controller:settingsLayoutRefusedToast")
              })]
            })
          }), (0, fs.jsx)(zg, {}), (0, fs.jsx)(jb, {
            text: ss("controller:settingsAlternatives")
          }), (0, fs.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ss("controller:settingsAlternativesHint")
          }), (0, fs.jsx)(mb, {
            label: ss("controller:settingsMenuNavigation"),
            hint: ss("controller:settingsMenuNavigationHint"),
            options: rb.eb,
            value: Ms.menuNavigation,
            onChange: ss => {
              (0, ds.n)({
                menuNavigation: ss
              })
            }
          }), (0, fs.jsx)(mb, {
            label: ss("controller:settingsInventoryNavigation"),
            hint: ss("controller:settingsInventoryNavigationHint"),
            options: rb.R,
            value: Ms.inventoryNavigation,
            onChange: ss => {
              (0, ds.n)({
                inventoryNavigation: ss
              })
            }
          }), (0, fs.jsx)(mb, {
            label: ss("controller:settingsQuickChat"),
            hint: ss("controller:settingsQuickChatHint"),
            options: rb.lb,
            value: Ms.quickChat,
            onChange: ss => {
              (0, ds.n)({
                quickChat: ss
              })
            }
          }), (0, fs.jsx)(mb, {
            label: ss("controller:settingsLeaderboardButton"),
            hint: ss("controller:settingsLeaderboardButtonHint"),
            options: rb.Y,
            value: Ms.leaderboardButton,
            onChange: ss => {
              (0, ds.n)({
                leaderboardButton: ss
              })
            }
          }), (0, fs.jsx)(jb, {
            text: ss("controller:settingsTester")
          }), (0, fs.jsx)(Gg, {})]
        })
      }));
    (0, as.d)(Ps);
    for (const cg of (0, Ys.o)()) cg.connected ? bs.i.handleConnectionEvent(cg) : bs.i.handleDisconnectionEvent(cg);
    const Ug = () => null !== bs.i.getActivePad(),
      Qg = () => bq.getState(),
      Wg = () => bq.isSteppingSlots(),
      Eg = (ss, Ms) => {
        const qs = Ma.getFocused();
        Ma.isActive() && qs && ss.contains(qs) && Ma.setFocus(Ms, {
          scroll: !1
        })
      }
  },
  10058: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => vs,
      g: () => Fs
    });
    var Ps = qs(1766),
      as = qs(1764);
    const Ys = {
        "054c": "playstation",
        "057e": "nintendo"
      },
      bs = "28de",
      gs = new Set(["1205"]),
      vs = (ss, Ms) => {
        const qs = (0, Ps.b)(ss);
        if ((null === qs || void 0 === qs ? void 0 : qs.vendor) === bs) return gs.has(qs.product) ? "steamdeck" : "xbox";
        if (qs && Ys[qs.vendor]) return Ys[qs.vendor];
        if ((0, as.d)(ss)) return "nintendo";
        const vs = `${ss} ${null!==Ms&&void 0!==Ms?Ms:""}`.toLowerCase();
        return /dualsense|dualshock|playstation|sony/.test(vs) ? "playstation" : /nintendo|switch|joy-con|pro controller/.test(vs) ? "nintendo" : /steam deck/.test(vs) ? "steamdeck" : "xbox"
      },
      Fs = ss => {
        var Ms;
        return (null === (Ms = (0, Ps.b)(ss)) || void 0 === Ms ? void 0 : Ms.vendor) === bs
      }
  },
  10100: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Fs,
      f: () => gs
    });
    var Ps = qs(10050);
    const as = ["capture", "keyboard", "wheel", "inventory", "cursor", "focus", "gameplay"],
      Ys = new Set(["capture", "gameplay"]),
      bs = ["Up", "Down", "Left", "Right"],
      gs = ss => bs.includes(ss),
      vs = .25;
    const Fs = new class {
      constructor() {
        this.consumers = new Map, this.activeName = null, this.fb = new Array(Ps.bb).fill(!1), this.previousHeld = new Array(Ps.bb).fill(!1), this.consumedButtons = new Array(Ps.bb).fill(!1), this.suppressedReleases = new Array(Ps.bb).fill(!1), this.wakeOwned = new Array(Ps.bb).fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.peek = null, this.lastFrame = (0, Ps.y)()
      }
      register(ss) {
        return this.consumers.has(ss.name) && console.warn(`Controller consumer "${ss.name}" registered twice; the newer one replaces it.`), this.consumers.set(ss.name, ss), () => {
          var Ms;
          this.consumers.get(ss.name) === ss && (this.activeName === ss.name ? (this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()) : (null === (Ms = this.peek) || void 0 === Ms ? void 0 : Ms.over) === ss.name && (this.peek = null), this.consumers.delete(ss.name))
        }
      }
      getActiveConsumerName() {
        return this.activeName
      }
      isButtonHeld(ss) {
        return this.fb[(0, Ps.o)(ss)]
      }
      getLastFrame() {
        return this.lastFrame
      }
      clear() {
        this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()
      }
      reset() {
        this.deactivateCurrent(), this.activeName = null, this.fb = new Array(Ps.bb).fill(!1), this.previousHeld = new Array(Ps.bb).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.lastFrame = (0, Ps.y)()
      }
      dispatch(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.lastFrame = ss, this.previousHeld = this.fb, this.fb = (0, Ps.r)(ss.values, this.previousHeld);
        for (let Ys = 0; Ys < Ps.bb; Ys++) this.suppressedReleases[Ys] = !this.fb[Ys] && this.consumedButtons[Ys], this.fb[Ys] || (this.consumedButtons[Ys] = !1), this.wakeOwned[Ys] && (this.fb[Ys] ? (this.consumedButtons[Ys] = !0, this.wakeOwned[Ys] = !1) : ss.values[Ys] < Ps._ && (this.wakeOwned[Ys] = !1));
        Math.hypot(ss.leftStick.x, ss.leftStick.y) < vs && (this.leftStickConsumed = !1), Math.hypot(ss.rightStick.x, ss.rightStick.y) < vs && (this.rightStickConsumed = !1);
        const as = this.pickActive();
        if ((null === as || void 0 === as ? void 0 : as.name) !== this.activeName) {
          var bs, gs, Fs, zs, Xs, ds;
          const ss = this.activeName,
            Ms = {
              left: !this.leftStickConsumed,
              right: !this.rightStickConsumed
            },
            qs = null !== (bs = null === as || void 0 === as || null === (gs = as.peek) || void 0 === gs ? void 0 : gs.call(as)) && void 0 !== bs ? bs : null,
            Ys = null === ss && !!qs && !(null === (Fs = this.consumers.get(qs.over)) || void 0 === Fs || !Fs.onPeekFrame),
            vs = qs && (qs.over === ss || Ys) ? qs : null,
            os = null !== this.peek && this.peek.over === (null === as || void 0 === as ? void 0 : as.name) ? this.peek : null;
          this.deactivateCurrent(null !== vs, null !== os), this.activeName = null !== (zs = null === as || void 0 === as ? void 0 : as.name) && void 0 !== zs ? zs : null, null === ss || this.handOffPending || this.consumeAllHeld();
          const Bs = null === (Xs = null !== vs && void 0 !== vs ? vs : os) || void 0 === Xs ? void 0 : Xs.stick;
          "left" === Bs && Ms.left ? this.leftStickConsumed = !1 : "right" === Bs && Ms.right && (this.rightStickConsumed = !1), this.peek = vs, as || null === ss ? as && (null === (ds = this.idleResume) || void 0 === ds ? void 0 : ds.name) === as.name && (this.idleResume.left && (this.leftStickConsumed = !1), this.idleResume.right && (this.rightStickConsumed = !1)) : this.idleResume = {
            name: ss,
            left: Ms.left && this.leftStickConsumed,
            right: Ms.right && this.rightStickConsumed
          }, as && (this.idleResume = null);
          for (let as = 0; as < Ps.bb; as++) this.previousHeld[as] && !this.fb[as] && (this.suppressedReleases[as] = !0)
        }
        var os, Bs;
        (this.handOffPending = !1, as) && (qs && !Ys.has(as.name) && this.consumeWakePress(as), as.onFrame(this.buildInput(ss, Ms, qs)), this.peek && (null === (os = this.consumers.get(this.peek.over)) || void 0 === os || null === (Bs = os.onPeekFrame) || void 0 === Bs || Bs.call(os, this.buildInput(ss, Ms, !1, this.peek.stick))))
      }
      consumeWakePress(ss) {
        for (let as = 0; as < Ps.bb; as++) {
          var Ms, qs;
          const Ys = Ps.db[as];
          (null !== (Ms = null === (qs = ss.wakePressActs) || void 0 === qs ? void 0 : qs.call(ss, Ys)) && void 0 !== Ms ? Ms : bs.includes(Ys)) || (this.fb[as] ? this.consumedButtons[as] = !0 : this.lastFrame.values[as] >= Ps.X && (this.wakeOwned[as] = !0))
        }
      }
      pickActive() {
        for (const ss of as) {
          const Ms = this.consumers.get(ss);
          if (Ms && Ms.isActive()) return Ms
        }
        return null
      }
      deactivateCurrent() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var qs, Ps, as, Ys;
        this.activeName && (null === (qs = this.consumers.get(this.activeName)) || void 0 === qs || null === (Ps = qs.onDeactivate) || void 0 === Ps || Ps.call(qs, ss));
        this.peek && !Ms && (null === (as = this.consumers.get(this.peek.over)) || void 0 === as || null === (Ys = as.onDeactivate) || void 0 === Ys || Ys.call(as, !1));
        this.peek = null
      }
      consumeAllHeld() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.idleResume = null;
        for (let as = 0; as < Ps.bb; as++) this.fb[as] && (this.consumedButtons[as] = !0);
        const {
          leftStick: Ms,
          rightStick: qs
        } = this.lastFrame;
        this.leftStickConsumed = "left" !== ss && (this.leftStickConsumed || Math.hypot(Ms.x, Ms.y) >= vs), this.rightStickConsumed = "right" !== ss && (this.rightStickConsumed || Math.hypot(qs.x, qs.y) >= vs)
      }
      handOffHeldInput() {
        this.handOffPending = !0
      }
      consumeButton(ss) {
        const Ms = (0, Ps.o)(ss);
        this.fb[Ms] && (this.consumedButtons[Ms] = !0)
      }
      buildInput(ss, Ms, qs, as) {
        const Ys = this.fb,
          bs = this.previousHeld,
          gs = as ? new Array(Ps.bb).fill(!0) : [...this.consumedButtons],
          vs = as ? gs : [...this.suppressedReleases],
          Fs = !this.leftStickConsumed && (!as || "left" === as),
          zs = !this.rightStickConsumed && (!as || "right" === as);
        return {
          frame: ss,
          dtMs: Ms,
          isHeld: ss => {
            const Ms = (0, Ps.o)(ss);
            return Ys[Ms] && !gs[Ms]
          },
          wasPressed: ss => {
            const Ms = (0, Ps.o)(ss);
            return Ys[Ms] && !bs[Ms] && !gs[Ms]
          },
          wasReleased: ss => {
            const Ms = (0, Ps.o)(ss);
            return !Ys[Ms] && bs[Ms] && !vs[Ms]
          },
          value: Ms => {
            const qs = (0, Ps.o)(Ms);
            return gs[qs] ? 0 : ss.values[qs]
          },
          leftStick: Fs ? ss.leftStick : {
            x: 0,
            y: 0
          },
          rightStick: zs ? ss.rightStick : {
            x: 0,
            y: 0
          },
          wokeDevice: qs
        }
      }
    }
  },
  10079: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Xs.f,
      h: () => Xs.i,
      k: () => ps,
      m: () => Hs,
      n: () => Ks,
      q: () => ns
    });
    var Ps = qs(60),
      as = qs(28),
      Ys = qs(1777),
      bs = qs(36),
      gs = qs(10084),
      vs = qs(10050),
      Fs = qs(10070),
      zs = qs(10045),
      Xs = qs(2372),
      ds = qs(10087);
    const os = {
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
      Bs = "controllerSettings",
      Os = ["bindings", "promptFamily", "hideButtonHints", "swapSticks", "swapConfirmBack", "leaderboardButton"],
      is = ["auto", ...gs.b],
      Ds = (ss, Ms) => "string" === typeof Ms && ss.includes(Ms),
      ts = ss => Ms => "number" === typeof Ms && Number.isFinite(Ms) ? (0, ds.w)(Ms, ss) : void 0,
      Gs = ss => "boolean" === typeof ss ? ss : void 0,
      Zs = ss => Ms => Ds(ss, Ms) ? Ms : void 0,
      Us = {
        lookSensitivityX: ts(ds.ob),
        lookSensitivityY: ts(ds.ob),
        aimLookSensitivity: ts(ds.l),
        invertLookX: Gs,
        invertLookY: Gs,
        lookCurve: Zs(vs.U),
        lookDeadzone: ts(ds.z),
        moveDeadzone: ts(ds.z),
        swapSticks: Gs,
        autoSprint: Gs,
        sneakMode: Zs(["toggle", "hold"]),
        tapHoldTime: Zs(["short", "medium", "long"]),
        attackMode: Zs(["hold", "toggle"]),
        promptFamily: Zs(is),
        hideButtonHints: Gs,
        vibration: Gs,
        cursorSpeed: ts(ds.y),
        cursorMagnetism: Gs,
        buttonRepeat: Zs(vs.p),
        largePointer: Gs,
        menuBackToCategories: Gs,
        swapConfirmBack: Gs,
        menuNavigation: Zs(["hybrid", "focus", "cursor"]),
        inventoryNavigation: Zs(["hybrid", "slot", "cursor"]),
        quickChat: Zs(["wheel", "off"]),
        leaderboardButton: Zs(["shop", "leaderboard"]),
        gyroAiming: Gs,
        gyroSensitivity: ts(ds.N),
        gyroActivation: Zs(["always", "aiming", "button"]),
        gyroButton: Zs(vs.db),
        emoteButton: Zs(["tapHold", "wheel"])
      },
      Qs = [{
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
      Ws = ss => {
        const Ms = {};
        if ("object" !== typeof ss || null === ss) return Ms;
        for (const [qs, Ps] of Object.entries(ss)) Object.prototype.hasOwnProperty.call(Fs.k, qs) && Ds(vs.db, Ps) && (Ms[qs] = Ps);
        return Ms
      },
      Es = ss => {
        const Ms = {};
        for (const qs of Object.keys(os))("bindings" === qs ? Object.keys(ss.bindings).length > 0 : ss[qs] !== os[qs]) && (Ms[qs] = ss[qs]);
        0 !== Object.keys(Ms).length ? bs.h.setItem(Bs, Ms) : bs.h.removeItem(Bs)
      };
    let cs = (() => {
        const ss = bs.h.getItem(Bs),
          Ms = (ss => {
            const Ms = "object" === typeof ss && null !== ss ? ss : {},
              qs = {
                ...os,
                bindings: Ws(Ms.bindings)
              };
            for (const as of Object.keys(Us)) {
              const ss = Us[as](Ms[as]);
              void 0 !== ss && (qs[as] = ss)
            }
            const Ps = Object.keys(Ms).filter((ss => !!Object.prototype.hasOwnProperty.call(os, ss) && ("bindings" === ss ? "object" !== typeof Ms.bindings || null === Ms.bindings || Object.keys(Ms.bindings).length !== Object.keys(qs.bindings).length : qs[ss] !== Ms[ss])));
            return Ps.length > 0 && console.warn(`Stored controller settings had invalid values, replaced with defaults: ${Ps.join(", ")}`), qs
          })(ss);
        return null !== ss && void 0 !== ss && Es(Ms), Ms
      })(),
      Ss = {
        ...cs,
        ...(() => {
          if ("undefined" === typeof window) return {};
          const ss = {},
            Ms = new URLSearchParams(window.location.search);
          for (const {
              param: qs,
              key: Ps
            }
            of Qs) {
            const as = Us[Ps](Ms.get(qs));
            void 0 !== as && (ss[Ps] = as)
          }
          return ss
        })()
      };
    const ps = () => Ss,
      Hs = () => {
        var ss, Ms;
        const qs = ps().promptFamily;
        return "auto" !== qs ? qs : null !== (ss = null === (Ms = zs.i.getActivePad()) || void 0 === Ms ? void 0 : Ms.family) && void 0 !== ss ? ss : "xbox"
      },
      Ks = ss => {
        const Ms = Ss;
        cs = {
          ...cs,
          ...ss
        }, Es(cs), Ss = {
          ...Ss,
          ...ss
        }, (ss => {
          as.l.ez(Xs.i, Ss), Os.some((Ms => ss[Ms] !== Ss[Ms])) && as.l.ez(Xs.f, Ss)
        })(Ms)
      },
      ns = () => {
        const [ss, Ms] = (0, Ps.useState)(Ss);
        return (0, Ys.f)(Xs.i, Ms), ss
      }
  },
  10590: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => as
    });
    const Ps = new Set(["Alt", "AltGraph", "Meta", "OS", "AudioVolumeUp", "AudioVolumeDown", "AudioVolumeMute", "MediaPlayPause", "MediaPlay", "MediaPause", "MediaStop", "MediaTrackNext", "MediaTrackPrevious", "BrowserBack", "BrowserForward", "BrowserHome", "GoBack", "LaunchApplication1", "LaunchApplication2", "LaunchMail", "PrintScreen", "Unidentified"]),
      as = ss => Ps.has(ss)
  },
  10045: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Os.c,
      i: () => Gs
    });
    var Ps = qs(10050),
      as = qs(10058);
    const Ys = .1,
      bs = .3;
    class gs {
      constructor() {
        this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
      }
      observe(ss, Ms) {
        const qs = null === this.lastMs ? 0 : Math.min(Math.max(0, Ms - this.lastMs), 100);
        this.lastMs = Ms;
        const Ps = Math.hypot(ss.x, ss.y);
        if (Ps >= bs) return this.anchor = null, void(this.returning = !0);
        Ps >= Ys || (this.returning = !1);
        const as = this.anchor;
        if (!as || Math.hypot(ss.x - as.x, ss.y - as.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
          x: ss.x,
          y: ss.y
        }, this.steadyMs = 0, void(this.anchorLearned = !1);
        if (this.steadyMs += qs, this.steadyMs < 1e3) return;
        const gs = Math.max(Ps, Math.hypot(as.x, as.y));
        gs < Ys ? this.deadzone = 0 : this.returning && (this.deadzone = gs + .05, this.anchorLearned = !0)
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
    const vs = (ss, Ms) => {
        var qs, Ps;
        return null !== (qs = ss && (null === (Ps = Object.getOwnPropertyDescriptor(ss, Ms)) || void 0 === Ps ? void 0 : Ps.get)) && void 0 !== qs ? qs : null
      },
      Fs = ss => {
        const Ms = ss.vendorName;
        return "string" === typeof Ms ? Ms : void 0
      },
      zs = ((ss, Ms) => {
        const qs = vs(ss, "index"),
          Ps = vs(ss, "id"),
          as = vs(ss, "connected"),
          Ys = vs(ss, "mapping"),
          bs = vs(ss, "buttons"),
          gs = vs(ss, "axes"),
          zs = vs(Ms, "pressed"),
          Xs = vs(Ms, "value");
        return qs && Ps && as && Ys && bs && gs && zs && Xs ? ss => {
          const Ms = bs.call(ss),
            vs = gs.call(ss),
            ds = {
              index: Number(qs.call(ss)),
              id: String(Ps.call(ss)),
              connected: !0 === as.call(ss),
              mapping: String(Ys.call(ss)),
              buttons: [],
              axes: [],
              vendorName: Fs(ss)
            };
          for (let qs = 0; qs < Ms.length; qs++) ds.buttons.push({
            pressed: !0 === zs.call(Ms[qs]),
            value: Number(Xs.call(Ms[qs]))
          });
          for (let qs = 0; qs < vs.length; qs++) ds.axes.push(Number(vs[qs]));
          return ds
        } : null
      })("undefined" === typeof Gamepad ? null : Gamepad.prototype, "undefined" === typeof GamepadButton ? null : GamepadButton.prototype),
      Xs = "undefined" === typeof Navigator ? null : Navigator.prototype.getGamepads;
    var ds = qs(1757),
      os = qs(1764);
    const Bs = ss => ({
      pressed: ss,
      value: ss ? 1 : 0
    });
    var Os = qs(2372);
    const is = bs,
      Ds = ss => {
        const Ms = new Array(Ps.bb).fill(0);
        for (let qs = 0; qs < Ps.bb && qs < ss.buttons.length; qs++) {
          const as = ss.buttons[qs];
          Ms[qs] = as.pressed && !(0, Ps.T)(qs) ? Math.max(as.value, Ps.C) : as.value
        }
        return Ms
      },
      ts = (ss, Ms) => {
        var qs, Ps;
        return {
          x: null !== (qs = ss.axes[Ms]) && void 0 !== qs ? qs : 0,
          y: null !== (Ps = ss.axes[Ms + 1]) && void 0 !== Ps ? Ps : 0
        }
      };
    const Gs = new class {
      constructor(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : zs;
        this.readGamepads = ss, this.requireTrustedPads = Ms, this.nativeReader = qs, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, this.loggedReadError = !1, this.frameListeners = new Set, this.connectionListeners = new Set, this.anyPadConnected = !1, this.connectedListeners = new Set, this.handleConnectionEvent = ss => {
          ss.isTrusted && this.trustedIndices.add(ss.gamepad.index), this.wake()
        }, this.handleDisconnectionEvent = ss => {
          this.trustedIndices.delete(ss.gamepad.index)
        }, this.iX = ss => {
          if (this.rafId = 0, !this.running) return;
          const Ms = 0 === this.lastTimestampMs ? 16 : Math.min(100, ss - this.lastTimestampMs);
          this.lastTimestampMs = ss;
          try {
            this.poll(ss, Ms)
          } finally {
            this.anyPadConnected && (this.rafId = requestAnimationFrame(this.iX))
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
          Ms = ss ? this.readPad(ss) : null;
        return Ms && Ms.id === this.activeInfo.id ? ss : null
      }
      poll(ss, Ms) {
        var qs, as;
        const Ys = this.readPads();
        let bs = null,
          vs = !1;
        const Fs = [],
          zs = Math.max(Ys.length, this.slots.length);
        for (let Gs = 0; Gs < zs; Gs++) {
          var Xs;
          const Ms = Gs < Ys.length ? Ys[Gs] : null,
            qs = Ms ? this.readPad(Ms) : null;
          if (!qs || !qs.connected || !this.isUsable(qs)) {
            this.slots[Gs] = null;
            continue
          }
          let as = this.slots[Gs];
          as && as.id === qs.id || (as = {
            id: qs.id,
            fb: [],
            leftSettled: !1,
            rightSettled: !1,
            leftRest: new gs,
            rightRest: new gs
          }, this.slots[Gs] = as);
          const zs = ts(qs, 0),
            ds = ts(qs, 2);
          !as.leftSettled && Math.hypot(zs.x, zs.y) < is && (as.leftSettled = !0), !as.rightSettled && Math.hypot(ds.x, ds.y) < is && (as.rightSettled = !0), as.leftRest.observe(zs, ss), as.rightRest.observe(ds, ss);
          const os = Ds(qs),
            Bs = (0, Ps.r)(os, as.fb),
            Os = as.fb,
            Zs = Bs.map(((ss, Ms) => ss && !Os[Ms]));
          as.fb = Bs;
          const Us = {
            pad: qs,
            slot: as,
            values: os
          };
          Gs === (null === (Xs = this.activeInfo) || void 0 === Xs ? void 0 : Xs.index) && qs.id === this.activeInfo.id ? (bs = Us, vs = Zs.includes(!0)) : Zs.includes(!0) && Fs.push({
            polled: Us,
            rose: Zs
          })
        }
        const ds = this.slots.some((ss => null !== ss));
        if (ds !== this.anyPadConnected) {
          this.anyPadConnected = ds;
          for (const ss of this.connectedListeners) ss()
        }
        const os = null !== (qs = null === (as = bs) || void 0 === as ? void 0 : as.slot.fb) && void 0 !== qs ? qs : [],
          Bs = vs ? void 0 : Fs.find((ss => {
            let {
              rose: Ms
            } = ss;
            return Ms.some(((ss, Ms) => ss && !os[Ms]))
          }));
        if (Bs ? (bs = Bs.polled, this.setActive(Bs.polled.pad)) : this.activeInfo && !bs && this.setActive(null), !bs || !this.activeInfo) return;
        const Os = ((ss, Ms) => {
          let {
            pad: qs,
            slot: as,
            values: Ys
          } = ss;
          const bs = (0, Ps.y)(Ms);
          return bs.values = Ys, as.leftSettled && (bs.leftStick = as.leftRest.apply(ts(qs, 0))), as.rightSettled && (bs.rightStick = as.rightRest.apply(ts(qs, 2))), bs
        })(bs, ss);
        for (const Ps of this.frameListeners) Ps(Os, Ms, this.activeInfo)
      }
      readPad(ss) {
        const Ms = this.readSnapshot(ss);
        return Ms && (0, os.e)(Ms) ? (ss => {
          const Ms = Ms => {
              var qs;
              return null !== (qs = ss.buttons[Ms]) && void 0 !== qs ? qs : Bs(!1)
            },
            qs = Ms => {
              var qs;
              return null !== (qs = ss.axes[Ms]) && void 0 !== qs ? qs : 0
            },
            Ps = ss.axes.length > 9,
            as = Ps ? (ss => {
              const Ms = 0 !== ss;
              return {
                up: Ms && (ss >= -1 && ss < -.7 || ss >= .95 && ss <= 1),
                right: Ms && ss >= -.75 && ss < -.1,
                down: Ms && ss >= -.2 && ss < .45,
                left: Ms && ss >= .4 && ss <= 1
              }
            })(qs(9)) : {
              up: qs(5) < -.5,
              down: qs(5) > .5,
              left: qs(4) < -.5,
              right: qs(4) > .5
            };
          return {
            ...ss,
            mapping: "standard",
            buttons: [Ms(1), Ms(2), Ms(0), Ms(3), Ms(4), Ms(5), Ms(6), Ms(7), Ms(8), Ms(9), Ms(10), Ms(11), Bs(as.up), Bs(as.down), Bs(as.left), Bs(as.right), Ms(12)],
            axes: [qs(0), qs(1), qs(2), qs(Ps ? 5 : 3)]
          }
        })(Ms) : Ms
      }
      readSnapshot(ss) {
        if (this.nativeReader) try {
          return this.nativeReader(ss)
        } catch {
          if (this.requireTrustedPads) return null
        }
        return this.requireTrustedPads ? null : (ss => {
          const Ms = ss;
          return {
            index: Ms.index,
            id: Ms.id,
            connected: Ms.connected,
            mapping: Ms.mapping,
            buttons: Array.from(Ms.buttons, (ss => ({
              pressed: ss.pressed,
              value: ss.value
            }))),
            axes: Array.from(Ms.axes),
            vendorName: Fs(ss)
          }
        })(ss)
      }
      isUsable(ss) {
        return !(0, ds.f)(ss.id) && ("standard" !== ss.mapping ? (this.warnedNonStandardIds.has(ss.id) || (this.warnedNonStandardIds.add(ss.id), console.warn(`Controller "${ss.id}" has no standard button mapping, so it is ignored.`)), !1) : !this.requireTrustedPads || this.trustedIndices.has(ss.index))
      }
      setActive(ss) {
        this.activeInfo = ss ? {
          index: ss.index,
          id: ss.id,
          family: (0, as.d)(ss.id, ss.vendorName)
        } : null;
        for (const Ms of this.connectionListeners) Ms(this.activeInfo)
      }
      readPads() {
        try {
          return this.readGamepads()
        } catch (ss) {
          return this.loggedReadError || (this.loggedReadError = !0, console.warn("Reading gamepads failed; controller input is unavailable.", ss)), []
        }
      }
      wake() {
        this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.iX))
      }
    }((() => Xs ? Xs.call(navigator) : []), !0);
    Gs.listenForConnections()
  },
  10685: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ys,
      c: () => bs,
      e: () => gs,
      i: () => as
    });
    var Ps = qs(10691);
    const as = ss => {
        const Ms = [];
        ss.holdingGun && Ms.push({
          kind: "reload"
        }), ss.touchscreenActionButton && Ms.push({
          kind: "touchButton",
          label: ss.touchscreenActionButton
        });
        for (const Ys of null !== (qs = null === (as = ss.customButtons) || void 0 === as ? void 0 : as.filter(Ps.f)) && void 0 !== qs ? qs : []) {
          var qs, as;
          Ms.push({
            kind: "customButton",
            id: Ys.id,
            icon: Ys.icon,
            description: Ys.description
          })
        }
        return Ms
      },
      Ys = ss => ss.length >= 2,
      bs = ss => "specialAction" !== ss.kind,
      gs = (ss, Ms) => {
        if (null === ss || null === Ms) return ss === Ms;
        if (ss.kind !== Ms.kind) return !1;
        switch (ss.kind) {
          case "reload":
            return !0;
          case "specialAction":
            return ss.action === Ms.action;
          case "customButton":
            return ss.id === Ms.id && ss.icon === Ms.icon;
          case "touchButton":
            return ss.label === Ms.label
        }
      }
  },
  10597: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ps
    });
    const Ps = {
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
  10678: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => zs,
      f: () => os,
      i: () => Xs,
      m: () => Bs
    });
    var Ps = qs(60),
      as = qs(28),
      Ys = qs(1777),
      bs = qs(10685),
      gs = qs(10697);
    let vs = null;
    const Fs = () => vs,
      zs = ss => {
        (0, bs.e)(vs, ss) || (vs = ss, as.l.ez(gs.f, vs))
      },
      Xs = () => {
        const [ss, Ms] = (0, Ps.useState)(Fs);
        return (0, Ys.f)(gs.f, Ms), ss
      };
    let ds = !1;
    const os = ss => {
        ss !== ds && (ds = ss, as.l.ez(gs.j, ss))
      },
      Bs = () => {
        const [ss, Ms] = (0, Ps.useState)(ds);
        return (0, Ys.f)(gs.j, Ms), ss
      }
  },
  10712: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => bs,
      g: () => gs
    });
    var Ps = qs(28),
      as = qs(10697);
    let Ys = !1;
    const bs = () => Ys,
      gs = ss => {
        ss !== Ys && (Ys = ss, Ps.l.ez(as.n, Ys))
      }
  },
  10703: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => gs,
      h: () => vs
    });
    var Ps = qs(28),
      as = qs(10697);
    let Ys = null,
      bs = 0;
    const gs = () => Ys,
      vs = ss => {
        null === ss && null === Ys || (Ys = null === ss ? null : {
          id: ++bs,
          holdMs: ss
        }, Ps.l.ez(as.r, Ys))
      }
  },
  10697: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ys,
      f: () => Ps,
      j: () => as,
      n: () => gs,
      r: () => vs,
      s: () => Fs,
      w: () => bs
    });
    const Ps = "controllerActionHintChanged",
      as = "controllerActionWheelHintChanged",
      Ys = "controllerOpenChat",
      bs = "controllerSneakToggledChanged",
      gs = "controllerAttackLatchedChanged",
      vs = "controllerDropStackHoldChanged",
      Fs = "controllerPickBlockHintChanged"
  },
  10718: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => bs,
      h: () => gs
    });
    var Ps = qs(28),
      as = qs(10697);
    let Ys = !1;
    const bs = () => Ys,
      gs = ss => {
        ss !== Ys && (Ys = ss, Ps.l.ez(as.s, Ys))
      }
  },
  10790: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => bs,
      e: () => gs
    });
    var Ps = qs(28),
      as = qs(10697);
    let Ys = !1;
    const bs = () => Ys,
      gs = ss => {
        ss !== Ys && (Ys = ss, Ps.l.ez(as.w, Ys))
      }
  },
  10650: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ps
    });
    class Ps {
      constructor() {
        this.downAtMs = null
      }
      update(ss, Ms, qs, Ps) {
        if (ss) return this.downAtMs = qs, null;
        if (null === this.downAtMs) return null;
        const as = qs - this.downAtMs >= Ps;
        return Ms ? as ? (this.downAtMs = null, "hold") : null : (this.downAtMs = null, as ? "hold" : "tap")
      }
      release() {
        this.downAtMs = null
      }
    }
  },
  10120: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Xs,
      e: () => ds,
      g: () => gs,
      h: () => Gs,
      k: () => ts
    });
    var Ps = qs(36),
      as = qs(10084),
      Ys = qs(10050);
    const bs = (() => {
        try {
          return qs(10126)
        } catch {
          return null
        }
      })(),
      gs = [...Ys.db, "LeftStick", "RightStick"],
      vs = new Map,
      Fs = {
        xbox: "xbox",
        playstation: "playstation",
        nintendo: "nintendo",
        steamdeck: "steamdeck",
        generic: "xbox"
      },
      zs = (new Set(Object.values(Fs)), {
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
      Xs = (ss, Ms) => {
        var qs, Ps;
        return null !== (qs = null === (Ps = zs[Fs[ss]]) || void 0 === Ps ? void 0 : Ps[Ms]) && void 0 !== qs ? qs : 1
      },
      ds = (ss, Ms) => {
        const qs = `./${Fs[ss]}/${Ms}.svg`;
        let Ps = vs.get(qs);
        return void 0 === Ps && (Ps = bs ? bs(qs) : "", vs.set(qs, Ps)), Ps
      },
      os = new Set,
      Bs = [],
      Os = ss => {
        if (!os.has(ss)) {
          os.add(ss);
          for (const Ms of gs) {
            const qs = ds(ss, Ms);
            if (qs) {
              const ss = new Image;
              ss.crossOrigin = "anonymous", ss.src = qs, Bs.push(ss)
            }
          }
        }
      },
      is = "controllerGlyphFamily";
    let Ds = null;
    const ts = ss => {
        ss !== Ds && (Ds = ss, Ps.h.setItem(is, ss), Os(ss))
      },
      Gs = () => {
        const ss = Ps.h.getItem(is);
        (0, as.e)(ss) && ss !== Ds && (Ds = ss, Os(ss))
      }
  },
  10808: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => As,
      f: () => fs
    });
    var Ps = qs(60),
      as = qs(28),
      Ys = qs(1777),
      bs = qs(10066),
      gs = qs(10045),
      vs = qs(10100),
      Fs = qs(10079);
    const zs = {
        x: 0,
        y: 0,
        z: 0
      },
      Xs = Math.PI / 180,
      ds = ss => Math.hypot(ss.x, ss.y, ss.z),
      os = (ss, Ms) => ({
        x: ss.x * Ms,
        y: ss.y * Ms,
        z: ss.z * Ms
      }),
      Bs = (ss, Ms) => ({
        x: ss.x + Ms.x,
        y: ss.y + Ms.y,
        z: ss.z + Ms.z
      }),
      Os = (ss, Ms) => ({
        x: ss.x - Ms.x,
        y: ss.y - Ms.y,
        z: ss.z - Ms.z
      }),
      is = ss => {
        const Ms = ds(ss);
        return 0 === Ms ? zs : os(ss, 1 / Ms)
      },
      Ds = ss => ({
        min: {
          ...ss
        },
        max: {
          ...ss
        }
      }),
      ts = (ss, Ms) => ({
        min: {
          x: Math.min(ss.min.x, Ms.x),
          y: Math.min(ss.min.y, Ms.y),
          z: Math.min(ss.min.z, Ms.z)
        },
        max: {
          x: Math.max(ss.max.x, Ms.x),
          y: Math.max(ss.max.y, Ms.y),
          z: Math.max(ss.max.z, Ms.z)
        }
      }),
      Gs = (ss, Ms) => ss.max.x - ss.min.x <= Ms && ss.max.y - ss.min.y <= Ms && ss.max.z - ss.min.z <= Ms;
    class Zs {
      constructor() {
        this.bias = zs, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = zs, this.windowSec = 0
      }
      update(ss) {
        const Ms = this.gyroRange ? ts(this.gyroRange, ss.gyro) : Ds(ss.gyro),
          qs = ss.accel ? this.accelRange ? ts(this.accelRange, ss.accel) : Ds(ss.accel) : null;
        if (!Gs(Ms, 1) || qs && !Gs(qs, .01)) return void this.restartWindow(ss);
        if (this.gyroRange = Ms, this.accelRange = qs, this.sum = Bs(this.sum, os(ss.gyro, ss.dtSec)), this.windowSec += ss.dtSec, this.windowSec < 1) return;
        const Ps = os(this.sum, 1 / this.windowSec);
        if (ds(Ps) > 5) return;
        const as = Os(Ps, this.bias);
        let Ys = 0;
        !this.calibrated || this.windowSec >= 3 ? Ys = 1 : ds(as) <= 1 && (Ys = Math.min(1, ss.dtSec / 1)), this.bias = Bs(this.bias, os(as, Ys)), this.calibrated = this.calibrated || Ys > 0
      }
      correct(ss) {
        return Os(ss, this.bias)
      }
      getBias() {
        return this.bias
      }
      isCalibrated() {
        return this.calibrated
      }
      reset() {
        this.bias = zs, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = zs, this.windowSec = 0
      }
      restartWindow(ss) {
        this.gyroRange = Ds(ss.gyro), this.accelRange = ss.accel ? Ds(ss.accel) : null, this.sum = zs, this.windowSec = 0
      }
    }
    class Us {
      constructor() {
        this.down = null
      }
      update(ss, Ms, qs) {
        const Ps = is(os(Ms, -1));
        if (!this.down) return this.down = Ps, Ps;
        const as = os(ss, Xs * qs),
          Ys = this.down,
          bs = {
            x: Ys.x - (as.y * Ys.z - as.z * Ys.y),
            y: Ys.y - (as.z * Ys.x - as.x * Ys.z),
            z: Ys.z - (as.x * Ys.y - as.y * Ys.x)
          },
          gs = 0 === ds(Ps) ? 0 : Math.min(1, qs / .25);
        var vs, Fs;
        return this.down = is((Fs = gs, Bs(vs = bs, os(Os(Ps, vs), Fs)))), this.down
      }
      reset() {
        this.down = null
      }
    }
    class Qs {
      constructor() {
        this.entries = [], this.windowSec = 0
      }
      apply(ss, Ms, qs) {
        const Ps = Math.hypot(ss, Ms),
          as = Math.max(0, Math.min(1, (Ps - 2) / 2)),
          Ys = {
            yaw: ss * (1 - as),
            pitch: Ms * (1 - as),
            dtSec: qs
          };
        for (this.entries.push(Ys), this.windowSec += qs; this.entries.length > 1 && this.windowSec - this.entries[0].dtSec >= .125;) this.windowSec -= this.entries[0].dtSec, this.entries.shift();
        let bs = 0,
          gs = 0;
        for (const Fs of this.entries) bs += Fs.yaw * Fs.dtSec, gs += Fs.pitch * Fs.dtSec;
        const vs = this.windowSec > 0 ? {
          yaw: bs / this.windowSec,
          pitch: gs / this.windowSec
        } : {
          yaw: Ys.yaw,
          pitch: Ys.pitch
        };
        return {
          yaw: ss * as + vs.yaw,
          pitch: Ms * as + vs.pitch
        }
      }
      reset() {
        this.entries = [], this.windowSec = 0
      }
    }
    class Ws {
      constructor() {
        this.calibrator = new Zs, this.gravity = new Us, this.smoother = new Qs
      }
      process(ss, Ms, qs) {
        const Ps = Math.max(0, Math.min(.05, Ms));
        this.calibrator.update({
          ...ss,
          dtSec: Ps
        });
        const as = this.calibrator.correct(ss.gyro);
        let Ys = as.y;
        "player" === qs && ss.accel && (Ys = ((ss, Ms) => {
          const qs = ss.y * Ms.y + ss.z * Ms.z;
          return -Math.sign(qs) * Math.min(1.41 * Math.abs(qs), Math.hypot(ss.y, ss.z))
        })(as, this.gravity.update(as, ss.accel, Ps)));
        const bs = this.smoother.apply(Ys, as.x, Ps),
          gs = ((ss, Ms) => {
            const qs = Math.hypot(ss, Ms);
            if (qs >= 1) return {
              yaw: ss,
              pitch: Ms
            };
            const Ps = qs / 1;
            return {
              yaw: ss * Ps,
              pitch: Ms * Ps
            }
          })(bs.yaw, bs.pitch);
        return {
          yawDeg: gs.yaw * Ps,
          pitchDeg: gs.pitch * Ps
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
    const Es = (ss, Ms) => {
      var qs, Ps, as;
      const Ys = Ms * Xs,
        bs = null !== (qs = ss.beta) && void 0 !== qs ? qs : 0,
        gs = null !== (Ps = ss.gamma) && void 0 !== Ps ? Ps : 0;
      return {
        x: bs * Math.cos(Ys) - gs * Math.sin(Ys),
        y: bs * Math.sin(Ys) + gs * Math.cos(Ys),
        z: null !== (as = ss.alpha) && void 0 !== as ? as : 0
      }
    };
    var cs = qs(10812);
    class Ss {
      constructor(ss, Ms, qs) {
        this.hid = ss, this.sink = Ms, this.onControllersChanged = qs, this.controllers = new Map, this.running = !1, this.openedCount = 0, this.opening = new Set, this.disconnectedWhileOpening = new Set, this.switchPacketCounter = 0, this.onConnect = ss => {
          this.openController(ss.device).catch((ss => {
            console.warn("Could not open motion controller", ss)
          }))
        }, this.onDisconnect = ss => {
          this.opening.has(ss.device) && this.disconnectedWhileOpening.add(ss.device);
          const Ms = this.controllers.get(ss.device);
          Ms && (this.forget(Ms), this.onControllersChanged())
        }
      }
      async start() {
        if (this.running) return;
        this.running = !0, this.hid.addEventListener("connect", this.onConnect), this.hid.addEventListener("disconnect", this.onDisconnect);
        const ss = await this.hid.getDevices();
        for (const Ms of ss) await this.openController(Ms).catch((ss => {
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
          filters: cs.h
        });
        let Ms = 0;
        for (const qs of ss) await this.openController(qs).catch((ss => {
          console.warn("Could not open motion controller", ss), Ms++
        }));
        return Ms
      }
      async hasGrantedController() {
        return (await this.hid.getDevices()).some((ss => null !== (0, cs.d)(ss.vendorId, ss.productId)))
      }
      getConnectedKinds() {
        return [...this.controllers.values()].map((ss => ss.kind))
      }
      forget(ss) {
        ss.device.removeEventListener("inputreport", ss.onReport), this.controllers.get(ss.device) === ss && this.controllers.delete(ss.device)
      }
      async openController(ss) {
        const Ms = (0, cs.d)(ss.vendorId, ss.productId);
        if (!Ms || !this.running || this.controllers.has(ss) || this.opening.has(ss)) return;
        this.opening.add(ss);
        let qs = !1;
        try {
          ss.opened || await ss.open()
        } finally {
          this.opening.delete(ss), qs = this.disconnectedWhileOpening.delete(ss)
        }
        if (qs) return void ss.close().catch((ss => {
          console.debug("Could not close an unplugged motion controller", ss)
        }));
        if (!this.running) return;
        const Ps = {
          device: ss,
          kind: Ms,
          lastClock: null,
          lastEventMs: null,
          lastReadingMs: -1 / 0,
          openedOrder: this.openedCount++,
          onReport: ss => {
            this.onReport(Ps, ss)
          }
        };
        this.controllers.set(ss, Ps), ss.addEventListener("inputreport", Ps.onReport), this.onControllersChanged();
        try {
          await this.enableMotion(Ps)
        } catch (as) {
          console.warn(`Could not turn on motion for ${Ms}`, as), this.controllers.get(ss) === Ps && (this.forget(Ps), this.onControllersChanged())
        }
      }
      async enableMotion(ss) {
        let {
          device: Ms,
          kind: qs
        } = ss;
        if ((0, cs.f)(qs))
          for (const Ps of cs.s[qs]) await Ms.receiveFeatureReport(Ps).catch((ss => {
            console.debug(`Motion controller feature report ${Ps} unavailable`, ss)
          }));
        else
          for (let Ps = 0; Ps < 2; Ps++)
            for (const {
                subcommand: ss,
                args: qs
              }
              of cs.u) await Ms.sendReport(cs.w, (0, cs.c)(this.switchPacketCounter++, ss, qs)), await new Promise((ss => {
              setTimeout(ss, 60)
            }))
      }
      onReport(ss, Ms) {
        const qs = (0, cs.p)(ss.kind, Ms.reportId, Ms.data, ss.device.productId);
        if (!qs) return;
        const Ps = null === ss.lastEventMs ? 0 : (Ms.timeStamp - ss.lastEventMs) / 1e3;
        ss.lastEventMs = Ms.timeStamp;
        let as = qs.dtSec;
        if (null !== as && Ps > 0 && (as = Math.max(.001, Math.min(.017, Ps / qs.readings.length))), null === as && null !== qs.sensorClock && (0, cs.f)(ss.kind)) {
          const Ms = (0, cs.r)(ss.kind, ss.lastClock, qs.sensorClock);
          ss.lastClock = qs.sensorClock, as = 0 === Ms ? null : Ms
        }
        if (ss.lastReadingMs = Ms.timeStamp, this.isPreferred(ss, Ms.timeStamp))
          for (const bs of qs.readings) {
            var Ys;
            this.sink(bs, null !== (Ys = as) && void 0 !== Ys ? Ys : Ps, `hid${ss.openedOrder}`)
          }
      }
      isPreferred(ss, Ms) {
        const qs = ss => 1e6 * cs.m[ss.kind] + ss.openedOrder;
        for (const Ps of this.controllers.values())
          if (Ps !== ss && Ms - Ps.lastReadingMs < 500 && qs(Ps) < qs(ss)) return !1;
        return !0
      }
    }
    var ps = qs(90);
    const Hs = () => DeviceMotionEvent,
      Ks = () => "undefined" !== typeof window && "undefined" !== typeof DeviceMotionEvent && window.isSecureContext && (0, ps.isMobile)(),
      ns = () => {
        var ss;
        const Ms = null === (ss = window.screen.orientation) || void 0 === ss ? void 0 : ss.angle;
        return "number" === typeof Ms ? Ms : "number" === typeof window.orientation ? window.orientation : 0
      };
    class Is {
      constructor(ss, Ms) {
        this.sink = ss, this.onStateChanged = Ms, this.state = "off", this.lastEventMs = null, this.noSensorTimer = null, this.wanted = !1, this.permissionRequest = null, this.granted = !1, this.onGesture = () => {
          this.requestPermission().catch((ss => {
            console.warn("Could not enable the motion sensor", ss)
          }))
        }, this.onMotion = ss => {
          const Ms = ss.rotationRate;
          if (!Ms || null === Ms.alpha && null === Ms.beta && null === Ms.gamma) return;
          const qs = null === this.lastEventMs ? 0 : (ss.timeStamp - this.lastEventMs) / 1e3;
          this.lastEventMs = ss.timeStamp, this.clearNoSensorTimer(), this.setState("on"), this.sink({
            gyro: Es(Ms, ns()),
            accel: null
          }, qs, "phone")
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
        let Ms;
        this.disarmGestureRequest();
        try {
          Ms = await ss.call(DeviceMotionEvent)
        } catch (qs) {
          throw this.wanted && "needsPermission" === this.state && this.armGestureRequest(), qs
        }
        this.wanted && ("granted" === Ms ? (this.granted = !0, this.listen()) : this.setState("denied"))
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
    const ks = "controllerGyroStatusChanged",
      xs = {
        Sy: 0,
        Iy: 0
      },
      Ls = ss => {
        var Ms, qs;
        return "undefined" === typeof document || (null === (Ms = null === (qs = document.featurePolicy) || void 0 === qs ? void 0 : qs.allowsFeature(ss)) || void 0 === Ms || Ms)
      };
    class Ts {
      constructor() {
        this.processor = new Ws, this.hid = void 0, this.hidBlocked = void 0, this.phone = void 0, this.phoneBlocked = void 0, this.source = null, this.pendingYawDeg = 0, this.pendingPitchDeg = 0, this.lastDrainMs = -1 / 0, this.lastHidReadingMs = -1 / 0, this.running = !1, this.phoneRunning = !1, this.syncWithSettings = ss => {
          const Ms = ss.gyroAiming && gs.i.hasConnectedPad();
          var qs, Ps;
          Ms !== this.phoneRunning && (this.phoneRunning = Ms, Ms ? null === (qs = this.phone) || void 0 === qs || qs.start() : null === (Ps = this.phone) || void 0 === Ps || Ps.stop());
          if (ss.gyroAiming !== this.running) {
            var as, Ys;
            if (this.running = ss.gyroAiming, this.running) null === (as = this.hid) || void 0 === as || as.start().catch((ss => {
              console.warn("Could not open motion controllers", ss)
            }));
            else null === (Ys = this.hid) || void 0 === Ys || Ys.stop(), this.processor.reset(), this.source = null, this.discardPending();
            this.publishStatus()
          }
        }, this.publishStatus = () => {
          as.l.ez(ks, this.getStatus())
        };
        const ss = (() => {
            var ss;
            return "undefined" !== typeof navigator && window.isSecureContext && null !== (ss = navigator.hid) && void 0 !== ss ? ss : null
          })(),
          Ms = Ls("hid");
        this.hidBlocked = null !== ss && !Ms, this.hid = ss && Ms ? new Ss(ss, ((ss, Ms, qs) => {
          this.lastHidReadingMs = performance.now(), this.feed(ss, Ms, "player", qs)
        }), this.publishStatus) : null;
        const qs = Ls("accelerometer") && Ls("gyroscope");
        this.phoneBlocked = Ks() && !qs, this.phone = Ks() && qs ? new Is(((ss, Ms, qs) => {
          performance.now() - this.lastHidReadingMs >= 500 && this.feed(ss, Ms, "local", qs)
        }), this.publishStatus) : null, as.l.subscribe(Fs.h, this.syncWithSettings), gs.i.onConnectedPadsChanged((() => {
          this.syncWithSettings((0, Fs.k)()), this.publishStatus()
        })), this.syncWithSettings((0, Fs.k)())
      }
      isSupported() {
        return null !== this.hid || null !== this.phone
      }
      getStatus() {
        var ss, Ms, qs, Ps;
        return {
          hidSupported: null !== this.hid,
          hidBlocked: this.hidBlocked,
          phoneSupported: null !== this.phone,
          phoneBlocked: this.phoneBlocked,
          controllers: null !== (ss = null === (Ms = this.hid) || void 0 === Ms ? void 0 : Ms.getConnectedKinds()) && void 0 !== ss ? ss : [],
          phoneMotion: null !== (qs = null === (Ps = this.phone) || void 0 === Ps ? void 0 : Ps.getState()) && void 0 !== qs ? qs : "off",
          padConnected: gs.i.hasConnectedPad()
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
        const Ms = {
          yawDeg: this.pendingYawDeg,
          pitchDeg: this.pendingPitchDeg
        };
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0;
        const qs = (0, Fs.k)();
        return qs.gyroAiming && (ss => {
          let {
            activation: Ms,
            isHeld: qs,
            useButton: Ps,
            gyroButton: as
          } = ss;
          return "always" === Ms || qs("aiming" === Ms ? Ps : as)
        })({
          activation: qs.gyroActivation,
          isHeld: ss => vs.d.isButtonHeld(ss),
          useButton: (0, bs.j)("use"),
          gyroButton: qs.gyroButton
        }) ? ((ss, Ms) => ({
          Sy: -ss.yawDeg * Ms * Xs,
          Iy: -ss.pitchDeg * Ms * Xs
        }))(Ms, qs.gyroSensitivity) : xs
      }
      discardPending() {
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0
      }
      injectMotion(ss, Ms) {
        this.feed(ss, Ms, "local", "injected")
      }
      getCalibration() {
        return this.processor.getCalibration()
      }
      feed(ss, Ms, qs, Ps) {
        this.source !== Ps && (this.processor.reset(), this.source = Ps);
        const as = this.processor.process(ss, Ms, qs);
        this.pendingYawDeg += as.yawDeg, this.pendingPitchDeg += as.pitchDeg
      }
    }
    let ls = null;
    const As = () => (ls || (ls = new Ts), ls),
      fs = () => {
        const [ss, Ms] = (0, Ps.useState)((() => As().getStatus()));
        return (0, Ys.f)(ks, Ms), (0, Ps.useEffect)((() => {
          Ms(As().getStatus())
        }), []), ss
      }
  },
  10812: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Us,
      d: () => vs,
      f: () => Ps,
      h: () => gs,
      j: () => Fs,
      m: () => zs,
      p: () => ts,
      r: () => is,
      s: () => Ws,
      u: () => Qs,
      w: () => Gs
    });
    const Ps = ss => "dualShock4" === ss || "dualSense" === ss,
      as = 1356,
      Ys = 1406,
      bs = [{
        vendorId: as,
        productId: 1476,
        kind: "dualShock4"
      }, {
        vendorId: as,
        productId: 2508,
        kind: "dualShock4"
      }, {
        vendorId: as,
        productId: 2976,
        kind: "dualShock4"
      }, {
        vendorId: as,
        productId: 3302,
        kind: "dualSense"
      }, {
        vendorId: as,
        productId: 3570,
        kind: "dualSense"
      }, {
        vendorId: Ys,
        productId: 8201,
        kind: "switchPro"
      }, {
        vendorId: Ys,
        productId: 8198,
        kind: "joyConLeft"
      }, {
        vendorId: Ys,
        productId: 8199,
        kind: "joyConRight"
      }],
      gs = bs.map((ss => {
        let {
          vendorId: Ms,
          productId: qs
        } = ss;
        return {
          vendorId: Ms,
          productId: qs
        }
      })),
      vs = (ss, Ms) => {
        var qs, Ps;
        return null !== (qs = null === (Ps = bs.find((qs => qs.vendorId === ss && qs.productId === Ms))) || void 0 === Ps ? void 0 : Ps.kind) && void 0 !== qs ? qs : null
      },
      Fs = {
        dualShock4: "DualShock 4",
        dualSense: "DualSense",
        switchPro: "Switch Pro Controller",
        joyConLeft: "Joy-Con (L)",
        joyConRight: "Joy-Con (R)"
      },
      zs = {
        dualSense: 0,
        dualShock4: 0,
        switchPro: 0,
        joyConRight: 1,
        joyConLeft: 2
      },
      Xs = 2e3 / 32767,
      ds = 1 / 8192,
      os = 936 / 13371,
      Bs = (ss, Ms, qs) => ({
        x: ss.getInt16(Ms, !0) * qs,
        y: ss.getInt16(Ms + 2, !0) * qs,
        z: ss.getInt16(Ms + 4, !0) * qs
      }),
      Os = ss => 0 === ss.x && 0 === ss.y && 0 === ss.z,
      is = (ss, Ms, qs) => null === Ms ? null : "dualShock4" === ss ? 16 * (qs - Ms & 65535) / 3 / 1e6 : (qs - Ms >>> 0) / 3 / 1e6,
      Ds = (ss, Ms) => "joyConRight" === Ms ? {
        x: ss.y,
        y: -ss.z,
        z: -ss.x
      } : {
        x: -ss.y,
        y: ss.z,
        z: -ss.x
      },
      ts = (ss, Ms, qs, as) => Ps(ss) ? ((ss, Ms, qs, Ps) => {
        const as = ((ss, Ms, qs) => "dualShock4" === ss ? 1 === Ms && qs >= 63 ? 0 : 17 === Ms && qs >= 65 ? 2 : null : 1 === Ms && qs >= 62 ? 0 : 49 === Ms && qs >= 63 ? 1 : null)(ss, Ms, qs.byteLength);
        if (null === as) return null;
        if (2976 === Ps && 1 === Ms && 0 !== (4 & qs.getUint8(30))) return null;
        const Ys = as + ("dualShock4" === ss ? 12 : 15),
          bs = Bs(qs, Ys, Xs),
          gs = Bs(qs, Ys + 6, ds);
        return Os(bs) && Os(gs) ? null : {
          readings: [{
            gyro: bs,
            accel: gs
          }],
          dtSec: null,
          sensorClock: "dualShock4" === ss ? qs.getUint16(as + 9, !0) : qs.getUint32(as + 27, !0)
        }
      })(ss, Ms, qs, as) : ((ss, Ms, qs) => {
        if (48 !== Ms && 49 !== Ms || qs.byteLength < 48) return null;
        const Ps = [];
        for (let as = 0; as < 3; as++) {
          const Ms = Bs(qs, 12 + 12 * as, 244e-6),
            Ys = Bs(qs, 18 + 12 * as, os);
          if (Os(Ys) && Os(Ms)) return null;
          Ps.push({
            gyro: Ds(Ys, ss),
            accel: Ds(Ms, ss)
          })
        }
        return {
          readings: Ps,
          dtSec: .005,
          sensorClock: null
        }
      })(ss, Ms, qs),
      Gs = 1,
      Zs = [0, 1, 64, 64, 0, 1, 64, 64],
      Us = (ss, Ms, qs) => new Uint8Array([15 & ss, ...Zs, Ms, ...qs]),
      Qs = [{
        subcommand: 64,
        args: [1]
      }, {
        subcommand: 3,
        args: [48]
      }],
      Ws = {
        dualShock4: [2, 5],
        dualSense: [5]
      }
  },
  10105: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ts,
      g: () => es,
      h: () => Qs,
      i: () => os.n,
      j: () => fs,
      n: () => As,
      p: () => Ws,
      q: () => Rs,
      t: () => os.u,
      w: () => os.B,
      z: () => hs,
      D: () => os.E,
      G: () => Is
    });
    var Ps = qs(60),
      as = qs(25),
      Ys = qs(28),
      bs = qs(1777),
      gs = qs(1567),
      vs = qs(10079),
      Fs = qs(10114),
      zs = qs(10058),
      Xs = qs(10045),
      ds = qs(10120),
      os = qs(1740),
      Bs = qs(10050),
      Os = qs(10590),
      is = qs(5669),
      Ds = qs(800);
    class ts {
      constructor(ss) {
        this.deps = ss, this.pads = new Map
      }
      observe(ss, Ms, qs) {
        if (!this.deps.touchOnly) return;
        const Ps = this.pads.get(Ms.id);
        "proven" !== Ps && qs ? (this.pads.set(Ms.id, "proven"), void 0 !== Ps && this.deps.onReleased(Ms, ss, ss.timestampMs - Ps)) : void 0 === Ps && (this.pads.set(Ms.id, ss.timestampMs), this.deps.onHeld(Ms, ss)), this.deps.setMayHide("proven" === this.pads.get(Ms.id))
      }
    }
    const Gs = ss => ss.values.flatMap(((ss, Ms) => ss >= Bs.X ? [String(Ms)] : [])).join(",") || "none",
      Zs = (ss, Ms, Ps, as, Ys) => {
        const bs = (0, os.h)(),
          gs = document.visibilityState,
          vs = document.hasFocus(),
          Fs = "fb" === ss ? "touch HUD pad held" : "touch HUD pad released";
        Promise.all([Promise.resolve().then((() => qs(4604))), Promise.resolve().then((() => qs(1578))), Promise.resolve().then((() => qs(830)))]).then((qs => {
          let [{
            logControllerHudHoldToGtag: zs
          }, {
            logClientLineFromEveryPage: Xs
          }, {
            siteUsed: ds
          }] = qs;
          zs(ss, Ms.family, null === Ys ? void 0 : Math.round(Ys / 1e3)), Xs(Fs, Us(Ms, Ps, as, Ys, bs, gs, vs, ds))
        }), (() => {}))
      },
      Us = (ss, Ms, qs, Ps, as, Ys, bs, gs) => {
        var vs;
        const Fs = {
          pad_id: ss.id.slice(0, 120),
          pad_family: ss.family,
          pad_mapping: null !== (vs = null === qs || void 0 === qs ? void 0 : qs.mapping) && void 0 !== vs ? vs : "unread",
          pad_axes: qs ? String(qs.axes.length) : "unread",
          pad_buttons: qs ? String(qs.buttons.length) : "unread",
          pressed: Gs(Ms),
          ms_since_touch: null === as ? "none" : String(Math.round(Ms.timestampMs - as)),
          visibility: Ys,
          focused: String(bs),
          site: gs
        };
        return null !== Ps && (Fs.held_ms = String(Math.round(Ps))), Fs
      };
    const Qs = ss => !ss.repeat && !(0, Os.e)(ss.key),
      Ws = "PadHidesCursor";
    let Es = !1;
    const cs = ss => {
        ss !== Es && (Es = ss, document.documentElement.classList.toggle(Ws, ss))
      },
      Ss = new class {
        constructor() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
        observe(ss) {
          let Ms = !1,
            qs = !1;
          ss.values.forEach(((ss, Ps) => {
            const as = ss >= (this.buttonsDown[Ps] ? Bs._ : Bs.X);
            as && !this.buttonsDown[Ps] && (Ms = !0, qs = !0), this.buttonsDown[Ps] = as
          }));
          return [ss.leftStick, ss.rightStick].forEach(((ss, Ps) => {
            const as = this.stickAnchors[Ps];
            Math.hypot(ss.x, ss.y) < (as ? Bs._ : .3) ? this.stickAnchors[Ps] = null : (!as || Math.hypot(ss.x - as.x, ss.y - as.y) >= .3) && (this.stickAnchors[Ps] = {
              x: ss.x,
              y: ss.y
            }, Ms = !0, qs ||= !as)
          })), Ms && (this.lastActivityMs = ss.timestampMs), this.onlyMovedOn = Ms && !qs, Ms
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
      ps = (Hs = () => Xs.i.getActiveGamepad(), new ts({
        touchOnly: "touchOnly" === (0, Ds.c)(),
        setMayHide: os.y,
        onHeld: (ss, Ms) => {
          Zs("fb", ss, Ms, Hs(), null)
        },
        onReleased: (ss, Ms, qs) => {
          Zs("released", ss, Ms, Hs(), qs)
        }
      }));
    var Hs;
    let Ks = null,
      ns = !1;
    const Is = () => ns;
    let ks = null,
      xs = !1,
      Ls = null;
    const Ts = () => Ls;
    let ls = !1;
    const As = (ss, Ms) => {
        if (!Ss.observe(ss)) return !1;
        if (ps.observe(ss, Ms, Ss.isStickOffRest()), ls && Ss.wasOnlyMoveOn() && !(0, os.n)()) return !1;
        ls = !1, ns = !1;
        const qs = !(0, os.n)();
        return qs && (Ks = ss, Ls = !Es && xs && ks ? {
          ...ks
        } : null), xs = !1, (0, os.u)("gamepad"), cs(!0), (0, ds.k)((0, vs.m)()), qs
      },
      fs = ss => !(0, os.n)() || ss === Ks,
      Rs = () => {
        Ss.reset()
      },
      ys = () => {
        const ss = as.d.get("activeInputDevice"),
          Ms = "gamepad" === ss ? Xs.i.getActivePad() : null;
        return {
          device: ss,
          inGame: (0, gs.B)(),
          padMovesMouse: null !== Ms && (0, zs.g)(Ms.id)
        }
      },
      Cs = ss => {
        document.pointerLockElement ? ks = null : (ks ??= {
          x: 0,
          y: 0
        }, ks.x = ss.clientX, ks.y = ss.clientY)
      },
      es = () => {
        const ss = new is.e,
          Ms = Ms => {
            ss.reset(), ls = !1, (0, os.u)(Ms)
          },
          qs = ss => {
            if (ss.isTrusted) {
              if (ss instanceof KeyboardEvent) {
                if ((0, os.r)(ss), !Qs(ss)) return;
                ns = !0
              }
              if (ss instanceof PointerEvent && "touch" === ss.pointerType) return ks = null, void Ms("touch");
              ss instanceof PointerEvent && (Cs(ss), xs = !0), ("pointerdown" !== ss.type || (ss => {
                let {
                  device: Ms,
                  inGame: qs,
                  padMovesMouse: Ps
                } = ss;
                return !("gamepad" === Ms && Ps && qs)
              })(ys())) && Ms("keyboardMouse")
            }
          },
          Ps = ss => {
            ss.isTrusted && (ks = null, Ms("touch"))
          },
          bs = ss => {
            ss.isTrusted && "touch" !== ss.pointerType && !ss.relatedTarget && (ks = null)
          },
          gs = qs => {
            if (!qs.isTrusted || "touch" === qs.pointerType) return;
            Cs(qs);
            const Ps = qs.movementX || 0,
              Ys = qs.movementY || 0;
            if (0 === Ps && 0 === Ys) return;
            if (xs = !0, cs(!1), "keyboardMouse" === as.d.get("activeInputDevice")) return;
            const bs = Ss.isHolding(qs.timeStamp),
              gs = ys(),
              vs = (ss => {
                let {
                  device: Ms,
                  inGame: qs,
                  padMovesMouse: Ps,
                  padHolding: as
                } = ss;
                return ("gamepad" !== Ms || !Ps) && "keyboardMouse" !== Ms && (qs || !as)
              })({
                ...gs,
                inGame: gs.inGame && (0, Fs.g)(),
                padHolding: bs
              });
            vs && ss.add(Ps, Ys, qs.timeStamp) && (Ms("keyboardMouse"), ls = Ss.isStickOffRest())
          },
          vs = ss => {
            cs("gamepad" === ss)
          },
          zs = {
            capture: !0,
            passive: !0
          };
        window.addEventListener("keydown", qs, zs), window.addEventListener("pointerdown", qs, zs), window.addEventListener("wheel", qs, zs), window.addEventListener("touchstart", Ps, zs), window.addEventListener("pointermove", gs, zs), window.addEventListener("pointerout", bs, zs);
        const Xs = Ys.l.subscribe("appManagerUpdated|activeInputDevice", vs);
        return vs(as.d.get("activeInputDevice")), () => {
          window.removeEventListener("keydown", qs, zs), window.removeEventListener("pointerdown", qs, zs), window.removeEventListener("wheel", qs, zs), window.removeEventListener("touchstart", Ps, zs), window.removeEventListener("pointermove", gs, zs), window.removeEventListener("pointerout", bs, zs), ks = null, Ys.l.unsubscribe(Xs), cs(!1)
        }
      },
      hs = () => {
        const [ss, Ms] = (0, Ps.useState)(vs.m);
        return (0, bs.f)(vs.d, (() => {
          Ms((0, vs.m)())
        })), (0, bs.f)(Xs.e, (() => {
          Ms((0, vs.m)())
        })), ss
      }
  },
  10084: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ps,
      e: () => as
    });
    const Ps = ["xbox", "playstation", "nintendo", "steamdeck", "generic"],
      as = ss => Ps.includes(ss)
  },
  10629: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => bs,
      g: () => Ys,
      j: () => vs,
      m: () => gs
    });
    var Ps = qs(1777),
      as = qs(1755);
    const Ys = "controllerInventoryCursorChanged",
      bs = {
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
      gs = () => {
        var ss, Ms;
        return (0, Ps.i)(Ys, null !== (ss = null === (Ms = (0, as.f)()) || void 0 === Ms ? void 0 : Ms.getInventoryCursorState()) && void 0 !== ss ? ss : bs)
      },
      vs = () => {
        var ss, Ms;
        return null !== (ss = null === (Ms = (0, as.f)()) || void 0 === Ms ? void 0 : Ms.isPadSteppingSlots()) && void 0 !== ss && ss
      }
  },
  10624: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => ds,
      d: () => gs,
      f: () => vs,
      h: () => bs,
      k: () => Ys,
      o: () => zs,
      q: () => Xs
    });
    let Ps = null;
    const as = new Set,
      Ys = ss => (Ps = ss, () => {
        if (Ps === ss) {
          Ps = null;
          for (const ss of as) ss()
        }
      }),
      bs = ss => (as.add(ss), () => {
        as.delete(ss)
      }),
      gs = () => Ps,
      vs = () => null !== Ps;
    let Fs = null;
    const zs = ss => {
        Fs = ss
      },
      Xs = () => {
        const ss = Fs;
        return Fs = null, ss
      },
      ds = (ss, Ms) => {
        var qs, Ps;
        return null !== (qs = null !== (Ps = ss.find((ss => ss.element === Ms))) && void 0 !== Ps ? Ps : ss.find((ss => ss.element.contains(Ms)))) && void 0 !== qs ? qs : null
      }
  },
  10634: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ys,
      c: () => bs
    });
    var Ps = qs(60);
    const as = new WeakMap,
      Ys = ss => {
        var Ms, qs;
        return null !== (Ms = null === (qs = as.get(ss)) || void 0 === qs ? void 0 : qs.current) && void 0 !== Ms ? Ms : null
      },
      bs = (ss, Ms) => {
        const qs = (0, Ps.useRef)(Ms);
        qs.current = Ms;
        const Ys = (0, Ps.useRef)(null);
        (0, Ps.useEffect)((() => {
          const Ms = ss.current,
            Ps = Ys.current;
          Ms !== Ps && (Ps && as.get(Ps) === qs && as.delete(Ps), Ys.current = Ms, Ms && as.set(Ms, qs))
        })), (0, Ps.useEffect)((() => () => {
          const ss = Ys.current;
          ss && as.get(ss) === qs && as.delete(ss), Ys.current = null
        }), [])
      }
  },
  10782: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => gs,
      g: () => Fs,
      j: () => Xs,
      l: () => zs,
      n: () => vs,
      o: () => os
    });
    var Ps = qs(28),
      as = qs(2372),
      Ys = qs(1755),
      bs = qs(1740);
    const gs = ss => {
        var Ms, qs;
        return (0, bs.n)() && null !== (Ms = null === (qs = (0, Ys.f)()) || void 0 === qs ? void 0 : qs.getGlyphForNoaAction(ss)) && void 0 !== Ms ? Ms : null
      },
      vs = "controllerGlyph:",
      Fs = ss => {
        var Ms, qs;
        return null !== (Ms = null === (qs = (0, Ys.f)()) || void 0 === qs ? void 0 : qs.getPadGlyphIconName(ss)) && void 0 !== Ms ? Ms : `${vs}xbox/${ss}`
      },
      zs = ss => ss.startsWith(vs),
      Xs = ss => {
        var Ms, qs;
        return zs(ss) && null !== (Ms = null === (qs = (0, Ys.f)()) || void 0 === qs ? void 0 : qs.getPadGlyphIconUrl(ss)) && void 0 !== Ms ? Ms : null
      },
      ds = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", bs.e, as.f, as.c],
      os = ss => {
        const Ms = ds.map((Ms => Ps.l.subscribe(Ms, ss)));
        return () => {
          for (const ss of Ms) Ps.l.unsubscribe(ss)
        }
      }
  },
  10114: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Fs,
      g: () => zs,
      i: () => vs,
      j: () => gs
    });
    var Ps = qs(25),
      as = qs(1985),
      Ys = qs(2117);
    const bs = new Map,
      gs = (ss, Ms) => (bs.has(ss) && console.warn(`Gameplay blocker "${ss}" registered twice; the newer one replaces it.`), bs.set(ss, Ms), () => {
        bs.get(ss) === Ms && bs.delete(ss)
      }),
      vs = () => (0, Ys.e)(document.activeElement),
      Fs = function() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const [Ms, qs] of bs)
          if (!ss.includes(Ms) && qs()) return Ms;
        return null
      },
      zs = function() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return "inGame" === Ps.d.get("gameState") && (!(0, as.p)() && (!vs() && null === Fs(ss)))
      }
  },
  10050: (ss, Ms, qs) => {
    qs.d(Ms, {
      C: () => Xs,
      G: () => Gs,
      J: () => Ks,
      N: () => Zs,
      P: () => Ds,
      T: () => is,
      U: () => Fs,
      X: () => ds,
      _: () => os,
      bb: () => as,
      db: () => Ps,
      e: () => Is,
      eb: () => Qs,
      h: () => Hs,
      ib: () => ps,
      l: () => zs,
      lb: () => ns,
      m: () => vs,
      o: () => gs,
      ob: () => Us,
      p: () => Es,
      r: () => ts,
      u: () => Ws,
      y: () => Ys
    });
    const Ps = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "View", "Menu", "LS", "RS", "Up", "Down", "Left", "Right", "Home"],
      as = Ps.length,
      Ys = function() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return {
          values: new Array(as).fill(0),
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
      bs = Object.fromEntries(Ps.map(((ss, Ms) => [ss, Ms]))),
      gs = ss => bs[ss],
      vs = function(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .95;
        const Ps = Math.hypot(ss.x, ss.y);
        if (Ps <= Ms) return {
          x: 0,
          y: 0
        };
        const as = Math.min(1, (Ps - Ms) / Math.max(1e-4, qs - Ms));
        return {
          x: ss.x / Ps * as,
          y: ss.y / Ps * as
        }
      },
      Fs = ["exponential", "linear", "boost"],
      zs = (ss, Ms) => {
        const qs = Math.hypot(ss.x, ss.y);
        if (0 === qs) return {
          x: 0,
          y: 0
        };
        const Ps = ((ss, Ms) => {
          const qs = Math.max(0, Math.min(1, ss));
          return "linear" === Ms ? qs : qs * qs
        })(qs, Ms);
        return {
          x: ss.x / qs * Ps,
          y: ss.y / qs * Ps
        }
      },
      Xs = .5,
      ds = .3,
      os = .2,
      Bs = gs("LT"),
      Os = gs("RT"),
      is = ss => ss === Bs || ss === Os,
      Ds = (ss, Ms) => {
        const qs = gs(Ms);
        return is(qs) ? ss[qs] > .35 : ss[qs] >= Xs
      },
      ts = (ss, Ms) => ss.map(((ss, qs) => is(qs) ? Ms[qs] ? ss > .35 : ss >= .55 : ss >= Xs)),
      Gs = ["Up", "Down", "Left", "Right"],
      Zs = ss => Gs.includes(ss),
      Us = function(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .5;
        return Math.hypot(ss.x, ss.y) < Ms ? null : Math.abs(ss.x) > Math.abs(ss.y) ? ss.x > 0 ? "Right" : "Left" : ss.y > 0 ? "Down" : "Up"
      },
      Qs = {
        initialDelayMs: 350,
        intervalMs: 120
      },
      Ws = {
        initialDelayMs: 350,
        intervalMs: 150
      },
      Es = ["default", "slow", "off"],
      cs = 800,
      Ss = 250,
      ps = (ss, Ms) => "off" === Ms ? null : "slow" === Ms ? {
        initialDelayMs: Math.max(ss.initialDelayMs, cs),
        intervalMs: Math.max(ss.intervalMs, Ss)
      } : ss;
    class Hs {
      constructor(ss) {
        this.readTiming = ss, this.fb = !1, this.timing = null, this.nextFireMs = 0
      }
      update(ss, Ms) {
        return ss ? this.fb ? !!(this.timing && Ms >= this.nextFireMs) && (this.nextFireMs = Ms + this.timing.intervalMs, !0) : (this.fb = !0, this.timing = this.readTiming(), this.nextFireMs = Ms + (null !== (qs = null === (Ps = this.timing) || void 0 === Ps ? void 0 : Ps.initialDelayMs) && void 0 !== qs ? qs : 0), !0) : (this.fb = !1, !1);
        var qs, Ps
      }
      reset() {
        this.fb = !1
      }
    }
    const Ks = {
        initialDelayMs: 350,
        intervalMs: 80
      },
      ns = {
        initialDelayMs: 400,
        intervalMs: 90
      };
    class Is {
      constructor(ss) {
        this.timer = ss, this.direction = null
      }
      update(ss, Ms) {
        return ss !== this.direction && (this.timer.reset(), this.direction = ss), this.timer.update(null !== ss, Ms) ? ss : null
      }
      reset() {
        this.timer.reset(), this.direction = null
      }
    }
  },
  10642: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => as,
      c: () => Ys
    });
    let Ps = -1 / 0;
    const as = () => {
        Ps = performance.now()
      },
      Ys = ss => performance.now() - Ps < ss
  },
  10594: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => bs,
      f: () => Ys
    });
    var Ps = qs(10079),
      as = qs(10050);
    const Ys = ss => (0, as.ib)(ss, (0, Ps.k)().buttonRepeat),
      bs = ss => new as.h((() => Ys(ss)))
  },
  10096: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => vs,
      d: () => Ys,
      f: () => gs
    });
    var Ps = qs(28),
      as = qs(10079);
    const Ys = (ss, Ms) => "OpenShop" === ss ? "shop" === Ms : "OpenLobbyLeaderboard" !== ss || "leaderboard" === Ms;
    let bs = !1;
    const gs = ss => {
        ss !== bs && (bs = ss, Ps.l.ez(as.d, (0, as.k)()))
      },
      vs = () => ((ss, Ms) => "shop" === ss && Ms ? "shop" : "leaderboard")((0, as.k)().leaderboardButton, bs)
  },
  10087: (ss, Ms, qs) => {
    qs.d(Ms, {
      D: () => Us,
      E: () => ds,
      F: () => os,
      H: () => Xs,
      K: () => Zs,
      N: () => Fs,
      R: () => Ds,
      U: () => Ss,
      Y: () => Gs,
      ab: () => Os,
      b: () => xs,
      eb: () => is,
      f: () => Ts,
      hb: () => Bs,
      j: () => ps,
      l: () => bs,
      lb: () => ts,
      m: () => cs,
      mb: () => ns,
      n: () => Ws,
      ob: () => Ys,
      q: () => Is,
      rb: () => Qs,
      s: () => ks,
      vb: () => Ls,
      w: () => zs,
      y: () => vs,
      yb: () => Es,
      z: () => gs
    });
    var Ps = qs(10070),
      as = qs(10050);
    const Ys = {
        min: 25,
        max: 500,
        step: 5
      },
      bs = {
        min: 25,
        max: 100,
        step: 5
      },
      gs = {
        min: 0,
        max: .4,
        step: .01
      },
      vs = {
        min: 25,
        max: 300,
        step: 5
      },
      Fs = {
        min: .5,
        max: 6,
        step: .1
      },
      zs = (ss, Ms) => {
        if (!Number.isFinite(ss)) return Ms.min;
        const qs = Ms.min + Math.round((ss - Ms.min) / Ms.step) * Ms.step,
          Ps = Math.min(Ms.max, Math.max(Ms.min, qs));
        return Math.round(1e3 * Ps) / 1e3
      },
      Xs = ss => `${Math.round(ss)}%`,
      ds = ss => Xs(100 * ss),
      os = ss => `${ss.toFixed(1)}\xd7`,
      Bs = [{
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
      Os = [{
        value: "exponential",
        labelKey: "controller:settingsCurveExponential"
      }, {
        value: "linear",
        labelKey: "controller:settingsCurveLinear"
      }, {
        value: "boost",
        labelKey: "controller:settingsCurveBoost"
      }],
      is = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "focus",
        labelKey: "controller:settingsMenuNavFocus"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      Ds = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "slot",
        labelKey: "controller:settingsInventoryNavSlot"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      ts = [{
        value: "wheel",
        labelKey: "controller:settingsQuickChatWheel"
      }, {
        value: "off",
        labelKey: "controller:settingsQuickChatOff"
      }],
      Gs = [{
        value: "shop",
        labelKey: "controller:settingsLeaderboardButtonShop"
      }, {
        value: "leaderboard",
        labelKey: "controller:settingsLeaderboardButtonLeaderboard"
      }],
      Zs = [{
        value: "always",
        labelKey: "controller:settingsGyroAlways"
      }, {
        value: "aiming",
        labelKey: "controller:settingsGyroWhileAiming"
      }, {
        value: "button",
        labelKey: "controller:settingsGyroWhileButton"
      }],
      Us = [{
        value: "tapHold",
        labelKey: "controller:settingsEmoteButtonTapHold"
      }, {
        value: "wheel",
        labelKey: "controller:settingsEmoteButtonWheel"
      }],
      Qs = [{
        value: "toggle",
        labelKey: "controller:settingsSneakToggle"
      }, {
        value: "hold",
        labelKey: "controller:settingsSneakHold"
      }],
      Ws = [{
        value: "default",
        labelKey: "controller:settingsButtonRepeatDefault"
      }, {
        value: "slow",
        labelKey: "controller:settingsButtonRepeatSlow"
      }, {
        value: "off",
        labelKey: "controller:settingsButtonRepeatOff"
      }],
      Es = [{
        value: "short",
        labelKey: "controller:settingsTapHoldShort"
      }, {
        value: "medium",
        labelKey: "controller:settingsTapHoldMedium"
      }, {
        value: "long",
        labelKey: "controller:settingsTapHoldLong"
      }],
      cs = [{
        value: "hold",
        labelKey: "controller:settingsAttackHold"
      }, {
        value: "toggle",
        labelKey: "controller:settingsAttackToggle"
      }],
      Ss = {
        southpaw: "controller:settingsLayoutSouthpaw",
        triggersSwapped: "controller:settingsLayoutTriggersSwapped"
      },
      ps = {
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
      Ks = [{
        kind: "fixed",
        stick: "move",
        labelKey: "controller:settingsActionMove"
      }, {
        kind: "fixed",
        stick: "look",
        labelKey: "controller:settingsActionLook"
      }],
      ns = Ps.g.map((ss => {
        let {
          group: Ms,
          actions: qs
        } = ss;
        const Ps = qs.map((ss => ({
          kind: "action",
          action: ss
        })));
        return {
          titleKey: Hs[Ms],
          rows: "gameplay" === Ms ? [...Ks, ...Ps] : Ps
        }
      })),
      Is = as.db.filter((ss => "Home" !== ss)),
      ks = 1e4;
    class xs {
      constructor(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
        this.cancelButton = ss, this.openButton = Ms, this.accepts = qs, this.startMs = null, this.ignoredUntilMs = new Map, this.cancelDownAtMs = null
      }
      update(ss, Ms) {
        var qs;
        this.updateIgnored(ss, Ms);
        const Ps = Ms - (null !== (qs = this.startMs) && void 0 !== qs ? qs : Ms) >= 250;
        for (const as of Is)
          if (as !== this.cancelButton && Ps && !this.ignoredUntilMs.has(as) && ss.wasPressed(as) && this.accepts(as)) return {
            kind: "bind",
            button: as
          };
        if (this.ignoredUntilMs.has(this.cancelButton)) return null;
        if (ss.wasPressed(this.cancelButton)) {
          if (!this.accepts(this.cancelButton)) return {
            kind: "cancel"
          };
          this.cancelDownAtMs = Ms
        }
        return null === this.cancelDownAtMs ? null : ss.isHeld(this.cancelButton) && Ms - this.cancelDownAtMs >= 700 ? (this.cancelDownAtMs = null, {
          kind: "bind",
          button: this.cancelButton
        }) : ss.wasReleased(this.cancelButton) ? (this.cancelDownAtMs = null, {
          kind: "cancel"
        }) : null
      }
      getBindHoldProgress(ss) {
        return null === this.cancelDownAtMs ? 0 : Math.min(1, (ss - this.cancelDownAtMs) / 700)
      }
      updateIgnored(ss, Ms) {
        if (null === this.startMs) {
          this.startMs = Ms;
          for (const Ms of Is) ss.isDown(Ms) && this.ignoredUntilMs.set(Ms, 1 / 0);
          this.openButton && !this.ignoredUntilMs.has(this.openButton) && this.ignoredUntilMs.set(this.openButton, Ms + 250)
        }
        for (const [qs, Ps] of this.ignoredUntilMs) {
          const as = ss.isDown(qs);
          Ps === 1 / 0 ? as || qs !== this.openButton ? as || this.ignoredUntilMs.delete(qs) : this.ignoredUntilMs.set(qs, Ms + 250) : Ms >= Ps ? this.ignoredUntilMs.delete(qs) : as && this.ignoredUntilMs.set(qs, 1 / 0)
        }
      }
    }
    const Ls = 6e3;
    class Ts {
      constructor() {
        this.downAtMs = null, this.pressesAtMs = []
      }
      update(ss, Ms) {
        let {
          pressed: qs,
          fb: Ps
        } = ss;
        if (qs) {
          const ss = this.pressesAtMs.at(-1);
          if (this.pressesAtMs = void 0 !== ss && Ms - ss < 1500 ? [...this.pressesAtMs, Ms] : [Ms], this.pressesAtMs.length >= 3) return 1
        }
        return Ps ? (this.downAtMs ??= Ms, Math.min(1, (Ms - this.downAtMs) / 1500)) : (this.downAtMs = null, 0)
      }
    }
  },
  10662: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ys,
      e: () => as
    });
    let Ps = null;
    const as = function(ss) {
        const Ms = {
          cycle: ss,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Ps = Ms, () => {
          Ps === Ms && (Ps = null)
        }
      },
      Ys = () => {
        var ss;
        return null !== (ss = Ps) && void 0 !== ss && ss.canCycle() ? Ps.cycle : null
      }
  },
  6742: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ys,
      e: () => bs
    });
    var Ps = qs(60);
    const as = new WeakMap,
      Ys = ss => {
        var Ms;
        const qs = ss.closest("[data-pad-slider]");
        return qs && null !== (Ms = as.get(qs)) && void 0 !== Ms ? Ms : null
      },
      bs = (ss, Ms) => {
        const qs = (0, Ps.useRef)(Ms);
        qs.current = Ms, (0, Ps.useEffect)((() => {
          if (ss.current) return ((ss, Ms) => (as.set(ss, Ms), () => {
            as.get(ss) === Ms && as.delete(ss)
          }))(ss.current, {
            adjust: ss => {
              qs.current.adjust(ss)
            },
            setFraction: ss => {
              qs.current.setFraction(ss)
            },
            endDrag: () => {
              qs.current.endDrag()
            }
          })
        }), [ss])
      }
  },
  10768: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => as,
      f: () => bs,
      j: () => Ys,
      l: () => Ps,
      o: () => gs,
      s: () => Fs,
      u: () => zs
    });
    const Ps = "controllerActionWheelOpen",
      as = "controllerActionWheelAim",
      Ys = "controllerActionWheelCommit",
      bs = "controllerActionWheelClose",
      gs = "controllerActionWheelPick";
    let vs = !1;
    const Fs = () => vs,
      zs = ss => {
        vs = ss
      }
  },
  10761: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ys,
      g: () => as
    });
    let Ps = 0;
    const as = () => {
        Ps++
      },
      Ys = () => Ps
  },
  10655: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => vs,
      e: () => as,
      i: () => bs,
      k: () => Ys,
      n: () => Ps,
      o: () => Fs
    });
    const Ps = "controllerQuickChatWheelOpen",
      as = "controllerQuickChatWheelAim",
      Ys = "controllerQuickChatWheelCommit",
      bs = "controllerQuickChatWheelClose";
    let gs = !1;
    const vs = () => gs,
      Fs = ss => {
        gs = ss
      }
  },
  10672: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ys,
      e: () => as
    });
    var Ps = qs(28);
    const as = "localBlockBroken";

    function Ys() {
      return {
        onPlayerChangeBlock(ss, Ms, qs, Ys, bs, gs) {
          "Air" === gs && Ps.l.ez(as)
        }
      }
    }
  },
  10664: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => as
    });
    var Ps = qs(1514);

    function as(ss, Ms) {
      var qs, as;
      try {
        const qs = (0, Ps.b)();
        if ("function" === typeof qs) {
          const Ps = new qs(ss, Ms);
          if (Ps.type === ss) return Ps
        }
      } catch {}
      const Ys = document.createEvent("Event");
      return Ys.initEvent(ss, null !== (qs = null === Ms || void 0 === Ms ? void 0 : Ms.bubbles) && void 0 !== qs && qs, null !== (as = null === Ms || void 0 === Ms ? void 0 : Ms.cancelable) && void 0 !== as && as), Ys
    }
  },
  10721: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => bs
    });
    var Ps = qs(10728),
      as = qs(766),
      Ys = qs(830);

    function bs(ss) {
      var Ms, qs;
      if ((0, as.F)(ss)) return !0;
      const bs = null !== (Ms = null === (qs = Ys.siteUsedData[Ys.siteUsed]) || void 0 === qs ? void 0 : qs.adConfig.showRewardedAds) && void 0 !== Ms && Ms;
      for (const as in ss) {
        const Ms = ss[as];
        if (null !== Ms && void 0 !== Ms && Ms.items)
          for (const ss in Ms.items)
            if ((0, Ps.l)(Ms.items[ss], bs)) return !1
      }
      return !0
    }
  },
  10773: () => {},
  10129: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/A.926fb88933484dfbde14.svg"
  },
  10134: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/B.9f5ec099f78f84e44427.svg"
  },
  10143: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  10149: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  10152: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/LB.3a20b15927b55d5d8b60.svg"
  },
  10157: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  10164: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/LT.9fdc5e69011b9d41f50a.svg"
  },
  10170: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  10176: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10182: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Menu.c903a662eb685211e52e.svg"
  },
  10189: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/RB.bba470ddb76ceec5d168.svg"
  },
  10193: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  10196: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/RT.e5a9fbcc3c79550111ca.svg"
  },
  10202: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  10209: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10216: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  10218: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/View.0c9378b5d720a636d50d.svg"
  },
  10225: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/X.c9377519af94e6dce1d7.svg"
  },
  10234: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Y.62d8c17731dd2e172426.svg"
  },
  10239: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/A.958a6de9474f8d0c9caf.svg"
  },
  10248: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/B.d05958bfa88a1162b47a.svg"
  },
  10253: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Down.db68fb3980768eb54671.svg"
  },
  10259: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  10264: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/LB.37a3c5128c958ec2a0c2.svg"
  },
  10273: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/LS.15b0cc5bf3f2fe7bbd8b.svg"
  },
  10275: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/LT.5412ae5222c69f8c833f.svg"
  },
  10277: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Left.4457b2895ce94a5df32e.svg"
  },
  10284: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10292: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Menu.1e8427f8133c9d456c53.svg"
  },
  10300: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/RB.c96c4aa2590209e930c7.svg"
  },
  10304: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/RS.8d70d147cf1ab136e845.svg"
  },
  10308: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/RT.1e4691bb5a7c049693df.svg"
  },
  10317: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Right.a1e101413040c540b879.svg"
  },
  10319: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10328: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Up.7544a65ad4f611a55775.svg"
  },
  10332: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/View.003cae39de89cae0b9d8.svg"
  },
  10339: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/X.d88b6e62dd8fb4bda32a.svg"
  },
  10348: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Y.428d3e70775877892f82.svg"
  },
  10356: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  10363: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  10368: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  10376: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Home.ea8b009cfa9562aa644e.svg"
  },
  10379: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/LB.f283d355d22fc107d6d6.svg"
  },
  10387: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  10389: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/LT.13e66c122e7ee04bb876.svg"
  },
  10397: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  10402: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10410: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Menu.90fc4e918900eb5062a0.svg"
  },
  10417: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/RB.918a7f16dc054d96b6f3.svg"
  },
  10419: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  10426: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/RT.a0523211130959598bed.svg"
  },
  10431: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  10440: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10446: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  10449: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/View.0bc952e292c28c3baac2.svg"
  },
  10457: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  10463: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  },
  10472: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  10477: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  10482: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  10485: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Home.8898f76b20962fe52ab7.svg"
  },
  10491: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/LB.689ba3703ae248f2e4cc.svg"
  },
  10500: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  10507: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/LT.9c2d10d335ab5c590525.svg"
  },
  10513: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  10518: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10526: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Menu.9e485791ea97009871ca.svg"
  },
  10533: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/RB.7ee5ce48dd551f993f80.svg"
  },
  10537: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  10546: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/RT.903ecadc55a9e9e00f07.svg"
  },
  10551: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  10557: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10565: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  10574: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/View.3c5eeb34f0413bde4a65.svg"
  },
  10580: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  10587: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);