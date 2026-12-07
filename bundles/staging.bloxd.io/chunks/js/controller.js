export const id = 37;
export const ids = [37];
export const modules = {
  10445: (bb, Lb, Qb) => {
    var Yb = {
      "./nintendo/A.svg": 10452,
      "./nintendo/B.svg": 10455,
      "./nintendo/Down.svg": 10463,
      "./nintendo/Home.svg": 10467,
      "./nintendo/LB.svg": 10469,
      "./nintendo/LS.svg": 10478,
      "./nintendo/LT.svg": 10485,
      "./nintendo/Left.svg": 10494,
      "./nintendo/LeftStick.svg": 10498,
      "./nintendo/Menu.svg": 10501,
      "./nintendo/RB.svg": 10510,
      "./nintendo/RS.svg": 10518,
      "./nintendo/RT.svg": 10522,
      "./nintendo/Right.svg": 10524,
      "./nintendo/RightStick.svg": 10529,
      "./nintendo/Up.svg": 10533,
      "./nintendo/View.svg": 10536,
      "./nintendo/X.svg": 10541,
      "./nintendo/Y.svg": 10544,
      "./playstation/A.svg": 10548,
      "./playstation/B.svg": 10551,
      "./playstation/Down.svg": 10556,
      "./playstation/Home.svg": 10561,
      "./playstation/LB.svg": 10570,
      "./playstation/LS.svg": 10575,
      "./playstation/LT.svg": 10581,
      "./playstation/Left.svg": 10587,
      "./playstation/LeftStick.svg": 10589,
      "./playstation/Menu.svg": 10593,
      "./playstation/RB.svg": 10598,
      "./playstation/RS.svg": 10604,
      "./playstation/RT.svg": 10612,
      "./playstation/Right.svg": 10616,
      "./playstation/RightStick.svg": 10624,
      "./playstation/Up.svg": 10631,
      "./playstation/View.svg": 10639,
      "./playstation/X.svg": 10647,
      "./playstation/Y.svg": 10654,
      "./steamdeck/A.svg": 10663,
      "./steamdeck/B.svg": 10669,
      "./steamdeck/Down.svg": 10675,
      "./steamdeck/Home.svg": 10680,
      "./steamdeck/LB.svg": 10686,
      "./steamdeck/LS.svg": 10692,
      "./steamdeck/LT.svg": 10699,
      "./steamdeck/Left.svg": 10703,
      "./steamdeck/LeftStick.svg": 10706,
      "./steamdeck/Menu.svg": 10710,
      "./steamdeck/RB.svg": 10713,
      "./steamdeck/RS.svg": 10716,
      "./steamdeck/RT.svg": 10725,
      "./steamdeck/Right.svg": 10732,
      "./steamdeck/RightStick.svg": 10738,
      "./steamdeck/Up.svg": 10743,
      "./steamdeck/View.svg": 10749,
      "./steamdeck/X.svg": 10751,
      "./steamdeck/Y.svg": 10759,
      "./xbox/A.svg": 10765,
      "./xbox/B.svg": 10774,
      "./xbox/Down.svg": 10782,
      "./xbox/Home.svg": 10785,
      "./xbox/LB.svg": 10787,
      "./xbox/LS.svg": 10796,
      "./xbox/LT.svg": 10799,
      "./xbox/Left.svg": 10803,
      "./xbox/LeftStick.svg": 10808,
      "./xbox/Menu.svg": 10813,
      "./xbox/RB.svg": 10816,
      "./xbox/RS.svg": 10821,
      "./xbox/RT.svg": 10826,
      "./xbox/Right.svg": 10832,
      "./xbox/RightStick.svg": 10835,
      "./xbox/Up.svg": 10837,
      "./xbox/View.svg": 10845,
      "./xbox/X.svg": 10850,
      "./xbox/Y.svg": 10852
    };

    function Vb(bb) {
      var Lb = Hb(bb);
      return Qb(Lb)
    }

    function Hb(bb) {
      if (!Qb.o(Yb, bb)) {
        var Lb = new Error("Cannot find module '" + bb + "'");
        throw Lb.code = "MODULE_NOT_FOUND", Lb
      }
      return Yb[bb]
    }
    Vb.keys = function() {
      return Object.keys(Yb)
    }, Vb.resolve = Hb, bb.exports = Vb, Vb.id = 10445
  },
  10982: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Gb,
      g: () => Xb,
      i: () => wb
    });
    Qb(73);
    var Yb = Qb(1385),
      Vb = Qb.n(Yb),
      Hb = Qb(773),
      Sb = Qb(2896),
      rb = Qb(1477),
      fb = Qb(4397),
      mb = Qb(10987),
      Ab = Qb(1569);

    function Fb(bb) {
      return (0, mb.s)(bb, Hb.m, mb.e, mb.h, mb.k)
    }

    function wb(bb) {
      const Lb = [];
      for (let Yb = 0; Yb < Hb.m; Yb++) {
        var Qb;
        Lb.push(null !== (Qb = bb[Yb]) && void 0 !== Qb ? Qb : null)
      }
      return Lb
    }

    function Xb(bb, Lb, Qb) {
      const Yb = null !== Lb ? bb[Lb] : null;
      return null !== Yb ? (0, Sb.e)(Yb).displayName : Qb("emotes:pickEmote")
    }

    function Gb(bb) {
      let {
        slots: Lb,
        highlightedSlotIdx: Qb,
        centreLabel: Yb,
        onSelect: wb
      } = bb;
      const {
        t: Xb
      } = (0, rb.F)();
      return (0, Ab.jsxs)("div", {
        className: "EmoteWheel",
        style: {
          width: 2 * mb.p + "rem",
          height: 2 * mb.p + "rem"
        },
        children: [(0, Ab.jsxs)("svg", {
          className: "EmoteWheelSvg",
          viewBox: `0 0 ${mb.m} ${mb.m}`,
          children: [Lb.map(((bb, Lb) => (0, Ab.jsx)("path", {
            d: Fb(Lb),
            className: Vb()("EmoteWheelWedge", {
              EmoteWheelWedgeHighlighted: Lb === Qb,
              EmoteWheelWedgeDisabled: null === bb
            }),
            onClick: Lb => {
              Lb.stopPropagation(), null !== bb && (null === wb || void 0 === wb || wb(bb))
            },
            "aria-label": null !== bb ? (0, Sb.e)(bb).displayName : Xb("emotes:emptySlot")
          }, Lb))), (0, Ab.jsx)("circle", {
            className: "EmoteWheelOuterRing",
            cx: mb.e,
            cy: mb.e,
            r: mb.k
          }), (0, Ab.jsx)("circle", {
            className: "EmoteWheelInnerRing",
            cx: mb.e,
            cy: mb.e,
            r: mb.h
          }), null !== Qb && (0, Ab.jsx)("path", {
            className: "EmoteWheelWedgeOutline",
            d: Fb(Qb)
          })]
        }), Lb.map(((bb, Lb) => {
          const Yb = (0, mb.w)(Lb, Hb.m),
            Sb = mb.c * Math.cos(Yb),
            rb = mb.c * Math.sin(Yb);
          return (0, Ab.jsx)("div", {
            className: Vb()("EmoteWheelSlotIcon", {
              EmoteWheelSlotIconHighlighted: Lb === Qb,
              EmoteWheelSlotIconDisabled: null === bb
            }),
            style: {
              left: `calc(50% + ${Sb}rem)`,
              top: `calc(50% + ${rb}rem)`,
              backgroundImage: null !== bb ? `url(${(0,fb.f)("emote",bb)})` : void 0
            },
            "aria-hidden": !0
          }, Lb)
        })), (0, Ab.jsx)("div", {
          className: "EmoteWheelHint SmallTextBold",
          children: Yb
        })]
      })
    }
  },
  10976: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Mb,
      g: () => eb,
      k: () => Kb
    });
    var Yb = Qb(73),
      Vb = Qb(6116),
      Hb = Qb(1400),
      Sb = Qb(1804),
      rb = Qb(30),
      fb = Qb(5484),
      mb = Qb(2896),
      Ab = Qb(773),
      Fb = Qb(2415),
      wb = Qb(2476),
      Xb = Qb(1477),
      Gb = Qb(23),
      Tb = Qb(2025),
      kb = Qb(1385),
      ib = Qb.n(kb),
      ab = Qb(10982),
      lb = Qb(10996),
      Nb = Qb(10987),
      sb = Qb(10999),
      xb = Qb(10907),
      zb = Qb(11005),
      Pb = Qb(4055),
      gb = (Qb(11007), Qb(1569));
    let Jb = null;

    function eb() {
      return null !== Jb
    }

    function Kb() {
      return "pad" === Jb
    }

    function pb() {
      return "inGame" === Gb.c.get("gameState") && !(0, Tb.o)()
    }
    const Mb = (0, Yb.memo)((function() {
      const {
        t: bb
      } = (0, Xb.F)(), {
        userContext: Lb
      } = (0, Hb.e)(), [Qb, Gb] = (0, Yb.useState)(null), [kb, eb] = (0, Yb.useState)(null), Kb = (0, Yb.useRef)(null), Mb = (0, Yb.useCallback)((bb => {
        Kb.current = bb, eb(bb)
      }), []), ob = (0, Yb.useRef)(0), jb = (0, Yb.useRef)(null), Ib = (0, Yb.useRef)({
        x: 0,
        y: 0
      }), [Eb, Ob] = (0, Yb.useState)(0), Bb = (0, Yb.useMemo)((() => {
        const bb = (0, Pb.n)(Lb);
        return (0, ab.i)(bb)
      }), [Lb, Eb, Lb.getOwnedCosmeticPacks(), Lb.dailyDrop]);
      (0, wb.c)("cosmeticsUpdated", (bb => {
        bb.some((bb => bb.local && "emote" === bb.qV)) && Ob((bb => bb + 1))
      }));
      const hb = (0, Yb.useRef)(!1),
        tb = (0, Yb.useCallback)((function(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          "pad" === bb && (0, sb.h)(), hb.current = Lb, Ib.current = {
            x: 0,
            y: 0
          }, Mb(null), Gb(bb)
        }), [Mb]),
        Cb = (0, Yb.useCallback)((() => {
          Gb(null), Mb(null), Ib.current = {
            x: 0,
            y: 0
          }
        }), [Mb]),
        qb = (0, Yb.useCallback)((bb => {
          if (Date.now() < ob.current) return;
          const Lb = (0, mb.e)(bb),
            Qb = !!Lb.holdUntilMove,
            Yb = Qb ? 600 : Math.ceil(1e3 * Lb.animation.animation_length / mb.b) + 200;
          ob.current = Date.now() + Yb, jb.current = bb, Fb.gameBridge.send("playEmote", bb), Fb.gameBridge.send("applyTemporaryThirdPerson", Qb ? {} : {
            durationMs: Yb
          })
        }), []);
      (0, Sb.d)("requestToggleEmoteWheel", (() => {
        null === Qb ? pb() && tb("click") : Cb()
      })), (0, Sb.d)("requestEmoteWheelHoldOpen", (() => {
        null === Qb && pb() && tb((0, lb.b)() ? "hold" : "click")
      })), (0, Sb.d)("requestEmoteWheelPadOpen", (bb => {
        null !== Qb || !pb() || (0, xb.d)() || (0, zb.k)() || tb("pad", bb)
      })), (0, Sb.d)("requestEmoteRepeatLast", (() => {
        if (null !== Qb || !pb() || (0, xb.d)() || (0, zb.k)()) return;
        const bb = jb.current;
        null !== bb && Bb.includes(bb) ? qb(bb) : tb("pad", !0)
      }));
      const ub = () => {
        const bb = Kb.current,
          Lb = null !== bb ? Bb[bb] : null;
        null !== Lb && "pad" === Qb && Date.now() < ob.current || (Cb(), null !== Lb && qb(Lb))
      };
      (0, Sb.d)("emoteWheelPadAim", (bb => {
        if ("pad" !== Qb) return;
        const Lb = (0, Nb.E)(bb, Ab.m, Kb.current);
        Mb(null !== Lb && null !== Bb[Lb] ? Lb : null)
      })), (0, Sb.d)("requestEmoteWheelPadCommit", (bb => {
        "pad" !== Qb || bb && hb.current || ub()
      })), (0, Sb.d)("appManagerUpdated|activeInputDevice", (bb => {
        null !== Qb && "pad" === Qb !== ("gamepad" === bb) && Cb()
      })), (0, Yb.useLayoutEffect)((() => (Jb = Qb, (0, fb.w)("emoteWheel", "pad" === Qb), rb.i.YF(fb.p), () => {
        Jb = null, (0, fb.w)("emoteWheel", !1), rb.i.YF(fb.p)
      })), [Qb]), (0, Sb.d)("requestEmoteWheelHoldRelease", (() => {
        "hold" === Qb && ub()
      })), (0, Sb.d)("requestEmoteWheelClose", (() => {
        null !== Qb && Cb()
      })), (0, Sb.d)("appManagerUpdated|gameState", (bb => {
        "inGame" !== bb && Cb()
      }));
      const cb = () => {
        (0, Tb.o)() && Cb()
      };
      if ((0, Sb.d)("appManagerUpdated|openEverythingMenuName", cb), (0, Sb.d)("appManagerUpdated|openInGameMenuName", cb), (0, Sb.d)("pointerLockUpdate", (bb => {
          bb || "hold" !== Qb || Cb()
        })), (0, Yb.useEffect)((() => {
          if (null === Qb) return;
          const bb = bb => {
            "Escape" === bb.key && (bb.stopImmediatePropagation(), bb.preventDefault(), Cb())
          };
          return document.addEventListener("keydown", bb, !0), () => {
            document.removeEventListener("keydown", bb, !0)
          }
        }), [Qb, Cb]), (0, Vb.c)(!0, "click" === Qb, "EmoteWheelOverlay"), (0, Yb.useEffect)((() => {
          if ("hold" === Qb) return Fb.gameBridge.send("holdEmoteWheel", !0), () => {
            Fb.gameBridge.send("holdEmoteWheel", !1)
          }
        }), [Qb]), (0, Yb.useEffect)((() => {
          if ("hold" !== Qb) return;
          const bb = parseFloat(window.getComputedStyle(document.documentElement).fontSize),
            Lb = Nb.p * bb,
            Yb = Nb.n * bb,
            Vb = bb => {
              let Qb = Ib.current.x + bb.movementX,
                Vb = Ib.current.y + bb.movementY;
              const Hb = Math.hypot(Qb, Vb);
              if (Hb > Lb) {
                const bb = Lb / Hb;
                Qb *= bb, Vb *= bb
              }
              Ib.current = {
                x: Qb,
                y: Vb
              }, Mb(function(bb, Lb, Qb, Yb) {
                if (Math.hypot(bb, Lb) < Qb) return null;
                const Vb = (0, Nb.v)(bb, Lb, Ab.m);
                return null === Yb[Vb] ? null : Vb
              }(Qb, Vb, Yb, Bb))
            };
          return document.addEventListener("mousemove", Vb), () => {
            document.removeEventListener("mousemove", Vb)
          }
        }), [Qb, Bb, Mb]), null === Qb) return null;
      const yb = "hold" === Qb || "pad" === Qb,
        Wb = (0, ab.g)(Bb, kb, bb);
      return (0, gb.jsx)("div", {
        className: ib()("EmoteWheelOverlay", {
          EmoteWheelOverlayPad: "pad" === Qb
        }),
        onMouseDown: bb => {
          bb.target === bb.currentTarget && Cb()
        },
        children: (0, gb.jsx)(ab.d, {
          slots: Bb,
          highlightedSlotIdx: yb ? kb : null,
          centreLabel: Wb,
          onSelect: bb => {
            Cb(), qb(bb)
          }
        })
      })
    }))
  },
  7026: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Gb,
      g: () => Nb,
      j: () => Tb,
      k: () => lb
    });
    var Yb = Qb(73),
      Vb = Qb(7034),
      Hb = Qb(5878),
      Sb = Qb(1710),
      rb = Qb(4449),
      fb = Qb(1385),
      mb = Qb.n(fb),
      Ab = Qb(1694),
      Fb = Qb(2169),
      wb = Qb(7060),
      Xb = Qb(1569);

    function Gb(bb) {
      let {
        label: Lb,
        onClick: Qb,
        checked: Yb,
        circleInfoText: Vb,
        className: rb,
        disabled: fb,
        note: Ab
      } = bb;
      return (0, Xb.jsxs)("div", {
        "aria-disabled": fb || void 0,
        "data-pad-focusable": !0,
        className: mb()("SettingBox CheckboxContainer", {
          [rb]: rb,
          SettingBoxDisabled: fb
        }),
        onClick: () => {
          fb || Qb(!Yb)
        },
        children: [(0, Xb.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, Xb.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, Xb.jsx)(Hb.c, {
              className: "SettingsCheckbox",
              checked: Yb,
              disabled: fb,
              onChange: () => {}
            })
          }), (0, Xb.jsxs)("div", {
            className: "CheckboxText",
            children: [Lb, Vb && (0, Xb.jsx)("span", {
              onClick: bb => bb.stopPropagation(),
              children: (0, Xb.jsx)(Sb.c, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: Vb
              })
            })]
          })]
        }), Ab && (0, Xb.jsx)("div", {
          className: "SettingNote",
          children: Ab
        })]
      })
    }

    function Tb(bb) {
      let {
        name: Lb,
        onChange: Qb,
        min: Vb,
        max: Hb,
        step: rb,
        initValue: fb,
        circleInfoText: Ab,
        format: Fb,
        formatLabel: wb = Fb,
        className: Gb,
        padStep: Tb,
        disabled: kb = !1,
        selectableMax: ib,
        cappedNote: lb,
        cappedNoteOnPush: Nb = !1,
        note: sb,
        onChangeComplete: xb,
        labelAction: zb
      } = bb;
      const [Pb, gb] = (0, Yb.useState)(fb), Jb = (0, Yb.useRef)(fb), [eb, Kb] = (0, Yb.useState)(!1);
      (0, Yb.useEffect)((() => {
        fb !== Jb.current && Kb(!1), Jb.current = fb, gb(fb)
      }), [fb]), (0, Yb.useEffect)((() => {
        Kb(!1)
      }), [ib]);
      const pb = void 0 !== ib && ib < Hb,
        Mb = pb ? {
          "--slider-selectable": (ib - Vb) / (Hb - Vb)
        } : void 0,
        ob = pb && lb && (!Nb || eb) ? lb : sb,
        jb = (0, Xb.jsxs)("div", {
          className: "SliderText",
          children: [`${Lb}: ${wb?wb(Pb):Pb}`, Ab && (0, Xb.jsx)(Sb.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Ab
          })]
        });
      return (0, Xb.jsxs)("div", {
        className: mb()("SettingBox SettingsSliderDiv", {
          [Gb]: Gb,
          SettingBoxDisabled: kb,
          SliderCapped: pb
        }),
        style: Mb,
        children: [void 0 === zb && jb, void 0 !== zb && (0, Xb.jsxs)("div", {
          className: "SliderHeader",
          children: [jb, zb]
        }), (0, Xb.jsx)("div", {
          className: "SliderDiv",
          children: (0, Xb.jsx)(ab, {
            value: Pb,
            min: Vb,
            max: Hb,
            step: rb,
            onChange: bb => {
              if (pb && bb > ib && Kb(!0), pb && bb >= ib && Pb === ib) return;
              const Lb = pb ? Math.min(bb, ib) : bb;
              pb && Lb < ib && Kb(!1), Jb.current = Lb, gb(Lb), Qb(Lb)
            },
            onChangeComplete: xb && (() => {
              xb(Jb.current)
            }),
            format: Fb,
            padStep: Tb,
            disabled: kb
          })
        }), ob && (0, Xb.jsx)("div", {
          className: "SettingNote",
          children: ob
        })]
      })
    }
    const kb = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function ib(bb) {
      var Lb;
      return (null !== (Lb = String(bb).split(".")[1]) && void 0 !== Lb ? Lb : "").length
    }

    function ab(bb) {
      let {
        value: Lb,
        min: Qb,
        max: Hb,
        step: Sb,
        onChange: rb,
        orientation: fb,
        reverse: mb,
        setIsChanging: Ab,
        tooltip: Fb,
        labels: Gb,
        handleLabel: Tb,
        format: ab,
        onChangeStart: lb,
        onChangeComplete: Nb,
        padStep: sb,
        disabled: xb = !1
      } = bb;
      const zb = (0, Yb.useRef)(null),
        Pb = (0, Yb.useRef)(null);
      (0, Yb.useLayoutEffect)((() => {
        var bb, Lb, Qb;
        const Yb = null !== (bb = null === (Lb = zb.current) || void 0 === Lb ? void 0 : Lb.querySelector(".rangeslider")) && void 0 !== bb ? bb : null;
        null === Yb || void 0 === Yb || Yb.setAttribute("data-pad-slider", ""), null === Yb || void 0 === Yb || Yb.setAttribute("data-pad-focusable", ""), null === Yb || void 0 === Yb || null === (Qb = Yb.querySelector(".rangeslider__handle")) || void 0 === Qb || Qb.setAttribute("data-pad-slider-handle", ""), Pb.current = Yb
      }), []), (0, Yb.useLayoutEffect)((() => {
        var bb, Lb;
        xb ? null === (bb = Pb.current) || void 0 === bb || bb.setAttribute("aria-disabled", "true") : null === (Lb = Pb.current) || void 0 === Lb || Lb.removeAttribute("aria-disabled")
      }), [xb]);
      const gb = Math.max(ib(Sb), ib(Qb)),
        Jb = bb => {
          if (bb >= Hb) return Hb;
          if (bb <= Qb) return Qb;
          const Lb = Number((Math.round((bb - Qb) / Sb) * Sb + Qb).toFixed(gb));
          return Math.min(Hb, Math.max(Qb, Lb))
        },
        eb = (0, Yb.useRef)(Nb);
      eb.current = Nb, (0, Yb.useEffect)((() => {
        const bb = zb.current;
        if (!bb) return;
        const Lb = bb => {
          var Lb;
          kb.has(bb.key) && (null === (Lb = eb.current) || void 0 === Lb || Lb.call(eb))
        };
        return bb.addEventListener("keyup", Lb), () => {
          bb.removeEventListener("keyup", Lb)
        }
      }), []);
      const Kb = (0, Yb.useRef)(null),
        pb = (0, Yb.useRef)((() => {}));
      pb.current = () => {
        null === Ab || void 0 === Ab || Ab(!1), null === Nb || void 0 === Nb || Nb()
      }, (0, Yb.useLayoutEffect)((() => {
        const bb = Kb.current,
          Lb = zb.current;
        let Qb = !1;
        const Yb = () => {
            bb.state.active && bb.handleEnd()
          },
          Vb = bb => {
            Qb = Array.from(bb.touches).some((bb => bb.target instanceof Node && Lb.contains(bb.target))), "touchcancel" !== bb.type || Qb || Yb()
          },
          Hb = () => {
            Qb || document.hasFocus() || Yb()
          },
          Sb = bb => {
            Qb || bb.buttons !== 1 << [0, 2, 1][bb.button] || Yb()
          };
        return Lb.addEventListener("touchstart", Vb, !0), Lb.addEventListener("touchend", Vb, !0), Lb.addEventListener("touchcancel", Vb, !0), window.addEventListener("blur", Hb), document.addEventListener("mousedown", Sb, !0), () => {
          Lb.removeEventListener("touchstart", Vb, !0), Lb.removeEventListener("touchend", Vb, !0), Lb.removeEventListener("touchcancel", Vb, !0), window.removeEventListener("blur", Hb), document.removeEventListener("mousedown", Sb, !0), document.removeEventListener("mousemove", bb.handleDrag), document.removeEventListener("mouseup", bb.handleEnd), bb.state.active && pb.current()
        }
      }), []);
      const Mb = (0, Yb.useRef)(!1);
      return (0, wb.g)(Pb, {
        adjust: bb => {
          if (xb) return;
          const Yb = null !== sb && void 0 !== sb ? sb : Math.max(Sb, Math.round((Hb - Qb) / 20 / Sb) * Sb),
            Vb = Jb(Lb + bb * Yb * (mb ? -1 : 1));
          Vb !== Lb && (null === lb || void 0 === lb || lb(), rb(Vb), null === Nb || void 0 === Nb || Nb())
        },
        setFraction: bb => {
          if (xb) return;
          const Yb = Jb(Qb + (mb ? 1 - bb : bb) * (Hb - Qb));
          Yb !== Lb && (Mb.current || (Mb.current = !0, null === lb || void 0 === lb || lb()), rb(Yb))
        },
        endDrag: () => {
          Mb.current && (Mb.current = !1, null === Nb || void 0 === Nb || Nb())
        }
      }), (0, Xb.jsx)("div", {
        ref: zb,
        style: {
          display: "contents"
        },
        children: (0, Xb.jsx)(Vb.b, {
          ref: Kb,
          value: Lb,
          min: Qb,
          max: Hb,
          step: Sb,
          onChange: (bb, Lb) => {
            if ("keydown" !== Lb.type) {
              if ("mousemove" === Lb.type && 0 === Lb.buttons) return void Kb.current.handleEnd();
              if (Kb.current.state.limit <= 0) return
            }
            rb(Jb(bb))
          },
          orientation: fb,
          reverse: mb,
          tooltip: Fb,
          labels: Gb,
          handleLabel: Tb,
          format: ab,
          onChangeStart: () => {
            null === lb || void 0 === lb || lb(), null === Ab || void 0 === Ab || Ab(!0)
          },
          onChangeComplete: () => {
            pb.current()
          }
        })
      })
    }
    async function lb() {
      const bb = Ab.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await bb.getResult() && (0, Fb.reloadBloxd)()
    }

    function Nb(bb) {
      let {
        label: Lb,
        options: Qb,
        value: Yb,
        onChange: Vb,
        circleInfoText: Hb
      } = bb;
      return (0, Xb.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, Xb.jsxs)("div", {
          className: "SliderText",
          children: [Lb, Hb && (0, Xb.jsx)(Sb.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Hb
          })]
        }), (0, Xb.jsx)(rb.d, {
          ariaLabel: Lb,
          options: Qb,
          value: Yb,
          onChange: Vb
        })]
      })
    }
  },
  10932: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Sb,
      f: () => Hb
    });
    var Yb = Qb(2395);
    const Vb = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      Hb = bb => "string" === typeof bb.icon && "" !== bb.icon && "string" === typeof bb.keycode && Vb.test(bb.keycode),
      Sb = bb => "Space" === bb ? "_" : Yb.i[bb]
  },
  10996: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Vb
    });
    var Yb = Qb(23);

    function Vb() {
      return !Yb.c.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  10987: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      A: () => wb,
      E: () => Xb,
      c: () => Hb,
      e: () => rb,
      h: () => mb,
      k: () => fb,
      m: () => Sb,
      n: () => Vb,
      p: () => Yb,
      s: () => Gb,
      v: () => Fb,
      w: () => Ab
    });
    const Yb = 14,
      Vb = 6,
      Hb = (Yb + Vb) / 2,
      Sb = 200,
      rb = Sb / 2,
      fb = Sb / 2 - 1,
      mb = Vb / Yb * (Sb / 2),
      Ab = (bb, Lb) => -Math.PI / 2 + 2 * bb * Math.PI / Lb,
      Fb = (bb, Lb, Qb) => {
        const Yb = 2 * Math.PI / Qb;
        return (Math.round((Math.atan2(Lb, bb) + Math.PI / 2) / Yb) % Qb + Qb) % Qb
      },
      wb = .5,
      Xb = (bb, Lb, Qb) => Math.hypot(bb.x, bb.y) < wb ? Qb : Fb(bb.x, bb.y, Lb),
      Gb = (bb, Lb, Qb, Yb, Vb) => {
        const Hb = Math.PI / Lb,
          Sb = Ab(bb, Lb),
          rb = Sb - Hb,
          fb = Sb + Hb,
          mb = (bb, Lb) => `${Qb+bb*Math.cos(Lb)} ${Qb+bb*Math.sin(Lb)}`;
        return [`M ${mb(Yb,rb)}`, `L ${mb(Vb,rb)}`, `A ${Vb} ${Vb} 0 0 1 ${mb(Vb,fb)}`, `L ${mb(Yb,fb)}`, `A ${Yb} ${Yb} 0 0 0 ${mb(Yb,rb)}`, "Z"].join(" ")
      }
  },
  11016: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Sb
    });
    var Yb = Qb(73),
      Vb = Qb(10951),
      Hb = Qb(3813);

    function Sb() {
      const bb = (0, Hb.j)("shopInfo"),
        [, Lb] = (0, Yb.useState)((() => (0, Vb.c)(bb)));
      return (0, Hb.i)("shopInfo", (bb => {
        Lb((0, Vb.c)(bb))
      })), !(0, Vb.c)(bb)
    }
  },
  10920: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => rb,
      e: () => Hb,
      h: () => Sb,
      l: () => fb
    });
    var Yb = Qb(2454);

    function Vb() {
      var bb, Lb;
      return null !== (bb = null === (Lb = Yb.b.get("_spectatorHud")) || void 0 === Lb ? void 0 : Lb.watchingId) && void 0 !== bb ? bb : null
    }

    function Hb() {
      return null !== Vb()
    }

    function Sb(bb) {
      return function() {
        Hb() || bb(...arguments)
      }
    }

    function rb(bb, Lb) {
      if (null === bb || void 0 === bb) return !1;
      const Qb = Vb();
      return null === Qb ? Lb(bb) : `${bb}` === `${Qb}`
    }

    function fb(bb) {
      let Lb = Vb();
      return Yb.b.subscribe("_spectatorHud", (() => {
        const Qb = Vb();
        Qb !== Lb && (Lb = Qb, bb(Qb))
      }))
    }
  },
  10398: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      A: () => Xb,
      E: () => Gb,
      d: () => Sb,
      f: () => Vb,
      j: () => Hb,
      m: () => wb,
      n: () => Fb,
      r: () => mb,
      s: () => rb,
      w: () => Yb
    });
    const Yb = ["menuConfirm", "menuBack", "menuTabPrevious", "menuTabNext", "menuPageUp", "menuPageDown", "menuSecondary", "menuToggleCursor"],
      Vb = [{
        group: "gameplay",
        actions: ["jump", "sneak", "sneakToggle", "zoom", "sprint", "attack", "use", "hotbarPrevious", "hotbarNext", "inventory", "actionButton", "perspective", "pickBlock", "drop", "emoteWheel", "chat", "pause", "leaderboard"]
      }, {
        group: "menu",
        actions: Yb
      }, {
        group: "inventory",
        actions: ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryClose", "inventoryPanelPrevious", "inventoryPanelNext", "inventoryDrop", "inventoryHotbarSwap"]
      }, {
        group: "keyboard",
        actions: ["keyboardType", "keyboardBackspace", "keyboardSpace", "keyboardCaretLeft", "keyboardCaretRight", "keyboardShift", "keyboardSymbols", "keyboardSubmit", "keyboardClose", "keyboardChannel"]
      }],
      Hb = {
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
      Sb = [
        ["pickBlock", "perspective"],
        ["zoom", "sneakToggle"]
      ],
      rb = bb => {
        var Lb;
        return null !== (Lb = Sb.find((Lb => Lb.includes(bb)))) && void 0 !== Lb ? Lb : [bb]
      },
      fb = Object.fromEntries(Vb.flatMap((bb => {
        let {
          group: Lb,
          actions: Qb
        } = bb;
        return Qb.map((bb => [bb, Lb]))
      }))),
      mb = bb => fb[bb],
      Ab = {
        pause: ["menu"],
        leaderboard: ["menu"],
        inventory: ["menu"],
        menuPageUp: ["inventory"],
        menuPageDown: ["inventory"]
      },
      Fb = bb => {
        var Lb;
        return [mb(bb), ...null !== (Lb = Ab[bb]) && void 0 !== Lb ? Lb : []]
      },
      wb = new Set(["menu", "inventory", "keyboard"]),
      Xb = {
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
      Gb = new Set(["forward", "backward", "left", "right"])
  },
  10394: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      A: () => Pb,
      D: () => lb,
      G: () => Jb,
      J: () => Ab,
      K: () => gb,
      O: () => pb,
      b: () => ab,
      f: () => sb,
      h: () => wb,
      k: () => Xb,
      m: () => ob,
      q: () => Kb,
      u: () => eb,
      y: () => Nb,
      z: () => Mb
    });
    var Yb = Qb(10398),
      Vb = Qb(10404),
      Hb = Qb(10385),
      Sb = Qb(10420);
    const rb = bb => {
        var Lb, Qb;
        return null !== (Lb = null === (Qb = Yb.d.find((Lb => {
          let [Qb] = Lb;
          return Qb === bb
        }))) || void 0 === Qb ? void 0 : Qb[1]) && void 0 !== Lb ? Lb : bb
      },
      fb = (bb, Lb) => {
        var Qb;
        const Vb = rb(Lb);
        return null !== (Qb = bb[Vb]) && void 0 !== Qb ? Qb : Yb.j[Vb]
      },
      mb = new Map([
        ["menuConfirm", "menuBack"],
        ["inventoryPrimary", "inventoryClose"],
        ["keyboardType", "keyboardClose"]
      ].flatMap((bb => {
        let [Lb, Qb] = bb;
        return [
          [Lb, Qb],
          [Qb, Lb]
        ]
      }))),
      Ab = (bb, Lb) => null !== bb && void 0 !== bb ? bb : "nintendo" === Lb,
      Fb = bb => Ab((0, Vb.f)().swapConfirmBack, (0, Vb.i)()) && mb.get(bb) || bb,
      wb = bb => fb((0, Vb.f)().bindings, Fb(bb)),
      Xb = bb => Yb.j[rb(Fb(bb))],
      Gb = Object.keys(Yb.j),
      Tb = bb => "gameplay" === (0, Yb.r)(bb) ? ["gameplay"] : (0, Yb.n)(bb),
      kb = (bb, Lb) => {
        const Qb = Tb(Lb);
        return Tb(bb).some((bb => Qb.includes(bb)))
      },
      ib = (bb, Lb, Qb) => {
        const Vb = fb(bb, Lb),
          Sb = new Set((0, Yb.s)(Lb)),
          mb = [...Sb];
        for (let Yb = mb.pop(); Yb; Yb = mb.pop())
          for (const Lb of Gb) {
            const Hb = fb(bb, Lb);
            Sb.has(Lb) || Hb !== Qb && Hb !== Vb || !kb(Yb, Lb) || (Sb.add(Lb), mb.push(Lb))
          }
        const Ab = {
          ...bb
        };
        for (const Fb of Sb) {
          const Lb = fb(bb, Fb) === Vb ? Qb : Vb,
            Sb = (0, Yb.n)(Fb).some((bb => Yb.m.has(bb)));
          if ((0, Hb.D)(Lb) && Sb) return null;
          Ab[rb(Fb)] = Lb
        }
        for (const Hb of Object.keys(Ab)) Ab[Hb] === Yb.j[Hb] && delete Ab[Hb];
        return Ab
      },
      ab = (bb, Lb) => null !== ib((0, Vb.f)().bindings, Fb(bb), Lb),
      lb = (bb, Lb) => {
        if (wb(bb) === Lb) return !0;
        const Qb = ib((0, Vb.f)().bindings, Fb(bb), Lb);
        return !!Qb && ((0, Vb.k)({
          bindings: Qb
        }), !0)
      },
      Nb = (bb, Lb) => {
        const Qb = (0, Yb.s)(Lb);
        return Gb.filter((Lb => rb(Lb) === Lb && !Qb.includes(Lb) && fb(bb, Fb(Lb)) !== wb(Lb)))
      },
      sb = ["southpaw", "triggersSwapped"],
      xb = {
        southpaw: {
          sprint: "RS",
          sneakToggle: "LS"
        },
        triggersSwapped: {
          attack: "LT",
          use: "RT"
        }
      },
      zb = bb => Object.keys(xb[bb]),
      Pb = (bb, Lb) => "southpaw" === bb ? Lb.swapSticks : zb(bb).every((Qb => fb(Lb.bindings, Qb) === xb[bb][Qb])),
      gb = (bb, Lb) => {
        const Qb = (0, Vb.f)();
        let Hb = Qb.bindings;
        for (const Vb of zb(bb)) {
          const Qb = Lb ? xb[bb][Vb] : Yb.j[Vb];
          if (Hb = ib(Hb, Vb, Qb), !Hb) return !1
        }
        return (0, Vb.k)({
          swapSticks: "southpaw" === bb ? Lb : Qb.swapSticks,
          bindings: Hb
        }), !0
      },
      Jb = () => {
        (0, Vb.k)({
          swapSticks: !1,
          bindings: {}
        })
      },
      eb = () => (0, Vb.f)().swapSticks ? "RightStick" : "LeftStick",
      Kb = () => (0, Vb.f)().swapSticks ? "LeftStick" : "RightStick",
      pb = bb => (0, Vb.f)().swapSticks && (0, Hb.D)(bb),
      Mb = bb => pb(bb) ? eb() : Kb(),
      ob = bb => {
        if (Yb.E.has(bb)) return eb();
        const Lb = Yb.A[bb];
        return Lb && ("leaderboard" !== Lb || (0, Sb.c)(bb, (0, Sb.b)())) ? wb(Lb) : null
      }
  },
  10379: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      ControllerCategory: () => Nr,
      ControllerGlyph: () => zV,
      ControllerRoot: () => lS,
      PadLobbyShortcuts: () => BS,
      PadSneakChip: () => JS,
      PadTooltip: () => KS,
      attachPressToContinue: () => WS,
      getBoundButton: () => Ab.h,
      getControllerSettings: () => wb.f,
      getGlyphForNoaAction: () => Ab.m,
      getInventoryCursorState: () => xr,
      getMenuShortcutButton: () => yQ,
      getPadGlyphIconName: () => zS,
      getPadGlyphIconUrl: () => PS,
      getPadRepeatTiming: () => Tb.h,
      handOverPadFocus: () => Pr,
      hasActivePad: () => sr,
      isPadSteppingSlots: () => zr
    });
    const Yb = JSON.parse('{"controller":{"inventoryTake":"Take","inventoryTakeHalf":"Take half","inventoryPlace":"Place","inventoryPlaceOne":"Place one","inventoryQuickMove":"Quick move","inventoryToHotbar":"To hotbar","inventoryPutBack":"Put back","inventoryHotbarSwap":"Swap with hotbar","inventorySwapHere":"Swap here","inventoryCancel":"Cancel","inventoryClose":"Close","inventoryDrop":"Drop (hold: stack)","inventorySelect":"Select","inventoryCraft":"Craft (hold to repeat)","inventoryCraftAll":"Craft all","inventoryChooseRecipe":"Choose","inventoryBackToRecipes":"Back to recipes","inventoryType":"Type","inventoryPanels":"Switch panel","inventoryCategory":"Category","inventoryPage":"Page","disconnected":"Controller disconnected","gameplayReload":"Reload","gameplayActionWheelHint":"(hold for more)","gameplaySneaking":"Sneaking","gameplayLoadFailedTitle":"Controller unavailable","gameplayLoadFailedSubtitle":"Reload the page to play with your controller.","gameplayDropStack":"Keep holding to drop the stack","gameplayAttackLatched":"Attacking","gameplayPickBlock":"Pick block","padButtonView":"View","padButtonMenu":"Menu","padButtonHome":"Home","padButtonCreate":"Create","padButtonOptions":"Options","padButtonDpadUp":"D-pad \u2191","padButtonDpadDown":"D-pad \u2193","padButtonDpadLeft":"D-pad \u2190","padButtonDpadRight":"D-pad \u2192","padButtonLeftStick":"L Stick","padButtonRightStick":"R Stick","settingsLook":"Look","settingsLookSensitivityX":"Look sensitivity (horizontal)","settingsLookSensitivityY":"Look sensitivity (vertical)","settingsAimLookSensitivity":"Look sensitivity while aiming (use held)","settingsInvertLookX":"Invert horizontal look","settingsInvertLookY":"Invert vertical look","settingsLookCurve":"Look curve","settingsLookCurveHint":"Steep gives finer aim near the centre, Linear turns at an even rate, and Boost turns faster when you hold the stick all the way.","settingsCurveExponential":"Steep","settingsCurveLinear":"Linear","settingsCurveBoost":"Boost","settingsLookDeadzone":"Look deadzone","settingsGyro":"Gyro aiming","settingsGyroToggle":"Aim by moving the controller","settingsGyroToggleInfo":"Turn and tilt the controller to aim, on top of the right stick.","settingsGyroTogglePhone":"Aim by moving your phone or tablet","settingsGyroToggleInfoPhone":"Turn and tilt your phone or tablet to aim, on top of the right stick.","settingsGyroUnsupported":"Gyro aiming needs Chrome or Edge.","settingsGyroBlocked":"Gyro aiming isn\'t available on this site.","settingsGyroPhoneNeedsController":"Connect a controller to aim by moving your phone or tablet.","settingsGyroSteamHint":"If Steam already turns your gyro into mouse movement, leave this off.","settingsGyroConnect":"Connect motion controller","settingsGyroConnectHint":"Works with DualSense, DualShock 4 and Switch controllers.","settingsGyroConnectNeedsClick":"Click Connect with your mouse: the browser asks before sharing a controller.","settingsGyroOpenFailed":"Another app is using the controller. Close apps such as Steam or DS4Windows, then try again.","settingsGyroConnected":"Aiming with {{name}}.","settingsGyroAllowMotion":"Allow motion sensor","settingsGyroAllowNeedsTap":"Tap Allow motion sensor on your screen to turn it on.","settingsGyroPhoneOn":"Aiming with this device\'s motion sensor.","settingsGyroPhoneWaiting":"Waiting for this device\'s motion sensor\u2026","settingsGyroPhoneNoSensor":"No motion sensor found on this device.","settingsGyroPhoneDenied":"Motion access is blocked. Allow it in your browser settings.","settingsGyroSensitivity":"Gyro sensitivity","settingsGyroActivation":"Gyro turns on","settingsGyroAlways":"Always","settingsGyroWhileAiming":"While aiming","settingsGyroWhileButton":"While holding a button","settingsGyroAimingHint":"Hold {{button}} to aim with motion.","settingsGyroButton":"Gyro button","settingsGyroButtonHint":"While gyro aiming is on, this button only turns the gyro on in game, so pick one you rarely use.","settingsMovement":"Movement","settingsMoveDeadzone":"Move deadzone","settingsAutoSprint":"Sprint at full tilt","settingsAutoSprintInfo":"Push the movement stick all the way to sprint.","settingsSneak":"Sneak","settingsSneakHold":"Hold","settingsSneakToggle":"Toggle","settingsButtons":"Buttons","settingsPromptFamily":"Button prompts","settingsPromptAuto":"Match my controller","settingsPromptXbox":"Xbox","settingsPromptPlayStation":"PlayStation","settingsPromptNintendo":"Nintendo","settingsPromptSteamDeck":"Steam Deck","settingsPromptGeneric":"Generic","settingsHideButtonHints":"Hide button hints","settingsVibration":"Vibration","settingsCursorSpeed":"Virtual cursor speed","settingsCursorMagnetism":"Cursor snaps onto buttons","settingsMenuBackToCategories":"Back returns to the category list first","settingsAccessibility":"Accessibility","settingsSwapConfirmBack":"Swap confirm and back","settingsSwapToast":"Select and Back have swapped buttons.","settingsLayoutRefusedToast":"This layout doesn\'t fit your current buttons. Reset them to use it.","settingsSwapConfirmBackInfo":"Select with the right face button and go back with the bottom one, in menus, the inventory and the on-screen keyboard. On by default for Nintendo controllers.","settingsButtonRepeat":"Button repeat","settingsButtonRepeatHint":"How a held button repeats in menus, sliders, the on-screen keyboard and crafting. Off acts once per press, and holding drop in game drops just one item.","settingsButtonRepeatDefault":"Default","settingsButtonRepeatSlow":"Slow (0.8 s, then 4 a second)","settingsButtonRepeatOff":"Off (once per press)","settingsTapHoldTime":"Tap/hold time","settingsTapHoldTimeHint":"How long to hold the chat, emote or action button to open its wheel, or the view button to change view where a tap picks a block. Dropping a whole stack takes 0.8, 1 or 1.3 s.","settingsTapHoldShort":"Short (0.25 s)","settingsTapHoldMedium":"Medium (0.5 s)","settingsTapHoldLong":"Long (0.8 s)","settingsEmoteButton":"Emote button","settingsEmoteButtonTapHoldHint":"Tap to repeat your last emote, or hold to open the emote wheel.","settingsEmoteButtonWheelHint":"Any press opens the emote wheel, with no hold to time. Pick with the stick, then select.","settingsEmoteButtonTapHold":"Tap repeats, hold opens wheel","settingsEmoteButtonWheel":"Opens the wheel","settingsAttackMode":"Attack / mine","settingsAttackHoldHint":"Hold attack to keep attacking or mining.","settingsAttackToggleHint":"Press attack once to keep attacking or mining, and again to stop.","settingsAttackHold":"Hold","settingsAttackToggle":"Toggle","settingsLargePointer":"Large pointer and focus","settingsLargePointerInfo":"A bigger menu cursor, thicker selection brackets and bigger button hints.","settingsRemap":"Remap buttons","settingsRemapHint":"Select an action, then press a button. If that button is taken, the two swap.","settingsLayoutSouthpaw":"Southpaw (move with the right stick)","settingsLayoutTriggersSwapped":"Triggers swapped (attack with the left trigger)","settingsCapturePrompt":"Press a button","settingsCaptureCancelHint":"Press {{button}} to cancel","settingsCaptureCancelOrBindHint":"Tap {{button}} to cancel, or hold it to choose it","settingsReset":"Reset","settingsSwapNotice":"{{action}} moved to {{button}}","settingsResetAll":"Reset all buttons and sticks","settingsGroupGameplay":"Movement & gameplay","settingsGroupMenus":"Menus","settingsGroupInventory":"Inventory","settingsGroupKeyboard":"On-screen keyboard","settingsActionMove":"Move","settingsActionLook":"Look around","settingsActionJump":"Jump","settingsActionSneak":"Sneak","settingsActionSneakToggle":"Toggle sneak","settingsActionZoom":"Zoom (hold)","settingsActionSprint":"Sprint","settingsActionAttack":"Attack / mine","settingsActionUse":"Use / place","settingsActionHotbarPrevious":"Previous hotbar slot","settingsActionHotbarNext":"Next hotbar slot","settingsActionInventory":"Inventory","settingsActionActionButton":"Game action","settingsActionPerspective":"Change view","settingsActionPickBlock":"Pick block (creative)","settingsActionDrop":"Drop item","settingsActionEmoteWheel":"Emotes","settingsActionChat":"Chat","settingsActionPause":"Pause menu","settingsActionLeaderboard":"Shop / leaderboard","settingsActionMenuConfirm":"Select","settingsActionMenuBack":"Back","settingsActionMenuTabPrevious":"Previous tab","settingsActionMenuTabNext":"Next tab","settingsActionMenuPageUp":"Page up","settingsActionMenuPageDown":"Page down","settingsActionMenuSecondary":"Secondary action","settingsActionMenuToggleCursor":"Switch to virtual cursor","settingsActionInventoryPrimary":"Pick up / place","settingsActionInventorySecondary":"Pick up half / place one","settingsActionInventoryQuickMove":"Quick move","settingsActionInventoryHotbarSwap":"Swap with hotbar slot","settingsActionInventoryClose":"Close","settingsActionInventoryPanelPrevious":"Previous panel","settingsActionInventoryPanelNext":"Next panel","settingsActionInventoryDrop":"Drop item","settingsActionKeyboardType":"Type key","settingsActionKeyboardBackspace":"Backspace","settingsActionKeyboardSpace":"Space","settingsActionKeyboardCaretLeft":"Move cursor left","settingsActionKeyboardCaretRight":"Move cursor right","settingsActionKeyboardShift":"Shift","settingsActionKeyboardSymbols":"Accents and symbols","settingsActionKeyboardSubmit":"Send","settingsActionKeyboardClose":"Close keyboard","settingsActionKeyboardChannel":"Chat channel","settingsAlternatives":"Try alternatives","settingsAlternativesHint":"Try each way of playing and keep the one that feels best.","settingsMenuNavigation":"Menu navigation","settingsMenuNavigationHint":"Steer a cursor with the stick and jump between buttons with the D-pad, or use just one.","settingsNavHybrid":"Cursor and D-pad","settingsMenuNavFocus":"Jump between buttons","settingsVirtualCursor":"Virtual cursor","settingsInventoryNavigation":"Inventory","settingsInventoryNavigationHint":"Steer a cursor with the stick and step slot by slot with the D-pad, or use just one.","settingsInventoryNavSlot":"Slot by slot","settingsQuickChat":"Hold chat button","settingsQuickChatHint":"Hold the chat button to pick a quick phrase. Tapping it still opens chat.","settingsQuickChatWheel":"Quick chat wheel","settingsQuickChatOff":"Off","settingsLeaderboardButton":"Shop / leaderboard button","settingsLeaderboardButtonHint":"Open the shop in one press in games that have one. The lobby leaderboard is still in the pause menu.","settingsLeaderboardButtonShop":"Shop, in games with one","settingsLeaderboardButtonLeaderboard":"Always the leaderboard","settingsTester":"Gamepad tester","settingsTesterNoPad":"Connect a gamepad and press any button to test it.","settingsTesterFamily":"Detected: {{family}}","settingsTesterHint":"Start a test to try every button and stick without moving through the menu.","settingsTesterStart":"Start test","settingsTesterStop":"Stop test","settingsTesterTesting":"Press anything to see it light up. To stop, hold {{button}} or press it three times.","settingsControlsNote":"Playing with a gamepad? Change its buttons and feel in Gamepad settings.","settingsOpenController":"Gamepad settings","keyboardSpace":"Space","keyboardSend":"Send","keyboardDone":"Done","keyboardTargetChat":"Chat","keyboardTargetSign":"Sign","keyboardTargetNameTag":"Name tag","keyboardTargetBook":"Book page","keyboardTargetBookTitle":"Book title","keyboardTargetText":"Text","quickChatPick":"Pick a phrase","actionWheelPick":"Pick an action","wheelReleaseToPick":"Release to pick","wheelClose":"Close","wheelChoose":"Choose","menusSelect":"Select","menusBack":"Back","menusClose":"Close","menusQuickChat":"Quick chat (hold)","menusSkipTutorial":"Skip tutorial","menusTabs":"Tabs","menusRows":"Rows","menusCursorMode":"Cursor","menusFocusMode":"Focus","menusClick":"Click","menusRightClick":"Right-click","menusScroll":"Scroll","menusFriends":"Friends","menusSearch":"Search","menusSettings":"Settings","menusLeaveGameTitle":"Leave the game?","menusLeaveGameLeave":"Leave","menusLeaveGameStay":"Stay","menusNotifications":"Notifications","menusLobby":"Lobby","menusShop":"Shop","menusTasks":"Tasks & leaderboards","menusInvite":"Invite friends","menusAdjust":"Adjust","menusFavourite":"Favourite","screensPressToContinue":"Press {{button}} to continue","screensPressToEnterGame":"Press {{button}} to enter game","screensEnterGame":"Enter game","screensBackToGames":"Back to games","tutorialMine":"Mine","tutorialPlace":"Place / Use","tutorialInventory":"Inventory","tutorialPause":"Pause","menusUseMouse":"Use a mouse or touch here"}}');
    var Vb = Qb(1477),
      Hb = Qb(1763),
      Sb = Qb(10383),
      rb = Qb(90),
      fb = Qb(23),
      mb = Qb(30),
      Ab = Qb(10394),
      Fb = Qb(10423),
      wb = Qb(10404),
      Xb = Qb(10427),
      Gb = Qb(10385),
      Tb = Qb(10859),
      kb = Qb(10861),
      ib = Qb(2087);
    const ab = (bb, Lb, Qb) => Math.max(Lb, Math.min(Qb, bb)),
      lb = bb => Math.min(bb.width, bb.height) / 720,
      Nb = bb => Math.max(.15, bb);
    class sb {
      constructor() {
        this.locked = !1
      }
      lock() {
        this.locked = !0
      }
      update(bb, Lb) {
        const Qb = Math.hypot(bb.x, bb.y) >= (bb => Math.max(.3, bb))(Lb);
        return this.locked ? (this.locked = Qb, !1) : Qb
      }
    }
    const xb = (bb, Lb) => {
        const Qb = ab(Lb.dtMs, 0, 100),
          Yb = Qb / 1e3,
          Vb = lb(Lb.viewport) * (Lb.cursorSpeedPercent / 100),
          Hb = (0, Gb.i)(Lb.stick, Nb(Lb.moveDeadzone)),
          Sb = Math.hypot(Hb.x, Hb.y),
          rb = ((bb, Lb, Qb) => {
            if (Lb < .3) return 0;
            const Yb = Qb / 350;
            return Lb >= .85 ? Math.min(1, bb + Yb) : Math.max(0, bb - Yb)
          })(bb.speedRamp, Sb, Qb);
        let fb = bb.x,
          mb = bb.y;
        if (Sb > 0) {
          const bb = .45 + .55 * rb,
            Qb = Lb.context.overInteractive ? .45 : 1,
            Ab = 1400 * (bb => {
              const Lb = ab(bb, 0, 1);
              return .3 * Lb + .7 * Lb * Lb
            })(Sb) * Vb * bb * Qb;
          fb += Hb.x / Sb * Ab * Yb, mb += Hb.y / Sb * Ab * Yb
        }
        const Ab = Math.hypot(Lb.dpad.x, Lb.dpad.y);
        if (Ab > 0) {
          const bb = 500 * Vb;
          fb += Lb.dpad.x / Ab * bb * Yb, mb += Lb.dpad.y / Ab * bb * Yb
        }
        const Fb = Lb.context.magnetTarget;
        if (Fb && Sb < .3 && 0 === Ab) {
          const bb = ((bb, Lb, Qb, Yb, Vb) => {
            const Hb = Lb.x - bb.x,
              Sb = Lb.y - bb.y,
              rb = Math.hypot(Hb, Sb);
            if (0 === rb) return {
              x: 0,
              y: 0
            };
            const fb = Math.min(rb, Vb * (1 - Yb / .3));
            let mb = Hb / rb * fb,
              Ab = Sb / rb * fb;
            if (Yb > 0) {
              const bb = Qb.x / Yb,
                Lb = Qb.y / Yb,
                Vb = mb * bb + Ab * Lb;
              Vb < 0 && (mb -= Vb * bb, Ab -= Vb * Lb)
            }
            return {
              x: mb,
              y: Ab
            }
          })({
            x: fb,
            y: mb
          }, Fb, Hb, Sb, 120 * lb(Lb.viewport) * Yb);
          fb += bb.x, mb += bb.y
        }
        return {
          x: ab(fb, 0, Math.max(0, Lb.viewport.width - 1)),
          y: ab(mb, 0, Math.max(0, Lb.viewport.height - 1)),
          speedRamp: rb
        }
      },
      zb = bb => {
        const Lb = (0, Gb.i)(bb, .2);
        return 0 !== Lb.x || 0 !== Lb.y
      },
      Pb = (bb, Lb) => {
        const Qb = (0, Gb.i)(bb, .2),
          Yb = Math.hypot(Qb.x, Qb.y);
        if (0 === Yb) return {
          x: 0,
          y: 0
        };
        const Vb = Yb * Yb * 1600,
          Hb = ab(Lb, 0, 100) / 1e3;
        return {
          x: Qb.x / Yb * Vb * Hb,
          y: Qb.y / Yb * Vb * Hb
        }
      },
      gb = (bb, Lb) => "y" === Lb ? bb.scrollHeight > bb.clientHeight + 1 : bb.scrollWidth > bb.clientWidth + 1,
      Jb = (bb, Lb) => {
        if (!gb(bb, Lb)) return !1;
        const Qb = getComputedStyle(bb),
          Yb = "y" === Lb ? Qb.overflowY : Qb.overflowX;
        return "auto" === Yb || "scroll" === Yb
      },
      eb = (bb, Lb, Qb) => {
        for (let Hb = bb instanceof HTMLElement ? bb : null !== (Yb = null === bb || void 0 === bb ? void 0 : bb.parentElement) && void 0 !== Yb ? Yb : null; Hb; Hb = Hb.parentElement) {
          var Yb;
          if (Jb(Hb, Lb)) return Hb;
          if (Hb === Qb) return null
        }
        if (Qb) return null;
        const Vb = document.scrollingElement;
        return Vb instanceof HTMLElement && gb(Vb, Lb) ? Vb : null
      },
      Kb = new WeakMap,
      pb = (bb, Lb) => {
        const Qb = performance.now(),
          Yb = Kb.get(bb);
        if (Yb && Yb.axis === Lb && Qb - Yb.atMs < 500 && (!Yb.container || Yb.container.isConnected)) return Yb.container;
        const Vb = Mb(bb, Lb);
        return Kb.set(bb, {
          axis: Lb,
          atMs: Qb,
          container: Vb
        }), Vb
      },
      Mb = (bb, Lb) => {
        let Qb = Jb(bb, Lb) ? bb : null,
          Yb = Qb ? Qb.clientWidth * Qb.clientHeight : 0;
        for (const Vb of bb.querySelectorAll("*")) {
          const bb = Vb.clientWidth * Vb.clientHeight;
          bb > Yb && Jb(Vb, Lb) && (Qb = Vb, Yb = bb)
        }
        return Qb
      },
      ob = (bb, Lb, Qb) => "y" === Lb ? Qb < 0 ? bb.scrollTop > 0 : bb.scrollTop + bb.clientHeight < bb.scrollHeight - 1 : Qb < 0 ? bb.scrollLeft > 0 : bb.scrollLeft + bb.clientWidth < bb.scrollWidth - 1,
      jb = (bb, Lb, Qb) => {
        "y" === Lb ? bb.scrollBy({
          top: Qb,
          behavior: "instant"
        }) : bb.scrollBy({
          left: Qb,
          behavior: "instant"
        })
      },
      Ib = bb => {
        if (!bb || bb === document.scrollingElement) return new DOMRect(0, 0, window.innerWidth, window.innerHeight);
        const Lb = bb.getBoundingClientRect(),
          Qb = Math.max(0, Lb.left),
          Yb = Math.max(0, Lb.top);
        return new DOMRect(Qb, Yb, Math.min(window.innerWidth, Lb.right) - Qb, Math.min(window.innerHeight, Lb.bottom) - Yb)
      },
      Eb = (bb, Lb) => bb.left < Lb.right && Lb.left < bb.right && bb.top < Lb.bottom && Lb.top < bb.bottom;
    var Ob = Qb(73),
      Bb = Qb(1385),
      hb = Qb.n(Bb),
      tb = Qb(1569);
    let Cb = 0,
      qb = !1;
    class ub {
      constructor() {
        this.element = null, this.shownKey = "", this.gap = null
      }
      setElement(bb) {
        this.element = bb, this.shownKey = "", this.gap = null
      }
      show(bb) {
        const Lb = this.element;
        if (!Lb) return;
        const Qb = bb ? this.keepOnScreen(Lb, bb) : null,
          Yb = Qb ? `${Qb.left},${Qb.top},${Qb.width},${Qb.height}` : "";
        if (Yb === this.shownKey) return;
        const Vb = "" === this.shownKey;
        this.shownKey = Yb, Lb.classList.toggle("Visible", null !== Qb), Qb && (Lb.classList.toggle("Snap", Vb), Lb.style.width = `${Qb.width}px`, Lb.style.height = `${Qb.height}px`, Lb.style.transform = `translate(${Qb.left}px, ${Qb.top}px)`, Vb && (Lb.offsetWidth, Lb.classList.remove("Snap")))
      }
      hide() {
        this.show(null)
      }
      keepOnScreen(bb, Lb) {
        var Qb;
        const Yb = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!qb){qb=!0;const bb=document.createElement("div");bb.setAttribute("aria-hidden","true"),bb.style.cssText="position: fixed; top: 0; left: 0; width: 1rem; height: 0; visibility: hidden; pointer-events: none",document.body.appendChild(bb),new ResizeObserver((()=>{Cb++})).observe(bb)}return String(Cb)})()}`;
        (null === (Qb = this.gap) || void 0 === Qb ? void 0 : Qb.key) !== Yb && (this.gap = {
          px: parseFloat(getComputedStyle(bb).paddingLeft) || 0,
          key: Yb
        });
        const Vb = this.gap.px + 2,
          Hb = Math.max(Lb.left, Vb),
          Sb = Math.max(Lb.top, Vb),
          rb = Math.min(Lb.left + Lb.width, window.innerWidth - Vb),
          fb = Math.min(Lb.top + Lb.height, window.innerHeight - Vb);
        return rb <= Hb || fb <= Sb ? Lb : {
          left: Hb,
          top: Sb,
          width: rb - Hb,
          height: fb - Sb
        }
      }
    }
    const cb = bb => {
      let {
        placer: Lb,
        className: Qb
      } = bb;
      const Yb = (0, Ob.useCallback)((bb => {
        Lb.setElement(bb)
      }), [Lb]);
      return (0, tb.jsx)("div", {
        ref: Yb,
        className: hb()("PadReticle", Qb),
        "aria-hidden": !0
      })
    };
    var yb = Qb(10867);
    const Wb = {
      x: 0,
      y: 0,
      visible: !1,
      pressed: !1
    };
    const Db = new class {
      constructor() {
        this.state = Wb, this.listeners = new Set
      }
      get() {
        return this.state
      }
      set(bb) {
        if (Lb = this.state, Qb = bb, (Lb.visible || Qb.visible) && (Lb.visible !== Qb.visible || Lb.x !== Qb.x || Lb.y !== Qb.y || Lb.pressed !== Qb.pressed)) {
          var Lb, Qb;
          this.state = bb;
          for (const Lb of this.listeners) Lb(bb)
        }
      }
      hide() {
        this.set(Wb)
      }
      subscribe(bb) {
        return this.listeners.add(bb), () => {
          this.listeners.delete(bb)
        }
      }
    };
    var Ub = Qb(10873);
    const Zb = (bb, Lb) => {
        let {
          kind: Qb,
          holding: Yb,
          hasPress: Vb,
          hasBack: Hb,
          slotHasItem: Sb
        } = Lb;
        switch (bb) {
          case "primary":
            return "slot" === Qb ? "slotPrimary" : "recipe" === Qb || "button" === Qb ? Vb ? "pressPrimary" : "click" : "textField" === Qb ? "openKeyboard" : null;
          case "secondary":
            return "slot" === Qb ? "slotSecondary" : "button" !== Qb && "recipe" !== Qb || !Vb ? null : "pressSecondary";
          case "quickMove":
            return "slot" === Qb && Sb ? "slotQuickMove" : null;
          case "hotbarSwap":
            return "slot" === Qb && Sb && !Yb ? "hotbarPick" : null;
          case "openButton":
            return "close";
          case "back":
            return Yb ? "cancel" : Hb ? "pressBack" : "close"
        }
      },
      nb = bb => {
        const Lb = [];
        if (bb.hotbarPicking) return Lb.push({
          actions: ["inventoryPrimary", "inventoryHotbarSwap"],
          labelKey: "inventorySwapHere"
        }), Lb.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryCancel"
        }), Lb;
        if (bb.holding) "slot" === bb.kind ? (Lb.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryPlace"
        }), Lb.push({
          actions: ["inventorySecondary"],
          labelKey: "inventoryPlaceOne"
        })) : "textField" === bb.kind && Lb.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryType"
        }), Lb.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryPutBack"
        }), Lb.push({
          actions: ["inventoryDrop"],
          labelKey: "inventoryDrop"
        }), bb.openButtonCloses && Lb.push({
          actions: ["inventory"],
          labelKey: "inventoryClose"
        });
        else {
          var Qb;
          "slot" === bb.kind && bb.slotHasItem ? (Lb.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryTake"
          }), Lb.push({
            actions: ["inventorySecondary"],
            labelKey: "inventoryTakeHalf"
          }), Lb.push({
            actions: ["inventoryQuickMove"],
            labelKey: bb.quickMoveToHotbar ? "inventoryToHotbar" : "inventoryQuickMove"
          }), Lb.push({
            actions: ["inventoryHotbarSwap"],
            labelKey: "inventoryHotbarSwap"
          }), Lb.push({
            actions: ["inventoryDrop"],
            labelKey: "inventoryDrop"
          })) : "button" !== bb.kind && "recipe" !== bb.kind || !bb.pressHints ? "button" === bb.kind || "recipe" === bb.kind ? Lb.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventorySelect"
          }) : "textField" === bb.kind && Lb.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryType"
          }) : (bb.pressHints.primary && Lb.push({
            actions: ["inventoryPrimary"],
            labelKey: bb.pressHints.primary
          }), bb.pressHints.secondary && Lb.push({
            actions: ["inventorySecondary"],
            labelKey: bb.pressHints.secondary
          }));
          const Yb = null === (Qb = bb.pressHints) || void 0 === Qb ? void 0 : Qb.back;
          Yb && Lb.push({
            actions: ["inventoryClose"],
            labelKey: Yb
          });
          const Vb = [];
          bb.openButtonCloses && Vb.push("inventory"), Yb || Vb.push("inventoryClose"), Vb.length > 0 && Lb.push({
            actions: Vb,
            labelKey: "inventoryClose"
          })
        }
        return Lb.push({
          actions: ["inventoryPanelPrevious", "inventoryPanelNext"],
          labelKey: "inventoryPanels"
        }), bb.hasCategories ? Lb.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryCategory"
        }) : bb.hasList && Lb.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryPage"
        }), Lb
      };
    var vb = Qb(10881),
      Rb = Qb(2778);
    class db {
      constructor(bb) {
        this.probes = bb, this.byContainer = new Map, this.byParent = new Map
      }
      find(bb, Lb) {
        const Qb = eb(bb, "y", Lb);
        if (!Qb) return null;
        let Yb = this.byContainer.get(Qb);
        return Yb || (this.probes.push({
          element: Qb,
          rect: YL(Qb.getBoundingClientRect())
        }), Yb = {
          container: Qb,
          box: Ib(Qb),
          group: QL(Qb)
        }, this.byContainer.set(Qb, Yb)), Yb
      }
      findForParent(bb, Lb) {
        let Qb = this.byParent.get(bb);
        return void 0 === Qb && (Qb = this.find(bb, Lb), this.byParent.set(bb, Qb)), Qb
      }
    }
    const bL = new WeakMap;
    let LL = 0;
    const QL = bb => {
        let Lb = bL.get(bb);
        return Lb || (Lb = "el:" + LL++, bL.set(bb, Lb)), Lb
      },
      YL = bb => ({
        left: bb.left,
        top: bb.top,
        width: bb.width,
        height: bb.height
      }),
      VL = bb => bb.width > 0 && bb.height > 0,
      HL = (bb, Lb) => VL(bb) && bb.left + bb.width > 0 && bb.top + bb.height > 0 && bb.left < Lb.width && bb.top < Lb.height,
      SL = (bb, Lb, Qb) => {
        const Yb = bb.top + bb.height / 2;
        return HL(bb, Lb) && (!Qb || Yb >= Qb.top && Yb <= Qb.bottom)
      },
      rL = bb => ({
        x: bb.left + bb.width / 2,
        y: bb.top + bb.height / 2
      }),
      fL = (bb, Lb, Qb) => bb < 0 ? Qb >= 0 ? 0 : Lb - 1 : ((bb + Qb) % Lb + Lb) % Lb,
      mL = bb => "Left" === bb || "Right" === bb,
      AL = (bb, Lb, Qb) => {
        const Yb = mL(Qb),
          Vb = Yb ? bb.top : bb.left,
          Hb = Yb ? bb.height : bb.width,
          Sb = Yb ? Lb.top : Lb.left,
          rb = Yb ? Lb.height : Lb.width,
          fb = Math.max(0, Math.max(Sb - (Vb + Hb), Vb - (Sb + rb)));
        return Hb > 1.5 * rb ? {
          gap: fb,
          offset: Math.max(0, Sb - Vb) + .1 * Math.max(0, Vb - Sb)
        } : {
          gap: fb,
          offset: Math.abs(Sb + rb / 2 - (Vb + Hb / 2))
        }
      },
      FL = (bb, Lb, Qb) => {
        const Yb = ((bb, Lb, Qb) => {
          const Yb = rL(bb),
            Vb = rL(Lb),
            Hb = mL(Qb) ? Math.min(bb.width, Lb.width) / 4 : Math.min(bb.height, Lb.height) / 4;
          switch (Qb) {
            case "Right":
              return Vb.x - Yb.x >= Hb ? Math.max(0, Lb.left - (bb.left + bb.width)) : null;
            case "Left":
              return Yb.x - Vb.x >= Hb ? Math.max(0, bb.left - (Lb.left + Lb.width)) : null;
            case "Down":
              return Vb.y - Yb.y >= Hb ? Math.max(0, Lb.top - (bb.top + bb.height)) : null;
            case "Up":
              return Yb.y - Vb.y >= Hb ? Math.max(0, bb.top - (Lb.top + Lb.height)) : null
          }
        })(bb, Lb, Qb);
        if (null === Yb) return null;
        const Vb = AL(bb, Lb, Qb);
        return Yb + 3 * Vb.gap + .5 * Vb.offset
      },
      wL = (bb, Lb) => Lb.visible || null !== Lb.scrollGroup && Lb.scrollGroup === bb.scrollGroup,
      XL = (bb, Lb, Qb, Yb) => {
        let Vb = null,
          Hb = 1 / 0;
        for (const Sb of Lb) {
          if (Sb.key === bb.key || !wL(bb, Sb) || !Yb(Sb)) continue;
          const Lb = FL(bb.rect, Sb.rect, Qb);
          null !== Lb && Lb < Hb && (Vb = Sb, Hb = Lb)
        }
        return Vb
      },
      GL = (bb, Lb, Qb) => {
        const Yb = XL(bb, Lb, Qb, (() => !0));
        if (!Yb || mL(Qb) || null === bb.scrollGroup || Yb.scrollGroup === bb.scrollGroup) return Yb;
        const Vb = XL(bb, Lb, Qb, (Lb => 0 === AL(bb.rect, Lb.rect, Qb).gap));
        return null !== Vb && void 0 !== Vb ? Vb : Yb
      },
      TL = (bb, Lb, Qb) => {
        let Yb = null,
          Vb = 1 / 0;
        for (const Hb of Lb) {
          if (!Hb.visible || Qb && !Qb(Hb)) continue;
          const Lb = rL(Hb.rect),
            Sb = Math.hypot(Lb.x - bb.x, Lb.y - bb.y);
          Sb < Vb && (Yb = Hb, Vb = Sb)
        }
        return Yb
      },
      kL = bb => {
        const {
          rect: Lb,
          clip: Qb
        } = bb;
        if (!Qb) return Lb;
        const Yb = Math.max(Lb.left, Qb.left),
          Vb = Math.max(Lb.top, Qb.top);
        return {
          left: Yb,
          top: Vb,
          width: Math.min(Lb.left + Lb.width, Qb.left + Qb.width) - Yb,
          height: Math.min(Lb.top + Lb.height, Qb.top + Qb.height) - Vb
        }
      },
      iL = (bb, Lb) => Lb.x >= bb.left && Lb.x < bb.left + bb.width && Lb.y >= bb.top && Lb.y < bb.top + bb.height,
      aL = (bb, Lb) => {
        let Qb = null,
          Yb = 1 / 0;
        for (const Vb of Lb) {
          const Lb = kL(Vb);
          (Vb.visible || Vb.clip) && iL(Lb, bb) && (Lb.width * Lb.height < Yb && (Qb = Vb, Yb = Lb.width * Lb.height))
        }
        return Qb
      },
      lL = bb => {
        let Lb = null;
        for (const Qb of bb) {
          if (!Qb.visible) continue;
          if (!Lb) {
            Lb = Qb;
            continue
          }
          const bb = Math.min(Lb.rect.height, Qb.rect.height) / 2,
            Yb = Qb.rect.top - Lb.rect.top;
          (Yb < -bb || Math.abs(Yb) <= bb && Qb.rect.left < Lb.rect.left) && (Lb = Qb)
        }
        return Lb
      },
      NL = (bb, Lb, Qb, Yb, Vb) => {
        const Hb = Vb % Lb,
          Sb = Math.floor(Vb / Lb);
        return {
          left: bb.left + Hb * Qb,
          top: bb.top + Sb * Yb,
          width: bb.width,
          height: bb.height
        }
      },
      sL = ".EntireInventoryWrapper .Inventory, .HotBarGameItemsContainer",
      xL = ".LazyLoadedItemWrapper",
      zL = ["[data-inven-idx]", "[data-recipe-key]", "[role=button]", "button", "input:not([type=hidden])", "textarea", ".CreativeCategoryTab", ".CreativeCategoryDropdownButton", ".CreativeCategoryDropdownOption", "[data-craft-ingredient]"].join(","),
      PL = [
        ["hotbar", ".HotBarGameItemsContainer"],
        ["gameButtons", ".ClientGameInventoryButtons"],
        ["categories", ".CreativeCategoryRail"],
        ["recipe", ".CraftableInfo"],
        ["armour", ".ArmourItemSlots"],
        ["main", ".InvenBodyRight"],
        ["left", ".InvenLeftSide"]
      ],
      gL = ["gameButtons", "categories", "left", "recipe", "armour", "main", "hotbar"],
      JL = bb => bb.hasAttribute("data-inven-idx") ? "slot" : bb.hasAttribute("data-recipe-key") ? "recipe" : bb.hasAttribute("data-craft-ingredient") || (0, Rb.q)(bb) ? "info" : (0, yb.P)(bb) ? "textField" : "button",
      eL = (bb, Lb) => "slot" === Lb ? Number(bb.getAttribute("data-inven-idx")) : null,
      KL = bb => bb.matches(xL) ? bb.querySelector(zL) : bb,
      pL = bb => {
        var Lb, Qb;
        return {
          element: bb,
          recipe: null !== (Lb = bb && (null === (Qb = KL(bb)) || void 0 === Qb ? void 0 : Qb.getAttribute("data-recipe-key"))) && void 0 !== Lb ? Lb : null
        }
      },
      ML = bb => {
        const Lb = KL(bb);
        if (!Lb) return {
          kind: "pending",
          idx: null
        };
        const Qb = JL(Lb);
        return {
          kind: Qb,
          idx: eL(Lb, Qb)
        }
      },
      oL = bb => {
        const Lb = [];
        for (const [Qb, Yb] of PL) {
          bb.matches(Yb) && Lb.push([Qb, bb]);
          for (const Vb of bb.querySelectorAll(Yb)) Lb.push([Qb, Vb])
        }
        return Lb
      },
      jL = (bb, Lb) => {
        for (const [Qb, Yb] of bb)
          if (Yb.contains(Lb)) return Qb;
        return "other"
      },
      IL = (bb, Lb, Qb, Yb, Vb, Hb, Sb, rb) => {
        var fb;
        const mb = bb.children,
          Ab = YL(mb[0].getBoundingClientRect()),
          Fb = [{
            element: mb[0],
            rect: Ab
          }];
        if (Hb.push(Fb[0]), 0 === Ab.width || 0 === Ab.height) return;
        let wb = 1;
        for (; wb < mb.length && Math.abs(mb[wb].getBoundingClientRect().top - Ab.top) < 1;) wb++;
        const Xb = bb => {
            const Lb = {
              element: mb[bb],
              rect: YL(mb[bb].getBoundingClientRect())
            };
            return Hb.push(Lb), Fb.push(Lb), Lb.rect
          },
          Gb = wb > 1 ? Xb(1).left - Ab.left : Ab.width,
          Tb = mb.length > wb ? Xb(wb).top - Ab.top : Ab.height,
          kb = Sb.find(bb, Lb);
        let ib = null;
        if (kb) {
          var ab;
          const {
            container: bb,
            box: Lb
          } = kb;
          ib = null !== (ab = rb.get(bb)) && void 0 !== ab ? ab : null, ib || (ib = {
            top: bb.scrollTop,
            left: bb.scrollLeft,
            box: Lb,
            viewport: Yb,
            targets: [],
            probes: [],
            holdsOthers: !1
          }, rb.set(bb, ib)), ib.probes.push(...Fb)
        }
        const lb = Vb.length;
        for (let zb = 0; zb < mb.length; zb++) {
          var Nb, sb, xb;
          const bb = mb[zb],
            Lb = NL(Ab, wb, Gb, Tb, zb),
            Hb = bb.firstElementChild ? bb.querySelector(zL) : null,
            Sb = Hb ? JL(Hb) : "pending";
          Vb.push({
            key: QL(bb),
            rect: Lb,
            panel: Qb,
            scrollGroup: null !== (Nb = null === kb || void 0 === kb ? void 0 : kb.group) && void 0 !== Nb ? Nb : null,
            visible: SL(Lb, Yb, null === kb || void 0 === kb ? void 0 : kb.box),
            clip: null !== (sb = null === kb || void 0 === kb ? void 0 : kb.box) && void 0 !== sb ? sb : null,
            element: bb,
            kind: Sb,
            idx: Hb ? eL(Hb, Sb) : null,
            scrollContainer: null !== (xb = null === kb || void 0 === kb ? void 0 : kb.container) && void 0 !== xb ? xb : null
          })
        }
        null === (fb = ib) || void 0 === fb || fb.targets.push(...Vb.slice(lb))
      },
      EL = bb => bb instanceof Element && null !== bb.closest(xL),
      OL = bb => null !== bb.scrollContainer && EL(bb.element);
    class BL {
      constructor() {
        this.latched = null, this.presses = 0
      }
      press(bb, Lb, Qb, Yb) {
        this.latched = {
          source: bb,
          focusKey: Lb,
          sinceMs: Qb,
          hold: {
            id: ++this.presses,
            holdMs: Yb
          }
        }
      }
      update(bb, Lb, Qb) {
        const Yb = this.latched;
        return Yb ? bb && Lb === Yb.focusKey ? Qb - Yb.sinceMs < Yb.hold.holdMs ? null : (this.latched = null, Yb.source) : (this.latched = null, null) : null
      }
      getHold() {
        var bb, Lb;
        return null !== (bb = null === (Lb = this.latched) || void 0 === Lb ? void 0 : Lb.hold) && void 0 !== bb ? bb : null
      }
      reset() {
        this.latched = null
      }
    }
    var hL = Qb(10888);
    const tL = {
        kind: "none"
      },
      CL = bb => ({
        x: bb.clientX,
        y: bb.clientY
      }),
      qL = () => 2 * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
    class uL {
      constructor() {
        this.hovered = tL, this.signature = "", this.holding = !1, this.lastPoint = {
          clientX: 0,
          clientY: 0
        }
      }
      sync(bb, Lb, Qb, Yb, Vb) {
        const Hb = null !== Lb ? {
            kind: "slot",
            idx: Lb
          } : Qb ? {
            kind: "element",
            element: Qb
          } : tL,
          Sb = `${Vb}|${Math.round(Yb.clientX)},${Math.round(Yb.clientY)}`,
          rb = (fb = this.hovered, mb = Hb, "slot" === fb.kind && "slot" === mb.kind ? fb.idx === mb.idx : "element" === fb.kind && "element" === mb.kind ? fb.element === mb.element : fb.kind === mb.kind);
        var fb, mb;
        if (rb && Sb === this.signature) return;
        const Ab = !rb || Vb !== this.holding || "" === this.signature;
        this.signature = Sb, this.holding = Vb, this.lastPoint = Yb;
        const Fb = this.hovered;
        if (this.hovered = Hb, "slot" === Hb.kind) return this.leaveElement(Fb, null, Yb), void(Ab ? bb.hover(Hb.idx, Yb) : bb.moveTo(Yb));
        if (rb) return void("element" === Hb.kind ? (0, yb.q)(Hb.element, Hb.element, CL(Yb)) : bb.hover(null, Yb));
        bb.hover(null, Yb);
        const wb = "element" === Hb.kind ? Hb.element : null;
        "element" === Fb.kind ? (0, yb.q)(Fb.element, wb, CL(Yb)) : wb && (0, yb.q)(null, wb, CL(Yb))
      }
      invalidate() {
        this.signature = ""
      }
      clear(bb) {
        const Lb = this.hovered;
        this.hovered = tL, this.signature = "", "none" !== Lb.kind && (this.leaveElement(Lb, null, this.lastPoint), bb && "slot" === Lb.kind && bb.hover(null, this.lastPoint))
      }
      leaveElement(bb, Lb, Qb) {
        "element" === bb.kind && (0, yb.q)(bb.element, Lb, CL(Qb))
      }
    }
    class cL {
      constructor() {
        this.lastTiltedMs = -1 / 0
      }
      update(bb, Lb) {
        zb(bb) && (this.lastTiltedMs = Lb)
      }
      allowsClick(bb) {
        return bb - this.lastTiltedMs > 150
      }
    }
    class yL {
      constructor() {
        this.remainder = 0, this.container = null
      }
      isScrolling(bb) {
        return 0 !== (0, Gb.i)(bb, .2).y
      }
      step(bb, Lb, Qb) {
        bb !== this.container && (this.container = bb, this.remainder = 0);
        const Yb = Pb(Lb, Qb).y;
        if (0 === Yb) return this.remainder = 0, !1;
        const Vb = this.remainder + Yb,
          Hb = Math.trunc(Vb);
        if (this.remainder = Vb - Hb, 0 === Hb) return !1;
        const Sb = bb.scrollTop;
        return bb.scrollTop = Sb + Hb, bb.scrollTop !== Sb
      }
      current() {
        var bb;
        return null !== (bb = this.container) && void 0 !== bb && bb.isConnected ? this.container : null
      }
      reset() {
        this.remainder = 0, this.container = null
      }
    }
    var WL = Qb(10895);
    const DL = "[data-pad-inventory-default]",
      UL = ".HotBarGameItemsContainer .InvenItem.Selected",
      ZL = {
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
      nL = [
        ["primary", "inventoryPrimary"],
        ["secondary", "inventorySecondary"],
        ["quickMove", "inventoryQuickMove"],
        ["hotbarSwap", "inventoryHotbarSwap"],
        ["back", "inventoryClose"],
        ["openButton", "inventory"]
      ],
      vL = ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryHotbarSwap", "inventoryClose", "inventoryDrop"],
      RL = ["inventoryPanelPrevious", "inventoryPanelNext", "menuPageUp", "menuPageDown"],
      dL = [...vL, ...RL],
      bQ = () => {
        return bb = (0, Ab.h)("inventory"), !dL.map(Ab.h).includes(bb) && !(0, Gb.D)(bb);
        var bb
      },
      LQ = new Set(["slotPrimary", "slotSecondary", "slotQuickMove", "pressPrimary", "pressSecondary", "openKeyboard"]),
      QQ = (bb, Lb) => {
        const Qb = !(null === Lb || void 0 === Lb || !Lb.isHolding());
        return function(bb, Lb) {
          const Qb = bb.find((bb => bb.visible && Lb(bb)));
          if (Qb) return Qb;
          for (var Yb = arguments.length, Vb = new Array(Yb > 2 ? Yb - 2 : 0), Hb = 2; Hb < Yb; Hb++) Vb[Hb - 2] = arguments[Hb];
          for (const Sb of Vb) {
            const Lb = lL(bb.filter(Sb));
            if (Lb) return Lb
          }
          return lL(bb)
        }(bb, (bb => {
          const {
            element: Lb
          } = bb;
          return Lb.matches(DL) || null !== Lb.querySelector(DL) || Lb.matches(UL)
        }), (bb => "slot" === bb.kind ? Qb || null !== bb.idx && !(null === Lb || void 0 === Lb || !Lb.hasItemAt(bb.idx)) : "recipe" === bb.kind || "pending" === bb.kind), (bb => "slot" === bb.kind || "button" === bb.kind))
      };
    class YQ {
      constructor() {
        this.set = null, this.observer = new MutationObserver((bb => {
          bb.some((bb => !EL(bb.target))) && (this.set = null)
        })), this.invalidate = () => {
          this.set = null
        }, this.onScroll = bb => {
          this.scrolled(bb.target)
        }
      }
      get() {
        if (!this.set) {
          this.set = (() => {
            const bb = [],
              Lb = [];
            let Qb = !1;
            const Yb = {
                width: window.innerWidth,
                height: window.innerHeight
              },
              Vb = new Map,
              Hb = new db(Lb);
            for (const Fb of document.querySelectorAll(sL)) {
              const Ab = oL(Fb);
              Qb ||= null !== Fb.querySelector(".CreativeCategoryTab");
              for (const Qb of Fb.querySelectorAll(`${xL}:first-child`)) {
                const Sb = Qb.parentElement;
                IL(Sb, Fb, jL(Ab, Sb), Yb, bb, Lb, Hb, Vb)
              }
              for (const Qb of Fb.querySelectorAll(zL)) {
                var Sb, rb, fb, mb;
                if (Qb.closest(xL) || Qb.closest("[data-pad-ignore]")) continue;
                const wb = null === (Sb = Qb.parentElement) || void 0 === Sb ? void 0 : Sb.closest(zL);
                if (wb && Fb.contains(wb)) continue;
                const Xb = JL(Qb),
                  Gb = eL(Qb, Xb);
                if (-1 === Gb) continue;
                const Tb = YL(Qb.getBoundingClientRect());
                Lb.push({
                  element: Qb,
                  rect: Tb
                });
                const kb = Hb.findForParent(Qb.parentElement, Fb),
                  ib = kb && !Vb.has(kb.container) ? kb : null;
                (ib ? VL(Tb) : HL(Tb, Yb)) && bb.push({
                  key: QL(Qb),
                  rect: Tb,
                  panel: jL(Ab, Qb),
                  scrollGroup: null !== (rb = null === ib || void 0 === ib ? void 0 : ib.group) && void 0 !== rb ? rb : null,
                  visible: SL(Tb, Yb, null === ib || void 0 === ib ? void 0 : ib.box),
                  clip: null !== (fb = null === ib || void 0 === ib ? void 0 : ib.box) && void 0 !== fb ? fb : null,
                  element: Qb,
                  kind: Xb,
                  idx: Gb,
                  scrollContainer: null !== (mb = null === ib || void 0 === ib ? void 0 : ib.container) && void 0 !== mb ? mb : null
                })
              }
            }
            for (const [Fb, wb] of Vb) wb.holdsOthers = Lb.some((bb => bb.element !== Fb && Fb.contains(bb.element) && !bb.element.closest(xL)));
            const Ab = new Map;
            for (const Fb of bb) Ab.set(Fb.element, Fb);
            return {
              targets: bb,
              byElement: Ab,
              hasCategories: Qb,
              probes: Lb,
              scrollers: Vb
            }
          })(), this.observer.disconnect();
          for (const bb of document.querySelectorAll(sL)) this.observer.observe(bb, {
            childList: !0,
            subtree: !0,
            attributes: !0,
            attributeFilter: ["class", "disabled", "aria-disabled", "tabindex", "data-inven-idx"]
          })
        }
        return this.set
      }
      scrolled(bb) {
        !this.set || bb instanceof Element && ((bb, Lb) => {
          const Qb = bb.scrollers.get(Lb);
          if (!Qb || Qb.holdsOthers || Lb.scrollLeft !== Qb.left) return !1;
          const Yb = Lb.scrollTop - Qb.top;
          if (0 === Yb) return !0;
          Qb.top = Lb.scrollTop;
          for (const Vb of Qb.probes) Vb.rect.top -= Yb;
          for (const Vb of Qb.targets) Vb.rect.top -= Yb, Vb.visible = SL(Vb.rect, Qb.viewport, Qb.box);
          return !0
        })(this.set, bb) || (this.set = null)
      }
      revalidate() {
        this.set && this.set.probes.some((bb => {
          return Lb = bb.rect, Qb = bb.element.getBoundingClientRect(), !(Lb.left === Qb.left && Lb.top === Qb.top && Lb.width === Qb.width && Lb.height === Qb.height);
          var Lb, Qb
        })) && (this.set = null)
      }
      disconnect() {
        this.observer.disconnect(), this.set = null
      }
    }
    const VQ = new class {
        constructor() {
          this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(Gb.y.map((bb => [bb, (0, Tb.e)(Gb.z)]))), this.stickRepeat = new Gb.d((0, Tb.e)(Gb.Z)), this.pageUpTimer = (0, Tb.e)(Gb.V), this.pageDownTimer = (0, Tb.e)(Gb.V), this.stickGate = new sb, this.pointer = null, this.activePress = null, this.dropLatch = new BL, this.scroller = new yL, this.scrollStickClick = new cL, this.hover = new uL, this.lastRealPointer = null, this.placeAfterCategory = null, this.hotbarPick = null, this.ring = new ub, this.targets = new YQ, this.hasCategories = !1, this.wasShowing = !1, this.state = hL.b, this.isActive = () => (0, vb.i)(), this.isShowing = () => "inventory" === Fb.c.getActiveConsumerName() && (0, Xb.i)(), this.getState = () => this.state, this.isSteppingSlots = () => this.isShowing() && null === this.pointer, this.onDeactivate = () => {
            this.endInteraction((0, vb.h)()), (0, vb.i)() || this.forgetSurface()
          }, this.forgetSurface = () => {
            var bb;
            this.reopenSlotIdx = null !== (bb = this.focused ? ML(this.focused).idx : null) && void 0 !== bb ? bb : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, vb.o)(), this.panelMemory.clear(), this.targets.disconnect()
          }, this.onFrame = bb => {
            (0, rb.unstable_batchedUpdates)((() => {
              this.frame(bb)
            }))
          }, this.shouldBlockRealPointer = bb => bb.isTrusted && !(0, ib.v)(bb) && this.isShowing(), this.noteRealPointer = bb => {
            bb instanceof MouseEvent && bb.isTrusted && !(0, ib.v)(bb) && (this.lastRealPointer ??= {
              x: 0,
              y: 0
            }, this.lastRealPointer.x = bb.clientX, this.lastRealPointer.y = bb.clientY)
          }, this.wakePressActs = bb => {
            var Lb;
            return bb === (0, Ab.h)("inventoryClose") ? !(null !== (Lb = (0, vb.h)()) && void 0 !== Lb && Lb.isHolding()) : !(bb !== (0, Ab.h)("inventory") || !bQ()) || ((0, Gb.D)(bb) ? this.isNavButton(bb) : RL.some((Lb => (0, Ab.h)(Lb) === bb)))
          }
        }
        frame(bb) {
          var Lb, Qb, Yb, Vb, Hb;
          const Sb = (0, vb.h)();
          if (!(0, Xb.i)()) return void(this.wasShowing && (this.endInteraction(Sb), this.rehoverRealPointer()));
          this.wasShowing = !0, this.applyFocusRequest(), bb.wokeDevice && this.focusWakePointer(!(null === Sb || void 0 === Sb || !Sb.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, wb.f)().inventoryNavigation || this.pointer || this.engagePointer();
          const rb = performance.now();
          this.handleNavigation(bb, rb), this.handlePanels(bb), this.handlePaging(bb, rb), this.handleScroll(bb), this.handleButtons(bb, rb, Sb), this.applyFocusRequest(), this.pointer && this.hoverAtPointer();
          const fb = this.ensureFocus(),
            mb = this.focusContext(Sb);
          this.ring.show(fb);
          const Fb = "slot" === mb.kind ? mb.idx : null,
            Gb = null !== (Lb = null === (Qb = mb.actionElement) || void 0 === Qb ? void 0 : Qb.querySelector(".DoCraftItem")) && void 0 !== Lb ? Lb : mb.actionElement;
          this.pointer ? (this.hover.sync(Sb, Fb, Gb, ((bb, Lb) => {
            const Qb = Lb ? qL() : 0;
            return {
              clientX: bb.x - Qb,
              clientY: bb.y - Qb
            }
          })(this.pointer, mb.holding), mb.holding), Db.set({
            x: this.pointer.x,
            y: this.pointer.y,
            visible: !0,
            pressed: bb.isHeld((0, Ab.h)("inventoryPrimary"))
          })) : fb && this.focused && this.hover.sync(Sb, Fb, Gb, ((bb, Lb) => {
            if (!Lb) return {
              clientX: bb.left + bb.width - 10,
              clientY: bb.top + bb.height / 2 - 10
            };
            const Qb = qL();
            return {
              clientX: bb.left + bb.width / 2 - Qb,
              clientY: bb.top + bb.height / 2 - Qb
            }
          })(fb, mb.holding), mb.holding), this.publishState({
            showing: !0,
            kind: mb.kind,
            holding: mb.holding,
            slotHasItem: mb.slotHasItem,
            pressHints: null !== (Yb = null === (Vb = mb.press) || void 0 === Vb ? void 0 : Vb.hints) && void 0 !== Yb ? Yb : null,
            hasCategories: this.hasCategories,
            hasList: !!this.focusTarget && OL(this.focusTarget),
            openButtonCloses: bQ(),
            steppingSlots: null === this.pointer,
            quickMoveToHotbar: "slot" === mb.kind && !(null === (Hb = mb.actionElement) || void 0 === Hb || !Hb.closest(".CreativeItemSlots")),
            dropStackHold: this.dropLatch.getHold(),
            hotbarPicking: null !== this.hotbarPick
          })
        }
        focusWakePointer(bb) {
          var Lb;
          const Qb = (0, Xb.b)();
          if (!Qb) return;
          this.targets.revalidate();
          const Yb = this.getTargets().targets;
          this.setFocus(null !== (Lb = aL(Qb, Yb)) && void 0 !== Lb ? Lb : bb ? TL(Qb, Yb, (bb => {
            let {
              rect: Lb
            } = bb;
            const Yb = Math.max(Lb.left - Qb.x, 0, Qb.x - (Lb.left + Lb.width)),
              Vb = Math.max(Lb.top - Qb.y, 0, Qb.y - (Lb.top + Lb.height));
            return Math.hypot(Yb, Vb) <= Math.min(Lb.width, Lb.height) / 2
          })) : null, !1), "cursor" === (0, wb.f)().inventoryNavigation && (this.pointer = {
            x: Qb.x,
            y: Qb.y,
            speedRamp: 0
          })
        }
        rehoverRealPointer() {
          const bb = this.lastRealPointer;
          if (!bb || "keyboardMouse" !== fb.c.get("activeInputDevice")) return;
          const Lb = document.elementFromPoint(bb.x, bb.y);
          Lb && (0, yb.q)(null, Lb, bb)
        }
        endInteraction(bb) {
          this.wasShowing = !1, this.hotbarPick = null, this.releasePress(), this.dropLatch.reset(), this.scroller.reset();
          for (const Lb of this.dpadTimers.values()) Lb.reset();
          this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(bb), this.ring.hide(), this.releasePointer(), this.publishState(hL.b)
        }
        getTargets() {
          const bb = this.targets.get();
          return this.hasCategories = bb.hasCategories, bb
        }
        currentTarget() {
          var bb;
          return this.focused && null !== (bb = this.getTargets().byElement.get(this.focused)) && void 0 !== bb ? bb : null
        }
        readFocusRect() {
          const bb = this.focused;
          if (null === bb || void 0 === bb || !bb.isConnected || !bb.closest(sL)) return null;
          const Lb = bb.getBoundingClientRect();
          return Lb.width > 0 && Lb.height > 0 ? {
            left: Lb.left,
            top: Lb.top,
            width: Lb.width,
            height: Lb.height
          } : null
        }
        ensureFocus() {
          const bb = this.readFocusRect();
          if (bb || this.pointer) return bb;
          const {
            targets: Lb,
            byElement: Qb
          } = this.getTargets();
          let Yb = null,
            Vb = !1;
          if (this.lastRect) Yb = TL(rL(this.lastRect), Lb);
          else {
            var Hb, Sb;
            const bb = ((bb, Lb) => {
                const Qb = document.querySelector(".EntireInventoryWrapper [data-pad-inventory-start]");
                return Qb ? QQ(bb.filter((bb => Qb.contains(bb.element))), Lb) : null
              })(Lb, (0, vb.h)()),
              rb = Lb.find((bb => null !== bb.idx && bb.idx === this.reopenSlotIdx)),
              fb = document.querySelector(UL);
            Vb = null !== bb || void 0 !== rb, Yb = null !== (Hb = null !== (Sb = null !== bb && void 0 !== bb ? bb : rb) && void 0 !== Sb ? Sb : fb && Qb.get(fb)) && void 0 !== Hb ? Hb : lL(Lb)
          }
          return this.setFocus(Yb, Vb), this.lastRect
        }
        setFocus(bb) {
          let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          bb && (this.focused = bb.element, this.focusTarget = bb, this.panelMemory.set(bb.panel, bb.element), Lb && bb.scrollContainer && ((bb, Lb) => {
            const Qb = bb.getBoundingClientRect(),
              Yb = Ib(Lb),
              Vb = Lb.scrollTop;
            return Qb.top < Yb.top ? Lb.scrollTop -= Yb.top - Qb.top : Qb.bottom > Yb.bottom && (Lb.scrollTop += Qb.bottom - Yb.bottom), Lb.scrollTop !== Vb
          })(bb.element, bb.scrollContainer) && this.targets.invalidate(), this.lastRect = this.readFocusRect(), this.followFocusJump())
        }
        followFocusJump() {
          if (this.pointer)
            if ("cursor" === (0, wb.f)().inventoryNavigation) {
              if (this.lastRect) {
                const bb = rL(this.lastRect);
                this.pointer = {
                  x: bb.x,
                  y: bb.y,
                  speedRamp: 0
                }
              }
            } else this.releasePointer()
        }
        engagePointer() {
          const bb = this.lastRect ? rL(this.lastRect) : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          };
          this.pointer = {
            x: bb.x,
            y: bb.y,
            speedRamp: 0
          }
        }
        releasePointer() {
          this.pointer = null, Db.hide()
        }
        hoverAtPointer() {
          var bb;
          const Lb = aL(this.pointer, this.getTargets().targets);
          this.focusTarget = Lb, (null === Lb || void 0 === Lb ? void 0 : Lb.element) !== this.focused && (this.focused = null !== (bb = null === Lb || void 0 === Lb ? void 0 : Lb.element) && void 0 !== bb ? bb : null, Lb && (this.panelMemory.set(Lb.panel, Lb.element), this.lastRect = this.readFocusRect()))
        }
        moveCursor(bb, Lb) {
          const Qb = this.focusTarget,
            Yb = Qb && (0, wb.f)().cursorMagnetism ? rL(kL(Qb)) : null;
          this.pointer = xb(this.pointer, {
            stick: bb.leftStick,
            moveDeadzone: (0, wb.f)().moveDeadzone,
            dpad: Lb,
            dtMs: bb.dtMs,
            cursorSpeedPercent: (0, wb.f)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: {
              overInteractive: !1,
              magnetTarget: Yb
            }
          })
        }
        move(bb) {
          this.targets.revalidate();
          const Lb = this.currentTarget();
          Lb && this.setFocus(GL(Lb, this.getTargets().targets, bb))
        }
        step(bb) {
          const Lb = this.pointer;
          if (Lb && (this.releasePointer(), !this.focused)) return this.targets.revalidate(), void this.setFocus(((bb, Lb, Qb) => {
            var Yb;
            const Vb = {
              key: "",
              rect: {
                left: bb.x,
                top: bb.y,
                width: 0,
                height: 0
              },
              panel: "",
              scrollGroup: null,
              visible: !0,
              clip: null
            };
            return null !== (Yb = GL(Vb, Lb, Qb)) && void 0 !== Yb ? Yb : TL(bb, Lb)
          })(Lb, this.getTargets().targets, bb));
          this.move(bb)
        }
        isNavButton(bb) {
          return !vL.some((Lb => (0, Ab.h)(Lb) === bb)) && !(bb === (0, Ab.h)("inventory") && bQ())
        }
        handleNavigation(bb, Lb) {
          const Qb = (0, wb.f)().inventoryNavigation,
            Yb = {
              x: 0,
              y: 0
            };
          let Vb = null;
          for (const fb of Gb.y) {
            const Hb = this.isNavButton(fb) && bb.isHeld(fb);
            Hb && (Yb.x += ZL[fb].x, Yb.y += ZL[fb].y), this.dpadTimers.get(fb).update(Hb, Lb) && "cursor" !== Qb && (Vb ??= fb)
          }
          const Hb = this.stickGate.update(bb.leftStick, (0, wb.f)().moveDeadzone);
          if (Vb && (this.step(Vb), this.stickGate.lock()), "slot" !== Qb) {
            const Lb = ((bb, Lb, Qb, Yb) => "hybrid" !== bb ? "cursor" === bb : !Yb && (Lb || Qb))(Qb, null !== this.pointer, Hb, null !== Vb);
            return Lb && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(bb, "cursor" === Qb ? Yb : {
              x: 0,
              y: 0
            }))
          }
          const Sb = (0, Gb.i)(bb.leftStick, (0, wb.f)().moveDeadzone),
            rb = this.stickRepeat.update(Hb ? (0, Gb._)(Sb) : null, Lb);
          rb && this.move(rb)
        }
        applyCategoryPlace() {
          const bb = this.placeAfterCategory;
          if (!bb) return;
          this.placeAfterCategory = null, this.targets.invalidate();
          const Lb = TL(rL(bb.rect), this.getTargets().targets, (Lb => Lb.scrollGroup === bb.scrollGroup));
          this.setFocus(Lb, !1)
        }
        applyFocusRequest() {
          const bb = (0, vb.o)();
          bb && (this.targets.invalidate(), this.setFocus((0, vb.e)(this.getTargets().targets, bb)))
        }
        handlePanels(bb) {
          var Lb, Qb, Yb;
          const Vb = bb.wasPressed((0, Ab.h)("inventoryPanelPrevious")),
            Hb = bb.wasPressed((0, Ab.h)("inventoryPanelNext"));
          if (!Vb && !Hb) return;
          const {
            targets: Sb
          } = this.getTargets(), rb = (fb = ((bb, Lb) => {
            const Qb = [];
            for (const Vb of bb) Vb.visible && !Qb.includes(Vb.panel) && Qb.push(Vb.panel);
            const Yb = bb => {
              const Yb = Lb.indexOf(bb);
              return -1 === Yb ? Lb.length + Qb.indexOf(bb) : Yb
            };
            return Qb.sort(((bb, Lb) => Yb(bb) - Yb(Lb)))
          })(Sb, gL), mb = null !== (Lb = null === (Qb = this.focusTarget) || void 0 === Qb ? void 0 : Qb.panel) && void 0 !== Lb ? Lb : null, Fb = Hb ? 1 : -1, 0 === fb.length ? null : fb[fL(null === mb ? -1 : fb.indexOf(mb), fb.length, Fb)]);
          var fb, mb, Fb;
          if (null === rb) return;
          const wb = this.panelMemory.get(rb),
            Xb = Sb.filter((bb => bb.panel === rb)),
            Gb = null !== (Yb = Xb.find((bb => bb.element === wb && bb.visible))) && void 0 !== Yb ? Yb : QQ(Xb, (0, vb.h)());
          this.setFocus(Gb)
        }
        handlePaging(bb, Lb) {
          const Qb = (0, Ab.h)("menuPageUp"),
            Yb = (0, Ab.h)("menuPageDown"),
            Vb = this.pageUpTimer.update(bb.isHeld(Qb), Lb),
            Hb = this.pageDownTimer.update(bb.isHeld(Yb), Lb);
          if (!Vb && !Hb) return;
          const Sb = Hb ? 1 : -1;
          if (!bb.wasPressed(Hb ? Yb : Qb) && this.hasCategories) return;
          if ((bb => {
              const Lb = Array.from(document.querySelectorAll(".EntireInventoryWrapper .CreativeCategoryTab"));
              if (0 === Lb.length) return !1;
              const Qb = Lb.findIndex((bb => bb.classList.contains("Selected"))),
                Yb = Lb[fL(Qb, Lb.length, bb)];
              return (0, yb.n)(Yb, (0, yb.A)(Yb)), !0
            })(Sb)) {
            var rb, fb;
            this.targets.invalidate();
            const bb = null !== (rb = null === (fb = this.focusTarget) || void 0 === fb ? void 0 : fb.scrollGroup) && void 0 !== rb ? rb : null,
              Lb = this.readFocusRect();
            return void(this.placeAfterCategory = null !== bb && Lb && !this.pointer ? {
              rect: Lb,
              scrollGroup: bb
            } : null)
          }
          const {
            targets: mb
          } = this.getTargets(), Fb = this.currentTarget(), wb = Fb && OL(Fb) ? Fb : mb.find((bb => OL(bb) && bb.visible));
          if (!wb) return;
          const Xb = ((bb, Lb, Qb, Yb) => {
            if (null === bb.scrollGroup) return null;
            const Vb = rL(bb.rect),
              Hb = Vb.x,
              Sb = Vb.y + ("Down" === Qb ? Yb : -Yb);
            let rb = null,
              fb = 1 / 0;
            for (const mb of Lb) {
              if (mb.scrollGroup !== bb.scrollGroup || mb.key === bb.key) continue;
              const Lb = rL(mb.rect);
              if ("Down" === Qb ? Lb.y <= Vb.y : Lb.y >= Vb.y) continue;
              const Yb = Math.hypot(Lb.x - Hb, Lb.y - Sb);
              Yb < fb && (rb = mb, fb = Yb)
            }
            return rb
          })(wb, mb, Sb > 0 ? "Down" : "Up", wb.scrollContainer.clientHeight);
          this.setFocus(null !== Xb && void 0 !== Xb ? Xb : wb)
        }
        handleScroll(bb) {
          var Lb, Qb, Yb, Vb, Hb, Sb;
          if (!this.scroller.isScrolling(bb.rightStick)) return void this.scroller.reset();
          const {
            targets: rb
          } = this.getTargets(), fb = this.pointer, mb = !fb && this.focusTarget && OL(this.focusTarget) ? this.focusTarget.scrollContainer : null, Ab = fb && (null === (Lb = rb.find((bb => bb.clip && iL(bb.clip, fb)))) || void 0 === Lb ? void 0 : Lb.scrollContainer), Fb = null !== (Qb = null !== (Yb = null !== (Vb = this.scroller.current()) && void 0 !== Vb ? Vb : Ab) && void 0 !== Yb ? Yb : mb) && void 0 !== Qb ? Qb : null === (Hb = rb.find(OL)) || void 0 === Hb ? void 0 : Hb.scrollContainer;
          if (!Fb || !this.scroller.step(Fb, bb.rightStick, bb.dtMs)) return;
          this.targets.scrolled(Fb);
          const wb = fb || (null === (Sb = this.focusTarget) || void 0 === Sb ? void 0 : Sb.scrollContainer) !== Fb ? null : this.readFocusRect();
          if (!wb) return;
          const Xb = Ib(Fb),
            Gb = rL(wb);
          if (Gb.y < Xb.top || Gb.y > Xb.bottom) {
            const bb = this.focusTarget.scrollGroup,
              Lb = TL(Gb, this.getTargets().targets, (Lb => Lb.scrollGroup === bb));
            this.setFocus(Lb, !1)
          }
        }
        focusContext(bb) {
          const {
            kind: Lb,
            idx: Qb
          } = this.focused ? ML(this.focused) : {
            kind: null,
            idx: null
          }, Yb = this.focused ? KL(this.focused) : null, Vb = Yb ? (0, WL.e)(Yb) : null;
          return {
            kind: Lb,
            idx: Qb,
            actionElement: Yb,
            press: Vb,
            hasPress: null !== Vb,
            hasBack: !(null === Vb || void 0 === Vb || !Vb.back),
            holding: bb.isHolding(),
            slotHasItem: null !== Qb && bb.hasItemAt(Qb)
          }
        }
        handleButtons(bb, Lb, Qb) {
          var Yb, Vb;
          if (!this.activePress || bb.isHeld(this.activePress.button) && (Yb = this.activePress.target, Vb = this.focused, null !== Yb.recipe ? pL(Vb).recipe === Yb.recipe : Vb === Yb.element) || this.releasePress(), this.scrollStickClick.update(bb.rightStick, Lb), !this.handleHotbarPick(bb, Qb)) {
            for (const [Yb, Vb] of nL) {
              const Hb = (0, Ab.h)(Vb);
              if (!bb.wasPressed(Hb) || "openButton" === Yb && !bQ()) continue;
              if ("RS" === Hb && !this.scrollStickClick.allowsClick(Lb)) continue;
              const Sb = this.focusContext(Qb),
                rb = Zb(Yb, Sb);
              rb && this.runIntent(rb, Sb, Hb, Qb)
            }
            this.handleDrop(bb, Lb, Qb)
          }
        }
        handleHotbarPick(bb, Lb) {
          const Qb = this.hotbarPick;
          if (!Qb) return !1;
          const Yb = bb.wasPressed((0, Ab.h)("inventoryPrimary")) || bb.wasPressed((0, Ab.h)("inventoryHotbarSwap"));
          if (!Yb && !bb.wasPressed((0, Ab.h)("inventoryClose")) && !Lb.isHolding()) return !(bb.wasPressed((0, Ab.h)("inventory")) && bQ());
          const Vb = this.focusTarget;
          Yb && "hotbar" === (null === Vb || void 0 === Vb ? void 0 : Vb.panel) && null !== Vb.idx && Vb.idx !== Qb.idx && (Lb.swapWithHotbar(Vb.idx, Qb.idx), this.afterAction()), this.hotbarPick = null;
          const Hb = Qb.element.isConnected ? this.getTargets().byElement.get(Qb.element) : void 0;
          return Hb && this.setFocus(Hb), !0
        }
        startHotbarPick(bb) {
          var Lb;
          const {
            targets: Qb,
            byElement: Yb
          } = this.getTargets(), Vb = document.querySelector(UL), Hb = null !== (Lb = Vb && Yb.get(Vb)) && void 0 !== Lb ? Lb : Qb.find((bb => "hotbar" === bb.panel));
          Hb && this.focused && (this.hotbarPick = {
            idx: bb,
            element: this.focused
          }, this.setFocus(Hb))
        }
        focusKey() {
          return this.focused ? QL(this.focused) : null
        }
        handleDrop(bb, Lb, Qb) {
          const Yb = (0, Ab.h)("inventoryDrop");
          if (bb.wasPressed(Yb)) {
            const bb = (Vb = this.focusContext(Qb)).holding ? {
              kind: "zA"
            } : "slot" === Vb.kind && Vb.slotHasItem && null !== Vb.idx ? {
              kind: "slot",
              idx: Vb.idx
            } : null;
            return void(bb && (this.dropFrom(bb, !1, Qb), this.dropLatch.press(bb, this.focusKey(), Lb, kb.e[(0, wb.f)().tapHoldTime].dropStackMs), this.afterAction()))
          }
          var Vb;
          const Hb = this.dropLatch.update(bb.isHeld(Yb), this.focusKey(), Lb);
          Hb && ((bb, Lb, Qb) => "zA" === bb.kind ? Lb : !Lb && Qb(bb.idx))(Hb, Qb.isHolding(), Qb.hasItemAt) && (this.dropFrom(Hb, !0, Qb), this.afterAction())
        }
        dropFrom(bb, Lb, Qb) {
          "zA" === bb.kind ? Qb.dropHeld(Lb, this.slotPoint()) : Qb.dropSlot(bb.idx, Lb)
        }
        slotPoint() {
          return this.pointer ? {
            clientX: this.pointer.x,
            clientY: this.pointer.y
          } : this.lastRect ? (bb => {
            const Lb = rL(bb);
            return {
              clientX: Lb.x,
              clientY: Lb.y
            }
          })(this.lastRect) : {
            clientX: 0,
            clientY: 0
          }
        }
        runIntent(bb, Lb, Qb, Yb) {
          const Vb = Lb.idx,
            Hb = Lb.actionElement;
          switch (Hb && LQ.has(bb) && (0, ib.z)(Hb), bb) {
            case "slotPrimary":
              Yb.primary(Vb, this.slotPoint());
              break;
            case "slotSecondary":
              Yb.secondary(Vb, this.slotPoint());
              break;
            case "slotQuickMove":
              Yb.quickMove(Vb, this.slotPoint());
              break;
            case "hotbarPick":
              this.startHotbarPick(Vb);
              break;
            case "pressPrimary":
            case "pressSecondary":
              this.startPress(Lb.press, "pressPrimary" === bb ? "primary" : "secondary", Qb);
              break;
            case "click":
              (0, yb.n)(Hb, (0, yb.A)(Hb));
              break;
            case "openKeyboard":
              (0, yb.P)(Hb) && (0, yb.N)(Hb);
              break;
            case "pressBack":
              Lb.press.back();
              break;
            case "cancel":
              Yb.cancel();
              break;
            case "close":
              return this.releasePress(), void Yb.close()
          }
          this.afterAction()
        }
        startPress(bb, Lb, Qb) {
          this.releasePress(), bb.press(Lb) && (this.activePress = {
            handlers: bb,
            button: Qb,
            target: pL(this.focused)
          })
        }
        releasePress() {
          var bb, Lb, Qb;
          null === (bb = this.activePress) || void 0 === bb || null === (Lb = (Qb = bb.handlers).release) || void 0 === Lb || Lb.call(Qb), this.activePress = null
        }
        afterAction() {
          this.targets.invalidate(), this.hover.invalidate()
        }
        publishState(bb) {
          ((bb, Lb) => {
            var Qb, Yb, Vb, Hb, Sb, rb;
            return bb.showing === Lb.showing && bb.kind === Lb.kind && bb.holding === Lb.holding && bb.slotHasItem === Lb.slotHasItem && (null === (Qb = bb.pressHints) || void 0 === Qb ? void 0 : Qb.primary) === (null === (Yb = Lb.pressHints) || void 0 === Yb ? void 0 : Yb.primary) && (null === (Vb = bb.pressHints) || void 0 === Vb ? void 0 : Vb.secondary) === (null === (Hb = Lb.pressHints) || void 0 === Hb ? void 0 : Hb.secondary) && (null === (Sb = bb.pressHints) || void 0 === Sb ? void 0 : Sb.back) === (null === (rb = Lb.pressHints) || void 0 === rb ? void 0 : rb.back) && bb.hasCategories === Lb.hasCategories && bb.hasList === Lb.hasList && bb.openButtonCloses === Lb.openButtonCloses && bb.steppingSlots === Lb.steppingSlots && bb.hotbarPicking === Lb.hotbarPicking && bb.quickMoveToHotbar === Lb.quickMoveToHotbar && bb.dropStackHold === Lb.dropStackHold
          })(bb, this.state) || (this.state = bb, mb.i.YF(hL.d, bb))
        }
      },
      HQ = ["pointermove", "pointerover", "pointerout", "mouseover", "mouseout"];
    var SQ = Qb(10899),
      rQ = Qb(430),
      fQ = Qb(2025),
      mQ = Qb(10398);
    const AQ = "[data-pad-secondary]",
      FQ = bb => bb instanceof HTMLElement && (0, Rb.n)(bb) && !(0, Rb.q)(bb),
      wQ = bb => {
        const Lb = bb.querySelector(AQ);
        if (Lb && FQ(Lb)) return Lb;
        for (const Vb of null !== (Qb = null === (Yb = bb.parentElement) || void 0 === Yb ? void 0 : Yb.children) && void 0 !== Qb ? Qb : []) {
          var Qb, Yb;
          if (Vb !== bb && Vb.matches(AQ) && FQ(Vb)) return Vb
        }
        return null
      },
      XQ = (bb, Lb, Qb, Yb) => Math.max(0, Math.max(bb, Qb) - Math.min(Lb, Yb)),
      GQ = (bb, Lb, Qb, Yb) => Math.max(0, Math.min(Lb, Yb) - Math.max(bb, Qb)),
      TQ = (bb, Lb, Qb) => {
        const Yb = (bb.left + bb.right) / 2,
          Vb = (bb.top + bb.bottom) / 2,
          Hb = (Lb.left + Lb.right) / 2,
          Sb = (Lb.top + Lb.bottom) / 2;
        if ("Left" === Qb || "Right" === Qb) {
          const rb = "Right" === Qb ? 1 : -1;
          return {
            forwardGap: "Right" === Qb ? Lb.left - bb.right : bb.left - Lb.right,
            centreForward: (Hb - Yb) * rb,
            sidewaysGap: XQ(bb.top, bb.bottom, Lb.top, Lb.bottom),
            sidewaysOverlap: GQ(bb.top, bb.bottom, Lb.top, Lb.bottom),
            centreSideways: Math.abs(Sb - Vb),
            startSideways: Math.abs(Lb.top - bb.top),
            fromSidewaysSize: bb.bottom - bb.top,
            toSidewaysSize: Lb.bottom - Lb.top,
            toLength: Lb.right - Lb.left
          }
        }
        const rb = "Down" === Qb ? 1 : -1;
        return {
          forwardGap: "Down" === Qb ? Lb.top - bb.bottom : bb.top - Lb.bottom,
          centreForward: (Sb - Vb) * rb,
          sidewaysGap: XQ(bb.left, bb.right, Lb.left, Lb.right),
          sidewaysOverlap: GQ(bb.left, bb.right, Lb.left, Lb.right),
          centreSideways: Math.abs(Hb - Yb),
          startSideways: Math.abs(Lb.left - bb.left),
          fromSidewaysSize: bb.right - bb.left,
          toSidewaysSize: Lb.right - Lb.left,
          toLength: Lb.bottom - Lb.top
        }
      },
      kQ = bb => bb.centreForward > .5 && bb.forwardGap >= -bb.toLength / 2,
      iQ = bb => {
        const Lb = bb.sidewaysOverlap > 0 ? 0 : 2 * bb.fromSidewaysSize,
          Qb = bb.fromSidewaysSize > 1.5 * bb.toSidewaysSize ? bb.startSideways : bb.centreSideways;
        return Math.max(0, bb.forwardGap) + 3 * bb.sidewaysGap + Lb + .1 * Qb
      },
      aQ = (bb, Lb) => GQ(bb.top, bb.bottom, Lb.top, Lb.bottom) > 0 || Lb.bottom - Lb.top > Lb.right - Lb.left,
      lQ = (bb, Lb, Qb, Yb, Vb, Hb) => {
        const Sb = Vb ? sQ(bb, Lb, Qb, Vb) : new Set,
          rb = zQ(bb, Lb, Qb, Sb);
        return rb < 0 && Sb.size > 0 && Hb ? NQ(bb, Lb, Qb, Hb) : Yb && rb >= 0 ? xQ(bb, Lb, Qb, Yb, rb, Sb) : rb
      },
      NQ = (bb, Lb, Qb, Yb) => {
        const Vb = new Set,
          Hb = zQ(bb, Lb, "Up", Vb) >= 0,
          Sb = zQ(bb, Lb, "Down", Vb) >= 0,
          rb = new Set;
        return Lb.forEach(((Lb, Qb) => {
          const Vb = Lb.top + Lb.bottom < bb.top + bb.bottom;
          Yb[Qb] && !(Vb ? Hb : Sb) || rb.add(Qb)
        })), zQ(bb, Lb, Qb, rb)
      },
      sQ = (bb, Lb, Qb, Yb) => {
        const Vb = new Set;
        return "Left" !== Qb && "Right" !== Qb || Lb.forEach(((Lb, Qb) => {
          Yb[Qb] && GQ(bb.top, bb.bottom, Lb.top, Lb.bottom) <= 0 && Vb.add(Qb)
        })), Vb
      },
      xQ = (bb, Lb, Qb, Yb, Vb, Hb) => {
        const Sb = TQ(bb, Lb[Vb], Qb).forwardGap;
        let rb = Vb,
          fb = Yb[Vb],
          mb = 1 / 0;
        return Lb.forEach(((Lb, Ab) => {
          const Fb = Yb[Ab];
          if (Hb.has(Ab) || Fb < fb || Fb === fb && rb === Vb) return;
          const wb = TQ(bb, Lb, Qb);
          if (!kQ(wb) || wb.forwardGap < 0 || wb.forwardGap >= Sb) return;
          const Xb = iQ(wb);
          (Fb > fb || Xb < mb) && (rb = Ab, fb = Fb, mb = Xb)
        })), rb
      },
      zQ = (bb, Lb, Qb, Yb) => {
        let Vb = -1,
          Hb = 1 / 0;
        if (Lb.forEach(((Lb, Sb) => {
            const rb = ((bb, Lb, Qb) => {
              const Yb = TQ(bb, Lb, Qb);
              if (!kQ(Yb)) return null;
              const Vb = Math.max(0, Yb.forwardGap);
              return Yb.sidewaysOverlap <= 0 && Yb.sidewaysGap > 2 * (Vb + 1) ? null : iQ(Yb)
            })(bb, Lb, Qb);
            null !== rb && rb < Hb && !Yb.has(Sb) && (Hb = rb, Vb = Sb)
          })), Vb < 0) return -1;
        const Sb = Lb[Vb],
          rb = TQ(bb, Sb, Qb).forwardGap;
        let fb = rb,
          mb = Vb;
        return Lb.forEach(((Lb, Hb) => {
          if (Hb === Vb || Yb.has(Hb) || !((bb, Lb, Qb) => {
              const Yb = "Left" === Qb || "Right" === Qb,
                Vb = Yb ? GQ(bb.top, bb.bottom, Lb.top, Lb.bottom) : GQ(bb.left, bb.right, Lb.left, Lb.right),
                Hb = Yb ? Math.min(bb.bottom - bb.top, Lb.bottom - Lb.top) : Math.min(bb.right - bb.left, Lb.right - Lb.left);
              return Vb > 0 && Vb >= Hb / 2
            })(Lb, Sb, Qb)) return;
          const Ab = TQ(bb, Lb, Qb);
          kQ(Ab) && Ab.forwardGap + Ab.toLength <= rb + 1 && Ab.forwardGap < fb && (fb = Ab.forwardGap, mb = Hb)
        })), mb
      },
      PQ = (bb, Lb) => {
        let Qb = -1,
          Yb = 1 / 0;
        return Lb.forEach(((Lb, Vb) => {
          const Hb = Math.max(Lb.left - bb.x, 0, bb.x - Lb.right),
            Sb = Math.max(Lb.top - bb.y, 0, bb.y - Lb.bottom),
            rb = Math.hypot(Hb, Sb);
          rb < Yb && (Yb = rb, Qb = Vb)
        })), Qb
      },
      gQ = (bb, Lb) => {
        const Qb = Math.min(bb.bottom - bb.top, Lb.bottom - Lb.top) / 2;
        return Math.abs(bb.top - Lb.top) > Qb ? bb.top - Lb.top : bb.left - Lb.left
      },
      JQ = bb => {
        let Lb = -1;
        for (let Qb = 0; Qb < bb.length; Qb++)(Lb < 0 || gQ(bb[Qb], bb[Lb]) < 0) && (Lb = Qb);
        return Lb
      };
    var eQ = Qb(2109),
      KQ = Qb(10901),
      pQ = Qb(10907);
    const MQ = bb => {
        if ("death" !== bb || "inGame" !== fb.c.get("gameState") || "off" === (0, wb.f)().quickChat || null === (0, eQ.d)()) return !1;
        const Lb = (0, Ab.h)("chat");
        return Lb !== (0, Ab.h)("menuConfirm") && Lb !== (0, Ab.h)("menuBack")
      },
      oQ = new KQ.d;
    var jQ = Qb(5719),
      IQ = Qb(10909),
      EQ = Qb(10911);
    const OQ = bb => {
        let Lb = null;
        for (const Qb of bb.querySelectorAll("[data-pad-tabs]"))(0, Rb.n)(Qb) && (!Lb || Number(Qb.dataset.padTabs) < Number(Lb.dataset.padTabs)) && (Lb = Qb);
        return Lb
      },
      BQ = (bb, Lb, Qb, Yb) => {
        bb.focusWhenFound((() => {
          const Vb = bb.pickInitial(Lb);
          if (Vb && !Qb.has(Vb) && (null === Yb || void 0 === Yb || !Yb.contains(Vb))) return Vb;
          const Hb = ((bb, Lb) => {
              const Qb = Lb => bb.getEnabledCandidates(Lb).filter((bb => !bb.closest("[data-pad-tabs]")));
              for (const Yb of (0, Rb.h)(Lb)) {
                const bb = Qb(Yb);
                if (bb.length > 0) return bb
              }
              return Qb(Lb)
            })(bb, Lb).filter((bb => !Qb.has(bb))),
            Sb = JQ(Hb.map((bb => bb.getBoundingClientRect())));
          return Sb >= 0 ? Hb[Sb] : null
        }), 3e3)
      },
      hQ = (bb, Lb, Qb, Yb) => {
        var Vb;
        const Hb = ((bb, Lb) => {
          if (0 === bb.length) return null;
          const Qb = bb.findIndex((bb => "true" === bb.dataset.padSelected));
          return Qb < 0 ? Lb > 0 ? bb[0] : bb[bb.length - 1] : bb[(Qb + Lb + bb.length) % bb.length]
        })([...Qb.querySelectorAll("[data-pad-tab]")].filter((bb => (0, Rb.n)(bb) && !(0, Rb.q)(bb))), Yb);
        if (!Hb) return;
        const Sb = null !== (Vb = null === bb || void 0 === bb ? void 0 : bb.getFocused()) && void 0 !== Vb ? Vb : null,
          rb = !(null === Sb || void 0 === Sb || !Sb.isConnected) && Qb.contains(Sb),
          fb = bb && !rb ? new Set(bb.getEnabledCandidates(Lb)) : null;
        (0, yb.e)(Hb), bb && (fb ? BQ(bb, Lb, fb, Qb) : bb.setFocus(Hb, {
          byUser: !0
        }))
      },
      tQ = bb => {
        var Lb;
        const Qb = Ib(null !== (Lb = eb(bb, "x")) && void 0 !== Lb ? Lb : bb),
          Yb = (0, Rb.d)(bb).filter((bb => !(0, Rb.q)(bb))),
          Vb = Yb.filter((bb => Eb(bb.getBoundingClientRect(), Qb)));
        return (Vb.length > 0 ? Vb : Yb).sort(((bb, Lb) => gQ(bb.getBoundingClientRect(), Lb.getBoundingClientRect())))
      },
      CQ = (bb, Lb, Qb) => {
        const Yb = [...Lb.querySelectorAll("[data-pad-row]")].filter(Rb.n),
          Vb = bb.getFocused(),
          Hb = Vb ? Yb.findIndex((bb => bb.contains(Vb))) : -1;
        let Sb = 0,
          rb = Qb > 0 ? 0 : Yb.length - 1;
        if (Hb >= 0 && Vb) Sb = Math.max(0, tQ(Yb[Hb]).indexOf(Vb)), rb = Hb + Qb;
        else if (Vb) {
          const bb = Vb.getBoundingClientRect(),
            Lb = Yb.map((Lb => {
              const Yb = Lb.getBoundingClientRect();
              return Qb > 0 ? Yb.top >= bb.top : Yb.bottom <= bb.bottom
            }));
          rb = Qb > 0 ? Lb.indexOf(!0) : Lb.lastIndexOf(!0)
        }
        for (let fb = rb; fb >= 0 && fb < Yb.length; fb += Qb) {
          const Lb = tQ(Yb[fb]);
          if (Lb.length > 0) return void bb.setFocus(Lb[Math.min(Sb, Lb.length - 1)], {
            byUser: !0
          })
        }
      },
      qQ = (bb, Lb, Qb) => {
        var Yb, Vb;
        const Hb = null !== (Yb = null === bb || void 0 === bb ? void 0 : bb.getFocused()) && void 0 !== Yb ? Yb : null,
          Sb = null !== Hb && void 0 !== Hb && Hb.closest("[data-pad-row]") ? "x" : "y",
          rb = null !== (Vb = Hb ? eb(Hb, Sb, Lb) : null) && void 0 !== Vb ? Vb : pb(Lb, Sb);
        if (!rb) return;
        const fb = Hb ? (0, yb.A)(Hb) : null;
        if (jb(rb, Sb, Qb * ("y" === Sb ? rb.clientHeight : rb.clientWidth) * .85), !bb || !fb) return;
        const mb = Ib(rb),
          Ab = bb.getEnabledCandidates(Lb).filter((bb => rb.contains(bb) && Eb(bb.getBoundingClientRect(), mb))),
          Fb = PQ(fb, Ab.map((bb => bb.getBoundingClientRect())));
        Fb >= 0 && bb.setFocus(Ab[Fb], {
          scroll: !1,
          byUser: !0
        })
      };
    let uQ = null;
    const cQ = (bb, Lb) => {
        var Qb, Yb;
        const Vb = Lb.querySelector("[data-pad-friends-column]"),
          Hb = bb.getFocused();
        if (!Vb || !Hb || !Vb.contains(Hb)) return !1;
        const Sb = bb.getEnabledCandidates(Lb).filter((bb => !Vb.contains(bb))),
          rb = PQ((0, yb.A)(Hb), Sb.map((bb => bb.getBoundingClientRect()))),
          fb = null === (Qb = uQ) || void 0 === Qb ? void 0 : Qb.deref();
        return bb.setFocus(null !== fb && void 0 !== fb && fb.isConnected ? fb : null !== (Yb = Sb[rb]) && void 0 !== Yb ? Yb : null, {
          byUser: !0
        }), !0
      },
      yQ = bb => {
        const Lb = (0, Ab.h)(bb);
        return (0, Gb.D)(Lb) || mQ.w.some((bb => (0, Ab.h)(bb) === Lb)) ? null : Lb
      },
      WQ = (bb, Lb) => {
        const Qb = yQ(Lb);
        return null !== Qb && bb.wasPressed(Qb)
      },
      DQ = function(bb, Lb, Qb) {
        let Yb = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const Vb = (bb => {
            var Lb, Qb;
            return null !== (Lb = null === (Qb = OQ(bb)) || void 0 === Qb ? void 0 : Qb.querySelector("[data-pad-tab][data-pad-selected='true']")) && void 0 !== Lb ? Lb : null
          })(Lb),
          Hb = bb && Vb ? new Set(bb.getEnabledCandidates(Lb)) : null;
        (0, SQ.e)(), Qb === rQ.p.SETTINGS && (0, fQ.k)(fb.c.get("openEverythingMenuName")) ? fb.c.set({
          openEverythingMenuName: Qb
        }) : (0, fQ.D)((0, EQ.c)("padMenuShortcut"), Qb, Yb), bb && Hb && Vb && BQ(bb, Lb, Hb, Vb.closest("[data-pad-tabs]"))
      },
      UQ = bb => null !== bb.closest(".Dropdown-root") || null !== bb.querySelector(".Dropdown-root.is-open"),
      ZQ = bb => null !== (0, IQ.c)() && "popup" !== bb.layer.kind && !OQ(bb.root) && !UQ(bb.root),
      nQ = (0, Tb.e)(Gb.V),
      vQ = (0, Tb.e)(Gb.V),
      RQ = (bb, Lb, Qb) => {
        if (((bb, Lb) => {
            const Qb = (0, Ab.h)("chat");
            return MQ(Lb) && bb.isHeld(Qb) ? "hold" === oQ.update(bb.wasPressed(Qb), bb.isHeld(Qb), performance.now(), kb.e[(0, wb.f)().tapHoldTime].wheelMs) && (Fb.c.consumeButton(Qb), mb.i.YF(pQ.l), !0) : (oQ.release(), !1)
          })(Lb, Qb.layer.kind)) return !0;
        const Yb = Qb.root;
        for (const [Sb, rb] of [
            ["menuTabPrevious", -1],
            ["menuTabNext", 1]
          ])
          if (Lb.wasPressed((0, Ab.h)(Sb))) {
            const Lb = UQ(Yb) ? null : OQ(Yb);
            if (Lb) hQ(bb, Yb, Lb, rb);
            else if (ZQ(Qb)) {
              var Vb;
              const Lb = bb ? new Set(bb.getEnabledCandidates(Yb)) : null;
              null !== (Vb = (0, IQ.c)()) && void 0 !== Vb && Vb(rb) && bb && Lb && BQ(bb, Yb, Lb, null)
            } else bb && CQ(bb, Yb, rb);
            return !0
          } for (const [Sb, rb, fb] of [
            ["menuPageUp", -1, nQ],
            ["menuPageDown", 1, vQ]
          ]) {
          const Qb = (0, Ab.h)(Sb);
          if (Lb.wasPressed(Qb) && fb.reset(), fb.update(Lb.isHeld(Qb), performance.now())) return qQ(bb, Yb, rb), !0
        }
        const Hb = "popup" === Qb.layer.kind;
        return WQ(Lb, "pause") ? (Hb || (0, fQ.p)() && "menu" !== Qb.layer.kind || DQ(bb, Yb, (0, fQ.p)() ? rQ.p.SETTINGS : (0, jQ.b)()), !0) : !!WQ(Lb, "leaderboard") && ("home" === Qb.layer.kind ? (bb => {
          const Lb = [...bb.querySelectorAll("[data-pad-notifications]")].find(Rb.n);
          Lb && (0, yb.e)(Lb)
        })(Yb) : Hb || DQ(bb, Yb, rQ.p.LOBBY_LEADERBOARD, "inGame" === fb.c.get("gameState")), !0)
      },
      dQ = (bb, Lb, Qb) => {
        if (RQ(bb, Lb, Qb)) return !0;
        const Yb = "home" === Qb.layer.kind;
        if (Lb.wasPressed((0, Ab.h)("menuSecondary"))) {
          const Lb = bb.getFocused(),
            Vb = Lb ? wQ(Lb) : null;
          if (Vb) return (0, yb.e)(Vb), !0;
          if (Yb) {
            const Lb = Qb.root.querySelector("[data-pad-search] input");
            return Lb && (0, Rb.o)(Lb, Qb.root) ? (bb.setFocus(Lb, {
              byUser: !0
            }), (0, yb.e)(Lb)) : fb.c.set({
              searchOpen: !0
            }), !0
          }
        }
        return !(!Yb || !WQ(Lb, "inventory")) && (((bb, Lb) => {
          var Qb, Yb;
          const Vb = Lb.querySelector("[data-pad-friends-column]");
          if (!Vb || !(0, Rb.n)(Vb)) return void(0, fQ.D)((0, EQ.c)("padMenuShortcut"), rQ.p.SOCIAL);
          if (cQ(bb, Lb)) return;
          const Hb = null !== (Qb = null === (Yb = Vb.querySelector("[data-pad-friends-start]")) || void 0 === Yb ? void 0 : Yb.getBoundingClientRect().top) && void 0 !== Qb ? Qb : -1 / 0,
            Sb = bb.getEnabledCandidates(Vb),
            rb = Sb.filter((bb => bb.getBoundingClientRect().top >= Hb)),
            fb = rb.length > 0 ? rb : Sb,
            mb = JQ(fb.map((bb => bb.getBoundingClientRect())));
          bb.setFocus(mb >= 0 ? fb[mb] : null, {
            byUser: !0
          })
        })(bb, Qb.root), !0)
      },
      bY = bb => {
        var Lb, Qb, Yb;
        const Vb = (0, yb.B)(bb);
        if (null !== Vb) return Vb;
        const Hb = (null !== (Lb = null !== (Qb = null !== (Yb = bb.getAttribute("aria-label")) && void 0 !== Yb ? Yb : bb.getAttribute("title")) && void 0 !== Qb ? Qb : bb.textContent) && void 0 !== Lb ? Lb : "").replace(/\s+/g, " ").trim();
        return Hb ? `${bb.tagName}:${Hb.slice(0,100)}` : null
      };
    class LY {
      constructor() {
        this.remembered = new Map, this.history = []
      }
      enter(bb) {
        const Lb = this.history.indexOf(bb);
        if (Lb >= 0) {
          for (const bb of this.history.splice(Lb + 1)) this.remembered.delete(bb);
          return !0
        }
        return this.remembered.delete(bb), this.history.push(bb), this.history.length > 32 && this.forget(this.history[0]), !1
      }
      forget(bb) {
        this.remembered.delete(bb);
        const Lb = this.history.indexOf(bb);
        Lb >= 0 && this.history.splice(Lb, 1)
      }
      remember(bb, Lb, Qb, Yb) {
        const Vb = bY(Lb),
          Hb = (0, yb.B)(Lb),
          Sb = null !== Hb && ((bb, Lb) => {
            let Qb = 0;
            for (const Yb of bb.querySelectorAll("[data-pad-key], [href]"))
              if ((Yb.getAttribute("data-pad-key") === Lb || Yb.getAttribute("href") === Lb) && (Qb++, Qb > 1)) return !0;
            return !1
          })(Qb, Hb) ? Math.max(0, this.twins(Yb(), Hb).indexOf(Lb)) : 0;
        this.remembered.set(bb, {
          element: new WeakRef(Lb),
          identity: Vb,
          ordinal: Sb
        })
      }
      has(bb) {
        return this.remembered.has(bb)
      }
      recall(bb, Lb) {
        var Qb, Yb;
        const Vb = this.remembered.get(bb);
        if (!Vb) return null;
        const Hb = Vb.element.deref();
        if (Hb && Lb.includes(Hb)) return Hb;
        if (null === Vb.identity) return null;
        const Sb = this.twins(Lb, Vb.identity);
        return null !== (Qb = null !== (Yb = Sb[Vb.ordinal]) && void 0 !== Yb ? Yb : Sb[0]) && void 0 !== Qb ? Qb : null
      }
      twins(bb, Lb) {
        return bb.filter((bb => bY(bb) === Lb))
      }
    }
    var QY = Qb(1551);
    const YY = bb => {
        const Lb = [];
        let Qb = bb;
        for (; Qb && Qb !== document.body;) {
          const bb = getComputedStyle(Qb).zIndex;
          "auto" !== bb && Lb.push(Number(bb) || 0), Qb = Qb.parentElement
        }
        return Lb.reverse()
      },
      VY = (bb, Lb) => {
        const Qb = ((bb, Lb) => {
          const Qb = Math.max(bb.length, Lb.length);
          for (let Hb = 0; Hb < Qb; Hb++) {
            var Yb, Vb;
            const Qb = (null !== (Yb = bb[Hb]) && void 0 !== Yb ? Yb : 0) - (null !== (Vb = Lb[Hb]) && void 0 !== Vb ? Vb : 0);
            if (0 !== Qb) return Qb
          }
          return 0
        })(YY(bb), YY(Lb));
        if (0 !== Qb) return Qb > 0;
        if (bb.contains(Lb)) return !1;
        if (Lb.contains(bb)) return !0;
        const Yb = bb.compareDocumentPosition(Lb);
        return !!(Yb & Node.DOCUMENT_POSITION_PRECEDING) || !(Yb & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      HY = (bb, Lb) => {
        var Qb;
        return null !== (Qb = VY(bb.root, Lb.root)) && void 0 !== Qb ? Qb : bb.order > Lb.order
      },
      SY = (bb, Lb) => Lb.some((Lb => !Lb.contains(bb) && !bb.contains(Lb) && !0 === VY(Lb, bb)));
    let rY = null,
      fY = null,
      mY = -1;
    const AY = () => {
        var bb;
        const Lb = null === (bb = document.timeline) || void 0 === bb ? void 0 : bb.currentTime,
          Qb = "number" === typeof Lb ? Lb : null;
        if (null !== Qb && Qb === fY && mY === (0, QY.e)()) return rY;
        let Yb = null;
        const Vb = [],
          Hb = [...document.querySelectorAll("[data-pad-covers]")].filter(Rb.n);
        for (const Sb of (0, QY.f)()) {
          const bb = Sb.getRoot(),
            Lb = !!bb && (0, Rb.n)(bb) && !SY(bb, Hb);
          if (Sb.shown && !Lb && Vb.push(Sb), Sb.shown = Lb, !bb || !Lb) continue;
          const Qb = {
            layer: Sb,
            root: bb,
            order: Sb.order
          };
          Yb && !HY(Qb, Yb) || (Yb = Qb)
        }
        rY = Yb, fY = Qb, mY = (0, QY.e)();
        for (const Sb of Vb)(0, QY.i)(Sb);
        return rY
      },
      FY = () => {
        const bb = AY();
        return !(null === bb || void 0 === bb || !bb.layer.close) && (bb.layer.close(), fY = null, !0)
      },
      wY = () => {
        var bb, Lb;
        return null !== (bb = null === (Lb = AY()) || void 0 === Lb ? void 0 : Lb.root) && void 0 !== bb ? bb : null
      },
      XY = bb => bb ? {
        ...bb,
        root: wY()
      } : null;
    let GY = null,
      TY = null,
      kY = (0, wb.f)().menuNavigation,
      iY = null;
    const aY = new sb;
    let lY = null;
    mb.i.subscribe(wb.d, (() => {
      const bb = (0, wb.f)().menuNavigation;
      bb !== kY && (kY = bb, GY = null, TY = null)
    }));
    const NY = () => {
        var bb;
        return null !== (bb = GY) && void 0 !== bb ? bb : (0, wb.f)().menuNavigation
      },
      sY = bb => {
        if (gY()) {
          if (iY = XY(bb), "hybrid" === NY()) return aY.lock(), void(TY = TY ? null : wY());
          GY = "focus" === NY() ? "cursor" : "focus"
        }
      },
      xY = () => {
        const bb = iY;
        return iY = null, bb
      };
    let zY = {
      root: null,
      firstSeenMs: -1 / 0,
      atMs: -1 / 0,
      has: !1
    };
    const PY = function(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const Qb = zY.root === bb,
          Yb = Qb ? zY.firstSeenMs : Lb,
          Vb = zY.has || Lb - Yb > 1e3;
        return (!Qb || !Vb || Lb - zY.atMs > 250) && (zY = {
          root: bb,
          firstSeenMs: Yb,
          atMs: Lb,
          has: (0, Rb.l)(bb)
        }), zY.has
      },
      gY = () => {
        const bb = wY();
        return null !== bb && PY(bb)
      },
      JY = () => {
        const bb = AY();
        return TY && (null === bb || void 0 === bb ? void 0 : bb.root) !== TY && (TY = null), (bb => {
          let {
            mode: Lb,
            hasLayer: Qb,
            hasCandidates: Yb,
            hybridCursorEngaged: Vb
          } = bb;
          return Qb ? "cursor" !== Lb && Yb() ? "hybrid" === Lb && Vb ? "cursor" : "focus" : "cursor" : null
        })({
          mode: NY(),
          hasLayer: null !== bb,
          hasCandidates: () => null !== bb && PY(bb.root),
          hybridCursorEngaged: null !== TY
        })
      },
      eY = () => "hybrid" === NY() && gY(),
      KY = "pad-focused";
    var pY = Qb(6119),
      MY = Qb(7060);
    const oY = "[data-pad-destructive]",
      jY = `${oY}, [data-pad-back]`,
      IY = bb => ({
        rect: bb.getBoundingClientRect(),
        destructive: bb.matches(oY),
        closes: null !== bb.closest("[data-pad-close-button]"),
        unavailable: bb.matches("[data-pad-unavailable]")
      }),
      EY = bb => {
        let {
          destructive: Lb,
          closes: Qb,
          unavailable: Yb
        } = bb;
        return Lb ? Qb ? 2 : 3 : Yb ? 1 : 0
      },
      OY = bb => {
        let Lb = -1;
        for (let Qb = 0; Qb < bb.length; Qb++) {
          if (Lb < 0) {
            Lb = Qb;
            continue
          }
          const Yb = bb[Qb],
            Vb = bb[Lb];
          EY(Yb) === EY(Vb) ? gQ(Yb.rect, Vb.rect) < 0 && (Lb = Qb) : EY(Yb) < EY(Vb) && (Lb = Qb)
        }
        return Lb
      },
      BY = "[data-pad-tabs]",
      hY = "[data-pad-tab]",
      tY = (bb, Lb) => {
        const Qb = bb.querySelector(`${hY}[data-pad-selected='true']`);
        return Qb && Lb.includes(Qb) ? Qb : null
      },
      CY = (bb, Lb) => {
        let Qb = Lb;
        for (let Yb = Lb.parentElement; Yb && !Yb.contains(bb); Yb = Yb.parentElement) Qb = Yb;
        return Qb
      };
    class qY {
      constructor() {
        this.contentReturn = null
      }
      redirect(bb, Lb, Qb, Yb) {
        var Vb, Hb;
        const Sb = bb.closest(BY),
          rb = Lb.closest(BY);
        var fb;
        if (rb && rb !== Sb) return Sb || (this.contentReturn = new WeakRef(bb)), null !== (fb = tY(rb, Qb)) && void 0 !== fb ? fb : Lb;
        if (!Sb || rb) return Lb;
        const mb = CY(bb, Lb),
          Ab = null === (Vb = this.contentReturn) || void 0 === Vb ? void 0 : Vb.deref();
        return Ab && mb.contains(Ab) && Qb.includes(Ab) ? Ab : null !== (Hb = this.pickRegionStart(mb, eb(Lb, "y", Yb), Qb)) && void 0 !== Hb ? Hb : Lb
      }
      findTabContent(bb, Lb, Qb) {
        const Yb = bb.closest(BY);
        if (!Yb || !bb.matches(hY) || Yb.contains(Lb)) return null;
        const Vb = Lb.closest(BY);
        if (Vb && Number(Vb.dataset.padTabs) <= Number(Yb.dataset.padTabs)) return null;
        const Hb = CY(bb, Lb);
        return Qb.some((bb => Hb.contains(bb) && !bb.closest(jY))) || !Lb.closest(jY) ? Hb : null
      }
      pickContentStart(bb, Lb, Qb) {
        return this.contentReturn = null, this.pickRegionStart(bb, eb(bb, "y", Qb), Lb)
      }
      pickReplacedContentStart(bb, Lb, Qb, Yb) {
        if (!Lb.contains(bb)) return null;
        const Vb = CY(Lb, bb),
          Hb = Qb.filter((bb => Lb.contains(bb) && !Vb.contains(bb) && !bb.closest(jY)));
        return 0 === Hb.length ? null : (this.contentReturn = null, this.pickRegionStart(Lb, eb(Hb[0], "y", Yb), Hb))
      }
      backToStrip(bb, Lb, Qb) {
        if (bb.closest(BY)) return null;
        const Yb = OQ(Qb);
        for (const Vb of Qb.querySelectorAll(BY)) {
          if (Number(Vb.dataset.padTabs) <= 1 || Vb === Yb) continue;
          const Hb = tY(Vb, Lb),
            Sb = Hb ? CY(bb, Vb).parentElement : null;
          if (Hb && Sb && Sb !== Qb && Qb.contains(Sb)) return this.contentReturn = new WeakRef(bb), Hb
        }
        return null
      }
      pickRegionStart(bb, Lb, Qb) {
        const Yb = Ib(Lb),
          Vb = bb => {
            const Lb = Qb.filter((Lb => bb.contains(Lb) && !Lb.closest(BY) && Eb(Lb.getBoundingClientRect(), Yb))),
              Vb = OY(Lb.map(IY));
            return Vb >= 0 ? Lb[Vb] : null
          };
        for (const Hb of (0, Rb.h)(bb)) {
          const bb = Vb(Hb);
          if (bb) return bb
        }
        for (const Hb of bb.querySelectorAll(BY)) {
          const bb = tY(Hb, Qb);
          if (bb) return bb
        }
        return Vb(bb)
      }
    }
    const uY = "[data-pad-default-focus], .Dropdown-option.is-selected",
      cY = ".Dropdown-root.is-open > .Dropdown-menu",
      yY = "[data-pad-no-step-in]",
      WY = "[data-pad-tabs]",
      DY = "[data-pad-press-area]",
      UY = bb => {
        let Lb = bb;
        for (let Qb = 0; Lb && Qb <= 4; Qb++, Lb = Lb.parentElement) {
          const Qb = Lb.querySelector(".CircleInfo");
          if (Qb) return Lb === bb || Lb.querySelectorAll(Rb.b).length <= 1 ? Qb : null;
          if (Lb !== bb && Lb.querySelectorAll(Rb.b).length > 1) return null
        }
        return null
      },
      ZY = (bb, Lb, Qb) => {
        (0, yb.q)(bb, Lb, Qb);
        const Yb = null !== bb && void 0 !== bb && bb.isConnected ? UY(bb) : null,
          Vb = UY(Lb);
        Yb !== Vb && (0, yb.q)(Yb, Vb, Vb ? (0, yb.A)(Vb) : Qb, {
          leaveBelow: bb,
          enterBelow: Lb
        })
      },
      nY = bb => bb.getBoundingClientRect(),
      vY = (bb, Lb, Qb) => {
        const Yb = new Set(Qb);
        for (let Vb = bb; Vb; Vb = Vb === Lb ? null : Vb.parentElement)
          if (Yb.has(Vb)) return Vb;
        return null
      },
      RY = (bb, Lb) => !bb.root || bb.root === Lb || Lb.matches(cY) && bb.root.contains(Lb);
    const dY = new class {
      constructor() {
        this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new LY, this.tabStripNav = new qY, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepeatKey = null, this.confirmRepeated = !1, this.confirmRepeat = (0, Tb.e)(Gb.q), this.dpadRepeats = new Map(Gb.y.map((bb => [bb, (0, Tb.e)(Gb.z)]))), this.stickRepeat = new Gb.d((0, Tb.e)(Gb.Z)), this.lastRefocusCheckMs = -1 / 0, this.enteredLayerAtMs = 0, this.lastFocusedCentre = null, this.lastActivatedKey = null, this.lastActivated = null, this.lastActivatedAtMs = -1 / 0, this.pendingFocus = null, this.tabOpenWait = null, this.retryMove = null, this.scrollRemainder = {
          x: 0,
          y: 0
        }, this.wasActive = !1, this.layerKind = null, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.listeners = new Set, this.dropdownLayers = new WeakMap, this.dropdownLayerCounter = 0
      }
      install() {
        const bb = Fb.c.register({
            name: "focus",
            isActive: () => (0, Xb.i)() && "focus" === JY(),
            onFrame: bb => {
              this.onFrame(bb)
            },
            onDeactivate: () => {
              this.deactivate()
            },
            wakePressActs: bb => (0, Fb.e)(bb) || bb === (0, Ab.h)("menuConfirm") && (0, yb.J)((0, Xb.b)())
          }),
          Lb = (0, QY.k)((bb => {
            const Lb = (0, QY.n)(bb);
            null === bb.memoryKey && this.memory.forget(Lb), Lb === this.layerKey && (this.layerKey = null)
          }));
        let Qb = -1 / 0;
        const Yb = Sb.f.onFrame((bb => {
            (0, Xb.i)() || bb.timestampMs - Qb < 100 || (Qb = bb.timestampMs, AY())
          })),
          Vb = bb => {
            bb.isTrusted && bb.target instanceof Element && Sb.f.getActivePad() && this.noteChosenStop(bb.target)
          };
        return document.addEventListener("click", Vb, !0), () => {
          bb(), Lb(), Yb(), document.removeEventListener("click", Vb, !0), this.deactivate()
        }
      }
      noteChosenStop(bb) {
        var Lb, Qb;
        const Yb = AY();
        if (!Yb || !Yb.root.contains(bb)) return;
        const Vb = null !== (Lb = null === (Qb = bb.closest(".Dropdown-root")) || void 0 === Qb ? void 0 : Qb.querySelector(".Dropdown-control")) && void 0 !== Lb ? Lb : bb,
          Hb = vY(Vb, Yb.root, this.getEnabledCandidates(Yb.root));
        if (!Hb) return;
        const Sb = (0, QY.n)(Yb.layer);
        Sb === this.layerKey && Yb.root === this.layerRoot || this.beginLayer(Yb, Sb), this.wasActive ? this.setFocus(Hb, {
          scroll: !1,
          byUser: !0
        }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = Hb, this.lastFocusedCentre = (0, yb.A)(Hb), this.rememberFocus(Hb), this.notify())
      }
      getFocused() {
        return this.focused
      }
      isActive() {
        return this.wasActive
      }
      onChange(bb) {
        return this.listeners.add(bb), () => {
          this.listeners.delete(bb)
        }
      }
      notify() {
        for (const bb of this.listeners) bb()
      }
      deactivate() {
        var bb;
        if (this.wasActive) {
          this.wasActive = !1, this.layerKind = null, this.confirmPressedOn = null, this.retryMove = null, this.pendingFocus = null;
          for (const bb of this.dpadRepeats.values()) bb.reset();
          this.stickRepeat.reset(), null !== (bb = this.focused) && void 0 !== bb && bb.isConnected && ZY(this.focused, null, (0, yb.A)(this.focused)), this.notify()
        }
      }
      setFocus(bb) {
        var Lb;
        let {
          scroll: Qb = !0,
          byUser: Yb = !1
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (Yb && (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1), bb === this.focused) return;
        const Vb = null !== (Lb = this.focused) && void 0 !== Lb && Lb.isConnected ? this.focused : null;
        if (this.focused = bb, bb) {
          Qb && (bb.classList.add(KY), bb.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: "instant"
          })), Yb && ((bb, Lb) => {
            const Qb = Lb.closest("[data-pad-friends-column]");
            Qb && bb && !Qb.contains(bb) && (uQ = new WeakRef(bb))
          })(Vb, bb);
          const Lb = (0, yb.A)(bb);
          this.lastFocusedCentre = Lb, this.movedInLayer && this.rememberFocus(bb), ZY(Vb, bb, Lb), "false" === bb.getAttribute("aria-pressed") && bb.closest("[data-pad-select-on-focus]") && (0, yb.e)(bb)
        } else Vb && ZY(Vb, null, (0, yb.A)(Vb));
        this.notify()
      }
      rememberFocus(bb) {
        const Lb = this.layerRoot;
        this.layerKey && Lb && this.memory.remember(this.layerKey, bb, Lb, (() => this.getEnabledCandidates(Lb)))
      }
      noteCursorActivation(bb) {
        const Lb = AY();
        if (!Lb || !Lb.root.contains(bb)) return;
        const Qb = this.getEnabledCandidates(Lb.root),
          Yb = new Set(Qb);
        let Vb = bb;
        for (; Vb && !Yb.has(Vb);) Vb = Vb === Lb.root ? null : Vb.parentElement;
        if (!(Vb instanceof HTMLElement)) return;
        const Hb = (0, QY.n)(Lb.layer);
        this.memory.enter(Hb), this.memory.remember(Hb, Vb, Lb.root, (() => Qb))
      }
      notePageEnteredByCursor(bb) {
        return this.memory.enter(bb)
      }
      recallStop(bb, Lb) {
        return this.findRemembered(bb, Lb)
      }
      focusWhenFound(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500,
          Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.pendingFocus = {
          find: bb,
          untilMs: performance.now() + Lb,
          holdWhile: Qb
        }
      }
      getEnabledCandidates(bb) {
        return (0, Rb.d)(bb).filter((bb => !(0, Rb.q)(bb)))
      }
      onFrame(bb) {
        var Lb;
        const Qb = AY();
        if (!Qb) return;
        const Yb = null !== (Lb = this.findOpenDropdown(Qb)) && void 0 !== Lb ? Lb : Qb,
          Vb = performance.now(),
          Hb = (0, QY.n)(Yb.layer);
        if (Hb !== this.layerKey || Yb.root !== this.layerRoot) {
          const Lb = this.focused;
          if (null !== this.layerKey && Yb.root === this.layerRoot && Lb && (0, Rb.o)(Lb, Yb.root)) this.continueLayer(Hb, Lb), this.wasActive || this.resume(Yb.root, Vb);
          else {
            const Lb = !this.wasActive && !bb.wokeDevice,
              Sb = "death" === this.layerKind || Lb,
              rb = this.enterLayer(Yb, Hb);
            "popup" !== Yb.layer.kind || Yb !== Qb || rb ? "menu" === Yb.layer.kind && Sb && "inGame" === fb.c.get("gameState") && !(0, SQ.f)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = Vb + pY.c) : (this.pressGuardExtends = Lb, this.pressGuardUntilMs = Vb + (Lb ? pY.c : Sb ? 500 : 250))
          }
        } else this.wasActive || this.resume(Yb.root, Vb);
        if (this.layerKind = Yb.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), bb.wokeDevice && this.focusPointedStop(Yb.root), this.validateFocus(Yb, Vb), Vb < this.pressGuardUntilMs && this.pressGuardExtends && (bb.wasPressed((0, Ab.h)("menuConfirm")) || bb.wasPressed((0, Ab.h)("menuBack"))) && (this.pressGuardUntilMs = Vb + pY.c), Vb >= this.pressGuardUntilMs && this.handleButtons(bb, Yb)) return;
        const Sb = "hybrid" === NY();
        if (Sb && (bb => {
            const Lb = wY();
            return Lb !== lY && (lY = Lb, aY.lock()), aY.update(bb, (0, wb.f)().moveDeadzone)
          })(bb.leftStick)) return rb = this.getHandoff(), iY = XY(rb), TY = wY(), void Fb.c.handOffHeldInput();
        var rb;
        this.handleDirections(bb, Yb, Vb, !Sb), this.handleScroll(bb, Yb)
      }
      findOpenDropdown(bb) {
        const Lb = bb.root.querySelector(cY);
        if (!Lb || !(0, Rb.n)(Lb)) return null;
        let Qb = this.dropdownLayers.get(Lb);
        return Qb || (this.dropdownLayerCounter++, Qb = {
          id: `dropdown-${this.dropdownLayerCounter}`,
          kind: bb.layer.kind,
          getRoot: () => Lb,
          close: () => {
            (0, yb.k)(Lb)
          },
          memoryKey: null
        }, this.dropdownLayers.set(Lb, Qb)), {
          layer: Qb,
          root: Lb,
          order: bb.order
        }
      }
      focusPointedStop(bb) {
        const Lb = (0, Xb.b)(),
          Qb = Lb ? document.elementFromPoint(Lb.x, Lb.y) : null;
        if (!Qb || !bb.contains(Qb)) return;
        const Yb = vY(Qb, bb, this.getEnabledCandidates(bb));
        Yb && this.setFocus(Yb, {
          scroll: !1,
          byUser: !0
        })
      }
      enterLayer(bb, Lb) {
        const Qb = this.beginLayer(bb, Lb),
          Yb = xY();
        return Yb && RY(Yb, bb.root) ? (this.takeOver(bb.root, Yb, this.enteredLayerAtMs), Qb) : (this.restoreLayerFocus(bb.root, Qb), Qb)
      }
      beginLayer(bb, Lb) {
        return this.layerKey = Lb, this.layerRoot = bb.root, this.lastActivatedKey = null, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoreOnFocusLoss = !1, this.retryMove = null, this.pendingFocus = null, this.confirmPressedOn = null, this.lastRefocusCheckMs = -1 / 0, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.enteredLayerAtMs = performance.now(), this.lastFocusedCentre = null, this.memory.enter(Lb)
      }
      restoreLayerFocus(bb, Lb) {
        const Qb = Lb && this.layerKey ? this.findRemembered(bb, this.layerKey) : null;
        this.restoredFromMemory = null !== Qb, this.setFocus(null !== Qb && void 0 !== Qb ? Qb : this.pickInitial(bb, {
          waitForContent: !0
        }))
      }
      continueLayer(bb, Lb) {
        this.layerKey = bb;
        const Qb = this.memory.enter(bb);
        this.restoreOnFocusLoss = Qb, this.movedInLayer && !Qb && this.rememberFocus(Lb)
      }
      resume(bb, Lb) {
        var Qb;
        const Yb = xY();
        Yb && RY(Yb, bb) ? this.takeOver(bb, Yb, Lb) : null !== (Qb = this.focused) && void 0 !== Qb && Qb.isConnected && ZY(null, this.focused, (0, yb.A)(this.focused))
      }
      pickPreferred(bb) {
        var Lb;
        return null !== (Lb = this.layerKey ? this.findRemembered(bb, this.layerKey) : null) && void 0 !== Lb ? Lb : this.pickInitial(bb, {
          waitForContent: !0
        })
      }
      findRemembered(bb, Lb) {
        return this.memory.has(Lb) ? this.memory.recall(Lb, this.getEnabledCandidates(bb)) : null
      }
      getHandoff() {
        var bb, Lb, Qb;
        const Yb = null !== (bb = this.focused) && void 0 !== bb && bb.isConnected ? this.focused : null,
          Vb = null !== (Lb = this.layerRoot) && void 0 !== Lb && Lb.isConnected ? this.layerRoot : null;
        return {
          point: Yb ? (0, yb.A)(Yb) : null !== (Qb = this.lastFocusedCentre) && void 0 !== Qb ? Qb : this.getLayerStartPoint(Vb),
          element: Yb,
          direction: null
        }
      }
      getLayerStartPoint(bb) {
        if (!bb) return {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2
        };
        const Lb = this.pickInitial(bb, {
          includeDisabled: !0
        });
        return (0, yb.A)(null !== Lb && void 0 !== Lb ? Lb : bb)
      }
      takeOver(bb, Lb, Qb) {
        const {
          element: Yb,
          direction: Vb,
          point: Hb
        } = Lb, Sb = Yb instanceof HTMLElement && (0, Rb.o)(Yb, bb) ? Yb : null;
        if (!Vb) {
          const Lb = this.focused;
          return Sb ? this.setFocus(Sb, {
            scroll: !1,
            byUser: !0
          }) : this.focusNearest(bb, Hb), void(this.focused && this.focused === Lb && this.focused.isConnected && ZY(null, this.focused, (0, yb.A)(this.focused)))
        }
        if (this.dpadRepeats.get(Vb).update(!0, Qb), Sb) return this.setFocus(Sb, {
          scroll: !1,
          byUser: !0
        }), void this.move(bb, Vb, Qb, !0);
        const rb = this.getEnabledCandidates(bb),
          fb = rb.map(nY),
          mb = lQ(new DOMRect(Hb.x, Hb.y, 0, 0), fb, Vb),
          Ab = mb >= 0 ? mb : PQ(Hb, fb);
        this.setFocus(Ab >= 0 ? rb[Ab] : this.pickInitial(bb), {
          byUser: !0
        })
      }
      focusNearest(bb, Lb) {
        const Qb = this.getEnabledCandidates(bb),
          Yb = PQ(Lb, Qb.map(nY));
        this.setFocus(Yb >= 0 ? Qb[Yb] : this.pickInitial(bb), {
          byUser: !0
        })
      }
      pickDefault(bb) {
        let {
          includeDisabled: Lb = !1,
          exclude: Qb = null
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Yb = [...bb.querySelectorAll(uY)].filter((Yb => (null === Qb || void 0 === Qb || !Qb.has(Yb)) && (Lb ? (0, Rb.r)(Yb, bb) : (0, Rb.o)(Yb, bb)))),
          Vb = OY(Yb.map(IY));
        return Vb >= 0 ? Yb[Vb] : null
      }
      pickNewAreaStart(bb, Lb) {
        const Qb = [...bb.querySelectorAll(DY)].filter(Rb.n);
        for (const Yb of [...(0, Rb.h)(bb), ...Qb]) {
          if (Lb.has(Yb)) continue;
          const bb = this.getEnabledCandidates(Yb),
            Qb = OY(bb.map(IY));
          if (Qb >= 0) return bb[Qb]
        }
        return null
      }
      pickInitial(bb) {
        let {
          includeDisabled: Lb = !1,
          waitForContent: Qb = !1,
          enteredAtMs: Yb = this.enteredLayerAtMs
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Vb = this.pickDefault(bb, {
          includeDisabled: Lb
        });
        if (Vb) return Vb;
        const Hb = bb => Lb ? (0, Rb.d)(bb) : this.getEnabledCandidates(bb);
        let Sb = [];
        for (const wb of (0, Rb.h)(bb))
          if (Sb = Hb(wb), Sb.length > 0) break;
        if (0 === Sb.length) {
          if (Qb && performance.now() - Yb < 1e4 && (0, Rb.m)(bb)) return null;
          Sb = Hb(bb)
        }
        const rb = Sb.map(nY),
          fb = Ib(null),
          mb = Sb.filter(((bb, Lb) => Eb(rb[Lb], fb))),
          Ab = mb.length > 0 ? mb : Sb,
          Fb = OY(Ab.map(IY));
        return Fb >= 0 ? Ab[Fb] : null
      }
      validateFocus(bb, Lb) {
        if (this.pendingFocus) {
          var Qb, Yb;
          const Vb = this.pendingFocus.find();
          if (Vb && (0, Rb.o)(Vb, bb.root)) return this.pendingFocus = null, void this.setFocus(Vb, {
            byUser: !0
          });
          Lb > this.pendingFocus.untilMs && (null === (Qb = (Yb = this.pendingFocus).holdWhile) || void 0 === Qb || !Qb.call(Yb)) && (this.pendingFocus = null)
        }
        const Vb = this.focused,
          Hb = !!Vb && (0, Rb.o)(Vb, bb.root);
        if (!(!Hb && Vb && Vb === this.lastActivated && Lb - this.lastActivatedAtMs < 5e3 && bb.root.contains(Vb) && (0, Rb.n)(Vb) && (0, Rb.q)(Vb))) {
          if (!Hb && this.restoreOnFocusLoss && this.layerKey) return this.restoreOnFocusLoss = !1, this.movedInLayer = !1, this.scrolledInLayer = !1, this.enteredLayerAtMs = Lb, void this.restoreLayerFocus(bb.root, !0);
          if ((!Hb || !this.movedInLayer && !this.scrolledInLayer) && !(Lb - this.lastRefocusCheckMs < (Hb ? 200 : 50)))
            if (this.lastRefocusCheckMs = Lb, Hb) {
              const Qb = Lb - this.enteredLayerAtMs < 15e3 ? this.pickPreferred(bb.root) : null,
                Yb = null !== Qb && void 0 !== Qb ? Qb : this.restoredFromMemory ? null : this.pickDefault(bb.root);
              Yb && Yb !== Vb && this.setFocus(Yb)
            } else {
              if (this.lastFocusedCentre && this.movedInLayer) {
                const Lb = this.pendingFocus;
                return this.focusNearest(bb.root, this.lastFocusedCentre), void(this.pendingFocus = Lb)
              }
              this.setFocus(this.pickPreferred(bb.root))
            }
        }
      }
      handleButtons(bb, Lb) {
        if (bb.wasPressed((0, Ab.h)("menuToggleCursor"))) return sY(this.getHandoff()), !0;
        if (bb.wasPressed((0, Ab.h)("menuBack"))) {
          const bb = (0, yb.k)(Lb.root);
          return bb ? this.setFocus(bb, {
            byUser: !0
          }) : cQ(this, Lb.root) || ((0, yb.g)(Lb.root) ? this.returnToOpener(Lb.root) : this.backToStrip(Lb.root) || FY()), !0
        }
        const Qb = (0, Ab.h)("menuConfirm");
        var Yb, Vb;
        bb.wasPressed(Qb) && (this.confirmPressedOn = this.focused, this.confirmRepeatKey = null !== (Yb = null === (Vb = this.focused) || void 0 === Vb ? void 0 : Vb.getAttribute("data-pad-repeat")) && void 0 !== Yb ? Yb : null, this.confirmRepeated = bb.wokeDevice, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now()));
        if (bb.wasReleased(Qb)) {
          const bb = this.confirmPressedOn;
          if (this.confirmPressedOn = null, bb && !this.confirmRepeated && bb === this.focused && bb.isConnected && !(0, Rb.q)(bb)) {
            const Qb = bb.matches("[data-pad-tab]") ? bb.closest(WY) : null;
            Qb ? this.enterTab(bb, Qb, Lb.root, performance.now()) : this.activate(bb)
          }
          return !0
        }
        return this.repeatConfirm(bb, Qb), dQ(this, bb, Lb)
      }
      repeatConfirm(bb, Lb) {
        const Qb = this.confirmPressedOn;
        Qb && null !== this.confirmRepeatKey && bb.isHeld(Lb) && (Qb === this.focused && Qb.isConnected && !(0, Rb.q)(Qb) && Qb.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? Qb.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.confirmRepeated = !0, this.activate(Qb)) : this.confirmRepeatKey = null)
      }
      backToStrip(bb) {
        const Lb = this.focused;
        if (!(0, wb.f)().menuBackToCategories) return !1;
        const Qb = null !== Lb && void 0 !== Lb && Lb.isConnected ? this.tabStripNav.backToStrip(Lb, this.getEnabledCandidates(bb), bb) : null;
        return Qb && this.setFocus(Qb, {
          byUser: !0
        }), null !== Qb
      }
      returnToOpener(bb) {
        const Lb = this.lastActivatedKey;
        Lb && (this.lastActivatedKey = null, this.focusWhenFound((() => {
          var Qb;
          return null !== (Qb = this.getEnabledCandidates(bb).find((bb => (0, yb.B)(bb) === Lb))) && void 0 !== Qb ? Qb : null
        })))
      }
      activate(bb) {
        var Lb;
        if ((0, MY.e)(bb) || (0, yb.F)(bb)) return;
        this.lastActivatedKey = null !== (Lb = (0, yb.B)(bb)) && void 0 !== Lb ? Lb : this.lastActivatedKey, this.lastActivated = bb, this.lastActivatedAtMs = performance.now(), this.rememberFocus(bb);
        const Qb = this.layerRoot;
        if (Qb) {
          const Lb = new Set(Qb.querySelectorAll(uY)),
            Yb = new Set(Qb.querySelectorAll(`[data-pad-initial-area], ${DY}`)),
            Vb = this.lastActivatedAtMs;
          this.focusWhenFound((() => {
            var Vb;
            return (0, Rb.o)(bb, Qb) ? null : null !== (Vb = this.pickDefault(Qb, {
              exclude: Lb
            })) && void 0 !== Vb ? Vb : this.pickNewAreaStart(Qb, Yb)
          }), 5e3, (() => bb.isConnected && (0, Rb.q)(bb) && performance.now() - Vb < 6e4))
        }(0, yb.e)(bb), (0, yb.j)(bb)
      }
      handleDirections(bb, Lb, Qb, Yb) {
        const Vb = MQ(Lb.layer.kind) ? (0, Ab.h)("chat") : null;
        for (const rb of Gb.y) {
          this.dpadRepeats.get(rb).update(bb.isHeld(rb), Qb) && (rb !== Vb || bb.wasPressed(rb)) && this.move(Lb.root, rb, Qb, !0)
        }
        const Hb = Yb ? (0, Gb.i)(bb.leftStick, (0, wb.f)().moveDeadzone) : {
            x: 0,
            y: 0
          },
          Sb = this.stickRepeat.update((0, Gb._)(Hb), Qb);
        if (Sb && this.move(Lb.root, Sb, Qb, !0), this.retryMove && Qb >= this.retryMove.atMs) {
          const {
            direction: bb
          } = this.retryMove;
          this.retryMove = null, this.move(Lb.root, bb, Qb, !1)
        }
      }
      move(bb, Lb, Qb, Yb) {
        var Vb;
        let Hb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.pendingFocus && this.pendingFocus === (null === (Vb = this.tabOpenWait) || void 0 === Vb ? void 0 : Vb.wait) && Lb === this.tabOpenWait.direction) return;
        this.pendingFocus = null;
        const Sb = this.focused;
        if (!Sb || !Sb.isConnected) {
          const Lb = this.pickInitial(bb);
          return void(Lb && this.setFocus(Lb, {
            byUser: !0
          }))
        }
        const rb = "Left" === Lb || "Right" === Lb,
          fb = rb ? (0, MY.e)(Sb) : null;
        if (fb) return void fb.adjust("Left" === Lb ? -1 : 1);
        const mb = bb => null !== bb.closest("[data-pad-friends-column]"),
          Ab = mb(Sb),
          Fb = nY(Sb),
          wb = rb || Sb.closest(WY) ? null : (bb => {
            const Lb = new Map;
            return Qb => {
              const Yb = Qb.closest(WY);
              if (!Yb) return !1;
              let Vb = Lb.get(Yb);
              if (void 0 === Vb) {
                const Qb = nY(Yb);
                Vb = aQ(bb, Qb) && (Qb.right <= bb.left || Qb.left >= bb.right), Lb.set(Yb, Vb)
              }
              return Vb
            }
          })(Fb),
          Xb = null !== Sb.closest(yY),
          Gb = this.getEnabledCandidates(bb).filter((bb => bb !== Sb && (rb || mb(bb) === Ab) && !(null !== wb && void 0 !== wb && wb(bb)) && (Xb || !bb.closest(yY)))),
          Tb = Gb.map(nY),
          kb = eb(Sb, "y", bb),
          ib = Ib(kb);
        if (!Hb && !Eb(Fb, ib)) {
          const bb = Gb.filter(((bb, Lb) => Eb(Tb[Lb], ib)));
          if (bb.length > 0) {
            const Lb = {
              x: ib.left + ib.width / 2,
              y: ib.top + ib.height / 2
            };
            return void this.setFocus(bb[PQ(Lb, bb.map(nY))], {
              byUser: !0
            })
          }
        }
        const ab = rb ? ((bb, Lb, Qb) => {
            const Yb = nY(bb),
              Vb = bb.closest(WY),
              Hb = Vb ? nY(Vb) : null;
            return Lb.map(((Lb, Sb) => {
              const rb = Qb[Sb];
              if (rb.bottom > Yb.top && rb.top < Yb.bottom) return !0;
              const fb = Lb.closest(WY);
              if (Vb && Hb) return fb !== Vb && (null !== fb || rb.bottom <= Hb.top || rb.top >= Hb.bottom);
              if (fb) return !aQ(Yb, nY(fb));
              let mb = bb;
              for (let Qb = bb.parentElement; Qb && !Qb.contains(Lb); Qb = Qb.parentElement) mb = Qb;
              const Ab = nY(mb);
              return rb.right > Ab.left && rb.left < Ab.right
            }))
          })(Sb, Gb, Tb) : void 0,
          lb = rb && !Sb.closest(WY) ? (bb => bb.map((bb => !bb.closest(jY))))(Gb) : void 0,
          Nb = ((bb, Lb) => {
            const Qb = [];
            for (let Vb = bb; Vb; Vb = Vb.parentElement) Qb.push(Vb);
            const Yb = new Map;
            return Qb.forEach(((bb, Lb) => {
              Yb.set(bb, Qb.length - 1 - Lb)
            })), Lb.map((bb => {
              for (let Lb = bb; Lb; Lb = Lb.parentElement) {
                const bb = Yb.get(Lb);
                if (void 0 !== bb) return bb
              }
              return -1
            }))
          })(Sb, Gb),
          sb = rb ? "x" : "y",
          xb = eb(Sb, sb, bb);
        let zb = lQ(Fb, Tb, Lb, Nb, ab, lb);
        if (zb >= 0 && xb && !xb.contains(Gb[zb])) {
          const bb = Gb.flatMap(((bb, Lb) => xb.contains(bb) ? [Lb] : [])),
            Qb = Lb => Lb && bb.map((bb => Lb[bb])),
            Yb = lQ(Fb, bb.map((bb => Tb[bb])), Lb, bb.map((bb => Nb[bb])), Qb(ab), Qb(lb));
          zb = Yb >= 0 ? bb[Yb] : zb
        }
        if (zb >= 0) return void this.moveTo(Sb, Gb[zb], Gb, bb, Lb, Hb);
        if (!Yb) return;
        const Pb = "Right" === Lb || "Down" === Lb ? 1 : -1;
        if (xb && ob(xb, sb, Pb)) {
          const bb = "y" === sb ? xb.clientHeight : xb.clientWidth;
          jb(xb, sb, Pb * bb * .5), this.retryMove = {
            direction: Lb,
            atMs: Qb + 80
          }
        }
      }
      moveTo(bb, Lb, Qb, Yb, Vb, Hb) {
        const Sb = this.tabStripNav.findTabContent(bb, Lb, Qb);
        Sb && "true" !== bb.dataset.padSelected ? this.openTab(bb, Sb, Yb, Vb) : Hb && !Sb || this.setFocus(this.tabStripNav.redirect(bb, Lb, Qb, Yb), {
          byUser: !0
        })
      }
      openTab(bb, Lb, Qb, Yb) {
        const Vb = Lb.parentElement;
        (0, yb.e)(bb), this.focusWhenFound((() => "true" !== bb.dataset.padSelected ? null : Lb.isConnected ? this.tabStripNav.pickContentStart(Lb, this.getEnabledCandidates(Qb), Qb) : Vb ? this.tabStripNav.pickReplacedContentStart(bb, Vb, this.getEnabledCandidates(Qb), Qb) : null), 3e3), this.tabOpenWait = {
          wait: this.pendingFocus,
          direction: Yb
        }
      }
      enterTab(bb, Lb, Qb, Yb) {
        this.move(Qb, (bb => {
          const Lb = [...bb.querySelectorAll(hY)].filter((Lb => Lb.closest(BY) === bb));
          if (Lb.length >= 2) {
            const bb = Lb[0].getBoundingClientRect(),
              Qb = Lb[1].getBoundingClientRect();
            return Math.abs(Qb.top - bb.top) > Math.abs(Qb.left - bb.left) ? "Right" : "Down"
          }
          const Qb = bb.getBoundingClientRect();
          return Qb.height > Qb.width ? "Right" : "Down"
        })(Lb), Yb, !1, !0), this.focused !== bb || this.pendingFocus || this.activate(bb)
      }
      handleScroll(bb, Lb) {
        const Qb = (0, Gb.i)(bb.rightStick, .2);
        if (0 === Qb.x && 0 === Qb.y) return void(this.scrollRemainder = {
          x: 0,
          y: 0
        });
        const Yb = bb.dtMs / 1e3;
        for (const Hb of ["x", "y"]) {
          var Vb;
          const bb = Qb[Hb];
          if (0 === bb) continue;
          const Sb = null !== (Vb = eb(this.focused, Hb, Lb.root)) && void 0 !== Vb ? Vb : pb(Lb.root, Hb);
          if (!Sb) continue;
          const rb = Math.sign(bb) * bb * bb * 1500 * Yb + this.scrollRemainder[Hb],
            fb = Math.trunc(rb);
          this.scrollRemainder[Hb] = rb - fb, 0 !== fb && (jb(Sb, Hb, fb), this.scrolledInLayer = !0)
        }
      }
    };
    var bV = Qb(10431);
    var LV = Qb(10920),
      QV = Qb(10924);
    const YV = {
        duration: 80,
        strongMagnitude: .2,
        weakMagnitude: .2,
        needsPadInUse: !1
      },
      VV = {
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
          ...YV,
          minIntervalMs: 1e3
        },
        preview: {
          ...YV,
          minIntervalMs: 0
        }
      };
    const HV = new class {
        constructor(bb) {
          this.deps = bb, this.lastPlayedMs = {}, this.loggedFailure = !1, this.logFailure = bb => {
            this.loggedFailure || (this.loggedFailure = !0, console.warn("Controller vibration failed; further failures are not logged.", bb))
          }
        }
        play(bb, Lb) {
          const Qb = VV[bb];
          if (!this.deps.isVibrationOn() || Qb.needsPadInUse && !this.deps.isPadInUse()) return !1;
          const Yb = this.lastPlayedMs[bb];
          if (void 0 !== Yb && Lb - Yb < Qb.minIntervalMs) return !1;
          const Vb = this.deps.getActuator();
          if (!Vb) return !1;
          this.lastPlayedMs[bb] = Lb;
          const {
            duration: Hb,
            strongMagnitude: Sb,
            weakMagnitude: rb
          } = Qb;
          try {
            Vb.playEffect("dual-rumble", {
              duration: Hb,
              strongMagnitude: Sb,
              weakMagnitude: rb
            }).catch(this.logFailure)
          } catch (fb) {
            this.logFailure(fb)
          }
          return !0
        }
      }({
        getActuator: () => (bb => {
          const Lb = null === bb || void 0 === bb ? void 0 : bb.vibrationActuator;
          return "function" === typeof(null === Lb || void 0 === Lb ? void 0 : Lb.playEffect) ? Lb : null
        })(Sb.f.getActiveGamepad()),
        isVibrationOn: () => (0, wb.f)().vibration,
        isPadInUse: Xb.i
      }),
      SV = bb => {
        HV.play(bb, performance.now())
      };
    var rV = Qb(10440),
      fV = Qb(5003),
      mV = Qb(787),
      AV = Qb(40),
      FV = Qb(1066);
    class wV {
      constructor(bb) {
        this.deps = bb
      }
      check() {
        let bb = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const Lb = this.deps.isPadActive() ? this.deps.getPadFamily() : null;
        if (!Lb) return "skipped";
        const Qb = bb ? this.deps.getVisitId() : this.deps.peekVisitId();
        return null === Qb || this.deps.readReportedVisitId() === Qb ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(Qb), this.deps.FF(Lb, this.deps.getInputType()), "reported") : "notReady"
      }
    }
    const XV = "controllerUsageReportedVisit";
    var GV = Qb(1694),
      TV = Qb(2169),
      kV = Qb(1050),
      iV = Qb(1804),
      aV = Qb(1518);
    const lV = bb => ({
        translationKey: `controller:${bb}`
      }),
      NV = {
        A: "A",
        B: "B",
        X: "X",
        Y: "Y",
        LB: "LB",
        RB: "RB",
        LT: "LT",
        RT: "RT",
        View: lV("padButtonView"),
        Menu: lV("padButtonMenu"),
        LS: "L3",
        RS: "R3",
        Up: lV("padButtonDpadUp"),
        Down: lV("padButtonDpadDown"),
        Left: lV("padButtonDpadLeft"),
        Right: lV("padButtonDpadRight"),
        Home: lV("padButtonHome"),
        LeftStick: lV("padButtonLeftStick"),
        RightStick: lV("padButtonRightStick")
      },
      sV = {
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
          View: lV("padButtonCreate"),
          Menu: lV("padButtonOptions")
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
      xV = (bb, Lb) => {
        var Qb;
        const Yb = null !== (Qb = sV[bb][Lb]) && void 0 !== Qb ? Qb : NV[Lb];
        return "string" === typeof Yb ? Yb : (0, Vb.A)(aV.f.get().getCurrentLanguageCode(), Yb.translationKey)
      },
      zV = bb => {
        let {
          glyph: Lb,
          family: Qb,
          className: Yb
        } = bb;
        const Vb = (0, Xb.A)(),
          Hb = null !== Qb && void 0 !== Qb ? Qb : Vb,
          Sb = (0, rV.i)(Hb, Lb);
        return (0, tb.jsx)("span", {
          className: hb()("ControllerGlyph", Yb),
          role: "img",
          "aria-label": xV(Hb, Lb),
          style: {
            "--pad-glyph-mask": `url(${Sb})`,
            "--pad-glyph-aspect": (0, rV.e)(Hb, Lb)
          }
        })
      };
    var PV = Qb(2367);
    const gV = bb => {
      let {
        action: Lb
      } = bb;
      const {
        t: Qb
      } = (0, Vb.F)();
      switch (Lb.kind) {
        case "reload":
          return (0, tb.jsx)("span", {
            children: Qb("controller:gameplayReload")
          });
        case "specialAction":
          return null;
        case "customButton":
          return (0, tb.jsx)(PV.d, {
            text: Lb.description ? [{
              icon: Lb.icon
            }, ` ${Lb.description}`] : [{
              icon: Lb.icon
            }]
          });
        case "touchButton":
          return (0, tb.jsx)(PV.d, {
            text: Lb.label
          })
      }
    };
    var JV = Qb(10927);
    const eV = bb => {
      let {
        hold: Lb
      } = bb;
      return (0, tb.jsx)("div", {
        className: "DropStackFillTrack",
        style: {
          "--pad-drop-stack-hold": `${Lb.holdMs}ms`
        },
        children: (0, tb.jsx)("div", {
          className: "DropStackFillBar"
        })
      }, Lb.id)
    };
    var KV = Qb(10938),
      pV = Qb(10941),
      MV = Qb(10948),
      oV = Qb(10935);
    const jV = () => {
        const {
          gameState: bb
        } = (0, fb.m)(["gameState"]), Lb = (0, Xb.y)(), [Yb, Vb] = (0, Ob.useState)(!1), [Hb, Sb] = (0, Ob.useState)(!1);
        return (0, Ob.useEffect)((() => {
          "inGame" === bb && Vb(!0)
        }), [bb]), (0, Ob.useEffect)((() => {
          if (!Yb) return;
          let bb = null,
            Lb = !1;
          return (kV.I ? Promise.all([Qb.e(93), Qb.e(119), Qb.e(340), Qb.e(341), Qb.e(291), Qb.e(275), Qb.e(118), Qb.e(144)]).then((() => Qb(44730))).then((bb => bb.startWasmPadGameplay)) : Promise.all([Qb.e(93), Qb.e(126), Qb.e(298), Qb.e(297), Qb.e(97), Qb.e(94), Qb.e(98), Qb.e(95), Qb.e(96), Qb.e(223), Qb.e(294), Qb.e(314), Qb.e(100), Qb.e(119), Qb.e(285), Qb.e(124), Qb.e(300), Qb.e(227), Qb.e(147), Qb.e(145), Qb.e(99), Qb.e(115), Qb.e(193), Qb.e(194), Qb.e(291), Qb.e(226)]).then((() => Qb(44841))).then((bb => bb.startPadGameplay))).then((Qb => {
            Lb || (bb = Qb())
          })).catch((bb => {
            console.error("Pad gameplay failed to load", bb), Lb || Sb(!0)
          })), () => {
            var Qb;
            Lb = !0, null === (Qb = bb) || void 0 === Qb || Qb()
          }
        }), [Yb]), (0, Ob.useEffect)((() => {
          Hb && Lb && (Sb(!1), GV.NotificationProvider.showPromptPopup({
            title: "controller:gameplayLoadFailedTitle",
            subtitle: "controller:gameplayLoadFailedSubtitle",
            confirmText: "settingsMenu:reloadPagePopupConfirm",
            confirmTooltip: "",
            cancelText: "general:cancel",
            cancelTooltip: ""
          }).getResult().then((bb => {
            !0 === bb && (0, TV.reloadBloxd)()
          })))
        }), [Hb, Lb]), (0, tb.jsxs)(tb.Fragment, {
          children: [(0, tb.jsx)(IV, {}), (0, tb.jsx)(EV, {}), (0, tb.jsx)(OV, {})]
        })
      },
      IV = () => {
        const {
          t: bb
        } = (0, Vb.F)(), Lb = (0, Xb.y)(), {
          gameState: Qb,
          isUiHidden: Yb
        } = (0, fb.m)(["gameState", "isUiHidden"]), {
          hideButtonHints: Hb
        } = (0, wb.n)(), Sb = (0, JV.j)(), rb = (0, JV.m)(), [mb, Fb] = (0, Ob.useState)(MV.e);
        return (0, iV.d)(oV.s, Fb), !Lb || Hb || Yb || "inGame" !== Qb || !Sb && !mb ? null : (0, tb.jsxs)("div", {
          className: "PadActionHint SmallTextBold",
          children: [Sb && (0, tb.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, tb.jsx)(zV, {
              glyph: (0, Ab.h)("actionButton")
            }), (0, tb.jsx)(gV, {
              action: Sb
            }), rb && (0, tb.jsx)("span", {
              className: "PadActionHintMore",
              children: bb("controller:gameplayActionWheelHint")
            })]
          }), mb && (0, tb.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, tb.jsx)(zV, {
              glyph: (0, Ab.h)("pickBlock")
            }), (0, tb.jsx)("span", {
              children: bb("controller:gameplayPickBlock")
            })]
          })]
        })
      },
      EV = () => {
        const {
          t: bb
        } = (0, Vb.F)(), Lb = (0, Xb.y)(), {
          gameState: Qb,
          isUiHidden: Yb
        } = (0, fb.m)(["gameState", "isUiHidden"]), [Hb, Sb] = (0, Ob.useState)(KV.d);
        return (0, iV.d)(oV.r, Sb), Lb && !Yb && "inGame" === Qb && Hb ? (0, tb.jsxs)("div", {
          className: "PadDropStackFill SmallTextBold",
          children: [(0, tb.jsx)("span", {
            children: bb("controller:gameplayDropStack")
          }), (0, tb.jsx)(eV, {
            hold: Hb
          })]
        }) : null
      },
      OV = () => {
        const {
          t: bb
        } = (0, Vb.F)(), Lb = (0, Xb.y)(), {
          gameState: Qb,
          isUiHidden: Yb
        } = (0, fb.m)(["gameState", "isUiHidden"]), {
          hideButtonHints: Hb
        } = (0, wb.n)(), [Sb, rb] = (0, Ob.useState)(pV.e);
        return (0, iV.d)(oV.n, rb), Lb && !Yb && "inGame" === Qb && Sb ? (0, tb.jsxs)("div", {
          className: "PadAttackLatchedHint SmallTextBold",
          children: [!Hb && (0, tb.jsx)(zV, {
            glyph: (0, Ab.h)("attack")
          }), (0, tb.jsx)("span", {
            children: bb("controller:gameplayAttackLatched")
          })]
        }) : null
      };
    var BV = Qb(10951),
      hV = Qb(2454),
      tV = Qb(3813),
      CV = Qb(10420);
    const qV = bb => bb && !(0, BV.c)(hV.b.get("shopInfo")),
      uV = () => {
        const bb = "inGame" === (0, fb.m)(["gameState"]).gameState;
        return (0, tV.i)("shopInfo", (() => {
          (0, CV.f)(qV(bb))
        })), (0, Ob.useEffect)((() => {
          (0, CV.f)(qV(bb))
        }), [bb]), null
      },
      cV = () => {
        const {
          t: bb
        } = (0, Vb.F)(), {
          hideButtonHints: Lb
        } = (0, wb.n)();
        (0, Xb.A)();
        const Qb = (0, hL.f)();
        return (0, Ob.useEffect)((() => (() => {
          const bb = Fb.c.register({
              name: "inventory",
              isActive: VQ.isActive,
              onFrame: VQ.onFrame,
              onDeactivate: VQ.onDeactivate,
              wakePressActs: VQ.wakePressActs
            }),
            Lb = bb => {
              VQ.noteRealPointer(bb), VQ.shouldBlockRealPointer(bb) && bb.stopPropagation()
            };
          for (const Sb of HQ) window.addEventListener(Sb, Lb, !0);
          const Qb = (0, vb.k)((() => {
              "inventory" !== Fb.c.getActiveConsumerName() && VQ.forgetSurface()
            })),
            Yb = bb => {
              const Lb = bb.target;
              (0, Xb.i)() && (0, Ub.i)(Lb) && Lb.closest(sL) && (0, vb.i)() && (0, vb.n)(Lb)
            };
          document.addEventListener("focusout", Yb, !0);
          const {
            invalidate: Vb,
            onScroll: Hb
          } = VQ.targets;
          return document.addEventListener("scroll", Hb, !0), window.addEventListener("resize", Vb), () => {
            bb(), Qb();
            for (const bb of HQ) window.removeEventListener(bb, Lb, !0);
            document.removeEventListener("scroll", Hb, !0), document.removeEventListener("focusout", Yb, !0), window.removeEventListener("resize", Vb), VQ.targets.disconnect()
          }
        })()), []), (0, tb.jsxs)(tb.Fragment, {
          children: [(0, tb.jsx)(cb, {
            placer: VQ.ring,
            className: "InventorySlotCursorRing"
          }), Qb.showing && !Lb && (0, tb.jsx)("div", {
            className: "InventorySlotCursorHints SmallTextBold",
            children: nb(Qb).map((Lb => {
              let {
                actions: Yb,
                labelKey: Vb
              } = Lb;
              return (0, tb.jsxs)("div", {
                className: "InventorySlotCursorHint",
                children: [Yb.map((bb => (0, tb.jsx)(zV, {
                  glyph: (0, Ab.h)(bb)
                }, bb))), (0, tb.jsx)("span", {
                  children: bb(`controller:${Vb}`)
                }), "inventoryDrop" === Vb && Qb.dropStackHold && (0, tb.jsx)(eV, {
                  hold: Qb.dropStackHold
                })]
              }, Vb)
            }))
          })]
        })
      },
      yV = [{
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
      WV = bb => Array.from(bb).map((bb => ({
        type: "char",
        char: bb,
        width: 1
      }))),
      DV = function(bb) {
        return {
          type: "command",
          command: bb,
          width: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1
        }
      },
      UV = [DV("page", 2), DV("otherPage"), DV("caretLeft"), DV("space", 3), DV("caretRight"), DV("close", 1.5), DV("submit", 1.5)],
      ZV = [DV("page", 2), DV("otherPage"), DV("caretLeft"), DV("space", 2), DV("caretRight"), DV("newline"), DV("close", 1.5), DV("submit", 1.5)],
      nV = [
        [...WV("1234567890"), DV("backspace")], WV("qwertyuiop/"), WV("asdfghjkl'?"), [DV("shift", 2), ...WV("zxcvbnm,.")]
      ],
      vV = [
        [...WV("1234567890"), DV("backspace")], WV("!@#$%^&*()/"), WV('-_=+[]{};:"'), WV("~`|\\<>'\u20ac\xa3,.")
      ],
      RV = {
        letters: nV,
        accents: [
          [...WV("1234567890"), DV("backspace")], WV("\xe1\xe9\xed\xf3\xfa\xe0\xe8\xec\xf2\xf9\xf1"), WV("\xe2\xea\xee\xf4\xfb\xe4\xeb\xef\xf6\xfc\xe7"), [DV("shift", 2), ...WV("\xe3\xf5\xdf\u0153\u011f\u015f\u0131\xbf\xa1")]
        ],
        symbols: vV
      },
      dV = new Set(["de", "es", "fr", "it", "nl", "pt", "pt-BR", "tr", "vi"]),
      bH = (bb, Lb) => "letters" === bb ? Lb ? {
        page: "accents",
        otherPage: "symbols"
      } : {
        page: "symbols",
        otherPage: "accents"
      } : {
        page: "letters",
        otherPage: "accents" === bb ? "symbols" : "accents"
      },
      LH = function(bb, Lb) {
        const Qb = ((bb, Lb) => [...RV[bb], Lb ? ZV : UV])(bb, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
        if (0 === Lb) return Qb;
        const Yb = Math.min(2, QH(Qb[0]) / Lb);
        return [Array.from({
          length: Lb
        }, ((bb, Lb) => ({
          type: "phrase",
          phraseIndex: Lb,
          width: Yb
        }))), ...Qb]
      },
      QH = bb => bb.reduce(((bb, Lb) => bb + Lb.width), 0),
      YH = bb => Math.max(...bb.map(QH)),
      VH = (bb, Lb) => {
        const Qb = bb[Lb.row];
        let Yb = (YH(bb) - QH(Qb)) / 2;
        for (let Vb = 0; Vb < Lb.col; Vb++) Yb += Qb[Vb].width;
        return Yb + Qb[Lb.col].width / 2
      },
      HH = (bb, Lb, Qb) => {
        let Yb = 0,
          Vb = 1 / 0;
        for (let Hb = 0; Hb < bb[Lb].length; Hb++) {
          const Sb = Math.abs(VH(bb, {
            row: Lb,
            col: Hb
          }) - Qb);
          Sb < Vb - 1e-9 && (Yb = Hb, Vb = Sb)
        }
        return Yb
      },
      SH = (bb, Lb) => {
        const Qb = Math.max(0, Math.min(bb.length - 1, Lb.row));
        return {
          row: Qb,
          col: Math.max(0, Math.min(bb[Qb].length - 1, Lb.col))
        }
      },
      rH = (bb, Lb, Qb) => "once" === bb && Lb - Qb <= 400 ? "caps" : "off" === bb ? "once" : "off",
      fH = (bb, Lb) => "once" === bb && (bb => bb.toLowerCase() !== bb.toUpperCase())(Lb) ? "off" : bb,
      mH = (bb, Lb, Qb) => {
        if ("symbols" === Lb || "off" === Qb) return bb;
        const Yb = bb.toUpperCase();
        return 1 === Yb.length ? Yb : bb
      };
    var AH = Qb(10857),
      FH = Qb(10961);
    const wH = {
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
      XH = ["aA", "nameTag"],
      GH = bb => {
        const Lb = bb.target instanceof HTMLTextAreaElement && !XH.includes(bb.kind);
        return LH(bb.page, "chat" === bb.kind ? FH.f.length : 0, Lb)
      },
      TH = bb => {
        const Lb = bb.getBoundingClientRect(),
          Qb = window.innerHeight,
          Yb = Lb.top + Lb.height / 2 < Qb / 2 ? "bottom" : "top",
          Vb = "bottom" === Yb ? Qb - Lb.bottom - 6 : Lb.top - 6;
        return {
          placement: Yb,
          maxHeightPx: Math.min(.46 * Qb, Math.max(.3 * Qb, Vb))
        }
      },
      kH = bb => {
        (0, eQ.j)(bb) ? (0, eQ.d)().close(): (dY.noteChosenStop(bb), bb.blur())
      };
    class iH {
      constructor(bb) {
        this.host = bb, this.lastShiftPressMs = -1 / 0, this.phraseTexts = [], this.phrasesFill = !1
      }
      setPhraseRow(bb, Lb) {
        this.phraseTexts = bb, this.phrasesFill = Lb
      }
      pressKey(bb) {
        const Lb = this.host.getState(),
          Qb = GH(Lb),
          Yb = Qb[bb.row][bb.col];
        this.host.setState({
          ...Lb,
          focus: bb,
          preferredX: VH(Qb, bb)
        }), "char" === Yb.type ? this.typeChar(Yb.char) : "command" === Yb.type ? this.runCommand(Yb.command) : this.sendPhrase(Yb.phraseIndex)
      }
      runCommand(bb) {
        const Lb = this.host.getState();
        switch (bb) {
          case "backspace":
            (0, Ub.c)(Lb.target);
            break;
          case "space":
            (0, Ub.g)(Lb.target, " ");
            break;
          case "newline":
            (0, Ub.g)(Lb.target, "\n");
            break;
          case "caretLeft":
            (0, Ub.j)(Lb.target, -1);
            break;
          case "caretRight":
            (0, Ub.j)(Lb.target, 1);
            break;
          case "shift": {
            const bb = performance.now();
            this.host.setState({
              ...Lb,
              shift: rH(Lb.shift, bb, this.lastShiftPressMs)
            }), this.lastShiftPressMs = bb;
            break
          }
          case "page":
          case "otherPage": {
            const Qb = bH(Lb.page, Lb.accentsFirst)[bb];
            this.host.setState({
              ...Lb,
              page: Qb,
              focus: SH(GH({
                ...Lb,
                page: Qb
              }), Lb.focus)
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
            (0, eQ.j)(Lb.target) && (0, eQ.d)().selectNextChannel()
        }
      }
      submit() {
        var bb, Lb;
        const {
          target: Qb
        } = this.host.getState();
        this.host.hide(), (0, eQ.j)(Qb) ? (0, eQ.d)().submit() : (dY.noteChosenStop(Qb), null === (bb = (Lb = (0, eQ.g)(Qb)).submit) || void 0 === bb || bb.call(Lb), document.activeElement === Qb && Qb.blur())
      }
      close() {
        const {
          target: bb
        } = this.host.getState();
        this.host.hide(), kH(bb)
      }
      typeChar(bb) {
        const {
          target: Lb,
          page: Qb,
          shift: Yb
        } = this.host.getState();
        (0, Ub.g)(Lb, mH(bb, Qb, Yb)), this.host.setState({
          ...this.host.getState(),
          shift: fH(Yb, bb)
        })
      }
      sendPhrase(bb) {
        if (this.phrasesFill) {
          const {
            target: Lb
          } = this.host.getState(), Qb = this.phraseTexts[bb];
          Qb && (Lb.setSelectionRange(0, Lb.value.length), (0, Ub.g)(Lb, Qb))
        } else FH.g.claim(performance.now()) && (this.host.hide(), (0, eQ.d)().sendLine(this.phraseTexts[bb]))
      }
    }
    var aH = Qb(10871);
    const lH = {
        initialDelayMs: 380,
        intervalMs: 85
      },
      NH = {
        initialDelayMs: 400,
        intervalMs: 55
      };
    class sH {
      constructor(bb, Lb) {
        this.host = bb, this.editor = Lb, this.lastDirection = null, this.navRepeat = new Gb.d((0, Tb.e)(lH)), this.commandRepeats = new Map(yV.filter((bb => {
          let {
            repeats: Lb
          } = bb;
          return Lb
        })).map((bb => {
          let {
            command: Lb
          } = bb;
          return [Lb, (0, Tb.e)(NH)]
        })))
      }
      reset() {
        this.navRepeat.reset();
        for (const bb of this.commandRepeats.values()) bb.reset()
      }
      onVisibleFrame(bb) {
        const Lb = performance.now();
        for (const {
            command: Vb,
            action: Hb
          }
          of yV) {
          const Qb = (0, Ab.h)(Hb),
            Yb = this.commandRepeats.get(Vb);
          if ((Yb ? Yb.update(bb.isHeld(Qb), Lb) : bb.wasPressed(Qb)) && (this.editor.runCommand(Vb), !this.host.getState().visible)) return
        }
        if (bb.wasPressed((0, Ab.h)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
        const Qb = this.readNavDirection(bb);
        this.lastDirection = Qb;
        const Yb = this.navRepeat.update(Qb, Lb);
        Yb && this.navigate(Yb)
      }
      onHiddenFrame(bb, Lb) {
        var Qb;
        if (bb.wasPressed((0, Ab.h)("keyboardClose"))) return void kH(Lb);
        const Yb = (0, Ab.h)("keyboardType");
        if (bb.wasPressed(Yb)) return Fb.c.consumeButton(Yb), void this.host.open(Lb);
        const Vb = this.readNavDirection(bb),
          Hb = null !== Vb && Vb !== this.lastDirection;
        if (this.lastDirection = Vb, !Hb || (0, eQ.j)(Lb)) return;
        const Sb = (null === (Qb = AY()) || void 0 === Qb ? void 0 : Qb.root.contains(Lb)) || null !== Lb.closest(".EntireInventoryWrapper");
        kH(Lb), Sb && Fb.c.handOffHeldInput()
      }
      navigate(bb) {
        const Lb = this.host.getState();
        if ("Up" === bb && 0 === Lb.focus.row && "chat" === Lb.kind) return (0, eQ.d)().stepHistory(), void this.host.setState({
          ...Lb
        });
        const Qb = ((bb, Lb, Qb, Yb) => {
          if ("Left" === Qb || "Right" === Qb) {
            const Yb = bb[Lb.row].length,
              Vb = (Lb.col + ("Right" === Qb ? 1 : -1) + Yb) % Yb,
              Hb = {
                row: Lb.row,
                col: Vb
              };
            return {
              pos: Hb,
              preferredX: VH(bb, Hb)
            }
          }
          const Vb = (Lb.row + ("Down" === Qb ? 1 : -1) + bb.length) % bb.length;
          return {
            pos: {
              row: Vb,
              col: HH(bb, Vb, Yb)
            },
            preferredX: Yb
          }
        })(GH(Lb), Lb.focus, bb, Lb.preferredX);
        this.host.setState({
          ...Lb,
          focus: Qb.pos,
          preferredX: Qb.preferredX
        })
      }
      readNavDirection(bb) {
        for (const Lb of Gb.y)
          if (bb.isHeld(Lb)) return Lb;
        return (0, Gb._)((0, Gb.i)(bb.leftStick, (0, wb.f)().moveDeadzone))
      }
    }
    const xH = ["Up", "Down", "Left", "Right"],
      zH = new Set(["CapsLock", "Control", "Fn", "FnLock", "Hyper", "NumLock", "ScrollLock", "Shift", "Super"]);
    const PH = new class {
      constructor() {
        this.state = wH, this.listeners = new Set, this.ownedField = null, this.pendingChatInput = null, this.pendingChatTimeout = 0, this.savedInputMode = null, this.editor = new iH(this), this.padInput = new sH(this, this.editor)
      }
      getState() {
        return this.state
      }
      setState(bb) {
        const Lb = bb.visible !== this.state.visible;
        this.state = bb;
        for (const Qb of this.listeners) Qb();
        Lb && mb.i.YF(aH.b, bb.visible)
      }
      subscribe(bb) {
        return this.listeners.add(bb), () => {
          this.listeners.delete(bb)
        }
      }
      install() {
        const bb = Fb.c.register({
            name: "keyboard",
            isActive: () => this.state.visible || (0, Ub.i)(document.activeElement),
            onFrame: bb => {
              this.onFrame(bb)
            },
            onDeactivate: () => {
              this.padInput.reset()
            },
            wakePressActs: bb => xH.includes(bb) || !this.state.visible && bb === (0, Ab.h)("keyboardType")
          }),
          Lb = bb => {
            const Lb = bb.target;
            (0, Ub.i)(Lb) && (Lb === this.pendingChatInput || (0, Xb.i)() ? this.open(Lb) : this.state.visible && Lb !== this.state.target && (this.ownedField = null, this.hide()))
          },
          Qb = () => {
            setTimeout((() => {
              this.releaseLostField()
            }), 0)
          },
          Yb = bb => {
            bb.isTrusted && this.state.visible && (bb => !bb.repeat && !zH.has(bb.key) && !(0, AH.b)(bb.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(bb.key))(bb) && this.hide()
          },
          Vb = () => {
            this.state.visible && this.setState({
              ...this.state,
              ...TH(this.state.target)
            })
          };
        document.addEventListener("focusin", Lb, !0), document.addEventListener("focusout", Qb, !0), window.addEventListener("keydown", Yb, !0), window.addEventListener("resize", Vb);
        const Hb = mb.i.subscribe(oV.c, (() => {
            this.openChat()
          })),
          Sb = mb.i.subscribe(aH.c, (bb => {
            this.openForField(bb)
          }));
        return () => {
          bb(), document.removeEventListener("focusin", Lb, !0), document.removeEventListener("focusout", Qb, !0), window.removeEventListener("keydown", Yb, !0), window.removeEventListener("resize", Vb), mb.i.unsubscribe(Hb), mb.i.unsubscribe(Sb), this.clearPendingChat(), this.hide(), this.ownedField = null
        }
      }
      openChat() {
        const bb = (0, eQ.d)();
        bb ? document.activeElement !== bb.input ? (this.clearPendingChat(), this.pendingChatInput = bb.input, this.pendingChatTimeout = window.setTimeout((() => {
          this.pendingChatInput = null
        }), 250), bb.open()) : this.open(bb.input) : console.warn("controllerOpenChat with no chat mounted")
      }
      openForField(bb) {
        (0, Ub.i)(bb) ? (document.activeElement !== bb && bb.focus(), document.activeElement === bb && this.open(bb)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", bb)
      }
      open(bb) {
        var Lb;
        if (this.clearPendingChat(), this.ownedField = bb, this.state.visible && this.state.target === bb) return;
        this.restoreInputMode(), (0, Ub.n)(bb), this.savedInputMode = bb.getAttribute("inputmode"), bb.setAttribute("inputmode", "none");
        const Qb = {
          ...wH,
          visible: !0,
          target: bb,
          kind: (0, eQ.j)(bb) ? "chat" : null !== (Lb = (0, eQ.g)(bb).kind) && void 0 !== Lb ? Lb : null,
          accentsFirst: (Yb = aV.f.get().getCurrentLanguageCode(), dV.has(Yb)),
          ...TH(bb)
        };
        var Yb;
        const Vb = GH(Qb),
          Hb = ((bb, Lb) => {
            for (let Qb = 0; Qb < bb.length; Qb++) {
              const Yb = bb[Qb].findIndex((bb => "char" === bb.type && bb.char === Lb));
              if (-1 !== Yb) return {
                row: Qb,
                col: Yb
              }
            }
            return null
          })(Vb, "q");
        this.padInput.reset(), this.setState({
          ...Qb,
          focus: Hb,
          preferredX: VH(Vb, Hb)
        })
      }
      hide() {
        this.state.visible && (this.restoreInputMode(), this.padInput.reset(), this.setState(wH))
      }
      onFrame(bb) {
        if (this.releaseLostField()) return;
        const Lb = document.activeElement;
        this.state.visible ? this.padInput.onVisibleFrame(bb) : (0, Ub.i)(Lb) && this.padInput.onHiddenFrame(bb, Lb)
      }
      releaseLostField() {
        const bb = this.ownedField;
        return !(null === bb || bb.isConnected && document.activeElement === bb) && (this.ownedField = null, this.hide(), !0)
      }
      clearPendingChat() {
        window.clearTimeout(this.pendingChatTimeout), this.pendingChatInput = null
      }
      restoreInputMode() {
        const {
          target: bb
        } = this.state;
        bb && (null === this.savedInputMode ? bb.removeAttribute("inputmode") : bb.setAttribute("inputmode", this.savedInputMode), this.savedInputMode = null)
      }
    };
    var gH = Qb(10968),
      JH = Qb(4749);
    const eH = new Map(yV.map((bb => {
        let {
          command: Lb,
          action: Qb
        } = bb;
        return [Lb, Qb]
      }))),
      KH = {
        letters: "ABC",
        accents: "\xe0\xe9",
        symbols: "&123"
      },
      pH = {
        chat: "controller:keyboardTargetChat",
        sign: "controller:keyboardTargetSign",
        nameTag: "controller:keyboardTargetNameTag",
        book: "controller:keyboardTargetBook",
        aA: "controller:keyboardTargetBookTitle"
      },
      MH = bb => {
        const Lb = (() => {
          const [, bb] = (0, Ob.useReducer)((bb => bb + 1), 0);
          return bb
        })();
        (0, Ob.useEffect)((() => {
          if (!bb) return;
          const Qb = ["input", "select", "selectionchange", "keyup", "pointerup"];
          for (const Vb of Qb) bb.addEventListener(Vb, Lb);
          document.addEventListener("selectionchange", Lb);
          const Yb = new MutationObserver(Lb);
          return Yb.observe(bb, {
            attributeFilter: ["placeholder"]
          }), () => {
            Yb.disconnect();
            for (const Yb of Qb) bb.removeEventListener(Yb, Lb);
            document.removeEventListener("selectionchange", Lb)
          }
        }), [bb, Lb])
      },
      oH = bb => {
        bb.preventDefault()
      },
      jH = bb => {
        "mouse" !== bb.pointerType && bb.preventDefault()
      },
      IH = () => {
        var bb;
        const {
          t: Lb
        } = (0, Vb.F)(), Qb = (() => {
          const [bb, Lb] = (0, Ob.useState)(PH.getState());
          return (0, Ob.useEffect)((() => PH.subscribe((() => {
            Lb(PH.getState())
          }))), []), bb
        })(), Yb = (0, Xb.y)(), Hb = (0, Ob.useRef)(null);
        (0, wb.n)(), (0, Xb.A)(), (0, Ob.useEffect)((() => {
          const bb = PH.install(),
            Lb = null;
          return () => {
            bb(), null === Lb || void 0 === Lb || Lb()
          }
        }), []);
        const Sb = (0, gH.o)(),
          rb = Qb.visible && "chat" === Qb.kind ? Qb.target : null;
        MH(rb);
        const fb = null !== (bb = null === rb || void 0 === rb ? void 0 : rb.value) && void 0 !== bb ? bb : "",
          mb = (0, FH.c)(fb, fb.startsWith("/") ? (0, JH.g)() : [], FH.f.length),
          Fb = fb.startsWith("/"),
          Gb = Fb ? FH.f.map(((bb, Lb) => {
            var Qb;
            return null !== (Qb = mb[Lb]) && void 0 !== Qb ? Qb : ""
          })) : Sb;
        if ((0, Ob.useEffect)((() => {
            PH.editor.setPhraseRow(Gb, Fb)
          })), (0, Ob.useEffect)((() => {
            const bb = Hb.current;
            if (bb) return bb.addEventListener("touchstart", oH, {
              passive: !1
            }), () => {
              bb.removeEventListener("touchstart", oH)
            }
          }), [Qb.visible]), !Qb.visible) return null;
        const Tb = GH(Qb),
          kb = YH(Tb),
          ib = bb => "char" === bb.type ? mH(bb.char, Qb.page, Qb.shift) : "phrase" === bb.type ? Gb[bb.phraseIndex] : (bb => {
            switch (bb) {
              case "backspace":
                return "\u232b";
              case "shift":
                return "caps" === Qb.shift ? "\u21ea" : "\u21e7";
              case "page":
              case "otherPage":
                return KH[bH(Qb.page, Qb.accentsFirst)[bb]];
              case "space":
                return Lb("controller:keyboardSpace");
              case "caretLeft":
                return "\u2190";
              case "caretRight":
                return "\u2192";
              case "newline":
                return "\u21b5";
              case "submit":
                return Lb("chat" === Qb.kind ? "controller:keyboardSend" : "controller:keyboardDone");
              case "close":
                return "\u2715";
              case "channel":
                return "\u21c4"
            }
          })(bb.command),
          ab = bb => {
            PH.editor.pressKey(bb)
          };
        return (0, tb.jsxs)("div", {
          ref: Hb,
          className: hb()(eQ.l, "top" === Qb.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
            PadKeyboardMultiline: Qb.target instanceof HTMLTextAreaElement
          }),
          style: {
            "--pad-keyboard-rows": Tb.length,
            "--pad-keyboard-height": `${Qb.maxHeightPx}px`
          },
          onPointerDown: jH,
          onMouseDown: oH,
          children: [(0, tb.jsx)(EH, {
            target: Qb.target,
            label: Qb.kind ? Lb(pH[Qb.kind]) : Qb.target.placeholder || Lb("controller:keyboardTargetText")
          }), (0, tb.jsx)("div", {
            className: "PadKeyboardRows",
            children: Tb.map(((bb, Lb) => (0, tb.jsx)("div", {
              className: hb()("PadKeyboardRow", {
                PadKeyboardPhraseRow: "phrase" === bb[0].type
              }),
              children: bb.map(((bb, Vb) => {
                const Hb = Yb && Qb.focus.row === Lb && Qb.focus.col === Vb,
                  Sb = "command" === bb.type ? eH.get(bb.command) : void 0;
                return (0, tb.jsx)("div", {
                  className: "PadKeyboardKeySlot",
                  style: {
                    width: bb.width / kb * 100 + "%"
                  },
                  children: (0, tb.jsxs)("div", {
                    className: hb()("PadKeyboardKey", {
                      PadKeyboardKeyFocused: Hb,
                      PadKeyboardKeyCommand: "command" === bb.type,
                      PadKeyboardKeyPhrase: "phrase" === bb.type,
                      PadKeyboardKeyActive: "command" === bb.type && "shift" === bb.command && "off" !== Qb.shift,
                      PadKeyboardKeySubmit: "command" === bb.type && "submit" === bb.command
                    }),
                    role: "button",
                    onClick: () => {
                      ab({
                        row: Lb,
                        col: Vb
                      })
                    },
                    onTouchEnd: bb => {
                      var Qb, Yb;
                      bb.preventDefault(), Qb = bb.changedTouches[0], Yb = bb.currentTarget.getBoundingClientRect(), Qb && Qb.clientX >= Yb.left && Qb.clientX <= Yb.right && Qb.clientY >= Yb.top && Qb.clientY <= Yb.bottom && ab({
                        row: Lb,
                        col: Vb
                      })
                    },
                    children: [(0, tb.jsx)("span", {
                      className: "PadKeyboardKeyLabel",
                      children: ib(bb)
                    }), Yb && Sb && (0, tb.jsx)(zV, {
                      className: "PadKeyboardKeyGlyph",
                      glyph: (0, Ab.h)(Sb)
                    })]
                  })
                }, Vb)
              }))
            }, Lb)))
          })]
        })
      },
      EH = bb => {
        let {
          target: Lb,
          label: Qb
        } = bb;
        MH(Lb);
        const Yb = (0, Ob.useRef)(null),
          Vb = (0, Ob.useRef)(null),
          Hb = Lb instanceof HTMLTextAreaElement;
        (0, Ob.useLayoutEffect)((() => {
          const bb = Yb.current,
            Lb = Vb.current;
          Hb ? bb.scrollTop = Lb.offsetTop - bb.clientHeight / 2 : bb.scrollLeft = Lb.offsetLeft - bb.clientWidth / 2
        }));
        const {
          value: Sb,
          start: rb,
          end: fb
        } = (0, Ub.o)(Lb), mb = "password" === Lb.type ? "\u2022".repeat(Sb.length) : Sb;
        return (0, tb.jsxs)("div", {
          className: "PadKeyboardPreview",
          children: [(0, tb.jsx)("div", {
            className: "PadKeyboardPreviewLabel SmallTextBold",
            children: Qb
          }), (0, tb.jsxs)("div", {
            ref: Yb,
            className: hb()("PadKeyboardPreviewText", {
              PadKeyboardPreviewMultiline: Hb
            }),
            children: [(0, tb.jsx)("span", {
              children: mb.slice(0, rb)
            }), (0, tb.jsx)("span", {
              ref: Vb,
              className: "PadKeyboardCaret"
            }), rb !== fb && (0, tb.jsx)("span", {
              className: "PadKeyboardPreviewSelection",
              children: mb.slice(rb, fb)
            }), (0, tb.jsx)("span", {
              children: mb.slice(fb)
            }), 0 === mb.length && Lb.placeholder && Lb.placeholder !== Qb && (0, tb.jsx)("span", {
              className: "PadKeyboardPreviewPlaceholder",
              children: Lb.placeholder
            })]
          })]
        })
      };
    var OH = Qb(1744),
      BH = Qb(5484);
    const hH = function() {
        for (var bb = arguments.length, Lb = new Array(bb), Qb = 0; Qb < bb; Qb++) Lb[Qb] = arguments[Qb];
        return Lb.map(Ab.h)
      },
      tH = (bb, Lb) => {
        const Qb = yQ(bb);
        return Qb ? [{
          glyphs: [Qb],
          labelKey: Lb
        }] : []
      },
      CH = [".BottomMiddleElements", ".BottomLeftElements > *", ".BottomRightElements > *", ".MiddleTextBottom .MiddleText"],
      qH = "--pad-hint-bar-clearance",
      uH = "[data-pad-hint-bar-avoid]",
      cH = bb => {
        const Lb = [];
        for (const Qb of bb)(0, Rb.n)(Qb) && Lb.push(Qb.getBoundingClientRect());
        return Lb
      },
      yH = bb => {
        if (!bb) return null;
        const Lb = AY(),
          Qb = Lb ? cH(((bb, Lb) => {
            const Qb = bb.closest(uH);
            return Qb ? [Qb] : ("popup" === Lb ? document : bb).querySelectorAll(uH)
          })(Lb.root, Lb.layer.kind)) : [],
          Yb = !Lb || Lb.root.hasAttribute("data-pad-shows-hud");
        if (((0, BH.k)(null === Lb || void 0 === Lb ? void 0 : Lb.layer.kind, (0, BH.o)()) || Yb) && Qb.push(...cH(document.querySelectorAll(CH.join(",")))), 0 === Qb.length) return null;
        const {
          width: Vb,
          height: Hb
        } = bb.getBoundingClientRect(), Sb = window.innerHeight - 8, rb = (0, BH.q)(Sb, {
          width: Vb,
          height: Hb
        }, window.innerWidth / 2, Qb, 8);
        return rb === Sb ? null : Math.round(window.innerHeight - rb)
      },
      WH = bb => {
        const Lb = document.documentElement.style,
          Qb = bb ? `${Math.round(window.innerHeight-bb.getBoundingClientRect().top)}px` : "";
        Lb.getPropertyValue(qH) !== Qb && (Qb ? Lb.setProperty(qH, Qb) : Lb.removeProperty(qH))
      },
      DH = () => {
        const {
          t: bb
        } = (0, Vb.F)(), {
          hideButtonHints: Lb
        } = (0, wb.n)(), Qb = (0, Xb.y)(), [Yb, Hb] = (0, Ob.useState)(!1), [Sb, mb] = (0, Ob.useState)([]), [Tb, kb] = (0, Ob.useState)(null), ib = (0, Ob.useRef)(null), ab = (0, Ob.useRef)(null);
        (0, iV.d)(aH.b, (bb => {
          Hb(bb)
        })), (0, iV.d)(BH.p, (() => {
          var bb;
          null === (bb = ab.current) || void 0 === bb || bb.call(ab)
        }));
        const lb = Qb && !Lb && !Yb;
        return (0, Ob.useEffect)((() => {
          if (!lb) return;
          let bb = null;
          const Lb = () => {
            const Lb = (() => {
                var bb;
                const Lb = Fb.c.getActiveConsumerName(),
                  Qb = (0, BH.i)();
                if (Qb) {
                  const bb = (0, Ab.h)(Qb),
                    Lb = "emoteWheel" === Qb && "wheel" === (0, wb.f)().emoteButton || !(0, Gb.F)(Fb.c.getLastFrame().values, bb) ? {
                      glyphs: hH("menuConfirm"),
                      labelKey: "controller:menusSelect"
                    } : {
                      glyphs: [bb],
                      labelKey: "controller:wheelReleaseToPick"
                    };
                  return [{
                    glyphs: [(0, Ab.z)(bb)],
                    labelKey: "controller:wheelChoose"
                  }, Lb, {
                    glyphs: hH("menuBack"),
                    labelKey: "controller:wheelClose"
                  }]
                }
                const Yb = AY();
                if (!Yb || "focus" !== Lb && "cursor" !== Lb) return (0, BH.e)(Ab.h);
                const Vb = [],
                  Hb = {
                    glyphs: hH("menuBack"),
                    labelKey: "controller:menusBack"
                  },
                  Sb = (0, yb.w)(Yb.root),
                  rb = Sb ? !(0, Rb.q)(Sb) : Boolean(Yb.layer.close),
                  mb = !Sb && Yb.layer.closeLabelKey ? Yb.layer.closeLabelKey : Hb.labelKey,
                  Xb = rb ? [{
                    ...Hb,
                    labelKey: mb
                  }] : [],
                  Tb = MQ(Yb.layer.kind) ? [{
                    glyphs: hH("chat"),
                    labelKey: "controller:menusQuickChat"
                  }] : [];
                if ("cursor" === Lb) return Vb.push({
                  glyphs: hH("menuConfirm"),
                  labelKey: "controller:menusClick"
                }), Vb.push({
                  glyphs: hH("menuSecondary"),
                  labelKey: "controller:menusRightClick"
                }), Vb.push(...Xb), Vb.push(...Tb), Vb.push({
                  glyphs: ["RightStick"],
                  labelKey: "controller:menusScroll"
                }), gY() && Vb.push({
                  glyphs: hH("menuToggleCursor"),
                  labelKey: "controller:menusFocusMode"
                }), Vb;
                const kb = dY.getFocused();
                kb && (0, MY.e)(kb) ? Vb.push({
                  glyphs: ["Left", "Right"],
                  labelKey: "controller:menusAdjust"
                }) : kb && (0, yb.F)(kb) ? Vb.push({
                  glyphs: [],
                  labelKey: "controller:menusUseMouse"
                }) : Vb.push({
                  glyphs: hH("menuConfirm"),
                  labelKey: "controller:menusSelect"
                });
                const ib = kb ? null === (bb = wQ(kb)) || void 0 === bb ? void 0 : bb.dataset.padSecondary : void 0;
                ib && Vb.push({
                  glyphs: hH("menuSecondary"),
                  labelKey: ib
                }), Vb.push(...null !== kb && void 0 !== kb && kb.closest("[data-pad-friends-column]") ? [Hb] : Xb), Vb.push(...Tb);
                const ab = "home" === Yb.layer.kind;
                UQ(Yb.root) || !OQ(Yb.root) && !ZQ(Yb) ? ab && Vb.push({
                  glyphs: hH("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusRows"
                }) : Vb.push({
                  glyphs: hH("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusTabs"
                }), ab && (Vb.push(...tH("inventory", "controller:menusFriends")), ib || Vb.push({
                  glyphs: hH("menuSecondary"),
                  labelKey: "controller:menusSearch"
                }), Vb.push(...tH("pause", "controller:menusSettings")), Vb.push(...tH("leaderboard", "controller:menusNotifications")));
                const lb = fb.c.get("openEverythingMenuName");
                return "inGame" === fb.c.get("gameState") && "popup" !== Yb.layer.kind && null !== lb && ((0, fQ.k)(lb) ? Vb.push(...tH("leaderboard", "controller:menusClose")) : lb !== rQ.p.LOBBY_LEADERBOARD && Vb.push(...tH("leaderboard", "controller:menusLobby"))), Vb.push({
                  glyphs: hH("menuToggleCursor"),
                  labelKey: "controller:menusCursorMode"
                }), Vb
              })(),
              Qb = yH(ib.current),
              Yb = ((bb, Lb) => `${bb.map((bb=>`${bb.glyphs.join("+")}:${bb.labelKey}`)).join("|")}@${Lb}`)(Lb, Qb);
            Yb !== bb && (bb = Yb, (0, rb.unstable_batchedUpdates)((() => {
              mb(Lb), kb(Qb)
            }))), WH(ib.current)
          };
          Lb(), ab.current = Lb;
          const Qb = requestAnimationFrame(Lb),
            Yb = setInterval(Lb, 150);
          return () => {
            ab.current = null, cancelAnimationFrame(Qb), clearInterval(Yb), WH(null)
          }
        }), [lb]), (0, Ob.useLayoutEffect)((() => {
          if (!lb) return;
          if (0 === Sb.length) return void WH(null);
          const bb = yH(ib.current);
          bb === Tb ? WH(ib.current) : kb(bb)
        }), [lb, Sb, Tb]), lb && 0 !== Sb.length ? (0, tb.jsx)("div", {
          ref: ib,
          className: "PadButtonHintBar SmallTextBold",
          style: null === Tb ? void 0 : {
            bottom: Tb
          },
          "aria-hidden": !0,
          children: Sb.map((Lb => (0, tb.jsxs)("div", {
            className: "PadButtonHint",
            children: [Lb.glyphs.map((bb => (0, tb.jsx)(zV, {
              glyph: bb,
              className: "PadButtonHintGlyph"
            }, bb))), (0, tb.jsx)("span", {
              children: bb(Lb.labelKey)
            })]
          }, Lb.labelKey)))
        }) : null
      };
    var UH = Qb(2173);
    const ZH = [Rb.b, "label", "[data-pad-slider]"].join(","),
      nH = "data-pad-cursor-probe",
      vH = bb => {
        var Lb;
        const Qb = (bb => {
          const Lb = [];
          for (let Yb = bb; Yb && Yb !== document.body && Yb !== document.documentElement && (Lb.push(Yb), !(Lb.length > 8)); Yb = Yb.parentElement);
          const Qb = document.documentElement.classList.contains(Xb.q) ? Lb[Lb.length - 1] : void 0;
          null === Qb || void 0 === Qb || Qb.setAttribute(nH, "");
          try {
            return Lb.map((bb => ({
              element: bb,
              cursor: getComputedStyle(bb).cursor
            })))
          } finally {
            null === Qb || void 0 === Qb || Qb.removeAttribute(nH)
          }
        })(bb);
        if ("pointer" !== (null === (Lb = Qb[0]) || void 0 === Lb ? void 0 : Lb.cursor)) return null;
        let Yb = 0;
        for (; Yb + 1 < Qb.length && "pointer" === Qb[Yb + 1].cursor;) Yb++;
        return Qb[Yb].element
      },
      RH = (bb, Lb, Qb, Yb) => {
        const Vb = Yb.root.contains(bb) ? Yb.root : null;
        for (let Hb = bb; Hb && Hb !== document.body && Hb !== document.documentElement; Hb = Hb.parentElement) {
          if (Hb instanceof HTMLElement && Jb(Hb, Lb) && ob(Hb, Lb, Qb)) return Hb;
          if (Hb === Vb) break
        }
        return "home" === Yb.layer.kind || "gamePage" === Yb.layer.kind ? ((bb, Lb) => {
          const Qb = document.scrollingElement;
          return Qb instanceof HTMLElement && ![document.documentElement, document.body].some((Lb => {
            const Qb = getComputedStyle(Lb),
              Yb = "y" === bb ? Qb.overflowY : Qb.overflowX;
            return "hidden" === Yb || "clip" === Yb
          })) && ob(Qb, bb, Lb) ? Qb : null
        })(Lb, Qb) : null
      };
    const dH = new class {
        constructor() {
          this.state = {
            x: 0,
            y: 0,
            speedRamp: 0
          }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this.confirmRepeat = (0, Tb.e)(Gb.q), this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.layerRoot = null, this.layerOrder = 0, this.layerPoints = new WeakMap, this.page = null, this.pendingPageStart = null
        }
        install() {
          const bb = Fb.c.register({
              name: "cursor",
              isActive: () => "cursor" === JY(),
              onFrame: bb => {
                this.onFrame(bb)
              },
              onDeactivate: () => {
                this.deactivate()
              },
              wakePressActs: bb => (0, Fb.e)(bb) || bb === (0, Ab.h)("menuConfirm") && (0, yb.J)((0, Xb.b)())
            }),
            Lb = (0, QY.k)((bb => {
              const Lb = bb.getRoot();
              Lb && this.layerPoints.delete(Lb), Lb === this.layerRoot && (this.layerRoot = null)
            })),
            Qb = mb.i.subscribe("appManagerUpdated|activeInputDevice", (bb => {
              "gamepad" !== bb && this.active && !this.hidden && this.hide()
            }));
          return () => {
            bb(), Lb(), mb.i.unsubscribe(Qb), this.deactivate()
          }
        }
        getHighlighted() {
          return this.isVisible() ? this.interactive : null
        }
        isVisible() {
          return this.active && !this.hidden && (0, Xb.i)()
        }
        getPoint() {
          return {
            x: this.state.x,
            y: this.state.y
          }
        }
        hide() {
          this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.YF()
        }
        activate(bb) {
          this.active = !0, this.hidden = !1;
          const Lb = xY();
          !Lb || Lb.root && Lb.root !== bb.root ? this.jumpTo(this.hasPosition ? this.getPoint() : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          }) : (this.setLayer(bb), this.jumpTo(Lb.point))
        }
        jumpTo(bb) {
          this.state = {
            x: bb.x,
            y: bb.y,
            speedRamp: 0
          }, this.hasPosition = !0, this.lastHitTestMs = -1 / 0
        }
        deactivate() {
          this.active && (this.active = !1, this.page = null, this.pendingPageStart = null, this.cancelPress(), this.clearHover(), this.draggedSlider = null, this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.YF())
        }
        onFrame(bb) {
          const Lb = AY();
          if (!Lb) return;
          if (this.active || this.activate(Lb), this.followPage(Lb)) return;
          this.followLayer(Lb);
          const Qb = bb.wokeDevice ? (0, Xb.b)() : null;
          if (Qb && this.jumpTo(Qb), !(0, Xb.i)()) return void this.hide();
          const Yb = (0, Ab.h)("menuToggleCursor");
          if (bb.wasPressed(Yb)) return Fb.c.consumeButton(Yb), void sY(this.getHandoff(null));
          if (this.handBackToFocus(bb)) return;
          const Vb = (0, Ab.h)("menuConfirm"),
            Hb = (0, Ab.h)("menuSecondary");
          if (bb.wasPressed((0, Ab.h)("menuBack"))) return (0, yb.k)(Lb.root) || (0, yb.g)(Lb.root) || FY(), void this.YF();
          if (RQ(null, bb, Lb)) return bb.wasReleased(Vb) && this.press && (this.updateHit(!1), this.updateConfirm(bb, Vb)), void this.YF();
          if (document.pointerLockElement) return void this.hide();
          const Sb = eY() ? {
              x: 0,
              y: 0
            } : (bb => {
              const Lb = (bb, Lb) => (bb ? 1 : 0) - (Lb ? 1 : 0);
              return {
                x: Lb(bb.isHeld("Right"), bb.isHeld("Left")),
                y: Lb(bb.isHeld("Down"), bb.isHeld("Up"))
              }
            })(bb),
            rb = (0, wb.f)().moveDeadzone,
            fb = ((bb, Lb) => {
              const Qb = (0, Gb.i)(bb, Nb(Lb));
              return Math.hypot(Qb.x, Qb.y)
            })(bb.leftStick, rb) > 0 || 0 !== Sb.x || 0 !== Sb.y;
          if (this.hidden) {
            const Lb = bb.wasPressed(Vb),
              Qb = bb.wasPressed(Hb);
            if (!fb && !zb(bb.rightStick) && !Lb && !Qb && !bb.wokeDevice) return void this.YF();
            if (this.hidden = !1, this.updateHit(!1), Lb || Qb) return Lb && (this.press = {
              kind: "ignored"
            }, bb.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.YF()
          }
          this.movePendingPageStart(fb);
          const mb = this.getPoint();
          this.state = xb(this.state, {
            stick: bb.leftStick,
            moveDeadzone: rb,
            dpad: Sb,
            dtMs: bb.dtMs,
            cursorSpeedPercent: (0, wb.f)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: this.getAssistContext()
          });
          const Tb = this.state.x !== mb.x || this.state.y !== mb.y,
            kb = [Vb, Hb].some((Lb => bb.wasPressed(Lb) || bb.wasReleased(Lb)));
          (Tb || kb || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(Tb), this.updateConfirm(bb, Vb), this.updateSecondary(bb, Hb), this.updateScroll(bb, Lb), this.YF()
        }
        followPage(bb) {
          const Lb = "home" === bb.layer.kind || "gamePage" === bb.layer.kind,
            Qb = this.page;
          if (this.page = Lb ? {
              key: (0, QY.n)(bb.layer),
              root: bb.root
            } : null, !this.page || !Qb || Qb.root !== bb.root || Qb.key === this.page.key) return !1;
          if (this.cancelPress(), this.secondaryArmed = !1, this.setLayer(bb), "hybrid" === NY()) return iY = null, TY = null, aY.lock(), !0;
          const {
            key: Yb
          } = this.page;
          return this.pendingPageStart = {
            root: bb.root,
            key: Yb,
            returning: dY.notePageEnteredByCursor(Yb),
            enteredAtMs: performance.now()
          }, !1
        }
        movePendingPageStart(bb) {
          const Lb = this.pendingPageStart;
          if (!Lb) return;
          if (bb || Lb.root !== this.layerRoot) return void(this.pendingPageStart = null);
          const Qb = Lb.returning ? dY.recallStop(Lb.root, Lb.key) : null;
          if (!Qb && Lb.returning && performance.now() - Lb.enteredAtMs < 1e3) return;
          const Yb = null !== Qb && void 0 !== Qb ? Qb : dY.pickInitial(Lb.root, {
            includeDisabled: !0,
            waitForContent: !0,
            enteredAtMs: Lb.enteredAtMs
          });
          Yb && (this.pendingPageStart = null, this.jumpTo((0, yb.A)(Yb)))
        }
        setLayer(bb) {
          this.layerRoot = bb.root, this.layerOrder = bb.order
        }
        followLayer(bb) {
          var Lb;
          if (bb.root === this.layerRoot) return;
          null !== (Lb = this.layerRoot) && void 0 !== Lb && Lb.isConnected && this.layerPoints.set(this.layerRoot, this.getPoint()), this.cancelPress(), this.draggedSlider = null, this.secondaryArmed = !1;
          const Qb = this.layerPoints.get(bb.root),
            Yb = Qb && bb.order <= this.layerOrder ? Qb : dY.getLayerStartPoint(bb.root);
          this.setLayer(bb), this.jumpTo(Yb)
        }
        getHandoff(bb) {
          var Lb;
          return {
            point: this.getPoint(),
            element: null !== (Lb = this.interactive) && void 0 !== Lb ? Lb : this.findDraggedSliderNearby(),
            direction: bb
          }
        }
        findDraggedSliderNearby() {
          const bb = this.draggedSlider;
          if (null === bb || void 0 === bb || !bb.isConnected) return null;
          const Lb = bb.getBoundingClientRect(),
            {
              y: Qb
            } = this.getPoint();
          return Qb >= Lb.top - 40 && Qb <= Lb.bottom + 40 ? bb : null
        }
        handBackToFocus(bb) {
          if (!eY()) return !1;
          const Lb = Gb.y.find((Lb => bb.wasPressed(Lb)));
          return !!Lb && (Qb = this.getHandoff(Lb), iY = XY(Qb), TY = null, aY.lock(), Fb.c.handOffHeldInput(), !0);
          var Qb
        }
        getAssistContext() {
          const bb = this.interactive;
          if (null === bb || void 0 === bb || !bb.isConnected) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const Lb = bb.getBoundingClientRect();
          if (Lb.width > .4 * window.innerWidth || Lb.height > .4 * window.innerHeight) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const Qb = (0, wb.f)().cursorMagnetism && !(0, UH.b)(bb) && !bb.closest("[data-pad-slider]"),
            Yb = this.magnet && this.magnet !== bb && this.magnet.isConnected ? this.magnet.getBoundingClientRect() : Lb;
          return {
            overInteractive: !0,
            magnetTarget: Qb ? {
              x: Yb.left + Yb.width / 2,
              y: Yb.top + Yb.height / 2
            } : null
          }
        }
        updateHit(bb) {
          this.lastHitTestMs = performance.now();
          const Lb = this.getPoint(),
            Qb = document.elementFromPoint(Lb.x, Lb.y),
            Yb = Qb && !(0, ib.t)(Qb) && (bb => {
              var Lb;
              const Qb = AY();
              return !(Qb && !Qb.root.contains(bb) && !bb.closest(".tooltip-container")) || !(null !== (Lb = document.getElementById("root")) && void 0 !== Lb && Lb.contains(bb))
            })(Qb) ? Qb : null;
          if (Yb !== this.hit) return (0, yb.q)(this.hit, Yb, Lb), this.hit = Yb, void this.setInteractive(Yb ? (bb => {
            const Lb = bb.closest(ZH);
            if (Lb) {
              var Qb, Yb;
              const bb = null !== (Qb = null === (Yb = Lb.parentElement) || void 0 === Yb ? void 0 : Yb.closest("[data-pad-focusable]")) && void 0 !== Qb ? Qb : Lb;
              return (0, Rb.q)(bb) ? {
                element: null,
                magnet: null
              } : {
                element: bb,
                magnet: Lb
              }
            }
            const Vb = vH(bb);
            return {
              element: Vb,
              magnet: Vb
            }
          })(Yb) : {
            element: null,
            magnet: null
          });
          bb && Yb && (0, yb.q)(Yb, Yb, Lb)
        }
        setInteractive(bb) {
          let {
            element: Lb,
            magnet: Qb
          } = bb;
          this.interactive = Lb, this.magnet = Qb
        }
        clearHover() {
          this.hit && (0, yb.q)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
            element: null,
            magnet: null
          })
        }
        beginPress() {
          const bb = this.hit;
          if (!bb || (0, yb.F)(bb)) return {
            kind: "ignored"
          };
          const Lb = (0, MY.e)(bb),
            Qb = bb.closest("[data-pad-slider]");
          return Lb && Qb ? {
            kind: "slider",
            slider: Qb,
            adjuster: Lb
          } : ((0, yb.s)(bb, this.getPoint()), {
            kind: "pointer",
            target: bb
          })
        }
        applySliderFraction(bb) {
          var Lb;
          const Qb = bb.slider.getBoundingClientRect(),
            Yb = Qb.height > Qb.width,
            Vb = null === (Lb = bb.slider.querySelector("[data-pad-slider-handle]")) || void 0 === Lb ? void 0 : Lb.getBoundingClientRect(),
            Hb = Vb ? Yb ? Vb.height : Vb.width : 0,
            Sb = (Yb ? Qb.height : Qb.width) - Hb;
          if (Sb <= 0) return;
          const rb = Yb ? Qb.bottom - Hb / 2 - this.state.y : this.state.x - Qb.left - Hb / 2;
          bb.adjuster.setFraction(Math.max(0, Math.min(1, rb / Sb)))
        }
        updateConfirm(bb, Lb) {
          bb.wasPressed(Lb) && (this.press = bb.wokeDevice ? {
            kind: "ignored"
          } : this.beginPress(), this.draggedSlider = "slider" === this.press.kind ? this.press.slider : null, this.beginRepeat());
          const Qb = this.press;
          if (!Qb) return;
          if (bb.isHeld(Lb)) return "slider" === Qb.kind && this.applySliderFraction(Qb), void this.updateRepeat();
          this.press = null;
          const Yb = this.repeated;
          if (this.endRepeat(), !bb.wasReleased(Lb)) return void this.endPressWithoutClick(Qb);
          const Vb = this.getPoint(),
            Hb = this.hit;
          if ("slider" === Qb.kind && Qb.adjuster.endDrag(), "pointer" === Qb.kind) {
            const bb = null !== Hb && void 0 !== Hb ? Hb : Qb.target.isConnected ? Qb.target : null;
            bb && (0, yb.v)(bb, Vb);
            const Lb = Hb && Qb.target.isConnected && !Yb ? ((bb, Lb) => {
              for (let Qb = bb; Qb; Qb = Qb.parentElement)
                if (Qb.contains(Lb)) return Qb;
              return null
            })(Qb.target, Hb) : null;
            Lb && (dY.noteCursorActivation(Lb), (0, ib.e)(Lb, new MouseEvent("click", (0, yb.T)(Vb, 0, 0))), (0, yb.j)(Lb), (0, yb.P)(Lb) && (0, yb.N)(Lb))
          }
        }
        beginRepeat() {
          var bb, Lb, Qb;
          const Yb = null !== (bb = null === (Lb = this.hit) || void 0 === Lb ? void 0 : Lb.closest("[data-pad-repeat]")) && void 0 !== bb ? bb : null;
          this.repeatStop = Yb, this.repeatKey = null !== (Qb = null === Yb || void 0 === Yb ? void 0 : Yb.getAttribute("data-pad-repeat")) && void 0 !== Qb ? Qb : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
        }
        updateRepeat() {
          const bb = this.repeatStop;
          if (!bb) return;
          const Lb = this.hit;
          bb.isConnected && !(0, Rb.q)(bb) && bb.getAttribute("data-pad-repeat") === this.repeatKey && Lb && bb.contains(Lb) ? bb.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, dY.noteCursorActivation(bb), (0, ib.e)(bb, new MouseEvent("click", (0, yb.T)(this.getPoint(), 0, 0)))) : this.repeatStop = null
        }
        endRepeat() {
          this.repeatStop = null, this.repeated = !1
        }
        endPressWithoutClick(bb) {
          "slider" === bb.kind && bb.adjuster.endDrag(), "pointer" === bb.kind && bb.target.isConnected && (0, yb.v)(bb.target, this.getPoint())
        }
        cancelPress() {
          this.endRepeat(), this.press && (this.endPressWithoutClick(this.press), this.press = null)
        }
        updateSecondary(bb, Lb) {
          bb.wasPressed(Lb) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !bb.isHeld(Lb) && (this.secondaryArmed = !1, bb.wasReleased(Lb) && this.hit && (0, yb.n)(this.hit, this.getPoint(), 2))
        }
        updateScroll(bb, Lb) {
          const Qb = Pb(bb.rightStick, bb.dtMs);
          if (0 === Qb.x && 0 === Qb.y) return void(this.scrollRemainder = {
            x: 0,
            y: 0
          });
          this.scrollRemainder = {
            x: this.scrollRemainder.x + Qb.x,
            y: this.scrollRemainder.y + Qb.y
          };
          const Yb = Math.trunc(this.scrollRemainder.x),
            Vb = Math.trunc(this.scrollRemainder.y);
          this.scrollRemainder = {
            x: this.scrollRemainder.x - Yb,
            y: this.scrollRemainder.y - Vb
          };
          const Hb = this.hit;
          if (!Hb) return;
          let Sb = !1;
          if (0 !== Vb) {
            const bb = RH(Hb, "y", Vb > 0 ? 1 : -1, Lb);
            bb && (bb.scrollBy({
              top: Vb,
              behavior: "instant"
            }), Sb = !0)
          }
          if (0 !== Yb) {
            const bb = RH(Hb, "x", Yb > 0 ? 1 : -1, Lb);
            bb && (bb.scrollBy({
              left: Yb,
              behavior: "instant"
            }), Sb = !0)
          }
          Sb && (this.lastHitTestMs = -1 / 0)
        }
        YF() {
          Db.set({
            x: this.state.x,
            y: this.state.y,
            visible: this.isVisible(),
            pressed: null !== this.press && "ignored" !== this.press.kind
          })
        }
      },
      bS = () => {
        const bb = (0, Ob.useMemo)((() => new ub), []),
          Lb = (0, Xb.y)();
        return (0, Ob.useEffect)((() => {
          if (!Lb) return;
          let Qb = 0,
            Yb = {
              of: null,
              atMs: 0,
              list: []
            };
          const Vb = document.getElementsByClassName(KY),
            Hb = bb => {
              for (const Lb of [...Vb]) Lb !== bb && Lb.classList.remove(KY)
            },
            Sb = () => {
              var Lb;
              Qb = requestAnimationFrame(Sb);
              const Vb = (() => {
                const bb = dY.getFocused();
                if (dY.isActive() && null !== bb && void 0 !== bb && bb.isConnected) return bb;
                const Lb = dH.getHighlighted();
                return null !== Lb && void 0 !== Lb && Lb.isConnected ? Lb : null
              })();
              Hb(Vb), Vb && !Vb.classList.contains(KY) && Vb.classList.add(KY);
              const rb = null !== (Lb = null === Vb || void 0 === Vb ? void 0 : Vb.closest("[data-pad-reticle-box]")) && void 0 !== Lb ? Lb : Vb;
              bb.show(rb ? ((bb, Lb) => {
                let Qb = bb.left,
                  Yb = bb.top,
                  Vb = bb.right,
                  Hb = bb.bottom;
                for (const Sb of Lb) {
                  if (!Sb) continue;
                  const bb = Ib(Sb);
                  Qb = Math.max(Qb, bb.left), Yb = Math.max(Yb, bb.top), Vb = Math.min(Vb, bb.right), Hb = Math.min(Hb, bb.bottom)
                }
                return Vb <= Qb || Hb <= Yb ? null : {
                  left: Qb,
                  top: Yb,
                  width: Vb - Qb,
                  height: Hb - Yb
                }
              })(rb.getBoundingClientRect(), (bb => {
                const Lb = performance.now();
                return (Yb.of !== bb || Lb - Yb.atMs > 500) && (Yb = {
                  of: bb,
                  atMs: Lb,
                  list: [eb(bb, "y"), eb(bb, "x")]
                }), Yb.list
              })(rb)) : null)
            };
          return Qb = requestAnimationFrame(Sb), () => {
            cancelAnimationFrame(Qb), Hb(null), bb.hide()
          }
        }), [Lb, bb]), (0, tb.jsx)(cb, {
          placer: bb,
          className: "PadFocusRing"
        })
      },
      LS = (bb, Lb) => {
        bb.style.transform = `translate3d(${Lb.x}px, ${Lb.y}px, 0)`, bb.classList.toggle("Visible", Lb.visible), bb.classList.toggle("Pressed", Lb.pressed)
      },
      QS = () => {
        const bb = (0, Ob.useRef)(null);
        return (0, Ob.useEffect)((() => {
          const Lb = Db.subscribe((Lb => {
            bb.current && LS(bb.current, Lb)
          }));
          return bb.current && LS(bb.current, Db.get()), Lb
        }), []), (0, tb.jsx)("div", {
          ref: bb,
          className: "PadCursorView",
          "aria-hidden": "true",
          children: (0, tb.jsx)("div", {
            className: "PadCursorGlyph",
            children: "+"
          })
        })
      },
      YS = [{
        id: "google-consent",
        find: () => document.querySelector(".fc-consent-root"),
        startSelectors: [".fc-cta-do-not-consent", ".fc-cta-manage-options"]
      }],
      VS = "PadOverThirdParty",
      HS = new Set(YS.map((bb => bb.id))),
      SS = () => {
        const bb = YS.map((bb => {
            let {
              id: Lb,
              find: Qb,
              startSelectors: Yb
            } = bb;
            return (0, QY.l)({
              id: Lb,
              kind: "popup",
              getRoot: () => {
                const bb = Qb(),
                  Lb = bb ? ((bb, Lb) => {
                    var Qb;
                    for (const Yb of Lb) {
                      const Lb = bb.querySelector(Yb);
                      if (Lb) return Lb
                    }
                    return null !== (Qb = [...bb.querySelectorAll("button")].find((bb => !bb.matches(".fc-cta-consent")))) && void 0 !== Qb ? Qb : null
                  })(bb, Yb) : null;
                if (bb && Lb && !Lb.hasAttribute("data-pad-default-focus")) {
                  for (const Lb of bb.querySelectorAll("[data-pad-default-focus]")) Lb.removeAttribute("data-pad-default-focus");
                  for (const Lb of bb.querySelectorAll("[data-pad-hint-bar-avoid]")) Lb.removeAttribute("data-pad-hint-bar-avoid");
                  Lb.setAttribute("data-pad-default-focus", ""), ((bb, Lb) => {
                    let Qb = bb;
                    for (let Yb = bb.parentElement; Yb && Lb.contains(Yb) && !(Yb.getBoundingClientRect().height >= window.innerHeight / 2); Yb = Yb.parentElement) Qb = Yb;
                    return Qb
                  })(Lb, bb).setAttribute("data-pad-hint-bar-avoid", "")
                }
                return bb
              },
              close: null,
              memoryKey: null
            })
          })),
          Lb = document.documentElement,
          Qb = Sb.f.onFrame((() => {
            const bb = (0, Xb.i)() ? AY() : null,
              Qb = !!bb && (Yb = bb.layer, HS.has(Yb.id));
            var Yb;
            Lb.classList.contains(VS) !== Qb && Lb.classList.toggle(VS, Qb)
          }));
        return () => {
          for (const Lb of bb) Lb();
          Qb(), Lb.classList.remove(VS)
        }
      },
      rS = "PadLargePointer",
      fS = () => {
        (0, Ob.useEffect)((() => {
          const bb = (0, ib.l)(document.body),
            Lb = dY.install(),
            Qb = dH.install(),
            Yb = SS();
          return () => {
            bb(), Lb(), Qb(), Yb()
          }
        }), []);
        const {
          largePointer: bb
        } = (0, wb.n)(), Lb = (0, OH.v)() && bb;
        return (0, Ob.useEffect)((() => {
          if (Lb) return document.documentElement.classList.add(rS), () => {
            document.documentElement.classList.remove(rS)
          }
        }), [Lb]), (0, rb.createPortal)((0, tb.jsxs)(tb.Fragment, {
          children: [(0, tb.jsx)(DH, {}), (0, tb.jsx)(bS, {}), (0, tb.jsx)(QS, {})]
        }), document.body)
      };
    var mS = Qb(10976),
      AS = Qb(11005),
      FS = Qb(10987);
    Qb(11007);
    const wS = (bb, Lb) => {
        const [Qb, Yb] = (0, Ob.useState)(!1), [Vb, Hb] = (0, Ob.useState)(null), Sb = (0, Ob.useRef)(null), rb = (0, Ob.useCallback)((bb => {
          Sb.current = bb, Hb(bb)
        }), []), fb = (0, Ob.useCallback)((() => {
          Yb(!1), rb(null)
        }), [rb]), Ab = (0, Ob.useCallback)((() => {
          Yb(!0)
        }), []), Fb = (0, Ob.useCallback)(((bb, Lb) => {
          rb((0, FS.E)(bb, Lb, Sb.current))
        }), [rb]);
        (0, Ob.useLayoutEffect)((() => (Lb(Qb), (0, BH.w)(bb, Qb), mb.i.YF(BH.p), () => {
          Lb(!1), (0, BH.w)(bb, !1), mb.i.YF(BH.p)
        })), [Qb, bb, Lb]), (0, iV.d)("appManagerUpdated|activeInputDevice", (bb => {
          "gamepad" !== bb && fb()
        })), (0, iV.d)("appManagerUpdated|gameState", (bb => {
          "inGame" !== bb && fb()
        }));
        const wb = () => {
          (0, fQ.o)() && fb()
        };
        return (0, iV.d)("appManagerUpdated|openEverythingMenuName", wb), (0, iV.d)("appManagerUpdated|openInGameMenuName", wb), {
          open: Qb,
          picked: Vb,
          pickedRef: Sb,
          show: Ab,
          aim: Fb,
          close: fb
        }
      },
      XS = bb => {
        let {
          className: Lb,
          slotCount: Qb,
          picked: Yb,
          slotLabel: Vb,
          renderSlot: Hb,
          centre: Sb
        } = bb;
        const rb = Array.from({
          length: Qb
        }, ((bb, Lb) => Lb));
        return (0, tb.jsx)("div", {
          className: hb()("EmoteWheelOverlay PadRadialWheel", Lb),
          children: (0, tb.jsxs)("div", {
            className: "EmoteWheel",
            style: {
              width: 2 * FS.p + "rem",
              height: 2 * FS.p + "rem"
            },
            children: [(0, tb.jsxs)("svg", {
              className: "EmoteWheelSvg",
              viewBox: `0 0 ${FS.m} ${FS.m}`,
              children: [rb.map((bb => (0, tb.jsx)("path", {
                d: (0, FS.s)(bb, Qb, FS.e, FS.h, FS.k),
                className: hb()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: bb === Yb
                }),
                "aria-label": Vb(bb)
              }, bb))), (0, tb.jsx)("circle", {
                className: "EmoteWheelOuterRing",
                cx: FS.e,
                cy: FS.e,
                r: FS.k
              }), (0, tb.jsx)("circle", {
                className: "EmoteWheelInnerRing",
                cx: FS.e,
                cy: FS.e,
                r: FS.h
              }), null !== Yb && (0, tb.jsx)("path", {
                className: "EmoteWheelWedgeOutline",
                d: (0, FS.s)(Yb, Qb, FS.e, FS.h, FS.k)
              })]
            }), rb.map((bb => {
              const Lb = (0, FS.w)(bb, Qb);
              return (0, tb.jsx)("div", {
                className: hb()("PadRadialWheelSlot SmallTextBold", {
                  PadRadialWheelSlotPicked: bb === Yb
                }),
                style: {
                  left: `calc(50% + ${FS.c*Math.cos(Lb)}rem)`,
                  top: `calc(50% + ${FS.c*Math.sin(Lb)}rem)`
                },
                "aria-hidden": !0,
                children: Hb(bb)
              }, bb)
            })), (0, tb.jsx)("div", {
              className: "EmoteWheelHint SmallTextBold",
              children: Sb
            })]
          })
        })
      },
      GS = FH.f.length,
      TS = () => {
        const {
          t: bb
        } = (0, Vb.F)(), Lb = wS("chat", pQ.m), Qb = (0, gH.o)();
        return (0, iV.d)(pQ.l, (() => {
          Lb.open || (0, mS.g)() || (0, AS.k)() || "inGame" !== fb.c.get("gameState") || (0, fQ.o)() || !(0, eQ.d)() || Lb.show()
        })), (0, iV.d)(pQ.e, (bb => {
          Lb.open && Lb.aim(bb, GS)
        })), (0, iV.d)(pQ.i, (() => {
          var bb;
          if (!Lb.open) return;
          const Yb = Lb.pickedRef.current;
          null !== Yb ? FH.g.claim(performance.now()) && (Lb.close(), null === (bb = (0, eQ.d)()) || void 0 === bb || bb.sendLine(Qb[Yb])) : Lb.close()
        })), (0, iV.d)(pQ.f, Lb.close), Lb.open ? (0, tb.jsx)(XS, {
          className: "QuickChatWheel",
          slotCount: GS,
          picked: Lb.picked,
          slotLabel: bb => Qb[bb],
          renderSlot: bb => Qb[bb],
          centre: null !== Lb.picked ? Qb[Lb.picked] : bb("controller:quickChatPick")
        }) : null
      },
      kS = () => {
        const {
          t: bb
        } = (0, Vb.F)(), Lb = wS("actionButton", AS.o), [Qb, Yb] = (0, Ob.useState)([]);
        if ((0, iV.d)(AS.i, (bb => {
            Lb.open || (0, mS.g)() || (0, pQ.d)() || "inGame" !== fb.c.get("gameState") || (0, fQ.o)() || (Yb(bb), Lb.show())
          })), (0, iV.d)(AS.e, (bb => {
            Lb.open && Lb.aim(bb, Qb.length)
          })), (0, iV.d)(AS.h, (() => {
            if (!Lb.open) return;
            const bb = Lb.pickedRef.current;
            Lb.close(), null !== bb && mb.i.YF(AS.j, Qb[bb])
          })), (0, iV.d)(AS.f, Lb.close), !Lb.open) return null;
        const Hb = null !== Lb.picked ? Qb[Lb.picked] : null;
        return (0, tb.jsx)(XS, {
          className: "ActionWheel",
          slotCount: Qb.length,
          picked: Lb.picked,
          slotLabel: Lb => {
            const Yb = Qb[Lb];
            return "reload" === Yb.kind ? bb("controller:gameplayReload") : "customButton" === Yb.kind ? Yb.description || Yb.icon : "touchButton" === Yb.kind && "string" === typeof Yb.label ? Yb.label : ""
          },
          renderSlot: bb => (0, tb.jsx)(gV, {
            action: Qb[bb]
          }),
          centre: Hb ? (0, tb.jsx)(gV, {
            action: Hb
          }) : bb("controller:actionWheelPick")
        })
      };
    var iS = Qb(111);
    const aS = () => ((0, Ob.useEffect)((() => {
        var bb, Lb;
        const Qb = (0, ib.l)(document.getElementById("root")),
          Yb = (0, Xb.f)(),
          Vb = (() => {
            const bb = [mb.i.subscribe(QV.e, (() => {
                SV("blockBreak")
              })), mb.i.subscribe("damagedByOtherPlayer", (0, LV.h)((() => {
                SV("damage")
              }))), mb.i.subscribe("yourAttackHit", (0, LV.h)((bb => {
                let {
                  hitSelf: Lb
                } = bb;
                Lb || SV("hit")
              })))],
              Lb = Sb.f.onActivePadChanged((bb => {
                bb && SV("connect")
              }));
            return () => {
              for (const Lb of bb) mb.i.unsubscribe(Lb);
              Lb()
            }
          })(),
          Hb = (() => {
            const bb = new wV({
              getVisitId: FV.getVisitSessionId,
              peekVisitId: FV.peekVisitSessionId,
              readReportedVisitId: () => {
                const bb = AV.m.getItem(XV);
                return "string" === typeof bb ? bb : null
              },
              writeReportedVisitId: bb => {
                AV.m.setItem(XV, bb)
              },
              isPadActive: Xb.i,
              getPadFamily: () => {
                var bb, Lb;
                return null !== (bb = null === (Lb = Sb.f.getActivePad()) || void 0 === Lb ? void 0 : Lb.family) && void 0 !== bb ? bb : null
              },
              canReport: fV.isBloxdGa4Ready,
              getInputType: mV.b,
              FF: fV.logControllerUsedToGtag
            });
            let Lb = 0,
              Qb = null;
            const Yb = Vb => {
                null === Qb && ("notReady" !== bb.check(Vb) || null !== Qb || Lb >= 20 || (Lb++, Qb = setTimeout((() => {
                  Qb = null, Yb(!1)
                }), 3e3)))
              },
              Vb = mb.i.subscribe("appManagerUpdated|activeInputDevice", (() => {
                Yb(!0)
              })),
              Hb = (0, FV.onVisitStarted)((() => {
                Lb = 0, Yb(!0)
              }));
            return () => {
              mb.i.unsubscribe(Vb), Hb(), null !== Qb && clearTimeout(Qb)
            }
          })(),
          rb = Sb.f.onFrame(((bb, Lb, Qb) => {
            const Yb = (0, Xb.p)(bb, Qb);
            Fb.c.dispatch(bb, Lb, Yb)
          }));
        let Ab = null !== (bb = null === (Lb = Sb.f.getActivePad()) || void 0 === Lb ? void 0 : Lb.family) && void 0 !== bb ? bb : null;
        const Gb = Sb.f.onActivePadChanged((bb => {
            var Lb, Qb;
            (Fb.c.reset(), (0, Xb.s)(), mb.i.YF(Sb.b, bb), (null !== (Lb = null === bb || void 0 === bb ? void 0 : bb.family) && void 0 !== Lb ? Lb : null) !== Ab) && (Ab = null !== (Qb = null === bb || void 0 === bb ? void 0 : bb.family) && void 0 !== Qb ? Qb : null, mb.i.YF(wb.b, (0, wb.f)()));
            !bb && (0, Xb.i)() && (0, Xb.w)(fb.c.get("isTouchScreen") ? "touch" : "keyboardMouse")
          })),
          Tb = () => {
            "visible" !== document.visibilityState && Fb.c.clear()
          },
          kb = () => {
            Fb.c.clear()
          };
        document.addEventListener("visibilitychange", Tb), window.addEventListener("blur", kb), Sb.f.start(), (0, rV.q)();
        const ab = null;
        return () => {
          Qb(), Yb(), Vb(), Hb(), rb(), Gb(), document.removeEventListener("visibilitychange", Tb), window.removeEventListener("blur", kb), Sb.f.stop(), null === ab || void 0 === ab || ab()
        }
      }), []), (0, tb.jsxs)("div", {
        className: "ControllerRoot",
        children: [(0, tb.jsx)(jV, {}), (0, tb.jsx)(uV, {}), (0, tb.jsx)(cV, {}), (0, tb.jsx)(IH, {}), (0, tb.jsx)(fS, {}), (0, tb.jsx)(TS, {}), (0, tb.jsx)(kS, {})]
      })),
      lS = () => iS.featureFlags.useControllerSupport ? (0, tb.jsx)(aS, {}) : null;
    var NS = Qb(10407),
      sS = Qb(11011);
    const xS = new Set(rV.m),
      zS = bb => `${sS.l}${(0,wb.i)()}/${bb}`,
      PS = bb => {
        if (!(0, sS.k)(bb)) return null;
        const [Lb, Qb] = bb.slice(sS.l.length).split("/");
        return (0, NS.i)(Lb) && xS.has(Qb) ? (0, rV.i)(Lb, Qb) : null
      };
    var gS = Qb(11014);
    const JS = () => {
        const {
          t: bb
        } = (0, Vb.F)(), Lb = (0, Xb.y)(), {
          gameState: Qb,
          isUiHidden: Yb
        } = (0, fb.m)(["gameState", "isUiHidden"]), {
          hideButtonHints: Hb,
          sneakMode: Sb
        } = (0, wb.n)(), [rb, mb] = (0, Ob.useState)(gS.e);
        return (0, iV.d)(oV.v, mb), Lb && !Yb && "inGame" === Qb && rb ? (0, tb.jsxs)("div", {
          className: "PadSneakChip SmallTextBold",
          children: [!Hb && (0, tb.jsx)(zV, {
            glyph: (0, Ab.h)("toggle" === Sb ? "sneak" : "sneakToggle")
          }), (0, tb.jsx)("span", {
            children: bb("controller:gameplaySneaking")
          })]
        }) : null
      },
      eS = 12,
      KS = bb => {
        let {
          trigger: Lb,
          className: Qb,
          children: Yb
        } = bb;
        const Vb = (0, Ob.useRef)(null);
        return (0, Ob.useEffect)((() => {
          let bb = 0;
          const Qb = eb(Lb, "y"),
            Yb = () => {
              bb = requestAnimationFrame(Yb);
              const Hb = Vb.current;
              if (!Hb || null === Lb || void 0 === Lb || !Lb.isConnected) return;
              const {
                left: Sb,
                top: rb
              } = function(bb, Lb, Qb) {
                let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                  Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const Hb = bb.left + bb.width / 2,
                  Sb = Math.max(eS, Qb.width - eS - Lb.width),
                  rb = Math.min(Math.max(Hb - Lb.width / 2, eS), Sb),
                  fb = Qb.height - Yb;
                let mb = 0,
                  Ab = fb;
                if (Vb) {
                  const bb = Math.max(0, Vb.top),
                    Yb = Math.min(fb, Vb.bottom);
                  Yb - bb >= Math.max(Qb.height / 2, Lb.height + 24) && (mb = bb, Ab = Yb)
                }
                const Fb = bb.top + bb.height / 2 < (mb + Ab) / 2 ? Ab - eS - Lb.height : mb + eS;
                return {
                  left: rb,
                  top: Math.max(eS, Fb)
                }
              }(Lb.getBoundingClientRect(), {
                width: Hb.offsetWidth,
                height: Hb.offsetHeight
              }, {
                width: window.innerWidth,
                height: window.innerHeight
              }, parseFloat(document.documentElement.style.getPropertyValue(qH)) || 0, null !== Qb && void 0 !== Qb && Qb.isConnected ? Qb.getBoundingClientRect() : null);
              Hb.style.transform = `translate3d(${Math.round(Sb)}px, ${Math.round(rb)}px, 0)`, Hb.style.visibility = "visible"
            };
          return Yb(), () => {
            cancelAnimationFrame(bb)
          }
        }), [Lb]), (0, tb.jsx)("div", {
          ref: Vb,
          className: Qb,
          style: {
            position: "fixed",
            left: 0,
            top: 0,
            visibility: "hidden"
          },
          children: Yb
        })
      };
    var pS = Qb(1729),
      MS = Qb(11016),
      oS = Qb(1811),
      jS = Qb(3863),
      IS = Qb(11025),
      ES = Qb(11029);
    const OS = {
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
      BS = () => {
        const {
          t: bb
        } = (0, Vb.F)(), Lb = (0, Xb.y)(), Qb = (0, MS.b)(), Yb = (0, tV.j)("_tasks"), Hb = (0, tV.j)("_availableLeaderboards");
        if (!Lb) return null;
        const Sb = (bb => {
          let {
            hasShop: Lb,
            hasTasksOrLeaderboards: Qb,
            canInvite: Yb
          } = bb;
          const Vb = [];
          return Lb && Vb.push("shop"), Qb && Vb.push("tasks"), Yb && Vb.push("invite"), Vb.push("leave"), Vb
        })({
          hasShop: Qb,
          hasTasksOrLeaderboards: !(!Yb && !Hb),
          canInvite: (0, jS.c)()
        });
        return (0, tb.jsx)("div", {
          className: "PadLobbyShortcuts",
          children: Sb.map((Lb => {
            const {
              icon: Qb,
              labelKey: Yb
            } = OS[Lb], Vb = "leave" === Lb ? oS.S : oS.e;
            return (0, tb.jsx)(Vb, {
              className: "PadLobbyShortcut",
              onClick: () => {
                (bb => {
                  switch (bb) {
                    case "shop":
                      return mb.i.YF(ES.k), void fb.c.set({
                        openEverythingMenuName: rQ.p.SHOP
                      });
                    case "tasks":
                      return void mb.i.YF("toggleMenu", "retentionFeatures");
                    case "invite":
                      return void(0, jS.h)();
                    case "leave":
                      (0, IS.d)()
                  }
                })(Lb)
              },
              children: (0, tb.jsxs)("div", {
                className: "PadLobbyShortcutInner",
                children: [(0, tb.jsx)(pS.b, {
                  name: Qb
                }), (0, tb.jsx)("span", {
                  children: bb(Yb)
                })]
              })
            }, Lb)
          }))
        })
      };
    var hS = Qb(2383);
    const tS = Gb.x,
      CS = ["forward", "backward", "left", "right", "sprint"],
      qS = bb => bb.ctrlKey || bb.altKey || "Alt" === bb.key || "ArrowUp" === bb.key || "ArrowDown" === bb.key || "Tab" === bb.code || "/" === bb.key || "Slash" === bb.code;
    class uS {
      constructor() {
        this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(Gb.R).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
      }
      setArmed(bb) {
        this.armed = bb
      }
      blocksGameplay() {
        return this.armed || this.consumeNextFrame
      }
      onKeyDown(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return !this.armed || Lb ? !bb.repeat && this.swallowedKeys.delete(bb.code) ? {
          swallow: !1,
          continues: !1
        } : {
          swallow: this.swallowedKeys.has(bb.code),
          continues: !1
        } : "Escape" === bb.key || bb.repeat && !this.swallowedKeys.has(bb.code) ? {
          swallow: !1,
          continues: !1
        } : Qb ? {
          swallow: !1,
          continues: !0
        } : (this.swallowedKeys.add(bb.code), {
          swallow: !0,
          continues: (0, Xb.g)(bb)
        })
      }
      onKeyUp(bb) {
        return this.swallowedKeys.delete(bb.code)
      }
      forgetKeys() {
        this.swallowedKeys.clear()
      }
      onPadFrame(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Vb = (0, Gb.o)(bb.values, this.previousHeld),
          Hb = null === Qb ? -1 : (0, Gb.k)(Qb),
          Sb = Hb >= 0 && Vb[Hb] && !this.previousHeld[Hb],
          rb = Vb.some(((bb, Lb) => bb && !this.previousHeld[Lb] && Lb !== Hb)),
          fb = Math.hypot(bb.leftStick.x, bb.leftStick.y) >= tS,
          mb = Math.hypot(bb.rightStick.x, bb.rightStick.y) >= tS,
          Ab = fb && !this.leftStickWasPressed || mb && !this.rightStickWasPressed;
        this.previousHeld = Vb, this.leftStickWasPressed = fb, this.rightStickWasPressed = mb;
        let Fb = !1;
        this.consumeNextFrame && (this.consumeNextFrame = !1, Fb = !0);
        const wb = !Lb && Sb && !Yb,
          Xb = !wb && this.armed && !Lb && (rb || Ab);
        return (wb || Xb) && (this.consumeNextFrame = !0, this.consumeAfterContinue = Xb, Fb = !0), {
          continues: Xb,
          back: wb,
          consumeHeld: Fb
        }
      }
      consumeLeavesMoveStick() {
        return this.consumeAfterContinue
      }
    }
    const cS = new Set([...hS.i, ...hS.y]),
      yS = bb => ((bb, Lb, Qb) => {
        const Yb = Object.keys(Lb).filter((Yb => !Qb.has(Yb) && Lb[Yb].includes(bb)));
        return Yb.length > 0 && Yb.every((bb => CS.includes(bb)))
      })(bb, hS.p, cS),
      WS = (bb, Lb, Qb) => {
        const Yb = new uS,
          Vb = bb => {
            if (!bb.isTrusted) return;
            const {
              swallow: Qb,
              continues: Vb
            } = Yb.onKeyDown(bb, !(0, Xb.D)(bb) || (0, bV.f)() || (0, fQ.o)(), yS(bb.code));
            Qb && (bb.stopImmediatePropagation(), qS(bb) && bb.preventDefault()), Vb && ((0, Xb.w)("keyboardMouse"), Lb())
          },
          Hb = bb => {
            bb.isTrusted && Yb.onKeyUp(bb) && (bb.stopImmediatePropagation(), qS(bb) && bb.preventDefault())
          },
          rb = () => {
            Yb.forgetKeys()
          };
        window.addEventListener("keydown", Vb, !0), window.addEventListener("keyup", Hb, !0), window.addEventListener("blur", rb);
        const fb = Sb.f.onFrame((bb => {
            const Vb = Fb.c.getActiveConsumerName(),
              Hb = Qb(),
              Sb = Hb ? (0, Ab.h)("menuBack") : null,
              rb = null !== Vb && "gameplay" !== Vb,
              {
                continues: fb,
                back: mb,
                consumeHeld: Gb
              } = Yb.onPadFrame(bb, rb, Sb, (0, Xb.l)(bb));
            if (Gb) {
              const bb = (0, wb.f)().swapSticks ? "right" : "left";
              Fb.c.consumeAllHeld(Yb.consumeLeavesMoveStick() ? bb : null)
            }
            mb ? null === Hb || void 0 === Hb || Hb() : fb && Lb()
          })),
          mb = (0, bV.i)(`pressToContinue:${bb}`, (() => Yb.blocksGameplay()));
        return {
          setArmed: bb => {
            Yb.setArmed(bb)
          },
          dispose: () => {
            window.removeEventListener("keydown", Vb, !0), window.removeEventListener("keyup", Hb, !0), window.removeEventListener("blur", rb), fb(), mb()
          }
        }
      };
    var DS = Qb(7026),
      US = Qb(5492),
      ZS = Qb(5169),
      nS = Qb(10414);
    const vS = bb => {
        let {
          text: Lb
        } = bb;
        return (0, tb.jsx)("div", {
          className: "ControllerSettingsHeading",
          children: Lb
        })
      },
      RS = bb => {
        let {
          label: Lb,
          hint: Qb,
          options: Yb,
          value: Hb,
          onChange: Sb
        } = bb;
        const {
          t: rb
        } = (0, Vb.F)();
        return (0, tb.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, tb.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: [(0, tb.jsxs)("div", {
              className: "ControllerChoiceText",
              children: [(0, tb.jsx)("div", {
                className: "SliderText",
                children: Lb
              }), Qb && (0, tb.jsx)("div", {
                className: "ControllerSettingsHint",
                children: Qb
              })]
            }), (0, tb.jsx)(ZS.e, {
              options: Yb.map((bb => ({
                label: "label" in bb ? bb.label : rb(bb.labelKey),
                value: bb.value
              }))),
              value: Hb,
              onChange: bb => {
                Sb(bb.value)
              }
            })]
          })
        })
      },
      dS = bb => {
        let {
          settingKey: Lb,
          label: Qb,
          range: Yb,
          format: Vb
        } = bb;
        const Hb = (0, wb.n)();
        return (0, tb.jsx)(DS.j, {
          name: Qb,
          min: Yb.min,
          max: Yb.max,
          step: Yb.step,
          padStep: Yb.step,
          initValue: Hb[Lb],
          format: Vb,
          onChange: bb => {
            (0, wb.k)({
              [Lb]: (0, nS.A)(bb, Yb)
            })
          }
        })
      };
    var br = Qb(11034),
      Lr = Qb(11043);
    const Qr = bb => bb instanceof DOMException && ("SecurityError" === bb.name || "NotAllowedError" === bb.name),
      Yr = bb => {
        const [Lb] = [...bb.controllers].sort(((bb, Lb) => Lr.u[bb] - Lr.u[Lb]));
        return Lr.q[Lb]
      },
      Vr = bb => {
        (0, br.c)().allowPhoneMotion().catch((Lb => {
          bb && Qr(Lb) ? bb() : console.warn("Could not enable the motion sensor", Lb)
        }))
      },
      Hr = {
        waiting: "controller:settingsGyroPhoneWaiting",
        noSensor: "controller:settingsGyroPhoneNoSensor",
        on: "controller:settingsGyroPhoneOn",
        denied: "controller:settingsGyroPhoneDenied"
      },
      Sr = bb => {
        let {
          status: Lb
        } = bb;
        const {
          t: Qb
        } = (0, Vb.F)(), [Yb, Hb] = (0, Ob.useState)(null), Sb = `${Lb.controllers.join(",")}|${Lb.phoneMotion}`;
        (0, Ob.useEffect)((() => {
          Hb(null)
        }), [Sb]);
        const rb = () => {
          (0, br.c)().connectController().then((bb => {
            Hb(bb > 0 ? "openFailed" : null)
          })).catch((bb => {
            Qr(bb) ? Hb("needsClick") : console.warn("Could not connect motion controller", bb)
          }))
        };
        if (Lb.hidSupported) {
          let bb = Qb("controller:settingsGyroConnectHint");
          return "needsClick" === Yb ? bb = Qb("controller:settingsGyroConnectNeedsClick") : "openFailed" === Yb ? bb = Qb("controller:settingsGyroOpenFailed") : Lb.controllers.length > 0 && (bb = Qb("controller:settingsGyroConnected", {
            name: Yr(Lb)
          })), (0, tb.jsx)("div", {
            className: "SettingBox ControllerChoiceSetting",
            children: (0, tb.jsxs)("div", {
              className: "ControllerChoiceRow",
              children: [(0, tb.jsx)("div", {
                className: "ControllerSettingsHint",
                children: bb
              }), (0, tb.jsx)(oS.e, {
                onClick: rb,
                children: Qb("controller:settingsGyroConnect")
              })]
            })
          })
        }
        if ("needsPermission" === Lb.phoneMotion) return (0, tb.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, tb.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: ["needsTap" === Yb && (0, tb.jsx)("div", {
              className: "ControllerSettingsHint",
              children: Qb("controller:settingsGyroAllowNeedsTap")
            }), (0, tb.jsx)(oS.e, {
              onClick: () => {
                Vr((() => {
                  Hb("needsTap")
                }))
              },
              children: Qb("controller:settingsGyroAllowMotion")
            })]
          })
        });
        const fb = Hr[Lb.phoneMotion];
        return fb ? (0, tb.jsx)("div", {
          className: "ControllerSettingsHint",
          children: Qb(fb)
        }) : null
      },
      rr = () => {
        const {
          t: bb
        } = (0, Vb.F)(), Lb = (0, wb.n)(), Qb = (0, br.e)(), Yb = (0, Xb.A)(), Hb = !Qb.hidSupported && Qb.phoneSupported && !Qb.padConnected, Sb = (Qb.hidSupported || Qb.phoneSupported) && !Hb, rb = (0, Ab.h)("pause");
        return (0, tb.jsxs)(tb.Fragment, {
          children: [(0, tb.jsx)(vS, {
            text: bb("controller:settingsGyro")
          }), Hb && (0, tb.jsx)("div", {
            className: "ControllerSettingsHint",
            children: bb("controller:settingsGyroPhoneNeedsController")
          }), !Sb && !Hb && (0, tb.jsx)("div", {
            className: "ControllerSettingsHint",
            children: bb(Qb.hidBlocked || Qb.phoneBlocked ? "controller:settingsGyroBlocked" : "controller:settingsGyroUnsupported")
          }), Sb && (0, tb.jsx)(DS.c, {
            label: bb(Qb.hidSupported ? "controller:settingsGyroToggle" : "controller:settingsGyroTogglePhone"),
            checked: Lb.gyroAiming,
            onClick: bb => {
              var Lb, Qb;
              (0, wb.k)({
                gyroAiming: bb
              });
              const Yb = null === (Lb = null === (Qb = navigator.userActivation) || void 0 === Qb ? void 0 : Qb.isActive) || void 0 === Lb || Lb;
              if (!bb || !Yb) return;
              const Vb = (0, br.c)(),
                Hb = Vb.getStatus();
              Hb.hidSupported ? Vb.connectControllerIfNoneGranted().catch((bb => {
                console.warn("Motion controller picker unavailable", bb)
              })) : "needsPermission" === Hb.phoneMotion && Vr()
            },
            circleInfoText: bb(Qb.hidSupported ? "controller:settingsGyroToggleInfo" : "controller:settingsGyroToggleInfoPhone")
          }), Sb && Qb.hidSupported && (0, tb.jsx)("div", {
            className: "ControllerSettingsHint",
            children: bb("controller:settingsGyroSteamHint")
          }), Sb && Lb.gyroAiming && (0, tb.jsxs)(tb.Fragment, {
            children: [(0, tb.jsx)(Sr, {
              status: Qb
            }), (0, tb.jsx)(dS, {
              settingKey: "gyroSensitivity",
              label: bb("controller:settingsGyroSensitivity"),
              range: nS.T,
              format: nS.N
            }), (0, tb.jsx)(RS, {
              label: bb("controller:settingsGyroActivation"),
              hint: "aiming" === Lb.gyroActivation && (0, tb.jsx)(US.e, {
                text: bb("controller:settingsGyroAimingHint", {
                  button: US.h
                }),
                glyph: (0, Ab.h)("use")
              }),
              options: nS.S,
              value: Lb.gyroActivation,
              onChange: bb => {
                (0, wb.k)({
                  gyroActivation: bb
                })
              }
            }), "button" === Lb.gyroActivation && (0, tb.jsx)(RS, {
              label: bb("controller:settingsGyroButton"),
              hint: bb("controller:settingsGyroButtonHint"),
              options: nS.s.filter((bb => bb !== rb || bb === Lb.gyroButton)).map((bb => ({
                label: xV(Yb, bb),
                value: bb
              }))),
              value: Lb.gyroButton,
              onChange: bb => {
                (0, wb.k)({
                  gyroButton: bb
                })
              }
            })]
          })]
        })
      };
    var fr = Qb(2033);
    const mr = () => {
      const {
        t: bb
      } = (0, Vb.F)(), Lb = (0, wb.n)(), Qb = (0, Xb.A)();
      return (0, tb.jsxs)(tb.Fragment, {
        children: [(0, tb.jsx)(vS, {
          text: bb("controller:settingsAccessibility")
        }), (0, tb.jsx)(DS.c, {
          label: bb("controller:settingsSwapConfirmBack"),
          checked: (0, Ab.J)(Lb.swapConfirmBack, Qb),
          onClick: bb => {
            (0, wb.k)({
              swapConfirmBack: bb === (0, Ab.J)(null, Qb) ? null : bb
            }), fr.h.showMessage({
              translationKey: "controller:settingsSwapToast"
            })
          },
          circleInfoText: bb("controller:settingsSwapConfirmBackInfo")
        }), (0, tb.jsx)(RS, {
          label: bb("controller:settingsButtonRepeat"),
          hint: bb("controller:settingsButtonRepeatHint"),
          options: nS.r,
          value: Lb.buttonRepeat,
          onChange: bb => {
            (0, wb.k)({
              buttonRepeat: bb
            })
          }
        }), (0, tb.jsx)(RS, {
          label: bb("controller:settingsTapHoldTime"),
          hint: bb("controller:settingsTapHoldTimeHint"),
          options: nS.vb,
          value: Lb.tapHoldTime,
          onChange: bb => {
            (0, wb.k)({
              tapHoldTime: bb
            })
          }
        }), (0, tb.jsx)(RS, {
          label: bb("controller:settingsEmoteButton"),
          hint: bb("wheel" === Lb.emoteButton ? "controller:settingsEmoteButtonWheelHint" : "controller:settingsEmoteButtonTapHoldHint"),
          options: nS.I,
          value: Lb.emoteButton,
          onChange: bb => {
            (0, wb.k)({
              emoteButton: bb
            })
          }
        }), (0, tb.jsx)(RS, {
          label: bb("controller:settingsAttackMode"),
          hint: bb("toggle" === Lb.attackMode ? "controller:settingsAttackToggleHint" : "controller:settingsAttackHoldHint"),
          options: nS.q,
          value: Lb.attackMode,
          onChange: bb => {
            (0, wb.k)({
              attackMode: bb
            })
          }
        }), (0, tb.jsx)(DS.c, {
          label: bb("controller:settingsLargePointer"),
          checked: Lb.largePointer,
          onClick: bb => {
            (0, wb.k)({
              largePointer: bb
            })
          },
          circleInfoText: bb("controller:settingsLargePointerInfo")
        })]
      })
    };
    var Ar = Qb(11046);
    const Fr = new class {
        constructor(bb) {
          this.router = bb, this.current = null
        }
        claim(bb, Lb) {
          const Qb = this.current;
          Qb && (this.current = null, Qb.release(), Qb.onTakenOver());
          const Yb = this.router.register({
              ...bb,
              name: "capture"
            }),
            Vb = {
              release: Yb,
              onTakenOver: Lb
            };
          return this.current = Vb, () => {
            this.current === Vb && (this.current = null), Yb()
          }
        }
      }(Fb.c),
      wr = bb => {
        (0, Ob.useEffect)((() => {
          if (!bb) return;
          const Lb = bb();
          let Qb = !1;
          const Yb = () => {
              Qb || (Qb = !0, Lb.onEnd())
            },
            Vb = Fr.claim({
              isActive: () => !Qb,
              onFrame: bb => {
                Lb.onFrame(bb, Yb)
              }
            }, Yb),
            Hb = void 0 === Lb.timeoutMs ? void 0 : window.setTimeout(Yb, Lb.timeoutMs),
            Sb = bb => {
              "Escape" === bb.key && (bb.preventDefault(), bb.stopPropagation(), Yb())
            };
          return window.addEventListener("keydown", Sb, !0), () => {
            Qb = !0, Vb(), window.clearTimeout(Hb), window.removeEventListener("keydown", Sb, !0)
          }
        }), [bb])
      },
      Xr = bb => {
        let {
          row: Lb,
          capturing: Qb,
          onCapture: Yb,
          holdFillRef: Hb,
          onRebind: Sb,
          swapped: rb
        } = bb;
        const {
          t: fb
        } = (0, Vb.F)();
        if ("fixed" === Lb.kind) return (0, tb.jsx)("div", {
          className: "ControlRow PadControlRow PadControlRowFixed",
          children: (0, tb.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, tb.jsx)("div", {
              className: "ControlName",
              children: fb(Lb.labelKey)
            }), (0, tb.jsx)("div", {
              className: "ControlBindingsContainer",
              children: (0, tb.jsx)("div", {
                className: "ControlBindingsList",
                children: (0, tb.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  children: (0, tb.jsx)(zV, {
                    glyph: "move" === Lb.stick ? (0, Ab.u)() : (0, Ab.q)()
                  })
                })
              })
            })]
          })
        });
        const {
          action: mb
        } = Lb, Fb = (0, Ab.h)(mb), wb = (0, Ab.k)(mb), Xb = Fb !== wb && (0, Ab.b)(mb, wb);
        return (0, tb.jsxs)("div", {
          className: hb()("ControlRow PadControlRow", {
            Capturing: Qb
          }),
          children: [(0, tb.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, tb.jsx)("div", {
              className: "ControlName",
              children: fb(nS.k[mb])
            }), (0, tb.jsxs)("div", {
              className: "ControlBindingsContainer",
              children: [!Qb && (0, tb.jsxs)("div", {
                className: "ControlBindingsList",
                children: [(0, tb.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    Yb(mb)
                  },
                  children: (0, tb.jsx)(zV, {
                    glyph: Fb
                  })
                }), Xb && (0, tb.jsx)("div", {
                  className: "ControlBinding PadBindingReset",
                  title: fb("controller:settingsReset"),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    Sb(mb, wb)
                  },
                  children: (0, tb.jsx)(pS.b, {
                    name: "arrows-rotate"
                  })
                })]
              }), Qb && (0, tb.jsxs)("div", {
                className: "ControlBindingAddInput",
                children: [(0, tb.jsxs)("div", {
                  className: "PadCaptureBox",
                  children: [(0, tb.jsx)("span", {
                    children: fb("controller:settingsCapturePrompt")
                  }), (0, tb.jsx)("div", {
                    ref: Hb,
                    className: "PadCaptureHoldFill"
                  })]
                }), (0, tb.jsx)("div", {
                  className: "ControlBindingAddCancel",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    Yb(null)
                  },
                  children: "\xd7"
                })]
              }), Qb && (0, tb.jsx)("div", {
                className: "PadCaptureHint",
                children: (0, tb.jsx)(US.e, {
                  text: fb((0, Ab.b)(mb, (0, Ab.h)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
                    button: US.h
                  }),
                  glyph: (0, Ab.h)("menuBack")
                })
              })]
            })]
          }), rb.map((bb => (0, tb.jsx)("div", {
            className: "ControlRowWarning PadSwapNotice",
            children: (0, tb.jsx)(US.e, {
              text: fb("controller:settingsSwapNotice", {
                action: fb(nS.k[bb]),
                button: US.h
              }),
              glyph: (0, Ab.h)(bb)
            })
          }, bb))), Qb && (0, tb.jsx)("div", {
            className: "PadCaptureTimer",
            style: {
              animationDuration: `${nS.w}ms`
            }
          })]
        })
      },
      Gr = [],
      Tr = bb => {
        let {
          layoutSetting: Lb
        } = bb;
        const {
          t: Qb
        } = (0, Vb.F)(), Yb = (0, wb.n)();
        (0, Xb.A)();
        const Hb = (0, Ob.useRef)(null),
          [Sb, rb] = (0, Ob.useState)(null),
          fb = (0, Ob.useCallback)(((bb, Lb) => {
            const Qb = (0, wb.f)().bindings;
            (0, Ab.D)(bb, Lb);
            const Yb = (0, Ab.y)(Qb, bb);
            rb(Yb.length > 0 ? {
              action: bb,
              swapped: Yb
            } : null)
          }), []),
          [mb, Tb] = ((bb, Lb) => {
            const [Qb, Yb] = (0, Ob.useState)(null), Vb = (0, Ob.useMemo)((() => Qb ? () => {
              const Vb = (0, Ab.h)("menuBack"),
                Hb = new nS.e(Vb, (0, Ab.h)("menuConfirm"), (bb => (0, Ab.b)(Qb, bb)));
              return {
                onFrame: (Yb, Sb) => {
                  var rb;
                  const fb = Yb.frame.timestampMs,
                    mb = Hb.update({
                      ...Yb,
                      isDown: bb => (0, Gb.F)(Yb.frame.values, bb)
                    }, fb);
                  null === (rb = bb.current) || void 0 === rb || rb.style.setProperty("width", 100 * Hb.getBindHoldProgress(fb) + "%"), mb && ("bind" === mb.kind ? (Fb.c.consumeButton(mb.button), Lb(Qb, mb.button)) : Fb.c.consumeButton(Vb), Sb())
                },
                onEnd: () => {
                  Yb(null)
                },
                timeoutMs: nS.w
              }
            } : null), [Qb, bb, Lb]);
            return wr(Vb), [Qb, Yb]
          })(Hb, fb),
          kb = bb => {
            bb && rb(null), Tb(bb)
          };
        (0, Ob.useEffect)((() => {
          if (!Sb) return;
          const bb = window.setTimeout((() => {
            rb(null)
          }), nS.ub);
          return () => {
            window.clearTimeout(bb)
          }
        }), [Sb]);
        const ib = !Yb.swapSticks && 0 === Object.keys(Yb.bindings).length;
        return (0, tb.jsxs)("div", {
          className: "ControlsContainer PadControlsContainer",
          children: [(0, tb.jsx)("div", {
            className: "SliderText",
            children: Qb("controller:settingsRemap")
          }), (0, tb.jsx)("div", {
            className: "ControllerSettingsHint",
            children: Qb("controller:settingsRemapHint")
          }), (0, tb.jsx)(oS.S, {
            className: "ResetBindingsButton PadResetAllButton",
            disabled: ib,
            onClick: () => {
              kb(null), rb(null), (0, Ab.G)()
            },
            children: Qb("controller:settingsResetAll")
          }), Lb, nS.mb.map(((bb, Lb) => (0, tb.jsx)(Ar.d, {
            title: Qb(bb.titleKey),
            defaultOpen: 0 === Lb,
            children: bb.rows.map((bb => (0, tb.jsx)(Xr, {
              row: bb,
              capturing: "action" === bb.kind && bb.action === mb,
              onCapture: kb,
              holdFillRef: Hb,
              onRebind: fb,
              swapped: "action" === bb.kind && (null === Sb || void 0 === Sb ? void 0 : Sb.action) === bb.action ? Sb.swapped : Gr
            }, "action" === bb.kind ? bb.action : bb.labelKey)))
          }, bb.titleKey)))]
        })
      },
      kr = bb => {
        let {
          deadzone: Lb,
          dotRef: Qb,
          labelKey: Yb
        } = bb;
        const {
          t: Hb
        } = (0, Vb.F)();
        return (0, tb.jsxs)("div", {
          className: "ControllerTesterStick",
          children: [(0, tb.jsxs)("div", {
            className: "ControllerTesterStickCircle",
            children: [(0, tb.jsx)("div", {
              className: "ControllerTesterDeadzone",
              style: {
                width: 100 * Lb + "%",
                height: 100 * Lb + "%"
              }
            }), (0, tb.jsx)("div", {
              ref: Qb,
              className: "ControllerTesterDot"
            })]
          }), (0, tb.jsx)("div", {
            className: "ControllerTesterStickLabel",
            children: Hb(Yb)
          })]
        })
      },
      ir = (bb, Lb, Qb, Yb) => {
        var Vb;
        bb && (bb.style.left = 50 + 50 * Math.max(-1, Math.min(1, Lb.x)) + "%", bb.style.top = 50 + 50 * Math.max(-1, Math.min(1, Lb.y)) + "%", null === (Vb = bb.parentElement) || void 0 === Vb || Vb.classList.toggle("Active", Yb || Math.hypot(Lb.x, Lb.y) > Qb))
      },
      ar = bb => {
        const Lb = {
            deadzone: bb.moveDeadzone,
            labelKey: "controller:settingsActionMove"
          },
          Qb = {
            deadzone: bb.lookDeadzone,
            labelKey: "controller:settingsActionLook"
          };
        return bb.swapSticks ? {
          left: Qb,
          right: Lb
        } : {
          left: Lb,
          right: Qb
        }
      },
      lr = () => {
        const {
          t: bb
        } = (0, Vb.F)(), Lb = (() => {
          const [bb, Lb] = (0, Ob.useState)((() => Sb.f.getActivePad()));
          return (0, iV.d)(Sb.b, (() => {
            Lb(Sb.f.getActivePad())
          })), bb
        })(), Qb = ar((0, wb.n)()), Yb = (0, Ob.useRef)(null), Hb = (0, Ob.useRef)(null), rb = (0, Ob.useRef)([]), fb = (0, Ob.useRef)(null), mb = (0, Ob.useRef)(null), [Xb, Tb] = (bb => {
          const [Lb, Qb] = (0, Ob.useState)(!1), Yb = (0, Ob.useMemo)((() => Lb ? () => {
            const Lb = (0, Ab.h)("menuBack"),
              Yb = new nS.i;
            return {
              onFrame: (Qb, Vb) => {
                var Hb;
                const Sb = Yb.update({
                  pressed: Qb.wasPressed(Lb),
                  zA: Qb.isHeld(Lb)
                }, Qb.frame.timestampMs);
                null === (Hb = bb.current) || void 0 === Hb || Hb.style.setProperty("width", 100 * Sb + "%"), Sb >= 1 && (Fb.c.consumeButton(Lb), Vb())
              },
              onEnd: () => {
                Qb(!1)
              }
            }
          } : null), [Lb, bb]);
          return wr(Yb), [Lb, Qb]
        })(Hb);
        (0, Ob.useEffect)((() => {
          const bb = bb => {
            for (const Qb of Gb.S) {
              const Lb = (0, Gb.k)(Qb),
                Yb = rb.current[Lb];
              if (!Yb) continue;
              const Vb = bb.values[Lb];
              Yb.classList.toggle("Pressed", Vb >= Gb.x), (0, Gb.H)(Lb) && Yb.style.setProperty("--trigger-fill", `${Math.round(100*Vb)}%`)
            }
            const Lb = ar((0, wb.f)());
            ir(fb.current, bb.leftStick, Lb.left.deadzone, bb.values[(0, Gb.k)("LS")] >= Gb.x), ir(mb.current, bb.rightStick, Lb.right.deadzone, bb.values[(0, Gb.k)("RS")] >= Gb.x)
          };
          return Lb || bb((0, Gb.u)()), Sb.f.onFrame(bb)
        }), [Lb]), (0, Ob.useEffect)((() => {
          Lb || Tb(!1)
        }), [Lb, Tb]), (0, Ob.useEffect)((() => {
          var bb;
          Xb && (null === (bb = Yb.current) || void 0 === bb || bb.scrollIntoView({
            block: "nearest"
          }))
        }), [Xb]);
        const kb = nS.gb.find((bb => bb.value === (null === Lb || void 0 === Lb ? void 0 : Lb.family)));
        return (0, tb.jsxs)("div", {
          ref: Yb,
          className: hb()("SettingBox ControllerTester", {
            Testing: Xb
          }),
          children: [(0, tb.jsxs)("div", {
            className: "ControllerTesterHeader",
            children: [(0, tb.jsxs)("div", {
              className: "ControllerTesterInfo",
              children: [Lb && (0, tb.jsx)("div", {
                children: bb("controller:settingsTesterFamily", {
                  family: kb ? bb(kb.labelKey) : Lb.family
                })
              }), Lb && (0, tb.jsx)("div", {
                className: "ControllerTesterPadId",
                children: Lb.id
              }), !Lb && (0, tb.jsx)("div", {
                children: bb("controller:settingsTesterNoPad")
              })]
            }), (Lb || Xb) && (0, tb.jsx)(oS.e, {
              className: "ControllerTesterToggle",
              onClick: () => {
                Tb(!Xb)
              },
              children: bb(Xb ? "controller:settingsTesterStop" : "controller:settingsTesterStart")
            })]
          }), Lb && !Xb && (0, tb.jsx)("div", {
            className: "ControllerSettingsHint",
            children: bb("controller:settingsTesterHint")
          }), Xb && (0, tb.jsxs)("div", {
            className: "ControllerTesterBanner",
            children: [(0, tb.jsx)(US.e, {
              text: bb("controller:settingsTesterTesting", {
                button: US.h
              }),
              glyph: (0, Ab.h)("menuBack")
            }), (0, tb.jsx)("div", {
              ref: Hb,
              className: "ControllerTesterExitFill"
            })]
          }), (0, tb.jsxs)("div", {
            className: "ControllerTesterBody",
            children: [(0, tb.jsx)(kr, {
              deadzone: Qb.left.deadzone,
              dotRef: fb,
              labelKey: Qb.left.labelKey
            }), (0, tb.jsx)("div", {
              className: "ControllerTesterButtons",
              children: Gb.S.map((bb => {
                const Qb = (0, Gb.k)(bb);
                return (0, tb.jsx)("div", {
                  ref: bb => {
                    rb.current[Qb] = bb
                  },
                  className: (0, Gb.H)(Qb) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
                  children: (0, tb.jsx)(zV, {
                    glyph: bb,
                    family: null === Lb || void 0 === Lb ? void 0 : Lb.family
                  })
                }, bb)
              }))
            }), (0, tb.jsx)(kr, {
              deadzone: Qb.right.deadzone,
              dotRef: mb,
              labelKey: Qb.right.labelKey
            })]
          })]
        })
      },
      Nr = (0, Ob.memo)((function() {
        const {
          t: bb
        } = (0, Vb.F)(), Lb = (0, wb.n)(), [Qb, Yb] = (0, Ob.useState)(!1);
        return (0, Ob.useEffect)((() => {
          if (!Qb) return;
          const bb = window.setTimeout((() => {
            Yb(!1)
          }), nS.ub);
          return () => {
            window.clearTimeout(bb)
          }
        }), [Qb]), (0, tb.jsxs)("div", {
          className: "SettingsMenuRightInner ControllerCategory",
          children: [(0, tb.jsx)(vS, {
            text: bb("controller:settingsLook")
          }), (0, tb.jsx)(dS, {
            settingKey: "lookSensitivityX",
            label: bb("controller:settingsLookSensitivityX"),
            range: nS.pb,
            format: nS.Q
          }), (0, tb.jsx)(dS, {
            settingKey: "lookSensitivityY",
            label: bb("controller:settingsLookSensitivityY"),
            range: nS.pb,
            format: nS.Q
          }), (0, tb.jsx)(dS, {
            settingKey: "aimLookSensitivity",
            label: bb("controller:settingsAimLookSensitivity"),
            range: nS.m,
            format: nS.Q
          }), (0, tb.jsx)(RS, {
            label: bb("controller:settingsLookCurve"),
            hint: bb("controller:settingsLookCurveHint"),
            options: nS.bb,
            value: Lb.lookCurve,
            onChange: bb => {
              (0, wb.k)({
                lookCurve: bb
              })
            }
          }), (0, tb.jsx)(DS.c, {
            label: bb("controller:settingsInvertLookX"),
            checked: Lb.invertLookX,
            onClick: bb => {
              (0, wb.k)({
                invertLookX: bb
              })
            }
          }), (0, tb.jsx)(DS.c, {
            label: bb("controller:settingsInvertLookY"),
            checked: Lb.invertLookY,
            onClick: bb => {
              (0, wb.k)({
                invertLookY: bb
              })
            }
          }), (0, tb.jsx)(dS, {
            settingKey: "lookDeadzone",
            label: bb("controller:settingsLookDeadzone"),
            range: nS.F,
            format: nS.M
          }), (0, tb.jsx)(rr, {}), (0, tb.jsx)(vS, {
            text: bb("controller:settingsMovement")
          }), (0, tb.jsx)(dS, {
            settingKey: "moveDeadzone",
            label: bb("controller:settingsMoveDeadzone"),
            range: nS.F,
            format: nS.M
          }), (0, tb.jsx)(DS.c, {
            label: bb("controller:settingsAutoSprint"),
            checked: Lb.autoSprint,
            onClick: bb => {
              (0, wb.k)({
                autoSprint: bb
              })
            },
            circleInfoText: bb("controller:settingsAutoSprintInfo")
          }), (0, tb.jsx)(RS, {
            label: bb("controller:settingsSneak"),
            options: nS.tb,
            value: Lb.sneakMode,
            onChange: bb => {
              (0, wb.k)({
                sneakMode: bb
              })
            }
          }), (0, tb.jsx)(vS, {
            text: bb("controller:settingsButtons")
          }), (0, tb.jsx)(RS, {
            label: bb("controller:settingsPromptFamily"),
            options: nS.gb,
            value: Lb.promptFamily,
            onChange: bb => {
              (0, wb.k)({
                promptFamily: bb
              })
            }
          }), (0, tb.jsx)(DS.c, {
            label: bb("controller:settingsHideButtonHints"),
            checked: Lb.hideButtonHints,
            onClick: bb => {
              (0, wb.k)({
                hideButtonHints: bb
              })
            }
          }), (0, tb.jsx)(DS.c, {
            label: bb("controller:settingsVibration"),
            checked: Lb.vibration,
            onClick: bb => {
              (0, wb.k)({
                vibration: bb
              }), bb && SV("preview")
            }
          }), (0, tb.jsx)(dS, {
            settingKey: "cursorSpeed",
            label: bb("controller:settingsCursorSpeed"),
            range: nS.C,
            format: nS.Q
          }), (0, tb.jsx)(DS.c, {
            label: bb("controller:settingsCursorMagnetism"),
            checked: Lb.cursorMagnetism,
            onClick: bb => {
              (0, wb.k)({
                cursorMagnetism: bb
              })
            }
          }), (0, tb.jsx)(DS.c, {
            label: bb("controller:settingsMenuBackToCategories"),
            checked: Lb.menuBackToCategories,
            onClick: bb => {
              (0, wb.k)({
                menuBackToCategories: bb
              })
            }
          }), (0, tb.jsx)(Tr, {
            layoutSetting: (0, tb.jsxs)(tb.Fragment, {
              children: [Ab.f.map((Qb => (0, tb.jsx)(DS.c, {
                label: bb(nS.X[Qb]),
                checked: (0, Ab.A)(Qb, Lb),
                onClick: bb => {
                  Yb(!(0, Ab.K)(Qb, bb))
                }
              }, Qb))), Qb && (0, tb.jsx)("div", {
                className: "PadLayoutRefusedNotice",
                role: "status",
                children: bb("controller:settingsLayoutRefusedToast")
              })]
            })
          }), (0, tb.jsx)(mr, {}), (0, tb.jsx)(vS, {
            text: bb("controller:settingsAlternatives")
          }), (0, tb.jsx)("div", {
            className: "ControllerSettingsHint",
            children: bb("controller:settingsAlternativesHint")
          }), (0, tb.jsx)(RS, {
            label: bb("controller:settingsMenuNavigation"),
            hint: bb("controller:settingsMenuNavigationHint"),
            options: nS.fb,
            value: Lb.menuNavigation,
            onChange: bb => {
              (0, wb.k)({
                menuNavigation: bb
              })
            }
          }), (0, tb.jsx)(RS, {
            label: bb("controller:settingsInventoryNavigation"),
            hint: bb("controller:settingsInventoryNavigationHint"),
            options: nS.U,
            value: Lb.inventoryNavigation,
            onChange: bb => {
              (0, wb.k)({
                inventoryNavigation: bb
              })
            }
          }), (0, tb.jsx)(RS, {
            label: bb("controller:settingsQuickChat"),
            hint: bb("controller:settingsQuickChatHint"),
            options: nS.jb,
            value: Lb.quickChat,
            onChange: bb => {
              (0, wb.k)({
                quickChat: bb
              })
            }
          }), (0, tb.jsx)(RS, {
            label: bb("controller:settingsLeaderboardButton"),
            hint: bb("controller:settingsLeaderboardButtonHint"),
            options: nS.Z,
            value: Lb.leaderboardButton,
            onChange: bb => {
              (0, wb.k)({
                leaderboardButton: bb
              })
            }
          }), (0, tb.jsx)(vS, {
            text: bb("controller:settingsTester")
          }), (0, tb.jsx)(lr, {})]
        })
      }));
    (0, Vb.e)(Yb);
    for (const gr of (0, Hb.o)()) gr.connected ? Sb.f.handleConnectionEvent(gr) : Sb.f.handleDisconnectionEvent(gr);
    const sr = () => null !== Sb.f.getActivePad(),
      xr = () => VQ.getState(),
      zr = () => VQ.isSteppingSlots(),
      Pr = (bb, Lb) => {
        const Qb = dY.getFocused();
        dY.isActive() && Qb && bb.contains(Qb) && dY.setFocus(Lb, {
          scroll: !1
        })
      }
  },
  10388: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => fb,
      h: () => mb
    });
    var Yb = Qb(1784),
      Vb = Qb(1777);
    const Hb = {
        "054c": "playstation",
        "057e": "nintendo"
      },
      Sb = "28de",
      rb = new Set(["1205"]),
      fb = (bb, Lb) => {
        const Qb = (0, Yb.c)(bb);
        if ((null === Qb || void 0 === Qb ? void 0 : Qb.vendor) === Sb) return rb.has(Qb.product) ? "steamdeck" : "xbox";
        if (Qb && Hb[Qb.vendor]) return Hb[Qb.vendor];
        if ((0, Vb.d)(bb)) return "nintendo";
        const fb = `${bb} ${null!==Lb&&void 0!==Lb?Lb:""}`.toLowerCase();
        return /dualsense|dualshock|playstation|sony/.test(fb) ? "playstation" : /nintendo|switch|joy-con|pro controller/.test(fb) ? "nintendo" : /steam deck/.test(fb) ? "steamdeck" : "xbox"
      },
      mb = bb => {
        var Lb;
        return (null === (Lb = (0, Yb.c)(bb)) || void 0 === Lb ? void 0 : Lb.vendor) === Sb
      }
  },
  10423: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => mb,
      e: () => rb
    });
    var Yb = Qb(10385);
    const Vb = ["capture", "keyboard", "wheel", "inventory", "cursor", "focus", "gameplay"],
      Hb = new Set(["capture", "gameplay"]),
      Sb = ["Up", "Down", "Left", "Right"],
      rb = bb => Sb.includes(bb),
      fb = .25;
    const mb = new class {
      constructor() {
        this.consumers = new Map, this.activeName = null, this.zA = new Array(Yb.R).fill(!1), this.previousHeld = new Array(Yb.R).fill(!1), this.consumedButtons = new Array(Yb.R).fill(!1), this.suppressedReleases = new Array(Yb.R).fill(!1), this.wakeOwned = new Array(Yb.R).fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.peek = null, this.lastFrame = (0, Yb.u)()
      }
      register(bb) {
        return this.consumers.has(bb.name) && console.warn(`Controller consumer "${bb.name}" registered twice; the newer one replaces it.`), this.consumers.set(bb.name, bb), () => {
          var Lb;
          this.consumers.get(bb.name) === bb && (this.activeName === bb.name ? (this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()) : (null === (Lb = this.peek) || void 0 === Lb ? void 0 : Lb.over) === bb.name && (this.peek = null), this.consumers.delete(bb.name))
        }
      }
      getActiveConsumerName() {
        return this.activeName
      }
      isButtonHeld(bb) {
        return this.zA[(0, Yb.k)(bb)]
      }
      getLastFrame() {
        return this.lastFrame
      }
      clear() {
        this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()
      }
      reset() {
        this.deactivateCurrent(), this.activeName = null, this.zA = new Array(Yb.R).fill(!1), this.previousHeld = new Array(Yb.R).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.lastFrame = (0, Yb.u)()
      }
      dispatch(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.lastFrame = bb, this.previousHeld = this.zA, this.zA = (0, Yb.o)(bb.values, this.previousHeld);
        for (let Hb = 0; Hb < Yb.R; Hb++) this.suppressedReleases[Hb] = !this.zA[Hb] && this.consumedButtons[Hb], this.zA[Hb] || (this.consumedButtons[Hb] = !1), this.wakeOwned[Hb] && (this.zA[Hb] ? (this.consumedButtons[Hb] = !0, this.wakeOwned[Hb] = !1) : bb.values[Hb] < Yb.Q && (this.wakeOwned[Hb] = !1));
        Math.hypot(bb.leftStick.x, bb.leftStick.y) < fb && (this.leftStickConsumed = !1), Math.hypot(bb.rightStick.x, bb.rightStick.y) < fb && (this.rightStickConsumed = !1);
        const Vb = this.pickActive();
        if ((null === Vb || void 0 === Vb ? void 0 : Vb.name) !== this.activeName) {
          var Sb, rb, mb, Ab, Fb, wb;
          const bb = this.activeName,
            Lb = {
              left: !this.leftStickConsumed,
              right: !this.rightStickConsumed
            },
            Qb = null !== (Sb = null === Vb || void 0 === Vb || null === (rb = Vb.peek) || void 0 === rb ? void 0 : rb.call(Vb)) && void 0 !== Sb ? Sb : null,
            Hb = null === bb && !!Qb && !(null === (mb = this.consumers.get(Qb.over)) || void 0 === mb || !mb.onPeekFrame),
            fb = Qb && (Qb.over === bb || Hb) ? Qb : null,
            Xb = null !== this.peek && this.peek.over === (null === Vb || void 0 === Vb ? void 0 : Vb.name) ? this.peek : null;
          this.deactivateCurrent(null !== fb, null !== Xb), this.activeName = null !== (Ab = null === Vb || void 0 === Vb ? void 0 : Vb.name) && void 0 !== Ab ? Ab : null, null === bb || this.handOffPending || this.consumeAllHeld();
          const Gb = null === (Fb = null !== fb && void 0 !== fb ? fb : Xb) || void 0 === Fb ? void 0 : Fb.stick;
          "left" === Gb && Lb.left ? this.leftStickConsumed = !1 : "right" === Gb && Lb.right && (this.rightStickConsumed = !1), this.peek = fb, Vb || null === bb ? Vb && (null === (wb = this.idleResume) || void 0 === wb ? void 0 : wb.name) === Vb.name && (this.idleResume.left && (this.leftStickConsumed = !1), this.idleResume.right && (this.rightStickConsumed = !1)) : this.idleResume = {
            name: bb,
            left: Lb.left && this.leftStickConsumed,
            right: Lb.right && this.rightStickConsumed
          }, Vb && (this.idleResume = null);
          for (let Vb = 0; Vb < Yb.R; Vb++) this.previousHeld[Vb] && !this.zA[Vb] && (this.suppressedReleases[Vb] = !0)
        }
        var Xb, Gb;
        (this.handOffPending = !1, Vb) && (Qb && !Hb.has(Vb.name) && this.consumeWakePress(Vb), Vb.onFrame(this.buildInput(bb, Lb, Qb)), this.peek && (null === (Xb = this.consumers.get(this.peek.over)) || void 0 === Xb || null === (Gb = Xb.onPeekFrame) || void 0 === Gb || Gb.call(Xb, this.buildInput(bb, Lb, !1, this.peek.stick))))
      }
      consumeWakePress(bb) {
        for (let Vb = 0; Vb < Yb.R; Vb++) {
          var Lb, Qb;
          const Hb = Yb.S[Vb];
          (null !== (Lb = null === (Qb = bb.wakePressActs) || void 0 === Qb ? void 0 : Qb.call(bb, Hb)) && void 0 !== Lb ? Lb : Sb.includes(Hb)) || (this.zA[Vb] ? this.consumedButtons[Vb] = !0 : this.lastFrame.values[Vb] >= Yb.N && (this.wakeOwned[Vb] = !0))
        }
      }
      pickActive() {
        for (const bb of Vb) {
          const Lb = this.consumers.get(bb);
          if (Lb && Lb.isActive()) return Lb
        }
        return null
      }
      deactivateCurrent() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var Qb, Yb, Vb, Hb;
        this.activeName && (null === (Qb = this.consumers.get(this.activeName)) || void 0 === Qb || null === (Yb = Qb.onDeactivate) || void 0 === Yb || Yb.call(Qb, bb));
        this.peek && !Lb && (null === (Vb = this.consumers.get(this.peek.over)) || void 0 === Vb || null === (Hb = Vb.onDeactivate) || void 0 === Hb || Hb.call(Vb, !1));
        this.peek = null
      }
      consumeAllHeld() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.idleResume = null;
        for (let Vb = 0; Vb < Yb.R; Vb++) this.zA[Vb] && (this.consumedButtons[Vb] = !0);
        const {
          leftStick: Lb,
          rightStick: Qb
        } = this.lastFrame;
        this.leftStickConsumed = "left" !== bb && (this.leftStickConsumed || Math.hypot(Lb.x, Lb.y) >= fb), this.rightStickConsumed = "right" !== bb && (this.rightStickConsumed || Math.hypot(Qb.x, Qb.y) >= fb)
      }
      handOffHeldInput() {
        this.handOffPending = !0
      }
      consumeButton(bb) {
        const Lb = (0, Yb.k)(bb);
        this.zA[Lb] && (this.consumedButtons[Lb] = !0)
      }
      buildInput(bb, Lb, Qb, Vb) {
        const Hb = this.zA,
          Sb = this.previousHeld,
          rb = Vb ? new Array(Yb.R).fill(!0) : [...this.consumedButtons],
          fb = Vb ? rb : [...this.suppressedReleases],
          mb = !this.leftStickConsumed && (!Vb || "left" === Vb),
          Ab = !this.rightStickConsumed && (!Vb || "right" === Vb);
        return {
          frame: bb,
          dtMs: Lb,
          isHeld: bb => {
            const Lb = (0, Yb.k)(bb);
            return Hb[Lb] && !rb[Lb]
          },
          wasPressed: bb => {
            const Lb = (0, Yb.k)(bb);
            return Hb[Lb] && !Sb[Lb] && !rb[Lb]
          },
          wasReleased: bb => {
            const Lb = (0, Yb.k)(bb);
            return !Hb[Lb] && Sb[Lb] && !fb[Lb]
          },
          value: Lb => {
            const Qb = (0, Yb.k)(Lb);
            return rb[Qb] ? 0 : bb.values[Qb]
          },
          leftStick: mb ? bb.leftStick : {
            x: 0,
            y: 0
          },
          rightStick: Ab ? bb.rightStick : {
            x: 0,
            y: 0
          },
          wokeDevice: Qb
        }
      }
    }
  },
  10404: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => wb.f,
      d: () => wb.g,
      f: () => eb,
      i: () => Kb,
      k: () => pb,
      n: () => Mb
    });
    var Yb = Qb(73),
      Vb = Qb(1098),
      Hb = Qb(30),
      Sb = Qb(1804),
      rb = Qb(40),
      fb = Qb(10407),
      mb = Qb(10385),
      Ab = Qb(10398),
      Fb = Qb(10383),
      wb = Qb(2412),
      Xb = Qb(10414);
    const Gb = {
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
      Tb = "controllerSettings",
      kb = ["bindings", "promptFamily", "hideButtonHints", "swapSticks", "swapConfirmBack", "leaderboardButton"],
      ib = ["auto", ...fb.e],
      ab = bb => Lb => "number" === typeof Lb && Number.isFinite(Lb) ? (0, Xb.A)(Lb, bb) : void 0,
      lb = bb => "boolean" === typeof bb ? bb : void 0,
      Nb = bb => Lb => (0, Vb.k)(bb, Lb) ? Lb : void 0,
      sb = {
        lookSensitivityX: ab(Xb.pb),
        lookSensitivityY: ab(Xb.pb),
        aimLookSensitivity: ab(Xb.m),
        invertLookX: lb,
        invertLookY: lb,
        lookCurve: Nb(mb.J),
        lookDeadzone: ab(Xb.F),
        moveDeadzone: ab(Xb.F),
        swapSticks: lb,
        autoSprint: lb,
        sneakMode: Nb(["toggle", "hold"]),
        tapHoldTime: Nb(["short", "medium", "long"]),
        attackMode: Nb(["hold", "toggle"]),
        promptFamily: Nb(ib),
        hideButtonHints: lb,
        vibration: lb,
        cursorSpeed: ab(Xb.C),
        cursorMagnetism: lb,
        buttonRepeat: Nb(mb.n),
        largePointer: lb,
        menuBackToCategories: lb,
        swapConfirmBack: lb,
        menuNavigation: Nb(["hybrid", "focus", "cursor"]),
        inventoryNavigation: Nb(["hybrid", "slot", "cursor"]),
        quickChat: Nb(["wheel", "off"]),
        leaderboardButton: Nb(["shop", "leaderboard"]),
        gyroAiming: lb,
        gyroSensitivity: ab(Xb.T),
        gyroActivation: Nb(["always", "aiming", "button"]),
        gyroButton: Nb(mb.S),
        emoteButton: Nb(["tapHold", "wheel"])
      },
      xb = [{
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
      zb = bb => {
        const Lb = {};
        if ("object" !== typeof bb || null === bb) return Lb;
        for (const [Qb, Yb] of Object.entries(bb)) Object.prototype.hasOwnProperty.call(Ab.j, Qb) && (0, Vb.k)(mb.S, Yb) && (Lb[Qb] = Yb);
        return Lb
      },
      Pb = bb => {
        const Lb = {};
        for (const Qb of Object.keys(Gb))("bindings" === Qb ? Object.keys(bb.bindings).length > 0 : bb[Qb] !== Gb[Qb]) && (Lb[Qb] = bb[Qb]);
        0 !== Object.keys(Lb).length ? rb.j.setItem(Tb, Lb) : rb.j.removeItem(Tb)
      };
    let gb = (() => {
        const bb = rb.j.getItem(Tb),
          Lb = (bb => {
            const Lb = "object" === typeof bb && null !== bb ? bb : {},
              Qb = {
                ...Gb,
                bindings: zb(Lb.bindings)
              };
            for (const Vb of Object.keys(sb)) {
              const bb = sb[Vb](Lb[Vb]);
              void 0 !== bb && (Qb[Vb] = bb)
            }
            const Yb = Object.keys(Lb).filter((bb => !!Object.prototype.hasOwnProperty.call(Gb, bb) && ("bindings" === bb ? "object" !== typeof Lb.bindings || null === Lb.bindings || Object.keys(Lb.bindings).length !== Object.keys(Qb.bindings).length : Qb[bb] !== Lb[bb])));
            return Yb.length > 0 && console.warn(`Stored controller settings had invalid values, replaced with defaults: ${Yb.join(", ")}`), Qb
          })(bb);
        return null !== bb && void 0 !== bb && Pb(Lb), Lb
      })(),
      Jb = {
        ...gb,
        ...(() => {
          if ("undefined" === typeof window) return {};
          const bb = {},
            Lb = new URLSearchParams(window.location.search);
          for (const {
              param: Qb,
              key: Yb
            }
            of xb) {
            const Vb = sb[Yb](Lb.get(Qb));
            void 0 !== Vb && (bb[Yb] = Vb)
          }
          return bb
        })()
      };
    const eb = () => Jb,
      Kb = () => {
        var bb, Lb;
        const Qb = eb().promptFamily;
        return "auto" !== Qb ? Qb : null !== (bb = null === (Lb = Fb.f.getActivePad()) || void 0 === Lb ? void 0 : Lb.family) && void 0 !== bb ? bb : "xbox"
      },
      pb = bb => {
        const Lb = Jb;
        gb = {
          ...gb,
          ...bb
        }, Pb(gb), Jb = {
          ...Jb,
          ...bb
        }, (bb => {
          Hb.i.YF(wb.g, Jb), kb.some((Lb => bb[Lb] !== Jb[Lb])) && Hb.i.YF(wb.f, Jb)
        })(Lb)
      },
      Mb = () => {
        const [bb, Lb] = (0, Yb.useState)(Jb);
        return (0, Sb.d)(wb.g, Lb), bb
      }
  },
  10857: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Vb
    });
    const Yb = new Set(["Alt", "AltGraph", "Meta", "OS", "AudioVolumeUp", "AudioVolumeDown", "AudioVolumeMute", "MediaPlayPause", "MediaPlay", "MediaPause", "MediaStop", "MediaTrackNext", "MediaTrackPrevious", "BrowserBack", "BrowserForward", "BrowserHome", "GoBack", "LaunchApplication1", "LaunchApplication2", "LaunchMail", "PrintScreen", "Unidentified"]),
      Vb = bb => Yb.has(bb)
  },
  10383: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Tb.c,
      f: () => lb
    });
    var Yb = Qb(10385),
      Vb = Qb(10388);
    const Hb = .1,
      Sb = .3;
    class rb {
      constructor() {
        this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
      }
      observe(bb, Lb) {
        const Qb = null === this.lastMs ? 0 : Math.min(Math.max(0, Lb - this.lastMs), 100);
        this.lastMs = Lb;
        const Yb = Math.hypot(bb.x, bb.y);
        if (Yb >= Sb) return this.anchor = null, void(this.returning = !0);
        Yb >= Hb || (this.returning = !1);
        const Vb = this.anchor;
        if (!Vb || Math.hypot(bb.x - Vb.x, bb.y - Vb.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
          x: bb.x,
          y: bb.y
        }, this.steadyMs = 0, void(this.anchorLearned = !1);
        if (this.steadyMs += Qb, this.steadyMs < 1e3) return;
        const rb = Math.max(Yb, Math.hypot(Vb.x, Vb.y));
        rb < Hb ? this.deadzone = 0 : this.returning && (this.deadzone = rb + .05, this.anchorLearned = !0)
      }
      getDeadzone() {
        return this.deadzone
      }
      apply(bb) {
        return Math.hypot(bb.x, bb.y) < this.deadzone ? {
          x: 0,
          y: 0
        } : bb
      }
    }
    const fb = (bb, Lb) => {
        var Qb, Yb;
        return null !== (Qb = bb && (null === (Yb = Object.getOwnPropertyDescriptor(bb, Lb)) || void 0 === Yb ? void 0 : Yb.get)) && void 0 !== Qb ? Qb : null
      },
      mb = bb => {
        const Lb = bb.vendorName;
        return "string" === typeof Lb ? Lb : void 0
      },
      Ab = ((bb, Lb) => {
        const Qb = fb(bb, "index"),
          Yb = fb(bb, "id"),
          Vb = fb(bb, "connected"),
          Hb = fb(bb, "mapping"),
          Sb = fb(bb, "buttons"),
          rb = fb(bb, "axes"),
          Ab = fb(Lb, "pressed"),
          Fb = fb(Lb, "value");
        return Qb && Yb && Vb && Hb && Sb && rb && Ab && Fb ? bb => {
          const Lb = Sb.call(bb),
            fb = rb.call(bb),
            wb = {
              index: Number(Qb.call(bb)),
              id: String(Yb.call(bb)),
              connected: !0 === Vb.call(bb),
              mapping: String(Hb.call(bb)),
              buttons: [],
              axes: [],
              vendorName: mb(bb)
            };
          for (let Qb = 0; Qb < Lb.length; Qb++) wb.buttons.push({
            pressed: !0 === Ab.call(Lb[Qb]),
            value: Number(Fb.call(Lb[Qb]))
          });
          for (let Qb = 0; Qb < fb.length; Qb++) wb.axes.push(Number(fb[Qb]));
          return wb
        } : null
      })("undefined" === typeof Gamepad ? null : Gamepad.prototype, "undefined" === typeof GamepadButton ? null : GamepadButton.prototype),
      Fb = "undefined" === typeof Navigator ? null : Navigator.prototype.getGamepads;
    var wb = Qb(1771),
      Xb = Qb(1777);
    const Gb = bb => ({
      pressed: bb,
      value: bb ? 1 : 0
    });
    var Tb = Qb(2412);
    const kb = Sb,
      ib = bb => {
        const Lb = new Array(Yb.R).fill(0);
        for (let Qb = 0; Qb < Yb.R && Qb < bb.buttons.length; Qb++) {
          const Vb = bb.buttons[Qb];
          Lb[Qb] = Vb.pressed && !(0, Yb.H)(Qb) ? Math.max(Vb.value, Yb.x) : Vb.value
        }
        return Lb
      },
      ab = (bb, Lb) => {
        var Qb, Yb;
        return {
          x: null !== (Qb = bb.axes[Lb]) && void 0 !== Qb ? Qb : 0,
          y: null !== (Yb = bb.axes[Lb + 1]) && void 0 !== Yb ? Yb : 0
        }
      };
    const lb = new class {
      constructor(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ab;
        this.readGamepads = bb, this.requireTrustedPads = Lb, this.nativeReader = Qb, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, this.loggedReadError = !1, this.frameListeners = new Set, this.connectionListeners = new Set, this.anyPadConnected = !1, this.connectedListeners = new Set, this.handleConnectionEvent = bb => {
          bb.isTrusted && this.trustedIndices.add(bb.gamepad.index), this.wake()
        }, this.handleDisconnectionEvent = bb => {
          this.trustedIndices.delete(bb.gamepad.index)
        }, this.pF = bb => {
          if (this.rafId = 0, !this.running) return;
          const Lb = 0 === this.lastTimestampMs ? 16 : Math.min(100, bb - this.lastTimestampMs);
          this.lastTimestampMs = bb;
          try {
            this.poll(bb, Lb)
          } finally {
            this.anyPadConnected && (this.rafId = requestAnimationFrame(this.pF))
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
      onFrame(bb) {
        return this.frameListeners.add(bb), () => {
          this.frameListeners.delete(bb)
        }
      }
      onActivePadChanged(bb) {
        return this.connectionListeners.add(bb), () => {
          this.connectionListeners.delete(bb)
        }
      }
      getActivePad() {
        return this.activeInfo
      }
      hasConnectedPad() {
        return this.anyPadConnected
      }
      onConnectedPadsChanged(bb) {
        return this.connectedListeners.add(bb), () => {
          this.connectedListeners.delete(bb)
        }
      }
      getActiveGamepad() {
        if (!this.activeInfo) return null;
        const bb = this.readPads()[this.activeInfo.index],
          Lb = bb ? this.readPad(bb) : null;
        return Lb && Lb.id === this.activeInfo.id ? bb : null
      }
      poll(bb, Lb) {
        var Qb, Vb;
        const Hb = this.readPads();
        let Sb = null,
          fb = !1;
        const mb = [],
          Ab = Math.max(Hb.length, this.slots.length);
        for (let lb = 0; lb < Ab; lb++) {
          var Fb;
          const Lb = lb < Hb.length ? Hb[lb] : null,
            Qb = Lb ? this.readPad(Lb) : null;
          if (!Qb || !Qb.connected || !this.isUsable(Qb)) {
            this.slots[lb] = null;
            continue
          }
          let Vb = this.slots[lb];
          Vb && Vb.id === Qb.id || (Vb = {
            id: Qb.id,
            zA: [],
            leftSettled: !1,
            rightSettled: !1,
            leftRest: new rb,
            rightRest: new rb
          }, this.slots[lb] = Vb);
          const Ab = ab(Qb, 0),
            wb = ab(Qb, 2);
          !Vb.leftSettled && Math.hypot(Ab.x, Ab.y) < kb && (Vb.leftSettled = !0), !Vb.rightSettled && Math.hypot(wb.x, wb.y) < kb && (Vb.rightSettled = !0), Vb.leftRest.observe(Ab, bb), Vb.rightRest.observe(wb, bb);
          const Xb = ib(Qb),
            Gb = (0, Yb.o)(Xb, Vb.zA),
            Tb = Vb.zA,
            Nb = Gb.map(((bb, Lb) => bb && !Tb[Lb]));
          Vb.zA = Gb;
          const sb = {
            pad: Qb,
            slot: Vb,
            values: Xb
          };
          lb === (null === (Fb = this.activeInfo) || void 0 === Fb ? void 0 : Fb.index) && Qb.id === this.activeInfo.id ? (Sb = sb, fb = Nb.includes(!0)) : Nb.includes(!0) && mb.push({
            polled: sb,
            rose: Nb
          })
        }
        const wb = this.slots.some((bb => null !== bb));
        if (wb !== this.anyPadConnected) {
          this.anyPadConnected = wb;
          for (const bb of this.connectedListeners) bb()
        }
        const Xb = null !== (Qb = null === (Vb = Sb) || void 0 === Vb ? void 0 : Vb.slot.zA) && void 0 !== Qb ? Qb : [],
          Gb = fb ? void 0 : mb.find((bb => {
            let {
              rose: Lb
            } = bb;
            return Lb.some(((bb, Lb) => bb && !Xb[Lb]))
          }));
        if (Gb ? (Sb = Gb.polled, this.setActive(Gb.polled.pad)) : this.activeInfo && !Sb && this.setActive(null), !Sb || !this.activeInfo) return;
        const Tb = ((bb, Lb) => {
          let {
            pad: Qb,
            slot: Vb,
            values: Hb
          } = bb;
          const Sb = (0, Yb.u)(Lb);
          return Sb.values = Hb, Vb.leftSettled && (Sb.leftStick = Vb.leftRest.apply(ab(Qb, 0))), Vb.rightSettled && (Sb.rightStick = Vb.rightRest.apply(ab(Qb, 2))), Sb
        })(Sb, bb);
        for (const Yb of this.frameListeners) Yb(Tb, Lb, this.activeInfo)
      }
      readPad(bb) {
        const Lb = this.readSnapshot(bb);
        return Lb && (0, Xb.g)(Lb) ? (bb => {
          const Lb = Lb => {
              var Qb;
              return null !== (Qb = bb.buttons[Lb]) && void 0 !== Qb ? Qb : Gb(!1)
            },
            Qb = Lb => {
              var Qb;
              return null !== (Qb = bb.axes[Lb]) && void 0 !== Qb ? Qb : 0
            },
            Yb = bb.axes.length > 9,
            Vb = Yb ? (bb => {
              const Lb = 0 !== bb;
              return {
                up: Lb && (bb >= -1 && bb < -.7 || bb >= .95 && bb <= 1),
                right: Lb && bb >= -.75 && bb < -.1,
                down: Lb && bb >= -.2 && bb < .45,
                left: Lb && bb >= .4 && bb <= 1
              }
            })(Qb(9)) : {
              up: Qb(5) < -.5,
              down: Qb(5) > .5,
              left: Qb(4) < -.5,
              right: Qb(4) > .5
            };
          return {
            ...bb,
            mapping: "standard",
            buttons: [Lb(1), Lb(2), Lb(0), Lb(3), Lb(4), Lb(5), Lb(6), Lb(7), Lb(8), Lb(9), Lb(10), Lb(11), Gb(Vb.up), Gb(Vb.down), Gb(Vb.left), Gb(Vb.right), Lb(12)],
            axes: [Qb(0), Qb(1), Qb(2), Qb(Yb ? 5 : 3)]
          }
        })(Lb) : Lb
      }
      readSnapshot(bb) {
        if (this.nativeReader) try {
          return this.nativeReader(bb)
        } catch {
          if (this.requireTrustedPads) return null
        }
        return this.requireTrustedPads ? null : (bb => {
          const Lb = bb;
          return {
            index: Lb.index,
            id: Lb.id,
            connected: Lb.connected,
            mapping: Lb.mapping,
            buttons: Array.from(Lb.buttons, (bb => ({
              pressed: bb.pressed,
              value: bb.value
            }))),
            axes: Array.from(Lb.axes),
            vendorName: mb(bb)
          }
        })(bb)
      }
      isUsable(bb) {
        return !(0, wb.e)(bb.id) && ("standard" !== bb.mapping ? (this.warnedNonStandardIds.has(bb.id) || (this.warnedNonStandardIds.add(bb.id), console.warn(`Controller "${bb.id}" has no standard button mapping, so it is ignored.`)), !1) : !this.requireTrustedPads || this.trustedIndices.has(bb.index))
      }
      setActive(bb) {
        this.activeInfo = bb ? {
          index: bb.index,
          id: bb.id,
          family: (0, Vb.d)(bb.id, bb.vendorName)
        } : null;
        for (const Lb of this.connectionListeners) Lb(this.activeInfo)
      }
      readPads() {
        try {
          return this.readGamepads()
        } catch (bb) {
          return this.loggedReadError || (this.loggedReadError = !0, console.warn("Reading gamepads failed; controller input is unavailable.", bb)), []
        }
      }
      wake() {
        this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.pF))
      }
    }((() => Fb ? Fb.call(navigator) : []), !0);
    lb.listenForConnections()
  },
  10929: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Hb,
      i: () => Sb,
      k: () => rb,
      l: () => Vb
    });
    var Yb = Qb(10932);
    const Vb = bb => {
        const Lb = [];
        bb.holdingGun && Lb.push({
          kind: "reload"
        }), bb.touchscreenActionButton && Lb.push({
          kind: "touchButton",
          label: bb.touchscreenActionButton
        });
        for (const Hb of null !== (Qb = null === (Vb = bb.customButtons) || void 0 === Vb ? void 0 : Vb.filter(Yb.f)) && void 0 !== Qb ? Qb : []) {
          var Qb, Vb;
          Lb.push({
            kind: "customButton",
            id: Hb.id,
            icon: Hb.icon,
            description: Hb.description
          })
        }
        return Lb
      },
      Hb = bb => bb.length >= 2,
      Sb = bb => "specialAction" !== bb.kind,
      rb = (bb, Lb) => {
        if (null === bb || null === Lb) return bb === Lb;
        if (bb.kind !== Lb.kind) return !1;
        switch (bb.kind) {
          case "reload":
            return !0;
          case "specialAction":
            return bb.action === Lb.action;
          case "customButton":
            return bb.id === Lb.id && bb.icon === Lb.icon;
          case "touchButton":
            return bb.label === Lb.label
        }
      }
  },
  10861: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Yb
    });
    const Yb = {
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
  10927: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Ab,
      f: () => Xb,
      j: () => Fb,
      m: () => Gb
    });
    var Yb = Qb(73),
      Vb = Qb(30),
      Hb = Qb(1804),
      Sb = Qb(10929),
      rb = Qb(10935);
    let fb = null;
    const mb = () => fb,
      Ab = bb => {
        (0, Sb.k)(fb, bb) || (fb = bb, Vb.i.YF(rb.g, fb))
      },
      Fb = () => {
        const [bb, Lb] = (0, Yb.useState)(mb);
        return (0, Hb.d)(rb.g, Lb), bb
      };
    let wb = !1;
    const Xb = bb => {
        bb !== wb && (wb = bb, Vb.i.YF(rb.j, bb))
      },
      Gb = () => {
        const [bb, Lb] = (0, Yb.useState)(wb);
        return (0, Hb.d)(rb.j, Lb), bb
      }
  },
  10941: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Sb,
      h: () => rb
    });
    var Yb = Qb(30),
      Vb = Qb(10935);
    let Hb = !1;
    const Sb = () => Hb,
      rb = bb => {
        bb !== Hb && (Hb = bb, Yb.i.YF(Vb.n, Hb))
      }
  },
  10938: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => rb,
      e: () => fb
    });
    var Yb = Qb(30),
      Vb = Qb(10935);
    let Hb = null,
      Sb = 0;
    const rb = () => Hb,
      fb = bb => {
        null === bb && null === Hb || (Hb = null === bb ? null : {
          id: ++Sb,
          holdMs: bb
        }, Yb.i.YF(Vb.r, Hb))
      }
  },
  10935: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Hb,
      g: () => Yb,
      j: () => Vb,
      n: () => rb,
      r: () => fb,
      s: () => mb,
      v: () => Sb
    });
    const Yb = "controllerActionHintChanged",
      Vb = "controllerActionWheelHintChanged",
      Hb = "controllerOpenChat",
      Sb = "controllerSneakToggledChanged",
      rb = "controllerAttackLatchedChanged",
      fb = "controllerDropStackHoldChanged",
      mb = "controllerPickBlockHintChanged"
  },
  10948: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Sb,
      i: () => rb
    });
    var Yb = Qb(30),
      Vb = Qb(10935);
    let Hb = !1;
    const Sb = () => Hb,
      rb = bb => {
        bb !== Hb && (Hb = bb, Yb.i.YF(Vb.s, Hb))
      }
  },
  11014: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Sb,
      i: () => rb
    });
    var Yb = Qb(30),
      Vb = Qb(10935);
    let Hb = !1;
    const Sb = () => Hb,
      rb = bb => {
        bb !== Hb && (Hb = bb, Yb.i.YF(Vb.v, Hb))
      }
  },
  10901: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Yb
    });
    class Yb {
      constructor() {
        this.downAtMs = null
      }
      update(bb, Lb, Qb, Yb) {
        if (bb) return this.downAtMs = Qb, null;
        if (null === this.downAtMs) return null;
        const Vb = Qb - this.downAtMs >= Yb;
        return Lb ? Vb ? (this.downAtMs = null, "hold") : null : (this.downAtMs = null, Vb ? "hold" : "tap")
      }
      release() {
        this.downAtMs = null
      }
    }
  },
  10440: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Fb,
      i: () => wb,
      m: () => rb,
      q: () => lb,
      t: () => ab
    });
    var Yb = Qb(40),
      Vb = Qb(10407),
      Hb = Qb(10385);
    const Sb = (() => {
        try {
          return Qb(10445)
        } catch {
          return null
        }
      })(),
      rb = [...Hb.S, "LeftStick", "RightStick"],
      fb = new Map,
      mb = {
        xbox: "xbox",
        playstation: "playstation",
        nintendo: "nintendo",
        steamdeck: "steamdeck",
        generic: "xbox"
      },
      Ab = (new Set(Object.values(mb)), {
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
      Fb = (bb, Lb) => {
        var Qb, Yb;
        return null !== (Qb = null === (Yb = Ab[mb[bb]]) || void 0 === Yb ? void 0 : Yb[Lb]) && void 0 !== Qb ? Qb : 1
      },
      wb = (bb, Lb) => {
        const Qb = `./${mb[bb]}/${Lb}.svg`;
        let Yb = fb.get(Qb);
        return void 0 === Yb && (Yb = Sb ? Sb(Qb) : "", fb.set(Qb, Yb)), Yb
      },
      Xb = new Set,
      Gb = [],
      Tb = bb => {
        if (!Xb.has(bb)) {
          Xb.add(bb);
          for (const Lb of rb) {
            const Qb = wb(bb, Lb);
            if (Qb) {
              const bb = new Image;
              bb.crossOrigin = "anonymous", bb.src = Qb, Gb.push(bb)
            }
          }
        }
      },
      kb = "controllerGlyphFamily";
    let ib = null;
    const ab = bb => {
        bb !== ib && (ib = bb, Yb.j.setItem(kb, bb), Tb(bb))
      },
      lb = () => {
        const bb = Yb.j.getItem(kb);
        (0, Vb.i)(bb) && bb !== ib && (ib = bb, Tb(bb))
      }
  },
  11034: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => hb,
      e: () => tb
    });
    var Yb = Qb(73),
      Vb = Qb(30),
      Hb = Qb(1804),
      Sb = Qb(10394),
      rb = Qb(10383),
      fb = Qb(10423),
      mb = Qb(10404);
    const Ab = {
        x: 0,
        y: 0,
        z: 0
      },
      Fb = Math.PI / 180,
      wb = bb => Math.hypot(bb.x, bb.y, bb.z),
      Xb = (bb, Lb) => ({
        x: bb.x * Lb,
        y: bb.y * Lb,
        z: bb.z * Lb
      }),
      Gb = (bb, Lb) => ({
        x: bb.x + Lb.x,
        y: bb.y + Lb.y,
        z: bb.z + Lb.z
      }),
      Tb = (bb, Lb) => ({
        x: bb.x - Lb.x,
        y: bb.y - Lb.y,
        z: bb.z - Lb.z
      }),
      kb = bb => {
        const Lb = wb(bb);
        return 0 === Lb ? Ab : Xb(bb, 1 / Lb)
      },
      ib = bb => ({
        min: {
          ...bb
        },
        max: {
          ...bb
        }
      }),
      ab = (bb, Lb) => ({
        min: {
          x: Math.min(bb.min.x, Lb.x),
          y: Math.min(bb.min.y, Lb.y),
          z: Math.min(bb.min.z, Lb.z)
        },
        max: {
          x: Math.max(bb.max.x, Lb.x),
          y: Math.max(bb.max.y, Lb.y),
          z: Math.max(bb.max.z, Lb.z)
        }
      }),
      lb = (bb, Lb) => bb.max.x - bb.min.x <= Lb && bb.max.y - bb.min.y <= Lb && bb.max.z - bb.min.z <= Lb;
    class Nb {
      constructor() {
        this.bias = Ab, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = Ab, this.windowSec = 0
      }
      update(bb) {
        const Lb = this.gyroRange ? ab(this.gyroRange, bb.gyro) : ib(bb.gyro),
          Qb = bb.accel ? this.accelRange ? ab(this.accelRange, bb.accel) : ib(bb.accel) : null;
        if (!lb(Lb, 1) || Qb && !lb(Qb, .01)) return void this.restartWindow(bb);
        if (this.gyroRange = Lb, this.accelRange = Qb, this.sum = Gb(this.sum, Xb(bb.gyro, bb.dtSec)), this.windowSec += bb.dtSec, this.windowSec < 1) return;
        const Yb = Xb(this.sum, 1 / this.windowSec);
        if (wb(Yb) > 5) return;
        const Vb = Tb(Yb, this.bias);
        let Hb = 0;
        !this.calibrated || this.windowSec >= 3 ? Hb = 1 : wb(Vb) <= 1 && (Hb = Math.min(1, bb.dtSec / 1)), this.bias = Gb(this.bias, Xb(Vb, Hb)), this.calibrated = this.calibrated || Hb > 0
      }
      correct(bb) {
        return Tb(bb, this.bias)
      }
      getBias() {
        return this.bias
      }
      isCalibrated() {
        return this.calibrated
      }
      reset() {
        this.bias = Ab, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = Ab, this.windowSec = 0
      }
      restartWindow(bb) {
        this.gyroRange = ib(bb.gyro), this.accelRange = bb.accel ? ib(bb.accel) : null, this.sum = Ab, this.windowSec = 0
      }
    }
    class sb {
      constructor() {
        this.down = null
      }
      update(bb, Lb, Qb) {
        const Yb = kb(Xb(Lb, -1));
        if (!this.down) return this.down = Yb, Yb;
        const Vb = Xb(bb, Fb * Qb),
          Hb = this.down,
          Sb = {
            x: Hb.x - (Vb.y * Hb.z - Vb.z * Hb.y),
            y: Hb.y - (Vb.z * Hb.x - Vb.x * Hb.z),
            z: Hb.z - (Vb.x * Hb.y - Vb.y * Hb.x)
          },
          rb = 0 === wb(Yb) ? 0 : Math.min(1, Qb / .25);
        var fb, mb;
        return this.down = kb((mb = rb, Gb(fb = Sb, Xb(Tb(Yb, fb), mb)))), this.down
      }
      reset() {
        this.down = null
      }
    }
    class xb {
      constructor() {
        this.entries = [], this.windowSec = 0
      }
      apply(bb, Lb, Qb) {
        const Yb = Math.hypot(bb, Lb),
          Vb = Math.max(0, Math.min(1, (Yb - 2) / 2)),
          Hb = {
            yaw: bb * (1 - Vb),
            pitch: Lb * (1 - Vb),
            dtSec: Qb
          };
        for (this.entries.push(Hb), this.windowSec += Qb; this.entries.length > 1 && this.windowSec - this.entries[0].dtSec >= .125;) this.windowSec -= this.entries[0].dtSec, this.entries.shift();
        let Sb = 0,
          rb = 0;
        for (const mb of this.entries) Sb += mb.yaw * mb.dtSec, rb += mb.pitch * mb.dtSec;
        const fb = this.windowSec > 0 ? {
          yaw: Sb / this.windowSec,
          pitch: rb / this.windowSec
        } : {
          yaw: Hb.yaw,
          pitch: Hb.pitch
        };
        return {
          yaw: bb * Vb + fb.yaw,
          pitch: Lb * Vb + fb.pitch
        }
      }
      reset() {
        this.entries = [], this.windowSec = 0
      }
    }
    class zb {
      constructor() {
        this.calibrator = new Nb, this.gravity = new sb, this.smoother = new xb
      }
      process(bb, Lb, Qb) {
        const Yb = Math.max(0, Math.min(.05, Lb));
        this.calibrator.update({
          ...bb,
          dtSec: Yb
        });
        const Vb = this.calibrator.correct(bb.gyro);
        let Hb = Vb.y;
        "player" === Qb && bb.accel && (Hb = ((bb, Lb) => {
          const Qb = bb.y * Lb.y + bb.z * Lb.z;
          return -Math.sign(Qb) * Math.min(1.41 * Math.abs(Qb), Math.hypot(bb.y, bb.z))
        })(Vb, this.gravity.update(Vb, bb.accel, Yb)));
        const Sb = this.smoother.apply(Hb, Vb.x, Yb),
          rb = ((bb, Lb) => {
            const Qb = Math.hypot(bb, Lb);
            if (Qb >= 1) return {
              yaw: bb,
              pitch: Lb
            };
            const Yb = Qb / 1;
            return {
              yaw: bb * Yb,
              pitch: Lb * Yb
            }
          })(Sb.yaw, Sb.pitch);
        return {
          yawDeg: rb.yaw * Yb,
          pitchDeg: rb.pitch * Yb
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
    const Pb = (bb, Lb) => {
      var Qb, Yb, Vb;
      const Hb = Lb * Fb,
        Sb = null !== (Qb = bb.beta) && void 0 !== Qb ? Qb : 0,
        rb = null !== (Yb = bb.gamma) && void 0 !== Yb ? Yb : 0;
      return {
        x: Sb * Math.cos(Hb) - rb * Math.sin(Hb),
        y: Sb * Math.sin(Hb) + rb * Math.cos(Hb),
        z: null !== (Vb = bb.alpha) && void 0 !== Vb ? Vb : 0
      }
    };
    var gb = Qb(11043);
    class Jb {
      constructor(bb, Lb, Qb) {
        this.hid = bb, this.sink = Lb, this.onControllersChanged = Qb, this.controllers = new Map, this.running = !1, this.openedCount = 0, this.opening = new Set, this.disconnectedWhileOpening = new Set, this.switchPacketCounter = 0, this.onConnect = bb => {
          this.openController(bb.device).catch((bb => {
            console.warn("Could not open motion controller", bb)
          }))
        }, this.onDisconnect = bb => {
          this.opening.has(bb.device) && this.disconnectedWhileOpening.add(bb.device);
          const Lb = this.controllers.get(bb.device);
          Lb && (this.forget(Lb), this.onControllersChanged())
        }
      }
      async start() {
        if (this.running) return;
        this.running = !0, this.hid.addEventListener("connect", this.onConnect), this.hid.addEventListener("disconnect", this.onDisconnect);
        const bb = await this.hid.getDevices();
        for (const Lb of bb) await this.openController(Lb).catch((bb => {
          console.warn("Could not open motion controller", bb)
        }))
      }
      stop() {
        this.running = !1, this.hid.removeEventListener("connect", this.onConnect), this.hid.removeEventListener("disconnect", this.onDisconnect);
        for (const bb of [...this.controllers.values()]) this.forget(bb);
        this.onControllersChanged()
      }
      async request() {
        const bb = await this.hid.requestDevice({
          filters: gb.m
        });
        let Lb = 0;
        for (const Qb of bb) await this.openController(Qb).catch((bb => {
          console.warn("Could not open motion controller", bb), Lb++
        }));
        return Lb
      }
      async hasGrantedController() {
        return (await this.hid.getDevices()).some((bb => null !== (0, gb.f)(bb.vendorId, bb.productId)))
      }
      getConnectedKinds() {
        return [...this.controllers.values()].map((bb => bb.kind))
      }
      forget(bb) {
        bb.device.removeEventListener("inputreport", bb.onReport), this.controllers.get(bb.device) === bb && this.controllers.delete(bb.device)
      }
      async openController(bb) {
        const Lb = (0, gb.f)(bb.vendorId, bb.productId);
        if (!Lb || !this.running || this.controllers.has(bb) || this.opening.has(bb)) return;
        this.opening.add(bb);
        let Qb = !1;
        try {
          bb.opened || await bb.open()
        } finally {
          this.opening.delete(bb), Qb = this.disconnectedWhileOpening.delete(bb)
        }
        if (Qb) return void bb.close().catch((bb => {
          console.debug("Could not close an unplugged motion controller", bb)
        }));
        if (!this.running) return;
        const Yb = {
          device: bb,
          kind: Lb,
          lastClock: null,
          lastEventMs: null,
          lastReadingMs: -1 / 0,
          openedOrder: this.openedCount++,
          onReport: bb => {
            this.onReport(Yb, bb)
          }
        };
        this.controllers.set(bb, Yb), bb.addEventListener("inputreport", Yb.onReport), this.onControllersChanged();
        try {
          await this.enableMotion(Yb)
        } catch (Vb) {
          console.warn(`Could not turn on motion for ${Lb}`, Vb), this.controllers.get(bb) === Yb && (this.forget(Yb), this.onControllersChanged())
        }
      }
      async enableMotion(bb) {
        let {
          device: Lb,
          kind: Qb
        } = bb;
        if ((0, gb.i)(Qb))
          for (const Yb of gb.D[Qb]) await Lb.receiveFeatureReport(Yb).catch((bb => {
            console.debug(`Motion controller feature report ${Yb} unavailable`, bb)
          }));
        else
          for (let Yb = 0; Yb < 2; Yb++)
            for (const {
                subcommand: bb,
                args: Qb
              }
              of gb.H) await Lb.sendReport(gb.K, (0, gb.e)(this.switchPacketCounter++, bb, Qb)), await new Promise((bb => {
              setTimeout(bb, 60)
            }))
      }
      onReport(bb, Lb) {
        const Qb = (0, gb.y)(bb.kind, Lb.reportId, Lb.data, bb.device.productId);
        if (!Qb) return;
        const Yb = null === bb.lastEventMs ? 0 : (Lb.timeStamp - bb.lastEventMs) / 1e3;
        bb.lastEventMs = Lb.timeStamp;
        let Vb = Qb.dtSec;
        if (null !== Vb && Yb > 0 && (Vb = Math.max(.001, Math.min(.017, Yb / Qb.readings.length))), null === Vb && null !== Qb.sensorClock && (0, gb.i)(bb.kind)) {
          const Lb = (0, gb.z)(bb.kind, bb.lastClock, Qb.sensorClock);
          bb.lastClock = Qb.sensorClock, Vb = 0 === Lb ? null : Lb
        }
        if (bb.lastReadingMs = Lb.timeStamp, this.isPreferred(bb, Lb.timeStamp))
          for (const Sb of Qb.readings) {
            var Hb;
            this.sink(Sb, null !== (Hb = Vb) && void 0 !== Hb ? Hb : Yb, `hid${bb.openedOrder}`)
          }
      }
      isPreferred(bb, Lb) {
        const Qb = bb => 1e6 * gb.u[bb.kind] + bb.openedOrder;
        for (const Yb of this.controllers.values())
          if (Yb !== bb && Lb - Yb.lastReadingMs < 500 && Qb(Yb) < Qb(bb)) return !1;
        return !0
      }
    }
    var eb = Qb(111);
    const Kb = () => DeviceMotionEvent,
      pb = () => "undefined" !== typeof window && "undefined" !== typeof DeviceMotionEvent && window.isSecureContext && (0, eb.isMobile)(),
      Mb = () => {
        var bb;
        const Lb = null === (bb = window.screen.orientation) || void 0 === bb ? void 0 : bb.angle;
        return "number" === typeof Lb ? Lb : "number" === typeof window.orientation ? window.orientation : 0
      };
    class ob {
      constructor(bb, Lb) {
        this.sink = bb, this.onStateChanged = Lb, this.state = "off", this.lastEventMs = null, this.noSensorTimer = null, this.wanted = !1, this.permissionRequest = null, this.granted = !1, this.onGesture = () => {
          this.requestPermission().catch((bb => {
            console.warn("Could not enable the motion sensor", bb)
          }))
        }, this.onMotion = bb => {
          const Lb = bb.rotationRate;
          if (!Lb || null === Lb.alpha && null === Lb.beta && null === Lb.gamma) return;
          const Qb = null === this.lastEventMs ? 0 : (bb.timeStamp - this.lastEventMs) / 1e3;
          this.lastEventMs = bb.timeStamp, this.clearNoSensorTimer(), this.setState("on"), this.sink({
            gyro: Pb(Lb, Mb()),
            accel: null
          }, Qb, "phone")
        }
      }
      getState() {
        return this.state
      }
      start() {
        if (this.wanted = !0, "off" === this.state) return "function" !== typeof Kb().requestPermission || this.granted ? void this.listen() : (this.setState("needsPermission"), void this.armGestureRequest())
      }
      requestPermission() {
        return this.permissionRequest || (this.permissionRequest = this.askPermission().finally((() => {
          this.permissionRequest = null
        }))), this.permissionRequest
      }
      async askPermission() {
        const bb = Kb().requestPermission;
        if (!this.wanted) return;
        if ("function" !== typeof bb) return void this.listen();
        let Lb;
        this.disarmGestureRequest();
        try {
          Lb = await bb.call(DeviceMotionEvent)
        } catch (Qb) {
          throw this.wanted && "needsPermission" === this.state && this.armGestureRequest(), Qb
        }
        this.wanted && ("granted" === Lb ? (this.granted = !0, this.listen()) : this.setState("denied"))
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
      setState(bb) {
        this.state !== bb && (this.state = bb, this.onStateChanged())
      }
    }
    const jb = "controllerGyroStatusChanged",
      Ib = {
        Qv: 0,
        bR: 0
      },
      Eb = bb => {
        var Lb, Qb;
        return "undefined" === typeof document || (null === (Lb = null === (Qb = document.featurePolicy) || void 0 === Qb ? void 0 : Qb.allowsFeature(bb)) || void 0 === Lb || Lb)
      };
    class Ob {
      constructor() {
        this.processor = new zb, this.hid = void 0, this.hidBlocked = void 0, this.phone = void 0, this.phoneBlocked = void 0, this.source = null, this.pendingYawDeg = 0, this.pendingPitchDeg = 0, this.lastDrainMs = -1 / 0, this.lastHidReadingMs = -1 / 0, this.running = !1, this.phoneRunning = !1, this.syncWithSettings = bb => {
          const Lb = bb.gyroAiming && rb.f.hasConnectedPad();
          var Qb, Yb;
          Lb !== this.phoneRunning && (this.phoneRunning = Lb, Lb ? null === (Qb = this.phone) || void 0 === Qb || Qb.start() : null === (Yb = this.phone) || void 0 === Yb || Yb.stop());
          if (bb.gyroAiming !== this.running) {
            var Vb, Hb;
            if (this.running = bb.gyroAiming, this.running) null === (Vb = this.hid) || void 0 === Vb || Vb.start().catch((bb => {
              console.warn("Could not open motion controllers", bb)
            }));
            else null === (Hb = this.hid) || void 0 === Hb || Hb.stop(), this.processor.reset(), this.source = null, this.discardPending();
            this.publishStatus()
          }
        }, this.publishStatus = () => {
          Vb.i.YF(jb, this.getStatus())
        };
        const bb = (() => {
            var bb;
            return "undefined" !== typeof navigator && window.isSecureContext && null !== (bb = navigator.hid) && void 0 !== bb ? bb : null
          })(),
          Lb = Eb("hid");
        this.hidBlocked = null !== bb && !Lb, this.hid = bb && Lb ? new Jb(bb, ((bb, Lb, Qb) => {
          this.lastHidReadingMs = performance.now(), this.feed(bb, Lb, "player", Qb)
        }), this.publishStatus) : null;
        const Qb = Eb("accelerometer") && Eb("gyroscope");
        this.phoneBlocked = pb() && !Qb, this.phone = pb() && Qb ? new ob(((bb, Lb, Qb) => {
          performance.now() - this.lastHidReadingMs >= 500 && this.feed(bb, Lb, "local", Qb)
        }), this.publishStatus) : null, Vb.i.subscribe(mb.d, this.syncWithSettings), rb.f.onConnectedPadsChanged((() => {
          this.syncWithSettings((0, mb.f)()), this.publishStatus()
        })), this.syncWithSettings((0, mb.f)())
      }
      isSupported() {
        return null !== this.hid || null !== this.phone
      }
      getStatus() {
        var bb, Lb, Qb, Yb;
        return {
          hidSupported: null !== this.hid,
          hidBlocked: this.hidBlocked,
          phoneSupported: null !== this.phone,
          phoneBlocked: this.phoneBlocked,
          controllers: null !== (bb = null === (Lb = this.hid) || void 0 === Lb ? void 0 : Lb.getConnectedKinds()) && void 0 !== bb ? bb : [],
          phoneMotion: null !== (Qb = null === (Yb = this.phone) || void 0 === Yb ? void 0 : Yb.getState()) && void 0 !== Qb ? Qb : "off",
          padConnected: rb.f.hasConnectedPad()
        }
      }
      async connectController() {
        return this.hid ? this.hid.request() : 0
      }
      async connectControllerIfNoneGranted() {
        this.hid && !await this.hid.hasGrantedController() && await this.hid.request()
      }
      async allowPhoneMotion() {
        var bb;
        await (null === (bb = this.phone) || void 0 === bb ? void 0 : bb.requestPermission())
      }
      drainLookDelta() {
        const bb = performance.now();
        bb - this.lastDrainMs > 500 && this.discardPending(), this.lastDrainMs = bb;
        const Lb = {
          yawDeg: this.pendingYawDeg,
          pitchDeg: this.pendingPitchDeg
        };
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0;
        const Qb = (0, mb.f)();
        return Qb.gyroAiming && (bb => {
          let {
            activation: Lb,
            isHeld: Qb,
            useButton: Yb,
            gyroButton: Vb
          } = bb;
          return "always" === Lb || Qb("aiming" === Lb ? Yb : Vb)
        })({
          activation: Qb.gyroActivation,
          isHeld: bb => fb.c.isButtonHeld(bb),
          useButton: (0, Sb.h)("use"),
          gyroButton: Qb.gyroButton
        }) ? ((bb, Lb) => ({
          Qv: -bb.yawDeg * Lb * Fb,
          bR: -bb.pitchDeg * Lb * Fb
        }))(Lb, Qb.gyroSensitivity) : Ib
      }
      discardPending() {
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0
      }
      injectMotion(bb, Lb) {
        this.feed(bb, Lb, "local", "injected")
      }
      getCalibration() {
        return this.processor.getCalibration()
      }
      feed(bb, Lb, Qb, Yb) {
        this.source !== Yb && (this.processor.reset(), this.source = Yb);
        const Vb = this.processor.process(bb, Lb, Qb);
        this.pendingYawDeg += Vb.yawDeg, this.pendingPitchDeg += Vb.pitchDeg
      }
    }
    let Bb = null;
    const hb = () => (Bb || (Bb = new Ob), Bb),
      tb = () => {
        const [bb, Lb] = (0, Yb.useState)((() => hb().getStatus()));
        return (0, Hb.d)(jb, Lb), (0, Yb.useEffect)((() => {
          Lb(hb().getStatus())
        }), []), bb
      }
  },
  11043: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      D: () => zb,
      H: () => xb,
      K: () => lb,
      e: () => sb,
      f: () => fb,
      i: () => Yb,
      m: () => rb,
      q: () => mb,
      u: () => Ab,
      y: () => ab,
      z: () => kb
    });
    const Yb = bb => "dualShock4" === bb || "dualSense" === bb,
      Vb = 1356,
      Hb = 1406,
      Sb = [{
        vendorId: Vb,
        productId: 1476,
        kind: "dualShock4"
      }, {
        vendorId: Vb,
        productId: 2508,
        kind: "dualShock4"
      }, {
        vendorId: Vb,
        productId: 2976,
        kind: "dualShock4"
      }, {
        vendorId: Vb,
        productId: 3302,
        kind: "dualSense"
      }, {
        vendorId: Vb,
        productId: 3570,
        kind: "dualSense"
      }, {
        vendorId: Hb,
        productId: 8201,
        kind: "switchPro"
      }, {
        vendorId: Hb,
        productId: 8198,
        kind: "joyConLeft"
      }, {
        vendorId: Hb,
        productId: 8199,
        kind: "joyConRight"
      }],
      rb = Sb.map((bb => {
        let {
          vendorId: Lb,
          productId: Qb
        } = bb;
        return {
          vendorId: Lb,
          productId: Qb
        }
      })),
      fb = (bb, Lb) => {
        var Qb, Yb;
        return null !== (Qb = null === (Yb = Sb.find((Qb => Qb.vendorId === bb && Qb.productId === Lb))) || void 0 === Yb ? void 0 : Yb.kind) && void 0 !== Qb ? Qb : null
      },
      mb = {
        dualShock4: "DualShock 4",
        dualSense: "DualSense",
        switchPro: "Switch Pro Controller",
        joyConLeft: "Joy-Con (L)",
        joyConRight: "Joy-Con (R)"
      },
      Ab = {
        dualSense: 0,
        dualShock4: 0,
        switchPro: 0,
        joyConRight: 1,
        joyConLeft: 2
      },
      Fb = 2e3 / 32767,
      wb = 1 / 8192,
      Xb = 936 / 13371,
      Gb = (bb, Lb, Qb) => ({
        x: bb.getInt16(Lb, !0) * Qb,
        y: bb.getInt16(Lb + 2, !0) * Qb,
        z: bb.getInt16(Lb + 4, !0) * Qb
      }),
      Tb = bb => 0 === bb.x && 0 === bb.y && 0 === bb.z,
      kb = (bb, Lb, Qb) => null === Lb ? null : "dualShock4" === bb ? 16 * (Qb - Lb & 65535) / 3 / 1e6 : (Qb - Lb >>> 0) / 3 / 1e6,
      ib = (bb, Lb) => "joyConRight" === Lb ? {
        x: bb.y,
        y: -bb.z,
        z: -bb.x
      } : {
        x: -bb.y,
        y: bb.z,
        z: -bb.x
      },
      ab = (bb, Lb, Qb, Vb) => Yb(bb) ? ((bb, Lb, Qb, Yb) => {
        const Vb = ((bb, Lb, Qb) => "dualShock4" === bb ? 1 === Lb && Qb >= 63 ? 0 : 17 === Lb && Qb >= 65 ? 2 : null : 1 === Lb && Qb >= 62 ? 0 : 49 === Lb && Qb >= 63 ? 1 : null)(bb, Lb, Qb.byteLength);
        if (null === Vb) return null;
        if (2976 === Yb && 1 === Lb && 0 !== (4 & Qb.getUint8(30))) return null;
        const Hb = Vb + ("dualShock4" === bb ? 12 : 15),
          Sb = Gb(Qb, Hb, Fb),
          rb = Gb(Qb, Hb + 6, wb);
        return Tb(Sb) && Tb(rb) ? null : {
          readings: [{
            gyro: Sb,
            accel: rb
          }],
          dtSec: null,
          sensorClock: "dualShock4" === bb ? Qb.getUint16(Vb + 9, !0) : Qb.getUint32(Vb + 27, !0)
        }
      })(bb, Lb, Qb, Vb) : ((bb, Lb, Qb) => {
        if (48 !== Lb && 49 !== Lb || Qb.byteLength < 48) return null;
        const Yb = [];
        for (let Vb = 0; Vb < 3; Vb++) {
          const Lb = Gb(Qb, 12 + 12 * Vb, 244e-6),
            Hb = Gb(Qb, 18 + 12 * Vb, Xb);
          if (Tb(Hb) && Tb(Lb)) return null;
          Yb.push({
            gyro: ib(Hb, bb),
            accel: ib(Lb, bb)
          })
        }
        return {
          readings: Yb,
          dtSec: .005,
          sensorClock: null
        }
      })(bb, Lb, Qb),
      lb = 1,
      Nb = [0, 1, 64, 64, 0, 1, 64, 64],
      sb = (bb, Lb, Qb) => new Uint8Array([15 & bb, ...Nb, Lb, ...Qb]),
      xb = [{
        subcommand: 64,
        args: [1]
      }, {
        subcommand: 3,
        args: [48]
      }],
      zb = {
        dualShock4: [2, 5],
        dualSense: [5]
      }
  },
  10427: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Ob,
      f: () => cb,
      g: () => xb,
      i: () => Xb.m,
      l: () => tb,
      p: () => hb,
      q: () => zb,
      s: () => Cb,
      w: () => Xb.s,
      y: () => Xb.v,
      A: () => yb,
      D: () => Xb.B,
      H: () => ob
    });
    var Yb = Qb(73),
      Vb = Qb(23),
      Hb = Qb(30),
      Sb = Qb(1804),
      rb = Qb(1577),
      fb = Qb(10404),
      mb = Qb(10431),
      Ab = Qb(10388),
      Fb = Qb(10383),
      wb = Qb(10440),
      Xb = Qb(1744),
      Gb = Qb(10385),
      Tb = Qb(10857),
      kb = Qb(5884),
      ib = Qb(787);
    class ab {
      constructor(bb) {
        this.deps = bb, this.pads = new Map
      }
      observe(bb, Lb, Qb) {
        if (!this.deps.touchOnly) return;
        const Yb = this.pads.get(Lb.id);
        "proven" !== Yb && Qb ? (this.pads.set(Lb.id, "proven"), void 0 !== Yb && this.deps.onReleased(Lb, bb, bb.timestampMs - Yb)) : void 0 === Yb && (this.pads.set(Lb.id, bb.timestampMs), this.deps.onHeld(Lb, bb)), this.deps.setMayHide("proven" === this.pads.get(Lb.id))
      }
    }
    const lb = bb => bb.values.flatMap(((bb, Lb) => bb >= Gb.N ? [String(Lb)] : [])).join(",") || "none",
      Nb = (bb, Lb, Yb, Vb, Hb) => {
        const Sb = (0, Xb.g)(),
          rb = document.visibilityState,
          fb = document.hasFocus(),
          mb = "zA" === bb ? "touch HUD pad held" : "touch HUD pad released";
        Promise.all([Promise.resolve().then((() => Qb(5003))), Promise.resolve().then((() => Qb(1594))), Promise.resolve().then((() => Qb(810)))]).then((Qb => {
          let [{
            logControllerHudHoldToGtag: Ab
          }, {
            logClientLineFromEveryPage: Fb
          }, {
            siteUsed: wb
          }] = Qb;
          Ab(bb, Lb.family, null === Hb ? void 0 : Math.round(Hb / 1e3)), Fb(mb, sb(Lb, Yb, Vb, Hb, Sb, rb, fb, wb))
        }), (() => {}))
      },
      sb = (bb, Lb, Qb, Yb, Vb, Hb, Sb, rb) => {
        var fb;
        const mb = {
          pad_id: bb.id.slice(0, 120),
          pad_family: bb.family,
          pad_mapping: null !== (fb = null === Qb || void 0 === Qb ? void 0 : Qb.mapping) && void 0 !== fb ? fb : "unread",
          pad_axes: Qb ? String(Qb.axes.length) : "unread",
          pad_buttons: Qb ? String(Qb.buttons.length) : "unread",
          pressed: lb(Lb),
          ms_since_touch: null === Vb ? "none" : String(Math.round(Lb.timestampMs - Vb)),
          visibility: Hb,
          focused: String(Sb),
          site: rb
        };
        return null !== Yb && (mb.held_ms = String(Math.round(Yb))), mb
      };
    const xb = bb => !bb.repeat && !(0, Tb.b)(bb.key),
      zb = "PadHidesCursor";
    let Pb = !1;
    const gb = bb => {
        bb !== Pb && (Pb = bb, document.documentElement.classList.toggle(zb, bb))
      },
      Jb = new class {
        constructor() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
        observe(bb) {
          let Lb = !1,
            Qb = !1;
          bb.values.forEach(((bb, Yb) => {
            const Vb = bb >= (this.buttonsDown[Yb] ? Gb.Q : Gb.N);
            Vb && !this.buttonsDown[Yb] && (Lb = !0, Qb = !0), this.buttonsDown[Yb] = Vb
          }));
          return [bb.leftStick, bb.rightStick].forEach(((bb, Yb) => {
            const Vb = this.stickAnchors[Yb];
            Math.hypot(bb.x, bb.y) < (Vb ? Gb.Q : .3) ? this.stickAnchors[Yb] = null : (!Vb || Math.hypot(bb.x - Vb.x, bb.y - Vb.y) >= .3) && (this.stickAnchors[Yb] = {
              x: bb.x,
              y: bb.y
            }, Lb = !0, Qb ||= !Vb)
          })), Lb && (this.lastActivityMs = bb.timestampMs), this.onlyMovedOn = Lb && !Qb, Lb
        }
        wasOnlyMoveOn() {
          return this.onlyMovedOn
        }
        isHolding(bb) {
          return !(bb - this.lastActivityMs >= 1e3) && (this.buttonsDown.some((bb => bb)) || this.stickAnchors.some((bb => null !== bb)))
        }
        isStickOffRest() {
          return this.stickAnchors.some((bb => null !== bb))
        }
        reset() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
      },
      eb = (Kb = () => Fb.f.getActiveGamepad(), new ab({
        touchOnly: "touchOnly" === (0, ib.b)(),
        setMayHide: Xb.t,
        onHeld: (bb, Lb) => {
          Nb("zA", bb, Lb, Kb(), null)
        },
        onReleased: (bb, Lb, Qb) => {
          Nb("released", bb, Lb, Kb(), Qb)
        }
      }));
    var Kb;
    let pb = null,
      Mb = !1;
    const ob = () => Mb;
    let jb = null,
      Ib = !1,
      Eb = null;
    const Ob = () => Eb;
    let Bb = !1;
    const hb = (bb, Lb) => {
        if (!Jb.observe(bb)) return !1;
        if (eb.observe(bb, Lb, Jb.isStickOffRest()), Bb && Jb.wasOnlyMoveOn() && !(0, Xb.m)()) return !1;
        Bb = !1, Mb = !1;
        const Qb = !(0, Xb.m)();
        return Qb && (pb = bb, Eb = !Pb && Ib && jb ? {
          ...jb
        } : null), Ib = !1, (0, Xb.s)("gamepad"), gb(!0), (0, wb.t)((0, fb.i)()), Qb
      },
      tb = bb => !(0, Xb.m)() || bb === pb,
      Cb = () => {
        Jb.reset()
      },
      qb = () => {
        const bb = Vb.c.get("activeInputDevice"),
          Lb = "gamepad" === bb ? Fb.f.getActivePad() : null;
        return {
          device: bb,
          inGame: (0, rb.D)(),
          padMovesMouse: null !== Lb && (0, Ab.h)(Lb.id)
        }
      },
      ub = bb => {
        document.pointerLockElement ? jb = null : (jb ??= {
          x: 0,
          y: 0
        }, jb.x = bb.clientX, jb.y = bb.clientY)
      },
      cb = () => {
        const bb = new kb.d,
          Lb = Lb => {
            bb.reset(), Bb = !1, (0, Xb.s)(Lb)
          },
          Qb = bb => {
            if (bb.isTrusted) {
              if (bb instanceof KeyboardEvent) {
                if ((0, Xb.q)(bb), !xb(bb)) return;
                Mb = !0
              }
              if (bb instanceof PointerEvent && "touch" === bb.pointerType) return jb = null, void Lb("touch");
              bb instanceof PointerEvent && (ub(bb), Ib = !0), ("pointerdown" !== bb.type || (bb => {
                let {
                  device: Lb,
                  inGame: Qb,
                  padMovesMouse: Yb
                } = bb;
                return !("gamepad" === Lb && Yb && Qb)
              })(qb())) && Lb("keyboardMouse")
            }
          },
          Yb = bb => {
            bb.isTrusted && (jb = null, Lb("touch"))
          },
          Sb = bb => {
            bb.isTrusted && "touch" !== bb.pointerType && !bb.relatedTarget && (jb = null)
          },
          rb = Qb => {
            if (!Qb.isTrusted || "touch" === Qb.pointerType) return;
            ub(Qb);
            const Yb = Qb.movementX || 0,
              Hb = Qb.movementY || 0;
            if (0 === Yb && 0 === Hb) return;
            if (Ib = !0, gb(!1), "keyboardMouse" === Vb.c.get("activeInputDevice")) return;
            const Sb = Jb.isHolding(Qb.timeStamp),
              rb = qb(),
              fb = (bb => {
                let {
                  device: Lb,
                  inGame: Qb,
                  padMovesMouse: Yb,
                  padHolding: Vb
                } = bb;
                return ("gamepad" !== Lb || !Yb) && "keyboardMouse" !== Lb && (Qb || !Vb)
              })({
                ...rb,
                inGame: rb.inGame && (0, mb.d)(),
                padHolding: Sb
              });
            fb && bb.add(Yb, Hb, Qb.timeStamp) && (Lb("keyboardMouse"), Bb = Jb.isStickOffRest())
          },
          fb = bb => {
            gb("gamepad" === bb)
          },
          Ab = {
            capture: !0,
            passive: !0
          };
        window.addEventListener("keydown", Qb, Ab), window.addEventListener("pointerdown", Qb, Ab), window.addEventListener("wheel", Qb, Ab), window.addEventListener("touchstart", Yb, Ab), window.addEventListener("pointermove", rb, Ab), window.addEventListener("pointerout", Sb, Ab);
        const Fb = Hb.i.subscribe("appManagerUpdated|activeInputDevice", fb);
        return fb(Vb.c.get("activeInputDevice")), () => {
          window.removeEventListener("keydown", Qb, Ab), window.removeEventListener("pointerdown", Qb, Ab), window.removeEventListener("wheel", Qb, Ab), window.removeEventListener("touchstart", Yb, Ab), window.removeEventListener("pointermove", rb, Ab), window.removeEventListener("pointerout", Sb, Ab), jb = null, Hb.i.unsubscribe(Fb), gb(!1)
        }
      },
      yb = () => {
        const [bb, Lb] = (0, Yb.useState)(fb.i);
        return (0, Sb.d)(fb.b, (() => {
          Lb((0, fb.i)())
        })), (0, Sb.d)(Fb.b, (() => {
          Lb((0, fb.i)())
        })), bb
      }
  },
  10407: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Yb,
      i: () => Vb
    });
    const Yb = ["xbox", "playstation", "nintendo", "steamdeck", "generic"],
      Vb = bb => Yb.includes(bb)
  },
  10888: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Sb,
      d: () => Hb,
      e: () => fb,
      f: () => rb
    });
    var Yb = Qb(1804),
      Vb = Qb(1763);
    const Hb = "controllerInventoryCursorChanged",
      Sb = {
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
      rb = () => {
        var bb, Lb;
        return (0, Yb.h)(Hb, null !== (bb = null === (Lb = (0, Vb.d)()) || void 0 === Lb ? void 0 : Lb.getInventoryCursorState()) && void 0 !== bb ? bb : Sb)
      },
      fb = () => {
        var bb, Lb;
        return null !== (bb = null === (Lb = (0, Vb.d)()) || void 0 === Lb ? void 0 : Lb.isPadSteppingSlots()) && void 0 !== bb && bb
      }
  },
  10881: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => wb,
      h: () => rb,
      i: () => fb,
      k: () => Sb,
      l: () => Hb,
      n: () => Ab,
      o: () => Fb
    });
    let Yb = null;
    const Vb = new Set,
      Hb = bb => (Yb = bb, () => {
        if (Yb === bb) {
          Yb = null;
          for (const bb of Vb) bb()
        }
      }),
      Sb = bb => (Vb.add(bb), () => {
        Vb.delete(bb)
      }),
      rb = () => Yb,
      fb = () => null !== Yb;
    let mb = null;
    const Ab = bb => {
        mb = bb
      },
      Fb = () => {
        const bb = mb;
        return mb = null, bb
      },
      wb = (bb, Lb) => {
        var Qb, Yb;
        return null !== (Qb = null !== (Yb = bb.find((bb => bb.element === Lb))) && void 0 !== Yb ? Yb : bb.find((bb => bb.element.contains(Lb)))) && void 0 !== Qb ? Qb : null
      }
  },
  10895: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Hb,
      h: () => Sb
    });
    var Yb = Qb(73);
    const Vb = new WeakMap,
      Hb = bb => {
        var Lb, Qb;
        return null !== (Lb = null === (Qb = Vb.get(bb)) || void 0 === Qb ? void 0 : Qb.current) && void 0 !== Lb ? Lb : null
      },
      Sb = (bb, Lb) => {
        const Qb = (0, Yb.useRef)(Lb);
        Qb.current = Lb;
        const Hb = (0, Yb.useRef)(null);
        (0, Yb.useEffect)((() => {
          const Lb = bb.current,
            Yb = Hb.current;
          Lb !== Yb && (Yb && Vb.get(Yb) === Qb && Vb.delete(Yb), Hb.current = Lb, Lb && Vb.set(Lb, Qb))
        })), (0, Yb.useEffect)((() => () => {
          const bb = Hb.current;
          bb && Vb.get(bb) === Qb && Vb.delete(bb), Hb.current = null
        }), [])
      }
  },
  11011: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => rb,
      f: () => mb,
      h: () => Fb,
      k: () => Ab,
      l: () => fb,
      n: () => Xb
    });
    var Yb = Qb(30),
      Vb = Qb(2412),
      Hb = Qb(1763),
      Sb = Qb(1744);
    const rb = bb => {
        var Lb, Qb;
        return (0, Sb.m)() && null !== (Lb = null === (Qb = (0, Hb.d)()) || void 0 === Qb ? void 0 : Qb.getGlyphForNoaAction(bb)) && void 0 !== Lb ? Lb : null
      },
      fb = "controllerGlyph:",
      mb = bb => {
        var Lb, Qb;
        return null !== (Lb = null === (Qb = (0, Hb.d)()) || void 0 === Qb ? void 0 : Qb.getPadGlyphIconName(bb)) && void 0 !== Lb ? Lb : `${fb}xbox/${bb}`
      },
      Ab = bb => bb.startsWith(fb),
      Fb = bb => {
        var Lb, Qb;
        return Ab(bb) && null !== (Lb = null === (Qb = (0, Hb.d)()) || void 0 === Qb ? void 0 : Qb.getPadGlyphIconUrl(bb)) && void 0 !== Lb ? Lb : null
      },
      wb = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", Sb.d, Vb.f, Vb.c],
      Xb = bb => {
        const Lb = wb.map((Lb => Yb.i.subscribe(Lb, bb)));
        return () => {
          for (const bb of Lb) Yb.i.unsubscribe(bb)
        }
      }
  },
  10431: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => mb,
      d: () => Ab,
      f: () => fb,
      i: () => rb
    });
    var Yb = Qb(23),
      Vb = Qb(2025),
      Hb = Qb(2173);
    const Sb = new Map,
      rb = (bb, Lb) => (Sb.has(bb) && console.warn(`Gameplay blocker "${bb}" registered twice; the newer one replaces it.`), Sb.set(bb, Lb), () => {
        Sb.get(bb) === Lb && Sb.delete(bb)
      }),
      fb = () => (0, Hb.b)(document.activeElement),
      mb = function() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const [Lb, Qb] of Sb)
          if (!bb.includes(Lb) && Qb()) return Lb;
        return null
      },
      Ab = function() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return "inGame" === Yb.c.get("gameState") && (!(0, Vb.o)() && (!fb() && null === mb(bb)))
      }
  },
  10385: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      D: () => Nb,
      F: () => ib,
      H: () => kb,
      J: () => mb,
      N: () => wb,
      Q: () => Xb,
      R: () => Vb,
      S: () => Yb,
      V: () => xb,
      W: () => eb,
      Z: () => Mb,
      _: () => sb,
      d: () => ob,
      f: () => Kb,
      h: () => Ab,
      i: () => fb,
      k: () => rb,
      n: () => Pb,
      o: () => ab,
      q: () => zb,
      u: () => Hb,
      x: () => Fb,
      y: () => lb,
      z: () => pb
    });
    const Yb = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "View", "Menu", "LS", "RS", "Up", "Down", "Left", "Right", "Home"],
      Vb = Yb.length,
      Hb = function() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return {
          values: new Array(Vb).fill(0),
          leftStick: {
            x: 0,
            y: 0
          },
          rightStick: {
            x: 0,
            y: 0
          },
          timestampMs: bb
        }
      },
      Sb = Object.fromEntries(Yb.map(((bb, Lb) => [bb, Lb]))),
      rb = bb => Sb[bb],
      fb = function(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .95;
        const Yb = Math.hypot(bb.x, bb.y);
        if (Yb <= Lb) return {
          x: 0,
          y: 0
        };
        const Vb = Math.min(1, (Yb - Lb) / Math.max(1e-4, Qb - Lb));
        return {
          x: bb.x / Yb * Vb,
          y: bb.y / Yb * Vb
        }
      },
      mb = ["exponential", "linear", "boost"],
      Ab = (bb, Lb) => {
        const Qb = Math.hypot(bb.x, bb.y);
        if (0 === Qb) return {
          x: 0,
          y: 0
        };
        const Yb = ((bb, Lb) => {
          const Qb = Math.max(0, Math.min(1, bb));
          return "linear" === Lb ? Qb : Qb * Qb
        })(Qb, Lb);
        return {
          x: bb.x / Qb * Yb,
          y: bb.y / Qb * Yb
        }
      },
      Fb = .5,
      wb = .3,
      Xb = .2,
      Gb = rb("LT"),
      Tb = rb("RT"),
      kb = bb => bb === Gb || bb === Tb,
      ib = (bb, Lb) => {
        const Qb = rb(Lb);
        return kb(Qb) ? bb[Qb] > .35 : bb[Qb] >= Fb
      },
      ab = (bb, Lb) => bb.map(((bb, Qb) => kb(Qb) ? Lb[Qb] ? bb > .35 : bb >= .55 : bb >= Fb)),
      lb = ["Up", "Down", "Left", "Right"],
      Nb = bb => lb.includes(bb),
      sb = function(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .5;
        return Math.hypot(bb.x, bb.y) < Lb ? null : Math.abs(bb.x) > Math.abs(bb.y) ? bb.x > 0 ? "Right" : "Left" : bb.y > 0 ? "Down" : "Up"
      },
      xb = {
        initialDelayMs: 350,
        intervalMs: 120
      },
      zb = {
        initialDelayMs: 350,
        intervalMs: 150
      },
      Pb = ["default", "slow", "off"],
      gb = 800,
      Jb = 250,
      eb = (bb, Lb) => "off" === Lb ? null : "slow" === Lb ? {
        initialDelayMs: Math.max(bb.initialDelayMs, gb),
        intervalMs: Math.max(bb.intervalMs, Jb)
      } : bb;
    class Kb {
      constructor(bb) {
        this.readTiming = bb, this.zA = !1, this.timing = null, this.nextFireMs = 0
      }
      update(bb, Lb) {
        return bb ? this.zA ? !!(this.timing && Lb >= this.nextFireMs) && (this.nextFireMs = Lb + this.timing.intervalMs, !0) : (this.zA = !0, this.timing = this.readTiming(), this.nextFireMs = Lb + (null !== (Qb = null === (Yb = this.timing) || void 0 === Yb ? void 0 : Yb.initialDelayMs) && void 0 !== Qb ? Qb : 0), !0) : (this.zA = !1, !1);
        var Qb, Yb
      }
      reset() {
        this.zA = !1
      }
    }
    const pb = {
        initialDelayMs: 350,
        intervalMs: 80
      },
      Mb = {
        initialDelayMs: 400,
        intervalMs: 90
      };
    class ob {
      constructor(bb) {
        this.timer = bb, this.direction = null
      }
      update(bb, Lb) {
        return bb !== this.direction && (this.timer.reset(), this.direction = bb), this.timer.update(null !== bb, Lb) ? bb : null
      }
      reset() {
        this.timer.reset(), this.direction = null
      }
    }
  },
  10899: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Vb,
      f: () => Hb
    });
    let Yb = -1 / 0;
    const Vb = () => {
        Yb = performance.now()
      },
      Hb = bb => performance.now() - Yb < bb
  },
  10859: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Sb,
      h: () => Hb
    });
    var Yb = Qb(10404),
      Vb = Qb(10385);
    const Hb = bb => (0, Vb.W)(bb, (0, Yb.f)().buttonRepeat),
      Sb = bb => new Vb.f((() => Hb(bb)))
  },
  10420: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => fb,
      c: () => Hb,
      f: () => rb
    });
    var Yb = Qb(30),
      Vb = Qb(10404);
    const Hb = (bb, Lb) => "OpenShop" === bb ? "shop" === Lb : "OpenLobbyLeaderboard" !== bb || "leaderboard" === Lb;
    let Sb = !1;
    const rb = bb => {
        bb !== Sb && (Sb = bb, Yb.i.YF(Vb.b, (0, Vb.f)()))
      },
      fb = () => ((bb, Lb) => "shop" === bb && Lb ? "shop" : "leaderboard")((0, Vb.f)().leaderboardButton, Sb)
  },
  10414: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      A: () => Ab,
      C: () => fb,
      F: () => rb,
      I: () => sb,
      M: () => wb,
      N: () => Xb,
      Q: () => Fb,
      S: () => Nb,
      T: () => mb,
      U: () => ib,
      X: () => Jb,
      Z: () => lb,
      bb: () => Tb,
      e: () => Ib,
      fb: () => kb,
      gb: () => Gb,
      i: () => Ob,
      jb: () => ab,
      k: () => eb,
      m: () => Sb,
      mb: () => Mb,
      pb: () => Hb,
      q: () => gb,
      r: () => zb,
      s: () => ob,
      tb: () => xb,
      ub: () => Eb,
      vb: () => Pb,
      w: () => jb
    });
    var Yb = Qb(10398),
      Vb = Qb(10385);
    const Hb = {
        min: 25,
        max: 500,
        step: 5
      },
      Sb = {
        min: 25,
        max: 100,
        step: 5
      },
      rb = {
        min: 0,
        max: .4,
        step: .01
      },
      fb = {
        min: 25,
        max: 300,
        step: 5
      },
      mb = {
        min: .5,
        max: 6,
        step: .1
      },
      Ab = (bb, Lb) => {
        if (!Number.isFinite(bb)) return Lb.min;
        const Qb = Lb.min + Math.round((bb - Lb.min) / Lb.step) * Lb.step,
          Yb = Math.min(Lb.max, Math.max(Lb.min, Qb));
        return Math.round(1e3 * Yb) / 1e3
      },
      Fb = bb => `${Math.round(bb)}%`,
      wb = bb => Fb(100 * bb),
      Xb = bb => `${bb.toFixed(1)}\xd7`,
      Gb = [{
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
      Tb = [{
        value: "exponential",
        labelKey: "controller:settingsCurveExponential"
      }, {
        value: "linear",
        labelKey: "controller:settingsCurveLinear"
      }, {
        value: "boost",
        labelKey: "controller:settingsCurveBoost"
      }],
      kb = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "focus",
        labelKey: "controller:settingsMenuNavFocus"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      ib = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "slot",
        labelKey: "controller:settingsInventoryNavSlot"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      ab = [{
        value: "wheel",
        labelKey: "controller:settingsQuickChatWheel"
      }, {
        value: "off",
        labelKey: "controller:settingsQuickChatOff"
      }],
      lb = [{
        value: "shop",
        labelKey: "controller:settingsLeaderboardButtonShop"
      }, {
        value: "leaderboard",
        labelKey: "controller:settingsLeaderboardButtonLeaderboard"
      }],
      Nb = [{
        value: "always",
        labelKey: "controller:settingsGyroAlways"
      }, {
        value: "aiming",
        labelKey: "controller:settingsGyroWhileAiming"
      }, {
        value: "button",
        labelKey: "controller:settingsGyroWhileButton"
      }],
      sb = [{
        value: "tapHold",
        labelKey: "controller:settingsEmoteButtonTapHold"
      }, {
        value: "wheel",
        labelKey: "controller:settingsEmoteButtonWheel"
      }],
      xb = [{
        value: "toggle",
        labelKey: "controller:settingsSneakToggle"
      }, {
        value: "hold",
        labelKey: "controller:settingsSneakHold"
      }],
      zb = [{
        value: "default",
        labelKey: "controller:settingsButtonRepeatDefault"
      }, {
        value: "slow",
        labelKey: "controller:settingsButtonRepeatSlow"
      }, {
        value: "off",
        labelKey: "controller:settingsButtonRepeatOff"
      }],
      Pb = [{
        value: "short",
        labelKey: "controller:settingsTapHoldShort"
      }, {
        value: "medium",
        labelKey: "controller:settingsTapHoldMedium"
      }, {
        value: "long",
        labelKey: "controller:settingsTapHoldLong"
      }],
      gb = [{
        value: "hold",
        labelKey: "controller:settingsAttackHold"
      }, {
        value: "toggle",
        labelKey: "controller:settingsAttackToggle"
      }],
      Jb = {
        southpaw: "controller:settingsLayoutSouthpaw",
        triggersSwapped: "controller:settingsLayoutTriggersSwapped"
      },
      eb = {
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
      Kb = {
        gameplay: "controller:settingsGroupGameplay",
        menu: "controller:settingsGroupMenus",
        inventory: "controller:settingsGroupInventory",
        keyboard: "controller:settingsGroupKeyboard"
      },
      pb = [{
        kind: "fixed",
        stick: "move",
        labelKey: "controller:settingsActionMove"
      }, {
        kind: "fixed",
        stick: "look",
        labelKey: "controller:settingsActionLook"
      }],
      Mb = Yb.f.map((bb => {
        let {
          group: Lb,
          actions: Qb
        } = bb;
        const Yb = Qb.map((bb => ({
          kind: "action",
          action: bb
        })));
        return {
          titleKey: Kb[Lb],
          rows: "gameplay" === Lb ? [...pb, ...Yb] : Yb
        }
      })),
      ob = Vb.S.filter((bb => "Home" !== bb)),
      jb = 1e4;
    class Ib {
      constructor(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
        this.cancelButton = bb, this.openButton = Lb, this.accepts = Qb, this.startMs = null, this.ignoredUntilMs = new Map, this.cancelDownAtMs = null
      }
      update(bb, Lb) {
        var Qb;
        this.updateIgnored(bb, Lb);
        const Yb = Lb - (null !== (Qb = this.startMs) && void 0 !== Qb ? Qb : Lb) >= 250;
        for (const Vb of ob)
          if (Vb !== this.cancelButton && Yb && !this.ignoredUntilMs.has(Vb) && bb.wasPressed(Vb) && this.accepts(Vb)) return {
            kind: "bind",
            button: Vb
          };
        if (this.ignoredUntilMs.has(this.cancelButton)) return null;
        if (bb.wasPressed(this.cancelButton)) {
          if (!this.accepts(this.cancelButton)) return {
            kind: "cancel"
          };
          this.cancelDownAtMs = Lb
        }
        return null === this.cancelDownAtMs ? null : bb.isHeld(this.cancelButton) && Lb - this.cancelDownAtMs >= 700 ? (this.cancelDownAtMs = null, {
          kind: "bind",
          button: this.cancelButton
        }) : bb.wasReleased(this.cancelButton) ? (this.cancelDownAtMs = null, {
          kind: "cancel"
        }) : null
      }
      getBindHoldProgress(bb) {
        return null === this.cancelDownAtMs ? 0 : Math.min(1, (bb - this.cancelDownAtMs) / 700)
      }
      updateIgnored(bb, Lb) {
        if (null === this.startMs) {
          this.startMs = Lb;
          for (const Lb of ob) bb.isDown(Lb) && this.ignoredUntilMs.set(Lb, 1 / 0);
          this.openButton && !this.ignoredUntilMs.has(this.openButton) && this.ignoredUntilMs.set(this.openButton, Lb + 250)
        }
        for (const [Qb, Yb] of this.ignoredUntilMs) {
          const Vb = bb.isDown(Qb);
          Yb === 1 / 0 ? Vb || Qb !== this.openButton ? Vb || this.ignoredUntilMs.delete(Qb) : this.ignoredUntilMs.set(Qb, Lb + 250) : Lb >= Yb ? this.ignoredUntilMs.delete(Qb) : Vb && this.ignoredUntilMs.set(Qb, 1 / 0)
        }
      }
    }
    const Eb = 6e3;
    class Ob {
      constructor() {
        this.downAtMs = null, this.pressesAtMs = []
      }
      update(bb, Lb) {
        let {
          pressed: Qb,
          zA: Yb
        } = bb;
        if (Qb) {
          const bb = this.pressesAtMs.at(-1);
          if (this.pressesAtMs = void 0 !== bb && Lb - bb < 1500 ? [...this.pressesAtMs, Lb] : [Lb], this.pressesAtMs.length >= 3) return 1
        }
        return Yb ? (this.downAtMs ??= Lb, Math.min(1, (Lb - this.downAtMs) / 1500)) : (this.downAtMs = null, 0)
      }
    }
  },
  10909: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Hb,
      g: () => Vb
    });
    let Yb = null;
    const Vb = function(bb) {
        const Lb = {
          cycle: bb,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Yb = Lb, () => {
          Yb === Lb && (Yb = null)
        }
      },
      Hb = () => {
        var bb;
        return null !== (bb = Yb) && void 0 !== bb && bb.canCycle() ? Yb.cycle : null
      }
  },
  7060: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Hb,
      g: () => Sb
    });
    var Yb = Qb(73);
    const Vb = new WeakMap,
      Hb = bb => {
        var Lb;
        const Qb = bb.closest("[data-pad-slider]");
        return Qb && null !== (Lb = Vb.get(Qb)) && void 0 !== Lb ? Lb : null
      },
      Sb = (bb, Lb) => {
        const Qb = (0, Yb.useRef)(Lb);
        Qb.current = Lb, (0, Yb.useEffect)((() => {
          if (bb.current) return ((bb, Lb) => (Vb.set(bb, Lb), () => {
            Vb.get(bb) === Lb && Vb.delete(bb)
          }))(bb.current, {
            adjust: bb => {
              Qb.current.adjust(bb)
            },
            setFraction: bb => {
              Qb.current.setFraction(bb)
            },
            endDrag: () => {
              Qb.current.endDrag()
            }
          })
        }), [bb])
      }
  },
  11005: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Vb,
      f: () => Sb,
      h: () => Hb,
      i: () => Yb,
      j: () => rb,
      k: () => mb,
      o: () => Ab
    });
    const Yb = "controllerActionWheelOpen",
      Vb = "controllerActionWheelAim",
      Hb = "controllerActionWheelCommit",
      Sb = "controllerActionWheelClose",
      rb = "controllerActionWheelPick";
    let fb = !1;
    const mb = () => fb,
      Ab = bb => {
        fb = bb
      }
  },
  10999: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Hb,
      h: () => Vb
    });
    let Yb = 0;
    const Vb = () => {
        Yb++
      },
      Hb = () => Yb
  },
  10907: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => fb,
      e: () => Vb,
      f: () => Sb,
      i: () => Hb,
      l: () => Yb,
      m: () => mb
    });
    const Yb = "controllerQuickChatWheelOpen",
      Vb = "controllerQuickChatWheelAim",
      Hb = "controllerQuickChatWheelCommit",
      Sb = "controllerQuickChatWheelClose";
    let rb = !1;
    const fb = () => rb,
      mb = bb => {
        rb = bb
      }
  },
  10924: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Hb,
      e: () => Vb
    });
    var Yb = Qb(30);
    const Vb = "localBlockBroken";

    function Hb() {
      return {
        onPlayerChangeBlock(bb, Lb, Qb, Hb, Sb, rb) {
          "Air" === rb && Yb.i.YF(Vb)
        }
      }
    }
  },
  10911: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Vb
    });
    var Yb = Qb(1527);

    function Vb(bb, Lb) {
      var Qb, Vb;
      try {
        const Qb = (0, Yb.c)();
        if ("function" === typeof Qb) {
          const Yb = new Qb(bb, Lb);
          if (Yb.type === bb) return Yb
        }
      } catch {}
      const Hb = document.createEvent("Event");
      return Hb.initEvent(bb, null !== (Qb = null === Lb || void 0 === Lb ? void 0 : Lb.bubbles) && void 0 !== Qb && Qb, null !== (Vb = null === Lb || void 0 === Lb ? void 0 : Lb.cancelable) && void 0 !== Vb && Vb), Hb
    }
  },
  10951: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Sb
    });
    var Yb = Qb(10957),
      Vb = Qb(745),
      Hb = Qb(810);

    function Sb(bb) {
      var Lb, Qb;
      if ((0, Vb.I)(bb)) return !0;
      const Sb = null !== (Lb = null === (Qb = Hb.siteUsedData[Hb.siteUsed]) || void 0 === Qb ? void 0 : Qb.adConfig.showRewardedAds) && void 0 !== Lb && Lb;
      for (const Vb in bb) {
        const Lb = bb[Vb];
        if (null !== Lb && void 0 !== Lb && Lb.items)
          for (const bb in Lb.items)
            if ((0, Yb.j)(Lb.items[bb], Sb)) return !1
      }
      return !0
    }
  },
  11007: () => {},
  10452: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/A.926fb88933484dfbde14.svg"
  },
  10455: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/B.9f5ec099f78f84e44427.svg"
  },
  10463: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  10467: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  10469: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/LB.3a20b15927b55d5d8b60.svg"
  },
  10478: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  10485: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/LT.9fdc5e69011b9d41f50a.svg"
  },
  10494: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  10498: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10501: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/Menu.c903a662eb685211e52e.svg"
  },
  10510: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/RB.bba470ddb76ceec5d168.svg"
  },
  10518: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  10522: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/RT.e5a9fbcc3c79550111ca.svg"
  },
  10524: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  10529: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10533: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  10536: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/View.0c9378b5d720a636d50d.svg"
  },
  10541: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/X.c9377519af94e6dce1d7.svg"
  },
  10544: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/Y.62d8c17731dd2e172426.svg"
  },
  10548: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/A.958a6de9474f8d0c9caf.svg"
  },
  10551: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/B.d05958bfa88a1162b47a.svg"
  },
  10556: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/Down.db68fb3980768eb54671.svg"
  },
  10561: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  10570: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/LB.37a3c5128c958ec2a0c2.svg"
  },
  10575: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/LS.15b0cc5bf3f2fe7bbd8b.svg"
  },
  10581: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/LT.5412ae5222c69f8c833f.svg"
  },
  10587: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/Left.4457b2895ce94a5df32e.svg"
  },
  10589: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10593: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/Menu.1e8427f8133c9d456c53.svg"
  },
  10598: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/RB.c96c4aa2590209e930c7.svg"
  },
  10604: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/RS.8d70d147cf1ab136e845.svg"
  },
  10612: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/RT.1e4691bb5a7c049693df.svg"
  },
  10616: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/Right.a1e101413040c540b879.svg"
  },
  10624: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10631: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/Up.7544a65ad4f611a55775.svg"
  },
  10639: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/View.003cae39de89cae0b9d8.svg"
  },
  10647: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/X.d88b6e62dd8fb4bda32a.svg"
  },
  10654: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/Y.428d3e70775877892f82.svg"
  },
  10663: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  10669: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  10675: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  10680: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/Home.ea8b009cfa9562aa644e.svg"
  },
  10686: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/LB.f283d355d22fc107d6d6.svg"
  },
  10692: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  10699: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/LT.13e66c122e7ee04bb876.svg"
  },
  10703: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  10706: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10710: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/Menu.90fc4e918900eb5062a0.svg"
  },
  10713: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/RB.918a7f16dc054d96b6f3.svg"
  },
  10716: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  10725: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/RT.a0523211130959598bed.svg"
  },
  10732: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  10738: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10743: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  10749: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/View.0bc952e292c28c3baac2.svg"
  },
  10751: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  10759: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  },
  10765: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  10774: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  10782: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  10785: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/Home.8898f76b20962fe52ab7.svg"
  },
  10787: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/LB.689ba3703ae248f2e4cc.svg"
  },
  10796: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  10799: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/LT.9c2d10d335ab5c590525.svg"
  },
  10803: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  10808: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10813: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/Menu.9e485791ea97009871ca.svg"
  },
  10816: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/RB.7ee5ce48dd551f993f80.svg"
  },
  10821: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  10826: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/RT.903ecadc55a9e9e00f07.svg"
  },
  10832: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  10835: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10837: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  10845: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/View.3c5eeb34f0413bde4a65.svg"
  },
  10850: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  10852: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);