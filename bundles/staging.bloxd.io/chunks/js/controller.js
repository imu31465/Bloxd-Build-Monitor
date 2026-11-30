export const id = 34;
export const ids = [34];
export const modules = {
  9632: (CC, DC, lC) => {
    var oC = {
      "./nintendo/A.svg": 9641,
      "./nintendo/B.svg": 9643,
      "./nintendo/Down.svg": 9648,
      "./nintendo/Home.svg": 9651,
      "./nintendo/LB.svg": 9660,
      "./nintendo/LS.svg": 9666,
      "./nintendo/LT.svg": 9671,
      "./nintendo/Left.svg": 9676,
      "./nintendo/LeftStick.svg": 9684,
      "./nintendo/Menu.svg": 9688,
      "./nintendo/RB.svg": 9690,
      "./nintendo/RS.svg": 9693,
      "./nintendo/RT.svg": 9696,
      "./nintendo/Right.svg": 9698,
      "./nintendo/RightStick.svg": 9702,
      "./nintendo/Up.svg": 9707,
      "./nintendo/View.svg": 9710,
      "./nintendo/X.svg": 9719,
      "./nintendo/Y.svg": 9728,
      "./playstation/A.svg": 9730,
      "./playstation/B.svg": 9736,
      "./playstation/Down.svg": 9744,
      "./playstation/Home.svg": 9750,
      "./playstation/LB.svg": 9757,
      "./playstation/LS.svg": 9759,
      "./playstation/LT.svg": 9766,
      "./playstation/Left.svg": 9773,
      "./playstation/LeftStick.svg": 9780,
      "./playstation/Menu.svg": 9788,
      "./playstation/RB.svg": 9793,
      "./playstation/RS.svg": 9797,
      "./playstation/RT.svg": 9804,
      "./playstation/Right.svg": 9808,
      "./playstation/RightStick.svg": 9810,
      "./playstation/Up.svg": 9817,
      "./playstation/View.svg": 9825,
      "./playstation/X.svg": 9827,
      "./playstation/Y.svg": 9831,
      "./steamdeck/A.svg": 9838,
      "./steamdeck/B.svg": 9843,
      "./steamdeck/Down.svg": 9848,
      "./steamdeck/Home.svg": 9850,
      "./steamdeck/LB.svg": 9855,
      "./steamdeck/LS.svg": 9859,
      "./steamdeck/LT.svg": 9864,
      "./steamdeck/Left.svg": 9867,
      "./steamdeck/LeftStick.svg": 9872,
      "./steamdeck/Menu.svg": 9874,
      "./steamdeck/RB.svg": 9876,
      "./steamdeck/RS.svg": 9885,
      "./steamdeck/RT.svg": 9892,
      "./steamdeck/Right.svg": 9901,
      "./steamdeck/RightStick.svg": 9907,
      "./steamdeck/Up.svg": 9910,
      "./steamdeck/View.svg": 9913,
      "./steamdeck/X.svg": 9920,
      "./steamdeck/Y.svg": 9927,
      "./xbox/A.svg": 9934,
      "./xbox/B.svg": 9936,
      "./xbox/Down.svg": 9942,
      "./xbox/Home.svg": 9950,
      "./xbox/LB.svg": 9957,
      "./xbox/LS.svg": 9961,
      "./xbox/LT.svg": 9969,
      "./xbox/Left.svg": 9975,
      "./xbox/LeftStick.svg": 9977,
      "./xbox/Menu.svg": 9983,
      "./xbox/RB.svg": 9985,
      "./xbox/RS.svg": 9993,
      "./xbox/RT.svg": 9995,
      "./xbox/Right.svg": 10004,
      "./xbox/RightStick.svg": 10013,
      "./xbox/Up.svg": 10017,
      "./xbox/View.svg": 10026,
      "./xbox/X.svg": 10030,
      "./xbox/Y.svg": 10039
    };

    function aC(CC) {
      var DC = PC(CC);
      return lC(DC)
    }

    function PC(CC) {
      if (!lC.o(oC, CC)) {
        var DC = new Error("Cannot find module '" + CC + "'");
        throw DC.code = "MODULE_NOT_FOUND", DC
      }
      return oC[CC]
    }
    aC.keys = function() {
      return Object.keys(oC)
    }, aC.resolve = PC, CC.exports = aC, aC.id = 9632
  },
  10181: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => TC,
      g: () => BC,
      j: () => sC
    });
    var oC = lC(81),
      aC = lC(5593),
      PC = lC(1228),
      AC = lC(1692),
      KC = lC(29),
      LC = lC(4903),
      vC = lC(3273),
      bC = lC(1370),
      cC = lC(3766),
      hC = lC(2215),
      kC = lC(2256),
      QC = lC(1312),
      rC = lC(22),
      yC = lC(1885),
      iC = lC(1214),
      XC = lC.n(iC),
      RC = lC(10188),
      EC = lC(10193),
      xC = lC(10196),
      nC = lC(10107),
      wC = lC(10198),
      uC = lC(4536),
      jC = (lC(10203), lC(1431));
    let SC = null;

    function BC() {
      return null !== SC
    }

    function sC() {
      return "pad" === SC
    }

    function ZC() {
      return "inGame" === rC.e.get("gameState") && !(0, yC.p)()
    }

    function UC(CC) {
      return (0, EC.r)(CC, bC.p, EC.f, EC.g, EC.j)
    }
    const TC = (0, oC.memo)((function() {
      const {
        t: CC
      } = (0, QC.E)(), {
        userContext: DC
      } = (0, PC.b)(), [lC, rC] = (0, oC.useState)(null), [iC, BC] = (0, oC.useState)(null), sC = (0, oC.useRef)(null), TC = (0, oC.useCallback)((CC => {
        sC.current = CC, BC(CC)
      }), []), dC = (0, oC.useRef)(0), MC = (0, oC.useRef)(null), IC = (0, oC.useRef)({
        x: 0,
        y: 0
      }), [eC, qC] = (0, oC.useState)(0), tC = (0, oC.useMemo)((() => function(CC) {
        const DC = [];
        for (let oC = 0; oC < bC.p; oC++) {
          var lC;
          DC.push(null !== (lC = CC[oC]) && void 0 !== lC ? lC : null)
        }
        return DC
      }((0, cC.m)(DC.getPlayerCosmetics().emote))), [DC, eC]);
      (0, kC.c)("cosmeticsUpdated", (CC => {
        CC.some((CC => CC.local && "emote" === CC.BD)) && qC((CC => CC + 1))
      }));
      const FC = (0, oC.useRef)(!1),
        JC = (0, oC.useCallback)((function(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          "pad" === CC && (0, xC.g)(), FC.current = DC, IC.current = {
            x: 0,
            y: 0
          }, TC(null), rC(CC)
        }), [TC]),
        OC = (0, oC.useCallback)((() => {
          rC(null), TC(null), IC.current = {
            x: 0,
            y: 0
          }
        }), [TC]),
        VC = (0, oC.useCallback)((CC => {
          if (Date.now() < dC.current) return;
          const DC = (0, vC.i)(CC),
            lC = !!DC.holdUntilMove,
            oC = lC ? 600 : Math.ceil(1e3 * DC.animation.animation_length / vC.c) + 200;
          dC.current = Date.now() + oC, MC.current = CC, hC.gameBridge.send("playEmote", CC), hC.gameBridge.send("applyTemporaryThirdPerson", lC ? {} : {
            durationMs: oC
          })
        }), []);
      (0, AC.h)("requestToggleEmoteWheel", (() => {
        null === lC ? ZC() && JC("click") : OC()
      })), (0, AC.h)("requestEmoteWheelHoldOpen", (() => {
        null === lC && ZC() && JC((0, RC.b)() ? "hold" : "click")
      })), (0, AC.h)("requestEmoteWheelPadOpen", (CC => {
        null !== lC || !ZC() || (0, nC.d)() || (0, wC.o)() || JC("pad", CC)
      })), (0, AC.h)("requestEmoteRepeatLast", (() => {
        if (null !== lC || !ZC() || (0, nC.d)() || (0, wC.o)()) return;
        const CC = MC.current;
        null !== CC && tC.includes(CC) ? VC(CC) : JC("pad", !0)
      }));
      const HC = () => {
        const CC = sC.current,
          DC = null !== CC ? tC[CC] : null;
        null !== DC && "pad" === lC && Date.now() < dC.current || (OC(), null !== DC && VC(DC))
      };
      (0, AC.h)("emoteWheelPadAim", (CC => {
        if ("pad" !== lC) return;
        const DC = (0, EC.B)(CC, bC.p, sC.current);
        TC(null !== DC && null !== tC[DC] ? DC : null)
      })), (0, AC.h)("requestEmoteWheelPadCommit", (CC => {
        "pad" !== lC || CC && FC.current || HC()
      })), (0, AC.h)("appManagerUpdated|activeInputDevice", (CC => {
        null !== lC && "pad" === lC !== ("gamepad" === CC) && OC()
      })), (0, oC.useLayoutEffect)((() => (SC = lC, (0, LC.s)("emoteWheel", "pad" === lC), KC.h.zb(LC.n), () => {
        SC = null, (0, LC.s)("emoteWheel", !1), KC.h.zb(LC.n)
      })), [lC]), (0, AC.h)("requestEmoteWheelHoldRelease", (() => {
        "hold" === lC && HC()
      })), (0, AC.h)("requestEmoteWheelClose", (() => {
        null !== lC && OC()
      })), (0, AC.h)("appManagerUpdated|gameState", (CC => {
        "inGame" !== CC && OC()
      }));
      const WC = () => {
        (0, yC.p)() && OC()
      };
      if ((0, AC.h)("appManagerUpdated|openEverythingMenuName", WC), (0, AC.h)("appManagerUpdated|openInGameMenuName", WC), (0, AC.h)("pointerLockUpdate", (CC => {
          CC || "hold" !== lC || OC()
        })), (0, oC.useEffect)((() => {
          if (null === lC) return;
          const CC = CC => {
            "Escape" === CC.key && (CC.stopImmediatePropagation(), CC.preventDefault(), OC())
          };
          return document.addEventListener("keydown", CC, !0), () => {
            document.removeEventListener("keydown", CC, !0)
          }
        }), [lC, OC]), (0, aC.c)(!0, "click" === lC, "EmoteWheelOverlay"), (0, oC.useEffect)((() => {
          if ("hold" === lC) return hC.gameBridge.send("holdEmoteWheel", !0), () => {
            hC.gameBridge.send("holdEmoteWheel", !1)
          }
        }), [lC]), (0, oC.useEffect)((() => {
          if ("hold" !== lC) return;
          const CC = parseFloat(window.getComputedStyle(document.documentElement).fontSize),
            DC = EC.p * CC,
            oC = EC.o * CC,
            aC = CC => {
              let lC = IC.current.x + CC.movementX,
                aC = IC.current.y + CC.movementY;
              const PC = Math.hypot(lC, aC);
              if (PC > DC) {
                const CC = DC / PC;
                lC *= CC, aC *= CC
              }
              IC.current = {
                x: lC,
                y: aC
              }, TC(function(CC, DC, lC, oC) {
                if (Math.hypot(CC, DC) < lC) return null;
                const aC = (0, EC.u)(CC, DC, bC.p);
                return null === oC[aC] ? null : aC
              }(lC, aC, oC, tC))
            };
          return document.addEventListener("mousemove", aC), () => {
            document.removeEventListener("mousemove", aC)
          }
        }), [lC, tC, TC]), null === lC) return null;
      const mC = "hold" === lC || "pad" === lC,
        fC = null !== iC ? tC[iC] : null,
        GC = null !== fC ? (0, vC.i)(fC).displayName : CC("emotes:pickEmote");
      return (0, jC.jsx)("div", {
        className: XC()("EmoteWheelOverlay", {
          EmoteWheelOverlayPad: "pad" === lC
        }),
        onMouseDown: CC => {
          CC.target === CC.currentTarget && OC()
        },
        children: (0, jC.jsxs)("div", {
          className: "EmoteWheel",
          style: {
            width: 2 * EC.p + "rem",
            height: 2 * EC.p + "rem"
          },
          children: [(0, jC.jsxs)("svg", {
            className: "EmoteWheelSvg",
            viewBox: `0 0 ${EC.l} ${EC.l}`,
            children: [tC.map(((DC, lC) => {
              const oC = null !== DC,
                aC = mC && lC === iC;
              return (0, jC.jsx)("path", {
                d: UC(lC),
                className: XC()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: aC,
                  EmoteWheelWedgeDisabled: !oC
                }),
                onClick: CC => {
                  CC.stopPropagation(), null !== DC && (CC => {
                    OC(), VC(CC)
                  })(DC)
                },
                "aria-label": null !== DC ? (0, vC.i)(DC).displayName : CC("emotes:emptySlot")
              }, lC)
            })), (0, jC.jsx)("circle", {
              className: "EmoteWheelOuterRing",
              cx: EC.f,
              cy: EC.f,
              r: EC.j
            }), (0, jC.jsx)("circle", {
              className: "EmoteWheelInnerRing",
              cx: EC.f,
              cy: EC.f,
              r: EC.g
            }), mC && null !== iC && (0, jC.jsx)("path", {
              className: "EmoteWheelWedgeOutline",
              d: UC(iC)
            })]
          }), tC.map(((CC, DC) => {
            const lC = null !== CC,
              oC = mC && DC === iC,
              aC = (0, EC.x)(DC, bC.p),
              PC = EC.c * Math.cos(aC),
              AC = EC.c * Math.sin(aC);
            return (0, jC.jsx)("div", {
              className: XC()("EmoteWheelSlotIcon", {
                EmoteWheelSlotIconHighlighted: oC,
                EmoteWheelSlotIconDisabled: !lC
              }),
              style: {
                left: `calc(50% + ${PC}rem)`,
                top: `calc(50% + ${AC}rem)`,
                backgroundImage: lC ? `url(${(0,uC.e)("emote",CC)})` : void 0
              },
              "aria-hidden": !0
            }, DC)
          })), (0, jC.jsx)("div", {
            className: "EmoteWheelHint SmallTextBold",
            children: GC
          })]
        })
      })
    }))
  },
  6157: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => QC,
      d: () => EC,
      f: () => rC,
      g: () => RC
    });
    var oC = lC(81),
      aC = lC(6160),
      PC = lC(5380),
      AC = lC(1621),
      KC = lC(4426),
      LC = lC(1214),
      vC = lC.n(LC),
      bC = lC(1607),
      cC = lC(2004),
      hC = lC(6174),
      kC = lC(1431);

    function QC(CC) {
      let {
        label: DC,
        onClick: lC,
        checked: oC,
        circleInfoText: aC,
        className: KC,
        disabled: LC,
        note: bC
      } = CC;
      return (0, kC.jsxs)("div", {
        "aria-disabled": LC || void 0,
        "data-pad-focusable": !0,
        className: vC()("SettingBox CheckboxContainer", {
          [KC]: KC,
          SettingBoxDisabled: LC
        }),
        onClick: () => {
          LC || lC(!oC)
        },
        children: [(0, kC.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, kC.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, kC.jsx)(PC.c, {
              className: "SettingsCheckbox",
              checked: oC,
              disabled: LC,
              onChange: () => {}
            })
          }), (0, kC.jsxs)("div", {
            className: "CheckboxText",
            children: [DC, aC && (0, kC.jsx)("span", {
              onClick: CC => CC.stopPropagation(),
              children: (0, kC.jsx)(AC.d, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: aC
              })
            })]
          })]
        }), bC && (0, kC.jsx)("div", {
          className: "SettingNote",
          children: bC
        })]
      })
    }

    function rC(CC) {
      let {
        name: DC,
        onChange: lC,
        min: aC,
        max: PC,
        step: KC,
        initValue: LC,
        circleInfoText: bC,
        format: cC,
        className: hC,
        padStep: QC,
        disabled: rC = !1,
        selectableMax: yC,
        cappedNote: iC,
        note: RC,
        onChangeComplete: EC,
        labelAction: xC
      } = CC;
      const [nC, wC] = (0, oC.useState)(LC), uC = (0, oC.useRef)(LC);
      (0, oC.useEffect)((() => {
        uC.current = LC, wC(LC)
      }), [LC]);
      const jC = void 0 !== yC && yC < PC,
        SC = jC ? {
          "--slider-selectable": (yC - aC) / (PC - aC)
        } : void 0,
        BC = jC && iC ? iC : RC,
        sC = (0, kC.jsxs)("div", {
          className: "SliderText",
          children: [`${DC}: ${cC?cC(nC):nC}`, bC && (0, kC.jsx)(AC.d, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: bC
          })]
        });
      return (0, kC.jsxs)("div", {
        className: vC()("SettingBox SettingsSliderDiv", {
          [hC]: hC,
          SettingBoxDisabled: rC,
          SliderCapped: jC
        }),
        style: SC,
        children: [void 0 === xC && sC, void 0 !== xC && (0, kC.jsxs)("div", {
          className: "SliderHeader",
          children: [sC, xC]
        }), (0, kC.jsx)("div", {
          className: "SliderDiv",
          children: (0, kC.jsx)(XC, {
            value: nC,
            min: aC,
            max: PC,
            step: KC,
            onChange: CC => {
              if (jC && CC >= yC && nC === yC) return;
              const DC = jC ? Math.min(CC, yC) : CC;
              uC.current = DC, wC(DC), lC(DC)
            },
            onChangeComplete: EC && (() => {
              EC(uC.current)
            }),
            format: cC,
            padStep: QC,
            disabled: rC
          })
        }), BC && (0, kC.jsx)("div", {
          className: "SettingNote",
          children: BC
        })]
      })
    }
    const yC = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function iC(CC) {
      var DC;
      return (null !== (DC = String(CC).split(".")[1]) && void 0 !== DC ? DC : "").length
    }

    function XC(CC) {
      let {
        value: DC,
        min: lC,
        max: PC,
        step: AC,
        onChange: KC,
        orientation: LC,
        reverse: vC,
        setIsChanging: bC,
        tooltip: cC,
        labels: QC,
        handleLabel: rC,
        format: XC,
        onChangeStart: RC,
        onChangeComplete: EC,
        padStep: xC,
        disabled: nC = !1
      } = CC;
      const wC = (0, oC.useRef)(null),
        uC = (0, oC.useRef)(null);
      (0, oC.useLayoutEffect)((() => {
        var CC, DC, lC;
        const oC = null !== (CC = null === (DC = wC.current) || void 0 === DC ? void 0 : DC.querySelector(".rangeslider")) && void 0 !== CC ? CC : null;
        null === oC || void 0 === oC || oC.setAttribute("data-pad-slider", ""), null === oC || void 0 === oC || oC.setAttribute("data-pad-focusable", ""), null === oC || void 0 === oC || null === (lC = oC.querySelector(".rangeslider__handle")) || void 0 === lC || lC.setAttribute("data-pad-slider-handle", ""), uC.current = oC
      }), []), (0, oC.useLayoutEffect)((() => {
        var CC, DC;
        nC ? null === (CC = uC.current) || void 0 === CC || CC.setAttribute("aria-disabled", "true") : null === (DC = uC.current) || void 0 === DC || DC.removeAttribute("aria-disabled")
      }), [nC]);
      const jC = Math.max(iC(AC), iC(lC)),
        SC = CC => {
          if (CC >= PC) return PC;
          if (CC <= lC) return lC;
          const DC = Number((Math.round((CC - lC) / AC) * AC + lC).toFixed(jC));
          return Math.min(PC, Math.max(lC, DC))
        },
        BC = (0, oC.useRef)(EC);
      BC.current = EC, (0, oC.useEffect)((() => {
        const CC = wC.current;
        if (!CC) return;
        const DC = CC => {
          var DC;
          yC.has(CC.key) && (null === (DC = BC.current) || void 0 === DC || DC.call(BC))
        };
        return CC.addEventListener("keyup", DC), () => {
          CC.removeEventListener("keyup", DC)
        }
      }), []);
      const sC = (0, oC.useRef)(null),
        ZC = (0, oC.useRef)((() => {}));
      ZC.current = () => {
        null === bC || void 0 === bC || bC(!1), null === EC || void 0 === EC || EC()
      }, (0, oC.useLayoutEffect)((() => {
        const CC = sC.current,
          DC = wC.current;
        let lC = !1;
        const oC = () => {
            CC.state.active && CC.handleEnd()
          },
          aC = CC => {
            lC = Array.from(CC.touches).some((CC => CC.target instanceof Node && DC.contains(CC.target))), "touchcancel" !== CC.type || lC || oC()
          },
          PC = () => {
            lC || document.hasFocus() || oC()
          },
          AC = CC => {
            lC || CC.buttons !== 1 << [0, 2, 1][CC.button] || oC()
          };
        return DC.addEventListener("touchstart", aC, !0), DC.addEventListener("touchend", aC, !0), DC.addEventListener("touchcancel", aC, !0), window.addEventListener("blur", PC), document.addEventListener("mousedown", AC, !0), () => {
          DC.removeEventListener("touchstart", aC, !0), DC.removeEventListener("touchend", aC, !0), DC.removeEventListener("touchcancel", aC, !0), window.removeEventListener("blur", PC), document.removeEventListener("mousedown", AC, !0), document.removeEventListener("mousemove", CC.handleDrag), document.removeEventListener("mouseup", CC.handleEnd), CC.state.active && ZC.current()
        }
      }), []);
      const UC = (0, oC.useRef)(!1);
      return (0, hC.g)(uC, {
        adjust: CC => {
          if (nC) return;
          const oC = null !== xC && void 0 !== xC ? xC : Math.max(AC, Math.round((PC - lC) / 20 / AC) * AC),
            aC = SC(DC + CC * oC * (vC ? -1 : 1));
          aC !== DC && (null === RC || void 0 === RC || RC(), KC(aC), null === EC || void 0 === EC || EC())
        },
        setFraction: CC => {
          if (nC) return;
          const oC = SC(lC + (vC ? 1 - CC : CC) * (PC - lC));
          oC !== DC && (UC.current || (UC.current = !0, null === RC || void 0 === RC || RC()), KC(oC))
        },
        endDrag: () => {
          UC.current && (UC.current = !1, null === EC || void 0 === EC || EC())
        }
      }), (0, kC.jsx)("div", {
        ref: wC,
        style: {
          display: "contents"
        },
        children: (0, kC.jsx)(aC.b, {
          ref: sC,
          value: DC,
          min: lC,
          max: PC,
          step: AC,
          onChange: (CC, DC) => {
            if ("keydown" !== DC.type) {
              if ("mousemove" === DC.type && 0 === DC.buttons) return void sC.current.handleEnd();
              if (sC.current.state.limit <= 0) return
            }
            KC(SC(CC))
          },
          orientation: LC,
          reverse: vC,
          tooltip: cC,
          labels: QC,
          handleLabel: rC,
          format: XC,
          onChangeStart: () => {
            null === RC || void 0 === RC || RC(), null === bC || void 0 === bC || bC(!0)
          },
          onChangeComplete: () => {
            ZC.current()
          }
        })
      })
    }
    async function RC() {
      const CC = bC.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await CC.getResult() && (0, cC.reloadBloxd)()
    }

    function EC(CC) {
      let {
        label: DC,
        options: lC,
        value: oC,
        onChange: aC,
        circleInfoText: PC
      } = CC;
      return (0, kC.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, kC.jsxs)("div", {
          className: "SliderText",
          children: [DC, PC && (0, kC.jsx)(AC.d, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: PC
          })]
        }), (0, kC.jsx)(KC.b, {
          ariaLabel: DC,
          options: lC,
          value: oC,
          onChange: aC
        })]
      })
    }
  },
  10135: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => AC,
      e: () => PC
    });
    var oC = lC(2296);
    const aC = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      PC = CC => "string" === typeof CC.icon && "" !== CC.icon && "string" === typeof CC.keycode && aC.test(CC.keycode),
      AC = CC => "Space" === CC ? "_" : oC.i[CC]
  },
  10188: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => aC
    });
    var oC = lC(22);

    function aC() {
      return !oC.e.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  10193: (CC, DC, lC) => {
    lC.d(DC, {
      B: () => kC,
      c: () => PC,
      f: () => KC,
      g: () => vC,
      j: () => LC,
      l: () => AC,
      o: () => aC,
      p: () => oC,
      r: () => QC,
      u: () => cC,
      x: () => bC,
      y: () => hC
    });
    const oC = 14,
      aC = 6,
      PC = (oC + aC) / 2,
      AC = 200,
      KC = AC / 2,
      LC = AC / 2 - 1,
      vC = aC / oC * (AC / 2),
      bC = (CC, DC) => -Math.PI / 2 + 2 * CC * Math.PI / DC,
      cC = (CC, DC, lC) => {
        const oC = 2 * Math.PI / lC;
        return (Math.round((Math.atan2(DC, CC) + Math.PI / 2) / oC) % lC + lC) % lC
      },
      hC = .5,
      kC = (CC, DC, lC) => Math.hypot(CC.x, CC.y) < hC ? lC : cC(CC.x, CC.y, DC),
      QC = (CC, DC, lC, oC, aC) => {
        const PC = Math.PI / DC,
          AC = bC(CC, DC),
          KC = AC - PC,
          LC = AC + PC,
          vC = (CC, DC) => `${lC+CC*Math.cos(DC)} ${lC+CC*Math.sin(DC)}`;
        return [`M ${vC(oC,KC)}`, `L ${vC(aC,KC)}`, `A ${aC} ${aC} 0 0 1 ${vC(aC,LC)}`, `L ${vC(oC,LC)}`, `A ${oC} ${oC} 0 0 0 ${vC(oC,KC)}`, "Z"].join(" ")
      }
  },
  10222: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => AC
    });
    var oC = lC(81),
      aC = lC(10156),
      PC = lC(3564);

    function AC() {
      const CC = (0, PC.h)("shopInfo"),
        [, DC] = (0, oC.useState)((() => (0, aC.c)(CC)));
      return (0, PC.f)("shopInfo", (CC => {
        DC((0, aC.c)(CC))
      })), !(0, aC.c)(CC)
    }
  },
  9585: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => AC,
      f: () => aC,
      g: () => PC,
      h: () => hC,
      i: () => cC,
      m: () => vC,
      q: () => KC,
      r: () => oC,
      u: () => kC,
      x: () => QC
    });
    const oC = ["menuConfirm", "menuBack", "menuTabPrevious", "menuTabNext", "menuPageUp", "menuPageDown", "menuSecondary", "menuToggleCursor"],
      aC = [{
        group: "gameplay",
        actions: ["jump", "sneak", "sneakToggle", "zoom", "sprint", "attack", "use", "hotbarPrevious", "hotbarNext", "inventory", "actionButton", "perspective", "pickBlock", "drop", "emoteWheel", "chat", "pause", "leaderboard"]
      }, {
        group: "menu",
        actions: oC
      }, {
        group: "inventory",
        actions: ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryClose", "inventoryPanelPrevious", "inventoryPanelNext", "inventoryDrop", "inventoryHotbarSwap"]
      }, {
        group: "keyboard",
        actions: ["keyboardType", "keyboardBackspace", "keyboardSpace", "keyboardCaretLeft", "keyboardCaretRight", "keyboardShift", "keyboardSymbols", "keyboardSubmit", "keyboardClose", "keyboardChannel"]
      }],
      PC = {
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
      AC = [
        ["pickBlock", "perspective"],
        ["zoom", "sneakToggle"]
      ],
      KC = CC => {
        var DC;
        return null !== (DC = AC.find((DC => DC.includes(CC)))) && void 0 !== DC ? DC : [CC]
      },
      LC = Object.fromEntries(aC.flatMap((CC => {
        let {
          group: DC,
          actions: lC
        } = CC;
        return lC.map((CC => [CC, DC]))
      }))),
      vC = CC => LC[CC],
      bC = {
        pause: ["menu"],
        leaderboard: ["menu"],
        inventory: ["menu"],
        menuPageUp: ["inventory"],
        menuPageDown: ["inventory"]
      },
      cC = CC => {
        var DC;
        return [vC(CC), ...null !== (DC = bC[CC]) && void 0 !== DC ? DC : []]
      },
      hC = new Set(["menu", "inventory", "keyboard"]),
      kC = {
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
      QC = new Set(["forward", "backward", "left", "right"])
  },
  9583: (CC, DC, lC) => {
    lC.d(DC, {
      C: () => uC,
      G: () => RC,
      I: () => SC,
      M: () => bC,
      P: () => jC,
      S: () => ZC,
      e: () => XC,
      g: () => xC,
      i: () => hC,
      k: () => kC,
      o: () => TC,
      q: () => sC,
      u: () => BC,
      y: () => EC,
      z: () => UC
    });
    var oC = lC(9585),
      aC = lC(9589),
      PC = lC(9572),
      AC = lC(9608);
    const KC = CC => {
        var DC, lC;
        return null !== (DC = null === (lC = oC.c.find((DC => {
          let [lC] = DC;
          return lC === CC
        }))) || void 0 === lC ? void 0 : lC[1]) && void 0 !== DC ? DC : CC
      },
      LC = (CC, DC) => {
        var lC;
        const aC = KC(DC);
        return null !== (lC = CC[aC]) && void 0 !== lC ? lC : oC.g[aC]
      },
      vC = new Map([
        ["menuConfirm", "menuBack"],
        ["inventoryPrimary", "inventoryClose"],
        ["keyboardType", "keyboardClose"]
      ].flatMap((CC => {
        let [DC, lC] = CC;
        return [
          [DC, lC],
          [lC, DC]
        ]
      }))),
      bC = (CC, DC) => null !== CC && void 0 !== CC ? CC : "nintendo" === DC,
      cC = CC => bC((0, aC.k)().swapConfirmBack, (0, aC.n)()) && vC.get(CC) || CC,
      hC = CC => LC((0, aC.k)().bindings, cC(CC)),
      kC = CC => oC.g[KC(cC(CC))],
      QC = Object.keys(oC.g),
      rC = CC => "gameplay" === (0, oC.m)(CC) ? ["gameplay"] : (0, oC.i)(CC),
      yC = (CC, DC) => {
        const lC = rC(DC);
        return rC(CC).some((CC => lC.includes(CC)))
      },
      iC = (CC, DC, lC) => {
        const aC = LC(CC, DC),
          AC = new Set((0, oC.q)(DC)),
          vC = [...AC];
        for (let oC = vC.pop(); oC; oC = vC.pop())
          for (const DC of QC) {
            const PC = LC(CC, DC);
            AC.has(DC) || PC !== lC && PC !== aC || !yC(oC, DC) || (AC.add(DC), vC.push(DC))
          }
        const bC = {
          ...CC
        };
        for (const cC of AC) {
          const DC = LC(CC, cC) === aC ? lC : aC,
            AC = (0, oC.i)(cC).some((CC => oC.h.has(CC)));
          if ((0, PC.I)(DC) && AC) return null;
          bC[KC(cC)] = DC
        }
        for (const PC of Object.keys(bC)) bC[PC] === oC.g[PC] && delete bC[PC];
        return bC
      },
      XC = (CC, DC) => null !== iC((0, aC.k)().bindings, cC(CC), DC),
      RC = (CC, DC) => {
        if (hC(CC) === DC) return !0;
        const lC = iC((0, aC.k)().bindings, cC(CC), DC);
        return !!lC && ((0, aC.q)({
          bindings: lC
        }), !0)
      },
      EC = (CC, DC) => {
        const lC = (0, oC.q)(DC);
        return QC.filter((DC => KC(DC) === DC && !lC.includes(DC) && LC(CC, cC(DC)) !== hC(DC)))
      },
      xC = ["southpaw", "triggersSwapped"],
      nC = {
        southpaw: {
          sprint: "RS",
          sneakToggle: "LS"
        },
        triggersSwapped: {
          attack: "LT",
          use: "RT"
        }
      },
      wC = CC => Object.keys(nC[CC]),
      uC = (CC, DC) => "southpaw" === CC ? DC.swapSticks : wC(CC).every((lC => LC(DC.bindings, lC) === nC[CC][lC])),
      jC = (CC, DC) => {
        const lC = (0, aC.k)();
        let PC = lC.bindings;
        for (const aC of wC(CC)) {
          const lC = DC ? nC[CC][aC] : oC.g[aC];
          if (PC = iC(PC, aC, lC), !PC) return !1
        }
        return (0, aC.q)({
          swapSticks: "southpaw" === CC ? DC : lC.swapSticks,
          bindings: PC
        }), !0
      },
      SC = () => {
        (0, aC.q)({
          swapSticks: !1,
          bindings: {}
        })
      },
      BC = () => (0, aC.k)().swapSticks ? "RightStick" : "LeftStick",
      sC = () => (0, aC.k)().swapSticks ? "LeftStick" : "RightStick",
      ZC = CC => (0, aC.k)().swapSticks && (0, PC.I)(CC),
      UC = CC => ZC(CC) ? BC() : sC(),
      TC = CC => {
        if (oC.x.has(CC)) return BC();
        const DC = oC.u[CC];
        return DC && ("leaderboard" !== DC || (0, AC.h)(CC, (0, AC.e)())) ? hC(DC) : null
      }
  },
  9565: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      ControllerCategory: () => EK,
      ControllerGlyph: () => ua,
      ControllerRoot: () => EA,
      PadLobbyShortcuts: () => qA,
      PadSneakChip: () => BA,
      PadTooltip: () => ZA,
      attachPressToContinue: () => mA,
      getBoundButton: () => bC.i,
      getControllerSettings: () => hC.k,
      getGlyphForNoaAction: () => bC.o,
      getInventoryCursorState: () => nK,
      getMenuShortcutButton: () => Wl,
      getPadGlyphIconName: () => uA,
      getPadGlyphIconUrl: () => jA,
      getPadRepeatTiming: () => rC.f,
      handOverPadFocus: () => uK,
      hasActivePad: () => xK,
      isPadSteppingSlots: () => wK
    });
    const oC = JSON.parse('{"controller":{"inventoryTake":"Take","inventoryTakeHalf":"Take half","inventoryPlace":"Place","inventoryPlaceOne":"Place one","inventoryQuickMove":"Quick move","inventoryToHotbar":"To hotbar","inventoryPutBack":"Put back","inventoryHotbarSwap":"Swap with hotbar","inventorySwapHere":"Swap here","inventoryCancel":"Cancel","inventoryClose":"Close","inventoryDrop":"Drop (hold: stack)","inventorySelect":"Select","inventoryCraft":"Craft (hold to repeat)","inventoryCraftAll":"Craft all","inventoryChooseRecipe":"Choose","inventoryBackToRecipes":"Back to recipes","inventoryType":"Type","inventoryPanels":"Switch panel","inventoryCategory":"Category","inventoryPage":"Page","disconnected":"Controller disconnected","gameplayReload":"Reload","gameplayActionWheelHint":"(hold for more)","gameplaySneaking":"Sneaking","gameplayLoadFailedTitle":"Controller unavailable","gameplayLoadFailedSubtitle":"Reload the page to play with your controller.","gameplayDropStack":"Keep holding to drop the stack","gameplayAttackLatched":"Attacking","gameplayPickBlock":"Pick block","padButtonView":"View","padButtonMenu":"Menu","padButtonHome":"Home","padButtonCreate":"Create","padButtonOptions":"Options","padButtonDpadUp":"D-pad \u2191","padButtonDpadDown":"D-pad \u2193","padButtonDpadLeft":"D-pad \u2190","padButtonDpadRight":"D-pad \u2192","padButtonLeftStick":"L Stick","padButtonRightStick":"R Stick","settingsLook":"Look","settingsLookSensitivityX":"Look sensitivity (horizontal)","settingsLookSensitivityY":"Look sensitivity (vertical)","settingsAimLookSensitivity":"Look sensitivity while aiming (use held)","settingsInvertLookX":"Invert horizontal look","settingsInvertLookY":"Invert vertical look","settingsLookCurve":"Look curve","settingsLookCurveHint":"Steep gives finer aim near the centre, Linear turns at an even rate, and Boost turns faster when you hold the stick all the way.","settingsCurveExponential":"Steep","settingsCurveLinear":"Linear","settingsCurveBoost":"Boost","settingsLookDeadzone":"Look deadzone","settingsGyro":"Gyro aiming","settingsGyroToggle":"Aim by moving the controller","settingsGyroToggleInfo":"Turn and tilt the controller to aim, on top of the right stick.","settingsGyroTogglePhone":"Aim by moving your phone or tablet","settingsGyroToggleInfoPhone":"Turn and tilt your phone or tablet to aim, on top of the right stick.","settingsGyroUnsupported":"Gyro aiming needs Chrome or Edge.","settingsGyroBlocked":"Gyro aiming isn\'t available on this site.","settingsGyroPhoneNeedsController":"Connect a controller to aim by moving your phone or tablet.","settingsGyroSteamHint":"If Steam already turns your gyro into mouse movement, leave this off.","settingsGyroConnect":"Connect motion controller","settingsGyroConnectHint":"Works with DualSense, DualShock 4 and Switch controllers.","settingsGyroConnectNeedsClick":"Click Connect with your mouse: the browser asks before sharing a controller.","settingsGyroOpenFailed":"Another app is using the controller. Close apps such as Steam or DS4Windows, then try again.","settingsGyroConnected":"Aiming with {{name}}.","settingsGyroAllowMotion":"Allow motion sensor","settingsGyroAllowNeedsTap":"Tap Allow motion sensor on your screen to turn it on.","settingsGyroPhoneOn":"Aiming with this device\'s motion sensor.","settingsGyroPhoneWaiting":"Waiting for this device\'s motion sensor\u2026","settingsGyroPhoneNoSensor":"No motion sensor found on this device.","settingsGyroPhoneDenied":"Motion access is blocked. Allow it in your browser settings.","settingsGyroSensitivity":"Gyro sensitivity","settingsGyroActivation":"Gyro turns on","settingsGyroAlways":"Always","settingsGyroWhileAiming":"While aiming","settingsGyroWhileButton":"While holding a button","settingsGyroAimingHint":"Hold {{button}} to aim with motion.","settingsGyroButton":"Gyro button","settingsGyroButtonHint":"While gyro aiming is on, this button only turns the gyro on in game, so pick one you rarely use.","settingsMovement":"Movement","settingsMoveDeadzone":"Move deadzone","settingsAutoSprint":"Sprint at full tilt","settingsAutoSprintInfo":"Push the movement stick all the way to sprint.","settingsSneak":"Sneak","settingsSneakHold":"Hold","settingsSneakToggle":"Toggle","settingsButtons":"Buttons","settingsPromptFamily":"Button prompts","settingsPromptAuto":"Match my controller","settingsPromptXbox":"Xbox","settingsPromptPlayStation":"PlayStation","settingsPromptNintendo":"Nintendo","settingsPromptSteamDeck":"Steam Deck","settingsPromptGeneric":"Generic","settingsHideButtonHints":"Hide button hints","settingsVibration":"Vibration","settingsCursorSpeed":"Virtual cursor speed","settingsCursorMagnetism":"Cursor snaps onto buttons","settingsMenuBackToCategories":"Back returns to the category list first","settingsAccessibility":"Accessibility","settingsSwapConfirmBack":"Swap confirm and back","settingsSwapToast":"Select and Back have swapped buttons.","settingsLayoutRefusedToast":"This layout doesn\'t fit your current buttons. Reset them to use it.","settingsSwapConfirmBackInfo":"Select with the right face button and go back with the bottom one, in menus, the inventory and the on-screen keyboard. On by default for Nintendo controllers.","settingsButtonRepeat":"Button repeat","settingsButtonRepeatHint":"How a held button repeats in menus, sliders, the on-screen keyboard and crafting. Off acts once per press, and holding drop in game drops just one item.","settingsButtonRepeatDefault":"Default","settingsButtonRepeatSlow":"Slow (0.8 s, then 4 a second)","settingsButtonRepeatOff":"Off (once per press)","settingsTapHoldTime":"Tap/hold time","settingsTapHoldTimeHint":"How long to hold the chat, emote or action button to open its wheel, or the view button to change view where a tap picks a block. Dropping a whole stack takes 0.8, 1 or 1.3 s.","settingsTapHoldShort":"Short (0.25 s)","settingsTapHoldMedium":"Medium (0.5 s)","settingsTapHoldLong":"Long (0.8 s)","settingsEmoteButton":"Emote button","settingsEmoteButtonTapHoldHint":"Tap to repeat your last emote, or hold to open the emote wheel.","settingsEmoteButtonWheelHint":"Any press opens the emote wheel, with no hold to time. Pick with the stick, then select.","settingsEmoteButtonTapHold":"Tap repeats, hold opens wheel","settingsEmoteButtonWheel":"Opens the wheel","settingsAttackMode":"Attack / mine","settingsAttackHoldHint":"Hold attack to keep attacking or mining.","settingsAttackToggleHint":"Press attack once to keep attacking or mining, and again to stop.","settingsAttackHold":"Hold","settingsAttackToggle":"Toggle","settingsLargePointer":"Large pointer and focus","settingsLargePointerInfo":"A bigger menu cursor, thicker selection brackets and bigger button hints.","settingsRemap":"Remap buttons","settingsRemapHint":"Select an action, then press a button. If that button is taken, the two swap.","settingsLayoutSouthpaw":"Southpaw (move with the right stick)","settingsLayoutTriggersSwapped":"Triggers swapped (attack with the left trigger)","settingsCapturePrompt":"Press a button","settingsCaptureCancelHint":"Press {{button}} to cancel","settingsCaptureCancelOrBindHint":"Tap {{button}} to cancel, or hold it to choose it","settingsReset":"Reset","settingsSwapNotice":"{{action}} moved to {{button}}","settingsResetAll":"Reset all buttons and sticks","settingsGroupGameplay":"Movement & gameplay","settingsGroupMenus":"Menus","settingsGroupInventory":"Inventory","settingsGroupKeyboard":"On-screen keyboard","settingsActionMove":"Move","settingsActionLook":"Look around","settingsActionJump":"Jump","settingsActionSneak":"Sneak","settingsActionSneakToggle":"Toggle sneak","settingsActionZoom":"Zoom (hold)","settingsActionSprint":"Sprint","settingsActionAttack":"Attack / mine","settingsActionUse":"Use / place","settingsActionHotbarPrevious":"Previous hotbar slot","settingsActionHotbarNext":"Next hotbar slot","settingsActionInventory":"Inventory","settingsActionActionButton":"Game action","settingsActionPerspective":"Change view","settingsActionPickBlock":"Pick block (creative)","settingsActionDrop":"Drop item","settingsActionEmoteWheel":"Emotes","settingsActionChat":"Chat","settingsActionPause":"Pause menu","settingsActionLeaderboard":"Shop / leaderboard","settingsActionMenuConfirm":"Select","settingsActionMenuBack":"Back","settingsActionMenuTabPrevious":"Previous tab","settingsActionMenuTabNext":"Next tab","settingsActionMenuPageUp":"Page up","settingsActionMenuPageDown":"Page down","settingsActionMenuSecondary":"Secondary action","settingsActionMenuToggleCursor":"Switch to virtual cursor","settingsActionInventoryPrimary":"Pick up / place","settingsActionInventorySecondary":"Pick up half / place one","settingsActionInventoryQuickMove":"Quick move","settingsActionInventoryHotbarSwap":"Swap with hotbar slot","settingsActionInventoryClose":"Close","settingsActionInventoryPanelPrevious":"Previous panel","settingsActionInventoryPanelNext":"Next panel","settingsActionInventoryDrop":"Drop item","settingsActionKeyboardType":"Type key","settingsActionKeyboardBackspace":"Backspace","settingsActionKeyboardSpace":"Space","settingsActionKeyboardCaretLeft":"Move cursor left","settingsActionKeyboardCaretRight":"Move cursor right","settingsActionKeyboardShift":"Shift","settingsActionKeyboardSymbols":"Accents and symbols","settingsActionKeyboardSubmit":"Send","settingsActionKeyboardClose":"Close keyboard","settingsActionKeyboardChannel":"Chat channel","settingsAlternatives":"Try alternatives","settingsAlternativesHint":"Try each way of playing and keep the one that feels best.","settingsMenuNavigation":"Menu navigation","settingsMenuNavigationHint":"Steer a cursor with the stick and jump between buttons with the D-pad, or use just one.","settingsNavHybrid":"Cursor and D-pad","settingsMenuNavFocus":"Jump between buttons","settingsVirtualCursor":"Virtual cursor","settingsInventoryNavigation":"Inventory","settingsInventoryNavigationHint":"Steer a cursor with the stick and step slot by slot with the D-pad, or use just one.","settingsInventoryNavSlot":"Slot by slot","settingsQuickChat":"Hold chat button","settingsQuickChatHint":"Hold the chat button to pick a quick phrase. Tapping it still opens chat.","settingsQuickChatWheel":"Quick chat wheel","settingsQuickChatOff":"Off","settingsLeaderboardButton":"Shop / leaderboard button","settingsLeaderboardButtonHint":"Open the shop in one press in games that have one. The lobby leaderboard is still in the pause menu.","settingsLeaderboardButtonShop":"Shop, in games with one","settingsLeaderboardButtonLeaderboard":"Always the leaderboard","settingsTester":"Gamepad tester","settingsTesterNoPad":"Connect a gamepad and press any button to test it.","settingsTesterFamily":"Detected: {{family}}","settingsTesterHint":"Start a test to try every button and stick without moving through the menu.","settingsTesterStart":"Start test","settingsTesterStop":"Stop test","settingsTesterTesting":"Press anything to see it light up. To stop, hold {{button}} or press it three times.","settingsControlsNote":"Playing with a gamepad? Change its buttons and feel in Gamepad settings.","settingsOpenController":"Gamepad settings","keyboardSpace":"Space","keyboardSend":"Send","keyboardDone":"Done","keyboardTargetChat":"Chat","keyboardTargetSign":"Sign","keyboardTargetNameTag":"Name tag","keyboardTargetBook":"Book page","keyboardTargetBookTitle":"Book title","keyboardTargetText":"Text","quickChatPick":"Pick a phrase","actionWheelPick":"Pick an action","wheelReleaseToPick":"Release to pick","wheelClose":"Close","wheelChoose":"Choose","menusSelect":"Select","menusBack":"Back","menusClose":"Close","menusQuickChat":"Quick chat (hold)","menusSkipTutorial":"Skip tutorial","menusTabs":"Tabs","menusRows":"Rows","menusCursorMode":"Cursor","menusFocusMode":"Focus","menusClick":"Click","menusRightClick":"Right-click","menusScroll":"Scroll","menusFriends":"Friends","menusSearch":"Search","menusSettings":"Settings","menusLeaveGameTitle":"Leave the game?","menusLeaveGameLeave":"Leave","menusLeaveGameStay":"Stay","menusNotifications":"Notifications","menusLobby":"Lobby","menusShop":"Shop","menusTasks":"Tasks & leaderboards","menusInvite":"Invite friends","menusAdjust":"Adjust","menusFavourite":"Favourite","screensPressToContinue":"Press {{button}} to continue","screensPressToEnterGame":"Press {{button}} to enter game","screensEnterGame":"Enter game","screensBackToGames":"Back to games","tutorialMine":"Mine","tutorialPlace":"Place / Use","tutorialInventory":"Inventory","tutorialPause":"Pause","menusUseMouse":"Use a mouse or touch here"}}');
    var aC = lC(1312),
      PC = lC(1654),
      AC = lC(9569),
      KC = lC(100),
      LC = lC(22),
      vC = lC(29),
      bC = lC(9583),
      cC = lC(9612),
      hC = lC(9589),
      kC = lC(9621),
      QC = lC(9572),
      rC = lC(10052),
      yC = lC(10057),
      iC = lC(1920);
    const XC = (CC, DC, lC) => Math.max(DC, Math.min(lC, CC)),
      RC = CC => Math.min(CC.width, CC.height) / 720,
      EC = CC => Math.max(.15, CC);
    class xC {
      constructor() {
        this.locked = !1
      }
      lock() {
        this.locked = !0
      }
      update(CC, DC) {
        const lC = Math.hypot(CC.x, CC.y) >= (CC => Math.max(.3, CC))(DC);
        return this.locked ? (this.locked = lC, !1) : lC
      }
    }
    const nC = (CC, DC) => {
        const lC = XC(DC.dtMs, 0, 100),
          oC = lC / 1e3,
          aC = RC(DC.viewport) * (DC.cursorSpeedPercent / 100),
          PC = (0, QC.m)(DC.stick, EC(DC.moveDeadzone)),
          AC = Math.hypot(PC.x, PC.y),
          KC = ((CC, DC, lC) => {
            if (DC < .3) return 0;
            const oC = lC / 350;
            return DC >= .85 ? Math.min(1, CC + oC) : Math.max(0, CC - oC)
          })(CC.speedRamp, AC, lC);
        let LC = CC.x,
          vC = CC.y;
        if (AC > 0) {
          const CC = .45 + .55 * KC,
            lC = DC.context.overInteractive ? .45 : 1,
            bC = 1400 * (CC => {
              const DC = XC(CC, 0, 1);
              return .3 * DC + .7 * DC * DC
            })(AC) * aC * CC * lC;
          LC += PC.x / AC * bC * oC, vC += PC.y / AC * bC * oC
        }
        const bC = Math.hypot(DC.dpad.x, DC.dpad.y);
        if (bC > 0) {
          const CC = 500 * aC;
          LC += DC.dpad.x / bC * CC * oC, vC += DC.dpad.y / bC * CC * oC
        }
        const cC = DC.context.magnetTarget;
        if (cC && AC < .3 && 0 === bC) {
          const CC = ((CC, DC, lC, oC, aC) => {
            const PC = DC.x - CC.x,
              AC = DC.y - CC.y,
              KC = Math.hypot(PC, AC);
            if (0 === KC) return {
              x: 0,
              y: 0
            };
            const LC = Math.min(KC, aC * (1 - oC / .3));
            let vC = PC / KC * LC,
              bC = AC / KC * LC;
            if (oC > 0) {
              const CC = lC.x / oC,
                DC = lC.y / oC,
                aC = vC * CC + bC * DC;
              aC < 0 && (vC -= aC * CC, bC -= aC * DC)
            }
            return {
              x: vC,
              y: bC
            }
          })({
            x: LC,
            y: vC
          }, cC, PC, AC, 120 * RC(DC.viewport) * oC);
          LC += CC.x, vC += CC.y
        }
        return {
          x: XC(LC, 0, Math.max(0, DC.viewport.width - 1)),
          y: XC(vC, 0, Math.max(0, DC.viewport.height - 1)),
          speedRamp: KC
        }
      },
      wC = CC => {
        const DC = (0, QC.m)(CC, .2);
        return 0 !== DC.x || 0 !== DC.y
      },
      uC = (CC, DC) => {
        const lC = (0, QC.m)(CC, .2),
          oC = Math.hypot(lC.x, lC.y);
        if (0 === oC) return {
          x: 0,
          y: 0
        };
        const aC = oC * oC * 1600,
          PC = XC(DC, 0, 100) / 1e3;
        return {
          x: lC.x / oC * aC * PC,
          y: lC.y / oC * aC * PC
        }
      },
      jC = (CC, DC) => "y" === DC ? CC.scrollHeight > CC.clientHeight + 1 : CC.scrollWidth > CC.clientWidth + 1,
      SC = (CC, DC) => {
        if (!jC(CC, DC)) return !1;
        const lC = getComputedStyle(CC),
          oC = "y" === DC ? lC.overflowY : lC.overflowX;
        return "auto" === oC || "scroll" === oC
      },
      BC = (CC, DC, lC) => {
        for (let PC = CC instanceof HTMLElement ? CC : null !== (oC = null === CC || void 0 === CC ? void 0 : CC.parentElement) && void 0 !== oC ? oC : null; PC; PC = PC.parentElement) {
          var oC;
          if (SC(PC, DC)) return PC;
          if (PC === lC) return null
        }
        if (lC) return null;
        const aC = document.scrollingElement;
        return aC instanceof HTMLElement && jC(aC, DC) ? aC : null
      },
      sC = new WeakMap,
      ZC = (CC, DC) => {
        const lC = performance.now(),
          oC = sC.get(CC);
        if (oC && oC.axis === DC && lC - oC.atMs < 500 && (!oC.container || oC.container.isConnected)) return oC.container;
        const aC = UC(CC, DC);
        return sC.set(CC, {
          axis: DC,
          atMs: lC,
          container: aC
        }), aC
      },
      UC = (CC, DC) => {
        let lC = SC(CC, DC) ? CC : null,
          oC = lC ? lC.clientWidth * lC.clientHeight : 0;
        for (const aC of CC.querySelectorAll("*")) {
          const CC = aC.clientWidth * aC.clientHeight;
          CC > oC && SC(aC, DC) && (lC = aC, oC = CC)
        }
        return lC
      },
      TC = (CC, DC, lC) => "y" === DC ? lC < 0 ? CC.scrollTop > 0 : CC.scrollTop + CC.clientHeight < CC.scrollHeight - 1 : lC < 0 ? CC.scrollLeft > 0 : CC.scrollLeft + CC.clientWidth < CC.scrollWidth - 1,
      dC = (CC, DC, lC) => {
        "y" === DC ? CC.scrollBy({
          top: lC,
          behavior: "instant"
        }) : CC.scrollBy({
          left: lC,
          behavior: "instant"
        })
      },
      MC = CC => {
        if (!CC || CC === document.scrollingElement) return new DOMRect(0, 0, window.innerWidth, window.innerHeight);
        const DC = CC.getBoundingClientRect(),
          lC = Math.max(0, DC.left),
          oC = Math.max(0, DC.top);
        return new DOMRect(lC, oC, Math.min(window.innerWidth, DC.right) - lC, Math.min(window.innerHeight, DC.bottom) - oC)
      },
      IC = (CC, DC) => CC.left < DC.right && DC.left < CC.right && CC.top < DC.bottom && DC.top < CC.bottom;
    var eC = lC(81),
      qC = lC(1214),
      tC = lC.n(qC),
      FC = lC(1431);
    let JC = 0,
      OC = !1;
    class VC {
      constructor() {
        this.element = null, this.shownKey = "", this.gap = null
      }
      setElement(CC) {
        this.element = CC, this.shownKey = "", this.gap = null
      }
      show(CC) {
        const DC = this.element;
        if (!DC) return;
        const lC = CC ? this.keepOnScreen(DC, CC) : null,
          oC = lC ? `${lC.left},${lC.top},${lC.width},${lC.height}` : "";
        if (oC === this.shownKey) return;
        const aC = "" === this.shownKey;
        this.shownKey = oC, DC.classList.toggle("Visible", null !== lC), lC && (DC.classList.toggle("Snap", aC), DC.style.width = `${lC.width}px`, DC.style.height = `${lC.height}px`, DC.style.transform = `translate(${lC.left}px, ${lC.top}px)`, aC && (DC.offsetWidth, DC.classList.remove("Snap")))
      }
      hide() {
        this.show(null)
      }
      keepOnScreen(CC, DC) {
        var lC;
        const oC = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!OC){OC=!0;const CC=document.createElement("div");CC.setAttribute("aria-hidden","true"),CC.style.cssText="position: fixed; top: 0; left: 0; width: 1rem; height: 0; visibility: hidden; pointer-events: none",document.body.appendChild(CC),new ResizeObserver((()=>{JC++})).observe(CC)}return String(JC)})()}`;
        (null === (lC = this.gap) || void 0 === lC ? void 0 : lC.key) !== oC && (this.gap = {
          px: parseFloat(getComputedStyle(CC).paddingLeft) || 0,
          key: oC
        });
        const aC = this.gap.px + 2,
          PC = Math.max(DC.left, aC),
          AC = Math.max(DC.top, aC),
          KC = Math.min(DC.left + DC.width, window.innerWidth - aC),
          LC = Math.min(DC.top + DC.height, window.innerHeight - aC);
        return KC <= PC || LC <= AC ? DC : {
          left: PC,
          top: AC,
          width: KC - PC,
          height: LC - AC
        }
      }
    }
    const HC = CC => {
      let {
        placer: DC,
        className: lC
      } = CC;
      const oC = (0, eC.useCallback)((CC => {
        DC.setElement(CC)
      }), [DC]);
      return (0, FC.jsx)("div", {
        ref: oC,
        className: tC()("PadReticle", lC),
        "aria-hidden": !0
      })
    };
    var WC = lC(10064);
    const mC = {
      x: 0,
      y: 0,
      visible: !1,
      pressed: !1
    };
    const fC = new class {
      constructor() {
        this.state = mC, this.listeners = new Set
      }
      get() {
        return this.state
      }
      set(CC) {
        if (DC = this.state, lC = CC, (DC.visible || lC.visible) && (DC.visible !== lC.visible || DC.x !== lC.x || DC.y !== lC.y || DC.pressed !== lC.pressed)) {
          var DC, lC;
          this.state = CC;
          for (const DC of this.listeners) DC(CC)
        }
      }
      hide() {
        this.set(mC)
      }
      subscribe(CC) {
        return this.listeners.add(CC), () => {
          this.listeners.delete(CC)
        }
      }
    };
    var GC = lC(10078);
    const gC = (CC, DC) => {
        let {
          kind: lC,
          holding: oC,
          hasPress: aC,
          hasBack: PC,
          slotHasItem: AC
        } = DC;
        switch (CC) {
          case "primary":
            return "slot" === lC ? "slotPrimary" : "recipe" === lC || "button" === lC ? aC ? "pressPrimary" : "click" : "textField" === lC ? "openKeyboard" : null;
          case "secondary":
            return "slot" === lC ? "slotSecondary" : "button" !== lC && "recipe" !== lC || !aC ? null : "pressSecondary";
          case "quickMove":
            return "slot" === lC && AC ? "slotQuickMove" : null;
          case "hotbarSwap":
            return "slot" === lC && AC && !oC ? "hotbarPick" : null;
          case "openButton":
            return "close";
          case "back":
            return oC ? "cancel" : PC ? "pressBack" : "close"
        }
      },
      zC = CC => {
        const DC = [];
        if (CC.hotbarPicking) return DC.push({
          actions: ["inventoryPrimary", "inventoryHotbarSwap"],
          labelKey: "inventorySwapHere"
        }), DC.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryCancel"
        }), DC;
        if (CC.holding) "slot" === CC.kind ? (DC.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryPlace"
        }), DC.push({
          actions: ["inventorySecondary"],
          labelKey: "inventoryPlaceOne"
        })) : "textField" === CC.kind && DC.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryType"
        }), DC.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryPutBack"
        }), DC.push({
          actions: ["inventoryDrop"],
          labelKey: "inventoryDrop"
        }), CC.openButtonCloses && DC.push({
          actions: ["inventory"],
          labelKey: "inventoryClose"
        });
        else {
          var lC;
          "slot" === CC.kind && CC.slotHasItem ? (DC.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryTake"
          }), DC.push({
            actions: ["inventorySecondary"],
            labelKey: "inventoryTakeHalf"
          }), DC.push({
            actions: ["inventoryQuickMove"],
            labelKey: CC.quickMoveToHotbar ? "inventoryToHotbar" : "inventoryQuickMove"
          }), DC.push({
            actions: ["inventoryHotbarSwap"],
            labelKey: "inventoryHotbarSwap"
          }), DC.push({
            actions: ["inventoryDrop"],
            labelKey: "inventoryDrop"
          })) : "button" !== CC.kind && "recipe" !== CC.kind || !CC.pressHints ? "button" === CC.kind || "recipe" === CC.kind ? DC.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventorySelect"
          }) : "textField" === CC.kind && DC.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryType"
          }) : (CC.pressHints.primary && DC.push({
            actions: ["inventoryPrimary"],
            labelKey: CC.pressHints.primary
          }), CC.pressHints.secondary && DC.push({
            actions: ["inventorySecondary"],
            labelKey: CC.pressHints.secondary
          }));
          const oC = null === (lC = CC.pressHints) || void 0 === lC ? void 0 : lC.back;
          oC && DC.push({
            actions: ["inventoryClose"],
            labelKey: oC
          });
          const aC = [];
          CC.openButtonCloses && aC.push("inventory"), oC || aC.push("inventoryClose"), aC.length > 0 && DC.push({
            actions: aC,
            labelKey: "inventoryClose"
          })
        }
        return DC.push({
          actions: ["inventoryPanelPrevious", "inventoryPanelNext"],
          labelKey: "inventoryPanels"
        }), CC.hasCategories ? DC.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryCategory"
        }) : CC.hasList && DC.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryPage"
        }), DC
      };
    var YC = lC(10080),
      NC = lC(3489);
    class pC {
      constructor(CC) {
        this.probes = CC, this.byContainer = new Map, this.byParent = new Map
      }
      find(CC, DC) {
        const lC = BC(CC, "y", DC);
        if (!lC) return null;
        let oC = this.byContainer.get(lC);
        return oC || (this.probes.push({
          element: lC,
          rect: oD(lC.getBoundingClientRect())
        }), oC = {
          container: lC,
          box: MC(lC),
          group: lD(lC)
        }, this.byContainer.set(lC, oC)), oC
      }
      findForParent(CC, DC) {
        let lC = this.byParent.get(CC);
        return void 0 === lC && (lC = this.find(CC, DC), this.byParent.set(CC, lC)), lC
      }
    }
    const CD = new WeakMap;
    let DD = 0;
    const lD = CC => {
        let DC = CD.get(CC);
        return DC || (DC = "el:" + DD++, CD.set(CC, DC)), DC
      },
      oD = CC => ({
        left: CC.left,
        top: CC.top,
        width: CC.width,
        height: CC.height
      }),
      aD = CC => CC.width > 0 && CC.height > 0,
      PD = (CC, DC) => aD(CC) && CC.left + CC.width > 0 && CC.top + CC.height > 0 && CC.left < DC.width && CC.top < DC.height,
      AD = (CC, DC, lC) => {
        const oC = CC.top + CC.height / 2;
        return PD(CC, DC) && (!lC || oC >= lC.top && oC <= lC.bottom)
      },
      KD = CC => ({
        x: CC.left + CC.width / 2,
        y: CC.top + CC.height / 2
      }),
      LD = (CC, DC, lC) => CC < 0 ? lC >= 0 ? 0 : DC - 1 : ((CC + lC) % DC + DC) % DC,
      vD = CC => "Left" === CC || "Right" === CC,
      bD = (CC, DC, lC) => {
        const oC = vD(lC),
          aC = oC ? CC.top : CC.left,
          PC = oC ? CC.height : CC.width,
          AC = oC ? DC.top : DC.left,
          KC = oC ? DC.height : DC.width,
          LC = Math.max(0, Math.max(AC - (aC + PC), aC - (AC + KC)));
        return PC > 1.5 * KC ? {
          gap: LC,
          offset: Math.max(0, AC - aC) + .1 * Math.max(0, aC - AC)
        } : {
          gap: LC,
          offset: Math.abs(AC + KC / 2 - (aC + PC / 2))
        }
      },
      cD = (CC, DC, lC) => {
        const oC = ((CC, DC, lC) => {
          const oC = KD(CC),
            aC = KD(DC),
            PC = vD(lC) ? Math.min(CC.width, DC.width) / 4 : Math.min(CC.height, DC.height) / 4;
          switch (lC) {
            case "Right":
              return aC.x - oC.x >= PC ? Math.max(0, DC.left - (CC.left + CC.width)) : null;
            case "Left":
              return oC.x - aC.x >= PC ? Math.max(0, CC.left - (DC.left + DC.width)) : null;
            case "Down":
              return aC.y - oC.y >= PC ? Math.max(0, DC.top - (CC.top + CC.height)) : null;
            case "Up":
              return oC.y - aC.y >= PC ? Math.max(0, CC.top - (DC.top + DC.height)) : null
          }
        })(CC, DC, lC);
        if (null === oC) return null;
        const aC = bD(CC, DC, lC);
        return oC + 3 * aC.gap + .5 * aC.offset
      },
      hD = (CC, DC) => DC.visible || null !== DC.scrollGroup && DC.scrollGroup === CC.scrollGroup,
      kD = (CC, DC, lC, oC) => {
        let aC = null,
          PC = 1 / 0;
        for (const AC of DC) {
          if (AC.key === CC.key || !hD(CC, AC) || !oC(AC)) continue;
          const DC = cD(CC.rect, AC.rect, lC);
          null !== DC && DC < PC && (aC = AC, PC = DC)
        }
        return aC
      },
      QD = (CC, DC, lC) => {
        const oC = kD(CC, DC, lC, (() => !0));
        if (!oC || vD(lC) || null === CC.scrollGroup || oC.scrollGroup === CC.scrollGroup) return oC;
        const aC = kD(CC, DC, lC, (DC => 0 === bD(CC.rect, DC.rect, lC).gap));
        return null !== aC && void 0 !== aC ? aC : oC
      },
      rD = (CC, DC, lC) => {
        let oC = null,
          aC = 1 / 0;
        for (const PC of DC) {
          if (!PC.visible || lC && !lC(PC)) continue;
          const DC = KD(PC.rect),
            AC = Math.hypot(DC.x - CC.x, DC.y - CC.y);
          AC < aC && (oC = PC, aC = AC)
        }
        return oC
      },
      yD = CC => {
        const {
          rect: DC,
          clip: lC
        } = CC;
        if (!lC) return DC;
        const oC = Math.max(DC.left, lC.left),
          aC = Math.max(DC.top, lC.top);
        return {
          left: oC,
          top: aC,
          width: Math.min(DC.left + DC.width, lC.left + lC.width) - oC,
          height: Math.min(DC.top + DC.height, lC.top + lC.height) - aC
        }
      },
      iD = (CC, DC) => DC.x >= CC.left && DC.x < CC.left + CC.width && DC.y >= CC.top && DC.y < CC.top + CC.height,
      XD = (CC, DC) => {
        let lC = null,
          oC = 1 / 0;
        for (const aC of DC) {
          const DC = yD(aC);
          (aC.visible || aC.clip) && iD(DC, CC) && (DC.width * DC.height < oC && (lC = aC, oC = DC.width * DC.height))
        }
        return lC
      },
      RD = CC => {
        let DC = null;
        for (const lC of CC) {
          if (!lC.visible) continue;
          if (!DC) {
            DC = lC;
            continue
          }
          const CC = Math.min(DC.rect.height, lC.rect.height) / 2,
            oC = lC.rect.top - DC.rect.top;
          (oC < -CC || Math.abs(oC) <= CC && lC.rect.left < DC.rect.left) && (DC = lC)
        }
        return DC
      },
      ED = (CC, DC, lC, oC, aC) => {
        const PC = aC % DC,
          AC = Math.floor(aC / DC);
        return {
          left: CC.left + PC * lC,
          top: CC.top + AC * oC,
          width: CC.width,
          height: CC.height
        }
      },
      xD = ".EntireInventoryWrapper .Inventory, .HotBarGameItemsContainer",
      nD = ".LazyLoadedItemWrapper",
      wD = ["[data-inven-idx]", "[data-recipe-key]", "[role=button]", "button", "input:not([type=hidden])", "textarea", ".CreativeCategoryTab", ".CreativeCategoryDropdownButton", ".CreativeCategoryDropdownOption", "[data-craft-ingredient]"].join(","),
      uD = [
        ["hotbar", ".HotBarGameItemsContainer"],
        ["gameButtons", ".ClientGameInventoryButtons"],
        ["categories", ".CreativeCategoryRail"],
        ["recipe", ".CraftableInfo"],
        ["armour", ".ArmourItemSlots"],
        ["main", ".InvenBodyRight"],
        ["left", ".InvenLeftSide"]
      ],
      jD = ["gameButtons", "categories", "left", "recipe", "armour", "main", "hotbar"],
      SD = CC => CC.hasAttribute("data-inven-idx") ? "slot" : CC.hasAttribute("data-recipe-key") ? "recipe" : CC.hasAttribute("data-craft-ingredient") || (0, NC.t)(CC) ? "info" : (0, WC.P)(CC) ? "textField" : "button",
      BD = (CC, DC) => "slot" === DC ? Number(CC.getAttribute("data-inven-idx")) : null,
      sD = CC => CC.matches(nD) ? CC.querySelector(wD) : CC,
      ZD = CC => {
        var DC, lC;
        return {
          element: CC,
          recipe: null !== (DC = CC && (null === (lC = sD(CC)) || void 0 === lC ? void 0 : lC.getAttribute("data-recipe-key"))) && void 0 !== DC ? DC : null
        }
      },
      UD = CC => {
        const DC = sD(CC);
        if (!DC) return {
          kind: "pending",
          idx: null
        };
        const lC = SD(DC);
        return {
          kind: lC,
          idx: BD(DC, lC)
        }
      },
      TD = CC => {
        const DC = [];
        for (const [lC, oC] of uD) {
          CC.matches(oC) && DC.push([lC, CC]);
          for (const aC of CC.querySelectorAll(oC)) DC.push([lC, aC])
        }
        return DC
      },
      dD = (CC, DC) => {
        for (const [lC, oC] of CC)
          if (oC.contains(DC)) return lC;
        return "other"
      },
      MD = (CC, DC, lC, oC, aC, PC, AC, KC) => {
        var LC;
        const vC = CC.children,
          bC = oD(vC[0].getBoundingClientRect()),
          cC = [{
            element: vC[0],
            rect: bC
          }];
        if (PC.push(cC[0]), 0 === bC.width || 0 === bC.height) return;
        let hC = 1;
        for (; hC < vC.length && Math.abs(vC[hC].getBoundingClientRect().top - bC.top) < 1;) hC++;
        const kC = CC => {
            const DC = {
              element: vC[CC],
              rect: oD(vC[CC].getBoundingClientRect())
            };
            return PC.push(DC), cC.push(DC), DC.rect
          },
          QC = hC > 1 ? kC(1).left - bC.left : bC.width,
          rC = vC.length > hC ? kC(hC).top - bC.top : bC.height,
          yC = AC.find(CC, DC);
        let iC = null;
        if (yC) {
          var XC;
          const {
            container: CC,
            box: DC
          } = yC;
          iC = null !== (XC = KC.get(CC)) && void 0 !== XC ? XC : null, iC || (iC = {
            top: CC.scrollTop,
            left: CC.scrollLeft,
            box: DC,
            viewport: oC,
            targets: [],
            probes: [],
            holdsOthers: !1
          }, KC.set(CC, iC)), iC.probes.push(...cC)
        }
        const RC = aC.length;
        for (let wC = 0; wC < vC.length; wC++) {
          var EC, xC, nC;
          const CC = vC[wC],
            DC = ED(bC, hC, QC, rC, wC),
            PC = CC.firstElementChild ? CC.querySelector(wD) : null,
            AC = PC ? SD(PC) : "pending";
          aC.push({
            key: lD(CC),
            rect: DC,
            panel: lC,
            scrollGroup: null !== (EC = null === yC || void 0 === yC ? void 0 : yC.group) && void 0 !== EC ? EC : null,
            visible: AD(DC, oC, null === yC || void 0 === yC ? void 0 : yC.box),
            clip: null !== (xC = null === yC || void 0 === yC ? void 0 : yC.box) && void 0 !== xC ? xC : null,
            element: CC,
            kind: AC,
            idx: PC ? BD(PC, AC) : null,
            scrollContainer: null !== (nC = null === yC || void 0 === yC ? void 0 : yC.container) && void 0 !== nC ? nC : null
          })
        }
        null === (LC = iC) || void 0 === LC || LC.targets.push(...aC.slice(RC))
      },
      ID = CC => CC instanceof Element && null !== CC.closest(nD),
      eD = CC => null !== CC.scrollContainer && ID(CC.element);
    class qD {
      constructor() {
        this.latched = null, this.presses = 0
      }
      press(CC, DC, lC, oC) {
        this.latched = {
          source: CC,
          focusKey: DC,
          sinceMs: lC,
          hold: {
            id: ++this.presses,
            holdMs: oC
          }
        }
      }
      update(CC, DC, lC) {
        const oC = this.latched;
        return oC ? CC && DC === oC.focusKey ? lC - oC.sinceMs < oC.hold.holdMs ? null : (this.latched = null, oC.source) : (this.latched = null, null) : null
      }
      getHold() {
        var CC, DC;
        return null !== (CC = null === (DC = this.latched) || void 0 === DC ? void 0 : DC.hold) && void 0 !== CC ? CC : null
      }
      reset() {
        this.latched = null
      }
    }
    var tD = lC(10086);
    const FD = {
        kind: "none"
      },
      JD = CC => ({
        x: CC.clientX,
        y: CC.clientY
      }),
      OD = () => 2 * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
    class VD {
      constructor() {
        this.hovered = FD, this.signature = "", this.holding = !1, this.lastPoint = {
          clientX: 0,
          clientY: 0
        }
      }
      sync(CC, DC, lC, oC, aC) {
        const PC = null !== DC ? {
            kind: "slot",
            idx: DC
          } : lC ? {
            kind: "element",
            element: lC
          } : FD,
          AC = `${aC}|${Math.round(oC.clientX)},${Math.round(oC.clientY)}`,
          KC = (LC = this.hovered, vC = PC, "slot" === LC.kind && "slot" === vC.kind ? LC.idx === vC.idx : "element" === LC.kind && "element" === vC.kind ? LC.element === vC.element : LC.kind === vC.kind);
        var LC, vC;
        if (KC && AC === this.signature) return;
        const bC = !KC || aC !== this.holding || "" === this.signature;
        this.signature = AC, this.holding = aC, this.lastPoint = oC;
        const cC = this.hovered;
        if (this.hovered = PC, "slot" === PC.kind) return this.leaveElement(cC, null, oC), void(bC ? CC.hover(PC.idx, oC) : CC.moveTo(oC));
        if (KC) return void("element" === PC.kind ? (0, WC.s)(PC.element, PC.element, JD(oC)) : CC.hover(null, oC));
        CC.hover(null, oC);
        const hC = "element" === PC.kind ? PC.element : null;
        "element" === cC.kind ? (0, WC.s)(cC.element, hC, JD(oC)) : hC && (0, WC.s)(null, hC, JD(oC))
      }
      invalidate() {
        this.signature = ""
      }
      clear(CC) {
        const DC = this.hovered;
        this.hovered = FD, this.signature = "", "none" !== DC.kind && (this.leaveElement(DC, null, this.lastPoint), CC && "slot" === DC.kind && CC.hover(null, this.lastPoint))
      }
      leaveElement(CC, DC, lC) {
        "element" === CC.kind && (0, WC.s)(CC.element, DC, JD(lC))
      }
    }
    class HD {
      constructor() {
        this.lastTiltedMs = -1 / 0
      }
      update(CC, DC) {
        wC(CC) && (this.lastTiltedMs = DC)
      }
      allowsClick(CC) {
        return CC - this.lastTiltedMs > 150
      }
    }
    class WD {
      constructor() {
        this.remainder = 0, this.container = null
      }
      isScrolling(CC) {
        return 0 !== (0, QC.m)(CC, .2).y
      }
      step(CC, DC, lC) {
        CC !== this.container && (this.container = CC, this.remainder = 0);
        const oC = uC(DC, lC).y;
        if (0 === oC) return this.remainder = 0, !1;
        const aC = this.remainder + oC,
          PC = Math.trunc(aC);
        if (this.remainder = aC - PC, 0 === PC) return !1;
        const AC = CC.scrollTop;
        return CC.scrollTop = AC + PC, CC.scrollTop !== AC
      }
      current() {
        var CC;
        return null !== (CC = this.container) && void 0 !== CC && CC.isConnected ? this.container : null
      }
      reset() {
        this.remainder = 0, this.container = null
      }
    }
    var mD = lC(10091);
    const fD = "[data-pad-inventory-default]",
      GD = ".HotBarGameItemsContainer .InvenItem.Selected",
      gD = {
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
      zD = [
        ["primary", "inventoryPrimary"],
        ["secondary", "inventorySecondary"],
        ["quickMove", "inventoryQuickMove"],
        ["hotbarSwap", "inventoryHotbarSwap"],
        ["back", "inventoryClose"],
        ["openButton", "inventory"]
      ],
      YD = ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryHotbarSwap", "inventoryClose", "inventoryDrop"],
      ND = ["inventoryPanelPrevious", "inventoryPanelNext", "menuPageUp", "menuPageDown"],
      pD = [...YD, ...ND],
      Cl = () => {
        return CC = (0, bC.i)("inventory"), !pD.map(bC.i).includes(CC) && !(0, QC.I)(CC);
        var CC
      },
      Dl = new Set(["slotPrimary", "slotSecondary", "slotQuickMove", "pressPrimary", "pressSecondary", "openKeyboard"]),
      ll = (CC, DC) => {
        const lC = !(null === DC || void 0 === DC || !DC.isHolding());
        return function(CC, DC) {
          const lC = CC.find((CC => CC.visible && DC(CC)));
          if (lC) return lC;
          for (var oC = arguments.length, aC = new Array(oC > 2 ? oC - 2 : 0), PC = 2; PC < oC; PC++) aC[PC - 2] = arguments[PC];
          for (const AC of aC) {
            const DC = RD(CC.filter(AC));
            if (DC) return DC
          }
          return RD(CC)
        }(CC, (CC => {
          const {
            element: DC
          } = CC;
          return DC.matches(fD) || null !== DC.querySelector(fD) || DC.matches(GD)
        }), (CC => "slot" === CC.kind ? lC || null !== CC.idx && !(null === DC || void 0 === DC || !DC.hasItemAt(CC.idx)) : "recipe" === CC.kind || "pending" === CC.kind), (CC => "slot" === CC.kind || "button" === CC.kind))
      };
    class ol {
      constructor() {
        this.set = null, this.observer = new MutationObserver((CC => {
          CC.some((CC => !ID(CC.target))) && (this.set = null)
        })), this.invalidate = () => {
          this.set = null
        }, this.onScroll = CC => {
          this.scrolled(CC.target)
        }
      }
      get() {
        if (!this.set) {
          this.set = (() => {
            const CC = [],
              DC = [];
            let lC = !1;
            const oC = {
                width: window.innerWidth,
                height: window.innerHeight
              },
              aC = new Map,
              PC = new pC(DC);
            for (const cC of document.querySelectorAll(xD)) {
              const bC = TD(cC);
              lC ||= null !== cC.querySelector(".CreativeCategoryTab");
              for (const lC of cC.querySelectorAll(`${nD}:first-child`)) {
                const AC = lC.parentElement;
                MD(AC, cC, dD(bC, AC), oC, CC, DC, PC, aC)
              }
              for (const lC of cC.querySelectorAll(wD)) {
                var AC, KC, LC, vC;
                if (lC.closest(nD) || lC.closest("[data-pad-ignore]")) continue;
                const hC = null === (AC = lC.parentElement) || void 0 === AC ? void 0 : AC.closest(wD);
                if (hC && cC.contains(hC)) continue;
                const kC = SD(lC),
                  QC = BD(lC, kC);
                if (-1 === QC) continue;
                const rC = oD(lC.getBoundingClientRect());
                DC.push({
                  element: lC,
                  rect: rC
                });
                const yC = PC.findForParent(lC.parentElement, cC),
                  iC = yC && !aC.has(yC.container) ? yC : null;
                (iC ? aD(rC) : PD(rC, oC)) && CC.push({
                  key: lD(lC),
                  rect: rC,
                  panel: dD(bC, lC),
                  scrollGroup: null !== (KC = null === iC || void 0 === iC ? void 0 : iC.group) && void 0 !== KC ? KC : null,
                  visible: AD(rC, oC, null === iC || void 0 === iC ? void 0 : iC.box),
                  clip: null !== (LC = null === iC || void 0 === iC ? void 0 : iC.box) && void 0 !== LC ? LC : null,
                  element: lC,
                  kind: kC,
                  idx: QC,
                  scrollContainer: null !== (vC = null === iC || void 0 === iC ? void 0 : iC.container) && void 0 !== vC ? vC : null
                })
              }
            }
            for (const [cC, hC] of aC) hC.holdsOthers = DC.some((CC => CC.element !== cC && cC.contains(CC.element) && !CC.element.closest(nD)));
            const bC = new Map;
            for (const cC of CC) bC.set(cC.element, cC);
            return {
              targets: CC,
              byElement: bC,
              hasCategories: lC,
              probes: DC,
              scrollers: aC
            }
          })(), this.observer.disconnect();
          for (const CC of document.querySelectorAll(xD)) this.observer.observe(CC, {
            childList: !0,
            subtree: !0,
            attributes: !0,
            attributeFilter: ["class", "disabled", "aria-disabled", "tabindex", "data-inven-idx"]
          })
        }
        return this.set
      }
      scrolled(CC) {
        !this.set || CC instanceof Element && ((CC, DC) => {
          const lC = CC.scrollers.get(DC);
          if (!lC || lC.holdsOthers || DC.scrollLeft !== lC.left) return !1;
          const oC = DC.scrollTop - lC.top;
          if (0 === oC) return !0;
          lC.top = DC.scrollTop;
          for (const aC of lC.probes) aC.rect.top -= oC;
          for (const aC of lC.targets) aC.rect.top -= oC, aC.visible = AD(aC.rect, lC.viewport, lC.box);
          return !0
        })(this.set, CC) || (this.set = null)
      }
      revalidate() {
        this.set && this.set.probes.some((CC => {
          return DC = CC.rect, lC = CC.element.getBoundingClientRect(), !(DC.left === lC.left && DC.top === lC.top && DC.width === lC.width && DC.height === lC.height);
          var DC, lC
        })) && (this.set = null)
      }
      disconnect() {
        this.observer.disconnect(), this.set = null
      }
    }
    const al = new class {
        constructor() {
          this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(QC.E.map((CC => [CC, (0, rC.e)(QC.H)]))), this.stickRepeat = new QC.d((0, rC.e)(QC.eb)), this.pageUpTimer = (0, rC.e)(QC.$), this.pageDownTimer = (0, rC.e)(QC.$), this.stickGate = new xC, this.pointer = null, this.activePress = null, this.dropLatch = new qD, this.scroller = new WD, this.scrollStickClick = new HD, this.hover = new VD, this.lastRealPointer = null, this.placeAfterCategory = null, this.hotbarPick = null, this.ring = new VC, this.targets = new ol, this.hasCategories = !1, this.wasShowing = !1, this.state = tD.b, this.isActive = () => (0, YC.h)(), this.isShowing = () => "inventory" === cC.c.getActiveConsumerName() && (0, kC.k)(), this.getState = () => this.state, this.isSteppingSlots = () => this.isShowing() && null === this.pointer, this.onDeactivate = () => {
            this.endInteraction((0, YC.f)()), (0, YC.h)() || this.forgetSurface()
          }, this.forgetSurface = () => {
            var CC;
            this.reopenSlotIdx = null !== (CC = this.focused ? UD(this.focused).idx : null) && void 0 !== CC ? CC : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, YC.t)(), this.panelMemory.clear(), this.targets.disconnect()
          }, this.onFrame = CC => {
            (0, KC.unstable_batchedUpdates)((() => {
              this.frame(CC)
            }))
          }, this.shouldBlockRealPointer = CC => CC.isTrusted && !(0, iC.t)(CC) && this.isShowing(), this.noteRealPointer = CC => {
            CC instanceof MouseEvent && CC.isTrusted && !(0, iC.t)(CC) && (this.lastRealPointer ??= {
              x: 0,
              y: 0
            }, this.lastRealPointer.x = CC.clientX, this.lastRealPointer.y = CC.clientY)
          }, this.wakePressActs = CC => {
            var DC;
            return CC === (0, bC.i)("inventoryClose") ? !(null !== (DC = (0, YC.f)()) && void 0 !== DC && DC.isHolding()) : !(CC !== (0, bC.i)("inventory") || !Cl()) || ((0, QC.I)(CC) ? this.isNavButton(CC) : ND.some((DC => (0, bC.i)(DC) === CC)))
          }
        }
        frame(CC) {
          var DC, lC, oC, aC, PC;
          const AC = (0, YC.f)();
          if (!(0, kC.k)()) return void(this.wasShowing && (this.endInteraction(AC), this.rehoverRealPointer()));
          this.wasShowing = !0, this.applyFocusRequest(), CC.wokeDevice && this.focusWakePointer(!(null === AC || void 0 === AC || !AC.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, hC.k)().inventoryNavigation || this.pointer || this.engagePointer();
          const KC = performance.now();
          this.handleNavigation(CC, KC), this.handlePanels(CC), this.handlePaging(CC, KC), this.handleScroll(CC), this.handleButtons(CC, KC, AC), this.applyFocusRequest(), this.pointer && this.hoverAtPointer();
          const LC = this.ensureFocus(),
            vC = this.focusContext(AC);
          this.ring.show(LC);
          const cC = "slot" === vC.kind ? vC.idx : null,
            QC = null !== (DC = null === (lC = vC.actionElement) || void 0 === lC ? void 0 : lC.querySelector(".DoCraftItem")) && void 0 !== DC ? DC : vC.actionElement;
          this.pointer ? (this.hover.sync(AC, cC, QC, ((CC, DC) => {
            const lC = DC ? OD() : 0;
            return {
              clientX: CC.x - lC,
              clientY: CC.y - lC
            }
          })(this.pointer, vC.holding), vC.holding), fC.set({
            x: this.pointer.x,
            y: this.pointer.y,
            visible: !0,
            pressed: CC.isHeld((0, bC.i)("inventoryPrimary"))
          })) : LC && this.focused && this.hover.sync(AC, cC, QC, ((CC, DC) => {
            if (!DC) return {
              clientX: CC.left + CC.width - 10,
              clientY: CC.top + CC.height / 2 - 10
            };
            const lC = OD();
            return {
              clientX: CC.left + CC.width / 2 - lC,
              clientY: CC.top + CC.height / 2 - lC
            }
          })(LC, vC.holding), vC.holding), this.publishState({
            showing: !0,
            kind: vC.kind,
            holding: vC.holding,
            slotHasItem: vC.slotHasItem,
            pressHints: null !== (oC = null === (aC = vC.press) || void 0 === aC ? void 0 : aC.hints) && void 0 !== oC ? oC : null,
            hasCategories: this.hasCategories,
            hasList: !!this.focusTarget && eD(this.focusTarget),
            openButtonCloses: Cl(),
            steppingSlots: null === this.pointer,
            quickMoveToHotbar: "slot" === vC.kind && !(null === (PC = vC.actionElement) || void 0 === PC || !PC.closest(".CreativeItemSlots")),
            dropStackHold: this.dropLatch.getHold(),
            hotbarPicking: null !== this.hotbarPick
          })
        }
        focusWakePointer(CC) {
          var DC;
          const lC = (0, kC.e)();
          if (!lC) return;
          this.targets.revalidate();
          const oC = this.getTargets().targets;
          this.setFocus(null !== (DC = XD(lC, oC)) && void 0 !== DC ? DC : CC ? rD(lC, oC, (CC => {
            let {
              rect: DC
            } = CC;
            const oC = Math.max(DC.left - lC.x, 0, lC.x - (DC.left + DC.width)),
              aC = Math.max(DC.top - lC.y, 0, lC.y - (DC.top + DC.height));
            return Math.hypot(oC, aC) <= Math.min(DC.width, DC.height) / 2
          })) : null, !1), "cursor" === (0, hC.k)().inventoryNavigation && (this.pointer = {
            x: lC.x,
            y: lC.y,
            speedRamp: 0
          })
        }
        rehoverRealPointer() {
          const CC = this.lastRealPointer;
          if (!CC || "keyboardMouse" !== LC.e.get("activeInputDevice")) return;
          const DC = document.elementFromPoint(CC.x, CC.y);
          DC && (0, WC.s)(null, DC, CC)
        }
        endInteraction(CC) {
          this.wasShowing = !1, this.hotbarPick = null, this.releasePress(), this.dropLatch.reset(), this.scroller.reset();
          for (const DC of this.dpadTimers.values()) DC.reset();
          this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(CC), this.ring.hide(), this.releasePointer(), this.publishState(tD.b)
        }
        getTargets() {
          const CC = this.targets.get();
          return this.hasCategories = CC.hasCategories, CC
        }
        currentTarget() {
          var CC;
          return this.focused && null !== (CC = this.getTargets().byElement.get(this.focused)) && void 0 !== CC ? CC : null
        }
        readFocusRect() {
          const CC = this.focused;
          if (null === CC || void 0 === CC || !CC.isConnected || !CC.closest(xD)) return null;
          const DC = CC.getBoundingClientRect();
          return DC.width > 0 && DC.height > 0 ? {
            left: DC.left,
            top: DC.top,
            width: DC.width,
            height: DC.height
          } : null
        }
        ensureFocus() {
          const CC = this.readFocusRect();
          if (CC || this.pointer) return CC;
          const {
            targets: DC,
            byElement: lC
          } = this.getTargets();
          let oC = null,
            aC = !1;
          if (this.lastRect) oC = rD(KD(this.lastRect), DC);
          else {
            var PC, AC;
            const CC = ((CC, DC) => {
                const lC = document.querySelector(".EntireInventoryWrapper [data-pad-inventory-start]");
                return lC ? ll(CC.filter((CC => lC.contains(CC.element))), DC) : null
              })(DC, (0, YC.f)()),
              KC = DC.find((CC => null !== CC.idx && CC.idx === this.reopenSlotIdx)),
              LC = document.querySelector(GD);
            aC = null !== CC || void 0 !== KC, oC = null !== (PC = null !== (AC = null !== CC && void 0 !== CC ? CC : KC) && void 0 !== AC ? AC : LC && lC.get(LC)) && void 0 !== PC ? PC : RD(DC)
          }
          return this.setFocus(oC, aC), this.lastRect
        }
        setFocus(CC) {
          let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          CC && (this.focused = CC.element, this.focusTarget = CC, this.panelMemory.set(CC.panel, CC.element), DC && CC.scrollContainer && ((CC, DC) => {
            const lC = CC.getBoundingClientRect(),
              oC = MC(DC),
              aC = DC.scrollTop;
            return lC.top < oC.top ? DC.scrollTop -= oC.top - lC.top : lC.bottom > oC.bottom && (DC.scrollTop += lC.bottom - oC.bottom), DC.scrollTop !== aC
          })(CC.element, CC.scrollContainer) && this.targets.invalidate(), this.lastRect = this.readFocusRect(), this.followFocusJump())
        }
        followFocusJump() {
          if (this.pointer)
            if ("cursor" === (0, hC.k)().inventoryNavigation) {
              if (this.lastRect) {
                const CC = KD(this.lastRect);
                this.pointer = {
                  x: CC.x,
                  y: CC.y,
                  speedRamp: 0
                }
              }
            } else this.releasePointer()
        }
        engagePointer() {
          const CC = this.lastRect ? KD(this.lastRect) : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          };
          this.pointer = {
            x: CC.x,
            y: CC.y,
            speedRamp: 0
          }
        }
        releasePointer() {
          this.pointer = null, fC.hide()
        }
        hoverAtPointer() {
          var CC;
          const DC = XD(this.pointer, this.getTargets().targets);
          this.focusTarget = DC, (null === DC || void 0 === DC ? void 0 : DC.element) !== this.focused && (this.focused = null !== (CC = null === DC || void 0 === DC ? void 0 : DC.element) && void 0 !== CC ? CC : null, DC && (this.panelMemory.set(DC.panel, DC.element), this.lastRect = this.readFocusRect()))
        }
        moveCursor(CC, DC) {
          const lC = this.focusTarget,
            oC = lC && (0, hC.k)().cursorMagnetism ? KD(yD(lC)) : null;
          this.pointer = nC(this.pointer, {
            stick: CC.leftStick,
            moveDeadzone: (0, hC.k)().moveDeadzone,
            dpad: DC,
            dtMs: CC.dtMs,
            cursorSpeedPercent: (0, hC.k)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: {
              overInteractive: !1,
              magnetTarget: oC
            }
          })
        }
        move(CC) {
          this.targets.revalidate();
          const DC = this.currentTarget();
          DC && this.setFocus(QD(DC, this.getTargets().targets, CC))
        }
        step(CC) {
          const DC = this.pointer;
          if (DC && (this.releasePointer(), !this.focused)) return this.targets.revalidate(), void this.setFocus(((CC, DC, lC) => {
            var oC;
            const aC = {
              key: "",
              rect: {
                left: CC.x,
                top: CC.y,
                width: 0,
                height: 0
              },
              panel: "",
              scrollGroup: null,
              visible: !0,
              clip: null
            };
            return null !== (oC = QD(aC, DC, lC)) && void 0 !== oC ? oC : rD(CC, DC)
          })(DC, this.getTargets().targets, CC));
          this.move(CC)
        }
        isNavButton(CC) {
          return !YD.some((DC => (0, bC.i)(DC) === CC)) && !(CC === (0, bC.i)("inventory") && Cl())
        }
        handleNavigation(CC, DC) {
          const lC = (0, hC.k)().inventoryNavigation,
            oC = {
              x: 0,
              y: 0
            };
          let aC = null;
          for (const LC of QC.E) {
            const PC = this.isNavButton(LC) && CC.isHeld(LC);
            PC && (oC.x += gD[LC].x, oC.y += gD[LC].y), this.dpadTimers.get(LC).update(PC, DC) && "cursor" !== lC && (aC ??= LC)
          }
          const PC = this.stickGate.update(CC.leftStick, (0, hC.k)().moveDeadzone);
          if (aC && (this.step(aC), this.stickGate.lock()), "slot" !== lC) {
            const DC = ((CC, DC, lC, oC) => "hybrid" !== CC ? "cursor" === CC : !oC && (DC || lC))(lC, null !== this.pointer, PC, null !== aC);
            return DC && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(CC, "cursor" === lC ? oC : {
              x: 0,
              y: 0
            }))
          }
          const AC = (0, QC.m)(CC.leftStick, (0, hC.k)().moveDeadzone),
            KC = this.stickRepeat.update(PC ? (0, QC.ib)(AC) : null, DC);
          KC && this.move(KC)
        }
        applyCategoryPlace() {
          const CC = this.placeAfterCategory;
          if (!CC) return;
          this.placeAfterCategory = null, this.targets.invalidate();
          const DC = rD(KD(CC.rect), this.getTargets().targets, (DC => DC.scrollGroup === CC.scrollGroup));
          this.setFocus(DC, !1)
        }
        applyFocusRequest() {
          const CC = (0, YC.t)();
          CC && (this.targets.invalidate(), this.setFocus((0, YC.e)(this.getTargets().targets, CC)))
        }
        handlePanels(CC) {
          var DC, lC, oC;
          const aC = CC.wasPressed((0, bC.i)("inventoryPanelPrevious")),
            PC = CC.wasPressed((0, bC.i)("inventoryPanelNext"));
          if (!aC && !PC) return;
          const {
            targets: AC
          } = this.getTargets(), KC = (LC = ((CC, DC) => {
            const lC = [];
            for (const aC of CC) aC.visible && !lC.includes(aC.panel) && lC.push(aC.panel);
            const oC = CC => {
              const oC = DC.indexOf(CC);
              return -1 === oC ? DC.length + lC.indexOf(CC) : oC
            };
            return lC.sort(((CC, DC) => oC(CC) - oC(DC)))
          })(AC, jD), vC = null !== (DC = null === (lC = this.focusTarget) || void 0 === lC ? void 0 : lC.panel) && void 0 !== DC ? DC : null, cC = PC ? 1 : -1, 0 === LC.length ? null : LC[LD(null === vC ? -1 : LC.indexOf(vC), LC.length, cC)]);
          var LC, vC, cC;
          if (null === KC) return;
          const hC = this.panelMemory.get(KC),
            kC = AC.filter((CC => CC.panel === KC)),
            QC = null !== (oC = kC.find((CC => CC.element === hC && CC.visible))) && void 0 !== oC ? oC : ll(kC, (0, YC.f)());
          this.setFocus(QC)
        }
        handlePaging(CC, DC) {
          const lC = (0, bC.i)("menuPageUp"),
            oC = (0, bC.i)("menuPageDown"),
            aC = this.pageUpTimer.update(CC.isHeld(lC), DC),
            PC = this.pageDownTimer.update(CC.isHeld(oC), DC);
          if (!aC && !PC) return;
          const AC = PC ? 1 : -1;
          if (!CC.wasPressed(PC ? oC : lC) && this.hasCategories) return;
          if ((CC => {
              const DC = Array.from(document.querySelectorAll(".EntireInventoryWrapper .CreativeCategoryTab"));
              if (0 === DC.length) return !1;
              const lC = DC.findIndex((CC => CC.classList.contains("Selected"))),
                oC = DC[LD(lC, DC.length, CC)];
              return (0, WC.q)(oC, (0, WC.E)(oC)), !0
            })(AC)) {
            var KC, LC;
            this.targets.invalidate();
            const CC = null !== (KC = null === (LC = this.focusTarget) || void 0 === LC ? void 0 : LC.scrollGroup) && void 0 !== KC ? KC : null,
              DC = this.readFocusRect();
            return void(this.placeAfterCategory = null !== CC && DC && !this.pointer ? {
              rect: DC,
              scrollGroup: CC
            } : null)
          }
          const {
            targets: vC
          } = this.getTargets(), cC = this.currentTarget(), hC = cC && eD(cC) ? cC : vC.find((CC => eD(CC) && CC.visible));
          if (!hC) return;
          const kC = ((CC, DC, lC, oC) => {
            if (null === CC.scrollGroup) return null;
            const aC = KD(CC.rect),
              PC = aC.x,
              AC = aC.y + ("Down" === lC ? oC : -oC);
            let KC = null,
              LC = 1 / 0;
            for (const vC of DC) {
              if (vC.scrollGroup !== CC.scrollGroup || vC.key === CC.key) continue;
              const DC = KD(vC.rect);
              if ("Down" === lC ? DC.y <= aC.y : DC.y >= aC.y) continue;
              const oC = Math.hypot(DC.x - PC, DC.y - AC);
              oC < LC && (KC = vC, LC = oC)
            }
            return KC
          })(hC, vC, AC > 0 ? "Down" : "Up", hC.scrollContainer.clientHeight);
          this.setFocus(null !== kC && void 0 !== kC ? kC : hC)
        }
        handleScroll(CC) {
          var DC, lC, oC, aC, PC, AC;
          if (!this.scroller.isScrolling(CC.rightStick)) return void this.scroller.reset();
          const {
            targets: KC
          } = this.getTargets(), LC = this.pointer, vC = !LC && this.focusTarget && eD(this.focusTarget) ? this.focusTarget.scrollContainer : null, bC = LC && (null === (DC = KC.find((CC => CC.clip && iD(CC.clip, LC)))) || void 0 === DC ? void 0 : DC.scrollContainer), cC = null !== (lC = null !== (oC = null !== (aC = this.scroller.current()) && void 0 !== aC ? aC : bC) && void 0 !== oC ? oC : vC) && void 0 !== lC ? lC : null === (PC = KC.find(eD)) || void 0 === PC ? void 0 : PC.scrollContainer;
          if (!cC || !this.scroller.step(cC, CC.rightStick, CC.dtMs)) return;
          this.targets.scrolled(cC);
          const hC = LC || (null === (AC = this.focusTarget) || void 0 === AC ? void 0 : AC.scrollContainer) !== cC ? null : this.readFocusRect();
          if (!hC) return;
          const kC = MC(cC),
            QC = KD(hC);
          if (QC.y < kC.top || QC.y > kC.bottom) {
            const CC = this.focusTarget.scrollGroup,
              DC = rD(QC, this.getTargets().targets, (DC => DC.scrollGroup === CC));
            this.setFocus(DC, !1)
          }
        }
        focusContext(CC) {
          const {
            kind: DC,
            idx: lC
          } = this.focused ? UD(this.focused) : {
            kind: null,
            idx: null
          }, oC = this.focused ? sD(this.focused) : null, aC = oC ? (0, mD.e)(oC) : null;
          return {
            kind: DC,
            idx: lC,
            actionElement: oC,
            press: aC,
            hasPress: null !== aC,
            hasBack: !(null === aC || void 0 === aC || !aC.back),
            holding: CC.isHolding(),
            slotHasItem: null !== lC && CC.hasItemAt(lC)
          }
        }
        handleButtons(CC, DC, lC) {
          var oC, aC;
          if (!this.activePress || CC.isHeld(this.activePress.button) && (oC = this.activePress.target, aC = this.focused, null !== oC.recipe ? ZD(aC).recipe === oC.recipe : aC === oC.element) || this.releasePress(), this.scrollStickClick.update(CC.rightStick, DC), !this.handleHotbarPick(CC, lC)) {
            for (const [oC, aC] of zD) {
              const PC = (0, bC.i)(aC);
              if (!CC.wasPressed(PC) || "openButton" === oC && !Cl()) continue;
              if ("RS" === PC && !this.scrollStickClick.allowsClick(DC)) continue;
              const AC = this.focusContext(lC),
                KC = gC(oC, AC);
              KC && this.runIntent(KC, AC, PC, lC)
            }
            this.handleDrop(CC, DC, lC)
          }
        }
        handleHotbarPick(CC, DC) {
          const lC = this.hotbarPick;
          if (!lC) return !1;
          const oC = CC.wasPressed((0, bC.i)("inventoryPrimary")) || CC.wasPressed((0, bC.i)("inventoryHotbarSwap"));
          if (!oC && !CC.wasPressed((0, bC.i)("inventoryClose")) && !DC.isHolding()) return !(CC.wasPressed((0, bC.i)("inventory")) && Cl());
          const aC = this.focusTarget;
          oC && "hotbar" === (null === aC || void 0 === aC ? void 0 : aC.panel) && null !== aC.idx && aC.idx !== lC.idx && (DC.swapWithHotbar(aC.idx, lC.idx), this.afterAction()), this.hotbarPick = null;
          const PC = lC.element.isConnected ? this.getTargets().byElement.get(lC.element) : void 0;
          return PC && this.setFocus(PC), !0
        }
        startHotbarPick(CC) {
          var DC;
          const {
            targets: lC,
            byElement: oC
          } = this.getTargets(), aC = document.querySelector(GD), PC = null !== (DC = aC && oC.get(aC)) && void 0 !== DC ? DC : lC.find((CC => "hotbar" === CC.panel));
          PC && this.focused && (this.hotbarPick = {
            idx: CC,
            element: this.focused
          }, this.setFocus(PC))
        }
        focusKey() {
          return this.focused ? lD(this.focused) : null
        }
        handleDrop(CC, DC, lC) {
          const oC = (0, bC.i)("inventoryDrop");
          if (CC.wasPressed(oC)) {
            const CC = (aC = this.focusContext(lC)).holding ? {
              kind: "eK"
            } : "slot" === aC.kind && aC.slotHasItem && null !== aC.idx ? {
              kind: "slot",
              idx: aC.idx
            } : null;
            return void(CC && (this.dropFrom(CC, !1, lC), this.dropLatch.press(CC, this.focusKey(), DC, yC.c[(0, hC.k)().tapHoldTime].dropStackMs), this.afterAction()))
          }
          var aC;
          const PC = this.dropLatch.update(CC.isHeld(oC), this.focusKey(), DC);
          PC && ((CC, DC, lC) => "eK" === CC.kind ? DC : !DC && lC(CC.idx))(PC, lC.isHolding(), lC.hasItemAt) && (this.dropFrom(PC, !0, lC), this.afterAction())
        }
        dropFrom(CC, DC, lC) {
          "eK" === CC.kind ? lC.dropHeld(DC, this.slotPoint()) : lC.dropSlot(CC.idx, DC)
        }
        slotPoint() {
          return this.pointer ? {
            clientX: this.pointer.x,
            clientY: this.pointer.y
          } : this.lastRect ? (CC => {
            const DC = KD(CC);
            return {
              clientX: DC.x,
              clientY: DC.y
            }
          })(this.lastRect) : {
            clientX: 0,
            clientY: 0
          }
        }
        runIntent(CC, DC, lC, oC) {
          const aC = DC.idx,
            PC = DC.actionElement;
          switch (PC && Dl.has(CC) && (0, iC.v)(PC), CC) {
            case "slotPrimary":
              oC.primary(aC, this.slotPoint());
              break;
            case "slotSecondary":
              oC.secondary(aC, this.slotPoint());
              break;
            case "slotQuickMove":
              oC.quickMove(aC, this.slotPoint());
              break;
            case "hotbarPick":
              this.startHotbarPick(aC);
              break;
            case "pressPrimary":
            case "pressSecondary":
              this.startPress(DC.press, "pressPrimary" === CC ? "primary" : "secondary", lC);
              break;
            case "click":
              (0, WC.q)(PC, (0, WC.E)(PC));
              break;
            case "openKeyboard":
              (0, WC.P)(PC) && (0, WC.O)(PC);
              break;
            case "pressBack":
              DC.press.back();
              break;
            case "cancel":
              oC.cancel();
              break;
            case "close":
              return this.releasePress(), void oC.close()
          }
          this.afterAction()
        }
        startPress(CC, DC, lC) {
          this.releasePress(), CC.press(DC) && (this.activePress = {
            handlers: CC,
            button: lC,
            target: ZD(this.focused)
          })
        }
        releasePress() {
          var CC, DC, lC;
          null === (CC = this.activePress) || void 0 === CC || null === (DC = (lC = CC.handlers).release) || void 0 === DC || DC.call(lC), this.activePress = null
        }
        afterAction() {
          this.targets.invalidate(), this.hover.invalidate()
        }
        publishState(CC) {
          ((CC, DC) => {
            var lC, oC, aC, PC, AC, KC;
            return CC.showing === DC.showing && CC.kind === DC.kind && CC.holding === DC.holding && CC.slotHasItem === DC.slotHasItem && (null === (lC = CC.pressHints) || void 0 === lC ? void 0 : lC.primary) === (null === (oC = DC.pressHints) || void 0 === oC ? void 0 : oC.primary) && (null === (aC = CC.pressHints) || void 0 === aC ? void 0 : aC.secondary) === (null === (PC = DC.pressHints) || void 0 === PC ? void 0 : PC.secondary) && (null === (AC = CC.pressHints) || void 0 === AC ? void 0 : AC.back) === (null === (KC = DC.pressHints) || void 0 === KC ? void 0 : KC.back) && CC.hasCategories === DC.hasCategories && CC.hasList === DC.hasList && CC.openButtonCloses === DC.openButtonCloses && CC.steppingSlots === DC.steppingSlots && CC.hotbarPicking === DC.hotbarPicking && CC.quickMoveToHotbar === DC.quickMoveToHotbar && CC.dropStackHold === DC.dropStackHold
          })(CC, this.state) || (this.state = CC, vC.h.zb(tD.c, CC))
        }
      },
      Pl = ["pointermove", "pointerover", "pointerout", "mouseover", "mouseout"];
    var Al = lC(10099),
      Kl = lC(368),
      Ll = lC(1885),
      vl = lC(9585);
    const bl = "[data-pad-secondary]",
      cl = CC => CC instanceof HTMLElement && (0, NC.n)(CC) && !(0, NC.t)(CC),
      hl = CC => {
        const DC = CC.querySelector(bl);
        if (DC && cl(DC)) return DC;
        for (const aC of null !== (lC = null === (oC = CC.parentElement) || void 0 === oC ? void 0 : oC.children) && void 0 !== lC ? lC : []) {
          var lC, oC;
          if (aC !== CC && aC.matches(bl) && cl(aC)) return aC
        }
        return null
      },
      kl = (CC, DC, lC, oC) => Math.max(0, Math.max(CC, lC) - Math.min(DC, oC)),
      Ql = (CC, DC, lC, oC) => Math.max(0, Math.min(DC, oC) - Math.max(CC, lC)),
      rl = (CC, DC, lC) => {
        const oC = (CC.left + CC.right) / 2,
          aC = (CC.top + CC.bottom) / 2,
          PC = (DC.left + DC.right) / 2,
          AC = (DC.top + DC.bottom) / 2;
        if ("Left" === lC || "Right" === lC) {
          const KC = "Right" === lC ? 1 : -1;
          return {
            forwardGap: "Right" === lC ? DC.left - CC.right : CC.left - DC.right,
            centreForward: (PC - oC) * KC,
            sidewaysGap: kl(CC.top, CC.bottom, DC.top, DC.bottom),
            sidewaysOverlap: Ql(CC.top, CC.bottom, DC.top, DC.bottom),
            centreSideways: Math.abs(AC - aC),
            startSideways: Math.abs(DC.top - CC.top),
            fromSidewaysSize: CC.bottom - CC.top,
            toSidewaysSize: DC.bottom - DC.top,
            toLength: DC.right - DC.left
          }
        }
        const KC = "Down" === lC ? 1 : -1;
        return {
          forwardGap: "Down" === lC ? DC.top - CC.bottom : CC.top - DC.bottom,
          centreForward: (AC - aC) * KC,
          sidewaysGap: kl(CC.left, CC.right, DC.left, DC.right),
          sidewaysOverlap: Ql(CC.left, CC.right, DC.left, DC.right),
          centreSideways: Math.abs(PC - oC),
          startSideways: Math.abs(DC.left - CC.left),
          fromSidewaysSize: CC.right - CC.left,
          toSidewaysSize: DC.right - DC.left,
          toLength: DC.bottom - DC.top
        }
      },
      yl = CC => CC.centreForward > .5 && CC.forwardGap >= -CC.toLength / 2,
      il = CC => {
        const DC = CC.sidewaysOverlap > 0 ? 0 : 2 * CC.fromSidewaysSize,
          lC = CC.fromSidewaysSize > 1.5 * CC.toSidewaysSize ? CC.startSideways : CC.centreSideways;
        return Math.max(0, CC.forwardGap) + 3 * CC.sidewaysGap + DC + .1 * lC
      },
      Xl = (CC, DC) => Ql(CC.top, CC.bottom, DC.top, DC.bottom) > 0 || DC.bottom - DC.top > DC.right - DC.left,
      Rl = (CC, DC, lC, oC, aC, PC) => {
        const AC = aC ? xl(CC, DC, lC, aC) : new Set,
          KC = wl(CC, DC, lC, AC);
        return KC < 0 && AC.size > 0 && PC ? El(CC, DC, lC, PC) : oC && KC >= 0 ? nl(CC, DC, lC, oC, KC, AC) : KC
      },
      El = (CC, DC, lC, oC) => {
        const aC = new Set,
          PC = wl(CC, DC, "Up", aC) >= 0,
          AC = wl(CC, DC, "Down", aC) >= 0,
          KC = new Set;
        return DC.forEach(((DC, lC) => {
          const aC = DC.top + DC.bottom < CC.top + CC.bottom;
          oC[lC] && !(aC ? PC : AC) || KC.add(lC)
        })), wl(CC, DC, lC, KC)
      },
      xl = (CC, DC, lC, oC) => {
        const aC = new Set;
        return "Left" !== lC && "Right" !== lC || DC.forEach(((DC, lC) => {
          oC[lC] && Ql(CC.top, CC.bottom, DC.top, DC.bottom) <= 0 && aC.add(lC)
        })), aC
      },
      nl = (CC, DC, lC, oC, aC, PC) => {
        const AC = rl(CC, DC[aC], lC).forwardGap;
        let KC = aC,
          LC = oC[aC],
          vC = 1 / 0;
        return DC.forEach(((DC, bC) => {
          const cC = oC[bC];
          if (PC.has(bC) || cC < LC || cC === LC && KC === aC) return;
          const hC = rl(CC, DC, lC);
          if (!yl(hC) || hC.forwardGap < 0 || hC.forwardGap >= AC) return;
          const kC = il(hC);
          (cC > LC || kC < vC) && (KC = bC, LC = cC, vC = kC)
        })), KC
      },
      wl = (CC, DC, lC, oC) => {
        let aC = -1,
          PC = 1 / 0;
        if (DC.forEach(((DC, AC) => {
            const KC = ((CC, DC, lC) => {
              const oC = rl(CC, DC, lC);
              if (!yl(oC)) return null;
              const aC = Math.max(0, oC.forwardGap);
              return oC.sidewaysOverlap <= 0 && oC.sidewaysGap > 2 * (aC + 1) ? null : il(oC)
            })(CC, DC, lC);
            null !== KC && KC < PC && !oC.has(AC) && (PC = KC, aC = AC)
          })), aC < 0) return -1;
        const AC = DC[aC],
          KC = rl(CC, AC, lC).forwardGap;
        let LC = KC,
          vC = aC;
        return DC.forEach(((DC, PC) => {
          if (PC === aC || oC.has(PC) || !((CC, DC, lC) => {
              const oC = "Left" === lC || "Right" === lC,
                aC = oC ? Ql(CC.top, CC.bottom, DC.top, DC.bottom) : Ql(CC.left, CC.right, DC.left, DC.right),
                PC = oC ? Math.min(CC.bottom - CC.top, DC.bottom - DC.top) : Math.min(CC.right - CC.left, DC.right - DC.left);
              return aC > 0 && aC >= PC / 2
            })(DC, AC, lC)) return;
          const bC = rl(CC, DC, lC);
          yl(bC) && bC.forwardGap + bC.toLength <= KC + 1 && bC.forwardGap < LC && (LC = bC.forwardGap, vC = PC)
        })), vC
      },
      ul = (CC, DC) => {
        let lC = -1,
          oC = 1 / 0;
        return DC.forEach(((DC, aC) => {
          const PC = Math.max(DC.left - CC.x, 0, CC.x - DC.right),
            AC = Math.max(DC.top - CC.y, 0, CC.y - DC.bottom),
            KC = Math.hypot(PC, AC);
          KC < oC && (oC = KC, lC = aC)
        })), lC
      },
      jl = (CC, DC) => {
        const lC = Math.min(CC.bottom - CC.top, DC.bottom - DC.top) / 2;
        return Math.abs(CC.top - DC.top) > lC ? CC.top - DC.top : CC.left - DC.left
      },
      Sl = CC => {
        let DC = -1;
        for (let lC = 0; lC < CC.length; lC++)(DC < 0 || jl(CC[lC], CC[DC]) < 0) && (DC = lC);
        return DC
      };
    var Bl = lC(1934),
      sl = lC(10104),
      Zl = lC(10107);
    const Ul = CC => {
        if ("death" !== CC || "inGame" !== LC.e.get("gameState") || "off" === (0, hC.k)().quickChat || null === (0, Bl.b)()) return !1;
        const DC = (0, bC.i)("chat");
        return DC !== (0, bC.i)("menuConfirm") && DC !== (0, bC.i)("menuBack")
      },
      Tl = new sl.b;
    var dl = lC(5251),
      Ml = lC(10116),
      Il = lC(10118);
    const el = CC => {
        let DC = null;
        for (const lC of CC.querySelectorAll("[data-pad-tabs]"))(0, NC.n)(lC) && (!DC || Number(lC.dataset.padTabs) < Number(DC.dataset.padTabs)) && (DC = lC);
        return DC
      },
      ql = (CC, DC, lC, oC) => {
        CC.focusWhenFound((() => {
          const aC = CC.pickInitial(DC);
          if (aC && !lC.has(aC) && (null === oC || void 0 === oC || !oC.contains(aC))) return aC;
          const PC = ((CC, DC) => {
              const lC = DC => CC.getEnabledCandidates(DC).filter((CC => !CC.closest("[data-pad-tabs]")));
              for (const oC of (0, NC.h)(DC)) {
                const CC = lC(oC);
                if (CC.length > 0) return CC
              }
              return lC(DC)
            })(CC, DC).filter((CC => !lC.has(CC))),
            AC = Sl(PC.map((CC => CC.getBoundingClientRect())));
          return AC >= 0 ? PC[AC] : null
        }), 3e3)
      },
      tl = (CC, DC, lC, oC) => {
        var aC;
        const PC = ((CC, DC) => {
          if (0 === CC.length) return null;
          const lC = CC.findIndex((CC => "true" === CC.dataset.padSelected));
          return lC < 0 ? DC > 0 ? CC[0] : CC[CC.length - 1] : CC[(lC + DC + CC.length) % CC.length]
        })([...lC.querySelectorAll("[data-pad-tab]")].filter((CC => (0, NC.n)(CC) && !(0, NC.t)(CC))), oC);
        if (!PC) return;
        const AC = null !== (aC = null === CC || void 0 === CC ? void 0 : CC.getFocused()) && void 0 !== aC ? aC : null,
          KC = !(null === AC || void 0 === AC || !AC.isConnected) && lC.contains(AC),
          LC = CC && !KC ? new Set(CC.getEnabledCandidates(DC)) : null;
        (0, WC.e)(PC), CC && (LC ? ql(CC, DC, LC, lC) : CC.setFocus(PC, {
          byUser: !0
        }))
      },
      Fl = CC => {
        var DC;
        const lC = MC(null !== (DC = BC(CC, "x")) && void 0 !== DC ? DC : CC),
          oC = (0, NC.f)(CC).filter((CC => !(0, NC.t)(CC))),
          aC = oC.filter((CC => IC(CC.getBoundingClientRect(), lC)));
        return (aC.length > 0 ? aC : oC).sort(((CC, DC) => jl(CC.getBoundingClientRect(), DC.getBoundingClientRect())))
      },
      Jl = (CC, DC, lC) => {
        const oC = [...DC.querySelectorAll("[data-pad-row]")].filter(NC.n),
          aC = CC.getFocused(),
          PC = aC ? oC.findIndex((CC => CC.contains(aC))) : -1;
        let AC = 0,
          KC = lC > 0 ? 0 : oC.length - 1;
        if (PC >= 0 && aC) AC = Math.max(0, Fl(oC[PC]).indexOf(aC)), KC = PC + lC;
        else if (aC) {
          const CC = aC.getBoundingClientRect(),
            DC = oC.map((DC => {
              const oC = DC.getBoundingClientRect();
              return lC > 0 ? oC.top >= CC.top : oC.bottom <= CC.bottom
            }));
          KC = lC > 0 ? DC.indexOf(!0) : DC.lastIndexOf(!0)
        }
        for (let LC = KC; LC >= 0 && LC < oC.length; LC += lC) {
          const DC = Fl(oC[LC]);
          if (DC.length > 0) return void CC.setFocus(DC[Math.min(AC, DC.length - 1)], {
            byUser: !0
          })
        }
      },
      Ol = (CC, DC, lC) => {
        var oC, aC;
        const PC = null !== (oC = null === CC || void 0 === CC ? void 0 : CC.getFocused()) && void 0 !== oC ? oC : null,
          AC = null !== PC && void 0 !== PC && PC.closest("[data-pad-row]") ? "x" : "y",
          KC = null !== (aC = PC ? BC(PC, AC, DC) : null) && void 0 !== aC ? aC : ZC(DC, AC);
        if (!KC) return;
        const LC = PC ? (0, WC.E)(PC) : null;
        if (dC(KC, AC, lC * ("y" === AC ? KC.clientHeight : KC.clientWidth) * .85), !CC || !LC) return;
        const vC = MC(KC),
          bC = CC.getEnabledCandidates(DC).filter((CC => KC.contains(CC) && IC(CC.getBoundingClientRect(), vC))),
          cC = ul(LC, bC.map((CC => CC.getBoundingClientRect())));
        cC >= 0 && CC.setFocus(bC[cC], {
          scroll: !1,
          byUser: !0
        })
      };
    let Vl = null;
    const Hl = (CC, DC) => {
        var lC, oC;
        const aC = DC.querySelector("[data-pad-friends-column]"),
          PC = CC.getFocused();
        if (!aC || !PC || !aC.contains(PC)) return !1;
        const AC = CC.getEnabledCandidates(DC).filter((CC => !aC.contains(CC))),
          KC = ul((0, WC.E)(PC), AC.map((CC => CC.getBoundingClientRect()))),
          LC = null === (lC = Vl) || void 0 === lC ? void 0 : lC.deref();
        return CC.setFocus(null !== LC && void 0 !== LC && LC.isConnected ? LC : null !== (oC = AC[KC]) && void 0 !== oC ? oC : null, {
          byUser: !0
        }), !0
      },
      Wl = CC => {
        const DC = (0, bC.i)(CC);
        return (0, QC.I)(DC) || vl.r.some((CC => (0, bC.i)(CC) === DC)) ? null : DC
      },
      ml = (CC, DC) => {
        const lC = Wl(DC);
        return null !== lC && CC.wasPressed(lC)
      },
      fl = function(CC, DC, lC) {
        let oC = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const aC = (CC => {
            var DC, lC;
            return null !== (DC = null === (lC = el(CC)) || void 0 === lC ? void 0 : lC.querySelector("[data-pad-tab][data-pad-selected='true']")) && void 0 !== DC ? DC : null
          })(DC),
          PC = CC && aC ? new Set(CC.getEnabledCandidates(DC)) : null;
        (0, Al.e)(), lC === Kl.n.SETTINGS && (0, Ll.h)(LC.e.get("openEverythingMenuName")) ? LC.e.set({
          openEverythingMenuName: lC
        }) : (0, Ll.G)((0, Il.e)("padMenuShortcut"), lC, oC), CC && PC && aC && ql(CC, DC, PC, aC.closest("[data-pad-tabs]"))
      },
      Gl = CC => null !== CC.closest(".Dropdown-root") || null !== CC.querySelector(".Dropdown-root.is-open"),
      gl = CC => null !== (0, Ml.c)() && "popup" !== CC.layer.kind && !el(CC.root) && !Gl(CC.root),
      zl = (0, rC.e)(QC.$),
      Yl = (0, rC.e)(QC.$),
      Nl = (CC, DC, lC) => {
        if (((CC, DC) => {
            const lC = (0, bC.i)("chat");
            return Ul(DC) && CC.isHeld(lC) ? "hold" === Tl.update(CC.wasPressed(lC), CC.isHeld(lC), performance.now(), yC.c[(0, hC.k)().tapHoldTime].wheelMs) && (cC.c.consumeButton(lC), vC.h.zb(Zl.n), !0) : (Tl.release(), !1)
          })(DC, lC.layer.kind)) return !0;
        const oC = lC.root;
        for (const [AC, KC] of [
            ["menuTabPrevious", -1],
            ["menuTabNext", 1]
          ])
          if (DC.wasPressed((0, bC.i)(AC))) {
            const DC = Gl(oC) ? null : el(oC);
            if (DC) tl(CC, oC, DC, KC);
            else if (gl(lC)) {
              var aC;
              const DC = CC ? new Set(CC.getEnabledCandidates(oC)) : null;
              null !== (aC = (0, Ml.c)()) && void 0 !== aC && aC(KC) && CC && DC && ql(CC, oC, DC, null)
            } else CC && Jl(CC, oC, KC);
            return !0
          } for (const [AC, KC, LC] of [
            ["menuPageUp", -1, zl],
            ["menuPageDown", 1, Yl]
          ]) {
          const lC = (0, bC.i)(AC);
          if (DC.wasPressed(lC) && LC.reset(), LC.update(DC.isHeld(lC), performance.now())) return Ol(CC, oC, KC), !0
        }
        const PC = "popup" === lC.layer.kind;
        return ml(DC, "pause") ? (PC || (0, Ll.s)() && "menu" !== lC.layer.kind || fl(CC, oC, (0, Ll.s)() ? Kl.n.SETTINGS : (0, dl.e)()), !0) : !!ml(DC, "leaderboard") && ("home" === lC.layer.kind ? (CC => {
          const DC = [...CC.querySelectorAll("[data-pad-notifications]")].find(NC.n);
          DC && (0, WC.e)(DC)
        })(oC) : PC || fl(CC, oC, Kl.n.LOBBY_LEADERBOARD, "inGame" === LC.e.get("gameState")), !0)
      },
      pl = (CC, DC, lC) => {
        if (Nl(CC, DC, lC)) return !0;
        const oC = "home" === lC.layer.kind;
        if (DC.wasPressed((0, bC.i)("menuSecondary"))) {
          const DC = CC.getFocused(),
            aC = DC ? hl(DC) : null;
          if (aC) return (0, WC.e)(aC), !0;
          if (oC) {
            const DC = lC.root.querySelector("[data-pad-search] input");
            return DC && (0, NC.r)(DC, lC.root) ? (CC.setFocus(DC, {
              byUser: !0
            }), (0, WC.e)(DC)) : LC.e.set({
              searchOpen: !0
            }), !0
          }
        }
        return !(!oC || !ml(DC, "inventory")) && (((CC, DC) => {
          var lC, oC;
          const aC = DC.querySelector("[data-pad-friends-column]");
          if (!aC || !(0, NC.n)(aC)) return void(0, Ll.G)((0, Il.e)("padMenuShortcut"), Kl.n.SOCIAL);
          if (Hl(CC, DC)) return;
          const PC = null !== (lC = null === (oC = aC.querySelector("[data-pad-friends-start]")) || void 0 === oC ? void 0 : oC.getBoundingClientRect().top) && void 0 !== lC ? lC : -1 / 0,
            AC = CC.getEnabledCandidates(aC),
            KC = AC.filter((CC => CC.getBoundingClientRect().top >= PC)),
            LC = KC.length > 0 ? KC : AC,
            vC = Sl(LC.map((CC => CC.getBoundingClientRect())));
          CC.setFocus(vC >= 0 ? LC[vC] : null, {
            byUser: !0
          })
        })(CC, lC.root), !0)
      },
      Co = CC => {
        var DC, lC, oC;
        const aC = (0, WC.H)(CC);
        if (null !== aC) return aC;
        const PC = (null !== (DC = null !== (lC = null !== (oC = CC.getAttribute("aria-label")) && void 0 !== oC ? oC : CC.getAttribute("title")) && void 0 !== lC ? lC : CC.textContent) && void 0 !== DC ? DC : "").replace(/\s+/g, " ").trim();
        return PC ? `${CC.tagName}:${PC.slice(0,100)}` : null
      };
    class Do {
      constructor() {
        this.remembered = new Map, this.history = []
      }
      enter(CC) {
        const DC = this.history.indexOf(CC);
        if (DC >= 0) {
          for (const CC of this.history.splice(DC + 1)) this.remembered.delete(CC);
          return !0
        }
        return this.remembered.delete(CC), this.history.push(CC), this.history.length > 32 && this.forget(this.history[0]), !1
      }
      forget(CC) {
        this.remembered.delete(CC);
        const DC = this.history.indexOf(CC);
        DC >= 0 && this.history.splice(DC, 1)
      }
      remember(CC, DC, lC, oC) {
        const aC = Co(DC),
          PC = (0, WC.H)(DC),
          AC = null !== PC && ((CC, DC) => {
            let lC = 0;
            for (const oC of CC.querySelectorAll("[data-pad-key], [href]"))
              if ((oC.getAttribute("data-pad-key") === DC || oC.getAttribute("href") === DC) && (lC++, lC > 1)) return !0;
            return !1
          })(lC, PC) ? Math.max(0, this.twins(oC(), PC).indexOf(DC)) : 0;
        this.remembered.set(CC, {
          element: new WeakRef(DC),
          identity: aC,
          ordinal: AC
        })
      }
      has(CC) {
        return this.remembered.has(CC)
      }
      recall(CC, DC) {
        var lC, oC;
        const aC = this.remembered.get(CC);
        if (!aC) return null;
        const PC = aC.element.deref();
        if (PC && DC.includes(PC)) return PC;
        if (null === aC.identity) return null;
        const AC = this.twins(DC, aC.identity);
        return null !== (lC = null !== (oC = AC[aC.ordinal]) && void 0 !== oC ? oC : AC[0]) && void 0 !== lC ? lC : null
      }
      twins(CC, DC) {
        return CC.filter((CC => Co(CC) === DC))
      }
    }
    var oo = lC(1413);
    const ao = CC => {
        const DC = [];
        let lC = CC;
        for (; lC && lC !== document.body;) {
          const CC = getComputedStyle(lC).zIndex;
          "auto" !== CC && DC.push(Number(CC) || 0), lC = lC.parentElement
        }
        return DC.reverse()
      },
      Po = (CC, DC) => {
        const lC = ((CC, DC) => {
          const lC = Math.max(CC.length, DC.length);
          for (let PC = 0; PC < lC; PC++) {
            var oC, aC;
            const lC = (null !== (oC = CC[PC]) && void 0 !== oC ? oC : 0) - (null !== (aC = DC[PC]) && void 0 !== aC ? aC : 0);
            if (0 !== lC) return lC
          }
          return 0
        })(ao(CC), ao(DC));
        if (0 !== lC) return lC > 0;
        if (CC.contains(DC)) return !1;
        if (DC.contains(CC)) return !0;
        const oC = CC.compareDocumentPosition(DC);
        return !!(oC & Node.DOCUMENT_POSITION_PRECEDING) || !(oC & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      Ao = (CC, DC) => {
        var lC;
        return null !== (lC = Po(CC.root, DC.root)) && void 0 !== lC ? lC : CC.order > DC.order
      },
      Ko = (CC, DC) => DC.some((DC => !DC.contains(CC) && !CC.contains(DC) && !0 === Po(DC, CC)));
    let Lo = null,
      vo = null,
      bo = -1;
    const co = () => {
        var CC;
        const DC = null === (CC = document.timeline) || void 0 === CC ? void 0 : CC.currentTime,
          lC = "number" === typeof DC ? DC : null;
        if (null !== lC && lC === vo && bo === (0, oo.c)()) return Lo;
        let oC = null;
        const aC = [],
          PC = [...document.querySelectorAll("[data-pad-covers]")].filter(NC.n);
        for (const AC of (0, oo.g)()) {
          const CC = AC.getRoot(),
            DC = !!CC && (0, NC.n)(CC) && !Ko(CC, PC);
          if (AC.shown && !DC && aC.push(AC), AC.shown = DC, !CC || !DC) continue;
          const lC = {
            layer: AC,
            root: CC,
            order: AC.order
          };
          oC && !Ao(lC, oC) || (oC = lC)
        }
        Lo = oC, vo = lC, bo = (0, oo.c)();
        for (const AC of aC)(0, oo.j)(AC);
        return Lo
      },
      ho = () => {
        const CC = co();
        return !(null === CC || void 0 === CC || !CC.layer.close) && (CC.layer.close(), vo = null, !0)
      },
      ko = () => {
        var CC, DC;
        return null !== (CC = null === (DC = co()) || void 0 === DC ? void 0 : DC.root) && void 0 !== CC ? CC : null
      },
      Qo = CC => CC ? {
        ...CC,
        root: ko()
      } : null;
    let ro = null,
      yo = null,
      io = (0, hC.k)().menuNavigation,
      Xo = null;
    const Ro = new xC;
    let Eo = null;
    vC.h.subscribe(hC.h, (() => {
      const CC = (0, hC.k)().menuNavigation;
      CC !== io && (io = CC, ro = null, yo = null)
    }));
    const xo = () => {
        var CC;
        return null !== (CC = ro) && void 0 !== CC ? CC : (0, hC.k)().menuNavigation
      },
      no = CC => {
        if (So()) {
          if (Xo = Qo(CC), "hybrid" === xo()) return Ro.lock(), void(yo = yo ? null : ko());
          ro = "focus" === xo() ? "cursor" : "focus"
        }
      },
      wo = () => {
        const CC = Xo;
        return Xo = null, CC
      };
    let uo = {
      root: null,
      firstSeenMs: -1 / 0,
      atMs: -1 / 0,
      has: !1
    };
    const jo = function(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const lC = uo.root === CC,
          oC = lC ? uo.firstSeenMs : DC,
          aC = uo.has || DC - oC > 1e3;
        return (!lC || !aC || DC - uo.atMs > 250) && (uo = {
          root: CC,
          firstSeenMs: oC,
          atMs: DC,
          has: (0, NC.j)(CC)
        }), uo.has
      },
      So = () => {
        const CC = ko();
        return null !== CC && jo(CC)
      },
      Bo = () => {
        const CC = co();
        return yo && (null === CC || void 0 === CC ? void 0 : CC.root) !== yo && (yo = null), (CC => {
          let {
            mode: DC,
            hasLayer: lC,
            hasCandidates: oC,
            hybridCursorEngaged: aC
          } = CC;
          return lC ? "cursor" !== DC && oC() ? "hybrid" === DC && aC ? "cursor" : "focus" : "cursor" : null
        })({
          mode: xo(),
          hasLayer: null !== CC,
          hasCandidates: () => null !== CC && jo(CC.root),
          hybridCursorEngaged: null !== yo
        })
      },
      so = () => "hybrid" === xo() && So(),
      Zo = "pad-focused";
    var Uo = lC(5601),
      To = lC(6174);
    const Mo = "[data-pad-destructive]",
      Io = `${Mo}, [data-pad-back]`,
      eo = CC => ({
        rect: CC.getBoundingClientRect(),
        destructive: CC.matches(Mo),
        closes: null !== CC.closest("[data-pad-close-button]"),
        unavailable: CC.matches("[data-pad-unavailable]")
      }),
      qo = CC => {
        let {
          destructive: DC,
          closes: lC,
          unavailable: oC
        } = CC;
        return DC ? lC ? 2 : 3 : oC ? 1 : 0
      },
      to = CC => {
        let DC = -1;
        for (let lC = 0; lC < CC.length; lC++) {
          if (DC < 0) {
            DC = lC;
            continue
          }
          const oC = CC[lC],
            aC = CC[DC];
          qo(oC) === qo(aC) ? jl(oC.rect, aC.rect) < 0 && (DC = lC) : qo(oC) < qo(aC) && (DC = lC)
        }
        return DC
      },
      Fo = "[data-pad-tabs]",
      Jo = "[data-pad-tab]",
      Oo = (CC, DC) => {
        const lC = CC.querySelector(`${Jo}[data-pad-selected='true']`);
        return lC && DC.includes(lC) ? lC : null
      },
      Vo = (CC, DC) => {
        let lC = DC;
        for (let oC = DC.parentElement; oC && !oC.contains(CC); oC = oC.parentElement) lC = oC;
        return lC
      };
    class Ho {
      constructor() {
        this.contentReturn = null
      }
      redirect(CC, DC, lC, oC) {
        var aC, PC;
        const AC = CC.closest(Fo),
          KC = DC.closest(Fo);
        var LC;
        if (KC && KC !== AC) return AC || (this.contentReturn = new WeakRef(CC)), null !== (LC = Oo(KC, lC)) && void 0 !== LC ? LC : DC;
        if (!AC || KC) return DC;
        const vC = Vo(CC, DC),
          bC = null === (aC = this.contentReturn) || void 0 === aC ? void 0 : aC.deref();
        return bC && vC.contains(bC) && lC.includes(bC) ? bC : null !== (PC = this.pickRegionStart(vC, BC(DC, "y", oC), lC)) && void 0 !== PC ? PC : DC
      }
      findTabContent(CC, DC, lC) {
        const oC = CC.closest(Fo);
        if (!oC || !CC.matches(Jo) || oC.contains(DC)) return null;
        const aC = DC.closest(Fo);
        if (aC && Number(aC.dataset.padTabs) <= Number(oC.dataset.padTabs)) return null;
        const PC = Vo(CC, DC);
        return lC.some((CC => PC.contains(CC) && !CC.closest(Io))) || !DC.closest(Io) ? PC : null
      }
      pickContentStart(CC, DC, lC) {
        return this.contentReturn = null, this.pickRegionStart(CC, BC(CC, "y", lC), DC)
      }
      pickReplacedContentStart(CC, DC, lC, oC) {
        if (!DC.contains(CC)) return null;
        const aC = Vo(DC, CC),
          PC = lC.filter((CC => DC.contains(CC) && !aC.contains(CC) && !CC.closest(Io)));
        return 0 === PC.length ? null : (this.contentReturn = null, this.pickRegionStart(DC, BC(PC[0], "y", oC), PC))
      }
      backToStrip(CC, DC, lC) {
        if (CC.closest(Fo)) return null;
        const oC = el(lC);
        for (const aC of lC.querySelectorAll(Fo)) {
          if (Number(aC.dataset.padTabs) <= 1 || aC === oC) continue;
          const PC = Oo(aC, DC),
            AC = PC ? Vo(CC, aC).parentElement : null;
          if (PC && AC && AC !== lC && lC.contains(AC)) return this.contentReturn = new WeakRef(CC), PC
        }
        return null
      }
      pickRegionStart(CC, DC, lC) {
        const oC = MC(DC),
          aC = CC => {
            const DC = lC.filter((DC => CC.contains(DC) && !DC.closest(Fo) && IC(DC.getBoundingClientRect(), oC))),
              aC = to(DC.map(eo));
            return aC >= 0 ? DC[aC] : null
          };
        for (const PC of (0, NC.h)(CC)) {
          const CC = aC(PC);
          if (CC) return CC
        }
        for (const PC of CC.querySelectorAll(Fo)) {
          const CC = Oo(PC, lC);
          if (CC) return CC
        }
        return aC(CC)
      }
    }
    const Wo = "[data-pad-default-focus], .Dropdown-option.is-selected",
      mo = ".Dropdown-root.is-open > .Dropdown-menu",
      fo = "[data-pad-no-step-in]",
      Go = "[data-pad-tabs]",
      go = "[data-pad-press-area]",
      zo = CC => {
        let DC = CC;
        for (let lC = 0; DC && lC <= 4; lC++, DC = DC.parentElement) {
          const lC = DC.querySelector(".CircleInfo");
          if (lC) return DC === CC || DC.querySelectorAll(NC.d).length <= 1 ? lC : null;
          if (DC !== CC && DC.querySelectorAll(NC.d).length > 1) return null
        }
        return null
      },
      Yo = (CC, DC, lC) => {
        (0, WC.s)(CC, DC, lC);
        const oC = null !== CC && void 0 !== CC && CC.isConnected ? zo(CC) : null,
          aC = zo(DC);
        oC !== aC && (0, WC.s)(oC, aC, aC ? (0, WC.E)(aC) : lC, {
          leaveBelow: CC,
          enterBelow: DC
        })
      },
      No = CC => CC.getBoundingClientRect(),
      po = (CC, DC, lC) => {
        const oC = new Set(lC);
        for (let aC = CC; aC; aC = aC === DC ? null : aC.parentElement)
          if (oC.has(aC)) return aC;
        return null
      },
      Ca = (CC, DC) => !CC.root || CC.root === DC || DC.matches(mo) && CC.root.contains(DC);
    const Da = new class {
      constructor() {
        this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new Do, this.tabStripNav = new Ho, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepeatKey = null, this.confirmRepeated = !1, this.confirmRepeat = (0, rC.e)(QC.x), this.dpadRepeats = new Map(QC.E.map((CC => [CC, (0, rC.e)(QC.H)]))), this.stickRepeat = new QC.d((0, rC.e)(QC.eb)), this.lastRefocusCheckMs = -1 / 0, this.enteredLayerAtMs = 0, this.lastFocusedCentre = null, this.lastActivatedKey = null, this.lastActivated = null, this.lastActivatedAtMs = -1 / 0, this.pendingFocus = null, this.tabOpenWait = null, this.retryMove = null, this.scrollRemainder = {
          x: 0,
          y: 0
        }, this.wasActive = !1, this.layerKind = null, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.listeners = new Set, this.dropdownLayers = new WeakMap, this.dropdownLayerCounter = 0
      }
      install() {
        const CC = cC.c.register({
            name: "focus",
            isActive: () => (0, kC.k)() && "focus" === Bo(),
            onFrame: CC => {
              this.onFrame(CC)
            },
            onDeactivate: () => {
              this.deactivate()
            },
            wakePressActs: CC => (0, cC.d)(CC) || CC === (0, bC.i)("menuConfirm") && (0, WC.L)((0, kC.e)())
          }),
          DC = (0, oo.l)((CC => {
            const DC = (0, oo.p)(CC);
            null === CC.memoryKey && this.memory.forget(DC), DC === this.layerKey && (this.layerKey = null)
          }));
        let lC = -1 / 0;
        const oC = AC.d.onFrame((CC => {
            (0, kC.k)() || CC.timestampMs - lC < 100 || (lC = CC.timestampMs, co())
          })),
          aC = CC => {
            CC.isTrusted && CC.target instanceof Element && AC.d.getActivePad() && this.noteChosenStop(CC.target)
          };
        return document.addEventListener("click", aC, !0), () => {
          CC(), DC(), oC(), document.removeEventListener("click", aC, !0), this.deactivate()
        }
      }
      noteChosenStop(CC) {
        var DC, lC;
        const oC = co();
        if (!oC || !oC.root.contains(CC)) return;
        const aC = null !== (DC = null === (lC = CC.closest(".Dropdown-root")) || void 0 === lC ? void 0 : lC.querySelector(".Dropdown-control")) && void 0 !== DC ? DC : CC,
          PC = po(aC, oC.root, this.getEnabledCandidates(oC.root));
        if (!PC) return;
        const AC = (0, oo.p)(oC.layer);
        AC === this.layerKey && oC.root === this.layerRoot || this.beginLayer(oC, AC), this.wasActive ? this.setFocus(PC, {
          scroll: !1,
          byUser: !0
        }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = PC, this.lastFocusedCentre = (0, WC.E)(PC), this.rememberFocus(PC), this.notify())
      }
      getFocused() {
        return this.focused
      }
      isActive() {
        return this.wasActive
      }
      onChange(CC) {
        return this.listeners.add(CC), () => {
          this.listeners.delete(CC)
        }
      }
      notify() {
        for (const CC of this.listeners) CC()
      }
      deactivate() {
        var CC;
        if (this.wasActive) {
          this.wasActive = !1, this.layerKind = null, this.confirmPressedOn = null, this.retryMove = null, this.pendingFocus = null;
          for (const CC of this.dpadRepeats.values()) CC.reset();
          this.stickRepeat.reset(), null !== (CC = this.focused) && void 0 !== CC && CC.isConnected && Yo(this.focused, null, (0, WC.E)(this.focused)), this.notify()
        }
      }
      setFocus(CC) {
        var DC;
        let {
          scroll: lC = !0,
          byUser: oC = !1
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (oC && (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1), CC === this.focused) return;
        const aC = null !== (DC = this.focused) && void 0 !== DC && DC.isConnected ? this.focused : null;
        if (this.focused = CC, CC) {
          lC && (CC.classList.add(Zo), CC.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: "instant"
          })), oC && ((CC, DC) => {
            const lC = DC.closest("[data-pad-friends-column]");
            lC && CC && !lC.contains(CC) && (Vl = new WeakRef(CC))
          })(aC, CC);
          const DC = (0, WC.E)(CC);
          this.lastFocusedCentre = DC, this.movedInLayer && this.rememberFocus(CC), Yo(aC, CC, DC), "false" === CC.getAttribute("aria-pressed") && CC.closest("[data-pad-select-on-focus]") && (0, WC.e)(CC)
        } else aC && Yo(aC, null, (0, WC.E)(aC));
        this.notify()
      }
      rememberFocus(CC) {
        const DC = this.layerRoot;
        this.layerKey && DC && this.memory.remember(this.layerKey, CC, DC, (() => this.getEnabledCandidates(DC)))
      }
      noteCursorActivation(CC) {
        const DC = co();
        if (!DC || !DC.root.contains(CC)) return;
        const lC = this.getEnabledCandidates(DC.root),
          oC = new Set(lC);
        let aC = CC;
        for (; aC && !oC.has(aC);) aC = aC === DC.root ? null : aC.parentElement;
        if (!(aC instanceof HTMLElement)) return;
        const PC = (0, oo.p)(DC.layer);
        this.memory.enter(PC), this.memory.remember(PC, aC, DC.root, (() => lC))
      }
      notePageEnteredByCursor(CC) {
        return this.memory.enter(CC)
      }
      recallStop(CC, DC) {
        return this.findRemembered(CC, DC)
      }
      focusWhenFound(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500,
          lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.pendingFocus = {
          find: CC,
          untilMs: performance.now() + DC,
          holdWhile: lC
        }
      }
      getEnabledCandidates(CC) {
        return (0, NC.f)(CC).filter((CC => !(0, NC.t)(CC)))
      }
      onFrame(CC) {
        var DC;
        const lC = co();
        if (!lC) return;
        const oC = null !== (DC = this.findOpenDropdown(lC)) && void 0 !== DC ? DC : lC,
          aC = performance.now(),
          PC = (0, oo.p)(oC.layer);
        if (PC !== this.layerKey || oC.root !== this.layerRoot) {
          const DC = this.focused;
          if (null !== this.layerKey && oC.root === this.layerRoot && DC && (0, NC.r)(DC, oC.root)) this.continueLayer(PC, DC), this.wasActive || this.resume(oC.root, aC);
          else {
            const DC = !this.wasActive && !CC.wokeDevice,
              AC = "death" === this.layerKind || DC,
              KC = this.enterLayer(oC, PC);
            "popup" !== oC.layer.kind || oC !== lC || KC ? "menu" === oC.layer.kind && AC && "inGame" === LC.e.get("gameState") && !(0, Al.i)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = aC + Uo.b) : (this.pressGuardExtends = DC, this.pressGuardUntilMs = aC + (DC ? Uo.b : AC ? 500 : 250))
          }
        } else this.wasActive || this.resume(oC.root, aC);
        if (this.layerKind = oC.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), CC.wokeDevice && this.focusPointedStop(oC.root), this.validateFocus(oC, aC), aC < this.pressGuardUntilMs && this.pressGuardExtends && (CC.wasPressed((0, bC.i)("menuConfirm")) || CC.wasPressed((0, bC.i)("menuBack"))) && (this.pressGuardUntilMs = aC + Uo.b), aC >= this.pressGuardUntilMs && this.handleButtons(CC, oC)) return;
        const AC = "hybrid" === xo();
        if (AC && (CC => {
            const DC = ko();
            return DC !== Eo && (Eo = DC, Ro.lock()), Ro.update(CC, (0, hC.k)().moveDeadzone)
          })(CC.leftStick)) return KC = this.getHandoff(), Xo = Qo(KC), yo = ko(), void cC.c.handOffHeldInput();
        var KC;
        this.handleDirections(CC, oC, aC, !AC), this.handleScroll(CC, oC)
      }
      findOpenDropdown(CC) {
        const DC = CC.root.querySelector(mo);
        if (!DC || !(0, NC.n)(DC)) return null;
        let lC = this.dropdownLayers.get(DC);
        return lC || (this.dropdownLayerCounter++, lC = {
          id: `dropdown-${this.dropdownLayerCounter}`,
          kind: CC.layer.kind,
          getRoot: () => DC,
          close: () => {
            (0, WC.o)(DC)
          },
          memoryKey: null
        }, this.dropdownLayers.set(DC, lC)), {
          layer: lC,
          root: DC,
          order: CC.order
        }
      }
      focusPointedStop(CC) {
        const DC = (0, kC.e)(),
          lC = DC ? document.elementFromPoint(DC.x, DC.y) : null;
        if (!lC || !CC.contains(lC)) return;
        const oC = po(lC, CC, this.getEnabledCandidates(CC));
        oC && this.setFocus(oC, {
          scroll: !1,
          byUser: !0
        })
      }
      enterLayer(CC, DC) {
        const lC = this.beginLayer(CC, DC),
          oC = wo();
        return oC && Ca(oC, CC.root) ? (this.takeOver(CC.root, oC, this.enteredLayerAtMs), lC) : (this.restoreLayerFocus(CC.root, lC), lC)
      }
      beginLayer(CC, DC) {
        return this.layerKey = DC, this.layerRoot = CC.root, this.lastActivatedKey = null, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoreOnFocusLoss = !1, this.retryMove = null, this.pendingFocus = null, this.confirmPressedOn = null, this.lastRefocusCheckMs = -1 / 0, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.enteredLayerAtMs = performance.now(), this.lastFocusedCentre = null, this.memory.enter(DC)
      }
      restoreLayerFocus(CC, DC) {
        const lC = DC && this.layerKey ? this.findRemembered(CC, this.layerKey) : null;
        this.restoredFromMemory = null !== lC, this.setFocus(null !== lC && void 0 !== lC ? lC : this.pickInitial(CC, {
          waitForContent: !0
        }))
      }
      continueLayer(CC, DC) {
        this.layerKey = CC;
        const lC = this.memory.enter(CC);
        this.restoreOnFocusLoss = lC, this.movedInLayer && !lC && this.rememberFocus(DC)
      }
      resume(CC, DC) {
        var lC;
        const oC = wo();
        oC && Ca(oC, CC) ? this.takeOver(CC, oC, DC) : null !== (lC = this.focused) && void 0 !== lC && lC.isConnected && Yo(null, this.focused, (0, WC.E)(this.focused))
      }
      pickPreferred(CC) {
        var DC;
        return null !== (DC = this.layerKey ? this.findRemembered(CC, this.layerKey) : null) && void 0 !== DC ? DC : this.pickInitial(CC, {
          waitForContent: !0
        })
      }
      findRemembered(CC, DC) {
        return this.memory.has(DC) ? this.memory.recall(DC, this.getEnabledCandidates(CC)) : null
      }
      getHandoff() {
        var CC, DC, lC;
        const oC = null !== (CC = this.focused) && void 0 !== CC && CC.isConnected ? this.focused : null,
          aC = null !== (DC = this.layerRoot) && void 0 !== DC && DC.isConnected ? this.layerRoot : null;
        return {
          point: oC ? (0, WC.E)(oC) : null !== (lC = this.lastFocusedCentre) && void 0 !== lC ? lC : this.getLayerStartPoint(aC),
          element: oC,
          direction: null
        }
      }
      getLayerStartPoint(CC) {
        if (!CC) return {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2
        };
        const DC = this.pickInitial(CC, {
          includeDisabled: !0
        });
        return (0, WC.E)(null !== DC && void 0 !== DC ? DC : CC)
      }
      takeOver(CC, DC, lC) {
        const {
          element: oC,
          direction: aC,
          point: PC
        } = DC, AC = oC instanceof HTMLElement && (0, NC.r)(oC, CC) ? oC : null;
        if (!aC) {
          const DC = this.focused;
          return AC ? this.setFocus(AC, {
            scroll: !1,
            byUser: !0
          }) : this.focusNearest(CC, PC), void(this.focused && this.focused === DC && this.focused.isConnected && Yo(null, this.focused, (0, WC.E)(this.focused)))
        }
        if (this.dpadRepeats.get(aC).update(!0, lC), AC) return this.setFocus(AC, {
          scroll: !1,
          byUser: !0
        }), void this.move(CC, aC, lC, !0);
        const KC = this.getEnabledCandidates(CC),
          LC = KC.map(No),
          vC = Rl(new DOMRect(PC.x, PC.y, 0, 0), LC, aC),
          bC = vC >= 0 ? vC : ul(PC, LC);
        this.setFocus(bC >= 0 ? KC[bC] : this.pickInitial(CC), {
          byUser: !0
        })
      }
      focusNearest(CC, DC) {
        const lC = this.getEnabledCandidates(CC),
          oC = ul(DC, lC.map(No));
        this.setFocus(oC >= 0 ? lC[oC] : this.pickInitial(CC), {
          byUser: !0
        })
      }
      pickDefault(CC) {
        let {
          includeDisabled: DC = !1,
          exclude: lC = null
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const oC = [...CC.querySelectorAll(Wo)].filter((oC => (null === lC || void 0 === lC || !lC.has(oC)) && (DC ? (0, NC.x)(oC, CC) : (0, NC.r)(oC, CC)))),
          aC = to(oC.map(eo));
        return aC >= 0 ? oC[aC] : null
      }
      pickNewAreaStart(CC, DC) {
        const lC = [...CC.querySelectorAll(go)].filter(NC.n);
        for (const oC of [...(0, NC.h)(CC), ...lC]) {
          if (DC.has(oC)) continue;
          const CC = this.getEnabledCandidates(oC),
            lC = to(CC.map(eo));
          if (lC >= 0) return CC[lC]
        }
        return null
      }
      pickInitial(CC) {
        let {
          includeDisabled: DC = !1,
          waitForContent: lC = !1,
          enteredAtMs: oC = this.enteredLayerAtMs
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const aC = this.pickDefault(CC, {
          includeDisabled: DC
        });
        if (aC) return aC;
        const PC = CC => DC ? (0, NC.f)(CC) : this.getEnabledCandidates(CC);
        let AC = [];
        for (const hC of (0, NC.h)(CC))
          if (AC = PC(hC), AC.length > 0) break;
        if (0 === AC.length) {
          if (lC && performance.now() - oC < 1e4 && (0, NC.m)(CC)) return null;
          AC = PC(CC)
        }
        const KC = AC.map(No),
          LC = MC(null),
          vC = AC.filter(((CC, DC) => IC(KC[DC], LC))),
          bC = vC.length > 0 ? vC : AC,
          cC = to(bC.map(eo));
        return cC >= 0 ? bC[cC] : null
      }
      validateFocus(CC, DC) {
        if (this.pendingFocus) {
          var lC, oC;
          const aC = this.pendingFocus.find();
          if (aC && (0, NC.r)(aC, CC.root)) return this.pendingFocus = null, void this.setFocus(aC, {
            byUser: !0
          });
          DC > this.pendingFocus.untilMs && (null === (lC = (oC = this.pendingFocus).holdWhile) || void 0 === lC || !lC.call(oC)) && (this.pendingFocus = null)
        }
        const aC = this.focused,
          PC = !!aC && (0, NC.r)(aC, CC.root);
        if (!(!PC && aC && aC === this.lastActivated && DC - this.lastActivatedAtMs < 5e3 && CC.root.contains(aC) && (0, NC.n)(aC) && (0, NC.t)(aC))) {
          if (!PC && this.restoreOnFocusLoss && this.layerKey) return this.restoreOnFocusLoss = !1, this.movedInLayer = !1, this.scrolledInLayer = !1, this.enteredLayerAtMs = DC, void this.restoreLayerFocus(CC.root, !0);
          if ((!PC || !this.movedInLayer && !this.scrolledInLayer) && !(DC - this.lastRefocusCheckMs < (PC ? 200 : 50)))
            if (this.lastRefocusCheckMs = DC, PC) {
              const lC = DC - this.enteredLayerAtMs < 15e3 ? this.pickPreferred(CC.root) : null,
                oC = null !== lC && void 0 !== lC ? lC : this.restoredFromMemory ? null : this.pickDefault(CC.root);
              oC && oC !== aC && this.setFocus(oC)
            } else {
              if (this.lastFocusedCentre && this.movedInLayer) {
                const DC = this.pendingFocus;
                return this.focusNearest(CC.root, this.lastFocusedCentre), void(this.pendingFocus = DC)
              }
              this.setFocus(this.pickPreferred(CC.root))
            }
        }
      }
      handleButtons(CC, DC) {
        if (CC.wasPressed((0, bC.i)("menuToggleCursor"))) return no(this.getHandoff()), !0;
        if (CC.wasPressed((0, bC.i)("menuBack"))) {
          const CC = (0, WC.o)(DC.root);
          return CC ? this.setFocus(CC, {
            byUser: !0
          }) : Hl(this, DC.root) || ((0, WC.h)(DC.root) ? this.returnToOpener(DC.root) : this.backToStrip(DC.root) || ho()), !0
        }
        const lC = (0, bC.i)("menuConfirm");
        var oC, aC;
        CC.wasPressed(lC) && (this.confirmPressedOn = this.focused, this.confirmRepeatKey = null !== (oC = null === (aC = this.focused) || void 0 === aC ? void 0 : aC.getAttribute("data-pad-repeat")) && void 0 !== oC ? oC : null, this.confirmRepeated = CC.wokeDevice, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now()));
        if (CC.wasReleased(lC)) {
          const CC = this.confirmPressedOn;
          if (this.confirmPressedOn = null, CC && !this.confirmRepeated && CC === this.focused && CC.isConnected && !(0, NC.t)(CC)) {
            const lC = CC.matches("[data-pad-tab]") ? CC.closest(Go) : null;
            lC ? this.enterTab(CC, lC, DC.root, performance.now()) : this.activate(CC)
          }
          return !0
        }
        return this.repeatConfirm(CC, lC), pl(this, CC, DC)
      }
      repeatConfirm(CC, DC) {
        const lC = this.confirmPressedOn;
        lC && null !== this.confirmRepeatKey && CC.isHeld(DC) && (lC === this.focused && lC.isConnected && !(0, NC.t)(lC) && lC.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? lC.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.confirmRepeated = !0, this.activate(lC)) : this.confirmRepeatKey = null)
      }
      backToStrip(CC) {
        const DC = this.focused;
        if (!(0, hC.k)().menuBackToCategories) return !1;
        const lC = null !== DC && void 0 !== DC && DC.isConnected ? this.tabStripNav.backToStrip(DC, this.getEnabledCandidates(CC), CC) : null;
        return lC && this.setFocus(lC, {
          byUser: !0
        }), null !== lC
      }
      returnToOpener(CC) {
        const DC = this.lastActivatedKey;
        DC && (this.lastActivatedKey = null, this.focusWhenFound((() => {
          var lC;
          return null !== (lC = this.getEnabledCandidates(CC).find((CC => (0, WC.H)(CC) === DC))) && void 0 !== lC ? lC : null
        })))
      }
      activate(CC) {
        var DC;
        if ((0, To.c)(CC) || (0, WC.I)(CC)) return;
        this.lastActivatedKey = null !== (DC = (0, WC.H)(CC)) && void 0 !== DC ? DC : this.lastActivatedKey, this.lastActivated = CC, this.lastActivatedAtMs = performance.now(), this.rememberFocus(CC);
        const lC = this.layerRoot;
        if (lC) {
          const DC = new Set(lC.querySelectorAll(Wo)),
            oC = new Set(lC.querySelectorAll(`[data-pad-initial-area], ${go}`)),
            aC = this.lastActivatedAtMs;
          this.focusWhenFound((() => {
            var aC;
            return (0, NC.r)(CC, lC) ? null : null !== (aC = this.pickDefault(lC, {
              exclude: DC
            })) && void 0 !== aC ? aC : this.pickNewAreaStart(lC, oC)
          }), 5e3, (() => CC.isConnected && (0, NC.t)(CC) && performance.now() - aC < 6e4))
        }(0, WC.e)(CC), (0, WC.l)(CC)
      }
      handleDirections(CC, DC, lC, oC) {
        const aC = Ul(DC.layer.kind) ? (0, bC.i)("chat") : null;
        for (const KC of QC.E) {
          this.dpadRepeats.get(KC).update(CC.isHeld(KC), lC) && (KC !== aC || CC.wasPressed(KC)) && this.move(DC.root, KC, lC, !0)
        }
        const PC = oC ? (0, QC.m)(CC.leftStick, (0, hC.k)().moveDeadzone) : {
            x: 0,
            y: 0
          },
          AC = this.stickRepeat.update((0, QC.ib)(PC), lC);
        if (AC && this.move(DC.root, AC, lC, !0), this.retryMove && lC >= this.retryMove.atMs) {
          const {
            direction: CC
          } = this.retryMove;
          this.retryMove = null, this.move(DC.root, CC, lC, !1)
        }
      }
      move(CC, DC, lC, oC) {
        var aC;
        let PC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.pendingFocus && this.pendingFocus === (null === (aC = this.tabOpenWait) || void 0 === aC ? void 0 : aC.wait) && DC === this.tabOpenWait.direction) return;
        this.pendingFocus = null;
        const AC = this.focused;
        if (!AC || !AC.isConnected) {
          const DC = this.pickInitial(CC);
          return void(DC && this.setFocus(DC, {
            byUser: !0
          }))
        }
        const KC = "Left" === DC || "Right" === DC,
          LC = KC ? (0, To.c)(AC) : null;
        if (LC) return void LC.adjust("Left" === DC ? -1 : 1);
        const vC = CC => null !== CC.closest("[data-pad-friends-column]"),
          bC = vC(AC),
          cC = No(AC),
          hC = KC || AC.closest(Go) ? null : (CC => {
            const DC = new Map;
            return lC => {
              const oC = lC.closest(Go);
              if (!oC) return !1;
              let aC = DC.get(oC);
              if (void 0 === aC) {
                const lC = No(oC);
                aC = Xl(CC, lC) && (lC.right <= CC.left || lC.left >= CC.right), DC.set(oC, aC)
              }
              return aC
            }
          })(cC),
          kC = null !== AC.closest(fo),
          QC = this.getEnabledCandidates(CC).filter((CC => CC !== AC && (KC || vC(CC) === bC) && !(null !== hC && void 0 !== hC && hC(CC)) && (kC || !CC.closest(fo)))),
          rC = QC.map(No),
          yC = BC(AC, "y", CC),
          iC = MC(yC);
        if (!PC && !IC(cC, iC)) {
          const CC = QC.filter(((CC, DC) => IC(rC[DC], iC)));
          if (CC.length > 0) {
            const DC = {
              x: iC.left + iC.width / 2,
              y: iC.top + iC.height / 2
            };
            return void this.setFocus(CC[ul(DC, CC.map(No))], {
              byUser: !0
            })
          }
        }
        const XC = KC ? ((CC, DC, lC) => {
            const oC = No(CC),
              aC = CC.closest(Go),
              PC = aC ? No(aC) : null;
            return DC.map(((DC, AC) => {
              const KC = lC[AC];
              if (KC.bottom > oC.top && KC.top < oC.bottom) return !0;
              const LC = DC.closest(Go);
              if (aC && PC) return LC !== aC && (null !== LC || KC.bottom <= PC.top || KC.top >= PC.bottom);
              if (LC) return !Xl(oC, No(LC));
              let vC = CC;
              for (let lC = CC.parentElement; lC && !lC.contains(DC); lC = lC.parentElement) vC = lC;
              const bC = No(vC);
              return KC.right > bC.left && KC.left < bC.right
            }))
          })(AC, QC, rC) : void 0,
          RC = KC && !AC.closest(Go) ? (CC => CC.map((CC => !CC.closest(Io))))(QC) : void 0,
          EC = ((CC, DC) => {
            const lC = [];
            for (let aC = CC; aC; aC = aC.parentElement) lC.push(aC);
            const oC = new Map;
            return lC.forEach(((CC, DC) => {
              oC.set(CC, lC.length - 1 - DC)
            })), DC.map((CC => {
              for (let DC = CC; DC; DC = DC.parentElement) {
                const CC = oC.get(DC);
                if (void 0 !== CC) return CC
              }
              return -1
            }))
          })(AC, QC),
          xC = KC ? "x" : "y",
          nC = BC(AC, xC, CC);
        let wC = Rl(cC, rC, DC, EC, XC, RC);
        if (wC >= 0 && nC && !nC.contains(QC[wC])) {
          const CC = QC.flatMap(((CC, DC) => nC.contains(CC) ? [DC] : [])),
            lC = DC => DC && CC.map((CC => DC[CC])),
            oC = Rl(cC, CC.map((CC => rC[CC])), DC, CC.map((CC => EC[CC])), lC(XC), lC(RC));
          wC = oC >= 0 ? CC[oC] : wC
        }
        if (wC >= 0) return void this.moveTo(AC, QC[wC], QC, CC, DC, PC);
        if (!oC) return;
        const uC = "Right" === DC || "Down" === DC ? 1 : -1;
        if (nC && TC(nC, xC, uC)) {
          const CC = "y" === xC ? nC.clientHeight : nC.clientWidth;
          dC(nC, xC, uC * CC * .5), this.retryMove = {
            direction: DC,
            atMs: lC + 80
          }
        }
      }
      moveTo(CC, DC, lC, oC, aC, PC) {
        const AC = this.tabStripNav.findTabContent(CC, DC, lC);
        AC && "true" !== CC.dataset.padSelected ? this.openTab(CC, AC, oC, aC) : PC && !AC || this.setFocus(this.tabStripNav.redirect(CC, DC, lC, oC), {
          byUser: !0
        })
      }
      openTab(CC, DC, lC, oC) {
        const aC = DC.parentElement;
        (0, WC.e)(CC), this.focusWhenFound((() => "true" !== CC.dataset.padSelected ? null : DC.isConnected ? this.tabStripNav.pickContentStart(DC, this.getEnabledCandidates(lC), lC) : aC ? this.tabStripNav.pickReplacedContentStart(CC, aC, this.getEnabledCandidates(lC), lC) : null), 3e3), this.tabOpenWait = {
          wait: this.pendingFocus,
          direction: oC
        }
      }
      enterTab(CC, DC, lC, oC) {
        this.move(lC, (CC => {
          const DC = [...CC.querySelectorAll(Jo)].filter((DC => DC.closest(Fo) === CC));
          if (DC.length >= 2) {
            const CC = DC[0].getBoundingClientRect(),
              lC = DC[1].getBoundingClientRect();
            return Math.abs(lC.top - CC.top) > Math.abs(lC.left - CC.left) ? "Right" : "Down"
          }
          const lC = CC.getBoundingClientRect();
          return lC.height > lC.width ? "Right" : "Down"
        })(DC), oC, !1, !0), this.focused !== CC || this.pendingFocus || this.activate(CC)
      }
      handleScroll(CC, DC) {
        const lC = (0, QC.m)(CC.rightStick, .2);
        if (0 === lC.x && 0 === lC.y) return void(this.scrollRemainder = {
          x: 0,
          y: 0
        });
        const oC = CC.dtMs / 1e3;
        for (const PC of ["x", "y"]) {
          var aC;
          const CC = lC[PC];
          if (0 === CC) continue;
          const AC = null !== (aC = BC(this.focused, PC, DC.root)) && void 0 !== aC ? aC : ZC(DC.root, PC);
          if (!AC) continue;
          const KC = Math.sign(CC) * CC * CC * 1500 * oC + this.scrollRemainder[PC],
            LC = Math.trunc(KC);
          this.scrollRemainder[PC] = KC - LC, 0 !== LC && (dC(AC, PC, LC), this.scrolledInLayer = !0)
        }
      }
    };
    var la = lC(9628);
    var oa = lC(10122);
    const aa = {
        duration: 80,
        strongMagnitude: .2,
        weakMagnitude: .2,
        needsPadInUse: !1
      },
      Pa = {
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
    const Aa = new class {
        constructor(CC) {
          this.deps = CC, this.lastPlayedMs = {}, this.loggedFailure = !1, this.logFailure = CC => {
            this.loggedFailure || (this.loggedFailure = !0, console.warn("Controller vibration failed; further failures are not logged.", CC))
          }
        }
        play(CC, DC) {
          const lC = Pa[CC];
          if (!this.deps.isVibrationOn() || lC.needsPadInUse && !this.deps.isPadInUse()) return !1;
          const oC = this.lastPlayedMs[CC];
          if (void 0 !== oC && DC - oC < lC.minIntervalMs) return !1;
          const aC = this.deps.getActuator();
          if (!aC) return !1;
          this.lastPlayedMs[CC] = DC;
          const {
            duration: PC,
            strongMagnitude: AC,
            weakMagnitude: KC
          } = lC;
          try {
            aC.playEffect("dual-rumble", {
              duration: PC,
              strongMagnitude: AC,
              weakMagnitude: KC
            }).catch(this.logFailure)
          } catch (LC) {
            this.logFailure(LC)
          }
          return !0
        }
      }({
        getActuator: () => (CC => {
          const DC = null === CC || void 0 === CC ? void 0 : CC.vibrationActuator;
          return "function" === typeof(null === DC || void 0 === DC ? void 0 : DC.playEffect) ? DC : null
        })(AC.d.getActiveGamepad()),
        isVibrationOn: () => (0, hC.k)().vibration,
        isPadInUse: kC.k
      }),
      Ka = CC => {
        Aa.play(CC, performance.now())
      };
    var La = lC(9630),
      va = lC(4178),
      ba = lC(141),
      ca = lC(46),
      ha = lC(748);
    class ka {
      constructor(CC) {
        this.deps = CC
      }
      check() {
        let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const DC = this.deps.isPadActive() ? this.deps.getPadFamily() : null;
        if (!DC) return "skipped";
        const lC = CC ? this.deps.getVisitId() : this.deps.peekVisitId();
        return null === lC || this.deps.readReportedVisitId() === lC ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(lC), this.deps.Pc(DC, this.deps.getInputType()), "reported") : "notReady"
      }
    }
    const Qa = "controllerUsageReportedVisit";
    var ra = lC(1607),
      ya = lC(2004),
      ia = lC(728),
      Xa = lC(1692),
      Ra = lC(1386);
    const Ea = CC => ({
        translationKey: `controller:${CC}`
      }),
      xa = {
        A: "A",
        B: "B",
        X: "X",
        Y: "Y",
        LB: "LB",
        RB: "RB",
        LT: "LT",
        RT: "RT",
        View: Ea("padButtonView"),
        Menu: Ea("padButtonMenu"),
        LS: "L3",
        RS: "R3",
        Up: Ea("padButtonDpadUp"),
        Down: Ea("padButtonDpadDown"),
        Left: Ea("padButtonDpadLeft"),
        Right: Ea("padButtonDpadRight"),
        Home: Ea("padButtonHome"),
        LeftStick: Ea("padButtonLeftStick"),
        RightStick: Ea("padButtonRightStick")
      },
      na = {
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
          View: Ea("padButtonCreate"),
          Menu: Ea("padButtonOptions")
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
      wa = (CC, DC) => {
        var lC;
        const oC = null !== (lC = na[CC][DC]) && void 0 !== lC ? lC : xa[DC];
        return "string" === typeof oC ? oC : (0, aC.A)(Ra.e.get().getCurrentLanguageCode(), oC.translationKey)
      },
      ua = CC => {
        let {
          glyph: DC,
          family: lC,
          className: oC
        } = CC;
        const aC = (0, kC.F)(),
          PC = null !== lC && void 0 !== lC ? lC : aC,
          AC = (0, La.e)(PC, DC);
        return (0, FC.jsx)("span", {
          className: tC()("ControllerGlyph", oC),
          role: "img",
          "aria-label": wa(PC, DC),
          style: {
            "--pad-glyph-mask": `url(${AC})`,
            "--pad-glyph-aspect": (0, La.d)(PC, DC)
          }
        })
      };
    var ja = lC(2186);
    const Sa = CC => {
      let {
        action: DC
      } = CC;
      const {
        t: lC
      } = (0, aC.E)();
      switch (DC.kind) {
        case "reload":
          return (0, FC.jsx)("span", {
            children: lC("controller:gameplayReload")
          });
        case "specialAction":
          return null;
        case "customButton":
          return (0, FC.jsx)(ja.b, {
            text: DC.description ? [{
              icon: DC.icon
            }, ` ${DC.description}`] : [{
              icon: DC.icon
            }]
          });
        case "touchButton":
          return (0, FC.jsx)(ja.b, {
            text: DC.label
          })
      }
    };
    var Ba = lC(10130);
    const sa = CC => {
      let {
        hold: DC
      } = CC;
      return (0, FC.jsx)("div", {
        className: "DropStackFillTrack",
        style: {
          "--pad-drop-stack-hold": `${DC.holdMs}ms`
        },
        children: (0, FC.jsx)("div", {
          className: "DropStackFillBar"
        })
      }, DC.id)
    };
    var Za = lC(10141),
      Ua = lC(10145),
      Ta = lC(10154),
      da = lC(10139);
    const Ma = () => {
        const {
          gameState: CC
        } = (0, LC.n)(["gameState"]), DC = (0, kC.D)(), [oC, aC] = (0, eC.useState)(!1), [PC, AC] = (0, eC.useState)(!1);
        return (0, eC.useEffect)((() => {
          "inGame" === CC && aC(!0)
        }), [CC]), (0, eC.useEffect)((() => {
          if (!oC) return;
          let CC = null,
            DC = !1;
          return (ia.I ? Promise.all([lC.e(86), lC.e(106), lC.e(313), lC.e(216), lC.e(264), lC.e(252), lC.e(105)]).then((() => lC(43059))).then((CC => CC.startWasmPadGameplay)) : Promise.all([lC.e(86), lC.e(272), lC.e(271), lC.e(114), lC.e(90), lC.e(87), lC.e(88), lC.e(89), lC.e(212), lC.e(268), lC.e(92), lC.e(106), lC.e(261), lC.e(247), lC.e(113), lC.e(274), lC.e(213), lC.e(265), lC.e(137), lC.e(103), lC.e(91), lC.e(182), lC.e(183), lC.e(264), lC.e(262)]).then((() => lC(43177))).then((CC => CC.startPadGameplay))).then((lC => {
            DC || (CC = lC())
          })).catch((CC => {
            console.error("Pad gameplay failed to load", CC), DC || AC(!0)
          })), () => {
            var lC;
            DC = !0, null === (lC = CC) || void 0 === lC || lC()
          }
        }), [oC]), (0, eC.useEffect)((() => {
          PC && DC && (AC(!1), ra.NotificationProvider.showPromptPopup({
            title: "controller:gameplayLoadFailedTitle",
            subtitle: "controller:gameplayLoadFailedSubtitle",
            confirmText: "settingsMenu:reloadPagePopupConfirm",
            confirmTooltip: "",
            cancelText: "general:cancel",
            cancelTooltip: ""
          }).getResult().then((CC => {
            !0 === CC && (0, ya.reloadBloxd)()
          })))
        }), [PC, DC]), (0, FC.jsxs)(FC.Fragment, {
          children: [(0, FC.jsx)(Ia, {}), (0, FC.jsx)(ea, {}), (0, FC.jsx)(qa, {})]
        })
      },
      Ia = () => {
        const {
          t: CC
        } = (0, aC.E)(), DC = (0, kC.D)(), {
          gameState: lC,
          isUiHidden: oC
        } = (0, LC.n)(["gameState", "isUiHidden"]), {
          hideButtonHints: PC
        } = (0, hC.r)(), AC = (0, Ba.f)(), KC = (0, Ba.g)(), [vC, cC] = (0, eC.useState)(Ta.c);
        return (0, Xa.h)(da.l, cC), !DC || PC || oC || "inGame" !== lC || !AC && !vC ? null : (0, FC.jsxs)("div", {
          className: "PadActionHint SmallTextBold",
          children: [AC && (0, FC.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, FC.jsx)(ua, {
              glyph: (0, bC.i)("actionButton")
            }), (0, FC.jsx)(Sa, {
              action: AC
            }), KC && (0, FC.jsx)("span", {
              className: "PadActionHintMore",
              children: CC("controller:gameplayActionWheelHint")
            })]
          }), vC && (0, FC.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, FC.jsx)(ua, {
              glyph: (0, bC.i)("pickBlock")
            }), (0, FC.jsx)("span", {
              children: CC("controller:gameplayPickBlock")
            })]
          })]
        })
      },
      ea = () => {
        const {
          t: CC
        } = (0, aC.E)(), DC = (0, kC.D)(), {
          gameState: lC,
          isUiHidden: oC
        } = (0, LC.n)(["gameState", "isUiHidden"]), [PC, AC] = (0, eC.useState)(Za.d);
        return (0, Xa.h)(da.k, AC), DC && !oC && "inGame" === lC && PC ? (0, FC.jsxs)("div", {
          className: "PadDropStackFill SmallTextBold",
          children: [(0, FC.jsx)("span", {
            children: CC("controller:gameplayDropStack")
          }), (0, FC.jsx)(sa, {
            hold: PC
          })]
        }) : null
      },
      qa = () => {
        const {
          t: CC
        } = (0, aC.E)(), DC = (0, kC.D)(), {
          gameState: lC,
          isUiHidden: oC
        } = (0, LC.n)(["gameState", "isUiHidden"]), {
          hideButtonHints: PC
        } = (0, hC.r)(), [AC, KC] = (0, eC.useState)(Ua.e);
        return (0, Xa.h)(da.i, KC), DC && !oC && "inGame" === lC && AC ? (0, FC.jsxs)("div", {
          className: "PadAttackLatchedHint SmallTextBold",
          children: [!PC && (0, FC.jsx)(ua, {
            glyph: (0, bC.i)("attack")
          }), (0, FC.jsx)("span", {
            children: CC("controller:gameplayAttackLatched")
          })]
        }) : null
      };
    var ta = lC(10156),
      Fa = lC(2238),
      Ja = lC(3564),
      Oa = lC(9608);
    const Va = CC => CC && !(0, ta.c)(Fa.d.get("shopInfo")),
      Ha = () => {
        const CC = "inGame" === (0, LC.n)(["gameState"]).gameState;
        return (0, Ja.f)("shopInfo", (() => {
          (0, Oa.i)(Va(CC))
        })), (0, eC.useEffect)((() => {
          (0, Oa.i)(Va(CC))
        }), [CC]), null
      },
      Wa = () => {
        const {
          t: CC
        } = (0, aC.E)(), {
          hideButtonHints: DC
        } = (0, hC.r)();
        (0, kC.F)();
        const lC = (0, tD.h)();
        return (0, eC.useEffect)((() => (() => {
          const CC = cC.c.register({
              name: "inventory",
              isActive: al.isActive,
              onFrame: al.onFrame,
              onDeactivate: al.onDeactivate,
              wakePressActs: al.wakePressActs
            }),
            DC = CC => {
              al.noteRealPointer(CC), al.shouldBlockRealPointer(CC) && CC.stopPropagation()
            };
          for (const AC of Pl) window.addEventListener(AC, DC, !0);
          const lC = (0, YC.j)((() => {
              "inventory" !== cC.c.getActiveConsumerName() && al.forgetSurface()
            })),
            oC = CC => {
              const DC = CC.target;
              (0, kC.k)() && (0, GC.l)(DC) && DC.closest(xD) && (0, YC.h)() && (0, YC.r)(DC)
            };
          document.addEventListener("focusout", oC, !0);
          const {
            invalidate: aC,
            onScroll: PC
          } = al.targets;
          return document.addEventListener("scroll", PC, !0), window.addEventListener("resize", aC), () => {
            CC(), lC();
            for (const CC of Pl) window.removeEventListener(CC, DC, !0);
            document.removeEventListener("scroll", PC, !0), document.removeEventListener("focusout", oC, !0), window.removeEventListener("resize", aC), al.targets.disconnect()
          }
        })()), []), (0, FC.jsxs)(FC.Fragment, {
          children: [(0, FC.jsx)(HC, {
            placer: al.ring,
            className: "InventorySlotCursorRing"
          }), lC.showing && !DC && (0, FC.jsx)("div", {
            className: "InventorySlotCursorHints SmallTextBold",
            children: zC(lC).map((DC => {
              let {
                actions: oC,
                labelKey: aC
              } = DC;
              return (0, FC.jsxs)("div", {
                className: "InventorySlotCursorHint",
                children: [oC.map((CC => (0, FC.jsx)(ua, {
                  glyph: (0, bC.i)(CC)
                }, CC))), (0, FC.jsx)("span", {
                  children: CC(`controller:${aC}`)
                }), "inventoryDrop" === aC && lC.dropStackHold && (0, FC.jsx)(sa, {
                  hold: lC.dropStackHold
                })]
              }, aC)
            }))
          })]
        })
      },
      ma = [{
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
      fa = CC => Array.from(CC).map((CC => ({
        type: "char",
        char: CC,
        width: 1
      }))),
      Ga = function(CC) {
        return {
          type: "command",
          command: CC,
          width: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1
        }
      },
      ga = [Ga("page", 2), Ga("otherPage"), Ga("caretLeft"), Ga("space", 3), Ga("caretRight"), Ga("close", 1.5), Ga("submit", 1.5)],
      za = [Ga("page", 2), Ga("otherPage"), Ga("caretLeft"), Ga("space", 2), Ga("caretRight"), Ga("newline"), Ga("close", 1.5), Ga("submit", 1.5)],
      Ya = [
        [...fa("1234567890"), Ga("backspace")], fa("qwertyuiop/"), fa("asdfghjkl'?"), [Ga("shift", 2), ...fa("zxcvbnm,.")]
      ],
      Na = [
        [...fa("1234567890"), Ga("backspace")], fa("!@#$%^&*()/"), fa('-_=+[]{};:"'), fa("~`|\\<>'\u20ac\xa3,.")
      ],
      pa = {
        letters: Ya,
        accents: [
          [...fa("1234567890"), Ga("backspace")], fa("\xe1\xe9\xed\xf3\xfa\xe0\xe8\xec\xf2\xf9\xf1"), fa("\xe2\xea\xee\xf4\xfb\xe4\xeb\xef\xf6\xfc\xe7"), [Ga("shift", 2), ...fa("\xe3\xf5\xdf\u0153\u011f\u015f\u0131\xbf\xa1")]
        ],
        symbols: Na
      },
      CP = new Set(["de", "es", "fr", "it", "nl", "pt", "pt-BR", "tr", "vi"]),
      DP = (CC, DC) => "letters" === CC ? DC ? {
        page: "accents",
        otherPage: "symbols"
      } : {
        page: "symbols",
        otherPage: "accents"
      } : {
        page: "letters",
        otherPage: "accents" === CC ? "symbols" : "accents"
      },
      lP = function(CC, DC) {
        const lC = ((CC, DC) => [...pa[CC], DC ? za : ga])(CC, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
        if (0 === DC) return lC;
        const oC = Math.min(2, oP(lC[0]) / DC);
        return [Array.from({
          length: DC
        }, ((CC, DC) => ({
          type: "phrase",
          phraseIndex: DC,
          width: oC
        }))), ...lC]
      },
      oP = CC => CC.reduce(((CC, DC) => CC + DC.width), 0),
      aP = CC => Math.max(...CC.map(oP)),
      PP = (CC, DC) => {
        const lC = CC[DC.row];
        let oC = (aP(CC) - oP(lC)) / 2;
        for (let aC = 0; aC < DC.col; aC++) oC += lC[aC].width;
        return oC + lC[DC.col].width / 2
      },
      AP = (CC, DC, lC) => {
        let oC = 0,
          aC = 1 / 0;
        for (let PC = 0; PC < CC[DC].length; PC++) {
          const AC = Math.abs(PP(CC, {
            row: DC,
            col: PC
          }) - lC);
          AC < aC - 1e-9 && (oC = PC, aC = AC)
        }
        return oC
      },
      KP = (CC, DC) => {
        const lC = Math.max(0, Math.min(CC.length - 1, DC.row));
        return {
          row: lC,
          col: Math.max(0, Math.min(CC[lC].length - 1, DC.col))
        }
      },
      LP = (CC, DC, lC) => "once" === CC && DC - lC <= 400 ? "caps" : "off" === CC ? "once" : "off",
      vP = (CC, DC) => "once" === CC && (CC => CC.toLowerCase() !== CC.toUpperCase())(DC) ? "off" : CC,
      bP = (CC, DC, lC) => {
        if ("symbols" === DC || "off" === lC) return CC;
        const oC = CC.toUpperCase();
        return 1 === oC.length ? oC : CC
      };
    var cP = lC(10043),
      hP = lC(10168);
    const kP = {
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
      QP = ["RA", "nameTag"],
      rP = CC => {
        const DC = CC.target instanceof HTMLTextAreaElement && !QP.includes(CC.kind);
        return lP(CC.page, "chat" === CC.kind ? hP.e.length : 0, DC)
      },
      yP = CC => {
        const DC = CC.getBoundingClientRect(),
          lC = window.innerHeight,
          oC = DC.top + DC.height / 2 < lC / 2 ? "bottom" : "top",
          aC = "bottom" === oC ? lC - DC.bottom - 6 : DC.top - 6;
        return {
          placement: oC,
          maxHeightPx: Math.min(.46 * lC, Math.max(.3 * lC, aC))
        }
      },
      iP = CC => {
        (0, Bl.e)(CC) ? (0, Bl.b)().close(): (Da.noteChosenStop(CC), CC.blur())
      };
    class XP {
      constructor(CC) {
        this.host = CC, this.lastShiftPressMs = -1 / 0, this.phraseTexts = [], this.phrasesFill = !1
      }
      setPhraseRow(CC, DC) {
        this.phraseTexts = CC, this.phrasesFill = DC
      }
      pressKey(CC) {
        const DC = this.host.getState(),
          lC = rP(DC),
          oC = lC[CC.row][CC.col];
        this.host.setState({
          ...DC,
          focus: CC,
          preferredX: PP(lC, CC)
        }), "char" === oC.type ? this.typeChar(oC.char) : "command" === oC.type ? this.runCommand(oC.command) : this.sendPhrase(oC.phraseIndex)
      }
      runCommand(CC) {
        const DC = this.host.getState();
        switch (CC) {
          case "backspace":
            (0, GC.e)(DC.target);
            break;
          case "space":
            (0, GC.i)(DC.target, " ");
            break;
          case "newline":
            (0, GC.i)(DC.target, "\n");
            break;
          case "caretLeft":
            (0, GC.o)(DC.target, -1);
            break;
          case "caretRight":
            (0, GC.o)(DC.target, 1);
            break;
          case "shift": {
            const CC = performance.now();
            this.host.setState({
              ...DC,
              shift: LP(DC.shift, CC, this.lastShiftPressMs)
            }), this.lastShiftPressMs = CC;
            break
          }
          case "page":
          case "otherPage": {
            const lC = DP(DC.page, DC.accentsFirst)[CC];
            this.host.setState({
              ...DC,
              page: lC,
              focus: KP(rP({
                ...DC,
                page: lC
              }), DC.focus)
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
            (0, Bl.e)(DC.target) && (0, Bl.b)().selectNextChannel()
        }
      }
      submit() {
        var CC, DC;
        const {
          target: lC
        } = this.host.getState();
        this.host.hide(), (0, Bl.e)(lC) ? (0, Bl.b)().submit() : (Da.noteChosenStop(lC), null === (CC = (DC = (0, Bl.d)(lC)).submit) || void 0 === CC || CC.call(DC), document.activeElement === lC && lC.blur())
      }
      close() {
        const {
          target: CC
        } = this.host.getState();
        this.host.hide(), iP(CC)
      }
      typeChar(CC) {
        const {
          target: DC,
          page: lC,
          shift: oC
        } = this.host.getState();
        (0, GC.i)(DC, bP(CC, lC, oC)), this.host.setState({
          ...this.host.getState(),
          shift: vP(oC, CC)
        })
      }
      sendPhrase(CC) {
        if (this.phrasesFill) {
          const {
            target: DC
          } = this.host.getState(), lC = this.phraseTexts[CC];
          lC && (DC.setSelectionRange(0, DC.value.length), (0, GC.i)(DC, lC))
        } else hP.f.claim(performance.now()) && (this.host.hide(), (0, Bl.b)().sendLine(this.phraseTexts[CC]))
      }
    }
    var RP = lC(10070);
    const EP = {
        initialDelayMs: 380,
        intervalMs: 85
      },
      xP = {
        initialDelayMs: 400,
        intervalMs: 55
      };
    class nP {
      constructor(CC, DC) {
        this.host = CC, this.editor = DC, this.lastDirection = null, this.navRepeat = new QC.d((0, rC.e)(EP)), this.commandRepeats = new Map(ma.filter((CC => {
          let {
            repeats: DC
          } = CC;
          return DC
        })).map((CC => {
          let {
            command: DC
          } = CC;
          return [DC, (0, rC.e)(xP)]
        })))
      }
      reset() {
        this.navRepeat.reset();
        for (const CC of this.commandRepeats.values()) CC.reset()
      }
      onVisibleFrame(CC) {
        const DC = performance.now();
        for (const {
            command: aC,
            action: PC
          }
          of ma) {
          const lC = (0, bC.i)(PC),
            oC = this.commandRepeats.get(aC);
          if ((oC ? oC.update(CC.isHeld(lC), DC) : CC.wasPressed(lC)) && (this.editor.runCommand(aC), !this.host.getState().visible)) return
        }
        if (CC.wasPressed((0, bC.i)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
        const lC = this.readNavDirection(CC);
        this.lastDirection = lC;
        const oC = this.navRepeat.update(lC, DC);
        oC && this.navigate(oC)
      }
      onHiddenFrame(CC, DC) {
        var lC;
        if (CC.wasPressed((0, bC.i)("keyboardClose"))) return void iP(DC);
        const oC = (0, bC.i)("keyboardType");
        if (CC.wasPressed(oC)) return cC.c.consumeButton(oC), void this.host.open(DC);
        const aC = this.readNavDirection(CC),
          PC = null !== aC && aC !== this.lastDirection;
        if (this.lastDirection = aC, !PC || (0, Bl.e)(DC)) return;
        const AC = (null === (lC = co()) || void 0 === lC ? void 0 : lC.root.contains(DC)) || null !== DC.closest(".EntireInventoryWrapper");
        iP(DC), AC && cC.c.handOffHeldInput()
      }
      navigate(CC) {
        const DC = this.host.getState();
        if ("Up" === CC && 0 === DC.focus.row && "chat" === DC.kind) return (0, Bl.b)().stepHistory(), void this.host.setState({
          ...DC
        });
        const lC = ((CC, DC, lC, oC) => {
          if ("Left" === lC || "Right" === lC) {
            const oC = CC[DC.row].length,
              aC = (DC.col + ("Right" === lC ? 1 : -1) + oC) % oC,
              PC = {
                row: DC.row,
                col: aC
              };
            return {
              pos: PC,
              preferredX: PP(CC, PC)
            }
          }
          const aC = (DC.row + ("Down" === lC ? 1 : -1) + CC.length) % CC.length;
          return {
            pos: {
              row: aC,
              col: AP(CC, aC, oC)
            },
            preferredX: oC
          }
        })(rP(DC), DC.focus, CC, DC.preferredX);
        this.host.setState({
          ...DC,
          focus: lC.pos,
          preferredX: lC.preferredX
        })
      }
      readNavDirection(CC) {
        for (const DC of QC.E)
          if (CC.isHeld(DC)) return DC;
        return (0, QC.ib)((0, QC.m)(CC.leftStick, (0, hC.k)().moveDeadzone))
      }
    }
    const wP = ["Up", "Down", "Left", "Right"],
      uP = new Set(["CapsLock", "Control", "Fn", "FnLock", "Hyper", "NumLock", "ScrollLock", "Shift", "Super"]);
    const jP = new class {
      constructor() {
        this.state = kP, this.listeners = new Set, this.ownedField = null, this.pendingChatInput = null, this.pendingChatTimeout = 0, this.savedInputMode = null, this.editor = new XP(this), this.padInput = new nP(this, this.editor)
      }
      getState() {
        return this.state
      }
      setState(CC) {
        const DC = CC.visible !== this.state.visible;
        this.state = CC;
        for (const lC of this.listeners) lC();
        DC && vC.h.zb(RP.d, CC.visible)
      }
      subscribe(CC) {
        return this.listeners.add(CC), () => {
          this.listeners.delete(CC)
        }
      }
      install() {
        const CC = cC.c.register({
            name: "keyboard",
            isActive: () => this.state.visible || (0, GC.l)(document.activeElement),
            onFrame: CC => {
              this.onFrame(CC)
            },
            onDeactivate: () => {
              this.padInput.reset()
            },
            wakePressActs: CC => wP.includes(CC) || !this.state.visible && CC === (0, bC.i)("keyboardType")
          }),
          DC = CC => {
            const DC = CC.target;
            (0, GC.l)(DC) && (DC === this.pendingChatInput || (0, kC.k)() ? this.open(DC) : this.state.visible && DC !== this.state.target && (this.ownedField = null, this.hide()))
          },
          lC = () => {
            setTimeout((() => {
              this.releaseLostField()
            }), 0)
          },
          oC = CC => {
            CC.isTrusted && this.state.visible && (CC => !CC.repeat && !uP.has(CC.key) && !(0, cP.b)(CC.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(CC.key))(CC) && this.hide()
          },
          aC = () => {
            this.state.visible && this.setState({
              ...this.state,
              ...yP(this.state.target)
            })
          };
        document.addEventListener("focusin", DC, !0), document.addEventListener("focusout", lC, !0), window.addEventListener("keydown", oC, !0), window.addEventListener("resize", aC);
        const PC = vC.h.subscribe(da.c, (() => {
            this.openChat()
          })),
          AC = vC.h.subscribe(RP.g, (CC => {
            this.openForField(CC)
          }));
        return () => {
          CC(), document.removeEventListener("focusin", DC, !0), document.removeEventListener("focusout", lC, !0), window.removeEventListener("keydown", oC, !0), window.removeEventListener("resize", aC), vC.h.unsubscribe(PC), vC.h.unsubscribe(AC), this.clearPendingChat(), this.hide(), this.ownedField = null
        }
      }
      openChat() {
        const CC = (0, Bl.b)();
        CC ? document.activeElement !== CC.input ? (this.clearPendingChat(), this.pendingChatInput = CC.input, this.pendingChatTimeout = window.setTimeout((() => {
          this.pendingChatInput = null
        }), 250), CC.open()) : this.open(CC.input) : console.warn("controllerOpenChat with no chat mounted")
      }
      openForField(CC) {
        (0, GC.l)(CC) ? (document.activeElement !== CC && CC.focus(), document.activeElement === CC && this.open(CC)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", CC)
      }
      open(CC) {
        var DC;
        if (this.clearPendingChat(), this.ownedField = CC, this.state.visible && this.state.target === CC) return;
        this.restoreInputMode(), (0, GC.p)(CC), this.savedInputMode = CC.getAttribute("inputmode"), CC.setAttribute("inputmode", "none");
        const lC = {
          ...kP,
          visible: !0,
          target: CC,
          kind: (0, Bl.e)(CC) ? "chat" : null !== (DC = (0, Bl.d)(CC).kind) && void 0 !== DC ? DC : null,
          accentsFirst: (oC = Ra.e.get().getCurrentLanguageCode(), CP.has(oC)),
          ...yP(CC)
        };
        var oC;
        const aC = rP(lC),
          PC = ((CC, DC) => {
            for (let lC = 0; lC < CC.length; lC++) {
              const oC = CC[lC].findIndex((CC => "char" === CC.type && CC.char === DC));
              if (-1 !== oC) return {
                row: lC,
                col: oC
              }
            }
            return null
          })(aC, "q");
        this.padInput.reset(), this.setState({
          ...lC,
          focus: PC,
          preferredX: PP(aC, PC)
        })
      }
      hide() {
        this.state.visible && (this.restoreInputMode(), this.padInput.reset(), this.setState(kP))
      }
      onFrame(CC) {
        if (this.releaseLostField()) return;
        const DC = document.activeElement;
        this.state.visible ? this.padInput.onVisibleFrame(CC) : (0, GC.l)(DC) && this.padInput.onHiddenFrame(CC, DC)
      }
      releaseLostField() {
        const CC = this.ownedField;
        return !(null === CC || CC.isConnected && document.activeElement === CC) && (this.ownedField = null, this.hide(), !0)
      }
      clearPendingChat() {
        window.clearTimeout(this.pendingChatTimeout), this.pendingChatInput = null
      }
      restoreInputMode() {
        const {
          target: CC
        } = this.state;
        CC && (null === this.savedInputMode ? CC.removeAttribute("inputmode") : CC.setAttribute("inputmode", this.savedInputMode), this.savedInputMode = null)
      }
    };
    var SP = lC(10176),
      BP = lC(4021);
    const sP = new Map(ma.map((CC => {
        let {
          command: DC,
          action: lC
        } = CC;
        return [DC, lC]
      }))),
      ZP = {
        letters: "ABC",
        accents: "\xe0\xe9",
        symbols: "&123"
      },
      UP = {
        chat: "controller:keyboardTargetChat",
        sign: "controller:keyboardTargetSign",
        nameTag: "controller:keyboardTargetNameTag",
        book: "controller:keyboardTargetBook",
        RA: "controller:keyboardTargetBookTitle"
      },
      TP = CC => {
        const DC = (() => {
          const [, CC] = (0, eC.useReducer)((CC => CC + 1), 0);
          return CC
        })();
        (0, eC.useEffect)((() => {
          if (!CC) return;
          const lC = ["input", "select", "selectionchange", "keyup", "pointerup"];
          for (const aC of lC) CC.addEventListener(aC, DC);
          document.addEventListener("selectionchange", DC);
          const oC = new MutationObserver(DC);
          return oC.observe(CC, {
            attributeFilter: ["placeholder"]
          }), () => {
            oC.disconnect();
            for (const oC of lC) CC.removeEventListener(oC, DC);
            document.removeEventListener("selectionchange", DC)
          }
        }), [CC, DC])
      },
      dP = CC => {
        CC.preventDefault()
      },
      MP = CC => {
        "mouse" !== CC.pointerType && CC.preventDefault()
      },
      IP = () => {
        var CC;
        const {
          t: DC
        } = (0, aC.E)(), lC = (() => {
          const [CC, DC] = (0, eC.useState)(jP.getState());
          return (0, eC.useEffect)((() => jP.subscribe((() => {
            DC(jP.getState())
          }))), []), CC
        })(), oC = (0, kC.D)(), PC = (0, eC.useRef)(null);
        (0, hC.r)(), (0, kC.F)(), (0, eC.useEffect)((() => {
          const CC = jP.install(),
            DC = null;
          return () => {
            CC(), null === DC || void 0 === DC || DC()
          }
        }), []);
        const AC = (0, SP.n)(),
          KC = lC.visible && "chat" === lC.kind ? lC.target : null;
        TP(KC);
        const LC = null !== (CC = null === KC || void 0 === KC ? void 0 : KC.value) && void 0 !== CC ? CC : "",
          vC = (0, hP.d)(LC, LC.startsWith("/") ? (0, BP.d)() : [], hP.e.length),
          cC = LC.startsWith("/"),
          QC = cC ? hP.e.map(((CC, DC) => {
            var lC;
            return null !== (lC = vC[DC]) && void 0 !== lC ? lC : ""
          })) : AC;
        if ((0, eC.useEffect)((() => {
            jP.editor.setPhraseRow(QC, cC)
          })), (0, eC.useEffect)((() => {
            const CC = PC.current;
            if (CC) return CC.addEventListener("touchstart", dP, {
              passive: !1
            }), () => {
              CC.removeEventListener("touchstart", dP)
            }
          }), [lC.visible]), !lC.visible) return null;
        const rC = rP(lC),
          yC = aP(rC),
          iC = CC => "char" === CC.type ? bP(CC.char, lC.page, lC.shift) : "phrase" === CC.type ? QC[CC.phraseIndex] : (CC => {
            switch (CC) {
              case "backspace":
                return "\u232b";
              case "shift":
                return "caps" === lC.shift ? "\u21ea" : "\u21e7";
              case "page":
              case "otherPage":
                return ZP[DP(lC.page, lC.accentsFirst)[CC]];
              case "space":
                return DC("controller:keyboardSpace");
              case "caretLeft":
                return "\u2190";
              case "caretRight":
                return "\u2192";
              case "newline":
                return "\u21b5";
              case "submit":
                return DC("chat" === lC.kind ? "controller:keyboardSend" : "controller:keyboardDone");
              case "close":
                return "\u2715";
              case "channel":
                return "\u21c4"
            }
          })(CC.command),
          XC = CC => {
            jP.editor.pressKey(CC)
          };
        return (0, FC.jsxs)("div", {
          ref: PC,
          className: tC()(Bl.i, "top" === lC.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
            PadKeyboardMultiline: lC.target instanceof HTMLTextAreaElement
          }),
          style: {
            "--pad-keyboard-rows": rC.length,
            "--pad-keyboard-height": `${lC.maxHeightPx}px`
          },
          onPointerDown: MP,
          onMouseDown: dP,
          children: [(0, FC.jsx)(eP, {
            target: lC.target,
            label: lC.kind ? DC(UP[lC.kind]) : lC.target.placeholder || DC("controller:keyboardTargetText")
          }), (0, FC.jsx)("div", {
            className: "PadKeyboardRows",
            children: rC.map(((CC, DC) => (0, FC.jsx)("div", {
              className: tC()("PadKeyboardRow", {
                PadKeyboardPhraseRow: "phrase" === CC[0].type
              }),
              children: CC.map(((CC, aC) => {
                const PC = oC && lC.focus.row === DC && lC.focus.col === aC,
                  AC = "command" === CC.type ? sP.get(CC.command) : void 0;
                return (0, FC.jsx)("div", {
                  className: "PadKeyboardKeySlot",
                  style: {
                    width: CC.width / yC * 100 + "%"
                  },
                  children: (0, FC.jsxs)("div", {
                    className: tC()("PadKeyboardKey", {
                      PadKeyboardKeyFocused: PC,
                      PadKeyboardKeyCommand: "command" === CC.type,
                      PadKeyboardKeyPhrase: "phrase" === CC.type,
                      PadKeyboardKeyActive: "command" === CC.type && "shift" === CC.command && "off" !== lC.shift,
                      PadKeyboardKeySubmit: "command" === CC.type && "submit" === CC.command
                    }),
                    role: "button",
                    onClick: () => {
                      XC({
                        row: DC,
                        col: aC
                      })
                    },
                    onTouchEnd: CC => {
                      var lC, oC;
                      CC.preventDefault(), lC = CC.changedTouches[0], oC = CC.currentTarget.getBoundingClientRect(), lC && lC.clientX >= oC.left && lC.clientX <= oC.right && lC.clientY >= oC.top && lC.clientY <= oC.bottom && XC({
                        row: DC,
                        col: aC
                      })
                    },
                    children: [(0, FC.jsx)("span", {
                      className: "PadKeyboardKeyLabel",
                      children: iC(CC)
                    }), oC && AC && (0, FC.jsx)(ua, {
                      className: "PadKeyboardKeyGlyph",
                      glyph: (0, bC.i)(AC)
                    })]
                  })
                }, aC)
              }))
            }, DC)))
          })]
        })
      },
      eP = CC => {
        let {
          target: DC,
          label: lC
        } = CC;
        TP(DC);
        const oC = (0, eC.useRef)(null),
          aC = (0, eC.useRef)(null),
          PC = DC instanceof HTMLTextAreaElement;
        (0, eC.useLayoutEffect)((() => {
          const CC = oC.current,
            DC = aC.current;
          PC ? CC.scrollTop = DC.offsetTop - CC.clientHeight / 2 : CC.scrollLeft = DC.offsetLeft - CC.clientWidth / 2
        }));
        const {
          value: AC,
          start: KC,
          end: LC
        } = (0, GC.q)(DC), vC = "password" === DC.type ? "\u2022".repeat(AC.length) : AC;
        return (0, FC.jsxs)("div", {
          className: "PadKeyboardPreview",
          children: [(0, FC.jsx)("div", {
            className: "PadKeyboardPreviewLabel SmallTextBold",
            children: lC
          }), (0, FC.jsxs)("div", {
            ref: oC,
            className: tC()("PadKeyboardPreviewText", {
              PadKeyboardPreviewMultiline: PC
            }),
            children: [(0, FC.jsx)("span", {
              children: vC.slice(0, KC)
            }), (0, FC.jsx)("span", {
              ref: aC,
              className: "PadKeyboardCaret"
            }), KC !== LC && (0, FC.jsx)("span", {
              className: "PadKeyboardPreviewSelection",
              children: vC.slice(KC, LC)
            }), (0, FC.jsx)("span", {
              children: vC.slice(LC)
            }), 0 === vC.length && DC.placeholder && DC.placeholder !== lC && (0, FC.jsx)("span", {
              className: "PadKeyboardPreviewPlaceholder",
              children: DC.placeholder
            })]
          })]
        })
      };
    var qP = lC(1642),
      tP = lC(4903);
    const FP = function() {
        for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
        return DC.map(bC.i)
      },
      JP = (CC, DC) => {
        const lC = Wl(CC);
        return lC ? [{
          glyphs: [lC],
          labelKey: DC
        }] : []
      },
      OP = [".BottomMiddleElements", ".BottomLeftElements > *", ".BottomRightElements > *", ".MiddleTextBottom .MiddleText"],
      VP = "--pad-hint-bar-clearance",
      HP = "[data-pad-hint-bar-avoid]",
      WP = CC => {
        const DC = [];
        for (const lC of CC)(0, NC.n)(lC) && DC.push(lC.getBoundingClientRect());
        return DC
      },
      mP = CC => {
        if (!CC) return null;
        const DC = co(),
          lC = DC ? WP(((CC, DC) => {
            const lC = CC.closest(HP);
            return lC ? [lC] : ("popup" === DC ? document : CC).querySelectorAll(HP)
          })(DC.root, DC.layer.kind)) : [],
          oC = !DC || DC.root.hasAttribute("data-pad-shows-hud");
        if (((0, tP.j)(null === DC || void 0 === DC ? void 0 : DC.layer.kind, (0, tP.m)()) || oC) && lC.push(...WP(document.querySelectorAll(OP.join(",")))), 0 === lC.length) return null;
        const {
          width: aC,
          height: PC
        } = CC.getBoundingClientRect(), AC = window.innerHeight - 8, KC = (0, tP.p)(AC, {
          width: aC,
          height: PC
        }, window.innerWidth / 2, lC, 8);
        return KC === AC ? null : Math.round(window.innerHeight - KC)
      },
      fP = CC => {
        const DC = document.documentElement.style,
          lC = CC ? `${Math.round(window.innerHeight-CC.getBoundingClientRect().top)}px` : "";
        DC.getPropertyValue(VP) !== lC && (lC ? DC.setProperty(VP, lC) : DC.removeProperty(VP))
      },
      GP = () => {
        const {
          t: CC
        } = (0, aC.E)(), {
          hideButtonHints: DC
        } = (0, hC.r)(), lC = (0, kC.D)(), [oC, PC] = (0, eC.useState)(!1), [AC, vC] = (0, eC.useState)([]), [rC, yC] = (0, eC.useState)(null), iC = (0, eC.useRef)(null), XC = (0, eC.useRef)(null);
        (0, Xa.h)(RP.d, (CC => {
          PC(CC)
        })), (0, Xa.h)(tP.n, (() => {
          var CC;
          null === (CC = XC.current) || void 0 === CC || CC.call(XC)
        }));
        const RC = lC && !DC && !oC;
        return (0, eC.useEffect)((() => {
          if (!RC) return;
          let CC = null;
          const DC = () => {
            const DC = (() => {
                var CC;
                const DC = cC.c.getActiveConsumerName(),
                  lC = (0, tP.h)();
                if (lC) {
                  const CC = (0, bC.i)(lC),
                    DC = "emoteWheel" === lC && "wheel" === (0, hC.k)().emoteButton || !(0, QC.J)(cC.c.getLastFrame().values, CC) ? {
                      glyphs: FP("menuConfirm"),
                      labelKey: "controller:menusSelect"
                    } : {
                      glyphs: [CC],
                      labelKey: "controller:wheelReleaseToPick"
                    };
                  return [{
                    glyphs: [(0, bC.z)(CC)],
                    labelKey: "controller:wheelChoose"
                  }, DC, {
                    glyphs: FP("menuBack"),
                    labelKey: "controller:wheelClose"
                  }]
                }
                const oC = co();
                if (!oC || "focus" !== DC && "cursor" !== DC) return (0, tP.e)(bC.i);
                const aC = [],
                  PC = {
                    glyphs: FP("menuBack"),
                    labelKey: "controller:menusBack"
                  },
                  AC = (0, WC.A)(oC.root),
                  KC = AC ? !(0, NC.t)(AC) : Boolean(oC.layer.close),
                  vC = !AC && oC.layer.closeLabelKey ? oC.layer.closeLabelKey : PC.labelKey,
                  kC = KC ? [{
                    ...PC,
                    labelKey: vC
                  }] : [],
                  rC = Ul(oC.layer.kind) ? [{
                    glyphs: FP("chat"),
                    labelKey: "controller:menusQuickChat"
                  }] : [];
                if ("cursor" === DC) return aC.push({
                  glyphs: FP("menuConfirm"),
                  labelKey: "controller:menusClick"
                }), aC.push({
                  glyphs: FP("menuSecondary"),
                  labelKey: "controller:menusRightClick"
                }), aC.push(...kC), aC.push(...rC), aC.push({
                  glyphs: ["RightStick"],
                  labelKey: "controller:menusScroll"
                }), So() && aC.push({
                  glyphs: FP("menuToggleCursor"),
                  labelKey: "controller:menusFocusMode"
                }), aC;
                const yC = Da.getFocused();
                yC && (0, To.c)(yC) ? aC.push({
                  glyphs: ["Left", "Right"],
                  labelKey: "controller:menusAdjust"
                }) : yC && (0, WC.I)(yC) ? aC.push({
                  glyphs: [],
                  labelKey: "controller:menusUseMouse"
                }) : aC.push({
                  glyphs: FP("menuConfirm"),
                  labelKey: "controller:menusSelect"
                });
                const iC = yC ? null === (CC = hl(yC)) || void 0 === CC ? void 0 : CC.dataset.padSecondary : void 0;
                iC && aC.push({
                  glyphs: FP("menuSecondary"),
                  labelKey: iC
                }), aC.push(...null !== yC && void 0 !== yC && yC.closest("[data-pad-friends-column]") ? [PC] : kC), aC.push(...rC);
                const XC = "home" === oC.layer.kind;
                Gl(oC.root) || !el(oC.root) && !gl(oC) ? XC && aC.push({
                  glyphs: FP("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusRows"
                }) : aC.push({
                  glyphs: FP("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusTabs"
                }), XC && (aC.push(...JP("inventory", "controller:menusFriends")), iC || aC.push({
                  glyphs: FP("menuSecondary"),
                  labelKey: "controller:menusSearch"
                }), aC.push(...JP("pause", "controller:menusSettings")), aC.push(...JP("leaderboard", "controller:menusNotifications")));
                const RC = LC.e.get("openEverythingMenuName");
                return "inGame" === LC.e.get("gameState") && "popup" !== oC.layer.kind && null !== RC && ((0, Ll.h)(RC) ? aC.push(...JP("leaderboard", "controller:menusClose")) : RC !== Kl.n.LOBBY_LEADERBOARD && aC.push(...JP("leaderboard", "controller:menusLobby"))), aC.push({
                  glyphs: FP("menuToggleCursor"),
                  labelKey: "controller:menusCursorMode"
                }), aC
              })(),
              lC = mP(iC.current),
              oC = ((CC, DC) => `${CC.map((CC=>`${CC.glyphs.join("+")}:${CC.labelKey}`)).join("|")}@${DC}`)(DC, lC);
            oC !== CC && (CC = oC, (0, KC.unstable_batchedUpdates)((() => {
              vC(DC), yC(lC)
            }))), fP(iC.current)
          };
          DC(), XC.current = DC;
          const lC = requestAnimationFrame(DC),
            oC = setInterval(DC, 150);
          return () => {
            XC.current = null, cancelAnimationFrame(lC), clearInterval(oC), fP(null)
          }
        }), [RC]), (0, eC.useLayoutEffect)((() => {
          if (!RC) return;
          if (0 === AC.length) return void fP(null);
          const CC = mP(iC.current);
          CC === rC ? fP(iC.current) : yC(CC)
        }), [RC, AC, rC]), RC && 0 !== AC.length ? (0, FC.jsx)("div", {
          ref: iC,
          className: "PadButtonHintBar SmallTextBold",
          style: null === rC ? void 0 : {
            bottom: rC
          },
          "aria-hidden": !0,
          children: AC.map((DC => (0, FC.jsxs)("div", {
            className: "PadButtonHint",
            children: [DC.glyphs.map((CC => (0, FC.jsx)(ua, {
              glyph: CC,
              className: "PadButtonHintGlyph"
            }, CC))), (0, FC.jsx)("span", {
              children: CC(DC.labelKey)
            })]
          }, DC.labelKey)))
        }) : null
      };
    var gP = lC(2011);
    const zP = [NC.d, "label", "[data-pad-slider]"].join(","),
      YP = "data-pad-cursor-probe",
      NP = CC => {
        var DC;
        const lC = (CC => {
          const DC = [];
          for (let oC = CC; oC && oC !== document.body && oC !== document.documentElement && (DC.push(oC), !(DC.length > 8)); oC = oC.parentElement);
          const lC = document.documentElement.classList.contains(kC.w) ? DC[DC.length - 1] : void 0;
          null === lC || void 0 === lC || lC.setAttribute(YP, "");
          try {
            return DC.map((CC => ({
              element: CC,
              cursor: getComputedStyle(CC).cursor
            })))
          } finally {
            null === lC || void 0 === lC || lC.removeAttribute(YP)
          }
        })(CC);
        if ("pointer" !== (null === (DC = lC[0]) || void 0 === DC ? void 0 : DC.cursor)) return null;
        let oC = 0;
        for (; oC + 1 < lC.length && "pointer" === lC[oC + 1].cursor;) oC++;
        return lC[oC].element
      },
      pP = (CC, DC, lC, oC) => {
        const aC = oC.root.contains(CC) ? oC.root : null;
        for (let PC = CC; PC && PC !== document.body && PC !== document.documentElement; PC = PC.parentElement) {
          if (PC instanceof HTMLElement && SC(PC, DC) && TC(PC, DC, lC)) return PC;
          if (PC === aC) break
        }
        return "home" === oC.layer.kind || "gamePage" === oC.layer.kind ? ((CC, DC) => {
          const lC = document.scrollingElement;
          return lC instanceof HTMLElement && ![document.documentElement, document.body].some((DC => {
            const lC = getComputedStyle(DC),
              oC = "y" === CC ? lC.overflowY : lC.overflowX;
            return "hidden" === oC || "clip" === oC
          })) && TC(lC, CC, DC) ? lC : null
        })(DC, lC) : null
      };
    const CA = new class {
        constructor() {
          this.state = {
            x: 0,
            y: 0,
            speedRamp: 0
          }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this.confirmRepeat = (0, rC.e)(QC.x), this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.layerRoot = null, this.layerOrder = 0, this.layerPoints = new WeakMap, this.page = null, this.pendingPageStart = null
        }
        install() {
          const CC = cC.c.register({
              name: "cursor",
              isActive: () => "cursor" === Bo(),
              onFrame: CC => {
                this.onFrame(CC)
              },
              onDeactivate: () => {
                this.deactivate()
              },
              wakePressActs: CC => (0, cC.d)(CC) || CC === (0, bC.i)("menuConfirm") && (0, WC.L)((0, kC.e)())
            }),
            DC = (0, oo.l)((CC => {
              const DC = CC.getRoot();
              DC && this.layerPoints.delete(DC), DC === this.layerRoot && (this.layerRoot = null)
            })),
            lC = vC.h.subscribe("appManagerUpdated|activeInputDevice", (CC => {
              "gamepad" !== CC && this.active && !this.hidden && this.hide()
            }));
          return () => {
            CC(), DC(), vC.h.unsubscribe(lC), this.deactivate()
          }
        }
        getHighlighted() {
          return this.isVisible() ? this.interactive : null
        }
        isVisible() {
          return this.active && !this.hidden && (0, kC.k)()
        }
        getPoint() {
          return {
            x: this.state.x,
            y: this.state.y
          }
        }
        hide() {
          this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.zb()
        }
        activate(CC) {
          this.active = !0, this.hidden = !1;
          const DC = wo();
          !DC || DC.root && DC.root !== CC.root ? this.jumpTo(this.hasPosition ? this.getPoint() : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          }) : (this.setLayer(CC), this.jumpTo(DC.point))
        }
        jumpTo(CC) {
          this.state = {
            x: CC.x,
            y: CC.y,
            speedRamp: 0
          }, this.hasPosition = !0, this.lastHitTestMs = -1 / 0
        }
        deactivate() {
          this.active && (this.active = !1, this.page = null, this.pendingPageStart = null, this.cancelPress(), this.clearHover(), this.draggedSlider = null, this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.zb())
        }
        onFrame(CC) {
          const DC = co();
          if (!DC) return;
          if (this.active || this.activate(DC), this.followPage(DC)) return;
          this.followLayer(DC);
          const lC = CC.wokeDevice ? (0, kC.e)() : null;
          if (lC && this.jumpTo(lC), !(0, kC.k)()) return void this.hide();
          const oC = (0, bC.i)("menuToggleCursor");
          if (CC.wasPressed(oC)) return cC.c.consumeButton(oC), void no(this.getHandoff(null));
          if (this.handBackToFocus(CC)) return;
          const aC = (0, bC.i)("menuConfirm"),
            PC = (0, bC.i)("menuSecondary");
          if (CC.wasPressed((0, bC.i)("menuBack"))) return (0, WC.o)(DC.root) || (0, WC.h)(DC.root) || ho(), void this.zb();
          if (Nl(null, CC, DC)) return CC.wasReleased(aC) && this.press && (this.updateHit(!1), this.updateConfirm(CC, aC)), void this.zb();
          if (document.pointerLockElement) return void this.hide();
          const AC = so() ? {
              x: 0,
              y: 0
            } : (CC => {
              const DC = (CC, DC) => (CC ? 1 : 0) - (DC ? 1 : 0);
              return {
                x: DC(CC.isHeld("Right"), CC.isHeld("Left")),
                y: DC(CC.isHeld("Down"), CC.isHeld("Up"))
              }
            })(CC),
            KC = (0, hC.k)().moveDeadzone,
            LC = ((CC, DC) => {
              const lC = (0, QC.m)(CC, EC(DC));
              return Math.hypot(lC.x, lC.y)
            })(CC.leftStick, KC) > 0 || 0 !== AC.x || 0 !== AC.y;
          if (this.hidden) {
            const DC = CC.wasPressed(aC),
              lC = CC.wasPressed(PC);
            if (!LC && !wC(CC.rightStick) && !DC && !lC && !CC.wokeDevice) return void this.zb();
            if (this.hidden = !1, this.updateHit(!1), DC || lC) return DC && (this.press = {
              kind: "ignored"
            }, CC.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.zb()
          }
          this.movePendingPageStart(LC);
          const vC = this.getPoint();
          this.state = nC(this.state, {
            stick: CC.leftStick,
            moveDeadzone: KC,
            dpad: AC,
            dtMs: CC.dtMs,
            cursorSpeedPercent: (0, hC.k)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: this.getAssistContext()
          });
          const rC = this.state.x !== vC.x || this.state.y !== vC.y,
            yC = [aC, PC].some((DC => CC.wasPressed(DC) || CC.wasReleased(DC)));
          (rC || yC || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(rC), this.updateConfirm(CC, aC), this.updateSecondary(CC, PC), this.updateScroll(CC, DC), this.zb()
        }
        followPage(CC) {
          const DC = "home" === CC.layer.kind || "gamePage" === CC.layer.kind,
            lC = this.page;
          if (this.page = DC ? {
              key: (0, oo.p)(CC.layer),
              root: CC.root
            } : null, !this.page || !lC || lC.root !== CC.root || lC.key === this.page.key) return !1;
          if (this.cancelPress(), this.secondaryArmed = !1, this.setLayer(CC), "hybrid" === xo()) return Xo = null, yo = null, Ro.lock(), !0;
          const {
            key: oC
          } = this.page;
          return this.pendingPageStart = {
            root: CC.root,
            key: oC,
            returning: Da.notePageEnteredByCursor(oC),
            enteredAtMs: performance.now()
          }, !1
        }
        movePendingPageStart(CC) {
          const DC = this.pendingPageStart;
          if (!DC) return;
          if (CC || DC.root !== this.layerRoot) return void(this.pendingPageStart = null);
          const lC = DC.returning ? Da.recallStop(DC.root, DC.key) : null;
          if (!lC && DC.returning && performance.now() - DC.enteredAtMs < 1e3) return;
          const oC = null !== lC && void 0 !== lC ? lC : Da.pickInitial(DC.root, {
            includeDisabled: !0,
            waitForContent: !0,
            enteredAtMs: DC.enteredAtMs
          });
          oC && (this.pendingPageStart = null, this.jumpTo((0, WC.E)(oC)))
        }
        setLayer(CC) {
          this.layerRoot = CC.root, this.layerOrder = CC.order
        }
        followLayer(CC) {
          var DC;
          if (CC.root === this.layerRoot) return;
          null !== (DC = this.layerRoot) && void 0 !== DC && DC.isConnected && this.layerPoints.set(this.layerRoot, this.getPoint()), this.cancelPress(), this.draggedSlider = null, this.secondaryArmed = !1;
          const lC = this.layerPoints.get(CC.root),
            oC = lC && CC.order <= this.layerOrder ? lC : Da.getLayerStartPoint(CC.root);
          this.setLayer(CC), this.jumpTo(oC)
        }
        getHandoff(CC) {
          var DC;
          return {
            point: this.getPoint(),
            element: null !== (DC = this.interactive) && void 0 !== DC ? DC : this.findDraggedSliderNearby(),
            direction: CC
          }
        }
        findDraggedSliderNearby() {
          const CC = this.draggedSlider;
          if (null === CC || void 0 === CC || !CC.isConnected) return null;
          const DC = CC.getBoundingClientRect(),
            {
              y: lC
            } = this.getPoint();
          return lC >= DC.top - 40 && lC <= DC.bottom + 40 ? CC : null
        }
        handBackToFocus(CC) {
          if (!so()) return !1;
          const DC = QC.E.find((DC => CC.wasPressed(DC)));
          return !!DC && (lC = this.getHandoff(DC), Xo = Qo(lC), yo = null, Ro.lock(), cC.c.handOffHeldInput(), !0);
          var lC
        }
        getAssistContext() {
          const CC = this.interactive;
          if (null === CC || void 0 === CC || !CC.isConnected) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const DC = CC.getBoundingClientRect();
          if (DC.width > .4 * window.innerWidth || DC.height > .4 * window.innerHeight) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const lC = (0, hC.k)().cursorMagnetism && !(0, gP.b)(CC) && !CC.closest("[data-pad-slider]"),
            oC = this.magnet && this.magnet !== CC && this.magnet.isConnected ? this.magnet.getBoundingClientRect() : DC;
          return {
            overInteractive: !0,
            magnetTarget: lC ? {
              x: oC.left + oC.width / 2,
              y: oC.top + oC.height / 2
            } : null
          }
        }
        updateHit(CC) {
          this.lastHitTestMs = performance.now();
          const DC = this.getPoint(),
            lC = document.elementFromPoint(DC.x, DC.y),
            oC = lC && !(0, iC.r)(lC) && (CC => {
              var DC;
              const lC = co();
              return !(lC && !lC.root.contains(CC) && !CC.closest(".tooltip-container")) || !(null !== (DC = document.getElementById("root")) && void 0 !== DC && DC.contains(CC))
            })(lC) ? lC : null;
          if (oC !== this.hit) return (0, WC.s)(this.hit, oC, DC), this.hit = oC, void this.setInteractive(oC ? (CC => {
            const DC = CC.closest(zP);
            if (DC) {
              var lC, oC;
              const CC = null !== (lC = null === (oC = DC.parentElement) || void 0 === oC ? void 0 : oC.closest("[data-pad-focusable]")) && void 0 !== lC ? lC : DC;
              return (0, NC.t)(CC) ? {
                element: null,
                magnet: null
              } : {
                element: CC,
                magnet: DC
              }
            }
            const aC = NP(CC);
            return {
              element: aC,
              magnet: aC
            }
          })(oC) : {
            element: null,
            magnet: null
          });
          CC && oC && (0, WC.s)(oC, oC, DC)
        }
        setInteractive(CC) {
          let {
            element: DC,
            magnet: lC
          } = CC;
          this.interactive = DC, this.magnet = lC
        }
        clearHover() {
          this.hit && (0, WC.s)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
            element: null,
            magnet: null
          })
        }
        beginPress() {
          const CC = this.hit;
          if (!CC || (0, WC.I)(CC)) return {
            kind: "ignored"
          };
          const DC = (0, To.c)(CC),
            lC = CC.closest("[data-pad-slider]");
          return DC && lC ? {
            kind: "slider",
            slider: lC,
            adjuster: DC
          } : ((0, WC.v)(CC, this.getPoint()), {
            kind: "pointer",
            target: CC
          })
        }
        applySliderFraction(CC) {
          var DC;
          const lC = CC.slider.getBoundingClientRect(),
            oC = lC.height > lC.width,
            aC = null === (DC = CC.slider.querySelector("[data-pad-slider-handle]")) || void 0 === DC ? void 0 : DC.getBoundingClientRect(),
            PC = aC ? oC ? aC.height : aC.width : 0,
            AC = (oC ? lC.height : lC.width) - PC;
          if (AC <= 0) return;
          const KC = oC ? lC.bottom - PC / 2 - this.state.y : this.state.x - lC.left - PC / 2;
          CC.adjuster.setFraction(Math.max(0, Math.min(1, KC / AC)))
        }
        updateConfirm(CC, DC) {
          CC.wasPressed(DC) && (this.press = CC.wokeDevice ? {
            kind: "ignored"
          } : this.beginPress(), this.draggedSlider = "slider" === this.press.kind ? this.press.slider : null, this.beginRepeat());
          const lC = this.press;
          if (!lC) return;
          if (CC.isHeld(DC)) return "slider" === lC.kind && this.applySliderFraction(lC), void this.updateRepeat();
          this.press = null;
          const oC = this.repeated;
          if (this.endRepeat(), !CC.wasReleased(DC)) return void this.endPressWithoutClick(lC);
          const aC = this.getPoint(),
            PC = this.hit;
          if ("slider" === lC.kind && lC.adjuster.endDrag(), "pointer" === lC.kind) {
            const CC = null !== PC && void 0 !== PC ? PC : lC.target.isConnected ? lC.target : null;
            CC && (0, WC.z)(CC, aC);
            const DC = PC && lC.target.isConnected && !oC ? ((CC, DC) => {
              for (let lC = CC; lC; lC = lC.parentElement)
                if (lC.contains(DC)) return lC;
              return null
            })(lC.target, PC) : null;
            DC && (Da.noteCursorActivation(DC), (0, iC.g)(DC, new MouseEvent("click", (0, WC.R)(aC, 0, 0))), (0, WC.l)(DC), (0, WC.P)(DC) && (0, WC.O)(DC))
          }
        }
        beginRepeat() {
          var CC, DC, lC;
          const oC = null !== (CC = null === (DC = this.hit) || void 0 === DC ? void 0 : DC.closest("[data-pad-repeat]")) && void 0 !== CC ? CC : null;
          this.repeatStop = oC, this.repeatKey = null !== (lC = null === oC || void 0 === oC ? void 0 : oC.getAttribute("data-pad-repeat")) && void 0 !== lC ? lC : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
        }
        updateRepeat() {
          const CC = this.repeatStop;
          if (!CC) return;
          const DC = this.hit;
          CC.isConnected && !(0, NC.t)(CC) && CC.getAttribute("data-pad-repeat") === this.repeatKey && DC && CC.contains(DC) ? CC.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, Da.noteCursorActivation(CC), (0, iC.g)(CC, new MouseEvent("click", (0, WC.R)(this.getPoint(), 0, 0)))) : this.repeatStop = null
        }
        endRepeat() {
          this.repeatStop = null, this.repeated = !1
        }
        endPressWithoutClick(CC) {
          "slider" === CC.kind && CC.adjuster.endDrag(), "pointer" === CC.kind && CC.target.isConnected && (0, WC.z)(CC.target, this.getPoint())
        }
        cancelPress() {
          this.endRepeat(), this.press && (this.endPressWithoutClick(this.press), this.press = null)
        }
        updateSecondary(CC, DC) {
          CC.wasPressed(DC) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !CC.isHeld(DC) && (this.secondaryArmed = !1, CC.wasReleased(DC) && this.hit && (0, WC.q)(this.hit, this.getPoint(), 2))
        }
        updateScroll(CC, DC) {
          const lC = uC(CC.rightStick, CC.dtMs);
          if (0 === lC.x && 0 === lC.y) return void(this.scrollRemainder = {
            x: 0,
            y: 0
          });
          this.scrollRemainder = {
            x: this.scrollRemainder.x + lC.x,
            y: this.scrollRemainder.y + lC.y
          };
          const oC = Math.trunc(this.scrollRemainder.x),
            aC = Math.trunc(this.scrollRemainder.y);
          this.scrollRemainder = {
            x: this.scrollRemainder.x - oC,
            y: this.scrollRemainder.y - aC
          };
          const PC = this.hit;
          if (!PC) return;
          let AC = !1;
          if (0 !== aC) {
            const CC = pP(PC, "y", aC > 0 ? 1 : -1, DC);
            CC && (CC.scrollBy({
              top: aC,
              behavior: "instant"
            }), AC = !0)
          }
          if (0 !== oC) {
            const CC = pP(PC, "x", oC > 0 ? 1 : -1, DC);
            CC && (CC.scrollBy({
              left: oC,
              behavior: "instant"
            }), AC = !0)
          }
          AC && (this.lastHitTestMs = -1 / 0)
        }
        zb() {
          fC.set({
            x: this.state.x,
            y: this.state.y,
            visible: this.isVisible(),
            pressed: null !== this.press && "ignored" !== this.press.kind
          })
        }
      },
      DA = () => {
        const CC = (0, eC.useMemo)((() => new VC), []),
          DC = (0, kC.D)();
        return (0, eC.useEffect)((() => {
          if (!DC) return;
          let lC = 0,
            oC = {
              of: null,
              atMs: 0,
              list: []
            };
          const aC = document.getElementsByClassName(Zo),
            PC = CC => {
              for (const DC of [...aC]) DC !== CC && DC.classList.remove(Zo)
            },
            AC = () => {
              var DC;
              lC = requestAnimationFrame(AC);
              const aC = (() => {
                const CC = Da.getFocused();
                if (Da.isActive() && null !== CC && void 0 !== CC && CC.isConnected) return CC;
                const DC = CA.getHighlighted();
                return null !== DC && void 0 !== DC && DC.isConnected ? DC : null
              })();
              PC(aC), aC && !aC.classList.contains(Zo) && aC.classList.add(Zo);
              const KC = null !== (DC = null === aC || void 0 === aC ? void 0 : aC.closest("[data-pad-reticle-box]")) && void 0 !== DC ? DC : aC;
              CC.show(KC ? ((CC, DC) => {
                let lC = CC.left,
                  oC = CC.top,
                  aC = CC.right,
                  PC = CC.bottom;
                for (const AC of DC) {
                  if (!AC) continue;
                  const CC = MC(AC);
                  lC = Math.max(lC, CC.left), oC = Math.max(oC, CC.top), aC = Math.min(aC, CC.right), PC = Math.min(PC, CC.bottom)
                }
                return aC <= lC || PC <= oC ? null : {
                  left: lC,
                  top: oC,
                  width: aC - lC,
                  height: PC - oC
                }
              })(KC.getBoundingClientRect(), (CC => {
                const DC = performance.now();
                return (oC.of !== CC || DC - oC.atMs > 500) && (oC = {
                  of: CC,
                  atMs: DC,
                  list: [BC(CC, "y"), BC(CC, "x")]
                }), oC.list
              })(KC)) : null)
            };
          return lC = requestAnimationFrame(AC), () => {
            cancelAnimationFrame(lC), PC(null), CC.hide()
          }
        }), [DC, CC]), (0, FC.jsx)(HC, {
          placer: CC,
          className: "PadFocusRing"
        })
      },
      lA = (CC, DC) => {
        CC.style.transform = `translate3d(${DC.x}px, ${DC.y}px, 0)`, CC.classList.toggle("Visible", DC.visible), CC.classList.toggle("Pressed", DC.pressed)
      },
      oA = () => {
        const CC = (0, eC.useRef)(null);
        return (0, eC.useEffect)((() => {
          const DC = fC.subscribe((DC => {
            CC.current && lA(CC.current, DC)
          }));
          return CC.current && lA(CC.current, fC.get()), DC
        }), []), (0, FC.jsx)("div", {
          ref: CC,
          className: "PadCursorView",
          "aria-hidden": "true",
          children: (0, FC.jsx)("div", {
            className: "PadCursorGlyph",
            children: "+"
          })
        })
      },
      aA = [{
        id: "google-consent",
        find: () => document.querySelector(".fc-consent-root"),
        startSelectors: [".fc-cta-do-not-consent", ".fc-cta-manage-options"]
      }],
      PA = "PadOverThirdParty",
      AA = new Set(aA.map((CC => CC.id))),
      KA = () => {
        const CC = aA.map((CC => {
            let {
              id: DC,
              find: lC,
              startSelectors: oC
            } = CC;
            return (0, oo.n)({
              id: DC,
              kind: "popup",
              getRoot: () => {
                const CC = lC(),
                  DC = CC ? ((CC, DC) => {
                    var lC;
                    for (const oC of DC) {
                      const DC = CC.querySelector(oC);
                      if (DC) return DC
                    }
                    return null !== (lC = [...CC.querySelectorAll("button")].find((CC => !CC.matches(".fc-cta-consent")))) && void 0 !== lC ? lC : null
                  })(CC, oC) : null;
                if (CC && DC && !DC.hasAttribute("data-pad-default-focus")) {
                  for (const DC of CC.querySelectorAll("[data-pad-default-focus]")) DC.removeAttribute("data-pad-default-focus");
                  for (const DC of CC.querySelectorAll("[data-pad-hint-bar-avoid]")) DC.removeAttribute("data-pad-hint-bar-avoid");
                  DC.setAttribute("data-pad-default-focus", ""), ((CC, DC) => {
                    let lC = CC;
                    for (let oC = CC.parentElement; oC && DC.contains(oC) && !(oC.getBoundingClientRect().height >= window.innerHeight / 2); oC = oC.parentElement) lC = oC;
                    return lC
                  })(DC, CC).setAttribute("data-pad-hint-bar-avoid", "")
                }
                return CC
              },
              close: null,
              memoryKey: null
            })
          })),
          DC = document.documentElement,
          lC = AC.d.onFrame((() => {
            const CC = (0, kC.k)() ? co() : null,
              lC = !!CC && (oC = CC.layer, AA.has(oC.id));
            var oC;
            DC.classList.contains(PA) !== lC && DC.classList.toggle(PA, lC)
          }));
        return () => {
          for (const DC of CC) DC();
          lC(), DC.classList.remove(PA)
        }
      },
      LA = "PadLargePointer",
      vA = () => {
        (0, eC.useEffect)((() => {
          const CC = (0, iC.k)(document.body),
            DC = Da.install(),
            lC = CA.install(),
            oC = KA();
          return () => {
            CC(), DC(), lC(), oC()
          }
        }), []);
        const {
          largePointer: CC
        } = (0, hC.r)(), DC = (0, qP.t)() && CC;
        return (0, eC.useEffect)((() => {
          if (DC) return document.documentElement.classList.add(LA), () => {
            document.documentElement.classList.remove(LA)
          }
        }), [DC]), (0, KC.createPortal)((0, FC.jsxs)(FC.Fragment, {
          children: [(0, FC.jsx)(GP, {}), (0, FC.jsx)(DA, {}), (0, FC.jsx)(oA, {})]
        }), document.body)
      };
    var bA = lC(10181),
      cA = lC(10198),
      hA = lC(10193);
    lC(10203);
    const kA = (CC, DC) => {
        const [lC, oC] = (0, eC.useState)(!1), [aC, PC] = (0, eC.useState)(null), AC = (0, eC.useRef)(null), KC = (0, eC.useCallback)((CC => {
          AC.current = CC, PC(CC)
        }), []), LC = (0, eC.useCallback)((() => {
          oC(!1), KC(null)
        }), [KC]), bC = (0, eC.useCallback)((() => {
          oC(!0)
        }), []), cC = (0, eC.useCallback)(((CC, DC) => {
          KC((0, hA.B)(CC, DC, AC.current))
        }), [KC]);
        (0, eC.useLayoutEffect)((() => (DC(lC), (0, tP.s)(CC, lC), vC.h.zb(tP.n), () => {
          DC(!1), (0, tP.s)(CC, !1), vC.h.zb(tP.n)
        })), [lC, CC, DC]), (0, Xa.h)("appManagerUpdated|activeInputDevice", (CC => {
          "gamepad" !== CC && LC()
        })), (0, Xa.h)("appManagerUpdated|gameState", (CC => {
          "inGame" !== CC && LC()
        }));
        const hC = () => {
          (0, Ll.p)() && LC()
        };
        return (0, Xa.h)("appManagerUpdated|openEverythingMenuName", hC), (0, Xa.h)("appManagerUpdated|openInGameMenuName", hC), {
          open: lC,
          picked: aC,
          pickedRef: AC,
          show: bC,
          aim: cC,
          close: LC
        }
      },
      QA = CC => {
        let {
          className: DC,
          slotCount: lC,
          picked: oC,
          slotLabel: aC,
          renderSlot: PC,
          centre: AC
        } = CC;
        const KC = Array.from({
          length: lC
        }, ((CC, DC) => DC));
        return (0, FC.jsx)("div", {
          className: tC()("EmoteWheelOverlay PadRadialWheel", DC),
          children: (0, FC.jsxs)("div", {
            className: "EmoteWheel",
            style: {
              width: 2 * hA.p + "rem",
              height: 2 * hA.p + "rem"
            },
            children: [(0, FC.jsxs)("svg", {
              className: "EmoteWheelSvg",
              viewBox: `0 0 ${hA.l} ${hA.l}`,
              children: [KC.map((CC => (0, FC.jsx)("path", {
                d: (0, hA.r)(CC, lC, hA.f, hA.g, hA.j),
                className: tC()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: CC === oC
                }),
                "aria-label": aC(CC)
              }, CC))), (0, FC.jsx)("circle", {
                className: "EmoteWheelOuterRing",
                cx: hA.f,
                cy: hA.f,
                r: hA.j
              }), (0, FC.jsx)("circle", {
                className: "EmoteWheelInnerRing",
                cx: hA.f,
                cy: hA.f,
                r: hA.g
              }), null !== oC && (0, FC.jsx)("path", {
                className: "EmoteWheelWedgeOutline",
                d: (0, hA.r)(oC, lC, hA.f, hA.g, hA.j)
              })]
            }), KC.map((CC => {
              const DC = (0, hA.x)(CC, lC);
              return (0, FC.jsx)("div", {
                className: tC()("PadRadialWheelSlot SmallTextBold", {
                  PadRadialWheelSlotPicked: CC === oC
                }),
                style: {
                  left: `calc(50% + ${hA.c*Math.cos(DC)}rem)`,
                  top: `calc(50% + ${hA.c*Math.sin(DC)}rem)`
                },
                "aria-hidden": !0,
                children: PC(CC)
              }, CC)
            })), (0, FC.jsx)("div", {
              className: "EmoteWheelHint SmallTextBold",
              children: AC
            })]
          })
        })
      },
      rA = hP.e.length,
      yA = () => {
        const {
          t: CC
        } = (0, aC.E)(), DC = kA("chat", Zl.q), lC = (0, SP.n)();
        return (0, Xa.h)(Zl.n, (() => {
          DC.open || (0, bA.g)() || (0, cA.o)() || "inGame" !== LC.e.get("gameState") || (0, Ll.p)() || !(0, Bl.b)() || DC.show()
        })), (0, Xa.h)(Zl.f, (CC => {
          DC.open && DC.aim(CC, rA)
        })), (0, Xa.h)(Zl.k, (() => {
          var CC;
          if (!DC.open) return;
          const oC = DC.pickedRef.current;
          null !== oC ? hP.f.claim(performance.now()) && (DC.close(), null === (CC = (0, Bl.b)()) || void 0 === CC || CC.sendLine(lC[oC])) : DC.close()
        })), (0, Xa.h)(Zl.i, DC.close), DC.open ? (0, FC.jsx)(QA, {
          className: "QuickChatWheel",
          slotCount: rA,
          picked: DC.picked,
          slotLabel: CC => lC[CC],
          renderSlot: CC => lC[CC],
          centre: null !== DC.picked ? lC[DC.picked] : CC("controller:quickChatPick")
        }) : null
      },
      iA = () => {
        const {
          t: CC
        } = (0, aC.E)(), DC = kA("actionButton", cA.q), [lC, oC] = (0, eC.useState)([]);
        if ((0, Xa.h)(cA.i, (CC => {
            DC.open || (0, bA.g)() || (0, Zl.d)() || "inGame" !== LC.e.get("gameState") || (0, Ll.p)() || (oC(CC), DC.show())
          })), (0, Xa.h)(cA.c, (CC => {
            DC.open && DC.aim(CC, lC.length)
          })), (0, Xa.h)(cA.g, (() => {
            if (!DC.open) return;
            const CC = DC.pickedRef.current;
            DC.close(), null !== CC && vC.h.zb(cA.k, lC[CC])
          })), (0, Xa.h)(cA.f, DC.close), !DC.open) return null;
        const PC = null !== DC.picked ? lC[DC.picked] : null;
        return (0, FC.jsx)(QA, {
          className: "ActionWheel",
          slotCount: lC.length,
          picked: DC.picked,
          slotLabel: DC => {
            const oC = lC[DC];
            return "reload" === oC.kind ? CC("controller:gameplayReload") : "customButton" === oC.kind ? oC.description || oC.icon : "touchButton" === oC.kind && "string" === typeof oC.label ? oC.label : ""
          },
          renderSlot: CC => (0, FC.jsx)(Sa, {
            action: lC[CC]
          }),
          centre: PC ? (0, FC.jsx)(Sa, {
            action: PC
          }) : CC("controller:actionWheelPick")
        })
      };
    var XA = lC(125);
    const RA = () => ((0, eC.useEffect)((() => {
        var CC, DC;
        const lC = (0, iC.k)(document.getElementById("root")),
          oC = (0, kC.g)(),
          aC = (() => {
            const CC = [vC.h.subscribe(oa.f, (() => {
                Ka("blockBreak")
              })), vC.h.subscribe("damagedByOtherPlayer", (() => {
                Ka("damage")
              })), vC.h.subscribe("yourAttackHit", (CC => {
                let {
                  hitSelf: DC
                } = CC;
                DC || Ka("hit")
              }))],
              DC = AC.d.onActivePadChanged((CC => {
                CC && Ka("connect")
              }));
            return () => {
              for (const DC of CC) vC.h.unsubscribe(DC);
              DC()
            }
          })(),
          PC = (() => {
            const CC = new ka({
              getVisitId: ha.getVisitSessionId,
              peekVisitId: ha.peekVisitSessionId,
              readReportedVisitId: () => {
                const CC = ca.m.getItem(Qa);
                return "string" === typeof CC ? CC : null
              },
              writeReportedVisitId: CC => {
                ca.m.setItem(Qa, CC)
              },
              isPadActive: kC.k,
              getPadFamily: () => {
                var CC, DC;
                return null !== (CC = null === (DC = AC.d.getActivePad()) || void 0 === DC ? void 0 : DC.family) && void 0 !== CC ? CC : null
              },
              canReport: va.isBloxdGa4Ready,
              getInputType: ba.c,
              Pc: va.logControllerUsedToGtag
            });
            let DC = 0,
              lC = null;
            const oC = aC => {
                null === lC && ("notReady" !== CC.check(aC) || null !== lC || DC >= 20 || (DC++, lC = setTimeout((() => {
                  lC = null, oC(!1)
                }), 3e3)))
              },
              aC = vC.h.subscribe("appManagerUpdated|activeInputDevice", (() => {
                oC(!0)
              })),
              PC = (0, ha.onVisitStarted)((() => {
                DC = 0, oC(!0)
              }));
            return () => {
              vC.h.unsubscribe(aC), PC(), null !== lC && clearTimeout(lC)
            }
          })(),
          KC = AC.d.onFrame(((CC, DC, lC) => {
            const oC = (0, kC.s)(CC, lC);
            cC.c.dispatch(CC, DC, oC)
          }));
        let bC = null !== (CC = null === (DC = AC.d.getActivePad()) || void 0 === DC ? void 0 : DC.family) && void 0 !== CC ? CC : null;
        const QC = AC.d.onActivePadChanged((CC => {
            var DC, lC;
            (cC.c.reset(), (0, kC.z)(), vC.h.zb(AC.b, CC), (null !== (DC = null === CC || void 0 === CC ? void 0 : CC.family) && void 0 !== DC ? DC : null) !== bC) && (bC = null !== (lC = null === CC || void 0 === CC ? void 0 : CC.family) && void 0 !== lC ? lC : null, vC.h.zb(hC.e, (0, hC.k)()));
            !CC && (0, kC.k)() && (0, kC.A)(LC.e.get("isTouchScreen") ? "touch" : "keyboardMouse")
          })),
          rC = () => {
            "visible" !== document.visibilityState && cC.c.clear()
          },
          yC = () => {
            cC.c.clear()
          };
        document.addEventListener("visibilitychange", rC), window.addEventListener("blur", yC), AC.d.start(), (0, La.j)();
        const XC = null;
        return () => {
          lC(), oC(), aC(), PC(), KC(), QC(), document.removeEventListener("visibilitychange", rC), window.removeEventListener("blur", yC), AC.d.stop(), null === XC || void 0 === XC || XC()
        }
      }), []), (0, FC.jsxs)("div", {
        className: "ControllerRoot",
        children: [(0, FC.jsx)(Ma, {}), (0, FC.jsx)(Ha, {}), (0, FC.jsx)(Wa, {}), (0, FC.jsx)(IP, {}), (0, FC.jsx)(vA, {}), (0, FC.jsx)(yA, {}), (0, FC.jsx)(iA, {})]
      })),
      EA = () => XA.featureFlags.useControllerSupport ? (0, FC.jsx)(RA, {}) : null;
    var xA = lC(9595),
      nA = lC(10211);
    const wA = new Set(La.f),
      uA = CC => `${nA.n}${(0,hC.n)()}/${CC}`,
      jA = CC => {
        if (!(0, nA.j)(CC)) return null;
        const [DC, lC] = CC.slice(nA.n.length).split("/");
        return (0, xA.e)(DC) && wA.has(lC) ? (0, La.e)(DC, lC) : null
      };
    var SA = lC(10216);
    const BA = () => {
        const {
          t: CC
        } = (0, aC.E)(), DC = (0, kC.D)(), {
          gameState: lC,
          isUiHidden: oC
        } = (0, LC.n)(["gameState", "isUiHidden"]), {
          hideButtonHints: PC,
          sneakMode: AC
        } = (0, hC.r)(), [KC, vC] = (0, eC.useState)(SA.c);
        return (0, Xa.h)(da.n, vC), DC && !oC && "inGame" === lC && KC ? (0, FC.jsxs)("div", {
          className: "PadSneakChip SmallTextBold",
          children: [!PC && (0, FC.jsx)(ua, {
            glyph: (0, bC.i)("toggle" === AC ? "sneak" : "sneakToggle")
          }), (0, FC.jsx)("span", {
            children: CC("controller:gameplaySneaking")
          })]
        }) : null
      },
      sA = 12,
      ZA = CC => {
        let {
          trigger: DC,
          className: lC,
          children: oC
        } = CC;
        const aC = (0, eC.useRef)(null);
        return (0, eC.useEffect)((() => {
          let CC = 0;
          const lC = BC(DC, "y"),
            oC = () => {
              CC = requestAnimationFrame(oC);
              const PC = aC.current;
              if (!PC || null === DC || void 0 === DC || !DC.isConnected) return;
              const {
                left: AC,
                top: KC
              } = function(CC, DC, lC) {
                let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                  aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const PC = CC.left + CC.width / 2,
                  AC = Math.max(sA, lC.width - sA - DC.width),
                  KC = Math.min(Math.max(PC - DC.width / 2, sA), AC),
                  LC = lC.height - oC;
                let vC = 0,
                  bC = LC;
                if (aC) {
                  const CC = Math.max(0, aC.top),
                    oC = Math.min(LC, aC.bottom);
                  oC - CC >= Math.max(lC.height / 2, DC.height + 24) && (vC = CC, bC = oC)
                }
                const cC = CC.top + CC.height / 2 < (vC + bC) / 2 ? bC - sA - DC.height : vC + sA;
                return {
                  left: KC,
                  top: Math.max(sA, cC)
                }
              }(DC.getBoundingClientRect(), {
                width: PC.offsetWidth,
                height: PC.offsetHeight
              }, {
                width: window.innerWidth,
                height: window.innerHeight
              }, parseFloat(document.documentElement.style.getPropertyValue(VP)) || 0, null !== lC && void 0 !== lC && lC.isConnected ? lC.getBoundingClientRect() : null);
              PC.style.transform = `translate3d(${Math.round(AC)}px, ${Math.round(KC)}px, 0)`, PC.style.visibility = "visible"
            };
          return oC(), () => {
            cancelAnimationFrame(CC)
          }
        }), [DC]), (0, FC.jsx)("div", {
          ref: aC,
          className: lC,
          style: {
            position: "fixed",
            left: 0,
            top: 0,
            visibility: "hidden"
          },
          children: oC
        })
      };
    var UA = lC(1581),
      TA = lC(10222),
      dA = lC(1700),
      MA = lC(10226),
      IA = lC(10232);
    const eA = {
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
      qA = () => {
        const {
          t: CC
        } = (0, aC.E)(), DC = (0, kC.D)(), lC = (0, TA.b)(), oC = (0, Ja.h)("_tasks"), PC = (0, Ja.h)("_availableLeaderboards");
        if (!DC) return null;
        const AC = (CC => {
          let {
            hasShop: DC,
            hasTasksOrLeaderboards: lC,
            canInvite: oC
          } = CC;
          const aC = [];
          return DC && aC.push("shop"), lC && aC.push("tasks"), oC && aC.push("invite"), aC.push("leave"), aC
        })({
          hasShop: lC,
          hasTasksOrLeaderboards: !(!oC && !PC),
          canInvite: !!XA.featureFlags.canUseInviteLinks
        });
        return (0, FC.jsx)("div", {
          className: "PadLobbyShortcuts",
          children: AC.map((DC => {
            const {
              icon: lC,
              labelKey: oC
            } = eA[DC], aC = "leave" === DC ? dA.J : dA.f;
            return (0, FC.jsx)(aC, {
              className: "PadLobbyShortcut",
              onClick: () => {
                (CC => {
                  switch (CC) {
                    case "shop":
                      return vC.h.zb(IA.m), void LC.e.set({
                        openEverythingMenuName: Kl.n.SHOP
                      });
                    case "tasks":
                      return void vC.h.zb("toggleMenu", "retentionFeatures");
                    case "invite":
                      return void vC.h.zb("toggleMenu", "inviteLink");
                    case "leave":
                      (0, MA.d)()
                  }
                })(DC)
              },
              children: (0, FC.jsxs)("div", {
                className: "PadLobbyShortcutInner",
                children: [(0, FC.jsx)(UA.b, {
                  name: lC
                }), (0, FC.jsx)("span", {
                  children: CC(oC)
                })]
              })
            }, DC)
          }))
        })
      };
    var tA = lC(2282);
    const FA = QC.C,
      JA = ["forward", "backward", "left", "right", "sprint"],
      OA = CC => CC.ctrlKey || CC.altKey || "Alt" === CC.key || "ArrowUp" === CC.key || "ArrowDown" === CC.key || "Tab" === CC.code || "/" === CC.key || "Slash" === CC.code;
    class VA {
      constructor() {
        this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(QC.V).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
      }
      setArmed(CC) {
        this.armed = CC
      }
      blocksGameplay() {
        return this.armed || this.consumeNextFrame
      }
      onKeyDown(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return !this.armed || DC ? !CC.repeat && this.swallowedKeys.delete(CC.code) ? {
          swallow: !1,
          continues: !1
        } : {
          swallow: this.swallowedKeys.has(CC.code),
          continues: !1
        } : "Escape" === CC.key || CC.repeat && !this.swallowedKeys.has(CC.code) ? {
          swallow: !1,
          continues: !1
        } : lC ? {
          swallow: !1,
          continues: !0
        } : (this.swallowedKeys.add(CC.code), {
          swallow: !0,
          continues: (0, kC.h)(CC)
        })
      }
      onKeyUp(CC) {
        return this.swallowedKeys.delete(CC.code)
      }
      forgetKeys() {
        this.swallowedKeys.clear()
      }
      onPadFrame(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const aC = (0, QC.w)(CC.values, this.previousHeld),
          PC = null === lC ? -1 : (0, QC.o)(lC),
          AC = PC >= 0 && aC[PC] && !this.previousHeld[PC],
          KC = aC.some(((CC, DC) => CC && !this.previousHeld[DC] && DC !== PC)),
          LC = Math.hypot(CC.leftStick.x, CC.leftStick.y) >= FA,
          vC = Math.hypot(CC.rightStick.x, CC.rightStick.y) >= FA,
          bC = LC && !this.leftStickWasPressed || vC && !this.rightStickWasPressed;
        this.previousHeld = aC, this.leftStickWasPressed = LC, this.rightStickWasPressed = vC;
        let cC = !1;
        this.consumeNextFrame && (this.consumeNextFrame = !1, cC = !0);
        const hC = !DC && AC && !oC,
          kC = !hC && this.armed && !DC && (KC || bC);
        return (hC || kC) && (this.consumeNextFrame = !0, this.consumeAfterContinue = kC, cC = !0), {
          continues: kC,
          back: hC,
          consumeHeld: cC
        }
      }
      consumeLeavesMoveStick() {
        return this.consumeAfterContinue
      }
    }
    const HA = new Set([...tA.j, ...tA.G]),
      WA = CC => ((CC, DC, lC) => {
        const oC = Object.keys(DC).filter((oC => !lC.has(oC) && DC[oC].includes(CC)));
        return oC.length > 0 && oC.every((CC => JA.includes(CC)))
      })(CC, tA.x, HA),
      mA = (CC, DC, lC) => {
        const oC = new VA,
          aC = CC => {
            if (!CC.isTrusted) return;
            const {
              swallow: lC,
              continues: aC
            } = oC.onKeyDown(CC, !(0, kC.H)(CC) || (0, la.f)() || (0, Ll.p)(), WA(CC.code));
            lC && (CC.stopImmediatePropagation(), OA(CC) && CC.preventDefault()), aC && ((0, kC.A)("keyboardMouse"), DC())
          },
          PC = CC => {
            CC.isTrusted && oC.onKeyUp(CC) && (CC.stopImmediatePropagation(), OA(CC) && CC.preventDefault())
          },
          KC = () => {
            oC.forgetKeys()
          };
        window.addEventListener("keydown", aC, !0), window.addEventListener("keyup", PC, !0), window.addEventListener("blur", KC);
        const LC = AC.d.onFrame((CC => {
            const aC = cC.c.getActiveConsumerName(),
              PC = lC(),
              AC = PC ? (0, bC.i)("menuBack") : null,
              KC = null !== aC && "gameplay" !== aC,
              {
                continues: LC,
                back: vC,
                consumeHeld: QC
              } = oC.onPadFrame(CC, KC, AC, (0, kC.o)(CC));
            if (QC) {
              const CC = (0, hC.k)().swapSticks ? "right" : "left";
              cC.c.consumeAllHeld(oC.consumeLeavesMoveStick() ? CC : null)
            }
            vC ? null === PC || void 0 === PC || PC() : LC && DC()
          })),
          vC = (0, la.g)(`pressToContinue:${CC}`, (() => oC.blocksGameplay()));
        return {
          setArmed: CC => {
            oC.setArmed(CC)
          },
          dispose: () => {
            window.removeEventListener("keydown", aC, !0), window.removeEventListener("keyup", PC, !0), window.removeEventListener("blur", KC), LC(), vC()
          }
        }
      };
    var fA = lC(6157),
      GA = lC(4912),
      gA = lC(4563),
      zA = lC(9604);
    const YA = CC => {
        let {
          text: DC
        } = CC;
        return (0, FC.jsx)("div", {
          className: "ControllerSettingsHeading",
          children: DC
        })
      },
      NA = CC => {
        let {
          label: DC,
          hint: lC,
          options: oC,
          value: PC,
          onChange: AC
        } = CC;
        const {
          t: KC
        } = (0, aC.E)();
        return (0, FC.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, FC.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: [(0, FC.jsxs)("div", {
              className: "ControllerChoiceText",
              children: [(0, FC.jsx)("div", {
                className: "SliderText",
                children: DC
              }), lC && (0, FC.jsx)("div", {
                className: "ControllerSettingsHint",
                children: lC
              })]
            }), (0, FC.jsx)(gA.b, {
              options: oC.map((CC => ({
                label: "label" in CC ? CC.label : KC(CC.labelKey),
                value: CC.value
              }))),
              value: PC,
              onChange: CC => {
                AC(CC.value)
              }
            })]
          })
        })
      },
      pA = CC => {
        let {
          settingKey: DC,
          label: lC,
          range: oC,
          format: aC
        } = CC;
        const PC = (0, hC.r)();
        return (0, FC.jsx)(fA.f, {
          name: lC,
          min: oC.min,
          max: oC.max,
          step: oC.step,
          padStep: oC.step,
          initValue: PC[DC],
          format: aC,
          onChange: CC => {
            (0, hC.q)({
              [DC]: (0, zA.w)(CC, oC)
            })
          }
        })
      };
    var CK = lC(10238),
      DK = lC(10241);
    const lK = CC => CC instanceof DOMException && ("SecurityError" === CC.name || "NotAllowedError" === CC.name),
      oK = CC => {
        const [DC] = [...CC.controllers].sort(((CC, DC) => DK.r[CC] - DK.r[DC]));
        return DK.n[DC]
      },
      aK = CC => {
        (0, CK.b)().allowPhoneMotion().catch((DC => {
          CC && lK(DC) ? CC() : console.warn("Could not enable the motion sensor", DC)
        }))
      },
      PK = {
        waiting: "controller:settingsGyroPhoneWaiting",
        noSensor: "controller:settingsGyroPhoneNoSensor",
        on: "controller:settingsGyroPhoneOn",
        denied: "controller:settingsGyroPhoneDenied"
      },
      AK = CC => {
        let {
          status: DC
        } = CC;
        const {
          t: lC
        } = (0, aC.E)(), [oC, PC] = (0, eC.useState)(null), AC = `${DC.controllers.join(",")}|${DC.phoneMotion}`;
        (0, eC.useEffect)((() => {
          PC(null)
        }), [AC]);
        const KC = () => {
          (0, CK.b)().connectController().then((CC => {
            PC(CC > 0 ? "openFailed" : null)
          })).catch((CC => {
            lK(CC) ? PC("needsClick") : console.warn("Could not connect motion controller", CC)
          }))
        };
        if (DC.hidSupported) {
          let CC = lC("controller:settingsGyroConnectHint");
          return "needsClick" === oC ? CC = lC("controller:settingsGyroConnectNeedsClick") : "openFailed" === oC ? CC = lC("controller:settingsGyroOpenFailed") : DC.controllers.length > 0 && (CC = lC("controller:settingsGyroConnected", {
            name: oK(DC)
          })), (0, FC.jsx)("div", {
            className: "SettingBox ControllerChoiceSetting",
            children: (0, FC.jsxs)("div", {
              className: "ControllerChoiceRow",
              children: [(0, FC.jsx)("div", {
                className: "ControllerSettingsHint",
                children: CC
              }), (0, FC.jsx)(dA.f, {
                onClick: KC,
                children: lC("controller:settingsGyroConnect")
              })]
            })
          })
        }
        if ("needsPermission" === DC.phoneMotion) return (0, FC.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, FC.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: ["needsTap" === oC && (0, FC.jsx)("div", {
              className: "ControllerSettingsHint",
              children: lC("controller:settingsGyroAllowNeedsTap")
            }), (0, FC.jsx)(dA.f, {
              onClick: () => {
                aK((() => {
                  PC("needsTap")
                }))
              },
              children: lC("controller:settingsGyroAllowMotion")
            })]
          })
        });
        const LC = PK[DC.phoneMotion];
        return LC ? (0, FC.jsx)("div", {
          className: "ControllerSettingsHint",
          children: lC(LC)
        }) : null
      },
      KK = () => {
        const {
          t: CC
        } = (0, aC.E)(), DC = (0, hC.r)(), lC = (0, CK.f)(), oC = (0, kC.F)(), PC = !lC.hidSupported && lC.phoneSupported && !lC.padConnected, AC = (lC.hidSupported || lC.phoneSupported) && !PC, KC = (0, bC.i)("pause");
        return (0, FC.jsxs)(FC.Fragment, {
          children: [(0, FC.jsx)(YA, {
            text: CC("controller:settingsGyro")
          }), PC && (0, FC.jsx)("div", {
            className: "ControllerSettingsHint",
            children: CC("controller:settingsGyroPhoneNeedsController")
          }), !AC && !PC && (0, FC.jsx)("div", {
            className: "ControllerSettingsHint",
            children: CC(lC.hidBlocked || lC.phoneBlocked ? "controller:settingsGyroBlocked" : "controller:settingsGyroUnsupported")
          }), AC && (0, FC.jsx)(fA.c, {
            label: CC(lC.hidSupported ? "controller:settingsGyroToggle" : "controller:settingsGyroTogglePhone"),
            checked: DC.gyroAiming,
            onClick: CC => {
              var DC, lC;
              (0, hC.q)({
                gyroAiming: CC
              });
              const oC = null === (DC = null === (lC = navigator.userActivation) || void 0 === lC ? void 0 : lC.isActive) || void 0 === DC || DC;
              if (!CC || !oC) return;
              const aC = (0, CK.b)(),
                PC = aC.getStatus();
              PC.hidSupported ? aC.connectControllerIfNoneGranted().catch((CC => {
                console.warn("Motion controller picker unavailable", CC)
              })) : "needsPermission" === PC.phoneMotion && aK()
            },
            circleInfoText: CC(lC.hidSupported ? "controller:settingsGyroToggleInfo" : "controller:settingsGyroToggleInfoPhone")
          }), AC && lC.hidSupported && (0, FC.jsx)("div", {
            className: "ControllerSettingsHint",
            children: CC("controller:settingsGyroSteamHint")
          }), AC && DC.gyroAiming && (0, FC.jsxs)(FC.Fragment, {
            children: [(0, FC.jsx)(AK, {
              status: lC
            }), (0, FC.jsx)(pA, {
              settingKey: "gyroSensitivity",
              label: CC("controller:settingsGyroSensitivity"),
              range: zA.S,
              format: zA.L
            }), (0, FC.jsx)(NA, {
              label: CC("controller:settingsGyroActivation"),
              hint: "aiming" === DC.gyroActivation && (0, FC.jsx)(GA.b, {
                text: CC("controller:settingsGyroAimingHint", {
                  button: GA.e
                }),
                glyph: (0, bC.i)("use")
              }),
              options: zA.P,
              value: DC.gyroActivation,
              onChange: CC => {
                (0, hC.q)({
                  gyroActivation: CC
                })
              }
            }), "button" === DC.gyroActivation && (0, FC.jsx)(NA, {
              label: CC("controller:settingsGyroButton"),
              hint: CC("controller:settingsGyroButtonHint"),
              options: zA.q.filter((CC => CC !== KC || CC === DC.gyroButton)).map((CC => ({
                label: wa(oC, CC),
                value: CC
              }))),
              value: DC.gyroButton,
              onChange: CC => {
                (0, hC.q)({
                  gyroButton: CC
                })
              }
            })]
          })]
        })
      };
    var LK = lC(2139);
    const vK = () => {
      const {
        t: CC
      } = (0, aC.E)(), DC = (0, hC.r)(), lC = (0, kC.F)();
      return (0, FC.jsxs)(FC.Fragment, {
        children: [(0, FC.jsx)(YA, {
          text: CC("controller:settingsAccessibility")
        }), (0, FC.jsx)(fA.c, {
          label: CC("controller:settingsSwapConfirmBack"),
          checked: (0, bC.M)(DC.swapConfirmBack, lC),
          onClick: CC => {
            (0, hC.q)({
              swapConfirmBack: CC === (0, bC.M)(null, lC) ? null : CC
            }), LK.k.showMessage({
              translationKey: "controller:settingsSwapToast"
            })
          },
          circleInfoText: CC("controller:settingsSwapConfirmBackInfo")
        }), (0, FC.jsx)(NA, {
          label: CC("controller:settingsButtonRepeat"),
          hint: CC("controller:settingsButtonRepeatHint"),
          options: zA.n,
          value: DC.buttonRepeat,
          onChange: CC => {
            (0, hC.q)({
              buttonRepeat: CC
            })
          }
        }), (0, FC.jsx)(NA, {
          label: CC("controller:settingsTapHoldTime"),
          hint: CC("controller:settingsTapHoldTimeHint"),
          options: zA.Bb,
          value: DC.tapHoldTime,
          onChange: CC => {
            (0, hC.q)({
              tapHoldTime: CC
            })
          }
        }), (0, FC.jsx)(NA, {
          label: CC("controller:settingsEmoteButton"),
          hint: CC("wheel" === DC.emoteButton ? "controller:settingsEmoteButtonWheelHint" : "controller:settingsEmoteButtonTapHoldHint"),
          options: zA.F,
          value: DC.emoteButton,
          onChange: CC => {
            (0, hC.q)({
              emoteButton: CC
            })
          }
        }), (0, FC.jsx)(NA, {
          label: CC("controller:settingsAttackMode"),
          hint: CC("toggle" === DC.attackMode ? "controller:settingsAttackToggleHint" : "controller:settingsAttackHoldHint"),
          options: zA.m,
          value: DC.attackMode,
          onChange: CC => {
            (0, hC.q)({
              attackMode: CC
            })
          }
        }), (0, FC.jsx)(fA.c, {
          label: CC("controller:settingsLargePointer"),
          checked: DC.largePointer,
          onClick: CC => {
            (0, hC.q)({
              largePointer: CC
            })
          },
          circleInfoText: CC("controller:settingsLargePointerInfo")
        })]
      })
    };
    var bK = lC(10250);
    const cK = new class {
        constructor(CC) {
          this.router = CC, this.current = null
        }
        claim(CC, DC) {
          const lC = this.current;
          lC && (this.current = null, lC.release(), lC.onTakenOver());
          const oC = this.router.register({
              ...CC,
              name: "capture"
            }),
            aC = {
              release: oC,
              onTakenOver: DC
            };
          return this.current = aC, () => {
            this.current === aC && (this.current = null), oC()
          }
        }
      }(cC.c),
      hK = CC => {
        (0, eC.useEffect)((() => {
          if (!CC) return;
          const DC = CC();
          let lC = !1;
          const oC = () => {
              lC || (lC = !0, DC.onEnd())
            },
            aC = cK.claim({
              isActive: () => !lC,
              onFrame: CC => {
                DC.onFrame(CC, oC)
              }
            }, oC),
            PC = void 0 === DC.timeoutMs ? void 0 : window.setTimeout(oC, DC.timeoutMs),
            AC = CC => {
              "Escape" === CC.key && (CC.preventDefault(), CC.stopPropagation(), oC())
            };
          return window.addEventListener("keydown", AC, !0), () => {
            lC = !0, aC(), window.clearTimeout(PC), window.removeEventListener("keydown", AC, !0)
          }
        }), [CC])
      },
      kK = CC => {
        let {
          row: DC,
          capturing: lC,
          onCapture: oC,
          holdFillRef: PC,
          onRebind: AC,
          swapped: KC
        } = CC;
        const {
          t: LC
        } = (0, aC.E)();
        if ("fixed" === DC.kind) return (0, FC.jsx)("div", {
          className: "ControlRow PadControlRow PadControlRowFixed",
          children: (0, FC.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, FC.jsx)("div", {
              className: "ControlName",
              children: LC(DC.labelKey)
            }), (0, FC.jsx)("div", {
              className: "ControlBindingsContainer",
              children: (0, FC.jsx)("div", {
                className: "ControlBindingsList",
                children: (0, FC.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  children: (0, FC.jsx)(ua, {
                    glyph: "move" === DC.stick ? (0, bC.u)() : (0, bC.q)()
                  })
                })
              })
            })]
          })
        });
        const {
          action: vC
        } = DC, cC = (0, bC.i)(vC), hC = (0, bC.k)(vC), kC = cC !== hC && (0, bC.e)(vC, hC);
        return (0, FC.jsxs)("div", {
          className: tC()("ControlRow PadControlRow", {
            Capturing: lC
          }),
          children: [(0, FC.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, FC.jsx)("div", {
              className: "ControlName",
              children: LC(zA.h[vC])
            }), (0, FC.jsxs)("div", {
              className: "ControlBindingsContainer",
              children: [!lC && (0, FC.jsxs)("div", {
                className: "ControlBindingsList",
                children: [(0, FC.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    oC(vC)
                  },
                  children: (0, FC.jsx)(ua, {
                    glyph: cC
                  })
                }), kC && (0, FC.jsx)("div", {
                  className: "ControlBinding PadBindingReset",
                  title: LC("controller:settingsReset"),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    AC(vC, hC)
                  },
                  children: (0, FC.jsx)(UA.b, {
                    name: "arrows-rotate"
                  })
                })]
              }), lC && (0, FC.jsxs)("div", {
                className: "ControlBindingAddInput",
                children: [(0, FC.jsxs)("div", {
                  className: "PadCaptureBox",
                  children: [(0, FC.jsx)("span", {
                    children: LC("controller:settingsCapturePrompt")
                  }), (0, FC.jsx)("div", {
                    ref: PC,
                    className: "PadCaptureHoldFill"
                  })]
                }), (0, FC.jsx)("div", {
                  className: "ControlBindingAddCancel",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    oC(null)
                  },
                  children: "\xd7"
                })]
              }), lC && (0, FC.jsx)("div", {
                className: "PadCaptureHint",
                children: (0, FC.jsx)(GA.b, {
                  text: LC((0, bC.e)(vC, (0, bC.i)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
                    button: GA.e
                  }),
                  glyph: (0, bC.i)("menuBack")
                })
              })]
            })]
          }), KC.map((CC => (0, FC.jsx)("div", {
            className: "ControlRowWarning PadSwapNotice",
            children: (0, FC.jsx)(GA.b, {
              text: LC("controller:settingsSwapNotice", {
                action: LC(zA.h[CC]),
                button: GA.e
              }),
              glyph: (0, bC.i)(CC)
            })
          }, CC))), lC && (0, FC.jsx)("div", {
            className: "PadCaptureTimer",
            style: {
              animationDuration: `${zA.t}ms`
            }
          })]
        })
      },
      QK = [],
      rK = CC => {
        let {
          layoutSetting: DC
        } = CC;
        const {
          t: lC
        } = (0, aC.E)(), oC = (0, hC.r)();
        (0, kC.F)();
        const PC = (0, eC.useRef)(null),
          [AC, KC] = (0, eC.useState)(null),
          LC = (0, eC.useCallback)(((CC, DC) => {
            const lC = (0, hC.k)().bindings;
            (0, bC.G)(CC, DC);
            const oC = (0, bC.y)(lC, CC);
            KC(oC.length > 0 ? {
              action: CC,
              swapped: oC
            } : null)
          }), []),
          [vC, rC] = ((CC, DC) => {
            const [lC, oC] = (0, eC.useState)(null), aC = (0, eC.useMemo)((() => lC ? () => {
              const aC = (0, bC.i)("menuBack"),
                PC = new zA.e(aC, (0, bC.i)("menuConfirm"), (CC => (0, bC.e)(lC, CC)));
              return {
                onFrame: (oC, AC) => {
                  var KC;
                  const LC = oC.frame.timestampMs,
                    vC = PC.update({
                      ...oC,
                      isDown: CC => (0, QC.J)(oC.frame.values, CC)
                    }, LC);
                  null === (KC = CC.current) || void 0 === KC || KC.style.setProperty("width", 100 * PC.getBindHoldProgress(LC) + "%"), vC && ("bind" === vC.kind ? (cC.c.consumeButton(vC.button), DC(lC, vC.button)) : cC.c.consumeButton(aC), AC())
                },
                onEnd: () => {
                  oC(null)
                },
                timeoutMs: zA.t
              }
            } : null), [lC, CC, DC]);
            return hK(aC), [lC, oC]
          })(PC, LC),
          yC = CC => {
            CC && KC(null), rC(CC)
          };
        (0, eC.useEffect)((() => {
          if (!AC) return;
          const CC = window.setTimeout((() => {
            KC(null)
          }), zA.zb);
          return () => {
            window.clearTimeout(CC)
          }
        }), [AC]);
        const iC = !oC.swapSticks && 0 === Object.keys(oC.bindings).length;
        return (0, FC.jsxs)("div", {
          className: "ControlsContainer PadControlsContainer",
          children: [(0, FC.jsx)("div", {
            className: "SliderText",
            children: lC("controller:settingsRemap")
          }), (0, FC.jsx)("div", {
            className: "ControllerSettingsHint",
            children: lC("controller:settingsRemapHint")
          }), (0, FC.jsx)(dA.J, {
            className: "ResetBindingsButton PadResetAllButton",
            disabled: iC,
            onClick: () => {
              yC(null), KC(null), (0, bC.I)()
            },
            children: lC("controller:settingsResetAll")
          }), DC, zA.rb.map(((CC, DC) => (0, FC.jsx)(bK.b, {
            title: lC(CC.titleKey),
            defaultOpen: 0 === DC,
            children: CC.rows.map((CC => (0, FC.jsx)(kK, {
              row: CC,
              capturing: "action" === CC.kind && CC.action === vC,
              onCapture: yC,
              holdFillRef: PC,
              onRebind: LC,
              swapped: "action" === CC.kind && (null === AC || void 0 === AC ? void 0 : AC.action) === CC.action ? AC.swapped : QK
            }, "action" === CC.kind ? CC.action : CC.labelKey)))
          }, CC.titleKey)))]
        })
      },
      yK = CC => {
        let {
          deadzone: DC,
          dotRef: lC,
          labelKey: oC
        } = CC;
        const {
          t: PC
        } = (0, aC.E)();
        return (0, FC.jsxs)("div", {
          className: "ControllerTesterStick",
          children: [(0, FC.jsxs)("div", {
            className: "ControllerTesterStickCircle",
            children: [(0, FC.jsx)("div", {
              className: "ControllerTesterDeadzone",
              style: {
                width: 100 * DC + "%",
                height: 100 * DC + "%"
              }
            }), (0, FC.jsx)("div", {
              ref: lC,
              className: "ControllerTesterDot"
            })]
          }), (0, FC.jsx)("div", {
            className: "ControllerTesterStickLabel",
            children: PC(oC)
          })]
        })
      },
      iK = (CC, DC, lC, oC) => {
        var aC;
        CC && (CC.style.left = 50 + 50 * Math.max(-1, Math.min(1, DC.x)) + "%", CC.style.top = 50 + 50 * Math.max(-1, Math.min(1, DC.y)) + "%", null === (aC = CC.parentElement) || void 0 === aC || aC.classList.toggle("Active", oC || Math.hypot(DC.x, DC.y) > lC))
      },
      XK = CC => {
        const DC = {
            deadzone: CC.moveDeadzone,
            labelKey: "controller:settingsActionMove"
          },
          lC = {
            deadzone: CC.lookDeadzone,
            labelKey: "controller:settingsActionLook"
          };
        return CC.swapSticks ? {
          left: lC,
          right: DC
        } : {
          left: DC,
          right: lC
        }
      },
      RK = () => {
        const {
          t: CC
        } = (0, aC.E)(), DC = (() => {
          const [CC, DC] = (0, eC.useState)((() => AC.d.getActivePad()));
          return (0, Xa.h)(AC.b, (() => {
            DC(AC.d.getActivePad())
          })), CC
        })(), lC = XK((0, hC.r)()), oC = (0, eC.useRef)(null), PC = (0, eC.useRef)(null), KC = (0, eC.useRef)([]), LC = (0, eC.useRef)(null), vC = (0, eC.useRef)(null), [kC, rC] = (CC => {
          const [DC, lC] = (0, eC.useState)(!1), oC = (0, eC.useMemo)((() => DC ? () => {
            const DC = (0, bC.i)("menuBack"),
              oC = new zA.f;
            return {
              onFrame: (lC, aC) => {
                var PC;
                const AC = oC.update({
                  pressed: lC.wasPressed(DC),
                  eK: lC.isHeld(DC)
                }, lC.frame.timestampMs);
                null === (PC = CC.current) || void 0 === PC || PC.style.setProperty("width", 100 * AC + "%"), AC >= 1 && (cC.c.consumeButton(DC), aC())
              },
              onEnd: () => {
                lC(!1)
              }
            }
          } : null), [DC, CC]);
          return hK(oC), [DC, lC]
        })(PC);
        (0, eC.useEffect)((() => {
          const CC = CC => {
            for (const lC of QC.Y) {
              const DC = (0, QC.o)(lC),
                oC = KC.current[DC];
              if (!oC) continue;
              const aC = CC.values[DC];
              oC.classList.toggle("Pressed", aC >= QC.C), (0, QC.N)(DC) && oC.style.setProperty("--trigger-fill", `${Math.round(100*aC)}%`)
            }
            const DC = XK((0, hC.k)());
            iK(LC.current, CC.leftStick, DC.left.deadzone, CC.values[(0, QC.o)("LS")] >= QC.C), iK(vC.current, CC.rightStick, DC.right.deadzone, CC.values[(0, QC.o)("RS")] >= QC.C)
          };
          return DC || CC((0, QC.B)()), AC.d.onFrame(CC)
        }), [DC]), (0, eC.useEffect)((() => {
          DC || rC(!1)
        }), [DC, rC]), (0, eC.useEffect)((() => {
          var CC;
          kC && (null === (CC = oC.current) || void 0 === CC || CC.scrollIntoView({
            block: "nearest"
          }))
        }), [kC]);
        const yC = zA.jb.find((CC => CC.value === (null === DC || void 0 === DC ? void 0 : DC.family)));
        return (0, FC.jsxs)("div", {
          ref: oC,
          className: tC()("SettingBox ControllerTester", {
            Testing: kC
          }),
          children: [(0, FC.jsxs)("div", {
            className: "ControllerTesterHeader",
            children: [(0, FC.jsxs)("div", {
              className: "ControllerTesterInfo",
              children: [DC && (0, FC.jsx)("div", {
                children: CC("controller:settingsTesterFamily", {
                  family: yC ? CC(yC.labelKey) : DC.family
                })
              }), DC && (0, FC.jsx)("div", {
                className: "ControllerTesterPadId",
                children: DC.id
              }), !DC && (0, FC.jsx)("div", {
                children: CC("controller:settingsTesterNoPad")
              })]
            }), (DC || kC) && (0, FC.jsx)(dA.f, {
              className: "ControllerTesterToggle",
              onClick: () => {
                rC(!kC)
              },
              children: CC(kC ? "controller:settingsTesterStop" : "controller:settingsTesterStart")
            })]
          }), DC && !kC && (0, FC.jsx)("div", {
            className: "ControllerSettingsHint",
            children: CC("controller:settingsTesterHint")
          }), kC && (0, FC.jsxs)("div", {
            className: "ControllerTesterBanner",
            children: [(0, FC.jsx)(GA.b, {
              text: CC("controller:settingsTesterTesting", {
                button: GA.e
              }),
              glyph: (0, bC.i)("menuBack")
            }), (0, FC.jsx)("div", {
              ref: PC,
              className: "ControllerTesterExitFill"
            })]
          }), (0, FC.jsxs)("div", {
            className: "ControllerTesterBody",
            children: [(0, FC.jsx)(yK, {
              deadzone: lC.left.deadzone,
              dotRef: LC,
              labelKey: lC.left.labelKey
            }), (0, FC.jsx)("div", {
              className: "ControllerTesterButtons",
              children: QC.Y.map((CC => {
                const lC = (0, QC.o)(CC);
                return (0, FC.jsx)("div", {
                  ref: CC => {
                    KC.current[lC] = CC
                  },
                  className: (0, QC.N)(lC) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
                  children: (0, FC.jsx)(ua, {
                    glyph: CC,
                    family: null === DC || void 0 === DC ? void 0 : DC.family
                  })
                }, CC)
              }))
            }), (0, FC.jsx)(yK, {
              deadzone: lC.right.deadzone,
              dotRef: vC,
              labelKey: lC.right.labelKey
            })]
          })]
        })
      },
      EK = (0, eC.memo)((function() {
        const {
          t: CC
        } = (0, aC.E)(), DC = (0, hC.r)(), [lC, oC] = (0, eC.useState)(!1);
        return (0, eC.useEffect)((() => {
          if (!lC) return;
          const CC = window.setTimeout((() => {
            oC(!1)
          }), zA.zb);
          return () => {
            window.clearTimeout(CC)
          }
        }), [lC]), (0, FC.jsxs)("div", {
          className: "SettingsMenuRightInner ControllerCategory",
          children: [(0, FC.jsx)(YA, {
            text: CC("controller:settingsLook")
          }), (0, FC.jsx)(pA, {
            settingKey: "lookSensitivityX",
            label: CC("controller:settingsLookSensitivityX"),
            range: zA.vb,
            format: zA.M
          }), (0, FC.jsx)(pA, {
            settingKey: "lookSensitivityY",
            label: CC("controller:settingsLookSensitivityY"),
            range: zA.vb,
            format: zA.M
          }), (0, FC.jsx)(pA, {
            settingKey: "aimLookSensitivity",
            label: CC("controller:settingsAimLookSensitivity"),
            range: zA.l,
            format: zA.M
          }), (0, FC.jsx)(NA, {
            label: CC("controller:settingsLookCurve"),
            hint: CC("controller:settingsLookCurveHint"),
            options: zA.bb,
            value: DC.lookCurve,
            onChange: CC => {
              (0, hC.q)({
                lookCurve: CC
              })
            }
          }), (0, FC.jsx)(fA.c, {
            label: CC("controller:settingsInvertLookX"),
            checked: DC.invertLookX,
            onClick: CC => {
              (0, hC.q)({
                invertLookX: CC
              })
            }
          }), (0, FC.jsx)(fA.c, {
            label: CC("controller:settingsInvertLookY"),
            checked: DC.invertLookY,
            onClick: CC => {
              (0, hC.q)({
                invertLookY: CC
              })
            }
          }), (0, FC.jsx)(pA, {
            settingKey: "lookDeadzone",
            label: CC("controller:settingsLookDeadzone"),
            range: zA.B,
            format: zA.H
          }), (0, FC.jsx)(KK, {}), (0, FC.jsx)(YA, {
            text: CC("controller:settingsMovement")
          }), (0, FC.jsx)(pA, {
            settingKey: "moveDeadzone",
            label: CC("controller:settingsMoveDeadzone"),
            range: zA.B,
            format: zA.H
          }), (0, FC.jsx)(fA.c, {
            label: CC("controller:settingsAutoSprint"),
            checked: DC.autoSprint,
            onClick: CC => {
              (0, hC.q)({
                autoSprint: CC
              })
            },
            circleInfoText: CC("controller:settingsAutoSprintInfo")
          }), (0, FC.jsx)(NA, {
            label: CC("controller:settingsSneak"),
            options: zA.wb,
            value: DC.sneakMode,
            onChange: CC => {
              (0, hC.q)({
                sneakMode: CC
              })
            }
          }), (0, FC.jsx)(YA, {
            text: CC("controller:settingsButtons")
          }), (0, FC.jsx)(NA, {
            label: CC("controller:settingsPromptFamily"),
            options: zA.jb,
            value: DC.promptFamily,
            onChange: CC => {
              (0, hC.q)({
                promptFamily: CC
              })
            }
          }), (0, FC.jsx)(fA.c, {
            label: CC("controller:settingsHideButtonHints"),
            checked: DC.hideButtonHints,
            onClick: CC => {
              (0, hC.q)({
                hideButtonHints: CC
              })
            }
          }), (0, FC.jsx)(fA.c, {
            label: CC("controller:settingsVibration"),
            checked: DC.vibration,
            onClick: CC => {
              (0, hC.q)({
                vibration: CC
              }), CC && Ka("preview")
            }
          }), (0, FC.jsx)(pA, {
            settingKey: "cursorSpeed",
            label: CC("controller:settingsCursorSpeed"),
            range: zA.x,
            format: zA.M
          }), (0, FC.jsx)(fA.c, {
            label: CC("controller:settingsCursorMagnetism"),
            checked: DC.cursorMagnetism,
            onClick: CC => {
              (0, hC.q)({
                cursorMagnetism: CC
              })
            }
          }), (0, FC.jsx)(fA.c, {
            label: CC("controller:settingsMenuBackToCategories"),
            checked: DC.menuBackToCategories,
            onClick: CC => {
              (0, hC.q)({
                menuBackToCategories: CC
              })
            }
          }), (0, FC.jsx)(rK, {
            layoutSetting: (0, FC.jsxs)(FC.Fragment, {
              children: [bC.g.map((lC => (0, FC.jsx)(fA.c, {
                label: CC(zA.Y[lC]),
                checked: (0, bC.C)(lC, DC),
                onClick: CC => {
                  oC(!(0, bC.P)(lC, CC))
                }
              }, lC))), lC && (0, FC.jsx)("div", {
                className: "PadLayoutRefusedNotice",
                role: "status",
                children: CC("controller:settingsLayoutRefusedToast")
              })]
            })
          }), (0, FC.jsx)(vK, {}), (0, FC.jsx)(YA, {
            text: CC("controller:settingsAlternatives")
          }), (0, FC.jsx)("div", {
            className: "ControllerSettingsHint",
            children: CC("controller:settingsAlternativesHint")
          }), (0, FC.jsx)(NA, {
            label: CC("controller:settingsMenuNavigation"),
            hint: CC("controller:settingsMenuNavigationHint"),
            options: zA.fb,
            value: DC.menuNavigation,
            onChange: CC => {
              (0, hC.q)({
                menuNavigation: CC
              })
            }
          }), (0, FC.jsx)(NA, {
            label: CC("controller:settingsInventoryNavigation"),
            hint: CC("controller:settingsInventoryNavigationHint"),
            options: zA.V,
            value: DC.inventoryNavigation,
            onChange: CC => {
              (0, hC.q)({
                inventoryNavigation: CC
              })
            }
          }), (0, FC.jsx)(NA, {
            label: CC("controller:settingsQuickChat"),
            hint: CC("controller:settingsQuickChatHint"),
            options: zA.nb,
            value: DC.quickChat,
            onChange: CC => {
              (0, hC.q)({
                quickChat: CC
              })
            }
          }), (0, FC.jsx)(NA, {
            label: CC("controller:settingsLeaderboardButton"),
            hint: CC("controller:settingsLeaderboardButtonHint"),
            options: zA._,
            value: DC.leaderboardButton,
            onChange: CC => {
              (0, hC.q)({
                leaderboardButton: CC
              })
            }
          }), (0, FC.jsx)(YA, {
            text: CC("controller:settingsTester")
          }), (0, FC.jsx)(RK, {})]
        })
      }));
    (0, aC.e)(oC);
    for (const jK of (0, PC.n)()) jK.connected ? AC.d.handleConnectionEvent(jK) : AC.d.handleDisconnectionEvent(jK);
    const xK = () => null !== AC.d.getActivePad(),
      nK = () => al.getState(),
      wK = () => al.isSteppingSlots(),
      uK = (CC, DC) => {
        const lC = Da.getFocused();
        Da.isActive() && lC && CC.contains(lC) && Da.setFocus(DC, {
          scroll: !1
        })
      }
  },
  9580: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => LC,
      f: () => vC
    });
    var oC = lC(1665),
      aC = lC(1662);
    const PC = {
        "054c": "playstation",
        "057e": "nintendo"
      },
      AC = "28de",
      KC = new Set(["1205"]),
      LC = (CC, DC) => {
        const lC = (0, oC.e)(CC);
        if ((null === lC || void 0 === lC ? void 0 : lC.vendor) === AC) return KC.has(lC.product) ? "steamdeck" : "xbox";
        if (lC && PC[lC.vendor]) return PC[lC.vendor];
        if ((0, aC.e)(CC)) return "nintendo";
        const LC = `${CC} ${null!==DC&&void 0!==DC?DC:""}`.toLowerCase();
        return /dualsense|dualshock|playstation|sony/.test(LC) ? "playstation" : /nintendo|switch|joy-con|pro controller/.test(LC) ? "nintendo" : /steam deck/.test(LC) ? "steamdeck" : "xbox"
      },
      vC = CC => {
        var DC;
        return (null === (DC = (0, oC.e)(CC)) || void 0 === DC ? void 0 : DC.vendor) === AC
      }
  },
  9612: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => vC,
      d: () => KC
    });
    var oC = lC(9572);
    const aC = ["capture", "keyboard", "wheel", "inventory", "cursor", "focus", "gameplay"],
      PC = new Set(["capture", "gameplay"]),
      AC = ["Up", "Down", "Left", "Right"],
      KC = CC => AC.includes(CC),
      LC = .25;
    const vC = new class {
      constructor() {
        this.consumers = new Map, this.activeName = null, this.eK = new Array(oC.V).fill(!1), this.previousHeld = new Array(oC.V).fill(!1), this.consumedButtons = new Array(oC.V).fill(!1), this.suppressedReleases = new Array(oC.V).fill(!1), this.wakeOwned = new Array(oC.V).fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.peek = null, this.lastFrame = (0, oC.B)()
      }
      register(CC) {
        return this.consumers.has(CC.name) && console.warn(`Controller consumer "${CC.name}" registered twice; the newer one replaces it.`), this.consumers.set(CC.name, CC), () => {
          var DC;
          this.consumers.get(CC.name) === CC && (this.activeName === CC.name ? (this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()) : (null === (DC = this.peek) || void 0 === DC ? void 0 : DC.over) === CC.name && (this.peek = null), this.consumers.delete(CC.name))
        }
      }
      getActiveConsumerName() {
        return this.activeName
      }
      isButtonHeld(CC) {
        return this.eK[(0, oC.o)(CC)]
      }
      getLastFrame() {
        return this.lastFrame
      }
      clear() {
        this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()
      }
      reset() {
        this.deactivateCurrent(), this.activeName = null, this.eK = new Array(oC.V).fill(!1), this.previousHeld = new Array(oC.V).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.lastFrame = (0, oC.B)()
      }
      dispatch(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.lastFrame = CC, this.previousHeld = this.eK, this.eK = (0, oC.w)(CC.values, this.previousHeld);
        for (let PC = 0; PC < oC.V; PC++) this.suppressedReleases[PC] = !this.eK[PC] && this.consumedButtons[PC], this.eK[PC] || (this.consumedButtons[PC] = !1), this.wakeOwned[PC] && (this.eK[PC] ? (this.consumedButtons[PC] = !0, this.wakeOwned[PC] = !1) : CC.values[PC] < oC.S && (this.wakeOwned[PC] = !1));
        Math.hypot(CC.leftStick.x, CC.leftStick.y) < LC && (this.leftStickConsumed = !1), Math.hypot(CC.rightStick.x, CC.rightStick.y) < LC && (this.rightStickConsumed = !1);
        const aC = this.pickActive();
        if ((null === aC || void 0 === aC ? void 0 : aC.name) !== this.activeName) {
          var AC, KC, vC, bC, cC, hC;
          const CC = this.activeName,
            DC = {
              left: !this.leftStickConsumed,
              right: !this.rightStickConsumed
            },
            lC = null !== (AC = null === aC || void 0 === aC || null === (KC = aC.peek) || void 0 === KC ? void 0 : KC.call(aC)) && void 0 !== AC ? AC : null,
            PC = null === CC && !!lC && !(null === (vC = this.consumers.get(lC.over)) || void 0 === vC || !vC.onPeekFrame),
            LC = lC && (lC.over === CC || PC) ? lC : null,
            kC = null !== this.peek && this.peek.over === (null === aC || void 0 === aC ? void 0 : aC.name) ? this.peek : null;
          this.deactivateCurrent(null !== LC, null !== kC), this.activeName = null !== (bC = null === aC || void 0 === aC ? void 0 : aC.name) && void 0 !== bC ? bC : null, null === CC || this.handOffPending || this.consumeAllHeld();
          const QC = null === (cC = null !== LC && void 0 !== LC ? LC : kC) || void 0 === cC ? void 0 : cC.stick;
          "left" === QC && DC.left ? this.leftStickConsumed = !1 : "right" === QC && DC.right && (this.rightStickConsumed = !1), this.peek = LC, aC || null === CC ? aC && (null === (hC = this.idleResume) || void 0 === hC ? void 0 : hC.name) === aC.name && (this.idleResume.left && (this.leftStickConsumed = !1), this.idleResume.right && (this.rightStickConsumed = !1)) : this.idleResume = {
            name: CC,
            left: DC.left && this.leftStickConsumed,
            right: DC.right && this.rightStickConsumed
          }, aC && (this.idleResume = null);
          for (let aC = 0; aC < oC.V; aC++) this.previousHeld[aC] && !this.eK[aC] && (this.suppressedReleases[aC] = !0)
        }
        var kC, QC;
        (this.handOffPending = !1, aC) && (lC && !PC.has(aC.name) && this.consumeWakePress(aC), aC.onFrame(this.buildInput(CC, DC, lC)), this.peek && (null === (kC = this.consumers.get(this.peek.over)) || void 0 === kC || null === (QC = kC.onPeekFrame) || void 0 === QC || QC.call(kC, this.buildInput(CC, DC, !1, this.peek.stick))))
      }
      consumeWakePress(CC) {
        for (let aC = 0; aC < oC.V; aC++) {
          var DC, lC;
          const PC = oC.Y[aC];
          (null !== (DC = null === (lC = CC.wakePressActs) || void 0 === lC ? void 0 : lC.call(CC, PC)) && void 0 !== DC ? DC : AC.includes(PC)) || (this.eK[aC] ? this.consumedButtons[aC] = !0 : this.lastFrame.values[aC] >= oC.Q && (this.wakeOwned[aC] = !0))
        }
      }
      pickActive() {
        for (const CC of aC) {
          const DC = this.consumers.get(CC);
          if (DC && DC.isActive()) return DC
        }
        return null
      }
      deactivateCurrent() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var lC, oC, aC, PC;
        this.activeName && (null === (lC = this.consumers.get(this.activeName)) || void 0 === lC || null === (oC = lC.onDeactivate) || void 0 === oC || oC.call(lC, CC));
        this.peek && !DC && (null === (aC = this.consumers.get(this.peek.over)) || void 0 === aC || null === (PC = aC.onDeactivate) || void 0 === PC || PC.call(aC, !1));
        this.peek = null
      }
      consumeAllHeld() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.idleResume = null;
        for (let aC = 0; aC < oC.V; aC++) this.eK[aC] && (this.consumedButtons[aC] = !0);
        const {
          leftStick: DC,
          rightStick: lC
        } = this.lastFrame;
        this.leftStickConsumed = "left" !== CC && (this.leftStickConsumed || Math.hypot(DC.x, DC.y) >= LC), this.rightStickConsumed = "right" !== CC && (this.rightStickConsumed || Math.hypot(lC.x, lC.y) >= LC)
      }
      handOffHeldInput() {
        this.handOffPending = !0
      }
      consumeButton(CC) {
        const DC = (0, oC.o)(CC);
        this.eK[DC] && (this.consumedButtons[DC] = !0)
      }
      buildInput(CC, DC, lC, aC) {
        const PC = this.eK,
          AC = this.previousHeld,
          KC = aC ? new Array(oC.V).fill(!0) : [...this.consumedButtons],
          LC = aC ? KC : [...this.suppressedReleases],
          vC = !this.leftStickConsumed && (!aC || "left" === aC),
          bC = !this.rightStickConsumed && (!aC || "right" === aC);
        return {
          frame: CC,
          dtMs: DC,
          isHeld: CC => {
            const DC = (0, oC.o)(CC);
            return PC[DC] && !KC[DC]
          },
          wasPressed: CC => {
            const DC = (0, oC.o)(CC);
            return PC[DC] && !AC[DC] && !KC[DC]
          },
          wasReleased: CC => {
            const DC = (0, oC.o)(CC);
            return !PC[DC] && AC[DC] && !LC[DC]
          },
          value: DC => {
            const lC = (0, oC.o)(DC);
            return KC[lC] ? 0 : CC.values[lC]
          },
          leftStick: vC ? CC.leftStick : {
            x: 0,
            y: 0
          },
          rightStick: bC ? CC.rightStick : {
            x: 0,
            y: 0
          },
          wokeDevice: lC
        }
      }
    }
  },
  9589: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => cC.e,
      h: () => cC.f,
      k: () => BC,
      n: () => sC,
      q: () => ZC,
      r: () => UC
    });
    var oC = lC(81),
      aC = lC(29),
      PC = lC(1692),
      AC = lC(46),
      KC = lC(9595),
      LC = lC(9572),
      vC = lC(9585),
      bC = lC(9569),
      cC = lC(2314),
      hC = lC(9604);
    const kC = {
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
      QC = "controllerSettings",
      rC = ["bindings", "promptFamily", "hideButtonHints", "swapSticks", "swapConfirmBack", "leaderboardButton"],
      yC = ["auto", ...KC.b],
      iC = (CC, DC) => "string" === typeof DC && CC.includes(DC),
      XC = CC => DC => "number" === typeof DC && Number.isFinite(DC) ? (0, hC.w)(DC, CC) : void 0,
      RC = CC => "boolean" === typeof CC ? CC : void 0,
      EC = CC => DC => iC(CC, DC) ? DC : void 0,
      xC = {
        lookSensitivityX: XC(hC.vb),
        lookSensitivityY: XC(hC.vb),
        aimLookSensitivity: XC(hC.l),
        invertLookX: RC,
        invertLookY: RC,
        lookCurve: EC(LC.O),
        lookDeadzone: XC(hC.B),
        moveDeadzone: XC(hC.B),
        swapSticks: RC,
        autoSprint: RC,
        sneakMode: EC(["toggle", "hold"]),
        tapHoldTime: EC(["short", "medium", "long"]),
        attackMode: EC(["hold", "toggle"]),
        promptFamily: EC(yC),
        hideButtonHints: RC,
        vibration: RC,
        cursorSpeed: XC(hC.x),
        cursorMagnetism: RC,
        buttonRepeat: EC(LC.s),
        largePointer: RC,
        menuBackToCategories: RC,
        swapConfirmBack: RC,
        menuNavigation: EC(["hybrid", "focus", "cursor"]),
        inventoryNavigation: EC(["hybrid", "slot", "cursor"]),
        quickChat: EC(["wheel", "off"]),
        leaderboardButton: EC(["shop", "leaderboard"]),
        gyroAiming: RC,
        gyroSensitivity: XC(hC.S),
        gyroActivation: EC(["always", "aiming", "button"]),
        gyroButton: EC(LC.Y),
        emoteButton: EC(["tapHold", "wheel"])
      },
      nC = [{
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
      wC = CC => {
        const DC = {};
        if ("object" !== typeof CC || null === CC) return DC;
        for (const [lC, oC] of Object.entries(CC)) Object.prototype.hasOwnProperty.call(vC.g, lC) && iC(LC.Y, oC) && (DC[lC] = oC);
        return DC
      },
      uC = CC => {
        const DC = {};
        for (const lC of Object.keys(kC))("bindings" === lC ? Object.keys(CC.bindings).length > 0 : CC[lC] !== kC[lC]) && (DC[lC] = CC[lC]);
        0 !== Object.keys(DC).length ? AC.i.setItem(QC, DC) : AC.i.removeItem(QC)
      };
    let jC = (() => {
        const CC = AC.i.getItem(QC),
          DC = (CC => {
            const DC = "object" === typeof CC && null !== CC ? CC : {},
              lC = {
                ...kC,
                bindings: wC(DC.bindings)
              };
            for (const aC of Object.keys(xC)) {
              const CC = xC[aC](DC[aC]);
              void 0 !== CC && (lC[aC] = CC)
            }
            const oC = Object.keys(DC).filter((CC => !!Object.prototype.hasOwnProperty.call(kC, CC) && ("bindings" === CC ? "object" !== typeof DC.bindings || null === DC.bindings || Object.keys(DC.bindings).length !== Object.keys(lC.bindings).length : lC[CC] !== DC[CC])));
            return oC.length > 0 && console.warn(`Stored controller settings had invalid values, replaced with defaults: ${oC.join(", ")}`), lC
          })(CC);
        return null !== CC && void 0 !== CC && uC(DC), DC
      })(),
      SC = {
        ...jC,
        ...(() => {
          if ("undefined" === typeof window) return {};
          const CC = {},
            DC = new URLSearchParams(window.location.search);
          for (const {
              param: lC,
              key: oC
            }
            of nC) {
            const aC = xC[oC](DC.get(lC));
            void 0 !== aC && (CC[oC] = aC)
          }
          return CC
        })()
      };
    const BC = () => SC,
      sC = () => {
        var CC, DC;
        const lC = BC().promptFamily;
        return "auto" !== lC ? lC : null !== (CC = null === (DC = bC.d.getActivePad()) || void 0 === DC ? void 0 : DC.family) && void 0 !== CC ? CC : "xbox"
      },
      ZC = CC => {
        const DC = SC;
        jC = {
          ...jC,
          ...CC
        }, uC(jC), SC = {
          ...SC,
          ...CC
        }, (CC => {
          aC.h.zb(cC.f, SC), rC.some((DC => CC[DC] !== SC[DC])) && aC.h.zb(cC.e, SC)
        })(DC)
      },
      UC = () => {
        const [CC, DC] = (0, oC.useState)(SC);
        return (0, PC.h)(cC.f, DC), CC
      }
  },
  10043: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => aC
    });
    const oC = new Set(["Alt", "AltGraph", "Meta", "OS", "AudioVolumeUp", "AudioVolumeDown", "AudioVolumeMute", "MediaPlayPause", "MediaPlay", "MediaPause", "MediaStop", "MediaTrackNext", "MediaTrackPrevious", "BrowserBack", "BrowserForward", "BrowserHome", "GoBack", "LaunchApplication1", "LaunchApplication2", "LaunchMail", "PrintScreen", "Unidentified"]),
      aC = CC => oC.has(CC)
  },
  9569: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => rC.c,
      d: () => RC
    });
    var oC = lC(9572),
      aC = lC(9580);
    const PC = .1,
      AC = .3;
    class KC {
      constructor() {
        this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
      }
      observe(CC, DC) {
        const lC = null === this.lastMs ? 0 : Math.min(Math.max(0, DC - this.lastMs), 100);
        this.lastMs = DC;
        const oC = Math.hypot(CC.x, CC.y);
        if (oC >= AC) return this.anchor = null, void(this.returning = !0);
        oC >= PC || (this.returning = !1);
        const aC = this.anchor;
        if (!aC || Math.hypot(CC.x - aC.x, CC.y - aC.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
          x: CC.x,
          y: CC.y
        }, this.steadyMs = 0, void(this.anchorLearned = !1);
        if (this.steadyMs += lC, this.steadyMs < 1e3) return;
        const KC = Math.max(oC, Math.hypot(aC.x, aC.y));
        KC < PC ? this.deadzone = 0 : this.returning && (this.deadzone = KC + .05, this.anchorLearned = !0)
      }
      getDeadzone() {
        return this.deadzone
      }
      apply(CC) {
        return Math.hypot(CC.x, CC.y) < this.deadzone ? {
          x: 0,
          y: 0
        } : CC
      }
    }
    const LC = (CC, DC) => {
        var lC, oC;
        return null !== (lC = CC && (null === (oC = Object.getOwnPropertyDescriptor(CC, DC)) || void 0 === oC ? void 0 : oC.get)) && void 0 !== lC ? lC : null
      },
      vC = CC => {
        const DC = CC.vendorName;
        return "string" === typeof DC ? DC : void 0
      },
      bC = ((CC, DC) => {
        const lC = LC(CC, "index"),
          oC = LC(CC, "id"),
          aC = LC(CC, "connected"),
          PC = LC(CC, "mapping"),
          AC = LC(CC, "buttons"),
          KC = LC(CC, "axes"),
          bC = LC(DC, "pressed"),
          cC = LC(DC, "value");
        return lC && oC && aC && PC && AC && KC && bC && cC ? CC => {
          const DC = AC.call(CC),
            LC = KC.call(CC),
            hC = {
              index: Number(lC.call(CC)),
              id: String(oC.call(CC)),
              connected: !0 === aC.call(CC),
              mapping: String(PC.call(CC)),
              buttons: [],
              axes: [],
              vendorName: vC(CC)
            };
          for (let lC = 0; lC < DC.length; lC++) hC.buttons.push({
            pressed: !0 === bC.call(DC[lC]),
            value: Number(cC.call(DC[lC]))
          });
          for (let lC = 0; lC < LC.length; lC++) hC.axes.push(Number(LC[lC]));
          return hC
        } : null
      })("undefined" === typeof Gamepad ? null : Gamepad.prototype, "undefined" === typeof GamepadButton ? null : GamepadButton.prototype),
      cC = "undefined" === typeof Navigator ? null : Navigator.prototype.getGamepads;
    var hC = lC(1660),
      kC = lC(1662);
    const QC = CC => ({
      pressed: CC,
      value: CC ? 1 : 0
    });
    var rC = lC(2314);
    const yC = AC,
      iC = CC => {
        const DC = new Array(oC.V).fill(0);
        for (let lC = 0; lC < oC.V && lC < CC.buttons.length; lC++) {
          const aC = CC.buttons[lC];
          DC[lC] = aC.pressed && !(0, oC.N)(lC) ? Math.max(aC.value, oC.C) : aC.value
        }
        return DC
      },
      XC = (CC, DC) => {
        var lC, oC;
        return {
          x: null !== (lC = CC.axes[DC]) && void 0 !== lC ? lC : 0,
          y: null !== (oC = CC.axes[DC + 1]) && void 0 !== oC ? oC : 0
        }
      };
    const RC = new class {
      constructor(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : bC;
        this.readGamepads = CC, this.requireTrustedPads = DC, this.nativeReader = lC, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, this.loggedReadError = !1, this.frameListeners = new Set, this.connectionListeners = new Set, this.anyPadConnected = !1, this.connectedListeners = new Set, this.handleConnectionEvent = CC => {
          CC.isTrusted && this.trustedIndices.add(CC.gamepad.index), this.wake()
        }, this.handleDisconnectionEvent = CC => {
          this.trustedIndices.delete(CC.gamepad.index)
        }, this.jc = CC => {
          if (this.rafId = 0, !this.running) return;
          const DC = 0 === this.lastTimestampMs ? 16 : Math.min(100, CC - this.lastTimestampMs);
          this.lastTimestampMs = CC;
          try {
            this.poll(CC, DC)
          } finally {
            this.anyPadConnected && (this.rafId = requestAnimationFrame(this.jc))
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
      onFrame(CC) {
        return this.frameListeners.add(CC), () => {
          this.frameListeners.delete(CC)
        }
      }
      onActivePadChanged(CC) {
        return this.connectionListeners.add(CC), () => {
          this.connectionListeners.delete(CC)
        }
      }
      getActivePad() {
        return this.activeInfo
      }
      hasConnectedPad() {
        return this.anyPadConnected
      }
      onConnectedPadsChanged(CC) {
        return this.connectedListeners.add(CC), () => {
          this.connectedListeners.delete(CC)
        }
      }
      getActiveGamepad() {
        if (!this.activeInfo) return null;
        const CC = this.readPads()[this.activeInfo.index],
          DC = CC ? this.readPad(CC) : null;
        return DC && DC.id === this.activeInfo.id ? CC : null
      }
      poll(CC, DC) {
        var lC, aC;
        const PC = this.readPads();
        let AC = null,
          LC = !1;
        const vC = [],
          bC = Math.max(PC.length, this.slots.length);
        for (let RC = 0; RC < bC; RC++) {
          var cC;
          const DC = RC < PC.length ? PC[RC] : null,
            lC = DC ? this.readPad(DC) : null;
          if (!lC || !lC.connected || !this.isUsable(lC)) {
            this.slots[RC] = null;
            continue
          }
          let aC = this.slots[RC];
          aC && aC.id === lC.id || (aC = {
            id: lC.id,
            eK: [],
            leftSettled: !1,
            rightSettled: !1,
            leftRest: new KC,
            rightRest: new KC
          }, this.slots[RC] = aC);
          const bC = XC(lC, 0),
            hC = XC(lC, 2);
          !aC.leftSettled && Math.hypot(bC.x, bC.y) < yC && (aC.leftSettled = !0), !aC.rightSettled && Math.hypot(hC.x, hC.y) < yC && (aC.rightSettled = !0), aC.leftRest.observe(bC, CC), aC.rightRest.observe(hC, CC);
          const kC = iC(lC),
            QC = (0, oC.w)(kC, aC.eK),
            rC = aC.eK,
            EC = QC.map(((CC, DC) => CC && !rC[DC]));
          aC.eK = QC;
          const xC = {
            pad: lC,
            slot: aC,
            values: kC
          };
          RC === (null === (cC = this.activeInfo) || void 0 === cC ? void 0 : cC.index) && lC.id === this.activeInfo.id ? (AC = xC, LC = EC.includes(!0)) : EC.includes(!0) && vC.push({
            polled: xC,
            rose: EC
          })
        }
        const hC = this.slots.some((CC => null !== CC));
        if (hC !== this.anyPadConnected) {
          this.anyPadConnected = hC;
          for (const CC of this.connectedListeners) CC()
        }
        const kC = null !== (lC = null === (aC = AC) || void 0 === aC ? void 0 : aC.slot.eK) && void 0 !== lC ? lC : [],
          QC = LC ? void 0 : vC.find((CC => {
            let {
              rose: DC
            } = CC;
            return DC.some(((CC, DC) => CC && !kC[DC]))
          }));
        if (QC ? (AC = QC.polled, this.setActive(QC.polled.pad)) : this.activeInfo && !AC && this.setActive(null), !AC || !this.activeInfo) return;
        const rC = ((CC, DC) => {
          let {
            pad: lC,
            slot: aC,
            values: PC
          } = CC;
          const AC = (0, oC.B)(DC);
          return AC.values = PC, aC.leftSettled && (AC.leftStick = aC.leftRest.apply(XC(lC, 0))), aC.rightSettled && (AC.rightStick = aC.rightRest.apply(XC(lC, 2))), AC
        })(AC, CC);
        for (const oC of this.frameListeners) oC(rC, DC, this.activeInfo)
      }
      readPad(CC) {
        const DC = this.readSnapshot(CC);
        return DC && (0, kC.f)(DC) ? (CC => {
          const DC = DC => {
              var lC;
              return null !== (lC = CC.buttons[DC]) && void 0 !== lC ? lC : QC(!1)
            },
            lC = DC => {
              var lC;
              return null !== (lC = CC.axes[DC]) && void 0 !== lC ? lC : 0
            },
            oC = CC.axes.length > 9,
            aC = oC ? (CC => {
              const DC = 0 !== CC;
              return {
                up: DC && (CC >= -1 && CC < -.7 || CC >= .95 && CC <= 1),
                right: DC && CC >= -.75 && CC < -.1,
                down: DC && CC >= -.2 && CC < .45,
                left: DC && CC >= .4 && CC <= 1
              }
            })(lC(9)) : {
              up: lC(5) < -.5,
              down: lC(5) > .5,
              left: lC(4) < -.5,
              right: lC(4) > .5
            };
          return {
            ...CC,
            mapping: "standard",
            buttons: [DC(1), DC(2), DC(0), DC(3), DC(4), DC(5), DC(6), DC(7), DC(8), DC(9), DC(10), DC(11), QC(aC.up), QC(aC.down), QC(aC.left), QC(aC.right), DC(12)],
            axes: [lC(0), lC(1), lC(2), lC(oC ? 5 : 3)]
          }
        })(DC) : DC
      }
      readSnapshot(CC) {
        if (this.nativeReader) try {
          return this.nativeReader(CC)
        } catch {
          if (this.requireTrustedPads) return null
        }
        return this.requireTrustedPads ? null : (CC => {
          const DC = CC;
          return {
            index: DC.index,
            id: DC.id,
            connected: DC.connected,
            mapping: DC.mapping,
            buttons: Array.from(DC.buttons, (CC => ({
              pressed: CC.pressed,
              value: CC.value
            }))),
            axes: Array.from(DC.axes),
            vendorName: vC(CC)
          }
        })(CC)
      }
      isUsable(CC) {
        return !(0, hC.i)(CC.id) && ("standard" !== CC.mapping ? (this.warnedNonStandardIds.has(CC.id) || (this.warnedNonStandardIds.add(CC.id), console.warn(`Controller "${CC.id}" has no standard button mapping, so it is ignored.`)), !1) : !this.requireTrustedPads || this.trustedIndices.has(CC.index))
      }
      setActive(CC) {
        this.activeInfo = CC ? {
          index: CC.index,
          id: CC.id,
          family: (0, aC.e)(CC.id, CC.vendorName)
        } : null;
        for (const DC of this.connectionListeners) DC(this.activeInfo)
      }
      readPads() {
        try {
          return this.readGamepads()
        } catch (CC) {
          return this.loggedReadError || (this.loggedReadError = !0, console.warn("Reading gamepads failed; controller input is unavailable.", CC)), []
        }
      }
      wake() {
        this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.jc))
      }
    }((() => cC ? cC.call(navigator) : []), !0);
    RC.listenForConnections()
  },
  10132: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => PC,
      f: () => AC,
      h: () => KC,
      j: () => aC
    });
    var oC = lC(10135);
    const aC = CC => {
        const DC = [];
        CC.holdingGun && DC.push({
          kind: "reload"
        }), CC.touchscreenActionButton && DC.push({
          kind: "touchButton",
          label: CC.touchscreenActionButton
        });
        for (const PC of null !== (lC = null === (aC = CC.customButtons) || void 0 === aC ? void 0 : aC.filter(oC.e)) && void 0 !== lC ? lC : []) {
          var lC, aC;
          DC.push({
            kind: "customButton",
            id: PC.id,
            icon: PC.icon,
            description: PC.description
          })
        }
        return DC
      },
      PC = CC => CC.length >= 2,
      AC = CC => "specialAction" !== CC.kind,
      KC = (CC, DC) => {
        if (null === CC || null === DC) return CC === DC;
        if (CC.kind !== DC.kind) return !1;
        switch (CC.kind) {
          case "reload":
            return !0;
          case "specialAction":
            return CC.action === DC.action;
          case "customButton":
            return CC.id === DC.id && CC.icon === DC.icon;
          case "touchButton":
            return CC.label === DC.label
        }
      }
  },
  10057: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => oC
    });
    const oC = {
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
  10130: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => bC,
      d: () => kC,
      f: () => cC,
      g: () => QC
    });
    var oC = lC(81),
      aC = lC(29),
      PC = lC(1692),
      AC = lC(10132),
      KC = lC(10139);
    let LC = null;
    const vC = () => LC,
      bC = CC => {
        (0, AC.h)(LC, CC) || (LC = CC, aC.h.zb(KC.e, LC))
      },
      cC = () => {
        const [CC, DC] = (0, oC.useState)(vC);
        return (0, PC.h)(KC.e, DC), CC
      };
    let hC = !1;
    const kC = CC => {
        CC !== hC && (hC = CC, aC.h.zb(KC.g, CC))
      },
      QC = () => {
        const [CC, DC] = (0, oC.useState)(hC);
        return (0, PC.h)(KC.g, DC), CC
      }
  },
  10145: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => AC,
      g: () => KC
    });
    var oC = lC(29),
      aC = lC(10139);
    let PC = !1;
    const AC = () => PC,
      KC = CC => {
        CC !== PC && (PC = CC, oC.h.zb(aC.i, PC))
      }
  },
  10141: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => KC,
      h: () => LC
    });
    var oC = lC(29),
      aC = lC(10139);
    let PC = null,
      AC = 0;
    const KC = () => PC,
      LC = CC => {
        null === CC && null === PC || (PC = null === CC ? null : {
          id: ++AC,
          holdMs: CC
        }, oC.h.zb(aC.k, PC))
      }
  },
  10139: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => PC,
      e: () => oC,
      g: () => aC,
      i: () => KC,
      k: () => LC,
      l: () => vC,
      n: () => AC
    });
    const oC = "controllerActionHintChanged",
      aC = "controllerActionWheelHintChanged",
      PC = "controllerOpenChat",
      AC = "controllerSneakToggledChanged",
      KC = "controllerAttackLatchedChanged",
      LC = "controllerDropStackHoldChanged",
      vC = "controllerPickBlockHintChanged"
  },
  10154: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => AC,
      d: () => KC
    });
    var oC = lC(29),
      aC = lC(10139);
    let PC = !1;
    const AC = () => PC,
      KC = CC => {
        CC !== PC && (PC = CC, oC.h.zb(aC.l, PC))
      }
  },
  10216: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => AC,
      d: () => KC
    });
    var oC = lC(29),
      aC = lC(10139);
    let PC = !1;
    const AC = () => PC,
      KC = CC => {
        CC !== PC && (PC = CC, oC.h.zb(aC.n, PC))
      }
  },
  10104: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => oC
    });
    class oC {
      constructor() {
        this.downAtMs = null
      }
      update(CC, DC, lC, oC) {
        if (CC) return this.downAtMs = lC, null;
        if (null === this.downAtMs) return null;
        const aC = lC - this.downAtMs >= oC;
        return DC ? aC ? (this.downAtMs = null, "hold") : null : (this.downAtMs = null, aC ? "hold" : "tap")
      }
      release() {
        this.downAtMs = null
      }
    }
  },
  9630: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => cC,
      e: () => hC,
      f: () => KC,
      j: () => RC,
      k: () => XC
    });
    var oC = lC(46),
      aC = lC(9595),
      PC = lC(9572);
    const AC = (() => {
        try {
          return lC(9632)
        } catch {
          return null
        }
      })(),
      KC = [...PC.Y, "LeftStick", "RightStick"],
      LC = new Map,
      vC = {
        xbox: "xbox",
        playstation: "playstation",
        nintendo: "nintendo",
        steamdeck: "steamdeck",
        generic: "xbox"
      },
      bC = (new Set(Object.values(vC)), {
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
      cC = (CC, DC) => {
        var lC, oC;
        return null !== (lC = null === (oC = bC[vC[CC]]) || void 0 === oC ? void 0 : oC[DC]) && void 0 !== lC ? lC : 1
      },
      hC = (CC, DC) => {
        const lC = `./${vC[CC]}/${DC}.svg`;
        let oC = LC.get(lC);
        return void 0 === oC && (oC = AC ? AC(lC) : "", LC.set(lC, oC)), oC
      },
      kC = new Set,
      QC = [],
      rC = CC => {
        if (!kC.has(CC)) {
          kC.add(CC);
          for (const DC of KC) {
            const lC = hC(CC, DC);
            if (lC) {
              const CC = new Image;
              CC.crossOrigin = "anonymous", CC.src = lC, QC.push(CC)
            }
          }
        }
      },
      yC = "controllerGlyphFamily";
    let iC = null;
    const XC = CC => {
        CC !== iC && (iC = CC, oC.i.setItem(yC, CC), rC(CC))
      },
      RC = () => {
        const CC = oC.i.getItem(yC);
        (0, aC.e)(CC) && CC !== iC && (iC = CC, rC(CC))
      }
  },
  10238: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => tC,
      f: () => FC
    });
    var oC = lC(81),
      aC = lC(29),
      PC = lC(1692),
      AC = lC(9583),
      KC = lC(9569),
      LC = lC(9612),
      vC = lC(9589);
    const bC = {
        x: 0,
        y: 0,
        z: 0
      },
      cC = Math.PI / 180,
      hC = CC => Math.hypot(CC.x, CC.y, CC.z),
      kC = (CC, DC) => ({
        x: CC.x * DC,
        y: CC.y * DC,
        z: CC.z * DC
      }),
      QC = (CC, DC) => ({
        x: CC.x + DC.x,
        y: CC.y + DC.y,
        z: CC.z + DC.z
      }),
      rC = (CC, DC) => ({
        x: CC.x - DC.x,
        y: CC.y - DC.y,
        z: CC.z - DC.z
      }),
      yC = CC => {
        const DC = hC(CC);
        return 0 === DC ? bC : kC(CC, 1 / DC)
      },
      iC = CC => ({
        min: {
          ...CC
        },
        max: {
          ...CC
        }
      }),
      XC = (CC, DC) => ({
        min: {
          x: Math.min(CC.min.x, DC.x),
          y: Math.min(CC.min.y, DC.y),
          z: Math.min(CC.min.z, DC.z)
        },
        max: {
          x: Math.max(CC.max.x, DC.x),
          y: Math.max(CC.max.y, DC.y),
          z: Math.max(CC.max.z, DC.z)
        }
      }),
      RC = (CC, DC) => CC.max.x - CC.min.x <= DC && CC.max.y - CC.min.y <= DC && CC.max.z - CC.min.z <= DC;
    class EC {
      constructor() {
        this.bias = bC, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = bC, this.windowSec = 0
      }
      update(CC) {
        const DC = this.gyroRange ? XC(this.gyroRange, CC.gyro) : iC(CC.gyro),
          lC = CC.accel ? this.accelRange ? XC(this.accelRange, CC.accel) : iC(CC.accel) : null;
        if (!RC(DC, 1) || lC && !RC(lC, .01)) return void this.restartWindow(CC);
        if (this.gyroRange = DC, this.accelRange = lC, this.sum = QC(this.sum, kC(CC.gyro, CC.dtSec)), this.windowSec += CC.dtSec, this.windowSec < 1) return;
        const oC = kC(this.sum, 1 / this.windowSec);
        if (hC(oC) > 5) return;
        const aC = rC(oC, this.bias);
        let PC = 0;
        !this.calibrated || this.windowSec >= 3 ? PC = 1 : hC(aC) <= 1 && (PC = Math.min(1, CC.dtSec / 1)), this.bias = QC(this.bias, kC(aC, PC)), this.calibrated = this.calibrated || PC > 0
      }
      correct(CC) {
        return rC(CC, this.bias)
      }
      getBias() {
        return this.bias
      }
      isCalibrated() {
        return this.calibrated
      }
      reset() {
        this.bias = bC, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = bC, this.windowSec = 0
      }
      restartWindow(CC) {
        this.gyroRange = iC(CC.gyro), this.accelRange = CC.accel ? iC(CC.accel) : null, this.sum = bC, this.windowSec = 0
      }
    }
    class xC {
      constructor() {
        this.down = null
      }
      update(CC, DC, lC) {
        const oC = yC(kC(DC, -1));
        if (!this.down) return this.down = oC, oC;
        const aC = kC(CC, cC * lC),
          PC = this.down,
          AC = {
            x: PC.x - (aC.y * PC.z - aC.z * PC.y),
            y: PC.y - (aC.z * PC.x - aC.x * PC.z),
            z: PC.z - (aC.x * PC.y - aC.y * PC.x)
          },
          KC = 0 === hC(oC) ? 0 : Math.min(1, lC / .25);
        var LC, vC;
        return this.down = yC((vC = KC, QC(LC = AC, kC(rC(oC, LC), vC)))), this.down
      }
      reset() {
        this.down = null
      }
    }
    class nC {
      constructor() {
        this.entries = [], this.windowSec = 0
      }
      apply(CC, DC, lC) {
        const oC = Math.hypot(CC, DC),
          aC = Math.max(0, Math.min(1, (oC - 2) / 2)),
          PC = {
            yaw: CC * (1 - aC),
            pitch: DC * (1 - aC),
            dtSec: lC
          };
        for (this.entries.push(PC), this.windowSec += lC; this.entries.length > 1 && this.windowSec - this.entries[0].dtSec >= .125;) this.windowSec -= this.entries[0].dtSec, this.entries.shift();
        let AC = 0,
          KC = 0;
        for (const vC of this.entries) AC += vC.yaw * vC.dtSec, KC += vC.pitch * vC.dtSec;
        const LC = this.windowSec > 0 ? {
          yaw: AC / this.windowSec,
          pitch: KC / this.windowSec
        } : {
          yaw: PC.yaw,
          pitch: PC.pitch
        };
        return {
          yaw: CC * aC + LC.yaw,
          pitch: DC * aC + LC.pitch
        }
      }
      reset() {
        this.entries = [], this.windowSec = 0
      }
    }
    class wC {
      constructor() {
        this.calibrator = new EC, this.gravity = new xC, this.smoother = new nC
      }
      process(CC, DC, lC) {
        const oC = Math.max(0, Math.min(.05, DC));
        this.calibrator.update({
          ...CC,
          dtSec: oC
        });
        const aC = this.calibrator.correct(CC.gyro);
        let PC = aC.y;
        "player" === lC && CC.accel && (PC = ((CC, DC) => {
          const lC = CC.y * DC.y + CC.z * DC.z;
          return -Math.sign(lC) * Math.min(1.41 * Math.abs(lC), Math.hypot(CC.y, CC.z))
        })(aC, this.gravity.update(aC, CC.accel, oC)));
        const AC = this.smoother.apply(PC, aC.x, oC),
          KC = ((CC, DC) => {
            const lC = Math.hypot(CC, DC);
            if (lC >= 1) return {
              yaw: CC,
              pitch: DC
            };
            const oC = lC / 1;
            return {
              yaw: CC * oC,
              pitch: DC * oC
            }
          })(AC.yaw, AC.pitch);
        return {
          yawDeg: KC.yaw * oC,
          pitchDeg: KC.pitch * oC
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
    const uC = (CC, DC) => {
      var lC, oC, aC;
      const PC = DC * cC,
        AC = null !== (lC = CC.beta) && void 0 !== lC ? lC : 0,
        KC = null !== (oC = CC.gamma) && void 0 !== oC ? oC : 0;
      return {
        x: AC * Math.cos(PC) - KC * Math.sin(PC),
        y: AC * Math.sin(PC) + KC * Math.cos(PC),
        z: null !== (aC = CC.alpha) && void 0 !== aC ? aC : 0
      }
    };
    var jC = lC(10241);
    class SC {
      constructor(CC, DC, lC) {
        this.hid = CC, this.sink = DC, this.onControllersChanged = lC, this.controllers = new Map, this.running = !1, this.openedCount = 0, this.opening = new Set, this.disconnectedWhileOpening = new Set, this.switchPacketCounter = 0, this.onConnect = CC => {
          this.openController(CC.device).catch((CC => {
            console.warn("Could not open motion controller", CC)
          }))
        }, this.onDisconnect = CC => {
          this.opening.has(CC.device) && this.disconnectedWhileOpening.add(CC.device);
          const DC = this.controllers.get(CC.device);
          DC && (this.forget(DC), this.onControllersChanged())
        }
      }
      async start() {
        if (this.running) return;
        this.running = !0, this.hid.addEventListener("connect", this.onConnect), this.hid.addEventListener("disconnect", this.onDisconnect);
        const CC = await this.hid.getDevices();
        for (const DC of CC) await this.openController(DC).catch((CC => {
          console.warn("Could not open motion controller", CC)
        }))
      }
      stop() {
        this.running = !1, this.hid.removeEventListener("connect", this.onConnect), this.hid.removeEventListener("disconnect", this.onDisconnect);
        for (const CC of [...this.controllers.values()]) this.forget(CC);
        this.onControllersChanged()
      }
      async request() {
        const CC = await this.hid.requestDevice({
          filters: jC.l
        });
        let DC = 0;
        for (const lC of CC) await this.openController(lC).catch((CC => {
          console.warn("Could not open motion controller", CC), DC++
        }));
        return DC
      }
      async hasGrantedController() {
        return (await this.hid.getDevices()).some((CC => null !== (0, jC.f)(CC.vendorId, CC.productId)))
      }
      getConnectedKinds() {
        return [...this.controllers.values()].map((CC => CC.kind))
      }
      forget(CC) {
        CC.device.removeEventListener("inputreport", CC.onReport), this.controllers.get(CC.device) === CC && this.controllers.delete(CC.device)
      }
      async openController(CC) {
        const DC = (0, jC.f)(CC.vendorId, CC.productId);
        if (!DC || !this.running || this.controllers.has(CC) || this.opening.has(CC)) return;
        this.opening.add(CC);
        let lC = !1;
        try {
          CC.opened || await CC.open()
        } finally {
          this.opening.delete(CC), lC = this.disconnectedWhileOpening.delete(CC)
        }
        if (lC) return void CC.close().catch((CC => {
          console.debug("Could not close an unplugged motion controller", CC)
        }));
        if (!this.running) return;
        const oC = {
          device: CC,
          kind: DC,
          lastClock: null,
          lastEventMs: null,
          lastReadingMs: -1 / 0,
          openedOrder: this.openedCount++,
          onReport: CC => {
            this.onReport(oC, CC)
          }
        };
        this.controllers.set(CC, oC), CC.addEventListener("inputreport", oC.onReport), this.onControllersChanged();
        try {
          await this.enableMotion(oC)
        } catch (aC) {
          console.warn(`Could not turn on motion for ${DC}`, aC), this.controllers.get(CC) === oC && (this.forget(oC), this.onControllersChanged())
        }
      }
      async enableMotion(CC) {
        let {
          device: DC,
          kind: lC
        } = CC;
        if ((0, jC.i)(lC))
          for (const oC of jC.z[lC]) await DC.receiveFeatureReport(oC).catch((CC => {
            console.debug(`Motion controller feature report ${oC} unavailable`, CC)
          }));
        else
          for (let oC = 0; oC < 2; oC++)
            for (const {
                subcommand: CC,
                args: lC
              }
              of jC.B) await DC.sendReport(jC.D, (0, jC.c)(this.switchPacketCounter++, CC, lC)), await new Promise((CC => {
              setTimeout(CC, 60)
            }))
      }
      onReport(CC, DC) {
        const lC = (0, jC.s)(CC.kind, DC.reportId, DC.data, CC.device.productId);
        if (!lC) return;
        const oC = null === CC.lastEventMs ? 0 : (DC.timeStamp - CC.lastEventMs) / 1e3;
        CC.lastEventMs = DC.timeStamp;
        let aC = lC.dtSec;
        if (null !== aC && oC > 0 && (aC = Math.max(.001, Math.min(.017, oC / lC.readings.length))), null === aC && null !== lC.sensorClock && (0, jC.i)(CC.kind)) {
          const DC = (0, jC.w)(CC.kind, CC.lastClock, lC.sensorClock);
          CC.lastClock = lC.sensorClock, aC = 0 === DC ? null : DC
        }
        if (CC.lastReadingMs = DC.timeStamp, this.isPreferred(CC, DC.timeStamp))
          for (const AC of lC.readings) {
            var PC;
            this.sink(AC, null !== (PC = aC) && void 0 !== PC ? PC : oC, `hid${CC.openedOrder}`)
          }
      }
      isPreferred(CC, DC) {
        const lC = CC => 1e6 * jC.r[CC.kind] + CC.openedOrder;
        for (const oC of this.controllers.values())
          if (oC !== CC && DC - oC.lastReadingMs < 500 && lC(oC) < lC(CC)) return !1;
        return !0
      }
    }
    var BC = lC(125);
    const sC = () => DeviceMotionEvent,
      ZC = () => "undefined" !== typeof window && "undefined" !== typeof DeviceMotionEvent && window.isSecureContext && (0, BC.isMobile)(),
      UC = () => {
        var CC;
        const DC = null === (CC = window.screen.orientation) || void 0 === CC ? void 0 : CC.angle;
        return "number" === typeof DC ? DC : "number" === typeof window.orientation ? window.orientation : 0
      };
    class TC {
      constructor(CC, DC) {
        this.sink = CC, this.onStateChanged = DC, this.state = "off", this.lastEventMs = null, this.noSensorTimer = null, this.wanted = !1, this.permissionRequest = null, this.granted = !1, this.onGesture = () => {
          this.requestPermission().catch((CC => {
            console.warn("Could not enable the motion sensor", CC)
          }))
        }, this.onMotion = CC => {
          const DC = CC.rotationRate;
          if (!DC || null === DC.alpha && null === DC.beta && null === DC.gamma) return;
          const lC = null === this.lastEventMs ? 0 : (CC.timeStamp - this.lastEventMs) / 1e3;
          this.lastEventMs = CC.timeStamp, this.clearNoSensorTimer(), this.setState("on"), this.sink({
            gyro: uC(DC, UC()),
            accel: null
          }, lC, "phone")
        }
      }
      getState() {
        return this.state
      }
      start() {
        if (this.wanted = !0, "off" === this.state) return "function" !== typeof sC().requestPermission || this.granted ? void this.listen() : (this.setState("needsPermission"), void this.armGestureRequest())
      }
      requestPermission() {
        return this.permissionRequest || (this.permissionRequest = this.askPermission().finally((() => {
          this.permissionRequest = null
        }))), this.permissionRequest
      }
      async askPermission() {
        const CC = sC().requestPermission;
        if (!this.wanted) return;
        if ("function" !== typeof CC) return void this.listen();
        let DC;
        this.disarmGestureRequest();
        try {
          DC = await CC.call(DeviceMotionEvent)
        } catch (lC) {
          throw this.wanted && "needsPermission" === this.state && this.armGestureRequest(), lC
        }
        this.wanted && ("granted" === DC ? (this.granted = !0, this.listen()) : this.setState("denied"))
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
      setState(CC) {
        this.state !== CC && (this.state = CC, this.onStateChanged())
      }
    }
    const dC = "controllerGyroStatusChanged",
      MC = {
        mJ: 0,
        GJ: 0
      },
      IC = CC => {
        var DC, lC;
        return "undefined" === typeof document || (null === (DC = null === (lC = document.featurePolicy) || void 0 === lC ? void 0 : lC.allowsFeature(CC)) || void 0 === DC || DC)
      };
    class eC {
      constructor() {
        this.processor = new wC, this.hid = void 0, this.hidBlocked = void 0, this.phone = void 0, this.phoneBlocked = void 0, this.source = null, this.pendingYawDeg = 0, this.pendingPitchDeg = 0, this.lastDrainMs = -1 / 0, this.lastHidReadingMs = -1 / 0, this.running = !1, this.phoneRunning = !1, this.syncWithSettings = CC => {
          const DC = CC.gyroAiming && KC.d.hasConnectedPad();
          var lC, oC;
          DC !== this.phoneRunning && (this.phoneRunning = DC, DC ? null === (lC = this.phone) || void 0 === lC || lC.start() : null === (oC = this.phone) || void 0 === oC || oC.stop());
          if (CC.gyroAiming !== this.running) {
            var aC, PC;
            if (this.running = CC.gyroAiming, this.running) null === (aC = this.hid) || void 0 === aC || aC.start().catch((CC => {
              console.warn("Could not open motion controllers", CC)
            }));
            else null === (PC = this.hid) || void 0 === PC || PC.stop(), this.processor.reset(), this.source = null, this.discardPending();
            this.publishStatus()
          }
        }, this.publishStatus = () => {
          aC.h.zb(dC, this.getStatus())
        };
        const CC = (() => {
            var CC;
            return "undefined" !== typeof navigator && window.isSecureContext && null !== (CC = navigator.hid) && void 0 !== CC ? CC : null
          })(),
          DC = IC("hid");
        this.hidBlocked = null !== CC && !DC, this.hid = CC && DC ? new SC(CC, ((CC, DC, lC) => {
          this.lastHidReadingMs = performance.now(), this.feed(CC, DC, "player", lC)
        }), this.publishStatus) : null;
        const lC = IC("accelerometer") && IC("gyroscope");
        this.phoneBlocked = ZC() && !lC, this.phone = ZC() && lC ? new TC(((CC, DC, lC) => {
          performance.now() - this.lastHidReadingMs >= 500 && this.feed(CC, DC, "local", lC)
        }), this.publishStatus) : null, aC.h.subscribe(vC.h, this.syncWithSettings), KC.d.onConnectedPadsChanged((() => {
          this.syncWithSettings((0, vC.k)()), this.publishStatus()
        })), this.syncWithSettings((0, vC.k)())
      }
      isSupported() {
        return null !== this.hid || null !== this.phone
      }
      getStatus() {
        var CC, DC, lC, oC;
        return {
          hidSupported: null !== this.hid,
          hidBlocked: this.hidBlocked,
          phoneSupported: null !== this.phone,
          phoneBlocked: this.phoneBlocked,
          controllers: null !== (CC = null === (DC = this.hid) || void 0 === DC ? void 0 : DC.getConnectedKinds()) && void 0 !== CC ? CC : [],
          phoneMotion: null !== (lC = null === (oC = this.phone) || void 0 === oC ? void 0 : oC.getState()) && void 0 !== lC ? lC : "off",
          padConnected: KC.d.hasConnectedPad()
        }
      }
      async connectController() {
        return this.hid ? this.hid.request() : 0
      }
      async connectControllerIfNoneGranted() {
        this.hid && !await this.hid.hasGrantedController() && await this.hid.request()
      }
      async allowPhoneMotion() {
        var CC;
        await (null === (CC = this.phone) || void 0 === CC ? void 0 : CC.requestPermission())
      }
      drainLookDelta() {
        const CC = performance.now();
        CC - this.lastDrainMs > 500 && this.discardPending(), this.lastDrainMs = CC;
        const DC = {
          yawDeg: this.pendingYawDeg,
          pitchDeg: this.pendingPitchDeg
        };
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0;
        const lC = (0, vC.k)();
        return lC.gyroAiming && (CC => {
          let {
            activation: DC,
            isHeld: lC,
            useButton: oC,
            gyroButton: aC
          } = CC;
          return "always" === DC || lC("aiming" === DC ? oC : aC)
        })({
          activation: lC.gyroActivation,
          isHeld: CC => LC.c.isButtonHeld(CC),
          useButton: (0, AC.i)("use"),
          gyroButton: lC.gyroButton
        }) ? ((CC, DC) => ({
          mJ: -CC.yawDeg * DC * cC,
          GJ: -CC.pitchDeg * DC * cC
        }))(DC, lC.gyroSensitivity) : MC
      }
      discardPending() {
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0
      }
      injectMotion(CC, DC) {
        this.feed(CC, DC, "local", "injected")
      }
      getCalibration() {
        return this.processor.getCalibration()
      }
      feed(CC, DC, lC, oC) {
        this.source !== oC && (this.processor.reset(), this.source = oC);
        const aC = this.processor.process(CC, DC, lC);
        this.pendingYawDeg += aC.yawDeg, this.pendingPitchDeg += aC.pitchDeg
      }
    }
    let qC = null;
    const tC = () => (qC || (qC = new eC), qC),
      FC = () => {
        const [CC, DC] = (0, oC.useState)((() => tC().getStatus()));
        return (0, PC.h)(dC, DC), (0, oC.useEffect)((() => {
          DC(tC().getStatus())
        }), []), CC
      }
  },
  10241: (CC, DC, lC) => {
    lC.d(DC, {
      B: () => nC,
      D: () => RC,
      c: () => xC,
      f: () => LC,
      i: () => oC,
      l: () => KC,
      n: () => vC,
      r: () => bC,
      s: () => XC,
      w: () => yC,
      z: () => wC
    });
    const oC = CC => "dualShock4" === CC || "dualSense" === CC,
      aC = 1356,
      PC = 1406,
      AC = [{
        vendorId: aC,
        productId: 1476,
        kind: "dualShock4"
      }, {
        vendorId: aC,
        productId: 2508,
        kind: "dualShock4"
      }, {
        vendorId: aC,
        productId: 2976,
        kind: "dualShock4"
      }, {
        vendorId: aC,
        productId: 3302,
        kind: "dualSense"
      }, {
        vendorId: aC,
        productId: 3570,
        kind: "dualSense"
      }, {
        vendorId: PC,
        productId: 8201,
        kind: "switchPro"
      }, {
        vendorId: PC,
        productId: 8198,
        kind: "joyConLeft"
      }, {
        vendorId: PC,
        productId: 8199,
        kind: "joyConRight"
      }],
      KC = AC.map((CC => {
        let {
          vendorId: DC,
          productId: lC
        } = CC;
        return {
          vendorId: DC,
          productId: lC
        }
      })),
      LC = (CC, DC) => {
        var lC, oC;
        return null !== (lC = null === (oC = AC.find((lC => lC.vendorId === CC && lC.productId === DC))) || void 0 === oC ? void 0 : oC.kind) && void 0 !== lC ? lC : null
      },
      vC = {
        dualShock4: "DualShock 4",
        dualSense: "DualSense",
        switchPro: "Switch Pro Controller",
        joyConLeft: "Joy-Con (L)",
        joyConRight: "Joy-Con (R)"
      },
      bC = {
        dualSense: 0,
        dualShock4: 0,
        switchPro: 0,
        joyConRight: 1,
        joyConLeft: 2
      },
      cC = 2e3 / 32767,
      hC = 1 / 8192,
      kC = 936 / 13371,
      QC = (CC, DC, lC) => ({
        x: CC.getInt16(DC, !0) * lC,
        y: CC.getInt16(DC + 2, !0) * lC,
        z: CC.getInt16(DC + 4, !0) * lC
      }),
      rC = CC => 0 === CC.x && 0 === CC.y && 0 === CC.z,
      yC = (CC, DC, lC) => null === DC ? null : "dualShock4" === CC ? 16 * (lC - DC & 65535) / 3 / 1e6 : (lC - DC >>> 0) / 3 / 1e6,
      iC = (CC, DC) => "joyConRight" === DC ? {
        x: CC.y,
        y: -CC.z,
        z: -CC.x
      } : {
        x: -CC.y,
        y: CC.z,
        z: -CC.x
      },
      XC = (CC, DC, lC, aC) => oC(CC) ? ((CC, DC, lC, oC) => {
        const aC = ((CC, DC, lC) => "dualShock4" === CC ? 1 === DC && lC >= 63 ? 0 : 17 === DC && lC >= 65 ? 2 : null : 1 === DC && lC >= 62 ? 0 : 49 === DC && lC >= 63 ? 1 : null)(CC, DC, lC.byteLength);
        if (null === aC) return null;
        if (2976 === oC && 1 === DC && 0 !== (4 & lC.getUint8(30))) return null;
        const PC = aC + ("dualShock4" === CC ? 12 : 15),
          AC = QC(lC, PC, cC),
          KC = QC(lC, PC + 6, hC);
        return rC(AC) && rC(KC) ? null : {
          readings: [{
            gyro: AC,
            accel: KC
          }],
          dtSec: null,
          sensorClock: "dualShock4" === CC ? lC.getUint16(aC + 9, !0) : lC.getUint32(aC + 27, !0)
        }
      })(CC, DC, lC, aC) : ((CC, DC, lC) => {
        if (48 !== DC && 49 !== DC || lC.byteLength < 48) return null;
        const oC = [];
        for (let aC = 0; aC < 3; aC++) {
          const DC = QC(lC, 12 + 12 * aC, 244e-6),
            PC = QC(lC, 18 + 12 * aC, kC);
          if (rC(PC) && rC(DC)) return null;
          oC.push({
            gyro: iC(PC, CC),
            accel: iC(DC, CC)
          })
        }
        return {
          readings: oC,
          dtSec: .005,
          sensorClock: null
        }
      })(CC, DC, lC),
      RC = 1,
      EC = [0, 1, 64, 64, 0, 1, 64, 64],
      xC = (CC, DC, lC) => new Uint8Array([15 & CC, ...EC, DC, ...lC]),
      nC = [{
        subcommand: 64,
        args: [1]
      }, {
        subcommand: 3,
        args: [48]
      }],
      wC = {
        dualShock4: [2, 5],
        dualSense: [5]
      }
  },
  9621: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => eC,
      g: () => HC,
      h: () => nC,
      k: () => kC.i,
      o: () => FC,
      s: () => tC,
      w: () => wC,
      z: () => JC,
      A: () => kC.n,
      D: () => kC.t,
      F: () => WC,
      H: () => kC.B,
      K: () => TC
    });
    var oC = lC(81),
      aC = lC(22),
      PC = lC(29),
      AC = lC(1692),
      KC = lC(1438),
      LC = lC(9589),
      vC = lC(9628),
      bC = lC(9580),
      cC = lC(9569),
      hC = lC(9630),
      kC = lC(1642),
      QC = lC(9572),
      rC = lC(10043),
      yC = lC(5389),
      iC = lC(141);
    class XC {
      constructor(CC) {
        this.deps = CC, this.pads = new Map
      }
      observe(CC, DC, lC) {
        if (!this.deps.touchOnly) return;
        const oC = this.pads.get(DC.id);
        "proven" !== oC && lC ? (this.pads.set(DC.id, "proven"), void 0 !== oC && this.deps.onReleased(DC, CC, CC.timestampMs - oC)) : void 0 === oC && (this.pads.set(DC.id, CC.timestampMs), this.deps.onHeld(DC, CC)), this.deps.setMayHide("proven" === this.pads.get(DC.id))
      }
    }
    const RC = CC => CC.values.flatMap(((CC, DC) => CC >= QC.Q ? [String(DC)] : [])).join(",") || "none",
      EC = (CC, DC, oC, aC, PC) => {
        const AC = (0, kC.e)(),
          KC = document.visibilityState,
          LC = document.hasFocus(),
          vC = "eK" === CC ? "touch HUD pad held" : "touch HUD pad released";
        Promise.all([Promise.resolve().then((() => lC(4178))), Promise.resolve().then((() => lC(1458))), Promise.resolve().then((() => lC(157)))]).then((lC => {
          let [{
            logControllerHudHoldToGtag: bC
          }, {
            logClientLineFromEveryPage: cC
          }, {
            siteUsed: hC
          }] = lC;
          bC(CC, DC.family, null === PC ? void 0 : Math.round(PC / 1e3)), cC(vC, xC(DC, oC, aC, PC, AC, KC, LC, hC))
        }), (() => {}))
      },
      xC = (CC, DC, lC, oC, aC, PC, AC, KC) => {
        var LC;
        const vC = {
          pad_id: CC.id.slice(0, 120),
          pad_family: CC.family,
          pad_mapping: null !== (LC = null === lC || void 0 === lC ? void 0 : lC.mapping) && void 0 !== LC ? LC : "unread",
          pad_axes: lC ? String(lC.axes.length) : "unread",
          pad_buttons: lC ? String(lC.buttons.length) : "unread",
          pressed: RC(DC),
          ms_since_touch: null === aC ? "none" : String(Math.round(DC.timestampMs - aC)),
          visibility: PC,
          focused: String(AC),
          site: KC
        };
        return null !== oC && (vC.held_ms = String(Math.round(oC))), vC
      };
    const nC = CC => !CC.repeat && !(0, rC.b)(CC.key),
      wC = "PadHidesCursor";
    let uC = !1;
    const jC = CC => {
        CC !== uC && (uC = CC, document.documentElement.classList.toggle(wC, CC))
      },
      SC = new class {
        constructor() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
        observe(CC) {
          let DC = !1,
            lC = !1;
          CC.values.forEach(((CC, oC) => {
            const aC = CC >= (this.buttonsDown[oC] ? QC.S : QC.Q);
            aC && !this.buttonsDown[oC] && (DC = !0, lC = !0), this.buttonsDown[oC] = aC
          }));
          return [CC.leftStick, CC.rightStick].forEach(((CC, oC) => {
            const aC = this.stickAnchors[oC];
            Math.hypot(CC.x, CC.y) < (aC ? QC.S : .3) ? this.stickAnchors[oC] = null : (!aC || Math.hypot(CC.x - aC.x, CC.y - aC.y) >= .3) && (this.stickAnchors[oC] = {
              x: CC.x,
              y: CC.y
            }, DC = !0, lC ||= !aC)
          })), DC && (this.lastActivityMs = CC.timestampMs), this.onlyMovedOn = DC && !lC, DC
        }
        wasOnlyMoveOn() {
          return this.onlyMovedOn
        }
        isHolding(CC) {
          return !(CC - this.lastActivityMs >= 1e3) && (this.buttonsDown.some((CC => CC)) || this.stickAnchors.some((CC => null !== CC)))
        }
        isStickOffRest() {
          return this.stickAnchors.some((CC => null !== CC))
        }
        reset() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
      },
      BC = (sC = () => cC.d.getActiveGamepad(), new XC({
        touchOnly: "touchOnly" === (0, iC.c)(),
        setMayHide: kC.q,
        onHeld: (CC, DC) => {
          EC("eK", CC, DC, sC(), null)
        },
        onReleased: (CC, DC, lC) => {
          EC("released", CC, DC, sC(), lC)
        }
      }));
    var sC;
    let ZC = null,
      UC = !1;
    const TC = () => UC;
    let dC = null,
      MC = !1,
      IC = null;
    const eC = () => IC;
    let qC = !1;
    const tC = (CC, DC) => {
        if (!SC.observe(CC)) return !1;
        if (BC.observe(CC, DC, SC.isStickOffRest()), qC && SC.wasOnlyMoveOn() && !(0, kC.i)()) return !1;
        qC = !1, UC = !1;
        const lC = !(0, kC.i)();
        return lC && (ZC = CC, IC = !uC && MC && dC ? {
          ...dC
        } : null), MC = !1, (0, kC.n)("gamepad"), jC(!0), (0, hC.k)((0, LC.n)()), lC
      },
      FC = CC => !(0, kC.i)() || CC === ZC,
      JC = () => {
        SC.reset()
      },
      OC = () => {
        const CC = aC.e.get("activeInputDevice"),
          DC = "gamepad" === CC ? cC.d.getActivePad() : null;
        return {
          device: CC,
          inGame: (0, KC.z)(),
          padMovesMouse: null !== DC && (0, bC.f)(DC.id)
        }
      },
      VC = CC => {
        document.pointerLockElement ? dC = null : (dC ??= {
          x: 0,
          y: 0
        }, dC.x = CC.clientX, dC.y = CC.clientY)
      },
      HC = () => {
        const CC = new yC.c,
          DC = DC => {
            CC.reset(), qC = !1, (0, kC.n)(DC)
          },
          lC = CC => {
            if (CC.isTrusted) {
              if (CC instanceof KeyboardEvent) {
                if ((0, kC.l)(CC), !nC(CC)) return;
                UC = !0
              }
              if (CC instanceof PointerEvent && "touch" === CC.pointerType) return dC = null, void DC("touch");
              CC instanceof PointerEvent && (VC(CC), MC = !0), ("pointerdown" !== CC.type || (CC => {
                let {
                  device: DC,
                  inGame: lC,
                  padMovesMouse: oC
                } = CC;
                return !("gamepad" === DC && oC && lC)
              })(OC())) && DC("keyboardMouse")
            }
          },
          oC = CC => {
            CC.isTrusted && (dC = null, DC("touch"))
          },
          AC = CC => {
            CC.isTrusted && "touch" !== CC.pointerType && !CC.relatedTarget && (dC = null)
          },
          KC = lC => {
            if (!lC.isTrusted || "touch" === lC.pointerType) return;
            VC(lC);
            const oC = lC.movementX || 0,
              PC = lC.movementY || 0;
            if (0 === oC && 0 === PC) return;
            if (MC = !0, jC(!1), "keyboardMouse" === aC.e.get("activeInputDevice")) return;
            const AC = SC.isHolding(lC.timeStamp),
              KC = OC(),
              LC = (CC => {
                let {
                  device: DC,
                  inGame: lC,
                  padMovesMouse: oC,
                  padHolding: aC
                } = CC;
                return ("gamepad" !== DC || !oC) && "keyboardMouse" !== DC && (lC || !aC)
              })({
                ...KC,
                inGame: KC.inGame && (0, vC.e)(),
                padHolding: AC
              });
            LC && CC.add(oC, PC, lC.timeStamp) && (DC("keyboardMouse"), qC = SC.isStickOffRest())
          },
          LC = CC => {
            jC("gamepad" === CC)
          },
          bC = {
            capture: !0,
            passive: !0
          };
        window.addEventListener("keydown", lC, bC), window.addEventListener("pointerdown", lC, bC), window.addEventListener("wheel", lC, bC), window.addEventListener("touchstart", oC, bC), window.addEventListener("pointermove", KC, bC), window.addEventListener("pointerout", AC, bC);
        const cC = PC.h.subscribe("appManagerUpdated|activeInputDevice", LC);
        return LC(aC.e.get("activeInputDevice")), () => {
          window.removeEventListener("keydown", lC, bC), window.removeEventListener("pointerdown", lC, bC), window.removeEventListener("wheel", lC, bC), window.removeEventListener("touchstart", oC, bC), window.removeEventListener("pointermove", KC, bC), window.removeEventListener("pointerout", AC, bC), dC = null, PC.h.unsubscribe(cC), jC(!1)
        }
      },
      WC = () => {
        const [CC, DC] = (0, oC.useState)(LC.n);
        return (0, AC.h)(LC.e, (() => {
          DC((0, LC.n)())
        })), (0, AC.h)(cC.b, (() => {
          DC((0, LC.n)())
        })), CC
      }
  },
  9595: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => oC,
      e: () => aC
    });
    const oC = ["xbox", "playstation", "nintendo", "steamdeck", "generic"],
      aC = CC => oC.includes(CC)
  },
  10086: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => AC,
      c: () => PC,
      g: () => LC,
      h: () => KC
    });
    var oC = lC(1692),
      aC = lC(1654);
    const PC = "controllerInventoryCursorChanged",
      AC = {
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
      KC = () => {
        var CC, DC;
        return (0, oC.k)(PC, null !== (CC = null === (DC = (0, aC.d)()) || void 0 === DC ? void 0 : DC.getInventoryCursorState()) && void 0 !== CC ? CC : AC)
      },
      LC = () => {
        var CC, DC;
        return null !== (CC = null === (DC = (0, aC.d)()) || void 0 === DC ? void 0 : DC.isPadSteppingSlots()) && void 0 !== CC && CC
      }
  },
  10080: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => hC,
      f: () => KC,
      h: () => LC,
      j: () => AC,
      n: () => PC,
      r: () => bC,
      t: () => cC
    });
    let oC = null;
    const aC = new Set,
      PC = CC => (oC = CC, () => {
        if (oC === CC) {
          oC = null;
          for (const CC of aC) CC()
        }
      }),
      AC = CC => (aC.add(CC), () => {
        aC.delete(CC)
      }),
      KC = () => oC,
      LC = () => null !== oC;
    let vC = null;
    const bC = CC => {
        vC = CC
      },
      cC = () => {
        const CC = vC;
        return vC = null, CC
      },
      hC = (CC, DC) => {
        var lC, oC;
        return null !== (lC = null !== (oC = CC.find((CC => CC.element === DC))) && void 0 !== oC ? oC : CC.find((CC => CC.element.contains(DC)))) && void 0 !== lC ? lC : null
      }
  },
  10091: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => PC,
      g: () => AC
    });
    var oC = lC(81);
    const aC = new WeakMap,
      PC = CC => {
        var DC, lC;
        return null !== (DC = null === (lC = aC.get(CC)) || void 0 === lC ? void 0 : lC.current) && void 0 !== DC ? DC : null
      },
      AC = (CC, DC) => {
        const lC = (0, oC.useRef)(DC);
        lC.current = DC;
        const PC = (0, oC.useRef)(null);
        (0, oC.useEffect)((() => {
          const DC = CC.current,
            oC = PC.current;
          DC !== oC && (oC && aC.get(oC) === lC && aC.delete(oC), PC.current = DC, DC && aC.set(DC, lC))
        })), (0, oC.useEffect)((() => () => {
          const CC = PC.current;
          CC && aC.get(CC) === lC && aC.delete(CC), PC.current = null
        }), [])
      }
  },
  10211: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => KC,
      g: () => vC,
      h: () => cC,
      j: () => bC,
      n: () => LC,
      o: () => kC
    });
    var oC = lC(29),
      aC = lC(2314),
      PC = lC(1654),
      AC = lC(1642);
    const KC = CC => {
        var DC, lC;
        return (0, AC.i)() && null !== (DC = null === (lC = (0, PC.d)()) || void 0 === lC ? void 0 : lC.getGlyphForNoaAction(CC)) && void 0 !== DC ? DC : null
      },
      LC = "controllerGlyph:",
      vC = CC => {
        var DC, lC;
        return null !== (DC = null === (lC = (0, PC.d)()) || void 0 === lC ? void 0 : lC.getPadGlyphIconName(CC)) && void 0 !== DC ? DC : `${LC}xbox/${CC}`
      },
      bC = CC => CC.startsWith(LC),
      cC = CC => {
        var DC, lC;
        return bC(CC) && null !== (DC = null === (lC = (0, PC.d)()) || void 0 === lC ? void 0 : lC.getPadGlyphIconUrl(CC)) && void 0 !== DC ? DC : null
      },
      hC = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", AC.d, aC.e, aC.c],
      kC = CC => {
        const DC = hC.map((DC => oC.h.subscribe(DC, CC)));
        return () => {
          for (const CC of DC) oC.h.unsubscribe(CC)
        }
      }
  },
  9628: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => vC,
      e: () => bC,
      f: () => LC,
      g: () => KC
    });
    var oC = lC(22),
      aC = lC(1885),
      PC = lC(2011);
    const AC = new Map,
      KC = (CC, DC) => (AC.has(CC) && console.warn(`Gameplay blocker "${CC}" registered twice; the newer one replaces it.`), AC.set(CC, DC), () => {
        AC.get(CC) === DC && AC.delete(CC)
      }),
      LC = () => (0, PC.b)(document.activeElement),
      vC = function() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const [DC, lC] of AC)
          if (!CC.includes(DC) && lC()) return DC;
        return null
      },
      bC = function() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return "inGame" === oC.e.get("gameState") && (!(0, aC.p)() && (!LC() && null === vC(CC)))
      }
  },
  9572: (CC, DC, lC) => {
    lC.d(DC, {
      $: () => nC,
      B: () => PC,
      C: () => cC,
      E: () => RC,
      H: () => ZC,
      I: () => EC,
      J: () => iC,
      N: () => yC,
      O: () => vC,
      Q: () => hC,
      S: () => kC,
      V: () => aC,
      Y: () => oC,
      bb: () => BC,
      d: () => TC,
      eb: () => UC,
      h: () => sC,
      ib: () => xC,
      j: () => bC,
      m: () => LC,
      o: () => KC,
      s: () => uC,
      w: () => XC,
      x: () => wC
    });
    const oC = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "View", "Menu", "LS", "RS", "Up", "Down", "Left", "Right", "Home"],
      aC = oC.length,
      PC = function() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return {
          values: new Array(aC).fill(0),
          leftStick: {
            x: 0,
            y: 0
          },
          rightStick: {
            x: 0,
            y: 0
          },
          timestampMs: CC
        }
      },
      AC = Object.fromEntries(oC.map(((CC, DC) => [CC, DC]))),
      KC = CC => AC[CC],
      LC = function(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .95;
        const oC = Math.hypot(CC.x, CC.y);
        if (oC <= DC) return {
          x: 0,
          y: 0
        };
        const aC = Math.min(1, (oC - DC) / Math.max(1e-4, lC - DC));
        return {
          x: CC.x / oC * aC,
          y: CC.y / oC * aC
        }
      },
      vC = ["exponential", "linear", "boost"],
      bC = (CC, DC) => {
        const lC = Math.hypot(CC.x, CC.y);
        if (0 === lC) return {
          x: 0,
          y: 0
        };
        const oC = ((CC, DC) => {
          const lC = Math.max(0, Math.min(1, CC));
          return "linear" === DC ? lC : lC * lC
        })(lC, DC);
        return {
          x: CC.x / lC * oC,
          y: CC.y / lC * oC
        }
      },
      cC = .5,
      hC = .3,
      kC = .2,
      QC = KC("LT"),
      rC = KC("RT"),
      yC = CC => CC === QC || CC === rC,
      iC = (CC, DC) => {
        const lC = KC(DC);
        return yC(lC) ? CC[lC] > .35 : CC[lC] >= cC
      },
      XC = (CC, DC) => CC.map(((CC, lC) => yC(lC) ? DC[lC] ? CC > .35 : CC >= .55 : CC >= cC)),
      RC = ["Up", "Down", "Left", "Right"],
      EC = CC => RC.includes(CC),
      xC = function(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .5;
        return Math.hypot(CC.x, CC.y) < DC ? null : Math.abs(CC.x) > Math.abs(CC.y) ? CC.x > 0 ? "Right" : "Left" : CC.y > 0 ? "Down" : "Up"
      },
      nC = {
        initialDelayMs: 350,
        intervalMs: 120
      },
      wC = {
        initialDelayMs: 350,
        intervalMs: 150
      },
      uC = ["default", "slow", "off"],
      jC = 800,
      SC = 250,
      BC = (CC, DC) => "off" === DC ? null : "slow" === DC ? {
        initialDelayMs: Math.max(CC.initialDelayMs, jC),
        intervalMs: Math.max(CC.intervalMs, SC)
      } : CC;
    class sC {
      constructor(CC) {
        this.readTiming = CC, this.eK = !1, this.timing = null, this.nextFireMs = 0
      }
      update(CC, DC) {
        return CC ? this.eK ? !!(this.timing && DC >= this.nextFireMs) && (this.nextFireMs = DC + this.timing.intervalMs, !0) : (this.eK = !0, this.timing = this.readTiming(), this.nextFireMs = DC + (null !== (lC = null === (oC = this.timing) || void 0 === oC ? void 0 : oC.initialDelayMs) && void 0 !== lC ? lC : 0), !0) : (this.eK = !1, !1);
        var lC, oC
      }
      reset() {
        this.eK = !1
      }
    }
    const ZC = {
        initialDelayMs: 350,
        intervalMs: 80
      },
      UC = {
        initialDelayMs: 400,
        intervalMs: 90
      };
    class TC {
      constructor(CC) {
        this.timer = CC, this.direction = null
      }
      update(CC, DC) {
        return CC !== this.direction && (this.timer.reset(), this.direction = CC), this.timer.update(null !== CC, DC) ? CC : null
      }
      reset() {
        this.timer.reset(), this.direction = null
      }
    }
  },
  10099: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => aC,
      i: () => PC
    });
    let oC = -1 / 0;
    const aC = () => {
        oC = performance.now()
      },
      PC = CC => performance.now() - oC < CC
  },
  10052: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => AC,
      f: () => PC
    });
    var oC = lC(9589),
      aC = lC(9572);
    const PC = CC => (0, aC.bb)(CC, (0, oC.k)().buttonRepeat),
      AC = CC => new aC.h((() => PC(CC)))
  },
  9608: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => LC,
      h: () => PC,
      i: () => KC
    });
    var oC = lC(29),
      aC = lC(9589);
    const PC = (CC, DC) => "OpenShop" === CC ? "shop" === DC : "OpenLobbyLeaderboard" !== CC || "leaderboard" === DC;
    let AC = !1;
    const KC = CC => {
        CC !== AC && (AC = CC, oC.h.zb(aC.e, (0, aC.k)()))
      },
      LC = () => ((CC, DC) => "shop" === CC && DC ? "shop" : "leaderboard")((0, aC.k)().leaderboardButton, AC)
  },
  9604: (CC, DC, lC) => {
    lC.d(DC, {
      B: () => KC,
      Bb: () => uC,
      F: () => xC,
      H: () => hC,
      L: () => kC,
      M: () => cC,
      P: () => EC,
      S: () => vC,
      V: () => iC,
      Y: () => SC,
      _: () => RC,
      bb: () => rC,
      e: () => MC,
      f: () => eC,
      fb: () => yC,
      h: () => BC,
      jb: () => QC,
      l: () => AC,
      m: () => jC,
      n: () => wC,
      nb: () => XC,
      q: () => TC,
      rb: () => UC,
      t: () => dC,
      vb: () => PC,
      w: () => bC,
      wb: () => nC,
      x: () => LC,
      zb: () => IC
    });
    var oC = lC(9585),
      aC = lC(9572);
    const PC = {
        min: 25,
        max: 500,
        step: 5
      },
      AC = {
        min: 25,
        max: 100,
        step: 5
      },
      KC = {
        min: 0,
        max: .4,
        step: .01
      },
      LC = {
        min: 25,
        max: 300,
        step: 5
      },
      vC = {
        min: .5,
        max: 6,
        step: .1
      },
      bC = (CC, DC) => {
        if (!Number.isFinite(CC)) return DC.min;
        const lC = DC.min + Math.round((CC - DC.min) / DC.step) * DC.step,
          oC = Math.min(DC.max, Math.max(DC.min, lC));
        return Math.round(1e3 * oC) / 1e3
      },
      cC = CC => `${Math.round(CC)}%`,
      hC = CC => cC(100 * CC),
      kC = CC => `${CC.toFixed(1)}\xd7`,
      QC = [{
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
      rC = [{
        value: "exponential",
        labelKey: "controller:settingsCurveExponential"
      }, {
        value: "linear",
        labelKey: "controller:settingsCurveLinear"
      }, {
        value: "boost",
        labelKey: "controller:settingsCurveBoost"
      }],
      yC = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "focus",
        labelKey: "controller:settingsMenuNavFocus"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      iC = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "slot",
        labelKey: "controller:settingsInventoryNavSlot"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      XC = [{
        value: "wheel",
        labelKey: "controller:settingsQuickChatWheel"
      }, {
        value: "off",
        labelKey: "controller:settingsQuickChatOff"
      }],
      RC = [{
        value: "shop",
        labelKey: "controller:settingsLeaderboardButtonShop"
      }, {
        value: "leaderboard",
        labelKey: "controller:settingsLeaderboardButtonLeaderboard"
      }],
      EC = [{
        value: "always",
        labelKey: "controller:settingsGyroAlways"
      }, {
        value: "aiming",
        labelKey: "controller:settingsGyroWhileAiming"
      }, {
        value: "button",
        labelKey: "controller:settingsGyroWhileButton"
      }],
      xC = [{
        value: "tapHold",
        labelKey: "controller:settingsEmoteButtonTapHold"
      }, {
        value: "wheel",
        labelKey: "controller:settingsEmoteButtonWheel"
      }],
      nC = [{
        value: "toggle",
        labelKey: "controller:settingsSneakToggle"
      }, {
        value: "hold",
        labelKey: "controller:settingsSneakHold"
      }],
      wC = [{
        value: "default",
        labelKey: "controller:settingsButtonRepeatDefault"
      }, {
        value: "slow",
        labelKey: "controller:settingsButtonRepeatSlow"
      }, {
        value: "off",
        labelKey: "controller:settingsButtonRepeatOff"
      }],
      uC = [{
        value: "short",
        labelKey: "controller:settingsTapHoldShort"
      }, {
        value: "medium",
        labelKey: "controller:settingsTapHoldMedium"
      }, {
        value: "long",
        labelKey: "controller:settingsTapHoldLong"
      }],
      jC = [{
        value: "hold",
        labelKey: "controller:settingsAttackHold"
      }, {
        value: "toggle",
        labelKey: "controller:settingsAttackToggle"
      }],
      SC = {
        southpaw: "controller:settingsLayoutSouthpaw",
        triggersSwapped: "controller:settingsLayoutTriggersSwapped"
      },
      BC = {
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
      sC = {
        gameplay: "controller:settingsGroupGameplay",
        menu: "controller:settingsGroupMenus",
        inventory: "controller:settingsGroupInventory",
        keyboard: "controller:settingsGroupKeyboard"
      },
      ZC = [{
        kind: "fixed",
        stick: "move",
        labelKey: "controller:settingsActionMove"
      }, {
        kind: "fixed",
        stick: "look",
        labelKey: "controller:settingsActionLook"
      }],
      UC = oC.f.map((CC => {
        let {
          group: DC,
          actions: lC
        } = CC;
        const oC = lC.map((CC => ({
          kind: "action",
          action: CC
        })));
        return {
          titleKey: sC[DC],
          rows: "gameplay" === DC ? [...ZC, ...oC] : oC
        }
      })),
      TC = aC.Y.filter((CC => "Home" !== CC)),
      dC = 1e4;
    class MC {
      constructor(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
        this.cancelButton = CC, this.openButton = DC, this.accepts = lC, this.startMs = null, this.ignoredUntilMs = new Map, this.cancelDownAtMs = null
      }
      update(CC, DC) {
        var lC;
        this.updateIgnored(CC, DC);
        const oC = DC - (null !== (lC = this.startMs) && void 0 !== lC ? lC : DC) >= 250;
        for (const aC of TC)
          if (aC !== this.cancelButton && oC && !this.ignoredUntilMs.has(aC) && CC.wasPressed(aC) && this.accepts(aC)) return {
            kind: "bind",
            button: aC
          };
        if (this.ignoredUntilMs.has(this.cancelButton)) return null;
        if (CC.wasPressed(this.cancelButton)) {
          if (!this.accepts(this.cancelButton)) return {
            kind: "cancel"
          };
          this.cancelDownAtMs = DC
        }
        return null === this.cancelDownAtMs ? null : CC.isHeld(this.cancelButton) && DC - this.cancelDownAtMs >= 700 ? (this.cancelDownAtMs = null, {
          kind: "bind",
          button: this.cancelButton
        }) : CC.wasReleased(this.cancelButton) ? (this.cancelDownAtMs = null, {
          kind: "cancel"
        }) : null
      }
      getBindHoldProgress(CC) {
        return null === this.cancelDownAtMs ? 0 : Math.min(1, (CC - this.cancelDownAtMs) / 700)
      }
      updateIgnored(CC, DC) {
        if (null === this.startMs) {
          this.startMs = DC;
          for (const DC of TC) CC.isDown(DC) && this.ignoredUntilMs.set(DC, 1 / 0);
          this.openButton && !this.ignoredUntilMs.has(this.openButton) && this.ignoredUntilMs.set(this.openButton, DC + 250)
        }
        for (const [lC, oC] of this.ignoredUntilMs) {
          const aC = CC.isDown(lC);
          oC === 1 / 0 ? aC || lC !== this.openButton ? aC || this.ignoredUntilMs.delete(lC) : this.ignoredUntilMs.set(lC, DC + 250) : DC >= oC ? this.ignoredUntilMs.delete(lC) : aC && this.ignoredUntilMs.set(lC, 1 / 0)
        }
      }
    }
    const IC = 6e3;
    class eC {
      constructor() {
        this.downAtMs = null, this.pressesAtMs = []
      }
      update(CC, DC) {
        let {
          pressed: lC,
          eK: oC
        } = CC;
        if (lC) {
          const CC = this.pressesAtMs.at(-1);
          if (this.pressesAtMs = void 0 !== CC && DC - CC < 1500 ? [...this.pressesAtMs, DC] : [DC], this.pressesAtMs.length >= 3) return 1
        }
        return oC ? (this.downAtMs ??= DC, Math.min(1, (DC - this.downAtMs) / 1500)) : (this.downAtMs = null, 0)
      }
    }
  },
  10116: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => PC,
      g: () => aC
    });
    let oC = null;
    const aC = function(CC) {
        const DC = {
          cycle: CC,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return oC = DC, () => {
          oC === DC && (oC = null)
        }
      },
      PC = () => {
        var CC;
        return null !== (CC = oC) && void 0 !== CC && CC.canCycle() ? oC.cycle : null
      }
  },
  6174: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => PC,
      g: () => AC
    });
    var oC = lC(81);
    const aC = new WeakMap,
      PC = CC => {
        var DC;
        const lC = CC.closest("[data-pad-slider]");
        return lC && null !== (DC = aC.get(lC)) && void 0 !== DC ? DC : null
      },
      AC = (CC, DC) => {
        const lC = (0, oC.useRef)(DC);
        lC.current = DC, (0, oC.useEffect)((() => {
          if (CC.current) return ((CC, DC) => (aC.set(CC, DC), () => {
            aC.get(CC) === DC && aC.delete(CC)
          }))(CC.current, {
            adjust: CC => {
              lC.current.adjust(CC)
            },
            setFraction: CC => {
              lC.current.setFraction(CC)
            },
            endDrag: () => {
              lC.current.endDrag()
            }
          })
        }), [CC])
      }
  },
  10198: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => aC,
      f: () => AC,
      g: () => PC,
      i: () => oC,
      k: () => KC,
      o: () => vC,
      q: () => bC
    });
    const oC = "controllerActionWheelOpen",
      aC = "controllerActionWheelAim",
      PC = "controllerActionWheelCommit",
      AC = "controllerActionWheelClose",
      KC = "controllerActionWheelPick";
    let LC = !1;
    const vC = () => LC,
      bC = CC => {
        LC = CC
      }
  },
  10196: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => PC,
      g: () => aC
    });
    let oC = 0;
    const aC = () => {
        oC++
      },
      PC = () => oC
  },
  10107: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => LC,
      f: () => aC,
      i: () => AC,
      k: () => PC,
      n: () => oC,
      q: () => vC
    });
    const oC = "controllerQuickChatWheelOpen",
      aC = "controllerQuickChatWheelAim",
      PC = "controllerQuickChatWheelCommit",
      AC = "controllerQuickChatWheelClose";
    let KC = !1;
    const LC = () => KC,
      vC = CC => {
        KC = CC
      }
  },
  10122: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => PC,
      f: () => aC
    });
    var oC = lC(29);
    const aC = "localBlockBroken";

    function PC() {
      return {
        onPlayerChangeBlock(CC, DC, lC, PC, AC, KC) {
          "Air" === KC && oC.h.zb(aC)
        }
      }
    }
  },
  10118: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => aC
    });
    var oC = lC(1393);

    function aC(CC, DC) {
      var lC, aC;
      try {
        const lC = (0, oC.d)();
        if ("function" === typeof lC) {
          const oC = new lC(CC, DC);
          if (oC.type === CC) return oC
        }
      } catch {}
      const PC = document.createEvent("Event");
      return PC.initEvent(CC, null !== (lC = null === DC || void 0 === DC ? void 0 : DC.bubbles) && void 0 !== lC && lC, null !== (aC = null === DC || void 0 === DC ? void 0 : DC.cancelable) && void 0 !== aC && aC), PC
    }
  },
  10156: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => AC
    });
    var oC = lC(10159),
      aC = lC(702),
      PC = lC(157);

    function AC(CC) {
      var DC, lC;
      if ((0, aC.O)(CC)) return !0;
      const AC = null !== (DC = null === (lC = PC.siteUsedData[PC.siteUsed]) || void 0 === lC ? void 0 : lC.adConfig.showRewardedAds) && void 0 !== DC && DC;
      for (const aC in CC) {
        const DC = CC[aC];
        if (null !== DC && void 0 !== DC && DC.items)
          for (const CC in DC.items)
            if ((0, oC.n)(DC.items[CC], AC)) return !1
      }
      return !0
    }
  },
  10203: () => {},
  9641: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/A.926fb88933484dfbde14.svg"
  },
  9643: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/B.9f5ec099f78f84e44427.svg"
  },
  9648: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  9651: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  9660: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/LB.3a20b15927b55d5d8b60.svg"
  },
  9666: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  9671: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/LT.9fdc5e69011b9d41f50a.svg"
  },
  9676: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  9684: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  9688: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Menu.c903a662eb685211e52e.svg"
  },
  9690: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/RB.bba470ddb76ceec5d168.svg"
  },
  9693: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  9696: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/RT.e5a9fbcc3c79550111ca.svg"
  },
  9698: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  9702: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  9707: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  9710: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/View.0c9378b5d720a636d50d.svg"
  },
  9719: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/X.c9377519af94e6dce1d7.svg"
  },
  9728: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Y.62d8c17731dd2e172426.svg"
  },
  9730: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/A.958a6de9474f8d0c9caf.svg"
  },
  9736: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/B.d05958bfa88a1162b47a.svg"
  },
  9744: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Down.db68fb3980768eb54671.svg"
  },
  9750: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  9757: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/LB.37a3c5128c958ec2a0c2.svg"
  },
  9759: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/LS.15b0cc5bf3f2fe7bbd8b.svg"
  },
  9766: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/LT.5412ae5222c69f8c833f.svg"
  },
  9773: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Left.4457b2895ce94a5df32e.svg"
  },
  9780: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  9788: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Menu.1e8427f8133c9d456c53.svg"
  },
  9793: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/RB.c96c4aa2590209e930c7.svg"
  },
  9797: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/RS.8d70d147cf1ab136e845.svg"
  },
  9804: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/RT.1e4691bb5a7c049693df.svg"
  },
  9808: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Right.a1e101413040c540b879.svg"
  },
  9810: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  9817: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Up.7544a65ad4f611a55775.svg"
  },
  9825: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/View.003cae39de89cae0b9d8.svg"
  },
  9827: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/X.d88b6e62dd8fb4bda32a.svg"
  },
  9831: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Y.428d3e70775877892f82.svg"
  },
  9838: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  9843: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  9848: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  9850: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Home.ea8b009cfa9562aa644e.svg"
  },
  9855: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/LB.f283d355d22fc107d6d6.svg"
  },
  9859: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  9864: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/LT.13e66c122e7ee04bb876.svg"
  },
  9867: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  9872: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  9874: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Menu.90fc4e918900eb5062a0.svg"
  },
  9876: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/RB.918a7f16dc054d96b6f3.svg"
  },
  9885: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  9892: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/RT.a0523211130959598bed.svg"
  },
  9901: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  9907: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  9910: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  9913: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/View.0bc952e292c28c3baac2.svg"
  },
  9920: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  9927: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  },
  9934: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  9936: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  9942: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  9950: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Home.8898f76b20962fe52ab7.svg"
  },
  9957: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/LB.689ba3703ae248f2e4cc.svg"
  },
  9961: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  9969: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/LT.9c2d10d335ab5c590525.svg"
  },
  9975: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  9977: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  9983: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Menu.9e485791ea97009871ca.svg"
  },
  9985: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/RB.7ee5ce48dd551f993f80.svg"
  },
  9993: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  9995: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/RT.903ecadc55a9e9e00f07.svg"
  },
  10004: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  10013: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10017: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  10026: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/View.3c5eeb34f0413bde4a65.svg"
  },
  10030: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  10039: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);