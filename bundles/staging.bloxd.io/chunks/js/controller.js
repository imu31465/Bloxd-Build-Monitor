export const id = 37;
export const ids = [37];
export const modules = {
  9964: (UU, oU, yU) => {
    var qU = {
      "./nintendo/A.svg": 9971,
      "./nintendo/B.svg": 9973,
      "./nintendo/Down.svg": 9982,
      "./nintendo/Home.svg": 9986,
      "./nintendo/LB.svg": 9994,
      "./nintendo/LS.svg": 10001,
      "./nintendo/LT.svg": 10005,
      "./nintendo/Left.svg": 10012,
      "./nintendo/LeftStick.svg": 10017,
      "./nintendo/Menu.svg": 10026,
      "./nintendo/RB.svg": 10033,
      "./nintendo/RS.svg": 10035,
      "./nintendo/RT.svg": 10042,
      "./nintendo/Right.svg": 10046,
      "./nintendo/RightStick.svg": 10055,
      "./nintendo/Up.svg": 10057,
      "./nintendo/View.svg": 10066,
      "./nintendo/X.svg": 10069,
      "./nintendo/Y.svg": 10075,
      "./playstation/A.svg": 10080,
      "./playstation/B.svg": 10086,
      "./playstation/Down.svg": 10092,
      "./playstation/Home.svg": 10097,
      "./playstation/LB.svg": 10099,
      "./playstation/LS.svg": 10105,
      "./playstation/LT.svg": 10109,
      "./playstation/Left.svg": 10118,
      "./playstation/LeftStick.svg": 10122,
      "./playstation/Menu.svg": 10126,
      "./playstation/RB.svg": 10129,
      "./playstation/RS.svg": 10138,
      "./playstation/RT.svg": 10144,
      "./playstation/Right.svg": 10150,
      "./playstation/RightStick.svg": 10153,
      "./playstation/Up.svg": 10160,
      "./playstation/View.svg": 10165,
      "./playstation/X.svg": 10172,
      "./playstation/Y.svg": 10181,
      "./steamdeck/A.svg": 10183,
      "./steamdeck/B.svg": 10188,
      "./steamdeck/Down.svg": 10193,
      "./steamdeck/Home.svg": 10201,
      "./steamdeck/LB.svg": 10206,
      "./steamdeck/LS.svg": 10212,
      "./steamdeck/LT.svg": 10220,
      "./steamdeck/Left.svg": 10227,
      "./steamdeck/LeftStick.svg": 10232,
      "./steamdeck/Menu.svg": 10241,
      "./steamdeck/RB.svg": 10247,
      "./steamdeck/RS.svg": 10256,
      "./steamdeck/RT.svg": 10265,
      "./steamdeck/Right.svg": 10269,
      "./steamdeck/RightStick.svg": 10273,
      "./steamdeck/Up.svg": 10279,
      "./steamdeck/View.svg": 10283,
      "./steamdeck/X.svg": 10291,
      "./steamdeck/Y.svg": 10294,
      "./xbox/A.svg": 10301,
      "./xbox/B.svg": 10303,
      "./xbox/Down.svg": 10305,
      "./xbox/Home.svg": 10312,
      "./xbox/LB.svg": 10317,
      "./xbox/LS.svg": 10326,
      "./xbox/LT.svg": 10328,
      "./xbox/Left.svg": 10337,
      "./xbox/LeftStick.svg": 10344,
      "./xbox/Menu.svg": 10350,
      "./xbox/RB.svg": 10357,
      "./xbox/RS.svg": 10362,
      "./xbox/RT.svg": 10371,
      "./xbox/Right.svg": 10378,
      "./xbox/RightStick.svg": 10384,
      "./xbox/Up.svg": 10386,
      "./xbox/View.svg": 10395,
      "./xbox/X.svg": 10401,
      "./xbox/Y.svg": 10410
    };

    function RU(UU) {
      var oU = DU(UU);
      return yU(oU)
    }

    function DU(UU) {
      if (!yU.o(qU, UU)) {
        var oU = new Error("Cannot find module '" + UU + "'");
        throw oU.code = "MODULE_NOT_FOUND", oU
      }
      return qU[UU]
    }
    RU.keys = function() {
      return Object.keys(qU)
    }, RU.resolve = DU, UU.exports = RU, RU.id = 9964
  },
  10549: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => HU,
      c: () => GU,
      f: () => YU
    });
    var qU = yU(68),
      RU = yU(5910),
      DU = yU(1369),
      VU = yU(1793),
      kU = yU(28),
      MU = yU(5280),
      ZU = yU(3453),
      nU = yU(1493),
      TU = yU(3990),
      hU = yU(2335),
      PU = yU(2385),
      pU = yU(1440),
      mU = yU(21),
      CU = yU(1980),
      wU = yU(1350),
      KU = yU.n(wU),
      FU = yU(10557),
      eU = yU(10559),
      lU = yU(10562),
      sU = yU(10466),
      rU = yU(10566),
      aU = yU(4335),
      OU = (yU(10571), yU(1548));
    let JU = null;

    function GU() {
      return null !== JU
    }

    function YU() {
      return "pad" === JU
    }

    function QU() {
      return "inGame" === mU.e.get("gameState") && !(0, CU.j)()
    }

    function AU(UU) {
      return (0, eU.z)(UU, nU.n, eU.f, eU.i, eU.k)
    }
    const HU = (0, qU.memo)((function() {
      const {
        t: UU
      } = (0, pU.J)(), {
        userContext: oU
      } = (0, DU.c)(), [yU, mU] = (0, qU.useState)(null), [wU, GU] = (0, qU.useState)(null), YU = (0, qU.useRef)(null), HU = (0, qU.useCallback)((UU => {
        YU.current = UU, GU(UU)
      }), []), bU = (0, qU.useRef)(0), xU = (0, qU.useRef)(null), NU = (0, qU.useRef)({
        x: 0,
        y: 0
      }), [zU, vU] = (0, qU.useState)(0), tU = (0, qU.useMemo)((() => function(UU) {
        const oU = [];
        for (let qU = 0; qU < nU.n; qU++) {
          var yU;
          oU.push(null !== (yU = UU[qU]) && void 0 !== yU ? yU : null)
        }
        return oU
      }((0, TU.l)(oU.getPlayerCosmetics().emote))), [oU, zU]);
      (0, PU.c)("cosmeticsUpdated", (UU => {
        UU.some((UU => UU.local && "emote" === UU.hR)) && vU((UU => UU + 1))
      }));
      const gU = (0, qU.useRef)(!1),
        LU = (0, qU.useCallback)((function(UU) {
          let oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          "pad" === UU && (0, lU.h)(), gU.current = oU, NU.current = {
            x: 0,
            y: 0
          }, HU(null), mU(UU)
        }), [HU]),
        IU = (0, qU.useCallback)((() => {
          mU(null), HU(null), NU.current = {
            x: 0,
            y: 0
          }
        }), [HU]),
        BU = (0, qU.useCallback)((UU => {
          if (Date.now() < bU.current) return;
          const oU = (0, ZU.h)(UU),
            yU = !!oU.holdUntilMove,
            qU = yU ? 600 : Math.ceil(1e3 * oU.animation.animation_length / ZU.b) + 200;
          bU.current = Date.now() + qU, xU.current = UU, hU.gameBridge.send("playEmote", UU), hU.gameBridge.send("applyTemporaryThirdPerson", yU ? {} : {
            durationMs: qU
          })
        }), []);
      (0, VU.i)("requestToggleEmoteWheel", (() => {
        null === yU ? QU() && LU("click") : IU()
      })), (0, VU.i)("requestEmoteWheelHoldOpen", (() => {
        null === yU && QU() && LU((0, FU.b)() ? "hold" : "click")
      })), (0, VU.i)("requestEmoteWheelPadOpen", (UU => {
        null !== yU || !QU() || (0, sU.b)() || (0, rU.r)() || LU("pad", UU)
      })), (0, VU.i)("requestEmoteRepeatLast", (() => {
        if (null !== yU || !QU() || (0, sU.b)() || (0, rU.r)()) return;
        const UU = xU.current;
        null !== UU && tU.includes(UU) ? BU(UU) : LU("pad", !0)
      }));
      const jU = () => {
        const UU = YU.current,
          oU = null !== UU ? tU[UU] : null;
        null !== oU && "pad" === yU && Date.now() < bU.current || (IU(), null !== oU && BU(oU))
      };
      (0, VU.i)("emoteWheelPadAim", (UU => {
        if ("pad" !== yU) return;
        const oU = (0, eU.M)(UU, nU.n, YU.current);
        HU(null !== oU && null !== tU[oU] ? oU : null)
      })), (0, VU.i)("requestEmoteWheelPadCommit", (UU => {
        "pad" !== yU || UU && gU.current || jU()
      })), (0, VU.i)("appManagerUpdated|activeInputDevice", (UU => {
        null !== yU && "pad" === yU !== ("gamepad" === UU) && IU()
      })), (0, qU.useLayoutEffect)((() => (JU = yU, (0, MU.B)("emoteWheel", "pad" === yU), kU.m.MT(MU.r), () => {
        JU = null, (0, MU.B)("emoteWheel", !1), kU.m.MT(MU.r)
      })), [yU]), (0, VU.i)("requestEmoteWheelHoldRelease", (() => {
        "hold" === yU && jU()
      })), (0, VU.i)("requestEmoteWheelClose", (() => {
        null !== yU && IU()
      })), (0, VU.i)("appManagerUpdated|gameState", (UU => {
        "inGame" !== UU && IU()
      }));
      const SU = () => {
        (0, CU.j)() && IU()
      };
      if ((0, VU.i)("appManagerUpdated|openEverythingMenuName", SU), (0, VU.i)("appManagerUpdated|openInGameMenuName", SU), (0, VU.i)("pointerLockUpdate", (UU => {
          UU || "hold" !== yU || IU()
        })), (0, qU.useEffect)((() => {
          if (null === yU) return;
          const UU = UU => {
            "Escape" === UU.key && (UU.stopImmediatePropagation(), UU.preventDefault(), IU())
          };
          return document.addEventListener("keydown", UU, !0), () => {
            document.removeEventListener("keydown", UU, !0)
          }
        }), [yU, IU]), (0, RU.e)(!0, "click" === yU, "EmoteWheelOverlay"), (0, qU.useEffect)((() => {
          if ("hold" === yU) return hU.gameBridge.send("holdEmoteWheel", !0), () => {
            hU.gameBridge.send("holdEmoteWheel", !1)
          }
        }), [yU]), (0, qU.useEffect)((() => {
          if ("hold" !== yU) return;
          const UU = parseFloat(window.getComputedStyle(document.documentElement).fontSize),
            oU = eU.v * UU,
            qU = eU.s * UU,
            RU = UU => {
              let yU = NU.current.x + UU.movementX,
                RU = NU.current.y + UU.movementY;
              const DU = Math.hypot(yU, RU);
              if (DU > oU) {
                const UU = oU / DU;
                yU *= UU, RU *= UU
              }
              NU.current = {
                x: yU,
                y: RU
              }, HU(function(UU, oU, yU, qU) {
                if (Math.hypot(UU, oU) < yU) return null;
                const RU = (0, eU.D)(UU, oU, nU.n);
                return null === qU[RU] ? null : RU
              }(yU, RU, qU, tU))
            };
          return document.addEventListener("mousemove", RU), () => {
            document.removeEventListener("mousemove", RU)
          }
        }), [yU, tU, HU]), null === yU) return null;
      const dU = "hold" === yU || "pad" === yU,
        uU = null !== wU ? tU[wU] : null,
        XU = null !== uU ? (0, ZU.h)(uU).displayName : UU("emotes:pickEmote");
      return (0, OU.jsx)("div", {
        className: KU()("EmoteWheelOverlay", {
          EmoteWheelOverlayPad: "pad" === yU
        }),
        onMouseDown: UU => {
          UU.target === UU.currentTarget && IU()
        },
        children: (0, OU.jsxs)("div", {
          className: "EmoteWheel",
          style: {
            width: 2 * eU.v + "rem",
            height: 2 * eU.v + "rem"
          },
          children: [(0, OU.jsxs)("svg", {
            className: "EmoteWheelSvg",
            viewBox: `0 0 ${eU.o} ${eU.o}`,
            children: [tU.map(((oU, yU) => {
              const qU = null !== oU,
                RU = dU && yU === wU;
              return (0, OU.jsx)("path", {
                d: AU(yU),
                className: KU()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: RU,
                  EmoteWheelWedgeDisabled: !qU
                }),
                onClick: UU => {
                  UU.stopPropagation(), null !== oU && (UU => {
                    IU(), BU(UU)
                  })(oU)
                },
                "aria-label": null !== oU ? (0, ZU.h)(oU).displayName : UU("emotes:emptySlot")
              }, yU)
            })), (0, OU.jsx)("circle", {
              className: "EmoteWheelOuterRing",
              cx: eU.f,
              cy: eU.f,
              r: eU.k
            }), (0, OU.jsx)("circle", {
              className: "EmoteWheelInnerRing",
              cx: eU.f,
              cy: eU.f,
              r: eU.i
            }), dU && null !== wU && (0, OU.jsx)("path", {
              className: "EmoteWheelWedgeOutline",
              d: AU(wU)
            })]
          }), tU.map(((UU, oU) => {
            const yU = null !== UU,
              qU = dU && oU === wU,
              RU = (0, eU.G)(oU, nU.n),
              DU = eU.c * Math.cos(RU),
              VU = eU.c * Math.sin(RU);
            return (0, OU.jsx)("div", {
              className: KU()("EmoteWheelSlotIcon", {
                EmoteWheelSlotIconHighlighted: qU,
                EmoteWheelSlotIconDisabled: !yU
              }),
              style: {
                left: `calc(50% + ${DU}rem)`,
                top: `calc(50% + ${VU}rem)`,
                backgroundImage: yU ? `url(${(0,aU.e)("emote",UU)})` : void 0
              },
              "aria-hidden": !0
            }, oU)
          })), (0, OU.jsx)("div", {
            className: "EmoteWheelHint SmallTextBold",
            children: XU
          })]
        })
      })
    }))
  },
  6486: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => pU,
      e: () => eU,
      g: () => mU,
      k: () => FU
    });
    var qU = yU(68),
      RU = yU(6488),
      DU = yU(5675),
      VU = yU(1695),
      kU = yU(4802),
      MU = yU(1350),
      ZU = yU.n(MU),
      nU = yU(1687),
      TU = yU(2105),
      hU = yU(6512),
      PU = yU(1548);

    function pU(UU) {
      let {
        label: oU,
        onClick: yU,
        checked: qU,
        circleInfoText: RU,
        className: kU,
        disabled: MU,
        note: nU
      } = UU;
      return (0, PU.jsxs)("div", {
        "aria-disabled": MU || void 0,
        "data-pad-focusable": !0,
        className: ZU()("SettingBox CheckboxContainer", {
          [kU]: kU,
          SettingBoxDisabled: MU
        }),
        onClick: () => {
          MU || yU(!qU)
        },
        children: [(0, PU.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, PU.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, PU.jsx)(DU.c, {
              className: "SettingsCheckbox",
              checked: qU,
              disabled: MU,
              onChange: () => {}
            })
          }), (0, PU.jsxs)("div", {
            className: "CheckboxText",
            children: [oU, RU && (0, PU.jsx)("span", {
              onClick: UU => UU.stopPropagation(),
              children: (0, PU.jsx)(VU.e, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: RU
              })
            })]
          })]
        }), nU && (0, PU.jsx)("div", {
          className: "SettingNote",
          children: nU
        })]
      })
    }

    function mU(UU) {
      let {
        name: oU,
        onChange: yU,
        min: RU,
        max: DU,
        step: kU,
        initValue: MU,
        circleInfoText: nU,
        format: TU,
        className: hU,
        padStep: pU,
        disabled: mU = !1,
        selectableMax: CU,
        cappedNote: wU,
        note: FU,
        onChangeComplete: eU,
        labelAction: lU
      } = UU;
      const [sU, rU] = (0, qU.useState)(MU), aU = (0, qU.useRef)(MU);
      (0, qU.useEffect)((() => {
        aU.current = MU, rU(MU)
      }), [MU]);
      const OU = void 0 !== CU && CU < DU,
        JU = OU ? {
          "--slider-selectable": (CU - RU) / (DU - RU)
        } : void 0,
        GU = OU && wU ? wU : FU,
        YU = (0, PU.jsxs)("div", {
          className: "SliderText",
          children: [`${oU}: ${TU?TU(sU):sU}`, nU && (0, PU.jsx)(VU.e, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: nU
          })]
        });
      return (0, PU.jsxs)("div", {
        className: ZU()("SettingBox SettingsSliderDiv", {
          [hU]: hU,
          SettingBoxDisabled: mU,
          SliderCapped: OU
        }),
        style: JU,
        children: [void 0 === lU && YU, void 0 !== lU && (0, PU.jsxs)("div", {
          className: "SliderHeader",
          children: [YU, lU]
        }), (0, PU.jsx)("div", {
          className: "SliderDiv",
          children: (0, PU.jsx)(KU, {
            value: sU,
            min: RU,
            max: DU,
            step: kU,
            onChange: UU => {
              if (OU && UU >= CU && sU === CU) return;
              const oU = OU ? Math.min(UU, CU) : UU;
              aU.current = oU, rU(oU), yU(oU)
            },
            onChangeComplete: eU && (() => {
              eU(aU.current)
            }),
            format: TU,
            padStep: pU,
            disabled: mU
          })
        }), GU && (0, PU.jsx)("div", {
          className: "SettingNote",
          children: GU
        })]
      })
    }
    const CU = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function wU(UU) {
      var oU;
      return (null !== (oU = String(UU).split(".")[1]) && void 0 !== oU ? oU : "").length
    }

    function KU(UU) {
      let {
        value: oU,
        min: yU,
        max: DU,
        step: VU,
        onChange: kU,
        orientation: MU,
        reverse: ZU,
        setIsChanging: nU,
        tooltip: TU,
        labels: pU,
        handleLabel: mU,
        format: KU,
        onChangeStart: FU,
        onChangeComplete: eU,
        padStep: lU,
        disabled: sU = !1
      } = UU;
      const rU = (0, qU.useRef)(null),
        aU = (0, qU.useRef)(null);
      (0, qU.useLayoutEffect)((() => {
        var UU, oU, yU;
        const qU = null !== (UU = null === (oU = rU.current) || void 0 === oU ? void 0 : oU.querySelector(".rangeslider")) && void 0 !== UU ? UU : null;
        null === qU || void 0 === qU || qU.setAttribute("data-pad-slider", ""), null === qU || void 0 === qU || qU.setAttribute("data-pad-focusable", ""), null === qU || void 0 === qU || null === (yU = qU.querySelector(".rangeslider__handle")) || void 0 === yU || yU.setAttribute("data-pad-slider-handle", ""), aU.current = qU
      }), []), (0, qU.useLayoutEffect)((() => {
        var UU, oU;
        sU ? null === (UU = aU.current) || void 0 === UU || UU.setAttribute("aria-disabled", "true") : null === (oU = aU.current) || void 0 === oU || oU.removeAttribute("aria-disabled")
      }), [sU]);
      const OU = Math.max(wU(VU), wU(yU)),
        JU = UU => {
          if (UU >= DU) return DU;
          if (UU <= yU) return yU;
          const oU = Number((Math.round((UU - yU) / VU) * VU + yU).toFixed(OU));
          return Math.min(DU, Math.max(yU, oU))
        },
        GU = (0, qU.useRef)(eU);
      GU.current = eU, (0, qU.useEffect)((() => {
        const UU = rU.current;
        if (!UU) return;
        const oU = UU => {
          var oU;
          CU.has(UU.key) && (null === (oU = GU.current) || void 0 === oU || oU.call(GU))
        };
        return UU.addEventListener("keyup", oU), () => {
          UU.removeEventListener("keyup", oU)
        }
      }), []);
      const YU = (0, qU.useRef)(null),
        QU = (0, qU.useRef)((() => {}));
      QU.current = () => {
        null === nU || void 0 === nU || nU(!1), null === eU || void 0 === eU || eU()
      }, (0, qU.useLayoutEffect)((() => {
        const UU = YU.current,
          oU = rU.current;
        let yU = !1;
        const qU = () => {
            UU.state.active && UU.handleEnd()
          },
          RU = UU => {
            yU = Array.from(UU.touches).some((UU => UU.target instanceof Node && oU.contains(UU.target))), "touchcancel" !== UU.type || yU || qU()
          },
          DU = () => {
            yU || document.hasFocus() || qU()
          },
          VU = UU => {
            yU || UU.buttons !== 1 << [0, 2, 1][UU.button] || qU()
          };
        return oU.addEventListener("touchstart", RU, !0), oU.addEventListener("touchend", RU, !0), oU.addEventListener("touchcancel", RU, !0), window.addEventListener("blur", DU), document.addEventListener("mousedown", VU, !0), () => {
          oU.removeEventListener("touchstart", RU, !0), oU.removeEventListener("touchend", RU, !0), oU.removeEventListener("touchcancel", RU, !0), window.removeEventListener("blur", DU), document.removeEventListener("mousedown", VU, !0), document.removeEventListener("mousemove", UU.handleDrag), document.removeEventListener("mouseup", UU.handleEnd), UU.state.active && QU.current()
        }
      }), []);
      const AU = (0, qU.useRef)(!1);
      return (0, hU.g)(aU, {
        adjust: UU => {
          if (sU) return;
          const qU = null !== lU && void 0 !== lU ? lU : Math.max(VU, Math.round((DU - yU) / 20 / VU) * VU),
            RU = JU(oU + UU * qU * (ZU ? -1 : 1));
          RU !== oU && (null === FU || void 0 === FU || FU(), kU(RU), null === eU || void 0 === eU || eU())
        },
        setFraction: UU => {
          if (sU) return;
          const qU = JU(yU + (ZU ? 1 - UU : UU) * (DU - yU));
          qU !== oU && (AU.current || (AU.current = !0, null === FU || void 0 === FU || FU()), kU(qU))
        },
        endDrag: () => {
          AU.current && (AU.current = !1, null === eU || void 0 === eU || eU())
        }
      }), (0, PU.jsx)("div", {
        ref: rU,
        style: {
          display: "contents"
        },
        children: (0, PU.jsx)(RU.d, {
          ref: YU,
          value: oU,
          min: yU,
          max: DU,
          step: VU,
          onChange: (UU, oU) => {
            if ("keydown" !== oU.type) {
              if ("mousemove" === oU.type && 0 === oU.buttons) return void YU.current.handleEnd();
              if (YU.current.state.limit <= 0) return
            }
            kU(JU(UU))
          },
          orientation: MU,
          reverse: ZU,
          tooltip: TU,
          labels: pU,
          handleLabel: mU,
          format: KU,
          onChangeStart: () => {
            null === FU || void 0 === FU || FU(), null === nU || void 0 === nU || nU(!0)
          },
          onChangeComplete: () => {
            QU.current()
          }
        })
      })
    }
    async function FU() {
      const UU = nU.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await UU.getResult() && (0, TU.reloadBloxd)()
    }

    function eU(UU) {
      let {
        label: oU,
        options: yU,
        value: qU,
        onChange: RU,
        circleInfoText: DU
      } = UU;
      return (0, PU.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, PU.jsxs)("div", {
          className: "SliderText",
          children: [oU, DU && (0, PU.jsx)(VU.e, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: DU
          })]
        }), (0, PU.jsx)(kU.d, {
          ariaLabel: oU,
          options: yU,
          value: qU,
          onChange: RU
        })]
      })
    }
  },
  10498: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => VU,
      f: () => DU
    });
    var qU = yU(2411);
    const RU = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      DU = UU => "string" === typeof UU.icon && "" !== UU.icon && "string" === typeof UU.keycode && RU.test(UU.keycode),
      VU = UU => "Space" === UU ? "_" : qU.e[UU]
  },
  10557: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => RU
    });
    var qU = yU(21);

    function RU() {
      return !qU.e.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  10559: (UU, oU, yU) => {
    yU.d(oU, {
      D: () => TU,
      G: () => nU,
      J: () => hU,
      M: () => PU,
      c: () => DU,
      f: () => kU,
      i: () => ZU,
      k: () => MU,
      o: () => VU,
      s: () => RU,
      v: () => qU,
      z: () => pU
    });
    const qU = 14,
      RU = 6,
      DU = (qU + RU) / 2,
      VU = 200,
      kU = VU / 2,
      MU = VU / 2 - 1,
      ZU = RU / qU * (VU / 2),
      nU = (UU, oU) => -Math.PI / 2 + 2 * UU * Math.PI / oU,
      TU = (UU, oU, yU) => {
        const qU = 2 * Math.PI / yU;
        return (Math.round((Math.atan2(oU, UU) + Math.PI / 2) / qU) % yU + yU) % yU
      },
      hU = .5,
      PU = (UU, oU, yU) => Math.hypot(UU.x, UU.y) < hU ? yU : TU(UU.x, UU.y, oU),
      pU = (UU, oU, yU, qU, RU) => {
        const DU = Math.PI / oU,
          VU = nU(UU, oU),
          kU = VU - DU,
          MU = VU + DU,
          ZU = (UU, oU) => `${yU+UU*Math.cos(oU)} ${yU+UU*Math.sin(oU)}`;
        return [`M ${ZU(qU,kU)}`, `L ${ZU(RU,kU)}`, `A ${RU} ${RU} 0 0 1 ${ZU(RU,MU)}`, `L ${ZU(qU,MU)}`, `A ${qU} ${qU} 0 0 0 ${ZU(qU,kU)}`, "Z"].join(" ")
      }
  },
  10587: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => VU
    });
    var qU = yU(68),
      RU = yU(10523),
      DU = yU(3761);

    function VU() {
      const UU = (0, DU.g)("shopInfo"),
        [, oU] = (0, qU.useState)((() => (0, RU.e)(UU)));
      return (0, DU.e)("shopInfo", (UU => {
        oU((0, RU.e)(UU))
      })), !(0, RU.e)(UU)
    }
  },
  9918: (UU, oU, yU) => {
    yU.d(oU, {
      A: () => pU,
      c: () => VU,
      f: () => RU,
      j: () => DU,
      n: () => hU,
      o: () => TU,
      q: () => ZU,
      u: () => kU,
      v: () => qU,
      y: () => PU
    });
    const qU = ["menuConfirm", "menuBack", "menuTabPrevious", "menuTabNext", "menuPageUp", "menuPageDown", "menuSecondary", "menuToggleCursor"],
      RU = [{
        group: "gameplay",
        actions: ["jump", "sneak", "sneakToggle", "zoom", "sprint", "attack", "use", "hotbarPrevious", "hotbarNext", "inventory", "actionButton", "perspective", "pickBlock", "drop", "emoteWheel", "chat", "pause", "leaderboard"]
      }, {
        group: "menu",
        actions: qU
      }, {
        group: "inventory",
        actions: ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryClose", "inventoryPanelPrevious", "inventoryPanelNext", "inventoryDrop", "inventoryHotbarSwap"]
      }, {
        group: "keyboard",
        actions: ["keyboardType", "keyboardBackspace", "keyboardSpace", "keyboardCaretLeft", "keyboardCaretRight", "keyboardShift", "keyboardSymbols", "keyboardSubmit", "keyboardClose", "keyboardChannel"]
      }],
      DU = {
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
      VU = [
        ["pickBlock", "perspective"],
        ["zoom", "sneakToggle"]
      ],
      kU = UU => {
        var oU;
        return null !== (oU = VU.find((oU => oU.includes(UU)))) && void 0 !== oU ? oU : [UU]
      },
      MU = Object.fromEntries(RU.flatMap((UU => {
        let {
          group: oU,
          actions: yU
        } = UU;
        return yU.map((UU => [UU, oU]))
      }))),
      ZU = UU => MU[UU],
      nU = {
        pause: ["menu"],
        leaderboard: ["menu"],
        inventory: ["menu"],
        menuPageUp: ["inventory"],
        menuPageDown: ["inventory"]
      },
      TU = UU => {
        var oU;
        return [ZU(UU), ...null !== (oU = nU[UU]) && void 0 !== oU ? oU : []]
      },
      hU = new Set(["menu", "inventory", "keyboard"]),
      PU = {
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
      pU = new Set(["forward", "backward", "left", "right"])
  },
  9915: (UU, oU, yU) => {
    yU.d(oU, {
      D: () => AU,
      F: () => aU,
      G: () => FU,
      I: () => JU,
      L: () => nU,
      O: () => OU,
      S: () => QU,
      d: () => KU,
      g: () => lU,
      k: () => hU,
      o: () => PU,
      s: () => HU,
      t: () => YU,
      x: () => GU,
      z: () => eU
    });
    var qU = yU(9918),
      RU = yU(9923),
      DU = yU(9902),
      VU = yU(9937);
    const kU = UU => {
        var oU, yU;
        return null !== (oU = null === (yU = qU.c.find((oU => {
          let [yU] = oU;
          return yU === UU
        }))) || void 0 === yU ? void 0 : yU[1]) && void 0 !== oU ? oU : UU
      },
      MU = (UU, oU) => {
        var yU;
        const RU = kU(oU);
        return null !== (yU = UU[RU]) && void 0 !== yU ? yU : qU.j[RU]
      },
      ZU = new Map([
        ["menuConfirm", "menuBack"],
        ["inventoryPrimary", "inventoryClose"],
        ["keyboardType", "keyboardClose"]
      ].flatMap((UU => {
        let [oU, yU] = UU;
        return [
          [oU, yU],
          [yU, oU]
        ]
      }))),
      nU = (UU, oU) => null !== UU && void 0 !== UU ? UU : "nintendo" === oU,
      TU = UU => nU((0, RU.k)().swapConfirmBack, (0, RU.o)()) && ZU.get(UU) || UU,
      hU = UU => MU((0, RU.k)().bindings, TU(UU)),
      PU = UU => qU.j[kU(TU(UU))],
      pU = Object.keys(qU.j),
      mU = UU => "gameplay" === (0, qU.q)(UU) ? ["gameplay"] : (0, qU.o)(UU),
      CU = (UU, oU) => {
        const yU = mU(oU);
        return mU(UU).some((UU => yU.includes(UU)))
      },
      wU = (UU, oU, yU) => {
        const RU = MU(UU, oU),
          VU = new Set((0, qU.u)(oU)),
          ZU = [...VU];
        for (let qU = ZU.pop(); qU; qU = ZU.pop())
          for (const oU of pU) {
            const DU = MU(UU, oU);
            VU.has(oU) || DU !== yU && DU !== RU || !CU(qU, oU) || (VU.add(oU), ZU.push(oU))
          }
        const nU = {
          ...UU
        };
        for (const TU of VU) {
          const oU = MU(UU, TU) === RU ? yU : RU,
            VU = (0, qU.o)(TU).some((UU => qU.n.has(UU)));
          if ((0, DU.F)(oU) && VU) return null;
          nU[kU(TU)] = oU
        }
        for (const DU of Object.keys(nU)) nU[DU] === qU.j[DU] && delete nU[DU];
        return nU
      },
      KU = (UU, oU) => null !== wU((0, RU.k)().bindings, TU(UU), oU),
      FU = (UU, oU) => {
        if (hU(UU) === oU) return !0;
        const yU = wU((0, RU.k)().bindings, TU(UU), oU);
        return !!yU && ((0, RU.p)({
          bindings: yU
        }), !0)
      },
      eU = (UU, oU) => {
        const yU = (0, qU.u)(oU);
        return pU.filter((oU => kU(oU) === oU && !yU.includes(oU) && MU(UU, TU(oU)) !== hU(oU)))
      },
      lU = ["southpaw", "triggersSwapped"],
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
      rU = UU => Object.keys(sU[UU]),
      aU = (UU, oU) => "southpaw" === UU ? oU.swapSticks : rU(UU).every((yU => MU(oU.bindings, yU) === sU[UU][yU])),
      OU = (UU, oU) => {
        const yU = (0, RU.k)();
        let DU = yU.bindings;
        for (const RU of rU(UU)) {
          const yU = oU ? sU[UU][RU] : qU.j[RU];
          if (DU = wU(DU, RU, yU), !DU) return !1
        }
        return (0, RU.p)({
          swapSticks: "southpaw" === UU ? oU : yU.swapSticks,
          bindings: DU
        }), !0
      },
      JU = () => {
        (0, RU.p)({
          swapSticks: !1,
          bindings: {}
        })
      },
      GU = () => (0, RU.k)().swapSticks ? "RightStick" : "LeftStick",
      YU = () => (0, RU.k)().swapSticks ? "LeftStick" : "RightStick",
      QU = UU => (0, RU.k)().swapSticks && (0, DU.F)(UU),
      AU = UU => QU(UU) ? GU() : YU(),
      HU = UU => {
        if (qU.A.has(UU)) return GU();
        const oU = qU.y[UU];
        return oU && ("leaderboard" !== oU || (0, VU.f)(UU, (0, VU.d)())) ? hU(oU) : null
      }
  },
  9890: (UU, oU, yU) => {
    yU.r(oU), yU.d(oU, {
      ControllerCategory: () => lk,
      ControllerGlyph: () => aR,
      ControllerRoot: () => eV,
      PadLobbyShortcuts: () => vV,
      PadSneakChip: () => GV,
      PadTooltip: () => QV,
      attachPressToContinue: () => dV,
      getBoundButton: () => nU.k,
      getControllerSettings: () => hU.k,
      getGlyphForNoaAction: () => nU.s,
      getInventoryCursorState: () => rk,
      getMenuShortcutButton: () => uy,
      getPadGlyphIconName: () => aV,
      getPadGlyphIconUrl: () => OV,
      getPadRepeatTiming: () => mU.d,
      handOverPadFocus: () => Ok,
      hasActivePad: () => sk,
      isPadSteppingSlots: () => ak
    });
    const qU = JSON.parse('{"controller":{"inventoryTake":"Take","inventoryTakeHalf":"Take half","inventoryPlace":"Place","inventoryPlaceOne":"Place one","inventoryQuickMove":"Quick move","inventoryToHotbar":"To hotbar","inventoryPutBack":"Put back","inventoryHotbarSwap":"Swap with hotbar","inventorySwapHere":"Swap here","inventoryCancel":"Cancel","inventoryClose":"Close","inventoryDrop":"Drop (hold: stack)","inventorySelect":"Select","inventoryCraft":"Craft (hold to repeat)","inventoryCraftAll":"Craft all","inventoryChooseRecipe":"Choose","inventoryBackToRecipes":"Back to recipes","inventoryType":"Type","inventoryPanels":"Switch panel","inventoryCategory":"Category","inventoryPage":"Page","disconnected":"Controller disconnected","gameplayReload":"Reload","gameplayActionWheelHint":"(hold for more)","gameplaySneaking":"Sneaking","gameplayLoadFailedTitle":"Controller unavailable","gameplayLoadFailedSubtitle":"Reload the page to play with your controller.","gameplayDropStack":"Keep holding to drop the stack","gameplayAttackLatched":"Attacking","gameplayPickBlock":"Pick block","padButtonView":"View","padButtonMenu":"Menu","padButtonHome":"Home","padButtonCreate":"Create","padButtonOptions":"Options","padButtonDpadUp":"D-pad \u2191","padButtonDpadDown":"D-pad \u2193","padButtonDpadLeft":"D-pad \u2190","padButtonDpadRight":"D-pad \u2192","padButtonLeftStick":"L Stick","padButtonRightStick":"R Stick","settingsLook":"Look","settingsLookSensitivityX":"Look sensitivity (horizontal)","settingsLookSensitivityY":"Look sensitivity (vertical)","settingsAimLookSensitivity":"Look sensitivity while aiming (use held)","settingsInvertLookX":"Invert horizontal look","settingsInvertLookY":"Invert vertical look","settingsLookCurve":"Look curve","settingsLookCurveHint":"Steep gives finer aim near the centre, Linear turns at an even rate, and Boost turns faster when you hold the stick all the way.","settingsCurveExponential":"Steep","settingsCurveLinear":"Linear","settingsCurveBoost":"Boost","settingsLookDeadzone":"Look deadzone","settingsGyro":"Gyro aiming","settingsGyroToggle":"Aim by moving the controller","settingsGyroToggleInfo":"Turn and tilt the controller to aim, on top of the right stick.","settingsGyroTogglePhone":"Aim by moving your phone or tablet","settingsGyroToggleInfoPhone":"Turn and tilt your phone or tablet to aim, on top of the right stick.","settingsGyroUnsupported":"Gyro aiming needs Chrome or Edge.","settingsGyroBlocked":"Gyro aiming isn\'t available on this site.","settingsGyroPhoneNeedsController":"Connect a controller to aim by moving your phone or tablet.","settingsGyroSteamHint":"If Steam already turns your gyro into mouse movement, leave this off.","settingsGyroConnect":"Connect motion controller","settingsGyroConnectHint":"Works with DualSense, DualShock 4 and Switch controllers.","settingsGyroConnectNeedsClick":"Click Connect with your mouse: the browser asks before sharing a controller.","settingsGyroOpenFailed":"Another app is using the controller. Close apps such as Steam or DS4Windows, then try again.","settingsGyroConnected":"Aiming with {{name}}.","settingsGyroAllowMotion":"Allow motion sensor","settingsGyroAllowNeedsTap":"Tap Allow motion sensor on your screen to turn it on.","settingsGyroPhoneOn":"Aiming with this device\'s motion sensor.","settingsGyroPhoneWaiting":"Waiting for this device\'s motion sensor\u2026","settingsGyroPhoneNoSensor":"No motion sensor found on this device.","settingsGyroPhoneDenied":"Motion access is blocked. Allow it in your browser settings.","settingsGyroSensitivity":"Gyro sensitivity","settingsGyroActivation":"Gyro turns on","settingsGyroAlways":"Always","settingsGyroWhileAiming":"While aiming","settingsGyroWhileButton":"While holding a button","settingsGyroAimingHint":"Hold {{button}} to aim with motion.","settingsGyroButton":"Gyro button","settingsGyroButtonHint":"While gyro aiming is on, this button only turns the gyro on in game, so pick one you rarely use.","settingsMovement":"Movement","settingsMoveDeadzone":"Move deadzone","settingsAutoSprint":"Sprint at full tilt","settingsAutoSprintInfo":"Push the movement stick all the way to sprint.","settingsSneak":"Sneak","settingsSneakHold":"Hold","settingsSneakToggle":"Toggle","settingsButtons":"Buttons","settingsPromptFamily":"Button prompts","settingsPromptAuto":"Match my controller","settingsPromptXbox":"Xbox","settingsPromptPlayStation":"PlayStation","settingsPromptNintendo":"Nintendo","settingsPromptSteamDeck":"Steam Deck","settingsPromptGeneric":"Generic","settingsHideButtonHints":"Hide button hints","settingsVibration":"Vibration","settingsCursorSpeed":"Virtual cursor speed","settingsCursorMagnetism":"Cursor snaps onto buttons","settingsMenuBackToCategories":"Back returns to the category list first","settingsAccessibility":"Accessibility","settingsSwapConfirmBack":"Swap confirm and back","settingsSwapToast":"Select and Back have swapped buttons.","settingsLayoutRefusedToast":"This layout doesn\'t fit your current buttons. Reset them to use it.","settingsSwapConfirmBackInfo":"Select with the right face button and go back with the bottom one, in menus, the inventory and the on-screen keyboard. On by default for Nintendo controllers.","settingsButtonRepeat":"Button repeat","settingsButtonRepeatHint":"How a held button repeats in menus, sliders, the on-screen keyboard and crafting. Off acts once per press, and holding drop in game drops just one item.","settingsButtonRepeatDefault":"Default","settingsButtonRepeatSlow":"Slow (0.8 s, then 4 a second)","settingsButtonRepeatOff":"Off (once per press)","settingsTapHoldTime":"Tap/hold time","settingsTapHoldTimeHint":"How long to hold the chat, emote or action button to open its wheel, or the view button to change view where a tap picks a block. Dropping a whole stack takes 0.8, 1 or 1.3 s.","settingsTapHoldShort":"Short (0.25 s)","settingsTapHoldMedium":"Medium (0.5 s)","settingsTapHoldLong":"Long (0.8 s)","settingsEmoteButton":"Emote button","settingsEmoteButtonTapHoldHint":"Tap to repeat your last emote, or hold to open the emote wheel.","settingsEmoteButtonWheelHint":"Any press opens the emote wheel, with no hold to time. Pick with the stick, then select.","settingsEmoteButtonTapHold":"Tap repeats, hold opens wheel","settingsEmoteButtonWheel":"Opens the wheel","settingsAttackMode":"Attack / mine","settingsAttackHoldHint":"Hold attack to keep attacking or mining.","settingsAttackToggleHint":"Press attack once to keep attacking or mining, and again to stop.","settingsAttackHold":"Hold","settingsAttackToggle":"Toggle","settingsLargePointer":"Large pointer and focus","settingsLargePointerInfo":"A bigger menu cursor, thicker selection brackets and bigger button hints.","settingsRemap":"Remap buttons","settingsRemapHint":"Select an action, then press a button. If that button is taken, the two swap.","settingsLayoutSouthpaw":"Southpaw (move with the right stick)","settingsLayoutTriggersSwapped":"Triggers swapped (attack with the left trigger)","settingsCapturePrompt":"Press a button","settingsCaptureCancelHint":"Press {{button}} to cancel","settingsCaptureCancelOrBindHint":"Tap {{button}} to cancel, or hold it to choose it","settingsReset":"Reset","settingsSwapNotice":"{{action}} moved to {{button}}","settingsResetAll":"Reset all buttons and sticks","settingsGroupGameplay":"Movement & gameplay","settingsGroupMenus":"Menus","settingsGroupInventory":"Inventory","settingsGroupKeyboard":"On-screen keyboard","settingsActionMove":"Move","settingsActionLook":"Look around","settingsActionJump":"Jump","settingsActionSneak":"Sneak","settingsActionSneakToggle":"Toggle sneak","settingsActionZoom":"Zoom (hold)","settingsActionSprint":"Sprint","settingsActionAttack":"Attack / mine","settingsActionUse":"Use / place","settingsActionHotbarPrevious":"Previous hotbar slot","settingsActionHotbarNext":"Next hotbar slot","settingsActionInventory":"Inventory","settingsActionActionButton":"Game action","settingsActionPerspective":"Change view","settingsActionPickBlock":"Pick block (creative)","settingsActionDrop":"Drop item","settingsActionEmoteWheel":"Emotes","settingsActionChat":"Chat","settingsActionPause":"Pause menu","settingsActionLeaderboard":"Shop / leaderboard","settingsActionMenuConfirm":"Select","settingsActionMenuBack":"Back","settingsActionMenuTabPrevious":"Previous tab","settingsActionMenuTabNext":"Next tab","settingsActionMenuPageUp":"Page up","settingsActionMenuPageDown":"Page down","settingsActionMenuSecondary":"Secondary action","settingsActionMenuToggleCursor":"Switch to virtual cursor","settingsActionInventoryPrimary":"Pick up / place","settingsActionInventorySecondary":"Pick up half / place one","settingsActionInventoryQuickMove":"Quick move","settingsActionInventoryHotbarSwap":"Swap with hotbar slot","settingsActionInventoryClose":"Close","settingsActionInventoryPanelPrevious":"Previous panel","settingsActionInventoryPanelNext":"Next panel","settingsActionInventoryDrop":"Drop item","settingsActionKeyboardType":"Type key","settingsActionKeyboardBackspace":"Backspace","settingsActionKeyboardSpace":"Space","settingsActionKeyboardCaretLeft":"Move cursor left","settingsActionKeyboardCaretRight":"Move cursor right","settingsActionKeyboardShift":"Shift","settingsActionKeyboardSymbols":"Accents and symbols","settingsActionKeyboardSubmit":"Send","settingsActionKeyboardClose":"Close keyboard","settingsActionKeyboardChannel":"Chat channel","settingsAlternatives":"Try alternatives","settingsAlternativesHint":"Try each way of playing and keep the one that feels best.","settingsMenuNavigation":"Menu navigation","settingsMenuNavigationHint":"Steer a cursor with the stick and jump between buttons with the D-pad, or use just one.","settingsNavHybrid":"Cursor and D-pad","settingsMenuNavFocus":"Jump between buttons","settingsVirtualCursor":"Virtual cursor","settingsInventoryNavigation":"Inventory","settingsInventoryNavigationHint":"Steer a cursor with the stick and step slot by slot with the D-pad, or use just one.","settingsInventoryNavSlot":"Slot by slot","settingsQuickChat":"Hold chat button","settingsQuickChatHint":"Hold the chat button to pick a quick phrase. Tapping it still opens chat.","settingsQuickChatWheel":"Quick chat wheel","settingsQuickChatOff":"Off","settingsLeaderboardButton":"Shop / leaderboard button","settingsLeaderboardButtonHint":"Open the shop in one press in games that have one. The lobby leaderboard is still in the pause menu.","settingsLeaderboardButtonShop":"Shop, in games with one","settingsLeaderboardButtonLeaderboard":"Always the leaderboard","settingsTester":"Gamepad tester","settingsTesterNoPad":"Connect a gamepad and press any button to test it.","settingsTesterFamily":"Detected: {{family}}","settingsTesterHint":"Start a test to try every button and stick without moving through the menu.","settingsTesterStart":"Start test","settingsTesterStop":"Stop test","settingsTesterTesting":"Press anything to see it light up. To stop, hold {{button}} or press it three times.","settingsControlsNote":"Playing with a gamepad? Change its buttons and feel in Gamepad settings.","settingsOpenController":"Gamepad settings","keyboardSpace":"Space","keyboardSend":"Send","keyboardDone":"Done","keyboardTargetChat":"Chat","keyboardTargetSign":"Sign","keyboardTargetNameTag":"Name tag","keyboardTargetBook":"Book page","keyboardTargetBookTitle":"Book title","keyboardTargetText":"Text","quickChatPick":"Pick a phrase","actionWheelPick":"Pick an action","wheelReleaseToPick":"Release to pick","wheelClose":"Close","wheelChoose":"Choose","menusSelect":"Select","menusBack":"Back","menusClose":"Close","menusQuickChat":"Quick chat (hold)","menusSkipTutorial":"Skip tutorial","menusTabs":"Tabs","menusRows":"Rows","menusCursorMode":"Cursor","menusFocusMode":"Focus","menusClick":"Click","menusRightClick":"Right-click","menusScroll":"Scroll","menusFriends":"Friends","menusSearch":"Search","menusSettings":"Settings","menusLeaveGameTitle":"Leave the game?","menusLeaveGameLeave":"Leave","menusLeaveGameStay":"Stay","menusNotifications":"Notifications","menusLobby":"Lobby","menusShop":"Shop","menusTasks":"Tasks & leaderboards","menusInvite":"Invite friends","menusAdjust":"Adjust","menusFavourite":"Favourite","screensPressToContinue":"Press {{button}} to continue","screensPressToEnterGame":"Press {{button}} to enter game","screensEnterGame":"Enter game","screensBackToGames":"Back to games","tutorialMine":"Mine","tutorialPlace":"Place / Use","tutorialInventory":"Inventory","tutorialPause":"Pause","menusUseMouse":"Use a mouse or touch here"}}');
    var RU = yU(1440),
      DU = yU(1760),
      VU = yU(9898),
      kU = yU(76),
      MU = yU(21),
      ZU = yU(28),
      nU = yU(9915),
      TU = yU(9940),
      hU = yU(9923),
      PU = yU(9949),
      pU = yU(9902),
      mU = yU(10419),
      CU = yU(10423),
      wU = yU(2014);
    const KU = (UU, oU, yU) => Math.max(oU, Math.min(yU, UU)),
      FU = UU => Math.min(UU.width, UU.height) / 720,
      eU = UU => Math.max(.15, UU);
    class lU {
      constructor() {
        this.locked = !1
      }
      lock() {
        this.locked = !0
      }
      update(UU, oU) {
        const yU = Math.hypot(UU.x, UU.y) >= (UU => Math.max(.3, UU))(oU);
        return this.locked ? (this.locked = yU, !1) : yU
      }
    }
    const sU = (UU, oU) => {
        const yU = KU(oU.dtMs, 0, 100),
          qU = yU / 1e3,
          RU = FU(oU.viewport) * (oU.cursorSpeedPercent / 100),
          DU = (0, pU.h)(oU.stick, eU(oU.moveDeadzone)),
          VU = Math.hypot(DU.x, DU.y),
          kU = ((UU, oU, yU) => {
            if (oU < .3) return 0;
            const qU = yU / 350;
            return oU >= .85 ? Math.min(1, UU + qU) : Math.max(0, UU - qU)
          })(UU.speedRamp, VU, yU);
        let MU = UU.x,
          ZU = UU.y;
        if (VU > 0) {
          const UU = .45 + .55 * kU,
            yU = oU.context.overInteractive ? .45 : 1,
            nU = 1400 * (UU => {
              const oU = KU(UU, 0, 1);
              return .3 * oU + .7 * oU * oU
            })(VU) * RU * UU * yU;
          MU += DU.x / VU * nU * qU, ZU += DU.y / VU * nU * qU
        }
        const nU = Math.hypot(oU.dpad.x, oU.dpad.y);
        if (nU > 0) {
          const UU = 500 * RU;
          MU += oU.dpad.x / nU * UU * qU, ZU += oU.dpad.y / nU * UU * qU
        }
        const TU = oU.context.magnetTarget;
        if (TU && VU < .3 && 0 === nU) {
          const UU = ((UU, oU, yU, qU, RU) => {
            const DU = oU.x - UU.x,
              VU = oU.y - UU.y,
              kU = Math.hypot(DU, VU);
            if (0 === kU) return {
              x: 0,
              y: 0
            };
            const MU = Math.min(kU, RU * (1 - qU / .3));
            let ZU = DU / kU * MU,
              nU = VU / kU * MU;
            if (qU > 0) {
              const UU = yU.x / qU,
                oU = yU.y / qU,
                RU = ZU * UU + nU * oU;
              RU < 0 && (ZU -= RU * UU, nU -= RU * oU)
            }
            return {
              x: ZU,
              y: nU
            }
          })({
            x: MU,
            y: ZU
          }, TU, DU, VU, 120 * FU(oU.viewport) * qU);
          MU += UU.x, ZU += UU.y
        }
        return {
          x: KU(MU, 0, Math.max(0, oU.viewport.width - 1)),
          y: KU(ZU, 0, Math.max(0, oU.viewport.height - 1)),
          speedRamp: kU
        }
      },
      rU = UU => {
        const oU = (0, pU.h)(UU, .2);
        return 0 !== oU.x || 0 !== oU.y
      },
      aU = (UU, oU) => {
        const yU = (0, pU.h)(UU, .2),
          qU = Math.hypot(yU.x, yU.y);
        if (0 === qU) return {
          x: 0,
          y: 0
        };
        const RU = qU * qU * 1600,
          DU = KU(oU, 0, 100) / 1e3;
        return {
          x: yU.x / qU * RU * DU,
          y: yU.y / qU * RU * DU
        }
      },
      OU = (UU, oU) => "y" === oU ? UU.scrollHeight > UU.clientHeight + 1 : UU.scrollWidth > UU.clientWidth + 1,
      JU = (UU, oU) => {
        if (!OU(UU, oU)) return !1;
        const yU = getComputedStyle(UU),
          qU = "y" === oU ? yU.overflowY : yU.overflowX;
        return "auto" === qU || "scroll" === qU
      },
      GU = (UU, oU, yU) => {
        for (let DU = UU instanceof HTMLElement ? UU : null !== (qU = null === UU || void 0 === UU ? void 0 : UU.parentElement) && void 0 !== qU ? qU : null; DU; DU = DU.parentElement) {
          var qU;
          if (JU(DU, oU)) return DU;
          if (DU === yU) return null
        }
        if (yU) return null;
        const RU = document.scrollingElement;
        return RU instanceof HTMLElement && OU(RU, oU) ? RU : null
      },
      YU = new WeakMap,
      QU = (UU, oU) => {
        const yU = performance.now(),
          qU = YU.get(UU);
        if (qU && qU.axis === oU && yU - qU.atMs < 500 && (!qU.container || qU.container.isConnected)) return qU.container;
        const RU = AU(UU, oU);
        return YU.set(UU, {
          axis: oU,
          atMs: yU,
          container: RU
        }), RU
      },
      AU = (UU, oU) => {
        let yU = JU(UU, oU) ? UU : null,
          qU = yU ? yU.clientWidth * yU.clientHeight : 0;
        for (const RU of UU.querySelectorAll("*")) {
          const UU = RU.clientWidth * RU.clientHeight;
          UU > qU && JU(RU, oU) && (yU = RU, qU = UU)
        }
        return yU
      },
      HU = (UU, oU, yU) => "y" === oU ? yU < 0 ? UU.scrollTop > 0 : UU.scrollTop + UU.clientHeight < UU.scrollHeight - 1 : yU < 0 ? UU.scrollLeft > 0 : UU.scrollLeft + UU.clientWidth < UU.scrollWidth - 1,
      bU = (UU, oU, yU) => {
        "y" === oU ? UU.scrollBy({
          top: yU,
          behavior: "instant"
        }) : UU.scrollBy({
          left: yU,
          behavior: "instant"
        })
      },
      xU = UU => {
        if (!UU || UU === document.scrollingElement) return new DOMRect(0, 0, window.innerWidth, window.innerHeight);
        const oU = UU.getBoundingClientRect(),
          yU = Math.max(0, oU.left),
          qU = Math.max(0, oU.top);
        return new DOMRect(yU, qU, Math.min(window.innerWidth, oU.right) - yU, Math.min(window.innerHeight, oU.bottom) - qU)
      },
      NU = (UU, oU) => UU.left < oU.right && oU.left < UU.right && UU.top < oU.bottom && oU.top < UU.bottom;
    var zU = yU(68),
      vU = yU(1350),
      tU = yU.n(vU),
      gU = yU(1548);
    let LU = 0,
      IU = !1;
    class BU {
      constructor() {
        this.element = null, this.shownKey = "", this.gap = null
      }
      setElement(UU) {
        this.element = UU, this.shownKey = "", this.gap = null
      }
      show(UU) {
        const oU = this.element;
        if (!oU) return;
        const yU = UU ? this.keepOnScreen(oU, UU) : null,
          qU = yU ? `${yU.left},${yU.top},${yU.width},${yU.height}` : "";
        if (qU === this.shownKey) return;
        const RU = "" === this.shownKey;
        this.shownKey = qU, oU.classList.toggle("Visible", null !== yU), yU && (oU.classList.toggle("Snap", RU), oU.style.width = `${yU.width}px`, oU.style.height = `${yU.height}px`, oU.style.transform = `translate(${yU.left}px, ${yU.top}px)`, RU && (oU.offsetWidth, oU.classList.remove("Snap")))
      }
      hide() {
        this.show(null)
      }
      keepOnScreen(UU, oU) {
        var yU;
        const qU = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!IU){IU=!0;const UU=document.createElement("div");UU.setAttribute("aria-hidden","true"),UU.style.cssText="position: fixed; top: 0; left: 0; width: 1rem; height: 0; visibility: hidden; pointer-events: none",document.body.appendChild(UU),new ResizeObserver((()=>{LU++})).observe(UU)}return String(LU)})()}`;
        (null === (yU = this.gap) || void 0 === yU ? void 0 : yU.key) !== qU && (this.gap = {
          px: parseFloat(getComputedStyle(UU).paddingLeft) || 0,
          key: qU
        });
        const RU = this.gap.px + 2,
          DU = Math.max(oU.left, RU),
          VU = Math.max(oU.top, RU),
          kU = Math.min(oU.left + oU.width, window.innerWidth - RU),
          MU = Math.min(oU.top + oU.height, window.innerHeight - RU);
        return kU <= DU || MU <= VU ? oU : {
          left: DU,
          top: VU,
          width: kU - DU,
          height: MU - VU
        }
      }
    }
    const jU = UU => {
      let {
        placer: oU,
        className: yU
      } = UU;
      const qU = (0, zU.useCallback)((UU => {
        oU.setElement(UU)
      }), [oU]);
      return (0, gU.jsx)("div", {
        ref: qU,
        className: tU()("PadReticle", yU),
        "aria-hidden": !0
      })
    };
    var SU = yU(10430);
    const dU = {
      x: 0,
      y: 0,
      visible: !1,
      pressed: !1
    };
    const uU = new class {
      constructor() {
        this.state = dU, this.listeners = new Set
      }
      get() {
        return this.state
      }
      set(UU) {
        if (oU = this.state, yU = UU, (oU.visible || yU.visible) && (oU.visible !== yU.visible || oU.x !== yU.x || oU.y !== yU.y || oU.pressed !== yU.pressed)) {
          var oU, yU;
          this.state = UU;
          for (const oU of this.listeners) oU(UU)
        }
      }
      hide() {
        this.set(dU)
      }
      subscribe(UU) {
        return this.listeners.add(UU), () => {
          this.listeners.delete(UU)
        }
      }
    };
    var XU = yU(10442);
    const EU = (UU, oU) => {
        let {
          kind: yU,
          holding: qU,
          hasPress: RU,
          hasBack: DU,
          slotHasItem: VU
        } = oU;
        switch (UU) {
          case "primary":
            return "slot" === yU ? "slotPrimary" : "recipe" === yU || "button" === yU ? RU ? "pressPrimary" : "click" : "textField" === yU ? "openKeyboard" : null;
          case "secondary":
            return "slot" === yU ? "slotSecondary" : "button" !== yU && "recipe" !== yU || !RU ? null : "pressSecondary";
          case "quickMove":
            return "slot" === yU && VU ? "slotQuickMove" : null;
          case "hotbarSwap":
            return "slot" === yU && VU && !qU ? "hotbarPick" : null;
          case "openButton":
            return "close";
          case "back":
            return qU ? "cancel" : DU ? "pressBack" : "close"
        }
      },
      WU = UU => {
        const oU = [];
        if (UU.hotbarPicking) return oU.push({
          actions: ["inventoryPrimary", "inventoryHotbarSwap"],
          labelKey: "inventorySwapHere"
        }), oU.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryCancel"
        }), oU;
        if (UU.holding) "slot" === UU.kind ? (oU.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryPlace"
        }), oU.push({
          actions: ["inventorySecondary"],
          labelKey: "inventoryPlaceOne"
        })) : "textField" === UU.kind && oU.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryType"
        }), oU.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryPutBack"
        }), oU.push({
          actions: ["inventoryDrop"],
          labelKey: "inventoryDrop"
        }), UU.openButtonCloses && oU.push({
          actions: ["inventory"],
          labelKey: "inventoryClose"
        });
        else {
          var yU;
          "slot" === UU.kind && UU.slotHasItem ? (oU.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryTake"
          }), oU.push({
            actions: ["inventorySecondary"],
            labelKey: "inventoryTakeHalf"
          }), oU.push({
            actions: ["inventoryQuickMove"],
            labelKey: UU.quickMoveToHotbar ? "inventoryToHotbar" : "inventoryQuickMove"
          }), oU.push({
            actions: ["inventoryHotbarSwap"],
            labelKey: "inventoryHotbarSwap"
          }), oU.push({
            actions: ["inventoryDrop"],
            labelKey: "inventoryDrop"
          })) : "button" !== UU.kind && "recipe" !== UU.kind || !UU.pressHints ? "button" === UU.kind || "recipe" === UU.kind ? oU.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventorySelect"
          }) : "textField" === UU.kind && oU.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryType"
          }) : (UU.pressHints.primary && oU.push({
            actions: ["inventoryPrimary"],
            labelKey: UU.pressHints.primary
          }), UU.pressHints.secondary && oU.push({
            actions: ["inventorySecondary"],
            labelKey: UU.pressHints.secondary
          }));
          const qU = null === (yU = UU.pressHints) || void 0 === yU ? void 0 : yU.back;
          qU && oU.push({
            actions: ["inventoryClose"],
            labelKey: qU
          });
          const RU = [];
          UU.openButtonCloses && RU.push("inventory"), qU || RU.push("inventoryClose"), RU.length > 0 && oU.push({
            actions: RU,
            labelKey: "inventoryClose"
          })
        }
        return oU.push({
          actions: ["inventoryPanelPrevious", "inventoryPanelNext"],
          labelKey: "inventoryPanels"
        }), UU.hasCategories ? oU.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryCategory"
        }) : UU.hasList && oU.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryPage"
        }), oU
      };
    var cU = yU(10446),
      iU = yU(3685);
    class fU {
      constructor(UU) {
        this.probes = UU, this.byContainer = new Map, this.byParent = new Map
      }
      find(UU, oU) {
        const yU = GU(UU, "y", oU);
        if (!yU) return null;
        let qU = this.byContainer.get(yU);
        return qU || (this.probes.push({
          element: yU,
          rect: qo(yU.getBoundingClientRect())
        }), qU = {
          container: yU,
          box: xU(yU),
          group: yo(yU)
        }, this.byContainer.set(yU, qU)), qU
      }
      findForParent(UU, oU) {
        let yU = this.byParent.get(UU);
        return void 0 === yU && (yU = this.find(UU, oU), this.byParent.set(UU, yU)), yU
      }
    }
    const Uo = new WeakMap;
    let oo = 0;
    const yo = UU => {
        let oU = Uo.get(UU);
        return oU || (oU = "el:" + oo++, Uo.set(UU, oU)), oU
      },
      qo = UU => ({
        left: UU.left,
        top: UU.top,
        width: UU.width,
        height: UU.height
      }),
      Ro = UU => UU.width > 0 && UU.height > 0,
      Do = (UU, oU) => Ro(UU) && UU.left + UU.width > 0 && UU.top + UU.height > 0 && UU.left < oU.width && UU.top < oU.height,
      Vo = (UU, oU, yU) => {
        const qU = UU.top + UU.height / 2;
        return Do(UU, oU) && (!yU || qU >= yU.top && qU <= yU.bottom)
      },
      ko = UU => ({
        x: UU.left + UU.width / 2,
        y: UU.top + UU.height / 2
      }),
      Mo = (UU, oU, yU) => UU < 0 ? yU >= 0 ? 0 : oU - 1 : ((UU + yU) % oU + oU) % oU,
      Zo = UU => "Left" === UU || "Right" === UU,
      no = (UU, oU, yU) => {
        const qU = Zo(yU),
          RU = qU ? UU.top : UU.left,
          DU = qU ? UU.height : UU.width,
          VU = qU ? oU.top : oU.left,
          kU = qU ? oU.height : oU.width,
          MU = Math.max(0, Math.max(VU - (RU + DU), RU - (VU + kU)));
        return DU > 1.5 * kU ? {
          gap: MU,
          offset: Math.max(0, VU - RU) + .1 * Math.max(0, RU - VU)
        } : {
          gap: MU,
          offset: Math.abs(VU + kU / 2 - (RU + DU / 2))
        }
      },
      To = (UU, oU, yU) => {
        const qU = ((UU, oU, yU) => {
          const qU = ko(UU),
            RU = ko(oU),
            DU = Zo(yU) ? Math.min(UU.width, oU.width) / 4 : Math.min(UU.height, oU.height) / 4;
          switch (yU) {
            case "Right":
              return RU.x - qU.x >= DU ? Math.max(0, oU.left - (UU.left + UU.width)) : null;
            case "Left":
              return qU.x - RU.x >= DU ? Math.max(0, UU.left - (oU.left + oU.width)) : null;
            case "Down":
              return RU.y - qU.y >= DU ? Math.max(0, oU.top - (UU.top + UU.height)) : null;
            case "Up":
              return qU.y - RU.y >= DU ? Math.max(0, UU.top - (oU.top + oU.height)) : null
          }
        })(UU, oU, yU);
        if (null === qU) return null;
        const RU = no(UU, oU, yU);
        return qU + 3 * RU.gap + .5 * RU.offset
      },
      ho = (UU, oU) => oU.visible || null !== oU.scrollGroup && oU.scrollGroup === UU.scrollGroup,
      Po = (UU, oU, yU, qU) => {
        let RU = null,
          DU = 1 / 0;
        for (const VU of oU) {
          if (VU.key === UU.key || !ho(UU, VU) || !qU(VU)) continue;
          const oU = To(UU.rect, VU.rect, yU);
          null !== oU && oU < DU && (RU = VU, DU = oU)
        }
        return RU
      },
      po = (UU, oU, yU) => {
        const qU = Po(UU, oU, yU, (() => !0));
        if (!qU || Zo(yU) || null === UU.scrollGroup || qU.scrollGroup === UU.scrollGroup) return qU;
        const RU = Po(UU, oU, yU, (oU => 0 === no(UU.rect, oU.rect, yU).gap));
        return null !== RU && void 0 !== RU ? RU : qU
      },
      mo = (UU, oU, yU) => {
        let qU = null,
          RU = 1 / 0;
        for (const DU of oU) {
          if (!DU.visible || yU && !yU(DU)) continue;
          const oU = ko(DU.rect),
            VU = Math.hypot(oU.x - UU.x, oU.y - UU.y);
          VU < RU && (qU = DU, RU = VU)
        }
        return qU
      },
      Co = UU => {
        const {
          rect: oU,
          clip: yU
        } = UU;
        if (!yU) return oU;
        const qU = Math.max(oU.left, yU.left),
          RU = Math.max(oU.top, yU.top);
        return {
          left: qU,
          top: RU,
          width: Math.min(oU.left + oU.width, yU.left + yU.width) - qU,
          height: Math.min(oU.top + oU.height, yU.top + yU.height) - RU
        }
      },
      wo = (UU, oU) => oU.x >= UU.left && oU.x < UU.left + UU.width && oU.y >= UU.top && oU.y < UU.top + UU.height,
      Ko = (UU, oU) => {
        let yU = null,
          qU = 1 / 0;
        for (const RU of oU) {
          const oU = Co(RU);
          (RU.visible || RU.clip) && wo(oU, UU) && (oU.width * oU.height < qU && (yU = RU, qU = oU.width * oU.height))
        }
        return yU
      },
      Fo = UU => {
        let oU = null;
        for (const yU of UU) {
          if (!yU.visible) continue;
          if (!oU) {
            oU = yU;
            continue
          }
          const UU = Math.min(oU.rect.height, yU.rect.height) / 2,
            qU = yU.rect.top - oU.rect.top;
          (qU < -UU || Math.abs(qU) <= UU && yU.rect.left < oU.rect.left) && (oU = yU)
        }
        return oU
      },
      eo = (UU, oU, yU, qU, RU) => {
        const DU = RU % oU,
          VU = Math.floor(RU / oU);
        return {
          left: UU.left + DU * yU,
          top: UU.top + VU * qU,
          width: UU.width,
          height: UU.height
        }
      },
      so = ".EntireInventoryWrapper .Inventory, .HotBarGameItemsContainer",
      ro = ".LazyLoadedItemWrapper",
      ao = ["[data-inven-idx]", "[data-recipe-key]", "[role=button]", "button", "input:not([type=hidden])", "textarea", ".CreativeCategoryTab", ".CreativeCategoryDropdownButton", ".CreativeCategoryDropdownOption", "[data-craft-ingredient]"].join(","),
      Oo = [
        ["hotbar", ".HotBarGameItemsContainer"],
        ["gameButtons", ".ClientGameInventoryButtons"],
        ["categories", ".CreativeCategoryRail"],
        ["recipe", ".CraftableInfo"],
        ["armour", ".ArmourItemSlots"],
        ["main", ".InvenBodyRight"],
        ["left", ".InvenLeftSide"]
      ],
      Jo = ["gameButtons", "categories", "left", "recipe", "armour", "main", "hotbar"],
      Go = UU => UU.hasAttribute("data-inven-idx") ? "slot" : UU.hasAttribute("data-recipe-key") ? "recipe" : UU.hasAttribute("data-craft-ingredient") || (0, iU.s)(UU) ? "info" : (0, SU.P)(UU) ? "textField" : "button",
      Yo = (UU, oU) => "slot" === oU ? Number(UU.getAttribute("data-inven-idx")) : null,
      Qo = UU => UU.matches(ro) ? UU.querySelector(ao) : UU,
      Ao = UU => {
        var oU, yU;
        return {
          element: UU,
          recipe: null !== (oU = UU && (null === (yU = Qo(UU)) || void 0 === yU ? void 0 : yU.getAttribute("data-recipe-key"))) && void 0 !== oU ? oU : null
        }
      },
      Ho = UU => {
        const oU = Qo(UU);
        if (!oU) return {
          kind: "pending",
          idx: null
        };
        const yU = Go(oU);
        return {
          kind: yU,
          idx: Yo(oU, yU)
        }
      },
      bo = UU => {
        const oU = [];
        for (const [yU, qU] of Oo) {
          UU.matches(qU) && oU.push([yU, UU]);
          for (const RU of UU.querySelectorAll(qU)) oU.push([yU, RU])
        }
        return oU
      },
      xo = (UU, oU) => {
        for (const [yU, qU] of UU)
          if (qU.contains(oU)) return yU;
        return "other"
      },
      No = (UU, oU, yU, qU, RU, DU, VU, kU) => {
        var MU;
        const ZU = UU.children,
          nU = qo(ZU[0].getBoundingClientRect()),
          TU = [{
            element: ZU[0],
            rect: nU
          }];
        if (DU.push(TU[0]), 0 === nU.width || 0 === nU.height) return;
        let hU = 1;
        for (; hU < ZU.length && Math.abs(ZU[hU].getBoundingClientRect().top - nU.top) < 1;) hU++;
        const PU = UU => {
            const oU = {
              element: ZU[UU],
              rect: qo(ZU[UU].getBoundingClientRect())
            };
            return DU.push(oU), TU.push(oU), oU.rect
          },
          pU = hU > 1 ? PU(1).left - nU.left : nU.width,
          mU = ZU.length > hU ? PU(hU).top - nU.top : nU.height,
          CU = VU.find(UU, oU);
        let wU = null;
        if (CU) {
          var KU;
          const {
            container: UU,
            box: oU
          } = CU;
          wU = null !== (KU = kU.get(UU)) && void 0 !== KU ? KU : null, wU || (wU = {
            top: UU.scrollTop,
            left: UU.scrollLeft,
            box: oU,
            viewport: qU,
            targets: [],
            probes: [],
            holdsOthers: !1
          }, kU.set(UU, wU)), wU.probes.push(...TU)
        }
        const FU = RU.length;
        for (let rU = 0; rU < ZU.length; rU++) {
          var eU, lU, sU;
          const UU = ZU[rU],
            oU = eo(nU, hU, pU, mU, rU),
            DU = UU.firstElementChild ? UU.querySelector(ao) : null,
            VU = DU ? Go(DU) : "pending";
          RU.push({
            key: yo(UU),
            rect: oU,
            panel: yU,
            scrollGroup: null !== (eU = null === CU || void 0 === CU ? void 0 : CU.group) && void 0 !== eU ? eU : null,
            visible: Vo(oU, qU, null === CU || void 0 === CU ? void 0 : CU.box),
            clip: null !== (lU = null === CU || void 0 === CU ? void 0 : CU.box) && void 0 !== lU ? lU : null,
            element: UU,
            kind: VU,
            idx: DU ? Yo(DU, VU) : null,
            scrollContainer: null !== (sU = null === CU || void 0 === CU ? void 0 : CU.container) && void 0 !== sU ? sU : null
          })
        }
        null === (MU = wU) || void 0 === MU || MU.targets.push(...RU.slice(FU))
      },
      zo = UU => UU instanceof Element && null !== UU.closest(ro),
      vo = UU => null !== UU.scrollContainer && zo(UU.element);
    class to {
      constructor() {
        this.latched = null, this.presses = 0
      }
      press(UU, oU, yU, qU) {
        this.latched = {
          source: UU,
          focusKey: oU,
          sinceMs: yU,
          hold: {
            id: ++this.presses,
            holdMs: qU
          }
        }
      }
      update(UU, oU, yU) {
        const qU = this.latched;
        return qU ? UU && oU === qU.focusKey ? yU - qU.sinceMs < qU.hold.holdMs ? null : (this.latched = null, qU.source) : (this.latched = null, null) : null
      }
      getHold() {
        var UU, oU;
        return null !== (UU = null === (oU = this.latched) || void 0 === oU ? void 0 : oU.hold) && void 0 !== UU ? UU : null
      }
      reset() {
        this.latched = null
      }
    }
    var go = yU(10449);
    const Lo = {
        kind: "none"
      },
      Io = UU => ({
        x: UU.clientX,
        y: UU.clientY
      }),
      Bo = () => 2 * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
    class jo {
      constructor() {
        this.hovered = Lo, this.signature = "", this.holding = !1, this.lastPoint = {
          clientX: 0,
          clientY: 0
        }
      }
      sync(UU, oU, yU, qU, RU) {
        const DU = null !== oU ? {
            kind: "slot",
            idx: oU
          } : yU ? {
            kind: "element",
            element: yU
          } : Lo,
          VU = `${RU}|${Math.round(qU.clientX)},${Math.round(qU.clientY)}`,
          kU = (MU = this.hovered, ZU = DU, "slot" === MU.kind && "slot" === ZU.kind ? MU.idx === ZU.idx : "element" === MU.kind && "element" === ZU.kind ? MU.element === ZU.element : MU.kind === ZU.kind);
        var MU, ZU;
        if (kU && VU === this.signature) return;
        const nU = !kU || RU !== this.holding || "" === this.signature;
        this.signature = VU, this.holding = RU, this.lastPoint = qU;
        const TU = this.hovered;
        if (this.hovered = DU, "slot" === DU.kind) return this.leaveElement(TU, null, qU), void(nU ? UU.hover(DU.idx, qU) : UU.moveTo(qU));
        if (kU) return void("element" === DU.kind ? (0, SU.p)(DU.element, DU.element, Io(qU)) : UU.hover(null, qU));
        UU.hover(null, qU);
        const hU = "element" === DU.kind ? DU.element : null;
        "element" === TU.kind ? (0, SU.p)(TU.element, hU, Io(qU)) : hU && (0, SU.p)(null, hU, Io(qU))
      }
      invalidate() {
        this.signature = ""
      }
      clear(UU) {
        const oU = this.hovered;
        this.hovered = Lo, this.signature = "", "none" !== oU.kind && (this.leaveElement(oU, null, this.lastPoint), UU && "slot" === oU.kind && UU.hover(null, this.lastPoint))
      }
      leaveElement(UU, oU, yU) {
        "element" === UU.kind && (0, SU.p)(UU.element, oU, Io(yU))
      }
    }
    class So {
      constructor() {
        this.lastTiltedMs = -1 / 0
      }
      update(UU, oU) {
        rU(UU) && (this.lastTiltedMs = oU)
      }
      allowsClick(UU) {
        return UU - this.lastTiltedMs > 150
      }
    }
    class uo {
      constructor() {
        this.remainder = 0, this.container = null
      }
      isScrolling(UU) {
        return 0 !== (0, pU.h)(UU, .2).y
      }
      step(UU, oU, yU) {
        UU !== this.container && (this.container = UU, this.remainder = 0);
        const qU = aU(oU, yU).y;
        if (0 === qU) return this.remainder = 0, !1;
        const RU = this.remainder + qU,
          DU = Math.trunc(RU);
        if (this.remainder = RU - DU, 0 === DU) return !1;
        const VU = UU.scrollTop;
        return UU.scrollTop = VU + DU, UU.scrollTop !== VU
      }
      current() {
        var UU;
        return null !== (UU = this.container) && void 0 !== UU && UU.isConnected ? this.container : null
      }
      reset() {
        this.remainder = 0, this.container = null
      }
    }
    var Xo = yU(10451);
    const Eo = "[data-pad-inventory-default]",
      Wo = ".HotBarGameItemsContainer .InvenItem.Selected",
      co = {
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
      io = [
        ["primary", "inventoryPrimary"],
        ["secondary", "inventorySecondary"],
        ["quickMove", "inventoryQuickMove"],
        ["hotbarSwap", "inventoryHotbarSwap"],
        ["back", "inventoryClose"],
        ["openButton", "inventory"]
      ],
      fo = ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryHotbarSwap", "inventoryClose", "inventoryDrop"],
      Uy = ["inventoryPanelPrevious", "inventoryPanelNext", "menuPageUp", "menuPageDown"],
      oy = [...fo, ...Uy],
      yy = () => {
        return UU = (0, nU.k)("inventory"), !oy.map(nU.k).includes(UU) && !(0, pU.F)(UU);
        var UU
      },
      qy = new Set(["slotPrimary", "slotSecondary", "slotQuickMove", "pressPrimary", "pressSecondary", "openKeyboard"]),
      Ry = (UU, oU) => {
        const yU = !(null === oU || void 0 === oU || !oU.isHolding());
        return function(UU, oU) {
          const yU = UU.find((UU => UU.visible && oU(UU)));
          if (yU) return yU;
          for (var qU = arguments.length, RU = new Array(qU > 2 ? qU - 2 : 0), DU = 2; DU < qU; DU++) RU[DU - 2] = arguments[DU];
          for (const VU of RU) {
            const oU = Fo(UU.filter(VU));
            if (oU) return oU
          }
          return Fo(UU)
        }(UU, (UU => {
          const {
            element: oU
          } = UU;
          return oU.matches(Eo) || null !== oU.querySelector(Eo) || oU.matches(Wo)
        }), (UU => "slot" === UU.kind ? yU || null !== UU.idx && !(null === oU || void 0 === oU || !oU.hasItemAt(UU.idx)) : "recipe" === UU.kind || "pending" === UU.kind), (UU => "slot" === UU.kind || "button" === UU.kind))
      };
    class Dy {
      constructor() {
        this.set = null, this.observer = new MutationObserver((UU => {
          UU.some((UU => !zo(UU.target))) && (this.set = null)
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
              oU = [];
            let yU = !1;
            const qU = {
                width: window.innerWidth,
                height: window.innerHeight
              },
              RU = new Map,
              DU = new fU(oU);
            for (const TU of document.querySelectorAll(so)) {
              const nU = bo(TU);
              yU ||= null !== TU.querySelector(".CreativeCategoryTab");
              for (const yU of TU.querySelectorAll(`${ro}:first-child`)) {
                const VU = yU.parentElement;
                No(VU, TU, xo(nU, VU), qU, UU, oU, DU, RU)
              }
              for (const yU of TU.querySelectorAll(ao)) {
                var VU, kU, MU, ZU;
                if (yU.closest(ro) || yU.closest("[data-pad-ignore]")) continue;
                const hU = null === (VU = yU.parentElement) || void 0 === VU ? void 0 : VU.closest(ao);
                if (hU && TU.contains(hU)) continue;
                const PU = Go(yU),
                  pU = Yo(yU, PU);
                if (-1 === pU) continue;
                const mU = qo(yU.getBoundingClientRect());
                oU.push({
                  element: yU,
                  rect: mU
                });
                const CU = DU.findForParent(yU.parentElement, TU),
                  wU = CU && !RU.has(CU.container) ? CU : null;
                (wU ? Ro(mU) : Do(mU, qU)) && UU.push({
                  key: yo(yU),
                  rect: mU,
                  panel: xo(nU, yU),
                  scrollGroup: null !== (kU = null === wU || void 0 === wU ? void 0 : wU.group) && void 0 !== kU ? kU : null,
                  visible: Vo(mU, qU, null === wU || void 0 === wU ? void 0 : wU.box),
                  clip: null !== (MU = null === wU || void 0 === wU ? void 0 : wU.box) && void 0 !== MU ? MU : null,
                  element: yU,
                  kind: PU,
                  idx: pU,
                  scrollContainer: null !== (ZU = null === wU || void 0 === wU ? void 0 : wU.container) && void 0 !== ZU ? ZU : null
                })
              }
            }
            for (const [TU, hU] of RU) hU.holdsOthers = oU.some((UU => UU.element !== TU && TU.contains(UU.element) && !UU.element.closest(ro)));
            const nU = new Map;
            for (const TU of UU) nU.set(TU.element, TU);
            return {
              targets: UU,
              byElement: nU,
              hasCategories: yU,
              probes: oU,
              scrollers: RU
            }
          })(), this.observer.disconnect();
          for (const UU of document.querySelectorAll(so)) this.observer.observe(UU, {
            childList: !0,
            subtree: !0,
            attributes: !0,
            attributeFilter: ["class", "disabled", "aria-disabled", "tabindex", "data-inven-idx"]
          })
        }
        return this.set
      }
      scrolled(UU) {
        !this.set || UU instanceof Element && ((UU, oU) => {
          const yU = UU.scrollers.get(oU);
          if (!yU || yU.holdsOthers || oU.scrollLeft !== yU.left) return !1;
          const qU = oU.scrollTop - yU.top;
          if (0 === qU) return !0;
          yU.top = oU.scrollTop;
          for (const RU of yU.probes) RU.rect.top -= qU;
          for (const RU of yU.targets) RU.rect.top -= qU, RU.visible = Vo(RU.rect, yU.viewport, yU.box);
          return !0
        })(this.set, UU) || (this.set = null)
      }
      revalidate() {
        this.set && this.set.probes.some((UU => {
          return oU = UU.rect, yU = UU.element.getBoundingClientRect(), !(oU.left === yU.left && oU.top === yU.top && oU.width === yU.width && oU.height === yU.height);
          var oU, yU
        })) && (this.set = null)
      }
      disconnect() {
        this.observer.disconnect(), this.set = null
      }
    }
    const Vy = new class {
        constructor() {
          this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(pU.z.map((UU => [UU, (0, mU.c)(pU.C)]))), this.stickRepeat = new pU.b((0, mU.c)(pU.jb)), this.pageUpTimer = (0, mU.c)(pU.db), this.pageDownTimer = (0, mU.c)(pU.db), this.stickGate = new lU, this.pointer = null, this.activePress = null, this.dropLatch = new to, this.scroller = new uo, this.scrollStickClick = new So, this.hover = new jo, this.lastRealPointer = null, this.placeAfterCategory = null, this.hotbarPick = null, this.ring = new BU, this.targets = new Dy, this.hasCategories = !1, this.wasShowing = !1, this.state = go.c, this.isActive = () => (0, cU.m)(), this.isShowing = () => "inventory" === TU.d.getActiveConsumerName() && (0, PU.i)(), this.getState = () => this.state, this.isSteppingSlots = () => this.isShowing() && null === this.pointer, this.onDeactivate = () => {
            this.endInteraction((0, cU.i)()), (0, cU.m)() || this.forgetSurface()
          }, this.forgetSurface = () => {
            var UU;
            this.reopenSlotIdx = null !== (UU = this.focused ? Ho(this.focused).idx : null) && void 0 !== UU ? UU : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, cU.w)(), this.panelMemory.clear(), this.targets.disconnect()
          }, this.onFrame = UU => {
            (0, kU.unstable_batchedUpdates)((() => {
              this.frame(UU)
            }))
          }, this.shouldBlockRealPointer = UU => UU.isTrusted && !(0, wU.t)(UU) && this.isShowing(), this.noteRealPointer = UU => {
            UU instanceof MouseEvent && UU.isTrusted && !(0, wU.t)(UU) && (this.lastRealPointer ??= {
              x: 0,
              y: 0
            }, this.lastRealPointer.x = UU.clientX, this.lastRealPointer.y = UU.clientY)
          }, this.wakePressActs = UU => {
            var oU;
            return UU === (0, nU.k)("inventoryClose") ? !(null !== (oU = (0, cU.i)()) && void 0 !== oU && oU.isHolding()) : !(UU !== (0, nU.k)("inventory") || !yy()) || ((0, pU.F)(UU) ? this.isNavButton(UU) : Uy.some((oU => (0, nU.k)(oU) === UU)))
          }
        }
        frame(UU) {
          var oU, yU, qU, RU, DU;
          const VU = (0, cU.i)();
          if (!(0, PU.i)()) return void(this.wasShowing && (this.endInteraction(VU), this.rehoverRealPointer()));
          this.wasShowing = !0, this.applyFocusRequest(), UU.wokeDevice && this.focusWakePointer(!(null === VU || void 0 === VU || !VU.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, hU.k)().inventoryNavigation || this.pointer || this.engagePointer();
          const kU = performance.now();
          this.handleNavigation(UU, kU), this.handlePanels(UU), this.handlePaging(UU, kU), this.handleScroll(UU), this.handleButtons(UU, kU, VU), this.applyFocusRequest(), this.pointer && this.hoverAtPointer();
          const MU = this.ensureFocus(),
            ZU = this.focusContext(VU);
          this.ring.show(MU);
          const TU = "slot" === ZU.kind ? ZU.idx : null,
            pU = null !== (oU = null === (yU = ZU.actionElement) || void 0 === yU ? void 0 : yU.querySelector(".DoCraftItem")) && void 0 !== oU ? oU : ZU.actionElement;
          this.pointer ? (this.hover.sync(VU, TU, pU, ((UU, oU) => {
            const yU = oU ? Bo() : 0;
            return {
              clientX: UU.x - yU,
              clientY: UU.y - yU
            }
          })(this.pointer, ZU.holding), ZU.holding), uU.set({
            x: this.pointer.x,
            y: this.pointer.y,
            visible: !0,
            pressed: UU.isHeld((0, nU.k)("inventoryPrimary"))
          })) : MU && this.focused && this.hover.sync(VU, TU, pU, ((UU, oU) => {
            if (!oU) return {
              clientX: UU.left + UU.width - 10,
              clientY: UU.top + UU.height / 2 - 10
            };
            const yU = Bo();
            return {
              clientX: UU.left + UU.width / 2 - yU,
              clientY: UU.top + UU.height / 2 - yU
            }
          })(MU, ZU.holding), ZU.holding), this.publishState({
            showing: !0,
            kind: ZU.kind,
            holding: ZU.holding,
            slotHasItem: ZU.slotHasItem,
            pressHints: null !== (qU = null === (RU = ZU.press) || void 0 === RU ? void 0 : RU.hints) && void 0 !== qU ? qU : null,
            hasCategories: this.hasCategories,
            hasList: !!this.focusTarget && vo(this.focusTarget),
            openButtonCloses: yy(),
            steppingSlots: null === this.pointer,
            quickMoveToHotbar: "slot" === ZU.kind && !(null === (DU = ZU.actionElement) || void 0 === DU || !DU.closest(".CreativeItemSlots")),
            dropStackHold: this.dropLatch.getHold(),
            hotbarPicking: null !== this.hotbarPick
          })
        }
        focusWakePointer(UU) {
          var oU;
          const yU = (0, PU.b)();
          if (!yU) return;
          this.targets.revalidate();
          const qU = this.getTargets().targets;
          this.setFocus(null !== (oU = Ko(yU, qU)) && void 0 !== oU ? oU : UU ? mo(yU, qU, (UU => {
            let {
              rect: oU
            } = UU;
            const qU = Math.max(oU.left - yU.x, 0, yU.x - (oU.left + oU.width)),
              RU = Math.max(oU.top - yU.y, 0, yU.y - (oU.top + oU.height));
            return Math.hypot(qU, RU) <= Math.min(oU.width, oU.height) / 2
          })) : null, !1), "cursor" === (0, hU.k)().inventoryNavigation && (this.pointer = {
            x: yU.x,
            y: yU.y,
            speedRamp: 0
          })
        }
        rehoverRealPointer() {
          const UU = this.lastRealPointer;
          if (!UU || "keyboardMouse" !== MU.e.get("activeInputDevice")) return;
          const oU = document.elementFromPoint(UU.x, UU.y);
          oU && (0, SU.p)(null, oU, UU)
        }
        endInteraction(UU) {
          this.wasShowing = !1, this.hotbarPick = null, this.releasePress(), this.dropLatch.reset(), this.scroller.reset();
          for (const oU of this.dpadTimers.values()) oU.reset();
          this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(UU), this.ring.hide(), this.releasePointer(), this.publishState(go.c)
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
          if (null === UU || void 0 === UU || !UU.isConnected || !UU.closest(so)) return null;
          const oU = UU.getBoundingClientRect();
          return oU.width > 0 && oU.height > 0 ? {
            left: oU.left,
            top: oU.top,
            width: oU.width,
            height: oU.height
          } : null
        }
        ensureFocus() {
          const UU = this.readFocusRect();
          if (UU || this.pointer) return UU;
          const {
            targets: oU,
            byElement: yU
          } = this.getTargets();
          let qU = null,
            RU = !1;
          if (this.lastRect) qU = mo(ko(this.lastRect), oU);
          else {
            var DU, VU;
            const UU = ((UU, oU) => {
                const yU = document.querySelector(".EntireInventoryWrapper [data-pad-inventory-start]");
                return yU ? Ry(UU.filter((UU => yU.contains(UU.element))), oU) : null
              })(oU, (0, cU.i)()),
              kU = oU.find((UU => null !== UU.idx && UU.idx === this.reopenSlotIdx)),
              MU = document.querySelector(Wo);
            RU = null !== UU || void 0 !== kU, qU = null !== (DU = null !== (VU = null !== UU && void 0 !== UU ? UU : kU) && void 0 !== VU ? VU : MU && yU.get(MU)) && void 0 !== DU ? DU : Fo(oU)
          }
          return this.setFocus(qU, RU), this.lastRect
        }
        setFocus(UU) {
          let oU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          UU && (this.focused = UU.element, this.focusTarget = UU, this.panelMemory.set(UU.panel, UU.element), oU && UU.scrollContainer && ((UU, oU) => {
            const yU = UU.getBoundingClientRect(),
              qU = xU(oU),
              RU = oU.scrollTop;
            return yU.top < qU.top ? oU.scrollTop -= qU.top - yU.top : yU.bottom > qU.bottom && (oU.scrollTop += yU.bottom - qU.bottom), oU.scrollTop !== RU
          })(UU.element, UU.scrollContainer) && this.targets.invalidate(), this.lastRect = this.readFocusRect(), this.followFocusJump())
        }
        followFocusJump() {
          if (this.pointer)
            if ("cursor" === (0, hU.k)().inventoryNavigation) {
              if (this.lastRect) {
                const UU = ko(this.lastRect);
                this.pointer = {
                  x: UU.x,
                  y: UU.y,
                  speedRamp: 0
                }
              }
            } else this.releasePointer()
        }
        engagePointer() {
          const UU = this.lastRect ? ko(this.lastRect) : {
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
          this.pointer = null, uU.hide()
        }
        hoverAtPointer() {
          var UU;
          const oU = Ko(this.pointer, this.getTargets().targets);
          this.focusTarget = oU, (null === oU || void 0 === oU ? void 0 : oU.element) !== this.focused && (this.focused = null !== (UU = null === oU || void 0 === oU ? void 0 : oU.element) && void 0 !== UU ? UU : null, oU && (this.panelMemory.set(oU.panel, oU.element), this.lastRect = this.readFocusRect()))
        }
        moveCursor(UU, oU) {
          const yU = this.focusTarget,
            qU = yU && (0, hU.k)().cursorMagnetism ? ko(Co(yU)) : null;
          this.pointer = sU(this.pointer, {
            stick: UU.leftStick,
            moveDeadzone: (0, hU.k)().moveDeadzone,
            dpad: oU,
            dtMs: UU.dtMs,
            cursorSpeedPercent: (0, hU.k)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: {
              overInteractive: !1,
              magnetTarget: qU
            }
          })
        }
        move(UU) {
          this.targets.revalidate();
          const oU = this.currentTarget();
          oU && this.setFocus(po(oU, this.getTargets().targets, UU))
        }
        step(UU) {
          const oU = this.pointer;
          if (oU && (this.releasePointer(), !this.focused)) return this.targets.revalidate(), void this.setFocus(((UU, oU, yU) => {
            var qU;
            const RU = {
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
            return null !== (qU = po(RU, oU, yU)) && void 0 !== qU ? qU : mo(UU, oU)
          })(oU, this.getTargets().targets, UU));
          this.move(UU)
        }
        isNavButton(UU) {
          return !fo.some((oU => (0, nU.k)(oU) === UU)) && !(UU === (0, nU.k)("inventory") && yy())
        }
        handleNavigation(UU, oU) {
          const yU = (0, hU.k)().inventoryNavigation,
            qU = {
              x: 0,
              y: 0
            };
          let RU = null;
          for (const MU of pU.z) {
            const DU = this.isNavButton(MU) && UU.isHeld(MU);
            DU && (qU.x += co[MU].x, qU.y += co[MU].y), this.dpadTimers.get(MU).update(DU, oU) && "cursor" !== yU && (RU ??= MU)
          }
          const DU = this.stickGate.update(UU.leftStick, (0, hU.k)().moveDeadzone);
          if (RU && (this.step(RU), this.stickGate.lock()), "slot" !== yU) {
            const oU = ((UU, oU, yU, qU) => "hybrid" !== UU ? "cursor" === UU : !qU && (oU || yU))(yU, null !== this.pointer, DU, null !== RU);
            return oU && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(UU, "cursor" === yU ? qU : {
              x: 0,
              y: 0
            }))
          }
          const VU = (0, pU.h)(UU.leftStick, (0, hU.k)().moveDeadzone),
            kU = this.stickRepeat.update(DU ? (0, pU.lb)(VU) : null, oU);
          kU && this.move(kU)
        }
        applyCategoryPlace() {
          const UU = this.placeAfterCategory;
          if (!UU) return;
          this.placeAfterCategory = null, this.targets.invalidate();
          const oU = mo(ko(UU.rect), this.getTargets().targets, (oU => oU.scrollGroup === UU.scrollGroup));
          this.setFocus(oU, !1)
        }
        applyFocusRequest() {
          const UU = (0, cU.w)();
          UU && (this.targets.invalidate(), this.setFocus((0, cU.e)(this.getTargets().targets, UU)))
        }
        handlePanels(UU) {
          var oU, yU, qU;
          const RU = UU.wasPressed((0, nU.k)("inventoryPanelPrevious")),
            DU = UU.wasPressed((0, nU.k)("inventoryPanelNext"));
          if (!RU && !DU) return;
          const {
            targets: VU
          } = this.getTargets(), kU = (MU = ((UU, oU) => {
            const yU = [];
            for (const RU of UU) RU.visible && !yU.includes(RU.panel) && yU.push(RU.panel);
            const qU = UU => {
              const qU = oU.indexOf(UU);
              return -1 === qU ? oU.length + yU.indexOf(UU) : qU
            };
            return yU.sort(((UU, oU) => qU(UU) - qU(oU)))
          })(VU, Jo), ZU = null !== (oU = null === (yU = this.focusTarget) || void 0 === yU ? void 0 : yU.panel) && void 0 !== oU ? oU : null, TU = DU ? 1 : -1, 0 === MU.length ? null : MU[Mo(null === ZU ? -1 : MU.indexOf(ZU), MU.length, TU)]);
          var MU, ZU, TU;
          if (null === kU) return;
          const hU = this.panelMemory.get(kU),
            PU = VU.filter((UU => UU.panel === kU)),
            pU = null !== (qU = PU.find((UU => UU.element === hU && UU.visible))) && void 0 !== qU ? qU : Ry(PU, (0, cU.i)());
          this.setFocus(pU)
        }
        handlePaging(UU, oU) {
          const yU = (0, nU.k)("menuPageUp"),
            qU = (0, nU.k)("menuPageDown"),
            RU = this.pageUpTimer.update(UU.isHeld(yU), oU),
            DU = this.pageDownTimer.update(UU.isHeld(qU), oU);
          if (!RU && !DU) return;
          const VU = DU ? 1 : -1;
          if (!UU.wasPressed(DU ? qU : yU) && this.hasCategories) return;
          if ((UU => {
              const oU = Array.from(document.querySelectorAll(".EntireInventoryWrapper .CreativeCategoryTab"));
              if (0 === oU.length) return !1;
              const yU = oU.findIndex((UU => UU.classList.contains("Selected"))),
                qU = oU[Mo(yU, oU.length, UU)];
              return (0, SU.m)(qU, (0, SU.B)(qU)), !0
            })(VU)) {
            var kU, MU;
            this.targets.invalidate();
            const UU = null !== (kU = null === (MU = this.focusTarget) || void 0 === MU ? void 0 : MU.scrollGroup) && void 0 !== kU ? kU : null,
              oU = this.readFocusRect();
            return void(this.placeAfterCategory = null !== UU && oU && !this.pointer ? {
              rect: oU,
              scrollGroup: UU
            } : null)
          }
          const {
            targets: ZU
          } = this.getTargets(), TU = this.currentTarget(), hU = TU && vo(TU) ? TU : ZU.find((UU => vo(UU) && UU.visible));
          if (!hU) return;
          const PU = ((UU, oU, yU, qU) => {
            if (null === UU.scrollGroup) return null;
            const RU = ko(UU.rect),
              DU = RU.x,
              VU = RU.y + ("Down" === yU ? qU : -qU);
            let kU = null,
              MU = 1 / 0;
            for (const ZU of oU) {
              if (ZU.scrollGroup !== UU.scrollGroup || ZU.key === UU.key) continue;
              const oU = ko(ZU.rect);
              if ("Down" === yU ? oU.y <= RU.y : oU.y >= RU.y) continue;
              const qU = Math.hypot(oU.x - DU, oU.y - VU);
              qU < MU && (kU = ZU, MU = qU)
            }
            return kU
          })(hU, ZU, VU > 0 ? "Down" : "Up", hU.scrollContainer.clientHeight);
          this.setFocus(null !== PU && void 0 !== PU ? PU : hU)
        }
        handleScroll(UU) {
          var oU, yU, qU, RU, DU, VU;
          if (!this.scroller.isScrolling(UU.rightStick)) return void this.scroller.reset();
          const {
            targets: kU
          } = this.getTargets(), MU = this.pointer, ZU = !MU && this.focusTarget && vo(this.focusTarget) ? this.focusTarget.scrollContainer : null, nU = MU && (null === (oU = kU.find((UU => UU.clip && wo(UU.clip, MU)))) || void 0 === oU ? void 0 : oU.scrollContainer), TU = null !== (yU = null !== (qU = null !== (RU = this.scroller.current()) && void 0 !== RU ? RU : nU) && void 0 !== qU ? qU : ZU) && void 0 !== yU ? yU : null === (DU = kU.find(vo)) || void 0 === DU ? void 0 : DU.scrollContainer;
          if (!TU || !this.scroller.step(TU, UU.rightStick, UU.dtMs)) return;
          this.targets.scrolled(TU);
          const hU = MU || (null === (VU = this.focusTarget) || void 0 === VU ? void 0 : VU.scrollContainer) !== TU ? null : this.readFocusRect();
          if (!hU) return;
          const PU = xU(TU),
            pU = ko(hU);
          if (pU.y < PU.top || pU.y > PU.bottom) {
            const UU = this.focusTarget.scrollGroup,
              oU = mo(pU, this.getTargets().targets, (oU => oU.scrollGroup === UU));
            this.setFocus(oU, !1)
          }
        }
        focusContext(UU) {
          const {
            kind: oU,
            idx: yU
          } = this.focused ? Ho(this.focused) : {
            kind: null,
            idx: null
          }, qU = this.focused ? Qo(this.focused) : null, RU = qU ? (0, Xo.d)(qU) : null;
          return {
            kind: oU,
            idx: yU,
            actionElement: qU,
            press: RU,
            hasPress: null !== RU,
            hasBack: !(null === RU || void 0 === RU || !RU.back),
            holding: UU.isHolding(),
            slotHasItem: null !== yU && UU.hasItemAt(yU)
          }
        }
        handleButtons(UU, oU, yU) {
          var qU, RU;
          if (!this.activePress || UU.isHeld(this.activePress.button) && (qU = this.activePress.target, RU = this.focused, null !== qU.recipe ? Ao(RU).recipe === qU.recipe : RU === qU.element) || this.releasePress(), this.scrollStickClick.update(UU.rightStick, oU), !this.handleHotbarPick(UU, yU)) {
            for (const [qU, RU] of io) {
              const DU = (0, nU.k)(RU);
              if (!UU.wasPressed(DU) || "openButton" === qU && !yy()) continue;
              if ("RS" === DU && !this.scrollStickClick.allowsClick(oU)) continue;
              const VU = this.focusContext(yU),
                kU = EU(qU, VU);
              kU && this.runIntent(kU, VU, DU, yU)
            }
            this.handleDrop(UU, oU, yU)
          }
        }
        handleHotbarPick(UU, oU) {
          const yU = this.hotbarPick;
          if (!yU) return !1;
          const qU = UU.wasPressed((0, nU.k)("inventoryPrimary")) || UU.wasPressed((0, nU.k)("inventoryHotbarSwap"));
          if (!qU && !UU.wasPressed((0, nU.k)("inventoryClose")) && !oU.isHolding()) return !(UU.wasPressed((0, nU.k)("inventory")) && yy());
          const RU = this.focusTarget;
          qU && "hotbar" === (null === RU || void 0 === RU ? void 0 : RU.panel) && null !== RU.idx && RU.idx !== yU.idx && (oU.swapWithHotbar(RU.idx, yU.idx), this.afterAction()), this.hotbarPick = null;
          const DU = yU.element.isConnected ? this.getTargets().byElement.get(yU.element) : void 0;
          return DU && this.setFocus(DU), !0
        }
        startHotbarPick(UU) {
          var oU;
          const {
            targets: yU,
            byElement: qU
          } = this.getTargets(), RU = document.querySelector(Wo), DU = null !== (oU = RU && qU.get(RU)) && void 0 !== oU ? oU : yU.find((UU => "hotbar" === UU.panel));
          DU && this.focused && (this.hotbarPick = {
            idx: UU,
            element: this.focused
          }, this.setFocus(DU))
        }
        focusKey() {
          return this.focused ? yo(this.focused) : null
        }
        handleDrop(UU, oU, yU) {
          const qU = (0, nU.k)("inventoryDrop");
          if (UU.wasPressed(qU)) {
            const UU = (RU = this.focusContext(yU)).holding ? {
              kind: "AZ"
            } : "slot" === RU.kind && RU.slotHasItem && null !== RU.idx ? {
              kind: "slot",
              idx: RU.idx
            } : null;
            return void(UU && (this.dropFrom(UU, !1, yU), this.dropLatch.press(UU, this.focusKey(), oU, CU.e[(0, hU.k)().tapHoldTime].dropStackMs), this.afterAction()))
          }
          var RU;
          const DU = this.dropLatch.update(UU.isHeld(qU), this.focusKey(), oU);
          DU && ((UU, oU, yU) => "AZ" === UU.kind ? oU : !oU && yU(UU.idx))(DU, yU.isHolding(), yU.hasItemAt) && (this.dropFrom(DU, !0, yU), this.afterAction())
        }
        dropFrom(UU, oU, yU) {
          "AZ" === UU.kind ? yU.dropHeld(oU, this.slotPoint()) : yU.dropSlot(UU.idx, oU)
        }
        slotPoint() {
          return this.pointer ? {
            clientX: this.pointer.x,
            clientY: this.pointer.y
          } : this.lastRect ? (UU => {
            const oU = ko(UU);
            return {
              clientX: oU.x,
              clientY: oU.y
            }
          })(this.lastRect) : {
            clientX: 0,
            clientY: 0
          }
        }
        runIntent(UU, oU, yU, qU) {
          const RU = oU.idx,
            DU = oU.actionElement;
          switch (DU && qy.has(UU) && (0, wU.x)(DU), UU) {
            case "slotPrimary":
              qU.primary(RU, this.slotPoint());
              break;
            case "slotSecondary":
              qU.secondary(RU, this.slotPoint());
              break;
            case "slotQuickMove":
              qU.quickMove(RU, this.slotPoint());
              break;
            case "hotbarPick":
              this.startHotbarPick(RU);
              break;
            case "pressPrimary":
            case "pressSecondary":
              this.startPress(oU.press, "pressPrimary" === UU ? "primary" : "secondary", yU);
              break;
            case "click":
              (0, SU.m)(DU, (0, SU.B)(DU));
              break;
            case "openKeyboard":
              (0, SU.P)(DU) && (0, SU.M)(DU);
              break;
            case "pressBack":
              oU.press.back();
              break;
            case "cancel":
              qU.cancel();
              break;
            case "close":
              return this.releasePress(), void qU.close()
          }
          this.afterAction()
        }
        startPress(UU, oU, yU) {
          this.releasePress(), UU.press(oU) && (this.activePress = {
            handlers: UU,
            button: yU,
            target: Ao(this.focused)
          })
        }
        releasePress() {
          var UU, oU, yU;
          null === (UU = this.activePress) || void 0 === UU || null === (oU = (yU = UU.handlers).release) || void 0 === oU || oU.call(yU), this.activePress = null
        }
        afterAction() {
          this.targets.invalidate(), this.hover.invalidate()
        }
        publishState(UU) {
          ((UU, oU) => {
            var yU, qU, RU, DU, VU, kU;
            return UU.showing === oU.showing && UU.kind === oU.kind && UU.holding === oU.holding && UU.slotHasItem === oU.slotHasItem && (null === (yU = UU.pressHints) || void 0 === yU ? void 0 : yU.primary) === (null === (qU = oU.pressHints) || void 0 === qU ? void 0 : qU.primary) && (null === (RU = UU.pressHints) || void 0 === RU ? void 0 : RU.secondary) === (null === (DU = oU.pressHints) || void 0 === DU ? void 0 : DU.secondary) && (null === (VU = UU.pressHints) || void 0 === VU ? void 0 : VU.back) === (null === (kU = oU.pressHints) || void 0 === kU ? void 0 : kU.back) && UU.hasCategories === oU.hasCategories && UU.hasList === oU.hasList && UU.openButtonCloses === oU.openButtonCloses && UU.steppingSlots === oU.steppingSlots && UU.hotbarPicking === oU.hotbarPicking && UU.quickMoveToHotbar === oU.quickMoveToHotbar && UU.dropStackHold === oU.dropStackHold
          })(UU, this.state) || (this.state = UU, ZU.m.MT(go.e, UU))
        }
      },
      ky = ["pointermove", "pointerover", "pointerout", "mouseover", "mouseout"];
    var My = yU(10459),
      Zy = yU(390),
      ny = yU(1980),
      Ty = yU(9918);
    const hy = "[data-pad-secondary]",
      Py = UU => UU instanceof HTMLElement && (0, iU.n)(UU) && !(0, iU.s)(UU),
      py = UU => {
        const oU = UU.querySelector(hy);
        if (oU && Py(oU)) return oU;
        for (const RU of null !== (yU = null === (qU = UU.parentElement) || void 0 === qU ? void 0 : qU.children) && void 0 !== yU ? yU : []) {
          var yU, qU;
          if (RU !== UU && RU.matches(hy) && Py(RU)) return RU
        }
        return null
      },
      my = (UU, oU, yU, qU) => Math.max(0, Math.max(UU, yU) - Math.min(oU, qU)),
      Cy = (UU, oU, yU, qU) => Math.max(0, Math.min(oU, qU) - Math.max(UU, yU)),
      wy = (UU, oU, yU) => {
        const qU = (UU.left + UU.right) / 2,
          RU = (UU.top + UU.bottom) / 2,
          DU = (oU.left + oU.right) / 2,
          VU = (oU.top + oU.bottom) / 2;
        if ("Left" === yU || "Right" === yU) {
          const kU = "Right" === yU ? 1 : -1;
          return {
            forwardGap: "Right" === yU ? oU.left - UU.right : UU.left - oU.right,
            centreForward: (DU - qU) * kU,
            sidewaysGap: my(UU.top, UU.bottom, oU.top, oU.bottom),
            sidewaysOverlap: Cy(UU.top, UU.bottom, oU.top, oU.bottom),
            centreSideways: Math.abs(VU - RU),
            startSideways: Math.abs(oU.top - UU.top),
            fromSidewaysSize: UU.bottom - UU.top,
            toSidewaysSize: oU.bottom - oU.top,
            toLength: oU.right - oU.left
          }
        }
        const kU = "Down" === yU ? 1 : -1;
        return {
          forwardGap: "Down" === yU ? oU.top - UU.bottom : UU.top - oU.bottom,
          centreForward: (VU - RU) * kU,
          sidewaysGap: my(UU.left, UU.right, oU.left, oU.right),
          sidewaysOverlap: Cy(UU.left, UU.right, oU.left, oU.right),
          centreSideways: Math.abs(DU - qU),
          startSideways: Math.abs(oU.left - UU.left),
          fromSidewaysSize: UU.right - UU.left,
          toSidewaysSize: oU.right - oU.left,
          toLength: oU.bottom - oU.top
        }
      },
      Ky = UU => UU.centreForward > .5 && UU.forwardGap >= -UU.toLength / 2,
      Fy = UU => {
        const oU = UU.sidewaysOverlap > 0 ? 0 : 2 * UU.fromSidewaysSize,
          yU = UU.fromSidewaysSize > 1.5 * UU.toSidewaysSize ? UU.startSideways : UU.centreSideways;
        return Math.max(0, UU.forwardGap) + 3 * UU.sidewaysGap + oU + .1 * yU
      },
      ey = (UU, oU) => Cy(UU.top, UU.bottom, oU.top, oU.bottom) > 0 || oU.bottom - oU.top > oU.right - oU.left,
      ly = (UU, oU, yU, qU, RU, DU) => {
        const VU = RU ? ry(UU, oU, yU, RU) : new Set,
          kU = Oy(UU, oU, yU, VU);
        return kU < 0 && VU.size > 0 && DU ? sy(UU, oU, yU, DU) : qU && kU >= 0 ? ay(UU, oU, yU, qU, kU, VU) : kU
      },
      sy = (UU, oU, yU, qU) => {
        const RU = new Set,
          DU = Oy(UU, oU, "Up", RU) >= 0,
          VU = Oy(UU, oU, "Down", RU) >= 0,
          kU = new Set;
        return oU.forEach(((oU, yU) => {
          const RU = oU.top + oU.bottom < UU.top + UU.bottom;
          qU[yU] && !(RU ? DU : VU) || kU.add(yU)
        })), Oy(UU, oU, yU, kU)
      },
      ry = (UU, oU, yU, qU) => {
        const RU = new Set;
        return "Left" !== yU && "Right" !== yU || oU.forEach(((oU, yU) => {
          qU[yU] && Cy(UU.top, UU.bottom, oU.top, oU.bottom) <= 0 && RU.add(yU)
        })), RU
      },
      ay = (UU, oU, yU, qU, RU, DU) => {
        const VU = wy(UU, oU[RU], yU).forwardGap;
        let kU = RU,
          MU = qU[RU],
          ZU = 1 / 0;
        return oU.forEach(((oU, nU) => {
          const TU = qU[nU];
          if (DU.has(nU) || TU < MU || TU === MU && kU === RU) return;
          const hU = wy(UU, oU, yU);
          if (!Ky(hU) || hU.forwardGap < 0 || hU.forwardGap >= VU) return;
          const PU = Fy(hU);
          (TU > MU || PU < ZU) && (kU = nU, MU = TU, ZU = PU)
        })), kU
      },
      Oy = (UU, oU, yU, qU) => {
        let RU = -1,
          DU = 1 / 0;
        if (oU.forEach(((oU, VU) => {
            const kU = ((UU, oU, yU) => {
              const qU = wy(UU, oU, yU);
              if (!Ky(qU)) return null;
              const RU = Math.max(0, qU.forwardGap);
              return qU.sidewaysOverlap <= 0 && qU.sidewaysGap > 2 * (RU + 1) ? null : Fy(qU)
            })(UU, oU, yU);
            null !== kU && kU < DU && !qU.has(VU) && (DU = kU, RU = VU)
          })), RU < 0) return -1;
        const VU = oU[RU],
          kU = wy(UU, VU, yU).forwardGap;
        let MU = kU,
          ZU = RU;
        return oU.forEach(((oU, DU) => {
          if (DU === RU || qU.has(DU) || !((UU, oU, yU) => {
              const qU = "Left" === yU || "Right" === yU,
                RU = qU ? Cy(UU.top, UU.bottom, oU.top, oU.bottom) : Cy(UU.left, UU.right, oU.left, oU.right),
                DU = qU ? Math.min(UU.bottom - UU.top, oU.bottom - oU.top) : Math.min(UU.right - UU.left, oU.right - oU.left);
              return RU > 0 && RU >= DU / 2
            })(oU, VU, yU)) return;
          const nU = wy(UU, oU, yU);
          Ky(nU) && nU.forwardGap + nU.toLength <= kU + 1 && nU.forwardGap < MU && (MU = nU.forwardGap, ZU = DU)
        })), ZU
      },
      Jy = (UU, oU) => {
        let yU = -1,
          qU = 1 / 0;
        return oU.forEach(((oU, RU) => {
          const DU = Math.max(oU.left - UU.x, 0, UU.x - oU.right),
            VU = Math.max(oU.top - UU.y, 0, UU.y - oU.bottom),
            kU = Math.hypot(DU, VU);
          kU < qU && (qU = kU, yU = RU)
        })), yU
      },
      Gy = (UU, oU) => {
        const yU = Math.min(UU.bottom - UU.top, oU.bottom - oU.top) / 2;
        return Math.abs(UU.top - oU.top) > yU ? UU.top - oU.top : UU.left - oU.left
      },
      Yy = UU => {
        let oU = -1;
        for (let yU = 0; yU < UU.length; yU++)(oU < 0 || Gy(UU[yU], UU[oU]) < 0) && (oU = yU);
        return oU
      };
    var Qy = yU(2037),
      Ay = yU(10462),
      Hy = yU(10466);
    const by = UU => {
        if ("death" !== UU || "inGame" !== MU.e.get("gameState") || "off" === (0, hU.k)().quickChat || null === (0, Qy.c)()) return !1;
        const oU = (0, nU.k)("chat");
        return oU !== (0, nU.k)("menuConfirm") && oU !== (0, nU.k)("menuBack")
      },
      xy = new Ay.b;
    var Ny = yU(5557),
      zy = yU(10471),
      vy = yU(10475);
    const ty = UU => {
        let oU = null;
        for (const yU of UU.querySelectorAll("[data-pad-tabs]"))(0, iU.n)(yU) && (!oU || Number(yU.dataset.padTabs) < Number(oU.dataset.padTabs)) && (oU = yU);
        return oU
      },
      gy = (UU, oU, yU, qU) => {
        UU.focusWhenFound((() => {
          const RU = UU.pickInitial(oU);
          if (RU && !yU.has(RU) && (null === qU || void 0 === qU || !qU.contains(RU))) return RU;
          const DU = ((UU, oU) => {
              const yU = oU => UU.getEnabledCandidates(oU).filter((UU => !UU.closest("[data-pad-tabs]")));
              for (const qU of (0, iU.h)(oU)) {
                const UU = yU(qU);
                if (UU.length > 0) return UU
              }
              return yU(oU)
            })(UU, oU).filter((UU => !yU.has(UU))),
            VU = Yy(DU.map((UU => UU.getBoundingClientRect())));
          return VU >= 0 ? DU[VU] : null
        }), 3e3)
      },
      Ly = (UU, oU, yU, qU) => {
        var RU;
        const DU = ((UU, oU) => {
          if (0 === UU.length) return null;
          const yU = UU.findIndex((UU => "true" === UU.dataset.padSelected));
          return yU < 0 ? oU > 0 ? UU[0] : UU[UU.length - 1] : UU[(yU + oU + UU.length) % UU.length]
        })([...yU.querySelectorAll("[data-pad-tab]")].filter((UU => (0, iU.n)(UU) && !(0, iU.s)(UU))), qU);
        if (!DU) return;
        const VU = null !== (RU = null === UU || void 0 === UU ? void 0 : UU.getFocused()) && void 0 !== RU ? RU : null,
          kU = !(null === VU || void 0 === VU || !VU.isConnected) && yU.contains(VU),
          MU = UU && !kU ? new Set(UU.getEnabledCandidates(oU)) : null;
        (0, SU.b)(DU), UU && (MU ? gy(UU, oU, MU, yU) : UU.setFocus(DU, {
          byUser: !0
        }))
      },
      Iy = UU => {
        var oU;
        const yU = xU(null !== (oU = GU(UU, "x")) && void 0 !== oU ? oU : UU),
          qU = (0, iU.d)(UU).filter((UU => !(0, iU.s)(UU))),
          RU = qU.filter((UU => NU(UU.getBoundingClientRect(), yU)));
        return (RU.length > 0 ? RU : qU).sort(((UU, oU) => Gy(UU.getBoundingClientRect(), oU.getBoundingClientRect())))
      },
      By = (UU, oU, yU) => {
        const qU = [...oU.querySelectorAll("[data-pad-row]")].filter(iU.n),
          RU = UU.getFocused(),
          DU = RU ? qU.findIndex((UU => UU.contains(RU))) : -1;
        let VU = 0,
          kU = yU > 0 ? 0 : qU.length - 1;
        if (DU >= 0 && RU) VU = Math.max(0, Iy(qU[DU]).indexOf(RU)), kU = DU + yU;
        else if (RU) {
          const UU = RU.getBoundingClientRect(),
            oU = qU.map((oU => {
              const qU = oU.getBoundingClientRect();
              return yU > 0 ? qU.top >= UU.top : qU.bottom <= UU.bottom
            }));
          kU = yU > 0 ? oU.indexOf(!0) : oU.lastIndexOf(!0)
        }
        for (let MU = kU; MU >= 0 && MU < qU.length; MU += yU) {
          const oU = Iy(qU[MU]);
          if (oU.length > 0) return void UU.setFocus(oU[Math.min(VU, oU.length - 1)], {
            byUser: !0
          })
        }
      },
      jy = (UU, oU, yU) => {
        var qU, RU;
        const DU = null !== (qU = null === UU || void 0 === UU ? void 0 : UU.getFocused()) && void 0 !== qU ? qU : null,
          VU = null !== DU && void 0 !== DU && DU.closest("[data-pad-row]") ? "x" : "y",
          kU = null !== (RU = DU ? GU(DU, VU, oU) : null) && void 0 !== RU ? RU : QU(oU, VU);
        if (!kU) return;
        const MU = DU ? (0, SU.B)(DU) : null;
        if (bU(kU, VU, yU * ("y" === VU ? kU.clientHeight : kU.clientWidth) * .85), !UU || !MU) return;
        const ZU = xU(kU),
          nU = UU.getEnabledCandidates(oU).filter((UU => kU.contains(UU) && NU(UU.getBoundingClientRect(), ZU))),
          TU = Jy(MU, nU.map((UU => UU.getBoundingClientRect())));
        TU >= 0 && UU.setFocus(nU[TU], {
          scroll: !1,
          byUser: !0
        })
      };
    let Sy = null;
    const dy = (UU, oU) => {
        var yU, qU;
        const RU = oU.querySelector("[data-pad-friends-column]"),
          DU = UU.getFocused();
        if (!RU || !DU || !RU.contains(DU)) return !1;
        const VU = UU.getEnabledCandidates(oU).filter((UU => !RU.contains(UU))),
          kU = Jy((0, SU.B)(DU), VU.map((UU => UU.getBoundingClientRect()))),
          MU = null === (yU = Sy) || void 0 === yU ? void 0 : yU.deref();
        return UU.setFocus(null !== MU && void 0 !== MU && MU.isConnected ? MU : null !== (qU = VU[kU]) && void 0 !== qU ? qU : null, {
          byUser: !0
        }), !0
      },
      uy = UU => {
        const oU = (0, nU.k)(UU);
        return (0, pU.F)(oU) || Ty.v.some((UU => (0, nU.k)(UU) === oU)) ? null : oU
      },
      Xy = (UU, oU) => {
        const yU = uy(oU);
        return null !== yU && UU.wasPressed(yU)
      },
      Ey = function(UU, oU, yU) {
        let qU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const RU = (UU => {
            var oU, yU;
            return null !== (oU = null === (yU = ty(UU)) || void 0 === yU ? void 0 : yU.querySelector("[data-pad-tab][data-pad-selected='true']")) && void 0 !== oU ? oU : null
          })(oU),
          DU = UU && RU ? new Set(UU.getEnabledCandidates(oU)) : null;
        (0, My.e)(), yU === Zy.p.SETTINGS && (0, ny.h)(MU.e.get("openEverythingMenuName")) ? MU.e.set({
          openEverythingMenuName: yU
        }) : (0, ny.F)((0, vy.e)("padMenuShortcut"), yU, qU), UU && DU && RU && gy(UU, oU, DU, RU.closest("[data-pad-tabs]"))
      },
      Wy = UU => null !== UU.closest(".Dropdown-root") || null !== UU.querySelector(".Dropdown-root.is-open"),
      cy = UU => null !== (0, zy.c)() && "popup" !== UU.layer.kind && !ty(UU.root) && !Wy(UU.root),
      iy = (0, mU.c)(pU.db),
      fy = (0, mU.c)(pU.db),
      Uq = (UU, oU, yU) => {
        if (((UU, oU) => {
            const yU = (0, nU.k)("chat");
            return by(oU) && UU.isHeld(yU) ? "hold" === xy.update(UU.wasPressed(yU), UU.isHeld(yU), performance.now(), CU.e[(0, hU.k)().tapHoldTime].wheelMs) && (TU.d.consumeButton(yU), ZU.m.MT(Hy.l), !0) : (xy.release(), !1)
          })(oU, yU.layer.kind)) return !0;
        const qU = yU.root;
        for (const [VU, kU] of [
            ["menuTabPrevious", -1],
            ["menuTabNext", 1]
          ])
          if (oU.wasPressed((0, nU.k)(VU))) {
            const oU = Wy(qU) ? null : ty(qU);
            if (oU) Ly(UU, qU, oU, kU);
            else if (cy(yU)) {
              var RU;
              const oU = UU ? new Set(UU.getEnabledCandidates(qU)) : null;
              null !== (RU = (0, zy.c)()) && void 0 !== RU && RU(kU) && UU && oU && gy(UU, qU, oU, null)
            } else UU && By(UU, qU, kU);
            return !0
          } for (const [VU, kU, MU] of [
            ["menuPageUp", -1, iy],
            ["menuPageDown", 1, fy]
          ]) {
          const yU = (0, nU.k)(VU);
          if (oU.wasPressed(yU) && MU.reset(), MU.update(oU.isHeld(yU), performance.now())) return jy(UU, qU, kU), !0
        }
        const DU = "popup" === yU.layer.kind;
        return Xy(oU, "pause") ? (DU || (0, ny.m)() && "menu" !== yU.layer.kind || Ey(UU, qU, (0, ny.m)() ? Zy.p.SETTINGS : (0, Ny.b)()), !0) : !!Xy(oU, "leaderboard") && ("home" === yU.layer.kind ? (UU => {
          const oU = [...UU.querySelectorAll("[data-pad-notifications]")].find(iU.n);
          oU && (0, SU.b)(oU)
        })(qU) : DU || Ey(UU, qU, Zy.p.LOBBY_LEADERBOARD, "inGame" === MU.e.get("gameState")), !0)
      },
      oq = (UU, oU, yU) => {
        if (Uq(UU, oU, yU)) return !0;
        const qU = "home" === yU.layer.kind;
        if (oU.wasPressed((0, nU.k)("menuSecondary"))) {
          const oU = UU.getFocused(),
            RU = oU ? py(oU) : null;
          if (RU) return (0, SU.b)(RU), !0;
          if (qU) {
            const oU = yU.root.querySelector("[data-pad-search] input");
            return oU && (0, iU.q)(oU, yU.root) ? (UU.setFocus(oU, {
              byUser: !0
            }), (0, SU.b)(oU)) : MU.e.set({
              searchOpen: !0
            }), !0
          }
        }
        return !(!qU || !Xy(oU, "inventory")) && (((UU, oU) => {
          var yU, qU;
          const RU = oU.querySelector("[data-pad-friends-column]");
          if (!RU || !(0, iU.n)(RU)) return void(0, ny.F)((0, vy.e)("padMenuShortcut"), Zy.p.SOCIAL);
          if (dy(UU, oU)) return;
          const DU = null !== (yU = null === (qU = RU.querySelector("[data-pad-friends-start]")) || void 0 === qU ? void 0 : qU.getBoundingClientRect().top) && void 0 !== yU ? yU : -1 / 0,
            VU = UU.getEnabledCandidates(RU),
            kU = VU.filter((UU => UU.getBoundingClientRect().top >= DU)),
            MU = kU.length > 0 ? kU : VU,
            ZU = Yy(MU.map((UU => UU.getBoundingClientRect())));
          UU.setFocus(ZU >= 0 ? MU[ZU] : null, {
            byUser: !0
          })
        })(UU, yU.root), !0)
      },
      yq = UU => {
        var oU, yU, qU;
        const RU = (0, SU.D)(UU);
        if (null !== RU) return RU;
        const DU = (null !== (oU = null !== (yU = null !== (qU = UU.getAttribute("aria-label")) && void 0 !== qU ? qU : UU.getAttribute("title")) && void 0 !== yU ? yU : UU.textContent) && void 0 !== oU ? oU : "").replace(/\s+/g, " ").trim();
        return DU ? `${UU.tagName}:${DU.slice(0,100)}` : null
      };
    class qq {
      constructor() {
        this.remembered = new Map, this.history = []
      }
      enter(UU) {
        const oU = this.history.indexOf(UU);
        if (oU >= 0) {
          for (const UU of this.history.splice(oU + 1)) this.remembered.delete(UU);
          return !0
        }
        return this.remembered.delete(UU), this.history.push(UU), this.history.length > 32 && this.forget(this.history[0]), !1
      }
      forget(UU) {
        this.remembered.delete(UU);
        const oU = this.history.indexOf(UU);
        oU >= 0 && this.history.splice(oU, 1)
      }
      remember(UU, oU, yU, qU) {
        const RU = yq(oU),
          DU = (0, SU.D)(oU),
          VU = null !== DU && ((UU, oU) => {
            let yU = 0;
            for (const qU of UU.querySelectorAll("[data-pad-key], [href]"))
              if ((qU.getAttribute("data-pad-key") === oU || qU.getAttribute("href") === oU) && (yU++, yU > 1)) return !0;
            return !1
          })(yU, DU) ? Math.max(0, this.twins(qU(), DU).indexOf(oU)) : 0;
        this.remembered.set(UU, {
          element: new WeakRef(oU),
          identity: RU,
          ordinal: VU
        })
      }
      has(UU) {
        return this.remembered.has(UU)
      }
      recall(UU, oU) {
        var yU, qU;
        const RU = this.remembered.get(UU);
        if (!RU) return null;
        const DU = RU.element.deref();
        if (DU && oU.includes(DU)) return DU;
        if (null === RU.identity) return null;
        const VU = this.twins(oU, RU.identity);
        return null !== (yU = null !== (qU = VU[RU.ordinal]) && void 0 !== qU ? qU : VU[0]) && void 0 !== yU ? yU : null
      }
      twins(UU, oU) {
        return UU.filter((UU => yq(UU) === oU))
      }
    }
    var Rq = yU(1532);
    const Dq = UU => {
        const oU = [];
        let yU = UU;
        for (; yU && yU !== document.body;) {
          const UU = getComputedStyle(yU).zIndex;
          "auto" !== UU && oU.push(Number(UU) || 0), yU = yU.parentElement
        }
        return oU.reverse()
      },
      Vq = (UU, oU) => {
        const yU = ((UU, oU) => {
          const yU = Math.max(UU.length, oU.length);
          for (let DU = 0; DU < yU; DU++) {
            var qU, RU;
            const yU = (null !== (qU = UU[DU]) && void 0 !== qU ? qU : 0) - (null !== (RU = oU[DU]) && void 0 !== RU ? RU : 0);
            if (0 !== yU) return yU
          }
          return 0
        })(Dq(UU), Dq(oU));
        if (0 !== yU) return yU > 0;
        if (UU.contains(oU)) return !1;
        if (oU.contains(UU)) return !0;
        const qU = UU.compareDocumentPosition(oU);
        return !!(qU & Node.DOCUMENT_POSITION_PRECEDING) || !(qU & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      kq = (UU, oU) => {
        var yU;
        return null !== (yU = Vq(UU.root, oU.root)) && void 0 !== yU ? yU : UU.order > oU.order
      },
      Mq = (UU, oU) => oU.some((oU => !oU.contains(UU) && !UU.contains(oU) && !0 === Vq(oU, UU)));
    let Zq = null,
      nq = null,
      Tq = -1;
    const hq = () => {
        var UU;
        const oU = null === (UU = document.timeline) || void 0 === UU ? void 0 : UU.currentTime,
          yU = "number" === typeof oU ? oU : null;
        if (null !== yU && yU === nq && Tq === (0, Rq.c)()) return Zq;
        let qU = null;
        const RU = [],
          DU = [...document.querySelectorAll("[data-pad-covers]")].filter(iU.n);
        for (const VU of (0, Rq.f)()) {
          const UU = VU.getRoot(),
            oU = !!UU && (0, iU.n)(UU) && !Mq(UU, DU);
          if (VU.shown && !oU && RU.push(VU), VU.shown = oU, !UU || !oU) continue;
          const yU = {
            layer: VU,
            root: UU,
            order: VU.order
          };
          qU && !kq(yU, qU) || (qU = yU)
        }
        Zq = qU, nq = yU, Tq = (0, Rq.c)();
        for (const VU of RU)(0, Rq.j)(VU);
        return Zq
      },
      Pq = () => {
        const UU = hq();
        return !(null === UU || void 0 === UU || !UU.layer.close) && (UU.layer.close(), nq = null, !0)
      },
      pq = () => {
        var UU, oU;
        return null !== (UU = null === (oU = hq()) || void 0 === oU ? void 0 : oU.root) && void 0 !== UU ? UU : null
      },
      mq = UU => UU ? {
        ...UU,
        root: pq()
      } : null;
    let Cq = null,
      wq = null,
      Kq = (0, hU.k)().menuNavigation,
      Fq = null;
    const eq = new lU;
    let lq = null;
    ZU.m.subscribe(hU.g, (() => {
      const UU = (0, hU.k)().menuNavigation;
      UU !== Kq && (Kq = UU, Cq = null, wq = null)
    }));
    const sq = () => {
        var UU;
        return null !== (UU = Cq) && void 0 !== UU ? UU : (0, hU.k)().menuNavigation
      },
      rq = UU => {
        if (Gq()) {
          if (Fq = mq(UU), "hybrid" === sq()) return eq.lock(), void(wq = wq ? null : pq());
          Cq = "focus" === sq() ? "cursor" : "focus"
        }
      },
      aq = () => {
        const UU = Fq;
        return Fq = null, UU
      };
    let Oq = {
      root: null,
      firstSeenMs: -1 / 0,
      atMs: -1 / 0,
      has: !1
    };
    const Jq = function(UU) {
        let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const yU = Oq.root === UU,
          qU = yU ? Oq.firstSeenMs : oU,
          RU = Oq.has || oU - qU > 1e3;
        return (!yU || !RU || oU - Oq.atMs > 250) && (Oq = {
          root: UU,
          firstSeenMs: qU,
          atMs: oU,
          has: (0, iU.j)(UU)
        }), Oq.has
      },
      Gq = () => {
        const UU = pq();
        return null !== UU && Jq(UU)
      },
      Yq = () => {
        const UU = hq();
        return wq && (null === UU || void 0 === UU ? void 0 : UU.root) !== wq && (wq = null), (UU => {
          let {
            mode: oU,
            hasLayer: yU,
            hasCandidates: qU,
            hybridCursorEngaged: RU
          } = UU;
          return yU ? "cursor" !== oU && qU() ? "hybrid" === oU && RU ? "cursor" : "focus" : "cursor" : null
        })({
          mode: sq(),
          hasLayer: null !== UU,
          hasCandidates: () => null !== UU && Jq(UU.root),
          hybridCursorEngaged: null !== wq
        })
      },
      Qq = () => "hybrid" === sq() && Gq(),
      Aq = "pad-focused";
    var Hq = yU(5919),
      bq = yU(6512);
    const xq = "[data-pad-destructive]",
      Nq = `${xq}, [data-pad-back]`,
      zq = UU => ({
        rect: UU.getBoundingClientRect(),
        destructive: UU.matches(xq),
        closes: null !== UU.closest("[data-pad-close-button]"),
        unavailable: UU.matches("[data-pad-unavailable]")
      }),
      vq = UU => {
        let {
          destructive: oU,
          closes: yU,
          unavailable: qU
        } = UU;
        return oU ? yU ? 2 : 3 : qU ? 1 : 0
      },
      tq = UU => {
        let oU = -1;
        for (let yU = 0; yU < UU.length; yU++) {
          if (oU < 0) {
            oU = yU;
            continue
          }
          const qU = UU[yU],
            RU = UU[oU];
          vq(qU) === vq(RU) ? Gy(qU.rect, RU.rect) < 0 && (oU = yU) : vq(qU) < vq(RU) && (oU = yU)
        }
        return oU
      },
      gq = "[data-pad-tabs]",
      Lq = "[data-pad-tab]",
      Iq = (UU, oU) => {
        const yU = UU.querySelector(`${Lq}[data-pad-selected='true']`);
        return yU && oU.includes(yU) ? yU : null
      },
      Bq = (UU, oU) => {
        let yU = oU;
        for (let qU = oU.parentElement; qU && !qU.contains(UU); qU = qU.parentElement) yU = qU;
        return yU
      };
    class jq {
      constructor() {
        this.contentReturn = null
      }
      redirect(UU, oU, yU, qU) {
        var RU, DU;
        const VU = UU.closest(gq),
          kU = oU.closest(gq);
        var MU;
        if (kU && kU !== VU) return VU || (this.contentReturn = new WeakRef(UU)), null !== (MU = Iq(kU, yU)) && void 0 !== MU ? MU : oU;
        if (!VU || kU) return oU;
        const ZU = Bq(UU, oU),
          nU = null === (RU = this.contentReturn) || void 0 === RU ? void 0 : RU.deref();
        return nU && ZU.contains(nU) && yU.includes(nU) ? nU : null !== (DU = this.pickRegionStart(ZU, GU(oU, "y", qU), yU)) && void 0 !== DU ? DU : oU
      }
      findTabContent(UU, oU, yU) {
        const qU = UU.closest(gq);
        if (!qU || !UU.matches(Lq) || qU.contains(oU)) return null;
        const RU = oU.closest(gq);
        if (RU && Number(RU.dataset.padTabs) <= Number(qU.dataset.padTabs)) return null;
        const DU = Bq(UU, oU);
        return yU.some((UU => DU.contains(UU) && !UU.closest(Nq))) || !oU.closest(Nq) ? DU : null
      }
      pickContentStart(UU, oU, yU) {
        return this.contentReturn = null, this.pickRegionStart(UU, GU(UU, "y", yU), oU)
      }
      pickReplacedContentStart(UU, oU, yU, qU) {
        if (!oU.contains(UU)) return null;
        const RU = Bq(oU, UU),
          DU = yU.filter((UU => oU.contains(UU) && !RU.contains(UU) && !UU.closest(Nq)));
        return 0 === DU.length ? null : (this.contentReturn = null, this.pickRegionStart(oU, GU(DU[0], "y", qU), DU))
      }
      backToStrip(UU, oU, yU) {
        if (UU.closest(gq)) return null;
        const qU = ty(yU);
        for (const RU of yU.querySelectorAll(gq)) {
          if (Number(RU.dataset.padTabs) <= 1 || RU === qU) continue;
          const DU = Iq(RU, oU),
            VU = DU ? Bq(UU, RU).parentElement : null;
          if (DU && VU && VU !== yU && yU.contains(VU)) return this.contentReturn = new WeakRef(UU), DU
        }
        return null
      }
      pickRegionStart(UU, oU, yU) {
        const qU = xU(oU),
          RU = UU => {
            const oU = yU.filter((oU => UU.contains(oU) && !oU.closest(gq) && NU(oU.getBoundingClientRect(), qU))),
              RU = tq(oU.map(zq));
            return RU >= 0 ? oU[RU] : null
          };
        for (const DU of (0, iU.h)(UU)) {
          const UU = RU(DU);
          if (UU) return UU
        }
        for (const DU of UU.querySelectorAll(gq)) {
          const UU = Iq(DU, yU);
          if (UU) return UU
        }
        return RU(UU)
      }
    }
    const Sq = "[data-pad-default-focus], .Dropdown-option.is-selected",
      dq = ".Dropdown-root.is-open > .Dropdown-menu",
      uq = "[data-pad-no-step-in]",
      Xq = "[data-pad-tabs]",
      Eq = "[data-pad-press-area]",
      Wq = UU => {
        let oU = UU;
        for (let yU = 0; oU && yU <= 4; yU++, oU = oU.parentElement) {
          const yU = oU.querySelector(".CircleInfo");
          if (yU) return oU === UU || oU.querySelectorAll(iU.b).length <= 1 ? yU : null;
          if (oU !== UU && oU.querySelectorAll(iU.b).length > 1) return null
        }
        return null
      },
      cq = (UU, oU, yU) => {
        (0, SU.p)(UU, oU, yU);
        const qU = null !== UU && void 0 !== UU && UU.isConnected ? Wq(UU) : null,
          RU = Wq(oU);
        qU !== RU && (0, SU.p)(qU, RU, RU ? (0, SU.B)(RU) : yU, {
          leaveBelow: UU,
          enterBelow: oU
        })
      },
      iq = UU => UU.getBoundingClientRect(),
      fq = (UU, oU, yU) => {
        const qU = new Set(yU);
        for (let RU = UU; RU; RU = RU === oU ? null : RU.parentElement)
          if (qU.has(RU)) return RU;
        return null
      },
      UR = (UU, oU) => !UU.root || UU.root === oU || oU.matches(dq) && UU.root.contains(oU);
    const oR = new class {
      constructor() {
        this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new qq, this.tabStripNav = new jq, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepeatKey = null, this.confirmRepeated = !1, this.confirmRepeat = (0, mU.c)(pU.t), this.dpadRepeats = new Map(pU.z.map((UU => [UU, (0, mU.c)(pU.C)]))), this.stickRepeat = new pU.b((0, mU.c)(pU.jb)), this.lastRefocusCheckMs = -1 / 0, this.enteredLayerAtMs = 0, this.lastFocusedCentre = null, this.lastActivatedKey = null, this.lastActivated = null, this.lastActivatedAtMs = -1 / 0, this.pendingFocus = null, this.tabOpenWait = null, this.retryMove = null, this.scrollRemainder = {
          x: 0,
          y: 0
        }, this.wasActive = !1, this.layerKind = null, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.listeners = new Set, this.dropdownLayers = new WeakMap, this.dropdownLayerCounter = 0
      }
      install() {
        const UU = TU.d.register({
            name: "focus",
            isActive: () => (0, PU.i)() && "focus" === Yq(),
            onFrame: UU => {
              this.onFrame(UU)
            },
            onDeactivate: () => {
              this.deactivate()
            },
            wakePressActs: UU => (0, TU.f)(UU) || UU === (0, nU.k)("menuConfirm") && (0, SU.K)((0, PU.b)())
          }),
          oU = (0, Rq.m)((UU => {
            const oU = (0, Rq.t)(UU);
            null === UU.memoryKey && this.memory.forget(oU), oU === this.layerKey && (this.layerKey = null)
          }));
        let yU = -1 / 0;
        const qU = VU.e.onFrame((UU => {
            (0, PU.i)() || UU.timestampMs - yU < 100 || (yU = UU.timestampMs, hq())
          })),
          RU = UU => {
            UU.isTrusted && UU.target instanceof Element && VU.e.getActivePad() && this.noteChosenStop(UU.target)
          };
        return document.addEventListener("click", RU, !0), () => {
          UU(), oU(), qU(), document.removeEventListener("click", RU, !0), this.deactivate()
        }
      }
      noteChosenStop(UU) {
        var oU, yU;
        const qU = hq();
        if (!qU || !qU.root.contains(UU)) return;
        const RU = null !== (oU = null === (yU = UU.closest(".Dropdown-root")) || void 0 === yU ? void 0 : yU.querySelector(".Dropdown-control")) && void 0 !== oU ? oU : UU,
          DU = fq(RU, qU.root, this.getEnabledCandidates(qU.root));
        if (!DU) return;
        const VU = (0, Rq.t)(qU.layer);
        VU === this.layerKey && qU.root === this.layerRoot || this.beginLayer(qU, VU), this.wasActive ? this.setFocus(DU, {
          scroll: !1,
          byUser: !0
        }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = DU, this.lastFocusedCentre = (0, SU.B)(DU), this.rememberFocus(DU), this.notify())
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
          this.stickRepeat.reset(), null !== (UU = this.focused) && void 0 !== UU && UU.isConnected && cq(this.focused, null, (0, SU.B)(this.focused)), this.notify()
        }
      }
      setFocus(UU) {
        var oU;
        let {
          scroll: yU = !0,
          byUser: qU = !1
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (qU && (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1), UU === this.focused) return;
        const RU = null !== (oU = this.focused) && void 0 !== oU && oU.isConnected ? this.focused : null;
        if (this.focused = UU, UU) {
          yU && (UU.classList.add(Aq), UU.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: "instant"
          })), qU && ((UU, oU) => {
            const yU = oU.closest("[data-pad-friends-column]");
            yU && UU && !yU.contains(UU) && (Sy = new WeakRef(UU))
          })(RU, UU);
          const oU = (0, SU.B)(UU);
          this.lastFocusedCentre = oU, this.movedInLayer && this.rememberFocus(UU), cq(RU, UU, oU), "false" === UU.getAttribute("aria-pressed") && UU.closest("[data-pad-select-on-focus]") && (0, SU.b)(UU)
        } else RU && cq(RU, null, (0, SU.B)(RU));
        this.notify()
      }
      rememberFocus(UU) {
        const oU = this.layerRoot;
        this.layerKey && oU && this.memory.remember(this.layerKey, UU, oU, (() => this.getEnabledCandidates(oU)))
      }
      noteCursorActivation(UU) {
        const oU = hq();
        if (!oU || !oU.root.contains(UU)) return;
        const yU = this.getEnabledCandidates(oU.root),
          qU = new Set(yU);
        let RU = UU;
        for (; RU && !qU.has(RU);) RU = RU === oU.root ? null : RU.parentElement;
        if (!(RU instanceof HTMLElement)) return;
        const DU = (0, Rq.t)(oU.layer);
        this.memory.enter(DU), this.memory.remember(DU, RU, oU.root, (() => yU))
      }
      notePageEnteredByCursor(UU) {
        return this.memory.enter(UU)
      }
      recallStop(UU, oU) {
        return this.findRemembered(UU, oU)
      }
      focusWhenFound(UU) {
        let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500,
          yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.pendingFocus = {
          find: UU,
          untilMs: performance.now() + oU,
          holdWhile: yU
        }
      }
      getEnabledCandidates(UU) {
        return (0, iU.d)(UU).filter((UU => !(0, iU.s)(UU)))
      }
      onFrame(UU) {
        var oU;
        const yU = hq();
        if (!yU) return;
        const qU = null !== (oU = this.findOpenDropdown(yU)) && void 0 !== oU ? oU : yU,
          RU = performance.now(),
          DU = (0, Rq.t)(qU.layer);
        if (DU !== this.layerKey || qU.root !== this.layerRoot) {
          const oU = this.focused;
          if (null !== this.layerKey && qU.root === this.layerRoot && oU && (0, iU.q)(oU, qU.root)) this.continueLayer(DU, oU), this.wasActive || this.resume(qU.root, RU);
          else {
            const oU = !this.wasActive && !UU.wokeDevice,
              VU = "death" === this.layerKind || oU,
              kU = this.enterLayer(qU, DU);
            "popup" !== qU.layer.kind || qU !== yU || kU ? "menu" === qU.layer.kind && VU && "inGame" === MU.e.get("gameState") && !(0, My.i)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = RU + Hq.c) : (this.pressGuardExtends = oU, this.pressGuardUntilMs = RU + (oU ? Hq.c : VU ? 500 : 250))
          }
        } else this.wasActive || this.resume(qU.root, RU);
        if (this.layerKind = qU.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), UU.wokeDevice && this.focusPointedStop(qU.root), this.validateFocus(qU, RU), RU < this.pressGuardUntilMs && this.pressGuardExtends && (UU.wasPressed((0, nU.k)("menuConfirm")) || UU.wasPressed((0, nU.k)("menuBack"))) && (this.pressGuardUntilMs = RU + Hq.c), RU >= this.pressGuardUntilMs && this.handleButtons(UU, qU)) return;
        const VU = "hybrid" === sq();
        if (VU && (UU => {
            const oU = pq();
            return oU !== lq && (lq = oU, eq.lock()), eq.update(UU, (0, hU.k)().moveDeadzone)
          })(UU.leftStick)) return kU = this.getHandoff(), Fq = mq(kU), wq = pq(), void TU.d.handOffHeldInput();
        var kU;
        this.handleDirections(UU, qU, RU, !VU), this.handleScroll(UU, qU)
      }
      findOpenDropdown(UU) {
        const oU = UU.root.querySelector(dq);
        if (!oU || !(0, iU.n)(oU)) return null;
        let yU = this.dropdownLayers.get(oU);
        return yU || (this.dropdownLayerCounter++, yU = {
          id: `dropdown-${this.dropdownLayerCounter}`,
          kind: UU.layer.kind,
          getRoot: () => oU,
          close: () => {
            (0, SU.l)(oU)
          },
          memoryKey: null
        }, this.dropdownLayers.set(oU, yU)), {
          layer: yU,
          root: oU,
          order: UU.order
        }
      }
      focusPointedStop(UU) {
        const oU = (0, PU.b)(),
          yU = oU ? document.elementFromPoint(oU.x, oU.y) : null;
        if (!yU || !UU.contains(yU)) return;
        const qU = fq(yU, UU, this.getEnabledCandidates(UU));
        qU && this.setFocus(qU, {
          scroll: !1,
          byUser: !0
        })
      }
      enterLayer(UU, oU) {
        const yU = this.beginLayer(UU, oU),
          qU = aq();
        return qU && UR(qU, UU.root) ? (this.takeOver(UU.root, qU, this.enteredLayerAtMs), yU) : (this.restoreLayerFocus(UU.root, yU), yU)
      }
      beginLayer(UU, oU) {
        return this.layerKey = oU, this.layerRoot = UU.root, this.lastActivatedKey = null, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoreOnFocusLoss = !1, this.retryMove = null, this.pendingFocus = null, this.confirmPressedOn = null, this.lastRefocusCheckMs = -1 / 0, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.enteredLayerAtMs = performance.now(), this.lastFocusedCentre = null, this.memory.enter(oU)
      }
      restoreLayerFocus(UU, oU) {
        const yU = oU && this.layerKey ? this.findRemembered(UU, this.layerKey) : null;
        this.restoredFromMemory = null !== yU, this.setFocus(null !== yU && void 0 !== yU ? yU : this.pickInitial(UU, {
          waitForContent: !0
        }))
      }
      continueLayer(UU, oU) {
        this.layerKey = UU;
        const yU = this.memory.enter(UU);
        this.restoreOnFocusLoss = yU, this.movedInLayer && !yU && this.rememberFocus(oU)
      }
      resume(UU, oU) {
        var yU;
        const qU = aq();
        qU && UR(qU, UU) ? this.takeOver(UU, qU, oU) : null !== (yU = this.focused) && void 0 !== yU && yU.isConnected && cq(null, this.focused, (0, SU.B)(this.focused))
      }
      pickPreferred(UU) {
        var oU;
        return null !== (oU = this.layerKey ? this.findRemembered(UU, this.layerKey) : null) && void 0 !== oU ? oU : this.pickInitial(UU, {
          waitForContent: !0
        })
      }
      findRemembered(UU, oU) {
        return this.memory.has(oU) ? this.memory.recall(oU, this.getEnabledCandidates(UU)) : null
      }
      getHandoff() {
        var UU, oU, yU;
        const qU = null !== (UU = this.focused) && void 0 !== UU && UU.isConnected ? this.focused : null,
          RU = null !== (oU = this.layerRoot) && void 0 !== oU && oU.isConnected ? this.layerRoot : null;
        return {
          point: qU ? (0, SU.B)(qU) : null !== (yU = this.lastFocusedCentre) && void 0 !== yU ? yU : this.getLayerStartPoint(RU),
          element: qU,
          direction: null
        }
      }
      getLayerStartPoint(UU) {
        if (!UU) return {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2
        };
        const oU = this.pickInitial(UU, {
          includeDisabled: !0
        });
        return (0, SU.B)(null !== oU && void 0 !== oU ? oU : UU)
      }
      takeOver(UU, oU, yU) {
        const {
          element: qU,
          direction: RU,
          point: DU
        } = oU, VU = qU instanceof HTMLElement && (0, iU.q)(qU, UU) ? qU : null;
        if (!RU) {
          const oU = this.focused;
          return VU ? this.setFocus(VU, {
            scroll: !1,
            byUser: !0
          }) : this.focusNearest(UU, DU), void(this.focused && this.focused === oU && this.focused.isConnected && cq(null, this.focused, (0, SU.B)(this.focused)))
        }
        if (this.dpadRepeats.get(RU).update(!0, yU), VU) return this.setFocus(VU, {
          scroll: !1,
          byUser: !0
        }), void this.move(UU, RU, yU, !0);
        const kU = this.getEnabledCandidates(UU),
          MU = kU.map(iq),
          ZU = ly(new DOMRect(DU.x, DU.y, 0, 0), MU, RU),
          nU = ZU >= 0 ? ZU : Jy(DU, MU);
        this.setFocus(nU >= 0 ? kU[nU] : this.pickInitial(UU), {
          byUser: !0
        })
      }
      focusNearest(UU, oU) {
        const yU = this.getEnabledCandidates(UU),
          qU = Jy(oU, yU.map(iq));
        this.setFocus(qU >= 0 ? yU[qU] : this.pickInitial(UU), {
          byUser: !0
        })
      }
      pickDefault(UU) {
        let {
          includeDisabled: oU = !1,
          exclude: yU = null
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const qU = [...UU.querySelectorAll(Sq)].filter((qU => (null === yU || void 0 === yU || !yU.has(qU)) && (oU ? (0, iU.w)(qU, UU) : (0, iU.q)(qU, UU)))),
          RU = tq(qU.map(zq));
        return RU >= 0 ? qU[RU] : null
      }
      pickNewAreaStart(UU, oU) {
        const yU = [...UU.querySelectorAll(Eq)].filter(iU.n);
        for (const qU of [...(0, iU.h)(UU), ...yU]) {
          if (oU.has(qU)) continue;
          const UU = this.getEnabledCandidates(qU),
            yU = tq(UU.map(zq));
          if (yU >= 0) return UU[yU]
        }
        return null
      }
      pickInitial(UU) {
        let {
          includeDisabled: oU = !1,
          waitForContent: yU = !1,
          enteredAtMs: qU = this.enteredLayerAtMs
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const RU = this.pickDefault(UU, {
          includeDisabled: oU
        });
        if (RU) return RU;
        const DU = UU => oU ? (0, iU.d)(UU) : this.getEnabledCandidates(UU);
        let VU = [];
        for (const hU of (0, iU.h)(UU))
          if (VU = DU(hU), VU.length > 0) break;
        if (0 === VU.length) {
          if (yU && performance.now() - qU < 1e4 && (0, iU.l)(UU)) return null;
          VU = DU(UU)
        }
        const kU = VU.map(iq),
          MU = xU(null),
          ZU = VU.filter(((UU, oU) => NU(kU[oU], MU))),
          nU = ZU.length > 0 ? ZU : VU,
          TU = tq(nU.map(zq));
        return TU >= 0 ? nU[TU] : null
      }
      validateFocus(UU, oU) {
        if (this.pendingFocus) {
          var yU, qU;
          const RU = this.pendingFocus.find();
          if (RU && (0, iU.q)(RU, UU.root)) return this.pendingFocus = null, void this.setFocus(RU, {
            byUser: !0
          });
          oU > this.pendingFocus.untilMs && (null === (yU = (qU = this.pendingFocus).holdWhile) || void 0 === yU || !yU.call(qU)) && (this.pendingFocus = null)
        }
        const RU = this.focused,
          DU = !!RU && (0, iU.q)(RU, UU.root);
        if (!(!DU && RU && RU === this.lastActivated && oU - this.lastActivatedAtMs < 5e3 && UU.root.contains(RU) && (0, iU.n)(RU) && (0, iU.s)(RU))) {
          if (!DU && this.restoreOnFocusLoss && this.layerKey) return this.restoreOnFocusLoss = !1, this.movedInLayer = !1, this.scrolledInLayer = !1, this.enteredLayerAtMs = oU, void this.restoreLayerFocus(UU.root, !0);
          if ((!DU || !this.movedInLayer && !this.scrolledInLayer) && !(oU - this.lastRefocusCheckMs < (DU ? 200 : 50)))
            if (this.lastRefocusCheckMs = oU, DU) {
              const yU = oU - this.enteredLayerAtMs < 15e3 ? this.pickPreferred(UU.root) : null,
                qU = null !== yU && void 0 !== yU ? yU : this.restoredFromMemory ? null : this.pickDefault(UU.root);
              qU && qU !== RU && this.setFocus(qU)
            } else {
              if (this.lastFocusedCentre && this.movedInLayer) {
                const oU = this.pendingFocus;
                return this.focusNearest(UU.root, this.lastFocusedCentre), void(this.pendingFocus = oU)
              }
              this.setFocus(this.pickPreferred(UU.root))
            }
        }
      }
      handleButtons(UU, oU) {
        if (UU.wasPressed((0, nU.k)("menuToggleCursor"))) return rq(this.getHandoff()), !0;
        if (UU.wasPressed((0, nU.k)("menuBack"))) {
          const UU = (0, SU.l)(oU.root);
          return UU ? this.setFocus(UU, {
            byUser: !0
          }) : dy(this, oU.root) || ((0, SU.e)(oU.root) ? this.returnToOpener(oU.root) : this.backToStrip(oU.root) || Pq()), !0
        }
        const yU = (0, nU.k)("menuConfirm");
        var qU, RU;
        UU.wasPressed(yU) && (this.confirmPressedOn = this.focused, this.confirmRepeatKey = null !== (qU = null === (RU = this.focused) || void 0 === RU ? void 0 : RU.getAttribute("data-pad-repeat")) && void 0 !== qU ? qU : null, this.confirmRepeated = UU.wokeDevice, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now()));
        if (UU.wasReleased(yU)) {
          const UU = this.confirmPressedOn;
          if (this.confirmPressedOn = null, UU && !this.confirmRepeated && UU === this.focused && UU.isConnected && !(0, iU.s)(UU)) {
            const yU = UU.matches("[data-pad-tab]") ? UU.closest(Xq) : null;
            yU ? this.enterTab(UU, yU, oU.root, performance.now()) : this.activate(UU)
          }
          return !0
        }
        return this.repeatConfirm(UU, yU), oq(this, UU, oU)
      }
      repeatConfirm(UU, oU) {
        const yU = this.confirmPressedOn;
        yU && null !== this.confirmRepeatKey && UU.isHeld(oU) && (yU === this.focused && yU.isConnected && !(0, iU.s)(yU) && yU.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? yU.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.confirmRepeated = !0, this.activate(yU)) : this.confirmRepeatKey = null)
      }
      backToStrip(UU) {
        const oU = this.focused;
        if (!(0, hU.k)().menuBackToCategories) return !1;
        const yU = null !== oU && void 0 !== oU && oU.isConnected ? this.tabStripNav.backToStrip(oU, this.getEnabledCandidates(UU), UU) : null;
        return yU && this.setFocus(yU, {
          byUser: !0
        }), null !== yU
      }
      returnToOpener(UU) {
        const oU = this.lastActivatedKey;
        oU && (this.lastActivatedKey = null, this.focusWhenFound((() => {
          var yU;
          return null !== (yU = this.getEnabledCandidates(UU).find((UU => (0, SU.D)(UU) === oU))) && void 0 !== yU ? yU : null
        })))
      }
      activate(UU) {
        var oU;
        if ((0, bq.c)(UU) || (0, SU.H)(UU)) return;
        this.lastActivatedKey = null !== (oU = (0, SU.D)(UU)) && void 0 !== oU ? oU : this.lastActivatedKey, this.lastActivated = UU, this.lastActivatedAtMs = performance.now(), this.rememberFocus(UU);
        const yU = this.layerRoot;
        if (yU) {
          const oU = new Set(yU.querySelectorAll(Sq)),
            qU = new Set(yU.querySelectorAll(`[data-pad-initial-area], ${Eq}`)),
            RU = this.lastActivatedAtMs;
          this.focusWhenFound((() => {
            var RU;
            return (0, iU.q)(UU, yU) ? null : null !== (RU = this.pickDefault(yU, {
              exclude: oU
            })) && void 0 !== RU ? RU : this.pickNewAreaStart(yU, qU)
          }), 5e3, (() => UU.isConnected && (0, iU.s)(UU) && performance.now() - RU < 6e4))
        }(0, SU.b)(UU), (0, SU.i)(UU)
      }
      handleDirections(UU, oU, yU, qU) {
        const RU = by(oU.layer.kind) ? (0, nU.k)("chat") : null;
        for (const kU of pU.z) {
          this.dpadRepeats.get(kU).update(UU.isHeld(kU), yU) && (kU !== RU || UU.wasPressed(kU)) && this.move(oU.root, kU, yU, !0)
        }
        const DU = qU ? (0, pU.h)(UU.leftStick, (0, hU.k)().moveDeadzone) : {
            x: 0,
            y: 0
          },
          VU = this.stickRepeat.update((0, pU.lb)(DU), yU);
        if (VU && this.move(oU.root, VU, yU, !0), this.retryMove && yU >= this.retryMove.atMs) {
          const {
            direction: UU
          } = this.retryMove;
          this.retryMove = null, this.move(oU.root, UU, yU, !1)
        }
      }
      move(UU, oU, yU, qU) {
        var RU;
        let DU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.pendingFocus && this.pendingFocus === (null === (RU = this.tabOpenWait) || void 0 === RU ? void 0 : RU.wait) && oU === this.tabOpenWait.direction) return;
        this.pendingFocus = null;
        const VU = this.focused;
        if (!VU || !VU.isConnected) {
          const oU = this.pickInitial(UU);
          return void(oU && this.setFocus(oU, {
            byUser: !0
          }))
        }
        const kU = "Left" === oU || "Right" === oU,
          MU = kU ? (0, bq.c)(VU) : null;
        if (MU) return void MU.adjust("Left" === oU ? -1 : 1);
        const ZU = UU => null !== UU.closest("[data-pad-friends-column]"),
          nU = ZU(VU),
          TU = iq(VU),
          hU = kU || VU.closest(Xq) ? null : (UU => {
            const oU = new Map;
            return yU => {
              const qU = yU.closest(Xq);
              if (!qU) return !1;
              let RU = oU.get(qU);
              if (void 0 === RU) {
                const yU = iq(qU);
                RU = ey(UU, yU) && (yU.right <= UU.left || yU.left >= UU.right), oU.set(qU, RU)
              }
              return RU
            }
          })(TU),
          PU = null !== VU.closest(uq),
          pU = this.getEnabledCandidates(UU).filter((UU => UU !== VU && (kU || ZU(UU) === nU) && !(null !== hU && void 0 !== hU && hU(UU)) && (PU || !UU.closest(uq)))),
          mU = pU.map(iq),
          CU = GU(VU, "y", UU),
          wU = xU(CU);
        if (!DU && !NU(TU, wU)) {
          const UU = pU.filter(((UU, oU) => NU(mU[oU], wU)));
          if (UU.length > 0) {
            const oU = {
              x: wU.left + wU.width / 2,
              y: wU.top + wU.height / 2
            };
            return void this.setFocus(UU[Jy(oU, UU.map(iq))], {
              byUser: !0
            })
          }
        }
        const KU = kU ? ((UU, oU, yU) => {
            const qU = iq(UU),
              RU = UU.closest(Xq),
              DU = RU ? iq(RU) : null;
            return oU.map(((oU, VU) => {
              const kU = yU[VU];
              if (kU.bottom > qU.top && kU.top < qU.bottom) return !0;
              const MU = oU.closest(Xq);
              if (RU && DU) return MU !== RU && (null !== MU || kU.bottom <= DU.top || kU.top >= DU.bottom);
              if (MU) return !ey(qU, iq(MU));
              let ZU = UU;
              for (let yU = UU.parentElement; yU && !yU.contains(oU); yU = yU.parentElement) ZU = yU;
              const nU = iq(ZU);
              return kU.right > nU.left && kU.left < nU.right
            }))
          })(VU, pU, mU) : void 0,
          FU = kU && !VU.closest(Xq) ? (UU => UU.map((UU => !UU.closest(Nq))))(pU) : void 0,
          eU = ((UU, oU) => {
            const yU = [];
            for (let RU = UU; RU; RU = RU.parentElement) yU.push(RU);
            const qU = new Map;
            return yU.forEach(((UU, oU) => {
              qU.set(UU, yU.length - 1 - oU)
            })), oU.map((UU => {
              for (let oU = UU; oU; oU = oU.parentElement) {
                const UU = qU.get(oU);
                if (void 0 !== UU) return UU
              }
              return -1
            }))
          })(VU, pU),
          lU = kU ? "x" : "y",
          sU = GU(VU, lU, UU);
        let rU = ly(TU, mU, oU, eU, KU, FU);
        if (rU >= 0 && sU && !sU.contains(pU[rU])) {
          const UU = pU.flatMap(((UU, oU) => sU.contains(UU) ? [oU] : [])),
            yU = oU => oU && UU.map((UU => oU[UU])),
            qU = ly(TU, UU.map((UU => mU[UU])), oU, UU.map((UU => eU[UU])), yU(KU), yU(FU));
          rU = qU >= 0 ? UU[qU] : rU
        }
        if (rU >= 0) return void this.moveTo(VU, pU[rU], pU, UU, oU, DU);
        if (!qU) return;
        const aU = "Right" === oU || "Down" === oU ? 1 : -1;
        if (sU && HU(sU, lU, aU)) {
          const UU = "y" === lU ? sU.clientHeight : sU.clientWidth;
          bU(sU, lU, aU * UU * .5), this.retryMove = {
            direction: oU,
            atMs: yU + 80
          }
        }
      }
      moveTo(UU, oU, yU, qU, RU, DU) {
        const VU = this.tabStripNav.findTabContent(UU, oU, yU);
        VU && "true" !== UU.dataset.padSelected ? this.openTab(UU, VU, qU, RU) : DU && !VU || this.setFocus(this.tabStripNav.redirect(UU, oU, yU, qU), {
          byUser: !0
        })
      }
      openTab(UU, oU, yU, qU) {
        const RU = oU.parentElement;
        (0, SU.b)(UU), this.focusWhenFound((() => "true" !== UU.dataset.padSelected ? null : oU.isConnected ? this.tabStripNav.pickContentStart(oU, this.getEnabledCandidates(yU), yU) : RU ? this.tabStripNav.pickReplacedContentStart(UU, RU, this.getEnabledCandidates(yU), yU) : null), 3e3), this.tabOpenWait = {
          wait: this.pendingFocus,
          direction: qU
        }
      }
      enterTab(UU, oU, yU, qU) {
        this.move(yU, (UU => {
          const oU = [...UU.querySelectorAll(Lq)].filter((oU => oU.closest(gq) === UU));
          if (oU.length >= 2) {
            const UU = oU[0].getBoundingClientRect(),
              yU = oU[1].getBoundingClientRect();
            return Math.abs(yU.top - UU.top) > Math.abs(yU.left - UU.left) ? "Right" : "Down"
          }
          const yU = UU.getBoundingClientRect();
          return yU.height > yU.width ? "Right" : "Down"
        })(oU), qU, !1, !0), this.focused !== UU || this.pendingFocus || this.activate(UU)
      }
      handleScroll(UU, oU) {
        const yU = (0, pU.h)(UU.rightStick, .2);
        if (0 === yU.x && 0 === yU.y) return void(this.scrollRemainder = {
          x: 0,
          y: 0
        });
        const qU = UU.dtMs / 1e3;
        for (const DU of ["x", "y"]) {
          var RU;
          const UU = yU[DU];
          if (0 === UU) continue;
          const VU = null !== (RU = GU(this.focused, DU, oU.root)) && void 0 !== RU ? RU : QU(oU.root, DU);
          if (!VU) continue;
          const kU = Math.sign(UU) * UU * UU * 1500 * qU + this.scrollRemainder[DU],
            MU = Math.trunc(kU);
          this.scrollRemainder[DU] = kU - MU, 0 !== MU && (bU(VU, DU, MU), this.scrolledInLayer = !0)
        }
      }
    };
    var yR = yU(9958);
    var qR = yU(10483);
    const RR = {
        duration: 80,
        strongMagnitude: .2,
        weakMagnitude: .2,
        needsPadInUse: !1
      },
      DR = {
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
          ...RR,
          minIntervalMs: 1e3
        },
        preview: {
          ...RR,
          minIntervalMs: 0
        }
      };
    const VR = new class {
        constructor(UU) {
          this.deps = UU, this.lastPlayedMs = {}, this.loggedFailure = !1, this.logFailure = UU => {
            this.loggedFailure || (this.loggedFailure = !0, console.warn("Controller vibration failed; further failures are not logged.", UU))
          }
        }
        play(UU, oU) {
          const yU = DR[UU];
          if (!this.deps.isVibrationOn() || yU.needsPadInUse && !this.deps.isPadInUse()) return !1;
          const qU = this.lastPlayedMs[UU];
          if (void 0 !== qU && oU - qU < yU.minIntervalMs) return !1;
          const RU = this.deps.getActuator();
          if (!RU) return !1;
          this.lastPlayedMs[UU] = oU;
          const {
            duration: DU,
            strongMagnitude: VU,
            weakMagnitude: kU
          } = yU;
          try {
            RU.playEffect("dual-rumble", {
              duration: DU,
              strongMagnitude: VU,
              weakMagnitude: kU
            }).catch(this.logFailure)
          } catch (MU) {
            this.logFailure(MU)
          }
          return !0
        }
      }({
        getActuator: () => (UU => {
          const oU = null === UU || void 0 === UU ? void 0 : UU.vibrationActuator;
          return "function" === typeof(null === oU || void 0 === oU ? void 0 : oU.playEffect) ? oU : null
        })(VU.e.getActiveGamepad()),
        isVibrationOn: () => (0, hU.k)().vibration,
        isPadInUse: PU.i
      }),
      kR = UU => {
        VR.play(UU, performance.now())
      };
    var MR = yU(9962),
      ZR = yU(4608),
      nR = yU(123),
      TR = yU(38),
      hR = yU(794);
    class PR {
      constructor(UU) {
        this.deps = UU
      }
      check() {
        let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const oU = this.deps.isPadActive() ? this.deps.getPadFamily() : null;
        if (!oU) return "skipped";
        const yU = UU ? this.deps.getVisitId() : this.deps.peekVisitId();
        return null === yU || this.deps.readReportedVisitId() === yU ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(yU), this.deps.CT(oU, this.deps.getInputType()), "reported") : "notReady"
      }
    }
    const pR = "controllerUsageReportedVisit";
    var mR = yU(1687),
      CR = yU(2105),
      wR = yU(770),
      KR = yU(1793),
      FR = yU(1510);
    const eR = UU => ({
        translationKey: `controller:${UU}`
      }),
      lR = {
        A: "A",
        B: "B",
        X: "X",
        Y: "Y",
        LB: "LB",
        RB: "RB",
        LT: "LT",
        RT: "RT",
        View: eR("padButtonView"),
        Menu: eR("padButtonMenu"),
        LS: "L3",
        RS: "R3",
        Up: eR("padButtonDpadUp"),
        Down: eR("padButtonDpadDown"),
        Left: eR("padButtonDpadLeft"),
        Right: eR("padButtonDpadRight"),
        Home: eR("padButtonHome"),
        LeftStick: eR("padButtonLeftStick"),
        RightStick: eR("padButtonRightStick")
      },
      sR = {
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
          View: eR("padButtonCreate"),
          Menu: eR("padButtonOptions")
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
      rR = (UU, oU) => {
        var yU;
        const qU = null !== (yU = sR[UU][oU]) && void 0 !== yU ? yU : lR[oU];
        return "string" === typeof qU ? qU : (0, RU.B)(FR.e.get().getCurrentLanguageCode(), qU.translationKey)
      },
      aR = UU => {
        let {
          glyph: oU,
          family: yU,
          className: qU
        } = UU;
        const RU = (0, PU.y)(),
          DU = null !== yU && void 0 !== yU ? yU : RU,
          VU = (0, MR.e)(DU, oU);
        return (0, gU.jsx)("span", {
          className: tU()("ControllerGlyph", qU),
          role: "img",
          "aria-label": rR(DU, oU),
          style: {
            "--pad-glyph-mask": `url(${VU})`,
            "--pad-glyph-aspect": (0, MR.d)(DU, oU)
          }
        })
      };
    var OR = yU(2306);
    const JR = UU => {
      let {
        action: oU
      } = UU;
      const {
        t: yU
      } = (0, RU.J)();
      switch (oU.kind) {
        case "reload":
          return (0, gU.jsx)("span", {
            children: yU("controller:gameplayReload")
          });
        case "specialAction":
          return null;
        case "customButton":
          return (0, gU.jsx)(OR.c, {
            text: oU.description ? [{
              icon: oU.icon
            }, ` ${oU.description}`] : [{
              icon: oU.icon
            }]
          });
        case "touchButton":
          return (0, gU.jsx)(OR.c, {
            text: oU.label
          })
      }
    };
    var GR = yU(10487);
    const YR = UU => {
      let {
        hold: oU
      } = UU;
      return (0, gU.jsx)("div", {
        className: "DropStackFillTrack",
        style: {
          "--pad-drop-stack-hold": `${oU.holdMs}ms`
        },
        children: (0, gU.jsx)("div", {
          className: "DropStackFillBar"
        })
      }, oU.id)
    };
    var QR = yU(10504),
      AR = yU(10512),
      HR = yU(10521),
      bR = yU(10500);
    const xR = () => {
        const {
          gameState: UU
        } = (0, MU.q)(["gameState"]), oU = (0, PU.w)(), [qU, RU] = (0, zU.useState)(!1), [DU, VU] = (0, zU.useState)(!1);
        return (0, zU.useEffect)((() => {
          "inGame" === UU && RU(!0)
        }), [UU]), (0, zU.useEffect)((() => {
          if (!qU) return;
          let UU = null,
            oU = !1;
          return (wR.L ? Promise.all([yU.e(90), yU.e(114), yU.e(332), yU.e(225), yU.e(283), yU.e(268), yU.e(113)]).then((() => yU(43910))).then((UU => UU.startWasmPadGameplay)) : Promise.all([yU.e(90), yU.e(290), yU.e(289), yU.e(121), yU.e(94), yU.e(91), yU.e(95), yU.e(92), yU.e(93), yU.e(217), yU.e(286), yU.e(97), yU.e(114), yU.e(280), yU.e(140), yU.e(120), yU.e(292), yU.e(222), yU.e(138), yU.e(111), yU.e(96), yU.e(186), yU.e(187), yU.e(283), yU.e(221)]).then((() => yU(44035))).then((UU => UU.startPadGameplay))).then((yU => {
            oU || (UU = yU())
          })).catch((UU => {
            console.error("Pad gameplay failed to load", UU), oU || VU(!0)
          })), () => {
            var yU;
            oU = !0, null === (yU = UU) || void 0 === yU || yU()
          }
        }), [qU]), (0, zU.useEffect)((() => {
          DU && oU && (VU(!1), mR.NotificationProvider.showPromptPopup({
            title: "controller:gameplayLoadFailedTitle",
            subtitle: "controller:gameplayLoadFailedSubtitle",
            confirmText: "settingsMenu:reloadPagePopupConfirm",
            confirmTooltip: "",
            cancelText: "general:cancel",
            cancelTooltip: ""
          }).getResult().then((UU => {
            !0 === UU && (0, CR.reloadBloxd)()
          })))
        }), [DU, oU]), (0, gU.jsxs)(gU.Fragment, {
          children: [(0, gU.jsx)(NR, {}), (0, gU.jsx)(zR, {}), (0, gU.jsx)(vR, {})]
        })
      },
      NR = () => {
        const {
          t: UU
        } = (0, RU.J)(), oU = (0, PU.w)(), {
          gameState: yU,
          isUiHidden: qU
        } = (0, MU.q)(["gameState", "isUiHidden"]), {
          hideButtonHints: DU
        } = (0, hU.t)(), VU = (0, GR.k)(), kU = (0, GR.n)(), [ZU, TU] = (0, zU.useState)(HR.e);
        return (0, KR.i)(bR.l, TU), !oU || DU || qU || "inGame" !== yU || !VU && !ZU ? null : (0, gU.jsxs)("div", {
          className: "PadActionHint SmallTextBold",
          children: [VU && (0, gU.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, gU.jsx)(aR, {
              glyph: (0, nU.k)("actionButton")
            }), (0, gU.jsx)(JR, {
              action: VU
            }), kU && (0, gU.jsx)("span", {
              className: "PadActionHintMore",
              children: UU("controller:gameplayActionWheelHint")
            })]
          }), ZU && (0, gU.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, gU.jsx)(aR, {
              glyph: (0, nU.k)("pickBlock")
            }), (0, gU.jsx)("span", {
              children: UU("controller:gameplayPickBlock")
            })]
          })]
        })
      },
      zR = () => {
        const {
          t: UU
        } = (0, RU.J)(), oU = (0, PU.w)(), {
          gameState: yU,
          isUiHidden: qU
        } = (0, MU.q)(["gameState", "isUiHidden"]), [DU, VU] = (0, zU.useState)(QR.c);
        return (0, KR.i)(bR.k, VU), oU && !qU && "inGame" === yU && DU ? (0, gU.jsxs)("div", {
          className: "PadDropStackFill SmallTextBold",
          children: [(0, gU.jsx)("span", {
            children: UU("controller:gameplayDropStack")
          }), (0, gU.jsx)(YR, {
            hold: DU
          })]
        }) : null
      },
      vR = () => {
        const {
          t: UU
        } = (0, RU.J)(), oU = (0, PU.w)(), {
          gameState: yU,
          isUiHidden: qU
        } = (0, MU.q)(["gameState", "isUiHidden"]), {
          hideButtonHints: DU
        } = (0, hU.t)(), [VU, kU] = (0, zU.useState)(AR.b);
        return (0, KR.i)(bR.j, kU), oU && !qU && "inGame" === yU && VU ? (0, gU.jsxs)("div", {
          className: "PadAttackLatchedHint SmallTextBold",
          children: [!DU && (0, gU.jsx)(aR, {
            glyph: (0, nU.k)("attack")
          }), (0, gU.jsx)("span", {
            children: UU("controller:gameplayAttackLatched")
          })]
        }) : null
      };
    var tR = yU(10523),
      gR = yU(2367),
      LR = yU(3761),
      IR = yU(9937);
    const BR = UU => UU && !(0, tR.e)(gR.d.get("shopInfo")),
      jR = () => {
        const UU = "inGame" === (0, MU.q)(["gameState"]).gameState;
        return (0, LR.e)("shopInfo", (() => {
          (0, IR.i)(BR(UU))
        })), (0, zU.useEffect)((() => {
          (0, IR.i)(BR(UU))
        }), [UU]), null
      },
      SR = () => {
        const {
          t: UU
        } = (0, RU.J)(), {
          hideButtonHints: oU
        } = (0, hU.t)();
        (0, PU.y)();
        const yU = (0, go.l)();
        return (0, zU.useEffect)((() => (() => {
          const UU = TU.d.register({
              name: "inventory",
              isActive: Vy.isActive,
              onFrame: Vy.onFrame,
              onDeactivate: Vy.onDeactivate,
              wakePressActs: Vy.wakePressActs
            }),
            oU = UU => {
              Vy.noteRealPointer(UU), Vy.shouldBlockRealPointer(UU) && UU.stopPropagation()
            };
          for (const VU of ky) window.addEventListener(VU, oU, !0);
          const yU = (0, cU.n)((() => {
              "inventory" !== TU.d.getActiveConsumerName() && Vy.forgetSurface()
            })),
            qU = UU => {
              const oU = UU.target;
              (0, PU.i)() && (0, XU.i)(oU) && oU.closest(so) && (0, cU.m)() && (0, cU.s)(oU)
            };
          document.addEventListener("focusout", qU, !0);
          const {
            invalidate: RU,
            onScroll: DU
          } = Vy.targets;
          return document.addEventListener("scroll", DU, !0), window.addEventListener("resize", RU), () => {
            UU(), yU();
            for (const UU of ky) window.removeEventListener(UU, oU, !0);
            document.removeEventListener("scroll", DU, !0), document.removeEventListener("focusout", qU, !0), window.removeEventListener("resize", RU), Vy.targets.disconnect()
          }
        })()), []), (0, gU.jsxs)(gU.Fragment, {
          children: [(0, gU.jsx)(jU, {
            placer: Vy.ring,
            className: "InventorySlotCursorRing"
          }), yU.showing && !oU && (0, gU.jsx)("div", {
            className: "InventorySlotCursorHints SmallTextBold",
            children: WU(yU).map((oU => {
              let {
                actions: qU,
                labelKey: RU
              } = oU;
              return (0, gU.jsxs)("div", {
                className: "InventorySlotCursorHint",
                children: [qU.map((UU => (0, gU.jsx)(aR, {
                  glyph: (0, nU.k)(UU)
                }, UU))), (0, gU.jsx)("span", {
                  children: UU(`controller:${RU}`)
                }), "inventoryDrop" === RU && yU.dropStackHold && (0, gU.jsx)(YR, {
                  hold: yU.dropStackHold
                })]
              }, RU)
            }))
          })]
        })
      },
      dR = [{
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
      uR = UU => Array.from(UU).map((UU => ({
        type: "char",
        char: UU,
        width: 1
      }))),
      XR = function(UU) {
        return {
          type: "command",
          command: UU,
          width: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1
        }
      },
      ER = [XR("page", 2), XR("otherPage"), XR("caretLeft"), XR("space", 3), XR("caretRight"), XR("close", 1.5), XR("submit", 1.5)],
      WR = [XR("page", 2), XR("otherPage"), XR("caretLeft"), XR("space", 2), XR("caretRight"), XR("newline"), XR("close", 1.5), XR("submit", 1.5)],
      cR = [
        [...uR("1234567890"), XR("backspace")], uR("qwertyuiop/"), uR("asdfghjkl'?"), [XR("shift", 2), ...uR("zxcvbnm,.")]
      ],
      iR = [
        [...uR("1234567890"), XR("backspace")], uR("!@#$%^&*()/"), uR('-_=+[]{};:"'), uR("~`|\\<>'\u20ac\xa3,.")
      ],
      fR = {
        letters: cR,
        accents: [
          [...uR("1234567890"), XR("backspace")], uR("\xe1\xe9\xed\xf3\xfa\xe0\xe8\xec\xf2\xf9\xf1"), uR("\xe2\xea\xee\xf4\xfb\xe4\xeb\xef\xf6\xfc\xe7"), [XR("shift", 2), ...uR("\xe3\xf5\xdf\u0153\u011f\u015f\u0131\xbf\xa1")]
        ],
        symbols: iR
      },
      UD = new Set(["de", "es", "fr", "it", "nl", "pt", "pt-BR", "tr", "vi"]),
      oD = (UU, oU) => "letters" === UU ? oU ? {
        page: "accents",
        otherPage: "symbols"
      } : {
        page: "symbols",
        otherPage: "accents"
      } : {
        page: "letters",
        otherPage: "accents" === UU ? "symbols" : "accents"
      },
      yD = function(UU, oU) {
        const yU = ((UU, oU) => [...fR[UU], oU ? WR : ER])(UU, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
        if (0 === oU) return yU;
        const qU = Math.min(2, qD(yU[0]) / oU);
        return [Array.from({
          length: oU
        }, ((UU, oU) => ({
          type: "phrase",
          phraseIndex: oU,
          width: qU
        }))), ...yU]
      },
      qD = UU => UU.reduce(((UU, oU) => UU + oU.width), 0),
      RD = UU => Math.max(...UU.map(qD)),
      DD = (UU, oU) => {
        const yU = UU[oU.row];
        let qU = (RD(UU) - qD(yU)) / 2;
        for (let RU = 0; RU < oU.col; RU++) qU += yU[RU].width;
        return qU + yU[oU.col].width / 2
      },
      VD = (UU, oU, yU) => {
        let qU = 0,
          RU = 1 / 0;
        for (let DU = 0; DU < UU[oU].length; DU++) {
          const VU = Math.abs(DD(UU, {
            row: oU,
            col: DU
          }) - yU);
          VU < RU - 1e-9 && (qU = DU, RU = VU)
        }
        return qU
      },
      kD = (UU, oU) => {
        const yU = Math.max(0, Math.min(UU.length - 1, oU.row));
        return {
          row: yU,
          col: Math.max(0, Math.min(UU[yU].length - 1, oU.col))
        }
      },
      MD = (UU, oU, yU) => "once" === UU && oU - yU <= 400 ? "caps" : "off" === UU ? "once" : "off",
      ZD = (UU, oU) => "once" === UU && (UU => UU.toLowerCase() !== UU.toUpperCase())(oU) ? "off" : UU,
      nD = (UU, oU, yU) => {
        if ("symbols" === oU || "off" === yU) return UU;
        const qU = UU.toUpperCase();
        return 1 === qU.length ? qU : UU
      };
    var TD = yU(10413),
      hD = yU(10536);
    const PD = {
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
      pD = ["Gn", "nameTag"],
      mD = UU => {
        const oU = UU.target instanceof HTMLTextAreaElement && !pD.includes(UU.kind);
        return yD(UU.page, "chat" === UU.kind ? hD.f.length : 0, oU)
      },
      CD = UU => {
        const oU = UU.getBoundingClientRect(),
          yU = window.innerHeight,
          qU = oU.top + oU.height / 2 < yU / 2 ? "bottom" : "top",
          RU = "bottom" === qU ? yU - oU.bottom - 6 : oU.top - 6;
        return {
          placement: qU,
          maxHeightPx: Math.min(.46 * yU, Math.max(.3 * yU, RU))
        }
      },
      wD = UU => {
        (0, Qy.f)(UU) ? (0, Qy.c)().close(): (oR.noteChosenStop(UU), UU.blur())
      };
    class KD {
      constructor(UU) {
        this.host = UU, this.lastShiftPressMs = -1 / 0, this.phraseTexts = [], this.phrasesFill = !1
      }
      setPhraseRow(UU, oU) {
        this.phraseTexts = UU, this.phrasesFill = oU
      }
      pressKey(UU) {
        const oU = this.host.getState(),
          yU = mD(oU),
          qU = yU[UU.row][UU.col];
        this.host.setState({
          ...oU,
          focus: UU,
          preferredX: DD(yU, UU)
        }), "char" === qU.type ? this.typeChar(qU.char) : "command" === qU.type ? this.runCommand(qU.command) : this.sendPhrase(qU.phraseIndex)
      }
      runCommand(UU) {
        const oU = this.host.getState();
        switch (UU) {
          case "backspace":
            (0, XU.b)(oU.target);
            break;
          case "space":
            (0, XU.f)(oU.target, " ");
            break;
          case "newline":
            (0, XU.f)(oU.target, "\n");
            break;
          case "caretLeft":
            (0, XU.l)(oU.target, -1);
            break;
          case "caretRight":
            (0, XU.l)(oU.target, 1);
            break;
          case "shift": {
            const UU = performance.now();
            this.host.setState({
              ...oU,
              shift: MD(oU.shift, UU, this.lastShiftPressMs)
            }), this.lastShiftPressMs = UU;
            break
          }
          case "page":
          case "otherPage": {
            const yU = oD(oU.page, oU.accentsFirst)[UU];
            this.host.setState({
              ...oU,
              page: yU,
              focus: kD(mD({
                ...oU,
                page: yU
              }), oU.focus)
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
            (0, Qy.f)(oU.target) && (0, Qy.c)().selectNextChannel()
        }
      }
      submit() {
        var UU, oU;
        const {
          target: yU
        } = this.host.getState();
        this.host.hide(), (0, Qy.f)(yU) ? (0, Qy.c)().submit() : (oR.noteChosenStop(yU), null === (UU = (oU = (0, Qy.d)(yU)).submit) || void 0 === UU || UU.call(oU), document.activeElement === yU && yU.blur())
      }
      close() {
        const {
          target: UU
        } = this.host.getState();
        this.host.hide(), wD(UU)
      }
      typeChar(UU) {
        const {
          target: oU,
          page: yU,
          shift: qU
        } = this.host.getState();
        (0, XU.f)(oU, nD(UU, yU, qU)), this.host.setState({
          ...this.host.getState(),
          shift: ZD(qU, UU)
        })
      }
      sendPhrase(UU) {
        if (this.phrasesFill) {
          const {
            target: oU
          } = this.host.getState(), yU = this.phraseTexts[UU];
          yU && (oU.setSelectionRange(0, oU.value.length), (0, XU.f)(oU, yU))
        } else hD.g.claim(performance.now()) && (this.host.hide(), (0, Qy.c)().sendLine(this.phraseTexts[UU]))
      }
    }
    var FD = yU(10438);
    const eD = {
        initialDelayMs: 380,
        intervalMs: 85
      },
      lD = {
        initialDelayMs: 400,
        intervalMs: 55
      };
    class sD {
      constructor(UU, oU) {
        this.host = UU, this.editor = oU, this.lastDirection = null, this.navRepeat = new pU.b((0, mU.c)(eD)), this.commandRepeats = new Map(dR.filter((UU => {
          let {
            repeats: oU
          } = UU;
          return oU
        })).map((UU => {
          let {
            command: oU
          } = UU;
          return [oU, (0, mU.c)(lD)]
        })))
      }
      reset() {
        this.navRepeat.reset();
        for (const UU of this.commandRepeats.values()) UU.reset()
      }
      onVisibleFrame(UU) {
        const oU = performance.now();
        for (const {
            command: RU,
            action: DU
          }
          of dR) {
          const yU = (0, nU.k)(DU),
            qU = this.commandRepeats.get(RU);
          if ((qU ? qU.update(UU.isHeld(yU), oU) : UU.wasPressed(yU)) && (this.editor.runCommand(RU), !this.host.getState().visible)) return
        }
        if (UU.wasPressed((0, nU.k)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
        const yU = this.readNavDirection(UU);
        this.lastDirection = yU;
        const qU = this.navRepeat.update(yU, oU);
        qU && this.navigate(qU)
      }
      onHiddenFrame(UU, oU) {
        var yU;
        if (UU.wasPressed((0, nU.k)("keyboardClose"))) return void wD(oU);
        const qU = (0, nU.k)("keyboardType");
        if (UU.wasPressed(qU)) return TU.d.consumeButton(qU), void this.host.open(oU);
        const RU = this.readNavDirection(UU),
          DU = null !== RU && RU !== this.lastDirection;
        if (this.lastDirection = RU, !DU || (0, Qy.f)(oU)) return;
        const VU = (null === (yU = hq()) || void 0 === yU ? void 0 : yU.root.contains(oU)) || null !== oU.closest(".EntireInventoryWrapper");
        wD(oU), VU && TU.d.handOffHeldInput()
      }
      navigate(UU) {
        const oU = this.host.getState();
        if ("Up" === UU && 0 === oU.focus.row && "chat" === oU.kind) return (0, Qy.c)().stepHistory(), void this.host.setState({
          ...oU
        });
        const yU = ((UU, oU, yU, qU) => {
          if ("Left" === yU || "Right" === yU) {
            const qU = UU[oU.row].length,
              RU = (oU.col + ("Right" === yU ? 1 : -1) + qU) % qU,
              DU = {
                row: oU.row,
                col: RU
              };
            return {
              pos: DU,
              preferredX: DD(UU, DU)
            }
          }
          const RU = (oU.row + ("Down" === yU ? 1 : -1) + UU.length) % UU.length;
          return {
            pos: {
              row: RU,
              col: VD(UU, RU, qU)
            },
            preferredX: qU
          }
        })(mD(oU), oU.focus, UU, oU.preferredX);
        this.host.setState({
          ...oU,
          focus: yU.pos,
          preferredX: yU.preferredX
        })
      }
      readNavDirection(UU) {
        for (const oU of pU.z)
          if (UU.isHeld(oU)) return oU;
        return (0, pU.lb)((0, pU.h)(UU.leftStick, (0, hU.k)().moveDeadzone))
      }
    }
    const rD = ["Up", "Down", "Left", "Right"],
      aD = new Set(["CapsLock", "Control", "Fn", "FnLock", "Hyper", "NumLock", "ScrollLock", "Shift", "Super"]);
    const OD = new class {
      constructor() {
        this.state = PD, this.listeners = new Set, this.ownedField = null, this.pendingChatInput = null, this.pendingChatTimeout = 0, this.savedInputMode = null, this.editor = new KD(this), this.padInput = new sD(this, this.editor)
      }
      getState() {
        return this.state
      }
      setState(UU) {
        const oU = UU.visible !== this.state.visible;
        this.state = UU;
        for (const yU of this.listeners) yU();
        oU && ZU.m.MT(FD.d, UU.visible)
      }
      subscribe(UU) {
        return this.listeners.add(UU), () => {
          this.listeners.delete(UU)
        }
      }
      install() {
        const UU = TU.d.register({
            name: "keyboard",
            isActive: () => this.state.visible || (0, XU.i)(document.activeElement),
            onFrame: UU => {
              this.onFrame(UU)
            },
            onDeactivate: () => {
              this.padInput.reset()
            },
            wakePressActs: UU => rD.includes(UU) || !this.state.visible && UU === (0, nU.k)("keyboardType")
          }),
          oU = UU => {
            const oU = UU.target;
            (0, XU.i)(oU) && (oU === this.pendingChatInput || (0, PU.i)() ? this.open(oU) : this.state.visible && oU !== this.state.target && (this.ownedField = null, this.hide()))
          },
          yU = () => {
            setTimeout((() => {
              this.releaseLostField()
            }), 0)
          },
          qU = UU => {
            UU.isTrusted && this.state.visible && (UU => !UU.repeat && !aD.has(UU.key) && !(0, TD.b)(UU.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(UU.key))(UU) && this.hide()
          },
          RU = () => {
            this.state.visible && this.setState({
              ...this.state,
              ...CD(this.state.target)
            })
          };
        document.addEventListener("focusin", oU, !0), document.addEventListener("focusout", yU, !0), window.addEventListener("keydown", qU, !0), window.addEventListener("resize", RU);
        const DU = ZU.m.subscribe(bR.e, (() => {
            this.openChat()
          })),
          VU = ZU.m.subscribe(FD.f, (UU => {
            this.openForField(UU)
          }));
        return () => {
          UU(), document.removeEventListener("focusin", oU, !0), document.removeEventListener("focusout", yU, !0), window.removeEventListener("keydown", qU, !0), window.removeEventListener("resize", RU), ZU.m.unsubscribe(DU), ZU.m.unsubscribe(VU), this.clearPendingChat(), this.hide(), this.ownedField = null
        }
      }
      openChat() {
        const UU = (0, Qy.c)();
        UU ? document.activeElement !== UU.input ? (this.clearPendingChat(), this.pendingChatInput = UU.input, this.pendingChatTimeout = window.setTimeout((() => {
          this.pendingChatInput = null
        }), 250), UU.open()) : this.open(UU.input) : console.warn("controllerOpenChat with no chat mounted")
      }
      openForField(UU) {
        (0, XU.i)(UU) ? (document.activeElement !== UU && UU.focus(), document.activeElement === UU && this.open(UU)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", UU)
      }
      open(UU) {
        var oU;
        if (this.clearPendingChat(), this.ownedField = UU, this.state.visible && this.state.target === UU) return;
        this.restoreInputMode(), (0, XU.p)(UU), this.savedInputMode = UU.getAttribute("inputmode"), UU.setAttribute("inputmode", "none");
        const yU = {
          ...PD,
          visible: !0,
          target: UU,
          kind: (0, Qy.f)(UU) ? "chat" : null !== (oU = (0, Qy.d)(UU).kind) && void 0 !== oU ? oU : null,
          accentsFirst: (qU = FR.e.get().getCurrentLanguageCode(), UD.has(qU)),
          ...CD(UU)
        };
        var qU;
        const RU = mD(yU),
          DU = ((UU, oU) => {
            for (let yU = 0; yU < UU.length; yU++) {
              const qU = UU[yU].findIndex((UU => "char" === UU.type && UU.char === oU));
              if (-1 !== qU) return {
                row: yU,
                col: qU
              }
            }
            return null
          })(RU, "q");
        this.padInput.reset(), this.setState({
          ...yU,
          focus: DU,
          preferredX: DD(RU, DU)
        })
      }
      hide() {
        this.state.visible && (this.restoreInputMode(), this.padInput.reset(), this.setState(PD))
      }
      onFrame(UU) {
        if (this.releaseLostField()) return;
        const oU = document.activeElement;
        this.state.visible ? this.padInput.onVisibleFrame(UU) : (0, XU.i)(oU) && this.padInput.onHiddenFrame(UU, oU)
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
    var JD = yU(10542),
      GD = yU(4242);
    const YD = new Map(dR.map((UU => {
        let {
          command: oU,
          action: yU
        } = UU;
        return [oU, yU]
      }))),
      QD = {
        letters: "ABC",
        accents: "\xe0\xe9",
        symbols: "&123"
      },
      AD = {
        chat: "controller:keyboardTargetChat",
        sign: "controller:keyboardTargetSign",
        nameTag: "controller:keyboardTargetNameTag",
        book: "controller:keyboardTargetBook",
        Gn: "controller:keyboardTargetBookTitle"
      },
      HD = UU => {
        const oU = (() => {
          const [, UU] = (0, zU.useReducer)((UU => UU + 1), 0);
          return UU
        })();
        (0, zU.useEffect)((() => {
          if (!UU) return;
          const yU = ["input", "select", "selectionchange", "keyup", "pointerup"];
          for (const RU of yU) UU.addEventListener(RU, oU);
          document.addEventListener("selectionchange", oU);
          const qU = new MutationObserver(oU);
          return qU.observe(UU, {
            attributeFilter: ["placeholder"]
          }), () => {
            qU.disconnect();
            for (const qU of yU) UU.removeEventListener(qU, oU);
            document.removeEventListener("selectionchange", oU)
          }
        }), [UU, oU])
      },
      bD = UU => {
        UU.preventDefault()
      },
      xD = UU => {
        "mouse" !== UU.pointerType && UU.preventDefault()
      },
      ND = () => {
        var UU;
        const {
          t: oU
        } = (0, RU.J)(), yU = (() => {
          const [UU, oU] = (0, zU.useState)(OD.getState());
          return (0, zU.useEffect)((() => OD.subscribe((() => {
            oU(OD.getState())
          }))), []), UU
        })(), qU = (0, PU.w)(), DU = (0, zU.useRef)(null);
        (0, hU.t)(), (0, PU.y)(), (0, zU.useEffect)((() => {
          const UU = OD.install(),
            oU = null;
          return () => {
            UU(), null === oU || void 0 === oU || oU()
          }
        }), []);
        const VU = (0, JD.s)(),
          kU = yU.visible && "chat" === yU.kind ? yU.target : null;
        HD(kU);
        const MU = null !== (UU = null === kU || void 0 === kU ? void 0 : kU.value) && void 0 !== UU ? UU : "",
          ZU = (0, hD.d)(MU, MU.startsWith("/") ? (0, GD.f)() : [], hD.f.length),
          TU = MU.startsWith("/"),
          pU = TU ? hD.f.map(((UU, oU) => {
            var yU;
            return null !== (yU = ZU[oU]) && void 0 !== yU ? yU : ""
          })) : VU;
        if ((0, zU.useEffect)((() => {
            OD.editor.setPhraseRow(pU, TU)
          })), (0, zU.useEffect)((() => {
            const UU = DU.current;
            if (UU) return UU.addEventListener("touchstart", bD, {
              passive: !1
            }), () => {
              UU.removeEventListener("touchstart", bD)
            }
          }), [yU.visible]), !yU.visible) return null;
        const mU = mD(yU),
          CU = RD(mU),
          wU = UU => "char" === UU.type ? nD(UU.char, yU.page, yU.shift) : "phrase" === UU.type ? pU[UU.phraseIndex] : (UU => {
            switch (UU) {
              case "backspace":
                return "\u232b";
              case "shift":
                return "caps" === yU.shift ? "\u21ea" : "\u21e7";
              case "page":
              case "otherPage":
                return QD[oD(yU.page, yU.accentsFirst)[UU]];
              case "space":
                return oU("controller:keyboardSpace");
              case "caretLeft":
                return "\u2190";
              case "caretRight":
                return "\u2192";
              case "newline":
                return "\u21b5";
              case "submit":
                return oU("chat" === yU.kind ? "controller:keyboardSend" : "controller:keyboardDone");
              case "close":
                return "\u2715";
              case "channel":
                return "\u21c4"
            }
          })(UU.command),
          KU = UU => {
            OD.editor.pressKey(UU)
          };
        return (0, gU.jsxs)("div", {
          ref: DU,
          className: tU()(Qy.k, "top" === yU.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
            PadKeyboardMultiline: yU.target instanceof HTMLTextAreaElement
          }),
          style: {
            "--pad-keyboard-rows": mU.length,
            "--pad-keyboard-height": `${yU.maxHeightPx}px`
          },
          onPointerDown: xD,
          onMouseDown: bD,
          children: [(0, gU.jsx)(zD, {
            target: yU.target,
            label: yU.kind ? oU(AD[yU.kind]) : yU.target.placeholder || oU("controller:keyboardTargetText")
          }), (0, gU.jsx)("div", {
            className: "PadKeyboardRows",
            children: mU.map(((UU, oU) => (0, gU.jsx)("div", {
              className: tU()("PadKeyboardRow", {
                PadKeyboardPhraseRow: "phrase" === UU[0].type
              }),
              children: UU.map(((UU, RU) => {
                const DU = qU && yU.focus.row === oU && yU.focus.col === RU,
                  VU = "command" === UU.type ? YD.get(UU.command) : void 0;
                return (0, gU.jsx)("div", {
                  className: "PadKeyboardKeySlot",
                  style: {
                    width: UU.width / CU * 100 + "%"
                  },
                  children: (0, gU.jsxs)("div", {
                    className: tU()("PadKeyboardKey", {
                      PadKeyboardKeyFocused: DU,
                      PadKeyboardKeyCommand: "command" === UU.type,
                      PadKeyboardKeyPhrase: "phrase" === UU.type,
                      PadKeyboardKeyActive: "command" === UU.type && "shift" === UU.command && "off" !== yU.shift,
                      PadKeyboardKeySubmit: "command" === UU.type && "submit" === UU.command
                    }),
                    role: "button",
                    onClick: () => {
                      KU({
                        row: oU,
                        col: RU
                      })
                    },
                    onTouchEnd: UU => {
                      var yU, qU;
                      UU.preventDefault(), yU = UU.changedTouches[0], qU = UU.currentTarget.getBoundingClientRect(), yU && yU.clientX >= qU.left && yU.clientX <= qU.right && yU.clientY >= qU.top && yU.clientY <= qU.bottom && KU({
                        row: oU,
                        col: RU
                      })
                    },
                    children: [(0, gU.jsx)("span", {
                      className: "PadKeyboardKeyLabel",
                      children: wU(UU)
                    }), qU && VU && (0, gU.jsx)(aR, {
                      className: "PadKeyboardKeyGlyph",
                      glyph: (0, nU.k)(VU)
                    })]
                  })
                }, RU)
              }))
            }, oU)))
          })]
        })
      },
      zD = UU => {
        let {
          target: oU,
          label: yU
        } = UU;
        HD(oU);
        const qU = (0, zU.useRef)(null),
          RU = (0, zU.useRef)(null),
          DU = oU instanceof HTMLTextAreaElement;
        (0, zU.useLayoutEffect)((() => {
          const UU = qU.current,
            oU = RU.current;
          DU ? UU.scrollTop = oU.offsetTop - UU.clientHeight / 2 : UU.scrollLeft = oU.offsetLeft - UU.clientWidth / 2
        }));
        const {
          value: VU,
          start: kU,
          end: MU
        } = (0, XU.t)(oU), ZU = "password" === oU.type ? "\u2022".repeat(VU.length) : VU;
        return (0, gU.jsxs)("div", {
          className: "PadKeyboardPreview",
          children: [(0, gU.jsx)("div", {
            className: "PadKeyboardPreviewLabel SmallTextBold",
            children: yU
          }), (0, gU.jsxs)("div", {
            ref: qU,
            className: tU()("PadKeyboardPreviewText", {
              PadKeyboardPreviewMultiline: DU
            }),
            children: [(0, gU.jsx)("span", {
              children: ZU.slice(0, kU)
            }), (0, gU.jsx)("span", {
              ref: RU,
              className: "PadKeyboardCaret"
            }), kU !== MU && (0, gU.jsx)("span", {
              className: "PadKeyboardPreviewSelection",
              children: ZU.slice(kU, MU)
            }), (0, gU.jsx)("span", {
              children: ZU.slice(MU)
            }), 0 === ZU.length && oU.placeholder && oU.placeholder !== yU && (0, gU.jsx)("span", {
              className: "PadKeyboardPreviewPlaceholder",
              children: oU.placeholder
            })]
          })]
        })
      };
    var vD = yU(1744),
      tD = yU(5280);
    const gD = function() {
        for (var UU = arguments.length, oU = new Array(UU), yU = 0; yU < UU; yU++) oU[yU] = arguments[yU];
        return oU.map(nU.k)
      },
      LD = (UU, oU) => {
        const yU = uy(UU);
        return yU ? [{
          glyphs: [yU],
          labelKey: oU
        }] : []
      },
      ID = [".BottomMiddleElements", ".BottomLeftElements > *", ".BottomRightElements > *", ".MiddleTextBottom .MiddleText"],
      BD = "--pad-hint-bar-clearance",
      jD = "[data-pad-hint-bar-avoid]",
      SD = UU => {
        const oU = [];
        for (const yU of UU)(0, iU.n)(yU) && oU.push(yU.getBoundingClientRect());
        return oU
      },
      dD = UU => {
        if (!UU) return null;
        const oU = hq(),
          yU = oU ? SD(((UU, oU) => {
            const yU = UU.closest(jD);
            return yU ? [yU] : ("popup" === oU ? document : UU).querySelectorAll(jD)
          })(oU.root, oU.layer.kind)) : [],
          qU = !oU || oU.root.hasAttribute("data-pad-shows-hud");
        if (((0, tD.j)(null === oU || void 0 === oU ? void 0 : oU.layer.kind, (0, tD.n)()) || qU) && yU.push(...SD(document.querySelectorAll(ID.join(",")))), 0 === yU.length) return null;
        const {
          width: RU,
          height: DU
        } = UU.getBoundingClientRect(), VU = window.innerHeight - 8, kU = (0, tD.u)(VU, {
          width: RU,
          height: DU
        }, window.innerWidth / 2, yU, 8);
        return kU === VU ? null : Math.round(window.innerHeight - kU)
      },
      uD = UU => {
        const oU = document.documentElement.style,
          yU = UU ? `${Math.round(window.innerHeight-UU.getBoundingClientRect().top)}px` : "";
        oU.getPropertyValue(BD) !== yU && (yU ? oU.setProperty(BD, yU) : oU.removeProperty(BD))
      },
      XD = () => {
        const {
          t: UU
        } = (0, RU.J)(), {
          hideButtonHints: oU
        } = (0, hU.t)(), yU = (0, PU.w)(), [qU, DU] = (0, zU.useState)(!1), [VU, ZU] = (0, zU.useState)([]), [mU, CU] = (0, zU.useState)(null), wU = (0, zU.useRef)(null), KU = (0, zU.useRef)(null);
        (0, KR.i)(FD.d, (UU => {
          DU(UU)
        })), (0, KR.i)(tD.r, (() => {
          var UU;
          null === (UU = KU.current) || void 0 === UU || UU.call(KU)
        }));
        const FU = yU && !oU && !qU;
        return (0, zU.useEffect)((() => {
          if (!FU) return;
          let UU = null;
          const oU = () => {
            const oU = (() => {
                var UU;
                const oU = TU.d.getActiveConsumerName(),
                  yU = (0, tD.g)();
                if (yU) {
                  const UU = (0, nU.k)(yU),
                    oU = "emoteWheel" === yU && "wheel" === (0, hU.k)().emoteButton || !(0, pU.J)(TU.d.getLastFrame().values, UU) ? {
                      glyphs: gD("menuConfirm"),
                      labelKey: "controller:menusSelect"
                    } : {
                      glyphs: [UU],
                      labelKey: "controller:wheelReleaseToPick"
                    };
                  return [{
                    glyphs: [(0, nU.D)(UU)],
                    labelKey: "controller:wheelChoose"
                  }, oU, {
                    glyphs: gD("menuBack"),
                    labelKey: "controller:wheelClose"
                  }]
                }
                const qU = hq();
                if (!qU || "focus" !== oU && "cursor" !== oU) return (0, tD.d)(nU.k);
                const RU = [],
                  DU = {
                    glyphs: gD("menuBack"),
                    labelKey: "controller:menusBack"
                  },
                  VU = (0, SU.y)(qU.root),
                  kU = VU ? !(0, iU.s)(VU) : Boolean(qU.layer.close),
                  ZU = !VU && qU.layer.closeLabelKey ? qU.layer.closeLabelKey : DU.labelKey,
                  PU = kU ? [{
                    ...DU,
                    labelKey: ZU
                  }] : [],
                  mU = by(qU.layer.kind) ? [{
                    glyphs: gD("chat"),
                    labelKey: "controller:menusQuickChat"
                  }] : [];
                if ("cursor" === oU) return RU.push({
                  glyphs: gD("menuConfirm"),
                  labelKey: "controller:menusClick"
                }), RU.push({
                  glyphs: gD("menuSecondary"),
                  labelKey: "controller:menusRightClick"
                }), RU.push(...PU), RU.push(...mU), RU.push({
                  glyphs: ["RightStick"],
                  labelKey: "controller:menusScroll"
                }), Gq() && RU.push({
                  glyphs: gD("menuToggleCursor"),
                  labelKey: "controller:menusFocusMode"
                }), RU;
                const CU = oR.getFocused();
                CU && (0, bq.c)(CU) ? RU.push({
                  glyphs: ["Left", "Right"],
                  labelKey: "controller:menusAdjust"
                }) : CU && (0, SU.H)(CU) ? RU.push({
                  glyphs: [],
                  labelKey: "controller:menusUseMouse"
                }) : RU.push({
                  glyphs: gD("menuConfirm"),
                  labelKey: "controller:menusSelect"
                });
                const wU = CU ? null === (UU = py(CU)) || void 0 === UU ? void 0 : UU.dataset.padSecondary : void 0;
                wU && RU.push({
                  glyphs: gD("menuSecondary"),
                  labelKey: wU
                }), RU.push(...null !== CU && void 0 !== CU && CU.closest("[data-pad-friends-column]") ? [DU] : PU), RU.push(...mU);
                const KU = "home" === qU.layer.kind;
                Wy(qU.root) || !ty(qU.root) && !cy(qU) ? KU && RU.push({
                  glyphs: gD("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusRows"
                }) : RU.push({
                  glyphs: gD("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusTabs"
                }), KU && (RU.push(...LD("inventory", "controller:menusFriends")), wU || RU.push({
                  glyphs: gD("menuSecondary"),
                  labelKey: "controller:menusSearch"
                }), RU.push(...LD("pause", "controller:menusSettings")), RU.push(...LD("leaderboard", "controller:menusNotifications")));
                const FU = MU.e.get("openEverythingMenuName");
                return "inGame" === MU.e.get("gameState") && "popup" !== qU.layer.kind && null !== FU && ((0, ny.h)(FU) ? RU.push(...LD("leaderboard", "controller:menusClose")) : FU !== Zy.p.LOBBY_LEADERBOARD && RU.push(...LD("leaderboard", "controller:menusLobby"))), RU.push({
                  glyphs: gD("menuToggleCursor"),
                  labelKey: "controller:menusCursorMode"
                }), RU
              })(),
              yU = dD(wU.current),
              qU = ((UU, oU) => `${UU.map((UU=>`${UU.glyphs.join("+")}:${UU.labelKey}`)).join("|")}@${oU}`)(oU, yU);
            qU !== UU && (UU = qU, (0, kU.unstable_batchedUpdates)((() => {
              ZU(oU), CU(yU)
            }))), uD(wU.current)
          };
          oU(), KU.current = oU;
          const yU = requestAnimationFrame(oU),
            qU = setInterval(oU, 150);
          return () => {
            KU.current = null, cancelAnimationFrame(yU), clearInterval(qU), uD(null)
          }
        }), [FU]), (0, zU.useLayoutEffect)((() => {
          if (!FU) return;
          if (0 === VU.length) return void uD(null);
          const UU = dD(wU.current);
          UU === mU ? uD(wU.current) : CU(UU)
        }), [FU, VU, mU]), FU && 0 !== VU.length ? (0, gU.jsx)("div", {
          ref: wU,
          className: "PadButtonHintBar SmallTextBold",
          style: null === mU ? void 0 : {
            bottom: mU
          },
          "aria-hidden": !0,
          children: VU.map((oU => (0, gU.jsxs)("div", {
            className: "PadButtonHint",
            children: [oU.glyphs.map((UU => (0, gU.jsx)(aR, {
              glyph: UU,
              className: "PadButtonHintGlyph"
            }, UU))), (0, gU.jsx)("span", {
              children: UU(oU.labelKey)
            })]
          }, oU.labelKey)))
        }) : null
      };
    var ED = yU(2107);
    const WD = [iU.b, "label", "[data-pad-slider]"].join(","),
      cD = "data-pad-cursor-probe",
      iD = UU => {
        var oU;
        const yU = (UU => {
          const oU = [];
          for (let qU = UU; qU && qU !== document.body && qU !== document.documentElement && (oU.push(qU), !(oU.length > 8)); qU = qU.parentElement);
          const yU = document.documentElement.classList.contains(PU.q) ? oU[oU.length - 1] : void 0;
          null === yU || void 0 === yU || yU.setAttribute(cD, "");
          try {
            return oU.map((UU => ({
              element: UU,
              cursor: getComputedStyle(UU).cursor
            })))
          } finally {
            null === yU || void 0 === yU || yU.removeAttribute(cD)
          }
        })(UU);
        if ("pointer" !== (null === (oU = yU[0]) || void 0 === oU ? void 0 : oU.cursor)) return null;
        let qU = 0;
        for (; qU + 1 < yU.length && "pointer" === yU[qU + 1].cursor;) qU++;
        return yU[qU].element
      },
      fD = (UU, oU, yU, qU) => {
        const RU = qU.root.contains(UU) ? qU.root : null;
        for (let DU = UU; DU && DU !== document.body && DU !== document.documentElement; DU = DU.parentElement) {
          if (DU instanceof HTMLElement && JU(DU, oU) && HU(DU, oU, yU)) return DU;
          if (DU === RU) break
        }
        return "home" === qU.layer.kind || "gamePage" === qU.layer.kind ? ((UU, oU) => {
          const yU = document.scrollingElement;
          return yU instanceof HTMLElement && ![document.documentElement, document.body].some((oU => {
            const yU = getComputedStyle(oU),
              qU = "y" === UU ? yU.overflowY : yU.overflowX;
            return "hidden" === qU || "clip" === qU
          })) && HU(yU, UU, oU) ? yU : null
        })(oU, yU) : null
      };
    const UV = new class {
        constructor() {
          this.state = {
            x: 0,
            y: 0,
            speedRamp: 0
          }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this.confirmRepeat = (0, mU.c)(pU.t), this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.layerRoot = null, this.layerOrder = 0, this.layerPoints = new WeakMap, this.page = null, this.pendingPageStart = null
        }
        install() {
          const UU = TU.d.register({
              name: "cursor",
              isActive: () => "cursor" === Yq(),
              onFrame: UU => {
                this.onFrame(UU)
              },
              onDeactivate: () => {
                this.deactivate()
              },
              wakePressActs: UU => (0, TU.f)(UU) || UU === (0, nU.k)("menuConfirm") && (0, SU.K)((0, PU.b)())
            }),
            oU = (0, Rq.m)((UU => {
              const oU = UU.getRoot();
              oU && this.layerPoints.delete(oU), oU === this.layerRoot && (this.layerRoot = null)
            })),
            yU = ZU.m.subscribe("appManagerUpdated|activeInputDevice", (UU => {
              "gamepad" !== UU && this.active && !this.hidden && this.hide()
            }));
          return () => {
            UU(), oU(), ZU.m.unsubscribe(yU), this.deactivate()
          }
        }
        getHighlighted() {
          return this.isVisible() ? this.interactive : null
        }
        isVisible() {
          return this.active && !this.hidden && (0, PU.i)()
        }
        getPoint() {
          return {
            x: this.state.x,
            y: this.state.y
          }
        }
        hide() {
          this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.MT()
        }
        activate(UU) {
          this.active = !0, this.hidden = !1;
          const oU = aq();
          !oU || oU.root && oU.root !== UU.root ? this.jumpTo(this.hasPosition ? this.getPoint() : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          }) : (this.setLayer(UU), this.jumpTo(oU.point))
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
          }, this.MT())
        }
        onFrame(UU) {
          const oU = hq();
          if (!oU) return;
          if (this.active || this.activate(oU), this.followPage(oU)) return;
          this.followLayer(oU);
          const yU = UU.wokeDevice ? (0, PU.b)() : null;
          if (yU && this.jumpTo(yU), !(0, PU.i)()) return void this.hide();
          const qU = (0, nU.k)("menuToggleCursor");
          if (UU.wasPressed(qU)) return TU.d.consumeButton(qU), void rq(this.getHandoff(null));
          if (this.handBackToFocus(UU)) return;
          const RU = (0, nU.k)("menuConfirm"),
            DU = (0, nU.k)("menuSecondary");
          if (UU.wasPressed((0, nU.k)("menuBack"))) return (0, SU.l)(oU.root) || (0, SU.e)(oU.root) || Pq(), void this.MT();
          if (Uq(null, UU, oU)) return UU.wasReleased(RU) && this.press && (this.updateHit(!1), this.updateConfirm(UU, RU)), void this.MT();
          if (document.pointerLockElement) return void this.hide();
          const VU = Qq() ? {
              x: 0,
              y: 0
            } : (UU => {
              const oU = (UU, oU) => (UU ? 1 : 0) - (oU ? 1 : 0);
              return {
                x: oU(UU.isHeld("Right"), UU.isHeld("Left")),
                y: oU(UU.isHeld("Down"), UU.isHeld("Up"))
              }
            })(UU),
            kU = (0, hU.k)().moveDeadzone,
            MU = ((UU, oU) => {
              const yU = (0, pU.h)(UU, eU(oU));
              return Math.hypot(yU.x, yU.y)
            })(UU.leftStick, kU) > 0 || 0 !== VU.x || 0 !== VU.y;
          if (this.hidden) {
            const oU = UU.wasPressed(RU),
              yU = UU.wasPressed(DU);
            if (!MU && !rU(UU.rightStick) && !oU && !yU && !UU.wokeDevice) return void this.MT();
            if (this.hidden = !1, this.updateHit(!1), oU || yU) return oU && (this.press = {
              kind: "ignored"
            }, UU.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.MT()
          }
          this.movePendingPageStart(MU);
          const ZU = this.getPoint();
          this.state = sU(this.state, {
            stick: UU.leftStick,
            moveDeadzone: kU,
            dpad: VU,
            dtMs: UU.dtMs,
            cursorSpeedPercent: (0, hU.k)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: this.getAssistContext()
          });
          const mU = this.state.x !== ZU.x || this.state.y !== ZU.y,
            CU = [RU, DU].some((oU => UU.wasPressed(oU) || UU.wasReleased(oU)));
          (mU || CU || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(mU), this.updateConfirm(UU, RU), this.updateSecondary(UU, DU), this.updateScroll(UU, oU), this.MT()
        }
        followPage(UU) {
          const oU = "home" === UU.layer.kind || "gamePage" === UU.layer.kind,
            yU = this.page;
          if (this.page = oU ? {
              key: (0, Rq.t)(UU.layer),
              root: UU.root
            } : null, !this.page || !yU || yU.root !== UU.root || yU.key === this.page.key) return !1;
          if (this.cancelPress(), this.secondaryArmed = !1, this.setLayer(UU), "hybrid" === sq()) return Fq = null, wq = null, eq.lock(), !0;
          const {
            key: qU
          } = this.page;
          return this.pendingPageStart = {
            root: UU.root,
            key: qU,
            returning: oR.notePageEnteredByCursor(qU),
            enteredAtMs: performance.now()
          }, !1
        }
        movePendingPageStart(UU) {
          const oU = this.pendingPageStart;
          if (!oU) return;
          if (UU || oU.root !== this.layerRoot) return void(this.pendingPageStart = null);
          const yU = oU.returning ? oR.recallStop(oU.root, oU.key) : null;
          if (!yU && oU.returning && performance.now() - oU.enteredAtMs < 1e3) return;
          const qU = null !== yU && void 0 !== yU ? yU : oR.pickInitial(oU.root, {
            includeDisabled: !0,
            waitForContent: !0,
            enteredAtMs: oU.enteredAtMs
          });
          qU && (this.pendingPageStart = null, this.jumpTo((0, SU.B)(qU)))
        }
        setLayer(UU) {
          this.layerRoot = UU.root, this.layerOrder = UU.order
        }
        followLayer(UU) {
          var oU;
          if (UU.root === this.layerRoot) return;
          null !== (oU = this.layerRoot) && void 0 !== oU && oU.isConnected && this.layerPoints.set(this.layerRoot, this.getPoint()), this.cancelPress(), this.draggedSlider = null, this.secondaryArmed = !1;
          const yU = this.layerPoints.get(UU.root),
            qU = yU && UU.order <= this.layerOrder ? yU : oR.getLayerStartPoint(UU.root);
          this.setLayer(UU), this.jumpTo(qU)
        }
        getHandoff(UU) {
          var oU;
          return {
            point: this.getPoint(),
            element: null !== (oU = this.interactive) && void 0 !== oU ? oU : this.findDraggedSliderNearby(),
            direction: UU
          }
        }
        findDraggedSliderNearby() {
          const UU = this.draggedSlider;
          if (null === UU || void 0 === UU || !UU.isConnected) return null;
          const oU = UU.getBoundingClientRect(),
            {
              y: yU
            } = this.getPoint();
          return yU >= oU.top - 40 && yU <= oU.bottom + 40 ? UU : null
        }
        handBackToFocus(UU) {
          if (!Qq()) return !1;
          const oU = pU.z.find((oU => UU.wasPressed(oU)));
          return !!oU && (yU = this.getHandoff(oU), Fq = mq(yU), wq = null, eq.lock(), TU.d.handOffHeldInput(), !0);
          var yU
        }
        getAssistContext() {
          const UU = this.interactive;
          if (null === UU || void 0 === UU || !UU.isConnected) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const oU = UU.getBoundingClientRect();
          if (oU.width > .4 * window.innerWidth || oU.height > .4 * window.innerHeight) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const yU = (0, hU.k)().cursorMagnetism && !(0, ED.b)(UU) && !UU.closest("[data-pad-slider]"),
            qU = this.magnet && this.magnet !== UU && this.magnet.isConnected ? this.magnet.getBoundingClientRect() : oU;
          return {
            overInteractive: !0,
            magnetTarget: yU ? {
              x: qU.left + qU.width / 2,
              y: qU.top + qU.height / 2
            } : null
          }
        }
        updateHit(UU) {
          this.lastHitTestMs = performance.now();
          const oU = this.getPoint(),
            yU = document.elementFromPoint(oU.x, oU.y),
            qU = yU && !(0, wU.s)(yU) && (UU => {
              var oU;
              const yU = hq();
              return !(yU && !yU.root.contains(UU) && !UU.closest(".tooltip-container")) || !(null !== (oU = document.getElementById("root")) && void 0 !== oU && oU.contains(UU))
            })(yU) ? yU : null;
          if (qU !== this.hit) return (0, SU.p)(this.hit, qU, oU), this.hit = qU, void this.setInteractive(qU ? (UU => {
            const oU = UU.closest(WD);
            if (oU) {
              var yU, qU;
              const UU = null !== (yU = null === (qU = oU.parentElement) || void 0 === qU ? void 0 : qU.closest("[data-pad-focusable]")) && void 0 !== yU ? yU : oU;
              return (0, iU.s)(UU) ? {
                element: null,
                magnet: null
              } : {
                element: UU,
                magnet: oU
              }
            }
            const RU = iD(UU);
            return {
              element: RU,
              magnet: RU
            }
          })(qU) : {
            element: null,
            magnet: null
          });
          UU && qU && (0, SU.p)(qU, qU, oU)
        }
        setInteractive(UU) {
          let {
            element: oU,
            magnet: yU
          } = UU;
          this.interactive = oU, this.magnet = yU
        }
        clearHover() {
          this.hit && (0, SU.p)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
            element: null,
            magnet: null
          })
        }
        beginPress() {
          const UU = this.hit;
          if (!UU || (0, SU.H)(UU)) return {
            kind: "ignored"
          };
          const oU = (0, bq.c)(UU),
            yU = UU.closest("[data-pad-slider]");
          return oU && yU ? {
            kind: "slider",
            slider: yU,
            adjuster: oU
          } : ((0, SU.s)(UU, this.getPoint()), {
            kind: "pointer",
            target: UU
          })
        }
        applySliderFraction(UU) {
          var oU;
          const yU = UU.slider.getBoundingClientRect(),
            qU = yU.height > yU.width,
            RU = null === (oU = UU.slider.querySelector("[data-pad-slider-handle]")) || void 0 === oU ? void 0 : oU.getBoundingClientRect(),
            DU = RU ? qU ? RU.height : RU.width : 0,
            VU = (qU ? yU.height : yU.width) - DU;
          if (VU <= 0) return;
          const kU = qU ? yU.bottom - DU / 2 - this.state.y : this.state.x - yU.left - DU / 2;
          UU.adjuster.setFraction(Math.max(0, Math.min(1, kU / VU)))
        }
        updateConfirm(UU, oU) {
          UU.wasPressed(oU) && (this.press = UU.wokeDevice ? {
            kind: "ignored"
          } : this.beginPress(), this.draggedSlider = "slider" === this.press.kind ? this.press.slider : null, this.beginRepeat());
          const yU = this.press;
          if (!yU) return;
          if (UU.isHeld(oU)) return "slider" === yU.kind && this.applySliderFraction(yU), void this.updateRepeat();
          this.press = null;
          const qU = this.repeated;
          if (this.endRepeat(), !UU.wasReleased(oU)) return void this.endPressWithoutClick(yU);
          const RU = this.getPoint(),
            DU = this.hit;
          if ("slider" === yU.kind && yU.adjuster.endDrag(), "pointer" === yU.kind) {
            const UU = null !== DU && void 0 !== DU ? DU : yU.target.isConnected ? yU.target : null;
            UU && (0, SU.v)(UU, RU);
            const oU = DU && yU.target.isConnected && !qU ? ((UU, oU) => {
              for (let yU = UU; yU; yU = yU.parentElement)
                if (yU.contains(oU)) return yU;
              return null
            })(yU.target, DU) : null;
            oU && (oR.noteCursorActivation(oU), (0, wU.h)(oU, new MouseEvent("click", (0, SU.S)(RU, 0, 0))), (0, SU.i)(oU), (0, SU.P)(oU) && (0, SU.M)(oU))
          }
        }
        beginRepeat() {
          var UU, oU, yU;
          const qU = null !== (UU = null === (oU = this.hit) || void 0 === oU ? void 0 : oU.closest("[data-pad-repeat]")) && void 0 !== UU ? UU : null;
          this.repeatStop = qU, this.repeatKey = null !== (yU = null === qU || void 0 === qU ? void 0 : qU.getAttribute("data-pad-repeat")) && void 0 !== yU ? yU : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
        }
        updateRepeat() {
          const UU = this.repeatStop;
          if (!UU) return;
          const oU = this.hit;
          UU.isConnected && !(0, iU.s)(UU) && UU.getAttribute("data-pad-repeat") === this.repeatKey && oU && UU.contains(oU) ? UU.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, oR.noteCursorActivation(UU), (0, wU.h)(UU, new MouseEvent("click", (0, SU.S)(this.getPoint(), 0, 0)))) : this.repeatStop = null
        }
        endRepeat() {
          this.repeatStop = null, this.repeated = !1
        }
        endPressWithoutClick(UU) {
          "slider" === UU.kind && UU.adjuster.endDrag(), "pointer" === UU.kind && UU.target.isConnected && (0, SU.v)(UU.target, this.getPoint())
        }
        cancelPress() {
          this.endRepeat(), this.press && (this.endPressWithoutClick(this.press), this.press = null)
        }
        updateSecondary(UU, oU) {
          UU.wasPressed(oU) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !UU.isHeld(oU) && (this.secondaryArmed = !1, UU.wasReleased(oU) && this.hit && (0, SU.m)(this.hit, this.getPoint(), 2))
        }
        updateScroll(UU, oU) {
          const yU = aU(UU.rightStick, UU.dtMs);
          if (0 === yU.x && 0 === yU.y) return void(this.scrollRemainder = {
            x: 0,
            y: 0
          });
          this.scrollRemainder = {
            x: this.scrollRemainder.x + yU.x,
            y: this.scrollRemainder.y + yU.y
          };
          const qU = Math.trunc(this.scrollRemainder.x),
            RU = Math.trunc(this.scrollRemainder.y);
          this.scrollRemainder = {
            x: this.scrollRemainder.x - qU,
            y: this.scrollRemainder.y - RU
          };
          const DU = this.hit;
          if (!DU) return;
          let VU = !1;
          if (0 !== RU) {
            const UU = fD(DU, "y", RU > 0 ? 1 : -1, oU);
            UU && (UU.scrollBy({
              top: RU,
              behavior: "instant"
            }), VU = !0)
          }
          if (0 !== qU) {
            const UU = fD(DU, "x", qU > 0 ? 1 : -1, oU);
            UU && (UU.scrollBy({
              left: qU,
              behavior: "instant"
            }), VU = !0)
          }
          VU && (this.lastHitTestMs = -1 / 0)
        }
        MT() {
          uU.set({
            x: this.state.x,
            y: this.state.y,
            visible: this.isVisible(),
            pressed: null !== this.press && "ignored" !== this.press.kind
          })
        }
      },
      oV = () => {
        const UU = (0, zU.useMemo)((() => new BU), []),
          oU = (0, PU.w)();
        return (0, zU.useEffect)((() => {
          if (!oU) return;
          let yU = 0,
            qU = {
              of: null,
              atMs: 0,
              list: []
            };
          const RU = document.getElementsByClassName(Aq),
            DU = UU => {
              for (const oU of [...RU]) oU !== UU && oU.classList.remove(Aq)
            },
            VU = () => {
              var oU;
              yU = requestAnimationFrame(VU);
              const RU = (() => {
                const UU = oR.getFocused();
                if (oR.isActive() && null !== UU && void 0 !== UU && UU.isConnected) return UU;
                const oU = UV.getHighlighted();
                return null !== oU && void 0 !== oU && oU.isConnected ? oU : null
              })();
              DU(RU), RU && !RU.classList.contains(Aq) && RU.classList.add(Aq);
              const kU = null !== (oU = null === RU || void 0 === RU ? void 0 : RU.closest("[data-pad-reticle-box]")) && void 0 !== oU ? oU : RU;
              UU.show(kU ? ((UU, oU) => {
                let yU = UU.left,
                  qU = UU.top,
                  RU = UU.right,
                  DU = UU.bottom;
                for (const VU of oU) {
                  if (!VU) continue;
                  const UU = xU(VU);
                  yU = Math.max(yU, UU.left), qU = Math.max(qU, UU.top), RU = Math.min(RU, UU.right), DU = Math.min(DU, UU.bottom)
                }
                return RU <= yU || DU <= qU ? null : {
                  left: yU,
                  top: qU,
                  width: RU - yU,
                  height: DU - qU
                }
              })(kU.getBoundingClientRect(), (UU => {
                const oU = performance.now();
                return (qU.of !== UU || oU - qU.atMs > 500) && (qU = {
                  of: UU,
                  atMs: oU,
                  list: [GU(UU, "y"), GU(UU, "x")]
                }), qU.list
              })(kU)) : null)
            };
          return yU = requestAnimationFrame(VU), () => {
            cancelAnimationFrame(yU), DU(null), UU.hide()
          }
        }), [oU, UU]), (0, gU.jsx)(jU, {
          placer: UU,
          className: "PadFocusRing"
        })
      },
      yV = (UU, oU) => {
        UU.style.transform = `translate3d(${oU.x}px, ${oU.y}px, 0)`, UU.classList.toggle("Visible", oU.visible), UU.classList.toggle("Pressed", oU.pressed)
      },
      qV = () => {
        const UU = (0, zU.useRef)(null);
        return (0, zU.useEffect)((() => {
          const oU = uU.subscribe((oU => {
            UU.current && yV(UU.current, oU)
          }));
          return UU.current && yV(UU.current, uU.get()), oU
        }), []), (0, gU.jsx)("div", {
          ref: UU,
          className: "PadCursorView",
          "aria-hidden": "true",
          children: (0, gU.jsx)("div", {
            className: "PadCursorGlyph",
            children: "+"
          })
        })
      },
      RV = [{
        id: "google-consent",
        find: () => document.querySelector(".fc-consent-root"),
        startSelectors: [".fc-cta-do-not-consent", ".fc-cta-manage-options"]
      }],
      DV = "PadOverThirdParty",
      VV = new Set(RV.map((UU => UU.id))),
      kV = () => {
        const UU = RV.map((UU => {
            let {
              id: oU,
              find: yU,
              startSelectors: qU
            } = UU;
            return (0, Rq.q)({
              id: oU,
              kind: "popup",
              getRoot: () => {
                const UU = yU(),
                  oU = UU ? ((UU, oU) => {
                    var yU;
                    for (const qU of oU) {
                      const oU = UU.querySelector(qU);
                      if (oU) return oU
                    }
                    return null !== (yU = [...UU.querySelectorAll("button")].find((UU => !UU.matches(".fc-cta-consent")))) && void 0 !== yU ? yU : null
                  })(UU, qU) : null;
                if (UU && oU && !oU.hasAttribute("data-pad-default-focus")) {
                  for (const oU of UU.querySelectorAll("[data-pad-default-focus]")) oU.removeAttribute("data-pad-default-focus");
                  for (const oU of UU.querySelectorAll("[data-pad-hint-bar-avoid]")) oU.removeAttribute("data-pad-hint-bar-avoid");
                  oU.setAttribute("data-pad-default-focus", ""), ((UU, oU) => {
                    let yU = UU;
                    for (let qU = UU.parentElement; qU && oU.contains(qU) && !(qU.getBoundingClientRect().height >= window.innerHeight / 2); qU = qU.parentElement) yU = qU;
                    return yU
                  })(oU, UU).setAttribute("data-pad-hint-bar-avoid", "")
                }
                return UU
              },
              close: null,
              memoryKey: null
            })
          })),
          oU = document.documentElement,
          yU = VU.e.onFrame((() => {
            const UU = (0, PU.i)() ? hq() : null,
              yU = !!UU && (qU = UU.layer, VV.has(qU.id));
            var qU;
            oU.classList.contains(DV) !== yU && oU.classList.toggle(DV, yU)
          }));
        return () => {
          for (const oU of UU) oU();
          yU(), oU.classList.remove(DV)
        }
      },
      MV = "PadLargePointer",
      ZV = () => {
        (0, zU.useEffect)((() => {
          const UU = (0, wU.n)(document.body),
            oU = oR.install(),
            yU = UV.install(),
            qU = kV();
          return () => {
            UU(), oU(), yU(), qU()
          }
        }), []);
        const {
          largePointer: UU
        } = (0, hU.t)(), oU = (0, vD.y)() && UU;
        return (0, zU.useEffect)((() => {
          if (oU) return document.documentElement.classList.add(MV), () => {
            document.documentElement.classList.remove(MV)
          }
        }), [oU]), (0, kU.createPortal)((0, gU.jsxs)(gU.Fragment, {
          children: [(0, gU.jsx)(XD, {}), (0, gU.jsx)(oV, {}), (0, gU.jsx)(qV, {})]
        }), document.body)
      };
    var nV = yU(10549),
      TV = yU(10566),
      hV = yU(10559);
    yU(10571);
    const PV = (UU, oU) => {
        const [yU, qU] = (0, zU.useState)(!1), [RU, DU] = (0, zU.useState)(null), VU = (0, zU.useRef)(null), kU = (0, zU.useCallback)((UU => {
          VU.current = UU, DU(UU)
        }), []), MU = (0, zU.useCallback)((() => {
          qU(!1), kU(null)
        }), [kU]), nU = (0, zU.useCallback)((() => {
          qU(!0)
        }), []), TU = (0, zU.useCallback)(((UU, oU) => {
          kU((0, hV.M)(UU, oU, VU.current))
        }), [kU]);
        (0, zU.useLayoutEffect)((() => (oU(yU), (0, tD.B)(UU, yU), ZU.m.MT(tD.r), () => {
          oU(!1), (0, tD.B)(UU, !1), ZU.m.MT(tD.r)
        })), [yU, UU, oU]), (0, KR.i)("appManagerUpdated|activeInputDevice", (UU => {
          "gamepad" !== UU && MU()
        })), (0, KR.i)("appManagerUpdated|gameState", (UU => {
          "inGame" !== UU && MU()
        }));
        const hU = () => {
          (0, ny.j)() && MU()
        };
        return (0, KR.i)("appManagerUpdated|openEverythingMenuName", hU), (0, KR.i)("appManagerUpdated|openInGameMenuName", hU), {
          open: yU,
          picked: RU,
          pickedRef: VU,
          show: nU,
          aim: TU,
          close: MU
        }
      },
      pV = UU => {
        let {
          className: oU,
          slotCount: yU,
          picked: qU,
          slotLabel: RU,
          renderSlot: DU,
          centre: VU
        } = UU;
        const kU = Array.from({
          length: yU
        }, ((UU, oU) => oU));
        return (0, gU.jsx)("div", {
          className: tU()("EmoteWheelOverlay PadRadialWheel", oU),
          children: (0, gU.jsxs)("div", {
            className: "EmoteWheel",
            style: {
              width: 2 * hV.v + "rem",
              height: 2 * hV.v + "rem"
            },
            children: [(0, gU.jsxs)("svg", {
              className: "EmoteWheelSvg",
              viewBox: `0 0 ${hV.o} ${hV.o}`,
              children: [kU.map((UU => (0, gU.jsx)("path", {
                d: (0, hV.z)(UU, yU, hV.f, hV.i, hV.k),
                className: tU()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: UU === qU
                }),
                "aria-label": RU(UU)
              }, UU))), (0, gU.jsx)("circle", {
                className: "EmoteWheelOuterRing",
                cx: hV.f,
                cy: hV.f,
                r: hV.k
              }), (0, gU.jsx)("circle", {
                className: "EmoteWheelInnerRing",
                cx: hV.f,
                cy: hV.f,
                r: hV.i
              }), null !== qU && (0, gU.jsx)("path", {
                className: "EmoteWheelWedgeOutline",
                d: (0, hV.z)(qU, yU, hV.f, hV.i, hV.k)
              })]
            }), kU.map((UU => {
              const oU = (0, hV.G)(UU, yU);
              return (0, gU.jsx)("div", {
                className: tU()("PadRadialWheelSlot SmallTextBold", {
                  PadRadialWheelSlotPicked: UU === qU
                }),
                style: {
                  left: `calc(50% + ${hV.c*Math.cos(oU)}rem)`,
                  top: `calc(50% + ${hV.c*Math.sin(oU)}rem)`
                },
                "aria-hidden": !0,
                children: DU(UU)
              }, UU)
            })), (0, gU.jsx)("div", {
              className: "EmoteWheelHint SmallTextBold",
              children: VU
            })]
          })
        })
      },
      mV = hD.f.length,
      CV = () => {
        const {
          t: UU
        } = (0, RU.J)(), oU = PV("chat", Hy.o), yU = (0, JD.s)();
        return (0, KR.i)(Hy.l, (() => {
          oU.open || (0, nV.c)() || (0, TV.r)() || "inGame" !== MU.e.get("gameState") || (0, ny.j)() || !(0, Qy.c)() || oU.show()
        })), (0, KR.i)(Hy.f, (UU => {
          oU.open && oU.aim(UU, mV)
        })), (0, KR.i)(Hy.i, (() => {
          var UU;
          if (!oU.open) return;
          const qU = oU.pickedRef.current;
          null !== qU ? hD.g.claim(performance.now()) && (oU.close(), null === (UU = (0, Qy.c)()) || void 0 === UU || UU.sendLine(yU[qU])) : oU.close()
        })), (0, KR.i)(Hy.h, oU.close), oU.open ? (0, gU.jsx)(pV, {
          className: "QuickChatWheel",
          slotCount: mV,
          picked: oU.picked,
          slotLabel: UU => yU[UU],
          renderSlot: UU => yU[UU],
          centre: null !== oU.picked ? yU[oU.picked] : UU("controller:quickChatPick")
        }) : null
      },
      wV = () => {
        const {
          t: UU
        } = (0, RU.J)(), oU = PV("actionButton", TV.u), [yU, qU] = (0, zU.useState)([]);
        if ((0, KR.i)(TV.m, (UU => {
            oU.open || (0, nV.c)() || (0, Hy.b)() || "inGame" !== MU.e.get("gameState") || (0, ny.j)() || (qU(UU), oU.show())
          })), (0, KR.i)(TV.d, (UU => {
            oU.open && oU.aim(UU, yU.length)
          })), (0, KR.i)(TV.k, (() => {
            if (!oU.open) return;
            const UU = oU.pickedRef.current;
            oU.close(), null !== UU && ZU.m.MT(TV.p, yU[UU])
          })), (0, KR.i)(TV.g, oU.close), !oU.open) return null;
        const DU = null !== oU.picked ? yU[oU.picked] : null;
        return (0, gU.jsx)(pV, {
          className: "ActionWheel",
          slotCount: yU.length,
          picked: oU.picked,
          slotLabel: oU => {
            const qU = yU[oU];
            return "reload" === qU.kind ? UU("controller:gameplayReload") : "customButton" === qU.kind ? qU.description || qU.icon : "touchButton" === qU.kind && "string" === typeof qU.label ? qU.label : ""
          },
          renderSlot: UU => (0, gU.jsx)(JR, {
            action: yU[UU]
          }),
          centre: DU ? (0, gU.jsx)(JR, {
            action: DU
          }) : UU("controller:actionWheelPick")
        })
      };
    var KV = yU(99);
    const FV = () => ((0, zU.useEffect)((() => {
        var UU, oU;
        const yU = (0, wU.n)(document.getElementById("root")),
          qU = (0, PU.c)(),
          RU = (() => {
            const UU = [ZU.m.subscribe(qR.e, (() => {
                kR("blockBreak")
              })), ZU.m.subscribe("damagedByOtherPlayer", (() => {
                kR("damage")
              })), ZU.m.subscribe("yourAttackHit", (UU => {
                let {
                  hitSelf: oU
                } = UU;
                oU || kR("hit")
              }))],
              oU = VU.e.onActivePadChanged((UU => {
                UU && kR("connect")
              }));
            return () => {
              for (const oU of UU) ZU.m.unsubscribe(oU);
              oU()
            }
          })(),
          DU = (() => {
            const UU = new PR({
              getVisitId: hR.getVisitSessionId,
              peekVisitId: hR.peekVisitSessionId,
              readReportedVisitId: () => {
                const UU = TR.n.getItem(pR);
                return "string" === typeof UU ? UU : null
              },
              writeReportedVisitId: UU => {
                TR.n.setItem(pR, UU)
              },
              isPadActive: PU.i,
              getPadFamily: () => {
                var UU, oU;
                return null !== (UU = null === (oU = VU.e.getActivePad()) || void 0 === oU ? void 0 : oU.family) && void 0 !== UU ? UU : null
              },
              canReport: ZR.isBloxdGa4Ready,
              getInputType: nR.d,
              CT: ZR.logControllerUsedToGtag
            });
            let oU = 0,
              yU = null;
            const qU = RU => {
                null === yU && ("notReady" !== UU.check(RU) || null !== yU || oU >= 20 || (oU++, yU = setTimeout((() => {
                  yU = null, qU(!1)
                }), 3e3)))
              },
              RU = ZU.m.subscribe("appManagerUpdated|activeInputDevice", (() => {
                qU(!0)
              })),
              DU = (0, hR.onVisitStarted)((() => {
                oU = 0, qU(!0)
              }));
            return () => {
              ZU.m.unsubscribe(RU), DU(), null !== yU && clearTimeout(yU)
            }
          })(),
          kU = VU.e.onFrame(((UU, oU, yU) => {
            const qU = (0, PU.n)(UU, yU);
            TU.d.dispatch(UU, oU, qU)
          }));
        let nU = null !== (UU = null === (oU = VU.e.getActivePad()) || void 0 === oU ? void 0 : oU.family) && void 0 !== UU ? UU : null;
        const pU = VU.e.onActivePadChanged((UU => {
            var oU, yU;
            (TU.d.reset(), (0, PU.r)(), ZU.m.MT(VU.c, UU), (null !== (oU = null === UU || void 0 === UU ? void 0 : UU.family) && void 0 !== oU ? oU : null) !== nU) && (nU = null !== (yU = null === UU || void 0 === UU ? void 0 : UU.family) && void 0 !== yU ? yU : null, ZU.m.MT(hU.d, (0, hU.k)()));
            !UU && (0, PU.i)() && (0, PU.t)(MU.e.get("isTouchScreen") ? "touch" : "keyboardMouse")
          })),
          mU = () => {
            "visible" !== document.visibilityState && TU.d.clear()
          },
          CU = () => {
            TU.d.clear()
          };
        document.addEventListener("visibilitychange", mU), window.addEventListener("blur", CU), VU.e.start(), (0, MR.i)();
        const KU = null;
        return () => {
          yU(), qU(), RU(), DU(), kU(), pU(), document.removeEventListener("visibilitychange", mU), window.removeEventListener("blur", CU), VU.e.stop(), null === KU || void 0 === KU || KU()
        }
      }), []), (0, gU.jsxs)("div", {
        className: "ControllerRoot",
        children: [(0, gU.jsx)(xR, {}), (0, gU.jsx)(jR, {}), (0, gU.jsx)(SR, {}), (0, gU.jsx)(ND, {}), (0, gU.jsx)(ZV, {}), (0, gU.jsx)(CV, {}), (0, gU.jsx)(wV, {})]
      })),
      eV = () => KV.featureFlags.useControllerSupport ? (0, gU.jsx)(FV, {}) : null;
    var lV = yU(9925),
      sV = yU(10575);
    const rV = new Set(MR.g),
      aV = UU => `${sV.n}${(0,hU.o)()}/${UU}`,
      OV = UU => {
        if (!(0, sV.k)(UU)) return null;
        const [oU, yU] = UU.slice(sV.n.length).split("/");
        return (0, lV.e)(oU) && rV.has(yU) ? (0, MR.e)(oU, yU) : null
      };
    var JV = yU(10579);
    const GV = () => {
        const {
          t: UU
        } = (0, RU.J)(), oU = (0, PU.w)(), {
          gameState: yU,
          isUiHidden: qU
        } = (0, MU.q)(["gameState", "isUiHidden"]), {
          hideButtonHints: DU,
          sneakMode: VU
        } = (0, hU.t)(), [kU, ZU] = (0, zU.useState)(JV.c);
        return (0, KR.i)(bR.p, ZU), oU && !qU && "inGame" === yU && kU ? (0, gU.jsxs)("div", {
          className: "PadSneakChip SmallTextBold",
          children: [!DU && (0, gU.jsx)(aR, {
            glyph: (0, nU.k)("toggle" === VU ? "sneak" : "sneakToggle")
          }), (0, gU.jsx)("span", {
            children: UU("controller:gameplaySneaking")
          })]
        }) : null
      },
      YV = 12,
      QV = UU => {
        let {
          trigger: oU,
          className: yU,
          children: qU
        } = UU;
        const RU = (0, zU.useRef)(null);
        return (0, zU.useEffect)((() => {
          let UU = 0;
          const yU = GU(oU, "y"),
            qU = () => {
              UU = requestAnimationFrame(qU);
              const DU = RU.current;
              if (!DU || null === oU || void 0 === oU || !oU.isConnected) return;
              const {
                left: VU,
                top: kU
              } = function(UU, oU, yU) {
                let qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                  RU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const DU = UU.left + UU.width / 2,
                  VU = Math.max(YV, yU.width - YV - oU.width),
                  kU = Math.min(Math.max(DU - oU.width / 2, YV), VU),
                  MU = yU.height - qU;
                let ZU = 0,
                  nU = MU;
                if (RU) {
                  const UU = Math.max(0, RU.top),
                    qU = Math.min(MU, RU.bottom);
                  qU - UU >= Math.max(yU.height / 2, oU.height + 24) && (ZU = UU, nU = qU)
                }
                const TU = UU.top + UU.height / 2 < (ZU + nU) / 2 ? nU - YV - oU.height : ZU + YV;
                return {
                  left: kU,
                  top: Math.max(YV, TU)
                }
              }(oU.getBoundingClientRect(), {
                width: DU.offsetWidth,
                height: DU.offsetHeight
              }, {
                width: window.innerWidth,
                height: window.innerHeight
              }, parseFloat(document.documentElement.style.getPropertyValue(BD)) || 0, null !== yU && void 0 !== yU && yU.isConnected ? yU.getBoundingClientRect() : null);
              DU.style.transform = `translate3d(${Math.round(VU)}px, ${Math.round(kU)}px, 0)`, DU.style.visibility = "visible"
            };
          return qU(), () => {
            cancelAnimationFrame(UU)
          }
        }), [oU]), (0, gU.jsx)("div", {
          ref: RU,
          className: yU,
          style: {
            position: "fixed",
            left: 0,
            top: 0,
            visibility: "hidden"
          },
          children: qU
        })
      };
    var AV = yU(1721),
      HV = yU(10587),
      bV = yU(1799),
      xV = yU(10593),
      NV = yU(10595);
    const zV = {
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
      vV = () => {
        const {
          t: UU
        } = (0, RU.J)(), oU = (0, PU.w)(), yU = (0, HV.c)(), qU = (0, LR.g)("_tasks"), DU = (0, LR.g)("_availableLeaderboards");
        if (!oU) return null;
        const VU = (UU => {
          let {
            hasShop: oU,
            hasTasksOrLeaderboards: yU,
            canInvite: qU
          } = UU;
          const RU = [];
          return oU && RU.push("shop"), yU && RU.push("tasks"), qU && RU.push("invite"), RU.push("leave"), RU
        })({
          hasShop: yU,
          hasTasksOrLeaderboards: !(!qU && !DU),
          canInvite: !!KV.featureFlags.canUseInviteLinks
        });
        return (0, gU.jsx)("div", {
          className: "PadLobbyShortcuts",
          children: VU.map((oU => {
            const {
              icon: yU,
              labelKey: qU
            } = zV[oU], RU = "leave" === oU ? bV.L : bV.e;
            return (0, gU.jsx)(RU, {
              className: "PadLobbyShortcut",
              onClick: () => {
                (UU => {
                  switch (UU) {
                    case "shop":
                      return ZU.m.MT(NV.l), void MU.e.set({
                        openEverythingMenuName: Zy.p.SHOP
                      });
                    case "tasks":
                      return void ZU.m.MT("toggleMenu", "retentionFeatures");
                    case "invite":
                      return void ZU.m.MT("toggleMenu", "inviteLink");
                    case "leave":
                      (0, xV.e)()
                  }
                })(oU)
              },
              children: (0, gU.jsxs)("div", {
                className: "PadLobbyShortcutInner",
                children: [(0, gU.jsx)(AV.c, {
                  name: yU
                }), (0, gU.jsx)("span", {
                  children: UU(qU)
                })]
              })
            }, oU)
          }))
        })
      };
    var tV = yU(2399);
    const gV = pU.x,
      LV = ["forward", "backward", "left", "right", "sprint"],
      IV = UU => UU.ctrlKey || UU.altKey || "Alt" === UU.key || "ArrowUp" === UU.key || "ArrowDown" === UU.key || "Tab" === UU.code || "/" === UU.key || "Slash" === UU.code;
    class BV {
      constructor() {
        this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(pU.Y).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
      }
      setArmed(UU) {
        this.armed = UU
      }
      blocksGameplay() {
        return this.armed || this.consumeNextFrame
      }
      onKeyDown(UU) {
        let oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          yU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return !this.armed || oU ? !UU.repeat && this.swallowedKeys.delete(UU.code) ? {
          swallow: !1,
          continues: !1
        } : {
          swallow: this.swallowedKeys.has(UU.code),
          continues: !1
        } : "Escape" === UU.key || UU.repeat && !this.swallowedKeys.has(UU.code) ? {
          swallow: !1,
          continues: !1
        } : yU ? {
          swallow: !1,
          continues: !0
        } : (this.swallowedKeys.add(UU.code), {
          swallow: !0,
          continues: (0, PU.f)(UU)
        })
      }
      onKeyUp(UU) {
        return this.swallowedKeys.delete(UU.code)
      }
      forgetKeys() {
        this.swallowedKeys.clear()
      }
      onPadFrame(UU) {
        let oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          qU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const RU = (0, pU.p)(UU.values, this.previousHeld),
          DU = null === yU ? -1 : (0, pU.l)(yU),
          VU = DU >= 0 && RU[DU] && !this.previousHeld[DU],
          kU = RU.some(((UU, oU) => UU && !this.previousHeld[oU] && oU !== DU)),
          MU = Math.hypot(UU.leftStick.x, UU.leftStick.y) >= gV,
          ZU = Math.hypot(UU.rightStick.x, UU.rightStick.y) >= gV,
          nU = MU && !this.leftStickWasPressed || ZU && !this.rightStickWasPressed;
        this.previousHeld = RU, this.leftStickWasPressed = MU, this.rightStickWasPressed = ZU;
        let TU = !1;
        this.consumeNextFrame && (this.consumeNextFrame = !1, TU = !0);
        const hU = !oU && VU && !qU,
          PU = !hU && this.armed && !oU && (kU || nU);
        return (hU || PU) && (this.consumeNextFrame = !0, this.consumeAfterContinue = PU, TU = !0), {
          continues: PU,
          back: hU,
          consumeHeld: TU
        }
      }
      consumeLeavesMoveStick() {
        return this.consumeAfterContinue
      }
    }
    const jV = new Set([...tV.h, ...tV.z]),
      SV = UU => ((UU, oU, yU) => {
        const qU = Object.keys(oU).filter((qU => !yU.has(qU) && oU[qU].includes(UU)));
        return qU.length > 0 && qU.every((UU => LV.includes(UU)))
      })(UU, tV.s, jV),
      dV = (UU, oU, yU) => {
        const qU = new BV,
          RU = UU => {
            if (!UU.isTrusted) return;
            const {
              swallow: yU,
              continues: RU
            } = qU.onKeyDown(UU, !(0, PU.C)(UU) || (0, yR.f)() || (0, ny.j)(), SV(UU.code));
            yU && (UU.stopImmediatePropagation(), IV(UU) && UU.preventDefault()), RU && ((0, PU.t)("keyboardMouse"), oU())
          },
          DU = UU => {
            UU.isTrusted && qU.onKeyUp(UU) && (UU.stopImmediatePropagation(), IV(UU) && UU.preventDefault())
          },
          kU = () => {
            qU.forgetKeys()
          };
        window.addEventListener("keydown", RU, !0), window.addEventListener("keyup", DU, !0), window.addEventListener("blur", kU);
        const MU = VU.e.onFrame((UU => {
            const RU = TU.d.getActiveConsumerName(),
              DU = yU(),
              VU = DU ? (0, nU.k)("menuBack") : null,
              kU = null !== RU && "gameplay" !== RU,
              {
                continues: MU,
                back: ZU,
                consumeHeld: pU
              } = qU.onPadFrame(UU, kU, VU, (0, PU.l)(UU));
            if (pU) {
              const UU = (0, hU.k)().swapSticks ? "right" : "left";
              TU.d.consumeAllHeld(qU.consumeLeavesMoveStick() ? UU : null)
            }
            ZU ? null === DU || void 0 === DU || DU() : MU && oU()
          })),
          ZU = (0, yR.h)(`pressToContinue:${UU}`, (() => qU.blocksGameplay()));
        return {
          setArmed: UU => {
            qU.setArmed(UU)
          },
          dispose: () => {
            window.removeEventListener("keydown", RU, !0), window.removeEventListener("keyup", DU, !0), window.removeEventListener("blur", kU), MU(), ZU()
          }
        }
      };
    var uV = yU(6486),
      XV = yU(5286),
      EV = yU(4961),
      WV = yU(9929);
    const cV = UU => {
        let {
          text: oU
        } = UU;
        return (0, gU.jsx)("div", {
          className: "ControllerSettingsHeading",
          children: oU
        })
      },
      iV = UU => {
        let {
          label: oU,
          hint: yU,
          options: qU,
          value: DU,
          onChange: VU
        } = UU;
        const {
          t: kU
        } = (0, RU.J)();
        return (0, gU.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, gU.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: [(0, gU.jsxs)("div", {
              className: "ControllerChoiceText",
              children: [(0, gU.jsx)("div", {
                className: "SliderText",
                children: oU
              }), yU && (0, gU.jsx)("div", {
                className: "ControllerSettingsHint",
                children: yU
              })]
            }), (0, gU.jsx)(EV.c, {
              options: qU.map((UU => ({
                label: "label" in UU ? UU.label : kU(UU.labelKey),
                value: UU.value
              }))),
              value: DU,
              onChange: UU => {
                VU(UU.value)
              }
            })]
          })
        })
      },
      fV = UU => {
        let {
          settingKey: oU,
          label: yU,
          range: qU,
          format: RU
        } = UU;
        const DU = (0, hU.t)();
        return (0, gU.jsx)(uV.g, {
          name: yU,
          min: qU.min,
          max: qU.max,
          step: qU.step,
          padStep: qU.step,
          initValue: DU[oU],
          format: RU,
          onChange: UU => {
            (0, hU.p)({
              [oU]: (0, WV.w)(UU, qU)
            })
          }
        })
      };
    var Uk = yU(10598),
      yk = yU(10603);
    const qk = UU => UU instanceof DOMException && ("SecurityError" === UU.name || "NotAllowedError" === UU.name),
      Rk = UU => {
        const [oU] = [...UU.controllers].sort(((UU, oU) => yk.p[UU] - yk.p[oU]));
        return yk.m[oU]
      },
      Dk = UU => {
        (0, Uk.e)().allowPhoneMotion().catch((oU => {
          UU && qk(oU) ? UU() : console.warn("Could not enable the motion sensor", oU)
        }))
      },
      Vk = {
        waiting: "controller:settingsGyroPhoneWaiting",
        noSensor: "controller:settingsGyroPhoneNoSensor",
        on: "controller:settingsGyroPhoneOn",
        denied: "controller:settingsGyroPhoneDenied"
      },
      kk = UU => {
        let {
          status: oU
        } = UU;
        const {
          t: yU
        } = (0, RU.J)(), [qU, DU] = (0, zU.useState)(null), VU = `${oU.controllers.join(",")}|${oU.phoneMotion}`;
        (0, zU.useEffect)((() => {
          DU(null)
        }), [VU]);
        const kU = () => {
          (0, Uk.e)().connectController().then((UU => {
            DU(UU > 0 ? "openFailed" : null)
          })).catch((UU => {
            qk(UU) ? DU("needsClick") : console.warn("Could not connect motion controller", UU)
          }))
        };
        if (oU.hidSupported) {
          let UU = yU("controller:settingsGyroConnectHint");
          return "needsClick" === qU ? UU = yU("controller:settingsGyroConnectNeedsClick") : "openFailed" === qU ? UU = yU("controller:settingsGyroOpenFailed") : oU.controllers.length > 0 && (UU = yU("controller:settingsGyroConnected", {
            name: Rk(oU)
          })), (0, gU.jsx)("div", {
            className: "SettingBox ControllerChoiceSetting",
            children: (0, gU.jsxs)("div", {
              className: "ControllerChoiceRow",
              children: [(0, gU.jsx)("div", {
                className: "ControllerSettingsHint",
                children: UU
              }), (0, gU.jsx)(bV.e, {
                onClick: kU,
                children: yU("controller:settingsGyroConnect")
              })]
            })
          })
        }
        if ("needsPermission" === oU.phoneMotion) return (0, gU.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, gU.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: ["needsTap" === qU && (0, gU.jsx)("div", {
              className: "ControllerSettingsHint",
              children: yU("controller:settingsGyroAllowNeedsTap")
            }), (0, gU.jsx)(bV.e, {
              onClick: () => {
                Dk((() => {
                  DU("needsTap")
                }))
              },
              children: yU("controller:settingsGyroAllowMotion")
            })]
          })
        });
        const MU = Vk[oU.phoneMotion];
        return MU ? (0, gU.jsx)("div", {
          className: "ControllerSettingsHint",
          children: yU(MU)
        }) : null
      },
      Mk = () => {
        const {
          t: UU
        } = (0, RU.J)(), oU = (0, hU.t)(), yU = (0, Uk.h)(), qU = (0, PU.y)(), DU = !yU.hidSupported && yU.phoneSupported && !yU.padConnected, VU = (yU.hidSupported || yU.phoneSupported) && !DU, kU = (0, nU.k)("pause");
        return (0, gU.jsxs)(gU.Fragment, {
          children: [(0, gU.jsx)(cV, {
            text: UU("controller:settingsGyro")
          }), DU && (0, gU.jsx)("div", {
            className: "ControllerSettingsHint",
            children: UU("controller:settingsGyroPhoneNeedsController")
          }), !VU && !DU && (0, gU.jsx)("div", {
            className: "ControllerSettingsHint",
            children: UU(yU.hidBlocked || yU.phoneBlocked ? "controller:settingsGyroBlocked" : "controller:settingsGyroUnsupported")
          }), VU && (0, gU.jsx)(uV.d, {
            label: UU(yU.hidSupported ? "controller:settingsGyroToggle" : "controller:settingsGyroTogglePhone"),
            checked: oU.gyroAiming,
            onClick: UU => {
              var oU, yU;
              (0, hU.p)({
                gyroAiming: UU
              });
              const qU = null === (oU = null === (yU = navigator.userActivation) || void 0 === yU ? void 0 : yU.isActive) || void 0 === oU || oU;
              if (!UU || !qU) return;
              const RU = (0, Uk.e)(),
                DU = RU.getStatus();
              DU.hidSupported ? RU.connectControllerIfNoneGranted().catch((UU => {
                console.warn("Motion controller picker unavailable", UU)
              })) : "needsPermission" === DU.phoneMotion && Dk()
            },
            circleInfoText: UU(yU.hidSupported ? "controller:settingsGyroToggleInfo" : "controller:settingsGyroToggleInfoPhone")
          }), VU && yU.hidSupported && (0, gU.jsx)("div", {
            className: "ControllerSettingsHint",
            children: UU("controller:settingsGyroSteamHint")
          }), VU && oU.gyroAiming && (0, gU.jsxs)(gU.Fragment, {
            children: [(0, gU.jsx)(kk, {
              status: yU
            }), (0, gU.jsx)(fV, {
              settingKey: "gyroSensitivity",
              label: UU("controller:settingsGyroSensitivity"),
              range: WV.X,
              format: WV.O
            }), (0, gU.jsx)(iV, {
              label: UU("controller:settingsGyroActivation"),
              hint: "aiming" === oU.gyroActivation && (0, gU.jsx)(XV.d, {
                text: UU("controller:settingsGyroAimingHint", {
                  button: XV.f
                }),
                glyph: (0, nU.k)("use")
              }),
              options: WV.T,
              value: oU.gyroActivation,
              onChange: UU => {
                (0, hU.p)({
                  gyroActivation: UU
                })
              }
            }), "button" === oU.gyroActivation && (0, gU.jsx)(iV, {
              label: UU("controller:settingsGyroButton"),
              hint: UU("controller:settingsGyroButtonHint"),
              options: WV.u.filter((UU => UU !== kU || UU === oU.gyroButton)).map((UU => ({
                label: rR(qU, UU),
                value: UU
              }))),
              value: oU.gyroButton,
              onChange: UU => {
                (0, hU.p)({
                  gyroButton: UU
                })
              }
            })]
          })]
        })
      };
    var Zk = yU(2251);
    const nk = () => {
      const {
        t: UU
      } = (0, RU.J)(), oU = (0, hU.t)(), yU = (0, PU.y)();
      return (0, gU.jsxs)(gU.Fragment, {
        children: [(0, gU.jsx)(cV, {
          text: UU("controller:settingsAccessibility")
        }), (0, gU.jsx)(uV.d, {
          label: UU("controller:settingsSwapConfirmBack"),
          checked: (0, nU.L)(oU.swapConfirmBack, yU),
          onClick: UU => {
            (0, hU.p)({
              swapConfirmBack: UU === (0, nU.L)(null, yU) ? null : UU
            }), Zk.g.showMessage({
              translationKey: "controller:settingsSwapToast"
            })
          },
          circleInfoText: UU("controller:settingsSwapConfirmBackInfo")
        }), (0, gU.jsx)(iV, {
          label: UU("controller:settingsButtonRepeat"),
          hint: UU("controller:settingsButtonRepeatHint"),
          options: WV.s,
          value: oU.buttonRepeat,
          onChange: UU => {
            (0, hU.p)({
              buttonRepeat: UU
            })
          }
        }), (0, gU.jsx)(iV, {
          label: UU("controller:settingsTapHoldTime"),
          hint: UU("controller:settingsTapHoldTimeHint"),
          options: WV.Ab,
          value: oU.tapHoldTime,
          onChange: UU => {
            (0, hU.p)({
              tapHoldTime: UU
            })
          }
        }), (0, gU.jsx)(iV, {
          label: UU("controller:settingsEmoteButton"),
          hint: UU("wheel" === oU.emoteButton ? "controller:settingsEmoteButtonWheelHint" : "controller:settingsEmoteButtonTapHoldHint"),
          options: WV.H,
          value: oU.emoteButton,
          onChange: UU => {
            (0, hU.p)({
              emoteButton: UU
            })
          }
        }), (0, gU.jsx)(iV, {
          label: UU("controller:settingsAttackMode"),
          hint: UU("toggle" === oU.attackMode ? "controller:settingsAttackToggleHint" : "controller:settingsAttackHoldHint"),
          options: WV.p,
          value: oU.attackMode,
          onChange: UU => {
            (0, hU.p)({
              attackMode: UU
            })
          }
        }), (0, gU.jsx)(uV.d, {
          label: UU("controller:settingsLargePointer"),
          checked: oU.largePointer,
          onClick: UU => {
            (0, hU.p)({
              largePointer: UU
            })
          },
          circleInfoText: UU("controller:settingsLargePointerInfo")
        })]
      })
    };
    var Tk = yU(10612);
    const hk = new class {
        constructor(UU) {
          this.router = UU, this.current = null
        }
        claim(UU, oU) {
          const yU = this.current;
          yU && (this.current = null, yU.release(), yU.onTakenOver());
          const qU = this.router.register({
              ...UU,
              name: "capture"
            }),
            RU = {
              release: qU,
              onTakenOver: oU
            };
          return this.current = RU, () => {
            this.current === RU && (this.current = null), qU()
          }
        }
      }(TU.d),
      Pk = UU => {
        (0, zU.useEffect)((() => {
          if (!UU) return;
          const oU = UU();
          let yU = !1;
          const qU = () => {
              yU || (yU = !0, oU.onEnd())
            },
            RU = hk.claim({
              isActive: () => !yU,
              onFrame: UU => {
                oU.onFrame(UU, qU)
              }
            }, qU),
            DU = void 0 === oU.timeoutMs ? void 0 : window.setTimeout(qU, oU.timeoutMs),
            VU = UU => {
              "Escape" === UU.key && (UU.preventDefault(), UU.stopPropagation(), qU())
            };
          return window.addEventListener("keydown", VU, !0), () => {
            yU = !0, RU(), window.clearTimeout(DU), window.removeEventListener("keydown", VU, !0)
          }
        }), [UU])
      },
      pk = UU => {
        let {
          row: oU,
          capturing: yU,
          onCapture: qU,
          holdFillRef: DU,
          onRebind: VU,
          swapped: kU
        } = UU;
        const {
          t: MU
        } = (0, RU.J)();
        if ("fixed" === oU.kind) return (0, gU.jsx)("div", {
          className: "ControlRow PadControlRow PadControlRowFixed",
          children: (0, gU.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, gU.jsx)("div", {
              className: "ControlName",
              children: MU(oU.labelKey)
            }), (0, gU.jsx)("div", {
              className: "ControlBindingsContainer",
              children: (0, gU.jsx)("div", {
                className: "ControlBindingsList",
                children: (0, gU.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  children: (0, gU.jsx)(aR, {
                    glyph: "move" === oU.stick ? (0, nU.x)() : (0, nU.t)()
                  })
                })
              })
            })]
          })
        });
        const {
          action: ZU
        } = oU, TU = (0, nU.k)(ZU), hU = (0, nU.o)(ZU), PU = TU !== hU && (0, nU.d)(ZU, hU);
        return (0, gU.jsxs)("div", {
          className: tU()("ControlRow PadControlRow", {
            Capturing: yU
          }),
          children: [(0, gU.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, gU.jsx)("div", {
              className: "ControlName",
              children: MU(WV.h[ZU])
            }), (0, gU.jsxs)("div", {
              className: "ControlBindingsContainer",
              children: [!yU && (0, gU.jsxs)("div", {
                className: "ControlBindingsList",
                children: [(0, gU.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    qU(ZU)
                  },
                  children: (0, gU.jsx)(aR, {
                    glyph: TU
                  })
                }), PU && (0, gU.jsx)("div", {
                  className: "ControlBinding PadBindingReset",
                  title: MU("controller:settingsReset"),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    VU(ZU, hU)
                  },
                  children: (0, gU.jsx)(AV.c, {
                    name: "arrows-rotate"
                  })
                })]
              }), yU && (0, gU.jsxs)("div", {
                className: "ControlBindingAddInput",
                children: [(0, gU.jsxs)("div", {
                  className: "PadCaptureBox",
                  children: [(0, gU.jsx)("span", {
                    children: MU("controller:settingsCapturePrompt")
                  }), (0, gU.jsx)("div", {
                    ref: DU,
                    className: "PadCaptureHoldFill"
                  })]
                }), (0, gU.jsx)("div", {
                  className: "ControlBindingAddCancel",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    qU(null)
                  },
                  children: "\xd7"
                })]
              }), yU && (0, gU.jsx)("div", {
                className: "PadCaptureHint",
                children: (0, gU.jsx)(XV.d, {
                  text: MU((0, nU.d)(ZU, (0, nU.k)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
                    button: XV.f
                  }),
                  glyph: (0, nU.k)("menuBack")
                })
              })]
            })]
          }), kU.map((UU => (0, gU.jsx)("div", {
            className: "ControlRowWarning PadSwapNotice",
            children: (0, gU.jsx)(XV.d, {
              text: MU("controller:settingsSwapNotice", {
                action: MU(WV.h[UU]),
                button: XV.f
              }),
              glyph: (0, nU.k)(UU)
            })
          }, UU))), yU && (0, gU.jsx)("div", {
            className: "PadCaptureTimer",
            style: {
              animationDuration: `${WV.v}ms`
            }
          })]
        })
      },
      mk = [],
      Ck = UU => {
        let {
          layoutSetting: oU
        } = UU;
        const {
          t: yU
        } = (0, RU.J)(), qU = (0, hU.t)();
        (0, PU.y)();
        const DU = (0, zU.useRef)(null),
          [VU, kU] = (0, zU.useState)(null),
          MU = (0, zU.useCallback)(((UU, oU) => {
            const yU = (0, hU.k)().bindings;
            (0, nU.G)(UU, oU);
            const qU = (0, nU.z)(yU, UU);
            kU(qU.length > 0 ? {
              action: UU,
              swapped: qU
            } : null)
          }), []),
          [ZU, mU] = ((UU, oU) => {
            const [yU, qU] = (0, zU.useState)(null), RU = (0, zU.useMemo)((() => yU ? () => {
              const RU = (0, nU.k)("menuBack"),
                DU = new WV.b(RU, (0, nU.k)("menuConfirm"), (UU => (0, nU.d)(yU, UU)));
              return {
                onFrame: (qU, VU) => {
                  var kU;
                  const MU = qU.frame.timestampMs,
                    ZU = DU.update({
                      ...qU,
                      isDown: UU => (0, pU.J)(qU.frame.values, UU)
                    }, MU);
                  null === (kU = UU.current) || void 0 === kU || kU.style.setProperty("width", 100 * DU.getBindHoldProgress(MU) + "%"), ZU && ("bind" === ZU.kind ? (TU.d.consumeButton(ZU.button), oU(yU, ZU.button)) : TU.d.consumeButton(RU), VU())
                },
                onEnd: () => {
                  qU(null)
                },
                timeoutMs: WV.v
              }
            } : null), [yU, UU, oU]);
            return Pk(RU), [yU, qU]
          })(DU, MU),
          CU = UU => {
            UU && kU(null), mU(UU)
          };
        (0, zU.useEffect)((() => {
          if (!VU) return;
          const UU = window.setTimeout((() => {
            kU(null)
          }), WV.zb);
          return () => {
            window.clearTimeout(UU)
          }
        }), [VU]);
        const wU = !qU.swapSticks && 0 === Object.keys(qU.bindings).length;
        return (0, gU.jsxs)("div", {
          className: "ControlsContainer PadControlsContainer",
          children: [(0, gU.jsx)("div", {
            className: "SliderText",
            children: yU("controller:settingsRemap")
          }), (0, gU.jsx)("div", {
            className: "ControllerSettingsHint",
            children: yU("controller:settingsRemapHint")
          }), (0, gU.jsx)(bV.L, {
            className: "ResetBindingsButton PadResetAllButton",
            disabled: wU,
            onClick: () => {
              CU(null), kU(null), (0, nU.I)()
            },
            children: yU("controller:settingsResetAll")
          }), oU, WV.rb.map(((UU, oU) => (0, gU.jsx)(Tk.d, {
            title: yU(UU.titleKey),
            defaultOpen: 0 === oU,
            children: UU.rows.map((UU => (0, gU.jsx)(pk, {
              row: UU,
              capturing: "action" === UU.kind && UU.action === ZU,
              onCapture: CU,
              holdFillRef: DU,
              onRebind: MU,
              swapped: "action" === UU.kind && (null === VU || void 0 === VU ? void 0 : VU.action) === UU.action ? VU.swapped : mk
            }, "action" === UU.kind ? UU.action : UU.labelKey)))
          }, UU.titleKey)))]
        })
      },
      wk = UU => {
        let {
          deadzone: oU,
          dotRef: yU,
          labelKey: qU
        } = UU;
        const {
          t: DU
        } = (0, RU.J)();
        return (0, gU.jsxs)("div", {
          className: "ControllerTesterStick",
          children: [(0, gU.jsxs)("div", {
            className: "ControllerTesterStickCircle",
            children: [(0, gU.jsx)("div", {
              className: "ControllerTesterDeadzone",
              style: {
                width: 100 * oU + "%",
                height: 100 * oU + "%"
              }
            }), (0, gU.jsx)("div", {
              ref: yU,
              className: "ControllerTesterDot"
            })]
          }), (0, gU.jsx)("div", {
            className: "ControllerTesterStickLabel",
            children: DU(qU)
          })]
        })
      },
      Kk = (UU, oU, yU, qU) => {
        var RU;
        UU && (UU.style.left = 50 + 50 * Math.max(-1, Math.min(1, oU.x)) + "%", UU.style.top = 50 + 50 * Math.max(-1, Math.min(1, oU.y)) + "%", null === (RU = UU.parentElement) || void 0 === RU || RU.classList.toggle("Active", qU || Math.hypot(oU.x, oU.y) > yU))
      },
      Fk = UU => {
        const oU = {
            deadzone: UU.moveDeadzone,
            labelKey: "controller:settingsActionMove"
          },
          yU = {
            deadzone: UU.lookDeadzone,
            labelKey: "controller:settingsActionLook"
          };
        return UU.swapSticks ? {
          left: yU,
          right: oU
        } : {
          left: oU,
          right: yU
        }
      },
      ek = () => {
        const {
          t: UU
        } = (0, RU.J)(), oU = (() => {
          const [UU, oU] = (0, zU.useState)((() => VU.e.getActivePad()));
          return (0, KR.i)(VU.c, (() => {
            oU(VU.e.getActivePad())
          })), UU
        })(), yU = Fk((0, hU.t)()), qU = (0, zU.useRef)(null), DU = (0, zU.useRef)(null), kU = (0, zU.useRef)([]), MU = (0, zU.useRef)(null), ZU = (0, zU.useRef)(null), [PU, mU] = (UU => {
          const [oU, yU] = (0, zU.useState)(!1), qU = (0, zU.useMemo)((() => oU ? () => {
            const oU = (0, nU.k)("menuBack"),
              qU = new WV.f;
            return {
              onFrame: (yU, RU) => {
                var DU;
                const VU = qU.update({
                  pressed: yU.wasPressed(oU),
                  AZ: yU.isHeld(oU)
                }, yU.frame.timestampMs);
                null === (DU = UU.current) || void 0 === DU || DU.style.setProperty("width", 100 * VU + "%"), VU >= 1 && (TU.d.consumeButton(oU), RU())
              },
              onEnd: () => {
                yU(!1)
              }
            }
          } : null), [oU, UU]);
          return Pk(qU), [oU, yU]
        })(DU);
        (0, zU.useEffect)((() => {
          const UU = UU => {
            for (const yU of pU.$) {
              const oU = (0, pU.l)(yU),
                qU = kU.current[oU];
              if (!qU) continue;
              const RU = UU.values[oU];
              qU.classList.toggle("Pressed", RU >= pU.x), (0, pU.N)(oU) && qU.style.setProperty("--trigger-fill", `${Math.round(100*RU)}%`)
            }
            const oU = Fk((0, hU.k)());
            Kk(MU.current, UU.leftStick, oU.left.deadzone, UU.values[(0, pU.l)("LS")] >= pU.x), Kk(ZU.current, UU.rightStick, oU.right.deadzone, UU.values[(0, pU.l)("RS")] >= pU.x)
          };
          return oU || UU((0, pU.w)()), VU.e.onFrame(UU)
        }), [oU]), (0, zU.useEffect)((() => {
          oU || mU(!1)
        }), [oU, mU]), (0, zU.useEffect)((() => {
          var UU;
          PU && (null === (UU = qU.current) || void 0 === UU || UU.scrollIntoView({
            block: "nearest"
          }))
        }), [PU]);
        const CU = WV.lb.find((UU => UU.value === (null === oU || void 0 === oU ? void 0 : oU.family)));
        return (0, gU.jsxs)("div", {
          ref: qU,
          className: tU()("SettingBox ControllerTester", {
            Testing: PU
          }),
          children: [(0, gU.jsxs)("div", {
            className: "ControllerTesterHeader",
            children: [(0, gU.jsxs)("div", {
              className: "ControllerTesterInfo",
              children: [oU && (0, gU.jsx)("div", {
                children: UU("controller:settingsTesterFamily", {
                  family: CU ? UU(CU.labelKey) : oU.family
                })
              }), oU && (0, gU.jsx)("div", {
                className: "ControllerTesterPadId",
                children: oU.id
              }), !oU && (0, gU.jsx)("div", {
                children: UU("controller:settingsTesterNoPad")
              })]
            }), (oU || PU) && (0, gU.jsx)(bV.e, {
              className: "ControllerTesterToggle",
              onClick: () => {
                mU(!PU)
              },
              children: UU(PU ? "controller:settingsTesterStop" : "controller:settingsTesterStart")
            })]
          }), oU && !PU && (0, gU.jsx)("div", {
            className: "ControllerSettingsHint",
            children: UU("controller:settingsTesterHint")
          }), PU && (0, gU.jsxs)("div", {
            className: "ControllerTesterBanner",
            children: [(0, gU.jsx)(XV.d, {
              text: UU("controller:settingsTesterTesting", {
                button: XV.f
              }),
              glyph: (0, nU.k)("menuBack")
            }), (0, gU.jsx)("div", {
              ref: DU,
              className: "ControllerTesterExitFill"
            })]
          }), (0, gU.jsxs)("div", {
            className: "ControllerTesterBody",
            children: [(0, gU.jsx)(wk, {
              deadzone: yU.left.deadzone,
              dotRef: MU,
              labelKey: yU.left.labelKey
            }), (0, gU.jsx)("div", {
              className: "ControllerTesterButtons",
              children: pU.$.map((UU => {
                const yU = (0, pU.l)(UU);
                return (0, gU.jsx)("div", {
                  ref: UU => {
                    kU.current[yU] = UU
                  },
                  className: (0, pU.N)(yU) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
                  children: (0, gU.jsx)(aR, {
                    glyph: UU,
                    family: null === oU || void 0 === oU ? void 0 : oU.family
                  })
                }, UU)
              }))
            }), (0, gU.jsx)(wk, {
              deadzone: yU.right.deadzone,
              dotRef: ZU,
              labelKey: yU.right.labelKey
            })]
          })]
        })
      },
      lk = (0, zU.memo)((function() {
        const {
          t: UU
        } = (0, RU.J)(), oU = (0, hU.t)(), [yU, qU] = (0, zU.useState)(!1);
        return (0, zU.useEffect)((() => {
          if (!yU) return;
          const UU = window.setTimeout((() => {
            qU(!1)
          }), WV.zb);
          return () => {
            window.clearTimeout(UU)
          }
        }), [yU]), (0, gU.jsxs)("div", {
          className: "SettingsMenuRightInner ControllerCategory",
          children: [(0, gU.jsx)(cV, {
            text: UU("controller:settingsLook")
          }), (0, gU.jsx)(fV, {
            settingKey: "lookSensitivityX",
            label: UU("controller:settingsLookSensitivityX"),
            range: WV.vb,
            format: WV.P
          }), (0, gU.jsx)(fV, {
            settingKey: "lookSensitivityY",
            label: UU("controller:settingsLookSensitivityY"),
            range: WV.vb,
            format: WV.P
          }), (0, gU.jsx)(fV, {
            settingKey: "aimLookSensitivity",
            label: UU("controller:settingsAimLookSensitivity"),
            range: WV.l,
            format: WV.P
          }), (0, gU.jsx)(iV, {
            label: UU("controller:settingsLookCurve"),
            hint: UU("controller:settingsLookCurveHint"),
            options: WV.eb,
            value: oU.lookCurve,
            onChange: UU => {
              (0, hU.p)({
                lookCurve: UU
              })
            }
          }), (0, gU.jsx)(uV.d, {
            label: UU("controller:settingsInvertLookX"),
            checked: oU.invertLookX,
            onClick: UU => {
              (0, hU.p)({
                invertLookX: UU
              })
            }
          }), (0, gU.jsx)(uV.d, {
            label: UU("controller:settingsInvertLookY"),
            checked: oU.invertLookY,
            onClick: UU => {
              (0, hU.p)({
                invertLookY: UU
              })
            }
          }), (0, gU.jsx)(fV, {
            settingKey: "lookDeadzone",
            label: UU("controller:settingsLookDeadzone"),
            range: WV.D,
            format: WV.L
          }), (0, gU.jsx)(Mk, {}), (0, gU.jsx)(cV, {
            text: UU("controller:settingsMovement")
          }), (0, gU.jsx)(fV, {
            settingKey: "moveDeadzone",
            label: UU("controller:settingsMoveDeadzone"),
            range: WV.D,
            format: WV.L
          }), (0, gU.jsx)(uV.d, {
            label: UU("controller:settingsAutoSprint"),
            checked: oU.autoSprint,
            onClick: UU => {
              (0, hU.p)({
                autoSprint: UU
              })
            },
            circleInfoText: UU("controller:settingsAutoSprintInfo")
          }), (0, gU.jsx)(iV, {
            label: UU("controller:settingsSneak"),
            options: WV.wb,
            value: oU.sneakMode,
            onChange: UU => {
              (0, hU.p)({
                sneakMode: UU
              })
            }
          }), (0, gU.jsx)(cV, {
            text: UU("controller:settingsButtons")
          }), (0, gU.jsx)(iV, {
            label: UU("controller:settingsPromptFamily"),
            options: WV.lb,
            value: oU.promptFamily,
            onChange: UU => {
              (0, hU.p)({
                promptFamily: UU
              })
            }
          }), (0, gU.jsx)(uV.d, {
            label: UU("controller:settingsHideButtonHints"),
            checked: oU.hideButtonHints,
            onClick: UU => {
              (0, hU.p)({
                hideButtonHints: UU
              })
            }
          }), (0, gU.jsx)(uV.d, {
            label: UU("controller:settingsVibration"),
            checked: oU.vibration,
            onClick: UU => {
              (0, hU.p)({
                vibration: UU
              }), UU && kR("preview")
            }
          }), (0, gU.jsx)(fV, {
            settingKey: "cursorSpeed",
            label: UU("controller:settingsCursorSpeed"),
            range: WV.A,
            format: WV.P
          }), (0, gU.jsx)(uV.d, {
            label: UU("controller:settingsCursorMagnetism"),
            checked: oU.cursorMagnetism,
            onClick: UU => {
              (0, hU.p)({
                cursorMagnetism: UU
              })
            }
          }), (0, gU.jsx)(uV.d, {
            label: UU("controller:settingsMenuBackToCategories"),
            checked: oU.menuBackToCategories,
            onClick: UU => {
              (0, hU.p)({
                menuBackToCategories: UU
              })
            }
          }), (0, gU.jsx)(Ck, {
            layoutSetting: (0, gU.jsxs)(gU.Fragment, {
              children: [nU.g.map((yU => (0, gU.jsx)(uV.d, {
                label: UU(WV.bb[yU]),
                checked: (0, nU.F)(yU, oU),
                onClick: UU => {
                  qU(!(0, nU.O)(yU, UU))
                }
              }, yU))), yU && (0, gU.jsx)("div", {
                className: "PadLayoutRefusedNotice",
                role: "status",
                children: UU("controller:settingsLayoutRefusedToast")
              })]
            })
          }), (0, gU.jsx)(nk, {}), (0, gU.jsx)(cV, {
            text: UU("controller:settingsAlternatives")
          }), (0, gU.jsx)("div", {
            className: "ControllerSettingsHint",
            children: UU("controller:settingsAlternativesHint")
          }), (0, gU.jsx)(iV, {
            label: UU("controller:settingsMenuNavigation"),
            hint: UU("controller:settingsMenuNavigationHint"),
            options: WV.hb,
            value: oU.menuNavigation,
            onChange: UU => {
              (0, hU.p)({
                menuNavigation: UU
              })
            }
          }), (0, gU.jsx)(iV, {
            label: UU("controller:settingsInventoryNavigation"),
            hint: UU("controller:settingsInventoryNavigationHint"),
            options: WV._,
            value: oU.inventoryNavigation,
            onChange: UU => {
              (0, hU.p)({
                inventoryNavigation: UU
              })
            }
          }), (0, gU.jsx)(iV, {
            label: UU("controller:settingsQuickChat"),
            hint: UU("controller:settingsQuickChatHint"),
            options: WV.pb,
            value: oU.quickChat,
            onChange: UU => {
              (0, hU.p)({
                quickChat: UU
              })
            }
          }), (0, gU.jsx)(iV, {
            label: UU("controller:settingsLeaderboardButton"),
            hint: UU("controller:settingsLeaderboardButtonHint"),
            options: WV.cb,
            value: oU.leaderboardButton,
            onChange: UU => {
              (0, hU.p)({
                leaderboardButton: UU
              })
            }
          }), (0, gU.jsx)(cV, {
            text: UU("controller:settingsTester")
          }), (0, gU.jsx)(ek, {})]
        })
      }));
    (0, RU.b)(qU);
    for (const Jk of (0, DU.n)()) Jk.connected ? VU.e.handleConnectionEvent(Jk) : VU.e.handleDisconnectionEvent(Jk);
    const sk = () => null !== VU.e.getActivePad(),
      rk = () => Vy.getState(),
      ak = () => Vy.isSteppingSlots(),
      Ok = (UU, oU) => {
        const yU = oR.getFocused();
        oR.isActive() && yU && UU.contains(yU) && oR.setFocus(oU, {
          scroll: !1
        })
      }
  },
  9907: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => MU,
      e: () => ZU
    });
    var qU = yU(1773),
      RU = yU(1766);
    const DU = {
        "054c": "playstation",
        "057e": "nintendo"
      },
      VU = "28de",
      kU = new Set(["1205"]),
      MU = (UU, oU) => {
        const yU = (0, qU.b)(UU);
        if ((null === yU || void 0 === yU ? void 0 : yU.vendor) === VU) return kU.has(yU.product) ? "steamdeck" : "xbox";
        if (yU && DU[yU.vendor]) return DU[yU.vendor];
        if ((0, RU.d)(UU)) return "nintendo";
        const MU = `${UU} ${null!==oU&&void 0!==oU?oU:""}`.toLowerCase();
        return /dualsense|dualshock|playstation|sony/.test(MU) ? "playstation" : /nintendo|switch|joy-con|pro controller/.test(MU) ? "nintendo" : /steam deck/.test(MU) ? "steamdeck" : "xbox"
      },
      ZU = UU => {
        var oU;
        return (null === (oU = (0, qU.b)(UU)) || void 0 === oU ? void 0 : oU.vendor) === VU
      }
  },
  9940: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => ZU,
      f: () => kU
    });
    var qU = yU(9902);
    const RU = ["capture", "keyboard", "wheel", "inventory", "cursor", "focus", "gameplay"],
      DU = new Set(["capture", "gameplay"]),
      VU = ["Up", "Down", "Left", "Right"],
      kU = UU => VU.includes(UU),
      MU = .25;
    const ZU = new class {
      constructor() {
        this.consumers = new Map, this.activeName = null, this.AZ = new Array(qU.Y).fill(!1), this.previousHeld = new Array(qU.Y).fill(!1), this.consumedButtons = new Array(qU.Y).fill(!1), this.suppressedReleases = new Array(qU.Y).fill(!1), this.wakeOwned = new Array(qU.Y).fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.peek = null, this.lastFrame = (0, qU.w)()
      }
      register(UU) {
        return this.consumers.has(UU.name) && console.warn(`Controller consumer "${UU.name}" registered twice; the newer one replaces it.`), this.consumers.set(UU.name, UU), () => {
          var oU;
          this.consumers.get(UU.name) === UU && (this.activeName === UU.name ? (this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()) : (null === (oU = this.peek) || void 0 === oU ? void 0 : oU.over) === UU.name && (this.peek = null), this.consumers.delete(UU.name))
        }
      }
      getActiveConsumerName() {
        return this.activeName
      }
      isButtonHeld(UU) {
        return this.AZ[(0, qU.l)(UU)]
      }
      getLastFrame() {
        return this.lastFrame
      }
      clear() {
        this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()
      }
      reset() {
        this.deactivateCurrent(), this.activeName = null, this.AZ = new Array(qU.Y).fill(!1), this.previousHeld = new Array(qU.Y).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.lastFrame = (0, qU.w)()
      }
      dispatch(UU, oU) {
        let yU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.lastFrame = UU, this.previousHeld = this.AZ, this.AZ = (0, qU.p)(UU.values, this.previousHeld);
        for (let DU = 0; DU < qU.Y; DU++) this.suppressedReleases[DU] = !this.AZ[DU] && this.consumedButtons[DU], this.AZ[DU] || (this.consumedButtons[DU] = !1), this.wakeOwned[DU] && (this.AZ[DU] ? (this.consumedButtons[DU] = !0, this.wakeOwned[DU] = !1) : UU.values[DU] < qU.V && (this.wakeOwned[DU] = !1));
        Math.hypot(UU.leftStick.x, UU.leftStick.y) < MU && (this.leftStickConsumed = !1), Math.hypot(UU.rightStick.x, UU.rightStick.y) < MU && (this.rightStickConsumed = !1);
        const RU = this.pickActive();
        if ((null === RU || void 0 === RU ? void 0 : RU.name) !== this.activeName) {
          var VU, kU, ZU, nU, TU, hU;
          const UU = this.activeName,
            oU = {
              left: !this.leftStickConsumed,
              right: !this.rightStickConsumed
            },
            yU = null !== (VU = null === RU || void 0 === RU || null === (kU = RU.peek) || void 0 === kU ? void 0 : kU.call(RU)) && void 0 !== VU ? VU : null,
            DU = null === UU && !!yU && !(null === (ZU = this.consumers.get(yU.over)) || void 0 === ZU || !ZU.onPeekFrame),
            MU = yU && (yU.over === UU || DU) ? yU : null,
            PU = null !== this.peek && this.peek.over === (null === RU || void 0 === RU ? void 0 : RU.name) ? this.peek : null;
          this.deactivateCurrent(null !== MU, null !== PU), this.activeName = null !== (nU = null === RU || void 0 === RU ? void 0 : RU.name) && void 0 !== nU ? nU : null, null === UU || this.handOffPending || this.consumeAllHeld();
          const pU = null === (TU = null !== MU && void 0 !== MU ? MU : PU) || void 0 === TU ? void 0 : TU.stick;
          "left" === pU && oU.left ? this.leftStickConsumed = !1 : "right" === pU && oU.right && (this.rightStickConsumed = !1), this.peek = MU, RU || null === UU ? RU && (null === (hU = this.idleResume) || void 0 === hU ? void 0 : hU.name) === RU.name && (this.idleResume.left && (this.leftStickConsumed = !1), this.idleResume.right && (this.rightStickConsumed = !1)) : this.idleResume = {
            name: UU,
            left: oU.left && this.leftStickConsumed,
            right: oU.right && this.rightStickConsumed
          }, RU && (this.idleResume = null);
          for (let RU = 0; RU < qU.Y; RU++) this.previousHeld[RU] && !this.AZ[RU] && (this.suppressedReleases[RU] = !0)
        }
        var PU, pU;
        (this.handOffPending = !1, RU) && (yU && !DU.has(RU.name) && this.consumeWakePress(RU), RU.onFrame(this.buildInput(UU, oU, yU)), this.peek && (null === (PU = this.consumers.get(this.peek.over)) || void 0 === PU || null === (pU = PU.onPeekFrame) || void 0 === pU || pU.call(PU, this.buildInput(UU, oU, !1, this.peek.stick))))
      }
      consumeWakePress(UU) {
        for (let RU = 0; RU < qU.Y; RU++) {
          var oU, yU;
          const DU = qU.$[RU];
          (null !== (oU = null === (yU = UU.wakePressActs) || void 0 === yU ? void 0 : yU.call(UU, DU)) && void 0 !== oU ? oU : VU.includes(DU)) || (this.AZ[RU] ? this.consumedButtons[RU] = !0 : this.lastFrame.values[RU] >= qU.S && (this.wakeOwned[RU] = !0))
        }
      }
      pickActive() {
        for (const UU of RU) {
          const oU = this.consumers.get(UU);
          if (oU && oU.isActive()) return oU
        }
        return null
      }
      deactivateCurrent() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var yU, qU, RU, DU;
        this.activeName && (null === (yU = this.consumers.get(this.activeName)) || void 0 === yU || null === (qU = yU.onDeactivate) || void 0 === qU || qU.call(yU, UU));
        this.peek && !oU && (null === (RU = this.consumers.get(this.peek.over)) || void 0 === RU || null === (DU = RU.onDeactivate) || void 0 === DU || DU.call(RU, !1));
        this.peek = null
      }
      consumeAllHeld() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.idleResume = null;
        for (let RU = 0; RU < qU.Y; RU++) this.AZ[RU] && (this.consumedButtons[RU] = !0);
        const {
          leftStick: oU,
          rightStick: yU
        } = this.lastFrame;
        this.leftStickConsumed = "left" !== UU && (this.leftStickConsumed || Math.hypot(oU.x, oU.y) >= MU), this.rightStickConsumed = "right" !== UU && (this.rightStickConsumed || Math.hypot(yU.x, yU.y) >= MU)
      }
      handOffHeldInput() {
        this.handOffPending = !0
      }
      consumeButton(UU) {
        const oU = (0, qU.l)(UU);
        this.AZ[oU] && (this.consumedButtons[oU] = !0)
      }
      buildInput(UU, oU, yU, RU) {
        const DU = this.AZ,
          VU = this.previousHeld,
          kU = RU ? new Array(qU.Y).fill(!0) : [...this.consumedButtons],
          MU = RU ? kU : [...this.suppressedReleases],
          ZU = !this.leftStickConsumed && (!RU || "left" === RU),
          nU = !this.rightStickConsumed && (!RU || "right" === RU);
        return {
          frame: UU,
          dtMs: oU,
          isHeld: UU => {
            const oU = (0, qU.l)(UU);
            return DU[oU] && !kU[oU]
          },
          wasPressed: UU => {
            const oU = (0, qU.l)(UU);
            return DU[oU] && !VU[oU] && !kU[oU]
          },
          wasReleased: UU => {
            const oU = (0, qU.l)(UU);
            return !DU[oU] && VU[oU] && !MU[oU]
          },
          value: oU => {
            const yU = (0, qU.l)(oU);
            return kU[yU] ? 0 : UU.values[yU]
          },
          leftStick: ZU ? UU.leftStick : {
            x: 0,
            y: 0
          },
          rightStick: nU ? UU.rightStick : {
            x: 0,
            y: 0
          },
          wokeDevice: yU
        }
      }
    }
  },
  9923: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => TU.f,
      g: () => TU.i,
      k: () => GU,
      o: () => YU,
      p: () => QU,
      t: () => AU
    });
    var qU = yU(68),
      RU = yU(28),
      DU = yU(1793),
      VU = yU(38),
      kU = yU(9925),
      MU = yU(9902),
      ZU = yU(9918),
      nU = yU(9898),
      TU = yU(2431),
      hU = yU(9929);
    const PU = {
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
      pU = "controllerSettings",
      mU = ["bindings", "promptFamily", "hideButtonHints", "swapSticks", "swapConfirmBack", "leaderboardButton"],
      CU = ["auto", ...kU.d],
      wU = (UU, oU) => "string" === typeof oU && UU.includes(oU),
      KU = UU => oU => "number" === typeof oU && Number.isFinite(oU) ? (0, hU.w)(oU, UU) : void 0,
      FU = UU => "boolean" === typeof UU ? UU : void 0,
      eU = UU => oU => wU(UU, oU) ? oU : void 0,
      lU = {
        lookSensitivityX: KU(hU.vb),
        lookSensitivityY: KU(hU.vb),
        aimLookSensitivity: KU(hU.l),
        invertLookX: FU,
        invertLookY: FU,
        lookCurve: eU(MU.R),
        lookDeadzone: KU(hU.D),
        moveDeadzone: KU(hU.D),
        swapSticks: FU,
        autoSprint: FU,
        sneakMode: eU(["toggle", "hold"]),
        tapHoldTime: eU(["short", "medium", "long"]),
        attackMode: eU(["hold", "toggle"]),
        promptFamily: eU(CU),
        hideButtonHints: FU,
        vibration: FU,
        cursorSpeed: KU(hU.A),
        cursorMagnetism: FU,
        buttonRepeat: eU(MU.n),
        largePointer: FU,
        menuBackToCategories: FU,
        swapConfirmBack: FU,
        menuNavigation: eU(["hybrid", "focus", "cursor"]),
        inventoryNavigation: eU(["hybrid", "slot", "cursor"]),
        quickChat: eU(["wheel", "off"]),
        leaderboardButton: eU(["shop", "leaderboard"]),
        gyroAiming: FU,
        gyroSensitivity: KU(hU.X),
        gyroActivation: eU(["always", "aiming", "button"]),
        gyroButton: eU(MU.$),
        emoteButton: eU(["tapHold", "wheel"])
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
      rU = UU => {
        const oU = {};
        if ("object" !== typeof UU || null === UU) return oU;
        for (const [yU, qU] of Object.entries(UU)) Object.prototype.hasOwnProperty.call(ZU.j, yU) && wU(MU.$, qU) && (oU[yU] = qU);
        return oU
      },
      aU = UU => {
        const oU = {};
        for (const yU of Object.keys(PU))("bindings" === yU ? Object.keys(UU.bindings).length > 0 : UU[yU] !== PU[yU]) && (oU[yU] = UU[yU]);
        0 !== Object.keys(oU).length ? VU.k.setItem(pU, oU) : VU.k.removeItem(pU)
      };
    let OU = (() => {
        const UU = VU.k.getItem(pU),
          oU = (UU => {
            const oU = "object" === typeof UU && null !== UU ? UU : {},
              yU = {
                ...PU,
                bindings: rU(oU.bindings)
              };
            for (const RU of Object.keys(lU)) {
              const UU = lU[RU](oU[RU]);
              void 0 !== UU && (yU[RU] = UU)
            }
            const qU = Object.keys(oU).filter((UU => !!Object.prototype.hasOwnProperty.call(PU, UU) && ("bindings" === UU ? "object" !== typeof oU.bindings || null === oU.bindings || Object.keys(oU.bindings).length !== Object.keys(yU.bindings).length : yU[UU] !== oU[UU])));
            return qU.length > 0 && console.warn(`Stored controller settings had invalid values, replaced with defaults: ${qU.join(", ")}`), yU
          })(UU);
        return null !== UU && void 0 !== UU && aU(oU), oU
      })(),
      JU = {
        ...OU,
        ...(() => {
          if ("undefined" === typeof window) return {};
          const UU = {},
            oU = new URLSearchParams(window.location.search);
          for (const {
              param: yU,
              key: qU
            }
            of sU) {
            const RU = lU[qU](oU.get(yU));
            void 0 !== RU && (UU[qU] = RU)
          }
          return UU
        })()
      };
    const GU = () => JU,
      YU = () => {
        var UU, oU;
        const yU = GU().promptFamily;
        return "auto" !== yU ? yU : null !== (UU = null === (oU = nU.e.getActivePad()) || void 0 === oU ? void 0 : oU.family) && void 0 !== UU ? UU : "xbox"
      },
      QU = UU => {
        const oU = JU;
        OU = {
          ...OU,
          ...UU
        }, aU(OU), JU = {
          ...JU,
          ...UU
        }, (UU => {
          RU.m.MT(TU.i, JU), mU.some((oU => UU[oU] !== JU[oU])) && RU.m.MT(TU.f, JU)
        })(oU)
      },
      AU = () => {
        const [UU, oU] = (0, qU.useState)(JU);
        return (0, DU.i)(TU.i, oU), UU
      }
  },
  10413: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => RU
    });
    const qU = new Set(["Alt", "AltGraph", "Meta", "OS", "AudioVolumeUp", "AudioVolumeDown", "AudioVolumeMute", "MediaPlayPause", "MediaPlay", "MediaPause", "MediaStop", "MediaTrackNext", "MediaTrackPrevious", "BrowserBack", "BrowserForward", "BrowserHome", "GoBack", "LaunchApplication1", "LaunchApplication2", "LaunchMail", "PrintScreen", "Unidentified"]),
      RU = UU => qU.has(UU)
  },
  9898: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => mU.e,
      e: () => FU
    });
    var qU = yU(9902),
      RU = yU(9907);
    const DU = .1,
      VU = .3;
    class kU {
      constructor() {
        this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
      }
      observe(UU, oU) {
        const yU = null === this.lastMs ? 0 : Math.min(Math.max(0, oU - this.lastMs), 100);
        this.lastMs = oU;
        const qU = Math.hypot(UU.x, UU.y);
        if (qU >= VU) return this.anchor = null, void(this.returning = !0);
        qU >= DU || (this.returning = !1);
        const RU = this.anchor;
        if (!RU || Math.hypot(UU.x - RU.x, UU.y - RU.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
          x: UU.x,
          y: UU.y
        }, this.steadyMs = 0, void(this.anchorLearned = !1);
        if (this.steadyMs += yU, this.steadyMs < 1e3) return;
        const kU = Math.max(qU, Math.hypot(RU.x, RU.y));
        kU < DU ? this.deadzone = 0 : this.returning && (this.deadzone = kU + .05, this.anchorLearned = !0)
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
    const MU = (UU, oU) => {
        var yU, qU;
        return null !== (yU = UU && (null === (qU = Object.getOwnPropertyDescriptor(UU, oU)) || void 0 === qU ? void 0 : qU.get)) && void 0 !== yU ? yU : null
      },
      ZU = UU => {
        const oU = UU.vendorName;
        return "string" === typeof oU ? oU : void 0
      },
      nU = ((UU, oU) => {
        const yU = MU(UU, "index"),
          qU = MU(UU, "id"),
          RU = MU(UU, "connected"),
          DU = MU(UU, "mapping"),
          VU = MU(UU, "buttons"),
          kU = MU(UU, "axes"),
          nU = MU(oU, "pressed"),
          TU = MU(oU, "value");
        return yU && qU && RU && DU && VU && kU && nU && TU ? UU => {
          const oU = VU.call(UU),
            MU = kU.call(UU),
            hU = {
              index: Number(yU.call(UU)),
              id: String(qU.call(UU)),
              connected: !0 === RU.call(UU),
              mapping: String(DU.call(UU)),
              buttons: [],
              axes: [],
              vendorName: ZU(UU)
            };
          for (let yU = 0; yU < oU.length; yU++) hU.buttons.push({
            pressed: !0 === nU.call(oU[yU]),
            value: Number(TU.call(oU[yU]))
          });
          for (let yU = 0; yU < MU.length; yU++) hU.axes.push(Number(MU[yU]));
          return hU
        } : null
      })("undefined" === typeof Gamepad ? null : Gamepad.prototype, "undefined" === typeof GamepadButton ? null : GamepadButton.prototype),
      TU = "undefined" === typeof Navigator ? null : Navigator.prototype.getGamepads;
    var hU = yU(1762),
      PU = yU(1766);
    const pU = UU => ({
      pressed: UU,
      value: UU ? 1 : 0
    });
    var mU = yU(2431);
    const CU = VU,
      wU = UU => {
        const oU = new Array(qU.Y).fill(0);
        for (let yU = 0; yU < qU.Y && yU < UU.buttons.length; yU++) {
          const RU = UU.buttons[yU];
          oU[yU] = RU.pressed && !(0, qU.N)(yU) ? Math.max(RU.value, qU.x) : RU.value
        }
        return oU
      },
      KU = (UU, oU) => {
        var yU, qU;
        return {
          x: null !== (yU = UU.axes[oU]) && void 0 !== yU ? yU : 0,
          y: null !== (qU = UU.axes[oU + 1]) && void 0 !== qU ? qU : 0
        }
      };
    const FU = new class {
      constructor(UU, oU) {
        let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : nU;
        this.readGamepads = UU, this.requireTrustedPads = oU, this.nativeReader = yU, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, this.loggedReadError = !1, this.frameListeners = new Set, this.connectionListeners = new Set, this.anyPadConnected = !1, this.connectedListeners = new Set, this.handleConnectionEvent = UU => {
          UU.isTrusted && this.trustedIndices.add(UU.gamepad.index), this.wake()
        }, this.handleDisconnectionEvent = UU => {
          this.trustedIndices.delete(UU.gamepad.index)
        }, this.NT = UU => {
          if (this.rafId = 0, !this.running) return;
          const oU = 0 === this.lastTimestampMs ? 16 : Math.min(100, UU - this.lastTimestampMs);
          this.lastTimestampMs = UU;
          try {
            this.poll(UU, oU)
          } finally {
            this.anyPadConnected && (this.rafId = requestAnimationFrame(this.NT))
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
          oU = UU ? this.readPad(UU) : null;
        return oU && oU.id === this.activeInfo.id ? UU : null
      }
      poll(UU, oU) {
        var yU, RU;
        const DU = this.readPads();
        let VU = null,
          MU = !1;
        const ZU = [],
          nU = Math.max(DU.length, this.slots.length);
        for (let FU = 0; FU < nU; FU++) {
          var TU;
          const oU = FU < DU.length ? DU[FU] : null,
            yU = oU ? this.readPad(oU) : null;
          if (!yU || !yU.connected || !this.isUsable(yU)) {
            this.slots[FU] = null;
            continue
          }
          let RU = this.slots[FU];
          RU && RU.id === yU.id || (RU = {
            id: yU.id,
            AZ: [],
            leftSettled: !1,
            rightSettled: !1,
            leftRest: new kU,
            rightRest: new kU
          }, this.slots[FU] = RU);
          const nU = KU(yU, 0),
            hU = KU(yU, 2);
          !RU.leftSettled && Math.hypot(nU.x, nU.y) < CU && (RU.leftSettled = !0), !RU.rightSettled && Math.hypot(hU.x, hU.y) < CU && (RU.rightSettled = !0), RU.leftRest.observe(nU, UU), RU.rightRest.observe(hU, UU);
          const PU = wU(yU),
            pU = (0, qU.p)(PU, RU.AZ),
            mU = RU.AZ,
            eU = pU.map(((UU, oU) => UU && !mU[oU]));
          RU.AZ = pU;
          const lU = {
            pad: yU,
            slot: RU,
            values: PU
          };
          FU === (null === (TU = this.activeInfo) || void 0 === TU ? void 0 : TU.index) && yU.id === this.activeInfo.id ? (VU = lU, MU = eU.includes(!0)) : eU.includes(!0) && ZU.push({
            polled: lU,
            rose: eU
          })
        }
        const hU = this.slots.some((UU => null !== UU));
        if (hU !== this.anyPadConnected) {
          this.anyPadConnected = hU;
          for (const UU of this.connectedListeners) UU()
        }
        const PU = null !== (yU = null === (RU = VU) || void 0 === RU ? void 0 : RU.slot.AZ) && void 0 !== yU ? yU : [],
          pU = MU ? void 0 : ZU.find((UU => {
            let {
              rose: oU
            } = UU;
            return oU.some(((UU, oU) => UU && !PU[oU]))
          }));
        if (pU ? (VU = pU.polled, this.setActive(pU.polled.pad)) : this.activeInfo && !VU && this.setActive(null), !VU || !this.activeInfo) return;
        const mU = ((UU, oU) => {
          let {
            pad: yU,
            slot: RU,
            values: DU
          } = UU;
          const VU = (0, qU.w)(oU);
          return VU.values = DU, RU.leftSettled && (VU.leftStick = RU.leftRest.apply(KU(yU, 0))), RU.rightSettled && (VU.rightStick = RU.rightRest.apply(KU(yU, 2))), VU
        })(VU, UU);
        for (const qU of this.frameListeners) qU(mU, oU, this.activeInfo)
      }
      readPad(UU) {
        const oU = this.readSnapshot(UU);
        return oU && (0, PU.e)(oU) ? (UU => {
          const oU = oU => {
              var yU;
              return null !== (yU = UU.buttons[oU]) && void 0 !== yU ? yU : pU(!1)
            },
            yU = oU => {
              var yU;
              return null !== (yU = UU.axes[oU]) && void 0 !== yU ? yU : 0
            },
            qU = UU.axes.length > 9,
            RU = qU ? (UU => {
              const oU = 0 !== UU;
              return {
                up: oU && (UU >= -1 && UU < -.7 || UU >= .95 && UU <= 1),
                right: oU && UU >= -.75 && UU < -.1,
                down: oU && UU >= -.2 && UU < .45,
                left: oU && UU >= .4 && UU <= 1
              }
            })(yU(9)) : {
              up: yU(5) < -.5,
              down: yU(5) > .5,
              left: yU(4) < -.5,
              right: yU(4) > .5
            };
          return {
            ...UU,
            mapping: "standard",
            buttons: [oU(1), oU(2), oU(0), oU(3), oU(4), oU(5), oU(6), oU(7), oU(8), oU(9), oU(10), oU(11), pU(RU.up), pU(RU.down), pU(RU.left), pU(RU.right), oU(12)],
            axes: [yU(0), yU(1), yU(2), yU(qU ? 5 : 3)]
          }
        })(oU) : oU
      }
      readSnapshot(UU) {
        if (this.nativeReader) try {
          return this.nativeReader(UU)
        } catch {
          if (this.requireTrustedPads) return null
        }
        return this.requireTrustedPads ? null : (UU => {
          const oU = UU;
          return {
            index: oU.index,
            id: oU.id,
            connected: oU.connected,
            mapping: oU.mapping,
            buttons: Array.from(oU.buttons, (UU => ({
              pressed: UU.pressed,
              value: UU.value
            }))),
            axes: Array.from(oU.axes),
            vendorName: ZU(UU)
          }
        })(UU)
      }
      isUsable(UU) {
        return !(0, hU.f)(UU.id) && ("standard" !== UU.mapping ? (this.warnedNonStandardIds.has(UU.id) || (this.warnedNonStandardIds.add(UU.id), console.warn(`Controller "${UU.id}" has no standard button mapping, so it is ignored.`)), !1) : !this.requireTrustedPads || this.trustedIndices.has(UU.index))
      }
      setActive(UU) {
        this.activeInfo = UU ? {
          index: UU.index,
          id: UU.id,
          family: (0, RU.b)(UU.id, UU.vendorName)
        } : null;
        for (const oU of this.connectionListeners) oU(this.activeInfo)
      }
      readPads() {
        try {
          return this.readGamepads()
        } catch (UU) {
          return this.loggedReadError || (this.loggedReadError = !0, console.warn("Reading gamepads failed; controller input is unavailable.", UU)), []
        }
      }
      wake() {
        this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.NT))
      }
    }((() => TU ? TU.call(navigator) : []), !0);
    FU.listenForConnections()
  },
  10495: (UU, oU, yU) => {
    yU.d(oU, {
      e: () => DU,
      f: () => VU,
      i: () => kU,
      j: () => RU
    });
    var qU = yU(10498);
    const RU = UU => {
        const oU = [];
        UU.holdingGun && oU.push({
          kind: "reload"
        }), UU.touchscreenActionButton && oU.push({
          kind: "touchButton",
          label: UU.touchscreenActionButton
        });
        for (const DU of null !== (yU = null === (RU = UU.customButtons) || void 0 === RU ? void 0 : RU.filter(qU.f)) && void 0 !== yU ? yU : []) {
          var yU, RU;
          oU.push({
            kind: "customButton",
            id: DU.id,
            icon: DU.icon,
            description: DU.description
          })
        }
        return oU
      },
      DU = UU => UU.length >= 2,
      VU = UU => "specialAction" !== UU.kind,
      kU = (UU, oU) => {
        if (null === UU || null === oU) return UU === oU;
        if (UU.kind !== oU.kind) return !1;
        switch (UU.kind) {
          case "reload":
            return !0;
          case "specialAction":
            return UU.action === oU.action;
          case "customButton":
            return UU.id === oU.id && UU.icon === oU.icon;
          case "touchButton":
            return UU.label === oU.label
        }
      }
  },
  10423: (UU, oU, yU) => {
    yU.d(oU, {
      e: () => qU
    });
    const qU = {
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
  10487: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => nU,
      g: () => PU,
      k: () => TU,
      n: () => pU
    });
    var qU = yU(68),
      RU = yU(28),
      DU = yU(1793),
      VU = yU(10495),
      kU = yU(10500);
    let MU = null;
    const ZU = () => MU,
      nU = UU => {
        (0, VU.i)(MU, UU) || (MU = UU, RU.m.MT(kU.f, MU))
      },
      TU = () => {
        const [UU, oU] = (0, qU.useState)(ZU);
        return (0, DU.i)(kU.f, oU), UU
      };
    let hU = !1;
    const PU = UU => {
        UU !== hU && (hU = UU, RU.m.MT(kU.g, UU))
      },
      pU = () => {
        const [UU, oU] = (0, qU.useState)(hU);
        return (0, DU.i)(kU.g, oU), UU
      }
  },
  10512: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => VU,
      c: () => kU
    });
    var qU = yU(28),
      RU = yU(10500);
    let DU = !1;
    const VU = () => DU,
      kU = UU => {
        UU !== DU && (DU = UU, qU.m.MT(RU.j, DU))
      }
  },
  10504: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => kU,
      g: () => MU
    });
    var qU = yU(28),
      RU = yU(10500);
    let DU = null,
      VU = 0;
    const kU = () => DU,
      MU = UU => {
        null === UU && null === DU || (DU = null === UU ? null : {
          id: ++VU,
          holdMs: UU
        }, qU.m.MT(RU.k, DU))
      }
  },
  10500: (UU, oU, yU) => {
    yU.d(oU, {
      e: () => DU,
      f: () => qU,
      g: () => RU,
      j: () => kU,
      k: () => MU,
      l: () => ZU,
      p: () => VU
    });
    const qU = "controllerActionHintChanged",
      RU = "controllerActionWheelHintChanged",
      DU = "controllerOpenChat",
      VU = "controllerSneakToggledChanged",
      kU = "controllerAttackLatchedChanged",
      MU = "controllerDropStackHoldChanged",
      ZU = "controllerPickBlockHintChanged"
  },
  10521: (UU, oU, yU) => {
    yU.d(oU, {
      e: () => VU,
      i: () => kU
    });
    var qU = yU(28),
      RU = yU(10500);
    let DU = !1;
    const VU = () => DU,
      kU = UU => {
        UU !== DU && (DU = UU, qU.m.MT(RU.l, DU))
      }
  },
  10579: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => VU,
      g: () => kU
    });
    var qU = yU(28),
      RU = yU(10500);
    let DU = !1;
    const VU = () => DU,
      kU = UU => {
        UU !== DU && (DU = UU, qU.m.MT(RU.p, DU))
      }
  },
  10462: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => qU
    });
    class qU {
      constructor() {
        this.downAtMs = null
      }
      update(UU, oU, yU, qU) {
        if (UU) return this.downAtMs = yU, null;
        if (null === this.downAtMs) return null;
        const RU = yU - this.downAtMs >= qU;
        return oU ? RU ? (this.downAtMs = null, "hold") : null : (this.downAtMs = null, RU ? "hold" : "tap")
      }
      release() {
        this.downAtMs = null
      }
    }
  },
  9962: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => TU,
      e: () => hU,
      g: () => kU,
      i: () => FU,
      m: () => KU
    });
    var qU = yU(38),
      RU = yU(9925),
      DU = yU(9902);
    const VU = (() => {
        try {
          return yU(9964)
        } catch {
          return null
        }
      })(),
      kU = [...DU.$, "LeftStick", "RightStick"],
      MU = new Map,
      ZU = {
        xbox: "xbox",
        playstation: "playstation",
        nintendo: "nintendo",
        steamdeck: "steamdeck",
        generic: "xbox"
      },
      nU = (new Set(Object.values(ZU)), {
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
      TU = (UU, oU) => {
        var yU, qU;
        return null !== (yU = null === (qU = nU[ZU[UU]]) || void 0 === qU ? void 0 : qU[oU]) && void 0 !== yU ? yU : 1
      },
      hU = (UU, oU) => {
        const yU = `./${ZU[UU]}/${oU}.svg`;
        let qU = MU.get(yU);
        return void 0 === qU && (qU = VU ? VU(yU) : "", MU.set(yU, qU)), qU
      },
      PU = new Set,
      pU = [],
      mU = UU => {
        if (!PU.has(UU)) {
          PU.add(UU);
          for (const oU of kU) {
            const yU = hU(UU, oU);
            if (yU) {
              const UU = new Image;
              UU.crossOrigin = "anonymous", UU.src = yU, pU.push(UU)
            }
          }
        }
      },
      CU = "controllerGlyphFamily";
    let wU = null;
    const KU = UU => {
        UU !== wU && (wU = UU, qU.k.setItem(CU, UU), mU(UU))
      },
      FU = () => {
        const UU = qU.k.getItem(CU);
        (0, RU.e)(UU) && UU !== wU && (wU = UU, mU(UU))
      }
  },
  10598: (UU, oU, yU) => {
    yU.d(oU, {
      e: () => tU,
      h: () => gU
    });
    var qU = yU(68),
      RU = yU(28),
      DU = yU(1793),
      VU = yU(9915),
      kU = yU(9898),
      MU = yU(9940),
      ZU = yU(9923);
    const nU = {
        x: 0,
        y: 0,
        z: 0
      },
      TU = Math.PI / 180,
      hU = UU => Math.hypot(UU.x, UU.y, UU.z),
      PU = (UU, oU) => ({
        x: UU.x * oU,
        y: UU.y * oU,
        z: UU.z * oU
      }),
      pU = (UU, oU) => ({
        x: UU.x + oU.x,
        y: UU.y + oU.y,
        z: UU.z + oU.z
      }),
      mU = (UU, oU) => ({
        x: UU.x - oU.x,
        y: UU.y - oU.y,
        z: UU.z - oU.z
      }),
      CU = UU => {
        const oU = hU(UU);
        return 0 === oU ? nU : PU(UU, 1 / oU)
      },
      wU = UU => ({
        min: {
          ...UU
        },
        max: {
          ...UU
        }
      }),
      KU = (UU, oU) => ({
        min: {
          x: Math.min(UU.min.x, oU.x),
          y: Math.min(UU.min.y, oU.y),
          z: Math.min(UU.min.z, oU.z)
        },
        max: {
          x: Math.max(UU.max.x, oU.x),
          y: Math.max(UU.max.y, oU.y),
          z: Math.max(UU.max.z, oU.z)
        }
      }),
      FU = (UU, oU) => UU.max.x - UU.min.x <= oU && UU.max.y - UU.min.y <= oU && UU.max.z - UU.min.z <= oU;
    class eU {
      constructor() {
        this.bias = nU, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = nU, this.windowSec = 0
      }
      update(UU) {
        const oU = this.gyroRange ? KU(this.gyroRange, UU.gyro) : wU(UU.gyro),
          yU = UU.accel ? this.accelRange ? KU(this.accelRange, UU.accel) : wU(UU.accel) : null;
        if (!FU(oU, 1) || yU && !FU(yU, .01)) return void this.restartWindow(UU);
        if (this.gyroRange = oU, this.accelRange = yU, this.sum = pU(this.sum, PU(UU.gyro, UU.dtSec)), this.windowSec += UU.dtSec, this.windowSec < 1) return;
        const qU = PU(this.sum, 1 / this.windowSec);
        if (hU(qU) > 5) return;
        const RU = mU(qU, this.bias);
        let DU = 0;
        !this.calibrated || this.windowSec >= 3 ? DU = 1 : hU(RU) <= 1 && (DU = Math.min(1, UU.dtSec / 1)), this.bias = pU(this.bias, PU(RU, DU)), this.calibrated = this.calibrated || DU > 0
      }
      correct(UU) {
        return mU(UU, this.bias)
      }
      getBias() {
        return this.bias
      }
      isCalibrated() {
        return this.calibrated
      }
      reset() {
        this.bias = nU, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = nU, this.windowSec = 0
      }
      restartWindow(UU) {
        this.gyroRange = wU(UU.gyro), this.accelRange = UU.accel ? wU(UU.accel) : null, this.sum = nU, this.windowSec = 0
      }
    }
    class lU {
      constructor() {
        this.down = null
      }
      update(UU, oU, yU) {
        const qU = CU(PU(oU, -1));
        if (!this.down) return this.down = qU, qU;
        const RU = PU(UU, TU * yU),
          DU = this.down,
          VU = {
            x: DU.x - (RU.y * DU.z - RU.z * DU.y),
            y: DU.y - (RU.z * DU.x - RU.x * DU.z),
            z: DU.z - (RU.x * DU.y - RU.y * DU.x)
          },
          kU = 0 === hU(qU) ? 0 : Math.min(1, yU / .25);
        var MU, ZU;
        return this.down = CU((ZU = kU, pU(MU = VU, PU(mU(qU, MU), ZU)))), this.down
      }
      reset() {
        this.down = null
      }
    }
    class sU {
      constructor() {
        this.entries = [], this.windowSec = 0
      }
      apply(UU, oU, yU) {
        const qU = Math.hypot(UU, oU),
          RU = Math.max(0, Math.min(1, (qU - 2) / 2)),
          DU = {
            yaw: UU * (1 - RU),
            pitch: oU * (1 - RU),
            dtSec: yU
          };
        for (this.entries.push(DU), this.windowSec += yU; this.entries.length > 1 && this.windowSec - this.entries[0].dtSec >= .125;) this.windowSec -= this.entries[0].dtSec, this.entries.shift();
        let VU = 0,
          kU = 0;
        for (const ZU of this.entries) VU += ZU.yaw * ZU.dtSec, kU += ZU.pitch * ZU.dtSec;
        const MU = this.windowSec > 0 ? {
          yaw: VU / this.windowSec,
          pitch: kU / this.windowSec
        } : {
          yaw: DU.yaw,
          pitch: DU.pitch
        };
        return {
          yaw: UU * RU + MU.yaw,
          pitch: oU * RU + MU.pitch
        }
      }
      reset() {
        this.entries = [], this.windowSec = 0
      }
    }
    class rU {
      constructor() {
        this.calibrator = new eU, this.gravity = new lU, this.smoother = new sU
      }
      process(UU, oU, yU) {
        const qU = Math.max(0, Math.min(.05, oU));
        this.calibrator.update({
          ...UU,
          dtSec: qU
        });
        const RU = this.calibrator.correct(UU.gyro);
        let DU = RU.y;
        "player" === yU && UU.accel && (DU = ((UU, oU) => {
          const yU = UU.y * oU.y + UU.z * oU.z;
          return -Math.sign(yU) * Math.min(1.41 * Math.abs(yU), Math.hypot(UU.y, UU.z))
        })(RU, this.gravity.update(RU, UU.accel, qU)));
        const VU = this.smoother.apply(DU, RU.x, qU),
          kU = ((UU, oU) => {
            const yU = Math.hypot(UU, oU);
            if (yU >= 1) return {
              yaw: UU,
              pitch: oU
            };
            const qU = yU / 1;
            return {
              yaw: UU * qU,
              pitch: oU * qU
            }
          })(VU.yaw, VU.pitch);
        return {
          yawDeg: kU.yaw * qU,
          pitchDeg: kU.pitch * qU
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
    const aU = (UU, oU) => {
      var yU, qU, RU;
      const DU = oU * TU,
        VU = null !== (yU = UU.beta) && void 0 !== yU ? yU : 0,
        kU = null !== (qU = UU.gamma) && void 0 !== qU ? qU : 0;
      return {
        x: VU * Math.cos(DU) - kU * Math.sin(DU),
        y: VU * Math.sin(DU) + kU * Math.cos(DU),
        z: null !== (RU = UU.alpha) && void 0 !== RU ? RU : 0
      }
    };
    var OU = yU(10603);
    class JU {
      constructor(UU, oU, yU) {
        this.hid = UU, this.sink = oU, this.onControllersChanged = yU, this.controllers = new Map, this.running = !1, this.openedCount = 0, this.opening = new Set, this.disconnectedWhileOpening = new Set, this.switchPacketCounter = 0, this.onConnect = UU => {
          this.openController(UU.device).catch((UU => {
            console.warn("Could not open motion controller", UU)
          }))
        }, this.onDisconnect = UU => {
          this.opening.has(UU.device) && this.disconnectedWhileOpening.add(UU.device);
          const oU = this.controllers.get(UU.device);
          oU && (this.forget(oU), this.onControllersChanged())
        }
      }
      async start() {
        if (this.running) return;
        this.running = !0, this.hid.addEventListener("connect", this.onConnect), this.hid.addEventListener("disconnect", this.onDisconnect);
        const UU = await this.hid.getDevices();
        for (const oU of UU) await this.openController(oU).catch((UU => {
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
          filters: OU.i
        });
        let oU = 0;
        for (const yU of UU) await this.openController(yU).catch((UU => {
          console.warn("Could not open motion controller", UU), oU++
        }));
        return oU
      }
      async hasGrantedController() {
        return (await this.hid.getDevices()).some((UU => null !== (0, OU.d)(UU.vendorId, UU.productId)))
      }
      getConnectedKinds() {
        return [...this.controllers.values()].map((UU => UU.kind))
      }
      forget(UU) {
        UU.device.removeEventListener("inputreport", UU.onReport), this.controllers.get(UU.device) === UU && this.controllers.delete(UU.device)
      }
      async openController(UU) {
        const oU = (0, OU.d)(UU.vendorId, UU.productId);
        if (!oU || !this.running || this.controllers.has(UU) || this.opening.has(UU)) return;
        this.opening.add(UU);
        let yU = !1;
        try {
          UU.opened || await UU.open()
        } finally {
          this.opening.delete(UU), yU = this.disconnectedWhileOpening.delete(UU)
        }
        if (yU) return void UU.close().catch((UU => {
          console.debug("Could not close an unplugged motion controller", UU)
        }));
        if (!this.running) return;
        const qU = {
          device: UU,
          kind: oU,
          lastClock: null,
          lastEventMs: null,
          lastReadingMs: -1 / 0,
          openedOrder: this.openedCount++,
          onReport: UU => {
            this.onReport(qU, UU)
          }
        };
        this.controllers.set(UU, qU), UU.addEventListener("inputreport", qU.onReport), this.onControllersChanged();
        try {
          await this.enableMotion(qU)
        } catch (RU) {
          console.warn(`Could not turn on motion for ${oU}`, RU), this.controllers.get(UU) === qU && (this.forget(qU), this.onControllersChanged())
        }
      }
      async enableMotion(UU) {
        let {
          device: oU,
          kind: yU
        } = UU;
        if ((0, OU.e)(yU))
          for (const qU of OU.A[yU]) await oU.receiveFeatureReport(qU).catch((UU => {
            console.debug(`Motion controller feature report ${qU} unavailable`, UU)
          }));
        else
          for (let qU = 0; qU < 2; qU++)
            for (const {
                subcommand: UU,
                args: yU
              }
              of OU.B) await oU.sendReport(OU.F, (0, OU.c)(this.switchPacketCounter++, UU, yU)), await new Promise((UU => {
              setTimeout(UU, 60)
            }))
      }
      onReport(UU, oU) {
        const yU = (0, OU.t)(UU.kind, oU.reportId, oU.data, UU.device.productId);
        if (!yU) return;
        const qU = null === UU.lastEventMs ? 0 : (oU.timeStamp - UU.lastEventMs) / 1e3;
        UU.lastEventMs = oU.timeStamp;
        let RU = yU.dtSec;
        if (null !== RU && qU > 0 && (RU = Math.max(.001, Math.min(.017, qU / yU.readings.length))), null === RU && null !== yU.sensorClock && (0, OU.e)(UU.kind)) {
          const oU = (0, OU.w)(UU.kind, UU.lastClock, yU.sensorClock);
          UU.lastClock = yU.sensorClock, RU = 0 === oU ? null : oU
        }
        if (UU.lastReadingMs = oU.timeStamp, this.isPreferred(UU, oU.timeStamp))
          for (const VU of yU.readings) {
            var DU;
            this.sink(VU, null !== (DU = RU) && void 0 !== DU ? DU : qU, `hid${UU.openedOrder}`)
          }
      }
      isPreferred(UU, oU) {
        const yU = UU => 1e6 * OU.p[UU.kind] + UU.openedOrder;
        for (const qU of this.controllers.values())
          if (qU !== UU && oU - qU.lastReadingMs < 500 && yU(qU) < yU(UU)) return !1;
        return !0
      }
    }
    var GU = yU(99);
    const YU = () => DeviceMotionEvent,
      QU = () => "undefined" !== typeof window && "undefined" !== typeof DeviceMotionEvent && window.isSecureContext && (0, GU.isMobile)(),
      AU = () => {
        var UU;
        const oU = null === (UU = window.screen.orientation) || void 0 === UU ? void 0 : UU.angle;
        return "number" === typeof oU ? oU : "number" === typeof window.orientation ? window.orientation : 0
      };
    class HU {
      constructor(UU, oU) {
        this.sink = UU, this.onStateChanged = oU, this.state = "off", this.lastEventMs = null, this.noSensorTimer = null, this.wanted = !1, this.permissionRequest = null, this.granted = !1, this.onGesture = () => {
          this.requestPermission().catch((UU => {
            console.warn("Could not enable the motion sensor", UU)
          }))
        }, this.onMotion = UU => {
          const oU = UU.rotationRate;
          if (!oU || null === oU.alpha && null === oU.beta && null === oU.gamma) return;
          const yU = null === this.lastEventMs ? 0 : (UU.timeStamp - this.lastEventMs) / 1e3;
          this.lastEventMs = UU.timeStamp, this.clearNoSensorTimer(), this.setState("on"), this.sink({
            gyro: aU(oU, AU()),
            accel: null
          }, yU, "phone")
        }
      }
      getState() {
        return this.state
      }
      start() {
        if (this.wanted = !0, "off" === this.state) return "function" !== typeof YU().requestPermission || this.granted ? void this.listen() : (this.setState("needsPermission"), void this.armGestureRequest())
      }
      requestPermission() {
        return this.permissionRequest || (this.permissionRequest = this.askPermission().finally((() => {
          this.permissionRequest = null
        }))), this.permissionRequest
      }
      async askPermission() {
        const UU = YU().requestPermission;
        if (!this.wanted) return;
        if ("function" !== typeof UU) return void this.listen();
        let oU;
        this.disarmGestureRequest();
        try {
          oU = await UU.call(DeviceMotionEvent)
        } catch (yU) {
          throw this.wanted && "needsPermission" === this.state && this.armGestureRequest(), yU
        }
        this.wanted && ("granted" === oU ? (this.granted = !0, this.listen()) : this.setState("denied"))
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
    const bU = "controllerGyroStatusChanged",
      xU = {
        zB: 0,
        kS: 0
      },
      NU = UU => {
        var oU, yU;
        return "undefined" === typeof document || (null === (oU = null === (yU = document.featurePolicy) || void 0 === yU ? void 0 : yU.allowsFeature(UU)) || void 0 === oU || oU)
      };
    class zU {
      constructor() {
        this.processor = new rU, this.hid = void 0, this.hidBlocked = void 0, this.phone = void 0, this.phoneBlocked = void 0, this.source = null, this.pendingYawDeg = 0, this.pendingPitchDeg = 0, this.lastDrainMs = -1 / 0, this.lastHidReadingMs = -1 / 0, this.running = !1, this.phoneRunning = !1, this.syncWithSettings = UU => {
          const oU = UU.gyroAiming && kU.e.hasConnectedPad();
          var yU, qU;
          oU !== this.phoneRunning && (this.phoneRunning = oU, oU ? null === (yU = this.phone) || void 0 === yU || yU.start() : null === (qU = this.phone) || void 0 === qU || qU.stop());
          if (UU.gyroAiming !== this.running) {
            var RU, DU;
            if (this.running = UU.gyroAiming, this.running) null === (RU = this.hid) || void 0 === RU || RU.start().catch((UU => {
              console.warn("Could not open motion controllers", UU)
            }));
            else null === (DU = this.hid) || void 0 === DU || DU.stop(), this.processor.reset(), this.source = null, this.discardPending();
            this.publishStatus()
          }
        }, this.publishStatus = () => {
          RU.m.MT(bU, this.getStatus())
        };
        const UU = (() => {
            var UU;
            return "undefined" !== typeof navigator && window.isSecureContext && null !== (UU = navigator.hid) && void 0 !== UU ? UU : null
          })(),
          oU = NU("hid");
        this.hidBlocked = null !== UU && !oU, this.hid = UU && oU ? new JU(UU, ((UU, oU, yU) => {
          this.lastHidReadingMs = performance.now(), this.feed(UU, oU, "player", yU)
        }), this.publishStatus) : null;
        const yU = NU("accelerometer") && NU("gyroscope");
        this.phoneBlocked = QU() && !yU, this.phone = QU() && yU ? new HU(((UU, oU, yU) => {
          performance.now() - this.lastHidReadingMs >= 500 && this.feed(UU, oU, "local", yU)
        }), this.publishStatus) : null, RU.m.subscribe(ZU.g, this.syncWithSettings), kU.e.onConnectedPadsChanged((() => {
          this.syncWithSettings((0, ZU.k)()), this.publishStatus()
        })), this.syncWithSettings((0, ZU.k)())
      }
      isSupported() {
        return null !== this.hid || null !== this.phone
      }
      getStatus() {
        var UU, oU, yU, qU;
        return {
          hidSupported: null !== this.hid,
          hidBlocked: this.hidBlocked,
          phoneSupported: null !== this.phone,
          phoneBlocked: this.phoneBlocked,
          controllers: null !== (UU = null === (oU = this.hid) || void 0 === oU ? void 0 : oU.getConnectedKinds()) && void 0 !== UU ? UU : [],
          phoneMotion: null !== (yU = null === (qU = this.phone) || void 0 === qU ? void 0 : qU.getState()) && void 0 !== yU ? yU : "off",
          padConnected: kU.e.hasConnectedPad()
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
        const oU = {
          yawDeg: this.pendingYawDeg,
          pitchDeg: this.pendingPitchDeg
        };
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0;
        const yU = (0, ZU.k)();
        return yU.gyroAiming && (UU => {
          let {
            activation: oU,
            isHeld: yU,
            useButton: qU,
            gyroButton: RU
          } = UU;
          return "always" === oU || yU("aiming" === oU ? qU : RU)
        })({
          activation: yU.gyroActivation,
          isHeld: UU => MU.d.isButtonHeld(UU),
          useButton: (0, VU.k)("use"),
          gyroButton: yU.gyroButton
        }) ? ((UU, oU) => ({
          zB: -UU.yawDeg * oU * TU,
          kS: -UU.pitchDeg * oU * TU
        }))(oU, yU.gyroSensitivity) : xU
      }
      discardPending() {
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0
      }
      injectMotion(UU, oU) {
        this.feed(UU, oU, "local", "injected")
      }
      getCalibration() {
        return this.processor.getCalibration()
      }
      feed(UU, oU, yU, qU) {
        this.source !== qU && (this.processor.reset(), this.source = qU);
        const RU = this.processor.process(UU, oU, yU);
        this.pendingYawDeg += RU.yawDeg, this.pendingPitchDeg += RU.pitchDeg
      }
    }
    let vU = null;
    const tU = () => (vU || (vU = new zU), vU),
      gU = () => {
        const [UU, oU] = (0, qU.useState)((() => tU().getStatus()));
        return (0, DU.i)(bU, oU), (0, qU.useEffect)((() => {
          oU(tU().getStatus())
        }), []), UU
      }
  },
  10603: (UU, oU, yU) => {
    yU.d(oU, {
      A: () => rU,
      B: () => sU,
      F: () => FU,
      c: () => lU,
      d: () => MU,
      e: () => qU,
      i: () => kU,
      m: () => ZU,
      p: () => nU,
      t: () => KU,
      w: () => CU
    });
    const qU = UU => "dualShock4" === UU || "dualSense" === UU,
      RU = 1356,
      DU = 1406,
      VU = [{
        vendorId: RU,
        productId: 1476,
        kind: "dualShock4"
      }, {
        vendorId: RU,
        productId: 2508,
        kind: "dualShock4"
      }, {
        vendorId: RU,
        productId: 2976,
        kind: "dualShock4"
      }, {
        vendorId: RU,
        productId: 3302,
        kind: "dualSense"
      }, {
        vendorId: RU,
        productId: 3570,
        kind: "dualSense"
      }, {
        vendorId: DU,
        productId: 8201,
        kind: "switchPro"
      }, {
        vendorId: DU,
        productId: 8198,
        kind: "joyConLeft"
      }, {
        vendorId: DU,
        productId: 8199,
        kind: "joyConRight"
      }],
      kU = VU.map((UU => {
        let {
          vendorId: oU,
          productId: yU
        } = UU;
        return {
          vendorId: oU,
          productId: yU
        }
      })),
      MU = (UU, oU) => {
        var yU, qU;
        return null !== (yU = null === (qU = VU.find((yU => yU.vendorId === UU && yU.productId === oU))) || void 0 === qU ? void 0 : qU.kind) && void 0 !== yU ? yU : null
      },
      ZU = {
        dualShock4: "DualShock 4",
        dualSense: "DualSense",
        switchPro: "Switch Pro Controller",
        joyConLeft: "Joy-Con (L)",
        joyConRight: "Joy-Con (R)"
      },
      nU = {
        dualSense: 0,
        dualShock4: 0,
        switchPro: 0,
        joyConRight: 1,
        joyConLeft: 2
      },
      TU = 2e3 / 32767,
      hU = 1 / 8192,
      PU = 936 / 13371,
      pU = (UU, oU, yU) => ({
        x: UU.getInt16(oU, !0) * yU,
        y: UU.getInt16(oU + 2, !0) * yU,
        z: UU.getInt16(oU + 4, !0) * yU
      }),
      mU = UU => 0 === UU.x && 0 === UU.y && 0 === UU.z,
      CU = (UU, oU, yU) => null === oU ? null : "dualShock4" === UU ? 16 * (yU - oU & 65535) / 3 / 1e6 : (yU - oU >>> 0) / 3 / 1e6,
      wU = (UU, oU) => "joyConRight" === oU ? {
        x: UU.y,
        y: -UU.z,
        z: -UU.x
      } : {
        x: -UU.y,
        y: UU.z,
        z: -UU.x
      },
      KU = (UU, oU, yU, RU) => qU(UU) ? ((UU, oU, yU, qU) => {
        const RU = ((UU, oU, yU) => "dualShock4" === UU ? 1 === oU && yU >= 63 ? 0 : 17 === oU && yU >= 65 ? 2 : null : 1 === oU && yU >= 62 ? 0 : 49 === oU && yU >= 63 ? 1 : null)(UU, oU, yU.byteLength);
        if (null === RU) return null;
        if (2976 === qU && 1 === oU && 0 !== (4 & yU.getUint8(30))) return null;
        const DU = RU + ("dualShock4" === UU ? 12 : 15),
          VU = pU(yU, DU, TU),
          kU = pU(yU, DU + 6, hU);
        return mU(VU) && mU(kU) ? null : {
          readings: [{
            gyro: VU,
            accel: kU
          }],
          dtSec: null,
          sensorClock: "dualShock4" === UU ? yU.getUint16(RU + 9, !0) : yU.getUint32(RU + 27, !0)
        }
      })(UU, oU, yU, RU) : ((UU, oU, yU) => {
        if (48 !== oU && 49 !== oU || yU.byteLength < 48) return null;
        const qU = [];
        for (let RU = 0; RU < 3; RU++) {
          const oU = pU(yU, 12 + 12 * RU, 244e-6),
            DU = pU(yU, 18 + 12 * RU, PU);
          if (mU(DU) && mU(oU)) return null;
          qU.push({
            gyro: wU(DU, UU),
            accel: wU(oU, UU)
          })
        }
        return {
          readings: qU,
          dtSec: .005,
          sensorClock: null
        }
      })(UU, oU, yU),
      FU = 1,
      eU = [0, 1, 64, 64, 0, 1, 64, 64],
      lU = (UU, oU, yU) => new Uint8Array([15 & UU, ...eU, oU, ...yU]),
      sU = [{
        subcommand: 64,
        args: [1]
      }, {
        subcommand: 3,
        args: [48]
      }],
      rU = {
        dualShock4: [2, 5],
        dualSense: [5]
      }
  },
  9949: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => zU,
      c: () => jU,
      f: () => sU,
      i: () => PU.n,
      l: () => gU,
      n: () => tU,
      q: () => rU,
      r: () => LU,
      t: () => PU.v,
      w: () => PU.y,
      y: () => SU,
      C: () => PU.B,
      F: () => HU
    });
    var qU = yU(68),
      RU = yU(21),
      DU = yU(28),
      VU = yU(1793),
      kU = yU(1560),
      MU = yU(9923),
      ZU = yU(9958),
      nU = yU(9907),
      TU = yU(9898),
      hU = yU(9962),
      PU = yU(1744),
      pU = yU(9902),
      mU = yU(10413),
      CU = yU(5689),
      wU = yU(123);
    class KU {
      constructor(UU) {
        this.deps = UU, this.pads = new Map
      }
      observe(UU, oU, yU) {
        if (!this.deps.touchOnly) return;
        const qU = this.pads.get(oU.id);
        "proven" !== qU && yU ? (this.pads.set(oU.id, "proven"), void 0 !== qU && this.deps.onReleased(oU, UU, UU.timestampMs - qU)) : void 0 === qU && (this.pads.set(oU.id, UU.timestampMs), this.deps.onHeld(oU, UU)), this.deps.setMayHide("proven" === this.pads.get(oU.id))
      }
    }
    const FU = UU => UU.values.flatMap(((UU, oU) => UU >= pU.S ? [String(oU)] : [])).join(",") || "none",
      eU = (UU, oU, qU, RU, DU) => {
        const VU = (0, PU.i)(),
          kU = document.visibilityState,
          MU = document.hasFocus(),
          ZU = "AZ" === UU ? "touch HUD pad held" : "touch HUD pad released";
        Promise.all([Promise.resolve().then((() => yU(4608))), Promise.resolve().then((() => yU(1573))), Promise.resolve().then((() => yU(142)))]).then((yU => {
          let [{
            logControllerHudHoldToGtag: nU
          }, {
            logClientLineFromEveryPage: TU
          }, {
            siteUsed: hU
          }] = yU;
          nU(UU, oU.family, null === DU ? void 0 : Math.round(DU / 1e3)), TU(ZU, lU(oU, qU, RU, DU, VU, kU, MU, hU))
        }), (() => {}))
      },
      lU = (UU, oU, yU, qU, RU, DU, VU, kU) => {
        var MU;
        const ZU = {
          pad_id: UU.id.slice(0, 120),
          pad_family: UU.family,
          pad_mapping: null !== (MU = null === yU || void 0 === yU ? void 0 : yU.mapping) && void 0 !== MU ? MU : "unread",
          pad_axes: yU ? String(yU.axes.length) : "unread",
          pad_buttons: yU ? String(yU.buttons.length) : "unread",
          pressed: FU(oU),
          ms_since_touch: null === RU ? "none" : String(Math.round(oU.timestampMs - RU)),
          visibility: DU,
          focused: String(VU),
          site: kU
        };
        return null !== qU && (ZU.held_ms = String(Math.round(qU))), ZU
      };
    const sU = UU => !UU.repeat && !(0, mU.b)(UU.key),
      rU = "PadHidesCursor";
    let aU = !1;
    const OU = UU => {
        UU !== aU && (aU = UU, document.documentElement.classList.toggle(rU, UU))
      },
      JU = new class {
        constructor() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
        observe(UU) {
          let oU = !1,
            yU = !1;
          UU.values.forEach(((UU, qU) => {
            const RU = UU >= (this.buttonsDown[qU] ? pU.V : pU.S);
            RU && !this.buttonsDown[qU] && (oU = !0, yU = !0), this.buttonsDown[qU] = RU
          }));
          return [UU.leftStick, UU.rightStick].forEach(((UU, qU) => {
            const RU = this.stickAnchors[qU];
            Math.hypot(UU.x, UU.y) < (RU ? pU.V : .3) ? this.stickAnchors[qU] = null : (!RU || Math.hypot(UU.x - RU.x, UU.y - RU.y) >= .3) && (this.stickAnchors[qU] = {
              x: UU.x,
              y: UU.y
            }, oU = !0, yU ||= !RU)
          })), oU && (this.lastActivityMs = UU.timestampMs), this.onlyMovedOn = oU && !yU, oU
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
      GU = (YU = () => TU.e.getActiveGamepad(), new KU({
        touchOnly: "touchOnly" === (0, wU.d)(),
        setMayHide: PU.w,
        onHeld: (UU, oU) => {
          eU("AZ", UU, oU, YU(), null)
        },
        onReleased: (UU, oU, yU) => {
          eU("released", UU, oU, YU(), yU)
        }
      }));
    var YU;
    let QU = null,
      AU = !1;
    const HU = () => AU;
    let bU = null,
      xU = !1,
      NU = null;
    const zU = () => NU;
    let vU = !1;
    const tU = (UU, oU) => {
        if (!JU.observe(UU)) return !1;
        if (GU.observe(UU, oU, JU.isStickOffRest()), vU && JU.wasOnlyMoveOn() && !(0, PU.n)()) return !1;
        vU = !1, AU = !1;
        const yU = !(0, PU.n)();
        return yU && (QU = UU, NU = !aU && xU && bU ? {
          ...bU
        } : null), xU = !1, (0, PU.v)("gamepad"), OU(!0), (0, hU.m)((0, MU.o)()), yU
      },
      gU = UU => !(0, PU.n)() || UU === QU,
      LU = () => {
        JU.reset()
      },
      IU = () => {
        const UU = RU.e.get("activeInputDevice"),
          oU = "gamepad" === UU ? TU.e.getActivePad() : null;
        return {
          device: UU,
          inGame: (0, kU.v)(),
          padMovesMouse: null !== oU && (0, nU.e)(oU.id)
        }
      },
      BU = UU => {
        document.pointerLockElement ? bU = null : (bU ??= {
          x: 0,
          y: 0
        }, bU.x = UU.clientX, bU.y = UU.clientY)
      },
      jU = () => {
        const UU = new CU.c,
          oU = oU => {
            UU.reset(), vU = !1, (0, PU.v)(oU)
          },
          yU = UU => {
            if (UU.isTrusted) {
              if (UU instanceof KeyboardEvent) {
                if ((0, PU.u)(UU), !sU(UU)) return;
                AU = !0
              }
              if (UU instanceof PointerEvent && "touch" === UU.pointerType) return bU = null, void oU("touch");
              UU instanceof PointerEvent && (BU(UU), xU = !0), ("pointerdown" !== UU.type || (UU => {
                let {
                  device: oU,
                  inGame: yU,
                  padMovesMouse: qU
                } = UU;
                return !("gamepad" === oU && qU && yU)
              })(IU())) && oU("keyboardMouse")
            }
          },
          qU = UU => {
            UU.isTrusted && (bU = null, oU("touch"))
          },
          VU = UU => {
            UU.isTrusted && "touch" !== UU.pointerType && !UU.relatedTarget && (bU = null)
          },
          kU = yU => {
            if (!yU.isTrusted || "touch" === yU.pointerType) return;
            BU(yU);
            const qU = yU.movementX || 0,
              DU = yU.movementY || 0;
            if (0 === qU && 0 === DU) return;
            if (xU = !0, OU(!1), "keyboardMouse" === RU.e.get("activeInputDevice")) return;
            const VU = JU.isHolding(yU.timeStamp),
              kU = IU(),
              MU = (UU => {
                let {
                  device: oU,
                  inGame: yU,
                  padMovesMouse: qU,
                  padHolding: RU
                } = UU;
                return ("gamepad" !== oU || !qU) && "keyboardMouse" !== oU && (yU || !RU)
              })({
                ...kU,
                inGame: kU.inGame && (0, ZU.c)(),
                padHolding: VU
              });
            MU && UU.add(qU, DU, yU.timeStamp) && (oU("keyboardMouse"), vU = JU.isStickOffRest())
          },
          MU = UU => {
            OU("gamepad" === UU)
          },
          nU = {
            capture: !0,
            passive: !0
          };
        window.addEventListener("keydown", yU, nU), window.addEventListener("pointerdown", yU, nU), window.addEventListener("wheel", yU, nU), window.addEventListener("touchstart", qU, nU), window.addEventListener("pointermove", kU, nU), window.addEventListener("pointerout", VU, nU);
        const TU = DU.m.subscribe("appManagerUpdated|activeInputDevice", MU);
        return MU(RU.e.get("activeInputDevice")), () => {
          window.removeEventListener("keydown", yU, nU), window.removeEventListener("pointerdown", yU, nU), window.removeEventListener("wheel", yU, nU), window.removeEventListener("touchstart", qU, nU), window.removeEventListener("pointermove", kU, nU), window.removeEventListener("pointerout", VU, nU), bU = null, DU.m.unsubscribe(TU), OU(!1)
        }
      },
      SU = () => {
        const [UU, oU] = (0, qU.useState)(MU.o);
        return (0, VU.i)(MU.d, (() => {
          oU((0, MU.o)())
        })), (0, VU.i)(TU.c, (() => {
          oU((0, MU.o)())
        })), UU
      }
  },
  9925: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => qU,
      e: () => RU
    });
    const qU = ["xbox", "playstation", "nintendo", "steamdeck", "generic"],
      RU = UU => qU.includes(UU)
  },
  10449: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => VU,
      e: () => DU,
      i: () => MU,
      l: () => kU
    });
    var qU = yU(1793),
      RU = yU(1760);
    const DU = "controllerInventoryCursorChanged",
      VU = {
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
      kU = () => {
        var UU, oU;
        return (0, qU.l)(DU, null !== (UU = null === (oU = (0, RU.g)()) || void 0 === oU ? void 0 : oU.getInventoryCursorState()) && void 0 !== UU ? UU : VU)
      },
      MU = () => {
        var UU, oU;
        return null !== (UU = null === (oU = (0, RU.g)()) || void 0 === oU ? void 0 : oU.isPadSteppingSlots()) && void 0 !== UU && UU
      }
  },
  10446: (UU, oU, yU) => {
    yU.d(oU, {
      e: () => hU,
      i: () => kU,
      m: () => MU,
      n: () => VU,
      p: () => DU,
      s: () => nU,
      w: () => TU
    });
    let qU = null;
    const RU = new Set,
      DU = UU => (qU = UU, () => {
        if (qU === UU) {
          qU = null;
          for (const UU of RU) UU()
        }
      }),
      VU = UU => (RU.add(UU), () => {
        RU.delete(UU)
      }),
      kU = () => qU,
      MU = () => null !== qU;
    let ZU = null;
    const nU = UU => {
        ZU = UU
      },
      TU = () => {
        const UU = ZU;
        return ZU = null, UU
      },
      hU = (UU, oU) => {
        var yU, qU;
        return null !== (yU = null !== (qU = UU.find((UU => UU.element === oU))) && void 0 !== qU ? qU : UU.find((UU => UU.element.contains(oU)))) && void 0 !== yU ? yU : null
      }
  },
  10451: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => DU,
      h: () => VU
    });
    var qU = yU(68);
    const RU = new WeakMap,
      DU = UU => {
        var oU, yU;
        return null !== (oU = null === (yU = RU.get(UU)) || void 0 === yU ? void 0 : yU.current) && void 0 !== oU ? oU : null
      },
      VU = (UU, oU) => {
        const yU = (0, qU.useRef)(oU);
        yU.current = oU;
        const DU = (0, qU.useRef)(null);
        (0, qU.useEffect)((() => {
          const oU = UU.current,
            qU = DU.current;
          oU !== qU && (qU && RU.get(qU) === yU && RU.delete(qU), DU.current = oU, oU && RU.set(oU, yU))
        })), (0, qU.useEffect)((() => () => {
          const UU = DU.current;
          UU && RU.get(UU) === yU && RU.delete(UU), DU.current = null
        }), [])
      }
  },
  10575: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => kU,
      f: () => ZU,
      i: () => TU,
      k: () => nU,
      n: () => MU,
      o: () => PU
    });
    var qU = yU(28),
      RU = yU(2431),
      DU = yU(1760),
      VU = yU(1744);
    const kU = UU => {
        var oU, yU;
        return (0, VU.n)() && null !== (oU = null === (yU = (0, DU.g)()) || void 0 === yU ? void 0 : yU.getGlyphForNoaAction(UU)) && void 0 !== oU ? oU : null
      },
      MU = "controllerGlyph:",
      ZU = UU => {
        var oU, yU;
        return null !== (oU = null === (yU = (0, DU.g)()) || void 0 === yU ? void 0 : yU.getPadGlyphIconName(UU)) && void 0 !== oU ? oU : `${MU}xbox/${UU}`
      },
      nU = UU => UU.startsWith(MU),
      TU = UU => {
        var oU, yU;
        return nU(UU) && null !== (oU = null === (yU = (0, DU.g)()) || void 0 === yU ? void 0 : yU.getPadGlyphIconUrl(UU)) && void 0 !== oU ? oU : null
      },
      hU = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", VU.e, RU.f, RU.e],
      PU = UU => {
        const oU = hU.map((oU => qU.m.subscribe(oU, UU)));
        return () => {
          for (const UU of oU) qU.m.unsubscribe(UU)
        }
      }
  },
  9958: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => ZU,
      c: () => nU,
      f: () => MU,
      h: () => kU
    });
    var qU = yU(21),
      RU = yU(1980),
      DU = yU(2107);
    const VU = new Map,
      kU = (UU, oU) => (VU.has(UU) && console.warn(`Gameplay blocker "${UU}" registered twice; the newer one replaces it.`), VU.set(UU, oU), () => {
        VU.get(UU) === oU && VU.delete(UU)
      }),
      MU = () => (0, DU.b)(document.activeElement),
      ZU = function() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const [oU, yU] of VU)
          if (!UU.includes(oU) && yU()) return oU;
        return null
      },
      nU = function() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return "inGame" === qU.e.get("gameState") && (!(0, RU.j)() && (!MU() && null === ZU(UU)))
      }
  },
  9902: (UU, oU, yU) => {
    yU.d(oU, {
      $: () => qU,
      C: () => QU,
      F: () => eU,
      J: () => wU,
      N: () => CU,
      R: () => ZU,
      S: () => hU,
      V: () => PU,
      Y: () => RU,
      b: () => HU,
      c: () => YU,
      db: () => sU,
      f: () => nU,
      fb: () => GU,
      h: () => MU,
      jb: () => AU,
      l: () => kU,
      lb: () => lU,
      n: () => aU,
      p: () => KU,
      t: () => rU,
      w: () => DU,
      x: () => TU,
      z: () => FU
    });
    const qU = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "View", "Menu", "LS", "RS", "Up", "Down", "Left", "Right", "Home"],
      RU = qU.length,
      DU = function() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return {
          values: new Array(RU).fill(0),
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
      VU = Object.fromEntries(qU.map(((UU, oU) => [UU, oU]))),
      kU = UU => VU[UU],
      MU = function(UU, oU) {
        let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .95;
        const qU = Math.hypot(UU.x, UU.y);
        if (qU <= oU) return {
          x: 0,
          y: 0
        };
        const RU = Math.min(1, (qU - oU) / Math.max(1e-4, yU - oU));
        return {
          x: UU.x / qU * RU,
          y: UU.y / qU * RU
        }
      },
      ZU = ["exponential", "linear", "boost"],
      nU = (UU, oU) => {
        const yU = Math.hypot(UU.x, UU.y);
        if (0 === yU) return {
          x: 0,
          y: 0
        };
        const qU = ((UU, oU) => {
          const yU = Math.max(0, Math.min(1, UU));
          return "linear" === oU ? yU : yU * yU
        })(yU, oU);
        return {
          x: UU.x / yU * qU,
          y: UU.y / yU * qU
        }
      },
      TU = .5,
      hU = .3,
      PU = .2,
      pU = kU("LT"),
      mU = kU("RT"),
      CU = UU => UU === pU || UU === mU,
      wU = (UU, oU) => {
        const yU = kU(oU);
        return CU(yU) ? UU[yU] > .35 : UU[yU] >= TU
      },
      KU = (UU, oU) => UU.map(((UU, yU) => CU(yU) ? oU[yU] ? UU > .35 : UU >= .55 : UU >= TU)),
      FU = ["Up", "Down", "Left", "Right"],
      eU = UU => FU.includes(UU),
      lU = function(UU) {
        let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .5;
        return Math.hypot(UU.x, UU.y) < oU ? null : Math.abs(UU.x) > Math.abs(UU.y) ? UU.x > 0 ? "Right" : "Left" : UU.y > 0 ? "Down" : "Up"
      },
      sU = {
        initialDelayMs: 350,
        intervalMs: 120
      },
      rU = {
        initialDelayMs: 350,
        intervalMs: 150
      },
      aU = ["default", "slow", "off"],
      OU = 800,
      JU = 250,
      GU = (UU, oU) => "off" === oU ? null : "slow" === oU ? {
        initialDelayMs: Math.max(UU.initialDelayMs, OU),
        intervalMs: Math.max(UU.intervalMs, JU)
      } : UU;
    class YU {
      constructor(UU) {
        this.readTiming = UU, this.AZ = !1, this.timing = null, this.nextFireMs = 0
      }
      update(UU, oU) {
        return UU ? this.AZ ? !!(this.timing && oU >= this.nextFireMs) && (this.nextFireMs = oU + this.timing.intervalMs, !0) : (this.AZ = !0, this.timing = this.readTiming(), this.nextFireMs = oU + (null !== (yU = null === (qU = this.timing) || void 0 === qU ? void 0 : qU.initialDelayMs) && void 0 !== yU ? yU : 0), !0) : (this.AZ = !1, !1);
        var yU, qU
      }
      reset() {
        this.AZ = !1
      }
    }
    const QU = {
        initialDelayMs: 350,
        intervalMs: 80
      },
      AU = {
        initialDelayMs: 400,
        intervalMs: 90
      };
    class HU {
      constructor(UU) {
        this.timer = UU, this.direction = null
      }
      update(UU, oU) {
        return UU !== this.direction && (this.timer.reset(), this.direction = UU), this.timer.update(null !== UU, oU) ? UU : null
      }
      reset() {
        this.timer.reset(), this.direction = null
      }
    }
  },
  10459: (UU, oU, yU) => {
    yU.d(oU, {
      e: () => RU,
      i: () => DU
    });
    let qU = -1 / 0;
    const RU = () => {
        qU = performance.now()
      },
      DU = UU => performance.now() - qU < UU
  },
  10419: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => VU,
      d: () => DU
    });
    var qU = yU(9923),
      RU = yU(9902);
    const DU = UU => (0, RU.fb)(UU, (0, qU.k)().buttonRepeat),
      VU = UU => new RU.c((() => DU(UU)))
  },
  9937: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => MU,
      f: () => DU,
      i: () => kU
    });
    var qU = yU(28),
      RU = yU(9923);
    const DU = (UU, oU) => "OpenShop" === UU ? "shop" === oU : "OpenLobbyLeaderboard" !== UU || "leaderboard" === oU;
    let VU = !1;
    const kU = UU => {
        UU !== VU && (VU = UU, qU.m.MT(RU.d, (0, RU.k)()))
      },
      MU = () => ((UU, oU) => "shop" === UU && oU ? "shop" : "leaderboard")((0, RU.k)().leaderboardButton, VU)
  },
  9929: (UU, oU, yU) => {
    yU.d(oU, {
      A: () => MU,
      Ab: () => aU,
      D: () => kU,
      H: () => lU,
      L: () => hU,
      O: () => PU,
      P: () => TU,
      T: () => eU,
      X: () => ZU,
      _: () => wU,
      b: () => xU,
      bb: () => JU,
      cb: () => FU,
      eb: () => mU,
      f: () => zU,
      h: () => GU,
      hb: () => CU,
      l: () => VU,
      lb: () => pU,
      p: () => OU,
      pb: () => KU,
      rb: () => AU,
      s: () => rU,
      u: () => HU,
      v: () => bU,
      vb: () => DU,
      w: () => nU,
      wb: () => sU,
      zb: () => NU
    });
    var qU = yU(9918),
      RU = yU(9902);
    const DU = {
        min: 25,
        max: 500,
        step: 5
      },
      VU = {
        min: 25,
        max: 100,
        step: 5
      },
      kU = {
        min: 0,
        max: .4,
        step: .01
      },
      MU = {
        min: 25,
        max: 300,
        step: 5
      },
      ZU = {
        min: .5,
        max: 6,
        step: .1
      },
      nU = (UU, oU) => {
        if (!Number.isFinite(UU)) return oU.min;
        const yU = oU.min + Math.round((UU - oU.min) / oU.step) * oU.step,
          qU = Math.min(oU.max, Math.max(oU.min, yU));
        return Math.round(1e3 * qU) / 1e3
      },
      TU = UU => `${Math.round(UU)}%`,
      hU = UU => TU(100 * UU),
      PU = UU => `${UU.toFixed(1)}\xd7`,
      pU = [{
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
      mU = [{
        value: "exponential",
        labelKey: "controller:settingsCurveExponential"
      }, {
        value: "linear",
        labelKey: "controller:settingsCurveLinear"
      }, {
        value: "boost",
        labelKey: "controller:settingsCurveBoost"
      }],
      CU = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "focus",
        labelKey: "controller:settingsMenuNavFocus"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      wU = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "slot",
        labelKey: "controller:settingsInventoryNavSlot"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      KU = [{
        value: "wheel",
        labelKey: "controller:settingsQuickChatWheel"
      }, {
        value: "off",
        labelKey: "controller:settingsQuickChatOff"
      }],
      FU = [{
        value: "shop",
        labelKey: "controller:settingsLeaderboardButtonShop"
      }, {
        value: "leaderboard",
        labelKey: "controller:settingsLeaderboardButtonLeaderboard"
      }],
      eU = [{
        value: "always",
        labelKey: "controller:settingsGyroAlways"
      }, {
        value: "aiming",
        labelKey: "controller:settingsGyroWhileAiming"
      }, {
        value: "button",
        labelKey: "controller:settingsGyroWhileButton"
      }],
      lU = [{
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
      rU = [{
        value: "default",
        labelKey: "controller:settingsButtonRepeatDefault"
      }, {
        value: "slow",
        labelKey: "controller:settingsButtonRepeatSlow"
      }, {
        value: "off",
        labelKey: "controller:settingsButtonRepeatOff"
      }],
      aU = [{
        value: "short",
        labelKey: "controller:settingsTapHoldShort"
      }, {
        value: "medium",
        labelKey: "controller:settingsTapHoldMedium"
      }, {
        value: "long",
        labelKey: "controller:settingsTapHoldLong"
      }],
      OU = [{
        value: "hold",
        labelKey: "controller:settingsAttackHold"
      }, {
        value: "toggle",
        labelKey: "controller:settingsAttackToggle"
      }],
      JU = {
        southpaw: "controller:settingsLayoutSouthpaw",
        triggersSwapped: "controller:settingsLayoutTriggersSwapped"
      },
      GU = {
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
      YU = {
        gameplay: "controller:settingsGroupGameplay",
        menu: "controller:settingsGroupMenus",
        inventory: "controller:settingsGroupInventory",
        keyboard: "controller:settingsGroupKeyboard"
      },
      QU = [{
        kind: "fixed",
        stick: "move",
        labelKey: "controller:settingsActionMove"
      }, {
        kind: "fixed",
        stick: "look",
        labelKey: "controller:settingsActionLook"
      }],
      AU = qU.f.map((UU => {
        let {
          group: oU,
          actions: yU
        } = UU;
        const qU = yU.map((UU => ({
          kind: "action",
          action: UU
        })));
        return {
          titleKey: YU[oU],
          rows: "gameplay" === oU ? [...QU, ...qU] : qU
        }
      })),
      HU = RU.$.filter((UU => "Home" !== UU)),
      bU = 1e4;
    class xU {
      constructor(UU) {
        let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
        this.cancelButton = UU, this.openButton = oU, this.accepts = yU, this.startMs = null, this.ignoredUntilMs = new Map, this.cancelDownAtMs = null
      }
      update(UU, oU) {
        var yU;
        this.updateIgnored(UU, oU);
        const qU = oU - (null !== (yU = this.startMs) && void 0 !== yU ? yU : oU) >= 250;
        for (const RU of HU)
          if (RU !== this.cancelButton && qU && !this.ignoredUntilMs.has(RU) && UU.wasPressed(RU) && this.accepts(RU)) return {
            kind: "bind",
            button: RU
          };
        if (this.ignoredUntilMs.has(this.cancelButton)) return null;
        if (UU.wasPressed(this.cancelButton)) {
          if (!this.accepts(this.cancelButton)) return {
            kind: "cancel"
          };
          this.cancelDownAtMs = oU
        }
        return null === this.cancelDownAtMs ? null : UU.isHeld(this.cancelButton) && oU - this.cancelDownAtMs >= 700 ? (this.cancelDownAtMs = null, {
          kind: "bind",
          button: this.cancelButton
        }) : UU.wasReleased(this.cancelButton) ? (this.cancelDownAtMs = null, {
          kind: "cancel"
        }) : null
      }
      getBindHoldProgress(UU) {
        return null === this.cancelDownAtMs ? 0 : Math.min(1, (UU - this.cancelDownAtMs) / 700)
      }
      updateIgnored(UU, oU) {
        if (null === this.startMs) {
          this.startMs = oU;
          for (const oU of HU) UU.isDown(oU) && this.ignoredUntilMs.set(oU, 1 / 0);
          this.openButton && !this.ignoredUntilMs.has(this.openButton) && this.ignoredUntilMs.set(this.openButton, oU + 250)
        }
        for (const [yU, qU] of this.ignoredUntilMs) {
          const RU = UU.isDown(yU);
          qU === 1 / 0 ? RU || yU !== this.openButton ? RU || this.ignoredUntilMs.delete(yU) : this.ignoredUntilMs.set(yU, oU + 250) : oU >= qU ? this.ignoredUntilMs.delete(yU) : RU && this.ignoredUntilMs.set(yU, 1 / 0)
        }
      }
    }
    const NU = 6e3;
    class zU {
      constructor() {
        this.downAtMs = null, this.pressesAtMs = []
      }
      update(UU, oU) {
        let {
          pressed: yU,
          AZ: qU
        } = UU;
        if (yU) {
          const UU = this.pressesAtMs.at(-1);
          if (this.pressesAtMs = void 0 !== UU && oU - UU < 1500 ? [...this.pressesAtMs, oU] : [oU], this.pressesAtMs.length >= 3) return 1
        }
        return qU ? (this.downAtMs ??= oU, Math.min(1, (oU - this.downAtMs) / 1500)) : (this.downAtMs = null, 0)
      }
    }
  },
  10471: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => DU,
      f: () => RU
    });
    let qU = null;
    const RU = function(UU) {
        const oU = {
          cycle: UU,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return qU = oU, () => {
          qU === oU && (qU = null)
        }
      },
      DU = () => {
        var UU;
        return null !== (UU = qU) && void 0 !== UU && UU.canCycle() ? qU.cycle : null
      }
  },
  6512: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => DU,
      g: () => VU
    });
    var qU = yU(68);
    const RU = new WeakMap,
      DU = UU => {
        var oU;
        const yU = UU.closest("[data-pad-slider]");
        return yU && null !== (oU = RU.get(yU)) && void 0 !== oU ? oU : null
      },
      VU = (UU, oU) => {
        const yU = (0, qU.useRef)(oU);
        yU.current = oU, (0, qU.useEffect)((() => {
          if (UU.current) return ((UU, oU) => (RU.set(UU, oU), () => {
            RU.get(UU) === oU && RU.delete(UU)
          }))(UU.current, {
            adjust: UU => {
              yU.current.adjust(UU)
            },
            setFraction: UU => {
              yU.current.setFraction(UU)
            },
            endDrag: () => {
              yU.current.endDrag()
            }
          })
        }), [UU])
      }
  },
  10566: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => RU,
      g: () => VU,
      k: () => DU,
      m: () => qU,
      p: () => kU,
      r: () => ZU,
      u: () => nU
    });
    const qU = "controllerActionWheelOpen",
      RU = "controllerActionWheelAim",
      DU = "controllerActionWheelCommit",
      VU = "controllerActionWheelClose",
      kU = "controllerActionWheelPick";
    let MU = !1;
    const ZU = () => MU,
      nU = UU => {
        MU = UU
      }
  },
  10562: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => DU,
      h: () => RU
    });
    let qU = 0;
    const RU = () => {
        qU++
      },
      DU = () => qU
  },
  10466: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => MU,
      f: () => RU,
      h: () => VU,
      i: () => DU,
      l: () => qU,
      o: () => ZU
    });
    const qU = "controllerQuickChatWheelOpen",
      RU = "controllerQuickChatWheelAim",
      DU = "controllerQuickChatWheelCommit",
      VU = "controllerQuickChatWheelClose";
    let kU = !1;
    const MU = () => kU,
      ZU = UU => {
        kU = UU
      }
  },
  10483: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => DU,
      e: () => RU
    });
    var qU = yU(28);
    const RU = "localBlockBroken";

    function DU() {
      return {
        onPlayerChangeBlock(UU, oU, yU, DU, VU, kU) {
          "Air" === kU && qU.m.MT(RU)
        }
      }
    }
  },
  10475: (UU, oU, yU) => {
    yU.d(oU, {
      e: () => RU
    });
    var qU = yU(1514);

    function RU(UU, oU) {
      var yU, RU;
      try {
        const yU = (0, qU.b)();
        if ("function" === typeof yU) {
          const qU = new yU(UU, oU);
          if (qU.type === UU) return qU
        }
      } catch {}
      const DU = document.createEvent("Event");
      return DU.initEvent(UU, null !== (yU = null === oU || void 0 === oU ? void 0 : oU.bubbles) && void 0 !== yU && yU, null !== (RU = null === oU || void 0 === oU ? void 0 : oU.cancelable) && void 0 !== RU && RU), DU
    }
  },
  10523: (UU, oU, yU) => {
    yU.d(oU, {
      e: () => VU
    });
    var qU = yU(10528),
      RU = yU(734),
      DU = yU(142);

    function VU(UU) {
      var oU, yU;
      if ((0, RU.P)(UU)) return !0;
      const VU = null !== (oU = null === (yU = DU.siteUsedData[DU.siteUsed]) || void 0 === yU ? void 0 : yU.adConfig.showRewardedAds) && void 0 !== oU && oU;
      for (const RU in UU) {
        const oU = UU[RU];
        if (null !== oU && void 0 !== oU && oU.items)
          for (const UU in oU.items)
            if ((0, qU.n)(oU.items[UU], VU)) return !1
      }
      return !0
    }
  },
  10571: () => {},
  9971: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/A.926fb88933484dfbde14.svg"
  },
  9973: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/B.9f5ec099f78f84e44427.svg"
  },
  9982: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  9986: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  9994: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/LB.3a20b15927b55d5d8b60.svg"
  },
  10001: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  10005: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/LT.9fdc5e69011b9d41f50a.svg"
  },
  10012: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  10017: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10026: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/Menu.c903a662eb685211e52e.svg"
  },
  10033: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/RB.bba470ddb76ceec5d168.svg"
  },
  10035: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  10042: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/RT.e5a9fbcc3c79550111ca.svg"
  },
  10046: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  10055: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10057: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  10066: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/View.0c9378b5d720a636d50d.svg"
  },
  10069: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/X.c9377519af94e6dce1d7.svg"
  },
  10075: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/Y.62d8c17731dd2e172426.svg"
  },
  10080: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/A.958a6de9474f8d0c9caf.svg"
  },
  10086: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/B.d05958bfa88a1162b47a.svg"
  },
  10092: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/Down.db68fb3980768eb54671.svg"
  },
  10097: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  10099: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/LB.37a3c5128c958ec2a0c2.svg"
  },
  10105: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/LS.15b0cc5bf3f2fe7bbd8b.svg"
  },
  10109: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/LT.5412ae5222c69f8c833f.svg"
  },
  10118: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/Left.4457b2895ce94a5df32e.svg"
  },
  10122: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10126: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/Menu.1e8427f8133c9d456c53.svg"
  },
  10129: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/RB.c96c4aa2590209e930c7.svg"
  },
  10138: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/RS.8d70d147cf1ab136e845.svg"
  },
  10144: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/RT.1e4691bb5a7c049693df.svg"
  },
  10150: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/Right.a1e101413040c540b879.svg"
  },
  10153: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10160: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/Up.7544a65ad4f611a55775.svg"
  },
  10165: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/View.003cae39de89cae0b9d8.svg"
  },
  10172: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/X.d88b6e62dd8fb4bda32a.svg"
  },
  10181: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/Y.428d3e70775877892f82.svg"
  },
  10183: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  10188: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  10193: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  10201: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/Home.ea8b009cfa9562aa644e.svg"
  },
  10206: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/LB.f283d355d22fc107d6d6.svg"
  },
  10212: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  10220: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/LT.13e66c122e7ee04bb876.svg"
  },
  10227: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  10232: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10241: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/Menu.90fc4e918900eb5062a0.svg"
  },
  10247: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/RB.918a7f16dc054d96b6f3.svg"
  },
  10256: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  10265: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/RT.a0523211130959598bed.svg"
  },
  10269: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  10273: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10279: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  10283: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/View.0bc952e292c28c3baac2.svg"
  },
  10291: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  10294: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  },
  10301: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  10303: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  10305: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  10312: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/Home.8898f76b20962fe52ab7.svg"
  },
  10317: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/LB.689ba3703ae248f2e4cc.svg"
  },
  10326: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  10328: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/LT.9c2d10d335ab5c590525.svg"
  },
  10337: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  10344: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10350: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/Menu.9e485791ea97009871ca.svg"
  },
  10357: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/RB.7ee5ce48dd551f993f80.svg"
  },
  10362: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  10371: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/RT.903ecadc55a9e9e00f07.svg"
  },
  10378: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  10384: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10386: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  10395: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/View.3c5eeb34f0413bde4a65.svg"
  },
  10401: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  10410: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);