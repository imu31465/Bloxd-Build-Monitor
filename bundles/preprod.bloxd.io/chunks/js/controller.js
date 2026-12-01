export const id = 36;
export const ids = [36];
export const modules = {
  9793: (FF, jF, pF) => {
    var HF = {
      "./nintendo/A.svg": 9795,
      "./nintendo/B.svg": 9798,
      "./nintendo/Down.svg": 9802,
      "./nintendo/Home.svg": 9804,
      "./nintendo/LB.svg": 9809,
      "./nintendo/LS.svg": 9818,
      "./nintendo/LT.svg": 9824,
      "./nintendo/Left.svg": 9829,
      "./nintendo/LeftStick.svg": 9833,
      "./nintendo/Menu.svg": 9837,
      "./nintendo/RB.svg": 9839,
      "./nintendo/RS.svg": 9842,
      "./nintendo/RT.svg": 9845,
      "./nintendo/Right.svg": 9848,
      "./nintendo/RightStick.svg": 9852,
      "./nintendo/Up.svg": 9856,
      "./nintendo/View.svg": 9861,
      "./nintendo/X.svg": 9867,
      "./nintendo/Y.svg": 9870,
      "./playstation/A.svg": 9876,
      "./playstation/B.svg": 9882,
      "./playstation/Down.svg": 9884,
      "./playstation/Home.svg": 9892,
      "./playstation/LB.svg": 9900,
      "./playstation/LS.svg": 9902,
      "./playstation/LT.svg": 9905,
      "./playstation/Left.svg": 9914,
      "./playstation/LeftStick.svg": 9919,
      "./playstation/Menu.svg": 9925,
      "./playstation/RB.svg": 9927,
      "./playstation/RS.svg": 9936,
      "./playstation/RT.svg": 9942,
      "./playstation/Right.svg": 9950,
      "./playstation/RightStick.svg": 9953,
      "./playstation/Up.svg": 9960,
      "./playstation/View.svg": 9968,
      "./playstation/X.svg": 9977,
      "./playstation/Y.svg": 9979,
      "./steamdeck/A.svg": 9984,
      "./steamdeck/B.svg": 9992,
      "./steamdeck/Down.svg": 9996,
      "./steamdeck/Home.svg": 10002,
      "./steamdeck/LB.svg": 10005,
      "./steamdeck/LS.svg": 10007,
      "./steamdeck/LT.svg": 10011,
      "./steamdeck/Left.svg": 10016,
      "./steamdeck/LeftStick.svg": 10023,
      "./steamdeck/Menu.svg": 10027,
      "./steamdeck/RB.svg": 10030,
      "./steamdeck/RS.svg": 10036,
      "./steamdeck/RT.svg": 10041,
      "./steamdeck/Right.svg": 10047,
      "./steamdeck/RightStick.svg": 10056,
      "./steamdeck/Up.svg": 10063,
      "./steamdeck/View.svg": 10065,
      "./steamdeck/X.svg": 10068,
      "./steamdeck/Y.svg": 10076,
      "./xbox/A.svg": 10084,
      "./xbox/B.svg": 10091,
      "./xbox/Down.svg": 10096,
      "./xbox/Home.svg": 10102,
      "./xbox/LB.svg": 10107,
      "./xbox/LS.svg": 10112,
      "./xbox/LT.svg": 10114,
      "./xbox/Left.svg": 10118,
      "./xbox/LeftStick.svg": 10122,
      "./xbox/Menu.svg": 10125,
      "./xbox/RB.svg": 10129,
      "./xbox/RS.svg": 10138,
      "./xbox/RT.svg": 10146,
      "./xbox/Right.svg": 10149,
      "./xbox/RightStick.svg": 10156,
      "./xbox/Up.svg": 10162,
      "./xbox/View.svg": 10166,
      "./xbox/X.svg": 10172,
      "./xbox/Y.svg": 10181
    };

    function oF(FF) {
      var jF = vF(FF);
      return pF(jF)
    }

    function vF(FF) {
      if (!pF.o(HF, FF)) {
        var jF = new Error("Cannot find module '" + FF + "'");
        throw jF.code = "MODULE_NOT_FOUND", jF
      }
      return HF[FF]
    }
    oF.keys = function() {
      return Object.keys(HF)
    }, oF.resolve = vF, FF.exports = oF, oF.id = 9793
  },
  10334: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => LF,
      g: () => mF,
      k: () => IF
    });
    var HF = pF(51),
      oF = pF(5701),
      vF = pF(1247),
      WF = pF(1659),
      tF = pF(23),
      KF = pF(5002),
      zF = pF(3235),
      CF = pF(1371),
      qF = pF(3761),
      gF = pF(2223),
      iF = pF(2259),
      lF = pF(1314),
      sF = pF(20),
      ZF = pF(1866),
      yF = pF(1233),
      JF = pF.n(yF),
      RF = pF(10338),
      DF = pF(10346),
      hF = pF(10349),
      bF = pF(10239),
      OF = pF(10354),
      YF = pF(4590),
      XF = (pF(10362), pF(1429));
    let QF = null;

    function mF() {
      return null !== QF
    }

    function IF() {
      return "pad" === QF
    }

    function MF() {
      return "inGame" === sF.e.get("gameState") && !(0, ZF.i)()
    }

    function TF(FF) {
      return (0, DF.v)(FF, CF.m, DF.g, DF.j, DF.l)
    }
    const LF = (0, HF.memo)((function() {
      const {
        t: FF
      } = (0, lF.C)(), {
        userContext: jF
      } = (0, vF.c)(), [pF, sF] = (0, HF.useState)(null), [yF, mF] = (0, HF.useState)(null), IF = (0, HF.useRef)(null), LF = (0, HF.useCallback)((FF => {
        IF.current = FF, mF(FF)
      }), []), xF = (0, HF.useRef)(0), fF = (0, HF.useRef)(null), aF = (0, HF.useRef)({
        x: 0,
        y: 0
      }), [VF, EF] = (0, HF.useState)(0), dF = (0, HF.useMemo)((() => function(FF) {
        const jF = [];
        for (let HF = 0; HF < CF.m; HF++) {
          var pF;
          jF.push(null !== (pF = FF[HF]) && void 0 !== pF ? pF : null)
        }
        return jF
      }((0, qF.g)(jF.getPlayerCosmetics().emote))), [jF, VF]);
      (0, iF.c)("cosmeticsUpdated", (FF => {
        FF.some((FF => FF.local && "emote" === FF.Vv)) && EF((FF => FF + 1))
      }));
      const nF = (0, HF.useRef)(!1),
        BF = (0, HF.useCallback)((function(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          "pad" === FF && (0, hF.c)(), nF.current = jF, aF.current = {
            x: 0,
            y: 0
          }, LF(null), sF(FF)
        }), [LF]),
        AF = (0, HF.useCallback)((() => {
          sF(null), LF(null), aF.current = {
            x: 0,
            y: 0
          }
        }), [LF]),
        UF = (0, HF.useCallback)((FF => {
          if (Date.now() < xF.current) return;
          const jF = (0, zF.h)(FF),
            pF = !!jF.holdUntilMove,
            HF = pF ? 600 : Math.ceil(1e3 * jF.animation.animation_length / zF.d) + 200;
          xF.current = Date.now() + HF, fF.current = FF, gF.gameBridge.send("playEmote", FF), gF.gameBridge.send("applyTemporaryThirdPerson", pF ? {} : {
            durationMs: HF
          })
        }), []);
      (0, WF.h)("requestToggleEmoteWheel", (() => {
        null === pF ? MF() && BF("click") : AF()
      })), (0, WF.h)("requestEmoteWheelHoldOpen", (() => {
        null === pF && MF() && BF((0, RF.d)() ? "hold" : "click")
      })), (0, WF.h)("requestEmoteWheelPadOpen", (FF => {
        null !== pF || !MF() || (0, bF.c)() || (0, OF.r)() || BF("pad", FF)
      })), (0, WF.h)("requestEmoteRepeatLast", (() => {
        if (null !== pF || !MF() || (0, bF.c)() || (0, OF.r)()) return;
        const FF = fF.current;
        null !== FF && dF.includes(FF) ? UF(FF) : BF("pad", !0)
      }));
      const eF = () => {
        const FF = IF.current,
          jF = null !== FF ? dF[FF] : null;
        null !== jF && "pad" === pF && Date.now() < xF.current || (AF(), null !== jF && UF(jF))
      };
      (0, WF.h)("emoteWheelPadAim", (FF => {
        if ("pad" !== pF) return;
        const jF = (0, DF.H)(FF, CF.m, IF.current);
        LF(null !== jF && null !== dF[jF] ? jF : null)
      })), (0, WF.h)("requestEmoteWheelPadCommit", (FF => {
        "pad" !== pF || FF && nF.current || eF()
      })), (0, WF.h)("appManagerUpdated|activeInputDevice", (FF => {
        null !== pF && "pad" === pF !== ("gamepad" === FF) && AF()
      })), (0, HF.useLayoutEffect)((() => (QF = pF, (0, KF.x)("emoteWheel", "pad" === pF), tF.l.Hq(KF.q), () => {
        QF = null, (0, KF.x)("emoteWheel", !1), tF.l.Hq(KF.q)
      })), [pF]), (0, WF.h)("requestEmoteWheelHoldRelease", (() => {
        "hold" === pF && eF()
      })), (0, WF.h)("requestEmoteWheelClose", (() => {
        null !== pF && AF()
      })), (0, WF.h)("appManagerUpdated|gameState", (FF => {
        "inGame" !== FF && AF()
      }));
      const GF = () => {
        (0, ZF.i)() && AF()
      };
      if ((0, WF.h)("appManagerUpdated|openEverythingMenuName", GF), (0, WF.h)("appManagerUpdated|openInGameMenuName", GF), (0, WF.h)("pointerLockUpdate", (FF => {
          FF || "hold" !== pF || AF()
        })), (0, HF.useEffect)((() => {
          if (null === pF) return;
          const FF = FF => {
            "Escape" === FF.key && (FF.stopImmediatePropagation(), FF.preventDefault(), AF())
          };
          return document.addEventListener("keydown", FF, !0), () => {
            document.removeEventListener("keydown", FF, !0)
          }
        }), [pF, AF]), (0, oF.b)(!0, "click" === pF, "EmoteWheelOverlay"), (0, HF.useEffect)((() => {
          if ("hold" === pF) return gF.gameBridge.send("holdEmoteWheel", !0), () => {
            gF.gameBridge.send("holdEmoteWheel", !1)
          }
        }), [pF]), (0, HF.useEffect)((() => {
          if ("hold" !== pF) return;
          const FF = parseFloat(window.getComputedStyle(document.documentElement).fontSize),
            jF = DF.u * FF,
            HF = DF.q * FF,
            oF = FF => {
              let pF = aF.current.x + FF.movementX,
                oF = aF.current.y + FF.movementY;
              const vF = Math.hypot(pF, oF);
              if (vF > jF) {
                const FF = jF / vF;
                pF *= FF, oF *= FF
              }
              aF.current = {
                x: pF,
                y: oF
              }, LF(function(FF, jF, pF, HF) {
                if (Math.hypot(FF, jF) < pF) return null;
                const oF = (0, DF.y)(FF, jF, CF.m);
                return null === HF[oF] ? null : oF
              }(pF, oF, HF, dF))
            };
          return document.addEventListener("mousemove", oF), () => {
            document.removeEventListener("mousemove", oF)
          }
        }), [pF, dF, LF]), null === pF) return null;
      const SF = "hold" === pF || "pad" === pF,
        wF = null !== yF ? dF[yF] : null,
        cF = null !== wF ? (0, zF.h)(wF).displayName : FF("emotes:pickEmote");
      return (0, XF.jsx)("div", {
        className: JF()("EmoteWheelOverlay", {
          EmoteWheelOverlayPad: "pad" === pF
        }),
        onMouseDown: FF => {
          FF.target === FF.currentTarget && AF()
        },
        children: (0, XF.jsxs)("div", {
          className: "EmoteWheel",
          style: {
            width: 2 * DF.u + "rem",
            height: 2 * DF.u + "rem"
          },
          children: [(0, XF.jsxs)("svg", {
            className: "EmoteWheelSvg",
            viewBox: `0 0 ${DF.n} ${DF.n}`,
            children: [dF.map(((jF, pF) => {
              const HF = null !== jF,
                oF = SF && pF === yF;
              return (0, XF.jsx)("path", {
                d: TF(pF),
                className: JF()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: oF,
                  EmoteWheelWedgeDisabled: !HF
                }),
                onClick: FF => {
                  FF.stopPropagation(), null !== jF && (FF => {
                    AF(), UF(FF)
                  })(jF)
                },
                "aria-label": null !== jF ? (0, zF.h)(jF).displayName : FF("emotes:emptySlot")
              }, pF)
            })), (0, XF.jsx)("circle", {
              className: "EmoteWheelOuterRing",
              cx: DF.g,
              cy: DF.g,
              r: DF.l
            }), (0, XF.jsx)("circle", {
              className: "EmoteWheelInnerRing",
              cx: DF.g,
              cy: DF.g,
              r: DF.j
            }), SF && null !== yF && (0, XF.jsx)("path", {
              className: "EmoteWheelWedgeOutline",
              d: TF(yF)
            })]
          }), dF.map(((FF, jF) => {
            const pF = null !== FF,
              HF = SF && jF === yF,
              oF = (0, DF.A)(jF, CF.m),
              vF = DF.c * Math.cos(oF),
              WF = DF.c * Math.sin(oF);
            return (0, XF.jsx)("div", {
              className: JF()("EmoteWheelSlotIcon", {
                EmoteWheelSlotIconHighlighted: HF,
                EmoteWheelSlotIconDisabled: !pF
              }),
              style: {
                left: `calc(50% + ${vF}rem)`,
                top: `calc(50% + ${WF}rem)`,
                backgroundImage: pF ? `url(${(0,YF.g)("emote",FF)})` : void 0
              },
              "aria-hidden": !0
            }, jF)
          })), (0, XF.jsx)("div", {
            className: "EmoteWheelHint SmallTextBold",
            children: cF
          })]
        })
      })
    }))
  },
  6274: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => lF,
      f: () => DF,
      g: () => sF,
      j: () => RF
    });
    var HF = pF(51),
      oF = pF(6277),
      vF = pF(5463),
      WF = pF(1587),
      tF = pF(4474),
      KF = pF(1233),
      zF = pF.n(KF),
      CF = pF(1571),
      qF = pF(2007),
      gF = pF(6299),
      iF = pF(1429);

    function lF(FF) {
      let {
        label: jF,
        onClick: pF,
        checked: HF,
        circleInfoText: oF,
        className: tF,
        disabled: KF,
        note: CF
      } = FF;
      return (0, iF.jsxs)("div", {
        "aria-disabled": KF || void 0,
        "data-pad-focusable": !0,
        className: zF()("SettingBox CheckboxContainer", {
          [tF]: tF,
          SettingBoxDisabled: KF
        }),
        onClick: () => {
          KF || pF(!HF)
        },
        children: [(0, iF.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, iF.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, iF.jsx)(vF.e, {
              className: "SettingsCheckbox",
              checked: HF,
              disabled: KF,
              onChange: () => {}
            })
          }), (0, iF.jsxs)("div", {
            className: "CheckboxText",
            children: [jF, oF && (0, iF.jsx)("span", {
              onClick: FF => FF.stopPropagation(),
              children: (0, iF.jsx)(WF.b, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: oF
              })
            })]
          })]
        }), CF && (0, iF.jsx)("div", {
          className: "SettingNote",
          children: CF
        })]
      })
    }

    function sF(FF) {
      let {
        name: jF,
        onChange: pF,
        min: oF,
        max: vF,
        step: tF,
        initValue: KF,
        circleInfoText: CF,
        format: qF,
        className: gF,
        padStep: lF,
        disabled: sF = !1,
        selectableMax: ZF,
        cappedNote: yF,
        note: RF,
        onChangeComplete: DF,
        labelAction: hF
      } = FF;
      const [bF, OF] = (0, HF.useState)(KF), YF = (0, HF.useRef)(KF);
      (0, HF.useEffect)((() => {
        YF.current = KF, OF(KF)
      }), [KF]);
      const XF = void 0 !== ZF && ZF < vF,
        QF = XF ? {
          "--slider-selectable": (ZF - oF) / (vF - oF)
        } : void 0,
        mF = XF && yF ? yF : RF,
        IF = (0, iF.jsxs)("div", {
          className: "SliderText",
          children: [`${jF}: ${qF?qF(bF):bF}`, CF && (0, iF.jsx)(WF.b, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: CF
          })]
        });
      return (0, iF.jsxs)("div", {
        className: zF()("SettingBox SettingsSliderDiv", {
          [gF]: gF,
          SettingBoxDisabled: sF,
          SliderCapped: XF
        }),
        style: QF,
        children: [void 0 === hF && IF, void 0 !== hF && (0, iF.jsxs)("div", {
          className: "SliderHeader",
          children: [IF, hF]
        }), (0, iF.jsx)("div", {
          className: "SliderDiv",
          children: (0, iF.jsx)(JF, {
            value: bF,
            min: oF,
            max: vF,
            step: tF,
            onChange: FF => {
              if (XF && FF >= ZF && bF === ZF) return;
              const jF = XF ? Math.min(FF, ZF) : FF;
              YF.current = jF, OF(jF), pF(jF)
            },
            onChangeComplete: DF && (() => {
              DF(YF.current)
            }),
            format: qF,
            padStep: lF,
            disabled: sF
          })
        }), mF && (0, iF.jsx)("div", {
          className: "SettingNote",
          children: mF
        })]
      })
    }
    const ZF = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function yF(FF) {
      var jF;
      return (null !== (jF = String(FF).split(".")[1]) && void 0 !== jF ? jF : "").length
    }

    function JF(FF) {
      let {
        value: jF,
        min: pF,
        max: vF,
        step: WF,
        onChange: tF,
        orientation: KF,
        reverse: zF,
        setIsChanging: CF,
        tooltip: qF,
        labels: lF,
        handleLabel: sF,
        format: JF,
        onChangeStart: RF,
        onChangeComplete: DF,
        padStep: hF,
        disabled: bF = !1
      } = FF;
      const OF = (0, HF.useRef)(null),
        YF = (0, HF.useRef)(null);
      (0, HF.useLayoutEffect)((() => {
        var FF, jF, pF;
        const HF = null !== (FF = null === (jF = OF.current) || void 0 === jF ? void 0 : jF.querySelector(".rangeslider")) && void 0 !== FF ? FF : null;
        null === HF || void 0 === HF || HF.setAttribute("data-pad-slider", ""), null === HF || void 0 === HF || HF.setAttribute("data-pad-focusable", ""), null === HF || void 0 === HF || null === (pF = HF.querySelector(".rangeslider__handle")) || void 0 === pF || pF.setAttribute("data-pad-slider-handle", ""), YF.current = HF
      }), []), (0, HF.useLayoutEffect)((() => {
        var FF, jF;
        bF ? null === (FF = YF.current) || void 0 === FF || FF.setAttribute("aria-disabled", "true") : null === (jF = YF.current) || void 0 === jF || jF.removeAttribute("aria-disabled")
      }), [bF]);
      const XF = Math.max(yF(WF), yF(pF)),
        QF = FF => {
          if (FF >= vF) return vF;
          if (FF <= pF) return pF;
          const jF = Number((Math.round((FF - pF) / WF) * WF + pF).toFixed(XF));
          return Math.min(vF, Math.max(pF, jF))
        },
        mF = (0, HF.useRef)(DF);
      mF.current = DF, (0, HF.useEffect)((() => {
        const FF = OF.current;
        if (!FF) return;
        const jF = FF => {
          var jF;
          ZF.has(FF.key) && (null === (jF = mF.current) || void 0 === jF || jF.call(mF))
        };
        return FF.addEventListener("keyup", jF), () => {
          FF.removeEventListener("keyup", jF)
        }
      }), []);
      const IF = (0, HF.useRef)(null),
        MF = (0, HF.useRef)((() => {}));
      MF.current = () => {
        null === CF || void 0 === CF || CF(!1), null === DF || void 0 === DF || DF()
      }, (0, HF.useLayoutEffect)((() => {
        const FF = IF.current,
          jF = OF.current;
        let pF = !1;
        const HF = () => {
            FF.state.active && FF.handleEnd()
          },
          oF = FF => {
            pF = Array.from(FF.touches).some((FF => FF.target instanceof Node && jF.contains(FF.target))), "touchcancel" !== FF.type || pF || HF()
          },
          vF = () => {
            pF || document.hasFocus() || HF()
          },
          WF = FF => {
            pF || FF.buttons !== 1 << [0, 2, 1][FF.button] || HF()
          };
        return jF.addEventListener("touchstart", oF, !0), jF.addEventListener("touchend", oF, !0), jF.addEventListener("touchcancel", oF, !0), window.addEventListener("blur", vF), document.addEventListener("mousedown", WF, !0), () => {
          jF.removeEventListener("touchstart", oF, !0), jF.removeEventListener("touchend", oF, !0), jF.removeEventListener("touchcancel", oF, !0), window.removeEventListener("blur", vF), document.removeEventListener("mousedown", WF, !0), document.removeEventListener("mousemove", FF.handleDrag), document.removeEventListener("mouseup", FF.handleEnd), FF.state.active && MF.current()
        }
      }), []);
      const TF = (0, HF.useRef)(!1);
      return (0, gF.i)(YF, {
        adjust: FF => {
          if (bF) return;
          const HF = null !== hF && void 0 !== hF ? hF : Math.max(WF, Math.round((vF - pF) / 20 / WF) * WF),
            oF = QF(jF + FF * HF * (zF ? -1 : 1));
          oF !== jF && (null === RF || void 0 === RF || RF(), tF(oF), null === DF || void 0 === DF || DF())
        },
        setFraction: FF => {
          if (bF) return;
          const HF = QF(pF + (zF ? 1 - FF : FF) * (vF - pF));
          HF !== jF && (TF.current || (TF.current = !0, null === RF || void 0 === RF || RF()), tF(HF))
        },
        endDrag: () => {
          TF.current && (TF.current = !1, null === DF || void 0 === DF || DF())
        }
      }), (0, iF.jsx)("div", {
        ref: OF,
        style: {
          display: "contents"
        },
        children: (0, iF.jsx)(oF.b, {
          ref: IF,
          value: jF,
          min: pF,
          max: vF,
          step: WF,
          onChange: (FF, jF) => {
            if ("keydown" !== jF.type) {
              if ("mousemove" === jF.type && 0 === jF.buttons) return void IF.current.handleEnd();
              if (IF.current.state.limit <= 0) return
            }
            tF(QF(FF))
          },
          orientation: KF,
          reverse: zF,
          tooltip: qF,
          labels: lF,
          handleLabel: sF,
          format: JF,
          onChangeStart: () => {
            null === RF || void 0 === RF || RF(), null === CF || void 0 === CF || CF(!0)
          },
          onChangeComplete: () => {
            MF.current()
          }
        })
      })
    }
    async function RF() {
      const FF = CF.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await FF.getResult() && (0, qF.reloadBloxd)()
    }

    function DF(FF) {
      let {
        label: jF,
        options: pF,
        value: HF,
        onChange: oF,
        circleInfoText: vF
      } = FF;
      return (0, iF.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, iF.jsxs)("div", {
          className: "SliderText",
          children: [jF, vF && (0, iF.jsx)(WF.b, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: vF
          })]
        }), (0, iF.jsx)(tF.c, {
          ariaLabel: jF,
          options: pF,
          value: HF,
          onChange: oF
        })]
      })
    }
  },
  10285: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => WF,
      e: () => vF
    });
    var HF = pF(2281);
    const oF = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      vF = FF => "string" === typeof FF.icon && "" !== FF.icon && "string" === typeof FF.keycode && oF.test(FF.keycode),
      WF = FF => "Space" === FF ? "_" : HF.l[FF]
  },
  10338: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => oF
    });
    var HF = pF(20);

    function oF() {
      return !HF.e.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  10346: (FF, jF, pF) => {
    pF.d(jF, {
      A: () => CF,
      D: () => gF,
      H: () => iF,
      c: () => vF,
      g: () => tF,
      j: () => zF,
      l: () => KF,
      n: () => WF,
      q: () => oF,
      u: () => HF,
      v: () => lF,
      y: () => qF
    });
    const HF = 14,
      oF = 6,
      vF = (HF + oF) / 2,
      WF = 200,
      tF = WF / 2,
      KF = WF / 2 - 1,
      zF = oF / HF * (WF / 2),
      CF = (FF, jF) => -Math.PI / 2 + 2 * FF * Math.PI / jF,
      qF = (FF, jF, pF) => {
        const HF = 2 * Math.PI / pF;
        return (Math.round((Math.atan2(jF, FF) + Math.PI / 2) / HF) % pF + pF) % pF
      },
      gF = .5,
      iF = (FF, jF, pF) => Math.hypot(FF.x, FF.y) < gF ? pF : qF(FF.x, FF.y, jF),
      lF = (FF, jF, pF, HF, oF) => {
        const vF = Math.PI / jF,
          WF = CF(FF, jF),
          tF = WF - vF,
          KF = WF + vF,
          zF = (FF, jF) => `${pF+FF*Math.cos(jF)} ${pF+FF*Math.sin(jF)}`;
        return [`M ${zF(HF,tF)}`, `L ${zF(oF,tF)}`, `A ${oF} ${oF} 0 0 1 ${zF(oF,KF)}`, `L ${zF(HF,KF)}`, `A ${HF} ${HF} 0 0 0 ${zF(HF,tF)}`, "Z"].join(" ")
      }
  },
  10372: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => WF
    });
    var HF = pF(51),
      oF = pF(10307),
      vF = pF(3549);

    function WF() {
      const FF = (0, vF.h)("shopInfo"),
        [, jF] = (0, HF.useState)((() => (0, oF.c)(FF)));
      return (0, vF.e)("shopInfo", (FF => {
        jF((0, oF.c)(FF))
      })), !(0, oF.c)(FF)
    }
  },
  9745: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => WF,
      g: () => oF,
      j: () => vF,
      l: () => gF,
      m: () => qF,
      o: () => zF,
      p: () => tF,
      q: () => HF,
      r: () => iF,
      v: () => lF
    });
    const HF = ["menuConfirm", "menuBack", "menuTabPrevious", "menuTabNext", "menuPageUp", "menuPageDown", "menuSecondary", "menuToggleCursor"],
      oF = [{
        group: "gameplay",
        actions: ["jump", "sneak", "sneakToggle", "zoom", "sprint", "attack", "use", "hotbarPrevious", "hotbarNext", "inventory", "actionButton", "perspective", "pickBlock", "drop", "emoteWheel", "chat", "pause", "leaderboard"]
      }, {
        group: "menu",
        actions: HF
      }, {
        group: "inventory",
        actions: ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryClose", "inventoryPanelPrevious", "inventoryPanelNext", "inventoryDrop", "inventoryHotbarSwap"]
      }, {
        group: "keyboard",
        actions: ["keyboardType", "keyboardBackspace", "keyboardSpace", "keyboardCaretLeft", "keyboardCaretRight", "keyboardShift", "keyboardSymbols", "keyboardSubmit", "keyboardClose", "keyboardChannel"]
      }],
      vF = {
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
      WF = [
        ["pickBlock", "perspective"],
        ["zoom", "sneakToggle"]
      ],
      tF = FF => {
        var jF;
        return null !== (jF = WF.find((jF => jF.includes(FF)))) && void 0 !== jF ? jF : [FF]
      },
      KF = Object.fromEntries(oF.flatMap((FF => {
        let {
          group: jF,
          actions: pF
        } = FF;
        return pF.map((FF => [FF, jF]))
      }))),
      zF = FF => KF[FF],
      CF = {
        pause: ["menu"],
        leaderboard: ["menu"],
        inventory: ["menu"],
        menuPageUp: ["inventory"],
        menuPageDown: ["inventory"]
      },
      qF = FF => {
        var jF;
        return [zF(FF), ...null !== (jF = CF[FF]) && void 0 !== jF ? jF : []]
      },
      gF = new Set(["menu", "inventory", "keyboard"]),
      iF = {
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
      lF = new Set(["forward", "backward", "left", "right"])
  },
  9737: (FF, jF, pF) => {
    pF.d(jF, {
      D: () => RF,
      G: () => QF,
      H: () => CF,
      J: () => XF,
      N: () => MF,
      d: () => JF,
      f: () => hF,
      j: () => gF,
      l: () => iF,
      m: () => LF,
      q: () => IF,
      t: () => mF,
      w: () => DF,
      y: () => TF,
      z: () => YF
    });
    var HF = pF(9745),
      oF = pF(9748),
      vF = pF(9725),
      WF = pF(9759);
    const tF = FF => {
        var jF, pF;
        return null !== (jF = null === (pF = HF.e.find((jF => {
          let [pF] = jF;
          return pF === FF
        }))) || void 0 === pF ? void 0 : pF[1]) && void 0 !== jF ? jF : FF
      },
      KF = (FF, jF) => {
        var pF;
        const oF = tF(jF);
        return null !== (pF = FF[oF]) && void 0 !== pF ? pF : HF.j[oF]
      },
      zF = new Map([
        ["menuConfirm", "menuBack"],
        ["inventoryPrimary", "inventoryClose"],
        ["keyboardType", "keyboardClose"]
      ].flatMap((FF => {
        let [jF, pF] = FF;
        return [
          [jF, pF],
          [pF, jF]
        ]
      }))),
      CF = (FF, jF) => null !== FF && void 0 !== FF ? FF : "nintendo" === jF,
      qF = FF => CF((0, oF.h)().swapConfirmBack, (0, oF.j)()) && zF.get(FF) || FF,
      gF = FF => KF((0, oF.h)().bindings, qF(FF)),
      iF = FF => HF.j[tF(qF(FF))],
      lF = Object.keys(HF.j),
      sF = FF => "gameplay" === (0, HF.o)(FF) ? ["gameplay"] : (0, HF.m)(FF),
      ZF = (FF, jF) => {
        const pF = sF(jF);
        return sF(FF).some((FF => pF.includes(FF)))
      },
      yF = (FF, jF, pF) => {
        const oF = KF(FF, jF),
          WF = new Set((0, HF.p)(jF)),
          zF = [...WF];
        for (let HF = zF.pop(); HF; HF = zF.pop())
          for (const jF of lF) {
            const vF = KF(FF, jF);
            WF.has(jF) || vF !== pF && vF !== oF || !ZF(HF, jF) || (WF.add(jF), zF.push(jF))
          }
        const CF = {
          ...FF
        };
        for (const qF of WF) {
          const jF = KF(FF, qF) === oF ? pF : oF,
            WF = (0, HF.m)(qF).some((FF => HF.l.has(FF)));
          if ((0, vF.H)(jF) && WF) return null;
          CF[tF(qF)] = jF
        }
        for (const vF of Object.keys(CF)) CF[vF] === HF.j[vF] && delete CF[vF];
        return CF
      },
      JF = (FF, jF) => null !== yF((0, oF.h)().bindings, qF(FF), jF),
      RF = (FF, jF) => {
        if (gF(FF) === jF) return !0;
        const pF = yF((0, oF.h)().bindings, qF(FF), jF);
        return !!pF && ((0, oF.n)({
          bindings: pF
        }), !0)
      },
      DF = (FF, jF) => {
        const pF = (0, HF.p)(jF);
        return lF.filter((jF => tF(jF) === jF && !pF.includes(jF) && KF(FF, qF(jF)) !== gF(jF)))
      },
      hF = ["southpaw", "triggersSwapped"],
      bF = {
        southpaw: {
          sprint: "RS",
          sneakToggle: "LS"
        },
        triggersSwapped: {
          attack: "LT",
          use: "RT"
        }
      },
      OF = FF => Object.keys(bF[FF]),
      YF = (FF, jF) => "southpaw" === FF ? jF.swapSticks : OF(FF).every((pF => KF(jF.bindings, pF) === bF[FF][pF])),
      XF = (FF, jF) => {
        const pF = (0, oF.h)();
        let vF = pF.bindings;
        for (const oF of OF(FF)) {
          const pF = jF ? bF[FF][oF] : HF.j[oF];
          if (vF = yF(vF, oF, pF), !vF) return !1
        }
        return (0, oF.n)({
          swapSticks: "southpaw" === FF ? jF : pF.swapSticks,
          bindings: vF
        }), !0
      },
      QF = () => {
        (0, oF.n)({
          swapSticks: !1,
          bindings: {}
        })
      },
      mF = () => (0, oF.h)().swapSticks ? "RightStick" : "LeftStick",
      IF = () => (0, oF.h)().swapSticks ? "LeftStick" : "RightStick",
      MF = FF => (0, oF.h)().swapSticks && (0, vF.H)(FF),
      TF = FF => MF(FF) ? mF() : IF(),
      LF = FF => {
        if (HF.v.has(FF)) return mF();
        const jF = HF.r[FF];
        return jF && ("leaderboard" !== jF || (0, WF.f)(FF, (0, WF.d)())) ? gF(jF) : null
      }
  },
  9713: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      ControllerCategory: () => ht,
      ControllerGlyph: () => Yo,
      ControllerRoot: () => hW,
      PadLobbyShortcuts: () => dW,
      PadSneakChip: () => IW,
      PadTooltip: () => TW,
      attachPressToContinue: () => wW,
      getBoundButton: () => CF.j,
      getControllerSettings: () => gF.h,
      getGlyphForNoaAction: () => CF.m,
      getInventoryCursorState: () => Ot,
      getMenuShortcutButton: () => Gp,
      getPadGlyphIconName: () => XW,
      getPadGlyphIconUrl: () => QW,
      getPadRepeatTiming: () => sF.f,
      handOverPadFocus: () => Xt,
      hasActivePad: () => bt,
      isPadSteppingSlots: () => Yt
    });
    const HF = JSON.parse('{"controller":{"inventoryTake":"Take","inventoryTakeHalf":"Take half","inventoryPlace":"Place","inventoryPlaceOne":"Place one","inventoryQuickMove":"Quick move","inventoryToHotbar":"To hotbar","inventoryPutBack":"Put back","inventoryHotbarSwap":"Swap with hotbar","inventorySwapHere":"Swap here","inventoryCancel":"Cancel","inventoryClose":"Close","inventoryDrop":"Drop (hold: stack)","inventorySelect":"Select","inventoryCraft":"Craft (hold to repeat)","inventoryCraftAll":"Craft all","inventoryChooseRecipe":"Choose","inventoryBackToRecipes":"Back to recipes","inventoryType":"Type","inventoryPanels":"Switch panel","inventoryCategory":"Category","inventoryPage":"Page","disconnected":"Controller disconnected","gameplayReload":"Reload","gameplayActionWheelHint":"(hold for more)","gameplaySneaking":"Sneaking","gameplayLoadFailedTitle":"Controller unavailable","gameplayLoadFailedSubtitle":"Reload the page to play with your controller.","gameplayDropStack":"Keep holding to drop the stack","gameplayAttackLatched":"Attacking","gameplayPickBlock":"Pick block","padButtonView":"View","padButtonMenu":"Menu","padButtonHome":"Home","padButtonCreate":"Create","padButtonOptions":"Options","padButtonDpadUp":"D-pad \u2191","padButtonDpadDown":"D-pad \u2193","padButtonDpadLeft":"D-pad \u2190","padButtonDpadRight":"D-pad \u2192","padButtonLeftStick":"L Stick","padButtonRightStick":"R Stick","settingsLook":"Look","settingsLookSensitivityX":"Look sensitivity (horizontal)","settingsLookSensitivityY":"Look sensitivity (vertical)","settingsAimLookSensitivity":"Look sensitivity while aiming (use held)","settingsInvertLookX":"Invert horizontal look","settingsInvertLookY":"Invert vertical look","settingsLookCurve":"Look curve","settingsLookCurveHint":"Steep gives finer aim near the centre, Linear turns at an even rate, and Boost turns faster when you hold the stick all the way.","settingsCurveExponential":"Steep","settingsCurveLinear":"Linear","settingsCurveBoost":"Boost","settingsLookDeadzone":"Look deadzone","settingsGyro":"Gyro aiming","settingsGyroToggle":"Aim by moving the controller","settingsGyroToggleInfo":"Turn and tilt the controller to aim, on top of the right stick.","settingsGyroTogglePhone":"Aim by moving your phone or tablet","settingsGyroToggleInfoPhone":"Turn and tilt your phone or tablet to aim, on top of the right stick.","settingsGyroUnsupported":"Gyro aiming needs Chrome or Edge.","settingsGyroBlocked":"Gyro aiming isn\'t available on this site.","settingsGyroPhoneNeedsController":"Connect a controller to aim by moving your phone or tablet.","settingsGyroSteamHint":"If Steam already turns your gyro into mouse movement, leave this off.","settingsGyroConnect":"Connect motion controller","settingsGyroConnectHint":"Works with DualSense, DualShock 4 and Switch controllers.","settingsGyroConnectNeedsClick":"Click Connect with your mouse: the browser asks before sharing a controller.","settingsGyroOpenFailed":"Another app is using the controller. Close apps such as Steam or DS4Windows, then try again.","settingsGyroConnected":"Aiming with {{name}}.","settingsGyroAllowMotion":"Allow motion sensor","settingsGyroAllowNeedsTap":"Tap Allow motion sensor on your screen to turn it on.","settingsGyroPhoneOn":"Aiming with this device\'s motion sensor.","settingsGyroPhoneWaiting":"Waiting for this device\'s motion sensor\u2026","settingsGyroPhoneNoSensor":"No motion sensor found on this device.","settingsGyroPhoneDenied":"Motion access is blocked. Allow it in your browser settings.","settingsGyroSensitivity":"Gyro sensitivity","settingsGyroActivation":"Gyro turns on","settingsGyroAlways":"Always","settingsGyroWhileAiming":"While aiming","settingsGyroWhileButton":"While holding a button","settingsGyroAimingHint":"Hold {{button}} to aim with motion.","settingsGyroButton":"Gyro button","settingsGyroButtonHint":"While gyro aiming is on, this button only turns the gyro on in game, so pick one you rarely use.","settingsMovement":"Movement","settingsMoveDeadzone":"Move deadzone","settingsAutoSprint":"Sprint at full tilt","settingsAutoSprintInfo":"Push the movement stick all the way to sprint.","settingsSneak":"Sneak","settingsSneakHold":"Hold","settingsSneakToggle":"Toggle","settingsButtons":"Buttons","settingsPromptFamily":"Button prompts","settingsPromptAuto":"Match my controller","settingsPromptXbox":"Xbox","settingsPromptPlayStation":"PlayStation","settingsPromptNintendo":"Nintendo","settingsPromptSteamDeck":"Steam Deck","settingsPromptGeneric":"Generic","settingsHideButtonHints":"Hide button hints","settingsVibration":"Vibration","settingsCursorSpeed":"Virtual cursor speed","settingsCursorMagnetism":"Cursor snaps onto buttons","settingsMenuBackToCategories":"Back returns to the category list first","settingsAccessibility":"Accessibility","settingsSwapConfirmBack":"Swap confirm and back","settingsSwapToast":"Select and Back have swapped buttons.","settingsLayoutRefusedToast":"This layout doesn\'t fit your current buttons. Reset them to use it.","settingsSwapConfirmBackInfo":"Select with the right face button and go back with the bottom one, in menus, the inventory and the on-screen keyboard. On by default for Nintendo controllers.","settingsButtonRepeat":"Button repeat","settingsButtonRepeatHint":"How a held button repeats in menus, sliders, the on-screen keyboard and crafting. Off acts once per press, and holding drop in game drops just one item.","settingsButtonRepeatDefault":"Default","settingsButtonRepeatSlow":"Slow (0.8 s, then 4 a second)","settingsButtonRepeatOff":"Off (once per press)","settingsTapHoldTime":"Tap/hold time","settingsTapHoldTimeHint":"How long to hold the chat, emote or action button to open its wheel, or the view button to change view where a tap picks a block. Dropping a whole stack takes 0.8, 1 or 1.3 s.","settingsTapHoldShort":"Short (0.25 s)","settingsTapHoldMedium":"Medium (0.5 s)","settingsTapHoldLong":"Long (0.8 s)","settingsEmoteButton":"Emote button","settingsEmoteButtonTapHoldHint":"Tap to repeat your last emote, or hold to open the emote wheel.","settingsEmoteButtonWheelHint":"Any press opens the emote wheel, with no hold to time. Pick with the stick, then select.","settingsEmoteButtonTapHold":"Tap repeats, hold opens wheel","settingsEmoteButtonWheel":"Opens the wheel","settingsAttackMode":"Attack / mine","settingsAttackHoldHint":"Hold attack to keep attacking or mining.","settingsAttackToggleHint":"Press attack once to keep attacking or mining, and again to stop.","settingsAttackHold":"Hold","settingsAttackToggle":"Toggle","settingsLargePointer":"Large pointer and focus","settingsLargePointerInfo":"A bigger menu cursor, thicker selection brackets and bigger button hints.","settingsRemap":"Remap buttons","settingsRemapHint":"Select an action, then press a button. If that button is taken, the two swap.","settingsLayoutSouthpaw":"Southpaw (move with the right stick)","settingsLayoutTriggersSwapped":"Triggers swapped (attack with the left trigger)","settingsCapturePrompt":"Press a button","settingsCaptureCancelHint":"Press {{button}} to cancel","settingsCaptureCancelOrBindHint":"Tap {{button}} to cancel, or hold it to choose it","settingsReset":"Reset","settingsSwapNotice":"{{action}} moved to {{button}}","settingsResetAll":"Reset all buttons and sticks","settingsGroupGameplay":"Movement & gameplay","settingsGroupMenus":"Menus","settingsGroupInventory":"Inventory","settingsGroupKeyboard":"On-screen keyboard","settingsActionMove":"Move","settingsActionLook":"Look around","settingsActionJump":"Jump","settingsActionSneak":"Sneak","settingsActionSneakToggle":"Toggle sneak","settingsActionZoom":"Zoom (hold)","settingsActionSprint":"Sprint","settingsActionAttack":"Attack / mine","settingsActionUse":"Use / place","settingsActionHotbarPrevious":"Previous hotbar slot","settingsActionHotbarNext":"Next hotbar slot","settingsActionInventory":"Inventory","settingsActionActionButton":"Game action","settingsActionPerspective":"Change view","settingsActionPickBlock":"Pick block (creative)","settingsActionDrop":"Drop item","settingsActionEmoteWheel":"Emotes","settingsActionChat":"Chat","settingsActionPause":"Pause menu","settingsActionLeaderboard":"Shop / leaderboard","settingsActionMenuConfirm":"Select","settingsActionMenuBack":"Back","settingsActionMenuTabPrevious":"Previous tab","settingsActionMenuTabNext":"Next tab","settingsActionMenuPageUp":"Page up","settingsActionMenuPageDown":"Page down","settingsActionMenuSecondary":"Secondary action","settingsActionMenuToggleCursor":"Switch to virtual cursor","settingsActionInventoryPrimary":"Pick up / place","settingsActionInventorySecondary":"Pick up half / place one","settingsActionInventoryQuickMove":"Quick move","settingsActionInventoryHotbarSwap":"Swap with hotbar slot","settingsActionInventoryClose":"Close","settingsActionInventoryPanelPrevious":"Previous panel","settingsActionInventoryPanelNext":"Next panel","settingsActionInventoryDrop":"Drop item","settingsActionKeyboardType":"Type key","settingsActionKeyboardBackspace":"Backspace","settingsActionKeyboardSpace":"Space","settingsActionKeyboardCaretLeft":"Move cursor left","settingsActionKeyboardCaretRight":"Move cursor right","settingsActionKeyboardShift":"Shift","settingsActionKeyboardSymbols":"Accents and symbols","settingsActionKeyboardSubmit":"Send","settingsActionKeyboardClose":"Close keyboard","settingsActionKeyboardChannel":"Chat channel","settingsAlternatives":"Try alternatives","settingsAlternativesHint":"Try each way of playing and keep the one that feels best.","settingsMenuNavigation":"Menu navigation","settingsMenuNavigationHint":"Steer a cursor with the stick and jump between buttons with the D-pad, or use just one.","settingsNavHybrid":"Cursor and D-pad","settingsMenuNavFocus":"Jump between buttons","settingsVirtualCursor":"Virtual cursor","settingsInventoryNavigation":"Inventory","settingsInventoryNavigationHint":"Steer a cursor with the stick and step slot by slot with the D-pad, or use just one.","settingsInventoryNavSlot":"Slot by slot","settingsQuickChat":"Hold chat button","settingsQuickChatHint":"Hold the chat button to pick a quick phrase. Tapping it still opens chat.","settingsQuickChatWheel":"Quick chat wheel","settingsQuickChatOff":"Off","settingsLeaderboardButton":"Shop / leaderboard button","settingsLeaderboardButtonHint":"Open the shop in one press in games that have one. The lobby leaderboard is still in the pause menu.","settingsLeaderboardButtonShop":"Shop, in games with one","settingsLeaderboardButtonLeaderboard":"Always the leaderboard","settingsTester":"Gamepad tester","settingsTesterNoPad":"Connect a gamepad and press any button to test it.","settingsTesterFamily":"Detected: {{family}}","settingsTesterHint":"Start a test to try every button and stick without moving through the menu.","settingsTesterStart":"Start test","settingsTesterStop":"Stop test","settingsTesterTesting":"Press anything to see it light up. To stop, hold {{button}} or press it three times.","settingsControlsNote":"Playing with a gamepad? Change its buttons and feel in Gamepad settings.","settingsOpenController":"Gamepad settings","keyboardSpace":"Space","keyboardSend":"Send","keyboardDone":"Done","keyboardTargetChat":"Chat","keyboardTargetSign":"Sign","keyboardTargetNameTag":"Name tag","keyboardTargetBook":"Book page","keyboardTargetBookTitle":"Book title","keyboardTargetText":"Text","quickChatPick":"Pick a phrase","actionWheelPick":"Pick an action","wheelReleaseToPick":"Release to pick","wheelClose":"Close","wheelChoose":"Choose","menusSelect":"Select","menusBack":"Back","menusClose":"Close","menusQuickChat":"Quick chat (hold)","menusSkipTutorial":"Skip tutorial","menusTabs":"Tabs","menusRows":"Rows","menusCursorMode":"Cursor","menusFocusMode":"Focus","menusClick":"Click","menusRightClick":"Right-click","menusScroll":"Scroll","menusFriends":"Friends","menusSearch":"Search","menusSettings":"Settings","menusLeaveGameTitle":"Leave the game?","menusLeaveGameLeave":"Leave","menusLeaveGameStay":"Stay","menusNotifications":"Notifications","menusLobby":"Lobby","menusShop":"Shop","menusTasks":"Tasks & leaderboards","menusInvite":"Invite friends","menusAdjust":"Adjust","menusFavourite":"Favourite","screensPressToContinue":"Press {{button}} to continue","screensPressToEnterGame":"Press {{button}} to enter game","screensEnterGame":"Enter game","screensBackToGames":"Back to games","tutorialMine":"Mine","tutorialPlace":"Place / Use","tutorialInventory":"Inventory","tutorialPause":"Pause","menusUseMouse":"Use a mouse or touch here"}}');
    var oF = pF(1314),
      vF = pF(1625),
      WF = pF(9722),
      tF = pF(68),
      KF = pF(20),
      zF = pF(23),
      CF = pF(9737),
      qF = pF(9767),
      gF = pF(9748),
      iF = pF(9773),
      lF = pF(9725),
      sF = pF(10194),
      ZF = pF(10197),
      yF = pF(1912);
    const JF = (FF, jF, pF) => Math.max(jF, Math.min(pF, FF)),
      RF = FF => Math.min(FF.width, FF.height) / 720,
      DF = FF => Math.max(.15, FF);
    class hF {
      constructor() {
        this.locked = !1
      }
      lock() {
        this.locked = !0
      }
      update(FF, jF) {
        const pF = Math.hypot(FF.x, FF.y) >= (FF => Math.max(.3, FF))(jF);
        return this.locked ? (this.locked = pF, !1) : pF
      }
    }
    const bF = (FF, jF) => {
        const pF = JF(jF.dtMs, 0, 100),
          HF = pF / 1e3,
          oF = RF(jF.viewport) * (jF.cursorSpeedPercent / 100),
          vF = (0, lF.i)(jF.stick, DF(jF.moveDeadzone)),
          WF = Math.hypot(vF.x, vF.y),
          tF = ((FF, jF, pF) => {
            if (jF < .3) return 0;
            const HF = pF / 350;
            return jF >= .85 ? Math.min(1, FF + HF) : Math.max(0, FF - HF)
          })(FF.speedRamp, WF, pF);
        let KF = FF.x,
          zF = FF.y;
        if (WF > 0) {
          const FF = .45 + .55 * tF,
            pF = jF.context.overInteractive ? .45 : 1,
            CF = 1400 * (FF => {
              const jF = JF(FF, 0, 1);
              return .3 * jF + .7 * jF * jF
            })(WF) * oF * FF * pF;
          KF += vF.x / WF * CF * HF, zF += vF.y / WF * CF * HF
        }
        const CF = Math.hypot(jF.dpad.x, jF.dpad.y);
        if (CF > 0) {
          const FF = 500 * oF;
          KF += jF.dpad.x / CF * FF * HF, zF += jF.dpad.y / CF * FF * HF
        }
        const qF = jF.context.magnetTarget;
        if (qF && WF < .3 && 0 === CF) {
          const FF = ((FF, jF, pF, HF, oF) => {
            const vF = jF.x - FF.x,
              WF = jF.y - FF.y,
              tF = Math.hypot(vF, WF);
            if (0 === tF) return {
              x: 0,
              y: 0
            };
            const KF = Math.min(tF, oF * (1 - HF / .3));
            let zF = vF / tF * KF,
              CF = WF / tF * KF;
            if (HF > 0) {
              const FF = pF.x / HF,
                jF = pF.y / HF,
                oF = zF * FF + CF * jF;
              oF < 0 && (zF -= oF * FF, CF -= oF * jF)
            }
            return {
              x: zF,
              y: CF
            }
          })({
            x: KF,
            y: zF
          }, qF, vF, WF, 120 * RF(jF.viewport) * HF);
          KF += FF.x, zF += FF.y
        }
        return {
          x: JF(KF, 0, Math.max(0, jF.viewport.width - 1)),
          y: JF(zF, 0, Math.max(0, jF.viewport.height - 1)),
          speedRamp: tF
        }
      },
      OF = FF => {
        const jF = (0, lF.i)(FF, .2);
        return 0 !== jF.x || 0 !== jF.y
      },
      YF = (FF, jF) => {
        const pF = (0, lF.i)(FF, .2),
          HF = Math.hypot(pF.x, pF.y);
        if (0 === HF) return {
          x: 0,
          y: 0
        };
        const oF = HF * HF * 1600,
          vF = JF(jF, 0, 100) / 1e3;
        return {
          x: pF.x / HF * oF * vF,
          y: pF.y / HF * oF * vF
        }
      },
      XF = (FF, jF) => "y" === jF ? FF.scrollHeight > FF.clientHeight + 1 : FF.scrollWidth > FF.clientWidth + 1,
      QF = (FF, jF) => {
        if (!XF(FF, jF)) return !1;
        const pF = getComputedStyle(FF),
          HF = "y" === jF ? pF.overflowY : pF.overflowX;
        return "auto" === HF || "scroll" === HF
      },
      mF = (FF, jF, pF) => {
        for (let vF = FF instanceof HTMLElement ? FF : null !== (HF = null === FF || void 0 === FF ? void 0 : FF.parentElement) && void 0 !== HF ? HF : null; vF; vF = vF.parentElement) {
          var HF;
          if (QF(vF, jF)) return vF;
          if (vF === pF) return null
        }
        if (pF) return null;
        const oF = document.scrollingElement;
        return oF instanceof HTMLElement && XF(oF, jF) ? oF : null
      },
      IF = new WeakMap,
      MF = (FF, jF) => {
        const pF = performance.now(),
          HF = IF.get(FF);
        if (HF && HF.axis === jF && pF - HF.atMs < 500 && (!HF.container || HF.container.isConnected)) return HF.container;
        const oF = TF(FF, jF);
        return IF.set(FF, {
          axis: jF,
          atMs: pF,
          container: oF
        }), oF
      },
      TF = (FF, jF) => {
        let pF = QF(FF, jF) ? FF : null,
          HF = pF ? pF.clientWidth * pF.clientHeight : 0;
        for (const oF of FF.querySelectorAll("*")) {
          const FF = oF.clientWidth * oF.clientHeight;
          FF > HF && QF(oF, jF) && (pF = oF, HF = FF)
        }
        return pF
      },
      LF = (FF, jF, pF) => "y" === jF ? pF < 0 ? FF.scrollTop > 0 : FF.scrollTop + FF.clientHeight < FF.scrollHeight - 1 : pF < 0 ? FF.scrollLeft > 0 : FF.scrollLeft + FF.clientWidth < FF.scrollWidth - 1,
      xF = (FF, jF, pF) => {
        "y" === jF ? FF.scrollBy({
          top: pF,
          behavior: "instant"
        }) : FF.scrollBy({
          left: pF,
          behavior: "instant"
        })
      },
      fF = FF => {
        if (!FF || FF === document.scrollingElement) return new DOMRect(0, 0, window.innerWidth, window.innerHeight);
        const jF = FF.getBoundingClientRect(),
          pF = Math.max(0, jF.left),
          HF = Math.max(0, jF.top);
        return new DOMRect(pF, HF, Math.min(window.innerWidth, jF.right) - pF, Math.min(window.innerHeight, jF.bottom) - HF)
      },
      aF = (FF, jF) => FF.left < jF.right && jF.left < FF.right && FF.top < jF.bottom && jF.top < FF.bottom;
    var VF = pF(51),
      EF = pF(1233),
      dF = pF.n(EF),
      nF = pF(1429);
    let BF = 0,
      AF = !1;
    class UF {
      constructor() {
        this.element = null, this.shownKey = "", this.gap = null
      }
      setElement(FF) {
        this.element = FF, this.shownKey = "", this.gap = null
      }
      show(FF) {
        const jF = this.element;
        if (!jF) return;
        const pF = FF ? this.keepOnScreen(jF, FF) : null,
          HF = pF ? `${pF.left},${pF.top},${pF.width},${pF.height}` : "";
        if (HF === this.shownKey) return;
        const oF = "" === this.shownKey;
        this.shownKey = HF, jF.classList.toggle("Visible", null !== pF), pF && (jF.classList.toggle("Snap", oF), jF.style.width = `${pF.width}px`, jF.style.height = `${pF.height}px`, jF.style.transform = `translate(${pF.left}px, ${pF.top}px)`, oF && (jF.offsetWidth, jF.classList.remove("Snap")))
      }
      hide() {
        this.show(null)
      }
      keepOnScreen(FF, jF) {
        var pF;
        const HF = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!AF){AF=!0;const FF=document.createElement("div");FF.setAttribute("aria-hidden","true"),FF.style.cssText="position: fixed; top: 0; left: 0; width: 1rem; height: 0; visibility: hidden; pointer-events: none",document.body.appendChild(FF),new ResizeObserver((()=>{BF++})).observe(FF)}return String(BF)})()}`;
        (null === (pF = this.gap) || void 0 === pF ? void 0 : pF.key) !== HF && (this.gap = {
          px: parseFloat(getComputedStyle(FF).paddingLeft) || 0,
          key: HF
        });
        const oF = this.gap.px + 2,
          vF = Math.max(jF.left, oF),
          WF = Math.max(jF.top, oF),
          tF = Math.min(jF.left + jF.width, window.innerWidth - oF),
          KF = Math.min(jF.top + jF.height, window.innerHeight - oF);
        return tF <= vF || KF <= WF ? jF : {
          left: vF,
          top: WF,
          width: tF - vF,
          height: KF - WF
        }
      }
    }
    const eF = FF => {
      let {
        placer: jF,
        className: pF
      } = FF;
      const HF = (0, VF.useCallback)((FF => {
        jF.setElement(FF)
      }), [jF]);
      return (0, nF.jsx)("div", {
        ref: HF,
        className: dF()("PadReticle", pF),
        "aria-hidden": !0
      })
    };
    var GF = pF(10200);
    const SF = {
      x: 0,
      y: 0,
      visible: !1,
      pressed: !1
    };
    const wF = new class {
      constructor() {
        this.state = SF, this.listeners = new Set
      }
      get() {
        return this.state
      }
      set(FF) {
        if (jF = this.state, pF = FF, (jF.visible || pF.visible) && (jF.visible !== pF.visible || jF.x !== pF.x || jF.y !== pF.y || jF.pressed !== pF.pressed)) {
          var jF, pF;
          this.state = FF;
          for (const jF of this.listeners) jF(FF)
        }
      }
      hide() {
        this.set(SF)
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
    };
    var cF = pF(10208);
    const uF = (FF, jF) => {
        let {
          kind: pF,
          holding: HF,
          hasPress: oF,
          hasBack: vF,
          slotHasItem: WF
        } = jF;
        switch (FF) {
          case "primary":
            return "slot" === pF ? "slotPrimary" : "recipe" === pF || "button" === pF ? oF ? "pressPrimary" : "click" : "textField" === pF ? "openKeyboard" : null;
          case "secondary":
            return "slot" === pF ? "slotSecondary" : "button" !== pF && "recipe" !== pF || !oF ? null : "pressSecondary";
          case "quickMove":
            return "slot" === pF && WF ? "slotQuickMove" : null;
          case "hotbarSwap":
            return "slot" === pF && WF && !HF ? "hotbarPick" : null;
          case "openButton":
            return "close";
          case "back":
            return HF ? "cancel" : vF ? "pressBack" : "close"
        }
      },
      rF = FF => {
        const jF = [];
        if (FF.hotbarPicking) return jF.push({
          actions: ["inventoryPrimary", "inventoryHotbarSwap"],
          labelKey: "inventorySwapHere"
        }), jF.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryCancel"
        }), jF;
        if (FF.holding) "slot" === FF.kind ? (jF.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryPlace"
        }), jF.push({
          actions: ["inventorySecondary"],
          labelKey: "inventoryPlaceOne"
        })) : "textField" === FF.kind && jF.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryType"
        }), jF.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryPutBack"
        }), jF.push({
          actions: ["inventoryDrop"],
          labelKey: "inventoryDrop"
        }), FF.openButtonCloses && jF.push({
          actions: ["inventory"],
          labelKey: "inventoryClose"
        });
        else {
          var pF;
          "slot" === FF.kind && FF.slotHasItem ? (jF.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryTake"
          }), jF.push({
            actions: ["inventorySecondary"],
            labelKey: "inventoryTakeHalf"
          }), jF.push({
            actions: ["inventoryQuickMove"],
            labelKey: FF.quickMoveToHotbar ? "inventoryToHotbar" : "inventoryQuickMove"
          }), jF.push({
            actions: ["inventoryHotbarSwap"],
            labelKey: "inventoryHotbarSwap"
          }), jF.push({
            actions: ["inventoryDrop"],
            labelKey: "inventoryDrop"
          })) : "button" !== FF.kind && "recipe" !== FF.kind || !FF.pressHints ? "button" === FF.kind || "recipe" === FF.kind ? jF.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventorySelect"
          }) : "textField" === FF.kind && jF.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryType"
          }) : (FF.pressHints.primary && jF.push({
            actions: ["inventoryPrimary"],
            labelKey: FF.pressHints.primary
          }), FF.pressHints.secondary && jF.push({
            actions: ["inventorySecondary"],
            labelKey: FF.pressHints.secondary
          }));
          const HF = null === (pF = FF.pressHints) || void 0 === pF ? void 0 : pF.back;
          HF && jF.push({
            actions: ["inventoryClose"],
            labelKey: HF
          });
          const oF = [];
          FF.openButtonCloses && oF.push("inventory"), HF || oF.push("inventoryClose"), oF.length > 0 && jF.push({
            actions: oF,
            labelKey: "inventoryClose"
          })
        }
        return jF.push({
          actions: ["inventoryPanelPrevious", "inventoryPanelNext"],
          labelKey: "inventoryPanels"
        }), FF.hasCategories ? jF.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryCategory"
        }) : FF.hasList && jF.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryPage"
        }), jF
      };
    var kF = pF(10217),
      PF = pF(3463);
    class NF {
      constructor(FF) {
        this.probes = FF, this.byContainer = new Map, this.byParent = new Map
      }
      find(FF, jF) {
        const pF = mF(FF, "y", jF);
        if (!pF) return null;
        let HF = this.byContainer.get(pF);
        return HF || (this.probes.push({
          element: pF,
          rect: Hj(pF.getBoundingClientRect())
        }), HF = {
          container: pF,
          box: fF(pF),
          group: pj(pF)
        }, this.byContainer.set(pF, HF)), HF
      }
      findForParent(FF, jF) {
        let pF = this.byParent.get(FF);
        return void 0 === pF && (pF = this.find(FF, jF), this.byParent.set(FF, pF)), pF
      }
    }
    const Fj = new WeakMap;
    let jj = 0;
    const pj = FF => {
        let jF = Fj.get(FF);
        return jF || (jF = "el:" + jj++, Fj.set(FF, jF)), jF
      },
      Hj = FF => ({
        left: FF.left,
        top: FF.top,
        width: FF.width,
        height: FF.height
      }),
      oj = FF => FF.width > 0 && FF.height > 0,
      vj = (FF, jF) => oj(FF) && FF.left + FF.width > 0 && FF.top + FF.height > 0 && FF.left < jF.width && FF.top < jF.height,
      Wj = (FF, jF, pF) => {
        const HF = FF.top + FF.height / 2;
        return vj(FF, jF) && (!pF || HF >= pF.top && HF <= pF.bottom)
      },
      tj = FF => ({
        x: FF.left + FF.width / 2,
        y: FF.top + FF.height / 2
      }),
      Kj = (FF, jF, pF) => FF < 0 ? pF >= 0 ? 0 : jF - 1 : ((FF + pF) % jF + jF) % jF,
      zj = FF => "Left" === FF || "Right" === FF,
      Cj = (FF, jF, pF) => {
        const HF = zj(pF),
          oF = HF ? FF.top : FF.left,
          vF = HF ? FF.height : FF.width,
          WF = HF ? jF.top : jF.left,
          tF = HF ? jF.height : jF.width,
          KF = Math.max(0, Math.max(WF - (oF + vF), oF - (WF + tF)));
        return vF > 1.5 * tF ? {
          gap: KF,
          offset: Math.max(0, WF - oF) + .1 * Math.max(0, oF - WF)
        } : {
          gap: KF,
          offset: Math.abs(WF + tF / 2 - (oF + vF / 2))
        }
      },
      qj = (FF, jF, pF) => {
        const HF = ((FF, jF, pF) => {
          const HF = tj(FF),
            oF = tj(jF),
            vF = zj(pF) ? Math.min(FF.width, jF.width) / 4 : Math.min(FF.height, jF.height) / 4;
          switch (pF) {
            case "Right":
              return oF.x - HF.x >= vF ? Math.max(0, jF.left - (FF.left + FF.width)) : null;
            case "Left":
              return HF.x - oF.x >= vF ? Math.max(0, FF.left - (jF.left + jF.width)) : null;
            case "Down":
              return oF.y - HF.y >= vF ? Math.max(0, jF.top - (FF.top + FF.height)) : null;
            case "Up":
              return HF.y - oF.y >= vF ? Math.max(0, FF.top - (jF.top + jF.height)) : null
          }
        })(FF, jF, pF);
        if (null === HF) return null;
        const oF = Cj(FF, jF, pF);
        return HF + 3 * oF.gap + .5 * oF.offset
      },
      gj = (FF, jF) => jF.visible || null !== jF.scrollGroup && jF.scrollGroup === FF.scrollGroup,
      ij = (FF, jF, pF, HF) => {
        let oF = null,
          vF = 1 / 0;
        for (const WF of jF) {
          if (WF.key === FF.key || !gj(FF, WF) || !HF(WF)) continue;
          const jF = qj(FF.rect, WF.rect, pF);
          null !== jF && jF < vF && (oF = WF, vF = jF)
        }
        return oF
      },
      lj = (FF, jF, pF) => {
        const HF = ij(FF, jF, pF, (() => !0));
        if (!HF || zj(pF) || null === FF.scrollGroup || HF.scrollGroup === FF.scrollGroup) return HF;
        const oF = ij(FF, jF, pF, (jF => 0 === Cj(FF.rect, jF.rect, pF).gap));
        return null !== oF && void 0 !== oF ? oF : HF
      },
      sj = (FF, jF, pF) => {
        let HF = null,
          oF = 1 / 0;
        for (const vF of jF) {
          if (!vF.visible || pF && !pF(vF)) continue;
          const jF = tj(vF.rect),
            WF = Math.hypot(jF.x - FF.x, jF.y - FF.y);
          WF < oF && (HF = vF, oF = WF)
        }
        return HF
      },
      Zj = FF => {
        const {
          rect: jF,
          clip: pF
        } = FF;
        if (!pF) return jF;
        const HF = Math.max(jF.left, pF.left),
          oF = Math.max(jF.top, pF.top);
        return {
          left: HF,
          top: oF,
          width: Math.min(jF.left + jF.width, pF.left + pF.width) - HF,
          height: Math.min(jF.top + jF.height, pF.top + pF.height) - oF
        }
      },
      yj = (FF, jF) => jF.x >= FF.left && jF.x < FF.left + FF.width && jF.y >= FF.top && jF.y < FF.top + FF.height,
      Jj = (FF, jF) => {
        let pF = null,
          HF = 1 / 0;
        for (const oF of jF) {
          const jF = Zj(oF);
          (oF.visible || oF.clip) && yj(jF, FF) && (jF.width * jF.height < HF && (pF = oF, HF = jF.width * jF.height))
        }
        return pF
      },
      Rj = FF => {
        let jF = null;
        for (const pF of FF) {
          if (!pF.visible) continue;
          if (!jF) {
            jF = pF;
            continue
          }
          const FF = Math.min(jF.rect.height, pF.rect.height) / 2,
            HF = pF.rect.top - jF.rect.top;
          (HF < -FF || Math.abs(HF) <= FF && pF.rect.left < jF.rect.left) && (jF = pF)
        }
        return jF
      },
      Dj = (FF, jF, pF, HF, oF) => {
        const vF = oF % jF,
          WF = Math.floor(oF / jF);
        return {
          left: FF.left + vF * pF,
          top: FF.top + WF * HF,
          width: FF.width,
          height: FF.height
        }
      },
      hj = ".EntireInventoryWrapper .Inventory, .HotBarGameItemsContainer",
      bj = ".LazyLoadedItemWrapper",
      Oj = ["[data-inven-idx]", "[data-recipe-key]", "[role=button]", "button", "input:not([type=hidden])", "textarea", ".CreativeCategoryTab", ".CreativeCategoryDropdownButton", ".CreativeCategoryDropdownOption", "[data-craft-ingredient]"].join(","),
      Yj = [
        ["hotbar", ".HotBarGameItemsContainer"],
        ["gameButtons", ".ClientGameInventoryButtons"],
        ["categories", ".CreativeCategoryRail"],
        ["recipe", ".CraftableInfo"],
        ["armour", ".ArmourItemSlots"],
        ["main", ".InvenBodyRight"],
        ["left", ".InvenLeftSide"]
      ],
      Xj = ["gameButtons", "categories", "left", "recipe", "armour", "main", "hotbar"],
      Qj = FF => FF.hasAttribute("data-inven-idx") ? "slot" : FF.hasAttribute("data-recipe-key") ? "recipe" : FF.hasAttribute("data-craft-ingredient") || (0, PF.u)(FF) ? "info" : (0, GF.L)(FF) ? "textField" : "button",
      mj = (FF, jF) => "slot" === jF ? Number(FF.getAttribute("data-inven-idx")) : null,
      Ij = FF => FF.matches(bj) ? FF.querySelector(Oj) : FF,
      Mj = FF => {
        var jF, pF;
        return {
          element: FF,
          recipe: null !== (jF = FF && (null === (pF = Ij(FF)) || void 0 === pF ? void 0 : pF.getAttribute("data-recipe-key"))) && void 0 !== jF ? jF : null
        }
      },
      Tj = FF => {
        const jF = Ij(FF);
        if (!jF) return {
          kind: "pending",
          idx: null
        };
        const pF = Qj(jF);
        return {
          kind: pF,
          idx: mj(jF, pF)
        }
      },
      Lj = FF => {
        const jF = [];
        for (const [pF, HF] of Yj) {
          FF.matches(HF) && jF.push([pF, FF]);
          for (const oF of FF.querySelectorAll(HF)) jF.push([pF, oF])
        }
        return jF
      },
      xj = (FF, jF) => {
        for (const [pF, HF] of FF)
          if (HF.contains(jF)) return pF;
        return "other"
      },
      fj = (FF, jF, pF, HF, oF, vF, WF, tF) => {
        var KF;
        const zF = FF.children,
          CF = Hj(zF[0].getBoundingClientRect()),
          qF = [{
            element: zF[0],
            rect: CF
          }];
        if (vF.push(qF[0]), 0 === CF.width || 0 === CF.height) return;
        let gF = 1;
        for (; gF < zF.length && Math.abs(zF[gF].getBoundingClientRect().top - CF.top) < 1;) gF++;
        const iF = FF => {
            const jF = {
              element: zF[FF],
              rect: Hj(zF[FF].getBoundingClientRect())
            };
            return vF.push(jF), qF.push(jF), jF.rect
          },
          lF = gF > 1 ? iF(1).left - CF.left : CF.width,
          sF = zF.length > gF ? iF(gF).top - CF.top : CF.height,
          ZF = WF.find(FF, jF);
        let yF = null;
        if (ZF) {
          var JF;
          const {
            container: FF,
            box: jF
          } = ZF;
          yF = null !== (JF = tF.get(FF)) && void 0 !== JF ? JF : null, yF || (yF = {
            top: FF.scrollTop,
            left: FF.scrollLeft,
            box: jF,
            viewport: HF,
            targets: [],
            probes: [],
            holdsOthers: !1
          }, tF.set(FF, yF)), yF.probes.push(...qF)
        }
        const RF = oF.length;
        for (let OF = 0; OF < zF.length; OF++) {
          var DF, hF, bF;
          const FF = zF[OF],
            jF = Dj(CF, gF, lF, sF, OF),
            vF = FF.firstElementChild ? FF.querySelector(Oj) : null,
            WF = vF ? Qj(vF) : "pending";
          oF.push({
            key: pj(FF),
            rect: jF,
            panel: pF,
            scrollGroup: null !== (DF = null === ZF || void 0 === ZF ? void 0 : ZF.group) && void 0 !== DF ? DF : null,
            visible: Wj(jF, HF, null === ZF || void 0 === ZF ? void 0 : ZF.box),
            clip: null !== (hF = null === ZF || void 0 === ZF ? void 0 : ZF.box) && void 0 !== hF ? hF : null,
            element: FF,
            kind: WF,
            idx: vF ? mj(vF, WF) : null,
            scrollContainer: null !== (bF = null === ZF || void 0 === ZF ? void 0 : ZF.container) && void 0 !== bF ? bF : null
          })
        }
        null === (KF = yF) || void 0 === KF || KF.targets.push(...oF.slice(RF))
      },
      aj = FF => FF instanceof Element && null !== FF.closest(bj),
      Vj = FF => null !== FF.scrollContainer && aj(FF.element);
    class Ej {
      constructor() {
        this.latched = null, this.presses = 0
      }
      press(FF, jF, pF, HF) {
        this.latched = {
          source: FF,
          focusKey: jF,
          sinceMs: pF,
          hold: {
            id: ++this.presses,
            holdMs: HF
          }
        }
      }
      update(FF, jF, pF) {
        const HF = this.latched;
        return HF ? FF && jF === HF.focusKey ? pF - HF.sinceMs < HF.hold.holdMs ? null : (this.latched = null, HF.source) : (this.latched = null, null) : null
      }
      getHold() {
        var FF, jF;
        return null !== (FF = null === (jF = this.latched) || void 0 === jF ? void 0 : jF.hold) && void 0 !== FF ? FF : null
      }
      reset() {
        this.latched = null
      }
    }
    var dj = pF(10221);
    const nj = {
        kind: "none"
      },
      Bj = FF => ({
        x: FF.clientX,
        y: FF.clientY
      }),
      Aj = () => 2 * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
    class Uj {
      constructor() {
        this.hovered = nj, this.signature = "", this.holding = !1, this.lastPoint = {
          clientX: 0,
          clientY: 0
        }
      }
      sync(FF, jF, pF, HF, oF) {
        const vF = null !== jF ? {
            kind: "slot",
            idx: jF
          } : pF ? {
            kind: "element",
            element: pF
          } : nj,
          WF = `${oF}|${Math.round(HF.clientX)},${Math.round(HF.clientY)}`,
          tF = (KF = this.hovered, zF = vF, "slot" === KF.kind && "slot" === zF.kind ? KF.idx === zF.idx : "element" === KF.kind && "element" === zF.kind ? KF.element === zF.element : KF.kind === zF.kind);
        var KF, zF;
        if (tF && WF === this.signature) return;
        const CF = !tF || oF !== this.holding || "" === this.signature;
        this.signature = WF, this.holding = oF, this.lastPoint = HF;
        const qF = this.hovered;
        if (this.hovered = vF, "slot" === vF.kind) return this.leaveElement(qF, null, HF), void(CF ? FF.hover(vF.idx, HF) : FF.moveTo(HF));
        if (tF) return void("element" === vF.kind ? (0, GF.j)(vF.element, vF.element, Bj(HF)) : FF.hover(null, HF));
        FF.hover(null, HF);
        const gF = "element" === vF.kind ? vF.element : null;
        "element" === qF.kind ? (0, GF.j)(qF.element, gF, Bj(HF)) : gF && (0, GF.j)(null, gF, Bj(HF))
      }
      invalidate() {
        this.signature = ""
      }
      clear(FF) {
        const jF = this.hovered;
        this.hovered = nj, this.signature = "", "none" !== jF.kind && (this.leaveElement(jF, null, this.lastPoint), FF && "slot" === jF.kind && FF.hover(null, this.lastPoint))
      }
      leaveElement(FF, jF, pF) {
        "element" === FF.kind && (0, GF.j)(FF.element, jF, Bj(pF))
      }
    }
    class ej {
      constructor() {
        this.lastTiltedMs = -1 / 0
      }
      update(FF, jF) {
        OF(FF) && (this.lastTiltedMs = jF)
      }
      allowsClick(FF) {
        return FF - this.lastTiltedMs > 150
      }
    }
    class Gj {
      constructor() {
        this.remainder = 0, this.container = null
      }
      isScrolling(FF) {
        return 0 !== (0, lF.i)(FF, .2).y
      }
      step(FF, jF, pF) {
        FF !== this.container && (this.container = FF, this.remainder = 0);
        const HF = YF(jF, pF).y;
        if (0 === HF) return this.remainder = 0, !1;
        const oF = this.remainder + HF,
          vF = Math.trunc(oF);
        if (this.remainder = oF - vF, 0 === vF) return !1;
        const WF = FF.scrollTop;
        return FF.scrollTop = WF + vF, FF.scrollTop !== WF
      }
      current() {
        var FF;
        return null !== (FF = this.container) && void 0 !== FF && FF.isConnected ? this.container : null
      }
      reset() {
        this.remainder = 0, this.container = null
      }
    }
    var Sj = pF(10228);
    const wj = "[data-pad-inventory-default]",
      cj = ".HotBarGameItemsContainer .InvenItem.Selected",
      uj = {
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
      rj = [
        ["primary", "inventoryPrimary"],
        ["secondary", "inventorySecondary"],
        ["quickMove", "inventoryQuickMove"],
        ["hotbarSwap", "inventoryHotbarSwap"],
        ["back", "inventoryClose"],
        ["openButton", "inventory"]
      ],
      kj = ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryHotbarSwap", "inventoryClose", "inventoryDrop"],
      Pj = ["inventoryPanelPrevious", "inventoryPanelNext", "menuPageUp", "menuPageDown"],
      Nj = [...kj, ...Pj],
      Fp = () => {
        return FF = (0, CF.j)("inventory"), !Nj.map(CF.j).includes(FF) && !(0, lF.H)(FF);
        var FF
      },
      jp = new Set(["slotPrimary", "slotSecondary", "slotQuickMove", "pressPrimary", "pressSecondary", "openKeyboard"]),
      pp = (FF, jF) => {
        const pF = !(null === jF || void 0 === jF || !jF.isHolding());
        return function(FF, jF) {
          const pF = FF.find((FF => FF.visible && jF(FF)));
          if (pF) return pF;
          for (var HF = arguments.length, oF = new Array(HF > 2 ? HF - 2 : 0), vF = 2; vF < HF; vF++) oF[vF - 2] = arguments[vF];
          for (const WF of oF) {
            const jF = Rj(FF.filter(WF));
            if (jF) return jF
          }
          return Rj(FF)
        }(FF, (FF => {
          const {
            element: jF
          } = FF;
          return jF.matches(wj) || null !== jF.querySelector(wj) || jF.matches(cj)
        }), (FF => "slot" === FF.kind ? pF || null !== FF.idx && !(null === jF || void 0 === jF || !jF.hasItemAt(FF.idx)) : "recipe" === FF.kind || "pending" === FF.kind), (FF => "slot" === FF.kind || "button" === FF.kind))
      };
    class Hp {
      constructor() {
        this.set = null, this.observer = new MutationObserver((FF => {
          FF.some((FF => !aj(FF.target))) && (this.set = null)
        })), this.invalidate = () => {
          this.set = null
        }, this.onScroll = FF => {
          this.scrolled(FF.target)
        }
      }
      get() {
        if (!this.set) {
          this.set = (() => {
            const FF = [],
              jF = [];
            let pF = !1;
            const HF = {
                width: window.innerWidth,
                height: window.innerHeight
              },
              oF = new Map,
              vF = new NF(jF);
            for (const qF of document.querySelectorAll(hj)) {
              const CF = Lj(qF);
              pF ||= null !== qF.querySelector(".CreativeCategoryTab");
              for (const pF of qF.querySelectorAll(`${bj}:first-child`)) {
                const WF = pF.parentElement;
                fj(WF, qF, xj(CF, WF), HF, FF, jF, vF, oF)
              }
              for (const pF of qF.querySelectorAll(Oj)) {
                var WF, tF, KF, zF;
                if (pF.closest(bj) || pF.closest("[data-pad-ignore]")) continue;
                const gF = null === (WF = pF.parentElement) || void 0 === WF ? void 0 : WF.closest(Oj);
                if (gF && qF.contains(gF)) continue;
                const iF = Qj(pF),
                  lF = mj(pF, iF);
                if (-1 === lF) continue;
                const sF = Hj(pF.getBoundingClientRect());
                jF.push({
                  element: pF,
                  rect: sF
                });
                const ZF = vF.findForParent(pF.parentElement, qF),
                  yF = ZF && !oF.has(ZF.container) ? ZF : null;
                (yF ? oj(sF) : vj(sF, HF)) && FF.push({
                  key: pj(pF),
                  rect: sF,
                  panel: xj(CF, pF),
                  scrollGroup: null !== (tF = null === yF || void 0 === yF ? void 0 : yF.group) && void 0 !== tF ? tF : null,
                  visible: Wj(sF, HF, null === yF || void 0 === yF ? void 0 : yF.box),
                  clip: null !== (KF = null === yF || void 0 === yF ? void 0 : yF.box) && void 0 !== KF ? KF : null,
                  element: pF,
                  kind: iF,
                  idx: lF,
                  scrollContainer: null !== (zF = null === yF || void 0 === yF ? void 0 : yF.container) && void 0 !== zF ? zF : null
                })
              }
            }
            for (const [qF, gF] of oF) gF.holdsOthers = jF.some((FF => FF.element !== qF && qF.contains(FF.element) && !FF.element.closest(bj)));
            const CF = new Map;
            for (const qF of FF) CF.set(qF.element, qF);
            return {
              targets: FF,
              byElement: CF,
              hasCategories: pF,
              probes: jF,
              scrollers: oF
            }
          })(), this.observer.disconnect();
          for (const FF of document.querySelectorAll(hj)) this.observer.observe(FF, {
            childList: !0,
            subtree: !0,
            attributes: !0,
            attributeFilter: ["class", "disabled", "aria-disabled", "tabindex", "data-inven-idx"]
          })
        }
        return this.set
      }
      scrolled(FF) {
        !this.set || FF instanceof Element && ((FF, jF) => {
          const pF = FF.scrollers.get(jF);
          if (!pF || pF.holdsOthers || jF.scrollLeft !== pF.left) return !1;
          const HF = jF.scrollTop - pF.top;
          if (0 === HF) return !0;
          pF.top = jF.scrollTop;
          for (const oF of pF.probes) oF.rect.top -= HF;
          for (const oF of pF.targets) oF.rect.top -= HF, oF.visible = Wj(oF.rect, pF.viewport, pF.box);
          return !0
        })(this.set, FF) || (this.set = null)
      }
      revalidate() {
        this.set && this.set.probes.some((FF => {
          return jF = FF.rect, pF = FF.element.getBoundingClientRect(), !(jF.left === pF.left && jF.top === pF.top && jF.width === pF.width && jF.height === pF.height);
          var jF, pF
        })) && (this.set = null)
      }
      disconnect() {
        this.observer.disconnect(), this.set = null
      }
    }
    const op = new class {
        constructor() {
          this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(lF.D.map((FF => [FF, (0, sF.d)(lF.F)]))), this.stickRepeat = new lF.c((0, sF.d)(lF.fb)), this.pageUpTimer = (0, sF.d)(lF.$), this.pageDownTimer = (0, sF.d)(lF.$), this.stickGate = new hF, this.pointer = null, this.activePress = null, this.dropLatch = new Ej, this.scroller = new Gj, this.scrollStickClick = new ej, this.hover = new Uj, this.lastRealPointer = null, this.placeAfterCategory = null, this.hotbarPick = null, this.ring = new UF, this.targets = new Hp, this.hasCategories = !1, this.wasShowing = !1, this.state = dj.b, this.isActive = () => (0, kF.f)(), this.isShowing = () => "inventory" === qF.d.getActiveConsumerName() && (0, iF.i)(), this.getState = () => this.state, this.isSteppingSlots = () => this.isShowing() && null === this.pointer, this.onDeactivate = () => {
            this.endInteraction((0, kF.e)()), (0, kF.f)() || this.forgetSurface()
          }, this.forgetSurface = () => {
            var FF;
            this.reopenSlotIdx = null !== (FF = this.focused ? Tj(this.focused).idx : null) && void 0 !== FF ? FF : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, kF.p)(), this.panelMemory.clear(), this.targets.disconnect()
          }, this.onFrame = FF => {
            (0, tF.unstable_batchedUpdates)((() => {
              this.frame(FF)
            }))
          }, this.shouldBlockRealPointer = FF => FF.isTrusted && !(0, yF.q)(FF) && this.isShowing(), this.noteRealPointer = FF => {
            FF instanceof MouseEvent && FF.isTrusted && !(0, yF.q)(FF) && (this.lastRealPointer ??= {
              x: 0,
              y: 0
            }, this.lastRealPointer.x = FF.clientX, this.lastRealPointer.y = FF.clientY)
          }, this.wakePressActs = FF => {
            var jF;
            return FF === (0, CF.j)("inventoryClose") ? !(null !== (jF = (0, kF.e)()) && void 0 !== jF && jF.isHolding()) : !(FF !== (0, CF.j)("inventory") || !Fp()) || ((0, lF.H)(FF) ? this.isNavButton(FF) : Pj.some((jF => (0, CF.j)(jF) === FF)))
          }
        }
        frame(FF) {
          var jF, pF, HF, oF, vF;
          const WF = (0, kF.e)();
          if (!(0, iF.i)()) return void(this.wasShowing && (this.endInteraction(WF), this.rehoverRealPointer()));
          this.wasShowing = !0, this.applyFocusRequest(), FF.wokeDevice && this.focusWakePointer(!(null === WF || void 0 === WF || !WF.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, gF.h)().inventoryNavigation || this.pointer || this.engagePointer();
          const tF = performance.now();
          this.handleNavigation(FF, tF), this.handlePanels(FF), this.handlePaging(FF, tF), this.handleScroll(FF), this.handleButtons(FF, tF, WF), this.applyFocusRequest(), this.pointer && this.hoverAtPointer();
          const KF = this.ensureFocus(),
            zF = this.focusContext(WF);
          this.ring.show(KF);
          const qF = "slot" === zF.kind ? zF.idx : null,
            lF = null !== (jF = null === (pF = zF.actionElement) || void 0 === pF ? void 0 : pF.querySelector(".DoCraftItem")) && void 0 !== jF ? jF : zF.actionElement;
          this.pointer ? (this.hover.sync(WF, qF, lF, ((FF, jF) => {
            const pF = jF ? Aj() : 0;
            return {
              clientX: FF.x - pF,
              clientY: FF.y - pF
            }
          })(this.pointer, zF.holding), zF.holding), wF.set({
            x: this.pointer.x,
            y: this.pointer.y,
            visible: !0,
            pressed: FF.isHeld((0, CF.j)("inventoryPrimary"))
          })) : KF && this.focused && this.hover.sync(WF, qF, lF, ((FF, jF) => {
            if (!jF) return {
              clientX: FF.left + FF.width - 10,
              clientY: FF.top + FF.height / 2 - 10
            };
            const pF = Aj();
            return {
              clientX: FF.left + FF.width / 2 - pF,
              clientY: FF.top + FF.height / 2 - pF
            }
          })(KF, zF.holding), zF.holding), this.publishState({
            showing: !0,
            kind: zF.kind,
            holding: zF.holding,
            slotHasItem: zF.slotHasItem,
            pressHints: null !== (HF = null === (oF = zF.press) || void 0 === oF ? void 0 : oF.hints) && void 0 !== HF ? HF : null,
            hasCategories: this.hasCategories,
            hasList: !!this.focusTarget && Vj(this.focusTarget),
            openButtonCloses: Fp(),
            steppingSlots: null === this.pointer,
            quickMoveToHotbar: "slot" === zF.kind && !(null === (vF = zF.actionElement) || void 0 === vF || !vF.closest(".CreativeItemSlots")),
            dropStackHold: this.dropLatch.getHold(),
            hotbarPicking: null !== this.hotbarPick
          })
        }
        focusWakePointer(FF) {
          var jF;
          const pF = (0, iF.b)();
          if (!pF) return;
          this.targets.revalidate();
          const HF = this.getTargets().targets;
          this.setFocus(null !== (jF = Jj(pF, HF)) && void 0 !== jF ? jF : FF ? sj(pF, HF, (FF => {
            let {
              rect: jF
            } = FF;
            const HF = Math.max(jF.left - pF.x, 0, pF.x - (jF.left + jF.width)),
              oF = Math.max(jF.top - pF.y, 0, pF.y - (jF.top + jF.height));
            return Math.hypot(HF, oF) <= Math.min(jF.width, jF.height) / 2
          })) : null, !1), "cursor" === (0, gF.h)().inventoryNavigation && (this.pointer = {
            x: pF.x,
            y: pF.y,
            speedRamp: 0
          })
        }
        rehoverRealPointer() {
          const FF = this.lastRealPointer;
          if (!FF || "keyboardMouse" !== KF.e.get("activeInputDevice")) return;
          const jF = document.elementFromPoint(FF.x, FF.y);
          jF && (0, GF.j)(null, jF, FF)
        }
        endInteraction(FF) {
          this.wasShowing = !1, this.hotbarPick = null, this.releasePress(), this.dropLatch.reset(), this.scroller.reset();
          for (const jF of this.dpadTimers.values()) jF.reset();
          this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(FF), this.ring.hide(), this.releasePointer(), this.publishState(dj.b)
        }
        getTargets() {
          const FF = this.targets.get();
          return this.hasCategories = FF.hasCategories, FF
        }
        currentTarget() {
          var FF;
          return this.focused && null !== (FF = this.getTargets().byElement.get(this.focused)) && void 0 !== FF ? FF : null
        }
        readFocusRect() {
          const FF = this.focused;
          if (null === FF || void 0 === FF || !FF.isConnected || !FF.closest(hj)) return null;
          const jF = FF.getBoundingClientRect();
          return jF.width > 0 && jF.height > 0 ? {
            left: jF.left,
            top: jF.top,
            width: jF.width,
            height: jF.height
          } : null
        }
        ensureFocus() {
          const FF = this.readFocusRect();
          if (FF || this.pointer) return FF;
          const {
            targets: jF,
            byElement: pF
          } = this.getTargets();
          let HF = null,
            oF = !1;
          if (this.lastRect) HF = sj(tj(this.lastRect), jF);
          else {
            var vF, WF;
            const FF = ((FF, jF) => {
                const pF = document.querySelector(".EntireInventoryWrapper [data-pad-inventory-start]");
                return pF ? pp(FF.filter((FF => pF.contains(FF.element))), jF) : null
              })(jF, (0, kF.e)()),
              tF = jF.find((FF => null !== FF.idx && FF.idx === this.reopenSlotIdx)),
              KF = document.querySelector(cj);
            oF = null !== FF || void 0 !== tF, HF = null !== (vF = null !== (WF = null !== FF && void 0 !== FF ? FF : tF) && void 0 !== WF ? WF : KF && pF.get(KF)) && void 0 !== vF ? vF : Rj(jF)
          }
          return this.setFocus(HF, oF), this.lastRect
        }
        setFocus(FF) {
          let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          FF && (this.focused = FF.element, this.focusTarget = FF, this.panelMemory.set(FF.panel, FF.element), jF && FF.scrollContainer && ((FF, jF) => {
            const pF = FF.getBoundingClientRect(),
              HF = fF(jF),
              oF = jF.scrollTop;
            return pF.top < HF.top ? jF.scrollTop -= HF.top - pF.top : pF.bottom > HF.bottom && (jF.scrollTop += pF.bottom - HF.bottom), jF.scrollTop !== oF
          })(FF.element, FF.scrollContainer) && this.targets.invalidate(), this.lastRect = this.readFocusRect(), this.followFocusJump())
        }
        followFocusJump() {
          if (this.pointer)
            if ("cursor" === (0, gF.h)().inventoryNavigation) {
              if (this.lastRect) {
                const FF = tj(this.lastRect);
                this.pointer = {
                  x: FF.x,
                  y: FF.y,
                  speedRamp: 0
                }
              }
            } else this.releasePointer()
        }
        engagePointer() {
          const FF = this.lastRect ? tj(this.lastRect) : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          };
          this.pointer = {
            x: FF.x,
            y: FF.y,
            speedRamp: 0
          }
        }
        releasePointer() {
          this.pointer = null, wF.hide()
        }
        hoverAtPointer() {
          var FF;
          const jF = Jj(this.pointer, this.getTargets().targets);
          this.focusTarget = jF, (null === jF || void 0 === jF ? void 0 : jF.element) !== this.focused && (this.focused = null !== (FF = null === jF || void 0 === jF ? void 0 : jF.element) && void 0 !== FF ? FF : null, jF && (this.panelMemory.set(jF.panel, jF.element), this.lastRect = this.readFocusRect()))
        }
        moveCursor(FF, jF) {
          const pF = this.focusTarget,
            HF = pF && (0, gF.h)().cursorMagnetism ? tj(Zj(pF)) : null;
          this.pointer = bF(this.pointer, {
            stick: FF.leftStick,
            moveDeadzone: (0, gF.h)().moveDeadzone,
            dpad: jF,
            dtMs: FF.dtMs,
            cursorSpeedPercent: (0, gF.h)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: {
              overInteractive: !1,
              magnetTarget: HF
            }
          })
        }
        move(FF) {
          this.targets.revalidate();
          const jF = this.currentTarget();
          jF && this.setFocus(lj(jF, this.getTargets().targets, FF))
        }
        step(FF) {
          const jF = this.pointer;
          if (jF && (this.releasePointer(), !this.focused)) return this.targets.revalidate(), void this.setFocus(((FF, jF, pF) => {
            var HF;
            const oF = {
              key: "",
              rect: {
                left: FF.x,
                top: FF.y,
                width: 0,
                height: 0
              },
              panel: "",
              scrollGroup: null,
              visible: !0,
              clip: null
            };
            return null !== (HF = lj(oF, jF, pF)) && void 0 !== HF ? HF : sj(FF, jF)
          })(jF, this.getTargets().targets, FF));
          this.move(FF)
        }
        isNavButton(FF) {
          return !kj.some((jF => (0, CF.j)(jF) === FF)) && !(FF === (0, CF.j)("inventory") && Fp())
        }
        handleNavigation(FF, jF) {
          const pF = (0, gF.h)().inventoryNavigation,
            HF = {
              x: 0,
              y: 0
            };
          let oF = null;
          for (const KF of lF.D) {
            const vF = this.isNavButton(KF) && FF.isHeld(KF);
            vF && (HF.x += uj[KF].x, HF.y += uj[KF].y), this.dpadTimers.get(KF).update(vF, jF) && "cursor" !== pF && (oF ??= KF)
          }
          const vF = this.stickGate.update(FF.leftStick, (0, gF.h)().moveDeadzone);
          if (oF && (this.step(oF), this.stickGate.lock()), "slot" !== pF) {
            const jF = ((FF, jF, pF, HF) => "hybrid" !== FF ? "cursor" === FF : !HF && (jF || pF))(pF, null !== this.pointer, vF, null !== oF);
            return jF && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(FF, "cursor" === pF ? HF : {
              x: 0,
              y: 0
            }))
          }
          const WF = (0, lF.i)(FF.leftStick, (0, gF.h)().moveDeadzone),
            tF = this.stickRepeat.update(vF ? (0, lF.ib)(WF) : null, jF);
          tF && this.move(tF)
        }
        applyCategoryPlace() {
          const FF = this.placeAfterCategory;
          if (!FF) return;
          this.placeAfterCategory = null, this.targets.invalidate();
          const jF = sj(tj(FF.rect), this.getTargets().targets, (jF => jF.scrollGroup === FF.scrollGroup));
          this.setFocus(jF, !1)
        }
        applyFocusRequest() {
          const FF = (0, kF.p)();
          FF && (this.targets.invalidate(), this.setFocus((0, kF.d)(this.getTargets().targets, FF)))
        }
        handlePanels(FF) {
          var jF, pF, HF;
          const oF = FF.wasPressed((0, CF.j)("inventoryPanelPrevious")),
            vF = FF.wasPressed((0, CF.j)("inventoryPanelNext"));
          if (!oF && !vF) return;
          const {
            targets: WF
          } = this.getTargets(), tF = (KF = ((FF, jF) => {
            const pF = [];
            for (const oF of FF) oF.visible && !pF.includes(oF.panel) && pF.push(oF.panel);
            const HF = FF => {
              const HF = jF.indexOf(FF);
              return -1 === HF ? jF.length + pF.indexOf(FF) : HF
            };
            return pF.sort(((FF, jF) => HF(FF) - HF(jF)))
          })(WF, Xj), zF = null !== (jF = null === (pF = this.focusTarget) || void 0 === pF ? void 0 : pF.panel) && void 0 !== jF ? jF : null, qF = vF ? 1 : -1, 0 === KF.length ? null : KF[Kj(null === zF ? -1 : KF.indexOf(zF), KF.length, qF)]);
          var KF, zF, qF;
          if (null === tF) return;
          const gF = this.panelMemory.get(tF),
            iF = WF.filter((FF => FF.panel === tF)),
            lF = null !== (HF = iF.find((FF => FF.element === gF && FF.visible))) && void 0 !== HF ? HF : pp(iF, (0, kF.e)());
          this.setFocus(lF)
        }
        handlePaging(FF, jF) {
          const pF = (0, CF.j)("menuPageUp"),
            HF = (0, CF.j)("menuPageDown"),
            oF = this.pageUpTimer.update(FF.isHeld(pF), jF),
            vF = this.pageDownTimer.update(FF.isHeld(HF), jF);
          if (!oF && !vF) return;
          const WF = vF ? 1 : -1;
          if (!FF.wasPressed(vF ? HF : pF) && this.hasCategories) return;
          if ((FF => {
              const jF = Array.from(document.querySelectorAll(".EntireInventoryWrapper .CreativeCategoryTab"));
              if (0 === jF.length) return !1;
              const pF = jF.findIndex((FF => FF.classList.contains("Selected"))),
                HF = jF[Kj(pF, jF.length, FF)];
              return (0, GF.i)(HF, (0, GF.t)(HF)), !0
            })(WF)) {
            var tF, KF;
            this.targets.invalidate();
            const FF = null !== (tF = null === (KF = this.focusTarget) || void 0 === KF ? void 0 : KF.scrollGroup) && void 0 !== tF ? tF : null,
              jF = this.readFocusRect();
            return void(this.placeAfterCategory = null !== FF && jF && !this.pointer ? {
              rect: jF,
              scrollGroup: FF
            } : null)
          }
          const {
            targets: zF
          } = this.getTargets(), qF = this.currentTarget(), gF = qF && Vj(qF) ? qF : zF.find((FF => Vj(FF) && FF.visible));
          if (!gF) return;
          const iF = ((FF, jF, pF, HF) => {
            if (null === FF.scrollGroup) return null;
            const oF = tj(FF.rect),
              vF = oF.x,
              WF = oF.y + ("Down" === pF ? HF : -HF);
            let tF = null,
              KF = 1 / 0;
            for (const zF of jF) {
              if (zF.scrollGroup !== FF.scrollGroup || zF.key === FF.key) continue;
              const jF = tj(zF.rect);
              if ("Down" === pF ? jF.y <= oF.y : jF.y >= oF.y) continue;
              const HF = Math.hypot(jF.x - vF, jF.y - WF);
              HF < KF && (tF = zF, KF = HF)
            }
            return tF
          })(gF, zF, WF > 0 ? "Down" : "Up", gF.scrollContainer.clientHeight);
          this.setFocus(null !== iF && void 0 !== iF ? iF : gF)
        }
        handleScroll(FF) {
          var jF, pF, HF, oF, vF, WF;
          if (!this.scroller.isScrolling(FF.rightStick)) return void this.scroller.reset();
          const {
            targets: tF
          } = this.getTargets(), KF = this.pointer, zF = !KF && this.focusTarget && Vj(this.focusTarget) ? this.focusTarget.scrollContainer : null, CF = KF && (null === (jF = tF.find((FF => FF.clip && yj(FF.clip, KF)))) || void 0 === jF ? void 0 : jF.scrollContainer), qF = null !== (pF = null !== (HF = null !== (oF = this.scroller.current()) && void 0 !== oF ? oF : CF) && void 0 !== HF ? HF : zF) && void 0 !== pF ? pF : null === (vF = tF.find(Vj)) || void 0 === vF ? void 0 : vF.scrollContainer;
          if (!qF || !this.scroller.step(qF, FF.rightStick, FF.dtMs)) return;
          this.targets.scrolled(qF);
          const gF = KF || (null === (WF = this.focusTarget) || void 0 === WF ? void 0 : WF.scrollContainer) !== qF ? null : this.readFocusRect();
          if (!gF) return;
          const iF = fF(qF),
            lF = tj(gF);
          if (lF.y < iF.top || lF.y > iF.bottom) {
            const FF = this.focusTarget.scrollGroup,
              jF = sj(lF, this.getTargets().targets, (jF => jF.scrollGroup === FF));
            this.setFocus(jF, !1)
          }
        }
        focusContext(FF) {
          const {
            kind: jF,
            idx: pF
          } = this.focused ? Tj(this.focused) : {
            kind: null,
            idx: null
          }, HF = this.focused ? Ij(this.focused) : null, oF = HF ? (0, Sj.d)(HF) : null;
          return {
            kind: jF,
            idx: pF,
            actionElement: HF,
            press: oF,
            hasPress: null !== oF,
            hasBack: !(null === oF || void 0 === oF || !oF.back),
            holding: FF.isHolding(),
            slotHasItem: null !== pF && FF.hasItemAt(pF)
          }
        }
        handleButtons(FF, jF, pF) {
          var HF, oF;
          if (!this.activePress || FF.isHeld(this.activePress.button) && (HF = this.activePress.target, oF = this.focused, null !== HF.recipe ? Mj(oF).recipe === HF.recipe : oF === HF.element) || this.releasePress(), this.scrollStickClick.update(FF.rightStick, jF), !this.handleHotbarPick(FF, pF)) {
            for (const [HF, oF] of rj) {
              const vF = (0, CF.j)(oF);
              if (!FF.wasPressed(vF) || "openButton" === HF && !Fp()) continue;
              if ("RS" === vF && !this.scrollStickClick.allowsClick(jF)) continue;
              const WF = this.focusContext(pF),
                tF = uF(HF, WF);
              tF && this.runIntent(tF, WF, vF, pF)
            }
            this.handleDrop(FF, jF, pF)
          }
        }
        handleHotbarPick(FF, jF) {
          const pF = this.hotbarPick;
          if (!pF) return !1;
          const HF = FF.wasPressed((0, CF.j)("inventoryPrimary")) || FF.wasPressed((0, CF.j)("inventoryHotbarSwap"));
          if (!HF && !FF.wasPressed((0, CF.j)("inventoryClose")) && !jF.isHolding()) return !(FF.wasPressed((0, CF.j)("inventory")) && Fp());
          const oF = this.focusTarget;
          HF && "hotbar" === (null === oF || void 0 === oF ? void 0 : oF.panel) && null !== oF.idx && oF.idx !== pF.idx && (jF.swapWithHotbar(oF.idx, pF.idx), this.afterAction()), this.hotbarPick = null;
          const vF = pF.element.isConnected ? this.getTargets().byElement.get(pF.element) : void 0;
          return vF && this.setFocus(vF), !0
        }
        startHotbarPick(FF) {
          var jF;
          const {
            targets: pF,
            byElement: HF
          } = this.getTargets(), oF = document.querySelector(cj), vF = null !== (jF = oF && HF.get(oF)) && void 0 !== jF ? jF : pF.find((FF => "hotbar" === FF.panel));
          vF && this.focused && (this.hotbarPick = {
            idx: FF,
            element: this.focused
          }, this.setFocus(vF))
        }
        focusKey() {
          return this.focused ? pj(this.focused) : null
        }
        handleDrop(FF, jF, pF) {
          const HF = (0, CF.j)("inventoryDrop");
          if (FF.wasPressed(HF)) {
            const FF = (oF = this.focusContext(pF)).holding ? {
              kind: "dz"
            } : "slot" === oF.kind && oF.slotHasItem && null !== oF.idx ? {
              kind: "slot",
              idx: oF.idx
            } : null;
            return void(FF && (this.dropFrom(FF, !1, pF), this.dropLatch.press(FF, this.focusKey(), jF, ZF.d[(0, gF.h)().tapHoldTime].dropStackMs), this.afterAction()))
          }
          var oF;
          const vF = this.dropLatch.update(FF.isHeld(HF), this.focusKey(), jF);
          vF && ((FF, jF, pF) => "dz" === FF.kind ? jF : !jF && pF(FF.idx))(vF, pF.isHolding(), pF.hasItemAt) && (this.dropFrom(vF, !0, pF), this.afterAction())
        }
        dropFrom(FF, jF, pF) {
          "dz" === FF.kind ? pF.dropHeld(jF, this.slotPoint()) : pF.dropSlot(FF.idx, jF)
        }
        slotPoint() {
          return this.pointer ? {
            clientX: this.pointer.x,
            clientY: this.pointer.y
          } : this.lastRect ? (FF => {
            const jF = tj(FF);
            return {
              clientX: jF.x,
              clientY: jF.y
            }
          })(this.lastRect) : {
            clientX: 0,
            clientY: 0
          }
        }
        runIntent(FF, jF, pF, HF) {
          const oF = jF.idx,
            vF = jF.actionElement;
          switch (vF && jp.has(FF) && (0, yF.w)(vF), FF) {
            case "slotPrimary":
              HF.primary(oF, this.slotPoint());
              break;
            case "slotSecondary":
              HF.secondary(oF, this.slotPoint());
              break;
            case "slotQuickMove":
              HF.quickMove(oF, this.slotPoint());
              break;
            case "hotbarPick":
              this.startHotbarPick(oF);
              break;
            case "pressPrimary":
            case "pressSecondary":
              this.startPress(jF.press, "pressPrimary" === FF ? "primary" : "secondary", pF);
              break;
            case "click":
              (0, GF.i)(vF, (0, GF.t)(vF));
              break;
            case "openKeyboard":
              (0, GF.L)(vF) && (0, GF.I)(vF);
              break;
            case "pressBack":
              jF.press.back();
              break;
            case "cancel":
              HF.cancel();
              break;
            case "close":
              return this.releasePress(), void HF.close()
          }
          this.afterAction()
        }
        startPress(FF, jF, pF) {
          this.releasePress(), FF.press(jF) && (this.activePress = {
            handlers: FF,
            button: pF,
            target: Mj(this.focused)
          })
        }
        releasePress() {
          var FF, jF, pF;
          null === (FF = this.activePress) || void 0 === FF || null === (jF = (pF = FF.handlers).release) || void 0 === jF || jF.call(pF), this.activePress = null
        }
        afterAction() {
          this.targets.invalidate(), this.hover.invalidate()
        }
        publishState(FF) {
          ((FF, jF) => {
            var pF, HF, oF, vF, WF, tF;
            return FF.showing === jF.showing && FF.kind === jF.kind && FF.holding === jF.holding && FF.slotHasItem === jF.slotHasItem && (null === (pF = FF.pressHints) || void 0 === pF ? void 0 : pF.primary) === (null === (HF = jF.pressHints) || void 0 === HF ? void 0 : HF.primary) && (null === (oF = FF.pressHints) || void 0 === oF ? void 0 : oF.secondary) === (null === (vF = jF.pressHints) || void 0 === vF ? void 0 : vF.secondary) && (null === (WF = FF.pressHints) || void 0 === WF ? void 0 : WF.back) === (null === (tF = jF.pressHints) || void 0 === tF ? void 0 : tF.back) && FF.hasCategories === jF.hasCategories && FF.hasList === jF.hasList && FF.openButtonCloses === jF.openButtonCloses && FF.steppingSlots === jF.steppingSlots && FF.hotbarPicking === jF.hotbarPicking && FF.quickMoveToHotbar === jF.quickMoveToHotbar && FF.dropStackHold === jF.dropStackHold
          })(FF, this.state) || (this.state = FF, zF.l.Hq(dj.e, FF))
        }
      },
      vp = ["pointermove", "pointerover", "pointerout", "mouseover", "mouseout"];
    var Wp = pF(10234),
      tp = pF(344),
      Kp = pF(1866),
      zp = pF(9745);
    const Cp = "[data-pad-secondary]",
      qp = FF => FF instanceof HTMLElement && (0, PF.o)(FF) && !(0, PF.u)(FF),
      gp = FF => {
        const jF = FF.querySelector(Cp);
        if (jF && qp(jF)) return jF;
        for (const oF of null !== (pF = null === (HF = FF.parentElement) || void 0 === HF ? void 0 : HF.children) && void 0 !== pF ? pF : []) {
          var pF, HF;
          if (oF !== FF && oF.matches(Cp) && qp(oF)) return oF
        }
        return null
      },
      ip = (FF, jF, pF, HF) => Math.max(0, Math.max(FF, pF) - Math.min(jF, HF)),
      lp = (FF, jF, pF, HF) => Math.max(0, Math.min(jF, HF) - Math.max(FF, pF)),
      sp = (FF, jF, pF) => {
        const HF = (FF.left + FF.right) / 2,
          oF = (FF.top + FF.bottom) / 2,
          vF = (jF.left + jF.right) / 2,
          WF = (jF.top + jF.bottom) / 2;
        if ("Left" === pF || "Right" === pF) {
          const tF = "Right" === pF ? 1 : -1;
          return {
            forwardGap: "Right" === pF ? jF.left - FF.right : FF.left - jF.right,
            centreForward: (vF - HF) * tF,
            sidewaysGap: ip(FF.top, FF.bottom, jF.top, jF.bottom),
            sidewaysOverlap: lp(FF.top, FF.bottom, jF.top, jF.bottom),
            centreSideways: Math.abs(WF - oF),
            startSideways: Math.abs(jF.top - FF.top),
            fromSidewaysSize: FF.bottom - FF.top,
            toSidewaysSize: jF.bottom - jF.top,
            toLength: jF.right - jF.left
          }
        }
        const tF = "Down" === pF ? 1 : -1;
        return {
          forwardGap: "Down" === pF ? jF.top - FF.bottom : FF.top - jF.bottom,
          centreForward: (WF - oF) * tF,
          sidewaysGap: ip(FF.left, FF.right, jF.left, jF.right),
          sidewaysOverlap: lp(FF.left, FF.right, jF.left, jF.right),
          centreSideways: Math.abs(vF - HF),
          startSideways: Math.abs(jF.left - FF.left),
          fromSidewaysSize: FF.right - FF.left,
          toSidewaysSize: jF.right - jF.left,
          toLength: jF.bottom - jF.top
        }
      },
      Zp = FF => FF.centreForward > .5 && FF.forwardGap >= -FF.toLength / 2,
      yp = FF => {
        const jF = FF.sidewaysOverlap > 0 ? 0 : 2 * FF.fromSidewaysSize,
          pF = FF.fromSidewaysSize > 1.5 * FF.toSidewaysSize ? FF.startSideways : FF.centreSideways;
        return Math.max(0, FF.forwardGap) + 3 * FF.sidewaysGap + jF + .1 * pF
      },
      Jp = (FF, jF) => lp(FF.top, FF.bottom, jF.top, jF.bottom) > 0 || jF.bottom - jF.top > jF.right - jF.left,
      Rp = (FF, jF, pF, HF, oF, vF) => {
        const WF = oF ? hp(FF, jF, pF, oF) : new Set,
          tF = Op(FF, jF, pF, WF);
        return tF < 0 && WF.size > 0 && vF ? Dp(FF, jF, pF, vF) : HF && tF >= 0 ? bp(FF, jF, pF, HF, tF, WF) : tF
      },
      Dp = (FF, jF, pF, HF) => {
        const oF = new Set,
          vF = Op(FF, jF, "Up", oF) >= 0,
          WF = Op(FF, jF, "Down", oF) >= 0,
          tF = new Set;
        return jF.forEach(((jF, pF) => {
          const oF = jF.top + jF.bottom < FF.top + FF.bottom;
          HF[pF] && !(oF ? vF : WF) || tF.add(pF)
        })), Op(FF, jF, pF, tF)
      },
      hp = (FF, jF, pF, HF) => {
        const oF = new Set;
        return "Left" !== pF && "Right" !== pF || jF.forEach(((jF, pF) => {
          HF[pF] && lp(FF.top, FF.bottom, jF.top, jF.bottom) <= 0 && oF.add(pF)
        })), oF
      },
      bp = (FF, jF, pF, HF, oF, vF) => {
        const WF = sp(FF, jF[oF], pF).forwardGap;
        let tF = oF,
          KF = HF[oF],
          zF = 1 / 0;
        return jF.forEach(((jF, CF) => {
          const qF = HF[CF];
          if (vF.has(CF) || qF < KF || qF === KF && tF === oF) return;
          const gF = sp(FF, jF, pF);
          if (!Zp(gF) || gF.forwardGap < 0 || gF.forwardGap >= WF) return;
          const iF = yp(gF);
          (qF > KF || iF < zF) && (tF = CF, KF = qF, zF = iF)
        })), tF
      },
      Op = (FF, jF, pF, HF) => {
        let oF = -1,
          vF = 1 / 0;
        if (jF.forEach(((jF, WF) => {
            const tF = ((FF, jF, pF) => {
              const HF = sp(FF, jF, pF);
              if (!Zp(HF)) return null;
              const oF = Math.max(0, HF.forwardGap);
              return HF.sidewaysOverlap <= 0 && HF.sidewaysGap > 2 * (oF + 1) ? null : yp(HF)
            })(FF, jF, pF);
            null !== tF && tF < vF && !HF.has(WF) && (vF = tF, oF = WF)
          })), oF < 0) return -1;
        const WF = jF[oF],
          tF = sp(FF, WF, pF).forwardGap;
        let KF = tF,
          zF = oF;
        return jF.forEach(((jF, vF) => {
          if (vF === oF || HF.has(vF) || !((FF, jF, pF) => {
              const HF = "Left" === pF || "Right" === pF,
                oF = HF ? lp(FF.top, FF.bottom, jF.top, jF.bottom) : lp(FF.left, FF.right, jF.left, jF.right),
                vF = HF ? Math.min(FF.bottom - FF.top, jF.bottom - jF.top) : Math.min(FF.right - FF.left, jF.right - jF.left);
              return oF > 0 && oF >= vF / 2
            })(jF, WF, pF)) return;
          const CF = sp(FF, jF, pF);
          Zp(CF) && CF.forwardGap + CF.toLength <= tF + 1 && CF.forwardGap < KF && (KF = CF.forwardGap, zF = vF)
        })), zF
      },
      Yp = (FF, jF) => {
        let pF = -1,
          HF = 1 / 0;
        return jF.forEach(((jF, oF) => {
          const vF = Math.max(jF.left - FF.x, 0, FF.x - jF.right),
            WF = Math.max(jF.top - FF.y, 0, FF.y - jF.bottom),
            tF = Math.hypot(vF, WF);
          tF < HF && (HF = tF, pF = oF)
        })), pF
      },
      Xp = (FF, jF) => {
        const pF = Math.min(FF.bottom - FF.top, jF.bottom - jF.top) / 2;
        return Math.abs(FF.top - jF.top) > pF ? FF.top - jF.top : FF.left - jF.left
      },
      Qp = FF => {
        let jF = -1;
        for (let pF = 0; pF < FF.length; pF++)(jF < 0 || Xp(FF[pF], FF[jF]) < 0) && (jF = pF);
        return jF
      };
    var mp = pF(1928),
      Ip = pF(10237),
      Mp = pF(10239);
    const Tp = FF => {
        if ("death" !== FF || "inGame" !== KF.e.get("gameState") || "off" === (0, gF.h)().quickChat || null === (0, mp.c)()) return !1;
        const jF = (0, CF.j)("chat");
        return jF !== (0, CF.j)("menuConfirm") && jF !== (0, CF.j)("menuBack")
      },
      Lp = new Ip.d;
    var xp = pF(5315),
      fp = pF(10248),
      ap = pF(10256);
    const Vp = FF => {
        let jF = null;
        for (const pF of FF.querySelectorAll("[data-pad-tabs]"))(0, PF.o)(pF) && (!jF || Number(pF.dataset.padTabs) < Number(jF.dataset.padTabs)) && (jF = pF);
        return jF
      },
      Ep = (FF, jF, pF, HF) => {
        FF.focusWhenFound((() => {
          const oF = FF.pickInitial(jF);
          if (oF && !pF.has(oF) && (null === HF || void 0 === HF || !HF.contains(oF))) return oF;
          const vF = ((FF, jF) => {
              const pF = jF => FF.getEnabledCandidates(jF).filter((FF => !FF.closest("[data-pad-tabs]")));
              for (const HF of (0, PF.g)(jF)) {
                const FF = pF(HF);
                if (FF.length > 0) return FF
              }
              return pF(jF)
            })(FF, jF).filter((FF => !pF.has(FF))),
            WF = Qp(vF.map((FF => FF.getBoundingClientRect())));
          return WF >= 0 ? vF[WF] : null
        }), 3e3)
      },
      dp = (FF, jF, pF, HF) => {
        var oF;
        const vF = ((FF, jF) => {
          if (0 === FF.length) return null;
          const pF = FF.findIndex((FF => "true" === FF.dataset.padSelected));
          return pF < 0 ? jF > 0 ? FF[0] : FF[FF.length - 1] : FF[(pF + jF + FF.length) % FF.length]
        })([...pF.querySelectorAll("[data-pad-tab]")].filter((FF => (0, PF.o)(FF) && !(0, PF.u)(FF))), HF);
        if (!vF) return;
        const WF = null !== (oF = null === FF || void 0 === FF ? void 0 : FF.getFocused()) && void 0 !== oF ? oF : null,
          tF = !(null === WF || void 0 === WF || !WF.isConnected) && pF.contains(WF),
          KF = FF && !tF ? new Set(FF.getEnabledCandidates(jF)) : null;
        (0, GF.b)(vF), FF && (KF ? Ep(FF, jF, KF, pF) : FF.setFocus(vF, {
          byUser: !0
        }))
      },
      np = FF => {
        var jF;
        const pF = fF(null !== (jF = mF(FF, "x")) && void 0 !== jF ? jF : FF),
          HF = (0, PF.d)(FF).filter((FF => !(0, PF.u)(FF))),
          oF = HF.filter((FF => aF(FF.getBoundingClientRect(), pF)));
        return (oF.length > 0 ? oF : HF).sort(((FF, jF) => Xp(FF.getBoundingClientRect(), jF.getBoundingClientRect())))
      },
      Bp = (FF, jF, pF) => {
        const HF = [...jF.querySelectorAll("[data-pad-row]")].filter(PF.o),
          oF = FF.getFocused(),
          vF = oF ? HF.findIndex((FF => FF.contains(oF))) : -1;
        let WF = 0,
          tF = pF > 0 ? 0 : HF.length - 1;
        if (vF >= 0 && oF) WF = Math.max(0, np(HF[vF]).indexOf(oF)), tF = vF + pF;
        else if (oF) {
          const FF = oF.getBoundingClientRect(),
            jF = HF.map((jF => {
              const HF = jF.getBoundingClientRect();
              return pF > 0 ? HF.top >= FF.top : HF.bottom <= FF.bottom
            }));
          tF = pF > 0 ? jF.indexOf(!0) : jF.lastIndexOf(!0)
        }
        for (let KF = tF; KF >= 0 && KF < HF.length; KF += pF) {
          const jF = np(HF[KF]);
          if (jF.length > 0) return void FF.setFocus(jF[Math.min(WF, jF.length - 1)], {
            byUser: !0
          })
        }
      },
      Ap = (FF, jF, pF) => {
        var HF, oF;
        const vF = null !== (HF = null === FF || void 0 === FF ? void 0 : FF.getFocused()) && void 0 !== HF ? HF : null,
          WF = null !== vF && void 0 !== vF && vF.closest("[data-pad-row]") ? "x" : "y",
          tF = null !== (oF = vF ? mF(vF, WF, jF) : null) && void 0 !== oF ? oF : MF(jF, WF);
        if (!tF) return;
        const KF = vF ? (0, GF.t)(vF) : null;
        if (xF(tF, WF, pF * ("y" === WF ? tF.clientHeight : tF.clientWidth) * .85), !FF || !KF) return;
        const zF = fF(tF),
          CF = FF.getEnabledCandidates(jF).filter((FF => tF.contains(FF) && aF(FF.getBoundingClientRect(), zF))),
          qF = Yp(KF, CF.map((FF => FF.getBoundingClientRect())));
        qF >= 0 && FF.setFocus(CF[qF], {
          scroll: !1,
          byUser: !0
        })
      };
    let Up = null;
    const ep = (FF, jF) => {
        var pF, HF;
        const oF = jF.querySelector("[data-pad-friends-column]"),
          vF = FF.getFocused();
        if (!oF || !vF || !oF.contains(vF)) return !1;
        const WF = FF.getEnabledCandidates(jF).filter((FF => !oF.contains(FF))),
          tF = Yp((0, GF.t)(vF), WF.map((FF => FF.getBoundingClientRect()))),
          KF = null === (pF = Up) || void 0 === pF ? void 0 : pF.deref();
        return FF.setFocus(null !== KF && void 0 !== KF && KF.isConnected ? KF : null !== (HF = WF[tF]) && void 0 !== HF ? HF : null, {
          byUser: !0
        }), !0
      },
      Gp = FF => {
        const jF = (0, CF.j)(FF);
        return (0, lF.H)(jF) || zp.q.some((FF => (0, CF.j)(FF) === jF)) ? null : jF
      },
      Sp = (FF, jF) => {
        const pF = Gp(jF);
        return null !== pF && FF.wasPressed(pF)
      },
      wp = function(FF, jF, pF) {
        let HF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const oF = (FF => {
            var jF, pF;
            return null !== (jF = null === (pF = Vp(FF)) || void 0 === pF ? void 0 : pF.querySelector("[data-pad-tab][data-pad-selected='true']")) && void 0 !== jF ? jF : null
          })(jF),
          vF = FF && oF ? new Set(FF.getEnabledCandidates(jF)) : null;
        (0, Wp.e)(), pF === tp.q.SETTINGS && (0, Kp.g)(KF.e.get("openEverythingMenuName")) ? KF.e.set({
          openEverythingMenuName: pF
        }) : (0, Kp.B)((0, ap.e)("padMenuShortcut"), pF, HF), FF && vF && oF && Ep(FF, jF, vF, oF.closest("[data-pad-tabs]"))
      },
      cp = FF => null !== FF.closest(".Dropdown-root") || null !== FF.querySelector(".Dropdown-root.is-open"),
      rp = FF => null !== (0, fp.d)() && "popup" !== FF.layer.kind && !Vp(FF.root) && !cp(FF.root),
      kp = (0, sF.d)(lF.$),
      Pp = (0, sF.d)(lF.$),
      Np = (FF, jF, pF) => {
        if (((FF, jF) => {
            const pF = (0, CF.j)("chat");
            return Tp(jF) && FF.isHeld(pF) ? "hold" === Lp.update(FF.wasPressed(pF), FF.isHeld(pF), performance.now(), ZF.d[(0, gF.h)().tapHoldTime].wheelMs) && (qF.d.consumeButton(pF), zF.l.Hq(Mp.l), !0) : (Lp.release(), !1)
          })(jF, pF.layer.kind)) return !0;
        const HF = pF.root;
        for (const [WF, tF] of [
            ["menuTabPrevious", -1],
            ["menuTabNext", 1]
          ])
          if (jF.wasPressed((0, CF.j)(WF))) {
            const jF = cp(HF) ? null : Vp(HF);
            if (jF) dp(FF, HF, jF, tF);
            else if (rp(pF)) {
              var oF;
              const jF = FF ? new Set(FF.getEnabledCandidates(HF)) : null;
              null !== (oF = (0, fp.d)()) && void 0 !== oF && oF(tF) && FF && jF && Ep(FF, HF, jF, null)
            } else FF && Bp(FF, HF, tF);
            return !0
          } for (const [WF, tF, KF] of [
            ["menuPageUp", -1, kp],
            ["menuPageDown", 1, Pp]
          ]) {
          const pF = (0, CF.j)(WF);
          if (jF.wasPressed(pF) && KF.reset(), KF.update(jF.isHeld(pF), performance.now())) return Ap(FF, HF, tF), !0
        }
        const vF = "popup" === pF.layer.kind;
        return Sp(jF, "pause") ? (vF || (0, Kp.m)() && "menu" !== pF.layer.kind || wp(FF, HF, (0, Kp.m)() ? tp.q.SETTINGS : (0, xp.d)()), !0) : !!Sp(jF, "leaderboard") && ("home" === pF.layer.kind ? (FF => {
          const jF = [...FF.querySelectorAll("[data-pad-notifications]")].find(PF.o);
          jF && (0, GF.b)(jF)
        })(HF) : vF || wp(FF, HF, tp.q.LOBBY_LEADERBOARD, "inGame" === KF.e.get("gameState")), !0)
      },
      FH = (FF, jF, pF) => {
        if (Np(FF, jF, pF)) return !0;
        const HF = "home" === pF.layer.kind;
        if (jF.wasPressed((0, CF.j)("menuSecondary"))) {
          const jF = FF.getFocused(),
            oF = jF ? gp(jF) : null;
          if (oF) return (0, GF.b)(oF), !0;
          if (HF) {
            const jF = pF.root.querySelector("[data-pad-search] input");
            return jF && (0, PF.s)(jF, pF.root) ? (FF.setFocus(jF, {
              byUser: !0
            }), (0, GF.b)(jF)) : KF.e.set({
              searchOpen: !0
            }), !0
          }
        }
        return !(!HF || !Sp(jF, "inventory")) && (((FF, jF) => {
          var pF, HF;
          const oF = jF.querySelector("[data-pad-friends-column]");
          if (!oF || !(0, PF.o)(oF)) return void(0, Kp.B)((0, ap.e)("padMenuShortcut"), tp.q.SOCIAL);
          if (ep(FF, jF)) return;
          const vF = null !== (pF = null === (HF = oF.querySelector("[data-pad-friends-start]")) || void 0 === HF ? void 0 : HF.getBoundingClientRect().top) && void 0 !== pF ? pF : -1 / 0,
            WF = FF.getEnabledCandidates(oF),
            tF = WF.filter((FF => FF.getBoundingClientRect().top >= vF)),
            KF = tF.length > 0 ? tF : WF,
            zF = Qp(KF.map((FF => FF.getBoundingClientRect())));
          FF.setFocus(zF >= 0 ? KF[zF] : null, {
            byUser: !0
          })
        })(FF, pF.root), !0)
      },
      jH = FF => {
        var jF, pF, HF;
        const oF = (0, GF.x)(FF);
        if (null !== oF) return oF;
        const vF = (null !== (jF = null !== (pF = null !== (HF = FF.getAttribute("aria-label")) && void 0 !== HF ? HF : FF.getAttribute("title")) && void 0 !== pF ? pF : FF.textContent) && void 0 !== jF ? jF : "").replace(/\s+/g, " ").trim();
        return vF ? `${FF.tagName}:${vF.slice(0,100)}` : null
      };
    class pH {
      constructor() {
        this.remembered = new Map, this.history = []
      }
      enter(FF) {
        const jF = this.history.indexOf(FF);
        if (jF >= 0) {
          for (const FF of this.history.splice(jF + 1)) this.remembered.delete(FF);
          return !0
        }
        return this.remembered.delete(FF), this.history.push(FF), this.history.length > 32 && this.forget(this.history[0]), !1
      }
      forget(FF) {
        this.remembered.delete(FF);
        const jF = this.history.indexOf(FF);
        jF >= 0 && this.history.splice(jF, 1)
      }
      remember(FF, jF, pF, HF) {
        const oF = jH(jF),
          vF = (0, GF.x)(jF),
          WF = null !== vF && ((FF, jF) => {
            let pF = 0;
            for (const HF of FF.querySelectorAll("[data-pad-key], [href]"))
              if ((HF.getAttribute("data-pad-key") === jF || HF.getAttribute("href") === jF) && (pF++, pF > 1)) return !0;
            return !1
          })(pF, vF) ? Math.max(0, this.twins(HF(), vF).indexOf(jF)) : 0;
        this.remembered.set(FF, {
          element: new WeakRef(jF),
          identity: oF,
          ordinal: WF
        })
      }
      has(FF) {
        return this.remembered.has(FF)
      }
      recall(FF, jF) {
        var pF, HF;
        const oF = this.remembered.get(FF);
        if (!oF) return null;
        const vF = oF.element.deref();
        if (vF && jF.includes(vF)) return vF;
        if (null === oF.identity) return null;
        const WF = this.twins(jF, oF.identity);
        return null !== (pF = null !== (HF = WF[oF.ordinal]) && void 0 !== HF ? HF : WF[0]) && void 0 !== pF ? pF : null
      }
      twins(FF, jF) {
        return FF.filter((FF => jH(FF) === jF))
      }
    }
    var HH = pF(1416);
    const oH = FF => {
        const jF = [];
        let pF = FF;
        for (; pF && pF !== document.body;) {
          const FF = getComputedStyle(pF).zIndex;
          "auto" !== FF && jF.push(Number(FF) || 0), pF = pF.parentElement
        }
        return jF.reverse()
      },
      vH = (FF, jF) => {
        const pF = ((FF, jF) => {
          const pF = Math.max(FF.length, jF.length);
          for (let vF = 0; vF < pF; vF++) {
            var HF, oF;
            const pF = (null !== (HF = FF[vF]) && void 0 !== HF ? HF : 0) - (null !== (oF = jF[vF]) && void 0 !== oF ? oF : 0);
            if (0 !== pF) return pF
          }
          return 0
        })(oH(FF), oH(jF));
        if (0 !== pF) return pF > 0;
        if (FF.contains(jF)) return !1;
        if (jF.contains(FF)) return !0;
        const HF = FF.compareDocumentPosition(jF);
        return !!(HF & Node.DOCUMENT_POSITION_PRECEDING) || !(HF & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      WH = (FF, jF) => {
        var pF;
        return null !== (pF = vH(FF.root, jF.root)) && void 0 !== pF ? pF : FF.order > jF.order
      },
      tH = (FF, jF) => jF.some((jF => !jF.contains(FF) && !FF.contains(jF) && !0 === vH(jF, FF)));
    let KH = null,
      zH = null,
      CH = -1;
    const qH = () => {
        var FF;
        const jF = null === (FF = document.timeline) || void 0 === FF ? void 0 : FF.currentTime,
          pF = "number" === typeof jF ? jF : null;
        if (null !== pF && pF === zH && CH === (0, HH.e)()) return KH;
        let HF = null;
        const oF = [],
          vF = [...document.querySelectorAll("[data-pad-covers]")].filter(PF.o);
        for (const WF of (0, HH.h)()) {
          const FF = WF.getRoot(),
            jF = !!FF && (0, PF.o)(FF) && !tH(FF, vF);
          if (WF.shown && !jF && oF.push(WF), WF.shown = jF, !FF || !jF) continue;
          const pF = {
            layer: WF,
            root: FF,
            order: WF.order
          };
          HF && !WH(pF, HF) || (HF = pF)
        }
        KH = HF, zH = pF, CH = (0, HH.e)();
        for (const WF of oF)(0, HH.i)(WF);
        return KH
      },
      gH = () => {
        const FF = qH();
        return !(null === FF || void 0 === FF || !FF.layer.close) && (FF.layer.close(), zH = null, !0)
      },
      iH = () => {
        var FF, jF;
        return null !== (FF = null === (jF = qH()) || void 0 === jF ? void 0 : jF.root) && void 0 !== FF ? FF : null
      },
      lH = FF => FF ? {
        ...FF,
        root: iH()
      } : null;
    let sH = null,
      ZH = null,
      yH = (0, gF.h)().menuNavigation,
      JH = null;
    const RH = new hF;
    let DH = null;
    zF.l.subscribe(gF.f, (() => {
      const FF = (0, gF.h)().menuNavigation;
      FF !== yH && (yH = FF, sH = null, ZH = null)
    }));
    const hH = () => {
        var FF;
        return null !== (FF = sH) && void 0 !== FF ? FF : (0, gF.h)().menuNavigation
      },
      bH = FF => {
        if (QH()) {
          if (JH = lH(FF), "hybrid" === hH()) return RH.lock(), void(ZH = ZH ? null : iH());
          sH = "focus" === hH() ? "cursor" : "focus"
        }
      },
      OH = () => {
        const FF = JH;
        return JH = null, FF
      };
    let YH = {
      root: null,
      firstSeenMs: -1 / 0,
      atMs: -1 / 0,
      has: !1
    };
    const XH = function(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const pF = YH.root === FF,
          HF = pF ? YH.firstSeenMs : jF,
          oF = YH.has || jF - HF > 1e3;
        return (!pF || !oF || jF - YH.atMs > 250) && (YH = {
          root: FF,
          firstSeenMs: HF,
          atMs: jF,
          has: (0, PF.j)(FF)
        }), YH.has
      },
      QH = () => {
        const FF = iH();
        return null !== FF && XH(FF)
      },
      mH = () => {
        const FF = qH();
        return ZH && (null === FF || void 0 === FF ? void 0 : FF.root) !== ZH && (ZH = null), (FF => {
          let {
            mode: jF,
            hasLayer: pF,
            hasCandidates: HF,
            hybridCursorEngaged: oF
          } = FF;
          return pF ? "cursor" !== jF && HF() ? "hybrid" === jF && oF ? "cursor" : "focus" : "cursor" : null
        })({
          mode: hH(),
          hasLayer: null !== FF,
          hasCandidates: () => null !== FF && XH(FF.root),
          hybridCursorEngaged: null !== ZH
        })
      },
      IH = () => "hybrid" === hH() && QH(),
      MH = "pad-focused";
    var TH = pF(5705),
      LH = pF(6299);
    const xH = "[data-pad-destructive]",
      fH = `${xH}, [data-pad-back]`,
      aH = FF => ({
        rect: FF.getBoundingClientRect(),
        destructive: FF.matches(xH),
        closes: null !== FF.closest("[data-pad-close-button]"),
        unavailable: FF.matches("[data-pad-unavailable]")
      }),
      VH = FF => {
        let {
          destructive: jF,
          closes: pF,
          unavailable: HF
        } = FF;
        return jF ? pF ? 2 : 3 : HF ? 1 : 0
      },
      EH = FF => {
        let jF = -1;
        for (let pF = 0; pF < FF.length; pF++) {
          if (jF < 0) {
            jF = pF;
            continue
          }
          const HF = FF[pF],
            oF = FF[jF];
          VH(HF) === VH(oF) ? Xp(HF.rect, oF.rect) < 0 && (jF = pF) : VH(HF) < VH(oF) && (jF = pF)
        }
        return jF
      },
      dH = "[data-pad-tabs]",
      nH = "[data-pad-tab]",
      BH = (FF, jF) => {
        const pF = FF.querySelector(`${nH}[data-pad-selected='true']`);
        return pF && jF.includes(pF) ? pF : null
      },
      AH = (FF, jF) => {
        let pF = jF;
        for (let HF = jF.parentElement; HF && !HF.contains(FF); HF = HF.parentElement) pF = HF;
        return pF
      };
    class UH {
      constructor() {
        this.contentReturn = null
      }
      redirect(FF, jF, pF, HF) {
        var oF, vF;
        const WF = FF.closest(dH),
          tF = jF.closest(dH);
        var KF;
        if (tF && tF !== WF) return WF || (this.contentReturn = new WeakRef(FF)), null !== (KF = BH(tF, pF)) && void 0 !== KF ? KF : jF;
        if (!WF || tF) return jF;
        const zF = AH(FF, jF),
          CF = null === (oF = this.contentReturn) || void 0 === oF ? void 0 : oF.deref();
        return CF && zF.contains(CF) && pF.includes(CF) ? CF : null !== (vF = this.pickRegionStart(zF, mF(jF, "y", HF), pF)) && void 0 !== vF ? vF : jF
      }
      findTabContent(FF, jF, pF) {
        const HF = FF.closest(dH);
        if (!HF || !FF.matches(nH) || HF.contains(jF)) return null;
        const oF = jF.closest(dH);
        if (oF && Number(oF.dataset.padTabs) <= Number(HF.dataset.padTabs)) return null;
        const vF = AH(FF, jF);
        return pF.some((FF => vF.contains(FF) && !FF.closest(fH))) || !jF.closest(fH) ? vF : null
      }
      pickContentStart(FF, jF, pF) {
        return this.contentReturn = null, this.pickRegionStart(FF, mF(FF, "y", pF), jF)
      }
      pickReplacedContentStart(FF, jF, pF, HF) {
        if (!jF.contains(FF)) return null;
        const oF = AH(jF, FF),
          vF = pF.filter((FF => jF.contains(FF) && !oF.contains(FF) && !FF.closest(fH)));
        return 0 === vF.length ? null : (this.contentReturn = null, this.pickRegionStart(jF, mF(vF[0], "y", HF), vF))
      }
      backToStrip(FF, jF, pF) {
        if (FF.closest(dH)) return null;
        const HF = Vp(pF);
        for (const oF of pF.querySelectorAll(dH)) {
          if (Number(oF.dataset.padTabs) <= 1 || oF === HF) continue;
          const vF = BH(oF, jF),
            WF = vF ? AH(FF, oF).parentElement : null;
          if (vF && WF && WF !== pF && pF.contains(WF)) return this.contentReturn = new WeakRef(FF), vF
        }
        return null
      }
      pickRegionStart(FF, jF, pF) {
        const HF = fF(jF),
          oF = FF => {
            const jF = pF.filter((jF => FF.contains(jF) && !jF.closest(dH) && aF(jF.getBoundingClientRect(), HF))),
              oF = EH(jF.map(aH));
            return oF >= 0 ? jF[oF] : null
          };
        for (const vF of (0, PF.g)(FF)) {
          const FF = oF(vF);
          if (FF) return FF
        }
        for (const vF of FF.querySelectorAll(dH)) {
          const FF = BH(vF, pF);
          if (FF) return FF
        }
        return oF(FF)
      }
    }
    const eH = "[data-pad-default-focus], .Dropdown-option.is-selected",
      GH = ".Dropdown-root.is-open > .Dropdown-menu",
      SH = "[data-pad-no-step-in]",
      wH = "[data-pad-tabs]",
      cH = "[data-pad-press-area]",
      uH = FF => {
        let jF = FF;
        for (let pF = 0; jF && pF <= 4; pF++, jF = jF.parentElement) {
          const pF = jF.querySelector(".CircleInfo");
          if (pF) return jF === FF || jF.querySelectorAll(PF.c).length <= 1 ? pF : null;
          if (jF !== FF && jF.querySelectorAll(PF.c).length > 1) return null
        }
        return null
      },
      rH = (FF, jF, pF) => {
        (0, GF.j)(FF, jF, pF);
        const HF = null !== FF && void 0 !== FF && FF.isConnected ? uH(FF) : null,
          oF = uH(jF);
        HF !== oF && (0, GF.j)(HF, oF, oF ? (0, GF.t)(oF) : pF, {
          leaveBelow: FF,
          enterBelow: jF
        })
      },
      kH = FF => FF.getBoundingClientRect(),
      PH = (FF, jF, pF) => {
        const HF = new Set(pF);
        for (let oF = FF; oF; oF = oF === jF ? null : oF.parentElement)
          if (HF.has(oF)) return oF;
        return null
      },
      NH = (FF, jF) => !FF.root || FF.root === jF || jF.matches(GH) && FF.root.contains(jF);
    const Fo = new class {
      constructor() {
        this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new pH, this.tabStripNav = new UH, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepeatKey = null, this.confirmRepeated = !1, this.confirmRepeat = (0, sF.d)(lF.u), this.dpadRepeats = new Map(lF.D.map((FF => [FF, (0, sF.d)(lF.F)]))), this.stickRepeat = new lF.c((0, sF.d)(lF.fb)), this.lastRefocusCheckMs = -1 / 0, this.enteredLayerAtMs = 0, this.lastFocusedCentre = null, this.lastActivatedKey = null, this.lastActivated = null, this.lastActivatedAtMs = -1 / 0, this.pendingFocus = null, this.tabOpenWait = null, this.retryMove = null, this.scrollRemainder = {
          x: 0,
          y: 0
        }, this.wasActive = !1, this.layerKind = null, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.listeners = new Set, this.dropdownLayers = new WeakMap, this.dropdownLayerCounter = 0
      }
      install() {
        const FF = qF.d.register({
            name: "focus",
            isActive: () => (0, iF.i)() && "focus" === mH(),
            onFrame: FF => {
              this.onFrame(FF)
            },
            onDeactivate: () => {
              this.deactivate()
            },
            wakePressActs: FF => (0, qF.g)(FF) || FF === (0, CF.j)("menuConfirm") && (0, GF.F)((0, iF.b)())
          }),
          jF = (0, HH.l)((FF => {
            const jF = (0, HH.p)(FF);
            null === FF.memoryKey && this.memory.forget(jF), jF === this.layerKey && (this.layerKey = null)
          }));
        let pF = -1 / 0;
        const HF = WF.c.onFrame((FF => {
            (0, iF.i)() || FF.timestampMs - pF < 100 || (pF = FF.timestampMs, qH())
          })),
          oF = FF => {
            FF.isTrusted && FF.target instanceof Element && WF.c.getActivePad() && this.noteChosenStop(FF.target)
          };
        return document.addEventListener("click", oF, !0), () => {
          FF(), jF(), HF(), document.removeEventListener("click", oF, !0), this.deactivate()
        }
      }
      noteChosenStop(FF) {
        var jF, pF;
        const HF = qH();
        if (!HF || !HF.root.contains(FF)) return;
        const oF = null !== (jF = null === (pF = FF.closest(".Dropdown-root")) || void 0 === pF ? void 0 : pF.querySelector(".Dropdown-control")) && void 0 !== jF ? jF : FF,
          vF = PH(oF, HF.root, this.getEnabledCandidates(HF.root));
        if (!vF) return;
        const WF = (0, HH.p)(HF.layer);
        WF === this.layerKey && HF.root === this.layerRoot || this.beginLayer(HF, WF), this.wasActive ? this.setFocus(vF, {
          scroll: !1,
          byUser: !0
        }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = vF, this.lastFocusedCentre = (0, GF.t)(vF), this.rememberFocus(vF), this.notify())
      }
      getFocused() {
        return this.focused
      }
      isActive() {
        return this.wasActive
      }
      onChange(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
      notify() {
        for (const FF of this.listeners) FF()
      }
      deactivate() {
        var FF;
        if (this.wasActive) {
          this.wasActive = !1, this.layerKind = null, this.confirmPressedOn = null, this.retryMove = null, this.pendingFocus = null;
          for (const FF of this.dpadRepeats.values()) FF.reset();
          this.stickRepeat.reset(), null !== (FF = this.focused) && void 0 !== FF && FF.isConnected && rH(this.focused, null, (0, GF.t)(this.focused)), this.notify()
        }
      }
      setFocus(FF) {
        var jF;
        let {
          scroll: pF = !0,
          byUser: HF = !1
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (HF && (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1), FF === this.focused) return;
        const oF = null !== (jF = this.focused) && void 0 !== jF && jF.isConnected ? this.focused : null;
        if (this.focused = FF, FF) {
          pF && (FF.classList.add(MH), FF.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: "instant"
          })), HF && ((FF, jF) => {
            const pF = jF.closest("[data-pad-friends-column]");
            pF && FF && !pF.contains(FF) && (Up = new WeakRef(FF))
          })(oF, FF);
          const jF = (0, GF.t)(FF);
          this.lastFocusedCentre = jF, this.movedInLayer && this.rememberFocus(FF), rH(oF, FF, jF), "false" === FF.getAttribute("aria-pressed") && FF.closest("[data-pad-select-on-focus]") && (0, GF.b)(FF)
        } else oF && rH(oF, null, (0, GF.t)(oF));
        this.notify()
      }
      rememberFocus(FF) {
        const jF = this.layerRoot;
        this.layerKey && jF && this.memory.remember(this.layerKey, FF, jF, (() => this.getEnabledCandidates(jF)))
      }
      noteCursorActivation(FF) {
        const jF = qH();
        if (!jF || !jF.root.contains(FF)) return;
        const pF = this.getEnabledCandidates(jF.root),
          HF = new Set(pF);
        let oF = FF;
        for (; oF && !HF.has(oF);) oF = oF === jF.root ? null : oF.parentElement;
        if (!(oF instanceof HTMLElement)) return;
        const vF = (0, HH.p)(jF.layer);
        this.memory.enter(vF), this.memory.remember(vF, oF, jF.root, (() => pF))
      }
      notePageEnteredByCursor(FF) {
        return this.memory.enter(FF)
      }
      recallStop(FF, jF) {
        return this.findRemembered(FF, jF)
      }
      focusWhenFound(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500,
          pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.pendingFocus = {
          find: FF,
          untilMs: performance.now() + jF,
          holdWhile: pF
        }
      }
      getEnabledCandidates(FF) {
        return (0, PF.d)(FF).filter((FF => !(0, PF.u)(FF)))
      }
      onFrame(FF) {
        var jF;
        const pF = qH();
        if (!pF) return;
        const HF = null !== (jF = this.findOpenDropdown(pF)) && void 0 !== jF ? jF : pF,
          oF = performance.now(),
          vF = (0, HH.p)(HF.layer);
        if (vF !== this.layerKey || HF.root !== this.layerRoot) {
          const jF = this.focused;
          if (null !== this.layerKey && HF.root === this.layerRoot && jF && (0, PF.s)(jF, HF.root)) this.continueLayer(vF, jF), this.wasActive || this.resume(HF.root, oF);
          else {
            const jF = !this.wasActive && !FF.wokeDevice,
              WF = "death" === this.layerKind || jF,
              tF = this.enterLayer(HF, vF);
            "popup" !== HF.layer.kind || HF !== pF || tF ? "menu" === HF.layer.kind && WF && "inGame" === KF.e.get("gameState") && !(0, Wp.h)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = oF + TH.b) : (this.pressGuardExtends = jF, this.pressGuardUntilMs = oF + (jF ? TH.b : WF ? 500 : 250))
          }
        } else this.wasActive || this.resume(HF.root, oF);
        if (this.layerKind = HF.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), FF.wokeDevice && this.focusPointedStop(HF.root), this.validateFocus(HF, oF), oF < this.pressGuardUntilMs && this.pressGuardExtends && (FF.wasPressed((0, CF.j)("menuConfirm")) || FF.wasPressed((0, CF.j)("menuBack"))) && (this.pressGuardUntilMs = oF + TH.b), oF >= this.pressGuardUntilMs && this.handleButtons(FF, HF)) return;
        const WF = "hybrid" === hH();
        if (WF && (FF => {
            const jF = iH();
            return jF !== DH && (DH = jF, RH.lock()), RH.update(FF, (0, gF.h)().moveDeadzone)
          })(FF.leftStick)) return tF = this.getHandoff(), JH = lH(tF), ZH = iH(), void qF.d.handOffHeldInput();
        var tF;
        this.handleDirections(FF, HF, oF, !WF), this.handleScroll(FF, HF)
      }
      findOpenDropdown(FF) {
        const jF = FF.root.querySelector(GH);
        if (!jF || !(0, PF.o)(jF)) return null;
        let pF = this.dropdownLayers.get(jF);
        return pF || (this.dropdownLayerCounter++, pF = {
          id: `dropdown-${this.dropdownLayerCounter}`,
          kind: FF.layer.kind,
          getRoot: () => jF,
          close: () => {
            (0, GF.f)(jF)
          },
          memoryKey: null
        }, this.dropdownLayers.set(jF, pF)), {
          layer: pF,
          root: jF,
          order: FF.order
        }
      }
      focusPointedStop(FF) {
        const jF = (0, iF.b)(),
          pF = jF ? document.elementFromPoint(jF.x, jF.y) : null;
        if (!pF || !FF.contains(pF)) return;
        const HF = PH(pF, FF, this.getEnabledCandidates(FF));
        HF && this.setFocus(HF, {
          scroll: !1,
          byUser: !0
        })
      }
      enterLayer(FF, jF) {
        const pF = this.beginLayer(FF, jF),
          HF = OH();
        return HF && NH(HF, FF.root) ? (this.takeOver(FF.root, HF, this.enteredLayerAtMs), pF) : (this.restoreLayerFocus(FF.root, pF), pF)
      }
      beginLayer(FF, jF) {
        return this.layerKey = jF, this.layerRoot = FF.root, this.lastActivatedKey = null, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoreOnFocusLoss = !1, this.retryMove = null, this.pendingFocus = null, this.confirmPressedOn = null, this.lastRefocusCheckMs = -1 / 0, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.enteredLayerAtMs = performance.now(), this.lastFocusedCentre = null, this.memory.enter(jF)
      }
      restoreLayerFocus(FF, jF) {
        const pF = jF && this.layerKey ? this.findRemembered(FF, this.layerKey) : null;
        this.restoredFromMemory = null !== pF, this.setFocus(null !== pF && void 0 !== pF ? pF : this.pickInitial(FF, {
          waitForContent: !0
        }))
      }
      continueLayer(FF, jF) {
        this.layerKey = FF;
        const pF = this.memory.enter(FF);
        this.restoreOnFocusLoss = pF, this.movedInLayer && !pF && this.rememberFocus(jF)
      }
      resume(FF, jF) {
        var pF;
        const HF = OH();
        HF && NH(HF, FF) ? this.takeOver(FF, HF, jF) : null !== (pF = this.focused) && void 0 !== pF && pF.isConnected && rH(null, this.focused, (0, GF.t)(this.focused))
      }
      pickPreferred(FF) {
        var jF;
        return null !== (jF = this.layerKey ? this.findRemembered(FF, this.layerKey) : null) && void 0 !== jF ? jF : this.pickInitial(FF, {
          waitForContent: !0
        })
      }
      findRemembered(FF, jF) {
        return this.memory.has(jF) ? this.memory.recall(jF, this.getEnabledCandidates(FF)) : null
      }
      getHandoff() {
        var FF, jF, pF;
        const HF = null !== (FF = this.focused) && void 0 !== FF && FF.isConnected ? this.focused : null,
          oF = null !== (jF = this.layerRoot) && void 0 !== jF && jF.isConnected ? this.layerRoot : null;
        return {
          point: HF ? (0, GF.t)(HF) : null !== (pF = this.lastFocusedCentre) && void 0 !== pF ? pF : this.getLayerStartPoint(oF),
          element: HF,
          direction: null
        }
      }
      getLayerStartPoint(FF) {
        if (!FF) return {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2
        };
        const jF = this.pickInitial(FF, {
          includeDisabled: !0
        });
        return (0, GF.t)(null !== jF && void 0 !== jF ? jF : FF)
      }
      takeOver(FF, jF, pF) {
        const {
          element: HF,
          direction: oF,
          point: vF
        } = jF, WF = HF instanceof HTMLElement && (0, PF.s)(HF, FF) ? HF : null;
        if (!oF) {
          const jF = this.focused;
          return WF ? this.setFocus(WF, {
            scroll: !1,
            byUser: !0
          }) : this.focusNearest(FF, vF), void(this.focused && this.focused === jF && this.focused.isConnected && rH(null, this.focused, (0, GF.t)(this.focused)))
        }
        if (this.dpadRepeats.get(oF).update(!0, pF), WF) return this.setFocus(WF, {
          scroll: !1,
          byUser: !0
        }), void this.move(FF, oF, pF, !0);
        const tF = this.getEnabledCandidates(FF),
          KF = tF.map(kH),
          zF = Rp(new DOMRect(vF.x, vF.y, 0, 0), KF, oF),
          CF = zF >= 0 ? zF : Yp(vF, KF);
        this.setFocus(CF >= 0 ? tF[CF] : this.pickInitial(FF), {
          byUser: !0
        })
      }
      focusNearest(FF, jF) {
        const pF = this.getEnabledCandidates(FF),
          HF = Yp(jF, pF.map(kH));
        this.setFocus(HF >= 0 ? pF[HF] : this.pickInitial(FF), {
          byUser: !0
        })
      }
      pickDefault(FF) {
        let {
          includeDisabled: jF = !1,
          exclude: pF = null
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const HF = [...FF.querySelectorAll(eH)].filter((HF => (null === pF || void 0 === pF || !pF.has(HF)) && (jF ? (0, PF.w)(HF, FF) : (0, PF.s)(HF, FF)))),
          oF = EH(HF.map(aH));
        return oF >= 0 ? HF[oF] : null
      }
      pickNewAreaStart(FF, jF) {
        const pF = [...FF.querySelectorAll(cH)].filter(PF.o);
        for (const HF of [...(0, PF.g)(FF), ...pF]) {
          if (jF.has(HF)) continue;
          const FF = this.getEnabledCandidates(HF),
            pF = EH(FF.map(aH));
          if (pF >= 0) return FF[pF]
        }
        return null
      }
      pickInitial(FF) {
        let {
          includeDisabled: jF = !1,
          waitForContent: pF = !1,
          enteredAtMs: HF = this.enteredLayerAtMs
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const oF = this.pickDefault(FF, {
          includeDisabled: jF
        });
        if (oF) return oF;
        const vF = FF => jF ? (0, PF.d)(FF) : this.getEnabledCandidates(FF);
        let WF = [];
        for (const gF of (0, PF.g)(FF))
          if (WF = vF(gF), WF.length > 0) break;
        if (0 === WF.length) {
          if (pF && performance.now() - HF < 1e4 && (0, PF.m)(FF)) return null;
          WF = vF(FF)
        }
        const tF = WF.map(kH),
          KF = fF(null),
          zF = WF.filter(((FF, jF) => aF(tF[jF], KF))),
          CF = zF.length > 0 ? zF : WF,
          qF = EH(CF.map(aH));
        return qF >= 0 ? CF[qF] : null
      }
      validateFocus(FF, jF) {
        if (this.pendingFocus) {
          var pF, HF;
          const oF = this.pendingFocus.find();
          if (oF && (0, PF.s)(oF, FF.root)) return this.pendingFocus = null, void this.setFocus(oF, {
            byUser: !0
          });
          jF > this.pendingFocus.untilMs && (null === (pF = (HF = this.pendingFocus).holdWhile) || void 0 === pF || !pF.call(HF)) && (this.pendingFocus = null)
        }
        const oF = this.focused,
          vF = !!oF && (0, PF.s)(oF, FF.root);
        if (!(!vF && oF && oF === this.lastActivated && jF - this.lastActivatedAtMs < 5e3 && FF.root.contains(oF) && (0, PF.o)(oF) && (0, PF.u)(oF))) {
          if (!vF && this.restoreOnFocusLoss && this.layerKey) return this.restoreOnFocusLoss = !1, this.movedInLayer = !1, this.scrolledInLayer = !1, this.enteredLayerAtMs = jF, void this.restoreLayerFocus(FF.root, !0);
          if ((!vF || !this.movedInLayer && !this.scrolledInLayer) && !(jF - this.lastRefocusCheckMs < (vF ? 200 : 50)))
            if (this.lastRefocusCheckMs = jF, vF) {
              const pF = jF - this.enteredLayerAtMs < 15e3 ? this.pickPreferred(FF.root) : null,
                HF = null !== pF && void 0 !== pF ? pF : this.restoredFromMemory ? null : this.pickDefault(FF.root);
              HF && HF !== oF && this.setFocus(HF)
            } else {
              if (this.lastFocusedCentre && this.movedInLayer) {
                const jF = this.pendingFocus;
                return this.focusNearest(FF.root, this.lastFocusedCentre), void(this.pendingFocus = jF)
              }
              this.setFocus(this.pickPreferred(FF.root))
            }
        }
      }
      handleButtons(FF, jF) {
        if (FF.wasPressed((0, CF.j)("menuToggleCursor"))) return bH(this.getHandoff()), !0;
        if (FF.wasPressed((0, CF.j)("menuBack"))) {
          const FF = (0, GF.f)(jF.root);
          return FF ? this.setFocus(FF, {
            byUser: !0
          }) : ep(this, jF.root) || ((0, GF.c)(jF.root) ? this.returnToOpener(jF.root) : this.backToStrip(jF.root) || gH()), !0
        }
        const pF = (0, CF.j)("menuConfirm");
        var HF, oF;
        FF.wasPressed(pF) && (this.confirmPressedOn = this.focused, this.confirmRepeatKey = null !== (HF = null === (oF = this.focused) || void 0 === oF ? void 0 : oF.getAttribute("data-pad-repeat")) && void 0 !== HF ? HF : null, this.confirmRepeated = FF.wokeDevice, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now()));
        if (FF.wasReleased(pF)) {
          const FF = this.confirmPressedOn;
          if (this.confirmPressedOn = null, FF && !this.confirmRepeated && FF === this.focused && FF.isConnected && !(0, PF.u)(FF)) {
            const pF = FF.matches("[data-pad-tab]") ? FF.closest(wH) : null;
            pF ? this.enterTab(FF, pF, jF.root, performance.now()) : this.activate(FF)
          }
          return !0
        }
        return this.repeatConfirm(FF, pF), FH(this, FF, jF)
      }
      repeatConfirm(FF, jF) {
        const pF = this.confirmPressedOn;
        pF && null !== this.confirmRepeatKey && FF.isHeld(jF) && (pF === this.focused && pF.isConnected && !(0, PF.u)(pF) && pF.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? pF.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.confirmRepeated = !0, this.activate(pF)) : this.confirmRepeatKey = null)
      }
      backToStrip(FF) {
        const jF = this.focused;
        if (!(0, gF.h)().menuBackToCategories) return !1;
        const pF = null !== jF && void 0 !== jF && jF.isConnected ? this.tabStripNav.backToStrip(jF, this.getEnabledCandidates(FF), FF) : null;
        return pF && this.setFocus(pF, {
          byUser: !0
        }), null !== pF
      }
      returnToOpener(FF) {
        const jF = this.lastActivatedKey;
        jF && (this.lastActivatedKey = null, this.focusWhenFound((() => {
          var pF;
          return null !== (pF = this.getEnabledCandidates(FF).find((FF => (0, GF.x)(FF) === jF))) && void 0 !== pF ? pF : null
        })))
      }
      activate(FF) {
        var jF;
        if ((0, LH.e)(FF) || (0, GF.B)(FF)) return;
        this.lastActivatedKey = null !== (jF = (0, GF.x)(FF)) && void 0 !== jF ? jF : this.lastActivatedKey, this.lastActivated = FF, this.lastActivatedAtMs = performance.now(), this.rememberFocus(FF);
        const pF = this.layerRoot;
        if (pF) {
          const jF = new Set(pF.querySelectorAll(eH)),
            HF = new Set(pF.querySelectorAll(`[data-pad-initial-area], ${cH}`)),
            oF = this.lastActivatedAtMs;
          this.focusWhenFound((() => {
            var oF;
            return (0, PF.s)(FF, pF) ? null : null !== (oF = this.pickDefault(pF, {
              exclude: jF
            })) && void 0 !== oF ? oF : this.pickNewAreaStart(pF, HF)
          }), 5e3, (() => FF.isConnected && (0, PF.u)(FF) && performance.now() - oF < 6e4))
        }(0, GF.b)(FF), (0, GF.d)(FF)
      }
      handleDirections(FF, jF, pF, HF) {
        const oF = Tp(jF.layer.kind) ? (0, CF.j)("chat") : null;
        for (const tF of lF.D) {
          this.dpadRepeats.get(tF).update(FF.isHeld(tF), pF) && (tF !== oF || FF.wasPressed(tF)) && this.move(jF.root, tF, pF, !0)
        }
        const vF = HF ? (0, lF.i)(FF.leftStick, (0, gF.h)().moveDeadzone) : {
            x: 0,
            y: 0
          },
          WF = this.stickRepeat.update((0, lF.ib)(vF), pF);
        if (WF && this.move(jF.root, WF, pF, !0), this.retryMove && pF >= this.retryMove.atMs) {
          const {
            direction: FF
          } = this.retryMove;
          this.retryMove = null, this.move(jF.root, FF, pF, !1)
        }
      }
      move(FF, jF, pF, HF) {
        var oF;
        let vF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.pendingFocus && this.pendingFocus === (null === (oF = this.tabOpenWait) || void 0 === oF ? void 0 : oF.wait) && jF === this.tabOpenWait.direction) return;
        this.pendingFocus = null;
        const WF = this.focused;
        if (!WF || !WF.isConnected) {
          const jF = this.pickInitial(FF);
          return void(jF && this.setFocus(jF, {
            byUser: !0
          }))
        }
        const tF = "Left" === jF || "Right" === jF,
          KF = tF ? (0, LH.e)(WF) : null;
        if (KF) return void KF.adjust("Left" === jF ? -1 : 1);
        const zF = FF => null !== FF.closest("[data-pad-friends-column]"),
          CF = zF(WF),
          qF = kH(WF),
          gF = tF || WF.closest(wH) ? null : (FF => {
            const jF = new Map;
            return pF => {
              const HF = pF.closest(wH);
              if (!HF) return !1;
              let oF = jF.get(HF);
              if (void 0 === oF) {
                const pF = kH(HF);
                oF = Jp(FF, pF) && (pF.right <= FF.left || pF.left >= FF.right), jF.set(HF, oF)
              }
              return oF
            }
          })(qF),
          iF = null !== WF.closest(SH),
          lF = this.getEnabledCandidates(FF).filter((FF => FF !== WF && (tF || zF(FF) === CF) && !(null !== gF && void 0 !== gF && gF(FF)) && (iF || !FF.closest(SH)))),
          sF = lF.map(kH),
          ZF = mF(WF, "y", FF),
          yF = fF(ZF);
        if (!vF && !aF(qF, yF)) {
          const FF = lF.filter(((FF, jF) => aF(sF[jF], yF)));
          if (FF.length > 0) {
            const jF = {
              x: yF.left + yF.width / 2,
              y: yF.top + yF.height / 2
            };
            return void this.setFocus(FF[Yp(jF, FF.map(kH))], {
              byUser: !0
            })
          }
        }
        const JF = tF ? ((FF, jF, pF) => {
            const HF = kH(FF),
              oF = FF.closest(wH),
              vF = oF ? kH(oF) : null;
            return jF.map(((jF, WF) => {
              const tF = pF[WF];
              if (tF.bottom > HF.top && tF.top < HF.bottom) return !0;
              const KF = jF.closest(wH);
              if (oF && vF) return KF !== oF && (null !== KF || tF.bottom <= vF.top || tF.top >= vF.bottom);
              if (KF) return !Jp(HF, kH(KF));
              let zF = FF;
              for (let pF = FF.parentElement; pF && !pF.contains(jF); pF = pF.parentElement) zF = pF;
              const CF = kH(zF);
              return tF.right > CF.left && tF.left < CF.right
            }))
          })(WF, lF, sF) : void 0,
          RF = tF && !WF.closest(wH) ? (FF => FF.map((FF => !FF.closest(fH))))(lF) : void 0,
          DF = ((FF, jF) => {
            const pF = [];
            for (let oF = FF; oF; oF = oF.parentElement) pF.push(oF);
            const HF = new Map;
            return pF.forEach(((FF, jF) => {
              HF.set(FF, pF.length - 1 - jF)
            })), jF.map((FF => {
              for (let jF = FF; jF; jF = jF.parentElement) {
                const FF = HF.get(jF);
                if (void 0 !== FF) return FF
              }
              return -1
            }))
          })(WF, lF),
          hF = tF ? "x" : "y",
          bF = mF(WF, hF, FF);
        let OF = Rp(qF, sF, jF, DF, JF, RF);
        if (OF >= 0 && bF && !bF.contains(lF[OF])) {
          const FF = lF.flatMap(((FF, jF) => bF.contains(FF) ? [jF] : [])),
            pF = jF => jF && FF.map((FF => jF[FF])),
            HF = Rp(qF, FF.map((FF => sF[FF])), jF, FF.map((FF => DF[FF])), pF(JF), pF(RF));
          OF = HF >= 0 ? FF[HF] : OF
        }
        if (OF >= 0) return void this.moveTo(WF, lF[OF], lF, FF, jF, vF);
        if (!HF) return;
        const YF = "Right" === jF || "Down" === jF ? 1 : -1;
        if (bF && LF(bF, hF, YF)) {
          const FF = "y" === hF ? bF.clientHeight : bF.clientWidth;
          xF(bF, hF, YF * FF * .5), this.retryMove = {
            direction: jF,
            atMs: pF + 80
          }
        }
      }
      moveTo(FF, jF, pF, HF, oF, vF) {
        const WF = this.tabStripNav.findTabContent(FF, jF, pF);
        WF && "true" !== FF.dataset.padSelected ? this.openTab(FF, WF, HF, oF) : vF && !WF || this.setFocus(this.tabStripNav.redirect(FF, jF, pF, HF), {
          byUser: !0
        })
      }
      openTab(FF, jF, pF, HF) {
        const oF = jF.parentElement;
        (0, GF.b)(FF), this.focusWhenFound((() => "true" !== FF.dataset.padSelected ? null : jF.isConnected ? this.tabStripNav.pickContentStart(jF, this.getEnabledCandidates(pF), pF) : oF ? this.tabStripNav.pickReplacedContentStart(FF, oF, this.getEnabledCandidates(pF), pF) : null), 3e3), this.tabOpenWait = {
          wait: this.pendingFocus,
          direction: HF
        }
      }
      enterTab(FF, jF, pF, HF) {
        this.move(pF, (FF => {
          const jF = [...FF.querySelectorAll(nH)].filter((jF => jF.closest(dH) === FF));
          if (jF.length >= 2) {
            const FF = jF[0].getBoundingClientRect(),
              pF = jF[1].getBoundingClientRect();
            return Math.abs(pF.top - FF.top) > Math.abs(pF.left - FF.left) ? "Right" : "Down"
          }
          const pF = FF.getBoundingClientRect();
          return pF.height > pF.width ? "Right" : "Down"
        })(jF), HF, !1, !0), this.focused !== FF || this.pendingFocus || this.activate(FF)
      }
      handleScroll(FF, jF) {
        const pF = (0, lF.i)(FF.rightStick, .2);
        if (0 === pF.x && 0 === pF.y) return void(this.scrollRemainder = {
          x: 0,
          y: 0
        });
        const HF = FF.dtMs / 1e3;
        for (const vF of ["x", "y"]) {
          var oF;
          const FF = pF[vF];
          if (0 === FF) continue;
          const WF = null !== (oF = mF(this.focused, vF, jF.root)) && void 0 !== oF ? oF : MF(jF.root, vF);
          if (!WF) continue;
          const tF = Math.sign(FF) * FF * FF * 1500 * HF + this.scrollRemainder[vF],
            KF = Math.trunc(tF);
          this.scrollRemainder[vF] = tF - KF, 0 !== KF && (xF(WF, vF, KF), this.scrolledInLayer = !0)
        }
      }
    };
    var jo = pF(9780);
    var po = pF(10263);
    const Ho = {
        duration: 80,
        strongMagnitude: .2,
        weakMagnitude: .2,
        needsPadInUse: !1
      },
      oo = {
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
          ...Ho,
          minIntervalMs: 1e3
        },
        preview: {
          ...Ho,
          minIntervalMs: 0
        }
      };
    const vo = new class {
        constructor(FF) {
          this.deps = FF, this.lastPlayedMs = {}, this.loggedFailure = !1, this.logFailure = FF => {
            this.loggedFailure || (this.loggedFailure = !0, console.warn("Controller vibration failed; further failures are not logged.", FF))
          }
        }
        play(FF, jF) {
          const pF = oo[FF];
          if (!this.deps.isVibrationOn() || pF.needsPadInUse && !this.deps.isPadInUse()) return !1;
          const HF = this.lastPlayedMs[FF];
          if (void 0 !== HF && jF - HF < pF.minIntervalMs) return !1;
          const oF = this.deps.getActuator();
          if (!oF) return !1;
          this.lastPlayedMs[FF] = jF;
          const {
            duration: vF,
            strongMagnitude: WF,
            weakMagnitude: tF
          } = pF;
          try {
            oF.playEffect("dual-rumble", {
              duration: vF,
              strongMagnitude: WF,
              weakMagnitude: tF
            }).catch(this.logFailure)
          } catch (KF) {
            this.logFailure(KF)
          }
          return !0
        }
      }({
        getActuator: () => (FF => {
          const jF = null === FF || void 0 === FF ? void 0 : FF.vibrationActuator;
          return "function" === typeof(null === jF || void 0 === jF ? void 0 : jF.playEffect) ? jF : null
        })(WF.c.getActiveGamepad()),
        isVibrationOn: () => (0, gF.h)().vibration,
        isPadInUse: iF.i
      }),
      Wo = FF => {
        vo.play(FF, performance.now())
      };
    var to = pF(9789),
      Ko = pF(4240),
      zo = pF(101),
      Co = pF(29),
      qo = pF(708);
    class go {
      constructor(FF) {
        this.deps = FF
      }
      check() {
        let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const jF = this.deps.isPadActive() ? this.deps.getPadFamily() : null;
        if (!jF) return "skipped";
        const pF = FF ? this.deps.getVisitId() : this.deps.peekVisitId();
        return null === pF || this.deps.readReportedVisitId() === pF ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(pF), this.deps.qq(jF, this.deps.getInputType()), "reported") : "notReady"
      }
    }
    const io = "controllerUsageReportedVisit";
    var so = pF(1571),
      Zo = pF(2007),
      yo = pF(691),
      Jo = pF(1659),
      Ro = pF(1389);
    const Do = FF => ({
        translationKey: `controller:${FF}`
      }),
      ho = {
        A: "A",
        B: "B",
        X: "X",
        Y: "Y",
        LB: "LB",
        RB: "RB",
        LT: "LT",
        RT: "RT",
        View: Do("padButtonView"),
        Menu: Do("padButtonMenu"),
        LS: "L3",
        RS: "R3",
        Up: Do("padButtonDpadUp"),
        Down: Do("padButtonDpadDown"),
        Left: Do("padButtonDpadLeft"),
        Right: Do("padButtonDpadRight"),
        Home: Do("padButtonHome"),
        LeftStick: Do("padButtonLeftStick"),
        RightStick: Do("padButtonRightStick")
      },
      bo = {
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
          View: Do("padButtonCreate"),
          Menu: Do("padButtonOptions")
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
      Oo = (FF, jF) => {
        var pF;
        const HF = null !== (pF = bo[FF][jF]) && void 0 !== pF ? pF : ho[jF];
        return "string" === typeof HF ? HF : (0, oF.v)(Ro.h.get().getCurrentLanguageCode(), HF.translationKey)
      },
      Yo = FF => {
        let {
          glyph: jF,
          family: pF,
          className: HF
        } = FF;
        const oF = (0, iF.y)(),
          vF = null !== pF && void 0 !== pF ? pF : oF,
          WF = (0, to.g)(vF, jF);
        return (0, nF.jsx)("span", {
          className: dF()("ControllerGlyph", HF),
          role: "img",
          "aria-label": Oo(vF, jF),
          style: {
            "--pad-glyph-mask": `url(${WF})`,
            "--pad-glyph-aspect": (0, to.c)(vF, jF)
          }
        })
      };
    var Xo = pF(2200);
    const Qo = FF => {
      let {
        action: jF
      } = FF;
      const {
        t: pF
      } = (0, oF.C)();
      switch (jF.kind) {
        case "reload":
          return (0, nF.jsx)("span", {
            children: pF("controller:gameplayReload")
          });
        case "specialAction":
          return null;
        case "customButton":
          return (0, nF.jsx)(Xo.d, {
            text: jF.description ? [{
              icon: jF.icon
            }, ` ${jF.description}`] : [{
              icon: jF.icon
            }]
          });
        case "touchButton":
          return (0, nF.jsx)(Xo.d, {
            text: jF.label
          })
      }
    };
    var mo = pF(10272);
    const Io = FF => {
      let {
        hold: jF
      } = FF;
      return (0, nF.jsx)("div", {
        className: "DropStackFillTrack",
        style: {
          "--pad-drop-stack-hold": `${jF.holdMs}ms`
        },
        children: (0, nF.jsx)("div", {
          className: "DropStackFillBar"
        })
      }, jF.id)
    };
    var Mo = pF(10291),
      To = pF(10297),
      Lo = pF(10299),
      xo = pF(10289);
    const fo = () => {
        const {
          gameState: FF
        } = (0, KF.p)(["gameState"]), jF = (0, iF.x)(), [HF, oF] = (0, VF.useState)(!1), [vF, WF] = (0, VF.useState)(!1);
        return (0, VF.useEffect)((() => {
          "inGame" === FF && oF(!0)
        }), [FF]), (0, VF.useEffect)((() => {
          if (!HF) return;
          let FF = null,
            jF = !1;
          return (yo.G ? Promise.all([pF.e(89), pF.e(112), pF.e(319), pF.e(222), pF.e(270), pF.e(259), pF.e(111)]).then((() => pF(43313))).then((FF => FF.startWasmPadGameplay)) : Promise.all([pF.e(89), pF.e(278), pF.e(277), pF.e(119), pF.e(93), pF.e(90), pF.e(91), pF.e(92), pF.e(218), pF.e(274), pF.e(95), pF.e(112), pF.e(267), pF.e(138), pF.e(118), pF.e(280), pF.e(219), pF.e(271), pF.e(136), pF.e(109), pF.e(94), pF.e(187), pF.e(188), pF.e(270), pF.e(268)]).then((() => pF(43431))).then((FF => FF.startPadGameplay))).then((pF => {
            jF || (FF = pF())
          })).catch((FF => {
            console.error("Pad gameplay failed to load", FF), jF || WF(!0)
          })), () => {
            var pF;
            jF = !0, null === (pF = FF) || void 0 === pF || pF()
          }
        }), [HF]), (0, VF.useEffect)((() => {
          vF && jF && (WF(!1), so.NotificationProvider.showPromptPopup({
            title: "controller:gameplayLoadFailedTitle",
            subtitle: "controller:gameplayLoadFailedSubtitle",
            confirmText: "settingsMenu:reloadPagePopupConfirm",
            confirmTooltip: "",
            cancelText: "general:cancel",
            cancelTooltip: ""
          }).getResult().then((FF => {
            !0 === FF && (0, Zo.reloadBloxd)()
          })))
        }), [vF, jF]), (0, nF.jsxs)(nF.Fragment, {
          children: [(0, nF.jsx)(ao, {}), (0, nF.jsx)(Vo, {}), (0, nF.jsx)(Eo, {})]
        })
      },
      ao = () => {
        const {
          t: FF
        } = (0, oF.C)(), jF = (0, iF.x)(), {
          gameState: pF,
          isUiHidden: HF
        } = (0, KF.p)(["gameState", "isUiHidden"]), {
          hideButtonHints: vF
        } = (0, gF.q)(), WF = (0, mo.f)(), tF = (0, mo.h)(), [zF, qF] = (0, VF.useState)(Lo.b);
        return (0, Jo.h)(xo.m, qF), !jF || vF || HF || "inGame" !== pF || !WF && !zF ? null : (0, nF.jsxs)("div", {
          className: "PadActionHint SmallTextBold",
          children: [WF && (0, nF.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, nF.jsx)(Yo, {
              glyph: (0, CF.j)("actionButton")
            }), (0, nF.jsx)(Qo, {
              action: WF
            }), tF && (0, nF.jsx)("span", {
              className: "PadActionHintMore",
              children: FF("controller:gameplayActionWheelHint")
            })]
          }), zF && (0, nF.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, nF.jsx)(Yo, {
              glyph: (0, CF.j)("pickBlock")
            }), (0, nF.jsx)("span", {
              children: FF("controller:gameplayPickBlock")
            })]
          })]
        })
      },
      Vo = () => {
        const {
          t: FF
        } = (0, oF.C)(), jF = (0, iF.x)(), {
          gameState: pF,
          isUiHidden: HF
        } = (0, KF.p)(["gameState", "isUiHidden"]), [vF, WF] = (0, VF.useState)(Mo.d);
        return (0, Jo.h)(xo.l, WF), jF && !HF && "inGame" === pF && vF ? (0, nF.jsxs)("div", {
          className: "PadDropStackFill SmallTextBold",
          children: [(0, nF.jsx)("span", {
            children: FF("controller:gameplayDropStack")
          }), (0, nF.jsx)(Io, {
            hold: vF
          })]
        }) : null
      },
      Eo = () => {
        const {
          t: FF
        } = (0, oF.C)(), jF = (0, iF.x)(), {
          gameState: pF,
          isUiHidden: HF
        } = (0, KF.p)(["gameState", "isUiHidden"]), {
          hideButtonHints: vF
        } = (0, gF.q)(), [WF, tF] = (0, VF.useState)(To.e);
        return (0, Jo.h)(xo.h, tF), jF && !HF && "inGame" === pF && WF ? (0, nF.jsxs)("div", {
          className: "PadAttackLatchedHint SmallTextBold",
          children: [!vF && (0, nF.jsx)(Yo, {
            glyph: (0, CF.j)("attack")
          }), (0, nF.jsx)("span", {
            children: FF("controller:gameplayAttackLatched")
          })]
        }) : null
      };
    var no = pF(10307),
      Bo = pF(2247),
      Ao = pF(3549),
      Uo = pF(9759);
    const eo = FF => FF && !(0, no.c)(Bo.c.get("shopInfo")),
      Go = () => {
        const FF = "inGame" === (0, KF.p)(["gameState"]).gameState;
        return (0, Ao.e)("shopInfo", (() => {
          (0, Uo.g)(eo(FF))
        })), (0, VF.useEffect)((() => {
          (0, Uo.g)(eo(FF))
        }), [FF]), null
      },
      So = () => {
        const {
          t: FF
        } = (0, oF.C)(), {
          hideButtonHints: jF
        } = (0, gF.q)();
        (0, iF.y)();
        const pF = (0, dj.i)();
        return (0, VF.useEffect)((() => (() => {
          const FF = qF.d.register({
              name: "inventory",
              isActive: op.isActive,
              onFrame: op.onFrame,
              onDeactivate: op.onDeactivate,
              wakePressActs: op.wakePressActs
            }),
            jF = FF => {
              op.noteRealPointer(FF), op.shouldBlockRealPointer(FF) && FF.stopPropagation()
            };
          for (const WF of vp) window.addEventListener(WF, jF, !0);
          const pF = (0, kF.h)((() => {
              "inventory" !== qF.d.getActiveConsumerName() && op.forgetSurface()
            })),
            HF = FF => {
              const jF = FF.target;
              (0, iF.i)() && (0, cF.f)(jF) && jF.closest(hj) && (0, kF.f)() && (0, kF.l)(jF)
            };
          document.addEventListener("focusout", HF, !0);
          const {
            invalidate: oF,
            onScroll: vF
          } = op.targets;
          return document.addEventListener("scroll", vF, !0), window.addEventListener("resize", oF), () => {
            FF(), pF();
            for (const FF of vp) window.removeEventListener(FF, jF, !0);
            document.removeEventListener("scroll", vF, !0), document.removeEventListener("focusout", HF, !0), window.removeEventListener("resize", oF), op.targets.disconnect()
          }
        })()), []), (0, nF.jsxs)(nF.Fragment, {
          children: [(0, nF.jsx)(eF, {
            placer: op.ring,
            className: "InventorySlotCursorRing"
          }), pF.showing && !jF && (0, nF.jsx)("div", {
            className: "InventorySlotCursorHints SmallTextBold",
            children: rF(pF).map((jF => {
              let {
                actions: HF,
                labelKey: oF
              } = jF;
              return (0, nF.jsxs)("div", {
                className: "InventorySlotCursorHint",
                children: [HF.map((FF => (0, nF.jsx)(Yo, {
                  glyph: (0, CF.j)(FF)
                }, FF))), (0, nF.jsx)("span", {
                  children: FF(`controller:${oF}`)
                }), "inventoryDrop" === oF && pF.dropStackHold && (0, nF.jsx)(Io, {
                  hold: pF.dropStackHold
                })]
              }, oF)
            }))
          })]
        })
      },
      wo = [{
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
      co = FF => Array.from(FF).map((FF => ({
        type: "char",
        char: FF,
        width: 1
      }))),
      uo = function(FF) {
        return {
          type: "command",
          command: FF,
          width: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1
        }
      },
      ro = [uo("page", 2), uo("otherPage"), uo("caretLeft"), uo("space", 3), uo("caretRight"), uo("close", 1.5), uo("submit", 1.5)],
      ko = [uo("page", 2), uo("otherPage"), uo("caretLeft"), uo("space", 2), uo("caretRight"), uo("newline"), uo("close", 1.5), uo("submit", 1.5)],
      Po = [
        [...co("1234567890"), uo("backspace")], co("qwertyuiop/"), co("asdfghjkl'?"), [uo("shift", 2), ...co("zxcvbnm,.")]
      ],
      No = [
        [...co("1234567890"), uo("backspace")], co("!@#$%^&*()/"), co('-_=+[]{};:"'), co("~`|\\<>'\u20ac\xa3,.")
      ],
      Fv = {
        letters: Po,
        accents: [
          [...co("1234567890"), uo("backspace")], co("\xe1\xe9\xed\xf3\xfa\xe0\xe8\xec\xf2\xf9\xf1"), co("\xe2\xea\xee\xf4\xfb\xe4\xeb\xef\xf6\xfc\xe7"), [uo("shift", 2), ...co("\xe3\xf5\xdf\u0153\u011f\u015f\u0131\xbf\xa1")]
        ],
        symbols: No
      },
      jv = new Set(["de", "es", "fr", "it", "nl", "pt", "pt-BR", "tr", "vi"]),
      pv = (FF, jF) => "letters" === FF ? jF ? {
        page: "accents",
        otherPage: "symbols"
      } : {
        page: "symbols",
        otherPage: "accents"
      } : {
        page: "letters",
        otherPage: "accents" === FF ? "symbols" : "accents"
      },
      Hv = function(FF, jF) {
        const pF = ((FF, jF) => [...Fv[FF], jF ? ko : ro])(FF, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
        if (0 === jF) return pF;
        const HF = Math.min(2, ov(pF[0]) / jF);
        return [Array.from({
          length: jF
        }, ((FF, jF) => ({
          type: "phrase",
          phraseIndex: jF,
          width: HF
        }))), ...pF]
      },
      ov = FF => FF.reduce(((FF, jF) => FF + jF.width), 0),
      vv = FF => Math.max(...FF.map(ov)),
      Wv = (FF, jF) => {
        const pF = FF[jF.row];
        let HF = (vv(FF) - ov(pF)) / 2;
        for (let oF = 0; oF < jF.col; oF++) HF += pF[oF].width;
        return HF + pF[jF.col].width / 2
      },
      tv = (FF, jF, pF) => {
        let HF = 0,
          oF = 1 / 0;
        for (let vF = 0; vF < FF[jF].length; vF++) {
          const WF = Math.abs(Wv(FF, {
            row: jF,
            col: vF
          }) - pF);
          WF < oF - 1e-9 && (HF = vF, oF = WF)
        }
        return HF
      },
      Kv = (FF, jF) => {
        const pF = Math.max(0, Math.min(FF.length - 1, jF.row));
        return {
          row: pF,
          col: Math.max(0, Math.min(FF[pF].length - 1, jF.col))
        }
      },
      zv = (FF, jF, pF) => "once" === FF && jF - pF <= 400 ? "caps" : "off" === FF ? "once" : "off",
      Cv = (FF, jF) => "once" === FF && (FF => FF.toLowerCase() !== FF.toUpperCase())(jF) ? "off" : FF,
      qv = (FF, jF, pF) => {
        if ("symbols" === jF || "off" === pF) return FF;
        const HF = FF.toUpperCase();
        return 1 === HF.length ? HF : FF
      };
    var gv = pF(10189),
      iv = pF(10320);
    const lv = {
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
      sv = ["LW", "nameTag"],
      Zv = FF => {
        const jF = FF.target instanceof HTMLTextAreaElement && !sv.includes(FF.kind);
        return Hv(FF.page, "chat" === FF.kind ? iv.c.length : 0, jF)
      },
      yv = FF => {
        const jF = FF.getBoundingClientRect(),
          pF = window.innerHeight,
          HF = jF.top + jF.height / 2 < pF / 2 ? "bottom" : "top",
          oF = "bottom" === HF ? pF - jF.bottom - 6 : jF.top - 6;
        return {
          placement: HF,
          maxHeightPx: Math.min(.46 * pF, Math.max(.3 * pF, oF))
        }
      },
      Jv = FF => {
        (0, mp.g)(FF) ? (0, mp.c)().close(): (Fo.noteChosenStop(FF), FF.blur())
      };
    class Rv {
      constructor(FF) {
        this.host = FF, this.lastShiftPressMs = -1 / 0, this.phraseTexts = [], this.phrasesFill = !1
      }
      setPhraseRow(FF, jF) {
        this.phraseTexts = FF, this.phrasesFill = jF
      }
      pressKey(FF) {
        const jF = this.host.getState(),
          pF = Zv(jF),
          HF = pF[FF.row][FF.col];
        this.host.setState({
          ...jF,
          focus: FF,
          preferredX: Wv(pF, FF)
        }), "char" === HF.type ? this.typeChar(HF.char) : "command" === HF.type ? this.runCommand(HF.command) : this.sendPhrase(HF.phraseIndex)
      }
      runCommand(FF) {
        const jF = this.host.getState();
        switch (FF) {
          case "backspace":
            (0, cF.c)(jF.target);
            break;
          case "space":
            (0, cF.e)(jF.target, " ");
            break;
          case "newline":
            (0, cF.e)(jF.target, "\n");
            break;
          case "caretLeft":
            (0, cF.i)(jF.target, -1);
            break;
          case "caretRight":
            (0, cF.i)(jF.target, 1);
            break;
          case "shift": {
            const FF = performance.now();
            this.host.setState({
              ...jF,
              shift: zv(jF.shift, FF, this.lastShiftPressMs)
            }), this.lastShiftPressMs = FF;
            break
          }
          case "page":
          case "otherPage": {
            const pF = pv(jF.page, jF.accentsFirst)[FF];
            this.host.setState({
              ...jF,
              page: pF,
              focus: Kv(Zv({
                ...jF,
                page: pF
              }), jF.focus)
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
            (0, mp.g)(jF.target) && (0, mp.c)().selectNextChannel()
        }
      }
      submit() {
        var FF, jF;
        const {
          target: pF
        } = this.host.getState();
        this.host.hide(), (0, mp.g)(pF) ? (0, mp.c)().submit() : (Fo.noteChosenStop(pF), null === (FF = (jF = (0, mp.d)(pF)).submit) || void 0 === FF || FF.call(jF), document.activeElement === pF && pF.blur())
      }
      close() {
        const {
          target: FF
        } = this.host.getState();
        this.host.hide(), Jv(FF)
      }
      typeChar(FF) {
        const {
          target: jF,
          page: pF,
          shift: HF
        } = this.host.getState();
        (0, cF.e)(jF, qv(FF, pF, HF)), this.host.setState({
          ...this.host.getState(),
          shift: Cv(HF, FF)
        })
      }
      sendPhrase(FF) {
        if (this.phrasesFill) {
          const {
            target: jF
          } = this.host.getState(), pF = this.phraseTexts[FF];
          pF && (jF.setSelectionRange(0, jF.value.length), (0, cF.e)(jF, pF))
        } else iv.g.claim(performance.now()) && (this.host.hide(), (0, mp.c)().sendLine(this.phraseTexts[FF]))
      }
    }
    var Dv = pF(10204);
    const hv = {
        initialDelayMs: 380,
        intervalMs: 85
      },
      bv = {
        initialDelayMs: 400,
        intervalMs: 55
      };
    class Ov {
      constructor(FF, jF) {
        this.host = FF, this.editor = jF, this.lastDirection = null, this.navRepeat = new lF.c((0, sF.d)(hv)), this.commandRepeats = new Map(wo.filter((FF => {
          let {
            repeats: jF
          } = FF;
          return jF
        })).map((FF => {
          let {
            command: jF
          } = FF;
          return [jF, (0, sF.d)(bv)]
        })))
      }
      reset() {
        this.navRepeat.reset();
        for (const FF of this.commandRepeats.values()) FF.reset()
      }
      onVisibleFrame(FF) {
        const jF = performance.now();
        for (const {
            command: oF,
            action: vF
          }
          of wo) {
          const pF = (0, CF.j)(vF),
            HF = this.commandRepeats.get(oF);
          if ((HF ? HF.update(FF.isHeld(pF), jF) : FF.wasPressed(pF)) && (this.editor.runCommand(oF), !this.host.getState().visible)) return
        }
        if (FF.wasPressed((0, CF.j)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
        const pF = this.readNavDirection(FF);
        this.lastDirection = pF;
        const HF = this.navRepeat.update(pF, jF);
        HF && this.navigate(HF)
      }
      onHiddenFrame(FF, jF) {
        var pF;
        if (FF.wasPressed((0, CF.j)("keyboardClose"))) return void Jv(jF);
        const HF = (0, CF.j)("keyboardType");
        if (FF.wasPressed(HF)) return qF.d.consumeButton(HF), void this.host.open(jF);
        const oF = this.readNavDirection(FF),
          vF = null !== oF && oF !== this.lastDirection;
        if (this.lastDirection = oF, !vF || (0, mp.g)(jF)) return;
        const WF = (null === (pF = qH()) || void 0 === pF ? void 0 : pF.root.contains(jF)) || null !== jF.closest(".EntireInventoryWrapper");
        Jv(jF), WF && qF.d.handOffHeldInput()
      }
      navigate(FF) {
        const jF = this.host.getState();
        if ("Up" === FF && 0 === jF.focus.row && "chat" === jF.kind) return (0, mp.c)().stepHistory(), void this.host.setState({
          ...jF
        });
        const pF = ((FF, jF, pF, HF) => {
          if ("Left" === pF || "Right" === pF) {
            const HF = FF[jF.row].length,
              oF = (jF.col + ("Right" === pF ? 1 : -1) + HF) % HF,
              vF = {
                row: jF.row,
                col: oF
              };
            return {
              pos: vF,
              preferredX: Wv(FF, vF)
            }
          }
          const oF = (jF.row + ("Down" === pF ? 1 : -1) + FF.length) % FF.length;
          return {
            pos: {
              row: oF,
              col: tv(FF, oF, HF)
            },
            preferredX: HF
          }
        })(Zv(jF), jF.focus, FF, jF.preferredX);
        this.host.setState({
          ...jF,
          focus: pF.pos,
          preferredX: pF.preferredX
        })
      }
      readNavDirection(FF) {
        for (const jF of lF.D)
          if (FF.isHeld(jF)) return jF;
        return (0, lF.ib)((0, lF.i)(FF.leftStick, (0, gF.h)().moveDeadzone))
      }
    }
    const Yv = ["Up", "Down", "Left", "Right"],
      Xv = new Set(["CapsLock", "Control", "Fn", "FnLock", "Hyper", "NumLock", "ScrollLock", "Shift", "Super"]);
    const Qv = new class {
      constructor() {
        this.state = lv, this.listeners = new Set, this.ownedField = null, this.pendingChatInput = null, this.pendingChatTimeout = 0, this.savedInputMode = null, this.editor = new Rv(this), this.padInput = new Ov(this, this.editor)
      }
      getState() {
        return this.state
      }
      setState(FF) {
        const jF = FF.visible !== this.state.visible;
        this.state = FF;
        for (const pF of this.listeners) pF();
        jF && zF.l.Hq(Dv.d, FF.visible)
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
      install() {
        const FF = qF.d.register({
            name: "keyboard",
            isActive: () => this.state.visible || (0, cF.f)(document.activeElement),
            onFrame: FF => {
              this.onFrame(FF)
            },
            onDeactivate: () => {
              this.padInput.reset()
            },
            wakePressActs: FF => Yv.includes(FF) || !this.state.visible && FF === (0, CF.j)("keyboardType")
          }),
          jF = FF => {
            const jF = FF.target;
            (0, cF.f)(jF) && (jF === this.pendingChatInput || (0, iF.i)() ? this.open(jF) : this.state.visible && jF !== this.state.target && (this.ownedField = null, this.hide()))
          },
          pF = () => {
            setTimeout((() => {
              this.releaseLostField()
            }), 0)
          },
          HF = FF => {
            FF.isTrusted && this.state.visible && (FF => !FF.repeat && !Xv.has(FF.key) && !(0, gv.c)(FF.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(FF.key))(FF) && this.hide()
          },
          oF = () => {
            this.state.visible && this.setState({
              ...this.state,
              ...yv(this.state.target)
            })
          };
        document.addEventListener("focusin", jF, !0), document.addEventListener("focusout", pF, !0), window.addEventListener("keydown", HF, !0), window.addEventListener("resize", oF);
        const vF = zF.l.subscribe(xo.c, (() => {
            this.openChat()
          })),
          WF = zF.l.subscribe(Dv.h, (FF => {
            this.openForField(FF)
          }));
        return () => {
          FF(), document.removeEventListener("focusin", jF, !0), document.removeEventListener("focusout", pF, !0), window.removeEventListener("keydown", HF, !0), window.removeEventListener("resize", oF), zF.l.unsubscribe(vF), zF.l.unsubscribe(WF), this.clearPendingChat(), this.hide(), this.ownedField = null
        }
      }
      openChat() {
        const FF = (0, mp.c)();
        FF ? document.activeElement !== FF.input ? (this.clearPendingChat(), this.pendingChatInput = FF.input, this.pendingChatTimeout = window.setTimeout((() => {
          this.pendingChatInput = null
        }), 250), FF.open()) : this.open(FF.input) : console.warn("controllerOpenChat with no chat mounted")
      }
      openForField(FF) {
        (0, cF.f)(FF) ? (document.activeElement !== FF && FF.focus(), document.activeElement === FF && this.open(FF)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", FF)
      }
      open(FF) {
        var jF;
        if (this.clearPendingChat(), this.ownedField = FF, this.state.visible && this.state.target === FF) return;
        this.restoreInputMode(), (0, cF.l)(FF), this.savedInputMode = FF.getAttribute("inputmode"), FF.setAttribute("inputmode", "none");
        const pF = {
          ...lv,
          visible: !0,
          target: FF,
          kind: (0, mp.g)(FF) ? "chat" : null !== (jF = (0, mp.d)(FF).kind) && void 0 !== jF ? jF : null,
          accentsFirst: (HF = Ro.h.get().getCurrentLanguageCode(), jv.has(HF)),
          ...yv(FF)
        };
        var HF;
        const oF = Zv(pF),
          vF = ((FF, jF) => {
            for (let pF = 0; pF < FF.length; pF++) {
              const HF = FF[pF].findIndex((FF => "char" === FF.type && FF.char === jF));
              if (-1 !== HF) return {
                row: pF,
                col: HF
              }
            }
            return null
          })(oF, "q");
        this.padInput.reset(), this.setState({
          ...pF,
          focus: vF,
          preferredX: Wv(oF, vF)
        })
      }
      hide() {
        this.state.visible && (this.restoreInputMode(), this.padInput.reset(), this.setState(lv))
      }
      onFrame(FF) {
        if (this.releaseLostField()) return;
        const jF = document.activeElement;
        this.state.visible ? this.padInput.onVisibleFrame(FF) : (0, cF.f)(jF) && this.padInput.onHiddenFrame(FF, jF)
      }
      releaseLostField() {
        const FF = this.ownedField;
        return !(null === FF || FF.isConnected && document.activeElement === FF) && (this.ownedField = null, this.hide(), !0)
      }
      clearPendingChat() {
        window.clearTimeout(this.pendingChatTimeout), this.pendingChatInput = null
      }
      restoreInputMode() {
        const {
          target: FF
        } = this.state;
        FF && (null === this.savedInputMode ? FF.removeAttribute("inputmode") : FF.setAttribute("inputmode", this.savedInputMode), this.savedInputMode = null)
      }
    };
    var mv = pF(10325),
      Iv = pF(4012);
    const Mv = new Map(wo.map((FF => {
        let {
          command: jF,
          action: pF
        } = FF;
        return [jF, pF]
      }))),
      Tv = {
        letters: "ABC",
        accents: "\xe0\xe9",
        symbols: "&123"
      },
      Lv = {
        chat: "controller:keyboardTargetChat",
        sign: "controller:keyboardTargetSign",
        nameTag: "controller:keyboardTargetNameTag",
        book: "controller:keyboardTargetBook",
        LW: "controller:keyboardTargetBookTitle"
      },
      xv = FF => {
        const jF = (() => {
          const [, FF] = (0, VF.useReducer)((FF => FF + 1), 0);
          return FF
        })();
        (0, VF.useEffect)((() => {
          if (!FF) return;
          const pF = ["input", "select", "selectionchange", "keyup", "pointerup"];
          for (const oF of pF) FF.addEventListener(oF, jF);
          document.addEventListener("selectionchange", jF);
          const HF = new MutationObserver(jF);
          return HF.observe(FF, {
            attributeFilter: ["placeholder"]
          }), () => {
            HF.disconnect();
            for (const HF of pF) FF.removeEventListener(HF, jF);
            document.removeEventListener("selectionchange", jF)
          }
        }), [FF, jF])
      },
      fv = FF => {
        FF.preventDefault()
      },
      av = FF => {
        "mouse" !== FF.pointerType && FF.preventDefault()
      },
      Vv = () => {
        var FF;
        const {
          t: jF
        } = (0, oF.C)(), pF = (() => {
          const [FF, jF] = (0, VF.useState)(Qv.getState());
          return (0, VF.useEffect)((() => Qv.subscribe((() => {
            jF(Qv.getState())
          }))), []), FF
        })(), HF = (0, iF.x)(), vF = (0, VF.useRef)(null);
        (0, gF.q)(), (0, iF.y)(), (0, VF.useEffect)((() => {
          const FF = Qv.install(),
            jF = null;
          return () => {
            FF(), null === jF || void 0 === jF || jF()
          }
        }), []);
        const WF = (0, mv.n)(),
          tF = pF.visible && "chat" === pF.kind ? pF.target : null;
        xv(tF);
        const KF = null !== (FF = null === tF || void 0 === tF ? void 0 : tF.value) && void 0 !== FF ? FF : "",
          zF = (0, iv.b)(KF, KF.startsWith("/") ? (0, Iv.f)() : [], iv.c.length),
          qF = KF.startsWith("/"),
          lF = qF ? iv.c.map(((FF, jF) => {
            var pF;
            return null !== (pF = zF[jF]) && void 0 !== pF ? pF : ""
          })) : WF;
        if ((0, VF.useEffect)((() => {
            Qv.editor.setPhraseRow(lF, qF)
          })), (0, VF.useEffect)((() => {
            const FF = vF.current;
            if (FF) return FF.addEventListener("touchstart", fv, {
              passive: !1
            }), () => {
              FF.removeEventListener("touchstart", fv)
            }
          }), [pF.visible]), !pF.visible) return null;
        const sF = Zv(pF),
          ZF = vv(sF),
          yF = FF => "char" === FF.type ? qv(FF.char, pF.page, pF.shift) : "phrase" === FF.type ? lF[FF.phraseIndex] : (FF => {
            switch (FF) {
              case "backspace":
                return "\u232b";
              case "shift":
                return "caps" === pF.shift ? "\u21ea" : "\u21e7";
              case "page":
              case "otherPage":
                return Tv[pv(pF.page, pF.accentsFirst)[FF]];
              case "space":
                return jF("controller:keyboardSpace");
              case "caretLeft":
                return "\u2190";
              case "caretRight":
                return "\u2192";
              case "newline":
                return "\u21b5";
              case "submit":
                return jF("chat" === pF.kind ? "controller:keyboardSend" : "controller:keyboardDone");
              case "close":
                return "\u2715";
              case "channel":
                return "\u21c4"
            }
          })(FF.command),
          JF = FF => {
            Qv.editor.pressKey(FF)
          };
        return (0, nF.jsxs)("div", {
          ref: vF,
          className: dF()(mp.m, "top" === pF.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
            PadKeyboardMultiline: pF.target instanceof HTMLTextAreaElement
          }),
          style: {
            "--pad-keyboard-rows": sF.length,
            "--pad-keyboard-height": `${pF.maxHeightPx}px`
          },
          onPointerDown: av,
          onMouseDown: fv,
          children: [(0, nF.jsx)(Ev, {
            target: pF.target,
            label: pF.kind ? jF(Lv[pF.kind]) : pF.target.placeholder || jF("controller:keyboardTargetText")
          }), (0, nF.jsx)("div", {
            className: "PadKeyboardRows",
            children: sF.map(((FF, jF) => (0, nF.jsx)("div", {
              className: dF()("PadKeyboardRow", {
                PadKeyboardPhraseRow: "phrase" === FF[0].type
              }),
              children: FF.map(((FF, oF) => {
                const vF = HF && pF.focus.row === jF && pF.focus.col === oF,
                  WF = "command" === FF.type ? Mv.get(FF.command) : void 0;
                return (0, nF.jsx)("div", {
                  className: "PadKeyboardKeySlot",
                  style: {
                    width: FF.width / ZF * 100 + "%"
                  },
                  children: (0, nF.jsxs)("div", {
                    className: dF()("PadKeyboardKey", {
                      PadKeyboardKeyFocused: vF,
                      PadKeyboardKeyCommand: "command" === FF.type,
                      PadKeyboardKeyPhrase: "phrase" === FF.type,
                      PadKeyboardKeyActive: "command" === FF.type && "shift" === FF.command && "off" !== pF.shift,
                      PadKeyboardKeySubmit: "command" === FF.type && "submit" === FF.command
                    }),
                    role: "button",
                    onClick: () => {
                      JF({
                        row: jF,
                        col: oF
                      })
                    },
                    onTouchEnd: FF => {
                      var pF, HF;
                      FF.preventDefault(), pF = FF.changedTouches[0], HF = FF.currentTarget.getBoundingClientRect(), pF && pF.clientX >= HF.left && pF.clientX <= HF.right && pF.clientY >= HF.top && pF.clientY <= HF.bottom && JF({
                        row: jF,
                        col: oF
                      })
                    },
                    children: [(0, nF.jsx)("span", {
                      className: "PadKeyboardKeyLabel",
                      children: yF(FF)
                    }), HF && WF && (0, nF.jsx)(Yo, {
                      className: "PadKeyboardKeyGlyph",
                      glyph: (0, CF.j)(WF)
                    })]
                  })
                }, oF)
              }))
            }, jF)))
          })]
        })
      },
      Ev = FF => {
        let {
          target: jF,
          label: pF
        } = FF;
        xv(jF);
        const HF = (0, VF.useRef)(null),
          oF = (0, VF.useRef)(null),
          vF = jF instanceof HTMLTextAreaElement;
        (0, VF.useLayoutEffect)((() => {
          const FF = HF.current,
            jF = oF.current;
          vF ? FF.scrollTop = jF.offsetTop - FF.clientHeight / 2 : FF.scrollLeft = jF.offsetLeft - FF.clientWidth / 2
        }));
        const {
          value: WF,
          start: tF,
          end: KF
        } = (0, cF.p)(jF), zF = "password" === jF.type ? "\u2022".repeat(WF.length) : WF;
        return (0, nF.jsxs)("div", {
          className: "PadKeyboardPreview",
          children: [(0, nF.jsx)("div", {
            className: "PadKeyboardPreviewLabel SmallTextBold",
            children: pF
          }), (0, nF.jsxs)("div", {
            ref: HF,
            className: dF()("PadKeyboardPreviewText", {
              PadKeyboardPreviewMultiline: vF
            }),
            children: [(0, nF.jsx)("span", {
              children: zF.slice(0, tF)
            }), (0, nF.jsx)("span", {
              ref: oF,
              className: "PadKeyboardCaret"
            }), tF !== KF && (0, nF.jsx)("span", {
              className: "PadKeyboardPreviewSelection",
              children: zF.slice(tF, KF)
            }), (0, nF.jsx)("span", {
              children: zF.slice(KF)
            }), 0 === zF.length && jF.placeholder && jF.placeholder !== pF && (0, nF.jsx)("span", {
              className: "PadKeyboardPreviewPlaceholder",
              children: jF.placeholder
            })]
          })]
        })
      };
    var dv = pF(1603),
      nv = pF(5002);
    const Bv = function() {
        for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
        return jF.map(CF.j)
      },
      Av = (FF, jF) => {
        const pF = Gp(FF);
        return pF ? [{
          glyphs: [pF],
          labelKey: jF
        }] : []
      },
      Uv = [".BottomMiddleElements", ".BottomLeftElements > *", ".BottomRightElements > *", ".MiddleTextBottom .MiddleText"],
      ev = "--pad-hint-bar-clearance",
      Gv = "[data-pad-hint-bar-avoid]",
      Sv = FF => {
        const jF = [];
        for (const pF of FF)(0, PF.o)(pF) && jF.push(pF.getBoundingClientRect());
        return jF
      },
      wv = FF => {
        if (!FF) return null;
        const jF = qH(),
          pF = jF ? Sv(((FF, jF) => {
            const pF = FF.closest(Gv);
            return pF ? [pF] : ("popup" === jF ? document : FF).querySelectorAll(Gv)
          })(jF.root, jF.layer.kind)) : [],
          HF = !jF || jF.root.hasAttribute("data-pad-shows-hud");
        if (((0, nv.l)(null === jF || void 0 === jF ? void 0 : jF.layer.kind, (0, nv.m)()) || HF) && pF.push(...Sv(document.querySelectorAll(Uv.join(",")))), 0 === pF.length) return null;
        const {
          width: oF,
          height: vF
        } = FF.getBoundingClientRect(), WF = window.innerHeight - 8, tF = (0, nv.r)(WF, {
          width: oF,
          height: vF
        }, window.innerWidth / 2, pF, 8);
        return tF === WF ? null : Math.round(window.innerHeight - tF)
      },
      cv = FF => {
        const jF = document.documentElement.style,
          pF = FF ? `${Math.round(window.innerHeight-FF.getBoundingClientRect().top)}px` : "";
        jF.getPropertyValue(ev) !== pF && (pF ? jF.setProperty(ev, pF) : jF.removeProperty(ev))
      },
      uv = () => {
        const {
          t: FF
        } = (0, oF.C)(), {
          hideButtonHints: jF
        } = (0, gF.q)(), pF = (0, iF.x)(), [HF, vF] = (0, VF.useState)(!1), [WF, zF] = (0, VF.useState)([]), [sF, ZF] = (0, VF.useState)(null), yF = (0, VF.useRef)(null), JF = (0, VF.useRef)(null);
        (0, Jo.h)(Dv.d, (FF => {
          vF(FF)
        })), (0, Jo.h)(nv.q, (() => {
          var FF;
          null === (FF = JF.current) || void 0 === FF || FF.call(JF)
        }));
        const RF = pF && !jF && !HF;
        return (0, VF.useEffect)((() => {
          if (!RF) return;
          let FF = null;
          const jF = () => {
            const jF = (() => {
                var FF;
                const jF = qF.d.getActiveConsumerName(),
                  pF = (0, nv.i)();
                if (pF) {
                  const FF = (0, CF.j)(pF),
                    jF = "emoteWheel" === pF && "wheel" === (0, gF.h)().emoteButton || !(0, lF.K)(qF.d.getLastFrame().values, FF) ? {
                      glyphs: Bv("menuConfirm"),
                      labelKey: "controller:menusSelect"
                    } : {
                      glyphs: [FF],
                      labelKey: "controller:wheelReleaseToPick"
                    };
                  return [{
                    glyphs: [(0, CF.y)(FF)],
                    labelKey: "controller:wheelChoose"
                  }, jF, {
                    glyphs: Bv("menuBack"),
                    labelKey: "controller:wheelClose"
                  }]
                }
                const HF = qH();
                if (!HF || "focus" !== jF && "cursor" !== jF) return (0, nv.e)(CF.j);
                const oF = [],
                  vF = {
                    glyphs: Bv("menuBack"),
                    labelKey: "controller:menusBack"
                  },
                  WF = (0, GF.p)(HF.root),
                  tF = WF ? !(0, PF.u)(WF) : Boolean(HF.layer.close),
                  zF = !WF && HF.layer.closeLabelKey ? HF.layer.closeLabelKey : vF.labelKey,
                  iF = tF ? [{
                    ...vF,
                    labelKey: zF
                  }] : [],
                  sF = Tp(HF.layer.kind) ? [{
                    glyphs: Bv("chat"),
                    labelKey: "controller:menusQuickChat"
                  }] : [];
                if ("cursor" === jF) return oF.push({
                  glyphs: Bv("menuConfirm"),
                  labelKey: "controller:menusClick"
                }), oF.push({
                  glyphs: Bv("menuSecondary"),
                  labelKey: "controller:menusRightClick"
                }), oF.push(...iF), oF.push(...sF), oF.push({
                  glyphs: ["RightStick"],
                  labelKey: "controller:menusScroll"
                }), QH() && oF.push({
                  glyphs: Bv("menuToggleCursor"),
                  labelKey: "controller:menusFocusMode"
                }), oF;
                const ZF = Fo.getFocused();
                ZF && (0, LH.e)(ZF) ? oF.push({
                  glyphs: ["Left", "Right"],
                  labelKey: "controller:menusAdjust"
                }) : ZF && (0, GF.B)(ZF) ? oF.push({
                  glyphs: [],
                  labelKey: "controller:menusUseMouse"
                }) : oF.push({
                  glyphs: Bv("menuConfirm"),
                  labelKey: "controller:menusSelect"
                });
                const yF = ZF ? null === (FF = gp(ZF)) || void 0 === FF ? void 0 : FF.dataset.padSecondary : void 0;
                yF && oF.push({
                  glyphs: Bv("menuSecondary"),
                  labelKey: yF
                }), oF.push(...null !== ZF && void 0 !== ZF && ZF.closest("[data-pad-friends-column]") ? [vF] : iF), oF.push(...sF);
                const JF = "home" === HF.layer.kind;
                cp(HF.root) || !Vp(HF.root) && !rp(HF) ? JF && oF.push({
                  glyphs: Bv("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusRows"
                }) : oF.push({
                  glyphs: Bv("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusTabs"
                }), JF && (oF.push(...Av("inventory", "controller:menusFriends")), yF || oF.push({
                  glyphs: Bv("menuSecondary"),
                  labelKey: "controller:menusSearch"
                }), oF.push(...Av("pause", "controller:menusSettings")), oF.push(...Av("leaderboard", "controller:menusNotifications")));
                const RF = KF.e.get("openEverythingMenuName");
                return "inGame" === KF.e.get("gameState") && "popup" !== HF.layer.kind && null !== RF && ((0, Kp.g)(RF) ? oF.push(...Av("leaderboard", "controller:menusClose")) : RF !== tp.q.LOBBY_LEADERBOARD && oF.push(...Av("leaderboard", "controller:menusLobby"))), oF.push({
                  glyphs: Bv("menuToggleCursor"),
                  labelKey: "controller:menusCursorMode"
                }), oF
              })(),
              pF = wv(yF.current),
              HF = ((FF, jF) => `${FF.map((FF=>`${FF.glyphs.join("+")}:${FF.labelKey}`)).join("|")}@${jF}`)(jF, pF);
            HF !== FF && (FF = HF, (0, tF.unstable_batchedUpdates)((() => {
              zF(jF), ZF(pF)
            }))), cv(yF.current)
          };
          jF(), JF.current = jF;
          const pF = requestAnimationFrame(jF),
            HF = setInterval(jF, 150);
          return () => {
            JF.current = null, cancelAnimationFrame(pF), clearInterval(HF), cv(null)
          }
        }), [RF]), (0, VF.useLayoutEffect)((() => {
          if (!RF) return;
          if (0 === WF.length) return void cv(null);
          const FF = wv(yF.current);
          FF === sF ? cv(yF.current) : ZF(FF)
        }), [RF, WF, sF]), RF && 0 !== WF.length ? (0, nF.jsx)("div", {
          ref: yF,
          className: "PadButtonHintBar SmallTextBold",
          style: null === sF ? void 0 : {
            bottom: sF
          },
          "aria-hidden": !0,
          children: WF.map((jF => (0, nF.jsxs)("div", {
            className: "PadButtonHint",
            children: [jF.glyphs.map((FF => (0, nF.jsx)(Yo, {
              glyph: FF,
              className: "PadButtonHintGlyph"
            }, FF))), (0, nF.jsx)("span", {
              children: FF(jF.labelKey)
            })]
          }, jF.labelKey)))
        }) : null
      };
    var rv = pF(2015);
    const kv = [PF.c, "label", "[data-pad-slider]"].join(","),
      Pv = "data-pad-cursor-probe",
      Nv = FF => {
        var jF;
        const pF = (FF => {
          const jF = [];
          for (let HF = FF; HF && HF !== document.body && HF !== document.documentElement && (jF.push(HF), !(jF.length > 8)); HF = HF.parentElement);
          const pF = document.documentElement.classList.contains(iF.r) ? jF[jF.length - 1] : void 0;
          null === pF || void 0 === pF || pF.setAttribute(Pv, "");
          try {
            return jF.map((FF => ({
              element: FF,
              cursor: getComputedStyle(FF).cursor
            })))
          } finally {
            null === pF || void 0 === pF || pF.removeAttribute(Pv)
          }
        })(FF);
        if ("pointer" !== (null === (jF = pF[0]) || void 0 === jF ? void 0 : jF.cursor)) return null;
        let HF = 0;
        for (; HF + 1 < pF.length && "pointer" === pF[HF + 1].cursor;) HF++;
        return pF[HF].element
      },
      FW = (FF, jF, pF, HF) => {
        const oF = HF.root.contains(FF) ? HF.root : null;
        for (let vF = FF; vF && vF !== document.body && vF !== document.documentElement; vF = vF.parentElement) {
          if (vF instanceof HTMLElement && QF(vF, jF) && LF(vF, jF, pF)) return vF;
          if (vF === oF) break
        }
        return "home" === HF.layer.kind || "gamePage" === HF.layer.kind ? ((FF, jF) => {
          const pF = document.scrollingElement;
          return pF instanceof HTMLElement && ![document.documentElement, document.body].some((jF => {
            const pF = getComputedStyle(jF),
              HF = "y" === FF ? pF.overflowY : pF.overflowX;
            return "hidden" === HF || "clip" === HF
          })) && LF(pF, FF, jF) ? pF : null
        })(jF, pF) : null
      };
    const jW = new class {
        constructor() {
          this.state = {
            x: 0,
            y: 0,
            speedRamp: 0
          }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this.confirmRepeat = (0, sF.d)(lF.u), this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.layerRoot = null, this.layerOrder = 0, this.layerPoints = new WeakMap, this.page = null, this.pendingPageStart = null
        }
        install() {
          const FF = qF.d.register({
              name: "cursor",
              isActive: () => "cursor" === mH(),
              onFrame: FF => {
                this.onFrame(FF)
              },
              onDeactivate: () => {
                this.deactivate()
              },
              wakePressActs: FF => (0, qF.g)(FF) || FF === (0, CF.j)("menuConfirm") && (0, GF.F)((0, iF.b)())
            }),
            jF = (0, HH.l)((FF => {
              const jF = FF.getRoot();
              jF && this.layerPoints.delete(jF), jF === this.layerRoot && (this.layerRoot = null)
            })),
            pF = zF.l.subscribe("appManagerUpdated|activeInputDevice", (FF => {
              "gamepad" !== FF && this.active && !this.hidden && this.hide()
            }));
          return () => {
            FF(), jF(), zF.l.unsubscribe(pF), this.deactivate()
          }
        }
        getHighlighted() {
          return this.isVisible() ? this.interactive : null
        }
        isVisible() {
          return this.active && !this.hidden && (0, iF.i)()
        }
        getPoint() {
          return {
            x: this.state.x,
            y: this.state.y
          }
        }
        hide() {
          this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.Hq()
        }
        activate(FF) {
          this.active = !0, this.hidden = !1;
          const jF = OH();
          !jF || jF.root && jF.root !== FF.root ? this.jumpTo(this.hasPosition ? this.getPoint() : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          }) : (this.setLayer(FF), this.jumpTo(jF.point))
        }
        jumpTo(FF) {
          this.state = {
            x: FF.x,
            y: FF.y,
            speedRamp: 0
          }, this.hasPosition = !0, this.lastHitTestMs = -1 / 0
        }
        deactivate() {
          this.active && (this.active = !1, this.page = null, this.pendingPageStart = null, this.cancelPress(), this.clearHover(), this.draggedSlider = null, this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.Hq())
        }
        onFrame(FF) {
          const jF = qH();
          if (!jF) return;
          if (this.active || this.activate(jF), this.followPage(jF)) return;
          this.followLayer(jF);
          const pF = FF.wokeDevice ? (0, iF.b)() : null;
          if (pF && this.jumpTo(pF), !(0, iF.i)()) return void this.hide();
          const HF = (0, CF.j)("menuToggleCursor");
          if (FF.wasPressed(HF)) return qF.d.consumeButton(HF), void bH(this.getHandoff(null));
          if (this.handBackToFocus(FF)) return;
          const oF = (0, CF.j)("menuConfirm"),
            vF = (0, CF.j)("menuSecondary");
          if (FF.wasPressed((0, CF.j)("menuBack"))) return (0, GF.f)(jF.root) || (0, GF.c)(jF.root) || gH(), void this.Hq();
          if (Np(null, FF, jF)) return FF.wasReleased(oF) && this.press && (this.updateHit(!1), this.updateConfirm(FF, oF)), void this.Hq();
          if (document.pointerLockElement) return void this.hide();
          const WF = IH() ? {
              x: 0,
              y: 0
            } : (FF => {
              const jF = (FF, jF) => (FF ? 1 : 0) - (jF ? 1 : 0);
              return {
                x: jF(FF.isHeld("Right"), FF.isHeld("Left")),
                y: jF(FF.isHeld("Down"), FF.isHeld("Up"))
              }
            })(FF),
            tF = (0, gF.h)().moveDeadzone,
            KF = ((FF, jF) => {
              const pF = (0, lF.i)(FF, DF(jF));
              return Math.hypot(pF.x, pF.y)
            })(FF.leftStick, tF) > 0 || 0 !== WF.x || 0 !== WF.y;
          if (this.hidden) {
            const jF = FF.wasPressed(oF),
              pF = FF.wasPressed(vF);
            if (!KF && !OF(FF.rightStick) && !jF && !pF && !FF.wokeDevice) return void this.Hq();
            if (this.hidden = !1, this.updateHit(!1), jF || pF) return jF && (this.press = {
              kind: "ignored"
            }, FF.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.Hq()
          }
          this.movePendingPageStart(KF);
          const zF = this.getPoint();
          this.state = bF(this.state, {
            stick: FF.leftStick,
            moveDeadzone: tF,
            dpad: WF,
            dtMs: FF.dtMs,
            cursorSpeedPercent: (0, gF.h)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: this.getAssistContext()
          });
          const sF = this.state.x !== zF.x || this.state.y !== zF.y,
            ZF = [oF, vF].some((jF => FF.wasPressed(jF) || FF.wasReleased(jF)));
          (sF || ZF || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(sF), this.updateConfirm(FF, oF), this.updateSecondary(FF, vF), this.updateScroll(FF, jF), this.Hq()
        }
        followPage(FF) {
          const jF = "home" === FF.layer.kind || "gamePage" === FF.layer.kind,
            pF = this.page;
          if (this.page = jF ? {
              key: (0, HH.p)(FF.layer),
              root: FF.root
            } : null, !this.page || !pF || pF.root !== FF.root || pF.key === this.page.key) return !1;
          if (this.cancelPress(), this.secondaryArmed = !1, this.setLayer(FF), "hybrid" === hH()) return JH = null, ZH = null, RH.lock(), !0;
          const {
            key: HF
          } = this.page;
          return this.pendingPageStart = {
            root: FF.root,
            key: HF,
            returning: Fo.notePageEnteredByCursor(HF),
            enteredAtMs: performance.now()
          }, !1
        }
        movePendingPageStart(FF) {
          const jF = this.pendingPageStart;
          if (!jF) return;
          if (FF || jF.root !== this.layerRoot) return void(this.pendingPageStart = null);
          const pF = jF.returning ? Fo.recallStop(jF.root, jF.key) : null;
          if (!pF && jF.returning && performance.now() - jF.enteredAtMs < 1e3) return;
          const HF = null !== pF && void 0 !== pF ? pF : Fo.pickInitial(jF.root, {
            includeDisabled: !0,
            waitForContent: !0,
            enteredAtMs: jF.enteredAtMs
          });
          HF && (this.pendingPageStart = null, this.jumpTo((0, GF.t)(HF)))
        }
        setLayer(FF) {
          this.layerRoot = FF.root, this.layerOrder = FF.order
        }
        followLayer(FF) {
          var jF;
          if (FF.root === this.layerRoot) return;
          null !== (jF = this.layerRoot) && void 0 !== jF && jF.isConnected && this.layerPoints.set(this.layerRoot, this.getPoint()), this.cancelPress(), this.draggedSlider = null, this.secondaryArmed = !1;
          const pF = this.layerPoints.get(FF.root),
            HF = pF && FF.order <= this.layerOrder ? pF : Fo.getLayerStartPoint(FF.root);
          this.setLayer(FF), this.jumpTo(HF)
        }
        getHandoff(FF) {
          var jF;
          return {
            point: this.getPoint(),
            element: null !== (jF = this.interactive) && void 0 !== jF ? jF : this.findDraggedSliderNearby(),
            direction: FF
          }
        }
        findDraggedSliderNearby() {
          const FF = this.draggedSlider;
          if (null === FF || void 0 === FF || !FF.isConnected) return null;
          const jF = FF.getBoundingClientRect(),
            {
              y: pF
            } = this.getPoint();
          return pF >= jF.top - 40 && pF <= jF.bottom + 40 ? FF : null
        }
        handBackToFocus(FF) {
          if (!IH()) return !1;
          const jF = lF.D.find((jF => FF.wasPressed(jF)));
          return !!jF && (pF = this.getHandoff(jF), JH = lH(pF), ZH = null, RH.lock(), qF.d.handOffHeldInput(), !0);
          var pF
        }
        getAssistContext() {
          const FF = this.interactive;
          if (null === FF || void 0 === FF || !FF.isConnected) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const jF = FF.getBoundingClientRect();
          if (jF.width > .4 * window.innerWidth || jF.height > .4 * window.innerHeight) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const pF = (0, gF.h)().cursorMagnetism && !(0, rv.d)(FF) && !FF.closest("[data-pad-slider]"),
            HF = this.magnet && this.magnet !== FF && this.magnet.isConnected ? this.magnet.getBoundingClientRect() : jF;
          return {
            overInteractive: !0,
            magnetTarget: pF ? {
              x: HF.left + HF.width / 2,
              y: HF.top + HF.height / 2
            } : null
          }
        }
        updateHit(FF) {
          this.lastHitTestMs = performance.now();
          const jF = this.getPoint(),
            pF = document.elementFromPoint(jF.x, jF.y),
            HF = pF && !(0, yF.m)(pF) && (FF => {
              var jF;
              const pF = qH();
              return !(pF && !pF.root.contains(FF) && !FF.closest(".tooltip-container")) || !(null !== (jF = document.getElementById("root")) && void 0 !== jF && jF.contains(FF))
            })(pF) ? pF : null;
          if (HF !== this.hit) return (0, GF.j)(this.hit, HF, jF), this.hit = HF, void this.setInteractive(HF ? (FF => {
            const jF = FF.closest(kv);
            if (jF) {
              var pF, HF;
              const FF = null !== (pF = null === (HF = jF.parentElement) || void 0 === HF ? void 0 : HF.closest("[data-pad-focusable]")) && void 0 !== pF ? pF : jF;
              return (0, PF.u)(FF) ? {
                element: null,
                magnet: null
              } : {
                element: FF,
                magnet: jF
              }
            }
            const oF = Nv(FF);
            return {
              element: oF,
              magnet: oF
            }
          })(HF) : {
            element: null,
            magnet: null
          });
          FF && HF && (0, GF.j)(HF, HF, jF)
        }
        setInteractive(FF) {
          let {
            element: jF,
            magnet: pF
          } = FF;
          this.interactive = jF, this.magnet = pF
        }
        clearHover() {
          this.hit && (0, GF.j)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
            element: null,
            magnet: null
          })
        }
        beginPress() {
          const FF = this.hit;
          if (!FF || (0, GF.B)(FF)) return {
            kind: "ignored"
          };
          const jF = (0, LH.e)(FF),
            pF = FF.closest("[data-pad-slider]");
          return jF && pF ? {
            kind: "slider",
            slider: pF,
            adjuster: jF
          } : ((0, GF.k)(FF, this.getPoint()), {
            kind: "pointer",
            target: FF
          })
        }
        applySliderFraction(FF) {
          var jF;
          const pF = FF.slider.getBoundingClientRect(),
            HF = pF.height > pF.width,
            oF = null === (jF = FF.slider.querySelector("[data-pad-slider-handle]")) || void 0 === jF ? void 0 : jF.getBoundingClientRect(),
            vF = oF ? HF ? oF.height : oF.width : 0,
            WF = (HF ? pF.height : pF.width) - vF;
          if (WF <= 0) return;
          const tF = HF ? pF.bottom - vF / 2 - this.state.y : this.state.x - pF.left - vF / 2;
          FF.adjuster.setFraction(Math.max(0, Math.min(1, tF / WF)))
        }
        updateConfirm(FF, jF) {
          FF.wasPressed(jF) && (this.press = FF.wokeDevice ? {
            kind: "ignored"
          } : this.beginPress(), this.draggedSlider = "slider" === this.press.kind ? this.press.slider : null, this.beginRepeat());
          const pF = this.press;
          if (!pF) return;
          if (FF.isHeld(jF)) return "slider" === pF.kind && this.applySliderFraction(pF), void this.updateRepeat();
          this.press = null;
          const HF = this.repeated;
          if (this.endRepeat(), !FF.wasReleased(jF)) return void this.endPressWithoutClick(pF);
          const oF = this.getPoint(),
            vF = this.hit;
          if ("slider" === pF.kind && pF.adjuster.endDrag(), "pointer" === pF.kind) {
            const FF = null !== vF && void 0 !== vF ? vF : pF.target.isConnected ? pF.target : null;
            FF && (0, GF.n)(FF, oF);
            const jF = vF && pF.target.isConnected && !HF ? ((FF, jF) => {
              for (let pF = FF; pF; pF = pF.parentElement)
                if (pF.contains(jF)) return pF;
              return null
            })(pF.target, vF) : null;
            jF && (Fo.noteCursorActivation(jF), (0, yF.f)(jF, new MouseEvent("click", (0, GF.P)(oF, 0, 0))), (0, GF.d)(jF), (0, GF.L)(jF) && (0, GF.I)(jF))
          }
        }
        beginRepeat() {
          var FF, jF, pF;
          const HF = null !== (FF = null === (jF = this.hit) || void 0 === jF ? void 0 : jF.closest("[data-pad-repeat]")) && void 0 !== FF ? FF : null;
          this.repeatStop = HF, this.repeatKey = null !== (pF = null === HF || void 0 === HF ? void 0 : HF.getAttribute("data-pad-repeat")) && void 0 !== pF ? pF : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
        }
        updateRepeat() {
          const FF = this.repeatStop;
          if (!FF) return;
          const jF = this.hit;
          FF.isConnected && !(0, PF.u)(FF) && FF.getAttribute("data-pad-repeat") === this.repeatKey && jF && FF.contains(jF) ? FF.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, Fo.noteCursorActivation(FF), (0, yF.f)(FF, new MouseEvent("click", (0, GF.P)(this.getPoint(), 0, 0)))) : this.repeatStop = null
        }
        endRepeat() {
          this.repeatStop = null, this.repeated = !1
        }
        endPressWithoutClick(FF) {
          "slider" === FF.kind && FF.adjuster.endDrag(), "pointer" === FF.kind && FF.target.isConnected && (0, GF.n)(FF.target, this.getPoint())
        }
        cancelPress() {
          this.endRepeat(), this.press && (this.endPressWithoutClick(this.press), this.press = null)
        }
        updateSecondary(FF, jF) {
          FF.wasPressed(jF) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !FF.isHeld(jF) && (this.secondaryArmed = !1, FF.wasReleased(jF) && this.hit && (0, GF.i)(this.hit, this.getPoint(), 2))
        }
        updateScroll(FF, jF) {
          const pF = YF(FF.rightStick, FF.dtMs);
          if (0 === pF.x && 0 === pF.y) return void(this.scrollRemainder = {
            x: 0,
            y: 0
          });
          this.scrollRemainder = {
            x: this.scrollRemainder.x + pF.x,
            y: this.scrollRemainder.y + pF.y
          };
          const HF = Math.trunc(this.scrollRemainder.x),
            oF = Math.trunc(this.scrollRemainder.y);
          this.scrollRemainder = {
            x: this.scrollRemainder.x - HF,
            y: this.scrollRemainder.y - oF
          };
          const vF = this.hit;
          if (!vF) return;
          let WF = !1;
          if (0 !== oF) {
            const FF = FW(vF, "y", oF > 0 ? 1 : -1, jF);
            FF && (FF.scrollBy({
              top: oF,
              behavior: "instant"
            }), WF = !0)
          }
          if (0 !== HF) {
            const FF = FW(vF, "x", HF > 0 ? 1 : -1, jF);
            FF && (FF.scrollBy({
              left: HF,
              behavior: "instant"
            }), WF = !0)
          }
          WF && (this.lastHitTestMs = -1 / 0)
        }
        Hq() {
          wF.set({
            x: this.state.x,
            y: this.state.y,
            visible: this.isVisible(),
            pressed: null !== this.press && "ignored" !== this.press.kind
          })
        }
      },
      pW = () => {
        const FF = (0, VF.useMemo)((() => new UF), []),
          jF = (0, iF.x)();
        return (0, VF.useEffect)((() => {
          if (!jF) return;
          let pF = 0,
            HF = {
              of: null,
              atMs: 0,
              list: []
            };
          const oF = document.getElementsByClassName(MH),
            vF = FF => {
              for (const jF of [...oF]) jF !== FF && jF.classList.remove(MH)
            },
            WF = () => {
              var jF;
              pF = requestAnimationFrame(WF);
              const oF = (() => {
                const FF = Fo.getFocused();
                if (Fo.isActive() && null !== FF && void 0 !== FF && FF.isConnected) return FF;
                const jF = jW.getHighlighted();
                return null !== jF && void 0 !== jF && jF.isConnected ? jF : null
              })();
              vF(oF), oF && !oF.classList.contains(MH) && oF.classList.add(MH);
              const tF = null !== (jF = null === oF || void 0 === oF ? void 0 : oF.closest("[data-pad-reticle-box]")) && void 0 !== jF ? jF : oF;
              FF.show(tF ? ((FF, jF) => {
                let pF = FF.left,
                  HF = FF.top,
                  oF = FF.right,
                  vF = FF.bottom;
                for (const WF of jF) {
                  if (!WF) continue;
                  const FF = fF(WF);
                  pF = Math.max(pF, FF.left), HF = Math.max(HF, FF.top), oF = Math.min(oF, FF.right), vF = Math.min(vF, FF.bottom)
                }
                return oF <= pF || vF <= HF ? null : {
                  left: pF,
                  top: HF,
                  width: oF - pF,
                  height: vF - HF
                }
              })(tF.getBoundingClientRect(), (FF => {
                const jF = performance.now();
                return (HF.of !== FF || jF - HF.atMs > 500) && (HF = {
                  of: FF,
                  atMs: jF,
                  list: [mF(FF, "y"), mF(FF, "x")]
                }), HF.list
              })(tF)) : null)
            };
          return pF = requestAnimationFrame(WF), () => {
            cancelAnimationFrame(pF), vF(null), FF.hide()
          }
        }), [jF, FF]), (0, nF.jsx)(eF, {
          placer: FF,
          className: "PadFocusRing"
        })
      },
      HW = (FF, jF) => {
        FF.style.transform = `translate3d(${jF.x}px, ${jF.y}px, 0)`, FF.classList.toggle("Visible", jF.visible), FF.classList.toggle("Pressed", jF.pressed)
      },
      oW = () => {
        const FF = (0, VF.useRef)(null);
        return (0, VF.useEffect)((() => {
          const jF = wF.subscribe((jF => {
            FF.current && HW(FF.current, jF)
          }));
          return FF.current && HW(FF.current, wF.get()), jF
        }), []), (0, nF.jsx)("div", {
          ref: FF,
          className: "PadCursorView",
          "aria-hidden": "true",
          children: (0, nF.jsx)("div", {
            className: "PadCursorGlyph",
            children: "+"
          })
        })
      },
      vW = [{
        id: "google-consent",
        find: () => document.querySelector(".fc-consent-root"),
        startSelectors: [".fc-cta-do-not-consent", ".fc-cta-manage-options"]
      }],
      WW = "PadOverThirdParty",
      tW = new Set(vW.map((FF => FF.id))),
      KW = () => {
        const FF = vW.map((FF => {
            let {
              id: jF,
              find: pF,
              startSelectors: HF
            } = FF;
            return (0, HH.o)({
              id: jF,
              kind: "popup",
              getRoot: () => {
                const FF = pF(),
                  jF = FF ? ((FF, jF) => {
                    var pF;
                    for (const HF of jF) {
                      const jF = FF.querySelector(HF);
                      if (jF) return jF
                    }
                    return null !== (pF = [...FF.querySelectorAll("button")].find((FF => !FF.matches(".fc-cta-consent")))) && void 0 !== pF ? pF : null
                  })(FF, HF) : null;
                if (FF && jF && !jF.hasAttribute("data-pad-default-focus")) {
                  for (const jF of FF.querySelectorAll("[data-pad-default-focus]")) jF.removeAttribute("data-pad-default-focus");
                  for (const jF of FF.querySelectorAll("[data-pad-hint-bar-avoid]")) jF.removeAttribute("data-pad-hint-bar-avoid");
                  jF.setAttribute("data-pad-default-focus", ""), ((FF, jF) => {
                    let pF = FF;
                    for (let HF = FF.parentElement; HF && jF.contains(HF) && !(HF.getBoundingClientRect().height >= window.innerHeight / 2); HF = HF.parentElement) pF = HF;
                    return pF
                  })(jF, FF).setAttribute("data-pad-hint-bar-avoid", "")
                }
                return FF
              },
              close: null,
              memoryKey: null
            })
          })),
          jF = document.documentElement,
          pF = WF.c.onFrame((() => {
            const FF = (0, iF.i)() ? qH() : null,
              pF = !!FF && (HF = FF.layer, tW.has(HF.id));
            var HF;
            jF.classList.contains(WW) !== pF && jF.classList.toggle(WW, pF)
          }));
        return () => {
          for (const jF of FF) jF();
          pF(), jF.classList.remove(WW)
        }
      },
      zW = "PadLargePointer",
      CW = () => {
        (0, VF.useEffect)((() => {
          const FF = (0, yF.j)(document.body),
            jF = Fo.install(),
            pF = jW.install(),
            HF = KW();
          return () => {
            FF(), jF(), pF(), HF()
          }
        }), []);
        const {
          largePointer: FF
        } = (0, gF.q)(), jF = (0, dv.x)() && FF;
        return (0, VF.useEffect)((() => {
          if (jF) return document.documentElement.classList.add(zW), () => {
            document.documentElement.classList.remove(zW)
          }
        }), [jF]), (0, tF.createPortal)((0, nF.jsxs)(nF.Fragment, {
          children: [(0, nF.jsx)(uv, {}), (0, nF.jsx)(pW, {}), (0, nF.jsx)(oW, {})]
        }), document.body)
      };
    var qW = pF(10334),
      gW = pF(10354),
      iW = pF(10346);
    pF(10362);
    const lW = (FF, jF) => {
        const [pF, HF] = (0, VF.useState)(!1), [oF, vF] = (0, VF.useState)(null), WF = (0, VF.useRef)(null), tF = (0, VF.useCallback)((FF => {
          WF.current = FF, vF(FF)
        }), []), KF = (0, VF.useCallback)((() => {
          HF(!1), tF(null)
        }), [tF]), CF = (0, VF.useCallback)((() => {
          HF(!0)
        }), []), qF = (0, VF.useCallback)(((FF, jF) => {
          tF((0, iW.H)(FF, jF, WF.current))
        }), [tF]);
        (0, VF.useLayoutEffect)((() => (jF(pF), (0, nv.x)(FF, pF), zF.l.Hq(nv.q), () => {
          jF(!1), (0, nv.x)(FF, !1), zF.l.Hq(nv.q)
        })), [pF, FF, jF]), (0, Jo.h)("appManagerUpdated|activeInputDevice", (FF => {
          "gamepad" !== FF && KF()
        })), (0, Jo.h)("appManagerUpdated|gameState", (FF => {
          "inGame" !== FF && KF()
        }));
        const gF = () => {
          (0, Kp.i)() && KF()
        };
        return (0, Jo.h)("appManagerUpdated|openEverythingMenuName", gF), (0, Jo.h)("appManagerUpdated|openInGameMenuName", gF), {
          open: pF,
          picked: oF,
          pickedRef: WF,
          show: CF,
          aim: qF,
          close: KF
        }
      },
      sW = FF => {
        let {
          className: jF,
          slotCount: pF,
          picked: HF,
          slotLabel: oF,
          renderSlot: vF,
          centre: WF
        } = FF;
        const tF = Array.from({
          length: pF
        }, ((FF, jF) => jF));
        return (0, nF.jsx)("div", {
          className: dF()("EmoteWheelOverlay PadRadialWheel", jF),
          children: (0, nF.jsxs)("div", {
            className: "EmoteWheel",
            style: {
              width: 2 * iW.u + "rem",
              height: 2 * iW.u + "rem"
            },
            children: [(0, nF.jsxs)("svg", {
              className: "EmoteWheelSvg",
              viewBox: `0 0 ${iW.n} ${iW.n}`,
              children: [tF.map((FF => (0, nF.jsx)("path", {
                d: (0, iW.v)(FF, pF, iW.g, iW.j, iW.l),
                className: dF()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: FF === HF
                }),
                "aria-label": oF(FF)
              }, FF))), (0, nF.jsx)("circle", {
                className: "EmoteWheelOuterRing",
                cx: iW.g,
                cy: iW.g,
                r: iW.l
              }), (0, nF.jsx)("circle", {
                className: "EmoteWheelInnerRing",
                cx: iW.g,
                cy: iW.g,
                r: iW.j
              }), null !== HF && (0, nF.jsx)("path", {
                className: "EmoteWheelWedgeOutline",
                d: (0, iW.v)(HF, pF, iW.g, iW.j, iW.l)
              })]
            }), tF.map((FF => {
              const jF = (0, iW.A)(FF, pF);
              return (0, nF.jsx)("div", {
                className: dF()("PadRadialWheelSlot SmallTextBold", {
                  PadRadialWheelSlotPicked: FF === HF
                }),
                style: {
                  left: `calc(50% + ${iW.c*Math.cos(jF)}rem)`,
                  top: `calc(50% + ${iW.c*Math.sin(jF)}rem)`
                },
                "aria-hidden": !0,
                children: vF(FF)
              }, FF)
            })), (0, nF.jsx)("div", {
              className: "EmoteWheelHint SmallTextBold",
              children: WF
            })]
          })
        })
      },
      ZW = iv.c.length,
      yW = () => {
        const {
          t: FF
        } = (0, oF.C)(), jF = lW("chat", Mp.o), pF = (0, mv.n)();
        return (0, Jo.h)(Mp.l, (() => {
          jF.open || (0, qW.g)() || (0, gW.r)() || "inGame" !== KF.e.get("gameState") || (0, Kp.i)() || !(0, mp.c)() || jF.show()
        })), (0, Jo.h)(Mp.e, (FF => {
          jF.open && jF.aim(FF, ZW)
        })), (0, Jo.h)(Mp.j, (() => {
          var FF;
          if (!jF.open) return;
          const HF = jF.pickedRef.current;
          null !== HF ? iv.g.claim(performance.now()) && (jF.close(), null === (FF = (0, mp.c)()) || void 0 === FF || FF.sendLine(pF[HF])) : jF.close()
        })), (0, Jo.h)(Mp.g, jF.close), jF.open ? (0, nF.jsx)(sW, {
          className: "QuickChatWheel",
          slotCount: ZW,
          picked: jF.picked,
          slotLabel: FF => pF[FF],
          renderSlot: FF => pF[FF],
          centre: null !== jF.picked ? pF[jF.picked] : FF("controller:quickChatPick")
        }) : null
      },
      JW = () => {
        const {
          t: FF
        } = (0, oF.C)(), jF = lW("actionButton", gW.s), [pF, HF] = (0, VF.useState)([]);
        if ((0, Jo.h)(gW.k, (FF => {
            jF.open || (0, qW.g)() || (0, Mp.c)() || "inGame" !== KF.e.get("gameState") || (0, Kp.i)() || (HF(FF), jF.show())
          })), (0, Jo.h)(gW.e, (FF => {
            jF.open && jF.aim(FF, pF.length)
          })), (0, Jo.h)(gW.j, (() => {
            if (!jF.open) return;
            const FF = jF.pickedRef.current;
            jF.close(), null !== FF && zF.l.Hq(gW.o, pF[FF])
          })), (0, Jo.h)(gW.i, jF.close), !jF.open) return null;
        const vF = null !== jF.picked ? pF[jF.picked] : null;
        return (0, nF.jsx)(sW, {
          className: "ActionWheel",
          slotCount: pF.length,
          picked: jF.picked,
          slotLabel: jF => {
            const HF = pF[jF];
            return "reload" === HF.kind ? FF("controller:gameplayReload") : "customButton" === HF.kind ? HF.description || HF.icon : "touchButton" === HF.kind && "string" === typeof HF.label ? HF.label : ""
          },
          renderSlot: FF => (0, nF.jsx)(Qo, {
            action: pF[FF]
          }),
          centre: vF ? (0, nF.jsx)(Qo, {
            action: vF
          }) : FF("controller:actionWheelPick")
        })
      };
    var RW = pF(84);
    const DW = () => ((0, VF.useEffect)((() => {
        var FF, jF;
        const pF = (0, yF.j)(document.getElementById("root")),
          HF = (0, iF.c)(),
          oF = (() => {
            const FF = [zF.l.subscribe(po.e, (() => {
                Wo("blockBreak")
              })), zF.l.subscribe("damagedByOtherPlayer", (() => {
                Wo("damage")
              })), zF.l.subscribe("yourAttackHit", (FF => {
                let {
                  hitSelf: jF
                } = FF;
                jF || Wo("hit")
              }))],
              jF = WF.c.onActivePadChanged((FF => {
                FF && Wo("connect")
              }));
            return () => {
              for (const jF of FF) zF.l.unsubscribe(jF);
              jF()
            }
          })(),
          vF = (() => {
            const FF = new go({
              getVisitId: qo.getVisitSessionId,
              peekVisitId: qo.peekVisitSessionId,
              readReportedVisitId: () => {
                const FF = Co.l.getItem(io);
                return "string" === typeof FF ? FF : null
              },
              writeReportedVisitId: FF => {
                Co.l.setItem(io, FF)
              },
              isPadActive: iF.i,
              getPadFamily: () => {
                var FF, jF;
                return null !== (FF = null === (jF = WF.c.getActivePad()) || void 0 === jF ? void 0 : jF.family) && void 0 !== FF ? FF : null
              },
              canReport: Ko.isBloxdGa4Ready,
              getInputType: zo.b,
              qq: Ko.logControllerUsedToGtag
            });
            let jF = 0,
              pF = null;
            const HF = oF => {
                null === pF && ("notReady" !== FF.check(oF) || null !== pF || jF >= 20 || (jF++, pF = setTimeout((() => {
                  pF = null, HF(!1)
                }), 3e3)))
              },
              oF = zF.l.subscribe("appManagerUpdated|activeInputDevice", (() => {
                HF(!0)
              })),
              vF = (0, qo.onVisitStarted)((() => {
                jF = 0, HF(!0)
              }));
            return () => {
              zF.l.unsubscribe(oF), vF(), null !== pF && clearTimeout(pF)
            }
          })(),
          tF = WF.c.onFrame(((FF, jF, pF) => {
            const HF = (0, iF.n)(FF, pF);
            qF.d.dispatch(FF, jF, HF)
          }));
        let CF = null !== (FF = null === (jF = WF.c.getActivePad()) || void 0 === jF ? void 0 : jF.family) && void 0 !== FF ? FF : null;
        const lF = WF.c.onActivePadChanged((FF => {
            var jF, pF;
            (qF.d.reset(), (0, iF.s)(), zF.l.Hq(WF.b, FF), (null !== (jF = null === FF || void 0 === FF ? void 0 : FF.family) && void 0 !== jF ? jF : null) !== CF) && (CF = null !== (pF = null === FF || void 0 === FF ? void 0 : FF.family) && void 0 !== pF ? pF : null, zF.l.Hq(gF.b, (0, gF.h)()));
            !FF && (0, iF.i)() && (0, iF.t)(KF.e.get("isTouchScreen") ? "touch" : "keyboardMouse")
          })),
          sF = () => {
            "visible" !== document.visibilityState && qF.d.clear()
          },
          ZF = () => {
            qF.d.clear()
          };
        document.addEventListener("visibilitychange", sF), window.addEventListener("blur", ZF), WF.c.start(), (0, to.o)();
        const JF = null;
        return () => {
          pF(), HF(), oF(), vF(), tF(), lF(), document.removeEventListener("visibilitychange", sF), window.removeEventListener("blur", ZF), WF.c.stop(), null === JF || void 0 === JF || JF()
        }
      }), []), (0, nF.jsxs)("div", {
        className: "ControllerRoot",
        children: [(0, nF.jsx)(fo, {}), (0, nF.jsx)(Go, {}), (0, nF.jsx)(So, {}), (0, nF.jsx)(Vv, {}), (0, nF.jsx)(CW, {}), (0, nF.jsx)(yW, {}), (0, nF.jsx)(JW, {})]
      })),
      hW = () => RW.featureFlags.useControllerSupport ? (0, nF.jsx)(DW, {}) : null;
    var bW = pF(9754),
      OW = pF(10364);
    const YW = new Set(to.k),
      XW = FF => `${OW.m}${(0,gF.j)()}/${FF}`,
      QW = FF => {
        if (!(0, OW.k)(FF)) return null;
        const [jF, pF] = FF.slice(OW.m.length).split("/");
        return (0, bW.e)(jF) && YW.has(pF) ? (0, to.g)(jF, pF) : null
      };
    var mW = pF(10367);
    const IW = () => {
        const {
          t: FF
        } = (0, oF.C)(), jF = (0, iF.x)(), {
          gameState: pF,
          isUiHidden: HF
        } = (0, KF.p)(["gameState", "isUiHidden"]), {
          hideButtonHints: vF,
          sneakMode: WF
        } = (0, gF.q)(), [tF, zF] = (0, VF.useState)(mW.e);
        return (0, Jo.h)(xo.q, zF), jF && !HF && "inGame" === pF && tF ? (0, nF.jsxs)("div", {
          className: "PadSneakChip SmallTextBold",
          children: [!vF && (0, nF.jsx)(Yo, {
            glyph: (0, CF.j)("toggle" === WF ? "sneak" : "sneakToggle")
          }), (0, nF.jsx)("span", {
            children: FF("controller:gameplaySneaking")
          })]
        }) : null
      },
      MW = 12,
      TW = FF => {
        let {
          trigger: jF,
          className: pF,
          children: HF
        } = FF;
        const oF = (0, VF.useRef)(null);
        return (0, VF.useEffect)((() => {
          let FF = 0;
          const pF = mF(jF, "y"),
            HF = () => {
              FF = requestAnimationFrame(HF);
              const vF = oF.current;
              if (!vF || null === jF || void 0 === jF || !jF.isConnected) return;
              const {
                left: WF,
                top: tF
              } = function(FF, jF, pF) {
                let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                  oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const vF = FF.left + FF.width / 2,
                  WF = Math.max(MW, pF.width - MW - jF.width),
                  tF = Math.min(Math.max(vF - jF.width / 2, MW), WF),
                  KF = pF.height - HF;
                let zF = 0,
                  CF = KF;
                if (oF) {
                  const FF = Math.max(0, oF.top),
                    HF = Math.min(KF, oF.bottom);
                  HF - FF >= Math.max(pF.height / 2, jF.height + 24) && (zF = FF, CF = HF)
                }
                const qF = FF.top + FF.height / 2 < (zF + CF) / 2 ? CF - MW - jF.height : zF + MW;
                return {
                  left: tF,
                  top: Math.max(MW, qF)
                }
              }(jF.getBoundingClientRect(), {
                width: vF.offsetWidth,
                height: vF.offsetHeight
              }, {
                width: window.innerWidth,
                height: window.innerHeight
              }, parseFloat(document.documentElement.style.getPropertyValue(ev)) || 0, null !== pF && void 0 !== pF && pF.isConnected ? pF.getBoundingClientRect() : null);
              vF.style.transform = `translate3d(${Math.round(WF)}px, ${Math.round(tF)}px, 0)`, vF.style.visibility = "visible"
            };
          return HF(), () => {
            cancelAnimationFrame(FF)
          }
        }), [jF]), (0, nF.jsx)("div", {
          ref: oF,
          className: pF,
          style: {
            position: "fixed",
            left: 0,
            top: 0,
            visibility: "hidden"
          },
          children: HF
        })
      };
    var LW = pF(1550),
      xW = pF(10372),
      fW = pF(1665),
      aW = pF(10381),
      VW = pF(10383);
    const EW = {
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
      dW = () => {
        const {
          t: FF
        } = (0, oF.C)(), jF = (0, iF.x)(), pF = (0, xW.c)(), HF = (0, Ao.h)("_tasks"), vF = (0, Ao.h)("_availableLeaderboards");
        if (!jF) return null;
        const WF = (FF => {
          let {
            hasShop: jF,
            hasTasksOrLeaderboards: pF,
            canInvite: HF
          } = FF;
          const oF = [];
          return jF && oF.push("shop"), pF && oF.push("tasks"), HF && oF.push("invite"), oF.push("leave"), oF
        })({
          hasShop: pF,
          hasTasksOrLeaderboards: !(!HF && !vF),
          canInvite: !!RW.featureFlags.canUseInviteLinks
        });
        return (0, nF.jsx)("div", {
          className: "PadLobbyShortcuts",
          children: WF.map((jF => {
            const {
              icon: pF,
              labelKey: HF
            } = EW[jF], oF = "leave" === jF ? fW.H : fW.f;
            return (0, nF.jsx)(oF, {
              className: "PadLobbyShortcut",
              onClick: () => {
                (FF => {
                  switch (FF) {
                    case "shop":
                      return zF.l.Hq(VW.m), void KF.e.set({
                        openEverythingMenuName: tp.q.SHOP
                      });
                    case "tasks":
                      return void zF.l.Hq("toggleMenu", "retentionFeatures");
                    case "invite":
                      return void zF.l.Hq("toggleMenu", "inviteLink");
                    case "leave":
                      (0, aW.e)()
                  }
                })(jF)
              },
              children: (0, nF.jsxs)("div", {
                className: "PadLobbyShortcutInner",
                children: [(0, nF.jsx)(LW.e, {
                  name: pF
                }), (0, nF.jsx)("span", {
                  children: FF(HF)
                })]
              })
            }, jF)
          }))
        })
      };
    var nW = pF(2273);
    const BW = lF.z,
      AW = ["forward", "backward", "left", "right", "sprint"],
      UW = FF => FF.ctrlKey || FF.altKey || "Alt" === FF.key || "ArrowUp" === FF.key || "ArrowDown" === FF.key || "Tab" === FF.code || "/" === FF.key || "Slash" === FF.code;
    class eW {
      constructor() {
        this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(lF.X).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
      }
      setArmed(FF) {
        this.armed = FF
      }
      blocksGameplay() {
        return this.armed || this.consumeNextFrame
      }
      onKeyDown(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return !this.armed || jF ? !FF.repeat && this.swallowedKeys.delete(FF.code) ? {
          swallow: !1,
          continues: !1
        } : {
          swallow: this.swallowedKeys.has(FF.code),
          continues: !1
        } : "Escape" === FF.key || FF.repeat && !this.swallowedKeys.has(FF.code) ? {
          swallow: !1,
          continues: !1
        } : pF ? {
          swallow: !1,
          continues: !0
        } : (this.swallowedKeys.add(FF.code), {
          swallow: !0,
          continues: (0, iF.g)(FF)
        })
      }
      onKeyUp(FF) {
        return this.swallowedKeys.delete(FF.code)
      }
      forgetKeys() {
        this.swallowedKeys.clear()
      }
      onPadFrame(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const oF = (0, lF.r)(FF.values, this.previousHeld),
          vF = null === pF ? -1 : (0, lF.l)(pF),
          WF = vF >= 0 && oF[vF] && !this.previousHeld[vF],
          tF = oF.some(((FF, jF) => FF && !this.previousHeld[jF] && jF !== vF)),
          KF = Math.hypot(FF.leftStick.x, FF.leftStick.y) >= BW,
          zF = Math.hypot(FF.rightStick.x, FF.rightStick.y) >= BW,
          CF = KF && !this.leftStickWasPressed || zF && !this.rightStickWasPressed;
        this.previousHeld = oF, this.leftStickWasPressed = KF, this.rightStickWasPressed = zF;
        let qF = !1;
        this.consumeNextFrame && (this.consumeNextFrame = !1, qF = !0);
        const gF = !jF && WF && !HF,
          iF = !gF && this.armed && !jF && (tF || CF);
        return (gF || iF) && (this.consumeNextFrame = !0, this.consumeAfterContinue = iF, qF = !0), {
          continues: iF,
          back: gF,
          consumeHeld: qF
        }
      }
      consumeLeavesMoveStick() {
        return this.consumeAfterContinue
      }
    }
    const GW = new Set([...nW.j, ...nW.C]),
      SW = FF => ((FF, jF, pF) => {
        const HF = Object.keys(jF).filter((HF => !pF.has(HF) && jF[HF].includes(FF)));
        return HF.length > 0 && HF.every((FF => AW.includes(FF)))
      })(FF, nW.v, GW),
      wW = (FF, jF, pF) => {
        const HF = new eW,
          oF = FF => {
            if (!FF.isTrusted) return;
            const {
              swallow: pF,
              continues: oF
            } = HF.onKeyDown(FF, !(0, iF.B)(FF) || (0, jo.h)() || (0, Kp.i)(), SW(FF.code));
            pF && (FF.stopImmediatePropagation(), UW(FF) && FF.preventDefault()), oF && ((0, iF.t)("keyboardMouse"), jF())
          },
          vF = FF => {
            FF.isTrusted && HF.onKeyUp(FF) && (FF.stopImmediatePropagation(), UW(FF) && FF.preventDefault())
          },
          tF = () => {
            HF.forgetKeys()
          };
        window.addEventListener("keydown", oF, !0), window.addEventListener("keyup", vF, !0), window.addEventListener("blur", tF);
        const KF = WF.c.onFrame((FF => {
            const oF = qF.d.getActiveConsumerName(),
              vF = pF(),
              WF = vF ? (0, CF.j)("menuBack") : null,
              tF = null !== oF && "gameplay" !== oF,
              {
                continues: KF,
                back: zF,
                consumeHeld: lF
              } = HF.onPadFrame(FF, tF, WF, (0, iF.j)(FF));
            if (lF) {
              const FF = (0, gF.h)().swapSticks ? "right" : "left";
              qF.d.consumeAllHeld(HF.consumeLeavesMoveStick() ? FF : null)
            }
            zF ? null === vF || void 0 === vF || vF() : KF && jF()
          })),
          zF = (0, jo.l)(`pressToContinue:${FF}`, (() => HF.blocksGameplay()));
        return {
          setArmed: FF => {
            HF.setArmed(FF)
          },
          dispose: () => {
            window.removeEventListener("keydown", oF, !0), window.removeEventListener("keyup", vF, !0), window.removeEventListener("blur", tF), KF(), zF()
          }
        }
      };
    var cW = pF(6274),
      uW = pF(5006),
      rW = pF(4638),
      kW = pF(9757);
    const PW = FF => {
        let {
          text: jF
        } = FF;
        return (0, nF.jsx)("div", {
          className: "ControllerSettingsHeading",
          children: jF
        })
      },
      NW = FF => {
        let {
          label: jF,
          hint: pF,
          options: HF,
          value: vF,
          onChange: WF
        } = FF;
        const {
          t: tF
        } = (0, oF.C)();
        return (0, nF.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, nF.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: [(0, nF.jsxs)("div", {
              className: "ControllerChoiceText",
              children: [(0, nF.jsx)("div", {
                className: "SliderText",
                children: jF
              }), pF && (0, nF.jsx)("div", {
                className: "ControllerSettingsHint",
                children: pF
              })]
            }), (0, nF.jsx)(rW.e, {
              options: HF.map((FF => ({
                label: "label" in FF ? FF.label : tF(FF.labelKey),
                value: FF.value
              }))),
              value: vF,
              onChange: FF => {
                WF(FF.value)
              }
            })]
          })
        })
      },
      Ft = FF => {
        let {
          settingKey: jF,
          label: pF,
          range: HF,
          format: oF
        } = FF;
        const vF = (0, gF.q)();
        return (0, nF.jsx)(cW.g, {
          name: pF,
          min: HF.min,
          max: HF.max,
          step: HF.step,
          padStep: HF.step,
          initValue: vF[jF],
          format: oF,
          onChange: FF => {
            (0, gF.n)({
              [jF]: (0, kW.w)(FF, HF)
            })
          }
        })
      };
    var jt = pF(10387),
      pt = pF(10393);
    const Ht = FF => FF instanceof DOMException && ("SecurityError" === FF.name || "NotAllowedError" === FF.name),
      ot = FF => {
        const [jF] = [...FF.controllers].sort(((FF, jF) => pt.r[FF] - pt.r[jF]));
        return pt.n[jF]
      },
      vt = FF => {
        (0, jt.b)().allowPhoneMotion().catch((jF => {
          FF && Ht(jF) ? FF() : console.warn("Could not enable the motion sensor", jF)
        }))
      },
      Wt = {
        waiting: "controller:settingsGyroPhoneWaiting",
        noSensor: "controller:settingsGyroPhoneNoSensor",
        on: "controller:settingsGyroPhoneOn",
        denied: "controller:settingsGyroPhoneDenied"
      },
      tt = FF => {
        let {
          status: jF
        } = FF;
        const {
          t: pF
        } = (0, oF.C)(), [HF, vF] = (0, VF.useState)(null), WF = `${jF.controllers.join(",")}|${jF.phoneMotion}`;
        (0, VF.useEffect)((() => {
          vF(null)
        }), [WF]);
        const tF = () => {
          (0, jt.b)().connectController().then((FF => {
            vF(FF > 0 ? "openFailed" : null)
          })).catch((FF => {
            Ht(FF) ? vF("needsClick") : console.warn("Could not connect motion controller", FF)
          }))
        };
        if (jF.hidSupported) {
          let FF = pF("controller:settingsGyroConnectHint");
          return "needsClick" === HF ? FF = pF("controller:settingsGyroConnectNeedsClick") : "openFailed" === HF ? FF = pF("controller:settingsGyroOpenFailed") : jF.controllers.length > 0 && (FF = pF("controller:settingsGyroConnected", {
            name: ot(jF)
          })), (0, nF.jsx)("div", {
            className: "SettingBox ControllerChoiceSetting",
            children: (0, nF.jsxs)("div", {
              className: "ControllerChoiceRow",
              children: [(0, nF.jsx)("div", {
                className: "ControllerSettingsHint",
                children: FF
              }), (0, nF.jsx)(fW.f, {
                onClick: tF,
                children: pF("controller:settingsGyroConnect")
              })]
            })
          })
        }
        if ("needsPermission" === jF.phoneMotion) return (0, nF.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, nF.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: ["needsTap" === HF && (0, nF.jsx)("div", {
              className: "ControllerSettingsHint",
              children: pF("controller:settingsGyroAllowNeedsTap")
            }), (0, nF.jsx)(fW.f, {
              onClick: () => {
                vt((() => {
                  vF("needsTap")
                }))
              },
              children: pF("controller:settingsGyroAllowMotion")
            })]
          })
        });
        const KF = Wt[jF.phoneMotion];
        return KF ? (0, nF.jsx)("div", {
          className: "ControllerSettingsHint",
          children: pF(KF)
        }) : null
      },
      Kt = () => {
        const {
          t: FF
        } = (0, oF.C)(), jF = (0, gF.q)(), pF = (0, jt.c)(), HF = (0, iF.y)(), vF = !pF.hidSupported && pF.phoneSupported && !pF.padConnected, WF = (pF.hidSupported || pF.phoneSupported) && !vF, tF = (0, CF.j)("pause");
        return (0, nF.jsxs)(nF.Fragment, {
          children: [(0, nF.jsx)(PW, {
            text: FF("controller:settingsGyro")
          }), vF && (0, nF.jsx)("div", {
            className: "ControllerSettingsHint",
            children: FF("controller:settingsGyroPhoneNeedsController")
          }), !WF && !vF && (0, nF.jsx)("div", {
            className: "ControllerSettingsHint",
            children: FF(pF.hidBlocked || pF.phoneBlocked ? "controller:settingsGyroBlocked" : "controller:settingsGyroUnsupported")
          }), WF && (0, nF.jsx)(cW.e, {
            label: FF(pF.hidSupported ? "controller:settingsGyroToggle" : "controller:settingsGyroTogglePhone"),
            checked: jF.gyroAiming,
            onClick: FF => {
              var jF, pF;
              (0, gF.n)({
                gyroAiming: FF
              });
              const HF = null === (jF = null === (pF = navigator.userActivation) || void 0 === pF ? void 0 : pF.isActive) || void 0 === jF || jF;
              if (!FF || !HF) return;
              const oF = (0, jt.b)(),
                vF = oF.getStatus();
              vF.hidSupported ? oF.connectControllerIfNoneGranted().catch((FF => {
                console.warn("Motion controller picker unavailable", FF)
              })) : "needsPermission" === vF.phoneMotion && vt()
            },
            circleInfoText: FF(pF.hidSupported ? "controller:settingsGyroToggleInfo" : "controller:settingsGyroToggleInfoPhone")
          }), WF && pF.hidSupported && (0, nF.jsx)("div", {
            className: "ControllerSettingsHint",
            children: FF("controller:settingsGyroSteamHint")
          }), WF && jF.gyroAiming && (0, nF.jsxs)(nF.Fragment, {
            children: [(0, nF.jsx)(tt, {
              status: pF
            }), (0, nF.jsx)(Ft, {
              settingKey: "gyroSensitivity",
              label: FF("controller:settingsGyroSensitivity"),
              range: kW.M,
              format: kW.F
            }), (0, nF.jsx)(NW, {
              label: FF("controller:settingsGyroActivation"),
              hint: "aiming" === jF.gyroActivation && (0, nF.jsx)(uW.e, {
                text: FF("controller:settingsGyroAimingHint", {
                  button: uW.h
                }),
                glyph: (0, CF.j)("use")
              }),
              options: kW.J,
              value: jF.gyroActivation,
              onChange: FF => {
                (0, gF.n)({
                  gyroActivation: FF
                })
              }
            }), "button" === jF.gyroActivation && (0, nF.jsx)(NW, {
              label: FF("controller:settingsGyroButton"),
              hint: FF("controller:settingsGyroButtonHint"),
              options: kW.p.filter((FF => FF !== tF || FF === jF.gyroButton)).map((FF => ({
                label: Oo(HF, FF),
                value: FF
              }))),
              value: jF.gyroButton,
              onChange: FF => {
                (0, gF.n)({
                  gyroButton: FF
                })
              }
            })]
          })]
        })
      };
    var zt = pF(2150);
    const Ct = () => {
      const {
        t: FF
      } = (0, oF.C)(), jF = (0, gF.q)(), pF = (0, iF.y)();
      return (0, nF.jsxs)(nF.Fragment, {
        children: [(0, nF.jsx)(PW, {
          text: FF("controller:settingsAccessibility")
        }), (0, nF.jsx)(cW.e, {
          label: FF("controller:settingsSwapConfirmBack"),
          checked: (0, CF.H)(jF.swapConfirmBack, pF),
          onClick: FF => {
            (0, gF.n)({
              swapConfirmBack: FF === (0, CF.H)(null, pF) ? null : FF
            }), zt.k.showMessage({
              translationKey: "controller:settingsSwapToast"
            })
          },
          circleInfoText: FF("controller:settingsSwapConfirmBackInfo")
        }), (0, nF.jsx)(NW, {
          label: FF("controller:settingsButtonRepeat"),
          hint: FF("controller:settingsButtonRepeatHint"),
          options: kW.l,
          value: jF.buttonRepeat,
          onChange: FF => {
            (0, gF.n)({
              buttonRepeat: FF
            })
          }
        }), (0, nF.jsx)(NW, {
          label: FF("controller:settingsTapHoldTime"),
          hint: FF("controller:settingsTapHoldTimeHint"),
          options: kW.qb,
          value: jF.tapHoldTime,
          onChange: FF => {
            (0, gF.n)({
              tapHoldTime: FF
            })
          }
        }), (0, nF.jsx)(NW, {
          label: FF("controller:settingsEmoteButton"),
          hint: FF("wheel" === jF.emoteButton ? "controller:settingsEmoteButtonWheelHint" : "controller:settingsEmoteButtonTapHoldHint"),
          options: kW.B,
          value: jF.emoteButton,
          onChange: FF => {
            (0, gF.n)({
              emoteButton: FF
            })
          }
        }), (0, nF.jsx)(NW, {
          label: FF("controller:settingsAttackMode"),
          hint: FF("toggle" === jF.attackMode ? "controller:settingsAttackToggleHint" : "controller:settingsAttackHoldHint"),
          options: kW.k,
          value: jF.attackMode,
          onChange: FF => {
            (0, gF.n)({
              attackMode: FF
            })
          }
        }), (0, nF.jsx)(cW.e, {
          label: FF("controller:settingsLargePointer"),
          checked: jF.largePointer,
          onClick: FF => {
            (0, gF.n)({
              largePointer: FF
            })
          },
          circleInfoText: FF("controller:settingsLargePointerInfo")
        })]
      })
    };
    var qt = pF(10402);
    const gt = new class {
        constructor(FF) {
          this.router = FF, this.current = null
        }
        claim(FF, jF) {
          const pF = this.current;
          pF && (this.current = null, pF.release(), pF.onTakenOver());
          const HF = this.router.register({
              ...FF,
              name: "capture"
            }),
            oF = {
              release: HF,
              onTakenOver: jF
            };
          return this.current = oF, () => {
            this.current === oF && (this.current = null), HF()
          }
        }
      }(qF.d),
      it = FF => {
        (0, VF.useEffect)((() => {
          if (!FF) return;
          const jF = FF();
          let pF = !1;
          const HF = () => {
              pF || (pF = !0, jF.onEnd())
            },
            oF = gt.claim({
              isActive: () => !pF,
              onFrame: FF => {
                jF.onFrame(FF, HF)
              }
            }, HF),
            vF = void 0 === jF.timeoutMs ? void 0 : window.setTimeout(HF, jF.timeoutMs),
            WF = FF => {
              "Escape" === FF.key && (FF.preventDefault(), FF.stopPropagation(), HF())
            };
          return window.addEventListener("keydown", WF, !0), () => {
            pF = !0, oF(), window.clearTimeout(vF), window.removeEventListener("keydown", WF, !0)
          }
        }), [FF])
      },
      lt = FF => {
        let {
          row: jF,
          capturing: pF,
          onCapture: HF,
          holdFillRef: vF,
          onRebind: WF,
          swapped: tF
        } = FF;
        const {
          t: KF
        } = (0, oF.C)();
        if ("fixed" === jF.kind) return (0, nF.jsx)("div", {
          className: "ControlRow PadControlRow PadControlRowFixed",
          children: (0, nF.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, nF.jsx)("div", {
              className: "ControlName",
              children: KF(jF.labelKey)
            }), (0, nF.jsx)("div", {
              className: "ControlBindingsContainer",
              children: (0, nF.jsx)("div", {
                className: "ControlBindingsList",
                children: (0, nF.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  children: (0, nF.jsx)(Yo, {
                    glyph: "move" === jF.stick ? (0, CF.t)() : (0, CF.q)()
                  })
                })
              })
            })]
          })
        });
        const {
          action: zF
        } = jF, qF = (0, CF.j)(zF), gF = (0, CF.l)(zF), iF = qF !== gF && (0, CF.d)(zF, gF);
        return (0, nF.jsxs)("div", {
          className: dF()("ControlRow PadControlRow", {
            Capturing: pF
          }),
          children: [(0, nF.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, nF.jsx)("div", {
              className: "ControlName",
              children: KF(kW.g[zF])
            }), (0, nF.jsxs)("div", {
              className: "ControlBindingsContainer",
              children: [!pF && (0, nF.jsxs)("div", {
                className: "ControlBindingsList",
                children: [(0, nF.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    HF(zF)
                  },
                  children: (0, nF.jsx)(Yo, {
                    glyph: qF
                  })
                }), iF && (0, nF.jsx)("div", {
                  className: "ControlBinding PadBindingReset",
                  title: KF("controller:settingsReset"),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    WF(zF, gF)
                  },
                  children: (0, nF.jsx)(LW.e, {
                    name: "arrows-rotate"
                  })
                })]
              }), pF && (0, nF.jsxs)("div", {
                className: "ControlBindingAddInput",
                children: [(0, nF.jsxs)("div", {
                  className: "PadCaptureBox",
                  children: [(0, nF.jsx)("span", {
                    children: KF("controller:settingsCapturePrompt")
                  }), (0, nF.jsx)("div", {
                    ref: vF,
                    className: "PadCaptureHoldFill"
                  })]
                }), (0, nF.jsx)("div", {
                  className: "ControlBindingAddCancel",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    HF(null)
                  },
                  children: "\xd7"
                })]
              }), pF && (0, nF.jsx)("div", {
                className: "PadCaptureHint",
                children: (0, nF.jsx)(uW.e, {
                  text: KF((0, CF.d)(zF, (0, CF.j)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
                    button: uW.h
                  }),
                  glyph: (0, CF.j)("menuBack")
                })
              })]
            })]
          }), tF.map((FF => (0, nF.jsx)("div", {
            className: "ControlRowWarning PadSwapNotice",
            children: (0, nF.jsx)(uW.e, {
              text: KF("controller:settingsSwapNotice", {
                action: KF(kW.g[FF]),
                button: uW.h
              }),
              glyph: (0, CF.j)(FF)
            })
          }, FF))), pF && (0, nF.jsx)("div", {
            className: "PadCaptureTimer",
            style: {
              animationDuration: `${kW.s}ms`
            }
          })]
        })
      },
      st = [],
      Zt = FF => {
        let {
          layoutSetting: jF
        } = FF;
        const {
          t: pF
        } = (0, oF.C)(), HF = (0, gF.q)();
        (0, iF.y)();
        const vF = (0, VF.useRef)(null),
          [WF, tF] = (0, VF.useState)(null),
          KF = (0, VF.useCallback)(((FF, jF) => {
            const pF = (0, gF.h)().bindings;
            (0, CF.D)(FF, jF);
            const HF = (0, CF.w)(pF, FF);
            tF(HF.length > 0 ? {
              action: FF,
              swapped: HF
            } : null)
          }), []),
          [zF, sF] = ((FF, jF) => {
            const [pF, HF] = (0, VF.useState)(null), oF = (0, VF.useMemo)((() => pF ? () => {
              const oF = (0, CF.j)("menuBack"),
                vF = new kW.e(oF, (0, CF.j)("menuConfirm"), (FF => (0, CF.d)(pF, FF)));
              return {
                onFrame: (HF, WF) => {
                  var tF;
                  const KF = HF.frame.timestampMs,
                    zF = vF.update({
                      ...HF,
                      isDown: FF => (0, lF.K)(HF.frame.values, FF)
                    }, KF);
                  null === (tF = FF.current) || void 0 === tF || tF.style.setProperty("width", 100 * vF.getBindHoldProgress(KF) + "%"), zF && ("bind" === zF.kind ? (qF.d.consumeButton(zF.button), jF(pF, zF.button)) : qF.d.consumeButton(oF), WF())
                },
                onEnd: () => {
                  HF(null)
                },
                timeoutMs: kW.s
              }
            } : null), [pF, FF, jF]);
            return it(oF), [pF, HF]
          })(vF, KF),
          ZF = FF => {
            FF && tF(null), sF(FF)
          };
        (0, VF.useEffect)((() => {
          if (!WF) return;
          const FF = window.setTimeout((() => {
            tF(null)
          }), kW.nb);
          return () => {
            window.clearTimeout(FF)
          }
        }), [WF]);
        const yF = !HF.swapSticks && 0 === Object.keys(HF.bindings).length;
        return (0, nF.jsxs)("div", {
          className: "ControlsContainer PadControlsContainer",
          children: [(0, nF.jsx)("div", {
            className: "SliderText",
            children: pF("controller:settingsRemap")
          }), (0, nF.jsx)("div", {
            className: "ControllerSettingsHint",
            children: pF("controller:settingsRemapHint")
          }), (0, nF.jsx)(fW.H, {
            className: "ResetBindingsButton PadResetAllButton",
            disabled: yF,
            onClick: () => {
              ZF(null), tF(null), (0, CF.G)()
            },
            children: pF("controller:settingsResetAll")
          }), jF, kW.hb.map(((FF, jF) => (0, nF.jsx)(qt.b, {
            title: pF(FF.titleKey),
            defaultOpen: 0 === jF,
            children: FF.rows.map((FF => (0, nF.jsx)(lt, {
              row: FF,
              capturing: "action" === FF.kind && FF.action === zF,
              onCapture: ZF,
              holdFillRef: vF,
              onRebind: KF,
              swapped: "action" === FF.kind && (null === WF || void 0 === WF ? void 0 : WF.action) === FF.action ? WF.swapped : st
            }, "action" === FF.kind ? FF.action : FF.labelKey)))
          }, FF.titleKey)))]
        })
      },
      yt = FF => {
        let {
          deadzone: jF,
          dotRef: pF,
          labelKey: HF
        } = FF;
        const {
          t: vF
        } = (0, oF.C)();
        return (0, nF.jsxs)("div", {
          className: "ControllerTesterStick",
          children: [(0, nF.jsxs)("div", {
            className: "ControllerTesterStickCircle",
            children: [(0, nF.jsx)("div", {
              className: "ControllerTesterDeadzone",
              style: {
                width: 100 * jF + "%",
                height: 100 * jF + "%"
              }
            }), (0, nF.jsx)("div", {
              ref: pF,
              className: "ControllerTesterDot"
            })]
          }), (0, nF.jsx)("div", {
            className: "ControllerTesterStickLabel",
            children: vF(HF)
          })]
        })
      },
      Jt = (FF, jF, pF, HF) => {
        var oF;
        FF && (FF.style.left = 50 + 50 * Math.max(-1, Math.min(1, jF.x)) + "%", FF.style.top = 50 + 50 * Math.max(-1, Math.min(1, jF.y)) + "%", null === (oF = FF.parentElement) || void 0 === oF || oF.classList.toggle("Active", HF || Math.hypot(jF.x, jF.y) > pF))
      },
      Rt = FF => {
        const jF = {
            deadzone: FF.moveDeadzone,
            labelKey: "controller:settingsActionMove"
          },
          pF = {
            deadzone: FF.lookDeadzone,
            labelKey: "controller:settingsActionLook"
          };
        return FF.swapSticks ? {
          left: pF,
          right: jF
        } : {
          left: jF,
          right: pF
        }
      },
      Dt = () => {
        const {
          t: FF
        } = (0, oF.C)(), jF = (() => {
          const [FF, jF] = (0, VF.useState)((() => WF.c.getActivePad()));
          return (0, Jo.h)(WF.b, (() => {
            jF(WF.c.getActivePad())
          })), FF
        })(), pF = Rt((0, gF.q)()), HF = (0, VF.useRef)(null), vF = (0, VF.useRef)(null), tF = (0, VF.useRef)([]), KF = (0, VF.useRef)(null), zF = (0, VF.useRef)(null), [iF, sF] = (FF => {
          const [jF, pF] = (0, VF.useState)(!1), HF = (0, VF.useMemo)((() => jF ? () => {
            const jF = (0, CF.j)("menuBack"),
              HF = new kW.f;
            return {
              onFrame: (pF, oF) => {
                var vF;
                const WF = HF.update({
                  pressed: pF.wasPressed(jF),
                  dz: pF.isHeld(jF)
                }, pF.frame.timestampMs);
                null === (vF = FF.current) || void 0 === vF || vF.style.setProperty("width", 100 * WF + "%"), WF >= 1 && (qF.d.consumeButton(jF), oF())
              },
              onEnd: () => {
                pF(!1)
              }
            }
          } : null), [jF, FF]);
          return it(HF), [jF, pF]
        })(vF);
        (0, VF.useEffect)((() => {
          const FF = FF => {
            for (const pF of lF.Z) {
              const jF = (0, lF.l)(pF),
                HF = tF.current[jF];
              if (!HF) continue;
              const oF = FF.values[jF];
              HF.classList.toggle("Pressed", oF >= lF.z), (0, lF.N)(jF) && HF.style.setProperty("--trigger-fill", `${Math.round(100*oF)}%`)
            }
            const jF = Rt((0, gF.h)());
            Jt(KF.current, FF.leftStick, jF.left.deadzone, FF.values[(0, lF.l)("LS")] >= lF.z), Jt(zF.current, FF.rightStick, jF.right.deadzone, FF.values[(0, lF.l)("RS")] >= lF.z)
          };
          return jF || FF((0, lF.y)()), WF.c.onFrame(FF)
        }), [jF]), (0, VF.useEffect)((() => {
          jF || sF(!1)
        }), [jF, sF]), (0, VF.useEffect)((() => {
          var FF;
          iF && (null === (FF = HF.current) || void 0 === FF || FF.scrollIntoView({
            block: "nearest"
          }))
        }), [iF]);
        const ZF = kW.ab.find((FF => FF.value === (null === jF || void 0 === jF ? void 0 : jF.family)));
        return (0, nF.jsxs)("div", {
          ref: HF,
          className: dF()("SettingBox ControllerTester", {
            Testing: iF
          }),
          children: [(0, nF.jsxs)("div", {
            className: "ControllerTesterHeader",
            children: [(0, nF.jsxs)("div", {
              className: "ControllerTesterInfo",
              children: [jF && (0, nF.jsx)("div", {
                children: FF("controller:settingsTesterFamily", {
                  family: ZF ? FF(ZF.labelKey) : jF.family
                })
              }), jF && (0, nF.jsx)("div", {
                className: "ControllerTesterPadId",
                children: jF.id
              }), !jF && (0, nF.jsx)("div", {
                children: FF("controller:settingsTesterNoPad")
              })]
            }), (jF || iF) && (0, nF.jsx)(fW.f, {
              className: "ControllerTesterToggle",
              onClick: () => {
                sF(!iF)
              },
              children: FF(iF ? "controller:settingsTesterStop" : "controller:settingsTesterStart")
            })]
          }), jF && !iF && (0, nF.jsx)("div", {
            className: "ControllerSettingsHint",
            children: FF("controller:settingsTesterHint")
          }), iF && (0, nF.jsxs)("div", {
            className: "ControllerTesterBanner",
            children: [(0, nF.jsx)(uW.e, {
              text: FF("controller:settingsTesterTesting", {
                button: uW.h
              }),
              glyph: (0, CF.j)("menuBack")
            }), (0, nF.jsx)("div", {
              ref: vF,
              className: "ControllerTesterExitFill"
            })]
          }), (0, nF.jsxs)("div", {
            className: "ControllerTesterBody",
            children: [(0, nF.jsx)(yt, {
              deadzone: pF.left.deadzone,
              dotRef: KF,
              labelKey: pF.left.labelKey
            }), (0, nF.jsx)("div", {
              className: "ControllerTesterButtons",
              children: lF.Z.map((FF => {
                const pF = (0, lF.l)(FF);
                return (0, nF.jsx)("div", {
                  ref: FF => {
                    tF.current[pF] = FF
                  },
                  className: (0, lF.N)(pF) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
                  children: (0, nF.jsx)(Yo, {
                    glyph: FF,
                    family: null === jF || void 0 === jF ? void 0 : jF.family
                  })
                }, FF)
              }))
            }), (0, nF.jsx)(yt, {
              deadzone: pF.right.deadzone,
              dotRef: zF,
              labelKey: pF.right.labelKey
            })]
          })]
        })
      },
      ht = (0, VF.memo)((function() {
        const {
          t: FF
        } = (0, oF.C)(), jF = (0, gF.q)(), [pF, HF] = (0, VF.useState)(!1);
        return (0, VF.useEffect)((() => {
          if (!pF) return;
          const FF = window.setTimeout((() => {
            HF(!1)
          }), kW.nb);
          return () => {
            window.clearTimeout(FF)
          }
        }), [pF]), (0, nF.jsxs)("div", {
          className: "SettingsMenuRightInner ControllerCategory",
          children: [(0, nF.jsx)(PW, {
            text: FF("controller:settingsLook")
          }), (0, nF.jsx)(Ft, {
            settingKey: "lookSensitivityX",
            label: FF("controller:settingsLookSensitivityX"),
            range: kW.kb,
            format: kW.I
          }), (0, nF.jsx)(Ft, {
            settingKey: "lookSensitivityY",
            label: FF("controller:settingsLookSensitivityY"),
            range: kW.kb,
            format: kW.I
          }), (0, nF.jsx)(Ft, {
            settingKey: "aimLookSensitivity",
            label: FF("controller:settingsAimLookSensitivity"),
            range: kW.h,
            format: kW.I
          }), (0, nF.jsx)(NW, {
            label: FF("controller:settingsLookCurve"),
            hint: FF("controller:settingsLookCurveHint"),
            options: kW.Z,
            value: jF.lookCurve,
            onChange: FF => {
              (0, gF.n)({
                lookCurve: FF
              })
            }
          }), (0, nF.jsx)(cW.e, {
            label: FF("controller:settingsInvertLookX"),
            checked: jF.invertLookX,
            onClick: FF => {
              (0, gF.n)({
                invertLookX: FF
              })
            }
          }), (0, nF.jsx)(cW.e, {
            label: FF("controller:settingsInvertLookY"),
            checked: jF.invertLookY,
            onClick: FF => {
              (0, gF.n)({
                invertLookY: FF
              })
            }
          }), (0, nF.jsx)(Ft, {
            settingKey: "lookDeadzone",
            label: FF("controller:settingsLookDeadzone"),
            range: kW.z,
            format: kW.E
          }), (0, nF.jsx)(Kt, {}), (0, nF.jsx)(PW, {
            text: FF("controller:settingsMovement")
          }), (0, nF.jsx)(Ft, {
            settingKey: "moveDeadzone",
            label: FF("controller:settingsMoveDeadzone"),
            range: kW.z,
            format: kW.E
          }), (0, nF.jsx)(cW.e, {
            label: FF("controller:settingsAutoSprint"),
            checked: jF.autoSprint,
            onClick: FF => {
              (0, gF.n)({
                autoSprint: FF
              })
            },
            circleInfoText: FF("controller:settingsAutoSprintInfo")
          }), (0, nF.jsx)(NW, {
            label: FF("controller:settingsSneak"),
            options: kW.lb,
            value: jF.sneakMode,
            onChange: FF => {
              (0, gF.n)({
                sneakMode: FF
              })
            }
          }), (0, nF.jsx)(PW, {
            text: FF("controller:settingsButtons")
          }), (0, nF.jsx)(NW, {
            label: FF("controller:settingsPromptFamily"),
            options: kW.ab,
            value: jF.promptFamily,
            onChange: FF => {
              (0, gF.n)({
                promptFamily: FF
              })
            }
          }), (0, nF.jsx)(cW.e, {
            label: FF("controller:settingsHideButtonHints"),
            checked: jF.hideButtonHints,
            onClick: FF => {
              (0, gF.n)({
                hideButtonHints: FF
              })
            }
          }), (0, nF.jsx)(cW.e, {
            label: FF("controller:settingsVibration"),
            checked: jF.vibration,
            onClick: FF => {
              (0, gF.n)({
                vibration: FF
              }), FF && Wo("preview")
            }
          }), (0, nF.jsx)(Ft, {
            settingKey: "cursorSpeed",
            label: FF("controller:settingsCursorSpeed"),
            range: kW.y,
            format: kW.I
          }), (0, nF.jsx)(cW.e, {
            label: FF("controller:settingsCursorMagnetism"),
            checked: jF.cursorMagnetism,
            onClick: FF => {
              (0, gF.n)({
                cursorMagnetism: FF
              })
            }
          }), (0, nF.jsx)(cW.e, {
            label: FF("controller:settingsMenuBackToCategories"),
            checked: jF.menuBackToCategories,
            onClick: FF => {
              (0, gF.n)({
                menuBackToCategories: FF
              })
            }
          }), (0, nF.jsx)(Zt, {
            layoutSetting: (0, nF.jsxs)(nF.Fragment, {
              children: [CF.f.map((pF => (0, nF.jsx)(cW.e, {
                label: FF(kW.T[pF]),
                checked: (0, CF.z)(pF, jF),
                onClick: FF => {
                  HF(!(0, CF.J)(pF, FF))
                }
              }, pF))), pF && (0, nF.jsx)("div", {
                className: "PadLayoutRefusedNotice",
                role: "status",
                children: FF("controller:settingsLayoutRefusedToast")
              })]
            })
          }), (0, nF.jsx)(Ct, {}), (0, nF.jsx)(PW, {
            text: FF("controller:settingsAlternatives")
          }), (0, nF.jsx)("div", {
            className: "ControllerSettingsHint",
            children: FF("controller:settingsAlternativesHint")
          }), (0, nF.jsx)(NW, {
            label: FF("controller:settingsMenuNavigation"),
            hint: FF("controller:settingsMenuNavigationHint"),
            options: kW.$,
            value: jF.menuNavigation,
            onChange: FF => {
              (0, gF.n)({
                menuNavigation: FF
              })
            }
          }), (0, nF.jsx)(NW, {
            label: FF("controller:settingsInventoryNavigation"),
            hint: FF("controller:settingsInventoryNavigationHint"),
            options: kW.Q,
            value: jF.inventoryNavigation,
            onChange: FF => {
              (0, gF.n)({
                inventoryNavigation: FF
              })
            }
          }), (0, nF.jsx)(NW, {
            label: FF("controller:settingsQuickChat"),
            hint: FF("controller:settingsQuickChatHint"),
            options: kW.db,
            value: jF.quickChat,
            onChange: FF => {
              (0, gF.n)({
                quickChat: FF
              })
            }
          }), (0, nF.jsx)(NW, {
            label: FF("controller:settingsLeaderboardButton"),
            hint: FF("controller:settingsLeaderboardButtonHint"),
            options: kW.W,
            value: jF.leaderboardButton,
            onChange: FF => {
              (0, gF.n)({
                leaderboardButton: FF
              })
            }
          }), (0, nF.jsx)(PW, {
            text: FF("controller:settingsTester")
          }), (0, nF.jsx)(Dt, {})]
        })
      }));
    (0, oF.d)(HF);
    for (const Qt of (0, vF.p)()) Qt.connected ? WF.c.handleConnectionEvent(Qt) : WF.c.handleDisconnectionEvent(Qt);
    const bt = () => null !== WF.c.getActivePad(),
      Ot = () => op.getState(),
      Yt = () => op.isSteppingSlots(),
      Xt = (FF, jF) => {
        const pF = Fo.getFocused();
        Fo.isActive() && pF && FF.contains(pF) && Fo.setFocus(jF, {
          scroll: !1
        })
      }
  },
  9731: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => KF,
      g: () => zF
    });
    var HF = pF(1636),
      oF = pF(1631);
    const vF = {
        "054c": "playstation",
        "057e": "nintendo"
      },
      WF = "28de",
      tF = new Set(["1205"]),
      KF = (FF, jF) => {
        const pF = (0, HF.e)(FF);
        if ((null === pF || void 0 === pF ? void 0 : pF.vendor) === WF) return tF.has(pF.product) ? "steamdeck" : "xbox";
        if (pF && vF[pF.vendor]) return vF[pF.vendor];
        if ((0, oF.c)(FF)) return "nintendo";
        const KF = `${FF} ${null!==jF&&void 0!==jF?jF:""}`.toLowerCase();
        return /dualsense|dualshock|playstation|sony/.test(KF) ? "playstation" : /nintendo|switch|joy-con|pro controller/.test(KF) ? "nintendo" : /steam deck/.test(KF) ? "steamdeck" : "xbox"
      },
      zF = FF => {
        var jF;
        return (null === (jF = (0, HF.e)(FF)) || void 0 === jF ? void 0 : jF.vendor) === WF
      }
  },
  9767: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => zF,
      g: () => tF
    });
    var HF = pF(9725);
    const oF = ["capture", "keyboard", "wheel", "inventory", "cursor", "focus", "gameplay"],
      vF = new Set(["capture", "gameplay"]),
      WF = ["Up", "Down", "Left", "Right"],
      tF = FF => WF.includes(FF),
      KF = .25;
    const zF = new class {
      constructor() {
        this.consumers = new Map, this.activeName = null, this.dz = new Array(HF.X).fill(!1), this.previousHeld = new Array(HF.X).fill(!1), this.consumedButtons = new Array(HF.X).fill(!1), this.suppressedReleases = new Array(HF.X).fill(!1), this.wakeOwned = new Array(HF.X).fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.peek = null, this.lastFrame = (0, HF.y)()
      }
      register(FF) {
        return this.consumers.has(FF.name) && console.warn(`Controller consumer "${FF.name}" registered twice; the newer one replaces it.`), this.consumers.set(FF.name, FF), () => {
          var jF;
          this.consumers.get(FF.name) === FF && (this.activeName === FF.name ? (this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()) : (null === (jF = this.peek) || void 0 === jF ? void 0 : jF.over) === FF.name && (this.peek = null), this.consumers.delete(FF.name))
        }
      }
      getActiveConsumerName() {
        return this.activeName
      }
      isButtonHeld(FF) {
        return this.dz[(0, HF.l)(FF)]
      }
      getLastFrame() {
        return this.lastFrame
      }
      clear() {
        this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()
      }
      reset() {
        this.deactivateCurrent(), this.activeName = null, this.dz = new Array(HF.X).fill(!1), this.previousHeld = new Array(HF.X).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.lastFrame = (0, HF.y)()
      }
      dispatch(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.lastFrame = FF, this.previousHeld = this.dz, this.dz = (0, HF.r)(FF.values, this.previousHeld);
        for (let vF = 0; vF < HF.X; vF++) this.suppressedReleases[vF] = !this.dz[vF] && this.consumedButtons[vF], this.dz[vF] || (this.consumedButtons[vF] = !1), this.wakeOwned[vF] && (this.dz[vF] ? (this.consumedButtons[vF] = !0, this.wakeOwned[vF] = !1) : FF.values[vF] < HF.W && (this.wakeOwned[vF] = !1));
        Math.hypot(FF.leftStick.x, FF.leftStick.y) < KF && (this.leftStickConsumed = !1), Math.hypot(FF.rightStick.x, FF.rightStick.y) < KF && (this.rightStickConsumed = !1);
        const oF = this.pickActive();
        if ((null === oF || void 0 === oF ? void 0 : oF.name) !== this.activeName) {
          var WF, tF, zF, CF, qF, gF;
          const FF = this.activeName,
            jF = {
              left: !this.leftStickConsumed,
              right: !this.rightStickConsumed
            },
            pF = null !== (WF = null === oF || void 0 === oF || null === (tF = oF.peek) || void 0 === tF ? void 0 : tF.call(oF)) && void 0 !== WF ? WF : null,
            vF = null === FF && !!pF && !(null === (zF = this.consumers.get(pF.over)) || void 0 === zF || !zF.onPeekFrame),
            KF = pF && (pF.over === FF || vF) ? pF : null,
            iF = null !== this.peek && this.peek.over === (null === oF || void 0 === oF ? void 0 : oF.name) ? this.peek : null;
          this.deactivateCurrent(null !== KF, null !== iF), this.activeName = null !== (CF = null === oF || void 0 === oF ? void 0 : oF.name) && void 0 !== CF ? CF : null, null === FF || this.handOffPending || this.consumeAllHeld();
          const lF = null === (qF = null !== KF && void 0 !== KF ? KF : iF) || void 0 === qF ? void 0 : qF.stick;
          "left" === lF && jF.left ? this.leftStickConsumed = !1 : "right" === lF && jF.right && (this.rightStickConsumed = !1), this.peek = KF, oF || null === FF ? oF && (null === (gF = this.idleResume) || void 0 === gF ? void 0 : gF.name) === oF.name && (this.idleResume.left && (this.leftStickConsumed = !1), this.idleResume.right && (this.rightStickConsumed = !1)) : this.idleResume = {
            name: FF,
            left: jF.left && this.leftStickConsumed,
            right: jF.right && this.rightStickConsumed
          }, oF && (this.idleResume = null);
          for (let oF = 0; oF < HF.X; oF++) this.previousHeld[oF] && !this.dz[oF] && (this.suppressedReleases[oF] = !0)
        }
        var iF, lF;
        (this.handOffPending = !1, oF) && (pF && !vF.has(oF.name) && this.consumeWakePress(oF), oF.onFrame(this.buildInput(FF, jF, pF)), this.peek && (null === (iF = this.consumers.get(this.peek.over)) || void 0 === iF || null === (lF = iF.onPeekFrame) || void 0 === lF || lF.call(iF, this.buildInput(FF, jF, !1, this.peek.stick))))
      }
      consumeWakePress(FF) {
        for (let oF = 0; oF < HF.X; oF++) {
          var jF, pF;
          const vF = HF.Z[oF];
          (null !== (jF = null === (pF = FF.wakePressActs) || void 0 === pF ? void 0 : pF.call(FF, vF)) && void 0 !== jF ? jF : WF.includes(vF)) || (this.dz[oF] ? this.consumedButtons[oF] = !0 : this.lastFrame.values[oF] >= HF.S && (this.wakeOwned[oF] = !0))
        }
      }
      pickActive() {
        for (const FF of oF) {
          const jF = this.consumers.get(FF);
          if (jF && jF.isActive()) return jF
        }
        return null
      }
      deactivateCurrent() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var pF, HF, oF, vF;
        this.activeName && (null === (pF = this.consumers.get(this.activeName)) || void 0 === pF || null === (HF = pF.onDeactivate) || void 0 === HF || HF.call(pF, FF));
        this.peek && !jF && (null === (oF = this.consumers.get(this.peek.over)) || void 0 === oF || null === (vF = oF.onDeactivate) || void 0 === vF || vF.call(oF, !1));
        this.peek = null
      }
      consumeAllHeld() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.idleResume = null;
        for (let oF = 0; oF < HF.X; oF++) this.dz[oF] && (this.consumedButtons[oF] = !0);
        const {
          leftStick: jF,
          rightStick: pF
        } = this.lastFrame;
        this.leftStickConsumed = "left" !== FF && (this.leftStickConsumed || Math.hypot(jF.x, jF.y) >= KF), this.rightStickConsumed = "right" !== FF && (this.rightStickConsumed || Math.hypot(pF.x, pF.y) >= KF)
      }
      handOffHeldInput() {
        this.handOffPending = !0
      }
      consumeButton(FF) {
        const jF = (0, HF.l)(FF);
        this.dz[jF] && (this.consumedButtons[jF] = !0)
      }
      buildInput(FF, jF, pF, oF) {
        const vF = this.dz,
          WF = this.previousHeld,
          tF = oF ? new Array(HF.X).fill(!0) : [...this.consumedButtons],
          KF = oF ? tF : [...this.suppressedReleases],
          zF = !this.leftStickConsumed && (!oF || "left" === oF),
          CF = !this.rightStickConsumed && (!oF || "right" === oF);
        return {
          frame: FF,
          dtMs: jF,
          isHeld: FF => {
            const jF = (0, HF.l)(FF);
            return vF[jF] && !tF[jF]
          },
          wasPressed: FF => {
            const jF = (0, HF.l)(FF);
            return vF[jF] && !WF[jF] && !tF[jF]
          },
          wasReleased: FF => {
            const jF = (0, HF.l)(FF);
            return !vF[jF] && WF[jF] && !KF[jF]
          },
          value: jF => {
            const pF = (0, HF.l)(jF);
            return tF[pF] ? 0 : FF.values[pF]
          },
          leftStick: zF ? FF.leftStick : {
            x: 0,
            y: 0
          },
          rightStick: CF ? FF.rightStick : {
            x: 0,
            y: 0
          },
          wokeDevice: pF
        }
      }
    }
  },
  9748: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => qF.g,
      f: () => qF.k,
      h: () => mF,
      j: () => IF,
      n: () => MF,
      q: () => TF
    });
    var HF = pF(51),
      oF = pF(23),
      vF = pF(1659),
      WF = pF(29),
      tF = pF(9754),
      KF = pF(9725),
      zF = pF(9745),
      CF = pF(9722),
      qF = pF(2289),
      gF = pF(9757);
    const iF = {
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
      lF = "controllerSettings",
      sF = ["bindings", "promptFamily", "hideButtonHints", "swapSticks", "swapConfirmBack", "leaderboardButton"],
      ZF = ["auto", ...tF.d],
      yF = (FF, jF) => "string" === typeof jF && FF.includes(jF),
      JF = FF => jF => "number" === typeof jF && Number.isFinite(jF) ? (0, gF.w)(jF, FF) : void 0,
      RF = FF => "boolean" === typeof FF ? FF : void 0,
      DF = FF => jF => yF(FF, jF) ? jF : void 0,
      hF = {
        lookSensitivityX: JF(gF.kb),
        lookSensitivityY: JF(gF.kb),
        aimLookSensitivity: JF(gF.h),
        invertLookX: RF,
        invertLookY: RF,
        lookCurve: DF(KF.Q),
        lookDeadzone: JF(gF.z),
        moveDeadzone: JF(gF.z),
        swapSticks: RF,
        autoSprint: RF,
        sneakMode: DF(["toggle", "hold"]),
        tapHoldTime: DF(["short", "medium", "long"]),
        attackMode: DF(["hold", "toggle"]),
        promptFamily: DF(ZF),
        hideButtonHints: RF,
        vibration: RF,
        cursorSpeed: JF(gF.y),
        cursorMagnetism: RF,
        buttonRepeat: DF(KF.p),
        largePointer: RF,
        menuBackToCategories: RF,
        swapConfirmBack: RF,
        menuNavigation: DF(["hybrid", "focus", "cursor"]),
        inventoryNavigation: DF(["hybrid", "slot", "cursor"]),
        quickChat: DF(["wheel", "off"]),
        leaderboardButton: DF(["shop", "leaderboard"]),
        gyroAiming: RF,
        gyroSensitivity: JF(gF.M),
        gyroActivation: DF(["always", "aiming", "button"]),
        gyroButton: DF(KF.Z),
        emoteButton: DF(["tapHold", "wheel"])
      },
      bF = [{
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
      OF = FF => {
        const jF = {};
        if ("object" !== typeof FF || null === FF) return jF;
        for (const [pF, HF] of Object.entries(FF)) Object.prototype.hasOwnProperty.call(zF.j, pF) && yF(KF.Z, HF) && (jF[pF] = HF);
        return jF
      },
      YF = FF => {
        const jF = {};
        for (const pF of Object.keys(iF))("bindings" === pF ? Object.keys(FF.bindings).length > 0 : FF[pF] !== iF[pF]) && (jF[pF] = FF[pF]);
        0 !== Object.keys(jF).length ? WF.j.setItem(lF, jF) : WF.j.removeItem(lF)
      };
    let XF = (() => {
        const FF = WF.j.getItem(lF),
          jF = (FF => {
            const jF = "object" === typeof FF && null !== FF ? FF : {},
              pF = {
                ...iF,
                bindings: OF(jF.bindings)
              };
            for (const oF of Object.keys(hF)) {
              const FF = hF[oF](jF[oF]);
              void 0 !== FF && (pF[oF] = FF)
            }
            const HF = Object.keys(jF).filter((FF => !!Object.prototype.hasOwnProperty.call(iF, FF) && ("bindings" === FF ? "object" !== typeof jF.bindings || null === jF.bindings || Object.keys(jF.bindings).length !== Object.keys(pF.bindings).length : pF[FF] !== jF[FF])));
            return HF.length > 0 && console.warn(`Stored controller settings had invalid values, replaced with defaults: ${HF.join(", ")}`), pF
          })(FF);
        return null !== FF && void 0 !== FF && YF(jF), jF
      })(),
      QF = {
        ...XF,
        ...(() => {
          if ("undefined" === typeof window) return {};
          const FF = {},
            jF = new URLSearchParams(window.location.search);
          for (const {
              param: pF,
              key: HF
            }
            of bF) {
            const oF = hF[HF](jF.get(pF));
            void 0 !== oF && (FF[HF] = oF)
          }
          return FF
        })()
      };
    const mF = () => QF,
      IF = () => {
        var FF, jF;
        const pF = mF().promptFamily;
        return "auto" !== pF ? pF : null !== (FF = null === (jF = CF.c.getActivePad()) || void 0 === jF ? void 0 : jF.family) && void 0 !== FF ? FF : "xbox"
      },
      MF = FF => {
        const jF = QF;
        XF = {
          ...XF,
          ...FF
        }, YF(XF), QF = {
          ...QF,
          ...FF
        }, (FF => {
          oF.l.Hq(qF.k, QF), sF.some((jF => FF[jF] !== QF[jF])) && oF.l.Hq(qF.g, QF)
        })(jF)
      },
      TF = () => {
        const [FF, jF] = (0, HF.useState)(QF);
        return (0, vF.h)(qF.k, jF), FF
      }
  },
  10189: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => oF
    });
    const HF = new Set(["Alt", "AltGraph", "Meta", "OS", "AudioVolumeUp", "AudioVolumeDown", "AudioVolumeMute", "MediaPlayPause", "MediaPlay", "MediaPause", "MediaStop", "MediaTrackNext", "MediaTrackPrevious", "BrowserBack", "BrowserForward", "BrowserHome", "GoBack", "LaunchApplication1", "LaunchApplication2", "LaunchMail", "PrintScreen", "Unidentified"]),
      oF = FF => HF.has(FF)
  },
  9722: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => sF.c,
      c: () => RF
    });
    var HF = pF(9725),
      oF = pF(9731);
    const vF = .1,
      WF = .3;
    class tF {
      constructor() {
        this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
      }
      observe(FF, jF) {
        const pF = null === this.lastMs ? 0 : Math.min(Math.max(0, jF - this.lastMs), 100);
        this.lastMs = jF;
        const HF = Math.hypot(FF.x, FF.y);
        if (HF >= WF) return this.anchor = null, void(this.returning = !0);
        HF >= vF || (this.returning = !1);
        const oF = this.anchor;
        if (!oF || Math.hypot(FF.x - oF.x, FF.y - oF.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
          x: FF.x,
          y: FF.y
        }, this.steadyMs = 0, void(this.anchorLearned = !1);
        if (this.steadyMs += pF, this.steadyMs < 1e3) return;
        const tF = Math.max(HF, Math.hypot(oF.x, oF.y));
        tF < vF ? this.deadzone = 0 : this.returning && (this.deadzone = tF + .05, this.anchorLearned = !0)
      }
      getDeadzone() {
        return this.deadzone
      }
      apply(FF) {
        return Math.hypot(FF.x, FF.y) < this.deadzone ? {
          x: 0,
          y: 0
        } : FF
      }
    }
    const KF = (FF, jF) => {
        var pF, HF;
        return null !== (pF = FF && (null === (HF = Object.getOwnPropertyDescriptor(FF, jF)) || void 0 === HF ? void 0 : HF.get)) && void 0 !== pF ? pF : null
      },
      zF = FF => {
        const jF = FF.vendorName;
        return "string" === typeof jF ? jF : void 0
      },
      CF = ((FF, jF) => {
        const pF = KF(FF, "index"),
          HF = KF(FF, "id"),
          oF = KF(FF, "connected"),
          vF = KF(FF, "mapping"),
          WF = KF(FF, "buttons"),
          tF = KF(FF, "axes"),
          CF = KF(jF, "pressed"),
          qF = KF(jF, "value");
        return pF && HF && oF && vF && WF && tF && CF && qF ? FF => {
          const jF = WF.call(FF),
            KF = tF.call(FF),
            gF = {
              index: Number(pF.call(FF)),
              id: String(HF.call(FF)),
              connected: !0 === oF.call(FF),
              mapping: String(vF.call(FF)),
              buttons: [],
              axes: [],
              vendorName: zF(FF)
            };
          for (let pF = 0; pF < jF.length; pF++) gF.buttons.push({
            pressed: !0 === CF.call(jF[pF]),
            value: Number(qF.call(jF[pF]))
          });
          for (let pF = 0; pF < KF.length; pF++) gF.axes.push(Number(KF[pF]));
          return gF
        } : null
      })("undefined" === typeof Gamepad ? null : Gamepad.prototype, "undefined" === typeof GamepadButton ? null : GamepadButton.prototype),
      qF = "undefined" === typeof Navigator ? null : Navigator.prototype.getGamepads;
    var gF = pF(1628),
      iF = pF(1631);
    const lF = FF => ({
      pressed: FF,
      value: FF ? 1 : 0
    });
    var sF = pF(2289);
    const ZF = WF,
      yF = FF => {
        const jF = new Array(HF.X).fill(0);
        for (let pF = 0; pF < HF.X && pF < FF.buttons.length; pF++) {
          const oF = FF.buttons[pF];
          jF[pF] = oF.pressed && !(0, HF.N)(pF) ? Math.max(oF.value, HF.z) : oF.value
        }
        return jF
      },
      JF = (FF, jF) => {
        var pF, HF;
        return {
          x: null !== (pF = FF.axes[jF]) && void 0 !== pF ? pF : 0,
          y: null !== (HF = FF.axes[jF + 1]) && void 0 !== HF ? HF : 0
        }
      };
    const RF = new class {
      constructor(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : CF;
        this.readGamepads = FF, this.requireTrustedPads = jF, this.nativeReader = pF, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, this.loggedReadError = !1, this.frameListeners = new Set, this.connectionListeners = new Set, this.anyPadConnected = !1, this.connectedListeners = new Set, this.handleConnectionEvent = FF => {
          FF.isTrusted && this.trustedIndices.add(FF.gamepad.index), this.wake()
        }, this.handleDisconnectionEvent = FF => {
          this.trustedIndices.delete(FF.gamepad.index)
        }, this.Mq = FF => {
          if (this.rafId = 0, !this.running) return;
          const jF = 0 === this.lastTimestampMs ? 16 : Math.min(100, FF - this.lastTimestampMs);
          this.lastTimestampMs = FF;
          try {
            this.poll(FF, jF)
          } finally {
            this.anyPadConnected && (this.rafId = requestAnimationFrame(this.Mq))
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
      onFrame(FF) {
        return this.frameListeners.add(FF), () => {
          this.frameListeners.delete(FF)
        }
      }
      onActivePadChanged(FF) {
        return this.connectionListeners.add(FF), () => {
          this.connectionListeners.delete(FF)
        }
      }
      getActivePad() {
        return this.activeInfo
      }
      hasConnectedPad() {
        return this.anyPadConnected
      }
      onConnectedPadsChanged(FF) {
        return this.connectedListeners.add(FF), () => {
          this.connectedListeners.delete(FF)
        }
      }
      getActiveGamepad() {
        if (!this.activeInfo) return null;
        const FF = this.readPads()[this.activeInfo.index],
          jF = FF ? this.readPad(FF) : null;
        return jF && jF.id === this.activeInfo.id ? FF : null
      }
      poll(FF, jF) {
        var pF, oF;
        const vF = this.readPads();
        let WF = null,
          KF = !1;
        const zF = [],
          CF = Math.max(vF.length, this.slots.length);
        for (let RF = 0; RF < CF; RF++) {
          var qF;
          const jF = RF < vF.length ? vF[RF] : null,
            pF = jF ? this.readPad(jF) : null;
          if (!pF || !pF.connected || !this.isUsable(pF)) {
            this.slots[RF] = null;
            continue
          }
          let oF = this.slots[RF];
          oF && oF.id === pF.id || (oF = {
            id: pF.id,
            dz: [],
            leftSettled: !1,
            rightSettled: !1,
            leftRest: new tF,
            rightRest: new tF
          }, this.slots[RF] = oF);
          const CF = JF(pF, 0),
            gF = JF(pF, 2);
          !oF.leftSettled && Math.hypot(CF.x, CF.y) < ZF && (oF.leftSettled = !0), !oF.rightSettled && Math.hypot(gF.x, gF.y) < ZF && (oF.rightSettled = !0), oF.leftRest.observe(CF, FF), oF.rightRest.observe(gF, FF);
          const iF = yF(pF),
            lF = (0, HF.r)(iF, oF.dz),
            sF = oF.dz,
            DF = lF.map(((FF, jF) => FF && !sF[jF]));
          oF.dz = lF;
          const hF = {
            pad: pF,
            slot: oF,
            values: iF
          };
          RF === (null === (qF = this.activeInfo) || void 0 === qF ? void 0 : qF.index) && pF.id === this.activeInfo.id ? (WF = hF, KF = DF.includes(!0)) : DF.includes(!0) && zF.push({
            polled: hF,
            rose: DF
          })
        }
        const gF = this.slots.some((FF => null !== FF));
        if (gF !== this.anyPadConnected) {
          this.anyPadConnected = gF;
          for (const FF of this.connectedListeners) FF()
        }
        const iF = null !== (pF = null === (oF = WF) || void 0 === oF ? void 0 : oF.slot.dz) && void 0 !== pF ? pF : [],
          lF = KF ? void 0 : zF.find((FF => {
            let {
              rose: jF
            } = FF;
            return jF.some(((FF, jF) => FF && !iF[jF]))
          }));
        if (lF ? (WF = lF.polled, this.setActive(lF.polled.pad)) : this.activeInfo && !WF && this.setActive(null), !WF || !this.activeInfo) return;
        const sF = ((FF, jF) => {
          let {
            pad: pF,
            slot: oF,
            values: vF
          } = FF;
          const WF = (0, HF.y)(jF);
          return WF.values = vF, oF.leftSettled && (WF.leftStick = oF.leftRest.apply(JF(pF, 0))), oF.rightSettled && (WF.rightStick = oF.rightRest.apply(JF(pF, 2))), WF
        })(WF, FF);
        for (const HF of this.frameListeners) HF(sF, jF, this.activeInfo)
      }
      readPad(FF) {
        const jF = this.readSnapshot(FF);
        return jF && (0, iF.d)(jF) ? (FF => {
          const jF = jF => {
              var pF;
              return null !== (pF = FF.buttons[jF]) && void 0 !== pF ? pF : lF(!1)
            },
            pF = jF => {
              var pF;
              return null !== (pF = FF.axes[jF]) && void 0 !== pF ? pF : 0
            },
            HF = FF.axes.length > 9,
            oF = HF ? (FF => {
              const jF = 0 !== FF;
              return {
                up: jF && (FF >= -1 && FF < -.7 || FF >= .95 && FF <= 1),
                right: jF && FF >= -.75 && FF < -.1,
                down: jF && FF >= -.2 && FF < .45,
                left: jF && FF >= .4 && FF <= 1
              }
            })(pF(9)) : {
              up: pF(5) < -.5,
              down: pF(5) > .5,
              left: pF(4) < -.5,
              right: pF(4) > .5
            };
          return {
            ...FF,
            mapping: "standard",
            buttons: [jF(1), jF(2), jF(0), jF(3), jF(4), jF(5), jF(6), jF(7), jF(8), jF(9), jF(10), jF(11), lF(oF.up), lF(oF.down), lF(oF.left), lF(oF.right), jF(12)],
            axes: [pF(0), pF(1), pF(2), pF(HF ? 5 : 3)]
          }
        })(jF) : jF
      }
      readSnapshot(FF) {
        if (this.nativeReader) try {
          return this.nativeReader(FF)
        } catch {
          if (this.requireTrustedPads) return null
        }
        return this.requireTrustedPads ? null : (FF => {
          const jF = FF;
          return {
            index: jF.index,
            id: jF.id,
            connected: jF.connected,
            mapping: jF.mapping,
            buttons: Array.from(jF.buttons, (FF => ({
              pressed: FF.pressed,
              value: FF.value
            }))),
            axes: Array.from(jF.axes),
            vendorName: zF(FF)
          }
        })(FF)
      }
      isUsable(FF) {
        return !(0, gF.g)(FF.id) && ("standard" !== FF.mapping ? (this.warnedNonStandardIds.has(FF.id) || (this.warnedNonStandardIds.add(FF.id), console.warn(`Controller "${FF.id}" has no standard button mapping, so it is ignored.`)), !1) : !this.requireTrustedPads || this.trustedIndices.has(FF.index))
      }
      setActive(FF) {
        this.activeInfo = FF ? {
          index: FF.index,
          id: FF.id,
          family: (0, oF.e)(FF.id, FF.vendorName)
        } : null;
        for (const jF of this.connectionListeners) jF(this.activeInfo)
      }
      readPads() {
        try {
          return this.readGamepads()
        } catch (FF) {
          return this.loggedReadError || (this.loggedReadError = !0, console.warn("Reading gamepads failed; controller input is unavailable.", FF)), []
        }
      }
      wake() {
        this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.Mq))
      }
    }((() => qF ? qF.call(navigator) : []), !0);
    RF.listenForConnections()
  },
  10276: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => vF,
      g: () => WF,
      k: () => tF,
      o: () => oF
    });
    var HF = pF(10285);
    const oF = FF => {
        const jF = [];
        FF.holdingGun && jF.push({
          kind: "reload"
        }), FF.touchscreenActionButton && jF.push({
          kind: "touchButton",
          label: FF.touchscreenActionButton
        });
        for (const vF of null !== (pF = null === (oF = FF.customButtons) || void 0 === oF ? void 0 : oF.filter(HF.e)) && void 0 !== pF ? pF : []) {
          var pF, oF;
          jF.push({
            kind: "customButton",
            id: vF.id,
            icon: vF.icon,
            description: vF.description
          })
        }
        return jF
      },
      vF = FF => FF.length >= 2,
      WF = FF => "specialAction" !== FF.kind,
      tF = (FF, jF) => {
        if (null === FF || null === jF) return FF === jF;
        if (FF.kind !== jF.kind) return !1;
        switch (FF.kind) {
          case "reload":
            return !0;
          case "specialAction":
            return FF.action === jF.action;
          case "customButton":
            return FF.id === jF.id && FF.icon === jF.icon;
          case "touchButton":
            return FF.label === jF.label
        }
      }
  },
  10197: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => HF
    });
    const HF = {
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
  10272: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => CF,
      c: () => iF,
      f: () => qF,
      h: () => lF
    });
    var HF = pF(51),
      oF = pF(23),
      vF = pF(1659),
      WF = pF(10276),
      tF = pF(10289);
    let KF = null;
    const zF = () => KF,
      CF = FF => {
        (0, WF.k)(KF, FF) || (KF = FF, oF.l.Hq(tF.d, KF))
      },
      qF = () => {
        const [FF, jF] = (0, HF.useState)(zF);
        return (0, vF.h)(tF.d, jF), FF
      };
    let gF = !1;
    const iF = FF => {
        FF !== gF && (gF = FF, oF.l.Hq(tF.g, FF))
      },
      lF = () => {
        const [FF, jF] = (0, HF.useState)(gF);
        return (0, vF.h)(tF.g, jF), FF
      }
  },
  10297: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => WF,
      h: () => tF
    });
    var HF = pF(23),
      oF = pF(10289);
    let vF = !1;
    const WF = () => vF,
      tF = FF => {
        FF !== vF && (vF = FF, HF.l.Hq(oF.h, vF))
      }
  },
  10291: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => tF,
      g: () => KF
    });
    var HF = pF(23),
      oF = pF(10289);
    let vF = null,
      WF = 0;
    const tF = () => vF,
      KF = FF => {
        null === FF && null === vF || (vF = null === FF ? null : {
          id: ++WF,
          holdMs: FF
        }, HF.l.Hq(oF.l, vF))
      }
  },
  10289: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => vF,
      d: () => HF,
      g: () => oF,
      h: () => tF,
      l: () => KF,
      m: () => zF,
      q: () => WF
    });
    const HF = "controllerActionHintChanged",
      oF = "controllerActionWheelHintChanged",
      vF = "controllerOpenChat",
      WF = "controllerSneakToggledChanged",
      tF = "controllerAttackLatchedChanged",
      KF = "controllerDropStackHoldChanged",
      zF = "controllerPickBlockHintChanged"
  },
  10299: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => WF,
      d: () => tF
    });
    var HF = pF(23),
      oF = pF(10289);
    let vF = !1;
    const WF = () => vF,
      tF = FF => {
        FF !== vF && (vF = FF, HF.l.Hq(oF.m, vF))
      }
  },
  10367: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => WF,
      g: () => tF
    });
    var HF = pF(23),
      oF = pF(10289);
    let vF = !1;
    const WF = () => vF,
      tF = FF => {
        FF !== vF && (vF = FF, HF.l.Hq(oF.q, vF))
      }
  },
  10237: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => HF
    });
    class HF {
      constructor() {
        this.downAtMs = null
      }
      update(FF, jF, pF, HF) {
        if (FF) return this.downAtMs = pF, null;
        if (null === this.downAtMs) return null;
        const oF = pF - this.downAtMs >= HF;
        return jF ? oF ? (this.downAtMs = null, "hold") : null : (this.downAtMs = null, oF ? "hold" : "tap")
      }
      release() {
        this.downAtMs = null
      }
    }
  },
  9789: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => qF,
      g: () => gF,
      k: () => tF,
      o: () => RF,
      r: () => JF
    });
    var HF = pF(29),
      oF = pF(9754),
      vF = pF(9725);
    const WF = (() => {
        try {
          return pF(9793)
        } catch {
          return null
        }
      })(),
      tF = [...vF.Z, "LeftStick", "RightStick"],
      KF = new Map,
      zF = {
        xbox: "xbox",
        playstation: "playstation",
        nintendo: "nintendo",
        steamdeck: "steamdeck",
        generic: "xbox"
      },
      CF = (new Set(Object.values(zF)), {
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
      qF = (FF, jF) => {
        var pF, HF;
        return null !== (pF = null === (HF = CF[zF[FF]]) || void 0 === HF ? void 0 : HF[jF]) && void 0 !== pF ? pF : 1
      },
      gF = (FF, jF) => {
        const pF = `./${zF[FF]}/${jF}.svg`;
        let HF = KF.get(pF);
        return void 0 === HF && (HF = WF ? WF(pF) : "", KF.set(pF, HF)), HF
      },
      iF = new Set,
      lF = [],
      sF = FF => {
        if (!iF.has(FF)) {
          iF.add(FF);
          for (const jF of tF) {
            const pF = gF(FF, jF);
            if (pF) {
              const FF = new Image;
              FF.crossOrigin = "anonymous", FF.src = pF, lF.push(FF)
            }
          }
        }
      },
      ZF = "controllerGlyphFamily";
    let yF = null;
    const JF = FF => {
        FF !== yF && (yF = FF, HF.j.setItem(ZF, FF), sF(FF))
      },
      RF = () => {
        const FF = HF.j.getItem(ZF);
        (0, oF.e)(FF) && FF !== yF && (yF = FF, sF(FF))
      }
  },
  10387: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => dF,
      c: () => nF
    });
    var HF = pF(51),
      oF = pF(23),
      vF = pF(1659),
      WF = pF(9737),
      tF = pF(9722),
      KF = pF(9767),
      zF = pF(9748);
    const CF = {
        x: 0,
        y: 0,
        z: 0
      },
      qF = Math.PI / 180,
      gF = FF => Math.hypot(FF.x, FF.y, FF.z),
      iF = (FF, jF) => ({
        x: FF.x * jF,
        y: FF.y * jF,
        z: FF.z * jF
      }),
      lF = (FF, jF) => ({
        x: FF.x + jF.x,
        y: FF.y + jF.y,
        z: FF.z + jF.z
      }),
      sF = (FF, jF) => ({
        x: FF.x - jF.x,
        y: FF.y - jF.y,
        z: FF.z - jF.z
      }),
      ZF = FF => {
        const jF = gF(FF);
        return 0 === jF ? CF : iF(FF, 1 / jF)
      },
      yF = FF => ({
        min: {
          ...FF
        },
        max: {
          ...FF
        }
      }),
      JF = (FF, jF) => ({
        min: {
          x: Math.min(FF.min.x, jF.x),
          y: Math.min(FF.min.y, jF.y),
          z: Math.min(FF.min.z, jF.z)
        },
        max: {
          x: Math.max(FF.max.x, jF.x),
          y: Math.max(FF.max.y, jF.y),
          z: Math.max(FF.max.z, jF.z)
        }
      }),
      RF = (FF, jF) => FF.max.x - FF.min.x <= jF && FF.max.y - FF.min.y <= jF && FF.max.z - FF.min.z <= jF;
    class DF {
      constructor() {
        this.bias = CF, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = CF, this.windowSec = 0
      }
      update(FF) {
        const jF = this.gyroRange ? JF(this.gyroRange, FF.gyro) : yF(FF.gyro),
          pF = FF.accel ? this.accelRange ? JF(this.accelRange, FF.accel) : yF(FF.accel) : null;
        if (!RF(jF, 1) || pF && !RF(pF, .01)) return void this.restartWindow(FF);
        if (this.gyroRange = jF, this.accelRange = pF, this.sum = lF(this.sum, iF(FF.gyro, FF.dtSec)), this.windowSec += FF.dtSec, this.windowSec < 1) return;
        const HF = iF(this.sum, 1 / this.windowSec);
        if (gF(HF) > 5) return;
        const oF = sF(HF, this.bias);
        let vF = 0;
        !this.calibrated || this.windowSec >= 3 ? vF = 1 : gF(oF) <= 1 && (vF = Math.min(1, FF.dtSec / 1)), this.bias = lF(this.bias, iF(oF, vF)), this.calibrated = this.calibrated || vF > 0
      }
      correct(FF) {
        return sF(FF, this.bias)
      }
      getBias() {
        return this.bias
      }
      isCalibrated() {
        return this.calibrated
      }
      reset() {
        this.bias = CF, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = CF, this.windowSec = 0
      }
      restartWindow(FF) {
        this.gyroRange = yF(FF.gyro), this.accelRange = FF.accel ? yF(FF.accel) : null, this.sum = CF, this.windowSec = 0
      }
    }
    class hF {
      constructor() {
        this.down = null
      }
      update(FF, jF, pF) {
        const HF = ZF(iF(jF, -1));
        if (!this.down) return this.down = HF, HF;
        const oF = iF(FF, qF * pF),
          vF = this.down,
          WF = {
            x: vF.x - (oF.y * vF.z - oF.z * vF.y),
            y: vF.y - (oF.z * vF.x - oF.x * vF.z),
            z: vF.z - (oF.x * vF.y - oF.y * vF.x)
          },
          tF = 0 === gF(HF) ? 0 : Math.min(1, pF / .25);
        var KF, zF;
        return this.down = ZF((zF = tF, lF(KF = WF, iF(sF(HF, KF), zF)))), this.down
      }
      reset() {
        this.down = null
      }
    }
    class bF {
      constructor() {
        this.entries = [], this.windowSec = 0
      }
      apply(FF, jF, pF) {
        const HF = Math.hypot(FF, jF),
          oF = Math.max(0, Math.min(1, (HF - 2) / 2)),
          vF = {
            yaw: FF * (1 - oF),
            pitch: jF * (1 - oF),
            dtSec: pF
          };
        for (this.entries.push(vF), this.windowSec += pF; this.entries.length > 1 && this.windowSec - this.entries[0].dtSec >= .125;) this.windowSec -= this.entries[0].dtSec, this.entries.shift();
        let WF = 0,
          tF = 0;
        for (const zF of this.entries) WF += zF.yaw * zF.dtSec, tF += zF.pitch * zF.dtSec;
        const KF = this.windowSec > 0 ? {
          yaw: WF / this.windowSec,
          pitch: tF / this.windowSec
        } : {
          yaw: vF.yaw,
          pitch: vF.pitch
        };
        return {
          yaw: FF * oF + KF.yaw,
          pitch: jF * oF + KF.pitch
        }
      }
      reset() {
        this.entries = [], this.windowSec = 0
      }
    }
    class OF {
      constructor() {
        this.calibrator = new DF, this.gravity = new hF, this.smoother = new bF
      }
      process(FF, jF, pF) {
        const HF = Math.max(0, Math.min(.05, jF));
        this.calibrator.update({
          ...FF,
          dtSec: HF
        });
        const oF = this.calibrator.correct(FF.gyro);
        let vF = oF.y;
        "player" === pF && FF.accel && (vF = ((FF, jF) => {
          const pF = FF.y * jF.y + FF.z * jF.z;
          return -Math.sign(pF) * Math.min(1.41 * Math.abs(pF), Math.hypot(FF.y, FF.z))
        })(oF, this.gravity.update(oF, FF.accel, HF)));
        const WF = this.smoother.apply(vF, oF.x, HF),
          tF = ((FF, jF) => {
            const pF = Math.hypot(FF, jF);
            if (pF >= 1) return {
              yaw: FF,
              pitch: jF
            };
            const HF = pF / 1;
            return {
              yaw: FF * HF,
              pitch: jF * HF
            }
          })(WF.yaw, WF.pitch);
        return {
          yawDeg: tF.yaw * HF,
          pitchDeg: tF.pitch * HF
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
    const YF = (FF, jF) => {
      var pF, HF, oF;
      const vF = jF * qF,
        WF = null !== (pF = FF.beta) && void 0 !== pF ? pF : 0,
        tF = null !== (HF = FF.gamma) && void 0 !== HF ? HF : 0;
      return {
        x: WF * Math.cos(vF) - tF * Math.sin(vF),
        y: WF * Math.sin(vF) + tF * Math.cos(vF),
        z: null !== (oF = FF.alpha) && void 0 !== oF ? oF : 0
      }
    };
    var XF = pF(10393);
    class QF {
      constructor(FF, jF, pF) {
        this.hid = FF, this.sink = jF, this.onControllersChanged = pF, this.controllers = new Map, this.running = !1, this.openedCount = 0, this.opening = new Set, this.disconnectedWhileOpening = new Set, this.switchPacketCounter = 0, this.onConnect = FF => {
          this.openController(FF.device).catch((FF => {
            console.warn("Could not open motion controller", FF)
          }))
        }, this.onDisconnect = FF => {
          this.opening.has(FF.device) && this.disconnectedWhileOpening.add(FF.device);
          const jF = this.controllers.get(FF.device);
          jF && (this.forget(jF), this.onControllersChanged())
        }
      }
      async start() {
        if (this.running) return;
        this.running = !0, this.hid.addEventListener("connect", this.onConnect), this.hid.addEventListener("disconnect", this.onDisconnect);
        const FF = await this.hid.getDevices();
        for (const jF of FF) await this.openController(jF).catch((FF => {
          console.warn("Could not open motion controller", FF)
        }))
      }
      stop() {
        this.running = !1, this.hid.removeEventListener("connect", this.onConnect), this.hid.removeEventListener("disconnect", this.onDisconnect);
        for (const FF of [...this.controllers.values()]) this.forget(FF);
        this.onControllersChanged()
      }
      async request() {
        const FF = await this.hid.requestDevice({
          filters: XF.m
        });
        let jF = 0;
        for (const pF of FF) await this.openController(pF).catch((FF => {
          console.warn("Could not open motion controller", FF), jF++
        }));
        return jF
      }
      async hasGrantedController() {
        return (await this.hid.getDevices()).some((FF => null !== (0, XF.f)(FF.vendorId, FF.productId)))
      }
      getConnectedKinds() {
        return [...this.controllers.values()].map((FF => FF.kind))
      }
      forget(FF) {
        FF.device.removeEventListener("inputreport", FF.onReport), this.controllers.get(FF.device) === FF && this.controllers.delete(FF.device)
      }
      async openController(FF) {
        const jF = (0, XF.f)(FF.vendorId, FF.productId);
        if (!jF || !this.running || this.controllers.has(FF) || this.opening.has(FF)) return;
        this.opening.add(FF);
        let pF = !1;
        try {
          FF.opened || await FF.open()
        } finally {
          this.opening.delete(FF), pF = this.disconnectedWhileOpening.delete(FF)
        }
        if (pF) return void FF.close().catch((FF => {
          console.debug("Could not close an unplugged motion controller", FF)
        }));
        if (!this.running) return;
        const HF = {
          device: FF,
          kind: jF,
          lastClock: null,
          lastEventMs: null,
          lastReadingMs: -1 / 0,
          openedOrder: this.openedCount++,
          onReport: FF => {
            this.onReport(HF, FF)
          }
        };
        this.controllers.set(FF, HF), FF.addEventListener("inputreport", HF.onReport), this.onControllersChanged();
        try {
          await this.enableMotion(HF)
        } catch (oF) {
          console.warn(`Could not turn on motion for ${jF}`, oF), this.controllers.get(FF) === HF && (this.forget(HF), this.onControllersChanged())
        }
      }
      async enableMotion(FF) {
        let {
          device: jF,
          kind: pF
        } = FF;
        if ((0, XF.i)(pF))
          for (const HF of XF.z[pF]) await jF.receiveFeatureReport(HF).catch((FF => {
            console.debug(`Motion controller feature report ${HF} unavailable`, FF)
          }));
        else
          for (let HF = 0; HF < 2; HF++)
            for (const {
                subcommand: FF,
                args: pF
              }
              of XF.A) await jF.sendReport(XF.E, (0, XF.e)(this.switchPacketCounter++, FF, pF)), await new Promise((FF => {
              setTimeout(FF, 60)
            }))
      }
      onReport(FF, jF) {
        const pF = (0, XF.s)(FF.kind, jF.reportId, jF.data, FF.device.productId);
        if (!pF) return;
        const HF = null === FF.lastEventMs ? 0 : (jF.timeStamp - FF.lastEventMs) / 1e3;
        FF.lastEventMs = jF.timeStamp;
        let oF = pF.dtSec;
        if (null !== oF && HF > 0 && (oF = Math.max(.001, Math.min(.017, HF / pF.readings.length))), null === oF && null !== pF.sensorClock && (0, XF.i)(FF.kind)) {
          const jF = (0, XF.v)(FF.kind, FF.lastClock, pF.sensorClock);
          FF.lastClock = pF.sensorClock, oF = 0 === jF ? null : jF
        }
        if (FF.lastReadingMs = jF.timeStamp, this.isPreferred(FF, jF.timeStamp))
          for (const WF of pF.readings) {
            var vF;
            this.sink(WF, null !== (vF = oF) && void 0 !== vF ? vF : HF, `hid${FF.openedOrder}`)
          }
      }
      isPreferred(FF, jF) {
        const pF = FF => 1e6 * XF.r[FF.kind] + FF.openedOrder;
        for (const HF of this.controllers.values())
          if (HF !== FF && jF - HF.lastReadingMs < 500 && pF(HF) < pF(FF)) return !1;
        return !0
      }
    }
    var mF = pF(84);
    const IF = () => DeviceMotionEvent,
      MF = () => "undefined" !== typeof window && "undefined" !== typeof DeviceMotionEvent && window.isSecureContext && (0, mF.isMobile)(),
      TF = () => {
        var FF;
        const jF = null === (FF = window.screen.orientation) || void 0 === FF ? void 0 : FF.angle;
        return "number" === typeof jF ? jF : "number" === typeof window.orientation ? window.orientation : 0
      };
    class LF {
      constructor(FF, jF) {
        this.sink = FF, this.onStateChanged = jF, this.state = "off", this.lastEventMs = null, this.noSensorTimer = null, this.wanted = !1, this.permissionRequest = null, this.granted = !1, this.onGesture = () => {
          this.requestPermission().catch((FF => {
            console.warn("Could not enable the motion sensor", FF)
          }))
        }, this.onMotion = FF => {
          const jF = FF.rotationRate;
          if (!jF || null === jF.alpha && null === jF.beta && null === jF.gamma) return;
          const pF = null === this.lastEventMs ? 0 : (FF.timeStamp - this.lastEventMs) / 1e3;
          this.lastEventMs = FF.timeStamp, this.clearNoSensorTimer(), this.setState("on"), this.sink({
            gyro: YF(jF, TF()),
            accel: null
          }, pF, "phone")
        }
      }
      getState() {
        return this.state
      }
      start() {
        if (this.wanted = !0, "off" === this.state) return "function" !== typeof IF().requestPermission || this.granted ? void this.listen() : (this.setState("needsPermission"), void this.armGestureRequest())
      }
      requestPermission() {
        return this.permissionRequest || (this.permissionRequest = this.askPermission().finally((() => {
          this.permissionRequest = null
        }))), this.permissionRequest
      }
      async askPermission() {
        const FF = IF().requestPermission;
        if (!this.wanted) return;
        if ("function" !== typeof FF) return void this.listen();
        let jF;
        this.disarmGestureRequest();
        try {
          jF = await FF.call(DeviceMotionEvent)
        } catch (pF) {
          throw this.wanted && "needsPermission" === this.state && this.armGestureRequest(), pF
        }
        this.wanted && ("granted" === jF ? (this.granted = !0, this.listen()) : this.setState("denied"))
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
      setState(FF) {
        this.state !== FF && (this.state = FF, this.onStateChanged())
      }
    }
    const xF = "controllerGyroStatusChanged",
      fF = {
        lV: 0,
        sV: 0
      },
      aF = FF => {
        var jF, pF;
        return "undefined" === typeof document || (null === (jF = null === (pF = document.featurePolicy) || void 0 === pF ? void 0 : pF.allowsFeature(FF)) || void 0 === jF || jF)
      };
    class VF {
      constructor() {
        this.processor = new OF, this.hid = void 0, this.hidBlocked = void 0, this.phone = void 0, this.phoneBlocked = void 0, this.source = null, this.pendingYawDeg = 0, this.pendingPitchDeg = 0, this.lastDrainMs = -1 / 0, this.lastHidReadingMs = -1 / 0, this.running = !1, this.phoneRunning = !1, this.syncWithSettings = FF => {
          const jF = FF.gyroAiming && tF.c.hasConnectedPad();
          var pF, HF;
          jF !== this.phoneRunning && (this.phoneRunning = jF, jF ? null === (pF = this.phone) || void 0 === pF || pF.start() : null === (HF = this.phone) || void 0 === HF || HF.stop());
          if (FF.gyroAiming !== this.running) {
            var oF, vF;
            if (this.running = FF.gyroAiming, this.running) null === (oF = this.hid) || void 0 === oF || oF.start().catch((FF => {
              console.warn("Could not open motion controllers", FF)
            }));
            else null === (vF = this.hid) || void 0 === vF || vF.stop(), this.processor.reset(), this.source = null, this.discardPending();
            this.publishStatus()
          }
        }, this.publishStatus = () => {
          oF.l.Hq(xF, this.getStatus())
        };
        const FF = (() => {
            var FF;
            return "undefined" !== typeof navigator && window.isSecureContext && null !== (FF = navigator.hid) && void 0 !== FF ? FF : null
          })(),
          jF = aF("hid");
        this.hidBlocked = null !== FF && !jF, this.hid = FF && jF ? new QF(FF, ((FF, jF, pF) => {
          this.lastHidReadingMs = performance.now(), this.feed(FF, jF, "player", pF)
        }), this.publishStatus) : null;
        const pF = aF("accelerometer") && aF("gyroscope");
        this.phoneBlocked = MF() && !pF, this.phone = MF() && pF ? new LF(((FF, jF, pF) => {
          performance.now() - this.lastHidReadingMs >= 500 && this.feed(FF, jF, "local", pF)
        }), this.publishStatus) : null, oF.l.subscribe(zF.f, this.syncWithSettings), tF.c.onConnectedPadsChanged((() => {
          this.syncWithSettings((0, zF.h)()), this.publishStatus()
        })), this.syncWithSettings((0, zF.h)())
      }
      isSupported() {
        return null !== this.hid || null !== this.phone
      }
      getStatus() {
        var FF, jF, pF, HF;
        return {
          hidSupported: null !== this.hid,
          hidBlocked: this.hidBlocked,
          phoneSupported: null !== this.phone,
          phoneBlocked: this.phoneBlocked,
          controllers: null !== (FF = null === (jF = this.hid) || void 0 === jF ? void 0 : jF.getConnectedKinds()) && void 0 !== FF ? FF : [],
          phoneMotion: null !== (pF = null === (HF = this.phone) || void 0 === HF ? void 0 : HF.getState()) && void 0 !== pF ? pF : "off",
          padConnected: tF.c.hasConnectedPad()
        }
      }
      async connectController() {
        return this.hid ? this.hid.request() : 0
      }
      async connectControllerIfNoneGranted() {
        this.hid && !await this.hid.hasGrantedController() && await this.hid.request()
      }
      async allowPhoneMotion() {
        var FF;
        await (null === (FF = this.phone) || void 0 === FF ? void 0 : FF.requestPermission())
      }
      drainLookDelta() {
        const FF = performance.now();
        FF - this.lastDrainMs > 500 && this.discardPending(), this.lastDrainMs = FF;
        const jF = {
          yawDeg: this.pendingYawDeg,
          pitchDeg: this.pendingPitchDeg
        };
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0;
        const pF = (0, zF.h)();
        return pF.gyroAiming && (FF => {
          let {
            activation: jF,
            isHeld: pF,
            useButton: HF,
            gyroButton: oF
          } = FF;
          return "always" === jF || pF("aiming" === jF ? HF : oF)
        })({
          activation: pF.gyroActivation,
          isHeld: FF => KF.d.isButtonHeld(FF),
          useButton: (0, WF.j)("use"),
          gyroButton: pF.gyroButton
        }) ? ((FF, jF) => ({
          lV: -FF.yawDeg * jF * qF,
          sV: -FF.pitchDeg * jF * qF
        }))(jF, pF.gyroSensitivity) : fF
      }
      discardPending() {
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0
      }
      injectMotion(FF, jF) {
        this.feed(FF, jF, "local", "injected")
      }
      getCalibration() {
        return this.processor.getCalibration()
      }
      feed(FF, jF, pF, HF) {
        this.source !== HF && (this.processor.reset(), this.source = HF);
        const oF = this.processor.process(FF, jF, pF);
        this.pendingYawDeg += oF.yawDeg, this.pendingPitchDeg += oF.pitchDeg
      }
    }
    let EF = null;
    const dF = () => (EF || (EF = new VF), EF),
      nF = () => {
        const [FF, jF] = (0, HF.useState)((() => dF().getStatus()));
        return (0, vF.h)(xF, jF), (0, HF.useEffect)((() => {
          jF(dF().getStatus())
        }), []), FF
      }
  },
  10393: (FF, jF, pF) => {
    pF.d(jF, {
      A: () => bF,
      E: () => RF,
      e: () => hF,
      f: () => KF,
      i: () => HF,
      m: () => tF,
      n: () => zF,
      r: () => CF,
      s: () => JF,
      v: () => ZF,
      z: () => OF
    });
    const HF = FF => "dualShock4" === FF || "dualSense" === FF,
      oF = 1356,
      vF = 1406,
      WF = [{
        vendorId: oF,
        productId: 1476,
        kind: "dualShock4"
      }, {
        vendorId: oF,
        productId: 2508,
        kind: "dualShock4"
      }, {
        vendorId: oF,
        productId: 2976,
        kind: "dualShock4"
      }, {
        vendorId: oF,
        productId: 3302,
        kind: "dualSense"
      }, {
        vendorId: oF,
        productId: 3570,
        kind: "dualSense"
      }, {
        vendorId: vF,
        productId: 8201,
        kind: "switchPro"
      }, {
        vendorId: vF,
        productId: 8198,
        kind: "joyConLeft"
      }, {
        vendorId: vF,
        productId: 8199,
        kind: "joyConRight"
      }],
      tF = WF.map((FF => {
        let {
          vendorId: jF,
          productId: pF
        } = FF;
        return {
          vendorId: jF,
          productId: pF
        }
      })),
      KF = (FF, jF) => {
        var pF, HF;
        return null !== (pF = null === (HF = WF.find((pF => pF.vendorId === FF && pF.productId === jF))) || void 0 === HF ? void 0 : HF.kind) && void 0 !== pF ? pF : null
      },
      zF = {
        dualShock4: "DualShock 4",
        dualSense: "DualSense",
        switchPro: "Switch Pro Controller",
        joyConLeft: "Joy-Con (L)",
        joyConRight: "Joy-Con (R)"
      },
      CF = {
        dualSense: 0,
        dualShock4: 0,
        switchPro: 0,
        joyConRight: 1,
        joyConLeft: 2
      },
      qF = 2e3 / 32767,
      gF = 1 / 8192,
      iF = 936 / 13371,
      lF = (FF, jF, pF) => ({
        x: FF.getInt16(jF, !0) * pF,
        y: FF.getInt16(jF + 2, !0) * pF,
        z: FF.getInt16(jF + 4, !0) * pF
      }),
      sF = FF => 0 === FF.x && 0 === FF.y && 0 === FF.z,
      ZF = (FF, jF, pF) => null === jF ? null : "dualShock4" === FF ? 16 * (pF - jF & 65535) / 3 / 1e6 : (pF - jF >>> 0) / 3 / 1e6,
      yF = (FF, jF) => "joyConRight" === jF ? {
        x: FF.y,
        y: -FF.z,
        z: -FF.x
      } : {
        x: -FF.y,
        y: FF.z,
        z: -FF.x
      },
      JF = (FF, jF, pF, oF) => HF(FF) ? ((FF, jF, pF, HF) => {
        const oF = ((FF, jF, pF) => "dualShock4" === FF ? 1 === jF && pF >= 63 ? 0 : 17 === jF && pF >= 65 ? 2 : null : 1 === jF && pF >= 62 ? 0 : 49 === jF && pF >= 63 ? 1 : null)(FF, jF, pF.byteLength);
        if (null === oF) return null;
        if (2976 === HF && 1 === jF && 0 !== (4 & pF.getUint8(30))) return null;
        const vF = oF + ("dualShock4" === FF ? 12 : 15),
          WF = lF(pF, vF, qF),
          tF = lF(pF, vF + 6, gF);
        return sF(WF) && sF(tF) ? null : {
          readings: [{
            gyro: WF,
            accel: tF
          }],
          dtSec: null,
          sensorClock: "dualShock4" === FF ? pF.getUint16(oF + 9, !0) : pF.getUint32(oF + 27, !0)
        }
      })(FF, jF, pF, oF) : ((FF, jF, pF) => {
        if (48 !== jF && 49 !== jF || pF.byteLength < 48) return null;
        const HF = [];
        for (let oF = 0; oF < 3; oF++) {
          const jF = lF(pF, 12 + 12 * oF, 244e-6),
            vF = lF(pF, 18 + 12 * oF, iF);
          if (sF(vF) && sF(jF)) return null;
          HF.push({
            gyro: yF(vF, FF),
            accel: yF(jF, FF)
          })
        }
        return {
          readings: HF,
          dtSec: .005,
          sensorClock: null
        }
      })(FF, jF, pF),
      RF = 1,
      DF = [0, 1, 64, 64, 0, 1, 64, 64],
      hF = (FF, jF, pF) => new Uint8Array([15 & FF, ...DF, jF, ...pF]),
      bF = [{
        subcommand: 64,
        args: [1]
      }, {
        subcommand: 3,
        args: [48]
      }],
      OF = {
        dualShock4: [2, 5],
        dualSense: [5]
      }
  },
  9773: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => VF,
      c: () => eF,
      g: () => bF,
      i: () => iF.o,
      j: () => nF,
      n: () => dF,
      r: () => OF,
      s: () => BF,
      t: () => iF.s,
      x: () => iF.x,
      y: () => GF,
      B: () => iF.C,
      E: () => LF
    });
    var HF = pF(51),
      oF = pF(20),
      vF = pF(23),
      WF = pF(1659),
      tF = pF(1433),
      KF = pF(9748),
      zF = pF(9780),
      CF = pF(9731),
      qF = pF(9722),
      gF = pF(9789),
      iF = pF(1603),
      lF = pF(9725),
      sF = pF(10189),
      ZF = pF(5478),
      yF = pF(101);
    class JF {
      constructor(FF) {
        this.deps = FF, this.pads = new Map
      }
      observe(FF, jF, pF) {
        if (!this.deps.touchOnly) return;
        const HF = this.pads.get(jF.id);
        "proven" !== HF && pF ? (this.pads.set(jF.id, "proven"), void 0 !== HF && this.deps.onReleased(jF, FF, FF.timestampMs - HF)) : void 0 === HF && (this.pads.set(jF.id, FF.timestampMs), this.deps.onHeld(jF, FF)), this.deps.setMayHide("proven" === this.pads.get(jF.id))
      }
    }
    const RF = FF => FF.values.flatMap(((FF, jF) => FF >= lF.S ? [String(jF)] : [])).join(",") || "none",
      DF = (FF, jF, HF, oF, vF) => {
        const WF = (0, iF.g)(),
          tF = document.visibilityState,
          KF = document.hasFocus(),
          zF = "dz" === FF ? "touch HUD pad held" : "touch HUD pad released";
        Promise.all([Promise.resolve().then((() => pF(4240))), Promise.resolve().then((() => pF(1451))), Promise.resolve().then((() => pF(121)))]).then((pF => {
          let [{
            logControllerHudHoldToGtag: CF
          }, {
            logClientLineFromEveryPage: qF
          }, {
            siteUsed: gF
          }] = pF;
          CF(FF, jF.family, null === vF ? void 0 : Math.round(vF / 1e3)), qF(zF, hF(jF, HF, oF, vF, WF, tF, KF, gF))
        }), (() => {}))
      },
      hF = (FF, jF, pF, HF, oF, vF, WF, tF) => {
        var KF;
        const zF = {
          pad_id: FF.id.slice(0, 120),
          pad_family: FF.family,
          pad_mapping: null !== (KF = null === pF || void 0 === pF ? void 0 : pF.mapping) && void 0 !== KF ? KF : "unread",
          pad_axes: pF ? String(pF.axes.length) : "unread",
          pad_buttons: pF ? String(pF.buttons.length) : "unread",
          pressed: RF(jF),
          ms_since_touch: null === oF ? "none" : String(Math.round(jF.timestampMs - oF)),
          visibility: vF,
          focused: String(WF),
          site: tF
        };
        return null !== HF && (zF.held_ms = String(Math.round(HF))), zF
      };
    const bF = FF => !FF.repeat && !(0, sF.c)(FF.key),
      OF = "PadHidesCursor";
    let YF = !1;
    const XF = FF => {
        FF !== YF && (YF = FF, document.documentElement.classList.toggle(OF, FF))
      },
      QF = new class {
        constructor() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
        observe(FF) {
          let jF = !1,
            pF = !1;
          FF.values.forEach(((FF, HF) => {
            const oF = FF >= (this.buttonsDown[HF] ? lF.W : lF.S);
            oF && !this.buttonsDown[HF] && (jF = !0, pF = !0), this.buttonsDown[HF] = oF
          }));
          return [FF.leftStick, FF.rightStick].forEach(((FF, HF) => {
            const oF = this.stickAnchors[HF];
            Math.hypot(FF.x, FF.y) < (oF ? lF.W : .3) ? this.stickAnchors[HF] = null : (!oF || Math.hypot(FF.x - oF.x, FF.y - oF.y) >= .3) && (this.stickAnchors[HF] = {
              x: FF.x,
              y: FF.y
            }, jF = !0, pF ||= !oF)
          })), jF && (this.lastActivityMs = FF.timestampMs), this.onlyMovedOn = jF && !pF, jF
        }
        wasOnlyMoveOn() {
          return this.onlyMovedOn
        }
        isHolding(FF) {
          return !(FF - this.lastActivityMs >= 1e3) && (this.buttonsDown.some((FF => FF)) || this.stickAnchors.some((FF => null !== FF)))
        }
        isStickOffRest() {
          return this.stickAnchors.some((FF => null !== FF))
        }
        reset() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
      },
      mF = (IF = () => qF.c.getActiveGamepad(), new JF({
        touchOnly: "touchOnly" === (0, yF.b)(),
        setMayHide: iF.t,
        onHeld: (FF, jF) => {
          DF("dz", FF, jF, IF(), null)
        },
        onReleased: (FF, jF, pF) => {
          DF("released", FF, jF, IF(), pF)
        }
      }));
    var IF;
    let MF = null,
      TF = !1;
    const LF = () => TF;
    let xF = null,
      fF = !1,
      aF = null;
    const VF = () => aF;
    let EF = !1;
    const dF = (FF, jF) => {
        if (!QF.observe(FF)) return !1;
        if (mF.observe(FF, jF, QF.isStickOffRest()), EF && QF.wasOnlyMoveOn() && !(0, iF.o)()) return !1;
        EF = !1, TF = !1;
        const pF = !(0, iF.o)();
        return pF && (MF = FF, aF = !YF && fF && xF ? {
          ...xF
        } : null), fF = !1, (0, iF.s)("gamepad"), XF(!0), (0, gF.r)((0, KF.j)()), pF
      },
      nF = FF => !(0, iF.o)() || FF === MF,
      BF = () => {
        QF.reset()
      },
      AF = () => {
        const FF = oF.e.get("activeInputDevice"),
          jF = "gamepad" === FF ? qF.c.getActivePad() : null;
        return {
          device: FF,
          inGame: (0, tF.o)(),
          padMovesMouse: null !== jF && (0, CF.g)(jF.id)
        }
      },
      UF = FF => {
        document.pointerLockElement ? xF = null : (xF ??= {
          x: 0,
          y: 0
        }, xF.x = FF.clientX, xF.y = FF.clientY)
      },
      eF = () => {
        const FF = new ZF.d,
          jF = jF => {
            FF.reset(), EF = !1, (0, iF.s)(jF)
          },
          pF = FF => {
            if (FF.isTrusted) {
              if (FF instanceof KeyboardEvent) {
                if ((0, iF.q)(FF), !bF(FF)) return;
                TF = !0
              }
              if (FF instanceof PointerEvent && "touch" === FF.pointerType) return xF = null, void jF("touch");
              FF instanceof PointerEvent && (UF(FF), fF = !0), ("pointerdown" !== FF.type || (FF => {
                let {
                  device: jF,
                  inGame: pF,
                  padMovesMouse: HF
                } = FF;
                return !("gamepad" === jF && HF && pF)
              })(AF())) && jF("keyboardMouse")
            }
          },
          HF = FF => {
            FF.isTrusted && (xF = null, jF("touch"))
          },
          WF = FF => {
            FF.isTrusted && "touch" !== FF.pointerType && !FF.relatedTarget && (xF = null)
          },
          tF = pF => {
            if (!pF.isTrusted || "touch" === pF.pointerType) return;
            UF(pF);
            const HF = pF.movementX || 0,
              vF = pF.movementY || 0;
            if (0 === HF && 0 === vF) return;
            if (fF = !0, XF(!1), "keyboardMouse" === oF.e.get("activeInputDevice")) return;
            const WF = QF.isHolding(pF.timeStamp),
              tF = AF(),
              KF = (FF => {
                let {
                  device: jF,
                  inGame: pF,
                  padMovesMouse: HF,
                  padHolding: oF
                } = FF;
                return ("gamepad" !== jF || !HF) && "keyboardMouse" !== jF && (pF || !oF)
              })({
                ...tF,
                inGame: tF.inGame && (0, zF.e)(),
                padHolding: WF
              });
            KF && FF.add(HF, vF, pF.timeStamp) && (jF("keyboardMouse"), EF = QF.isStickOffRest())
          },
          KF = FF => {
            XF("gamepad" === FF)
          },
          CF = {
            capture: !0,
            passive: !0
          };
        window.addEventListener("keydown", pF, CF), window.addEventListener("pointerdown", pF, CF), window.addEventListener("wheel", pF, CF), window.addEventListener("touchstart", HF, CF), window.addEventListener("pointermove", tF, CF), window.addEventListener("pointerout", WF, CF);
        const qF = vF.l.subscribe("appManagerUpdated|activeInputDevice", KF);
        return KF(oF.e.get("activeInputDevice")), () => {
          window.removeEventListener("keydown", pF, CF), window.removeEventListener("pointerdown", pF, CF), window.removeEventListener("wheel", pF, CF), window.removeEventListener("touchstart", HF, CF), window.removeEventListener("pointermove", tF, CF), window.removeEventListener("pointerout", WF, CF), xF = null, vF.l.unsubscribe(qF), XF(!1)
        }
      },
      GF = () => {
        const [FF, jF] = (0, HF.useState)(KF.j);
        return (0, WF.h)(KF.b, (() => {
          jF((0, KF.j)())
        })), (0, WF.h)(qF.b, (() => {
          jF((0, KF.j)())
        })), FF
      }
  },
  9754: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => HF,
      e: () => oF
    });
    const HF = ["xbox", "playstation", "nintendo", "steamdeck", "generic"],
      oF = FF => HF.includes(FF)
  },
  10221: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => WF,
      e: () => vF,
      g: () => KF,
      i: () => tF
    });
    var HF = pF(1659),
      oF = pF(1625);
    const vF = "controllerInventoryCursorChanged",
      WF = {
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
      tF = () => {
        var FF, jF;
        return (0, HF.j)(vF, null !== (FF = null === (jF = (0, oF.f)()) || void 0 === jF ? void 0 : jF.getInventoryCursorState()) && void 0 !== FF ? FF : WF)
      },
      KF = () => {
        var FF, jF;
        return null !== (FF = null === (jF = (0, oF.f)()) || void 0 === jF ? void 0 : jF.isPadSteppingSlots()) && void 0 !== FF && FF
      }
  },
  10217: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => gF,
      e: () => tF,
      f: () => KF,
      h: () => WF,
      i: () => vF,
      l: () => CF,
      p: () => qF
    });
    let HF = null;
    const oF = new Set,
      vF = FF => (HF = FF, () => {
        if (HF === FF) {
          HF = null;
          for (const FF of oF) FF()
        }
      }),
      WF = FF => (oF.add(FF), () => {
        oF.delete(FF)
      }),
      tF = () => HF,
      KF = () => null !== HF;
    let zF = null;
    const CF = FF => {
        zF = FF
      },
      qF = () => {
        const FF = zF;
        return zF = null, FF
      },
      gF = (FF, jF) => {
        var pF, HF;
        return null !== (pF = null !== (HF = FF.find((FF => FF.element === jF))) && void 0 !== HF ? HF : FF.find((FF => FF.element.contains(jF)))) && void 0 !== pF ? pF : null
      }
  },
  10228: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => vF,
      h: () => WF
    });
    var HF = pF(51);
    const oF = new WeakMap,
      vF = FF => {
        var jF, pF;
        return null !== (jF = null === (pF = oF.get(FF)) || void 0 === pF ? void 0 : pF.current) && void 0 !== jF ? jF : null
      },
      WF = (FF, jF) => {
        const pF = (0, HF.useRef)(jF);
        pF.current = jF;
        const vF = (0, HF.useRef)(null);
        (0, HF.useEffect)((() => {
          const jF = FF.current,
            HF = vF.current;
          jF !== HF && (HF && oF.get(HF) === pF && oF.delete(HF), vF.current = jF, jF && oF.set(jF, pF))
        })), (0, HF.useEffect)((() => () => {
          const FF = vF.current;
          FF && oF.get(FF) === pF && oF.delete(FF), vF.current = null
        }), [])
      }
  },
  10364: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => tF,
      e: () => zF,
      i: () => qF,
      k: () => CF,
      m: () => KF,
      p: () => iF
    });
    var HF = pF(23),
      oF = pF(2289),
      vF = pF(1625),
      WF = pF(1603);
    const tF = FF => {
        var jF, pF;
        return (0, WF.o)() && null !== (jF = null === (pF = (0, vF.f)()) || void 0 === pF ? void 0 : pF.getGlyphForNoaAction(FF)) && void 0 !== jF ? jF : null
      },
      KF = "controllerGlyph:",
      zF = FF => {
        var jF, pF;
        return null !== (jF = null === (pF = (0, vF.f)()) || void 0 === pF ? void 0 : pF.getPadGlyphIconName(FF)) && void 0 !== jF ? jF : `${KF}xbox/${FF}`
      },
      CF = FF => FF.startsWith(KF),
      qF = FF => {
        var jF, pF;
        return CF(FF) && null !== (jF = null === (pF = (0, vF.f)()) || void 0 === pF ? void 0 : pF.getPadGlyphIconUrl(FF)) && void 0 !== jF ? jF : null
      },
      gF = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", WF.e, oF.g, oF.c],
      iF = FF => {
        const jF = gF.map((jF => HF.l.subscribe(jF, FF)));
        return () => {
          for (const FF of jF) HF.l.unsubscribe(FF)
        }
      }
  },
  9780: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => zF,
      e: () => CF,
      h: () => KF,
      l: () => tF
    });
    var HF = pF(20),
      oF = pF(1866),
      vF = pF(2015);
    const WF = new Map,
      tF = (FF, jF) => (WF.has(FF) && console.warn(`Gameplay blocker "${FF}" registered twice; the newer one replaces it.`), WF.set(FF, jF), () => {
        WF.get(FF) === jF && WF.delete(FF)
      }),
      KF = () => (0, vF.d)(document.activeElement),
      zF = function() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const [jF, pF] of WF)
          if (!FF.includes(jF) && pF()) return jF;
        return null
      },
      CF = function() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return "inGame" === HF.e.get("gameState") && (!(0, oF.i)() && (!KF() && null === zF(FF)))
      }
  },
  9725: (FF, jF, pF) => {
    pF.d(jF, {
      $: () => bF,
      D: () => RF,
      F: () => MF,
      H: () => DF,
      K: () => yF,
      N: () => ZF,
      Q: () => zF,
      S: () => gF,
      W: () => iF,
      X: () => oF,
      Z: () => HF,
      bb: () => mF,
      c: () => LF,
      e: () => IF,
      fb: () => TF,
      h: () => CF,
      i: () => KF,
      ib: () => hF,
      l: () => tF,
      p: () => YF,
      r: () => JF,
      u: () => OF,
      y: () => vF,
      z: () => qF
    });
    const HF = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "View", "Menu", "LS", "RS", "Up", "Down", "Left", "Right", "Home"],
      oF = HF.length,
      vF = function() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return {
          values: new Array(oF).fill(0),
          leftStick: {
            x: 0,
            y: 0
          },
          rightStick: {
            x: 0,
            y: 0
          },
          timestampMs: FF
        }
      },
      WF = Object.fromEntries(HF.map(((FF, jF) => [FF, jF]))),
      tF = FF => WF[FF],
      KF = function(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .95;
        const HF = Math.hypot(FF.x, FF.y);
        if (HF <= jF) return {
          x: 0,
          y: 0
        };
        const oF = Math.min(1, (HF - jF) / Math.max(1e-4, pF - jF));
        return {
          x: FF.x / HF * oF,
          y: FF.y / HF * oF
        }
      },
      zF = ["exponential", "linear", "boost"],
      CF = (FF, jF) => {
        const pF = Math.hypot(FF.x, FF.y);
        if (0 === pF) return {
          x: 0,
          y: 0
        };
        const HF = ((FF, jF) => {
          const pF = Math.max(0, Math.min(1, FF));
          return "linear" === jF ? pF : pF * pF
        })(pF, jF);
        return {
          x: FF.x / pF * HF,
          y: FF.y / pF * HF
        }
      },
      qF = .5,
      gF = .3,
      iF = .2,
      lF = tF("LT"),
      sF = tF("RT"),
      ZF = FF => FF === lF || FF === sF,
      yF = (FF, jF) => {
        const pF = tF(jF);
        return ZF(pF) ? FF[pF] > .35 : FF[pF] >= qF
      },
      JF = (FF, jF) => FF.map(((FF, pF) => ZF(pF) ? jF[pF] ? FF > .35 : FF >= .55 : FF >= qF)),
      RF = ["Up", "Down", "Left", "Right"],
      DF = FF => RF.includes(FF),
      hF = function(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .5;
        return Math.hypot(FF.x, FF.y) < jF ? null : Math.abs(FF.x) > Math.abs(FF.y) ? FF.x > 0 ? "Right" : "Left" : FF.y > 0 ? "Down" : "Up"
      },
      bF = {
        initialDelayMs: 350,
        intervalMs: 120
      },
      OF = {
        initialDelayMs: 350,
        intervalMs: 150
      },
      YF = ["default", "slow", "off"],
      XF = 800,
      QF = 250,
      mF = (FF, jF) => "off" === jF ? null : "slow" === jF ? {
        initialDelayMs: Math.max(FF.initialDelayMs, XF),
        intervalMs: Math.max(FF.intervalMs, QF)
      } : FF;
    class IF {
      constructor(FF) {
        this.readTiming = FF, this.dz = !1, this.timing = null, this.nextFireMs = 0
      }
      update(FF, jF) {
        return FF ? this.dz ? !!(this.timing && jF >= this.nextFireMs) && (this.nextFireMs = jF + this.timing.intervalMs, !0) : (this.dz = !0, this.timing = this.readTiming(), this.nextFireMs = jF + (null !== (pF = null === (HF = this.timing) || void 0 === HF ? void 0 : HF.initialDelayMs) && void 0 !== pF ? pF : 0), !0) : (this.dz = !1, !1);
        var pF, HF
      }
      reset() {
        this.dz = !1
      }
    }
    const MF = {
        initialDelayMs: 350,
        intervalMs: 80
      },
      TF = {
        initialDelayMs: 400,
        intervalMs: 90
      };
    class LF {
      constructor(FF) {
        this.timer = FF, this.direction = null
      }
      update(FF, jF) {
        return FF !== this.direction && (this.timer.reset(), this.direction = FF), this.timer.update(null !== FF, jF) ? FF : null
      }
      reset() {
        this.timer.reset(), this.direction = null
      }
    }
  },
  10234: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => oF,
      h: () => vF
    });
    let HF = -1 / 0;
    const oF = () => {
        HF = performance.now()
      },
      vF = FF => performance.now() - HF < FF
  },
  10194: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => WF,
      f: () => vF
    });
    var HF = pF(9748),
      oF = pF(9725);
    const vF = FF => (0, oF.bb)(FF, (0, HF.h)().buttonRepeat),
      WF = FF => new oF.e((() => vF(FF)))
  },
  9759: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => KF,
      f: () => vF,
      g: () => tF
    });
    var HF = pF(23),
      oF = pF(9748);
    const vF = (FF, jF) => "OpenShop" === FF ? "shop" === jF : "OpenLobbyLeaderboard" !== FF || "leaderboard" === jF;
    let WF = !1;
    const tF = FF => {
        FF !== WF && (WF = FF, HF.l.Hq(oF.b, (0, oF.h)()))
      },
      KF = () => ((FF, jF) => "shop" === FF && jF ? "shop" : "leaderboard")((0, oF.h)().leaderboardButton, WF)
  },
  9757: (FF, jF, pF) => {
    pF.d(jF, {
      $: () => ZF,
      B: () => hF,
      E: () => gF,
      F: () => iF,
      I: () => qF,
      J: () => DF,
      M: () => zF,
      Q: () => yF,
      T: () => QF,
      W: () => RF,
      Z: () => sF,
      ab: () => lF,
      db: () => JF,
      e: () => fF,
      f: () => VF,
      g: () => mF,
      h: () => WF,
      hb: () => TF,
      k: () => XF,
      kb: () => vF,
      l: () => OF,
      lb: () => bF,
      nb: () => aF,
      p: () => LF,
      qb: () => YF,
      s: () => xF,
      w: () => CF,
      y: () => KF,
      z: () => tF
    });
    var HF = pF(9745),
      oF = pF(9725);
    const vF = {
        min: 25,
        max: 500,
        step: 5
      },
      WF = {
        min: 25,
        max: 100,
        step: 5
      },
      tF = {
        min: 0,
        max: .4,
        step: .01
      },
      KF = {
        min: 25,
        max: 300,
        step: 5
      },
      zF = {
        min: .5,
        max: 6,
        step: .1
      },
      CF = (FF, jF) => {
        if (!Number.isFinite(FF)) return jF.min;
        const pF = jF.min + Math.round((FF - jF.min) / jF.step) * jF.step,
          HF = Math.min(jF.max, Math.max(jF.min, pF));
        return Math.round(1e3 * HF) / 1e3
      },
      qF = FF => `${Math.round(FF)}%`,
      gF = FF => qF(100 * FF),
      iF = FF => `${FF.toFixed(1)}\xd7`,
      lF = [{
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
      sF = [{
        value: "exponential",
        labelKey: "controller:settingsCurveExponential"
      }, {
        value: "linear",
        labelKey: "controller:settingsCurveLinear"
      }, {
        value: "boost",
        labelKey: "controller:settingsCurveBoost"
      }],
      ZF = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "focus",
        labelKey: "controller:settingsMenuNavFocus"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      yF = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "slot",
        labelKey: "controller:settingsInventoryNavSlot"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      JF = [{
        value: "wheel",
        labelKey: "controller:settingsQuickChatWheel"
      }, {
        value: "off",
        labelKey: "controller:settingsQuickChatOff"
      }],
      RF = [{
        value: "shop",
        labelKey: "controller:settingsLeaderboardButtonShop"
      }, {
        value: "leaderboard",
        labelKey: "controller:settingsLeaderboardButtonLeaderboard"
      }],
      DF = [{
        value: "always",
        labelKey: "controller:settingsGyroAlways"
      }, {
        value: "aiming",
        labelKey: "controller:settingsGyroWhileAiming"
      }, {
        value: "button",
        labelKey: "controller:settingsGyroWhileButton"
      }],
      hF = [{
        value: "tapHold",
        labelKey: "controller:settingsEmoteButtonTapHold"
      }, {
        value: "wheel",
        labelKey: "controller:settingsEmoteButtonWheel"
      }],
      bF = [{
        value: "toggle",
        labelKey: "controller:settingsSneakToggle"
      }, {
        value: "hold",
        labelKey: "controller:settingsSneakHold"
      }],
      OF = [{
        value: "default",
        labelKey: "controller:settingsButtonRepeatDefault"
      }, {
        value: "slow",
        labelKey: "controller:settingsButtonRepeatSlow"
      }, {
        value: "off",
        labelKey: "controller:settingsButtonRepeatOff"
      }],
      YF = [{
        value: "short",
        labelKey: "controller:settingsTapHoldShort"
      }, {
        value: "medium",
        labelKey: "controller:settingsTapHoldMedium"
      }, {
        value: "long",
        labelKey: "controller:settingsTapHoldLong"
      }],
      XF = [{
        value: "hold",
        labelKey: "controller:settingsAttackHold"
      }, {
        value: "toggle",
        labelKey: "controller:settingsAttackToggle"
      }],
      QF = {
        southpaw: "controller:settingsLayoutSouthpaw",
        triggersSwapped: "controller:settingsLayoutTriggersSwapped"
      },
      mF = {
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
      IF = {
        gameplay: "controller:settingsGroupGameplay",
        menu: "controller:settingsGroupMenus",
        inventory: "controller:settingsGroupInventory",
        keyboard: "controller:settingsGroupKeyboard"
      },
      MF = [{
        kind: "fixed",
        stick: "move",
        labelKey: "controller:settingsActionMove"
      }, {
        kind: "fixed",
        stick: "look",
        labelKey: "controller:settingsActionLook"
      }],
      TF = HF.g.map((FF => {
        let {
          group: jF,
          actions: pF
        } = FF;
        const HF = pF.map((FF => ({
          kind: "action",
          action: FF
        })));
        return {
          titleKey: IF[jF],
          rows: "gameplay" === jF ? [...MF, ...HF] : HF
        }
      })),
      LF = oF.Z.filter((FF => "Home" !== FF)),
      xF = 1e4;
    class fF {
      constructor(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
        this.cancelButton = FF, this.openButton = jF, this.accepts = pF, this.startMs = null, this.ignoredUntilMs = new Map, this.cancelDownAtMs = null
      }
      update(FF, jF) {
        var pF;
        this.updateIgnored(FF, jF);
        const HF = jF - (null !== (pF = this.startMs) && void 0 !== pF ? pF : jF) >= 250;
        for (const oF of LF)
          if (oF !== this.cancelButton && HF && !this.ignoredUntilMs.has(oF) && FF.wasPressed(oF) && this.accepts(oF)) return {
            kind: "bind",
            button: oF
          };
        if (this.ignoredUntilMs.has(this.cancelButton)) return null;
        if (FF.wasPressed(this.cancelButton)) {
          if (!this.accepts(this.cancelButton)) return {
            kind: "cancel"
          };
          this.cancelDownAtMs = jF
        }
        return null === this.cancelDownAtMs ? null : FF.isHeld(this.cancelButton) && jF - this.cancelDownAtMs >= 700 ? (this.cancelDownAtMs = null, {
          kind: "bind",
          button: this.cancelButton
        }) : FF.wasReleased(this.cancelButton) ? (this.cancelDownAtMs = null, {
          kind: "cancel"
        }) : null
      }
      getBindHoldProgress(FF) {
        return null === this.cancelDownAtMs ? 0 : Math.min(1, (FF - this.cancelDownAtMs) / 700)
      }
      updateIgnored(FF, jF) {
        if (null === this.startMs) {
          this.startMs = jF;
          for (const jF of LF) FF.isDown(jF) && this.ignoredUntilMs.set(jF, 1 / 0);
          this.openButton && !this.ignoredUntilMs.has(this.openButton) && this.ignoredUntilMs.set(this.openButton, jF + 250)
        }
        for (const [pF, HF] of this.ignoredUntilMs) {
          const oF = FF.isDown(pF);
          HF === 1 / 0 ? oF || pF !== this.openButton ? oF || this.ignoredUntilMs.delete(pF) : this.ignoredUntilMs.set(pF, jF + 250) : jF >= HF ? this.ignoredUntilMs.delete(pF) : oF && this.ignoredUntilMs.set(pF, 1 / 0)
        }
      }
    }
    const aF = 6e3;
    class VF {
      constructor() {
        this.downAtMs = null, this.pressesAtMs = []
      }
      update(FF, jF) {
        let {
          pressed: pF,
          dz: HF
        } = FF;
        if (pF) {
          const FF = this.pressesAtMs.at(-1);
          if (this.pressesAtMs = void 0 !== FF && jF - FF < 1500 ? [...this.pressesAtMs, jF] : [jF], this.pressesAtMs.length >= 3) return 1
        }
        return HF ? (this.downAtMs ??= jF, Math.min(1, (jF - this.downAtMs) / 1500)) : (this.downAtMs = null, 0)
      }
    }
  },
  10248: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => vF,
      g: () => oF
    });
    let HF = null;
    const oF = function(FF) {
        const jF = {
          cycle: FF,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return HF = jF, () => {
          HF === jF && (HF = null)
        }
      },
      vF = () => {
        var FF;
        return null !== (FF = HF) && void 0 !== FF && FF.canCycle() ? HF.cycle : null
      }
  },
  6299: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => vF,
      i: () => WF
    });
    var HF = pF(51);
    const oF = new WeakMap,
      vF = FF => {
        var jF;
        const pF = FF.closest("[data-pad-slider]");
        return pF && null !== (jF = oF.get(pF)) && void 0 !== jF ? jF : null
      },
      WF = (FF, jF) => {
        const pF = (0, HF.useRef)(jF);
        pF.current = jF, (0, HF.useEffect)((() => {
          if (FF.current) return ((FF, jF) => (oF.set(FF, jF), () => {
            oF.get(FF) === jF && oF.delete(FF)
          }))(FF.current, {
            adjust: FF => {
              pF.current.adjust(FF)
            },
            setFraction: FF => {
              pF.current.setFraction(FF)
            },
            endDrag: () => {
              pF.current.endDrag()
            }
          })
        }), [FF])
      }
  },
  10354: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => oF,
      i: () => WF,
      j: () => vF,
      k: () => HF,
      o: () => tF,
      r: () => zF,
      s: () => CF
    });
    const HF = "controllerActionWheelOpen",
      oF = "controllerActionWheelAim",
      vF = "controllerActionWheelCommit",
      WF = "controllerActionWheelClose",
      tF = "controllerActionWheelPick";
    let KF = !1;
    const zF = () => KF,
      CF = FF => {
        KF = FF
      }
  },
  10349: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => vF,
      c: () => oF
    });
    let HF = 0;
    const oF = () => {
        HF++
      },
      vF = () => HF
  },
  10239: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => KF,
      e: () => oF,
      g: () => WF,
      j: () => vF,
      l: () => HF,
      o: () => zF
    });
    const HF = "controllerQuickChatWheelOpen",
      oF = "controllerQuickChatWheelAim",
      vF = "controllerQuickChatWheelCommit",
      WF = "controllerQuickChatWheelClose";
    let tF = !1;
    const KF = () => tF,
      zF = FF => {
        tF = FF
      }
  },
  10263: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => vF,
      e: () => oF
    });
    var HF = pF(23);
    const oF = "localBlockBroken";

    function vF() {
      return {
        onPlayerChangeBlock(FF, jF, pF, vF, WF, tF) {
          "Air" === tF && HF.l.Hq(oF)
        }
      }
    }
  },
  10256: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => oF
    });
    var HF = pF(1393);

    function oF(FF, jF) {
      var pF, oF;
      try {
        const pF = (0, HF.e)();
        if ("function" === typeof pF) {
          const HF = new pF(FF, jF);
          if (HF.type === FF) return HF
        }
      } catch {}
      const vF = document.createEvent("Event");
      return vF.initEvent(FF, null !== (pF = null === jF || void 0 === jF ? void 0 : jF.bubbles) && void 0 !== pF && pF, null !== (oF = null === jF || void 0 === jF ? void 0 : jF.cancelable) && void 0 !== oF && oF), vF
    }
  },
  10307: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => WF
    });
    var HF = pF(10313),
      oF = pF(654),
      vF = pF(121);

    function WF(FF) {
      var jF, pF;
      if ((0, oF.P)(FF)) return !0;
      const WF = null !== (jF = null === (pF = vF.siteUsedData[vF.siteUsed]) || void 0 === pF ? void 0 : pF.adConfig.showRewardedAds) && void 0 !== jF && jF;
      for (const oF in FF) {
        const jF = FF[oF];
        if (null !== jF && void 0 !== jF && jF.items)
          for (const FF in jF.items)
            if ((0, HF.m)(jF.items[FF], WF)) return !1
      }
      return !0
    }
  },
  10362: () => {},
  9795: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/A.926fb88933484dfbde14.svg"
  },
  9798: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/B.9f5ec099f78f84e44427.svg"
  },
  9802: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  9804: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  9809: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/LB.3a20b15927b55d5d8b60.svg"
  },
  9818: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  9824: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/LT.9fdc5e69011b9d41f50a.svg"
  },
  9829: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  9833: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  9837: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Menu.c903a662eb685211e52e.svg"
  },
  9839: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/RB.bba470ddb76ceec5d168.svg"
  },
  9842: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  9845: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/RT.e5a9fbcc3c79550111ca.svg"
  },
  9848: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  9852: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  9856: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  9861: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/View.0c9378b5d720a636d50d.svg"
  },
  9867: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/X.c9377519af94e6dce1d7.svg"
  },
  9870: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Y.62d8c17731dd2e172426.svg"
  },
  9876: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/A.958a6de9474f8d0c9caf.svg"
  },
  9882: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/B.d05958bfa88a1162b47a.svg"
  },
  9884: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Down.db68fb3980768eb54671.svg"
  },
  9892: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  9900: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/LB.37a3c5128c958ec2a0c2.svg"
  },
  9902: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/LS.15b0cc5bf3f2fe7bbd8b.svg"
  },
  9905: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/LT.5412ae5222c69f8c833f.svg"
  },
  9914: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Left.4457b2895ce94a5df32e.svg"
  },
  9919: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  9925: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Menu.1e8427f8133c9d456c53.svg"
  },
  9927: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/RB.c96c4aa2590209e930c7.svg"
  },
  9936: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/RS.8d70d147cf1ab136e845.svg"
  },
  9942: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/RT.1e4691bb5a7c049693df.svg"
  },
  9950: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Right.a1e101413040c540b879.svg"
  },
  9953: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  9960: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Up.7544a65ad4f611a55775.svg"
  },
  9968: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/View.003cae39de89cae0b9d8.svg"
  },
  9977: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/X.d88b6e62dd8fb4bda32a.svg"
  },
  9979: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Y.428d3e70775877892f82.svg"
  },
  9984: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  9992: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  9996: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  10002: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Home.ea8b009cfa9562aa644e.svg"
  },
  10005: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/LB.f283d355d22fc107d6d6.svg"
  },
  10007: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  10011: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/LT.13e66c122e7ee04bb876.svg"
  },
  10016: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  10023: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10027: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Menu.90fc4e918900eb5062a0.svg"
  },
  10030: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/RB.918a7f16dc054d96b6f3.svg"
  },
  10036: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  10041: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/RT.a0523211130959598bed.svg"
  },
  10047: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  10056: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10063: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  10065: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/View.0bc952e292c28c3baac2.svg"
  },
  10068: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  10076: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  },
  10084: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  10091: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  10096: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  10102: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Home.8898f76b20962fe52ab7.svg"
  },
  10107: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/LB.689ba3703ae248f2e4cc.svg"
  },
  10112: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  10114: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/LT.9c2d10d335ab5c590525.svg"
  },
  10118: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  10122: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10125: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Menu.9e485791ea97009871ca.svg"
  },
  10129: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/RB.7ee5ce48dd551f993f80.svg"
  },
  10138: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  10146: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/RT.903ecadc55a9e9e00f07.svg"
  },
  10149: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  10156: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10162: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  10166: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/View.3c5eeb34f0413bde4a65.svg"
  },
  10172: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  10181: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);