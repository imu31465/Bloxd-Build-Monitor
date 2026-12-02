export const id = 36;
export const ids = [36];
export const modules = {
  9970: (VV, XV, PV) => {
    var tV = {
      "./nintendo/A.svg": 9975,
      "./nintendo/B.svg": 9978,
      "./nintendo/Down.svg": 9987,
      "./nintendo/Home.svg": 9996,
      "./nintendo/LB.svg": 10002,
      "./nintendo/LS.svg": 10004,
      "./nintendo/LT.svg": 10006,
      "./nintendo/Left.svg": 10011,
      "./nintendo/LeftStick.svg": 10019,
      "./nintendo/Menu.svg": 10025,
      "./nintendo/RB.svg": 10031,
      "./nintendo/RS.svg": 10039,
      "./nintendo/RT.svg": 10044,
      "./nintendo/Right.svg": 10053,
      "./nintendo/RightStick.svg": 10060,
      "./nintendo/Up.svg": 10066,
      "./nintendo/View.svg": 10069,
      "./nintendo/X.svg": 10078,
      "./nintendo/Y.svg": 10085,
      "./playstation/A.svg": 10088,
      "./playstation/B.svg": 10093,
      "./playstation/Down.svg": 10096,
      "./playstation/Home.svg": 10099,
      "./playstation/LB.svg": 10105,
      "./playstation/LS.svg": 10109,
      "./playstation/LT.svg": 10113,
      "./playstation/Left.svg": 10116,
      "./playstation/LeftStick.svg": 10118,
      "./playstation/Menu.svg": 10127,
      "./playstation/RB.svg": 10136,
      "./playstation/RS.svg": 10138,
      "./playstation/RT.svg": 10144,
      "./playstation/Right.svg": 10150,
      "./playstation/RightStick.svg": 10155,
      "./playstation/Up.svg": 10160,
      "./playstation/View.svg": 10163,
      "./playstation/X.svg": 10167,
      "./playstation/Y.svg": 10173,
      "./steamdeck/A.svg": 10180,
      "./steamdeck/B.svg": 10185,
      "./steamdeck/Down.svg": 10192,
      "./steamdeck/Home.svg": 10196,
      "./steamdeck/LB.svg": 10201,
      "./steamdeck/LS.svg": 10205,
      "./steamdeck/LT.svg": 10211,
      "./steamdeck/Left.svg": 10220,
      "./steamdeck/LeftStick.svg": 10222,
      "./steamdeck/Menu.svg": 10226,
      "./steamdeck/RB.svg": 10234,
      "./steamdeck/RS.svg": 10239,
      "./steamdeck/RT.svg": 10244,
      "./steamdeck/Right.svg": 10247,
      "./steamdeck/RightStick.svg": 10250,
      "./steamdeck/Up.svg": 10256,
      "./steamdeck/View.svg": 10265,
      "./steamdeck/X.svg": 10268,
      "./steamdeck/Y.svg": 10272,
      "./xbox/A.svg": 10276,
      "./xbox/B.svg": 10279,
      "./xbox/Down.svg": 10286,
      "./xbox/Home.svg": 10288,
      "./xbox/LB.svg": 10297,
      "./xbox/LS.svg": 10299,
      "./xbox/LT.svg": 10307,
      "./xbox/Left.svg": 10310,
      "./xbox/LeftStick.svg": 10319,
      "./xbox/Menu.svg": 10321,
      "./xbox/RB.svg": 10324,
      "./xbox/RS.svg": 10329,
      "./xbox/RT.svg": 10337,
      "./xbox/Right.svg": 10343,
      "./xbox/RightStick.svg": 10348,
      "./xbox/Up.svg": 10350,
      "./xbox/View.svg": 10353,
      "./xbox/X.svg": 10355,
      "./xbox/Y.svg": 10364
    };

    function pV(VV) {
      var XV = fV(VV);
      return PV(XV)
    }

    function fV(VV) {
      if (!PV.o(tV, VV)) {
        var XV = new Error("Cannot find module '" + VV + "'");
        throw XV.code = "MODULE_NOT_FOUND", XV
      }
      return tV[VV]
    }
    pV.keys = function() {
      return Object.keys(tV)
    }, pV.resolve = fV, VV.exports = pV, pV.id = 9970
  },
  10536: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => aV,
      g: () => KV,
      j: () => rV
    });
    var tV = PV(70),
      pV = PV(5858),
      fV = PV(1270),
      IV = PV(1728),
      SV = PV(32),
      gV = PV(5231),
      jV = PV(3415),
      ZV = PV(1400),
      cV = PV(3929),
      bV = PV(2298),
      kV = PV(2337),
      LV = PV(1338),
      TV = PV(24),
      wV = PV(1949),
      nV = PV(1250),
      eV = PV.n(nV),
      sV = PV(10543),
      YV = PV(10552),
      UV = PV(10560),
      CV = PV(10436),
      lV = PV(10568),
      EV = PV(4290),
      OV = (PV(10571), PV(1452));
    let FV = null;

    function KV() {
      return null !== FV
    }

    function rV() {
      return "pad" === FV
    }

    function WV() {
      return "inGame" === TV.b.get("gameState") && !(0, wV.l)()
    }

    function dV(VV) {
      return (0, YV.x)(VV, ZV.o, YV.g, YV.i, YV.m)
    }
    const aV = (0, tV.memo)((function() {
      const {
        t: VV
      } = (0, LV.F)(), {
        userContext: XV
      } = (0, fV.d)(), [PV, TV] = (0, tV.useState)(null), [nV, KV] = (0, tV.useState)(null), rV = (0, tV.useRef)(null), aV = (0, tV.useCallback)((VV => {
        rV.current = VV, KV(VV)
      }), []), iV = (0, tV.useRef)(0), zV = (0, tV.useRef)(null), uV = (0, tV.useRef)({
        x: 0,
        y: 0
      }), [vV, DV] = (0, tV.useState)(0), BV = (0, tV.useMemo)((() => function(VV) {
        const XV = [];
        for (let tV = 0; tV < ZV.o; tV++) {
          var PV;
          XV.push(null !== (PV = VV[tV]) && void 0 !== PV ? PV : null)
        }
        return XV
      }((0, cV.j)(XV.getPlayerCosmetics().emote))), [XV, vV]);
      (0, kV.c)("cosmeticsUpdated", (VV => {
        VV.some((VV => VV.local && "emote" === VV.af)) && DV((VV => VV + 1))
      }));
      const QV = (0, tV.useRef)(!1),
        oV = (0, tV.useCallback)((function(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          "pad" === VV && (0, UV.f)(), QV.current = XV, uV.current = {
            x: 0,
            y: 0
          }, aV(null), TV(VV)
        }), [aV]),
        hV = (0, tV.useCallback)((() => {
          TV(null), aV(null), uV.current = {
            x: 0,
            y: 0
          }
        }), [aV]),
        qV = (0, tV.useCallback)((VV => {
          if (Date.now() < iV.current) return;
          const XV = (0, jV.h)(VV),
            PV = !!XV.holdUntilMove,
            tV = PV ? 600 : Math.ceil(1e3 * XV.animation.animation_length / jV.d) + 200;
          iV.current = Date.now() + tV, zV.current = VV, bV.gameBridge.send("playEmote", VV), bV.gameBridge.send("applyTemporaryThirdPerson", PV ? {} : {
            durationMs: tV
          })
        }), []);
      (0, IV.f)("requestToggleEmoteWheel", (() => {
        null === PV ? WV() && oV("click") : hV()
      })), (0, IV.f)("requestEmoteWheelHoldOpen", (() => {
        null === PV && WV() && oV((0, sV.d)() ? "hold" : "click")
      })), (0, IV.f)("requestEmoteWheelPadOpen", (VV => {
        null !== PV || !WV() || (0, CV.d)() || (0, lV.k)() || oV("pad", VV)
      })), (0, IV.f)("requestEmoteRepeatLast", (() => {
        if (null !== PV || !WV() || (0, CV.d)() || (0, lV.k)()) return;
        const VV = zV.current;
        null !== VV && BV.includes(VV) ? qV(VV) : oV("pad", !0)
      }));
      const GV = () => {
        const VV = rV.current,
          XV = null !== VV ? BV[VV] : null;
        null !== XV && "pad" === PV && Date.now() < iV.current || (hV(), null !== XV && qV(XV))
      };
      (0, IV.f)("emoteWheelPadAim", (VV => {
        if ("pad" !== PV) return;
        const XV = (0, YV.D)(VV, ZV.o, rV.current);
        aV(null !== XV && null !== BV[XV] ? XV : null)
      })), (0, IV.f)("requestEmoteWheelPadCommit", (VV => {
        "pad" !== PV || VV && QV.current || GV()
      })), (0, IV.f)("appManagerUpdated|activeInputDevice", (VV => {
        null !== PV && "pad" === PV !== ("gamepad" === VV) && hV()
      })), (0, tV.useLayoutEffect)((() => (FV = PV, (0, gV.t)("emoteWheel", "pad" === PV), SV.j.mZ(gV.o), () => {
        FV = null, (0, gV.t)("emoteWheel", !1), SV.j.mZ(gV.o)
      })), [PV]), (0, IV.f)("requestEmoteWheelHoldRelease", (() => {
        "hold" === PV && GV()
      })), (0, IV.f)("requestEmoteWheelClose", (() => {
        null !== PV && hV()
      })), (0, IV.f)("appManagerUpdated|gameState", (VV => {
        "inGame" !== VV && hV()
      }));
      const JV = () => {
        (0, wV.l)() && hV()
      };
      if ((0, IV.f)("appManagerUpdated|openEverythingMenuName", JV), (0, IV.f)("appManagerUpdated|openInGameMenuName", JV), (0, IV.f)("pointerLockUpdate", (VV => {
          VV || "hold" !== PV || hV()
        })), (0, tV.useEffect)((() => {
          if (null === PV) return;
          const VV = VV => {
            "Escape" === VV.key && (VV.stopImmediatePropagation(), VV.preventDefault(), hV())
          };
          return document.addEventListener("keydown", VV, !0), () => {
            document.removeEventListener("keydown", VV, !0)
          }
        }), [PV, hV]), (0, pV.b)(!0, "click" === PV, "EmoteWheelOverlay"), (0, tV.useEffect)((() => {
          if ("hold" === PV) return bV.gameBridge.send("holdEmoteWheel", !0), () => {
            bV.gameBridge.send("holdEmoteWheel", !1)
          }
        }), [PV]), (0, tV.useEffect)((() => {
          if ("hold" !== PV) return;
          const VV = parseFloat(window.getComputedStyle(document.documentElement).fontSize),
            XV = YV.v * VV,
            tV = YV.r * VV,
            pV = VV => {
              let PV = uV.current.x + VV.movementX,
                pV = uV.current.y + VV.movementY;
              const fV = Math.hypot(PV, pV);
              if (fV > XV) {
                const VV = XV / fV;
                PV *= VV, pV *= VV
              }
              uV.current = {
                x: PV,
                y: pV
              }, aV(function(VV, XV, PV, tV) {
                if (Math.hypot(VV, XV) < PV) return null;
                const pV = (0, YV.y)(VV, XV, ZV.o);
                return null === tV[pV] ? null : pV
              }(PV, pV, tV, BV))
            };
          return document.addEventListener("mousemove", pV), () => {
            document.removeEventListener("mousemove", pV)
          }
        }), [PV, BV, aV]), null === PV) return null;
      const NV = "hold" === PV || "pad" === PV,
        RV = null !== nV ? BV[nV] : null,
        MV = null !== RV ? (0, jV.h)(RV).displayName : VV("emotes:pickEmote");
      return (0, OV.jsx)("div", {
        className: eV()("EmoteWheelOverlay", {
          EmoteWheelOverlayPad: "pad" === PV
        }),
        onMouseDown: VV => {
          VV.target === VV.currentTarget && hV()
        },
        children: (0, OV.jsxs)("div", {
          className: "EmoteWheel",
          style: {
            width: 2 * YV.v + "rem",
            height: 2 * YV.v + "rem"
          },
          children: [(0, OV.jsxs)("svg", {
            className: "EmoteWheelSvg",
            viewBox: `0 0 ${YV.n} ${YV.n}`,
            children: [BV.map(((XV, PV) => {
              const tV = null !== XV,
                pV = NV && PV === nV;
              return (0, OV.jsx)("path", {
                d: dV(PV),
                className: eV()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: pV,
                  EmoteWheelWedgeDisabled: !tV
                }),
                onClick: VV => {
                  VV.stopPropagation(), null !== XV && (VV => {
                    hV(), qV(VV)
                  })(XV)
                },
                "aria-label": null !== XV ? (0, jV.h)(XV).displayName : VV("emotes:emptySlot")
              }, PV)
            })), (0, OV.jsx)("circle", {
              className: "EmoteWheelOuterRing",
              cx: YV.g,
              cy: YV.g,
              r: YV.m
            }), (0, OV.jsx)("circle", {
              className: "EmoteWheelInnerRing",
              cx: YV.g,
              cy: YV.g,
              r: YV.i
            }), NV && null !== nV && (0, OV.jsx)("path", {
              className: "EmoteWheelWedgeOutline",
              d: dV(nV)
            })]
          }), BV.map(((VV, XV) => {
            const PV = null !== VV,
              tV = NV && XV === nV,
              pV = (0, YV.z)(XV, ZV.o),
              fV = YV.d * Math.cos(pV),
              IV = YV.d * Math.sin(pV);
            return (0, OV.jsx)("div", {
              className: eV()("EmoteWheelSlotIcon", {
                EmoteWheelSlotIconHighlighted: tV,
                EmoteWheelSlotIconDisabled: !PV
              }),
              style: {
                left: `calc(50% + ${fV}rem)`,
                top: `calc(50% + ${IV}rem)`,
                backgroundImage: PV ? `url(${(0,EV.c)("emote",VV)})` : void 0
              },
              "aria-hidden": !0
            }, XV)
          })), (0, OV.jsx)("div", {
            className: "EmoteWheelHint SmallTextBold",
            children: MV
          })]
        })
      })
    }))
  },
  6442: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => LV,
      d: () => YV,
      f: () => TV,
      j: () => sV
    });
    var tV = PV(70),
      pV = PV(6445),
      fV = PV(5604),
      IV = PV(1646),
      SV = PV(4786),
      gV = PV(1250),
      jV = PV.n(gV),
      ZV = PV(1634),
      cV = PV(2068),
      bV = PV(6470),
      kV = PV(1452);

    function LV(VV) {
      let {
        label: XV,
        onClick: PV,
        checked: tV,
        circleInfoText: pV,
        className: SV,
        disabled: gV,
        note: ZV
      } = VV;
      return (0, kV.jsxs)("div", {
        "aria-disabled": gV || void 0,
        "data-pad-focusable": !0,
        className: jV()("SettingBox CheckboxContainer", {
          [SV]: SV,
          SettingBoxDisabled: gV
        }),
        onClick: () => {
          gV || PV(!tV)
        },
        children: [(0, kV.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, kV.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, kV.jsx)(fV.c, {
              className: "SettingsCheckbox",
              checked: tV,
              disabled: gV,
              onChange: () => {}
            })
          }), (0, kV.jsxs)("div", {
            className: "CheckboxText",
            children: [XV, pV && (0, kV.jsx)("span", {
              onClick: VV => VV.stopPropagation(),
              children: (0, kV.jsx)(IV.d, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: pV
              })
            })]
          })]
        }), ZV && (0, kV.jsx)("div", {
          className: "SettingNote",
          children: ZV
        })]
      })
    }

    function TV(VV) {
      let {
        name: XV,
        onChange: PV,
        min: pV,
        max: fV,
        step: SV,
        initValue: gV,
        circleInfoText: ZV,
        format: cV,
        className: bV,
        padStep: LV,
        disabled: TV = !1,
        selectableMax: wV,
        cappedNote: nV,
        note: sV,
        onChangeComplete: YV,
        labelAction: UV
      } = VV;
      const [CV, lV] = (0, tV.useState)(gV), EV = (0, tV.useRef)(gV);
      (0, tV.useEffect)((() => {
        EV.current = gV, lV(gV)
      }), [gV]);
      const OV = void 0 !== wV && wV < fV,
        FV = OV ? {
          "--slider-selectable": (wV - pV) / (fV - pV)
        } : void 0,
        KV = OV && nV ? nV : sV,
        rV = (0, kV.jsxs)("div", {
          className: "SliderText",
          children: [`${XV}: ${cV?cV(CV):CV}`, ZV && (0, kV.jsx)(IV.d, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: ZV
          })]
        });
      return (0, kV.jsxs)("div", {
        className: jV()("SettingBox SettingsSliderDiv", {
          [bV]: bV,
          SettingBoxDisabled: TV,
          SliderCapped: OV
        }),
        style: FV,
        children: [void 0 === UV && rV, void 0 !== UV && (0, kV.jsxs)("div", {
          className: "SliderHeader",
          children: [rV, UV]
        }), (0, kV.jsx)("div", {
          className: "SliderDiv",
          children: (0, kV.jsx)(eV, {
            value: CV,
            min: pV,
            max: fV,
            step: SV,
            onChange: VV => {
              if (OV && VV >= wV && CV === wV) return;
              const XV = OV ? Math.min(VV, wV) : VV;
              EV.current = XV, lV(XV), PV(XV)
            },
            onChangeComplete: YV && (() => {
              YV(EV.current)
            }),
            format: cV,
            padStep: LV,
            disabled: TV
          })
        }), KV && (0, kV.jsx)("div", {
          className: "SettingNote",
          children: KV
        })]
      })
    }
    const wV = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function nV(VV) {
      var XV;
      return (null !== (XV = String(VV).split(".")[1]) && void 0 !== XV ? XV : "").length
    }

    function eV(VV) {
      let {
        value: XV,
        min: PV,
        max: fV,
        step: IV,
        onChange: SV,
        orientation: gV,
        reverse: jV,
        setIsChanging: ZV,
        tooltip: cV,
        labels: LV,
        handleLabel: TV,
        format: eV,
        onChangeStart: sV,
        onChangeComplete: YV,
        padStep: UV,
        disabled: CV = !1
      } = VV;
      const lV = (0, tV.useRef)(null),
        EV = (0, tV.useRef)(null);
      (0, tV.useLayoutEffect)((() => {
        var VV, XV, PV;
        const tV = null !== (VV = null === (XV = lV.current) || void 0 === XV ? void 0 : XV.querySelector(".rangeslider")) && void 0 !== VV ? VV : null;
        null === tV || void 0 === tV || tV.setAttribute("data-pad-slider", ""), null === tV || void 0 === tV || tV.setAttribute("data-pad-focusable", ""), null === tV || void 0 === tV || null === (PV = tV.querySelector(".rangeslider__handle")) || void 0 === PV || PV.setAttribute("data-pad-slider-handle", ""), EV.current = tV
      }), []), (0, tV.useLayoutEffect)((() => {
        var VV, XV;
        CV ? null === (VV = EV.current) || void 0 === VV || VV.setAttribute("aria-disabled", "true") : null === (XV = EV.current) || void 0 === XV || XV.removeAttribute("aria-disabled")
      }), [CV]);
      const OV = Math.max(nV(IV), nV(PV)),
        FV = VV => {
          if (VV >= fV) return fV;
          if (VV <= PV) return PV;
          const XV = Number((Math.round((VV - PV) / IV) * IV + PV).toFixed(OV));
          return Math.min(fV, Math.max(PV, XV))
        },
        KV = (0, tV.useRef)(YV);
      KV.current = YV, (0, tV.useEffect)((() => {
        const VV = lV.current;
        if (!VV) return;
        const XV = VV => {
          var XV;
          wV.has(VV.key) && (null === (XV = KV.current) || void 0 === XV || XV.call(KV))
        };
        return VV.addEventListener("keyup", XV), () => {
          VV.removeEventListener("keyup", XV)
        }
      }), []);
      const rV = (0, tV.useRef)(null),
        WV = (0, tV.useRef)((() => {}));
      WV.current = () => {
        null === ZV || void 0 === ZV || ZV(!1), null === YV || void 0 === YV || YV()
      }, (0, tV.useLayoutEffect)((() => {
        const VV = rV.current,
          XV = lV.current;
        let PV = !1;
        const tV = () => {
            VV.state.active && VV.handleEnd()
          },
          pV = VV => {
            PV = Array.from(VV.touches).some((VV => VV.target instanceof Node && XV.contains(VV.target))), "touchcancel" !== VV.type || PV || tV()
          },
          fV = () => {
            PV || document.hasFocus() || tV()
          },
          IV = VV => {
            PV || VV.buttons !== 1 << [0, 2, 1][VV.button] || tV()
          };
        return XV.addEventListener("touchstart", pV, !0), XV.addEventListener("touchend", pV, !0), XV.addEventListener("touchcancel", pV, !0), window.addEventListener("blur", fV), document.addEventListener("mousedown", IV, !0), () => {
          XV.removeEventListener("touchstart", pV, !0), XV.removeEventListener("touchend", pV, !0), XV.removeEventListener("touchcancel", pV, !0), window.removeEventListener("blur", fV), document.removeEventListener("mousedown", IV, !0), document.removeEventListener("mousemove", VV.handleDrag), document.removeEventListener("mouseup", VV.handleEnd), VV.state.active && WV.current()
        }
      }), []);
      const dV = (0, tV.useRef)(!1);
      return (0, bV.f)(EV, {
        adjust: VV => {
          if (CV) return;
          const tV = null !== UV && void 0 !== UV ? UV : Math.max(IV, Math.round((fV - PV) / 20 / IV) * IV),
            pV = FV(XV + VV * tV * (jV ? -1 : 1));
          pV !== XV && (null === sV || void 0 === sV || sV(), SV(pV), null === YV || void 0 === YV || YV())
        },
        setFraction: VV => {
          if (CV) return;
          const tV = FV(PV + (jV ? 1 - VV : VV) * (fV - PV));
          tV !== XV && (dV.current || (dV.current = !0, null === sV || void 0 === sV || sV()), SV(tV))
        },
        endDrag: () => {
          dV.current && (dV.current = !1, null === YV || void 0 === YV || YV())
        }
      }), (0, kV.jsx)("div", {
        ref: lV,
        style: {
          display: "contents"
        },
        children: (0, kV.jsx)(pV.c, {
          ref: rV,
          value: XV,
          min: PV,
          max: fV,
          step: IV,
          onChange: (VV, XV) => {
            if ("keydown" !== XV.type) {
              if ("mousemove" === XV.type && 0 === XV.buttons) return void rV.current.handleEnd();
              if (rV.current.state.limit <= 0) return
            }
            SV(FV(VV))
          },
          orientation: gV,
          reverse: jV,
          tooltip: cV,
          labels: LV,
          handleLabel: TV,
          format: eV,
          onChangeStart: () => {
            null === sV || void 0 === sV || sV(), null === ZV || void 0 === ZV || ZV(!0)
          },
          onChangeComplete: () => {
            WV.current()
          }
        })
      })
    }
    async function sV() {
      const VV = ZV.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await VV.getResult() && (0, cV.reloadBloxd)()
    }

    function YV(VV) {
      let {
        label: XV,
        options: PV,
        value: tV,
        onChange: pV,
        circleInfoText: fV
      } = VV;
      return (0, kV.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, kV.jsxs)("div", {
          className: "SliderText",
          children: [XV, fV && (0, kV.jsx)(IV.d, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: fV
          })]
        }), (0, kV.jsx)(SV.d, {
          ariaLabel: XV,
          options: PV,
          value: tV,
          onChange: pV
        })]
      })
    }
  },
  10477: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => IV,
      f: () => fV
    });
    var tV = PV(2370);
    const pV = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      fV = VV => "string" === typeof VV.icon && "" !== VV.icon && "string" === typeof VV.keycode && pV.test(VV.keycode),
      IV = VV => "Space" === VV ? "_" : tV.l[VV]
  },
  10543: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => pV
    });
    var tV = PV(24);

    function pV() {
      return !tV.b.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  10552: (VV, XV, PV) => {
    PV.d(XV, {
      C: () => bV,
      D: () => kV,
      d: () => fV,
      g: () => SV,
      i: () => jV,
      m: () => gV,
      n: () => IV,
      r: () => pV,
      v: () => tV,
      x: () => LV,
      y: () => cV,
      z: () => ZV
    });
    const tV = 14,
      pV = 6,
      fV = (tV + pV) / 2,
      IV = 200,
      SV = IV / 2,
      gV = IV / 2 - 1,
      jV = pV / tV * (IV / 2),
      ZV = (VV, XV) => -Math.PI / 2 + 2 * VV * Math.PI / XV,
      cV = (VV, XV, PV) => {
        const tV = 2 * Math.PI / PV;
        return (Math.round((Math.atan2(XV, VV) + Math.PI / 2) / tV) % PV + PV) % PV
      },
      bV = .5,
      kV = (VV, XV, PV) => Math.hypot(VV.x, VV.y) < bV ? PV : cV(VV.x, VV.y, XV),
      LV = (VV, XV, PV, tV, pV) => {
        const fV = Math.PI / XV,
          IV = ZV(VV, XV),
          SV = IV - fV,
          gV = IV + fV,
          jV = (VV, XV) => `${PV+VV*Math.cos(XV)} ${PV+VV*Math.sin(XV)}`;
        return [`M ${jV(tV,SV)}`, `L ${jV(pV,SV)}`, `A ${pV} ${pV} 0 0 1 ${jV(pV,gV)}`, `L ${jV(tV,gV)}`, `A ${tV} ${tV} 0 0 0 ${jV(tV,SV)}`, "Z"].join(" ")
      }
  },
  10591: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => IV
    });
    var tV = PV(70),
      pV = PV(10507),
      fV = PV(3727);

    function IV() {
      const VV = (0, fV.k)("shopInfo"),
        [, XV] = (0, tV.useState)((() => (0, pV.d)(VV)));
      return (0, fV.g)("shopInfo", (VV => {
        XV((0, pV.d)(VV))
      })), !(0, pV.d)(VV)
    }
  },
  9917: (VV, XV, PV) => {
    PV.d(XV, {
      A: () => tV,
      B: () => kV,
      D: () => LV,
      e: () => IV,
      g: () => pV,
      k: () => fV,
      n: () => bV,
      r: () => cV,
      u: () => jV,
      y: () => SV
    });
    const tV = ["menuConfirm", "menuBack", "menuTabPrevious", "menuTabNext", "menuPageUp", "menuPageDown", "menuSecondary", "menuToggleCursor"],
      pV = [{
        group: "gameplay",
        actions: ["jump", "sneak", "sneakToggle", "zoom", "sprint", "attack", "use", "hotbarPrevious", "hotbarNext", "inventory", "actionButton", "perspective", "pickBlock", "drop", "emoteWheel", "chat", "pause", "leaderboard"]
      }, {
        group: "menu",
        actions: tV
      }, {
        group: "inventory",
        actions: ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryClose", "inventoryPanelPrevious", "inventoryPanelNext", "inventoryDrop", "inventoryHotbarSwap"]
      }, {
        group: "keyboard",
        actions: ["keyboardType", "keyboardBackspace", "keyboardSpace", "keyboardCaretLeft", "keyboardCaretRight", "keyboardShift", "keyboardSymbols", "keyboardSubmit", "keyboardClose", "keyboardChannel"]
      }],
      fV = {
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
      IV = [
        ["pickBlock", "perspective"],
        ["zoom", "sneakToggle"]
      ],
      SV = VV => {
        var XV;
        return null !== (XV = IV.find((XV => XV.includes(VV)))) && void 0 !== XV ? XV : [VV]
      },
      gV = Object.fromEntries(pV.flatMap((VV => {
        let {
          group: XV,
          actions: PV
        } = VV;
        return PV.map((VV => [VV, XV]))
      }))),
      jV = VV => gV[VV],
      ZV = {
        pause: ["menu"],
        leaderboard: ["menu"],
        inventory: ["menu"],
        menuPageUp: ["inventory"],
        menuPageDown: ["inventory"]
      },
      cV = VV => {
        var XV;
        return [jV(VV), ...null !== (XV = ZV[VV]) && void 0 !== XV ? XV : []]
      },
      bV = new Set(["menu", "inventory", "keyboard"]),
      kV = {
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
      LV = new Set(["forward", "backward", "left", "right"])
  },
  9911: (VV, XV, PV) => {
    PV.d(XV, {
      C: () => EV,
      G: () => sV,
      H: () => FV,
      K: () => ZV,
      O: () => OV,
      Q: () => WV,
      d: () => eV,
      g: () => UV,
      k: () => bV,
      m: () => kV,
      o: () => aV,
      q: () => rV,
      r: () => KV,
      v: () => YV,
      y: () => dV
    });
    var tV = PV(9917),
      pV = PV(9924),
      fV = PV(9899),
      IV = PV(9942);
    const SV = VV => {
        var XV, PV;
        return null !== (XV = null === (PV = tV.e.find((XV => {
          let [PV] = XV;
          return PV === VV
        }))) || void 0 === PV ? void 0 : PV[1]) && void 0 !== XV ? XV : VV
      },
      gV = (VV, XV) => {
        var PV;
        const pV = SV(XV);
        return null !== (PV = VV[pV]) && void 0 !== PV ? PV : tV.k[pV]
      },
      jV = new Map([
        ["menuConfirm", "menuBack"],
        ["inventoryPrimary", "inventoryClose"],
        ["keyboardType", "keyboardClose"]
      ].flatMap((VV => {
        let [XV, PV] = VV;
        return [
          [XV, PV],
          [PV, XV]
        ]
      }))),
      ZV = (VV, XV) => null !== VV && void 0 !== VV ? VV : "nintendo" === XV,
      cV = VV => ZV((0, pV.j)().swapConfirmBack, (0, pV.k)()) && jV.get(VV) || VV,
      bV = VV => gV((0, pV.j)().bindings, cV(VV)),
      kV = VV => tV.k[SV(cV(VV))],
      LV = Object.keys(tV.k),
      TV = VV => "gameplay" === (0, tV.u)(VV) ? ["gameplay"] : (0, tV.r)(VV),
      wV = (VV, XV) => {
        const PV = TV(XV);
        return TV(VV).some((VV => PV.includes(VV)))
      },
      nV = (VV, XV, PV) => {
        const pV = gV(VV, XV),
          IV = new Set((0, tV.y)(XV)),
          jV = [...IV];
        for (let tV = jV.pop(); tV; tV = jV.pop())
          for (const XV of LV) {
            const fV = gV(VV, XV);
            IV.has(XV) || fV !== PV && fV !== pV || !wV(tV, XV) || (IV.add(XV), jV.push(XV))
          }
        const ZV = {
          ...VV
        };
        for (const cV of IV) {
          const XV = gV(VV, cV) === pV ? PV : pV,
            IV = (0, tV.r)(cV).some((VV => tV.n.has(VV)));
          if ((0, fV.K)(XV) && IV) return null;
          ZV[SV(cV)] = XV
        }
        for (const fV of Object.keys(ZV)) ZV[fV] === tV.k[fV] && delete ZV[fV];
        return ZV
      },
      eV = (VV, XV) => null !== nV((0, pV.j)().bindings, cV(VV), XV),
      sV = (VV, XV) => {
        if (bV(VV) === XV) return !0;
        const PV = nV((0, pV.j)().bindings, cV(VV), XV);
        return !!PV && ((0, pV.n)({
          bindings: PV
        }), !0)
      },
      YV = (VV, XV) => {
        const PV = (0, tV.y)(XV);
        return LV.filter((XV => SV(XV) === XV && !PV.includes(XV) && gV(VV, cV(XV)) !== bV(XV)))
      },
      UV = ["southpaw", "triggersSwapped"],
      CV = {
        southpaw: {
          sprint: "RS",
          sneakToggle: "LS"
        },
        triggersSwapped: {
          attack: "LT",
          use: "RT"
        }
      },
      lV = VV => Object.keys(CV[VV]),
      EV = (VV, XV) => "southpaw" === VV ? XV.swapSticks : lV(VV).every((PV => gV(XV.bindings, PV) === CV[VV][PV])),
      OV = (VV, XV) => {
        const PV = (0, pV.j)();
        let fV = PV.bindings;
        for (const pV of lV(VV)) {
          const PV = XV ? CV[VV][pV] : tV.k[pV];
          if (fV = nV(fV, pV, PV), !fV) return !1
        }
        return (0, pV.n)({
          swapSticks: "southpaw" === VV ? XV : PV.swapSticks,
          bindings: fV
        }), !0
      },
      FV = () => {
        (0, pV.n)({
          swapSticks: !1,
          bindings: {}
        })
      },
      KV = () => (0, pV.j)().swapSticks ? "RightStick" : "LeftStick",
      rV = () => (0, pV.j)().swapSticks ? "LeftStick" : "RightStick",
      WV = VV => (0, pV.j)().swapSticks && (0, fV.K)(VV),
      dV = VV => WV(VV) ? KV() : rV(),
      aV = VV => {
        if (tV.D.has(VV)) return KV();
        const XV = tV.B[VV];
        return XV && ("leaderboard" !== XV || (0, IV.f)(VV, (0, IV.c)())) ? bV(XV) : null
      }
  },
  9888: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      ControllerCategory: () => CS,
      ControllerGlyph: () => lp,
      ControllerRoot: () => CI,
      PadLobbyShortcuts: () => QI,
      PadSneakChip: () => WI,
      PadTooltip: () => aI,
      attachPressToContinue: () => MI,
      getBoundButton: () => ZV.k,
      getControllerSettings: () => bV.j,
      getGlyphForNoaAction: () => ZV.o,
      getInventoryCursorState: () => ES,
      getMenuShortcutButton: () => JP,
      getPadGlyphIconName: () => FI,
      getPadGlyphIconUrl: () => KI,
      getPadRepeatTiming: () => TV.g,
      handOverPadFocus: () => FS,
      hasActivePad: () => lS,
      isPadSteppingSlots: () => OS
    });
    const tV = JSON.parse('{"controller":{"inventoryTake":"Take","inventoryTakeHalf":"Take half","inventoryPlace":"Place","inventoryPlaceOne":"Place one","inventoryQuickMove":"Quick move","inventoryToHotbar":"To hotbar","inventoryPutBack":"Put back","inventoryHotbarSwap":"Swap with hotbar","inventorySwapHere":"Swap here","inventoryCancel":"Cancel","inventoryClose":"Close","inventoryDrop":"Drop (hold: stack)","inventorySelect":"Select","inventoryCraft":"Craft (hold to repeat)","inventoryCraftAll":"Craft all","inventoryChooseRecipe":"Choose","inventoryBackToRecipes":"Back to recipes","inventoryType":"Type","inventoryPanels":"Switch panel","inventoryCategory":"Category","inventoryPage":"Page","disconnected":"Controller disconnected","gameplayReload":"Reload","gameplayActionWheelHint":"(hold for more)","gameplaySneaking":"Sneaking","gameplayLoadFailedTitle":"Controller unavailable","gameplayLoadFailedSubtitle":"Reload the page to play with your controller.","gameplayDropStack":"Keep holding to drop the stack","gameplayAttackLatched":"Attacking","gameplayPickBlock":"Pick block","padButtonView":"View","padButtonMenu":"Menu","padButtonHome":"Home","padButtonCreate":"Create","padButtonOptions":"Options","padButtonDpadUp":"D-pad \u2191","padButtonDpadDown":"D-pad \u2193","padButtonDpadLeft":"D-pad \u2190","padButtonDpadRight":"D-pad \u2192","padButtonLeftStick":"L Stick","padButtonRightStick":"R Stick","settingsLook":"Look","settingsLookSensitivityX":"Look sensitivity (horizontal)","settingsLookSensitivityY":"Look sensitivity (vertical)","settingsAimLookSensitivity":"Look sensitivity while aiming (use held)","settingsInvertLookX":"Invert horizontal look","settingsInvertLookY":"Invert vertical look","settingsLookCurve":"Look curve","settingsLookCurveHint":"Steep gives finer aim near the centre, Linear turns at an even rate, and Boost turns faster when you hold the stick all the way.","settingsCurveExponential":"Steep","settingsCurveLinear":"Linear","settingsCurveBoost":"Boost","settingsLookDeadzone":"Look deadzone","settingsGyro":"Gyro aiming","settingsGyroToggle":"Aim by moving the controller","settingsGyroToggleInfo":"Turn and tilt the controller to aim, on top of the right stick.","settingsGyroTogglePhone":"Aim by moving your phone or tablet","settingsGyroToggleInfoPhone":"Turn and tilt your phone or tablet to aim, on top of the right stick.","settingsGyroUnsupported":"Gyro aiming needs Chrome or Edge.","settingsGyroBlocked":"Gyro aiming isn\'t available on this site.","settingsGyroPhoneNeedsController":"Connect a controller to aim by moving your phone or tablet.","settingsGyroSteamHint":"If Steam already turns your gyro into mouse movement, leave this off.","settingsGyroConnect":"Connect motion controller","settingsGyroConnectHint":"Works with DualSense, DualShock 4 and Switch controllers.","settingsGyroConnectNeedsClick":"Click Connect with your mouse: the browser asks before sharing a controller.","settingsGyroOpenFailed":"Another app is using the controller. Close apps such as Steam or DS4Windows, then try again.","settingsGyroConnected":"Aiming with {{name}}.","settingsGyroAllowMotion":"Allow motion sensor","settingsGyroAllowNeedsTap":"Tap Allow motion sensor on your screen to turn it on.","settingsGyroPhoneOn":"Aiming with this device\'s motion sensor.","settingsGyroPhoneWaiting":"Waiting for this device\'s motion sensor\u2026","settingsGyroPhoneNoSensor":"No motion sensor found on this device.","settingsGyroPhoneDenied":"Motion access is blocked. Allow it in your browser settings.","settingsGyroSensitivity":"Gyro sensitivity","settingsGyroActivation":"Gyro turns on","settingsGyroAlways":"Always","settingsGyroWhileAiming":"While aiming","settingsGyroWhileButton":"While holding a button","settingsGyroAimingHint":"Hold {{button}} to aim with motion.","settingsGyroButton":"Gyro button","settingsGyroButtonHint":"While gyro aiming is on, this button only turns the gyro on in game, so pick one you rarely use.","settingsMovement":"Movement","settingsMoveDeadzone":"Move deadzone","settingsAutoSprint":"Sprint at full tilt","settingsAutoSprintInfo":"Push the movement stick all the way to sprint.","settingsSneak":"Sneak","settingsSneakHold":"Hold","settingsSneakToggle":"Toggle","settingsButtons":"Buttons","settingsPromptFamily":"Button prompts","settingsPromptAuto":"Match my controller","settingsPromptXbox":"Xbox","settingsPromptPlayStation":"PlayStation","settingsPromptNintendo":"Nintendo","settingsPromptSteamDeck":"Steam Deck","settingsPromptGeneric":"Generic","settingsHideButtonHints":"Hide button hints","settingsVibration":"Vibration","settingsCursorSpeed":"Virtual cursor speed","settingsCursorMagnetism":"Cursor snaps onto buttons","settingsMenuBackToCategories":"Back returns to the category list first","settingsAccessibility":"Accessibility","settingsSwapConfirmBack":"Swap confirm and back","settingsSwapToast":"Select and Back have swapped buttons.","settingsLayoutRefusedToast":"This layout doesn\'t fit your current buttons. Reset them to use it.","settingsSwapConfirmBackInfo":"Select with the right face button and go back with the bottom one, in menus, the inventory and the on-screen keyboard. On by default for Nintendo controllers.","settingsButtonRepeat":"Button repeat","settingsButtonRepeatHint":"How a held button repeats in menus, sliders, the on-screen keyboard and crafting. Off acts once per press, and holding drop in game drops just one item.","settingsButtonRepeatDefault":"Default","settingsButtonRepeatSlow":"Slow (0.8 s, then 4 a second)","settingsButtonRepeatOff":"Off (once per press)","settingsTapHoldTime":"Tap/hold time","settingsTapHoldTimeHint":"How long to hold the chat, emote or action button to open its wheel, or the view button to change view where a tap picks a block. Dropping a whole stack takes 0.8, 1 or 1.3 s.","settingsTapHoldShort":"Short (0.25 s)","settingsTapHoldMedium":"Medium (0.5 s)","settingsTapHoldLong":"Long (0.8 s)","settingsEmoteButton":"Emote button","settingsEmoteButtonTapHoldHint":"Tap to repeat your last emote, or hold to open the emote wheel.","settingsEmoteButtonWheelHint":"Any press opens the emote wheel, with no hold to time. Pick with the stick, then select.","settingsEmoteButtonTapHold":"Tap repeats, hold opens wheel","settingsEmoteButtonWheel":"Opens the wheel","settingsAttackMode":"Attack / mine","settingsAttackHoldHint":"Hold attack to keep attacking or mining.","settingsAttackToggleHint":"Press attack once to keep attacking or mining, and again to stop.","settingsAttackHold":"Hold","settingsAttackToggle":"Toggle","settingsLargePointer":"Large pointer and focus","settingsLargePointerInfo":"A bigger menu cursor, thicker selection brackets and bigger button hints.","settingsRemap":"Remap buttons","settingsRemapHint":"Select an action, then press a button. If that button is taken, the two swap.","settingsLayoutSouthpaw":"Southpaw (move with the right stick)","settingsLayoutTriggersSwapped":"Triggers swapped (attack with the left trigger)","settingsCapturePrompt":"Press a button","settingsCaptureCancelHint":"Press {{button}} to cancel","settingsCaptureCancelOrBindHint":"Tap {{button}} to cancel, or hold it to choose it","settingsReset":"Reset","settingsSwapNotice":"{{action}} moved to {{button}}","settingsResetAll":"Reset all buttons and sticks","settingsGroupGameplay":"Movement & gameplay","settingsGroupMenus":"Menus","settingsGroupInventory":"Inventory","settingsGroupKeyboard":"On-screen keyboard","settingsActionMove":"Move","settingsActionLook":"Look around","settingsActionJump":"Jump","settingsActionSneak":"Sneak","settingsActionSneakToggle":"Toggle sneak","settingsActionZoom":"Zoom (hold)","settingsActionSprint":"Sprint","settingsActionAttack":"Attack / mine","settingsActionUse":"Use / place","settingsActionHotbarPrevious":"Previous hotbar slot","settingsActionHotbarNext":"Next hotbar slot","settingsActionInventory":"Inventory","settingsActionActionButton":"Game action","settingsActionPerspective":"Change view","settingsActionPickBlock":"Pick block (creative)","settingsActionDrop":"Drop item","settingsActionEmoteWheel":"Emotes","settingsActionChat":"Chat","settingsActionPause":"Pause menu","settingsActionLeaderboard":"Shop / leaderboard","settingsActionMenuConfirm":"Select","settingsActionMenuBack":"Back","settingsActionMenuTabPrevious":"Previous tab","settingsActionMenuTabNext":"Next tab","settingsActionMenuPageUp":"Page up","settingsActionMenuPageDown":"Page down","settingsActionMenuSecondary":"Secondary action","settingsActionMenuToggleCursor":"Switch to virtual cursor","settingsActionInventoryPrimary":"Pick up / place","settingsActionInventorySecondary":"Pick up half / place one","settingsActionInventoryQuickMove":"Quick move","settingsActionInventoryHotbarSwap":"Swap with hotbar slot","settingsActionInventoryClose":"Close","settingsActionInventoryPanelPrevious":"Previous panel","settingsActionInventoryPanelNext":"Next panel","settingsActionInventoryDrop":"Drop item","settingsActionKeyboardType":"Type key","settingsActionKeyboardBackspace":"Backspace","settingsActionKeyboardSpace":"Space","settingsActionKeyboardCaretLeft":"Move cursor left","settingsActionKeyboardCaretRight":"Move cursor right","settingsActionKeyboardShift":"Shift","settingsActionKeyboardSymbols":"Accents and symbols","settingsActionKeyboardSubmit":"Send","settingsActionKeyboardClose":"Close keyboard","settingsActionKeyboardChannel":"Chat channel","settingsAlternatives":"Try alternatives","settingsAlternativesHint":"Try each way of playing and keep the one that feels best.","settingsMenuNavigation":"Menu navigation","settingsMenuNavigationHint":"Steer a cursor with the stick and jump between buttons with the D-pad, or use just one.","settingsNavHybrid":"Cursor and D-pad","settingsMenuNavFocus":"Jump between buttons","settingsVirtualCursor":"Virtual cursor","settingsInventoryNavigation":"Inventory","settingsInventoryNavigationHint":"Steer a cursor with the stick and step slot by slot with the D-pad, or use just one.","settingsInventoryNavSlot":"Slot by slot","settingsQuickChat":"Hold chat button","settingsQuickChatHint":"Hold the chat button to pick a quick phrase. Tapping it still opens chat.","settingsQuickChatWheel":"Quick chat wheel","settingsQuickChatOff":"Off","settingsLeaderboardButton":"Shop / leaderboard button","settingsLeaderboardButtonHint":"Open the shop in one press in games that have one. The lobby leaderboard is still in the pause menu.","settingsLeaderboardButtonShop":"Shop, in games with one","settingsLeaderboardButtonLeaderboard":"Always the leaderboard","settingsTester":"Gamepad tester","settingsTesterNoPad":"Connect a gamepad and press any button to test it.","settingsTesterFamily":"Detected: {{family}}","settingsTesterHint":"Start a test to try every button and stick without moving through the menu.","settingsTesterStart":"Start test","settingsTesterStop":"Stop test","settingsTesterTesting":"Press anything to see it light up. To stop, hold {{button}} or press it three times.","settingsControlsNote":"Playing with a gamepad? Change its buttons and feel in Gamepad settings.","settingsOpenController":"Gamepad settings","keyboardSpace":"Space","keyboardSend":"Send","keyboardDone":"Done","keyboardTargetChat":"Chat","keyboardTargetSign":"Sign","keyboardTargetNameTag":"Name tag","keyboardTargetBook":"Book page","keyboardTargetBookTitle":"Book title","keyboardTargetText":"Text","quickChatPick":"Pick a phrase","actionWheelPick":"Pick an action","wheelReleaseToPick":"Release to pick","wheelClose":"Close","wheelChoose":"Choose","menusSelect":"Select","menusBack":"Back","menusClose":"Close","menusQuickChat":"Quick chat (hold)","menusSkipTutorial":"Skip tutorial","menusTabs":"Tabs","menusRows":"Rows","menusCursorMode":"Cursor","menusFocusMode":"Focus","menusClick":"Click","menusRightClick":"Right-click","menusScroll":"Scroll","menusFriends":"Friends","menusSearch":"Search","menusSettings":"Settings","menusLeaveGameTitle":"Leave the game?","menusLeaveGameLeave":"Leave","menusLeaveGameStay":"Stay","menusNotifications":"Notifications","menusLobby":"Lobby","menusShop":"Shop","menusTasks":"Tasks & leaderboards","menusInvite":"Invite friends","menusAdjust":"Adjust","menusFavourite":"Favourite","screensPressToContinue":"Press {{button}} to continue","screensPressToEnterGame":"Press {{button}} to enter game","screensEnterGame":"Enter game","screensBackToGames":"Back to games","tutorialMine":"Mine","tutorialPlace":"Place / Use","tutorialInventory":"Inventory","tutorialPause":"Pause","menusUseMouse":"Use a mouse or touch here"}}');
    var pV = PV(1338),
      fV = PV(1682),
      IV = PV(9896),
      SV = PV(87),
      gV = PV(24),
      jV = PV(32),
      ZV = PV(9911),
      cV = PV(9945),
      bV = PV(9924),
      kV = PV(9950),
      LV = PV(9899),
      TV = PV(10380),
      wV = PV(10385),
      nV = PV(1975);
    const eV = (VV, XV, PV) => Math.max(XV, Math.min(PV, VV)),
      sV = VV => Math.min(VV.width, VV.height) / 720,
      YV = VV => Math.max(.15, VV);
    class UV {
      constructor() {
        this.locked = !1
      }
      lock() {
        this.locked = !0
      }
      update(VV, XV) {
        const PV = Math.hypot(VV.x, VV.y) >= (VV => Math.max(.3, VV))(XV);
        return this.locked ? (this.locked = PV, !1) : PV
      }
    }
    const CV = (VV, XV) => {
        const PV = eV(XV.dtMs, 0, 100),
          tV = PV / 1e3,
          pV = sV(XV.viewport) * (XV.cursorSpeedPercent / 100),
          fV = (0, LV.m)(XV.stick, YV(XV.moveDeadzone)),
          IV = Math.hypot(fV.x, fV.y),
          SV = ((VV, XV, PV) => {
            if (XV < .3) return 0;
            const tV = PV / 350;
            return XV >= .85 ? Math.min(1, VV + tV) : Math.max(0, VV - tV)
          })(VV.speedRamp, IV, PV);
        let gV = VV.x,
          jV = VV.y;
        if (IV > 0) {
          const VV = .45 + .55 * SV,
            PV = XV.context.overInteractive ? .45 : 1,
            ZV = 1400 * (VV => {
              const XV = eV(VV, 0, 1);
              return .3 * XV + .7 * XV * XV
            })(IV) * pV * VV * PV;
          gV += fV.x / IV * ZV * tV, jV += fV.y / IV * ZV * tV
        }
        const ZV = Math.hypot(XV.dpad.x, XV.dpad.y);
        if (ZV > 0) {
          const VV = 500 * pV;
          gV += XV.dpad.x / ZV * VV * tV, jV += XV.dpad.y / ZV * VV * tV
        }
        const cV = XV.context.magnetTarget;
        if (cV && IV < .3 && 0 === ZV) {
          const VV = ((VV, XV, PV, tV, pV) => {
            const fV = XV.x - VV.x,
              IV = XV.y - VV.y,
              SV = Math.hypot(fV, IV);
            if (0 === SV) return {
              x: 0,
              y: 0
            };
            const gV = Math.min(SV, pV * (1 - tV / .3));
            let jV = fV / SV * gV,
              ZV = IV / SV * gV;
            if (tV > 0) {
              const VV = PV.x / tV,
                XV = PV.y / tV,
                pV = jV * VV + ZV * XV;
              pV < 0 && (jV -= pV * VV, ZV -= pV * XV)
            }
            return {
              x: jV,
              y: ZV
            }
          })({
            x: gV,
            y: jV
          }, cV, fV, IV, 120 * sV(XV.viewport) * tV);
          gV += VV.x, jV += VV.y
        }
        return {
          x: eV(gV, 0, Math.max(0, XV.viewport.width - 1)),
          y: eV(jV, 0, Math.max(0, XV.viewport.height - 1)),
          speedRamp: SV
        }
      },
      lV = VV => {
        const XV = (0, LV.m)(VV, .2);
        return 0 !== XV.x || 0 !== XV.y
      },
      EV = (VV, XV) => {
        const PV = (0, LV.m)(VV, .2),
          tV = Math.hypot(PV.x, PV.y);
        if (0 === tV) return {
          x: 0,
          y: 0
        };
        const pV = tV * tV * 1600,
          fV = eV(XV, 0, 100) / 1e3;
        return {
          x: PV.x / tV * pV * fV,
          y: PV.y / tV * pV * fV
        }
      },
      OV = (VV, XV) => "y" === XV ? VV.scrollHeight > VV.clientHeight + 1 : VV.scrollWidth > VV.clientWidth + 1,
      FV = (VV, XV) => {
        if (!OV(VV, XV)) return !1;
        const PV = getComputedStyle(VV),
          tV = "y" === XV ? PV.overflowY : PV.overflowX;
        return "auto" === tV || "scroll" === tV
      },
      KV = (VV, XV, PV) => {
        for (let fV = VV instanceof HTMLElement ? VV : null !== (tV = null === VV || void 0 === VV ? void 0 : VV.parentElement) && void 0 !== tV ? tV : null; fV; fV = fV.parentElement) {
          var tV;
          if (FV(fV, XV)) return fV;
          if (fV === PV) return null
        }
        if (PV) return null;
        const pV = document.scrollingElement;
        return pV instanceof HTMLElement && OV(pV, XV) ? pV : null
      },
      rV = new WeakMap,
      WV = (VV, XV) => {
        const PV = performance.now(),
          tV = rV.get(VV);
        if (tV && tV.axis === XV && PV - tV.atMs < 500 && (!tV.container || tV.container.isConnected)) return tV.container;
        const pV = dV(VV, XV);
        return rV.set(VV, {
          axis: XV,
          atMs: PV,
          container: pV
        }), pV
      },
      dV = (VV, XV) => {
        let PV = FV(VV, XV) ? VV : null,
          tV = PV ? PV.clientWidth * PV.clientHeight : 0;
        for (const pV of VV.querySelectorAll("*")) {
          const VV = pV.clientWidth * pV.clientHeight;
          VV > tV && FV(pV, XV) && (PV = pV, tV = VV)
        }
        return PV
      },
      aV = (VV, XV, PV) => "y" === XV ? PV < 0 ? VV.scrollTop > 0 : VV.scrollTop + VV.clientHeight < VV.scrollHeight - 1 : PV < 0 ? VV.scrollLeft > 0 : VV.scrollLeft + VV.clientWidth < VV.scrollWidth - 1,
      iV = (VV, XV, PV) => {
        "y" === XV ? VV.scrollBy({
          top: PV,
          behavior: "instant"
        }) : VV.scrollBy({
          left: PV,
          behavior: "instant"
        })
      },
      zV = VV => {
        if (!VV || VV === document.scrollingElement) return new DOMRect(0, 0, window.innerWidth, window.innerHeight);
        const XV = VV.getBoundingClientRect(),
          PV = Math.max(0, XV.left),
          tV = Math.max(0, XV.top);
        return new DOMRect(PV, tV, Math.min(window.innerWidth, XV.right) - PV, Math.min(window.innerHeight, XV.bottom) - tV)
      },
      uV = (VV, XV) => VV.left < XV.right && XV.left < VV.right && VV.top < XV.bottom && XV.top < VV.bottom;
    var vV = PV(70),
      DV = PV(1250),
      BV = PV.n(DV),
      QV = PV(1452);
    let oV = 0,
      hV = !1;
    class qV {
      constructor() {
        this.element = null, this.shownKey = "", this.gap = null
      }
      setElement(VV) {
        this.element = VV, this.shownKey = "", this.gap = null
      }
      show(VV) {
        const XV = this.element;
        if (!XV) return;
        const PV = VV ? this.keepOnScreen(XV, VV) : null,
          tV = PV ? `${PV.left},${PV.top},${PV.width},${PV.height}` : "";
        if (tV === this.shownKey) return;
        const pV = "" === this.shownKey;
        this.shownKey = tV, XV.classList.toggle("Visible", null !== PV), PV && (XV.classList.toggle("Snap", pV), XV.style.width = `${PV.width}px`, XV.style.height = `${PV.height}px`, XV.style.transform = `translate(${PV.left}px, ${PV.top}px)`, pV && (XV.offsetWidth, XV.classList.remove("Snap")))
      }
      hide() {
        this.show(null)
      }
      keepOnScreen(VV, XV) {
        var PV;
        const tV = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!hV){hV=!0;const VV=document.createElement("div");VV.setAttribute("aria-hidden","true"),VV.style.cssText="position: fixed; top: 0; left: 0; width: 1rem; height: 0; visibility: hidden; pointer-events: none",document.body.appendChild(VV),new ResizeObserver((()=>{oV++})).observe(VV)}return String(oV)})()}`;
        (null === (PV = this.gap) || void 0 === PV ? void 0 : PV.key) !== tV && (this.gap = {
          px: parseFloat(getComputedStyle(VV).paddingLeft) || 0,
          key: tV
        });
        const pV = this.gap.px + 2,
          fV = Math.max(XV.left, pV),
          IV = Math.max(XV.top, pV),
          SV = Math.min(XV.left + XV.width, window.innerWidth - pV),
          gV = Math.min(XV.top + XV.height, window.innerHeight - pV);
        return SV <= fV || gV <= IV ? XV : {
          left: fV,
          top: IV,
          width: SV - fV,
          height: gV - IV
        }
      }
    }
    const GV = VV => {
      let {
        placer: XV,
        className: PV
      } = VV;
      const tV = (0, vV.useCallback)((VV => {
        XV.setElement(VV)
      }), [XV]);
      return (0, QV.jsx)("div", {
        ref: tV,
        className: BV()("PadReticle", PV),
        "aria-hidden": !0
      })
    };
    var JV = PV(10388);
    const NV = {
      x: 0,
      y: 0,
      visible: !1,
      pressed: !1
    };
    const RV = new class {
      constructor() {
        this.state = NV, this.listeners = new Set
      }
      get() {
        return this.state
      }
      set(VV) {
        if (XV = this.state, PV = VV, (XV.visible || PV.visible) && (XV.visible !== PV.visible || XV.x !== PV.x || XV.y !== PV.y || XV.pressed !== PV.pressed)) {
          var XV, PV;
          this.state = VV;
          for (const XV of this.listeners) XV(VV)
        }
      }
      hide() {
        this.set(NV)
      }
      subscribe(VV) {
        return this.listeners.add(VV), () => {
          this.listeners.delete(VV)
        }
      }
    };
    var MV = PV(10400);
    const AV = (VV, XV) => {
        let {
          kind: PV,
          holding: tV,
          hasPress: pV,
          hasBack: fV,
          slotHasItem: IV
        } = XV;
        switch (VV) {
          case "primary":
            return "slot" === PV ? "slotPrimary" : "recipe" === PV || "button" === PV ? pV ? "pressPrimary" : "click" : "textField" === PV ? "openKeyboard" : null;
          case "secondary":
            return "slot" === PV ? "slotSecondary" : "button" !== PV && "recipe" !== PV || !pV ? null : "pressSecondary";
          case "quickMove":
            return "slot" === PV && IV ? "slotQuickMove" : null;
          case "hotbarSwap":
            return "slot" === PV && IV && !tV ? "hotbarPick" : null;
          case "openButton":
            return "close";
          case "back":
            return tV ? "cancel" : fV ? "pressBack" : "close"
        }
      },
      yV = VV => {
        const XV = [];
        if (VV.hotbarPicking) return XV.push({
          actions: ["inventoryPrimary", "inventoryHotbarSwap"],
          labelKey: "inventorySwapHere"
        }), XV.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryCancel"
        }), XV;
        if (VV.holding) "slot" === VV.kind ? (XV.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryPlace"
        }), XV.push({
          actions: ["inventorySecondary"],
          labelKey: "inventoryPlaceOne"
        })) : "textField" === VV.kind && XV.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryType"
        }), XV.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryPutBack"
        }), XV.push({
          actions: ["inventoryDrop"],
          labelKey: "inventoryDrop"
        }), VV.openButtonCloses && XV.push({
          actions: ["inventory"],
          labelKey: "inventoryClose"
        });
        else {
          var PV;
          "slot" === VV.kind && VV.slotHasItem ? (XV.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryTake"
          }), XV.push({
            actions: ["inventorySecondary"],
            labelKey: "inventoryTakeHalf"
          }), XV.push({
            actions: ["inventoryQuickMove"],
            labelKey: VV.quickMoveToHotbar ? "inventoryToHotbar" : "inventoryQuickMove"
          }), XV.push({
            actions: ["inventoryHotbarSwap"],
            labelKey: "inventoryHotbarSwap"
          }), XV.push({
            actions: ["inventoryDrop"],
            labelKey: "inventoryDrop"
          })) : "button" !== VV.kind && "recipe" !== VV.kind || !VV.pressHints ? "button" === VV.kind || "recipe" === VV.kind ? XV.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventorySelect"
          }) : "textField" === VV.kind && XV.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryType"
          }) : (VV.pressHints.primary && XV.push({
            actions: ["inventoryPrimary"],
            labelKey: VV.pressHints.primary
          }), VV.pressHints.secondary && XV.push({
            actions: ["inventorySecondary"],
            labelKey: VV.pressHints.secondary
          }));
          const tV = null === (PV = VV.pressHints) || void 0 === PV ? void 0 : PV.back;
          tV && XV.push({
            actions: ["inventoryClose"],
            labelKey: tV
          });
          const pV = [];
          VV.openButtonCloses && pV.push("inventory"), tV || pV.push("inventoryClose"), pV.length > 0 && XV.push({
            actions: pV,
            labelKey: "inventoryClose"
          })
        }
        return XV.push({
          actions: ["inventoryPanelPrevious", "inventoryPanelNext"],
          labelKey: "inventoryPanels"
        }), VV.hasCategories ? XV.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryCategory"
        }) : VV.hasList && XV.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryPage"
        }), XV
      };
    var xV = PV(10404),
      HV = PV(3652);
    class mV {
      constructor(VV) {
        this.probes = VV, this.byContainer = new Map, this.byParent = new Map
      }
      find(VV, XV) {
        const PV = KV(VV, "y", XV);
        if (!PV) return null;
        let tV = this.byContainer.get(PV);
        return tV || (this.probes.push({
          element: PV,
          rect: tX(PV.getBoundingClientRect())
        }), tV = {
          container: PV,
          box: zV(PV),
          group: PX(PV)
        }, this.byContainer.set(PV, tV)), tV
      }
      findForParent(VV, XV) {
        let PV = this.byParent.get(VV);
        return void 0 === PV && (PV = this.find(VV, XV), this.byParent.set(VV, PV)), PV
      }
    }
    const VX = new WeakMap;
    let XX = 0;
    const PX = VV => {
        let XV = VX.get(VV);
        return XV || (XV = "el:" + XX++, VX.set(VV, XV)), XV
      },
      tX = VV => ({
        left: VV.left,
        top: VV.top,
        width: VV.width,
        height: VV.height
      }),
      pX = VV => VV.width > 0 && VV.height > 0,
      fX = (VV, XV) => pX(VV) && VV.left + VV.width > 0 && VV.top + VV.height > 0 && VV.left < XV.width && VV.top < XV.height,
      IX = (VV, XV, PV) => {
        const tV = VV.top + VV.height / 2;
        return fX(VV, XV) && (!PV || tV >= PV.top && tV <= PV.bottom)
      },
      SX = VV => ({
        x: VV.left + VV.width / 2,
        y: VV.top + VV.height / 2
      }),
      gX = (VV, XV, PV) => VV < 0 ? PV >= 0 ? 0 : XV - 1 : ((VV + PV) % XV + XV) % XV,
      jX = VV => "Left" === VV || "Right" === VV,
      ZX = (VV, XV, PV) => {
        const tV = jX(PV),
          pV = tV ? VV.top : VV.left,
          fV = tV ? VV.height : VV.width,
          IV = tV ? XV.top : XV.left,
          SV = tV ? XV.height : XV.width,
          gV = Math.max(0, Math.max(IV - (pV + fV), pV - (IV + SV)));
        return fV > 1.5 * SV ? {
          gap: gV,
          offset: Math.max(0, IV - pV) + .1 * Math.max(0, pV - IV)
        } : {
          gap: gV,
          offset: Math.abs(IV + SV / 2 - (pV + fV / 2))
        }
      },
      cX = (VV, XV, PV) => {
        const tV = ((VV, XV, PV) => {
          const tV = SX(VV),
            pV = SX(XV),
            fV = jX(PV) ? Math.min(VV.width, XV.width) / 4 : Math.min(VV.height, XV.height) / 4;
          switch (PV) {
            case "Right":
              return pV.x - tV.x >= fV ? Math.max(0, XV.left - (VV.left + VV.width)) : null;
            case "Left":
              return tV.x - pV.x >= fV ? Math.max(0, VV.left - (XV.left + XV.width)) : null;
            case "Down":
              return pV.y - tV.y >= fV ? Math.max(0, XV.top - (VV.top + VV.height)) : null;
            case "Up":
              return tV.y - pV.y >= fV ? Math.max(0, VV.top - (XV.top + XV.height)) : null
          }
        })(VV, XV, PV);
        if (null === tV) return null;
        const pV = ZX(VV, XV, PV);
        return tV + 3 * pV.gap + .5 * pV.offset
      },
      bX = (VV, XV) => XV.visible || null !== XV.scrollGroup && XV.scrollGroup === VV.scrollGroup,
      kX = (VV, XV, PV, tV) => {
        let pV = null,
          fV = 1 / 0;
        for (const IV of XV) {
          if (IV.key === VV.key || !bX(VV, IV) || !tV(IV)) continue;
          const XV = cX(VV.rect, IV.rect, PV);
          null !== XV && XV < fV && (pV = IV, fV = XV)
        }
        return pV
      },
      LX = (VV, XV, PV) => {
        const tV = kX(VV, XV, PV, (() => !0));
        if (!tV || jX(PV) || null === VV.scrollGroup || tV.scrollGroup === VV.scrollGroup) return tV;
        const pV = kX(VV, XV, PV, (XV => 0 === ZX(VV.rect, XV.rect, PV).gap));
        return null !== pV && void 0 !== pV ? pV : tV
      },
      TX = (VV, XV, PV) => {
        let tV = null,
          pV = 1 / 0;
        for (const fV of XV) {
          if (!fV.visible || PV && !PV(fV)) continue;
          const XV = SX(fV.rect),
            IV = Math.hypot(XV.x - VV.x, XV.y - VV.y);
          IV < pV && (tV = fV, pV = IV)
        }
        return tV
      },
      wX = VV => {
        const {
          rect: XV,
          clip: PV
        } = VV;
        if (!PV) return XV;
        const tV = Math.max(XV.left, PV.left),
          pV = Math.max(XV.top, PV.top);
        return {
          left: tV,
          top: pV,
          width: Math.min(XV.left + XV.width, PV.left + PV.width) - tV,
          height: Math.min(XV.top + XV.height, PV.top + PV.height) - pV
        }
      },
      nX = (VV, XV) => XV.x >= VV.left && XV.x < VV.left + VV.width && XV.y >= VV.top && XV.y < VV.top + VV.height,
      eX = (VV, XV) => {
        let PV = null,
          tV = 1 / 0;
        for (const pV of XV) {
          const XV = wX(pV);
          (pV.visible || pV.clip) && nX(XV, VV) && (XV.width * XV.height < tV && (PV = pV, tV = XV.width * XV.height))
        }
        return PV
      },
      sX = VV => {
        let XV = null;
        for (const PV of VV) {
          if (!PV.visible) continue;
          if (!XV) {
            XV = PV;
            continue
          }
          const VV = Math.min(XV.rect.height, PV.rect.height) / 2,
            tV = PV.rect.top - XV.rect.top;
          (tV < -VV || Math.abs(tV) <= VV && PV.rect.left < XV.rect.left) && (XV = PV)
        }
        return XV
      },
      YX = (VV, XV, PV, tV, pV) => {
        const fV = pV % XV,
          IV = Math.floor(pV / XV);
        return {
          left: VV.left + fV * PV,
          top: VV.top + IV * tV,
          width: VV.width,
          height: VV.height
        }
      },
      UX = ".EntireInventoryWrapper .Inventory, .HotBarGameItemsContainer",
      CX = ".LazyLoadedItemWrapper",
      lX = ["[data-inven-idx]", "[data-recipe-key]", "[role=button]", "button", "input:not([type=hidden])", "textarea", ".CreativeCategoryTab", ".CreativeCategoryDropdownButton", ".CreativeCategoryDropdownOption", "[data-craft-ingredient]"].join(","),
      EX = [
        ["hotbar", ".HotBarGameItemsContainer"],
        ["gameButtons", ".ClientGameInventoryButtons"],
        ["categories", ".CreativeCategoryRail"],
        ["recipe", ".CraftableInfo"],
        ["armour", ".ArmourItemSlots"],
        ["main", ".InvenBodyRight"],
        ["left", ".InvenLeftSide"]
      ],
      OX = ["gameButtons", "categories", "left", "recipe", "armour", "main", "hotbar"],
      FX = VV => VV.hasAttribute("data-inven-idx") ? "slot" : VV.hasAttribute("data-recipe-key") ? "recipe" : VV.hasAttribute("data-craft-ingredient") || (0, HV.x)(VV) ? "info" : (0, JV.H)(VV) ? "textField" : "button",
      KX = (VV, XV) => "slot" === XV ? Number(VV.getAttribute("data-inven-idx")) : null,
      rX = VV => VV.matches(CX) ? VV.querySelector(lX) : VV,
      WX = VV => {
        var XV, PV;
        return {
          element: VV,
          recipe: null !== (XV = VV && (null === (PV = rX(VV)) || void 0 === PV ? void 0 : PV.getAttribute("data-recipe-key"))) && void 0 !== XV ? XV : null
        }
      },
      dX = VV => {
        const XV = rX(VV);
        if (!XV) return {
          kind: "pending",
          idx: null
        };
        const PV = FX(XV);
        return {
          kind: PV,
          idx: KX(XV, PV)
        }
      },
      aX = VV => {
        const XV = [];
        for (const [PV, tV] of EX) {
          VV.matches(tV) && XV.push([PV, VV]);
          for (const pV of VV.querySelectorAll(tV)) XV.push([PV, pV])
        }
        return XV
      },
      iX = (VV, XV) => {
        for (const [PV, tV] of VV)
          if (tV.contains(XV)) return PV;
        return "other"
      },
      zX = (VV, XV, PV, tV, pV, fV, IV, SV) => {
        var gV;
        const jV = VV.children,
          ZV = tX(jV[0].getBoundingClientRect()),
          cV = [{
            element: jV[0],
            rect: ZV
          }];
        if (fV.push(cV[0]), 0 === ZV.width || 0 === ZV.height) return;
        let bV = 1;
        for (; bV < jV.length && Math.abs(jV[bV].getBoundingClientRect().top - ZV.top) < 1;) bV++;
        const kV = VV => {
            const XV = {
              element: jV[VV],
              rect: tX(jV[VV].getBoundingClientRect())
            };
            return fV.push(XV), cV.push(XV), XV.rect
          },
          LV = bV > 1 ? kV(1).left - ZV.left : ZV.width,
          TV = jV.length > bV ? kV(bV).top - ZV.top : ZV.height,
          wV = IV.find(VV, XV);
        let nV = null;
        if (wV) {
          var eV;
          const {
            container: VV,
            box: XV
          } = wV;
          nV = null !== (eV = SV.get(VV)) && void 0 !== eV ? eV : null, nV || (nV = {
            top: VV.scrollTop,
            left: VV.scrollLeft,
            box: XV,
            viewport: tV,
            targets: [],
            probes: [],
            holdsOthers: !1
          }, SV.set(VV, nV)), nV.probes.push(...cV)
        }
        const sV = pV.length;
        for (let lV = 0; lV < jV.length; lV++) {
          var YV, UV, CV;
          const VV = jV[lV],
            XV = YX(ZV, bV, LV, TV, lV),
            fV = VV.firstElementChild ? VV.querySelector(lX) : null,
            IV = fV ? FX(fV) : "pending";
          pV.push({
            key: PX(VV),
            rect: XV,
            panel: PV,
            scrollGroup: null !== (YV = null === wV || void 0 === wV ? void 0 : wV.group) && void 0 !== YV ? YV : null,
            visible: IX(XV, tV, null === wV || void 0 === wV ? void 0 : wV.box),
            clip: null !== (UV = null === wV || void 0 === wV ? void 0 : wV.box) && void 0 !== UV ? UV : null,
            element: VV,
            kind: IV,
            idx: fV ? KX(fV, IV) : null,
            scrollContainer: null !== (CV = null === wV || void 0 === wV ? void 0 : wV.container) && void 0 !== CV ? CV : null
          })
        }
        null === (gV = nV) || void 0 === gV || gV.targets.push(...pV.slice(sV))
      },
      uX = VV => VV instanceof Element && null !== VV.closest(CX),
      vX = VV => null !== VV.scrollContainer && uX(VV.element);
    class DX {
      constructor() {
        this.latched = null, this.presses = 0
      }
      press(VV, XV, PV, tV) {
        this.latched = {
          source: VV,
          focusKey: XV,
          sinceMs: PV,
          hold: {
            id: ++this.presses,
            holdMs: tV
          }
        }
      }
      update(VV, XV, PV) {
        const tV = this.latched;
        return tV ? VV && XV === tV.focusKey ? PV - tV.sinceMs < tV.hold.holdMs ? null : (this.latched = null, tV.source) : (this.latched = null, null) : null
      }
      getHold() {
        var VV, XV;
        return null !== (VV = null === (XV = this.latched) || void 0 === XV ? void 0 : XV.hold) && void 0 !== VV ? VV : null
      }
      reset() {
        this.latched = null
      }
    }
    var BX = PV(10410);
    const QX = {
        kind: "none"
      },
      oX = VV => ({
        x: VV.clientX,
        y: VV.clientY
      }),
      hX = () => 2 * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
    class qX {
      constructor() {
        this.hovered = QX, this.signature = "", this.holding = !1, this.lastPoint = {
          clientX: 0,
          clientY: 0
        }
      }
      sync(VV, XV, PV, tV, pV) {
        const fV = null !== XV ? {
            kind: "slot",
            idx: XV
          } : PV ? {
            kind: "element",
            element: PV
          } : QX,
          IV = `${pV}|${Math.round(tV.clientX)},${Math.round(tV.clientY)}`,
          SV = (gV = this.hovered, jV = fV, "slot" === gV.kind && "slot" === jV.kind ? gV.idx === jV.idx : "element" === gV.kind && "element" === jV.kind ? gV.element === jV.element : gV.kind === jV.kind);
        var gV, jV;
        if (SV && IV === this.signature) return;
        const ZV = !SV || pV !== this.holding || "" === this.signature;
        this.signature = IV, this.holding = pV, this.lastPoint = tV;
        const cV = this.hovered;
        if (this.hovered = fV, "slot" === fV.kind) return this.leaveElement(cV, null, tV), void(ZV ? VV.hover(fV.idx, tV) : VV.moveTo(tV));
        if (SV) return void("element" === fV.kind ? (0, JV.n)(fV.element, fV.element, oX(tV)) : VV.hover(null, tV));
        VV.hover(null, tV);
        const bV = "element" === fV.kind ? fV.element : null;
        "element" === cV.kind ? (0, JV.n)(cV.element, bV, oX(tV)) : bV && (0, JV.n)(null, bV, oX(tV))
      }
      invalidate() {
        this.signature = ""
      }
      clear(VV) {
        const XV = this.hovered;
        this.hovered = QX, this.signature = "", "none" !== XV.kind && (this.leaveElement(XV, null, this.lastPoint), VV && "slot" === XV.kind && VV.hover(null, this.lastPoint))
      }
      leaveElement(VV, XV, PV) {
        "element" === VV.kind && (0, JV.n)(VV.element, XV, oX(PV))
      }
    }
    class GX {
      constructor() {
        this.lastTiltedMs = -1 / 0
      }
      update(VV, XV) {
        lV(VV) && (this.lastTiltedMs = XV)
      }
      allowsClick(VV) {
        return VV - this.lastTiltedMs > 150
      }
    }
    class JX {
      constructor() {
        this.remainder = 0, this.container = null
      }
      isScrolling(VV) {
        return 0 !== (0, LV.m)(VV, .2).y
      }
      step(VV, XV, PV) {
        VV !== this.container && (this.container = VV, this.remainder = 0);
        const tV = EV(XV, PV).y;
        if (0 === tV) return this.remainder = 0, !1;
        const pV = this.remainder + tV,
          fV = Math.trunc(pV);
        if (this.remainder = pV - fV, 0 === fV) return !1;
        const IV = VV.scrollTop;
        return VV.scrollTop = IV + fV, VV.scrollTop !== IV
      }
      current() {
        var VV;
        return null !== (VV = this.container) && void 0 !== VV && VV.isConnected ? this.container : null
      }
      reset() {
        this.remainder = 0, this.container = null
      }
    }
    var NX = PV(10418);
    const RX = "[data-pad-inventory-default]",
      MX = ".HotBarGameItemsContainer .InvenItem.Selected",
      AX = {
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
      yX = [
        ["primary", "inventoryPrimary"],
        ["secondary", "inventorySecondary"],
        ["quickMove", "inventoryQuickMove"],
        ["hotbarSwap", "inventoryHotbarSwap"],
        ["back", "inventoryClose"],
        ["openButton", "inventory"]
      ],
      xX = ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryHotbarSwap", "inventoryClose", "inventoryDrop"],
      HX = ["inventoryPanelPrevious", "inventoryPanelNext", "menuPageUp", "menuPageDown"],
      mX = [...xX, ...HX],
      VP = () => {
        return VV = (0, ZV.k)("inventory"), !mX.map(ZV.k).includes(VV) && !(0, LV.K)(VV);
        var VV
      },
      XP = new Set(["slotPrimary", "slotSecondary", "slotQuickMove", "pressPrimary", "pressSecondary", "openKeyboard"]),
      PP = (VV, XV) => {
        const PV = !(null === XV || void 0 === XV || !XV.isHolding());
        return function(VV, XV) {
          const PV = VV.find((VV => VV.visible && XV(VV)));
          if (PV) return PV;
          for (var tV = arguments.length, pV = new Array(tV > 2 ? tV - 2 : 0), fV = 2; fV < tV; fV++) pV[fV - 2] = arguments[fV];
          for (const IV of pV) {
            const XV = sX(VV.filter(IV));
            if (XV) return XV
          }
          return sX(VV)
        }(VV, (VV => {
          const {
            element: XV
          } = VV;
          return XV.matches(RX) || null !== XV.querySelector(RX) || XV.matches(MX)
        }), (VV => "slot" === VV.kind ? PV || null !== VV.idx && !(null === XV || void 0 === XV || !XV.hasItemAt(VV.idx)) : "recipe" === VV.kind || "pending" === VV.kind), (VV => "slot" === VV.kind || "button" === VV.kind))
      };
    class tP {
      constructor() {
        this.set = null, this.observer = new MutationObserver((VV => {
          VV.some((VV => !uX(VV.target))) && (this.set = null)
        })), this.invalidate = () => {
          this.set = null
        }, this.onScroll = VV => {
          this.scrolled(VV.target)
        }
      }
      get() {
        if (!this.set) {
          this.set = (() => {
            const VV = [],
              XV = [];
            let PV = !1;
            const tV = {
                width: window.innerWidth,
                height: window.innerHeight
              },
              pV = new Map,
              fV = new mV(XV);
            for (const cV of document.querySelectorAll(UX)) {
              const ZV = aX(cV);
              PV ||= null !== cV.querySelector(".CreativeCategoryTab");
              for (const PV of cV.querySelectorAll(`${CX}:first-child`)) {
                const IV = PV.parentElement;
                zX(IV, cV, iX(ZV, IV), tV, VV, XV, fV, pV)
              }
              for (const PV of cV.querySelectorAll(lX)) {
                var IV, SV, gV, jV;
                if (PV.closest(CX) || PV.closest("[data-pad-ignore]")) continue;
                const bV = null === (IV = PV.parentElement) || void 0 === IV ? void 0 : IV.closest(lX);
                if (bV && cV.contains(bV)) continue;
                const kV = FX(PV),
                  LV = KX(PV, kV);
                if (-1 === LV) continue;
                const TV = tX(PV.getBoundingClientRect());
                XV.push({
                  element: PV,
                  rect: TV
                });
                const wV = fV.findForParent(PV.parentElement, cV),
                  nV = wV && !pV.has(wV.container) ? wV : null;
                (nV ? pX(TV) : fX(TV, tV)) && VV.push({
                  key: PX(PV),
                  rect: TV,
                  panel: iX(ZV, PV),
                  scrollGroup: null !== (SV = null === nV || void 0 === nV ? void 0 : nV.group) && void 0 !== SV ? SV : null,
                  visible: IX(TV, tV, null === nV || void 0 === nV ? void 0 : nV.box),
                  clip: null !== (gV = null === nV || void 0 === nV ? void 0 : nV.box) && void 0 !== gV ? gV : null,
                  element: PV,
                  kind: kV,
                  idx: LV,
                  scrollContainer: null !== (jV = null === nV || void 0 === nV ? void 0 : nV.container) && void 0 !== jV ? jV : null
                })
              }
            }
            for (const [cV, bV] of pV) bV.holdsOthers = XV.some((VV => VV.element !== cV && cV.contains(VV.element) && !VV.element.closest(CX)));
            const ZV = new Map;
            for (const cV of VV) ZV.set(cV.element, cV);
            return {
              targets: VV,
              byElement: ZV,
              hasCategories: PV,
              probes: XV,
              scrollers: pV
            }
          })(), this.observer.disconnect();
          for (const VV of document.querySelectorAll(UX)) this.observer.observe(VV, {
            childList: !0,
            subtree: !0,
            attributes: !0,
            attributeFilter: ["class", "disabled", "aria-disabled", "tabindex", "data-inven-idx"]
          })
        }
        return this.set
      }
      scrolled(VV) {
        !this.set || VV instanceof Element && ((VV, XV) => {
          const PV = VV.scrollers.get(XV);
          if (!PV || PV.holdsOthers || XV.scrollLeft !== PV.left) return !1;
          const tV = XV.scrollTop - PV.top;
          if (0 === tV) return !0;
          PV.top = XV.scrollTop;
          for (const pV of PV.probes) pV.rect.top -= tV;
          for (const pV of PV.targets) pV.rect.top -= tV, pV.visible = IX(pV.rect, PV.viewport, PV.box);
          return !0
        })(this.set, VV) || (this.set = null)
      }
      revalidate() {
        this.set && this.set.probes.some((VV => {
          return XV = VV.rect, PV = VV.element.getBoundingClientRect(), !(XV.left === PV.left && XV.top === PV.top && XV.width === PV.width && XV.height === PV.height);
          var XV, PV
        })) && (this.set = null)
      }
      disconnect() {
        this.observer.disconnect(), this.set = null
      }
    }
    const pP = new class {
        constructor() {
          this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(LV.E.map((VV => [VV, (0, TV.e)(LV.H)]))), this.stickRepeat = new LV.e((0, TV.e)(LV.ob)), this.pageUpTimer = (0, TV.e)(LV.ib), this.pageDownTimer = (0, TV.e)(LV.ib), this.stickGate = new UV, this.pointer = null, this.activePress = null, this.dropLatch = new DX, this.scroller = new JX, this.scrollStickClick = new GX, this.hover = new qX, this.lastRealPointer = null, this.placeAfterCategory = null, this.hotbarPick = null, this.ring = new qV, this.targets = new tP, this.hasCategories = !1, this.wasShowing = !1, this.state = BX.b, this.isActive = () => (0, xV.h)(), this.isShowing = () => "inventory" === cV.d.getActiveConsumerName() && (0, kV.l)(), this.getState = () => this.state, this.isSteppingSlots = () => this.isShowing() && null === this.pointer, this.onDeactivate = () => {
            this.endInteraction((0, xV.f)()), (0, xV.h)() || this.forgetSurface()
          }, this.forgetSurface = () => {
            var VV;
            this.reopenSlotIdx = null !== (VV = this.focused ? dX(this.focused).idx : null) && void 0 !== VV ? VV : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, xV.r)(), this.panelMemory.clear(), this.targets.disconnect()
          }, this.onFrame = VV => {
            (0, SV.unstable_batchedUpdates)((() => {
              this.frame(VV)
            }))
          }, this.shouldBlockRealPointer = VV => VV.isTrusted && !(0, nV.q)(VV) && this.isShowing(), this.noteRealPointer = VV => {
            VV instanceof MouseEvent && VV.isTrusted && !(0, nV.q)(VV) && (this.lastRealPointer ??= {
              x: 0,
              y: 0
            }, this.lastRealPointer.x = VV.clientX, this.lastRealPointer.y = VV.clientY)
          }, this.wakePressActs = VV => {
            var XV;
            return VV === (0, ZV.k)("inventoryClose") ? !(null !== (XV = (0, xV.f)()) && void 0 !== XV && XV.isHolding()) : !(VV !== (0, ZV.k)("inventory") || !VP()) || ((0, LV.K)(VV) ? this.isNavButton(VV) : HX.some((XV => (0, ZV.k)(XV) === VV)))
          }
        }
        frame(VV) {
          var XV, PV, tV, pV, fV;
          const IV = (0, xV.f)();
          if (!(0, kV.l)()) return void(this.wasShowing && (this.endInteraction(IV), this.rehoverRealPointer()));
          this.wasShowing = !0, this.applyFocusRequest(), VV.wokeDevice && this.focusWakePointer(!(null === IV || void 0 === IV || !IV.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, bV.j)().inventoryNavigation || this.pointer || this.engagePointer();
          const SV = performance.now();
          this.handleNavigation(VV, SV), this.handlePanels(VV), this.handlePaging(VV, SV), this.handleScroll(VV), this.handleButtons(VV, SV, IV), this.applyFocusRequest(), this.pointer && this.hoverAtPointer();
          const gV = this.ensureFocus(),
            jV = this.focusContext(IV);
          this.ring.show(gV);
          const cV = "slot" === jV.kind ? jV.idx : null,
            LV = null !== (XV = null === (PV = jV.actionElement) || void 0 === PV ? void 0 : PV.querySelector(".DoCraftItem")) && void 0 !== XV ? XV : jV.actionElement;
          this.pointer ? (this.hover.sync(IV, cV, LV, ((VV, XV) => {
            const PV = XV ? hX() : 0;
            return {
              clientX: VV.x - PV,
              clientY: VV.y - PV
            }
          })(this.pointer, jV.holding), jV.holding), RV.set({
            x: this.pointer.x,
            y: this.pointer.y,
            visible: !0,
            pressed: VV.isHeld((0, ZV.k)("inventoryPrimary"))
          })) : gV && this.focused && this.hover.sync(IV, cV, LV, ((VV, XV) => {
            if (!XV) return {
              clientX: VV.left + VV.width - 10,
              clientY: VV.top + VV.height / 2 - 10
            };
            const PV = hX();
            return {
              clientX: VV.left + VV.width / 2 - PV,
              clientY: VV.top + VV.height / 2 - PV
            }
          })(gV, jV.holding), jV.holding), this.publishState({
            showing: !0,
            kind: jV.kind,
            holding: jV.holding,
            slotHasItem: jV.slotHasItem,
            pressHints: null !== (tV = null === (pV = jV.press) || void 0 === pV ? void 0 : pV.hints) && void 0 !== tV ? tV : null,
            hasCategories: this.hasCategories,
            hasList: !!this.focusTarget && vX(this.focusTarget),
            openButtonCloses: VP(),
            steppingSlots: null === this.pointer,
            quickMoveToHotbar: "slot" === jV.kind && !(null === (fV = jV.actionElement) || void 0 === fV || !fV.closest(".CreativeItemSlots")),
            dropStackHold: this.dropLatch.getHold(),
            hotbarPicking: null !== this.hotbarPick
          })
        }
        focusWakePointer(VV) {
          var XV;
          const PV = (0, kV.d)();
          if (!PV) return;
          this.targets.revalidate();
          const tV = this.getTargets().targets;
          this.setFocus(null !== (XV = eX(PV, tV)) && void 0 !== XV ? XV : VV ? TX(PV, tV, (VV => {
            let {
              rect: XV
            } = VV;
            const tV = Math.max(XV.left - PV.x, 0, PV.x - (XV.left + XV.width)),
              pV = Math.max(XV.top - PV.y, 0, PV.y - (XV.top + XV.height));
            return Math.hypot(tV, pV) <= Math.min(XV.width, XV.height) / 2
          })) : null, !1), "cursor" === (0, bV.j)().inventoryNavigation && (this.pointer = {
            x: PV.x,
            y: PV.y,
            speedRamp: 0
          })
        }
        rehoverRealPointer() {
          const VV = this.lastRealPointer;
          if (!VV || "keyboardMouse" !== gV.b.get("activeInputDevice")) return;
          const XV = document.elementFromPoint(VV.x, VV.y);
          XV && (0, JV.n)(null, XV, VV)
        }
        endInteraction(VV) {
          this.wasShowing = !1, this.hotbarPick = null, this.releasePress(), this.dropLatch.reset(), this.scroller.reset();
          for (const XV of this.dpadTimers.values()) XV.reset();
          this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(VV), this.ring.hide(), this.releasePointer(), this.publishState(BX.b)
        }
        getTargets() {
          const VV = this.targets.get();
          return this.hasCategories = VV.hasCategories, VV
        }
        currentTarget() {
          var VV;
          return this.focused && null !== (VV = this.getTargets().byElement.get(this.focused)) && void 0 !== VV ? VV : null
        }
        readFocusRect() {
          const VV = this.focused;
          if (null === VV || void 0 === VV || !VV.isConnected || !VV.closest(UX)) return null;
          const XV = VV.getBoundingClientRect();
          return XV.width > 0 && XV.height > 0 ? {
            left: XV.left,
            top: XV.top,
            width: XV.width,
            height: XV.height
          } : null
        }
        ensureFocus() {
          const VV = this.readFocusRect();
          if (VV || this.pointer) return VV;
          const {
            targets: XV,
            byElement: PV
          } = this.getTargets();
          let tV = null,
            pV = !1;
          if (this.lastRect) tV = TX(SX(this.lastRect), XV);
          else {
            var fV, IV;
            const VV = ((VV, XV) => {
                const PV = document.querySelector(".EntireInventoryWrapper [data-pad-inventory-start]");
                return PV ? PP(VV.filter((VV => PV.contains(VV.element))), XV) : null
              })(XV, (0, xV.f)()),
              SV = XV.find((VV => null !== VV.idx && VV.idx === this.reopenSlotIdx)),
              gV = document.querySelector(MX);
            pV = null !== VV || void 0 !== SV, tV = null !== (fV = null !== (IV = null !== VV && void 0 !== VV ? VV : SV) && void 0 !== IV ? IV : gV && PV.get(gV)) && void 0 !== fV ? fV : sX(XV)
          }
          return this.setFocus(tV, pV), this.lastRect
        }
        setFocus(VV) {
          let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          VV && (this.focused = VV.element, this.focusTarget = VV, this.panelMemory.set(VV.panel, VV.element), XV && VV.scrollContainer && ((VV, XV) => {
            const PV = VV.getBoundingClientRect(),
              tV = zV(XV),
              pV = XV.scrollTop;
            return PV.top < tV.top ? XV.scrollTop -= tV.top - PV.top : PV.bottom > tV.bottom && (XV.scrollTop += PV.bottom - tV.bottom), XV.scrollTop !== pV
          })(VV.element, VV.scrollContainer) && this.targets.invalidate(), this.lastRect = this.readFocusRect(), this.followFocusJump())
        }
        followFocusJump() {
          if (this.pointer)
            if ("cursor" === (0, bV.j)().inventoryNavigation) {
              if (this.lastRect) {
                const VV = SX(this.lastRect);
                this.pointer = {
                  x: VV.x,
                  y: VV.y,
                  speedRamp: 0
                }
              }
            } else this.releasePointer()
        }
        engagePointer() {
          const VV = this.lastRect ? SX(this.lastRect) : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          };
          this.pointer = {
            x: VV.x,
            y: VV.y,
            speedRamp: 0
          }
        }
        releasePointer() {
          this.pointer = null, RV.hide()
        }
        hoverAtPointer() {
          var VV;
          const XV = eX(this.pointer, this.getTargets().targets);
          this.focusTarget = XV, (null === XV || void 0 === XV ? void 0 : XV.element) !== this.focused && (this.focused = null !== (VV = null === XV || void 0 === XV ? void 0 : XV.element) && void 0 !== VV ? VV : null, XV && (this.panelMemory.set(XV.panel, XV.element), this.lastRect = this.readFocusRect()))
        }
        moveCursor(VV, XV) {
          const PV = this.focusTarget,
            tV = PV && (0, bV.j)().cursorMagnetism ? SX(wX(PV)) : null;
          this.pointer = CV(this.pointer, {
            stick: VV.leftStick,
            moveDeadzone: (0, bV.j)().moveDeadzone,
            dpad: XV,
            dtMs: VV.dtMs,
            cursorSpeedPercent: (0, bV.j)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: {
              overInteractive: !1,
              magnetTarget: tV
            }
          })
        }
        move(VV) {
          this.targets.revalidate();
          const XV = this.currentTarget();
          XV && this.setFocus(LX(XV, this.getTargets().targets, VV))
        }
        step(VV) {
          const XV = this.pointer;
          if (XV && (this.releasePointer(), !this.focused)) return this.targets.revalidate(), void this.setFocus(((VV, XV, PV) => {
            var tV;
            const pV = {
              key: "",
              rect: {
                left: VV.x,
                top: VV.y,
                width: 0,
                height: 0
              },
              panel: "",
              scrollGroup: null,
              visible: !0,
              clip: null
            };
            return null !== (tV = LX(pV, XV, PV)) && void 0 !== tV ? tV : TX(VV, XV)
          })(XV, this.getTargets().targets, VV));
          this.move(VV)
        }
        isNavButton(VV) {
          return !xX.some((XV => (0, ZV.k)(XV) === VV)) && !(VV === (0, ZV.k)("inventory") && VP())
        }
        handleNavigation(VV, XV) {
          const PV = (0, bV.j)().inventoryNavigation,
            tV = {
              x: 0,
              y: 0
            };
          let pV = null;
          for (const gV of LV.E) {
            const fV = this.isNavButton(gV) && VV.isHeld(gV);
            fV && (tV.x += AX[gV].x, tV.y += AX[gV].y), this.dpadTimers.get(gV).update(fV, XV) && "cursor" !== PV && (pV ??= gV)
          }
          const fV = this.stickGate.update(VV.leftStick, (0, bV.j)().moveDeadzone);
          if (pV && (this.step(pV), this.stickGate.lock()), "slot" !== PV) {
            const XV = ((VV, XV, PV, tV) => "hybrid" !== VV ? "cursor" === VV : !tV && (XV || PV))(PV, null !== this.pointer, fV, null !== pV);
            return XV && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(VV, "cursor" === PV ? tV : {
              x: 0,
              y: 0
            }))
          }
          const IV = (0, LV.m)(VV.leftStick, (0, bV.j)().moveDeadzone),
            SV = this.stickRepeat.update(fV ? (0, LV.qb)(IV) : null, XV);
          SV && this.move(SV)
        }
        applyCategoryPlace() {
          const VV = this.placeAfterCategory;
          if (!VV) return;
          this.placeAfterCategory = null, this.targets.invalidate();
          const XV = TX(SX(VV.rect), this.getTargets().targets, (XV => XV.scrollGroup === VV.scrollGroup));
          this.setFocus(XV, !1)
        }
        applyFocusRequest() {
          const VV = (0, xV.r)();
          VV && (this.targets.invalidate(), this.setFocus((0, xV.b)(this.getTargets().targets, VV)))
        }
        handlePanels(VV) {
          var XV, PV, tV;
          const pV = VV.wasPressed((0, ZV.k)("inventoryPanelPrevious")),
            fV = VV.wasPressed((0, ZV.k)("inventoryPanelNext"));
          if (!pV && !fV) return;
          const {
            targets: IV
          } = this.getTargets(), SV = (gV = ((VV, XV) => {
            const PV = [];
            for (const pV of VV) pV.visible && !PV.includes(pV.panel) && PV.push(pV.panel);
            const tV = VV => {
              const tV = XV.indexOf(VV);
              return -1 === tV ? XV.length + PV.indexOf(VV) : tV
            };
            return PV.sort(((VV, XV) => tV(VV) - tV(XV)))
          })(IV, OX), jV = null !== (XV = null === (PV = this.focusTarget) || void 0 === PV ? void 0 : PV.panel) && void 0 !== XV ? XV : null, cV = fV ? 1 : -1, 0 === gV.length ? null : gV[gX(null === jV ? -1 : gV.indexOf(jV), gV.length, cV)]);
          var gV, jV, cV;
          if (null === SV) return;
          const bV = this.panelMemory.get(SV),
            kV = IV.filter((VV => VV.panel === SV)),
            LV = null !== (tV = kV.find((VV => VV.element === bV && VV.visible))) && void 0 !== tV ? tV : PP(kV, (0, xV.f)());
          this.setFocus(LV)
        }
        handlePaging(VV, XV) {
          const PV = (0, ZV.k)("menuPageUp"),
            tV = (0, ZV.k)("menuPageDown"),
            pV = this.pageUpTimer.update(VV.isHeld(PV), XV),
            fV = this.pageDownTimer.update(VV.isHeld(tV), XV);
          if (!pV && !fV) return;
          const IV = fV ? 1 : -1;
          if (!VV.wasPressed(fV ? tV : PV) && this.hasCategories) return;
          if ((VV => {
              const XV = Array.from(document.querySelectorAll(".EntireInventoryWrapper .CreativeCategoryTab"));
              if (0 === XV.length) return !1;
              const PV = XV.findIndex((VV => VV.classList.contains("Selected"))),
                tV = XV[gX(PV, XV.length, VV)];
              return (0, JV.l)(tV, (0, JV.w)(tV)), !0
            })(IV)) {
            var SV, gV;
            this.targets.invalidate();
            const VV = null !== (SV = null === (gV = this.focusTarget) || void 0 === gV ? void 0 : gV.scrollGroup) && void 0 !== SV ? SV : null,
              XV = this.readFocusRect();
            return void(this.placeAfterCategory = null !== VV && XV && !this.pointer ? {
              rect: XV,
              scrollGroup: VV
            } : null)
          }
          const {
            targets: jV
          } = this.getTargets(), cV = this.currentTarget(), bV = cV && vX(cV) ? cV : jV.find((VV => vX(VV) && VV.visible));
          if (!bV) return;
          const kV = ((VV, XV, PV, tV) => {
            if (null === VV.scrollGroup) return null;
            const pV = SX(VV.rect),
              fV = pV.x,
              IV = pV.y + ("Down" === PV ? tV : -tV);
            let SV = null,
              gV = 1 / 0;
            for (const jV of XV) {
              if (jV.scrollGroup !== VV.scrollGroup || jV.key === VV.key) continue;
              const XV = SX(jV.rect);
              if ("Down" === PV ? XV.y <= pV.y : XV.y >= pV.y) continue;
              const tV = Math.hypot(XV.x - fV, XV.y - IV);
              tV < gV && (SV = jV, gV = tV)
            }
            return SV
          })(bV, jV, IV > 0 ? "Down" : "Up", bV.scrollContainer.clientHeight);
          this.setFocus(null !== kV && void 0 !== kV ? kV : bV)
        }
        handleScroll(VV) {
          var XV, PV, tV, pV, fV, IV;
          if (!this.scroller.isScrolling(VV.rightStick)) return void this.scroller.reset();
          const {
            targets: SV
          } = this.getTargets(), gV = this.pointer, jV = !gV && this.focusTarget && vX(this.focusTarget) ? this.focusTarget.scrollContainer : null, ZV = gV && (null === (XV = SV.find((VV => VV.clip && nX(VV.clip, gV)))) || void 0 === XV ? void 0 : XV.scrollContainer), cV = null !== (PV = null !== (tV = null !== (pV = this.scroller.current()) && void 0 !== pV ? pV : ZV) && void 0 !== tV ? tV : jV) && void 0 !== PV ? PV : null === (fV = SV.find(vX)) || void 0 === fV ? void 0 : fV.scrollContainer;
          if (!cV || !this.scroller.step(cV, VV.rightStick, VV.dtMs)) return;
          this.targets.scrolled(cV);
          const bV = gV || (null === (IV = this.focusTarget) || void 0 === IV ? void 0 : IV.scrollContainer) !== cV ? null : this.readFocusRect();
          if (!bV) return;
          const kV = zV(cV),
            LV = SX(bV);
          if (LV.y < kV.top || LV.y > kV.bottom) {
            const VV = this.focusTarget.scrollGroup,
              XV = TX(LV, this.getTargets().targets, (XV => XV.scrollGroup === VV));
            this.setFocus(XV, !1)
          }
        }
        focusContext(VV) {
          const {
            kind: XV,
            idx: PV
          } = this.focused ? dX(this.focused) : {
            kind: null,
            idx: null
          }, tV = this.focused ? rX(this.focused) : null, pV = tV ? (0, NX.e)(tV) : null;
          return {
            kind: XV,
            idx: PV,
            actionElement: tV,
            press: pV,
            hasPress: null !== pV,
            hasBack: !(null === pV || void 0 === pV || !pV.back),
            holding: VV.isHolding(),
            slotHasItem: null !== PV && VV.hasItemAt(PV)
          }
        }
        handleButtons(VV, XV, PV) {
          var tV, pV;
          if (!this.activePress || VV.isHeld(this.activePress.button) && (tV = this.activePress.target, pV = this.focused, null !== tV.recipe ? WX(pV).recipe === tV.recipe : pV === tV.element) || this.releasePress(), this.scrollStickClick.update(VV.rightStick, XV), !this.handleHotbarPick(VV, PV)) {
            for (const [tV, pV] of yX) {
              const fV = (0, ZV.k)(pV);
              if (!VV.wasPressed(fV) || "openButton" === tV && !VP()) continue;
              if ("RS" === fV && !this.scrollStickClick.allowsClick(XV)) continue;
              const IV = this.focusContext(PV),
                SV = AV(tV, IV);
              SV && this.runIntent(SV, IV, fV, PV)
            }
            this.handleDrop(VV, XV, PV)
          }
        }
        handleHotbarPick(VV, XV) {
          const PV = this.hotbarPick;
          if (!PV) return !1;
          const tV = VV.wasPressed((0, ZV.k)("inventoryPrimary")) || VV.wasPressed((0, ZV.k)("inventoryHotbarSwap"));
          if (!tV && !VV.wasPressed((0, ZV.k)("inventoryClose")) && !XV.isHolding()) return !(VV.wasPressed((0, ZV.k)("inventory")) && VP());
          const pV = this.focusTarget;
          tV && "hotbar" === (null === pV || void 0 === pV ? void 0 : pV.panel) && null !== pV.idx && pV.idx !== PV.idx && (XV.swapWithHotbar(pV.idx, PV.idx), this.afterAction()), this.hotbarPick = null;
          const fV = PV.element.isConnected ? this.getTargets().byElement.get(PV.element) : void 0;
          return fV && this.setFocus(fV), !0
        }
        startHotbarPick(VV) {
          var XV;
          const {
            targets: PV,
            byElement: tV
          } = this.getTargets(), pV = document.querySelector(MX), fV = null !== (XV = pV && tV.get(pV)) && void 0 !== XV ? XV : PV.find((VV => "hotbar" === VV.panel));
          fV && this.focused && (this.hotbarPick = {
            idx: VV,
            element: this.focused
          }, this.setFocus(fV))
        }
        focusKey() {
          return this.focused ? PX(this.focused) : null
        }
        handleDrop(VV, XV, PV) {
          const tV = (0, ZV.k)("inventoryDrop");
          if (VV.wasPressed(tV)) {
            const VV = (pV = this.focusContext(PV)).holding ? {
              kind: "Zg"
            } : "slot" === pV.kind && pV.slotHasItem && null !== pV.idx ? {
              kind: "slot",
              idx: pV.idx
            } : null;
            return void(VV && (this.dropFrom(VV, !1, PV), this.dropLatch.press(VV, this.focusKey(), XV, wV.d[(0, bV.j)().tapHoldTime].dropStackMs), this.afterAction()))
          }
          var pV;
          const fV = this.dropLatch.update(VV.isHeld(tV), this.focusKey(), XV);
          fV && ((VV, XV, PV) => "Zg" === VV.kind ? XV : !XV && PV(VV.idx))(fV, PV.isHolding(), PV.hasItemAt) && (this.dropFrom(fV, !0, PV), this.afterAction())
        }
        dropFrom(VV, XV, PV) {
          "Zg" === VV.kind ? PV.dropHeld(XV, this.slotPoint()) : PV.dropSlot(VV.idx, XV)
        }
        slotPoint() {
          return this.pointer ? {
            clientX: this.pointer.x,
            clientY: this.pointer.y
          } : this.lastRect ? (VV => {
            const XV = SX(VV);
            return {
              clientX: XV.x,
              clientY: XV.y
            }
          })(this.lastRect) : {
            clientX: 0,
            clientY: 0
          }
        }
        runIntent(VV, XV, PV, tV) {
          const pV = XV.idx,
            fV = XV.actionElement;
          switch (fV && XP.has(VV) && (0, nV.u)(fV), VV) {
            case "slotPrimary":
              tV.primary(pV, this.slotPoint());
              break;
            case "slotSecondary":
              tV.secondary(pV, this.slotPoint());
              break;
            case "slotQuickMove":
              tV.quickMove(pV, this.slotPoint());
              break;
            case "hotbarPick":
              this.startHotbarPick(pV);
              break;
            case "pressPrimary":
            case "pressSecondary":
              this.startPress(XV.press, "pressPrimary" === VV ? "primary" : "secondary", PV);
              break;
            case "click":
              (0, JV.l)(fV, (0, JV.w)(fV));
              break;
            case "openKeyboard":
              (0, JV.H)(fV) && (0, JV.G)(fV);
              break;
            case "pressBack":
              XV.press.back();
              break;
            case "cancel":
              tV.cancel();
              break;
            case "close":
              return this.releasePress(), void tV.close()
          }
          this.afterAction()
        }
        startPress(VV, XV, PV) {
          this.releasePress(), VV.press(XV) && (this.activePress = {
            handlers: VV,
            button: PV,
            target: WX(this.focused)
          })
        }
        releasePress() {
          var VV, XV, PV;
          null === (VV = this.activePress) || void 0 === VV || null === (XV = (PV = VV.handlers).release) || void 0 === XV || XV.call(PV), this.activePress = null
        }
        afterAction() {
          this.targets.invalidate(), this.hover.invalidate()
        }
        publishState(VV) {
          ((VV, XV) => {
            var PV, tV, pV, fV, IV, SV;
            return VV.showing === XV.showing && VV.kind === XV.kind && VV.holding === XV.holding && VV.slotHasItem === XV.slotHasItem && (null === (PV = VV.pressHints) || void 0 === PV ? void 0 : PV.primary) === (null === (tV = XV.pressHints) || void 0 === tV ? void 0 : tV.primary) && (null === (pV = VV.pressHints) || void 0 === pV ? void 0 : pV.secondary) === (null === (fV = XV.pressHints) || void 0 === fV ? void 0 : fV.secondary) && (null === (IV = VV.pressHints) || void 0 === IV ? void 0 : IV.back) === (null === (SV = XV.pressHints) || void 0 === SV ? void 0 : SV.back) && VV.hasCategories === XV.hasCategories && VV.hasList === XV.hasList && VV.openButtonCloses === XV.openButtonCloses && VV.steppingSlots === XV.steppingSlots && VV.hotbarPicking === XV.hotbarPicking && VV.quickMoveToHotbar === XV.quickMoveToHotbar && VV.dropStackHold === XV.dropStackHold
          })(VV, this.state) || (this.state = VV, jV.j.mZ(BX.c, VV))
        }
      },
      fP = ["pointermove", "pointerover", "pointerout", "mouseover", "mouseout"];
    var IP = PV(10425),
      SP = PV(396),
      gP = PV(1949),
      jP = PV(9917);
    const ZP = "[data-pad-secondary]",
      cP = VV => VV instanceof HTMLElement && (0, HV.q)(VV) && !(0, HV.x)(VV),
      bP = VV => {
        const XV = VV.querySelector(ZP);
        if (XV && cP(XV)) return XV;
        for (const pV of null !== (PV = null === (tV = VV.parentElement) || void 0 === tV ? void 0 : tV.children) && void 0 !== PV ? PV : []) {
          var PV, tV;
          if (pV !== VV && pV.matches(ZP) && cP(pV)) return pV
        }
        return null
      },
      kP = (VV, XV, PV, tV) => Math.max(0, Math.max(VV, PV) - Math.min(XV, tV)),
      LP = (VV, XV, PV, tV) => Math.max(0, Math.min(XV, tV) - Math.max(VV, PV)),
      TP = (VV, XV, PV) => {
        const tV = (VV.left + VV.right) / 2,
          pV = (VV.top + VV.bottom) / 2,
          fV = (XV.left + XV.right) / 2,
          IV = (XV.top + XV.bottom) / 2;
        if ("Left" === PV || "Right" === PV) {
          const SV = "Right" === PV ? 1 : -1;
          return {
            forwardGap: "Right" === PV ? XV.left - VV.right : VV.left - XV.right,
            centreForward: (fV - tV) * SV,
            sidewaysGap: kP(VV.top, VV.bottom, XV.top, XV.bottom),
            sidewaysOverlap: LP(VV.top, VV.bottom, XV.top, XV.bottom),
            centreSideways: Math.abs(IV - pV),
            startSideways: Math.abs(XV.top - VV.top),
            fromSidewaysSize: VV.bottom - VV.top,
            toSidewaysSize: XV.bottom - XV.top,
            toLength: XV.right - XV.left
          }
        }
        const SV = "Down" === PV ? 1 : -1;
        return {
          forwardGap: "Down" === PV ? XV.top - VV.bottom : VV.top - XV.bottom,
          centreForward: (IV - pV) * SV,
          sidewaysGap: kP(VV.left, VV.right, XV.left, XV.right),
          sidewaysOverlap: LP(VV.left, VV.right, XV.left, XV.right),
          centreSideways: Math.abs(fV - tV),
          startSideways: Math.abs(XV.left - VV.left),
          fromSidewaysSize: VV.right - VV.left,
          toSidewaysSize: XV.right - XV.left,
          toLength: XV.bottom - XV.top
        }
      },
      wP = VV => VV.centreForward > .5 && VV.forwardGap >= -VV.toLength / 2,
      nP = VV => {
        const XV = VV.sidewaysOverlap > 0 ? 0 : 2 * VV.fromSidewaysSize,
          PV = VV.fromSidewaysSize > 1.5 * VV.toSidewaysSize ? VV.startSideways : VV.centreSideways;
        return Math.max(0, VV.forwardGap) + 3 * VV.sidewaysGap + XV + .1 * PV
      },
      eP = (VV, XV) => LP(VV.top, VV.bottom, XV.top, XV.bottom) > 0 || XV.bottom - XV.top > XV.right - XV.left,
      sP = (VV, XV, PV, tV, pV, fV) => {
        const IV = pV ? UP(VV, XV, PV, pV) : new Set,
          SV = lP(VV, XV, PV, IV);
        return SV < 0 && IV.size > 0 && fV ? YP(VV, XV, PV, fV) : tV && SV >= 0 ? CP(VV, XV, PV, tV, SV, IV) : SV
      },
      YP = (VV, XV, PV, tV) => {
        const pV = new Set,
          fV = lP(VV, XV, "Up", pV) >= 0,
          IV = lP(VV, XV, "Down", pV) >= 0,
          SV = new Set;
        return XV.forEach(((XV, PV) => {
          const pV = XV.top + XV.bottom < VV.top + VV.bottom;
          tV[PV] && !(pV ? fV : IV) || SV.add(PV)
        })), lP(VV, XV, PV, SV)
      },
      UP = (VV, XV, PV, tV) => {
        const pV = new Set;
        return "Left" !== PV && "Right" !== PV || XV.forEach(((XV, PV) => {
          tV[PV] && LP(VV.top, VV.bottom, XV.top, XV.bottom) <= 0 && pV.add(PV)
        })), pV
      },
      CP = (VV, XV, PV, tV, pV, fV) => {
        const IV = TP(VV, XV[pV], PV).forwardGap;
        let SV = pV,
          gV = tV[pV],
          jV = 1 / 0;
        return XV.forEach(((XV, ZV) => {
          const cV = tV[ZV];
          if (fV.has(ZV) || cV < gV || cV === gV && SV === pV) return;
          const bV = TP(VV, XV, PV);
          if (!wP(bV) || bV.forwardGap < 0 || bV.forwardGap >= IV) return;
          const kV = nP(bV);
          (cV > gV || kV < jV) && (SV = ZV, gV = cV, jV = kV)
        })), SV
      },
      lP = (VV, XV, PV, tV) => {
        let pV = -1,
          fV = 1 / 0;
        if (XV.forEach(((XV, IV) => {
            const SV = ((VV, XV, PV) => {
              const tV = TP(VV, XV, PV);
              if (!wP(tV)) return null;
              const pV = Math.max(0, tV.forwardGap);
              return tV.sidewaysOverlap <= 0 && tV.sidewaysGap > 2 * (pV + 1) ? null : nP(tV)
            })(VV, XV, PV);
            null !== SV && SV < fV && !tV.has(IV) && (fV = SV, pV = IV)
          })), pV < 0) return -1;
        const IV = XV[pV],
          SV = TP(VV, IV, PV).forwardGap;
        let gV = SV,
          jV = pV;
        return XV.forEach(((XV, fV) => {
          if (fV === pV || tV.has(fV) || !((VV, XV, PV) => {
              const tV = "Left" === PV || "Right" === PV,
                pV = tV ? LP(VV.top, VV.bottom, XV.top, XV.bottom) : LP(VV.left, VV.right, XV.left, XV.right),
                fV = tV ? Math.min(VV.bottom - VV.top, XV.bottom - XV.top) : Math.min(VV.right - VV.left, XV.right - XV.left);
              return pV > 0 && pV >= fV / 2
            })(XV, IV, PV)) return;
          const ZV = TP(VV, XV, PV);
          wP(ZV) && ZV.forwardGap + ZV.toLength <= SV + 1 && ZV.forwardGap < gV && (gV = ZV.forwardGap, jV = fV)
        })), jV
      },
      EP = (VV, XV) => {
        let PV = -1,
          tV = 1 / 0;
        return XV.forEach(((XV, pV) => {
          const fV = Math.max(XV.left - VV.x, 0, VV.x - XV.right),
            IV = Math.max(XV.top - VV.y, 0, VV.y - XV.bottom),
            SV = Math.hypot(fV, IV);
          SV < tV && (tV = SV, PV = pV)
        })), PV
      },
      OP = (VV, XV) => {
        const PV = Math.min(VV.bottom - VV.top, XV.bottom - XV.top) / 2;
        return Math.abs(VV.top - XV.top) > PV ? VV.top - XV.top : VV.left - XV.left
      },
      FP = VV => {
        let XV = -1;
        for (let PV = 0; PV < VV.length; PV++)(XV < 0 || OP(VV[PV], VV[XV]) < 0) && (XV = PV);
        return XV
      };
    var KP = PV(1991),
      rP = PV(10432),
      WP = PV(10436);
    const dP = VV => {
        if ("death" !== VV || "inGame" !== gV.b.get("gameState") || "off" === (0, bV.j)().quickChat || null === (0, KP.e)()) return !1;
        const XV = (0, ZV.k)("chat");
        return XV !== (0, ZV.k)("menuConfirm") && XV !== (0, ZV.k)("menuBack")
      },
      aP = new rP.e;
    var iP = PV(5498),
      zP = PV(10445),
      uP = PV(10451);
    const vP = VV => {
        let XV = null;
        for (const PV of VV.querySelectorAll("[data-pad-tabs]"))(0, HV.q)(PV) && (!XV || Number(PV.dataset.padTabs) < Number(XV.dataset.padTabs)) && (XV = PV);
        return XV
      },
      DP = (VV, XV, PV, tV) => {
        VV.focusWhenFound((() => {
          const pV = VV.pickInitial(XV);
          if (pV && !PV.has(pV) && (null === tV || void 0 === tV || !tV.contains(pV))) return pV;
          const fV = ((VV, XV) => {
              const PV = XV => VV.getEnabledCandidates(XV).filter((VV => !VV.closest("[data-pad-tabs]")));
              for (const tV of (0, HV.i)(XV)) {
                const VV = PV(tV);
                if (VV.length > 0) return VV
              }
              return PV(XV)
            })(VV, XV).filter((VV => !PV.has(VV))),
            IV = FP(fV.map((VV => VV.getBoundingClientRect())));
          return IV >= 0 ? fV[IV] : null
        }), 3e3)
      },
      BP = (VV, XV, PV, tV) => {
        var pV;
        const fV = ((VV, XV) => {
          if (0 === VV.length) return null;
          const PV = VV.findIndex((VV => "true" === VV.dataset.padSelected));
          return PV < 0 ? XV > 0 ? VV[0] : VV[VV.length - 1] : VV[(PV + XV + VV.length) % VV.length]
        })([...PV.querySelectorAll("[data-pad-tab]")].filter((VV => (0, HV.q)(VV) && !(0, HV.x)(VV))), tV);
        if (!fV) return;
        const IV = null !== (pV = null === VV || void 0 === VV ? void 0 : VV.getFocused()) && void 0 !== pV ? pV : null,
          SV = !(null === IV || void 0 === IV || !IV.isConnected) && PV.contains(IV),
          gV = VV && !SV ? new Set(VV.getEnabledCandidates(XV)) : null;
        (0, JV.b)(fV), VV && (gV ? DP(VV, XV, gV, PV) : VV.setFocus(fV, {
          byUser: !0
        }))
      },
      QP = VV => {
        var XV;
        const PV = zV(null !== (XV = KV(VV, "x")) && void 0 !== XV ? XV : VV),
          tV = (0, HV.e)(VV).filter((VV => !(0, HV.x)(VV))),
          pV = tV.filter((VV => uV(VV.getBoundingClientRect(), PV)));
        return (pV.length > 0 ? pV : tV).sort(((VV, XV) => OP(VV.getBoundingClientRect(), XV.getBoundingClientRect())))
      },
      oP = (VV, XV, PV) => {
        const tV = [...XV.querySelectorAll("[data-pad-row]")].filter(HV.q),
          pV = VV.getFocused(),
          fV = pV ? tV.findIndex((VV => VV.contains(pV))) : -1;
        let IV = 0,
          SV = PV > 0 ? 0 : tV.length - 1;
        if (fV >= 0 && pV) IV = Math.max(0, QP(tV[fV]).indexOf(pV)), SV = fV + PV;
        else if (pV) {
          const VV = pV.getBoundingClientRect(),
            XV = tV.map((XV => {
              const tV = XV.getBoundingClientRect();
              return PV > 0 ? tV.top >= VV.top : tV.bottom <= VV.bottom
            }));
          SV = PV > 0 ? XV.indexOf(!0) : XV.lastIndexOf(!0)
        }
        for (let gV = SV; gV >= 0 && gV < tV.length; gV += PV) {
          const XV = QP(tV[gV]);
          if (XV.length > 0) return void VV.setFocus(XV[Math.min(IV, XV.length - 1)], {
            byUser: !0
          })
        }
      },
      hP = (VV, XV, PV) => {
        var tV, pV;
        const fV = null !== (tV = null === VV || void 0 === VV ? void 0 : VV.getFocused()) && void 0 !== tV ? tV : null,
          IV = null !== fV && void 0 !== fV && fV.closest("[data-pad-row]") ? "x" : "y",
          SV = null !== (pV = fV ? KV(fV, IV, XV) : null) && void 0 !== pV ? pV : WV(XV, IV);
        if (!SV) return;
        const gV = fV ? (0, JV.w)(fV) : null;
        if (iV(SV, IV, PV * ("y" === IV ? SV.clientHeight : SV.clientWidth) * .85), !VV || !gV) return;
        const jV = zV(SV),
          ZV = VV.getEnabledCandidates(XV).filter((VV => SV.contains(VV) && uV(VV.getBoundingClientRect(), jV))),
          cV = EP(gV, ZV.map((VV => VV.getBoundingClientRect())));
        cV >= 0 && VV.setFocus(ZV[cV], {
          scroll: !1,
          byUser: !0
        })
      };
    let qP = null;
    const GP = (VV, XV) => {
        var PV, tV;
        const pV = XV.querySelector("[data-pad-friends-column]"),
          fV = VV.getFocused();
        if (!pV || !fV || !pV.contains(fV)) return !1;
        const IV = VV.getEnabledCandidates(XV).filter((VV => !pV.contains(VV))),
          SV = EP((0, JV.w)(fV), IV.map((VV => VV.getBoundingClientRect()))),
          gV = null === (PV = qP) || void 0 === PV ? void 0 : PV.deref();
        return VV.setFocus(null !== gV && void 0 !== gV && gV.isConnected ? gV : null !== (tV = IV[SV]) && void 0 !== tV ? tV : null, {
          byUser: !0
        }), !0
      },
      JP = VV => {
        const XV = (0, ZV.k)(VV);
        return (0, LV.K)(XV) || jP.A.some((VV => (0, ZV.k)(VV) === XV)) ? null : XV
      },
      NP = (VV, XV) => {
        const PV = JP(XV);
        return null !== PV && VV.wasPressed(PV)
      },
      RP = function(VV, XV, PV) {
        let tV = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const pV = (VV => {
            var XV, PV;
            return null !== (XV = null === (PV = vP(VV)) || void 0 === PV ? void 0 : PV.querySelector("[data-pad-tab][data-pad-selected='true']")) && void 0 !== XV ? XV : null
          })(XV),
          fV = VV && pV ? new Set(VV.getEnabledCandidates(XV)) : null;
        (0, IP.d)(), PV === SP.m.SETTINGS && (0, gP.g)(gV.b.get("openEverythingMenuName")) ? gV.b.set({
          openEverythingMenuName: PV
        }) : (0, gP.D)((0, uP.b)("padMenuShortcut"), PV, tV), VV && fV && pV && DP(VV, XV, fV, pV.closest("[data-pad-tabs]"))
      },
      MP = VV => null !== VV.closest(".Dropdown-root") || null !== VV.querySelector(".Dropdown-root.is-open"),
      AP = VV => null !== (0, zP.b)() && "popup" !== VV.layer.kind && !vP(VV.root) && !MP(VV.root),
      yP = (0, TV.e)(LV.ib),
      xP = (0, TV.e)(LV.ib),
      HP = (VV, XV, PV) => {
        if (((VV, XV) => {
            const PV = (0, ZV.k)("chat");
            return dP(XV) && VV.isHeld(PV) ? "hold" === aP.update(VV.wasPressed(PV), VV.isHeld(PV), performance.now(), wV.d[(0, bV.j)().tapHoldTime].wheelMs) && (cV.d.consumeButton(PV), jV.j.mZ(WP.m), !0) : (aP.release(), !1)
          })(XV, PV.layer.kind)) return !0;
        const tV = PV.root;
        for (const [IV, SV] of [
            ["menuTabPrevious", -1],
            ["menuTabNext", 1]
          ])
          if (XV.wasPressed((0, ZV.k)(IV))) {
            const XV = MP(tV) ? null : vP(tV);
            if (XV) BP(VV, tV, XV, SV);
            else if (AP(PV)) {
              var pV;
              const XV = VV ? new Set(VV.getEnabledCandidates(tV)) : null;
              null !== (pV = (0, zP.b)()) && void 0 !== pV && pV(SV) && VV && XV && DP(VV, tV, XV, null)
            } else VV && oP(VV, tV, SV);
            return !0
          } for (const [IV, SV, gV] of [
            ["menuPageUp", -1, yP],
            ["menuPageDown", 1, xP]
          ]) {
          const PV = (0, ZV.k)(IV);
          if (XV.wasPressed(PV) && gV.reset(), gV.update(XV.isHeld(PV), performance.now())) return hP(VV, tV, SV), !0
        }
        const fV = "popup" === PV.layer.kind;
        return NP(XV, "pause") ? (fV || (0, gP.n)() && "menu" !== PV.layer.kind || RP(VV, tV, (0, gP.n)() ? SP.m.SETTINGS : (0, iP.d)()), !0) : !!NP(XV, "leaderboard") && ("home" === PV.layer.kind ? (VV => {
          const XV = [...VV.querySelectorAll("[data-pad-notifications]")].find(HV.q);
          XV && (0, JV.b)(XV)
        })(tV) : fV || RP(VV, tV, SP.m.LOBBY_LEADERBOARD, "inGame" === gV.b.get("gameState")), !0)
      },
      mP = (VV, XV, PV) => {
        if (HP(VV, XV, PV)) return !0;
        const tV = "home" === PV.layer.kind;
        if (XV.wasPressed((0, ZV.k)("menuSecondary"))) {
          const XV = VV.getFocused(),
            pV = XV ? bP(XV) : null;
          if (pV) return (0, JV.b)(pV), !0;
          if (tV) {
            const XV = PV.root.querySelector("[data-pad-search] input");
            return XV && (0, HV.u)(XV, PV.root) ? (VV.setFocus(XV, {
              byUser: !0
            }), (0, JV.b)(XV)) : gV.b.set({
              searchOpen: !0
            }), !0
          }
        }
        return !(!tV || !NP(XV, "inventory")) && (((VV, XV) => {
          var PV, tV;
          const pV = XV.querySelector("[data-pad-friends-column]");
          if (!pV || !(0, HV.q)(pV)) return void(0, gP.D)((0, uP.b)("padMenuShortcut"), SP.m.SOCIAL);
          if (GP(VV, XV)) return;
          const fV = null !== (PV = null === (tV = pV.querySelector("[data-pad-friends-start]")) || void 0 === tV ? void 0 : tV.getBoundingClientRect().top) && void 0 !== PV ? PV : -1 / 0,
            IV = VV.getEnabledCandidates(pV),
            SV = IV.filter((VV => VV.getBoundingClientRect().top >= fV)),
            gV = SV.length > 0 ? SV : IV,
            jV = FP(gV.map((VV => VV.getBoundingClientRect())));
          VV.setFocus(jV >= 0 ? gV[jV] : null, {
            byUser: !0
          })
        })(VV, PV.root), !0)
      },
      Vt = VV => {
        var XV, PV, tV;
        const pV = (0, JV.A)(VV);
        if (null !== pV) return pV;
        const fV = (null !== (XV = null !== (PV = null !== (tV = VV.getAttribute("aria-label")) && void 0 !== tV ? tV : VV.getAttribute("title")) && void 0 !== PV ? PV : VV.textContent) && void 0 !== XV ? XV : "").replace(/\s+/g, " ").trim();
        return fV ? `${VV.tagName}:${fV.slice(0,100)}` : null
      };
    class Xt {
      constructor() {
        this.remembered = new Map, this.history = []
      }
      enter(VV) {
        const XV = this.history.indexOf(VV);
        if (XV >= 0) {
          for (const VV of this.history.splice(XV + 1)) this.remembered.delete(VV);
          return !0
        }
        return this.remembered.delete(VV), this.history.push(VV), this.history.length > 32 && this.forget(this.history[0]), !1
      }
      forget(VV) {
        this.remembered.delete(VV);
        const XV = this.history.indexOf(VV);
        XV >= 0 && this.history.splice(XV, 1)
      }
      remember(VV, XV, PV, tV) {
        const pV = Vt(XV),
          fV = (0, JV.A)(XV),
          IV = null !== fV && ((VV, XV) => {
            let PV = 0;
            for (const tV of VV.querySelectorAll("[data-pad-key], [href]"))
              if ((tV.getAttribute("data-pad-key") === XV || tV.getAttribute("href") === XV) && (PV++, PV > 1)) return !0;
            return !1
          })(PV, fV) ? Math.max(0, this.twins(tV(), fV).indexOf(XV)) : 0;
        this.remembered.set(VV, {
          element: new WeakRef(XV),
          identity: pV,
          ordinal: IV
        })
      }
      has(VV) {
        return this.remembered.has(VV)
      }
      recall(VV, XV) {
        var PV, tV;
        const pV = this.remembered.get(VV);
        if (!pV) return null;
        const fV = pV.element.deref();
        if (fV && XV.includes(fV)) return fV;
        if (null === pV.identity) return null;
        const IV = this.twins(XV, pV.identity);
        return null !== (PV = null !== (tV = IV[pV.ordinal]) && void 0 !== tV ? tV : IV[0]) && void 0 !== PV ? PV : null
      }
      twins(VV, XV) {
        return VV.filter((VV => Vt(VV) === XV))
      }
    }
    var Pt = PV(1439);
    const tt = VV => {
        const XV = [];
        let PV = VV;
        for (; PV && PV !== document.body;) {
          const VV = getComputedStyle(PV).zIndex;
          "auto" !== VV && XV.push(Number(VV) || 0), PV = PV.parentElement
        }
        return XV.reverse()
      },
      pt = (VV, XV) => {
        const PV = ((VV, XV) => {
          const PV = Math.max(VV.length, XV.length);
          for (let fV = 0; fV < PV; fV++) {
            var tV, pV;
            const PV = (null !== (tV = VV[fV]) && void 0 !== tV ? tV : 0) - (null !== (pV = XV[fV]) && void 0 !== pV ? pV : 0);
            if (0 !== PV) return PV
          }
          return 0
        })(tt(VV), tt(XV));
        if (0 !== PV) return PV > 0;
        if (VV.contains(XV)) return !1;
        if (XV.contains(VV)) return !0;
        const tV = VV.compareDocumentPosition(XV);
        return !!(tV & Node.DOCUMENT_POSITION_PRECEDING) || !(tV & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      ft = (VV, XV) => {
        var PV;
        return null !== (PV = pt(VV.root, XV.root)) && void 0 !== PV ? PV : VV.order > XV.order
      },
      It = (VV, XV) => XV.some((XV => !XV.contains(VV) && !VV.contains(XV) && !0 === pt(XV, VV)));
    let St = null,
      gt = null,
      jt = -1;
    const Zt = () => {
        var VV;
        const XV = null === (VV = document.timeline) || void 0 === VV ? void 0 : VV.currentTime,
          PV = "number" === typeof XV ? XV : null;
        if (null !== PV && PV === gt && jt === (0, Pt.c)()) return St;
        let tV = null;
        const pV = [],
          fV = [...document.querySelectorAll("[data-pad-covers]")].filter(HV.q);
        for (const IV of (0, Pt.e)()) {
          const VV = IV.getRoot(),
            XV = !!VV && (0, HV.q)(VV) && !It(VV, fV);
          if (IV.shown && !XV && pV.push(IV), IV.shown = XV, !VV || !XV) continue;
          const PV = {
            layer: IV,
            root: VV,
            order: IV.order
          };
          tV && !ft(PV, tV) || (tV = PV)
        }
        St = tV, gt = PV, jt = (0, Pt.c)();
        for (const IV of pV)(0, Pt.g)(IV);
        return St
      },
      ct = () => {
        const VV = Zt();
        return !(null === VV || void 0 === VV || !VV.layer.close) && (VV.layer.close(), gt = null, !0)
      },
      bt = () => {
        var VV, XV;
        return null !== (VV = null === (XV = Zt()) || void 0 === XV ? void 0 : XV.root) && void 0 !== VV ? VV : null
      },
      kt = VV => VV ? {
        ...VV,
        root: bt()
      } : null;
    let Lt = null,
      Tt = null,
      wt = (0, bV.j)().menuNavigation,
      nt = null;
    const et = new UV;
    let st = null;
    jV.j.subscribe(bV.h, (() => {
      const VV = (0, bV.j)().menuNavigation;
      VV !== wt && (wt = VV, Lt = null, Tt = null)
    }));
    const Yt = () => {
        var VV;
        return null !== (VV = Lt) && void 0 !== VV ? VV : (0, bV.j)().menuNavigation
      },
      Ut = VV => {
        if (Ot()) {
          if (nt = kt(VV), "hybrid" === Yt()) return et.lock(), void(Tt = Tt ? null : bt());
          Lt = "focus" === Yt() ? "cursor" : "focus"
        }
      },
      Ct = () => {
        const VV = nt;
        return nt = null, VV
      };
    let lt = {
      root: null,
      firstSeenMs: -1 / 0,
      atMs: -1 / 0,
      has: !1
    };
    const Et = function(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const PV = lt.root === VV,
          tV = PV ? lt.firstSeenMs : XV,
          pV = lt.has || XV - tV > 1e3;
        return (!PV || !pV || XV - lt.atMs > 250) && (lt = {
          root: VV,
          firstSeenMs: tV,
          atMs: XV,
          has: (0, HV.k)(VV)
        }), lt.has
      },
      Ot = () => {
        const VV = bt();
        return null !== VV && Et(VV)
      },
      Ft = () => {
        const VV = Zt();
        return Tt && (null === VV || void 0 === VV ? void 0 : VV.root) !== Tt && (Tt = null), (VV => {
          let {
            mode: XV,
            hasLayer: PV,
            hasCandidates: tV,
            hybridCursorEngaged: pV
          } = VV;
          return PV ? "cursor" !== XV && tV() ? "hybrid" === XV && pV ? "cursor" : "focus" : "cursor" : null
        })({
          mode: Yt(),
          hasLayer: null !== VV,
          hasCandidates: () => null !== VV && Et(VV.root),
          hybridCursorEngaged: null !== Tt
        })
      },
      Kt = () => "hybrid" === Yt() && Ot(),
      rt = "pad-focused";
    var Wt = PV(5865),
      dt = PV(6470);
    const it = "[data-pad-destructive]",
      zt = `${it}, [data-pad-back]`,
      ut = VV => ({
        rect: VV.getBoundingClientRect(),
        destructive: VV.matches(it),
        closes: null !== VV.closest("[data-pad-close-button]"),
        unavailable: VV.matches("[data-pad-unavailable]")
      }),
      vt = VV => {
        let {
          destructive: XV,
          closes: PV,
          unavailable: tV
        } = VV;
        return XV ? PV ? 2 : 3 : tV ? 1 : 0
      },
      Dt = VV => {
        let XV = -1;
        for (let PV = 0; PV < VV.length; PV++) {
          if (XV < 0) {
            XV = PV;
            continue
          }
          const tV = VV[PV],
            pV = VV[XV];
          vt(tV) === vt(pV) ? OP(tV.rect, pV.rect) < 0 && (XV = PV) : vt(tV) < vt(pV) && (XV = PV)
        }
        return XV
      },
      Bt = "[data-pad-tabs]",
      Qt = "[data-pad-tab]",
      ot = (VV, XV) => {
        const PV = VV.querySelector(`${Qt}[data-pad-selected='true']`);
        return PV && XV.includes(PV) ? PV : null
      },
      ht = (VV, XV) => {
        let PV = XV;
        for (let tV = XV.parentElement; tV && !tV.contains(VV); tV = tV.parentElement) PV = tV;
        return PV
      };
    class qt {
      constructor() {
        this.contentReturn = null
      }
      redirect(VV, XV, PV, tV) {
        var pV, fV;
        const IV = VV.closest(Bt),
          SV = XV.closest(Bt);
        var gV;
        if (SV && SV !== IV) return IV || (this.contentReturn = new WeakRef(VV)), null !== (gV = ot(SV, PV)) && void 0 !== gV ? gV : XV;
        if (!IV || SV) return XV;
        const jV = ht(VV, XV),
          ZV = null === (pV = this.contentReturn) || void 0 === pV ? void 0 : pV.deref();
        return ZV && jV.contains(ZV) && PV.includes(ZV) ? ZV : null !== (fV = this.pickRegionStart(jV, KV(XV, "y", tV), PV)) && void 0 !== fV ? fV : XV
      }
      findTabContent(VV, XV, PV) {
        const tV = VV.closest(Bt);
        if (!tV || !VV.matches(Qt) || tV.contains(XV)) return null;
        const pV = XV.closest(Bt);
        if (pV && Number(pV.dataset.padTabs) <= Number(tV.dataset.padTabs)) return null;
        const fV = ht(VV, XV);
        return PV.some((VV => fV.contains(VV) && !VV.closest(zt))) || !XV.closest(zt) ? fV : null
      }
      pickContentStart(VV, XV, PV) {
        return this.contentReturn = null, this.pickRegionStart(VV, KV(VV, "y", PV), XV)
      }
      pickReplacedContentStart(VV, XV, PV, tV) {
        if (!XV.contains(VV)) return null;
        const pV = ht(XV, VV),
          fV = PV.filter((VV => XV.contains(VV) && !pV.contains(VV) && !VV.closest(zt)));
        return 0 === fV.length ? null : (this.contentReturn = null, this.pickRegionStart(XV, KV(fV[0], "y", tV), fV))
      }
      backToStrip(VV, XV, PV) {
        if (VV.closest(Bt)) return null;
        const tV = vP(PV);
        for (const pV of PV.querySelectorAll(Bt)) {
          if (Number(pV.dataset.padTabs) <= 1 || pV === tV) continue;
          const fV = ot(pV, XV),
            IV = fV ? ht(VV, pV).parentElement : null;
          if (fV && IV && IV !== PV && PV.contains(IV)) return this.contentReturn = new WeakRef(VV), fV
        }
        return null
      }
      pickRegionStart(VV, XV, PV) {
        const tV = zV(XV),
          pV = VV => {
            const XV = PV.filter((XV => VV.contains(XV) && !XV.closest(Bt) && uV(XV.getBoundingClientRect(), tV))),
              pV = Dt(XV.map(ut));
            return pV >= 0 ? XV[pV] : null
          };
        for (const fV of (0, HV.i)(VV)) {
          const VV = pV(fV);
          if (VV) return VV
        }
        for (const fV of VV.querySelectorAll(Bt)) {
          const VV = ot(fV, PV);
          if (VV) return VV
        }
        return pV(VV)
      }
    }
    const Gt = "[data-pad-default-focus], .Dropdown-option.is-selected",
      Jt = ".Dropdown-root.is-open > .Dropdown-menu",
      Nt = "[data-pad-no-step-in]",
      Rt = "[data-pad-tabs]",
      Mt = "[data-pad-press-area]",
      At = VV => {
        let XV = VV;
        for (let PV = 0; XV && PV <= 4; PV++, XV = XV.parentElement) {
          const PV = XV.querySelector(".CircleInfo");
          if (PV) return XV === VV || XV.querySelectorAll(HV.d).length <= 1 ? PV : null;
          if (XV !== VV && XV.querySelectorAll(HV.d).length > 1) return null
        }
        return null
      },
      yt = (VV, XV, PV) => {
        (0, JV.n)(VV, XV, PV);
        const tV = null !== VV && void 0 !== VV && VV.isConnected ? At(VV) : null,
          pV = At(XV);
        tV !== pV && (0, JV.n)(tV, pV, pV ? (0, JV.w)(pV) : PV, {
          leaveBelow: VV,
          enterBelow: XV
        })
      },
      xt = VV => VV.getBoundingClientRect(),
      Ht = (VV, XV, PV) => {
        const tV = new Set(PV);
        for (let pV = VV; pV; pV = pV === XV ? null : pV.parentElement)
          if (tV.has(pV)) return pV;
        return null
      },
      mt = (VV, XV) => !VV.root || VV.root === XV || XV.matches(Jt) && VV.root.contains(XV);
    const Vp = new class {
      constructor() {
        this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new Xt, this.tabStripNav = new qt, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepeatKey = null, this.confirmRepeated = !1, this.confirmRepeat = (0, TV.e)(LV.x), this.dpadRepeats = new Map(LV.E.map((VV => [VV, (0, TV.e)(LV.H)]))), this.stickRepeat = new LV.e((0, TV.e)(LV.ob)), this.lastRefocusCheckMs = -1 / 0, this.enteredLayerAtMs = 0, this.lastFocusedCentre = null, this.lastActivatedKey = null, this.lastActivated = null, this.lastActivatedAtMs = -1 / 0, this.pendingFocus = null, this.tabOpenWait = null, this.retryMove = null, this.scrollRemainder = {
          x: 0,
          y: 0
        }, this.wasActive = !1, this.layerKind = null, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.listeners = new Set, this.dropdownLayers = new WeakMap, this.dropdownLayerCounter = 0
      }
      install() {
        const VV = cV.d.register({
            name: "focus",
            isActive: () => (0, kV.l)() && "focus" === Ft(),
            onFrame: VV => {
              this.onFrame(VV)
            },
            onDeactivate: () => {
              this.deactivate()
            },
            wakePressActs: VV => (0, cV.g)(VV) || VV === (0, ZV.k)("menuConfirm") && (0, JV.F)((0, kV.d)())
          }),
          XV = (0, Pt.h)((VV => {
            const XV = (0, Pt.k)(VV);
            null === VV.memoryKey && this.memory.forget(XV), XV === this.layerKey && (this.layerKey = null)
          }));
        let PV = -1 / 0;
        const tV = IV.g.onFrame((VV => {
            (0, kV.l)() || VV.timestampMs - PV < 100 || (PV = VV.timestampMs, Zt())
          })),
          pV = VV => {
            VV.isTrusted && VV.target instanceof Element && IV.g.getActivePad() && this.noteChosenStop(VV.target)
          };
        return document.addEventListener("click", pV, !0), () => {
          VV(), XV(), tV(), document.removeEventListener("click", pV, !0), this.deactivate()
        }
      }
      noteChosenStop(VV) {
        var XV, PV;
        const tV = Zt();
        if (!tV || !tV.root.contains(VV)) return;
        const pV = null !== (XV = null === (PV = VV.closest(".Dropdown-root")) || void 0 === PV ? void 0 : PV.querySelector(".Dropdown-control")) && void 0 !== XV ? XV : VV,
          fV = Ht(pV, tV.root, this.getEnabledCandidates(tV.root));
        if (!fV) return;
        const IV = (0, Pt.k)(tV.layer);
        IV === this.layerKey && tV.root === this.layerRoot || this.beginLayer(tV, IV), this.wasActive ? this.setFocus(fV, {
          scroll: !1,
          byUser: !0
        }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = fV, this.lastFocusedCentre = (0, JV.w)(fV), this.rememberFocus(fV), this.notify())
      }
      getFocused() {
        return this.focused
      }
      isActive() {
        return this.wasActive
      }
      onChange(VV) {
        return this.listeners.add(VV), () => {
          this.listeners.delete(VV)
        }
      }
      notify() {
        for (const VV of this.listeners) VV()
      }
      deactivate() {
        var VV;
        if (this.wasActive) {
          this.wasActive = !1, this.layerKind = null, this.confirmPressedOn = null, this.retryMove = null, this.pendingFocus = null;
          for (const VV of this.dpadRepeats.values()) VV.reset();
          this.stickRepeat.reset(), null !== (VV = this.focused) && void 0 !== VV && VV.isConnected && yt(this.focused, null, (0, JV.w)(this.focused)), this.notify()
        }
      }
      setFocus(VV) {
        var XV;
        let {
          scroll: PV = !0,
          byUser: tV = !1
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (tV && (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1), VV === this.focused) return;
        const pV = null !== (XV = this.focused) && void 0 !== XV && XV.isConnected ? this.focused : null;
        if (this.focused = VV, VV) {
          PV && (VV.classList.add(rt), VV.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: "instant"
          })), tV && ((VV, XV) => {
            const PV = XV.closest("[data-pad-friends-column]");
            PV && VV && !PV.contains(VV) && (qP = new WeakRef(VV))
          })(pV, VV);
          const XV = (0, JV.w)(VV);
          this.lastFocusedCentre = XV, this.movedInLayer && this.rememberFocus(VV), yt(pV, VV, XV), "false" === VV.getAttribute("aria-pressed") && VV.closest("[data-pad-select-on-focus]") && (0, JV.b)(VV)
        } else pV && yt(pV, null, (0, JV.w)(pV));
        this.notify()
      }
      rememberFocus(VV) {
        const XV = this.layerRoot;
        this.layerKey && XV && this.memory.remember(this.layerKey, VV, XV, (() => this.getEnabledCandidates(XV)))
      }
      noteCursorActivation(VV) {
        const XV = Zt();
        if (!XV || !XV.root.contains(VV)) return;
        const PV = this.getEnabledCandidates(XV.root),
          tV = new Set(PV);
        let pV = VV;
        for (; pV && !tV.has(pV);) pV = pV === XV.root ? null : pV.parentElement;
        if (!(pV instanceof HTMLElement)) return;
        const fV = (0, Pt.k)(XV.layer);
        this.memory.enter(fV), this.memory.remember(fV, pV, XV.root, (() => PV))
      }
      notePageEnteredByCursor(VV) {
        return this.memory.enter(VV)
      }
      recallStop(VV, XV) {
        return this.findRemembered(VV, XV)
      }
      focusWhenFound(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500,
          PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.pendingFocus = {
          find: VV,
          untilMs: performance.now() + XV,
          holdWhile: PV
        }
      }
      getEnabledCandidates(VV) {
        return (0, HV.e)(VV).filter((VV => !(0, HV.x)(VV)))
      }
      onFrame(VV) {
        var XV;
        const PV = Zt();
        if (!PV) return;
        const tV = null !== (XV = this.findOpenDropdown(PV)) && void 0 !== XV ? XV : PV,
          pV = performance.now(),
          fV = (0, Pt.k)(tV.layer);
        if (fV !== this.layerKey || tV.root !== this.layerRoot) {
          const XV = this.focused;
          if (null !== this.layerKey && tV.root === this.layerRoot && XV && (0, HV.u)(XV, tV.root)) this.continueLayer(fV, XV), this.wasActive || this.resume(tV.root, pV);
          else {
            const XV = !this.wasActive && !VV.wokeDevice,
              IV = "death" === this.layerKind || XV,
              SV = this.enterLayer(tV, fV);
            "popup" !== tV.layer.kind || tV !== PV || SV ? "menu" === tV.layer.kind && IV && "inGame" === gV.b.get("gameState") && !(0, IP.e)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = pV + Wt.b) : (this.pressGuardExtends = XV, this.pressGuardUntilMs = pV + (XV ? Wt.b : IV ? 500 : 250))
          }
        } else this.wasActive || this.resume(tV.root, pV);
        if (this.layerKind = tV.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), VV.wokeDevice && this.focusPointedStop(tV.root), this.validateFocus(tV, pV), pV < this.pressGuardUntilMs && this.pressGuardExtends && (VV.wasPressed((0, ZV.k)("menuConfirm")) || VV.wasPressed((0, ZV.k)("menuBack"))) && (this.pressGuardUntilMs = pV + Wt.b), pV >= this.pressGuardUntilMs && this.handleButtons(VV, tV)) return;
        const IV = "hybrid" === Yt();
        if (IV && (VV => {
            const XV = bt();
            return XV !== st && (st = XV, et.lock()), et.update(VV, (0, bV.j)().moveDeadzone)
          })(VV.leftStick)) return SV = this.getHandoff(), nt = kt(SV), Tt = bt(), void cV.d.handOffHeldInput();
        var SV;
        this.handleDirections(VV, tV, pV, !IV), this.handleScroll(VV, tV)
      }
      findOpenDropdown(VV) {
        const XV = VV.root.querySelector(Jt);
        if (!XV || !(0, HV.q)(XV)) return null;
        let PV = this.dropdownLayers.get(XV);
        return PV || (this.dropdownLayerCounter++, PV = {
          id: `dropdown-${this.dropdownLayerCounter}`,
          kind: VV.layer.kind,
          getRoot: () => XV,
          close: () => {
            (0, JV.i)(XV)
          },
          memoryKey: null
        }, this.dropdownLayers.set(XV, PV)), {
          layer: PV,
          root: XV,
          order: VV.order
        }
      }
      focusPointedStop(VV) {
        const XV = (0, kV.d)(),
          PV = XV ? document.elementFromPoint(XV.x, XV.y) : null;
        if (!PV || !VV.contains(PV)) return;
        const tV = Ht(PV, VV, this.getEnabledCandidates(VV));
        tV && this.setFocus(tV, {
          scroll: !1,
          byUser: !0
        })
      }
      enterLayer(VV, XV) {
        const PV = this.beginLayer(VV, XV),
          tV = Ct();
        return tV && mt(tV, VV.root) ? (this.takeOver(VV.root, tV, this.enteredLayerAtMs), PV) : (this.restoreLayerFocus(VV.root, PV), PV)
      }
      beginLayer(VV, XV) {
        return this.layerKey = XV, this.layerRoot = VV.root, this.lastActivatedKey = null, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoreOnFocusLoss = !1, this.retryMove = null, this.pendingFocus = null, this.confirmPressedOn = null, this.lastRefocusCheckMs = -1 / 0, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.enteredLayerAtMs = performance.now(), this.lastFocusedCentre = null, this.memory.enter(XV)
      }
      restoreLayerFocus(VV, XV) {
        const PV = XV && this.layerKey ? this.findRemembered(VV, this.layerKey) : null;
        this.restoredFromMemory = null !== PV, this.setFocus(null !== PV && void 0 !== PV ? PV : this.pickInitial(VV, {
          waitForContent: !0
        }))
      }
      continueLayer(VV, XV) {
        this.layerKey = VV;
        const PV = this.memory.enter(VV);
        this.restoreOnFocusLoss = PV, this.movedInLayer && !PV && this.rememberFocus(XV)
      }
      resume(VV, XV) {
        var PV;
        const tV = Ct();
        tV && mt(tV, VV) ? this.takeOver(VV, tV, XV) : null !== (PV = this.focused) && void 0 !== PV && PV.isConnected && yt(null, this.focused, (0, JV.w)(this.focused))
      }
      pickPreferred(VV) {
        var XV;
        return null !== (XV = this.layerKey ? this.findRemembered(VV, this.layerKey) : null) && void 0 !== XV ? XV : this.pickInitial(VV, {
          waitForContent: !0
        })
      }
      findRemembered(VV, XV) {
        return this.memory.has(XV) ? this.memory.recall(XV, this.getEnabledCandidates(VV)) : null
      }
      getHandoff() {
        var VV, XV, PV;
        const tV = null !== (VV = this.focused) && void 0 !== VV && VV.isConnected ? this.focused : null,
          pV = null !== (XV = this.layerRoot) && void 0 !== XV && XV.isConnected ? this.layerRoot : null;
        return {
          point: tV ? (0, JV.w)(tV) : null !== (PV = this.lastFocusedCentre) && void 0 !== PV ? PV : this.getLayerStartPoint(pV),
          element: tV,
          direction: null
        }
      }
      getLayerStartPoint(VV) {
        if (!VV) return {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2
        };
        const XV = this.pickInitial(VV, {
          includeDisabled: !0
        });
        return (0, JV.w)(null !== XV && void 0 !== XV ? XV : VV)
      }
      takeOver(VV, XV, PV) {
        const {
          element: tV,
          direction: pV,
          point: fV
        } = XV, IV = tV instanceof HTMLElement && (0, HV.u)(tV, VV) ? tV : null;
        if (!pV) {
          const XV = this.focused;
          return IV ? this.setFocus(IV, {
            scroll: !1,
            byUser: !0
          }) : this.focusNearest(VV, fV), void(this.focused && this.focused === XV && this.focused.isConnected && yt(null, this.focused, (0, JV.w)(this.focused)))
        }
        if (this.dpadRepeats.get(pV).update(!0, PV), IV) return this.setFocus(IV, {
          scroll: !1,
          byUser: !0
        }), void this.move(VV, pV, PV, !0);
        const SV = this.getEnabledCandidates(VV),
          gV = SV.map(xt),
          jV = sP(new DOMRect(fV.x, fV.y, 0, 0), gV, pV),
          ZV = jV >= 0 ? jV : EP(fV, gV);
        this.setFocus(ZV >= 0 ? SV[ZV] : this.pickInitial(VV), {
          byUser: !0
        })
      }
      focusNearest(VV, XV) {
        const PV = this.getEnabledCandidates(VV),
          tV = EP(XV, PV.map(xt));
        this.setFocus(tV >= 0 ? PV[tV] : this.pickInitial(VV), {
          byUser: !0
        })
      }
      pickDefault(VV) {
        let {
          includeDisabled: XV = !1,
          exclude: PV = null
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const tV = [...VV.querySelectorAll(Gt)].filter((tV => (null === PV || void 0 === PV || !PV.has(tV)) && (XV ? (0, HV.z)(tV, VV) : (0, HV.u)(tV, VV)))),
          pV = Dt(tV.map(ut));
        return pV >= 0 ? tV[pV] : null
      }
      pickNewAreaStart(VV, XV) {
        const PV = [...VV.querySelectorAll(Mt)].filter(HV.q);
        for (const tV of [...(0, HV.i)(VV), ...PV]) {
          if (XV.has(tV)) continue;
          const VV = this.getEnabledCandidates(tV),
            PV = Dt(VV.map(ut));
          if (PV >= 0) return VV[PV]
        }
        return null
      }
      pickInitial(VV) {
        let {
          includeDisabled: XV = !1,
          waitForContent: PV = !1,
          enteredAtMs: tV = this.enteredLayerAtMs
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const pV = this.pickDefault(VV, {
          includeDisabled: XV
        });
        if (pV) return pV;
        const fV = VV => XV ? (0, HV.e)(VV) : this.getEnabledCandidates(VV);
        let IV = [];
        for (const bV of (0, HV.i)(VV))
          if (IV = fV(bV), IV.length > 0) break;
        if (0 === IV.length) {
          if (PV && performance.now() - tV < 1e4 && (0, HV.n)(VV)) return null;
          IV = fV(VV)
        }
        const SV = IV.map(xt),
          gV = zV(null),
          jV = IV.filter(((VV, XV) => uV(SV[XV], gV))),
          ZV = jV.length > 0 ? jV : IV,
          cV = Dt(ZV.map(ut));
        return cV >= 0 ? ZV[cV] : null
      }
      validateFocus(VV, XV) {
        if (this.pendingFocus) {
          var PV, tV;
          const pV = this.pendingFocus.find();
          if (pV && (0, HV.u)(pV, VV.root)) return this.pendingFocus = null, void this.setFocus(pV, {
            byUser: !0
          });
          XV > this.pendingFocus.untilMs && (null === (PV = (tV = this.pendingFocus).holdWhile) || void 0 === PV || !PV.call(tV)) && (this.pendingFocus = null)
        }
        const pV = this.focused,
          fV = !!pV && (0, HV.u)(pV, VV.root);
        if (!(!fV && pV && pV === this.lastActivated && XV - this.lastActivatedAtMs < 5e3 && VV.root.contains(pV) && (0, HV.q)(pV) && (0, HV.x)(pV))) {
          if (!fV && this.restoreOnFocusLoss && this.layerKey) return this.restoreOnFocusLoss = !1, this.movedInLayer = !1, this.scrolledInLayer = !1, this.enteredLayerAtMs = XV, void this.restoreLayerFocus(VV.root, !0);
          if ((!fV || !this.movedInLayer && !this.scrolledInLayer) && !(XV - this.lastRefocusCheckMs < (fV ? 200 : 50)))
            if (this.lastRefocusCheckMs = XV, fV) {
              const PV = XV - this.enteredLayerAtMs < 15e3 ? this.pickPreferred(VV.root) : null,
                tV = null !== PV && void 0 !== PV ? PV : this.restoredFromMemory ? null : this.pickDefault(VV.root);
              tV && tV !== pV && this.setFocus(tV)
            } else {
              if (this.lastFocusedCentre && this.movedInLayer) {
                const XV = this.pendingFocus;
                return this.focusNearest(VV.root, this.lastFocusedCentre), void(this.pendingFocus = XV)
              }
              this.setFocus(this.pickPreferred(VV.root))
            }
        }
      }
      handleButtons(VV, XV) {
        if (VV.wasPressed((0, ZV.k)("menuToggleCursor"))) return Ut(this.getHandoff()), !0;
        if (VV.wasPressed((0, ZV.k)("menuBack"))) {
          const VV = (0, JV.i)(XV.root);
          return VV ? this.setFocus(VV, {
            byUser: !0
          }) : GP(this, XV.root) || ((0, JV.f)(XV.root) ? this.returnToOpener(XV.root) : this.backToStrip(XV.root) || ct()), !0
        }
        const PV = (0, ZV.k)("menuConfirm");
        var tV, pV;
        VV.wasPressed(PV) && (this.confirmPressedOn = this.focused, this.confirmRepeatKey = null !== (tV = null === (pV = this.focused) || void 0 === pV ? void 0 : pV.getAttribute("data-pad-repeat")) && void 0 !== tV ? tV : null, this.confirmRepeated = VV.wokeDevice, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now()));
        if (VV.wasReleased(PV)) {
          const VV = this.confirmPressedOn;
          if (this.confirmPressedOn = null, VV && !this.confirmRepeated && VV === this.focused && VV.isConnected && !(0, HV.x)(VV)) {
            const PV = VV.matches("[data-pad-tab]") ? VV.closest(Rt) : null;
            PV ? this.enterTab(VV, PV, XV.root, performance.now()) : this.activate(VV)
          }
          return !0
        }
        return this.repeatConfirm(VV, PV), mP(this, VV, XV)
      }
      repeatConfirm(VV, XV) {
        const PV = this.confirmPressedOn;
        PV && null !== this.confirmRepeatKey && VV.isHeld(XV) && (PV === this.focused && PV.isConnected && !(0, HV.x)(PV) && PV.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? PV.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.confirmRepeated = !0, this.activate(PV)) : this.confirmRepeatKey = null)
      }
      backToStrip(VV) {
        const XV = this.focused;
        if (!(0, bV.j)().menuBackToCategories) return !1;
        const PV = null !== XV && void 0 !== XV && XV.isConnected ? this.tabStripNav.backToStrip(XV, this.getEnabledCandidates(VV), VV) : null;
        return PV && this.setFocus(PV, {
          byUser: !0
        }), null !== PV
      }
      returnToOpener(VV) {
        const XV = this.lastActivatedKey;
        XV && (this.lastActivatedKey = null, this.focusWhenFound((() => {
          var PV;
          return null !== (PV = this.getEnabledCandidates(VV).find((VV => (0, JV.A)(VV) === XV))) && void 0 !== PV ? PV : null
        })))
      }
      activate(VV) {
        var XV;
        if ((0, dt.c)(VV) || (0, JV.D)(VV)) return;
        this.lastActivatedKey = null !== (XV = (0, JV.A)(VV)) && void 0 !== XV ? XV : this.lastActivatedKey, this.lastActivated = VV, this.lastActivatedAtMs = performance.now(), this.rememberFocus(VV);
        const PV = this.layerRoot;
        if (PV) {
          const XV = new Set(PV.querySelectorAll(Gt)),
            tV = new Set(PV.querySelectorAll(`[data-pad-initial-area], ${Mt}`)),
            pV = this.lastActivatedAtMs;
          this.focusWhenFound((() => {
            var pV;
            return (0, HV.u)(VV, PV) ? null : null !== (pV = this.pickDefault(PV, {
              exclude: XV
            })) && void 0 !== pV ? pV : this.pickNewAreaStart(PV, tV)
          }), 5e3, (() => VV.isConnected && (0, HV.x)(VV) && performance.now() - pV < 6e4))
        }(0, JV.b)(VV), (0, JV.h)(VV)
      }
      handleDirections(VV, XV, PV, tV) {
        const pV = dP(XV.layer.kind) ? (0, ZV.k)("chat") : null;
        for (const SV of LV.E) {
          this.dpadRepeats.get(SV).update(VV.isHeld(SV), PV) && (SV !== pV || VV.wasPressed(SV)) && this.move(XV.root, SV, PV, !0)
        }
        const fV = tV ? (0, LV.m)(VV.leftStick, (0, bV.j)().moveDeadzone) : {
            x: 0,
            y: 0
          },
          IV = this.stickRepeat.update((0, LV.qb)(fV), PV);
        if (IV && this.move(XV.root, IV, PV, !0), this.retryMove && PV >= this.retryMove.atMs) {
          const {
            direction: VV
          } = this.retryMove;
          this.retryMove = null, this.move(XV.root, VV, PV, !1)
        }
      }
      move(VV, XV, PV, tV) {
        var pV;
        let fV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.pendingFocus && this.pendingFocus === (null === (pV = this.tabOpenWait) || void 0 === pV ? void 0 : pV.wait) && XV === this.tabOpenWait.direction) return;
        this.pendingFocus = null;
        const IV = this.focused;
        if (!IV || !IV.isConnected) {
          const XV = this.pickInitial(VV);
          return void(XV && this.setFocus(XV, {
            byUser: !0
          }))
        }
        const SV = "Left" === XV || "Right" === XV,
          gV = SV ? (0, dt.c)(IV) : null;
        if (gV) return void gV.adjust("Left" === XV ? -1 : 1);
        const jV = VV => null !== VV.closest("[data-pad-friends-column]"),
          ZV = jV(IV),
          cV = xt(IV),
          bV = SV || IV.closest(Rt) ? null : (VV => {
            const XV = new Map;
            return PV => {
              const tV = PV.closest(Rt);
              if (!tV) return !1;
              let pV = XV.get(tV);
              if (void 0 === pV) {
                const PV = xt(tV);
                pV = eP(VV, PV) && (PV.right <= VV.left || PV.left >= VV.right), XV.set(tV, pV)
              }
              return pV
            }
          })(cV),
          kV = null !== IV.closest(Nt),
          LV = this.getEnabledCandidates(VV).filter((VV => VV !== IV && (SV || jV(VV) === ZV) && !(null !== bV && void 0 !== bV && bV(VV)) && (kV || !VV.closest(Nt)))),
          TV = LV.map(xt),
          wV = KV(IV, "y", VV),
          nV = zV(wV);
        if (!fV && !uV(cV, nV)) {
          const VV = LV.filter(((VV, XV) => uV(TV[XV], nV)));
          if (VV.length > 0) {
            const XV = {
              x: nV.left + nV.width / 2,
              y: nV.top + nV.height / 2
            };
            return void this.setFocus(VV[EP(XV, VV.map(xt))], {
              byUser: !0
            })
          }
        }
        const eV = SV ? ((VV, XV, PV) => {
            const tV = xt(VV),
              pV = VV.closest(Rt),
              fV = pV ? xt(pV) : null;
            return XV.map(((XV, IV) => {
              const SV = PV[IV];
              if (SV.bottom > tV.top && SV.top < tV.bottom) return !0;
              const gV = XV.closest(Rt);
              if (pV && fV) return gV !== pV && (null !== gV || SV.bottom <= fV.top || SV.top >= fV.bottom);
              if (gV) return !eP(tV, xt(gV));
              let jV = VV;
              for (let PV = VV.parentElement; PV && !PV.contains(XV); PV = PV.parentElement) jV = PV;
              const ZV = xt(jV);
              return SV.right > ZV.left && SV.left < ZV.right
            }))
          })(IV, LV, TV) : void 0,
          sV = SV && !IV.closest(Rt) ? (VV => VV.map((VV => !VV.closest(zt))))(LV) : void 0,
          YV = ((VV, XV) => {
            const PV = [];
            for (let pV = VV; pV; pV = pV.parentElement) PV.push(pV);
            const tV = new Map;
            return PV.forEach(((VV, XV) => {
              tV.set(VV, PV.length - 1 - XV)
            })), XV.map((VV => {
              for (let XV = VV; XV; XV = XV.parentElement) {
                const VV = tV.get(XV);
                if (void 0 !== VV) return VV
              }
              return -1
            }))
          })(IV, LV),
          UV = SV ? "x" : "y",
          CV = KV(IV, UV, VV);
        let lV = sP(cV, TV, XV, YV, eV, sV);
        if (lV >= 0 && CV && !CV.contains(LV[lV])) {
          const VV = LV.flatMap(((VV, XV) => CV.contains(VV) ? [XV] : [])),
            PV = XV => XV && VV.map((VV => XV[VV])),
            tV = sP(cV, VV.map((VV => TV[VV])), XV, VV.map((VV => YV[VV])), PV(eV), PV(sV));
          lV = tV >= 0 ? VV[tV] : lV
        }
        if (lV >= 0) return void this.moveTo(IV, LV[lV], LV, VV, XV, fV);
        if (!tV) return;
        const EV = "Right" === XV || "Down" === XV ? 1 : -1;
        if (CV && aV(CV, UV, EV)) {
          const VV = "y" === UV ? CV.clientHeight : CV.clientWidth;
          iV(CV, UV, EV * VV * .5), this.retryMove = {
            direction: XV,
            atMs: PV + 80
          }
        }
      }
      moveTo(VV, XV, PV, tV, pV, fV) {
        const IV = this.tabStripNav.findTabContent(VV, XV, PV);
        IV && "true" !== VV.dataset.padSelected ? this.openTab(VV, IV, tV, pV) : fV && !IV || this.setFocus(this.tabStripNav.redirect(VV, XV, PV, tV), {
          byUser: !0
        })
      }
      openTab(VV, XV, PV, tV) {
        const pV = XV.parentElement;
        (0, JV.b)(VV), this.focusWhenFound((() => "true" !== VV.dataset.padSelected ? null : XV.isConnected ? this.tabStripNav.pickContentStart(XV, this.getEnabledCandidates(PV), PV) : pV ? this.tabStripNav.pickReplacedContentStart(VV, pV, this.getEnabledCandidates(PV), PV) : null), 3e3), this.tabOpenWait = {
          wait: this.pendingFocus,
          direction: tV
        }
      }
      enterTab(VV, XV, PV, tV) {
        this.move(PV, (VV => {
          const XV = [...VV.querySelectorAll(Qt)].filter((XV => XV.closest(Bt) === VV));
          if (XV.length >= 2) {
            const VV = XV[0].getBoundingClientRect(),
              PV = XV[1].getBoundingClientRect();
            return Math.abs(PV.top - VV.top) > Math.abs(PV.left - VV.left) ? "Right" : "Down"
          }
          const PV = VV.getBoundingClientRect();
          return PV.height > PV.width ? "Right" : "Down"
        })(XV), tV, !1, !0), this.focused !== VV || this.pendingFocus || this.activate(VV)
      }
      handleScroll(VV, XV) {
        const PV = (0, LV.m)(VV.rightStick, .2);
        if (0 === PV.x && 0 === PV.y) return void(this.scrollRemainder = {
          x: 0,
          y: 0
        });
        const tV = VV.dtMs / 1e3;
        for (const fV of ["x", "y"]) {
          var pV;
          const VV = PV[fV];
          if (0 === VV) continue;
          const IV = null !== (pV = KV(this.focused, fV, XV.root)) && void 0 !== pV ? pV : WV(XV.root, fV);
          if (!IV) continue;
          const SV = Math.sign(VV) * VV * VV * 1500 * tV + this.scrollRemainder[fV],
            gV = Math.trunc(SV);
          this.scrollRemainder[fV] = SV - gV, 0 !== gV && (iV(IV, fV, gV), this.scrolledInLayer = !0)
        }
      }
    };
    var Xp = PV(9957);
    var Pp = PV(10459);
    const tp = {
        duration: 80,
        strongMagnitude: .2,
        weakMagnitude: .2,
        needsPadInUse: !1
      },
      pp = {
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
          ...tp,
          minIntervalMs: 1e3
        },
        preview: {
          ...tp,
          minIntervalMs: 0
        }
      };
    const fp = new class {
        constructor(VV) {
          this.deps = VV, this.lastPlayedMs = {}, this.loggedFailure = !1, this.logFailure = VV => {
            this.loggedFailure || (this.loggedFailure = !0, console.warn("Controller vibration failed; further failures are not logged.", VV))
          }
        }
        play(VV, XV) {
          const PV = pp[VV];
          if (!this.deps.isVibrationOn() || PV.needsPadInUse && !this.deps.isPadInUse()) return !1;
          const tV = this.lastPlayedMs[VV];
          if (void 0 !== tV && XV - tV < PV.minIntervalMs) return !1;
          const pV = this.deps.getActuator();
          if (!pV) return !1;
          this.lastPlayedMs[VV] = XV;
          const {
            duration: fV,
            strongMagnitude: IV,
            weakMagnitude: SV
          } = PV;
          try {
            pV.playEffect("dual-rumble", {
              duration: fV,
              strongMagnitude: IV,
              weakMagnitude: SV
            }).catch(this.logFailure)
          } catch (gV) {
            this.logFailure(gV)
          }
          return !0
        }
      }({
        getActuator: () => (VV => {
          const XV = null === VV || void 0 === VV ? void 0 : VV.vibrationActuator;
          return "function" === typeof(null === XV || void 0 === XV ? void 0 : XV.playEffect) ? XV : null
        })(IV.g.getActiveGamepad()),
        isVibrationOn: () => (0, bV.j)().vibration,
        isPadInUse: kV.l
      }),
      Ip = VV => {
        fp.play(VV, performance.now())
      };
    var Sp = PV(9966),
      gp = PV(4548),
      jp = PV(124),
      Zp = PV(42),
      cp = PV(717);
    class bp {
      constructor(VV) {
        this.deps = VV
      }
      check() {
        let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const XV = this.deps.isPadActive() ? this.deps.getPadFamily() : null;
        if (!XV) return "skipped";
        const PV = VV ? this.deps.getVisitId() : this.deps.peekVisitId();
        return null === PV || this.deps.readReportedVisitId() === PV ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(PV), this.deps.gc(XV, this.deps.getInputType()), "reported") : "notReady"
      }
    }
    const kp = "controllerUsageReportedVisit";
    var Lp = PV(1634),
      Tp = PV(2068),
      wp = PV(701),
      np = PV(1728),
      ep = PV(1406);
    const sp = VV => ({
        translationKey: `controller:${VV}`
      }),
      Yp = {
        A: "A",
        B: "B",
        X: "X",
        Y: "Y",
        LB: "LB",
        RB: "RB",
        LT: "LT",
        RT: "RT",
        View: sp("padButtonView"),
        Menu: sp("padButtonMenu"),
        LS: "L3",
        RS: "R3",
        Up: sp("padButtonDpadUp"),
        Down: sp("padButtonDpadDown"),
        Left: sp("padButtonDpadLeft"),
        Right: sp("padButtonDpadRight"),
        Home: sp("padButtonHome"),
        LeftStick: sp("padButtonLeftStick"),
        RightStick: sp("padButtonRightStick")
      },
      Up = {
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
          View: sp("padButtonCreate"),
          Menu: sp("padButtonOptions")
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
      Cp = (VV, XV) => {
        var PV;
        const tV = null !== (PV = Up[VV][XV]) && void 0 !== PV ? PV : Yp[XV];
        return "string" === typeof tV ? tV : (0, pV.B)(ep.h.get().getCurrentLanguageCode(), tV.translationKey)
      },
      lp = VV => {
        let {
          glyph: XV,
          family: PV,
          className: tV
        } = VV;
        const pV = (0, kV.G)(),
          fV = null !== PV && void 0 !== PV ? PV : pV,
          IV = (0, Sp.f)(fV, XV);
        return (0, QV.jsx)("span", {
          className: BV()("ControllerGlyph", tV),
          role: "img",
          "aria-label": Cp(fV, XV),
          style: {
            "--pad-glyph-mask": `url(${IV})`,
            "--pad-glyph-aspect": (0, Sp.b)(fV, XV)
          }
        })
      };
    var Ep = PV(2271);
    const Op = VV => {
      let {
        action: XV
      } = VV;
      const {
        t: PV
      } = (0, pV.F)();
      switch (XV.kind) {
        case "reload":
          return (0, QV.jsx)("span", {
            children: PV("controller:gameplayReload")
          });
        case "specialAction":
          return null;
        case "customButton":
          return (0, QV.jsx)(Ep.b, {
            text: XV.description ? [{
              icon: XV.icon
            }, ` ${XV.description}`] : [{
              icon: XV.icon
            }]
          });
        case "touchButton":
          return (0, QV.jsx)(Ep.b, {
            text: XV.label
          })
      }
    };
    var Fp = PV(10466);
    const Kp = VV => {
      let {
        hold: XV
      } = VV;
      return (0, QV.jsx)("div", {
        className: "DropStackFillTrack",
        style: {
          "--pad-drop-stack-hold": `${XV.holdMs}ms`
        },
        children: (0, QV.jsx)("div", {
          className: "DropStackFillBar"
        })
      }, XV.id)
    };
    var rp = PV(10488),
      Wp = PV(10497),
      dp = PV(10503),
      ap = PV(10485);
    const ip = () => {
        const {
          gameState: VV
        } = (0, gV.k)(["gameState"]), XV = (0, kV.C)(), [tV, pV] = (0, vV.useState)(!1), [fV, IV] = (0, vV.useState)(!1);
        return (0, vV.useEffect)((() => {
          "inGame" === VV && pV(!0)
        }), [VV]), (0, vV.useEffect)((() => {
          if (!tV) return;
          let VV = null,
            XV = !1;
          return (wp.F ? Promise.all([PV.e(89), PV.e(112), PV.e(322), PV.e(222), PV.e(271), PV.e(260), PV.e(111)]).then((() => PV(43853))).then((VV => VV.startWasmPadGameplay)) : Promise.all([PV.e(89), PV.e(279), PV.e(278), PV.e(119), PV.e(93), PV.e(90), PV.e(91), PV.e(92), PV.e(214), PV.e(275), PV.e(95), PV.e(112), PV.e(268), PV.e(138), PV.e(118), PV.e(281), PV.e(219), PV.e(272), PV.e(136), PV.e(109), PV.e(94), PV.e(183), PV.e(184), PV.e(271), PV.e(218)]).then((() => PV(43969))).then((VV => VV.startPadGameplay))).then((PV => {
            XV || (VV = PV())
          })).catch((VV => {
            console.error("Pad gameplay failed to load", VV), XV || IV(!0)
          })), () => {
            var PV;
            XV = !0, null === (PV = VV) || void 0 === PV || PV()
          }
        }), [tV]), (0, vV.useEffect)((() => {
          fV && XV && (IV(!1), Lp.NotificationProvider.showPromptPopup({
            title: "controller:gameplayLoadFailedTitle",
            subtitle: "controller:gameplayLoadFailedSubtitle",
            confirmText: "settingsMenu:reloadPagePopupConfirm",
            confirmTooltip: "",
            cancelText: "general:cancel",
            cancelTooltip: ""
          }).getResult().then((VV => {
            !0 === VV && (0, Tp.reloadBloxd)()
          })))
        }), [fV, XV]), (0, QV.jsxs)(QV.Fragment, {
          children: [(0, QV.jsx)(zp, {}), (0, QV.jsx)(vp, {}), (0, QV.jsx)(Dp, {})]
        })
      },
      zp = () => {
        const {
          t: VV
        } = (0, pV.F)(), XV = (0, kV.C)(), {
          gameState: PV,
          isUiHidden: tV
        } = (0, gV.k)(["gameState", "isUiHidden"]), {
          hideButtonHints: fV
        } = (0, bV.q)(), IV = (0, Fp.h)(), SV = (0, Fp.k)(), [jV, cV] = (0, vV.useState)(dp.e);
        return (0, np.f)(ap.m, cV), !XV || fV || tV || "inGame" !== PV || !IV && !jV ? null : (0, QV.jsxs)("div", {
          className: "PadActionHint SmallTextBold",
          children: [IV && (0, QV.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, QV.jsx)(lp, {
              glyph: (0, ZV.k)("actionButton")
            }), (0, QV.jsx)(Op, {
              action: IV
            }), SV && (0, QV.jsx)("span", {
              className: "PadActionHintMore",
              children: VV("controller:gameplayActionWheelHint")
            })]
          }), jV && (0, QV.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, QV.jsx)(lp, {
              glyph: (0, ZV.k)("pickBlock")
            }), (0, QV.jsx)("span", {
              children: VV("controller:gameplayPickBlock")
            })]
          })]
        })
      },
      vp = () => {
        const {
          t: VV
        } = (0, pV.F)(), XV = (0, kV.C)(), {
          gameState: PV,
          isUiHidden: tV
        } = (0, gV.k)(["gameState", "isUiHidden"]), [fV, IV] = (0, vV.useState)(rp.b);
        return (0, np.f)(ap.k, IV), XV && !tV && "inGame" === PV && fV ? (0, QV.jsxs)("div", {
          className: "PadDropStackFill SmallTextBold",
          children: [(0, QV.jsx)("span", {
            children: VV("controller:gameplayDropStack")
          }), (0, QV.jsx)(Kp, {
            hold: fV
          })]
        }) : null
      },
      Dp = () => {
        const {
          t: VV
        } = (0, pV.F)(), XV = (0, kV.C)(), {
          gameState: PV,
          isUiHidden: tV
        } = (0, gV.k)(["gameState", "isUiHidden"]), {
          hideButtonHints: fV
        } = (0, bV.q)(), [IV, SV] = (0, vV.useState)(Wp.e);
        return (0, np.f)(ap.i, SV), XV && !tV && "inGame" === PV && IV ? (0, QV.jsxs)("div", {
          className: "PadAttackLatchedHint SmallTextBold",
          children: [!fV && (0, QV.jsx)(lp, {
            glyph: (0, ZV.k)("attack")
          }), (0, QV.jsx)("span", {
            children: VV("controller:gameplayAttackLatched")
          })]
        }) : null
      };
    var Bp = PV(10507),
      Qp = PV(2323),
      op = PV(3727),
      hp = PV(9942);
    const qp = VV => VV && !(0, Bp.d)(Qp.c.get("shopInfo")),
      Gp = () => {
        const VV = "inGame" === (0, gV.k)(["gameState"]).gameState;
        return (0, op.g)("shopInfo", (() => {
          (0, hp.i)(qp(VV))
        })), (0, vV.useEffect)((() => {
          (0, hp.i)(qp(VV))
        }), [VV]), null
      },
      Jp = () => {
        const {
          t: VV
        } = (0, pV.F)(), {
          hideButtonHints: XV
        } = (0, bV.q)();
        (0, kV.G)();
        const PV = (0, BX.g)();
        return (0, vV.useEffect)((() => (() => {
          const VV = cV.d.register({
              name: "inventory",
              isActive: pP.isActive,
              onFrame: pP.onFrame,
              onDeactivate: pP.onDeactivate,
              wakePressActs: pP.wakePressActs
            }),
            XV = VV => {
              pP.noteRealPointer(VV), pP.shouldBlockRealPointer(VV) && VV.stopPropagation()
            };
          for (const IV of fP) window.addEventListener(IV, XV, !0);
          const PV = (0, xV.i)((() => {
              "inventory" !== cV.d.getActiveConsumerName() && pP.forgetSurface()
            })),
            tV = VV => {
              const XV = VV.target;
              (0, kV.l)() && (0, MV.k)(XV) && XV.closest(UX) && (0, xV.h)() && (0, xV.n)(XV)
            };
          document.addEventListener("focusout", tV, !0);
          const {
            invalidate: pV,
            onScroll: fV
          } = pP.targets;
          return document.addEventListener("scroll", fV, !0), window.addEventListener("resize", pV), () => {
            VV(), PV();
            for (const VV of fP) window.removeEventListener(VV, XV, !0);
            document.removeEventListener("scroll", fV, !0), document.removeEventListener("focusout", tV, !0), window.removeEventListener("resize", pV), pP.targets.disconnect()
          }
        })()), []), (0, QV.jsxs)(QV.Fragment, {
          children: [(0, QV.jsx)(GV, {
            placer: pP.ring,
            className: "InventorySlotCursorRing"
          }), PV.showing && !XV && (0, QV.jsx)("div", {
            className: "InventorySlotCursorHints SmallTextBold",
            children: yV(PV).map((XV => {
              let {
                actions: tV,
                labelKey: pV
              } = XV;
              return (0, QV.jsxs)("div", {
                className: "InventorySlotCursorHint",
                children: [tV.map((VV => (0, QV.jsx)(lp, {
                  glyph: (0, ZV.k)(VV)
                }, VV))), (0, QV.jsx)("span", {
                  children: VV(`controller:${pV}`)
                }), "inventoryDrop" === pV && PV.dropStackHold && (0, QV.jsx)(Kp, {
                  hold: PV.dropStackHold
                })]
              }, pV)
            }))
          })]
        })
      },
      Np = [{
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
      Rp = VV => Array.from(VV).map((VV => ({
        type: "char",
        char: VV,
        width: 1
      }))),
      Mp = function(VV) {
        return {
          type: "command",
          command: VV,
          width: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1
        }
      },
      Ap = [Mp("page", 2), Mp("otherPage"), Mp("caretLeft"), Mp("space", 3), Mp("caretRight"), Mp("close", 1.5), Mp("submit", 1.5)],
      yp = [Mp("page", 2), Mp("otherPage"), Mp("caretLeft"), Mp("space", 2), Mp("caretRight"), Mp("newline"), Mp("close", 1.5), Mp("submit", 1.5)],
      xp = [
        [...Rp("1234567890"), Mp("backspace")], Rp("qwertyuiop/"), Rp("asdfghjkl'?"), [Mp("shift", 2), ...Rp("zxcvbnm,.")]
      ],
      Hp = [
        [...Rp("1234567890"), Mp("backspace")], Rp("!@#$%^&*()/"), Rp('-_=+[]{};:"'), Rp("~`|\\<>'\u20ac\xa3,.")
      ],
      mp = {
        letters: xp,
        accents: [
          [...Rp("1234567890"), Mp("backspace")], Rp("\xe1\xe9\xed\xf3\xfa\xe0\xe8\xec\xf2\xf9\xf1"), Rp("\xe2\xea\xee\xf4\xfb\xe4\xeb\xef\xf6\xfc\xe7"), [Mp("shift", 2), ...Rp("\xe3\xf5\xdf\u0153\u011f\u015f\u0131\xbf\xa1")]
        ],
        symbols: Hp
      },
      Vf = new Set(["de", "es", "fr", "it", "nl", "pt", "pt-BR", "tr", "vi"]),
      Xf = (VV, XV) => "letters" === VV ? XV ? {
        page: "accents",
        otherPage: "symbols"
      } : {
        page: "symbols",
        otherPage: "accents"
      } : {
        page: "letters",
        otherPage: "accents" === VV ? "symbols" : "accents"
      },
      Pf = function(VV, XV) {
        const PV = ((VV, XV) => [...mp[VV], XV ? yp : Ap])(VV, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
        if (0 === XV) return PV;
        const tV = Math.min(2, tf(PV[0]) / XV);
        return [Array.from({
          length: XV
        }, ((VV, XV) => ({
          type: "phrase",
          phraseIndex: XV,
          width: tV
        }))), ...PV]
      },
      tf = VV => VV.reduce(((VV, XV) => VV + XV.width), 0),
      pf = VV => Math.max(...VV.map(tf)),
      ff = (VV, XV) => {
        const PV = VV[XV.row];
        let tV = (pf(VV) - tf(PV)) / 2;
        for (let pV = 0; pV < XV.col; pV++) tV += PV[pV].width;
        return tV + PV[XV.col].width / 2
      },
      If = (VV, XV, PV) => {
        let tV = 0,
          pV = 1 / 0;
        for (let fV = 0; fV < VV[XV].length; fV++) {
          const IV = Math.abs(ff(VV, {
            row: XV,
            col: fV
          }) - PV);
          IV < pV - 1e-9 && (tV = fV, pV = IV)
        }
        return tV
      },
      Sf = (VV, XV) => {
        const PV = Math.max(0, Math.min(VV.length - 1, XV.row));
        return {
          row: PV,
          col: Math.max(0, Math.min(VV[PV].length - 1, XV.col))
        }
      },
      gf = (VV, XV, PV) => "once" === VV && XV - PV <= 400 ? "caps" : "off" === VV ? "once" : "off",
      jf = (VV, XV) => "once" === VV && (VV => VV.toLowerCase() !== VV.toUpperCase())(XV) ? "off" : VV,
      Zf = (VV, XV, PV) => {
        if ("symbols" === XV || "off" === PV) return VV;
        const tV = VV.toUpperCase();
        return 1 === tV.length ? tV : VV
      };
    var bf = PV(10371),
      kf = PV(10522);
    const Lf = {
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
      Tf = ["HI", "nameTag"],
      wf = VV => {
        const XV = VV.target instanceof HTMLTextAreaElement && !Tf.includes(VV.kind);
        return Pf(VV.page, "chat" === VV.kind ? kf.f.length : 0, XV)
      },
      nf = VV => {
        const XV = VV.getBoundingClientRect(),
          PV = window.innerHeight,
          tV = XV.top + XV.height / 2 < PV / 2 ? "bottom" : "top",
          pV = "bottom" === tV ? PV - XV.bottom - 6 : XV.top - 6;
        return {
          placement: tV,
          maxHeightPx: Math.min(.46 * PV, Math.max(.3 * PV, pV))
        }
      },
      ef = VV => {
        (0, KP.h)(VV) ? (0, KP.e)().close(): (Vp.noteChosenStop(VV), VV.blur())
      };
    class sf {
      constructor(VV) {
        this.host = VV, this.lastShiftPressMs = -1 / 0, this.phraseTexts = [], this.phrasesFill = !1
      }
      setPhraseRow(VV, XV) {
        this.phraseTexts = VV, this.phrasesFill = XV
      }
      pressKey(VV) {
        const XV = this.host.getState(),
          PV = wf(XV),
          tV = PV[VV.row][VV.col];
        this.host.setState({
          ...XV,
          focus: VV,
          preferredX: ff(PV, VV)
        }), "char" === tV.type ? this.typeChar(tV.char) : "command" === tV.type ? this.runCommand(tV.command) : this.sendPhrase(tV.phraseIndex)
      }
      runCommand(VV) {
        const XV = this.host.getState();
        switch (VV) {
          case "backspace":
            (0, MV.d)(XV.target);
            break;
          case "space":
            (0, MV.h)(XV.target, " ");
            break;
          case "newline":
            (0, MV.h)(XV.target, "\n");
            break;
          case "caretLeft":
            (0, MV.o)(XV.target, -1);
            break;
          case "caretRight":
            (0, MV.o)(XV.target, 1);
            break;
          case "shift": {
            const VV = performance.now();
            this.host.setState({
              ...XV,
              shift: gf(XV.shift, VV, this.lastShiftPressMs)
            }), this.lastShiftPressMs = VV;
            break
          }
          case "page":
          case "otherPage": {
            const PV = Xf(XV.page, XV.accentsFirst)[VV];
            this.host.setState({
              ...XV,
              page: PV,
              focus: Sf(wf({
                ...XV,
                page: PV
              }), XV.focus)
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
            (0, KP.h)(XV.target) && (0, KP.e)().selectNextChannel()
        }
      }
      submit() {
        var VV, XV;
        const {
          target: PV
        } = this.host.getState();
        this.host.hide(), (0, KP.h)(PV) ? (0, KP.e)().submit() : (Vp.noteChosenStop(PV), null === (VV = (XV = (0, KP.f)(PV)).submit) || void 0 === VV || VV.call(XV), document.activeElement === PV && PV.blur())
      }
      close() {
        const {
          target: VV
        } = this.host.getState();
        this.host.hide(), ef(VV)
      }
      typeChar(VV) {
        const {
          target: XV,
          page: PV,
          shift: tV
        } = this.host.getState();
        (0, MV.h)(XV, Zf(VV, PV, tV)), this.host.setState({
          ...this.host.getState(),
          shift: jf(tV, VV)
        })
      }
      sendPhrase(VV) {
        if (this.phrasesFill) {
          const {
            target: XV
          } = this.host.getState(), PV = this.phraseTexts[VV];
          PV && (XV.setSelectionRange(0, XV.value.length), (0, MV.h)(XV, PV))
        } else kf.j.claim(performance.now()) && (this.host.hide(), (0, KP.e)().sendLine(this.phraseTexts[VV]))
      }
    }
    var Yf = PV(10397);
    const Uf = {
        initialDelayMs: 380,
        intervalMs: 85
      },
      Cf = {
        initialDelayMs: 400,
        intervalMs: 55
      };
    class lf {
      constructor(VV, XV) {
        this.host = VV, this.editor = XV, this.lastDirection = null, this.navRepeat = new LV.e((0, TV.e)(Uf)), this.commandRepeats = new Map(Np.filter((VV => {
          let {
            repeats: XV
          } = VV;
          return XV
        })).map((VV => {
          let {
            command: XV
          } = VV;
          return [XV, (0, TV.e)(Cf)]
        })))
      }
      reset() {
        this.navRepeat.reset();
        for (const VV of this.commandRepeats.values()) VV.reset()
      }
      onVisibleFrame(VV) {
        const XV = performance.now();
        for (const {
            command: pV,
            action: fV
          }
          of Np) {
          const PV = (0, ZV.k)(fV),
            tV = this.commandRepeats.get(pV);
          if ((tV ? tV.update(VV.isHeld(PV), XV) : VV.wasPressed(PV)) && (this.editor.runCommand(pV), !this.host.getState().visible)) return
        }
        if (VV.wasPressed((0, ZV.k)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
        const PV = this.readNavDirection(VV);
        this.lastDirection = PV;
        const tV = this.navRepeat.update(PV, XV);
        tV && this.navigate(tV)
      }
      onHiddenFrame(VV, XV) {
        var PV;
        if (VV.wasPressed((0, ZV.k)("keyboardClose"))) return void ef(XV);
        const tV = (0, ZV.k)("keyboardType");
        if (VV.wasPressed(tV)) return cV.d.consumeButton(tV), void this.host.open(XV);
        const pV = this.readNavDirection(VV),
          fV = null !== pV && pV !== this.lastDirection;
        if (this.lastDirection = pV, !fV || (0, KP.h)(XV)) return;
        const IV = (null === (PV = Zt()) || void 0 === PV ? void 0 : PV.root.contains(XV)) || null !== XV.closest(".EntireInventoryWrapper");
        ef(XV), IV && cV.d.handOffHeldInput()
      }
      navigate(VV) {
        const XV = this.host.getState();
        if ("Up" === VV && 0 === XV.focus.row && "chat" === XV.kind) return (0, KP.e)().stepHistory(), void this.host.setState({
          ...XV
        });
        const PV = ((VV, XV, PV, tV) => {
          if ("Left" === PV || "Right" === PV) {
            const tV = VV[XV.row].length,
              pV = (XV.col + ("Right" === PV ? 1 : -1) + tV) % tV,
              fV = {
                row: XV.row,
                col: pV
              };
            return {
              pos: fV,
              preferredX: ff(VV, fV)
            }
          }
          const pV = (XV.row + ("Down" === PV ? 1 : -1) + VV.length) % VV.length;
          return {
            pos: {
              row: pV,
              col: If(VV, pV, tV)
            },
            preferredX: tV
          }
        })(wf(XV), XV.focus, VV, XV.preferredX);
        this.host.setState({
          ...XV,
          focus: PV.pos,
          preferredX: PV.preferredX
        })
      }
      readNavDirection(VV) {
        for (const XV of LV.E)
          if (VV.isHeld(XV)) return XV;
        return (0, LV.qb)((0, LV.m)(VV.leftStick, (0, bV.j)().moveDeadzone))
      }
    }
    const Ef = ["Up", "Down", "Left", "Right"],
      Of = new Set(["CapsLock", "Control", "Fn", "FnLock", "Hyper", "NumLock", "ScrollLock", "Shift", "Super"]);
    const Ff = new class {
      constructor() {
        this.state = Lf, this.listeners = new Set, this.ownedField = null, this.pendingChatInput = null, this.pendingChatTimeout = 0, this.savedInputMode = null, this.editor = new sf(this), this.padInput = new lf(this, this.editor)
      }
      getState() {
        return this.state
      }
      setState(VV) {
        const XV = VV.visible !== this.state.visible;
        this.state = VV;
        for (const PV of this.listeners) PV();
        XV && jV.j.mZ(Yf.c, VV.visible)
      }
      subscribe(VV) {
        return this.listeners.add(VV), () => {
          this.listeners.delete(VV)
        }
      }
      install() {
        const VV = cV.d.register({
            name: "keyboard",
            isActive: () => this.state.visible || (0, MV.k)(document.activeElement),
            onFrame: VV => {
              this.onFrame(VV)
            },
            onDeactivate: () => {
              this.padInput.reset()
            },
            wakePressActs: VV => Ef.includes(VV) || !this.state.visible && VV === (0, ZV.k)("keyboardType")
          }),
          XV = VV => {
            const XV = VV.target;
            (0, MV.k)(XV) && (XV === this.pendingChatInput || (0, kV.l)() ? this.open(XV) : this.state.visible && XV !== this.state.target && (this.ownedField = null, this.hide()))
          },
          PV = () => {
            setTimeout((() => {
              this.releaseLostField()
            }), 0)
          },
          tV = VV => {
            VV.isTrusted && this.state.visible && (VV => !VV.repeat && !Of.has(VV.key) && !(0, bf.c)(VV.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(VV.key))(VV) && this.hide()
          },
          pV = () => {
            this.state.visible && this.setState({
              ...this.state,
              ...nf(this.state.target)
            })
          };
        document.addEventListener("focusin", XV, !0), document.addEventListener("focusout", PV, !0), window.addEventListener("keydown", tV, !0), window.addEventListener("resize", pV);
        const fV = jV.j.subscribe(ap.b, (() => {
            this.openChat()
          })),
          IV = jV.j.subscribe(Yf.d, (VV => {
            this.openForField(VV)
          }));
        return () => {
          VV(), document.removeEventListener("focusin", XV, !0), document.removeEventListener("focusout", PV, !0), window.removeEventListener("keydown", tV, !0), window.removeEventListener("resize", pV), jV.j.unsubscribe(fV), jV.j.unsubscribe(IV), this.clearPendingChat(), this.hide(), this.ownedField = null
        }
      }
      openChat() {
        const VV = (0, KP.e)();
        VV ? document.activeElement !== VV.input ? (this.clearPendingChat(), this.pendingChatInput = VV.input, this.pendingChatTimeout = window.setTimeout((() => {
          this.pendingChatInput = null
        }), 250), VV.open()) : this.open(VV.input) : console.warn("controllerOpenChat with no chat mounted")
      }
      openForField(VV) {
        (0, MV.k)(VV) ? (document.activeElement !== VV && VV.focus(), document.activeElement === VV && this.open(VV)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", VV)
      }
      open(VV) {
        var XV;
        if (this.clearPendingChat(), this.ownedField = VV, this.state.visible && this.state.target === VV) return;
        this.restoreInputMode(), (0, MV.s)(VV), this.savedInputMode = VV.getAttribute("inputmode"), VV.setAttribute("inputmode", "none");
        const PV = {
          ...Lf,
          visible: !0,
          target: VV,
          kind: (0, KP.h)(VV) ? "chat" : null !== (XV = (0, KP.f)(VV).kind) && void 0 !== XV ? XV : null,
          accentsFirst: (tV = ep.h.get().getCurrentLanguageCode(), Vf.has(tV)),
          ...nf(VV)
        };
        var tV;
        const pV = wf(PV),
          fV = ((VV, XV) => {
            for (let PV = 0; PV < VV.length; PV++) {
              const tV = VV[PV].findIndex((VV => "char" === VV.type && VV.char === XV));
              if (-1 !== tV) return {
                row: PV,
                col: tV
              }
            }
            return null
          })(pV, "q");
        this.padInput.reset(), this.setState({
          ...PV,
          focus: fV,
          preferredX: ff(pV, fV)
        })
      }
      hide() {
        this.state.visible && (this.restoreInputMode(), this.padInput.reset(), this.setState(Lf))
      }
      onFrame(VV) {
        if (this.releaseLostField()) return;
        const XV = document.activeElement;
        this.state.visible ? this.padInput.onVisibleFrame(VV) : (0, MV.k)(XV) && this.padInput.onHiddenFrame(VV, XV)
      }
      releaseLostField() {
        const VV = this.ownedField;
        return !(null === VV || VV.isConnected && document.activeElement === VV) && (this.ownedField = null, this.hide(), !0)
      }
      clearPendingChat() {
        window.clearTimeout(this.pendingChatTimeout), this.pendingChatInput = null
      }
      restoreInputMode() {
        const {
          target: VV
        } = this.state;
        VV && (null === this.savedInputMode ? VV.removeAttribute("inputmode") : VV.setAttribute("inputmode", this.savedInputMode), this.savedInputMode = null)
      }
    };
    var Kf = PV(10531),
      rf = PV(4198);
    const Wf = new Map(Np.map((VV => {
        let {
          command: XV,
          action: PV
        } = VV;
        return [XV, PV]
      }))),
      df = {
        letters: "ABC",
        accents: "\xe0\xe9",
        symbols: "&123"
      },
      af = {
        chat: "controller:keyboardTargetChat",
        sign: "controller:keyboardTargetSign",
        nameTag: "controller:keyboardTargetNameTag",
        book: "controller:keyboardTargetBook",
        HI: "controller:keyboardTargetBookTitle"
      },
      zf = VV => {
        const XV = (() => {
          const [, VV] = (0, vV.useReducer)((VV => VV + 1), 0);
          return VV
        })();
        (0, vV.useEffect)((() => {
          if (!VV) return;
          const PV = ["input", "select", "selectionchange", "keyup", "pointerup"];
          for (const pV of PV) VV.addEventListener(pV, XV);
          document.addEventListener("selectionchange", XV);
          const tV = new MutationObserver(XV);
          return tV.observe(VV, {
            attributeFilter: ["placeholder"]
          }), () => {
            tV.disconnect();
            for (const tV of PV) VV.removeEventListener(tV, XV);
            document.removeEventListener("selectionchange", XV)
          }
        }), [VV, XV])
      },
      uf = VV => {
        VV.preventDefault()
      },
      vf = VV => {
        "mouse" !== VV.pointerType && VV.preventDefault()
      },
      Df = () => {
        var VV;
        const {
          t: XV
        } = (0, pV.F)(), PV = (() => {
          const [VV, XV] = (0, vV.useState)(Ff.getState());
          return (0, vV.useEffect)((() => Ff.subscribe((() => {
            XV(Ff.getState())
          }))), []), VV
        })(), tV = (0, kV.C)(), fV = (0, vV.useRef)(null);
        (0, bV.q)(), (0, kV.G)(), (0, vV.useEffect)((() => {
          const VV = Ff.install(),
            XV = null;
          return () => {
            VV(), null === XV || void 0 === XV || XV()
          }
        }), []);
        const IV = (0, Kf.n)(),
          SV = PV.visible && "chat" === PV.kind ? PV.target : null;
        zf(SV);
        const gV = null !== (VV = null === SV || void 0 === SV ? void 0 : SV.value) && void 0 !== VV ? VV : "",
          jV = (0, kf.e)(gV, gV.startsWith("/") ? (0, rf.f)() : [], kf.f.length),
          cV = gV.startsWith("/"),
          LV = cV ? kf.f.map(((VV, XV) => {
            var PV;
            return null !== (PV = jV[XV]) && void 0 !== PV ? PV : ""
          })) : IV;
        if ((0, vV.useEffect)((() => {
            Ff.editor.setPhraseRow(LV, cV)
          })), (0, vV.useEffect)((() => {
            const VV = fV.current;
            if (VV) return VV.addEventListener("touchstart", uf, {
              passive: !1
            }), () => {
              VV.removeEventListener("touchstart", uf)
            }
          }), [PV.visible]), !PV.visible) return null;
        const TV = wf(PV),
          wV = pf(TV),
          nV = VV => "char" === VV.type ? Zf(VV.char, PV.page, PV.shift) : "phrase" === VV.type ? LV[VV.phraseIndex] : (VV => {
            switch (VV) {
              case "backspace":
                return "\u232b";
              case "shift":
                return "caps" === PV.shift ? "\u21ea" : "\u21e7";
              case "page":
              case "otherPage":
                return df[Xf(PV.page, PV.accentsFirst)[VV]];
              case "space":
                return XV("controller:keyboardSpace");
              case "caretLeft":
                return "\u2190";
              case "caretRight":
                return "\u2192";
              case "newline":
                return "\u21b5";
              case "submit":
                return XV("chat" === PV.kind ? "controller:keyboardSend" : "controller:keyboardDone");
              case "close":
                return "\u2715";
              case "channel":
                return "\u21c4"
            }
          })(VV.command),
          eV = VV => {
            Ff.editor.pressKey(VV)
          };
        return (0, QV.jsxs)("div", {
          ref: fV,
          className: BV()(KP.p, "top" === PV.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
            PadKeyboardMultiline: PV.target instanceof HTMLTextAreaElement
          }),
          style: {
            "--pad-keyboard-rows": TV.length,
            "--pad-keyboard-height": `${PV.maxHeightPx}px`
          },
          onPointerDown: vf,
          onMouseDown: uf,
          children: [(0, QV.jsx)(Bf, {
            target: PV.target,
            label: PV.kind ? XV(af[PV.kind]) : PV.target.placeholder || XV("controller:keyboardTargetText")
          }), (0, QV.jsx)("div", {
            className: "PadKeyboardRows",
            children: TV.map(((VV, XV) => (0, QV.jsx)("div", {
              className: BV()("PadKeyboardRow", {
                PadKeyboardPhraseRow: "phrase" === VV[0].type
              }),
              children: VV.map(((VV, pV) => {
                const fV = tV && PV.focus.row === XV && PV.focus.col === pV,
                  IV = "command" === VV.type ? Wf.get(VV.command) : void 0;
                return (0, QV.jsx)("div", {
                  className: "PadKeyboardKeySlot",
                  style: {
                    width: VV.width / wV * 100 + "%"
                  },
                  children: (0, QV.jsxs)("div", {
                    className: BV()("PadKeyboardKey", {
                      PadKeyboardKeyFocused: fV,
                      PadKeyboardKeyCommand: "command" === VV.type,
                      PadKeyboardKeyPhrase: "phrase" === VV.type,
                      PadKeyboardKeyActive: "command" === VV.type && "shift" === VV.command && "off" !== PV.shift,
                      PadKeyboardKeySubmit: "command" === VV.type && "submit" === VV.command
                    }),
                    role: "button",
                    onClick: () => {
                      eV({
                        row: XV,
                        col: pV
                      })
                    },
                    onTouchEnd: VV => {
                      var PV, tV;
                      VV.preventDefault(), PV = VV.changedTouches[0], tV = VV.currentTarget.getBoundingClientRect(), PV && PV.clientX >= tV.left && PV.clientX <= tV.right && PV.clientY >= tV.top && PV.clientY <= tV.bottom && eV({
                        row: XV,
                        col: pV
                      })
                    },
                    children: [(0, QV.jsx)("span", {
                      className: "PadKeyboardKeyLabel",
                      children: nV(VV)
                    }), tV && IV && (0, QV.jsx)(lp, {
                      className: "PadKeyboardKeyGlyph",
                      glyph: (0, ZV.k)(IV)
                    })]
                  })
                }, pV)
              }))
            }, XV)))
          })]
        })
      },
      Bf = VV => {
        let {
          target: XV,
          label: PV
        } = VV;
        zf(XV);
        const tV = (0, vV.useRef)(null),
          pV = (0, vV.useRef)(null),
          fV = XV instanceof HTMLTextAreaElement;
        (0, vV.useLayoutEffect)((() => {
          const VV = tV.current,
            XV = pV.current;
          fV ? VV.scrollTop = XV.offsetTop - VV.clientHeight / 2 : VV.scrollLeft = XV.offsetLeft - VV.clientWidth / 2
        }));
        const {
          value: IV,
          start: SV,
          end: gV
        } = (0, MV.u)(XV), jV = "password" === XV.type ? "\u2022".repeat(IV.length) : IV;
        return (0, QV.jsxs)("div", {
          className: "PadKeyboardPreview",
          children: [(0, QV.jsx)("div", {
            className: "PadKeyboardPreviewLabel SmallTextBold",
            children: PV
          }), (0, QV.jsxs)("div", {
            ref: tV,
            className: BV()("PadKeyboardPreviewText", {
              PadKeyboardPreviewMultiline: fV
            }),
            children: [(0, QV.jsx)("span", {
              children: jV.slice(0, SV)
            }), (0, QV.jsx)("span", {
              ref: pV,
              className: "PadKeyboardCaret"
            }), SV !== gV && (0, QV.jsx)("span", {
              className: "PadKeyboardPreviewSelection",
              children: jV.slice(SV, gV)
            }), (0, QV.jsx)("span", {
              children: jV.slice(gV)
            }), 0 === jV.length && XV.placeholder && XV.placeholder !== PV && (0, QV.jsx)("span", {
              className: "PadKeyboardPreviewPlaceholder",
              children: XV.placeholder
            })]
          })]
        })
      };
    var Qf = PV(1669),
      of = PV(5231);
    const hf = function() {
        for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
        return XV.map(ZV.k)
      },
      qf = (VV, XV) => {
        const PV = JP(VV);
        return PV ? [{
          glyphs: [PV],
          labelKey: XV
        }] : []
      },
      Gf = [".BottomMiddleElements", ".BottomLeftElements > *", ".BottomRightElements > *", ".MiddleTextBottom .MiddleText"],
      Jf = "--pad-hint-bar-clearance",
      Nf = "[data-pad-hint-bar-avoid]",
      Rf = VV => {
        const XV = [];
        for (const PV of VV)(0, HV.q)(PV) && XV.push(PV.getBoundingClientRect());
        return XV
      },
      Mf = VV => {
        if (!VV) return null;
        const XV = Zt(),
          PV = XV ? Rf(((VV, XV) => {
            const PV = VV.closest(Nf);
            return PV ? [PV] : ("popup" === XV ? document : VV).querySelectorAll(Nf)
          })(XV.root, XV.layer.kind)) : [],
          tV = !XV || XV.root.hasAttribute("data-pad-shows-hud");
        if (((0, of.k)(null === XV || void 0 === XV ? void 0 : XV.layer.kind, (0, of.l)()) || tV) && PV.push(...Rf(document.querySelectorAll(Gf.join(",")))), 0 === PV.length) return null;
        const {
          width: pV,
          height: fV
        } = VV.getBoundingClientRect(), IV = window.innerHeight - 8, SV = (0, of.q)(IV, {
          width: pV,
          height: fV
        }, window.innerWidth / 2, PV, 8);
        return SV === IV ? null : Math.round(window.innerHeight - SV)
      },
      Af = VV => {
        const XV = document.documentElement.style,
          PV = VV ? `${Math.round(window.innerHeight-VV.getBoundingClientRect().top)}px` : "";
        XV.getPropertyValue(Jf) !== PV && (PV ? XV.setProperty(Jf, PV) : XV.removeProperty(Jf))
      },
      yf = () => {
        const {
          t: VV
        } = (0, pV.F)(), {
          hideButtonHints: XV
        } = (0, bV.q)(), PV = (0, kV.C)(), [tV, fV] = (0, vV.useState)(!1), [IV, jV] = (0, vV.useState)([]), [TV, wV] = (0, vV.useState)(null), nV = (0, vV.useRef)(null), eV = (0, vV.useRef)(null);
        (0, np.f)(Yf.c, (VV => {
          fV(VV)
        })), (0, np.f)(of.o, (() => {
          var VV;
          null === (VV = eV.current) || void 0 === VV || VV.call(eV)
        }));
        const sV = PV && !XV && !tV;
        return (0, vV.useEffect)((() => {
          if (!sV) return;
          let VV = null;
          const XV = () => {
            const XV = (() => {
                var VV;
                const XV = cV.d.getActiveConsumerName(),
                  PV = (0, of.g)();
                if (PV) {
                  const VV = (0, ZV.k)(PV),
                    XV = "emoteWheel" === PV && "wheel" === (0, bV.j)().emoteButton || !(0, LV.M)(cV.d.getLastFrame().values, VV) ? {
                      glyphs: hf("menuConfirm"),
                      labelKey: "controller:menusSelect"
                    } : {
                      glyphs: [VV],
                      labelKey: "controller:wheelReleaseToPick"
                    };
                  return [{
                    glyphs: [(0, ZV.y)(VV)],
                    labelKey: "controller:wheelChoose"
                  }, XV, {
                    glyphs: hf("menuBack"),
                    labelKey: "controller:wheelClose"
                  }]
                }
                const tV = Zt();
                if (!tV || "focus" !== XV && "cursor" !== XV) return (0, of.d)(ZV.k);
                const pV = [],
                  fV = {
                    glyphs: hf("menuBack"),
                    labelKey: "controller:menusBack"
                  },
                  IV = (0, JV.u)(tV.root),
                  SV = IV ? !(0, HV.x)(IV) : Boolean(tV.layer.close),
                  jV = !IV && tV.layer.closeLabelKey ? tV.layer.closeLabelKey : fV.labelKey,
                  kV = SV ? [{
                    ...fV,
                    labelKey: jV
                  }] : [],
                  TV = dP(tV.layer.kind) ? [{
                    glyphs: hf("chat"),
                    labelKey: "controller:menusQuickChat"
                  }] : [];
                if ("cursor" === XV) return pV.push({
                  glyphs: hf("menuConfirm"),
                  labelKey: "controller:menusClick"
                }), pV.push({
                  glyphs: hf("menuSecondary"),
                  labelKey: "controller:menusRightClick"
                }), pV.push(...kV), pV.push(...TV), pV.push({
                  glyphs: ["RightStick"],
                  labelKey: "controller:menusScroll"
                }), Ot() && pV.push({
                  glyphs: hf("menuToggleCursor"),
                  labelKey: "controller:menusFocusMode"
                }), pV;
                const wV = Vp.getFocused();
                wV && (0, dt.c)(wV) ? pV.push({
                  glyphs: ["Left", "Right"],
                  labelKey: "controller:menusAdjust"
                }) : wV && (0, JV.D)(wV) ? pV.push({
                  glyphs: [],
                  labelKey: "controller:menusUseMouse"
                }) : pV.push({
                  glyphs: hf("menuConfirm"),
                  labelKey: "controller:menusSelect"
                });
                const nV = wV ? null === (VV = bP(wV)) || void 0 === VV ? void 0 : VV.dataset.padSecondary : void 0;
                nV && pV.push({
                  glyphs: hf("menuSecondary"),
                  labelKey: nV
                }), pV.push(...null !== wV && void 0 !== wV && wV.closest("[data-pad-friends-column]") ? [fV] : kV), pV.push(...TV);
                const eV = "home" === tV.layer.kind;
                MP(tV.root) || !vP(tV.root) && !AP(tV) ? eV && pV.push({
                  glyphs: hf("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusRows"
                }) : pV.push({
                  glyphs: hf("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusTabs"
                }), eV && (pV.push(...qf("inventory", "controller:menusFriends")), nV || pV.push({
                  glyphs: hf("menuSecondary"),
                  labelKey: "controller:menusSearch"
                }), pV.push(...qf("pause", "controller:menusSettings")), pV.push(...qf("leaderboard", "controller:menusNotifications")));
                const sV = gV.b.get("openEverythingMenuName");
                return "inGame" === gV.b.get("gameState") && "popup" !== tV.layer.kind && null !== sV && ((0, gP.g)(sV) ? pV.push(...qf("leaderboard", "controller:menusClose")) : sV !== SP.m.LOBBY_LEADERBOARD && pV.push(...qf("leaderboard", "controller:menusLobby"))), pV.push({
                  glyphs: hf("menuToggleCursor"),
                  labelKey: "controller:menusCursorMode"
                }), pV
              })(),
              PV = Mf(nV.current),
              tV = ((VV, XV) => `${VV.map((VV=>`${VV.glyphs.join("+")}:${VV.labelKey}`)).join("|")}@${XV}`)(XV, PV);
            tV !== VV && (VV = tV, (0, SV.unstable_batchedUpdates)((() => {
              jV(XV), wV(PV)
            }))), Af(nV.current)
          };
          XV(), eV.current = XV;
          const PV = requestAnimationFrame(XV),
            tV = setInterval(XV, 150);
          return () => {
            eV.current = null, cancelAnimationFrame(PV), clearInterval(tV), Af(null)
          }
        }), [sV]), (0, vV.useLayoutEffect)((() => {
          if (!sV) return;
          if (0 === IV.length) return void Af(null);
          const VV = Mf(nV.current);
          VV === TV ? Af(nV.current) : wV(VV)
        }), [sV, IV, TV]), sV && 0 !== IV.length ? (0, QV.jsx)("div", {
          ref: nV,
          className: "PadButtonHintBar SmallTextBold",
          style: null === TV ? void 0 : {
            bottom: TV
          },
          "aria-hidden": !0,
          children: IV.map((XV => (0, QV.jsxs)("div", {
            className: "PadButtonHint",
            children: [XV.glyphs.map((VV => (0, QV.jsx)(lp, {
              glyph: VV,
              className: "PadButtonHintGlyph"
            }, VV))), (0, QV.jsx)("span", {
              children: VV(XV.labelKey)
            })]
          }, XV.labelKey)))
        }) : null
      };
    var xf = PV(2077);
    const Hf = [HV.d, "label", "[data-pad-slider]"].join(","),
      mf = "data-pad-cursor-probe",
      VI = VV => {
        var XV;
        const PV = (VV => {
          const XV = [];
          for (let tV = VV; tV && tV !== document.body && tV !== document.documentElement && (XV.push(tV), !(XV.length > 8)); tV = tV.parentElement);
          const PV = document.documentElement.classList.contains(kV.u) ? XV[XV.length - 1] : void 0;
          null === PV || void 0 === PV || PV.setAttribute(mf, "");
          try {
            return XV.map((VV => ({
              element: VV,
              cursor: getComputedStyle(VV).cursor
            })))
          } finally {
            null === PV || void 0 === PV || PV.removeAttribute(mf)
          }
        })(VV);
        if ("pointer" !== (null === (XV = PV[0]) || void 0 === XV ? void 0 : XV.cursor)) return null;
        let tV = 0;
        for (; tV + 1 < PV.length && "pointer" === PV[tV + 1].cursor;) tV++;
        return PV[tV].element
      },
      XI = (VV, XV, PV, tV) => {
        const pV = tV.root.contains(VV) ? tV.root : null;
        for (let fV = VV; fV && fV !== document.body && fV !== document.documentElement; fV = fV.parentElement) {
          if (fV instanceof HTMLElement && FV(fV, XV) && aV(fV, XV, PV)) return fV;
          if (fV === pV) break
        }
        return "home" === tV.layer.kind || "gamePage" === tV.layer.kind ? ((VV, XV) => {
          const PV = document.scrollingElement;
          return PV instanceof HTMLElement && ![document.documentElement, document.body].some((XV => {
            const PV = getComputedStyle(XV),
              tV = "y" === VV ? PV.overflowY : PV.overflowX;
            return "hidden" === tV || "clip" === tV
          })) && aV(PV, VV, XV) ? PV : null
        })(XV, PV) : null
      };
    const PI = new class {
        constructor() {
          this.state = {
            x: 0,
            y: 0,
            speedRamp: 0
          }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this.confirmRepeat = (0, TV.e)(LV.x), this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.layerRoot = null, this.layerOrder = 0, this.layerPoints = new WeakMap, this.page = null, this.pendingPageStart = null
        }
        install() {
          const VV = cV.d.register({
              name: "cursor",
              isActive: () => "cursor" === Ft(),
              onFrame: VV => {
                this.onFrame(VV)
              },
              onDeactivate: () => {
                this.deactivate()
              },
              wakePressActs: VV => (0, cV.g)(VV) || VV === (0, ZV.k)("menuConfirm") && (0, JV.F)((0, kV.d)())
            }),
            XV = (0, Pt.h)((VV => {
              const XV = VV.getRoot();
              XV && this.layerPoints.delete(XV), XV === this.layerRoot && (this.layerRoot = null)
            })),
            PV = jV.j.subscribe("appManagerUpdated|activeInputDevice", (VV => {
              "gamepad" !== VV && this.active && !this.hidden && this.hide()
            }));
          return () => {
            VV(), XV(), jV.j.unsubscribe(PV), this.deactivate()
          }
        }
        getHighlighted() {
          return this.isVisible() ? this.interactive : null
        }
        isVisible() {
          return this.active && !this.hidden && (0, kV.l)()
        }
        getPoint() {
          return {
            x: this.state.x,
            y: this.state.y
          }
        }
        hide() {
          this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.mZ()
        }
        activate(VV) {
          this.active = !0, this.hidden = !1;
          const XV = Ct();
          !XV || XV.root && XV.root !== VV.root ? this.jumpTo(this.hasPosition ? this.getPoint() : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          }) : (this.setLayer(VV), this.jumpTo(XV.point))
        }
        jumpTo(VV) {
          this.state = {
            x: VV.x,
            y: VV.y,
            speedRamp: 0
          }, this.hasPosition = !0, this.lastHitTestMs = -1 / 0
        }
        deactivate() {
          this.active && (this.active = !1, this.page = null, this.pendingPageStart = null, this.cancelPress(), this.clearHover(), this.draggedSlider = null, this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.mZ())
        }
        onFrame(VV) {
          const XV = Zt();
          if (!XV) return;
          if (this.active || this.activate(XV), this.followPage(XV)) return;
          this.followLayer(XV);
          const PV = VV.wokeDevice ? (0, kV.d)() : null;
          if (PV && this.jumpTo(PV), !(0, kV.l)()) return void this.hide();
          const tV = (0, ZV.k)("menuToggleCursor");
          if (VV.wasPressed(tV)) return cV.d.consumeButton(tV), void Ut(this.getHandoff(null));
          if (this.handBackToFocus(VV)) return;
          const pV = (0, ZV.k)("menuConfirm"),
            fV = (0, ZV.k)("menuSecondary");
          if (VV.wasPressed((0, ZV.k)("menuBack"))) return (0, JV.i)(XV.root) || (0, JV.f)(XV.root) || ct(), void this.mZ();
          if (HP(null, VV, XV)) return VV.wasReleased(pV) && this.press && (this.updateHit(!1), this.updateConfirm(VV, pV)), void this.mZ();
          if (document.pointerLockElement) return void this.hide();
          const IV = Kt() ? {
              x: 0,
              y: 0
            } : (VV => {
              const XV = (VV, XV) => (VV ? 1 : 0) - (XV ? 1 : 0);
              return {
                x: XV(VV.isHeld("Right"), VV.isHeld("Left")),
                y: XV(VV.isHeld("Down"), VV.isHeld("Up"))
              }
            })(VV),
            SV = (0, bV.j)().moveDeadzone,
            gV = ((VV, XV) => {
              const PV = (0, LV.m)(VV, YV(XV));
              return Math.hypot(PV.x, PV.y)
            })(VV.leftStick, SV) > 0 || 0 !== IV.x || 0 !== IV.y;
          if (this.hidden) {
            const XV = VV.wasPressed(pV),
              PV = VV.wasPressed(fV);
            if (!gV && !lV(VV.rightStick) && !XV && !PV && !VV.wokeDevice) return void this.mZ();
            if (this.hidden = !1, this.updateHit(!1), XV || PV) return XV && (this.press = {
              kind: "ignored"
            }, VV.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.mZ()
          }
          this.movePendingPageStart(gV);
          const jV = this.getPoint();
          this.state = CV(this.state, {
            stick: VV.leftStick,
            moveDeadzone: SV,
            dpad: IV,
            dtMs: VV.dtMs,
            cursorSpeedPercent: (0, bV.j)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: this.getAssistContext()
          });
          const TV = this.state.x !== jV.x || this.state.y !== jV.y,
            wV = [pV, fV].some((XV => VV.wasPressed(XV) || VV.wasReleased(XV)));
          (TV || wV || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(TV), this.updateConfirm(VV, pV), this.updateSecondary(VV, fV), this.updateScroll(VV, XV), this.mZ()
        }
        followPage(VV) {
          const XV = "home" === VV.layer.kind || "gamePage" === VV.layer.kind,
            PV = this.page;
          if (this.page = XV ? {
              key: (0, Pt.k)(VV.layer),
              root: VV.root
            } : null, !this.page || !PV || PV.root !== VV.root || PV.key === this.page.key) return !1;
          if (this.cancelPress(), this.secondaryArmed = !1, this.setLayer(VV), "hybrid" === Yt()) return nt = null, Tt = null, et.lock(), !0;
          const {
            key: tV
          } = this.page;
          return this.pendingPageStart = {
            root: VV.root,
            key: tV,
            returning: Vp.notePageEnteredByCursor(tV),
            enteredAtMs: performance.now()
          }, !1
        }
        movePendingPageStart(VV) {
          const XV = this.pendingPageStart;
          if (!XV) return;
          if (VV || XV.root !== this.layerRoot) return void(this.pendingPageStart = null);
          const PV = XV.returning ? Vp.recallStop(XV.root, XV.key) : null;
          if (!PV && XV.returning && performance.now() - XV.enteredAtMs < 1e3) return;
          const tV = null !== PV && void 0 !== PV ? PV : Vp.pickInitial(XV.root, {
            includeDisabled: !0,
            waitForContent: !0,
            enteredAtMs: XV.enteredAtMs
          });
          tV && (this.pendingPageStart = null, this.jumpTo((0, JV.w)(tV)))
        }
        setLayer(VV) {
          this.layerRoot = VV.root, this.layerOrder = VV.order
        }
        followLayer(VV) {
          var XV;
          if (VV.root === this.layerRoot) return;
          null !== (XV = this.layerRoot) && void 0 !== XV && XV.isConnected && this.layerPoints.set(this.layerRoot, this.getPoint()), this.cancelPress(), this.draggedSlider = null, this.secondaryArmed = !1;
          const PV = this.layerPoints.get(VV.root),
            tV = PV && VV.order <= this.layerOrder ? PV : Vp.getLayerStartPoint(VV.root);
          this.setLayer(VV), this.jumpTo(tV)
        }
        getHandoff(VV) {
          var XV;
          return {
            point: this.getPoint(),
            element: null !== (XV = this.interactive) && void 0 !== XV ? XV : this.findDraggedSliderNearby(),
            direction: VV
          }
        }
        findDraggedSliderNearby() {
          const VV = this.draggedSlider;
          if (null === VV || void 0 === VV || !VV.isConnected) return null;
          const XV = VV.getBoundingClientRect(),
            {
              y: PV
            } = this.getPoint();
          return PV >= XV.top - 40 && PV <= XV.bottom + 40 ? VV : null
        }
        handBackToFocus(VV) {
          if (!Kt()) return !1;
          const XV = LV.E.find((XV => VV.wasPressed(XV)));
          return !!XV && (PV = this.getHandoff(XV), nt = kt(PV), Tt = null, et.lock(), cV.d.handOffHeldInput(), !0);
          var PV
        }
        getAssistContext() {
          const VV = this.interactive;
          if (null === VV || void 0 === VV || !VV.isConnected) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const XV = VV.getBoundingClientRect();
          if (XV.width > .4 * window.innerWidth || XV.height > .4 * window.innerHeight) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const PV = (0, bV.j)().cursorMagnetism && !(0, xf.d)(VV) && !VV.closest("[data-pad-slider]"),
            tV = this.magnet && this.magnet !== VV && this.magnet.isConnected ? this.magnet.getBoundingClientRect() : XV;
          return {
            overInteractive: !0,
            magnetTarget: PV ? {
              x: tV.left + tV.width / 2,
              y: tV.top + tV.height / 2
            } : null
          }
        }
        updateHit(VV) {
          this.lastHitTestMs = performance.now();
          const XV = this.getPoint(),
            PV = document.elementFromPoint(XV.x, XV.y),
            tV = PV && !(0, nV.p)(PV) && (VV => {
              var XV;
              const PV = Zt();
              return !(PV && !PV.root.contains(VV) && !VV.closest(".tooltip-container")) || !(null !== (XV = document.getElementById("root")) && void 0 !== XV && XV.contains(VV))
            })(PV) ? PV : null;
          if (tV !== this.hit) return (0, JV.n)(this.hit, tV, XV), this.hit = tV, void this.setInteractive(tV ? (VV => {
            const XV = VV.closest(Hf);
            if (XV) {
              var PV, tV;
              const VV = null !== (PV = null === (tV = XV.parentElement) || void 0 === tV ? void 0 : tV.closest("[data-pad-focusable]")) && void 0 !== PV ? PV : XV;
              return (0, HV.x)(VV) ? {
                element: null,
                magnet: null
              } : {
                element: VV,
                magnet: XV
              }
            }
            const pV = VI(VV);
            return {
              element: pV,
              magnet: pV
            }
          })(tV) : {
            element: null,
            magnet: null
          });
          VV && tV && (0, JV.n)(tV, tV, XV)
        }
        setInteractive(VV) {
          let {
            element: XV,
            magnet: PV
          } = VV;
          this.interactive = XV, this.magnet = PV
        }
        clearHover() {
          this.hit && (0, JV.n)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
            element: null,
            magnet: null
          })
        }
        beginPress() {
          const VV = this.hit;
          if (!VV || (0, JV.D)(VV)) return {
            kind: "ignored"
          };
          const XV = (0, dt.c)(VV),
            PV = VV.closest("[data-pad-slider]");
          return XV && PV ? {
            kind: "slider",
            slider: PV,
            adjuster: XV
          } : ((0, JV.o)(VV, this.getPoint()), {
            kind: "pointer",
            target: VV
          })
        }
        applySliderFraction(VV) {
          var XV;
          const PV = VV.slider.getBoundingClientRect(),
            tV = PV.height > PV.width,
            pV = null === (XV = VV.slider.querySelector("[data-pad-slider-handle]")) || void 0 === XV ? void 0 : XV.getBoundingClientRect(),
            fV = pV ? tV ? pV.height : pV.width : 0,
            IV = (tV ? PV.height : PV.width) - fV;
          if (IV <= 0) return;
          const SV = tV ? PV.bottom - fV / 2 - this.state.y : this.state.x - PV.left - fV / 2;
          VV.adjuster.setFraction(Math.max(0, Math.min(1, SV / IV)))
        }
        updateConfirm(VV, XV) {
          VV.wasPressed(XV) && (this.press = VV.wokeDevice ? {
            kind: "ignored"
          } : this.beginPress(), this.draggedSlider = "slider" === this.press.kind ? this.press.slider : null, this.beginRepeat());
          const PV = this.press;
          if (!PV) return;
          if (VV.isHeld(XV)) return "slider" === PV.kind && this.applySliderFraction(PV), void this.updateRepeat();
          this.press = null;
          const tV = this.repeated;
          if (this.endRepeat(), !VV.wasReleased(XV)) return void this.endPressWithoutClick(PV);
          const pV = this.getPoint(),
            fV = this.hit;
          if ("slider" === PV.kind && PV.adjuster.endDrag(), "pointer" === PV.kind) {
            const VV = null !== fV && void 0 !== fV ? fV : PV.target.isConnected ? PV.target : null;
            VV && (0, JV.q)(VV, pV);
            const XV = fV && PV.target.isConnected && !tV ? ((VV, XV) => {
              for (let PV = VV; PV; PV = PV.parentElement)
                if (PV.contains(XV)) return PV;
              return null
            })(PV.target, fV) : null;
            XV && (Vp.noteCursorActivation(XV), (0, nV.e)(XV, new MouseEvent("click", (0, JV.K)(pV, 0, 0))), (0, JV.h)(XV), (0, JV.H)(XV) && (0, JV.G)(XV))
          }
        }
        beginRepeat() {
          var VV, XV, PV;
          const tV = null !== (VV = null === (XV = this.hit) || void 0 === XV ? void 0 : XV.closest("[data-pad-repeat]")) && void 0 !== VV ? VV : null;
          this.repeatStop = tV, this.repeatKey = null !== (PV = null === tV || void 0 === tV ? void 0 : tV.getAttribute("data-pad-repeat")) && void 0 !== PV ? PV : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
        }
        updateRepeat() {
          const VV = this.repeatStop;
          if (!VV) return;
          const XV = this.hit;
          VV.isConnected && !(0, HV.x)(VV) && VV.getAttribute("data-pad-repeat") === this.repeatKey && XV && VV.contains(XV) ? VV.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, Vp.noteCursorActivation(VV), (0, nV.e)(VV, new MouseEvent("click", (0, JV.K)(this.getPoint(), 0, 0)))) : this.repeatStop = null
        }
        endRepeat() {
          this.repeatStop = null, this.repeated = !1
        }
        endPressWithoutClick(VV) {
          "slider" === VV.kind && VV.adjuster.endDrag(), "pointer" === VV.kind && VV.target.isConnected && (0, JV.q)(VV.target, this.getPoint())
        }
        cancelPress() {
          this.endRepeat(), this.press && (this.endPressWithoutClick(this.press), this.press = null)
        }
        updateSecondary(VV, XV) {
          VV.wasPressed(XV) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !VV.isHeld(XV) && (this.secondaryArmed = !1, VV.wasReleased(XV) && this.hit && (0, JV.l)(this.hit, this.getPoint(), 2))
        }
        updateScroll(VV, XV) {
          const PV = EV(VV.rightStick, VV.dtMs);
          if (0 === PV.x && 0 === PV.y) return void(this.scrollRemainder = {
            x: 0,
            y: 0
          });
          this.scrollRemainder = {
            x: this.scrollRemainder.x + PV.x,
            y: this.scrollRemainder.y + PV.y
          };
          const tV = Math.trunc(this.scrollRemainder.x),
            pV = Math.trunc(this.scrollRemainder.y);
          this.scrollRemainder = {
            x: this.scrollRemainder.x - tV,
            y: this.scrollRemainder.y - pV
          };
          const fV = this.hit;
          if (!fV) return;
          let IV = !1;
          if (0 !== pV) {
            const VV = XI(fV, "y", pV > 0 ? 1 : -1, XV);
            VV && (VV.scrollBy({
              top: pV,
              behavior: "instant"
            }), IV = !0)
          }
          if (0 !== tV) {
            const VV = XI(fV, "x", tV > 0 ? 1 : -1, XV);
            VV && (VV.scrollBy({
              left: tV,
              behavior: "instant"
            }), IV = !0)
          }
          IV && (this.lastHitTestMs = -1 / 0)
        }
        mZ() {
          RV.set({
            x: this.state.x,
            y: this.state.y,
            visible: this.isVisible(),
            pressed: null !== this.press && "ignored" !== this.press.kind
          })
        }
      },
      tI = () => {
        const VV = (0, vV.useMemo)((() => new qV), []),
          XV = (0, kV.C)();
        return (0, vV.useEffect)((() => {
          if (!XV) return;
          let PV = 0,
            tV = {
              of: null,
              atMs: 0,
              list: []
            };
          const pV = document.getElementsByClassName(rt),
            fV = VV => {
              for (const XV of [...pV]) XV !== VV && XV.classList.remove(rt)
            },
            IV = () => {
              var XV;
              PV = requestAnimationFrame(IV);
              const pV = (() => {
                const VV = Vp.getFocused();
                if (Vp.isActive() && null !== VV && void 0 !== VV && VV.isConnected) return VV;
                const XV = PI.getHighlighted();
                return null !== XV && void 0 !== XV && XV.isConnected ? XV : null
              })();
              fV(pV), pV && !pV.classList.contains(rt) && pV.classList.add(rt);
              const SV = null !== (XV = null === pV || void 0 === pV ? void 0 : pV.closest("[data-pad-reticle-box]")) && void 0 !== XV ? XV : pV;
              VV.show(SV ? ((VV, XV) => {
                let PV = VV.left,
                  tV = VV.top,
                  pV = VV.right,
                  fV = VV.bottom;
                for (const IV of XV) {
                  if (!IV) continue;
                  const VV = zV(IV);
                  PV = Math.max(PV, VV.left), tV = Math.max(tV, VV.top), pV = Math.min(pV, VV.right), fV = Math.min(fV, VV.bottom)
                }
                return pV <= PV || fV <= tV ? null : {
                  left: PV,
                  top: tV,
                  width: pV - PV,
                  height: fV - tV
                }
              })(SV.getBoundingClientRect(), (VV => {
                const XV = performance.now();
                return (tV.of !== VV || XV - tV.atMs > 500) && (tV = {
                  of: VV,
                  atMs: XV,
                  list: [KV(VV, "y"), KV(VV, "x")]
                }), tV.list
              })(SV)) : null)
            };
          return PV = requestAnimationFrame(IV), () => {
            cancelAnimationFrame(PV), fV(null), VV.hide()
          }
        }), [XV, VV]), (0, QV.jsx)(GV, {
          placer: VV,
          className: "PadFocusRing"
        })
      },
      pI = (VV, XV) => {
        VV.style.transform = `translate3d(${XV.x}px, ${XV.y}px, 0)`, VV.classList.toggle("Visible", XV.visible), VV.classList.toggle("Pressed", XV.pressed)
      },
      fI = () => {
        const VV = (0, vV.useRef)(null);
        return (0, vV.useEffect)((() => {
          const XV = RV.subscribe((XV => {
            VV.current && pI(VV.current, XV)
          }));
          return VV.current && pI(VV.current, RV.get()), XV
        }), []), (0, QV.jsx)("div", {
          ref: VV,
          className: "PadCursorView",
          "aria-hidden": "true",
          children: (0, QV.jsx)("div", {
            className: "PadCursorGlyph",
            children: "+"
          })
        })
      },
      II = [{
        id: "google-consent",
        find: () => document.querySelector(".fc-consent-root"),
        startSelectors: [".fc-cta-do-not-consent", ".fc-cta-manage-options"]
      }],
      SI = "PadOverThirdParty",
      gI = new Set(II.map((VV => VV.id))),
      jI = () => {
        const VV = II.map((VV => {
            let {
              id: XV,
              find: PV,
              startSelectors: tV
            } = VV;
            return (0, Pt.j)({
              id: XV,
              kind: "popup",
              getRoot: () => {
                const VV = PV(),
                  XV = VV ? ((VV, XV) => {
                    var PV;
                    for (const tV of XV) {
                      const XV = VV.querySelector(tV);
                      if (XV) return XV
                    }
                    return null !== (PV = [...VV.querySelectorAll("button")].find((VV => !VV.matches(".fc-cta-consent")))) && void 0 !== PV ? PV : null
                  })(VV, tV) : null;
                if (VV && XV && !XV.hasAttribute("data-pad-default-focus")) {
                  for (const XV of VV.querySelectorAll("[data-pad-default-focus]")) XV.removeAttribute("data-pad-default-focus");
                  for (const XV of VV.querySelectorAll("[data-pad-hint-bar-avoid]")) XV.removeAttribute("data-pad-hint-bar-avoid");
                  XV.setAttribute("data-pad-default-focus", ""), ((VV, XV) => {
                    let PV = VV;
                    for (let tV = VV.parentElement; tV && XV.contains(tV) && !(tV.getBoundingClientRect().height >= window.innerHeight / 2); tV = tV.parentElement) PV = tV;
                    return PV
                  })(XV, VV).setAttribute("data-pad-hint-bar-avoid", "")
                }
                return VV
              },
              close: null,
              memoryKey: null
            })
          })),
          XV = document.documentElement,
          PV = IV.g.onFrame((() => {
            const VV = (0, kV.l)() ? Zt() : null,
              PV = !!VV && (tV = VV.layer, gI.has(tV.id));
            var tV;
            XV.classList.contains(SI) !== PV && XV.classList.toggle(SI, PV)
          }));
        return () => {
          for (const XV of VV) XV();
          PV(), XV.classList.remove(SI)
        }
      },
      ZI = "PadLargePointer",
      cI = () => {
        (0, vV.useEffect)((() => {
          const VV = (0, nV.k)(document.body),
            XV = Vp.install(),
            PV = PI.install(),
            tV = jI();
          return () => {
            VV(), XV(), PV(), tV()
          }
        }), []);
        const {
          largePointer: VV
        } = (0, bV.q)(), XV = (0, Qf.x)() && VV;
        return (0, vV.useEffect)((() => {
          if (XV) return document.documentElement.classList.add(ZI), () => {
            document.documentElement.classList.remove(ZI)
          }
        }), [XV]), (0, SV.createPortal)((0, QV.jsxs)(QV.Fragment, {
          children: [(0, QV.jsx)(yf, {}), (0, QV.jsx)(tI, {}), (0, QV.jsx)(fI, {})]
        }), document.body)
      };
    var bI = PV(10536),
      kI = PV(10568),
      LI = PV(10552);
    PV(10571);
    const TI = (VV, XV) => {
        const [PV, tV] = (0, vV.useState)(!1), [pV, fV] = (0, vV.useState)(null), IV = (0, vV.useRef)(null), SV = (0, vV.useCallback)((VV => {
          IV.current = VV, fV(VV)
        }), []), gV = (0, vV.useCallback)((() => {
          tV(!1), SV(null)
        }), [SV]), ZV = (0, vV.useCallback)((() => {
          tV(!0)
        }), []), cV = (0, vV.useCallback)(((VV, XV) => {
          SV((0, LI.D)(VV, XV, IV.current))
        }), [SV]);
        (0, vV.useLayoutEffect)((() => (XV(PV), (0, of.t)(VV, PV), jV.j.mZ(of.o), () => {
          XV(!1), (0, of.t)(VV, !1), jV.j.mZ(of.o)
        })), [PV, VV, XV]), (0, np.f)("appManagerUpdated|activeInputDevice", (VV => {
          "gamepad" !== VV && gV()
        })), (0, np.f)("appManagerUpdated|gameState", (VV => {
          "inGame" !== VV && gV()
        }));
        const bV = () => {
          (0, gP.l)() && gV()
        };
        return (0, np.f)("appManagerUpdated|openEverythingMenuName", bV), (0, np.f)("appManagerUpdated|openInGameMenuName", bV), {
          open: PV,
          picked: pV,
          pickedRef: IV,
          show: ZV,
          aim: cV,
          close: gV
        }
      },
      wI = VV => {
        let {
          className: XV,
          slotCount: PV,
          picked: tV,
          slotLabel: pV,
          renderSlot: fV,
          centre: IV
        } = VV;
        const SV = Array.from({
          length: PV
        }, ((VV, XV) => XV));
        return (0, QV.jsx)("div", {
          className: BV()("EmoteWheelOverlay PadRadialWheel", XV),
          children: (0, QV.jsxs)("div", {
            className: "EmoteWheel",
            style: {
              width: 2 * LI.v + "rem",
              height: 2 * LI.v + "rem"
            },
            children: [(0, QV.jsxs)("svg", {
              className: "EmoteWheelSvg",
              viewBox: `0 0 ${LI.n} ${LI.n}`,
              children: [SV.map((VV => (0, QV.jsx)("path", {
                d: (0, LI.x)(VV, PV, LI.g, LI.i, LI.m),
                className: BV()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: VV === tV
                }),
                "aria-label": pV(VV)
              }, VV))), (0, QV.jsx)("circle", {
                className: "EmoteWheelOuterRing",
                cx: LI.g,
                cy: LI.g,
                r: LI.m
              }), (0, QV.jsx)("circle", {
                className: "EmoteWheelInnerRing",
                cx: LI.g,
                cy: LI.g,
                r: LI.i
              }), null !== tV && (0, QV.jsx)("path", {
                className: "EmoteWheelWedgeOutline",
                d: (0, LI.x)(tV, PV, LI.g, LI.i, LI.m)
              })]
            }), SV.map((VV => {
              const XV = (0, LI.z)(VV, PV);
              return (0, QV.jsx)("div", {
                className: BV()("PadRadialWheelSlot SmallTextBold", {
                  PadRadialWheelSlotPicked: VV === tV
                }),
                style: {
                  left: `calc(50% + ${LI.d*Math.cos(XV)}rem)`,
                  top: `calc(50% + ${LI.d*Math.sin(XV)}rem)`
                },
                "aria-hidden": !0,
                children: fV(VV)
              }, VV)
            })), (0, QV.jsx)("div", {
              className: "EmoteWheelHint SmallTextBold",
              children: IV
            })]
          })
        })
      },
      nI = kf.f.length,
      eI = () => {
        const {
          t: VV
        } = (0, pV.F)(), XV = TI("chat", WP.p), PV = (0, Kf.n)();
        return (0, np.f)(WP.m, (() => {
          XV.open || (0, bI.g)() || (0, kI.k)() || "inGame" !== gV.b.get("gameState") || (0, gP.l)() || !(0, KP.e)() || XV.show()
        })), (0, np.f)(WP.f, (VV => {
          XV.open && XV.aim(VV, nI)
        })), (0, np.f)(WP.j, (() => {
          var VV;
          if (!XV.open) return;
          const tV = XV.pickedRef.current;
          null !== tV ? kf.j.claim(performance.now()) && (XV.close(), null === (VV = (0, KP.e)()) || void 0 === VV || VV.sendLine(PV[tV])) : XV.close()
        })), (0, np.f)(WP.i, XV.close), XV.open ? (0, QV.jsx)(wI, {
          className: "QuickChatWheel",
          slotCount: nI,
          picked: XV.picked,
          slotLabel: VV => PV[VV],
          renderSlot: VV => PV[VV],
          centre: null !== XV.picked ? PV[XV.picked] : VV("controller:quickChatPick")
        }) : null
      },
      sI = () => {
        const {
          t: VV
        } = (0, pV.F)(), XV = TI("actionButton", kI.n), [PV, tV] = (0, vV.useState)([]);
        if ((0, np.f)(kI.h, (VV => {
            XV.open || (0, bI.g)() || (0, WP.d)() || "inGame" !== gV.b.get("gameState") || (0, gP.l)() || (tV(VV), XV.show())
          })), (0, np.f)(kI.b, (VV => {
            XV.open && XV.aim(VV, PV.length)
          })), (0, np.f)(kI.g, (() => {
            if (!XV.open) return;
            const VV = XV.pickedRef.current;
            XV.close(), null !== VV && jV.j.mZ(kI.j, PV[VV])
          })), (0, np.f)(kI.f, XV.close), !XV.open) return null;
        const fV = null !== XV.picked ? PV[XV.picked] : null;
        return (0, QV.jsx)(wI, {
          className: "ActionWheel",
          slotCount: PV.length,
          picked: XV.picked,
          slotLabel: XV => {
            const tV = PV[XV];
            return "reload" === tV.kind ? VV("controller:gameplayReload") : "customButton" === tV.kind ? tV.description || tV.icon : "touchButton" === tV.kind && "string" === typeof tV.label ? tV.label : ""
          },
          renderSlot: VV => (0, QV.jsx)(Op, {
            action: PV[VV]
          }),
          centre: fV ? (0, QV.jsx)(Op, {
            action: fV
          }) : VV("controller:actionWheelPick")
        })
      };
    var YI = PV(112);
    const UI = () => ((0, vV.useEffect)((() => {
        var VV, XV;
        const PV = (0, nV.k)(document.getElementById("root")),
          tV = (0, kV.h)(),
          pV = (() => {
            const VV = [jV.j.subscribe(Pp.f, (() => {
                Ip("blockBreak")
              })), jV.j.subscribe("damagedByOtherPlayer", (() => {
                Ip("damage")
              })), jV.j.subscribe("yourAttackHit", (VV => {
                let {
                  hitSelf: XV
                } = VV;
                XV || Ip("hit")
              }))],
              XV = IV.g.onActivePadChanged((VV => {
                VV && Ip("connect")
              }));
            return () => {
              for (const XV of VV) jV.j.unsubscribe(XV);
              XV()
            }
          })(),
          fV = (() => {
            const VV = new bp({
              getVisitId: cp.getVisitSessionId,
              peekVisitId: cp.peekVisitSessionId,
              readReportedVisitId: () => {
                const VV = Zp.p.getItem(kp);
                return "string" === typeof VV ? VV : null
              },
              writeReportedVisitId: VV => {
                Zp.p.setItem(kp, VV)
              },
              isPadActive: kV.l,
              getPadFamily: () => {
                var VV, XV;
                return null !== (VV = null === (XV = IV.g.getActivePad()) || void 0 === XV ? void 0 : XV.family) && void 0 !== VV ? VV : null
              },
              canReport: gp.isBloxdGa4Ready,
              getInputType: jp.c,
              gc: gp.logControllerUsedToGtag
            });
            let XV = 0,
              PV = null;
            const tV = pV => {
                null === PV && ("notReady" !== VV.check(pV) || null !== PV || XV >= 20 || (XV++, PV = setTimeout((() => {
                  PV = null, tV(!1)
                }), 3e3)))
              },
              pV = jV.j.subscribe("appManagerUpdated|activeInputDevice", (() => {
                tV(!0)
              })),
              fV = (0, cp.onVisitStarted)((() => {
                XV = 0, tV(!0)
              }));
            return () => {
              jV.j.unsubscribe(pV), fV(), null !== PV && clearTimeout(PV)
            }
          })(),
          SV = IV.g.onFrame(((VV, XV, PV) => {
            const tV = (0, kV.q)(VV, PV);
            cV.d.dispatch(VV, XV, tV)
          }));
        let ZV = null !== (VV = null === (XV = IV.g.getActivePad()) || void 0 === XV ? void 0 : XV.family) && void 0 !== VV ? VV : null;
        const LV = IV.g.onActivePadChanged((VV => {
            var XV, PV;
            (cV.d.reset(), (0, kV.v)(), jV.j.mZ(IV.c, VV), (null !== (XV = null === VV || void 0 === VV ? void 0 : VV.family) && void 0 !== XV ? XV : null) !== ZV) && (ZV = null !== (PV = null === VV || void 0 === VV ? void 0 : VV.family) && void 0 !== PV ? PV : null, jV.j.mZ(bV.d, (0, bV.j)()));
            !VV && (0, kV.l)() && (0, kV.y)(gV.b.get("isTouchScreen") ? "touch" : "keyboardMouse")
          })),
          TV = () => {
            "visible" !== document.visibilityState && cV.d.clear()
          },
          wV = () => {
            cV.d.clear()
          };
        document.addEventListener("visibilitychange", TV), window.addEventListener("blur", wV), IV.g.start(), (0, Sp.i)();
        const eV = null;
        return () => {
          PV(), tV(), pV(), fV(), SV(), LV(), document.removeEventListener("visibilitychange", TV), window.removeEventListener("blur", wV), IV.g.stop(), null === eV || void 0 === eV || eV()
        }
      }), []), (0, QV.jsxs)("div", {
        className: "ControllerRoot",
        children: [(0, QV.jsx)(ip, {}), (0, QV.jsx)(Gp, {}), (0, QV.jsx)(Jp, {}), (0, QV.jsx)(Df, {}), (0, QV.jsx)(cI, {}), (0, QV.jsx)(eI, {}), (0, QV.jsx)(sI, {})]
      })),
      CI = () => YI.featureFlags.useControllerSupport ? (0, QV.jsx)(UI, {}) : null;
    var lI = PV(9929),
      EI = PV(10579);
    const OI = new Set(Sp.g),
      FI = VV => `${EI.k}${(0,bV.k)()}/${VV}`,
      KI = VV => {
        if (!(0, EI.i)(VV)) return null;
        const [XV, PV] = VV.slice(EI.k.length).split("/");
        return (0, lI.d)(XV) && OI.has(PV) ? (0, Sp.f)(XV, PV) : null
      };
    var rI = PV(10585);
    const WI = () => {
        const {
          t: VV
        } = (0, pV.F)(), XV = (0, kV.C)(), {
          gameState: PV,
          isUiHidden: tV
        } = (0, gV.k)(["gameState", "isUiHidden"]), {
          hideButtonHints: fV,
          sneakMode: IV
        } = (0, bV.q)(), [SV, jV] = (0, vV.useState)(rI.e);
        return (0, np.f)(ap.p, jV), XV && !tV && "inGame" === PV && SV ? (0, QV.jsxs)("div", {
          className: "PadSneakChip SmallTextBold",
          children: [!fV && (0, QV.jsx)(lp, {
            glyph: (0, ZV.k)("toggle" === IV ? "sneak" : "sneakToggle")
          }), (0, QV.jsx)("span", {
            children: VV("controller:gameplaySneaking")
          })]
        }) : null
      },
      dI = 12,
      aI = VV => {
        let {
          trigger: XV,
          className: PV,
          children: tV
        } = VV;
        const pV = (0, vV.useRef)(null);
        return (0, vV.useEffect)((() => {
          let VV = 0;
          const PV = KV(XV, "y"),
            tV = () => {
              VV = requestAnimationFrame(tV);
              const fV = pV.current;
              if (!fV || null === XV || void 0 === XV || !XV.isConnected) return;
              const {
                left: IV,
                top: SV
              } = function(VV, XV, PV) {
                let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                  pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const fV = VV.left + VV.width / 2,
                  IV = Math.max(dI, PV.width - dI - XV.width),
                  SV = Math.min(Math.max(fV - XV.width / 2, dI), IV),
                  gV = PV.height - tV;
                let jV = 0,
                  ZV = gV;
                if (pV) {
                  const VV = Math.max(0, pV.top),
                    tV = Math.min(gV, pV.bottom);
                  tV - VV >= Math.max(PV.height / 2, XV.height + 24) && (jV = VV, ZV = tV)
                }
                const cV = VV.top + VV.height / 2 < (jV + ZV) / 2 ? ZV - dI - XV.height : jV + dI;
                return {
                  left: SV,
                  top: Math.max(dI, cV)
                }
              }(XV.getBoundingClientRect(), {
                width: fV.offsetWidth,
                height: fV.offsetHeight
              }, {
                width: window.innerWidth,
                height: window.innerHeight
              }, parseFloat(document.documentElement.style.getPropertyValue(Jf)) || 0, null !== PV && void 0 !== PV && PV.isConnected ? PV.getBoundingClientRect() : null);
              fV.style.transform = `translate3d(${Math.round(IV)}px, ${Math.round(SV)}px, 0)`, fV.style.visibility = "visible"
            };
          return tV(), () => {
            cancelAnimationFrame(VV)
          }
        }), [XV]), (0, QV.jsx)("div", {
          ref: pV,
          className: PV,
          style: {
            position: "fixed",
            left: 0,
            top: 0,
            visibility: "hidden"
          },
          children: tV
        })
      };
    var iI = PV(1596),
      zI = PV(10591),
      uI = PV(1736),
      vI = PV(10594),
      DI = PV(10597);
    const BI = {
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
      QI = () => {
        const {
          t: VV
        } = (0, pV.F)(), XV = (0, kV.C)(), PV = (0, zI.b)(), tV = (0, op.k)("_tasks"), fV = (0, op.k)("_availableLeaderboards");
        if (!XV) return null;
        const IV = (VV => {
          let {
            hasShop: XV,
            hasTasksOrLeaderboards: PV,
            canInvite: tV
          } = VV;
          const pV = [];
          return XV && pV.push("shop"), PV && pV.push("tasks"), tV && pV.push("invite"), pV.push("leave"), pV
        })({
          hasShop: PV,
          hasTasksOrLeaderboards: !(!tV && !fV),
          canInvite: !!YI.featureFlags.canUseInviteLinks
        });
        return (0, QV.jsx)("div", {
          className: "PadLobbyShortcuts",
          children: IV.map((XV => {
            const {
              icon: PV,
              labelKey: tV
            } = BI[XV], pV = "leave" === XV ? uI.I : uI.d;
            return (0, QV.jsx)(pV, {
              className: "PadLobbyShortcut",
              onClick: () => {
                (VV => {
                  switch (VV) {
                    case "shop":
                      return jV.j.mZ(DI.k), void gV.b.set({
                        openEverythingMenuName: SP.m.SHOP
                      });
                    case "tasks":
                      return void jV.j.mZ("toggleMenu", "retentionFeatures");
                    case "invite":
                      return void jV.j.mZ("toggleMenu", "inviteLink");
                    case "leave":
                      (0, vI.d)()
                  }
                })(XV)
              },
              children: (0, QV.jsxs)("div", {
                className: "PadLobbyShortcutInner",
                children: [(0, QV.jsx)(iI.e, {
                  name: PV
                }), (0, QV.jsx)("span", {
                  children: VV(tV)
                })]
              })
            }, XV)
          }))
        })
      };
    var oI = PV(2363);
    const hI = LV.D,
      qI = ["forward", "backward", "left", "right", "sprint"],
      GI = VV => VV.ctrlKey || VV.altKey || "Alt" === VV.key || "ArrowUp" === VV.key || "ArrowDown" === VV.key || "Tab" === VV.code || "/" === VV.key || "Slash" === VV.code;
    class JI {
      constructor() {
        this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(LV.ab).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
      }
      setArmed(VV) {
        this.armed = VV
      }
      blocksGameplay() {
        return this.armed || this.consumeNextFrame
      }
      onKeyDown(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return !this.armed || XV ? !VV.repeat && this.swallowedKeys.delete(VV.code) ? {
          swallow: !1,
          continues: !1
        } : {
          swallow: this.swallowedKeys.has(VV.code),
          continues: !1
        } : "Escape" === VV.key || VV.repeat && !this.swallowedKeys.has(VV.code) ? {
          swallow: !1,
          continues: !1
        } : PV ? {
          swallow: !1,
          continues: !0
        } : (this.swallowedKeys.add(VV.code), {
          swallow: !0,
          continues: (0, kV.j)(VV)
        })
      }
      onKeyUp(VV) {
        return this.swallowedKeys.delete(VV.code)
      }
      forgetKeys() {
        this.swallowedKeys.clear()
      }
      onPadFrame(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const pV = (0, LV.v)(VV.values, this.previousHeld),
          fV = null === PV ? -1 : (0, LV.q)(PV),
          IV = fV >= 0 && pV[fV] && !this.previousHeld[fV],
          SV = pV.some(((VV, XV) => VV && !this.previousHeld[XV] && XV !== fV)),
          gV = Math.hypot(VV.leftStick.x, VV.leftStick.y) >= hI,
          jV = Math.hypot(VV.rightStick.x, VV.rightStick.y) >= hI,
          ZV = gV && !this.leftStickWasPressed || jV && !this.rightStickWasPressed;
        this.previousHeld = pV, this.leftStickWasPressed = gV, this.rightStickWasPressed = jV;
        let cV = !1;
        this.consumeNextFrame && (this.consumeNextFrame = !1, cV = !0);
        const bV = !XV && IV && !tV,
          kV = !bV && this.armed && !XV && (SV || ZV);
        return (bV || kV) && (this.consumeNextFrame = !0, this.consumeAfterContinue = kV, cV = !0), {
          continues: kV,
          back: bV,
          consumeHeld: cV
        }
      }
      consumeLeavesMoveStick() {
        return this.consumeAfterContinue
      }
    }
    const NI = new Set([...oI.m, ...oI.x]),
      RI = VV => ((VV, XV, PV) => {
        const tV = Object.keys(XV).filter((tV => !PV.has(tV) && XV[tV].includes(VV)));
        return tV.length > 0 && tV.every((VV => qI.includes(VV)))
      })(VV, oI.t, NI),
      MI = (VV, XV, PV) => {
        const tV = new JI,
          pV = VV => {
            if (!VV.isTrusted) return;
            const {
              swallow: PV,
              continues: pV
            } = tV.onKeyDown(VV, !(0, kV.K)(VV) || (0, Xp.g)() || (0, gP.l)(), RI(VV.code));
            PV && (VV.stopImmediatePropagation(), GI(VV) && VV.preventDefault()), pV && ((0, kV.y)("keyboardMouse"), XV())
          },
          fV = VV => {
            VV.isTrusted && tV.onKeyUp(VV) && (VV.stopImmediatePropagation(), GI(VV) && VV.preventDefault())
          },
          SV = () => {
            tV.forgetKeys()
          };
        window.addEventListener("keydown", pV, !0), window.addEventListener("keyup", fV, !0), window.addEventListener("blur", SV);
        const gV = IV.g.onFrame((VV => {
            const pV = cV.d.getActiveConsumerName(),
              fV = PV(),
              IV = fV ? (0, ZV.k)("menuBack") : null,
              SV = null !== pV && "gameplay" !== pV,
              {
                continues: gV,
                back: jV,
                consumeHeld: LV
              } = tV.onPadFrame(VV, SV, IV, (0, kV.p)(VV));
            if (LV) {
              const VV = (0, bV.j)().swapSticks ? "right" : "left";
              cV.d.consumeAllHeld(tV.consumeLeavesMoveStick() ? VV : null)
            }
            jV ? null === fV || void 0 === fV || fV() : gV && XV()
          })),
          jV = (0, Xp.i)(`pressToContinue:${VV}`, (() => tV.blocksGameplay()));
        return {
          setArmed: VV => {
            tV.setArmed(VV)
          },
          dispose: () => {
            window.removeEventListener("keydown", pV, !0), window.removeEventListener("keyup", fV, !0), window.removeEventListener("blur", SV), gV(), jV()
          }
        }
      };
    var AI = PV(6442),
      yI = PV(5234),
      xI = PV(4935),
      HI = PV(9937);
    const mI = VV => {
        let {
          text: XV
        } = VV;
        return (0, QV.jsx)("div", {
          className: "ControllerSettingsHeading",
          children: XV
        })
      },
      VS = VV => {
        let {
          label: XV,
          hint: PV,
          options: tV,
          value: fV,
          onChange: IV
        } = VV;
        const {
          t: SV
        } = (0, pV.F)();
        return (0, QV.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, QV.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: [(0, QV.jsxs)("div", {
              className: "ControllerChoiceText",
              children: [(0, QV.jsx)("div", {
                className: "SliderText",
                children: XV
              }), PV && (0, QV.jsx)("div", {
                className: "ControllerSettingsHint",
                children: PV
              })]
            }), (0, QV.jsx)(xI.c, {
              options: tV.map((VV => ({
                label: "label" in VV ? VV.label : SV(VV.labelKey),
                value: VV.value
              }))),
              value: fV,
              onChange: VV => {
                IV(VV.value)
              }
            })]
          })
        })
      },
      XS = VV => {
        let {
          settingKey: XV,
          label: PV,
          range: tV,
          format: pV
        } = VV;
        const fV = (0, bV.q)();
        return (0, QV.jsx)(AI.f, {
          name: PV,
          min: tV.min,
          max: tV.max,
          step: tV.step,
          padStep: tV.step,
          initValue: fV[XV],
          format: pV,
          onChange: VV => {
            (0, bV.n)({
              [XV]: (0, HI.w)(VV, tV)
            })
          }
        })
      };
    var PS = PV(10599),
      tS = PV(10604);
    const pS = VV => VV instanceof DOMException && ("SecurityError" === VV.name || "NotAllowedError" === VV.name),
      fS = VV => {
        const [XV] = [...VV.controllers].sort(((VV, XV) => tS.t[VV] - tS.t[XV]));
        return tS.p[XV]
      },
      IS = VV => {
        (0, PS.c)().allowPhoneMotion().catch((XV => {
          VV && pS(XV) ? VV() : console.warn("Could not enable the motion sensor", XV)
        }))
      },
      SS = {
        waiting: "controller:settingsGyroPhoneWaiting",
        noSensor: "controller:settingsGyroPhoneNoSensor",
        on: "controller:settingsGyroPhoneOn",
        denied: "controller:settingsGyroPhoneDenied"
      },
      gS = VV => {
        let {
          status: XV
        } = VV;
        const {
          t: PV
        } = (0, pV.F)(), [tV, fV] = (0, vV.useState)(null), IV = `${XV.controllers.join(",")}|${XV.phoneMotion}`;
        (0, vV.useEffect)((() => {
          fV(null)
        }), [IV]);
        const SV = () => {
          (0, PS.c)().connectController().then((VV => {
            fV(VV > 0 ? "openFailed" : null)
          })).catch((VV => {
            pS(VV) ? fV("needsClick") : console.warn("Could not connect motion controller", VV)
          }))
        };
        if (XV.hidSupported) {
          let VV = PV("controller:settingsGyroConnectHint");
          return "needsClick" === tV ? VV = PV("controller:settingsGyroConnectNeedsClick") : "openFailed" === tV ? VV = PV("controller:settingsGyroOpenFailed") : XV.controllers.length > 0 && (VV = PV("controller:settingsGyroConnected", {
            name: fS(XV)
          })), (0, QV.jsx)("div", {
            className: "SettingBox ControllerChoiceSetting",
            children: (0, QV.jsxs)("div", {
              className: "ControllerChoiceRow",
              children: [(0, QV.jsx)("div", {
                className: "ControllerSettingsHint",
                children: VV
              }), (0, QV.jsx)(uI.d, {
                onClick: SV,
                children: PV("controller:settingsGyroConnect")
              })]
            })
          })
        }
        if ("needsPermission" === XV.phoneMotion) return (0, QV.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, QV.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: ["needsTap" === tV && (0, QV.jsx)("div", {
              className: "ControllerSettingsHint",
              children: PV("controller:settingsGyroAllowNeedsTap")
            }), (0, QV.jsx)(uI.d, {
              onClick: () => {
                IS((() => {
                  fV("needsTap")
                }))
              },
              children: PV("controller:settingsGyroAllowMotion")
            })]
          })
        });
        const gV = SS[XV.phoneMotion];
        return gV ? (0, QV.jsx)("div", {
          className: "ControllerSettingsHint",
          children: PV(gV)
        }) : null
      },
      jS = () => {
        const {
          t: VV
        } = (0, pV.F)(), XV = (0, bV.q)(), PV = (0, PS.e)(), tV = (0, kV.G)(), fV = !PV.hidSupported && PV.phoneSupported && !PV.padConnected, IV = (PV.hidSupported || PV.phoneSupported) && !fV, SV = (0, ZV.k)("pause");
        return (0, QV.jsxs)(QV.Fragment, {
          children: [(0, QV.jsx)(mI, {
            text: VV("controller:settingsGyro")
          }), fV && (0, QV.jsx)("div", {
            className: "ControllerSettingsHint",
            children: VV("controller:settingsGyroPhoneNeedsController")
          }), !IV && !fV && (0, QV.jsx)("div", {
            className: "ControllerSettingsHint",
            children: VV(PV.hidBlocked || PV.phoneBlocked ? "controller:settingsGyroBlocked" : "controller:settingsGyroUnsupported")
          }), IV && (0, QV.jsx)(AI.b, {
            label: VV(PV.hidSupported ? "controller:settingsGyroToggle" : "controller:settingsGyroTogglePhone"),
            checked: XV.gyroAiming,
            onClick: VV => {
              var XV, PV;
              (0, bV.n)({
                gyroAiming: VV
              });
              const tV = null === (XV = null === (PV = navigator.userActivation) || void 0 === PV ? void 0 : PV.isActive) || void 0 === XV || XV;
              if (!VV || !tV) return;
              const pV = (0, PS.c)(),
                fV = pV.getStatus();
              fV.hidSupported ? pV.connectControllerIfNoneGranted().catch((VV => {
                console.warn("Motion controller picker unavailable", VV)
              })) : "needsPermission" === fV.phoneMotion && IS()
            },
            circleInfoText: VV(PV.hidSupported ? "controller:settingsGyroToggleInfo" : "controller:settingsGyroToggleInfoPhone")
          }), IV && PV.hidSupported && (0, QV.jsx)("div", {
            className: "ControllerSettingsHint",
            children: VV("controller:settingsGyroSteamHint")
          }), IV && XV.gyroAiming && (0, QV.jsxs)(QV.Fragment, {
            children: [(0, QV.jsx)(gS, {
              status: PV
            }), (0, QV.jsx)(XS, {
              settingKey: "gyroSensitivity",
              label: VV("controller:settingsGyroSensitivity"),
              range: HI.N,
              format: HI.H
            }), (0, QV.jsx)(VS, {
              label: VV("controller:settingsGyroActivation"),
              hint: "aiming" === XV.gyroActivation && (0, QV.jsx)(yI.c, {
                text: VV("controller:settingsGyroAimingHint", {
                  button: yI.d
                }),
                glyph: (0, ZV.k)("use")
              }),
              options: HI.M,
              value: XV.gyroActivation,
              onChange: VV => {
                (0, bV.n)({
                  gyroActivation: VV
                })
              }
            }), "button" === XV.gyroActivation && (0, QV.jsx)(VS, {
              label: VV("controller:settingsGyroButton"),
              hint: VV("controller:settingsGyroButtonHint"),
              options: HI.s.filter((VV => VV !== SV || VV === XV.gyroButton)).map((VV => ({
                label: Cp(tV, VV),
                value: VV
              }))),
              value: XV.gyroButton,
              onChange: VV => {
                (0, bV.n)({
                  gyroButton: VV
                })
              }
            })]
          })]
        })
      };
    var ZS = PV(2219);
    const cS = () => {
      const {
        t: VV
      } = (0, pV.F)(), XV = (0, bV.q)(), PV = (0, kV.G)();
      return (0, QV.jsxs)(QV.Fragment, {
        children: [(0, QV.jsx)(mI, {
          text: VV("controller:settingsAccessibility")
        }), (0, QV.jsx)(AI.b, {
          label: VV("controller:settingsSwapConfirmBack"),
          checked: (0, ZV.K)(XV.swapConfirmBack, PV),
          onClick: VV => {
            (0, bV.n)({
              swapConfirmBack: VV === (0, ZV.K)(null, PV) ? null : VV
            }), ZS.i.showMessage({
              translationKey: "controller:settingsSwapToast"
            })
          },
          circleInfoText: VV("controller:settingsSwapConfirmBackInfo")
        }), (0, QV.jsx)(VS, {
          label: VV("controller:settingsButtonRepeat"),
          hint: VV("controller:settingsButtonRepeatHint"),
          options: HI.p,
          value: XV.buttonRepeat,
          onChange: VV => {
            (0, bV.n)({
              buttonRepeat: VV
            })
          }
        }), (0, QV.jsx)(VS, {
          label: VV("controller:settingsTapHoldTime"),
          hint: VV("controller:settingsTapHoldTimeHint"),
          options: HI.hb,
          value: XV.tapHoldTime,
          onChange: VV => {
            (0, bV.n)({
              tapHoldTime: VV
            })
          }
        }), (0, QV.jsx)(VS, {
          label: VV("controller:settingsEmoteButton"),
          hint: VV("wheel" === XV.emoteButton ? "controller:settingsEmoteButtonWheelHint" : "controller:settingsEmoteButtonTapHoldHint"),
          options: HI.B,
          value: XV.emoteButton,
          onChange: VV => {
            (0, bV.n)({
              emoteButton: VV
            })
          }
        }), (0, QV.jsx)(VS, {
          label: VV("controller:settingsAttackMode"),
          hint: VV("toggle" === XV.attackMode ? "controller:settingsAttackToggleHint" : "controller:settingsAttackHoldHint"),
          options: HI.m,
          value: XV.attackMode,
          onChange: VV => {
            (0, bV.n)({
              attackMode: VV
            })
          }
        }), (0, QV.jsx)(AI.b, {
          label: VV("controller:settingsLargePointer"),
          checked: XV.largePointer,
          onClick: VV => {
            (0, bV.n)({
              largePointer: VV
            })
          },
          circleInfoText: VV("controller:settingsLargePointerInfo")
        })]
      })
    };
    var bS = PV(10606);
    const kS = new class {
        constructor(VV) {
          this.router = VV, this.current = null
        }
        claim(VV, XV) {
          const PV = this.current;
          PV && (this.current = null, PV.release(), PV.onTakenOver());
          const tV = this.router.register({
              ...VV,
              name: "capture"
            }),
            pV = {
              release: tV,
              onTakenOver: XV
            };
          return this.current = pV, () => {
            this.current === pV && (this.current = null), tV()
          }
        }
      }(cV.d),
      LS = VV => {
        (0, vV.useEffect)((() => {
          if (!VV) return;
          const XV = VV();
          let PV = !1;
          const tV = () => {
              PV || (PV = !0, XV.onEnd())
            },
            pV = kS.claim({
              isActive: () => !PV,
              onFrame: VV => {
                XV.onFrame(VV, tV)
              }
            }, tV),
            fV = void 0 === XV.timeoutMs ? void 0 : window.setTimeout(tV, XV.timeoutMs),
            IV = VV => {
              "Escape" === VV.key && (VV.preventDefault(), VV.stopPropagation(), tV())
            };
          return window.addEventListener("keydown", IV, !0), () => {
            PV = !0, pV(), window.clearTimeout(fV), window.removeEventListener("keydown", IV, !0)
          }
        }), [VV])
      },
      TS = VV => {
        let {
          row: XV,
          capturing: PV,
          onCapture: tV,
          holdFillRef: fV,
          onRebind: IV,
          swapped: SV
        } = VV;
        const {
          t: gV
        } = (0, pV.F)();
        if ("fixed" === XV.kind) return (0, QV.jsx)("div", {
          className: "ControlRow PadControlRow PadControlRowFixed",
          children: (0, QV.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, QV.jsx)("div", {
              className: "ControlName",
              children: gV(XV.labelKey)
            }), (0, QV.jsx)("div", {
              className: "ControlBindingsContainer",
              children: (0, QV.jsx)("div", {
                className: "ControlBindingsList",
                children: (0, QV.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  children: (0, QV.jsx)(lp, {
                    glyph: "move" === XV.stick ? (0, ZV.r)() : (0, ZV.q)()
                  })
                })
              })
            })]
          })
        });
        const {
          action: jV
        } = XV, cV = (0, ZV.k)(jV), bV = (0, ZV.m)(jV), kV = cV !== bV && (0, ZV.d)(jV, bV);
        return (0, QV.jsxs)("div", {
          className: BV()("ControlRow PadControlRow", {
            Capturing: PV
          }),
          children: [(0, QV.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, QV.jsx)("div", {
              className: "ControlName",
              children: gV(HI.i[jV])
            }), (0, QV.jsxs)("div", {
              className: "ControlBindingsContainer",
              children: [!PV && (0, QV.jsxs)("div", {
                className: "ControlBindingsList",
                children: [(0, QV.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    tV(jV)
                  },
                  children: (0, QV.jsx)(lp, {
                    glyph: cV
                  })
                }), kV && (0, QV.jsx)("div", {
                  className: "ControlBinding PadBindingReset",
                  title: gV("controller:settingsReset"),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    IV(jV, bV)
                  },
                  children: (0, QV.jsx)(iI.e, {
                    name: "arrows-rotate"
                  })
                })]
              }), PV && (0, QV.jsxs)("div", {
                className: "ControlBindingAddInput",
                children: [(0, QV.jsxs)("div", {
                  className: "PadCaptureBox",
                  children: [(0, QV.jsx)("span", {
                    children: gV("controller:settingsCapturePrompt")
                  }), (0, QV.jsx)("div", {
                    ref: fV,
                    className: "PadCaptureHoldFill"
                  })]
                }), (0, QV.jsx)("div", {
                  className: "ControlBindingAddCancel",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    tV(null)
                  },
                  children: "\xd7"
                })]
              }), PV && (0, QV.jsx)("div", {
                className: "PadCaptureHint",
                children: (0, QV.jsx)(yI.c, {
                  text: gV((0, ZV.d)(jV, (0, ZV.k)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
                    button: yI.d
                  }),
                  glyph: (0, ZV.k)("menuBack")
                })
              })]
            })]
          }), SV.map((VV => (0, QV.jsx)("div", {
            className: "ControlRowWarning PadSwapNotice",
            children: (0, QV.jsx)(yI.c, {
              text: gV("controller:settingsSwapNotice", {
                action: gV(HI.i[VV]),
                button: yI.d
              }),
              glyph: (0, ZV.k)(VV)
            })
          }, VV))), PV && (0, QV.jsx)("div", {
            className: "PadCaptureTimer",
            style: {
              animationDuration: `${HI.v}ms`
            }
          })]
        })
      },
      wS = [],
      nS = VV => {
        let {
          layoutSetting: XV
        } = VV;
        const {
          t: PV
        } = (0, pV.F)(), tV = (0, bV.q)();
        (0, kV.G)();
        const fV = (0, vV.useRef)(null),
          [IV, SV] = (0, vV.useState)(null),
          gV = (0, vV.useCallback)(((VV, XV) => {
            const PV = (0, bV.j)().bindings;
            (0, ZV.G)(VV, XV);
            const tV = (0, ZV.v)(PV, VV);
            SV(tV.length > 0 ? {
              action: VV,
              swapped: tV
            } : null)
          }), []),
          [jV, TV] = ((VV, XV) => {
            const [PV, tV] = (0, vV.useState)(null), pV = (0, vV.useMemo)((() => PV ? () => {
              const pV = (0, ZV.k)("menuBack"),
                fV = new HI.b(pV, (0, ZV.k)("menuConfirm"), (VV => (0, ZV.d)(PV, VV)));
              return {
                onFrame: (tV, IV) => {
                  var SV;
                  const gV = tV.frame.timestampMs,
                    jV = fV.update({
                      ...tV,
                      isDown: VV => (0, LV.M)(tV.frame.values, VV)
                    }, gV);
                  null === (SV = VV.current) || void 0 === SV || SV.style.setProperty("width", 100 * fV.getBindHoldProgress(gV) + "%"), jV && ("bind" === jV.kind ? (cV.d.consumeButton(jV.button), XV(PV, jV.button)) : cV.d.consumeButton(pV), IV())
                },
                onEnd: () => {
                  tV(null)
                },
                timeoutMs: HI.v
              }
            } : null), [PV, VV, XV]);
            return LS(pV), [PV, tV]
          })(fV, gV),
          wV = VV => {
            VV && SV(null), TV(VV)
          };
        (0, vV.useEffect)((() => {
          if (!IV) return;
          const VV = window.setTimeout((() => {
            SV(null)
          }), HI.db);
          return () => {
            window.clearTimeout(VV)
          }
        }), [IV]);
        const nV = !tV.swapSticks && 0 === Object.keys(tV.bindings).length;
        return (0, QV.jsxs)("div", {
          className: "ControlsContainer PadControlsContainer",
          children: [(0, QV.jsx)("div", {
            className: "SliderText",
            children: PV("controller:settingsRemap")
          }), (0, QV.jsx)("div", {
            className: "ControllerSettingsHint",
            children: PV("controller:settingsRemapHint")
          }), (0, QV.jsx)(uI.I, {
            className: "ResetBindingsButton PadResetAllButton",
            disabled: nV,
            onClick: () => {
              wV(null), SV(null), (0, ZV.H)()
            },
            children: PV("controller:settingsResetAll")
          }), XV, HI.$.map(((VV, XV) => (0, QV.jsx)(bS.b, {
            title: PV(VV.titleKey),
            defaultOpen: 0 === XV,
            children: VV.rows.map((VV => (0, QV.jsx)(TS, {
              row: VV,
              capturing: "action" === VV.kind && VV.action === jV,
              onCapture: wV,
              holdFillRef: fV,
              onRebind: gV,
              swapped: "action" === VV.kind && (null === IV || void 0 === IV ? void 0 : IV.action) === VV.action ? IV.swapped : wS
            }, "action" === VV.kind ? VV.action : VV.labelKey)))
          }, VV.titleKey)))]
        })
      },
      eS = VV => {
        let {
          deadzone: XV,
          dotRef: PV,
          labelKey: tV
        } = VV;
        const {
          t: fV
        } = (0, pV.F)();
        return (0, QV.jsxs)("div", {
          className: "ControllerTesterStick",
          children: [(0, QV.jsxs)("div", {
            className: "ControllerTesterStickCircle",
            children: [(0, QV.jsx)("div", {
              className: "ControllerTesterDeadzone",
              style: {
                width: 100 * XV + "%",
                height: 100 * XV + "%"
              }
            }), (0, QV.jsx)("div", {
              ref: PV,
              className: "ControllerTesterDot"
            })]
          }), (0, QV.jsx)("div", {
            className: "ControllerTesterStickLabel",
            children: fV(tV)
          })]
        })
      },
      sS = (VV, XV, PV, tV) => {
        var pV;
        VV && (VV.style.left = 50 + 50 * Math.max(-1, Math.min(1, XV.x)) + "%", VV.style.top = 50 + 50 * Math.max(-1, Math.min(1, XV.y)) + "%", null === (pV = VV.parentElement) || void 0 === pV || pV.classList.toggle("Active", tV || Math.hypot(XV.x, XV.y) > PV))
      },
      YS = VV => {
        const XV = {
            deadzone: VV.moveDeadzone,
            labelKey: "controller:settingsActionMove"
          },
          PV = {
            deadzone: VV.lookDeadzone,
            labelKey: "controller:settingsActionLook"
          };
        return VV.swapSticks ? {
          left: PV,
          right: XV
        } : {
          left: XV,
          right: PV
        }
      },
      US = () => {
        const {
          t: VV
        } = (0, pV.F)(), XV = (() => {
          const [VV, XV] = (0, vV.useState)((() => IV.g.getActivePad()));
          return (0, np.f)(IV.c, (() => {
            XV(IV.g.getActivePad())
          })), VV
        })(), PV = YS((0, bV.q)()), tV = (0, vV.useRef)(null), fV = (0, vV.useRef)(null), SV = (0, vV.useRef)([]), gV = (0, vV.useRef)(null), jV = (0, vV.useRef)(null), [kV, TV] = (VV => {
          const [XV, PV] = (0, vV.useState)(!1), tV = (0, vV.useMemo)((() => XV ? () => {
            const XV = (0, ZV.k)("menuBack"),
              tV = new HI.f;
            return {
              onFrame: (PV, pV) => {
                var fV;
                const IV = tV.update({
                  pressed: PV.wasPressed(XV),
                  Zg: PV.isHeld(XV)
                }, PV.frame.timestampMs);
                null === (fV = VV.current) || void 0 === fV || fV.style.setProperty("width", 100 * IV + "%"), IV >= 1 && (cV.d.consumeButton(XV), pV())
              },
              onEnd: () => {
                PV(!1)
              }
            }
          } : null), [XV, VV]);
          return LS(tV), [XV, PV]
        })(fV);
        (0, vV.useEffect)((() => {
          const VV = VV => {
            for (const PV of LV.eb) {
              const XV = (0, LV.q)(PV),
                tV = SV.current[XV];
              if (!tV) continue;
              const pV = VV.values[XV];
              tV.classList.toggle("Pressed", pV >= LV.D), (0, LV.Q)(XV) && tV.style.setProperty("--trigger-fill", `${Math.round(100*pV)}%`)
            }
            const XV = YS((0, bV.j)());
            sS(gV.current, VV.leftStick, XV.left.deadzone, VV.values[(0, LV.q)("LS")] >= LV.D), sS(jV.current, VV.rightStick, XV.right.deadzone, VV.values[(0, LV.q)("RS")] >= LV.D)
          };
          return XV || VV((0, LV.B)()), IV.g.onFrame(VV)
        }), [XV]), (0, vV.useEffect)((() => {
          XV || TV(!1)
        }), [XV, TV]), (0, vV.useEffect)((() => {
          var VV;
          kV && (null === (VV = tV.current) || void 0 === VV || VV.scrollIntoView({
            block: "nearest"
          }))
        }), [kV]);
        const wV = HI.Z.find((VV => VV.value === (null === XV || void 0 === XV ? void 0 : XV.family)));
        return (0, QV.jsxs)("div", {
          ref: tV,
          className: BV()("SettingBox ControllerTester", {
            Testing: kV
          }),
          children: [(0, QV.jsxs)("div", {
            className: "ControllerTesterHeader",
            children: [(0, QV.jsxs)("div", {
              className: "ControllerTesterInfo",
              children: [XV && (0, QV.jsx)("div", {
                children: VV("controller:settingsTesterFamily", {
                  family: wV ? VV(wV.labelKey) : XV.family
                })
              }), XV && (0, QV.jsx)("div", {
                className: "ControllerTesterPadId",
                children: XV.id
              }), !XV && (0, QV.jsx)("div", {
                children: VV("controller:settingsTesterNoPad")
              })]
            }), (XV || kV) && (0, QV.jsx)(uI.d, {
              className: "ControllerTesterToggle",
              onClick: () => {
                TV(!kV)
              },
              children: VV(kV ? "controller:settingsTesterStop" : "controller:settingsTesterStart")
            })]
          }), XV && !kV && (0, QV.jsx)("div", {
            className: "ControllerSettingsHint",
            children: VV("controller:settingsTesterHint")
          }), kV && (0, QV.jsxs)("div", {
            className: "ControllerTesterBanner",
            children: [(0, QV.jsx)(yI.c, {
              text: VV("controller:settingsTesterTesting", {
                button: yI.d
              }),
              glyph: (0, ZV.k)("menuBack")
            }), (0, QV.jsx)("div", {
              ref: fV,
              className: "ControllerTesterExitFill"
            })]
          }), (0, QV.jsxs)("div", {
            className: "ControllerTesterBody",
            children: [(0, QV.jsx)(eS, {
              deadzone: PV.left.deadzone,
              dotRef: gV,
              labelKey: PV.left.labelKey
            }), (0, QV.jsx)("div", {
              className: "ControllerTesterButtons",
              children: LV.eb.map((VV => {
                const PV = (0, LV.q)(VV);
                return (0, QV.jsx)("div", {
                  ref: VV => {
                    SV.current[PV] = VV
                  },
                  className: (0, LV.Q)(PV) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
                  children: (0, QV.jsx)(lp, {
                    glyph: VV,
                    family: null === XV || void 0 === XV ? void 0 : XV.family
                  })
                }, VV)
              }))
            }), (0, QV.jsx)(eS, {
              deadzone: PV.right.deadzone,
              dotRef: jV,
              labelKey: PV.right.labelKey
            })]
          })]
        })
      },
      CS = (0, vV.memo)((function() {
        const {
          t: VV
        } = (0, pV.F)(), XV = (0, bV.q)(), [PV, tV] = (0, vV.useState)(!1);
        return (0, vV.useEffect)((() => {
          if (!PV) return;
          const VV = window.setTimeout((() => {
            tV(!1)
          }), HI.db);
          return () => {
            window.clearTimeout(VV)
          }
        }), [PV]), (0, QV.jsxs)("div", {
          className: "SettingsMenuRightInner ControllerCategory",
          children: [(0, QV.jsx)(mI, {
            text: VV("controller:settingsLook")
          }), (0, QV.jsx)(XS, {
            settingKey: "lookSensitivityX",
            label: VV("controller:settingsLookSensitivityX"),
            range: HI.ab,
            format: HI.K
          }), (0, QV.jsx)(XS, {
            settingKey: "lookSensitivityY",
            label: VV("controller:settingsLookSensitivityY"),
            range: HI.ab,
            format: HI.K
          }), (0, QV.jsx)(XS, {
            settingKey: "aimLookSensitivity",
            label: VV("controller:settingsAimLookSensitivity"),
            range: HI.k,
            format: HI.K
          }), (0, QV.jsx)(VS, {
            label: VV("controller:settingsLookCurve"),
            hint: VV("controller:settingsLookCurveHint"),
            options: HI.U,
            value: XV.lookCurve,
            onChange: VV => {
              (0, bV.n)({
                lookCurve: VV
              })
            }
          }), (0, QV.jsx)(AI.b, {
            label: VV("controller:settingsInvertLookX"),
            checked: XV.invertLookX,
            onClick: VV => {
              (0, bV.n)({
                invertLookX: VV
              })
            }
          }), (0, QV.jsx)(AI.b, {
            label: VV("controller:settingsInvertLookY"),
            checked: XV.invertLookY,
            onClick: VV => {
              (0, bV.n)({
                invertLookY: VV
              })
            }
          }), (0, QV.jsx)(XS, {
            settingKey: "lookDeadzone",
            label: VV("controller:settingsLookDeadzone"),
            range: HI.A,
            format: HI.E
          }), (0, QV.jsx)(jS, {}), (0, QV.jsx)(mI, {
            text: VV("controller:settingsMovement")
          }), (0, QV.jsx)(XS, {
            settingKey: "moveDeadzone",
            label: VV("controller:settingsMoveDeadzone"),
            range: HI.A,
            format: HI.E
          }), (0, QV.jsx)(AI.b, {
            label: VV("controller:settingsAutoSprint"),
            checked: XV.autoSprint,
            onClick: VV => {
              (0, bV.n)({
                autoSprint: VV
              })
            },
            circleInfoText: VV("controller:settingsAutoSprintInfo")
          }), (0, QV.jsx)(VS, {
            label: VV("controller:settingsSneak"),
            options: HI.cb,
            value: XV.sneakMode,
            onChange: VV => {
              (0, bV.n)({
                sneakMode: VV
              })
            }
          }), (0, QV.jsx)(mI, {
            text: VV("controller:settingsButtons")
          }), (0, QV.jsx)(VS, {
            label: VV("controller:settingsPromptFamily"),
            options: HI.Z,
            value: XV.promptFamily,
            onChange: VV => {
              (0, bV.n)({
                promptFamily: VV
              })
            }
          }), (0, QV.jsx)(AI.b, {
            label: VV("controller:settingsHideButtonHints"),
            checked: XV.hideButtonHints,
            onClick: VV => {
              (0, bV.n)({
                hideButtonHints: VV
              })
            }
          }), (0, QV.jsx)(AI.b, {
            label: VV("controller:settingsVibration"),
            checked: XV.vibration,
            onClick: VV => {
              (0, bV.n)({
                vibration: VV
              }), VV && Ip("preview")
            }
          }), (0, QV.jsx)(XS, {
            settingKey: "cursorSpeed",
            label: VV("controller:settingsCursorSpeed"),
            range: HI.z,
            format: HI.K
          }), (0, QV.jsx)(AI.b, {
            label: VV("controller:settingsCursorMagnetism"),
            checked: XV.cursorMagnetism,
            onClick: VV => {
              (0, bV.n)({
                cursorMagnetism: VV
              })
            }
          }), (0, QV.jsx)(AI.b, {
            label: VV("controller:settingsMenuBackToCategories"),
            checked: XV.menuBackToCategories,
            onClick: VV => {
              (0, bV.n)({
                menuBackToCategories: VV
              })
            }
          }), (0, QV.jsx)(nS, {
            layoutSetting: (0, QV.jsxs)(QV.Fragment, {
              children: [ZV.g.map((PV => (0, QV.jsx)(AI.b, {
                label: VV(HI.R[PV]),
                checked: (0, ZV.C)(PV, XV),
                onClick: VV => {
                  tV(!(0, ZV.O)(PV, VV))
                }
              }, PV))), PV && (0, QV.jsx)("div", {
                className: "PadLayoutRefusedNotice",
                role: "status",
                children: VV("controller:settingsLayoutRefusedToast")
              })]
            })
          }), (0, QV.jsx)(cS, {}), (0, QV.jsx)(mI, {
            text: VV("controller:settingsAlternatives")
          }), (0, QV.jsx)("div", {
            className: "ControllerSettingsHint",
            children: VV("controller:settingsAlternativesHint")
          }), (0, QV.jsx)(VS, {
            label: VV("controller:settingsMenuNavigation"),
            hint: VV("controller:settingsMenuNavigationHint"),
            options: HI.V,
            value: XV.menuNavigation,
            onChange: VV => {
              (0, bV.n)({
                menuNavigation: VV
              })
            }
          }), (0, QV.jsx)(VS, {
            label: VV("controller:settingsInventoryNavigation"),
            hint: VV("controller:settingsInventoryNavigationHint"),
            options: HI.Q,
            value: XV.inventoryNavigation,
            onChange: VV => {
              (0, bV.n)({
                inventoryNavigation: VV
              })
            }
          }), (0, QV.jsx)(VS, {
            label: VV("controller:settingsQuickChat"),
            hint: VV("controller:settingsQuickChatHint"),
            options: HI._,
            value: XV.quickChat,
            onChange: VV => {
              (0, bV.n)({
                quickChat: VV
              })
            }
          }), (0, QV.jsx)(VS, {
            label: VV("controller:settingsLeaderboardButton"),
            hint: VV("controller:settingsLeaderboardButtonHint"),
            options: HI.S,
            value: XV.leaderboardButton,
            onChange: VV => {
              (0, bV.n)({
                leaderboardButton: VV
              })
            }
          }), (0, QV.jsx)(mI, {
            text: VV("controller:settingsTester")
          }), (0, QV.jsx)(US, {})]
        })
      }));
    (0, pV.e)(tV);
    for (const KS of (0, fV.r)()) KS.connected ? IV.g.handleConnectionEvent(KS) : IV.g.handleDisconnectionEvent(KS);
    const lS = () => null !== IV.g.getActivePad(),
      ES = () => pP.getState(),
      OS = () => pP.isSteppingSlots(),
      FS = (VV, XV) => {
        const PV = Vp.getFocused();
        Vp.isActive() && PV && VV.contains(PV) && Vp.setFocus(XV, {
          scroll: !1
        })
      }
  },
  9906: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => gV,
      g: () => jV
    });
    var tV = PV(1705),
      pV = PV(1700);
    const fV = {
        "054c": "playstation",
        "057e": "nintendo"
      },
      IV = "28de",
      SV = new Set(["1205"]),
      gV = (VV, XV) => {
        const PV = (0, tV.c)(VV);
        if ((null === PV || void 0 === PV ? void 0 : PV.vendor) === IV) return SV.has(PV.product) ? "steamdeck" : "xbox";
        if (PV && fV[PV.vendor]) return fV[PV.vendor];
        if ((0, pV.d)(VV)) return "nintendo";
        const gV = `${VV} ${null!==XV&&void 0!==XV?XV:""}`.toLowerCase();
        return /dualsense|dualshock|playstation|sony/.test(gV) ? "playstation" : /nintendo|switch|joy-con|pro controller/.test(gV) ? "nintendo" : /steam deck/.test(gV) ? "steamdeck" : "xbox"
      },
      jV = VV => {
        var XV;
        return (null === (XV = (0, tV.c)(VV)) || void 0 === XV ? void 0 : XV.vendor) === IV
      }
  },
  9945: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => jV,
      g: () => SV
    });
    var tV = PV(9899);
    const pV = ["capture", "keyboard", "wheel", "inventory", "cursor", "focus", "gameplay"],
      fV = new Set(["capture", "gameplay"]),
      IV = ["Up", "Down", "Left", "Right"],
      SV = VV => IV.includes(VV),
      gV = .25;
    const jV = new class {
      constructor() {
        this.consumers = new Map, this.activeName = null, this.Zg = new Array(tV.ab).fill(!1), this.previousHeld = new Array(tV.ab).fill(!1), this.consumedButtons = new Array(tV.ab).fill(!1), this.suppressedReleases = new Array(tV.ab).fill(!1), this.wakeOwned = new Array(tV.ab).fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.peek = null, this.lastFrame = (0, tV.B)()
      }
      register(VV) {
        return this.consumers.has(VV.name) && console.warn(`Controller consumer "${VV.name}" registered twice; the newer one replaces it.`), this.consumers.set(VV.name, VV), () => {
          var XV;
          this.consumers.get(VV.name) === VV && (this.activeName === VV.name ? (this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()) : (null === (XV = this.peek) || void 0 === XV ? void 0 : XV.over) === VV.name && (this.peek = null), this.consumers.delete(VV.name))
        }
      }
      getActiveConsumerName() {
        return this.activeName
      }
      isButtonHeld(VV) {
        return this.Zg[(0, tV.q)(VV)]
      }
      getLastFrame() {
        return this.lastFrame
      }
      clear() {
        this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()
      }
      reset() {
        this.deactivateCurrent(), this.activeName = null, this.Zg = new Array(tV.ab).fill(!1), this.previousHeld = new Array(tV.ab).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.lastFrame = (0, tV.B)()
      }
      dispatch(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.lastFrame = VV, this.previousHeld = this.Zg, this.Zg = (0, tV.v)(VV.values, this.previousHeld);
        for (let fV = 0; fV < tV.ab; fV++) this.suppressedReleases[fV] = !this.Zg[fV] && this.consumedButtons[fV], this.Zg[fV] || (this.consumedButtons[fV] = !1), this.wakeOwned[fV] && (this.Zg[fV] ? (this.consumedButtons[fV] = !0, this.wakeOwned[fV] = !1) : VV.values[fV] < tV._ && (this.wakeOwned[fV] = !1));
        Math.hypot(VV.leftStick.x, VV.leftStick.y) < gV && (this.leftStickConsumed = !1), Math.hypot(VV.rightStick.x, VV.rightStick.y) < gV && (this.rightStickConsumed = !1);
        const pV = this.pickActive();
        if ((null === pV || void 0 === pV ? void 0 : pV.name) !== this.activeName) {
          var IV, SV, jV, ZV, cV, bV;
          const VV = this.activeName,
            XV = {
              left: !this.leftStickConsumed,
              right: !this.rightStickConsumed
            },
            PV = null !== (IV = null === pV || void 0 === pV || null === (SV = pV.peek) || void 0 === SV ? void 0 : SV.call(pV)) && void 0 !== IV ? IV : null,
            fV = null === VV && !!PV && !(null === (jV = this.consumers.get(PV.over)) || void 0 === jV || !jV.onPeekFrame),
            gV = PV && (PV.over === VV || fV) ? PV : null,
            kV = null !== this.peek && this.peek.over === (null === pV || void 0 === pV ? void 0 : pV.name) ? this.peek : null;
          this.deactivateCurrent(null !== gV, null !== kV), this.activeName = null !== (ZV = null === pV || void 0 === pV ? void 0 : pV.name) && void 0 !== ZV ? ZV : null, null === VV || this.handOffPending || this.consumeAllHeld();
          const LV = null === (cV = null !== gV && void 0 !== gV ? gV : kV) || void 0 === cV ? void 0 : cV.stick;
          "left" === LV && XV.left ? this.leftStickConsumed = !1 : "right" === LV && XV.right && (this.rightStickConsumed = !1), this.peek = gV, pV || null === VV ? pV && (null === (bV = this.idleResume) || void 0 === bV ? void 0 : bV.name) === pV.name && (this.idleResume.left && (this.leftStickConsumed = !1), this.idleResume.right && (this.rightStickConsumed = !1)) : this.idleResume = {
            name: VV,
            left: XV.left && this.leftStickConsumed,
            right: XV.right && this.rightStickConsumed
          }, pV && (this.idleResume = null);
          for (let pV = 0; pV < tV.ab; pV++) this.previousHeld[pV] && !this.Zg[pV] && (this.suppressedReleases[pV] = !0)
        }
        var kV, LV;
        (this.handOffPending = !1, pV) && (PV && !fV.has(pV.name) && this.consumeWakePress(pV), pV.onFrame(this.buildInput(VV, XV, PV)), this.peek && (null === (kV = this.consumers.get(this.peek.over)) || void 0 === kV || null === (LV = kV.onPeekFrame) || void 0 === LV || LV.call(kV, this.buildInput(VV, XV, !1, this.peek.stick))))
      }
      consumeWakePress(VV) {
        for (let pV = 0; pV < tV.ab; pV++) {
          var XV, PV;
          const fV = tV.eb[pV];
          (null !== (XV = null === (PV = VV.wakePressActs) || void 0 === PV ? void 0 : PV.call(VV, fV)) && void 0 !== XV ? XV : IV.includes(fV)) || (this.Zg[pV] ? this.consumedButtons[pV] = !0 : this.lastFrame.values[pV] >= tV.W && (this.wakeOwned[pV] = !0))
        }
      }
      pickActive() {
        for (const VV of pV) {
          const XV = this.consumers.get(VV);
          if (XV && XV.isActive()) return XV
        }
        return null
      }
      deactivateCurrent() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var PV, tV, pV, fV;
        this.activeName && (null === (PV = this.consumers.get(this.activeName)) || void 0 === PV || null === (tV = PV.onDeactivate) || void 0 === tV || tV.call(PV, VV));
        this.peek && !XV && (null === (pV = this.consumers.get(this.peek.over)) || void 0 === pV || null === (fV = pV.onDeactivate) || void 0 === fV || fV.call(pV, !1));
        this.peek = null
      }
      consumeAllHeld() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.idleResume = null;
        for (let pV = 0; pV < tV.ab; pV++) this.Zg[pV] && (this.consumedButtons[pV] = !0);
        const {
          leftStick: XV,
          rightStick: PV
        } = this.lastFrame;
        this.leftStickConsumed = "left" !== VV && (this.leftStickConsumed || Math.hypot(XV.x, XV.y) >= gV), this.rightStickConsumed = "right" !== VV && (this.rightStickConsumed || Math.hypot(PV.x, PV.y) >= gV)
      }
      handOffHeldInput() {
        this.handOffPending = !0
      }
      consumeButton(VV) {
        const XV = (0, tV.q)(VV);
        this.Zg[XV] && (this.consumedButtons[XV] = !0)
      }
      buildInput(VV, XV, PV, pV) {
        const fV = this.Zg,
          IV = this.previousHeld,
          SV = pV ? new Array(tV.ab).fill(!0) : [...this.consumedButtons],
          gV = pV ? SV : [...this.suppressedReleases],
          jV = !this.leftStickConsumed && (!pV || "left" === pV),
          ZV = !this.rightStickConsumed && (!pV || "right" === pV);
        return {
          frame: VV,
          dtMs: XV,
          isHeld: VV => {
            const XV = (0, tV.q)(VV);
            return fV[XV] && !SV[XV]
          },
          wasPressed: VV => {
            const XV = (0, tV.q)(VV);
            return fV[XV] && !IV[XV] && !SV[XV]
          },
          wasReleased: VV => {
            const XV = (0, tV.q)(VV);
            return !fV[XV] && IV[XV] && !gV[XV]
          },
          value: XV => {
            const PV = (0, tV.q)(XV);
            return SV[PV] ? 0 : VV.values[PV]
          },
          leftStick: jV ? VV.leftStick : {
            x: 0,
            y: 0
          },
          rightStick: ZV ? VV.rightStick : {
            x: 0,
            y: 0
          },
          wokeDevice: PV
        }
      }
    }
  },
  9924: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => cV.c,
      h: () => cV.d,
      j: () => KV,
      k: () => rV,
      n: () => WV,
      q: () => dV
    });
    var tV = PV(70),
      pV = PV(32),
      fV = PV(1728),
      IV = PV(42),
      SV = PV(9929),
      gV = PV(9899),
      jV = PV(9917),
      ZV = PV(9896),
      cV = PV(2385),
      bV = PV(9937);
    const kV = {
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
      LV = "controllerSettings",
      TV = ["bindings", "promptFamily", "hideButtonHints", "swapSticks", "swapConfirmBack", "leaderboardButton"],
      wV = ["auto", ...SV.b],
      nV = (VV, XV) => "string" === typeof XV && VV.includes(XV),
      eV = VV => XV => "number" === typeof XV && Number.isFinite(XV) ? (0, bV.w)(XV, VV) : void 0,
      sV = VV => "boolean" === typeof VV ? VV : void 0,
      YV = VV => XV => nV(VV, XV) ? XV : void 0,
      UV = {
        lookSensitivityX: eV(bV.ab),
        lookSensitivityY: eV(bV.ab),
        aimLookSensitivity: eV(bV.k),
        invertLookX: sV,
        invertLookY: sV,
        lookCurve: YV(gV.U),
        lookDeadzone: eV(bV.A),
        moveDeadzone: eV(bV.A),
        swapSticks: sV,
        autoSprint: sV,
        sneakMode: YV(["toggle", "hold"]),
        tapHoldTime: YV(["short", "medium", "long"]),
        attackMode: YV(["hold", "toggle"]),
        promptFamily: YV(wV),
        hideButtonHints: sV,
        vibration: sV,
        cursorSpeed: eV(bV.z),
        cursorMagnetism: sV,
        buttonRepeat: YV(gV.t),
        largePointer: sV,
        menuBackToCategories: sV,
        swapConfirmBack: sV,
        menuNavigation: YV(["hybrid", "focus", "cursor"]),
        inventoryNavigation: YV(["hybrid", "slot", "cursor"]),
        quickChat: YV(["wheel", "off"]),
        leaderboardButton: YV(["shop", "leaderboard"]),
        gyroAiming: sV,
        gyroSensitivity: eV(bV.N),
        gyroActivation: YV(["always", "aiming", "button"]),
        gyroButton: YV(gV.eb),
        emoteButton: YV(["tapHold", "wheel"])
      },
      CV = [{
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
      lV = VV => {
        const XV = {};
        if ("object" !== typeof VV || null === VV) return XV;
        for (const [PV, tV] of Object.entries(VV)) Object.prototype.hasOwnProperty.call(jV.k, PV) && nV(gV.eb, tV) && (XV[PV] = tV);
        return XV
      },
      EV = VV => {
        const XV = {};
        for (const PV of Object.keys(kV))("bindings" === PV ? Object.keys(VV.bindings).length > 0 : VV[PV] !== kV[PV]) && (XV[PV] = VV[PV]);
        0 !== Object.keys(XV).length ? IV.l.setItem(LV, XV) : IV.l.removeItem(LV)
      };
    let OV = (() => {
        const VV = IV.l.getItem(LV),
          XV = (VV => {
            const XV = "object" === typeof VV && null !== VV ? VV : {},
              PV = {
                ...kV,
                bindings: lV(XV.bindings)
              };
            for (const pV of Object.keys(UV)) {
              const VV = UV[pV](XV[pV]);
              void 0 !== VV && (PV[pV] = VV)
            }
            const tV = Object.keys(XV).filter((VV => !!Object.prototype.hasOwnProperty.call(kV, VV) && ("bindings" === VV ? "object" !== typeof XV.bindings || null === XV.bindings || Object.keys(XV.bindings).length !== Object.keys(PV.bindings).length : PV[VV] !== XV[VV])));
            return tV.length > 0 && console.warn(`Stored controller settings had invalid values, replaced with defaults: ${tV.join(", ")}`), PV
          })(VV);
        return null !== VV && void 0 !== VV && EV(XV), XV
      })(),
      FV = {
        ...OV,
        ...(() => {
          if ("undefined" === typeof window) return {};
          const VV = {},
            XV = new URLSearchParams(window.location.search);
          for (const {
              param: PV,
              key: tV
            }
            of CV) {
            const pV = UV[tV](XV.get(PV));
            void 0 !== pV && (VV[tV] = pV)
          }
          return VV
        })()
      };
    const KV = () => FV,
      rV = () => {
        var VV, XV;
        const PV = KV().promptFamily;
        return "auto" !== PV ? PV : null !== (VV = null === (XV = ZV.g.getActivePad()) || void 0 === XV ? void 0 : XV.family) && void 0 !== VV ? VV : "xbox"
      },
      WV = VV => {
        const XV = FV;
        OV = {
          ...OV,
          ...VV
        }, EV(OV), FV = {
          ...FV,
          ...VV
        }, (VV => {
          pV.j.mZ(cV.d, FV), TV.some((XV => VV[XV] !== FV[XV])) && pV.j.mZ(cV.c, FV)
        })(XV)
      },
      dV = () => {
        const [VV, XV] = (0, tV.useState)(FV);
        return (0, fV.f)(cV.d, XV), VV
      }
  },
  10371: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => pV
    });
    const tV = new Set(["Alt", "AltGraph", "Meta", "OS", "AudioVolumeUp", "AudioVolumeDown", "AudioVolumeMute", "MediaPlayPause", "MediaPlay", "MediaPause", "MediaStop", "MediaTrackNext", "MediaTrackPrevious", "BrowserBack", "BrowserForward", "BrowserHome", "GoBack", "LaunchApplication1", "LaunchApplication2", "LaunchMail", "PrintScreen", "Unidentified"]),
      pV = VV => tV.has(VV)
  },
  9896: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => TV.b,
      g: () => sV
    });
    var tV = PV(9899),
      pV = PV(9906);
    const fV = .1,
      IV = .3;
    class SV {
      constructor() {
        this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
      }
      observe(VV, XV) {
        const PV = null === this.lastMs ? 0 : Math.min(Math.max(0, XV - this.lastMs), 100);
        this.lastMs = XV;
        const tV = Math.hypot(VV.x, VV.y);
        if (tV >= IV) return this.anchor = null, void(this.returning = !0);
        tV >= fV || (this.returning = !1);
        const pV = this.anchor;
        if (!pV || Math.hypot(VV.x - pV.x, VV.y - pV.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
          x: VV.x,
          y: VV.y
        }, this.steadyMs = 0, void(this.anchorLearned = !1);
        if (this.steadyMs += PV, this.steadyMs < 1e3) return;
        const SV = Math.max(tV, Math.hypot(pV.x, pV.y));
        SV < fV ? this.deadzone = 0 : this.returning && (this.deadzone = SV + .05, this.anchorLearned = !0)
      }
      getDeadzone() {
        return this.deadzone
      }
      apply(VV) {
        return Math.hypot(VV.x, VV.y) < this.deadzone ? {
          x: 0,
          y: 0
        } : VV
      }
    }
    const gV = (VV, XV) => {
        var PV, tV;
        return null !== (PV = VV && (null === (tV = Object.getOwnPropertyDescriptor(VV, XV)) || void 0 === tV ? void 0 : tV.get)) && void 0 !== PV ? PV : null
      },
      jV = VV => {
        const XV = VV.vendorName;
        return "string" === typeof XV ? XV : void 0
      },
      ZV = ((VV, XV) => {
        const PV = gV(VV, "index"),
          tV = gV(VV, "id"),
          pV = gV(VV, "connected"),
          fV = gV(VV, "mapping"),
          IV = gV(VV, "buttons"),
          SV = gV(VV, "axes"),
          ZV = gV(XV, "pressed"),
          cV = gV(XV, "value");
        return PV && tV && pV && fV && IV && SV && ZV && cV ? VV => {
          const XV = IV.call(VV),
            gV = SV.call(VV),
            bV = {
              index: Number(PV.call(VV)),
              id: String(tV.call(VV)),
              connected: !0 === pV.call(VV),
              mapping: String(fV.call(VV)),
              buttons: [],
              axes: [],
              vendorName: jV(VV)
            };
          for (let PV = 0; PV < XV.length; PV++) bV.buttons.push({
            pressed: !0 === ZV.call(XV[PV]),
            value: Number(cV.call(XV[PV]))
          });
          for (let PV = 0; PV < gV.length; PV++) bV.axes.push(Number(gV[PV]));
          return bV
        } : null
      })("undefined" === typeof Gamepad ? null : Gamepad.prototype, "undefined" === typeof GamepadButton ? null : GamepadButton.prototype),
      cV = "undefined" === typeof Navigator ? null : Navigator.prototype.getGamepads;
    var bV = PV(1691),
      kV = PV(1700);
    const LV = VV => ({
      pressed: VV,
      value: VV ? 1 : 0
    });
    var TV = PV(2385);
    const wV = IV,
      nV = VV => {
        const XV = new Array(tV.ab).fill(0);
        for (let PV = 0; PV < tV.ab && PV < VV.buttons.length; PV++) {
          const pV = VV.buttons[PV];
          XV[PV] = pV.pressed && !(0, tV.Q)(PV) ? Math.max(pV.value, tV.D) : pV.value
        }
        return XV
      },
      eV = (VV, XV) => {
        var PV, tV;
        return {
          x: null !== (PV = VV.axes[XV]) && void 0 !== PV ? PV : 0,
          y: null !== (tV = VV.axes[XV + 1]) && void 0 !== tV ? tV : 0
        }
      };
    const sV = new class {
      constructor(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ZV;
        this.readGamepads = VV, this.requireTrustedPads = XV, this.nativeReader = PV, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, this.loggedReadError = !1, this.frameListeners = new Set, this.connectionListeners = new Set, this.anyPadConnected = !1, this.connectedListeners = new Set, this.handleConnectionEvent = VV => {
          VV.isTrusted && this.trustedIndices.add(VV.gamepad.index), this.wake()
        }, this.handleDisconnectionEvent = VV => {
          this.trustedIndices.delete(VV.gamepad.index)
        }, this.rc = VV => {
          if (this.rafId = 0, !this.running) return;
          const XV = 0 === this.lastTimestampMs ? 16 : Math.min(100, VV - this.lastTimestampMs);
          this.lastTimestampMs = VV;
          try {
            this.poll(VV, XV)
          } finally {
            this.anyPadConnected && (this.rafId = requestAnimationFrame(this.rc))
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
      onFrame(VV) {
        return this.frameListeners.add(VV), () => {
          this.frameListeners.delete(VV)
        }
      }
      onActivePadChanged(VV) {
        return this.connectionListeners.add(VV), () => {
          this.connectionListeners.delete(VV)
        }
      }
      getActivePad() {
        return this.activeInfo
      }
      hasConnectedPad() {
        return this.anyPadConnected
      }
      onConnectedPadsChanged(VV) {
        return this.connectedListeners.add(VV), () => {
          this.connectedListeners.delete(VV)
        }
      }
      getActiveGamepad() {
        if (!this.activeInfo) return null;
        const VV = this.readPads()[this.activeInfo.index],
          XV = VV ? this.readPad(VV) : null;
        return XV && XV.id === this.activeInfo.id ? VV : null
      }
      poll(VV, XV) {
        var PV, pV;
        const fV = this.readPads();
        let IV = null,
          gV = !1;
        const jV = [],
          ZV = Math.max(fV.length, this.slots.length);
        for (let sV = 0; sV < ZV; sV++) {
          var cV;
          const XV = sV < fV.length ? fV[sV] : null,
            PV = XV ? this.readPad(XV) : null;
          if (!PV || !PV.connected || !this.isUsable(PV)) {
            this.slots[sV] = null;
            continue
          }
          let pV = this.slots[sV];
          pV && pV.id === PV.id || (pV = {
            id: PV.id,
            Zg: [],
            leftSettled: !1,
            rightSettled: !1,
            leftRest: new SV,
            rightRest: new SV
          }, this.slots[sV] = pV);
          const ZV = eV(PV, 0),
            bV = eV(PV, 2);
          !pV.leftSettled && Math.hypot(ZV.x, ZV.y) < wV && (pV.leftSettled = !0), !pV.rightSettled && Math.hypot(bV.x, bV.y) < wV && (pV.rightSettled = !0), pV.leftRest.observe(ZV, VV), pV.rightRest.observe(bV, VV);
          const kV = nV(PV),
            LV = (0, tV.v)(kV, pV.Zg),
            TV = pV.Zg,
            YV = LV.map(((VV, XV) => VV && !TV[XV]));
          pV.Zg = LV;
          const UV = {
            pad: PV,
            slot: pV,
            values: kV
          };
          sV === (null === (cV = this.activeInfo) || void 0 === cV ? void 0 : cV.index) && PV.id === this.activeInfo.id ? (IV = UV, gV = YV.includes(!0)) : YV.includes(!0) && jV.push({
            polled: UV,
            rose: YV
          })
        }
        const bV = this.slots.some((VV => null !== VV));
        if (bV !== this.anyPadConnected) {
          this.anyPadConnected = bV;
          for (const VV of this.connectedListeners) VV()
        }
        const kV = null !== (PV = null === (pV = IV) || void 0 === pV ? void 0 : pV.slot.Zg) && void 0 !== PV ? PV : [],
          LV = gV ? void 0 : jV.find((VV => {
            let {
              rose: XV
            } = VV;
            return XV.some(((VV, XV) => VV && !kV[XV]))
          }));
        if (LV ? (IV = LV.polled, this.setActive(LV.polled.pad)) : this.activeInfo && !IV && this.setActive(null), !IV || !this.activeInfo) return;
        const TV = ((VV, XV) => {
          let {
            pad: PV,
            slot: pV,
            values: fV
          } = VV;
          const IV = (0, tV.B)(XV);
          return IV.values = fV, pV.leftSettled && (IV.leftStick = pV.leftRest.apply(eV(PV, 0))), pV.rightSettled && (IV.rightStick = pV.rightRest.apply(eV(PV, 2))), IV
        })(IV, VV);
        for (const tV of this.frameListeners) tV(TV, XV, this.activeInfo)
      }
      readPad(VV) {
        const XV = this.readSnapshot(VV);
        return XV && (0, kV.h)(XV) ? (VV => {
          const XV = XV => {
              var PV;
              return null !== (PV = VV.buttons[XV]) && void 0 !== PV ? PV : LV(!1)
            },
            PV = XV => {
              var PV;
              return null !== (PV = VV.axes[XV]) && void 0 !== PV ? PV : 0
            },
            tV = VV.axes.length > 9,
            pV = tV ? (VV => {
              const XV = 0 !== VV;
              return {
                up: XV && (VV >= -1 && VV < -.7 || VV >= .95 && VV <= 1),
                right: XV && VV >= -.75 && VV < -.1,
                down: XV && VV >= -.2 && VV < .45,
                left: XV && VV >= .4 && VV <= 1
              }
            })(PV(9)) : {
              up: PV(5) < -.5,
              down: PV(5) > .5,
              left: PV(4) < -.5,
              right: PV(4) > .5
            };
          return {
            ...VV,
            mapping: "standard",
            buttons: [XV(1), XV(2), XV(0), XV(3), XV(4), XV(5), XV(6), XV(7), XV(8), XV(9), XV(10), XV(11), LV(pV.up), LV(pV.down), LV(pV.left), LV(pV.right), XV(12)],
            axes: [PV(0), PV(1), PV(2), PV(tV ? 5 : 3)]
          }
        })(XV) : XV
      }
      readSnapshot(VV) {
        if (this.nativeReader) try {
          return this.nativeReader(VV)
        } catch {
          if (this.requireTrustedPads) return null
        }
        return this.requireTrustedPads ? null : (VV => {
          const XV = VV;
          return {
            index: XV.index,
            id: XV.id,
            connected: XV.connected,
            mapping: XV.mapping,
            buttons: Array.from(XV.buttons, (VV => ({
              pressed: VV.pressed,
              value: VV.value
            }))),
            axes: Array.from(XV.axes),
            vendorName: jV(VV)
          }
        })(VV)
      }
      isUsable(VV) {
        return !(0, bV.e)(VV.id) && ("standard" !== VV.mapping ? (this.warnedNonStandardIds.has(VV.id) || (this.warnedNonStandardIds.add(VV.id), console.warn(`Controller "${VV.id}" has no standard button mapping, so it is ignored.`)), !1) : !this.requireTrustedPads || this.trustedIndices.has(VV.index))
      }
      setActive(VV) {
        this.activeInfo = VV ? {
          index: VV.index,
          id: VV.id,
          family: (0, pV.c)(VV.id, VV.vendorName)
        } : null;
        for (const XV of this.connectionListeners) XV(this.activeInfo)
      }
      readPads() {
        try {
          return this.readGamepads()
        } catch (VV) {
          return this.loggedReadError || (this.loggedReadError = !0, console.warn("Reading gamepads failed; controller input is unavailable.", VV)), []
        }
      }
      wake() {
        this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.rc))
      }
    }((() => cV ? cV.call(navigator) : []), !0);
    sV.listenForConnections()
  },
  10471: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => fV,
      g: () => IV,
      k: () => SV,
      o: () => pV
    });
    var tV = PV(10477);
    const pV = VV => {
        const XV = [];
        VV.holdingGun && XV.push({
          kind: "reload"
        }), VV.touchscreenActionButton && XV.push({
          kind: "touchButton",
          label: VV.touchscreenActionButton
        });
        for (const fV of null !== (PV = null === (pV = VV.customButtons) || void 0 === pV ? void 0 : pV.filter(tV.f)) && void 0 !== PV ? PV : []) {
          var PV, pV;
          XV.push({
            kind: "customButton",
            id: fV.id,
            icon: fV.icon,
            description: fV.description
          })
        }
        return XV
      },
      fV = VV => VV.length >= 2,
      IV = VV => "specialAction" !== VV.kind,
      SV = (VV, XV) => {
        if (null === VV || null === XV) return VV === XV;
        if (VV.kind !== XV.kind) return !1;
        switch (VV.kind) {
          case "reload":
            return !0;
          case "specialAction":
            return VV.action === XV.action;
          case "customButton":
            return VV.id === XV.id && VV.icon === XV.icon;
          case "touchButton":
            return VV.label === XV.label
        }
      }
  },
  10385: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => tV
    });
    const tV = {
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
  10466: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => ZV,
      d: () => kV,
      h: () => cV,
      k: () => LV
    });
    var tV = PV(70),
      pV = PV(32),
      fV = PV(1728),
      IV = PV(10471),
      SV = PV(10485);
    let gV = null;
    const jV = () => gV,
      ZV = VV => {
        (0, IV.k)(gV, VV) || (gV = VV, pV.j.mZ(SV.d, gV))
      },
      cV = () => {
        const [VV, XV] = (0, tV.useState)(jV);
        return (0, fV.f)(SV.d, XV), VV
      };
    let bV = !1;
    const kV = VV => {
        VV !== bV && (bV = VV, pV.j.mZ(SV.f, VV))
      },
      LV = () => {
        const [VV, XV] = (0, tV.useState)(bV);
        return (0, fV.f)(SV.f, XV), VV
      }
  },
  10497: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => IV,
      g: () => SV
    });
    var tV = PV(32),
      pV = PV(10485);
    let fV = !1;
    const IV = () => fV,
      SV = VV => {
        VV !== fV && (fV = VV, tV.j.mZ(pV.i, fV))
      }
  },
  10488: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => SV,
      e: () => gV
    });
    var tV = PV(32),
      pV = PV(10485);
    let fV = null,
      IV = 0;
    const SV = () => fV,
      gV = VV => {
        null === VV && null === fV || (fV = null === VV ? null : {
          id: ++IV,
          holdMs: VV
        }, tV.j.mZ(pV.k, fV))
      }
  },
  10485: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => fV,
      d: () => tV,
      f: () => pV,
      i: () => SV,
      k: () => gV,
      m: () => jV,
      p: () => IV
    });
    const tV = "controllerActionHintChanged",
      pV = "controllerActionWheelHintChanged",
      fV = "controllerOpenChat",
      IV = "controllerSneakToggledChanged",
      SV = "controllerAttackLatchedChanged",
      gV = "controllerDropStackHoldChanged",
      jV = "controllerPickBlockHintChanged"
  },
  10503: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => IV,
      g: () => SV
    });
    var tV = PV(32),
      pV = PV(10485);
    let fV = !1;
    const IV = () => fV,
      SV = VV => {
        VV !== fV && (fV = VV, tV.j.mZ(pV.m, fV))
      }
  },
  10585: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => IV,
      g: () => SV
    });
    var tV = PV(32),
      pV = PV(10485);
    let fV = !1;
    const IV = () => fV,
      SV = VV => {
        VV !== fV && (fV = VV, tV.j.mZ(pV.p, fV))
      }
  },
  10432: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => tV
    });
    class tV {
      constructor() {
        this.downAtMs = null
      }
      update(VV, XV, PV, tV) {
        if (VV) return this.downAtMs = PV, null;
        if (null === this.downAtMs) return null;
        const pV = PV - this.downAtMs >= tV;
        return XV ? pV ? (this.downAtMs = null, "hold") : null : (this.downAtMs = null, pV ? "hold" : "tap")
      }
      release() {
        this.downAtMs = null
      }
    }
  },
  9966: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => cV,
      f: () => bV,
      g: () => SV,
      i: () => sV,
      j: () => eV
    });
    var tV = PV(42),
      pV = PV(9929),
      fV = PV(9899);
    const IV = (() => {
        try {
          return PV(9970)
        } catch {
          return null
        }
      })(),
      SV = [...fV.eb, "LeftStick", "RightStick"],
      gV = new Map,
      jV = {
        xbox: "xbox",
        playstation: "playstation",
        nintendo: "nintendo",
        steamdeck: "steamdeck",
        generic: "xbox"
      },
      ZV = (new Set(Object.values(jV)), {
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
      cV = (VV, XV) => {
        var PV, tV;
        return null !== (PV = null === (tV = ZV[jV[VV]]) || void 0 === tV ? void 0 : tV[XV]) && void 0 !== PV ? PV : 1
      },
      bV = (VV, XV) => {
        const PV = `./${jV[VV]}/${XV}.svg`;
        let tV = gV.get(PV);
        return void 0 === tV && (tV = IV ? IV(PV) : "", gV.set(PV, tV)), tV
      },
      kV = new Set,
      LV = [],
      TV = VV => {
        if (!kV.has(VV)) {
          kV.add(VV);
          for (const XV of SV) {
            const PV = bV(VV, XV);
            if (PV) {
              const VV = new Image;
              VV.crossOrigin = "anonymous", VV.src = PV, LV.push(VV)
            }
          }
        }
      },
      wV = "controllerGlyphFamily";
    let nV = null;
    const eV = VV => {
        VV !== nV && (nV = VV, tV.l.setItem(wV, VV), TV(VV))
      },
      sV = () => {
        const VV = tV.l.getItem(wV);
        (0, pV.d)(VV) && VV !== nV && (nV = VV, TV(VV))
      }
  },
  10599: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => BV,
      e: () => QV
    });
    var tV = PV(70),
      pV = PV(32),
      fV = PV(1728),
      IV = PV(9911),
      SV = PV(9896),
      gV = PV(9945),
      jV = PV(9924);
    const ZV = {
        x: 0,
        y: 0,
        z: 0
      },
      cV = Math.PI / 180,
      bV = VV => Math.hypot(VV.x, VV.y, VV.z),
      kV = (VV, XV) => ({
        x: VV.x * XV,
        y: VV.y * XV,
        z: VV.z * XV
      }),
      LV = (VV, XV) => ({
        x: VV.x + XV.x,
        y: VV.y + XV.y,
        z: VV.z + XV.z
      }),
      TV = (VV, XV) => ({
        x: VV.x - XV.x,
        y: VV.y - XV.y,
        z: VV.z - XV.z
      }),
      wV = VV => {
        const XV = bV(VV);
        return 0 === XV ? ZV : kV(VV, 1 / XV)
      },
      nV = VV => ({
        min: {
          ...VV
        },
        max: {
          ...VV
        }
      }),
      eV = (VV, XV) => ({
        min: {
          x: Math.min(VV.min.x, XV.x),
          y: Math.min(VV.min.y, XV.y),
          z: Math.min(VV.min.z, XV.z)
        },
        max: {
          x: Math.max(VV.max.x, XV.x),
          y: Math.max(VV.max.y, XV.y),
          z: Math.max(VV.max.z, XV.z)
        }
      }),
      sV = (VV, XV) => VV.max.x - VV.min.x <= XV && VV.max.y - VV.min.y <= XV && VV.max.z - VV.min.z <= XV;
    class YV {
      constructor() {
        this.bias = ZV, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = ZV, this.windowSec = 0
      }
      update(VV) {
        const XV = this.gyroRange ? eV(this.gyroRange, VV.gyro) : nV(VV.gyro),
          PV = VV.accel ? this.accelRange ? eV(this.accelRange, VV.accel) : nV(VV.accel) : null;
        if (!sV(XV, 1) || PV && !sV(PV, .01)) return void this.restartWindow(VV);
        if (this.gyroRange = XV, this.accelRange = PV, this.sum = LV(this.sum, kV(VV.gyro, VV.dtSec)), this.windowSec += VV.dtSec, this.windowSec < 1) return;
        const tV = kV(this.sum, 1 / this.windowSec);
        if (bV(tV) > 5) return;
        const pV = TV(tV, this.bias);
        let fV = 0;
        !this.calibrated || this.windowSec >= 3 ? fV = 1 : bV(pV) <= 1 && (fV = Math.min(1, VV.dtSec / 1)), this.bias = LV(this.bias, kV(pV, fV)), this.calibrated = this.calibrated || fV > 0
      }
      correct(VV) {
        return TV(VV, this.bias)
      }
      getBias() {
        return this.bias
      }
      isCalibrated() {
        return this.calibrated
      }
      reset() {
        this.bias = ZV, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = ZV, this.windowSec = 0
      }
      restartWindow(VV) {
        this.gyroRange = nV(VV.gyro), this.accelRange = VV.accel ? nV(VV.accel) : null, this.sum = ZV, this.windowSec = 0
      }
    }
    class UV {
      constructor() {
        this.down = null
      }
      update(VV, XV, PV) {
        const tV = wV(kV(XV, -1));
        if (!this.down) return this.down = tV, tV;
        const pV = kV(VV, cV * PV),
          fV = this.down,
          IV = {
            x: fV.x - (pV.y * fV.z - pV.z * fV.y),
            y: fV.y - (pV.z * fV.x - pV.x * fV.z),
            z: fV.z - (pV.x * fV.y - pV.y * fV.x)
          },
          SV = 0 === bV(tV) ? 0 : Math.min(1, PV / .25);
        var gV, jV;
        return this.down = wV((jV = SV, LV(gV = IV, kV(TV(tV, gV), jV)))), this.down
      }
      reset() {
        this.down = null
      }
    }
    class CV {
      constructor() {
        this.entries = [], this.windowSec = 0
      }
      apply(VV, XV, PV) {
        const tV = Math.hypot(VV, XV),
          pV = Math.max(0, Math.min(1, (tV - 2) / 2)),
          fV = {
            yaw: VV * (1 - pV),
            pitch: XV * (1 - pV),
            dtSec: PV
          };
        for (this.entries.push(fV), this.windowSec += PV; this.entries.length > 1 && this.windowSec - this.entries[0].dtSec >= .125;) this.windowSec -= this.entries[0].dtSec, this.entries.shift();
        let IV = 0,
          SV = 0;
        for (const jV of this.entries) IV += jV.yaw * jV.dtSec, SV += jV.pitch * jV.dtSec;
        const gV = this.windowSec > 0 ? {
          yaw: IV / this.windowSec,
          pitch: SV / this.windowSec
        } : {
          yaw: fV.yaw,
          pitch: fV.pitch
        };
        return {
          yaw: VV * pV + gV.yaw,
          pitch: XV * pV + gV.pitch
        }
      }
      reset() {
        this.entries = [], this.windowSec = 0
      }
    }
    class lV {
      constructor() {
        this.calibrator = new YV, this.gravity = new UV, this.smoother = new CV
      }
      process(VV, XV, PV) {
        const tV = Math.max(0, Math.min(.05, XV));
        this.calibrator.update({
          ...VV,
          dtSec: tV
        });
        const pV = this.calibrator.correct(VV.gyro);
        let fV = pV.y;
        "player" === PV && VV.accel && (fV = ((VV, XV) => {
          const PV = VV.y * XV.y + VV.z * XV.z;
          return -Math.sign(PV) * Math.min(1.41 * Math.abs(PV), Math.hypot(VV.y, VV.z))
        })(pV, this.gravity.update(pV, VV.accel, tV)));
        const IV = this.smoother.apply(fV, pV.x, tV),
          SV = ((VV, XV) => {
            const PV = Math.hypot(VV, XV);
            if (PV >= 1) return {
              yaw: VV,
              pitch: XV
            };
            const tV = PV / 1;
            return {
              yaw: VV * tV,
              pitch: XV * tV
            }
          })(IV.yaw, IV.pitch);
        return {
          yawDeg: SV.yaw * tV,
          pitchDeg: SV.pitch * tV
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
    const EV = (VV, XV) => {
      var PV, tV, pV;
      const fV = XV * cV,
        IV = null !== (PV = VV.beta) && void 0 !== PV ? PV : 0,
        SV = null !== (tV = VV.gamma) && void 0 !== tV ? tV : 0;
      return {
        x: IV * Math.cos(fV) - SV * Math.sin(fV),
        y: IV * Math.sin(fV) + SV * Math.cos(fV),
        z: null !== (pV = VV.alpha) && void 0 !== pV ? pV : 0
      }
    };
    var OV = PV(10604);
    class FV {
      constructor(VV, XV, PV) {
        this.hid = VV, this.sink = XV, this.onControllersChanged = PV, this.controllers = new Map, this.running = !1, this.openedCount = 0, this.opening = new Set, this.disconnectedWhileOpening = new Set, this.switchPacketCounter = 0, this.onConnect = VV => {
          this.openController(VV.device).catch((VV => {
            console.warn("Could not open motion controller", VV)
          }))
        }, this.onDisconnect = VV => {
          this.opening.has(VV.device) && this.disconnectedWhileOpening.add(VV.device);
          const XV = this.controllers.get(VV.device);
          XV && (this.forget(XV), this.onControllersChanged())
        }
      }
      async start() {
        if (this.running) return;
        this.running = !0, this.hid.addEventListener("connect", this.onConnect), this.hid.addEventListener("disconnect", this.onDisconnect);
        const VV = await this.hid.getDevices();
        for (const XV of VV) await this.openController(XV).catch((VV => {
          console.warn("Could not open motion controller", VV)
        }))
      }
      stop() {
        this.running = !1, this.hid.removeEventListener("connect", this.onConnect), this.hid.removeEventListener("disconnect", this.onDisconnect);
        for (const VV of [...this.controllers.values()]) this.forget(VV);
        this.onControllersChanged()
      }
      async request() {
        const VV = await this.hid.requestDevice({
          filters: OV.l
        });
        let XV = 0;
        for (const PV of VV) await this.openController(PV).catch((VV => {
          console.warn("Could not open motion controller", VV), XV++
        }));
        return XV
      }
      async hasGrantedController() {
        return (await this.hid.getDevices()).some((VV => null !== (0, OV.g)(VV.vendorId, VV.productId)))
      }
      getConnectedKinds() {
        return [...this.controllers.values()].map((VV => VV.kind))
      }
      forget(VV) {
        VV.device.removeEventListener("inputreport", VV.onReport), this.controllers.get(VV.device) === VV && this.controllers.delete(VV.device)
      }
      async openController(VV) {
        const XV = (0, OV.g)(VV.vendorId, VV.productId);
        if (!XV || !this.running || this.controllers.has(VV) || this.opening.has(VV)) return;
        this.opening.add(VV);
        let PV = !1;
        try {
          VV.opened || await VV.open()
        } finally {
          this.opening.delete(VV), PV = this.disconnectedWhileOpening.delete(VV)
        }
        if (PV) return void VV.close().catch((VV => {
          console.debug("Could not close an unplugged motion controller", VV)
        }));
        if (!this.running) return;
        const tV = {
          device: VV,
          kind: XV,
          lastClock: null,
          lastEventMs: null,
          lastReadingMs: -1 / 0,
          openedOrder: this.openedCount++,
          onReport: VV => {
            this.onReport(tV, VV)
          }
        };
        this.controllers.set(VV, tV), VV.addEventListener("inputreport", tV.onReport), this.onControllersChanged();
        try {
          await this.enableMotion(tV)
        } catch (pV) {
          console.warn(`Could not turn on motion for ${XV}`, pV), this.controllers.get(VV) === tV && (this.forget(tV), this.onControllersChanged())
        }
      }
      async enableMotion(VV) {
        let {
          device: XV,
          kind: PV
        } = VV;
        if ((0, OV.h)(PV))
          for (const tV of OV.D[PV]) await XV.receiveFeatureReport(tV).catch((VV => {
            console.debug(`Motion controller feature report ${tV} unavailable`, VV)
          }));
        else
          for (let tV = 0; tV < 2; tV++)
            for (const {
                subcommand: VV,
                args: PV
              }
              of OV.G) await XV.sendReport(OV.J, (0, OV.c)(this.switchPacketCounter++, VV, PV)), await new Promise((VV => {
              setTimeout(VV, 60)
            }))
      }
      onReport(VV, XV) {
        const PV = (0, OV.w)(VV.kind, XV.reportId, XV.data, VV.device.productId);
        if (!PV) return;
        const tV = null === VV.lastEventMs ? 0 : (XV.timeStamp - VV.lastEventMs) / 1e3;
        VV.lastEventMs = XV.timeStamp;
        let pV = PV.dtSec;
        if (null !== pV && tV > 0 && (pV = Math.max(.001, Math.min(.017, tV / PV.readings.length))), null === pV && null !== PV.sensorClock && (0, OV.h)(VV.kind)) {
          const XV = (0, OV.A)(VV.kind, VV.lastClock, PV.sensorClock);
          VV.lastClock = PV.sensorClock, pV = 0 === XV ? null : XV
        }
        if (VV.lastReadingMs = XV.timeStamp, this.isPreferred(VV, XV.timeStamp))
          for (const IV of PV.readings) {
            var fV;
            this.sink(IV, null !== (fV = pV) && void 0 !== fV ? fV : tV, `hid${VV.openedOrder}`)
          }
      }
      isPreferred(VV, XV) {
        const PV = VV => 1e6 * OV.t[VV.kind] + VV.openedOrder;
        for (const tV of this.controllers.values())
          if (tV !== VV && XV - tV.lastReadingMs < 500 && PV(tV) < PV(VV)) return !1;
        return !0
      }
    }
    var KV = PV(112);
    const rV = () => DeviceMotionEvent,
      WV = () => "undefined" !== typeof window && "undefined" !== typeof DeviceMotionEvent && window.isSecureContext && (0, KV.isMobile)(),
      dV = () => {
        var VV;
        const XV = null === (VV = window.screen.orientation) || void 0 === VV ? void 0 : VV.angle;
        return "number" === typeof XV ? XV : "number" === typeof window.orientation ? window.orientation : 0
      };
    class aV {
      constructor(VV, XV) {
        this.sink = VV, this.onStateChanged = XV, this.state = "off", this.lastEventMs = null, this.noSensorTimer = null, this.wanted = !1, this.permissionRequest = null, this.granted = !1, this.onGesture = () => {
          this.requestPermission().catch((VV => {
            console.warn("Could not enable the motion sensor", VV)
          }))
        }, this.onMotion = VV => {
          const XV = VV.rotationRate;
          if (!XV || null === XV.alpha && null === XV.beta && null === XV.gamma) return;
          const PV = null === this.lastEventMs ? 0 : (VV.timeStamp - this.lastEventMs) / 1e3;
          this.lastEventMs = VV.timeStamp, this.clearNoSensorTimer(), this.setState("on"), this.sink({
            gyro: EV(XV, dV()),
            accel: null
          }, PV, "phone")
        }
      }
      getState() {
        return this.state
      }
      start() {
        if (this.wanted = !0, "off" === this.state) return "function" !== typeof rV().requestPermission || this.granted ? void this.listen() : (this.setState("needsPermission"), void this.armGestureRequest())
      }
      requestPermission() {
        return this.permissionRequest || (this.permissionRequest = this.askPermission().finally((() => {
          this.permissionRequest = null
        }))), this.permissionRequest
      }
      async askPermission() {
        const VV = rV().requestPermission;
        if (!this.wanted) return;
        if ("function" !== typeof VV) return void this.listen();
        let XV;
        this.disarmGestureRequest();
        try {
          XV = await VV.call(DeviceMotionEvent)
        } catch (PV) {
          throw this.wanted && "needsPermission" === this.state && this.armGestureRequest(), PV
        }
        this.wanted && ("granted" === XV ? (this.granted = !0, this.listen()) : this.setState("denied"))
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
      setState(VV) {
        this.state !== VV && (this.state = VV, this.onStateChanged())
      }
    }
    const iV = "controllerGyroStatusChanged",
      zV = {
        iG: 0,
        vG: 0
      },
      uV = VV => {
        var XV, PV;
        return "undefined" === typeof document || (null === (XV = null === (PV = document.featurePolicy) || void 0 === PV ? void 0 : PV.allowsFeature(VV)) || void 0 === XV || XV)
      };
    class vV {
      constructor() {
        this.processor = new lV, this.hid = void 0, this.hidBlocked = void 0, this.phone = void 0, this.phoneBlocked = void 0, this.source = null, this.pendingYawDeg = 0, this.pendingPitchDeg = 0, this.lastDrainMs = -1 / 0, this.lastHidReadingMs = -1 / 0, this.running = !1, this.phoneRunning = !1, this.syncWithSettings = VV => {
          const XV = VV.gyroAiming && SV.g.hasConnectedPad();
          var PV, tV;
          XV !== this.phoneRunning && (this.phoneRunning = XV, XV ? null === (PV = this.phone) || void 0 === PV || PV.start() : null === (tV = this.phone) || void 0 === tV || tV.stop());
          if (VV.gyroAiming !== this.running) {
            var pV, fV;
            if (this.running = VV.gyroAiming, this.running) null === (pV = this.hid) || void 0 === pV || pV.start().catch((VV => {
              console.warn("Could not open motion controllers", VV)
            }));
            else null === (fV = this.hid) || void 0 === fV || fV.stop(), this.processor.reset(), this.source = null, this.discardPending();
            this.publishStatus()
          }
        }, this.publishStatus = () => {
          pV.j.mZ(iV, this.getStatus())
        };
        const VV = (() => {
            var VV;
            return "undefined" !== typeof navigator && window.isSecureContext && null !== (VV = navigator.hid) && void 0 !== VV ? VV : null
          })(),
          XV = uV("hid");
        this.hidBlocked = null !== VV && !XV, this.hid = VV && XV ? new FV(VV, ((VV, XV, PV) => {
          this.lastHidReadingMs = performance.now(), this.feed(VV, XV, "player", PV)
        }), this.publishStatus) : null;
        const PV = uV("accelerometer") && uV("gyroscope");
        this.phoneBlocked = WV() && !PV, this.phone = WV() && PV ? new aV(((VV, XV, PV) => {
          performance.now() - this.lastHidReadingMs >= 500 && this.feed(VV, XV, "local", PV)
        }), this.publishStatus) : null, pV.j.subscribe(jV.h, this.syncWithSettings), SV.g.onConnectedPadsChanged((() => {
          this.syncWithSettings((0, jV.j)()), this.publishStatus()
        })), this.syncWithSettings((0, jV.j)())
      }
      isSupported() {
        return null !== this.hid || null !== this.phone
      }
      getStatus() {
        var VV, XV, PV, tV;
        return {
          hidSupported: null !== this.hid,
          hidBlocked: this.hidBlocked,
          phoneSupported: null !== this.phone,
          phoneBlocked: this.phoneBlocked,
          controllers: null !== (VV = null === (XV = this.hid) || void 0 === XV ? void 0 : XV.getConnectedKinds()) && void 0 !== VV ? VV : [],
          phoneMotion: null !== (PV = null === (tV = this.phone) || void 0 === tV ? void 0 : tV.getState()) && void 0 !== PV ? PV : "off",
          padConnected: SV.g.hasConnectedPad()
        }
      }
      async connectController() {
        return this.hid ? this.hid.request() : 0
      }
      async connectControllerIfNoneGranted() {
        this.hid && !await this.hid.hasGrantedController() && await this.hid.request()
      }
      async allowPhoneMotion() {
        var VV;
        await (null === (VV = this.phone) || void 0 === VV ? void 0 : VV.requestPermission())
      }
      drainLookDelta() {
        const VV = performance.now();
        VV - this.lastDrainMs > 500 && this.discardPending(), this.lastDrainMs = VV;
        const XV = {
          yawDeg: this.pendingYawDeg,
          pitchDeg: this.pendingPitchDeg
        };
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0;
        const PV = (0, jV.j)();
        return PV.gyroAiming && (VV => {
          let {
            activation: XV,
            isHeld: PV,
            useButton: tV,
            gyroButton: pV
          } = VV;
          return "always" === XV || PV("aiming" === XV ? tV : pV)
        })({
          activation: PV.gyroActivation,
          isHeld: VV => gV.d.isButtonHeld(VV),
          useButton: (0, IV.k)("use"),
          gyroButton: PV.gyroButton
        }) ? ((VV, XV) => ({
          iG: -VV.yawDeg * XV * cV,
          vG: -VV.pitchDeg * XV * cV
        }))(XV, PV.gyroSensitivity) : zV
      }
      discardPending() {
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0
      }
      injectMotion(VV, XV) {
        this.feed(VV, XV, "local", "injected")
      }
      getCalibration() {
        return this.processor.getCalibration()
      }
      feed(VV, XV, PV, tV) {
        this.source !== tV && (this.processor.reset(), this.source = tV);
        const pV = this.processor.process(VV, XV, PV);
        this.pendingYawDeg += pV.yawDeg, this.pendingPitchDeg += pV.pitchDeg
      }
    }
    let DV = null;
    const BV = () => (DV || (DV = new vV), DV),
      QV = () => {
        const [VV, XV] = (0, tV.useState)((() => BV().getStatus()));
        return (0, fV.f)(iV, XV), (0, tV.useEffect)((() => {
          XV(BV().getStatus())
        }), []), VV
      }
  },
  10604: (VV, XV, PV) => {
    PV.d(XV, {
      A: () => wV,
      D: () => lV,
      G: () => CV,
      J: () => sV,
      c: () => UV,
      g: () => gV,
      h: () => tV,
      l: () => SV,
      p: () => jV,
      t: () => ZV,
      w: () => eV
    });
    const tV = VV => "dualShock4" === VV || "dualSense" === VV,
      pV = 1356,
      fV = 1406,
      IV = [{
        vendorId: pV,
        productId: 1476,
        kind: "dualShock4"
      }, {
        vendorId: pV,
        productId: 2508,
        kind: "dualShock4"
      }, {
        vendorId: pV,
        productId: 2976,
        kind: "dualShock4"
      }, {
        vendorId: pV,
        productId: 3302,
        kind: "dualSense"
      }, {
        vendorId: pV,
        productId: 3570,
        kind: "dualSense"
      }, {
        vendorId: fV,
        productId: 8201,
        kind: "switchPro"
      }, {
        vendorId: fV,
        productId: 8198,
        kind: "joyConLeft"
      }, {
        vendorId: fV,
        productId: 8199,
        kind: "joyConRight"
      }],
      SV = IV.map((VV => {
        let {
          vendorId: XV,
          productId: PV
        } = VV;
        return {
          vendorId: XV,
          productId: PV
        }
      })),
      gV = (VV, XV) => {
        var PV, tV;
        return null !== (PV = null === (tV = IV.find((PV => PV.vendorId === VV && PV.productId === XV))) || void 0 === tV ? void 0 : tV.kind) && void 0 !== PV ? PV : null
      },
      jV = {
        dualShock4: "DualShock 4",
        dualSense: "DualSense",
        switchPro: "Switch Pro Controller",
        joyConLeft: "Joy-Con (L)",
        joyConRight: "Joy-Con (R)"
      },
      ZV = {
        dualSense: 0,
        dualShock4: 0,
        switchPro: 0,
        joyConRight: 1,
        joyConLeft: 2
      },
      cV = 2e3 / 32767,
      bV = 1 / 8192,
      kV = 936 / 13371,
      LV = (VV, XV, PV) => ({
        x: VV.getInt16(XV, !0) * PV,
        y: VV.getInt16(XV + 2, !0) * PV,
        z: VV.getInt16(XV + 4, !0) * PV
      }),
      TV = VV => 0 === VV.x && 0 === VV.y && 0 === VV.z,
      wV = (VV, XV, PV) => null === XV ? null : "dualShock4" === VV ? 16 * (PV - XV & 65535) / 3 / 1e6 : (PV - XV >>> 0) / 3 / 1e6,
      nV = (VV, XV) => "joyConRight" === XV ? {
        x: VV.y,
        y: -VV.z,
        z: -VV.x
      } : {
        x: -VV.y,
        y: VV.z,
        z: -VV.x
      },
      eV = (VV, XV, PV, pV) => tV(VV) ? ((VV, XV, PV, tV) => {
        const pV = ((VV, XV, PV) => "dualShock4" === VV ? 1 === XV && PV >= 63 ? 0 : 17 === XV && PV >= 65 ? 2 : null : 1 === XV && PV >= 62 ? 0 : 49 === XV && PV >= 63 ? 1 : null)(VV, XV, PV.byteLength);
        if (null === pV) return null;
        if (2976 === tV && 1 === XV && 0 !== (4 & PV.getUint8(30))) return null;
        const fV = pV + ("dualShock4" === VV ? 12 : 15),
          IV = LV(PV, fV, cV),
          SV = LV(PV, fV + 6, bV);
        return TV(IV) && TV(SV) ? null : {
          readings: [{
            gyro: IV,
            accel: SV
          }],
          dtSec: null,
          sensorClock: "dualShock4" === VV ? PV.getUint16(pV + 9, !0) : PV.getUint32(pV + 27, !0)
        }
      })(VV, XV, PV, pV) : ((VV, XV, PV) => {
        if (48 !== XV && 49 !== XV || PV.byteLength < 48) return null;
        const tV = [];
        for (let pV = 0; pV < 3; pV++) {
          const XV = LV(PV, 12 + 12 * pV, 244e-6),
            fV = LV(PV, 18 + 12 * pV, kV);
          if (TV(fV) && TV(XV)) return null;
          tV.push({
            gyro: nV(fV, VV),
            accel: nV(XV, VV)
          })
        }
        return {
          readings: tV,
          dtSec: .005,
          sensorClock: null
        }
      })(VV, XV, PV),
      sV = 1,
      YV = [0, 1, 64, 64, 0, 1, 64, 64],
      UV = (VV, XV, PV) => new Uint8Array([15 & VV, ...YV, XV, ...PV]),
      CV = [{
        subcommand: 64,
        args: [1]
      }, {
        subcommand: 3,
        args: [48]
      }],
      lV = {
        dualShock4: [2, 5],
        dualSense: [5]
      }
  },
  9950: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => vV,
      h: () => GV,
      j: () => CV,
      l: () => kV.i,
      p: () => QV,
      q: () => BV,
      u: () => lV,
      v: () => oV,
      y: () => kV.r,
      C: () => kV.x,
      G: () => JV,
      K: () => kV.D,
      L: () => aV
    });
    var tV = PV(70),
      pV = PV(24),
      fV = PV(32),
      IV = PV(1728),
      SV = PV(1458),
      gV = PV(9924),
      jV = PV(9957),
      ZV = PV(9906),
      cV = PV(9896),
      bV = PV(9966),
      kV = PV(1669),
      LV = PV(9899),
      TV = PV(10371),
      wV = PV(5615),
      nV = PV(124);
    class eV {
      constructor(VV) {
        this.deps = VV, this.pads = new Map
      }
      observe(VV, XV, PV) {
        if (!this.deps.touchOnly) return;
        const tV = this.pads.get(XV.id);
        "proven" !== tV && PV ? (this.pads.set(XV.id, "proven"), void 0 !== tV && this.deps.onReleased(XV, VV, VV.timestampMs - tV)) : void 0 === tV && (this.pads.set(XV.id, VV.timestampMs), this.deps.onHeld(XV, VV)), this.deps.setMayHide("proven" === this.pads.get(XV.id))
      }
    }
    const sV = VV => VV.values.flatMap(((VV, XV) => VV >= LV.W ? [String(XV)] : [])).join(",") || "none",
      YV = (VV, XV, tV, pV, fV) => {
        const IV = (0, kV.d)(),
          SV = document.visibilityState,
          gV = document.hasFocus(),
          jV = "Zg" === VV ? "touch HUD pad held" : "touch HUD pad released";
        Promise.all([Promise.resolve().then((() => PV(4548))), Promise.resolve().then((() => PV(1475))), Promise.resolve().then((() => PV(146)))]).then((PV => {
          let [{
            logControllerHudHoldToGtag: ZV
          }, {
            logClientLineFromEveryPage: cV
          }, {
            siteUsed: bV
          }] = PV;
          ZV(VV, XV.family, null === fV ? void 0 : Math.round(fV / 1e3)), cV(jV, UV(XV, tV, pV, fV, IV, SV, gV, bV))
        }), (() => {}))
      },
      UV = (VV, XV, PV, tV, pV, fV, IV, SV) => {
        var gV;
        const jV = {
          pad_id: VV.id.slice(0, 120),
          pad_family: VV.family,
          pad_mapping: null !== (gV = null === PV || void 0 === PV ? void 0 : PV.mapping) && void 0 !== gV ? gV : "unread",
          pad_axes: PV ? String(PV.axes.length) : "unread",
          pad_buttons: PV ? String(PV.buttons.length) : "unread",
          pressed: sV(XV),
          ms_since_touch: null === pV ? "none" : String(Math.round(XV.timestampMs - pV)),
          visibility: fV,
          focused: String(IV),
          site: SV
        };
        return null !== tV && (jV.held_ms = String(Math.round(tV))), jV
      };
    const CV = VV => !VV.repeat && !(0, TV.c)(VV.key),
      lV = "PadHidesCursor";
    let EV = !1;
    const OV = VV => {
        VV !== EV && (EV = VV, document.documentElement.classList.toggle(lV, VV))
      },
      FV = new class {
        constructor() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
        observe(VV) {
          let XV = !1,
            PV = !1;
          VV.values.forEach(((VV, tV) => {
            const pV = VV >= (this.buttonsDown[tV] ? LV._ : LV.W);
            pV && !this.buttonsDown[tV] && (XV = !0, PV = !0), this.buttonsDown[tV] = pV
          }));
          return [VV.leftStick, VV.rightStick].forEach(((VV, tV) => {
            const pV = this.stickAnchors[tV];
            Math.hypot(VV.x, VV.y) < (pV ? LV._ : .3) ? this.stickAnchors[tV] = null : (!pV || Math.hypot(VV.x - pV.x, VV.y - pV.y) >= .3) && (this.stickAnchors[tV] = {
              x: VV.x,
              y: VV.y
            }, XV = !0, PV ||= !pV)
          })), XV && (this.lastActivityMs = VV.timestampMs), this.onlyMovedOn = XV && !PV, XV
        }
        wasOnlyMoveOn() {
          return this.onlyMovedOn
        }
        isHolding(VV) {
          return !(VV - this.lastActivityMs >= 1e3) && (this.buttonsDown.some((VV => VV)) || this.stickAnchors.some((VV => null !== VV)))
        }
        isStickOffRest() {
          return this.stickAnchors.some((VV => null !== VV))
        }
        reset() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
      },
      KV = (rV = () => cV.g.getActiveGamepad(), new eV({
        touchOnly: "touchOnly" === (0, nV.c)(),
        setMayHide: kV.u,
        onHeld: (VV, XV) => {
          YV("Zg", VV, XV, rV(), null)
        },
        onReleased: (VV, XV, PV) => {
          YV("released", VV, XV, rV(), PV)
        }
      }));
    var rV;
    let WV = null,
      dV = !1;
    const aV = () => dV;
    let iV = null,
      zV = !1,
      uV = null;
    const vV = () => uV;
    let DV = !1;
    const BV = (VV, XV) => {
        if (!FV.observe(VV)) return !1;
        if (KV.observe(VV, XV, FV.isStickOffRest()), DV && FV.wasOnlyMoveOn() && !(0, kV.i)()) return !1;
        DV = !1, dV = !1;
        const PV = !(0, kV.i)();
        return PV && (WV = VV, uV = !EV && zV && iV ? {
          ...iV
        } : null), zV = !1, (0, kV.r)("gamepad"), OV(!0), (0, bV.j)((0, gV.k)()), PV
      },
      QV = VV => !(0, kV.i)() || VV === WV,
      oV = () => {
        FV.reset()
      },
      hV = () => {
        const VV = pV.b.get("activeInputDevice"),
          XV = "gamepad" === VV ? cV.g.getActivePad() : null;
        return {
          device: VV,
          inGame: (0, SV.v)(),
          padMovesMouse: null !== XV && (0, ZV.g)(XV.id)
        }
      },
      qV = VV => {
        document.pointerLockElement ? iV = null : (iV ??= {
          x: 0,
          y: 0
        }, iV.x = VV.clientX, iV.y = VV.clientY)
      },
      GV = () => {
        const VV = new wV.c,
          XV = XV => {
            VV.reset(), DV = !1, (0, kV.r)(XV)
          },
          PV = VV => {
            if (VV.isTrusted) {
              if (VV instanceof KeyboardEvent) {
                if ((0, kV.n)(VV), !CV(VV)) return;
                dV = !0
              }
              if (VV instanceof PointerEvent && "touch" === VV.pointerType) return iV = null, void XV("touch");
              VV instanceof PointerEvent && (qV(VV), zV = !0), ("pointerdown" !== VV.type || (VV => {
                let {
                  device: XV,
                  inGame: PV,
                  padMovesMouse: tV
                } = VV;
                return !("gamepad" === XV && tV && PV)
              })(hV())) && XV("keyboardMouse")
            }
          },
          tV = VV => {
            VV.isTrusted && (iV = null, XV("touch"))
          },
          IV = VV => {
            VV.isTrusted && "touch" !== VV.pointerType && !VV.relatedTarget && (iV = null)
          },
          SV = PV => {
            if (!PV.isTrusted || "touch" === PV.pointerType) return;
            qV(PV);
            const tV = PV.movementX || 0,
              fV = PV.movementY || 0;
            if (0 === tV && 0 === fV) return;
            if (zV = !0, OV(!1), "keyboardMouse" === pV.b.get("activeInputDevice")) return;
            const IV = FV.isHolding(PV.timeStamp),
              SV = hV(),
              gV = (VV => {
                let {
                  device: XV,
                  inGame: PV,
                  padMovesMouse: tV,
                  padHolding: pV
                } = VV;
                return ("gamepad" !== XV || !tV) && "keyboardMouse" !== XV && (PV || !pV)
              })({
                ...SV,
                inGame: SV.inGame && (0, jV.f)(),
                padHolding: IV
              });
            gV && VV.add(tV, fV, PV.timeStamp) && (XV("keyboardMouse"), DV = FV.isStickOffRest())
          },
          gV = VV => {
            OV("gamepad" === VV)
          },
          ZV = {
            capture: !0,
            passive: !0
          };
        window.addEventListener("keydown", PV, ZV), window.addEventListener("pointerdown", PV, ZV), window.addEventListener("wheel", PV, ZV), window.addEventListener("touchstart", tV, ZV), window.addEventListener("pointermove", SV, ZV), window.addEventListener("pointerout", IV, ZV);
        const cV = fV.j.subscribe("appManagerUpdated|activeInputDevice", gV);
        return gV(pV.b.get("activeInputDevice")), () => {
          window.removeEventListener("keydown", PV, ZV), window.removeEventListener("pointerdown", PV, ZV), window.removeEventListener("wheel", PV, ZV), window.removeEventListener("touchstart", tV, ZV), window.removeEventListener("pointermove", SV, ZV), window.removeEventListener("pointerout", IV, ZV), iV = null, fV.j.unsubscribe(cV), OV(!1)
        }
      },
      JV = () => {
        const [VV, XV] = (0, tV.useState)(gV.k);
        return (0, IV.f)(gV.d, (() => {
          XV((0, gV.k)())
        })), (0, IV.f)(cV.c, (() => {
          XV((0, gV.k)())
        })), VV
      }
  },
  9929: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => tV,
      d: () => pV
    });
    const tV = ["xbox", "playstation", "nintendo", "steamdeck", "generic"],
      pV = VV => tV.includes(VV)
  },
  10410: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => IV,
      c: () => fV,
      d: () => gV,
      g: () => SV
    });
    var tV = PV(1728),
      pV = PV(1682);
    const fV = "controllerInventoryCursorChanged",
      IV = {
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
      SV = () => {
        var VV, XV;
        return (0, tV.j)(fV, null !== (VV = null === (XV = (0, pV.i)()) || void 0 === XV ? void 0 : XV.getInventoryCursorState()) && void 0 !== VV ? VV : IV)
      },
      gV = () => {
        var VV, XV;
        return null !== (VV = null === (XV = (0, pV.i)()) || void 0 === XV ? void 0 : XV.isPadSteppingSlots()) && void 0 !== VV && VV
      }
  },
  10404: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => bV,
      f: () => SV,
      h: () => gV,
      i: () => IV,
      m: () => fV,
      n: () => ZV,
      r: () => cV
    });
    let tV = null;
    const pV = new Set,
      fV = VV => (tV = VV, () => {
        if (tV === VV) {
          tV = null;
          for (const VV of pV) VV()
        }
      }),
      IV = VV => (pV.add(VV), () => {
        pV.delete(VV)
      }),
      SV = () => tV,
      gV = () => null !== tV;
    let jV = null;
    const ZV = VV => {
        jV = VV
      },
      cV = () => {
        const VV = jV;
        return jV = null, VV
      },
      bV = (VV, XV) => {
        var PV, tV;
        return null !== (PV = null !== (tV = VV.find((VV => VV.element === XV))) && void 0 !== tV ? tV : VV.find((VV => VV.element.contains(XV)))) && void 0 !== PV ? PV : null
      }
  },
  10418: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => fV,
      i: () => IV
    });
    var tV = PV(70);
    const pV = new WeakMap,
      fV = VV => {
        var XV, PV;
        return null !== (XV = null === (PV = pV.get(VV)) || void 0 === PV ? void 0 : PV.current) && void 0 !== XV ? XV : null
      },
      IV = (VV, XV) => {
        const PV = (0, tV.useRef)(XV);
        PV.current = XV;
        const fV = (0, tV.useRef)(null);
        (0, tV.useEffect)((() => {
          const XV = VV.current,
            tV = fV.current;
          XV !== tV && (tV && pV.get(tV) === PV && pV.delete(tV), fV.current = XV, XV && pV.set(XV, PV))
        })), (0, tV.useEffect)((() => () => {
          const VV = fV.current;
          VV && pV.get(VV) === PV && pV.delete(VV), fV.current = null
        }), [])
      }
  },
  10579: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => SV,
      e: () => jV,
      f: () => cV,
      i: () => ZV,
      k: () => gV,
      m: () => kV
    });
    var tV = PV(32),
      pV = PV(2385),
      fV = PV(1682),
      IV = PV(1669);
    const SV = VV => {
        var XV, PV;
        return (0, IV.i)() && null !== (XV = null === (PV = (0, fV.i)()) || void 0 === PV ? void 0 : PV.getGlyphForNoaAction(VV)) && void 0 !== XV ? XV : null
      },
      gV = "controllerGlyph:",
      jV = VV => {
        var XV, PV;
        return null !== (XV = null === (PV = (0, fV.i)()) || void 0 === PV ? void 0 : PV.getPadGlyphIconName(VV)) && void 0 !== XV ? XV : `${gV}xbox/${VV}`
      },
      ZV = VV => VV.startsWith(gV),
      cV = VV => {
        var XV, PV;
        return ZV(VV) && null !== (XV = null === (PV = (0, fV.i)()) || void 0 === PV ? void 0 : PV.getPadGlyphIconUrl(VV)) && void 0 !== XV ? XV : null
      },
      bV = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", IV.c, pV.c, pV.b],
      kV = VV => {
        const XV = bV.map((XV => tV.j.subscribe(XV, VV)));
        return () => {
          for (const VV of XV) tV.j.unsubscribe(VV)
        }
      }
  },
  9957: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => jV,
      f: () => ZV,
      g: () => gV,
      i: () => SV
    });
    var tV = PV(24),
      pV = PV(1949),
      fV = PV(2077);
    const IV = new Map,
      SV = (VV, XV) => (IV.has(VV) && console.warn(`Gameplay blocker "${VV}" registered twice; the newer one replaces it.`), IV.set(VV, XV), () => {
        IV.get(VV) === XV && IV.delete(VV)
      }),
      gV = () => (0, fV.d)(document.activeElement),
      jV = function() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const [XV, PV] of IV)
          if (!VV.includes(XV) && PV()) return XV;
        return null
      },
      ZV = function() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return "inGame" === tV.b.get("gameState") && (!(0, pV.l)() && (!gV() && null === jV(VV)))
      }
  },
  9899: (VV, XV, PV) => {
    PV.d(XV, {
      B: () => fV,
      D: () => cV,
      E: () => sV,
      H: () => WV,
      K: () => YV,
      M: () => nV,
      Q: () => wV,
      U: () => jV,
      W: () => bV,
      _: () => kV,
      ab: () => pV,
      e: () => aV,
      eb: () => tV,
      f: () => rV,
      ib: () => CV,
      j: () => ZV,
      m: () => gV,
      mb: () => KV,
      ob: () => dV,
      q: () => SV,
      qb: () => UV,
      t: () => EV,
      v: () => eV,
      x: () => lV
    });
    const tV = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "View", "Menu", "LS", "RS", "Up", "Down", "Left", "Right", "Home"],
      pV = tV.length,
      fV = function() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return {
          values: new Array(pV).fill(0),
          leftStick: {
            x: 0,
            y: 0
          },
          rightStick: {
            x: 0,
            y: 0
          },
          timestampMs: VV
        }
      },
      IV = Object.fromEntries(tV.map(((VV, XV) => [VV, XV]))),
      SV = VV => IV[VV],
      gV = function(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .95;
        const tV = Math.hypot(VV.x, VV.y);
        if (tV <= XV) return {
          x: 0,
          y: 0
        };
        const pV = Math.min(1, (tV - XV) / Math.max(1e-4, PV - XV));
        return {
          x: VV.x / tV * pV,
          y: VV.y / tV * pV
        }
      },
      jV = ["exponential", "linear", "boost"],
      ZV = (VV, XV) => {
        const PV = Math.hypot(VV.x, VV.y);
        if (0 === PV) return {
          x: 0,
          y: 0
        };
        const tV = ((VV, XV) => {
          const PV = Math.max(0, Math.min(1, VV));
          return "linear" === XV ? PV : PV * PV
        })(PV, XV);
        return {
          x: VV.x / PV * tV,
          y: VV.y / PV * tV
        }
      },
      cV = .5,
      bV = .3,
      kV = .2,
      LV = SV("LT"),
      TV = SV("RT"),
      wV = VV => VV === LV || VV === TV,
      nV = (VV, XV) => {
        const PV = SV(XV);
        return wV(PV) ? VV[PV] > .35 : VV[PV] >= cV
      },
      eV = (VV, XV) => VV.map(((VV, PV) => wV(PV) ? XV[PV] ? VV > .35 : VV >= .55 : VV >= cV)),
      sV = ["Up", "Down", "Left", "Right"],
      YV = VV => sV.includes(VV),
      UV = function(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .5;
        return Math.hypot(VV.x, VV.y) < XV ? null : Math.abs(VV.x) > Math.abs(VV.y) ? VV.x > 0 ? "Right" : "Left" : VV.y > 0 ? "Down" : "Up"
      },
      CV = {
        initialDelayMs: 350,
        intervalMs: 120
      },
      lV = {
        initialDelayMs: 350,
        intervalMs: 150
      },
      EV = ["default", "slow", "off"],
      OV = 800,
      FV = 250,
      KV = (VV, XV) => "off" === XV ? null : "slow" === XV ? {
        initialDelayMs: Math.max(VV.initialDelayMs, OV),
        intervalMs: Math.max(VV.intervalMs, FV)
      } : VV;
    class rV {
      constructor(VV) {
        this.readTiming = VV, this.Zg = !1, this.timing = null, this.nextFireMs = 0
      }
      update(VV, XV) {
        return VV ? this.Zg ? !!(this.timing && XV >= this.nextFireMs) && (this.nextFireMs = XV + this.timing.intervalMs, !0) : (this.Zg = !0, this.timing = this.readTiming(), this.nextFireMs = XV + (null !== (PV = null === (tV = this.timing) || void 0 === tV ? void 0 : tV.initialDelayMs) && void 0 !== PV ? PV : 0), !0) : (this.Zg = !1, !1);
        var PV, tV
      }
      reset() {
        this.Zg = !1
      }
    }
    const WV = {
        initialDelayMs: 350,
        intervalMs: 80
      },
      dV = {
        initialDelayMs: 400,
        intervalMs: 90
      };
    class aV {
      constructor(VV) {
        this.timer = VV, this.direction = null
      }
      update(VV, XV) {
        return VV !== this.direction && (this.timer.reset(), this.direction = VV), this.timer.update(null !== VV, XV) ? VV : null
      }
      reset() {
        this.timer.reset(), this.direction = null
      }
    }
  },
  10425: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => pV,
      e: () => fV
    });
    let tV = -1 / 0;
    const pV = () => {
        tV = performance.now()
      },
      fV = VV => performance.now() - tV < VV
  },
  10380: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => IV,
      g: () => fV
    });
    var tV = PV(9924),
      pV = PV(9899);
    const fV = VV => (0, pV.mb)(VV, (0, tV.j)().buttonRepeat),
      IV = VV => new pV.f((() => fV(VV)))
  },
  9942: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => gV,
      f: () => fV,
      i: () => SV
    });
    var tV = PV(32),
      pV = PV(9924);
    const fV = (VV, XV) => "OpenShop" === VV ? "shop" === XV : "OpenLobbyLeaderboard" !== VV || "leaderboard" === XV;
    let IV = !1;
    const SV = VV => {
        VV !== IV && (IV = VV, tV.j.mZ(pV.d, (0, pV.j)()))
      },
      gV = () => ((VV, XV) => "shop" === VV && XV ? "shop" : "leaderboard")((0, pV.j)().leaderboardButton, IV)
  },
  9937: (VV, XV, PV) => {
    PV.d(XV, {
      $: () => dV,
      A: () => SV,
      B: () => UV,
      E: () => bV,
      H: () => kV,
      K: () => cV,
      M: () => YV,
      N: () => jV,
      Q: () => nV,
      R: () => FV,
      S: () => sV,
      U: () => TV,
      V: () => wV,
      Z: () => LV,
      _: () => eV,
      ab: () => fV,
      b: () => zV,
      cb: () => CV,
      db: () => uV,
      f: () => vV,
      hb: () => EV,
      i: () => KV,
      k: () => IV,
      m: () => OV,
      p: () => lV,
      s: () => aV,
      v: () => iV,
      w: () => ZV,
      z: () => gV
    });
    var tV = PV(9917),
      pV = PV(9899);
    const fV = {
        min: 25,
        max: 500,
        step: 5
      },
      IV = {
        min: 25,
        max: 100,
        step: 5
      },
      SV = {
        min: 0,
        max: .4,
        step: .01
      },
      gV = {
        min: 25,
        max: 300,
        step: 5
      },
      jV = {
        min: .5,
        max: 6,
        step: .1
      },
      ZV = (VV, XV) => {
        if (!Number.isFinite(VV)) return XV.min;
        const PV = XV.min + Math.round((VV - XV.min) / XV.step) * XV.step,
          tV = Math.min(XV.max, Math.max(XV.min, PV));
        return Math.round(1e3 * tV) / 1e3
      },
      cV = VV => `${Math.round(VV)}%`,
      bV = VV => cV(100 * VV),
      kV = VV => `${VV.toFixed(1)}\xd7`,
      LV = [{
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
      TV = [{
        value: "exponential",
        labelKey: "controller:settingsCurveExponential"
      }, {
        value: "linear",
        labelKey: "controller:settingsCurveLinear"
      }, {
        value: "boost",
        labelKey: "controller:settingsCurveBoost"
      }],
      wV = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "focus",
        labelKey: "controller:settingsMenuNavFocus"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      nV = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "slot",
        labelKey: "controller:settingsInventoryNavSlot"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      eV = [{
        value: "wheel",
        labelKey: "controller:settingsQuickChatWheel"
      }, {
        value: "off",
        labelKey: "controller:settingsQuickChatOff"
      }],
      sV = [{
        value: "shop",
        labelKey: "controller:settingsLeaderboardButtonShop"
      }, {
        value: "leaderboard",
        labelKey: "controller:settingsLeaderboardButtonLeaderboard"
      }],
      YV = [{
        value: "always",
        labelKey: "controller:settingsGyroAlways"
      }, {
        value: "aiming",
        labelKey: "controller:settingsGyroWhileAiming"
      }, {
        value: "button",
        labelKey: "controller:settingsGyroWhileButton"
      }],
      UV = [{
        value: "tapHold",
        labelKey: "controller:settingsEmoteButtonTapHold"
      }, {
        value: "wheel",
        labelKey: "controller:settingsEmoteButtonWheel"
      }],
      CV = [{
        value: "toggle",
        labelKey: "controller:settingsSneakToggle"
      }, {
        value: "hold",
        labelKey: "controller:settingsSneakHold"
      }],
      lV = [{
        value: "default",
        labelKey: "controller:settingsButtonRepeatDefault"
      }, {
        value: "slow",
        labelKey: "controller:settingsButtonRepeatSlow"
      }, {
        value: "off",
        labelKey: "controller:settingsButtonRepeatOff"
      }],
      EV = [{
        value: "short",
        labelKey: "controller:settingsTapHoldShort"
      }, {
        value: "medium",
        labelKey: "controller:settingsTapHoldMedium"
      }, {
        value: "long",
        labelKey: "controller:settingsTapHoldLong"
      }],
      OV = [{
        value: "hold",
        labelKey: "controller:settingsAttackHold"
      }, {
        value: "toggle",
        labelKey: "controller:settingsAttackToggle"
      }],
      FV = {
        southpaw: "controller:settingsLayoutSouthpaw",
        triggersSwapped: "controller:settingsLayoutTriggersSwapped"
      },
      KV = {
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
      rV = {
        gameplay: "controller:settingsGroupGameplay",
        menu: "controller:settingsGroupMenus",
        inventory: "controller:settingsGroupInventory",
        keyboard: "controller:settingsGroupKeyboard"
      },
      WV = [{
        kind: "fixed",
        stick: "move",
        labelKey: "controller:settingsActionMove"
      }, {
        kind: "fixed",
        stick: "look",
        labelKey: "controller:settingsActionLook"
      }],
      dV = tV.g.map((VV => {
        let {
          group: XV,
          actions: PV
        } = VV;
        const tV = PV.map((VV => ({
          kind: "action",
          action: VV
        })));
        return {
          titleKey: rV[XV],
          rows: "gameplay" === XV ? [...WV, ...tV] : tV
        }
      })),
      aV = pV.eb.filter((VV => "Home" !== VV)),
      iV = 1e4;
    class zV {
      constructor(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
        this.cancelButton = VV, this.openButton = XV, this.accepts = PV, this.startMs = null, this.ignoredUntilMs = new Map, this.cancelDownAtMs = null
      }
      update(VV, XV) {
        var PV;
        this.updateIgnored(VV, XV);
        const tV = XV - (null !== (PV = this.startMs) && void 0 !== PV ? PV : XV) >= 250;
        for (const pV of aV)
          if (pV !== this.cancelButton && tV && !this.ignoredUntilMs.has(pV) && VV.wasPressed(pV) && this.accepts(pV)) return {
            kind: "bind",
            button: pV
          };
        if (this.ignoredUntilMs.has(this.cancelButton)) return null;
        if (VV.wasPressed(this.cancelButton)) {
          if (!this.accepts(this.cancelButton)) return {
            kind: "cancel"
          };
          this.cancelDownAtMs = XV
        }
        return null === this.cancelDownAtMs ? null : VV.isHeld(this.cancelButton) && XV - this.cancelDownAtMs >= 700 ? (this.cancelDownAtMs = null, {
          kind: "bind",
          button: this.cancelButton
        }) : VV.wasReleased(this.cancelButton) ? (this.cancelDownAtMs = null, {
          kind: "cancel"
        }) : null
      }
      getBindHoldProgress(VV) {
        return null === this.cancelDownAtMs ? 0 : Math.min(1, (VV - this.cancelDownAtMs) / 700)
      }
      updateIgnored(VV, XV) {
        if (null === this.startMs) {
          this.startMs = XV;
          for (const XV of aV) VV.isDown(XV) && this.ignoredUntilMs.set(XV, 1 / 0);
          this.openButton && !this.ignoredUntilMs.has(this.openButton) && this.ignoredUntilMs.set(this.openButton, XV + 250)
        }
        for (const [PV, tV] of this.ignoredUntilMs) {
          const pV = VV.isDown(PV);
          tV === 1 / 0 ? pV || PV !== this.openButton ? pV || this.ignoredUntilMs.delete(PV) : this.ignoredUntilMs.set(PV, XV + 250) : XV >= tV ? this.ignoredUntilMs.delete(PV) : pV && this.ignoredUntilMs.set(PV, 1 / 0)
        }
      }
    }
    const uV = 6e3;
    class vV {
      constructor() {
        this.downAtMs = null, this.pressesAtMs = []
      }
      update(VV, XV) {
        let {
          pressed: PV,
          Zg: tV
        } = VV;
        if (PV) {
          const VV = this.pressesAtMs.at(-1);
          if (this.pressesAtMs = void 0 !== VV && XV - VV < 1500 ? [...this.pressesAtMs, XV] : [XV], this.pressesAtMs.length >= 3) return 1
        }
        return tV ? (this.downAtMs ??= XV, Math.min(1, (XV - this.downAtMs) / 1500)) : (this.downAtMs = null, 0)
      }
    }
  },
  10445: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => fV,
      d: () => pV
    });
    let tV = null;
    const pV = function(VV) {
        const XV = {
          cycle: VV,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return tV = XV, () => {
          tV === XV && (tV = null)
        }
      },
      fV = () => {
        var VV;
        return null !== (VV = tV) && void 0 !== VV && VV.canCycle() ? tV.cycle : null
      }
  },
  6470: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => fV,
      f: () => IV
    });
    var tV = PV(70);
    const pV = new WeakMap,
      fV = VV => {
        var XV;
        const PV = VV.closest("[data-pad-slider]");
        return PV && null !== (XV = pV.get(PV)) && void 0 !== XV ? XV : null
      },
      IV = (VV, XV) => {
        const PV = (0, tV.useRef)(XV);
        PV.current = XV, (0, tV.useEffect)((() => {
          if (VV.current) return ((VV, XV) => (pV.set(VV, XV), () => {
            pV.get(VV) === XV && pV.delete(VV)
          }))(VV.current, {
            adjust: VV => {
              PV.current.adjust(VV)
            },
            setFraction: VV => {
              PV.current.setFraction(VV)
            },
            endDrag: () => {
              PV.current.endDrag()
            }
          })
        }), [VV])
      }
  },
  10568: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => pV,
      f: () => IV,
      g: () => fV,
      h: () => tV,
      j: () => SV,
      k: () => jV,
      n: () => ZV
    });
    const tV = "controllerActionWheelOpen",
      pV = "controllerActionWheelAim",
      fV = "controllerActionWheelCommit",
      IV = "controllerActionWheelClose",
      SV = "controllerActionWheelPick";
    let gV = !1;
    const jV = () => gV,
      ZV = VV => {
        gV = VV
      }
  },
  10560: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => fV,
      f: () => pV
    });
    let tV = 0;
    const pV = () => {
        tV++
      },
      fV = () => tV
  },
  10436: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => gV,
      f: () => pV,
      i: () => IV,
      j: () => fV,
      m: () => tV,
      p: () => jV
    });
    const tV = "controllerQuickChatWheelOpen",
      pV = "controllerQuickChatWheelAim",
      fV = "controllerQuickChatWheelCommit",
      IV = "controllerQuickChatWheelClose";
    let SV = !1;
    const gV = () => SV,
      jV = VV => {
        SV = VV
      }
  },
  10459: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => fV,
      f: () => pV
    });
    var tV = PV(32);
    const pV = "localBlockBroken";

    function fV() {
      return {
        onPlayerChangeBlock(VV, XV, PV, fV, IV, SV) {
          "Air" === SV && tV.j.mZ(pV)
        }
      }
    }
  },
  10451: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => pV
    });
    var tV = PV(1415);

    function pV(VV, XV) {
      var PV, pV;
      try {
        const PV = (0, tV.b)();
        if ("function" === typeof PV) {
          const tV = new PV(VV, XV);
          if (tV.type === VV) return tV
        }
      } catch {}
      const fV = document.createEvent("Event");
      return fV.initEvent(VV, null !== (PV = null === XV || void 0 === XV ? void 0 : XV.bubbles) && void 0 !== PV && PV, null !== (pV = null === XV || void 0 === XV ? void 0 : XV.cancelable) && void 0 !== pV && pV), fV
    }
  },
  10507: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => IV
    });
    var tV = PV(10516),
      pV = PV(674),
      fV = PV(146);

    function IV(VV) {
      var XV, PV;
      if ((0, pV.K)(VV)) return !0;
      const IV = null !== (XV = null === (PV = fV.siteUsedData[fV.siteUsed]) || void 0 === PV ? void 0 : PV.adConfig.showRewardedAds) && void 0 !== XV && XV;
      for (const pV in VV) {
        const XV = VV[pV];
        if (null !== XV && void 0 !== XV && XV.items)
          for (const VV in XV.items)
            if ((0, tV.i)(XV.items[VV], IV)) return !1
      }
      return !0
    }
  },
  10571: () => {},
  9975: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/A.926fb88933484dfbde14.svg"
  },
  9978: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/B.9f5ec099f78f84e44427.svg"
  },
  9987: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  9996: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  10002: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/LB.3a20b15927b55d5d8b60.svg"
  },
  10004: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  10006: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/LT.9fdc5e69011b9d41f50a.svg"
  },
  10011: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  10019: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10025: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Menu.c903a662eb685211e52e.svg"
  },
  10031: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/RB.bba470ddb76ceec5d168.svg"
  },
  10039: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  10044: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/RT.e5a9fbcc3c79550111ca.svg"
  },
  10053: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  10060: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10066: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  10069: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/View.0c9378b5d720a636d50d.svg"
  },
  10078: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/X.c9377519af94e6dce1d7.svg"
  },
  10085: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Y.62d8c17731dd2e172426.svg"
  },
  10088: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/A.958a6de9474f8d0c9caf.svg"
  },
  10093: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/B.d05958bfa88a1162b47a.svg"
  },
  10096: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Down.db68fb3980768eb54671.svg"
  },
  10099: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  10105: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/LB.37a3c5128c958ec2a0c2.svg"
  },
  10109: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/LS.15b0cc5bf3f2fe7bbd8b.svg"
  },
  10113: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/LT.5412ae5222c69f8c833f.svg"
  },
  10116: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Left.4457b2895ce94a5df32e.svg"
  },
  10118: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10127: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Menu.1e8427f8133c9d456c53.svg"
  },
  10136: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/RB.c96c4aa2590209e930c7.svg"
  },
  10138: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/RS.8d70d147cf1ab136e845.svg"
  },
  10144: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/RT.1e4691bb5a7c049693df.svg"
  },
  10150: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Right.a1e101413040c540b879.svg"
  },
  10155: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10160: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Up.7544a65ad4f611a55775.svg"
  },
  10163: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/View.003cae39de89cae0b9d8.svg"
  },
  10167: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/X.d88b6e62dd8fb4bda32a.svg"
  },
  10173: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Y.428d3e70775877892f82.svg"
  },
  10180: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  10185: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  10192: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  10196: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Home.ea8b009cfa9562aa644e.svg"
  },
  10201: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/LB.f283d355d22fc107d6d6.svg"
  },
  10205: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  10211: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/LT.13e66c122e7ee04bb876.svg"
  },
  10220: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  10222: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10226: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Menu.90fc4e918900eb5062a0.svg"
  },
  10234: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/RB.918a7f16dc054d96b6f3.svg"
  },
  10239: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  10244: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/RT.a0523211130959598bed.svg"
  },
  10247: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  10250: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10256: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  10265: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/View.0bc952e292c28c3baac2.svg"
  },
  10268: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  10272: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  },
  10276: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  10279: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  10286: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  10288: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Home.8898f76b20962fe52ab7.svg"
  },
  10297: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/LB.689ba3703ae248f2e4cc.svg"
  },
  10299: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  10307: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/LT.9c2d10d335ab5c590525.svg"
  },
  10310: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  10319: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10321: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Menu.9e485791ea97009871ca.svg"
  },
  10324: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/RB.7ee5ce48dd551f993f80.svg"
  },
  10329: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  10337: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/RT.903ecadc55a9e9e00f07.svg"
  },
  10343: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  10348: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10350: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  10353: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/View.3c5eeb34f0413bde4a65.svg"
  },
  10355: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  10364: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);