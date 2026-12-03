export const id = 37;
export const ids = [37];
export const modules = {
  10194: (UU, uU, FU) => {
    var tU = {
      "./nintendo/A.svg": 10199,
      "./nintendo/B.svg": 10203,
      "./nintendo/Down.svg": 10207,
      "./nintendo/Home.svg": 10214,
      "./nintendo/LB.svg": 10220,
      "./nintendo/LS.svg": 10227,
      "./nintendo/LT.svg": 10233,
      "./nintendo/Left.svg": 10241,
      "./nintendo/LeftStick.svg": 10243,
      "./nintendo/Menu.svg": 10251,
      "./nintendo/RB.svg": 10260,
      "./nintendo/RS.svg": 10268,
      "./nintendo/RT.svg": 10277,
      "./nintendo/Right.svg": 10286,
      "./nintendo/RightStick.svg": 10290,
      "./nintendo/Up.svg": 10296,
      "./nintendo/View.svg": 10300,
      "./nintendo/X.svg": 10302,
      "./nintendo/Y.svg": 10304,
      "./playstation/A.svg": 10311,
      "./playstation/B.svg": 10319,
      "./playstation/Down.svg": 10323,
      "./playstation/Home.svg": 10328,
      "./playstation/LB.svg": 10331,
      "./playstation/LS.svg": 10339,
      "./playstation/LT.svg": 10346,
      "./playstation/Left.svg": 10353,
      "./playstation/LeftStick.svg": 10362,
      "./playstation/Menu.svg": 10365,
      "./playstation/RB.svg": 10374,
      "./playstation/RS.svg": 10377,
      "./playstation/RT.svg": 10385,
      "./playstation/Right.svg": 10394,
      "./playstation/RightStick.svg": 10397,
      "./playstation/Up.svg": 10406,
      "./playstation/View.svg": 10408,
      "./playstation/X.svg": 10415,
      "./playstation/Y.svg": 10422,
      "./steamdeck/A.svg": 10430,
      "./steamdeck/B.svg": 10439,
      "./steamdeck/Down.svg": 10443,
      "./steamdeck/Home.svg": 10451,
      "./steamdeck/LB.svg": 10455,
      "./steamdeck/LS.svg": 10459,
      "./steamdeck/LT.svg": 10467,
      "./steamdeck/Left.svg": 10474,
      "./steamdeck/LeftStick.svg": 10483,
      "./steamdeck/Menu.svg": 10485,
      "./steamdeck/RB.svg": 10488,
      "./steamdeck/RS.svg": 10496,
      "./steamdeck/RT.svg": 10500,
      "./steamdeck/Right.svg": 10503,
      "./steamdeck/RightStick.svg": 10505,
      "./steamdeck/Up.svg": 10508,
      "./steamdeck/View.svg": 10517,
      "./steamdeck/X.svg": 10524,
      "./steamdeck/Y.svg": 10531,
      "./xbox/A.svg": 10534,
      "./xbox/B.svg": 10540,
      "./xbox/Down.svg": 10546,
      "./xbox/Home.svg": 10553,
      "./xbox/LB.svg": 10559,
      "./xbox/LS.svg": 10566,
      "./xbox/LT.svg": 10570,
      "./xbox/Left.svg": 10573,
      "./xbox/LeftStick.svg": 10581,
      "./xbox/Menu.svg": 10589,
      "./xbox/RB.svg": 10593,
      "./xbox/RS.svg": 10602,
      "./xbox/RT.svg": 10604,
      "./xbox/Right.svg": 10611,
      "./xbox/RightStick.svg": 10616,
      "./xbox/Up.svg": 10618,
      "./xbox/View.svg": 10625,
      "./xbox/X.svg": 10633,
      "./xbox/Y.svg": 10640
    };

    function aU(UU) {
      var uU = gU(UU);
      return FU(uU)
    }

    function gU(UU) {
      if (!FU.o(tU, UU)) {
        var uU = new Error("Cannot find module '" + UU + "'");
        throw uU.code = "MODULE_NOT_FOUND", uU
      }
      return tU[UU]
    }
    aU.keys = function() {
      return Object.keys(tU)
    }, aU.resolve = gU, UU.exports = aU, aU.id = 10194
  },
  10797: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => SU,
      g: () => yU,
      h: () => cU
    });
    var tU = FU(55),
      aU = FU(6053),
      gU = FU(1342),
      pU = FU(1789),
      nU = FU(25),
      NU = FU(5429),
      dU = FU(3523),
      AU = FU(1487),
      oU = FU(4089),
      WU = FU(2400),
      KU = FU(2453),
      xU = FU(1424),
      LU = FU(22),
      eU = FU(1999),
      bU = FU(1331),
      qU = FU.n(bU),
      CU = FU(10802),
      vU = FU(10804),
      iU = FU(10806),
      sU = FU(10706),
      GU = FU(10809),
      PU = FU(4461),
      hU = (FU(10814), FU(1548));
    let EU = null;

    function yU() {
      return null !== EU
    }

    function cU() {
      return "pad" === EU
    }

    function zU() {
      return "inGame" === LU.d.get("gameState") && !(0, eU.n)()
    }

    function JU(UU) {
      return (0, vU.w)(UU, AU.k, vU.h, vU.j, vU.m)
    }
    const SU = (0, tU.memo)((function() {
      const {
        t: UU
      } = (0, xU.C)(), {
        userContext: uU
      } = (0, gU.b)(), [FU, LU] = (0, tU.useState)(null), [bU, yU] = (0, tU.useState)(null), cU = (0, tU.useRef)(null), SU = (0, tU.useCallback)((UU => {
        cU.current = UU, yU(UU)
      }), []), ZU = (0, tU.useRef)(0), jU = (0, tU.useRef)(null), QU = (0, tU.useRef)({
        x: 0,
        y: 0
      }), [rU, IU] = (0, tU.useState)(0), kU = (0, tU.useMemo)((() => function(UU) {
        const uU = [];
        for (let tU = 0; tU < AU.k; tU++) {
          var FU;
          uU.push(null !== (FU = UU[tU]) && void 0 !== FU ? FU : null)
        }
        return uU
      }((0, oU.j)(uU.getPlayerCosmetics().emote))), [uU, rU]);
      (0, KU.c)("cosmeticsUpdated", (UU => {
        UU.some((UU => UU.local && "emote" === UU.hU)) && IU((UU => UU + 1))
      }));
      const BU = (0, tU.useRef)(!1),
        MU = (0, tU.useCallback)((function(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          "pad" === UU && (0, iU.f)(), BU.current = uU, QU.current = {
            x: 0,
            y: 0
          }, SU(null), LU(UU)
        }), [SU]),
        XU = (0, tU.useCallback)((() => {
          LU(null), SU(null), QU.current = {
            x: 0,
            y: 0
          }
        }), [SU]),
        RU = (0, tU.useCallback)((UU => {
          if (Date.now() < ZU.current) return;
          const uU = (0, dU.g)(UU),
            FU = !!uU.holdUntilMove,
            tU = FU ? 600 : Math.ceil(1e3 * uU.animation.animation_length / dU.b) + 200;
          ZU.current = Date.now() + tU, jU.current = UU, WU.gameBridge.send("playEmote", UU), WU.gameBridge.send("applyTemporaryThirdPerson", FU ? {} : {
            durationMs: tU
          })
        }), []);
      (0, pU.d)("requestToggleEmoteWheel", (() => {
        null === FU ? zU() && MU("click") : XU()
      })), (0, pU.d)("requestEmoteWheelHoldOpen", (() => {
        null === FU && zU() && MU((0, CU.b)() ? "hold" : "click")
      })), (0, pU.d)("requestEmoteWheelPadOpen", (UU => {
        null !== FU || !zU() || (0, sU.e)() || (0, GU.r)() || MU("pad", UU)
      })), (0, pU.d)("requestEmoteRepeatLast", (() => {
        if (null !== FU || !zU() || (0, sU.e)() || (0, GU.r)()) return;
        const UU = jU.current;
        null !== UU && kU.includes(UU) ? RU(UU) : MU("pad", !0)
      }));
      const fU = () => {
        const UU = cU.current,
          uU = null !== UU ? kU[UU] : null;
        null !== uU && "pad" === FU && Date.now() < ZU.current || (XU(), null !== uU && RU(uU))
      };
      (0, pU.d)("emoteWheelPadAim", (UU => {
        if ("pad" !== FU) return;
        const uU = (0, vU.J)(UU, AU.k, cU.current);
        SU(null !== uU && null !== kU[uU] ? uU : null)
      })), (0, pU.d)("requestEmoteWheelPadCommit", (UU => {
        "pad" !== FU || UU && BU.current || fU()
      })), (0, pU.d)("appManagerUpdated|activeInputDevice", (UU => {
        null !== FU && "pad" === FU !== ("gamepad" === UU) && XU()
      })), (0, tU.useLayoutEffect)((() => (EU = FU, (0, NU.v)("emoteWheel", "pad" === FU), nU.h.ao(NU.n), () => {
        EU = null, (0, NU.v)("emoteWheel", !1), nU.h.ao(NU.n)
      })), [FU]), (0, pU.d)("requestEmoteWheelHoldRelease", (() => {
        "hold" === FU && fU()
      })), (0, pU.d)("requestEmoteWheelClose", (() => {
        null !== FU && XU()
      })), (0, pU.d)("appManagerUpdated|gameState", (UU => {
        "inGame" !== UU && XU()
      }));
      const lU = () => {
        (0, eU.n)() && XU()
      };
      if ((0, pU.d)("appManagerUpdated|openEverythingMenuName", lU), (0, pU.d)("appManagerUpdated|openInGameMenuName", lU), (0, pU.d)("pointerLockUpdate", (UU => {
          UU || "hold" !== FU || XU()
        })), (0, tU.useEffect)((() => {
          if (null === FU) return;
          const UU = UU => {
            "Escape" === UU.key && (UU.stopImmediatePropagation(), UU.preventDefault(), XU())
          };
          return document.addEventListener("keydown", UU, !0), () => {
            document.removeEventListener("keydown", UU, !0)
          }
        }), [FU, XU]), (0, aU.d)(!0, "click" === FU, "EmoteWheelOverlay"), (0, tU.useEffect)((() => {
          if ("hold" === FU) return WU.gameBridge.send("holdEmoteWheel", !0), () => {
            WU.gameBridge.send("holdEmoteWheel", !1)
          }
        }), [FU]), (0, tU.useEffect)((() => {
          if ("hold" !== FU) return;
          const UU = parseFloat(window.getComputedStyle(document.documentElement).fontSize),
            uU = vU.t * UU,
            tU = vU.r * UU,
            aU = UU => {
              let FU = QU.current.x + UU.movementX,
                aU = QU.current.y + UU.movementY;
              const gU = Math.hypot(FU, aU);
              if (gU > uU) {
                const UU = uU / gU;
                FU *= UU, aU *= UU
              }
              QU.current = {
                x: FU,
                y: aU
              }, SU(function(UU, uU, FU, tU) {
                if (Math.hypot(UU, uU) < FU) return null;
                const aU = (0, vU.A)(UU, uU, AU.k);
                return null === tU[aU] ? null : aU
              }(FU, aU, tU, kU))
            };
          return document.addEventListener("mousemove", aU), () => {
            document.removeEventListener("mousemove", aU)
          }
        }), [FU, kU, SU]), null === FU) return null;
      const OU = "hold" === FU || "pad" === FU,
        TU = null !== bU ? kU[bU] : null,
        HU = null !== TU ? (0, dU.g)(TU).displayName : UU("emotes:pickEmote");
      return (0, hU.jsx)("div", {
        className: qU()("EmoteWheelOverlay", {
          EmoteWheelOverlayPad: "pad" === FU
        }),
        onMouseDown: UU => {
          UU.target === UU.currentTarget && XU()
        },
        children: (0, hU.jsxs)("div", {
          className: "EmoteWheel",
          style: {
            width: 2 * vU.t + "rem",
            height: 2 * vU.t + "rem"
          },
          children: [(0, hU.jsxs)("svg", {
            className: "EmoteWheelSvg",
            viewBox: `0 0 ${vU.p} ${vU.p}`,
            children: [kU.map(((uU, FU) => {
              const tU = null !== uU,
                aU = OU && FU === bU;
              return (0, hU.jsx)("path", {
                d: JU(FU),
                className: qU()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: aU,
                  EmoteWheelWedgeDisabled: !tU
                }),
                onClick: UU => {
                  UU.stopPropagation(), null !== uU && (UU => {
                    XU(), RU(UU)
                  })(uU)
                },
                "aria-label": null !== uU ? (0, dU.g)(uU).displayName : UU("emotes:emptySlot")
              }, FU)
            })), (0, hU.jsx)("circle", {
              className: "EmoteWheelOuterRing",
              cx: vU.h,
              cy: vU.h,
              r: vU.m
            }), (0, hU.jsx)("circle", {
              className: "EmoteWheelInnerRing",
              cx: vU.h,
              cy: vU.h,
              r: vU.j
            }), OU && null !== bU && (0, hU.jsx)("path", {
              className: "EmoteWheelWedgeOutline",
              d: JU(bU)
            })]
          }), kU.map(((UU, uU) => {
            const FU = null !== UU,
              tU = OU && uU === bU,
              aU = (0, vU.D)(uU, AU.k),
              gU = vU.d * Math.cos(aU),
              pU = vU.d * Math.sin(aU);
            return (0, hU.jsx)("div", {
              className: qU()("EmoteWheelSlotIcon", {
                EmoteWheelSlotIconHighlighted: tU,
                EmoteWheelSlotIconDisabled: !FU
              }),
              style: {
                left: `calc(50% + ${gU}rem)`,
                top: `calc(50% + ${pU}rem)`,
                backgroundImage: FU ? `url(${(0,PU.e)("emote",UU)})` : void 0
              },
              "aria-hidden": !0
            }, uU)
          })), (0, hU.jsx)("div", {
            className: "EmoteWheelHint SmallTextBold",
            children: HU
          })]
        })
      })
    }))
  },
  6617: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => xU,
      d: () => vU,
      g: () => LU,
      k: () => CU
    });
    var tU = FU(55),
      aU = FU(6621),
      gU = FU(5834),
      pU = FU(1679),
      nU = FU(4961),
      NU = FU(1331),
      dU = FU.n(NU),
      AU = FU(1667),
      oU = FU(2155),
      WU = FU(6641),
      KU = FU(1548);

    function xU(UU) {
      let {
        label: uU,
        onClick: FU,
        checked: tU,
        circleInfoText: aU,
        className: nU,
        disabled: NU,
        note: AU
      } = UU;
      return (0, KU.jsxs)("div", {
        "aria-disabled": NU || void 0,
        "data-pad-focusable": !0,
        className: dU()("SettingBox CheckboxContainer", {
          [nU]: nU,
          SettingBoxDisabled: NU
        }),
        onClick: () => {
          NU || FU(!tU)
        },
        children: [(0, KU.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, KU.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, KU.jsx)(gU.d, {
              className: "SettingsCheckbox",
              checked: tU,
              disabled: NU,
              onChange: () => {}
            })
          }), (0, KU.jsxs)("div", {
            className: "CheckboxText",
            children: [uU, aU && (0, KU.jsx)("span", {
              onClick: UU => UU.stopPropagation(),
              children: (0, KU.jsx)(pU.b, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: aU
              })
            })]
          })]
        }), AU && (0, KU.jsx)("div", {
          className: "SettingNote",
          children: AU
        })]
      })
    }

    function LU(UU) {
      let {
        name: uU,
        onChange: FU,
        min: aU,
        max: gU,
        step: nU,
        initValue: NU,
        circleInfoText: AU,
        format: oU,
        className: WU,
        padStep: xU,
        disabled: LU = !1,
        selectableMax: eU,
        cappedNote: bU,
        note: CU,
        onChangeComplete: vU,
        labelAction: iU
      } = UU;
      const [sU, GU] = (0, tU.useState)(NU), PU = (0, tU.useRef)(NU);
      (0, tU.useEffect)((() => {
        PU.current = NU, GU(NU)
      }), [NU]);
      const hU = void 0 !== eU && eU < gU,
        EU = hU ? {
          "--slider-selectable": (eU - aU) / (gU - aU)
        } : void 0,
        yU = hU && bU ? bU : CU,
        cU = (0, KU.jsxs)("div", {
          className: "SliderText",
          children: [`${uU}: ${oU?oU(sU):sU}`, AU && (0, KU.jsx)(pU.b, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: AU
          })]
        });
      return (0, KU.jsxs)("div", {
        className: dU()("SettingBox SettingsSliderDiv", {
          [WU]: WU,
          SettingBoxDisabled: LU,
          SliderCapped: hU
        }),
        style: EU,
        children: [void 0 === iU && cU, void 0 !== iU && (0, KU.jsxs)("div", {
          className: "SliderHeader",
          children: [cU, iU]
        }), (0, KU.jsx)("div", {
          className: "SliderDiv",
          children: (0, KU.jsx)(qU, {
            value: sU,
            min: aU,
            max: gU,
            step: nU,
            onChange: UU => {
              if (hU && UU >= eU && sU === eU) return;
              const uU = hU ? Math.min(UU, eU) : UU;
              PU.current = uU, GU(uU), FU(uU)
            },
            onChangeComplete: vU && (() => {
              vU(PU.current)
            }),
            format: oU,
            padStep: xU,
            disabled: LU
          })
        }), yU && (0, KU.jsx)("div", {
          className: "SettingNote",
          children: yU
        })]
      })
    }
    const eU = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function bU(UU) {
      var uU;
      return (null !== (uU = String(UU).split(".")[1]) && void 0 !== uU ? uU : "").length
    }

    function qU(UU) {
      let {
        value: uU,
        min: FU,
        max: gU,
        step: pU,
        onChange: nU,
        orientation: NU,
        reverse: dU,
        setIsChanging: AU,
        tooltip: oU,
        labels: xU,
        handleLabel: LU,
        format: qU,
        onChangeStart: CU,
        onChangeComplete: vU,
        padStep: iU,
        disabled: sU = !1
      } = UU;
      const GU = (0, tU.useRef)(null),
        PU = (0, tU.useRef)(null);
      (0, tU.useLayoutEffect)((() => {
        var UU, uU, FU;
        const tU = null !== (UU = null === (uU = GU.current) || void 0 === uU ? void 0 : uU.querySelector(".rangeslider")) && void 0 !== UU ? UU : null;
        null === tU || void 0 === tU || tU.setAttribute("data-pad-slider", ""), null === tU || void 0 === tU || tU.setAttribute("data-pad-focusable", ""), null === tU || void 0 === tU || null === (FU = tU.querySelector(".rangeslider__handle")) || void 0 === FU || FU.setAttribute("data-pad-slider-handle", ""), PU.current = tU
      }), []), (0, tU.useLayoutEffect)((() => {
        var UU, uU;
        sU ? null === (UU = PU.current) || void 0 === UU || UU.setAttribute("aria-disabled", "true") : null === (uU = PU.current) || void 0 === uU || uU.removeAttribute("aria-disabled")
      }), [sU]);
      const hU = Math.max(bU(pU), bU(FU)),
        EU = UU => {
          if (UU >= gU) return gU;
          if (UU <= FU) return FU;
          const uU = Number((Math.round((UU - FU) / pU) * pU + FU).toFixed(hU));
          return Math.min(gU, Math.max(FU, uU))
        },
        yU = (0, tU.useRef)(vU);
      yU.current = vU, (0, tU.useEffect)((() => {
        const UU = GU.current;
        if (!UU) return;
        const uU = UU => {
          var uU;
          eU.has(UU.key) && (null === (uU = yU.current) || void 0 === uU || uU.call(yU))
        };
        return UU.addEventListener("keyup", uU), () => {
          UU.removeEventListener("keyup", uU)
        }
      }), []);
      const cU = (0, tU.useRef)(null),
        zU = (0, tU.useRef)((() => {}));
      zU.current = () => {
        null === AU || void 0 === AU || AU(!1), null === vU || void 0 === vU || vU()
      }, (0, tU.useLayoutEffect)((() => {
        const UU = cU.current,
          uU = GU.current;
        let FU = !1;
        const tU = () => {
            UU.state.active && UU.handleEnd()
          },
          aU = UU => {
            FU = Array.from(UU.touches).some((UU => UU.target instanceof Node && uU.contains(UU.target))), "touchcancel" !== UU.type || FU || tU()
          },
          gU = () => {
            FU || document.hasFocus() || tU()
          },
          pU = UU => {
            FU || UU.buttons !== 1 << [0, 2, 1][UU.button] || tU()
          };
        return uU.addEventListener("touchstart", aU, !0), uU.addEventListener("touchend", aU, !0), uU.addEventListener("touchcancel", aU, !0), window.addEventListener("blur", gU), document.addEventListener("mousedown", pU, !0), () => {
          uU.removeEventListener("touchstart", aU, !0), uU.removeEventListener("touchend", aU, !0), uU.removeEventListener("touchcancel", aU, !0), window.removeEventListener("blur", gU), document.removeEventListener("mousedown", pU, !0), document.removeEventListener("mousemove", UU.handleDrag), document.removeEventListener("mouseup", UU.handleEnd), UU.state.active && zU.current()
        }
      }), []);
      const JU = (0, tU.useRef)(!1);
      return (0, WU.f)(PU, {
        adjust: UU => {
          if (sU) return;
          const tU = null !== iU && void 0 !== iU ? iU : Math.max(pU, Math.round((gU - FU) / 20 / pU) * pU),
            aU = EU(uU + UU * tU * (dU ? -1 : 1));
          aU !== uU && (null === CU || void 0 === CU || CU(), nU(aU), null === vU || void 0 === vU || vU())
        },
        setFraction: UU => {
          if (sU) return;
          const tU = EU(FU + (dU ? 1 - UU : UU) * (gU - FU));
          tU !== uU && (JU.current || (JU.current = !0, null === CU || void 0 === CU || CU()), nU(tU))
        },
        endDrag: () => {
          JU.current && (JU.current = !1, null === vU || void 0 === vU || vU())
        }
      }), (0, KU.jsx)("div", {
        ref: GU,
        style: {
          display: "contents"
        },
        children: (0, KU.jsx)(aU.e, {
          ref: cU,
          value: uU,
          min: FU,
          max: gU,
          step: pU,
          onChange: (UU, uU) => {
            if ("keydown" !== uU.type) {
              if ("mousemove" === uU.type && 0 === uU.buttons) return void cU.current.handleEnd();
              if (cU.current.state.limit <= 0) return
            }
            nU(EU(UU))
          },
          orientation: NU,
          reverse: dU,
          tooltip: oU,
          labels: xU,
          handleLabel: LU,
          format: qU,
          onChangeStart: () => {
            null === CU || void 0 === CU || CU(), null === AU || void 0 === AU || AU(!0)
          },
          onChangeComplete: () => {
            zU.current()
          }
        })
      })
    }
    async function CU() {
      const UU = AU.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await UU.getResult() && (0, oU.reloadBloxd)()
    }

    function vU(UU) {
      let {
        label: uU,
        options: FU,
        value: tU,
        onChange: aU,
        circleInfoText: gU
      } = UU;
      return (0, KU.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, KU.jsxs)("div", {
          className: "SliderText",
          children: [uU, gU && (0, KU.jsx)(pU.b, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: gU
          })]
        }), (0, KU.jsx)(nU.b, {
          ariaLabel: uU,
          options: FU,
          value: tU,
          onChange: aU
        })]
      })
    }
  },
  10745: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => pU,
      f: () => gU
    });
    var tU = FU(2383);
    const aU = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      gU = UU => "string" === typeof UU.icon && "" !== UU.icon && "string" === typeof UU.keycode && aU.test(UU.keycode),
      pU = UU => "Space" === UU ? "_" : tU.j[UU]
  },
  10802: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => aU
    });
    var tU = FU(22);

    function aU() {
      return !tU.d.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  10804: (UU, uU, FU) => {
    FU.d(uU, {
      A: () => oU,
      D: () => AU,
      H: () => WU,
      J: () => KU,
      d: () => gU,
      h: () => nU,
      j: () => dU,
      m: () => NU,
      p: () => pU,
      r: () => aU,
      t: () => tU,
      w: () => xU
    });
    const tU = 14,
      aU = 6,
      gU = (tU + aU) / 2,
      pU = 200,
      nU = pU / 2,
      NU = pU / 2 - 1,
      dU = aU / tU * (pU / 2),
      AU = (UU, uU) => -Math.PI / 2 + 2 * UU * Math.PI / uU,
      oU = (UU, uU, FU) => {
        const tU = 2 * Math.PI / FU;
        return (Math.round((Math.atan2(uU, UU) + Math.PI / 2) / tU) % FU + FU) % FU
      },
      WU = .5,
      KU = (UU, uU, FU) => Math.hypot(UU.x, UU.y) < WU ? FU : oU(UU.x, UU.y, uU),
      xU = (UU, uU, FU, tU, aU) => {
        const gU = Math.PI / uU,
          pU = AU(UU, uU),
          nU = pU - gU,
          NU = pU + gU,
          dU = (UU, uU) => `${FU+UU*Math.cos(uU)} ${FU+UU*Math.sin(uU)}`;
        return [`M ${dU(tU,nU)}`, `L ${dU(aU,nU)}`, `A ${aU} ${aU} 0 0 1 ${dU(aU,NU)}`, `L ${dU(tU,NU)}`, `A ${tU} ${tU} 0 0 0 ${dU(tU,nU)}`, "Z"].join(" ")
      }
  },
  10831: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => pU
    });
    var tU = FU(55),
      aU = FU(10777),
      gU = FU(3888);

    function pU() {
      const UU = (0, gU.i)("shopInfo"),
        [, uU] = (0, tU.useState)((() => (0, aU.c)(UU)));
      return (0, gU.f)("shopInfo", (UU => {
        uU((0, aU.c)(UU))
      })), !(0, aU.c)(UU)
    }
  },
  10139: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => pU,
      g: () => aU,
      i: () => gU,
      l: () => WU,
      m: () => oU,
      p: () => dU,
      q: () => nU,
      r: () => tU,
      v: () => KU,
      z: () => xU
    });
    const tU = ["menuConfirm", "menuBack", "menuTabPrevious", "menuTabNext", "menuPageUp", "menuPageDown", "menuSecondary", "menuToggleCursor"],
      aU = [{
        group: "gameplay",
        actions: ["jump", "sneak", "sneakToggle", "zoom", "sprint", "attack", "use", "hotbarPrevious", "hotbarNext", "inventory", "actionButton", "perspective", "pickBlock", "drop", "emoteWheel", "chat", "pause", "leaderboard"]
      }, {
        group: "menu",
        actions: tU
      }, {
        group: "inventory",
        actions: ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryClose", "inventoryPanelPrevious", "inventoryPanelNext", "inventoryDrop", "inventoryHotbarSwap"]
      }, {
        group: "keyboard",
        actions: ["keyboardType", "keyboardBackspace", "keyboardSpace", "keyboardCaretLeft", "keyboardCaretRight", "keyboardShift", "keyboardSymbols", "keyboardSubmit", "keyboardClose", "keyboardChannel"]
      }],
      gU = {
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
      pU = [
        ["pickBlock", "perspective"],
        ["zoom", "sneakToggle"]
      ],
      nU = UU => {
        var uU;
        return null !== (uU = pU.find((uU => uU.includes(UU)))) && void 0 !== uU ? uU : [UU]
      },
      NU = Object.fromEntries(aU.flatMap((UU => {
        let {
          group: uU,
          actions: FU
        } = UU;
        return FU.map((UU => [UU, uU]))
      }))),
      dU = UU => NU[UU],
      AU = {
        pause: ["menu"],
        leaderboard: ["menu"],
        inventory: ["menu"],
        menuPageUp: ["inventory"],
        menuPageDown: ["inventory"]
      },
      oU = UU => {
        var uU;
        return [dU(UU), ...null !== (uU = AU[UU]) && void 0 !== uU ? uU : []]
      },
      WU = new Set(["menu", "inventory", "keyboard"]),
      KU = {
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
      xU = new Set(["forward", "backward", "left", "right"])
  },
  10132: (UU, uU, FU) => {
    FU.d(uU, {
      A: () => PU,
      D: () => CU,
      F: () => EU,
      I: () => AU,
      J: () => hU,
      L: () => zU,
      e: () => qU,
      h: () => iU,
      k: () => WU,
      l: () => KU,
      o: () => SU,
      s: () => cU,
      t: () => yU,
      v: () => vU,
      w: () => JU
    });
    var tU = FU(10139),
      aU = FU(10145),
      gU = FU(10120),
      pU = FU(10161);
    const nU = UU => {
        var uU, FU;
        return null !== (uU = null === (FU = tU.d.find((uU => {
          let [FU] = uU;
          return FU === UU
        }))) || void 0 === FU ? void 0 : FU[1]) && void 0 !== uU ? uU : UU
      },
      NU = (UU, uU) => {
        var FU;
        const aU = nU(uU);
        return null !== (FU = UU[aU]) && void 0 !== FU ? FU : tU.i[aU]
      },
      dU = new Map([
        ["menuConfirm", "menuBack"],
        ["inventoryPrimary", "inventoryClose"],
        ["keyboardType", "keyboardClose"]
      ].flatMap((UU => {
        let [uU, FU] = UU;
        return [
          [uU, FU],
          [FU, uU]
        ]
      }))),
      AU = (UU, uU) => null !== UU && void 0 !== UU ? UU : "nintendo" === uU,
      oU = UU => AU((0, aU.i)().swapConfirmBack, (0, aU.k)()) && dU.get(UU) || UU,
      WU = UU => NU((0, aU.i)().bindings, oU(UU)),
      KU = UU => tU.i[nU(oU(UU))],
      xU = Object.keys(tU.i),
      LU = UU => "gameplay" === (0, tU.p)(UU) ? ["gameplay"] : (0, tU.m)(UU),
      eU = (UU, uU) => {
        const FU = LU(uU);
        return LU(UU).some((UU => FU.includes(UU)))
      },
      bU = (UU, uU, FU) => {
        const aU = NU(UU, uU),
          pU = new Set((0, tU.q)(uU)),
          dU = [...pU];
        for (let tU = dU.pop(); tU; tU = dU.pop())
          for (const uU of xU) {
            const gU = NU(UU, uU);
            pU.has(uU) || gU !== FU && gU !== aU || !eU(tU, uU) || (pU.add(uU), dU.push(uU))
          }
        const AU = {
          ...UU
        };
        for (const oU of pU) {
          const uU = NU(UU, oU) === aU ? FU : aU,
            pU = (0, tU.m)(oU).some((UU => tU.l.has(UU)));
          if ((0, gU.N)(uU) && pU) return null;
          AU[nU(oU)] = uU
        }
        for (const gU of Object.keys(AU)) AU[gU] === tU.i[gU] && delete AU[gU];
        return AU
      },
      qU = (UU, uU) => null !== bU((0, aU.i)().bindings, oU(UU), uU),
      CU = (UU, uU) => {
        if (WU(UU) === uU) return !0;
        const FU = bU((0, aU.i)().bindings, oU(UU), uU);
        return !!FU && ((0, aU.o)({
          bindings: FU
        }), !0)
      },
      vU = (UU, uU) => {
        const FU = (0, tU.q)(uU);
        return xU.filter((uU => nU(uU) === uU && !FU.includes(uU) && NU(UU, oU(uU)) !== WU(uU)))
      },
      iU = ["southpaw", "triggersSwapped"],
      sU = {
        southpaw: {
          sprint: "RS",
          sneakToggle: "LS"
        },
        triggersSwapped: {
          attack: "LT",
          use: "RT"
        }
      },
      GU = UU => Object.keys(sU[UU]),
      PU = (UU, uU) => "southpaw" === UU ? uU.swapSticks : GU(UU).every((FU => NU(uU.bindings, FU) === sU[UU][FU])),
      hU = (UU, uU) => {
        const FU = (0, aU.i)();
        let gU = FU.bindings;
        for (const aU of GU(UU)) {
          const FU = uU ? sU[UU][aU] : tU.i[aU];
          if (gU = bU(gU, aU, FU), !gU) return !1
        }
        return (0, aU.o)({
          swapSticks: "southpaw" === UU ? uU : FU.swapSticks,
          bindings: gU
        }), !0
      },
      EU = () => {
        (0, aU.o)({
          swapSticks: !1,
          bindings: {}
        })
      },
      yU = () => (0, aU.i)().swapSticks ? "RightStick" : "LeftStick",
      cU = () => (0, aU.i)().swapSticks ? "LeftStick" : "RightStick",
      zU = UU => (0, aU.i)().swapSticks && (0, gU.N)(UU),
      JU = UU => zU(UU) ? yU() : cU(),
      SU = UU => {
        if (tU.z.has(UU)) return yU();
        const uU = tU.v[UU];
        return uU && ("leaderboard" !== uU || (0, pU.g)(UU, (0, pU.e)())) ? WU(uU) : null
      }
  },
  10110: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      ControllerCategory: () => sn,
      ControllerGlyph: () => Ga,
      ControllerRoot: () => vp,
      PadLobbyShortcuts: () => Ip,
      PadSneakChip: () => yp,
      PadTooltip: () => zp,
      attachPressToContinue: () => Op,
      getBoundButton: () => AU.k,
      getControllerSettings: () => WU.i,
      getGlyphForNoaAction: () => AU.o,
      getInventoryCursorState: () => Pn,
      getMenuShortcutButton: () => lF,
      getPadGlyphIconName: () => Pp,
      getPadGlyphIconUrl: () => hp,
      getPadRepeatTiming: () => LU.d,
      handOverPadFocus: () => En,
      hasActivePad: () => Gn,
      isPadSteppingSlots: () => hn
    });
    const tU = JSON.parse('{"controller":{"inventoryTake":"Take","inventoryTakeHalf":"Take half","inventoryPlace":"Place","inventoryPlaceOne":"Place one","inventoryQuickMove":"Quick move","inventoryToHotbar":"To hotbar","inventoryPutBack":"Put back","inventoryHotbarSwap":"Swap with hotbar","inventorySwapHere":"Swap here","inventoryCancel":"Cancel","inventoryClose":"Close","inventoryDrop":"Drop (hold: stack)","inventorySelect":"Select","inventoryCraft":"Craft (hold to repeat)","inventoryCraftAll":"Craft all","inventoryChooseRecipe":"Choose","inventoryBackToRecipes":"Back to recipes","inventoryType":"Type","inventoryPanels":"Switch panel","inventoryCategory":"Category","inventoryPage":"Page","disconnected":"Controller disconnected","gameplayReload":"Reload","gameplayActionWheelHint":"(hold for more)","gameplaySneaking":"Sneaking","gameplayLoadFailedTitle":"Controller unavailable","gameplayLoadFailedSubtitle":"Reload the page to play with your controller.","gameplayDropStack":"Keep holding to drop the stack","gameplayAttackLatched":"Attacking","gameplayPickBlock":"Pick block","padButtonView":"View","padButtonMenu":"Menu","padButtonHome":"Home","padButtonCreate":"Create","padButtonOptions":"Options","padButtonDpadUp":"D-pad \u2191","padButtonDpadDown":"D-pad \u2193","padButtonDpadLeft":"D-pad \u2190","padButtonDpadRight":"D-pad \u2192","padButtonLeftStick":"L Stick","padButtonRightStick":"R Stick","settingsLook":"Look","settingsLookSensitivityX":"Look sensitivity (horizontal)","settingsLookSensitivityY":"Look sensitivity (vertical)","settingsAimLookSensitivity":"Look sensitivity while aiming (use held)","settingsInvertLookX":"Invert horizontal look","settingsInvertLookY":"Invert vertical look","settingsLookCurve":"Look curve","settingsLookCurveHint":"Steep gives finer aim near the centre, Linear turns at an even rate, and Boost turns faster when you hold the stick all the way.","settingsCurveExponential":"Steep","settingsCurveLinear":"Linear","settingsCurveBoost":"Boost","settingsLookDeadzone":"Look deadzone","settingsGyro":"Gyro aiming","settingsGyroToggle":"Aim by moving the controller","settingsGyroToggleInfo":"Turn and tilt the controller to aim, on top of the right stick.","settingsGyroTogglePhone":"Aim by moving your phone or tablet","settingsGyroToggleInfoPhone":"Turn and tilt your phone or tablet to aim, on top of the right stick.","settingsGyroUnsupported":"Gyro aiming needs Chrome or Edge.","settingsGyroBlocked":"Gyro aiming isn\'t available on this site.","settingsGyroPhoneNeedsController":"Connect a controller to aim by moving your phone or tablet.","settingsGyroSteamHint":"If Steam already turns your gyro into mouse movement, leave this off.","settingsGyroConnect":"Connect motion controller","settingsGyroConnectHint":"Works with DualSense, DualShock 4 and Switch controllers.","settingsGyroConnectNeedsClick":"Click Connect with your mouse: the browser asks before sharing a controller.","settingsGyroOpenFailed":"Another app is using the controller. Close apps such as Steam or DS4Windows, then try again.","settingsGyroConnected":"Aiming with {{name}}.","settingsGyroAllowMotion":"Allow motion sensor","settingsGyroAllowNeedsTap":"Tap Allow motion sensor on your screen to turn it on.","settingsGyroPhoneOn":"Aiming with this device\'s motion sensor.","settingsGyroPhoneWaiting":"Waiting for this device\'s motion sensor\u2026","settingsGyroPhoneNoSensor":"No motion sensor found on this device.","settingsGyroPhoneDenied":"Motion access is blocked. Allow it in your browser settings.","settingsGyroSensitivity":"Gyro sensitivity","settingsGyroActivation":"Gyro turns on","settingsGyroAlways":"Always","settingsGyroWhileAiming":"While aiming","settingsGyroWhileButton":"While holding a button","settingsGyroAimingHint":"Hold {{button}} to aim with motion.","settingsGyroButton":"Gyro button","settingsGyroButtonHint":"While gyro aiming is on, this button only turns the gyro on in game, so pick one you rarely use.","settingsMovement":"Movement","settingsMoveDeadzone":"Move deadzone","settingsAutoSprint":"Sprint at full tilt","settingsAutoSprintInfo":"Push the movement stick all the way to sprint.","settingsSneak":"Sneak","settingsSneakHold":"Hold","settingsSneakToggle":"Toggle","settingsButtons":"Buttons","settingsPromptFamily":"Button prompts","settingsPromptAuto":"Match my controller","settingsPromptXbox":"Xbox","settingsPromptPlayStation":"PlayStation","settingsPromptNintendo":"Nintendo","settingsPromptSteamDeck":"Steam Deck","settingsPromptGeneric":"Generic","settingsHideButtonHints":"Hide button hints","settingsVibration":"Vibration","settingsCursorSpeed":"Virtual cursor speed","settingsCursorMagnetism":"Cursor snaps onto buttons","settingsMenuBackToCategories":"Back returns to the category list first","settingsAccessibility":"Accessibility","settingsSwapConfirmBack":"Swap confirm and back","settingsSwapToast":"Select and Back have swapped buttons.","settingsLayoutRefusedToast":"This layout doesn\'t fit your current buttons. Reset them to use it.","settingsSwapConfirmBackInfo":"Select with the right face button and go back with the bottom one, in menus, the inventory and the on-screen keyboard. On by default for Nintendo controllers.","settingsButtonRepeat":"Button repeat","settingsButtonRepeatHint":"How a held button repeats in menus, sliders, the on-screen keyboard and crafting. Off acts once per press, and holding drop in game drops just one item.","settingsButtonRepeatDefault":"Default","settingsButtonRepeatSlow":"Slow (0.8 s, then 4 a second)","settingsButtonRepeatOff":"Off (once per press)","settingsTapHoldTime":"Tap/hold time","settingsTapHoldTimeHint":"How long to hold the chat, emote or action button to open its wheel, or the view button to change view where a tap picks a block. Dropping a whole stack takes 0.8, 1 or 1.3 s.","settingsTapHoldShort":"Short (0.25 s)","settingsTapHoldMedium":"Medium (0.5 s)","settingsTapHoldLong":"Long (0.8 s)","settingsEmoteButton":"Emote button","settingsEmoteButtonTapHoldHint":"Tap to repeat your last emote, or hold to open the emote wheel.","settingsEmoteButtonWheelHint":"Any press opens the emote wheel, with no hold to time. Pick with the stick, then select.","settingsEmoteButtonTapHold":"Tap repeats, hold opens wheel","settingsEmoteButtonWheel":"Opens the wheel","settingsAttackMode":"Attack / mine","settingsAttackHoldHint":"Hold attack to keep attacking or mining.","settingsAttackToggleHint":"Press attack once to keep attacking or mining, and again to stop.","settingsAttackHold":"Hold","settingsAttackToggle":"Toggle","settingsLargePointer":"Large pointer and focus","settingsLargePointerInfo":"A bigger menu cursor, thicker selection brackets and bigger button hints.","settingsRemap":"Remap buttons","settingsRemapHint":"Select an action, then press a button. If that button is taken, the two swap.","settingsLayoutSouthpaw":"Southpaw (move with the right stick)","settingsLayoutTriggersSwapped":"Triggers swapped (attack with the left trigger)","settingsCapturePrompt":"Press a button","settingsCaptureCancelHint":"Press {{button}} to cancel","settingsCaptureCancelOrBindHint":"Tap {{button}} to cancel, or hold it to choose it","settingsReset":"Reset","settingsSwapNotice":"{{action}} moved to {{button}}","settingsResetAll":"Reset all buttons and sticks","settingsGroupGameplay":"Movement & gameplay","settingsGroupMenus":"Menus","settingsGroupInventory":"Inventory","settingsGroupKeyboard":"On-screen keyboard","settingsActionMove":"Move","settingsActionLook":"Look around","settingsActionJump":"Jump","settingsActionSneak":"Sneak","settingsActionSneakToggle":"Toggle sneak","settingsActionZoom":"Zoom (hold)","settingsActionSprint":"Sprint","settingsActionAttack":"Attack / mine","settingsActionUse":"Use / place","settingsActionHotbarPrevious":"Previous hotbar slot","settingsActionHotbarNext":"Next hotbar slot","settingsActionInventory":"Inventory","settingsActionActionButton":"Game action","settingsActionPerspective":"Change view","settingsActionPickBlock":"Pick block (creative)","settingsActionDrop":"Drop item","settingsActionEmoteWheel":"Emotes","settingsActionChat":"Chat","settingsActionPause":"Pause menu","settingsActionLeaderboard":"Shop / leaderboard","settingsActionMenuConfirm":"Select","settingsActionMenuBack":"Back","settingsActionMenuTabPrevious":"Previous tab","settingsActionMenuTabNext":"Next tab","settingsActionMenuPageUp":"Page up","settingsActionMenuPageDown":"Page down","settingsActionMenuSecondary":"Secondary action","settingsActionMenuToggleCursor":"Switch to virtual cursor","settingsActionInventoryPrimary":"Pick up / place","settingsActionInventorySecondary":"Pick up half / place one","settingsActionInventoryQuickMove":"Quick move","settingsActionInventoryHotbarSwap":"Swap with hotbar slot","settingsActionInventoryClose":"Close","settingsActionInventoryPanelPrevious":"Previous panel","settingsActionInventoryPanelNext":"Next panel","settingsActionInventoryDrop":"Drop item","settingsActionKeyboardType":"Type key","settingsActionKeyboardBackspace":"Backspace","settingsActionKeyboardSpace":"Space","settingsActionKeyboardCaretLeft":"Move cursor left","settingsActionKeyboardCaretRight":"Move cursor right","settingsActionKeyboardShift":"Shift","settingsActionKeyboardSymbols":"Accents and symbols","settingsActionKeyboardSubmit":"Send","settingsActionKeyboardClose":"Close keyboard","settingsActionKeyboardChannel":"Chat channel","settingsAlternatives":"Try alternatives","settingsAlternativesHint":"Try each way of playing and keep the one that feels best.","settingsMenuNavigation":"Menu navigation","settingsMenuNavigationHint":"Steer a cursor with the stick and jump between buttons with the D-pad, or use just one.","settingsNavHybrid":"Cursor and D-pad","settingsMenuNavFocus":"Jump between buttons","settingsVirtualCursor":"Virtual cursor","settingsInventoryNavigation":"Inventory","settingsInventoryNavigationHint":"Steer a cursor with the stick and step slot by slot with the D-pad, or use just one.","settingsInventoryNavSlot":"Slot by slot","settingsQuickChat":"Hold chat button","settingsQuickChatHint":"Hold the chat button to pick a quick phrase. Tapping it still opens chat.","settingsQuickChatWheel":"Quick chat wheel","settingsQuickChatOff":"Off","settingsLeaderboardButton":"Shop / leaderboard button","settingsLeaderboardButtonHint":"Open the shop in one press in games that have one. The lobby leaderboard is still in the pause menu.","settingsLeaderboardButtonShop":"Shop, in games with one","settingsLeaderboardButtonLeaderboard":"Always the leaderboard","settingsTester":"Gamepad tester","settingsTesterNoPad":"Connect a gamepad and press any button to test it.","settingsTesterFamily":"Detected: {{family}}","settingsTesterHint":"Start a test to try every button and stick without moving through the menu.","settingsTesterStart":"Start test","settingsTesterStop":"Stop test","settingsTesterTesting":"Press anything to see it light up. To stop, hold {{button}} or press it three times.","settingsControlsNote":"Playing with a gamepad? Change its buttons and feel in Gamepad settings.","settingsOpenController":"Gamepad settings","keyboardSpace":"Space","keyboardSend":"Send","keyboardDone":"Done","keyboardTargetChat":"Chat","keyboardTargetSign":"Sign","keyboardTargetNameTag":"Name tag","keyboardTargetBook":"Book page","keyboardTargetBookTitle":"Book title","keyboardTargetText":"Text","quickChatPick":"Pick a phrase","actionWheelPick":"Pick an action","wheelReleaseToPick":"Release to pick","wheelClose":"Close","wheelChoose":"Choose","menusSelect":"Select","menusBack":"Back","menusClose":"Close","menusQuickChat":"Quick chat (hold)","menusSkipTutorial":"Skip tutorial","menusTabs":"Tabs","menusRows":"Rows","menusCursorMode":"Cursor","menusFocusMode":"Focus","menusClick":"Click","menusRightClick":"Right-click","menusScroll":"Scroll","menusFriends":"Friends","menusSearch":"Search","menusSettings":"Settings","menusLeaveGameTitle":"Leave the game?","menusLeaveGameLeave":"Leave","menusLeaveGameStay":"Stay","menusNotifications":"Notifications","menusLobby":"Lobby","menusShop":"Shop","menusTasks":"Tasks & leaderboards","menusInvite":"Invite friends","menusAdjust":"Adjust","menusFavourite":"Favourite","screensPressToContinue":"Press {{button}} to continue","screensPressToEnterGame":"Press {{button}} to enter game","screensEnterGame":"Enter game","screensBackToGames":"Back to games","tutorialMine":"Mine","tutorialPlace":"Place / Use","tutorialInventory":"Inventory","tutorialPause":"Pause","menusUseMouse":"Use a mouse or touch here"}}');
    var aU = FU(1424),
      gU = FU(1740),
      pU = FU(10113),
      nU = FU(76),
      NU = FU(22),
      dU = FU(25),
      AU = FU(10132),
      oU = FU(10167),
      WU = FU(10145),
      KU = FU(10172),
      xU = FU(10120),
      LU = FU(10656),
      eU = FU(10663),
      bU = FU(2060);
    const qU = (UU, uU, FU) => Math.max(uU, Math.min(FU, UU)),
      CU = UU => Math.min(UU.width, UU.height) / 720,
      vU = UU => Math.max(.15, UU);
    class iU {
      constructor() {
        this.locked = !1
      }
      lock() {
        this.locked = !0
      }
      update(UU, uU) {
        const FU = Math.hypot(UU.x, UU.y) >= (UU => Math.max(.3, UU))(uU);
        return this.locked ? (this.locked = FU, !1) : FU
      }
    }
    const sU = (UU, uU) => {
        const FU = qU(uU.dtMs, 0, 100),
          tU = FU / 1e3,
          aU = CU(uU.viewport) * (uU.cursorSpeedPercent / 100),
          gU = (0, xU.n)(uU.stick, vU(uU.moveDeadzone)),
          pU = Math.hypot(gU.x, gU.y),
          nU = ((UU, uU, FU) => {
            if (uU < .3) return 0;
            const tU = FU / 350;
            return uU >= .85 ? Math.min(1, UU + tU) : Math.max(0, UU - tU)
          })(UU.speedRamp, pU, FU);
        let NU = UU.x,
          dU = UU.y;
        if (pU > 0) {
          const UU = .45 + .55 * nU,
            FU = uU.context.overInteractive ? .45 : 1,
            AU = 1400 * (UU => {
              const uU = qU(UU, 0, 1);
              return .3 * uU + .7 * uU * uU
            })(pU) * aU * UU * FU;
          NU += gU.x / pU * AU * tU, dU += gU.y / pU * AU * tU
        }
        const AU = Math.hypot(uU.dpad.x, uU.dpad.y);
        if (AU > 0) {
          const UU = 500 * aU;
          NU += uU.dpad.x / AU * UU * tU, dU += uU.dpad.y / AU * UU * tU
        }
        const oU = uU.context.magnetTarget;
        if (oU && pU < .3 && 0 === AU) {
          const UU = ((UU, uU, FU, tU, aU) => {
            const gU = uU.x - UU.x,
              pU = uU.y - UU.y,
              nU = Math.hypot(gU, pU);
            if (0 === nU) return {
              x: 0,
              y: 0
            };
            const NU = Math.min(nU, aU * (1 - tU / .3));
            let dU = gU / nU * NU,
              AU = pU / nU * NU;
            if (tU > 0) {
              const UU = FU.x / tU,
                uU = FU.y / tU,
                aU = dU * UU + AU * uU;
              aU < 0 && (dU -= aU * UU, AU -= aU * uU)
            }
            return {
              x: dU,
              y: AU
            }
          })({
            x: NU,
            y: dU
          }, oU, gU, pU, 120 * CU(uU.viewport) * tU);
          NU += UU.x, dU += UU.y
        }
        return {
          x: qU(NU, 0, Math.max(0, uU.viewport.width - 1)),
          y: qU(dU, 0, Math.max(0, uU.viewport.height - 1)),
          speedRamp: nU
        }
      },
      GU = UU => {
        const uU = (0, xU.n)(UU, .2);
        return 0 !== uU.x || 0 !== uU.y
      },
      PU = (UU, uU) => {
        const FU = (0, xU.n)(UU, .2),
          tU = Math.hypot(FU.x, FU.y);
        if (0 === tU) return {
          x: 0,
          y: 0
        };
        const aU = tU * tU * 1600,
          gU = qU(uU, 0, 100) / 1e3;
        return {
          x: FU.x / tU * aU * gU,
          y: FU.y / tU * aU * gU
        }
      },
      hU = (UU, uU) => "y" === uU ? UU.scrollHeight > UU.clientHeight + 1 : UU.scrollWidth > UU.clientWidth + 1,
      EU = (UU, uU) => {
        if (!hU(UU, uU)) return !1;
        const FU = getComputedStyle(UU),
          tU = "y" === uU ? FU.overflowY : FU.overflowX;
        return "auto" === tU || "scroll" === tU
      },
      yU = (UU, uU, FU) => {
        for (let gU = UU instanceof HTMLElement ? UU : null !== (tU = null === UU || void 0 === UU ? void 0 : UU.parentElement) && void 0 !== tU ? tU : null; gU; gU = gU.parentElement) {
          var tU;
          if (EU(gU, uU)) return gU;
          if (gU === FU) return null
        }
        if (FU) return null;
        const aU = document.scrollingElement;
        return aU instanceof HTMLElement && hU(aU, uU) ? aU : null
      },
      cU = new WeakMap,
      zU = (UU, uU) => {
        const FU = performance.now(),
          tU = cU.get(UU);
        if (tU && tU.axis === uU && FU - tU.atMs < 500 && (!tU.container || tU.container.isConnected)) return tU.container;
        const aU = JU(UU, uU);
        return cU.set(UU, {
          axis: uU,
          atMs: FU,
          container: aU
        }), aU
      },
      JU = (UU, uU) => {
        let FU = EU(UU, uU) ? UU : null,
          tU = FU ? FU.clientWidth * FU.clientHeight : 0;
        for (const aU of UU.querySelectorAll("*")) {
          const UU = aU.clientWidth * aU.clientHeight;
          UU > tU && EU(aU, uU) && (FU = aU, tU = UU)
        }
        return FU
      },
      SU = (UU, uU, FU) => "y" === uU ? FU < 0 ? UU.scrollTop > 0 : UU.scrollTop + UU.clientHeight < UU.scrollHeight - 1 : FU < 0 ? UU.scrollLeft > 0 : UU.scrollLeft + UU.clientWidth < UU.scrollWidth - 1,
      ZU = (UU, uU, FU) => {
        "y" === uU ? UU.scrollBy({
          top: FU,
          behavior: "instant"
        }) : UU.scrollBy({
          left: FU,
          behavior: "instant"
        })
      },
      jU = UU => {
        if (!UU || UU === document.scrollingElement) return new DOMRect(0, 0, window.innerWidth, window.innerHeight);
        const uU = UU.getBoundingClientRect(),
          FU = Math.max(0, uU.left),
          tU = Math.max(0, uU.top);
        return new DOMRect(FU, tU, Math.min(window.innerWidth, uU.right) - FU, Math.min(window.innerHeight, uU.bottom) - tU)
      },
      QU = (UU, uU) => UU.left < uU.right && uU.left < UU.right && UU.top < uU.bottom && uU.top < UU.bottom;
    var rU = FU(55),
      IU = FU(1331),
      kU = FU.n(IU),
      BU = FU(1548);
    let MU = 0,
      XU = !1;
    class RU {
      constructor() {
        this.element = null, this.shownKey = "", this.gap = null
      }
      setElement(UU) {
        this.element = UU, this.shownKey = "", this.gap = null
      }
      show(UU) {
        const uU = this.element;
        if (!uU) return;
        const FU = UU ? this.keepOnScreen(uU, UU) : null,
          tU = FU ? `${FU.left},${FU.top},${FU.width},${FU.height}` : "";
        if (tU === this.shownKey) return;
        const aU = "" === this.shownKey;
        this.shownKey = tU, uU.classList.toggle("Visible", null !== FU), FU && (uU.classList.toggle("Snap", aU), uU.style.width = `${FU.width}px`, uU.style.height = `${FU.height}px`, uU.style.transform = `translate(${FU.left}px, ${FU.top}px)`, aU && (uU.offsetWidth, uU.classList.remove("Snap")))
      }
      hide() {
        this.show(null)
      }
      keepOnScreen(UU, uU) {
        var FU;
        const tU = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!XU){XU=!0;const UU=document.createElement("div");UU.setAttribute("aria-hidden","true"),UU.style.cssText="position: fixed; top: 0; left: 0; width: 1rem; height: 0; visibility: hidden; pointer-events: none",document.body.appendChild(UU),new ResizeObserver((()=>{MU++})).observe(UU)}return String(MU)})()}`;
        (null === (FU = this.gap) || void 0 === FU ? void 0 : FU.key) !== tU && (this.gap = {
          px: parseFloat(getComputedStyle(UU).paddingLeft) || 0,
          key: tU
        });
        const aU = this.gap.px + 2,
          gU = Math.max(uU.left, aU),
          pU = Math.max(uU.top, aU),
          nU = Math.min(uU.left + uU.width, window.innerWidth - aU),
          NU = Math.min(uU.top + uU.height, window.innerHeight - aU);
        return nU <= gU || NU <= pU ? uU : {
          left: gU,
          top: pU,
          width: nU - gU,
          height: NU - pU
        }
      }
    }
    const fU = UU => {
      let {
        placer: uU,
        className: FU
      } = UU;
      const tU = (0, rU.useCallback)((UU => {
        uU.setElement(UU)
      }), [uU]);
      return (0, BU.jsx)("div", {
        ref: tU,
        className: kU()("PadReticle", FU),
        "aria-hidden": !0
      })
    };
    var lU = FU(10671);
    const OU = {
      x: 0,
      y: 0,
      visible: !1,
      pressed: !1
    };
    const TU = new class {
      constructor() {
        this.state = OU, this.listeners = new Set
      }
      get() {
        return this.state
      }
      set(UU) {
        if (uU = this.state, FU = UU, (uU.visible || FU.visible) && (uU.visible !== FU.visible || uU.x !== FU.x || uU.y !== FU.y || uU.pressed !== FU.pressed)) {
          var uU, FU;
          this.state = UU;
          for (const uU of this.listeners) uU(UU)
        }
      }
      hide() {
        this.set(OU)
      }
      subscribe(UU) {
        return this.listeners.add(UU), () => {
          this.listeners.delete(UU)
        }
      }
    };
    var HU = FU(10683);
    const mU = (UU, uU) => {
        let {
          kind: FU,
          holding: tU,
          hasPress: aU,
          hasBack: gU,
          slotHasItem: pU
        } = uU;
        switch (UU) {
          case "primary":
            return "slot" === FU ? "slotPrimary" : "recipe" === FU || "button" === FU ? aU ? "pressPrimary" : "click" : "textField" === FU ? "openKeyboard" : null;
          case "secondary":
            return "slot" === FU ? "slotSecondary" : "button" !== FU && "recipe" !== FU || !aU ? null : "pressSecondary";
          case "quickMove":
            return "slot" === FU && pU ? "slotQuickMove" : null;
          case "hotbarSwap":
            return "slot" === FU && pU && !tU ? "hotbarPick" : null;
          case "openButton":
            return "close";
          case "back":
            return tU ? "cancel" : gU ? "pressBack" : "close"
        }
      },
      wU = UU => {
        const uU = [];
        if (UU.hotbarPicking) return uU.push({
          actions: ["inventoryPrimary", "inventoryHotbarSwap"],
          labelKey: "inventorySwapHere"
        }), uU.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryCancel"
        }), uU;
        if (UU.holding) "slot" === UU.kind ? (uU.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryPlace"
        }), uU.push({
          actions: ["inventorySecondary"],
          labelKey: "inventoryPlaceOne"
        })) : "textField" === UU.kind && uU.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryType"
        }), uU.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryPutBack"
        }), uU.push({
          actions: ["inventoryDrop"],
          labelKey: "inventoryDrop"
        }), UU.openButtonCloses && uU.push({
          actions: ["inventory"],
          labelKey: "inventoryClose"
        });
        else {
          var FU;
          "slot" === UU.kind && UU.slotHasItem ? (uU.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryTake"
          }), uU.push({
            actions: ["inventorySecondary"],
            labelKey: "inventoryTakeHalf"
          }), uU.push({
            actions: ["inventoryQuickMove"],
            labelKey: UU.quickMoveToHotbar ? "inventoryToHotbar" : "inventoryQuickMove"
          }), uU.push({
            actions: ["inventoryHotbarSwap"],
            labelKey: "inventoryHotbarSwap"
          }), uU.push({
            actions: ["inventoryDrop"],
            labelKey: "inventoryDrop"
          })) : "button" !== UU.kind && "recipe" !== UU.kind || !UU.pressHints ? "button" === UU.kind || "recipe" === UU.kind ? uU.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventorySelect"
          }) : "textField" === UU.kind && uU.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryType"
          }) : (UU.pressHints.primary && uU.push({
            actions: ["inventoryPrimary"],
            labelKey: UU.pressHints.primary
          }), UU.pressHints.secondary && uU.push({
            actions: ["inventorySecondary"],
            labelKey: UU.pressHints.secondary
          }));
          const tU = null === (FU = UU.pressHints) || void 0 === FU ? void 0 : FU.back;
          tU && uU.push({
            actions: ["inventoryClose"],
            labelKey: tU
          });
          const aU = [];
          UU.openButtonCloses && aU.push("inventory"), tU || aU.push("inventoryClose"), aU.length > 0 && uU.push({
            actions: aU,
            labelKey: "inventoryClose"
          })
        }
        return uU.push({
          actions: ["inventoryPanelPrevious", "inventoryPanelNext"],
          labelKey: "inventoryPanels"
        }), UU.hasCategories ? uU.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryCategory"
        }) : UU.hasList && uU.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryPage"
        }), uU
      };
    var YU = FU(10685),
      VU = FU(3786);
    class DU {
      constructor(UU) {
        this.probes = UU, this.byContainer = new Map, this.byParent = new Map
      }
      find(UU, uU) {
        const FU = yU(UU, "y", uU);
        if (!FU) return null;
        let tU = this.byContainer.get(FU);
        return tU || (this.probes.push({
          element: FU,
          rect: tu(FU.getBoundingClientRect())
        }), tU = {
          container: FU,
          box: jU(FU),
          group: Fu(FU)
        }, this.byContainer.set(FU, tU)), tU
      }
      findForParent(UU, uU) {
        let FU = this.byParent.get(UU);
        return void 0 === FU && (FU = this.find(UU, uU), this.byParent.set(UU, FU)), FU
      }
    }
    const Uu = new WeakMap;
    let uu = 0;
    const Fu = UU => {
        let uU = Uu.get(UU);
        return uU || (uU = "el:" + uu++, Uu.set(UU, uU)), uU
      },
      tu = UU => ({
        left: UU.left,
        top: UU.top,
        width: UU.width,
        height: UU.height
      }),
      au = UU => UU.width > 0 && UU.height > 0,
      gu = (UU, uU) => au(UU) && UU.left + UU.width > 0 && UU.top + UU.height > 0 && UU.left < uU.width && UU.top < uU.height,
      pu = (UU, uU, FU) => {
        const tU = UU.top + UU.height / 2;
        return gu(UU, uU) && (!FU || tU >= FU.top && tU <= FU.bottom)
      },
      nu = UU => ({
        x: UU.left + UU.width / 2,
        y: UU.top + UU.height / 2
      }),
      Nu = (UU, uU, FU) => UU < 0 ? FU >= 0 ? 0 : uU - 1 : ((UU + FU) % uU + uU) % uU,
      du = UU => "Left" === UU || "Right" === UU,
      Au = (UU, uU, FU) => {
        const tU = du(FU),
          aU = tU ? UU.top : UU.left,
          gU = tU ? UU.height : UU.width,
          pU = tU ? uU.top : uU.left,
          nU = tU ? uU.height : uU.width,
          NU = Math.max(0, Math.max(pU - (aU + gU), aU - (pU + nU)));
        return gU > 1.5 * nU ? {
          gap: NU,
          offset: Math.max(0, pU - aU) + .1 * Math.max(0, aU - pU)
        } : {
          gap: NU,
          offset: Math.abs(pU + nU / 2 - (aU + gU / 2))
        }
      },
      ou = (UU, uU, FU) => {
        const tU = ((UU, uU, FU) => {
          const tU = nu(UU),
            aU = nu(uU),
            gU = du(FU) ? Math.min(UU.width, uU.width) / 4 : Math.min(UU.height, uU.height) / 4;
          switch (FU) {
            case "Right":
              return aU.x - tU.x >= gU ? Math.max(0, uU.left - (UU.left + UU.width)) : null;
            case "Left":
              return tU.x - aU.x >= gU ? Math.max(0, UU.left - (uU.left + uU.width)) : null;
            case "Down":
              return aU.y - tU.y >= gU ? Math.max(0, uU.top - (UU.top + UU.height)) : null;
            case "Up":
              return tU.y - aU.y >= gU ? Math.max(0, UU.top - (uU.top + uU.height)) : null
          }
        })(UU, uU, FU);
        if (null === tU) return null;
        const aU = Au(UU, uU, FU);
        return tU + 3 * aU.gap + .5 * aU.offset
      },
      Wu = (UU, uU) => uU.visible || null !== uU.scrollGroup && uU.scrollGroup === UU.scrollGroup,
      Ku = (UU, uU, FU, tU) => {
        let aU = null,
          gU = 1 / 0;
        for (const pU of uU) {
          if (pU.key === UU.key || !Wu(UU, pU) || !tU(pU)) continue;
          const uU = ou(UU.rect, pU.rect, FU);
          null !== uU && uU < gU && (aU = pU, gU = uU)
        }
        return aU
      },
      xu = (UU, uU, FU) => {
        const tU = Ku(UU, uU, FU, (() => !0));
        if (!tU || du(FU) || null === UU.scrollGroup || tU.scrollGroup === UU.scrollGroup) return tU;
        const aU = Ku(UU, uU, FU, (uU => 0 === Au(UU.rect, uU.rect, FU).gap));
        return null !== aU && void 0 !== aU ? aU : tU
      },
      Lu = (UU, uU, FU) => {
        let tU = null,
          aU = 1 / 0;
        for (const gU of uU) {
          if (!gU.visible || FU && !FU(gU)) continue;
          const uU = nu(gU.rect),
            pU = Math.hypot(uU.x - UU.x, uU.y - UU.y);
          pU < aU && (tU = gU, aU = pU)
        }
        return tU
      },
      eu = UU => {
        const {
          rect: uU,
          clip: FU
        } = UU;
        if (!FU) return uU;
        const tU = Math.max(uU.left, FU.left),
          aU = Math.max(uU.top, FU.top);
        return {
          left: tU,
          top: aU,
          width: Math.min(uU.left + uU.width, FU.left + FU.width) - tU,
          height: Math.min(uU.top + uU.height, FU.top + FU.height) - aU
        }
      },
      bu = (UU, uU) => uU.x >= UU.left && uU.x < UU.left + UU.width && uU.y >= UU.top && uU.y < UU.top + UU.height,
      qu = (UU, uU) => {
        let FU = null,
          tU = 1 / 0;
        for (const aU of uU) {
          const uU = eu(aU);
          (aU.visible || aU.clip) && bu(uU, UU) && (uU.width * uU.height < tU && (FU = aU, tU = uU.width * uU.height))
        }
        return FU
      },
      Cu = UU => {
        let uU = null;
        for (const FU of UU) {
          if (!FU.visible) continue;
          if (!uU) {
            uU = FU;
            continue
          }
          const UU = Math.min(uU.rect.height, FU.rect.height) / 2,
            tU = FU.rect.top - uU.rect.top;
          (tU < -UU || Math.abs(tU) <= UU && FU.rect.left < uU.rect.left) && (uU = FU)
        }
        return uU
      },
      vu = (UU, uU, FU, tU, aU) => {
        const gU = aU % uU,
          pU = Math.floor(aU / uU);
        return {
          left: UU.left + gU * FU,
          top: UU.top + pU * tU,
          width: UU.width,
          height: UU.height
        }
      },
      iu = ".EntireInventoryWrapper .Inventory, .HotBarGameItemsContainer",
      su = ".LazyLoadedItemWrapper",
      Gu = ["[data-inven-idx]", "[data-recipe-key]", "[role=button]", "button", "input:not([type=hidden])", "textarea", ".CreativeCategoryTab", ".CreativeCategoryDropdownButton", ".CreativeCategoryDropdownOption", "[data-craft-ingredient]"].join(","),
      Pu = [
        ["hotbar", ".HotBarGameItemsContainer"],
        ["gameButtons", ".ClientGameInventoryButtons"],
        ["categories", ".CreativeCategoryRail"],
        ["recipe", ".CraftableInfo"],
        ["armour", ".ArmourItemSlots"],
        ["main", ".InvenBodyRight"],
        ["left", ".InvenLeftSide"]
      ],
      hu = ["gameButtons", "categories", "left", "recipe", "armour", "main", "hotbar"],
      Eu = UU => UU.hasAttribute("data-inven-idx") ? "slot" : UU.hasAttribute("data-recipe-key") ? "recipe" : UU.hasAttribute("data-craft-ingredient") || (0, VU.s)(UU) ? "info" : (0, lU.O)(UU) ? "textField" : "button",
      yu = (UU, uU) => "slot" === uU ? Number(UU.getAttribute("data-inven-idx")) : null,
      cu = UU => UU.matches(su) ? UU.querySelector(Gu) : UU,
      zu = UU => {
        var uU, FU;
        return {
          element: UU,
          recipe: null !== (uU = UU && (null === (FU = cu(UU)) || void 0 === FU ? void 0 : FU.getAttribute("data-recipe-key"))) && void 0 !== uU ? uU : null
        }
      },
      Ju = UU => {
        const uU = cu(UU);
        if (!uU) return {
          kind: "pending",
          idx: null
        };
        const FU = Eu(uU);
        return {
          kind: FU,
          idx: yu(uU, FU)
        }
      },
      Su = UU => {
        const uU = [];
        for (const [FU, tU] of Pu) {
          UU.matches(tU) && uU.push([FU, UU]);
          for (const aU of UU.querySelectorAll(tU)) uU.push([FU, aU])
        }
        return uU
      },
      Zu = (UU, uU) => {
        for (const [FU, tU] of UU)
          if (tU.contains(uU)) return FU;
        return "other"
      },
      ju = (UU, uU, FU, tU, aU, gU, pU, nU) => {
        var NU;
        const dU = UU.children,
          AU = tu(dU[0].getBoundingClientRect()),
          oU = [{
            element: dU[0],
            rect: AU
          }];
        if (gU.push(oU[0]), 0 === AU.width || 0 === AU.height) return;
        let WU = 1;
        for (; WU < dU.length && Math.abs(dU[WU].getBoundingClientRect().top - AU.top) < 1;) WU++;
        const KU = UU => {
            const uU = {
              element: dU[UU],
              rect: tu(dU[UU].getBoundingClientRect())
            };
            return gU.push(uU), oU.push(uU), uU.rect
          },
          xU = WU > 1 ? KU(1).left - AU.left : AU.width,
          LU = dU.length > WU ? KU(WU).top - AU.top : AU.height,
          eU = pU.find(UU, uU);
        let bU = null;
        if (eU) {
          var qU;
          const {
            container: UU,
            box: uU
          } = eU;
          bU = null !== (qU = nU.get(UU)) && void 0 !== qU ? qU : null, bU || (bU = {
            top: UU.scrollTop,
            left: UU.scrollLeft,
            box: uU,
            viewport: tU,
            targets: [],
            probes: [],
            holdsOthers: !1
          }, nU.set(UU, bU)), bU.probes.push(...oU)
        }
        const CU = aU.length;
        for (let GU = 0; GU < dU.length; GU++) {
          var vU, iU, sU;
          const UU = dU[GU],
            uU = vu(AU, WU, xU, LU, GU),
            gU = UU.firstElementChild ? UU.querySelector(Gu) : null,
            pU = gU ? Eu(gU) : "pending";
          aU.push({
            key: Fu(UU),
            rect: uU,
            panel: FU,
            scrollGroup: null !== (vU = null === eU || void 0 === eU ? void 0 : eU.group) && void 0 !== vU ? vU : null,
            visible: pu(uU, tU, null === eU || void 0 === eU ? void 0 : eU.box),
            clip: null !== (iU = null === eU || void 0 === eU ? void 0 : eU.box) && void 0 !== iU ? iU : null,
            element: UU,
            kind: pU,
            idx: gU ? yu(gU, pU) : null,
            scrollContainer: null !== (sU = null === eU || void 0 === eU ? void 0 : eU.container) && void 0 !== sU ? sU : null
          })
        }
        null === (NU = bU) || void 0 === NU || NU.targets.push(...aU.slice(CU))
      },
      Qu = UU => UU instanceof Element && null !== UU.closest(su),
      ru = UU => null !== UU.scrollContainer && Qu(UU.element);
    class Iu {
      constructor() {
        this.latched = null, this.presses = 0
      }
      press(UU, uU, FU, tU) {
        this.latched = {
          source: UU,
          focusKey: uU,
          sinceMs: FU,
          hold: {
            id: ++this.presses,
            holdMs: tU
          }
        }
      }
      update(UU, uU, FU) {
        const tU = this.latched;
        return tU ? UU && uU === tU.focusKey ? FU - tU.sinceMs < tU.hold.holdMs ? null : (this.latched = null, tU.source) : (this.latched = null, null) : null
      }
      getHold() {
        var UU, uU;
        return null !== (UU = null === (uU = this.latched) || void 0 === uU ? void 0 : uU.hold) && void 0 !== UU ? UU : null
      }
      reset() {
        this.latched = null
      }
    }
    var ku = FU(10688);
    const Bu = {
        kind: "none"
      },
      Mu = UU => ({
        x: UU.clientX,
        y: UU.clientY
      }),
      Xu = () => 2 * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
    class Ru {
      constructor() {
        this.hovered = Bu, this.signature = "", this.holding = !1, this.lastPoint = {
          clientX: 0,
          clientY: 0
        }
      }
      sync(UU, uU, FU, tU, aU) {
        const gU = null !== uU ? {
            kind: "slot",
            idx: uU
          } : FU ? {
            kind: "element",
            element: FU
          } : Bu,
          pU = `${aU}|${Math.round(tU.clientX)},${Math.round(tU.clientY)}`,
          nU = (NU = this.hovered, dU = gU, "slot" === NU.kind && "slot" === dU.kind ? NU.idx === dU.idx : "element" === NU.kind && "element" === dU.kind ? NU.element === dU.element : NU.kind === dU.kind);
        var NU, dU;
        if (nU && pU === this.signature) return;
        const AU = !nU || aU !== this.holding || "" === this.signature;
        this.signature = pU, this.holding = aU, this.lastPoint = tU;
        const oU = this.hovered;
        if (this.hovered = gU, "slot" === gU.kind) return this.leaveElement(oU, null, tU), void(AU ? UU.hover(gU.idx, tU) : UU.moveTo(tU));
        if (nU) return void("element" === gU.kind ? (0, lU.s)(gU.element, gU.element, Mu(tU)) : UU.hover(null, tU));
        UU.hover(null, tU);
        const WU = "element" === gU.kind ? gU.element : null;
        "element" === oU.kind ? (0, lU.s)(oU.element, WU, Mu(tU)) : WU && (0, lU.s)(null, WU, Mu(tU))
      }
      invalidate() {
        this.signature = ""
      }
      clear(UU) {
        const uU = this.hovered;
        this.hovered = Bu, this.signature = "", "none" !== uU.kind && (this.leaveElement(uU, null, this.lastPoint), UU && "slot" === uU.kind && UU.hover(null, this.lastPoint))
      }
      leaveElement(UU, uU, FU) {
        "element" === UU.kind && (0, lU.s)(UU.element, uU, Mu(FU))
      }
    }
    class fu {
      constructor() {
        this.lastTiltedMs = -1 / 0
      }
      update(UU, uU) {
        GU(UU) && (this.lastTiltedMs = uU)
      }
      allowsClick(UU) {
        return UU - this.lastTiltedMs > 150
      }
    }
    class lu {
      constructor() {
        this.remainder = 0, this.container = null
      }
      isScrolling(UU) {
        return 0 !== (0, xU.n)(UU, .2).y
      }
      step(UU, uU, FU) {
        UU !== this.container && (this.container = UU, this.remainder = 0);
        const tU = PU(uU, FU).y;
        if (0 === tU) return this.remainder = 0, !1;
        const aU = this.remainder + tU,
          gU = Math.trunc(aU);
        if (this.remainder = aU - gU, 0 === gU) return !1;
        const pU = UU.scrollTop;
        return UU.scrollTop = pU + gU, UU.scrollTop !== pU
      }
      current() {
        var UU;
        return null !== (UU = this.container) && void 0 !== UU && UU.isConnected ? this.container : null
      }
      reset() {
        this.remainder = 0, this.container = null
      }
    }
    var Ou = FU(10694);
    const Tu = "[data-pad-inventory-default]",
      Hu = ".HotBarGameItemsContainer .InvenItem.Selected",
      mu = {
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
      wu = [
        ["primary", "inventoryPrimary"],
        ["secondary", "inventorySecondary"],
        ["quickMove", "inventoryQuickMove"],
        ["hotbarSwap", "inventoryHotbarSwap"],
        ["back", "inventoryClose"],
        ["openButton", "inventory"]
      ],
      Yu = ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryHotbarSwap", "inventoryClose", "inventoryDrop"],
      Vu = ["inventoryPanelPrevious", "inventoryPanelNext", "menuPageUp", "menuPageDown"],
      Du = [...Yu, ...Vu],
      UF = () => {
        return UU = (0, AU.k)("inventory"), !Du.map(AU.k).includes(UU) && !(0, xU.N)(UU);
        var UU
      },
      uF = new Set(["slotPrimary", "slotSecondary", "slotQuickMove", "pressPrimary", "pressSecondary", "openKeyboard"]),
      FF = (UU, uU) => {
        const FU = !(null === uU || void 0 === uU || !uU.isHolding());
        return function(UU, uU) {
          const FU = UU.find((UU => UU.visible && uU(UU)));
          if (FU) return FU;
          for (var tU = arguments.length, aU = new Array(tU > 2 ? tU - 2 : 0), gU = 2; gU < tU; gU++) aU[gU - 2] = arguments[gU];
          for (const pU of aU) {
            const uU = Cu(UU.filter(pU));
            if (uU) return uU
          }
          return Cu(UU)
        }(UU, (UU => {
          const {
            element: uU
          } = UU;
          return uU.matches(Tu) || null !== uU.querySelector(Tu) || uU.matches(Hu)
        }), (UU => "slot" === UU.kind ? FU || null !== UU.idx && !(null === uU || void 0 === uU || !uU.hasItemAt(UU.idx)) : "recipe" === UU.kind || "pending" === UU.kind), (UU => "slot" === UU.kind || "button" === UU.kind))
      };
    class tF {
      constructor() {
        this.set = null, this.observer = new MutationObserver((UU => {
          UU.some((UU => !Qu(UU.target))) && (this.set = null)
        })), this.invalidate = () => {
          this.set = null
        }, this.onScroll = UU => {
          this.scrolled(UU.target)
        }
      }
      get() {
        if (!this.set) {
          this.set = (() => {
            const UU = [],
              uU = [];
            let FU = !1;
            const tU = {
                width: window.innerWidth,
                height: window.innerHeight
              },
              aU = new Map,
              gU = new DU(uU);
            for (const oU of document.querySelectorAll(iu)) {
              const AU = Su(oU);
              FU ||= null !== oU.querySelector(".CreativeCategoryTab");
              for (const FU of oU.querySelectorAll(`${su}:first-child`)) {
                const pU = FU.parentElement;
                ju(pU, oU, Zu(AU, pU), tU, UU, uU, gU, aU)
              }
              for (const FU of oU.querySelectorAll(Gu)) {
                var pU, nU, NU, dU;
                if (FU.closest(su) || FU.closest("[data-pad-ignore]")) continue;
                const WU = null === (pU = FU.parentElement) || void 0 === pU ? void 0 : pU.closest(Gu);
                if (WU && oU.contains(WU)) continue;
                const KU = Eu(FU),
                  xU = yu(FU, KU);
                if (-1 === xU) continue;
                const LU = tu(FU.getBoundingClientRect());
                uU.push({
                  element: FU,
                  rect: LU
                });
                const eU = gU.findForParent(FU.parentElement, oU),
                  bU = eU && !aU.has(eU.container) ? eU : null;
                (bU ? au(LU) : gu(LU, tU)) && UU.push({
                  key: Fu(FU),
                  rect: LU,
                  panel: Zu(AU, FU),
                  scrollGroup: null !== (nU = null === bU || void 0 === bU ? void 0 : bU.group) && void 0 !== nU ? nU : null,
                  visible: pu(LU, tU, null === bU || void 0 === bU ? void 0 : bU.box),
                  clip: null !== (NU = null === bU || void 0 === bU ? void 0 : bU.box) && void 0 !== NU ? NU : null,
                  element: FU,
                  kind: KU,
                  idx: xU,
                  scrollContainer: null !== (dU = null === bU || void 0 === bU ? void 0 : bU.container) && void 0 !== dU ? dU : null
                })
              }
            }
            for (const [oU, WU] of aU) WU.holdsOthers = uU.some((UU => UU.element !== oU && oU.contains(UU.element) && !UU.element.closest(su)));
            const AU = new Map;
            for (const oU of UU) AU.set(oU.element, oU);
            return {
              targets: UU,
              byElement: AU,
              hasCategories: FU,
              probes: uU,
              scrollers: aU
            }
          })(), this.observer.disconnect();
          for (const UU of document.querySelectorAll(iu)) this.observer.observe(UU, {
            childList: !0,
            subtree: !0,
            attributes: !0,
            attributeFilter: ["class", "disabled", "aria-disabled", "tabindex", "data-inven-idx"]
          })
        }
        return this.set
      }
      scrolled(UU) {
        !this.set || UU instanceof Element && ((UU, uU) => {
          const FU = UU.scrollers.get(uU);
          if (!FU || FU.holdsOthers || uU.scrollLeft !== FU.left) return !1;
          const tU = uU.scrollTop - FU.top;
          if (0 === tU) return !0;
          FU.top = uU.scrollTop;
          for (const aU of FU.probes) aU.rect.top -= tU;
          for (const aU of FU.targets) aU.rect.top -= tU, aU.visible = pu(aU.rect, FU.viewport, FU.box);
          return !0
        })(this.set, UU) || (this.set = null)
      }
      revalidate() {
        this.set && this.set.probes.some((UU => {
          return uU = UU.rect, FU = UU.element.getBoundingClientRect(), !(uU.left === FU.left && uU.top === FU.top && uU.width === FU.width && uU.height === FU.height);
          var uU, FU
        })) && (this.set = null)
      }
      disconnect() {
        this.observer.disconnect(), this.set = null
      }
    }
    const aF = new class {
        constructor() {
          this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(xU.H.map((UU => [UU, (0, LU.b)(xU.L)]))), this.stickRepeat = new xU.e((0, LU.b)(xU.lb)), this.pageUpTimer = (0, LU.b)(xU.gb), this.pageDownTimer = (0, LU.b)(xU.gb), this.stickGate = new iU, this.pointer = null, this.activePress = null, this.dropLatch = new Iu, this.scroller = new lu, this.scrollStickClick = new fu, this.hover = new Ru, this.lastRealPointer = null, this.placeAfterCategory = null, this.hotbarPick = null, this.ring = new RU, this.targets = new tF, this.hasCategories = !1, this.wasShowing = !1, this.state = ku.e, this.isActive = () => (0, YU.g)(), this.isShowing = () => "inventory" === oU.b.getActiveConsumerName() && (0, KU.j)(), this.getState = () => this.state, this.isSteppingSlots = () => this.isShowing() && null === this.pointer, this.onDeactivate = () => {
            this.endInteraction((0, YU.f)()), (0, YU.g)() || this.forgetSurface()
          }, this.forgetSurface = () => {
            var UU;
            this.reopenSlotIdx = null !== (UU = this.focused ? Ju(this.focused).idx : null) && void 0 !== UU ? UU : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, YU.o)(), this.panelMemory.clear(), this.targets.disconnect()
          }, this.onFrame = UU => {
            (0, nU.unstable_batchedUpdates)((() => {
              this.frame(UU)
            }))
          }, this.shouldBlockRealPointer = UU => UU.isTrusted && !(0, bU.p)(UU) && this.isShowing(), this.noteRealPointer = UU => {
            UU instanceof MouseEvent && UU.isTrusted && !(0, bU.p)(UU) && (this.lastRealPointer ??= {
              x: 0,
              y: 0
            }, this.lastRealPointer.x = UU.clientX, this.lastRealPointer.y = UU.clientY)
          }, this.wakePressActs = UU => {
            var uU;
            return UU === (0, AU.k)("inventoryClose") ? !(null !== (uU = (0, YU.f)()) && void 0 !== uU && uU.isHolding()) : !(UU !== (0, AU.k)("inventory") || !UF()) || ((0, xU.N)(UU) ? this.isNavButton(UU) : Vu.some((uU => (0, AU.k)(uU) === UU)))
          }
        }
        frame(UU) {
          var uU, FU, tU, aU, gU;
          const pU = (0, YU.f)();
          if (!(0, KU.j)()) return void(this.wasShowing && (this.endInteraction(pU), this.rehoverRealPointer()));
          this.wasShowing = !0, this.applyFocusRequest(), UU.wokeDevice && this.focusWakePointer(!(null === pU || void 0 === pU || !pU.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, WU.i)().inventoryNavigation || this.pointer || this.engagePointer();
          const nU = performance.now();
          this.handleNavigation(UU, nU), this.handlePanels(UU), this.handlePaging(UU, nU), this.handleScroll(UU), this.handleButtons(UU, nU, pU), this.applyFocusRequest(), this.pointer && this.hoverAtPointer();
          const NU = this.ensureFocus(),
            dU = this.focusContext(pU);
          this.ring.show(NU);
          const oU = "slot" === dU.kind ? dU.idx : null,
            xU = null !== (uU = null === (FU = dU.actionElement) || void 0 === FU ? void 0 : FU.querySelector(".DoCraftItem")) && void 0 !== uU ? uU : dU.actionElement;
          this.pointer ? (this.hover.sync(pU, oU, xU, ((UU, uU) => {
            const FU = uU ? Xu() : 0;
            return {
              clientX: UU.x - FU,
              clientY: UU.y - FU
            }
          })(this.pointer, dU.holding), dU.holding), TU.set({
            x: this.pointer.x,
            y: this.pointer.y,
            visible: !0,
            pressed: UU.isHeld((0, AU.k)("inventoryPrimary"))
          })) : NU && this.focused && this.hover.sync(pU, oU, xU, ((UU, uU) => {
            if (!uU) return {
              clientX: UU.left + UU.width - 10,
              clientY: UU.top + UU.height / 2 - 10
            };
            const FU = Xu();
            return {
              clientX: UU.left + UU.width / 2 - FU,
              clientY: UU.top + UU.height / 2 - FU
            }
          })(NU, dU.holding), dU.holding), this.publishState({
            showing: !0,
            kind: dU.kind,
            holding: dU.holding,
            slotHasItem: dU.slotHasItem,
            pressHints: null !== (tU = null === (aU = dU.press) || void 0 === aU ? void 0 : aU.hints) && void 0 !== tU ? tU : null,
            hasCategories: this.hasCategories,
            hasList: !!this.focusTarget && ru(this.focusTarget),
            openButtonCloses: UF(),
            steppingSlots: null === this.pointer,
            quickMoveToHotbar: "slot" === dU.kind && !(null === (gU = dU.actionElement) || void 0 === gU || !gU.closest(".CreativeItemSlots")),
            dropStackHold: this.dropLatch.getHold(),
            hotbarPicking: null !== this.hotbarPick
          })
        }
        focusWakePointer(UU) {
          var uU;
          const FU = (0, KU.e)();
          if (!FU) return;
          this.targets.revalidate();
          const tU = this.getTargets().targets;
          this.setFocus(null !== (uU = qu(FU, tU)) && void 0 !== uU ? uU : UU ? Lu(FU, tU, (UU => {
            let {
              rect: uU
            } = UU;
            const tU = Math.max(uU.left - FU.x, 0, FU.x - (uU.left + uU.width)),
              aU = Math.max(uU.top - FU.y, 0, FU.y - (uU.top + uU.height));
            return Math.hypot(tU, aU) <= Math.min(uU.width, uU.height) / 2
          })) : null, !1), "cursor" === (0, WU.i)().inventoryNavigation && (this.pointer = {
            x: FU.x,
            y: FU.y,
            speedRamp: 0
          })
        }
        rehoverRealPointer() {
          const UU = this.lastRealPointer;
          if (!UU || "keyboardMouse" !== NU.d.get("activeInputDevice")) return;
          const uU = document.elementFromPoint(UU.x, UU.y);
          uU && (0, lU.s)(null, uU, UU)
        }
        endInteraction(UU) {
          this.wasShowing = !1, this.hotbarPick = null, this.releasePress(), this.dropLatch.reset(), this.scroller.reset();
          for (const uU of this.dpadTimers.values()) uU.reset();
          this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(UU), this.ring.hide(), this.releasePointer(), this.publishState(ku.e)
        }
        getTargets() {
          const UU = this.targets.get();
          return this.hasCategories = UU.hasCategories, UU
        }
        currentTarget() {
          var UU;
          return this.focused && null !== (UU = this.getTargets().byElement.get(this.focused)) && void 0 !== UU ? UU : null
        }
        readFocusRect() {
          const UU = this.focused;
          if (null === UU || void 0 === UU || !UU.isConnected || !UU.closest(iu)) return null;
          const uU = UU.getBoundingClientRect();
          return uU.width > 0 && uU.height > 0 ? {
            left: uU.left,
            top: uU.top,
            width: uU.width,
            height: uU.height
          } : null
        }
        ensureFocus() {
          const UU = this.readFocusRect();
          if (UU || this.pointer) return UU;
          const {
            targets: uU,
            byElement: FU
          } = this.getTargets();
          let tU = null,
            aU = !1;
          if (this.lastRect) tU = Lu(nu(this.lastRect), uU);
          else {
            var gU, pU;
            const UU = ((UU, uU) => {
                const FU = document.querySelector(".EntireInventoryWrapper [data-pad-inventory-start]");
                return FU ? FF(UU.filter((UU => FU.contains(UU.element))), uU) : null
              })(uU, (0, YU.f)()),
              nU = uU.find((UU => null !== UU.idx && UU.idx === this.reopenSlotIdx)),
              NU = document.querySelector(Hu);
            aU = null !== UU || void 0 !== nU, tU = null !== (gU = null !== (pU = null !== UU && void 0 !== UU ? UU : nU) && void 0 !== pU ? pU : NU && FU.get(NU)) && void 0 !== gU ? gU : Cu(uU)
          }
          return this.setFocus(tU, aU), this.lastRect
        }
        setFocus(UU) {
          let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          UU && (this.focused = UU.element, this.focusTarget = UU, this.panelMemory.set(UU.panel, UU.element), uU && UU.scrollContainer && ((UU, uU) => {
            const FU = UU.getBoundingClientRect(),
              tU = jU(uU),
              aU = uU.scrollTop;
            return FU.top < tU.top ? uU.scrollTop -= tU.top - FU.top : FU.bottom > tU.bottom && (uU.scrollTop += FU.bottom - tU.bottom), uU.scrollTop !== aU
          })(UU.element, UU.scrollContainer) && this.targets.invalidate(), this.lastRect = this.readFocusRect(), this.followFocusJump())
        }
        followFocusJump() {
          if (this.pointer)
            if ("cursor" === (0, WU.i)().inventoryNavigation) {
              if (this.lastRect) {
                const UU = nu(this.lastRect);
                this.pointer = {
                  x: UU.x,
                  y: UU.y,
                  speedRamp: 0
                }
              }
            } else this.releasePointer()
        }
        engagePointer() {
          const UU = this.lastRect ? nu(this.lastRect) : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          };
          this.pointer = {
            x: UU.x,
            y: UU.y,
            speedRamp: 0
          }
        }
        releasePointer() {
          this.pointer = null, TU.hide()
        }
        hoverAtPointer() {
          var UU;
          const uU = qu(this.pointer, this.getTargets().targets);
          this.focusTarget = uU, (null === uU || void 0 === uU ? void 0 : uU.element) !== this.focused && (this.focused = null !== (UU = null === uU || void 0 === uU ? void 0 : uU.element) && void 0 !== UU ? UU : null, uU && (this.panelMemory.set(uU.panel, uU.element), this.lastRect = this.readFocusRect()))
        }
        moveCursor(UU, uU) {
          const FU = this.focusTarget,
            tU = FU && (0, WU.i)().cursorMagnetism ? nu(eu(FU)) : null;
          this.pointer = sU(this.pointer, {
            stick: UU.leftStick,
            moveDeadzone: (0, WU.i)().moveDeadzone,
            dpad: uU,
            dtMs: UU.dtMs,
            cursorSpeedPercent: (0, WU.i)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: {
              overInteractive: !1,
              magnetTarget: tU
            }
          })
        }
        move(UU) {
          this.targets.revalidate();
          const uU = this.currentTarget();
          uU && this.setFocus(xu(uU, this.getTargets().targets, UU))
        }
        step(UU) {
          const uU = this.pointer;
          if (uU && (this.releasePointer(), !this.focused)) return this.targets.revalidate(), void this.setFocus(((UU, uU, FU) => {
            var tU;
            const aU = {
              key: "",
              rect: {
                left: UU.x,
                top: UU.y,
                width: 0,
                height: 0
              },
              panel: "",
              scrollGroup: null,
              visible: !0,
              clip: null
            };
            return null !== (tU = xu(aU, uU, FU)) && void 0 !== tU ? tU : Lu(UU, uU)
          })(uU, this.getTargets().targets, UU));
          this.move(UU)
        }
        isNavButton(UU) {
          return !Yu.some((uU => (0, AU.k)(uU) === UU)) && !(UU === (0, AU.k)("inventory") && UF())
        }
        handleNavigation(UU, uU) {
          const FU = (0, WU.i)().inventoryNavigation,
            tU = {
              x: 0,
              y: 0
            };
          let aU = null;
          for (const NU of xU.H) {
            const gU = this.isNavButton(NU) && UU.isHeld(NU);
            gU && (tU.x += mu[NU].x, tU.y += mu[NU].y), this.dpadTimers.get(NU).update(gU, uU) && "cursor" !== FU && (aU ??= NU)
          }
          const gU = this.stickGate.update(UU.leftStick, (0, WU.i)().moveDeadzone);
          if (aU && (this.step(aU), this.stickGate.lock()), "slot" !== FU) {
            const uU = ((UU, uU, FU, tU) => "hybrid" !== UU ? "cursor" === UU : !tU && (uU || FU))(FU, null !== this.pointer, gU, null !== aU);
            return uU && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(UU, "cursor" === FU ? tU : {
              x: 0,
              y: 0
            }))
          }
          const pU = (0, xU.n)(UU.leftStick, (0, WU.i)().moveDeadzone),
            nU = this.stickRepeat.update(gU ? (0, xU.pb)(pU) : null, uU);
          nU && this.move(nU)
        }
        applyCategoryPlace() {
          const UU = this.placeAfterCategory;
          if (!UU) return;
          this.placeAfterCategory = null, this.targets.invalidate();
          const uU = Lu(nu(UU.rect), this.getTargets().targets, (uU => uU.scrollGroup === UU.scrollGroup));
          this.setFocus(uU, !1)
        }
        applyFocusRequest() {
          const UU = (0, YU.o)();
          UU && (this.targets.invalidate(), this.setFocus((0, YU.e)(this.getTargets().targets, UU)))
        }
        handlePanels(UU) {
          var uU, FU, tU;
          const aU = UU.wasPressed((0, AU.k)("inventoryPanelPrevious")),
            gU = UU.wasPressed((0, AU.k)("inventoryPanelNext"));
          if (!aU && !gU) return;
          const {
            targets: pU
          } = this.getTargets(), nU = (NU = ((UU, uU) => {
            const FU = [];
            for (const aU of UU) aU.visible && !FU.includes(aU.panel) && FU.push(aU.panel);
            const tU = UU => {
              const tU = uU.indexOf(UU);
              return -1 === tU ? uU.length + FU.indexOf(UU) : tU
            };
            return FU.sort(((UU, uU) => tU(UU) - tU(uU)))
          })(pU, hu), dU = null !== (uU = null === (FU = this.focusTarget) || void 0 === FU ? void 0 : FU.panel) && void 0 !== uU ? uU : null, oU = gU ? 1 : -1, 0 === NU.length ? null : NU[Nu(null === dU ? -1 : NU.indexOf(dU), NU.length, oU)]);
          var NU, dU, oU;
          if (null === nU) return;
          const WU = this.panelMemory.get(nU),
            KU = pU.filter((UU => UU.panel === nU)),
            xU = null !== (tU = KU.find((UU => UU.element === WU && UU.visible))) && void 0 !== tU ? tU : FF(KU, (0, YU.f)());
          this.setFocus(xU)
        }
        handlePaging(UU, uU) {
          const FU = (0, AU.k)("menuPageUp"),
            tU = (0, AU.k)("menuPageDown"),
            aU = this.pageUpTimer.update(UU.isHeld(FU), uU),
            gU = this.pageDownTimer.update(UU.isHeld(tU), uU);
          if (!aU && !gU) return;
          const pU = gU ? 1 : -1;
          if (!UU.wasPressed(gU ? tU : FU) && this.hasCategories) return;
          if ((UU => {
              const uU = Array.from(document.querySelectorAll(".EntireInventoryWrapper .CreativeCategoryTab"));
              if (0 === uU.length) return !1;
              const FU = uU.findIndex((UU => UU.classList.contains("Selected"))),
                tU = uU[Nu(FU, uU.length, UU)];
              return (0, lU.p)(tU, (0, lU.D)(tU)), !0
            })(pU)) {
            var nU, NU;
            this.targets.invalidate();
            const UU = null !== (nU = null === (NU = this.focusTarget) || void 0 === NU ? void 0 : NU.scrollGroup) && void 0 !== nU ? nU : null,
              uU = this.readFocusRect();
            return void(this.placeAfterCategory = null !== UU && uU && !this.pointer ? {
              rect: uU,
              scrollGroup: UU
            } : null)
          }
          const {
            targets: dU
          } = this.getTargets(), oU = this.currentTarget(), WU = oU && ru(oU) ? oU : dU.find((UU => ru(UU) && UU.visible));
          if (!WU) return;
          const KU = ((UU, uU, FU, tU) => {
            if (null === UU.scrollGroup) return null;
            const aU = nu(UU.rect),
              gU = aU.x,
              pU = aU.y + ("Down" === FU ? tU : -tU);
            let nU = null,
              NU = 1 / 0;
            for (const dU of uU) {
              if (dU.scrollGroup !== UU.scrollGroup || dU.key === UU.key) continue;
              const uU = nu(dU.rect);
              if ("Down" === FU ? uU.y <= aU.y : uU.y >= aU.y) continue;
              const tU = Math.hypot(uU.x - gU, uU.y - pU);
              tU < NU && (nU = dU, NU = tU)
            }
            return nU
          })(WU, dU, pU > 0 ? "Down" : "Up", WU.scrollContainer.clientHeight);
          this.setFocus(null !== KU && void 0 !== KU ? KU : WU)
        }
        handleScroll(UU) {
          var uU, FU, tU, aU, gU, pU;
          if (!this.scroller.isScrolling(UU.rightStick)) return void this.scroller.reset();
          const {
            targets: nU
          } = this.getTargets(), NU = this.pointer, dU = !NU && this.focusTarget && ru(this.focusTarget) ? this.focusTarget.scrollContainer : null, AU = NU && (null === (uU = nU.find((UU => UU.clip && bu(UU.clip, NU)))) || void 0 === uU ? void 0 : uU.scrollContainer), oU = null !== (FU = null !== (tU = null !== (aU = this.scroller.current()) && void 0 !== aU ? aU : AU) && void 0 !== tU ? tU : dU) && void 0 !== FU ? FU : null === (gU = nU.find(ru)) || void 0 === gU ? void 0 : gU.scrollContainer;
          if (!oU || !this.scroller.step(oU, UU.rightStick, UU.dtMs)) return;
          this.targets.scrolled(oU);
          const WU = NU || (null === (pU = this.focusTarget) || void 0 === pU ? void 0 : pU.scrollContainer) !== oU ? null : this.readFocusRect();
          if (!WU) return;
          const KU = jU(oU),
            xU = nu(WU);
          if (xU.y < KU.top || xU.y > KU.bottom) {
            const UU = this.focusTarget.scrollGroup,
              uU = Lu(xU, this.getTargets().targets, (uU => uU.scrollGroup === UU));
            this.setFocus(uU, !1)
          }
        }
        focusContext(UU) {
          const {
            kind: uU,
            idx: FU
          } = this.focused ? Ju(this.focused) : {
            kind: null,
            idx: null
          }, tU = this.focused ? cu(this.focused) : null, aU = tU ? (0, Ou.e)(tU) : null;
          return {
            kind: uU,
            idx: FU,
            actionElement: tU,
            press: aU,
            hasPress: null !== aU,
            hasBack: !(null === aU || void 0 === aU || !aU.back),
            holding: UU.isHolding(),
            slotHasItem: null !== FU && UU.hasItemAt(FU)
          }
        }
        handleButtons(UU, uU, FU) {
          var tU, aU;
          if (!this.activePress || UU.isHeld(this.activePress.button) && (tU = this.activePress.target, aU = this.focused, null !== tU.recipe ? zu(aU).recipe === tU.recipe : aU === tU.element) || this.releasePress(), this.scrollStickClick.update(UU.rightStick, uU), !this.handleHotbarPick(UU, FU)) {
            for (const [tU, aU] of wu) {
              const gU = (0, AU.k)(aU);
              if (!UU.wasPressed(gU) || "openButton" === tU && !UF()) continue;
              if ("RS" === gU && !this.scrollStickClick.allowsClick(uU)) continue;
              const pU = this.focusContext(FU),
                nU = mU(tU, pU);
              nU && this.runIntent(nU, pU, gU, FU)
            }
            this.handleDrop(UU, uU, FU)
          }
        }
        handleHotbarPick(UU, uU) {
          const FU = this.hotbarPick;
          if (!FU) return !1;
          const tU = UU.wasPressed((0, AU.k)("inventoryPrimary")) || UU.wasPressed((0, AU.k)("inventoryHotbarSwap"));
          if (!tU && !UU.wasPressed((0, AU.k)("inventoryClose")) && !uU.isHolding()) return !(UU.wasPressed((0, AU.k)("inventory")) && UF());
          const aU = this.focusTarget;
          tU && "hotbar" === (null === aU || void 0 === aU ? void 0 : aU.panel) && null !== aU.idx && aU.idx !== FU.idx && (uU.swapWithHotbar(aU.idx, FU.idx), this.afterAction()), this.hotbarPick = null;
          const gU = FU.element.isConnected ? this.getTargets().byElement.get(FU.element) : void 0;
          return gU && this.setFocus(gU), !0
        }
        startHotbarPick(UU) {
          var uU;
          const {
            targets: FU,
            byElement: tU
          } = this.getTargets(), aU = document.querySelector(Hu), gU = null !== (uU = aU && tU.get(aU)) && void 0 !== uU ? uU : FU.find((UU => "hotbar" === UU.panel));
          gU && this.focused && (this.hotbarPick = {
            idx: UU,
            element: this.focused
          }, this.setFocus(gU))
        }
        focusKey() {
          return this.focused ? Fu(this.focused) : null
        }
        handleDrop(UU, uU, FU) {
          const tU = (0, AU.k)("inventoryDrop");
          if (UU.wasPressed(tU)) {
            const UU = (aU = this.focusContext(FU)).holding ? {
              kind: "ld"
            } : "slot" === aU.kind && aU.slotHasItem && null !== aU.idx ? {
              kind: "slot",
              idx: aU.idx
            } : null;
            return void(UU && (this.dropFrom(UU, !1, FU), this.dropLatch.press(UU, this.focusKey(), uU, eU.e[(0, WU.i)().tapHoldTime].dropStackMs), this.afterAction()))
          }
          var aU;
          const gU = this.dropLatch.update(UU.isHeld(tU), this.focusKey(), uU);
          gU && ((UU, uU, FU) => "ld" === UU.kind ? uU : !uU && FU(UU.idx))(gU, FU.isHolding(), FU.hasItemAt) && (this.dropFrom(gU, !0, FU), this.afterAction())
        }
        dropFrom(UU, uU, FU) {
          "ld" === UU.kind ? FU.dropHeld(uU, this.slotPoint()) : FU.dropSlot(UU.idx, uU)
        }
        slotPoint() {
          return this.pointer ? {
            clientX: this.pointer.x,
            clientY: this.pointer.y
          } : this.lastRect ? (UU => {
            const uU = nu(UU);
            return {
              clientX: uU.x,
              clientY: uU.y
            }
          })(this.lastRect) : {
            clientX: 0,
            clientY: 0
          }
        }
        runIntent(UU, uU, FU, tU) {
          const aU = uU.idx,
            gU = uU.actionElement;
          switch (gU && uF.has(UU) && (0, bU.u)(gU), UU) {
            case "slotPrimary":
              tU.primary(aU, this.slotPoint());
              break;
            case "slotSecondary":
              tU.secondary(aU, this.slotPoint());
              break;
            case "slotQuickMove":
              tU.quickMove(aU, this.slotPoint());
              break;
            case "hotbarPick":
              this.startHotbarPick(aU);
              break;
            case "pressPrimary":
            case "pressSecondary":
              this.startPress(uU.press, "pressPrimary" === UU ? "primary" : "secondary", FU);
              break;
            case "click":
              (0, lU.p)(gU, (0, lU.D)(gU));
              break;
            case "openKeyboard":
              (0, lU.O)(gU) && (0, lU.M)(gU);
              break;
            case "pressBack":
              uU.press.back();
              break;
            case "cancel":
              tU.cancel();
              break;
            case "close":
              return this.releasePress(), void tU.close()
          }
          this.afterAction()
        }
        startPress(UU, uU, FU) {
          this.releasePress(), UU.press(uU) && (this.activePress = {
            handlers: UU,
            button: FU,
            target: zu(this.focused)
          })
        }
        releasePress() {
          var UU, uU, FU;
          null === (UU = this.activePress) || void 0 === UU || null === (uU = (FU = UU.handlers).release) || void 0 === uU || uU.call(FU), this.activePress = null
        }
        afterAction() {
          this.targets.invalidate(), this.hover.invalidate()
        }
        publishState(UU) {
          ((UU, uU) => {
            var FU, tU, aU, gU, pU, nU;
            return UU.showing === uU.showing && UU.kind === uU.kind && UU.holding === uU.holding && UU.slotHasItem === uU.slotHasItem && (null === (FU = UU.pressHints) || void 0 === FU ? void 0 : FU.primary) === (null === (tU = uU.pressHints) || void 0 === tU ? void 0 : tU.primary) && (null === (aU = UU.pressHints) || void 0 === aU ? void 0 : aU.secondary) === (null === (gU = uU.pressHints) || void 0 === gU ? void 0 : gU.secondary) && (null === (pU = UU.pressHints) || void 0 === pU ? void 0 : pU.back) === (null === (nU = uU.pressHints) || void 0 === nU ? void 0 : nU.back) && UU.hasCategories === uU.hasCategories && UU.hasList === uU.hasList && UU.openButtonCloses === uU.openButtonCloses && UU.steppingSlots === uU.steppingSlots && UU.hotbarPicking === uU.hotbarPicking && UU.quickMoveToHotbar === uU.quickMoveToHotbar && UU.dropStackHold === uU.dropStackHold
          })(UU, this.state) || (this.state = UU, dU.h.ao(ku.h, UU))
        }
      },
      gF = ["pointermove", "pointerover", "pointerout", "mouseover", "mouseout"];
    var pF = FU(10698),
      nF = FU(371),
      NF = FU(1999),
      dF = FU(10139);
    const AF = "[data-pad-secondary]",
      oF = UU => UU instanceof HTMLElement && (0, VU.n)(UU) && !(0, VU.s)(UU),
      WF = UU => {
        const uU = UU.querySelector(AF);
        if (uU && oF(uU)) return uU;
        for (const aU of null !== (FU = null === (tU = UU.parentElement) || void 0 === tU ? void 0 : tU.children) && void 0 !== FU ? FU : []) {
          var FU, tU;
          if (aU !== UU && aU.matches(AF) && oF(aU)) return aU
        }
        return null
      },
      KF = (UU, uU, FU, tU) => Math.max(0, Math.max(UU, FU) - Math.min(uU, tU)),
      xF = (UU, uU, FU, tU) => Math.max(0, Math.min(uU, tU) - Math.max(UU, FU)),
      LF = (UU, uU, FU) => {
        const tU = (UU.left + UU.right) / 2,
          aU = (UU.top + UU.bottom) / 2,
          gU = (uU.left + uU.right) / 2,
          pU = (uU.top + uU.bottom) / 2;
        if ("Left" === FU || "Right" === FU) {
          const nU = "Right" === FU ? 1 : -1;
          return {
            forwardGap: "Right" === FU ? uU.left - UU.right : UU.left - uU.right,
            centreForward: (gU - tU) * nU,
            sidewaysGap: KF(UU.top, UU.bottom, uU.top, uU.bottom),
            sidewaysOverlap: xF(UU.top, UU.bottom, uU.top, uU.bottom),
            centreSideways: Math.abs(pU - aU),
            startSideways: Math.abs(uU.top - UU.top),
            fromSidewaysSize: UU.bottom - UU.top,
            toSidewaysSize: uU.bottom - uU.top,
            toLength: uU.right - uU.left
          }
        }
        const nU = "Down" === FU ? 1 : -1;
        return {
          forwardGap: "Down" === FU ? uU.top - UU.bottom : UU.top - uU.bottom,
          centreForward: (pU - aU) * nU,
          sidewaysGap: KF(UU.left, UU.right, uU.left, uU.right),
          sidewaysOverlap: xF(UU.left, UU.right, uU.left, uU.right),
          centreSideways: Math.abs(gU - tU),
          startSideways: Math.abs(uU.left - UU.left),
          fromSidewaysSize: UU.right - UU.left,
          toSidewaysSize: uU.right - uU.left,
          toLength: uU.bottom - uU.top
        }
      },
      eF = UU => UU.centreForward > .5 && UU.forwardGap >= -UU.toLength / 2,
      bF = UU => {
        const uU = UU.sidewaysOverlap > 0 ? 0 : 2 * UU.fromSidewaysSize,
          FU = UU.fromSidewaysSize > 1.5 * UU.toSidewaysSize ? UU.startSideways : UU.centreSideways;
        return Math.max(0, UU.forwardGap) + 3 * UU.sidewaysGap + uU + .1 * FU
      },
      qF = (UU, uU) => xF(UU.top, UU.bottom, uU.top, uU.bottom) > 0 || uU.bottom - uU.top > uU.right - uU.left,
      CF = (UU, uU, FU, tU, aU, gU) => {
        const pU = aU ? iF(UU, uU, FU, aU) : new Set,
          nU = GF(UU, uU, FU, pU);
        return nU < 0 && pU.size > 0 && gU ? vF(UU, uU, FU, gU) : tU && nU >= 0 ? sF(UU, uU, FU, tU, nU, pU) : nU
      },
      vF = (UU, uU, FU, tU) => {
        const aU = new Set,
          gU = GF(UU, uU, "Up", aU) >= 0,
          pU = GF(UU, uU, "Down", aU) >= 0,
          nU = new Set;
        return uU.forEach(((uU, FU) => {
          const aU = uU.top + uU.bottom < UU.top + UU.bottom;
          tU[FU] && !(aU ? gU : pU) || nU.add(FU)
        })), GF(UU, uU, FU, nU)
      },
      iF = (UU, uU, FU, tU) => {
        const aU = new Set;
        return "Left" !== FU && "Right" !== FU || uU.forEach(((uU, FU) => {
          tU[FU] && xF(UU.top, UU.bottom, uU.top, uU.bottom) <= 0 && aU.add(FU)
        })), aU
      },
      sF = (UU, uU, FU, tU, aU, gU) => {
        const pU = LF(UU, uU[aU], FU).forwardGap;
        let nU = aU,
          NU = tU[aU],
          dU = 1 / 0;
        return uU.forEach(((uU, AU) => {
          const oU = tU[AU];
          if (gU.has(AU) || oU < NU || oU === NU && nU === aU) return;
          const WU = LF(UU, uU, FU);
          if (!eF(WU) || WU.forwardGap < 0 || WU.forwardGap >= pU) return;
          const KU = bF(WU);
          (oU > NU || KU < dU) && (nU = AU, NU = oU, dU = KU)
        })), nU
      },
      GF = (UU, uU, FU, tU) => {
        let aU = -1,
          gU = 1 / 0;
        if (uU.forEach(((uU, pU) => {
            const nU = ((UU, uU, FU) => {
              const tU = LF(UU, uU, FU);
              if (!eF(tU)) return null;
              const aU = Math.max(0, tU.forwardGap);
              return tU.sidewaysOverlap <= 0 && tU.sidewaysGap > 2 * (aU + 1) ? null : bF(tU)
            })(UU, uU, FU);
            null !== nU && nU < gU && !tU.has(pU) && (gU = nU, aU = pU)
          })), aU < 0) return -1;
        const pU = uU[aU],
          nU = LF(UU, pU, FU).forwardGap;
        let NU = nU,
          dU = aU;
        return uU.forEach(((uU, gU) => {
          if (gU === aU || tU.has(gU) || !((UU, uU, FU) => {
              const tU = "Left" === FU || "Right" === FU,
                aU = tU ? xF(UU.top, UU.bottom, uU.top, uU.bottom) : xF(UU.left, UU.right, uU.left, uU.right),
                gU = tU ? Math.min(UU.bottom - UU.top, uU.bottom - uU.top) : Math.min(UU.right - UU.left, uU.right - uU.left);
              return aU > 0 && aU >= gU / 2
            })(uU, pU, FU)) return;
          const AU = LF(UU, uU, FU);
          eF(AU) && AU.forwardGap + AU.toLength <= nU + 1 && AU.forwardGap < NU && (NU = AU.forwardGap, dU = gU)
        })), dU
      },
      PF = (UU, uU) => {
        let FU = -1,
          tU = 1 / 0;
        return uU.forEach(((uU, aU) => {
          const gU = Math.max(uU.left - UU.x, 0, UU.x - uU.right),
            pU = Math.max(uU.top - UU.y, 0, UU.y - uU.bottom),
            nU = Math.hypot(gU, pU);
          nU < tU && (tU = nU, FU = aU)
        })), FU
      },
      hF = (UU, uU) => {
        const FU = Math.min(UU.bottom - UU.top, uU.bottom - uU.top) / 2;
        return Math.abs(UU.top - uU.top) > FU ? UU.top - uU.top : UU.left - uU.left
      },
      EF = UU => {
        let uU = -1;
        for (let FU = 0; FU < UU.length; FU++)(uU < 0 || hF(UU[FU], UU[uU]) < 0) && (uU = FU);
        return uU
      };
    var yF = FU(2078),
      cF = FU(10704),
      zF = FU(10706);
    const JF = UU => {
        if ("death" !== UU || "inGame" !== NU.d.get("gameState") || "off" === (0, WU.i)().quickChat || null === (0, yF.d)()) return !1;
        const uU = (0, AU.k)("chat");
        return uU !== (0, AU.k)("menuConfirm") && uU !== (0, AU.k)("menuBack")
      },
      SF = new cF.d;
    var ZF = FU(5718),
      jF = FU(10709),
      QF = FU(10712);
    const rF = UU => {
        let uU = null;
        for (const FU of UU.querySelectorAll("[data-pad-tabs]"))(0, VU.n)(FU) && (!uU || Number(FU.dataset.padTabs) < Number(uU.dataset.padTabs)) && (uU = FU);
        return uU
      },
      IF = (UU, uU, FU, tU) => {
        UU.focusWhenFound((() => {
          const aU = UU.pickInitial(uU);
          if (aU && !FU.has(aU) && (null === tU || void 0 === tU || !tU.contains(aU))) return aU;
          const gU = ((UU, uU) => {
              const FU = uU => UU.getEnabledCandidates(uU).filter((UU => !UU.closest("[data-pad-tabs]")));
              for (const tU of (0, VU.i)(uU)) {
                const UU = FU(tU);
                if (UU.length > 0) return UU
              }
              return FU(uU)
            })(UU, uU).filter((UU => !FU.has(UU))),
            pU = EF(gU.map((UU => UU.getBoundingClientRect())));
          return pU >= 0 ? gU[pU] : null
        }), 3e3)
      },
      kF = (UU, uU, FU, tU) => {
        var aU;
        const gU = ((UU, uU) => {
          if (0 === UU.length) return null;
          const FU = UU.findIndex((UU => "true" === UU.dataset.padSelected));
          return FU < 0 ? uU > 0 ? UU[0] : UU[UU.length - 1] : UU[(FU + uU + UU.length) % UU.length]
        })([...FU.querySelectorAll("[data-pad-tab]")].filter((UU => (0, VU.n)(UU) && !(0, VU.s)(UU))), tU);
        if (!gU) return;
        const pU = null !== (aU = null === UU || void 0 === UU ? void 0 : UU.getFocused()) && void 0 !== aU ? aU : null,
          nU = !(null === pU || void 0 === pU || !pU.isConnected) && FU.contains(pU),
          NU = UU && !nU ? new Set(UU.getEnabledCandidates(uU)) : null;
        (0, lU.e)(gU), UU && (NU ? IF(UU, uU, NU, FU) : UU.setFocus(gU, {
          byUser: !0
        }))
      },
      BF = UU => {
        var uU;
        const FU = jU(null !== (uU = yU(UU, "x")) && void 0 !== uU ? uU : UU),
          tU = (0, VU.f)(UU).filter((UU => !(0, VU.s)(UU))),
          aU = tU.filter((UU => QU(UU.getBoundingClientRect(), FU)));
        return (aU.length > 0 ? aU : tU).sort(((UU, uU) => hF(UU.getBoundingClientRect(), uU.getBoundingClientRect())))
      },
      MF = (UU, uU, FU) => {
        const tU = [...uU.querySelectorAll("[data-pad-row]")].filter(VU.n),
          aU = UU.getFocused(),
          gU = aU ? tU.findIndex((UU => UU.contains(aU))) : -1;
        let pU = 0,
          nU = FU > 0 ? 0 : tU.length - 1;
        if (gU >= 0 && aU) pU = Math.max(0, BF(tU[gU]).indexOf(aU)), nU = gU + FU;
        else if (aU) {
          const UU = aU.getBoundingClientRect(),
            uU = tU.map((uU => {
              const tU = uU.getBoundingClientRect();
              return FU > 0 ? tU.top >= UU.top : tU.bottom <= UU.bottom
            }));
          nU = FU > 0 ? uU.indexOf(!0) : uU.lastIndexOf(!0)
        }
        for (let NU = nU; NU >= 0 && NU < tU.length; NU += FU) {
          const uU = BF(tU[NU]);
          if (uU.length > 0) return void UU.setFocus(uU[Math.min(pU, uU.length - 1)], {
            byUser: !0
          })
        }
      },
      XF = (UU, uU, FU) => {
        var tU, aU;
        const gU = null !== (tU = null === UU || void 0 === UU ? void 0 : UU.getFocused()) && void 0 !== tU ? tU : null,
          pU = null !== gU && void 0 !== gU && gU.closest("[data-pad-row]") ? "x" : "y",
          nU = null !== (aU = gU ? yU(gU, pU, uU) : null) && void 0 !== aU ? aU : zU(uU, pU);
        if (!nU) return;
        const NU = gU ? (0, lU.D)(gU) : null;
        if (ZU(nU, pU, FU * ("y" === pU ? nU.clientHeight : nU.clientWidth) * .85), !UU || !NU) return;
        const dU = jU(nU),
          AU = UU.getEnabledCandidates(uU).filter((UU => nU.contains(UU) && QU(UU.getBoundingClientRect(), dU))),
          oU = PF(NU, AU.map((UU => UU.getBoundingClientRect())));
        oU >= 0 && UU.setFocus(AU[oU], {
          scroll: !1,
          byUser: !0
        })
      };
    let RF = null;
    const fF = (UU, uU) => {
        var FU, tU;
        const aU = uU.querySelector("[data-pad-friends-column]"),
          gU = UU.getFocused();
        if (!aU || !gU || !aU.contains(gU)) return !1;
        const pU = UU.getEnabledCandidates(uU).filter((UU => !aU.contains(UU))),
          nU = PF((0, lU.D)(gU), pU.map((UU => UU.getBoundingClientRect()))),
          NU = null === (FU = RF) || void 0 === FU ? void 0 : FU.deref();
        return UU.setFocus(null !== NU && void 0 !== NU && NU.isConnected ? NU : null !== (tU = pU[nU]) && void 0 !== tU ? tU : null, {
          byUser: !0
        }), !0
      },
      lF = UU => {
        const uU = (0, AU.k)(UU);
        return (0, xU.N)(uU) || dF.r.some((UU => (0, AU.k)(UU) === uU)) ? null : uU
      },
      OF = (UU, uU) => {
        const FU = lF(uU);
        return null !== FU && UU.wasPressed(FU)
      },
      TF = function(UU, uU, FU) {
        let tU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const aU = (UU => {
            var uU, FU;
            return null !== (uU = null === (FU = rF(UU)) || void 0 === FU ? void 0 : FU.querySelector("[data-pad-tab][data-pad-selected='true']")) && void 0 !== uU ? uU : null
          })(uU),
          gU = UU && aU ? new Set(UU.getEnabledCandidates(uU)) : null;
        (0, pF.e)(), FU === nF.q.SETTINGS && (0, NF.j)(NU.d.get("openEverythingMenuName")) ? NU.d.set({
          openEverythingMenuName: FU
        }) : (0, NF.J)((0, QF.c)("padMenuShortcut"), FU, tU), UU && gU && aU && IF(UU, uU, gU, aU.closest("[data-pad-tabs]"))
      },
      HF = UU => null !== UU.closest(".Dropdown-root") || null !== UU.querySelector(".Dropdown-root.is-open"),
      mF = UU => null !== (0, jF.d)() && "popup" !== UU.layer.kind && !rF(UU.root) && !HF(UU.root),
      wF = (0, LU.b)(xU.gb),
      YF = (0, LU.b)(xU.gb),
      VF = (UU, uU, FU) => {
        if (((UU, uU) => {
            const FU = (0, AU.k)("chat");
            return JF(uU) && UU.isHeld(FU) ? "hold" === SF.update(UU.wasPressed(FU), UU.isHeld(FU), performance.now(), eU.e[(0, WU.i)().tapHoldTime].wheelMs) && (oU.b.consumeButton(FU), dU.h.ao(zF.p), !0) : (SF.release(), !1)
          })(uU, FU.layer.kind)) return !0;
        const tU = FU.root;
        for (const [pU, nU] of [
            ["menuTabPrevious", -1],
            ["menuTabNext", 1]
          ])
          if (uU.wasPressed((0, AU.k)(pU))) {
            const uU = HF(tU) ? null : rF(tU);
            if (uU) kF(UU, tU, uU, nU);
            else if (mF(FU)) {
              var aU;
              const uU = UU ? new Set(UU.getEnabledCandidates(tU)) : null;
              null !== (aU = (0, jF.d)()) && void 0 !== aU && aU(nU) && UU && uU && IF(UU, tU, uU, null)
            } else UU && MF(UU, tU, nU);
            return !0
          } for (const [pU, nU, NU] of [
            ["menuPageUp", -1, wF],
            ["menuPageDown", 1, YF]
          ]) {
          const FU = (0, AU.k)(pU);
          if (uU.wasPressed(FU) && NU.reset(), NU.update(uU.isHeld(FU), performance.now())) return XF(UU, tU, nU), !0
        }
        const gU = "popup" === FU.layer.kind;
        return OF(uU, "pause") ? (gU || (0, NF.p)() && "menu" !== FU.layer.kind || TF(UU, tU, (0, NF.p)() ? nF.q.SETTINGS : (0, ZF.e)()), !0) : !!OF(uU, "leaderboard") && ("home" === FU.layer.kind ? (UU => {
          const uU = [...UU.querySelectorAll("[data-pad-notifications]")].find(VU.n);
          uU && (0, lU.e)(uU)
        })(tU) : gU || TF(UU, tU, nF.q.LOBBY_LEADERBOARD, "inGame" === NU.d.get("gameState")), !0)
      },
      DF = (UU, uU, FU) => {
        if (VF(UU, uU, FU)) return !0;
        const tU = "home" === FU.layer.kind;
        if (uU.wasPressed((0, AU.k)("menuSecondary"))) {
          const uU = UU.getFocused(),
            aU = uU ? WF(uU) : null;
          if (aU) return (0, lU.e)(aU), !0;
          if (tU) {
            const uU = FU.root.querySelector("[data-pad-search] input");
            return uU && (0, VU.r)(uU, FU.root) ? (UU.setFocus(uU, {
              byUser: !0
            }), (0, lU.e)(uU)) : NU.d.set({
              searchOpen: !0
            }), !0
          }
        }
        return !(!tU || !OF(uU, "inventory")) && (((UU, uU) => {
          var FU, tU;
          const aU = uU.querySelector("[data-pad-friends-column]");
          if (!aU || !(0, VU.n)(aU)) return void(0, NF.J)((0, QF.c)("padMenuShortcut"), nF.q.SOCIAL);
          if (fF(UU, uU)) return;
          const gU = null !== (FU = null === (tU = aU.querySelector("[data-pad-friends-start]")) || void 0 === tU ? void 0 : tU.getBoundingClientRect().top) && void 0 !== FU ? FU : -1 / 0,
            pU = UU.getEnabledCandidates(aU),
            nU = pU.filter((UU => UU.getBoundingClientRect().top >= gU)),
            NU = nU.length > 0 ? nU : pU,
            dU = EF(NU.map((UU => UU.getBoundingClientRect())));
          UU.setFocus(dU >= 0 ? NU[dU] : null, {
            byUser: !0
          })
        })(UU, FU.root), !0)
      },
      Ut = UU => {
        var uU, FU, tU;
        const aU = (0, lU.F)(UU);
        if (null !== aU) return aU;
        const gU = (null !== (uU = null !== (FU = null !== (tU = UU.getAttribute("aria-label")) && void 0 !== tU ? tU : UU.getAttribute("title")) && void 0 !== FU ? FU : UU.textContent) && void 0 !== uU ? uU : "").replace(/\s+/g, " ").trim();
        return gU ? `${UU.tagName}:${gU.slice(0,100)}` : null
      };
    class ut {
      constructor() {
        this.remembered = new Map, this.history = []
      }
      enter(UU) {
        const uU = this.history.indexOf(UU);
        if (uU >= 0) {
          for (const UU of this.history.splice(uU + 1)) this.remembered.delete(UU);
          return !0
        }
        return this.remembered.delete(UU), this.history.push(UU), this.history.length > 32 && this.forget(this.history[0]), !1
      }
      forget(UU) {
        this.remembered.delete(UU);
        const uU = this.history.indexOf(UU);
        uU >= 0 && this.history.splice(uU, 1)
      }
      remember(UU, uU, FU, tU) {
        const aU = Ut(uU),
          gU = (0, lU.F)(uU),
          pU = null !== gU && ((UU, uU) => {
            let FU = 0;
            for (const tU of UU.querySelectorAll("[data-pad-key], [href]"))
              if ((tU.getAttribute("data-pad-key") === uU || tU.getAttribute("href") === uU) && (FU++, FU > 1)) return !0;
            return !1
          })(FU, gU) ? Math.max(0, this.twins(tU(), gU).indexOf(uU)) : 0;
        this.remembered.set(UU, {
          element: new WeakRef(uU),
          identity: aU,
          ordinal: pU
        })
      }
      has(UU) {
        return this.remembered.has(UU)
      }
      recall(UU, uU) {
        var FU, tU;
        const aU = this.remembered.get(UU);
        if (!aU) return null;
        const gU = aU.element.deref();
        if (gU && uU.includes(gU)) return gU;
        if (null === aU.identity) return null;
        const pU = this.twins(uU, aU.identity);
        return null !== (FU = null !== (tU = pU[aU.ordinal]) && void 0 !== tU ? tU : pU[0]) && void 0 !== FU ? FU : null
      }
      twins(UU, uU) {
        return UU.filter((UU => Ut(UU) === uU))
      }
    }
    var Ft = FU(1530);
    const tt = UU => {
        const uU = [];
        let FU = UU;
        for (; FU && FU !== document.body;) {
          const UU = getComputedStyle(FU).zIndex;
          "auto" !== UU && uU.push(Number(UU) || 0), FU = FU.parentElement
        }
        return uU.reverse()
      },
      gt = (UU, uU) => {
        const FU = ((UU, uU) => {
          const FU = Math.max(UU.length, uU.length);
          for (let gU = 0; gU < FU; gU++) {
            var tU, aU;
            const FU = (null !== (tU = UU[gU]) && void 0 !== tU ? tU : 0) - (null !== (aU = uU[gU]) && void 0 !== aU ? aU : 0);
            if (0 !== FU) return FU
          }
          return 0
        })(tt(UU), tt(uU));
        if (0 !== FU) return FU > 0;
        if (UU.contains(uU)) return !1;
        if (uU.contains(UU)) return !0;
        const tU = UU.compareDocumentPosition(uU);
        return !!(tU & Node.DOCUMENT_POSITION_PRECEDING) || !(tU & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      pt = (UU, uU) => {
        var FU;
        return null !== (FU = gt(UU.root, uU.root)) && void 0 !== FU ? FU : UU.order > uU.order
      },
      nt = (UU, uU) => uU.some((uU => !uU.contains(UU) && !UU.contains(uU) && !0 === gt(uU, UU)));
    let Nt = null,
      dt = null,
      At = -1;
    const ot = () => {
        var UU;
        const uU = null === (UU = document.timeline) || void 0 === UU ? void 0 : UU.currentTime,
          FU = "number" === typeof uU ? uU : null;
        if (null !== FU && FU === dt && At === (0, Ft.d)()) return Nt;
        let tU = null;
        const aU = [],
          gU = [...document.querySelectorAll("[data-pad-covers]")].filter(VU.n);
        for (const pU of (0, Ft.e)()) {
          const UU = pU.getRoot(),
            uU = !!UU && (0, VU.n)(UU) && !nt(UU, gU);
          if (pU.shown && !uU && aU.push(pU), pU.shown = uU, !UU || !uU) continue;
          const FU = {
            layer: pU,
            root: UU,
            order: pU.order
          };
          tU && !pt(FU, tU) || (tU = FU)
        }
        Nt = tU, dt = FU, At = (0, Ft.d)();
        for (const pU of aU)(0, Ft.i)(pU);
        return Nt
      },
      Wt = () => {
        const UU = ot();
        return !(null === UU || void 0 === UU || !UU.layer.close) && (UU.layer.close(), dt = null, !0)
      },
      Kt = () => {
        var UU, uU;
        return null !== (UU = null === (uU = ot()) || void 0 === uU ? void 0 : uU.root) && void 0 !== UU ? UU : null
      },
      xt = UU => UU ? {
        ...UU,
        root: Kt()
      } : null;
    let Lt = null,
      et = null,
      bt = (0, WU.i)().menuNavigation,
      qt = null;
    const Ct = new iU;
    let vt = null;
    dU.h.subscribe(WU.e, (() => {
      const UU = (0, WU.i)().menuNavigation;
      UU !== bt && (bt = UU, Lt = null, et = null)
    }));
    const it = () => {
        var UU;
        return null !== (UU = Lt) && void 0 !== UU ? UU : (0, WU.i)().menuNavigation
      },
      st = UU => {
        if (Et()) {
          if (qt = xt(UU), "hybrid" === it()) return Ct.lock(), void(et = et ? null : Kt());
          Lt = "focus" === it() ? "cursor" : "focus"
        }
      },
      Gt = () => {
        const UU = qt;
        return qt = null, UU
      };
    let Pt = {
      root: null,
      firstSeenMs: -1 / 0,
      atMs: -1 / 0,
      has: !1
    };
    const ht = function(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const FU = Pt.root === UU,
          tU = FU ? Pt.firstSeenMs : uU,
          aU = Pt.has || uU - tU > 1e3;
        return (!FU || !aU || uU - Pt.atMs > 250) && (Pt = {
          root: UU,
          firstSeenMs: tU,
          atMs: uU,
          has: (0, VU.j)(UU)
        }), Pt.has
      },
      Et = () => {
        const UU = Kt();
        return null !== UU && ht(UU)
      },
      yt = () => {
        const UU = ot();
        return et && (null === UU || void 0 === UU ? void 0 : UU.root) !== et && (et = null), (UU => {
          let {
            mode: uU,
            hasLayer: FU,
            hasCandidates: tU,
            hybridCursorEngaged: aU
          } = UU;
          return FU ? "cursor" !== uU && tU() ? "hybrid" === uU && aU ? "cursor" : "focus" : "cursor" : null
        })({
          mode: it(),
          hasLayer: null !== UU,
          hasCandidates: () => null !== UU && ht(UU.root),
          hybridCursorEngaged: null !== et
        })
      },
      ct = () => "hybrid" === it() && Et(),
      zt = "pad-focused";
    var Jt = FU(6058),
      St = FU(6641);
    const Zt = "[data-pad-destructive]",
      jt = `${Zt}, [data-pad-back]`,
      Qt = UU => ({
        rect: UU.getBoundingClientRect(),
        destructive: UU.matches(Zt),
        closes: null !== UU.closest("[data-pad-close-button]"),
        unavailable: UU.matches("[data-pad-unavailable]")
      }),
      rt = UU => {
        let {
          destructive: uU,
          closes: FU,
          unavailable: tU
        } = UU;
        return uU ? FU ? 2 : 3 : tU ? 1 : 0
      },
      It = UU => {
        let uU = -1;
        for (let FU = 0; FU < UU.length; FU++) {
          if (uU < 0) {
            uU = FU;
            continue
          }
          const tU = UU[FU],
            aU = UU[uU];
          rt(tU) === rt(aU) ? hF(tU.rect, aU.rect) < 0 && (uU = FU) : rt(tU) < rt(aU) && (uU = FU)
        }
        return uU
      },
      kt = "[data-pad-tabs]",
      Bt = "[data-pad-tab]",
      Mt = (UU, uU) => {
        const FU = UU.querySelector(`${Bt}[data-pad-selected='true']`);
        return FU && uU.includes(FU) ? FU : null
      },
      Xt = (UU, uU) => {
        let FU = uU;
        for (let tU = uU.parentElement; tU && !tU.contains(UU); tU = tU.parentElement) FU = tU;
        return FU
      };
    class Rt {
      constructor() {
        this.contentReturn = null
      }
      redirect(UU, uU, FU, tU) {
        var aU, gU;
        const pU = UU.closest(kt),
          nU = uU.closest(kt);
        var NU;
        if (nU && nU !== pU) return pU || (this.contentReturn = new WeakRef(UU)), null !== (NU = Mt(nU, FU)) && void 0 !== NU ? NU : uU;
        if (!pU || nU) return uU;
        const dU = Xt(UU, uU),
          AU = null === (aU = this.contentReturn) || void 0 === aU ? void 0 : aU.deref();
        return AU && dU.contains(AU) && FU.includes(AU) ? AU : null !== (gU = this.pickRegionStart(dU, yU(uU, "y", tU), FU)) && void 0 !== gU ? gU : uU
      }
      findTabContent(UU, uU, FU) {
        const tU = UU.closest(kt);
        if (!tU || !UU.matches(Bt) || tU.contains(uU)) return null;
        const aU = uU.closest(kt);
        if (aU && Number(aU.dataset.padTabs) <= Number(tU.dataset.padTabs)) return null;
        const gU = Xt(UU, uU);
        return FU.some((UU => gU.contains(UU) && !UU.closest(jt))) || !uU.closest(jt) ? gU : null
      }
      pickContentStart(UU, uU, FU) {
        return this.contentReturn = null, this.pickRegionStart(UU, yU(UU, "y", FU), uU)
      }
      pickReplacedContentStart(UU, uU, FU, tU) {
        if (!uU.contains(UU)) return null;
        const aU = Xt(uU, UU),
          gU = FU.filter((UU => uU.contains(UU) && !aU.contains(UU) && !UU.closest(jt)));
        return 0 === gU.length ? null : (this.contentReturn = null, this.pickRegionStart(uU, yU(gU[0], "y", tU), gU))
      }
      backToStrip(UU, uU, FU) {
        if (UU.closest(kt)) return null;
        const tU = rF(FU);
        for (const aU of FU.querySelectorAll(kt)) {
          if (Number(aU.dataset.padTabs) <= 1 || aU === tU) continue;
          const gU = Mt(aU, uU),
            pU = gU ? Xt(UU, aU).parentElement : null;
          if (gU && pU && pU !== FU && FU.contains(pU)) return this.contentReturn = new WeakRef(UU), gU
        }
        return null
      }
      pickRegionStart(UU, uU, FU) {
        const tU = jU(uU),
          aU = UU => {
            const uU = FU.filter((uU => UU.contains(uU) && !uU.closest(kt) && QU(uU.getBoundingClientRect(), tU))),
              aU = It(uU.map(Qt));
            return aU >= 0 ? uU[aU] : null
          };
        for (const gU of (0, VU.i)(UU)) {
          const UU = aU(gU);
          if (UU) return UU
        }
        for (const gU of UU.querySelectorAll(kt)) {
          const UU = Mt(gU, FU);
          if (UU) return UU
        }
        return aU(UU)
      }
    }
    const ft = "[data-pad-default-focus], .Dropdown-option.is-selected",
      lt = ".Dropdown-root.is-open > .Dropdown-menu",
      Ot = "[data-pad-no-step-in]",
      Tt = "[data-pad-tabs]",
      Ht = "[data-pad-press-area]",
      mt = UU => {
        let uU = UU;
        for (let FU = 0; uU && FU <= 4; FU++, uU = uU.parentElement) {
          const FU = uU.querySelector(".CircleInfo");
          if (FU) return uU === UU || uU.querySelectorAll(VU.c).length <= 1 ? FU : null;
          if (uU !== UU && uU.querySelectorAll(VU.c).length > 1) return null
        }
        return null
      },
      wt = (UU, uU, FU) => {
        (0, lU.s)(UU, uU, FU);
        const tU = null !== UU && void 0 !== UU && UU.isConnected ? mt(UU) : null,
          aU = mt(uU);
        tU !== aU && (0, lU.s)(tU, aU, aU ? (0, lU.D)(aU) : FU, {
          leaveBelow: UU,
          enterBelow: uU
        })
      },
      Yt = UU => UU.getBoundingClientRect(),
      Vt = (UU, uU, FU) => {
        const tU = new Set(FU);
        for (let aU = UU; aU; aU = aU === uU ? null : aU.parentElement)
          if (tU.has(aU)) return aU;
        return null
      },
      Dt = (UU, uU) => !UU.root || UU.root === uU || uU.matches(lt) && UU.root.contains(uU);
    const Ua = new class {
      constructor() {
        this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new ut, this.tabStripNav = new Rt, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepeatKey = null, this.confirmRepeated = !1, this.confirmRepeat = (0, LU.b)(xU.y), this.dpadRepeats = new Map(xU.H.map((UU => [UU, (0, LU.b)(xU.L)]))), this.stickRepeat = new xU.e((0, LU.b)(xU.lb)), this.lastRefocusCheckMs = -1 / 0, this.enteredLayerAtMs = 0, this.lastFocusedCentre = null, this.lastActivatedKey = null, this.lastActivated = null, this.lastActivatedAtMs = -1 / 0, this.pendingFocus = null, this.tabOpenWait = null, this.retryMove = null, this.scrollRemainder = {
          x: 0,
          y: 0
        }, this.wasActive = !1, this.layerKind = null, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.listeners = new Set, this.dropdownLayers = new WeakMap, this.dropdownLayerCounter = 0
      }
      install() {
        const UU = oU.b.register({
            name: "focus",
            isActive: () => (0, KU.j)() && "focus" === yt(),
            onFrame: UU => {
              this.onFrame(UU)
            },
            onDeactivate: () => {
              this.deactivate()
            },
            wakePressActs: UU => (0, oU.f)(UU) || UU === (0, AU.k)("menuConfirm") && (0, lU.L)((0, KU.e)())
          }),
          uU = (0, Ft.k)((UU => {
            const uU = (0, Ft.r)(UU);
            null === UU.memoryKey && this.memory.forget(uU), uU === this.layerKey && (this.layerKey = null)
          }));
        let FU = -1 / 0;
        const tU = pU.h.onFrame((UU => {
            (0, KU.j)() || UU.timestampMs - FU < 100 || (FU = UU.timestampMs, ot())
          })),
          aU = UU => {
            UU.isTrusted && UU.target instanceof Element && pU.h.getActivePad() && this.noteChosenStop(UU.target)
          };
        return document.addEventListener("click", aU, !0), () => {
          UU(), uU(), tU(), document.removeEventListener("click", aU, !0), this.deactivate()
        }
      }
      noteChosenStop(UU) {
        var uU, FU;
        const tU = ot();
        if (!tU || !tU.root.contains(UU)) return;
        const aU = null !== (uU = null === (FU = UU.closest(".Dropdown-root")) || void 0 === FU ? void 0 : FU.querySelector(".Dropdown-control")) && void 0 !== uU ? uU : UU,
          gU = Vt(aU, tU.root, this.getEnabledCandidates(tU.root));
        if (!gU) return;
        const pU = (0, Ft.r)(tU.layer);
        pU === this.layerKey && tU.root === this.layerRoot || this.beginLayer(tU, pU), this.wasActive ? this.setFocus(gU, {
          scroll: !1,
          byUser: !0
        }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = gU, this.lastFocusedCentre = (0, lU.D)(gU), this.rememberFocus(gU), this.notify())
      }
      getFocused() {
        return this.focused
      }
      isActive() {
        return this.wasActive
      }
      onChange(UU) {
        return this.listeners.add(UU), () => {
          this.listeners.delete(UU)
        }
      }
      notify() {
        for (const UU of this.listeners) UU()
      }
      deactivate() {
        var UU;
        if (this.wasActive) {
          this.wasActive = !1, this.layerKind = null, this.confirmPressedOn = null, this.retryMove = null, this.pendingFocus = null;
          for (const UU of this.dpadRepeats.values()) UU.reset();
          this.stickRepeat.reset(), null !== (UU = this.focused) && void 0 !== UU && UU.isConnected && wt(this.focused, null, (0, lU.D)(this.focused)), this.notify()
        }
      }
      setFocus(UU) {
        var uU;
        let {
          scroll: FU = !0,
          byUser: tU = !1
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (tU && (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1), UU === this.focused) return;
        const aU = null !== (uU = this.focused) && void 0 !== uU && uU.isConnected ? this.focused : null;
        if (this.focused = UU, UU) {
          FU && (UU.classList.add(zt), UU.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: "instant"
          })), tU && ((UU, uU) => {
            const FU = uU.closest("[data-pad-friends-column]");
            FU && UU && !FU.contains(UU) && (RF = new WeakRef(UU))
          })(aU, UU);
          const uU = (0, lU.D)(UU);
          this.lastFocusedCentre = uU, this.movedInLayer && this.rememberFocus(UU), wt(aU, UU, uU), "false" === UU.getAttribute("aria-pressed") && UU.closest("[data-pad-select-on-focus]") && (0, lU.e)(UU)
        } else aU && wt(aU, null, (0, lU.D)(aU));
        this.notify()
      }
      rememberFocus(UU) {
        const uU = this.layerRoot;
        this.layerKey && uU && this.memory.remember(this.layerKey, UU, uU, (() => this.getEnabledCandidates(uU)))
      }
      noteCursorActivation(UU) {
        const uU = ot();
        if (!uU || !uU.root.contains(UU)) return;
        const FU = this.getEnabledCandidates(uU.root),
          tU = new Set(FU);
        let aU = UU;
        for (; aU && !tU.has(aU);) aU = aU === uU.root ? null : aU.parentElement;
        if (!(aU instanceof HTMLElement)) return;
        const gU = (0, Ft.r)(uU.layer);
        this.memory.enter(gU), this.memory.remember(gU, aU, uU.root, (() => FU))
      }
      notePageEnteredByCursor(UU) {
        return this.memory.enter(UU)
      }
      recallStop(UU, uU) {
        return this.findRemembered(UU, uU)
      }
      focusWhenFound(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500,
          FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.pendingFocus = {
          find: UU,
          untilMs: performance.now() + uU,
          holdWhile: FU
        }
      }
      getEnabledCandidates(UU) {
        return (0, VU.f)(UU).filter((UU => !(0, VU.s)(UU)))
      }
      onFrame(UU) {
        var uU;
        const FU = ot();
        if (!FU) return;
        const tU = null !== (uU = this.findOpenDropdown(FU)) && void 0 !== uU ? uU : FU,
          aU = performance.now(),
          gU = (0, Ft.r)(tU.layer);
        if (gU !== this.layerKey || tU.root !== this.layerRoot) {
          const uU = this.focused;
          if (null !== this.layerKey && tU.root === this.layerRoot && uU && (0, VU.r)(uU, tU.root)) this.continueLayer(gU, uU), this.wasActive || this.resume(tU.root, aU);
          else {
            const uU = !this.wasActive && !UU.wokeDevice,
              pU = "death" === this.layerKind || uU,
              nU = this.enterLayer(tU, gU);
            "popup" !== tU.layer.kind || tU !== FU || nU ? "menu" === tU.layer.kind && pU && "inGame" === NU.d.get("gameState") && !(0, pF.f)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = aU + Jt.e) : (this.pressGuardExtends = uU, this.pressGuardUntilMs = aU + (uU ? Jt.e : pU ? 500 : 250))
          }
        } else this.wasActive || this.resume(tU.root, aU);
        if (this.layerKind = tU.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), UU.wokeDevice && this.focusPointedStop(tU.root), this.validateFocus(tU, aU), aU < this.pressGuardUntilMs && this.pressGuardExtends && (UU.wasPressed((0, AU.k)("menuConfirm")) || UU.wasPressed((0, AU.k)("menuBack"))) && (this.pressGuardUntilMs = aU + Jt.e), aU >= this.pressGuardUntilMs && this.handleButtons(UU, tU)) return;
        const pU = "hybrid" === it();
        if (pU && (UU => {
            const uU = Kt();
            return uU !== vt && (vt = uU, Ct.lock()), Ct.update(UU, (0, WU.i)().moveDeadzone)
          })(UU.leftStick)) return nU = this.getHandoff(), qt = xt(nU), et = Kt(), void oU.b.handOffHeldInput();
        var nU;
        this.handleDirections(UU, tU, aU, !pU), this.handleScroll(UU, tU)
      }
      findOpenDropdown(UU) {
        const uU = UU.root.querySelector(lt);
        if (!uU || !(0, VU.n)(uU)) return null;
        let FU = this.dropdownLayers.get(uU);
        return FU || (this.dropdownLayerCounter++, FU = {
          id: `dropdown-${this.dropdownLayerCounter}`,
          kind: UU.layer.kind,
          getRoot: () => uU,
          close: () => {
            (0, lU.m)(uU)
          },
          memoryKey: null
        }, this.dropdownLayers.set(uU, FU)), {
          layer: FU,
          root: uU,
          order: UU.order
        }
      }
      focusPointedStop(UU) {
        const uU = (0, KU.e)(),
          FU = uU ? document.elementFromPoint(uU.x, uU.y) : null;
        if (!FU || !UU.contains(FU)) return;
        const tU = Vt(FU, UU, this.getEnabledCandidates(UU));
        tU && this.setFocus(tU, {
          scroll: !1,
          byUser: !0
        })
      }
      enterLayer(UU, uU) {
        const FU = this.beginLayer(UU, uU),
          tU = Gt();
        return tU && Dt(tU, UU.root) ? (this.takeOver(UU.root, tU, this.enteredLayerAtMs), FU) : (this.restoreLayerFocus(UU.root, FU), FU)
      }
      beginLayer(UU, uU) {
        return this.layerKey = uU, this.layerRoot = UU.root, this.lastActivatedKey = null, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoreOnFocusLoss = !1, this.retryMove = null, this.pendingFocus = null, this.confirmPressedOn = null, this.lastRefocusCheckMs = -1 / 0, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.enteredLayerAtMs = performance.now(), this.lastFocusedCentre = null, this.memory.enter(uU)
      }
      restoreLayerFocus(UU, uU) {
        const FU = uU && this.layerKey ? this.findRemembered(UU, this.layerKey) : null;
        this.restoredFromMemory = null !== FU, this.setFocus(null !== FU && void 0 !== FU ? FU : this.pickInitial(UU, {
          waitForContent: !0
        }))
      }
      continueLayer(UU, uU) {
        this.layerKey = UU;
        const FU = this.memory.enter(UU);
        this.restoreOnFocusLoss = FU, this.movedInLayer && !FU && this.rememberFocus(uU)
      }
      resume(UU, uU) {
        var FU;
        const tU = Gt();
        tU && Dt(tU, UU) ? this.takeOver(UU, tU, uU) : null !== (FU = this.focused) && void 0 !== FU && FU.isConnected && wt(null, this.focused, (0, lU.D)(this.focused))
      }
      pickPreferred(UU) {
        var uU;
        return null !== (uU = this.layerKey ? this.findRemembered(UU, this.layerKey) : null) && void 0 !== uU ? uU : this.pickInitial(UU, {
          waitForContent: !0
        })
      }
      findRemembered(UU, uU) {
        return this.memory.has(uU) ? this.memory.recall(uU, this.getEnabledCandidates(UU)) : null
      }
      getHandoff() {
        var UU, uU, FU;
        const tU = null !== (UU = this.focused) && void 0 !== UU && UU.isConnected ? this.focused : null,
          aU = null !== (uU = this.layerRoot) && void 0 !== uU && uU.isConnected ? this.layerRoot : null;
        return {
          point: tU ? (0, lU.D)(tU) : null !== (FU = this.lastFocusedCentre) && void 0 !== FU ? FU : this.getLayerStartPoint(aU),
          element: tU,
          direction: null
        }
      }
      getLayerStartPoint(UU) {
        if (!UU) return {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2
        };
        const uU = this.pickInitial(UU, {
          includeDisabled: !0
        });
        return (0, lU.D)(null !== uU && void 0 !== uU ? uU : UU)
      }
      takeOver(UU, uU, FU) {
        const {
          element: tU,
          direction: aU,
          point: gU
        } = uU, pU = tU instanceof HTMLElement && (0, VU.r)(tU, UU) ? tU : null;
        if (!aU) {
          const uU = this.focused;
          return pU ? this.setFocus(pU, {
            scroll: !1,
            byUser: !0
          }) : this.focusNearest(UU, gU), void(this.focused && this.focused === uU && this.focused.isConnected && wt(null, this.focused, (0, lU.D)(this.focused)))
        }
        if (this.dpadRepeats.get(aU).update(!0, FU), pU) return this.setFocus(pU, {
          scroll: !1,
          byUser: !0
        }), void this.move(UU, aU, FU, !0);
        const nU = this.getEnabledCandidates(UU),
          NU = nU.map(Yt),
          dU = CF(new DOMRect(gU.x, gU.y, 0, 0), NU, aU),
          AU = dU >= 0 ? dU : PF(gU, NU);
        this.setFocus(AU >= 0 ? nU[AU] : this.pickInitial(UU), {
          byUser: !0
        })
      }
      focusNearest(UU, uU) {
        const FU = this.getEnabledCandidates(UU),
          tU = PF(uU, FU.map(Yt));
        this.setFocus(tU >= 0 ? FU[tU] : this.pickInitial(UU), {
          byUser: !0
        })
      }
      pickDefault(UU) {
        let {
          includeDisabled: uU = !1,
          exclude: FU = null
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const tU = [...UU.querySelectorAll(ft)].filter((tU => (null === FU || void 0 === FU || !FU.has(tU)) && (uU ? (0, VU.v)(tU, UU) : (0, VU.r)(tU, UU)))),
          aU = It(tU.map(Qt));
        return aU >= 0 ? tU[aU] : null
      }
      pickNewAreaStart(UU, uU) {
        const FU = [...UU.querySelectorAll(Ht)].filter(VU.n);
        for (const tU of [...(0, VU.i)(UU), ...FU]) {
          if (uU.has(tU)) continue;
          const UU = this.getEnabledCandidates(tU),
            FU = It(UU.map(Qt));
          if (FU >= 0) return UU[FU]
        }
        return null
      }
      pickInitial(UU) {
        let {
          includeDisabled: uU = !1,
          waitForContent: FU = !1,
          enteredAtMs: tU = this.enteredLayerAtMs
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const aU = this.pickDefault(UU, {
          includeDisabled: uU
        });
        if (aU) return aU;
        const gU = UU => uU ? (0, VU.f)(UU) : this.getEnabledCandidates(UU);
        let pU = [];
        for (const WU of (0, VU.i)(UU))
          if (pU = gU(WU), pU.length > 0) break;
        if (0 === pU.length) {
          if (FU && performance.now() - tU < 1e4 && (0, VU.k)(UU)) return null;
          pU = gU(UU)
        }
        const nU = pU.map(Yt),
          NU = jU(null),
          dU = pU.filter(((UU, uU) => QU(nU[uU], NU))),
          AU = dU.length > 0 ? dU : pU,
          oU = It(AU.map(Qt));
        return oU >= 0 ? AU[oU] : null
      }
      validateFocus(UU, uU) {
        if (this.pendingFocus) {
          var FU, tU;
          const aU = this.pendingFocus.find();
          if (aU && (0, VU.r)(aU, UU.root)) return this.pendingFocus = null, void this.setFocus(aU, {
            byUser: !0
          });
          uU > this.pendingFocus.untilMs && (null === (FU = (tU = this.pendingFocus).holdWhile) || void 0 === FU || !FU.call(tU)) && (this.pendingFocus = null)
        }
        const aU = this.focused,
          gU = !!aU && (0, VU.r)(aU, UU.root);
        if (!(!gU && aU && aU === this.lastActivated && uU - this.lastActivatedAtMs < 5e3 && UU.root.contains(aU) && (0, VU.n)(aU) && (0, VU.s)(aU))) {
          if (!gU && this.restoreOnFocusLoss && this.layerKey) return this.restoreOnFocusLoss = !1, this.movedInLayer = !1, this.scrolledInLayer = !1, this.enteredLayerAtMs = uU, void this.restoreLayerFocus(UU.root, !0);
          if ((!gU || !this.movedInLayer && !this.scrolledInLayer) && !(uU - this.lastRefocusCheckMs < (gU ? 200 : 50)))
            if (this.lastRefocusCheckMs = uU, gU) {
              const FU = uU - this.enteredLayerAtMs < 15e3 ? this.pickPreferred(UU.root) : null,
                tU = null !== FU && void 0 !== FU ? FU : this.restoredFromMemory ? null : this.pickDefault(UU.root);
              tU && tU !== aU && this.setFocus(tU)
            } else {
              if (this.lastFocusedCentre && this.movedInLayer) {
                const uU = this.pendingFocus;
                return this.focusNearest(UU.root, this.lastFocusedCentre), void(this.pendingFocus = uU)
              }
              this.setFocus(this.pickPreferred(UU.root))
            }
        }
      }
      handleButtons(UU, uU) {
        if (UU.wasPressed((0, AU.k)("menuToggleCursor"))) return st(this.getHandoff()), !0;
        if (UU.wasPressed((0, AU.k)("menuBack"))) {
          const UU = (0, lU.m)(uU.root);
          return UU ? this.setFocus(UU, {
            byUser: !0
          }) : fF(this, uU.root) || ((0, lU.h)(uU.root) ? this.returnToOpener(uU.root) : this.backToStrip(uU.root) || Wt()), !0
        }
        const FU = (0, AU.k)("menuConfirm");
        var tU, aU;
        UU.wasPressed(FU) && (this.confirmPressedOn = this.focused, this.confirmRepeatKey = null !== (tU = null === (aU = this.focused) || void 0 === aU ? void 0 : aU.getAttribute("data-pad-repeat")) && void 0 !== tU ? tU : null, this.confirmRepeated = UU.wokeDevice, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now()));
        if (UU.wasReleased(FU)) {
          const UU = this.confirmPressedOn;
          if (this.confirmPressedOn = null, UU && !this.confirmRepeated && UU === this.focused && UU.isConnected && !(0, VU.s)(UU)) {
            const FU = UU.matches("[data-pad-tab]") ? UU.closest(Tt) : null;
            FU ? this.enterTab(UU, FU, uU.root, performance.now()) : this.activate(UU)
          }
          return !0
        }
        return this.repeatConfirm(UU, FU), DF(this, UU, uU)
      }
      repeatConfirm(UU, uU) {
        const FU = this.confirmPressedOn;
        FU && null !== this.confirmRepeatKey && UU.isHeld(uU) && (FU === this.focused && FU.isConnected && !(0, VU.s)(FU) && FU.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? FU.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.confirmRepeated = !0, this.activate(FU)) : this.confirmRepeatKey = null)
      }
      backToStrip(UU) {
        const uU = this.focused;
        if (!(0, WU.i)().menuBackToCategories) return !1;
        const FU = null !== uU && void 0 !== uU && uU.isConnected ? this.tabStripNav.backToStrip(uU, this.getEnabledCandidates(UU), UU) : null;
        return FU && this.setFocus(FU, {
          byUser: !0
        }), null !== FU
      }
      returnToOpener(UU) {
        const uU = this.lastActivatedKey;
        uU && (this.lastActivatedKey = null, this.focusWhenFound((() => {
          var FU;
          return null !== (FU = this.getEnabledCandidates(UU).find((UU => (0, lU.F)(UU) === uU))) && void 0 !== FU ? FU : null
        })))
      }
      activate(UU) {
        var uU;
        if ((0, St.d)(UU) || (0, lU.H)(UU)) return;
        this.lastActivatedKey = null !== (uU = (0, lU.F)(UU)) && void 0 !== uU ? uU : this.lastActivatedKey, this.lastActivated = UU, this.lastActivatedAtMs = performance.now(), this.rememberFocus(UU);
        const FU = this.layerRoot;
        if (FU) {
          const uU = new Set(FU.querySelectorAll(ft)),
            tU = new Set(FU.querySelectorAll(`[data-pad-initial-area], ${Ht}`)),
            aU = this.lastActivatedAtMs;
          this.focusWhenFound((() => {
            var aU;
            return (0, VU.r)(UU, FU) ? null : null !== (aU = this.pickDefault(FU, {
              exclude: uU
            })) && void 0 !== aU ? aU : this.pickNewAreaStart(FU, tU)
          }), 5e3, (() => UU.isConnected && (0, VU.s)(UU) && performance.now() - aU < 6e4))
        }(0, lU.e)(UU), (0, lU.i)(UU)
      }
      handleDirections(UU, uU, FU, tU) {
        const aU = JF(uU.layer.kind) ? (0, AU.k)("chat") : null;
        for (const nU of xU.H) {
          this.dpadRepeats.get(nU).update(UU.isHeld(nU), FU) && (nU !== aU || UU.wasPressed(nU)) && this.move(uU.root, nU, FU, !0)
        }
        const gU = tU ? (0, xU.n)(UU.leftStick, (0, WU.i)().moveDeadzone) : {
            x: 0,
            y: 0
          },
          pU = this.stickRepeat.update((0, xU.pb)(gU), FU);
        if (pU && this.move(uU.root, pU, FU, !0), this.retryMove && FU >= this.retryMove.atMs) {
          const {
            direction: UU
          } = this.retryMove;
          this.retryMove = null, this.move(uU.root, UU, FU, !1)
        }
      }
      move(UU, uU, FU, tU) {
        var aU;
        let gU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.pendingFocus && this.pendingFocus === (null === (aU = this.tabOpenWait) || void 0 === aU ? void 0 : aU.wait) && uU === this.tabOpenWait.direction) return;
        this.pendingFocus = null;
        const pU = this.focused;
        if (!pU || !pU.isConnected) {
          const uU = this.pickInitial(UU);
          return void(uU && this.setFocus(uU, {
            byUser: !0
          }))
        }
        const nU = "Left" === uU || "Right" === uU,
          NU = nU ? (0, St.d)(pU) : null;
        if (NU) return void NU.adjust("Left" === uU ? -1 : 1);
        const dU = UU => null !== UU.closest("[data-pad-friends-column]"),
          AU = dU(pU),
          oU = Yt(pU),
          WU = nU || pU.closest(Tt) ? null : (UU => {
            const uU = new Map;
            return FU => {
              const tU = FU.closest(Tt);
              if (!tU) return !1;
              let aU = uU.get(tU);
              if (void 0 === aU) {
                const FU = Yt(tU);
                aU = qF(UU, FU) && (FU.right <= UU.left || FU.left >= UU.right), uU.set(tU, aU)
              }
              return aU
            }
          })(oU),
          KU = null !== pU.closest(Ot),
          xU = this.getEnabledCandidates(UU).filter((UU => UU !== pU && (nU || dU(UU) === AU) && !(null !== WU && void 0 !== WU && WU(UU)) && (KU || !UU.closest(Ot)))),
          LU = xU.map(Yt),
          eU = yU(pU, "y", UU),
          bU = jU(eU);
        if (!gU && !QU(oU, bU)) {
          const UU = xU.filter(((UU, uU) => QU(LU[uU], bU)));
          if (UU.length > 0) {
            const uU = {
              x: bU.left + bU.width / 2,
              y: bU.top + bU.height / 2
            };
            return void this.setFocus(UU[PF(uU, UU.map(Yt))], {
              byUser: !0
            })
          }
        }
        const qU = nU ? ((UU, uU, FU) => {
            const tU = Yt(UU),
              aU = UU.closest(Tt),
              gU = aU ? Yt(aU) : null;
            return uU.map(((uU, pU) => {
              const nU = FU[pU];
              if (nU.bottom > tU.top && nU.top < tU.bottom) return !0;
              const NU = uU.closest(Tt);
              if (aU && gU) return NU !== aU && (null !== NU || nU.bottom <= gU.top || nU.top >= gU.bottom);
              if (NU) return !qF(tU, Yt(NU));
              let dU = UU;
              for (let FU = UU.parentElement; FU && !FU.contains(uU); FU = FU.parentElement) dU = FU;
              const AU = Yt(dU);
              return nU.right > AU.left && nU.left < AU.right
            }))
          })(pU, xU, LU) : void 0,
          CU = nU && !pU.closest(Tt) ? (UU => UU.map((UU => !UU.closest(jt))))(xU) : void 0,
          vU = ((UU, uU) => {
            const FU = [];
            for (let aU = UU; aU; aU = aU.parentElement) FU.push(aU);
            const tU = new Map;
            return FU.forEach(((UU, uU) => {
              tU.set(UU, FU.length - 1 - uU)
            })), uU.map((UU => {
              for (let uU = UU; uU; uU = uU.parentElement) {
                const UU = tU.get(uU);
                if (void 0 !== UU) return UU
              }
              return -1
            }))
          })(pU, xU),
          iU = nU ? "x" : "y",
          sU = yU(pU, iU, UU);
        let GU = CF(oU, LU, uU, vU, qU, CU);
        if (GU >= 0 && sU && !sU.contains(xU[GU])) {
          const UU = xU.flatMap(((UU, uU) => sU.contains(UU) ? [uU] : [])),
            FU = uU => uU && UU.map((UU => uU[UU])),
            tU = CF(oU, UU.map((UU => LU[UU])), uU, UU.map((UU => vU[UU])), FU(qU), FU(CU));
          GU = tU >= 0 ? UU[tU] : GU
        }
        if (GU >= 0) return void this.moveTo(pU, xU[GU], xU, UU, uU, gU);
        if (!tU) return;
        const PU = "Right" === uU || "Down" === uU ? 1 : -1;
        if (sU && SU(sU, iU, PU)) {
          const UU = "y" === iU ? sU.clientHeight : sU.clientWidth;
          ZU(sU, iU, PU * UU * .5), this.retryMove = {
            direction: uU,
            atMs: FU + 80
          }
        }
      }
      moveTo(UU, uU, FU, tU, aU, gU) {
        const pU = this.tabStripNav.findTabContent(UU, uU, FU);
        pU && "true" !== UU.dataset.padSelected ? this.openTab(UU, pU, tU, aU) : gU && !pU || this.setFocus(this.tabStripNav.redirect(UU, uU, FU, tU), {
          byUser: !0
        })
      }
      openTab(UU, uU, FU, tU) {
        const aU = uU.parentElement;
        (0, lU.e)(UU), this.focusWhenFound((() => "true" !== UU.dataset.padSelected ? null : uU.isConnected ? this.tabStripNav.pickContentStart(uU, this.getEnabledCandidates(FU), FU) : aU ? this.tabStripNav.pickReplacedContentStart(UU, aU, this.getEnabledCandidates(FU), FU) : null), 3e3), this.tabOpenWait = {
          wait: this.pendingFocus,
          direction: tU
        }
      }
      enterTab(UU, uU, FU, tU) {
        this.move(FU, (UU => {
          const uU = [...UU.querySelectorAll(Bt)].filter((uU => uU.closest(kt) === UU));
          if (uU.length >= 2) {
            const UU = uU[0].getBoundingClientRect(),
              FU = uU[1].getBoundingClientRect();
            return Math.abs(FU.top - UU.top) > Math.abs(FU.left - UU.left) ? "Right" : "Down"
          }
          const FU = UU.getBoundingClientRect();
          return FU.height > FU.width ? "Right" : "Down"
        })(uU), tU, !1, !0), this.focused !== UU || this.pendingFocus || this.activate(UU)
      }
      handleScroll(UU, uU) {
        const FU = (0, xU.n)(UU.rightStick, .2);
        if (0 === FU.x && 0 === FU.y) return void(this.scrollRemainder = {
          x: 0,
          y: 0
        });
        const tU = UU.dtMs / 1e3;
        for (const gU of ["x", "y"]) {
          var aU;
          const UU = FU[gU];
          if (0 === UU) continue;
          const pU = null !== (aU = yU(this.focused, gU, uU.root)) && void 0 !== aU ? aU : zU(uU.root, gU);
          if (!pU) continue;
          const nU = Math.sign(UU) * UU * UU * 1500 * tU + this.scrollRemainder[gU],
            NU = Math.trunc(nU);
          this.scrollRemainder[gU] = nU - NU, 0 !== NU && (ZU(pU, gU, NU), this.scrolledInLayer = !0)
        }
      }
    };
    var ua = FU(10181);
    var Fa = FU(10721);
    const ta = {
        duration: 80,
        strongMagnitude: .2,
        weakMagnitude: .2,
        needsPadInUse: !1
      },
      aa = {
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
          ...ta,
          minIntervalMs: 1e3
        },
        preview: {
          ...ta,
          minIntervalMs: 0
        }
      };
    const ga = new class {
        constructor(UU) {
          this.deps = UU, this.lastPlayedMs = {}, this.loggedFailure = !1, this.logFailure = UU => {
            this.loggedFailure || (this.loggedFailure = !0, console.warn("Controller vibration failed; further failures are not logged.", UU))
          }
        }
        play(UU, uU) {
          const FU = aa[UU];
          if (!this.deps.isVibrationOn() || FU.needsPadInUse && !this.deps.isPadInUse()) return !1;
          const tU = this.lastPlayedMs[UU];
          if (void 0 !== tU && uU - tU < FU.minIntervalMs) return !1;
          const aU = this.deps.getActuator();
          if (!aU) return !1;
          this.lastPlayedMs[UU] = uU;
          const {
            duration: gU,
            strongMagnitude: pU,
            weakMagnitude: nU
          } = FU;
          try {
            aU.playEffect("dual-rumble", {
              duration: gU,
              strongMagnitude: pU,
              weakMagnitude: nU
            }).catch(this.logFailure)
          } catch (NU) {
            this.logFailure(NU)
          }
          return !0
        }
      }({
        getActuator: () => (UU => {
          const uU = null === UU || void 0 === UU ? void 0 : UU.vibrationActuator;
          return "function" === typeof(null === uU || void 0 === uU ? void 0 : uU.playEffect) ? uU : null
        })(pU.h.getActiveGamepad()),
        isVibrationOn: () => (0, WU.i)().vibration,
        isPadInUse: KU.j
      }),
      pa = UU => {
        ga.play(UU, performance.now())
      };
    var na = FU(10186),
      Na = FU(4753),
      da = FU(121),
      Aa = FU(34),
      oa = FU(763);
    class Wa {
      constructor(UU) {
        this.deps = UU
      }
      check() {
        let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const uU = this.deps.isPadActive() ? this.deps.getPadFamily() : null;
        if (!uU) return "skipped";
        const FU = UU ? this.deps.getVisitId() : this.deps.peekVisitId();
        return null === FU || this.deps.readReportedVisitId() === FU ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(FU), this.deps.bo(uU, this.deps.getInputType()), "reported") : "notReady"
      }
    }
    const Ka = "controllerUsageReportedVisit";
    var xa = FU(1667),
      La = FU(2155),
      ea = FU(755),
      ba = FU(1789),
      qa = FU(1498);
    const Ca = UU => ({
        translationKey: `controller:${UU}`
      }),
      va = {
        A: "A",
        B: "B",
        X: "X",
        Y: "Y",
        LB: "LB",
        RB: "RB",
        LT: "LT",
        RT: "RT",
        View: Ca("padButtonView"),
        Menu: Ca("padButtonMenu"),
        LS: "L3",
        RS: "R3",
        Up: Ca("padButtonDpadUp"),
        Down: Ca("padButtonDpadDown"),
        Left: Ca("padButtonDpadLeft"),
        Right: Ca("padButtonDpadRight"),
        Home: Ca("padButtonHome"),
        LeftStick: Ca("padButtonLeftStick"),
        RightStick: Ca("padButtonRightStick")
      },
      ia = {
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
          View: Ca("padButtonCreate"),
          Menu: Ca("padButtonOptions")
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
      sa = (UU, uU) => {
        var FU;
        const tU = null !== (FU = ia[UU][uU]) && void 0 !== FU ? FU : va[uU];
        return "string" === typeof tU ? tU : (0, aU.x)(qa.h.get().getCurrentLanguageCode(), tU.translationKey)
      },
      Ga = UU => {
        let {
          glyph: uU,
          family: FU,
          className: tU
        } = UU;
        const aU = (0, KU.z)(),
          gU = null !== FU && void 0 !== FU ? FU : aU,
          pU = (0, na.d)(gU, uU);
        return (0, BU.jsx)("span", {
          className: kU()("ControllerGlyph", tU),
          role: "img",
          "aria-label": sa(gU, uU),
          style: {
            "--pad-glyph-mask": `url(${pU})`,
            "--pad-glyph-aspect": (0, na.b)(gU, uU)
          }
        })
      };
    var Pa = FU(2363);
    const ha = UU => {
      let {
        action: uU
      } = UU;
      const {
        t: FU
      } = (0, aU.C)();
      switch (uU.kind) {
        case "reload":
          return (0, BU.jsx)("span", {
            children: FU("controller:gameplayReload")
          });
        case "specialAction":
          return null;
        case "customButton":
          return (0, BU.jsx)(Pa.c, {
            text: uU.description ? [{
              icon: uU.icon
            }, ` ${uU.description}`] : [{
              icon: uU.icon
            }]
          });
        case "touchButton":
          return (0, BU.jsx)(Pa.c, {
            text: uU.label
          })
      }
    };
    var Ea = FU(10730);
    const ya = UU => {
      let {
        hold: uU
      } = UU;
      return (0, BU.jsx)("div", {
        className: "DropStackFillTrack",
        style: {
          "--pad-drop-stack-hold": `${uU.holdMs}ms`
        },
        children: (0, BU.jsx)("div", {
          className: "DropStackFillBar"
        })
      }, uU.id)
    };
    var ca = FU(10763),
      za = FU(10766),
      Ja = FU(10773),
      Sa = FU(10754);
    const Za = () => {
        const {
          gameState: UU
        } = (0, NU.m)(["gameState"]), uU = (0, KU.w)(), [tU, aU] = (0, rU.useState)(!1), [gU, pU] = (0, rU.useState)(!1);
        return (0, rU.useEffect)((() => {
          "inGame" === UU && aU(!0)
        }), [UU]), (0, rU.useEffect)((() => {
          if (!tU) return;
          let UU = null,
            uU = !1;
          return (ea.H ? Promise.all([FU.e(92), FU.e(116), FU.e(334), FU.e(335), FU.e(285), FU.e(226), FU.e(115)]).then((() => FU(44332))).then((UU => UU.startWasmPadGameplay)) : Promise.all([FU.e(92), FU.e(292), FU.e(291), FU.e(123), FU.e(96), FU.e(93), FU.e(97), FU.e(94), FU.e(95), FU.e(219), FU.e(288), FU.e(99), FU.e(116), FU.e(281), FU.e(142), FU.e(122), FU.e(294), FU.e(224), FU.e(140), FU.e(113), FU.e(98), FU.e(188), FU.e(189), FU.e(285), FU.e(223)]).then((() => FU(44474))).then((UU => UU.startPadGameplay))).then((FU => {
            uU || (UU = FU())
          })).catch((UU => {
            console.error("Pad gameplay failed to load", UU), uU || pU(!0)
          })), () => {
            var FU;
            uU = !0, null === (FU = UU) || void 0 === FU || FU()
          }
        }), [tU]), (0, rU.useEffect)((() => {
          gU && uU && (pU(!1), xa.NotificationProvider.showPromptPopup({
            title: "controller:gameplayLoadFailedTitle",
            subtitle: "controller:gameplayLoadFailedSubtitle",
            confirmText: "settingsMenu:reloadPagePopupConfirm",
            confirmTooltip: "",
            cancelText: "general:cancel",
            cancelTooltip: ""
          }).getResult().then((UU => {
            !0 === UU && (0, La.reloadBloxd)()
          })))
        }), [gU, uU]), (0, BU.jsxs)(BU.Fragment, {
          children: [(0, BU.jsx)(ja, {}), (0, BU.jsx)(Qa, {}), (0, BU.jsx)(ra, {})]
        })
      },
      ja = () => {
        const {
          t: UU
        } = (0, aU.C)(), uU = (0, KU.w)(), {
          gameState: FU,
          isUiHidden: tU
        } = (0, NU.m)(["gameState", "isUiHidden"]), {
          hideButtonHints: gU
        } = (0, WU.q)(), pU = (0, Ea.i)(), nU = (0, Ea.m)(), [dU, oU] = (0, rU.useState)(Ja.d);
        return (0, ba.d)(Sa.p, oU), !uU || gU || tU || "inGame" !== FU || !pU && !dU ? null : (0, BU.jsxs)("div", {
          className: "PadActionHint SmallTextBold",
          children: [pU && (0, BU.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, BU.jsx)(Ga, {
              glyph: (0, AU.k)("actionButton")
            }), (0, BU.jsx)(ha, {
              action: pU
            }), nU && (0, BU.jsx)("span", {
              className: "PadActionHintMore",
              children: UU("controller:gameplayActionWheelHint")
            })]
          }), dU && (0, BU.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, BU.jsx)(Ga, {
              glyph: (0, AU.k)("pickBlock")
            }), (0, BU.jsx)("span", {
              children: UU("controller:gameplayPickBlock")
            })]
          })]
        })
      },
      Qa = () => {
        const {
          t: UU
        } = (0, aU.C)(), uU = (0, KU.w)(), {
          gameState: FU,
          isUiHidden: tU
        } = (0, NU.m)(["gameState", "isUiHidden"]), [gU, pU] = (0, rU.useState)(ca.e);
        return (0, ba.d)(Sa.n, pU), uU && !tU && "inGame" === FU && gU ? (0, BU.jsxs)("div", {
          className: "PadDropStackFill SmallTextBold",
          children: [(0, BU.jsx)("span", {
            children: UU("controller:gameplayDropStack")
          }), (0, BU.jsx)(ya, {
            hold: gU
          })]
        }) : null
      },
      ra = () => {
        const {
          t: UU
        } = (0, aU.C)(), uU = (0, KU.w)(), {
          gameState: FU,
          isUiHidden: tU
        } = (0, NU.m)(["gameState", "isUiHidden"]), {
          hideButtonHints: gU
        } = (0, WU.q)(), [pU, nU] = (0, rU.useState)(za.d);
        return (0, ba.d)(Sa.j, nU), uU && !tU && "inGame" === FU && pU ? (0, BU.jsxs)("div", {
          className: "PadAttackLatchedHint SmallTextBold",
          children: [!gU && (0, BU.jsx)(Ga, {
            glyph: (0, AU.k)("attack")
          }), (0, BU.jsx)("span", {
            children: UU("controller:gameplayAttackLatched")
          })]
        }) : null
      };
    var Ia = FU(10777),
      ka = FU(2430),
      Ba = FU(3888),
      Ma = FU(10161);
    const Xa = UU => UU && !(0, Ia.c)(ka.d.get("shopInfo")),
      Ra = () => {
        const UU = "inGame" === (0, NU.m)(["gameState"]).gameState;
        return (0, Ba.f)("shopInfo", (() => {
          (0, Ma.j)(Xa(UU))
        })), (0, rU.useEffect)((() => {
          (0, Ma.j)(Xa(UU))
        }), [UU]), null
      },
      fa = () => {
        const {
          t: UU
        } = (0, aU.C)(), {
          hideButtonHints: uU
        } = (0, WU.q)();
        (0, KU.z)();
        const FU = (0, ku.j)();
        return (0, rU.useEffect)((() => (() => {
          const UU = oU.b.register({
              name: "inventory",
              isActive: aF.isActive,
              onFrame: aF.onFrame,
              onDeactivate: aF.onDeactivate,
              wakePressActs: aF.wakePressActs
            }),
            uU = UU => {
              aF.noteRealPointer(UU), aF.shouldBlockRealPointer(UU) && UU.stopPropagation()
            };
          for (const pU of gF) window.addEventListener(pU, uU, !0);
          const FU = (0, YU.h)((() => {
              "inventory" !== oU.b.getActiveConsumerName() && aF.forgetSurface()
            })),
            tU = UU => {
              const uU = UU.target;
              (0, KU.j)() && (0, HU.g)(uU) && uU.closest(iu) && (0, YU.g)() && (0, YU.m)(uU)
            };
          document.addEventListener("focusout", tU, !0);
          const {
            invalidate: aU,
            onScroll: gU
          } = aF.targets;
          return document.addEventListener("scroll", gU, !0), window.addEventListener("resize", aU), () => {
            UU(), FU();
            for (const UU of gF) window.removeEventListener(UU, uU, !0);
            document.removeEventListener("scroll", gU, !0), document.removeEventListener("focusout", tU, !0), window.removeEventListener("resize", aU), aF.targets.disconnect()
          }
        })()), []), (0, BU.jsxs)(BU.Fragment, {
          children: [(0, BU.jsx)(fU, {
            placer: aF.ring,
            className: "InventorySlotCursorRing"
          }), FU.showing && !uU && (0, BU.jsx)("div", {
            className: "InventorySlotCursorHints SmallTextBold",
            children: wU(FU).map((uU => {
              let {
                actions: tU,
                labelKey: aU
              } = uU;
              return (0, BU.jsxs)("div", {
                className: "InventorySlotCursorHint",
                children: [tU.map((UU => (0, BU.jsx)(Ga, {
                  glyph: (0, AU.k)(UU)
                }, UU))), (0, BU.jsx)("span", {
                  children: UU(`controller:${aU}`)
                }), "inventoryDrop" === aU && FU.dropStackHold && (0, BU.jsx)(ya, {
                  hold: FU.dropStackHold
                })]
              }, aU)
            }))
          })]
        })
      },
      la = [{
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
      Oa = UU => Array.from(UU).map((UU => ({
        type: "char",
        char: UU,
        width: 1
      }))),
      Ta = function(UU) {
        return {
          type: "command",
          command: UU,
          width: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1
        }
      },
      Ha = [Ta("page", 2), Ta("otherPage"), Ta("caretLeft"), Ta("space", 3), Ta("caretRight"), Ta("close", 1.5), Ta("submit", 1.5)],
      ma = [Ta("page", 2), Ta("otherPage"), Ta("caretLeft"), Ta("space", 2), Ta("caretRight"), Ta("newline"), Ta("close", 1.5), Ta("submit", 1.5)],
      wa = [
        [...Oa("1234567890"), Ta("backspace")], Oa("qwertyuiop/"), Oa("asdfghjkl'?"), [Ta("shift", 2), ...Oa("zxcvbnm,.")]
      ],
      Ya = [
        [...Oa("1234567890"), Ta("backspace")], Oa("!@#$%^&*()/"), Oa('-_=+[]{};:"'), Oa("~`|\\<>'\u20ac\xa3,.")
      ],
      Va = {
        letters: wa,
        accents: [
          [...Oa("1234567890"), Ta("backspace")], Oa("\xe1\xe9\xed\xf3\xfa\xe0\xe8\xec\xf2\xf9\xf1"), Oa("\xe2\xea\xee\xf4\xfb\xe4\xeb\xef\xf6\xfc\xe7"), [Ta("shift", 2), ...Oa("\xe3\xf5\xdf\u0153\u011f\u015f\u0131\xbf\xa1")]
        ],
        symbols: Ya
      },
      Da = new Set(["de", "es", "fr", "it", "nl", "pt", "pt-BR", "tr", "vi"]),
      Ug = (UU, uU) => "letters" === UU ? uU ? {
        page: "accents",
        otherPage: "symbols"
      } : {
        page: "symbols",
        otherPage: "accents"
      } : {
        page: "letters",
        otherPage: "accents" === UU ? "symbols" : "accents"
      },
      ug = function(UU, uU) {
        const FU = ((UU, uU) => [...Va[UU], uU ? ma : Ha])(UU, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
        if (0 === uU) return FU;
        const tU = Math.min(2, Fg(FU[0]) / uU);
        return [Array.from({
          length: uU
        }, ((UU, uU) => ({
          type: "phrase",
          phraseIndex: uU,
          width: tU
        }))), ...FU]
      },
      Fg = UU => UU.reduce(((UU, uU) => UU + uU.width), 0),
      tg = UU => Math.max(...UU.map(Fg)),
      ag = (UU, uU) => {
        const FU = UU[uU.row];
        let tU = (tg(UU) - Fg(FU)) / 2;
        for (let aU = 0; aU < uU.col; aU++) tU += FU[aU].width;
        return tU + FU[uU.col].width / 2
      },
      gg = (UU, uU, FU) => {
        let tU = 0,
          aU = 1 / 0;
        for (let gU = 0; gU < UU[uU].length; gU++) {
          const pU = Math.abs(ag(UU, {
            row: uU,
            col: gU
          }) - FU);
          pU < aU - 1e-9 && (tU = gU, aU = pU)
        }
        return tU
      },
      pg = (UU, uU) => {
        const FU = Math.max(0, Math.min(UU.length - 1, uU.row));
        return {
          row: FU,
          col: Math.max(0, Math.min(UU[FU].length - 1, uU.col))
        }
      },
      ng = (UU, uU, FU) => "once" === UU && uU - FU <= 400 ? "caps" : "off" === UU ? "once" : "off",
      Ng = (UU, uU) => "once" === UU && (UU => UU.toLowerCase() !== UU.toUpperCase())(uU) ? "off" : UU,
      dg = (UU, uU, FU) => {
        if ("symbols" === uU || "off" === FU) return UU;
        const tU = UU.toUpperCase();
        return 1 === tU.length ? tU : UU
      };
    var Ag = FU(10649),
      og = FU(10785);
    const Wg = {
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
      Kg = ["vd", "nameTag"],
      xg = UU => {
        const uU = UU.target instanceof HTMLTextAreaElement && !Kg.includes(UU.kind);
        return ug(UU.page, "chat" === UU.kind ? og.d.length : 0, uU)
      },
      Lg = UU => {
        const uU = UU.getBoundingClientRect(),
          FU = window.innerHeight,
          tU = uU.top + uU.height / 2 < FU / 2 ? "bottom" : "top",
          aU = "bottom" === tU ? FU - uU.bottom - 6 : uU.top - 6;
        return {
          placement: tU,
          maxHeightPx: Math.min(.46 * FU, Math.max(.3 * FU, aU))
        }
      },
      eg = UU => {
        (0, yF.j)(UU) ? (0, yF.d)().close(): (Ua.noteChosenStop(UU), UU.blur())
      };
    class bg {
      constructor(UU) {
        this.host = UU, this.lastShiftPressMs = -1 / 0, this.phraseTexts = [], this.phrasesFill = !1
      }
      setPhraseRow(UU, uU) {
        this.phraseTexts = UU, this.phrasesFill = uU
      }
      pressKey(UU) {
        const uU = this.host.getState(),
          FU = xg(uU),
          tU = FU[UU.row][UU.col];
        this.host.setState({
          ...uU,
          focus: UU,
          preferredX: ag(FU, UU)
        }), "char" === tU.type ? this.typeChar(tU.char) : "command" === tU.type ? this.runCommand(tU.command) : this.sendPhrase(tU.phraseIndex)
      }
      runCommand(UU) {
        const uU = this.host.getState();
        switch (UU) {
          case "backspace":
            (0, HU.c)(uU.target);
            break;
          case "space":
            (0, HU.d)(uU.target, " ");
            break;
          case "newline":
            (0, HU.d)(uU.target, "\n");
            break;
          case "caretLeft":
            (0, HU.k)(uU.target, -1);
            break;
          case "caretRight":
            (0, HU.k)(uU.target, 1);
            break;
          case "shift": {
            const UU = performance.now();
            this.host.setState({
              ...uU,
              shift: ng(uU.shift, UU, this.lastShiftPressMs)
            }), this.lastShiftPressMs = UU;
            break
          }
          case "page":
          case "otherPage": {
            const FU = Ug(uU.page, uU.accentsFirst)[UU];
            this.host.setState({
              ...uU,
              page: FU,
              focus: pg(xg({
                ...uU,
                page: FU
              }), uU.focus)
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
            (0, yF.j)(uU.target) && (0, yF.d)().selectNextChannel()
        }
      }
      submit() {
        var UU, uU;
        const {
          target: FU
        } = this.host.getState();
        this.host.hide(), (0, yF.j)(FU) ? (0, yF.d)().submit() : (Ua.noteChosenStop(FU), null === (UU = (uU = (0, yF.f)(FU)).submit) || void 0 === UU || UU.call(uU), document.activeElement === FU && FU.blur())
      }
      close() {
        const {
          target: UU
        } = this.host.getState();
        this.host.hide(), eg(UU)
      }
      typeChar(UU) {
        const {
          target: uU,
          page: FU,
          shift: tU
        } = this.host.getState();
        (0, HU.d)(uU, dg(UU, FU, tU)), this.host.setState({
          ...this.host.getState(),
          shift: Ng(tU, UU)
        })
      }
      sendPhrase(UU) {
        if (this.phrasesFill) {
          const {
            target: uU
          } = this.host.getState(), FU = this.phraseTexts[UU];
          FU && (uU.setSelectionRange(0, uU.value.length), (0, HU.d)(uU, FU))
        } else og.g.claim(performance.now()) && (this.host.hide(), (0, yF.d)().sendLine(this.phraseTexts[UU]))
      }
    }
    var qg = FU(10678);
    const Cg = {
        initialDelayMs: 380,
        intervalMs: 85
      },
      vg = {
        initialDelayMs: 400,
        intervalMs: 55
      };
    class ig {
      constructor(UU, uU) {
        this.host = UU, this.editor = uU, this.lastDirection = null, this.navRepeat = new xU.e((0, LU.b)(Cg)), this.commandRepeats = new Map(la.filter((UU => {
          let {
            repeats: uU
          } = UU;
          return uU
        })).map((UU => {
          let {
            command: uU
          } = UU;
          return [uU, (0, LU.b)(vg)]
        })))
      }
      reset() {
        this.navRepeat.reset();
        for (const UU of this.commandRepeats.values()) UU.reset()
      }
      onVisibleFrame(UU) {
        const uU = performance.now();
        for (const {
            command: aU,
            action: gU
          }
          of la) {
          const FU = (0, AU.k)(gU),
            tU = this.commandRepeats.get(aU);
          if ((tU ? tU.update(UU.isHeld(FU), uU) : UU.wasPressed(FU)) && (this.editor.runCommand(aU), !this.host.getState().visible)) return
        }
        if (UU.wasPressed((0, AU.k)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
        const FU = this.readNavDirection(UU);
        this.lastDirection = FU;
        const tU = this.navRepeat.update(FU, uU);
        tU && this.navigate(tU)
      }
      onHiddenFrame(UU, uU) {
        var FU;
        if (UU.wasPressed((0, AU.k)("keyboardClose"))) return void eg(uU);
        const tU = (0, AU.k)("keyboardType");
        if (UU.wasPressed(tU)) return oU.b.consumeButton(tU), void this.host.open(uU);
        const aU = this.readNavDirection(UU),
          gU = null !== aU && aU !== this.lastDirection;
        if (this.lastDirection = aU, !gU || (0, yF.j)(uU)) return;
        const pU = (null === (FU = ot()) || void 0 === FU ? void 0 : FU.root.contains(uU)) || null !== uU.closest(".EntireInventoryWrapper");
        eg(uU), pU && oU.b.handOffHeldInput()
      }
      navigate(UU) {
        const uU = this.host.getState();
        if ("Up" === UU && 0 === uU.focus.row && "chat" === uU.kind) return (0, yF.d)().stepHistory(), void this.host.setState({
          ...uU
        });
        const FU = ((UU, uU, FU, tU) => {
          if ("Left" === FU || "Right" === FU) {
            const tU = UU[uU.row].length,
              aU = (uU.col + ("Right" === FU ? 1 : -1) + tU) % tU,
              gU = {
                row: uU.row,
                col: aU
              };
            return {
              pos: gU,
              preferredX: ag(UU, gU)
            }
          }
          const aU = (uU.row + ("Down" === FU ? 1 : -1) + UU.length) % UU.length;
          return {
            pos: {
              row: aU,
              col: gg(UU, aU, tU)
            },
            preferredX: tU
          }
        })(xg(uU), uU.focus, UU, uU.preferredX);
        this.host.setState({
          ...uU,
          focus: FU.pos,
          preferredX: FU.preferredX
        })
      }
      readNavDirection(UU) {
        for (const uU of xU.H)
          if (UU.isHeld(uU)) return uU;
        return (0, xU.pb)((0, xU.n)(UU.leftStick, (0, WU.i)().moveDeadzone))
      }
    }
    const sg = ["Up", "Down", "Left", "Right"],
      Gg = new Set(["CapsLock", "Control", "Fn", "FnLock", "Hyper", "NumLock", "ScrollLock", "Shift", "Super"]);
    const Pg = new class {
      constructor() {
        this.state = Wg, this.listeners = new Set, this.ownedField = null, this.pendingChatInput = null, this.pendingChatTimeout = 0, this.savedInputMode = null, this.editor = new bg(this), this.padInput = new ig(this, this.editor)
      }
      getState() {
        return this.state
      }
      setState(UU) {
        const uU = UU.visible !== this.state.visible;
        this.state = UU;
        for (const FU of this.listeners) FU();
        uU && dU.h.ao(qg.d, UU.visible)
      }
      subscribe(UU) {
        return this.listeners.add(UU), () => {
          this.listeners.delete(UU)
        }
      }
      install() {
        const UU = oU.b.register({
            name: "keyboard",
            isActive: () => this.state.visible || (0, HU.g)(document.activeElement),
            onFrame: UU => {
              this.onFrame(UU)
            },
            onDeactivate: () => {
              this.padInput.reset()
            },
            wakePressActs: UU => sg.includes(UU) || !this.state.visible && UU === (0, AU.k)("keyboardType")
          }),
          uU = UU => {
            const uU = UU.target;
            (0, HU.g)(uU) && (uU === this.pendingChatInput || (0, KU.j)() ? this.open(uU) : this.state.visible && uU !== this.state.target && (this.ownedField = null, this.hide()))
          },
          FU = () => {
            setTimeout((() => {
              this.releaseLostField()
            }), 0)
          },
          tU = UU => {
            UU.isTrusted && this.state.visible && (UU => !UU.repeat && !Gg.has(UU.key) && !(0, Ag.d)(UU.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(UU.key))(UU) && this.hide()
          },
          aU = () => {
            this.state.visible && this.setState({
              ...this.state,
              ...Lg(this.state.target)
            })
          };
        document.addEventListener("focusin", uU, !0), document.addEventListener("focusout", FU, !0), window.addEventListener("keydown", tU, !0), window.addEventListener("resize", aU);
        const gU = dU.h.subscribe(Sa.d, (() => {
            this.openChat()
          })),
          pU = dU.h.subscribe(qg.h, (UU => {
            this.openForField(UU)
          }));
        return () => {
          UU(), document.removeEventListener("focusin", uU, !0), document.removeEventListener("focusout", FU, !0), window.removeEventListener("keydown", tU, !0), window.removeEventListener("resize", aU), dU.h.unsubscribe(gU), dU.h.unsubscribe(pU), this.clearPendingChat(), this.hide(), this.ownedField = null
        }
      }
      openChat() {
        const UU = (0, yF.d)();
        UU ? document.activeElement !== UU.input ? (this.clearPendingChat(), this.pendingChatInput = UU.input, this.pendingChatTimeout = window.setTimeout((() => {
          this.pendingChatInput = null
        }), 250), UU.open()) : this.open(UU.input) : console.warn("controllerOpenChat with no chat mounted")
      }
      openForField(UU) {
        (0, HU.g)(UU) ? (document.activeElement !== UU && UU.focus(), document.activeElement === UU && this.open(UU)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", UU)
      }
      open(UU) {
        var uU;
        if (this.clearPendingChat(), this.ownedField = UU, this.state.visible && this.state.target === UU) return;
        this.restoreInputMode(), (0, HU.l)(UU), this.savedInputMode = UU.getAttribute("inputmode"), UU.setAttribute("inputmode", "none");
        const FU = {
          ...Wg,
          visible: !0,
          target: UU,
          kind: (0, yF.j)(UU) ? "chat" : null !== (uU = (0, yF.f)(UU).kind) && void 0 !== uU ? uU : null,
          accentsFirst: (tU = qa.h.get().getCurrentLanguageCode(), Da.has(tU)),
          ...Lg(UU)
        };
        var tU;
        const aU = xg(FU),
          gU = ((UU, uU) => {
            for (let FU = 0; FU < UU.length; FU++) {
              const tU = UU[FU].findIndex((UU => "char" === UU.type && UU.char === uU));
              if (-1 !== tU) return {
                row: FU,
                col: tU
              }
            }
            return null
          })(aU, "q");
        this.padInput.reset(), this.setState({
          ...FU,
          focus: gU,
          preferredX: ag(aU, gU)
        })
      }
      hide() {
        this.state.visible && (this.restoreInputMode(), this.padInput.reset(), this.setState(Wg))
      }
      onFrame(UU) {
        if (this.releaseLostField()) return;
        const uU = document.activeElement;
        this.state.visible ? this.padInput.onVisibleFrame(UU) : (0, HU.g)(uU) && this.padInput.onHiddenFrame(UU, uU)
      }
      releaseLostField() {
        const UU = this.ownedField;
        return !(null === UU || UU.isConnected && document.activeElement === UU) && (this.ownedField = null, this.hide(), !0)
      }
      clearPendingChat() {
        window.clearTimeout(this.pendingChatTimeout), this.pendingChatInput = null
      }
      restoreInputMode() {
        const {
          target: UU
        } = this.state;
        UU && (null === this.savedInputMode ? UU.removeAttribute("inputmode") : UU.setAttribute("inputmode", this.savedInputMode), this.savedInputMode = null)
      }
    };
    var hg = FU(10792),
      Eg = FU(4369);
    const yg = new Map(la.map((UU => {
        let {
          command: uU,
          action: FU
        } = UU;
        return [uU, FU]
      }))),
      cg = {
        letters: "ABC",
        accents: "\xe0\xe9",
        symbols: "&123"
      },
      zg = {
        chat: "controller:keyboardTargetChat",
        sign: "controller:keyboardTargetSign",
        nameTag: "controller:keyboardTargetNameTag",
        book: "controller:keyboardTargetBook",
        vd: "controller:keyboardTargetBookTitle"
      },
      Jg = UU => {
        const uU = (() => {
          const [, UU] = (0, rU.useReducer)((UU => UU + 1), 0);
          return UU
        })();
        (0, rU.useEffect)((() => {
          if (!UU) return;
          const FU = ["input", "select", "selectionchange", "keyup", "pointerup"];
          for (const aU of FU) UU.addEventListener(aU, uU);
          document.addEventListener("selectionchange", uU);
          const tU = new MutationObserver(uU);
          return tU.observe(UU, {
            attributeFilter: ["placeholder"]
          }), () => {
            tU.disconnect();
            for (const tU of FU) UU.removeEventListener(tU, uU);
            document.removeEventListener("selectionchange", uU)
          }
        }), [UU, uU])
      },
      Sg = UU => {
        UU.preventDefault()
      },
      Zg = UU => {
        "mouse" !== UU.pointerType && UU.preventDefault()
      },
      jg = () => {
        var UU;
        const {
          t: uU
        } = (0, aU.C)(), FU = (() => {
          const [UU, uU] = (0, rU.useState)(Pg.getState());
          return (0, rU.useEffect)((() => Pg.subscribe((() => {
            uU(Pg.getState())
          }))), []), UU
        })(), tU = (0, KU.w)(), gU = (0, rU.useRef)(null);
        (0, WU.q)(), (0, KU.z)(), (0, rU.useEffect)((() => {
          const UU = Pg.install(),
            uU = null;
          return () => {
            UU(), null === uU || void 0 === uU || uU()
          }
        }), []);
        const pU = (0, hg.r)(),
          nU = FU.visible && "chat" === FU.kind ? FU.target : null;
        Jg(nU);
        const NU = null !== (UU = null === nU || void 0 === nU ? void 0 : nU.value) && void 0 !== UU ? UU : "",
          dU = (0, og.c)(NU, NU.startsWith("/") ? (0, Eg.c)() : [], og.d.length),
          oU = NU.startsWith("/"),
          xU = oU ? og.d.map(((UU, uU) => {
            var FU;
            return null !== (FU = dU[uU]) && void 0 !== FU ? FU : ""
          })) : pU;
        if ((0, rU.useEffect)((() => {
            Pg.editor.setPhraseRow(xU, oU)
          })), (0, rU.useEffect)((() => {
            const UU = gU.current;
            if (UU) return UU.addEventListener("touchstart", Sg, {
              passive: !1
            }), () => {
              UU.removeEventListener("touchstart", Sg)
            }
          }), [FU.visible]), !FU.visible) return null;
        const LU = xg(FU),
          eU = tg(LU),
          bU = UU => "char" === UU.type ? dg(UU.char, FU.page, FU.shift) : "phrase" === UU.type ? xU[UU.phraseIndex] : (UU => {
            switch (UU) {
              case "backspace":
                return "\u232b";
              case "shift":
                return "caps" === FU.shift ? "\u21ea" : "\u21e7";
              case "page":
              case "otherPage":
                return cg[Ug(FU.page, FU.accentsFirst)[UU]];
              case "space":
                return uU("controller:keyboardSpace");
              case "caretLeft":
                return "\u2190";
              case "caretRight":
                return "\u2192";
              case "newline":
                return "\u21b5";
              case "submit":
                return uU("chat" === FU.kind ? "controller:keyboardSend" : "controller:keyboardDone");
              case "close":
                return "\u2715";
              case "channel":
                return "\u21c4"
            }
          })(UU.command),
          qU = UU => {
            Pg.editor.pressKey(UU)
          };
        return (0, BU.jsxs)("div", {
          ref: gU,
          className: kU()(yF.o, "top" === FU.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
            PadKeyboardMultiline: FU.target instanceof HTMLTextAreaElement
          }),
          style: {
            "--pad-keyboard-rows": LU.length,
            "--pad-keyboard-height": `${FU.maxHeightPx}px`
          },
          onPointerDown: Zg,
          onMouseDown: Sg,
          children: [(0, BU.jsx)(Qg, {
            target: FU.target,
            label: FU.kind ? uU(zg[FU.kind]) : FU.target.placeholder || uU("controller:keyboardTargetText")
          }), (0, BU.jsx)("div", {
            className: "PadKeyboardRows",
            children: LU.map(((UU, uU) => (0, BU.jsx)("div", {
              className: kU()("PadKeyboardRow", {
                PadKeyboardPhraseRow: "phrase" === UU[0].type
              }),
              children: UU.map(((UU, aU) => {
                const gU = tU && FU.focus.row === uU && FU.focus.col === aU,
                  pU = "command" === UU.type ? yg.get(UU.command) : void 0;
                return (0, BU.jsx)("div", {
                  className: "PadKeyboardKeySlot",
                  style: {
                    width: UU.width / eU * 100 + "%"
                  },
                  children: (0, BU.jsxs)("div", {
                    className: kU()("PadKeyboardKey", {
                      PadKeyboardKeyFocused: gU,
                      PadKeyboardKeyCommand: "command" === UU.type,
                      PadKeyboardKeyPhrase: "phrase" === UU.type,
                      PadKeyboardKeyActive: "command" === UU.type && "shift" === UU.command && "off" !== FU.shift,
                      PadKeyboardKeySubmit: "command" === UU.type && "submit" === UU.command
                    }),
                    role: "button",
                    onClick: () => {
                      qU({
                        row: uU,
                        col: aU
                      })
                    },
                    onTouchEnd: UU => {
                      var FU, tU;
                      UU.preventDefault(), FU = UU.changedTouches[0], tU = UU.currentTarget.getBoundingClientRect(), FU && FU.clientX >= tU.left && FU.clientX <= tU.right && FU.clientY >= tU.top && FU.clientY <= tU.bottom && qU({
                        row: uU,
                        col: aU
                      })
                    },
                    children: [(0, BU.jsx)("span", {
                      className: "PadKeyboardKeyLabel",
                      children: bU(UU)
                    }), tU && pU && (0, BU.jsx)(Ga, {
                      className: "PadKeyboardKeyGlyph",
                      glyph: (0, AU.k)(pU)
                    })]
                  })
                }, aU)
              }))
            }, uU)))
          })]
        })
      },
      Qg = UU => {
        let {
          target: uU,
          label: FU
        } = UU;
        Jg(uU);
        const tU = (0, rU.useRef)(null),
          aU = (0, rU.useRef)(null),
          gU = uU instanceof HTMLTextAreaElement;
        (0, rU.useLayoutEffect)((() => {
          const UU = tU.current,
            uU = aU.current;
          gU ? UU.scrollTop = uU.offsetTop - UU.clientHeight / 2 : UU.scrollLeft = uU.offsetLeft - UU.clientWidth / 2
        }));
        const {
          value: pU,
          start: nU,
          end: NU
        } = (0, HU.p)(uU), dU = "password" === uU.type ? "\u2022".repeat(pU.length) : pU;
        return (0, BU.jsxs)("div", {
          className: "PadKeyboardPreview",
          children: [(0, BU.jsx)("div", {
            className: "PadKeyboardPreviewLabel SmallTextBold",
            children: FU
          }), (0, BU.jsxs)("div", {
            ref: tU,
            className: kU()("PadKeyboardPreviewText", {
              PadKeyboardPreviewMultiline: gU
            }),
            children: [(0, BU.jsx)("span", {
              children: dU.slice(0, nU)
            }), (0, BU.jsx)("span", {
              ref: aU,
              className: "PadKeyboardCaret"
            }), nU !== NU && (0, BU.jsx)("span", {
              className: "PadKeyboardPreviewSelection",
              children: dU.slice(nU, NU)
            }), (0, BU.jsx)("span", {
              children: dU.slice(NU)
            }), 0 === dU.length && uU.placeholder && uU.placeholder !== FU && (0, BU.jsx)("span", {
              className: "PadKeyboardPreviewPlaceholder",
              children: uU.placeholder
            })]
          })]
        })
      };
    var rg = FU(1727),
      Ig = FU(5429);
    const kg = function() {
        for (var UU = arguments.length, uU = new Array(UU), FU = 0; FU < UU; FU++) uU[FU] = arguments[FU];
        return uU.map(AU.k)
      },
      Bg = (UU, uU) => {
        const FU = lF(UU);
        return FU ? [{
          glyphs: [FU],
          labelKey: uU
        }] : []
      },
      Mg = [".BottomMiddleElements", ".BottomLeftElements > *", ".BottomRightElements > *", ".MiddleTextBottom .MiddleText"],
      Xg = "--pad-hint-bar-clearance",
      Rg = "[data-pad-hint-bar-avoid]",
      fg = UU => {
        const uU = [];
        for (const FU of UU)(0, VU.n)(FU) && uU.push(FU.getBoundingClientRect());
        return uU
      },
      lg = UU => {
        if (!UU) return null;
        const uU = ot(),
          FU = uU ? fg(((UU, uU) => {
            const FU = UU.closest(Rg);
            return FU ? [FU] : ("popup" === uU ? document : UU).querySelectorAll(Rg)
          })(uU.root, uU.layer.kind)) : [],
          tU = !uU || uU.root.hasAttribute("data-pad-shows-hud");
        if (((0, Ig.g)(null === uU || void 0 === uU ? void 0 : uU.layer.kind, (0, Ig.j)()) || tU) && FU.push(...fg(document.querySelectorAll(Mg.join(",")))), 0 === FU.length) return null;
        const {
          width: aU,
          height: gU
        } = UU.getBoundingClientRect(), pU = window.innerHeight - 8, nU = (0, Ig.o)(pU, {
          width: aU,
          height: gU
        }, window.innerWidth / 2, FU, 8);
        return nU === pU ? null : Math.round(window.innerHeight - nU)
      },
      Og = UU => {
        const uU = document.documentElement.style,
          FU = UU ? `${Math.round(window.innerHeight-UU.getBoundingClientRect().top)}px` : "";
        uU.getPropertyValue(Xg) !== FU && (FU ? uU.setProperty(Xg, FU) : uU.removeProperty(Xg))
      },
      Tg = () => {
        const {
          t: UU
        } = (0, aU.C)(), {
          hideButtonHints: uU
        } = (0, WU.q)(), FU = (0, KU.w)(), [tU, gU] = (0, rU.useState)(!1), [pU, dU] = (0, rU.useState)([]), [LU, eU] = (0, rU.useState)(null), bU = (0, rU.useRef)(null), qU = (0, rU.useRef)(null);
        (0, ba.d)(qg.d, (UU => {
          gU(UU)
        })), (0, ba.d)(Ig.n, (() => {
          var UU;
          null === (UU = qU.current) || void 0 === UU || UU.call(qU)
        }));
        const CU = FU && !uU && !tU;
        return (0, rU.useEffect)((() => {
          if (!CU) return;
          let UU = null;
          const uU = () => {
            const uU = (() => {
                var UU;
                const uU = oU.b.getActiveConsumerName(),
                  FU = (0, Ig.e)();
                if (FU) {
                  const UU = (0, AU.k)(FU),
                    uU = "emoteWheel" === FU && "wheel" === (0, WU.i)().emoteButton || !(0, xU.O)(oU.b.getLastFrame().values, UU) ? {
                      glyphs: kg("menuConfirm"),
                      labelKey: "controller:menusSelect"
                    } : {
                      glyphs: [UU],
                      labelKey: "controller:wheelReleaseToPick"
                    };
                  return [{
                    glyphs: [(0, AU.w)(UU)],
                    labelKey: "controller:wheelChoose"
                  }, uU, {
                    glyphs: kg("menuBack"),
                    labelKey: "controller:wheelClose"
                  }]
                }
                const tU = ot();
                if (!tU || "focus" !== uU && "cursor" !== uU) return (0, Ig.b)(AU.k);
                const aU = [],
                  gU = {
                    glyphs: kg("menuBack"),
                    labelKey: "controller:menusBack"
                  },
                  pU = (0, lU.B)(tU.root),
                  nU = pU ? !(0, VU.s)(pU) : Boolean(tU.layer.close),
                  dU = !pU && tU.layer.closeLabelKey ? tU.layer.closeLabelKey : gU.labelKey,
                  KU = nU ? [{
                    ...gU,
                    labelKey: dU
                  }] : [],
                  LU = JF(tU.layer.kind) ? [{
                    glyphs: kg("chat"),
                    labelKey: "controller:menusQuickChat"
                  }] : [];
                if ("cursor" === uU) return aU.push({
                  glyphs: kg("menuConfirm"),
                  labelKey: "controller:menusClick"
                }), aU.push({
                  glyphs: kg("menuSecondary"),
                  labelKey: "controller:menusRightClick"
                }), aU.push(...KU), aU.push(...LU), aU.push({
                  glyphs: ["RightStick"],
                  labelKey: "controller:menusScroll"
                }), Et() && aU.push({
                  glyphs: kg("menuToggleCursor"),
                  labelKey: "controller:menusFocusMode"
                }), aU;
                const eU = Ua.getFocused();
                eU && (0, St.d)(eU) ? aU.push({
                  glyphs: ["Left", "Right"],
                  labelKey: "controller:menusAdjust"
                }) : eU && (0, lU.H)(eU) ? aU.push({
                  glyphs: [],
                  labelKey: "controller:menusUseMouse"
                }) : aU.push({
                  glyphs: kg("menuConfirm"),
                  labelKey: "controller:menusSelect"
                });
                const bU = eU ? null === (UU = WF(eU)) || void 0 === UU ? void 0 : UU.dataset.padSecondary : void 0;
                bU && aU.push({
                  glyphs: kg("menuSecondary"),
                  labelKey: bU
                }), aU.push(...null !== eU && void 0 !== eU && eU.closest("[data-pad-friends-column]") ? [gU] : KU), aU.push(...LU);
                const qU = "home" === tU.layer.kind;
                HF(tU.root) || !rF(tU.root) && !mF(tU) ? qU && aU.push({
                  glyphs: kg("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusRows"
                }) : aU.push({
                  glyphs: kg("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusTabs"
                }), qU && (aU.push(...Bg("inventory", "controller:menusFriends")), bU || aU.push({
                  glyphs: kg("menuSecondary"),
                  labelKey: "controller:menusSearch"
                }), aU.push(...Bg("pause", "controller:menusSettings")), aU.push(...Bg("leaderboard", "controller:menusNotifications")));
                const CU = NU.d.get("openEverythingMenuName");
                return "inGame" === NU.d.get("gameState") && "popup" !== tU.layer.kind && null !== CU && ((0, NF.j)(CU) ? aU.push(...Bg("leaderboard", "controller:menusClose")) : CU !== nF.q.LOBBY_LEADERBOARD && aU.push(...Bg("leaderboard", "controller:menusLobby"))), aU.push({
                  glyphs: kg("menuToggleCursor"),
                  labelKey: "controller:menusCursorMode"
                }), aU
              })(),
              FU = lg(bU.current),
              tU = ((UU, uU) => `${UU.map((UU=>`${UU.glyphs.join("+")}:${UU.labelKey}`)).join("|")}@${uU}`)(uU, FU);
            tU !== UU && (UU = tU, (0, nU.unstable_batchedUpdates)((() => {
              dU(uU), eU(FU)
            }))), Og(bU.current)
          };
          uU(), qU.current = uU;
          const FU = requestAnimationFrame(uU),
            tU = setInterval(uU, 150);
          return () => {
            qU.current = null, cancelAnimationFrame(FU), clearInterval(tU), Og(null)
          }
        }), [CU]), (0, rU.useLayoutEffect)((() => {
          if (!CU) return;
          if (0 === pU.length) return void Og(null);
          const UU = lg(bU.current);
          UU === LU ? Og(bU.current) : eU(UU)
        }), [CU, pU, LU]), CU && 0 !== pU.length ? (0, BU.jsx)("div", {
          ref: bU,
          className: "PadButtonHintBar SmallTextBold",
          style: null === LU ? void 0 : {
            bottom: LU
          },
          "aria-hidden": !0,
          children: pU.map((uU => (0, BU.jsxs)("div", {
            className: "PadButtonHint",
            children: [uU.glyphs.map((UU => (0, BU.jsx)(Ga, {
              glyph: UU,
              className: "PadButtonHintGlyph"
            }, UU))), (0, BU.jsx)("span", {
              children: UU(uU.labelKey)
            })]
          }, uU.labelKey)))
        }) : null
      };
    var Hg = FU(2163);
    const mg = [VU.c, "label", "[data-pad-slider]"].join(","),
      wg = "data-pad-cursor-probe",
      Yg = UU => {
        var uU;
        const FU = (UU => {
          const uU = [];
          for (let tU = UU; tU && tU !== document.body && tU !== document.documentElement && (uU.push(tU), !(uU.length > 8)); tU = tU.parentElement);
          const FU = document.documentElement.classList.contains(KU.q) ? uU[uU.length - 1] : void 0;
          null === FU || void 0 === FU || FU.setAttribute(wg, "");
          try {
            return uU.map((UU => ({
              element: UU,
              cursor: getComputedStyle(UU).cursor
            })))
          } finally {
            null === FU || void 0 === FU || FU.removeAttribute(wg)
          }
        })(UU);
        if ("pointer" !== (null === (uU = FU[0]) || void 0 === uU ? void 0 : uU.cursor)) return null;
        let tU = 0;
        for (; tU + 1 < FU.length && "pointer" === FU[tU + 1].cursor;) tU++;
        return FU[tU].element
      },
      Vg = (UU, uU, FU, tU) => {
        const aU = tU.root.contains(UU) ? tU.root : null;
        for (let gU = UU; gU && gU !== document.body && gU !== document.documentElement; gU = gU.parentElement) {
          if (gU instanceof HTMLElement && EU(gU, uU) && SU(gU, uU, FU)) return gU;
          if (gU === aU) break
        }
        return "home" === tU.layer.kind || "gamePage" === tU.layer.kind ? ((UU, uU) => {
          const FU = document.scrollingElement;
          return FU instanceof HTMLElement && ![document.documentElement, document.body].some((uU => {
            const FU = getComputedStyle(uU),
              tU = "y" === UU ? FU.overflowY : FU.overflowX;
            return "hidden" === tU || "clip" === tU
          })) && SU(FU, UU, uU) ? FU : null
        })(uU, FU) : null
      };
    const Dg = new class {
        constructor() {
          this.state = {
            x: 0,
            y: 0,
            speedRamp: 0
          }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this.confirmRepeat = (0, LU.b)(xU.y), this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.layerRoot = null, this.layerOrder = 0, this.layerPoints = new WeakMap, this.page = null, this.pendingPageStart = null
        }
        install() {
          const UU = oU.b.register({
              name: "cursor",
              isActive: () => "cursor" === yt(),
              onFrame: UU => {
                this.onFrame(UU)
              },
              onDeactivate: () => {
                this.deactivate()
              },
              wakePressActs: UU => (0, oU.f)(UU) || UU === (0, AU.k)("menuConfirm") && (0, lU.L)((0, KU.e)())
            }),
            uU = (0, Ft.k)((UU => {
              const uU = UU.getRoot();
              uU && this.layerPoints.delete(uU), uU === this.layerRoot && (this.layerRoot = null)
            })),
            FU = dU.h.subscribe("appManagerUpdated|activeInputDevice", (UU => {
              "gamepad" !== UU && this.active && !this.hidden && this.hide()
            }));
          return () => {
            UU(), uU(), dU.h.unsubscribe(FU), this.deactivate()
          }
        }
        getHighlighted() {
          return this.isVisible() ? this.interactive : null
        }
        isVisible() {
          return this.active && !this.hidden && (0, KU.j)()
        }
        getPoint() {
          return {
            x: this.state.x,
            y: this.state.y
          }
        }
        hide() {
          this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.ao()
        }
        activate(UU) {
          this.active = !0, this.hidden = !1;
          const uU = Gt();
          !uU || uU.root && uU.root !== UU.root ? this.jumpTo(this.hasPosition ? this.getPoint() : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          }) : (this.setLayer(UU), this.jumpTo(uU.point))
        }
        jumpTo(UU) {
          this.state = {
            x: UU.x,
            y: UU.y,
            speedRamp: 0
          }, this.hasPosition = !0, this.lastHitTestMs = -1 / 0
        }
        deactivate() {
          this.active && (this.active = !1, this.page = null, this.pendingPageStart = null, this.cancelPress(), this.clearHover(), this.draggedSlider = null, this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.ao())
        }
        onFrame(UU) {
          const uU = ot();
          if (!uU) return;
          if (this.active || this.activate(uU), this.followPage(uU)) return;
          this.followLayer(uU);
          const FU = UU.wokeDevice ? (0, KU.e)() : null;
          if (FU && this.jumpTo(FU), !(0, KU.j)()) return void this.hide();
          const tU = (0, AU.k)("menuToggleCursor");
          if (UU.wasPressed(tU)) return oU.b.consumeButton(tU), void st(this.getHandoff(null));
          if (this.handBackToFocus(UU)) return;
          const aU = (0, AU.k)("menuConfirm"),
            gU = (0, AU.k)("menuSecondary");
          if (UU.wasPressed((0, AU.k)("menuBack"))) return (0, lU.m)(uU.root) || (0, lU.h)(uU.root) || Wt(), void this.ao();
          if (VF(null, UU, uU)) return UU.wasReleased(aU) && this.press && (this.updateHit(!1), this.updateConfirm(UU, aU)), void this.ao();
          if (document.pointerLockElement) return void this.hide();
          const pU = ct() ? {
              x: 0,
              y: 0
            } : (UU => {
              const uU = (UU, uU) => (UU ? 1 : 0) - (uU ? 1 : 0);
              return {
                x: uU(UU.isHeld("Right"), UU.isHeld("Left")),
                y: uU(UU.isHeld("Down"), UU.isHeld("Up"))
              }
            })(UU),
            nU = (0, WU.i)().moveDeadzone,
            NU = ((UU, uU) => {
              const FU = (0, xU.n)(UU, vU(uU));
              return Math.hypot(FU.x, FU.y)
            })(UU.leftStick, nU) > 0 || 0 !== pU.x || 0 !== pU.y;
          if (this.hidden) {
            const uU = UU.wasPressed(aU),
              FU = UU.wasPressed(gU);
            if (!NU && !GU(UU.rightStick) && !uU && !FU && !UU.wokeDevice) return void this.ao();
            if (this.hidden = !1, this.updateHit(!1), uU || FU) return uU && (this.press = {
              kind: "ignored"
            }, UU.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.ao()
          }
          this.movePendingPageStart(NU);
          const dU = this.getPoint();
          this.state = sU(this.state, {
            stick: UU.leftStick,
            moveDeadzone: nU,
            dpad: pU,
            dtMs: UU.dtMs,
            cursorSpeedPercent: (0, WU.i)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: this.getAssistContext()
          });
          const LU = this.state.x !== dU.x || this.state.y !== dU.y,
            eU = [aU, gU].some((uU => UU.wasPressed(uU) || UU.wasReleased(uU)));
          (LU || eU || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(LU), this.updateConfirm(UU, aU), this.updateSecondary(UU, gU), this.updateScroll(UU, uU), this.ao()
        }
        followPage(UU) {
          const uU = "home" === UU.layer.kind || "gamePage" === UU.layer.kind,
            FU = this.page;
          if (this.page = uU ? {
              key: (0, Ft.r)(UU.layer),
              root: UU.root
            } : null, !this.page || !FU || FU.root !== UU.root || FU.key === this.page.key) return !1;
          if (this.cancelPress(), this.secondaryArmed = !1, this.setLayer(UU), "hybrid" === it()) return qt = null, et = null, Ct.lock(), !0;
          const {
            key: tU
          } = this.page;
          return this.pendingPageStart = {
            root: UU.root,
            key: tU,
            returning: Ua.notePageEnteredByCursor(tU),
            enteredAtMs: performance.now()
          }, !1
        }
        movePendingPageStart(UU) {
          const uU = this.pendingPageStart;
          if (!uU) return;
          if (UU || uU.root !== this.layerRoot) return void(this.pendingPageStart = null);
          const FU = uU.returning ? Ua.recallStop(uU.root, uU.key) : null;
          if (!FU && uU.returning && performance.now() - uU.enteredAtMs < 1e3) return;
          const tU = null !== FU && void 0 !== FU ? FU : Ua.pickInitial(uU.root, {
            includeDisabled: !0,
            waitForContent: !0,
            enteredAtMs: uU.enteredAtMs
          });
          tU && (this.pendingPageStart = null, this.jumpTo((0, lU.D)(tU)))
        }
        setLayer(UU) {
          this.layerRoot = UU.root, this.layerOrder = UU.order
        }
        followLayer(UU) {
          var uU;
          if (UU.root === this.layerRoot) return;
          null !== (uU = this.layerRoot) && void 0 !== uU && uU.isConnected && this.layerPoints.set(this.layerRoot, this.getPoint()), this.cancelPress(), this.draggedSlider = null, this.secondaryArmed = !1;
          const FU = this.layerPoints.get(UU.root),
            tU = FU && UU.order <= this.layerOrder ? FU : Ua.getLayerStartPoint(UU.root);
          this.setLayer(UU), this.jumpTo(tU)
        }
        getHandoff(UU) {
          var uU;
          return {
            point: this.getPoint(),
            element: null !== (uU = this.interactive) && void 0 !== uU ? uU : this.findDraggedSliderNearby(),
            direction: UU
          }
        }
        findDraggedSliderNearby() {
          const UU = this.draggedSlider;
          if (null === UU || void 0 === UU || !UU.isConnected) return null;
          const uU = UU.getBoundingClientRect(),
            {
              y: FU
            } = this.getPoint();
          return FU >= uU.top - 40 && FU <= uU.bottom + 40 ? UU : null
        }
        handBackToFocus(UU) {
          if (!ct()) return !1;
          const uU = xU.H.find((uU => UU.wasPressed(uU)));
          return !!uU && (FU = this.getHandoff(uU), qt = xt(FU), et = null, Ct.lock(), oU.b.handOffHeldInput(), !0);
          var FU
        }
        getAssistContext() {
          const UU = this.interactive;
          if (null === UU || void 0 === UU || !UU.isConnected) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const uU = UU.getBoundingClientRect();
          if (uU.width > .4 * window.innerWidth || uU.height > .4 * window.innerHeight) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const FU = (0, WU.i)().cursorMagnetism && !(0, Hg.e)(UU) && !UU.closest("[data-pad-slider]"),
            tU = this.magnet && this.magnet !== UU && this.magnet.isConnected ? this.magnet.getBoundingClientRect() : uU;
          return {
            overInteractive: !0,
            magnetTarget: FU ? {
              x: tU.left + tU.width / 2,
              y: tU.top + tU.height / 2
            } : null
          }
        }
        updateHit(UU) {
          this.lastHitTestMs = performance.now();
          const uU = this.getPoint(),
            FU = document.elementFromPoint(uU.x, uU.y),
            tU = FU && !(0, bU.o)(FU) && (UU => {
              var uU;
              const FU = ot();
              return !(FU && !FU.root.contains(UU) && !UU.closest(".tooltip-container")) || !(null !== (uU = document.getElementById("root")) && void 0 !== uU && uU.contains(UU))
            })(FU) ? FU : null;
          if (tU !== this.hit) return (0, lU.s)(this.hit, tU, uU), this.hit = tU, void this.setInteractive(tU ? (UU => {
            const uU = UU.closest(mg);
            if (uU) {
              var FU, tU;
              const UU = null !== (FU = null === (tU = uU.parentElement) || void 0 === tU ? void 0 : tU.closest("[data-pad-focusable]")) && void 0 !== FU ? FU : uU;
              return (0, VU.s)(UU) ? {
                element: null,
                magnet: null
              } : {
                element: UU,
                magnet: uU
              }
            }
            const aU = Yg(UU);
            return {
              element: aU,
              magnet: aU
            }
          })(tU) : {
            element: null,
            magnet: null
          });
          UU && tU && (0, lU.s)(tU, tU, uU)
        }
        setInteractive(UU) {
          let {
            element: uU,
            magnet: FU
          } = UU;
          this.interactive = uU, this.magnet = FU
        }
        clearHover() {
          this.hit && (0, lU.s)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
            element: null,
            magnet: null
          })
        }
        beginPress() {
          const UU = this.hit;
          if (!UU || (0, lU.H)(UU)) return {
            kind: "ignored"
          };
          const uU = (0, St.d)(UU),
            FU = UU.closest("[data-pad-slider]");
          return uU && FU ? {
            kind: "slider",
            slider: FU,
            adjuster: uU
          } : ((0, lU.t)(UU, this.getPoint()), {
            kind: "pointer",
            target: UU
          })
        }
        applySliderFraction(UU) {
          var uU;
          const FU = UU.slider.getBoundingClientRect(),
            tU = FU.height > FU.width,
            aU = null === (uU = UU.slider.querySelector("[data-pad-slider-handle]")) || void 0 === uU ? void 0 : uU.getBoundingClientRect(),
            gU = aU ? tU ? aU.height : aU.width : 0,
            pU = (tU ? FU.height : FU.width) - gU;
          if (pU <= 0) return;
          const nU = tU ? FU.bottom - gU / 2 - this.state.y : this.state.x - FU.left - gU / 2;
          UU.adjuster.setFraction(Math.max(0, Math.min(1, nU / pU)))
        }
        updateConfirm(UU, uU) {
          UU.wasPressed(uU) && (this.press = UU.wokeDevice ? {
            kind: "ignored"
          } : this.beginPress(), this.draggedSlider = "slider" === this.press.kind ? this.press.slider : null, this.beginRepeat());
          const FU = this.press;
          if (!FU) return;
          if (UU.isHeld(uU)) return "slider" === FU.kind && this.applySliderFraction(FU), void this.updateRepeat();
          this.press = null;
          const tU = this.repeated;
          if (this.endRepeat(), !UU.wasReleased(uU)) return void this.endPressWithoutClick(FU);
          const aU = this.getPoint(),
            gU = this.hit;
          if ("slider" === FU.kind && FU.adjuster.endDrag(), "pointer" === FU.kind) {
            const UU = null !== gU && void 0 !== gU ? gU : FU.target.isConnected ? FU.target : null;
            UU && (0, lU.x)(UU, aU);
            const uU = gU && FU.target.isConnected && !tU ? ((UU, uU) => {
              for (let FU = UU; FU; FU = FU.parentElement)
                if (FU.contains(uU)) return FU;
              return null
            })(FU.target, gU) : null;
            uU && (Ua.noteCursorActivation(uU), (0, bU.f)(uU, new MouseEvent("click", (0, lU.R)(aU, 0, 0))), (0, lU.i)(uU), (0, lU.O)(uU) && (0, lU.M)(uU))
          }
        }
        beginRepeat() {
          var UU, uU, FU;
          const tU = null !== (UU = null === (uU = this.hit) || void 0 === uU ? void 0 : uU.closest("[data-pad-repeat]")) && void 0 !== UU ? UU : null;
          this.repeatStop = tU, this.repeatKey = null !== (FU = null === tU || void 0 === tU ? void 0 : tU.getAttribute("data-pad-repeat")) && void 0 !== FU ? FU : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
        }
        updateRepeat() {
          const UU = this.repeatStop;
          if (!UU) return;
          const uU = this.hit;
          UU.isConnected && !(0, VU.s)(UU) && UU.getAttribute("data-pad-repeat") === this.repeatKey && uU && UU.contains(uU) ? UU.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, Ua.noteCursorActivation(UU), (0, bU.f)(UU, new MouseEvent("click", (0, lU.R)(this.getPoint(), 0, 0)))) : this.repeatStop = null
        }
        endRepeat() {
          this.repeatStop = null, this.repeated = !1
        }
        endPressWithoutClick(UU) {
          "slider" === UU.kind && UU.adjuster.endDrag(), "pointer" === UU.kind && UU.target.isConnected && (0, lU.x)(UU.target, this.getPoint())
        }
        cancelPress() {
          this.endRepeat(), this.press && (this.endPressWithoutClick(this.press), this.press = null)
        }
        updateSecondary(UU, uU) {
          UU.wasPressed(uU) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !UU.isHeld(uU) && (this.secondaryArmed = !1, UU.wasReleased(uU) && this.hit && (0, lU.p)(this.hit, this.getPoint(), 2))
        }
        updateScroll(UU, uU) {
          const FU = PU(UU.rightStick, UU.dtMs);
          if (0 === FU.x && 0 === FU.y) return void(this.scrollRemainder = {
            x: 0,
            y: 0
          });
          this.scrollRemainder = {
            x: this.scrollRemainder.x + FU.x,
            y: this.scrollRemainder.y + FU.y
          };
          const tU = Math.trunc(this.scrollRemainder.x),
            aU = Math.trunc(this.scrollRemainder.y);
          this.scrollRemainder = {
            x: this.scrollRemainder.x - tU,
            y: this.scrollRemainder.y - aU
          };
          const gU = this.hit;
          if (!gU) return;
          let pU = !1;
          if (0 !== aU) {
            const UU = Vg(gU, "y", aU > 0 ? 1 : -1, uU);
            UU && (UU.scrollBy({
              top: aU,
              behavior: "instant"
            }), pU = !0)
          }
          if (0 !== tU) {
            const UU = Vg(gU, "x", tU > 0 ? 1 : -1, uU);
            UU && (UU.scrollBy({
              left: tU,
              behavior: "instant"
            }), pU = !0)
          }
          pU && (this.lastHitTestMs = -1 / 0)
        }
        ao() {
          TU.set({
            x: this.state.x,
            y: this.state.y,
            visible: this.isVisible(),
            pressed: null !== this.press && "ignored" !== this.press.kind
          })
        }
      },
      Up = () => {
        const UU = (0, rU.useMemo)((() => new RU), []),
          uU = (0, KU.w)();
        return (0, rU.useEffect)((() => {
          if (!uU) return;
          let FU = 0,
            tU = {
              of: null,
              atMs: 0,
              list: []
            };
          const aU = document.getElementsByClassName(zt),
            gU = UU => {
              for (const uU of [...aU]) uU !== UU && uU.classList.remove(zt)
            },
            pU = () => {
              var uU;
              FU = requestAnimationFrame(pU);
              const aU = (() => {
                const UU = Ua.getFocused();
                if (Ua.isActive() && null !== UU && void 0 !== UU && UU.isConnected) return UU;
                const uU = Dg.getHighlighted();
                return null !== uU && void 0 !== uU && uU.isConnected ? uU : null
              })();
              gU(aU), aU && !aU.classList.contains(zt) && aU.classList.add(zt);
              const nU = null !== (uU = null === aU || void 0 === aU ? void 0 : aU.closest("[data-pad-reticle-box]")) && void 0 !== uU ? uU : aU;
              UU.show(nU ? ((UU, uU) => {
                let FU = UU.left,
                  tU = UU.top,
                  aU = UU.right,
                  gU = UU.bottom;
                for (const pU of uU) {
                  if (!pU) continue;
                  const UU = jU(pU);
                  FU = Math.max(FU, UU.left), tU = Math.max(tU, UU.top), aU = Math.min(aU, UU.right), gU = Math.min(gU, UU.bottom)
                }
                return aU <= FU || gU <= tU ? null : {
                  left: FU,
                  top: tU,
                  width: aU - FU,
                  height: gU - tU
                }
              })(nU.getBoundingClientRect(), (UU => {
                const uU = performance.now();
                return (tU.of !== UU || uU - tU.atMs > 500) && (tU = {
                  of: UU,
                  atMs: uU,
                  list: [yU(UU, "y"), yU(UU, "x")]
                }), tU.list
              })(nU)) : null)
            };
          return FU = requestAnimationFrame(pU), () => {
            cancelAnimationFrame(FU), gU(null), UU.hide()
          }
        }), [uU, UU]), (0, BU.jsx)(fU, {
          placer: UU,
          className: "PadFocusRing"
        })
      },
      Fp = (UU, uU) => {
        UU.style.transform = `translate3d(${uU.x}px, ${uU.y}px, 0)`, UU.classList.toggle("Visible", uU.visible), UU.classList.toggle("Pressed", uU.pressed)
      },
      tp = () => {
        const UU = (0, rU.useRef)(null);
        return (0, rU.useEffect)((() => {
          const uU = TU.subscribe((uU => {
            UU.current && Fp(UU.current, uU)
          }));
          return UU.current && Fp(UU.current, TU.get()), uU
        }), []), (0, BU.jsx)("div", {
          ref: UU,
          className: "PadCursorView",
          "aria-hidden": "true",
          children: (0, BU.jsx)("div", {
            className: "PadCursorGlyph",
            children: "+"
          })
        })
      },
      ap = [{
        id: "google-consent",
        find: () => document.querySelector(".fc-consent-root"),
        startSelectors: [".fc-cta-do-not-consent", ".fc-cta-manage-options"]
      }],
      gp = "PadOverThirdParty",
      pp = new Set(ap.map((UU => UU.id))),
      np = () => {
        const UU = ap.map((UU => {
            let {
              id: uU,
              find: FU,
              startSelectors: tU
            } = UU;
            return (0, Ft.n)({
              id: uU,
              kind: "popup",
              getRoot: () => {
                const UU = FU(),
                  uU = UU ? ((UU, uU) => {
                    var FU;
                    for (const tU of uU) {
                      const uU = UU.querySelector(tU);
                      if (uU) return uU
                    }
                    return null !== (FU = [...UU.querySelectorAll("button")].find((UU => !UU.matches(".fc-cta-consent")))) && void 0 !== FU ? FU : null
                  })(UU, tU) : null;
                if (UU && uU && !uU.hasAttribute("data-pad-default-focus")) {
                  for (const uU of UU.querySelectorAll("[data-pad-default-focus]")) uU.removeAttribute("data-pad-default-focus");
                  for (const uU of UU.querySelectorAll("[data-pad-hint-bar-avoid]")) uU.removeAttribute("data-pad-hint-bar-avoid");
                  uU.setAttribute("data-pad-default-focus", ""), ((UU, uU) => {
                    let FU = UU;
                    for (let tU = UU.parentElement; tU && uU.contains(tU) && !(tU.getBoundingClientRect().height >= window.innerHeight / 2); tU = tU.parentElement) FU = tU;
                    return FU
                  })(uU, UU).setAttribute("data-pad-hint-bar-avoid", "")
                }
                return UU
              },
              close: null,
              memoryKey: null
            })
          })),
          uU = document.documentElement,
          FU = pU.h.onFrame((() => {
            const UU = (0, KU.j)() ? ot() : null,
              FU = !!UU && (tU = UU.layer, pp.has(tU.id));
            var tU;
            uU.classList.contains(gp) !== FU && uU.classList.toggle(gp, FU)
          }));
        return () => {
          for (const uU of UU) uU();
          FU(), uU.classList.remove(gp)
        }
      },
      Np = "PadLargePointer",
      dp = () => {
        (0, rU.useEffect)((() => {
          const UU = (0, bU.k)(document.body),
            uU = Ua.install(),
            FU = Dg.install(),
            tU = np();
          return () => {
            UU(), uU(), FU(), tU()
          }
        }), []);
        const {
          largePointer: UU
        } = (0, WU.q)(), uU = (0, rg.z)() && UU;
        return (0, rU.useEffect)((() => {
          if (uU) return document.documentElement.classList.add(Np), () => {
            document.documentElement.classList.remove(Np)
          }
        }), [uU]), (0, nU.createPortal)((0, BU.jsxs)(BU.Fragment, {
          children: [(0, BU.jsx)(Tg, {}), (0, BU.jsx)(Up, {}), (0, BU.jsx)(tp, {})]
        }), document.body)
      };
    var Ap = FU(10797),
      op = FU(10809),
      Wp = FU(10804);
    FU(10814);
    const Kp = (UU, uU) => {
        const [FU, tU] = (0, rU.useState)(!1), [aU, gU] = (0, rU.useState)(null), pU = (0, rU.useRef)(null), nU = (0, rU.useCallback)((UU => {
          pU.current = UU, gU(UU)
        }), []), NU = (0, rU.useCallback)((() => {
          tU(!1), nU(null)
        }), [nU]), AU = (0, rU.useCallback)((() => {
          tU(!0)
        }), []), oU = (0, rU.useCallback)(((UU, uU) => {
          nU((0, Wp.J)(UU, uU, pU.current))
        }), [nU]);
        (0, rU.useLayoutEffect)((() => (uU(FU), (0, Ig.v)(UU, FU), dU.h.ao(Ig.n), () => {
          uU(!1), (0, Ig.v)(UU, !1), dU.h.ao(Ig.n)
        })), [FU, UU, uU]), (0, ba.d)("appManagerUpdated|activeInputDevice", (UU => {
          "gamepad" !== UU && NU()
        })), (0, ba.d)("appManagerUpdated|gameState", (UU => {
          "inGame" !== UU && NU()
        }));
        const WU = () => {
          (0, NF.n)() && NU()
        };
        return (0, ba.d)("appManagerUpdated|openEverythingMenuName", WU), (0, ba.d)("appManagerUpdated|openInGameMenuName", WU), {
          open: FU,
          picked: aU,
          pickedRef: pU,
          show: AU,
          aim: oU,
          close: NU
        }
      },
      xp = UU => {
        let {
          className: uU,
          slotCount: FU,
          picked: tU,
          slotLabel: aU,
          renderSlot: gU,
          centre: pU
        } = UU;
        const nU = Array.from({
          length: FU
        }, ((UU, uU) => uU));
        return (0, BU.jsx)("div", {
          className: kU()("EmoteWheelOverlay PadRadialWheel", uU),
          children: (0, BU.jsxs)("div", {
            className: "EmoteWheel",
            style: {
              width: 2 * Wp.t + "rem",
              height: 2 * Wp.t + "rem"
            },
            children: [(0, BU.jsxs)("svg", {
              className: "EmoteWheelSvg",
              viewBox: `0 0 ${Wp.p} ${Wp.p}`,
              children: [nU.map((UU => (0, BU.jsx)("path", {
                d: (0, Wp.w)(UU, FU, Wp.h, Wp.j, Wp.m),
                className: kU()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: UU === tU
                }),
                "aria-label": aU(UU)
              }, UU))), (0, BU.jsx)("circle", {
                className: "EmoteWheelOuterRing",
                cx: Wp.h,
                cy: Wp.h,
                r: Wp.m
              }), (0, BU.jsx)("circle", {
                className: "EmoteWheelInnerRing",
                cx: Wp.h,
                cy: Wp.h,
                r: Wp.j
              }), null !== tU && (0, BU.jsx)("path", {
                className: "EmoteWheelWedgeOutline",
                d: (0, Wp.w)(tU, FU, Wp.h, Wp.j, Wp.m)
              })]
            }), nU.map((UU => {
              const uU = (0, Wp.D)(UU, FU);
              return (0, BU.jsx)("div", {
                className: kU()("PadRadialWheelSlot SmallTextBold", {
                  PadRadialWheelSlotPicked: UU === tU
                }),
                style: {
                  left: `calc(50% + ${Wp.d*Math.cos(uU)}rem)`,
                  top: `calc(50% + ${Wp.d*Math.sin(uU)}rem)`
                },
                "aria-hidden": !0,
                children: gU(UU)
              }, UU)
            })), (0, BU.jsx)("div", {
              className: "EmoteWheelHint SmallTextBold",
              children: pU
            })]
          })
        })
      },
      Lp = og.d.length,
      ep = () => {
        const {
          t: UU
        } = (0, aU.C)(), uU = Kp("chat", zF.t), FU = (0, hg.r)();
        return (0, ba.d)(zF.p, (() => {
          uU.open || (0, Ap.g)() || (0, op.r)() || "inGame" !== NU.d.get("gameState") || (0, NF.n)() || !(0, yF.d)() || uU.show()
        })), (0, ba.d)(zF.g, (UU => {
          uU.open && uU.aim(UU, Lp)
        })), (0, ba.d)(zF.n, (() => {
          var UU;
          if (!uU.open) return;
          const tU = uU.pickedRef.current;
          null !== tU ? og.g.claim(performance.now()) && (uU.close(), null === (UU = (0, yF.d)()) || void 0 === UU || UU.sendLine(FU[tU])) : uU.close()
        })), (0, ba.d)(zF.j, uU.close), uU.open ? (0, BU.jsx)(xp, {
          className: "QuickChatWheel",
          slotCount: Lp,
          picked: uU.picked,
          slotLabel: UU => FU[UU],
          renderSlot: UU => FU[UU],
          centre: null !== uU.picked ? FU[uU.picked] : UU("controller:quickChatPick")
        }) : null
      },
      bp = () => {
        const {
          t: UU
        } = (0, aU.C)(), uU = Kp("actionButton", op.u), [FU, tU] = (0, rU.useState)([]);
        if ((0, ba.d)(op.l, (UU => {
            uU.open || (0, Ap.g)() || (0, zF.e)() || "inGame" !== NU.d.get("gameState") || (0, NF.n)() || (tU(UU), uU.show())
          })), (0, ba.d)(op.b, (UU => {
            uU.open && uU.aim(UU, FU.length)
          })), (0, ba.d)(op.h, (() => {
            if (!uU.open) return;
            const UU = uU.pickedRef.current;
            uU.close(), null !== UU && dU.h.ao(op.n, FU[UU])
          })), (0, ba.d)(op.d, uU.close), !uU.open) return null;
        const gU = null !== uU.picked ? FU[uU.picked] : null;
        return (0, BU.jsx)(xp, {
          className: "ActionWheel",
          slotCount: FU.length,
          picked: uU.picked,
          slotLabel: uU => {
            const tU = FU[uU];
            return "reload" === tU.kind ? UU("controller:gameplayReload") : "customButton" === tU.kind ? tU.description || tU.icon : "touchButton" === tU.kind && "string" === typeof tU.label ? tU.label : ""
          },
          renderSlot: UU => (0, BU.jsx)(ha, {
            action: FU[UU]
          }),
          centre: gU ? (0, BU.jsx)(ha, {
            action: gU
          }) : UU("controller:actionWheelPick")
        })
      };
    var qp = FU(101);
    const Cp = () => ((0, rU.useEffect)((() => {
        var UU, uU;
        const FU = (0, bU.k)(document.getElementById("root")),
          tU = (0, KU.f)(),
          aU = (() => {
            const UU = [dU.h.subscribe(Fa.g, (() => {
                pa("blockBreak")
              })), dU.h.subscribe("damagedByOtherPlayer", (() => {
                pa("damage")
              })), dU.h.subscribe("yourAttackHit", (UU => {
                let {
                  hitSelf: uU
                } = UU;
                uU || pa("hit")
              }))],
              uU = pU.h.onActivePadChanged((UU => {
                UU && pa("connect")
              }));
            return () => {
              for (const uU of UU) dU.h.unsubscribe(uU);
              uU()
            }
          })(),
          gU = (() => {
            const UU = new Wa({
              getVisitId: oa.getVisitSessionId,
              peekVisitId: oa.peekVisitSessionId,
              readReportedVisitId: () => {
                const UU = Aa.i.getItem(Ka);
                return "string" === typeof UU ? UU : null
              },
              writeReportedVisitId: UU => {
                Aa.i.setItem(Ka, UU)
              },
              isPadActive: KU.j,
              getPadFamily: () => {
                var UU, uU;
                return null !== (UU = null === (uU = pU.h.getActivePad()) || void 0 === uU ? void 0 : uU.family) && void 0 !== UU ? UU : null
              },
              canReport: Na.isBloxdGa4Ready,
              getInputType: da.d,
              bo: Na.logControllerUsedToGtag
            });
            let uU = 0,
              FU = null;
            const tU = aU => {
                null === FU && ("notReady" !== UU.check(aU) || null !== FU || uU >= 20 || (uU++, FU = setTimeout((() => {
                  FU = null, tU(!1)
                }), 3e3)))
              },
              aU = dU.h.subscribe("appManagerUpdated|activeInputDevice", (() => {
                tU(!0)
              })),
              gU = (0, oa.onVisitStarted)((() => {
                uU = 0, tU(!0)
              }));
            return () => {
              dU.h.unsubscribe(aU), gU(), null !== FU && clearTimeout(FU)
            }
          })(),
          nU = pU.h.onFrame(((UU, uU, FU) => {
            const tU = (0, KU.o)(UU, FU);
            oU.b.dispatch(UU, uU, tU)
          }));
        let AU = null !== (UU = null === (uU = pU.h.getActivePad()) || void 0 === uU ? void 0 : uU.family) && void 0 !== UU ? UU : null;
        const xU = pU.h.onActivePadChanged((UU => {
            var uU, FU;
            (oU.b.reset(), (0, KU.s)(), dU.h.ao(pU.e, UU), (null !== (uU = null === UU || void 0 === UU ? void 0 : UU.family) && void 0 !== uU ? uU : null) !== AU) && (AU = null !== (FU = null === UU || void 0 === UU ? void 0 : UU.family) && void 0 !== FU ? FU : null, dU.h.ao(WU.d, (0, WU.i)()));
            !UU && (0, KU.j)() && (0, KU.u)(NU.d.get("isTouchScreen") ? "touch" : "keyboardMouse")
          })),
          LU = () => {
            "visible" !== document.visibilityState && oU.b.clear()
          },
          eU = () => {
            oU.b.clear()
          };
        document.addEventListener("visibilitychange", LU), window.addEventListener("blur", eU), pU.h.start(), (0, na.g)();
        const qU = null;
        return () => {
          FU(), tU(), aU(), gU(), nU(), xU(), document.removeEventListener("visibilitychange", LU), window.removeEventListener("blur", eU), pU.h.stop(), null === qU || void 0 === qU || qU()
        }
      }), []), (0, BU.jsxs)("div", {
        className: "ControllerRoot",
        children: [(0, BU.jsx)(Za, {}), (0, BU.jsx)(Ra, {}), (0, BU.jsx)(fa, {}), (0, BU.jsx)(jg, {}), (0, BU.jsx)(dp, {}), (0, BU.jsx)(ep, {}), (0, BU.jsx)(bp, {})]
      })),
      vp = () => qp.featureFlags.useControllerSupport ? (0, BU.jsx)(Cp, {}) : null;
    var ip = FU(10152),
      sp = FU(10820);
    const Gp = new Set(na.e),
      Pp = UU => `${sp.k}${(0,WU.k)()}/${UU}`,
      hp = UU => {
        if (!(0, sp.h)(UU)) return null;
        const [uU, FU] = UU.slice(sp.k.length).split("/");
        return (0, ip.f)(uU) && Gp.has(FU) ? (0, na.d)(uU, FU) : null
      };
    var Ep = FU(10828);
    const yp = () => {
        const {
          t: UU
        } = (0, aU.C)(), uU = (0, KU.w)(), {
          gameState: FU,
          isUiHidden: tU
        } = (0, NU.m)(["gameState", "isUiHidden"]), {
          hideButtonHints: gU,
          sneakMode: pU
        } = (0, WU.q)(), [nU, dU] = (0, rU.useState)(Ep.e);
        return (0, ba.d)(Sa.r, dU), uU && !tU && "inGame" === FU && nU ? (0, BU.jsxs)("div", {
          className: "PadSneakChip SmallTextBold",
          children: [!gU && (0, BU.jsx)(Ga, {
            glyph: (0, AU.k)("toggle" === pU ? "sneak" : "sneakToggle")
          }), (0, BU.jsx)("span", {
            children: UU("controller:gameplaySneaking")
          })]
        }) : null
      },
      cp = 12,
      zp = UU => {
        let {
          trigger: uU,
          className: FU,
          children: tU
        } = UU;
        const aU = (0, rU.useRef)(null);
        return (0, rU.useEffect)((() => {
          let UU = 0;
          const FU = yU(uU, "y"),
            tU = () => {
              UU = requestAnimationFrame(tU);
              const gU = aU.current;
              if (!gU || null === uU || void 0 === uU || !uU.isConnected) return;
              const {
                left: pU,
                top: nU
              } = function(UU, uU, FU) {
                let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                  aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const gU = UU.left + UU.width / 2,
                  pU = Math.max(cp, FU.width - cp - uU.width),
                  nU = Math.min(Math.max(gU - uU.width / 2, cp), pU),
                  NU = FU.height - tU;
                let dU = 0,
                  AU = NU;
                if (aU) {
                  const UU = Math.max(0, aU.top),
                    tU = Math.min(NU, aU.bottom);
                  tU - UU >= Math.max(FU.height / 2, uU.height + 24) && (dU = UU, AU = tU)
                }
                const oU = UU.top + UU.height / 2 < (dU + AU) / 2 ? AU - cp - uU.height : dU + cp;
                return {
                  left: nU,
                  top: Math.max(cp, oU)
                }
              }(uU.getBoundingClientRect(), {
                width: gU.offsetWidth,
                height: gU.offsetHeight
              }, {
                width: window.innerWidth,
                height: window.innerHeight
              }, parseFloat(document.documentElement.style.getPropertyValue(Xg)) || 0, null !== FU && void 0 !== FU && FU.isConnected ? FU.getBoundingClientRect() : null);
              gU.style.transform = `translate3d(${Math.round(pU)}px, ${Math.round(nU)}px, 0)`, gU.style.visibility = "visible"
            };
          return tU(), () => {
            cancelAnimationFrame(UU)
          }
        }), [uU]), (0, BU.jsx)("div", {
          ref: aU,
          className: FU,
          style: {
            position: "fixed",
            left: 0,
            top: 0,
            visibility: "hidden"
          },
          children: tU
        })
      };
    var Jp = FU(1712),
      Sp = FU(10831),
      Zp = FU(1796),
      jp = FU(10833),
      Qp = FU(10837);
    const rp = {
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
      Ip = () => {
        const {
          t: UU
        } = (0, aU.C)(), uU = (0, KU.w)(), FU = (0, Sp.e)(), tU = (0, Ba.i)("_tasks"), gU = (0, Ba.i)("_availableLeaderboards");
        if (!uU) return null;
        const pU = (UU => {
          let {
            hasShop: uU,
            hasTasksOrLeaderboards: FU,
            canInvite: tU
          } = UU;
          const aU = [];
          return uU && aU.push("shop"), FU && aU.push("tasks"), tU && aU.push("invite"), aU.push("leave"), aU
        })({
          hasShop: FU,
          hasTasksOrLeaderboards: !(!tU && !gU),
          canInvite: !!qp.featureFlags.canUseInviteLinks
        });
        return (0, BU.jsx)("div", {
          className: "PadLobbyShortcuts",
          children: pU.map((uU => {
            const {
              icon: FU,
              labelKey: tU
            } = rp[uU], aU = "leave" === uU ? Zp.W : Zp.f;
            return (0, BU.jsx)(aU, {
              className: "PadLobbyShortcut",
              onClick: () => {
                (UU => {
                  switch (UU) {
                    case "shop":
                      return dU.h.ao(Qp.i), void NU.d.set({
                        openEverythingMenuName: nF.q.SHOP
                      });
                    case "tasks":
                      return void dU.h.ao("toggleMenu", "retentionFeatures");
                    case "invite":
                      return void dU.h.ao("toggleMenu", "inviteLink");
                    case "leave":
                      (0, jp.d)()
                  }
                })(uU)
              },
              children: (0, BU.jsxs)("div", {
                className: "PadLobbyShortcutInner",
                children: [(0, BU.jsx)(Jp.c, {
                  name: FU
                }), (0, BU.jsx)("span", {
                  children: UU(tU)
                })]
              })
            }, uU)
          }))
        })
      };
    var kp = FU(2371);
    const Bp = xU.G,
      Mp = ["forward", "backward", "left", "right", "sprint"],
      Xp = UU => UU.ctrlKey || UU.altKey || "Alt" === UU.key || "ArrowUp" === UU.key || "ArrowDown" === UU.key || "Tab" === UU.code || "/" === UU.key || "Slash" === UU.code;
    class Rp {
      constructor() {
        this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(xU.bb).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
      }
      setArmed(UU) {
        this.armed = UU
      }
      blocksGameplay() {
        return this.armed || this.consumeNextFrame
      }
      onKeyDown(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return !this.armed || uU ? !UU.repeat && this.swallowedKeys.delete(UU.code) ? {
          swallow: !1,
          continues: !1
        } : {
          swallow: this.swallowedKeys.has(UU.code),
          continues: !1
        } : "Escape" === UU.key || UU.repeat && !this.swallowedKeys.has(UU.code) ? {
          swallow: !1,
          continues: !1
        } : FU ? {
          swallow: !1,
          continues: !0
        } : (this.swallowedKeys.add(UU.code), {
          swallow: !0,
          continues: (0, KU.g)(UU)
        })
      }
      onKeyUp(UU) {
        return this.swallowedKeys.delete(UU.code)
      }
      forgetKeys() {
        this.swallowedKeys.clear()
      }
      onPadFrame(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const aU = (0, xU.v)(UU.values, this.previousHeld),
          gU = null === FU ? -1 : (0, xU.p)(FU),
          pU = gU >= 0 && aU[gU] && !this.previousHeld[gU],
          nU = aU.some(((UU, uU) => UU && !this.previousHeld[uU] && uU !== gU)),
          NU = Math.hypot(UU.leftStick.x, UU.leftStick.y) >= Bp,
          dU = Math.hypot(UU.rightStick.x, UU.rightStick.y) >= Bp,
          AU = NU && !this.leftStickWasPressed || dU && !this.rightStickWasPressed;
        this.previousHeld = aU, this.leftStickWasPressed = NU, this.rightStickWasPressed = dU;
        let oU = !1;
        this.consumeNextFrame && (this.consumeNextFrame = !1, oU = !0);
        const WU = !uU && pU && !tU,
          KU = !WU && this.armed && !uU && (nU || AU);
        return (WU || KU) && (this.consumeNextFrame = !0, this.consumeAfterContinue = KU, oU = !0), {
          continues: KU,
          back: WU,
          consumeHeld: oU
        }
      }
      consumeLeavesMoveStick() {
        return this.consumeAfterContinue
      }
    }
    const fp = new Set([...kp.f, ...kp.y]),
      lp = UU => ((UU, uU, FU) => {
        const tU = Object.keys(uU).filter((tU => !FU.has(tU) && uU[tU].includes(UU)));
        return tU.length > 0 && tU.every((UU => Mp.includes(UU)))
      })(UU, kp.s, fp),
      Op = (UU, uU, FU) => {
        const tU = new Rp,
          aU = UU => {
            if (!UU.isTrusted) return;
            const {
              swallow: FU,
              continues: aU
            } = tU.onKeyDown(UU, !(0, KU.C)(UU) || (0, ua.i)() || (0, NF.n)(), lp(UU.code));
            FU && (UU.stopImmediatePropagation(), Xp(UU) && UU.preventDefault()), aU && ((0, KU.u)("keyboardMouse"), uU())
          },
          gU = UU => {
            UU.isTrusted && tU.onKeyUp(UU) && (UU.stopImmediatePropagation(), Xp(UU) && UU.preventDefault())
          },
          nU = () => {
            tU.forgetKeys()
          };
        window.addEventListener("keydown", aU, !0), window.addEventListener("keyup", gU, !0), window.addEventListener("blur", nU);
        const NU = pU.h.onFrame((UU => {
            const aU = oU.b.getActiveConsumerName(),
              gU = FU(),
              pU = gU ? (0, AU.k)("menuBack") : null,
              nU = null !== aU && "gameplay" !== aU,
              {
                continues: NU,
                back: dU,
                consumeHeld: xU
              } = tU.onPadFrame(UU, nU, pU, (0, KU.l)(UU));
            if (xU) {
              const UU = (0, WU.i)().swapSticks ? "right" : "left";
              oU.b.consumeAllHeld(tU.consumeLeavesMoveStick() ? UU : null)
            }
            dU ? null === gU || void 0 === gU || gU() : NU && uU()
          })),
          dU = (0, ua.m)(`pressToContinue:${UU}`, (() => tU.blocksGameplay()));
        return {
          setArmed: UU => {
            tU.setArmed(UU)
          },
          dispose: () => {
            window.removeEventListener("keydown", aU, !0), window.removeEventListener("keyup", gU, !0), window.removeEventListener("blur", nU), NU(), dU()
          }
        }
      };
    var Tp = FU(6617),
      Hp = FU(5431),
      mp = FU(5100),
      wp = FU(10159);
    const Yp = UU => {
        let {
          text: uU
        } = UU;
        return (0, BU.jsx)("div", {
          className: "ControllerSettingsHeading",
          children: uU
        })
      },
      Vp = UU => {
        let {
          label: uU,
          hint: FU,
          options: tU,
          value: gU,
          onChange: pU
        } = UU;
        const {
          t: nU
        } = (0, aU.C)();
        return (0, BU.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, BU.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: [(0, BU.jsxs)("div", {
              className: "ControllerChoiceText",
              children: [(0, BU.jsx)("div", {
                className: "SliderText",
                children: uU
              }), FU && (0, BU.jsx)("div", {
                className: "ControllerSettingsHint",
                children: FU
              })]
            }), (0, BU.jsx)(mp.c, {
              options: tU.map((UU => ({
                label: "label" in UU ? UU.label : nU(UU.labelKey),
                value: UU.value
              }))),
              value: gU,
              onChange: UU => {
                pU(UU.value)
              }
            })]
          })
        })
      },
      Dp = UU => {
        let {
          settingKey: uU,
          label: FU,
          range: tU,
          format: aU
        } = UU;
        const gU = (0, WU.q)();
        return (0, BU.jsx)(Tp.g, {
          name: FU,
          min: tU.min,
          max: tU.max,
          step: tU.step,
          padStep: tU.step,
          initValue: gU[uU],
          format: aU,
          onChange: UU => {
            (0, WU.o)({
              [uU]: (0, wp.y)(UU, tU)
            })
          }
        })
      };
    var Un = FU(10843),
      un = FU(10851);
    const Fn = UU => UU instanceof DOMException && ("SecurityError" === UU.name || "NotAllowedError" === UU.name),
      tn = UU => {
        const [uU] = [...UU.controllers].sort(((UU, uU) => un.q[UU] - un.q[uU]));
        return un.n[uU]
      },
      an = UU => {
        (0, Un.d)().allowPhoneMotion().catch((uU => {
          UU && Fn(uU) ? UU() : console.warn("Could not enable the motion sensor", uU)
        }))
      },
      gn = {
        waiting: "controller:settingsGyroPhoneWaiting",
        noSensor: "controller:settingsGyroPhoneNoSensor",
        on: "controller:settingsGyroPhoneOn",
        denied: "controller:settingsGyroPhoneDenied"
      },
      pn = UU => {
        let {
          status: uU
        } = UU;
        const {
          t: FU
        } = (0, aU.C)(), [tU, gU] = (0, rU.useState)(null), pU = `${uU.controllers.join(",")}|${uU.phoneMotion}`;
        (0, rU.useEffect)((() => {
          gU(null)
        }), [pU]);
        const nU = () => {
          (0, Un.d)().connectController().then((UU => {
            gU(UU > 0 ? "openFailed" : null)
          })).catch((UU => {
            Fn(UU) ? gU("needsClick") : console.warn("Could not connect motion controller", UU)
          }))
        };
        if (uU.hidSupported) {
          let UU = FU("controller:settingsGyroConnectHint");
          return "needsClick" === tU ? UU = FU("controller:settingsGyroConnectNeedsClick") : "openFailed" === tU ? UU = FU("controller:settingsGyroOpenFailed") : uU.controllers.length > 0 && (UU = FU("controller:settingsGyroConnected", {
            name: tn(uU)
          })), (0, BU.jsx)("div", {
            className: "SettingBox ControllerChoiceSetting",
            children: (0, BU.jsxs)("div", {
              className: "ControllerChoiceRow",
              children: [(0, BU.jsx)("div", {
                className: "ControllerSettingsHint",
                children: UU
              }), (0, BU.jsx)(Zp.f, {
                onClick: nU,
                children: FU("controller:settingsGyroConnect")
              })]
            })
          })
        }
        if ("needsPermission" === uU.phoneMotion) return (0, BU.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, BU.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: ["needsTap" === tU && (0, BU.jsx)("div", {
              className: "ControllerSettingsHint",
              children: FU("controller:settingsGyroAllowNeedsTap")
            }), (0, BU.jsx)(Zp.f, {
              onClick: () => {
                an((() => {
                  gU("needsTap")
                }))
              },
              children: FU("controller:settingsGyroAllowMotion")
            })]
          })
        });
        const NU = gn[uU.phoneMotion];
        return NU ? (0, BU.jsx)("div", {
          className: "ControllerSettingsHint",
          children: FU(NU)
        }) : null
      },
      nn = () => {
        const {
          t: UU
        } = (0, aU.C)(), uU = (0, WU.q)(), FU = (0, Un.g)(), tU = (0, KU.z)(), gU = !FU.hidSupported && FU.phoneSupported && !FU.padConnected, pU = (FU.hidSupported || FU.phoneSupported) && !gU, nU = (0, AU.k)("pause");
        return (0, BU.jsxs)(BU.Fragment, {
          children: [(0, BU.jsx)(Yp, {
            text: UU("controller:settingsGyro")
          }), gU && (0, BU.jsx)("div", {
            className: "ControllerSettingsHint",
            children: UU("controller:settingsGyroPhoneNeedsController")
          }), !pU && !gU && (0, BU.jsx)("div", {
            className: "ControllerSettingsHint",
            children: UU(FU.hidBlocked || FU.phoneBlocked ? "controller:settingsGyroBlocked" : "controller:settingsGyroUnsupported")
          }), pU && (0, BU.jsx)(Tp.c, {
            label: UU(FU.hidSupported ? "controller:settingsGyroToggle" : "controller:settingsGyroTogglePhone"),
            checked: uU.gyroAiming,
            onClick: UU => {
              var uU, FU;
              (0, WU.o)({
                gyroAiming: UU
              });
              const tU = null === (uU = null === (FU = navigator.userActivation) || void 0 === FU ? void 0 : FU.isActive) || void 0 === uU || uU;
              if (!UU || !tU) return;
              const aU = (0, Un.d)(),
                gU = aU.getStatus();
              gU.hidSupported ? aU.connectControllerIfNoneGranted().catch((UU => {
                console.warn("Motion controller picker unavailable", UU)
              })) : "needsPermission" === gU.phoneMotion && an()
            },
            circleInfoText: UU(FU.hidSupported ? "controller:settingsGyroToggleInfo" : "controller:settingsGyroToggleInfoPhone")
          }), pU && FU.hidSupported && (0, BU.jsx)("div", {
            className: "ControllerSettingsHint",
            children: UU("controller:settingsGyroSteamHint")
          }), pU && uU.gyroAiming && (0, BU.jsxs)(BU.Fragment, {
            children: [(0, BU.jsx)(pn, {
              status: FU
            }), (0, BU.jsx)(Dp, {
              settingKey: "gyroSensitivity",
              label: UU("controller:settingsGyroSensitivity"),
              range: wp.Q,
              format: wp.I
            }), (0, BU.jsx)(Vp, {
              label: UU("controller:settingsGyroActivation"),
              hint: "aiming" === uU.gyroActivation && (0, BU.jsx)(Hp.b, {
                text: UU("controller:settingsGyroAimingHint", {
                  button: Hp.f
                }),
                glyph: (0, AU.k)("use")
              }),
              options: wp.P,
              value: uU.gyroActivation,
              onChange: UU => {
                (0, WU.o)({
                  gyroActivation: UU
                })
              }
            }), "button" === uU.gyroActivation && (0, BU.jsx)(Vp, {
              label: UU("controller:settingsGyroButton"),
              hint: UU("controller:settingsGyroButtonHint"),
              options: wp.u.filter((UU => UU !== nU || UU === uU.gyroButton)).map((UU => ({
                label: sa(tU, UU),
                value: UU
              }))),
              value: uU.gyroButton,
              onChange: UU => {
                (0, WU.o)({
                  gyroButton: UU
                })
              }
            })]
          })]
        })
      };
    var Nn = FU(2305);
    const dn = () => {
      const {
        t: UU
      } = (0, aU.C)(), uU = (0, WU.q)(), FU = (0, KU.z)();
      return (0, BU.jsxs)(BU.Fragment, {
        children: [(0, BU.jsx)(Yp, {
          text: UU("controller:settingsAccessibility")
        }), (0, BU.jsx)(Tp.c, {
          label: UU("controller:settingsSwapConfirmBack"),
          checked: (0, AU.I)(uU.swapConfirmBack, FU),
          onClick: UU => {
            (0, WU.o)({
              swapConfirmBack: UU === (0, AU.I)(null, FU) ? null : UU
            }), Nn.i.showMessage({
              translationKey: "controller:settingsSwapToast"
            })
          },
          circleInfoText: UU("controller:settingsSwapConfirmBackInfo")
        }), (0, BU.jsx)(Vp, {
          label: UU("controller:settingsButtonRepeat"),
          hint: UU("controller:settingsButtonRepeatHint"),
          options: wp.s,
          value: uU.buttonRepeat,
          onChange: UU => {
            (0, WU.o)({
              buttonRepeat: UU
            })
          }
        }), (0, BU.jsx)(Vp, {
          label: UU("controller:settingsTapHoldTime"),
          hint: UU("controller:settingsTapHoldTimeHint"),
          options: wp.zb,
          value: uU.tapHoldTime,
          onChange: UU => {
            (0, WU.o)({
              tapHoldTime: UU
            })
          }
        }), (0, BU.jsx)(Vp, {
          label: UU("controller:settingsEmoteButton"),
          hint: UU("wheel" === uU.emoteButton ? "controller:settingsEmoteButtonWheelHint" : "controller:settingsEmoteButtonTapHoldHint"),
          options: wp.D,
          value: uU.emoteButton,
          onChange: UU => {
            (0, WU.o)({
              emoteButton: UU
            })
          }
        }), (0, BU.jsx)(Vp, {
          label: UU("controller:settingsAttackMode"),
          hint: UU("toggle" === uU.attackMode ? "controller:settingsAttackToggleHint" : "controller:settingsAttackHoldHint"),
          options: wp.r,
          value: uU.attackMode,
          onChange: UU => {
            (0, WU.o)({
              attackMode: UU
            })
          }
        }), (0, BU.jsx)(Tp.c, {
          label: UU("controller:settingsLargePointer"),
          checked: uU.largePointer,
          onClick: UU => {
            (0, WU.o)({
              largePointer: UU
            })
          },
          circleInfoText: UU("controller:settingsLargePointerInfo")
        })]
      })
    };
    var An = FU(10855);
    const Wn = new class {
        constructor(UU) {
          this.router = UU, this.current = null
        }
        claim(UU, uU) {
          const FU = this.current;
          FU && (this.current = null, FU.release(), FU.onTakenOver());
          const tU = this.router.register({
              ...UU,
              name: "capture"
            }),
            aU = {
              release: tU,
              onTakenOver: uU
            };
          return this.current = aU, () => {
            this.current === aU && (this.current = null), tU()
          }
        }
      }(oU.b),
      Kn = UU => {
        (0, rU.useEffect)((() => {
          if (!UU) return;
          const uU = UU();
          let FU = !1;
          const tU = () => {
              FU || (FU = !0, uU.onEnd())
            },
            aU = Wn.claim({
              isActive: () => !FU,
              onFrame: UU => {
                uU.onFrame(UU, tU)
              }
            }, tU),
            gU = void 0 === uU.timeoutMs ? void 0 : window.setTimeout(tU, uU.timeoutMs),
            pU = UU => {
              "Escape" === UU.key && (UU.preventDefault(), UU.stopPropagation(), tU())
            };
          return window.addEventListener("keydown", pU, !0), () => {
            FU = !0, aU(), window.clearTimeout(gU), window.removeEventListener("keydown", pU, !0)
          }
        }), [UU])
      },
      xn = UU => {
        let {
          row: uU,
          capturing: FU,
          onCapture: tU,
          holdFillRef: gU,
          onRebind: pU,
          swapped: nU
        } = UU;
        const {
          t: NU
        } = (0, aU.C)();
        if ("fixed" === uU.kind) return (0, BU.jsx)("div", {
          className: "ControlRow PadControlRow PadControlRowFixed",
          children: (0, BU.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, BU.jsx)("div", {
              className: "ControlName",
              children: NU(uU.labelKey)
            }), (0, BU.jsx)("div", {
              className: "ControlBindingsContainer",
              children: (0, BU.jsx)("div", {
                className: "ControlBindingsList",
                children: (0, BU.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  children: (0, BU.jsx)(Ga, {
                    glyph: "move" === uU.stick ? (0, AU.t)() : (0, AU.s)()
                  })
                })
              })
            })]
          })
        });
        const {
          action: dU
        } = uU, oU = (0, AU.k)(dU), WU = (0, AU.l)(dU), KU = oU !== WU && (0, AU.e)(dU, WU);
        return (0, BU.jsxs)("div", {
          className: kU()("ControlRow PadControlRow", {
            Capturing: FU
          }),
          children: [(0, BU.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, BU.jsx)("div", {
              className: "ControlName",
              children: NU(wp.l[dU])
            }), (0, BU.jsxs)("div", {
              className: "ControlBindingsContainer",
              children: [!FU && (0, BU.jsxs)("div", {
                className: "ControlBindingsList",
                children: [(0, BU.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    tU(dU)
                  },
                  children: (0, BU.jsx)(Ga, {
                    glyph: oU
                  })
                }), KU && (0, BU.jsx)("div", {
                  className: "ControlBinding PadBindingReset",
                  title: NU("controller:settingsReset"),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    pU(dU, WU)
                  },
                  children: (0, BU.jsx)(Jp.c, {
                    name: "arrows-rotate"
                  })
                })]
              }), FU && (0, BU.jsxs)("div", {
                className: "ControlBindingAddInput",
                children: [(0, BU.jsxs)("div", {
                  className: "PadCaptureBox",
                  children: [(0, BU.jsx)("span", {
                    children: NU("controller:settingsCapturePrompt")
                  }), (0, BU.jsx)("div", {
                    ref: gU,
                    className: "PadCaptureHoldFill"
                  })]
                }), (0, BU.jsx)("div", {
                  className: "ControlBindingAddCancel",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    tU(null)
                  },
                  children: "\xd7"
                })]
              }), FU && (0, BU.jsx)("div", {
                className: "PadCaptureHint",
                children: (0, BU.jsx)(Hp.b, {
                  text: NU((0, AU.e)(dU, (0, AU.k)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
                    button: Hp.f
                  }),
                  glyph: (0, AU.k)("menuBack")
                })
              })]
            })]
          }), nU.map((UU => (0, BU.jsx)("div", {
            className: "ControlRowWarning PadSwapNotice",
            children: (0, BU.jsx)(Hp.b, {
              text: NU("controller:settingsSwapNotice", {
                action: NU(wp.l[UU]),
                button: Hp.f
              }),
              glyph: (0, AU.k)(UU)
            })
          }, UU))), FU && (0, BU.jsx)("div", {
            className: "PadCaptureTimer",
            style: {
              animationDuration: `${wp.w}ms`
            }
          })]
        })
      },
      Ln = [],
      en = UU => {
        let {
          layoutSetting: uU
        } = UU;
        const {
          t: FU
        } = (0, aU.C)(), tU = (0, WU.q)();
        (0, KU.z)();
        const gU = (0, rU.useRef)(null),
          [pU, nU] = (0, rU.useState)(null),
          NU = (0, rU.useCallback)(((UU, uU) => {
            const FU = (0, WU.i)().bindings;
            (0, AU.D)(UU, uU);
            const tU = (0, AU.v)(FU, UU);
            nU(tU.length > 0 ? {
              action: UU,
              swapped: tU
            } : null)
          }), []),
          [dU, LU] = ((UU, uU) => {
            const [FU, tU] = (0, rU.useState)(null), aU = (0, rU.useMemo)((() => FU ? () => {
              const aU = (0, AU.k)("menuBack"),
                gU = new wp.e(aU, (0, AU.k)("menuConfirm"), (UU => (0, AU.e)(FU, UU)));
              return {
                onFrame: (tU, pU) => {
                  var nU;
                  const NU = tU.frame.timestampMs,
                    dU = gU.update({
                      ...tU,
                      isDown: UU => (0, xU.O)(tU.frame.values, UU)
                    }, NU);
                  null === (nU = UU.current) || void 0 === nU || nU.style.setProperty("width", 100 * gU.getBindHoldProgress(NU) + "%"), dU && ("bind" === dU.kind ? (oU.b.consumeButton(dU.button), uU(FU, dU.button)) : oU.b.consumeButton(aU), pU())
                },
                onEnd: () => {
                  tU(null)
                },
                timeoutMs: wp.w
              }
            } : null), [FU, UU, uU]);
            return Kn(aU), [FU, tU]
          })(gU, NU),
          eU = UU => {
            UU && nU(null), LU(UU)
          };
        (0, rU.useEffect)((() => {
          if (!pU) return;
          const UU = window.setTimeout((() => {
            nU(null)
          }), wp.xb);
          return () => {
            window.clearTimeout(UU)
          }
        }), [pU]);
        const bU = !tU.swapSticks && 0 === Object.keys(tU.bindings).length;
        return (0, BU.jsxs)("div", {
          className: "ControlsContainer PadControlsContainer",
          children: [(0, BU.jsx)("div", {
            className: "SliderText",
            children: FU("controller:settingsRemap")
          }), (0, BU.jsx)("div", {
            className: "ControllerSettingsHint",
            children: FU("controller:settingsRemapHint")
          }), (0, BU.jsx)(Zp.W, {
            className: "ResetBindingsButton PadResetAllButton",
            disabled: bU,
            onClick: () => {
              eU(null), nU(null), (0, AU.F)()
            },
            children: FU("controller:settingsResetAll")
          }), uU, wp.mb.map(((UU, uU) => (0, BU.jsx)(An.c, {
            title: FU(UU.titleKey),
            defaultOpen: 0 === uU,
            children: UU.rows.map((UU => (0, BU.jsx)(xn, {
              row: UU,
              capturing: "action" === UU.kind && UU.action === dU,
              onCapture: eU,
              holdFillRef: gU,
              onRebind: NU,
              swapped: "action" === UU.kind && (null === pU || void 0 === pU ? void 0 : pU.action) === UU.action ? pU.swapped : Ln
            }, "action" === UU.kind ? UU.action : UU.labelKey)))
          }, UU.titleKey)))]
        })
      },
      bn = UU => {
        let {
          deadzone: uU,
          dotRef: FU,
          labelKey: tU
        } = UU;
        const {
          t: gU
        } = (0, aU.C)();
        return (0, BU.jsxs)("div", {
          className: "ControllerTesterStick",
          children: [(0, BU.jsxs)("div", {
            className: "ControllerTesterStickCircle",
            children: [(0, BU.jsx)("div", {
              className: "ControllerTesterDeadzone",
              style: {
                width: 100 * uU + "%",
                height: 100 * uU + "%"
              }
            }), (0, BU.jsx)("div", {
              ref: FU,
              className: "ControllerTesterDot"
            })]
          }), (0, BU.jsx)("div", {
            className: "ControllerTesterStickLabel",
            children: gU(tU)
          })]
        })
      },
      qn = (UU, uU, FU, tU) => {
        var aU;
        UU && (UU.style.left = 50 + 50 * Math.max(-1, Math.min(1, uU.x)) + "%", UU.style.top = 50 + 50 * Math.max(-1, Math.min(1, uU.y)) + "%", null === (aU = UU.parentElement) || void 0 === aU || aU.classList.toggle("Active", tU || Math.hypot(uU.x, uU.y) > FU))
      },
      Cn = UU => {
        const uU = {
            deadzone: UU.moveDeadzone,
            labelKey: "controller:settingsActionMove"
          },
          FU = {
            deadzone: UU.lookDeadzone,
            labelKey: "controller:settingsActionLook"
          };
        return UU.swapSticks ? {
          left: FU,
          right: uU
        } : {
          left: uU,
          right: FU
        }
      },
      vn = () => {
        const {
          t: UU
        } = (0, aU.C)(), uU = (() => {
          const [UU, uU] = (0, rU.useState)((() => pU.h.getActivePad()));
          return (0, ba.d)(pU.e, (() => {
            uU(pU.h.getActivePad())
          })), UU
        })(), FU = Cn((0, WU.q)()), tU = (0, rU.useRef)(null), gU = (0, rU.useRef)(null), nU = (0, rU.useRef)([]), NU = (0, rU.useRef)(null), dU = (0, rU.useRef)(null), [KU, LU] = (UU => {
          const [uU, FU] = (0, rU.useState)(!1), tU = (0, rU.useMemo)((() => uU ? () => {
            const uU = (0, AU.k)("menuBack"),
              tU = new wp.i;
            return {
              onFrame: (FU, aU) => {
                var gU;
                const pU = tU.update({
                  pressed: FU.wasPressed(uU),
                  ld: FU.isHeld(uU)
                }, FU.frame.timestampMs);
                null === (gU = UU.current) || void 0 === gU || gU.style.setProperty("width", 100 * pU + "%"), pU >= 1 && (oU.b.consumeButton(uU), aU())
              },
              onEnd: () => {
                FU(!1)
              }
            }
          } : null), [uU, UU]);
          return Kn(tU), [uU, FU]
        })(gU);
        (0, rU.useEffect)((() => {
          const UU = UU => {
            for (const FU of xU.fb) {
              const uU = (0, xU.p)(FU),
                tU = nU.current[uU];
              if (!tU) continue;
              const aU = UU.values[uU];
              tU.classList.toggle("Pressed", aU >= xU.G), (0, xU.R)(uU) && tU.style.setProperty("--trigger-fill", `${Math.round(100*aU)}%`)
            }
            const uU = Cn((0, WU.i)());
            qn(NU.current, UU.leftStick, uU.left.deadzone, UU.values[(0, xU.p)("LS")] >= xU.G), qn(dU.current, UU.rightStick, uU.right.deadzone, UU.values[(0, xU.p)("RS")] >= xU.G)
          };
          return uU || UU((0, xU.C)()), pU.h.onFrame(UU)
        }), [uU]), (0, rU.useEffect)((() => {
          uU || LU(!1)
        }), [uU, LU]), (0, rU.useEffect)((() => {
          var UU;
          KU && (null === (UU = tU.current) || void 0 === UU || UU.scrollIntoView({
            block: "nearest"
          }))
        }), [KU]);
        const eU = wp.gb.find((UU => UU.value === (null === uU || void 0 === uU ? void 0 : uU.family)));
        return (0, BU.jsxs)("div", {
          ref: tU,
          className: kU()("SettingBox ControllerTester", {
            Testing: KU
          }),
          children: [(0, BU.jsxs)("div", {
            className: "ControllerTesterHeader",
            children: [(0, BU.jsxs)("div", {
              className: "ControllerTesterInfo",
              children: [uU && (0, BU.jsx)("div", {
                children: UU("controller:settingsTesterFamily", {
                  family: eU ? UU(eU.labelKey) : uU.family
                })
              }), uU && (0, BU.jsx)("div", {
                className: "ControllerTesterPadId",
                children: uU.id
              }), !uU && (0, BU.jsx)("div", {
                children: UU("controller:settingsTesterNoPad")
              })]
            }), (uU || KU) && (0, BU.jsx)(Zp.f, {
              className: "ControllerTesterToggle",
              onClick: () => {
                LU(!KU)
              },
              children: UU(KU ? "controller:settingsTesterStop" : "controller:settingsTesterStart")
            })]
          }), uU && !KU && (0, BU.jsx)("div", {
            className: "ControllerSettingsHint",
            children: UU("controller:settingsTesterHint")
          }), KU && (0, BU.jsxs)("div", {
            className: "ControllerTesterBanner",
            children: [(0, BU.jsx)(Hp.b, {
              text: UU("controller:settingsTesterTesting", {
                button: Hp.f
              }),
              glyph: (0, AU.k)("menuBack")
            }), (0, BU.jsx)("div", {
              ref: gU,
              className: "ControllerTesterExitFill"
            })]
          }), (0, BU.jsxs)("div", {
            className: "ControllerTesterBody",
            children: [(0, BU.jsx)(bn, {
              deadzone: FU.left.deadzone,
              dotRef: NU,
              labelKey: FU.left.labelKey
            }), (0, BU.jsx)("div", {
              className: "ControllerTesterButtons",
              children: xU.fb.map((UU => {
                const FU = (0, xU.p)(UU);
                return (0, BU.jsx)("div", {
                  ref: UU => {
                    nU.current[FU] = UU
                  },
                  className: (0, xU.R)(FU) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
                  children: (0, BU.jsx)(Ga, {
                    glyph: UU,
                    family: null === uU || void 0 === uU ? void 0 : uU.family
                  })
                }, UU)
              }))
            }), (0, BU.jsx)(bn, {
              deadzone: FU.right.deadzone,
              dotRef: dU,
              labelKey: FU.right.labelKey
            })]
          })]
        })
      },
      sn = (0, rU.memo)((function() {
        const {
          t: UU
        } = (0, aU.C)(), uU = (0, WU.q)(), [FU, tU] = (0, rU.useState)(!1);
        return (0, rU.useEffect)((() => {
          if (!FU) return;
          const UU = window.setTimeout((() => {
            tU(!1)
          }), wp.xb);
          return () => {
            window.clearTimeout(UU)
          }
        }), [FU]), (0, BU.jsxs)("div", {
          className: "SettingsMenuRightInner ControllerCategory",
          children: [(0, BU.jsx)(Yp, {
            text: UU("controller:settingsLook")
          }), (0, BU.jsx)(Dp, {
            settingKey: "lookSensitivityX",
            label: UU("controller:settingsLookSensitivityX"),
            range: wp.qb,
            format: wp.L
          }), (0, BU.jsx)(Dp, {
            settingKey: "lookSensitivityY",
            label: UU("controller:settingsLookSensitivityY"),
            range: wp.qb,
            format: wp.L
          }), (0, BU.jsx)(Dp, {
            settingKey: "aimLookSensitivity",
            label: UU("controller:settingsAimLookSensitivity"),
            range: wp.o,
            format: wp.L
          }), (0, BU.jsx)(Vp, {
            label: UU("controller:settingsLookCurve"),
            hint: UU("controller:settingsLookCurveHint"),
            options: wp.bb,
            value: uU.lookCurve,
            onChange: UU => {
              (0, WU.o)({
                lookCurve: UU
              })
            }
          }), (0, BU.jsx)(Tp.c, {
            label: UU("controller:settingsInvertLookX"),
            checked: uU.invertLookX,
            onClick: UU => {
              (0, WU.o)({
                invertLookX: UU
              })
            }
          }), (0, BU.jsx)(Tp.c, {
            label: UU("controller:settingsInvertLookY"),
            checked: uU.invertLookY,
            onClick: UU => {
              (0, WU.o)({
                invertLookY: UU
              })
            }
          }), (0, BU.jsx)(Dp, {
            settingKey: "lookDeadzone",
            label: UU("controller:settingsLookDeadzone"),
            range: wp.B,
            format: wp.F
          }), (0, BU.jsx)(nn, {}), (0, BU.jsx)(Yp, {
            text: UU("controller:settingsMovement")
          }), (0, BU.jsx)(Dp, {
            settingKey: "moveDeadzone",
            label: UU("controller:settingsMoveDeadzone"),
            range: wp.B,
            format: wp.F
          }), (0, BU.jsx)(Tp.c, {
            label: UU("controller:settingsAutoSprint"),
            checked: uU.autoSprint,
            onClick: UU => {
              (0, WU.o)({
                autoSprint: UU
              })
            },
            circleInfoText: UU("controller:settingsAutoSprintInfo")
          }), (0, BU.jsx)(Vp, {
            label: UU("controller:settingsSneak"),
            options: wp.tb,
            value: uU.sneakMode,
            onChange: UU => {
              (0, WU.o)({
                sneakMode: UU
              })
            }
          }), (0, BU.jsx)(Yp, {
            text: UU("controller:settingsButtons")
          }), (0, BU.jsx)(Vp, {
            label: UU("controller:settingsPromptFamily"),
            options: wp.gb,
            value: uU.promptFamily,
            onChange: UU => {
              (0, WU.o)({
                promptFamily: UU
              })
            }
          }), (0, BU.jsx)(Tp.c, {
            label: UU("controller:settingsHideButtonHints"),
            checked: uU.hideButtonHints,
            onClick: UU => {
              (0, WU.o)({
                hideButtonHints: UU
              })
            }
          }), (0, BU.jsx)(Tp.c, {
            label: UU("controller:settingsVibration"),
            checked: uU.vibration,
            onClick: UU => {
              (0, WU.o)({
                vibration: UU
              }), UU && pa("preview")
            }
          }), (0, BU.jsx)(Dp, {
            settingKey: "cursorSpeed",
            label: UU("controller:settingsCursorSpeed"),
            range: wp.z,
            format: wp.L
          }), (0, BU.jsx)(Tp.c, {
            label: UU("controller:settingsCursorMagnetism"),
            checked: uU.cursorMagnetism,
            onClick: UU => {
              (0, WU.o)({
                cursorMagnetism: UU
              })
            }
          }), (0, BU.jsx)(Tp.c, {
            label: UU("controller:settingsMenuBackToCategories"),
            checked: uU.menuBackToCategories,
            onClick: UU => {
              (0, WU.o)({
                menuBackToCategories: UU
              })
            }
          }), (0, BU.jsx)(en, {
            layoutSetting: (0, BU.jsxs)(BU.Fragment, {
              children: [AU.h.map((FU => (0, BU.jsx)(Tp.c, {
                label: UU(wp.X[FU]),
                checked: (0, AU.A)(FU, uU),
                onClick: UU => {
                  tU(!(0, AU.J)(FU, UU))
                }
              }, FU))), FU && (0, BU.jsx)("div", {
                className: "PadLayoutRefusedNotice",
                role: "status",
                children: UU("controller:settingsLayoutRefusedToast")
              })]
            })
          }), (0, BU.jsx)(dn, {}), (0, BU.jsx)(Yp, {
            text: UU("controller:settingsAlternatives")
          }), (0, BU.jsx)("div", {
            className: "ControllerSettingsHint",
            children: UU("controller:settingsAlternativesHint")
          }), (0, BU.jsx)(Vp, {
            label: UU("controller:settingsMenuNavigation"),
            hint: UU("controller:settingsMenuNavigationHint"),
            options: wp.eb,
            value: uU.menuNavigation,
            onChange: UU => {
              (0, WU.o)({
                menuNavigation: UU
              })
            }
          }), (0, BU.jsx)(Vp, {
            label: UU("controller:settingsInventoryNavigation"),
            hint: UU("controller:settingsInventoryNavigationHint"),
            options: wp.T,
            value: uU.inventoryNavigation,
            onChange: UU => {
              (0, WU.o)({
                inventoryNavigation: UU
              })
            }
          }), (0, BU.jsx)(Vp, {
            label: UU("controller:settingsQuickChat"),
            hint: UU("controller:settingsQuickChatHint"),
            options: wp.kb,
            value: uU.quickChat,
            onChange: UU => {
              (0, WU.o)({
                quickChat: UU
              })
            }
          }), (0, BU.jsx)(Vp, {
            label: UU("controller:settingsLeaderboardButton"),
            hint: UU("controller:settingsLeaderboardButtonHint"),
            options: wp.Z,
            value: uU.leaderboardButton,
            onChange: UU => {
              (0, WU.o)({
                leaderboardButton: UU
              })
            }
          }), (0, BU.jsx)(Yp, {
            text: UU("controller:settingsTester")
          }), (0, BU.jsx)(vn, {})]
        })
      }));
    (0, aU.d)(tU);
    for (const yn of (0, gU.o)()) yn.connected ? pU.h.handleConnectionEvent(yn) : pU.h.handleDisconnectionEvent(yn);
    const Gn = () => null !== pU.h.getActivePad(),
      Pn = () => aF.getState(),
      hn = () => aF.isSteppingSlots(),
      En = (UU, uU) => {
        const FU = Ua.getFocused();
        Ua.isActive() && FU && UU.contains(FU) && Ua.setFocus(uU, {
          scroll: !1
        })
      }
  },
  10123: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => NU,
      g: () => dU
    });
    var tU = FU(1762),
      aU = FU(1755);
    const gU = {
        "054c": "playstation",
        "057e": "nintendo"
      },
      pU = "28de",
      nU = new Set(["1205"]),
      NU = (UU, uU) => {
        const FU = (0, tU.d)(UU);
        if ((null === FU || void 0 === FU ? void 0 : FU.vendor) === pU) return nU.has(FU.product) ? "steamdeck" : "xbox";
        if (FU && gU[FU.vendor]) return gU[FU.vendor];
        if ((0, aU.c)(UU)) return "nintendo";
        const NU = `${UU} ${null!==uU&&void 0!==uU?uU:""}`.toLowerCase();
        return /dualsense|dualshock|playstation|sony/.test(NU) ? "playstation" : /nintendo|switch|joy-con|pro controller/.test(NU) ? "nintendo" : /steam deck/.test(NU) ? "steamdeck" : "xbox"
      },
      dU = UU => {
        var uU;
        return (null === (uU = (0, tU.d)(UU)) || void 0 === uU ? void 0 : uU.vendor) === pU
      }
  },
  10167: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => dU,
      f: () => nU
    });
    var tU = FU(10120);
    const aU = ["capture", "keyboard", "wheel", "inventory", "cursor", "focus", "gameplay"],
      gU = new Set(["capture", "gameplay"]),
      pU = ["Up", "Down", "Left", "Right"],
      nU = UU => pU.includes(UU),
      NU = .25;
    const dU = new class {
      constructor() {
        this.consumers = new Map, this.activeName = null, this.ld = new Array(tU.bb).fill(!1), this.previousHeld = new Array(tU.bb).fill(!1), this.consumedButtons = new Array(tU.bb).fill(!1), this.suppressedReleases = new Array(tU.bb).fill(!1), this.wakeOwned = new Array(tU.bb).fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.peek = null, this.lastFrame = (0, tU.C)()
      }
      register(UU) {
        return this.consumers.has(UU.name) && console.warn(`Controller consumer "${UU.name}" registered twice; the newer one replaces it.`), this.consumers.set(UU.name, UU), () => {
          var uU;
          this.consumers.get(UU.name) === UU && (this.activeName === UU.name ? (this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()) : (null === (uU = this.peek) || void 0 === uU ? void 0 : uU.over) === UU.name && (this.peek = null), this.consumers.delete(UU.name))
        }
      }
      getActiveConsumerName() {
        return this.activeName
      }
      isButtonHeld(UU) {
        return this.ld[(0, tU.p)(UU)]
      }
      getLastFrame() {
        return this.lastFrame
      }
      clear() {
        this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()
      }
      reset() {
        this.deactivateCurrent(), this.activeName = null, this.ld = new Array(tU.bb).fill(!1), this.previousHeld = new Array(tU.bb).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.lastFrame = (0, tU.C)()
      }
      dispatch(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.lastFrame = UU, this.previousHeld = this.ld, this.ld = (0, tU.v)(UU.values, this.previousHeld);
        for (let gU = 0; gU < tU.bb; gU++) this.suppressedReleases[gU] = !this.ld[gU] && this.consumedButtons[gU], this.ld[gU] || (this.consumedButtons[gU] = !1), this.wakeOwned[gU] && (this.ld[gU] ? (this.consumedButtons[gU] = !0, this.wakeOwned[gU] = !1) : UU.values[gU] < tU.Z && (this.wakeOwned[gU] = !1));
        Math.hypot(UU.leftStick.x, UU.leftStick.y) < NU && (this.leftStickConsumed = !1), Math.hypot(UU.rightStick.x, UU.rightStick.y) < NU && (this.rightStickConsumed = !1);
        const aU = this.pickActive();
        if ((null === aU || void 0 === aU ? void 0 : aU.name) !== this.activeName) {
          var pU, nU, dU, AU, oU, WU;
          const UU = this.activeName,
            uU = {
              left: !this.leftStickConsumed,
              right: !this.rightStickConsumed
            },
            FU = null !== (pU = null === aU || void 0 === aU || null === (nU = aU.peek) || void 0 === nU ? void 0 : nU.call(aU)) && void 0 !== pU ? pU : null,
            gU = null === UU && !!FU && !(null === (dU = this.consumers.get(FU.over)) || void 0 === dU || !dU.onPeekFrame),
            NU = FU && (FU.over === UU || gU) ? FU : null,
            KU = null !== this.peek && this.peek.over === (null === aU || void 0 === aU ? void 0 : aU.name) ? this.peek : null;
          this.deactivateCurrent(null !== NU, null !== KU), this.activeName = null !== (AU = null === aU || void 0 === aU ? void 0 : aU.name) && void 0 !== AU ? AU : null, null === UU || this.handOffPending || this.consumeAllHeld();
          const xU = null === (oU = null !== NU && void 0 !== NU ? NU : KU) || void 0 === oU ? void 0 : oU.stick;
          "left" === xU && uU.left ? this.leftStickConsumed = !1 : "right" === xU && uU.right && (this.rightStickConsumed = !1), this.peek = NU, aU || null === UU ? aU && (null === (WU = this.idleResume) || void 0 === WU ? void 0 : WU.name) === aU.name && (this.idleResume.left && (this.leftStickConsumed = !1), this.idleResume.right && (this.rightStickConsumed = !1)) : this.idleResume = {
            name: UU,
            left: uU.left && this.leftStickConsumed,
            right: uU.right && this.rightStickConsumed
          }, aU && (this.idleResume = null);
          for (let aU = 0; aU < tU.bb; aU++) this.previousHeld[aU] && !this.ld[aU] && (this.suppressedReleases[aU] = !0)
        }
        var KU, xU;
        (this.handOffPending = !1, aU) && (FU && !gU.has(aU.name) && this.consumeWakePress(aU), aU.onFrame(this.buildInput(UU, uU, FU)), this.peek && (null === (KU = this.consumers.get(this.peek.over)) || void 0 === KU || null === (xU = KU.onPeekFrame) || void 0 === xU || xU.call(KU, this.buildInput(UU, uU, !1, this.peek.stick))))
      }
      consumeWakePress(UU) {
        for (let aU = 0; aU < tU.bb; aU++) {
          var uU, FU;
          const gU = tU.fb[aU];
          (null !== (uU = null === (FU = UU.wakePressActs) || void 0 === FU ? void 0 : FU.call(UU, gU)) && void 0 !== uU ? uU : pU.includes(gU)) || (this.ld[aU] ? this.consumedButtons[aU] = !0 : this.lastFrame.values[aU] >= tU.W && (this.wakeOwned[aU] = !0))
        }
      }
      pickActive() {
        for (const UU of aU) {
          const uU = this.consumers.get(UU);
          if (uU && uU.isActive()) return uU
        }
        return null
      }
      deactivateCurrent() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var FU, tU, aU, gU;
        this.activeName && (null === (FU = this.consumers.get(this.activeName)) || void 0 === FU || null === (tU = FU.onDeactivate) || void 0 === tU || tU.call(FU, UU));
        this.peek && !uU && (null === (aU = this.consumers.get(this.peek.over)) || void 0 === aU || null === (gU = aU.onDeactivate) || void 0 === gU || gU.call(aU, !1));
        this.peek = null
      }
      consumeAllHeld() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.idleResume = null;
        for (let aU = 0; aU < tU.bb; aU++) this.ld[aU] && (this.consumedButtons[aU] = !0);
        const {
          leftStick: uU,
          rightStick: FU
        } = this.lastFrame;
        this.leftStickConsumed = "left" !== UU && (this.leftStickConsumed || Math.hypot(uU.x, uU.y) >= NU), this.rightStickConsumed = "right" !== UU && (this.rightStickConsumed || Math.hypot(FU.x, FU.y) >= NU)
      }
      handOffHeldInput() {
        this.handOffPending = !0
      }
      consumeButton(UU) {
        const uU = (0, tU.p)(UU);
        this.ld[uU] && (this.consumedButtons[uU] = !0)
      }
      buildInput(UU, uU, FU, aU) {
        const gU = this.ld,
          pU = this.previousHeld,
          nU = aU ? new Array(tU.bb).fill(!0) : [...this.consumedButtons],
          NU = aU ? nU : [...this.suppressedReleases],
          dU = !this.leftStickConsumed && (!aU || "left" === aU),
          AU = !this.rightStickConsumed && (!aU || "right" === aU);
        return {
          frame: UU,
          dtMs: uU,
          isHeld: UU => {
            const uU = (0, tU.p)(UU);
            return gU[uU] && !nU[uU]
          },
          wasPressed: UU => {
            const uU = (0, tU.p)(UU);
            return gU[uU] && !pU[uU] && !nU[uU]
          },
          wasReleased: UU => {
            const uU = (0, tU.p)(UU);
            return !gU[uU] && pU[uU] && !NU[uU]
          },
          value: uU => {
            const FU = (0, tU.p)(uU);
            return nU[FU] ? 0 : UU.values[FU]
          },
          leftStick: dU ? UU.leftStick : {
            x: 0,
            y: 0
          },
          rightStick: AU ? UU.rightStick : {
            x: 0,
            y: 0
          },
          wokeDevice: FU
        }
      }
    }
  },
  10145: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => oU.d,
      e: () => oU.f,
      i: () => yU,
      k: () => cU,
      o: () => zU,
      q: () => JU
    });
    var tU = FU(55),
      aU = FU(25),
      gU = FU(1789),
      pU = FU(34),
      nU = FU(10152),
      NU = FU(10120),
      dU = FU(10139),
      AU = FU(10113),
      oU = FU(2393),
      WU = FU(10159);
    const KU = {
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
      xU = "controllerSettings",
      LU = ["bindings", "promptFamily", "hideButtonHints", "swapSticks", "swapConfirmBack", "leaderboardButton"],
      eU = ["auto", ...nU.c],
      bU = (UU, uU) => "string" === typeof uU && UU.includes(uU),
      qU = UU => uU => "number" === typeof uU && Number.isFinite(uU) ? (0, WU.y)(uU, UU) : void 0,
      CU = UU => "boolean" === typeof UU ? UU : void 0,
      vU = UU => uU => bU(UU, uU) ? uU : void 0,
      iU = {
        lookSensitivityX: qU(WU.qb),
        lookSensitivityY: qU(WU.qb),
        aimLookSensitivity: qU(WU.o),
        invertLookX: CU,
        invertLookY: CU,
        lookCurve: vU(NU.V),
        lookDeadzone: qU(WU.B),
        moveDeadzone: qU(WU.B),
        swapSticks: CU,
        autoSprint: CU,
        sneakMode: vU(["toggle", "hold"]),
        tapHoldTime: vU(["short", "medium", "long"]),
        attackMode: vU(["hold", "toggle"]),
        promptFamily: vU(eU),
        hideButtonHints: CU,
        vibration: CU,
        cursorSpeed: qU(WU.z),
        cursorMagnetism: CU,
        buttonRepeat: vU(NU.r),
        largePointer: CU,
        menuBackToCategories: CU,
        swapConfirmBack: CU,
        menuNavigation: vU(["hybrid", "focus", "cursor"]),
        inventoryNavigation: vU(["hybrid", "slot", "cursor"]),
        quickChat: vU(["wheel", "off"]),
        leaderboardButton: vU(["shop", "leaderboard"]),
        gyroAiming: CU,
        gyroSensitivity: qU(WU.Q),
        gyroActivation: vU(["always", "aiming", "button"]),
        gyroButton: vU(NU.fb),
        emoteButton: vU(["tapHold", "wheel"])
      },
      sU = [{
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
      GU = UU => {
        const uU = {};
        if ("object" !== typeof UU || null === UU) return uU;
        for (const [FU, tU] of Object.entries(UU)) Object.prototype.hasOwnProperty.call(dU.i, FU) && bU(NU.fb, tU) && (uU[FU] = tU);
        return uU
      },
      PU = UU => {
        const uU = {};
        for (const FU of Object.keys(KU))("bindings" === FU ? Object.keys(UU.bindings).length > 0 : UU[FU] !== KU[FU]) && (uU[FU] = UU[FU]);
        0 !== Object.keys(uU).length ? pU.g.setItem(xU, uU) : pU.g.removeItem(xU)
      };
    let hU = (() => {
        const UU = pU.g.getItem(xU),
          uU = (UU => {
            const uU = "object" === typeof UU && null !== UU ? UU : {},
              FU = {
                ...KU,
                bindings: GU(uU.bindings)
              };
            for (const aU of Object.keys(iU)) {
              const UU = iU[aU](uU[aU]);
              void 0 !== UU && (FU[aU] = UU)
            }
            const tU = Object.keys(uU).filter((UU => !!Object.prototype.hasOwnProperty.call(KU, UU) && ("bindings" === UU ? "object" !== typeof uU.bindings || null === uU.bindings || Object.keys(uU.bindings).length !== Object.keys(FU.bindings).length : FU[UU] !== uU[UU])));
            return tU.length > 0 && console.warn(`Stored controller settings had invalid values, replaced with defaults: ${tU.join(", ")}`), FU
          })(UU);
        return null !== UU && void 0 !== UU && PU(uU), uU
      })(),
      EU = {
        ...hU,
        ...(() => {
          if ("undefined" === typeof window) return {};
          const UU = {},
            uU = new URLSearchParams(window.location.search);
          for (const {
              param: FU,
              key: tU
            }
            of sU) {
            const aU = iU[tU](uU.get(FU));
            void 0 !== aU && (UU[tU] = aU)
          }
          return UU
        })()
      };
    const yU = () => EU,
      cU = () => {
        var UU, uU;
        const FU = yU().promptFamily;
        return "auto" !== FU ? FU : null !== (UU = null === (uU = AU.h.getActivePad()) || void 0 === uU ? void 0 : uU.family) && void 0 !== UU ? UU : "xbox"
      },
      zU = UU => {
        const uU = EU;
        hU = {
          ...hU,
          ...UU
        }, PU(hU), EU = {
          ...EU,
          ...UU
        }, (UU => {
          aU.h.ao(oU.f, EU), LU.some((uU => UU[uU] !== EU[uU])) && aU.h.ao(oU.d, EU)
        })(uU)
      },
      JU = () => {
        const [UU, uU] = (0, tU.useState)(EU);
        return (0, gU.d)(oU.f, uU), UU
      }
  },
  10649: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => aU
    });
    const tU = new Set(["Alt", "AltGraph", "Meta", "OS", "AudioVolumeUp", "AudioVolumeDown", "AudioVolumeMute", "MediaPlayPause", "MediaPlay", "MediaPause", "MediaStop", "MediaTrackNext", "MediaTrackPrevious", "BrowserBack", "BrowserForward", "BrowserHome", "GoBack", "LaunchApplication1", "LaunchApplication2", "LaunchMail", "PrintScreen", "Unidentified"]),
      aU = UU => tU.has(UU)
  },
  10113: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => LU.c,
      h: () => CU
    });
    var tU = FU(10120),
      aU = FU(10123);
    const gU = .1,
      pU = .3;
    class nU {
      constructor() {
        this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
      }
      observe(UU, uU) {
        const FU = null === this.lastMs ? 0 : Math.min(Math.max(0, uU - this.lastMs), 100);
        this.lastMs = uU;
        const tU = Math.hypot(UU.x, UU.y);
        if (tU >= pU) return this.anchor = null, void(this.returning = !0);
        tU >= gU || (this.returning = !1);
        const aU = this.anchor;
        if (!aU || Math.hypot(UU.x - aU.x, UU.y - aU.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
          x: UU.x,
          y: UU.y
        }, this.steadyMs = 0, void(this.anchorLearned = !1);
        if (this.steadyMs += FU, this.steadyMs < 1e3) return;
        const nU = Math.max(tU, Math.hypot(aU.x, aU.y));
        nU < gU ? this.deadzone = 0 : this.returning && (this.deadzone = nU + .05, this.anchorLearned = !0)
      }
      getDeadzone() {
        return this.deadzone
      }
      apply(UU) {
        return Math.hypot(UU.x, UU.y) < this.deadzone ? {
          x: 0,
          y: 0
        } : UU
      }
    }
    const NU = (UU, uU) => {
        var FU, tU;
        return null !== (FU = UU && (null === (tU = Object.getOwnPropertyDescriptor(UU, uU)) || void 0 === tU ? void 0 : tU.get)) && void 0 !== FU ? FU : null
      },
      dU = UU => {
        const uU = UU.vendorName;
        return "string" === typeof uU ? uU : void 0
      },
      AU = ((UU, uU) => {
        const FU = NU(UU, "index"),
          tU = NU(UU, "id"),
          aU = NU(UU, "connected"),
          gU = NU(UU, "mapping"),
          pU = NU(UU, "buttons"),
          nU = NU(UU, "axes"),
          AU = NU(uU, "pressed"),
          oU = NU(uU, "value");
        return FU && tU && aU && gU && pU && nU && AU && oU ? UU => {
          const uU = pU.call(UU),
            NU = nU.call(UU),
            WU = {
              index: Number(FU.call(UU)),
              id: String(tU.call(UU)),
              connected: !0 === aU.call(UU),
              mapping: String(gU.call(UU)),
              buttons: [],
              axes: [],
              vendorName: dU(UU)
            };
          for (let FU = 0; FU < uU.length; FU++) WU.buttons.push({
            pressed: !0 === AU.call(uU[FU]),
            value: Number(oU.call(uU[FU]))
          });
          for (let FU = 0; FU < NU.length; FU++) WU.axes.push(Number(NU[FU]));
          return WU
        } : null
      })("undefined" === typeof Gamepad ? null : Gamepad.prototype, "undefined" === typeof GamepadButton ? null : GamepadButton.prototype),
      oU = "undefined" === typeof Navigator ? null : Navigator.prototype.getGamepads;
    var WU = FU(1747),
      KU = FU(1755);
    const xU = UU => ({
      pressed: UU,
      value: UU ? 1 : 0
    });
    var LU = FU(2393);
    const eU = pU,
      bU = UU => {
        const uU = new Array(tU.bb).fill(0);
        for (let FU = 0; FU < tU.bb && FU < UU.buttons.length; FU++) {
          const aU = UU.buttons[FU];
          uU[FU] = aU.pressed && !(0, tU.R)(FU) ? Math.max(aU.value, tU.G) : aU.value
        }
        return uU
      },
      qU = (UU, uU) => {
        var FU, tU;
        return {
          x: null !== (FU = UU.axes[uU]) && void 0 !== FU ? FU : 0,
          y: null !== (tU = UU.axes[uU + 1]) && void 0 !== tU ? tU : 0
        }
      };
    const CU = new class {
      constructor(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : AU;
        this.readGamepads = UU, this.requireTrustedPads = uU, this.nativeReader = FU, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, this.loggedReadError = !1, this.frameListeners = new Set, this.connectionListeners = new Set, this.anyPadConnected = !1, this.connectedListeners = new Set, this.handleConnectionEvent = UU => {
          UU.isTrusted && this.trustedIndices.add(UU.gamepad.index), this.wake()
        }, this.handleDisconnectionEvent = UU => {
          this.trustedIndices.delete(UU.gamepad.index)
        }, this.Bo = UU => {
          if (this.rafId = 0, !this.running) return;
          const uU = 0 === this.lastTimestampMs ? 16 : Math.min(100, UU - this.lastTimestampMs);
          this.lastTimestampMs = UU;
          try {
            this.poll(UU, uU)
          } finally {
            this.anyPadConnected && (this.rafId = requestAnimationFrame(this.Bo))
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
      onFrame(UU) {
        return this.frameListeners.add(UU), () => {
          this.frameListeners.delete(UU)
        }
      }
      onActivePadChanged(UU) {
        return this.connectionListeners.add(UU), () => {
          this.connectionListeners.delete(UU)
        }
      }
      getActivePad() {
        return this.activeInfo
      }
      hasConnectedPad() {
        return this.anyPadConnected
      }
      onConnectedPadsChanged(UU) {
        return this.connectedListeners.add(UU), () => {
          this.connectedListeners.delete(UU)
        }
      }
      getActiveGamepad() {
        if (!this.activeInfo) return null;
        const UU = this.readPads()[this.activeInfo.index],
          uU = UU ? this.readPad(UU) : null;
        return uU && uU.id === this.activeInfo.id ? UU : null
      }
      poll(UU, uU) {
        var FU, aU;
        const gU = this.readPads();
        let pU = null,
          NU = !1;
        const dU = [],
          AU = Math.max(gU.length, this.slots.length);
        for (let CU = 0; CU < AU; CU++) {
          var oU;
          const uU = CU < gU.length ? gU[CU] : null,
            FU = uU ? this.readPad(uU) : null;
          if (!FU || !FU.connected || !this.isUsable(FU)) {
            this.slots[CU] = null;
            continue
          }
          let aU = this.slots[CU];
          aU && aU.id === FU.id || (aU = {
            id: FU.id,
            ld: [],
            leftSettled: !1,
            rightSettled: !1,
            leftRest: new nU,
            rightRest: new nU
          }, this.slots[CU] = aU);
          const AU = qU(FU, 0),
            WU = qU(FU, 2);
          !aU.leftSettled && Math.hypot(AU.x, AU.y) < eU && (aU.leftSettled = !0), !aU.rightSettled && Math.hypot(WU.x, WU.y) < eU && (aU.rightSettled = !0), aU.leftRest.observe(AU, UU), aU.rightRest.observe(WU, UU);
          const KU = bU(FU),
            xU = (0, tU.v)(KU, aU.ld),
            LU = aU.ld,
            vU = xU.map(((UU, uU) => UU && !LU[uU]));
          aU.ld = xU;
          const iU = {
            pad: FU,
            slot: aU,
            values: KU
          };
          CU === (null === (oU = this.activeInfo) || void 0 === oU ? void 0 : oU.index) && FU.id === this.activeInfo.id ? (pU = iU, NU = vU.includes(!0)) : vU.includes(!0) && dU.push({
            polled: iU,
            rose: vU
          })
        }
        const WU = this.slots.some((UU => null !== UU));
        if (WU !== this.anyPadConnected) {
          this.anyPadConnected = WU;
          for (const UU of this.connectedListeners) UU()
        }
        const KU = null !== (FU = null === (aU = pU) || void 0 === aU ? void 0 : aU.slot.ld) && void 0 !== FU ? FU : [],
          xU = NU ? void 0 : dU.find((UU => {
            let {
              rose: uU
            } = UU;
            return uU.some(((UU, uU) => UU && !KU[uU]))
          }));
        if (xU ? (pU = xU.polled, this.setActive(xU.polled.pad)) : this.activeInfo && !pU && this.setActive(null), !pU || !this.activeInfo) return;
        const LU = ((UU, uU) => {
          let {
            pad: FU,
            slot: aU,
            values: gU
          } = UU;
          const pU = (0, tU.C)(uU);
          return pU.values = gU, aU.leftSettled && (pU.leftStick = aU.leftRest.apply(qU(FU, 0))), aU.rightSettled && (pU.rightStick = aU.rightRest.apply(qU(FU, 2))), pU
        })(pU, UU);
        for (const tU of this.frameListeners) tU(LU, uU, this.activeInfo)
      }
      readPad(UU) {
        const uU = this.readSnapshot(UU);
        return uU && (0, KU.d)(uU) ? (UU => {
          const uU = uU => {
              var FU;
              return null !== (FU = UU.buttons[uU]) && void 0 !== FU ? FU : xU(!1)
            },
            FU = uU => {
              var FU;
              return null !== (FU = UU.axes[uU]) && void 0 !== FU ? FU : 0
            },
            tU = UU.axes.length > 9,
            aU = tU ? (UU => {
              const uU = 0 !== UU;
              return {
                up: uU && (UU >= -1 && UU < -.7 || UU >= .95 && UU <= 1),
                right: uU && UU >= -.75 && UU < -.1,
                down: uU && UU >= -.2 && UU < .45,
                left: uU && UU >= .4 && UU <= 1
              }
            })(FU(9)) : {
              up: FU(5) < -.5,
              down: FU(5) > .5,
              left: FU(4) < -.5,
              right: FU(4) > .5
            };
          return {
            ...UU,
            mapping: "standard",
            buttons: [uU(1), uU(2), uU(0), uU(3), uU(4), uU(5), uU(6), uU(7), uU(8), uU(9), uU(10), uU(11), xU(aU.up), xU(aU.down), xU(aU.left), xU(aU.right), uU(12)],
            axes: [FU(0), FU(1), FU(2), FU(tU ? 5 : 3)]
          }
        })(uU) : uU
      }
      readSnapshot(UU) {
        if (this.nativeReader) try {
          return this.nativeReader(UU)
        } catch {
          if (this.requireTrustedPads) return null
        }
        return this.requireTrustedPads ? null : (UU => {
          const uU = UU;
          return {
            index: uU.index,
            id: uU.id,
            connected: uU.connected,
            mapping: uU.mapping,
            buttons: Array.from(uU.buttons, (UU => ({
              pressed: UU.pressed,
              value: UU.value
            }))),
            axes: Array.from(uU.axes),
            vendorName: dU(UU)
          }
        })(UU)
      }
      isUsable(UU) {
        return !(0, WU.d)(UU.id) && ("standard" !== UU.mapping ? (this.warnedNonStandardIds.has(UU.id) || (this.warnedNonStandardIds.add(UU.id), console.warn(`Controller "${UU.id}" has no standard button mapping, so it is ignored.`)), !1) : !this.requireTrustedPads || this.trustedIndices.has(UU.index))
      }
      setActive(UU) {
        this.activeInfo = UU ? {
          index: UU.index,
          id: UU.id,
          family: (0, aU.c)(UU.id, UU.vendorName)
        } : null;
        for (const uU of this.connectionListeners) uU(this.activeInfo)
      }
      readPads() {
        try {
          return this.readGamepads()
        } catch (UU) {
          return this.loggedReadError || (this.loggedReadError = !0, console.warn("Reading gamepads failed; controller input is unavailable.", UU)), []
        }
      }
      wake() {
        this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.Bo))
      }
    }((() => oU ? oU.call(navigator) : []), !0);
    CU.listenForConnections()
  },
  10736: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => gU,
      h: () => pU,
      j: () => nU,
      k: () => aU
    });
    var tU = FU(10745);
    const aU = UU => {
        const uU = [];
        UU.holdingGun && uU.push({
          kind: "reload"
        }), UU.touchscreenActionButton && uU.push({
          kind: "touchButton",
          label: UU.touchscreenActionButton
        });
        for (const gU of null !== (FU = null === (aU = UU.customButtons) || void 0 === aU ? void 0 : aU.filter(tU.f)) && void 0 !== FU ? FU : []) {
          var FU, aU;
          uU.push({
            kind: "customButton",
            id: gU.id,
            icon: gU.icon,
            description: gU.description
          })
        }
        return uU
      },
      gU = UU => UU.length >= 2,
      pU = UU => "specialAction" !== UU.kind,
      nU = (UU, uU) => {
        if (null === UU || null === uU) return UU === uU;
        if (UU.kind !== uU.kind) return !1;
        switch (UU.kind) {
          case "reload":
            return !0;
          case "specialAction":
            return UU.action === uU.action;
          case "customButton":
            return UU.id === uU.id && UU.icon === uU.icon;
          case "touchButton":
            return UU.label === uU.label
        }
      }
  },
  10663: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => tU
    });
    const tU = {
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
  10730: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => AU,
      g: () => KU,
      i: () => oU,
      m: () => xU
    });
    var tU = FU(55),
      aU = FU(25),
      gU = FU(1789),
      pU = FU(10736),
      nU = FU(10754);
    let NU = null;
    const dU = () => NU,
      AU = UU => {
        (0, pU.j)(NU, UU) || (NU = UU, aU.h.ao(nU.f, NU))
      },
      oU = () => {
        const [UU, uU] = (0, tU.useState)(dU);
        return (0, gU.d)(nU.f, uU), UU
      };
    let WU = !1;
    const KU = UU => {
        UU !== WU && (WU = UU, aU.h.ao(nU.h, UU))
      },
      xU = () => {
        const [UU, uU] = (0, tU.useState)(WU);
        return (0, gU.d)(nU.h, uU), UU
      }
  },
  10766: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => pU,
      g: () => nU
    });
    var tU = FU(25),
      aU = FU(10754);
    let gU = !1;
    const pU = () => gU,
      nU = UU => {
        UU !== gU && (gU = UU, tU.h.ao(aU.j, gU))
      }
  },
  10763: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => nU,
      h: () => NU
    });
    var tU = FU(25),
      aU = FU(10754);
    let gU = null,
      pU = 0;
    const nU = () => gU,
      NU = UU => {
        null === UU && null === gU || (gU = null === UU ? null : {
          id: ++pU,
          holdMs: UU
        }, tU.h.ao(aU.n, gU))
      }
  },
  10754: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => gU,
      f: () => tU,
      h: () => aU,
      j: () => nU,
      n: () => NU,
      p: () => dU,
      r: () => pU
    });
    const tU = "controllerActionHintChanged",
      aU = "controllerActionWheelHintChanged",
      gU = "controllerOpenChat",
      pU = "controllerSneakToggledChanged",
      nU = "controllerAttackLatchedChanged",
      NU = "controllerDropStackHoldChanged",
      dU = "controllerPickBlockHintChanged"
  },
  10773: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => pU,
      e: () => nU
    });
    var tU = FU(25),
      aU = FU(10754);
    let gU = !1;
    const pU = () => gU,
      nU = UU => {
        UU !== gU && (gU = UU, tU.h.ao(aU.p, gU))
      }
  },
  10828: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => pU,
      i: () => nU
    });
    var tU = FU(25),
      aU = FU(10754);
    let gU = !1;
    const pU = () => gU,
      nU = UU => {
        UU !== gU && (gU = UU, tU.h.ao(aU.r, gU))
      }
  },
  10704: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => tU
    });
    class tU {
      constructor() {
        this.downAtMs = null
      }
      update(UU, uU, FU, tU) {
        if (UU) return this.downAtMs = FU, null;
        if (null === this.downAtMs) return null;
        const aU = FU - this.downAtMs >= tU;
        return uU ? aU ? (this.downAtMs = null, "hold") : null : (this.downAtMs = null, aU ? "hold" : "tap")
      }
      release() {
        this.downAtMs = null
      }
    }
  },
  10186: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => oU,
      d: () => WU,
      e: () => nU,
      g: () => CU,
      k: () => qU
    });
    var tU = FU(34),
      aU = FU(10152),
      gU = FU(10120);
    const pU = (() => {
        try {
          return FU(10194)
        } catch {
          return null
        }
      })(),
      nU = [...gU.fb, "LeftStick", "RightStick"],
      NU = new Map,
      dU = {
        xbox: "xbox",
        playstation: "playstation",
        nintendo: "nintendo",
        steamdeck: "steamdeck",
        generic: "xbox"
      },
      AU = (new Set(Object.values(dU)), {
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
      oU = (UU, uU) => {
        var FU, tU;
        return null !== (FU = null === (tU = AU[dU[UU]]) || void 0 === tU ? void 0 : tU[uU]) && void 0 !== FU ? FU : 1
      },
      WU = (UU, uU) => {
        const FU = `./${dU[UU]}/${uU}.svg`;
        let tU = NU.get(FU);
        return void 0 === tU && (tU = pU ? pU(FU) : "", NU.set(FU, tU)), tU
      },
      KU = new Set,
      xU = [],
      LU = UU => {
        if (!KU.has(UU)) {
          KU.add(UU);
          for (const uU of nU) {
            const FU = WU(UU, uU);
            if (FU) {
              const UU = new Image;
              UU.crossOrigin = "anonymous", UU.src = FU, xU.push(UU)
            }
          }
        }
      },
      eU = "controllerGlyphFamily";
    let bU = null;
    const qU = UU => {
        UU !== bU && (bU = UU, tU.g.setItem(eU, UU), LU(UU))
      },
      CU = () => {
        const UU = tU.g.getItem(eU);
        (0, aU.f)(UU) && UU !== bU && (bU = UU, LU(UU))
      }
  },
  10843: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => kU,
      g: () => BU
    });
    var tU = FU(55),
      aU = FU(25),
      gU = FU(1789),
      pU = FU(10132),
      nU = FU(10113),
      NU = FU(10167),
      dU = FU(10145);
    const AU = {
        x: 0,
        y: 0,
        z: 0
      },
      oU = Math.PI / 180,
      WU = UU => Math.hypot(UU.x, UU.y, UU.z),
      KU = (UU, uU) => ({
        x: UU.x * uU,
        y: UU.y * uU,
        z: UU.z * uU
      }),
      xU = (UU, uU) => ({
        x: UU.x + uU.x,
        y: UU.y + uU.y,
        z: UU.z + uU.z
      }),
      LU = (UU, uU) => ({
        x: UU.x - uU.x,
        y: UU.y - uU.y,
        z: UU.z - uU.z
      }),
      eU = UU => {
        const uU = WU(UU);
        return 0 === uU ? AU : KU(UU, 1 / uU)
      },
      bU = UU => ({
        min: {
          ...UU
        },
        max: {
          ...UU
        }
      }),
      qU = (UU, uU) => ({
        min: {
          x: Math.min(UU.min.x, uU.x),
          y: Math.min(UU.min.y, uU.y),
          z: Math.min(UU.min.z, uU.z)
        },
        max: {
          x: Math.max(UU.max.x, uU.x),
          y: Math.max(UU.max.y, uU.y),
          z: Math.max(UU.max.z, uU.z)
        }
      }),
      CU = (UU, uU) => UU.max.x - UU.min.x <= uU && UU.max.y - UU.min.y <= uU && UU.max.z - UU.min.z <= uU;
    class vU {
      constructor() {
        this.bias = AU, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = AU, this.windowSec = 0
      }
      update(UU) {
        const uU = this.gyroRange ? qU(this.gyroRange, UU.gyro) : bU(UU.gyro),
          FU = UU.accel ? this.accelRange ? qU(this.accelRange, UU.accel) : bU(UU.accel) : null;
        if (!CU(uU, 1) || FU && !CU(FU, .01)) return void this.restartWindow(UU);
        if (this.gyroRange = uU, this.accelRange = FU, this.sum = xU(this.sum, KU(UU.gyro, UU.dtSec)), this.windowSec += UU.dtSec, this.windowSec < 1) return;
        const tU = KU(this.sum, 1 / this.windowSec);
        if (WU(tU) > 5) return;
        const aU = LU(tU, this.bias);
        let gU = 0;
        !this.calibrated || this.windowSec >= 3 ? gU = 1 : WU(aU) <= 1 && (gU = Math.min(1, UU.dtSec / 1)), this.bias = xU(this.bias, KU(aU, gU)), this.calibrated = this.calibrated || gU > 0
      }
      correct(UU) {
        return LU(UU, this.bias)
      }
      getBias() {
        return this.bias
      }
      isCalibrated() {
        return this.calibrated
      }
      reset() {
        this.bias = AU, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = AU, this.windowSec = 0
      }
      restartWindow(UU) {
        this.gyroRange = bU(UU.gyro), this.accelRange = UU.accel ? bU(UU.accel) : null, this.sum = AU, this.windowSec = 0
      }
    }
    class iU {
      constructor() {
        this.down = null
      }
      update(UU, uU, FU) {
        const tU = eU(KU(uU, -1));
        if (!this.down) return this.down = tU, tU;
        const aU = KU(UU, oU * FU),
          gU = this.down,
          pU = {
            x: gU.x - (aU.y * gU.z - aU.z * gU.y),
            y: gU.y - (aU.z * gU.x - aU.x * gU.z),
            z: gU.z - (aU.x * gU.y - aU.y * gU.x)
          },
          nU = 0 === WU(tU) ? 0 : Math.min(1, FU / .25);
        var NU, dU;
        return this.down = eU((dU = nU, xU(NU = pU, KU(LU(tU, NU), dU)))), this.down
      }
      reset() {
        this.down = null
      }
    }
    class sU {
      constructor() {
        this.entries = [], this.windowSec = 0
      }
      apply(UU, uU, FU) {
        const tU = Math.hypot(UU, uU),
          aU = Math.max(0, Math.min(1, (tU - 2) / 2)),
          gU = {
            yaw: UU * (1 - aU),
            pitch: uU * (1 - aU),
            dtSec: FU
          };
        for (this.entries.push(gU), this.windowSec += FU; this.entries.length > 1 && this.windowSec - this.entries[0].dtSec >= .125;) this.windowSec -= this.entries[0].dtSec, this.entries.shift();
        let pU = 0,
          nU = 0;
        for (const dU of this.entries) pU += dU.yaw * dU.dtSec, nU += dU.pitch * dU.dtSec;
        const NU = this.windowSec > 0 ? {
          yaw: pU / this.windowSec,
          pitch: nU / this.windowSec
        } : {
          yaw: gU.yaw,
          pitch: gU.pitch
        };
        return {
          yaw: UU * aU + NU.yaw,
          pitch: uU * aU + NU.pitch
        }
      }
      reset() {
        this.entries = [], this.windowSec = 0
      }
    }
    class GU {
      constructor() {
        this.calibrator = new vU, this.gravity = new iU, this.smoother = new sU
      }
      process(UU, uU, FU) {
        const tU = Math.max(0, Math.min(.05, uU));
        this.calibrator.update({
          ...UU,
          dtSec: tU
        });
        const aU = this.calibrator.correct(UU.gyro);
        let gU = aU.y;
        "player" === FU && UU.accel && (gU = ((UU, uU) => {
          const FU = UU.y * uU.y + UU.z * uU.z;
          return -Math.sign(FU) * Math.min(1.41 * Math.abs(FU), Math.hypot(UU.y, UU.z))
        })(aU, this.gravity.update(aU, UU.accel, tU)));
        const pU = this.smoother.apply(gU, aU.x, tU),
          nU = ((UU, uU) => {
            const FU = Math.hypot(UU, uU);
            if (FU >= 1) return {
              yaw: UU,
              pitch: uU
            };
            const tU = FU / 1;
            return {
              yaw: UU * tU,
              pitch: uU * tU
            }
          })(pU.yaw, pU.pitch);
        return {
          yawDeg: nU.yaw * tU,
          pitchDeg: nU.pitch * tU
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
    const PU = (UU, uU) => {
      var FU, tU, aU;
      const gU = uU * oU,
        pU = null !== (FU = UU.beta) && void 0 !== FU ? FU : 0,
        nU = null !== (tU = UU.gamma) && void 0 !== tU ? tU : 0;
      return {
        x: pU * Math.cos(gU) - nU * Math.sin(gU),
        y: pU * Math.sin(gU) + nU * Math.cos(gU),
        z: null !== (aU = UU.alpha) && void 0 !== aU ? aU : 0
      }
    };
    var hU = FU(10851);
    class EU {
      constructor(UU, uU, FU) {
        this.hid = UU, this.sink = uU, this.onControllersChanged = FU, this.controllers = new Map, this.running = !1, this.openedCount = 0, this.opening = new Set, this.disconnectedWhileOpening = new Set, this.switchPacketCounter = 0, this.onConnect = UU => {
          this.openController(UU.device).catch((UU => {
            console.warn("Could not open motion controller", UU)
          }))
        }, this.onDisconnect = UU => {
          this.opening.has(UU.device) && this.disconnectedWhileOpening.add(UU.device);
          const uU = this.controllers.get(UU.device);
          uU && (this.forget(uU), this.onControllersChanged())
        }
      }
      async start() {
        if (this.running) return;
        this.running = !0, this.hid.addEventListener("connect", this.onConnect), this.hid.addEventListener("disconnect", this.onDisconnect);
        const UU = await this.hid.getDevices();
        for (const uU of UU) await this.openController(uU).catch((UU => {
          console.warn("Could not open motion controller", UU)
        }))
      }
      stop() {
        this.running = !1, this.hid.removeEventListener("connect", this.onConnect), this.hid.removeEventListener("disconnect", this.onDisconnect);
        for (const UU of [...this.controllers.values()]) this.forget(UU);
        this.onControllersChanged()
      }
      async request() {
        const UU = await this.hid.requestDevice({
          filters: hU.k
        });
        let uU = 0;
        for (const FU of UU) await this.openController(FU).catch((UU => {
          console.warn("Could not open motion controller", UU), uU++
        }));
        return uU
      }
      async hasGrantedController() {
        return (await this.hid.getDevices()).some((UU => null !== (0, hU.d)(UU.vendorId, UU.productId)))
      }
      getConnectedKinds() {
        return [...this.controllers.values()].map((UU => UU.kind))
      }
      forget(UU) {
        UU.device.removeEventListener("inputreport", UU.onReport), this.controllers.get(UU.device) === UU && this.controllers.delete(UU.device)
      }
      async openController(UU) {
        const uU = (0, hU.d)(UU.vendorId, UU.productId);
        if (!uU || !this.running || this.controllers.has(UU) || this.opening.has(UU)) return;
        this.opening.add(UU);
        let FU = !1;
        try {
          UU.opened || await UU.open()
        } finally {
          this.opening.delete(UU), FU = this.disconnectedWhileOpening.delete(UU)
        }
        if (FU) return void UU.close().catch((UU => {
          console.debug("Could not close an unplugged motion controller", UU)
        }));
        if (!this.running) return;
        const tU = {
          device: UU,
          kind: uU,
          lastClock: null,
          lastEventMs: null,
          lastReadingMs: -1 / 0,
          openedOrder: this.openedCount++,
          onReport: UU => {
            this.onReport(tU, UU)
          }
        };
        this.controllers.set(UU, tU), UU.addEventListener("inputreport", tU.onReport), this.onControllersChanged();
        try {
          await this.enableMotion(tU)
        } catch (aU) {
          console.warn(`Could not turn on motion for ${uU}`, aU), this.controllers.get(UU) === tU && (this.forget(tU), this.onControllersChanged())
        }
      }
      async enableMotion(UU) {
        let {
          device: uU,
          kind: FU
        } = UU;
        if ((0, hU.h)(FU))
          for (const tU of hU.B[FU]) await uU.receiveFeatureReport(tU).catch((UU => {
            console.debug(`Motion controller feature report ${tU} unavailable`, UU)
          }));
        else
          for (let tU = 0; tU < 2; tU++)
            for (const {
                subcommand: UU,
                args: FU
              }
              of hU.D) await uU.sendReport(hU.H, (0, hU.c)(this.switchPacketCounter++, UU, FU)), await new Promise((UU => {
              setTimeout(UU, 60)
            }))
      }
      onReport(UU, uU) {
        const FU = (0, hU.u)(UU.kind, uU.reportId, uU.data, UU.device.productId);
        if (!FU) return;
        const tU = null === UU.lastEventMs ? 0 : (uU.timeStamp - UU.lastEventMs) / 1e3;
        UU.lastEventMs = uU.timeStamp;
        let aU = FU.dtSec;
        if (null !== aU && tU > 0 && (aU = Math.max(.001, Math.min(.017, tU / FU.readings.length))), null === aU && null !== FU.sensorClock && (0, hU.h)(UU.kind)) {
          const uU = (0, hU.y)(UU.kind, UU.lastClock, FU.sensorClock);
          UU.lastClock = FU.sensorClock, aU = 0 === uU ? null : uU
        }
        if (UU.lastReadingMs = uU.timeStamp, this.isPreferred(UU, uU.timeStamp))
          for (const pU of FU.readings) {
            var gU;
            this.sink(pU, null !== (gU = aU) && void 0 !== gU ? gU : tU, `hid${UU.openedOrder}`)
          }
      }
      isPreferred(UU, uU) {
        const FU = UU => 1e6 * hU.q[UU.kind] + UU.openedOrder;
        for (const tU of this.controllers.values())
          if (tU !== UU && uU - tU.lastReadingMs < 500 && FU(tU) < FU(UU)) return !1;
        return !0
      }
    }
    var yU = FU(101);
    const cU = () => DeviceMotionEvent,
      zU = () => "undefined" !== typeof window && "undefined" !== typeof DeviceMotionEvent && window.isSecureContext && (0, yU.isMobile)(),
      JU = () => {
        var UU;
        const uU = null === (UU = window.screen.orientation) || void 0 === UU ? void 0 : UU.angle;
        return "number" === typeof uU ? uU : "number" === typeof window.orientation ? window.orientation : 0
      };
    class SU {
      constructor(UU, uU) {
        this.sink = UU, this.onStateChanged = uU, this.state = "off", this.lastEventMs = null, this.noSensorTimer = null, this.wanted = !1, this.permissionRequest = null, this.granted = !1, this.onGesture = () => {
          this.requestPermission().catch((UU => {
            console.warn("Could not enable the motion sensor", UU)
          }))
        }, this.onMotion = UU => {
          const uU = UU.rotationRate;
          if (!uU || null === uU.alpha && null === uU.beta && null === uU.gamma) return;
          const FU = null === this.lastEventMs ? 0 : (UU.timeStamp - this.lastEventMs) / 1e3;
          this.lastEventMs = UU.timeStamp, this.clearNoSensorTimer(), this.setState("on"), this.sink({
            gyro: PU(uU, JU()),
            accel: null
          }, FU, "phone")
        }
      }
      getState() {
        return this.state
      }
      start() {
        if (this.wanted = !0, "off" === this.state) return "function" !== typeof cU().requestPermission || this.granted ? void this.listen() : (this.setState("needsPermission"), void this.armGestureRequest())
      }
      requestPermission() {
        return this.permissionRequest || (this.permissionRequest = this.askPermission().finally((() => {
          this.permissionRequest = null
        }))), this.permissionRequest
      }
      async askPermission() {
        const UU = cU().requestPermission;
        if (!this.wanted) return;
        if ("function" !== typeof UU) return void this.listen();
        let uU;
        this.disarmGestureRequest();
        try {
          uU = await UU.call(DeviceMotionEvent)
        } catch (FU) {
          throw this.wanted && "needsPermission" === this.state && this.armGestureRequest(), FU
        }
        this.wanted && ("granted" === uU ? (this.granted = !0, this.listen()) : this.setState("denied"))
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
      setState(UU) {
        this.state !== UU && (this.state = UU, this.onStateChanged())
      }
    }
    const ZU = "controllerGyroStatusChanged",
      jU = {
        uH: 0,
        nH: 0
      },
      QU = UU => {
        var uU, FU;
        return "undefined" === typeof document || (null === (uU = null === (FU = document.featurePolicy) || void 0 === FU ? void 0 : FU.allowsFeature(UU)) || void 0 === uU || uU)
      };
    class rU {
      constructor() {
        this.processor = new GU, this.hid = void 0, this.hidBlocked = void 0, this.phone = void 0, this.phoneBlocked = void 0, this.source = null, this.pendingYawDeg = 0, this.pendingPitchDeg = 0, this.lastDrainMs = -1 / 0, this.lastHidReadingMs = -1 / 0, this.running = !1, this.phoneRunning = !1, this.syncWithSettings = UU => {
          const uU = UU.gyroAiming && nU.h.hasConnectedPad();
          var FU, tU;
          uU !== this.phoneRunning && (this.phoneRunning = uU, uU ? null === (FU = this.phone) || void 0 === FU || FU.start() : null === (tU = this.phone) || void 0 === tU || tU.stop());
          if (UU.gyroAiming !== this.running) {
            var aU, gU;
            if (this.running = UU.gyroAiming, this.running) null === (aU = this.hid) || void 0 === aU || aU.start().catch((UU => {
              console.warn("Could not open motion controllers", UU)
            }));
            else null === (gU = this.hid) || void 0 === gU || gU.stop(), this.processor.reset(), this.source = null, this.discardPending();
            this.publishStatus()
          }
        }, this.publishStatus = () => {
          aU.h.ao(ZU, this.getStatus())
        };
        const UU = (() => {
            var UU;
            return "undefined" !== typeof navigator && window.isSecureContext && null !== (UU = navigator.hid) && void 0 !== UU ? UU : null
          })(),
          uU = QU("hid");
        this.hidBlocked = null !== UU && !uU, this.hid = UU && uU ? new EU(UU, ((UU, uU, FU) => {
          this.lastHidReadingMs = performance.now(), this.feed(UU, uU, "player", FU)
        }), this.publishStatus) : null;
        const FU = QU("accelerometer") && QU("gyroscope");
        this.phoneBlocked = zU() && !FU, this.phone = zU() && FU ? new SU(((UU, uU, FU) => {
          performance.now() - this.lastHidReadingMs >= 500 && this.feed(UU, uU, "local", FU)
        }), this.publishStatus) : null, aU.h.subscribe(dU.e, this.syncWithSettings), nU.h.onConnectedPadsChanged((() => {
          this.syncWithSettings((0, dU.i)()), this.publishStatus()
        })), this.syncWithSettings((0, dU.i)())
      }
      isSupported() {
        return null !== this.hid || null !== this.phone
      }
      getStatus() {
        var UU, uU, FU, tU;
        return {
          hidSupported: null !== this.hid,
          hidBlocked: this.hidBlocked,
          phoneSupported: null !== this.phone,
          phoneBlocked: this.phoneBlocked,
          controllers: null !== (UU = null === (uU = this.hid) || void 0 === uU ? void 0 : uU.getConnectedKinds()) && void 0 !== UU ? UU : [],
          phoneMotion: null !== (FU = null === (tU = this.phone) || void 0 === tU ? void 0 : tU.getState()) && void 0 !== FU ? FU : "off",
          padConnected: nU.h.hasConnectedPad()
        }
      }
      async connectController() {
        return this.hid ? this.hid.request() : 0
      }
      async connectControllerIfNoneGranted() {
        this.hid && !await this.hid.hasGrantedController() && await this.hid.request()
      }
      async allowPhoneMotion() {
        var UU;
        await (null === (UU = this.phone) || void 0 === UU ? void 0 : UU.requestPermission())
      }
      drainLookDelta() {
        const UU = performance.now();
        UU - this.lastDrainMs > 500 && this.discardPending(), this.lastDrainMs = UU;
        const uU = {
          yawDeg: this.pendingYawDeg,
          pitchDeg: this.pendingPitchDeg
        };
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0;
        const FU = (0, dU.i)();
        return FU.gyroAiming && (UU => {
          let {
            activation: uU,
            isHeld: FU,
            useButton: tU,
            gyroButton: aU
          } = UU;
          return "always" === uU || FU("aiming" === uU ? tU : aU)
        })({
          activation: FU.gyroActivation,
          isHeld: UU => NU.b.isButtonHeld(UU),
          useButton: (0, pU.k)("use"),
          gyroButton: FU.gyroButton
        }) ? ((UU, uU) => ({
          uH: -UU.yawDeg * uU * oU,
          nH: -UU.pitchDeg * uU * oU
        }))(uU, FU.gyroSensitivity) : jU
      }
      discardPending() {
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0
      }
      injectMotion(UU, uU) {
        this.feed(UU, uU, "local", "injected")
      }
      getCalibration() {
        return this.processor.getCalibration()
      }
      feed(UU, uU, FU, tU) {
        this.source !== tU && (this.processor.reset(), this.source = tU);
        const aU = this.processor.process(UU, uU, FU);
        this.pendingYawDeg += aU.yawDeg, this.pendingPitchDeg += aU.pitchDeg
      }
    }
    let IU = null;
    const kU = () => (IU || (IU = new rU), IU),
      BU = () => {
        const [UU, uU] = (0, tU.useState)((() => kU().getStatus()));
        return (0, gU.d)(ZU, uU), (0, tU.useEffect)((() => {
          uU(kU().getStatus())
        }), []), UU
      }
  },
  10851: (UU, uU, FU) => {
    FU.d(uU, {
      B: () => GU,
      D: () => sU,
      H: () => CU,
      c: () => iU,
      d: () => NU,
      h: () => tU,
      k: () => nU,
      n: () => dU,
      q: () => AU,
      u: () => qU,
      y: () => eU
    });
    const tU = UU => "dualShock4" === UU || "dualSense" === UU,
      aU = 1356,
      gU = 1406,
      pU = [{
        vendorId: aU,
        productId: 1476,
        kind: "dualShock4"
      }, {
        vendorId: aU,
        productId: 2508,
        kind: "dualShock4"
      }, {
        vendorId: aU,
        productId: 2976,
        kind: "dualShock4"
      }, {
        vendorId: aU,
        productId: 3302,
        kind: "dualSense"
      }, {
        vendorId: aU,
        productId: 3570,
        kind: "dualSense"
      }, {
        vendorId: gU,
        productId: 8201,
        kind: "switchPro"
      }, {
        vendorId: gU,
        productId: 8198,
        kind: "joyConLeft"
      }, {
        vendorId: gU,
        productId: 8199,
        kind: "joyConRight"
      }],
      nU = pU.map((UU => {
        let {
          vendorId: uU,
          productId: FU
        } = UU;
        return {
          vendorId: uU,
          productId: FU
        }
      })),
      NU = (UU, uU) => {
        var FU, tU;
        return null !== (FU = null === (tU = pU.find((FU => FU.vendorId === UU && FU.productId === uU))) || void 0 === tU ? void 0 : tU.kind) && void 0 !== FU ? FU : null
      },
      dU = {
        dualShock4: "DualShock 4",
        dualSense: "DualSense",
        switchPro: "Switch Pro Controller",
        joyConLeft: "Joy-Con (L)",
        joyConRight: "Joy-Con (R)"
      },
      AU = {
        dualSense: 0,
        dualShock4: 0,
        switchPro: 0,
        joyConRight: 1,
        joyConLeft: 2
      },
      oU = 2e3 / 32767,
      WU = 1 / 8192,
      KU = 936 / 13371,
      xU = (UU, uU, FU) => ({
        x: UU.getInt16(uU, !0) * FU,
        y: UU.getInt16(uU + 2, !0) * FU,
        z: UU.getInt16(uU + 4, !0) * FU
      }),
      LU = UU => 0 === UU.x && 0 === UU.y && 0 === UU.z,
      eU = (UU, uU, FU) => null === uU ? null : "dualShock4" === UU ? 16 * (FU - uU & 65535) / 3 / 1e6 : (FU - uU >>> 0) / 3 / 1e6,
      bU = (UU, uU) => "joyConRight" === uU ? {
        x: UU.y,
        y: -UU.z,
        z: -UU.x
      } : {
        x: -UU.y,
        y: UU.z,
        z: -UU.x
      },
      qU = (UU, uU, FU, aU) => tU(UU) ? ((UU, uU, FU, tU) => {
        const aU = ((UU, uU, FU) => "dualShock4" === UU ? 1 === uU && FU >= 63 ? 0 : 17 === uU && FU >= 65 ? 2 : null : 1 === uU && FU >= 62 ? 0 : 49 === uU && FU >= 63 ? 1 : null)(UU, uU, FU.byteLength);
        if (null === aU) return null;
        if (2976 === tU && 1 === uU && 0 !== (4 & FU.getUint8(30))) return null;
        const gU = aU + ("dualShock4" === UU ? 12 : 15),
          pU = xU(FU, gU, oU),
          nU = xU(FU, gU + 6, WU);
        return LU(pU) && LU(nU) ? null : {
          readings: [{
            gyro: pU,
            accel: nU
          }],
          dtSec: null,
          sensorClock: "dualShock4" === UU ? FU.getUint16(aU + 9, !0) : FU.getUint32(aU + 27, !0)
        }
      })(UU, uU, FU, aU) : ((UU, uU, FU) => {
        if (48 !== uU && 49 !== uU || FU.byteLength < 48) return null;
        const tU = [];
        for (let aU = 0; aU < 3; aU++) {
          const uU = xU(FU, 12 + 12 * aU, 244e-6),
            gU = xU(FU, 18 + 12 * aU, KU);
          if (LU(gU) && LU(uU)) return null;
          tU.push({
            gyro: bU(gU, UU),
            accel: bU(uU, UU)
          })
        }
        return {
          readings: tU,
          dtSec: .005,
          sensorClock: null
        }
      })(UU, uU, FU),
      CU = 1,
      vU = [0, 1, 64, 64, 0, 1, 64, 64],
      iU = (UU, uU, FU) => new Uint8Array([15 & UU, ...vU, uU, ...FU]),
      sU = [{
        subcommand: 64,
        args: [1]
      }, {
        subcommand: 3,
        args: [48]
      }],
      GU = {
        dualShock4: [2, 5],
        dualSense: [5]
      }
  },
  10172: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => rU,
      f: () => fU,
      g: () => sU,
      j: () => KU.m,
      l: () => BU,
      o: () => kU,
      q: () => GU,
      s: () => MU,
      u: () => KU.v,
      w: () => KU.z,
      z: () => lU,
      C: () => KU.D,
      G: () => SU
    });
    var tU = FU(55),
      aU = FU(22),
      gU = FU(25),
      pU = FU(1789),
      nU = FU(1565),
      NU = FU(10145),
      dU = FU(10181),
      AU = FU(10123),
      oU = FU(10113),
      WU = FU(10186),
      KU = FU(1727),
      xU = FU(10120),
      LU = FU(10649),
      eU = FU(5846),
      bU = FU(121);
    class qU {
      constructor(UU) {
        this.deps = UU, this.pads = new Map
      }
      observe(UU, uU, FU) {
        if (!this.deps.touchOnly) return;
        const tU = this.pads.get(uU.id);
        "proven" !== tU && FU ? (this.pads.set(uU.id, "proven"), void 0 !== tU && this.deps.onReleased(uU, UU, UU.timestampMs - tU)) : void 0 === tU && (this.pads.set(uU.id, UU.timestampMs), this.deps.onHeld(uU, UU)), this.deps.setMayHide("proven" === this.pads.get(uU.id))
      }
    }
    const CU = UU => UU.values.flatMap(((UU, uU) => UU >= xU.W ? [String(uU)] : [])).join(",") || "none",
      vU = (UU, uU, tU, aU, gU) => {
        const pU = (0, KU.i)(),
          nU = document.visibilityState,
          NU = document.hasFocus(),
          dU = "ld" === UU ? "touch HUD pad held" : "touch HUD pad released";
        Promise.all([Promise.resolve().then((() => FU(4753))), Promise.resolve().then((() => FU(1583))), Promise.resolve().then((() => FU(147)))]).then((FU => {
          let [{
            logControllerHudHoldToGtag: AU
          }, {
            logClientLineFromEveryPage: oU
          }, {
            siteUsed: WU
          }] = FU;
          AU(UU, uU.family, null === gU ? void 0 : Math.round(gU / 1e3)), oU(dU, iU(uU, tU, aU, gU, pU, nU, NU, WU))
        }), (() => {}))
      },
      iU = (UU, uU, FU, tU, aU, gU, pU, nU) => {
        var NU;
        const dU = {
          pad_id: UU.id.slice(0, 120),
          pad_family: UU.family,
          pad_mapping: null !== (NU = null === FU || void 0 === FU ? void 0 : FU.mapping) && void 0 !== NU ? NU : "unread",
          pad_axes: FU ? String(FU.axes.length) : "unread",
          pad_buttons: FU ? String(FU.buttons.length) : "unread",
          pressed: CU(uU),
          ms_since_touch: null === aU ? "none" : String(Math.round(uU.timestampMs - aU)),
          visibility: gU,
          focused: String(pU),
          site: nU
        };
        return null !== tU && (dU.held_ms = String(Math.round(tU))), dU
      };
    const sU = UU => !UU.repeat && !(0, LU.d)(UU.key),
      GU = "PadHidesCursor";
    let PU = !1;
    const hU = UU => {
        UU !== PU && (PU = UU, document.documentElement.classList.toggle(GU, UU))
      },
      EU = new class {
        constructor() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
        observe(UU) {
          let uU = !1,
            FU = !1;
          UU.values.forEach(((UU, tU) => {
            const aU = UU >= (this.buttonsDown[tU] ? xU.Z : xU.W);
            aU && !this.buttonsDown[tU] && (uU = !0, FU = !0), this.buttonsDown[tU] = aU
          }));
          return [UU.leftStick, UU.rightStick].forEach(((UU, tU) => {
            const aU = this.stickAnchors[tU];
            Math.hypot(UU.x, UU.y) < (aU ? xU.Z : .3) ? this.stickAnchors[tU] = null : (!aU || Math.hypot(UU.x - aU.x, UU.y - aU.y) >= .3) && (this.stickAnchors[tU] = {
              x: UU.x,
              y: UU.y
            }, uU = !0, FU ||= !aU)
          })), uU && (this.lastActivityMs = UU.timestampMs), this.onlyMovedOn = uU && !FU, uU
        }
        wasOnlyMoveOn() {
          return this.onlyMovedOn
        }
        isHolding(UU) {
          return !(UU - this.lastActivityMs >= 1e3) && (this.buttonsDown.some((UU => UU)) || this.stickAnchors.some((UU => null !== UU)))
        }
        isStickOffRest() {
          return this.stickAnchors.some((UU => null !== UU))
        }
        reset() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
      },
      yU = (cU = () => oU.h.getActiveGamepad(), new qU({
        touchOnly: "touchOnly" === (0, bU.d)(),
        setMayHide: KU.x,
        onHeld: (UU, uU) => {
          vU("ld", UU, uU, cU(), null)
        },
        onReleased: (UU, uU, FU) => {
          vU("released", UU, uU, cU(), FU)
        }
      }));
    var cU;
    let zU = null,
      JU = !1;
    const SU = () => JU;
    let ZU = null,
      jU = !1,
      QU = null;
    const rU = () => QU;
    let IU = !1;
    const kU = (UU, uU) => {
        if (!EU.observe(UU)) return !1;
        if (yU.observe(UU, uU, EU.isStickOffRest()), IU && EU.wasOnlyMoveOn() && !(0, KU.m)()) return !1;
        IU = !1, JU = !1;
        const FU = !(0, KU.m)();
        return FU && (zU = UU, QU = !PU && jU && ZU ? {
          ...ZU
        } : null), jU = !1, (0, KU.v)("gamepad"), hU(!0), (0, WU.k)((0, NU.k)()), FU
      },
      BU = UU => !(0, KU.m)() || UU === zU,
      MU = () => {
        EU.reset()
      },
      XU = () => {
        const UU = aU.d.get("activeInputDevice"),
          uU = "gamepad" === UU ? oU.h.getActivePad() : null;
        return {
          device: UU,
          inGame: (0, nU.C)(),
          padMovesMouse: null !== uU && (0, AU.g)(uU.id)
        }
      },
      RU = UU => {
        document.pointerLockElement ? ZU = null : (ZU ??= {
          x: 0,
          y: 0
        }, ZU.x = UU.clientX, ZU.y = UU.clientY)
      },
      fU = () => {
        const UU = new eU.b,
          uU = uU => {
            UU.reset(), IU = !1, (0, KU.v)(uU)
          },
          FU = UU => {
            if (UU.isTrusted) {
              if (UU instanceof KeyboardEvent) {
                if ((0, KU.s)(UU), !sU(UU)) return;
                JU = !0
              }
              if (UU instanceof PointerEvent && "touch" === UU.pointerType) return ZU = null, void uU("touch");
              UU instanceof PointerEvent && (RU(UU), jU = !0), ("pointerdown" !== UU.type || (UU => {
                let {
                  device: uU,
                  inGame: FU,
                  padMovesMouse: tU
                } = UU;
                return !("gamepad" === uU && tU && FU)
              })(XU())) && uU("keyboardMouse")
            }
          },
          tU = UU => {
            UU.isTrusted && (ZU = null, uU("touch"))
          },
          pU = UU => {
            UU.isTrusted && "touch" !== UU.pointerType && !UU.relatedTarget && (ZU = null)
          },
          nU = FU => {
            if (!FU.isTrusted || "touch" === FU.pointerType) return;
            RU(FU);
            const tU = FU.movementX || 0,
              gU = FU.movementY || 0;
            if (0 === tU && 0 === gU) return;
            if (jU = !0, hU(!1), "keyboardMouse" === aU.d.get("activeInputDevice")) return;
            const pU = EU.isHolding(FU.timeStamp),
              nU = XU(),
              NU = (UU => {
                let {
                  device: uU,
                  inGame: FU,
                  padMovesMouse: tU,
                  padHolding: aU
                } = UU;
                return ("gamepad" !== uU || !tU) && "keyboardMouse" !== uU && (FU || !aU)
              })({
                ...nU,
                inGame: nU.inGame && (0, dU.f)(),
                padHolding: pU
              });
            NU && UU.add(tU, gU, FU.timeStamp) && (uU("keyboardMouse"), IU = EU.isStickOffRest())
          },
          NU = UU => {
            hU("gamepad" === UU)
          },
          AU = {
            capture: !0,
            passive: !0
          };
        window.addEventListener("keydown", FU, AU), window.addEventListener("pointerdown", FU, AU), window.addEventListener("wheel", FU, AU), window.addEventListener("touchstart", tU, AU), window.addEventListener("pointermove", nU, AU), window.addEventListener("pointerout", pU, AU);
        const oU = gU.h.subscribe("appManagerUpdated|activeInputDevice", NU);
        return NU(aU.d.get("activeInputDevice")), () => {
          window.removeEventListener("keydown", FU, AU), window.removeEventListener("pointerdown", FU, AU), window.removeEventListener("wheel", FU, AU), window.removeEventListener("touchstart", tU, AU), window.removeEventListener("pointermove", nU, AU), window.removeEventListener("pointerout", pU, AU), ZU = null, gU.h.unsubscribe(oU), hU(!1)
        }
      },
      lU = () => {
        const [UU, uU] = (0, tU.useState)(NU.k);
        return (0, pU.d)(NU.d, (() => {
          uU((0, NU.k)())
        })), (0, pU.d)(oU.e, (() => {
          uU((0, NU.k)())
        })), UU
      }
  },
  10152: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => tU,
      f: () => aU
    });
    const tU = ["xbox", "playstation", "nintendo", "steamdeck", "generic"],
      aU = UU => tU.includes(UU)
  },
  10688: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => pU,
      h: () => gU,
      i: () => NU,
      j: () => nU
    });
    var tU = FU(1789),
      aU = FU(1740);
    const gU = "controllerInventoryCursorChanged",
      pU = {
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
      nU = () => {
        var UU, uU;
        return (0, tU.h)(gU, null !== (UU = null === (uU = (0, aU.h)()) || void 0 === uU ? void 0 : uU.getInventoryCursorState()) && void 0 !== UU ? UU : pU)
      },
      NU = () => {
        var UU, uU;
        return null !== (UU = null === (uU = (0, aU.h)()) || void 0 === uU ? void 0 : uU.isPadSteppingSlots()) && void 0 !== UU && UU
      }
  },
  10685: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => WU,
      f: () => nU,
      g: () => NU,
      h: () => pU,
      j: () => gU,
      m: () => AU,
      o: () => oU
    });
    let tU = null;
    const aU = new Set,
      gU = UU => (tU = UU, () => {
        if (tU === UU) {
          tU = null;
          for (const UU of aU) UU()
        }
      }),
      pU = UU => (aU.add(UU), () => {
        aU.delete(UU)
      }),
      nU = () => tU,
      NU = () => null !== tU;
    let dU = null;
    const AU = UU => {
        dU = UU
      },
      oU = () => {
        const UU = dU;
        return dU = null, UU
      },
      WU = (UU, uU) => {
        var FU, tU;
        return null !== (FU = null !== (tU = UU.find((UU => UU.element === uU))) && void 0 !== tU ? tU : UU.find((UU => UU.element.contains(uU)))) && void 0 !== FU ? FU : null
      }
  },
  10694: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => gU,
      i: () => pU
    });
    var tU = FU(55);
    const aU = new WeakMap,
      gU = UU => {
        var uU, FU;
        return null !== (uU = null === (FU = aU.get(UU)) || void 0 === FU ? void 0 : FU.current) && void 0 !== uU ? uU : null
      },
      pU = (UU, uU) => {
        const FU = (0, tU.useRef)(uU);
        FU.current = uU;
        const gU = (0, tU.useRef)(null);
        (0, tU.useEffect)((() => {
          const uU = UU.current,
            tU = gU.current;
          uU !== tU && (tU && aU.get(tU) === FU && aU.delete(tU), gU.current = uU, uU && aU.set(uU, FU))
        })), (0, tU.useEffect)((() => () => {
          const UU = gU.current;
          UU && aU.get(UU) === FU && aU.delete(UU), gU.current = null
        }), [])
      }
  },
  10820: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => nU,
      c: () => dU,
      e: () => oU,
      h: () => AU,
      k: () => NU,
      l: () => KU
    });
    var tU = FU(25),
      aU = FU(2393),
      gU = FU(1740),
      pU = FU(1727);
    const nU = UU => {
        var uU, FU;
        return (0, pU.m)() && null !== (uU = null === (FU = (0, gU.h)()) || void 0 === FU ? void 0 : FU.getGlyphForNoaAction(UU)) && void 0 !== uU ? uU : null
      },
      NU = "controllerGlyph:",
      dU = UU => {
        var uU, FU;
        return null !== (uU = null === (FU = (0, gU.h)()) || void 0 === FU ? void 0 : FU.getPadGlyphIconName(UU)) && void 0 !== uU ? uU : `${NU}xbox/${UU}`
      },
      AU = UU => UU.startsWith(NU),
      oU = UU => {
        var uU, FU;
        return AU(UU) && null !== (uU = null === (FU = (0, gU.h)()) || void 0 === FU ? void 0 : FU.getPadGlyphIconUrl(UU)) && void 0 !== uU ? uU : null
      },
      WU = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", pU.e, aU.d, aU.c],
      KU = UU => {
        const uU = WU.map((uU => tU.h.subscribe(uU, UU)));
        return () => {
          for (const UU of uU) tU.h.unsubscribe(UU)
        }
      }
  },
  10181: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => dU,
      f: () => AU,
      i: () => NU,
      m: () => nU
    });
    var tU = FU(22),
      aU = FU(1999),
      gU = FU(2163);
    const pU = new Map,
      nU = (UU, uU) => (pU.has(UU) && console.warn(`Gameplay blocker "${UU}" registered twice; the newer one replaces it.`), pU.set(UU, uU), () => {
        pU.get(UU) === uU && pU.delete(UU)
      }),
      NU = () => (0, gU.e)(document.activeElement),
      dU = function() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const [uU, FU] of pU)
          if (!UU.includes(uU) && FU()) return uU;
        return null
      },
      AU = function() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return "inGame" === tU.d.get("gameState") && (!(0, aU.n)() && (!NU() && null === dU(UU)))
      }
  },
  10120: (UU, uU, FU) => {
    FU.d(uU, {
      C: () => gU,
      G: () => oU,
      H: () => CU,
      L: () => zU,
      N: () => vU,
      O: () => bU,
      R: () => eU,
      V: () => dU,
      W: () => WU,
      Z: () => KU,
      bb: () => aU,
      e: () => SU,
      fb: () => tU,
      gb: () => sU,
      i: () => cU,
      kb: () => yU,
      lb: () => JU,
      m: () => AU,
      n: () => NU,
      p: () => nU,
      pb: () => iU,
      r: () => PU,
      v: () => qU,
      y: () => GU
    });
    const tU = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "View", "Menu", "LS", "RS", "Up", "Down", "Left", "Right", "Home"],
      aU = tU.length,
      gU = function() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return {
          values: new Array(aU).fill(0),
          leftStick: {
            x: 0,
            y: 0
          },
          rightStick: {
            x: 0,
            y: 0
          },
          timestampMs: UU
        }
      },
      pU = Object.fromEntries(tU.map(((UU, uU) => [UU, uU]))),
      nU = UU => pU[UU],
      NU = function(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .95;
        const tU = Math.hypot(UU.x, UU.y);
        if (tU <= uU) return {
          x: 0,
          y: 0
        };
        const aU = Math.min(1, (tU - uU) / Math.max(1e-4, FU - uU));
        return {
          x: UU.x / tU * aU,
          y: UU.y / tU * aU
        }
      },
      dU = ["exponential", "linear", "boost"],
      AU = (UU, uU) => {
        const FU = Math.hypot(UU.x, UU.y);
        if (0 === FU) return {
          x: 0,
          y: 0
        };
        const tU = ((UU, uU) => {
          const FU = Math.max(0, Math.min(1, UU));
          return "linear" === uU ? FU : FU * FU
        })(FU, uU);
        return {
          x: UU.x / FU * tU,
          y: UU.y / FU * tU
        }
      },
      oU = .5,
      WU = .3,
      KU = .2,
      xU = nU("LT"),
      LU = nU("RT"),
      eU = UU => UU === xU || UU === LU,
      bU = (UU, uU) => {
        const FU = nU(uU);
        return eU(FU) ? UU[FU] > .35 : UU[FU] >= oU
      },
      qU = (UU, uU) => UU.map(((UU, FU) => eU(FU) ? uU[FU] ? UU > .35 : UU >= .55 : UU >= oU)),
      CU = ["Up", "Down", "Left", "Right"],
      vU = UU => CU.includes(UU),
      iU = function(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .5;
        return Math.hypot(UU.x, UU.y) < uU ? null : Math.abs(UU.x) > Math.abs(UU.y) ? UU.x > 0 ? "Right" : "Left" : UU.y > 0 ? "Down" : "Up"
      },
      sU = {
        initialDelayMs: 350,
        intervalMs: 120
      },
      GU = {
        initialDelayMs: 350,
        intervalMs: 150
      },
      PU = ["default", "slow", "off"],
      hU = 800,
      EU = 250,
      yU = (UU, uU) => "off" === uU ? null : "slow" === uU ? {
        initialDelayMs: Math.max(UU.initialDelayMs, hU),
        intervalMs: Math.max(UU.intervalMs, EU)
      } : UU;
    class cU {
      constructor(UU) {
        this.readTiming = UU, this.ld = !1, this.timing = null, this.nextFireMs = 0
      }
      update(UU, uU) {
        return UU ? this.ld ? !!(this.timing && uU >= this.nextFireMs) && (this.nextFireMs = uU + this.timing.intervalMs, !0) : (this.ld = !0, this.timing = this.readTiming(), this.nextFireMs = uU + (null !== (FU = null === (tU = this.timing) || void 0 === tU ? void 0 : tU.initialDelayMs) && void 0 !== FU ? FU : 0), !0) : (this.ld = !1, !1);
        var FU, tU
      }
      reset() {
        this.ld = !1
      }
    }
    const zU = {
        initialDelayMs: 350,
        intervalMs: 80
      },
      JU = {
        initialDelayMs: 400,
        intervalMs: 90
      };
    class SU {
      constructor(UU) {
        this.timer = UU, this.direction = null
      }
      update(UU, uU) {
        return UU !== this.direction && (this.timer.reset(), this.direction = UU), this.timer.update(null !== UU, uU) ? UU : null
      }
      reset() {
        this.timer.reset(), this.direction = null
      }
    }
  },
  10698: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => aU,
      f: () => gU
    });
    let tU = -1 / 0;
    const aU = () => {
        tU = performance.now()
      },
      gU = UU => performance.now() - tU < UU
  },
  10656: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => pU,
      d: () => gU
    });
    var tU = FU(10145),
      aU = FU(10120);
    const gU = UU => (0, aU.kb)(UU, (0, tU.i)().buttonRepeat),
      pU = UU => new aU.i((() => gU(UU)))
  },
  10161: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => NU,
      g: () => gU,
      j: () => nU
    });
    var tU = FU(25),
      aU = FU(10145);
    const gU = (UU, uU) => "OpenShop" === UU ? "shop" === uU : "OpenLobbyLeaderboard" !== UU || "leaderboard" === uU;
    let pU = !1;
    const nU = UU => {
        UU !== pU && (pU = UU, tU.h.ao(aU.d, (0, aU.i)()))
      },
      NU = () => ((UU, uU) => "shop" === UU && uU ? "shop" : "leaderboard")((0, aU.i)().leaderboardButton, pU)
  },
  10159: (UU, uU, FU) => {
    FU.d(uU, {
      B: () => nU,
      D: () => iU,
      F: () => WU,
      I: () => KU,
      L: () => oU,
      P: () => vU,
      Q: () => dU,
      T: () => bU,
      X: () => EU,
      Z: () => CU,
      bb: () => LU,
      e: () => jU,
      eb: () => eU,
      gb: () => xU,
      i: () => rU,
      kb: () => qU,
      l: () => yU,
      mb: () => JU,
      o: () => pU,
      qb: () => gU,
      r: () => hU,
      s: () => GU,
      tb: () => sU,
      u: () => SU,
      w: () => ZU,
      xb: () => QU,
      y: () => AU,
      z: () => NU,
      zb: () => PU
    });
    var tU = FU(10139),
      aU = FU(10120);
    const gU = {
        min: 25,
        max: 500,
        step: 5
      },
      pU = {
        min: 25,
        max: 100,
        step: 5
      },
      nU = {
        min: 0,
        max: .4,
        step: .01
      },
      NU = {
        min: 25,
        max: 300,
        step: 5
      },
      dU = {
        min: .5,
        max: 6,
        step: .1
      },
      AU = (UU, uU) => {
        if (!Number.isFinite(UU)) return uU.min;
        const FU = uU.min + Math.round((UU - uU.min) / uU.step) * uU.step,
          tU = Math.min(uU.max, Math.max(uU.min, FU));
        return Math.round(1e3 * tU) / 1e3
      },
      oU = UU => `${Math.round(UU)}%`,
      WU = UU => oU(100 * UU),
      KU = UU => `${UU.toFixed(1)}\xd7`,
      xU = [{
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
      LU = [{
        value: "exponential",
        labelKey: "controller:settingsCurveExponential"
      }, {
        value: "linear",
        labelKey: "controller:settingsCurveLinear"
      }, {
        value: "boost",
        labelKey: "controller:settingsCurveBoost"
      }],
      eU = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "focus",
        labelKey: "controller:settingsMenuNavFocus"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      bU = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "slot",
        labelKey: "controller:settingsInventoryNavSlot"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      qU = [{
        value: "wheel",
        labelKey: "controller:settingsQuickChatWheel"
      }, {
        value: "off",
        labelKey: "controller:settingsQuickChatOff"
      }],
      CU = [{
        value: "shop",
        labelKey: "controller:settingsLeaderboardButtonShop"
      }, {
        value: "leaderboard",
        labelKey: "controller:settingsLeaderboardButtonLeaderboard"
      }],
      vU = [{
        value: "always",
        labelKey: "controller:settingsGyroAlways"
      }, {
        value: "aiming",
        labelKey: "controller:settingsGyroWhileAiming"
      }, {
        value: "button",
        labelKey: "controller:settingsGyroWhileButton"
      }],
      iU = [{
        value: "tapHold",
        labelKey: "controller:settingsEmoteButtonTapHold"
      }, {
        value: "wheel",
        labelKey: "controller:settingsEmoteButtonWheel"
      }],
      sU = [{
        value: "toggle",
        labelKey: "controller:settingsSneakToggle"
      }, {
        value: "hold",
        labelKey: "controller:settingsSneakHold"
      }],
      GU = [{
        value: "default",
        labelKey: "controller:settingsButtonRepeatDefault"
      }, {
        value: "slow",
        labelKey: "controller:settingsButtonRepeatSlow"
      }, {
        value: "off",
        labelKey: "controller:settingsButtonRepeatOff"
      }],
      PU = [{
        value: "short",
        labelKey: "controller:settingsTapHoldShort"
      }, {
        value: "medium",
        labelKey: "controller:settingsTapHoldMedium"
      }, {
        value: "long",
        labelKey: "controller:settingsTapHoldLong"
      }],
      hU = [{
        value: "hold",
        labelKey: "controller:settingsAttackHold"
      }, {
        value: "toggle",
        labelKey: "controller:settingsAttackToggle"
      }],
      EU = {
        southpaw: "controller:settingsLayoutSouthpaw",
        triggersSwapped: "controller:settingsLayoutTriggersSwapped"
      },
      yU = {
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
      cU = {
        gameplay: "controller:settingsGroupGameplay",
        menu: "controller:settingsGroupMenus",
        inventory: "controller:settingsGroupInventory",
        keyboard: "controller:settingsGroupKeyboard"
      },
      zU = [{
        kind: "fixed",
        stick: "move",
        labelKey: "controller:settingsActionMove"
      }, {
        kind: "fixed",
        stick: "look",
        labelKey: "controller:settingsActionLook"
      }],
      JU = tU.g.map((UU => {
        let {
          group: uU,
          actions: FU
        } = UU;
        const tU = FU.map((UU => ({
          kind: "action",
          action: UU
        })));
        return {
          titleKey: cU[uU],
          rows: "gameplay" === uU ? [...zU, ...tU] : tU
        }
      })),
      SU = aU.fb.filter((UU => "Home" !== UU)),
      ZU = 1e4;
    class jU {
      constructor(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
        this.cancelButton = UU, this.openButton = uU, this.accepts = FU, this.startMs = null, this.ignoredUntilMs = new Map, this.cancelDownAtMs = null
      }
      update(UU, uU) {
        var FU;
        this.updateIgnored(UU, uU);
        const tU = uU - (null !== (FU = this.startMs) && void 0 !== FU ? FU : uU) >= 250;
        for (const aU of SU)
          if (aU !== this.cancelButton && tU && !this.ignoredUntilMs.has(aU) && UU.wasPressed(aU) && this.accepts(aU)) return {
            kind: "bind",
            button: aU
          };
        if (this.ignoredUntilMs.has(this.cancelButton)) return null;
        if (UU.wasPressed(this.cancelButton)) {
          if (!this.accepts(this.cancelButton)) return {
            kind: "cancel"
          };
          this.cancelDownAtMs = uU
        }
        return null === this.cancelDownAtMs ? null : UU.isHeld(this.cancelButton) && uU - this.cancelDownAtMs >= 700 ? (this.cancelDownAtMs = null, {
          kind: "bind",
          button: this.cancelButton
        }) : UU.wasReleased(this.cancelButton) ? (this.cancelDownAtMs = null, {
          kind: "cancel"
        }) : null
      }
      getBindHoldProgress(UU) {
        return null === this.cancelDownAtMs ? 0 : Math.min(1, (UU - this.cancelDownAtMs) / 700)
      }
      updateIgnored(UU, uU) {
        if (null === this.startMs) {
          this.startMs = uU;
          for (const uU of SU) UU.isDown(uU) && this.ignoredUntilMs.set(uU, 1 / 0);
          this.openButton && !this.ignoredUntilMs.has(this.openButton) && this.ignoredUntilMs.set(this.openButton, uU + 250)
        }
        for (const [FU, tU] of this.ignoredUntilMs) {
          const aU = UU.isDown(FU);
          tU === 1 / 0 ? aU || FU !== this.openButton ? aU || this.ignoredUntilMs.delete(FU) : this.ignoredUntilMs.set(FU, uU + 250) : uU >= tU ? this.ignoredUntilMs.delete(FU) : aU && this.ignoredUntilMs.set(FU, 1 / 0)
        }
      }
    }
    const QU = 6e3;
    class rU {
      constructor() {
        this.downAtMs = null, this.pressesAtMs = []
      }
      update(UU, uU) {
        let {
          pressed: FU,
          ld: tU
        } = UU;
        if (FU) {
          const UU = this.pressesAtMs.at(-1);
          if (this.pressesAtMs = void 0 !== UU && uU - UU < 1500 ? [...this.pressesAtMs, uU] : [uU], this.pressesAtMs.length >= 3) return 1
        }
        return tU ? (this.downAtMs ??= uU, Math.min(1, (uU - this.downAtMs) / 1500)) : (this.downAtMs = null, 0)
      }
    }
  },
  10709: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => gU,
      h: () => aU
    });
    let tU = null;
    const aU = function(UU) {
        const uU = {
          cycle: UU,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return tU = uU, () => {
          tU === uU && (tU = null)
        }
      },
      gU = () => {
        var UU;
        return null !== (UU = tU) && void 0 !== UU && UU.canCycle() ? tU.cycle : null
      }
  },
  6641: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => gU,
      f: () => pU
    });
    var tU = FU(55);
    const aU = new WeakMap,
      gU = UU => {
        var uU;
        const FU = UU.closest("[data-pad-slider]");
        return FU && null !== (uU = aU.get(FU)) && void 0 !== uU ? uU : null
      },
      pU = (UU, uU) => {
        const FU = (0, tU.useRef)(uU);
        FU.current = uU, (0, tU.useEffect)((() => {
          if (UU.current) return ((UU, uU) => (aU.set(UU, uU), () => {
            aU.get(UU) === uU && aU.delete(UU)
          }))(UU.current, {
            adjust: UU => {
              FU.current.adjust(UU)
            },
            setFraction: UU => {
              FU.current.setFraction(UU)
            },
            endDrag: () => {
              FU.current.endDrag()
            }
          })
        }), [UU])
      }
  },
  10809: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => aU,
      d: () => pU,
      h: () => gU,
      l: () => tU,
      n: () => nU,
      r: () => dU,
      u: () => AU
    });
    const tU = "controllerActionWheelOpen",
      aU = "controllerActionWheelAim",
      gU = "controllerActionWheelCommit",
      pU = "controllerActionWheelClose",
      nU = "controllerActionWheelPick";
    let NU = !1;
    const dU = () => NU,
      AU = UU => {
        NU = UU
      }
  },
  10806: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => gU,
      f: () => aU
    });
    let tU = 0;
    const aU = () => {
        tU++
      },
      gU = () => tU
  },
  10706: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => NU,
      g: () => aU,
      j: () => pU,
      n: () => gU,
      p: () => tU,
      t: () => dU
    });
    const tU = "controllerQuickChatWheelOpen",
      aU = "controllerQuickChatWheelAim",
      gU = "controllerQuickChatWheelCommit",
      pU = "controllerQuickChatWheelClose";
    let nU = !1;
    const NU = () => nU,
      dU = UU => {
        nU = UU
      }
  },
  10721: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => gU,
      g: () => aU
    });
    var tU = FU(25);
    const aU = "localBlockBroken";

    function gU() {
      return {
        onPlayerChangeBlock(UU, uU, FU, gU, pU, nU) {
          "Air" === nU && tU.h.ao(aU)
        }
      }
    }
  },
  10712: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => aU
    });
    var tU = FU(1506);

    function aU(UU, uU) {
      var FU, aU;
      try {
        const FU = (0, tU.e)();
        if ("function" === typeof FU) {
          const tU = new FU(UU, uU);
          if (tU.type === UU) return tU
        }
      } catch {}
      const gU = document.createEvent("Event");
      return gU.initEvent(UU, null !== (FU = null === uU || void 0 === uU ? void 0 : uU.bubbles) && void 0 !== FU && FU, null !== (aU = null === uU || void 0 === uU ? void 0 : uU.cancelable) && void 0 !== aU && aU), gU
    }
  },
  10777: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => pU
    });
    var tU = FU(10783),
      aU = FU(721),
      gU = FU(147);

    function pU(UU) {
      var uU, FU;
      if ((0, aU.Q)(UU)) return !0;
      const pU = null !== (uU = null === (FU = gU.siteUsedData[gU.siteUsed]) || void 0 === FU ? void 0 : FU.adConfig.showRewardedAds) && void 0 !== uU && uU;
      for (const aU in UU) {
        const uU = UU[aU];
        if (null !== uU && void 0 !== uU && uU.items)
          for (const UU in uU.items)
            if ((0, tU.g)(uU.items[UU], pU)) return !1
      }
      return !0
    }
  },
  10814: () => {},
  10199: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/A.926fb88933484dfbde14.svg"
  },
  10203: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/B.9f5ec099f78f84e44427.svg"
  },
  10207: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  10214: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  10220: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/LB.3a20b15927b55d5d8b60.svg"
  },
  10227: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  10233: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/LT.9fdc5e69011b9d41f50a.svg"
  },
  10241: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  10243: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10251: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/Menu.c903a662eb685211e52e.svg"
  },
  10260: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/RB.bba470ddb76ceec5d168.svg"
  },
  10268: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  10277: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/RT.e5a9fbcc3c79550111ca.svg"
  },
  10286: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  10290: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10296: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  10300: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/View.0c9378b5d720a636d50d.svg"
  },
  10302: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/X.c9377519af94e6dce1d7.svg"
  },
  10304: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/Y.62d8c17731dd2e172426.svg"
  },
  10311: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/A.958a6de9474f8d0c9caf.svg"
  },
  10319: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/B.d05958bfa88a1162b47a.svg"
  },
  10323: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/Down.db68fb3980768eb54671.svg"
  },
  10328: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  10331: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/LB.37a3c5128c958ec2a0c2.svg"
  },
  10339: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/LS.15b0cc5bf3f2fe7bbd8b.svg"
  },
  10346: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/LT.5412ae5222c69f8c833f.svg"
  },
  10353: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/Left.4457b2895ce94a5df32e.svg"
  },
  10362: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10365: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/Menu.1e8427f8133c9d456c53.svg"
  },
  10374: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/RB.c96c4aa2590209e930c7.svg"
  },
  10377: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/RS.8d70d147cf1ab136e845.svg"
  },
  10385: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/RT.1e4691bb5a7c049693df.svg"
  },
  10394: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/Right.a1e101413040c540b879.svg"
  },
  10397: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10406: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/Up.7544a65ad4f611a55775.svg"
  },
  10408: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/View.003cae39de89cae0b9d8.svg"
  },
  10415: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/X.d88b6e62dd8fb4bda32a.svg"
  },
  10422: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/Y.428d3e70775877892f82.svg"
  },
  10430: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  10439: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  10443: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  10451: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/Home.ea8b009cfa9562aa644e.svg"
  },
  10455: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/LB.f283d355d22fc107d6d6.svg"
  },
  10459: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  10467: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/LT.13e66c122e7ee04bb876.svg"
  },
  10474: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  10483: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10485: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/Menu.90fc4e918900eb5062a0.svg"
  },
  10488: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/RB.918a7f16dc054d96b6f3.svg"
  },
  10496: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  10500: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/RT.a0523211130959598bed.svg"
  },
  10503: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  10505: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10508: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  10517: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/View.0bc952e292c28c3baac2.svg"
  },
  10524: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  10531: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  },
  10534: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  10540: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  10546: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  10553: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/Home.8898f76b20962fe52ab7.svg"
  },
  10559: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/LB.689ba3703ae248f2e4cc.svg"
  },
  10566: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  10570: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/LT.9c2d10d335ab5c590525.svg"
  },
  10573: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  10581: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10589: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/Menu.9e485791ea97009871ca.svg"
  },
  10593: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/RB.7ee5ce48dd551f993f80.svg"
  },
  10602: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  10604: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/RT.903ecadc55a9e9e00f07.svg"
  },
  10611: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  10616: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10618: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  10625: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/View.3c5eeb34f0413bde4a65.svg"
  },
  10633: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  10640: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);