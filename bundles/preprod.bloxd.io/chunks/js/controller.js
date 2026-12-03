export const id = 37;
export const ids = [37];
export const modules = {
  10233: (II, RI, sI) => {
    var WI = {
      "./nintendo/A.svg": 10239,
      "./nintendo/B.svg": 10245,
      "./nintendo/Down.svg": 10253,
      "./nintendo/Home.svg": 10259,
      "./nintendo/LB.svg": 10264,
      "./nintendo/LS.svg": 10267,
      "./nintendo/LT.svg": 10274,
      "./nintendo/Left.svg": 10277,
      "./nintendo/LeftStick.svg": 10279,
      "./nintendo/Menu.svg": 10283,
      "./nintendo/RB.svg": 10286,
      "./nintendo/RS.svg": 10288,
      "./nintendo/RT.svg": 10296,
      "./nintendo/Right.svg": 10299,
      "./nintendo/RightStick.svg": 10305,
      "./nintendo/Up.svg": 10307,
      "./nintendo/View.svg": 10313,
      "./nintendo/X.svg": 10315,
      "./nintendo/Y.svg": 10318,
      "./playstation/A.svg": 10320,
      "./playstation/B.svg": 10327,
      "./playstation/Down.svg": 10329,
      "./playstation/Home.svg": 10333,
      "./playstation/LB.svg": 10341,
      "./playstation/LS.svg": 10349,
      "./playstation/LT.svg": 10352,
      "./playstation/Left.svg": 10360,
      "./playstation/LeftStick.svg": 10368,
      "./playstation/Menu.svg": 10375,
      "./playstation/RB.svg": 10381,
      "./playstation/RS.svg": 10390,
      "./playstation/RT.svg": 10393,
      "./playstation/Right.svg": 10399,
      "./playstation/RightStick.svg": 10407,
      "./playstation/Up.svg": 10412,
      "./playstation/View.svg": 10421,
      "./playstation/X.svg": 10430,
      "./playstation/Y.svg": 10437,
      "./steamdeck/A.svg": 10442,
      "./steamdeck/B.svg": 10444,
      "./steamdeck/Down.svg": 10446,
      "./steamdeck/Home.svg": 10453,
      "./steamdeck/LB.svg": 10459,
      "./steamdeck/LS.svg": 10464,
      "./steamdeck/LT.svg": 10472,
      "./steamdeck/Left.svg": 10480,
      "./steamdeck/LeftStick.svg": 10483,
      "./steamdeck/Menu.svg": 10487,
      "./steamdeck/RB.svg": 10494,
      "./steamdeck/RS.svg": 10502,
      "./steamdeck/RT.svg": 10505,
      "./steamdeck/Right.svg": 10507,
      "./steamdeck/RightStick.svg": 10515,
      "./steamdeck/Up.svg": 10520,
      "./steamdeck/View.svg": 10522,
      "./steamdeck/X.svg": 10531,
      "./steamdeck/Y.svg": 10537,
      "./xbox/A.svg": 10541,
      "./xbox/B.svg": 10548,
      "./xbox/Down.svg": 10553,
      "./xbox/Home.svg": 10559,
      "./xbox/LB.svg": 10564,
      "./xbox/LS.svg": 10566,
      "./xbox/LT.svg": 10571,
      "./xbox/Left.svg": 10577,
      "./xbox/LeftStick.svg": 10585,
      "./xbox/Menu.svg": 10592,
      "./xbox/RB.svg": 10594,
      "./xbox/RS.svg": 10600,
      "./xbox/RT.svg": 10603,
      "./xbox/Right.svg": 10612,
      "./xbox/RightStick.svg": 10617,
      "./xbox/Up.svg": 10626,
      "./xbox/View.svg": 10632,
      "./xbox/X.svg": 10635,
      "./xbox/Y.svg": 10643
    };

    function QI(II) {
      var RI = TI(II);
      return sI(RI)
    }

    function TI(II) {
      if (!sI.o(WI, II)) {
        var RI = new Error("Cannot find module '" + II + "'");
        throw RI.code = "MODULE_NOT_FOUND", RI
      }
      return WI[II]
    }
    QI.keys = function() {
      return Object.keys(WI)
    }, QI.resolve = TI, II.exports = QI, QI.id = 10233
  },
  10811: (II, RI, sI) => {
    sI.d(RI, {
      c: () => ZI,
      g: () => rI,
      j: () => dI
    });
    var WI = sI(73),
      QI = sI(6036),
      TI = sI(1388),
      eI = sI(1825),
      gI = sI(35),
      MI = sI(5363),
      OI = sI(3515),
      lI = sI(1511),
      AI = sI(4055),
      cI = sI(2452),
      zI = sI(2488),
      JI = sI(1468),
      qI = sI(30),
      XI = sI(2068),
      wI = sI(1368),
      EI = sI.n(wI),
      kI = sI(10815),
      bI = sI(10821),
      xI = sI(10824),
      SI = sI(10707),
      HI = sI(10826),
      pI = sI(4395),
      vI = (sI(10829), sI(1575));
    let KI = null;

    function rI() {
      return null !== KI
    }

    function dI() {
      return "pad" === KI
    }

    function jI() {
      return "inGame" === qI.b.get("gameState") && !(0, XI.k)()
    }

    function nI(II) {
      return (0, bI.s)(II, lI.j, bI.c, bI.e, bI.h)
    }
    const ZI = (0, WI.memo)((function() {
      const {
        t: II
      } = (0, JI.H)(), {
        userContext: RI
      } = (0, TI.b)(), [sI, qI] = (0, WI.useState)(null), [wI, rI] = (0, WI.useState)(null), dI = (0, WI.useRef)(null), ZI = (0, WI.useCallback)((II => {
        dI.current = II, rI(II)
      }), []), LI = (0, WI.useRef)(0), CI = (0, WI.useRef)(null), FI = (0, WI.useRef)({
        x: 0,
        y: 0
      }), [iI, mI] = (0, WI.useState)(0), VI = (0, WI.useMemo)((() => function(II) {
        const RI = [];
        for (let WI = 0; WI < lI.j; WI++) {
          var sI;
          RI.push(null !== (sI = II[WI]) && void 0 !== sI ? sI : null)
        }
        return RI
      }((0, AI.k)(RI.getPlayerCosmetics().emote))), [RI, iI]);
      (0, zI.b)("cosmeticsUpdated", (II => {
        II.some((II => II.local && "emote" === II.vI)) && mI((II => II + 1))
      }));
      const DI = (0, WI.useRef)(!1),
        BI = (0, WI.useCallback)((function(II) {
          let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          "pad" === II && (0, xI.e)(), DI.current = RI, FI.current = {
            x: 0,
            y: 0
          }, ZI(null), qI(II)
        }), [ZI]),
        tI = (0, WI.useCallback)((() => {
          qI(null), ZI(null), FI.current = {
            x: 0,
            y: 0
          }
        }), [ZI]),
        fI = (0, WI.useCallback)((II => {
          if (Date.now() < LI.current) return;
          const RI = (0, OI.h)(II),
            sI = !!RI.holdUntilMove,
            WI = sI ? 600 : Math.ceil(1e3 * RI.animation.animation_length / OI.c) + 200;
          LI.current = Date.now() + WI, CI.current = II, cI.gameBridge.send("playEmote", II), cI.gameBridge.send("applyTemporaryThirdPerson", sI ? {} : {
            durationMs: WI
          })
        }), []);
      (0, eI.g)("requestToggleEmoteWheel", (() => {
        null === sI ? jI() && BI("click") : tI()
      })), (0, eI.g)("requestEmoteWheelHoldOpen", (() => {
        null === sI && jI() && BI((0, kI.d)() ? "hold" : "click")
      })), (0, eI.g)("requestEmoteWheelPadOpen", (II => {
        null !== sI || !jI() || (0, SI.e)() || (0, HI.p)() || BI("pad", II)
      })), (0, eI.g)("requestEmoteRepeatLast", (() => {
        if (null !== sI || !jI() || (0, SI.e)() || (0, HI.p)()) return;
        const II = CI.current;
        null !== II && VI.includes(II) ? fI(II) : BI("pad", !0)
      }));
      const YI = () => {
        const II = dI.current,
          RI = null !== II ? VI[II] : null;
        null !== RI && "pad" === sI && Date.now() < LI.current || (tI(), null !== RI && fI(RI))
      };
      (0, eI.g)("emoteWheelPadAim", (II => {
        if ("pad" !== sI) return;
        const RI = (0, bI.B)(II, lI.j, dI.current);
        ZI(null !== RI && null !== VI[RI] ? RI : null)
      })), (0, eI.g)("requestEmoteWheelPadCommit", (II => {
        "pad" !== sI || II && DI.current || YI()
      })), (0, eI.g)("appManagerUpdated|activeInputDevice", (II => {
        null !== sI && "pad" === sI !== ("gamepad" === II) && tI()
      })), (0, WI.useLayoutEffect)((() => (KI = sI, (0, MI.q)("emoteWheel", "pad" === sI), gI.m.QA(MI.i), () => {
        KI = null, (0, MI.q)("emoteWheel", !1), gI.m.QA(MI.i)
      })), [sI]), (0, eI.g)("requestEmoteWheelHoldRelease", (() => {
        "hold" === sI && YI()
      })), (0, eI.g)("requestEmoteWheelClose", (() => {
        null !== sI && tI()
      })), (0, eI.g)("appManagerUpdated|gameState", (II => {
        "inGame" !== II && tI()
      }));
      const UI = () => {
        (0, XI.k)() && tI()
      };
      if ((0, eI.g)("appManagerUpdated|openEverythingMenuName", UI), (0, eI.g)("appManagerUpdated|openInGameMenuName", UI), (0, eI.g)("pointerLockUpdate", (II => {
          II || "hold" !== sI || tI()
        })), (0, WI.useEffect)((() => {
          if (null === sI) return;
          const II = II => {
            "Escape" === II.key && (II.stopImmediatePropagation(), II.preventDefault(), tI())
          };
          return document.addEventListener("keydown", II, !0), () => {
            document.removeEventListener("keydown", II, !0)
          }
        }), [sI, tI]), (0, QI.d)(!0, "click" === sI, "EmoteWheelOverlay"), (0, WI.useEffect)((() => {
          if ("hold" === sI) return cI.gameBridge.send("holdEmoteWheel", !0), () => {
            cI.gameBridge.send("holdEmoteWheel", !1)
          }
        }), [sI]), (0, WI.useEffect)((() => {
          if ("hold" !== sI) return;
          const II = parseFloat(window.getComputedStyle(document.documentElement).fontSize),
            RI = bI.q * II,
            WI = bI.o * II,
            QI = II => {
              let sI = FI.current.x + II.movementX,
                QI = FI.current.y + II.movementY;
              const TI = Math.hypot(sI, QI);
              if (TI > RI) {
                const II = RI / TI;
                sI *= II, QI *= II
              }
              FI.current = {
                x: sI,
                y: QI
              }, ZI(function(II, RI, sI, WI) {
                if (Math.hypot(II, RI) < sI) return null;
                const QI = (0, bI.t)(II, RI, lI.j);
                return null === WI[QI] ? null : QI
              }(sI, QI, WI, VI))
            };
          return document.addEventListener("mousemove", QI), () => {
            document.removeEventListener("mousemove", QI)
          }
        }), [sI, VI, ZI]), null === sI) return null;
      const GI = "hold" === sI || "pad" === sI,
        uI = null !== wI ? VI[wI] : null,
        NI = null !== uI ? (0, OI.h)(uI).displayName : II("emotes:pickEmote");
      return (0, vI.jsx)("div", {
        className: EI()("EmoteWheelOverlay", {
          EmoteWheelOverlayPad: "pad" === sI
        }),
        onMouseDown: II => {
          II.target === II.currentTarget && tI()
        },
        children: (0, vI.jsxs)("div", {
          className: "EmoteWheel",
          style: {
            width: 2 * bI.q + "rem",
            height: 2 * bI.q + "rem"
          },
          children: [(0, vI.jsxs)("svg", {
            className: "EmoteWheelSvg",
            viewBox: `0 0 ${bI.l} ${bI.l}`,
            children: [VI.map(((RI, sI) => {
              const WI = null !== RI,
                QI = GI && sI === wI;
              return (0, vI.jsx)("path", {
                d: nI(sI),
                className: EI()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: QI,
                  EmoteWheelWedgeDisabled: !WI
                }),
                onClick: II => {
                  II.stopPropagation(), null !== RI && (II => {
                    tI(), fI(II)
                  })(RI)
                },
                "aria-label": null !== RI ? (0, OI.h)(RI).displayName : II("emotes:emptySlot")
              }, sI)
            })), (0, vI.jsx)("circle", {
              className: "EmoteWheelOuterRing",
              cx: bI.c,
              cy: bI.c,
              r: bI.h
            }), (0, vI.jsx)("circle", {
              className: "EmoteWheelInnerRing",
              cx: bI.c,
              cy: bI.c,
              r: bI.e
            }), GI && null !== wI && (0, vI.jsx)("path", {
              className: "EmoteWheelWedgeOutline",
              d: nI(wI)
            })]
          }), VI.map(((II, RI) => {
            const sI = null !== II,
              WI = GI && RI === wI,
              QI = (0, bI.u)(RI, lI.j),
              TI = bI.b * Math.cos(QI),
              eI = bI.b * Math.sin(QI);
            return (0, vI.jsx)("div", {
              className: EI()("EmoteWheelSlotIcon", {
                EmoteWheelSlotIconHighlighted: WI,
                EmoteWheelSlotIconDisabled: !sI
              }),
              style: {
                left: `calc(50% + ${TI}rem)`,
                top: `calc(50% + ${eI}rem)`,
                backgroundImage: sI ? `url(${(0,pI.g)("emote",II)})` : void 0
              },
              "aria-hidden": !0
            }, RI)
          })), (0, vI.jsx)("div", {
            className: "EmoteWheelHint SmallTextBold",
            children: NI
          })]
        })
      })
    }))
  },
  6658: (II, RI, sI) => {
    sI.d(RI, {
      e: () => JI,
      g: () => bI,
      j: () => qI,
      m: () => kI
    });
    var WI = sI(73),
      QI = sI(6661),
      TI = sI(5778),
      eI = sI(1714),
      gI = sI(4885),
      MI = sI(1368),
      OI = sI.n(MI),
      lI = sI(1703),
      AI = sI(2200),
      cI = sI(6678),
      zI = sI(1575);

    function JI(II) {
      let {
        label: RI,
        onClick: sI,
        checked: WI,
        circleInfoText: QI,
        className: gI,
        disabled: MI,
        note: lI
      } = II;
      return (0, zI.jsxs)("div", {
        "aria-disabled": MI || void 0,
        "data-pad-focusable": !0,
        className: OI()("SettingBox CheckboxContainer", {
          [gI]: gI,
          SettingBoxDisabled: MI
        }),
        onClick: () => {
          MI || sI(!WI)
        },
        children: [(0, zI.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, zI.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, zI.jsx)(TI.b, {
              className: "SettingsCheckbox",
              checked: WI,
              disabled: MI,
              onChange: () => {}
            })
          }), (0, zI.jsxs)("div", {
            className: "CheckboxText",
            children: [RI, QI && (0, zI.jsx)("span", {
              onClick: II => II.stopPropagation(),
              children: (0, zI.jsx)(eI.d, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: QI
              })
            })]
          })]
        }), lI && (0, zI.jsx)("div", {
          className: "SettingNote",
          children: lI
        })]
      })
    }

    function qI(II) {
      let {
        name: RI,
        onChange: sI,
        min: QI,
        max: TI,
        step: gI,
        initValue: MI,
        circleInfoText: lI,
        format: AI,
        className: cI,
        padStep: JI,
        disabled: qI = !1,
        selectableMax: XI,
        cappedNote: wI,
        note: kI,
        onChangeComplete: bI,
        labelAction: xI
      } = II;
      const [SI, HI] = (0, WI.useState)(MI), pI = (0, WI.useRef)(MI);
      (0, WI.useEffect)((() => {
        pI.current = MI, HI(MI)
      }), [MI]);
      const vI = void 0 !== XI && XI < TI,
        KI = vI ? {
          "--slider-selectable": (XI - QI) / (TI - QI)
        } : void 0,
        rI = vI && wI ? wI : kI,
        dI = (0, zI.jsxs)("div", {
          className: "SliderText",
          children: [`${RI}: ${AI?AI(SI):SI}`, lI && (0, zI.jsx)(eI.d, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: lI
          })]
        });
      return (0, zI.jsxs)("div", {
        className: OI()("SettingBox SettingsSliderDiv", {
          [cI]: cI,
          SettingBoxDisabled: qI,
          SliderCapped: vI
        }),
        style: KI,
        children: [void 0 === xI && dI, void 0 !== xI && (0, zI.jsxs)("div", {
          className: "SliderHeader",
          children: [dI, xI]
        }), (0, zI.jsx)("div", {
          className: "SliderDiv",
          children: (0, zI.jsx)(EI, {
            value: SI,
            min: QI,
            max: TI,
            step: gI,
            onChange: II => {
              if (vI && II >= XI && SI === XI) return;
              const RI = vI ? Math.min(II, XI) : II;
              pI.current = RI, HI(RI), sI(RI)
            },
            onChangeComplete: bI && (() => {
              bI(pI.current)
            }),
            format: AI,
            padStep: JI,
            disabled: qI
          })
        }), rI && (0, zI.jsx)("div", {
          className: "SettingNote",
          children: rI
        })]
      })
    }
    const XI = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function wI(II) {
      var RI;
      return (null !== (RI = String(II).split(".")[1]) && void 0 !== RI ? RI : "").length
    }

    function EI(II) {
      let {
        value: RI,
        min: sI,
        max: TI,
        step: eI,
        onChange: gI,
        orientation: MI,
        reverse: OI,
        setIsChanging: lI,
        tooltip: AI,
        labels: JI,
        handleLabel: qI,
        format: EI,
        onChangeStart: kI,
        onChangeComplete: bI,
        padStep: xI,
        disabled: SI = !1
      } = II;
      const HI = (0, WI.useRef)(null),
        pI = (0, WI.useRef)(null);
      (0, WI.useLayoutEffect)((() => {
        var II, RI, sI;
        const WI = null !== (II = null === (RI = HI.current) || void 0 === RI ? void 0 : RI.querySelector(".rangeslider")) && void 0 !== II ? II : null;
        null === WI || void 0 === WI || WI.setAttribute("data-pad-slider", ""), null === WI || void 0 === WI || WI.setAttribute("data-pad-focusable", ""), null === WI || void 0 === WI || null === (sI = WI.querySelector(".rangeslider__handle")) || void 0 === sI || sI.setAttribute("data-pad-slider-handle", ""), pI.current = WI
      }), []), (0, WI.useLayoutEffect)((() => {
        var II, RI;
        SI ? null === (II = pI.current) || void 0 === II || II.setAttribute("aria-disabled", "true") : null === (RI = pI.current) || void 0 === RI || RI.removeAttribute("aria-disabled")
      }), [SI]);
      const vI = Math.max(wI(eI), wI(sI)),
        KI = II => {
          if (II >= TI) return TI;
          if (II <= sI) return sI;
          const RI = Number((Math.round((II - sI) / eI) * eI + sI).toFixed(vI));
          return Math.min(TI, Math.max(sI, RI))
        },
        rI = (0, WI.useRef)(bI);
      rI.current = bI, (0, WI.useEffect)((() => {
        const II = HI.current;
        if (!II) return;
        const RI = II => {
          var RI;
          XI.has(II.key) && (null === (RI = rI.current) || void 0 === RI || RI.call(rI))
        };
        return II.addEventListener("keyup", RI), () => {
          II.removeEventListener("keyup", RI)
        }
      }), []);
      const dI = (0, WI.useRef)(null),
        jI = (0, WI.useRef)((() => {}));
      jI.current = () => {
        null === lI || void 0 === lI || lI(!1), null === bI || void 0 === bI || bI()
      }, (0, WI.useLayoutEffect)((() => {
        const II = dI.current,
          RI = HI.current;
        let sI = !1;
        const WI = () => {
            II.state.active && II.handleEnd()
          },
          QI = II => {
            sI = Array.from(II.touches).some((II => II.target instanceof Node && RI.contains(II.target))), "touchcancel" !== II.type || sI || WI()
          },
          TI = () => {
            sI || document.hasFocus() || WI()
          },
          eI = II => {
            sI || II.buttons !== 1 << [0, 2, 1][II.button] || WI()
          };
        return RI.addEventListener("touchstart", QI, !0), RI.addEventListener("touchend", QI, !0), RI.addEventListener("touchcancel", QI, !0), window.addEventListener("blur", TI), document.addEventListener("mousedown", eI, !0), () => {
          RI.removeEventListener("touchstart", QI, !0), RI.removeEventListener("touchend", QI, !0), RI.removeEventListener("touchcancel", QI, !0), window.removeEventListener("blur", TI), document.removeEventListener("mousedown", eI, !0), document.removeEventListener("mousemove", II.handleDrag), document.removeEventListener("mouseup", II.handleEnd), II.state.active && jI.current()
        }
      }), []);
      const nI = (0, WI.useRef)(!1);
      return (0, cI.e)(pI, {
        adjust: II => {
          if (SI) return;
          const WI = null !== xI && void 0 !== xI ? xI : Math.max(eI, Math.round((TI - sI) / 20 / eI) * eI),
            QI = KI(RI + II * WI * (OI ? -1 : 1));
          QI !== RI && (null === kI || void 0 === kI || kI(), gI(QI), null === bI || void 0 === bI || bI())
        },
        setFraction: II => {
          if (SI) return;
          const WI = KI(sI + (OI ? 1 - II : II) * (TI - sI));
          WI !== RI && (nI.current || (nI.current = !0, null === kI || void 0 === kI || kI()), gI(WI))
        },
        endDrag: () => {
          nI.current && (nI.current = !1, null === bI || void 0 === bI || bI())
        }
      }), (0, zI.jsx)("div", {
        ref: HI,
        style: {
          display: "contents"
        },
        children: (0, zI.jsx)(QI.c, {
          ref: dI,
          value: RI,
          min: sI,
          max: TI,
          step: eI,
          onChange: (II, RI) => {
            if ("keydown" !== RI.type) {
              if ("mousemove" === RI.type && 0 === RI.buttons) return void dI.current.handleEnd();
              if (dI.current.state.limit <= 0) return
            }
            gI(KI(II))
          },
          orientation: MI,
          reverse: OI,
          tooltip: AI,
          labels: JI,
          handleLabel: qI,
          format: EI,
          onChangeStart: () => {
            null === kI || void 0 === kI || kI(), null === lI || void 0 === lI || lI(!0)
          },
          onChangeComplete: () => {
            jI.current()
          }
        })
      })
    }
    async function kI() {
      const II = lI.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await II.getResult() && (0, AI.reloadBloxd)()
    }

    function bI(II) {
      let {
        label: RI,
        options: sI,
        value: WI,
        onChange: QI,
        circleInfoText: TI
      } = II;
      return (0, zI.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, zI.jsxs)("div", {
          className: "SliderText",
          children: [RI, TI && (0, zI.jsx)(eI.d, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: TI
          })]
        }), (0, zI.jsx)(gI.c, {
          ariaLabel: RI,
          options: sI,
          value: WI,
          onChange: QI
        })]
      })
    }
  },
  10752: (II, RI, sI) => {
    sI.d(RI, {
      c: () => eI,
      g: () => TI
    });
    var WI = sI(2432);
    const QI = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      TI = II => "string" === typeof II.icon && "" !== II.icon && "string" === typeof II.keycode && QI.test(II.keycode),
      eI = II => "Space" === II ? "_" : WI.i[II]
  },
  10815: (II, RI, sI) => {
    sI.d(RI, {
      d: () => QI
    });
    var WI = sI(30);

    function QI() {
      return !WI.b.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  10821: (II, RI, sI) => {
    sI.d(RI, {
      B: () => zI,
      b: () => TI,
      c: () => gI,
      e: () => OI,
      h: () => MI,
      l: () => eI,
      o: () => QI,
      q: () => WI,
      s: () => JI,
      t: () => AI,
      u: () => lI,
      x: () => cI
    });
    const WI = 14,
      QI = 6,
      TI = (WI + QI) / 2,
      eI = 200,
      gI = eI / 2,
      MI = eI / 2 - 1,
      OI = QI / WI * (eI / 2),
      lI = (II, RI) => -Math.PI / 2 + 2 * II * Math.PI / RI,
      AI = (II, RI, sI) => {
        const WI = 2 * Math.PI / sI;
        return (Math.round((Math.atan2(RI, II) + Math.PI / 2) / WI) % sI + sI) % sI
      },
      cI = .5,
      zI = (II, RI, sI) => Math.hypot(II.x, II.y) < cI ? sI : AI(II.x, II.y, RI),
      JI = (II, RI, sI, WI, QI) => {
        const TI = Math.PI / RI,
          eI = lI(II, RI),
          gI = eI - TI,
          MI = eI + TI,
          OI = (II, RI) => `${sI+II*Math.cos(RI)} ${sI+II*Math.sin(RI)}`;
        return [`M ${OI(WI,gI)}`, `L ${OI(QI,gI)}`, `A ${QI} ${QI} 0 0 1 ${OI(QI,MI)}`, `L ${OI(WI,MI)}`, `A ${WI} ${WI} 0 0 0 ${OI(WI,gI)}`, "Z"].join(" ")
      }
  },
  10841: (II, RI, sI) => {
    sI.d(RI, {
      c: () => eI
    });
    var WI = sI(73),
      QI = sI(10789),
      TI = sI(3850);

    function eI() {
      const II = (0, TI.f)("shopInfo"),
        [, RI] = (0, WI.useState)((() => (0, QI.d)(II)));
      return (0, TI.e)("shopInfo", (II => {
        RI((0, QI.d)(II))
      })), !(0, QI.d)(II)
    }
  },
  10189: (II, RI, sI) => {
    sI.d(RI, {
      B: () => JI,
      d: () => eI,
      g: () => QI,
      k: () => TI,
      o: () => cI,
      q: () => AI,
      r: () => OI,
      t: () => gI,
      u: () => WI,
      x: () => zI
    });
    const WI = ["menuConfirm", "menuBack", "menuTabPrevious", "menuTabNext", "menuPageUp", "menuPageDown", "menuSecondary", "menuToggleCursor"],
      QI = [{
        group: "gameplay",
        actions: ["jump", "sneak", "sneakToggle", "zoom", "sprint", "attack", "use", "hotbarPrevious", "hotbarNext", "inventory", "actionButton", "perspective", "pickBlock", "drop", "emoteWheel", "chat", "pause", "leaderboard"]
      }, {
        group: "menu",
        actions: WI
      }, {
        group: "inventory",
        actions: ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryClose", "inventoryPanelPrevious", "inventoryPanelNext", "inventoryDrop", "inventoryHotbarSwap"]
      }, {
        group: "keyboard",
        actions: ["keyboardType", "keyboardBackspace", "keyboardSpace", "keyboardCaretLeft", "keyboardCaretRight", "keyboardShift", "keyboardSymbols", "keyboardSubmit", "keyboardClose", "keyboardChannel"]
      }],
      TI = {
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
      eI = [
        ["pickBlock", "perspective"],
        ["zoom", "sneakToggle"]
      ],
      gI = II => {
        var RI;
        return null !== (RI = eI.find((RI => RI.includes(II)))) && void 0 !== RI ? RI : [II]
      },
      MI = Object.fromEntries(QI.flatMap((II => {
        let {
          group: RI,
          actions: sI
        } = II;
        return sI.map((II => [II, RI]))
      }))),
      OI = II => MI[II],
      lI = {
        pause: ["menu"],
        leaderboard: ["menu"],
        inventory: ["menu"],
        menuPageUp: ["inventory"],
        menuPageDown: ["inventory"]
      },
      AI = II => {
        var RI;
        return [OI(II), ...null !== (RI = lI[II]) && void 0 !== RI ? RI : []]
      },
      cI = new Set(["menu", "inventory", "keyboard"]),
      zI = {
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
      JI = new Set(["forward", "backward", "left", "right"])
  },
  10186: (II, RI, sI) => {
    sI.d(RI, {
      B: () => kI,
      E: () => KI,
      I: () => lI,
      L: () => vI,
      O: () => jI,
      b: () => EI,
      f: () => xI,
      h: () => cI,
      l: () => zI,
      p: () => ZI,
      s: () => dI,
      u: () => rI,
      w: () => bI,
      y: () => nI,
      z: () => pI
    });
    var WI = sI(10189),
      QI = sI(10198),
      TI = sI(10173),
      eI = sI(10213);
    const gI = II => {
        var RI, sI;
        return null !== (RI = null === (sI = WI.d.find((RI => {
          let [sI] = RI;
          return sI === II
        }))) || void 0 === sI ? void 0 : sI[1]) && void 0 !== RI ? RI : II
      },
      MI = (II, RI) => {
        var sI;
        const QI = gI(RI);
        return null !== (sI = II[QI]) && void 0 !== sI ? sI : WI.k[QI]
      },
      OI = new Map([
        ["menuConfirm", "menuBack"],
        ["inventoryPrimary", "inventoryClose"],
        ["keyboardType", "keyboardClose"]
      ].flatMap((II => {
        let [RI, sI] = II;
        return [
          [RI, sI],
          [sI, RI]
        ]
      }))),
      lI = (II, RI) => null !== II && void 0 !== II ? II : "nintendo" === RI,
      AI = II => lI((0, QI.g)().swapConfirmBack, (0, QI.j)()) && OI.get(II) || II,
      cI = II => MI((0, QI.g)().bindings, AI(II)),
      zI = II => WI.k[gI(AI(II))],
      JI = Object.keys(WI.k),
      qI = II => "gameplay" === (0, WI.r)(II) ? ["gameplay"] : (0, WI.q)(II),
      XI = (II, RI) => {
        const sI = qI(RI);
        return qI(II).some((II => sI.includes(II)))
      },
      wI = (II, RI, sI) => {
        const QI = MI(II, RI),
          eI = new Set((0, WI.t)(RI)),
          OI = [...eI];
        for (let WI = OI.pop(); WI; WI = OI.pop())
          for (const RI of JI) {
            const TI = MI(II, RI);
            eI.has(RI) || TI !== sI && TI !== QI || !XI(WI, RI) || (eI.add(RI), OI.push(RI))
          }
        const lI = {
          ...II
        };
        for (const AI of eI) {
          const RI = MI(II, AI) === QI ? sI : QI,
            eI = (0, WI.q)(AI).some((II => WI.o.has(II)));
          if ((0, TI.I)(RI) && eI) return null;
          lI[gI(AI)] = RI
        }
        for (const TI of Object.keys(lI)) lI[TI] === WI.k[TI] && delete lI[TI];
        return lI
      },
      EI = (II, RI) => null !== wI((0, QI.g)().bindings, AI(II), RI),
      kI = (II, RI) => {
        if (cI(II) === RI) return !0;
        const sI = wI((0, QI.g)().bindings, AI(II), RI);
        return !!sI && ((0, QI.n)({
          bindings: sI
        }), !0)
      },
      bI = (II, RI) => {
        const sI = (0, WI.t)(RI);
        return JI.filter((RI => gI(RI) === RI && !sI.includes(RI) && MI(II, AI(RI)) !== cI(RI)))
      },
      xI = ["southpaw", "triggersSwapped"],
      SI = {
        southpaw: {
          sprint: "RS",
          sneakToggle: "LS"
        },
        triggersSwapped: {
          attack: "LT",
          use: "RT"
        }
      },
      HI = II => Object.keys(SI[II]),
      pI = (II, RI) => "southpaw" === II ? RI.swapSticks : HI(II).every((sI => MI(RI.bindings, sI) === SI[II][sI])),
      vI = (II, RI) => {
        const sI = (0, QI.g)();
        let TI = sI.bindings;
        for (const QI of HI(II)) {
          const sI = RI ? SI[II][QI] : WI.k[QI];
          if (TI = wI(TI, QI, sI), !TI) return !1
        }
        return (0, QI.n)({
          swapSticks: "southpaw" === II ? RI : sI.swapSticks,
          bindings: TI
        }), !0
      },
      KI = () => {
        (0, QI.n)({
          swapSticks: !1,
          bindings: {}
        })
      },
      rI = () => (0, QI.g)().swapSticks ? "RightStick" : "LeftStick",
      dI = () => (0, QI.g)().swapSticks ? "LeftStick" : "RightStick",
      jI = II => (0, QI.g)().swapSticks && (0, TI.I)(II),
      nI = II => jI(II) ? rI() : dI(),
      ZI = II => {
        if (WI.B.has(II)) return rI();
        const RI = WI.x[II];
        return RI && ("leaderboard" !== RI || (0, eI.c)(II, (0, eI.b)())) ? cI(RI) : null
      }
  },
  10156: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      ControllerCategory: () => bg,
      ControllerGlyph: () => pQ,
      ControllerRoot: () => be,
      PadLobbyShortcuts: () => me,
      PadSneakChip: () => re,
      PadTooltip: () => je,
      attachPressToContinue: () => Ge,
      getBoundButton: () => lI.h,
      getControllerSettings: () => cI.g,
      getGlyphForNoaAction: () => lI.p,
      getInventoryCursorState: () => Sg,
      getMenuShortcutButton: () => us,
      getPadGlyphIconName: () => pe,
      getPadGlyphIconUrl: () => ve,
      getPadRepeatTiming: () => qI.d,
      handOverPadFocus: () => pg,
      hasActivePad: () => xg,
      isPadSteppingSlots: () => Hg
    });
    const WI = JSON.parse('{"controller":{"inventoryTake":"Take","inventoryTakeHalf":"Take half","inventoryPlace":"Place","inventoryPlaceOne":"Place one","inventoryQuickMove":"Quick move","inventoryToHotbar":"To hotbar","inventoryPutBack":"Put back","inventoryHotbarSwap":"Swap with hotbar","inventorySwapHere":"Swap here","inventoryCancel":"Cancel","inventoryClose":"Close","inventoryDrop":"Drop (hold: stack)","inventorySelect":"Select","inventoryCraft":"Craft (hold to repeat)","inventoryCraftAll":"Craft all","inventoryChooseRecipe":"Choose","inventoryBackToRecipes":"Back to recipes","inventoryType":"Type","inventoryPanels":"Switch panel","inventoryCategory":"Category","inventoryPage":"Page","disconnected":"Controller disconnected","gameplayReload":"Reload","gameplayActionWheelHint":"(hold for more)","gameplaySneaking":"Sneaking","gameplayLoadFailedTitle":"Controller unavailable","gameplayLoadFailedSubtitle":"Reload the page to play with your controller.","gameplayDropStack":"Keep holding to drop the stack","gameplayAttackLatched":"Attacking","gameplayPickBlock":"Pick block","padButtonView":"View","padButtonMenu":"Menu","padButtonHome":"Home","padButtonCreate":"Create","padButtonOptions":"Options","padButtonDpadUp":"D-pad \u2191","padButtonDpadDown":"D-pad \u2193","padButtonDpadLeft":"D-pad \u2190","padButtonDpadRight":"D-pad \u2192","padButtonLeftStick":"L Stick","padButtonRightStick":"R Stick","settingsLook":"Look","settingsLookSensitivityX":"Look sensitivity (horizontal)","settingsLookSensitivityY":"Look sensitivity (vertical)","settingsAimLookSensitivity":"Look sensitivity while aiming (use held)","settingsInvertLookX":"Invert horizontal look","settingsInvertLookY":"Invert vertical look","settingsLookCurve":"Look curve","settingsLookCurveHint":"Steep gives finer aim near the centre, Linear turns at an even rate, and Boost turns faster when you hold the stick all the way.","settingsCurveExponential":"Steep","settingsCurveLinear":"Linear","settingsCurveBoost":"Boost","settingsLookDeadzone":"Look deadzone","settingsGyro":"Gyro aiming","settingsGyroToggle":"Aim by moving the controller","settingsGyroToggleInfo":"Turn and tilt the controller to aim, on top of the right stick.","settingsGyroTogglePhone":"Aim by moving your phone or tablet","settingsGyroToggleInfoPhone":"Turn and tilt your phone or tablet to aim, on top of the right stick.","settingsGyroUnsupported":"Gyro aiming needs Chrome or Edge.","settingsGyroBlocked":"Gyro aiming isn\'t available on this site.","settingsGyroPhoneNeedsController":"Connect a controller to aim by moving your phone or tablet.","settingsGyroSteamHint":"If Steam already turns your gyro into mouse movement, leave this off.","settingsGyroConnect":"Connect motion controller","settingsGyroConnectHint":"Works with DualSense, DualShock 4 and Switch controllers.","settingsGyroConnectNeedsClick":"Click Connect with your mouse: the browser asks before sharing a controller.","settingsGyroOpenFailed":"Another app is using the controller. Close apps such as Steam or DS4Windows, then try again.","settingsGyroConnected":"Aiming with {{name}}.","settingsGyroAllowMotion":"Allow motion sensor","settingsGyroAllowNeedsTap":"Tap Allow motion sensor on your screen to turn it on.","settingsGyroPhoneOn":"Aiming with this device\'s motion sensor.","settingsGyroPhoneWaiting":"Waiting for this device\'s motion sensor\u2026","settingsGyroPhoneNoSensor":"No motion sensor found on this device.","settingsGyroPhoneDenied":"Motion access is blocked. Allow it in your browser settings.","settingsGyroSensitivity":"Gyro sensitivity","settingsGyroActivation":"Gyro turns on","settingsGyroAlways":"Always","settingsGyroWhileAiming":"While aiming","settingsGyroWhileButton":"While holding a button","settingsGyroAimingHint":"Hold {{button}} to aim with motion.","settingsGyroButton":"Gyro button","settingsGyroButtonHint":"While gyro aiming is on, this button only turns the gyro on in game, so pick one you rarely use.","settingsMovement":"Movement","settingsMoveDeadzone":"Move deadzone","settingsAutoSprint":"Sprint at full tilt","settingsAutoSprintInfo":"Push the movement stick all the way to sprint.","settingsSneak":"Sneak","settingsSneakHold":"Hold","settingsSneakToggle":"Toggle","settingsButtons":"Buttons","settingsPromptFamily":"Button prompts","settingsPromptAuto":"Match my controller","settingsPromptXbox":"Xbox","settingsPromptPlayStation":"PlayStation","settingsPromptNintendo":"Nintendo","settingsPromptSteamDeck":"Steam Deck","settingsPromptGeneric":"Generic","settingsHideButtonHints":"Hide button hints","settingsVibration":"Vibration","settingsCursorSpeed":"Virtual cursor speed","settingsCursorMagnetism":"Cursor snaps onto buttons","settingsMenuBackToCategories":"Back returns to the category list first","settingsAccessibility":"Accessibility","settingsSwapConfirmBack":"Swap confirm and back","settingsSwapToast":"Select and Back have swapped buttons.","settingsLayoutRefusedToast":"This layout doesn\'t fit your current buttons. Reset them to use it.","settingsSwapConfirmBackInfo":"Select with the right face button and go back with the bottom one, in menus, the inventory and the on-screen keyboard. On by default for Nintendo controllers.","settingsButtonRepeat":"Button repeat","settingsButtonRepeatHint":"How a held button repeats in menus, sliders, the on-screen keyboard and crafting. Off acts once per press, and holding drop in game drops just one item.","settingsButtonRepeatDefault":"Default","settingsButtonRepeatSlow":"Slow (0.8 s, then 4 a second)","settingsButtonRepeatOff":"Off (once per press)","settingsTapHoldTime":"Tap/hold time","settingsTapHoldTimeHint":"How long to hold the chat, emote or action button to open its wheel, or the view button to change view where a tap picks a block. Dropping a whole stack takes 0.8, 1 or 1.3 s.","settingsTapHoldShort":"Short (0.25 s)","settingsTapHoldMedium":"Medium (0.5 s)","settingsTapHoldLong":"Long (0.8 s)","settingsEmoteButton":"Emote button","settingsEmoteButtonTapHoldHint":"Tap to repeat your last emote, or hold to open the emote wheel.","settingsEmoteButtonWheelHint":"Any press opens the emote wheel, with no hold to time. Pick with the stick, then select.","settingsEmoteButtonTapHold":"Tap repeats, hold opens wheel","settingsEmoteButtonWheel":"Opens the wheel","settingsAttackMode":"Attack / mine","settingsAttackHoldHint":"Hold attack to keep attacking or mining.","settingsAttackToggleHint":"Press attack once to keep attacking or mining, and again to stop.","settingsAttackHold":"Hold","settingsAttackToggle":"Toggle","settingsLargePointer":"Large pointer and focus","settingsLargePointerInfo":"A bigger menu cursor, thicker selection brackets and bigger button hints.","settingsRemap":"Remap buttons","settingsRemapHint":"Select an action, then press a button. If that button is taken, the two swap.","settingsLayoutSouthpaw":"Southpaw (move with the right stick)","settingsLayoutTriggersSwapped":"Triggers swapped (attack with the left trigger)","settingsCapturePrompt":"Press a button","settingsCaptureCancelHint":"Press {{button}} to cancel","settingsCaptureCancelOrBindHint":"Tap {{button}} to cancel, or hold it to choose it","settingsReset":"Reset","settingsSwapNotice":"{{action}} moved to {{button}}","settingsResetAll":"Reset all buttons and sticks","settingsGroupGameplay":"Movement & gameplay","settingsGroupMenus":"Menus","settingsGroupInventory":"Inventory","settingsGroupKeyboard":"On-screen keyboard","settingsActionMove":"Move","settingsActionLook":"Look around","settingsActionJump":"Jump","settingsActionSneak":"Sneak","settingsActionSneakToggle":"Toggle sneak","settingsActionZoom":"Zoom (hold)","settingsActionSprint":"Sprint","settingsActionAttack":"Attack / mine","settingsActionUse":"Use / place","settingsActionHotbarPrevious":"Previous hotbar slot","settingsActionHotbarNext":"Next hotbar slot","settingsActionInventory":"Inventory","settingsActionActionButton":"Game action","settingsActionPerspective":"Change view","settingsActionPickBlock":"Pick block (creative)","settingsActionDrop":"Drop item","settingsActionEmoteWheel":"Emotes","settingsActionChat":"Chat","settingsActionPause":"Pause menu","settingsActionLeaderboard":"Shop / leaderboard","settingsActionMenuConfirm":"Select","settingsActionMenuBack":"Back","settingsActionMenuTabPrevious":"Previous tab","settingsActionMenuTabNext":"Next tab","settingsActionMenuPageUp":"Page up","settingsActionMenuPageDown":"Page down","settingsActionMenuSecondary":"Secondary action","settingsActionMenuToggleCursor":"Switch to virtual cursor","settingsActionInventoryPrimary":"Pick up / place","settingsActionInventorySecondary":"Pick up half / place one","settingsActionInventoryQuickMove":"Quick move","settingsActionInventoryHotbarSwap":"Swap with hotbar slot","settingsActionInventoryClose":"Close","settingsActionInventoryPanelPrevious":"Previous panel","settingsActionInventoryPanelNext":"Next panel","settingsActionInventoryDrop":"Drop item","settingsActionKeyboardType":"Type key","settingsActionKeyboardBackspace":"Backspace","settingsActionKeyboardSpace":"Space","settingsActionKeyboardCaretLeft":"Move cursor left","settingsActionKeyboardCaretRight":"Move cursor right","settingsActionKeyboardShift":"Shift","settingsActionKeyboardSymbols":"Accents and symbols","settingsActionKeyboardSubmit":"Send","settingsActionKeyboardClose":"Close keyboard","settingsActionKeyboardChannel":"Chat channel","settingsAlternatives":"Try alternatives","settingsAlternativesHint":"Try each way of playing and keep the one that feels best.","settingsMenuNavigation":"Menu navigation","settingsMenuNavigationHint":"Steer a cursor with the stick and jump between buttons with the D-pad, or use just one.","settingsNavHybrid":"Cursor and D-pad","settingsMenuNavFocus":"Jump between buttons","settingsVirtualCursor":"Virtual cursor","settingsInventoryNavigation":"Inventory","settingsInventoryNavigationHint":"Steer a cursor with the stick and step slot by slot with the D-pad, or use just one.","settingsInventoryNavSlot":"Slot by slot","settingsQuickChat":"Hold chat button","settingsQuickChatHint":"Hold the chat button to pick a quick phrase. Tapping it still opens chat.","settingsQuickChatWheel":"Quick chat wheel","settingsQuickChatOff":"Off","settingsLeaderboardButton":"Shop / leaderboard button","settingsLeaderboardButtonHint":"Open the shop in one press in games that have one. The lobby leaderboard is still in the pause menu.","settingsLeaderboardButtonShop":"Shop, in games with one","settingsLeaderboardButtonLeaderboard":"Always the leaderboard","settingsTester":"Gamepad tester","settingsTesterNoPad":"Connect a gamepad and press any button to test it.","settingsTesterFamily":"Detected: {{family}}","settingsTesterHint":"Start a test to try every button and stick without moving through the menu.","settingsTesterStart":"Start test","settingsTesterStop":"Stop test","settingsTesterTesting":"Press anything to see it light up. To stop, hold {{button}} or press it three times.","settingsControlsNote":"Playing with a gamepad? Change its buttons and feel in Gamepad settings.","settingsOpenController":"Gamepad settings","keyboardSpace":"Space","keyboardSend":"Send","keyboardDone":"Done","keyboardTargetChat":"Chat","keyboardTargetSign":"Sign","keyboardTargetNameTag":"Name tag","keyboardTargetBook":"Book page","keyboardTargetBookTitle":"Book title","keyboardTargetText":"Text","quickChatPick":"Pick a phrase","actionWheelPick":"Pick an action","wheelReleaseToPick":"Release to pick","wheelClose":"Close","wheelChoose":"Choose","menusSelect":"Select","menusBack":"Back","menusClose":"Close","menusQuickChat":"Quick chat (hold)","menusSkipTutorial":"Skip tutorial","menusTabs":"Tabs","menusRows":"Rows","menusCursorMode":"Cursor","menusFocusMode":"Focus","menusClick":"Click","menusRightClick":"Right-click","menusScroll":"Scroll","menusFriends":"Friends","menusSearch":"Search","menusSettings":"Settings","menusLeaveGameTitle":"Leave the game?","menusLeaveGameLeave":"Leave","menusLeaveGameStay":"Stay","menusNotifications":"Notifications","menusLobby":"Lobby","menusShop":"Shop","menusTasks":"Tasks & leaderboards","menusInvite":"Invite friends","menusAdjust":"Adjust","menusFavourite":"Favourite","screensPressToContinue":"Press {{button}} to continue","screensPressToEnterGame":"Press {{button}} to enter game","screensEnterGame":"Enter game","screensBackToGames":"Back to games","tutorialMine":"Mine","tutorialPlace":"Place / Use","tutorialInventory":"Inventory","tutorialPause":"Pause","menusUseMouse":"Use a mouse or touch here"}}');
    var QI = sI(1468),
      TI = sI(1779),
      eI = sI(10165),
      gI = sI(95),
      MI = sI(30),
      OI = sI(35),
      lI = sI(10186),
      AI = sI(10215),
      cI = sI(10198),
      zI = sI(10217),
      JI = sI(10173),
      qI = sI(10656),
      XI = sI(10659),
      wI = sI(2113);
    const EI = (II, RI, sI) => Math.max(RI, Math.min(sI, II)),
      kI = II => Math.min(II.width, II.height) / 720,
      bI = II => Math.max(.15, II);
    class xI {
      constructor() {
        this.locked = !1
      }
      lock() {
        this.locked = !0
      }
      update(II, RI) {
        const sI = Math.hypot(II.x, II.y) >= (II => Math.max(.3, II))(RI);
        return this.locked ? (this.locked = sI, !1) : sI
      }
    }
    const SI = (II, RI) => {
        const sI = EI(RI.dtMs, 0, 100),
          WI = sI / 1e3,
          QI = kI(RI.viewport) * (RI.cursorSpeedPercent / 100),
          TI = (0, JI.o)(RI.stick, bI(RI.moveDeadzone)),
          eI = Math.hypot(TI.x, TI.y),
          gI = ((II, RI, sI) => {
            if (RI < .3) return 0;
            const WI = sI / 350;
            return RI >= .85 ? Math.min(1, II + WI) : Math.max(0, II - WI)
          })(II.speedRamp, eI, sI);
        let MI = II.x,
          OI = II.y;
        if (eI > 0) {
          const II = .45 + .55 * gI,
            sI = RI.context.overInteractive ? .45 : 1,
            lI = 1400 * (II => {
              const RI = EI(II, 0, 1);
              return .3 * RI + .7 * RI * RI
            })(eI) * QI * II * sI;
          MI += TI.x / eI * lI * WI, OI += TI.y / eI * lI * WI
        }
        const lI = Math.hypot(RI.dpad.x, RI.dpad.y);
        if (lI > 0) {
          const II = 500 * QI;
          MI += RI.dpad.x / lI * II * WI, OI += RI.dpad.y / lI * II * WI
        }
        const AI = RI.context.magnetTarget;
        if (AI && eI < .3 && 0 === lI) {
          const II = ((II, RI, sI, WI, QI) => {
            const TI = RI.x - II.x,
              eI = RI.y - II.y,
              gI = Math.hypot(TI, eI);
            if (0 === gI) return {
              x: 0,
              y: 0
            };
            const MI = Math.min(gI, QI * (1 - WI / .3));
            let OI = TI / gI * MI,
              lI = eI / gI * MI;
            if (WI > 0) {
              const II = sI.x / WI,
                RI = sI.y / WI,
                QI = OI * II + lI * RI;
              QI < 0 && (OI -= QI * II, lI -= QI * RI)
            }
            return {
              x: OI,
              y: lI
            }
          })({
            x: MI,
            y: OI
          }, AI, TI, eI, 120 * kI(RI.viewport) * WI);
          MI += II.x, OI += II.y
        }
        return {
          x: EI(MI, 0, Math.max(0, RI.viewport.width - 1)),
          y: EI(OI, 0, Math.max(0, RI.viewport.height - 1)),
          speedRamp: gI
        }
      },
      HI = II => {
        const RI = (0, JI.o)(II, .2);
        return 0 !== RI.x || 0 !== RI.y
      },
      pI = (II, RI) => {
        const sI = (0, JI.o)(II, .2),
          WI = Math.hypot(sI.x, sI.y);
        if (0 === WI) return {
          x: 0,
          y: 0
        };
        const QI = WI * WI * 1600,
          TI = EI(RI, 0, 100) / 1e3;
        return {
          x: sI.x / WI * QI * TI,
          y: sI.y / WI * QI * TI
        }
      },
      vI = (II, RI) => "y" === RI ? II.scrollHeight > II.clientHeight + 1 : II.scrollWidth > II.clientWidth + 1,
      KI = (II, RI) => {
        if (!vI(II, RI)) return !1;
        const sI = getComputedStyle(II),
          WI = "y" === RI ? sI.overflowY : sI.overflowX;
        return "auto" === WI || "scroll" === WI
      },
      rI = (II, RI, sI) => {
        for (let TI = II instanceof HTMLElement ? II : null !== (WI = null === II || void 0 === II ? void 0 : II.parentElement) && void 0 !== WI ? WI : null; TI; TI = TI.parentElement) {
          var WI;
          if (KI(TI, RI)) return TI;
          if (TI === sI) return null
        }
        if (sI) return null;
        const QI = document.scrollingElement;
        return QI instanceof HTMLElement && vI(QI, RI) ? QI : null
      },
      dI = new WeakMap,
      jI = (II, RI) => {
        const sI = performance.now(),
          WI = dI.get(II);
        if (WI && WI.axis === RI && sI - WI.atMs < 500 && (!WI.container || WI.container.isConnected)) return WI.container;
        const QI = nI(II, RI);
        return dI.set(II, {
          axis: RI,
          atMs: sI,
          container: QI
        }), QI
      },
      nI = (II, RI) => {
        let sI = KI(II, RI) ? II : null,
          WI = sI ? sI.clientWidth * sI.clientHeight : 0;
        for (const QI of II.querySelectorAll("*")) {
          const II = QI.clientWidth * QI.clientHeight;
          II > WI && KI(QI, RI) && (sI = QI, WI = II)
        }
        return sI
      },
      ZI = (II, RI, sI) => "y" === RI ? sI < 0 ? II.scrollTop > 0 : II.scrollTop + II.clientHeight < II.scrollHeight - 1 : sI < 0 ? II.scrollLeft > 0 : II.scrollLeft + II.clientWidth < II.scrollWidth - 1,
      LI = (II, RI, sI) => {
        "y" === RI ? II.scrollBy({
          top: sI,
          behavior: "instant"
        }) : II.scrollBy({
          left: sI,
          behavior: "instant"
        })
      },
      CI = II => {
        if (!II || II === document.scrollingElement) return new DOMRect(0, 0, window.innerWidth, window.innerHeight);
        const RI = II.getBoundingClientRect(),
          sI = Math.max(0, RI.left),
          WI = Math.max(0, RI.top);
        return new DOMRect(sI, WI, Math.min(window.innerWidth, RI.right) - sI, Math.min(window.innerHeight, RI.bottom) - WI)
      },
      FI = (II, RI) => II.left < RI.right && RI.left < II.right && II.top < RI.bottom && RI.top < II.bottom;
    var iI = sI(73),
      mI = sI(1368),
      VI = sI.n(mI),
      DI = sI(1575);
    let BI = 0,
      tI = !1;
    class fI {
      constructor() {
        this.element = null, this.shownKey = "", this.gap = null
      }
      setElement(II) {
        this.element = II, this.shownKey = "", this.gap = null
      }
      show(II) {
        const RI = this.element;
        if (!RI) return;
        const sI = II ? this.keepOnScreen(RI, II) : null,
          WI = sI ? `${sI.left},${sI.top},${sI.width},${sI.height}` : "";
        if (WI === this.shownKey) return;
        const QI = "" === this.shownKey;
        this.shownKey = WI, RI.classList.toggle("Visible", null !== sI), sI && (RI.classList.toggle("Snap", QI), RI.style.width = `${sI.width}px`, RI.style.height = `${sI.height}px`, RI.style.transform = `translate(${sI.left}px, ${sI.top}px)`, QI && (RI.offsetWidth, RI.classList.remove("Snap")))
      }
      hide() {
        this.show(null)
      }
      keepOnScreen(II, RI) {
        var sI;
        const WI = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!tI){tI=!0;const II=document.createElement("div");II.setAttribute("aria-hidden","true"),II.style.cssText="position: fixed; top: 0; left: 0; width: 1rem; height: 0; visibility: hidden; pointer-events: none",document.body.appendChild(II),new ResizeObserver((()=>{BI++})).observe(II)}return String(BI)})()}`;
        (null === (sI = this.gap) || void 0 === sI ? void 0 : sI.key) !== WI && (this.gap = {
          px: parseFloat(getComputedStyle(II).paddingLeft) || 0,
          key: WI
        });
        const QI = this.gap.px + 2,
          TI = Math.max(RI.left, QI),
          eI = Math.max(RI.top, QI),
          gI = Math.min(RI.left + RI.width, window.innerWidth - QI),
          MI = Math.min(RI.top + RI.height, window.innerHeight - QI);
        return gI <= TI || MI <= eI ? RI : {
          left: TI,
          top: eI,
          width: gI - TI,
          height: MI - eI
        }
      }
    }
    const YI = II => {
      let {
        placer: RI,
        className: sI
      } = II;
      const WI = (0, iI.useCallback)((II => {
        RI.setElement(II)
      }), [RI]);
      return (0, DI.jsx)("div", {
        ref: WI,
        className: VI()("PadReticle", sI),
        "aria-hidden": !0
      })
    };
    var UI = sI(10665);
    const GI = {
      x: 0,
      y: 0,
      visible: !1,
      pressed: !1
    };
    const uI = new class {
      constructor() {
        this.state = GI, this.listeners = new Set
      }
      get() {
        return this.state
      }
      set(II) {
        if (RI = this.state, sI = II, (RI.visible || sI.visible) && (RI.visible !== sI.visible || RI.x !== sI.x || RI.y !== sI.y || RI.pressed !== sI.pressed)) {
          var RI, sI;
          this.state = II;
          for (const RI of this.listeners) RI(II)
        }
      }
      hide() {
        this.set(GI)
      }
      subscribe(II) {
        return this.listeners.add(II), () => {
          this.listeners.delete(II)
        }
      }
    };
    var NI = sI(10679);
    const aI = (II, RI) => {
        let {
          kind: sI,
          holding: WI,
          hasPress: QI,
          hasBack: TI,
          slotHasItem: eI
        } = RI;
        switch (II) {
          case "primary":
            return "slot" === sI ? "slotPrimary" : "recipe" === sI || "button" === sI ? QI ? "pressPrimary" : "click" : "textField" === sI ? "openKeyboard" : null;
          case "secondary":
            return "slot" === sI ? "slotSecondary" : "button" !== sI && "recipe" !== sI || !QI ? null : "pressSecondary";
          case "quickMove":
            return "slot" === sI && eI ? "slotQuickMove" : null;
          case "hotbarSwap":
            return "slot" === sI && eI && !WI ? "hotbarPick" : null;
          case "openButton":
            return "close";
          case "back":
            return WI ? "cancel" : TI ? "pressBack" : "close"
        }
      },
      oI = II => {
        const RI = [];
        if (II.hotbarPicking) return RI.push({
          actions: ["inventoryPrimary", "inventoryHotbarSwap"],
          labelKey: "inventorySwapHere"
        }), RI.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryCancel"
        }), RI;
        if (II.holding) "slot" === II.kind ? (RI.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryPlace"
        }), RI.push({
          actions: ["inventorySecondary"],
          labelKey: "inventoryPlaceOne"
        })) : "textField" === II.kind && RI.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryType"
        }), RI.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryPutBack"
        }), RI.push({
          actions: ["inventoryDrop"],
          labelKey: "inventoryDrop"
        }), II.openButtonCloses && RI.push({
          actions: ["inventory"],
          labelKey: "inventoryClose"
        });
        else {
          var sI;
          "slot" === II.kind && II.slotHasItem ? (RI.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryTake"
          }), RI.push({
            actions: ["inventorySecondary"],
            labelKey: "inventoryTakeHalf"
          }), RI.push({
            actions: ["inventoryQuickMove"],
            labelKey: II.quickMoveToHotbar ? "inventoryToHotbar" : "inventoryQuickMove"
          }), RI.push({
            actions: ["inventoryHotbarSwap"],
            labelKey: "inventoryHotbarSwap"
          }), RI.push({
            actions: ["inventoryDrop"],
            labelKey: "inventoryDrop"
          })) : "button" !== II.kind && "recipe" !== II.kind || !II.pressHints ? "button" === II.kind || "recipe" === II.kind ? RI.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventorySelect"
          }) : "textField" === II.kind && RI.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryType"
          }) : (II.pressHints.primary && RI.push({
            actions: ["inventoryPrimary"],
            labelKey: II.pressHints.primary
          }), II.pressHints.secondary && RI.push({
            actions: ["inventorySecondary"],
            labelKey: II.pressHints.secondary
          }));
          const WI = null === (sI = II.pressHints) || void 0 === sI ? void 0 : sI.back;
          WI && RI.push({
            actions: ["inventoryClose"],
            labelKey: WI
          });
          const QI = [];
          II.openButtonCloses && QI.push("inventory"), WI || QI.push("inventoryClose"), QI.length > 0 && RI.push({
            actions: QI,
            labelKey: "inventoryClose"
          })
        }
        return RI.push({
          actions: ["inventoryPanelPrevious", "inventoryPanelNext"],
          labelKey: "inventoryPanels"
        }), II.hasCategories ? RI.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryCategory"
        }) : II.hasList && RI.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryPage"
        }), RI
      };
    var PI = sI(10681),
      yI = sI(3766);
    class hI {
      constructor(II) {
        this.probes = II, this.byContainer = new Map, this.byParent = new Map
      }
      find(II, RI) {
        const sI = rI(II, "y", RI);
        if (!sI) return null;
        let WI = this.byContainer.get(sI);
        return WI || (this.probes.push({
          element: sI,
          rect: WR(sI.getBoundingClientRect())
        }), WI = {
          container: sI,
          box: CI(sI),
          group: sR(sI)
        }, this.byContainer.set(sI, WI)), WI
      }
      findForParent(II, RI) {
        let sI = this.byParent.get(II);
        return void 0 === sI && (sI = this.find(II, RI), this.byParent.set(II, sI)), sI
      }
    }
    const IR = new WeakMap;
    let RR = 0;
    const sR = II => {
        let RI = IR.get(II);
        return RI || (RI = "el:" + RR++, IR.set(II, RI)), RI
      },
      WR = II => ({
        left: II.left,
        top: II.top,
        width: II.width,
        height: II.height
      }),
      QR = II => II.width > 0 && II.height > 0,
      TR = (II, RI) => QR(II) && II.left + II.width > 0 && II.top + II.height > 0 && II.left < RI.width && II.top < RI.height,
      eR = (II, RI, sI) => {
        const WI = II.top + II.height / 2;
        return TR(II, RI) && (!sI || WI >= sI.top && WI <= sI.bottom)
      },
      gR = II => ({
        x: II.left + II.width / 2,
        y: II.top + II.height / 2
      }),
      MR = (II, RI, sI) => II < 0 ? sI >= 0 ? 0 : RI - 1 : ((II + sI) % RI + RI) % RI,
      OR = II => "Left" === II || "Right" === II,
      lR = (II, RI, sI) => {
        const WI = OR(sI),
          QI = WI ? II.top : II.left,
          TI = WI ? II.height : II.width,
          eI = WI ? RI.top : RI.left,
          gI = WI ? RI.height : RI.width,
          MI = Math.max(0, Math.max(eI - (QI + TI), QI - (eI + gI)));
        return TI > 1.5 * gI ? {
          gap: MI,
          offset: Math.max(0, eI - QI) + .1 * Math.max(0, QI - eI)
        } : {
          gap: MI,
          offset: Math.abs(eI + gI / 2 - (QI + TI / 2))
        }
      },
      AR = (II, RI, sI) => {
        const WI = ((II, RI, sI) => {
          const WI = gR(II),
            QI = gR(RI),
            TI = OR(sI) ? Math.min(II.width, RI.width) / 4 : Math.min(II.height, RI.height) / 4;
          switch (sI) {
            case "Right":
              return QI.x - WI.x >= TI ? Math.max(0, RI.left - (II.left + II.width)) : null;
            case "Left":
              return WI.x - QI.x >= TI ? Math.max(0, II.left - (RI.left + RI.width)) : null;
            case "Down":
              return QI.y - WI.y >= TI ? Math.max(0, RI.top - (II.top + II.height)) : null;
            case "Up":
              return WI.y - QI.y >= TI ? Math.max(0, II.top - (RI.top + RI.height)) : null
          }
        })(II, RI, sI);
        if (null === WI) return null;
        const QI = lR(II, RI, sI);
        return WI + 3 * QI.gap + .5 * QI.offset
      },
      cR = (II, RI) => RI.visible || null !== RI.scrollGroup && RI.scrollGroup === II.scrollGroup,
      zR = (II, RI, sI, WI) => {
        let QI = null,
          TI = 1 / 0;
        for (const eI of RI) {
          if (eI.key === II.key || !cR(II, eI) || !WI(eI)) continue;
          const RI = AR(II.rect, eI.rect, sI);
          null !== RI && RI < TI && (QI = eI, TI = RI)
        }
        return QI
      },
      JR = (II, RI, sI) => {
        const WI = zR(II, RI, sI, (() => !0));
        if (!WI || OR(sI) || null === II.scrollGroup || WI.scrollGroup === II.scrollGroup) return WI;
        const QI = zR(II, RI, sI, (RI => 0 === lR(II.rect, RI.rect, sI).gap));
        return null !== QI && void 0 !== QI ? QI : WI
      },
      qR = (II, RI, sI) => {
        let WI = null,
          QI = 1 / 0;
        for (const TI of RI) {
          if (!TI.visible || sI && !sI(TI)) continue;
          const RI = gR(TI.rect),
            eI = Math.hypot(RI.x - II.x, RI.y - II.y);
          eI < QI && (WI = TI, QI = eI)
        }
        return WI
      },
      XR = II => {
        const {
          rect: RI,
          clip: sI
        } = II;
        if (!sI) return RI;
        const WI = Math.max(RI.left, sI.left),
          QI = Math.max(RI.top, sI.top);
        return {
          left: WI,
          top: QI,
          width: Math.min(RI.left + RI.width, sI.left + sI.width) - WI,
          height: Math.min(RI.top + RI.height, sI.top + sI.height) - QI
        }
      },
      wR = (II, RI) => RI.x >= II.left && RI.x < II.left + II.width && RI.y >= II.top && RI.y < II.top + II.height,
      ER = (II, RI) => {
        let sI = null,
          WI = 1 / 0;
        for (const QI of RI) {
          const RI = XR(QI);
          (QI.visible || QI.clip) && wR(RI, II) && (RI.width * RI.height < WI && (sI = QI, WI = RI.width * RI.height))
        }
        return sI
      },
      kR = II => {
        let RI = null;
        for (const sI of II) {
          if (!sI.visible) continue;
          if (!RI) {
            RI = sI;
            continue
          }
          const II = Math.min(RI.rect.height, sI.rect.height) / 2,
            WI = sI.rect.top - RI.rect.top;
          (WI < -II || Math.abs(WI) <= II && sI.rect.left < RI.rect.left) && (RI = sI)
        }
        return RI
      },
      bR = (II, RI, sI, WI, QI) => {
        const TI = QI % RI,
          eI = Math.floor(QI / RI);
        return {
          left: II.left + TI * sI,
          top: II.top + eI * WI,
          width: II.width,
          height: II.height
        }
      },
      xR = ".EntireInventoryWrapper .Inventory, .HotBarGameItemsContainer",
      SR = ".LazyLoadedItemWrapper",
      HR = ["[data-inven-idx]", "[data-recipe-key]", "[role=button]", "button", "input:not([type=hidden])", "textarea", ".CreativeCategoryTab", ".CreativeCategoryDropdownButton", ".CreativeCategoryDropdownOption", "[data-craft-ingredient]"].join(","),
      pR = [
        ["hotbar", ".HotBarGameItemsContainer"],
        ["gameButtons", ".ClientGameInventoryButtons"],
        ["categories", ".CreativeCategoryRail"],
        ["recipe", ".CraftableInfo"],
        ["armour", ".ArmourItemSlots"],
        ["main", ".InvenBodyRight"],
        ["left", ".InvenLeftSide"]
      ],
      vR = ["gameButtons", "categories", "left", "recipe", "armour", "main", "hotbar"],
      KR = II => II.hasAttribute("data-inven-idx") ? "slot" : II.hasAttribute("data-recipe-key") ? "recipe" : II.hasAttribute("data-craft-ingredient") || (0, yI.z)(II) ? "info" : (0, UI.R)(II) ? "textField" : "button",
      rR = (II, RI) => "slot" === RI ? Number(II.getAttribute("data-inven-idx")) : null,
      dR = II => II.matches(SR) ? II.querySelector(HR) : II,
      jR = II => {
        var RI, sI;
        return {
          element: II,
          recipe: null !== (RI = II && (null === (sI = dR(II)) || void 0 === sI ? void 0 : sI.getAttribute("data-recipe-key"))) && void 0 !== RI ? RI : null
        }
      },
      nR = II => {
        const RI = dR(II);
        if (!RI) return {
          kind: "pending",
          idx: null
        };
        const sI = KR(RI);
        return {
          kind: sI,
          idx: rR(RI, sI)
        }
      },
      ZR = II => {
        const RI = [];
        for (const [sI, WI] of pR) {
          II.matches(WI) && RI.push([sI, II]);
          for (const QI of II.querySelectorAll(WI)) RI.push([sI, QI])
        }
        return RI
      },
      LR = (II, RI) => {
        for (const [sI, WI] of II)
          if (WI.contains(RI)) return sI;
        return "other"
      },
      CR = (II, RI, sI, WI, QI, TI, eI, gI) => {
        var MI;
        const OI = II.children,
          lI = WR(OI[0].getBoundingClientRect()),
          AI = [{
            element: OI[0],
            rect: lI
          }];
        if (TI.push(AI[0]), 0 === lI.width || 0 === lI.height) return;
        let cI = 1;
        for (; cI < OI.length && Math.abs(OI[cI].getBoundingClientRect().top - lI.top) < 1;) cI++;
        const zI = II => {
            const RI = {
              element: OI[II],
              rect: WR(OI[II].getBoundingClientRect())
            };
            return TI.push(RI), AI.push(RI), RI.rect
          },
          JI = cI > 1 ? zI(1).left - lI.left : lI.width,
          qI = OI.length > cI ? zI(cI).top - lI.top : lI.height,
          XI = eI.find(II, RI);
        let wI = null;
        if (XI) {
          var EI;
          const {
            container: II,
            box: RI
          } = XI;
          wI = null !== (EI = gI.get(II)) && void 0 !== EI ? EI : null, wI || (wI = {
            top: II.scrollTop,
            left: II.scrollLeft,
            box: RI,
            viewport: WI,
            targets: [],
            probes: [],
            holdsOthers: !1
          }, gI.set(II, wI)), wI.probes.push(...AI)
        }
        const kI = QI.length;
        for (let HI = 0; HI < OI.length; HI++) {
          var bI, xI, SI;
          const II = OI[HI],
            RI = bR(lI, cI, JI, qI, HI),
            TI = II.firstElementChild ? II.querySelector(HR) : null,
            eI = TI ? KR(TI) : "pending";
          QI.push({
            key: sR(II),
            rect: RI,
            panel: sI,
            scrollGroup: null !== (bI = null === XI || void 0 === XI ? void 0 : XI.group) && void 0 !== bI ? bI : null,
            visible: eR(RI, WI, null === XI || void 0 === XI ? void 0 : XI.box),
            clip: null !== (xI = null === XI || void 0 === XI ? void 0 : XI.box) && void 0 !== xI ? xI : null,
            element: II,
            kind: eI,
            idx: TI ? rR(TI, eI) : null,
            scrollContainer: null !== (SI = null === XI || void 0 === XI ? void 0 : XI.container) && void 0 !== SI ? SI : null
          })
        }
        null === (MI = wI) || void 0 === MI || MI.targets.push(...QI.slice(kI))
      },
      FR = II => II instanceof Element && null !== II.closest(SR),
      iR = II => null !== II.scrollContainer && FR(II.element);
    class mR {
      constructor() {
        this.latched = null, this.presses = 0
      }
      press(II, RI, sI, WI) {
        this.latched = {
          source: II,
          focusKey: RI,
          sinceMs: sI,
          hold: {
            id: ++this.presses,
            holdMs: WI
          }
        }
      }
      update(II, RI, sI) {
        const WI = this.latched;
        return WI ? II && RI === WI.focusKey ? sI - WI.sinceMs < WI.hold.holdMs ? null : (this.latched = null, WI.source) : (this.latched = null, null) : null
      }
      getHold() {
        var II, RI;
        return null !== (II = null === (RI = this.latched) || void 0 === RI ? void 0 : RI.hold) && void 0 !== II ? II : null
      }
      reset() {
        this.latched = null
      }
    }
    var VR = sI(10684);
    const DR = {
        kind: "none"
      },
      BR = II => ({
        x: II.clientX,
        y: II.clientY
      }),
      tR = () => 2 * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
    class fR {
      constructor() {
        this.hovered = DR, this.signature = "", this.holding = !1, this.lastPoint = {
          clientX: 0,
          clientY: 0
        }
      }
      sync(II, RI, sI, WI, QI) {
        const TI = null !== RI ? {
            kind: "slot",
            idx: RI
          } : sI ? {
            kind: "element",
            element: sI
          } : DR,
          eI = `${QI}|${Math.round(WI.clientX)},${Math.round(WI.clientY)}`,
          gI = (MI = this.hovered, OI = TI, "slot" === MI.kind && "slot" === OI.kind ? MI.idx === OI.idx : "element" === MI.kind && "element" === OI.kind ? MI.element === OI.element : MI.kind === OI.kind);
        var MI, OI;
        if (gI && eI === this.signature) return;
        const lI = !gI || QI !== this.holding || "" === this.signature;
        this.signature = eI, this.holding = QI, this.lastPoint = WI;
        const AI = this.hovered;
        if (this.hovered = TI, "slot" === TI.kind) return this.leaveElement(AI, null, WI), void(lI ? II.hover(TI.idx, WI) : II.moveTo(WI));
        if (gI) return void("element" === TI.kind ? (0, UI.r)(TI.element, TI.element, BR(WI)) : II.hover(null, WI));
        II.hover(null, WI);
        const cI = "element" === TI.kind ? TI.element : null;
        "element" === AI.kind ? (0, UI.r)(AI.element, cI, BR(WI)) : cI && (0, UI.r)(null, cI, BR(WI))
      }
      invalidate() {
        this.signature = ""
      }
      clear(II) {
        const RI = this.hovered;
        this.hovered = DR, this.signature = "", "none" !== RI.kind && (this.leaveElement(RI, null, this.lastPoint), II && "slot" === RI.kind && II.hover(null, this.lastPoint))
      }
      leaveElement(II, RI, sI) {
        "element" === II.kind && (0, UI.r)(II.element, RI, BR(sI))
      }
    }
    class YR {
      constructor() {
        this.lastTiltedMs = -1 / 0
      }
      update(II, RI) {
        HI(II) && (this.lastTiltedMs = RI)
      }
      allowsClick(II) {
        return II - this.lastTiltedMs > 150
      }
    }
    class UR {
      constructor() {
        this.remainder = 0, this.container = null
      }
      isScrolling(II) {
        return 0 !== (0, JI.o)(II, .2).y
      }
      step(II, RI, sI) {
        II !== this.container && (this.container = II, this.remainder = 0);
        const WI = pI(RI, sI).y;
        if (0 === WI) return this.remainder = 0, !1;
        const QI = this.remainder + WI,
          TI = Math.trunc(QI);
        if (this.remainder = QI - TI, 0 === TI) return !1;
        const eI = II.scrollTop;
        return II.scrollTop = eI + TI, II.scrollTop !== eI
      }
      current() {
        var II;
        return null !== (II = this.container) && void 0 !== II && II.isConnected ? this.container : null
      }
      reset() {
        this.remainder = 0, this.container = null
      }
    }
    var GR = sI(10692);
    const uR = "[data-pad-inventory-default]",
      NR = ".HotBarGameItemsContainer .InvenItem.Selected",
      aR = {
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
      oR = [
        ["primary", "inventoryPrimary"],
        ["secondary", "inventorySecondary"],
        ["quickMove", "inventoryQuickMove"],
        ["hotbarSwap", "inventoryHotbarSwap"],
        ["back", "inventoryClose"],
        ["openButton", "inventory"]
      ],
      PR = ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryHotbarSwap", "inventoryClose", "inventoryDrop"],
      yR = ["inventoryPanelPrevious", "inventoryPanelNext", "menuPageUp", "menuPageDown"],
      hR = [...PR, ...yR],
      Is = () => {
        return II = (0, lI.h)("inventory"), !hR.map(lI.h).includes(II) && !(0, JI.I)(II);
        var II
      },
      Rs = new Set(["slotPrimary", "slotSecondary", "slotQuickMove", "pressPrimary", "pressSecondary", "openKeyboard"]),
      ss = (II, RI) => {
        const sI = !(null === RI || void 0 === RI || !RI.isHolding());
        return function(II, RI) {
          const sI = II.find((II => II.visible && RI(II)));
          if (sI) return sI;
          for (var WI = arguments.length, QI = new Array(WI > 2 ? WI - 2 : 0), TI = 2; TI < WI; TI++) QI[TI - 2] = arguments[TI];
          for (const eI of QI) {
            const RI = kR(II.filter(eI));
            if (RI) return RI
          }
          return kR(II)
        }(II, (II => {
          const {
            element: RI
          } = II;
          return RI.matches(uR) || null !== RI.querySelector(uR) || RI.matches(NR)
        }), (II => "slot" === II.kind ? sI || null !== II.idx && !(null === RI || void 0 === RI || !RI.hasItemAt(II.idx)) : "recipe" === II.kind || "pending" === II.kind), (II => "slot" === II.kind || "button" === II.kind))
      };
    class Ws {
      constructor() {
        this.set = null, this.observer = new MutationObserver((II => {
          II.some((II => !FR(II.target))) && (this.set = null)
        })), this.invalidate = () => {
          this.set = null
        }, this.onScroll = II => {
          this.scrolled(II.target)
        }
      }
      get() {
        if (!this.set) {
          this.set = (() => {
            const II = [],
              RI = [];
            let sI = !1;
            const WI = {
                width: window.innerWidth,
                height: window.innerHeight
              },
              QI = new Map,
              TI = new hI(RI);
            for (const AI of document.querySelectorAll(xR)) {
              const lI = ZR(AI);
              sI ||= null !== AI.querySelector(".CreativeCategoryTab");
              for (const sI of AI.querySelectorAll(`${SR}:first-child`)) {
                const eI = sI.parentElement;
                CR(eI, AI, LR(lI, eI), WI, II, RI, TI, QI)
              }
              for (const sI of AI.querySelectorAll(HR)) {
                var eI, gI, MI, OI;
                if (sI.closest(SR) || sI.closest("[data-pad-ignore]")) continue;
                const cI = null === (eI = sI.parentElement) || void 0 === eI ? void 0 : eI.closest(HR);
                if (cI && AI.contains(cI)) continue;
                const zI = KR(sI),
                  JI = rR(sI, zI);
                if (-1 === JI) continue;
                const qI = WR(sI.getBoundingClientRect());
                RI.push({
                  element: sI,
                  rect: qI
                });
                const XI = TI.findForParent(sI.parentElement, AI),
                  wI = XI && !QI.has(XI.container) ? XI : null;
                (wI ? QR(qI) : TR(qI, WI)) && II.push({
                  key: sR(sI),
                  rect: qI,
                  panel: LR(lI, sI),
                  scrollGroup: null !== (gI = null === wI || void 0 === wI ? void 0 : wI.group) && void 0 !== gI ? gI : null,
                  visible: eR(qI, WI, null === wI || void 0 === wI ? void 0 : wI.box),
                  clip: null !== (MI = null === wI || void 0 === wI ? void 0 : wI.box) && void 0 !== MI ? MI : null,
                  element: sI,
                  kind: zI,
                  idx: JI,
                  scrollContainer: null !== (OI = null === wI || void 0 === wI ? void 0 : wI.container) && void 0 !== OI ? OI : null
                })
              }
            }
            for (const [AI, cI] of QI) cI.holdsOthers = RI.some((II => II.element !== AI && AI.contains(II.element) && !II.element.closest(SR)));
            const lI = new Map;
            for (const AI of II) lI.set(AI.element, AI);
            return {
              targets: II,
              byElement: lI,
              hasCategories: sI,
              probes: RI,
              scrollers: QI
            }
          })(), this.observer.disconnect();
          for (const II of document.querySelectorAll(xR)) this.observer.observe(II, {
            childList: !0,
            subtree: !0,
            attributes: !0,
            attributeFilter: ["class", "disabled", "aria-disabled", "tabindex", "data-inven-idx"]
          })
        }
        return this.set
      }
      scrolled(II) {
        !this.set || II instanceof Element && ((II, RI) => {
          const sI = II.scrollers.get(RI);
          if (!sI || sI.holdsOthers || RI.scrollLeft !== sI.left) return !1;
          const WI = RI.scrollTop - sI.top;
          if (0 === WI) return !0;
          sI.top = RI.scrollTop;
          for (const QI of sI.probes) QI.rect.top -= WI;
          for (const QI of sI.targets) QI.rect.top -= WI, QI.visible = eR(QI.rect, sI.viewport, sI.box);
          return !0
        })(this.set, II) || (this.set = null)
      }
      revalidate() {
        this.set && this.set.probes.some((II => {
          return RI = II.rect, sI = II.element.getBoundingClientRect(), !(RI.left === sI.left && RI.top === sI.top && RI.width === sI.width && RI.height === sI.height);
          var RI, sI
        })) && (this.set = null)
      }
      disconnect() {
        this.observer.disconnect(), this.set = null
      }
    }
    const Qs = new class {
        constructor() {
          this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(JI.G.map((II => [II, (0, qI.b)(JI.H)]))), this.stickRepeat = new JI.e((0, qI.b)(JI.hb)), this.pageUpTimer = (0, qI.b)(JI.ab), this.pageDownTimer = (0, qI.b)(JI.ab), this.stickGate = new xI, this.pointer = null, this.activePress = null, this.dropLatch = new mR, this.scroller = new UR, this.scrollStickClick = new YR, this.hover = new fR, this.lastRealPointer = null, this.placeAfterCategory = null, this.hotbarPick = null, this.ring = new fI, this.targets = new Ws, this.hasCategories = !1, this.wasShowing = !1, this.state = VR.b, this.isActive = () => (0, PI.e)(), this.isShowing = () => "inventory" === AI.e.getActiveConsumerName() && (0, zI.k)(), this.getState = () => this.state, this.isSteppingSlots = () => this.isShowing() && null === this.pointer, this.onDeactivate = () => {
            this.endInteraction((0, PI.d)()), (0, PI.e)() || this.forgetSurface()
          }, this.forgetSurface = () => {
            var II;
            this.reopenSlotIdx = null !== (II = this.focused ? nR(this.focused).idx : null) && void 0 !== II ? II : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, PI.r)(), this.panelMemory.clear(), this.targets.disconnect()
          }, this.onFrame = II => {
            (0, gI.unstable_batchedUpdates)((() => {
              this.frame(II)
            }))
          }, this.shouldBlockRealPointer = II => II.isTrusted && !(0, wI.v)(II) && this.isShowing(), this.noteRealPointer = II => {
            II instanceof MouseEvent && II.isTrusted && !(0, wI.v)(II) && (this.lastRealPointer ??= {
              x: 0,
              y: 0
            }, this.lastRealPointer.x = II.clientX, this.lastRealPointer.y = II.clientY)
          }, this.wakePressActs = II => {
            var RI;
            return II === (0, lI.h)("inventoryClose") ? !(null !== (RI = (0, PI.d)()) && void 0 !== RI && RI.isHolding()) : !(II !== (0, lI.h)("inventory") || !Is()) || ((0, JI.I)(II) ? this.isNavButton(II) : yR.some((RI => (0, lI.h)(RI) === II)))
          }
        }
        frame(II) {
          var RI, sI, WI, QI, TI;
          const eI = (0, PI.d)();
          if (!(0, zI.k)()) return void(this.wasShowing && (this.endInteraction(eI), this.rehoverRealPointer()));
          this.wasShowing = !0, this.applyFocusRequest(), II.wokeDevice && this.focusWakePointer(!(null === eI || void 0 === eI || !eI.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, cI.g)().inventoryNavigation || this.pointer || this.engagePointer();
          const gI = performance.now();
          this.handleNavigation(II, gI), this.handlePanels(II), this.handlePaging(II, gI), this.handleScroll(II), this.handleButtons(II, gI, eI), this.applyFocusRequest(), this.pointer && this.hoverAtPointer();
          const MI = this.ensureFocus(),
            OI = this.focusContext(eI);
          this.ring.show(MI);
          const AI = "slot" === OI.kind ? OI.idx : null,
            JI = null !== (RI = null === (sI = OI.actionElement) || void 0 === sI ? void 0 : sI.querySelector(".DoCraftItem")) && void 0 !== RI ? RI : OI.actionElement;
          this.pointer ? (this.hover.sync(eI, AI, JI, ((II, RI) => {
            const sI = RI ? tR() : 0;
            return {
              clientX: II.x - sI,
              clientY: II.y - sI
            }
          })(this.pointer, OI.holding), OI.holding), uI.set({
            x: this.pointer.x,
            y: this.pointer.y,
            visible: !0,
            pressed: II.isHeld((0, lI.h)("inventoryPrimary"))
          })) : MI && this.focused && this.hover.sync(eI, AI, JI, ((II, RI) => {
            if (!RI) return {
              clientX: II.left + II.width - 10,
              clientY: II.top + II.height / 2 - 10
            };
            const sI = tR();
            return {
              clientX: II.left + II.width / 2 - sI,
              clientY: II.top + II.height / 2 - sI
            }
          })(MI, OI.holding), OI.holding), this.publishState({
            showing: !0,
            kind: OI.kind,
            holding: OI.holding,
            slotHasItem: OI.slotHasItem,
            pressHints: null !== (WI = null === (QI = OI.press) || void 0 === QI ? void 0 : QI.hints) && void 0 !== WI ? WI : null,
            hasCategories: this.hasCategories,
            hasList: !!this.focusTarget && iR(this.focusTarget),
            openButtonCloses: Is(),
            steppingSlots: null === this.pointer,
            quickMoveToHotbar: "slot" === OI.kind && !(null === (TI = OI.actionElement) || void 0 === TI || !TI.closest(".CreativeItemSlots")),
            dropStackHold: this.dropLatch.getHold(),
            hotbarPicking: null !== this.hotbarPick
          })
        }
        focusWakePointer(II) {
          var RI;
          const sI = (0, zI.b)();
          if (!sI) return;
          this.targets.revalidate();
          const WI = this.getTargets().targets;
          this.setFocus(null !== (RI = ER(sI, WI)) && void 0 !== RI ? RI : II ? qR(sI, WI, (II => {
            let {
              rect: RI
            } = II;
            const WI = Math.max(RI.left - sI.x, 0, sI.x - (RI.left + RI.width)),
              QI = Math.max(RI.top - sI.y, 0, sI.y - (RI.top + RI.height));
            return Math.hypot(WI, QI) <= Math.min(RI.width, RI.height) / 2
          })) : null, !1), "cursor" === (0, cI.g)().inventoryNavigation && (this.pointer = {
            x: sI.x,
            y: sI.y,
            speedRamp: 0
          })
        }
        rehoverRealPointer() {
          const II = this.lastRealPointer;
          if (!II || "keyboardMouse" !== MI.b.get("activeInputDevice")) return;
          const RI = document.elementFromPoint(II.x, II.y);
          RI && (0, UI.r)(null, RI, II)
        }
        endInteraction(II) {
          this.wasShowing = !1, this.hotbarPick = null, this.releasePress(), this.dropLatch.reset(), this.scroller.reset();
          for (const RI of this.dpadTimers.values()) RI.reset();
          this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(II), this.ring.hide(), this.releasePointer(), this.publishState(VR.b)
        }
        getTargets() {
          const II = this.targets.get();
          return this.hasCategories = II.hasCategories, II
        }
        currentTarget() {
          var II;
          return this.focused && null !== (II = this.getTargets().byElement.get(this.focused)) && void 0 !== II ? II : null
        }
        readFocusRect() {
          const II = this.focused;
          if (null === II || void 0 === II || !II.isConnected || !II.closest(xR)) return null;
          const RI = II.getBoundingClientRect();
          return RI.width > 0 && RI.height > 0 ? {
            left: RI.left,
            top: RI.top,
            width: RI.width,
            height: RI.height
          } : null
        }
        ensureFocus() {
          const II = this.readFocusRect();
          if (II || this.pointer) return II;
          const {
            targets: RI,
            byElement: sI
          } = this.getTargets();
          let WI = null,
            QI = !1;
          if (this.lastRect) WI = qR(gR(this.lastRect), RI);
          else {
            var TI, eI;
            const II = ((II, RI) => {
                const sI = document.querySelector(".EntireInventoryWrapper [data-pad-inventory-start]");
                return sI ? ss(II.filter((II => sI.contains(II.element))), RI) : null
              })(RI, (0, PI.d)()),
              gI = RI.find((II => null !== II.idx && II.idx === this.reopenSlotIdx)),
              MI = document.querySelector(NR);
            QI = null !== II || void 0 !== gI, WI = null !== (TI = null !== (eI = null !== II && void 0 !== II ? II : gI) && void 0 !== eI ? eI : MI && sI.get(MI)) && void 0 !== TI ? TI : kR(RI)
          }
          return this.setFocus(WI, QI), this.lastRect
        }
        setFocus(II) {
          let RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          II && (this.focused = II.element, this.focusTarget = II, this.panelMemory.set(II.panel, II.element), RI && II.scrollContainer && ((II, RI) => {
            const sI = II.getBoundingClientRect(),
              WI = CI(RI),
              QI = RI.scrollTop;
            return sI.top < WI.top ? RI.scrollTop -= WI.top - sI.top : sI.bottom > WI.bottom && (RI.scrollTop += sI.bottom - WI.bottom), RI.scrollTop !== QI
          })(II.element, II.scrollContainer) && this.targets.invalidate(), this.lastRect = this.readFocusRect(), this.followFocusJump())
        }
        followFocusJump() {
          if (this.pointer)
            if ("cursor" === (0, cI.g)().inventoryNavigation) {
              if (this.lastRect) {
                const II = gR(this.lastRect);
                this.pointer = {
                  x: II.x,
                  y: II.y,
                  speedRamp: 0
                }
              }
            } else this.releasePointer()
        }
        engagePointer() {
          const II = this.lastRect ? gR(this.lastRect) : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          };
          this.pointer = {
            x: II.x,
            y: II.y,
            speedRamp: 0
          }
        }
        releasePointer() {
          this.pointer = null, uI.hide()
        }
        hoverAtPointer() {
          var II;
          const RI = ER(this.pointer, this.getTargets().targets);
          this.focusTarget = RI, (null === RI || void 0 === RI ? void 0 : RI.element) !== this.focused && (this.focused = null !== (II = null === RI || void 0 === RI ? void 0 : RI.element) && void 0 !== II ? II : null, RI && (this.panelMemory.set(RI.panel, RI.element), this.lastRect = this.readFocusRect()))
        }
        moveCursor(II, RI) {
          const sI = this.focusTarget,
            WI = sI && (0, cI.g)().cursorMagnetism ? gR(XR(sI)) : null;
          this.pointer = SI(this.pointer, {
            stick: II.leftStick,
            moveDeadzone: (0, cI.g)().moveDeadzone,
            dpad: RI,
            dtMs: II.dtMs,
            cursorSpeedPercent: (0, cI.g)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: {
              overInteractive: !1,
              magnetTarget: WI
            }
          })
        }
        move(II) {
          this.targets.revalidate();
          const RI = this.currentTarget();
          RI && this.setFocus(JR(RI, this.getTargets().targets, II))
        }
        step(II) {
          const RI = this.pointer;
          if (RI && (this.releasePointer(), !this.focused)) return this.targets.revalidate(), void this.setFocus(((II, RI, sI) => {
            var WI;
            const QI = {
              key: "",
              rect: {
                left: II.x,
                top: II.y,
                width: 0,
                height: 0
              },
              panel: "",
              scrollGroup: null,
              visible: !0,
              clip: null
            };
            return null !== (WI = JR(QI, RI, sI)) && void 0 !== WI ? WI : qR(II, RI)
          })(RI, this.getTargets().targets, II));
          this.move(II)
        }
        isNavButton(II) {
          return !PR.some((RI => (0, lI.h)(RI) === II)) && !(II === (0, lI.h)("inventory") && Is())
        }
        handleNavigation(II, RI) {
          const sI = (0, cI.g)().inventoryNavigation,
            WI = {
              x: 0,
              y: 0
            };
          let QI = null;
          for (const MI of JI.G) {
            const TI = this.isNavButton(MI) && II.isHeld(MI);
            TI && (WI.x += aR[MI].x, WI.y += aR[MI].y), this.dpadTimers.get(MI).update(TI, RI) && "cursor" !== sI && (QI ??= MI)
          }
          const TI = this.stickGate.update(II.leftStick, (0, cI.g)().moveDeadzone);
          if (QI && (this.step(QI), this.stickGate.lock()), "slot" !== sI) {
            const RI = ((II, RI, sI, WI) => "hybrid" !== II ? "cursor" === II : !WI && (RI || sI))(sI, null !== this.pointer, TI, null !== QI);
            return RI && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(II, "cursor" === sI ? WI : {
              x: 0,
              y: 0
            }))
          }
          const eI = (0, JI.o)(II.leftStick, (0, cI.g)().moveDeadzone),
            gI = this.stickRepeat.update(TI ? (0, JI.kb)(eI) : null, RI);
          gI && this.move(gI)
        }
        applyCategoryPlace() {
          const II = this.placeAfterCategory;
          if (!II) return;
          this.placeAfterCategory = null, this.targets.invalidate();
          const RI = qR(gR(II.rect), this.getTargets().targets, (RI => RI.scrollGroup === II.scrollGroup));
          this.setFocus(RI, !1)
        }
        applyFocusRequest() {
          const II = (0, PI.r)();
          II && (this.targets.invalidate(), this.setFocus((0, PI.c)(this.getTargets().targets, II)))
        }
        handlePanels(II) {
          var RI, sI, WI;
          const QI = II.wasPressed((0, lI.h)("inventoryPanelPrevious")),
            TI = II.wasPressed((0, lI.h)("inventoryPanelNext"));
          if (!QI && !TI) return;
          const {
            targets: eI
          } = this.getTargets(), gI = (MI = ((II, RI) => {
            const sI = [];
            for (const QI of II) QI.visible && !sI.includes(QI.panel) && sI.push(QI.panel);
            const WI = II => {
              const WI = RI.indexOf(II);
              return -1 === WI ? RI.length + sI.indexOf(II) : WI
            };
            return sI.sort(((II, RI) => WI(II) - WI(RI)))
          })(eI, vR), OI = null !== (RI = null === (sI = this.focusTarget) || void 0 === sI ? void 0 : sI.panel) && void 0 !== RI ? RI : null, AI = TI ? 1 : -1, 0 === MI.length ? null : MI[MR(null === OI ? -1 : MI.indexOf(OI), MI.length, AI)]);
          var MI, OI, AI;
          if (null === gI) return;
          const cI = this.panelMemory.get(gI),
            zI = eI.filter((II => II.panel === gI)),
            JI = null !== (WI = zI.find((II => II.element === cI && II.visible))) && void 0 !== WI ? WI : ss(zI, (0, PI.d)());
          this.setFocus(JI)
        }
        handlePaging(II, RI) {
          const sI = (0, lI.h)("menuPageUp"),
            WI = (0, lI.h)("menuPageDown"),
            QI = this.pageUpTimer.update(II.isHeld(sI), RI),
            TI = this.pageDownTimer.update(II.isHeld(WI), RI);
          if (!QI && !TI) return;
          const eI = TI ? 1 : -1;
          if (!II.wasPressed(TI ? WI : sI) && this.hasCategories) return;
          if ((II => {
              const RI = Array.from(document.querySelectorAll(".EntireInventoryWrapper .CreativeCategoryTab"));
              if (0 === RI.length) return !1;
              const sI = RI.findIndex((II => II.classList.contains("Selected"))),
                WI = RI[MR(sI, RI.length, II)];
              return (0, UI.o)(WI, (0, UI.C)(WI)), !0
            })(eI)) {
            var gI, MI;
            this.targets.invalidate();
            const II = null !== (gI = null === (MI = this.focusTarget) || void 0 === MI ? void 0 : MI.scrollGroup) && void 0 !== gI ? gI : null,
              RI = this.readFocusRect();
            return void(this.placeAfterCategory = null !== II && RI && !this.pointer ? {
              rect: RI,
              scrollGroup: II
            } : null)
          }
          const {
            targets: OI
          } = this.getTargets(), AI = this.currentTarget(), cI = AI && iR(AI) ? AI : OI.find((II => iR(II) && II.visible));
          if (!cI) return;
          const zI = ((II, RI, sI, WI) => {
            if (null === II.scrollGroup) return null;
            const QI = gR(II.rect),
              TI = QI.x,
              eI = QI.y + ("Down" === sI ? WI : -WI);
            let gI = null,
              MI = 1 / 0;
            for (const OI of RI) {
              if (OI.scrollGroup !== II.scrollGroup || OI.key === II.key) continue;
              const RI = gR(OI.rect);
              if ("Down" === sI ? RI.y <= QI.y : RI.y >= QI.y) continue;
              const WI = Math.hypot(RI.x - TI, RI.y - eI);
              WI < MI && (gI = OI, MI = WI)
            }
            return gI
          })(cI, OI, eI > 0 ? "Down" : "Up", cI.scrollContainer.clientHeight);
          this.setFocus(null !== zI && void 0 !== zI ? zI : cI)
        }
        handleScroll(II) {
          var RI, sI, WI, QI, TI, eI;
          if (!this.scroller.isScrolling(II.rightStick)) return void this.scroller.reset();
          const {
            targets: gI
          } = this.getTargets(), MI = this.pointer, OI = !MI && this.focusTarget && iR(this.focusTarget) ? this.focusTarget.scrollContainer : null, lI = MI && (null === (RI = gI.find((II => II.clip && wR(II.clip, MI)))) || void 0 === RI ? void 0 : RI.scrollContainer), AI = null !== (sI = null !== (WI = null !== (QI = this.scroller.current()) && void 0 !== QI ? QI : lI) && void 0 !== WI ? WI : OI) && void 0 !== sI ? sI : null === (TI = gI.find(iR)) || void 0 === TI ? void 0 : TI.scrollContainer;
          if (!AI || !this.scroller.step(AI, II.rightStick, II.dtMs)) return;
          this.targets.scrolled(AI);
          const cI = MI || (null === (eI = this.focusTarget) || void 0 === eI ? void 0 : eI.scrollContainer) !== AI ? null : this.readFocusRect();
          if (!cI) return;
          const zI = CI(AI),
            JI = gR(cI);
          if (JI.y < zI.top || JI.y > zI.bottom) {
            const II = this.focusTarget.scrollGroup,
              RI = qR(JI, this.getTargets().targets, (RI => RI.scrollGroup === II));
            this.setFocus(RI, !1)
          }
        }
        focusContext(II) {
          const {
            kind: RI,
            idx: sI
          } = this.focused ? nR(this.focused) : {
            kind: null,
            idx: null
          }, WI = this.focused ? dR(this.focused) : null, QI = WI ? (0, GR.c)(WI) : null;
          return {
            kind: RI,
            idx: sI,
            actionElement: WI,
            press: QI,
            hasPress: null !== QI,
            hasBack: !(null === QI || void 0 === QI || !QI.back),
            holding: II.isHolding(),
            slotHasItem: null !== sI && II.hasItemAt(sI)
          }
        }
        handleButtons(II, RI, sI) {
          var WI, QI;
          if (!this.activePress || II.isHeld(this.activePress.button) && (WI = this.activePress.target, QI = this.focused, null !== WI.recipe ? jR(QI).recipe === WI.recipe : QI === WI.element) || this.releasePress(), this.scrollStickClick.update(II.rightStick, RI), !this.handleHotbarPick(II, sI)) {
            for (const [WI, QI] of oR) {
              const TI = (0, lI.h)(QI);
              if (!II.wasPressed(TI) || "openButton" === WI && !Is()) continue;
              if ("RS" === TI && !this.scrollStickClick.allowsClick(RI)) continue;
              const eI = this.focusContext(sI),
                gI = aI(WI, eI);
              gI && this.runIntent(gI, eI, TI, sI)
            }
            this.handleDrop(II, RI, sI)
          }
        }
        handleHotbarPick(II, RI) {
          const sI = this.hotbarPick;
          if (!sI) return !1;
          const WI = II.wasPressed((0, lI.h)("inventoryPrimary")) || II.wasPressed((0, lI.h)("inventoryHotbarSwap"));
          if (!WI && !II.wasPressed((0, lI.h)("inventoryClose")) && !RI.isHolding()) return !(II.wasPressed((0, lI.h)("inventory")) && Is());
          const QI = this.focusTarget;
          WI && "hotbar" === (null === QI || void 0 === QI ? void 0 : QI.panel) && null !== QI.idx && QI.idx !== sI.idx && (RI.swapWithHotbar(QI.idx, sI.idx), this.afterAction()), this.hotbarPick = null;
          const TI = sI.element.isConnected ? this.getTargets().byElement.get(sI.element) : void 0;
          return TI && this.setFocus(TI), !0
        }
        startHotbarPick(II) {
          var RI;
          const {
            targets: sI,
            byElement: WI
          } = this.getTargets(), QI = document.querySelector(NR), TI = null !== (RI = QI && WI.get(QI)) && void 0 !== RI ? RI : sI.find((II => "hotbar" === II.panel));
          TI && this.focused && (this.hotbarPick = {
            idx: II,
            element: this.focused
          }, this.setFocus(TI))
        }
        focusKey() {
          return this.focused ? sR(this.focused) : null
        }
        handleDrop(II, RI, sI) {
          const WI = (0, lI.h)("inventoryDrop");
          if (II.wasPressed(WI)) {
            const II = (QI = this.focusContext(sI)).holding ? {
              kind: "GO"
            } : "slot" === QI.kind && QI.slotHasItem && null !== QI.idx ? {
              kind: "slot",
              idx: QI.idx
            } : null;
            return void(II && (this.dropFrom(II, !1, sI), this.dropLatch.press(II, this.focusKey(), RI, XI.e[(0, cI.g)().tapHoldTime].dropStackMs), this.afterAction()))
          }
          var QI;
          const TI = this.dropLatch.update(II.isHeld(WI), this.focusKey(), RI);
          TI && ((II, RI, sI) => "GO" === II.kind ? RI : !RI && sI(II.idx))(TI, sI.isHolding(), sI.hasItemAt) && (this.dropFrom(TI, !0, sI), this.afterAction())
        }
        dropFrom(II, RI, sI) {
          "GO" === II.kind ? sI.dropHeld(RI, this.slotPoint()) : sI.dropSlot(II.idx, RI)
        }
        slotPoint() {
          return this.pointer ? {
            clientX: this.pointer.x,
            clientY: this.pointer.y
          } : this.lastRect ? (II => {
            const RI = gR(II);
            return {
              clientX: RI.x,
              clientY: RI.y
            }
          })(this.lastRect) : {
            clientX: 0,
            clientY: 0
          }
        }
        runIntent(II, RI, sI, WI) {
          const QI = RI.idx,
            TI = RI.actionElement;
          switch (TI && Rs.has(II) && (0, wI.y)(TI), II) {
            case "slotPrimary":
              WI.primary(QI, this.slotPoint());
              break;
            case "slotSecondary":
              WI.secondary(QI, this.slotPoint());
              break;
            case "slotQuickMove":
              WI.quickMove(QI, this.slotPoint());
              break;
            case "hotbarPick":
              this.startHotbarPick(QI);
              break;
            case "pressPrimary":
            case "pressSecondary":
              this.startPress(RI.press, "pressPrimary" === II ? "primary" : "secondary", sI);
              break;
            case "click":
              (0, UI.o)(TI, (0, UI.C)(TI));
              break;
            case "openKeyboard":
              (0, UI.R)(TI) && (0, UI.P)(TI);
              break;
            case "pressBack":
              RI.press.back();
              break;
            case "cancel":
              WI.cancel();
              break;
            case "close":
              return this.releasePress(), void WI.close()
          }
          this.afterAction()
        }
        startPress(II, RI, sI) {
          this.releasePress(), II.press(RI) && (this.activePress = {
            handlers: II,
            button: sI,
            target: jR(this.focused)
          })
        }
        releasePress() {
          var II, RI, sI;
          null === (II = this.activePress) || void 0 === II || null === (RI = (sI = II.handlers).release) || void 0 === RI || RI.call(sI), this.activePress = null
        }
        afterAction() {
          this.targets.invalidate(), this.hover.invalidate()
        }
        publishState(II) {
          ((II, RI) => {
            var sI, WI, QI, TI, eI, gI;
            return II.showing === RI.showing && II.kind === RI.kind && II.holding === RI.holding && II.slotHasItem === RI.slotHasItem && (null === (sI = II.pressHints) || void 0 === sI ? void 0 : sI.primary) === (null === (WI = RI.pressHints) || void 0 === WI ? void 0 : WI.primary) && (null === (QI = II.pressHints) || void 0 === QI ? void 0 : QI.secondary) === (null === (TI = RI.pressHints) || void 0 === TI ? void 0 : TI.secondary) && (null === (eI = II.pressHints) || void 0 === eI ? void 0 : eI.back) === (null === (gI = RI.pressHints) || void 0 === gI ? void 0 : gI.back) && II.hasCategories === RI.hasCategories && II.hasList === RI.hasList && II.openButtonCloses === RI.openButtonCloses && II.steppingSlots === RI.steppingSlots && II.hotbarPicking === RI.hotbarPicking && II.quickMoveToHotbar === RI.quickMoveToHotbar && II.dropStackHold === RI.dropStackHold
          })(II, this.state) || (this.state = II, OI.m.QA(VR.d, II))
        }
      },
      Ts = ["pointermove", "pointerover", "pointerout", "mouseover", "mouseout"];
    var es = sI(10695),
      gs = sI(406),
      Ms = sI(2068),
      Os = sI(10189);
    const ls = "[data-pad-secondary]",
      As = II => II instanceof HTMLElement && (0, yI.t)(II) && !(0, yI.z)(II),
      cs = II => {
        const RI = II.querySelector(ls);
        if (RI && As(RI)) return RI;
        for (const QI of null !== (sI = null === (WI = II.parentElement) || void 0 === WI ? void 0 : WI.children) && void 0 !== sI ? sI : []) {
          var sI, WI;
          if (QI !== II && QI.matches(ls) && As(QI)) return QI
        }
        return null
      },
      zs = (II, RI, sI, WI) => Math.max(0, Math.max(II, sI) - Math.min(RI, WI)),
      qs = (II, RI, sI, WI) => Math.max(0, Math.min(RI, WI) - Math.max(II, sI)),
      Xs = (II, RI, sI) => {
        const WI = (II.left + II.right) / 2,
          QI = (II.top + II.bottom) / 2,
          TI = (RI.left + RI.right) / 2,
          eI = (RI.top + RI.bottom) / 2;
        if ("Left" === sI || "Right" === sI) {
          const gI = "Right" === sI ? 1 : -1;
          return {
            forwardGap: "Right" === sI ? RI.left - II.right : II.left - RI.right,
            centreForward: (TI - WI) * gI,
            sidewaysGap: zs(II.top, II.bottom, RI.top, RI.bottom),
            sidewaysOverlap: qs(II.top, II.bottom, RI.top, RI.bottom),
            centreSideways: Math.abs(eI - QI),
            startSideways: Math.abs(RI.top - II.top),
            fromSidewaysSize: II.bottom - II.top,
            toSidewaysSize: RI.bottom - RI.top,
            toLength: RI.right - RI.left
          }
        }
        const gI = "Down" === sI ? 1 : -1;
        return {
          forwardGap: "Down" === sI ? RI.top - II.bottom : II.top - RI.bottom,
          centreForward: (eI - QI) * gI,
          sidewaysGap: zs(II.left, II.right, RI.left, RI.right),
          sidewaysOverlap: qs(II.left, II.right, RI.left, RI.right),
          centreSideways: Math.abs(TI - WI),
          startSideways: Math.abs(RI.left - II.left),
          fromSidewaysSize: II.right - II.left,
          toSidewaysSize: RI.right - RI.left,
          toLength: RI.bottom - RI.top
        }
      },
      ws = II => II.centreForward > .5 && II.forwardGap >= -II.toLength / 2,
      Es = II => {
        const RI = II.sidewaysOverlap > 0 ? 0 : 2 * II.fromSidewaysSize,
          sI = II.fromSidewaysSize > 1.5 * II.toSidewaysSize ? II.startSideways : II.centreSideways;
        return Math.max(0, II.forwardGap) + 3 * II.sidewaysGap + RI + .1 * sI
      },
      ks = (II, RI) => qs(II.top, II.bottom, RI.top, RI.bottom) > 0 || RI.bottom - RI.top > RI.right - RI.left,
      bs = (II, RI, sI, WI, QI, TI) => {
        const eI = QI ? Ss(II, RI, sI, QI) : new Set,
          gI = ps(II, RI, sI, eI);
        return gI < 0 && eI.size > 0 && TI ? xs(II, RI, sI, TI) : WI && gI >= 0 ? Hs(II, RI, sI, WI, gI, eI) : gI
      },
      xs = (II, RI, sI, WI) => {
        const QI = new Set,
          TI = ps(II, RI, "Up", QI) >= 0,
          eI = ps(II, RI, "Down", QI) >= 0,
          gI = new Set;
        return RI.forEach(((RI, sI) => {
          const QI = RI.top + RI.bottom < II.top + II.bottom;
          WI[sI] && !(QI ? TI : eI) || gI.add(sI)
        })), ps(II, RI, sI, gI)
      },
      Ss = (II, RI, sI, WI) => {
        const QI = new Set;
        return "Left" !== sI && "Right" !== sI || RI.forEach(((RI, sI) => {
          WI[sI] && qs(II.top, II.bottom, RI.top, RI.bottom) <= 0 && QI.add(sI)
        })), QI
      },
      Hs = (II, RI, sI, WI, QI, TI) => {
        const eI = Xs(II, RI[QI], sI).forwardGap;
        let gI = QI,
          MI = WI[QI],
          OI = 1 / 0;
        return RI.forEach(((RI, lI) => {
          const AI = WI[lI];
          if (TI.has(lI) || AI < MI || AI === MI && gI === QI) return;
          const cI = Xs(II, RI, sI);
          if (!ws(cI) || cI.forwardGap < 0 || cI.forwardGap >= eI) return;
          const zI = Es(cI);
          (AI > MI || zI < OI) && (gI = lI, MI = AI, OI = zI)
        })), gI
      },
      ps = (II, RI, sI, WI) => {
        let QI = -1,
          TI = 1 / 0;
        if (RI.forEach(((RI, eI) => {
            const gI = ((II, RI, sI) => {
              const WI = Xs(II, RI, sI);
              if (!ws(WI)) return null;
              const QI = Math.max(0, WI.forwardGap);
              return WI.sidewaysOverlap <= 0 && WI.sidewaysGap > 2 * (QI + 1) ? null : Es(WI)
            })(II, RI, sI);
            null !== gI && gI < TI && !WI.has(eI) && (TI = gI, QI = eI)
          })), QI < 0) return -1;
        const eI = RI[QI],
          gI = Xs(II, eI, sI).forwardGap;
        let MI = gI,
          OI = QI;
        return RI.forEach(((RI, TI) => {
          if (TI === QI || WI.has(TI) || !((II, RI, sI) => {
              const WI = "Left" === sI || "Right" === sI,
                QI = WI ? qs(II.top, II.bottom, RI.top, RI.bottom) : qs(II.left, II.right, RI.left, RI.right),
                TI = WI ? Math.min(II.bottom - II.top, RI.bottom - RI.top) : Math.min(II.right - II.left, RI.right - RI.left);
              return QI > 0 && QI >= TI / 2
            })(RI, eI, sI)) return;
          const lI = Xs(II, RI, sI);
          ws(lI) && lI.forwardGap + lI.toLength <= gI + 1 && lI.forwardGap < MI && (MI = lI.forwardGap, OI = TI)
        })), OI
      },
      vs = (II, RI) => {
        let sI = -1,
          WI = 1 / 0;
        return RI.forEach(((RI, QI) => {
          const TI = Math.max(RI.left - II.x, 0, II.x - RI.right),
            eI = Math.max(RI.top - II.y, 0, II.y - RI.bottom),
            gI = Math.hypot(TI, eI);
          gI < WI && (WI = gI, sI = QI)
        })), sI
      },
      Ks = (II, RI) => {
        const sI = Math.min(II.bottom - II.top, RI.bottom - RI.top) / 2;
        return Math.abs(II.top - RI.top) > sI ? II.top - RI.top : II.left - RI.left
      },
      rs = II => {
        let RI = -1;
        for (let sI = 0; sI < II.length; sI++)(RI < 0 || Ks(II[sI], II[RI]) < 0) && (RI = sI);
        return RI
      };
    var ds = sI(2131),
      ns = sI(10698),
      Zs = sI(10707);
    const Ls = II => {
        if ("death" !== II || "inGame" !== MI.b.get("gameState") || "off" === (0, cI.g)().quickChat || null === (0, ds.c)()) return !1;
        const RI = (0, lI.h)("chat");
        return RI !== (0, lI.h)("menuConfirm") && RI !== (0, lI.h)("menuBack")
      },
      Cs = new ns.d;
    var Fs = sI(5664),
      is = sI(10712),
      ms = sI(10721);
    const Vs = II => {
        let RI = null;
        for (const sI of II.querySelectorAll("[data-pad-tabs]"))(0, yI.t)(sI) && (!RI || Number(sI.dataset.padTabs) < Number(RI.dataset.padTabs)) && (RI = sI);
        return RI
      },
      Ds = (II, RI, sI, WI) => {
        II.focusWhenFound((() => {
          const QI = II.pickInitial(RI);
          if (QI && !sI.has(QI) && (null === WI || void 0 === WI || !WI.contains(QI))) return QI;
          const TI = ((II, RI) => {
              const sI = RI => II.getEnabledCandidates(RI).filter((II => !II.closest("[data-pad-tabs]")));
              for (const WI of (0, yI.k)(RI)) {
                const II = sI(WI);
                if (II.length > 0) return II
              }
              return sI(RI)
            })(II, RI).filter((II => !sI.has(II))),
            eI = rs(TI.map((II => II.getBoundingClientRect())));
          return eI >= 0 ? TI[eI] : null
        }), 3e3)
      },
      Bs = (II, RI, sI, WI) => {
        var QI;
        const TI = ((II, RI) => {
          if (0 === II.length) return null;
          const sI = II.findIndex((II => "true" === II.dataset.padSelected));
          return sI < 0 ? RI > 0 ? II[0] : II[II.length - 1] : II[(sI + RI + II.length) % II.length]
        })([...sI.querySelectorAll("[data-pad-tab]")].filter((II => (0, yI.t)(II) && !(0, yI.z)(II))), WI);
        if (!TI) return;
        const eI = null !== (QI = null === II || void 0 === II ? void 0 : II.getFocused()) && void 0 !== QI ? QI : null,
          gI = !(null === eI || void 0 === eI || !eI.isConnected) && sI.contains(eI),
          MI = II && !gI ? new Set(II.getEnabledCandidates(RI)) : null;
        (0, UI.d)(TI), II && (MI ? Ds(II, RI, MI, sI) : II.setFocus(TI, {
          byUser: !0
        }))
      },
      ts = II => {
        var RI;
        const sI = CI(null !== (RI = rI(II, "x")) && void 0 !== RI ? RI : II),
          WI = (0, yI.g)(II).filter((II => !(0, yI.z)(II))),
          QI = WI.filter((II => FI(II.getBoundingClientRect(), sI)));
        return (QI.length > 0 ? QI : WI).sort(((II, RI) => Ks(II.getBoundingClientRect(), RI.getBoundingClientRect())))
      },
      fs = (II, RI, sI) => {
        const WI = [...RI.querySelectorAll("[data-pad-row]")].filter(yI.t),
          QI = II.getFocused(),
          TI = QI ? WI.findIndex((II => II.contains(QI))) : -1;
        let eI = 0,
          gI = sI > 0 ? 0 : WI.length - 1;
        if (TI >= 0 && QI) eI = Math.max(0, ts(WI[TI]).indexOf(QI)), gI = TI + sI;
        else if (QI) {
          const II = QI.getBoundingClientRect(),
            RI = WI.map((RI => {
              const WI = RI.getBoundingClientRect();
              return sI > 0 ? WI.top >= II.top : WI.bottom <= II.bottom
            }));
          gI = sI > 0 ? RI.indexOf(!0) : RI.lastIndexOf(!0)
        }
        for (let MI = gI; MI >= 0 && MI < WI.length; MI += sI) {
          const RI = ts(WI[MI]);
          if (RI.length > 0) return void II.setFocus(RI[Math.min(eI, RI.length - 1)], {
            byUser: !0
          })
        }
      },
      Ys = (II, RI, sI) => {
        var WI, QI;
        const TI = null !== (WI = null === II || void 0 === II ? void 0 : II.getFocused()) && void 0 !== WI ? WI : null,
          eI = null !== TI && void 0 !== TI && TI.closest("[data-pad-row]") ? "x" : "y",
          gI = null !== (QI = TI ? rI(TI, eI, RI) : null) && void 0 !== QI ? QI : jI(RI, eI);
        if (!gI) return;
        const MI = TI ? (0, UI.C)(TI) : null;
        if (LI(gI, eI, sI * ("y" === eI ? gI.clientHeight : gI.clientWidth) * .85), !II || !MI) return;
        const OI = CI(gI),
          lI = II.getEnabledCandidates(RI).filter((II => gI.contains(II) && FI(II.getBoundingClientRect(), OI))),
          AI = vs(MI, lI.map((II => II.getBoundingClientRect())));
        AI >= 0 && II.setFocus(lI[AI], {
          scroll: !1,
          byUser: !0
        })
      };
    let Us = null;
    const Gs = (II, RI) => {
        var sI, WI;
        const QI = RI.querySelector("[data-pad-friends-column]"),
          TI = II.getFocused();
        if (!QI || !TI || !QI.contains(TI)) return !1;
        const eI = II.getEnabledCandidates(RI).filter((II => !QI.contains(II))),
          gI = vs((0, UI.C)(TI), eI.map((II => II.getBoundingClientRect()))),
          MI = null === (sI = Us) || void 0 === sI ? void 0 : sI.deref();
        return II.setFocus(null !== MI && void 0 !== MI && MI.isConnected ? MI : null !== (WI = eI[gI]) && void 0 !== WI ? WI : null, {
          byUser: !0
        }), !0
      },
      us = II => {
        const RI = (0, lI.h)(II);
        return (0, JI.I)(RI) || Os.u.some((II => (0, lI.h)(II) === RI)) ? null : RI
      },
      Ns = (II, RI) => {
        const sI = us(RI);
        return null !== sI && II.wasPressed(sI)
      },
      as = function(II, RI, sI) {
        let WI = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const QI = (II => {
            var RI, sI;
            return null !== (RI = null === (sI = Vs(II)) || void 0 === sI ? void 0 : sI.querySelector("[data-pad-tab][data-pad-selected='true']")) && void 0 !== RI ? RI : null
          })(RI),
          TI = II && QI ? new Set(II.getEnabledCandidates(RI)) : null;
        (0, es.e)(), sI === gs.p.SETTINGS && (0, Ms.h)(MI.b.get("openEverythingMenuName")) ? MI.b.set({
          openEverythingMenuName: sI
        }) : (0, Ms.D)((0, ms.c)("padMenuShortcut"), sI, WI), II && TI && QI && Ds(II, RI, TI, QI.closest("[data-pad-tabs]"))
      },
      os = II => null !== II.closest(".Dropdown-root") || null !== II.querySelector(".Dropdown-root.is-open"),
      Ps = II => null !== (0, is.b)() && "popup" !== II.layer.kind && !Vs(II.root) && !os(II.root),
      ys = (0, qI.b)(JI.ab),
      hs = (0, qI.b)(JI.ab),
      IW = (II, RI, sI) => {
        if (((II, RI) => {
            const sI = (0, lI.h)("chat");
            return Ls(RI) && II.isHeld(sI) ? "hold" === Cs.update(II.wasPressed(sI), II.isHeld(sI), performance.now(), XI.e[(0, cI.g)().tapHoldTime].wheelMs) && (AI.e.consumeButton(sI), OI.m.QA(Zs.l), !0) : (Cs.release(), !1)
          })(RI, sI.layer.kind)) return !0;
        const WI = sI.root;
        for (const [eI, gI] of [
            ["menuTabPrevious", -1],
            ["menuTabNext", 1]
          ])
          if (RI.wasPressed((0, lI.h)(eI))) {
            const RI = os(WI) ? null : Vs(WI);
            if (RI) Bs(II, WI, RI, gI);
            else if (Ps(sI)) {
              var QI;
              const RI = II ? new Set(II.getEnabledCandidates(WI)) : null;
              null !== (QI = (0, is.b)()) && void 0 !== QI && QI(gI) && II && RI && Ds(II, WI, RI, null)
            } else II && fs(II, WI, gI);
            return !0
          } for (const [eI, gI, MI] of [
            ["menuPageUp", -1, ys],
            ["menuPageDown", 1, hs]
          ]) {
          const sI = (0, lI.h)(eI);
          if (RI.wasPressed(sI) && MI.reset(), MI.update(RI.isHeld(sI), performance.now())) return Ys(II, WI, gI), !0
        }
        const TI = "popup" === sI.layer.kind;
        return Ns(RI, "pause") ? (TI || (0, Ms.n)() && "menu" !== sI.layer.kind || as(II, WI, (0, Ms.n)() ? gs.p.SETTINGS : (0, Fs.e)()), !0) : !!Ns(RI, "leaderboard") && ("home" === sI.layer.kind ? (II => {
          const RI = [...II.querySelectorAll("[data-pad-notifications]")].find(yI.t);
          RI && (0, UI.d)(RI)
        })(WI) : TI || as(II, WI, gs.p.LOBBY_LEADERBOARD, "inGame" === MI.b.get("gameState")), !0)
      },
      RW = (II, RI, sI) => {
        if (IW(II, RI, sI)) return !0;
        const WI = "home" === sI.layer.kind;
        if (RI.wasPressed((0, lI.h)("menuSecondary"))) {
          const RI = II.getFocused(),
            QI = RI ? cs(RI) : null;
          if (QI) return (0, UI.d)(QI), !0;
          if (WI) {
            const RI = sI.root.querySelector("[data-pad-search] input");
            return RI && (0, yI.w)(RI, sI.root) ? (II.setFocus(RI, {
              byUser: !0
            }), (0, UI.d)(RI)) : MI.b.set({
              searchOpen: !0
            }), !0
          }
        }
        return !(!WI || !Ns(RI, "inventory")) && (((II, RI) => {
          var sI, WI;
          const QI = RI.querySelector("[data-pad-friends-column]");
          if (!QI || !(0, yI.t)(QI)) return void(0, Ms.D)((0, ms.c)("padMenuShortcut"), gs.p.SOCIAL);
          if (Gs(II, RI)) return;
          const TI = null !== (sI = null === (WI = QI.querySelector("[data-pad-friends-start]")) || void 0 === WI ? void 0 : WI.getBoundingClientRect().top) && void 0 !== sI ? sI : -1 / 0,
            eI = II.getEnabledCandidates(QI),
            gI = eI.filter((II => II.getBoundingClientRect().top >= TI)),
            MI = gI.length > 0 ? gI : eI,
            OI = rs(MI.map((II => II.getBoundingClientRect())));
          II.setFocus(OI >= 0 ? MI[OI] : null, {
            byUser: !0
          })
        })(II, sI.root), !0)
      },
      sW = II => {
        var RI, sI, WI;
        const QI = (0, UI.E)(II);
        if (null !== QI) return QI;
        const TI = (null !== (RI = null !== (sI = null !== (WI = II.getAttribute("aria-label")) && void 0 !== WI ? WI : II.getAttribute("title")) && void 0 !== sI ? sI : II.textContent) && void 0 !== RI ? RI : "").replace(/\s+/g, " ").trim();
        return TI ? `${II.tagName}:${TI.slice(0,100)}` : null
      };
    class WW {
      constructor() {
        this.remembered = new Map, this.history = []
      }
      enter(II) {
        const RI = this.history.indexOf(II);
        if (RI >= 0) {
          for (const II of this.history.splice(RI + 1)) this.remembered.delete(II);
          return !0
        }
        return this.remembered.delete(II), this.history.push(II), this.history.length > 32 && this.forget(this.history[0]), !1
      }
      forget(II) {
        this.remembered.delete(II);
        const RI = this.history.indexOf(II);
        RI >= 0 && this.history.splice(RI, 1)
      }
      remember(II, RI, sI, WI) {
        const QI = sW(RI),
          TI = (0, UI.E)(RI),
          eI = null !== TI && ((II, RI) => {
            let sI = 0;
            for (const WI of II.querySelectorAll("[data-pad-key], [href]"))
              if ((WI.getAttribute("data-pad-key") === RI || WI.getAttribute("href") === RI) && (sI++, sI > 1)) return !0;
            return !1
          })(sI, TI) ? Math.max(0, this.twins(WI(), TI).indexOf(RI)) : 0;
        this.remembered.set(II, {
          element: new WeakRef(RI),
          identity: QI,
          ordinal: eI
        })
      }
      has(II) {
        return this.remembered.has(II)
      }
      recall(II, RI) {
        var sI, WI;
        const QI = this.remembered.get(II);
        if (!QI) return null;
        const TI = QI.element.deref();
        if (TI && RI.includes(TI)) return TI;
        if (null === QI.identity) return null;
        const eI = this.twins(RI, QI.identity);
        return null !== (sI = null !== (WI = eI[QI.ordinal]) && void 0 !== WI ? WI : eI[0]) && void 0 !== sI ? sI : null
      }
      twins(II, RI) {
        return II.filter((II => sW(II) === RI))
      }
    }
    var QW = sI(1557);
    const TW = II => {
        const RI = [];
        let sI = II;
        for (; sI && sI !== document.body;) {
          const II = getComputedStyle(sI).zIndex;
          "auto" !== II && RI.push(Number(II) || 0), sI = sI.parentElement
        }
        return RI.reverse()
      },
      eW = (II, RI) => {
        const sI = ((II, RI) => {
          const sI = Math.max(II.length, RI.length);
          for (let TI = 0; TI < sI; TI++) {
            var WI, QI;
            const sI = (null !== (WI = II[TI]) && void 0 !== WI ? WI : 0) - (null !== (QI = RI[TI]) && void 0 !== QI ? QI : 0);
            if (0 !== sI) return sI
          }
          return 0
        })(TW(II), TW(RI));
        if (0 !== sI) return sI > 0;
        if (II.contains(RI)) return !1;
        if (RI.contains(II)) return !0;
        const WI = II.compareDocumentPosition(RI);
        return !!(WI & Node.DOCUMENT_POSITION_PRECEDING) || !(WI & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      gW = (II, RI) => {
        var sI;
        return null !== (sI = eW(II.root, RI.root)) && void 0 !== sI ? sI : II.order > RI.order
      },
      MW = (II, RI) => RI.some((RI => !RI.contains(II) && !II.contains(RI) && !0 === eW(RI, II)));
    let OW = null,
      lW = null,
      AW = -1;
    const cW = () => {
        var II;
        const RI = null === (II = document.timeline) || void 0 === II ? void 0 : II.currentTime,
          sI = "number" === typeof RI ? RI : null;
        if (null !== sI && sI === lW && AW === (0, QW.d)()) return OW;
        let WI = null;
        const QI = [],
          TI = [...document.querySelectorAll("[data-pad-covers]")].filter(yI.t);
        for (const eI of (0, QW.e)()) {
          const II = eI.getRoot(),
            RI = !!II && (0, yI.t)(II) && !MW(II, TI);
          if (eI.shown && !RI && QI.push(eI), eI.shown = RI, !II || !RI) continue;
          const sI = {
            layer: eI,
            root: II,
            order: eI.order
          };
          WI && !gW(sI, WI) || (WI = sI)
        }
        OW = WI, lW = sI, AW = (0, QW.d)();
        for (const eI of QI)(0, QW.g)(eI);
        return OW
      },
      zW = () => {
        const II = cW();
        return !(null === II || void 0 === II || !II.layer.close) && (II.layer.close(), lW = null, !0)
      },
      JW = () => {
        var II, RI;
        return null !== (II = null === (RI = cW()) || void 0 === RI ? void 0 : RI.root) && void 0 !== II ? II : null
      },
      qW = II => II ? {
        ...II,
        root: JW()
      } : null;
    let XW = null,
      wW = null,
      EW = (0, cI.g)().menuNavigation,
      kW = null;
    const bW = new xI;
    let xW = null;
    OI.m.subscribe(cI.f, (() => {
      const II = (0, cI.g)().menuNavigation;
      II !== EW && (EW = II, XW = null, wW = null)
    }));
    const SW = () => {
        var II;
        return null !== (II = XW) && void 0 !== II ? II : (0, cI.g)().menuNavigation
      },
      HW = II => {
        if (rW()) {
          if (kW = qW(II), "hybrid" === SW()) return bW.lock(), void(wW = wW ? null : JW());
          XW = "focus" === SW() ? "cursor" : "focus"
        }
      },
      pW = () => {
        const II = kW;
        return kW = null, II
      };
    let vW = {
      root: null,
      firstSeenMs: -1 / 0,
      atMs: -1 / 0,
      has: !1
    };
    const KW = function(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const sI = vW.root === II,
          WI = sI ? vW.firstSeenMs : RI,
          QI = vW.has || RI - WI > 1e3;
        return (!sI || !QI || RI - vW.atMs > 250) && (vW = {
          root: II,
          firstSeenMs: WI,
          atMs: RI,
          has: (0, yI.n)(II)
        }), vW.has
      },
      rW = () => {
        const II = JW();
        return null !== II && KW(II)
      },
      dW = () => {
        const II = cW();
        return wW && (null === II || void 0 === II ? void 0 : II.root) !== wW && (wW = null), (II => {
          let {
            mode: RI,
            hasLayer: sI,
            hasCandidates: WI,
            hybridCursorEngaged: QI
          } = II;
          return sI ? "cursor" !== RI && WI() ? "hybrid" === RI && QI ? "cursor" : "focus" : "cursor" : null
        })({
          mode: SW(),
          hasLayer: null !== II,
          hasCandidates: () => null !== II && KW(II.root),
          hybridCursorEngaged: null !== wW
        })
      },
      jW = () => "hybrid" === SW() && rW(),
      nW = "pad-focused";
    var ZW = sI(6038),
      LW = sI(6678);
    const CW = "[data-pad-destructive]",
      FW = `${CW}, [data-pad-back]`,
      iW = II => ({
        rect: II.getBoundingClientRect(),
        destructive: II.matches(CW),
        closes: null !== II.closest("[data-pad-close-button]"),
        unavailable: II.matches("[data-pad-unavailable]")
      }),
      mW = II => {
        let {
          destructive: RI,
          closes: sI,
          unavailable: WI
        } = II;
        return RI ? sI ? 2 : 3 : WI ? 1 : 0
      },
      VW = II => {
        let RI = -1;
        for (let sI = 0; sI < II.length; sI++) {
          if (RI < 0) {
            RI = sI;
            continue
          }
          const WI = II[sI],
            QI = II[RI];
          mW(WI) === mW(QI) ? Ks(WI.rect, QI.rect) < 0 && (RI = sI) : mW(WI) < mW(QI) && (RI = sI)
        }
        return RI
      },
      DW = "[data-pad-tabs]",
      BW = "[data-pad-tab]",
      tW = (II, RI) => {
        const sI = II.querySelector(`${BW}[data-pad-selected='true']`);
        return sI && RI.includes(sI) ? sI : null
      },
      fW = (II, RI) => {
        let sI = RI;
        for (let WI = RI.parentElement; WI && !WI.contains(II); WI = WI.parentElement) sI = WI;
        return sI
      };
    class YW {
      constructor() {
        this.contentReturn = null
      }
      redirect(II, RI, sI, WI) {
        var QI, TI;
        const eI = II.closest(DW),
          gI = RI.closest(DW);
        var MI;
        if (gI && gI !== eI) return eI || (this.contentReturn = new WeakRef(II)), null !== (MI = tW(gI, sI)) && void 0 !== MI ? MI : RI;
        if (!eI || gI) return RI;
        const OI = fW(II, RI),
          lI = null === (QI = this.contentReturn) || void 0 === QI ? void 0 : QI.deref();
        return lI && OI.contains(lI) && sI.includes(lI) ? lI : null !== (TI = this.pickRegionStart(OI, rI(RI, "y", WI), sI)) && void 0 !== TI ? TI : RI
      }
      findTabContent(II, RI, sI) {
        const WI = II.closest(DW);
        if (!WI || !II.matches(BW) || WI.contains(RI)) return null;
        const QI = RI.closest(DW);
        if (QI && Number(QI.dataset.padTabs) <= Number(WI.dataset.padTabs)) return null;
        const TI = fW(II, RI);
        return sI.some((II => TI.contains(II) && !II.closest(FW))) || !RI.closest(FW) ? TI : null
      }
      pickContentStart(II, RI, sI) {
        return this.contentReturn = null, this.pickRegionStart(II, rI(II, "y", sI), RI)
      }
      pickReplacedContentStart(II, RI, sI, WI) {
        if (!RI.contains(II)) return null;
        const QI = fW(RI, II),
          TI = sI.filter((II => RI.contains(II) && !QI.contains(II) && !II.closest(FW)));
        return 0 === TI.length ? null : (this.contentReturn = null, this.pickRegionStart(RI, rI(TI[0], "y", WI), TI))
      }
      backToStrip(II, RI, sI) {
        if (II.closest(DW)) return null;
        const WI = Vs(sI);
        for (const QI of sI.querySelectorAll(DW)) {
          if (Number(QI.dataset.padTabs) <= 1 || QI === WI) continue;
          const TI = tW(QI, RI),
            eI = TI ? fW(II, QI).parentElement : null;
          if (TI && eI && eI !== sI && sI.contains(eI)) return this.contentReturn = new WeakRef(II), TI
        }
        return null
      }
      pickRegionStart(II, RI, sI) {
        const WI = CI(RI),
          QI = II => {
            const RI = sI.filter((RI => II.contains(RI) && !RI.closest(DW) && FI(RI.getBoundingClientRect(), WI))),
              QI = VW(RI.map(iW));
            return QI >= 0 ? RI[QI] : null
          };
        for (const TI of (0, yI.k)(II)) {
          const II = QI(TI);
          if (II) return II
        }
        for (const TI of II.querySelectorAll(DW)) {
          const II = tW(TI, sI);
          if (II) return II
        }
        return QI(II)
      }
    }
    const UW = "[data-pad-default-focus], .Dropdown-option.is-selected",
      GW = ".Dropdown-root.is-open > .Dropdown-menu",
      uW = "[data-pad-no-step-in]",
      NW = "[data-pad-tabs]",
      aW = "[data-pad-press-area]",
      oW = II => {
        let RI = II;
        for (let sI = 0; RI && sI <= 4; sI++, RI = RI.parentElement) {
          const sI = RI.querySelector(".CircleInfo");
          if (sI) return RI === II || RI.querySelectorAll(yI.d).length <= 1 ? sI : null;
          if (RI !== II && RI.querySelectorAll(yI.d).length > 1) return null
        }
        return null
      },
      PW = (II, RI, sI) => {
        (0, UI.r)(II, RI, sI);
        const WI = null !== II && void 0 !== II && II.isConnected ? oW(II) : null,
          QI = oW(RI);
        WI !== QI && (0, UI.r)(WI, QI, QI ? (0, UI.C)(QI) : sI, {
          leaveBelow: II,
          enterBelow: RI
        })
      },
      yW = II => II.getBoundingClientRect(),
      hW = (II, RI, sI) => {
        const WI = new Set(sI);
        for (let QI = II; QI; QI = QI === RI ? null : QI.parentElement)
          if (WI.has(QI)) return QI;
        return null
      },
      IQ = (II, RI) => !II.root || II.root === RI || RI.matches(GW) && II.root.contains(RI);
    const RQ = new class {
      constructor() {
        this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new WW, this.tabStripNav = new YW, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepeatKey = null, this.confirmRepeated = !1, this.confirmRepeat = (0, qI.b)(JI.y), this.dpadRepeats = new Map(JI.G.map((II => [II, (0, qI.b)(JI.H)]))), this.stickRepeat = new JI.e((0, qI.b)(JI.hb)), this.lastRefocusCheckMs = -1 / 0, this.enteredLayerAtMs = 0, this.lastFocusedCentre = null, this.lastActivatedKey = null, this.lastActivated = null, this.lastActivatedAtMs = -1 / 0, this.pendingFocus = null, this.tabOpenWait = null, this.retryMove = null, this.scrollRemainder = {
          x: 0,
          y: 0
        }, this.wasActive = !1, this.layerKind = null, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.listeners = new Set, this.dropdownLayers = new WeakMap, this.dropdownLayerCounter = 0
      }
      install() {
        const II = AI.e.register({
            name: "focus",
            isActive: () => (0, zI.k)() && "focus" === dW(),
            onFrame: II => {
              this.onFrame(II)
            },
            onDeactivate: () => {
              this.deactivate()
            },
            wakePressActs: II => (0, AI.h)(II) || II === (0, lI.h)("menuConfirm") && (0, UI.M)((0, zI.b)())
          }),
          RI = (0, QW.i)((II => {
            const RI = (0, QW.o)(II);
            null === II.memoryKey && this.memory.forget(RI), RI === this.layerKey && (this.layerKey = null)
          }));
        let sI = -1 / 0;
        const WI = eI.g.onFrame((II => {
            (0, zI.k)() || II.timestampMs - sI < 100 || (sI = II.timestampMs, cW())
          })),
          QI = II => {
            II.isTrusted && II.target instanceof Element && eI.g.getActivePad() && this.noteChosenStop(II.target)
          };
        return document.addEventListener("click", QI, !0), () => {
          II(), RI(), WI(), document.removeEventListener("click", QI, !0), this.deactivate()
        }
      }
      noteChosenStop(II) {
        var RI, sI;
        const WI = cW();
        if (!WI || !WI.root.contains(II)) return;
        const QI = null !== (RI = null === (sI = II.closest(".Dropdown-root")) || void 0 === sI ? void 0 : sI.querySelector(".Dropdown-control")) && void 0 !== RI ? RI : II,
          TI = hW(QI, WI.root, this.getEnabledCandidates(WI.root));
        if (!TI) return;
        const eI = (0, QW.o)(WI.layer);
        eI === this.layerKey && WI.root === this.layerRoot || this.beginLayer(WI, eI), this.wasActive ? this.setFocus(TI, {
          scroll: !1,
          byUser: !0
        }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = TI, this.lastFocusedCentre = (0, UI.C)(TI), this.rememberFocus(TI), this.notify())
      }
      getFocused() {
        return this.focused
      }
      isActive() {
        return this.wasActive
      }
      onChange(II) {
        return this.listeners.add(II), () => {
          this.listeners.delete(II)
        }
      }
      notify() {
        for (const II of this.listeners) II()
      }
      deactivate() {
        var II;
        if (this.wasActive) {
          this.wasActive = !1, this.layerKind = null, this.confirmPressedOn = null, this.retryMove = null, this.pendingFocus = null;
          for (const II of this.dpadRepeats.values()) II.reset();
          this.stickRepeat.reset(), null !== (II = this.focused) && void 0 !== II && II.isConnected && PW(this.focused, null, (0, UI.C)(this.focused)), this.notify()
        }
      }
      setFocus(II) {
        var RI;
        let {
          scroll: sI = !0,
          byUser: WI = !1
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (WI && (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1), II === this.focused) return;
        const QI = null !== (RI = this.focused) && void 0 !== RI && RI.isConnected ? this.focused : null;
        if (this.focused = II, II) {
          sI && (II.classList.add(nW), II.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: "instant"
          })), WI && ((II, RI) => {
            const sI = RI.closest("[data-pad-friends-column]");
            sI && II && !sI.contains(II) && (Us = new WeakRef(II))
          })(QI, II);
          const RI = (0, UI.C)(II);
          this.lastFocusedCentre = RI, this.movedInLayer && this.rememberFocus(II), PW(QI, II, RI), "false" === II.getAttribute("aria-pressed") && II.closest("[data-pad-select-on-focus]") && (0, UI.d)(II)
        } else QI && PW(QI, null, (0, UI.C)(QI));
        this.notify()
      }
      rememberFocus(II) {
        const RI = this.layerRoot;
        this.layerKey && RI && this.memory.remember(this.layerKey, II, RI, (() => this.getEnabledCandidates(RI)))
      }
      noteCursorActivation(II) {
        const RI = cW();
        if (!RI || !RI.root.contains(II)) return;
        const sI = this.getEnabledCandidates(RI.root),
          WI = new Set(sI);
        let QI = II;
        for (; QI && !WI.has(QI);) QI = QI === RI.root ? null : QI.parentElement;
        if (!(QI instanceof HTMLElement)) return;
        const TI = (0, QW.o)(RI.layer);
        this.memory.enter(TI), this.memory.remember(TI, QI, RI.root, (() => sI))
      }
      notePageEnteredByCursor(II) {
        return this.memory.enter(II)
      }
      recallStop(II, RI) {
        return this.findRemembered(II, RI)
      }
      focusWhenFound(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500,
          sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.pendingFocus = {
          find: II,
          untilMs: performance.now() + RI,
          holdWhile: sI
        }
      }
      getEnabledCandidates(II) {
        return (0, yI.g)(II).filter((II => !(0, yI.z)(II)))
      }
      onFrame(II) {
        var RI;
        const sI = cW();
        if (!sI) return;
        const WI = null !== (RI = this.findOpenDropdown(sI)) && void 0 !== RI ? RI : sI,
          QI = performance.now(),
          TI = (0, QW.o)(WI.layer);
        if (TI !== this.layerKey || WI.root !== this.layerRoot) {
          const RI = this.focused;
          if (null !== this.layerKey && WI.root === this.layerRoot && RI && (0, yI.w)(RI, WI.root)) this.continueLayer(TI, RI), this.wasActive || this.resume(WI.root, QI);
          else {
            const RI = !this.wasActive && !II.wokeDevice,
              eI = "death" === this.layerKind || RI,
              gI = this.enterLayer(WI, TI);
            "popup" !== WI.layer.kind || WI !== sI || gI ? "menu" === WI.layer.kind && eI && "inGame" === MI.b.get("gameState") && !(0, es.h)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = QI + ZW.c) : (this.pressGuardExtends = RI, this.pressGuardUntilMs = QI + (RI ? ZW.c : eI ? 500 : 250))
          }
        } else this.wasActive || this.resume(WI.root, QI);
        if (this.layerKind = WI.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), II.wokeDevice && this.focusPointedStop(WI.root), this.validateFocus(WI, QI), QI < this.pressGuardUntilMs && this.pressGuardExtends && (II.wasPressed((0, lI.h)("menuConfirm")) || II.wasPressed((0, lI.h)("menuBack"))) && (this.pressGuardUntilMs = QI + ZW.c), QI >= this.pressGuardUntilMs && this.handleButtons(II, WI)) return;
        const eI = "hybrid" === SW();
        if (eI && (II => {
            const RI = JW();
            return RI !== xW && (xW = RI, bW.lock()), bW.update(II, (0, cI.g)().moveDeadzone)
          })(II.leftStick)) return gI = this.getHandoff(), kW = qW(gI), wW = JW(), void AI.e.handOffHeldInput();
        var gI;
        this.handleDirections(II, WI, QI, !eI), this.handleScroll(II, WI)
      }
      findOpenDropdown(II) {
        const RI = II.root.querySelector(GW);
        if (!RI || !(0, yI.t)(RI)) return null;
        let sI = this.dropdownLayers.get(RI);
        return sI || (this.dropdownLayerCounter++, sI = {
          id: `dropdown-${this.dropdownLayerCounter}`,
          kind: II.layer.kind,
          getRoot: () => RI,
          close: () => {
            (0, UI.l)(RI)
          },
          memoryKey: null
        }, this.dropdownLayers.set(RI, sI)), {
          layer: sI,
          root: RI,
          order: II.order
        }
      }
      focusPointedStop(II) {
        const RI = (0, zI.b)(),
          sI = RI ? document.elementFromPoint(RI.x, RI.y) : null;
        if (!sI || !II.contains(sI)) return;
        const WI = hW(sI, II, this.getEnabledCandidates(II));
        WI && this.setFocus(WI, {
          scroll: !1,
          byUser: !0
        })
      }
      enterLayer(II, RI) {
        const sI = this.beginLayer(II, RI),
          WI = pW();
        return WI && IQ(WI, II.root) ? (this.takeOver(II.root, WI, this.enteredLayerAtMs), sI) : (this.restoreLayerFocus(II.root, sI), sI)
      }
      beginLayer(II, RI) {
        return this.layerKey = RI, this.layerRoot = II.root, this.lastActivatedKey = null, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoreOnFocusLoss = !1, this.retryMove = null, this.pendingFocus = null, this.confirmPressedOn = null, this.lastRefocusCheckMs = -1 / 0, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.enteredLayerAtMs = performance.now(), this.lastFocusedCentre = null, this.memory.enter(RI)
      }
      restoreLayerFocus(II, RI) {
        const sI = RI && this.layerKey ? this.findRemembered(II, this.layerKey) : null;
        this.restoredFromMemory = null !== sI, this.setFocus(null !== sI && void 0 !== sI ? sI : this.pickInitial(II, {
          waitForContent: !0
        }))
      }
      continueLayer(II, RI) {
        this.layerKey = II;
        const sI = this.memory.enter(II);
        this.restoreOnFocusLoss = sI, this.movedInLayer && !sI && this.rememberFocus(RI)
      }
      resume(II, RI) {
        var sI;
        const WI = pW();
        WI && IQ(WI, II) ? this.takeOver(II, WI, RI) : null !== (sI = this.focused) && void 0 !== sI && sI.isConnected && PW(null, this.focused, (0, UI.C)(this.focused))
      }
      pickPreferred(II) {
        var RI;
        return null !== (RI = this.layerKey ? this.findRemembered(II, this.layerKey) : null) && void 0 !== RI ? RI : this.pickInitial(II, {
          waitForContent: !0
        })
      }
      findRemembered(II, RI) {
        return this.memory.has(RI) ? this.memory.recall(RI, this.getEnabledCandidates(II)) : null
      }
      getHandoff() {
        var II, RI, sI;
        const WI = null !== (II = this.focused) && void 0 !== II && II.isConnected ? this.focused : null,
          QI = null !== (RI = this.layerRoot) && void 0 !== RI && RI.isConnected ? this.layerRoot : null;
        return {
          point: WI ? (0, UI.C)(WI) : null !== (sI = this.lastFocusedCentre) && void 0 !== sI ? sI : this.getLayerStartPoint(QI),
          element: WI,
          direction: null
        }
      }
      getLayerStartPoint(II) {
        if (!II) return {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2
        };
        const RI = this.pickInitial(II, {
          includeDisabled: !0
        });
        return (0, UI.C)(null !== RI && void 0 !== RI ? RI : II)
      }
      takeOver(II, RI, sI) {
        const {
          element: WI,
          direction: QI,
          point: TI
        } = RI, eI = WI instanceof HTMLElement && (0, yI.w)(WI, II) ? WI : null;
        if (!QI) {
          const RI = this.focused;
          return eI ? this.setFocus(eI, {
            scroll: !1,
            byUser: !0
          }) : this.focusNearest(II, TI), void(this.focused && this.focused === RI && this.focused.isConnected && PW(null, this.focused, (0, UI.C)(this.focused)))
        }
        if (this.dpadRepeats.get(QI).update(!0, sI), eI) return this.setFocus(eI, {
          scroll: !1,
          byUser: !0
        }), void this.move(II, QI, sI, !0);
        const gI = this.getEnabledCandidates(II),
          MI = gI.map(yW),
          OI = bs(new DOMRect(TI.x, TI.y, 0, 0), MI, QI),
          lI = OI >= 0 ? OI : vs(TI, MI);
        this.setFocus(lI >= 0 ? gI[lI] : this.pickInitial(II), {
          byUser: !0
        })
      }
      focusNearest(II, RI) {
        const sI = this.getEnabledCandidates(II),
          WI = vs(RI, sI.map(yW));
        this.setFocus(WI >= 0 ? sI[WI] : this.pickInitial(II), {
          byUser: !0
        })
      }
      pickDefault(II) {
        let {
          includeDisabled: RI = !1,
          exclude: sI = null
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const WI = [...II.querySelectorAll(UW)].filter((WI => (null === sI || void 0 === sI || !sI.has(WI)) && (RI ? (0, yI.B)(WI, II) : (0, yI.w)(WI, II)))),
          QI = VW(WI.map(iW));
        return QI >= 0 ? WI[QI] : null
      }
      pickNewAreaStart(II, RI) {
        const sI = [...II.querySelectorAll(aW)].filter(yI.t);
        for (const WI of [...(0, yI.k)(II), ...sI]) {
          if (RI.has(WI)) continue;
          const II = this.getEnabledCandidates(WI),
            sI = VW(II.map(iW));
          if (sI >= 0) return II[sI]
        }
        return null
      }
      pickInitial(II) {
        let {
          includeDisabled: RI = !1,
          waitForContent: sI = !1,
          enteredAtMs: WI = this.enteredLayerAtMs
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const QI = this.pickDefault(II, {
          includeDisabled: RI
        });
        if (QI) return QI;
        const TI = II => RI ? (0, yI.g)(II) : this.getEnabledCandidates(II);
        let eI = [];
        for (const cI of (0, yI.k)(II))
          if (eI = TI(cI), eI.length > 0) break;
        if (0 === eI.length) {
          if (sI && performance.now() - WI < 1e4 && (0, yI.q)(II)) return null;
          eI = TI(II)
        }
        const gI = eI.map(yW),
          MI = CI(null),
          OI = eI.filter(((II, RI) => FI(gI[RI], MI))),
          lI = OI.length > 0 ? OI : eI,
          AI = VW(lI.map(iW));
        return AI >= 0 ? lI[AI] : null
      }
      validateFocus(II, RI) {
        if (this.pendingFocus) {
          var sI, WI;
          const QI = this.pendingFocus.find();
          if (QI && (0, yI.w)(QI, II.root)) return this.pendingFocus = null, void this.setFocus(QI, {
            byUser: !0
          });
          RI > this.pendingFocus.untilMs && (null === (sI = (WI = this.pendingFocus).holdWhile) || void 0 === sI || !sI.call(WI)) && (this.pendingFocus = null)
        }
        const QI = this.focused,
          TI = !!QI && (0, yI.w)(QI, II.root);
        if (!(!TI && QI && QI === this.lastActivated && RI - this.lastActivatedAtMs < 5e3 && II.root.contains(QI) && (0, yI.t)(QI) && (0, yI.z)(QI))) {
          if (!TI && this.restoreOnFocusLoss && this.layerKey) return this.restoreOnFocusLoss = !1, this.movedInLayer = !1, this.scrolledInLayer = !1, this.enteredLayerAtMs = RI, void this.restoreLayerFocus(II.root, !0);
          if ((!TI || !this.movedInLayer && !this.scrolledInLayer) && !(RI - this.lastRefocusCheckMs < (TI ? 200 : 50)))
            if (this.lastRefocusCheckMs = RI, TI) {
              const sI = RI - this.enteredLayerAtMs < 15e3 ? this.pickPreferred(II.root) : null,
                WI = null !== sI && void 0 !== sI ? sI : this.restoredFromMemory ? null : this.pickDefault(II.root);
              WI && WI !== QI && this.setFocus(WI)
            } else {
              if (this.lastFocusedCentre && this.movedInLayer) {
                const RI = this.pendingFocus;
                return this.focusNearest(II.root, this.lastFocusedCentre), void(this.pendingFocus = RI)
              }
              this.setFocus(this.pickPreferred(II.root))
            }
        }
      }
      handleButtons(II, RI) {
        if (II.wasPressed((0, lI.h)("menuToggleCursor"))) return HW(this.getHandoff()), !0;
        if (II.wasPressed((0, lI.h)("menuBack"))) {
          const II = (0, UI.l)(RI.root);
          return II ? this.setFocus(II, {
            byUser: !0
          }) : Gs(this, RI.root) || ((0, UI.h)(RI.root) ? this.returnToOpener(RI.root) : this.backToStrip(RI.root) || zW()), !0
        }
        const sI = (0, lI.h)("menuConfirm");
        var WI, QI;
        II.wasPressed(sI) && (this.confirmPressedOn = this.focused, this.confirmRepeatKey = null !== (WI = null === (QI = this.focused) || void 0 === QI ? void 0 : QI.getAttribute("data-pad-repeat")) && void 0 !== WI ? WI : null, this.confirmRepeated = II.wokeDevice, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now()));
        if (II.wasReleased(sI)) {
          const II = this.confirmPressedOn;
          if (this.confirmPressedOn = null, II && !this.confirmRepeated && II === this.focused && II.isConnected && !(0, yI.z)(II)) {
            const sI = II.matches("[data-pad-tab]") ? II.closest(NW) : null;
            sI ? this.enterTab(II, sI, RI.root, performance.now()) : this.activate(II)
          }
          return !0
        }
        return this.repeatConfirm(II, sI), RW(this, II, RI)
      }
      repeatConfirm(II, RI) {
        const sI = this.confirmPressedOn;
        sI && null !== this.confirmRepeatKey && II.isHeld(RI) && (sI === this.focused && sI.isConnected && !(0, yI.z)(sI) && sI.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? sI.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.confirmRepeated = !0, this.activate(sI)) : this.confirmRepeatKey = null)
      }
      backToStrip(II) {
        const RI = this.focused;
        if (!(0, cI.g)().menuBackToCategories) return !1;
        const sI = null !== RI && void 0 !== RI && RI.isConnected ? this.tabStripNav.backToStrip(RI, this.getEnabledCandidates(II), II) : null;
        return sI && this.setFocus(sI, {
          byUser: !0
        }), null !== sI
      }
      returnToOpener(II) {
        const RI = this.lastActivatedKey;
        RI && (this.lastActivatedKey = null, this.focusWhenFound((() => {
          var sI;
          return null !== (sI = this.getEnabledCandidates(II).find((II => (0, UI.E)(II) === RI))) && void 0 !== sI ? sI : null
        })))
      }
      activate(II) {
        var RI;
        if ((0, LW.d)(II) || (0, UI.I)(II)) return;
        this.lastActivatedKey = null !== (RI = (0, UI.E)(II)) && void 0 !== RI ? RI : this.lastActivatedKey, this.lastActivated = II, this.lastActivatedAtMs = performance.now(), this.rememberFocus(II);
        const sI = this.layerRoot;
        if (sI) {
          const RI = new Set(sI.querySelectorAll(UW)),
            WI = new Set(sI.querySelectorAll(`[data-pad-initial-area], ${aW}`)),
            QI = this.lastActivatedAtMs;
          this.focusWhenFound((() => {
            var QI;
            return (0, yI.w)(II, sI) ? null : null !== (QI = this.pickDefault(sI, {
              exclude: RI
            })) && void 0 !== QI ? QI : this.pickNewAreaStart(sI, WI)
          }), 5e3, (() => II.isConnected && (0, yI.z)(II) && performance.now() - QI < 6e4))
        }(0, UI.d)(II), (0, UI.i)(II)
      }
      handleDirections(II, RI, sI, WI) {
        const QI = Ls(RI.layer.kind) ? (0, lI.h)("chat") : null;
        for (const gI of JI.G) {
          this.dpadRepeats.get(gI).update(II.isHeld(gI), sI) && (gI !== QI || II.wasPressed(gI)) && this.move(RI.root, gI, sI, !0)
        }
        const TI = WI ? (0, JI.o)(II.leftStick, (0, cI.g)().moveDeadzone) : {
            x: 0,
            y: 0
          },
          eI = this.stickRepeat.update((0, JI.kb)(TI), sI);
        if (eI && this.move(RI.root, eI, sI, !0), this.retryMove && sI >= this.retryMove.atMs) {
          const {
            direction: II
          } = this.retryMove;
          this.retryMove = null, this.move(RI.root, II, sI, !1)
        }
      }
      move(II, RI, sI, WI) {
        var QI;
        let TI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.pendingFocus && this.pendingFocus === (null === (QI = this.tabOpenWait) || void 0 === QI ? void 0 : QI.wait) && RI === this.tabOpenWait.direction) return;
        this.pendingFocus = null;
        const eI = this.focused;
        if (!eI || !eI.isConnected) {
          const RI = this.pickInitial(II);
          return void(RI && this.setFocus(RI, {
            byUser: !0
          }))
        }
        const gI = "Left" === RI || "Right" === RI,
          MI = gI ? (0, LW.d)(eI) : null;
        if (MI) return void MI.adjust("Left" === RI ? -1 : 1);
        const OI = II => null !== II.closest("[data-pad-friends-column]"),
          lI = OI(eI),
          AI = yW(eI),
          cI = gI || eI.closest(NW) ? null : (II => {
            const RI = new Map;
            return sI => {
              const WI = sI.closest(NW);
              if (!WI) return !1;
              let QI = RI.get(WI);
              if (void 0 === QI) {
                const sI = yW(WI);
                QI = ks(II, sI) && (sI.right <= II.left || sI.left >= II.right), RI.set(WI, QI)
              }
              return QI
            }
          })(AI),
          zI = null !== eI.closest(uW),
          JI = this.getEnabledCandidates(II).filter((II => II !== eI && (gI || OI(II) === lI) && !(null !== cI && void 0 !== cI && cI(II)) && (zI || !II.closest(uW)))),
          qI = JI.map(yW),
          XI = rI(eI, "y", II),
          wI = CI(XI);
        if (!TI && !FI(AI, wI)) {
          const II = JI.filter(((II, RI) => FI(qI[RI], wI)));
          if (II.length > 0) {
            const RI = {
              x: wI.left + wI.width / 2,
              y: wI.top + wI.height / 2
            };
            return void this.setFocus(II[vs(RI, II.map(yW))], {
              byUser: !0
            })
          }
        }
        const EI = gI ? ((II, RI, sI) => {
            const WI = yW(II),
              QI = II.closest(NW),
              TI = QI ? yW(QI) : null;
            return RI.map(((RI, eI) => {
              const gI = sI[eI];
              if (gI.bottom > WI.top && gI.top < WI.bottom) return !0;
              const MI = RI.closest(NW);
              if (QI && TI) return MI !== QI && (null !== MI || gI.bottom <= TI.top || gI.top >= TI.bottom);
              if (MI) return !ks(WI, yW(MI));
              let OI = II;
              for (let sI = II.parentElement; sI && !sI.contains(RI); sI = sI.parentElement) OI = sI;
              const lI = yW(OI);
              return gI.right > lI.left && gI.left < lI.right
            }))
          })(eI, JI, qI) : void 0,
          kI = gI && !eI.closest(NW) ? (II => II.map((II => !II.closest(FW))))(JI) : void 0,
          bI = ((II, RI) => {
            const sI = [];
            for (let QI = II; QI; QI = QI.parentElement) sI.push(QI);
            const WI = new Map;
            return sI.forEach(((II, RI) => {
              WI.set(II, sI.length - 1 - RI)
            })), RI.map((II => {
              for (let RI = II; RI; RI = RI.parentElement) {
                const II = WI.get(RI);
                if (void 0 !== II) return II
              }
              return -1
            }))
          })(eI, JI),
          xI = gI ? "x" : "y",
          SI = rI(eI, xI, II);
        let HI = bs(AI, qI, RI, bI, EI, kI);
        if (HI >= 0 && SI && !SI.contains(JI[HI])) {
          const II = JI.flatMap(((II, RI) => SI.contains(II) ? [RI] : [])),
            sI = RI => RI && II.map((II => RI[II])),
            WI = bs(AI, II.map((II => qI[II])), RI, II.map((II => bI[II])), sI(EI), sI(kI));
          HI = WI >= 0 ? II[WI] : HI
        }
        if (HI >= 0) return void this.moveTo(eI, JI[HI], JI, II, RI, TI);
        if (!WI) return;
        const pI = "Right" === RI || "Down" === RI ? 1 : -1;
        if (SI && ZI(SI, xI, pI)) {
          const II = "y" === xI ? SI.clientHeight : SI.clientWidth;
          LI(SI, xI, pI * II * .5), this.retryMove = {
            direction: RI,
            atMs: sI + 80
          }
        }
      }
      moveTo(II, RI, sI, WI, QI, TI) {
        const eI = this.tabStripNav.findTabContent(II, RI, sI);
        eI && "true" !== II.dataset.padSelected ? this.openTab(II, eI, WI, QI) : TI && !eI || this.setFocus(this.tabStripNav.redirect(II, RI, sI, WI), {
          byUser: !0
        })
      }
      openTab(II, RI, sI, WI) {
        const QI = RI.parentElement;
        (0, UI.d)(II), this.focusWhenFound((() => "true" !== II.dataset.padSelected ? null : RI.isConnected ? this.tabStripNav.pickContentStart(RI, this.getEnabledCandidates(sI), sI) : QI ? this.tabStripNav.pickReplacedContentStart(II, QI, this.getEnabledCandidates(sI), sI) : null), 3e3), this.tabOpenWait = {
          wait: this.pendingFocus,
          direction: WI
        }
      }
      enterTab(II, RI, sI, WI) {
        this.move(sI, (II => {
          const RI = [...II.querySelectorAll(BW)].filter((RI => RI.closest(DW) === II));
          if (RI.length >= 2) {
            const II = RI[0].getBoundingClientRect(),
              sI = RI[1].getBoundingClientRect();
            return Math.abs(sI.top - II.top) > Math.abs(sI.left - II.left) ? "Right" : "Down"
          }
          const sI = II.getBoundingClientRect();
          return sI.height > sI.width ? "Right" : "Down"
        })(RI), WI, !1, !0), this.focused !== II || this.pendingFocus || this.activate(II)
      }
      handleScroll(II, RI) {
        const sI = (0, JI.o)(II.rightStick, .2);
        if (0 === sI.x && 0 === sI.y) return void(this.scrollRemainder = {
          x: 0,
          y: 0
        });
        const WI = II.dtMs / 1e3;
        for (const TI of ["x", "y"]) {
          var QI;
          const II = sI[TI];
          if (0 === II) continue;
          const eI = null !== (QI = rI(this.focused, TI, RI.root)) && void 0 !== QI ? QI : jI(RI.root, TI);
          if (!eI) continue;
          const gI = Math.sign(II) * II * II * 1500 * WI + this.scrollRemainder[TI],
            MI = Math.trunc(gI);
          this.scrollRemainder[TI] = gI - MI, 0 !== MI && (LI(eI, TI, MI), this.scrolledInLayer = !0)
        }
      }
    };
    var sQ = sI(10224);
    var WQ = sI(10726);
    const QQ = {
        duration: 80,
        strongMagnitude: .2,
        weakMagnitude: .2,
        needsPadInUse: !1
      },
      TQ = {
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
          ...QQ,
          minIntervalMs: 1e3
        },
        preview: {
          ...QQ,
          minIntervalMs: 0
        }
      };
    const eQ = new class {
        constructor(II) {
          this.deps = II, this.lastPlayedMs = {}, this.loggedFailure = !1, this.logFailure = II => {
            this.loggedFailure || (this.loggedFailure = !0, console.warn("Controller vibration failed; further failures are not logged.", II))
          }
        }
        play(II, RI) {
          const sI = TQ[II];
          if (!this.deps.isVibrationOn() || sI.needsPadInUse && !this.deps.isPadInUse()) return !1;
          const WI = this.lastPlayedMs[II];
          if (void 0 !== WI && RI - WI < sI.minIntervalMs) return !1;
          const QI = this.deps.getActuator();
          if (!QI) return !1;
          this.lastPlayedMs[II] = RI;
          const {
            duration: TI,
            strongMagnitude: eI,
            weakMagnitude: gI
          } = sI;
          try {
            QI.playEffect("dual-rumble", {
              duration: TI,
              strongMagnitude: eI,
              weakMagnitude: gI
            }).catch(this.logFailure)
          } catch (MI) {
            this.logFailure(MI)
          }
          return !0
        }
      }({
        getActuator: () => (II => {
          const RI = null === II || void 0 === II ? void 0 : II.vibrationActuator;
          return "function" === typeof(null === RI || void 0 === RI ? void 0 : RI.playEffect) ? RI : null
        })(eI.g.getActiveGamepad()),
        isVibrationOn: () => (0, cI.g)().vibration,
        isPadInUse: zI.k
      }),
      gQ = II => {
        eQ.play(II, performance.now())
      };
    var MQ = sI(10231),
      OQ = sI(4653),
      lQ = sI(138),
      AQ = sI(43),
      cQ = sI(795);
    class zQ {
      constructor(II) {
        this.deps = II
      }
      check() {
        let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const RI = this.deps.isPadActive() ? this.deps.getPadFamily() : null;
        if (!RI) return "skipped";
        const sI = II ? this.deps.getVisitId() : this.deps.peekVisitId();
        return null === sI || this.deps.readReportedVisitId() === sI ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(sI), this.deps.cA(RI, this.deps.getInputType()), "reported") : "notReady"
      }
    }
    const JQ = "controllerUsageReportedVisit";
    var qQ = sI(1703),
      XQ = sI(2200),
      wQ = sI(777),
      EQ = sI(1825),
      kQ = sI(1525);
    const bQ = II => ({
        translationKey: `controller:${II}`
      }),
      xQ = {
        A: "A",
        B: "B",
        X: "X",
        Y: "Y",
        LB: "LB",
        RB: "RB",
        LT: "LT",
        RT: "RT",
        View: bQ("padButtonView"),
        Menu: bQ("padButtonMenu"),
        LS: "L3",
        RS: "R3",
        Up: bQ("padButtonDpadUp"),
        Down: bQ("padButtonDpadDown"),
        Left: bQ("padButtonDpadLeft"),
        Right: bQ("padButtonDpadRight"),
        Home: bQ("padButtonHome"),
        LeftStick: bQ("padButtonLeftStick"),
        RightStick: bQ("padButtonRightStick")
      },
      SQ = {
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
          View: bQ("padButtonCreate"),
          Menu: bQ("padButtonOptions")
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
      HQ = (II, RI) => {
        var sI;
        const WI = null !== (sI = SQ[II][RI]) && void 0 !== sI ? sI : xQ[RI];
        return "string" === typeof WI ? WI : (0, QI.B)(kQ.e.get().getCurrentLanguageCode(), WI.translationKey)
      },
      pQ = II => {
        let {
          glyph: RI,
          family: sI,
          className: WI
        } = II;
        const QI = (0, zI.B)(),
          TI = null !== sI && void 0 !== sI ? sI : QI,
          eI = (0, MQ.i)(TI, RI);
        return (0, DI.jsx)("span", {
          className: VI()("ControllerGlyph", WI),
          role: "img",
          "aria-label": HQ(TI, RI),
          style: {
            "--pad-glyph-mask": `url(${eI})`,
            "--pad-glyph-aspect": (0, MQ.e)(TI, RI)
          }
        })
      };
    var vQ = sI(2405);
    const KQ = II => {
      let {
        action: RI
      } = II;
      const {
        t: sI
      } = (0, QI.H)();
      switch (RI.kind) {
        case "reload":
          return (0, DI.jsx)("span", {
            children: sI("controller:gameplayReload")
          });
        case "specialAction":
          return null;
        case "customButton":
          return (0, DI.jsx)(vQ.c, {
            text: RI.description ? [{
              icon: RI.icon
            }, ` ${RI.description}`] : [{
              icon: RI.icon
            }]
          });
        case "touchButton":
          return (0, DI.jsx)(vQ.c, {
            text: RI.label
          })
      }
    };
    var rQ = sI(10735);
    const dQ = II => {
      let {
        hold: RI
      } = II;
      return (0, DI.jsx)("div", {
        className: "DropStackFillTrack",
        style: {
          "--pad-drop-stack-hold": `${RI.holdMs}ms`
        },
        children: (0, DI.jsx)("div", {
          className: "DropStackFillBar"
        })
      }, RI.id)
    };
    var jQ = sI(10770),
      nQ = sI(10774),
      ZQ = sI(10780),
      LQ = sI(10761);
    const CQ = () => {
        const {
          gameState: II
        } = (0, MI.n)(["gameState"]), RI = (0, zI.A)(), [WI, QI] = (0, iI.useState)(!1), [TI, eI] = (0, iI.useState)(!1);
        return (0, iI.useEffect)((() => {
          "inGame" === II && QI(!0)
        }), [II]), (0, iI.useEffect)((() => {
          if (!WI) return;
          let II = null,
            RI = !1;
          return (wQ.H ? Promise.all([sI.e(92), sI.e(116), sI.e(334), sI.e(335), sI.e(285), sI.e(226), sI.e(115)]).then((() => sI(44175))).then((II => II.startWasmPadGameplay)) : Promise.all([sI.e(92), sI.e(292), sI.e(291), sI.e(123), sI.e(96), sI.e(93), sI.e(97), sI.e(94), sI.e(95), sI.e(219), sI.e(288), sI.e(99), sI.e(116), sI.e(281), sI.e(142), sI.e(122), sI.e(294), sI.e(224), sI.e(140), sI.e(113), sI.e(98), sI.e(188), sI.e(189), sI.e(285), sI.e(223)]).then((() => sI(44277))).then((II => II.startPadGameplay))).then((sI => {
            RI || (II = sI())
          })).catch((II => {
            console.error("Pad gameplay failed to load", II), RI || eI(!0)
          })), () => {
            var sI;
            RI = !0, null === (sI = II) || void 0 === sI || sI()
          }
        }), [WI]), (0, iI.useEffect)((() => {
          TI && RI && (eI(!1), qQ.NotificationProvider.showPromptPopup({
            title: "controller:gameplayLoadFailedTitle",
            subtitle: "controller:gameplayLoadFailedSubtitle",
            confirmText: "settingsMenu:reloadPagePopupConfirm",
            confirmTooltip: "",
            cancelText: "general:cancel",
            cancelTooltip: ""
          }).getResult().then((II => {
            !0 === II && (0, XQ.reloadBloxd)()
          })))
        }), [TI, RI]), (0, DI.jsxs)(DI.Fragment, {
          children: [(0, DI.jsx)(FQ, {}), (0, DI.jsx)(iQ, {}), (0, DI.jsx)(mQ, {})]
        })
      },
      FQ = () => {
        const {
          t: II
        } = (0, QI.H)(), RI = (0, zI.A)(), {
          gameState: sI,
          isUiHidden: WI
        } = (0, MI.n)(["gameState", "isUiHidden"]), {
          hideButtonHints: TI
        } = (0, cI.r)(), eI = (0, rQ.i)(), gI = (0, rQ.k)(), [OI, AI] = (0, iI.useState)(ZQ.b);
        return (0, EQ.g)(LQ.t, AI), !RI || TI || WI || "inGame" !== sI || !eI && !OI ? null : (0, DI.jsxs)("div", {
          className: "PadActionHint SmallTextBold",
          children: [eI && (0, DI.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, DI.jsx)(pQ, {
              glyph: (0, lI.h)("actionButton")
            }), (0, DI.jsx)(KQ, {
              action: eI
            }), gI && (0, DI.jsx)("span", {
              className: "PadActionHintMore",
              children: II("controller:gameplayActionWheelHint")
            })]
          }), OI && (0, DI.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, DI.jsx)(pQ, {
              glyph: (0, lI.h)("pickBlock")
            }), (0, DI.jsx)("span", {
              children: II("controller:gameplayPickBlock")
            })]
          })]
        })
      },
      iQ = () => {
        const {
          t: II
        } = (0, QI.H)(), RI = (0, zI.A)(), {
          gameState: sI,
          isUiHidden: WI
        } = (0, MI.n)(["gameState", "isUiHidden"]), [TI, eI] = (0, iI.useState)(jQ.d);
        return (0, EQ.g)(LQ.q, eI), RI && !WI && "inGame" === sI && TI ? (0, DI.jsxs)("div", {
          className: "PadDropStackFill SmallTextBold",
          children: [(0, DI.jsx)("span", {
            children: II("controller:gameplayDropStack")
          }), (0, DI.jsx)(dQ, {
            hold: TI
          })]
        }) : null
      },
      mQ = () => {
        const {
          t: II
        } = (0, QI.H)(), RI = (0, zI.A)(), {
          gameState: sI,
          isUiHidden: WI
        } = (0, MI.n)(["gameState", "isUiHidden"]), {
          hideButtonHints: TI
        } = (0, cI.r)(), [eI, gI] = (0, iI.useState)(nQ.d);
        return (0, EQ.g)(LQ.m, gI), RI && !WI && "inGame" === sI && eI ? (0, DI.jsxs)("div", {
          className: "PadAttackLatchedHint SmallTextBold",
          children: [!TI && (0, DI.jsx)(pQ, {
            glyph: (0, lI.h)("attack")
          }), (0, DI.jsx)("span", {
            children: II("controller:gameplayAttackLatched")
          })]
        }) : null
      };
    var VQ = sI(10789),
      DQ = sI(2473),
      BQ = sI(3850),
      tQ = sI(10213);
    const fQ = II => II && !(0, VQ.d)(DQ.c.get("shopInfo")),
      YQ = () => {
        const II = "inGame" === (0, MI.n)(["gameState"]).gameState;
        return (0, BQ.e)("shopInfo", (() => {
          (0, tQ.g)(fQ(II))
        })), (0, iI.useEffect)((() => {
          (0, tQ.g)(fQ(II))
        }), [II]), null
      },
      UQ = () => {
        const {
          t: II
        } = (0, QI.H)(), {
          hideButtonHints: RI
        } = (0, cI.r)();
        (0, zI.B)();
        const sI = (0, VR.j)();
        return (0, iI.useEffect)((() => (() => {
          const II = AI.e.register({
              name: "inventory",
              isActive: Qs.isActive,
              onFrame: Qs.onFrame,
              onDeactivate: Qs.onDeactivate,
              wakePressActs: Qs.wakePressActs
            }),
            RI = II => {
              Qs.noteRealPointer(II), Qs.shouldBlockRealPointer(II) && II.stopPropagation()
            };
          for (const eI of Ts) window.addEventListener(eI, RI, !0);
          const sI = (0, PI.h)((() => {
              "inventory" !== AI.e.getActiveConsumerName() && Qs.forgetSurface()
            })),
            WI = II => {
              const RI = II.target;
              (0, zI.k)() && (0, NI.g)(RI) && RI.closest(xR) && (0, PI.e)() && (0, PI.n)(RI)
            };
          document.addEventListener("focusout", WI, !0);
          const {
            invalidate: QI,
            onScroll: TI
          } = Qs.targets;
          return document.addEventListener("scroll", TI, !0), window.addEventListener("resize", QI), () => {
            II(), sI();
            for (const II of Ts) window.removeEventListener(II, RI, !0);
            document.removeEventListener("scroll", TI, !0), document.removeEventListener("focusout", WI, !0), window.removeEventListener("resize", QI), Qs.targets.disconnect()
          }
        })()), []), (0, DI.jsxs)(DI.Fragment, {
          children: [(0, DI.jsx)(YI, {
            placer: Qs.ring,
            className: "InventorySlotCursorRing"
          }), sI.showing && !RI && (0, DI.jsx)("div", {
            className: "InventorySlotCursorHints SmallTextBold",
            children: oI(sI).map((RI => {
              let {
                actions: WI,
                labelKey: QI
              } = RI;
              return (0, DI.jsxs)("div", {
                className: "InventorySlotCursorHint",
                children: [WI.map((II => (0, DI.jsx)(pQ, {
                  glyph: (0, lI.h)(II)
                }, II))), (0, DI.jsx)("span", {
                  children: II(`controller:${QI}`)
                }), "inventoryDrop" === QI && sI.dropStackHold && (0, DI.jsx)(dQ, {
                  hold: sI.dropStackHold
                })]
              }, QI)
            }))
          })]
        })
      },
      GQ = [{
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
      uQ = II => Array.from(II).map((II => ({
        type: "char",
        char: II,
        width: 1
      }))),
      NQ = function(II) {
        return {
          type: "command",
          command: II,
          width: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1
        }
      },
      aQ = [NQ("page", 2), NQ("otherPage"), NQ("caretLeft"), NQ("space", 3), NQ("caretRight"), NQ("close", 1.5), NQ("submit", 1.5)],
      oQ = [NQ("page", 2), NQ("otherPage"), NQ("caretLeft"), NQ("space", 2), NQ("caretRight"), NQ("newline"), NQ("close", 1.5), NQ("submit", 1.5)],
      PQ = [
        [...uQ("1234567890"), NQ("backspace")], uQ("qwertyuiop/"), uQ("asdfghjkl'?"), [NQ("shift", 2), ...uQ("zxcvbnm,.")]
      ],
      yQ = [
        [...uQ("1234567890"), NQ("backspace")], uQ("!@#$%^&*()/"), uQ('-_=+[]{};:"'), uQ("~`|\\<>'\u20ac\xa3,.")
      ],
      hQ = {
        letters: PQ,
        accents: [
          [...uQ("1234567890"), NQ("backspace")], uQ("\xe1\xe9\xed\xf3\xfa\xe0\xe8\xec\xf2\xf9\xf1"), uQ("\xe2\xea\xee\xf4\xfb\xe4\xeb\xef\xf6\xfc\xe7"), [NQ("shift", 2), ...uQ("\xe3\xf5\xdf\u0153\u011f\u015f\u0131\xbf\xa1")]
        ],
        symbols: yQ
      },
      IT = new Set(["de", "es", "fr", "it", "nl", "pt", "pt-BR", "tr", "vi"]),
      RT = (II, RI) => "letters" === II ? RI ? {
        page: "accents",
        otherPage: "symbols"
      } : {
        page: "symbols",
        otherPage: "accents"
      } : {
        page: "letters",
        otherPage: "accents" === II ? "symbols" : "accents"
      },
      sT = function(II, RI) {
        const sI = ((II, RI) => [...hQ[II], RI ? oQ : aQ])(II, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
        if (0 === RI) return sI;
        const WI = Math.min(2, WT(sI[0]) / RI);
        return [Array.from({
          length: RI
        }, ((II, RI) => ({
          type: "phrase",
          phraseIndex: RI,
          width: WI
        }))), ...sI]
      },
      WT = II => II.reduce(((II, RI) => II + RI.width), 0),
      QT = II => Math.max(...II.map(WT)),
      TT = (II, RI) => {
        const sI = II[RI.row];
        let WI = (QT(II) - WT(sI)) / 2;
        for (let QI = 0; QI < RI.col; QI++) WI += sI[QI].width;
        return WI + sI[RI.col].width / 2
      },
      eT = (II, RI, sI) => {
        let WI = 0,
          QI = 1 / 0;
        for (let TI = 0; TI < II[RI].length; TI++) {
          const eI = Math.abs(TT(II, {
            row: RI,
            col: TI
          }) - sI);
          eI < QI - 1e-9 && (WI = TI, QI = eI)
        }
        return WI
      },
      gT = (II, RI) => {
        const sI = Math.max(0, Math.min(II.length - 1, RI.row));
        return {
          row: sI,
          col: Math.max(0, Math.min(II[sI].length - 1, RI.col))
        }
      },
      MT = (II, RI, sI) => "once" === II && RI - sI <= 400 ? "caps" : "off" === II ? "once" : "off",
      OT = (II, RI) => "once" === II && (II => II.toLowerCase() !== II.toUpperCase())(RI) ? "off" : II,
      lT = (II, RI, sI) => {
        if ("symbols" === RI || "off" === sI) return II;
        const WI = II.toUpperCase();
        return 1 === WI.length ? WI : II
      };
    var AT = sI(10652),
      cT = sI(10799);
    const zT = {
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
      JT = ["HO", "nameTag"],
      qT = II => {
        const RI = II.target instanceof HTMLTextAreaElement && !JT.includes(II.kind);
        return sT(II.page, "chat" === II.kind ? cT.d.length : 0, RI)
      },
      XT = II => {
        const RI = II.getBoundingClientRect(),
          sI = window.innerHeight,
          WI = RI.top + RI.height / 2 < sI / 2 ? "bottom" : "top",
          QI = "bottom" === WI ? sI - RI.bottom - 6 : RI.top - 6;
        return {
          placement: WI,
          maxHeightPx: Math.min(.46 * sI, Math.max(.3 * sI, QI))
        }
      },
      wT = II => {
        (0, ds.k)(II) ? (0, ds.c)().close(): (RQ.noteChosenStop(II), II.blur())
      };
    class ET {
      constructor(II) {
        this.host = II, this.lastShiftPressMs = -1 / 0, this.phraseTexts = [], this.phrasesFill = !1
      }
      setPhraseRow(II, RI) {
        this.phraseTexts = II, this.phrasesFill = RI
      }
      pressKey(II) {
        const RI = this.host.getState(),
          sI = qT(RI),
          WI = sI[II.row][II.col];
        this.host.setState({
          ...RI,
          focus: II,
          preferredX: TT(sI, II)
        }), "char" === WI.type ? this.typeChar(WI.char) : "command" === WI.type ? this.runCommand(WI.command) : this.sendPhrase(WI.phraseIndex)
      }
      runCommand(II) {
        const RI = this.host.getState();
        switch (II) {
          case "backspace":
            (0, NI.b)(RI.target);
            break;
          case "space":
            (0, NI.f)(RI.target, " ");
            break;
          case "newline":
            (0, NI.f)(RI.target, "\n");
            break;
          case "caretLeft":
            (0, NI.k)(RI.target, -1);
            break;
          case "caretRight":
            (0, NI.k)(RI.target, 1);
            break;
          case "shift": {
            const II = performance.now();
            this.host.setState({
              ...RI,
              shift: MT(RI.shift, II, this.lastShiftPressMs)
            }), this.lastShiftPressMs = II;
            break
          }
          case "page":
          case "otherPage": {
            const sI = RT(RI.page, RI.accentsFirst)[II];
            this.host.setState({
              ...RI,
              page: sI,
              focus: gT(qT({
                ...RI,
                page: sI
              }), RI.focus)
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
            (0, ds.k)(RI.target) && (0, ds.c)().selectNextChannel()
        }
      }
      submit() {
        var II, RI;
        const {
          target: sI
        } = this.host.getState();
        this.host.hide(), (0, ds.k)(sI) ? (0, ds.c)().submit() : (RQ.noteChosenStop(sI), null === (II = (RI = (0, ds.g)(sI)).submit) || void 0 === II || II.call(RI), document.activeElement === sI && sI.blur())
      }
      close() {
        const {
          target: II
        } = this.host.getState();
        this.host.hide(), wT(II)
      }
      typeChar(II) {
        const {
          target: RI,
          page: sI,
          shift: WI
        } = this.host.getState();
        (0, NI.f)(RI, lT(II, sI, WI)), this.host.setState({
          ...this.host.getState(),
          shift: OT(WI, II)
        })
      }
      sendPhrase(II) {
        if (this.phrasesFill) {
          const {
            target: RI
          } = this.host.getState(), sI = this.phraseTexts[II];
          sI && (RI.setSelectionRange(0, RI.value.length), (0, NI.f)(RI, sI))
        } else cT.e.claim(performance.now()) && (this.host.hide(), (0, ds.c)().sendLine(this.phraseTexts[II]))
      }
    }
    var kT = sI(10673);
    const bT = {
        initialDelayMs: 380,
        intervalMs: 85
      },
      xT = {
        initialDelayMs: 400,
        intervalMs: 55
      };
    class ST {
      constructor(II, RI) {
        this.host = II, this.editor = RI, this.lastDirection = null, this.navRepeat = new JI.e((0, qI.b)(bT)), this.commandRepeats = new Map(GQ.filter((II => {
          let {
            repeats: RI
          } = II;
          return RI
        })).map((II => {
          let {
            command: RI
          } = II;
          return [RI, (0, qI.b)(xT)]
        })))
      }
      reset() {
        this.navRepeat.reset();
        for (const II of this.commandRepeats.values()) II.reset()
      }
      onVisibleFrame(II) {
        const RI = performance.now();
        for (const {
            command: QI,
            action: TI
          }
          of GQ) {
          const sI = (0, lI.h)(TI),
            WI = this.commandRepeats.get(QI);
          if ((WI ? WI.update(II.isHeld(sI), RI) : II.wasPressed(sI)) && (this.editor.runCommand(QI), !this.host.getState().visible)) return
        }
        if (II.wasPressed((0, lI.h)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
        const sI = this.readNavDirection(II);
        this.lastDirection = sI;
        const WI = this.navRepeat.update(sI, RI);
        WI && this.navigate(WI)
      }
      onHiddenFrame(II, RI) {
        var sI;
        if (II.wasPressed((0, lI.h)("keyboardClose"))) return void wT(RI);
        const WI = (0, lI.h)("keyboardType");
        if (II.wasPressed(WI)) return AI.e.consumeButton(WI), void this.host.open(RI);
        const QI = this.readNavDirection(II),
          TI = null !== QI && QI !== this.lastDirection;
        if (this.lastDirection = QI, !TI || (0, ds.k)(RI)) return;
        const eI = (null === (sI = cW()) || void 0 === sI ? void 0 : sI.root.contains(RI)) || null !== RI.closest(".EntireInventoryWrapper");
        wT(RI), eI && AI.e.handOffHeldInput()
      }
      navigate(II) {
        const RI = this.host.getState();
        if ("Up" === II && 0 === RI.focus.row && "chat" === RI.kind) return (0, ds.c)().stepHistory(), void this.host.setState({
          ...RI
        });
        const sI = ((II, RI, sI, WI) => {
          if ("Left" === sI || "Right" === sI) {
            const WI = II[RI.row].length,
              QI = (RI.col + ("Right" === sI ? 1 : -1) + WI) % WI,
              TI = {
                row: RI.row,
                col: QI
              };
            return {
              pos: TI,
              preferredX: TT(II, TI)
            }
          }
          const QI = (RI.row + ("Down" === sI ? 1 : -1) + II.length) % II.length;
          return {
            pos: {
              row: QI,
              col: eT(II, QI, WI)
            },
            preferredX: WI
          }
        })(qT(RI), RI.focus, II, RI.preferredX);
        this.host.setState({
          ...RI,
          focus: sI.pos,
          preferredX: sI.preferredX
        })
      }
      readNavDirection(II) {
        for (const RI of JI.G)
          if (II.isHeld(RI)) return RI;
        return (0, JI.kb)((0, JI.o)(II.leftStick, (0, cI.g)().moveDeadzone))
      }
    }
    const HT = ["Up", "Down", "Left", "Right"],
      pT = new Set(["CapsLock", "Control", "Fn", "FnLock", "Hyper", "NumLock", "ScrollLock", "Shift", "Super"]);
    const vT = new class {
      constructor() {
        this.state = zT, this.listeners = new Set, this.ownedField = null, this.pendingChatInput = null, this.pendingChatTimeout = 0, this.savedInputMode = null, this.editor = new ET(this), this.padInput = new ST(this, this.editor)
      }
      getState() {
        return this.state
      }
      setState(II) {
        const RI = II.visible !== this.state.visible;
        this.state = II;
        for (const sI of this.listeners) sI();
        RI && OI.m.QA(kT.d, II.visible)
      }
      subscribe(II) {
        return this.listeners.add(II), () => {
          this.listeners.delete(II)
        }
      }
      install() {
        const II = AI.e.register({
            name: "keyboard",
            isActive: () => this.state.visible || (0, NI.g)(document.activeElement),
            onFrame: II => {
              this.onFrame(II)
            },
            onDeactivate: () => {
              this.padInput.reset()
            },
            wakePressActs: II => HT.includes(II) || !this.state.visible && II === (0, lI.h)("keyboardType")
          }),
          RI = II => {
            const RI = II.target;
            (0, NI.g)(RI) && (RI === this.pendingChatInput || (0, zI.k)() ? this.open(RI) : this.state.visible && RI !== this.state.target && (this.ownedField = null, this.hide()))
          },
          sI = () => {
            setTimeout((() => {
              this.releaseLostField()
            }), 0)
          },
          WI = II => {
            II.isTrusted && this.state.visible && (II => !II.repeat && !pT.has(II.key) && !(0, AT.d)(II.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(II.key))(II) && this.hide()
          },
          QI = () => {
            this.state.visible && this.setState({
              ...this.state,
              ...XT(this.state.target)
            })
          };
        document.addEventListener("focusin", RI, !0), document.addEventListener("focusout", sI, !0), window.addEventListener("keydown", WI, !0), window.addEventListener("resize", QI);
        const TI = OI.m.subscribe(LQ.e, (() => {
            this.openChat()
          })),
          eI = OI.m.subscribe(kT.f, (II => {
            this.openForField(II)
          }));
        return () => {
          II(), document.removeEventListener("focusin", RI, !0), document.removeEventListener("focusout", sI, !0), window.removeEventListener("keydown", WI, !0), window.removeEventListener("resize", QI), OI.m.unsubscribe(TI), OI.m.unsubscribe(eI), this.clearPendingChat(), this.hide(), this.ownedField = null
        }
      }
      openChat() {
        const II = (0, ds.c)();
        II ? document.activeElement !== II.input ? (this.clearPendingChat(), this.pendingChatInput = II.input, this.pendingChatTimeout = window.setTimeout((() => {
          this.pendingChatInput = null
        }), 250), II.open()) : this.open(II.input) : console.warn("controllerOpenChat with no chat mounted")
      }
      openForField(II) {
        (0, NI.g)(II) ? (document.activeElement !== II && II.focus(), document.activeElement === II && this.open(II)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", II)
      }
      open(II) {
        var RI;
        if (this.clearPendingChat(), this.ownedField = II, this.state.visible && this.state.target === II) return;
        this.restoreInputMode(), (0, NI.n)(II), this.savedInputMode = II.getAttribute("inputmode"), II.setAttribute("inputmode", "none");
        const sI = {
          ...zT,
          visible: !0,
          target: II,
          kind: (0, ds.k)(II) ? "chat" : null !== (RI = (0, ds.g)(II).kind) && void 0 !== RI ? RI : null,
          accentsFirst: (WI = kQ.e.get().getCurrentLanguageCode(), IT.has(WI)),
          ...XT(II)
        };
        var WI;
        const QI = qT(sI),
          TI = ((II, RI) => {
            for (let sI = 0; sI < II.length; sI++) {
              const WI = II[sI].findIndex((II => "char" === II.type && II.char === RI));
              if (-1 !== WI) return {
                row: sI,
                col: WI
              }
            }
            return null
          })(QI, "q");
        this.padInput.reset(), this.setState({
          ...sI,
          focus: TI,
          preferredX: TT(QI, TI)
        })
      }
      hide() {
        this.state.visible && (this.restoreInputMode(), this.padInput.reset(), this.setState(zT))
      }
      onFrame(II) {
        if (this.releaseLostField()) return;
        const RI = document.activeElement;
        this.state.visible ? this.padInput.onVisibleFrame(II) : (0, NI.g)(RI) && this.padInput.onHiddenFrame(II, RI)
      }
      releaseLostField() {
        const II = this.ownedField;
        return !(null === II || II.isConnected && document.activeElement === II) && (this.ownedField = null, this.hide(), !0)
      }
      clearPendingChat() {
        window.clearTimeout(this.pendingChatTimeout), this.pendingChatInput = null
      }
      restoreInputMode() {
        const {
          target: II
        } = this.state;
        II && (null === this.savedInputMode ? II.removeAttribute("inputmode") : II.setAttribute("inputmode", this.savedInputMode), this.savedInputMode = null)
      }
    };
    var KT = sI(10808),
      rT = sI(4308);
    const dT = new Map(GQ.map((II => {
        let {
          command: RI,
          action: sI
        } = II;
        return [RI, sI]
      }))),
      jT = {
        letters: "ABC",
        accents: "\xe0\xe9",
        symbols: "&123"
      },
      nT = {
        chat: "controller:keyboardTargetChat",
        sign: "controller:keyboardTargetSign",
        nameTag: "controller:keyboardTargetNameTag",
        book: "controller:keyboardTargetBook",
        HO: "controller:keyboardTargetBookTitle"
      },
      ZT = II => {
        const RI = (() => {
          const [, II] = (0, iI.useReducer)((II => II + 1), 0);
          return II
        })();
        (0, iI.useEffect)((() => {
          if (!II) return;
          const sI = ["input", "select", "selectionchange", "keyup", "pointerup"];
          for (const QI of sI) II.addEventListener(QI, RI);
          document.addEventListener("selectionchange", RI);
          const WI = new MutationObserver(RI);
          return WI.observe(II, {
            attributeFilter: ["placeholder"]
          }), () => {
            WI.disconnect();
            for (const WI of sI) II.removeEventListener(WI, RI);
            document.removeEventListener("selectionchange", RI)
          }
        }), [II, RI])
      },
      LT = II => {
        II.preventDefault()
      },
      CT = II => {
        "mouse" !== II.pointerType && II.preventDefault()
      },
      FT = () => {
        var II;
        const {
          t: RI
        } = (0, QI.H)(), sI = (() => {
          const [II, RI] = (0, iI.useState)(vT.getState());
          return (0, iI.useEffect)((() => vT.subscribe((() => {
            RI(vT.getState())
          }))), []), II
        })(), WI = (0, zI.A)(), TI = (0, iI.useRef)(null);
        (0, cI.r)(), (0, zI.B)(), (0, iI.useEffect)((() => {
          const II = vT.install(),
            RI = null;
          return () => {
            II(), null === RI || void 0 === RI || RI()
          }
        }), []);
        const eI = (0, KT.p)(),
          gI = sI.visible && "chat" === sI.kind ? sI.target : null;
        ZT(gI);
        const MI = null !== (II = null === gI || void 0 === gI ? void 0 : gI.value) && void 0 !== II ? II : "",
          OI = (0, cT.b)(MI, MI.startsWith("/") ? (0, rT.i)() : [], cT.d.length),
          AI = MI.startsWith("/"),
          JI = AI ? cT.d.map(((II, RI) => {
            var sI;
            return null !== (sI = OI[RI]) && void 0 !== sI ? sI : ""
          })) : eI;
        if ((0, iI.useEffect)((() => {
            vT.editor.setPhraseRow(JI, AI)
          })), (0, iI.useEffect)((() => {
            const II = TI.current;
            if (II) return II.addEventListener("touchstart", LT, {
              passive: !1
            }), () => {
              II.removeEventListener("touchstart", LT)
            }
          }), [sI.visible]), !sI.visible) return null;
        const qI = qT(sI),
          XI = QT(qI),
          wI = II => "char" === II.type ? lT(II.char, sI.page, sI.shift) : "phrase" === II.type ? JI[II.phraseIndex] : (II => {
            switch (II) {
              case "backspace":
                return "\u232b";
              case "shift":
                return "caps" === sI.shift ? "\u21ea" : "\u21e7";
              case "page":
              case "otherPage":
                return jT[RT(sI.page, sI.accentsFirst)[II]];
              case "space":
                return RI("controller:keyboardSpace");
              case "caretLeft":
                return "\u2190";
              case "caretRight":
                return "\u2192";
              case "newline":
                return "\u21b5";
              case "submit":
                return RI("chat" === sI.kind ? "controller:keyboardSend" : "controller:keyboardDone");
              case "close":
                return "\u2715";
              case "channel":
                return "\u21c4"
            }
          })(II.command),
          EI = II => {
            vT.editor.pressKey(II)
          };
        return (0, DI.jsxs)("div", {
          ref: TI,
          className: VI()(ds.p, "top" === sI.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
            PadKeyboardMultiline: sI.target instanceof HTMLTextAreaElement
          }),
          style: {
            "--pad-keyboard-rows": qI.length,
            "--pad-keyboard-height": `${sI.maxHeightPx}px`
          },
          onPointerDown: CT,
          onMouseDown: LT,
          children: [(0, DI.jsx)(iT, {
            target: sI.target,
            label: sI.kind ? RI(nT[sI.kind]) : sI.target.placeholder || RI("controller:keyboardTargetText")
          }), (0, DI.jsx)("div", {
            className: "PadKeyboardRows",
            children: qI.map(((II, RI) => (0, DI.jsx)("div", {
              className: VI()("PadKeyboardRow", {
                PadKeyboardPhraseRow: "phrase" === II[0].type
              }),
              children: II.map(((II, QI) => {
                const TI = WI && sI.focus.row === RI && sI.focus.col === QI,
                  eI = "command" === II.type ? dT.get(II.command) : void 0;
                return (0, DI.jsx)("div", {
                  className: "PadKeyboardKeySlot",
                  style: {
                    width: II.width / XI * 100 + "%"
                  },
                  children: (0, DI.jsxs)("div", {
                    className: VI()("PadKeyboardKey", {
                      PadKeyboardKeyFocused: TI,
                      PadKeyboardKeyCommand: "command" === II.type,
                      PadKeyboardKeyPhrase: "phrase" === II.type,
                      PadKeyboardKeyActive: "command" === II.type && "shift" === II.command && "off" !== sI.shift,
                      PadKeyboardKeySubmit: "command" === II.type && "submit" === II.command
                    }),
                    role: "button",
                    onClick: () => {
                      EI({
                        row: RI,
                        col: QI
                      })
                    },
                    onTouchEnd: II => {
                      var sI, WI;
                      II.preventDefault(), sI = II.changedTouches[0], WI = II.currentTarget.getBoundingClientRect(), sI && sI.clientX >= WI.left && sI.clientX <= WI.right && sI.clientY >= WI.top && sI.clientY <= WI.bottom && EI({
                        row: RI,
                        col: QI
                      })
                    },
                    children: [(0, DI.jsx)("span", {
                      className: "PadKeyboardKeyLabel",
                      children: wI(II)
                    }), WI && eI && (0, DI.jsx)(pQ, {
                      className: "PadKeyboardKeyGlyph",
                      glyph: (0, lI.h)(eI)
                    })]
                  })
                }, QI)
              }))
            }, RI)))
          })]
        })
      },
      iT = II => {
        let {
          target: RI,
          label: sI
        } = II;
        ZT(RI);
        const WI = (0, iI.useRef)(null),
          QI = (0, iI.useRef)(null),
          TI = RI instanceof HTMLTextAreaElement;
        (0, iI.useLayoutEffect)((() => {
          const II = WI.current,
            RI = QI.current;
          TI ? II.scrollTop = RI.offsetTop - II.clientHeight / 2 : II.scrollLeft = RI.offsetLeft - II.clientWidth / 2
        }));
        const {
          value: eI,
          start: gI,
          end: MI
        } = (0, NI.p)(RI), OI = "password" === RI.type ? "\u2022".repeat(eI.length) : eI;
        return (0, DI.jsxs)("div", {
          className: "PadKeyboardPreview",
          children: [(0, DI.jsx)("div", {
            className: "PadKeyboardPreviewLabel SmallTextBold",
            children: sI
          }), (0, DI.jsxs)("div", {
            ref: WI,
            className: VI()("PadKeyboardPreviewText", {
              PadKeyboardPreviewMultiline: TI
            }),
            children: [(0, DI.jsx)("span", {
              children: OI.slice(0, gI)
            }), (0, DI.jsx)("span", {
              ref: QI,
              className: "PadKeyboardCaret"
            }), gI !== MI && (0, DI.jsx)("span", {
              className: "PadKeyboardPreviewSelection",
              children: OI.slice(gI, MI)
            }), (0, DI.jsx)("span", {
              children: OI.slice(MI)
            }), 0 === OI.length && RI.placeholder && RI.placeholder !== sI && (0, DI.jsx)("span", {
              className: "PadKeyboardPreviewPlaceholder",
              children: RI.placeholder
            })]
          })]
        })
      };
    var mT = sI(1766),
      VT = sI(5363);
    const DT = function() {
        for (var II = arguments.length, RI = new Array(II), sI = 0; sI < II; sI++) RI[sI] = arguments[sI];
        return RI.map(lI.h)
      },
      BT = (II, RI) => {
        const sI = us(II);
        return sI ? [{
          glyphs: [sI],
          labelKey: RI
        }] : []
      },
      tT = [".BottomMiddleElements", ".BottomLeftElements > *", ".BottomRightElements > *", ".MiddleTextBottom .MiddleText"],
      fT = "--pad-hint-bar-clearance",
      YT = "[data-pad-hint-bar-avoid]",
      UT = II => {
        const RI = [];
        for (const sI of II)(0, yI.t)(sI) && RI.push(sI.getBoundingClientRect());
        return RI
      },
      GT = II => {
        if (!II) return null;
        const RI = cW(),
          sI = RI ? UT(((II, RI) => {
            const sI = II.closest(YT);
            return sI ? [sI] : ("popup" === RI ? document : II).querySelectorAll(YT)
          })(RI.root, RI.layer.kind)) : [],
          WI = !RI || RI.root.hasAttribute("data-pad-shows-hud");
        if (((0, VT.e)(null === RI || void 0 === RI ? void 0 : RI.layer.kind, (0, VT.h)()) || WI) && sI.push(...UT(document.querySelectorAll(tT.join(",")))), 0 === sI.length) return null;
        const {
          width: QI,
          height: TI
        } = II.getBoundingClientRect(), eI = window.innerHeight - 8, gI = (0, VT.k)(eI, {
          width: QI,
          height: TI
        }, window.innerWidth / 2, sI, 8);
        return gI === eI ? null : Math.round(window.innerHeight - gI)
      },
      uT = II => {
        const RI = document.documentElement.style,
          sI = II ? `${Math.round(window.innerHeight-II.getBoundingClientRect().top)}px` : "";
        RI.getPropertyValue(fT) !== sI && (sI ? RI.setProperty(fT, sI) : RI.removeProperty(fT))
      },
      NT = () => {
        const {
          t: II
        } = (0, QI.H)(), {
          hideButtonHints: RI
        } = (0, cI.r)(), sI = (0, zI.A)(), [WI, TI] = (0, iI.useState)(!1), [eI, OI] = (0, iI.useState)([]), [qI, XI] = (0, iI.useState)(null), wI = (0, iI.useRef)(null), EI = (0, iI.useRef)(null);
        (0, EQ.g)(kT.d, (II => {
          TI(II)
        })), (0, EQ.g)(VT.i, (() => {
          var II;
          null === (II = EI.current) || void 0 === II || II.call(EI)
        }));
        const kI = sI && !RI && !WI;
        return (0, iI.useEffect)((() => {
          if (!kI) return;
          let II = null;
          const RI = () => {
            const RI = (() => {
                var II;
                const RI = AI.e.getActiveConsumerName(),
                  sI = (0, VT.c)();
                if (sI) {
                  const II = (0, lI.h)(sI),
                    RI = "emoteWheel" === sI && "wheel" === (0, cI.g)().emoteButton || !(0, JI.J)(AI.e.getLastFrame().values, II) ? {
                      glyphs: DT("menuConfirm"),
                      labelKey: "controller:menusSelect"
                    } : {
                      glyphs: [II],
                      labelKey: "controller:wheelReleaseToPick"
                    };
                  return [{
                    glyphs: [(0, lI.y)(II)],
                    labelKey: "controller:wheelChoose"
                  }, RI, {
                    glyphs: DT("menuBack"),
                    labelKey: "controller:wheelClose"
                  }]
                }
                const WI = cW();
                if (!WI || "focus" !== RI && "cursor" !== RI) return (0, VT.b)(lI.h);
                const QI = [],
                  TI = {
                    glyphs: DT("menuBack"),
                    labelKey: "controller:menusBack"
                  },
                  eI = (0, UI.y)(WI.root),
                  gI = eI ? !(0, yI.z)(eI) : Boolean(WI.layer.close),
                  OI = !eI && WI.layer.closeLabelKey ? WI.layer.closeLabelKey : TI.labelKey,
                  zI = gI ? [{
                    ...TI,
                    labelKey: OI
                  }] : [],
                  qI = Ls(WI.layer.kind) ? [{
                    glyphs: DT("chat"),
                    labelKey: "controller:menusQuickChat"
                  }] : [];
                if ("cursor" === RI) return QI.push({
                  glyphs: DT("menuConfirm"),
                  labelKey: "controller:menusClick"
                }), QI.push({
                  glyphs: DT("menuSecondary"),
                  labelKey: "controller:menusRightClick"
                }), QI.push(...zI), QI.push(...qI), QI.push({
                  glyphs: ["RightStick"],
                  labelKey: "controller:menusScroll"
                }), rW() && QI.push({
                  glyphs: DT("menuToggleCursor"),
                  labelKey: "controller:menusFocusMode"
                }), QI;
                const XI = RQ.getFocused();
                XI && (0, LW.d)(XI) ? QI.push({
                  glyphs: ["Left", "Right"],
                  labelKey: "controller:menusAdjust"
                }) : XI && (0, UI.I)(XI) ? QI.push({
                  glyphs: [],
                  labelKey: "controller:menusUseMouse"
                }) : QI.push({
                  glyphs: DT("menuConfirm"),
                  labelKey: "controller:menusSelect"
                });
                const wI = XI ? null === (II = cs(XI)) || void 0 === II ? void 0 : II.dataset.padSecondary : void 0;
                wI && QI.push({
                  glyphs: DT("menuSecondary"),
                  labelKey: wI
                }), QI.push(...null !== XI && void 0 !== XI && XI.closest("[data-pad-friends-column]") ? [TI] : zI), QI.push(...qI);
                const EI = "home" === WI.layer.kind;
                os(WI.root) || !Vs(WI.root) && !Ps(WI) ? EI && QI.push({
                  glyphs: DT("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusRows"
                }) : QI.push({
                  glyphs: DT("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusTabs"
                }), EI && (QI.push(...BT("inventory", "controller:menusFriends")), wI || QI.push({
                  glyphs: DT("menuSecondary"),
                  labelKey: "controller:menusSearch"
                }), QI.push(...BT("pause", "controller:menusSettings")), QI.push(...BT("leaderboard", "controller:menusNotifications")));
                const kI = MI.b.get("openEverythingMenuName");
                return "inGame" === MI.b.get("gameState") && "popup" !== WI.layer.kind && null !== kI && ((0, Ms.h)(kI) ? QI.push(...BT("leaderboard", "controller:menusClose")) : kI !== gs.p.LOBBY_LEADERBOARD && QI.push(...BT("leaderboard", "controller:menusLobby"))), QI.push({
                  glyphs: DT("menuToggleCursor"),
                  labelKey: "controller:menusCursorMode"
                }), QI
              })(),
              sI = GT(wI.current),
              WI = ((II, RI) => `${II.map((II=>`${II.glyphs.join("+")}:${II.labelKey}`)).join("|")}@${RI}`)(RI, sI);
            WI !== II && (II = WI, (0, gI.unstable_batchedUpdates)((() => {
              OI(RI), XI(sI)
            }))), uT(wI.current)
          };
          RI(), EI.current = RI;
          const sI = requestAnimationFrame(RI),
            WI = setInterval(RI, 150);
          return () => {
            EI.current = null, cancelAnimationFrame(sI), clearInterval(WI), uT(null)
          }
        }), [kI]), (0, iI.useLayoutEffect)((() => {
          if (!kI) return;
          if (0 === eI.length) return void uT(null);
          const II = GT(wI.current);
          II === qI ? uT(wI.current) : XI(II)
        }), [kI, eI, qI]), kI && 0 !== eI.length ? (0, DI.jsx)("div", {
          ref: wI,
          className: "PadButtonHintBar SmallTextBold",
          style: null === qI ? void 0 : {
            bottom: qI
          },
          "aria-hidden": !0,
          children: eI.map((RI => (0, DI.jsxs)("div", {
            className: "PadButtonHint",
            children: [RI.glyphs.map((II => (0, DI.jsx)(pQ, {
              glyph: II,
              className: "PadButtonHintGlyph"
            }, II))), (0, DI.jsx)("span", {
              children: II(RI.labelKey)
            })]
          }, RI.labelKey)))
        }) : null
      };
    var aT = sI(2202);
    const oT = [yI.d, "label", "[data-pad-slider]"].join(","),
      PT = "data-pad-cursor-probe",
      yT = II => {
        var RI;
        const sI = (II => {
          const RI = [];
          for (let WI = II; WI && WI !== document.body && WI !== document.documentElement && (RI.push(WI), !(RI.length > 8)); WI = WI.parentElement);
          const sI = document.documentElement.classList.contains(zI.s) ? RI[RI.length - 1] : void 0;
          null === sI || void 0 === sI || sI.setAttribute(PT, "");
          try {
            return RI.map((II => ({
              element: II,
              cursor: getComputedStyle(II).cursor
            })))
          } finally {
            null === sI || void 0 === sI || sI.removeAttribute(PT)
          }
        })(II);
        if ("pointer" !== (null === (RI = sI[0]) || void 0 === RI ? void 0 : RI.cursor)) return null;
        let WI = 0;
        for (; WI + 1 < sI.length && "pointer" === sI[WI + 1].cursor;) WI++;
        return sI[WI].element
      },
      hT = (II, RI, sI, WI) => {
        const QI = WI.root.contains(II) ? WI.root : null;
        for (let TI = II; TI && TI !== document.body && TI !== document.documentElement; TI = TI.parentElement) {
          if (TI instanceof HTMLElement && KI(TI, RI) && ZI(TI, RI, sI)) return TI;
          if (TI === QI) break
        }
        return "home" === WI.layer.kind || "gamePage" === WI.layer.kind ? ((II, RI) => {
          const sI = document.scrollingElement;
          return sI instanceof HTMLElement && ![document.documentElement, document.body].some((RI => {
            const sI = getComputedStyle(RI),
              WI = "y" === II ? sI.overflowY : sI.overflowX;
            return "hidden" === WI || "clip" === WI
          })) && ZI(sI, II, RI) ? sI : null
        })(RI, sI) : null
      };
    const Ie = new class {
        constructor() {
          this.state = {
            x: 0,
            y: 0,
            speedRamp: 0
          }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this.confirmRepeat = (0, qI.b)(JI.y), this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.layerRoot = null, this.layerOrder = 0, this.layerPoints = new WeakMap, this.page = null, this.pendingPageStart = null
        }
        install() {
          const II = AI.e.register({
              name: "cursor",
              isActive: () => "cursor" === dW(),
              onFrame: II => {
                this.onFrame(II)
              },
              onDeactivate: () => {
                this.deactivate()
              },
              wakePressActs: II => (0, AI.h)(II) || II === (0, lI.h)("menuConfirm") && (0, UI.M)((0, zI.b)())
            }),
            RI = (0, QW.i)((II => {
              const RI = II.getRoot();
              RI && this.layerPoints.delete(RI), RI === this.layerRoot && (this.layerRoot = null)
            })),
            sI = OI.m.subscribe("appManagerUpdated|activeInputDevice", (II => {
              "gamepad" !== II && this.active && !this.hidden && this.hide()
            }));
          return () => {
            II(), RI(), OI.m.unsubscribe(sI), this.deactivate()
          }
        }
        getHighlighted() {
          return this.isVisible() ? this.interactive : null
        }
        isVisible() {
          return this.active && !this.hidden && (0, zI.k)()
        }
        getPoint() {
          return {
            x: this.state.x,
            y: this.state.y
          }
        }
        hide() {
          this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.QA()
        }
        activate(II) {
          this.active = !0, this.hidden = !1;
          const RI = pW();
          !RI || RI.root && RI.root !== II.root ? this.jumpTo(this.hasPosition ? this.getPoint() : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          }) : (this.setLayer(II), this.jumpTo(RI.point))
        }
        jumpTo(II) {
          this.state = {
            x: II.x,
            y: II.y,
            speedRamp: 0
          }, this.hasPosition = !0, this.lastHitTestMs = -1 / 0
        }
        deactivate() {
          this.active && (this.active = !1, this.page = null, this.pendingPageStart = null, this.cancelPress(), this.clearHover(), this.draggedSlider = null, this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.QA())
        }
        onFrame(II) {
          const RI = cW();
          if (!RI) return;
          if (this.active || this.activate(RI), this.followPage(RI)) return;
          this.followLayer(RI);
          const sI = II.wokeDevice ? (0, zI.b)() : null;
          if (sI && this.jumpTo(sI), !(0, zI.k)()) return void this.hide();
          const WI = (0, lI.h)("menuToggleCursor");
          if (II.wasPressed(WI)) return AI.e.consumeButton(WI), void HW(this.getHandoff(null));
          if (this.handBackToFocus(II)) return;
          const QI = (0, lI.h)("menuConfirm"),
            TI = (0, lI.h)("menuSecondary");
          if (II.wasPressed((0, lI.h)("menuBack"))) return (0, UI.l)(RI.root) || (0, UI.h)(RI.root) || zW(), void this.QA();
          if (IW(null, II, RI)) return II.wasReleased(QI) && this.press && (this.updateHit(!1), this.updateConfirm(II, QI)), void this.QA();
          if (document.pointerLockElement) return void this.hide();
          const eI = jW() ? {
              x: 0,
              y: 0
            } : (II => {
              const RI = (II, RI) => (II ? 1 : 0) - (RI ? 1 : 0);
              return {
                x: RI(II.isHeld("Right"), II.isHeld("Left")),
                y: RI(II.isHeld("Down"), II.isHeld("Up"))
              }
            })(II),
            gI = (0, cI.g)().moveDeadzone,
            MI = ((II, RI) => {
              const sI = (0, JI.o)(II, bI(RI));
              return Math.hypot(sI.x, sI.y)
            })(II.leftStick, gI) > 0 || 0 !== eI.x || 0 !== eI.y;
          if (this.hidden) {
            const RI = II.wasPressed(QI),
              sI = II.wasPressed(TI);
            if (!MI && !HI(II.rightStick) && !RI && !sI && !II.wokeDevice) return void this.QA();
            if (this.hidden = !1, this.updateHit(!1), RI || sI) return RI && (this.press = {
              kind: "ignored"
            }, II.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.QA()
          }
          this.movePendingPageStart(MI);
          const OI = this.getPoint();
          this.state = SI(this.state, {
            stick: II.leftStick,
            moveDeadzone: gI,
            dpad: eI,
            dtMs: II.dtMs,
            cursorSpeedPercent: (0, cI.g)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: this.getAssistContext()
          });
          const qI = this.state.x !== OI.x || this.state.y !== OI.y,
            XI = [QI, TI].some((RI => II.wasPressed(RI) || II.wasReleased(RI)));
          (qI || XI || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(qI), this.updateConfirm(II, QI), this.updateSecondary(II, TI), this.updateScroll(II, RI), this.QA()
        }
        followPage(II) {
          const RI = "home" === II.layer.kind || "gamePage" === II.layer.kind,
            sI = this.page;
          if (this.page = RI ? {
              key: (0, QW.o)(II.layer),
              root: II.root
            } : null, !this.page || !sI || sI.root !== II.root || sI.key === this.page.key) return !1;
          if (this.cancelPress(), this.secondaryArmed = !1, this.setLayer(II), "hybrid" === SW()) return kW = null, wW = null, bW.lock(), !0;
          const {
            key: WI
          } = this.page;
          return this.pendingPageStart = {
            root: II.root,
            key: WI,
            returning: RQ.notePageEnteredByCursor(WI),
            enteredAtMs: performance.now()
          }, !1
        }
        movePendingPageStart(II) {
          const RI = this.pendingPageStart;
          if (!RI) return;
          if (II || RI.root !== this.layerRoot) return void(this.pendingPageStart = null);
          const sI = RI.returning ? RQ.recallStop(RI.root, RI.key) : null;
          if (!sI && RI.returning && performance.now() - RI.enteredAtMs < 1e3) return;
          const WI = null !== sI && void 0 !== sI ? sI : RQ.pickInitial(RI.root, {
            includeDisabled: !0,
            waitForContent: !0,
            enteredAtMs: RI.enteredAtMs
          });
          WI && (this.pendingPageStart = null, this.jumpTo((0, UI.C)(WI)))
        }
        setLayer(II) {
          this.layerRoot = II.root, this.layerOrder = II.order
        }
        followLayer(II) {
          var RI;
          if (II.root === this.layerRoot) return;
          null !== (RI = this.layerRoot) && void 0 !== RI && RI.isConnected && this.layerPoints.set(this.layerRoot, this.getPoint()), this.cancelPress(), this.draggedSlider = null, this.secondaryArmed = !1;
          const sI = this.layerPoints.get(II.root),
            WI = sI && II.order <= this.layerOrder ? sI : RQ.getLayerStartPoint(II.root);
          this.setLayer(II), this.jumpTo(WI)
        }
        getHandoff(II) {
          var RI;
          return {
            point: this.getPoint(),
            element: null !== (RI = this.interactive) && void 0 !== RI ? RI : this.findDraggedSliderNearby(),
            direction: II
          }
        }
        findDraggedSliderNearby() {
          const II = this.draggedSlider;
          if (null === II || void 0 === II || !II.isConnected) return null;
          const RI = II.getBoundingClientRect(),
            {
              y: sI
            } = this.getPoint();
          return sI >= RI.top - 40 && sI <= RI.bottom + 40 ? II : null
        }
        handBackToFocus(II) {
          if (!jW()) return !1;
          const RI = JI.G.find((RI => II.wasPressed(RI)));
          return !!RI && (sI = this.getHandoff(RI), kW = qW(sI), wW = null, bW.lock(), AI.e.handOffHeldInput(), !0);
          var sI
        }
        getAssistContext() {
          const II = this.interactive;
          if (null === II || void 0 === II || !II.isConnected) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const RI = II.getBoundingClientRect();
          if (RI.width > .4 * window.innerWidth || RI.height > .4 * window.innerHeight) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const sI = (0, cI.g)().cursorMagnetism && !(0, aT.e)(II) && !II.closest("[data-pad-slider]"),
            WI = this.magnet && this.magnet !== II && this.magnet.isConnected ? this.magnet.getBoundingClientRect() : RI;
          return {
            overInteractive: !0,
            magnetTarget: sI ? {
              x: WI.left + WI.width / 2,
              y: WI.top + WI.height / 2
            } : null
          }
        }
        updateHit(II) {
          this.lastHitTestMs = performance.now();
          const RI = this.getPoint(),
            sI = document.elementFromPoint(RI.x, RI.y),
            WI = sI && !(0, wI.r)(sI) && (II => {
              var RI;
              const sI = cW();
              return !(sI && !sI.root.contains(II) && !II.closest(".tooltip-container")) || !(null !== (RI = document.getElementById("root")) && void 0 !== RI && RI.contains(II))
            })(sI) ? sI : null;
          if (WI !== this.hit) return (0, UI.r)(this.hit, WI, RI), this.hit = WI, void this.setInteractive(WI ? (II => {
            const RI = II.closest(oT);
            if (RI) {
              var sI, WI;
              const II = null !== (sI = null === (WI = RI.parentElement) || void 0 === WI ? void 0 : WI.closest("[data-pad-focusable]")) && void 0 !== sI ? sI : RI;
              return (0, yI.z)(II) ? {
                element: null,
                magnet: null
              } : {
                element: II,
                magnet: RI
              }
            }
            const QI = yT(II);
            return {
              element: QI,
              magnet: QI
            }
          })(WI) : {
            element: null,
            magnet: null
          });
          II && WI && (0, UI.r)(WI, WI, RI)
        }
        setInteractive(II) {
          let {
            element: RI,
            magnet: sI
          } = II;
          this.interactive = RI, this.magnet = sI
        }
        clearHover() {
          this.hit && (0, UI.r)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
            element: null,
            magnet: null
          })
        }
        beginPress() {
          const II = this.hit;
          if (!II || (0, UI.I)(II)) return {
            kind: "ignored"
          };
          const RI = (0, LW.d)(II),
            sI = II.closest("[data-pad-slider]");
          return RI && sI ? {
            kind: "slider",
            slider: sI,
            adjuster: RI
          } : ((0, UI.t)(II, this.getPoint()), {
            kind: "pointer",
            target: II
          })
        }
        applySliderFraction(II) {
          var RI;
          const sI = II.slider.getBoundingClientRect(),
            WI = sI.height > sI.width,
            QI = null === (RI = II.slider.querySelector("[data-pad-slider-handle]")) || void 0 === RI ? void 0 : RI.getBoundingClientRect(),
            TI = QI ? WI ? QI.height : QI.width : 0,
            eI = (WI ? sI.height : sI.width) - TI;
          if (eI <= 0) return;
          const gI = WI ? sI.bottom - TI / 2 - this.state.y : this.state.x - sI.left - TI / 2;
          II.adjuster.setFraction(Math.max(0, Math.min(1, gI / eI)))
        }
        updateConfirm(II, RI) {
          II.wasPressed(RI) && (this.press = II.wokeDevice ? {
            kind: "ignored"
          } : this.beginPress(), this.draggedSlider = "slider" === this.press.kind ? this.press.slider : null, this.beginRepeat());
          const sI = this.press;
          if (!sI) return;
          if (II.isHeld(RI)) return "slider" === sI.kind && this.applySliderFraction(sI), void this.updateRepeat();
          this.press = null;
          const WI = this.repeated;
          if (this.endRepeat(), !II.wasReleased(RI)) return void this.endPressWithoutClick(sI);
          const QI = this.getPoint(),
            TI = this.hit;
          if ("slider" === sI.kind && sI.adjuster.endDrag(), "pointer" === sI.kind) {
            const II = null !== TI && void 0 !== TI ? TI : sI.target.isConnected ? sI.target : null;
            II && (0, UI.v)(II, QI);
            const RI = TI && sI.target.isConnected && !WI ? ((II, RI) => {
              for (let sI = II; sI; sI = sI.parentElement)
                if (sI.contains(RI)) return sI;
              return null
            })(sI.target, TI) : null;
            RI && (RQ.noteCursorActivation(RI), (0, wI.f)(RI, new MouseEvent("click", (0, UI.V)(QI, 0, 0))), (0, UI.i)(RI), (0, UI.R)(RI) && (0, UI.P)(RI))
          }
        }
        beginRepeat() {
          var II, RI, sI;
          const WI = null !== (II = null === (RI = this.hit) || void 0 === RI ? void 0 : RI.closest("[data-pad-repeat]")) && void 0 !== II ? II : null;
          this.repeatStop = WI, this.repeatKey = null !== (sI = null === WI || void 0 === WI ? void 0 : WI.getAttribute("data-pad-repeat")) && void 0 !== sI ? sI : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
        }
        updateRepeat() {
          const II = this.repeatStop;
          if (!II) return;
          const RI = this.hit;
          II.isConnected && !(0, yI.z)(II) && II.getAttribute("data-pad-repeat") === this.repeatKey && RI && II.contains(RI) ? II.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, RQ.noteCursorActivation(II), (0, wI.f)(II, new MouseEvent("click", (0, UI.V)(this.getPoint(), 0, 0)))) : this.repeatStop = null
        }
        endRepeat() {
          this.repeatStop = null, this.repeated = !1
        }
        endPressWithoutClick(II) {
          "slider" === II.kind && II.adjuster.endDrag(), "pointer" === II.kind && II.target.isConnected && (0, UI.v)(II.target, this.getPoint())
        }
        cancelPress() {
          this.endRepeat(), this.press && (this.endPressWithoutClick(this.press), this.press = null)
        }
        updateSecondary(II, RI) {
          II.wasPressed(RI) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !II.isHeld(RI) && (this.secondaryArmed = !1, II.wasReleased(RI) && this.hit && (0, UI.o)(this.hit, this.getPoint(), 2))
        }
        updateScroll(II, RI) {
          const sI = pI(II.rightStick, II.dtMs);
          if (0 === sI.x && 0 === sI.y) return void(this.scrollRemainder = {
            x: 0,
            y: 0
          });
          this.scrollRemainder = {
            x: this.scrollRemainder.x + sI.x,
            y: this.scrollRemainder.y + sI.y
          };
          const WI = Math.trunc(this.scrollRemainder.x),
            QI = Math.trunc(this.scrollRemainder.y);
          this.scrollRemainder = {
            x: this.scrollRemainder.x - WI,
            y: this.scrollRemainder.y - QI
          };
          const TI = this.hit;
          if (!TI) return;
          let eI = !1;
          if (0 !== QI) {
            const II = hT(TI, "y", QI > 0 ? 1 : -1, RI);
            II && (II.scrollBy({
              top: QI,
              behavior: "instant"
            }), eI = !0)
          }
          if (0 !== WI) {
            const II = hT(TI, "x", WI > 0 ? 1 : -1, RI);
            II && (II.scrollBy({
              left: WI,
              behavior: "instant"
            }), eI = !0)
          }
          eI && (this.lastHitTestMs = -1 / 0)
        }
        QA() {
          uI.set({
            x: this.state.x,
            y: this.state.y,
            visible: this.isVisible(),
            pressed: null !== this.press && "ignored" !== this.press.kind
          })
        }
      },
      Re = () => {
        const II = (0, iI.useMemo)((() => new fI), []),
          RI = (0, zI.A)();
        return (0, iI.useEffect)((() => {
          if (!RI) return;
          let sI = 0,
            WI = {
              of: null,
              atMs: 0,
              list: []
            };
          const QI = document.getElementsByClassName(nW),
            TI = II => {
              for (const RI of [...QI]) RI !== II && RI.classList.remove(nW)
            },
            eI = () => {
              var RI;
              sI = requestAnimationFrame(eI);
              const QI = (() => {
                const II = RQ.getFocused();
                if (RQ.isActive() && null !== II && void 0 !== II && II.isConnected) return II;
                const RI = Ie.getHighlighted();
                return null !== RI && void 0 !== RI && RI.isConnected ? RI : null
              })();
              TI(QI), QI && !QI.classList.contains(nW) && QI.classList.add(nW);
              const gI = null !== (RI = null === QI || void 0 === QI ? void 0 : QI.closest("[data-pad-reticle-box]")) && void 0 !== RI ? RI : QI;
              II.show(gI ? ((II, RI) => {
                let sI = II.left,
                  WI = II.top,
                  QI = II.right,
                  TI = II.bottom;
                for (const eI of RI) {
                  if (!eI) continue;
                  const II = CI(eI);
                  sI = Math.max(sI, II.left), WI = Math.max(WI, II.top), QI = Math.min(QI, II.right), TI = Math.min(TI, II.bottom)
                }
                return QI <= sI || TI <= WI ? null : {
                  left: sI,
                  top: WI,
                  width: QI - sI,
                  height: TI - WI
                }
              })(gI.getBoundingClientRect(), (II => {
                const RI = performance.now();
                return (WI.of !== II || RI - WI.atMs > 500) && (WI = {
                  of: II,
                  atMs: RI,
                  list: [rI(II, "y"), rI(II, "x")]
                }), WI.list
              })(gI)) : null)
            };
          return sI = requestAnimationFrame(eI), () => {
            cancelAnimationFrame(sI), TI(null), II.hide()
          }
        }), [RI, II]), (0, DI.jsx)(YI, {
          placer: II,
          className: "PadFocusRing"
        })
      },
      se = (II, RI) => {
        II.style.transform = `translate3d(${RI.x}px, ${RI.y}px, 0)`, II.classList.toggle("Visible", RI.visible), II.classList.toggle("Pressed", RI.pressed)
      },
      We = () => {
        const II = (0, iI.useRef)(null);
        return (0, iI.useEffect)((() => {
          const RI = uI.subscribe((RI => {
            II.current && se(II.current, RI)
          }));
          return II.current && se(II.current, uI.get()), RI
        }), []), (0, DI.jsx)("div", {
          ref: II,
          className: "PadCursorView",
          "aria-hidden": "true",
          children: (0, DI.jsx)("div", {
            className: "PadCursorGlyph",
            children: "+"
          })
        })
      },
      Qe = [{
        id: "google-consent",
        find: () => document.querySelector(".fc-consent-root"),
        startSelectors: [".fc-cta-do-not-consent", ".fc-cta-manage-options"]
      }],
      Te = "PadOverThirdParty",
      ee = new Set(Qe.map((II => II.id))),
      ge = () => {
        const II = Qe.map((II => {
            let {
              id: RI,
              find: sI,
              startSelectors: WI
            } = II;
            return (0, QW.m)({
              id: RI,
              kind: "popup",
              getRoot: () => {
                const II = sI(),
                  RI = II ? ((II, RI) => {
                    var sI;
                    for (const WI of RI) {
                      const RI = II.querySelector(WI);
                      if (RI) return RI
                    }
                    return null !== (sI = [...II.querySelectorAll("button")].find((II => !II.matches(".fc-cta-consent")))) && void 0 !== sI ? sI : null
                  })(II, WI) : null;
                if (II && RI && !RI.hasAttribute("data-pad-default-focus")) {
                  for (const RI of II.querySelectorAll("[data-pad-default-focus]")) RI.removeAttribute("data-pad-default-focus");
                  for (const RI of II.querySelectorAll("[data-pad-hint-bar-avoid]")) RI.removeAttribute("data-pad-hint-bar-avoid");
                  RI.setAttribute("data-pad-default-focus", ""), ((II, RI) => {
                    let sI = II;
                    for (let WI = II.parentElement; WI && RI.contains(WI) && !(WI.getBoundingClientRect().height >= window.innerHeight / 2); WI = WI.parentElement) sI = WI;
                    return sI
                  })(RI, II).setAttribute("data-pad-hint-bar-avoid", "")
                }
                return II
              },
              close: null,
              memoryKey: null
            })
          })),
          RI = document.documentElement,
          sI = eI.g.onFrame((() => {
            const II = (0, zI.k)() ? cW() : null,
              sI = !!II && (WI = II.layer, ee.has(WI.id));
            var WI;
            RI.classList.contains(Te) !== sI && RI.classList.toggle(Te, sI)
          }));
        return () => {
          for (const RI of II) RI();
          sI(), RI.classList.remove(Te)
        }
      },
      Me = "PadLargePointer",
      Oe = () => {
        (0, iI.useEffect)((() => {
          const II = (0, wI.l)(document.body),
            RI = RQ.install(),
            sI = Ie.install(),
            WI = ge();
          return () => {
            II(), RI(), sI(), WI()
          }
        }), []);
        const {
          largePointer: II
        } = (0, cI.r)(), RI = (0, mT.v)() && II;
        return (0, iI.useEffect)((() => {
          if (RI) return document.documentElement.classList.add(Me), () => {
            document.documentElement.classList.remove(Me)
          }
        }), [RI]), (0, gI.createPortal)((0, DI.jsxs)(DI.Fragment, {
          children: [(0, DI.jsx)(NT, {}), (0, DI.jsx)(Re, {}), (0, DI.jsx)(We, {})]
        }), document.body)
      };
    var le = sI(10811),
      Ae = sI(10826),
      ce = sI(10821);
    sI(10829);
    const ze = (II, RI) => {
        const [sI, WI] = (0, iI.useState)(!1), [QI, TI] = (0, iI.useState)(null), eI = (0, iI.useRef)(null), gI = (0, iI.useCallback)((II => {
          eI.current = II, TI(II)
        }), []), MI = (0, iI.useCallback)((() => {
          WI(!1), gI(null)
        }), [gI]), lI = (0, iI.useCallback)((() => {
          WI(!0)
        }), []), AI = (0, iI.useCallback)(((II, RI) => {
          gI((0, ce.B)(II, RI, eI.current))
        }), [gI]);
        (0, iI.useLayoutEffect)((() => (RI(sI), (0, VT.q)(II, sI), OI.m.QA(VT.i), () => {
          RI(!1), (0, VT.q)(II, !1), OI.m.QA(VT.i)
        })), [sI, II, RI]), (0, EQ.g)("appManagerUpdated|activeInputDevice", (II => {
          "gamepad" !== II && MI()
        })), (0, EQ.g)("appManagerUpdated|gameState", (II => {
          "inGame" !== II && MI()
        }));
        const cI = () => {
          (0, Ms.k)() && MI()
        };
        return (0, EQ.g)("appManagerUpdated|openEverythingMenuName", cI), (0, EQ.g)("appManagerUpdated|openInGameMenuName", cI), {
          open: sI,
          picked: QI,
          pickedRef: eI,
          show: lI,
          aim: AI,
          close: MI
        }
      },
      Je = II => {
        let {
          className: RI,
          slotCount: sI,
          picked: WI,
          slotLabel: QI,
          renderSlot: TI,
          centre: eI
        } = II;
        const gI = Array.from({
          length: sI
        }, ((II, RI) => RI));
        return (0, DI.jsx)("div", {
          className: VI()("EmoteWheelOverlay PadRadialWheel", RI),
          children: (0, DI.jsxs)("div", {
            className: "EmoteWheel",
            style: {
              width: 2 * ce.q + "rem",
              height: 2 * ce.q + "rem"
            },
            children: [(0, DI.jsxs)("svg", {
              className: "EmoteWheelSvg",
              viewBox: `0 0 ${ce.l} ${ce.l}`,
              children: [gI.map((II => (0, DI.jsx)("path", {
                d: (0, ce.s)(II, sI, ce.c, ce.e, ce.h),
                className: VI()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: II === WI
                }),
                "aria-label": QI(II)
              }, II))), (0, DI.jsx)("circle", {
                className: "EmoteWheelOuterRing",
                cx: ce.c,
                cy: ce.c,
                r: ce.h
              }), (0, DI.jsx)("circle", {
                className: "EmoteWheelInnerRing",
                cx: ce.c,
                cy: ce.c,
                r: ce.e
              }), null !== WI && (0, DI.jsx)("path", {
                className: "EmoteWheelWedgeOutline",
                d: (0, ce.s)(WI, sI, ce.c, ce.e, ce.h)
              })]
            }), gI.map((II => {
              const RI = (0, ce.u)(II, sI);
              return (0, DI.jsx)("div", {
                className: VI()("PadRadialWheelSlot SmallTextBold", {
                  PadRadialWheelSlotPicked: II === WI
                }),
                style: {
                  left: `calc(50% + ${ce.b*Math.cos(RI)}rem)`,
                  top: `calc(50% + ${ce.b*Math.sin(RI)}rem)`
                },
                "aria-hidden": !0,
                children: TI(II)
              }, II)
            })), (0, DI.jsx)("div", {
              className: "EmoteWheelHint SmallTextBold",
              children: eI
            })]
          })
        })
      },
      qe = cT.d.length,
      Xe = () => {
        const {
          t: II
        } = (0, QI.H)(), RI = ze("chat", Zs.n), sI = (0, KT.p)();
        return (0, EQ.g)(Zs.l, (() => {
          RI.open || (0, le.g)() || (0, Ae.p)() || "inGame" !== MI.b.get("gameState") || (0, Ms.k)() || !(0, ds.c)() || RI.show()
        })), (0, EQ.g)(Zs.f, (II => {
          RI.open && RI.aim(II, qe)
        })), (0, EQ.g)(Zs.k, (() => {
          var II;
          if (!RI.open) return;
          const WI = RI.pickedRef.current;
          null !== WI ? cT.e.claim(performance.now()) && (RI.close(), null === (II = (0, ds.c)()) || void 0 === II || II.sendLine(sI[WI])) : RI.close()
        })), (0, EQ.g)(Zs.i, RI.close), RI.open ? (0, DI.jsx)(Je, {
          className: "QuickChatWheel",
          slotCount: qe,
          picked: RI.picked,
          slotLabel: II => sI[II],
          renderSlot: II => sI[II],
          centre: null !== RI.picked ? sI[RI.picked] : II("controller:quickChatPick")
        }) : null
      },
      we = () => {
        const {
          t: II
        } = (0, QI.H)(), RI = ze("actionButton", Ae.s), [sI, WI] = (0, iI.useState)([]);
        if ((0, EQ.g)(Ae.k, (II => {
            RI.open || (0, le.g)() || (0, Zs.e)() || "inGame" !== MI.b.get("gameState") || (0, Ms.k)() || (WI(II), RI.show())
          })), (0, EQ.g)(Ae.d, (II => {
            RI.open && RI.aim(II, sI.length)
          })), (0, EQ.g)(Ae.i, (() => {
            if (!RI.open) return;
            const II = RI.pickedRef.current;
            RI.close(), null !== II && OI.m.QA(Ae.m, sI[II])
          })), (0, EQ.g)(Ae.f, RI.close), !RI.open) return null;
        const TI = null !== RI.picked ? sI[RI.picked] : null;
        return (0, DI.jsx)(Je, {
          className: "ActionWheel",
          slotCount: sI.length,
          picked: RI.picked,
          slotLabel: RI => {
            const WI = sI[RI];
            return "reload" === WI.kind ? II("controller:gameplayReload") : "customButton" === WI.kind ? WI.description || WI.icon : "touchButton" === WI.kind && "string" === typeof WI.label ? WI.label : ""
          },
          renderSlot: II => (0, DI.jsx)(KQ, {
            action: sI[II]
          }),
          centre: TI ? (0, DI.jsx)(KQ, {
            action: TI
          }) : II("controller:actionWheelPick")
        })
      };
    var Ee = sI(117);
    const ke = () => ((0, iI.useEffect)((() => {
        var II, RI;
        const sI = (0, wI.l)(document.getElementById("root")),
          WI = (0, zI.f)(),
          QI = (() => {
            const II = [OI.m.subscribe(WQ.f, (() => {
                gQ("blockBreak")
              })), OI.m.subscribe("damagedByOtherPlayer", (() => {
                gQ("damage")
              })), OI.m.subscribe("yourAttackHit", (II => {
                let {
                  hitSelf: RI
                } = II;
                RI || gQ("hit")
              }))],
              RI = eI.g.onActivePadChanged((II => {
                II && gQ("connect")
              }));
            return () => {
              for (const RI of II) OI.m.unsubscribe(RI);
              RI()
            }
          })(),
          TI = (() => {
            const II = new zQ({
              getVisitId: cQ.getVisitSessionId,
              peekVisitId: cQ.peekVisitSessionId,
              readReportedVisitId: () => {
                const II = AQ.n.getItem(JQ);
                return "string" === typeof II ? II : null
              },
              writeReportedVisitId: II => {
                AQ.n.setItem(JQ, II)
              },
              isPadActive: zI.k,
              getPadFamily: () => {
                var II, RI;
                return null !== (II = null === (RI = eI.g.getActivePad()) || void 0 === RI ? void 0 : RI.family) && void 0 !== II ? II : null
              },
              canReport: OQ.isBloxdGa4Ready,
              getInputType: lQ.e,
              cA: OQ.logControllerUsedToGtag
            });
            let RI = 0,
              sI = null;
            const WI = QI => {
                null === sI && ("notReady" !== II.check(QI) || null !== sI || RI >= 20 || (RI++, sI = setTimeout((() => {
                  sI = null, WI(!1)
                }), 3e3)))
              },
              QI = OI.m.subscribe("appManagerUpdated|activeInputDevice", (() => {
                WI(!0)
              })),
              TI = (0, cQ.onVisitStarted)((() => {
                RI = 0, WI(!0)
              }));
            return () => {
              OI.m.unsubscribe(QI), TI(), null !== sI && clearTimeout(sI)
            }
          })(),
          gI = eI.g.onFrame(((II, RI, sI) => {
            const WI = (0, zI.q)(II, sI);
            AI.e.dispatch(II, RI, WI)
          }));
        let lI = null !== (II = null === (RI = eI.g.getActivePad()) || void 0 === RI ? void 0 : RI.family) && void 0 !== II ? II : null;
        const JI = eI.g.onActivePadChanged((II => {
            var RI, sI;
            (AI.e.reset(), (0, zI.w)(), OI.m.QA(eI.e, II), (null !== (RI = null === II || void 0 === II ? void 0 : II.family) && void 0 !== RI ? RI : null) !== lI) && (lI = null !== (sI = null === II || void 0 === II ? void 0 : II.family) && void 0 !== sI ? sI : null, OI.m.QA(cI.b, (0, cI.g)()));
            !II && (0, zI.k)() && (0, zI.z)(MI.b.get("isTouchScreen") ? "touch" : "keyboardMouse")
          })),
          qI = () => {
            "visible" !== document.visibilityState && AI.e.clear()
          },
          XI = () => {
            AI.e.clear()
          };
        document.addEventListener("visibilitychange", qI), window.addEventListener("blur", XI), eI.g.start(), (0, MQ.n)();
        const EI = null;
        return () => {
          sI(), WI(), QI(), TI(), gI(), JI(), document.removeEventListener("visibilitychange", qI), window.removeEventListener("blur", XI), eI.g.stop(), null === EI || void 0 === EI || EI()
        }
      }), []), (0, DI.jsxs)("div", {
        className: "ControllerRoot",
        children: [(0, DI.jsx)(CQ, {}), (0, DI.jsx)(YQ, {}), (0, DI.jsx)(UQ, {}), (0, DI.jsx)(FT, {}), (0, DI.jsx)(Oe, {}), (0, DI.jsx)(Xe, {}), (0, DI.jsx)(we, {})]
      })),
      be = () => Ee.featureFlags.useControllerSupport ? (0, DI.jsx)(ke, {}) : null;
    var xe = sI(10203),
      Se = sI(10832);
    const He = new Set(MQ.k),
      pe = II => `${Se.m}${(0,cI.j)()}/${II}`,
      ve = II => {
        if (!(0, Se.l)(II)) return null;
        const [RI, sI] = II.slice(Se.m.length).split("/");
        return (0, xe.f)(RI) && He.has(sI) ? (0, MQ.i)(RI, sI) : null
      };
    var Ke = sI(10838);
    const re = () => {
        const {
          t: II
        } = (0, QI.H)(), RI = (0, zI.A)(), {
          gameState: sI,
          isUiHidden: WI
        } = (0, MI.n)(["gameState", "isUiHidden"]), {
          hideButtonHints: TI,
          sneakMode: eI
        } = (0, cI.r)(), [gI, OI] = (0, iI.useState)(Ke.b);
        return (0, EQ.g)(LQ.v, OI), RI && !WI && "inGame" === sI && gI ? (0, DI.jsxs)("div", {
          className: "PadSneakChip SmallTextBold",
          children: [!TI && (0, DI.jsx)(pQ, {
            glyph: (0, lI.h)("toggle" === eI ? "sneak" : "sneakToggle")
          }), (0, DI.jsx)("span", {
            children: II("controller:gameplaySneaking")
          })]
        }) : null
      },
      de = 12,
      je = II => {
        let {
          trigger: RI,
          className: sI,
          children: WI
        } = II;
        const QI = (0, iI.useRef)(null);
        return (0, iI.useEffect)((() => {
          let II = 0;
          const sI = rI(RI, "y"),
            WI = () => {
              II = requestAnimationFrame(WI);
              const TI = QI.current;
              if (!TI || null === RI || void 0 === RI || !RI.isConnected) return;
              const {
                left: eI,
                top: gI
              } = function(II, RI, sI) {
                let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                  QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const TI = II.left + II.width / 2,
                  eI = Math.max(de, sI.width - de - RI.width),
                  gI = Math.min(Math.max(TI - RI.width / 2, de), eI),
                  MI = sI.height - WI;
                let OI = 0,
                  lI = MI;
                if (QI) {
                  const II = Math.max(0, QI.top),
                    WI = Math.min(MI, QI.bottom);
                  WI - II >= Math.max(sI.height / 2, RI.height + 24) && (OI = II, lI = WI)
                }
                const AI = II.top + II.height / 2 < (OI + lI) / 2 ? lI - de - RI.height : OI + de;
                return {
                  left: gI,
                  top: Math.max(de, AI)
                }
              }(RI.getBoundingClientRect(), {
                width: TI.offsetWidth,
                height: TI.offsetHeight
              }, {
                width: window.innerWidth,
                height: window.innerHeight
              }, parseFloat(document.documentElement.style.getPropertyValue(fT)) || 0, null !== sI && void 0 !== sI && sI.isConnected ? sI.getBoundingClientRect() : null);
              TI.style.transform = `translate3d(${Math.round(eI)}px, ${Math.round(gI)}px, 0)`, TI.style.visibility = "visible"
            };
          return WI(), () => {
            cancelAnimationFrame(II)
          }
        }), [RI]), (0, DI.jsx)("div", {
          ref: QI,
          className: sI,
          style: {
            position: "fixed",
            left: 0,
            top: 0,
            visibility: "hidden"
          },
          children: WI
        })
      };
    var ne = sI(1747),
      Ze = sI(10841),
      Le = sI(1829),
      Ce = sI(10843),
      Fe = sI(10848);
    const ie = {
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
      me = () => {
        const {
          t: II
        } = (0, QI.H)(), RI = (0, zI.A)(), sI = (0, Ze.c)(), WI = (0, BQ.f)("_tasks"), TI = (0, BQ.f)("_availableLeaderboards");
        if (!RI) return null;
        const eI = (II => {
          let {
            hasShop: RI,
            hasTasksOrLeaderboards: sI,
            canInvite: WI
          } = II;
          const QI = [];
          return RI && QI.push("shop"), sI && QI.push("tasks"), WI && QI.push("invite"), QI.push("leave"), QI
        })({
          hasShop: sI,
          hasTasksOrLeaderboards: !(!WI && !TI),
          canInvite: !!Ee.featureFlags.canUseInviteLinks
        });
        return (0, DI.jsx)("div", {
          className: "PadLobbyShortcuts",
          children: eI.map((RI => {
            const {
              icon: sI,
              labelKey: WI
            } = ie[RI], QI = "leave" === RI ? Le.R : Le.g;
            return (0, DI.jsx)(QI, {
              className: "PadLobbyShortcut",
              onClick: () => {
                (II => {
                  switch (II) {
                    case "shop":
                      return OI.m.QA(Fe.g), void MI.b.set({
                        openEverythingMenuName: gs.p.SHOP
                      });
                    case "tasks":
                      return void OI.m.QA("toggleMenu", "retentionFeatures");
                    case "invite":
                      return void OI.m.QA("toggleMenu", "inviteLink");
                    case "leave":
                      (0, Ce.b)()
                  }
                })(RI)
              },
              children: (0, DI.jsxs)("div", {
                className: "PadLobbyShortcutInner",
                children: [(0, DI.jsx)(ne.b, {
                  name: sI
                }), (0, DI.jsx)("span", {
                  children: II(WI)
                })]
              })
            }, RI)
          }))
        })
      };
    var Ve = sI(2421);
    const De = JI.D,
      Be = ["forward", "backward", "left", "right", "sprint"],
      te = II => II.ctrlKey || II.altKey || "Alt" === II.key || "ArrowUp" === II.key || "ArrowDown" === II.key || "Tab" === II.code || "/" === II.key || "Slash" === II.code;
    class fe {
      constructor() {
        this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(JI.V).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
      }
      setArmed(II) {
        this.armed = II
      }
      blocksGameplay() {
        return this.armed || this.consumeNextFrame
      }
      onKeyDown(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return !this.armed || RI ? !II.repeat && this.swallowedKeys.delete(II.code) ? {
          swallow: !1,
          continues: !1
        } : {
          swallow: this.swallowedKeys.has(II.code),
          continues: !1
        } : "Escape" === II.key || II.repeat && !this.swallowedKeys.has(II.code) ? {
          swallow: !1,
          continues: !1
        } : sI ? {
          swallow: !1,
          continues: !0
        } : (this.swallowedKeys.add(II.code), {
          swallow: !0,
          continues: (0, zI.j)(II)
        })
      }
      onKeyUp(II) {
        return this.swallowedKeys.delete(II.code)
      }
      forgetKeys() {
        this.swallowedKeys.clear()
      }
      onPadFrame(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          WI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const QI = (0, JI.v)(II.values, this.previousHeld),
          TI = null === sI ? -1 : (0, JI.p)(sI),
          eI = TI >= 0 && QI[TI] && !this.previousHeld[TI],
          gI = QI.some(((II, RI) => II && !this.previousHeld[RI] && RI !== TI)),
          MI = Math.hypot(II.leftStick.x, II.leftStick.y) >= De,
          OI = Math.hypot(II.rightStick.x, II.rightStick.y) >= De,
          lI = MI && !this.leftStickWasPressed || OI && !this.rightStickWasPressed;
        this.previousHeld = QI, this.leftStickWasPressed = MI, this.rightStickWasPressed = OI;
        let AI = !1;
        this.consumeNextFrame && (this.consumeNextFrame = !1, AI = !0);
        const cI = !RI && eI && !WI,
          zI = !cI && this.armed && !RI && (gI || lI);
        return (cI || zI) && (this.consumeNextFrame = !0, this.consumeAfterContinue = zI, AI = !0), {
          continues: zI,
          back: cI,
          consumeHeld: AI
        }
      }
      consumeLeavesMoveStick() {
        return this.consumeAfterContinue
      }
    }
    const Ye = new Set([...Ve.l, ...Ve.G]),
      Ue = II => ((II, RI, sI) => {
        const WI = Object.keys(RI).filter((WI => !sI.has(WI) && RI[WI].includes(II)));
        return WI.length > 0 && WI.every((II => Be.includes(II)))
      })(II, Ve.w, Ye),
      Ge = (II, RI, sI) => {
        const WI = new fe,
          QI = II => {
            if (!II.isTrusted) return;
            const {
              swallow: sI,
              continues: QI
            } = WI.onKeyDown(II, !(0, zI.E)(II) || (0, sQ.d)() || (0, Ms.k)(), Ue(II.code));
            sI && (II.stopImmediatePropagation(), te(II) && II.preventDefault()), QI && ((0, zI.z)("keyboardMouse"), RI())
          },
          TI = II => {
            II.isTrusted && WI.onKeyUp(II) && (II.stopImmediatePropagation(), te(II) && II.preventDefault())
          },
          gI = () => {
            WI.forgetKeys()
          };
        window.addEventListener("keydown", QI, !0), window.addEventListener("keyup", TI, !0), window.addEventListener("blur", gI);
        const MI = eI.g.onFrame((II => {
            const QI = AI.e.getActiveConsumerName(),
              TI = sI(),
              eI = TI ? (0, lI.h)("menuBack") : null,
              gI = null !== QI && "gameplay" !== QI,
              {
                continues: MI,
                back: OI,
                consumeHeld: JI
              } = WI.onPadFrame(II, gI, eI, (0, zI.m)(II));
            if (JI) {
              const II = (0, cI.g)().swapSticks ? "right" : "left";
              AI.e.consumeAllHeld(WI.consumeLeavesMoveStick() ? II : null)
            }
            OI ? null === TI || void 0 === TI || TI() : MI && RI()
          })),
          OI = (0, sQ.h)(`pressToContinue:${II}`, (() => WI.blocksGameplay()));
        return {
          setArmed: II => {
            WI.setArmed(II)
          },
          dispose: () => {
            window.removeEventListener("keydown", QI, !0), window.removeEventListener("keyup", TI, !0), window.removeEventListener("blur", gI), MI(), OI()
          }
        }
      };
    var ue = sI(6658),
      Ne = sI(5365),
      ae = sI(5064),
      oe = sI(10210);
    const Pe = II => {
        let {
          text: RI
        } = II;
        return (0, DI.jsx)("div", {
          className: "ControllerSettingsHeading",
          children: RI
        })
      },
      ye = II => {
        let {
          label: RI,
          hint: sI,
          options: WI,
          value: TI,
          onChange: eI
        } = II;
        const {
          t: gI
        } = (0, QI.H)();
        return (0, DI.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, DI.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: [(0, DI.jsxs)("div", {
              className: "ControllerChoiceText",
              children: [(0, DI.jsx)("div", {
                className: "SliderText",
                children: RI
              }), sI && (0, DI.jsx)("div", {
                className: "ControllerSettingsHint",
                children: sI
              })]
            }), (0, DI.jsx)(ae.b, {
              options: WI.map((II => ({
                label: "label" in II ? II.label : gI(II.labelKey),
                value: II.value
              }))),
              value: TI,
              onChange: II => {
                eI(II.value)
              }
            })]
          })
        })
      },
      he = II => {
        let {
          settingKey: RI,
          label: sI,
          range: WI,
          format: QI
        } = II;
        const TI = (0, cI.r)();
        return (0, DI.jsx)(ue.j, {
          name: sI,
          min: WI.min,
          max: WI.max,
          step: WI.step,
          padStep: WI.step,
          initValue: TI[RI],
          format: QI,
          onChange: II => {
            (0, cI.n)({
              [RI]: (0, oe.x)(II, WI)
            })
          }
        })
      };
    var Ig = sI(10856),
      Rg = sI(10860);
    const sg = II => II instanceof DOMException && ("SecurityError" === II.name || "NotAllowedError" === II.name),
      Wg = II => {
        const [RI] = [...II.controllers].sort(((II, RI) => Rg.r[II] - Rg.r[RI]));
        return Rg.o[RI]
      },
      Qg = II => {
        (0, Ig.d)().allowPhoneMotion().catch((RI => {
          II && sg(RI) ? II() : console.warn("Could not enable the motion sensor", RI)
        }))
      },
      Tg = {
        waiting: "controller:settingsGyroPhoneWaiting",
        noSensor: "controller:settingsGyroPhoneNoSensor",
        on: "controller:settingsGyroPhoneOn",
        denied: "controller:settingsGyroPhoneDenied"
      },
      eg = II => {
        let {
          status: RI
        } = II;
        const {
          t: sI
        } = (0, QI.H)(), [WI, TI] = (0, iI.useState)(null), eI = `${RI.controllers.join(",")}|${RI.phoneMotion}`;
        (0, iI.useEffect)((() => {
          TI(null)
        }), [eI]);
        const gI = () => {
          (0, Ig.d)().connectController().then((II => {
            TI(II > 0 ? "openFailed" : null)
          })).catch((II => {
            sg(II) ? TI("needsClick") : console.warn("Could not connect motion controller", II)
          }))
        };
        if (RI.hidSupported) {
          let II = sI("controller:settingsGyroConnectHint");
          return "needsClick" === WI ? II = sI("controller:settingsGyroConnectNeedsClick") : "openFailed" === WI ? II = sI("controller:settingsGyroOpenFailed") : RI.controllers.length > 0 && (II = sI("controller:settingsGyroConnected", {
            name: Wg(RI)
          })), (0, DI.jsx)("div", {
            className: "SettingBox ControllerChoiceSetting",
            children: (0, DI.jsxs)("div", {
              className: "ControllerChoiceRow",
              children: [(0, DI.jsx)("div", {
                className: "ControllerSettingsHint",
                children: II
              }), (0, DI.jsx)(Le.g, {
                onClick: gI,
                children: sI("controller:settingsGyroConnect")
              })]
            })
          })
        }
        if ("needsPermission" === RI.phoneMotion) return (0, DI.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, DI.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: ["needsTap" === WI && (0, DI.jsx)("div", {
              className: "ControllerSettingsHint",
              children: sI("controller:settingsGyroAllowNeedsTap")
            }), (0, DI.jsx)(Le.g, {
              onClick: () => {
                Qg((() => {
                  TI("needsTap")
                }))
              },
              children: sI("controller:settingsGyroAllowMotion")
            })]
          })
        });
        const MI = Tg[RI.phoneMotion];
        return MI ? (0, DI.jsx)("div", {
          className: "ControllerSettingsHint",
          children: sI(MI)
        }) : null
      },
      gg = () => {
        const {
          t: II
        } = (0, QI.H)(), RI = (0, cI.r)(), sI = (0, Ig.g)(), WI = (0, zI.B)(), TI = !sI.hidSupported && sI.phoneSupported && !sI.padConnected, eI = (sI.hidSupported || sI.phoneSupported) && !TI, gI = (0, lI.h)("pause");
        return (0, DI.jsxs)(DI.Fragment, {
          children: [(0, DI.jsx)(Pe, {
            text: II("controller:settingsGyro")
          }), TI && (0, DI.jsx)("div", {
            className: "ControllerSettingsHint",
            children: II("controller:settingsGyroPhoneNeedsController")
          }), !eI && !TI && (0, DI.jsx)("div", {
            className: "ControllerSettingsHint",
            children: II(sI.hidBlocked || sI.phoneBlocked ? "controller:settingsGyroBlocked" : "controller:settingsGyroUnsupported")
          }), eI && (0, DI.jsx)(ue.e, {
            label: II(sI.hidSupported ? "controller:settingsGyroToggle" : "controller:settingsGyroTogglePhone"),
            checked: RI.gyroAiming,
            onClick: II => {
              var RI, sI;
              (0, cI.n)({
                gyroAiming: II
              });
              const WI = null === (RI = null === (sI = navigator.userActivation) || void 0 === sI ? void 0 : sI.isActive) || void 0 === RI || RI;
              if (!II || !WI) return;
              const QI = (0, Ig.d)(),
                TI = QI.getStatus();
              TI.hidSupported ? QI.connectControllerIfNoneGranted().catch((II => {
                console.warn("Motion controller picker unavailable", II)
              })) : "needsPermission" === TI.phoneMotion && Qg()
            },
            circleInfoText: II(sI.hidSupported ? "controller:settingsGyroToggleInfo" : "controller:settingsGyroToggleInfoPhone")
          }), eI && sI.hidSupported && (0, DI.jsx)("div", {
            className: "ControllerSettingsHint",
            children: II("controller:settingsGyroSteamHint")
          }), eI && RI.gyroAiming && (0, DI.jsxs)(DI.Fragment, {
            children: [(0, DI.jsx)(eg, {
              status: sI
            }), (0, DI.jsx)(he, {
              settingKey: "gyroSensitivity",
              label: II("controller:settingsGyroSensitivity"),
              range: oe.S,
              format: oe.I
            }), (0, DI.jsx)(ye, {
              label: II("controller:settingsGyroActivation"),
              hint: "aiming" === RI.gyroActivation && (0, DI.jsx)(Ne.e, {
                text: II("controller:settingsGyroAimingHint", {
                  button: Ne.i
                }),
                glyph: (0, lI.h)("use")
              }),
              options: oe.O,
              value: RI.gyroActivation,
              onChange: II => {
                (0, cI.n)({
                  gyroActivation: II
                })
              }
            }), "button" === RI.gyroActivation && (0, DI.jsx)(ye, {
              label: II("controller:settingsGyroButton"),
              hint: II("controller:settingsGyroButtonHint"),
              options: oe.v.filter((II => II !== gI || II === RI.gyroButton)).map((II => ({
                label: HQ(WI, II),
                value: II
              }))),
              value: RI.gyroButton,
              onChange: II => {
                (0, cI.n)({
                  gyroButton: II
                })
              }
            })]
          })]
        })
      };
    var Mg = sI(2362);
    const Og = () => {
      const {
        t: II
      } = (0, QI.H)(), RI = (0, cI.r)(), sI = (0, zI.B)();
      return (0, DI.jsxs)(DI.Fragment, {
        children: [(0, DI.jsx)(Pe, {
          text: II("controller:settingsAccessibility")
        }), (0, DI.jsx)(ue.e, {
          label: II("controller:settingsSwapConfirmBack"),
          checked: (0, lI.I)(RI.swapConfirmBack, sI),
          onClick: II => {
            (0, cI.n)({
              swapConfirmBack: II === (0, lI.I)(null, sI) ? null : II
            }), Mg.d.showMessage({
              translationKey: "controller:settingsSwapToast"
            })
          },
          circleInfoText: II("controller:settingsSwapConfirmBackInfo")
        }), (0, DI.jsx)(ye, {
          label: II("controller:settingsButtonRepeat"),
          hint: II("controller:settingsButtonRepeatHint"),
          options: oe.s,
          value: RI.buttonRepeat,
          onChange: II => {
            (0, cI.n)({
              buttonRepeat: II
            })
          }
        }), (0, DI.jsx)(ye, {
          label: II("controller:settingsTapHoldTime"),
          hint: II("controller:settingsTapHoldTimeHint"),
          options: oe.rb,
          value: RI.tapHoldTime,
          onChange: II => {
            (0, cI.n)({
              tapHoldTime: II
            })
          }
        }), (0, DI.jsx)(ye, {
          label: II("controller:settingsEmoteButton"),
          hint: II("wheel" === RI.emoteButton ? "controller:settingsEmoteButtonWheelHint" : "controller:settingsEmoteButtonTapHoldHint"),
          options: oe.D,
          value: RI.emoteButton,
          onChange: II => {
            (0, cI.n)({
              emoteButton: II
            })
          }
        }), (0, DI.jsx)(ye, {
          label: II("controller:settingsAttackMode"),
          hint: II("toggle" === RI.attackMode ? "controller:settingsAttackToggleHint" : "controller:settingsAttackHoldHint"),
          options: oe.p,
          value: RI.attackMode,
          onChange: II => {
            (0, cI.n)({
              attackMode: II
            })
          }
        }), (0, DI.jsx)(ue.e, {
          label: II("controller:settingsLargePointer"),
          checked: RI.largePointer,
          onClick: II => {
            (0, cI.n)({
              largePointer: II
            })
          },
          circleInfoText: II("controller:settingsLargePointerInfo")
        })]
      })
    };
    var lg = sI(10867);
    const Ag = new class {
        constructor(II) {
          this.router = II, this.current = null
        }
        claim(II, RI) {
          const sI = this.current;
          sI && (this.current = null, sI.release(), sI.onTakenOver());
          const WI = this.router.register({
              ...II,
              name: "capture"
            }),
            QI = {
              release: WI,
              onTakenOver: RI
            };
          return this.current = QI, () => {
            this.current === QI && (this.current = null), WI()
          }
        }
      }(AI.e),
      cg = II => {
        (0, iI.useEffect)((() => {
          if (!II) return;
          const RI = II();
          let sI = !1;
          const WI = () => {
              sI || (sI = !0, RI.onEnd())
            },
            QI = Ag.claim({
              isActive: () => !sI,
              onFrame: II => {
                RI.onFrame(II, WI)
              }
            }, WI),
            TI = void 0 === RI.timeoutMs ? void 0 : window.setTimeout(WI, RI.timeoutMs),
            eI = II => {
              "Escape" === II.key && (II.preventDefault(), II.stopPropagation(), WI())
            };
          return window.addEventListener("keydown", eI, !0), () => {
            sI = !0, QI(), window.clearTimeout(TI), window.removeEventListener("keydown", eI, !0)
          }
        }), [II])
      },
      zg = II => {
        let {
          row: RI,
          capturing: sI,
          onCapture: WI,
          holdFillRef: TI,
          onRebind: eI,
          swapped: gI
        } = II;
        const {
          t: MI
        } = (0, QI.H)();
        if ("fixed" === RI.kind) return (0, DI.jsx)("div", {
          className: "ControlRow PadControlRow PadControlRowFixed",
          children: (0, DI.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, DI.jsx)("div", {
              className: "ControlName",
              children: MI(RI.labelKey)
            }), (0, DI.jsx)("div", {
              className: "ControlBindingsContainer",
              children: (0, DI.jsx)("div", {
                className: "ControlBindingsList",
                children: (0, DI.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  children: (0, DI.jsx)(pQ, {
                    glyph: "move" === RI.stick ? (0, lI.u)() : (0, lI.s)()
                  })
                })
              })
            })]
          })
        });
        const {
          action: OI
        } = RI, AI = (0, lI.h)(OI), cI = (0, lI.l)(OI), zI = AI !== cI && (0, lI.b)(OI, cI);
        return (0, DI.jsxs)("div", {
          className: VI()("ControlRow PadControlRow", {
            Capturing: sI
          }),
          children: [(0, DI.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, DI.jsx)("div", {
              className: "ControlName",
              children: MI(oe.j[OI])
            }), (0, DI.jsxs)("div", {
              className: "ControlBindingsContainer",
              children: [!sI && (0, DI.jsxs)("div", {
                className: "ControlBindingsList",
                children: [(0, DI.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    WI(OI)
                  },
                  children: (0, DI.jsx)(pQ, {
                    glyph: AI
                  })
                }), zI && (0, DI.jsx)("div", {
                  className: "ControlBinding PadBindingReset",
                  title: MI("controller:settingsReset"),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    eI(OI, cI)
                  },
                  children: (0, DI.jsx)(ne.b, {
                    name: "arrows-rotate"
                  })
                })]
              }), sI && (0, DI.jsxs)("div", {
                className: "ControlBindingAddInput",
                children: [(0, DI.jsxs)("div", {
                  className: "PadCaptureBox",
                  children: [(0, DI.jsx)("span", {
                    children: MI("controller:settingsCapturePrompt")
                  }), (0, DI.jsx)("div", {
                    ref: TI,
                    className: "PadCaptureHoldFill"
                  })]
                }), (0, DI.jsx)("div", {
                  className: "ControlBindingAddCancel",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    WI(null)
                  },
                  children: "\xd7"
                })]
              }), sI && (0, DI.jsx)("div", {
                className: "PadCaptureHint",
                children: (0, DI.jsx)(Ne.e, {
                  text: MI((0, lI.b)(OI, (0, lI.h)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
                    button: Ne.i
                  }),
                  glyph: (0, lI.h)("menuBack")
                })
              })]
            })]
          }), gI.map((II => (0, DI.jsx)("div", {
            className: "ControlRowWarning PadSwapNotice",
            children: (0, DI.jsx)(Ne.e, {
              text: MI("controller:settingsSwapNotice", {
                action: MI(oe.j[II]),
                button: Ne.i
              }),
              glyph: (0, lI.h)(II)
            })
          }, II))), sI && (0, DI.jsx)("div", {
            className: "PadCaptureTimer",
            style: {
              animationDuration: `${oe.w}ms`
            }
          })]
        })
      },
      Jg = [],
      qg = II => {
        let {
          layoutSetting: RI
        } = II;
        const {
          t: sI
        } = (0, QI.H)(), WI = (0, cI.r)();
        (0, zI.B)();
        const TI = (0, iI.useRef)(null),
          [eI, gI] = (0, iI.useState)(null),
          MI = (0, iI.useCallback)(((II, RI) => {
            const sI = (0, cI.g)().bindings;
            (0, lI.B)(II, RI);
            const WI = (0, lI.w)(sI, II);
            gI(WI.length > 0 ? {
              action: II,
              swapped: WI
            } : null)
          }), []),
          [OI, qI] = ((II, RI) => {
            const [sI, WI] = (0, iI.useState)(null), QI = (0, iI.useMemo)((() => sI ? () => {
              const QI = (0, lI.h)("menuBack"),
                TI = new oe.e(QI, (0, lI.h)("menuConfirm"), (II => (0, lI.b)(sI, II)));
              return {
                onFrame: (WI, eI) => {
                  var gI;
                  const MI = WI.frame.timestampMs,
                    OI = TI.update({
                      ...WI,
                      isDown: II => (0, JI.J)(WI.frame.values, II)
                    }, MI);
                  null === (gI = II.current) || void 0 === gI || gI.style.setProperty("width", 100 * TI.getBindHoldProgress(MI) + "%"), OI && ("bind" === OI.kind ? (AI.e.consumeButton(OI.button), RI(sI, OI.button)) : AI.e.consumeButton(QI), eI())
                },
                onEnd: () => {
                  WI(null)
                },
                timeoutMs: oe.w
              }
            } : null), [sI, II, RI]);
            return cg(QI), [sI, WI]
          })(TI, MI),
          XI = II => {
            II && gI(null), qI(II)
          };
        (0, iI.useEffect)((() => {
          if (!eI) return;
          const II = window.setTimeout((() => {
            gI(null)
          }), oe.nb);
          return () => {
            window.clearTimeout(II)
          }
        }), [eI]);
        const wI = !WI.swapSticks && 0 === Object.keys(WI.bindings).length;
        return (0, DI.jsxs)("div", {
          className: "ControlsContainer PadControlsContainer",
          children: [(0, DI.jsx)("div", {
            className: "SliderText",
            children: sI("controller:settingsRemap")
          }), (0, DI.jsx)("div", {
            className: "ControllerSettingsHint",
            children: sI("controller:settingsRemapHint")
          }), (0, DI.jsx)(Le.R, {
            className: "ResetBindingsButton PadResetAllButton",
            disabled: wI,
            onClick: () => {
              XI(null), gI(null), (0, lI.E)()
            },
            children: sI("controller:settingsResetAll")
          }), RI, oe.hb.map(((II, RI) => (0, DI.jsx)(lg.c, {
            title: sI(II.titleKey),
            defaultOpen: 0 === RI,
            children: II.rows.map((II => (0, DI.jsx)(zg, {
              row: II,
              capturing: "action" === II.kind && II.action === OI,
              onCapture: XI,
              holdFillRef: TI,
              onRebind: MI,
              swapped: "action" === II.kind && (null === eI || void 0 === eI ? void 0 : eI.action) === II.action ? eI.swapped : Jg
            }, "action" === II.kind ? II.action : II.labelKey)))
          }, II.titleKey)))]
        })
      },
      Xg = II => {
        let {
          deadzone: RI,
          dotRef: sI,
          labelKey: WI
        } = II;
        const {
          t: TI
        } = (0, QI.H)();
        return (0, DI.jsxs)("div", {
          className: "ControllerTesterStick",
          children: [(0, DI.jsxs)("div", {
            className: "ControllerTesterStickCircle",
            children: [(0, DI.jsx)("div", {
              className: "ControllerTesterDeadzone",
              style: {
                width: 100 * RI + "%",
                height: 100 * RI + "%"
              }
            }), (0, DI.jsx)("div", {
              ref: sI,
              className: "ControllerTesterDot"
            })]
          }), (0, DI.jsx)("div", {
            className: "ControllerTesterStickLabel",
            children: TI(WI)
          })]
        })
      },
      wg = (II, RI, sI, WI) => {
        var QI;
        II && (II.style.left = 50 + 50 * Math.max(-1, Math.min(1, RI.x)) + "%", II.style.top = 50 + 50 * Math.max(-1, Math.min(1, RI.y)) + "%", null === (QI = II.parentElement) || void 0 === QI || QI.classList.toggle("Active", WI || Math.hypot(RI.x, RI.y) > sI))
      },
      Eg = II => {
        const RI = {
            deadzone: II.moveDeadzone,
            labelKey: "controller:settingsActionMove"
          },
          sI = {
            deadzone: II.lookDeadzone,
            labelKey: "controller:settingsActionLook"
          };
        return II.swapSticks ? {
          left: sI,
          right: RI
        } : {
          left: RI,
          right: sI
        }
      },
      kg = () => {
        const {
          t: II
        } = (0, QI.H)(), RI = (() => {
          const [II, RI] = (0, iI.useState)((() => eI.g.getActivePad()));
          return (0, EQ.g)(eI.e, (() => {
            RI(eI.g.getActivePad())
          })), II
        })(), sI = Eg((0, cI.r)()), WI = (0, iI.useRef)(null), TI = (0, iI.useRef)(null), gI = (0, iI.useRef)([]), MI = (0, iI.useRef)(null), OI = (0, iI.useRef)(null), [zI, qI] = (II => {
          const [RI, sI] = (0, iI.useState)(!1), WI = (0, iI.useMemo)((() => RI ? () => {
            const RI = (0, lI.h)("menuBack"),
              WI = new oe.h;
            return {
              onFrame: (sI, QI) => {
                var TI;
                const eI = WI.update({
                  pressed: sI.wasPressed(RI),
                  GO: sI.isHeld(RI)
                }, sI.frame.timestampMs);
                null === (TI = II.current) || void 0 === TI || TI.style.setProperty("width", 100 * eI + "%"), eI >= 1 && (AI.e.consumeButton(RI), QI())
              },
              onEnd: () => {
                sI(!1)
              }
            }
          } : null), [RI, II]);
          return cg(WI), [RI, sI]
        })(TI);
        (0, iI.useEffect)((() => {
          const II = II => {
            for (const sI of JI.Y) {
              const RI = (0, JI.p)(sI),
                WI = gI.current[RI];
              if (!WI) continue;
              const QI = II.values[RI];
              WI.classList.toggle("Pressed", QI >= JI.D), (0, JI.M)(RI) && WI.style.setProperty("--trigger-fill", `${Math.round(100*QI)}%`)
            }
            const RI = Eg((0, cI.g)());
            wg(MI.current, II.leftStick, RI.left.deadzone, II.values[(0, JI.p)("LS")] >= JI.D), wg(OI.current, II.rightStick, RI.right.deadzone, II.values[(0, JI.p)("RS")] >= JI.D)
          };
          return RI || II((0, JI.A)()), eI.g.onFrame(II)
        }), [RI]), (0, iI.useEffect)((() => {
          RI || qI(!1)
        }), [RI, qI]), (0, iI.useEffect)((() => {
          var II;
          zI && (null === (II = WI.current) || void 0 === II || II.scrollIntoView({
            block: "nearest"
          }))
        }), [zI]);
        const XI = oe.ab.find((II => II.value === (null === RI || void 0 === RI ? void 0 : RI.family)));
        return (0, DI.jsxs)("div", {
          ref: WI,
          className: VI()("SettingBox ControllerTester", {
            Testing: zI
          }),
          children: [(0, DI.jsxs)("div", {
            className: "ControllerTesterHeader",
            children: [(0, DI.jsxs)("div", {
              className: "ControllerTesterInfo",
              children: [RI && (0, DI.jsx)("div", {
                children: II("controller:settingsTesterFamily", {
                  family: XI ? II(XI.labelKey) : RI.family
                })
              }), RI && (0, DI.jsx)("div", {
                className: "ControllerTesterPadId",
                children: RI.id
              }), !RI && (0, DI.jsx)("div", {
                children: II("controller:settingsTesterNoPad")
              })]
            }), (RI || zI) && (0, DI.jsx)(Le.g, {
              className: "ControllerTesterToggle",
              onClick: () => {
                qI(!zI)
              },
              children: II(zI ? "controller:settingsTesterStop" : "controller:settingsTesterStart")
            })]
          }), RI && !zI && (0, DI.jsx)("div", {
            className: "ControllerSettingsHint",
            children: II("controller:settingsTesterHint")
          }), zI && (0, DI.jsxs)("div", {
            className: "ControllerTesterBanner",
            children: [(0, DI.jsx)(Ne.e, {
              text: II("controller:settingsTesterTesting", {
                button: Ne.i
              }),
              glyph: (0, lI.h)("menuBack")
            }), (0, DI.jsx)("div", {
              ref: TI,
              className: "ControllerTesterExitFill"
            })]
          }), (0, DI.jsxs)("div", {
            className: "ControllerTesterBody",
            children: [(0, DI.jsx)(Xg, {
              deadzone: sI.left.deadzone,
              dotRef: MI,
              labelKey: sI.left.labelKey
            }), (0, DI.jsx)("div", {
              className: "ControllerTesterButtons",
              children: JI.Y.map((II => {
                const sI = (0, JI.p)(II);
                return (0, DI.jsx)("div", {
                  ref: II => {
                    gI.current[sI] = II
                  },
                  className: (0, JI.M)(sI) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
                  children: (0, DI.jsx)(pQ, {
                    glyph: II,
                    family: null === RI || void 0 === RI ? void 0 : RI.family
                  })
                }, II)
              }))
            }), (0, DI.jsx)(Xg, {
              deadzone: sI.right.deadzone,
              dotRef: OI,
              labelKey: sI.right.labelKey
            })]
          })]
        })
      },
      bg = (0, iI.memo)((function() {
        const {
          t: II
        } = (0, QI.H)(), RI = (0, cI.r)(), [sI, WI] = (0, iI.useState)(!1);
        return (0, iI.useEffect)((() => {
          if (!sI) return;
          const II = window.setTimeout((() => {
            WI(!1)
          }), oe.nb);
          return () => {
            window.clearTimeout(II)
          }
        }), [sI]), (0, DI.jsxs)("div", {
          className: "SettingsMenuRightInner ControllerCategory",
          children: [(0, DI.jsx)(Pe, {
            text: II("controller:settingsLook")
          }), (0, DI.jsx)(he, {
            settingKey: "lookSensitivityX",
            label: II("controller:settingsLookSensitivityX"),
            range: oe.jb,
            format: oe.K
          }), (0, DI.jsx)(he, {
            settingKey: "lookSensitivityY",
            label: II("controller:settingsLookSensitivityY"),
            range: oe.jb,
            format: oe.K
          }), (0, DI.jsx)(he, {
            settingKey: "aimLookSensitivity",
            label: II("controller:settingsAimLookSensitivity"),
            range: oe.m,
            format: oe.K
          }), (0, DI.jsx)(ye, {
            label: II("controller:settingsLookCurve"),
            hint: II("controller:settingsLookCurveHint"),
            options: oe.Z,
            value: RI.lookCurve,
            onChange: II => {
              (0, cI.n)({
                lookCurve: II
              })
            }
          }), (0, DI.jsx)(ue.e, {
            label: II("controller:settingsInvertLookX"),
            checked: RI.invertLookX,
            onClick: II => {
              (0, cI.n)({
                invertLookX: II
              })
            }
          }), (0, DI.jsx)(ue.e, {
            label: II("controller:settingsInvertLookY"),
            checked: RI.invertLookY,
            onClick: II => {
              (0, cI.n)({
                invertLookY: II
              })
            }
          }), (0, DI.jsx)(he, {
            settingKey: "lookDeadzone",
            label: II("controller:settingsLookDeadzone"),
            range: oe.C,
            format: oe.E
          }), (0, DI.jsx)(gg, {}), (0, DI.jsx)(Pe, {
            text: II("controller:settingsMovement")
          }), (0, DI.jsx)(he, {
            settingKey: "moveDeadzone",
            label: II("controller:settingsMoveDeadzone"),
            range: oe.C,
            format: oe.E
          }), (0, DI.jsx)(ue.e, {
            label: II("controller:settingsAutoSprint"),
            checked: RI.autoSprint,
            onClick: II => {
              (0, cI.n)({
                autoSprint: II
              })
            },
            circleInfoText: II("controller:settingsAutoSprintInfo")
          }), (0, DI.jsx)(ye, {
            label: II("controller:settingsSneak"),
            options: oe.kb,
            value: RI.sneakMode,
            onChange: II => {
              (0, cI.n)({
                sneakMode: II
              })
            }
          }), (0, DI.jsx)(Pe, {
            text: II("controller:settingsButtons")
          }), (0, DI.jsx)(ye, {
            label: II("controller:settingsPromptFamily"),
            options: oe.ab,
            value: RI.promptFamily,
            onChange: II => {
              (0, cI.n)({
                promptFamily: II
              })
            }
          }), (0, DI.jsx)(ue.e, {
            label: II("controller:settingsHideButtonHints"),
            checked: RI.hideButtonHints,
            onClick: II => {
              (0, cI.n)({
                hideButtonHints: II
              })
            }
          }), (0, DI.jsx)(ue.e, {
            label: II("controller:settingsVibration"),
            checked: RI.vibration,
            onClick: II => {
              (0, cI.n)({
                vibration: II
              }), II && gQ("preview")
            }
          }), (0, DI.jsx)(he, {
            settingKey: "cursorSpeed",
            label: II("controller:settingsCursorSpeed"),
            range: oe.B,
            format: oe.K
          }), (0, DI.jsx)(ue.e, {
            label: II("controller:settingsCursorMagnetism"),
            checked: RI.cursorMagnetism,
            onClick: II => {
              (0, cI.n)({
                cursorMagnetism: II
              })
            }
          }), (0, DI.jsx)(ue.e, {
            label: II("controller:settingsMenuBackToCategories"),
            checked: RI.menuBackToCategories,
            onClick: II => {
              (0, cI.n)({
                menuBackToCategories: II
              })
            }
          }), (0, DI.jsx)(qg, {
            layoutSetting: (0, DI.jsxs)(DI.Fragment, {
              children: [lI.f.map((sI => (0, DI.jsx)(ue.e, {
                label: II(oe.W[sI]),
                checked: (0, lI.z)(sI, RI),
                onClick: II => {
                  WI(!(0, lI.L)(sI, II))
                }
              }, sI))), sI && (0, DI.jsx)("div", {
                className: "PadLayoutRefusedNotice",
                role: "status",
                children: II("controller:settingsLayoutRefusedToast")
              })]
            })
          }), (0, DI.jsx)(Og, {}), (0, DI.jsx)(Pe, {
            text: II("controller:settingsAlternatives")
          }), (0, DI.jsx)("div", {
            className: "ControllerSettingsHint",
            children: II("controller:settingsAlternativesHint")
          }), (0, DI.jsx)(ye, {
            label: II("controller:settingsMenuNavigation"),
            hint: II("controller:settingsMenuNavigationHint"),
            options: oe._,
            value: RI.menuNavigation,
            onChange: II => {
              (0, cI.n)({
                menuNavigation: II
              })
            }
          }), (0, DI.jsx)(ye, {
            label: II("controller:settingsInventoryNavigation"),
            hint: II("controller:settingsInventoryNavigationHint"),
            options: oe.V,
            value: RI.inventoryNavigation,
            onChange: II => {
              (0, cI.n)({
                inventoryNavigation: II
              })
            }
          }), (0, DI.jsx)(ye, {
            label: II("controller:settingsQuickChat"),
            hint: II("controller:settingsQuickChatHint"),
            options: oe.eb,
            value: RI.quickChat,
            onChange: II => {
              (0, cI.n)({
                quickChat: II
              })
            }
          }), (0, DI.jsx)(ye, {
            label: II("controller:settingsLeaderboardButton"),
            hint: II("controller:settingsLeaderboardButtonHint"),
            options: oe.Y,
            value: RI.leaderboardButton,
            onChange: II => {
              (0, cI.n)({
                leaderboardButton: II
              })
            }
          }), (0, DI.jsx)(Pe, {
            text: II("controller:settingsTester")
          }), (0, DI.jsx)(kg, {})]
        })
      }));
    (0, QI.e)(WI);
    for (const vg of (0, TI.q)()) vg.connected ? eI.g.handleConnectionEvent(vg) : eI.g.handleDisconnectionEvent(vg);
    const xg = () => null !== eI.g.getActivePad(),
      Sg = () => Qs.getState(),
      Hg = () => Qs.isSteppingSlots(),
      pg = (II, RI) => {
        const sI = RQ.getFocused();
        RQ.isActive() && sI && II.contains(sI) && RQ.setFocus(RI, {
          scroll: !1
        })
      }
  },
  10182: (II, RI, sI) => {
    sI.d(RI, {
      b: () => MI,
      e: () => OI
    });
    var WI = sI(1802),
      QI = sI(1797);
    const TI = {
        "054c": "playstation",
        "057e": "nintendo"
      },
      eI = "28de",
      gI = new Set(["1205"]),
      MI = (II, RI) => {
        const sI = (0, WI.e)(II);
        if ((null === sI || void 0 === sI ? void 0 : sI.vendor) === eI) return gI.has(sI.product) ? "steamdeck" : "xbox";
        if (sI && TI[sI.vendor]) return TI[sI.vendor];
        if ((0, QI.e)(II)) return "nintendo";
        const MI = `${II} ${null!==RI&&void 0!==RI?RI:""}`.toLowerCase();
        return /dualsense|dualshock|playstation|sony/.test(MI) ? "playstation" : /nintendo|switch|joy-con|pro controller/.test(MI) ? "nintendo" : /steam deck/.test(MI) ? "steamdeck" : "xbox"
      },
      OI = II => {
        var RI;
        return (null === (RI = (0, WI.e)(II)) || void 0 === RI ? void 0 : RI.vendor) === eI
      }
  },
  10215: (II, RI, sI) => {
    sI.d(RI, {
      e: () => OI,
      h: () => gI
    });
    var WI = sI(10173);
    const QI = ["capture", "keyboard", "wheel", "inventory", "cursor", "focus", "gameplay"],
      TI = new Set(["capture", "gameplay"]),
      eI = ["Up", "Down", "Left", "Right"],
      gI = II => eI.includes(II),
      MI = .25;
    const OI = new class {
      constructor() {
        this.consumers = new Map, this.activeName = null, this.GO = new Array(WI.V).fill(!1), this.previousHeld = new Array(WI.V).fill(!1), this.consumedButtons = new Array(WI.V).fill(!1), this.suppressedReleases = new Array(WI.V).fill(!1), this.wakeOwned = new Array(WI.V).fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.peek = null, this.lastFrame = (0, WI.A)()
      }
      register(II) {
        return this.consumers.has(II.name) && console.warn(`Controller consumer "${II.name}" registered twice; the newer one replaces it.`), this.consumers.set(II.name, II), () => {
          var RI;
          this.consumers.get(II.name) === II && (this.activeName === II.name ? (this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()) : (null === (RI = this.peek) || void 0 === RI ? void 0 : RI.over) === II.name && (this.peek = null), this.consumers.delete(II.name))
        }
      }
      getActiveConsumerName() {
        return this.activeName
      }
      isButtonHeld(II) {
        return this.GO[(0, WI.p)(II)]
      }
      getLastFrame() {
        return this.lastFrame
      }
      clear() {
        this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()
      }
      reset() {
        this.deactivateCurrent(), this.activeName = null, this.GO = new Array(WI.V).fill(!1), this.previousHeld = new Array(WI.V).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.lastFrame = (0, WI.A)()
      }
      dispatch(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.lastFrame = II, this.previousHeld = this.GO, this.GO = (0, WI.v)(II.values, this.previousHeld);
        for (let TI = 0; TI < WI.V; TI++) this.suppressedReleases[TI] = !this.GO[TI] && this.consumedButtons[TI], this.GO[TI] || (this.consumedButtons[TI] = !1), this.wakeOwned[TI] && (this.GO[TI] ? (this.consumedButtons[TI] = !0, this.wakeOwned[TI] = !1) : II.values[TI] < WI.S && (this.wakeOwned[TI] = !1));
        Math.hypot(II.leftStick.x, II.leftStick.y) < MI && (this.leftStickConsumed = !1), Math.hypot(II.rightStick.x, II.rightStick.y) < MI && (this.rightStickConsumed = !1);
        const QI = this.pickActive();
        if ((null === QI || void 0 === QI ? void 0 : QI.name) !== this.activeName) {
          var eI, gI, OI, lI, AI, cI;
          const II = this.activeName,
            RI = {
              left: !this.leftStickConsumed,
              right: !this.rightStickConsumed
            },
            sI = null !== (eI = null === QI || void 0 === QI || null === (gI = QI.peek) || void 0 === gI ? void 0 : gI.call(QI)) && void 0 !== eI ? eI : null,
            TI = null === II && !!sI && !(null === (OI = this.consumers.get(sI.over)) || void 0 === OI || !OI.onPeekFrame),
            MI = sI && (sI.over === II || TI) ? sI : null,
            zI = null !== this.peek && this.peek.over === (null === QI || void 0 === QI ? void 0 : QI.name) ? this.peek : null;
          this.deactivateCurrent(null !== MI, null !== zI), this.activeName = null !== (lI = null === QI || void 0 === QI ? void 0 : QI.name) && void 0 !== lI ? lI : null, null === II || this.handOffPending || this.consumeAllHeld();
          const JI = null === (AI = null !== MI && void 0 !== MI ? MI : zI) || void 0 === AI ? void 0 : AI.stick;
          "left" === JI && RI.left ? this.leftStickConsumed = !1 : "right" === JI && RI.right && (this.rightStickConsumed = !1), this.peek = MI, QI || null === II ? QI && (null === (cI = this.idleResume) || void 0 === cI ? void 0 : cI.name) === QI.name && (this.idleResume.left && (this.leftStickConsumed = !1), this.idleResume.right && (this.rightStickConsumed = !1)) : this.idleResume = {
            name: II,
            left: RI.left && this.leftStickConsumed,
            right: RI.right && this.rightStickConsumed
          }, QI && (this.idleResume = null);
          for (let QI = 0; QI < WI.V; QI++) this.previousHeld[QI] && !this.GO[QI] && (this.suppressedReleases[QI] = !0)
        }
        var zI, JI;
        (this.handOffPending = !1, QI) && (sI && !TI.has(QI.name) && this.consumeWakePress(QI), QI.onFrame(this.buildInput(II, RI, sI)), this.peek && (null === (zI = this.consumers.get(this.peek.over)) || void 0 === zI || null === (JI = zI.onPeekFrame) || void 0 === JI || JI.call(zI, this.buildInput(II, RI, !1, this.peek.stick))))
      }
      consumeWakePress(II) {
        for (let QI = 0; QI < WI.V; QI++) {
          var RI, sI;
          const TI = WI.Y[QI];
          (null !== (RI = null === (sI = II.wakePressActs) || void 0 === sI ? void 0 : sI.call(II, TI)) && void 0 !== RI ? RI : eI.includes(TI)) || (this.GO[QI] ? this.consumedButtons[QI] = !0 : this.lastFrame.values[QI] >= WI.P && (this.wakeOwned[QI] = !0))
        }
      }
      pickActive() {
        for (const II of QI) {
          const RI = this.consumers.get(II);
          if (RI && RI.isActive()) return RI
        }
        return null
      }
      deactivateCurrent() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var sI, WI, QI, TI;
        this.activeName && (null === (sI = this.consumers.get(this.activeName)) || void 0 === sI || null === (WI = sI.onDeactivate) || void 0 === WI || WI.call(sI, II));
        this.peek && !RI && (null === (QI = this.consumers.get(this.peek.over)) || void 0 === QI || null === (TI = QI.onDeactivate) || void 0 === TI || TI.call(QI, !1));
        this.peek = null
      }
      consumeAllHeld() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.idleResume = null;
        for (let QI = 0; QI < WI.V; QI++) this.GO[QI] && (this.consumedButtons[QI] = !0);
        const {
          leftStick: RI,
          rightStick: sI
        } = this.lastFrame;
        this.leftStickConsumed = "left" !== II && (this.leftStickConsumed || Math.hypot(RI.x, RI.y) >= MI), this.rightStickConsumed = "right" !== II && (this.rightStickConsumed || Math.hypot(sI.x, sI.y) >= MI)
      }
      handOffHeldInput() {
        this.handOffPending = !0
      }
      consumeButton(II) {
        const RI = (0, WI.p)(II);
        this.GO[RI] && (this.consumedButtons[RI] = !0)
      }
      buildInput(II, RI, sI, QI) {
        const TI = this.GO,
          eI = this.previousHeld,
          gI = QI ? new Array(WI.V).fill(!0) : [...this.consumedButtons],
          MI = QI ? gI : [...this.suppressedReleases],
          OI = !this.leftStickConsumed && (!QI || "left" === QI),
          lI = !this.rightStickConsumed && (!QI || "right" === QI);
        return {
          frame: II,
          dtMs: RI,
          isHeld: II => {
            const RI = (0, WI.p)(II);
            return TI[RI] && !gI[RI]
          },
          wasPressed: II => {
            const RI = (0, WI.p)(II);
            return TI[RI] && !eI[RI] && !gI[RI]
          },
          wasReleased: II => {
            const RI = (0, WI.p)(II);
            return !TI[RI] && eI[RI] && !MI[RI]
          },
          value: RI => {
            const sI = (0, WI.p)(RI);
            return gI[sI] ? 0 : II.values[sI]
          },
          leftStick: OI ? II.leftStick : {
            x: 0,
            y: 0
          },
          rightStick: lI ? II.rightStick : {
            x: 0,
            y: 0
          },
          wokeDevice: sI
        }
      }
    }
  },
  10198: (II, RI, sI) => {
    sI.d(RI, {
      b: () => AI.e,
      f: () => AI.f,
      g: () => rI,
      j: () => dI,
      n: () => jI,
      r: () => nI
    });
    var WI = sI(73),
      QI = sI(35),
      TI = sI(1825),
      eI = sI(43),
      gI = sI(10203),
      MI = sI(10173),
      OI = sI(10189),
      lI = sI(10165),
      AI = sI(2444),
      cI = sI(10210);
    const zI = {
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
      JI = "controllerSettings",
      qI = ["bindings", "promptFamily", "hideButtonHints", "swapSticks", "swapConfirmBack", "leaderboardButton"],
      XI = ["auto", ...gI.e],
      wI = (II, RI) => "string" === typeof RI && II.includes(RI),
      EI = II => RI => "number" === typeof RI && Number.isFinite(RI) ? (0, cI.x)(RI, II) : void 0,
      kI = II => "boolean" === typeof II ? II : void 0,
      bI = II => RI => wI(II, RI) ? RI : void 0,
      xI = {
        lookSensitivityX: EI(cI.jb),
        lookSensitivityY: EI(cI.jb),
        aimLookSensitivity: EI(cI.m),
        invertLookX: kI,
        invertLookY: kI,
        lookCurve: bI(MI.N),
        lookDeadzone: EI(cI.C),
        moveDeadzone: EI(cI.C),
        swapSticks: kI,
        autoSprint: kI,
        sneakMode: bI(["toggle", "hold"]),
        tapHoldTime: bI(["short", "medium", "long"]),
        attackMode: bI(["hold", "toggle"]),
        promptFamily: bI(XI),
        hideButtonHints: kI,
        vibration: kI,
        cursorSpeed: EI(cI.B),
        cursorMagnetism: kI,
        buttonRepeat: bI(MI.r),
        largePointer: kI,
        menuBackToCategories: kI,
        swapConfirmBack: kI,
        menuNavigation: bI(["hybrid", "focus", "cursor"]),
        inventoryNavigation: bI(["hybrid", "slot", "cursor"]),
        quickChat: bI(["wheel", "off"]),
        leaderboardButton: bI(["shop", "leaderboard"]),
        gyroAiming: kI,
        gyroSensitivity: EI(cI.S),
        gyroActivation: bI(["always", "aiming", "button"]),
        gyroButton: bI(MI.Y),
        emoteButton: bI(["tapHold", "wheel"])
      },
      SI = [{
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
      HI = II => {
        const RI = {};
        if ("object" !== typeof II || null === II) return RI;
        for (const [sI, WI] of Object.entries(II)) Object.prototype.hasOwnProperty.call(OI.k, sI) && wI(MI.Y, WI) && (RI[sI] = WI);
        return RI
      },
      pI = II => {
        const RI = {};
        for (const sI of Object.keys(zI))("bindings" === sI ? Object.keys(II.bindings).length > 0 : II[sI] !== zI[sI]) && (RI[sI] = II[sI]);
        0 !== Object.keys(RI).length ? eI.j.setItem(JI, RI) : eI.j.removeItem(JI)
      };
    let vI = (() => {
        const II = eI.j.getItem(JI),
          RI = (II => {
            const RI = "object" === typeof II && null !== II ? II : {},
              sI = {
                ...zI,
                bindings: HI(RI.bindings)
              };
            for (const QI of Object.keys(xI)) {
              const II = xI[QI](RI[QI]);
              void 0 !== II && (sI[QI] = II)
            }
            const WI = Object.keys(RI).filter((II => !!Object.prototype.hasOwnProperty.call(zI, II) && ("bindings" === II ? "object" !== typeof RI.bindings || null === RI.bindings || Object.keys(RI.bindings).length !== Object.keys(sI.bindings).length : sI[II] !== RI[II])));
            return WI.length > 0 && console.warn(`Stored controller settings had invalid values, replaced with defaults: ${WI.join(", ")}`), sI
          })(II);
        return null !== II && void 0 !== II && pI(RI), RI
      })(),
      KI = {
        ...vI,
        ...(() => {
          if ("undefined" === typeof window) return {};
          const II = {},
            RI = new URLSearchParams(window.location.search);
          for (const {
              param: sI,
              key: WI
            }
            of SI) {
            const QI = xI[WI](RI.get(sI));
            void 0 !== QI && (II[WI] = QI)
          }
          return II
        })()
      };
    const rI = () => KI,
      dI = () => {
        var II, RI;
        const sI = rI().promptFamily;
        return "auto" !== sI ? sI : null !== (II = null === (RI = lI.g.getActivePad()) || void 0 === RI ? void 0 : RI.family) && void 0 !== II ? II : "xbox"
      },
      jI = II => {
        const RI = KI;
        vI = {
          ...vI,
          ...II
        }, pI(vI), KI = {
          ...KI,
          ...II
        }, (II => {
          QI.m.QA(AI.f, KI), qI.some((RI => II[RI] !== KI[RI])) && QI.m.QA(AI.e, KI)
        })(RI)
      },
      nI = () => {
        const [II, RI] = (0, WI.useState)(KI);
        return (0, TI.g)(AI.f, RI), II
      }
  },
  10652: (II, RI, sI) => {
    sI.d(RI, {
      d: () => QI
    });
    const WI = new Set(["Alt", "AltGraph", "Meta", "OS", "AudioVolumeUp", "AudioVolumeDown", "AudioVolumeMute", "MediaPlayPause", "MediaPlay", "MediaPause", "MediaStop", "MediaTrackNext", "MediaTrackPrevious", "BrowserBack", "BrowserForward", "BrowserHome", "GoBack", "LaunchApplication1", "LaunchApplication2", "LaunchMail", "PrintScreen", "Unidentified"]),
      QI = II => WI.has(II)
  },
  10165: (II, RI, sI) => {
    sI.d(RI, {
      e: () => qI.d,
      g: () => kI
    });
    var WI = sI(10173),
      QI = sI(10182);
    const TI = .1,
      eI = .3;
    class gI {
      constructor() {
        this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
      }
      observe(II, RI) {
        const sI = null === this.lastMs ? 0 : Math.min(Math.max(0, RI - this.lastMs), 100);
        this.lastMs = RI;
        const WI = Math.hypot(II.x, II.y);
        if (WI >= eI) return this.anchor = null, void(this.returning = !0);
        WI >= TI || (this.returning = !1);
        const QI = this.anchor;
        if (!QI || Math.hypot(II.x - QI.x, II.y - QI.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
          x: II.x,
          y: II.y
        }, this.steadyMs = 0, void(this.anchorLearned = !1);
        if (this.steadyMs += sI, this.steadyMs < 1e3) return;
        const gI = Math.max(WI, Math.hypot(QI.x, QI.y));
        gI < TI ? this.deadzone = 0 : this.returning && (this.deadzone = gI + .05, this.anchorLearned = !0)
      }
      getDeadzone() {
        return this.deadzone
      }
      apply(II) {
        return Math.hypot(II.x, II.y) < this.deadzone ? {
          x: 0,
          y: 0
        } : II
      }
    }
    const MI = (II, RI) => {
        var sI, WI;
        return null !== (sI = II && (null === (WI = Object.getOwnPropertyDescriptor(II, RI)) || void 0 === WI ? void 0 : WI.get)) && void 0 !== sI ? sI : null
      },
      OI = II => {
        const RI = II.vendorName;
        return "string" === typeof RI ? RI : void 0
      },
      lI = ((II, RI) => {
        const sI = MI(II, "index"),
          WI = MI(II, "id"),
          QI = MI(II, "connected"),
          TI = MI(II, "mapping"),
          eI = MI(II, "buttons"),
          gI = MI(II, "axes"),
          lI = MI(RI, "pressed"),
          AI = MI(RI, "value");
        return sI && WI && QI && TI && eI && gI && lI && AI ? II => {
          const RI = eI.call(II),
            MI = gI.call(II),
            cI = {
              index: Number(sI.call(II)),
              id: String(WI.call(II)),
              connected: !0 === QI.call(II),
              mapping: String(TI.call(II)),
              buttons: [],
              axes: [],
              vendorName: OI(II)
            };
          for (let sI = 0; sI < RI.length; sI++) cI.buttons.push({
            pressed: !0 === lI.call(RI[sI]),
            value: Number(AI.call(RI[sI]))
          });
          for (let sI = 0; sI < MI.length; sI++) cI.axes.push(Number(MI[sI]));
          return cI
        } : null
      })("undefined" === typeof Gamepad ? null : Gamepad.prototype, "undefined" === typeof GamepadButton ? null : GamepadButton.prototype),
      AI = "undefined" === typeof Navigator ? null : Navigator.prototype.getGamepads;
    var cI = sI(1788),
      zI = sI(1797);
    const JI = II => ({
      pressed: II,
      value: II ? 1 : 0
    });
    var qI = sI(2444);
    const XI = eI,
      wI = II => {
        const RI = new Array(WI.V).fill(0);
        for (let sI = 0; sI < WI.V && sI < II.buttons.length; sI++) {
          const QI = II.buttons[sI];
          RI[sI] = QI.pressed && !(0, WI.M)(sI) ? Math.max(QI.value, WI.D) : QI.value
        }
        return RI
      },
      EI = (II, RI) => {
        var sI, WI;
        return {
          x: null !== (sI = II.axes[RI]) && void 0 !== sI ? sI : 0,
          y: null !== (WI = II.axes[RI + 1]) && void 0 !== WI ? WI : 0
        }
      };
    const kI = new class {
      constructor(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : lI;
        this.readGamepads = II, this.requireTrustedPads = RI, this.nativeReader = sI, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, this.loggedReadError = !1, this.frameListeners = new Set, this.connectionListeners = new Set, this.anyPadConnected = !1, this.connectedListeners = new Set, this.handleConnectionEvent = II => {
          II.isTrusted && this.trustedIndices.add(II.gamepad.index), this.wake()
        }, this.handleDisconnectionEvent = II => {
          this.trustedIndices.delete(II.gamepad.index)
        }, this.nA = II => {
          if (this.rafId = 0, !this.running) return;
          const RI = 0 === this.lastTimestampMs ? 16 : Math.min(100, II - this.lastTimestampMs);
          this.lastTimestampMs = II;
          try {
            this.poll(II, RI)
          } finally {
            this.anyPadConnected && (this.rafId = requestAnimationFrame(this.nA))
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
      onFrame(II) {
        return this.frameListeners.add(II), () => {
          this.frameListeners.delete(II)
        }
      }
      onActivePadChanged(II) {
        return this.connectionListeners.add(II), () => {
          this.connectionListeners.delete(II)
        }
      }
      getActivePad() {
        return this.activeInfo
      }
      hasConnectedPad() {
        return this.anyPadConnected
      }
      onConnectedPadsChanged(II) {
        return this.connectedListeners.add(II), () => {
          this.connectedListeners.delete(II)
        }
      }
      getActiveGamepad() {
        if (!this.activeInfo) return null;
        const II = this.readPads()[this.activeInfo.index],
          RI = II ? this.readPad(II) : null;
        return RI && RI.id === this.activeInfo.id ? II : null
      }
      poll(II, RI) {
        var sI, QI;
        const TI = this.readPads();
        let eI = null,
          MI = !1;
        const OI = [],
          lI = Math.max(TI.length, this.slots.length);
        for (let kI = 0; kI < lI; kI++) {
          var AI;
          const RI = kI < TI.length ? TI[kI] : null,
            sI = RI ? this.readPad(RI) : null;
          if (!sI || !sI.connected || !this.isUsable(sI)) {
            this.slots[kI] = null;
            continue
          }
          let QI = this.slots[kI];
          QI && QI.id === sI.id || (QI = {
            id: sI.id,
            GO: [],
            leftSettled: !1,
            rightSettled: !1,
            leftRest: new gI,
            rightRest: new gI
          }, this.slots[kI] = QI);
          const lI = EI(sI, 0),
            cI = EI(sI, 2);
          !QI.leftSettled && Math.hypot(lI.x, lI.y) < XI && (QI.leftSettled = !0), !QI.rightSettled && Math.hypot(cI.x, cI.y) < XI && (QI.rightSettled = !0), QI.leftRest.observe(lI, II), QI.rightRest.observe(cI, II);
          const zI = wI(sI),
            JI = (0, WI.v)(zI, QI.GO),
            qI = QI.GO,
            bI = JI.map(((II, RI) => II && !qI[RI]));
          QI.GO = JI;
          const xI = {
            pad: sI,
            slot: QI,
            values: zI
          };
          kI === (null === (AI = this.activeInfo) || void 0 === AI ? void 0 : AI.index) && sI.id === this.activeInfo.id ? (eI = xI, MI = bI.includes(!0)) : bI.includes(!0) && OI.push({
            polled: xI,
            rose: bI
          })
        }
        const cI = this.slots.some((II => null !== II));
        if (cI !== this.anyPadConnected) {
          this.anyPadConnected = cI;
          for (const II of this.connectedListeners) II()
        }
        const zI = null !== (sI = null === (QI = eI) || void 0 === QI ? void 0 : QI.slot.GO) && void 0 !== sI ? sI : [],
          JI = MI ? void 0 : OI.find((II => {
            let {
              rose: RI
            } = II;
            return RI.some(((II, RI) => II && !zI[RI]))
          }));
        if (JI ? (eI = JI.polled, this.setActive(JI.polled.pad)) : this.activeInfo && !eI && this.setActive(null), !eI || !this.activeInfo) return;
        const qI = ((II, RI) => {
          let {
            pad: sI,
            slot: QI,
            values: TI
          } = II;
          const eI = (0, WI.A)(RI);
          return eI.values = TI, QI.leftSettled && (eI.leftStick = QI.leftRest.apply(EI(sI, 0))), QI.rightSettled && (eI.rightStick = QI.rightRest.apply(EI(sI, 2))), eI
        })(eI, II);
        for (const WI of this.frameListeners) WI(qI, RI, this.activeInfo)
      }
      readPad(II) {
        const RI = this.readSnapshot(II);
        return RI && (0, zI.f)(RI) ? (II => {
          const RI = RI => {
              var sI;
              return null !== (sI = II.buttons[RI]) && void 0 !== sI ? sI : JI(!1)
            },
            sI = RI => {
              var sI;
              return null !== (sI = II.axes[RI]) && void 0 !== sI ? sI : 0
            },
            WI = II.axes.length > 9,
            QI = WI ? (II => {
              const RI = 0 !== II;
              return {
                up: RI && (II >= -1 && II < -.7 || II >= .95 && II <= 1),
                right: RI && II >= -.75 && II < -.1,
                down: RI && II >= -.2 && II < .45,
                left: RI && II >= .4 && II <= 1
              }
            })(sI(9)) : {
              up: sI(5) < -.5,
              down: sI(5) > .5,
              left: sI(4) < -.5,
              right: sI(4) > .5
            };
          return {
            ...II,
            mapping: "standard",
            buttons: [RI(1), RI(2), RI(0), RI(3), RI(4), RI(5), RI(6), RI(7), RI(8), RI(9), RI(10), RI(11), JI(QI.up), JI(QI.down), JI(QI.left), JI(QI.right), RI(12)],
            axes: [sI(0), sI(1), sI(2), sI(WI ? 5 : 3)]
          }
        })(RI) : RI
      }
      readSnapshot(II) {
        if (this.nativeReader) try {
          return this.nativeReader(II)
        } catch {
          if (this.requireTrustedPads) return null
        }
        return this.requireTrustedPads ? null : (II => {
          const RI = II;
          return {
            index: RI.index,
            id: RI.id,
            connected: RI.connected,
            mapping: RI.mapping,
            buttons: Array.from(RI.buttons, (II => ({
              pressed: II.pressed,
              value: II.value
            }))),
            axes: Array.from(RI.axes),
            vendorName: OI(II)
          }
        })(II)
      }
      isUsable(II) {
        return !(0, cI.e)(II.id) && ("standard" !== II.mapping ? (this.warnedNonStandardIds.has(II.id) || (this.warnedNonStandardIds.add(II.id), console.warn(`Controller "${II.id}" has no standard button mapping, so it is ignored.`)), !1) : !this.requireTrustedPads || this.trustedIndices.has(II.index))
      }
      setActive(II) {
        this.activeInfo = II ? {
          index: II.index,
          id: II.id,
          family: (0, QI.b)(II.id, II.vendorName)
        } : null;
        for (const RI of this.connectionListeners) RI(this.activeInfo)
      }
      readPads() {
        try {
          return this.readGamepads()
        } catch (II) {
          return this.loggedReadError || (this.loggedReadError = !0, console.warn("Reading gamepads failed; controller input is unavailable.", II)), []
        }
      }
      wake() {
        this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.nA))
      }
    }((() => AI ? AI.call(navigator) : []), !0);
    kI.listenForConnections()
  },
  10744: (II, RI, sI) => {
    sI.d(RI, {
      c: () => TI,
      g: () => eI,
      k: () => gI,
      o: () => QI
    });
    var WI = sI(10752);
    const QI = II => {
        const RI = [];
        II.holdingGun && RI.push({
          kind: "reload"
        }), II.touchscreenActionButton && RI.push({
          kind: "touchButton",
          label: II.touchscreenActionButton
        });
        for (const TI of null !== (sI = null === (QI = II.customButtons) || void 0 === QI ? void 0 : QI.filter(WI.g)) && void 0 !== sI ? sI : []) {
          var sI, QI;
          RI.push({
            kind: "customButton",
            id: TI.id,
            icon: TI.icon,
            description: TI.description
          })
        }
        return RI
      },
      TI = II => II.length >= 2,
      eI = II => "specialAction" !== II.kind,
      gI = (II, RI) => {
        if (null === II || null === RI) return II === RI;
        if (II.kind !== RI.kind) return !1;
        switch (II.kind) {
          case "reload":
            return !0;
          case "specialAction":
            return II.action === RI.action;
          case "customButton":
            return II.id === RI.id && II.icon === RI.icon;
          case "touchButton":
            return II.label === RI.label
        }
      }
  },
  10659: (II, RI, sI) => {
    sI.d(RI, {
      e: () => WI
    });
    const WI = {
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
  10735: (II, RI, sI) => {
    sI.d(RI, {
      d: () => lI,
      g: () => zI,
      i: () => AI,
      k: () => JI
    });
    var WI = sI(73),
      QI = sI(35),
      TI = sI(1825),
      eI = sI(10744),
      gI = sI(10761);
    let MI = null;
    const OI = () => MI,
      lI = II => {
        (0, eI.k)(MI, II) || (MI = II, QI.m.QA(gI.h, MI))
      },
      AI = () => {
        const [II, RI] = (0, WI.useState)(OI);
        return (0, TI.g)(gI.h, RI), II
      };
    let cI = !1;
    const zI = II => {
        II !== cI && (cI = II, QI.m.QA(gI.k, II))
      },
      JI = () => {
        const [II, RI] = (0, WI.useState)(cI);
        return (0, TI.g)(gI.k, RI), II
      }
  },
  10774: (II, RI, sI) => {
    sI.d(RI, {
      d: () => eI,
      f: () => gI
    });
    var WI = sI(35),
      QI = sI(10761);
    let TI = !1;
    const eI = () => TI,
      gI = II => {
        II !== TI && (TI = II, WI.m.QA(QI.m, TI))
      }
  },
  10770: (II, RI, sI) => {
    sI.d(RI, {
      d: () => gI,
      g: () => MI
    });
    var WI = sI(35),
      QI = sI(10761);
    let TI = null,
      eI = 0;
    const gI = () => TI,
      MI = II => {
        null === II && null === TI || (TI = null === II ? null : {
          id: ++eI,
          holdMs: II
        }, WI.m.QA(QI.q, TI))
      }
  },
  10761: (II, RI, sI) => {
    sI.d(RI, {
      e: () => TI,
      h: () => WI,
      k: () => QI,
      m: () => gI,
      q: () => MI,
      t: () => OI,
      v: () => eI
    });
    const WI = "controllerActionHintChanged",
      QI = "controllerActionWheelHintChanged",
      TI = "controllerOpenChat",
      eI = "controllerSneakToggledChanged",
      gI = "controllerAttackLatchedChanged",
      MI = "controllerDropStackHoldChanged",
      OI = "controllerPickBlockHintChanged"
  },
  10780: (II, RI, sI) => {
    sI.d(RI, {
      b: () => eI,
      d: () => gI
    });
    var WI = sI(35),
      QI = sI(10761);
    let TI = !1;
    const eI = () => TI,
      gI = II => {
        II !== TI && (TI = II, WI.m.QA(QI.t, TI))
      }
  },
  10838: (II, RI, sI) => {
    sI.d(RI, {
      b: () => eI,
      e: () => gI
    });
    var WI = sI(35),
      QI = sI(10761);
    let TI = !1;
    const eI = () => TI,
      gI = II => {
        II !== TI && (TI = II, WI.m.QA(QI.v, TI))
      }
  },
  10698: (II, RI, sI) => {
    sI.d(RI, {
      d: () => WI
    });
    class WI {
      constructor() {
        this.downAtMs = null
      }
      update(II, RI, sI, WI) {
        if (II) return this.downAtMs = sI, null;
        if (null === this.downAtMs) return null;
        const QI = sI - this.downAtMs >= WI;
        return RI ? QI ? (this.downAtMs = null, "hold") : null : (this.downAtMs = null, QI ? "hold" : "tap")
      }
      release() {
        this.downAtMs = null
      }
    }
  },
  10231: (II, RI, sI) => {
    sI.d(RI, {
      e: () => AI,
      i: () => cI,
      k: () => gI,
      n: () => kI,
      r: () => EI
    });
    var WI = sI(43),
      QI = sI(10203),
      TI = sI(10173);
    const eI = (() => {
        try {
          return sI(10233)
        } catch {
          return null
        }
      })(),
      gI = [...TI.Y, "LeftStick", "RightStick"],
      MI = new Map,
      OI = {
        xbox: "xbox",
        playstation: "playstation",
        nintendo: "nintendo",
        steamdeck: "steamdeck",
        generic: "xbox"
      },
      lI = (new Set(Object.values(OI)), {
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
      AI = (II, RI) => {
        var sI, WI;
        return null !== (sI = null === (WI = lI[OI[II]]) || void 0 === WI ? void 0 : WI[RI]) && void 0 !== sI ? sI : 1
      },
      cI = (II, RI) => {
        const sI = `./${OI[II]}/${RI}.svg`;
        let WI = MI.get(sI);
        return void 0 === WI && (WI = eI ? eI(sI) : "", MI.set(sI, WI)), WI
      },
      zI = new Set,
      JI = [],
      qI = II => {
        if (!zI.has(II)) {
          zI.add(II);
          for (const RI of gI) {
            const sI = cI(II, RI);
            if (sI) {
              const II = new Image;
              II.crossOrigin = "anonymous", II.src = sI, JI.push(II)
            }
          }
        }
      },
      XI = "controllerGlyphFamily";
    let wI = null;
    const EI = II => {
        II !== wI && (wI = II, WI.j.setItem(XI, II), qI(II))
      },
      kI = () => {
        const II = WI.j.getItem(XI);
        (0, QI.f)(II) && II !== wI && (wI = II, qI(II))
      }
  },
  10856: (II, RI, sI) => {
    sI.d(RI, {
      d: () => VI,
      g: () => DI
    });
    var WI = sI(73),
      QI = sI(35),
      TI = sI(1825),
      eI = sI(10186),
      gI = sI(10165),
      MI = sI(10215),
      OI = sI(10198);
    const lI = {
        x: 0,
        y: 0,
        z: 0
      },
      AI = Math.PI / 180,
      cI = II => Math.hypot(II.x, II.y, II.z),
      zI = (II, RI) => ({
        x: II.x * RI,
        y: II.y * RI,
        z: II.z * RI
      }),
      JI = (II, RI) => ({
        x: II.x + RI.x,
        y: II.y + RI.y,
        z: II.z + RI.z
      }),
      qI = (II, RI) => ({
        x: II.x - RI.x,
        y: II.y - RI.y,
        z: II.z - RI.z
      }),
      XI = II => {
        const RI = cI(II);
        return 0 === RI ? lI : zI(II, 1 / RI)
      },
      wI = II => ({
        min: {
          ...II
        },
        max: {
          ...II
        }
      }),
      EI = (II, RI) => ({
        min: {
          x: Math.min(II.min.x, RI.x),
          y: Math.min(II.min.y, RI.y),
          z: Math.min(II.min.z, RI.z)
        },
        max: {
          x: Math.max(II.max.x, RI.x),
          y: Math.max(II.max.y, RI.y),
          z: Math.max(II.max.z, RI.z)
        }
      }),
      kI = (II, RI) => II.max.x - II.min.x <= RI && II.max.y - II.min.y <= RI && II.max.z - II.min.z <= RI;
    class bI {
      constructor() {
        this.bias = lI, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = lI, this.windowSec = 0
      }
      update(II) {
        const RI = this.gyroRange ? EI(this.gyroRange, II.gyro) : wI(II.gyro),
          sI = II.accel ? this.accelRange ? EI(this.accelRange, II.accel) : wI(II.accel) : null;
        if (!kI(RI, 1) || sI && !kI(sI, .01)) return void this.restartWindow(II);
        if (this.gyroRange = RI, this.accelRange = sI, this.sum = JI(this.sum, zI(II.gyro, II.dtSec)), this.windowSec += II.dtSec, this.windowSec < 1) return;
        const WI = zI(this.sum, 1 / this.windowSec);
        if (cI(WI) > 5) return;
        const QI = qI(WI, this.bias);
        let TI = 0;
        !this.calibrated || this.windowSec >= 3 ? TI = 1 : cI(QI) <= 1 && (TI = Math.min(1, II.dtSec / 1)), this.bias = JI(this.bias, zI(QI, TI)), this.calibrated = this.calibrated || TI > 0
      }
      correct(II) {
        return qI(II, this.bias)
      }
      getBias() {
        return this.bias
      }
      isCalibrated() {
        return this.calibrated
      }
      reset() {
        this.bias = lI, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = lI, this.windowSec = 0
      }
      restartWindow(II) {
        this.gyroRange = wI(II.gyro), this.accelRange = II.accel ? wI(II.accel) : null, this.sum = lI, this.windowSec = 0
      }
    }
    class xI {
      constructor() {
        this.down = null
      }
      update(II, RI, sI) {
        const WI = XI(zI(RI, -1));
        if (!this.down) return this.down = WI, WI;
        const QI = zI(II, AI * sI),
          TI = this.down,
          eI = {
            x: TI.x - (QI.y * TI.z - QI.z * TI.y),
            y: TI.y - (QI.z * TI.x - QI.x * TI.z),
            z: TI.z - (QI.x * TI.y - QI.y * TI.x)
          },
          gI = 0 === cI(WI) ? 0 : Math.min(1, sI / .25);
        var MI, OI;
        return this.down = XI((OI = gI, JI(MI = eI, zI(qI(WI, MI), OI)))), this.down
      }
      reset() {
        this.down = null
      }
    }
    class SI {
      constructor() {
        this.entries = [], this.windowSec = 0
      }
      apply(II, RI, sI) {
        const WI = Math.hypot(II, RI),
          QI = Math.max(0, Math.min(1, (WI - 2) / 2)),
          TI = {
            yaw: II * (1 - QI),
            pitch: RI * (1 - QI),
            dtSec: sI
          };
        for (this.entries.push(TI), this.windowSec += sI; this.entries.length > 1 && this.windowSec - this.entries[0].dtSec >= .125;) this.windowSec -= this.entries[0].dtSec, this.entries.shift();
        let eI = 0,
          gI = 0;
        for (const OI of this.entries) eI += OI.yaw * OI.dtSec, gI += OI.pitch * OI.dtSec;
        const MI = this.windowSec > 0 ? {
          yaw: eI / this.windowSec,
          pitch: gI / this.windowSec
        } : {
          yaw: TI.yaw,
          pitch: TI.pitch
        };
        return {
          yaw: II * QI + MI.yaw,
          pitch: RI * QI + MI.pitch
        }
      }
      reset() {
        this.entries = [], this.windowSec = 0
      }
    }
    class HI {
      constructor() {
        this.calibrator = new bI, this.gravity = new xI, this.smoother = new SI
      }
      process(II, RI, sI) {
        const WI = Math.max(0, Math.min(.05, RI));
        this.calibrator.update({
          ...II,
          dtSec: WI
        });
        const QI = this.calibrator.correct(II.gyro);
        let TI = QI.y;
        "player" === sI && II.accel && (TI = ((II, RI) => {
          const sI = II.y * RI.y + II.z * RI.z;
          return -Math.sign(sI) * Math.min(1.41 * Math.abs(sI), Math.hypot(II.y, II.z))
        })(QI, this.gravity.update(QI, II.accel, WI)));
        const eI = this.smoother.apply(TI, QI.x, WI),
          gI = ((II, RI) => {
            const sI = Math.hypot(II, RI);
            if (sI >= 1) return {
              yaw: II,
              pitch: RI
            };
            const WI = sI / 1;
            return {
              yaw: II * WI,
              pitch: RI * WI
            }
          })(eI.yaw, eI.pitch);
        return {
          yawDeg: gI.yaw * WI,
          pitchDeg: gI.pitch * WI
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
    const pI = (II, RI) => {
      var sI, WI, QI;
      const TI = RI * AI,
        eI = null !== (sI = II.beta) && void 0 !== sI ? sI : 0,
        gI = null !== (WI = II.gamma) && void 0 !== WI ? WI : 0;
      return {
        x: eI * Math.cos(TI) - gI * Math.sin(TI),
        y: eI * Math.sin(TI) + gI * Math.cos(TI),
        z: null !== (QI = II.alpha) && void 0 !== QI ? QI : 0
      }
    };
    var vI = sI(10860);
    class KI {
      constructor(II, RI, sI) {
        this.hid = II, this.sink = RI, this.onControllersChanged = sI, this.controllers = new Map, this.running = !1, this.openedCount = 0, this.opening = new Set, this.disconnectedWhileOpening = new Set, this.switchPacketCounter = 0, this.onConnect = II => {
          this.openController(II.device).catch((II => {
            console.warn("Could not open motion controller", II)
          }))
        }, this.onDisconnect = II => {
          this.opening.has(II.device) && this.disconnectedWhileOpening.add(II.device);
          const RI = this.controllers.get(II.device);
          RI && (this.forget(RI), this.onControllersChanged())
        }
      }
      async start() {
        if (this.running) return;
        this.running = !0, this.hid.addEventListener("connect", this.onConnect), this.hid.addEventListener("disconnect", this.onDisconnect);
        const II = await this.hid.getDevices();
        for (const RI of II) await this.openController(RI).catch((II => {
          console.warn("Could not open motion controller", II)
        }))
      }
      stop() {
        this.running = !1, this.hid.removeEventListener("connect", this.onConnect), this.hid.removeEventListener("disconnect", this.onDisconnect);
        for (const II of [...this.controllers.values()]) this.forget(II);
        this.onControllersChanged()
      }
      async request() {
        const II = await this.hid.requestDevice({
          filters: vI.k
        });
        let RI = 0;
        for (const sI of II) await this.openController(sI).catch((II => {
          console.warn("Could not open motion controller", II), RI++
        }));
        return RI
      }
      async hasGrantedController() {
        return (await this.hid.getDevices()).some((II => null !== (0, vI.d)(II.vendorId, II.productId)))
      }
      getConnectedKinds() {
        return [...this.controllers.values()].map((II => II.kind))
      }
      forget(II) {
        II.device.removeEventListener("inputreport", II.onReport), this.controllers.get(II.device) === II && this.controllers.delete(II.device)
      }
      async openController(II) {
        const RI = (0, vI.d)(II.vendorId, II.productId);
        if (!RI || !this.running || this.controllers.has(II) || this.opening.has(II)) return;
        this.opening.add(II);
        let sI = !1;
        try {
          II.opened || await II.open()
        } finally {
          this.opening.delete(II), sI = this.disconnectedWhileOpening.delete(II)
        }
        if (sI) return void II.close().catch((II => {
          console.debug("Could not close an unplugged motion controller", II)
        }));
        if (!this.running) return;
        const WI = {
          device: II,
          kind: RI,
          lastClock: null,
          lastEventMs: null,
          lastReadingMs: -1 / 0,
          openedOrder: this.openedCount++,
          onReport: II => {
            this.onReport(WI, II)
          }
        };
        this.controllers.set(II, WI), II.addEventListener("inputreport", WI.onReport), this.onControllersChanged();
        try {
          await this.enableMotion(WI)
        } catch (QI) {
          console.warn(`Could not turn on motion for ${RI}`, QI), this.controllers.get(II) === WI && (this.forget(WI), this.onControllersChanged())
        }
      }
      async enableMotion(II) {
        let {
          device: RI,
          kind: sI
        } = II;
        if ((0, vI.h)(sI))
          for (const WI of vI.A[sI]) await RI.receiveFeatureReport(WI).catch((II => {
            console.debug(`Motion controller feature report ${WI} unavailable`, II)
          }));
        else
          for (let WI = 0; WI < 2; WI++)
            for (const {
                subcommand: II,
                args: sI
              }
              of vI.E) await RI.sendReport(vI.F, (0, vI.b)(this.switchPacketCounter++, II, sI)), await new Promise((II => {
              setTimeout(II, 60)
            }))
      }
      onReport(II, RI) {
        const sI = (0, vI.u)(II.kind, RI.reportId, RI.data, II.device.productId);
        if (!sI) return;
        const WI = null === II.lastEventMs ? 0 : (RI.timeStamp - II.lastEventMs) / 1e3;
        II.lastEventMs = RI.timeStamp;
        let QI = sI.dtSec;
        if (null !== QI && WI > 0 && (QI = Math.max(.001, Math.min(.017, WI / sI.readings.length))), null === QI && null !== sI.sensorClock && (0, vI.h)(II.kind)) {
          const RI = (0, vI.y)(II.kind, II.lastClock, sI.sensorClock);
          II.lastClock = sI.sensorClock, QI = 0 === RI ? null : RI
        }
        if (II.lastReadingMs = RI.timeStamp, this.isPreferred(II, RI.timeStamp))
          for (const eI of sI.readings) {
            var TI;
            this.sink(eI, null !== (TI = QI) && void 0 !== TI ? TI : WI, `hid${II.openedOrder}`)
          }
      }
      isPreferred(II, RI) {
        const sI = II => 1e6 * vI.r[II.kind] + II.openedOrder;
        for (const WI of this.controllers.values())
          if (WI !== II && RI - WI.lastReadingMs < 500 && sI(WI) < sI(II)) return !1;
        return !0
      }
    }
    var rI = sI(117);
    const dI = () => DeviceMotionEvent,
      jI = () => "undefined" !== typeof window && "undefined" !== typeof DeviceMotionEvent && window.isSecureContext && (0, rI.isMobile)(),
      nI = () => {
        var II;
        const RI = null === (II = window.screen.orientation) || void 0 === II ? void 0 : II.angle;
        return "number" === typeof RI ? RI : "number" === typeof window.orientation ? window.orientation : 0
      };
    class ZI {
      constructor(II, RI) {
        this.sink = II, this.onStateChanged = RI, this.state = "off", this.lastEventMs = null, this.noSensorTimer = null, this.wanted = !1, this.permissionRequest = null, this.granted = !1, this.onGesture = () => {
          this.requestPermission().catch((II => {
            console.warn("Could not enable the motion sensor", II)
          }))
        }, this.onMotion = II => {
          const RI = II.rotationRate;
          if (!RI || null === RI.alpha && null === RI.beta && null === RI.gamma) return;
          const sI = null === this.lastEventMs ? 0 : (II.timeStamp - this.lastEventMs) / 1e3;
          this.lastEventMs = II.timeStamp, this.clearNoSensorTimer(), this.setState("on"), this.sink({
            gyro: pI(RI, nI()),
            accel: null
          }, sI, "phone")
        }
      }
      getState() {
        return this.state
      }
      start() {
        if (this.wanted = !0, "off" === this.state) return "function" !== typeof dI().requestPermission || this.granted ? void this.listen() : (this.setState("needsPermission"), void this.armGestureRequest())
      }
      requestPermission() {
        return this.permissionRequest || (this.permissionRequest = this.askPermission().finally((() => {
          this.permissionRequest = null
        }))), this.permissionRequest
      }
      async askPermission() {
        const II = dI().requestPermission;
        if (!this.wanted) return;
        if ("function" !== typeof II) return void this.listen();
        let RI;
        this.disarmGestureRequest();
        try {
          RI = await II.call(DeviceMotionEvent)
        } catch (sI) {
          throw this.wanted && "needsPermission" === this.state && this.armGestureRequest(), sI
        }
        this.wanted && ("granted" === RI ? (this.granted = !0, this.listen()) : this.setState("denied"))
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
      setState(II) {
        this.state !== II && (this.state = II, this.onStateChanged())
      }
    }
    const LI = "controllerGyroStatusChanged",
      CI = {
        jB: 0,
        YB: 0
      },
      FI = II => {
        var RI, sI;
        return "undefined" === typeof document || (null === (RI = null === (sI = document.featurePolicy) || void 0 === sI ? void 0 : sI.allowsFeature(II)) || void 0 === RI || RI)
      };
    class iI {
      constructor() {
        this.processor = new HI, this.hid = void 0, this.hidBlocked = void 0, this.phone = void 0, this.phoneBlocked = void 0, this.source = null, this.pendingYawDeg = 0, this.pendingPitchDeg = 0, this.lastDrainMs = -1 / 0, this.lastHidReadingMs = -1 / 0, this.running = !1, this.phoneRunning = !1, this.syncWithSettings = II => {
          const RI = II.gyroAiming && gI.g.hasConnectedPad();
          var sI, WI;
          RI !== this.phoneRunning && (this.phoneRunning = RI, RI ? null === (sI = this.phone) || void 0 === sI || sI.start() : null === (WI = this.phone) || void 0 === WI || WI.stop());
          if (II.gyroAiming !== this.running) {
            var QI, TI;
            if (this.running = II.gyroAiming, this.running) null === (QI = this.hid) || void 0 === QI || QI.start().catch((II => {
              console.warn("Could not open motion controllers", II)
            }));
            else null === (TI = this.hid) || void 0 === TI || TI.stop(), this.processor.reset(), this.source = null, this.discardPending();
            this.publishStatus()
          }
        }, this.publishStatus = () => {
          QI.m.QA(LI, this.getStatus())
        };
        const II = (() => {
            var II;
            return "undefined" !== typeof navigator && window.isSecureContext && null !== (II = navigator.hid) && void 0 !== II ? II : null
          })(),
          RI = FI("hid");
        this.hidBlocked = null !== II && !RI, this.hid = II && RI ? new KI(II, ((II, RI, sI) => {
          this.lastHidReadingMs = performance.now(), this.feed(II, RI, "player", sI)
        }), this.publishStatus) : null;
        const sI = FI("accelerometer") && FI("gyroscope");
        this.phoneBlocked = jI() && !sI, this.phone = jI() && sI ? new ZI(((II, RI, sI) => {
          performance.now() - this.lastHidReadingMs >= 500 && this.feed(II, RI, "local", sI)
        }), this.publishStatus) : null, QI.m.subscribe(OI.f, this.syncWithSettings), gI.g.onConnectedPadsChanged((() => {
          this.syncWithSettings((0, OI.g)()), this.publishStatus()
        })), this.syncWithSettings((0, OI.g)())
      }
      isSupported() {
        return null !== this.hid || null !== this.phone
      }
      getStatus() {
        var II, RI, sI, WI;
        return {
          hidSupported: null !== this.hid,
          hidBlocked: this.hidBlocked,
          phoneSupported: null !== this.phone,
          phoneBlocked: this.phoneBlocked,
          controllers: null !== (II = null === (RI = this.hid) || void 0 === RI ? void 0 : RI.getConnectedKinds()) && void 0 !== II ? II : [],
          phoneMotion: null !== (sI = null === (WI = this.phone) || void 0 === WI ? void 0 : WI.getState()) && void 0 !== sI ? sI : "off",
          padConnected: gI.g.hasConnectedPad()
        }
      }
      async connectController() {
        return this.hid ? this.hid.request() : 0
      }
      async connectControllerIfNoneGranted() {
        this.hid && !await this.hid.hasGrantedController() && await this.hid.request()
      }
      async allowPhoneMotion() {
        var II;
        await (null === (II = this.phone) || void 0 === II ? void 0 : II.requestPermission())
      }
      drainLookDelta() {
        const II = performance.now();
        II - this.lastDrainMs > 500 && this.discardPending(), this.lastDrainMs = II;
        const RI = {
          yawDeg: this.pendingYawDeg,
          pitchDeg: this.pendingPitchDeg
        };
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0;
        const sI = (0, OI.g)();
        return sI.gyroAiming && (II => {
          let {
            activation: RI,
            isHeld: sI,
            useButton: WI,
            gyroButton: QI
          } = II;
          return "always" === RI || sI("aiming" === RI ? WI : QI)
        })({
          activation: sI.gyroActivation,
          isHeld: II => MI.e.isButtonHeld(II),
          useButton: (0, eI.h)("use"),
          gyroButton: sI.gyroButton
        }) ? ((II, RI) => ({
          jB: -II.yawDeg * RI * AI,
          YB: -II.pitchDeg * RI * AI
        }))(RI, sI.gyroSensitivity) : CI
      }
      discardPending() {
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0
      }
      injectMotion(II, RI) {
        this.feed(II, RI, "local", "injected")
      }
      getCalibration() {
        return this.processor.getCalibration()
      }
      feed(II, RI, sI, WI) {
        this.source !== WI && (this.processor.reset(), this.source = WI);
        const QI = this.processor.process(II, RI, sI);
        this.pendingYawDeg += QI.yawDeg, this.pendingPitchDeg += QI.pitchDeg
      }
    }
    let mI = null;
    const VI = () => (mI || (mI = new iI), mI),
      DI = () => {
        const [II, RI] = (0, WI.useState)((() => VI().getStatus()));
        return (0, TI.g)(LI, RI), (0, WI.useEffect)((() => {
          RI(VI().getStatus())
        }), []), II
      }
  },
  10860: (II, RI, sI) => {
    sI.d(RI, {
      A: () => HI,
      E: () => SI,
      F: () => kI,
      b: () => xI,
      d: () => MI,
      h: () => WI,
      k: () => gI,
      o: () => OI,
      r: () => lI,
      u: () => EI,
      y: () => XI
    });
    const WI = II => "dualShock4" === II || "dualSense" === II,
      QI = 1356,
      TI = 1406,
      eI = [{
        vendorId: QI,
        productId: 1476,
        kind: "dualShock4"
      }, {
        vendorId: QI,
        productId: 2508,
        kind: "dualShock4"
      }, {
        vendorId: QI,
        productId: 2976,
        kind: "dualShock4"
      }, {
        vendorId: QI,
        productId: 3302,
        kind: "dualSense"
      }, {
        vendorId: QI,
        productId: 3570,
        kind: "dualSense"
      }, {
        vendorId: TI,
        productId: 8201,
        kind: "switchPro"
      }, {
        vendorId: TI,
        productId: 8198,
        kind: "joyConLeft"
      }, {
        vendorId: TI,
        productId: 8199,
        kind: "joyConRight"
      }],
      gI = eI.map((II => {
        let {
          vendorId: RI,
          productId: sI
        } = II;
        return {
          vendorId: RI,
          productId: sI
        }
      })),
      MI = (II, RI) => {
        var sI, WI;
        return null !== (sI = null === (WI = eI.find((sI => sI.vendorId === II && sI.productId === RI))) || void 0 === WI ? void 0 : WI.kind) && void 0 !== sI ? sI : null
      },
      OI = {
        dualShock4: "DualShock 4",
        dualSense: "DualSense",
        switchPro: "Switch Pro Controller",
        joyConLeft: "Joy-Con (L)",
        joyConRight: "Joy-Con (R)"
      },
      lI = {
        dualSense: 0,
        dualShock4: 0,
        switchPro: 0,
        joyConRight: 1,
        joyConLeft: 2
      },
      AI = 2e3 / 32767,
      cI = 1 / 8192,
      zI = 936 / 13371,
      JI = (II, RI, sI) => ({
        x: II.getInt16(RI, !0) * sI,
        y: II.getInt16(RI + 2, !0) * sI,
        z: II.getInt16(RI + 4, !0) * sI
      }),
      qI = II => 0 === II.x && 0 === II.y && 0 === II.z,
      XI = (II, RI, sI) => null === RI ? null : "dualShock4" === II ? 16 * (sI - RI & 65535) / 3 / 1e6 : (sI - RI >>> 0) / 3 / 1e6,
      wI = (II, RI) => "joyConRight" === RI ? {
        x: II.y,
        y: -II.z,
        z: -II.x
      } : {
        x: -II.y,
        y: II.z,
        z: -II.x
      },
      EI = (II, RI, sI, QI) => WI(II) ? ((II, RI, sI, WI) => {
        const QI = ((II, RI, sI) => "dualShock4" === II ? 1 === RI && sI >= 63 ? 0 : 17 === RI && sI >= 65 ? 2 : null : 1 === RI && sI >= 62 ? 0 : 49 === RI && sI >= 63 ? 1 : null)(II, RI, sI.byteLength);
        if (null === QI) return null;
        if (2976 === WI && 1 === RI && 0 !== (4 & sI.getUint8(30))) return null;
        const TI = QI + ("dualShock4" === II ? 12 : 15),
          eI = JI(sI, TI, AI),
          gI = JI(sI, TI + 6, cI);
        return qI(eI) && qI(gI) ? null : {
          readings: [{
            gyro: eI,
            accel: gI
          }],
          dtSec: null,
          sensorClock: "dualShock4" === II ? sI.getUint16(QI + 9, !0) : sI.getUint32(QI + 27, !0)
        }
      })(II, RI, sI, QI) : ((II, RI, sI) => {
        if (48 !== RI && 49 !== RI || sI.byteLength < 48) return null;
        const WI = [];
        for (let QI = 0; QI < 3; QI++) {
          const RI = JI(sI, 12 + 12 * QI, 244e-6),
            TI = JI(sI, 18 + 12 * QI, zI);
          if (qI(TI) && qI(RI)) return null;
          WI.push({
            gyro: wI(TI, II),
            accel: wI(RI, II)
          })
        }
        return {
          readings: WI,
          dtSec: .005,
          sensorClock: null
        }
      })(II, RI, sI),
      kI = 1,
      bI = [0, 1, 64, 64, 0, 1, 64, 64],
      xI = (II, RI, sI) => new Uint8Array([15 & II, ...bI, RI, ...sI]),
      SI = [{
        subcommand: 64,
        args: [1]
      }, {
        subcommand: 3,
        args: [48]
      }],
      HI = {
        dualShock4: [2, 5],
        dualSense: [5]
      }
  },
  10217: (II, RI, sI) => {
    sI.d(RI, {
      b: () => iI,
      f: () => YI,
      j: () => SI,
      k: () => zI.h,
      m: () => DI,
      q: () => VI,
      s: () => HI,
      w: () => BI,
      z: () => zI.q,
      A: () => zI.v,
      B: () => UI,
      E: () => zI.C,
      G: () => ZI
    });
    var WI = sI(73),
      QI = sI(30),
      TI = sI(35),
      eI = sI(1825),
      gI = sI(1587),
      MI = sI(10198),
      OI = sI(10224),
      lI = sI(10182),
      AI = sI(10165),
      cI = sI(10231),
      zI = sI(1766),
      JI = sI(10173),
      qI = sI(10652),
      XI = sI(5794),
      wI = sI(138);
    class EI {
      constructor(II) {
        this.deps = II, this.pads = new Map
      }
      observe(II, RI, sI) {
        if (!this.deps.touchOnly) return;
        const WI = this.pads.get(RI.id);
        "proven" !== WI && sI ? (this.pads.set(RI.id, "proven"), void 0 !== WI && this.deps.onReleased(RI, II, II.timestampMs - WI)) : void 0 === WI && (this.pads.set(RI.id, II.timestampMs), this.deps.onHeld(RI, II)), this.deps.setMayHide("proven" === this.pads.get(RI.id))
      }
    }
    const kI = II => II.values.flatMap(((II, RI) => II >= JI.P ? [String(RI)] : [])).join(",") || "none",
      bI = (II, RI, WI, QI, TI) => {
        const eI = (0, zI.f)(),
          gI = document.visibilityState,
          MI = document.hasFocus(),
          OI = "GO" === II ? "touch HUD pad held" : "touch HUD pad released";
        Promise.all([Promise.resolve().then((() => sI(4653))), Promise.resolve().then((() => sI(1611))), Promise.resolve().then((() => sI(157)))]).then((sI => {
          let [{
            logControllerHudHoldToGtag: lI
          }, {
            logClientLineFromEveryPage: AI
          }, {
            siteUsed: cI
          }] = sI;
          lI(II, RI.family, null === TI ? void 0 : Math.round(TI / 1e3)), AI(OI, xI(RI, WI, QI, TI, eI, gI, MI, cI))
        }), (() => {}))
      },
      xI = (II, RI, sI, WI, QI, TI, eI, gI) => {
        var MI;
        const OI = {
          pad_id: II.id.slice(0, 120),
          pad_family: II.family,
          pad_mapping: null !== (MI = null === sI || void 0 === sI ? void 0 : sI.mapping) && void 0 !== MI ? MI : "unread",
          pad_axes: sI ? String(sI.axes.length) : "unread",
          pad_buttons: sI ? String(sI.buttons.length) : "unread",
          pressed: kI(RI),
          ms_since_touch: null === QI ? "none" : String(Math.round(RI.timestampMs - QI)),
          visibility: TI,
          focused: String(eI),
          site: gI
        };
        return null !== WI && (OI.held_ms = String(Math.round(WI))), OI
      };
    const SI = II => !II.repeat && !(0, qI.d)(II.key),
      HI = "PadHidesCursor";
    let pI = !1;
    const vI = II => {
        II !== pI && (pI = II, document.documentElement.classList.toggle(HI, II))
      },
      KI = new class {
        constructor() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
        observe(II) {
          let RI = !1,
            sI = !1;
          II.values.forEach(((II, WI) => {
            const QI = II >= (this.buttonsDown[WI] ? JI.S : JI.P);
            QI && !this.buttonsDown[WI] && (RI = !0, sI = !0), this.buttonsDown[WI] = QI
          }));
          return [II.leftStick, II.rightStick].forEach(((II, WI) => {
            const QI = this.stickAnchors[WI];
            Math.hypot(II.x, II.y) < (QI ? JI.S : .3) ? this.stickAnchors[WI] = null : (!QI || Math.hypot(II.x - QI.x, II.y - QI.y) >= .3) && (this.stickAnchors[WI] = {
              x: II.x,
              y: II.y
            }, RI = !0, sI ||= !QI)
          })), RI && (this.lastActivityMs = II.timestampMs), this.onlyMovedOn = RI && !sI, RI
        }
        wasOnlyMoveOn() {
          return this.onlyMovedOn
        }
        isHolding(II) {
          return !(II - this.lastActivityMs >= 1e3) && (this.buttonsDown.some((II => II)) || this.stickAnchors.some((II => null !== II)))
        }
        isStickOffRest() {
          return this.stickAnchors.some((II => null !== II))
        }
        reset() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
      },
      rI = (dI = () => AI.g.getActiveGamepad(), new EI({
        touchOnly: "touchOnly" === (0, wI.e)(),
        setMayHide: zI.t,
        onHeld: (II, RI) => {
          bI("GO", II, RI, dI(), null)
        },
        onReleased: (II, RI, sI) => {
          bI("released", II, RI, dI(), sI)
        }
      }));
    var dI;
    let jI = null,
      nI = !1;
    const ZI = () => nI;
    let LI = null,
      CI = !1,
      FI = null;
    const iI = () => FI;
    let mI = !1;
    const VI = (II, RI) => {
        if (!KI.observe(II)) return !1;
        if (rI.observe(II, RI, KI.isStickOffRest()), mI && KI.wasOnlyMoveOn() && !(0, zI.h)()) return !1;
        mI = !1, nI = !1;
        const sI = !(0, zI.h)();
        return sI && (jI = II, FI = !pI && CI && LI ? {
          ...LI
        } : null), CI = !1, (0, zI.q)("gamepad"), vI(!0), (0, cI.r)((0, MI.j)()), sI
      },
      DI = II => !(0, zI.h)() || II === jI,
      BI = () => {
        KI.reset()
      },
      tI = () => {
        const II = QI.b.get("activeInputDevice"),
          RI = "gamepad" === II ? AI.g.getActivePad() : null;
        return {
          device: II,
          inGame: (0, gI.y)(),
          padMovesMouse: null !== RI && (0, lI.e)(RI.id)
        }
      },
      fI = II => {
        document.pointerLockElement ? LI = null : (LI ??= {
          x: 0,
          y: 0
        }, LI.x = II.clientX, LI.y = II.clientY)
      },
      YI = () => {
        const II = new XI.c,
          RI = RI => {
            II.reset(), mI = !1, (0, zI.q)(RI)
          },
          sI = II => {
            if (II.isTrusted) {
              if (II instanceof KeyboardEvent) {
                if ((0, zI.m)(II), !SI(II)) return;
                nI = !0
              }
              if (II instanceof PointerEvent && "touch" === II.pointerType) return LI = null, void RI("touch");
              II instanceof PointerEvent && (fI(II), CI = !0), ("pointerdown" !== II.type || (II => {
                let {
                  device: RI,
                  inGame: sI,
                  padMovesMouse: WI
                } = II;
                return !("gamepad" === RI && WI && sI)
              })(tI())) && RI("keyboardMouse")
            }
          },
          WI = II => {
            II.isTrusted && (LI = null, RI("touch"))
          },
          eI = II => {
            II.isTrusted && "touch" !== II.pointerType && !II.relatedTarget && (LI = null)
          },
          gI = sI => {
            if (!sI.isTrusted || "touch" === sI.pointerType) return;
            fI(sI);
            const WI = sI.movementX || 0,
              TI = sI.movementY || 0;
            if (0 === WI && 0 === TI) return;
            if (CI = !0, vI(!1), "keyboardMouse" === QI.b.get("activeInputDevice")) return;
            const eI = KI.isHolding(sI.timeStamp),
              gI = tI(),
              MI = (II => {
                let {
                  device: RI,
                  inGame: sI,
                  padMovesMouse: WI,
                  padHolding: QI
                } = II;
                return ("gamepad" !== RI || !WI) && "keyboardMouse" !== RI && (sI || !QI)
              })({
                ...gI,
                inGame: gI.inGame && (0, OI.c)(),
                padHolding: eI
              });
            MI && II.add(WI, TI, sI.timeStamp) && (RI("keyboardMouse"), mI = KI.isStickOffRest())
          },
          MI = II => {
            vI("gamepad" === II)
          },
          lI = {
            capture: !0,
            passive: !0
          };
        window.addEventListener("keydown", sI, lI), window.addEventListener("pointerdown", sI, lI), window.addEventListener("wheel", sI, lI), window.addEventListener("touchstart", WI, lI), window.addEventListener("pointermove", gI, lI), window.addEventListener("pointerout", eI, lI);
        const AI = TI.m.subscribe("appManagerUpdated|activeInputDevice", MI);
        return MI(QI.b.get("activeInputDevice")), () => {
          window.removeEventListener("keydown", sI, lI), window.removeEventListener("pointerdown", sI, lI), window.removeEventListener("wheel", sI, lI), window.removeEventListener("touchstart", WI, lI), window.removeEventListener("pointermove", gI, lI), window.removeEventListener("pointerout", eI, lI), LI = null, TI.m.unsubscribe(AI), vI(!1)
        }
      },
      UI = () => {
        const [II, RI] = (0, WI.useState)(MI.j);
        return (0, eI.g)(MI.b, (() => {
          RI((0, MI.j)())
        })), (0, eI.g)(AI.e, (() => {
          RI((0, MI.j)())
        })), II
      }
  },
  10203: (II, RI, sI) => {
    sI.d(RI, {
      e: () => WI,
      f: () => QI
    });
    const WI = ["xbox", "playstation", "nintendo", "steamdeck", "generic"],
      QI = II => WI.includes(II)
  },
  10684: (II, RI, sI) => {
    sI.d(RI, {
      b: () => eI,
      d: () => TI,
      g: () => MI,
      j: () => gI
    });
    var WI = sI(1825),
      QI = sI(1779);
    const TI = "controllerInventoryCursorChanged",
      eI = {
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
      gI = () => {
        var II, RI;
        return (0, WI.i)(TI, null !== (II = null === (RI = (0, QI.h)()) || void 0 === RI ? void 0 : RI.getInventoryCursorState()) && void 0 !== II ? II : eI)
      },
      MI = () => {
        var II, RI;
        return null !== (II = null === (RI = (0, QI.h)()) || void 0 === RI ? void 0 : RI.isPadSteppingSlots()) && void 0 !== II && II
      }
  },
  10681: (II, RI, sI) => {
    sI.d(RI, {
      c: () => cI,
      d: () => gI,
      e: () => MI,
      h: () => eI,
      k: () => TI,
      n: () => lI,
      r: () => AI
    });
    let WI = null;
    const QI = new Set,
      TI = II => (WI = II, () => {
        if (WI === II) {
          WI = null;
          for (const II of QI) II()
        }
      }),
      eI = II => (QI.add(II), () => {
        QI.delete(II)
      }),
      gI = () => WI,
      MI = () => null !== WI;
    let OI = null;
    const lI = II => {
        OI = II
      },
      AI = () => {
        const II = OI;
        return OI = null, II
      },
      cI = (II, RI) => {
        var sI, WI;
        return null !== (sI = null !== (WI = II.find((II => II.element === RI))) && void 0 !== WI ? WI : II.find((II => II.element.contains(RI)))) && void 0 !== sI ? sI : null
      }
  },
  10692: (II, RI, sI) => {
    sI.d(RI, {
      c: () => TI,
      e: () => eI
    });
    var WI = sI(73);
    const QI = new WeakMap,
      TI = II => {
        var RI, sI;
        return null !== (RI = null === (sI = QI.get(II)) || void 0 === sI ? void 0 : sI.current) && void 0 !== RI ? RI : null
      },
      eI = (II, RI) => {
        const sI = (0, WI.useRef)(RI);
        sI.current = RI;
        const TI = (0, WI.useRef)(null);
        (0, WI.useEffect)((() => {
          const RI = II.current,
            WI = TI.current;
          RI !== WI && (WI && QI.get(WI) === sI && QI.delete(WI), TI.current = RI, RI && QI.set(RI, sI))
        })), (0, WI.useEffect)((() => () => {
          const II = TI.current;
          II && QI.get(II) === sI && QI.delete(II), TI.current = null
        }), [])
      }
  },
  10832: (II, RI, sI) => {
    sI.d(RI, {
      e: () => gI,
      g: () => OI,
      k: () => AI,
      l: () => lI,
      m: () => MI,
      p: () => zI
    });
    var WI = sI(35),
      QI = sI(2444),
      TI = sI(1779),
      eI = sI(1766);
    const gI = II => {
        var RI, sI;
        return (0, eI.h)() && null !== (RI = null === (sI = (0, TI.h)()) || void 0 === sI ? void 0 : sI.getGlyphForNoaAction(II)) && void 0 !== RI ? RI : null
      },
      MI = "controllerGlyph:",
      OI = II => {
        var RI, sI;
        return null !== (RI = null === (sI = (0, TI.h)()) || void 0 === sI ? void 0 : sI.getPadGlyphIconName(II)) && void 0 !== RI ? RI : `${MI}xbox/${II}`
      },
      lI = II => II.startsWith(MI),
      AI = II => {
        var RI, sI;
        return lI(II) && null !== (RI = null === (sI = (0, TI.h)()) || void 0 === sI ? void 0 : sI.getPadGlyphIconUrl(II)) && void 0 !== RI ? RI : null
      },
      cI = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", eI.d, QI.e, QI.d],
      zI = II => {
        const RI = cI.map((RI => WI.m.subscribe(RI, II)));
        return () => {
          for (const II of RI) WI.m.unsubscribe(II)
        }
      }
  },
  10224: (II, RI, sI) => {
    sI.d(RI, {
      b: () => OI,
      c: () => lI,
      d: () => MI,
      h: () => gI
    });
    var WI = sI(30),
      QI = sI(2068),
      TI = sI(2202);
    const eI = new Map,
      gI = (II, RI) => (eI.has(II) && console.warn(`Gameplay blocker "${II}" registered twice; the newer one replaces it.`), eI.set(II, RI), () => {
        eI.get(II) === RI && eI.delete(II)
      }),
      MI = () => (0, TI.e)(document.activeElement),
      OI = function() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const [RI, sI] of eI)
          if (!II.includes(RI) && sI()) return RI;
        return null
      },
      lI = function() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return "inGame" === WI.b.get("gameState") && (!(0, QI.k)() && (!MI() && null === OI(II)))
      }
  },
  10173: (II, RI, sI) => {
    sI.d(RI, {
      A: () => TI,
      D: () => AI,
      G: () => kI,
      H: () => jI,
      I: () => bI,
      J: () => wI,
      M: () => XI,
      N: () => OI,
      P: () => cI,
      S: () => zI,
      V: () => QI,
      Y: () => WI,
      ab: () => SI,
      db: () => rI,
      e: () => ZI,
      h: () => dI,
      hb: () => nI,
      k: () => lI,
      kb: () => xI,
      o: () => MI,
      p: () => gI,
      r: () => pI,
      v: () => EI,
      y: () => HI
    });
    const WI = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "View", "Menu", "LS", "RS", "Up", "Down", "Left", "Right", "Home"],
      QI = WI.length,
      TI = function() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return {
          values: new Array(QI).fill(0),
          leftStick: {
            x: 0,
            y: 0
          },
          rightStick: {
            x: 0,
            y: 0
          },
          timestampMs: II
        }
      },
      eI = Object.fromEntries(WI.map(((II, RI) => [II, RI]))),
      gI = II => eI[II],
      MI = function(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .95;
        const WI = Math.hypot(II.x, II.y);
        if (WI <= RI) return {
          x: 0,
          y: 0
        };
        const QI = Math.min(1, (WI - RI) / Math.max(1e-4, sI - RI));
        return {
          x: II.x / WI * QI,
          y: II.y / WI * QI
        }
      },
      OI = ["exponential", "linear", "boost"],
      lI = (II, RI) => {
        const sI = Math.hypot(II.x, II.y);
        if (0 === sI) return {
          x: 0,
          y: 0
        };
        const WI = ((II, RI) => {
          const sI = Math.max(0, Math.min(1, II));
          return "linear" === RI ? sI : sI * sI
        })(sI, RI);
        return {
          x: II.x / sI * WI,
          y: II.y / sI * WI
        }
      },
      AI = .5,
      cI = .3,
      zI = .2,
      JI = gI("LT"),
      qI = gI("RT"),
      XI = II => II === JI || II === qI,
      wI = (II, RI) => {
        const sI = gI(RI);
        return XI(sI) ? II[sI] > .35 : II[sI] >= AI
      },
      EI = (II, RI) => II.map(((II, sI) => XI(sI) ? RI[sI] ? II > .35 : II >= .55 : II >= AI)),
      kI = ["Up", "Down", "Left", "Right"],
      bI = II => kI.includes(II),
      xI = function(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .5;
        return Math.hypot(II.x, II.y) < RI ? null : Math.abs(II.x) > Math.abs(II.y) ? II.x > 0 ? "Right" : "Left" : II.y > 0 ? "Down" : "Up"
      },
      SI = {
        initialDelayMs: 350,
        intervalMs: 120
      },
      HI = {
        initialDelayMs: 350,
        intervalMs: 150
      },
      pI = ["default", "slow", "off"],
      vI = 800,
      KI = 250,
      rI = (II, RI) => "off" === RI ? null : "slow" === RI ? {
        initialDelayMs: Math.max(II.initialDelayMs, vI),
        intervalMs: Math.max(II.intervalMs, KI)
      } : II;
    class dI {
      constructor(II) {
        this.readTiming = II, this.GO = !1, this.timing = null, this.nextFireMs = 0
      }
      update(II, RI) {
        return II ? this.GO ? !!(this.timing && RI >= this.nextFireMs) && (this.nextFireMs = RI + this.timing.intervalMs, !0) : (this.GO = !0, this.timing = this.readTiming(), this.nextFireMs = RI + (null !== (sI = null === (WI = this.timing) || void 0 === WI ? void 0 : WI.initialDelayMs) && void 0 !== sI ? sI : 0), !0) : (this.GO = !1, !1);
        var sI, WI
      }
      reset() {
        this.GO = !1
      }
    }
    const jI = {
        initialDelayMs: 350,
        intervalMs: 80
      },
      nI = {
        initialDelayMs: 400,
        intervalMs: 90
      };
    class ZI {
      constructor(II) {
        this.timer = II, this.direction = null
      }
      update(II, RI) {
        return II !== this.direction && (this.timer.reset(), this.direction = II), this.timer.update(null !== II, RI) ? II : null
      }
      reset() {
        this.timer.reset(), this.direction = null
      }
    }
  },
  10695: (II, RI, sI) => {
    sI.d(RI, {
      e: () => QI,
      h: () => TI
    });
    let WI = -1 / 0;
    const QI = () => {
        WI = performance.now()
      },
      TI = II => performance.now() - WI < II
  },
  10656: (II, RI, sI) => {
    sI.d(RI, {
      b: () => eI,
      d: () => TI
    });
    var WI = sI(10198),
      QI = sI(10173);
    const TI = II => (0, QI.db)(II, (0, WI.g)().buttonRepeat),
      eI = II => new QI.h((() => TI(II)))
  },
  10213: (II, RI, sI) => {
    sI.d(RI, {
      b: () => MI,
      c: () => TI,
      g: () => gI
    });
    var WI = sI(35),
      QI = sI(10198);
    const TI = (II, RI) => "OpenShop" === II ? "shop" === RI : "OpenLobbyLeaderboard" !== II || "leaderboard" === RI;
    let eI = !1;
    const gI = II => {
        II !== eI && (eI = II, WI.m.QA(QI.b, (0, QI.g)()))
      },
      MI = () => ((II, RI) => "shop" === II && RI ? "shop" : "leaderboard")((0, QI.g)().leaderboardButton, eI)
  },
  10210: (II, RI, sI) => {
    sI.d(RI, {
      B: () => MI,
      C: () => gI,
      D: () => xI,
      E: () => cI,
      I: () => zI,
      K: () => AI,
      O: () => bI,
      S: () => OI,
      V: () => wI,
      W: () => KI,
      Y: () => kI,
      Z: () => qI,
      _: () => XI,
      ab: () => JI,
      e: () => CI,
      eb: () => EI,
      h: () => iI,
      hb: () => nI,
      j: () => rI,
      jb: () => TI,
      kb: () => SI,
      m: () => eI,
      nb: () => FI,
      p: () => vI,
      rb: () => pI,
      s: () => HI,
      v: () => ZI,
      w: () => LI,
      x: () => lI
    });
    var WI = sI(10189),
      QI = sI(10173);
    const TI = {
        min: 25,
        max: 500,
        step: 5
      },
      eI = {
        min: 25,
        max: 100,
        step: 5
      },
      gI = {
        min: 0,
        max: .4,
        step: .01
      },
      MI = {
        min: 25,
        max: 300,
        step: 5
      },
      OI = {
        min: .5,
        max: 6,
        step: .1
      },
      lI = (II, RI) => {
        if (!Number.isFinite(II)) return RI.min;
        const sI = RI.min + Math.round((II - RI.min) / RI.step) * RI.step,
          WI = Math.min(RI.max, Math.max(RI.min, sI));
        return Math.round(1e3 * WI) / 1e3
      },
      AI = II => `${Math.round(II)}%`,
      cI = II => AI(100 * II),
      zI = II => `${II.toFixed(1)}\xd7`,
      JI = [{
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
      qI = [{
        value: "exponential",
        labelKey: "controller:settingsCurveExponential"
      }, {
        value: "linear",
        labelKey: "controller:settingsCurveLinear"
      }, {
        value: "boost",
        labelKey: "controller:settingsCurveBoost"
      }],
      XI = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "focus",
        labelKey: "controller:settingsMenuNavFocus"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      wI = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "slot",
        labelKey: "controller:settingsInventoryNavSlot"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      EI = [{
        value: "wheel",
        labelKey: "controller:settingsQuickChatWheel"
      }, {
        value: "off",
        labelKey: "controller:settingsQuickChatOff"
      }],
      kI = [{
        value: "shop",
        labelKey: "controller:settingsLeaderboardButtonShop"
      }, {
        value: "leaderboard",
        labelKey: "controller:settingsLeaderboardButtonLeaderboard"
      }],
      bI = [{
        value: "always",
        labelKey: "controller:settingsGyroAlways"
      }, {
        value: "aiming",
        labelKey: "controller:settingsGyroWhileAiming"
      }, {
        value: "button",
        labelKey: "controller:settingsGyroWhileButton"
      }],
      xI = [{
        value: "tapHold",
        labelKey: "controller:settingsEmoteButtonTapHold"
      }, {
        value: "wheel",
        labelKey: "controller:settingsEmoteButtonWheel"
      }],
      SI = [{
        value: "toggle",
        labelKey: "controller:settingsSneakToggle"
      }, {
        value: "hold",
        labelKey: "controller:settingsSneakHold"
      }],
      HI = [{
        value: "default",
        labelKey: "controller:settingsButtonRepeatDefault"
      }, {
        value: "slow",
        labelKey: "controller:settingsButtonRepeatSlow"
      }, {
        value: "off",
        labelKey: "controller:settingsButtonRepeatOff"
      }],
      pI = [{
        value: "short",
        labelKey: "controller:settingsTapHoldShort"
      }, {
        value: "medium",
        labelKey: "controller:settingsTapHoldMedium"
      }, {
        value: "long",
        labelKey: "controller:settingsTapHoldLong"
      }],
      vI = [{
        value: "hold",
        labelKey: "controller:settingsAttackHold"
      }, {
        value: "toggle",
        labelKey: "controller:settingsAttackToggle"
      }],
      KI = {
        southpaw: "controller:settingsLayoutSouthpaw",
        triggersSwapped: "controller:settingsLayoutTriggersSwapped"
      },
      rI = {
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
      dI = {
        gameplay: "controller:settingsGroupGameplay",
        menu: "controller:settingsGroupMenus",
        inventory: "controller:settingsGroupInventory",
        keyboard: "controller:settingsGroupKeyboard"
      },
      jI = [{
        kind: "fixed",
        stick: "move",
        labelKey: "controller:settingsActionMove"
      }, {
        kind: "fixed",
        stick: "look",
        labelKey: "controller:settingsActionLook"
      }],
      nI = WI.g.map((II => {
        let {
          group: RI,
          actions: sI
        } = II;
        const WI = sI.map((II => ({
          kind: "action",
          action: II
        })));
        return {
          titleKey: dI[RI],
          rows: "gameplay" === RI ? [...jI, ...WI] : WI
        }
      })),
      ZI = QI.Y.filter((II => "Home" !== II)),
      LI = 1e4;
    class CI {
      constructor(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
        this.cancelButton = II, this.openButton = RI, this.accepts = sI, this.startMs = null, this.ignoredUntilMs = new Map, this.cancelDownAtMs = null
      }
      update(II, RI) {
        var sI;
        this.updateIgnored(II, RI);
        const WI = RI - (null !== (sI = this.startMs) && void 0 !== sI ? sI : RI) >= 250;
        for (const QI of ZI)
          if (QI !== this.cancelButton && WI && !this.ignoredUntilMs.has(QI) && II.wasPressed(QI) && this.accepts(QI)) return {
            kind: "bind",
            button: QI
          };
        if (this.ignoredUntilMs.has(this.cancelButton)) return null;
        if (II.wasPressed(this.cancelButton)) {
          if (!this.accepts(this.cancelButton)) return {
            kind: "cancel"
          };
          this.cancelDownAtMs = RI
        }
        return null === this.cancelDownAtMs ? null : II.isHeld(this.cancelButton) && RI - this.cancelDownAtMs >= 700 ? (this.cancelDownAtMs = null, {
          kind: "bind",
          button: this.cancelButton
        }) : II.wasReleased(this.cancelButton) ? (this.cancelDownAtMs = null, {
          kind: "cancel"
        }) : null
      }
      getBindHoldProgress(II) {
        return null === this.cancelDownAtMs ? 0 : Math.min(1, (II - this.cancelDownAtMs) / 700)
      }
      updateIgnored(II, RI) {
        if (null === this.startMs) {
          this.startMs = RI;
          for (const RI of ZI) II.isDown(RI) && this.ignoredUntilMs.set(RI, 1 / 0);
          this.openButton && !this.ignoredUntilMs.has(this.openButton) && this.ignoredUntilMs.set(this.openButton, RI + 250)
        }
        for (const [sI, WI] of this.ignoredUntilMs) {
          const QI = II.isDown(sI);
          WI === 1 / 0 ? QI || sI !== this.openButton ? QI || this.ignoredUntilMs.delete(sI) : this.ignoredUntilMs.set(sI, RI + 250) : RI >= WI ? this.ignoredUntilMs.delete(sI) : QI && this.ignoredUntilMs.set(sI, 1 / 0)
        }
      }
    }
    const FI = 6e3;
    class iI {
      constructor() {
        this.downAtMs = null, this.pressesAtMs = []
      }
      update(II, RI) {
        let {
          pressed: sI,
          GO: WI
        } = II;
        if (sI) {
          const II = this.pressesAtMs.at(-1);
          if (this.pressesAtMs = void 0 !== II && RI - II < 1500 ? [...this.pressesAtMs, RI] : [RI], this.pressesAtMs.length >= 3) return 1
        }
        return WI ? (this.downAtMs ??= RI, Math.min(1, (RI - this.downAtMs) / 1500)) : (this.downAtMs = null, 0)
      }
    }
  },
  10712: (II, RI, sI) => {
    sI.d(RI, {
      b: () => TI,
      f: () => QI
    });
    let WI = null;
    const QI = function(II) {
        const RI = {
          cycle: II,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return WI = RI, () => {
          WI === RI && (WI = null)
        }
      },
      TI = () => {
        var II;
        return null !== (II = WI) && void 0 !== II && II.canCycle() ? WI.cycle : null
      }
  },
  6678: (II, RI, sI) => {
    sI.d(RI, {
      d: () => TI,
      e: () => eI
    });
    var WI = sI(73);
    const QI = new WeakMap,
      TI = II => {
        var RI;
        const sI = II.closest("[data-pad-slider]");
        return sI && null !== (RI = QI.get(sI)) && void 0 !== RI ? RI : null
      },
      eI = (II, RI) => {
        const sI = (0, WI.useRef)(RI);
        sI.current = RI, (0, WI.useEffect)((() => {
          if (II.current) return ((II, RI) => (QI.set(II, RI), () => {
            QI.get(II) === RI && QI.delete(II)
          }))(II.current, {
            adjust: II => {
              sI.current.adjust(II)
            },
            setFraction: II => {
              sI.current.setFraction(II)
            },
            endDrag: () => {
              sI.current.endDrag()
            }
          })
        }), [II])
      }
  },
  10826: (II, RI, sI) => {
    sI.d(RI, {
      d: () => QI,
      f: () => eI,
      i: () => TI,
      k: () => WI,
      m: () => gI,
      p: () => OI,
      s: () => lI
    });
    const WI = "controllerActionWheelOpen",
      QI = "controllerActionWheelAim",
      TI = "controllerActionWheelCommit",
      eI = "controllerActionWheelClose",
      gI = "controllerActionWheelPick";
    let MI = !1;
    const OI = () => MI,
      lI = II => {
        MI = II
      }
  },
  10824: (II, RI, sI) => {
    sI.d(RI, {
      d: () => TI,
      e: () => QI
    });
    let WI = 0;
    const QI = () => {
        WI++
      },
      TI = () => WI
  },
  10707: (II, RI, sI) => {
    sI.d(RI, {
      e: () => MI,
      f: () => QI,
      i: () => eI,
      k: () => TI,
      l: () => WI,
      n: () => OI
    });
    const WI = "controllerQuickChatWheelOpen",
      QI = "controllerQuickChatWheelAim",
      TI = "controllerQuickChatWheelCommit",
      eI = "controllerQuickChatWheelClose";
    let gI = !1;
    const MI = () => gI,
      OI = II => {
        gI = II
      }
  },
  10726: (II, RI, sI) => {
    sI.d(RI, {
      e: () => TI,
      f: () => QI
    });
    var WI = sI(35);
    const QI = "localBlockBroken";

    function TI() {
      return {
        onPlayerChangeBlock(II, RI, sI, TI, eI, gI) {
          "Air" === gI && WI.m.QA(QI)
        }
      }
    }
  },
  10721: (II, RI, sI) => {
    sI.d(RI, {
      c: () => QI
    });
    var WI = sI(1532);

    function QI(II, RI) {
      var sI, QI;
      try {
        const sI = (0, WI.d)();
        if ("function" === typeof sI) {
          const WI = new sI(II, RI);
          if (WI.type === II) return WI
        }
      } catch {}
      const TI = document.createEvent("Event");
      return TI.initEvent(II, null !== (sI = null === RI || void 0 === RI ? void 0 : RI.bubbles) && void 0 !== sI && sI, null !== (QI = null === RI || void 0 === RI ? void 0 : RI.cancelable) && void 0 !== QI && QI), TI
    }
  },
  10789: (II, RI, sI) => {
    sI.d(RI, {
      d: () => eI
    });
    var WI = sI(10795),
      QI = sI(744),
      TI = sI(157);

    function eI(II) {
      var RI, sI;
      if ((0, QI.L)(II)) return !0;
      const eI = null !== (RI = null === (sI = TI.siteUsedData[TI.siteUsed]) || void 0 === sI ? void 0 : sI.adConfig.showRewardedAds) && void 0 !== RI && RI;
      for (const QI in II) {
        const RI = II[QI];
        if (null !== RI && void 0 !== RI && RI.items)
          for (const II in RI.items)
            if ((0, WI.j)(RI.items[II], eI)) return !1
      }
      return !0
    }
  },
  10829: () => {},
  10239: (II, RI, sI) => {
    II.exports = sI.p + "static/media/A.926fb88933484dfbde14.svg"
  },
  10245: (II, RI, sI) => {
    II.exports = sI.p + "static/media/B.9f5ec099f78f84e44427.svg"
  },
  10253: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  10259: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  10264: (II, RI, sI) => {
    II.exports = sI.p + "static/media/LB.3a20b15927b55d5d8b60.svg"
  },
  10267: (II, RI, sI) => {
    II.exports = sI.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  10274: (II, RI, sI) => {
    II.exports = sI.p + "static/media/LT.9fdc5e69011b9d41f50a.svg"
  },
  10277: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  10279: (II, RI, sI) => {
    II.exports = sI.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10283: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Menu.c903a662eb685211e52e.svg"
  },
  10286: (II, RI, sI) => {
    II.exports = sI.p + "static/media/RB.bba470ddb76ceec5d168.svg"
  },
  10288: (II, RI, sI) => {
    II.exports = sI.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  10296: (II, RI, sI) => {
    II.exports = sI.p + "static/media/RT.e5a9fbcc3c79550111ca.svg"
  },
  10299: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  10305: (II, RI, sI) => {
    II.exports = sI.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10307: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  10313: (II, RI, sI) => {
    II.exports = sI.p + "static/media/View.0c9378b5d720a636d50d.svg"
  },
  10315: (II, RI, sI) => {
    II.exports = sI.p + "static/media/X.c9377519af94e6dce1d7.svg"
  },
  10318: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Y.62d8c17731dd2e172426.svg"
  },
  10320: (II, RI, sI) => {
    II.exports = sI.p + "static/media/A.958a6de9474f8d0c9caf.svg"
  },
  10327: (II, RI, sI) => {
    II.exports = sI.p + "static/media/B.d05958bfa88a1162b47a.svg"
  },
  10329: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Down.db68fb3980768eb54671.svg"
  },
  10333: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  10341: (II, RI, sI) => {
    II.exports = sI.p + "static/media/LB.37a3c5128c958ec2a0c2.svg"
  },
  10349: (II, RI, sI) => {
    II.exports = sI.p + "static/media/LS.15b0cc5bf3f2fe7bbd8b.svg"
  },
  10352: (II, RI, sI) => {
    II.exports = sI.p + "static/media/LT.5412ae5222c69f8c833f.svg"
  },
  10360: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Left.4457b2895ce94a5df32e.svg"
  },
  10368: (II, RI, sI) => {
    II.exports = sI.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10375: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Menu.1e8427f8133c9d456c53.svg"
  },
  10381: (II, RI, sI) => {
    II.exports = sI.p + "static/media/RB.c96c4aa2590209e930c7.svg"
  },
  10390: (II, RI, sI) => {
    II.exports = sI.p + "static/media/RS.8d70d147cf1ab136e845.svg"
  },
  10393: (II, RI, sI) => {
    II.exports = sI.p + "static/media/RT.1e4691bb5a7c049693df.svg"
  },
  10399: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Right.a1e101413040c540b879.svg"
  },
  10407: (II, RI, sI) => {
    II.exports = sI.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10412: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Up.7544a65ad4f611a55775.svg"
  },
  10421: (II, RI, sI) => {
    II.exports = sI.p + "static/media/View.003cae39de89cae0b9d8.svg"
  },
  10430: (II, RI, sI) => {
    II.exports = sI.p + "static/media/X.d88b6e62dd8fb4bda32a.svg"
  },
  10437: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Y.428d3e70775877892f82.svg"
  },
  10442: (II, RI, sI) => {
    II.exports = sI.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  10444: (II, RI, sI) => {
    II.exports = sI.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  10446: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  10453: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Home.ea8b009cfa9562aa644e.svg"
  },
  10459: (II, RI, sI) => {
    II.exports = sI.p + "static/media/LB.f283d355d22fc107d6d6.svg"
  },
  10464: (II, RI, sI) => {
    II.exports = sI.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  10472: (II, RI, sI) => {
    II.exports = sI.p + "static/media/LT.13e66c122e7ee04bb876.svg"
  },
  10480: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  10483: (II, RI, sI) => {
    II.exports = sI.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10487: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Menu.90fc4e918900eb5062a0.svg"
  },
  10494: (II, RI, sI) => {
    II.exports = sI.p + "static/media/RB.918a7f16dc054d96b6f3.svg"
  },
  10502: (II, RI, sI) => {
    II.exports = sI.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  10505: (II, RI, sI) => {
    II.exports = sI.p + "static/media/RT.a0523211130959598bed.svg"
  },
  10507: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  10515: (II, RI, sI) => {
    II.exports = sI.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10520: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  10522: (II, RI, sI) => {
    II.exports = sI.p + "static/media/View.0bc952e292c28c3baac2.svg"
  },
  10531: (II, RI, sI) => {
    II.exports = sI.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  10537: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  },
  10541: (II, RI, sI) => {
    II.exports = sI.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  10548: (II, RI, sI) => {
    II.exports = sI.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  10553: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  10559: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Home.8898f76b20962fe52ab7.svg"
  },
  10564: (II, RI, sI) => {
    II.exports = sI.p + "static/media/LB.689ba3703ae248f2e4cc.svg"
  },
  10566: (II, RI, sI) => {
    II.exports = sI.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  10571: (II, RI, sI) => {
    II.exports = sI.p + "static/media/LT.9c2d10d335ab5c590525.svg"
  },
  10577: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  10585: (II, RI, sI) => {
    II.exports = sI.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10592: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Menu.9e485791ea97009871ca.svg"
  },
  10594: (II, RI, sI) => {
    II.exports = sI.p + "static/media/RB.7ee5ce48dd551f993f80.svg"
  },
  10600: (II, RI, sI) => {
    II.exports = sI.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  10603: (II, RI, sI) => {
    II.exports = sI.p + "static/media/RT.903ecadc55a9e9e00f07.svg"
  },
  10612: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  10617: (II, RI, sI) => {
    II.exports = sI.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10626: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  10632: (II, RI, sI) => {
    II.exports = sI.p + "static/media/View.3c5eeb34f0413bde4a65.svg"
  },
  10635: (II, RI, sI) => {
    II.exports = sI.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  10643: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);