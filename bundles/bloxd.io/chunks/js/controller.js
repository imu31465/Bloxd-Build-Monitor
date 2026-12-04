export const id = 37;
export const ids = [37];
export const modules = {
  10232: (FF, cF, IF) => {
    var KF = {
      "./nintendo/A.svg": 10240,
      "./nintendo/B.svg": 10244,
      "./nintendo/Down.svg": 10252,
      "./nintendo/Home.svg": 10257,
      "./nintendo/LB.svg": 10263,
      "./nintendo/LS.svg": 10271,
      "./nintendo/LT.svg": 10273,
      "./nintendo/Left.svg": 10278,
      "./nintendo/LeftStick.svg": 10285,
      "./nintendo/Menu.svg": 10289,
      "./nintendo/RB.svg": 10293,
      "./nintendo/RS.svg": 10301,
      "./nintendo/RT.svg": 10306,
      "./nintendo/Right.svg": 10313,
      "./nintendo/RightStick.svg": 10318,
      "./nintendo/Up.svg": 10327,
      "./nintendo/View.svg": 10330,
      "./nintendo/X.svg": 10334,
      "./nintendo/Y.svg": 10341,
      "./playstation/A.svg": 10344,
      "./playstation/B.svg": 10353,
      "./playstation/Down.svg": 10355,
      "./playstation/Home.svg": 10362,
      "./playstation/LB.svg": 10365,
      "./playstation/LS.svg": 10373,
      "./playstation/LT.svg": 10375,
      "./playstation/Left.svg": 10384,
      "./playstation/LeftStick.svg": 10391,
      "./playstation/Menu.svg": 10398,
      "./playstation/RB.svg": 10401,
      "./playstation/RS.svg": 10403,
      "./playstation/RT.svg": 10409,
      "./playstation/Right.svg": 10414,
      "./playstation/RightStick.svg": 10418,
      "./playstation/Up.svg": 10425,
      "./playstation/View.svg": 10431,
      "./playstation/X.svg": 10440,
      "./playstation/Y.svg": 10447,
      "./steamdeck/A.svg": 10451,
      "./steamdeck/B.svg": 10453,
      "./steamdeck/Down.svg": 10456,
      "./steamdeck/Home.svg": 10458,
      "./steamdeck/LB.svg": 10462,
      "./steamdeck/LS.svg": 10471,
      "./steamdeck/LT.svg": 10479,
      "./steamdeck/Left.svg": 10483,
      "./steamdeck/LeftStick.svg": 10489,
      "./steamdeck/Menu.svg": 10497,
      "./steamdeck/RB.svg": 10499,
      "./steamdeck/RS.svg": 10503,
      "./steamdeck/RT.svg": 10508,
      "./steamdeck/Right.svg": 10510,
      "./steamdeck/RightStick.svg": 10512,
      "./steamdeck/Up.svg": 10519,
      "./steamdeck/View.svg": 10527,
      "./steamdeck/X.svg": 10534,
      "./steamdeck/Y.svg": 10543,
      "./xbox/A.svg": 10550,
      "./xbox/B.svg": 10552,
      "./xbox/Down.svg": 10557,
      "./xbox/Home.svg": 10561,
      "./xbox/LB.svg": 10565,
      "./xbox/LS.svg": 10572,
      "./xbox/LT.svg": 10576,
      "./xbox/Left.svg": 10579,
      "./xbox/LeftStick.svg": 10586,
      "./xbox/Menu.svg": 10591,
      "./xbox/RB.svg": 10598,
      "./xbox/RS.svg": 10602,
      "./xbox/RT.svg": 10606,
      "./xbox/Right.svg": 10610,
      "./xbox/RightStick.svg": 10612,
      "./xbox/Up.svg": 10620,
      "./xbox/View.svg": 10623,
      "./xbox/X.svg": 10627,
      "./xbox/Y.svg": 10631
    };

    function sF(FF) {
      var cF = AF(FF);
      return IF(cF)
    }

    function AF(FF) {
      if (!IF.o(KF, FF)) {
        var cF = new Error("Cannot find module '" + FF + "'");
        throw cF.code = "MODULE_NOT_FOUND", cF
      }
      return KF[FF]
    }
    sF.keys = function() {
      return Object.keys(KF)
    }, sF.resolve = AF, FF.exports = sF, sF.id = 10232
  },
  10785: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => qF,
      f: () => LF,
      g: () => CF
    });
    var KF = IF(83),
      sF = IF(5869),
      AF = IF(1316),
      uF = IF(1710),
      iF = IF(34),
      bF = IF(5194),
      oF = IF(3450),
      rF = IF(771),
      GF = IF(3961),
      kF = IF(2300),
      QF = IF(2361),
      YF = IF(1393),
      zF = IF(26),
      BF = IF(1905),
      JF = IF(1294),
      SF = IF.n(JF),
      VF = IF(10791),
      tF = IF(10800),
      RF = IF(10805),
      pF = IF(10699),
      fF = IF(10810),
      MF = IF(4323),
      eF = (IF(10816), IF(1490));
    let DF = null;

    function LF() {
      return null !== DF
    }

    function CF() {
      return "pad" === DF
    }

    function xF() {
      return "inGame" === zF.c.get("gameState") && !(0, BF.n)()
    }

    function aF(FF) {
      return (0, tF.u)(FF, rF.n, tF.d, tF.f, tF.i)
    }
    const qF = (0, KF.memo)((function() {
      const {
        t: FF
      } = (0, YF.F)(), {
        userContext: cF
      } = (0, AF.e)(), [IF, zF] = (0, KF.useState)(null), [JF, LF] = (0, KF.useState)(null), CF = (0, KF.useRef)(null), qF = (0, KF.useCallback)((FF => {
        CF.current = FF, LF(FF)
      }), []), PF = (0, KF.useRef)(0), TF = (0, KF.useRef)(null), dF = (0, KF.useRef)({
        x: 0,
        y: 0
      }), [XF, yF] = (0, KF.useState)(0), lF = (0, KF.useMemo)((() => function(FF) {
        const cF = [];
        for (let KF = 0; KF < rF.n; KF++) {
          var IF;
          cF.push(null !== (IF = FF[KF]) && void 0 !== IF ? IF : null)
        }
        return cF
      }((0, GF.j)(cF.getPlayerCosmetics().emote))), [cF, XF]);
      (0, QF.c)("cosmeticsUpdated", (FF => {
        FF.some((FF => FF.local && "emote" === FF.HI)) && yF((FF => FF + 1))
      }));
      const HF = (0, KF.useRef)(!1),
        OF = (0, KF.useCallback)((function(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          "pad" === FF && (0, RF.f)(), HF.current = cF, dF.current = {
            x: 0,
            y: 0
          }, qF(null), zF(FF)
        }), [qF]),
        UF = (0, KF.useCallback)((() => {
          zF(null), qF(null), dF.current = {
            x: 0,
            y: 0
          }
        }), [qF]),
        hF = (0, KF.useCallback)((FF => {
          if (Date.now() < PF.current) return;
          const cF = (0, oF.g)(FF),
            IF = !!cF.holdUntilMove,
            KF = IF ? 600 : Math.ceil(1e3 * cF.animation.animation_length / oF.c) + 200;
          PF.current = Date.now() + KF, TF.current = FF, kF.gameBridge.send("playEmote", FF), kF.gameBridge.send("applyTemporaryThirdPerson", IF ? {} : {
            durationMs: KF
          })
        }), []);
      (0, uF.e)("requestToggleEmoteWheel", (() => {
        null === IF ? xF() && OF("click") : UF()
      })), (0, uF.e)("requestEmoteWheelHoldOpen", (() => {
        null === IF && xF() && OF((0, VF.b)() ? "hold" : "click")
      })), (0, uF.e)("requestEmoteWheelPadOpen", (FF => {
        null !== IF || !xF() || (0, pF.c)() || (0, fF.o)() || OF("pad", FF)
      })), (0, uF.e)("requestEmoteRepeatLast", (() => {
        if (null !== IF || !xF() || (0, pF.c)() || (0, fF.o)()) return;
        const FF = TF.current;
        null !== FF && lF.includes(FF) ? hF(FF) : OF("pad", !0)
      }));
      const mF = () => {
        const FF = CF.current,
          cF = null !== FF ? lF[FF] : null;
        null !== cF && "pad" === IF && Date.now() < PF.current || (UF(), null !== cF && hF(cF))
      };
      (0, uF.e)("emoteWheelPadAim", (FF => {
        if ("pad" !== IF) return;
        const cF = (0, tF.C)(FF, rF.n, CF.current);
        qF(null !== cF && null !== lF[cF] ? cF : null)
      })), (0, uF.e)("requestEmoteWheelPadCommit", (FF => {
        "pad" !== IF || FF && HF.current || mF()
      })), (0, uF.e)("appManagerUpdated|activeInputDevice", (FF => {
        null !== IF && "pad" === IF !== ("gamepad" === FF) && UF()
      })), (0, KF.useLayoutEffect)((() => (DF = IF, (0, bF.x)("emoteWheel", "pad" === IF), iF.k.YG(bF.q), () => {
        DF = null, (0, bF.x)("emoteWheel", !1), iF.k.YG(bF.q)
      })), [IF]), (0, uF.e)("requestEmoteWheelHoldRelease", (() => {
        "hold" === IF && mF()
      })), (0, uF.e)("requestEmoteWheelClose", (() => {
        null !== IF && UF()
      })), (0, uF.e)("appManagerUpdated|gameState", (FF => {
        "inGame" !== FF && UF()
      }));
      const nF = () => {
        (0, BF.n)() && UF()
      };
      if ((0, uF.e)("appManagerUpdated|openEverythingMenuName", nF), (0, uF.e)("appManagerUpdated|openInGameMenuName", nF), (0, uF.e)("pointerLockUpdate", (FF => {
          FF || "hold" !== IF || UF()
        })), (0, KF.useEffect)((() => {
          if (null === IF) return;
          const FF = FF => {
            "Escape" === FF.key && (FF.stopImmediatePropagation(), FF.preventDefault(), UF())
          };
          return document.addEventListener("keydown", FF, !0), () => {
            document.removeEventListener("keydown", FF, !0)
          }
        }), [IF, UF]), (0, sF.e)(!0, "click" === IF, "EmoteWheelOverlay"), (0, KF.useEffect)((() => {
          if ("hold" === IF) return kF.gameBridge.send("holdEmoteWheel", !0), () => {
            kF.gameBridge.send("holdEmoteWheel", !1)
          }
        }), [IF]), (0, KF.useEffect)((() => {
          if ("hold" !== IF) return;
          const FF = parseFloat(window.getComputedStyle(document.documentElement).fontSize),
            cF = tF.r * FF,
            KF = tF.n * FF,
            sF = FF => {
              let IF = dF.current.x + FF.movementX,
                sF = dF.current.y + FF.movementY;
              const AF = Math.hypot(IF, sF);
              if (AF > cF) {
                const FF = cF / AF;
                IF *= FF, sF *= FF
              }
              dF.current = {
                x: IF,
                y: sF
              }, qF(function(FF, cF, IF, KF) {
                if (Math.hypot(FF, cF) < IF) return null;
                const sF = (0, tF.x)(FF, cF, rF.n);
                return null === KF[sF] ? null : sF
              }(IF, sF, KF, lF))
            };
          return document.addEventListener("mousemove", sF), () => {
            document.removeEventListener("mousemove", sF)
          }
        }), [IF, lF, qF]), null === IF) return null;
      const ZF = "hold" === IF || "pad" === IF,
        jF = null !== JF ? lF[JF] : null,
        NF = null !== jF ? (0, oF.g)(jF).displayName : FF("emotes:pickEmote");
      return (0, eF.jsx)("div", {
        className: SF()("EmoteWheelOverlay", {
          EmoteWheelOverlayPad: "pad" === IF
        }),
        onMouseDown: FF => {
          FF.target === FF.currentTarget && UF()
        },
        children: (0, eF.jsxs)("div", {
          className: "EmoteWheel",
          style: {
            width: 2 * tF.r + "rem",
            height: 2 * tF.r + "rem"
          },
          children: [(0, eF.jsxs)("svg", {
            className: "EmoteWheelSvg",
            viewBox: `0 0 ${tF.j} ${tF.j}`,
            children: [lF.map(((cF, IF) => {
              const KF = null !== cF,
                sF = ZF && IF === JF;
              return (0, eF.jsx)("path", {
                d: aF(IF),
                className: SF()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: sF,
                  EmoteWheelWedgeDisabled: !KF
                }),
                onClick: FF => {
                  FF.stopPropagation(), null !== cF && (FF => {
                    UF(), hF(FF)
                  })(cF)
                },
                "aria-label": null !== cF ? (0, oF.g)(cF).displayName : FF("emotes:emptySlot")
              }, IF)
            })), (0, eF.jsx)("circle", {
              className: "EmoteWheelOuterRing",
              cx: tF.d,
              cy: tF.d,
              r: tF.i
            }), (0, eF.jsx)("circle", {
              className: "EmoteWheelInnerRing",
              cx: tF.d,
              cy: tF.d,
              r: tF.f
            }), ZF && null !== JF && (0, eF.jsx)("path", {
              className: "EmoteWheelWedgeOutline",
              d: aF(JF)
            })]
          }), lF.map(((FF, cF) => {
            const IF = null !== FF,
              KF = ZF && cF === JF,
              sF = (0, tF.z)(cF, rF.n),
              AF = tF.b * Math.cos(sF),
              uF = tF.b * Math.sin(sF);
            return (0, eF.jsx)("div", {
              className: SF()("EmoteWheelSlotIcon", {
                EmoteWheelSlotIconHighlighted: KF,
                EmoteWheelSlotIconDisabled: !IF
              }),
              style: {
                left: `calc(50% + ${AF}rem)`,
                top: `calc(50% + ${uF}rem)`,
                backgroundImage: IF ? `url(${(0,MF.d)("emote",FF)})` : void 0
              },
              "aria-hidden": !0
            }, cF)
          })), (0, eF.jsx)("div", {
            className: "EmoteWheelHint SmallTextBold",
            children: NF
          })]
        })
      })
    }))
  },
  6714: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => YF,
      g: () => tF,
      h: () => zF,
      i: () => VF
    });
    var KF = IF(83),
      sF = IF(6722),
      AF = IF(5628),
      uF = IF(1600),
      iF = IF(4794),
      bF = IF(1294),
      oF = IF.n(bF),
      rF = IF(1590),
      GF = IF(2029),
      kF = IF(6745),
      QF = IF(1490);

    function YF(FF) {
      let {
        label: cF,
        onClick: IF,
        checked: KF,
        circleInfoText: sF,
        className: iF,
        disabled: bF,
        note: rF
      } = FF;
      return (0, QF.jsxs)("div", {
        "aria-disabled": bF || void 0,
        "data-pad-focusable": !0,
        className: oF()("SettingBox CheckboxContainer", {
          [iF]: iF,
          SettingBoxDisabled: bF
        }),
        onClick: () => {
          bF || IF(!KF)
        },
        children: [(0, QF.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, QF.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, QF.jsx)(AF.c, {
              className: "SettingsCheckbox",
              checked: KF,
              disabled: bF,
              onChange: () => {}
            })
          }), (0, QF.jsxs)("div", {
            className: "CheckboxText",
            children: [cF, sF && (0, QF.jsx)("span", {
              onClick: FF => FF.stopPropagation(),
              children: (0, QF.jsx)(uF.d, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: sF
              })
            })]
          })]
        }), rF && (0, QF.jsx)("div", {
          className: "SettingNote",
          children: rF
        })]
      })
    }

    function zF(FF) {
      let {
        name: cF,
        onChange: IF,
        min: sF,
        max: AF,
        step: iF,
        initValue: bF,
        circleInfoText: rF,
        format: GF,
        className: kF,
        padStep: YF,
        disabled: zF = !1,
        selectableMax: BF,
        cappedNote: JF,
        note: VF,
        onChangeComplete: tF,
        labelAction: RF
      } = FF;
      const [pF, fF] = (0, KF.useState)(bF), MF = (0, KF.useRef)(bF);
      (0, KF.useEffect)((() => {
        MF.current = bF, fF(bF)
      }), [bF]);
      const eF = void 0 !== BF && BF < AF,
        DF = eF ? {
          "--slider-selectable": (BF - sF) / (AF - sF)
        } : void 0,
        LF = eF && JF ? JF : VF,
        CF = (0, QF.jsxs)("div", {
          className: "SliderText",
          children: [`${cF}: ${GF?GF(pF):pF}`, rF && (0, QF.jsx)(uF.d, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: rF
          })]
        });
      return (0, QF.jsxs)("div", {
        className: oF()("SettingBox SettingsSliderDiv", {
          [kF]: kF,
          SettingBoxDisabled: zF,
          SliderCapped: eF
        }),
        style: DF,
        children: [void 0 === RF && CF, void 0 !== RF && (0, QF.jsxs)("div", {
          className: "SliderHeader",
          children: [CF, RF]
        }), (0, QF.jsx)("div", {
          className: "SliderDiv",
          children: (0, QF.jsx)(SF, {
            value: pF,
            min: sF,
            max: AF,
            step: iF,
            onChange: FF => {
              if (eF && FF >= BF && pF === BF) return;
              const cF = eF ? Math.min(FF, BF) : FF;
              MF.current = cF, fF(cF), IF(cF)
            },
            onChangeComplete: tF && (() => {
              tF(MF.current)
            }),
            format: GF,
            padStep: YF,
            disabled: zF
          })
        }), LF && (0, QF.jsx)("div", {
          className: "SettingNote",
          children: LF
        })]
      })
    }
    const BF = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function JF(FF) {
      var cF;
      return (null !== (cF = String(FF).split(".")[1]) && void 0 !== cF ? cF : "").length
    }

    function SF(FF) {
      let {
        value: cF,
        min: IF,
        max: AF,
        step: uF,
        onChange: iF,
        orientation: bF,
        reverse: oF,
        setIsChanging: rF,
        tooltip: GF,
        labels: YF,
        handleLabel: zF,
        format: SF,
        onChangeStart: VF,
        onChangeComplete: tF,
        padStep: RF,
        disabled: pF = !1
      } = FF;
      const fF = (0, KF.useRef)(null),
        MF = (0, KF.useRef)(null);
      (0, KF.useLayoutEffect)((() => {
        var FF, cF, IF;
        const KF = null !== (FF = null === (cF = fF.current) || void 0 === cF ? void 0 : cF.querySelector(".rangeslider")) && void 0 !== FF ? FF : null;
        null === KF || void 0 === KF || KF.setAttribute("data-pad-slider", ""), null === KF || void 0 === KF || KF.setAttribute("data-pad-focusable", ""), null === KF || void 0 === KF || null === (IF = KF.querySelector(".rangeslider__handle")) || void 0 === IF || IF.setAttribute("data-pad-slider-handle", ""), MF.current = KF
      }), []), (0, KF.useLayoutEffect)((() => {
        var FF, cF;
        pF ? null === (FF = MF.current) || void 0 === FF || FF.setAttribute("aria-disabled", "true") : null === (cF = MF.current) || void 0 === cF || cF.removeAttribute("aria-disabled")
      }), [pF]);
      const eF = Math.max(JF(uF), JF(IF)),
        DF = FF => {
          if (FF >= AF) return AF;
          if (FF <= IF) return IF;
          const cF = Number((Math.round((FF - IF) / uF) * uF + IF).toFixed(eF));
          return Math.min(AF, Math.max(IF, cF))
        },
        LF = (0, KF.useRef)(tF);
      LF.current = tF, (0, KF.useEffect)((() => {
        const FF = fF.current;
        if (!FF) return;
        const cF = FF => {
          var cF;
          BF.has(FF.key) && (null === (cF = LF.current) || void 0 === cF || cF.call(LF))
        };
        return FF.addEventListener("keyup", cF), () => {
          FF.removeEventListener("keyup", cF)
        }
      }), []);
      const CF = (0, KF.useRef)(null),
        xF = (0, KF.useRef)((() => {}));
      xF.current = () => {
        null === rF || void 0 === rF || rF(!1), null === tF || void 0 === tF || tF()
      }, (0, KF.useLayoutEffect)((() => {
        const FF = CF.current,
          cF = fF.current;
        let IF = !1;
        const KF = () => {
            FF.state.active && FF.handleEnd()
          },
          sF = FF => {
            IF = Array.from(FF.touches).some((FF => FF.target instanceof Node && cF.contains(FF.target))), "touchcancel" !== FF.type || IF || KF()
          },
          AF = () => {
            IF || document.hasFocus() || KF()
          },
          uF = FF => {
            IF || FF.buttons !== 1 << [0, 2, 1][FF.button] || KF()
          };
        return cF.addEventListener("touchstart", sF, !0), cF.addEventListener("touchend", sF, !0), cF.addEventListener("touchcancel", sF, !0), window.addEventListener("blur", AF), document.addEventListener("mousedown", uF, !0), () => {
          cF.removeEventListener("touchstart", sF, !0), cF.removeEventListener("touchend", sF, !0), cF.removeEventListener("touchcancel", sF, !0), window.removeEventListener("blur", AF), document.removeEventListener("mousedown", uF, !0), document.removeEventListener("mousemove", FF.handleDrag), document.removeEventListener("mouseup", FF.handleEnd), FF.state.active && xF.current()
        }
      }), []);
      const aF = (0, KF.useRef)(!1);
      return (0, kF.g)(MF, {
        adjust: FF => {
          if (pF) return;
          const KF = null !== RF && void 0 !== RF ? RF : Math.max(uF, Math.round((AF - IF) / 20 / uF) * uF),
            sF = DF(cF + FF * KF * (oF ? -1 : 1));
          sF !== cF && (null === VF || void 0 === VF || VF(), iF(sF), null === tF || void 0 === tF || tF())
        },
        setFraction: FF => {
          if (pF) return;
          const KF = DF(IF + (oF ? 1 - FF : FF) * (AF - IF));
          KF !== cF && (aF.current || (aF.current = !0, null === VF || void 0 === VF || VF()), iF(KF))
        },
        endDrag: () => {
          aF.current && (aF.current = !1, null === tF || void 0 === tF || tF())
        }
      }), (0, QF.jsx)("div", {
        ref: fF,
        style: {
          display: "contents"
        },
        children: (0, QF.jsx)(sF.e, {
          ref: CF,
          value: cF,
          min: IF,
          max: AF,
          step: uF,
          onChange: (FF, cF) => {
            if ("keydown" !== cF.type) {
              if ("mousemove" === cF.type && 0 === cF.buttons) return void CF.current.handleEnd();
              if (CF.current.state.limit <= 0) return
            }
            iF(DF(FF))
          },
          orientation: bF,
          reverse: oF,
          tooltip: GF,
          labels: YF,
          handleLabel: zF,
          format: SF,
          onChangeStart: () => {
            null === VF || void 0 === VF || VF(), null === rF || void 0 === rF || rF(!0)
          },
          onChangeComplete: () => {
            xF.current()
          }
        })
      })
    }
    async function VF() {
      const FF = rF.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await FF.getResult() && (0, GF.reloadBloxd)()
    }

    function tF(FF) {
      let {
        label: cF,
        options: IF,
        value: KF,
        onChange: sF,
        circleInfoText: AF
      } = FF;
      return (0, QF.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, QF.jsxs)("div", {
          className: "SliderText",
          children: [cF, AF && (0, QF.jsx)(uF.d, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: AF
          })]
        }), (0, QF.jsx)(iF.e, {
          ariaLabel: cF,
          options: IF,
          value: KF,
          onChange: sF
        })]
      })
    }
  },
  10734: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => uF,
      g: () => AF
    });
    var KF = IF(2276);
    const sF = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      AF = FF => "string" === typeof FF.icon && "" !== FF.icon && "string" === typeof FF.keycode && sF.test(FF.keycode),
      uF = FF => "Space" === FF ? "_" : KF.k[FF]
  },
  10791: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => sF
    });
    var KF = IF(26);

    function sF() {
      return !KF.c.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  10800: (FF, cF, IF) => {
    IF.d(cF, {
      B: () => kF,
      C: () => QF,
      b: () => AF,
      d: () => iF,
      f: () => oF,
      i: () => bF,
      j: () => uF,
      n: () => sF,
      r: () => KF,
      u: () => YF,
      x: () => GF,
      z: () => rF
    });
    const KF = 14,
      sF = 6,
      AF = (KF + sF) / 2,
      uF = 200,
      iF = uF / 2,
      bF = uF / 2 - 1,
      oF = sF / KF * (uF / 2),
      rF = (FF, cF) => -Math.PI / 2 + 2 * FF * Math.PI / cF,
      GF = (FF, cF, IF) => {
        const KF = 2 * Math.PI / IF;
        return (Math.round((Math.atan2(cF, FF) + Math.PI / 2) / KF) % IF + IF) % IF
      },
      kF = .5,
      QF = (FF, cF, IF) => Math.hypot(FF.x, FF.y) < kF ? IF : GF(FF.x, FF.y, cF),
      YF = (FF, cF, IF, KF, sF) => {
        const AF = Math.PI / cF,
          uF = rF(FF, cF),
          iF = uF - AF,
          bF = uF + AF,
          oF = (FF, cF) => `${IF+FF*Math.cos(cF)} ${IF+FF*Math.sin(cF)}`;
        return [`M ${oF(KF,iF)}`, `L ${oF(sF,iF)}`, `A ${sF} ${sF} 0 0 1 ${oF(sF,bF)}`, `L ${oF(KF,bF)}`, `A ${KF} ${KF} 0 0 0 ${oF(KF,iF)}`, "Z"].join(" ")
      }
  },
  10829: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => uF
    });
    var KF = IF(83),
      sF = IF(10760),
      AF = IF(3761);

    function uF() {
      const FF = (0, AF.e)("shopInfo"),
        [, cF] = (0, KF.useState)((() => (0, sF.b)(FF)));
      return (0, AF.d)("shopInfo", (FF => {
        cF((0, sF.b)(FF))
      })), !(0, sF.b)(FF)
    }
  },
  10181: (FF, cF, IF) => {
    IF.d(cF, {
      A: () => YF,
      d: () => uF,
      g: () => sF,
      j: () => AF,
      n: () => kF,
      o: () => GF,
      q: () => oF,
      s: () => iF,
      v: () => KF,
      x: () => QF
    });
    const KF = ["menuConfirm", "menuBack", "menuTabPrevious", "menuTabNext", "menuPageUp", "menuPageDown", "menuSecondary", "menuToggleCursor"],
      sF = [{
        group: "gameplay",
        actions: ["jump", "sneak", "sneakToggle", "zoom", "sprint", "attack", "use", "hotbarPrevious", "hotbarNext", "inventory", "actionButton", "perspective", "pickBlock", "drop", "emoteWheel", "chat", "pause", "leaderboard"]
      }, {
        group: "menu",
        actions: KF
      }, {
        group: "inventory",
        actions: ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryClose", "inventoryPanelPrevious", "inventoryPanelNext", "inventoryDrop", "inventoryHotbarSwap"]
      }, {
        group: "keyboard",
        actions: ["keyboardType", "keyboardBackspace", "keyboardSpace", "keyboardCaretLeft", "keyboardCaretRight", "keyboardShift", "keyboardSymbols", "keyboardSubmit", "keyboardClose", "keyboardChannel"]
      }],
      AF = {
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
      uF = [
        ["pickBlock", "perspective"],
        ["zoom", "sneakToggle"]
      ],
      iF = FF => {
        var cF;
        return null !== (cF = uF.find((cF => cF.includes(FF)))) && void 0 !== cF ? cF : [FF]
      },
      bF = Object.fromEntries(sF.flatMap((FF => {
        let {
          group: cF,
          actions: IF
        } = FF;
        return IF.map((FF => [FF, cF]))
      }))),
      oF = FF => bF[FF],
      rF = {
        pause: ["menu"],
        leaderboard: ["menu"],
        inventory: ["menu"],
        menuPageUp: ["inventory"],
        menuPageDown: ["inventory"]
      },
      GF = FF => {
        var cF;
        return [oF(FF), ...null !== (cF = rF[FF]) && void 0 !== cF ? cF : []]
      },
      kF = new Set(["menu", "inventory", "keyboard"]),
      QF = {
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
      YF = new Set(["forward", "backward", "left", "right"])
  },
  10174: (FF, cF, IF) => {
    IF.d(cF, {
      C: () => VF,
      F: () => DF,
      I: () => rF,
      L: () => eF,
      N: () => xF,
      b: () => SF,
      f: () => RF,
      g: () => kF,
      k: () => QF,
      m: () => qF,
      o: () => CF,
      q: () => LF,
      t: () => tF,
      w: () => aF,
      y: () => MF
    });
    var KF = IF(10181),
      sF = IF(10186),
      AF = IF(10161),
      uF = IF(10206);
    const iF = FF => {
        var cF, IF;
        return null !== (cF = null === (IF = KF.d.find((cF => {
          let [IF] = cF;
          return IF === FF
        }))) || void 0 === IF ? void 0 : IF[1]) && void 0 !== cF ? cF : FF
      },
      bF = (FF, cF) => {
        var IF;
        const sF = iF(cF);
        return null !== (IF = FF[sF]) && void 0 !== IF ? IF : KF.j[sF]
      },
      oF = new Map([
        ["menuConfirm", "menuBack"],
        ["inventoryPrimary", "inventoryClose"],
        ["keyboardType", "keyboardClose"]
      ].flatMap((FF => {
        let [cF, IF] = FF;
        return [
          [cF, IF],
          [IF, cF]
        ]
      }))),
      rF = (FF, cF) => null !== FF && void 0 !== FF ? FF : "nintendo" === cF,
      GF = FF => rF((0, sF.i)().swapConfirmBack, (0, sF.j)()) && oF.get(FF) || FF,
      kF = FF => bF((0, sF.i)().bindings, GF(FF)),
      QF = FF => KF.j[iF(GF(FF))],
      YF = Object.keys(KF.j),
      zF = FF => "gameplay" === (0, KF.q)(FF) ? ["gameplay"] : (0, KF.o)(FF),
      BF = (FF, cF) => {
        const IF = zF(cF);
        return zF(FF).some((FF => IF.includes(FF)))
      },
      JF = (FF, cF, IF) => {
        const sF = bF(FF, cF),
          uF = new Set((0, KF.s)(cF)),
          oF = [...uF];
        for (let KF = oF.pop(); KF; KF = oF.pop())
          for (const cF of YF) {
            const AF = bF(FF, cF);
            uF.has(cF) || AF !== IF && AF !== sF || !BF(KF, cF) || (uF.add(cF), oF.push(cF))
          }
        const rF = {
          ...FF
        };
        for (const GF of uF) {
          const cF = bF(FF, GF) === sF ? IF : sF,
            uF = (0, KF.o)(GF).some((FF => KF.n.has(FF)));
          if ((0, AF.M)(cF) && uF) return null;
          rF[iF(GF)] = cF
        }
        for (const AF of Object.keys(rF)) rF[AF] === KF.j[AF] && delete rF[AF];
        return rF
      },
      SF = (FF, cF) => null !== JF((0, sF.i)().bindings, GF(FF), cF),
      VF = (FF, cF) => {
        if (kF(FF) === cF) return !0;
        const IF = JF((0, sF.i)().bindings, GF(FF), cF);
        return !!IF && ((0, sF.k)({
          bindings: IF
        }), !0)
      },
      tF = (FF, cF) => {
        const IF = (0, KF.s)(cF);
        return YF.filter((cF => iF(cF) === cF && !IF.includes(cF) && bF(FF, GF(cF)) !== kF(cF)))
      },
      RF = ["southpaw", "triggersSwapped"],
      pF = {
        southpaw: {
          sprint: "RS",
          sneakToggle: "LS"
        },
        triggersSwapped: {
          attack: "LT",
          use: "RT"
        }
      },
      fF = FF => Object.keys(pF[FF]),
      MF = (FF, cF) => "southpaw" === FF ? cF.swapSticks : fF(FF).every((IF => bF(cF.bindings, IF) === pF[FF][IF])),
      eF = (FF, cF) => {
        const IF = (0, sF.i)();
        let AF = IF.bindings;
        for (const sF of fF(FF)) {
          const IF = cF ? pF[FF][sF] : KF.j[sF];
          if (AF = JF(AF, sF, IF), !AF) return !1
        }
        return (0, sF.k)({
          swapSticks: "southpaw" === FF ? cF : IF.swapSticks,
          bindings: AF
        }), !0
      },
      DF = () => {
        (0, sF.k)({
          swapSticks: !1,
          bindings: {}
        })
      },
      LF = () => (0, sF.i)().swapSticks ? "RightStick" : "LeftStick",
      CF = () => (0, sF.i)().swapSticks ? "LeftStick" : "RightStick",
      xF = FF => (0, sF.i)().swapSticks && (0, AF.M)(FF),
      aF = FF => xF(FF) ? LF() : CF(),
      qF = FF => {
        if (KF.A.has(FF)) return LF();
        const cF = KF.x[FF];
        return cF && ("leaderboard" !== cF || (0, uF.e)(FF, (0, uF.c)())) ? kF(cF) : null
      }
  },
  10150: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      ControllerCategory: () => Ri,
      ControllerGlyph: () => fs,
      ControllerRoot: () => tu,
      PadLobbyShortcuts: () => lu,
      PadSneakChip: () => Lu,
      PadTooltip: () => xu,
      attachPressToContinue: () => ju,
      getBoundButton: () => rF.g,
      getControllerSettings: () => kF.i,
      getGlyphForNoaAction: () => rF.m,
      getInventoryCursorState: () => Mi,
      getMenuShortcutButton: () => nI,
      getPadGlyphIconName: () => Mu,
      getPadGlyphIconUrl: () => eu,
      getPadRepeatTiming: () => zF.c,
      handOverPadFocus: () => Di,
      hasActivePad: () => fi,
      isPadSteppingSlots: () => ei
    });
    const KF = JSON.parse('{"controller":{"inventoryTake":"Take","inventoryTakeHalf":"Take half","inventoryPlace":"Place","inventoryPlaceOne":"Place one","inventoryQuickMove":"Quick move","inventoryToHotbar":"To hotbar","inventoryPutBack":"Put back","inventoryHotbarSwap":"Swap with hotbar","inventorySwapHere":"Swap here","inventoryCancel":"Cancel","inventoryClose":"Close","inventoryDrop":"Drop (hold: stack)","inventorySelect":"Select","inventoryCraft":"Craft (hold to repeat)","inventoryCraftAll":"Craft all","inventoryChooseRecipe":"Choose","inventoryBackToRecipes":"Back to recipes","inventoryType":"Type","inventoryPanels":"Switch panel","inventoryCategory":"Category","inventoryPage":"Page","disconnected":"Controller disconnected","gameplayReload":"Reload","gameplayActionWheelHint":"(hold for more)","gameplaySneaking":"Sneaking","gameplayLoadFailedTitle":"Controller unavailable","gameplayLoadFailedSubtitle":"Reload the page to play with your controller.","gameplayDropStack":"Keep holding to drop the stack","gameplayAttackLatched":"Attacking","gameplayPickBlock":"Pick block","padButtonView":"View","padButtonMenu":"Menu","padButtonHome":"Home","padButtonCreate":"Create","padButtonOptions":"Options","padButtonDpadUp":"D-pad \u2191","padButtonDpadDown":"D-pad \u2193","padButtonDpadLeft":"D-pad \u2190","padButtonDpadRight":"D-pad \u2192","padButtonLeftStick":"L Stick","padButtonRightStick":"R Stick","settingsLook":"Look","settingsLookSensitivityX":"Look sensitivity (horizontal)","settingsLookSensitivityY":"Look sensitivity (vertical)","settingsAimLookSensitivity":"Look sensitivity while aiming (use held)","settingsInvertLookX":"Invert horizontal look","settingsInvertLookY":"Invert vertical look","settingsLookCurve":"Look curve","settingsLookCurveHint":"Steep gives finer aim near the centre, Linear turns at an even rate, and Boost turns faster when you hold the stick all the way.","settingsCurveExponential":"Steep","settingsCurveLinear":"Linear","settingsCurveBoost":"Boost","settingsLookDeadzone":"Look deadzone","settingsGyro":"Gyro aiming","settingsGyroToggle":"Aim by moving the controller","settingsGyroToggleInfo":"Turn and tilt the controller to aim, on top of the right stick.","settingsGyroTogglePhone":"Aim by moving your phone or tablet","settingsGyroToggleInfoPhone":"Turn and tilt your phone or tablet to aim, on top of the right stick.","settingsGyroUnsupported":"Gyro aiming needs Chrome or Edge.","settingsGyroBlocked":"Gyro aiming isn\'t available on this site.","settingsGyroPhoneNeedsController":"Connect a controller to aim by moving your phone or tablet.","settingsGyroSteamHint":"If Steam already turns your gyro into mouse movement, leave this off.","settingsGyroConnect":"Connect motion controller","settingsGyroConnectHint":"Works with DualSense, DualShock 4 and Switch controllers.","settingsGyroConnectNeedsClick":"Click Connect with your mouse: the browser asks before sharing a controller.","settingsGyroOpenFailed":"Another app is using the controller. Close apps such as Steam or DS4Windows, then try again.","settingsGyroConnected":"Aiming with {{name}}.","settingsGyroAllowMotion":"Allow motion sensor","settingsGyroAllowNeedsTap":"Tap Allow motion sensor on your screen to turn it on.","settingsGyroPhoneOn":"Aiming with this device\'s motion sensor.","settingsGyroPhoneWaiting":"Waiting for this device\'s motion sensor\u2026","settingsGyroPhoneNoSensor":"No motion sensor found on this device.","settingsGyroPhoneDenied":"Motion access is blocked. Allow it in your browser settings.","settingsGyroSensitivity":"Gyro sensitivity","settingsGyroActivation":"Gyro turns on","settingsGyroAlways":"Always","settingsGyroWhileAiming":"While aiming","settingsGyroWhileButton":"While holding a button","settingsGyroAimingHint":"Hold {{button}} to aim with motion.","settingsGyroButton":"Gyro button","settingsGyroButtonHint":"While gyro aiming is on, this button only turns the gyro on in game, so pick one you rarely use.","settingsMovement":"Movement","settingsMoveDeadzone":"Move deadzone","settingsAutoSprint":"Sprint at full tilt","settingsAutoSprintInfo":"Push the movement stick all the way to sprint.","settingsSneak":"Sneak","settingsSneakHold":"Hold","settingsSneakToggle":"Toggle","settingsButtons":"Buttons","settingsPromptFamily":"Button prompts","settingsPromptAuto":"Match my controller","settingsPromptXbox":"Xbox","settingsPromptPlayStation":"PlayStation","settingsPromptNintendo":"Nintendo","settingsPromptSteamDeck":"Steam Deck","settingsPromptGeneric":"Generic","settingsHideButtonHints":"Hide button hints","settingsVibration":"Vibration","settingsCursorSpeed":"Virtual cursor speed","settingsCursorMagnetism":"Cursor snaps onto buttons","settingsMenuBackToCategories":"Back returns to the category list first","settingsAccessibility":"Accessibility","settingsSwapConfirmBack":"Swap confirm and back","settingsSwapToast":"Select and Back have swapped buttons.","settingsLayoutRefusedToast":"This layout doesn\'t fit your current buttons. Reset them to use it.","settingsSwapConfirmBackInfo":"Select with the right face button and go back with the bottom one, in menus, the inventory and the on-screen keyboard. On by default for Nintendo controllers.","settingsButtonRepeat":"Button repeat","settingsButtonRepeatHint":"How a held button repeats in menus, sliders, the on-screen keyboard and crafting. Off acts once per press, and holding drop in game drops just one item.","settingsButtonRepeatDefault":"Default","settingsButtonRepeatSlow":"Slow (0.8 s, then 4 a second)","settingsButtonRepeatOff":"Off (once per press)","settingsTapHoldTime":"Tap/hold time","settingsTapHoldTimeHint":"How long to hold the chat, emote or action button to open its wheel, or the view button to change view where a tap picks a block. Dropping a whole stack takes 0.8, 1 or 1.3 s.","settingsTapHoldShort":"Short (0.25 s)","settingsTapHoldMedium":"Medium (0.5 s)","settingsTapHoldLong":"Long (0.8 s)","settingsEmoteButton":"Emote button","settingsEmoteButtonTapHoldHint":"Tap to repeat your last emote, or hold to open the emote wheel.","settingsEmoteButtonWheelHint":"Any press opens the emote wheel, with no hold to time. Pick with the stick, then select.","settingsEmoteButtonTapHold":"Tap repeats, hold opens wheel","settingsEmoteButtonWheel":"Opens the wheel","settingsAttackMode":"Attack / mine","settingsAttackHoldHint":"Hold attack to keep attacking or mining.","settingsAttackToggleHint":"Press attack once to keep attacking or mining, and again to stop.","settingsAttackHold":"Hold","settingsAttackToggle":"Toggle","settingsLargePointer":"Large pointer and focus","settingsLargePointerInfo":"A bigger menu cursor, thicker selection brackets and bigger button hints.","settingsRemap":"Remap buttons","settingsRemapHint":"Select an action, then press a button. If that button is taken, the two swap.","settingsLayoutSouthpaw":"Southpaw (move with the right stick)","settingsLayoutTriggersSwapped":"Triggers swapped (attack with the left trigger)","settingsCapturePrompt":"Press a button","settingsCaptureCancelHint":"Press {{button}} to cancel","settingsCaptureCancelOrBindHint":"Tap {{button}} to cancel, or hold it to choose it","settingsReset":"Reset","settingsSwapNotice":"{{action}} moved to {{button}}","settingsResetAll":"Reset all buttons and sticks","settingsGroupGameplay":"Movement & gameplay","settingsGroupMenus":"Menus","settingsGroupInventory":"Inventory","settingsGroupKeyboard":"On-screen keyboard","settingsActionMove":"Move","settingsActionLook":"Look around","settingsActionJump":"Jump","settingsActionSneak":"Sneak","settingsActionSneakToggle":"Toggle sneak","settingsActionZoom":"Zoom (hold)","settingsActionSprint":"Sprint","settingsActionAttack":"Attack / mine","settingsActionUse":"Use / place","settingsActionHotbarPrevious":"Previous hotbar slot","settingsActionHotbarNext":"Next hotbar slot","settingsActionInventory":"Inventory","settingsActionActionButton":"Game action","settingsActionPerspective":"Change view","settingsActionPickBlock":"Pick block (creative)","settingsActionDrop":"Drop item","settingsActionEmoteWheel":"Emotes","settingsActionChat":"Chat","settingsActionPause":"Pause menu","settingsActionLeaderboard":"Shop / leaderboard","settingsActionMenuConfirm":"Select","settingsActionMenuBack":"Back","settingsActionMenuTabPrevious":"Previous tab","settingsActionMenuTabNext":"Next tab","settingsActionMenuPageUp":"Page up","settingsActionMenuPageDown":"Page down","settingsActionMenuSecondary":"Secondary action","settingsActionMenuToggleCursor":"Switch to virtual cursor","settingsActionInventoryPrimary":"Pick up / place","settingsActionInventorySecondary":"Pick up half / place one","settingsActionInventoryQuickMove":"Quick move","settingsActionInventoryHotbarSwap":"Swap with hotbar slot","settingsActionInventoryClose":"Close","settingsActionInventoryPanelPrevious":"Previous panel","settingsActionInventoryPanelNext":"Next panel","settingsActionInventoryDrop":"Drop item","settingsActionKeyboardType":"Type key","settingsActionKeyboardBackspace":"Backspace","settingsActionKeyboardSpace":"Space","settingsActionKeyboardCaretLeft":"Move cursor left","settingsActionKeyboardCaretRight":"Move cursor right","settingsActionKeyboardShift":"Shift","settingsActionKeyboardSymbols":"Accents and symbols","settingsActionKeyboardSubmit":"Send","settingsActionKeyboardClose":"Close keyboard","settingsActionKeyboardChannel":"Chat channel","settingsAlternatives":"Try alternatives","settingsAlternativesHint":"Try each way of playing and keep the one that feels best.","settingsMenuNavigation":"Menu navigation","settingsMenuNavigationHint":"Steer a cursor with the stick and jump between buttons with the D-pad, or use just one.","settingsNavHybrid":"Cursor and D-pad","settingsMenuNavFocus":"Jump between buttons","settingsVirtualCursor":"Virtual cursor","settingsInventoryNavigation":"Inventory","settingsInventoryNavigationHint":"Steer a cursor with the stick and step slot by slot with the D-pad, or use just one.","settingsInventoryNavSlot":"Slot by slot","settingsQuickChat":"Hold chat button","settingsQuickChatHint":"Hold the chat button to pick a quick phrase. Tapping it still opens chat.","settingsQuickChatWheel":"Quick chat wheel","settingsQuickChatOff":"Off","settingsLeaderboardButton":"Shop / leaderboard button","settingsLeaderboardButtonHint":"Open the shop in one press in games that have one. The lobby leaderboard is still in the pause menu.","settingsLeaderboardButtonShop":"Shop, in games with one","settingsLeaderboardButtonLeaderboard":"Always the leaderboard","settingsTester":"Gamepad tester","settingsTesterNoPad":"Connect a gamepad and press any button to test it.","settingsTesterFamily":"Detected: {{family}}","settingsTesterHint":"Start a test to try every button and stick without moving through the menu.","settingsTesterStart":"Start test","settingsTesterStop":"Stop test","settingsTesterTesting":"Press anything to see it light up. To stop, hold {{button}} or press it three times.","settingsControlsNote":"Playing with a gamepad? Change its buttons and feel in Gamepad settings.","settingsOpenController":"Gamepad settings","keyboardSpace":"Space","keyboardSend":"Send","keyboardDone":"Done","keyboardTargetChat":"Chat","keyboardTargetSign":"Sign","keyboardTargetNameTag":"Name tag","keyboardTargetBook":"Book page","keyboardTargetBookTitle":"Book title","keyboardTargetText":"Text","quickChatPick":"Pick a phrase","actionWheelPick":"Pick an action","wheelReleaseToPick":"Release to pick","wheelClose":"Close","wheelChoose":"Choose","menusSelect":"Select","menusBack":"Back","menusClose":"Close","menusQuickChat":"Quick chat (hold)","menusSkipTutorial":"Skip tutorial","menusTabs":"Tabs","menusRows":"Rows","menusCursorMode":"Cursor","menusFocusMode":"Focus","menusClick":"Click","menusRightClick":"Right-click","menusScroll":"Scroll","menusFriends":"Friends","menusSearch":"Search","menusSettings":"Settings","menusLeaveGameTitle":"Leave the game?","menusLeaveGameLeave":"Leave","menusLeaveGameStay":"Stay","menusNotifications":"Notifications","menusLobby":"Lobby","menusShop":"Shop","menusTasks":"Tasks & leaderboards","menusInvite":"Invite friends","menusAdjust":"Adjust","menusFavourite":"Favourite","screensPressToContinue":"Press {{button}} to continue","screensPressToEnterGame":"Press {{button}} to enter game","screensEnterGame":"Enter game","screensBackToGames":"Back to games","tutorialMine":"Mine","tutorialPlace":"Place / Use","tutorialInventory":"Inventory","tutorialPause":"Pause","menusUseMouse":"Use a mouse or touch here"}}');
    var sF = IF(1393),
      AF = IF(1661),
      uF = IF(10153),
      iF = IF(103),
      bF = IF(26),
      oF = IF(34),
      rF = IF(10174),
      GF = IF(10214),
      kF = IF(10186),
      QF = IF(10217),
      YF = IF(10161),
      zF = IF(10644),
      BF = IF(10653),
      JF = IF(1945);
    const SF = (FF, cF, IF) => Math.max(cF, Math.min(IF, FF)),
      VF = FF => Math.min(FF.width, FF.height) / 720,
      tF = FF => Math.max(.15, FF);
    class RF {
      constructor() {
        this.locked = !1
      }
      lock() {
        this.locked = !0
      }
      update(FF, cF) {
        const IF = Math.hypot(FF.x, FF.y) >= (FF => Math.max(.3, FF))(cF);
        return this.locked ? (this.locked = IF, !1) : IF
      }
    }
    const pF = (FF, cF) => {
        const IF = SF(cF.dtMs, 0, 100),
          KF = IF / 1e3,
          sF = VF(cF.viewport) * (cF.cursorSpeedPercent / 100),
          AF = (0, YF.n)(cF.stick, tF(cF.moveDeadzone)),
          uF = Math.hypot(AF.x, AF.y),
          iF = ((FF, cF, IF) => {
            if (cF < .3) return 0;
            const KF = IF / 350;
            return cF >= .85 ? Math.min(1, FF + KF) : Math.max(0, FF - KF)
          })(FF.speedRamp, uF, IF);
        let bF = FF.x,
          oF = FF.y;
        if (uF > 0) {
          const FF = .45 + .55 * iF,
            IF = cF.context.overInteractive ? .45 : 1,
            rF = 1400 * (FF => {
              const cF = SF(FF, 0, 1);
              return .3 * cF + .7 * cF * cF
            })(uF) * sF * FF * IF;
          bF += AF.x / uF * rF * KF, oF += AF.y / uF * rF * KF
        }
        const rF = Math.hypot(cF.dpad.x, cF.dpad.y);
        if (rF > 0) {
          const FF = 500 * sF;
          bF += cF.dpad.x / rF * FF * KF, oF += cF.dpad.y / rF * FF * KF
        }
        const GF = cF.context.magnetTarget;
        if (GF && uF < .3 && 0 === rF) {
          const FF = ((FF, cF, IF, KF, sF) => {
            const AF = cF.x - FF.x,
              uF = cF.y - FF.y,
              iF = Math.hypot(AF, uF);
            if (0 === iF) return {
              x: 0,
              y: 0
            };
            const bF = Math.min(iF, sF * (1 - KF / .3));
            let oF = AF / iF * bF,
              rF = uF / iF * bF;
            if (KF > 0) {
              const FF = IF.x / KF,
                cF = IF.y / KF,
                sF = oF * FF + rF * cF;
              sF < 0 && (oF -= sF * FF, rF -= sF * cF)
            }
            return {
              x: oF,
              y: rF
            }
          })({
            x: bF,
            y: oF
          }, GF, AF, uF, 120 * VF(cF.viewport) * KF);
          bF += FF.x, oF += FF.y
        }
        return {
          x: SF(bF, 0, Math.max(0, cF.viewport.width - 1)),
          y: SF(oF, 0, Math.max(0, cF.viewport.height - 1)),
          speedRamp: iF
        }
      },
      fF = FF => {
        const cF = (0, YF.n)(FF, .2);
        return 0 !== cF.x || 0 !== cF.y
      },
      MF = (FF, cF) => {
        const IF = (0, YF.n)(FF, .2),
          KF = Math.hypot(IF.x, IF.y);
        if (0 === KF) return {
          x: 0,
          y: 0
        };
        const sF = KF * KF * 1600,
          AF = SF(cF, 0, 100) / 1e3;
        return {
          x: IF.x / KF * sF * AF,
          y: IF.y / KF * sF * AF
        }
      },
      eF = (FF, cF) => "y" === cF ? FF.scrollHeight > FF.clientHeight + 1 : FF.scrollWidth > FF.clientWidth + 1,
      DF = (FF, cF) => {
        if (!eF(FF, cF)) return !1;
        const IF = getComputedStyle(FF),
          KF = "y" === cF ? IF.overflowY : IF.overflowX;
        return "auto" === KF || "scroll" === KF
      },
      LF = (FF, cF, IF) => {
        for (let AF = FF instanceof HTMLElement ? FF : null !== (KF = null === FF || void 0 === FF ? void 0 : FF.parentElement) && void 0 !== KF ? KF : null; AF; AF = AF.parentElement) {
          var KF;
          if (DF(AF, cF)) return AF;
          if (AF === IF) return null
        }
        if (IF) return null;
        const sF = document.scrollingElement;
        return sF instanceof HTMLElement && eF(sF, cF) ? sF : null
      },
      CF = new WeakMap,
      xF = (FF, cF) => {
        const IF = performance.now(),
          KF = CF.get(FF);
        if (KF && KF.axis === cF && IF - KF.atMs < 500 && (!KF.container || KF.container.isConnected)) return KF.container;
        const sF = aF(FF, cF);
        return CF.set(FF, {
          axis: cF,
          atMs: IF,
          container: sF
        }), sF
      },
      aF = (FF, cF) => {
        let IF = DF(FF, cF) ? FF : null,
          KF = IF ? IF.clientWidth * IF.clientHeight : 0;
        for (const sF of FF.querySelectorAll("*")) {
          const FF = sF.clientWidth * sF.clientHeight;
          FF > KF && DF(sF, cF) && (IF = sF, KF = FF)
        }
        return IF
      },
      qF = (FF, cF, IF) => "y" === cF ? IF < 0 ? FF.scrollTop > 0 : FF.scrollTop + FF.clientHeight < FF.scrollHeight - 1 : IF < 0 ? FF.scrollLeft > 0 : FF.scrollLeft + FF.clientWidth < FF.scrollWidth - 1,
      PF = (FF, cF, IF) => {
        "y" === cF ? FF.scrollBy({
          top: IF,
          behavior: "instant"
        }) : FF.scrollBy({
          left: IF,
          behavior: "instant"
        })
      },
      TF = FF => {
        if (!FF || FF === document.scrollingElement) return new DOMRect(0, 0, window.innerWidth, window.innerHeight);
        const cF = FF.getBoundingClientRect(),
          IF = Math.max(0, cF.left),
          KF = Math.max(0, cF.top);
        return new DOMRect(IF, KF, Math.min(window.innerWidth, cF.right) - IF, Math.min(window.innerHeight, cF.bottom) - KF)
      },
      dF = (FF, cF) => FF.left < cF.right && cF.left < FF.right && FF.top < cF.bottom && cF.top < FF.bottom;
    var XF = IF(83),
      yF = IF(1294),
      lF = IF.n(yF),
      HF = IF(1490);
    let OF = 0,
      UF = !1;
    class hF {
      constructor() {
        this.element = null, this.shownKey = "", this.gap = null
      }
      setElement(FF) {
        this.element = FF, this.shownKey = "", this.gap = null
      }
      show(FF) {
        const cF = this.element;
        if (!cF) return;
        const IF = FF ? this.keepOnScreen(cF, FF) : null,
          KF = IF ? `${IF.left},${IF.top},${IF.width},${IF.height}` : "";
        if (KF === this.shownKey) return;
        const sF = "" === this.shownKey;
        this.shownKey = KF, cF.classList.toggle("Visible", null !== IF), IF && (cF.classList.toggle("Snap", sF), cF.style.width = `${IF.width}px`, cF.style.height = `${IF.height}px`, cF.style.transform = `translate(${IF.left}px, ${IF.top}px)`, sF && (cF.offsetWidth, cF.classList.remove("Snap")))
      }
      hide() {
        this.show(null)
      }
      keepOnScreen(FF, cF) {
        var IF;
        const KF = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!UF){UF=!0;const FF=document.createElement("div");FF.setAttribute("aria-hidden","true"),FF.style.cssText="position: fixed; top: 0; left: 0; width: 1rem; height: 0; visibility: hidden; pointer-events: none",document.body.appendChild(FF),new ResizeObserver((()=>{OF++})).observe(FF)}return String(OF)})()}`;
        (null === (IF = this.gap) || void 0 === IF ? void 0 : IF.key) !== KF && (this.gap = {
          px: parseFloat(getComputedStyle(FF).paddingLeft) || 0,
          key: KF
        });
        const sF = this.gap.px + 2,
          AF = Math.max(cF.left, sF),
          uF = Math.max(cF.top, sF),
          iF = Math.min(cF.left + cF.width, window.innerWidth - sF),
          bF = Math.min(cF.top + cF.height, window.innerHeight - sF);
        return iF <= AF || bF <= uF ? cF : {
          left: AF,
          top: uF,
          width: iF - AF,
          height: bF - uF
        }
      }
    }
    const mF = FF => {
      let {
        placer: cF,
        className: IF
      } = FF;
      const KF = (0, XF.useCallback)((FF => {
        cF.setElement(FF)
      }), [cF]);
      return (0, HF.jsx)("div", {
        ref: KF,
        className: lF()("PadReticle", IF),
        "aria-hidden": !0
      })
    };
    var nF = IF(10658);
    const ZF = {
      x: 0,
      y: 0,
      visible: !1,
      pressed: !1
    };
    const jF = new class {
      constructor() {
        this.state = ZF, this.listeners = new Set
      }
      get() {
        return this.state
      }
      set(FF) {
        if (cF = this.state, IF = FF, (cF.visible || IF.visible) && (cF.visible !== IF.visible || cF.x !== IF.x || cF.y !== IF.y || cF.pressed !== IF.pressed)) {
          var cF, IF;
          this.state = FF;
          for (const cF of this.listeners) cF(FF)
        }
      }
      hide() {
        this.set(ZF)
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
    };
    var NF = IF(10668);
    const wF = (FF, cF) => {
        let {
          kind: IF,
          holding: KF,
          hasPress: sF,
          hasBack: AF,
          slotHasItem: uF
        } = cF;
        switch (FF) {
          case "primary":
            return "slot" === IF ? "slotPrimary" : "recipe" === IF || "button" === IF ? sF ? "pressPrimary" : "click" : "textField" === IF ? "openKeyboard" : null;
          case "secondary":
            return "slot" === IF ? "slotSecondary" : "button" !== IF && "recipe" !== IF || !sF ? null : "pressSecondary";
          case "quickMove":
            return "slot" === IF && uF ? "slotQuickMove" : null;
          case "hotbarSwap":
            return "slot" === IF && uF && !KF ? "hotbarPick" : null;
          case "openButton":
            return "close";
          case "back":
            return KF ? "cancel" : AF ? "pressBack" : "close"
        }
      },
      EF = FF => {
        const cF = [];
        if (FF.hotbarPicking) return cF.push({
          actions: ["inventoryPrimary", "inventoryHotbarSwap"],
          labelKey: "inventorySwapHere"
        }), cF.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryCancel"
        }), cF;
        if (FF.holding) "slot" === FF.kind ? (cF.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryPlace"
        }), cF.push({
          actions: ["inventorySecondary"],
          labelKey: "inventoryPlaceOne"
        })) : "textField" === FF.kind && cF.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryType"
        }), cF.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryPutBack"
        }), cF.push({
          actions: ["inventoryDrop"],
          labelKey: "inventoryDrop"
        }), FF.openButtonCloses && cF.push({
          actions: ["inventory"],
          labelKey: "inventoryClose"
        });
        else {
          var IF;
          "slot" === FF.kind && FF.slotHasItem ? (cF.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryTake"
          }), cF.push({
            actions: ["inventorySecondary"],
            labelKey: "inventoryTakeHalf"
          }), cF.push({
            actions: ["inventoryQuickMove"],
            labelKey: FF.quickMoveToHotbar ? "inventoryToHotbar" : "inventoryQuickMove"
          }), cF.push({
            actions: ["inventoryHotbarSwap"],
            labelKey: "inventoryHotbarSwap"
          }), cF.push({
            actions: ["inventoryDrop"],
            labelKey: "inventoryDrop"
          })) : "button" !== FF.kind && "recipe" !== FF.kind || !FF.pressHints ? "button" === FF.kind || "recipe" === FF.kind ? cF.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventorySelect"
          }) : "textField" === FF.kind && cF.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryType"
          }) : (FF.pressHints.primary && cF.push({
            actions: ["inventoryPrimary"],
            labelKey: FF.pressHints.primary
          }), FF.pressHints.secondary && cF.push({
            actions: ["inventorySecondary"],
            labelKey: FF.pressHints.secondary
          }));
          const KF = null === (IF = FF.pressHints) || void 0 === IF ? void 0 : IF.back;
          KF && cF.push({
            actions: ["inventoryClose"],
            labelKey: KF
          });
          const sF = [];
          FF.openButtonCloses && sF.push("inventory"), KF || sF.push("inventoryClose"), sF.length > 0 && cF.push({
            actions: sF,
            labelKey: "inventoryClose"
          })
        }
        return cF.push({
          actions: ["inventoryPanelPrevious", "inventoryPanelNext"],
          labelKey: "inventoryPanels"
        }), FF.hasCategories ? cF.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryCategory"
        }) : FF.hasList && cF.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryPage"
        }), cF
      };
    var gF = IF(10670),
      WF = IF(3694);
    class vF {
      constructor(FF) {
        this.probes = FF, this.byContainer = new Map, this.byParent = new Map
      }
      find(FF, cF) {
        const IF = LF(FF, "y", cF);
        if (!IF) return null;
        let KF = this.byContainer.get(IF);
        return KF || (this.probes.push({
          element: IF,
          rect: Kc(IF.getBoundingClientRect())
        }), KF = {
          container: IF,
          box: TF(IF),
          group: Ic(IF)
        }, this.byContainer.set(IF, KF)), KF
      }
      findForParent(FF, cF) {
        let IF = this.byParent.get(FF);
        return void 0 === IF && (IF = this.find(FF, cF), this.byParent.set(FF, IF)), IF
      }
    }
    const Fc = new WeakMap;
    let cc = 0;
    const Ic = FF => {
        let cF = Fc.get(FF);
        return cF || (cF = "el:" + cc++, Fc.set(FF, cF)), cF
      },
      Kc = FF => ({
        left: FF.left,
        top: FF.top,
        width: FF.width,
        height: FF.height
      }),
      sc = FF => FF.width > 0 && FF.height > 0,
      Ac = (FF, cF) => sc(FF) && FF.left + FF.width > 0 && FF.top + FF.height > 0 && FF.left < cF.width && FF.top < cF.height,
      uc = (FF, cF, IF) => {
        const KF = FF.top + FF.height / 2;
        return Ac(FF, cF) && (!IF || KF >= IF.top && KF <= IF.bottom)
      },
      ic = FF => ({
        x: FF.left + FF.width / 2,
        y: FF.top + FF.height / 2
      }),
      bc = (FF, cF, IF) => FF < 0 ? IF >= 0 ? 0 : cF - 1 : ((FF + IF) % cF + cF) % cF,
      oc = FF => "Left" === FF || "Right" === FF,
      rc = (FF, cF, IF) => {
        const KF = oc(IF),
          sF = KF ? FF.top : FF.left,
          AF = KF ? FF.height : FF.width,
          uF = KF ? cF.top : cF.left,
          iF = KF ? cF.height : cF.width,
          bF = Math.max(0, Math.max(uF - (sF + AF), sF - (uF + iF)));
        return AF > 1.5 * iF ? {
          gap: bF,
          offset: Math.max(0, uF - sF) + .1 * Math.max(0, sF - uF)
        } : {
          gap: bF,
          offset: Math.abs(uF + iF / 2 - (sF + AF / 2))
        }
      },
      Gc = (FF, cF, IF) => {
        const KF = ((FF, cF, IF) => {
          const KF = ic(FF),
            sF = ic(cF),
            AF = oc(IF) ? Math.min(FF.width, cF.width) / 4 : Math.min(FF.height, cF.height) / 4;
          switch (IF) {
            case "Right":
              return sF.x - KF.x >= AF ? Math.max(0, cF.left - (FF.left + FF.width)) : null;
            case "Left":
              return KF.x - sF.x >= AF ? Math.max(0, FF.left - (cF.left + cF.width)) : null;
            case "Down":
              return sF.y - KF.y >= AF ? Math.max(0, cF.top - (FF.top + FF.height)) : null;
            case "Up":
              return KF.y - sF.y >= AF ? Math.max(0, FF.top - (cF.top + cF.height)) : null
          }
        })(FF, cF, IF);
        if (null === KF) return null;
        const sF = rc(FF, cF, IF);
        return KF + 3 * sF.gap + .5 * sF.offset
      },
      kc = (FF, cF) => cF.visible || null !== cF.scrollGroup && cF.scrollGroup === FF.scrollGroup,
      Qc = (FF, cF, IF, KF) => {
        let sF = null,
          AF = 1 / 0;
        for (const uF of cF) {
          if (uF.key === FF.key || !kc(FF, uF) || !KF(uF)) continue;
          const cF = Gc(FF.rect, uF.rect, IF);
          null !== cF && cF < AF && (sF = uF, AF = cF)
        }
        return sF
      },
      Yc = (FF, cF, IF) => {
        const KF = Qc(FF, cF, IF, (() => !0));
        if (!KF || oc(IF) || null === FF.scrollGroup || KF.scrollGroup === FF.scrollGroup) return KF;
        const sF = Qc(FF, cF, IF, (cF => 0 === rc(FF.rect, cF.rect, IF).gap));
        return null !== sF && void 0 !== sF ? sF : KF
      },
      zc = (FF, cF, IF) => {
        let KF = null,
          sF = 1 / 0;
        for (const AF of cF) {
          if (!AF.visible || IF && !IF(AF)) continue;
          const cF = ic(AF.rect),
            uF = Math.hypot(cF.x - FF.x, cF.y - FF.y);
          uF < sF && (KF = AF, sF = uF)
        }
        return KF
      },
      Bc = FF => {
        const {
          rect: cF,
          clip: IF
        } = FF;
        if (!IF) return cF;
        const KF = Math.max(cF.left, IF.left),
          sF = Math.max(cF.top, IF.top);
        return {
          left: KF,
          top: sF,
          width: Math.min(cF.left + cF.width, IF.left + IF.width) - KF,
          height: Math.min(cF.top + cF.height, IF.top + IF.height) - sF
        }
      },
      Jc = (FF, cF) => cF.x >= FF.left && cF.x < FF.left + FF.width && cF.y >= FF.top && cF.y < FF.top + FF.height,
      Sc = (FF, cF) => {
        let IF = null,
          KF = 1 / 0;
        for (const sF of cF) {
          const cF = Bc(sF);
          (sF.visible || sF.clip) && Jc(cF, FF) && (cF.width * cF.height < KF && (IF = sF, KF = cF.width * cF.height))
        }
        return IF
      },
      Vc = FF => {
        let cF = null;
        for (const IF of FF) {
          if (!IF.visible) continue;
          if (!cF) {
            cF = IF;
            continue
          }
          const FF = Math.min(cF.rect.height, IF.rect.height) / 2,
            KF = IF.rect.top - cF.rect.top;
          (KF < -FF || Math.abs(KF) <= FF && IF.rect.left < cF.rect.left) && (cF = IF)
        }
        return cF
      },
      tc = (FF, cF, IF, KF, sF) => {
        const AF = sF % cF,
          uF = Math.floor(sF / cF);
        return {
          left: FF.left + AF * IF,
          top: FF.top + uF * KF,
          width: FF.width,
          height: FF.height
        }
      },
      Rc = ".EntireInventoryWrapper .Inventory, .HotBarGameItemsContainer",
      pc = ".LazyLoadedItemWrapper",
      fc = ["[data-inven-idx]", "[data-recipe-key]", "[role=button]", "button", "input:not([type=hidden])", "textarea", ".CreativeCategoryTab", ".CreativeCategoryDropdownButton", ".CreativeCategoryDropdownOption", "[data-craft-ingredient]"].join(","),
      Mc = [
        ["hotbar", ".HotBarGameItemsContainer"],
        ["gameButtons", ".ClientGameInventoryButtons"],
        ["categories", ".CreativeCategoryRail"],
        ["recipe", ".CraftableInfo"],
        ["armour", ".ArmourItemSlots"],
        ["main", ".InvenBodyRight"],
        ["left", ".InvenLeftSide"]
      ],
      ec = ["gameButtons", "categories", "left", "recipe", "armour", "main", "hotbar"],
      Dc = FF => FF.hasAttribute("data-inven-idx") ? "slot" : FF.hasAttribute("data-recipe-key") ? "recipe" : FF.hasAttribute("data-craft-ingredient") || (0, WF.r)(FF) ? "info" : (0, nF.V)(FF) ? "textField" : "button",
      Lc = (FF, cF) => "slot" === cF ? Number(FF.getAttribute("data-inven-idx")) : null,
      Cc = FF => FF.matches(pc) ? FF.querySelector(fc) : FF,
      xc = FF => {
        var cF, IF;
        return {
          element: FF,
          recipe: null !== (cF = FF && (null === (IF = Cc(FF)) || void 0 === IF ? void 0 : IF.getAttribute("data-recipe-key"))) && void 0 !== cF ? cF : null
        }
      },
      ac = FF => {
        const cF = Cc(FF);
        if (!cF) return {
          kind: "pending",
          idx: null
        };
        const IF = Dc(cF);
        return {
          kind: IF,
          idx: Lc(cF, IF)
        }
      },
      qc = FF => {
        const cF = [];
        for (const [IF, KF] of Mc) {
          FF.matches(KF) && cF.push([IF, FF]);
          for (const sF of FF.querySelectorAll(KF)) cF.push([IF, sF])
        }
        return cF
      },
      Pc = (FF, cF) => {
        for (const [IF, KF] of FF)
          if (KF.contains(cF)) return IF;
        return "other"
      },
      Tc = (FF, cF, IF, KF, sF, AF, uF, iF) => {
        var bF;
        const oF = FF.children,
          rF = Kc(oF[0].getBoundingClientRect()),
          GF = [{
            element: oF[0],
            rect: rF
          }];
        if (AF.push(GF[0]), 0 === rF.width || 0 === rF.height) return;
        let kF = 1;
        for (; kF < oF.length && Math.abs(oF[kF].getBoundingClientRect().top - rF.top) < 1;) kF++;
        const QF = FF => {
            const cF = {
              element: oF[FF],
              rect: Kc(oF[FF].getBoundingClientRect())
            };
            return AF.push(cF), GF.push(cF), cF.rect
          },
          YF = kF > 1 ? QF(1).left - rF.left : rF.width,
          zF = oF.length > kF ? QF(kF).top - rF.top : rF.height,
          BF = uF.find(FF, cF);
        let JF = null;
        if (BF) {
          var SF;
          const {
            container: FF,
            box: cF
          } = BF;
          JF = null !== (SF = iF.get(FF)) && void 0 !== SF ? SF : null, JF || (JF = {
            top: FF.scrollTop,
            left: FF.scrollLeft,
            box: cF,
            viewport: KF,
            targets: [],
            probes: [],
            holdsOthers: !1
          }, iF.set(FF, JF)), JF.probes.push(...GF)
        }
        const VF = sF.length;
        for (let fF = 0; fF < oF.length; fF++) {
          var tF, RF, pF;
          const FF = oF[fF],
            cF = tc(rF, kF, YF, zF, fF),
            AF = FF.firstElementChild ? FF.querySelector(fc) : null,
            uF = AF ? Dc(AF) : "pending";
          sF.push({
            key: Ic(FF),
            rect: cF,
            panel: IF,
            scrollGroup: null !== (tF = null === BF || void 0 === BF ? void 0 : BF.group) && void 0 !== tF ? tF : null,
            visible: uc(cF, KF, null === BF || void 0 === BF ? void 0 : BF.box),
            clip: null !== (RF = null === BF || void 0 === BF ? void 0 : BF.box) && void 0 !== RF ? RF : null,
            element: FF,
            kind: uF,
            idx: AF ? Lc(AF, uF) : null,
            scrollContainer: null !== (pF = null === BF || void 0 === BF ? void 0 : BF.container) && void 0 !== pF ? pF : null
          })
        }
        null === (bF = JF) || void 0 === bF || bF.targets.push(...sF.slice(VF))
      },
      dc = FF => FF instanceof Element && null !== FF.closest(pc),
      Xc = FF => null !== FF.scrollContainer && dc(FF.element);
    class yc {
      constructor() {
        this.latched = null, this.presses = 0
      }
      press(FF, cF, IF, KF) {
        this.latched = {
          source: FF,
          focusKey: cF,
          sinceMs: IF,
          hold: {
            id: ++this.presses,
            holdMs: KF
          }
        }
      }
      update(FF, cF, IF) {
        const KF = this.latched;
        return KF ? FF && cF === KF.focusKey ? IF - KF.sinceMs < KF.hold.holdMs ? null : (this.latched = null, KF.source) : (this.latched = null, null) : null
      }
      getHold() {
        var FF, cF;
        return null !== (FF = null === (cF = this.latched) || void 0 === cF ? void 0 : cF.hold) && void 0 !== FF ? FF : null
      }
      reset() {
        this.latched = null
      }
    }
    var lc = IF(10674);
    const Hc = {
        kind: "none"
      },
      Oc = FF => ({
        x: FF.clientX,
        y: FF.clientY
      }),
      Uc = () => 2 * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
    class hc {
      constructor() {
        this.hovered = Hc, this.signature = "", this.holding = !1, this.lastPoint = {
          clientX: 0,
          clientY: 0
        }
      }
      sync(FF, cF, IF, KF, sF) {
        const AF = null !== cF ? {
            kind: "slot",
            idx: cF
          } : IF ? {
            kind: "element",
            element: IF
          } : Hc,
          uF = `${sF}|${Math.round(KF.clientX)},${Math.round(KF.clientY)}`,
          iF = (bF = this.hovered, oF = AF, "slot" === bF.kind && "slot" === oF.kind ? bF.idx === oF.idx : "element" === bF.kind && "element" === oF.kind ? bF.element === oF.element : bF.kind === oF.kind);
        var bF, oF;
        if (iF && uF === this.signature) return;
        const rF = !iF || sF !== this.holding || "" === this.signature;
        this.signature = uF, this.holding = sF, this.lastPoint = KF;
        const GF = this.hovered;
        if (this.hovered = AF, "slot" === AF.kind) return this.leaveElement(GF, null, KF), void(rF ? FF.hover(AF.idx, KF) : FF.moveTo(KF));
        if (iF) return void("element" === AF.kind ? (0, nF.t)(AF.element, AF.element, Oc(KF)) : FF.hover(null, KF));
        FF.hover(null, KF);
        const kF = "element" === AF.kind ? AF.element : null;
        "element" === GF.kind ? (0, nF.t)(GF.element, kF, Oc(KF)) : kF && (0, nF.t)(null, kF, Oc(KF))
      }
      invalidate() {
        this.signature = ""
      }
      clear(FF) {
        const cF = this.hovered;
        this.hovered = Hc, this.signature = "", "none" !== cF.kind && (this.leaveElement(cF, null, this.lastPoint), FF && "slot" === cF.kind && FF.hover(null, this.lastPoint))
      }
      leaveElement(FF, cF, IF) {
        "element" === FF.kind && (0, nF.t)(FF.element, cF, Oc(IF))
      }
    }
    class mc {
      constructor() {
        this.lastTiltedMs = -1 / 0
      }
      update(FF, cF) {
        fF(FF) && (this.lastTiltedMs = cF)
      }
      allowsClick(FF) {
        return FF - this.lastTiltedMs > 150
      }
    }
    class nc {
      constructor() {
        this.remainder = 0, this.container = null
      }
      isScrolling(FF) {
        return 0 !== (0, YF.n)(FF, .2).y
      }
      step(FF, cF, IF) {
        FF !== this.container && (this.container = FF, this.remainder = 0);
        const KF = MF(cF, IF).y;
        if (0 === KF) return this.remainder = 0, !1;
        const sF = this.remainder + KF,
          AF = Math.trunc(sF);
        if (this.remainder = sF - AF, 0 === AF) return !1;
        const uF = FF.scrollTop;
        return FF.scrollTop = uF + AF, FF.scrollTop !== uF
      }
      current() {
        var FF;
        return null !== (FF = this.container) && void 0 !== FF && FF.isConnected ? this.container : null
      }
      reset() {
        this.remainder = 0, this.container = null
      }
    }
    var Zc = IF(10680);
    const jc = "[data-pad-inventory-default]",
      Nc = ".HotBarGameItemsContainer .InvenItem.Selected",
      wc = {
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
      Ec = [
        ["primary", "inventoryPrimary"],
        ["secondary", "inventorySecondary"],
        ["quickMove", "inventoryQuickMove"],
        ["hotbarSwap", "inventoryHotbarSwap"],
        ["back", "inventoryClose"],
        ["openButton", "inventory"]
      ],
      gc = ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryHotbarSwap", "inventoryClose", "inventoryDrop"],
      Wc = ["inventoryPanelPrevious", "inventoryPanelNext", "menuPageUp", "menuPageDown"],
      vc = [...gc, ...Wc],
      FI = () => {
        return FF = (0, rF.g)("inventory"), !vc.map(rF.g).includes(FF) && !(0, YF.M)(FF);
        var FF
      },
      cI = new Set(["slotPrimary", "slotSecondary", "slotQuickMove", "pressPrimary", "pressSecondary", "openKeyboard"]),
      II = (FF, cF) => {
        const IF = !(null === cF || void 0 === cF || !cF.isHolding());
        return function(FF, cF) {
          const IF = FF.find((FF => FF.visible && cF(FF)));
          if (IF) return IF;
          for (var KF = arguments.length, sF = new Array(KF > 2 ? KF - 2 : 0), AF = 2; AF < KF; AF++) sF[AF - 2] = arguments[AF];
          for (const uF of sF) {
            const cF = Vc(FF.filter(uF));
            if (cF) return cF
          }
          return Vc(FF)
        }(FF, (FF => {
          const {
            element: cF
          } = FF;
          return cF.matches(jc) || null !== cF.querySelector(jc) || cF.matches(Nc)
        }), (FF => "slot" === FF.kind ? IF || null !== FF.idx && !(null === cF || void 0 === cF || !cF.hasItemAt(FF.idx)) : "recipe" === FF.kind || "pending" === FF.kind), (FF => "slot" === FF.kind || "button" === FF.kind))
      };
    class KI {
      constructor() {
        this.set = null, this.observer = new MutationObserver((FF => {
          FF.some((FF => !dc(FF.target))) && (this.set = null)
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
              cF = [];
            let IF = !1;
            const KF = {
                width: window.innerWidth,
                height: window.innerHeight
              },
              sF = new Map,
              AF = new vF(cF);
            for (const GF of document.querySelectorAll(Rc)) {
              const rF = qc(GF);
              IF ||= null !== GF.querySelector(".CreativeCategoryTab");
              for (const IF of GF.querySelectorAll(`${pc}:first-child`)) {
                const uF = IF.parentElement;
                Tc(uF, GF, Pc(rF, uF), KF, FF, cF, AF, sF)
              }
              for (const IF of GF.querySelectorAll(fc)) {
                var uF, iF, bF, oF;
                if (IF.closest(pc) || IF.closest("[data-pad-ignore]")) continue;
                const kF = null === (uF = IF.parentElement) || void 0 === uF ? void 0 : uF.closest(fc);
                if (kF && GF.contains(kF)) continue;
                const QF = Dc(IF),
                  YF = Lc(IF, QF);
                if (-1 === YF) continue;
                const zF = Kc(IF.getBoundingClientRect());
                cF.push({
                  element: IF,
                  rect: zF
                });
                const BF = AF.findForParent(IF.parentElement, GF),
                  JF = BF && !sF.has(BF.container) ? BF : null;
                (JF ? sc(zF) : Ac(zF, KF)) && FF.push({
                  key: Ic(IF),
                  rect: zF,
                  panel: Pc(rF, IF),
                  scrollGroup: null !== (iF = null === JF || void 0 === JF ? void 0 : JF.group) && void 0 !== iF ? iF : null,
                  visible: uc(zF, KF, null === JF || void 0 === JF ? void 0 : JF.box),
                  clip: null !== (bF = null === JF || void 0 === JF ? void 0 : JF.box) && void 0 !== bF ? bF : null,
                  element: IF,
                  kind: QF,
                  idx: YF,
                  scrollContainer: null !== (oF = null === JF || void 0 === JF ? void 0 : JF.container) && void 0 !== oF ? oF : null
                })
              }
            }
            for (const [GF, kF] of sF) kF.holdsOthers = cF.some((FF => FF.element !== GF && GF.contains(FF.element) && !FF.element.closest(pc)));
            const rF = new Map;
            for (const GF of FF) rF.set(GF.element, GF);
            return {
              targets: FF,
              byElement: rF,
              hasCategories: IF,
              probes: cF,
              scrollers: sF
            }
          })(), this.observer.disconnect();
          for (const FF of document.querySelectorAll(Rc)) this.observer.observe(FF, {
            childList: !0,
            subtree: !0,
            attributes: !0,
            attributeFilter: ["class", "disabled", "aria-disabled", "tabindex", "data-inven-idx"]
          })
        }
        return this.set
      }
      scrolled(FF) {
        !this.set || FF instanceof Element && ((FF, cF) => {
          const IF = FF.scrollers.get(cF);
          if (!IF || IF.holdsOthers || cF.scrollLeft !== IF.left) return !1;
          const KF = cF.scrollTop - IF.top;
          if (0 === KF) return !0;
          IF.top = cF.scrollTop;
          for (const sF of IF.probes) sF.rect.top -= KF;
          for (const sF of IF.targets) sF.rect.top -= KF, sF.visible = uc(sF.rect, IF.viewport, IF.box);
          return !0
        })(this.set, FF) || (this.set = null)
      }
      revalidate() {
        this.set && this.set.probes.some((FF => {
          return cF = FF.rect, IF = FF.element.getBoundingClientRect(), !(cF.left === IF.left && cF.top === IF.top && cF.width === IF.width && cF.height === IF.height);
          var cF, IF
        })) && (this.set = null)
      }
      disconnect() {
        this.observer.disconnect(), this.set = null
      }
    }
    const sI = new class {
        constructor() {
          this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(YF.H.map((FF => [FF, (0, zF.b)(YF.K)]))), this.stickRepeat = new YF.d((0, zF.b)(YF.lb)), this.pageUpTimer = (0, zF.b)(YF.fb), this.pageDownTimer = (0, zF.b)(YF.fb), this.stickGate = new RF, this.pointer = null, this.activePress = null, this.dropLatch = new yc, this.scroller = new nc, this.scrollStickClick = new mc, this.hover = new hc, this.lastRealPointer = null, this.placeAfterCategory = null, this.hotbarPick = null, this.ring = new hF, this.targets = new KI, this.hasCategories = !1, this.wasShowing = !1, this.state = lc.d, this.isActive = () => (0, gF.m)(), this.isShowing = () => "inventory" === GF.b.getActiveConsumerName() && (0, QF.j)(), this.getState = () => this.state, this.isSteppingSlots = () => this.isShowing() && null === this.pointer, this.onDeactivate = () => {
            this.endInteraction((0, gF.i)()), (0, gF.m)() || this.forgetSurface()
          }, this.forgetSurface = () => {
            var FF;
            this.reopenSlotIdx = null !== (FF = this.focused ? ac(this.focused).idx : null) && void 0 !== FF ? FF : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, gF.u)(), this.panelMemory.clear(), this.targets.disconnect()
          }, this.onFrame = FF => {
            (0, iF.unstable_batchedUpdates)((() => {
              this.frame(FF)
            }))
          }, this.shouldBlockRealPointer = FF => FF.isTrusted && !(0, JF.v)(FF) && this.isShowing(), this.noteRealPointer = FF => {
            FF instanceof MouseEvent && FF.isTrusted && !(0, JF.v)(FF) && (this.lastRealPointer ??= {
              x: 0,
              y: 0
            }, this.lastRealPointer.x = FF.clientX, this.lastRealPointer.y = FF.clientY)
          }, this.wakePressActs = FF => {
            var cF;
            return FF === (0, rF.g)("inventoryClose") ? !(null !== (cF = (0, gF.i)()) && void 0 !== cF && cF.isHolding()) : !(FF !== (0, rF.g)("inventory") || !FI()) || ((0, YF.M)(FF) ? this.isNavButton(FF) : Wc.some((cF => (0, rF.g)(cF) === FF)))
          }
        }
        frame(FF) {
          var cF, IF, KF, sF, AF;
          const uF = (0, gF.i)();
          if (!(0, QF.j)()) return void(this.wasShowing && (this.endInteraction(uF), this.rehoverRealPointer()));
          this.wasShowing = !0, this.applyFocusRequest(), FF.wokeDevice && this.focusWakePointer(!(null === uF || void 0 === uF || !uF.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, kF.i)().inventoryNavigation || this.pointer || this.engagePointer();
          const iF = performance.now();
          this.handleNavigation(FF, iF), this.handlePanels(FF), this.handlePaging(FF, iF), this.handleScroll(FF), this.handleButtons(FF, iF, uF), this.applyFocusRequest(), this.pointer && this.hoverAtPointer();
          const bF = this.ensureFocus(),
            oF = this.focusContext(uF);
          this.ring.show(bF);
          const GF = "slot" === oF.kind ? oF.idx : null,
            YF = null !== (cF = null === (IF = oF.actionElement) || void 0 === IF ? void 0 : IF.querySelector(".DoCraftItem")) && void 0 !== cF ? cF : oF.actionElement;
          this.pointer ? (this.hover.sync(uF, GF, YF, ((FF, cF) => {
            const IF = cF ? Uc() : 0;
            return {
              clientX: FF.x - IF,
              clientY: FF.y - IF
            }
          })(this.pointer, oF.holding), oF.holding), jF.set({
            x: this.pointer.x,
            y: this.pointer.y,
            visible: !0,
            pressed: FF.isHeld((0, rF.g)("inventoryPrimary"))
          })) : bF && this.focused && this.hover.sync(uF, GF, YF, ((FF, cF) => {
            if (!cF) return {
              clientX: FF.left + FF.width - 10,
              clientY: FF.top + FF.height / 2 - 10
            };
            const IF = Uc();
            return {
              clientX: FF.left + FF.width / 2 - IF,
              clientY: FF.top + FF.height / 2 - IF
            }
          })(bF, oF.holding), oF.holding), this.publishState({
            showing: !0,
            kind: oF.kind,
            holding: oF.holding,
            slotHasItem: oF.slotHasItem,
            pressHints: null !== (KF = null === (sF = oF.press) || void 0 === sF ? void 0 : sF.hints) && void 0 !== KF ? KF : null,
            hasCategories: this.hasCategories,
            hasList: !!this.focusTarget && Xc(this.focusTarget),
            openButtonCloses: FI(),
            steppingSlots: null === this.pointer,
            quickMoveToHotbar: "slot" === oF.kind && !(null === (AF = oF.actionElement) || void 0 === AF || !AF.closest(".CreativeItemSlots")),
            dropStackHold: this.dropLatch.getHold(),
            hotbarPicking: null !== this.hotbarPick
          })
        }
        focusWakePointer(FF) {
          var cF;
          const IF = (0, QF.c)();
          if (!IF) return;
          this.targets.revalidate();
          const KF = this.getTargets().targets;
          this.setFocus(null !== (cF = Sc(IF, KF)) && void 0 !== cF ? cF : FF ? zc(IF, KF, (FF => {
            let {
              rect: cF
            } = FF;
            const KF = Math.max(cF.left - IF.x, 0, IF.x - (cF.left + cF.width)),
              sF = Math.max(cF.top - IF.y, 0, IF.y - (cF.top + cF.height));
            return Math.hypot(KF, sF) <= Math.min(cF.width, cF.height) / 2
          })) : null, !1), "cursor" === (0, kF.i)().inventoryNavigation && (this.pointer = {
            x: IF.x,
            y: IF.y,
            speedRamp: 0
          })
        }
        rehoverRealPointer() {
          const FF = this.lastRealPointer;
          if (!FF || "keyboardMouse" !== bF.c.get("activeInputDevice")) return;
          const cF = document.elementFromPoint(FF.x, FF.y);
          cF && (0, nF.t)(null, cF, FF)
        }
        endInteraction(FF) {
          this.wasShowing = !1, this.hotbarPick = null, this.releasePress(), this.dropLatch.reset(), this.scroller.reset();
          for (const cF of this.dpadTimers.values()) cF.reset();
          this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(FF), this.ring.hide(), this.releasePointer(), this.publishState(lc.d)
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
          if (null === FF || void 0 === FF || !FF.isConnected || !FF.closest(Rc)) return null;
          const cF = FF.getBoundingClientRect();
          return cF.width > 0 && cF.height > 0 ? {
            left: cF.left,
            top: cF.top,
            width: cF.width,
            height: cF.height
          } : null
        }
        ensureFocus() {
          const FF = this.readFocusRect();
          if (FF || this.pointer) return FF;
          const {
            targets: cF,
            byElement: IF
          } = this.getTargets();
          let KF = null,
            sF = !1;
          if (this.lastRect) KF = zc(ic(this.lastRect), cF);
          else {
            var AF, uF;
            const FF = ((FF, cF) => {
                const IF = document.querySelector(".EntireInventoryWrapper [data-pad-inventory-start]");
                return IF ? II(FF.filter((FF => IF.contains(FF.element))), cF) : null
              })(cF, (0, gF.i)()),
              iF = cF.find((FF => null !== FF.idx && FF.idx === this.reopenSlotIdx)),
              bF = document.querySelector(Nc);
            sF = null !== FF || void 0 !== iF, KF = null !== (AF = null !== (uF = null !== FF && void 0 !== FF ? FF : iF) && void 0 !== uF ? uF : bF && IF.get(bF)) && void 0 !== AF ? AF : Vc(cF)
          }
          return this.setFocus(KF, sF), this.lastRect
        }
        setFocus(FF) {
          let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          FF && (this.focused = FF.element, this.focusTarget = FF, this.panelMemory.set(FF.panel, FF.element), cF && FF.scrollContainer && ((FF, cF) => {
            const IF = FF.getBoundingClientRect(),
              KF = TF(cF),
              sF = cF.scrollTop;
            return IF.top < KF.top ? cF.scrollTop -= KF.top - IF.top : IF.bottom > KF.bottom && (cF.scrollTop += IF.bottom - KF.bottom), cF.scrollTop !== sF
          })(FF.element, FF.scrollContainer) && this.targets.invalidate(), this.lastRect = this.readFocusRect(), this.followFocusJump())
        }
        followFocusJump() {
          if (this.pointer)
            if ("cursor" === (0, kF.i)().inventoryNavigation) {
              if (this.lastRect) {
                const FF = ic(this.lastRect);
                this.pointer = {
                  x: FF.x,
                  y: FF.y,
                  speedRamp: 0
                }
              }
            } else this.releasePointer()
        }
        engagePointer() {
          const FF = this.lastRect ? ic(this.lastRect) : {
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
          this.pointer = null, jF.hide()
        }
        hoverAtPointer() {
          var FF;
          const cF = Sc(this.pointer, this.getTargets().targets);
          this.focusTarget = cF, (null === cF || void 0 === cF ? void 0 : cF.element) !== this.focused && (this.focused = null !== (FF = null === cF || void 0 === cF ? void 0 : cF.element) && void 0 !== FF ? FF : null, cF && (this.panelMemory.set(cF.panel, cF.element), this.lastRect = this.readFocusRect()))
        }
        moveCursor(FF, cF) {
          const IF = this.focusTarget,
            KF = IF && (0, kF.i)().cursorMagnetism ? ic(Bc(IF)) : null;
          this.pointer = pF(this.pointer, {
            stick: FF.leftStick,
            moveDeadzone: (0, kF.i)().moveDeadzone,
            dpad: cF,
            dtMs: FF.dtMs,
            cursorSpeedPercent: (0, kF.i)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: {
              overInteractive: !1,
              magnetTarget: KF
            }
          })
        }
        move(FF) {
          this.targets.revalidate();
          const cF = this.currentTarget();
          cF && this.setFocus(Yc(cF, this.getTargets().targets, FF))
        }
        step(FF) {
          const cF = this.pointer;
          if (cF && (this.releasePointer(), !this.focused)) return this.targets.revalidate(), void this.setFocus(((FF, cF, IF) => {
            var KF;
            const sF = {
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
            return null !== (KF = Yc(sF, cF, IF)) && void 0 !== KF ? KF : zc(FF, cF)
          })(cF, this.getTargets().targets, FF));
          this.move(FF)
        }
        isNavButton(FF) {
          return !gc.some((cF => (0, rF.g)(cF) === FF)) && !(FF === (0, rF.g)("inventory") && FI())
        }
        handleNavigation(FF, cF) {
          const IF = (0, kF.i)().inventoryNavigation,
            KF = {
              x: 0,
              y: 0
            };
          let sF = null;
          for (const bF of YF.H) {
            const AF = this.isNavButton(bF) && FF.isHeld(bF);
            AF && (KF.x += wc[bF].x, KF.y += wc[bF].y), this.dpadTimers.get(bF).update(AF, cF) && "cursor" !== IF && (sF ??= bF)
          }
          const AF = this.stickGate.update(FF.leftStick, (0, kF.i)().moveDeadzone);
          if (sF && (this.step(sF), this.stickGate.lock()), "slot" !== IF) {
            const cF = ((FF, cF, IF, KF) => "hybrid" !== FF ? "cursor" === FF : !KF && (cF || IF))(IF, null !== this.pointer, AF, null !== sF);
            return cF && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(FF, "cursor" === IF ? KF : {
              x: 0,
              y: 0
            }))
          }
          const uF = (0, YF.n)(FF.leftStick, (0, kF.i)().moveDeadzone),
            iF = this.stickRepeat.update(AF ? (0, YF.pb)(uF) : null, cF);
          iF && this.move(iF)
        }
        applyCategoryPlace() {
          const FF = this.placeAfterCategory;
          if (!FF) return;
          this.placeAfterCategory = null, this.targets.invalidate();
          const cF = zc(ic(FF.rect), this.getTargets().targets, (cF => cF.scrollGroup === FF.scrollGroup));
          this.setFocus(cF, !1)
        }
        applyFocusRequest() {
          const FF = (0, gF.u)();
          FF && (this.targets.invalidate(), this.setFocus((0, gF.e)(this.getTargets().targets, FF)))
        }
        handlePanels(FF) {
          var cF, IF, KF;
          const sF = FF.wasPressed((0, rF.g)("inventoryPanelPrevious")),
            AF = FF.wasPressed((0, rF.g)("inventoryPanelNext"));
          if (!sF && !AF) return;
          const {
            targets: uF
          } = this.getTargets(), iF = (bF = ((FF, cF) => {
            const IF = [];
            for (const sF of FF) sF.visible && !IF.includes(sF.panel) && IF.push(sF.panel);
            const KF = FF => {
              const KF = cF.indexOf(FF);
              return -1 === KF ? cF.length + IF.indexOf(FF) : KF
            };
            return IF.sort(((FF, cF) => KF(FF) - KF(cF)))
          })(uF, ec), oF = null !== (cF = null === (IF = this.focusTarget) || void 0 === IF ? void 0 : IF.panel) && void 0 !== cF ? cF : null, GF = AF ? 1 : -1, 0 === bF.length ? null : bF[bc(null === oF ? -1 : bF.indexOf(oF), bF.length, GF)]);
          var bF, oF, GF;
          if (null === iF) return;
          const kF = this.panelMemory.get(iF),
            QF = uF.filter((FF => FF.panel === iF)),
            YF = null !== (KF = QF.find((FF => FF.element === kF && FF.visible))) && void 0 !== KF ? KF : II(QF, (0, gF.i)());
          this.setFocus(YF)
        }
        handlePaging(FF, cF) {
          const IF = (0, rF.g)("menuPageUp"),
            KF = (0, rF.g)("menuPageDown"),
            sF = this.pageUpTimer.update(FF.isHeld(IF), cF),
            AF = this.pageDownTimer.update(FF.isHeld(KF), cF);
          if (!sF && !AF) return;
          const uF = AF ? 1 : -1;
          if (!FF.wasPressed(AF ? KF : IF) && this.hasCategories) return;
          if ((FF => {
              const cF = Array.from(document.querySelectorAll(".EntireInventoryWrapper .CreativeCategoryTab"));
              if (0 === cF.length) return !1;
              const IF = cF.findIndex((FF => FF.classList.contains("Selected"))),
                KF = cF[bc(IF, cF.length, FF)];
              return (0, nF.p)(KF, (0, nF.G)(KF)), !0
            })(uF)) {
            var iF, bF;
            this.targets.invalidate();
            const FF = null !== (iF = null === (bF = this.focusTarget) || void 0 === bF ? void 0 : bF.scrollGroup) && void 0 !== iF ? iF : null,
              cF = this.readFocusRect();
            return void(this.placeAfterCategory = null !== FF && cF && !this.pointer ? {
              rect: cF,
              scrollGroup: FF
            } : null)
          }
          const {
            targets: oF
          } = this.getTargets(), GF = this.currentTarget(), kF = GF && Xc(GF) ? GF : oF.find((FF => Xc(FF) && FF.visible));
          if (!kF) return;
          const QF = ((FF, cF, IF, KF) => {
            if (null === FF.scrollGroup) return null;
            const sF = ic(FF.rect),
              AF = sF.x,
              uF = sF.y + ("Down" === IF ? KF : -KF);
            let iF = null,
              bF = 1 / 0;
            for (const oF of cF) {
              if (oF.scrollGroup !== FF.scrollGroup || oF.key === FF.key) continue;
              const cF = ic(oF.rect);
              if ("Down" === IF ? cF.y <= sF.y : cF.y >= sF.y) continue;
              const KF = Math.hypot(cF.x - AF, cF.y - uF);
              KF < bF && (iF = oF, bF = KF)
            }
            return iF
          })(kF, oF, uF > 0 ? "Down" : "Up", kF.scrollContainer.clientHeight);
          this.setFocus(null !== QF && void 0 !== QF ? QF : kF)
        }
        handleScroll(FF) {
          var cF, IF, KF, sF, AF, uF;
          if (!this.scroller.isScrolling(FF.rightStick)) return void this.scroller.reset();
          const {
            targets: iF
          } = this.getTargets(), bF = this.pointer, oF = !bF && this.focusTarget && Xc(this.focusTarget) ? this.focusTarget.scrollContainer : null, rF = bF && (null === (cF = iF.find((FF => FF.clip && Jc(FF.clip, bF)))) || void 0 === cF ? void 0 : cF.scrollContainer), GF = null !== (IF = null !== (KF = null !== (sF = this.scroller.current()) && void 0 !== sF ? sF : rF) && void 0 !== KF ? KF : oF) && void 0 !== IF ? IF : null === (AF = iF.find(Xc)) || void 0 === AF ? void 0 : AF.scrollContainer;
          if (!GF || !this.scroller.step(GF, FF.rightStick, FF.dtMs)) return;
          this.targets.scrolled(GF);
          const kF = bF || (null === (uF = this.focusTarget) || void 0 === uF ? void 0 : uF.scrollContainer) !== GF ? null : this.readFocusRect();
          if (!kF) return;
          const QF = TF(GF),
            YF = ic(kF);
          if (YF.y < QF.top || YF.y > QF.bottom) {
            const FF = this.focusTarget.scrollGroup,
              cF = zc(YF, this.getTargets().targets, (cF => cF.scrollGroup === FF));
            this.setFocus(cF, !1)
          }
        }
        focusContext(FF) {
          const {
            kind: cF,
            idx: IF
          } = this.focused ? ac(this.focused) : {
            kind: null,
            idx: null
          }, KF = this.focused ? Cc(this.focused) : null, sF = KF ? (0, Zc.c)(KF) : null;
          return {
            kind: cF,
            idx: IF,
            actionElement: KF,
            press: sF,
            hasPress: null !== sF,
            hasBack: !(null === sF || void 0 === sF || !sF.back),
            holding: FF.isHolding(),
            slotHasItem: null !== IF && FF.hasItemAt(IF)
          }
        }
        handleButtons(FF, cF, IF) {
          var KF, sF;
          if (!this.activePress || FF.isHeld(this.activePress.button) && (KF = this.activePress.target, sF = this.focused, null !== KF.recipe ? xc(sF).recipe === KF.recipe : sF === KF.element) || this.releasePress(), this.scrollStickClick.update(FF.rightStick, cF), !this.handleHotbarPick(FF, IF)) {
            for (const [KF, sF] of Ec) {
              const AF = (0, rF.g)(sF);
              if (!FF.wasPressed(AF) || "openButton" === KF && !FI()) continue;
              if ("RS" === AF && !this.scrollStickClick.allowsClick(cF)) continue;
              const uF = this.focusContext(IF),
                iF = wF(KF, uF);
              iF && this.runIntent(iF, uF, AF, IF)
            }
            this.handleDrop(FF, cF, IF)
          }
        }
        handleHotbarPick(FF, cF) {
          const IF = this.hotbarPick;
          if (!IF) return !1;
          const KF = FF.wasPressed((0, rF.g)("inventoryPrimary")) || FF.wasPressed((0, rF.g)("inventoryHotbarSwap"));
          if (!KF && !FF.wasPressed((0, rF.g)("inventoryClose")) && !cF.isHolding()) return !(FF.wasPressed((0, rF.g)("inventory")) && FI());
          const sF = this.focusTarget;
          KF && "hotbar" === (null === sF || void 0 === sF ? void 0 : sF.panel) && null !== sF.idx && sF.idx !== IF.idx && (cF.swapWithHotbar(sF.idx, IF.idx), this.afterAction()), this.hotbarPick = null;
          const AF = IF.element.isConnected ? this.getTargets().byElement.get(IF.element) : void 0;
          return AF && this.setFocus(AF), !0
        }
        startHotbarPick(FF) {
          var cF;
          const {
            targets: IF,
            byElement: KF
          } = this.getTargets(), sF = document.querySelector(Nc), AF = null !== (cF = sF && KF.get(sF)) && void 0 !== cF ? cF : IF.find((FF => "hotbar" === FF.panel));
          AF && this.focused && (this.hotbarPick = {
            idx: FF,
            element: this.focused
          }, this.setFocus(AF))
        }
        focusKey() {
          return this.focused ? Ic(this.focused) : null
        }
        handleDrop(FF, cF, IF) {
          const KF = (0, rF.g)("inventoryDrop");
          if (FF.wasPressed(KF)) {
            const FF = (sF = this.focusContext(IF)).holding ? {
              kind: "nu"
            } : "slot" === sF.kind && sF.slotHasItem && null !== sF.idx ? {
              kind: "slot",
              idx: sF.idx
            } : null;
            return void(FF && (this.dropFrom(FF, !1, IF), this.dropLatch.press(FF, this.focusKey(), cF, BF.d[(0, kF.i)().tapHoldTime].dropStackMs), this.afterAction()))
          }
          var sF;
          const AF = this.dropLatch.update(FF.isHeld(KF), this.focusKey(), cF);
          AF && ((FF, cF, IF) => "nu" === FF.kind ? cF : !cF && IF(FF.idx))(AF, IF.isHolding(), IF.hasItemAt) && (this.dropFrom(AF, !0, IF), this.afterAction())
        }
        dropFrom(FF, cF, IF) {
          "nu" === FF.kind ? IF.dropHeld(cF, this.slotPoint()) : IF.dropSlot(FF.idx, cF)
        }
        slotPoint() {
          return this.pointer ? {
            clientX: this.pointer.x,
            clientY: this.pointer.y
          } : this.lastRect ? (FF => {
            const cF = ic(FF);
            return {
              clientX: cF.x,
              clientY: cF.y
            }
          })(this.lastRect) : {
            clientX: 0,
            clientY: 0
          }
        }
        runIntent(FF, cF, IF, KF) {
          const sF = cF.idx,
            AF = cF.actionElement;
          switch (AF && cI.has(FF) && (0, JF.B)(AF), FF) {
            case "slotPrimary":
              KF.primary(sF, this.slotPoint());
              break;
            case "slotSecondary":
              KF.secondary(sF, this.slotPoint());
              break;
            case "slotQuickMove":
              KF.quickMove(sF, this.slotPoint());
              break;
            case "hotbarPick":
              this.startHotbarPick(sF);
              break;
            case "pressPrimary":
            case "pressSecondary":
              this.startPress(cF.press, "pressPrimary" === FF ? "primary" : "secondary", IF);
              break;
            case "click":
              (0, nF.p)(AF, (0, nF.G)(AF));
              break;
            case "openKeyboard":
              (0, nF.V)(AF) && (0, nF.R)(AF);
              break;
            case "pressBack":
              cF.press.back();
              break;
            case "cancel":
              KF.cancel();
              break;
            case "close":
              return this.releasePress(), void KF.close()
          }
          this.afterAction()
        }
        startPress(FF, cF, IF) {
          this.releasePress(), FF.press(cF) && (this.activePress = {
            handlers: FF,
            button: IF,
            target: xc(this.focused)
          })
        }
        releasePress() {
          var FF, cF, IF;
          null === (FF = this.activePress) || void 0 === FF || null === (cF = (IF = FF.handlers).release) || void 0 === cF || cF.call(IF), this.activePress = null
        }
        afterAction() {
          this.targets.invalidate(), this.hover.invalidate()
        }
        publishState(FF) {
          ((FF, cF) => {
            var IF, KF, sF, AF, uF, iF;
            return FF.showing === cF.showing && FF.kind === cF.kind && FF.holding === cF.holding && FF.slotHasItem === cF.slotHasItem && (null === (IF = FF.pressHints) || void 0 === IF ? void 0 : IF.primary) === (null === (KF = cF.pressHints) || void 0 === KF ? void 0 : KF.primary) && (null === (sF = FF.pressHints) || void 0 === sF ? void 0 : sF.secondary) === (null === (AF = cF.pressHints) || void 0 === AF ? void 0 : AF.secondary) && (null === (uF = FF.pressHints) || void 0 === uF ? void 0 : uF.back) === (null === (iF = cF.pressHints) || void 0 === iF ? void 0 : iF.back) && FF.hasCategories === cF.hasCategories && FF.hasList === cF.hasList && FF.openButtonCloses === cF.openButtonCloses && FF.steppingSlots === cF.steppingSlots && FF.hotbarPicking === cF.hotbarPicking && FF.quickMoveToHotbar === cF.quickMoveToHotbar && FF.dropStackHold === cF.dropStackHold
          })(FF, this.state) || (this.state = FF, oF.k.YG(lc.e, FF))
        }
      },
      AI = ["pointermove", "pointerover", "pointerout", "mouseover", "mouseout"];
    var uI = IF(10687),
      iI = IF(440),
      bI = IF(1905),
      oI = IF(10181);
    const rI = "[data-pad-secondary]",
      GI = FF => FF instanceof HTMLElement && (0, WF.n)(FF) && !(0, WF.r)(FF),
      kI = FF => {
        const cF = FF.querySelector(rI);
        if (cF && GI(cF)) return cF;
        for (const sF of null !== (IF = null === (KF = FF.parentElement) || void 0 === KF ? void 0 : KF.children) && void 0 !== IF ? IF : []) {
          var IF, KF;
          if (sF !== FF && sF.matches(rI) && GI(sF)) return sF
        }
        return null
      },
      QI = (FF, cF, IF, KF) => Math.max(0, Math.max(FF, IF) - Math.min(cF, KF)),
      YI = (FF, cF, IF, KF) => Math.max(0, Math.min(cF, KF) - Math.max(FF, IF)),
      zI = (FF, cF, IF) => {
        const KF = (FF.left + FF.right) / 2,
          sF = (FF.top + FF.bottom) / 2,
          AF = (cF.left + cF.right) / 2,
          uF = (cF.top + cF.bottom) / 2;
        if ("Left" === IF || "Right" === IF) {
          const iF = "Right" === IF ? 1 : -1;
          return {
            forwardGap: "Right" === IF ? cF.left - FF.right : FF.left - cF.right,
            centreForward: (AF - KF) * iF,
            sidewaysGap: QI(FF.top, FF.bottom, cF.top, cF.bottom),
            sidewaysOverlap: YI(FF.top, FF.bottom, cF.top, cF.bottom),
            centreSideways: Math.abs(uF - sF),
            startSideways: Math.abs(cF.top - FF.top),
            fromSidewaysSize: FF.bottom - FF.top,
            toSidewaysSize: cF.bottom - cF.top,
            toLength: cF.right - cF.left
          }
        }
        const iF = "Down" === IF ? 1 : -1;
        return {
          forwardGap: "Down" === IF ? cF.top - FF.bottom : FF.top - cF.bottom,
          centreForward: (uF - sF) * iF,
          sidewaysGap: QI(FF.left, FF.right, cF.left, cF.right),
          sidewaysOverlap: YI(FF.left, FF.right, cF.left, cF.right),
          centreSideways: Math.abs(AF - KF),
          startSideways: Math.abs(cF.left - FF.left),
          fromSidewaysSize: FF.right - FF.left,
          toSidewaysSize: cF.right - cF.left,
          toLength: cF.bottom - cF.top
        }
      },
      BI = FF => FF.centreForward > .5 && FF.forwardGap >= -FF.toLength / 2,
      JI = FF => {
        const cF = FF.sidewaysOverlap > 0 ? 0 : 2 * FF.fromSidewaysSize,
          IF = FF.fromSidewaysSize > 1.5 * FF.toSidewaysSize ? FF.startSideways : FF.centreSideways;
        return Math.max(0, FF.forwardGap) + 3 * FF.sidewaysGap + cF + .1 * IF
      },
      SI = (FF, cF) => YI(FF.top, FF.bottom, cF.top, cF.bottom) > 0 || cF.bottom - cF.top > cF.right - cF.left,
      VI = (FF, cF, IF, KF, sF, AF) => {
        const uF = sF ? RI(FF, cF, IF, sF) : new Set,
          iF = fI(FF, cF, IF, uF);
        return iF < 0 && uF.size > 0 && AF ? tI(FF, cF, IF, AF) : KF && iF >= 0 ? pI(FF, cF, IF, KF, iF, uF) : iF
      },
      tI = (FF, cF, IF, KF) => {
        const sF = new Set,
          AF = fI(FF, cF, "Up", sF) >= 0,
          uF = fI(FF, cF, "Down", sF) >= 0,
          iF = new Set;
        return cF.forEach(((cF, IF) => {
          const sF = cF.top + cF.bottom < FF.top + FF.bottom;
          KF[IF] && !(sF ? AF : uF) || iF.add(IF)
        })), fI(FF, cF, IF, iF)
      },
      RI = (FF, cF, IF, KF) => {
        const sF = new Set;
        return "Left" !== IF && "Right" !== IF || cF.forEach(((cF, IF) => {
          KF[IF] && YI(FF.top, FF.bottom, cF.top, cF.bottom) <= 0 && sF.add(IF)
        })), sF
      },
      pI = (FF, cF, IF, KF, sF, AF) => {
        const uF = zI(FF, cF[sF], IF).forwardGap;
        let iF = sF,
          bF = KF[sF],
          oF = 1 / 0;
        return cF.forEach(((cF, rF) => {
          const GF = KF[rF];
          if (AF.has(rF) || GF < bF || GF === bF && iF === sF) return;
          const kF = zI(FF, cF, IF);
          if (!BI(kF) || kF.forwardGap < 0 || kF.forwardGap >= uF) return;
          const QF = JI(kF);
          (GF > bF || QF < oF) && (iF = rF, bF = GF, oF = QF)
        })), iF
      },
      fI = (FF, cF, IF, KF) => {
        let sF = -1,
          AF = 1 / 0;
        if (cF.forEach(((cF, uF) => {
            const iF = ((FF, cF, IF) => {
              const KF = zI(FF, cF, IF);
              if (!BI(KF)) return null;
              const sF = Math.max(0, KF.forwardGap);
              return KF.sidewaysOverlap <= 0 && KF.sidewaysGap > 2 * (sF + 1) ? null : JI(KF)
            })(FF, cF, IF);
            null !== iF && iF < AF && !KF.has(uF) && (AF = iF, sF = uF)
          })), sF < 0) return -1;
        const uF = cF[sF],
          iF = zI(FF, uF, IF).forwardGap;
        let bF = iF,
          oF = sF;
        return cF.forEach(((cF, AF) => {
          if (AF === sF || KF.has(AF) || !((FF, cF, IF) => {
              const KF = "Left" === IF || "Right" === IF,
                sF = KF ? YI(FF.top, FF.bottom, cF.top, cF.bottom) : YI(FF.left, FF.right, cF.left, cF.right),
                AF = KF ? Math.min(FF.bottom - FF.top, cF.bottom - cF.top) : Math.min(FF.right - FF.left, cF.right - cF.left);
              return sF > 0 && sF >= AF / 2
            })(cF, uF, IF)) return;
          const rF = zI(FF, cF, IF);
          BI(rF) && rF.forwardGap + rF.toLength <= iF + 1 && rF.forwardGap < bF && (bF = rF.forwardGap, oF = AF)
        })), oF
      },
      MI = (FF, cF) => {
        let IF = -1,
          KF = 1 / 0;
        return cF.forEach(((cF, sF) => {
          const AF = Math.max(cF.left - FF.x, 0, FF.x - cF.right),
            uF = Math.max(cF.top - FF.y, 0, FF.y - cF.bottom),
            iF = Math.hypot(AF, uF);
          iF < KF && (KF = iF, IF = sF)
        })), IF
      },
      eI = (FF, cF) => {
        const IF = Math.min(FF.bottom - FF.top, cF.bottom - cF.top) / 2;
        return Math.abs(FF.top - cF.top) > IF ? FF.top - cF.top : FF.left - cF.left
      },
      DI = FF => {
        let cF = -1;
        for (let IF = 0; IF < FF.length; IF++)(cF < 0 || eI(FF[IF], FF[cF]) < 0) && (cF = IF);
        return cF
      };
    var LI = IF(1964),
      CI = IF(10693),
      xI = IF(10699);
    const aI = FF => {
        if ("death" !== FF || "inGame" !== bF.c.get("gameState") || "off" === (0, kF.i)().quickChat || null === (0, LI.b)()) return !1;
        const cF = (0, rF.g)("chat");
        return cF !== (0, rF.g)("menuConfirm") && cF !== (0, rF.g)("menuBack")
      },
      qI = new CI.d;
    var PI = IF(5500),
      TI = IF(10705),
      dI = IF(10707);
    const XI = FF => {
        let cF = null;
        for (const IF of FF.querySelectorAll("[data-pad-tabs]"))(0, WF.n)(IF) && (!cF || Number(IF.dataset.padTabs) < Number(cF.dataset.padTabs)) && (cF = IF);
        return cF
      },
      yI = (FF, cF, IF, KF) => {
        FF.focusWhenFound((() => {
          const sF = FF.pickInitial(cF);
          if (sF && !IF.has(sF) && (null === KF || void 0 === KF || !KF.contains(sF))) return sF;
          const AF = ((FF, cF) => {
              const IF = cF => FF.getEnabledCandidates(cF).filter((FF => !FF.closest("[data-pad-tabs]")));
              for (const KF of (0, WF.j)(cF)) {
                const FF = IF(KF);
                if (FF.length > 0) return FF
              }
              return IF(cF)
            })(FF, cF).filter((FF => !IF.has(FF))),
            uF = DI(AF.map((FF => FF.getBoundingClientRect())));
          return uF >= 0 ? AF[uF] : null
        }), 3e3)
      },
      lI = (FF, cF, IF, KF) => {
        var sF;
        const AF = ((FF, cF) => {
          if (0 === FF.length) return null;
          const IF = FF.findIndex((FF => "true" === FF.dataset.padSelected));
          return IF < 0 ? cF > 0 ? FF[0] : FF[FF.length - 1] : FF[(IF + cF + FF.length) % FF.length]
        })([...IF.querySelectorAll("[data-pad-tab]")].filter((FF => (0, WF.n)(FF) && !(0, WF.r)(FF))), KF);
        if (!AF) return;
        const uF = null !== (sF = null === FF || void 0 === FF ? void 0 : FF.getFocused()) && void 0 !== sF ? sF : null,
          iF = !(null === uF || void 0 === uF || !uF.isConnected) && IF.contains(uF),
          bF = FF && !iF ? new Set(FF.getEnabledCandidates(cF)) : null;
        (0, nF.c)(AF), FF && (bF ? yI(FF, cF, bF, IF) : FF.setFocus(AF, {
          byUser: !0
        }))
      },
      HI = FF => {
        var cF;
        const IF = TF(null !== (cF = LF(FF, "x")) && void 0 !== cF ? cF : FF),
          KF = (0, WF.f)(FF).filter((FF => !(0, WF.r)(FF))),
          sF = KF.filter((FF => dF(FF.getBoundingClientRect(), IF)));
        return (sF.length > 0 ? sF : KF).sort(((FF, cF) => eI(FF.getBoundingClientRect(), cF.getBoundingClientRect())))
      },
      OI = (FF, cF, IF) => {
        const KF = [...cF.querySelectorAll("[data-pad-row]")].filter(WF.n),
          sF = FF.getFocused(),
          AF = sF ? KF.findIndex((FF => FF.contains(sF))) : -1;
        let uF = 0,
          iF = IF > 0 ? 0 : KF.length - 1;
        if (AF >= 0 && sF) uF = Math.max(0, HI(KF[AF]).indexOf(sF)), iF = AF + IF;
        else if (sF) {
          const FF = sF.getBoundingClientRect(),
            cF = KF.map((cF => {
              const KF = cF.getBoundingClientRect();
              return IF > 0 ? KF.top >= FF.top : KF.bottom <= FF.bottom
            }));
          iF = IF > 0 ? cF.indexOf(!0) : cF.lastIndexOf(!0)
        }
        for (let bF = iF; bF >= 0 && bF < KF.length; bF += IF) {
          const cF = HI(KF[bF]);
          if (cF.length > 0) return void FF.setFocus(cF[Math.min(uF, cF.length - 1)], {
            byUser: !0
          })
        }
      },
      UI = (FF, cF, IF) => {
        var KF, sF;
        const AF = null !== (KF = null === FF || void 0 === FF ? void 0 : FF.getFocused()) && void 0 !== KF ? KF : null,
          uF = null !== AF && void 0 !== AF && AF.closest("[data-pad-row]") ? "x" : "y",
          iF = null !== (sF = AF ? LF(AF, uF, cF) : null) && void 0 !== sF ? sF : xF(cF, uF);
        if (!iF) return;
        const bF = AF ? (0, nF.G)(AF) : null;
        if (PF(iF, uF, IF * ("y" === uF ? iF.clientHeight : iF.clientWidth) * .85), !FF || !bF) return;
        const oF = TF(iF),
          rF = FF.getEnabledCandidates(cF).filter((FF => iF.contains(FF) && dF(FF.getBoundingClientRect(), oF))),
          GF = MI(bF, rF.map((FF => FF.getBoundingClientRect())));
        GF >= 0 && FF.setFocus(rF[GF], {
          scroll: !1,
          byUser: !0
        })
      };
    let hI = null;
    const mI = (FF, cF) => {
        var IF, KF;
        const sF = cF.querySelector("[data-pad-friends-column]"),
          AF = FF.getFocused();
        if (!sF || !AF || !sF.contains(AF)) return !1;
        const uF = FF.getEnabledCandidates(cF).filter((FF => !sF.contains(FF))),
          iF = MI((0, nF.G)(AF), uF.map((FF => FF.getBoundingClientRect()))),
          bF = null === (IF = hI) || void 0 === IF ? void 0 : IF.deref();
        return FF.setFocus(null !== bF && void 0 !== bF && bF.isConnected ? bF : null !== (KF = uF[iF]) && void 0 !== KF ? KF : null, {
          byUser: !0
        }), !0
      },
      nI = FF => {
        const cF = (0, rF.g)(FF);
        return (0, YF.M)(cF) || oI.v.some((FF => (0, rF.g)(FF) === cF)) ? null : cF
      },
      ZI = (FF, cF) => {
        const IF = nI(cF);
        return null !== IF && FF.wasPressed(IF)
      },
      jI = function(FF, cF, IF) {
        let KF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const sF = (FF => {
            var cF, IF;
            return null !== (cF = null === (IF = XI(FF)) || void 0 === IF ? void 0 : IF.querySelector("[data-pad-tab][data-pad-selected='true']")) && void 0 !== cF ? cF : null
          })(cF),
          AF = FF && sF ? new Set(FF.getEnabledCandidates(cF)) : null;
        (0, uI.b)(), IF === iI.q.SETTINGS && (0, bI.i)(bF.c.get("openEverythingMenuName")) ? bF.c.set({
          openEverythingMenuName: IF
        }) : (0, bI.D)((0, dI.b)("padMenuShortcut"), IF, KF), FF && AF && sF && yI(FF, cF, AF, sF.closest("[data-pad-tabs]"))
      },
      NI = FF => null !== FF.closest(".Dropdown-root") || null !== FF.querySelector(".Dropdown-root.is-open"),
      wI = FF => null !== (0, TI.e)() && "popup" !== FF.layer.kind && !XI(FF.root) && !NI(FF.root),
      EI = (0, zF.b)(YF.fb),
      gI = (0, zF.b)(YF.fb),
      WI = (FF, cF, IF) => {
        if (((FF, cF) => {
            const IF = (0, rF.g)("chat");
            return aI(cF) && FF.isHeld(IF) ? "hold" === qI.update(FF.wasPressed(IF), FF.isHeld(IF), performance.now(), BF.d[(0, kF.i)().tapHoldTime].wheelMs) && (GF.b.consumeButton(IF), oF.k.YG(xI.o), !0) : (qI.release(), !1)
          })(cF, IF.layer.kind)) return !0;
        const KF = IF.root;
        for (const [uF, iF] of [
            ["menuTabPrevious", -1],
            ["menuTabNext", 1]
          ])
          if (cF.wasPressed((0, rF.g)(uF))) {
            const cF = NI(KF) ? null : XI(KF);
            if (cF) lI(FF, KF, cF, iF);
            else if (wI(IF)) {
              var sF;
              const cF = FF ? new Set(FF.getEnabledCandidates(KF)) : null;
              null !== (sF = (0, TI.e)()) && void 0 !== sF && sF(iF) && FF && cF && yI(FF, KF, cF, null)
            } else FF && OI(FF, KF, iF);
            return !0
          } for (const [uF, iF, bF] of [
            ["menuPageUp", -1, EI],
            ["menuPageDown", 1, gI]
          ]) {
          const IF = (0, rF.g)(uF);
          if (cF.wasPressed(IF) && bF.reset(), bF.update(cF.isHeld(IF), performance.now())) return UI(FF, KF, iF), !0
        }
        const AF = "popup" === IF.layer.kind;
        return ZI(cF, "pause") ? (AF || (0, bI.o)() && "menu" !== IF.layer.kind || jI(FF, KF, (0, bI.o)() ? iI.q.SETTINGS : (0, PI.e)()), !0) : !!ZI(cF, "leaderboard") && ("home" === IF.layer.kind ? (FF => {
          const cF = [...FF.querySelectorAll("[data-pad-notifications]")].find(WF.n);
          cF && (0, nF.c)(cF)
        })(KF) : AF || jI(FF, KF, iI.q.LOBBY_LEADERBOARD, "inGame" === bF.c.get("gameState")), !0)
      },
      vI = (FF, cF, IF) => {
        if (WI(FF, cF, IF)) return !0;
        const KF = "home" === IF.layer.kind;
        if (cF.wasPressed((0, rF.g)("menuSecondary"))) {
          const cF = FF.getFocused(),
            sF = cF ? kI(cF) : null;
          if (sF) return (0, nF.c)(sF), !0;
          if (KF) {
            const cF = IF.root.querySelector("[data-pad-search] input");
            return cF && (0, WF.p)(cF, IF.root) ? (FF.setFocus(cF, {
              byUser: !0
            }), (0, nF.c)(cF)) : bF.c.set({
              searchOpen: !0
            }), !0
          }
        }
        return !(!KF || !ZI(cF, "inventory")) && (((FF, cF) => {
          var IF, KF;
          const sF = cF.querySelector("[data-pad-friends-column]");
          if (!sF || !(0, WF.n)(sF)) return void(0, bI.D)((0, dI.b)("padMenuShortcut"), iI.q.SOCIAL);
          if (mI(FF, cF)) return;
          const AF = null !== (IF = null === (KF = sF.querySelector("[data-pad-friends-start]")) || void 0 === KF ? void 0 : KF.getBoundingClientRect().top) && void 0 !== IF ? IF : -1 / 0,
            uF = FF.getEnabledCandidates(sF),
            iF = uF.filter((FF => FF.getBoundingClientRect().top >= AF)),
            bF = iF.length > 0 ? iF : uF,
            oF = DI(bF.map((FF => FF.getBoundingClientRect())));
          FF.setFocus(oF >= 0 ? bF[oF] : null, {
            byUser: !0
          })
        })(FF, IF.root), !0)
      },
      FK = FF => {
        var cF, IF, KF;
        const sF = (0, nF.J)(FF);
        if (null !== sF) return sF;
        const AF = (null !== (cF = null !== (IF = null !== (KF = FF.getAttribute("aria-label")) && void 0 !== KF ? KF : FF.getAttribute("title")) && void 0 !== IF ? IF : FF.textContent) && void 0 !== cF ? cF : "").replace(/\s+/g, " ").trim();
        return AF ? `${FF.tagName}:${AF.slice(0,100)}` : null
      };
    class cK {
      constructor() {
        this.remembered = new Map, this.history = []
      }
      enter(FF) {
        const cF = this.history.indexOf(FF);
        if (cF >= 0) {
          for (const FF of this.history.splice(cF + 1)) this.remembered.delete(FF);
          return !0
        }
        return this.remembered.delete(FF), this.history.push(FF), this.history.length > 32 && this.forget(this.history[0]), !1
      }
      forget(FF) {
        this.remembered.delete(FF);
        const cF = this.history.indexOf(FF);
        cF >= 0 && this.history.splice(cF, 1)
      }
      remember(FF, cF, IF, KF) {
        const sF = FK(cF),
          AF = (0, nF.J)(cF),
          uF = null !== AF && ((FF, cF) => {
            let IF = 0;
            for (const KF of FF.querySelectorAll("[data-pad-key], [href]"))
              if ((KF.getAttribute("data-pad-key") === cF || KF.getAttribute("href") === cF) && (IF++, IF > 1)) return !0;
            return !1
          })(IF, AF) ? Math.max(0, this.twins(KF(), AF).indexOf(cF)) : 0;
        this.remembered.set(FF, {
          element: new WeakRef(cF),
          identity: sF,
          ordinal: uF
        })
      }
      has(FF) {
        return this.remembered.has(FF)
      }
      recall(FF, cF) {
        var IF, KF;
        const sF = this.remembered.get(FF);
        if (!sF) return null;
        const AF = sF.element.deref();
        if (AF && cF.includes(AF)) return AF;
        if (null === sF.identity) return null;
        const uF = this.twins(cF, sF.identity);
        return null !== (IF = null !== (KF = uF[sF.ordinal]) && void 0 !== KF ? KF : uF[0]) && void 0 !== IF ? IF : null
      }
      twins(FF, cF) {
        return FF.filter((FF => FK(FF) === cF))
      }
    }
    var IK = IF(1473);
    const KK = FF => {
        const cF = [];
        let IF = FF;
        for (; IF && IF !== document.body;) {
          const FF = getComputedStyle(IF).zIndex;
          "auto" !== FF && cF.push(Number(FF) || 0), IF = IF.parentElement
        }
        return cF.reverse()
      },
      sK = (FF, cF) => {
        const IF = ((FF, cF) => {
          const IF = Math.max(FF.length, cF.length);
          for (let AF = 0; AF < IF; AF++) {
            var KF, sF;
            const IF = (null !== (KF = FF[AF]) && void 0 !== KF ? KF : 0) - (null !== (sF = cF[AF]) && void 0 !== sF ? sF : 0);
            if (0 !== IF) return IF
          }
          return 0
        })(KK(FF), KK(cF));
        if (0 !== IF) return IF > 0;
        if (FF.contains(cF)) return !1;
        if (cF.contains(FF)) return !0;
        const KF = FF.compareDocumentPosition(cF);
        return !!(KF & Node.DOCUMENT_POSITION_PRECEDING) || !(KF & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      AK = (FF, cF) => {
        var IF;
        return null !== (IF = sK(FF.root, cF.root)) && void 0 !== IF ? IF : FF.order > cF.order
      },
      uK = (FF, cF) => cF.some((cF => !cF.contains(FF) && !FF.contains(cF) && !0 === sK(cF, FF)));
    let iK = null,
      bK = null,
      oK = -1;
    const rK = () => {
        var FF;
        const cF = null === (FF = document.timeline) || void 0 === FF ? void 0 : FF.currentTime,
          IF = "number" === typeof cF ? cF : null;
        if (null !== IF && IF === bK && oK === (0, IK.e)()) return iK;
        let KF = null;
        const sF = [],
          AF = [...document.querySelectorAll("[data-pad-covers]")].filter(WF.n);
        for (const uF of (0, IK.i)()) {
          const FF = uF.getRoot(),
            cF = !!FF && (0, WF.n)(FF) && !uK(FF, AF);
          if (uF.shown && !cF && sF.push(uF), uF.shown = cF, !FF || !cF) continue;
          const IF = {
            layer: uF,
            root: FF,
            order: uF.order
          };
          KF && !AK(IF, KF) || (KF = IF)
        }
        iK = KF, bK = IF, oK = (0, IK.e)();
        for (const uF of sF)(0, IK.m)(uF);
        return iK
      },
      GK = () => {
        const FF = rK();
        return !(null === FF || void 0 === FF || !FF.layer.close) && (FF.layer.close(), bK = null, !0)
      },
      kK = () => {
        var FF, cF;
        return null !== (FF = null === (cF = rK()) || void 0 === cF ? void 0 : cF.root) && void 0 !== FF ? FF : null
      },
      QK = FF => FF ? {
        ...FF,
        root: kK()
      } : null;
    let YK = null,
      zK = null,
      BK = (0, kF.i)().menuNavigation,
      JK = null;
    const SK = new RF;
    let VK = null;
    oF.k.subscribe(kF.h, (() => {
      const FF = (0, kF.i)().menuNavigation;
      FF !== BK && (BK = FF, YK = null, zK = null)
    }));
    const tK = () => {
        var FF;
        return null !== (FF = YK) && void 0 !== FF ? FF : (0, kF.i)().menuNavigation
      },
      RK = FF => {
        if (eK()) {
          if (JK = QK(FF), "hybrid" === tK()) return SK.lock(), void(zK = zK ? null : kK());
          YK = "focus" === tK() ? "cursor" : "focus"
        }
      },
      pK = () => {
        const FF = JK;
        return JK = null, FF
      };
    let fK = {
      root: null,
      firstSeenMs: -1 / 0,
      atMs: -1 / 0,
      has: !1
    };
    const MK = function(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const IF = fK.root === FF,
          KF = IF ? fK.firstSeenMs : cF,
          sF = fK.has || cF - KF > 1e3;
        return (!IF || !sF || cF - fK.atMs > 250) && (fK = {
          root: FF,
          firstSeenMs: KF,
          atMs: cF,
          has: (0, WF.l)(FF)
        }), fK.has
      },
      eK = () => {
        const FF = kK();
        return null !== FF && MK(FF)
      },
      DK = () => {
        const FF = rK();
        return zK && (null === FF || void 0 === FF ? void 0 : FF.root) !== zK && (zK = null), (FF => {
          let {
            mode: cF,
            hasLayer: IF,
            hasCandidates: KF,
            hybridCursorEngaged: sF
          } = FF;
          return IF ? "cursor" !== cF && KF() ? "hybrid" === cF && sF ? "cursor" : "focus" : "cursor" : null
        })({
          mode: tK(),
          hasLayer: null !== FF,
          hasCandidates: () => null !== FF && MK(FF.root),
          hybridCursorEngaged: null !== zK
        })
      },
      LK = () => "hybrid" === tK() && eK(),
      CK = "pad-focused";
    var xK = IF(5875),
      aK = IF(6745);
    const qK = "[data-pad-destructive]",
      PK = `${qK}, [data-pad-back]`,
      TK = FF => ({
        rect: FF.getBoundingClientRect(),
        destructive: FF.matches(qK),
        closes: null !== FF.closest("[data-pad-close-button]"),
        unavailable: FF.matches("[data-pad-unavailable]")
      }),
      dK = FF => {
        let {
          destructive: cF,
          closes: IF,
          unavailable: KF
        } = FF;
        return cF ? IF ? 2 : 3 : KF ? 1 : 0
      },
      XK = FF => {
        let cF = -1;
        for (let IF = 0; IF < FF.length; IF++) {
          if (cF < 0) {
            cF = IF;
            continue
          }
          const KF = FF[IF],
            sF = FF[cF];
          dK(KF) === dK(sF) ? eI(KF.rect, sF.rect) < 0 && (cF = IF) : dK(KF) < dK(sF) && (cF = IF)
        }
        return cF
      },
      yK = "[data-pad-tabs]",
      lK = "[data-pad-tab]",
      HK = (FF, cF) => {
        const IF = FF.querySelector(`${lK}[data-pad-selected='true']`);
        return IF && cF.includes(IF) ? IF : null
      },
      OK = (FF, cF) => {
        let IF = cF;
        for (let KF = cF.parentElement; KF && !KF.contains(FF); KF = KF.parentElement) IF = KF;
        return IF
      };
    class UK {
      constructor() {
        this.contentReturn = null
      }
      redirect(FF, cF, IF, KF) {
        var sF, AF;
        const uF = FF.closest(yK),
          iF = cF.closest(yK);
        var bF;
        if (iF && iF !== uF) return uF || (this.contentReturn = new WeakRef(FF)), null !== (bF = HK(iF, IF)) && void 0 !== bF ? bF : cF;
        if (!uF || iF) return cF;
        const oF = OK(FF, cF),
          rF = null === (sF = this.contentReturn) || void 0 === sF ? void 0 : sF.deref();
        return rF && oF.contains(rF) && IF.includes(rF) ? rF : null !== (AF = this.pickRegionStart(oF, LF(cF, "y", KF), IF)) && void 0 !== AF ? AF : cF
      }
      findTabContent(FF, cF, IF) {
        const KF = FF.closest(yK);
        if (!KF || !FF.matches(lK) || KF.contains(cF)) return null;
        const sF = cF.closest(yK);
        if (sF && Number(sF.dataset.padTabs) <= Number(KF.dataset.padTabs)) return null;
        const AF = OK(FF, cF);
        return IF.some((FF => AF.contains(FF) && !FF.closest(PK))) || !cF.closest(PK) ? AF : null
      }
      pickContentStart(FF, cF, IF) {
        return this.contentReturn = null, this.pickRegionStart(FF, LF(FF, "y", IF), cF)
      }
      pickReplacedContentStart(FF, cF, IF, KF) {
        if (!cF.contains(FF)) return null;
        const sF = OK(cF, FF),
          AF = IF.filter((FF => cF.contains(FF) && !sF.contains(FF) && !FF.closest(PK)));
        return 0 === AF.length ? null : (this.contentReturn = null, this.pickRegionStart(cF, LF(AF[0], "y", KF), AF))
      }
      backToStrip(FF, cF, IF) {
        if (FF.closest(yK)) return null;
        const KF = XI(IF);
        for (const sF of IF.querySelectorAll(yK)) {
          if (Number(sF.dataset.padTabs) <= 1 || sF === KF) continue;
          const AF = HK(sF, cF),
            uF = AF ? OK(FF, sF).parentElement : null;
          if (AF && uF && uF !== IF && IF.contains(uF)) return this.contentReturn = new WeakRef(FF), AF
        }
        return null
      }
      pickRegionStart(FF, cF, IF) {
        const KF = TF(cF),
          sF = FF => {
            const cF = IF.filter((cF => FF.contains(cF) && !cF.closest(yK) && dF(cF.getBoundingClientRect(), KF))),
              sF = XK(cF.map(TK));
            return sF >= 0 ? cF[sF] : null
          };
        for (const AF of (0, WF.j)(FF)) {
          const FF = sF(AF);
          if (FF) return FF
        }
        for (const AF of FF.querySelectorAll(yK)) {
          const FF = HK(AF, IF);
          if (FF) return FF
        }
        return sF(FF)
      }
    }
    const hK = "[data-pad-default-focus], .Dropdown-option.is-selected",
      mK = ".Dropdown-root.is-open > .Dropdown-menu",
      nK = "[data-pad-no-step-in]",
      ZK = "[data-pad-tabs]",
      jK = "[data-pad-press-area]",
      NK = FF => {
        let cF = FF;
        for (let IF = 0; cF && IF <= 4; IF++, cF = cF.parentElement) {
          const IF = cF.querySelector(".CircleInfo");
          if (IF) return cF === FF || cF.querySelectorAll(WF.d).length <= 1 ? IF : null;
          if (cF !== FF && cF.querySelectorAll(WF.d).length > 1) return null
        }
        return null
      },
      wK = (FF, cF, IF) => {
        (0, nF.t)(FF, cF, IF);
        const KF = null !== FF && void 0 !== FF && FF.isConnected ? NK(FF) : null,
          sF = NK(cF);
        KF !== sF && (0, nF.t)(KF, sF, sF ? (0, nF.G)(sF) : IF, {
          leaveBelow: FF,
          enterBelow: cF
        })
      },
      EK = FF => FF.getBoundingClientRect(),
      gK = (FF, cF, IF) => {
        const KF = new Set(IF);
        for (let sF = FF; sF; sF = sF === cF ? null : sF.parentElement)
          if (KF.has(sF)) return sF;
        return null
      },
      WK = (FF, cF) => !FF.root || FF.root === cF || cF.matches(mK) && FF.root.contains(cF);
    const vK = new class {
      constructor() {
        this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new cK, this.tabStripNav = new UK, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepeatKey = null, this.confirmRepeated = !1, this.confirmRepeat = (0, zF.b)(YF.B), this.dpadRepeats = new Map(YF.H.map((FF => [FF, (0, zF.b)(YF.K)]))), this.stickRepeat = new YF.d((0, zF.b)(YF.lb)), this.lastRefocusCheckMs = -1 / 0, this.enteredLayerAtMs = 0, this.lastFocusedCentre = null, this.lastActivatedKey = null, this.lastActivated = null, this.lastActivatedAtMs = -1 / 0, this.pendingFocus = null, this.tabOpenWait = null, this.retryMove = null, this.scrollRemainder = {
          x: 0,
          y: 0
        }, this.wasActive = !1, this.layerKind = null, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.listeners = new Set, this.dropdownLayers = new WeakMap, this.dropdownLayerCounter = 0
      }
      install() {
        const FF = GF.b.register({
            name: "focus",
            isActive: () => (0, QF.j)() && "focus" === DK(),
            onFrame: FF => {
              this.onFrame(FF)
            },
            onDeactivate: () => {
              this.deactivate()
            },
            wakePressActs: FF => (0, GF.f)(FF) || FF === (0, rF.g)("menuConfirm") && (0, nF.P)((0, QF.c)())
          }),
          cF = (0, IK.o)((FF => {
            const cF = (0, IK.r)(FF);
            null === FF.memoryKey && this.memory.forget(cF), cF === this.layerKey && (this.layerKey = null)
          }));
        let IF = -1 / 0;
        const KF = uF.h.onFrame((FF => {
            (0, QF.j)() || FF.timestampMs - IF < 100 || (IF = FF.timestampMs, rK())
          })),
          sF = FF => {
            FF.isTrusted && FF.target instanceof Element && uF.h.getActivePad() && this.noteChosenStop(FF.target)
          };
        return document.addEventListener("click", sF, !0), () => {
          FF(), cF(), KF(), document.removeEventListener("click", sF, !0), this.deactivate()
        }
      }
      noteChosenStop(FF) {
        var cF, IF;
        const KF = rK();
        if (!KF || !KF.root.contains(FF)) return;
        const sF = null !== (cF = null === (IF = FF.closest(".Dropdown-root")) || void 0 === IF ? void 0 : IF.querySelector(".Dropdown-control")) && void 0 !== cF ? cF : FF,
          AF = gK(sF, KF.root, this.getEnabledCandidates(KF.root));
        if (!AF) return;
        const uF = (0, IK.r)(KF.layer);
        uF === this.layerKey && KF.root === this.layerRoot || this.beginLayer(KF, uF), this.wasActive ? this.setFocus(AF, {
          scroll: !1,
          byUser: !0
        }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = AF, this.lastFocusedCentre = (0, nF.G)(AF), this.rememberFocus(AF), this.notify())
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
          this.stickRepeat.reset(), null !== (FF = this.focused) && void 0 !== FF && FF.isConnected && wK(this.focused, null, (0, nF.G)(this.focused)), this.notify()
        }
      }
      setFocus(FF) {
        var cF;
        let {
          scroll: IF = !0,
          byUser: KF = !1
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (KF && (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1), FF === this.focused) return;
        const sF = null !== (cF = this.focused) && void 0 !== cF && cF.isConnected ? this.focused : null;
        if (this.focused = FF, FF) {
          IF && (FF.classList.add(CK), FF.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: "instant"
          })), KF && ((FF, cF) => {
            const IF = cF.closest("[data-pad-friends-column]");
            IF && FF && !IF.contains(FF) && (hI = new WeakRef(FF))
          })(sF, FF);
          const cF = (0, nF.G)(FF);
          this.lastFocusedCentre = cF, this.movedInLayer && this.rememberFocus(FF), wK(sF, FF, cF), "false" === FF.getAttribute("aria-pressed") && FF.closest("[data-pad-select-on-focus]") && (0, nF.c)(FF)
        } else sF && wK(sF, null, (0, nF.G)(sF));
        this.notify()
      }
      rememberFocus(FF) {
        const cF = this.layerRoot;
        this.layerKey && cF && this.memory.remember(this.layerKey, FF, cF, (() => this.getEnabledCandidates(cF)))
      }
      noteCursorActivation(FF) {
        const cF = rK();
        if (!cF || !cF.root.contains(FF)) return;
        const IF = this.getEnabledCandidates(cF.root),
          KF = new Set(IF);
        let sF = FF;
        for (; sF && !KF.has(sF);) sF = sF === cF.root ? null : sF.parentElement;
        if (!(sF instanceof HTMLElement)) return;
        const AF = (0, IK.r)(cF.layer);
        this.memory.enter(AF), this.memory.remember(AF, sF, cF.root, (() => IF))
      }
      notePageEnteredByCursor(FF) {
        return this.memory.enter(FF)
      }
      recallStop(FF, cF) {
        return this.findRemembered(FF, cF)
      }
      focusWhenFound(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500,
          IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.pendingFocus = {
          find: FF,
          untilMs: performance.now() + cF,
          holdWhile: IF
        }
      }
      getEnabledCandidates(FF) {
        return (0, WF.f)(FF).filter((FF => !(0, WF.r)(FF)))
      }
      onFrame(FF) {
        var cF;
        const IF = rK();
        if (!IF) return;
        const KF = null !== (cF = this.findOpenDropdown(IF)) && void 0 !== cF ? cF : IF,
          sF = performance.now(),
          AF = (0, IK.r)(KF.layer);
        if (AF !== this.layerKey || KF.root !== this.layerRoot) {
          const cF = this.focused;
          if (null !== this.layerKey && KF.root === this.layerRoot && cF && (0, WF.p)(cF, KF.root)) this.continueLayer(AF, cF), this.wasActive || this.resume(KF.root, sF);
          else {
            const cF = !this.wasActive && !FF.wokeDevice,
              uF = "death" === this.layerKind || cF,
              iF = this.enterLayer(KF, AF);
            "popup" !== KF.layer.kind || KF !== IF || iF ? "menu" === KF.layer.kind && uF && "inGame" === bF.c.get("gameState") && !(0, uI.e)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = sF + xK.e) : (this.pressGuardExtends = cF, this.pressGuardUntilMs = sF + (cF ? xK.e : uF ? 500 : 250))
          }
        } else this.wasActive || this.resume(KF.root, sF);
        if (this.layerKind = KF.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), FF.wokeDevice && this.focusPointedStop(KF.root), this.validateFocus(KF, sF), sF < this.pressGuardUntilMs && this.pressGuardExtends && (FF.wasPressed((0, rF.g)("menuConfirm")) || FF.wasPressed((0, rF.g)("menuBack"))) && (this.pressGuardUntilMs = sF + xK.e), sF >= this.pressGuardUntilMs && this.handleButtons(FF, KF)) return;
        const uF = "hybrid" === tK();
        if (uF && (FF => {
            const cF = kK();
            return cF !== VK && (VK = cF, SK.lock()), SK.update(FF, (0, kF.i)().moveDeadzone)
          })(FF.leftStick)) return iF = this.getHandoff(), JK = QK(iF), zK = kK(), void GF.b.handOffHeldInput();
        var iF;
        this.handleDirections(FF, KF, sF, !uF), this.handleScroll(FF, KF)
      }
      findOpenDropdown(FF) {
        const cF = FF.root.querySelector(mK);
        if (!cF || !(0, WF.n)(cF)) return null;
        let IF = this.dropdownLayers.get(cF);
        return IF || (this.dropdownLayerCounter++, IF = {
          id: `dropdown-${this.dropdownLayerCounter}`,
          kind: FF.layer.kind,
          getRoot: () => cF,
          close: () => {
            (0, nF.n)(cF)
          },
          memoryKey: null
        }, this.dropdownLayers.set(cF, IF)), {
          layer: IF,
          root: cF,
          order: FF.order
        }
      }
      focusPointedStop(FF) {
        const cF = (0, QF.c)(),
          IF = cF ? document.elementFromPoint(cF.x, cF.y) : null;
        if (!IF || !FF.contains(IF)) return;
        const KF = gK(IF, FF, this.getEnabledCandidates(FF));
        KF && this.setFocus(KF, {
          scroll: !1,
          byUser: !0
        })
      }
      enterLayer(FF, cF) {
        const IF = this.beginLayer(FF, cF),
          KF = pK();
        return KF && WK(KF, FF.root) ? (this.takeOver(FF.root, KF, this.enteredLayerAtMs), IF) : (this.restoreLayerFocus(FF.root, IF), IF)
      }
      beginLayer(FF, cF) {
        return this.layerKey = cF, this.layerRoot = FF.root, this.lastActivatedKey = null, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoreOnFocusLoss = !1, this.retryMove = null, this.pendingFocus = null, this.confirmPressedOn = null, this.lastRefocusCheckMs = -1 / 0, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.enteredLayerAtMs = performance.now(), this.lastFocusedCentre = null, this.memory.enter(cF)
      }
      restoreLayerFocus(FF, cF) {
        const IF = cF && this.layerKey ? this.findRemembered(FF, this.layerKey) : null;
        this.restoredFromMemory = null !== IF, this.setFocus(null !== IF && void 0 !== IF ? IF : this.pickInitial(FF, {
          waitForContent: !0
        }))
      }
      continueLayer(FF, cF) {
        this.layerKey = FF;
        const IF = this.memory.enter(FF);
        this.restoreOnFocusLoss = IF, this.movedInLayer && !IF && this.rememberFocus(cF)
      }
      resume(FF, cF) {
        var IF;
        const KF = pK();
        KF && WK(KF, FF) ? this.takeOver(FF, KF, cF) : null !== (IF = this.focused) && void 0 !== IF && IF.isConnected && wK(null, this.focused, (0, nF.G)(this.focused))
      }
      pickPreferred(FF) {
        var cF;
        return null !== (cF = this.layerKey ? this.findRemembered(FF, this.layerKey) : null) && void 0 !== cF ? cF : this.pickInitial(FF, {
          waitForContent: !0
        })
      }
      findRemembered(FF, cF) {
        return this.memory.has(cF) ? this.memory.recall(cF, this.getEnabledCandidates(FF)) : null
      }
      getHandoff() {
        var FF, cF, IF;
        const KF = null !== (FF = this.focused) && void 0 !== FF && FF.isConnected ? this.focused : null,
          sF = null !== (cF = this.layerRoot) && void 0 !== cF && cF.isConnected ? this.layerRoot : null;
        return {
          point: KF ? (0, nF.G)(KF) : null !== (IF = this.lastFocusedCentre) && void 0 !== IF ? IF : this.getLayerStartPoint(sF),
          element: KF,
          direction: null
        }
      }
      getLayerStartPoint(FF) {
        if (!FF) return {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2
        };
        const cF = this.pickInitial(FF, {
          includeDisabled: !0
        });
        return (0, nF.G)(null !== cF && void 0 !== cF ? cF : FF)
      }
      takeOver(FF, cF, IF) {
        const {
          element: KF,
          direction: sF,
          point: AF
        } = cF, uF = KF instanceof HTMLElement && (0, WF.p)(KF, FF) ? KF : null;
        if (!sF) {
          const cF = this.focused;
          return uF ? this.setFocus(uF, {
            scroll: !1,
            byUser: !0
          }) : this.focusNearest(FF, AF), void(this.focused && this.focused === cF && this.focused.isConnected && wK(null, this.focused, (0, nF.G)(this.focused)))
        }
        if (this.dpadRepeats.get(sF).update(!0, IF), uF) return this.setFocus(uF, {
          scroll: !1,
          byUser: !0
        }), void this.move(FF, sF, IF, !0);
        const iF = this.getEnabledCandidates(FF),
          bF = iF.map(EK),
          oF = VI(new DOMRect(AF.x, AF.y, 0, 0), bF, sF),
          rF = oF >= 0 ? oF : MI(AF, bF);
        this.setFocus(rF >= 0 ? iF[rF] : this.pickInitial(FF), {
          byUser: !0
        })
      }
      focusNearest(FF, cF) {
        const IF = this.getEnabledCandidates(FF),
          KF = MI(cF, IF.map(EK));
        this.setFocus(KF >= 0 ? IF[KF] : this.pickInitial(FF), {
          byUser: !0
        })
      }
      pickDefault(FF) {
        let {
          includeDisabled: cF = !1,
          exclude: IF = null
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const KF = [...FF.querySelectorAll(hK)].filter((KF => (null === IF || void 0 === IF || !IF.has(KF)) && (cF ? (0, WF.t)(KF, FF) : (0, WF.p)(KF, FF)))),
          sF = XK(KF.map(TK));
        return sF >= 0 ? KF[sF] : null
      }
      pickNewAreaStart(FF, cF) {
        const IF = [...FF.querySelectorAll(jK)].filter(WF.n);
        for (const KF of [...(0, WF.j)(FF), ...IF]) {
          if (cF.has(KF)) continue;
          const FF = this.getEnabledCandidates(KF),
            IF = XK(FF.map(TK));
          if (IF >= 0) return FF[IF]
        }
        return null
      }
      pickInitial(FF) {
        let {
          includeDisabled: cF = !1,
          waitForContent: IF = !1,
          enteredAtMs: KF = this.enteredLayerAtMs
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const sF = this.pickDefault(FF, {
          includeDisabled: cF
        });
        if (sF) return sF;
        const AF = FF => cF ? (0, WF.f)(FF) : this.getEnabledCandidates(FF);
        let uF = [];
        for (const kF of (0, WF.j)(FF))
          if (uF = AF(kF), uF.length > 0) break;
        if (0 === uF.length) {
          if (IF && performance.now() - KF < 1e4 && (0, WF.m)(FF)) return null;
          uF = AF(FF)
        }
        const iF = uF.map(EK),
          bF = TF(null),
          oF = uF.filter(((FF, cF) => dF(iF[cF], bF))),
          rF = oF.length > 0 ? oF : uF,
          GF = XK(rF.map(TK));
        return GF >= 0 ? rF[GF] : null
      }
      validateFocus(FF, cF) {
        if (this.pendingFocus) {
          var IF, KF;
          const sF = this.pendingFocus.find();
          if (sF && (0, WF.p)(sF, FF.root)) return this.pendingFocus = null, void this.setFocus(sF, {
            byUser: !0
          });
          cF > this.pendingFocus.untilMs && (null === (IF = (KF = this.pendingFocus).holdWhile) || void 0 === IF || !IF.call(KF)) && (this.pendingFocus = null)
        }
        const sF = this.focused,
          AF = !!sF && (0, WF.p)(sF, FF.root);
        if (!(!AF && sF && sF === this.lastActivated && cF - this.lastActivatedAtMs < 5e3 && FF.root.contains(sF) && (0, WF.n)(sF) && (0, WF.r)(sF))) {
          if (!AF && this.restoreOnFocusLoss && this.layerKey) return this.restoreOnFocusLoss = !1, this.movedInLayer = !1, this.scrolledInLayer = !1, this.enteredLayerAtMs = cF, void this.restoreLayerFocus(FF.root, !0);
          if ((!AF || !this.movedInLayer && !this.scrolledInLayer) && !(cF - this.lastRefocusCheckMs < (AF ? 200 : 50)))
            if (this.lastRefocusCheckMs = cF, AF) {
              const IF = cF - this.enteredLayerAtMs < 15e3 ? this.pickPreferred(FF.root) : null,
                KF = null !== IF && void 0 !== IF ? IF : this.restoredFromMemory ? null : this.pickDefault(FF.root);
              KF && KF !== sF && this.setFocus(KF)
            } else {
              if (this.lastFocusedCentre && this.movedInLayer) {
                const cF = this.pendingFocus;
                return this.focusNearest(FF.root, this.lastFocusedCentre), void(this.pendingFocus = cF)
              }
              this.setFocus(this.pickPreferred(FF.root))
            }
        }
      }
      handleButtons(FF, cF) {
        if (FF.wasPressed((0, rF.g)("menuToggleCursor"))) return RK(this.getHandoff()), !0;
        if (FF.wasPressed((0, rF.g)("menuBack"))) {
          const FF = (0, nF.n)(cF.root);
          return FF ? this.setFocus(FF, {
            byUser: !0
          }) : mI(this, cF.root) || ((0, nF.g)(cF.root) ? this.returnToOpener(cF.root) : this.backToStrip(cF.root) || GK()), !0
        }
        const IF = (0, rF.g)("menuConfirm");
        var KF, sF;
        FF.wasPressed(IF) && (this.confirmPressedOn = this.focused, this.confirmRepeatKey = null !== (KF = null === (sF = this.focused) || void 0 === sF ? void 0 : sF.getAttribute("data-pad-repeat")) && void 0 !== KF ? KF : null, this.confirmRepeated = FF.wokeDevice, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now()));
        if (FF.wasReleased(IF)) {
          const FF = this.confirmPressedOn;
          if (this.confirmPressedOn = null, FF && !this.confirmRepeated && FF === this.focused && FF.isConnected && !(0, WF.r)(FF)) {
            const IF = FF.matches("[data-pad-tab]") ? FF.closest(ZK) : null;
            IF ? this.enterTab(FF, IF, cF.root, performance.now()) : this.activate(FF)
          }
          return !0
        }
        return this.repeatConfirm(FF, IF), vI(this, FF, cF)
      }
      repeatConfirm(FF, cF) {
        const IF = this.confirmPressedOn;
        IF && null !== this.confirmRepeatKey && FF.isHeld(cF) && (IF === this.focused && IF.isConnected && !(0, WF.r)(IF) && IF.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? IF.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.confirmRepeated = !0, this.activate(IF)) : this.confirmRepeatKey = null)
      }
      backToStrip(FF) {
        const cF = this.focused;
        if (!(0, kF.i)().menuBackToCategories) return !1;
        const IF = null !== cF && void 0 !== cF && cF.isConnected ? this.tabStripNav.backToStrip(cF, this.getEnabledCandidates(FF), FF) : null;
        return IF && this.setFocus(IF, {
          byUser: !0
        }), null !== IF
      }
      returnToOpener(FF) {
        const cF = this.lastActivatedKey;
        cF && (this.lastActivatedKey = null, this.focusWhenFound((() => {
          var IF;
          return null !== (IF = this.getEnabledCandidates(FF).find((FF => (0, nF.J)(FF) === cF))) && void 0 !== IF ? IF : null
        })))
      }
      activate(FF) {
        var cF;
        if ((0, aK.c)(FF) || (0, nF.L)(FF)) return;
        this.lastActivatedKey = null !== (cF = (0, nF.J)(FF)) && void 0 !== cF ? cF : this.lastActivatedKey, this.lastActivated = FF, this.lastActivatedAtMs = performance.now(), this.rememberFocus(FF);
        const IF = this.layerRoot;
        if (IF) {
          const cF = new Set(IF.querySelectorAll(hK)),
            KF = new Set(IF.querySelectorAll(`[data-pad-initial-area], ${jK}`)),
            sF = this.lastActivatedAtMs;
          this.focusWhenFound((() => {
            var sF;
            return (0, WF.p)(FF, IF) ? null : null !== (sF = this.pickDefault(IF, {
              exclude: cF
            })) && void 0 !== sF ? sF : this.pickNewAreaStart(IF, KF)
          }), 5e3, (() => FF.isConnected && (0, WF.r)(FF) && performance.now() - sF < 6e4))
        }(0, nF.c)(FF), (0, nF.k)(FF)
      }
      handleDirections(FF, cF, IF, KF) {
        const sF = aI(cF.layer.kind) ? (0, rF.g)("chat") : null;
        for (const iF of YF.H) {
          this.dpadRepeats.get(iF).update(FF.isHeld(iF), IF) && (iF !== sF || FF.wasPressed(iF)) && this.move(cF.root, iF, IF, !0)
        }
        const AF = KF ? (0, YF.n)(FF.leftStick, (0, kF.i)().moveDeadzone) : {
            x: 0,
            y: 0
          },
          uF = this.stickRepeat.update((0, YF.pb)(AF), IF);
        if (uF && this.move(cF.root, uF, IF, !0), this.retryMove && IF >= this.retryMove.atMs) {
          const {
            direction: FF
          } = this.retryMove;
          this.retryMove = null, this.move(cF.root, FF, IF, !1)
        }
      }
      move(FF, cF, IF, KF) {
        var sF;
        let AF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.pendingFocus && this.pendingFocus === (null === (sF = this.tabOpenWait) || void 0 === sF ? void 0 : sF.wait) && cF === this.tabOpenWait.direction) return;
        this.pendingFocus = null;
        const uF = this.focused;
        if (!uF || !uF.isConnected) {
          const cF = this.pickInitial(FF);
          return void(cF && this.setFocus(cF, {
            byUser: !0
          }))
        }
        const iF = "Left" === cF || "Right" === cF,
          bF = iF ? (0, aK.c)(uF) : null;
        if (bF) return void bF.adjust("Left" === cF ? -1 : 1);
        const oF = FF => null !== FF.closest("[data-pad-friends-column]"),
          rF = oF(uF),
          GF = EK(uF),
          kF = iF || uF.closest(ZK) ? null : (FF => {
            const cF = new Map;
            return IF => {
              const KF = IF.closest(ZK);
              if (!KF) return !1;
              let sF = cF.get(KF);
              if (void 0 === sF) {
                const IF = EK(KF);
                sF = SI(FF, IF) && (IF.right <= FF.left || IF.left >= FF.right), cF.set(KF, sF)
              }
              return sF
            }
          })(GF),
          QF = null !== uF.closest(nK),
          YF = this.getEnabledCandidates(FF).filter((FF => FF !== uF && (iF || oF(FF) === rF) && !(null !== kF && void 0 !== kF && kF(FF)) && (QF || !FF.closest(nK)))),
          zF = YF.map(EK),
          BF = LF(uF, "y", FF),
          JF = TF(BF);
        if (!AF && !dF(GF, JF)) {
          const FF = YF.filter(((FF, cF) => dF(zF[cF], JF)));
          if (FF.length > 0) {
            const cF = {
              x: JF.left + JF.width / 2,
              y: JF.top + JF.height / 2
            };
            return void this.setFocus(FF[MI(cF, FF.map(EK))], {
              byUser: !0
            })
          }
        }
        const SF = iF ? ((FF, cF, IF) => {
            const KF = EK(FF),
              sF = FF.closest(ZK),
              AF = sF ? EK(sF) : null;
            return cF.map(((cF, uF) => {
              const iF = IF[uF];
              if (iF.bottom > KF.top && iF.top < KF.bottom) return !0;
              const bF = cF.closest(ZK);
              if (sF && AF) return bF !== sF && (null !== bF || iF.bottom <= AF.top || iF.top >= AF.bottom);
              if (bF) return !SI(KF, EK(bF));
              let oF = FF;
              for (let IF = FF.parentElement; IF && !IF.contains(cF); IF = IF.parentElement) oF = IF;
              const rF = EK(oF);
              return iF.right > rF.left && iF.left < rF.right
            }))
          })(uF, YF, zF) : void 0,
          VF = iF && !uF.closest(ZK) ? (FF => FF.map((FF => !FF.closest(PK))))(YF) : void 0,
          tF = ((FF, cF) => {
            const IF = [];
            for (let sF = FF; sF; sF = sF.parentElement) IF.push(sF);
            const KF = new Map;
            return IF.forEach(((FF, cF) => {
              KF.set(FF, IF.length - 1 - cF)
            })), cF.map((FF => {
              for (let cF = FF; cF; cF = cF.parentElement) {
                const FF = KF.get(cF);
                if (void 0 !== FF) return FF
              }
              return -1
            }))
          })(uF, YF),
          RF = iF ? "x" : "y",
          pF = LF(uF, RF, FF);
        let fF = VI(GF, zF, cF, tF, SF, VF);
        if (fF >= 0 && pF && !pF.contains(YF[fF])) {
          const FF = YF.flatMap(((FF, cF) => pF.contains(FF) ? [cF] : [])),
            IF = cF => cF && FF.map((FF => cF[FF])),
            KF = VI(GF, FF.map((FF => zF[FF])), cF, FF.map((FF => tF[FF])), IF(SF), IF(VF));
          fF = KF >= 0 ? FF[KF] : fF
        }
        if (fF >= 0) return void this.moveTo(uF, YF[fF], YF, FF, cF, AF);
        if (!KF) return;
        const MF = "Right" === cF || "Down" === cF ? 1 : -1;
        if (pF && qF(pF, RF, MF)) {
          const FF = "y" === RF ? pF.clientHeight : pF.clientWidth;
          PF(pF, RF, MF * FF * .5), this.retryMove = {
            direction: cF,
            atMs: IF + 80
          }
        }
      }
      moveTo(FF, cF, IF, KF, sF, AF) {
        const uF = this.tabStripNav.findTabContent(FF, cF, IF);
        uF && "true" !== FF.dataset.padSelected ? this.openTab(FF, uF, KF, sF) : AF && !uF || this.setFocus(this.tabStripNav.redirect(FF, cF, IF, KF), {
          byUser: !0
        })
      }
      openTab(FF, cF, IF, KF) {
        const sF = cF.parentElement;
        (0, nF.c)(FF), this.focusWhenFound((() => "true" !== FF.dataset.padSelected ? null : cF.isConnected ? this.tabStripNav.pickContentStart(cF, this.getEnabledCandidates(IF), IF) : sF ? this.tabStripNav.pickReplacedContentStart(FF, sF, this.getEnabledCandidates(IF), IF) : null), 3e3), this.tabOpenWait = {
          wait: this.pendingFocus,
          direction: KF
        }
      }
      enterTab(FF, cF, IF, KF) {
        this.move(IF, (FF => {
          const cF = [...FF.querySelectorAll(lK)].filter((cF => cF.closest(yK) === FF));
          if (cF.length >= 2) {
            const FF = cF[0].getBoundingClientRect(),
              IF = cF[1].getBoundingClientRect();
            return Math.abs(IF.top - FF.top) > Math.abs(IF.left - FF.left) ? "Right" : "Down"
          }
          const IF = FF.getBoundingClientRect();
          return IF.height > IF.width ? "Right" : "Down"
        })(cF), KF, !1, !0), this.focused !== FF || this.pendingFocus || this.activate(FF)
      }
      handleScroll(FF, cF) {
        const IF = (0, YF.n)(FF.rightStick, .2);
        if (0 === IF.x && 0 === IF.y) return void(this.scrollRemainder = {
          x: 0,
          y: 0
        });
        const KF = FF.dtMs / 1e3;
        for (const AF of ["x", "y"]) {
          var sF;
          const FF = IF[AF];
          if (0 === FF) continue;
          const uF = null !== (sF = LF(this.focused, AF, cF.root)) && void 0 !== sF ? sF : xF(cF.root, AF);
          if (!uF) continue;
          const iF = Math.sign(FF) * FF * FF * 1500 * KF + this.scrollRemainder[AF],
            bF = Math.trunc(iF);
          this.scrollRemainder[AF] = iF - bF, 0 !== bF && (PF(uF, AF, bF), this.scrolledInLayer = !0)
        }
      }
    };
    var Fs = IF(10221);
    var cs = IF(10711);
    const Is = {
        duration: 80,
        strongMagnitude: .2,
        weakMagnitude: .2,
        needsPadInUse: !1
      },
      Ks = {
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
          ...Is,
          minIntervalMs: 1e3
        },
        preview: {
          ...Is,
          minIntervalMs: 0
        }
      };
    const ss = new class {
        constructor(FF) {
          this.deps = FF, this.lastPlayedMs = {}, this.loggedFailure = !1, this.logFailure = FF => {
            this.loggedFailure || (this.loggedFailure = !0, console.warn("Controller vibration failed; further failures are not logged.", FF))
          }
        }
        play(FF, cF) {
          const IF = Ks[FF];
          if (!this.deps.isVibrationOn() || IF.needsPadInUse && !this.deps.isPadInUse()) return !1;
          const KF = this.lastPlayedMs[FF];
          if (void 0 !== KF && cF - KF < IF.minIntervalMs) return !1;
          const sF = this.deps.getActuator();
          if (!sF) return !1;
          this.lastPlayedMs[FF] = cF;
          const {
            duration: AF,
            strongMagnitude: uF,
            weakMagnitude: iF
          } = IF;
          try {
            sF.playEffect("dual-rumble", {
              duration: AF,
              strongMagnitude: uF,
              weakMagnitude: iF
            }).catch(this.logFailure)
          } catch (bF) {
            this.logFailure(bF)
          }
          return !0
        }
      }({
        getActuator: () => (FF => {
          const cF = null === FF || void 0 === FF ? void 0 : FF.vibrationActuator;
          return "function" === typeof(null === cF || void 0 === cF ? void 0 : cF.playEffect) ? cF : null
        })(uF.h.getActiveGamepad()),
        isVibrationOn: () => (0, kF.i)().vibration,
        isPadInUse: QF.j
      }),
      As = FF => {
        ss.play(FF, performance.now())
      };
    var us = IF(10230),
      is = IF(4580),
      bs = IF(785),
      os = IF(49),
      rs = IF(1048);
    class Gs {
      constructor(FF) {
        this.deps = FF
      }
      check() {
        let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const cF = this.deps.isPadActive() ? this.deps.getPadFamily() : null;
        if (!cF) return "skipped";
        const IF = FF ? this.deps.getVisitId() : this.deps.peekVisitId();
        return null === IF || this.deps.readReportedVisitId() === IF ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(IF), this.deps.MG(cF, this.deps.getInputType()), "reported") : "notReady"
      }
    }
    const ks = "controllerUsageReportedVisit";
    var Qs = IF(1590),
      Ys = IF(2029),
      zs = IF(1032),
      Bs = IF(1710),
      Ss = IF(1442);
    const Vs = FF => ({
        translationKey: `controller:${FF}`
      }),
      ts = {
        A: "A",
        B: "B",
        X: "X",
        Y: "Y",
        LB: "LB",
        RB: "RB",
        LT: "LT",
        RT: "RT",
        View: Vs("padButtonView"),
        Menu: Vs("padButtonMenu"),
        LS: "L3",
        RS: "R3",
        Up: Vs("padButtonDpadUp"),
        Down: Vs("padButtonDpadDown"),
        Left: Vs("padButtonDpadLeft"),
        Right: Vs("padButtonDpadRight"),
        Home: Vs("padButtonHome"),
        LeftStick: Vs("padButtonLeftStick"),
        RightStick: Vs("padButtonRightStick")
      },
      Rs = {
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
          View: Vs("padButtonCreate"),
          Menu: Vs("padButtonOptions")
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
      ps = (FF, cF) => {
        var IF;
        const KF = null !== (IF = Rs[FF][cF]) && void 0 !== IF ? IF : ts[cF];
        return "string" === typeof KF ? KF : (0, sF.x)(Ss.h.get().getCurrentLanguageCode(), KF.translationKey)
      },
      fs = FF => {
        let {
          glyph: cF,
          family: IF,
          className: KF
        } = FF;
        const sF = (0, QF.B)(),
          AF = null !== IF && void 0 !== IF ? IF : sF,
          uF = (0, us.h)(AF, cF);
        return (0, HF.jsx)("span", {
          className: lF()("ControllerGlyph", KF),
          role: "img",
          "aria-label": ps(AF, cF),
          style: {
            "--pad-glyph-mask": `url(${uF})`,
            "--pad-glyph-aspect": (0, us.e)(AF, cF)
          }
        })
      };
    var Ms = IF(2249);
    const es = FF => {
      let {
        action: cF
      } = FF;
      const {
        t: IF
      } = (0, sF.F)();
      switch (cF.kind) {
        case "reload":
          return (0, HF.jsx)("span", {
            children: IF("controller:gameplayReload")
          });
        case "specialAction":
          return null;
        case "customButton":
          return (0, HF.jsx)(Ms.d, {
            text: cF.description ? [{
              icon: cF.icon
            }, ` ${cF.description}`] : [{
              icon: cF.icon
            }]
          });
        case "touchButton":
          return (0, HF.jsx)(Ms.d, {
            text: cF.label
          })
      }
    };
    var Ds = IF(10720);
    const Ls = FF => {
      let {
        hold: cF
      } = FF;
      return (0, HF.jsx)("div", {
        className: "DropStackFillTrack",
        style: {
          "--pad-drop-stack-hold": `${cF.holdMs}ms`
        },
        children: (0, HF.jsx)("div", {
          className: "DropStackFillBar"
        })
      }, cF.id)
    };
    var Cs = IF(10742),
      xs = IF(10749),
      as = IF(10752),
      qs = IF(10739);
    const Ps = () => {
        const {
          gameState: FF
        } = (0, bF.n)(["gameState"]), cF = (0, QF.A)(), [KF, sF] = (0, XF.useState)(!1), [AF, uF] = (0, XF.useState)(!1);
        return (0, XF.useEffect)((() => {
          "inGame" === FF && sF(!0)
        }), [FF]), (0, XF.useEffect)((() => {
          if (!KF) return;
          let FF = null,
            cF = !1;
          return (zs.D ? Promise.all([IF.e(92), IF.e(116), IF.e(333), IF.e(334), IF.e(284), IF.e(226), IF.e(115)]).then((() => IF(44e3))).then((FF => FF.startWasmPadGameplay)) : Promise.all([IF.e(92), IF.e(291), IF.e(290), IF.e(123), IF.e(96), IF.e(93), IF.e(97), IF.e(94), IF.e(95), IF.e(219), IF.e(287), IF.e(99), IF.e(116), IF.e(280), IF.e(142), IF.e(122), IF.e(293), IF.e(224), IF.e(140), IF.e(113), IF.e(98), IF.e(188), IF.e(189), IF.e(284), IF.e(223)]).then((() => IF(44105))).then((FF => FF.startPadGameplay))).then((IF => {
            cF || (FF = IF())
          })).catch((FF => {
            console.error("Pad gameplay failed to load", FF), cF || uF(!0)
          })), () => {
            var IF;
            cF = !0, null === (IF = FF) || void 0 === IF || IF()
          }
        }), [KF]), (0, XF.useEffect)((() => {
          AF && cF && (uF(!1), Qs.NotificationProvider.showPromptPopup({
            title: "controller:gameplayLoadFailedTitle",
            subtitle: "controller:gameplayLoadFailedSubtitle",
            confirmText: "settingsMenu:reloadPagePopupConfirm",
            confirmTooltip: "",
            cancelText: "general:cancel",
            cancelTooltip: ""
          }).getResult().then((FF => {
            !0 === FF && (0, Ys.reloadBloxd)()
          })))
        }), [AF, cF]), (0, HF.jsxs)(HF.Fragment, {
          children: [(0, HF.jsx)(Ts, {}), (0, HF.jsx)(ds, {}), (0, HF.jsx)(Xs, {})]
        })
      },
      Ts = () => {
        const {
          t: FF
        } = (0, sF.F)(), cF = (0, QF.A)(), {
          gameState: IF,
          isUiHidden: KF
        } = (0, bF.n)(["gameState", "isUiHidden"]), {
          hideButtonHints: AF
        } = (0, kF.l)(), uF = (0, Ds.j)(), iF = (0, Ds.n)(), [oF, GF] = (0, XF.useState)(as.d);
        return (0, Bs.e)(qs.m, GF), !cF || AF || KF || "inGame" !== IF || !uF && !oF ? null : (0, HF.jsxs)("div", {
          className: "PadActionHint SmallTextBold",
          children: [uF && (0, HF.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, HF.jsx)(fs, {
              glyph: (0, rF.g)("actionButton")
            }), (0, HF.jsx)(es, {
              action: uF
            }), iF && (0, HF.jsx)("span", {
              className: "PadActionHintMore",
              children: FF("controller:gameplayActionWheelHint")
            })]
          }), oF && (0, HF.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, HF.jsx)(fs, {
              glyph: (0, rF.g)("pickBlock")
            }), (0, HF.jsx)("span", {
              children: FF("controller:gameplayPickBlock")
            })]
          })]
        })
      },
      ds = () => {
        const {
          t: FF
        } = (0, sF.F)(), cF = (0, QF.A)(), {
          gameState: IF,
          isUiHidden: KF
        } = (0, bF.n)(["gameState", "isUiHidden"]), [AF, uF] = (0, XF.useState)(Cs.c);
        return (0, Bs.e)(qs.l, uF), cF && !KF && "inGame" === IF && AF ? (0, HF.jsxs)("div", {
          className: "PadDropStackFill SmallTextBold",
          children: [(0, HF.jsx)("span", {
            children: FF("controller:gameplayDropStack")
          }), (0, HF.jsx)(Ls, {
            hold: AF
          })]
        }) : null
      },
      Xs = () => {
        const {
          t: FF
        } = (0, sF.F)(), cF = (0, QF.A)(), {
          gameState: IF,
          isUiHidden: KF
        } = (0, bF.n)(["gameState", "isUiHidden"]), {
          hideButtonHints: AF
        } = (0, kF.l)(), [uF, iF] = (0, XF.useState)(xs.c);
        return (0, Bs.e)(qs.i, iF), cF && !KF && "inGame" === IF && uF ? (0, HF.jsxs)("div", {
          className: "PadAttackLatchedHint SmallTextBold",
          children: [!AF && (0, HF.jsx)(fs, {
            glyph: (0, rF.g)("attack")
          }), (0, HF.jsx)("span", {
            children: FF("controller:gameplayAttackLatched")
          })]
        }) : null
      };
    var ys = IF(10760),
      ls = IF(2331),
      Hs = IF(3761),
      Os = IF(10206);
    const Us = FF => FF && !(0, ys.b)(ls.b.get("shopInfo")),
      hs = () => {
        const FF = "inGame" === (0, bF.n)(["gameState"]).gameState;
        return (0, Hs.d)("shopInfo", (() => {
          (0, Os.i)(Us(FF))
        })), (0, XF.useEffect)((() => {
          (0, Os.i)(Us(FF))
        }), [FF]), null
      },
      ms = () => {
        const {
          t: FF
        } = (0, sF.F)(), {
          hideButtonHints: cF
        } = (0, kF.l)();
        (0, QF.B)();
        const IF = (0, lc.j)();
        return (0, XF.useEffect)((() => (() => {
          const FF = GF.b.register({
              name: "inventory",
              isActive: sI.isActive,
              onFrame: sI.onFrame,
              onDeactivate: sI.onDeactivate,
              wakePressActs: sI.wakePressActs
            }),
            cF = FF => {
              sI.noteRealPointer(FF), sI.shouldBlockRealPointer(FF) && FF.stopPropagation()
            };
          for (const uF of AI) window.addEventListener(uF, cF, !0);
          const IF = (0, gF.n)((() => {
              "inventory" !== GF.b.getActiveConsumerName() && sI.forgetSurface()
            })),
            KF = FF => {
              const cF = FF.target;
              (0, QF.j)() && (0, NF.g)(cF) && cF.closest(Rc) && (0, gF.m)() && (0, gF.t)(cF)
            };
          document.addEventListener("focusout", KF, !0);
          const {
            invalidate: sF,
            onScroll: AF
          } = sI.targets;
          return document.addEventListener("scroll", AF, !0), window.addEventListener("resize", sF), () => {
            FF(), IF();
            for (const FF of AI) window.removeEventListener(FF, cF, !0);
            document.removeEventListener("scroll", AF, !0), document.removeEventListener("focusout", KF, !0), window.removeEventListener("resize", sF), sI.targets.disconnect()
          }
        })()), []), (0, HF.jsxs)(HF.Fragment, {
          children: [(0, HF.jsx)(mF, {
            placer: sI.ring,
            className: "InventorySlotCursorRing"
          }), IF.showing && !cF && (0, HF.jsx)("div", {
            className: "InventorySlotCursorHints SmallTextBold",
            children: EF(IF).map((cF => {
              let {
                actions: KF,
                labelKey: sF
              } = cF;
              return (0, HF.jsxs)("div", {
                className: "InventorySlotCursorHint",
                children: [KF.map((FF => (0, HF.jsx)(fs, {
                  glyph: (0, rF.g)(FF)
                }, FF))), (0, HF.jsx)("span", {
                  children: FF(`controller:${sF}`)
                }), "inventoryDrop" === sF && IF.dropStackHold && (0, HF.jsx)(Ls, {
                  hold: IF.dropStackHold
                })]
              }, sF)
            }))
          })]
        })
      },
      ns = [{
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
      Zs = FF => Array.from(FF).map((FF => ({
        type: "char",
        char: FF,
        width: 1
      }))),
      Ns = function(FF) {
        return {
          type: "command",
          command: FF,
          width: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1
        }
      },
      ws = [Ns("page", 2), Ns("otherPage"), Ns("caretLeft"), Ns("space", 3), Ns("caretRight"), Ns("close", 1.5), Ns("submit", 1.5)],
      Es = [Ns("page", 2), Ns("otherPage"), Ns("caretLeft"), Ns("space", 2), Ns("caretRight"), Ns("newline"), Ns("close", 1.5), Ns("submit", 1.5)],
      gs = [
        [...Zs("1234567890"), Ns("backspace")], Zs("qwertyuiop/"), Zs("asdfghjkl'?"), [Ns("shift", 2), ...Zs("zxcvbnm,.")]
      ],
      Ws = [
        [...Zs("1234567890"), Ns("backspace")], Zs("!@#$%^&*()/"), Zs('-_=+[]{};:"'), Zs("~`|\\<>'\u20ac\xa3,.")
      ],
      vs = {
        letters: gs,
        accents: [
          [...Zs("1234567890"), Ns("backspace")], Zs("\xe1\xe9\xed\xf3\xfa\xe0\xe8\xec\xf2\xf9\xf1"), Zs("\xe2\xea\xee\xf4\xfb\xe4\xeb\xef\xf6\xfc\xe7"), [Ns("shift", 2), ...Zs("\xe3\xf5\xdf\u0153\u011f\u015f\u0131\xbf\xa1")]
        ],
        symbols: Ws
      },
      FA = new Set(["de", "es", "fr", "it", "nl", "pt", "pt-BR", "tr", "vi"]),
      cA = (FF, cF) => "letters" === FF ? cF ? {
        page: "accents",
        otherPage: "symbols"
      } : {
        page: "symbols",
        otherPage: "accents"
      } : {
        page: "letters",
        otherPage: "accents" === FF ? "symbols" : "accents"
      },
      IA = function(FF, cF) {
        const IF = ((FF, cF) => [...vs[FF], cF ? Es : ws])(FF, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
        if (0 === cF) return IF;
        const KF = Math.min(2, KA(IF[0]) / cF);
        return [Array.from({
          length: cF
        }, ((FF, cF) => ({
          type: "phrase",
          phraseIndex: cF,
          width: KF
        }))), ...IF]
      },
      KA = FF => FF.reduce(((FF, cF) => FF + cF.width), 0),
      sA = FF => Math.max(...FF.map(KA)),
      AA = (FF, cF) => {
        const IF = FF[cF.row];
        let KF = (sA(FF) - KA(IF)) / 2;
        for (let sF = 0; sF < cF.col; sF++) KF += IF[sF].width;
        return KF + IF[cF.col].width / 2
      },
      uA = (FF, cF, IF) => {
        let KF = 0,
          sF = 1 / 0;
        for (let AF = 0; AF < FF[cF].length; AF++) {
          const uF = Math.abs(AA(FF, {
            row: cF,
            col: AF
          }) - IF);
          uF < sF - 1e-9 && (KF = AF, sF = uF)
        }
        return KF
      },
      iA = (FF, cF) => {
        const IF = Math.max(0, Math.min(FF.length - 1, cF.row));
        return {
          row: IF,
          col: Math.max(0, Math.min(FF[IF].length - 1, cF.col))
        }
      },
      bA = (FF, cF, IF) => "once" === FF && cF - IF <= 400 ? "caps" : "off" === FF ? "once" : "off",
      oA = (FF, cF) => "once" === FF && (FF => FF.toLowerCase() !== FF.toUpperCase())(cF) ? "off" : FF,
      rA = (FF, cF, IF) => {
        if ("symbols" === cF || "off" === IF) return FF;
        const KF = FF.toUpperCase();
        return 1 === KF.length ? KF : FF
      };
    var GA = IF(10635),
      kA = IF(10772);
    const QA = {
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
      YA = ["ui", "nameTag"],
      zA = FF => {
        const cF = FF.target instanceof HTMLTextAreaElement && !YA.includes(FF.kind);
        return IA(FF.page, "chat" === FF.kind ? kA.d.length : 0, cF)
      },
      BA = FF => {
        const cF = FF.getBoundingClientRect(),
          IF = window.innerHeight,
          KF = cF.top + cF.height / 2 < IF / 2 ? "bottom" : "top",
          sF = "bottom" === KF ? IF - cF.bottom - 6 : cF.top - 6;
        return {
          placement: KF,
          maxHeightPx: Math.min(.46 * IF, Math.max(.3 * IF, sF))
        }
      },
      JA = FF => {
        (0, LI.g)(FF) ? (0, LI.b)().close(): (vK.noteChosenStop(FF), FF.blur())
      };
    class SA {
      constructor(FF) {
        this.host = FF, this.lastShiftPressMs = -1 / 0, this.phraseTexts = [], this.phrasesFill = !1
      }
      setPhraseRow(FF, cF) {
        this.phraseTexts = FF, this.phrasesFill = cF
      }
      pressKey(FF) {
        const cF = this.host.getState(),
          IF = zA(cF),
          KF = IF[FF.row][FF.col];
        this.host.setState({
          ...cF,
          focus: FF,
          preferredX: AA(IF, FF)
        }), "char" === KF.type ? this.typeChar(KF.char) : "command" === KF.type ? this.runCommand(KF.command) : this.sendPhrase(KF.phraseIndex)
      }
      runCommand(FF) {
        const cF = this.host.getState();
        switch (FF) {
          case "backspace":
            (0, NF.b)(cF.target);
            break;
          case "space":
            (0, NF.f)(cF.target, " ");
            break;
          case "newline":
            (0, NF.f)(cF.target, "\n");
            break;
          case "caretLeft":
            (0, NF.h)(cF.target, -1);
            break;
          case "caretRight":
            (0, NF.h)(cF.target, 1);
            break;
          case "shift": {
            const FF = performance.now();
            this.host.setState({
              ...cF,
              shift: bA(cF.shift, FF, this.lastShiftPressMs)
            }), this.lastShiftPressMs = FF;
            break
          }
          case "page":
          case "otherPage": {
            const IF = cA(cF.page, cF.accentsFirst)[FF];
            this.host.setState({
              ...cF,
              page: IF,
              focus: iA(zA({
                ...cF,
                page: IF
              }), cF.focus)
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
            (0, LI.g)(cF.target) && (0, LI.b)().selectNextChannel()
        }
      }
      submit() {
        var FF, cF;
        const {
          target: IF
        } = this.host.getState();
        this.host.hide(), (0, LI.g)(IF) ? (0, LI.b)().submit() : (vK.noteChosenStop(IF), null === (FF = (cF = (0, LI.d)(IF)).submit) || void 0 === FF || FF.call(cF), document.activeElement === IF && IF.blur())
      }
      close() {
        const {
          target: FF
        } = this.host.getState();
        this.host.hide(), JA(FF)
      }
      typeChar(FF) {
        const {
          target: cF,
          page: IF,
          shift: KF
        } = this.host.getState();
        (0, NF.f)(cF, rA(FF, IF, KF)), this.host.setState({
          ...this.host.getState(),
          shift: oA(KF, FF)
        })
      }
      sendPhrase(FF) {
        if (this.phrasesFill) {
          const {
            target: cF
          } = this.host.getState(), IF = this.phraseTexts[FF];
          IF && (cF.setSelectionRange(0, cF.value.length), (0, NF.f)(cF, IF))
        } else kA.h.claim(performance.now()) && (this.host.hide(), (0, LI.b)().sendLine(this.phraseTexts[FF]))
      }
    }
    var VA = IF(10665);
    const tA = {
        initialDelayMs: 380,
        intervalMs: 85
      },
      RA = {
        initialDelayMs: 400,
        intervalMs: 55
      };
    class pA {
      constructor(FF, cF) {
        this.host = FF, this.editor = cF, this.lastDirection = null, this.navRepeat = new YF.d((0, zF.b)(tA)), this.commandRepeats = new Map(ns.filter((FF => {
          let {
            repeats: cF
          } = FF;
          return cF
        })).map((FF => {
          let {
            command: cF
          } = FF;
          return [cF, (0, zF.b)(RA)]
        })))
      }
      reset() {
        this.navRepeat.reset();
        for (const FF of this.commandRepeats.values()) FF.reset()
      }
      onVisibleFrame(FF) {
        const cF = performance.now();
        for (const {
            command: sF,
            action: AF
          }
          of ns) {
          const IF = (0, rF.g)(AF),
            KF = this.commandRepeats.get(sF);
          if ((KF ? KF.update(FF.isHeld(IF), cF) : FF.wasPressed(IF)) && (this.editor.runCommand(sF), !this.host.getState().visible)) return
        }
        if (FF.wasPressed((0, rF.g)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
        const IF = this.readNavDirection(FF);
        this.lastDirection = IF;
        const KF = this.navRepeat.update(IF, cF);
        KF && this.navigate(KF)
      }
      onHiddenFrame(FF, cF) {
        var IF;
        if (FF.wasPressed((0, rF.g)("keyboardClose"))) return void JA(cF);
        const KF = (0, rF.g)("keyboardType");
        if (FF.wasPressed(KF)) return GF.b.consumeButton(KF), void this.host.open(cF);
        const sF = this.readNavDirection(FF),
          AF = null !== sF && sF !== this.lastDirection;
        if (this.lastDirection = sF, !AF || (0, LI.g)(cF)) return;
        const uF = (null === (IF = rK()) || void 0 === IF ? void 0 : IF.root.contains(cF)) || null !== cF.closest(".EntireInventoryWrapper");
        JA(cF), uF && GF.b.handOffHeldInput()
      }
      navigate(FF) {
        const cF = this.host.getState();
        if ("Up" === FF && 0 === cF.focus.row && "chat" === cF.kind) return (0, LI.b)().stepHistory(), void this.host.setState({
          ...cF
        });
        const IF = ((FF, cF, IF, KF) => {
          if ("Left" === IF || "Right" === IF) {
            const KF = FF[cF.row].length,
              sF = (cF.col + ("Right" === IF ? 1 : -1) + KF) % KF,
              AF = {
                row: cF.row,
                col: sF
              };
            return {
              pos: AF,
              preferredX: AA(FF, AF)
            }
          }
          const sF = (cF.row + ("Down" === IF ? 1 : -1) + FF.length) % FF.length;
          return {
            pos: {
              row: sF,
              col: uA(FF, sF, KF)
            },
            preferredX: KF
          }
        })(zA(cF), cF.focus, FF, cF.preferredX);
        this.host.setState({
          ...cF,
          focus: IF.pos,
          preferredX: IF.preferredX
        })
      }
      readNavDirection(FF) {
        for (const cF of YF.H)
          if (FF.isHeld(cF)) return cF;
        return (0, YF.pb)((0, YF.n)(FF.leftStick, (0, kF.i)().moveDeadzone))
      }
    }
    const fA = ["Up", "Down", "Left", "Right"],
      MA = new Set(["CapsLock", "Control", "Fn", "FnLock", "Hyper", "NumLock", "ScrollLock", "Shift", "Super"]);
    const eA = new class {
      constructor() {
        this.state = QA, this.listeners = new Set, this.ownedField = null, this.pendingChatInput = null, this.pendingChatTimeout = 0, this.savedInputMode = null, this.editor = new SA(this), this.padInput = new pA(this, this.editor)
      }
      getState() {
        return this.state
      }
      setState(FF) {
        const cF = FF.visible !== this.state.visible;
        this.state = FF;
        for (const IF of this.listeners) IF();
        cF && oF.k.YG(VA.b, FF.visible)
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
      install() {
        const FF = GF.b.register({
            name: "keyboard",
            isActive: () => this.state.visible || (0, NF.g)(document.activeElement),
            onFrame: FF => {
              this.onFrame(FF)
            },
            onDeactivate: () => {
              this.padInput.reset()
            },
            wakePressActs: FF => fA.includes(FF) || !this.state.visible && FF === (0, rF.g)("keyboardType")
          }),
          cF = FF => {
            const cF = FF.target;
            (0, NF.g)(cF) && (cF === this.pendingChatInput || (0, QF.j)() ? this.open(cF) : this.state.visible && cF !== this.state.target && (this.ownedField = null, this.hide()))
          },
          IF = () => {
            setTimeout((() => {
              this.releaseLostField()
            }), 0)
          },
          KF = FF => {
            FF.isTrusted && this.state.visible && (FF => !FF.repeat && !MA.has(FF.key) && !(0, GA.b)(FF.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(FF.key))(FF) && this.hide()
          },
          sF = () => {
            this.state.visible && this.setState({
              ...this.state,
              ...BA(this.state.target)
            })
          };
        document.addEventListener("focusin", cF, !0), document.addEventListener("focusout", IF, !0), window.addEventListener("keydown", KF, !0), window.addEventListener("resize", sF);
        const AF = oF.k.subscribe(qs.d, (() => {
            this.openChat()
          })),
          uF = oF.k.subscribe(VA.f, (FF => {
            this.openForField(FF)
          }));
        return () => {
          FF(), document.removeEventListener("focusin", cF, !0), document.removeEventListener("focusout", IF, !0), window.removeEventListener("keydown", KF, !0), window.removeEventListener("resize", sF), oF.k.unsubscribe(AF), oF.k.unsubscribe(uF), this.clearPendingChat(), this.hide(), this.ownedField = null
        }
      }
      openChat() {
        const FF = (0, LI.b)();
        FF ? document.activeElement !== FF.input ? (this.clearPendingChat(), this.pendingChatInput = FF.input, this.pendingChatTimeout = window.setTimeout((() => {
          this.pendingChatInput = null
        }), 250), FF.open()) : this.open(FF.input) : console.warn("controllerOpenChat with no chat mounted")
      }
      openForField(FF) {
        (0, NF.g)(FF) ? (document.activeElement !== FF && FF.focus(), document.activeElement === FF && this.open(FF)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", FF)
      }
      open(FF) {
        var cF;
        if (this.clearPendingChat(), this.ownedField = FF, this.state.visible && this.state.target === FF) return;
        this.restoreInputMode(), (0, NF.l)(FF), this.savedInputMode = FF.getAttribute("inputmode"), FF.setAttribute("inputmode", "none");
        const IF = {
          ...QA,
          visible: !0,
          target: FF,
          kind: (0, LI.g)(FF) ? "chat" : null !== (cF = (0, LI.d)(FF).kind) && void 0 !== cF ? cF : null,
          accentsFirst: (KF = Ss.h.get().getCurrentLanguageCode(), FA.has(KF)),
          ...BA(FF)
        };
        var KF;
        const sF = zA(IF),
          AF = ((FF, cF) => {
            for (let IF = 0; IF < FF.length; IF++) {
              const KF = FF[IF].findIndex((FF => "char" === FF.type && FF.char === cF));
              if (-1 !== KF) return {
                row: IF,
                col: KF
              }
            }
            return null
          })(sF, "q");
        this.padInput.reset(), this.setState({
          ...IF,
          focus: AF,
          preferredX: AA(sF, AF)
        })
      }
      hide() {
        this.state.visible && (this.restoreInputMode(), this.padInput.reset(), this.setState(QA))
      }
      onFrame(FF) {
        if (this.releaseLostField()) return;
        const cF = document.activeElement;
        this.state.visible ? this.padInput.onVisibleFrame(FF) : (0, NF.g)(cF) && this.padInput.onHiddenFrame(FF, cF)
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
    var DA = IF(10781),
      LA = IF(4227);
    const CA = new Map(ns.map((FF => {
        let {
          command: cF,
          action: IF
        } = FF;
        return [cF, IF]
      }))),
      xA = {
        letters: "ABC",
        accents: "\xe0\xe9",
        symbols: "&123"
      },
      aA = {
        chat: "controller:keyboardTargetChat",
        sign: "controller:keyboardTargetSign",
        nameTag: "controller:keyboardTargetNameTag",
        book: "controller:keyboardTargetBook",
        ui: "controller:keyboardTargetBookTitle"
      },
      qA = FF => {
        const cF = (() => {
          const [, FF] = (0, XF.useReducer)((FF => FF + 1), 0);
          return FF
        })();
        (0, XF.useEffect)((() => {
          if (!FF) return;
          const IF = ["input", "select", "selectionchange", "keyup", "pointerup"];
          for (const sF of IF) FF.addEventListener(sF, cF);
          document.addEventListener("selectionchange", cF);
          const KF = new MutationObserver(cF);
          return KF.observe(FF, {
            attributeFilter: ["placeholder"]
          }), () => {
            KF.disconnect();
            for (const KF of IF) FF.removeEventListener(KF, cF);
            document.removeEventListener("selectionchange", cF)
          }
        }), [FF, cF])
      },
      PA = FF => {
        FF.preventDefault()
      },
      TA = FF => {
        "mouse" !== FF.pointerType && FF.preventDefault()
      },
      dA = () => {
        var FF;
        const {
          t: cF
        } = (0, sF.F)(), IF = (() => {
          const [FF, cF] = (0, XF.useState)(eA.getState());
          return (0, XF.useEffect)((() => eA.subscribe((() => {
            cF(eA.getState())
          }))), []), FF
        })(), KF = (0, QF.A)(), AF = (0, XF.useRef)(null);
        (0, kF.l)(), (0, QF.B)(), (0, XF.useEffect)((() => {
          const FF = eA.install(),
            cF = null;
          return () => {
            FF(), null === cF || void 0 === cF || cF()
          }
        }), []);
        const uF = (0, DA.q)(),
          iF = IF.visible && "chat" === IF.kind ? IF.target : null;
        qA(iF);
        const bF = null !== (FF = null === iF || void 0 === iF ? void 0 : iF.value) && void 0 !== FF ? FF : "",
          oF = (0, kA.c)(bF, bF.startsWith("/") ? (0, LA.i)() : [], kA.d.length),
          GF = bF.startsWith("/"),
          YF = GF ? kA.d.map(((FF, cF) => {
            var IF;
            return null !== (IF = oF[cF]) && void 0 !== IF ? IF : ""
          })) : uF;
        if ((0, XF.useEffect)((() => {
            eA.editor.setPhraseRow(YF, GF)
          })), (0, XF.useEffect)((() => {
            const FF = AF.current;
            if (FF) return FF.addEventListener("touchstart", PA, {
              passive: !1
            }), () => {
              FF.removeEventListener("touchstart", PA)
            }
          }), [IF.visible]), !IF.visible) return null;
        const zF = zA(IF),
          BF = sA(zF),
          JF = FF => "char" === FF.type ? rA(FF.char, IF.page, IF.shift) : "phrase" === FF.type ? YF[FF.phraseIndex] : (FF => {
            switch (FF) {
              case "backspace":
                return "\u232b";
              case "shift":
                return "caps" === IF.shift ? "\u21ea" : "\u21e7";
              case "page":
              case "otherPage":
                return xA[cA(IF.page, IF.accentsFirst)[FF]];
              case "space":
                return cF("controller:keyboardSpace");
              case "caretLeft":
                return "\u2190";
              case "caretRight":
                return "\u2192";
              case "newline":
                return "\u21b5";
              case "submit":
                return cF("chat" === IF.kind ? "controller:keyboardSend" : "controller:keyboardDone");
              case "close":
                return "\u2715";
              case "channel":
                return "\u21c4"
            }
          })(FF.command),
          SF = FF => {
            eA.editor.pressKey(FF)
          };
        return (0, HF.jsxs)("div", {
          ref: AF,
          className: lF()(LI.j, "top" === IF.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
            PadKeyboardMultiline: IF.target instanceof HTMLTextAreaElement
          }),
          style: {
            "--pad-keyboard-rows": zF.length,
            "--pad-keyboard-height": `${IF.maxHeightPx}px`
          },
          onPointerDown: TA,
          onMouseDown: PA,
          children: [(0, HF.jsx)(XA, {
            target: IF.target,
            label: IF.kind ? cF(aA[IF.kind]) : IF.target.placeholder || cF("controller:keyboardTargetText")
          }), (0, HF.jsx)("div", {
            className: "PadKeyboardRows",
            children: zF.map(((FF, cF) => (0, HF.jsx)("div", {
              className: lF()("PadKeyboardRow", {
                PadKeyboardPhraseRow: "phrase" === FF[0].type
              }),
              children: FF.map(((FF, sF) => {
                const AF = KF && IF.focus.row === cF && IF.focus.col === sF,
                  uF = "command" === FF.type ? CA.get(FF.command) : void 0;
                return (0, HF.jsx)("div", {
                  className: "PadKeyboardKeySlot",
                  style: {
                    width: FF.width / BF * 100 + "%"
                  },
                  children: (0, HF.jsxs)("div", {
                    className: lF()("PadKeyboardKey", {
                      PadKeyboardKeyFocused: AF,
                      PadKeyboardKeyCommand: "command" === FF.type,
                      PadKeyboardKeyPhrase: "phrase" === FF.type,
                      PadKeyboardKeyActive: "command" === FF.type && "shift" === FF.command && "off" !== IF.shift,
                      PadKeyboardKeySubmit: "command" === FF.type && "submit" === FF.command
                    }),
                    role: "button",
                    onClick: () => {
                      SF({
                        row: cF,
                        col: sF
                      })
                    },
                    onTouchEnd: FF => {
                      var IF, KF;
                      FF.preventDefault(), IF = FF.changedTouches[0], KF = FF.currentTarget.getBoundingClientRect(), IF && IF.clientX >= KF.left && IF.clientX <= KF.right && IF.clientY >= KF.top && IF.clientY <= KF.bottom && SF({
                        row: cF,
                        col: sF
                      })
                    },
                    children: [(0, HF.jsx)("span", {
                      className: "PadKeyboardKeyLabel",
                      children: JF(FF)
                    }), KF && uF && (0, HF.jsx)(fs, {
                      className: "PadKeyboardKeyGlyph",
                      glyph: (0, rF.g)(uF)
                    })]
                  })
                }, sF)
              }))
            }, cF)))
          })]
        })
      },
      XA = FF => {
        let {
          target: cF,
          label: IF
        } = FF;
        qA(cF);
        const KF = (0, XF.useRef)(null),
          sF = (0, XF.useRef)(null),
          AF = cF instanceof HTMLTextAreaElement;
        (0, XF.useLayoutEffect)((() => {
          const FF = KF.current,
            cF = sF.current;
          AF ? FF.scrollTop = cF.offsetTop - FF.clientHeight / 2 : FF.scrollLeft = cF.offsetLeft - FF.clientWidth / 2
        }));
        const {
          value: uF,
          start: iF,
          end: bF
        } = (0, NF.n)(cF), oF = "password" === cF.type ? "\u2022".repeat(uF.length) : uF;
        return (0, HF.jsxs)("div", {
          className: "PadKeyboardPreview",
          children: [(0, HF.jsx)("div", {
            className: "PadKeyboardPreviewLabel SmallTextBold",
            children: IF
          }), (0, HF.jsxs)("div", {
            ref: KF,
            className: lF()("PadKeyboardPreviewText", {
              PadKeyboardPreviewMultiline: AF
            }),
            children: [(0, HF.jsx)("span", {
              children: oF.slice(0, iF)
            }), (0, HF.jsx)("span", {
              ref: sF,
              className: "PadKeyboardCaret"
            }), iF !== bF && (0, HF.jsx)("span", {
              className: "PadKeyboardPreviewSelection",
              children: oF.slice(iF, bF)
            }), (0, HF.jsx)("span", {
              children: oF.slice(bF)
            }), 0 === oF.length && cF.placeholder && cF.placeholder !== IF && (0, HF.jsx)("span", {
              className: "PadKeyboardPreviewPlaceholder",
              children: cF.placeholder
            })]
          })]
        })
      };
    var yA = IF(1649),
      lA = IF(5194);
    const HA = function() {
        for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
        return cF.map(rF.g)
      },
      OA = (FF, cF) => {
        const IF = nI(FF);
        return IF ? [{
          glyphs: [IF],
          labelKey: cF
        }] : []
      },
      UA = [".BottomMiddleElements", ".BottomLeftElements > *", ".BottomRightElements > *", ".MiddleTextBottom .MiddleText"],
      hA = "--pad-hint-bar-clearance",
      mA = "[data-pad-hint-bar-avoid]",
      nA = FF => {
        const cF = [];
        for (const IF of FF)(0, WF.n)(IF) && cF.push(IF.getBoundingClientRect());
        return cF
      },
      ZA = FF => {
        if (!FF) return null;
        const cF = rK(),
          IF = cF ? nA(((FF, cF) => {
            const IF = FF.closest(mA);
            return IF ? [IF] : ("popup" === cF ? document : FF).querySelectorAll(mA)
          })(cF.root, cF.layer.kind)) : [],
          KF = !cF || cF.root.hasAttribute("data-pad-shows-hud");
        if (((0, lA.k)(null === cF || void 0 === cF ? void 0 : cF.layer.kind, (0, lA.m)()) || KF) && IF.push(...nA(document.querySelectorAll(UA.join(",")))), 0 === IF.length) return null;
        const {
          width: sF,
          height: AF
        } = FF.getBoundingClientRect(), uF = window.innerHeight - 8, iF = (0, lA.t)(uF, {
          width: sF,
          height: AF
        }, window.innerWidth / 2, IF, 8);
        return iF === uF ? null : Math.round(window.innerHeight - iF)
      },
      jA = FF => {
        const cF = document.documentElement.style,
          IF = FF ? `${Math.round(window.innerHeight-FF.getBoundingClientRect().top)}px` : "";
        cF.getPropertyValue(hA) !== IF && (IF ? cF.setProperty(hA, IF) : cF.removeProperty(hA))
      },
      NA = () => {
        const {
          t: FF
        } = (0, sF.F)(), {
          hideButtonHints: cF
        } = (0, kF.l)(), IF = (0, QF.A)(), [KF, AF] = (0, XF.useState)(!1), [uF, oF] = (0, XF.useState)([]), [zF, BF] = (0, XF.useState)(null), JF = (0, XF.useRef)(null), SF = (0, XF.useRef)(null);
        (0, Bs.e)(VA.b, (FF => {
          AF(FF)
        })), (0, Bs.e)(lA.q, (() => {
          var FF;
          null === (FF = SF.current) || void 0 === FF || FF.call(SF)
        }));
        const VF = IF && !cF && !KF;
        return (0, XF.useEffect)((() => {
          if (!VF) return;
          let FF = null;
          const cF = () => {
            const cF = (() => {
                var FF;
                const cF = GF.b.getActiveConsumerName(),
                  IF = (0, lA.h)();
                if (IF) {
                  const FF = (0, rF.g)(IF),
                    cF = "emoteWheel" === IF && "wheel" === (0, kF.i)().emoteButton || !(0, YF.Q)(GF.b.getLastFrame().values, FF) ? {
                      glyphs: HA("menuConfirm"),
                      labelKey: "controller:menusSelect"
                    } : {
                      glyphs: [FF],
                      labelKey: "controller:wheelReleaseToPick"
                    };
                  return [{
                    glyphs: [(0, rF.w)(FF)],
                    labelKey: "controller:wheelChoose"
                  }, cF, {
                    glyphs: HA("menuBack"),
                    labelKey: "controller:wheelClose"
                  }]
                }
                const KF = rK();
                if (!KF || "focus" !== cF && "cursor" !== cF) return (0, lA.e)(rF.g);
                const sF = [],
                  AF = {
                    glyphs: HA("menuBack"),
                    labelKey: "controller:menusBack"
                  },
                  uF = (0, nF.C)(KF.root),
                  iF = uF ? !(0, WF.r)(uF) : Boolean(KF.layer.close),
                  oF = !uF && KF.layer.closeLabelKey ? KF.layer.closeLabelKey : AF.labelKey,
                  QF = iF ? [{
                    ...AF,
                    labelKey: oF
                  }] : [],
                  zF = aI(KF.layer.kind) ? [{
                    glyphs: HA("chat"),
                    labelKey: "controller:menusQuickChat"
                  }] : [];
                if ("cursor" === cF) return sF.push({
                  glyphs: HA("menuConfirm"),
                  labelKey: "controller:menusClick"
                }), sF.push({
                  glyphs: HA("menuSecondary"),
                  labelKey: "controller:menusRightClick"
                }), sF.push(...QF), sF.push(...zF), sF.push({
                  glyphs: ["RightStick"],
                  labelKey: "controller:menusScroll"
                }), eK() && sF.push({
                  glyphs: HA("menuToggleCursor"),
                  labelKey: "controller:menusFocusMode"
                }), sF;
                const BF = vK.getFocused();
                BF && (0, aK.c)(BF) ? sF.push({
                  glyphs: ["Left", "Right"],
                  labelKey: "controller:menusAdjust"
                }) : BF && (0, nF.L)(BF) ? sF.push({
                  glyphs: [],
                  labelKey: "controller:menusUseMouse"
                }) : sF.push({
                  glyphs: HA("menuConfirm"),
                  labelKey: "controller:menusSelect"
                });
                const JF = BF ? null === (FF = kI(BF)) || void 0 === FF ? void 0 : FF.dataset.padSecondary : void 0;
                JF && sF.push({
                  glyphs: HA("menuSecondary"),
                  labelKey: JF
                }), sF.push(...null !== BF && void 0 !== BF && BF.closest("[data-pad-friends-column]") ? [AF] : QF), sF.push(...zF);
                const SF = "home" === KF.layer.kind;
                NI(KF.root) || !XI(KF.root) && !wI(KF) ? SF && sF.push({
                  glyphs: HA("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusRows"
                }) : sF.push({
                  glyphs: HA("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusTabs"
                }), SF && (sF.push(...OA("inventory", "controller:menusFriends")), JF || sF.push({
                  glyphs: HA("menuSecondary"),
                  labelKey: "controller:menusSearch"
                }), sF.push(...OA("pause", "controller:menusSettings")), sF.push(...OA("leaderboard", "controller:menusNotifications")));
                const VF = bF.c.get("openEverythingMenuName");
                return "inGame" === bF.c.get("gameState") && "popup" !== KF.layer.kind && null !== VF && ((0, bI.i)(VF) ? sF.push(...OA("leaderboard", "controller:menusClose")) : VF !== iI.q.LOBBY_LEADERBOARD && sF.push(...OA("leaderboard", "controller:menusLobby"))), sF.push({
                  glyphs: HA("menuToggleCursor"),
                  labelKey: "controller:menusCursorMode"
                }), sF
              })(),
              IF = ZA(JF.current),
              KF = ((FF, cF) => `${FF.map((FF=>`${FF.glyphs.join("+")}:${FF.labelKey}`)).join("|")}@${cF}`)(cF, IF);
            KF !== FF && (FF = KF, (0, iF.unstable_batchedUpdates)((() => {
              oF(cF), BF(IF)
            }))), jA(JF.current)
          };
          cF(), SF.current = cF;
          const IF = requestAnimationFrame(cF),
            KF = setInterval(cF, 150);
          return () => {
            SF.current = null, cancelAnimationFrame(IF), clearInterval(KF), jA(null)
          }
        }), [VF]), (0, XF.useLayoutEffect)((() => {
          if (!VF) return;
          if (0 === uF.length) return void jA(null);
          const FF = ZA(JF.current);
          FF === zF ? jA(JF.current) : BF(FF)
        }), [VF, uF, zF]), VF && 0 !== uF.length ? (0, HF.jsx)("div", {
          ref: JF,
          className: "PadButtonHintBar SmallTextBold",
          style: null === zF ? void 0 : {
            bottom: zF
          },
          "aria-hidden": !0,
          children: uF.map((cF => (0, HF.jsxs)("div", {
            className: "PadButtonHint",
            children: [cF.glyphs.map((FF => (0, HF.jsx)(fs, {
              glyph: FF,
              className: "PadButtonHintGlyph"
            }, FF))), (0, HF.jsx)("span", {
              children: FF(cF.labelKey)
            })]
          }, cF.labelKey)))
        }) : null
      };
    var wA = IF(2032);
    const EA = [WF.d, "label", "[data-pad-slider]"].join(","),
      gA = "data-pad-cursor-probe",
      WA = FF => {
        var cF;
        const IF = (FF => {
          const cF = [];
          for (let KF = FF; KF && KF !== document.body && KF !== document.documentElement && (cF.push(KF), !(cF.length > 8)); KF = KF.parentElement);
          const IF = document.documentElement.classList.contains(QF.s) ? cF[cF.length - 1] : void 0;
          null === IF || void 0 === IF || IF.setAttribute(gA, "");
          try {
            return cF.map((FF => ({
              element: FF,
              cursor: getComputedStyle(FF).cursor
            })))
          } finally {
            null === IF || void 0 === IF || IF.removeAttribute(gA)
          }
        })(FF);
        if ("pointer" !== (null === (cF = IF[0]) || void 0 === cF ? void 0 : cF.cursor)) return null;
        let KF = 0;
        for (; KF + 1 < IF.length && "pointer" === IF[KF + 1].cursor;) KF++;
        return IF[KF].element
      },
      vA = (FF, cF, IF, KF) => {
        const sF = KF.root.contains(FF) ? KF.root : null;
        for (let AF = FF; AF && AF !== document.body && AF !== document.documentElement; AF = AF.parentElement) {
          if (AF instanceof HTMLElement && DF(AF, cF) && qF(AF, cF, IF)) return AF;
          if (AF === sF) break
        }
        return "home" === KF.layer.kind || "gamePage" === KF.layer.kind ? ((FF, cF) => {
          const IF = document.scrollingElement;
          return IF instanceof HTMLElement && ![document.documentElement, document.body].some((cF => {
            const IF = getComputedStyle(cF),
              KF = "y" === FF ? IF.overflowY : IF.overflowX;
            return "hidden" === KF || "clip" === KF
          })) && qF(IF, FF, cF) ? IF : null
        })(cF, IF) : null
      };
    const Fu = new class {
        constructor() {
          this.state = {
            x: 0,
            y: 0,
            speedRamp: 0
          }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this.confirmRepeat = (0, zF.b)(YF.B), this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.layerRoot = null, this.layerOrder = 0, this.layerPoints = new WeakMap, this.page = null, this.pendingPageStart = null
        }
        install() {
          const FF = GF.b.register({
              name: "cursor",
              isActive: () => "cursor" === DK(),
              onFrame: FF => {
                this.onFrame(FF)
              },
              onDeactivate: () => {
                this.deactivate()
              },
              wakePressActs: FF => (0, GF.f)(FF) || FF === (0, rF.g)("menuConfirm") && (0, nF.P)((0, QF.c)())
            }),
            cF = (0, IK.o)((FF => {
              const cF = FF.getRoot();
              cF && this.layerPoints.delete(cF), cF === this.layerRoot && (this.layerRoot = null)
            })),
            IF = oF.k.subscribe("appManagerUpdated|activeInputDevice", (FF => {
              "gamepad" !== FF && this.active && !this.hidden && this.hide()
            }));
          return () => {
            FF(), cF(), oF.k.unsubscribe(IF), this.deactivate()
          }
        }
        getHighlighted() {
          return this.isVisible() ? this.interactive : null
        }
        isVisible() {
          return this.active && !this.hidden && (0, QF.j)()
        }
        getPoint() {
          return {
            x: this.state.x,
            y: this.state.y
          }
        }
        hide() {
          this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.YG()
        }
        activate(FF) {
          this.active = !0, this.hidden = !1;
          const cF = pK();
          !cF || cF.root && cF.root !== FF.root ? this.jumpTo(this.hasPosition ? this.getPoint() : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          }) : (this.setLayer(FF), this.jumpTo(cF.point))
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
          }, this.YG())
        }
        onFrame(FF) {
          const cF = rK();
          if (!cF) return;
          if (this.active || this.activate(cF), this.followPage(cF)) return;
          this.followLayer(cF);
          const IF = FF.wokeDevice ? (0, QF.c)() : null;
          if (IF && this.jumpTo(IF), !(0, QF.j)()) return void this.hide();
          const KF = (0, rF.g)("menuToggleCursor");
          if (FF.wasPressed(KF)) return GF.b.consumeButton(KF), void RK(this.getHandoff(null));
          if (this.handBackToFocus(FF)) return;
          const sF = (0, rF.g)("menuConfirm"),
            AF = (0, rF.g)("menuSecondary");
          if (FF.wasPressed((0, rF.g)("menuBack"))) return (0, nF.n)(cF.root) || (0, nF.g)(cF.root) || GK(), void this.YG();
          if (WI(null, FF, cF)) return FF.wasReleased(sF) && this.press && (this.updateHit(!1), this.updateConfirm(FF, sF)), void this.YG();
          if (document.pointerLockElement) return void this.hide();
          const uF = LK() ? {
              x: 0,
              y: 0
            } : (FF => {
              const cF = (FF, cF) => (FF ? 1 : 0) - (cF ? 1 : 0);
              return {
                x: cF(FF.isHeld("Right"), FF.isHeld("Left")),
                y: cF(FF.isHeld("Down"), FF.isHeld("Up"))
              }
            })(FF),
            iF = (0, kF.i)().moveDeadzone,
            bF = ((FF, cF) => {
              const IF = (0, YF.n)(FF, tF(cF));
              return Math.hypot(IF.x, IF.y)
            })(FF.leftStick, iF) > 0 || 0 !== uF.x || 0 !== uF.y;
          if (this.hidden) {
            const cF = FF.wasPressed(sF),
              IF = FF.wasPressed(AF);
            if (!bF && !fF(FF.rightStick) && !cF && !IF && !FF.wokeDevice) return void this.YG();
            if (this.hidden = !1, this.updateHit(!1), cF || IF) return cF && (this.press = {
              kind: "ignored"
            }, FF.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.YG()
          }
          this.movePendingPageStart(bF);
          const oF = this.getPoint();
          this.state = pF(this.state, {
            stick: FF.leftStick,
            moveDeadzone: iF,
            dpad: uF,
            dtMs: FF.dtMs,
            cursorSpeedPercent: (0, kF.i)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: this.getAssistContext()
          });
          const zF = this.state.x !== oF.x || this.state.y !== oF.y,
            BF = [sF, AF].some((cF => FF.wasPressed(cF) || FF.wasReleased(cF)));
          (zF || BF || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(zF), this.updateConfirm(FF, sF), this.updateSecondary(FF, AF), this.updateScroll(FF, cF), this.YG()
        }
        followPage(FF) {
          const cF = "home" === FF.layer.kind || "gamePage" === FF.layer.kind,
            IF = this.page;
          if (this.page = cF ? {
              key: (0, IK.r)(FF.layer),
              root: FF.root
            } : null, !this.page || !IF || IF.root !== FF.root || IF.key === this.page.key) return !1;
          if (this.cancelPress(), this.secondaryArmed = !1, this.setLayer(FF), "hybrid" === tK()) return JK = null, zK = null, SK.lock(), !0;
          const {
            key: KF
          } = this.page;
          return this.pendingPageStart = {
            root: FF.root,
            key: KF,
            returning: vK.notePageEnteredByCursor(KF),
            enteredAtMs: performance.now()
          }, !1
        }
        movePendingPageStart(FF) {
          const cF = this.pendingPageStart;
          if (!cF) return;
          if (FF || cF.root !== this.layerRoot) return void(this.pendingPageStart = null);
          const IF = cF.returning ? vK.recallStop(cF.root, cF.key) : null;
          if (!IF && cF.returning && performance.now() - cF.enteredAtMs < 1e3) return;
          const KF = null !== IF && void 0 !== IF ? IF : vK.pickInitial(cF.root, {
            includeDisabled: !0,
            waitForContent: !0,
            enteredAtMs: cF.enteredAtMs
          });
          KF && (this.pendingPageStart = null, this.jumpTo((0, nF.G)(KF)))
        }
        setLayer(FF) {
          this.layerRoot = FF.root, this.layerOrder = FF.order
        }
        followLayer(FF) {
          var cF;
          if (FF.root === this.layerRoot) return;
          null !== (cF = this.layerRoot) && void 0 !== cF && cF.isConnected && this.layerPoints.set(this.layerRoot, this.getPoint()), this.cancelPress(), this.draggedSlider = null, this.secondaryArmed = !1;
          const IF = this.layerPoints.get(FF.root),
            KF = IF && FF.order <= this.layerOrder ? IF : vK.getLayerStartPoint(FF.root);
          this.setLayer(FF), this.jumpTo(KF)
        }
        getHandoff(FF) {
          var cF;
          return {
            point: this.getPoint(),
            element: null !== (cF = this.interactive) && void 0 !== cF ? cF : this.findDraggedSliderNearby(),
            direction: FF
          }
        }
        findDraggedSliderNearby() {
          const FF = this.draggedSlider;
          if (null === FF || void 0 === FF || !FF.isConnected) return null;
          const cF = FF.getBoundingClientRect(),
            {
              y: IF
            } = this.getPoint();
          return IF >= cF.top - 40 && IF <= cF.bottom + 40 ? FF : null
        }
        handBackToFocus(FF) {
          if (!LK()) return !1;
          const cF = YF.H.find((cF => FF.wasPressed(cF)));
          return !!cF && (IF = this.getHandoff(cF), JK = QK(IF), zK = null, SK.lock(), GF.b.handOffHeldInput(), !0);
          var IF
        }
        getAssistContext() {
          const FF = this.interactive;
          if (null === FF || void 0 === FF || !FF.isConnected) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const cF = FF.getBoundingClientRect();
          if (cF.width > .4 * window.innerWidth || cF.height > .4 * window.innerHeight) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const IF = (0, kF.i)().cursorMagnetism && !(0, wA.c)(FF) && !FF.closest("[data-pad-slider]"),
            KF = this.magnet && this.magnet !== FF && this.magnet.isConnected ? this.magnet.getBoundingClientRect() : cF;
          return {
            overInteractive: !0,
            magnetTarget: IF ? {
              x: KF.left + KF.width / 2,
              y: KF.top + KF.height / 2
            } : null
          }
        }
        updateHit(FF) {
          this.lastHitTestMs = performance.now();
          const cF = this.getPoint(),
            IF = document.elementFromPoint(cF.x, cF.y),
            KF = IF && !(0, JF.s)(IF) && (FF => {
              var cF;
              const IF = rK();
              return !(IF && !IF.root.contains(FF) && !FF.closest(".tooltip-container")) || !(null !== (cF = document.getElementById("root")) && void 0 !== cF && cF.contains(FF))
            })(IF) ? IF : null;
          if (KF !== this.hit) return (0, nF.t)(this.hit, KF, cF), this.hit = KF, void this.setInteractive(KF ? (FF => {
            const cF = FF.closest(EA);
            if (cF) {
              var IF, KF;
              const FF = null !== (IF = null === (KF = cF.parentElement) || void 0 === KF ? void 0 : KF.closest("[data-pad-focusable]")) && void 0 !== IF ? IF : cF;
              return (0, WF.r)(FF) ? {
                element: null,
                magnet: null
              } : {
                element: FF,
                magnet: cF
              }
            }
            const sF = WA(FF);
            return {
              element: sF,
              magnet: sF
            }
          })(KF) : {
            element: null,
            magnet: null
          });
          FF && KF && (0, nF.t)(KF, KF, cF)
        }
        setInteractive(FF) {
          let {
            element: cF,
            magnet: IF
          } = FF;
          this.interactive = cF, this.magnet = IF
        }
        clearHover() {
          this.hit && (0, nF.t)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
            element: null,
            magnet: null
          })
        }
        beginPress() {
          const FF = this.hit;
          if (!FF || (0, nF.L)(FF)) return {
            kind: "ignored"
          };
          const cF = (0, aK.c)(FF),
            IF = FF.closest("[data-pad-slider]");
          return cF && IF ? {
            kind: "slider",
            slider: IF,
            adjuster: cF
          } : ((0, nF.w)(FF, this.getPoint()), {
            kind: "pointer",
            target: FF
          })
        }
        applySliderFraction(FF) {
          var cF;
          const IF = FF.slider.getBoundingClientRect(),
            KF = IF.height > IF.width,
            sF = null === (cF = FF.slider.querySelector("[data-pad-slider-handle]")) || void 0 === cF ? void 0 : cF.getBoundingClientRect(),
            AF = sF ? KF ? sF.height : sF.width : 0,
            uF = (KF ? IF.height : IF.width) - AF;
          if (uF <= 0) return;
          const iF = KF ? IF.bottom - AF / 2 - this.state.y : this.state.x - IF.left - AF / 2;
          FF.adjuster.setFraction(Math.max(0, Math.min(1, iF / uF)))
        }
        updateConfirm(FF, cF) {
          FF.wasPressed(cF) && (this.press = FF.wokeDevice ? {
            kind: "ignored"
          } : this.beginPress(), this.draggedSlider = "slider" === this.press.kind ? this.press.slider : null, this.beginRepeat());
          const IF = this.press;
          if (!IF) return;
          if (FF.isHeld(cF)) return "slider" === IF.kind && this.applySliderFraction(IF), void this.updateRepeat();
          this.press = null;
          const KF = this.repeated;
          if (this.endRepeat(), !FF.wasReleased(cF)) return void this.endPressWithoutClick(IF);
          const sF = this.getPoint(),
            AF = this.hit;
          if ("slider" === IF.kind && IF.adjuster.endDrag(), "pointer" === IF.kind) {
            const FF = null !== AF && void 0 !== AF ? AF : IF.target.isConnected ? IF.target : null;
            FF && (0, nF.y)(FF, sF);
            const cF = AF && IF.target.isConnected && !KF ? ((FF, cF) => {
              for (let IF = FF; IF; IF = IF.parentElement)
                if (IF.contains(cF)) return IF;
              return null
            })(IF.target, AF) : null;
            cF && (vK.noteCursorActivation(cF), (0, JF.i)(cF, new MouseEvent("click", (0, nF.Z)(sF, 0, 0))), (0, nF.k)(cF), (0, nF.V)(cF) && (0, nF.R)(cF))
          }
        }
        beginRepeat() {
          var FF, cF, IF;
          const KF = null !== (FF = null === (cF = this.hit) || void 0 === cF ? void 0 : cF.closest("[data-pad-repeat]")) && void 0 !== FF ? FF : null;
          this.repeatStop = KF, this.repeatKey = null !== (IF = null === KF || void 0 === KF ? void 0 : KF.getAttribute("data-pad-repeat")) && void 0 !== IF ? IF : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
        }
        updateRepeat() {
          const FF = this.repeatStop;
          if (!FF) return;
          const cF = this.hit;
          FF.isConnected && !(0, WF.r)(FF) && FF.getAttribute("data-pad-repeat") === this.repeatKey && cF && FF.contains(cF) ? FF.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, vK.noteCursorActivation(FF), (0, JF.i)(FF, new MouseEvent("click", (0, nF.Z)(this.getPoint(), 0, 0)))) : this.repeatStop = null
        }
        endRepeat() {
          this.repeatStop = null, this.repeated = !1
        }
        endPressWithoutClick(FF) {
          "slider" === FF.kind && FF.adjuster.endDrag(), "pointer" === FF.kind && FF.target.isConnected && (0, nF.y)(FF.target, this.getPoint())
        }
        cancelPress() {
          this.endRepeat(), this.press && (this.endPressWithoutClick(this.press), this.press = null)
        }
        updateSecondary(FF, cF) {
          FF.wasPressed(cF) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !FF.isHeld(cF) && (this.secondaryArmed = !1, FF.wasReleased(cF) && this.hit && (0, nF.p)(this.hit, this.getPoint(), 2))
        }
        updateScroll(FF, cF) {
          const IF = MF(FF.rightStick, FF.dtMs);
          if (0 === IF.x && 0 === IF.y) return void(this.scrollRemainder = {
            x: 0,
            y: 0
          });
          this.scrollRemainder = {
            x: this.scrollRemainder.x + IF.x,
            y: this.scrollRemainder.y + IF.y
          };
          const KF = Math.trunc(this.scrollRemainder.x),
            sF = Math.trunc(this.scrollRemainder.y);
          this.scrollRemainder = {
            x: this.scrollRemainder.x - KF,
            y: this.scrollRemainder.y - sF
          };
          const AF = this.hit;
          if (!AF) return;
          let uF = !1;
          if (0 !== sF) {
            const FF = vA(AF, "y", sF > 0 ? 1 : -1, cF);
            FF && (FF.scrollBy({
              top: sF,
              behavior: "instant"
            }), uF = !0)
          }
          if (0 !== KF) {
            const FF = vA(AF, "x", KF > 0 ? 1 : -1, cF);
            FF && (FF.scrollBy({
              left: KF,
              behavior: "instant"
            }), uF = !0)
          }
          uF && (this.lastHitTestMs = -1 / 0)
        }
        YG() {
          jF.set({
            x: this.state.x,
            y: this.state.y,
            visible: this.isVisible(),
            pressed: null !== this.press && "ignored" !== this.press.kind
          })
        }
      },
      cu = () => {
        const FF = (0, XF.useMemo)((() => new hF), []),
          cF = (0, QF.A)();
        return (0, XF.useEffect)((() => {
          if (!cF) return;
          let IF = 0,
            KF = {
              of: null,
              atMs: 0,
              list: []
            };
          const sF = document.getElementsByClassName(CK),
            AF = FF => {
              for (const cF of [...sF]) cF !== FF && cF.classList.remove(CK)
            },
            uF = () => {
              var cF;
              IF = requestAnimationFrame(uF);
              const sF = (() => {
                const FF = vK.getFocused();
                if (vK.isActive() && null !== FF && void 0 !== FF && FF.isConnected) return FF;
                const cF = Fu.getHighlighted();
                return null !== cF && void 0 !== cF && cF.isConnected ? cF : null
              })();
              AF(sF), sF && !sF.classList.contains(CK) && sF.classList.add(CK);
              const iF = null !== (cF = null === sF || void 0 === sF ? void 0 : sF.closest("[data-pad-reticle-box]")) && void 0 !== cF ? cF : sF;
              FF.show(iF ? ((FF, cF) => {
                let IF = FF.left,
                  KF = FF.top,
                  sF = FF.right,
                  AF = FF.bottom;
                for (const uF of cF) {
                  if (!uF) continue;
                  const FF = TF(uF);
                  IF = Math.max(IF, FF.left), KF = Math.max(KF, FF.top), sF = Math.min(sF, FF.right), AF = Math.min(AF, FF.bottom)
                }
                return sF <= IF || AF <= KF ? null : {
                  left: IF,
                  top: KF,
                  width: sF - IF,
                  height: AF - KF
                }
              })(iF.getBoundingClientRect(), (FF => {
                const cF = performance.now();
                return (KF.of !== FF || cF - KF.atMs > 500) && (KF = {
                  of: FF,
                  atMs: cF,
                  list: [LF(FF, "y"), LF(FF, "x")]
                }), KF.list
              })(iF)) : null)
            };
          return IF = requestAnimationFrame(uF), () => {
            cancelAnimationFrame(IF), AF(null), FF.hide()
          }
        }), [cF, FF]), (0, HF.jsx)(mF, {
          placer: FF,
          className: "PadFocusRing"
        })
      },
      Iu = (FF, cF) => {
        FF.style.transform = `translate3d(${cF.x}px, ${cF.y}px, 0)`, FF.classList.toggle("Visible", cF.visible), FF.classList.toggle("Pressed", cF.pressed)
      },
      Ku = () => {
        const FF = (0, XF.useRef)(null);
        return (0, XF.useEffect)((() => {
          const cF = jF.subscribe((cF => {
            FF.current && Iu(FF.current, cF)
          }));
          return FF.current && Iu(FF.current, jF.get()), cF
        }), []), (0, HF.jsx)("div", {
          ref: FF,
          className: "PadCursorView",
          "aria-hidden": "true",
          children: (0, HF.jsx)("div", {
            className: "PadCursorGlyph",
            children: "+"
          })
        })
      },
      su = [{
        id: "google-consent",
        find: () => document.querySelector(".fc-consent-root"),
        startSelectors: [".fc-cta-do-not-consent", ".fc-cta-manage-options"]
      }],
      Au = "PadOverThirdParty",
      uu = new Set(su.map((FF => FF.id))),
      iu = () => {
        const FF = su.map((FF => {
            let {
              id: cF,
              find: IF,
              startSelectors: KF
            } = FF;
            return (0, IK.q)({
              id: cF,
              kind: "popup",
              getRoot: () => {
                const FF = IF(),
                  cF = FF ? ((FF, cF) => {
                    var IF;
                    for (const KF of cF) {
                      const cF = FF.querySelector(KF);
                      if (cF) return cF
                    }
                    return null !== (IF = [...FF.querySelectorAll("button")].find((FF => !FF.matches(".fc-cta-consent")))) && void 0 !== IF ? IF : null
                  })(FF, KF) : null;
                if (FF && cF && !cF.hasAttribute("data-pad-default-focus")) {
                  for (const cF of FF.querySelectorAll("[data-pad-default-focus]")) cF.removeAttribute("data-pad-default-focus");
                  for (const cF of FF.querySelectorAll("[data-pad-hint-bar-avoid]")) cF.removeAttribute("data-pad-hint-bar-avoid");
                  cF.setAttribute("data-pad-default-focus", ""), ((FF, cF) => {
                    let IF = FF;
                    for (let KF = FF.parentElement; KF && cF.contains(KF) && !(KF.getBoundingClientRect().height >= window.innerHeight / 2); KF = KF.parentElement) IF = KF;
                    return IF
                  })(cF, FF).setAttribute("data-pad-hint-bar-avoid", "")
                }
                return FF
              },
              close: null,
              memoryKey: null
            })
          })),
          cF = document.documentElement,
          IF = uF.h.onFrame((() => {
            const FF = (0, QF.j)() ? rK() : null,
              IF = !!FF && (KF = FF.layer, uu.has(KF.id));
            var KF;
            cF.classList.contains(Au) !== IF && cF.classList.toggle(Au, IF)
          }));
        return () => {
          for (const cF of FF) cF();
          IF(), cF.classList.remove(Au)
        }
      },
      bu = "PadLargePointer",
      ou = () => {
        (0, XF.useEffect)((() => {
          const FF = (0, JF.m)(document.body),
            cF = vK.install(),
            IF = Fu.install(),
            KF = iu();
          return () => {
            FF(), cF(), IF(), KF()
          }
        }), []);
        const {
          largePointer: FF
        } = (0, kF.l)(), cF = (0, yA.u)() && FF;
        return (0, XF.useEffect)((() => {
          if (cF) return document.documentElement.classList.add(bu), () => {
            document.documentElement.classList.remove(bu)
          }
        }), [cF]), (0, iF.createPortal)((0, HF.jsxs)(HF.Fragment, {
          children: [(0, HF.jsx)(NA, {}), (0, HF.jsx)(cu, {}), (0, HF.jsx)(Ku, {})]
        }), document.body)
      };
    var ru = IF(10785),
      Gu = IF(10810),
      ku = IF(10800);
    IF(10816);
    const Qu = (FF, cF) => {
        const [IF, KF] = (0, XF.useState)(!1), [sF, AF] = (0, XF.useState)(null), uF = (0, XF.useRef)(null), iF = (0, XF.useCallback)((FF => {
          uF.current = FF, AF(FF)
        }), []), bF = (0, XF.useCallback)((() => {
          KF(!1), iF(null)
        }), [iF]), rF = (0, XF.useCallback)((() => {
          KF(!0)
        }), []), GF = (0, XF.useCallback)(((FF, cF) => {
          iF((0, ku.C)(FF, cF, uF.current))
        }), [iF]);
        (0, XF.useLayoutEffect)((() => (cF(IF), (0, lA.x)(FF, IF), oF.k.YG(lA.q), () => {
          cF(!1), (0, lA.x)(FF, !1), oF.k.YG(lA.q)
        })), [IF, FF, cF]), (0, Bs.e)("appManagerUpdated|activeInputDevice", (FF => {
          "gamepad" !== FF && bF()
        })), (0, Bs.e)("appManagerUpdated|gameState", (FF => {
          "inGame" !== FF && bF()
        }));
        const kF = () => {
          (0, bI.n)() && bF()
        };
        return (0, Bs.e)("appManagerUpdated|openEverythingMenuName", kF), (0, Bs.e)("appManagerUpdated|openInGameMenuName", kF), {
          open: IF,
          picked: sF,
          pickedRef: uF,
          show: rF,
          aim: GF,
          close: bF
        }
      },
      Yu = FF => {
        let {
          className: cF,
          slotCount: IF,
          picked: KF,
          slotLabel: sF,
          renderSlot: AF,
          centre: uF
        } = FF;
        const iF = Array.from({
          length: IF
        }, ((FF, cF) => cF));
        return (0, HF.jsx)("div", {
          className: lF()("EmoteWheelOverlay PadRadialWheel", cF),
          children: (0, HF.jsxs)("div", {
            className: "EmoteWheel",
            style: {
              width: 2 * ku.r + "rem",
              height: 2 * ku.r + "rem"
            },
            children: [(0, HF.jsxs)("svg", {
              className: "EmoteWheelSvg",
              viewBox: `0 0 ${ku.j} ${ku.j}`,
              children: [iF.map((FF => (0, HF.jsx)("path", {
                d: (0, ku.u)(FF, IF, ku.d, ku.f, ku.i),
                className: lF()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: FF === KF
                }),
                "aria-label": sF(FF)
              }, FF))), (0, HF.jsx)("circle", {
                className: "EmoteWheelOuterRing",
                cx: ku.d,
                cy: ku.d,
                r: ku.i
              }), (0, HF.jsx)("circle", {
                className: "EmoteWheelInnerRing",
                cx: ku.d,
                cy: ku.d,
                r: ku.f
              }), null !== KF && (0, HF.jsx)("path", {
                className: "EmoteWheelWedgeOutline",
                d: (0, ku.u)(KF, IF, ku.d, ku.f, ku.i)
              })]
            }), iF.map((FF => {
              const cF = (0, ku.z)(FF, IF);
              return (0, HF.jsx)("div", {
                className: lF()("PadRadialWheelSlot SmallTextBold", {
                  PadRadialWheelSlotPicked: FF === KF
                }),
                style: {
                  left: `calc(50% + ${ku.b*Math.cos(cF)}rem)`,
                  top: `calc(50% + ${ku.b*Math.sin(cF)}rem)`
                },
                "aria-hidden": !0,
                children: AF(FF)
              }, FF)
            })), (0, HF.jsx)("div", {
              className: "EmoteWheelHint SmallTextBold",
              children: uF
            })]
          })
        })
      },
      zu = kA.d.length,
      Bu = () => {
        const {
          t: FF
        } = (0, sF.F)(), cF = Qu("chat", xI.q), IF = (0, DA.q)();
        return (0, Bs.e)(xI.o, (() => {
          cF.open || (0, ru.f)() || (0, Gu.o)() || "inGame" !== bF.c.get("gameState") || (0, bI.n)() || !(0, LI.b)() || cF.show()
        })), (0, Bs.e)(xI.g, (FF => {
          cF.open && cF.aim(FF, zu)
        })), (0, Bs.e)(xI.m, (() => {
          var FF;
          if (!cF.open) return;
          const KF = cF.pickedRef.current;
          null !== KF ? kA.h.claim(performance.now()) && (cF.close(), null === (FF = (0, LI.b)()) || void 0 === FF || FF.sendLine(IF[KF])) : cF.close()
        })), (0, Bs.e)(xI.k, cF.close), cF.open ? (0, HF.jsx)(Yu, {
          className: "QuickChatWheel",
          slotCount: zu,
          picked: cF.picked,
          slotLabel: FF => IF[FF],
          renderSlot: FF => IF[FF],
          centre: null !== cF.picked ? IF[cF.picked] : FF("controller:quickChatPick")
        }) : null
      },
      Ju = () => {
        const {
          t: FF
        } = (0, sF.F)(), cF = Qu("actionButton", Gu.r), [IF, KF] = (0, XF.useState)([]);
        if ((0, Bs.e)(Gu.k, (FF => {
            cF.open || (0, ru.f)() || (0, xI.c)() || "inGame" !== bF.c.get("gameState") || (0, bI.n)() || (KF(FF), cF.show())
          })), (0, Bs.e)(Gu.e, (FF => {
            cF.open && cF.aim(FF, IF.length)
          })), (0, Bs.e)(Gu.g, (() => {
            if (!cF.open) return;
            const FF = cF.pickedRef.current;
            cF.close(), null !== FF && oF.k.YG(Gu.n, IF[FF])
          })), (0, Bs.e)(Gu.f, cF.close), !cF.open) return null;
        const AF = null !== cF.picked ? IF[cF.picked] : null;
        return (0, HF.jsx)(Yu, {
          className: "ActionWheel",
          slotCount: IF.length,
          picked: cF.picked,
          slotLabel: cF => {
            const KF = IF[cF];
            return "reload" === KF.kind ? FF("controller:gameplayReload") : "customButton" === KF.kind ? KF.description || KF.icon : "touchButton" === KF.kind && "string" === typeof KF.label ? KF.label : ""
          },
          renderSlot: FF => (0, HF.jsx)(es, {
            action: IF[FF]
          }),
          centre: AF ? (0, HF.jsx)(es, {
            action: AF
          }) : FF("controller:actionWheelPick")
        })
      };
    var Su = IF(120);
    const Vu = () => ((0, XF.useEffect)((() => {
        var FF, cF;
        const IF = (0, JF.m)(document.getElementById("root")),
          KF = (0, QF.e)(),
          sF = (() => {
            const FF = [oF.k.subscribe(cs.i, (() => {
                As("blockBreak")
              })), oF.k.subscribe("damagedByOtherPlayer", (() => {
                As("damage")
              })), oF.k.subscribe("yourAttackHit", (FF => {
                let {
                  hitSelf: cF
                } = FF;
                cF || As("hit")
              }))],
              cF = uF.h.onActivePadChanged((FF => {
                FF && As("connect")
              }));
            return () => {
              for (const cF of FF) oF.k.unsubscribe(cF);
              cF()
            }
          })(),
          AF = (() => {
            const FF = new Gs({
              getVisitId: rs.getVisitSessionId,
              peekVisitId: rs.peekVisitSessionId,
              readReportedVisitId: () => {
                const FF = os.i.getItem(ks);
                return "string" === typeof FF ? FF : null
              },
              writeReportedVisitId: FF => {
                os.i.setItem(ks, FF)
              },
              isPadActive: QF.j,
              getPadFamily: () => {
                var FF, cF;
                return null !== (FF = null === (cF = uF.h.getActivePad()) || void 0 === cF ? void 0 : cF.family) && void 0 !== FF ? FF : null
              },
              canReport: is.isBloxdGa4Ready,
              getInputType: bs.d,
              MG: is.logControllerUsedToGtag
            });
            let cF = 0,
              IF = null;
            const KF = sF => {
                null === IF && ("notReady" !== FF.check(sF) || null !== IF || cF >= 20 || (cF++, IF = setTimeout((() => {
                  IF = null, KF(!1)
                }), 3e3)))
              },
              sF = oF.k.subscribe("appManagerUpdated|activeInputDevice", (() => {
                KF(!0)
              })),
              AF = (0, rs.onVisitStarted)((() => {
                cF = 0, KF(!0)
              }));
            return () => {
              oF.k.unsubscribe(sF), AF(), null !== IF && clearTimeout(IF)
            }
          })(),
          iF = uF.h.onFrame(((FF, cF, IF) => {
            const KF = (0, QF.o)(FF, IF);
            GF.b.dispatch(FF, cF, KF)
          }));
        let rF = null !== (FF = null === (cF = uF.h.getActivePad()) || void 0 === cF ? void 0 : cF.family) && void 0 !== FF ? FF : null;
        const YF = uF.h.onActivePadChanged((FF => {
            var cF, IF;
            (GF.b.reset(), (0, QF.w)(), oF.k.YG(uF.d, FF), (null !== (cF = null === FF || void 0 === FF ? void 0 : FF.family) && void 0 !== cF ? cF : null) !== rF) && (rF = null !== (IF = null === FF || void 0 === FF ? void 0 : FF.family) && void 0 !== IF ? IF : null, oF.k.YG(kF.d, (0, kF.i)()));
            !FF && (0, QF.j)() && (0, QF.z)(bF.c.get("isTouchScreen") ? "touch" : "keyboardMouse")
          })),
          zF = () => {
            "visible" !== document.visibilityState && GF.b.clear()
          },
          BF = () => {
            GF.b.clear()
          };
        document.addEventListener("visibilitychange", zF), window.addEventListener("blur", BF), uF.h.start(), (0, us.k)();
        const SF = null;
        return () => {
          IF(), KF(), sF(), AF(), iF(), YF(), document.removeEventListener("visibilitychange", zF), window.removeEventListener("blur", BF), uF.h.stop(), null === SF || void 0 === SF || SF()
        }
      }), []), (0, HF.jsxs)("div", {
        className: "ControllerRoot",
        children: [(0, HF.jsx)(Ps, {}), (0, HF.jsx)(hs, {}), (0, HF.jsx)(ms, {}), (0, HF.jsx)(dA, {}), (0, HF.jsx)(ou, {}), (0, HF.jsx)(Bu, {}), (0, HF.jsx)(Ju, {})]
      })),
      tu = () => Su.featureFlags.useControllerSupport ? (0, HF.jsx)(Vu, {}) : null;
    var Ru = IF(10193),
      pu = IF(10819);
    const fu = new Set(us.i),
      Mu = FF => `${pu.m}${(0,kF.j)()}/${FF}`,
      eu = FF => {
        if (!(0, pu.k)(FF)) return null;
        const [cF, IF] = FF.slice(pu.m.length).split("/");
        return (0, Ru.f)(cF) && fu.has(IF) ? (0, us.h)(cF, IF) : null
      };
    var Du = IF(10826);
    const Lu = () => {
        const {
          t: FF
        } = (0, sF.F)(), cF = (0, QF.A)(), {
          gameState: IF,
          isUiHidden: KF
        } = (0, bF.n)(["gameState", "isUiHidden"]), {
          hideButtonHints: AF,
          sneakMode: uF
        } = (0, kF.l)(), [iF, oF] = (0, XF.useState)(Du.b);
        return (0, Bs.e)(qs.o, oF), cF && !KF && "inGame" === IF && iF ? (0, HF.jsxs)("div", {
          className: "PadSneakChip SmallTextBold",
          children: [!AF && (0, HF.jsx)(fs, {
            glyph: (0, rF.g)("toggle" === uF ? "sneak" : "sneakToggle")
          }), (0, HF.jsx)("span", {
            children: FF("controller:gameplaySneaking")
          })]
        }) : null
      },
      Cu = 12,
      xu = FF => {
        let {
          trigger: cF,
          className: IF,
          children: KF
        } = FF;
        const sF = (0, XF.useRef)(null);
        return (0, XF.useEffect)((() => {
          let FF = 0;
          const IF = LF(cF, "y"),
            KF = () => {
              FF = requestAnimationFrame(KF);
              const AF = sF.current;
              if (!AF || null === cF || void 0 === cF || !cF.isConnected) return;
              const {
                left: uF,
                top: iF
              } = function(FF, cF, IF) {
                let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                  sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const AF = FF.left + FF.width / 2,
                  uF = Math.max(Cu, IF.width - Cu - cF.width),
                  iF = Math.min(Math.max(AF - cF.width / 2, Cu), uF),
                  bF = IF.height - KF;
                let oF = 0,
                  rF = bF;
                if (sF) {
                  const FF = Math.max(0, sF.top),
                    KF = Math.min(bF, sF.bottom);
                  KF - FF >= Math.max(IF.height / 2, cF.height + 24) && (oF = FF, rF = KF)
                }
                const GF = FF.top + FF.height / 2 < (oF + rF) / 2 ? rF - Cu - cF.height : oF + Cu;
                return {
                  left: iF,
                  top: Math.max(Cu, GF)
                }
              }(cF.getBoundingClientRect(), {
                width: AF.offsetWidth,
                height: AF.offsetHeight
              }, {
                width: window.innerWidth,
                height: window.innerHeight
              }, parseFloat(document.documentElement.style.getPropertyValue(hA)) || 0, null !== IF && void 0 !== IF && IF.isConnected ? IF.getBoundingClientRect() : null);
              AF.style.transform = `translate3d(${Math.round(uF)}px, ${Math.round(iF)}px, 0)`, AF.style.visibility = "visible"
            };
          return KF(), () => {
            cancelAnimationFrame(FF)
          }
        }), [cF]), (0, HF.jsx)("div", {
          ref: sF,
          className: IF,
          style: {
            position: "fixed",
            left: 0,
            top: 0,
            visibility: "hidden"
          },
          children: KF
        })
      };
    var au = IF(1625),
      qu = IF(10829),
      Pu = IF(1714),
      Tu = IF(3802),
      du = IF(10837),
      Xu = IF(10842);
    const yu = {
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
      lu = () => {
        const {
          t: FF
        } = (0, sF.F)(), cF = (0, QF.A)(), IF = (0, qu.c)(), KF = (0, Hs.e)("_tasks"), AF = (0, Hs.e)("_availableLeaderboards");
        if (!cF) return null;
        const uF = (FF => {
          let {
            hasShop: cF,
            hasTasksOrLeaderboards: IF,
            canInvite: KF
          } = FF;
          const sF = [];
          return cF && sF.push("shop"), IF && sF.push("tasks"), KF && sF.push("invite"), sF.push("leave"), sF
        })({
          hasShop: IF,
          hasTasksOrLeaderboards: !(!KF && !AF),
          canInvite: (0, Tu.e)()
        });
        return (0, HF.jsx)("div", {
          className: "PadLobbyShortcuts",
          children: uF.map((cF => {
            const {
              icon: IF,
              labelKey: KF
            } = yu[cF], sF = "leave" === cF ? Pu.J : Pu.e;
            return (0, HF.jsx)(sF, {
              className: "PadLobbyShortcut",
              onClick: () => {
                (FF => {
                  switch (FF) {
                    case "shop":
                      return oF.k.YG(Xu.i), void bF.c.set({
                        openEverythingMenuName: iI.q.SHOP
                      });
                    case "tasks":
                      return void oF.k.YG("toggleMenu", "retentionFeatures");
                    case "invite":
                      return void(0, Tu.g)();
                    case "leave":
                      (0, du.e)()
                  }
                })(cF)
              },
              children: (0, HF.jsxs)("div", {
                className: "PadLobbyShortcutInner",
                children: [(0, HF.jsx)(au.b, {
                  name: IF
                }), (0, HF.jsx)("span", {
                  children: FF(KF)
                })]
              })
            }, cF)
          }))
        })
      };
    var Hu = IF(2266);
    const Ou = YF.G,
      Uu = ["forward", "backward", "left", "right", "sprint"],
      hu = FF => FF.ctrlKey || FF.altKey || "Alt" === FF.key || "ArrowUp" === FF.key || "ArrowDown" === FF.key || "Tab" === FF.code || "/" === FF.key || "Slash" === FF.code;
    class mu {
      constructor() {
        this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(YF._).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
      }
      setArmed(FF) {
        this.armed = FF
      }
      blocksGameplay() {
        return this.armed || this.consumeNextFrame
      }
      onKeyDown(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return !this.armed || cF ? !FF.repeat && this.swallowedKeys.delete(FF.code) ? {
          swallow: !1,
          continues: !1
        } : {
          swallow: this.swallowedKeys.has(FF.code),
          continues: !1
        } : "Escape" === FF.key || FF.repeat && !this.swallowedKeys.has(FF.code) ? {
          swallow: !1,
          continues: !1
        } : IF ? {
          swallow: !1,
          continues: !0
        } : (this.swallowedKeys.add(FF.code), {
          swallow: !0,
          continues: (0, QF.f)(FF)
        })
      }
      onKeyUp(FF) {
        return this.swallowedKeys.delete(FF.code)
      }
      forgetKeys() {
        this.swallowedKeys.clear()
      }
      onPadFrame(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          KF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const sF = (0, YF.x)(FF.values, this.previousHeld),
          AF = null === IF ? -1 : (0, YF.r)(IF),
          uF = AF >= 0 && sF[AF] && !this.previousHeld[AF],
          iF = sF.some(((FF, cF) => FF && !this.previousHeld[cF] && cF !== AF)),
          bF = Math.hypot(FF.leftStick.x, FF.leftStick.y) >= Ou,
          oF = Math.hypot(FF.rightStick.x, FF.rightStick.y) >= Ou,
          rF = bF && !this.leftStickWasPressed || oF && !this.rightStickWasPressed;
        this.previousHeld = sF, this.leftStickWasPressed = bF, this.rightStickWasPressed = oF;
        let GF = !1;
        this.consumeNextFrame && (this.consumeNextFrame = !1, GF = !0);
        const kF = !cF && uF && !KF,
          QF = !kF && this.armed && !cF && (iF || rF);
        return (kF || QF) && (this.consumeNextFrame = !0, this.consumeAfterContinue = QF, GF = !0), {
          continues: QF,
          back: kF,
          consumeHeld: GF
        }
      }
      consumeLeavesMoveStick() {
        return this.consumeAfterContinue
      }
    }
    const nu = new Set([...Hu.k, ...Hu.y]),
      Zu = FF => ((FF, cF, IF) => {
        const KF = Object.keys(cF).filter((KF => !IF.has(KF) && cF[KF].includes(FF)));
        return KF.length > 0 && KF.every((FF => Uu.includes(FF)))
      })(FF, Hu.u, nu),
      ju = (FF, cF, IF) => {
        const KF = new mu,
          sF = FF => {
            if (!FF.isTrusted) return;
            const {
              swallow: IF,
              continues: sF
            } = KF.onKeyDown(FF, !(0, QF.F)(FF) || (0, Fs.f)() || (0, bI.n)(), Zu(FF.code));
            IF && (FF.stopImmediatePropagation(), hu(FF) && FF.preventDefault()), sF && ((0, QF.z)("keyboardMouse"), cF())
          },
          AF = FF => {
            FF.isTrusted && KF.onKeyUp(FF) && (FF.stopImmediatePropagation(), hu(FF) && FF.preventDefault())
          },
          iF = () => {
            KF.forgetKeys()
          };
        window.addEventListener("keydown", sF, !0), window.addEventListener("keyup", AF, !0), window.addEventListener("blur", iF);
        const bF = uF.h.onFrame((FF => {
            const sF = GF.b.getActiveConsumerName(),
              AF = IF(),
              uF = AF ? (0, rF.g)("menuBack") : null,
              iF = null !== sF && "gameplay" !== sF,
              {
                continues: bF,
                back: oF,
                consumeHeld: YF
              } = KF.onPadFrame(FF, iF, uF, (0, QF.k)(FF));
            if (YF) {
              const FF = (0, kF.i)().swapSticks ? "right" : "left";
              GF.b.consumeAllHeld(KF.consumeLeavesMoveStick() ? FF : null)
            }
            oF ? null === AF || void 0 === AF || AF() : bF && cF()
          })),
          oF = (0, Fs.j)(`pressToContinue:${FF}`, (() => KF.blocksGameplay()));
        return {
          setArmed: FF => {
            KF.setArmed(FF)
          },
          dispose: () => {
            window.removeEventListener("keydown", sF, !0), window.removeEventListener("keyup", AF, !0), window.removeEventListener("blur", iF), bF(), oF()
          }
        }
      };
    var Nu = IF(6714),
      wu = IF(5201),
      Eu = IF(4942),
      gu = IF(10197);
    const Wu = FF => {
        let {
          text: cF
        } = FF;
        return (0, HF.jsx)("div", {
          className: "ControllerSettingsHeading",
          children: cF
        })
      },
      vu = FF => {
        let {
          label: cF,
          hint: IF,
          options: KF,
          value: AF,
          onChange: uF
        } = FF;
        const {
          t: iF
        } = (0, sF.F)();
        return (0, HF.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, HF.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: [(0, HF.jsxs)("div", {
              className: "ControllerChoiceText",
              children: [(0, HF.jsx)("div", {
                className: "SliderText",
                children: cF
              }), IF && (0, HF.jsx)("div", {
                className: "ControllerSettingsHint",
                children: IF
              })]
            }), (0, HF.jsx)(Eu.e, {
              options: KF.map((FF => ({
                label: "label" in FF ? FF.label : iF(FF.labelKey),
                value: FF.value
              }))),
              value: AF,
              onChange: FF => {
                uF(FF.value)
              }
            })]
          })
        })
      },
      Fi = FF => {
        let {
          settingKey: cF,
          label: IF,
          range: KF,
          format: sF
        } = FF;
        const AF = (0, kF.l)();
        return (0, HF.jsx)(Nu.h, {
          name: IF,
          min: KF.min,
          max: KF.max,
          step: KF.step,
          padStep: KF.step,
          initValue: AF[cF],
          format: sF,
          onChange: FF => {
            (0, kF.k)({
              [cF]: (0, gu.w)(FF, KF)
            })
          }
        })
      };
    var ci = IF(10844),
      Ii = IF(10848);
    const Ki = FF => FF instanceof DOMException && ("SecurityError" === FF.name || "NotAllowedError" === FF.name),
      si = FF => {
        const [cF] = [...FF.controllers].sort(((FF, cF) => Ii.t[FF] - Ii.t[cF]));
        return Ii.p[cF]
      },
      Ai = FF => {
        (0, ci.b)().allowPhoneMotion().catch((cF => {
          FF && Ki(cF) ? FF() : console.warn("Could not enable the motion sensor", cF)
        }))
      },
      ui = {
        waiting: "controller:settingsGyroPhoneWaiting",
        noSensor: "controller:settingsGyroPhoneNoSensor",
        on: "controller:settingsGyroPhoneOn",
        denied: "controller:settingsGyroPhoneDenied"
      },
      ii = FF => {
        let {
          status: cF
        } = FF;
        const {
          t: IF
        } = (0, sF.F)(), [KF, AF] = (0, XF.useState)(null), uF = `${cF.controllers.join(",")}|${cF.phoneMotion}`;
        (0, XF.useEffect)((() => {
          AF(null)
        }), [uF]);
        const iF = () => {
          (0, ci.b)().connectController().then((FF => {
            AF(FF > 0 ? "openFailed" : null)
          })).catch((FF => {
            Ki(FF) ? AF("needsClick") : console.warn("Could not connect motion controller", FF)
          }))
        };
        if (cF.hidSupported) {
          let FF = IF("controller:settingsGyroConnectHint");
          return "needsClick" === KF ? FF = IF("controller:settingsGyroConnectNeedsClick") : "openFailed" === KF ? FF = IF("controller:settingsGyroOpenFailed") : cF.controllers.length > 0 && (FF = IF("controller:settingsGyroConnected", {
            name: si(cF)
          })), (0, HF.jsx)("div", {
            className: "SettingBox ControllerChoiceSetting",
            children: (0, HF.jsxs)("div", {
              className: "ControllerChoiceRow",
              children: [(0, HF.jsx)("div", {
                className: "ControllerSettingsHint",
                children: FF
              }), (0, HF.jsx)(Pu.e, {
                onClick: iF,
                children: IF("controller:settingsGyroConnect")
              })]
            })
          })
        }
        if ("needsPermission" === cF.phoneMotion) return (0, HF.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, HF.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: ["needsTap" === KF && (0, HF.jsx)("div", {
              className: "ControllerSettingsHint",
              children: IF("controller:settingsGyroAllowNeedsTap")
            }), (0, HF.jsx)(Pu.e, {
              onClick: () => {
                Ai((() => {
                  AF("needsTap")
                }))
              },
              children: IF("controller:settingsGyroAllowMotion")
            })]
          })
        });
        const bF = ui[cF.phoneMotion];
        return bF ? (0, HF.jsx)("div", {
          className: "ControllerSettingsHint",
          children: IF(bF)
        }) : null
      },
      bi = () => {
        const {
          t: FF
        } = (0, sF.F)(), cF = (0, kF.l)(), IF = (0, ci.d)(), KF = (0, QF.B)(), AF = !IF.hidSupported && IF.phoneSupported && !IF.padConnected, uF = (IF.hidSupported || IF.phoneSupported) && !AF, iF = (0, rF.g)("pause");
        return (0, HF.jsxs)(HF.Fragment, {
          children: [(0, HF.jsx)(Wu, {
            text: FF("controller:settingsGyro")
          }), AF && (0, HF.jsx)("div", {
            className: "ControllerSettingsHint",
            children: FF("controller:settingsGyroPhoneNeedsController")
          }), !uF && !AF && (0, HF.jsx)("div", {
            className: "ControllerSettingsHint",
            children: FF(IF.hidBlocked || IF.phoneBlocked ? "controller:settingsGyroBlocked" : "controller:settingsGyroUnsupported")
          }), uF && (0, HF.jsx)(Nu.c, {
            label: FF(IF.hidSupported ? "controller:settingsGyroToggle" : "controller:settingsGyroTogglePhone"),
            checked: cF.gyroAiming,
            onClick: FF => {
              var cF, IF;
              (0, kF.k)({
                gyroAiming: FF
              });
              const KF = null === (cF = null === (IF = navigator.userActivation) || void 0 === IF ? void 0 : IF.isActive) || void 0 === cF || cF;
              if (!FF || !KF) return;
              const sF = (0, ci.b)(),
                AF = sF.getStatus();
              AF.hidSupported ? sF.connectControllerIfNoneGranted().catch((FF => {
                console.warn("Motion controller picker unavailable", FF)
              })) : "needsPermission" === AF.phoneMotion && Ai()
            },
            circleInfoText: FF(IF.hidSupported ? "controller:settingsGyroToggleInfo" : "controller:settingsGyroToggleInfoPhone")
          }), uF && IF.hidSupported && (0, HF.jsx)("div", {
            className: "ControllerSettingsHint",
            children: FF("controller:settingsGyroSteamHint")
          }), uF && cF.gyroAiming && (0, HF.jsxs)(HF.Fragment, {
            children: [(0, HF.jsx)(ii, {
              status: IF
            }), (0, HF.jsx)(Fi, {
              settingKey: "gyroSensitivity",
              label: FF("controller:settingsGyroSensitivity"),
              range: gu.S,
              format: gu.K
            }), (0, HF.jsx)(vu, {
              label: FF("controller:settingsGyroActivation"),
              hint: "aiming" === cF.gyroActivation && (0, HF.jsx)(wu.c, {
                text: FF("controller:settingsGyroAimingHint", {
                  button: wu.f
                }),
                glyph: (0, rF.g)("use")
              }),
              options: gu.O,
              value: cF.gyroActivation,
              onChange: FF => {
                (0, kF.k)({
                  gyroActivation: FF
                })
              }
            }), "button" === cF.gyroActivation && (0, HF.jsx)(vu, {
              label: FF("controller:settingsGyroButton"),
              hint: FF("controller:settingsGyroButtonHint"),
              options: gu.p.filter((FF => FF !== iF || FF === cF.gyroButton)).map((FF => ({
                label: ps(KF, FF),
                value: FF
              }))),
              value: cF.gyroButton,
              onChange: FF => {
                (0, kF.k)({
                  gyroButton: FF
                })
              }
            })]
          })]
        })
      };
    var oi = IF(2196);
    const ri = () => {
      const {
        t: FF
      } = (0, sF.F)(), cF = (0, kF.l)(), IF = (0, QF.B)();
      return (0, HF.jsxs)(HF.Fragment, {
        children: [(0, HF.jsx)(Wu, {
          text: FF("controller:settingsAccessibility")
        }), (0, HF.jsx)(Nu.c, {
          label: FF("controller:settingsSwapConfirmBack"),
          checked: (0, rF.I)(cF.swapConfirmBack, IF),
          onClick: FF => {
            (0, kF.k)({
              swapConfirmBack: FF === (0, rF.I)(null, IF) ? null : FF
            }), oi.j.showMessage({
              translationKey: "controller:settingsSwapToast"
            })
          },
          circleInfoText: FF("controller:settingsSwapConfirmBackInfo")
        }), (0, HF.jsx)(vu, {
          label: FF("controller:settingsButtonRepeat"),
          hint: FF("controller:settingsButtonRepeatHint"),
          options: gu.n,
          value: cF.buttonRepeat,
          onChange: FF => {
            (0, kF.k)({
              buttonRepeat: FF
            })
          }
        }), (0, HF.jsx)(vu, {
          label: FF("controller:settingsTapHoldTime"),
          hint: FF("controller:settingsTapHoldTimeHint"),
          options: gu.ub,
          value: cF.tapHoldTime,
          onChange: FF => {
            (0, kF.k)({
              tapHoldTime: FF
            })
          }
        }), (0, HF.jsx)(vu, {
          label: FF("controller:settingsEmoteButton"),
          hint: FF("wheel" === cF.emoteButton ? "controller:settingsEmoteButtonWheelHint" : "controller:settingsEmoteButtonTapHoldHint"),
          options: gu.E,
          value: cF.emoteButton,
          onChange: FF => {
            (0, kF.k)({
              emoteButton: FF
            })
          }
        }), (0, HF.jsx)(vu, {
          label: FF("controller:settingsAttackMode"),
          hint: FF("toggle" === cF.attackMode ? "controller:settingsAttackToggleHint" : "controller:settingsAttackHoldHint"),
          options: gu.k,
          value: cF.attackMode,
          onChange: FF => {
            (0, kF.k)({
              attackMode: FF
            })
          }
        }), (0, HF.jsx)(Nu.c, {
          label: FF("controller:settingsLargePointer"),
          checked: cF.largePointer,
          onClick: FF => {
            (0, kF.k)({
              largePointer: FF
            })
          },
          circleInfoText: FF("controller:settingsLargePointerInfo")
        })]
      })
    };
    var Gi = IF(10854);
    const ki = new class {
        constructor(FF) {
          this.router = FF, this.current = null
        }
        claim(FF, cF) {
          const IF = this.current;
          IF && (this.current = null, IF.release(), IF.onTakenOver());
          const KF = this.router.register({
              ...FF,
              name: "capture"
            }),
            sF = {
              release: KF,
              onTakenOver: cF
            };
          return this.current = sF, () => {
            this.current === sF && (this.current = null), KF()
          }
        }
      }(GF.b),
      Qi = FF => {
        (0, XF.useEffect)((() => {
          if (!FF) return;
          const cF = FF();
          let IF = !1;
          const KF = () => {
              IF || (IF = !0, cF.onEnd())
            },
            sF = ki.claim({
              isActive: () => !IF,
              onFrame: FF => {
                cF.onFrame(FF, KF)
              }
            }, KF),
            AF = void 0 === cF.timeoutMs ? void 0 : window.setTimeout(KF, cF.timeoutMs),
            uF = FF => {
              "Escape" === FF.key && (FF.preventDefault(), FF.stopPropagation(), KF())
            };
          return window.addEventListener("keydown", uF, !0), () => {
            IF = !0, sF(), window.clearTimeout(AF), window.removeEventListener("keydown", uF, !0)
          }
        }), [FF])
      },
      Yi = FF => {
        let {
          row: cF,
          capturing: IF,
          onCapture: KF,
          holdFillRef: AF,
          onRebind: uF,
          swapped: iF
        } = FF;
        const {
          t: bF
        } = (0, sF.F)();
        if ("fixed" === cF.kind) return (0, HF.jsx)("div", {
          className: "ControlRow PadControlRow PadControlRowFixed",
          children: (0, HF.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, HF.jsx)("div", {
              className: "ControlName",
              children: bF(cF.labelKey)
            }), (0, HF.jsx)("div", {
              className: "ControlBindingsContainer",
              children: (0, HF.jsx)("div", {
                className: "ControlBindingsList",
                children: (0, HF.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  children: (0, HF.jsx)(fs, {
                    glyph: "move" === cF.stick ? (0, rF.q)() : (0, rF.o)()
                  })
                })
              })
            })]
          })
        });
        const {
          action: oF
        } = cF, GF = (0, rF.g)(oF), kF = (0, rF.k)(oF), QF = GF !== kF && (0, rF.b)(oF, kF);
        return (0, HF.jsxs)("div", {
          className: lF()("ControlRow PadControlRow", {
            Capturing: IF
          }),
          children: [(0, HF.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, HF.jsx)("div", {
              className: "ControlName",
              children: bF(gu.f[oF])
            }), (0, HF.jsxs)("div", {
              className: "ControlBindingsContainer",
              children: [!IF && (0, HF.jsxs)("div", {
                className: "ControlBindingsList",
                children: [(0, HF.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    KF(oF)
                  },
                  children: (0, HF.jsx)(fs, {
                    glyph: GF
                  })
                }), QF && (0, HF.jsx)("div", {
                  className: "ControlBinding PadBindingReset",
                  title: bF("controller:settingsReset"),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    uF(oF, kF)
                  },
                  children: (0, HF.jsx)(au.b, {
                    name: "arrows-rotate"
                  })
                })]
              }), IF && (0, HF.jsxs)("div", {
                className: "ControlBindingAddInput",
                children: [(0, HF.jsxs)("div", {
                  className: "PadCaptureBox",
                  children: [(0, HF.jsx)("span", {
                    children: bF("controller:settingsCapturePrompt")
                  }), (0, HF.jsx)("div", {
                    ref: AF,
                    className: "PadCaptureHoldFill"
                  })]
                }), (0, HF.jsx)("div", {
                  className: "ControlBindingAddCancel",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    KF(null)
                  },
                  children: "\xd7"
                })]
              }), IF && (0, HF.jsx)("div", {
                className: "PadCaptureHint",
                children: (0, HF.jsx)(wu.c, {
                  text: bF((0, rF.b)(oF, (0, rF.g)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
                    button: wu.f
                  }),
                  glyph: (0, rF.g)("menuBack")
                })
              })]
            })]
          }), iF.map((FF => (0, HF.jsx)("div", {
            className: "ControlRowWarning PadSwapNotice",
            children: (0, HF.jsx)(wu.c, {
              text: bF("controller:settingsSwapNotice", {
                action: bF(gu.f[FF]),
                button: wu.f
              }),
              glyph: (0, rF.g)(FF)
            })
          }, FF))), IF && (0, HF.jsx)("div", {
            className: "PadCaptureTimer",
            style: {
              animationDuration: `${gu.s}ms`
            }
          })]
        })
      },
      zi = [],
      Bi = FF => {
        let {
          layoutSetting: cF
        } = FF;
        const {
          t: IF
        } = (0, sF.F)(), KF = (0, kF.l)();
        (0, QF.B)();
        const AF = (0, XF.useRef)(null),
          [uF, iF] = (0, XF.useState)(null),
          bF = (0, XF.useCallback)(((FF, cF) => {
            const IF = (0, kF.i)().bindings;
            (0, rF.C)(FF, cF);
            const KF = (0, rF.t)(IF, FF);
            iF(KF.length > 0 ? {
              action: FF,
              swapped: KF
            } : null)
          }), []),
          [oF, zF] = ((FF, cF) => {
            const [IF, KF] = (0, XF.useState)(null), sF = (0, XF.useMemo)((() => IF ? () => {
              const sF = (0, rF.g)("menuBack"),
                AF = new gu.c(sF, (0, rF.g)("menuConfirm"), (FF => (0, rF.b)(IF, FF)));
              return {
                onFrame: (KF, uF) => {
                  var iF;
                  const bF = KF.frame.timestampMs,
                    oF = AF.update({
                      ...KF,
                      isDown: FF => (0, YF.Q)(KF.frame.values, FF)
                    }, bF);
                  null === (iF = FF.current) || void 0 === iF || iF.style.setProperty("width", 100 * AF.getBindHoldProgress(bF) + "%"), oF && ("bind" === oF.kind ? (GF.b.consumeButton(oF.button), cF(IF, oF.button)) : GF.b.consumeButton(sF), uF())
                },
                onEnd: () => {
                  KF(null)
                },
                timeoutMs: gu.s
              }
            } : null), [IF, FF, cF]);
            return Qi(sF), [IF, KF]
          })(AF, bF),
          BF = FF => {
            FF && iF(null), zF(FF)
          };
        (0, XF.useEffect)((() => {
          if (!uF) return;
          const FF = window.setTimeout((() => {
            iF(null)
          }), gu.qb);
          return () => {
            window.clearTimeout(FF)
          }
        }), [uF]);
        const JF = !KF.swapSticks && 0 === Object.keys(KF.bindings).length;
        return (0, HF.jsxs)("div", {
          className: "ControlsContainer PadControlsContainer",
          children: [(0, HF.jsx)("div", {
            className: "SliderText",
            children: IF("controller:settingsRemap")
          }), (0, HF.jsx)("div", {
            className: "ControllerSettingsHint",
            children: IF("controller:settingsRemapHint")
          }), (0, HF.jsx)(Pu.J, {
            className: "ResetBindingsButton PadResetAllButton",
            disabled: JF,
            onClick: () => {
              BF(null), iF(null), (0, rF.F)()
            },
            children: IF("controller:settingsResetAll")
          }), cF, gu.kb.map(((FF, cF) => (0, HF.jsx)(Gi.e, {
            title: IF(FF.titleKey),
            defaultOpen: 0 === cF,
            children: FF.rows.map((FF => (0, HF.jsx)(Yi, {
              row: FF,
              capturing: "action" === FF.kind && FF.action === oF,
              onCapture: BF,
              holdFillRef: AF,
              onRebind: bF,
              swapped: "action" === FF.kind && (null === uF || void 0 === uF ? void 0 : uF.action) === FF.action ? uF.swapped : zi
            }, "action" === FF.kind ? FF.action : FF.labelKey)))
          }, FF.titleKey)))]
        })
      },
      Ji = FF => {
        let {
          deadzone: cF,
          dotRef: IF,
          labelKey: KF
        } = FF;
        const {
          t: AF
        } = (0, sF.F)();
        return (0, HF.jsxs)("div", {
          className: "ControllerTesterStick",
          children: [(0, HF.jsxs)("div", {
            className: "ControllerTesterStickCircle",
            children: [(0, HF.jsx)("div", {
              className: "ControllerTesterDeadzone",
              style: {
                width: 100 * cF + "%",
                height: 100 * cF + "%"
              }
            }), (0, HF.jsx)("div", {
              ref: IF,
              className: "ControllerTesterDot"
            })]
          }), (0, HF.jsx)("div", {
            className: "ControllerTesterStickLabel",
            children: AF(KF)
          })]
        })
      },
      Si = (FF, cF, IF, KF) => {
        var sF;
        FF && (FF.style.left = 50 + 50 * Math.max(-1, Math.min(1, cF.x)) + "%", FF.style.top = 50 + 50 * Math.max(-1, Math.min(1, cF.y)) + "%", null === (sF = FF.parentElement) || void 0 === sF || sF.classList.toggle("Active", KF || Math.hypot(cF.x, cF.y) > IF))
      },
      Vi = FF => {
        const cF = {
            deadzone: FF.moveDeadzone,
            labelKey: "controller:settingsActionMove"
          },
          IF = {
            deadzone: FF.lookDeadzone,
            labelKey: "controller:settingsActionLook"
          };
        return FF.swapSticks ? {
          left: IF,
          right: cF
        } : {
          left: cF,
          right: IF
        }
      },
      ti = () => {
        const {
          t: FF
        } = (0, sF.F)(), cF = (() => {
          const [FF, cF] = (0, XF.useState)((() => uF.h.getActivePad()));
          return (0, Bs.e)(uF.d, (() => {
            cF(uF.h.getActivePad())
          })), FF
        })(), IF = Vi((0, kF.l)()), KF = (0, XF.useRef)(null), AF = (0, XF.useRef)(null), iF = (0, XF.useRef)([]), bF = (0, XF.useRef)(null), oF = (0, XF.useRef)(null), [QF, zF] = (FF => {
          const [cF, IF] = (0, XF.useState)(!1), KF = (0, XF.useMemo)((() => cF ? () => {
            const cF = (0, rF.g)("menuBack"),
              KF = new gu.d;
            return {
              onFrame: (IF, sF) => {
                var AF;
                const uF = KF.update({
                  pressed: IF.wasPressed(cF),
                  nu: IF.isHeld(cF)
                }, IF.frame.timestampMs);
                null === (AF = FF.current) || void 0 === AF || AF.style.setProperty("width", 100 * uF + "%"), uF >= 1 && (GF.b.consumeButton(cF), sF())
              },
              onEnd: () => {
                IF(!1)
              }
            }
          } : null), [cF, FF]);
          return Qi(KF), [cF, IF]
        })(AF);
        (0, XF.useEffect)((() => {
          const FF = FF => {
            for (const IF of YF.bb) {
              const cF = (0, YF.r)(IF),
                KF = iF.current[cF];
              if (!KF) continue;
              const sF = FF.values[cF];
              KF.classList.toggle("Pressed", sF >= YF.G), (0, YF.R)(cF) && KF.style.setProperty("--trigger-fill", `${Math.round(100*sF)}%`)
            }
            const cF = Vi((0, kF.i)());
            Si(bF.current, FF.leftStick, cF.left.deadzone, FF.values[(0, YF.r)("LS")] >= YF.G), Si(oF.current, FF.rightStick, cF.right.deadzone, FF.values[(0, YF.r)("RS")] >= YF.G)
          };
          return cF || FF((0, YF.D)()), uF.h.onFrame(FF)
        }), [cF]), (0, XF.useEffect)((() => {
          cF || zF(!1)
        }), [cF, zF]), (0, XF.useEffect)((() => {
          var FF;
          QF && (null === (FF = KF.current) || void 0 === FF || FF.scrollIntoView({
            block: "nearest"
          }))
        }), [QF]);
        const BF = gu.gb.find((FF => FF.value === (null === cF || void 0 === cF ? void 0 : cF.family)));
        return (0, HF.jsxs)("div", {
          ref: KF,
          className: lF()("SettingBox ControllerTester", {
            Testing: QF
          }),
          children: [(0, HF.jsxs)("div", {
            className: "ControllerTesterHeader",
            children: [(0, HF.jsxs)("div", {
              className: "ControllerTesterInfo",
              children: [cF && (0, HF.jsx)("div", {
                children: FF("controller:settingsTesterFamily", {
                  family: BF ? FF(BF.labelKey) : cF.family
                })
              }), cF && (0, HF.jsx)("div", {
                className: "ControllerTesterPadId",
                children: cF.id
              }), !cF && (0, HF.jsx)("div", {
                children: FF("controller:settingsTesterNoPad")
              })]
            }), (cF || QF) && (0, HF.jsx)(Pu.e, {
              className: "ControllerTesterToggle",
              onClick: () => {
                zF(!QF)
              },
              children: FF(QF ? "controller:settingsTesterStop" : "controller:settingsTesterStart")
            })]
          }), cF && !QF && (0, HF.jsx)("div", {
            className: "ControllerSettingsHint",
            children: FF("controller:settingsTesterHint")
          }), QF && (0, HF.jsxs)("div", {
            className: "ControllerTesterBanner",
            children: [(0, HF.jsx)(wu.c, {
              text: FF("controller:settingsTesterTesting", {
                button: wu.f
              }),
              glyph: (0, rF.g)("menuBack")
            }), (0, HF.jsx)("div", {
              ref: AF,
              className: "ControllerTesterExitFill"
            })]
          }), (0, HF.jsxs)("div", {
            className: "ControllerTesterBody",
            children: [(0, HF.jsx)(Ji, {
              deadzone: IF.left.deadzone,
              dotRef: bF,
              labelKey: IF.left.labelKey
            }), (0, HF.jsx)("div", {
              className: "ControllerTesterButtons",
              children: YF.bb.map((FF => {
                const IF = (0, YF.r)(FF);
                return (0, HF.jsx)("div", {
                  ref: FF => {
                    iF.current[IF] = FF
                  },
                  className: (0, YF.R)(IF) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
                  children: (0, HF.jsx)(fs, {
                    glyph: FF,
                    family: null === cF || void 0 === cF ? void 0 : cF.family
                  })
                }, FF)
              }))
            }), (0, HF.jsx)(Ji, {
              deadzone: IF.right.deadzone,
              dotRef: oF,
              labelKey: IF.right.labelKey
            })]
          })]
        })
      },
      Ri = (0, XF.memo)((function() {
        const {
          t: FF
        } = (0, sF.F)(), cF = (0, kF.l)(), [IF, KF] = (0, XF.useState)(!1);
        return (0, XF.useEffect)((() => {
          if (!IF) return;
          const FF = window.setTimeout((() => {
            KF(!1)
          }), gu.qb);
          return () => {
            window.clearTimeout(FF)
          }
        }), [IF]), (0, HF.jsxs)("div", {
          className: "SettingsMenuRightInner ControllerCategory",
          children: [(0, HF.jsx)(Wu, {
            text: FF("controller:settingsLook")
          }), (0, HF.jsx)(Fi, {
            settingKey: "lookSensitivityX",
            label: FF("controller:settingsLookSensitivityX"),
            range: gu.mb,
            format: gu.M
          }), (0, HF.jsx)(Fi, {
            settingKey: "lookSensitivityY",
            label: FF("controller:settingsLookSensitivityY"),
            range: gu.mb,
            format: gu.M
          }), (0, HF.jsx)(Fi, {
            settingKey: "aimLookSensitivity",
            label: FF("controller:settingsAimLookSensitivity"),
            range: gu.h,
            format: gu.M
          }), (0, HF.jsx)(vu, {
            label: FF("controller:settingsLookCurve"),
            hint: FF("controller:settingsLookCurveHint"),
            options: gu.bb,
            value: cF.lookCurve,
            onChange: FF => {
              (0, kF.k)({
                lookCurve: FF
              })
            }
          }), (0, HF.jsx)(Nu.c, {
            label: FF("controller:settingsInvertLookX"),
            checked: cF.invertLookX,
            onClick: FF => {
              (0, kF.k)({
                invertLookX: FF
              })
            }
          }), (0, HF.jsx)(Nu.c, {
            label: FF("controller:settingsInvertLookY"),
            checked: cF.invertLookY,
            onClick: FF => {
              (0, kF.k)({
                invertLookY: FF
              })
            }
          }), (0, HF.jsx)(Fi, {
            settingKey: "lookDeadzone",
            label: FF("controller:settingsLookDeadzone"),
            range: gu.A,
            format: gu.H
          }), (0, HF.jsx)(bi, {}), (0, HF.jsx)(Wu, {
            text: FF("controller:settingsMovement")
          }), (0, HF.jsx)(Fi, {
            settingKey: "moveDeadzone",
            label: FF("controller:settingsMoveDeadzone"),
            range: gu.A,
            format: gu.H
          }), (0, HF.jsx)(Nu.c, {
            label: FF("controller:settingsAutoSprint"),
            checked: cF.autoSprint,
            onClick: FF => {
              (0, kF.k)({
                autoSprint: FF
              })
            },
            circleInfoText: FF("controller:settingsAutoSprintInfo")
          }), (0, HF.jsx)(vu, {
            label: FF("controller:settingsSneak"),
            options: gu.nb,
            value: cF.sneakMode,
            onChange: FF => {
              (0, kF.k)({
                sneakMode: FF
              })
            }
          }), (0, HF.jsx)(Wu, {
            text: FF("controller:settingsButtons")
          }), (0, HF.jsx)(vu, {
            label: FF("controller:settingsPromptFamily"),
            options: gu.gb,
            value: cF.promptFamily,
            onChange: FF => {
              (0, kF.k)({
                promptFamily: FF
              })
            }
          }), (0, HF.jsx)(Nu.c, {
            label: FF("controller:settingsHideButtonHints"),
            checked: cF.hideButtonHints,
            onClick: FF => {
              (0, kF.k)({
                hideButtonHints: FF
              })
            }
          }), (0, HF.jsx)(Nu.c, {
            label: FF("controller:settingsVibration"),
            checked: cF.vibration,
            onClick: FF => {
              (0, kF.k)({
                vibration: FF
              }), FF && As("preview")
            }
          }), (0, HF.jsx)(Fi, {
            settingKey: "cursorSpeed",
            label: FF("controller:settingsCursorSpeed"),
            range: gu.y,
            format: gu.M
          }), (0, HF.jsx)(Nu.c, {
            label: FF("controller:settingsCursorMagnetism"),
            checked: cF.cursorMagnetism,
            onClick: FF => {
              (0, kF.k)({
                cursorMagnetism: FF
              })
            }
          }), (0, HF.jsx)(Nu.c, {
            label: FF("controller:settingsMenuBackToCategories"),
            checked: cF.menuBackToCategories,
            onClick: FF => {
              (0, kF.k)({
                menuBackToCategories: FF
              })
            }
          }), (0, HF.jsx)(Bi, {
            layoutSetting: (0, HF.jsxs)(HF.Fragment, {
              children: [rF.f.map((IF => (0, HF.jsx)(Nu.c, {
                label: FF(gu.Y[IF]),
                checked: (0, rF.y)(IF, cF),
                onClick: FF => {
                  KF(!(0, rF.L)(IF, FF))
                }
              }, IF))), IF && (0, HF.jsx)("div", {
                className: "PadLayoutRefusedNotice",
                role: "status",
                children: FF("controller:settingsLayoutRefusedToast")
              })]
            })
          }), (0, HF.jsx)(ri, {}), (0, HF.jsx)(Wu, {
            text: FF("controller:settingsAlternatives")
          }), (0, HF.jsx)("div", {
            className: "ControllerSettingsHint",
            children: FF("controller:settingsAlternativesHint")
          }), (0, HF.jsx)(vu, {
            label: FF("controller:settingsMenuNavigation"),
            hint: FF("controller:settingsMenuNavigationHint"),
            options: gu.cb,
            value: cF.menuNavigation,
            onChange: FF => {
              (0, kF.k)({
                menuNavigation: FF
              })
            }
          }), (0, HF.jsx)(vu, {
            label: FF("controller:settingsInventoryNavigation"),
            hint: FF("controller:settingsInventoryNavigationHint"),
            options: gu.V,
            value: cF.inventoryNavigation,
            onChange: FF => {
              (0, kF.k)({
                inventoryNavigation: FF
              })
            }
          }), (0, HF.jsx)(vu, {
            label: FF("controller:settingsQuickChat"),
            hint: FF("controller:settingsQuickChatHint"),
            options: gu.hb,
            value: cF.quickChat,
            onChange: FF => {
              (0, kF.k)({
                quickChat: FF
              })
            }
          }), (0, HF.jsx)(vu, {
            label: FF("controller:settingsLeaderboardButton"),
            hint: FF("controller:settingsLeaderboardButtonHint"),
            options: gu.ab,
            value: cF.leaderboardButton,
            onChange: FF => {
              (0, kF.k)({
                leaderboardButton: FF
              })
            }
          }), (0, HF.jsx)(Wu, {
            text: FF("controller:settingsTester")
          }), (0, HF.jsx)(ti, {})]
        })
      }));
    (0, sF.d)(KF);
    for (const Li of (0, AF.o)()) Li.connected ? uF.h.handleConnectionEvent(Li) : uF.h.handleDisconnectionEvent(Li);
    const fi = () => null !== uF.h.getActivePad(),
      Mi = () => sI.getState(),
      ei = () => sI.isSteppingSlots(),
      Di = (FF, cF) => {
        const IF = vK.getFocused();
        vK.isActive() && IF && FF.contains(IF) && vK.setFocus(cF, {
          scroll: !1
        })
      }
  },
  10170: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => bF,
      g: () => oF
    });
    var KF = IF(1679),
      sF = IF(1671);
    const AF = {
        "054c": "playstation",
        "057e": "nintendo"
      },
      uF = "28de",
      iF = new Set(["1205"]),
      bF = (FF, cF) => {
        const IF = (0, KF.e)(FF);
        if ((null === IF || void 0 === IF ? void 0 : IF.vendor) === uF) return iF.has(IF.product) ? "steamdeck" : "xbox";
        if (IF && AF[IF.vendor]) return AF[IF.vendor];
        if ((0, sF.d)(FF)) return "nintendo";
        const bF = `${FF} ${null!==cF&&void 0!==cF?cF:""}`.toLowerCase();
        return /dualsense|dualshock|playstation|sony/.test(bF) ? "playstation" : /nintendo|switch|joy-con|pro controller/.test(bF) ? "nintendo" : /steam deck/.test(bF) ? "steamdeck" : "xbox"
      },
      oF = FF => {
        var cF;
        return (null === (cF = (0, KF.e)(FF)) || void 0 === cF ? void 0 : cF.vendor) === uF
      }
  },
  10214: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => oF,
      f: () => iF
    });
    var KF = IF(10161);
    const sF = ["capture", "keyboard", "wheel", "inventory", "cursor", "focus", "gameplay"],
      AF = new Set(["capture", "gameplay"]),
      uF = ["Up", "Down", "Left", "Right"],
      iF = FF => uF.includes(FF),
      bF = .25;
    const oF = new class {
      constructor() {
        this.consumers = new Map, this.activeName = null, this.nu = new Array(KF._).fill(!1), this.previousHeld = new Array(KF._).fill(!1), this.consumedButtons = new Array(KF._).fill(!1), this.suppressedReleases = new Array(KF._).fill(!1), this.wakeOwned = new Array(KF._).fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.peek = null, this.lastFrame = (0, KF.D)()
      }
      register(FF) {
        return this.consumers.has(FF.name) && console.warn(`Controller consumer "${FF.name}" registered twice; the newer one replaces it.`), this.consumers.set(FF.name, FF), () => {
          var cF;
          this.consumers.get(FF.name) === FF && (this.activeName === FF.name ? (this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()) : (null === (cF = this.peek) || void 0 === cF ? void 0 : cF.over) === FF.name && (this.peek = null), this.consumers.delete(FF.name))
        }
      }
      getActiveConsumerName() {
        return this.activeName
      }
      isButtonHeld(FF) {
        return this.nu[(0, KF.r)(FF)]
      }
      getLastFrame() {
        return this.lastFrame
      }
      clear() {
        this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()
      }
      reset() {
        this.deactivateCurrent(), this.activeName = null, this.nu = new Array(KF._).fill(!1), this.previousHeld = new Array(KF._).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.lastFrame = (0, KF.D)()
      }
      dispatch(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.lastFrame = FF, this.previousHeld = this.nu, this.nu = (0, KF.x)(FF.values, this.previousHeld);
        for (let AF = 0; AF < KF._; AF++) this.suppressedReleases[AF] = !this.nu[AF] && this.consumedButtons[AF], this.nu[AF] || (this.consumedButtons[AF] = !1), this.wakeOwned[AF] && (this.nu[AF] ? (this.consumedButtons[AF] = !0, this.wakeOwned[AF] = !1) : FF.values[AF] < KF.Z && (this.wakeOwned[AF] = !1));
        Math.hypot(FF.leftStick.x, FF.leftStick.y) < bF && (this.leftStickConsumed = !1), Math.hypot(FF.rightStick.x, FF.rightStick.y) < bF && (this.rightStickConsumed = !1);
        const sF = this.pickActive();
        if ((null === sF || void 0 === sF ? void 0 : sF.name) !== this.activeName) {
          var uF, iF, oF, rF, GF, kF;
          const FF = this.activeName,
            cF = {
              left: !this.leftStickConsumed,
              right: !this.rightStickConsumed
            },
            IF = null !== (uF = null === sF || void 0 === sF || null === (iF = sF.peek) || void 0 === iF ? void 0 : iF.call(sF)) && void 0 !== uF ? uF : null,
            AF = null === FF && !!IF && !(null === (oF = this.consumers.get(IF.over)) || void 0 === oF || !oF.onPeekFrame),
            bF = IF && (IF.over === FF || AF) ? IF : null,
            QF = null !== this.peek && this.peek.over === (null === sF || void 0 === sF ? void 0 : sF.name) ? this.peek : null;
          this.deactivateCurrent(null !== bF, null !== QF), this.activeName = null !== (rF = null === sF || void 0 === sF ? void 0 : sF.name) && void 0 !== rF ? rF : null, null === FF || this.handOffPending || this.consumeAllHeld();
          const YF = null === (GF = null !== bF && void 0 !== bF ? bF : QF) || void 0 === GF ? void 0 : GF.stick;
          "left" === YF && cF.left ? this.leftStickConsumed = !1 : "right" === YF && cF.right && (this.rightStickConsumed = !1), this.peek = bF, sF || null === FF ? sF && (null === (kF = this.idleResume) || void 0 === kF ? void 0 : kF.name) === sF.name && (this.idleResume.left && (this.leftStickConsumed = !1), this.idleResume.right && (this.rightStickConsumed = !1)) : this.idleResume = {
            name: FF,
            left: cF.left && this.leftStickConsumed,
            right: cF.right && this.rightStickConsumed
          }, sF && (this.idleResume = null);
          for (let sF = 0; sF < KF._; sF++) this.previousHeld[sF] && !this.nu[sF] && (this.suppressedReleases[sF] = !0)
        }
        var QF, YF;
        (this.handOffPending = !1, sF) && (IF && !AF.has(sF.name) && this.consumeWakePress(sF), sF.onFrame(this.buildInput(FF, cF, IF)), this.peek && (null === (QF = this.consumers.get(this.peek.over)) || void 0 === QF || null === (YF = QF.onPeekFrame) || void 0 === YF || YF.call(QF, this.buildInput(FF, cF, !1, this.peek.stick))))
      }
      consumeWakePress(FF) {
        for (let sF = 0; sF < KF._; sF++) {
          var cF, IF;
          const AF = KF.bb[sF];
          (null !== (cF = null === (IF = FF.wakePressActs) || void 0 === IF ? void 0 : IF.call(FF, AF)) && void 0 !== cF ? cF : uF.includes(AF)) || (this.nu[sF] ? this.consumedButtons[sF] = !0 : this.lastFrame.values[sF] >= KF.W && (this.wakeOwned[sF] = !0))
        }
      }
      pickActive() {
        for (const FF of sF) {
          const cF = this.consumers.get(FF);
          if (cF && cF.isActive()) return cF
        }
        return null
      }
      deactivateCurrent() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var IF, KF, sF, AF;
        this.activeName && (null === (IF = this.consumers.get(this.activeName)) || void 0 === IF || null === (KF = IF.onDeactivate) || void 0 === KF || KF.call(IF, FF));
        this.peek && !cF && (null === (sF = this.consumers.get(this.peek.over)) || void 0 === sF || null === (AF = sF.onDeactivate) || void 0 === AF || AF.call(sF, !1));
        this.peek = null
      }
      consumeAllHeld() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.idleResume = null;
        for (let sF = 0; sF < KF._; sF++) this.nu[sF] && (this.consumedButtons[sF] = !0);
        const {
          leftStick: cF,
          rightStick: IF
        } = this.lastFrame;
        this.leftStickConsumed = "left" !== FF && (this.leftStickConsumed || Math.hypot(cF.x, cF.y) >= bF), this.rightStickConsumed = "right" !== FF && (this.rightStickConsumed || Math.hypot(IF.x, IF.y) >= bF)
      }
      handOffHeldInput() {
        this.handOffPending = !0
      }
      consumeButton(FF) {
        const cF = (0, KF.r)(FF);
        this.nu[cF] && (this.consumedButtons[cF] = !0)
      }
      buildInput(FF, cF, IF, sF) {
        const AF = this.nu,
          uF = this.previousHeld,
          iF = sF ? new Array(KF._).fill(!0) : [...this.consumedButtons],
          bF = sF ? iF : [...this.suppressedReleases],
          oF = !this.leftStickConsumed && (!sF || "left" === sF),
          rF = !this.rightStickConsumed && (!sF || "right" === sF);
        return {
          frame: FF,
          dtMs: cF,
          isHeld: FF => {
            const cF = (0, KF.r)(FF);
            return AF[cF] && !iF[cF]
          },
          wasPressed: FF => {
            const cF = (0, KF.r)(FF);
            return AF[cF] && !uF[cF] && !iF[cF]
          },
          wasReleased: FF => {
            const cF = (0, KF.r)(FF);
            return !AF[cF] && uF[cF] && !bF[cF]
          },
          value: cF => {
            const IF = (0, KF.r)(cF);
            return iF[IF] ? 0 : FF.values[IF]
          },
          leftStick: oF ? FF.leftStick : {
            x: 0,
            y: 0
          },
          rightStick: rF ? FF.rightStick : {
            x: 0,
            y: 0
          },
          wokeDevice: IF
        }
      }
    }
  },
  10186: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => GF.e,
      h: () => GF.i,
      i: () => LF,
      j: () => CF,
      k: () => xF,
      l: () => aF
    });
    var KF = IF(83),
      sF = IF(34),
      AF = IF(1710),
      uF = IF(49),
      iF = IF(10193),
      bF = IF(10161),
      oF = IF(10181),
      rF = IF(10153),
      GF = IF(2293),
      kF = IF(10197);
    const QF = {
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
      YF = "controllerSettings",
      zF = ["bindings", "promptFamily", "hideButtonHints", "swapSticks", "swapConfirmBack", "leaderboardButton"],
      BF = ["auto", ...iF.e],
      JF = (FF, cF) => "string" === typeof cF && FF.includes(cF),
      SF = FF => cF => "number" === typeof cF && Number.isFinite(cF) ? (0, kF.w)(cF, FF) : void 0,
      VF = FF => "boolean" === typeof FF ? FF : void 0,
      tF = FF => cF => JF(FF, cF) ? cF : void 0,
      RF = {
        lookSensitivityX: SF(kF.mb),
        lookSensitivityY: SF(kF.mb),
        aimLookSensitivity: SF(kF.h),
        invertLookX: VF,
        invertLookY: VF,
        lookCurve: tF(bF.T),
        lookDeadzone: SF(kF.A),
        moveDeadzone: SF(kF.A),
        swapSticks: VF,
        autoSprint: VF,
        sneakMode: tF(["toggle", "hold"]),
        tapHoldTime: tF(["short", "medium", "long"]),
        attackMode: tF(["hold", "toggle"]),
        promptFamily: tF(BF),
        hideButtonHints: VF,
        vibration: VF,
        cursorSpeed: SF(kF.y),
        cursorMagnetism: VF,
        buttonRepeat: tF(bF.t),
        largePointer: VF,
        menuBackToCategories: VF,
        swapConfirmBack: VF,
        menuNavigation: tF(["hybrid", "focus", "cursor"]),
        inventoryNavigation: tF(["hybrid", "slot", "cursor"]),
        quickChat: tF(["wheel", "off"]),
        leaderboardButton: tF(["shop", "leaderboard"]),
        gyroAiming: VF,
        gyroSensitivity: SF(kF.S),
        gyroActivation: tF(["always", "aiming", "button"]),
        gyroButton: tF(bF.bb),
        emoteButton: tF(["tapHold", "wheel"])
      },
      pF = [{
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
      fF = FF => {
        const cF = {};
        if ("object" !== typeof FF || null === FF) return cF;
        for (const [IF, KF] of Object.entries(FF)) Object.prototype.hasOwnProperty.call(oF.j, IF) && JF(bF.bb, KF) && (cF[IF] = KF);
        return cF
      },
      MF = FF => {
        const cF = {};
        for (const IF of Object.keys(QF))("bindings" === IF ? Object.keys(FF.bindings).length > 0 : FF[IF] !== QF[IF]) && (cF[IF] = FF[IF]);
        0 !== Object.keys(cF).length ? uF.g.setItem(YF, cF) : uF.g.removeItem(YF)
      };
    let eF = (() => {
        const FF = uF.g.getItem(YF),
          cF = (FF => {
            const cF = "object" === typeof FF && null !== FF ? FF : {},
              IF = {
                ...QF,
                bindings: fF(cF.bindings)
              };
            for (const sF of Object.keys(RF)) {
              const FF = RF[sF](cF[sF]);
              void 0 !== FF && (IF[sF] = FF)
            }
            const KF = Object.keys(cF).filter((FF => !!Object.prototype.hasOwnProperty.call(QF, FF) && ("bindings" === FF ? "object" !== typeof cF.bindings || null === cF.bindings || Object.keys(cF.bindings).length !== Object.keys(IF.bindings).length : IF[FF] !== cF[FF])));
            return KF.length > 0 && console.warn(`Stored controller settings had invalid values, replaced with defaults: ${KF.join(", ")}`), IF
          })(FF);
        return null !== FF && void 0 !== FF && MF(cF), cF
      })(),
      DF = {
        ...eF,
        ...(() => {
          if ("undefined" === typeof window) return {};
          const FF = {},
            cF = new URLSearchParams(window.location.search);
          for (const {
              param: IF,
              key: KF
            }
            of pF) {
            const sF = RF[KF](cF.get(IF));
            void 0 !== sF && (FF[KF] = sF)
          }
          return FF
        })()
      };
    const LF = () => DF,
      CF = () => {
        var FF, cF;
        const IF = LF().promptFamily;
        return "auto" !== IF ? IF : null !== (FF = null === (cF = rF.h.getActivePad()) || void 0 === cF ? void 0 : cF.family) && void 0 !== FF ? FF : "xbox"
      },
      xF = FF => {
        const cF = DF;
        eF = {
          ...eF,
          ...FF
        }, MF(eF), DF = {
          ...DF,
          ...FF
        }, (FF => {
          sF.k.YG(GF.i, DF), zF.some((cF => FF[cF] !== DF[cF])) && sF.k.YG(GF.e, DF)
        })(cF)
      },
      aF = () => {
        const [FF, cF] = (0, KF.useState)(DF);
        return (0, AF.e)(GF.i, cF), FF
      }
  },
  10635: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => sF
    });
    const KF = new Set(["Alt", "AltGraph", "Meta", "OS", "AudioVolumeUp", "AudioVolumeDown", "AudioVolumeMute", "MediaPlayPause", "MediaPlay", "MediaPause", "MediaStop", "MediaTrackNext", "MediaTrackPrevious", "BrowserBack", "BrowserForward", "BrowserHome", "GoBack", "LaunchApplication1", "LaunchApplication2", "LaunchMail", "PrintScreen", "Unidentified"]),
      sF = FF => KF.has(FF)
  },
  10153: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => zF.d,
      h: () => VF
    });
    var KF = IF(10161),
      sF = IF(10170);
    const AF = .1,
      uF = .3;
    class iF {
      constructor() {
        this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
      }
      observe(FF, cF) {
        const IF = null === this.lastMs ? 0 : Math.min(Math.max(0, cF - this.lastMs), 100);
        this.lastMs = cF;
        const KF = Math.hypot(FF.x, FF.y);
        if (KF >= uF) return this.anchor = null, void(this.returning = !0);
        KF >= AF || (this.returning = !1);
        const sF = this.anchor;
        if (!sF || Math.hypot(FF.x - sF.x, FF.y - sF.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
          x: FF.x,
          y: FF.y
        }, this.steadyMs = 0, void(this.anchorLearned = !1);
        if (this.steadyMs += IF, this.steadyMs < 1e3) return;
        const iF = Math.max(KF, Math.hypot(sF.x, sF.y));
        iF < AF ? this.deadzone = 0 : this.returning && (this.deadzone = iF + .05, this.anchorLearned = !0)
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
    const bF = (FF, cF) => {
        var IF, KF;
        return null !== (IF = FF && (null === (KF = Object.getOwnPropertyDescriptor(FF, cF)) || void 0 === KF ? void 0 : KF.get)) && void 0 !== IF ? IF : null
      },
      oF = FF => {
        const cF = FF.vendorName;
        return "string" === typeof cF ? cF : void 0
      },
      rF = ((FF, cF) => {
        const IF = bF(FF, "index"),
          KF = bF(FF, "id"),
          sF = bF(FF, "connected"),
          AF = bF(FF, "mapping"),
          uF = bF(FF, "buttons"),
          iF = bF(FF, "axes"),
          rF = bF(cF, "pressed"),
          GF = bF(cF, "value");
        return IF && KF && sF && AF && uF && iF && rF && GF ? FF => {
          const cF = uF.call(FF),
            bF = iF.call(FF),
            kF = {
              index: Number(IF.call(FF)),
              id: String(KF.call(FF)),
              connected: !0 === sF.call(FF),
              mapping: String(AF.call(FF)),
              buttons: [],
              axes: [],
              vendorName: oF(FF)
            };
          for (let IF = 0; IF < cF.length; IF++) kF.buttons.push({
            pressed: !0 === rF.call(cF[IF]),
            value: Number(GF.call(cF[IF]))
          });
          for (let IF = 0; IF < bF.length; IF++) kF.axes.push(Number(bF[IF]));
          return kF
        } : null
      })("undefined" === typeof Gamepad ? null : Gamepad.prototype, "undefined" === typeof GamepadButton ? null : GamepadButton.prototype),
      GF = "undefined" === typeof Navigator ? null : Navigator.prototype.getGamepads;
    var kF = IF(1669),
      QF = IF(1671);
    const YF = FF => ({
      pressed: FF,
      value: FF ? 1 : 0
    });
    var zF = IF(2293);
    const BF = uF,
      JF = FF => {
        const cF = new Array(KF._).fill(0);
        for (let IF = 0; IF < KF._ && IF < FF.buttons.length; IF++) {
          const sF = FF.buttons[IF];
          cF[IF] = sF.pressed && !(0, KF.R)(IF) ? Math.max(sF.value, KF.G) : sF.value
        }
        return cF
      },
      SF = (FF, cF) => {
        var IF, KF;
        return {
          x: null !== (IF = FF.axes[cF]) && void 0 !== IF ? IF : 0,
          y: null !== (KF = FF.axes[cF + 1]) && void 0 !== KF ? KF : 0
        }
      };
    const VF = new class {
      constructor(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rF;
        this.readGamepads = FF, this.requireTrustedPads = cF, this.nativeReader = IF, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, this.loggedReadError = !1, this.frameListeners = new Set, this.connectionListeners = new Set, this.anyPadConnected = !1, this.connectedListeners = new Set, this.handleConnectionEvent = FF => {
          FF.isTrusted && this.trustedIndices.add(FF.gamepad.index), this.wake()
        }, this.handleDisconnectionEvent = FF => {
          this.trustedIndices.delete(FF.gamepad.index)
        }, this.mG = FF => {
          if (this.rafId = 0, !this.running) return;
          const cF = 0 === this.lastTimestampMs ? 16 : Math.min(100, FF - this.lastTimestampMs);
          this.lastTimestampMs = FF;
          try {
            this.poll(FF, cF)
          } finally {
            this.anyPadConnected && (this.rafId = requestAnimationFrame(this.mG))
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
          cF = FF ? this.readPad(FF) : null;
        return cF && cF.id === this.activeInfo.id ? FF : null
      }
      poll(FF, cF) {
        var IF, sF;
        const AF = this.readPads();
        let uF = null,
          bF = !1;
        const oF = [],
          rF = Math.max(AF.length, this.slots.length);
        for (let VF = 0; VF < rF; VF++) {
          var GF;
          const cF = VF < AF.length ? AF[VF] : null,
            IF = cF ? this.readPad(cF) : null;
          if (!IF || !IF.connected || !this.isUsable(IF)) {
            this.slots[VF] = null;
            continue
          }
          let sF = this.slots[VF];
          sF && sF.id === IF.id || (sF = {
            id: IF.id,
            nu: [],
            leftSettled: !1,
            rightSettled: !1,
            leftRest: new iF,
            rightRest: new iF
          }, this.slots[VF] = sF);
          const rF = SF(IF, 0),
            kF = SF(IF, 2);
          !sF.leftSettled && Math.hypot(rF.x, rF.y) < BF && (sF.leftSettled = !0), !sF.rightSettled && Math.hypot(kF.x, kF.y) < BF && (sF.rightSettled = !0), sF.leftRest.observe(rF, FF), sF.rightRest.observe(kF, FF);
          const QF = JF(IF),
            YF = (0, KF.x)(QF, sF.nu),
            zF = sF.nu,
            tF = YF.map(((FF, cF) => FF && !zF[cF]));
          sF.nu = YF;
          const RF = {
            pad: IF,
            slot: sF,
            values: QF
          };
          VF === (null === (GF = this.activeInfo) || void 0 === GF ? void 0 : GF.index) && IF.id === this.activeInfo.id ? (uF = RF, bF = tF.includes(!0)) : tF.includes(!0) && oF.push({
            polled: RF,
            rose: tF
          })
        }
        const kF = this.slots.some((FF => null !== FF));
        if (kF !== this.anyPadConnected) {
          this.anyPadConnected = kF;
          for (const FF of this.connectedListeners) FF()
        }
        const QF = null !== (IF = null === (sF = uF) || void 0 === sF ? void 0 : sF.slot.nu) && void 0 !== IF ? IF : [],
          YF = bF ? void 0 : oF.find((FF => {
            let {
              rose: cF
            } = FF;
            return cF.some(((FF, cF) => FF && !QF[cF]))
          }));
        if (YF ? (uF = YF.polled, this.setActive(YF.polled.pad)) : this.activeInfo && !uF && this.setActive(null), !uF || !this.activeInfo) return;
        const zF = ((FF, cF) => {
          let {
            pad: IF,
            slot: sF,
            values: AF
          } = FF;
          const uF = (0, KF.D)(cF);
          return uF.values = AF, sF.leftSettled && (uF.leftStick = sF.leftRest.apply(SF(IF, 0))), sF.rightSettled && (uF.rightStick = sF.rightRest.apply(SF(IF, 2))), uF
        })(uF, FF);
        for (const KF of this.frameListeners) KF(zF, cF, this.activeInfo)
      }
      readPad(FF) {
        const cF = this.readSnapshot(FF);
        return cF && (0, QF.h)(cF) ? (FF => {
          const cF = cF => {
              var IF;
              return null !== (IF = FF.buttons[cF]) && void 0 !== IF ? IF : YF(!1)
            },
            IF = cF => {
              var IF;
              return null !== (IF = FF.axes[cF]) && void 0 !== IF ? IF : 0
            },
            KF = FF.axes.length > 9,
            sF = KF ? (FF => {
              const cF = 0 !== FF;
              return {
                up: cF && (FF >= -1 && FF < -.7 || FF >= .95 && FF <= 1),
                right: cF && FF >= -.75 && FF < -.1,
                down: cF && FF >= -.2 && FF < .45,
                left: cF && FF >= .4 && FF <= 1
              }
            })(IF(9)) : {
              up: IF(5) < -.5,
              down: IF(5) > .5,
              left: IF(4) < -.5,
              right: IF(4) > .5
            };
          return {
            ...FF,
            mapping: "standard",
            buttons: [cF(1), cF(2), cF(0), cF(3), cF(4), cF(5), cF(6), cF(7), cF(8), cF(9), cF(10), cF(11), YF(sF.up), YF(sF.down), YF(sF.left), YF(sF.right), cF(12)],
            axes: [IF(0), IF(1), IF(2), IF(KF ? 5 : 3)]
          }
        })(cF) : cF
      }
      readSnapshot(FF) {
        if (this.nativeReader) try {
          return this.nativeReader(FF)
        } catch {
          if (this.requireTrustedPads) return null
        }
        return this.requireTrustedPads ? null : (FF => {
          const cF = FF;
          return {
            index: cF.index,
            id: cF.id,
            connected: cF.connected,
            mapping: cF.mapping,
            buttons: Array.from(cF.buttons, (FF => ({
              pressed: FF.pressed,
              value: FF.value
            }))),
            axes: Array.from(cF.axes),
            vendorName: oF(FF)
          }
        })(FF)
      }
      isUsable(FF) {
        return !(0, kF.f)(FF.id) && ("standard" !== FF.mapping ? (this.warnedNonStandardIds.has(FF.id) || (this.warnedNonStandardIds.add(FF.id), console.warn(`Controller "${FF.id}" has no standard button mapping, so it is ignored.`)), !1) : !this.requireTrustedPads || this.trustedIndices.has(FF.index))
      }
      setActive(FF) {
        this.activeInfo = FF ? {
          index: FF.index,
          id: FF.id,
          family: (0, sF.c)(FF.id, FF.vendorName)
        } : null;
        for (const cF of this.connectionListeners) cF(this.activeInfo)
      }
      readPads() {
        try {
          return this.readGamepads()
        } catch (FF) {
          return this.loggedReadError || (this.loggedReadError = !0, console.warn("Reading gamepads failed; controller input is unavailable.", FF)), []
        }
      }
      wake() {
        this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.mG))
      }
    }((() => GF ? GF.call(navigator) : []), !0);
    VF.listenForConnections()
  },
  10728: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => AF,
      i: () => uF,
      l: () => iF,
      p: () => sF
    });
    var KF = IF(10734);
    const sF = FF => {
        const cF = [];
        FF.holdingGun && cF.push({
          kind: "reload"
        }), FF.touchscreenActionButton && cF.push({
          kind: "touchButton",
          label: FF.touchscreenActionButton
        });
        for (const AF of null !== (IF = null === (sF = FF.customButtons) || void 0 === sF ? void 0 : sF.filter(KF.g)) && void 0 !== IF ? IF : []) {
          var IF, sF;
          cF.push({
            kind: "customButton",
            id: AF.id,
            icon: AF.icon,
            description: AF.description
          })
        }
        return cF
      },
      AF = FF => FF.length >= 2,
      uF = FF => "specialAction" !== FF.kind,
      iF = (FF, cF) => {
        if (null === FF || null === cF) return FF === cF;
        if (FF.kind !== cF.kind) return !1;
        switch (FF.kind) {
          case "reload":
            return !0;
          case "specialAction":
            return FF.action === cF.action;
          case "customButton":
            return FF.id === cF.id && FF.icon === cF.icon;
          case "touchButton":
            return FF.label === cF.label
        }
      }
  },
  10653: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => KF
    });
    const KF = {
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
  10720: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => rF,
      h: () => QF,
      j: () => GF,
      n: () => YF
    });
    var KF = IF(83),
      sF = IF(34),
      AF = IF(1710),
      uF = IF(10728),
      iF = IF(10739);
    let bF = null;
    const oF = () => bF,
      rF = FF => {
        (0, uF.l)(bF, FF) || (bF = FF, sF.k.YG(iF.f, bF))
      },
      GF = () => {
        const [FF, cF] = (0, KF.useState)(oF);
        return (0, AF.e)(iF.f, cF), FF
      };
    let kF = !1;
    const QF = FF => {
        FF !== kF && (kF = FF, sF.k.YG(iF.h, FF))
      },
      YF = () => {
        const [FF, cF] = (0, KF.useState)(kF);
        return (0, AF.e)(iF.h, cF), FF
      }
  },
  10749: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => uF,
      f: () => iF
    });
    var KF = IF(34),
      sF = IF(10739);
    let AF = !1;
    const uF = () => AF,
      iF = FF => {
        FF !== AF && (AF = FF, KF.k.YG(sF.i, AF))
      }
  },
  10742: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => iF,
      g: () => bF
    });
    var KF = IF(34),
      sF = IF(10739);
    let AF = null,
      uF = 0;
    const iF = () => AF,
      bF = FF => {
        null === FF && null === AF || (AF = null === FF ? null : {
          id: ++uF,
          holdMs: FF
        }, KF.k.YG(sF.l, AF))
      }
  },
  10739: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => AF,
      f: () => KF,
      h: () => sF,
      i: () => iF,
      l: () => bF,
      m: () => oF,
      o: () => uF
    });
    const KF = "controllerActionHintChanged",
      sF = "controllerActionWheelHintChanged",
      AF = "controllerOpenChat",
      uF = "controllerSneakToggledChanged",
      iF = "controllerAttackLatchedChanged",
      bF = "controllerDropStackHoldChanged",
      oF = "controllerPickBlockHintChanged"
  },
  10752: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => uF,
      h: () => iF
    });
    var KF = IF(34),
      sF = IF(10739);
    let AF = !1;
    const uF = () => AF,
      iF = FF => {
        FF !== AF && (AF = FF, KF.k.YG(sF.m, AF))
      }
  },
  10826: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => uF,
      f: () => iF
    });
    var KF = IF(34),
      sF = IF(10739);
    let AF = !1;
    const uF = () => AF,
      iF = FF => {
        FF !== AF && (AF = FF, KF.k.YG(sF.o, AF))
      }
  },
  10693: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => KF
    });
    class KF {
      constructor() {
        this.downAtMs = null
      }
      update(FF, cF, IF, KF) {
        if (FF) return this.downAtMs = IF, null;
        if (null === this.downAtMs) return null;
        const sF = IF - this.downAtMs >= KF;
        return cF ? sF ? (this.downAtMs = null, "hold") : null : (this.downAtMs = null, sF ? "hold" : "tap")
      }
      release() {
        this.downAtMs = null
      }
    }
  },
  10230: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => GF,
      h: () => kF,
      i: () => iF,
      k: () => VF,
      m: () => SF
    });
    var KF = IF(49),
      sF = IF(10193),
      AF = IF(10161);
    const uF = (() => {
        try {
          return IF(10232)
        } catch {
          return null
        }
      })(),
      iF = [...AF.bb, "LeftStick", "RightStick"],
      bF = new Map,
      oF = {
        xbox: "xbox",
        playstation: "playstation",
        nintendo: "nintendo",
        steamdeck: "steamdeck",
        generic: "xbox"
      },
      rF = (new Set(Object.values(oF)), {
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
      GF = (FF, cF) => {
        var IF, KF;
        return null !== (IF = null === (KF = rF[oF[FF]]) || void 0 === KF ? void 0 : KF[cF]) && void 0 !== IF ? IF : 1
      },
      kF = (FF, cF) => {
        const IF = `./${oF[FF]}/${cF}.svg`;
        let KF = bF.get(IF);
        return void 0 === KF && (KF = uF ? uF(IF) : "", bF.set(IF, KF)), KF
      },
      QF = new Set,
      YF = [],
      zF = FF => {
        if (!QF.has(FF)) {
          QF.add(FF);
          for (const cF of iF) {
            const IF = kF(FF, cF);
            if (IF) {
              const FF = new Image;
              FF.crossOrigin = "anonymous", FF.src = IF, YF.push(FF)
            }
          }
        }
      },
      BF = "controllerGlyphFamily";
    let JF = null;
    const SF = FF => {
        FF !== JF && (JF = FF, KF.g.setItem(BF, FF), zF(FF))
      },
      VF = () => {
        const FF = KF.g.getItem(BF);
        (0, sF.f)(FF) && FF !== JF && (JF = FF, zF(FF))
      }
  },
  10844: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => lF,
      d: () => HF
    });
    var KF = IF(83),
      sF = IF(34),
      AF = IF(1710),
      uF = IF(10174),
      iF = IF(10153),
      bF = IF(10214),
      oF = IF(10186);
    const rF = {
        x: 0,
        y: 0,
        z: 0
      },
      GF = Math.PI / 180,
      kF = FF => Math.hypot(FF.x, FF.y, FF.z),
      QF = (FF, cF) => ({
        x: FF.x * cF,
        y: FF.y * cF,
        z: FF.z * cF
      }),
      YF = (FF, cF) => ({
        x: FF.x + cF.x,
        y: FF.y + cF.y,
        z: FF.z + cF.z
      }),
      zF = (FF, cF) => ({
        x: FF.x - cF.x,
        y: FF.y - cF.y,
        z: FF.z - cF.z
      }),
      BF = FF => {
        const cF = kF(FF);
        return 0 === cF ? rF : QF(FF, 1 / cF)
      },
      JF = FF => ({
        min: {
          ...FF
        },
        max: {
          ...FF
        }
      }),
      SF = (FF, cF) => ({
        min: {
          x: Math.min(FF.min.x, cF.x),
          y: Math.min(FF.min.y, cF.y),
          z: Math.min(FF.min.z, cF.z)
        },
        max: {
          x: Math.max(FF.max.x, cF.x),
          y: Math.max(FF.max.y, cF.y),
          z: Math.max(FF.max.z, cF.z)
        }
      }),
      VF = (FF, cF) => FF.max.x - FF.min.x <= cF && FF.max.y - FF.min.y <= cF && FF.max.z - FF.min.z <= cF;
    class tF {
      constructor() {
        this.bias = rF, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = rF, this.windowSec = 0
      }
      update(FF) {
        const cF = this.gyroRange ? SF(this.gyroRange, FF.gyro) : JF(FF.gyro),
          IF = FF.accel ? this.accelRange ? SF(this.accelRange, FF.accel) : JF(FF.accel) : null;
        if (!VF(cF, 1) || IF && !VF(IF, .01)) return void this.restartWindow(FF);
        if (this.gyroRange = cF, this.accelRange = IF, this.sum = YF(this.sum, QF(FF.gyro, FF.dtSec)), this.windowSec += FF.dtSec, this.windowSec < 1) return;
        const KF = QF(this.sum, 1 / this.windowSec);
        if (kF(KF) > 5) return;
        const sF = zF(KF, this.bias);
        let AF = 0;
        !this.calibrated || this.windowSec >= 3 ? AF = 1 : kF(sF) <= 1 && (AF = Math.min(1, FF.dtSec / 1)), this.bias = YF(this.bias, QF(sF, AF)), this.calibrated = this.calibrated || AF > 0
      }
      correct(FF) {
        return zF(FF, this.bias)
      }
      getBias() {
        return this.bias
      }
      isCalibrated() {
        return this.calibrated
      }
      reset() {
        this.bias = rF, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = rF, this.windowSec = 0
      }
      restartWindow(FF) {
        this.gyroRange = JF(FF.gyro), this.accelRange = FF.accel ? JF(FF.accel) : null, this.sum = rF, this.windowSec = 0
      }
    }
    class RF {
      constructor() {
        this.down = null
      }
      update(FF, cF, IF) {
        const KF = BF(QF(cF, -1));
        if (!this.down) return this.down = KF, KF;
        const sF = QF(FF, GF * IF),
          AF = this.down,
          uF = {
            x: AF.x - (sF.y * AF.z - sF.z * AF.y),
            y: AF.y - (sF.z * AF.x - sF.x * AF.z),
            z: AF.z - (sF.x * AF.y - sF.y * AF.x)
          },
          iF = 0 === kF(KF) ? 0 : Math.min(1, IF / .25);
        var bF, oF;
        return this.down = BF((oF = iF, YF(bF = uF, QF(zF(KF, bF), oF)))), this.down
      }
      reset() {
        this.down = null
      }
    }
    class pF {
      constructor() {
        this.entries = [], this.windowSec = 0
      }
      apply(FF, cF, IF) {
        const KF = Math.hypot(FF, cF),
          sF = Math.max(0, Math.min(1, (KF - 2) / 2)),
          AF = {
            yaw: FF * (1 - sF),
            pitch: cF * (1 - sF),
            dtSec: IF
          };
        for (this.entries.push(AF), this.windowSec += IF; this.entries.length > 1 && this.windowSec - this.entries[0].dtSec >= .125;) this.windowSec -= this.entries[0].dtSec, this.entries.shift();
        let uF = 0,
          iF = 0;
        for (const oF of this.entries) uF += oF.yaw * oF.dtSec, iF += oF.pitch * oF.dtSec;
        const bF = this.windowSec > 0 ? {
          yaw: uF / this.windowSec,
          pitch: iF / this.windowSec
        } : {
          yaw: AF.yaw,
          pitch: AF.pitch
        };
        return {
          yaw: FF * sF + bF.yaw,
          pitch: cF * sF + bF.pitch
        }
      }
      reset() {
        this.entries = [], this.windowSec = 0
      }
    }
    class fF {
      constructor() {
        this.calibrator = new tF, this.gravity = new RF, this.smoother = new pF
      }
      process(FF, cF, IF) {
        const KF = Math.max(0, Math.min(.05, cF));
        this.calibrator.update({
          ...FF,
          dtSec: KF
        });
        const sF = this.calibrator.correct(FF.gyro);
        let AF = sF.y;
        "player" === IF && FF.accel && (AF = ((FF, cF) => {
          const IF = FF.y * cF.y + FF.z * cF.z;
          return -Math.sign(IF) * Math.min(1.41 * Math.abs(IF), Math.hypot(FF.y, FF.z))
        })(sF, this.gravity.update(sF, FF.accel, KF)));
        const uF = this.smoother.apply(AF, sF.x, KF),
          iF = ((FF, cF) => {
            const IF = Math.hypot(FF, cF);
            if (IF >= 1) return {
              yaw: FF,
              pitch: cF
            };
            const KF = IF / 1;
            return {
              yaw: FF * KF,
              pitch: cF * KF
            }
          })(uF.yaw, uF.pitch);
        return {
          yawDeg: iF.yaw * KF,
          pitchDeg: iF.pitch * KF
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
    const MF = (FF, cF) => {
      var IF, KF, sF;
      const AF = cF * GF,
        uF = null !== (IF = FF.beta) && void 0 !== IF ? IF : 0,
        iF = null !== (KF = FF.gamma) && void 0 !== KF ? KF : 0;
      return {
        x: uF * Math.cos(AF) - iF * Math.sin(AF),
        y: uF * Math.sin(AF) + iF * Math.cos(AF),
        z: null !== (sF = FF.alpha) && void 0 !== sF ? sF : 0
      }
    };
    var eF = IF(10848);
    class DF {
      constructor(FF, cF, IF) {
        this.hid = FF, this.sink = cF, this.onControllersChanged = IF, this.controllers = new Map, this.running = !1, this.openedCount = 0, this.opening = new Set, this.disconnectedWhileOpening = new Set, this.switchPacketCounter = 0, this.onConnect = FF => {
          this.openController(FF.device).catch((FF => {
            console.warn("Could not open motion controller", FF)
          }))
        }, this.onDisconnect = FF => {
          this.opening.has(FF.device) && this.disconnectedWhileOpening.add(FF.device);
          const cF = this.controllers.get(FF.device);
          cF && (this.forget(cF), this.onControllersChanged())
        }
      }
      async start() {
        if (this.running) return;
        this.running = !0, this.hid.addEventListener("connect", this.onConnect), this.hid.addEventListener("disconnect", this.onDisconnect);
        const FF = await this.hid.getDevices();
        for (const cF of FF) await this.openController(cF).catch((FF => {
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
          filters: eF.o
        });
        let cF = 0;
        for (const IF of FF) await this.openController(IF).catch((FF => {
          console.warn("Could not open motion controller", FF), cF++
        }));
        return cF
      }
      async hasGrantedController() {
        return (await this.hid.getDevices()).some((FF => null !== (0, eF.h)(FF.vendorId, FF.productId)))
      }
      getConnectedKinds() {
        return [...this.controllers.values()].map((FF => FF.kind))
      }
      forget(FF) {
        FF.device.removeEventListener("inputreport", FF.onReport), this.controllers.get(FF.device) === FF && this.controllers.delete(FF.device)
      }
      async openController(FF) {
        const cF = (0, eF.h)(FF.vendorId, FF.productId);
        if (!cF || !this.running || this.controllers.has(FF) || this.opening.has(FF)) return;
        this.opening.add(FF);
        let IF = !1;
        try {
          FF.opened || await FF.open()
        } finally {
          this.opening.delete(FF), IF = this.disconnectedWhileOpening.delete(FF)
        }
        if (IF) return void FF.close().catch((FF => {
          console.debug("Could not close an unplugged motion controller", FF)
        }));
        if (!this.running) return;
        const KF = {
          device: FF,
          kind: cF,
          lastClock: null,
          lastEventMs: null,
          lastReadingMs: -1 / 0,
          openedOrder: this.openedCount++,
          onReport: FF => {
            this.onReport(KF, FF)
          }
        };
        this.controllers.set(FF, KF), FF.addEventListener("inputreport", KF.onReport), this.onControllersChanged();
        try {
          await this.enableMotion(KF)
        } catch (sF) {
          console.warn(`Could not turn on motion for ${cF}`, sF), this.controllers.get(FF) === KF && (this.forget(KF), this.onControllersChanged())
        }
      }
      async enableMotion(FF) {
        let {
          device: cF,
          kind: IF
        } = FF;
        if ((0, eF.k)(IF))
          for (const KF of eF.C[IF]) await cF.receiveFeatureReport(KF).catch((FF => {
            console.debug(`Motion controller feature report ${KF} unavailable`, FF)
          }));
        else
          for (let KF = 0; KF < 2; KF++)
            for (const {
                subcommand: FF,
                args: IF
              }
              of eF.F) await cF.sendReport(eF.H, (0, eF.e)(this.switchPacketCounter++, FF, IF)), await new Promise((FF => {
              setTimeout(FF, 60)
            }))
      }
      onReport(FF, cF) {
        const IF = (0, eF.u)(FF.kind, cF.reportId, cF.data, FF.device.productId);
        if (!IF) return;
        const KF = null === FF.lastEventMs ? 0 : (cF.timeStamp - FF.lastEventMs) / 1e3;
        FF.lastEventMs = cF.timeStamp;
        let sF = IF.dtSec;
        if (null !== sF && KF > 0 && (sF = Math.max(.001, Math.min(.017, KF / IF.readings.length))), null === sF && null !== IF.sensorClock && (0, eF.k)(FF.kind)) {
          const cF = (0, eF.y)(FF.kind, FF.lastClock, IF.sensorClock);
          FF.lastClock = IF.sensorClock, sF = 0 === cF ? null : cF
        }
        if (FF.lastReadingMs = cF.timeStamp, this.isPreferred(FF, cF.timeStamp))
          for (const uF of IF.readings) {
            var AF;
            this.sink(uF, null !== (AF = sF) && void 0 !== AF ? AF : KF, `hid${FF.openedOrder}`)
          }
      }
      isPreferred(FF, cF) {
        const IF = FF => 1e6 * eF.t[FF.kind] + FF.openedOrder;
        for (const KF of this.controllers.values())
          if (KF !== FF && cF - KF.lastReadingMs < 500 && IF(KF) < IF(FF)) return !1;
        return !0
      }
    }
    var LF = IF(120);
    const CF = () => DeviceMotionEvent,
      xF = () => "undefined" !== typeof window && "undefined" !== typeof DeviceMotionEvent && window.isSecureContext && (0, LF.isMobile)(),
      aF = () => {
        var FF;
        const cF = null === (FF = window.screen.orientation) || void 0 === FF ? void 0 : FF.angle;
        return "number" === typeof cF ? cF : "number" === typeof window.orientation ? window.orientation : 0
      };
    class qF {
      constructor(FF, cF) {
        this.sink = FF, this.onStateChanged = cF, this.state = "off", this.lastEventMs = null, this.noSensorTimer = null, this.wanted = !1, this.permissionRequest = null, this.granted = !1, this.onGesture = () => {
          this.requestPermission().catch((FF => {
            console.warn("Could not enable the motion sensor", FF)
          }))
        }, this.onMotion = FF => {
          const cF = FF.rotationRate;
          if (!cF || null === cF.alpha && null === cF.beta && null === cF.gamma) return;
          const IF = null === this.lastEventMs ? 0 : (FF.timeStamp - this.lastEventMs) / 1e3;
          this.lastEventMs = FF.timeStamp, this.clearNoSensorTimer(), this.setState("on"), this.sink({
            gyro: MF(cF, aF()),
            accel: null
          }, IF, "phone")
        }
      }
      getState() {
        return this.state
      }
      start() {
        if (this.wanted = !0, "off" === this.state) return "function" !== typeof CF().requestPermission || this.granted ? void this.listen() : (this.setState("needsPermission"), void this.armGestureRequest())
      }
      requestPermission() {
        return this.permissionRequest || (this.permissionRequest = this.askPermission().finally((() => {
          this.permissionRequest = null
        }))), this.permissionRequest
      }
      async askPermission() {
        const FF = CF().requestPermission;
        if (!this.wanted) return;
        if ("function" !== typeof FF) return void this.listen();
        let cF;
        this.disarmGestureRequest();
        try {
          cF = await FF.call(DeviceMotionEvent)
        } catch (IF) {
          throw this.wanted && "needsPermission" === this.state && this.armGestureRequest(), IF
        }
        this.wanted && ("granted" === cF ? (this.granted = !0, this.listen()) : this.setState("denied"))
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
    const PF = "controllerGyroStatusChanged",
      TF = {
        Jm: 0,
        Rm: 0
      },
      dF = FF => {
        var cF, IF;
        return "undefined" === typeof document || (null === (cF = null === (IF = document.featurePolicy) || void 0 === IF ? void 0 : IF.allowsFeature(FF)) || void 0 === cF || cF)
      };
    class XF {
      constructor() {
        this.processor = new fF, this.hid = void 0, this.hidBlocked = void 0, this.phone = void 0, this.phoneBlocked = void 0, this.source = null, this.pendingYawDeg = 0, this.pendingPitchDeg = 0, this.lastDrainMs = -1 / 0, this.lastHidReadingMs = -1 / 0, this.running = !1, this.phoneRunning = !1, this.syncWithSettings = FF => {
          const cF = FF.gyroAiming && iF.h.hasConnectedPad();
          var IF, KF;
          cF !== this.phoneRunning && (this.phoneRunning = cF, cF ? null === (IF = this.phone) || void 0 === IF || IF.start() : null === (KF = this.phone) || void 0 === KF || KF.stop());
          if (FF.gyroAiming !== this.running) {
            var sF, AF;
            if (this.running = FF.gyroAiming, this.running) null === (sF = this.hid) || void 0 === sF || sF.start().catch((FF => {
              console.warn("Could not open motion controllers", FF)
            }));
            else null === (AF = this.hid) || void 0 === AF || AF.stop(), this.processor.reset(), this.source = null, this.discardPending();
            this.publishStatus()
          }
        }, this.publishStatus = () => {
          sF.k.YG(PF, this.getStatus())
        };
        const FF = (() => {
            var FF;
            return "undefined" !== typeof navigator && window.isSecureContext && null !== (FF = navigator.hid) && void 0 !== FF ? FF : null
          })(),
          cF = dF("hid");
        this.hidBlocked = null !== FF && !cF, this.hid = FF && cF ? new DF(FF, ((FF, cF, IF) => {
          this.lastHidReadingMs = performance.now(), this.feed(FF, cF, "player", IF)
        }), this.publishStatus) : null;
        const IF = dF("accelerometer") && dF("gyroscope");
        this.phoneBlocked = xF() && !IF, this.phone = xF() && IF ? new qF(((FF, cF, IF) => {
          performance.now() - this.lastHidReadingMs >= 500 && this.feed(FF, cF, "local", IF)
        }), this.publishStatus) : null, sF.k.subscribe(oF.h, this.syncWithSettings), iF.h.onConnectedPadsChanged((() => {
          this.syncWithSettings((0, oF.i)()), this.publishStatus()
        })), this.syncWithSettings((0, oF.i)())
      }
      isSupported() {
        return null !== this.hid || null !== this.phone
      }
      getStatus() {
        var FF, cF, IF, KF;
        return {
          hidSupported: null !== this.hid,
          hidBlocked: this.hidBlocked,
          phoneSupported: null !== this.phone,
          phoneBlocked: this.phoneBlocked,
          controllers: null !== (FF = null === (cF = this.hid) || void 0 === cF ? void 0 : cF.getConnectedKinds()) && void 0 !== FF ? FF : [],
          phoneMotion: null !== (IF = null === (KF = this.phone) || void 0 === KF ? void 0 : KF.getState()) && void 0 !== IF ? IF : "off",
          padConnected: iF.h.hasConnectedPad()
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
        const cF = {
          yawDeg: this.pendingYawDeg,
          pitchDeg: this.pendingPitchDeg
        };
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0;
        const IF = (0, oF.i)();
        return IF.gyroAiming && (FF => {
          let {
            activation: cF,
            isHeld: IF,
            useButton: KF,
            gyroButton: sF
          } = FF;
          return "always" === cF || IF("aiming" === cF ? KF : sF)
        })({
          activation: IF.gyroActivation,
          isHeld: FF => bF.b.isButtonHeld(FF),
          useButton: (0, uF.g)("use"),
          gyroButton: IF.gyroButton
        }) ? ((FF, cF) => ({
          Jm: -FF.yawDeg * cF * GF,
          Rm: -FF.pitchDeg * cF * GF
        }))(cF, IF.gyroSensitivity) : TF
      }
      discardPending() {
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0
      }
      injectMotion(FF, cF) {
        this.feed(FF, cF, "local", "injected")
      }
      getCalibration() {
        return this.processor.getCalibration()
      }
      feed(FF, cF, IF, KF) {
        this.source !== KF && (this.processor.reset(), this.source = KF);
        const sF = this.processor.process(FF, cF, IF);
        this.pendingYawDeg += sF.yawDeg, this.pendingPitchDeg += sF.pitchDeg
      }
    }
    let yF = null;
    const lF = () => (yF || (yF = new XF), yF),
      HF = () => {
        const [FF, cF] = (0, KF.useState)((() => lF().getStatus()));
        return (0, AF.e)(PF, cF), (0, KF.useEffect)((() => {
          cF(lF().getStatus())
        }), []), FF
      }
  },
  10848: (FF, cF, IF) => {
    IF.d(cF, {
      C: () => fF,
      F: () => pF,
      H: () => VF,
      e: () => RF,
      h: () => bF,
      k: () => KF,
      o: () => iF,
      p: () => oF,
      t: () => rF,
      u: () => SF,
      y: () => BF
    });
    const KF = FF => "dualShock4" === FF || "dualSense" === FF,
      sF = 1356,
      AF = 1406,
      uF = [{
        vendorId: sF,
        productId: 1476,
        kind: "dualShock4"
      }, {
        vendorId: sF,
        productId: 2508,
        kind: "dualShock4"
      }, {
        vendorId: sF,
        productId: 2976,
        kind: "dualShock4"
      }, {
        vendorId: sF,
        productId: 3302,
        kind: "dualSense"
      }, {
        vendorId: sF,
        productId: 3570,
        kind: "dualSense"
      }, {
        vendorId: AF,
        productId: 8201,
        kind: "switchPro"
      }, {
        vendorId: AF,
        productId: 8198,
        kind: "joyConLeft"
      }, {
        vendorId: AF,
        productId: 8199,
        kind: "joyConRight"
      }],
      iF = uF.map((FF => {
        let {
          vendorId: cF,
          productId: IF
        } = FF;
        return {
          vendorId: cF,
          productId: IF
        }
      })),
      bF = (FF, cF) => {
        var IF, KF;
        return null !== (IF = null === (KF = uF.find((IF => IF.vendorId === FF && IF.productId === cF))) || void 0 === KF ? void 0 : KF.kind) && void 0 !== IF ? IF : null
      },
      oF = {
        dualShock4: "DualShock 4",
        dualSense: "DualSense",
        switchPro: "Switch Pro Controller",
        joyConLeft: "Joy-Con (L)",
        joyConRight: "Joy-Con (R)"
      },
      rF = {
        dualSense: 0,
        dualShock4: 0,
        switchPro: 0,
        joyConRight: 1,
        joyConLeft: 2
      },
      GF = 2e3 / 32767,
      kF = 1 / 8192,
      QF = 936 / 13371,
      YF = (FF, cF, IF) => ({
        x: FF.getInt16(cF, !0) * IF,
        y: FF.getInt16(cF + 2, !0) * IF,
        z: FF.getInt16(cF + 4, !0) * IF
      }),
      zF = FF => 0 === FF.x && 0 === FF.y && 0 === FF.z,
      BF = (FF, cF, IF) => null === cF ? null : "dualShock4" === FF ? 16 * (IF - cF & 65535) / 3 / 1e6 : (IF - cF >>> 0) / 3 / 1e6,
      JF = (FF, cF) => "joyConRight" === cF ? {
        x: FF.y,
        y: -FF.z,
        z: -FF.x
      } : {
        x: -FF.y,
        y: FF.z,
        z: -FF.x
      },
      SF = (FF, cF, IF, sF) => KF(FF) ? ((FF, cF, IF, KF) => {
        const sF = ((FF, cF, IF) => "dualShock4" === FF ? 1 === cF && IF >= 63 ? 0 : 17 === cF && IF >= 65 ? 2 : null : 1 === cF && IF >= 62 ? 0 : 49 === cF && IF >= 63 ? 1 : null)(FF, cF, IF.byteLength);
        if (null === sF) return null;
        if (2976 === KF && 1 === cF && 0 !== (4 & IF.getUint8(30))) return null;
        const AF = sF + ("dualShock4" === FF ? 12 : 15),
          uF = YF(IF, AF, GF),
          iF = YF(IF, AF + 6, kF);
        return zF(uF) && zF(iF) ? null : {
          readings: [{
            gyro: uF,
            accel: iF
          }],
          dtSec: null,
          sensorClock: "dualShock4" === FF ? IF.getUint16(sF + 9, !0) : IF.getUint32(sF + 27, !0)
        }
      })(FF, cF, IF, sF) : ((FF, cF, IF) => {
        if (48 !== cF && 49 !== cF || IF.byteLength < 48) return null;
        const KF = [];
        for (let sF = 0; sF < 3; sF++) {
          const cF = YF(IF, 12 + 12 * sF, 244e-6),
            AF = YF(IF, 18 + 12 * sF, QF);
          if (zF(AF) && zF(cF)) return null;
          KF.push({
            gyro: JF(AF, FF),
            accel: JF(cF, FF)
          })
        }
        return {
          readings: KF,
          dtSec: .005,
          sensorClock: null
        }
      })(FF, cF, IF),
      VF = 1,
      tF = [0, 1, 64, 64, 0, 1, 64, 64],
      RF = (FF, cF, IF) => new Uint8Array([15 & FF, ...tF, cF, ...IF]),
      pF = [{
        subcommand: 64,
        args: [1]
      }, {
        subcommand: 3,
        args: [48]
      }],
      fF = {
        dualShock4: [2, 5],
        dualSense: [5]
      }
  },
  10217: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => XF,
      e: () => mF,
      f: () => pF,
      j: () => QF.h,
      k: () => HF,
      o: () => lF,
      s: () => fF,
      w: () => OF,
      z: () => QF.n,
      A: () => QF.u,
      B: () => nF,
      F: () => QF.C,
      I: () => qF
    });
    var KF = IF(83),
      sF = IF(26),
      AF = IF(34),
      uF = IF(1710),
      iF = IF(1496),
      bF = IF(10186),
      oF = IF(10221),
      rF = IF(10170),
      GF = IF(10153),
      kF = IF(10230),
      QF = IF(1649),
      YF = IF(10161),
      zF = IF(10635),
      BF = IF(5641),
      JF = IF(785);
    class SF {
      constructor(FF) {
        this.deps = FF, this.pads = new Map
      }
      observe(FF, cF, IF) {
        if (!this.deps.touchOnly) return;
        const KF = this.pads.get(cF.id);
        "proven" !== KF && IF ? (this.pads.set(cF.id, "proven"), void 0 !== KF && this.deps.onReleased(cF, FF, FF.timestampMs - KF)) : void 0 === KF && (this.pads.set(cF.id, FF.timestampMs), this.deps.onHeld(cF, FF)), this.deps.setMayHide("proven" === this.pads.get(cF.id))
      }
    }
    const VF = FF => FF.values.flatMap(((FF, cF) => FF >= YF.W ? [String(cF)] : [])).join(",") || "none",
      tF = (FF, cF, KF, sF, AF) => {
        const uF = (0, QF.f)(),
          iF = document.visibilityState,
          bF = document.hasFocus(),
          oF = "nu" === FF ? "touch HUD pad held" : "touch HUD pad released";
        Promise.all([Promise.resolve().then((() => IF(4580))), Promise.resolve().then((() => IF(1516))), Promise.resolve().then((() => IF(810)))]).then((IF => {
          let [{
            logControllerHudHoldToGtag: rF
          }, {
            logClientLineFromEveryPage: GF
          }, {
            siteUsed: kF
          }] = IF;
          rF(FF, cF.family, null === AF ? void 0 : Math.round(AF / 1e3)), GF(oF, RF(cF, KF, sF, AF, uF, iF, bF, kF))
        }), (() => {}))
      },
      RF = (FF, cF, IF, KF, sF, AF, uF, iF) => {
        var bF;
        const oF = {
          pad_id: FF.id.slice(0, 120),
          pad_family: FF.family,
          pad_mapping: null !== (bF = null === IF || void 0 === IF ? void 0 : IF.mapping) && void 0 !== bF ? bF : "unread",
          pad_axes: IF ? String(IF.axes.length) : "unread",
          pad_buttons: IF ? String(IF.buttons.length) : "unread",
          pressed: VF(cF),
          ms_since_touch: null === sF ? "none" : String(Math.round(cF.timestampMs - sF)),
          visibility: AF,
          focused: String(uF),
          site: iF
        };
        return null !== KF && (oF.held_ms = String(Math.round(KF))), oF
      };
    const pF = FF => !FF.repeat && !(0, zF.b)(FF.key),
      fF = "PadHidesCursor";
    let MF = !1;
    const eF = FF => {
        FF !== MF && (MF = FF, document.documentElement.classList.toggle(fF, FF))
      },
      DF = new class {
        constructor() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
        observe(FF) {
          let cF = !1,
            IF = !1;
          FF.values.forEach(((FF, KF) => {
            const sF = FF >= (this.buttonsDown[KF] ? YF.Z : YF.W);
            sF && !this.buttonsDown[KF] && (cF = !0, IF = !0), this.buttonsDown[KF] = sF
          }));
          return [FF.leftStick, FF.rightStick].forEach(((FF, KF) => {
            const sF = this.stickAnchors[KF];
            Math.hypot(FF.x, FF.y) < (sF ? YF.Z : .3) ? this.stickAnchors[KF] = null : (!sF || Math.hypot(FF.x - sF.x, FF.y - sF.y) >= .3) && (this.stickAnchors[KF] = {
              x: FF.x,
              y: FF.y
            }, cF = !0, IF ||= !sF)
          })), cF && (this.lastActivityMs = FF.timestampMs), this.onlyMovedOn = cF && !IF, cF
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
      LF = (CF = () => GF.h.getActiveGamepad(), new SF({
        touchOnly: "touchOnly" === (0, JF.d)(),
        setMayHide: QF.r,
        onHeld: (FF, cF) => {
          tF("nu", FF, cF, CF(), null)
        },
        onReleased: (FF, cF, IF) => {
          tF("released", FF, cF, CF(), IF)
        }
      }));
    var CF;
    let xF = null,
      aF = !1;
    const qF = () => aF;
    let PF = null,
      TF = !1,
      dF = null;
    const XF = () => dF;
    let yF = !1;
    const lF = (FF, cF) => {
        if (!DF.observe(FF)) return !1;
        if (LF.observe(FF, cF, DF.isStickOffRest()), yF && DF.wasOnlyMoveOn() && !(0, QF.h)()) return !1;
        yF = !1, aF = !1;
        const IF = !(0, QF.h)();
        return IF && (xF = FF, dF = !MF && TF && PF ? {
          ...PF
        } : null), TF = !1, (0, QF.n)("gamepad"), eF(!0), (0, kF.m)((0, bF.j)()), IF
      },
      HF = FF => !(0, QF.h)() || FF === xF,
      OF = () => {
        DF.reset()
      },
      UF = () => {
        const FF = sF.c.get("activeInputDevice"),
          cF = "gamepad" === FF ? GF.h.getActivePad() : null;
        return {
          device: FF,
          inGame: (0, iF.v)(),
          padMovesMouse: null !== cF && (0, rF.g)(cF.id)
        }
      },
      hF = FF => {
        document.pointerLockElement ? PF = null : (PF ??= {
          x: 0,
          y: 0
        }, PF.x = FF.clientX, PF.y = FF.clientY)
      },
      mF = () => {
        const FF = new BF.c,
          cF = cF => {
            FF.reset(), yF = !1, (0, QF.n)(cF)
          },
          IF = FF => {
            if (FF.isTrusted) {
              if (FF instanceof KeyboardEvent) {
                if ((0, QF.k)(FF), !pF(FF)) return;
                aF = !0
              }
              if (FF instanceof PointerEvent && "touch" === FF.pointerType) return PF = null, void cF("touch");
              FF instanceof PointerEvent && (hF(FF), TF = !0), ("pointerdown" !== FF.type || (FF => {
                let {
                  device: cF,
                  inGame: IF,
                  padMovesMouse: KF
                } = FF;
                return !("gamepad" === cF && KF && IF)
              })(UF())) && cF("keyboardMouse")
            }
          },
          KF = FF => {
            FF.isTrusted && (PF = null, cF("touch"))
          },
          uF = FF => {
            FF.isTrusted && "touch" !== FF.pointerType && !FF.relatedTarget && (PF = null)
          },
          iF = IF => {
            if (!IF.isTrusted || "touch" === IF.pointerType) return;
            hF(IF);
            const KF = IF.movementX || 0,
              AF = IF.movementY || 0;
            if (0 === KF && 0 === AF) return;
            if (TF = !0, eF(!1), "keyboardMouse" === sF.c.get("activeInputDevice")) return;
            const uF = DF.isHolding(IF.timeStamp),
              iF = UF(),
              bF = (FF => {
                let {
                  device: cF,
                  inGame: IF,
                  padMovesMouse: KF,
                  padHolding: sF
                } = FF;
                return ("gamepad" !== cF || !KF) && "keyboardMouse" !== cF && (IF || !sF)
              })({
                ...iF,
                inGame: iF.inGame && (0, oF.d)(),
                padHolding: uF
              });
            bF && FF.add(KF, AF, IF.timeStamp) && (cF("keyboardMouse"), yF = DF.isStickOffRest())
          },
          bF = FF => {
            eF("gamepad" === FF)
          },
          rF = {
            capture: !0,
            passive: !0
          };
        window.addEventListener("keydown", IF, rF), window.addEventListener("pointerdown", IF, rF), window.addEventListener("wheel", IF, rF), window.addEventListener("touchstart", KF, rF), window.addEventListener("pointermove", iF, rF), window.addEventListener("pointerout", uF, rF);
        const GF = AF.k.subscribe("appManagerUpdated|activeInputDevice", bF);
        return bF(sF.c.get("activeInputDevice")), () => {
          window.removeEventListener("keydown", IF, rF), window.removeEventListener("pointerdown", IF, rF), window.removeEventListener("wheel", IF, rF), window.removeEventListener("touchstart", KF, rF), window.removeEventListener("pointermove", iF, rF), window.removeEventListener("pointerout", uF, rF), PF = null, AF.k.unsubscribe(GF), eF(!1)
        }
      },
      nF = () => {
        const [FF, cF] = (0, KF.useState)(bF.j);
        return (0, uF.e)(bF.d, (() => {
          cF((0, bF.j)())
        })), (0, uF.e)(GF.d, (() => {
          cF((0, bF.j)())
        })), FF
      }
  },
  10193: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => KF,
      f: () => sF
    });
    const KF = ["xbox", "playstation", "nintendo", "steamdeck", "generic"],
      sF = FF => KF.includes(FF)
  },
  10674: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => uF,
      e: () => AF,
      g: () => bF,
      j: () => iF
    });
    var KF = IF(1710),
      sF = IF(1661);
    const AF = "controllerInventoryCursorChanged",
      uF = {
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
      iF = () => {
        var FF, cF;
        return (0, KF.g)(AF, null !== (FF = null === (cF = (0, sF.g)()) || void 0 === cF ? void 0 : cF.getInventoryCursorState()) && void 0 !== FF ? FF : uF)
      },
      bF = () => {
        var FF, cF;
        return null !== (FF = null === (cF = (0, sF.g)()) || void 0 === cF ? void 0 : cF.isPadSteppingSlots()) && void 0 !== FF && FF
      }
  },
  10670: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => kF,
      i: () => iF,
      m: () => bF,
      n: () => uF,
      p: () => AF,
      t: () => rF,
      u: () => GF
    });
    let KF = null;
    const sF = new Set,
      AF = FF => (KF = FF, () => {
        if (KF === FF) {
          KF = null;
          for (const FF of sF) FF()
        }
      }),
      uF = FF => (sF.add(FF), () => {
        sF.delete(FF)
      }),
      iF = () => KF,
      bF = () => null !== KF;
    let oF = null;
    const rF = FF => {
        oF = FF
      },
      GF = () => {
        const FF = oF;
        return oF = null, FF
      },
      kF = (FF, cF) => {
        var IF, KF;
        return null !== (IF = null !== (KF = FF.find((FF => FF.element === cF))) && void 0 !== KF ? KF : FF.find((FF => FF.element.contains(cF)))) && void 0 !== IF ? IF : null
      }
  },
  10680: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => AF,
      f: () => uF
    });
    var KF = IF(83);
    const sF = new WeakMap,
      AF = FF => {
        var cF, IF;
        return null !== (cF = null === (IF = sF.get(FF)) || void 0 === IF ? void 0 : IF.current) && void 0 !== cF ? cF : null
      },
      uF = (FF, cF) => {
        const IF = (0, KF.useRef)(cF);
        IF.current = cF;
        const AF = (0, KF.useRef)(null);
        (0, KF.useEffect)((() => {
          const cF = FF.current,
            KF = AF.current;
          cF !== KF && (KF && sF.get(KF) === IF && sF.delete(KF), AF.current = cF, cF && sF.set(cF, IF))
        })), (0, KF.useEffect)((() => () => {
          const FF = AF.current;
          FF && sF.get(FF) === IF && sF.delete(FF), AF.current = null
        }), [])
      }
  },
  10819: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => iF,
      f: () => oF,
      h: () => GF,
      k: () => rF,
      m: () => bF,
      o: () => QF
    });
    var KF = IF(34),
      sF = IF(2293),
      AF = IF(1661),
      uF = IF(1649);
    const iF = FF => {
        var cF, IF;
        return (0, uF.h)() && null !== (cF = null === (IF = (0, AF.g)()) || void 0 === IF ? void 0 : IF.getGlyphForNoaAction(FF)) && void 0 !== cF ? cF : null
      },
      bF = "controllerGlyph:",
      oF = FF => {
        var cF, IF;
        return null !== (cF = null === (IF = (0, AF.g)()) || void 0 === IF ? void 0 : IF.getPadGlyphIconName(FF)) && void 0 !== cF ? cF : `${bF}xbox/${FF}`
      },
      rF = FF => FF.startsWith(bF),
      GF = FF => {
        var cF, IF;
        return rF(FF) && null !== (cF = null === (IF = (0, AF.g)()) || void 0 === IF ? void 0 : IF.getPadGlyphIconUrl(FF)) && void 0 !== cF ? cF : null
      },
      kF = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", uF.c, sF.e, sF.d],
      QF = FF => {
        const cF = kF.map((cF => KF.k.subscribe(cF, FF)));
        return () => {
          for (const FF of cF) KF.k.unsubscribe(FF)
        }
      }
  },
  10221: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => oF,
      d: () => rF,
      f: () => bF,
      j: () => iF
    });
    var KF = IF(26),
      sF = IF(1905),
      AF = IF(2032);
    const uF = new Map,
      iF = (FF, cF) => (uF.has(FF) && console.warn(`Gameplay blocker "${FF}" registered twice; the newer one replaces it.`), uF.set(FF, cF), () => {
        uF.get(FF) === cF && uF.delete(FF)
      }),
      bF = () => (0, AF.c)(document.activeElement),
      oF = function() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const [cF, IF] of uF)
          if (!FF.includes(cF) && IF()) return cF;
        return null
      },
      rF = function() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return "inGame" === KF.c.get("gameState") && (!(0, sF.n)() && (!bF() && null === oF(FF)))
      }
  },
  10161: (FF, cF, IF) => {
    IF.d(cF, {
      B: () => fF,
      D: () => AF,
      G: () => GF,
      H: () => VF,
      K: () => xF,
      M: () => tF,
      Q: () => JF,
      R: () => BF,
      T: () => oF,
      W: () => kF,
      Z: () => QF,
      _: () => sF,
      bb: () => KF,
      d: () => qF,
      fb: () => pF,
      h: () => CF,
      jb: () => LF,
      k: () => rF,
      lb: () => aF,
      n: () => bF,
      pb: () => RF,
      r: () => iF,
      t: () => MF,
      x: () => SF
    });
    const KF = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "View", "Menu", "LS", "RS", "Up", "Down", "Left", "Right", "Home"],
      sF = KF.length,
      AF = function() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return {
          values: new Array(sF).fill(0),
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
      uF = Object.fromEntries(KF.map(((FF, cF) => [FF, cF]))),
      iF = FF => uF[FF],
      bF = function(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .95;
        const KF = Math.hypot(FF.x, FF.y);
        if (KF <= cF) return {
          x: 0,
          y: 0
        };
        const sF = Math.min(1, (KF - cF) / Math.max(1e-4, IF - cF));
        return {
          x: FF.x / KF * sF,
          y: FF.y / KF * sF
        }
      },
      oF = ["exponential", "linear", "boost"],
      rF = (FF, cF) => {
        const IF = Math.hypot(FF.x, FF.y);
        if (0 === IF) return {
          x: 0,
          y: 0
        };
        const KF = ((FF, cF) => {
          const IF = Math.max(0, Math.min(1, FF));
          return "linear" === cF ? IF : IF * IF
        })(IF, cF);
        return {
          x: FF.x / IF * KF,
          y: FF.y / IF * KF
        }
      },
      GF = .5,
      kF = .3,
      QF = .2,
      YF = iF("LT"),
      zF = iF("RT"),
      BF = FF => FF === YF || FF === zF,
      JF = (FF, cF) => {
        const IF = iF(cF);
        return BF(IF) ? FF[IF] > .35 : FF[IF] >= GF
      },
      SF = (FF, cF) => FF.map(((FF, IF) => BF(IF) ? cF[IF] ? FF > .35 : FF >= .55 : FF >= GF)),
      VF = ["Up", "Down", "Left", "Right"],
      tF = FF => VF.includes(FF),
      RF = function(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .5;
        return Math.hypot(FF.x, FF.y) < cF ? null : Math.abs(FF.x) > Math.abs(FF.y) ? FF.x > 0 ? "Right" : "Left" : FF.y > 0 ? "Down" : "Up"
      },
      pF = {
        initialDelayMs: 350,
        intervalMs: 120
      },
      fF = {
        initialDelayMs: 350,
        intervalMs: 150
      },
      MF = ["default", "slow", "off"],
      eF = 800,
      DF = 250,
      LF = (FF, cF) => "off" === cF ? null : "slow" === cF ? {
        initialDelayMs: Math.max(FF.initialDelayMs, eF),
        intervalMs: Math.max(FF.intervalMs, DF)
      } : FF;
    class CF {
      constructor(FF) {
        this.readTiming = FF, this.nu = !1, this.timing = null, this.nextFireMs = 0
      }
      update(FF, cF) {
        return FF ? this.nu ? !!(this.timing && cF >= this.nextFireMs) && (this.nextFireMs = cF + this.timing.intervalMs, !0) : (this.nu = !0, this.timing = this.readTiming(), this.nextFireMs = cF + (null !== (IF = null === (KF = this.timing) || void 0 === KF ? void 0 : KF.initialDelayMs) && void 0 !== IF ? IF : 0), !0) : (this.nu = !1, !1);
        var IF, KF
      }
      reset() {
        this.nu = !1
      }
    }
    const xF = {
        initialDelayMs: 350,
        intervalMs: 80
      },
      aF = {
        initialDelayMs: 400,
        intervalMs: 90
      };
    class qF {
      constructor(FF) {
        this.timer = FF, this.direction = null
      }
      update(FF, cF) {
        return FF !== this.direction && (this.timer.reset(), this.direction = FF), this.timer.update(null !== FF, cF) ? FF : null
      }
      reset() {
        this.timer.reset(), this.direction = null
      }
    }
  },
  10687: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => sF,
      e: () => AF
    });
    let KF = -1 / 0;
    const sF = () => {
        KF = performance.now()
      },
      AF = FF => performance.now() - KF < FF
  },
  10644: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => uF,
      c: () => AF
    });
    var KF = IF(10186),
      sF = IF(10161);
    const AF = FF => (0, sF.jb)(FF, (0, KF.i)().buttonRepeat),
      uF = FF => new sF.h((() => AF(FF)))
  },
  10206: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => bF,
      e: () => AF,
      i: () => iF
    });
    var KF = IF(34),
      sF = IF(10186);
    const AF = (FF, cF) => "OpenShop" === FF ? "shop" === cF : "OpenLobbyLeaderboard" !== FF || "leaderboard" === cF;
    let uF = !1;
    const iF = FF => {
        FF !== uF && (uF = FF, KF.k.YG(sF.d, (0, sF.i)()))
      },
      bF = () => ((FF, cF) => "shop" === FF && cF ? "shop" : "leaderboard")((0, sF.i)().leaderboardButton, uF)
  },
  10197: (FF, cF, IF) => {
    IF.d(cF, {
      A: () => iF,
      E: () => RF,
      H: () => kF,
      K: () => QF,
      M: () => GF,
      O: () => tF,
      S: () => oF,
      V: () => JF,
      Y: () => DF,
      ab: () => VF,
      bb: () => zF,
      c: () => TF,
      cb: () => BF,
      d: () => XF,
      f: () => LF,
      gb: () => YF,
      h: () => uF,
      hb: () => SF,
      k: () => eF,
      kb: () => aF,
      mb: () => AF,
      n: () => fF,
      nb: () => pF,
      p: () => qF,
      qb: () => dF,
      s: () => PF,
      ub: () => MF,
      w: () => rF,
      y: () => bF
    });
    var KF = IF(10181),
      sF = IF(10161);
    const AF = {
        min: 25,
        max: 500,
        step: 5
      },
      uF = {
        min: 25,
        max: 100,
        step: 5
      },
      iF = {
        min: 0,
        max: .4,
        step: .01
      },
      bF = {
        min: 25,
        max: 300,
        step: 5
      },
      oF = {
        min: .5,
        max: 6,
        step: .1
      },
      rF = (FF, cF) => {
        if (!Number.isFinite(FF)) return cF.min;
        const IF = cF.min + Math.round((FF - cF.min) / cF.step) * cF.step,
          KF = Math.min(cF.max, Math.max(cF.min, IF));
        return Math.round(1e3 * KF) / 1e3
      },
      GF = FF => `${Math.round(FF)}%`,
      kF = FF => GF(100 * FF),
      QF = FF => `${FF.toFixed(1)}\xd7`,
      YF = [{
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
      zF = [{
        value: "exponential",
        labelKey: "controller:settingsCurveExponential"
      }, {
        value: "linear",
        labelKey: "controller:settingsCurveLinear"
      }, {
        value: "boost",
        labelKey: "controller:settingsCurveBoost"
      }],
      BF = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "focus",
        labelKey: "controller:settingsMenuNavFocus"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      JF = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "slot",
        labelKey: "controller:settingsInventoryNavSlot"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      SF = [{
        value: "wheel",
        labelKey: "controller:settingsQuickChatWheel"
      }, {
        value: "off",
        labelKey: "controller:settingsQuickChatOff"
      }],
      VF = [{
        value: "shop",
        labelKey: "controller:settingsLeaderboardButtonShop"
      }, {
        value: "leaderboard",
        labelKey: "controller:settingsLeaderboardButtonLeaderboard"
      }],
      tF = [{
        value: "always",
        labelKey: "controller:settingsGyroAlways"
      }, {
        value: "aiming",
        labelKey: "controller:settingsGyroWhileAiming"
      }, {
        value: "button",
        labelKey: "controller:settingsGyroWhileButton"
      }],
      RF = [{
        value: "tapHold",
        labelKey: "controller:settingsEmoteButtonTapHold"
      }, {
        value: "wheel",
        labelKey: "controller:settingsEmoteButtonWheel"
      }],
      pF = [{
        value: "toggle",
        labelKey: "controller:settingsSneakToggle"
      }, {
        value: "hold",
        labelKey: "controller:settingsSneakHold"
      }],
      fF = [{
        value: "default",
        labelKey: "controller:settingsButtonRepeatDefault"
      }, {
        value: "slow",
        labelKey: "controller:settingsButtonRepeatSlow"
      }, {
        value: "off",
        labelKey: "controller:settingsButtonRepeatOff"
      }],
      MF = [{
        value: "short",
        labelKey: "controller:settingsTapHoldShort"
      }, {
        value: "medium",
        labelKey: "controller:settingsTapHoldMedium"
      }, {
        value: "long",
        labelKey: "controller:settingsTapHoldLong"
      }],
      eF = [{
        value: "hold",
        labelKey: "controller:settingsAttackHold"
      }, {
        value: "toggle",
        labelKey: "controller:settingsAttackToggle"
      }],
      DF = {
        southpaw: "controller:settingsLayoutSouthpaw",
        triggersSwapped: "controller:settingsLayoutTriggersSwapped"
      },
      LF = {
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
      CF = {
        gameplay: "controller:settingsGroupGameplay",
        menu: "controller:settingsGroupMenus",
        inventory: "controller:settingsGroupInventory",
        keyboard: "controller:settingsGroupKeyboard"
      },
      xF = [{
        kind: "fixed",
        stick: "move",
        labelKey: "controller:settingsActionMove"
      }, {
        kind: "fixed",
        stick: "look",
        labelKey: "controller:settingsActionLook"
      }],
      aF = KF.g.map((FF => {
        let {
          group: cF,
          actions: IF
        } = FF;
        const KF = IF.map((FF => ({
          kind: "action",
          action: FF
        })));
        return {
          titleKey: CF[cF],
          rows: "gameplay" === cF ? [...xF, ...KF] : KF
        }
      })),
      qF = sF.bb.filter((FF => "Home" !== FF)),
      PF = 1e4;
    class TF {
      constructor(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
        this.cancelButton = FF, this.openButton = cF, this.accepts = IF, this.startMs = null, this.ignoredUntilMs = new Map, this.cancelDownAtMs = null
      }
      update(FF, cF) {
        var IF;
        this.updateIgnored(FF, cF);
        const KF = cF - (null !== (IF = this.startMs) && void 0 !== IF ? IF : cF) >= 250;
        for (const sF of qF)
          if (sF !== this.cancelButton && KF && !this.ignoredUntilMs.has(sF) && FF.wasPressed(sF) && this.accepts(sF)) return {
            kind: "bind",
            button: sF
          };
        if (this.ignoredUntilMs.has(this.cancelButton)) return null;
        if (FF.wasPressed(this.cancelButton)) {
          if (!this.accepts(this.cancelButton)) return {
            kind: "cancel"
          };
          this.cancelDownAtMs = cF
        }
        return null === this.cancelDownAtMs ? null : FF.isHeld(this.cancelButton) && cF - this.cancelDownAtMs >= 700 ? (this.cancelDownAtMs = null, {
          kind: "bind",
          button: this.cancelButton
        }) : FF.wasReleased(this.cancelButton) ? (this.cancelDownAtMs = null, {
          kind: "cancel"
        }) : null
      }
      getBindHoldProgress(FF) {
        return null === this.cancelDownAtMs ? 0 : Math.min(1, (FF - this.cancelDownAtMs) / 700)
      }
      updateIgnored(FF, cF) {
        if (null === this.startMs) {
          this.startMs = cF;
          for (const cF of qF) FF.isDown(cF) && this.ignoredUntilMs.set(cF, 1 / 0);
          this.openButton && !this.ignoredUntilMs.has(this.openButton) && this.ignoredUntilMs.set(this.openButton, cF + 250)
        }
        for (const [IF, KF] of this.ignoredUntilMs) {
          const sF = FF.isDown(IF);
          KF === 1 / 0 ? sF || IF !== this.openButton ? sF || this.ignoredUntilMs.delete(IF) : this.ignoredUntilMs.set(IF, cF + 250) : cF >= KF ? this.ignoredUntilMs.delete(IF) : sF && this.ignoredUntilMs.set(IF, 1 / 0)
        }
      }
    }
    const dF = 6e3;
    class XF {
      constructor() {
        this.downAtMs = null, this.pressesAtMs = []
      }
      update(FF, cF) {
        let {
          pressed: IF,
          nu: KF
        } = FF;
        if (IF) {
          const FF = this.pressesAtMs.at(-1);
          if (this.pressesAtMs = void 0 !== FF && cF - FF < 1500 ? [...this.pressesAtMs, cF] : [cF], this.pressesAtMs.length >= 3) return 1
        }
        return KF ? (this.downAtMs ??= cF, Math.min(1, (cF - this.downAtMs) / 1500)) : (this.downAtMs = null, 0)
      }
    }
  },
  10705: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => AF,
      g: () => sF
    });
    let KF = null;
    const sF = function(FF) {
        const cF = {
          cycle: FF,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return KF = cF, () => {
          KF === cF && (KF = null)
        }
      },
      AF = () => {
        var FF;
        return null !== (FF = KF) && void 0 !== FF && FF.canCycle() ? KF.cycle : null
      }
  },
  6745: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => AF,
      g: () => uF
    });
    var KF = IF(83);
    const sF = new WeakMap,
      AF = FF => {
        var cF;
        const IF = FF.closest("[data-pad-slider]");
        return IF && null !== (cF = sF.get(IF)) && void 0 !== cF ? cF : null
      },
      uF = (FF, cF) => {
        const IF = (0, KF.useRef)(cF);
        IF.current = cF, (0, KF.useEffect)((() => {
          if (FF.current) return ((FF, cF) => (sF.set(FF, cF), () => {
            sF.get(FF) === cF && sF.delete(FF)
          }))(FF.current, {
            adjust: FF => {
              IF.current.adjust(FF)
            },
            setFraction: FF => {
              IF.current.setFraction(FF)
            },
            endDrag: () => {
              IF.current.endDrag()
            }
          })
        }), [FF])
      }
  },
  10810: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => sF,
      f: () => uF,
      g: () => AF,
      k: () => KF,
      n: () => iF,
      o: () => oF,
      r: () => rF
    });
    const KF = "controllerActionWheelOpen",
      sF = "controllerActionWheelAim",
      AF = "controllerActionWheelCommit",
      uF = "controllerActionWheelClose",
      iF = "controllerActionWheelPick";
    let bF = !1;
    const oF = () => bF,
      rF = FF => {
        bF = FF
      }
  },
  10805: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => AF,
      f: () => sF
    });
    let KF = 0;
    const sF = () => {
        KF++
      },
      AF = () => KF
  },
  10699: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => bF,
      g: () => sF,
      k: () => uF,
      m: () => AF,
      o: () => KF,
      q: () => oF
    });
    const KF = "controllerQuickChatWheelOpen",
      sF = "controllerQuickChatWheelAim",
      AF = "controllerQuickChatWheelCommit",
      uF = "controllerQuickChatWheelClose";
    let iF = !1;
    const bF = () => iF,
      oF = FF => {
        iF = FF
      }
  },
  10711: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => AF,
      i: () => sF
    });
    var KF = IF(34);
    const sF = "localBlockBroken";

    function AF() {
      return {
        onPlayerChangeBlock(FF, cF, IF, AF, uF, iF) {
          "Air" === iF && KF.k.YG(sF)
        }
      }
    }
  },
  10707: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => sF
    });
    var KF = IF(1451);

    function sF(FF, cF) {
      var IF, sF;
      try {
        const IF = (0, KF.e)();
        if ("function" === typeof IF) {
          const KF = new IF(FF, cF);
          if (KF.type === FF) return KF
        }
      } catch {}
      const AF = document.createEvent("Event");
      return AF.initEvent(FF, null !== (IF = null === cF || void 0 === cF ? void 0 : cF.bubbles) && void 0 !== IF && IF, null !== (sF = null === cF || void 0 === cF ? void 0 : cF.cancelable) && void 0 !== sF && sF), AF
    }
  },
  10760: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => uF
    });
    var KF = IF(10763),
      sF = IF(741),
      AF = IF(810);

    function uF(FF) {
      var cF, IF;
      if ((0, sF.y)(FF)) return !0;
      const uF = null !== (cF = null === (IF = AF.siteUsedData[AF.siteUsed]) || void 0 === IF ? void 0 : IF.adConfig.showRewardedAds) && void 0 !== cF && cF;
      for (const sF in FF) {
        const cF = FF[sF];
        if (null !== cF && void 0 !== cF && cF.items)
          for (const FF in cF.items)
            if ((0, KF.k)(cF.items[FF], uF)) return !1
      }
      return !0
    }
  },
  10816: () => {},
  10240: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/A.926fb88933484dfbde14.svg"
  },
  10244: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/B.9f5ec099f78f84e44427.svg"
  },
  10252: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  10257: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  10263: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/LB.3a20b15927b55d5d8b60.svg"
  },
  10271: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  10273: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/LT.9fdc5e69011b9d41f50a.svg"
  },
  10278: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  10285: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10289: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Menu.c903a662eb685211e52e.svg"
  },
  10293: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/RB.bba470ddb76ceec5d168.svg"
  },
  10301: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  10306: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/RT.e5a9fbcc3c79550111ca.svg"
  },
  10313: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  10318: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10327: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  10330: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/View.0c9378b5d720a636d50d.svg"
  },
  10334: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/X.c9377519af94e6dce1d7.svg"
  },
  10341: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Y.62d8c17731dd2e172426.svg"
  },
  10344: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/A.958a6de9474f8d0c9caf.svg"
  },
  10353: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/B.d05958bfa88a1162b47a.svg"
  },
  10355: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Down.db68fb3980768eb54671.svg"
  },
  10362: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  10365: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/LB.37a3c5128c958ec2a0c2.svg"
  },
  10373: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/LS.15b0cc5bf3f2fe7bbd8b.svg"
  },
  10375: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/LT.5412ae5222c69f8c833f.svg"
  },
  10384: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Left.4457b2895ce94a5df32e.svg"
  },
  10391: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10398: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Menu.1e8427f8133c9d456c53.svg"
  },
  10401: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/RB.c96c4aa2590209e930c7.svg"
  },
  10403: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/RS.8d70d147cf1ab136e845.svg"
  },
  10409: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/RT.1e4691bb5a7c049693df.svg"
  },
  10414: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Right.a1e101413040c540b879.svg"
  },
  10418: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10425: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Up.7544a65ad4f611a55775.svg"
  },
  10431: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/View.003cae39de89cae0b9d8.svg"
  },
  10440: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/X.d88b6e62dd8fb4bda32a.svg"
  },
  10447: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Y.428d3e70775877892f82.svg"
  },
  10451: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  10453: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  10456: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  10458: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Home.ea8b009cfa9562aa644e.svg"
  },
  10462: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/LB.f283d355d22fc107d6d6.svg"
  },
  10471: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  10479: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/LT.13e66c122e7ee04bb876.svg"
  },
  10483: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  10489: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10497: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Menu.90fc4e918900eb5062a0.svg"
  },
  10499: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/RB.918a7f16dc054d96b6f3.svg"
  },
  10503: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  10508: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/RT.a0523211130959598bed.svg"
  },
  10510: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  10512: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10519: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  10527: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/View.0bc952e292c28c3baac2.svg"
  },
  10534: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  10543: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  },
  10550: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  10552: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  10557: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  10561: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Home.8898f76b20962fe52ab7.svg"
  },
  10565: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/LB.689ba3703ae248f2e4cc.svg"
  },
  10572: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  10576: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/LT.9c2d10d335ab5c590525.svg"
  },
  10579: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  10586: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10591: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Menu.9e485791ea97009871ca.svg"
  },
  10598: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/RB.7ee5ce48dd551f993f80.svg"
  },
  10602: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  10606: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/RT.903ecadc55a9e9e00f07.svg"
  },
  10610: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  10612: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10620: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  10623: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/View.3c5eeb34f0413bde4a65.svg"
  },
  10627: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  10631: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);