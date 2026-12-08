export const id = 37;
export const ids = [37];
export const modules = {
  10585: (PP, JP, RP) => {
    var AP = {
      "./nintendo/A.svg": 10593,
      "./nintendo/B.svg": 10598,
      "./nintendo/Down.svg": 10602,
      "./nintendo/Home.svg": 10608,
      "./nintendo/LB.svg": 10610,
      "./nintendo/LS.svg": 10616,
      "./nintendo/LT.svg": 10622,
      "./nintendo/Left.svg": 10628,
      "./nintendo/LeftStick.svg": 10631,
      "./nintendo/Menu.svg": 10640,
      "./nintendo/RB.svg": 10644,
      "./nintendo/RS.svg": 10649,
      "./nintendo/RT.svg": 10651,
      "./nintendo/Right.svg": 10655,
      "./nintendo/RightStick.svg": 10660,
      "./nintendo/Up.svg": 10668,
      "./nintendo/View.svg": 10677,
      "./nintendo/X.svg": 10682,
      "./nintendo/Y.svg": 10686,
      "./playstation/A.svg": 10694,
      "./playstation/B.svg": 10701,
      "./playstation/Down.svg": 10705,
      "./playstation/Home.svg": 10707,
      "./playstation/LB.svg": 10714,
      "./playstation/LS.svg": 10722,
      "./playstation/LT.svg": 10724,
      "./playstation/Left.svg": 10732,
      "./playstation/LeftStick.svg": 10738,
      "./playstation/Menu.svg": 10741,
      "./playstation/RB.svg": 10747,
      "./playstation/RS.svg": 10751,
      "./playstation/RT.svg": 10759,
      "./playstation/Right.svg": 10767,
      "./playstation/RightStick.svg": 10772,
      "./playstation/Up.svg": 10780,
      "./playstation/View.svg": 10784,
      "./playstation/X.svg": 10792,
      "./playstation/Y.svg": 10794,
      "./steamdeck/A.svg": 10798,
      "./steamdeck/B.svg": 10802,
      "./steamdeck/Down.svg": 10806,
      "./steamdeck/Home.svg": 10808,
      "./steamdeck/LB.svg": 10811,
      "./steamdeck/LS.svg": 10817,
      "./steamdeck/LT.svg": 10824,
      "./steamdeck/Left.svg": 10832,
      "./steamdeck/LeftStick.svg": 10837,
      "./steamdeck/Menu.svg": 10842,
      "./steamdeck/RB.svg": 10844,
      "./steamdeck/RS.svg": 10848,
      "./steamdeck/RT.svg": 10855,
      "./steamdeck/Right.svg": 10861,
      "./steamdeck/RightStick.svg": 10870,
      "./steamdeck/Up.svg": 10874,
      "./steamdeck/View.svg": 10880,
      "./steamdeck/X.svg": 10888,
      "./steamdeck/Y.svg": 10897,
      "./xbox/A.svg": 10899,
      "./xbox/B.svg": 10908,
      "./xbox/Down.svg": 10914,
      "./xbox/Home.svg": 10920,
      "./xbox/LB.svg": 10926,
      "./xbox/LS.svg": 10930,
      "./xbox/LT.svg": 10933,
      "./xbox/Left.svg": 10937,
      "./xbox/LeftStick.svg": 10939,
      "./xbox/Menu.svg": 10942,
      "./xbox/RB.svg": 10947,
      "./xbox/RS.svg": 10955,
      "./xbox/RT.svg": 10958,
      "./xbox/Right.svg": 10961,
      "./xbox/RightStick.svg": 10965,
      "./xbox/Up.svg": 10974,
      "./xbox/View.svg": 10976,
      "./xbox/X.svg": 10983,
      "./xbox/Y.svg": 10985
    };

    function fP(PP) {
      var JP = sP(PP);
      return RP(JP)
    }

    function sP(PP) {
      if (!RP.o(AP, PP)) {
        var JP = new Error("Cannot find module '" + PP + "'");
        throw JP.code = "MODULE_NOT_FOUND", JP
      }
      return AP[PP]
    }
    fP.keys = function() {
      return Object.keys(AP)
    }, fP.resolve = sP, PP.exports = fP, fP.id = 10585
  },
  11137: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => yP,
      d: () => vP,
      g: () => jP
    });
    RP(71);
    var AP = RP(1337),
      fP = RP.n(AP),
      sP = RP(795),
      SP = RP(2956),
      GP = RP(1442),
      lP = RP(4468),
      wP = RP(11139),
      IP = RP(1536);

    function gP(PP) {
      return (0, wP.y)(PP, sP.k, wP.g, wP.i, wP.m)
    }

    function jP(PP) {
      const JP = [];
      for (let AP = 0; AP < sP.k; AP++) {
        var RP;
        JP.push(null !== (RP = PP[AP]) && void 0 !== RP ? RP : null)
      }
      return JP
    }

    function vP(PP, JP, RP) {
      const AP = null !== JP ? PP[JP] : null;
      return null !== AP ? (0, SP.g)(AP).displayName : RP("emotes:pickEmote")
    }

    function yP(PP) {
      let {
        slots: JP,
        highlightedSlotIdx: RP,
        centreLabel: AP,
        onSelect: jP
      } = PP;
      const {
        t: vP
      } = (0, GP.A)();
      return (0, IP.jsxs)("div", {
        className: "EmoteWheel",
        style: {
          width: 2 * wP.v + "rem",
          height: 2 * wP.v + "rem"
        },
        children: [(0, IP.jsxs)("svg", {
          className: "EmoteWheelSvg",
          viewBox: `0 0 ${wP.p} ${wP.p}`,
          children: [JP.map(((PP, JP) => (0, IP.jsx)("path", {
            d: gP(JP),
            className: fP()("EmoteWheelWedge", {
              EmoteWheelWedgeHighlighted: JP === RP,
              EmoteWheelWedgeDisabled: null === PP
            }),
            onClick: JP => {
              JP.stopPropagation(), null !== PP && (null === jP || void 0 === jP || jP(PP))
            },
            "aria-label": null !== PP ? (0, SP.g)(PP).displayName : vP("emotes:emptySlot")
          }, JP))), (0, IP.jsx)("circle", {
            className: "EmoteWheelOuterRing",
            cx: wP.g,
            cy: wP.g,
            r: wP.m
          }), (0, IP.jsx)("circle", {
            className: "EmoteWheelInnerRing",
            cx: wP.g,
            cy: wP.g,
            r: wP.i
          }), null !== RP && (0, IP.jsx)("path", {
            className: "EmoteWheelWedgeOutline",
            d: gP(RP)
          })]
        }), JP.map(((PP, JP) => {
          const AP = (0, wP.B)(JP, sP.k),
            SP = wP.d * Math.cos(AP),
            GP = wP.d * Math.sin(AP);
          return (0, IP.jsx)("div", {
            className: fP()("EmoteWheelSlotIcon", {
              EmoteWheelSlotIconHighlighted: JP === RP,
              EmoteWheelSlotIconDisabled: null === PP
            }),
            style: {
              left: `calc(50% + ${SP}rem)`,
              top: `calc(50% + ${GP}rem)`,
              backgroundImage: null !== PP ? `url(${(0,lP.h)("emote",PP)})` : void 0
            },
            "aria-hidden": !0
          }, JP)
        })), (0, IP.jsx)("div", {
          className: "EmoteWheelHint SmallTextBold",
          children: AP
        })]
      })
    }
  },
  11134: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => OP,
      i: () => iP,
      k: () => WP
    });
    var AP = RP(71),
      fP = RP(6177),
      sP = RP(1357),
      SP = RP(1781),
      GP = RP(23),
      lP = RP(5589),
      wP = RP(2956),
      IP = RP(795),
      gP = RP(2404),
      jP = RP(2460),
      vP = RP(1442),
      yP = RP(16),
      zP = RP(1993),
      pP = RP(1337),
      xP = RP.n(pP),
      LP = RP(11137),
      HP = RP(11146),
      ZP = RP(11139),
      nP = RP(11155),
      DP = RP(11046),
      TP = RP(11164),
      hP = RP(4127),
      aP = (RP(11166), RP(1536));
    let YP = null;

    function iP() {
      return null !== YP
    }

    function WP() {
      return "pad" === YP
    }

    function mP() {
      return "inGame" === yP.e.get("gameState") && !(0, zP.n)()
    }
    const OP = (0, AP.memo)((function() {
      const {
        t: PP
      } = (0, vP.A)(), {
        userContext: JP
      } = (0, sP.e)(), [RP, yP] = (0, AP.useState)(null), [pP, iP] = (0, AP.useState)(null), WP = (0, AP.useRef)(null), OP = (0, AP.useCallback)((PP => {
        WP.current = PP, iP(PP)
      }), []), rP = (0, AP.useRef)(0), XP = (0, AP.useRef)(null), oP = (0, AP.useRef)({
        x: 0,
        y: 0
      }), [NP, cP] = (0, AP.useState)(0), FP = (0, AP.useMemo)((() => {
        const PP = (0, hP.p)(JP);
        return (0, LP.g)(PP)
      }), [JP, NP, JP.getOwnedCosmeticPacks(), JP.dailyDrop]);
      (0, jP.e)("cosmeticsUpdated", (PP => {
        PP.some((PP => PP.local && "emote" === PP.YA)) && cP((PP => PP + 1))
      }));
      const kP = (0, AP.useRef)(!1),
        qP = (0, AP.useCallback)((function(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          "pad" === PP && (0, nP.e)(), kP.current = JP, oP.current = {
            x: 0,
            y: 0
          }, OP(null), yP(PP)
        }), [OP]),
        eP = (0, AP.useCallback)((() => {
          yP(null), OP(null), oP.current = {
            x: 0,
            y: 0
          }
        }), [OP]),
        dP = (0, AP.useCallback)((PP => {
          if (Date.now() < rP.current) return;
          const JP = (0, wP.g)(PP),
            RP = !!JP.holdUntilMove,
            AP = RP ? 600 : Math.ceil(1e3 * JP.animation.animation_length / wP.b) + 200;
          rP.current = Date.now() + AP, XP.current = PP, gP.gameBridge.send("playEmote", PP), gP.gameBridge.send("applyTemporaryThirdPerson", RP ? {} : {
            durationMs: AP
          })
        }), []);
      (0, SP.h)("requestToggleEmoteWheel", (() => {
        null === RP ? mP() && qP("click") : eP()
      })), (0, SP.h)("requestEmoteWheelHoldOpen", (() => {
        null === RP && mP() && qP((0, HP.c)() ? "hold" : "click")
      })), (0, SP.h)("requestEmoteWheelPadOpen", (PP => {
        null !== RP || !mP() || (0, DP.e)() || (0, TP.o)() || qP("pad", PP)
      })), (0, SP.h)("requestEmoteRepeatLast", (() => {
        if (null !== RP || !mP() || (0, DP.e)() || (0, TP.o)()) return;
        const PP = XP.current;
        null !== PP && FP.includes(PP) ? dP(PP) : qP("pad", !0)
      }));
      const KP = () => {
        const PP = WP.current,
          JP = null !== PP ? FP[PP] : null;
        null !== JP && "pad" === RP && Date.now() < rP.current || (eP(), null !== JP && dP(JP))
      };
      (0, SP.h)("emoteWheelPadAim", (PP => {
        if ("pad" !== RP) return;
        const JP = (0, ZP.G)(PP, IP.k, WP.current);
        OP(null !== JP && null !== FP[JP] ? JP : null)
      })), (0, SP.h)("requestEmoteWheelPadCommit", (PP => {
        "pad" !== RP || PP && kP.current || KP()
      })), (0, SP.h)("appManagerUpdated|activeInputDevice", (PP => {
        null !== RP && "pad" === RP !== ("gamepad" === PP) && eP()
      })), (0, AP.useLayoutEffect)((() => (YP = RP, (0, lP.t)("emoteWheel", "pad" === RP), GP.m.lg(lP.m), () => {
        YP = null, (0, lP.t)("emoteWheel", !1), GP.m.lg(lP.m)
      })), [RP]), (0, SP.h)("requestEmoteWheelHoldRelease", (() => {
        "hold" === RP && KP()
      })), (0, SP.h)("requestEmoteWheelClose", (() => {
        null !== RP && eP()
      })), (0, SP.h)("appManagerUpdated|gameState", (PP => {
        "inGame" !== PP && eP()
      }));
      const BP = () => {
        (0, zP.n)() && eP()
      };
      if ((0, SP.h)("appManagerUpdated|openEverythingMenuName", BP), (0, SP.h)("appManagerUpdated|openInGameMenuName", BP), (0, SP.h)("pointerLockUpdate", (PP => {
          PP || "hold" !== RP || eP()
        })), (0, AP.useEffect)((() => {
          if (null === RP) return;
          const PP = PP => {
            "Escape" === PP.key && (PP.stopImmediatePropagation(), PP.preventDefault(), eP())
          };
          return document.addEventListener("keydown", PP, !0), () => {
            document.removeEventListener("keydown", PP, !0)
          }
        }), [RP, eP]), (0, fP.e)(!0, "click" === RP, "EmoteWheelOverlay"), (0, AP.useEffect)((() => {
          if ("hold" === RP) return gP.gameBridge.send("holdEmoteWheel", !0), () => {
            gP.gameBridge.send("holdEmoteWheel", !1)
          }
        }), [RP]), (0, AP.useEffect)((() => {
          if ("hold" !== RP) return;
          const PP = parseFloat(window.getComputedStyle(document.documentElement).fontSize),
            JP = ZP.v * PP,
            AP = ZP.s * PP,
            fP = PP => {
              let RP = oP.current.x + PP.movementX,
                fP = oP.current.y + PP.movementY;
              const sP = Math.hypot(RP, fP);
              if (sP > JP) {
                const PP = JP / sP;
                RP *= PP, fP *= PP
              }
              oP.current = {
                x: RP,
                y: fP
              }, OP(function(PP, JP, RP, AP) {
                if (Math.hypot(PP, JP) < RP) return null;
                const fP = (0, ZP.z)(PP, JP, IP.k);
                return null === AP[fP] ? null : fP
              }(RP, fP, AP, FP))
            };
          return document.addEventListener("mousemove", fP), () => {
            document.removeEventListener("mousemove", fP)
          }
        }), [RP, FP, OP]), null === RP) return null;
      const QP = "hold" === RP || "pad" === RP,
        CP = (0, LP.d)(FP, pP, PP);
      return (0, aP.jsx)("div", {
        className: xP()("EmoteWheelOverlay", {
          EmoteWheelOverlayPad: "pad" === RP
        }),
        onMouseDown: PP => {
          PP.target === PP.currentTarget && eP()
        },
        children: (0, aP.jsx)(LP.b, {
          slots: FP,
          highlightedSlotIdx: QP ? pP : null,
          centreLabel: CP,
          onSelect: PP => {
            eP(), dP(PP)
          }
        })
      })
    }))
  },
  7075: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => yP,
      d: () => ZP,
      h: () => zP,
      i: () => HP
    });
    var AP = RP(71),
      fP = RP(7079),
      sP = RP(5937),
      SP = RP(1673),
      GP = RP(4538),
      lP = RP(1337),
      wP = RP.n(lP),
      IP = RP(1658),
      gP = RP(2160),
      jP = RP(7105),
      vP = RP(1536);

    function yP(PP) {
      let {
        label: JP,
        onClick: RP,
        checked: AP,
        circleInfoText: fP,
        className: GP,
        disabled: lP,
        note: IP
      } = PP;
      return (0, vP.jsxs)("div", {
        "aria-disabled": lP || void 0,
        "data-pad-focusable": !0,
        className: wP()("SettingBox CheckboxContainer", {
          [GP]: GP,
          SettingBoxDisabled: lP
        }),
        onClick: () => {
          lP || RP(!AP)
        },
        children: [(0, vP.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, vP.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, vP.jsx)(sP.b, {
              className: "SettingsCheckbox",
              checked: AP,
              disabled: lP,
              onChange: () => {}
            })
          }), (0, vP.jsxs)("div", {
            className: "CheckboxText",
            children: [JP, fP && (0, vP.jsx)("span", {
              onClick: PP => PP.stopPropagation(),
              children: (0, vP.jsx)(SP.c, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: fP
              })
            })]
          })]
        }), IP && (0, vP.jsx)("div", {
          className: "SettingNote",
          children: IP
        })]
      })
    }

    function zP(PP) {
      let {
        name: JP,
        onChange: RP,
        min: fP,
        max: sP,
        step: GP,
        initValue: lP,
        circleInfoText: IP,
        format: gP,
        formatLabel: jP = gP,
        className: yP,
        padStep: zP,
        disabled: pP = !1,
        selectableMax: xP,
        cappedNote: HP,
        cappedNoteOnPush: ZP = !1,
        note: nP,
        onChangeComplete: DP,
        labelAction: TP
      } = PP;
      const [hP, aP] = (0, AP.useState)(lP), YP = (0, AP.useRef)(lP), [iP, WP] = (0, AP.useState)(!1);
      (0, AP.useEffect)((() => {
        lP !== YP.current && WP(!1), YP.current = lP, aP(lP)
      }), [lP]), (0, AP.useEffect)((() => {
        WP(!1)
      }), [xP]);
      const mP = void 0 !== xP && xP < sP,
        OP = mP ? {
          "--slider-selectable": (xP - fP) / (sP - fP)
        } : void 0,
        rP = mP && HP && (!ZP || iP) ? HP : nP,
        XP = (0, vP.jsxs)("div", {
          className: "SliderText",
          children: [`${JP}: ${jP?jP(hP):hP}`, IP && (0, vP.jsx)(SP.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: IP
          })]
        });
      return (0, vP.jsxs)("div", {
        className: wP()("SettingBox SettingsSliderDiv", {
          [yP]: yP,
          SettingBoxDisabled: pP,
          SliderCapped: mP
        }),
        style: OP,
        children: [void 0 === TP && XP, void 0 !== TP && (0, vP.jsxs)("div", {
          className: "SliderHeader",
          children: [XP, TP]
        }), (0, vP.jsx)("div", {
          className: "SliderDiv",
          children: (0, vP.jsx)(LP, {
            value: hP,
            min: fP,
            max: sP,
            step: GP,
            onChange: PP => {
              if (mP && PP > xP && WP(!0), mP && PP >= xP && hP === xP) return;
              const JP = mP ? Math.min(PP, xP) : PP;
              mP && JP < xP && WP(!1), YP.current = JP, aP(JP), RP(JP)
            },
            onChangeComplete: DP && (() => {
              DP(YP.current)
            }),
            format: gP,
            padStep: zP,
            disabled: pP
          })
        }), rP && (0, vP.jsx)("div", {
          className: "SettingNote",
          children: rP
        })]
      })
    }
    const pP = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function xP(PP) {
      var JP;
      return (null !== (JP = String(PP).split(".")[1]) && void 0 !== JP ? JP : "").length
    }

    function LP(PP) {
      let {
        value: JP,
        min: RP,
        max: sP,
        step: SP,
        onChange: GP,
        orientation: lP,
        reverse: wP,
        setIsChanging: IP,
        tooltip: gP,
        labels: yP,
        handleLabel: zP,
        format: LP,
        onChangeStart: HP,
        onChangeComplete: ZP,
        padStep: nP,
        disabled: DP = !1
      } = PP;
      const TP = (0, AP.useRef)(null),
        hP = (0, AP.useRef)(null);
      (0, AP.useLayoutEffect)((() => {
        var PP, JP, RP;
        const AP = null !== (PP = null === (JP = TP.current) || void 0 === JP ? void 0 : JP.querySelector(".rangeslider")) && void 0 !== PP ? PP : null;
        null === AP || void 0 === AP || AP.setAttribute("data-pad-slider", ""), null === AP || void 0 === AP || AP.setAttribute("data-pad-focusable", ""), null === AP || void 0 === AP || null === (RP = AP.querySelector(".rangeslider__handle")) || void 0 === RP || RP.setAttribute("data-pad-slider-handle", ""), hP.current = AP
      }), []), (0, AP.useLayoutEffect)((() => {
        var PP, JP;
        DP ? null === (PP = hP.current) || void 0 === PP || PP.setAttribute("aria-disabled", "true") : null === (JP = hP.current) || void 0 === JP || JP.removeAttribute("aria-disabled")
      }), [DP]);
      const aP = Math.max(xP(SP), xP(RP)),
        YP = PP => {
          if (PP >= sP) return sP;
          if (PP <= RP) return RP;
          const JP = Number((Math.round((PP - RP) / SP) * SP + RP).toFixed(aP));
          return Math.min(sP, Math.max(RP, JP))
        },
        iP = (0, AP.useRef)(ZP);
      iP.current = ZP, (0, AP.useEffect)((() => {
        const PP = TP.current;
        if (!PP) return;
        const JP = PP => {
          var JP;
          pP.has(PP.key) && (null === (JP = iP.current) || void 0 === JP || JP.call(iP))
        };
        return PP.addEventListener("keyup", JP), () => {
          PP.removeEventListener("keyup", JP)
        }
      }), []);
      const WP = (0, AP.useRef)(null),
        mP = (0, AP.useRef)((() => {}));
      mP.current = () => {
        null === IP || void 0 === IP || IP(!1), null === ZP || void 0 === ZP || ZP()
      }, (0, AP.useLayoutEffect)((() => {
        const PP = WP.current,
          JP = TP.current;
        let RP = !1;
        const AP = () => {
            PP.state.active && PP.handleEnd()
          },
          fP = PP => {
            RP = Array.from(PP.touches).some((PP => PP.target instanceof Node && JP.contains(PP.target))), "touchcancel" !== PP.type || RP || AP()
          },
          sP = () => {
            RP || document.hasFocus() || AP()
          },
          SP = PP => {
            RP || PP.buttons !== 1 << [0, 2, 1][PP.button] || AP()
          };
        return JP.addEventListener("touchstart", fP, !0), JP.addEventListener("touchend", fP, !0), JP.addEventListener("touchcancel", fP, !0), window.addEventListener("blur", sP), document.addEventListener("mousedown", SP, !0), () => {
          JP.removeEventListener("touchstart", fP, !0), JP.removeEventListener("touchend", fP, !0), JP.removeEventListener("touchcancel", fP, !0), window.removeEventListener("blur", sP), document.removeEventListener("mousedown", SP, !0), document.removeEventListener("mousemove", PP.handleDrag), document.removeEventListener("mouseup", PP.handleEnd), PP.state.active && mP.current()
        }
      }), []);
      const OP = (0, AP.useRef)(!1);
      return (0, jP.f)(hP, {
        adjust: PP => {
          if (DP) return;
          const AP = null !== nP && void 0 !== nP ? nP : Math.max(SP, Math.round((sP - RP) / 20 / SP) * SP),
            fP = YP(JP + PP * AP * (wP ? -1 : 1));
          fP !== JP && (null === HP || void 0 === HP || HP(), GP(fP), null === ZP || void 0 === ZP || ZP())
        },
        setFraction: PP => {
          if (DP) return;
          const AP = YP(RP + (wP ? 1 - PP : PP) * (sP - RP));
          AP !== JP && (OP.current || (OP.current = !0, null === HP || void 0 === HP || HP()), GP(AP))
        },
        endDrag: () => {
          OP.current && (OP.current = !1, null === ZP || void 0 === ZP || ZP())
        }
      }), (0, vP.jsx)("div", {
        ref: TP,
        style: {
          display: "contents"
        },
        children: (0, vP.jsx)(fP.d, {
          ref: WP,
          value: JP,
          min: RP,
          max: sP,
          step: SP,
          onChange: (PP, JP) => {
            if ("keydown" !== JP.type) {
              if ("mousemove" === JP.type && 0 === JP.buttons) return void WP.current.handleEnd();
              if (WP.current.state.limit <= 0) return
            }
            GP(YP(PP))
          },
          orientation: lP,
          reverse: wP,
          tooltip: gP,
          labels: yP,
          handleLabel: zP,
          format: LP,
          onChangeStart: () => {
            null === HP || void 0 === HP || HP(), null === IP || void 0 === IP || IP(!0)
          },
          onChangeComplete: () => {
            mP.current()
          }
        })
      })
    }
    async function HP() {
      const PP = IP.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await PP.getResult() && (0, gP.reloadBloxd)()
    }

    function ZP(PP) {
      let {
        label: JP,
        options: RP,
        value: AP,
        onChange: fP,
        circleInfoText: sP
      } = PP;
      return (0, vP.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, vP.jsxs)("div", {
          className: "SliderText",
          children: [JP, sP && (0, vP.jsx)(SP.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: sP
          })]
        }), (0, vP.jsx)(GP.b, {
          ariaLabel: JP,
          options: RP,
          value: AP,
          onChange: fP
        })]
      })
    }
  },
  11085: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => SP,
      f: () => sP
    });
    var AP = RP(2383);
    const fP = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      sP = PP => "string" === typeof PP.icon && "" !== PP.icon && "string" === typeof PP.keycode && fP.test(PP.keycode),
      SP = PP => "Space" === PP ? "_" : AP.d[PP]
  },
  11146: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => fP
    });
    var AP = RP(16);

    function fP() {
      return !AP.e.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  11139: (PP, JP, RP) => {
    RP.d(JP, {
      B: () => IP,
      C: () => jP,
      G: () => vP,
      d: () => sP,
      g: () => GP,
      i: () => wP,
      m: () => lP,
      p: () => SP,
      s: () => fP,
      v: () => AP,
      y: () => yP,
      z: () => gP
    });
    const AP = 14,
      fP = 6,
      sP = (AP + fP) / 2,
      SP = 200,
      GP = SP / 2,
      lP = SP / 2 - 1,
      wP = fP / AP * (SP / 2),
      IP = (PP, JP) => -Math.PI / 2 + 2 * PP * Math.PI / JP,
      gP = (PP, JP, RP) => {
        const AP = 2 * Math.PI / RP;
        return (Math.round((Math.atan2(JP, PP) + Math.PI / 2) / AP) % RP + RP) % RP
      },
      jP = .5,
      vP = (PP, JP, RP) => Math.hypot(PP.x, PP.y) < jP ? RP : gP(PP.x, PP.y, JP),
      yP = (PP, JP, RP, AP, fP) => {
        const sP = Math.PI / JP,
          SP = IP(PP, JP),
          GP = SP - sP,
          lP = SP + sP,
          wP = (PP, JP) => `${RP+PP*Math.cos(JP)} ${RP+PP*Math.sin(JP)}`;
        return [`M ${wP(AP,GP)}`, `L ${wP(fP,GP)}`, `A ${fP} ${fP} 0 0 1 ${wP(fP,lP)}`, `L ${wP(AP,lP)}`, `A ${AP} ${AP} 0 0 0 ${wP(AP,GP)}`, "Z"].join(" ")
      }
  },
  11188: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => SP
    });
    var AP = RP(71),
      fP = RP(11114),
      sP = RP(3867);

    function SP() {
      const PP = (0, sP.j)("shopInfo"),
        [, JP] = (0, AP.useState)((() => (0, fP.c)(PP)));
      return (0, sP.i)("shopInfo", (PP => {
        JP((0, fP.c)(PP))
      })), !(0, fP.c)(PP)
    }
  },
  11063: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => GP,
      g: () => sP,
      i: () => SP,
      l: () => lP
    });
    var AP = RP(2437);

    function fP() {
      var PP, JP;
      return null !== (PP = null === (JP = AP.b.get("_spectatorHud")) || void 0 === JP ? void 0 : JP.watchingId) && void 0 !== PP ? PP : null
    }

    function sP() {
      return null !== fP()
    }

    function SP(PP) {
      return function() {
        sP() || PP(...arguments)
      }
    }

    function GP(PP, JP) {
      if (null === PP || void 0 === PP) return !1;
      const RP = fP();
      return null === RP ? JP(PP) : `${PP}` === `${RP}`
    }

    function lP(PP) {
      let JP = fP();
      return AP.b.subscribe("_spectatorHud", (() => {
        const RP = fP();
        RP !== JP && (JP = RP, PP(RP))
      }))
    }
  },
  10532: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => SP,
      f: () => fP,
      i: () => sP,
      j: () => jP,
      n: () => gP,
      o: () => wP,
      s: () => GP,
      u: () => AP,
      v: () => vP,
      z: () => yP
    });
    const AP = ["menuConfirm", "menuBack", "menuTabPrevious", "menuTabNext", "menuPageUp", "menuPageDown", "menuSecondary", "menuToggleCursor"],
      fP = [{
        group: "gameplay",
        actions: ["jump", "sneak", "sneakToggle", "zoom", "sprint", "attack", "use", "hotbarPrevious", "hotbarNext", "inventory", "actionButton", "perspective", "pickBlock", "drop", "emoteWheel", "chat", "pause", "leaderboard"]
      }, {
        group: "menu",
        actions: AP
      }, {
        group: "inventory",
        actions: ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryClose", "inventoryPanelPrevious", "inventoryPanelNext", "inventoryDrop", "inventoryHotbarSwap"]
      }, {
        group: "keyboard",
        actions: ["keyboardType", "keyboardBackspace", "keyboardSpace", "keyboardCaretLeft", "keyboardCaretRight", "keyboardShift", "keyboardSymbols", "keyboardSubmit", "keyboardClose", "keyboardChannel"]
      }],
      sP = {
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
      SP = [
        ["pickBlock", "perspective"],
        ["zoom", "sneakToggle"]
      ],
      GP = PP => {
        var JP;
        return null !== (JP = SP.find((JP => JP.includes(PP)))) && void 0 !== JP ? JP : [PP]
      },
      lP = Object.fromEntries(fP.flatMap((PP => {
        let {
          group: JP,
          actions: RP
        } = PP;
        return RP.map((PP => [PP, JP]))
      }))),
      wP = PP => lP[PP],
      IP = {
        pause: ["menu"],
        leaderboard: ["menu"],
        inventory: ["menu"],
        menuPageUp: ["inventory"],
        menuPageDown: ["inventory"]
      },
      gP = PP => {
        var JP;
        return [wP(PP), ...null !== (JP = IP[PP]) && void 0 !== JP ? JP : []]
      },
      jP = new Set(["menu", "inventory", "keyboard"]),
      vP = {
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
      yP = new Set(["forward", "backward", "left", "right"])
  },
  10529: (PP, JP, RP) => {
    RP.d(JP, {
      C: () => OP,
      G: () => hP,
      H: () => HP,
      L: () => YP,
      O: () => IP,
      R: () => aP,
      U: () => mP,
      e: () => LP,
      h: () => nP,
      j: () => jP,
      m: () => vP,
      o: () => rP,
      s: () => WP,
      v: () => iP,
      y: () => ZP
    });
    var AP = RP(10532),
      fP = RP(10541),
      sP = RP(10502),
      SP = RP(10556);
    const GP = PP => {
        var JP, RP;
        return null !== (JP = null === (RP = AP.b.find((JP => {
          let [RP] = JP;
          return RP === PP
        }))) || void 0 === RP ? void 0 : RP[1]) && void 0 !== JP ? JP : PP
      },
      lP = (PP, JP) => {
        var RP;
        const fP = GP(JP);
        return null !== (RP = PP[fP]) && void 0 !== RP ? RP : AP.i[fP]
      },
      wP = new Map([
        ["menuConfirm", "menuBack"],
        ["inventoryPrimary", "inventoryClose"],
        ["keyboardType", "keyboardClose"]
      ].flatMap((PP => {
        let [JP, RP] = PP;
        return [
          [JP, RP],
          [RP, JP]
        ]
      }))),
      IP = (PP, JP) => null !== PP && void 0 !== PP ? PP : "nintendo" === JP,
      gP = PP => IP((0, fP.k)().swapConfirmBack, (0, fP.l)()) && wP.get(PP) || PP,
      jP = PP => lP((0, fP.k)().bindings, gP(PP)),
      vP = PP => AP.i[GP(gP(PP))],
      yP = Object.keys(AP.i),
      zP = PP => "gameplay" === (0, AP.o)(PP) ? ["gameplay"] : (0, AP.n)(PP),
      pP = (PP, JP) => {
        const RP = zP(JP);
        return zP(PP).some((PP => RP.includes(PP)))
      },
      xP = (PP, JP, RP) => {
        const fP = lP(PP, JP),
          SP = new Set((0, AP.s)(JP)),
          wP = [...SP];
        for (let AP = wP.pop(); AP; AP = wP.pop())
          for (const JP of yP) {
            const sP = lP(PP, JP);
            SP.has(JP) || sP !== RP && sP !== fP || !pP(AP, JP) || (SP.add(JP), wP.push(JP))
          }
        const IP = {
          ...PP
        };
        for (const gP of SP) {
          const JP = lP(PP, gP) === fP ? RP : fP,
            SP = (0, AP.n)(gP).some((PP => AP.j.has(PP)));
          if ((0, sP.D)(JP) && SP) return null;
          IP[GP(gP)] = JP
        }
        for (const sP of Object.keys(IP)) IP[sP] === AP.i[sP] && delete IP[sP];
        return IP
      },
      LP = (PP, JP) => null !== xP((0, fP.k)().bindings, gP(PP), JP),
      HP = (PP, JP) => {
        if (jP(PP) === JP) return !0;
        const RP = xP((0, fP.k)().bindings, gP(PP), JP);
        return !!RP && ((0, fP.n)({
          bindings: RP
        }), !0)
      },
      ZP = (PP, JP) => {
        const RP = (0, AP.s)(JP);
        return yP.filter((JP => GP(JP) === JP && !RP.includes(JP) && lP(PP, gP(JP)) !== jP(JP)))
      },
      nP = ["southpaw", "triggersSwapped"],
      DP = {
        southpaw: {
          sprint: "RS",
          sneakToggle: "LS"
        },
        triggersSwapped: {
          attack: "LT",
          use: "RT"
        }
      },
      TP = PP => Object.keys(DP[PP]),
      hP = (PP, JP) => "southpaw" === PP ? JP.swapSticks : TP(PP).every((RP => lP(JP.bindings, RP) === DP[PP][RP])),
      aP = (PP, JP) => {
        const RP = (0, fP.k)();
        let sP = RP.bindings;
        for (const fP of TP(PP)) {
          const RP = JP ? DP[PP][fP] : AP.i[fP];
          if (sP = xP(sP, fP, RP), !sP) return !1
        }
        return (0, fP.n)({
          swapSticks: "southpaw" === PP ? JP : RP.swapSticks,
          bindings: sP
        }), !0
      },
      YP = () => {
        (0, fP.n)({
          swapSticks: !1,
          bindings: {}
        })
      },
      iP = () => (0, fP.k)().swapSticks ? "RightStick" : "LeftStick",
      WP = () => (0, fP.k)().swapSticks ? "LeftStick" : "RightStick",
      mP = PP => (0, fP.k)().swapSticks && (0, sP.D)(PP),
      OP = PP => mP(PP) ? iP() : WP(),
      rP = PP => {
        if (AP.z.has(PP)) return iP();
        const JP = AP.v[PP];
        return JP && ("leaderboard" !== JP || (0, SP.f)(PP, (0, SP.d)())) ? jP(JP) : null
      }
  },
  10490: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      ControllerCategory: () => hG,
      ControllerGlyph: () => Tf,
      ControllerRoot: () => TS,
      PadLobbyShortcuts: () => dS,
      PadSneakChip: () => OS,
      PadTooltip: () => XS,
      attachPressToContinue: () => bS,
      getBoundButton: () => IP.j,
      getControllerSettings: () => jP.k,
      getGlyphForNoaAction: () => IP.o,
      getInventoryCursorState: () => YG,
      getMenuShortcutButton: () => QR,
      getPadGlyphIconName: () => iS,
      getPadGlyphIconUrl: () => WS,
      getPadRepeatTiming: () => zP.g,
      handOverPadFocus: () => WG,
      hasActivePad: () => aG,
      isPadSteppingSlots: () => iG
    });
    const AP = JSON.parse('{"controller":{"inventoryTake":"Take","inventoryTakeHalf":"Take half","inventoryPlace":"Place","inventoryPlaceOne":"Place one","inventoryQuickMove":"Quick move","inventoryToHotbar":"To hotbar","inventoryPutBack":"Put back","inventoryHotbarSwap":"Swap with hotbar","inventorySwapHere":"Swap here","inventoryCancel":"Cancel","inventoryClose":"Close","inventoryDrop":"Drop (hold: stack)","inventorySelect":"Select","inventoryCraft":"Craft (hold to repeat)","inventoryCraftAll":"Craft all","inventoryChooseRecipe":"Choose","inventoryBackToRecipes":"Back to recipes","inventoryType":"Type","inventoryPanels":"Switch panel","inventoryCategory":"Category","inventoryPage":"Page","disconnected":"Controller disconnected","gameplayReload":"Reload","gameplayActionWheelHint":"(hold for more)","gameplaySneaking":"Sneaking","gameplayLoadFailedTitle":"Controller unavailable","gameplayLoadFailedSubtitle":"Reload the page to play with your controller.","gameplayDropStack":"Keep holding to drop the stack","gameplayAttackLatched":"Attacking","gameplayPickBlock":"Pick block","padButtonView":"View","padButtonMenu":"Menu","padButtonHome":"Home","padButtonCreate":"Create","padButtonOptions":"Options","padButtonDpadUp":"D-pad \u2191","padButtonDpadDown":"D-pad \u2193","padButtonDpadLeft":"D-pad \u2190","padButtonDpadRight":"D-pad \u2192","padButtonLeftStick":"L Stick","padButtonRightStick":"R Stick","settingsLook":"Look","settingsLookSensitivityX":"Look sensitivity (horizontal)","settingsLookSensitivityY":"Look sensitivity (vertical)","settingsAimLookSensitivity":"Look sensitivity while aiming (use held)","settingsInvertLookX":"Invert horizontal look","settingsInvertLookY":"Invert vertical look","settingsLookCurve":"Look curve","settingsLookCurveHint":"Steep gives finer aim near the centre, Linear turns at an even rate, and Boost turns faster when you hold the stick all the way.","settingsCurveExponential":"Steep","settingsCurveLinear":"Linear","settingsCurveBoost":"Boost","settingsLookDeadzone":"Look deadzone","settingsGyro":"Gyro aiming","settingsGyroToggle":"Aim by moving the controller","settingsGyroToggleInfo":"Turn and tilt the controller to aim, on top of the right stick.","settingsGyroTogglePhone":"Aim by moving your phone or tablet","settingsGyroToggleInfoPhone":"Turn and tilt your phone or tablet to aim, on top of the right stick.","settingsGyroUnsupported":"Gyro aiming needs Chrome or Edge.","settingsGyroBlocked":"Gyro aiming isn\'t available on this site.","settingsGyroPhoneNeedsController":"Connect a controller to aim by moving your phone or tablet.","settingsGyroSteamHint":"If Steam already turns your gyro into mouse movement, leave this off.","settingsGyroConnect":"Connect motion controller","settingsGyroConnectHint":"Works with DualSense, DualShock 4 and Switch controllers.","settingsGyroConnectNeedsClick":"Click Connect with your mouse: the browser asks before sharing a controller.","settingsGyroOpenFailed":"Another app is using the controller. Close apps such as Steam or DS4Windows, then try again.","settingsGyroConnected":"Aiming with {{name}}.","settingsGyroAllowMotion":"Allow motion sensor","settingsGyroAllowNeedsTap":"Tap Allow motion sensor on your screen to turn it on.","settingsGyroPhoneOn":"Aiming with this device\'s motion sensor.","settingsGyroPhoneWaiting":"Waiting for this device\'s motion sensor\u2026","settingsGyroPhoneNoSensor":"No motion sensor found on this device.","settingsGyroPhoneDenied":"Motion access is blocked. Allow it in your browser settings.","settingsGyroSensitivity":"Gyro sensitivity","settingsGyroActivation":"Gyro turns on","settingsGyroAlways":"Always","settingsGyroWhileAiming":"While aiming","settingsGyroWhileButton":"While holding a button","settingsGyroAimingHint":"Hold {{button}} to aim with motion.","settingsGyroButton":"Gyro button","settingsGyroButtonHint":"While gyro aiming is on, this button only turns the gyro on in game, so pick one you rarely use.","settingsMovement":"Movement","settingsMoveDeadzone":"Move deadzone","settingsAutoSprint":"Sprint at full tilt","settingsAutoSprintInfo":"Push the movement stick all the way to sprint.","settingsSneak":"Sneak","settingsSneakHold":"Hold","settingsSneakToggle":"Toggle","settingsButtons":"Buttons","settingsPromptFamily":"Button prompts","settingsPromptAuto":"Match my controller","settingsPromptXbox":"Xbox","settingsPromptPlayStation":"PlayStation","settingsPromptNintendo":"Nintendo","settingsPromptSteamDeck":"Steam Deck","settingsPromptGeneric":"Generic","settingsHideButtonHints":"Hide button hints","settingsVibration":"Vibration","settingsCursorSpeed":"Virtual cursor speed","settingsCursorMagnetism":"Cursor snaps onto buttons","settingsMenuBackToCategories":"Back returns to the category list first","settingsAccessibility":"Accessibility","settingsSwapConfirmBack":"Swap confirm and back","settingsSwapToast":"Select and Back have swapped buttons.","settingsLayoutRefusedToast":"This layout doesn\'t fit your current buttons. Reset them to use it.","settingsSwapConfirmBackInfo":"Select with the right face button and go back with the bottom one, in menus, the inventory and the on-screen keyboard. On by default for Nintendo controllers.","settingsButtonRepeat":"Button repeat","settingsButtonRepeatHint":"How a held button repeats in menus, sliders, the on-screen keyboard and crafting. Off acts once per press, and holding drop in game drops just one item.","settingsButtonRepeatDefault":"Default","settingsButtonRepeatSlow":"Slow (0.8 s, then 4 a second)","settingsButtonRepeatOff":"Off (once per press)","settingsTapHoldTime":"Tap/hold time","settingsTapHoldTimeHint":"How long to hold the chat, emote or action button to open its wheel, or the view button to change view where a tap picks a block. Dropping a whole stack takes 0.8, 1 or 1.3 s.","settingsTapHoldShort":"Short (0.25 s)","settingsTapHoldMedium":"Medium (0.5 s)","settingsTapHoldLong":"Long (0.8 s)","settingsEmoteButton":"Emote button","settingsEmoteButtonTapHoldHint":"Tap to repeat your last emote, or hold to open the emote wheel.","settingsEmoteButtonWheelHint":"Any press opens the emote wheel, with no hold to time. Pick with the stick, then select.","settingsEmoteButtonTapHold":"Tap repeats, hold opens wheel","settingsEmoteButtonWheel":"Opens the wheel","settingsAttackMode":"Attack / mine","settingsAttackHoldHint":"Hold attack to keep attacking or mining.","settingsAttackToggleHint":"Press attack once to keep attacking or mining, and again to stop.","settingsAttackHold":"Hold","settingsAttackToggle":"Toggle","settingsLargePointer":"Large pointer and focus","settingsLargePointerInfo":"A bigger menu cursor, thicker selection brackets and bigger button hints.","settingsRemap":"Remap buttons","settingsRemapHint":"Select an action, then press a button. If that button is taken, the two swap.","settingsLayoutSouthpaw":"Southpaw (move with the right stick)","settingsLayoutTriggersSwapped":"Triggers swapped (attack with the left trigger)","settingsCapturePrompt":"Press a button","settingsCaptureCancelHint":"Press {{button}} to cancel","settingsCaptureCancelOrBindHint":"Tap {{button}} to cancel, or hold it to choose it","settingsReset":"Reset","settingsSwapNotice":"{{action}} moved to {{button}}","settingsResetAll":"Reset all buttons and sticks","settingsGroupGameplay":"Movement & gameplay","settingsGroupMenus":"Menus","settingsGroupInventory":"Inventory","settingsGroupKeyboard":"On-screen keyboard","settingsActionMove":"Move","settingsActionLook":"Look around","settingsActionJump":"Jump","settingsActionSneak":"Sneak","settingsActionSneakToggle":"Toggle sneak","settingsActionZoom":"Zoom (hold)","settingsActionSprint":"Sprint","settingsActionAttack":"Attack / mine","settingsActionUse":"Use / place","settingsActionHotbarPrevious":"Previous hotbar slot","settingsActionHotbarNext":"Next hotbar slot","settingsActionInventory":"Inventory","settingsActionActionButton":"Game action","settingsActionPerspective":"Change view","settingsActionPickBlock":"Pick block (creative)","settingsActionDrop":"Drop item","settingsActionEmoteWheel":"Emotes","settingsActionChat":"Chat","settingsActionPause":"Pause menu","settingsActionLeaderboard":"Shop / leaderboard","settingsActionMenuConfirm":"Select","settingsActionMenuBack":"Back","settingsActionMenuTabPrevious":"Previous tab","settingsActionMenuTabNext":"Next tab","settingsActionMenuPageUp":"Page up","settingsActionMenuPageDown":"Page down","settingsActionMenuSecondary":"Secondary action","settingsActionMenuToggleCursor":"Switch to virtual cursor","settingsActionInventoryPrimary":"Pick up / place","settingsActionInventorySecondary":"Pick up half / place one","settingsActionInventoryQuickMove":"Quick move","settingsActionInventoryHotbarSwap":"Swap with hotbar slot","settingsActionInventoryClose":"Close","settingsActionInventoryPanelPrevious":"Previous panel","settingsActionInventoryPanelNext":"Next panel","settingsActionInventoryDrop":"Drop item","settingsActionKeyboardType":"Type key","settingsActionKeyboardBackspace":"Backspace","settingsActionKeyboardSpace":"Space","settingsActionKeyboardCaretLeft":"Move cursor left","settingsActionKeyboardCaretRight":"Move cursor right","settingsActionKeyboardShift":"Shift","settingsActionKeyboardSymbols":"Accents and symbols","settingsActionKeyboardSubmit":"Send","settingsActionKeyboardClose":"Close keyboard","settingsActionKeyboardChannel":"Chat channel","settingsAlternatives":"Try alternatives","settingsAlternativesHint":"Try each way of playing and keep the one that feels best.","settingsMenuNavigation":"Menu navigation","settingsMenuNavigationHint":"Steer a cursor with the stick and jump between buttons with the D-pad, or use just one.","settingsNavHybrid":"Cursor and D-pad","settingsMenuNavFocus":"Jump between buttons","settingsVirtualCursor":"Virtual cursor","settingsInventoryNavigation":"Inventory","settingsInventoryNavigationHint":"Steer a cursor with the stick and step slot by slot with the D-pad, or use just one.","settingsInventoryNavSlot":"Slot by slot","settingsQuickChat":"Hold chat button","settingsQuickChatHint":"Hold the chat button to pick a quick phrase. Tapping it still opens chat.","settingsQuickChatWheel":"Quick chat wheel","settingsQuickChatOff":"Off","settingsLeaderboardButton":"Shop / leaderboard button","settingsLeaderboardButtonHint":"Open the shop in one press in games that have one. The lobby leaderboard is still in the pause menu.","settingsLeaderboardButtonShop":"Shop, in games with one","settingsLeaderboardButtonLeaderboard":"Always the leaderboard","settingsTester":"Gamepad tester","settingsTesterNoPad":"Connect a gamepad and press any button to test it.","settingsTesterFamily":"Detected: {{family}}","settingsTesterHint":"Start a test to try every button and stick without moving through the menu.","settingsTesterStart":"Start test","settingsTesterStop":"Stop test","settingsTesterTesting":"Press anything to see it light up. To stop, hold {{button}} or press it three times.","settingsControlsNote":"Playing with a gamepad? Change its buttons and feel in Gamepad settings.","settingsOpenController":"Gamepad settings","keyboardSpace":"Space","keyboardSend":"Send","keyboardDone":"Done","keyboardTargetChat":"Chat","keyboardTargetSign":"Sign","keyboardTargetNameTag":"Name tag","keyboardTargetBook":"Book page","keyboardTargetBookTitle":"Book title","keyboardTargetText":"Text","quickChatPick":"Pick a phrase","actionWheelPick":"Pick an action","wheelReleaseToPick":"Release to pick","wheelClose":"Close","wheelChoose":"Choose","menusSelect":"Select","menusBack":"Back","menusClose":"Close","menusQuickChat":"Quick chat (hold)","menusSkipTutorial":"Skip tutorial","menusTabs":"Tabs","menusRows":"Rows","menusCursorMode":"Cursor","menusFocusMode":"Focus","menusClick":"Click","menusRightClick":"Right-click","menusScroll":"Scroll","menusFriends":"Friends","menusSearch":"Search","menusSettings":"Settings","menusLeaveGameTitle":"Leave the game?","menusLeaveGameLeave":"Leave","menusLeaveGameStay":"Stay","menusNotifications":"Notifications","menusLobby":"Lobby","menusShop":"Shop","menusTasks":"Tasks & leaderboards","menusInvite":"Invite friends","menusAdjust":"Adjust","menusFavourite":"Favourite","screensPressToContinue":"Press {{button}} to continue","screensPressToEnterGame":"Press {{button}} to enter game","screensEnterGame":"Enter game","screensBackToGames":"Back to games","tutorialMine":"Mine","tutorialPlace":"Place / Use","tutorialInventory":"Inventory","tutorialPause":"Pause","menusUseMouse":"Use a mouse or touch here"}}');
    var fP = RP(1442),
      sP = RP(1740),
      SP = RP(10498),
      GP = RP(93),
      lP = RP(16),
      wP = RP(23),
      IP = RP(10529),
      gP = RP(10562),
      jP = RP(10541),
      vP = RP(10571),
      yP = RP(10502),
      zP = RP(10996),
      pP = RP(11002),
      xP = RP(2064);
    const LP = (PP, JP, RP) => Math.max(JP, Math.min(RP, PP)),
      HP = PP => Math.min(PP.width, PP.height) / 720,
      ZP = PP => Math.max(.15, PP);
    class nP {
      constructor() {
        this.locked = !1
      }
      lock() {
        this.locked = !0
      }
      update(PP, JP) {
        const RP = Math.hypot(PP.x, PP.y) >= (PP => Math.max(.3, PP))(JP);
        return this.locked ? (this.locked = RP, !1) : RP
      }
    }
    const DP = (PP, JP) => {
        const RP = LP(JP.dtMs, 0, 100),
          AP = RP / 1e3,
          fP = HP(JP.viewport) * (JP.cursorSpeedPercent / 100),
          sP = (0, yP.i)(JP.stick, ZP(JP.moveDeadzone)),
          SP = Math.hypot(sP.x, sP.y),
          GP = ((PP, JP, RP) => {
            if (JP < .3) return 0;
            const AP = RP / 350;
            return JP >= .85 ? Math.min(1, PP + AP) : Math.max(0, PP - AP)
          })(PP.speedRamp, SP, RP);
        let lP = PP.x,
          wP = PP.y;
        if (SP > 0) {
          const PP = .45 + .55 * GP,
            RP = JP.context.overInteractive ? .45 : 1,
            IP = 1400 * (PP => {
              const JP = LP(PP, 0, 1);
              return .3 * JP + .7 * JP * JP
            })(SP) * fP * PP * RP;
          lP += sP.x / SP * IP * AP, wP += sP.y / SP * IP * AP
        }
        const IP = Math.hypot(JP.dpad.x, JP.dpad.y);
        if (IP > 0) {
          const PP = 500 * fP;
          lP += JP.dpad.x / IP * PP * AP, wP += JP.dpad.y / IP * PP * AP
        }
        const gP = JP.context.magnetTarget;
        if (gP && SP < .3 && 0 === IP) {
          const PP = ((PP, JP, RP, AP, fP) => {
            const sP = JP.x - PP.x,
              SP = JP.y - PP.y,
              GP = Math.hypot(sP, SP);
            if (0 === GP) return {
              x: 0,
              y: 0
            };
            const lP = Math.min(GP, fP * (1 - AP / .3));
            let wP = sP / GP * lP,
              IP = SP / GP * lP;
            if (AP > 0) {
              const PP = RP.x / AP,
                JP = RP.y / AP,
                fP = wP * PP + IP * JP;
              fP < 0 && (wP -= fP * PP, IP -= fP * JP)
            }
            return {
              x: wP,
              y: IP
            }
          })({
            x: lP,
            y: wP
          }, gP, sP, SP, 120 * HP(JP.viewport) * AP);
          lP += PP.x, wP += PP.y
        }
        return {
          x: LP(lP, 0, Math.max(0, JP.viewport.width - 1)),
          y: LP(wP, 0, Math.max(0, JP.viewport.height - 1)),
          speedRamp: GP
        }
      },
      TP = PP => {
        const JP = (0, yP.i)(PP, .2);
        return 0 !== JP.x || 0 !== JP.y
      },
      hP = (PP, JP) => {
        const RP = (0, yP.i)(PP, .2),
          AP = Math.hypot(RP.x, RP.y);
        if (0 === AP) return {
          x: 0,
          y: 0
        };
        const fP = AP * AP * 1600,
          sP = LP(JP, 0, 100) / 1e3;
        return {
          x: RP.x / AP * fP * sP,
          y: RP.y / AP * fP * sP
        }
      },
      aP = (PP, JP) => "y" === JP ? PP.scrollHeight > PP.clientHeight + 1 : PP.scrollWidth > PP.clientWidth + 1,
      YP = (PP, JP) => {
        if (!aP(PP, JP)) return !1;
        const RP = getComputedStyle(PP),
          AP = "y" === JP ? RP.overflowY : RP.overflowX;
        return "auto" === AP || "scroll" === AP
      },
      iP = (PP, JP, RP) => {
        for (let sP = PP instanceof HTMLElement ? PP : null !== (AP = null === PP || void 0 === PP ? void 0 : PP.parentElement) && void 0 !== AP ? AP : null; sP; sP = sP.parentElement) {
          var AP;
          if (YP(sP, JP)) return sP;
          if (sP === RP) return null
        }
        if (RP) return null;
        const fP = document.scrollingElement;
        return fP instanceof HTMLElement && aP(fP, JP) ? fP : null
      },
      WP = new WeakMap,
      mP = (PP, JP) => {
        const RP = performance.now(),
          AP = WP.get(PP);
        if (AP && AP.axis === JP && RP - AP.atMs < 500 && (!AP.container || AP.container.isConnected)) return AP.container;
        const fP = OP(PP, JP);
        return WP.set(PP, {
          axis: JP,
          atMs: RP,
          container: fP
        }), fP
      },
      OP = (PP, JP) => {
        let RP = YP(PP, JP) ? PP : null,
          AP = RP ? RP.clientWidth * RP.clientHeight : 0;
        for (const fP of PP.querySelectorAll("*")) {
          const PP = fP.clientWidth * fP.clientHeight;
          PP > AP && YP(fP, JP) && (RP = fP, AP = PP)
        }
        return RP
      },
      rP = (PP, JP, RP) => "y" === JP ? RP < 0 ? PP.scrollTop > 0 : PP.scrollTop + PP.clientHeight < PP.scrollHeight - 1 : RP < 0 ? PP.scrollLeft > 0 : PP.scrollLeft + PP.clientWidth < PP.scrollWidth - 1,
      XP = (PP, JP, RP) => {
        "y" === JP ? PP.scrollBy({
          top: RP,
          behavior: "instant"
        }) : PP.scrollBy({
          left: RP,
          behavior: "instant"
        })
      },
      oP = PP => {
        if (!PP || PP === document.scrollingElement) return new DOMRect(0, 0, window.innerWidth, window.innerHeight);
        const JP = PP.getBoundingClientRect(),
          RP = Math.max(0, JP.left),
          AP = Math.max(0, JP.top);
        return new DOMRect(RP, AP, Math.min(window.innerWidth, JP.right) - RP, Math.min(window.innerHeight, JP.bottom) - AP)
      },
      NP = (PP, JP) => PP.left < JP.right && JP.left < PP.right && PP.top < JP.bottom && JP.top < PP.bottom;
    var cP = RP(71),
      FP = RP(1337),
      kP = RP.n(FP),
      qP = RP(1536);
    let eP = 0,
      dP = !1;
    class KP {
      constructor() {
        this.element = null, this.shownKey = "", this.gap = null
      }
      setElement(PP) {
        this.element = PP, this.shownKey = "", this.gap = null
      }
      show(PP) {
        const JP = this.element;
        if (!JP) return;
        const RP = PP ? this.keepOnScreen(JP, PP) : null,
          AP = RP ? `${RP.left},${RP.top},${RP.width},${RP.height}` : "";
        if (AP === this.shownKey) return;
        const fP = "" === this.shownKey;
        this.shownKey = AP, JP.classList.toggle("Visible", null !== RP), RP && (JP.classList.toggle("Snap", fP), JP.style.width = `${RP.width}px`, JP.style.height = `${RP.height}px`, JP.style.transform = `translate(${RP.left}px, ${RP.top}px)`, fP && (JP.offsetWidth, JP.classList.remove("Snap")))
      }
      hide() {
        this.show(null)
      }
      keepOnScreen(PP, JP) {
        var RP;
        const AP = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!dP){dP=!0;const PP=document.createElement("div");PP.setAttribute("aria-hidden","true"),PP.style.cssText="position: fixed; top: 0; left: 0; width: 1rem; height: 0; visibility: hidden; pointer-events: none",document.body.appendChild(PP),new ResizeObserver((()=>{eP++})).observe(PP)}return String(eP)})()}`;
        (null === (RP = this.gap) || void 0 === RP ? void 0 : RP.key) !== AP && (this.gap = {
          px: parseFloat(getComputedStyle(PP).paddingLeft) || 0,
          key: AP
        });
        const fP = this.gap.px + 2,
          sP = Math.max(JP.left, fP),
          SP = Math.max(JP.top, fP),
          GP = Math.min(JP.left + JP.width, window.innerWidth - fP),
          lP = Math.min(JP.top + JP.height, window.innerHeight - fP);
        return GP <= sP || lP <= SP ? JP : {
          left: sP,
          top: SP,
          width: GP - sP,
          height: lP - SP
        }
      }
    }
    const BP = PP => {
      let {
        placer: JP,
        className: RP
      } = PP;
      const AP = (0, cP.useCallback)((PP => {
        JP.setElement(PP)
      }), [JP]);
      return (0, qP.jsx)("div", {
        ref: AP,
        className: kP()("PadReticle", RP),
        "aria-hidden": !0
      })
    };
    var QP = RP(11010);
    const CP = {
      x: 0,
      y: 0,
      visible: !1,
      pressed: !1
    };
    const MP = new class {
      constructor() {
        this.state = CP, this.listeners = new Set
      }
      get() {
        return this.state
      }
      set(PP) {
        if (JP = this.state, RP = PP, (JP.visible || RP.visible) && (JP.visible !== RP.visible || JP.x !== RP.x || JP.y !== RP.y || JP.pressed !== RP.pressed)) {
          var JP, RP;
          this.state = PP;
          for (const JP of this.listeners) JP(PP)
        }
      }
      hide() {
        this.set(CP)
      }
      subscribe(PP) {
        return this.listeners.add(PP), () => {
          this.listeners.delete(PP)
        }
      }
    };
    var UP = RP(11015);
    const tP = (PP, JP) => {
        let {
          kind: RP,
          holding: AP,
          hasPress: fP,
          hasBack: sP,
          slotHasItem: SP
        } = JP;
        switch (PP) {
          case "primary":
            return "slot" === RP ? "slotPrimary" : "recipe" === RP || "button" === RP ? fP ? "pressPrimary" : "click" : "textField" === RP ? "openKeyboard" : null;
          case "secondary":
            return "slot" === RP ? "slotSecondary" : "button" !== RP && "recipe" !== RP || !fP ? null : "pressSecondary";
          case "quickMove":
            return "slot" === RP && SP ? "slotQuickMove" : null;
          case "hotbarSwap":
            return "slot" === RP && SP && !AP ? "hotbarPick" : null;
          case "openButton":
            return "close";
          case "back":
            return AP ? "cancel" : sP ? "pressBack" : "close"
        }
      },
      bP = PP => {
        const JP = [];
        if (PP.hotbarPicking) return JP.push({
          actions: ["inventoryPrimary", "inventoryHotbarSwap"],
          labelKey: "inventorySwapHere"
        }), JP.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryCancel"
        }), JP;
        if (PP.holding) "slot" === PP.kind ? (JP.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryPlace"
        }), JP.push({
          actions: ["inventorySecondary"],
          labelKey: "inventoryPlaceOne"
        })) : "textField" === PP.kind && JP.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryType"
        }), JP.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryPutBack"
        }), JP.push({
          actions: ["inventoryDrop"],
          labelKey: "inventoryDrop"
        }), PP.openButtonCloses && JP.push({
          actions: ["inventory"],
          labelKey: "inventoryClose"
        });
        else {
          var RP;
          "slot" === PP.kind && PP.slotHasItem ? (JP.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryTake"
          }), JP.push({
            actions: ["inventorySecondary"],
            labelKey: "inventoryTakeHalf"
          }), JP.push({
            actions: ["inventoryQuickMove"],
            labelKey: PP.quickMoveToHotbar ? "inventoryToHotbar" : "inventoryQuickMove"
          }), JP.push({
            actions: ["inventoryHotbarSwap"],
            labelKey: "inventoryHotbarSwap"
          }), JP.push({
            actions: ["inventoryDrop"],
            labelKey: "inventoryDrop"
          })) : "button" !== PP.kind && "recipe" !== PP.kind || !PP.pressHints ? "button" === PP.kind || "recipe" === PP.kind ? JP.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventorySelect"
          }) : "textField" === PP.kind && JP.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryType"
          }) : (PP.pressHints.primary && JP.push({
            actions: ["inventoryPrimary"],
            labelKey: PP.pressHints.primary
          }), PP.pressHints.secondary && JP.push({
            actions: ["inventorySecondary"],
            labelKey: PP.pressHints.secondary
          }));
          const AP = null === (RP = PP.pressHints) || void 0 === RP ? void 0 : RP.back;
          AP && JP.push({
            actions: ["inventoryClose"],
            labelKey: AP
          });
          const fP = [];
          PP.openButtonCloses && fP.push("inventory"), AP || fP.push("inventoryClose"), fP.length > 0 && JP.push({
            actions: fP,
            labelKey: "inventoryClose"
          })
        }
        return JP.push({
          actions: ["inventoryPanelPrevious", "inventoryPanelNext"],
          labelKey: "inventoryPanels"
        }), PP.hasCategories ? JP.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryCategory"
        }) : PP.hasList && JP.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryPage"
        }), JP
      };
    var VP = RP(11022),
      EP = RP(2823);
    class uP {
      constructor(PP) {
        this.probes = PP, this.byContainer = new Map, this.byParent = new Map
      }
      find(PP, JP) {
        const RP = iP(PP, "y", JP);
        if (!RP) return null;
        let AP = this.byContainer.get(RP);
        return AP || (this.probes.push({
          element: RP,
          rect: AJ(RP.getBoundingClientRect())
        }), AP = {
          container: RP,
          box: oP(RP),
          group: RJ(RP)
        }, this.byContainer.set(RP, AP)), AP
      }
      findForParent(PP, JP) {
        let RP = this.byParent.get(PP);
        return void 0 === RP && (RP = this.find(PP, JP), this.byParent.set(PP, RP)), RP
      }
    }
    const PJ = new WeakMap;
    let JJ = 0;
    const RJ = PP => {
        let JP = PJ.get(PP);
        return JP || (JP = "el:" + JJ++, PJ.set(PP, JP)), JP
      },
      AJ = PP => ({
        left: PP.left,
        top: PP.top,
        width: PP.width,
        height: PP.height
      }),
      fJ = PP => PP.width > 0 && PP.height > 0,
      sJ = (PP, JP) => fJ(PP) && PP.left + PP.width > 0 && PP.top + PP.height > 0 && PP.left < JP.width && PP.top < JP.height,
      SJ = (PP, JP, RP) => {
        const AP = PP.top + PP.height / 2;
        return sJ(PP, JP) && (!RP || AP >= RP.top && AP <= RP.bottom)
      },
      GJ = PP => ({
        x: PP.left + PP.width / 2,
        y: PP.top + PP.height / 2
      }),
      lJ = (PP, JP, RP) => PP < 0 ? RP >= 0 ? 0 : JP - 1 : ((PP + RP) % JP + JP) % JP,
      wJ = PP => "Left" === PP || "Right" === PP,
      IJ = (PP, JP, RP) => {
        const AP = wJ(RP),
          fP = AP ? PP.top : PP.left,
          sP = AP ? PP.height : PP.width,
          SP = AP ? JP.top : JP.left,
          GP = AP ? JP.height : JP.width,
          lP = Math.max(0, Math.max(SP - (fP + sP), fP - (SP + GP)));
        return sP > 1.5 * GP ? {
          gap: lP,
          offset: Math.max(0, SP - fP) + .1 * Math.max(0, fP - SP)
        } : {
          gap: lP,
          offset: Math.abs(SP + GP / 2 - (fP + sP / 2))
        }
      },
      gJ = (PP, JP, RP) => {
        const AP = ((PP, JP, RP) => {
          const AP = GJ(PP),
            fP = GJ(JP),
            sP = wJ(RP) ? Math.min(PP.width, JP.width) / 4 : Math.min(PP.height, JP.height) / 4;
          switch (RP) {
            case "Right":
              return fP.x - AP.x >= sP ? Math.max(0, JP.left - (PP.left + PP.width)) : null;
            case "Left":
              return AP.x - fP.x >= sP ? Math.max(0, PP.left - (JP.left + JP.width)) : null;
            case "Down":
              return fP.y - AP.y >= sP ? Math.max(0, JP.top - (PP.top + PP.height)) : null;
            case "Up":
              return AP.y - fP.y >= sP ? Math.max(0, PP.top - (JP.top + JP.height)) : null
          }
        })(PP, JP, RP);
        if (null === AP) return null;
        const fP = IJ(PP, JP, RP);
        return AP + 3 * fP.gap + .5 * fP.offset
      },
      jJ = (PP, JP) => JP.visible || null !== JP.scrollGroup && JP.scrollGroup === PP.scrollGroup,
      vJ = (PP, JP, RP, AP) => {
        let fP = null,
          sP = 1 / 0;
        for (const SP of JP) {
          if (SP.key === PP.key || !jJ(PP, SP) || !AP(SP)) continue;
          const JP = gJ(PP.rect, SP.rect, RP);
          null !== JP && JP < sP && (fP = SP, sP = JP)
        }
        return fP
      },
      yJ = (PP, JP, RP) => {
        const AP = vJ(PP, JP, RP, (() => !0));
        if (!AP || wJ(RP) || null === PP.scrollGroup || AP.scrollGroup === PP.scrollGroup) return AP;
        const fP = vJ(PP, JP, RP, (JP => 0 === IJ(PP.rect, JP.rect, RP).gap));
        return null !== fP && void 0 !== fP ? fP : AP
      },
      zJ = (PP, JP, RP) => {
        let AP = null,
          fP = 1 / 0;
        for (const sP of JP) {
          if (!sP.visible || RP && !RP(sP)) continue;
          const JP = GJ(sP.rect),
            SP = Math.hypot(JP.x - PP.x, JP.y - PP.y);
          SP < fP && (AP = sP, fP = SP)
        }
        return AP
      },
      pJ = PP => {
        const {
          rect: JP,
          clip: RP
        } = PP;
        if (!RP) return JP;
        const AP = Math.max(JP.left, RP.left),
          fP = Math.max(JP.top, RP.top);
        return {
          left: AP,
          top: fP,
          width: Math.min(JP.left + JP.width, RP.left + RP.width) - AP,
          height: Math.min(JP.top + JP.height, RP.top + RP.height) - fP
        }
      },
      xJ = (PP, JP) => JP.x >= PP.left && JP.x < PP.left + PP.width && JP.y >= PP.top && JP.y < PP.top + PP.height,
      LJ = (PP, JP) => {
        let RP = null,
          AP = 1 / 0;
        for (const fP of JP) {
          const JP = pJ(fP);
          (fP.visible || fP.clip) && xJ(JP, PP) && (JP.width * JP.height < AP && (RP = fP, AP = JP.width * JP.height))
        }
        return RP
      },
      HJ = PP => {
        let JP = null;
        for (const RP of PP) {
          if (!RP.visible) continue;
          if (!JP) {
            JP = RP;
            continue
          }
          const PP = Math.min(JP.rect.height, RP.rect.height) / 2,
            AP = RP.rect.top - JP.rect.top;
          (AP < -PP || Math.abs(AP) <= PP && RP.rect.left < JP.rect.left) && (JP = RP)
        }
        return JP
      },
      ZJ = (PP, JP, RP, AP, fP) => {
        const sP = fP % JP,
          SP = Math.floor(fP / JP);
        return {
          left: PP.left + sP * RP,
          top: PP.top + SP * AP,
          width: PP.width,
          height: PP.height
        }
      },
      nJ = ".EntireInventoryWrapper .Inventory, .HotBarGameItemsContainer",
      DJ = ".LazyLoadedItemWrapper",
      TJ = ["[data-inven-idx]", "[data-recipe-key]", "[role=button]", "button", "input:not([type=hidden])", "textarea", ".CreativeCategoryTab", ".CreativeCategoryDropdownButton", ".CreativeCategoryDropdownOption", "[data-craft-ingredient]"].join(","),
      hJ = [
        ["hotbar", ".HotBarGameItemsContainer"],
        ["gameButtons", ".ClientGameInventoryButtons"],
        ["categories", ".CreativeCategoryRail"],
        ["recipe", ".CraftableInfo"],
        ["armour", ".ArmourItemSlots"],
        ["main", ".InvenBodyRight"],
        ["left", ".InvenLeftSide"]
      ],
      aJ = ["gameButtons", "categories", "left", "recipe", "armour", "main", "hotbar"],
      YJ = PP => PP.hasAttribute("data-inven-idx") ? "slot" : PP.hasAttribute("data-recipe-key") ? "recipe" : PP.hasAttribute("data-craft-ingredient") || (0, EP.u)(PP) ? "info" : (0, QP.J)(PP) ? "textField" : "button",
      iJ = (PP, JP) => "slot" === JP ? Number(PP.getAttribute("data-inven-idx")) : null,
      WJ = PP => PP.matches(DJ) ? PP.querySelector(TJ) : PP,
      mJ = PP => {
        var JP, RP;
        return {
          element: PP,
          recipe: null !== (JP = PP && (null === (RP = WJ(PP)) || void 0 === RP ? void 0 : RP.getAttribute("data-recipe-key"))) && void 0 !== JP ? JP : null
        }
      },
      OJ = PP => {
        const JP = WJ(PP);
        if (!JP) return {
          kind: "pending",
          idx: null
        };
        const RP = YJ(JP);
        return {
          kind: RP,
          idx: iJ(JP, RP)
        }
      },
      rJ = PP => {
        const JP = [];
        for (const [RP, AP] of hJ) {
          PP.matches(AP) && JP.push([RP, PP]);
          for (const fP of PP.querySelectorAll(AP)) JP.push([RP, fP])
        }
        return JP
      },
      XJ = (PP, JP) => {
        for (const [RP, AP] of PP)
          if (AP.contains(JP)) return RP;
        return "other"
      },
      oJ = (PP, JP, RP, AP, fP, sP, SP, GP) => {
        var lP;
        const wP = PP.children,
          IP = AJ(wP[0].getBoundingClientRect()),
          gP = [{
            element: wP[0],
            rect: IP
          }];
        if (sP.push(gP[0]), 0 === IP.width || 0 === IP.height) return;
        let jP = 1;
        for (; jP < wP.length && Math.abs(wP[jP].getBoundingClientRect().top - IP.top) < 1;) jP++;
        const vP = PP => {
            const JP = {
              element: wP[PP],
              rect: AJ(wP[PP].getBoundingClientRect())
            };
            return sP.push(JP), gP.push(JP), JP.rect
          },
          yP = jP > 1 ? vP(1).left - IP.left : IP.width,
          zP = wP.length > jP ? vP(jP).top - IP.top : IP.height,
          pP = SP.find(PP, JP);
        let xP = null;
        if (pP) {
          var LP;
          const {
            container: PP,
            box: JP
          } = pP;
          xP = null !== (LP = GP.get(PP)) && void 0 !== LP ? LP : null, xP || (xP = {
            top: PP.scrollTop,
            left: PP.scrollLeft,
            box: JP,
            viewport: AP,
            targets: [],
            probes: [],
            holdsOthers: !1
          }, GP.set(PP, xP)), xP.probes.push(...gP)
        }
        const HP = fP.length;
        for (let TP = 0; TP < wP.length; TP++) {
          var ZP, nP, DP;
          const PP = wP[TP],
            JP = ZJ(IP, jP, yP, zP, TP),
            sP = PP.firstElementChild ? PP.querySelector(TJ) : null,
            SP = sP ? YJ(sP) : "pending";
          fP.push({
            key: RJ(PP),
            rect: JP,
            panel: RP,
            scrollGroup: null !== (ZP = null === pP || void 0 === pP ? void 0 : pP.group) && void 0 !== ZP ? ZP : null,
            visible: SJ(JP, AP, null === pP || void 0 === pP ? void 0 : pP.box),
            clip: null !== (nP = null === pP || void 0 === pP ? void 0 : pP.box) && void 0 !== nP ? nP : null,
            element: PP,
            kind: SP,
            idx: sP ? iJ(sP, SP) : null,
            scrollContainer: null !== (DP = null === pP || void 0 === pP ? void 0 : pP.container) && void 0 !== DP ? DP : null
          })
        }
        null === (lP = xP) || void 0 === lP || lP.targets.push(...fP.slice(HP))
      },
      NJ = PP => PP instanceof Element && null !== PP.closest(DJ),
      cJ = PP => null !== PP.scrollContainer && NJ(PP.element);
    class FJ {
      constructor() {
        this.latched = null, this.presses = 0
      }
      press(PP, JP, RP, AP) {
        this.latched = {
          source: PP,
          focusKey: JP,
          sinceMs: RP,
          hold: {
            id: ++this.presses,
            holdMs: AP
          }
        }
      }
      update(PP, JP, RP) {
        const AP = this.latched;
        return AP ? PP && JP === AP.focusKey ? RP - AP.sinceMs < AP.hold.holdMs ? null : (this.latched = null, AP.source) : (this.latched = null, null) : null
      }
      getHold() {
        var PP, JP;
        return null !== (PP = null === (JP = this.latched) || void 0 === JP ? void 0 : JP.hold) && void 0 !== PP ? PP : null
      }
      reset() {
        this.latched = null
      }
    }
    var kJ = RP(11028);
    const qJ = {
        kind: "none"
      },
      eJ = PP => ({
        x: PP.clientX,
        y: PP.clientY
      }),
      dJ = () => 2 * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
    class KJ {
      constructor() {
        this.hovered = qJ, this.signature = "", this.holding = !1, this.lastPoint = {
          clientX: 0,
          clientY: 0
        }
      }
      sync(PP, JP, RP, AP, fP) {
        const sP = null !== JP ? {
            kind: "slot",
            idx: JP
          } : RP ? {
            kind: "element",
            element: RP
          } : qJ,
          SP = `${fP}|${Math.round(AP.clientX)},${Math.round(AP.clientY)}`,
          GP = (lP = this.hovered, wP = sP, "slot" === lP.kind && "slot" === wP.kind ? lP.idx === wP.idx : "element" === lP.kind && "element" === wP.kind ? lP.element === wP.element : lP.kind === wP.kind);
        var lP, wP;
        if (GP && SP === this.signature) return;
        const IP = !GP || fP !== this.holding || "" === this.signature;
        this.signature = SP, this.holding = fP, this.lastPoint = AP;
        const gP = this.hovered;
        if (this.hovered = sP, "slot" === sP.kind) return this.leaveElement(gP, null, AP), void(IP ? PP.hover(sP.idx, AP) : PP.moveTo(AP));
        if (GP) return void("element" === sP.kind ? (0, QP.l)(sP.element, sP.element, eJ(AP)) : PP.hover(null, AP));
        PP.hover(null, AP);
        const jP = "element" === sP.kind ? sP.element : null;
        "element" === gP.kind ? (0, QP.l)(gP.element, jP, eJ(AP)) : jP && (0, QP.l)(null, jP, eJ(AP))
      }
      invalidate() {
        this.signature = ""
      }
      clear(PP) {
        const JP = this.hovered;
        this.hovered = qJ, this.signature = "", "none" !== JP.kind && (this.leaveElement(JP, null, this.lastPoint), PP && "slot" === JP.kind && PP.hover(null, this.lastPoint))
      }
      leaveElement(PP, JP, RP) {
        "element" === PP.kind && (0, QP.l)(PP.element, JP, eJ(RP))
      }
    }
    class BJ {
      constructor() {
        this.lastTiltedMs = -1 / 0
      }
      update(PP, JP) {
        TP(PP) && (this.lastTiltedMs = JP)
      }
      allowsClick(PP) {
        return PP - this.lastTiltedMs > 150
      }
    }
    class QJ {
      constructor() {
        this.remainder = 0, this.container = null
      }
      isScrolling(PP) {
        return 0 !== (0, yP.i)(PP, .2).y
      }
      step(PP, JP, RP) {
        PP !== this.container && (this.container = PP, this.remainder = 0);
        const AP = hP(JP, RP).y;
        if (0 === AP) return this.remainder = 0, !1;
        const fP = this.remainder + AP,
          sP = Math.trunc(fP);
        if (this.remainder = fP - sP, 0 === sP) return !1;
        const SP = PP.scrollTop;
        return PP.scrollTop = SP + sP, PP.scrollTop !== SP
      }
      current() {
        var PP;
        return null !== (PP = this.container) && void 0 !== PP && PP.isConnected ? this.container : null
      }
      reset() {
        this.remainder = 0, this.container = null
      }
    }
    var CJ = RP(11030);
    const MJ = "[data-pad-inventory-default]",
      UJ = ".HotBarGameItemsContainer .InvenItem.Selected",
      tJ = {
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
      bJ = [
        ["primary", "inventoryPrimary"],
        ["secondary", "inventorySecondary"],
        ["quickMove", "inventoryQuickMove"],
        ["hotbarSwap", "inventoryHotbarSwap"],
        ["back", "inventoryClose"],
        ["openButton", "inventory"]
      ],
      VJ = ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryHotbarSwap", "inventoryClose", "inventoryDrop"],
      EJ = ["inventoryPanelPrevious", "inventoryPanelNext", "menuPageUp", "menuPageDown"],
      uJ = [...VJ, ...EJ],
      PR = () => {
        return PP = (0, IP.j)("inventory"), !uJ.map(IP.j).includes(PP) && !(0, yP.D)(PP);
        var PP
      },
      JR = new Set(["slotPrimary", "slotSecondary", "slotQuickMove", "pressPrimary", "pressSecondary", "openKeyboard"]),
      RR = (PP, JP) => {
        const RP = !(null === JP || void 0 === JP || !JP.isHolding());
        return function(PP, JP) {
          const RP = PP.find((PP => PP.visible && JP(PP)));
          if (RP) return RP;
          for (var AP = arguments.length, fP = new Array(AP > 2 ? AP - 2 : 0), sP = 2; sP < AP; sP++) fP[sP - 2] = arguments[sP];
          for (const SP of fP) {
            const JP = HJ(PP.filter(SP));
            if (JP) return JP
          }
          return HJ(PP)
        }(PP, (PP => {
          const {
            element: JP
          } = PP;
          return JP.matches(MJ) || null !== JP.querySelector(MJ) || JP.matches(UJ)
        }), (PP => "slot" === PP.kind ? RP || null !== PP.idx && !(null === JP || void 0 === JP || !JP.hasItemAt(PP.idx)) : "recipe" === PP.kind || "pending" === PP.kind), (PP => "slot" === PP.kind || "button" === PP.kind))
      };
    class AR {
      constructor() {
        this.set = null, this.observer = new MutationObserver((PP => {
          PP.some((PP => !NJ(PP.target))) && (this.set = null)
        })), this.invalidate = () => {
          this.set = null
        }, this.onScroll = PP => {
          this.scrolled(PP.target)
        }
      }
      get() {
        if (!this.set) {
          this.set = (() => {
            const PP = [],
              JP = [];
            let RP = !1;
            const AP = {
                width: window.innerWidth,
                height: window.innerHeight
              },
              fP = new Map,
              sP = new uP(JP);
            for (const gP of document.querySelectorAll(nJ)) {
              const IP = rJ(gP);
              RP ||= null !== gP.querySelector(".CreativeCategoryTab");
              for (const RP of gP.querySelectorAll(`${DJ}:first-child`)) {
                const SP = RP.parentElement;
                oJ(SP, gP, XJ(IP, SP), AP, PP, JP, sP, fP)
              }
              for (const RP of gP.querySelectorAll(TJ)) {
                var SP, GP, lP, wP;
                if (RP.closest(DJ) || RP.closest("[data-pad-ignore]")) continue;
                const jP = null === (SP = RP.parentElement) || void 0 === SP ? void 0 : SP.closest(TJ);
                if (jP && gP.contains(jP)) continue;
                const vP = YJ(RP),
                  yP = iJ(RP, vP);
                if (-1 === yP) continue;
                const zP = AJ(RP.getBoundingClientRect());
                JP.push({
                  element: RP,
                  rect: zP
                });
                const pP = sP.findForParent(RP.parentElement, gP),
                  xP = pP && !fP.has(pP.container) ? pP : null;
                (xP ? fJ(zP) : sJ(zP, AP)) && PP.push({
                  key: RJ(RP),
                  rect: zP,
                  panel: XJ(IP, RP),
                  scrollGroup: null !== (GP = null === xP || void 0 === xP ? void 0 : xP.group) && void 0 !== GP ? GP : null,
                  visible: SJ(zP, AP, null === xP || void 0 === xP ? void 0 : xP.box),
                  clip: null !== (lP = null === xP || void 0 === xP ? void 0 : xP.box) && void 0 !== lP ? lP : null,
                  element: RP,
                  kind: vP,
                  idx: yP,
                  scrollContainer: null !== (wP = null === xP || void 0 === xP ? void 0 : xP.container) && void 0 !== wP ? wP : null
                })
              }
            }
            for (const [gP, jP] of fP) jP.holdsOthers = JP.some((PP => PP.element !== gP && gP.contains(PP.element) && !PP.element.closest(DJ)));
            const IP = new Map;
            for (const gP of PP) IP.set(gP.element, gP);
            return {
              targets: PP,
              byElement: IP,
              hasCategories: RP,
              probes: JP,
              scrollers: fP
            }
          })(), this.observer.disconnect();
          for (const PP of document.querySelectorAll(nJ)) this.observer.observe(PP, {
            childList: !0,
            subtree: !0,
            attributes: !0,
            attributeFilter: ["class", "disabled", "aria-disabled", "tabindex", "data-inven-idx"]
          })
        }
        return this.set
      }
      scrolled(PP) {
        !this.set || PP instanceof Element && ((PP, JP) => {
          const RP = PP.scrollers.get(JP);
          if (!RP || RP.holdsOthers || JP.scrollLeft !== RP.left) return !1;
          const AP = JP.scrollTop - RP.top;
          if (0 === AP) return !0;
          RP.top = JP.scrollTop;
          for (const fP of RP.probes) fP.rect.top -= AP;
          for (const fP of RP.targets) fP.rect.top -= AP, fP.visible = SJ(fP.rect, RP.viewport, RP.box);
          return !0
        })(this.set, PP) || (this.set = null)
      }
      revalidate() {
        this.set && this.set.probes.some((PP => {
          return JP = PP.rect, RP = PP.element.getBoundingClientRect(), !(JP.left === RP.left && JP.top === RP.top && JP.width === RP.width && JP.height === RP.height);
          var JP, RP
        })) && (this.set = null)
      }
      disconnect() {
        this.observer.disconnect(), this.set = null
      }
    }
    const fR = new class {
        constructor() {
          this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(yP.y.map((PP => [PP, (0, zP.c)(yP.C)]))), this.stickRepeat = new yP.d((0, zP.c)(yP._)), this.pageUpTimer = (0, zP.c)(yP.U), this.pageDownTimer = (0, zP.c)(yP.U), this.stickGate = new nP, this.pointer = null, this.activePress = null, this.dropLatch = new FJ, this.scroller = new QJ, this.scrollStickClick = new BJ, this.hover = new KJ, this.lastRealPointer = null, this.placeAfterCategory = null, this.hotbarPick = null, this.ring = new KP, this.targets = new AR, this.hasCategories = !1, this.wasShowing = !1, this.state = kJ.b, this.isActive = () => (0, VP.i)(), this.isShowing = () => "inventory" === gP.d.getActiveConsumerName() && (0, vP.j)(), this.getState = () => this.state, this.isSteppingSlots = () => this.isShowing() && null === this.pointer, this.onDeactivate = () => {
            this.endInteraction((0, VP.g)()), (0, VP.i)() || this.forgetSurface()
          }, this.forgetSurface = () => {
            var PP;
            this.reopenSlotIdx = null !== (PP = this.focused ? OJ(this.focused).idx : null) && void 0 !== PP ? PP : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, VP.r)(), this.panelMemory.clear(), this.targets.disconnect()
          }, this.onFrame = PP => {
            (0, GP.unstable_batchedUpdates)((() => {
              this.frame(PP)
            }))
          }, this.shouldBlockRealPointer = PP => PP.isTrusted && !(0, xP.r)(PP) && this.isShowing(), this.noteRealPointer = PP => {
            PP instanceof MouseEvent && PP.isTrusted && !(0, xP.r)(PP) && (this.lastRealPointer ??= {
              x: 0,
              y: 0
            }, this.lastRealPointer.x = PP.clientX, this.lastRealPointer.y = PP.clientY)
          }, this.wakePressActs = PP => {
            var JP;
            return PP === (0, IP.j)("inventoryClose") ? !(null !== (JP = (0, VP.g)()) && void 0 !== JP && JP.isHolding()) : !(PP !== (0, IP.j)("inventory") || !PR()) || ((0, yP.D)(PP) ? this.isNavButton(PP) : EJ.some((JP => (0, IP.j)(JP) === PP)))
          }
        }
        frame(PP) {
          var JP, RP, AP, fP, sP;
          const SP = (0, VP.g)();
          if (!(0, vP.j)()) return void(this.wasShowing && (this.endInteraction(SP), this.rehoverRealPointer()));
          this.wasShowing = !0, this.applyFocusRequest(), PP.wokeDevice && this.focusWakePointer(!(null === SP || void 0 === SP || !SP.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, jP.k)().inventoryNavigation || this.pointer || this.engagePointer();
          const GP = performance.now();
          this.handleNavigation(PP, GP), this.handlePanels(PP), this.handlePaging(PP, GP), this.handleScroll(PP), this.handleButtons(PP, GP, SP), this.applyFocusRequest(), this.pointer && this.hoverAtPointer();
          const lP = this.ensureFocus(),
            wP = this.focusContext(SP);
          this.ring.show(lP);
          const gP = "slot" === wP.kind ? wP.idx : null,
            yP = null !== (JP = null === (RP = wP.actionElement) || void 0 === RP ? void 0 : RP.querySelector(".DoCraftItem")) && void 0 !== JP ? JP : wP.actionElement;
          this.pointer ? (this.hover.sync(SP, gP, yP, ((PP, JP) => {
            const RP = JP ? dJ() : 0;
            return {
              clientX: PP.x - RP,
              clientY: PP.y - RP
            }
          })(this.pointer, wP.holding), wP.holding), MP.set({
            x: this.pointer.x,
            y: this.pointer.y,
            visible: !0,
            pressed: PP.isHeld((0, IP.j)("inventoryPrimary"))
          })) : lP && this.focused && this.hover.sync(SP, gP, yP, ((PP, JP) => {
            if (!JP) return {
              clientX: PP.left + PP.width - 10,
              clientY: PP.top + PP.height / 2 - 10
            };
            const RP = dJ();
            return {
              clientX: PP.left + PP.width / 2 - RP,
              clientY: PP.top + PP.height / 2 - RP
            }
          })(lP, wP.holding), wP.holding), this.publishState({
            showing: !0,
            kind: wP.kind,
            holding: wP.holding,
            slotHasItem: wP.slotHasItem,
            pressHints: null !== (AP = null === (fP = wP.press) || void 0 === fP ? void 0 : fP.hints) && void 0 !== AP ? AP : null,
            hasCategories: this.hasCategories,
            hasList: !!this.focusTarget && cJ(this.focusTarget),
            openButtonCloses: PR(),
            steppingSlots: null === this.pointer,
            quickMoveToHotbar: "slot" === wP.kind && !(null === (sP = wP.actionElement) || void 0 === sP || !sP.closest(".CreativeItemSlots")),
            dropStackHold: this.dropLatch.getHold(),
            hotbarPicking: null !== this.hotbarPick
          })
        }
        focusWakePointer(PP) {
          var JP;
          const RP = (0, vP.b)();
          if (!RP) return;
          this.targets.revalidate();
          const AP = this.getTargets().targets;
          this.setFocus(null !== (JP = LJ(RP, AP)) && void 0 !== JP ? JP : PP ? zJ(RP, AP, (PP => {
            let {
              rect: JP
            } = PP;
            const AP = Math.max(JP.left - RP.x, 0, RP.x - (JP.left + JP.width)),
              fP = Math.max(JP.top - RP.y, 0, RP.y - (JP.top + JP.height));
            return Math.hypot(AP, fP) <= Math.min(JP.width, JP.height) / 2
          })) : null, !1), "cursor" === (0, jP.k)().inventoryNavigation && (this.pointer = {
            x: RP.x,
            y: RP.y,
            speedRamp: 0
          })
        }
        rehoverRealPointer() {
          const PP = this.lastRealPointer;
          if (!PP || "keyboardMouse" !== lP.e.get("activeInputDevice")) return;
          const JP = document.elementFromPoint(PP.x, PP.y);
          JP && (0, QP.l)(null, JP, PP)
        }
        endInteraction(PP) {
          this.wasShowing = !1, this.hotbarPick = null, this.releasePress(), this.dropLatch.reset(), this.scroller.reset();
          for (const JP of this.dpadTimers.values()) JP.reset();
          this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(PP), this.ring.hide(), this.releasePointer(), this.publishState(kJ.b)
        }
        getTargets() {
          const PP = this.targets.get();
          return this.hasCategories = PP.hasCategories, PP
        }
        currentTarget() {
          var PP;
          return this.focused && null !== (PP = this.getTargets().byElement.get(this.focused)) && void 0 !== PP ? PP : null
        }
        readFocusRect() {
          const PP = this.focused;
          if (null === PP || void 0 === PP || !PP.isConnected || !PP.closest(nJ)) return null;
          const JP = PP.getBoundingClientRect();
          return JP.width > 0 && JP.height > 0 ? {
            left: JP.left,
            top: JP.top,
            width: JP.width,
            height: JP.height
          } : null
        }
        ensureFocus() {
          const PP = this.readFocusRect();
          if (PP || this.pointer) return PP;
          const {
            targets: JP,
            byElement: RP
          } = this.getTargets();
          let AP = null,
            fP = !1;
          if (this.lastRect) AP = zJ(GJ(this.lastRect), JP);
          else {
            var sP, SP;
            const PP = ((PP, JP) => {
                const RP = document.querySelector(".EntireInventoryWrapper [data-pad-inventory-start]");
                return RP ? RR(PP.filter((PP => RP.contains(PP.element))), JP) : null
              })(JP, (0, VP.g)()),
              GP = JP.find((PP => null !== PP.idx && PP.idx === this.reopenSlotIdx)),
              lP = document.querySelector(UJ);
            fP = null !== PP || void 0 !== GP, AP = null !== (sP = null !== (SP = null !== PP && void 0 !== PP ? PP : GP) && void 0 !== SP ? SP : lP && RP.get(lP)) && void 0 !== sP ? sP : HJ(JP)
          }
          return this.setFocus(AP, fP), this.lastRect
        }
        setFocus(PP) {
          let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          PP && (this.focused = PP.element, this.focusTarget = PP, this.panelMemory.set(PP.panel, PP.element), JP && PP.scrollContainer && ((PP, JP) => {
            const RP = PP.getBoundingClientRect(),
              AP = oP(JP),
              fP = JP.scrollTop;
            return RP.top < AP.top ? JP.scrollTop -= AP.top - RP.top : RP.bottom > AP.bottom && (JP.scrollTop += RP.bottom - AP.bottom), JP.scrollTop !== fP
          })(PP.element, PP.scrollContainer) && this.targets.invalidate(), this.lastRect = this.readFocusRect(), this.followFocusJump())
        }
        followFocusJump() {
          if (this.pointer)
            if ("cursor" === (0, jP.k)().inventoryNavigation) {
              if (this.lastRect) {
                const PP = GJ(this.lastRect);
                this.pointer = {
                  x: PP.x,
                  y: PP.y,
                  speedRamp: 0
                }
              }
            } else this.releasePointer()
        }
        engagePointer() {
          const PP = this.lastRect ? GJ(this.lastRect) : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          };
          this.pointer = {
            x: PP.x,
            y: PP.y,
            speedRamp: 0
          }
        }
        releasePointer() {
          this.pointer = null, MP.hide()
        }
        hoverAtPointer() {
          var PP;
          const JP = LJ(this.pointer, this.getTargets().targets);
          this.focusTarget = JP, (null === JP || void 0 === JP ? void 0 : JP.element) !== this.focused && (this.focused = null !== (PP = null === JP || void 0 === JP ? void 0 : JP.element) && void 0 !== PP ? PP : null, JP && (this.panelMemory.set(JP.panel, JP.element), this.lastRect = this.readFocusRect()))
        }
        moveCursor(PP, JP) {
          const RP = this.focusTarget,
            AP = RP && (0, jP.k)().cursorMagnetism ? GJ(pJ(RP)) : null;
          this.pointer = DP(this.pointer, {
            stick: PP.leftStick,
            moveDeadzone: (0, jP.k)().moveDeadzone,
            dpad: JP,
            dtMs: PP.dtMs,
            cursorSpeedPercent: (0, jP.k)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: {
              overInteractive: !1,
              magnetTarget: AP
            }
          })
        }
        move(PP) {
          this.targets.revalidate();
          const JP = this.currentTarget();
          JP && this.setFocus(yJ(JP, this.getTargets().targets, PP))
        }
        step(PP) {
          const JP = this.pointer;
          if (JP && (this.releasePointer(), !this.focused)) return this.targets.revalidate(), void this.setFocus(((PP, JP, RP) => {
            var AP;
            const fP = {
              key: "",
              rect: {
                left: PP.x,
                top: PP.y,
                width: 0,
                height: 0
              },
              panel: "",
              scrollGroup: null,
              visible: !0,
              clip: null
            };
            return null !== (AP = yJ(fP, JP, RP)) && void 0 !== AP ? AP : zJ(PP, JP)
          })(JP, this.getTargets().targets, PP));
          this.move(PP)
        }
        isNavButton(PP) {
          return !VJ.some((JP => (0, IP.j)(JP) === PP)) && !(PP === (0, IP.j)("inventory") && PR())
        }
        handleNavigation(PP, JP) {
          const RP = (0, jP.k)().inventoryNavigation,
            AP = {
              x: 0,
              y: 0
            };
          let fP = null;
          for (const lP of yP.y) {
            const sP = this.isNavButton(lP) && PP.isHeld(lP);
            sP && (AP.x += tJ[lP].x, AP.y += tJ[lP].y), this.dpadTimers.get(lP).update(sP, JP) && "cursor" !== RP && (fP ??= lP)
          }
          const sP = this.stickGate.update(PP.leftStick, (0, jP.k)().moveDeadzone);
          if (fP && (this.step(fP), this.stickGate.lock()), "slot" !== RP) {
            const JP = ((PP, JP, RP, AP) => "hybrid" !== PP ? "cursor" === PP : !AP && (JP || RP))(RP, null !== this.pointer, sP, null !== fP);
            return JP && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(PP, "cursor" === RP ? AP : {
              x: 0,
              y: 0
            }))
          }
          const SP = (0, yP.i)(PP.leftStick, (0, jP.k)().moveDeadzone),
            GP = this.stickRepeat.update(sP ? (0, yP.$)(SP) : null, JP);
          GP && this.move(GP)
        }
        applyCategoryPlace() {
          const PP = this.placeAfterCategory;
          if (!PP) return;
          this.placeAfterCategory = null, this.targets.invalidate();
          const JP = zJ(GJ(PP.rect), this.getTargets().targets, (JP => JP.scrollGroup === PP.scrollGroup));
          this.setFocus(JP, !1)
        }
        applyFocusRequest() {
          const PP = (0, VP.r)();
          PP && (this.targets.invalidate(), this.setFocus((0, VP.e)(this.getTargets().targets, PP)))
        }
        handlePanels(PP) {
          var JP, RP, AP;
          const fP = PP.wasPressed((0, IP.j)("inventoryPanelPrevious")),
            sP = PP.wasPressed((0, IP.j)("inventoryPanelNext"));
          if (!fP && !sP) return;
          const {
            targets: SP
          } = this.getTargets(), GP = (lP = ((PP, JP) => {
            const RP = [];
            for (const fP of PP) fP.visible && !RP.includes(fP.panel) && RP.push(fP.panel);
            const AP = PP => {
              const AP = JP.indexOf(PP);
              return -1 === AP ? JP.length + RP.indexOf(PP) : AP
            };
            return RP.sort(((PP, JP) => AP(PP) - AP(JP)))
          })(SP, aJ), wP = null !== (JP = null === (RP = this.focusTarget) || void 0 === RP ? void 0 : RP.panel) && void 0 !== JP ? JP : null, gP = sP ? 1 : -1, 0 === lP.length ? null : lP[lJ(null === wP ? -1 : lP.indexOf(wP), lP.length, gP)]);
          var lP, wP, gP;
          if (null === GP) return;
          const jP = this.panelMemory.get(GP),
            vP = SP.filter((PP => PP.panel === GP)),
            yP = null !== (AP = vP.find((PP => PP.element === jP && PP.visible))) && void 0 !== AP ? AP : RR(vP, (0, VP.g)());
          this.setFocus(yP)
        }
        handlePaging(PP, JP) {
          const RP = (0, IP.j)("menuPageUp"),
            AP = (0, IP.j)("menuPageDown"),
            fP = this.pageUpTimer.update(PP.isHeld(RP), JP),
            sP = this.pageDownTimer.update(PP.isHeld(AP), JP);
          if (!fP && !sP) return;
          const SP = sP ? 1 : -1;
          if (!PP.wasPressed(sP ? AP : RP) && this.hasCategories) return;
          if ((PP => {
              const JP = Array.from(document.querySelectorAll(".EntireInventoryWrapper .CreativeCategoryTab"));
              if (0 === JP.length) return !1;
              const RP = JP.findIndex((PP => PP.classList.contains("Selected"))),
                AP = JP[lJ(RP, JP.length, PP)];
              return (0, QP.j)(AP, (0, QP.z)(AP)), !0
            })(SP)) {
            var GP, lP;
            this.targets.invalidate();
            const PP = null !== (GP = null === (lP = this.focusTarget) || void 0 === lP ? void 0 : lP.scrollGroup) && void 0 !== GP ? GP : null,
              JP = this.readFocusRect();
            return void(this.placeAfterCategory = null !== PP && JP && !this.pointer ? {
              rect: JP,
              scrollGroup: PP
            } : null)
          }
          const {
            targets: wP
          } = this.getTargets(), gP = this.currentTarget(), jP = gP && cJ(gP) ? gP : wP.find((PP => cJ(PP) && PP.visible));
          if (!jP) return;
          const vP = ((PP, JP, RP, AP) => {
            if (null === PP.scrollGroup) return null;
            const fP = GJ(PP.rect),
              sP = fP.x,
              SP = fP.y + ("Down" === RP ? AP : -AP);
            let GP = null,
              lP = 1 / 0;
            for (const wP of JP) {
              if (wP.scrollGroup !== PP.scrollGroup || wP.key === PP.key) continue;
              const JP = GJ(wP.rect);
              if ("Down" === RP ? JP.y <= fP.y : JP.y >= fP.y) continue;
              const AP = Math.hypot(JP.x - sP, JP.y - SP);
              AP < lP && (GP = wP, lP = AP)
            }
            return GP
          })(jP, wP, SP > 0 ? "Down" : "Up", jP.scrollContainer.clientHeight);
          this.setFocus(null !== vP && void 0 !== vP ? vP : jP)
        }
        handleScroll(PP) {
          var JP, RP, AP, fP, sP, SP;
          if (!this.scroller.isScrolling(PP.rightStick)) return void this.scroller.reset();
          const {
            targets: GP
          } = this.getTargets(), lP = this.pointer, wP = !lP && this.focusTarget && cJ(this.focusTarget) ? this.focusTarget.scrollContainer : null, IP = lP && (null === (JP = GP.find((PP => PP.clip && xJ(PP.clip, lP)))) || void 0 === JP ? void 0 : JP.scrollContainer), gP = null !== (RP = null !== (AP = null !== (fP = this.scroller.current()) && void 0 !== fP ? fP : IP) && void 0 !== AP ? AP : wP) && void 0 !== RP ? RP : null === (sP = GP.find(cJ)) || void 0 === sP ? void 0 : sP.scrollContainer;
          if (!gP || !this.scroller.step(gP, PP.rightStick, PP.dtMs)) return;
          this.targets.scrolled(gP);
          const jP = lP || (null === (SP = this.focusTarget) || void 0 === SP ? void 0 : SP.scrollContainer) !== gP ? null : this.readFocusRect();
          if (!jP) return;
          const vP = oP(gP),
            yP = GJ(jP);
          if (yP.y < vP.top || yP.y > vP.bottom) {
            const PP = this.focusTarget.scrollGroup,
              JP = zJ(yP, this.getTargets().targets, (JP => JP.scrollGroup === PP));
            this.setFocus(JP, !1)
          }
        }
        focusContext(PP) {
          const {
            kind: JP,
            idx: RP
          } = this.focused ? OJ(this.focused) : {
            kind: null,
            idx: null
          }, AP = this.focused ? WJ(this.focused) : null, fP = AP ? (0, CJ.d)(AP) : null;
          return {
            kind: JP,
            idx: RP,
            actionElement: AP,
            press: fP,
            hasPress: null !== fP,
            hasBack: !(null === fP || void 0 === fP || !fP.back),
            holding: PP.isHolding(),
            slotHasItem: null !== RP && PP.hasItemAt(RP)
          }
        }
        handleButtons(PP, JP, RP) {
          var AP, fP;
          if (!this.activePress || PP.isHeld(this.activePress.button) && (AP = this.activePress.target, fP = this.focused, null !== AP.recipe ? mJ(fP).recipe === AP.recipe : fP === AP.element) || this.releasePress(), this.scrollStickClick.update(PP.rightStick, JP), !this.handleHotbarPick(PP, RP)) {
            for (const [AP, fP] of bJ) {
              const sP = (0, IP.j)(fP);
              if (!PP.wasPressed(sP) || "openButton" === AP && !PR()) continue;
              if ("RS" === sP && !this.scrollStickClick.allowsClick(JP)) continue;
              const SP = this.focusContext(RP),
                GP = tP(AP, SP);
              GP && this.runIntent(GP, SP, sP, RP)
            }
            this.handleDrop(PP, JP, RP)
          }
        }
        handleHotbarPick(PP, JP) {
          const RP = this.hotbarPick;
          if (!RP) return !1;
          const AP = PP.wasPressed((0, IP.j)("inventoryPrimary")) || PP.wasPressed((0, IP.j)("inventoryHotbarSwap"));
          if (!AP && !PP.wasPressed((0, IP.j)("inventoryClose")) && !JP.isHolding()) return !(PP.wasPressed((0, IP.j)("inventory")) && PR());
          const fP = this.focusTarget;
          AP && "hotbar" === (null === fP || void 0 === fP ? void 0 : fP.panel) && null !== fP.idx && fP.idx !== RP.idx && (JP.swapWithHotbar(fP.idx, RP.idx), this.afterAction()), this.hotbarPick = null;
          const sP = RP.element.isConnected ? this.getTargets().byElement.get(RP.element) : void 0;
          return sP && this.setFocus(sP), !0
        }
        startHotbarPick(PP) {
          var JP;
          const {
            targets: RP,
            byElement: AP
          } = this.getTargets(), fP = document.querySelector(UJ), sP = null !== (JP = fP && AP.get(fP)) && void 0 !== JP ? JP : RP.find((PP => "hotbar" === PP.panel));
          sP && this.focused && (this.hotbarPick = {
            idx: PP,
            element: this.focused
          }, this.setFocus(sP))
        }
        focusKey() {
          return this.focused ? RJ(this.focused) : null
        }
        handleDrop(PP, JP, RP) {
          const AP = (0, IP.j)("inventoryDrop");
          if (PP.wasPressed(AP)) {
            const PP = (fP = this.focusContext(RP)).holding ? {
              kind: "held"
            } : "slot" === fP.kind && fP.slotHasItem && null !== fP.idx ? {
              kind: "slot",
              idx: fP.idx
            } : null;
            return void(PP && (this.dropFrom(PP, !1, RP), this.dropLatch.press(PP, this.focusKey(), JP, pP.c[(0, jP.k)().tapHoldTime].dropStackMs), this.afterAction()))
          }
          var fP;
          const sP = this.dropLatch.update(PP.isHeld(AP), this.focusKey(), JP);
          sP && ((PP, JP, RP) => "held" === PP.kind ? JP : !JP && RP(PP.idx))(sP, RP.isHolding(), RP.hasItemAt) && (this.dropFrom(sP, !0, RP), this.afterAction())
        }
        dropFrom(PP, JP, RP) {
          "held" === PP.kind ? RP.dropHeld(JP, this.slotPoint()) : RP.dropSlot(PP.idx, JP)
        }
        slotPoint() {
          return this.pointer ? {
            clientX: this.pointer.x,
            clientY: this.pointer.y
          } : this.lastRect ? (PP => {
            const JP = GJ(PP);
            return {
              clientX: JP.x,
              clientY: JP.y
            }
          })(this.lastRect) : {
            clientX: 0,
            clientY: 0
          }
        }
        runIntent(PP, JP, RP, AP) {
          const fP = JP.idx,
            sP = JP.actionElement;
          switch (sP && JR.has(PP) && (0, xP.y)(sP), PP) {
            case "slotPrimary":
              AP.primary(fP, this.slotPoint());
              break;
            case "slotSecondary":
              AP.secondary(fP, this.slotPoint());
              break;
            case "slotQuickMove":
              AP.quickMove(fP, this.slotPoint());
              break;
            case "hotbarPick":
              this.startHotbarPick(fP);
              break;
            case "pressPrimary":
            case "pressSecondary":
              this.startPress(JP.press, "pressPrimary" === PP ? "primary" : "secondary", RP);
              break;
            case "click":
              (0, QP.j)(sP, (0, QP.z)(sP));
              break;
            case "openKeyboard":
              (0, QP.J)(sP) && (0, QP.H)(sP);
              break;
            case "pressBack":
              JP.press.back();
              break;
            case "cancel":
              AP.cancel();
              break;
            case "close":
              return this.releasePress(), void AP.close()
          }
          this.afterAction()
        }
        startPress(PP, JP, RP) {
          this.releasePress(), PP.press(JP) && (this.activePress = {
            handlers: PP,
            button: RP,
            target: mJ(this.focused)
          })
        }
        releasePress() {
          var PP, JP, RP;
          null === (PP = this.activePress) || void 0 === PP || null === (JP = (RP = PP.handlers).release) || void 0 === JP || JP.call(RP), this.activePress = null
        }
        afterAction() {
          this.targets.invalidate(), this.hover.invalidate()
        }
        publishState(PP) {
          ((PP, JP) => {
            var RP, AP, fP, sP, SP, GP;
            return PP.showing === JP.showing && PP.kind === JP.kind && PP.holding === JP.holding && PP.slotHasItem === JP.slotHasItem && (null === (RP = PP.pressHints) || void 0 === RP ? void 0 : RP.primary) === (null === (AP = JP.pressHints) || void 0 === AP ? void 0 : AP.primary) && (null === (fP = PP.pressHints) || void 0 === fP ? void 0 : fP.secondary) === (null === (sP = JP.pressHints) || void 0 === sP ? void 0 : sP.secondary) && (null === (SP = PP.pressHints) || void 0 === SP ? void 0 : SP.back) === (null === (GP = JP.pressHints) || void 0 === GP ? void 0 : GP.back) && PP.hasCategories === JP.hasCategories && PP.hasList === JP.hasList && PP.openButtonCloses === JP.openButtonCloses && PP.steppingSlots === JP.steppingSlots && PP.hotbarPicking === JP.hotbarPicking && PP.quickMoveToHotbar === JP.quickMoveToHotbar && PP.dropStackHold === JP.dropStackHold
          })(PP, this.state) || (this.state = PP, wP.m.lg(kJ.e, PP))
        }
      },
      sR = ["pointermove", "pointerover", "pointerout", "mouseover", "mouseout"];
    var SR = RP(11032),
      GR = RP(445),
      lR = RP(1993),
      wR = RP(10532);
    const IR = "[data-pad-secondary]",
      gR = PP => PP instanceof HTMLElement && (0, EP.p)(PP) && !(0, EP.u)(PP),
      jR = PP => {
        const JP = PP.querySelector(IR);
        if (JP && gR(JP)) return JP;
        for (const fP of null !== (RP = null === (AP = PP.parentElement) || void 0 === AP ? void 0 : AP.children) && void 0 !== RP ? RP : []) {
          var RP, AP;
          if (fP !== PP && fP.matches(IR) && gR(fP)) return fP
        }
        return null
      },
      vR = (PP, JP, RP, AP) => Math.max(0, Math.max(PP, RP) - Math.min(JP, AP)),
      yR = (PP, JP, RP, AP) => Math.max(0, Math.min(JP, AP) - Math.max(PP, RP)),
      zR = (PP, JP, RP) => {
        const AP = (PP.left + PP.right) / 2,
          fP = (PP.top + PP.bottom) / 2,
          sP = (JP.left + JP.right) / 2,
          SP = (JP.top + JP.bottom) / 2;
        if ("Left" === RP || "Right" === RP) {
          const GP = "Right" === RP ? 1 : -1;
          return {
            forwardGap: "Right" === RP ? JP.left - PP.right : PP.left - JP.right,
            centreForward: (sP - AP) * GP,
            sidewaysGap: vR(PP.top, PP.bottom, JP.top, JP.bottom),
            sidewaysOverlap: yR(PP.top, PP.bottom, JP.top, JP.bottom),
            centreSideways: Math.abs(SP - fP),
            startSideways: Math.abs(JP.top - PP.top),
            fromSidewaysSize: PP.bottom - PP.top,
            toSidewaysSize: JP.bottom - JP.top,
            toLength: JP.right - JP.left
          }
        }
        const GP = "Down" === RP ? 1 : -1;
        return {
          forwardGap: "Down" === RP ? JP.top - PP.bottom : PP.top - JP.bottom,
          centreForward: (SP - fP) * GP,
          sidewaysGap: vR(PP.left, PP.right, JP.left, JP.right),
          sidewaysOverlap: yR(PP.left, PP.right, JP.left, JP.right),
          centreSideways: Math.abs(sP - AP),
          startSideways: Math.abs(JP.left - PP.left),
          fromSidewaysSize: PP.right - PP.left,
          toSidewaysSize: JP.right - JP.left,
          toLength: JP.bottom - JP.top
        }
      },
      pR = PP => PP.centreForward > .5 && PP.forwardGap >= -PP.toLength / 2,
      xR = PP => {
        const JP = PP.sidewaysOverlap > 0 ? 0 : 2 * PP.fromSidewaysSize,
          RP = PP.fromSidewaysSize > 1.5 * PP.toSidewaysSize ? PP.startSideways : PP.centreSideways;
        return Math.max(0, PP.forwardGap) + 3 * PP.sidewaysGap + JP + .1 * RP
      },
      LR = (PP, JP) => yR(PP.top, PP.bottom, JP.top, JP.bottom) > 0 || JP.bottom - JP.top > JP.right - JP.left,
      HR = (PP, JP, RP, AP, fP, sP) => {
        const SP = fP ? nR(PP, JP, RP, fP) : new Set,
          GP = TR(PP, JP, RP, SP);
        return GP < 0 && SP.size > 0 && sP ? ZR(PP, JP, RP, sP) : AP && GP >= 0 ? DR(PP, JP, RP, AP, GP, SP) : GP
      },
      ZR = (PP, JP, RP, AP) => {
        const fP = new Set,
          sP = TR(PP, JP, "Up", fP) >= 0,
          SP = TR(PP, JP, "Down", fP) >= 0,
          GP = new Set;
        return JP.forEach(((JP, RP) => {
          const fP = JP.top + JP.bottom < PP.top + PP.bottom;
          AP[RP] && !(fP ? sP : SP) || GP.add(RP)
        })), TR(PP, JP, RP, GP)
      },
      nR = (PP, JP, RP, AP) => {
        const fP = new Set;
        return "Left" !== RP && "Right" !== RP || JP.forEach(((JP, RP) => {
          AP[RP] && yR(PP.top, PP.bottom, JP.top, JP.bottom) <= 0 && fP.add(RP)
        })), fP
      },
      DR = (PP, JP, RP, AP, fP, sP) => {
        const SP = zR(PP, JP[fP], RP).forwardGap;
        let GP = fP,
          lP = AP[fP],
          wP = 1 / 0;
        return JP.forEach(((JP, IP) => {
          const gP = AP[IP];
          if (sP.has(IP) || gP < lP || gP === lP && GP === fP) return;
          const jP = zR(PP, JP, RP);
          if (!pR(jP) || jP.forwardGap < 0 || jP.forwardGap >= SP) return;
          const vP = xR(jP);
          (gP > lP || vP < wP) && (GP = IP, lP = gP, wP = vP)
        })), GP
      },
      TR = (PP, JP, RP, AP) => {
        let fP = -1,
          sP = 1 / 0;
        if (JP.forEach(((JP, SP) => {
            const GP = ((PP, JP, RP) => {
              const AP = zR(PP, JP, RP);
              if (!pR(AP)) return null;
              const fP = Math.max(0, AP.forwardGap);
              return AP.sidewaysOverlap <= 0 && AP.sidewaysGap > 2 * (fP + 1) ? null : xR(AP)
            })(PP, JP, RP);
            null !== GP && GP < sP && !AP.has(SP) && (sP = GP, fP = SP)
          })), fP < 0) return -1;
        const SP = JP[fP],
          GP = zR(PP, SP, RP).forwardGap;
        let lP = GP,
          wP = fP;
        return JP.forEach(((JP, sP) => {
          if (sP === fP || AP.has(sP) || !((PP, JP, RP) => {
              const AP = "Left" === RP || "Right" === RP,
                fP = AP ? yR(PP.top, PP.bottom, JP.top, JP.bottom) : yR(PP.left, PP.right, JP.left, JP.right),
                sP = AP ? Math.min(PP.bottom - PP.top, JP.bottom - JP.top) : Math.min(PP.right - PP.left, JP.right - JP.left);
              return fP > 0 && fP >= sP / 2
            })(JP, SP, RP)) return;
          const IP = zR(PP, JP, RP);
          pR(IP) && IP.forwardGap + IP.toLength <= GP + 1 && IP.forwardGap < lP && (lP = IP.forwardGap, wP = sP)
        })), wP
      },
      hR = (PP, JP) => {
        let RP = -1,
          AP = 1 / 0;
        return JP.forEach(((JP, fP) => {
          const sP = Math.max(JP.left - PP.x, 0, PP.x - JP.right),
            SP = Math.max(JP.top - PP.y, 0, PP.y - JP.bottom),
            GP = Math.hypot(sP, SP);
          GP < AP && (AP = GP, RP = fP)
        })), RP
      },
      aR = (PP, JP) => {
        const RP = Math.min(PP.bottom - PP.top, JP.bottom - JP.top) / 2;
        return Math.abs(PP.top - JP.top) > RP ? PP.top - JP.top : PP.left - JP.left
      },
      YR = PP => {
        let JP = -1;
        for (let RP = 0; RP < PP.length; RP++)(JP < 0 || aR(PP[RP], PP[JP]) < 0) && (JP = RP);
        return JP
      };
    var iR = RP(2080),
      WR = RP(11037),
      mR = RP(11046);
    const OR = PP => {
        if ("death" !== PP || "inGame" !== lP.e.get("gameState") || "off" === (0, jP.k)().quickChat || null === (0, iR.b)()) return !1;
        const JP = (0, IP.j)("chat");
        return JP !== (0, IP.j)("menuConfirm") && JP !== (0, IP.j)("menuBack")
      },
      rR = new WR.b;
    var XR = RP(5809),
      oR = RP(11053),
      NR = RP(11056);
    const cR = PP => {
        let JP = null;
        for (const RP of PP.querySelectorAll("[data-pad-tabs]"))(0, EP.p)(RP) && (!JP || Number(RP.dataset.padTabs) < Number(JP.dataset.padTabs)) && (JP = RP);
        return JP
      },
      FR = (PP, JP, RP, AP) => {
        PP.focusWhenFound((() => {
          const fP = PP.pickInitial(JP);
          if (fP && !RP.has(fP) && (null === AP || void 0 === AP || !AP.contains(fP))) return fP;
          const sP = ((PP, JP) => {
              const RP = JP => PP.getEnabledCandidates(JP).filter((PP => !PP.closest("[data-pad-tabs]")));
              for (const AP of (0, EP.i)(JP)) {
                const PP = RP(AP);
                if (PP.length > 0) return PP
              }
              return RP(JP)
            })(PP, JP).filter((PP => !RP.has(PP))),
            SP = YR(sP.map((PP => PP.getBoundingClientRect())));
          return SP >= 0 ? sP[SP] : null
        }), 3e3)
      },
      kR = (PP, JP, RP, AP) => {
        var fP;
        const sP = ((PP, JP) => {
          if (0 === PP.length) return null;
          const RP = PP.findIndex((PP => "true" === PP.dataset.padSelected));
          return RP < 0 ? JP > 0 ? PP[0] : PP[PP.length - 1] : PP[(RP + JP + PP.length) % PP.length]
        })([...RP.querySelectorAll("[data-pad-tab]")].filter((PP => (0, EP.p)(PP) && !(0, EP.u)(PP))), AP);
        if (!sP) return;
        const SP = null !== (fP = null === PP || void 0 === PP ? void 0 : PP.getFocused()) && void 0 !== fP ? fP : null,
          GP = !(null === SP || void 0 === SP || !SP.isConnected) && RP.contains(SP),
          lP = PP && !GP ? new Set(PP.getEnabledCandidates(JP)) : null;
        (0, QP.c)(sP), PP && (lP ? FR(PP, JP, lP, RP) : PP.setFocus(sP, {
          byUser: !0
        }))
      },
      qR = PP => {
        var JP;
        const RP = oP(null !== (JP = iP(PP, "x")) && void 0 !== JP ? JP : PP),
          AP = (0, EP.e)(PP).filter((PP => !(0, EP.u)(PP))),
          fP = AP.filter((PP => NP(PP.getBoundingClientRect(), RP)));
        return (fP.length > 0 ? fP : AP).sort(((PP, JP) => aR(PP.getBoundingClientRect(), JP.getBoundingClientRect())))
      },
      eR = (PP, JP, RP) => {
        const AP = [...JP.querySelectorAll("[data-pad-row]")].filter(EP.p),
          fP = PP.getFocused(),
          sP = fP ? AP.findIndex((PP => PP.contains(fP))) : -1;
        let SP = 0,
          GP = RP > 0 ? 0 : AP.length - 1;
        if (sP >= 0 && fP) SP = Math.max(0, qR(AP[sP]).indexOf(fP)), GP = sP + RP;
        else if (fP) {
          const PP = fP.getBoundingClientRect(),
            JP = AP.map((JP => {
              const AP = JP.getBoundingClientRect();
              return RP > 0 ? AP.top >= PP.top : AP.bottom <= PP.bottom
            }));
          GP = RP > 0 ? JP.indexOf(!0) : JP.lastIndexOf(!0)
        }
        for (let lP = GP; lP >= 0 && lP < AP.length; lP += RP) {
          const JP = qR(AP[lP]);
          if (JP.length > 0) return void PP.setFocus(JP[Math.min(SP, JP.length - 1)], {
            byUser: !0
          })
        }
      },
      dR = (PP, JP, RP) => {
        var AP, fP;
        const sP = null !== (AP = null === PP || void 0 === PP ? void 0 : PP.getFocused()) && void 0 !== AP ? AP : null,
          SP = null !== sP && void 0 !== sP && sP.closest("[data-pad-row]") ? "x" : "y",
          GP = null !== (fP = sP ? iP(sP, SP, JP) : null) && void 0 !== fP ? fP : mP(JP, SP);
        if (!GP) return;
        const lP = sP ? (0, QP.z)(sP) : null;
        if (XP(GP, SP, RP * ("y" === SP ? GP.clientHeight : GP.clientWidth) * .85), !PP || !lP) return;
        const wP = oP(GP),
          IP = PP.getEnabledCandidates(JP).filter((PP => GP.contains(PP) && NP(PP.getBoundingClientRect(), wP))),
          gP = hR(lP, IP.map((PP => PP.getBoundingClientRect())));
        gP >= 0 && PP.setFocus(IP[gP], {
          scroll: !1,
          byUser: !0
        })
      };
    let KR = null;
    const BR = (PP, JP) => {
        var RP, AP;
        const fP = JP.querySelector("[data-pad-friends-column]"),
          sP = PP.getFocused();
        if (!fP || !sP || !fP.contains(sP)) return !1;
        const SP = PP.getEnabledCandidates(JP).filter((PP => !fP.contains(PP))),
          GP = hR((0, QP.z)(sP), SP.map((PP => PP.getBoundingClientRect()))),
          lP = null === (RP = KR) || void 0 === RP ? void 0 : RP.deref();
        return PP.setFocus(null !== lP && void 0 !== lP && lP.isConnected ? lP : null !== (AP = SP[GP]) && void 0 !== AP ? AP : null, {
          byUser: !0
        }), !0
      },
      QR = PP => {
        const JP = (0, IP.j)(PP);
        return (0, yP.D)(JP) || wR.u.some((PP => (0, IP.j)(PP) === JP)) ? null : JP
      },
      CR = (PP, JP) => {
        const RP = QR(JP);
        return null !== RP && PP.wasPressed(RP)
      },
      MR = function(PP, JP, RP) {
        let AP = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const fP = (PP => {
            var JP, RP;
            return null !== (JP = null === (RP = cR(PP)) || void 0 === RP ? void 0 : RP.querySelector("[data-pad-tab][data-pad-selected='true']")) && void 0 !== JP ? JP : null
          })(JP),
          sP = PP && fP ? new Set(PP.getEnabledCandidates(JP)) : null;
        (0, SR.b)(), RP === GR.r.SETTINGS && (0, lR.k)(lP.e.get("openEverythingMenuName")) ? lP.e.set({
          openEverythingMenuName: RP
        }) : (0, lR.E)((0, NR.c)("padMenuShortcut"), RP, AP), PP && sP && fP && FR(PP, JP, sP, fP.closest("[data-pad-tabs]"))
      },
      UR = PP => null !== PP.closest(".Dropdown-root") || null !== PP.querySelector(".Dropdown-root.is-open"),
      tR = PP => null !== (0, oR.d)() && "popup" !== PP.layer.kind && !cR(PP.root) && !UR(PP.root),
      bR = (0, zP.c)(yP.U),
      VR = (0, zP.c)(yP.U),
      ER = (PP, JP, RP) => {
        if (((PP, JP) => {
            const RP = (0, IP.j)("chat");
            return OR(JP) && PP.isHeld(RP) ? "hold" === rR.update(PP.wasPressed(RP), PP.isHeld(RP), performance.now(), pP.c[(0, jP.k)().tapHoldTime].wheelMs) && (gP.d.consumeButton(RP), wP.m.lg(mR.q), !0) : (rR.release(), !1)
          })(JP, RP.layer.kind)) return !0;
        const AP = RP.root;
        for (const [SP, GP] of [
            ["menuTabPrevious", -1],
            ["menuTabNext", 1]
          ])
          if (JP.wasPressed((0, IP.j)(SP))) {
            const JP = UR(AP) ? null : cR(AP);
            if (JP) kR(PP, AP, JP, GP);
            else if (tR(RP)) {
              var fP;
              const JP = PP ? new Set(PP.getEnabledCandidates(AP)) : null;
              null !== (fP = (0, oR.d)()) && void 0 !== fP && fP(GP) && PP && JP && FR(PP, AP, JP, null)
            } else PP && eR(PP, AP, GP);
            return !0
          } for (const [SP, GP, lP] of [
            ["menuPageUp", -1, bR],
            ["menuPageDown", 1, VR]
          ]) {
          const RP = (0, IP.j)(SP);
          if (JP.wasPressed(RP) && lP.reset(), lP.update(JP.isHeld(RP), performance.now())) return dR(PP, AP, GP), !0
        }
        const sP = "popup" === RP.layer.kind;
        return CR(JP, "pause") ? (sP || (0, lR.p)() && "menu" !== RP.layer.kind || MR(PP, AP, (0, lR.p)() ? GR.r.SETTINGS : (0, XR.c)()), !0) : !!CR(JP, "leaderboard") && ("home" === RP.layer.kind ? (PP => {
          const JP = [...PP.querySelectorAll("[data-pad-notifications]")].find(EP.p);
          JP && (0, QP.c)(JP)
        })(AP) : sP || MR(PP, AP, GR.r.LOBBY_LEADERBOARD, "inGame" === lP.e.get("gameState")), !0)
      },
      uR = (PP, JP, RP) => {
        if (ER(PP, JP, RP)) return !0;
        const AP = "home" === RP.layer.kind;
        if (JP.wasPressed((0, IP.j)("menuSecondary"))) {
          const JP = PP.getFocused(),
            fP = JP ? jR(JP) : null;
          if (fP) return (0, QP.c)(fP), !0;
          if (AP) {
            const JP = RP.root.querySelector("[data-pad-search] input");
            return JP && (0, EP.q)(JP, RP.root) ? (PP.setFocus(JP, {
              byUser: !0
            }), (0, QP.c)(JP)) : lP.e.set({
              searchOpen: !0
            }), !0
          }
        }
        return !(!AP || !CR(JP, "inventory")) && (((PP, JP) => {
          var RP, AP;
          const fP = JP.querySelector("[data-pad-friends-column]");
          if (!fP || !(0, EP.p)(fP)) return void(0, lR.E)((0, NR.c)("padMenuShortcut"), GR.r.SOCIAL);
          if (BR(PP, JP)) return;
          const sP = null !== (RP = null === (AP = fP.querySelector("[data-pad-friends-start]")) || void 0 === AP ? void 0 : AP.getBoundingClientRect().top) && void 0 !== RP ? RP : -1 / 0,
            SP = PP.getEnabledCandidates(fP),
            GP = SP.filter((PP => PP.getBoundingClientRect().top >= sP)),
            lP = GP.length > 0 ? GP : SP,
            wP = YR(lP.map((PP => PP.getBoundingClientRect())));
          PP.setFocus(wP >= 0 ? lP[wP] : null, {
            byUser: !0
          })
        })(PP, RP.root), !0)
      },
      PA = PP => {
        var JP, RP, AP;
        const fP = (0, QP.A)(PP);
        if (null !== fP) return fP;
        const sP = (null !== (JP = null !== (RP = null !== (AP = PP.getAttribute("aria-label")) && void 0 !== AP ? AP : PP.getAttribute("title")) && void 0 !== RP ? RP : PP.textContent) && void 0 !== JP ? JP : "").replace(/\s+/g, " ").trim();
        return sP ? `${PP.tagName}:${sP.slice(0,100)}` : null
      };
    class JA {
      constructor() {
        this.remembered = new Map, this.history = []
      }
      enter(PP) {
        const JP = this.history.indexOf(PP);
        if (JP >= 0) {
          for (const PP of this.history.splice(JP + 1)) this.remembered.delete(PP);
          return !0
        }
        return this.remembered.delete(PP), this.history.push(PP), this.history.length > 32 && this.forget(this.history[0]), !1
      }
      forget(PP) {
        this.remembered.delete(PP);
        const JP = this.history.indexOf(PP);
        JP >= 0 && this.history.splice(JP, 1)
      }
      remember(PP, JP, RP, AP) {
        const fP = PA(JP),
          sP = (0, QP.A)(JP),
          SP = null !== sP && ((PP, JP) => {
            let RP = 0;
            for (const AP of PP.querySelectorAll("[data-pad-key], [href]"))
              if ((AP.getAttribute("data-pad-key") === JP || AP.getAttribute("href") === JP) && (RP++, RP > 1)) return !0;
            return !1
          })(RP, sP) ? Math.max(0, this.twins(AP(), sP).indexOf(JP)) : 0;
        this.remembered.set(PP, {
          element: new WeakRef(JP),
          identity: fP,
          ordinal: SP
        })
      }
      has(PP) {
        return this.remembered.has(PP)
      }
      recall(PP, JP) {
        var RP, AP;
        const fP = this.remembered.get(PP);
        if (!fP) return null;
        const sP = fP.element.deref();
        if (sP && JP.includes(sP)) return sP;
        if (null === fP.identity) return null;
        const SP = this.twins(JP, fP.identity);
        return null !== (RP = null !== (AP = SP[fP.ordinal]) && void 0 !== AP ? AP : SP[0]) && void 0 !== RP ? RP : null
      }
      twins(PP, JP) {
        return PP.filter((PP => PA(PP) === JP))
      }
    }
    var RA = RP(1521);
    const AA = PP => {
        const JP = [];
        let RP = PP;
        for (; RP && RP !== document.body;) {
          const PP = getComputedStyle(RP).zIndex;
          "auto" !== PP && JP.push(Number(PP) || 0), RP = RP.parentElement
        }
        return JP.reverse()
      },
      fA = (PP, JP) => {
        const RP = ((PP, JP) => {
          const RP = Math.max(PP.length, JP.length);
          for (let sP = 0; sP < RP; sP++) {
            var AP, fP;
            const RP = (null !== (AP = PP[sP]) && void 0 !== AP ? AP : 0) - (null !== (fP = JP[sP]) && void 0 !== fP ? fP : 0);
            if (0 !== RP) return RP
          }
          return 0
        })(AA(PP), AA(JP));
        if (0 !== RP) return RP > 0;
        if (PP.contains(JP)) return !1;
        if (JP.contains(PP)) return !0;
        const AP = PP.compareDocumentPosition(JP);
        return !!(AP & Node.DOCUMENT_POSITION_PRECEDING) || !(AP & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      sA = (PP, JP) => {
        var RP;
        return null !== (RP = fA(PP.root, JP.root)) && void 0 !== RP ? RP : PP.order > JP.order
      },
      SA = (PP, JP) => JP.some((JP => !JP.contains(PP) && !PP.contains(JP) && !0 === fA(JP, PP)));
    let GA = null,
      lA = null,
      wA = -1;
    const IA = () => {
        var PP;
        const JP = null === (PP = document.timeline) || void 0 === PP ? void 0 : PP.currentTime,
          RP = "number" === typeof JP ? JP : null;
        if (null !== RP && RP === lA && wA === (0, RA.c)()) return GA;
        let AP = null;
        const fP = [],
          sP = [...document.querySelectorAll("[data-pad-covers]")].filter(EP.p);
        for (const SP of (0, RA.e)()) {
          const PP = SP.getRoot(),
            JP = !!PP && (0, EP.p)(PP) && !SA(PP, sP);
          if (SP.shown && !JP && fP.push(SP), SP.shown = JP, !PP || !JP) continue;
          const RP = {
            layer: SP,
            root: PP,
            order: SP.order
          };
          AP && !sA(RP, AP) || (AP = RP)
        }
        GA = AP, lA = RP, wA = (0, RA.c)();
        for (const SP of fP)(0, RA.i)(SP);
        return GA
      },
      gA = () => {
        const PP = IA();
        return !(null === PP || void 0 === PP || !PP.layer.close) && (PP.layer.close(), lA = null, !0)
      },
      jA = () => {
        var PP, JP;
        return null !== (PP = null === (JP = IA()) || void 0 === JP ? void 0 : JP.root) && void 0 !== PP ? PP : null
      },
      vA = PP => PP ? {
        ...PP,
        root: jA()
      } : null;
    let yA = null,
      zA = null,
      pA = (0, jP.k)().menuNavigation,
      xA = null;
    const LA = new nP;
    let HA = null;
    wP.m.subscribe(jP.h, (() => {
      const PP = (0, jP.k)().menuNavigation;
      PP !== pA && (pA = PP, yA = null, zA = null)
    }));
    const ZA = () => {
        var PP;
        return null !== (PP = yA) && void 0 !== PP ? PP : (0, jP.k)().menuNavigation
      },
      nA = PP => {
        if (aA()) {
          if (xA = vA(PP), "hybrid" === ZA()) return LA.lock(), void(zA = zA ? null : jA());
          yA = "focus" === ZA() ? "cursor" : "focus"
        }
      },
      DA = () => {
        const PP = xA;
        return xA = null, PP
      };
    let TA = {
      root: null,
      firstSeenMs: -1 / 0,
      atMs: -1 / 0,
      has: !1
    };
    const hA = function(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const RP = TA.root === PP,
          AP = RP ? TA.firstSeenMs : JP,
          fP = TA.has || JP - AP > 1e3;
        return (!RP || !fP || JP - TA.atMs > 250) && (TA = {
          root: PP,
          firstSeenMs: AP,
          atMs: JP,
          has: (0, EP.k)(PP)
        }), TA.has
      },
      aA = () => {
        const PP = jA();
        return null !== PP && hA(PP)
      },
      YA = () => {
        const PP = IA();
        return zA && (null === PP || void 0 === PP ? void 0 : PP.root) !== zA && (zA = null), (PP => {
          let {
            mode: JP,
            hasLayer: RP,
            hasCandidates: AP,
            hybridCursorEngaged: fP
          } = PP;
          return RP ? "cursor" !== JP && AP() ? "hybrid" === JP && fP ? "cursor" : "focus" : "cursor" : null
        })({
          mode: ZA(),
          hasLayer: null !== PP,
          hasCandidates: () => null !== PP && hA(PP.root),
          hybridCursorEngaged: null !== zA
        })
      },
      iA = () => "hybrid" === ZA() && aA(),
      WA = "pad-focused";
    var mA = RP(6186),
      OA = RP(7105);
    const rA = "[data-pad-destructive]",
      XA = `${rA}, [data-pad-back]`,
      oA = PP => ({
        rect: PP.getBoundingClientRect(),
        destructive: PP.matches(rA),
        closes: null !== PP.closest("[data-pad-close-button]"),
        unavailable: PP.matches("[data-pad-unavailable]")
      }),
      NA = PP => {
        let {
          destructive: JP,
          closes: RP,
          unavailable: AP
        } = PP;
        return JP ? RP ? 2 : 3 : AP ? 1 : 0
      },
      cA = PP => {
        let JP = -1;
        for (let RP = 0; RP < PP.length; RP++) {
          if (JP < 0) {
            JP = RP;
            continue
          }
          const AP = PP[RP],
            fP = PP[JP];
          NA(AP) === NA(fP) ? aR(AP.rect, fP.rect) < 0 && (JP = RP) : NA(AP) < NA(fP) && (JP = RP)
        }
        return JP
      },
      FA = "[data-pad-tabs]",
      kA = "[data-pad-tab]",
      qA = (PP, JP) => {
        const RP = PP.querySelector(`${kA}[data-pad-selected='true']`);
        return RP && JP.includes(RP) ? RP : null
      },
      eA = (PP, JP) => {
        let RP = JP;
        for (let AP = JP.parentElement; AP && !AP.contains(PP); AP = AP.parentElement) RP = AP;
        return RP
      };
    class dA {
      constructor() {
        this.contentReturn = null
      }
      redirect(PP, JP, RP, AP) {
        var fP, sP;
        const SP = PP.closest(FA),
          GP = JP.closest(FA);
        var lP;
        if (GP && GP !== SP) return SP || (this.contentReturn = new WeakRef(PP)), null !== (lP = qA(GP, RP)) && void 0 !== lP ? lP : JP;
        if (!SP || GP) return JP;
        const wP = eA(PP, JP),
          IP = null === (fP = this.contentReturn) || void 0 === fP ? void 0 : fP.deref();
        return IP && wP.contains(IP) && RP.includes(IP) ? IP : null !== (sP = this.pickRegionStart(wP, iP(JP, "y", AP), RP)) && void 0 !== sP ? sP : JP
      }
      findTabContent(PP, JP, RP) {
        const AP = PP.closest(FA);
        if (!AP || !PP.matches(kA) || AP.contains(JP)) return null;
        const fP = JP.closest(FA);
        if (fP && Number(fP.dataset.padTabs) <= Number(AP.dataset.padTabs)) return null;
        const sP = eA(PP, JP);
        return RP.some((PP => sP.contains(PP) && !PP.closest(XA))) || !JP.closest(XA) ? sP : null
      }
      pickContentStart(PP, JP, RP) {
        return this.contentReturn = null, this.pickRegionStart(PP, iP(PP, "y", RP), JP)
      }
      pickReplacedContentStart(PP, JP, RP, AP) {
        if (!JP.contains(PP)) return null;
        const fP = eA(JP, PP),
          sP = RP.filter((PP => JP.contains(PP) && !fP.contains(PP) && !PP.closest(XA)));
        return 0 === sP.length ? null : (this.contentReturn = null, this.pickRegionStart(JP, iP(sP[0], "y", AP), sP))
      }
      backToStrip(PP, JP, RP) {
        if (PP.closest(FA)) return null;
        const AP = cR(RP);
        for (const fP of RP.querySelectorAll(FA)) {
          if (Number(fP.dataset.padTabs) <= 1 || fP === AP) continue;
          const sP = qA(fP, JP),
            SP = sP ? eA(PP, fP).parentElement : null;
          if (sP && SP && SP !== RP && RP.contains(SP)) return this.contentReturn = new WeakRef(PP), sP
        }
        return null
      }
      pickRegionStart(PP, JP, RP) {
        const AP = oP(JP),
          fP = PP => {
            const JP = RP.filter((JP => PP.contains(JP) && !JP.closest(FA) && NP(JP.getBoundingClientRect(), AP))),
              fP = cA(JP.map(oA));
            return fP >= 0 ? JP[fP] : null
          };
        for (const sP of (0, EP.i)(PP)) {
          const PP = fP(sP);
          if (PP) return PP
        }
        for (const sP of PP.querySelectorAll(FA)) {
          const PP = qA(sP, RP);
          if (PP) return PP
        }
        return fP(PP)
      }
    }
    const KA = "[data-pad-default-focus], .Dropdown-option.is-selected",
      BA = ".Dropdown-root.is-open > .Dropdown-menu",
      QA = "[data-pad-no-step-in]",
      CA = "[data-pad-tabs]",
      MA = "[data-pad-press-area]",
      UA = PP => {
        let JP = PP;
        for (let RP = 0; JP && RP <= 4; RP++, JP = JP.parentElement) {
          const RP = JP.querySelector(".CircleInfo");
          if (RP) return JP === PP || JP.querySelectorAll(EP.c).length <= 1 ? RP : null;
          if (JP !== PP && JP.querySelectorAll(EP.c).length > 1) return null
        }
        return null
      },
      tA = (PP, JP, RP) => {
        (0, QP.l)(PP, JP, RP);
        const AP = null !== PP && void 0 !== PP && PP.isConnected ? UA(PP) : null,
          fP = UA(JP);
        AP !== fP && (0, QP.l)(AP, fP, fP ? (0, QP.z)(fP) : RP, {
          leaveBelow: PP,
          enterBelow: JP
        })
      },
      bA = PP => PP.getBoundingClientRect(),
      VA = (PP, JP, RP) => {
        const AP = new Set(RP);
        for (let fP = PP; fP; fP = fP === JP ? null : fP.parentElement)
          if (AP.has(fP)) return fP;
        return null
      },
      EA = (PP, JP) => !PP.root || PP.root === JP || JP.matches(BA) && PP.root.contains(JP);
    const uA = new class {
      constructor() {
        this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new JA, this.tabStripNav = new dA, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepeatKey = null, this.confirmRepeated = !1, this.confirmRepeat = (0, zP.c)(yP.q), this.dpadRepeats = new Map(yP.y.map((PP => [PP, (0, zP.c)(yP.C)]))), this.stickRepeat = new yP.d((0, zP.c)(yP._)), this.lastRefocusCheckMs = -1 / 0, this.enteredLayerAtMs = 0, this.lastFocusedCentre = null, this.lastActivatedKey = null, this.lastActivated = null, this.lastActivatedAtMs = -1 / 0, this.pendingFocus = null, this.tabOpenWait = null, this.retryMove = null, this.scrollRemainder = {
          x: 0,
          y: 0
        }, this.wasActive = !1, this.layerKind = null, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.listeners = new Set, this.dropdownLayers = new WeakMap, this.dropdownLayerCounter = 0
      }
      install() {
        const PP = gP.d.register({
            name: "focus",
            isActive: () => (0, vP.j)() && "focus" === YA(),
            onFrame: PP => {
              this.onFrame(PP)
            },
            onDeactivate: () => {
              this.deactivate()
            },
            wakePressActs: PP => (0, gP.h)(PP) || PP === (0, IP.j)("menuConfirm") && (0, QP.E)((0, vP.b)())
          }),
          JP = (0, RA.j)((PP => {
            const JP = (0, RA.p)(PP);
            null === PP.memoryKey && this.memory.forget(JP), JP === this.layerKey && (this.layerKey = null)
          }));
        let RP = -1 / 0;
        const AP = SP.g.onFrame((PP => {
            (0, vP.j)() || PP.timestampMs - RP < 100 || (RP = PP.timestampMs, IA())
          })),
          fP = PP => {
            PP.isTrusted && PP.target instanceof Element && SP.g.getActivePad() && this.noteChosenStop(PP.target)
          };
        return document.addEventListener("click", fP, !0), () => {
          PP(), JP(), AP(), document.removeEventListener("click", fP, !0), this.deactivate()
        }
      }
      noteChosenStop(PP) {
        var JP, RP;
        const AP = IA();
        if (!AP || !AP.root.contains(PP)) return;
        const fP = null !== (JP = null === (RP = PP.closest(".Dropdown-root")) || void 0 === RP ? void 0 : RP.querySelector(".Dropdown-control")) && void 0 !== JP ? JP : PP,
          sP = VA(fP, AP.root, this.getEnabledCandidates(AP.root));
        if (!sP) return;
        const SP = (0, RA.p)(AP.layer);
        SP === this.layerKey && AP.root === this.layerRoot || this.beginLayer(AP, SP), this.wasActive ? this.setFocus(sP, {
          scroll: !1,
          byUser: !0
        }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = sP, this.lastFocusedCentre = (0, QP.z)(sP), this.rememberFocus(sP), this.notify())
      }
      getFocused() {
        return this.focused
      }
      isActive() {
        return this.wasActive
      }
      onChange(PP) {
        return this.listeners.add(PP), () => {
          this.listeners.delete(PP)
        }
      }
      notify() {
        for (const PP of this.listeners) PP()
      }
      deactivate() {
        var PP;
        if (this.wasActive) {
          this.wasActive = !1, this.layerKind = null, this.confirmPressedOn = null, this.retryMove = null, this.pendingFocus = null;
          for (const PP of this.dpadRepeats.values()) PP.reset();
          this.stickRepeat.reset(), null !== (PP = this.focused) && void 0 !== PP && PP.isConnected && tA(this.focused, null, (0, QP.z)(this.focused)), this.notify()
        }
      }
      setFocus(PP) {
        var JP;
        let {
          scroll: RP = !0,
          byUser: AP = !1
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (AP && (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1), PP === this.focused) return;
        const fP = null !== (JP = this.focused) && void 0 !== JP && JP.isConnected ? this.focused : null;
        if (this.focused = PP, PP) {
          RP && (PP.classList.add(WA), PP.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: "instant"
          })), AP && ((PP, JP) => {
            const RP = JP.closest("[data-pad-friends-column]");
            RP && PP && !RP.contains(PP) && (KR = new WeakRef(PP))
          })(fP, PP);
          const JP = (0, QP.z)(PP);
          this.lastFocusedCentre = JP, this.movedInLayer && this.rememberFocus(PP), tA(fP, PP, JP), "false" === PP.getAttribute("aria-pressed") && PP.closest("[data-pad-select-on-focus]") && (0, QP.c)(PP)
        } else fP && tA(fP, null, (0, QP.z)(fP));
        this.notify()
      }
      rememberFocus(PP) {
        const JP = this.layerRoot;
        this.layerKey && JP && this.memory.remember(this.layerKey, PP, JP, (() => this.getEnabledCandidates(JP)))
      }
      noteCursorActivation(PP) {
        const JP = IA();
        if (!JP || !JP.root.contains(PP)) return;
        const RP = this.getEnabledCandidates(JP.root),
          AP = new Set(RP);
        let fP = PP;
        for (; fP && !AP.has(fP);) fP = fP === JP.root ? null : fP.parentElement;
        if (!(fP instanceof HTMLElement)) return;
        const sP = (0, RA.p)(JP.layer);
        this.memory.enter(sP), this.memory.remember(sP, fP, JP.root, (() => RP))
      }
      notePageEnteredByCursor(PP) {
        return this.memory.enter(PP)
      }
      recallStop(PP, JP) {
        return this.findRemembered(PP, JP)
      }
      focusWhenFound(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500,
          RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.pendingFocus = {
          find: PP,
          untilMs: performance.now() + JP,
          holdWhile: RP
        }
      }
      getEnabledCandidates(PP) {
        return (0, EP.e)(PP).filter((PP => !(0, EP.u)(PP)))
      }
      onFrame(PP) {
        var JP;
        const RP = IA();
        if (!RP) return;
        const AP = null !== (JP = this.findOpenDropdown(RP)) && void 0 !== JP ? JP : RP,
          fP = performance.now(),
          sP = (0, RA.p)(AP.layer);
        if (sP !== this.layerKey || AP.root !== this.layerRoot) {
          const JP = this.focused;
          if (null !== this.layerKey && AP.root === this.layerRoot && JP && (0, EP.q)(JP, AP.root)) this.continueLayer(sP, JP), this.wasActive || this.resume(AP.root, fP);
          else {
            const JP = !this.wasActive && !PP.wokeDevice,
              SP = "death" === this.layerKind || JP,
              GP = this.enterLayer(AP, sP);
            "popup" !== AP.layer.kind || AP !== RP || GP ? "menu" === AP.layer.kind && SP && "inGame" === lP.e.get("gameState") && !(0, SR.f)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = fP + mA.c) : (this.pressGuardExtends = JP, this.pressGuardUntilMs = fP + (JP ? mA.c : SP ? 500 : 250))
          }
        } else this.wasActive || this.resume(AP.root, fP);
        if (this.layerKind = AP.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), PP.wokeDevice && this.focusPointedStop(AP.root), this.validateFocus(AP, fP), fP < this.pressGuardUntilMs && this.pressGuardExtends && (PP.wasPressed((0, IP.j)("menuConfirm")) || PP.wasPressed((0, IP.j)("menuBack"))) && (this.pressGuardUntilMs = fP + mA.c), fP >= this.pressGuardUntilMs && this.handleButtons(PP, AP)) return;
        const SP = "hybrid" === ZA();
        if (SP && (PP => {
            const JP = jA();
            return JP !== HA && (HA = JP, LA.lock()), LA.update(PP, (0, jP.k)().moveDeadzone)
          })(PP.leftStick)) return GP = this.getHandoff(), xA = vA(GP), zA = jA(), void gP.d.handOffHeldInput();
        var GP;
        this.handleDirections(PP, AP, fP, !SP), this.handleScroll(PP, AP)
      }
      findOpenDropdown(PP) {
        const JP = PP.root.querySelector(BA);
        if (!JP || !(0, EP.p)(JP)) return null;
        let RP = this.dropdownLayers.get(JP);
        return RP || (this.dropdownLayerCounter++, RP = {
          id: `dropdown-${this.dropdownLayerCounter}`,
          kind: PP.layer.kind,
          getRoot: () => JP,
          close: () => {
            (0, QP.h)(JP)
          },
          memoryKey: null
        }, this.dropdownLayers.set(JP, RP)), {
          layer: RP,
          root: JP,
          order: PP.order
        }
      }
      focusPointedStop(PP) {
        const JP = (0, vP.b)(),
          RP = JP ? document.elementFromPoint(JP.x, JP.y) : null;
        if (!RP || !PP.contains(RP)) return;
        const AP = VA(RP, PP, this.getEnabledCandidates(PP));
        AP && this.setFocus(AP, {
          scroll: !1,
          byUser: !0
        })
      }
      enterLayer(PP, JP) {
        const RP = this.beginLayer(PP, JP),
          AP = DA();
        return AP && EA(AP, PP.root) ? (this.takeOver(PP.root, AP, this.enteredLayerAtMs), RP) : (this.restoreLayerFocus(PP.root, RP), RP)
      }
      beginLayer(PP, JP) {
        return this.layerKey = JP, this.layerRoot = PP.root, this.lastActivatedKey = null, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoreOnFocusLoss = !1, this.retryMove = null, this.pendingFocus = null, this.confirmPressedOn = null, this.lastRefocusCheckMs = -1 / 0, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.enteredLayerAtMs = performance.now(), this.lastFocusedCentre = null, this.memory.enter(JP)
      }
      restoreLayerFocus(PP, JP) {
        const RP = JP && this.layerKey ? this.findRemembered(PP, this.layerKey) : null;
        this.restoredFromMemory = null !== RP, this.setFocus(null !== RP && void 0 !== RP ? RP : this.pickInitial(PP, {
          waitForContent: !0
        }))
      }
      continueLayer(PP, JP) {
        this.layerKey = PP;
        const RP = this.memory.enter(PP);
        this.restoreOnFocusLoss = RP, this.movedInLayer && !RP && this.rememberFocus(JP)
      }
      resume(PP, JP) {
        var RP;
        const AP = DA();
        AP && EA(AP, PP) ? this.takeOver(PP, AP, JP) : null !== (RP = this.focused) && void 0 !== RP && RP.isConnected && tA(null, this.focused, (0, QP.z)(this.focused))
      }
      pickPreferred(PP) {
        var JP;
        return null !== (JP = this.layerKey ? this.findRemembered(PP, this.layerKey) : null) && void 0 !== JP ? JP : this.pickInitial(PP, {
          waitForContent: !0
        })
      }
      findRemembered(PP, JP) {
        return this.memory.has(JP) ? this.memory.recall(JP, this.getEnabledCandidates(PP)) : null
      }
      getHandoff() {
        var PP, JP, RP;
        const AP = null !== (PP = this.focused) && void 0 !== PP && PP.isConnected ? this.focused : null,
          fP = null !== (JP = this.layerRoot) && void 0 !== JP && JP.isConnected ? this.layerRoot : null;
        return {
          point: AP ? (0, QP.z)(AP) : null !== (RP = this.lastFocusedCentre) && void 0 !== RP ? RP : this.getLayerStartPoint(fP),
          element: AP,
          direction: null
        }
      }
      getLayerStartPoint(PP) {
        if (!PP) return {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2
        };
        const JP = this.pickInitial(PP, {
          includeDisabled: !0
        });
        return (0, QP.z)(null !== JP && void 0 !== JP ? JP : PP)
      }
      takeOver(PP, JP, RP) {
        const {
          element: AP,
          direction: fP,
          point: sP
        } = JP, SP = AP instanceof HTMLElement && (0, EP.q)(AP, PP) ? AP : null;
        if (!fP) {
          const JP = this.focused;
          return SP ? this.setFocus(SP, {
            scroll: !1,
            byUser: !0
          }) : this.focusNearest(PP, sP), void(this.focused && this.focused === JP && this.focused.isConnected && tA(null, this.focused, (0, QP.z)(this.focused)))
        }
        if (this.dpadRepeats.get(fP).update(!0, RP), SP) return this.setFocus(SP, {
          scroll: !1,
          byUser: !0
        }), void this.move(PP, fP, RP, !0);
        const GP = this.getEnabledCandidates(PP),
          lP = GP.map(bA),
          wP = HR(new DOMRect(sP.x, sP.y, 0, 0), lP, fP),
          IP = wP >= 0 ? wP : hR(sP, lP);
        this.setFocus(IP >= 0 ? GP[IP] : this.pickInitial(PP), {
          byUser: !0
        })
      }
      focusNearest(PP, JP) {
        const RP = this.getEnabledCandidates(PP),
          AP = hR(JP, RP.map(bA));
        this.setFocus(AP >= 0 ? RP[AP] : this.pickInitial(PP), {
          byUser: !0
        })
      }
      pickDefault(PP) {
        let {
          includeDisabled: JP = !1,
          exclude: RP = null
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const AP = [...PP.querySelectorAll(KA)].filter((AP => (null === RP || void 0 === RP || !RP.has(AP)) && (JP ? (0, EP.x)(AP, PP) : (0, EP.q)(AP, PP)))),
          fP = cA(AP.map(oA));
        return fP >= 0 ? AP[fP] : null
      }
      pickNewAreaStart(PP, JP) {
        const RP = [...PP.querySelectorAll(MA)].filter(EP.p);
        for (const AP of [...(0, EP.i)(PP), ...RP]) {
          if (JP.has(AP)) continue;
          const PP = this.getEnabledCandidates(AP),
            RP = cA(PP.map(oA));
          if (RP >= 0) return PP[RP]
        }
        return null
      }
      pickInitial(PP) {
        let {
          includeDisabled: JP = !1,
          waitForContent: RP = !1,
          enteredAtMs: AP = this.enteredLayerAtMs
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const fP = this.pickDefault(PP, {
          includeDisabled: JP
        });
        if (fP) return fP;
        const sP = PP => JP ? (0, EP.e)(PP) : this.getEnabledCandidates(PP);
        let SP = [];
        for (const jP of (0, EP.i)(PP))
          if (SP = sP(jP), SP.length > 0) break;
        if (0 === SP.length) {
          if (RP && performance.now() - AP < 1e4 && (0, EP.n)(PP)) return null;
          SP = sP(PP)
        }
        const GP = SP.map(bA),
          lP = oP(null),
          wP = SP.filter(((PP, JP) => NP(GP[JP], lP))),
          IP = wP.length > 0 ? wP : SP,
          gP = cA(IP.map(oA));
        return gP >= 0 ? IP[gP] : null
      }
      validateFocus(PP, JP) {
        if (this.pendingFocus) {
          var RP, AP;
          const fP = this.pendingFocus.find();
          if (fP && (0, EP.q)(fP, PP.root)) return this.pendingFocus = null, void this.setFocus(fP, {
            byUser: !0
          });
          JP > this.pendingFocus.untilMs && (null === (RP = (AP = this.pendingFocus).holdWhile) || void 0 === RP || !RP.call(AP)) && (this.pendingFocus = null)
        }
        const fP = this.focused,
          sP = !!fP && (0, EP.q)(fP, PP.root);
        if (!(!sP && fP && fP === this.lastActivated && JP - this.lastActivatedAtMs < 5e3 && PP.root.contains(fP) && (0, EP.p)(fP) && (0, EP.u)(fP))) {
          if (!sP && this.restoreOnFocusLoss && this.layerKey) return this.restoreOnFocusLoss = !1, this.movedInLayer = !1, this.scrolledInLayer = !1, this.enteredLayerAtMs = JP, void this.restoreLayerFocus(PP.root, !0);
          if ((!sP || !this.movedInLayer && !this.scrolledInLayer) && !(JP - this.lastRefocusCheckMs < (sP ? 200 : 50)))
            if (this.lastRefocusCheckMs = JP, sP) {
              const RP = JP - this.enteredLayerAtMs < 15e3 ? this.pickPreferred(PP.root) : null,
                AP = null !== RP && void 0 !== RP ? RP : this.restoredFromMemory ? null : this.pickDefault(PP.root);
              AP && AP !== fP && this.setFocus(AP)
            } else {
              if (this.lastFocusedCentre && this.movedInLayer) {
                const JP = this.pendingFocus;
                return this.focusNearest(PP.root, this.lastFocusedCentre), void(this.pendingFocus = JP)
              }
              this.setFocus(this.pickPreferred(PP.root))
            }
        }
      }
      handleButtons(PP, JP) {
        if (PP.wasPressed((0, IP.j)("menuToggleCursor"))) return nA(this.getHandoff()), !0;
        if (PP.wasPressed((0, IP.j)("menuBack"))) {
          const PP = (0, QP.h)(JP.root);
          return PP ? this.setFocus(PP, {
            byUser: !0
          }) : BR(this, JP.root) || ((0, QP.f)(JP.root) ? this.returnToOpener(JP.root) : this.backToStrip(JP.root) || gA()), !0
        }
        const RP = (0, IP.j)("menuConfirm");
        var AP, fP;
        PP.wasPressed(RP) && (this.confirmPressedOn = this.focused, this.confirmRepeatKey = null !== (AP = null === (fP = this.focused) || void 0 === fP ? void 0 : fP.getAttribute("data-pad-repeat")) && void 0 !== AP ? AP : null, this.confirmRepeated = PP.wokeDevice, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now()));
        if (PP.wasReleased(RP)) {
          const PP = this.confirmPressedOn;
          if (this.confirmPressedOn = null, PP && !this.confirmRepeated && PP === this.focused && PP.isConnected && !(0, EP.u)(PP)) {
            const RP = PP.matches("[data-pad-tab]") ? PP.closest(CA) : null;
            RP ? this.enterTab(PP, RP, JP.root, performance.now()) : this.activate(PP)
          }
          return !0
        }
        return this.repeatConfirm(PP, RP), uR(this, PP, JP)
      }
      repeatConfirm(PP, JP) {
        const RP = this.confirmPressedOn;
        RP && null !== this.confirmRepeatKey && PP.isHeld(JP) && (RP === this.focused && RP.isConnected && !(0, EP.u)(RP) && RP.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? RP.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.confirmRepeated = !0, this.activate(RP)) : this.confirmRepeatKey = null)
      }
      backToStrip(PP) {
        const JP = this.focused;
        if (!(0, jP.k)().menuBackToCategories) return !1;
        const RP = null !== JP && void 0 !== JP && JP.isConnected ? this.tabStripNav.backToStrip(JP, this.getEnabledCandidates(PP), PP) : null;
        return RP && this.setFocus(RP, {
          byUser: !0
        }), null !== RP
      }
      returnToOpener(PP) {
        const JP = this.lastActivatedKey;
        JP && (this.lastActivatedKey = null, this.focusWhenFound((() => {
          var RP;
          return null !== (RP = this.getEnabledCandidates(PP).find((PP => (0, QP.A)(PP) === JP))) && void 0 !== RP ? RP : null
        })))
      }
      activate(PP) {
        var JP;
        if ((0, OA.d)(PP) || (0, QP.B)(PP)) return;
        this.lastActivatedKey = null !== (JP = (0, QP.A)(PP)) && void 0 !== JP ? JP : this.lastActivatedKey, this.lastActivated = PP, this.lastActivatedAtMs = performance.now(), this.rememberFocus(PP);
        const RP = this.layerRoot;
        if (RP) {
          const JP = new Set(RP.querySelectorAll(KA)),
            AP = new Set(RP.querySelectorAll(`[data-pad-initial-area], ${MA}`)),
            fP = this.lastActivatedAtMs;
          this.focusWhenFound((() => {
            var fP;
            return (0, EP.q)(PP, RP) ? null : null !== (fP = this.pickDefault(RP, {
              exclude: JP
            })) && void 0 !== fP ? fP : this.pickNewAreaStart(RP, AP)
          }), 5e3, (() => PP.isConnected && (0, EP.u)(PP) && performance.now() - fP < 6e4))
        }(0, QP.c)(PP), (0, QP.g)(PP)
      }
      handleDirections(PP, JP, RP, AP) {
        const fP = OR(JP.layer.kind) ? (0, IP.j)("chat") : null;
        for (const GP of yP.y) {
          this.dpadRepeats.get(GP).update(PP.isHeld(GP), RP) && (GP !== fP || PP.wasPressed(GP)) && this.move(JP.root, GP, RP, !0)
        }
        const sP = AP ? (0, yP.i)(PP.leftStick, (0, jP.k)().moveDeadzone) : {
            x: 0,
            y: 0
          },
          SP = this.stickRepeat.update((0, yP.$)(sP), RP);
        if (SP && this.move(JP.root, SP, RP, !0), this.retryMove && RP >= this.retryMove.atMs) {
          const {
            direction: PP
          } = this.retryMove;
          this.retryMove = null, this.move(JP.root, PP, RP, !1)
        }
      }
      move(PP, JP, RP, AP) {
        var fP;
        let sP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.pendingFocus && this.pendingFocus === (null === (fP = this.tabOpenWait) || void 0 === fP ? void 0 : fP.wait) && JP === this.tabOpenWait.direction) return;
        this.pendingFocus = null;
        const SP = this.focused;
        if (!SP || !SP.isConnected) {
          const JP = this.pickInitial(PP);
          return void(JP && this.setFocus(JP, {
            byUser: !0
          }))
        }
        const GP = "Left" === JP || "Right" === JP,
          lP = GP ? (0, OA.d)(SP) : null;
        if (lP) return void lP.adjust("Left" === JP ? -1 : 1);
        const wP = PP => null !== PP.closest("[data-pad-friends-column]"),
          IP = wP(SP),
          gP = bA(SP),
          jP = GP || SP.closest(CA) ? null : (PP => {
            const JP = new Map;
            return RP => {
              const AP = RP.closest(CA);
              if (!AP) return !1;
              let fP = JP.get(AP);
              if (void 0 === fP) {
                const RP = bA(AP);
                fP = LR(PP, RP) && (RP.right <= PP.left || RP.left >= PP.right), JP.set(AP, fP)
              }
              return fP
            }
          })(gP),
          vP = null !== SP.closest(QA),
          yP = this.getEnabledCandidates(PP).filter((PP => PP !== SP && (GP || wP(PP) === IP) && !(null !== jP && void 0 !== jP && jP(PP)) && (vP || !PP.closest(QA)))),
          zP = yP.map(bA),
          pP = iP(SP, "y", PP),
          xP = oP(pP);
        if (!sP && !NP(gP, xP)) {
          const PP = yP.filter(((PP, JP) => NP(zP[JP], xP)));
          if (PP.length > 0) {
            const JP = {
              x: xP.left + xP.width / 2,
              y: xP.top + xP.height / 2
            };
            return void this.setFocus(PP[hR(JP, PP.map(bA))], {
              byUser: !0
            })
          }
        }
        const LP = GP ? ((PP, JP, RP) => {
            const AP = bA(PP),
              fP = PP.closest(CA),
              sP = fP ? bA(fP) : null;
            return JP.map(((JP, SP) => {
              const GP = RP[SP];
              if (GP.bottom > AP.top && GP.top < AP.bottom) return !0;
              const lP = JP.closest(CA);
              if (fP && sP) return lP !== fP && (null !== lP || GP.bottom <= sP.top || GP.top >= sP.bottom);
              if (lP) return !LR(AP, bA(lP));
              let wP = PP;
              for (let RP = PP.parentElement; RP && !RP.contains(JP); RP = RP.parentElement) wP = RP;
              const IP = bA(wP);
              return GP.right > IP.left && GP.left < IP.right
            }))
          })(SP, yP, zP) : void 0,
          HP = GP && !SP.closest(CA) ? (PP => PP.map((PP => !PP.closest(XA))))(yP) : void 0,
          ZP = ((PP, JP) => {
            const RP = [];
            for (let fP = PP; fP; fP = fP.parentElement) RP.push(fP);
            const AP = new Map;
            return RP.forEach(((PP, JP) => {
              AP.set(PP, RP.length - 1 - JP)
            })), JP.map((PP => {
              for (let JP = PP; JP; JP = JP.parentElement) {
                const PP = AP.get(JP);
                if (void 0 !== PP) return PP
              }
              return -1
            }))
          })(SP, yP),
          nP = GP ? "x" : "y",
          DP = iP(SP, nP, PP);
        let TP = HR(gP, zP, JP, ZP, LP, HP);
        if (TP >= 0 && DP && !DP.contains(yP[TP])) {
          const PP = yP.flatMap(((PP, JP) => DP.contains(PP) ? [JP] : [])),
            RP = JP => JP && PP.map((PP => JP[PP])),
            AP = HR(gP, PP.map((PP => zP[PP])), JP, PP.map((PP => ZP[PP])), RP(LP), RP(HP));
          TP = AP >= 0 ? PP[AP] : TP
        }
        if (TP >= 0) return void this.moveTo(SP, yP[TP], yP, PP, JP, sP);
        if (!AP) return;
        const hP = "Right" === JP || "Down" === JP ? 1 : -1;
        if (DP && rP(DP, nP, hP)) {
          const PP = "y" === nP ? DP.clientHeight : DP.clientWidth;
          XP(DP, nP, hP * PP * .5), this.retryMove = {
            direction: JP,
            atMs: RP + 80
          }
        }
      }
      moveTo(PP, JP, RP, AP, fP, sP) {
        const SP = this.tabStripNav.findTabContent(PP, JP, RP);
        SP && "true" !== PP.dataset.padSelected ? this.openTab(PP, SP, AP, fP) : sP && !SP || this.setFocus(this.tabStripNav.redirect(PP, JP, RP, AP), {
          byUser: !0
        })
      }
      openTab(PP, JP, RP, AP) {
        const fP = JP.parentElement;
        (0, QP.c)(PP), this.focusWhenFound((() => "true" !== PP.dataset.padSelected ? null : JP.isConnected ? this.tabStripNav.pickContentStart(JP, this.getEnabledCandidates(RP), RP) : fP ? this.tabStripNav.pickReplacedContentStart(PP, fP, this.getEnabledCandidates(RP), RP) : null), 3e3), this.tabOpenWait = {
          wait: this.pendingFocus,
          direction: AP
        }
      }
      enterTab(PP, JP, RP, AP) {
        this.move(RP, (PP => {
          const JP = [...PP.querySelectorAll(kA)].filter((JP => JP.closest(FA) === PP));
          if (JP.length >= 2) {
            const PP = JP[0].getBoundingClientRect(),
              RP = JP[1].getBoundingClientRect();
            return Math.abs(RP.top - PP.top) > Math.abs(RP.left - PP.left) ? "Right" : "Down"
          }
          const RP = PP.getBoundingClientRect();
          return RP.height > RP.width ? "Right" : "Down"
        })(JP), AP, !1, !0), this.focused !== PP || this.pendingFocus || this.activate(PP)
      }
      handleScroll(PP, JP) {
        const RP = (0, yP.i)(PP.rightStick, .2);
        if (0 === RP.x && 0 === RP.y) return void(this.scrollRemainder = {
          x: 0,
          y: 0
        });
        const AP = PP.dtMs / 1e3;
        for (const sP of ["x", "y"]) {
          var fP;
          const PP = RP[sP];
          if (0 === PP) continue;
          const SP = null !== (fP = iP(this.focused, sP, JP.root)) && void 0 !== fP ? fP : mP(JP.root, sP);
          if (!SP) continue;
          const GP = Math.sign(PP) * PP * PP * 1500 * AP + this.scrollRemainder[sP],
            lP = Math.trunc(GP);
          this.scrollRemainder[sP] = GP - lP, 0 !== lP && (XP(SP, sP, lP), this.scrolledInLayer = !0)
        }
      }
    };
    var Pf = RP(10573);
    var Jf = RP(11063),
      Rf = RP(11067);
    const Af = {
        duration: 80,
        strongMagnitude: .2,
        weakMagnitude: .2,
        needsPadInUse: !1
      },
      ff = {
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
          ...Af,
          minIntervalMs: 1e3
        },
        preview: {
          ...Af,
          minIntervalMs: 0
        }
      };
    const sf = new class {
        constructor(PP) {
          this.deps = PP, this.lastPlayedMs = {}, this.loggedFailure = !1, this.logFailure = PP => {
            this.loggedFailure || (this.loggedFailure = !0, console.warn("Controller vibration failed; further failures are not logged.", PP))
          }
        }
        play(PP, JP) {
          const RP = ff[PP];
          if (!this.deps.isVibrationOn() || RP.needsPadInUse && !this.deps.isPadInUse()) return !1;
          const AP = this.lastPlayedMs[PP];
          if (void 0 !== AP && JP - AP < RP.minIntervalMs) return !1;
          const fP = this.deps.getActuator();
          if (!fP) return !1;
          this.lastPlayedMs[PP] = JP;
          const {
            duration: sP,
            strongMagnitude: SP,
            weakMagnitude: GP
          } = RP;
          try {
            fP.playEffect("dual-rumble", {
              duration: sP,
              strongMagnitude: SP,
              weakMagnitude: GP
            }).catch(this.logFailure)
          } catch (lP) {
            this.logFailure(lP)
          }
          return !0
        }
      }({
        getActuator: () => (PP => {
          const JP = null === PP || void 0 === PP ? void 0 : PP.vibrationActuator;
          return "function" === typeof(null === JP || void 0 === JP ? void 0 : JP.playEffect) ? JP : null
        })(SP.g.getActiveGamepad()),
        isVibrationOn: () => (0, jP.k)().vibration,
        isPadInUse: vP.j
      }),
      Sf = PP => {
        sf.play(PP, performance.now())
      };
    var Gf = RP(10580),
      lf = RP(5129),
      wf = RP(805),
      If = RP(36),
      gf = RP(1070);
    class jf {
      constructor(PP) {
        this.deps = PP
      }
      check() {
        let PP = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const JP = this.deps.isPadActive() ? this.deps.getPadFamily() : null;
        if (!JP) return "skipped";
        const RP = PP ? this.deps.getVisitId() : this.deps.peekVisitId();
        return null === RP || this.deps.readReportedVisitId() === RP ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(RP), this.deps.xg(JP, this.deps.getInputType()), "reported") : "notReady"
      }
    }
    const vf = "controllerUsageReportedVisit";
    var yf = RP(1658),
      zf = RP(2160),
      pf = RP(1054),
      xf = RP(1781),
      Lf = RP(1486);
    const Hf = PP => ({
        translationKey: `controller:${PP}`
      }),
      Zf = {
        A: "A",
        B: "B",
        X: "X",
        Y: "Y",
        LB: "LB",
        RB: "RB",
        LT: "LT",
        RT: "RT",
        View: Hf("padButtonView"),
        Menu: Hf("padButtonMenu"),
        LS: "L3",
        RS: "R3",
        Up: Hf("padButtonDpadUp"),
        Down: Hf("padButtonDpadDown"),
        Left: Hf("padButtonDpadLeft"),
        Right: Hf("padButtonDpadRight"),
        Home: Hf("padButtonHome"),
        LeftStick: Hf("padButtonLeftStick"),
        RightStick: Hf("padButtonRightStick")
      },
      nf = {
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
          View: Hf("padButtonCreate"),
          Menu: Hf("padButtonOptions")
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
      Df = (PP, JP) => {
        var RP;
        const AP = null !== (RP = nf[PP][JP]) && void 0 !== RP ? RP : Zf[JP];
        return "string" === typeof AP ? AP : (0, fP.x)(Lf.g.get().getCurrentLanguageCode(), AP.translationKey)
      },
      Tf = PP => {
        let {
          glyph: JP,
          family: RP,
          className: AP
        } = PP;
        const fP = (0, vP.F)(),
          sP = null !== RP && void 0 !== RP ? RP : fP,
          SP = (0, Gf.g)(sP, JP);
        return (0, qP.jsx)("span", {
          className: kP()("ControllerGlyph", AP),
          role: "img",
          "aria-label": Df(sP, JP),
          style: {
            "--pad-glyph-mask": `url(${SP})`,
            "--pad-glyph-aspect": (0, Gf.e)(sP, JP)
          }
        })
      };
    var hf = RP(2359);
    const af = PP => {
      let {
        action: JP
      } = PP;
      const {
        t: RP
      } = (0, fP.A)();
      switch (JP.kind) {
        case "reload":
          return (0, qP.jsx)("span", {
            children: RP("controller:gameplayReload")
          });
        case "specialAction":
          return null;
        case "customButton":
          return (0, qP.jsx)(hf.d, {
            text: JP.description ? [{
              icon: JP.icon
            }, ` ${JP.description}`] : [{
              icon: JP.icon
            }]
          });
        case "touchButton":
          return (0, qP.jsx)(hf.d, {
            text: JP.label
          })
      }
    };
    var Yf = RP(11071);
    const Wf = PP => {
      let {
        hold: JP
      } = PP;
      return (0, qP.jsx)("div", {
        className: "DropStackFillTrack",
        style: {
          "--pad-drop-stack-hold": `${JP.holdMs}ms`
        },
        children: (0, qP.jsx)("div", {
          className: "DropStackFillBar"
        })
      }, JP.id)
    };
    var mf = RP(11093),
      Of = RP(11099),
      rf = RP(11105),
      Xf = RP(11091);
    const of = () => {
      const {
        gameState: PP
      } = (0, lP.q)(["gameState"]), JP = (0, vP.B)(), [AP, fP] = (0, cP.useState)(!1), [sP, SP] = (0, cP.useState)(!1);
      return (0, cP.useEffect)((() => {
        "inGame" === PP && fP(!0)
      }), [PP]), (0, cP.useEffect)((() => {
        if (!AP) return;
        let PP = null,
          JP = !1;
        return (pf.B ? Promise.all([RP.e(94), RP.e(120), RP.e(342), RP.e(343), RP.e(292), RP.e(276), RP.e(119), RP.e(145)]).then((() => RP(45084))).then((PP => PP.startWasmPadGameplay)) : Promise.all([RP.e(94), RP.e(127), RP.e(299), RP.e(298), RP.e(98), RP.e(95), RP.e(99), RP.e(96), RP.e(97), RP.e(224), RP.e(295), RP.e(315), RP.e(101), RP.e(120), RP.e(286), RP.e(125), RP.e(301), RP.e(228), RP.e(148), RP.e(146), RP.e(100), RP.e(116), RP.e(194), RP.e(195), RP.e(292), RP.e(227)]).then((() => RP(45192))).then((PP => PP.startPadGameplay))).then((RP => {
          JP || (PP = RP())
        })).catch((PP => {
          console.error("Pad gameplay failed to load", PP), JP || SP(!0)
        })), () => {
          var RP;
          JP = !0, null === (RP = PP) || void 0 === RP || RP()
        }
      }), [AP]), (0, cP.useEffect)((() => {
        sP && JP && (SP(!1), yf.NotificationProvider.showPromptPopup({
          title: "controller:gameplayLoadFailedTitle",
          subtitle: "controller:gameplayLoadFailedSubtitle",
          confirmText: "settingsMenu:reloadPagePopupConfirm",
          confirmTooltip: "",
          cancelText: "general:cancel",
          cancelTooltip: ""
        }).getResult().then((PP => {
          !0 === PP && (0, zf.reloadBloxd)()
        })))
      }), [sP, JP]), (0, qP.jsxs)(qP.Fragment, {
        children: [(0, qP.jsx)(Nf, {}), (0, qP.jsx)(Ff, {}), (0, qP.jsx)(kf, {})]
      })
    }, Nf = () => {
      const {
        t: PP
      } = (0, fP.A)(), JP = (0, vP.B)(), {
        gameState: RP,
        isUiHidden: AP
      } = (0, lP.q)(["gameState", "isUiHidden"]), {
        hideButtonHints: sP
      } = (0, jP.o)(), SP = (0, Yf.e)(), GP = (0, Yf.i)(), [wP, gP] = (0, cP.useState)(rf.c);
      return (0, xf.h)(Xf.v, gP), !JP || sP || AP || "inGame" !== RP || !SP && !wP ? null : (0, qP.jsxs)("div", {
        className: "PadActionHint SmallTextBold",
        children: [SP && (0, qP.jsxs)("span", {
          className: "PadActionHintEntry",
          children: [(0, qP.jsx)(Tf, {
            glyph: (0, IP.j)("actionButton")
          }), (0, qP.jsx)(af, {
            action: SP
          }), GP && (0, qP.jsx)("span", {
            className: "PadActionHintMore",
            children: PP("controller:gameplayActionWheelHint")
          })]
        }), wP && (0, qP.jsxs)("span", {
          className: "PadActionHintEntry",
          children: [(0, qP.jsx)(Tf, {
            glyph: (0, IP.j)("pickBlock")
          }), (0, qP.jsx)("span", {
            children: PP("controller:gameplayPickBlock")
          })]
        })]
      })
    }, Ff = () => {
      const {
        t: PP
      } = (0, fP.A)(), JP = (0, vP.B)(), {
        gameState: RP,
        isUiHidden: AP
      } = (0, lP.q)(["gameState", "isUiHidden"]), [sP, SP] = (0, cP.useState)(mf.c);
      return (0, xf.h)(Xf.r, SP), JP && !AP && "inGame" === RP && sP ? (0, qP.jsxs)("div", {
        className: "PadDropStackFill SmallTextBold",
        children: [(0, qP.jsx)("span", {
          children: PP("controller:gameplayDropStack")
        }), (0, qP.jsx)(Wf, {
          hold: sP
        })]
      }) : null
    }, kf = () => {
      const {
        t: PP
      } = (0, fP.A)(), JP = (0, vP.B)(), {
        gameState: RP,
        isUiHidden: AP
      } = (0, lP.q)(["gameState", "isUiHidden"]), {
        hideButtonHints: sP
      } = (0, jP.o)(), [SP, GP] = (0, cP.useState)(Of.b);
      return (0, xf.h)(Xf.n, GP), JP && !AP && "inGame" === RP && SP ? (0, qP.jsxs)("div", {
        className: "PadAttackLatchedHint SmallTextBold",
        children: [!sP && (0, qP.jsx)(Tf, {
          glyph: (0, IP.j)("attack")
        }), (0, qP.jsx)("span", {
          children: PP("controller:gameplayAttackLatched")
        })]
      }) : null
    };
    var qf = RP(11114),
      ef = RP(2437),
      df = RP(3867),
      Kf = RP(10556);
    const Bf = PP => PP && !(0, qf.c)(ef.b.get("shopInfo")),
      Qf = () => {
        const PP = "inGame" === (0, lP.q)(["gameState"]).gameState;
        return (0, df.i)("shopInfo", (() => {
          (0, Kf.i)(Bf(PP))
        })), (0, cP.useEffect)((() => {
          (0, Kf.i)(Bf(PP))
        }), [PP]), null
      },
      Cf = () => {
        const {
          t: PP
        } = (0, fP.A)(), {
          hideButtonHints: JP
        } = (0, jP.o)();
        (0, vP.F)();
        const RP = (0, kJ.k)();
        return (0, cP.useEffect)((() => (() => {
          const PP = gP.d.register({
              name: "inventory",
              isActive: fR.isActive,
              onFrame: fR.onFrame,
              onDeactivate: fR.onDeactivate,
              wakePressActs: fR.wakePressActs
            }),
            JP = PP => {
              fR.noteRealPointer(PP), fR.shouldBlockRealPointer(PP) && PP.stopPropagation()
            };
          for (const SP of sR) window.addEventListener(SP, JP, !0);
          const RP = (0, VP.j)((() => {
              "inventory" !== gP.d.getActiveConsumerName() && fR.forgetSurface()
            })),
            AP = PP => {
              const JP = PP.target;
              (0, vP.j)() && (0, UP.l)(JP) && JP.closest(nJ) && (0, VP.i)() && (0, VP.p)(JP)
            };
          document.addEventListener("focusout", AP, !0);
          const {
            invalidate: fP,
            onScroll: sP
          } = fR.targets;
          return document.addEventListener("scroll", sP, !0), window.addEventListener("resize", fP), () => {
            PP(), RP();
            for (const PP of sR) window.removeEventListener(PP, JP, !0);
            document.removeEventListener("scroll", sP, !0), document.removeEventListener("focusout", AP, !0), window.removeEventListener("resize", fP), fR.targets.disconnect()
          }
        })()), []), (0, qP.jsxs)(qP.Fragment, {
          children: [(0, qP.jsx)(BP, {
            placer: fR.ring,
            className: "InventorySlotCursorRing"
          }), RP.showing && !JP && (0, qP.jsx)("div", {
            className: "InventorySlotCursorHints SmallTextBold",
            children: bP(RP).map((JP => {
              let {
                actions: AP,
                labelKey: fP
              } = JP;
              return (0, qP.jsxs)("div", {
                className: "InventorySlotCursorHint",
                children: [AP.map((PP => (0, qP.jsx)(Tf, {
                  glyph: (0, IP.j)(PP)
                }, PP))), (0, qP.jsx)("span", {
                  children: PP(`controller:${fP}`)
                }), "inventoryDrop" === fP && RP.dropStackHold && (0, qP.jsx)(Wf, {
                  hold: RP.dropStackHold
                })]
              }, fP)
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
      Uf = PP => Array.from(PP).map((PP => ({
        type: "char",
        char: PP,
        width: 1
      }))),
      tf = function(PP) {
        return {
          type: "command",
          command: PP,
          width: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1
        }
      },
      bf = [tf("page", 2), tf("otherPage"), tf("caretLeft"), tf("space", 3), tf("caretRight"), tf("close", 1.5), tf("submit", 1.5)],
      Vf = [tf("page", 2), tf("otherPage"), tf("caretLeft"), tf("space", 2), tf("caretRight"), tf("newline"), tf("close", 1.5), tf("submit", 1.5)],
      Ef = [
        [...Uf("1234567890"), tf("backspace")], Uf("qwertyuiop/"), Uf("asdfghjkl'?"), [tf("shift", 2), ...Uf("zxcvbnm,.")]
      ],
      uf = [
        [...Uf("1234567890"), tf("backspace")], Uf("!@#$%^&*()/"), Uf('-_=+[]{};:"'), Uf("~`|\\<>'\u20ac\xa3,.")
      ],
      Ps = {
        letters: Ef,
        accents: [
          [...Uf("1234567890"), tf("backspace")], Uf("\xe1\xe9\xed\xf3\xfa\xe0\xe8\xec\xf2\xf9\xf1"), Uf("\xe2\xea\xee\xf4\xfb\xe4\xeb\xef\xf6\xfc\xe7"), [tf("shift", 2), ...Uf("\xe3\xf5\xdf\u0153\u011f\u015f\u0131\xbf\xa1")]
        ],
        symbols: uf
      },
      Rs = new Set(["de", "es", "fr", "it", "nl", "pt", "pt-BR", "tr", "vi"]),
      As = (PP, JP) => "letters" === PP ? JP ? {
        page: "accents",
        otherPage: "symbols"
      } : {
        page: "symbols",
        otherPage: "accents"
      } : {
        page: "letters",
        otherPage: "accents" === PP ? "symbols" : "accents"
      },
      fs = function(PP, JP) {
        const RP = ((PP, JP) => [...Ps[PP], JP ? Vf : bf])(PP, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
        if (0 === JP) return RP;
        const AP = Math.min(2, ss(RP[0]) / JP);
        return [Array.from({
          length: JP
        }, ((PP, JP) => ({
          type: "phrase",
          phraseIndex: JP,
          width: AP
        }))), ...RP]
      },
      ss = PP => PP.reduce(((PP, JP) => PP + JP.width), 0),
      Ss = PP => Math.max(...PP.map(ss)),
      Gs = (PP, JP) => {
        const RP = PP[JP.row];
        let AP = (Ss(PP) - ss(RP)) / 2;
        for (let fP = 0; fP < JP.col; fP++) AP += RP[fP].width;
        return AP + RP[JP.col].width / 2
      },
      ls = (PP, JP, RP) => {
        let AP = 0,
          fP = 1 / 0;
        for (let sP = 0; sP < PP[JP].length; sP++) {
          const SP = Math.abs(Gs(PP, {
            row: JP,
            col: sP
          }) - RP);
          SP < fP - 1e-9 && (AP = sP, fP = SP)
        }
        return AP
      },
      ws = (PP, JP) => {
        const RP = Math.max(0, Math.min(PP.length - 1, JP.row));
        return {
          row: RP,
          col: Math.max(0, Math.min(PP[RP].length - 1, JP.col))
        }
      },
      Is = (PP, JP, RP) => "once" === PP && JP - RP <= 400 ? "caps" : "off" === PP ? "once" : "off",
      gs = (PP, JP) => "once" === PP && (PP => PP.toLowerCase() !== PP.toUpperCase())(JP) ? "off" : PP,
      vs = (PP, JP, RP) => {
        if ("symbols" === JP || "off" === RP) return PP;
        const AP = PP.toUpperCase();
        return 1 === AP.length ? AP : PP
      };
    var ys = RP(10992),
      zs = RP(11125);
    const ps = {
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
      xs = ["FI", "nameTag"],
      Ls = PP => {
        const JP = PP.target instanceof HTMLTextAreaElement && !xs.includes(PP.kind);
        return fs(PP.page, "chat" === PP.kind ? zs.d.length : 0, JP)
      },
      Hs = PP => {
        const JP = PP.getBoundingClientRect(),
          RP = window.innerHeight,
          AP = JP.top + JP.height / 2 < RP / 2 ? "bottom" : "top",
          fP = "bottom" === AP ? RP - JP.bottom - 6 : JP.top - 6;
        return {
          placement: AP,
          maxHeightPx: Math.min(.46 * RP, Math.max(.3 * RP, fP))
        }
      },
      Zs = PP => {
        (0, iR.g)(PP) ? (0, iR.b)().close(): (uA.noteChosenStop(PP), PP.blur())
      };
    class ns {
      constructor(PP) {
        this.host = PP, this.lastShiftPressMs = -1 / 0, this.phraseTexts = [], this.phrasesFill = !1
      }
      setPhraseRow(PP, JP) {
        this.phraseTexts = PP, this.phrasesFill = JP
      }
      pressKey(PP) {
        const JP = this.host.getState(),
          RP = Ls(JP),
          AP = RP[PP.row][PP.col];
        this.host.setState({
          ...JP,
          focus: PP,
          preferredX: Gs(RP, PP)
        }), "char" === AP.type ? this.typeChar(AP.char) : "command" === AP.type ? this.runCommand(AP.command) : this.sendPhrase(AP.phraseIndex)
      }
      runCommand(PP) {
        const JP = this.host.getState();
        switch (PP) {
          case "backspace":
            (0, UP.e)(JP.target);
            break;
          case "space":
            (0, UP.i)(JP.target, " ");
            break;
          case "newline":
            (0, UP.i)(JP.target, "\n");
            break;
          case "caretLeft":
            (0, UP.p)(JP.target, -1);
            break;
          case "caretRight":
            (0, UP.p)(JP.target, 1);
            break;
          case "shift": {
            const PP = performance.now();
            this.host.setState({
              ...JP,
              shift: Is(JP.shift, PP, this.lastShiftPressMs)
            }), this.lastShiftPressMs = PP;
            break
          }
          case "page":
          case "otherPage": {
            const RP = As(JP.page, JP.accentsFirst)[PP];
            this.host.setState({
              ...JP,
              page: RP,
              focus: ws(Ls({
                ...JP,
                page: RP
              }), JP.focus)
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
            (0, iR.g)(JP.target) && (0, iR.b)().selectNextChannel()
        }
      }
      submit() {
        var PP, JP;
        const {
          target: RP
        } = this.host.getState();
        this.host.hide(), (0, iR.g)(RP) ? (0, iR.b)().submit() : (uA.noteChosenStop(RP), null === (PP = (JP = (0, iR.e)(RP)).submit) || void 0 === PP || PP.call(JP), document.activeElement === RP && RP.blur())
      }
      close() {
        const {
          target: PP
        } = this.host.getState();
        this.host.hide(), Zs(PP)
      }
      typeChar(PP) {
        const {
          target: JP,
          page: RP,
          shift: AP
        } = this.host.getState();
        (0, UP.i)(JP, vs(PP, RP, AP)), this.host.setState({
          ...this.host.getState(),
          shift: gs(AP, PP)
        })
      }
      sendPhrase(PP) {
        if (this.phrasesFill) {
          const {
            target: JP
          } = this.host.getState(), RP = this.phraseTexts[PP];
          RP && (JP.setSelectionRange(0, JP.value.length), (0, UP.i)(JP, RP))
        } else zs.f.claim(performance.now()) && (this.host.hide(), (0, iR.b)().sendLine(this.phraseTexts[PP]))
      }
    }
    var Ds = RP(11013);
    const Ts = {
        initialDelayMs: 380,
        intervalMs: 85
      },
      hs = {
        initialDelayMs: 400,
        intervalMs: 55
      };
    class as {
      constructor(PP, JP) {
        this.host = PP, this.editor = JP, this.lastDirection = null, this.navRepeat = new yP.d((0, zP.c)(Ts)), this.commandRepeats = new Map(Mf.filter((PP => {
          let {
            repeats: JP
          } = PP;
          return JP
        })).map((PP => {
          let {
            command: JP
          } = PP;
          return [JP, (0, zP.c)(hs)]
        })))
      }
      reset() {
        this.navRepeat.reset();
        for (const PP of this.commandRepeats.values()) PP.reset()
      }
      onVisibleFrame(PP) {
        const JP = performance.now();
        for (const {
            command: fP,
            action: sP
          }
          of Mf) {
          const RP = (0, IP.j)(sP),
            AP = this.commandRepeats.get(fP);
          if ((AP ? AP.update(PP.isHeld(RP), JP) : PP.wasPressed(RP)) && (this.editor.runCommand(fP), !this.host.getState().visible)) return
        }
        if (PP.wasPressed((0, IP.j)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
        const RP = this.readNavDirection(PP);
        this.lastDirection = RP;
        const AP = this.navRepeat.update(RP, JP);
        AP && this.navigate(AP)
      }
      onHiddenFrame(PP, JP) {
        var RP;
        if (PP.wasPressed((0, IP.j)("keyboardClose"))) return void Zs(JP);
        const AP = (0, IP.j)("keyboardType");
        if (PP.wasPressed(AP)) return gP.d.consumeButton(AP), void this.host.open(JP);
        const fP = this.readNavDirection(PP),
          sP = null !== fP && fP !== this.lastDirection;
        if (this.lastDirection = fP, !sP || (0, iR.g)(JP)) return;
        const SP = (null === (RP = IA()) || void 0 === RP ? void 0 : RP.root.contains(JP)) || null !== JP.closest(".EntireInventoryWrapper");
        Zs(JP), SP && gP.d.handOffHeldInput()
      }
      navigate(PP) {
        const JP = this.host.getState();
        if ("Up" === PP && 0 === JP.focus.row && "chat" === JP.kind) return (0, iR.b)().stepHistory(), void this.host.setState({
          ...JP
        });
        const RP = ((PP, JP, RP, AP) => {
          if ("Left" === RP || "Right" === RP) {
            const AP = PP[JP.row].length,
              fP = (JP.col + ("Right" === RP ? 1 : -1) + AP) % AP,
              sP = {
                row: JP.row,
                col: fP
              };
            return {
              pos: sP,
              preferredX: Gs(PP, sP)
            }
          }
          const fP = (JP.row + ("Down" === RP ? 1 : -1) + PP.length) % PP.length;
          return {
            pos: {
              row: fP,
              col: ls(PP, fP, AP)
            },
            preferredX: AP
          }
        })(Ls(JP), JP.focus, PP, JP.preferredX);
        this.host.setState({
          ...JP,
          focus: RP.pos,
          preferredX: RP.preferredX
        })
      }
      readNavDirection(PP) {
        for (const JP of yP.y)
          if (PP.isHeld(JP)) return JP;
        return (0, yP.$)((0, yP.i)(PP.leftStick, (0, jP.k)().moveDeadzone))
      }
    }
    const Ys = ["Up", "Down", "Left", "Right"],
      is = new Set(["CapsLock", "Control", "Fn", "FnLock", "Hyper", "NumLock", "ScrollLock", "Shift", "Super"]);
    const Ws = new class {
      constructor() {
        this.state = ps, this.listeners = new Set, this.ownedField = null, this.pendingChatInput = null, this.pendingChatTimeout = 0, this.savedInputMode = null, this.editor = new ns(this), this.padInput = new as(this, this.editor)
      }
      getState() {
        return this.state
      }
      setState(PP) {
        const JP = PP.visible !== this.state.visible;
        this.state = PP;
        for (const RP of this.listeners) RP();
        JP && wP.m.lg(Ds.d, PP.visible)
      }
      subscribe(PP) {
        return this.listeners.add(PP), () => {
          this.listeners.delete(PP)
        }
      }
      install() {
        const PP = gP.d.register({
            name: "keyboard",
            isActive: () => this.state.visible || (0, UP.l)(document.activeElement),
            onFrame: PP => {
              this.onFrame(PP)
            },
            onDeactivate: () => {
              this.padInput.reset()
            },
            wakePressActs: PP => Ys.includes(PP) || !this.state.visible && PP === (0, IP.j)("keyboardType")
          }),
          JP = PP => {
            const JP = PP.target;
            (0, UP.l)(JP) && (JP === this.pendingChatInput || (0, vP.j)() ? this.open(JP) : this.state.visible && JP !== this.state.target && (this.ownedField = null, this.hide()))
          },
          RP = () => {
            setTimeout((() => {
              this.releaseLostField()
            }), 0)
          },
          AP = PP => {
            PP.isTrusted && this.state.visible && (PP => !PP.repeat && !is.has(PP.key) && !(0, ys.d)(PP.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(PP.key))(PP) && this.hide()
          },
          fP = () => {
            this.state.visible && this.setState({
              ...this.state,
              ...Hs(this.state.target)
            })
          };
        document.addEventListener("focusin", JP, !0), document.addEventListener("focusout", RP, !0), window.addEventListener("keydown", AP, !0), window.addEventListener("resize", fP);
        const sP = wP.m.subscribe(Xf.c, (() => {
            this.openChat()
          })),
          SP = wP.m.subscribe(Ds.f, (PP => {
            this.openForField(PP)
          }));
        return () => {
          PP(), document.removeEventListener("focusin", JP, !0), document.removeEventListener("focusout", RP, !0), window.removeEventListener("keydown", AP, !0), window.removeEventListener("resize", fP), wP.m.unsubscribe(sP), wP.m.unsubscribe(SP), this.clearPendingChat(), this.hide(), this.ownedField = null
        }
      }
      openChat() {
        const PP = (0, iR.b)();
        PP ? document.activeElement !== PP.input ? (this.clearPendingChat(), this.pendingChatInput = PP.input, this.pendingChatTimeout = window.setTimeout((() => {
          this.pendingChatInput = null
        }), 250), PP.open()) : this.open(PP.input) : console.warn("controllerOpenChat with no chat mounted")
      }
      openForField(PP) {
        (0, UP.l)(PP) ? (document.activeElement !== PP && PP.focus(), document.activeElement === PP && this.open(PP)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", PP)
      }
      open(PP) {
        var JP;
        if (this.clearPendingChat(), this.ownedField = PP, this.state.visible && this.state.target === PP) return;
        this.restoreInputMode(), (0, UP.t)(PP), this.savedInputMode = PP.getAttribute("inputmode"), PP.setAttribute("inputmode", "none");
        const RP = {
          ...ps,
          visible: !0,
          target: PP,
          kind: (0, iR.g)(PP) ? "chat" : null !== (JP = (0, iR.e)(PP).kind) && void 0 !== JP ? JP : null,
          accentsFirst: (AP = Lf.g.get().getCurrentLanguageCode(), Rs.has(AP)),
          ...Hs(PP)
        };
        var AP;
        const fP = Ls(RP),
          sP = ((PP, JP) => {
            for (let RP = 0; RP < PP.length; RP++) {
              const AP = PP[RP].findIndex((PP => "char" === PP.type && PP.char === JP));
              if (-1 !== AP) return {
                row: RP,
                col: AP
              }
            }
            return null
          })(fP, "q");
        this.padInput.reset(), this.setState({
          ...RP,
          focus: sP,
          preferredX: Gs(fP, sP)
        })
      }
      hide() {
        this.state.visible && (this.restoreInputMode(), this.padInput.reset(), this.setState(ps))
      }
      onFrame(PP) {
        if (this.releaseLostField()) return;
        const JP = document.activeElement;
        this.state.visible ? this.padInput.onVisibleFrame(PP) : (0, UP.l)(JP) && this.padInput.onHiddenFrame(PP, JP)
      }
      releaseLostField() {
        const PP = this.ownedField;
        return !(null === PP || PP.isConnected && document.activeElement === PP) && (this.ownedField = null, this.hide(), !0)
      }
      clearPendingChat() {
        window.clearTimeout(this.pendingChatTimeout), this.pendingChatInput = null
      }
      restoreInputMode() {
        const {
          target: PP
        } = this.state;
        PP && (null === this.savedInputMode ? PP.removeAttribute("inputmode") : PP.setAttribute("inputmode", this.savedInputMode), this.savedInputMode = null)
      }
    };
    var ms = RP(11127),
      Os = RP(4859);
    const rs = new Map(Mf.map((PP => {
        let {
          command: JP,
          action: RP
        } = PP;
        return [JP, RP]
      }))),
      Xs = {
        letters: "ABC",
        accents: "\xe0\xe9",
        symbols: "&123"
      },
      os = {
        chat: "controller:keyboardTargetChat",
        sign: "controller:keyboardTargetSign",
        nameTag: "controller:keyboardTargetNameTag",
        book: "controller:keyboardTargetBook",
        FI: "controller:keyboardTargetBookTitle"
      },
      Ns = PP => {
        const JP = (() => {
          const [, PP] = (0, cP.useReducer)((PP => PP + 1), 0);
          return PP
        })();
        (0, cP.useEffect)((() => {
          if (!PP) return;
          const RP = ["input", "select", "selectionchange", "keyup", "pointerup"];
          for (const fP of RP) PP.addEventListener(fP, JP);
          document.addEventListener("selectionchange", JP);
          const AP = new MutationObserver(JP);
          return AP.observe(PP, {
            attributeFilter: ["placeholder"]
          }), () => {
            AP.disconnect();
            for (const AP of RP) PP.removeEventListener(AP, JP);
            document.removeEventListener("selectionchange", JP)
          }
        }), [PP, JP])
      },
      cs = PP => {
        PP.preventDefault()
      },
      Fs = PP => {
        "mouse" !== PP.pointerType && PP.preventDefault()
      },
      ks = () => {
        var PP;
        const {
          t: JP
        } = (0, fP.A)(), RP = (() => {
          const [PP, JP] = (0, cP.useState)(Ws.getState());
          return (0, cP.useEffect)((() => Ws.subscribe((() => {
            JP(Ws.getState())
          }))), []), PP
        })(), AP = (0, vP.B)(), sP = (0, cP.useRef)(null);
        (0, jP.o)(), (0, vP.F)(), (0, cP.useEffect)((() => {
          const PP = Ws.install(),
            JP = null;
          return () => {
            PP(), null === JP || void 0 === JP || JP()
          }
        }), []);
        const SP = (0, ms.o)(),
          GP = RP.visible && "chat" === RP.kind ? RP.target : null;
        Ns(GP);
        const lP = null !== (PP = null === GP || void 0 === GP ? void 0 : GP.value) && void 0 !== PP ? PP : "",
          wP = (0, zs.b)(lP, lP.startsWith("/") ? (0, Os.f)() : [], zs.d.length),
          gP = lP.startsWith("/"),
          yP = gP ? zs.d.map(((PP, JP) => {
            var RP;
            return null !== (RP = wP[JP]) && void 0 !== RP ? RP : ""
          })) : SP;
        if ((0, cP.useEffect)((() => {
            Ws.editor.setPhraseRow(yP, gP)
          })), (0, cP.useEffect)((() => {
            const PP = sP.current;
            if (PP) return PP.addEventListener("touchstart", cs, {
              passive: !1
            }), () => {
              PP.removeEventListener("touchstart", cs)
            }
          }), [RP.visible]), !RP.visible) return null;
        const zP = Ls(RP),
          pP = Ss(zP),
          xP = PP => "char" === PP.type ? vs(PP.char, RP.page, RP.shift) : "phrase" === PP.type ? yP[PP.phraseIndex] : (PP => {
            switch (PP) {
              case "backspace":
                return "\u232b";
              case "shift":
                return "caps" === RP.shift ? "\u21ea" : "\u21e7";
              case "page":
              case "otherPage":
                return Xs[As(RP.page, RP.accentsFirst)[PP]];
              case "space":
                return JP("controller:keyboardSpace");
              case "caretLeft":
                return "\u2190";
              case "caretRight":
                return "\u2192";
              case "newline":
                return "\u21b5";
              case "submit":
                return JP("chat" === RP.kind ? "controller:keyboardSend" : "controller:keyboardDone");
              case "close":
                return "\u2715";
              case "channel":
                return "\u21c4"
            }
          })(PP.command),
          LP = PP => {
            Ws.editor.pressKey(PP)
          };
        return (0, qP.jsxs)("div", {
          ref: sP,
          className: kP()(iR.k, "top" === RP.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
            PadKeyboardMultiline: RP.target instanceof HTMLTextAreaElement
          }),
          style: {
            "--pad-keyboard-rows": zP.length,
            "--pad-keyboard-height": `${RP.maxHeightPx}px`
          },
          onPointerDown: Fs,
          onMouseDown: cs,
          children: [(0, qP.jsx)(qs, {
            target: RP.target,
            label: RP.kind ? JP(os[RP.kind]) : RP.target.placeholder || JP("controller:keyboardTargetText")
          }), (0, qP.jsx)("div", {
            className: "PadKeyboardRows",
            children: zP.map(((PP, JP) => (0, qP.jsx)("div", {
              className: kP()("PadKeyboardRow", {
                PadKeyboardPhraseRow: "phrase" === PP[0].type
              }),
              children: PP.map(((PP, fP) => {
                const sP = AP && RP.focus.row === JP && RP.focus.col === fP,
                  SP = "command" === PP.type ? rs.get(PP.command) : void 0;
                return (0, qP.jsx)("div", {
                  className: "PadKeyboardKeySlot",
                  style: {
                    width: PP.width / pP * 100 + "%"
                  },
                  children: (0, qP.jsxs)("div", {
                    className: kP()("PadKeyboardKey", {
                      PadKeyboardKeyFocused: sP,
                      PadKeyboardKeyCommand: "command" === PP.type,
                      PadKeyboardKeyPhrase: "phrase" === PP.type,
                      PadKeyboardKeyActive: "command" === PP.type && "shift" === PP.command && "off" !== RP.shift,
                      PadKeyboardKeySubmit: "command" === PP.type && "submit" === PP.command
                    }),
                    role: "button",
                    onClick: () => {
                      LP({
                        row: JP,
                        col: fP
                      })
                    },
                    onTouchEnd: PP => {
                      var RP, AP;
                      PP.preventDefault(), RP = PP.changedTouches[0], AP = PP.currentTarget.getBoundingClientRect(), RP && RP.clientX >= AP.left && RP.clientX <= AP.right && RP.clientY >= AP.top && RP.clientY <= AP.bottom && LP({
                        row: JP,
                        col: fP
                      })
                    },
                    children: [(0, qP.jsx)("span", {
                      className: "PadKeyboardKeyLabel",
                      children: xP(PP)
                    }), AP && SP && (0, qP.jsx)(Tf, {
                      className: "PadKeyboardKeyGlyph",
                      glyph: (0, IP.j)(SP)
                    })]
                  })
                }, fP)
              }))
            }, JP)))
          })]
        })
      },
      qs = PP => {
        let {
          target: JP,
          label: RP
        } = PP;
        Ns(JP);
        const AP = (0, cP.useRef)(null),
          fP = (0, cP.useRef)(null),
          sP = JP instanceof HTMLTextAreaElement;
        (0, cP.useLayoutEffect)((() => {
          const PP = AP.current,
            JP = fP.current;
          sP ? PP.scrollTop = JP.offsetTop - PP.clientHeight / 2 : PP.scrollLeft = JP.offsetLeft - PP.clientWidth / 2
        }));
        const {
          value: SP,
          start: GP,
          end: lP
        } = (0, UP.x)(JP), wP = "password" === JP.type ? "\u2022".repeat(SP.length) : SP;
        return (0, qP.jsxs)("div", {
          className: "PadKeyboardPreview",
          children: [(0, qP.jsx)("div", {
            className: "PadKeyboardPreviewLabel SmallTextBold",
            children: RP
          }), (0, qP.jsxs)("div", {
            ref: AP,
            className: kP()("PadKeyboardPreviewText", {
              PadKeyboardPreviewMultiline: sP
            }),
            children: [(0, qP.jsx)("span", {
              children: wP.slice(0, GP)
            }), (0, qP.jsx)("span", {
              ref: fP,
              className: "PadKeyboardCaret"
            }), GP !== lP && (0, qP.jsx)("span", {
              className: "PadKeyboardPreviewSelection",
              children: wP.slice(GP, lP)
            }), (0, qP.jsx)("span", {
              children: wP.slice(lP)
            }), 0 === wP.length && JP.placeholder && JP.placeholder !== RP && (0, qP.jsx)("span", {
              className: "PadKeyboardPreviewPlaceholder",
              children: JP.placeholder
            })]
          })]
        })
      };
    var es = RP(1725),
      ds = RP(5589);
    const Ks = function() {
        for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
        return JP.map(IP.j)
      },
      Bs = (PP, JP) => {
        const RP = QR(PP);
        return RP ? [{
          glyphs: [RP],
          labelKey: JP
        }] : []
      },
      Qs = [".BottomMiddleElements", ".BottomLeftElements > *", ".BottomRightElements > *", ".MiddleTextBottom .MiddleText"],
      Cs = "--pad-hint-bar-clearance",
      Ms = "[data-pad-hint-bar-avoid]",
      Us = PP => {
        const JP = [];
        for (const RP of PP)(0, EP.p)(RP) && JP.push(RP.getBoundingClientRect());
        return JP
      },
      ts = PP => {
        if (!PP) return null;
        const JP = IA(),
          RP = JP ? Us(((PP, JP) => {
            const RP = PP.closest(Ms);
            return RP ? [RP] : ("popup" === JP ? document : PP).querySelectorAll(Ms)
          })(JP.root, JP.layer.kind)) : [],
          AP = !JP || JP.root.hasAttribute("data-pad-shows-hud");
        if (((0, ds.j)(null === JP || void 0 === JP ? void 0 : JP.layer.kind, (0, ds.l)()) || AP) && RP.push(...Us(document.querySelectorAll(Qs.join(",")))), 0 === RP.length) return null;
        const {
          width: fP,
          height: sP
        } = PP.getBoundingClientRect(), SP = window.innerHeight - 8, GP = (0, ds.p)(SP, {
          width: fP,
          height: sP
        }, window.innerWidth / 2, RP, 8);
        return GP === SP ? null : Math.round(window.innerHeight - GP)
      },
      bs = PP => {
        const JP = document.documentElement.style,
          RP = PP ? `${Math.round(window.innerHeight-PP.getBoundingClientRect().top)}px` : "";
        JP.getPropertyValue(Cs) !== RP && (RP ? JP.setProperty(Cs, RP) : JP.removeProperty(Cs))
      },
      Vs = () => {
        const {
          t: PP
        } = (0, fP.A)(), {
          hideButtonHints: JP
        } = (0, jP.o)(), RP = (0, vP.B)(), [AP, sP] = (0, cP.useState)(!1), [SP, wP] = (0, cP.useState)([]), [zP, pP] = (0, cP.useState)(null), xP = (0, cP.useRef)(null), LP = (0, cP.useRef)(null);
        (0, xf.h)(Ds.d, (PP => {
          sP(PP)
        })), (0, xf.h)(ds.m, (() => {
          var PP;
          null === (PP = LP.current) || void 0 === PP || PP.call(LP)
        }));
        const HP = RP && !JP && !AP;
        return (0, cP.useEffect)((() => {
          if (!HP) return;
          let PP = null;
          const JP = () => {
            const JP = (() => {
                var PP;
                const JP = gP.d.getActiveConsumerName(),
                  RP = (0, ds.h)();
                if (RP) {
                  const PP = (0, IP.j)(RP),
                    JP = "emoteWheel" === RP && "wheel" === (0, jP.k)().emoteButton || !(0, yP.F)(gP.d.getLastFrame().values, PP) ? {
                      glyphs: Ks("menuConfirm"),
                      labelKey: "controller:menusSelect"
                    } : {
                      glyphs: [PP],
                      labelKey: "controller:wheelReleaseToPick"
                    };
                  return [{
                    glyphs: [(0, IP.C)(PP)],
                    labelKey: "controller:wheelChoose"
                  }, JP, {
                    glyphs: Ks("menuBack"),
                    labelKey: "controller:wheelClose"
                  }]
                }
                const AP = IA();
                if (!AP || "focus" !== JP && "cursor" !== JP) return (0, ds.d)(IP.j);
                const fP = [],
                  sP = {
                    glyphs: Ks("menuBack"),
                    labelKey: "controller:menusBack"
                  },
                  SP = (0, QP.v)(AP.root),
                  GP = SP ? !(0, EP.u)(SP) : Boolean(AP.layer.close),
                  wP = !SP && AP.layer.closeLabelKey ? AP.layer.closeLabelKey : sP.labelKey,
                  vP = GP ? [{
                    ...sP,
                    labelKey: wP
                  }] : [],
                  zP = OR(AP.layer.kind) ? [{
                    glyphs: Ks("chat"),
                    labelKey: "controller:menusQuickChat"
                  }] : [];
                if ("cursor" === JP) return fP.push({
                  glyphs: Ks("menuConfirm"),
                  labelKey: "controller:menusClick"
                }), fP.push({
                  glyphs: Ks("menuSecondary"),
                  labelKey: "controller:menusRightClick"
                }), fP.push(...vP), fP.push(...zP), fP.push({
                  glyphs: ["RightStick"],
                  labelKey: "controller:menusScroll"
                }), aA() && fP.push({
                  glyphs: Ks("menuToggleCursor"),
                  labelKey: "controller:menusFocusMode"
                }), fP;
                const pP = uA.getFocused();
                pP && (0, OA.d)(pP) ? fP.push({
                  glyphs: ["Left", "Right"],
                  labelKey: "controller:menusAdjust"
                }) : pP && (0, QP.B)(pP) ? fP.push({
                  glyphs: [],
                  labelKey: "controller:menusUseMouse"
                }) : fP.push({
                  glyphs: Ks("menuConfirm"),
                  labelKey: "controller:menusSelect"
                });
                const xP = pP ? null === (PP = jR(pP)) || void 0 === PP ? void 0 : PP.dataset.padSecondary : void 0;
                xP && fP.push({
                  glyphs: Ks("menuSecondary"),
                  labelKey: xP
                }), fP.push(...null !== pP && void 0 !== pP && pP.closest("[data-pad-friends-column]") ? [sP] : vP), fP.push(...zP);
                const LP = "home" === AP.layer.kind;
                UR(AP.root) || !cR(AP.root) && !tR(AP) ? LP && fP.push({
                  glyphs: Ks("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusRows"
                }) : fP.push({
                  glyphs: Ks("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusTabs"
                }), LP && (fP.push(...Bs("inventory", "controller:menusFriends")), xP || fP.push({
                  glyphs: Ks("menuSecondary"),
                  labelKey: "controller:menusSearch"
                }), fP.push(...Bs("pause", "controller:menusSettings")), fP.push(...Bs("leaderboard", "controller:menusNotifications")));
                const HP = lP.e.get("openEverythingMenuName");
                return "inGame" === lP.e.get("gameState") && "popup" !== AP.layer.kind && null !== HP && ((0, lR.k)(HP) ? fP.push(...Bs("leaderboard", "controller:menusClose")) : HP !== GR.r.LOBBY_LEADERBOARD && fP.push(...Bs("leaderboard", "controller:menusLobby"))), fP.push({
                  glyphs: Ks("menuToggleCursor"),
                  labelKey: "controller:menusCursorMode"
                }), fP
              })(),
              RP = ts(xP.current),
              AP = ((PP, JP) => `${PP.map((PP=>`${PP.glyphs.join("+")}:${PP.labelKey}`)).join("|")}@${JP}`)(JP, RP);
            AP !== PP && (PP = AP, (0, GP.unstable_batchedUpdates)((() => {
              wP(JP), pP(RP)
            }))), bs(xP.current)
          };
          JP(), LP.current = JP;
          const RP = requestAnimationFrame(JP),
            AP = setInterval(JP, 150);
          return () => {
            LP.current = null, cancelAnimationFrame(RP), clearInterval(AP), bs(null)
          }
        }), [HP]), (0, cP.useLayoutEffect)((() => {
          if (!HP) return;
          if (0 === SP.length) return void bs(null);
          const PP = ts(xP.current);
          PP === zP ? bs(xP.current) : pP(PP)
        }), [HP, SP, zP]), HP && 0 !== SP.length ? (0, qP.jsx)("div", {
          ref: xP,
          className: "PadButtonHintBar SmallTextBold",
          style: null === zP ? void 0 : {
            bottom: zP
          },
          "aria-hidden": !0,
          children: SP.map((JP => (0, qP.jsxs)("div", {
            className: "PadButtonHint",
            children: [JP.glyphs.map((PP => (0, qP.jsx)(Tf, {
              glyph: PP,
              className: "PadButtonHintGlyph"
            }, PP))), (0, qP.jsx)("span", {
              children: PP(JP.labelKey)
            })]
          }, JP.labelKey)))
        }) : null
      };
    var Es = RP(2169);
    const us = [EP.c, "label", "[data-pad-slider]"].join(","),
      PS = "data-pad-cursor-probe",
      JS = PP => {
        var JP;
        const RP = (PP => {
          const JP = [];
          for (let AP = PP; AP && AP !== document.body && AP !== document.documentElement && (JP.push(AP), !(JP.length > 8)); AP = AP.parentElement);
          const RP = document.documentElement.classList.contains(vP.r) ? JP[JP.length - 1] : void 0;
          null === RP || void 0 === RP || RP.setAttribute(PS, "");
          try {
            return JP.map((PP => ({
              element: PP,
              cursor: getComputedStyle(PP).cursor
            })))
          } finally {
            null === RP || void 0 === RP || RP.removeAttribute(PS)
          }
        })(PP);
        if ("pointer" !== (null === (JP = RP[0]) || void 0 === JP ? void 0 : JP.cursor)) return null;
        let AP = 0;
        for (; AP + 1 < RP.length && "pointer" === RP[AP + 1].cursor;) AP++;
        return RP[AP].element
      },
      RS = (PP, JP, RP, AP) => {
        const fP = AP.root.contains(PP) ? AP.root : null;
        for (let sP = PP; sP && sP !== document.body && sP !== document.documentElement; sP = sP.parentElement) {
          if (sP instanceof HTMLElement && YP(sP, JP) && rP(sP, JP, RP)) return sP;
          if (sP === fP) break
        }
        return "home" === AP.layer.kind || "gamePage" === AP.layer.kind ? ((PP, JP) => {
          const RP = document.scrollingElement;
          return RP instanceof HTMLElement && ![document.documentElement, document.body].some((JP => {
            const RP = getComputedStyle(JP),
              AP = "y" === PP ? RP.overflowY : RP.overflowX;
            return "hidden" === AP || "clip" === AP
          })) && rP(RP, PP, JP) ? RP : null
        })(JP, RP) : null
      };
    const AS = new class {
        constructor() {
          this.state = {
            x: 0,
            y: 0,
            speedRamp: 0
          }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this.confirmRepeat = (0, zP.c)(yP.q), this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.layerRoot = null, this.layerOrder = 0, this.layerPoints = new WeakMap, this.page = null, this.pendingPageStart = null
        }
        install() {
          const PP = gP.d.register({
              name: "cursor",
              isActive: () => "cursor" === YA(),
              onFrame: PP => {
                this.onFrame(PP)
              },
              onDeactivate: () => {
                this.deactivate()
              },
              wakePressActs: PP => (0, gP.h)(PP) || PP === (0, IP.j)("menuConfirm") && (0, QP.E)((0, vP.b)())
            }),
            JP = (0, RA.j)((PP => {
              const JP = PP.getRoot();
              JP && this.layerPoints.delete(JP), JP === this.layerRoot && (this.layerRoot = null)
            })),
            RP = wP.m.subscribe("appManagerUpdated|activeInputDevice", (PP => {
              "gamepad" !== PP && this.active && !this.hidden && this.hide()
            }));
          return () => {
            PP(), JP(), wP.m.unsubscribe(RP), this.deactivate()
          }
        }
        getHighlighted() {
          return this.isVisible() ? this.interactive : null
        }
        isVisible() {
          return this.active && !this.hidden && (0, vP.j)()
        }
        getPoint() {
          return {
            x: this.state.x,
            y: this.state.y
          }
        }
        hide() {
          this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.lg()
        }
        activate(PP) {
          this.active = !0, this.hidden = !1;
          const JP = DA();
          !JP || JP.root && JP.root !== PP.root ? this.jumpTo(this.hasPosition ? this.getPoint() : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          }) : (this.setLayer(PP), this.jumpTo(JP.point))
        }
        jumpTo(PP) {
          this.state = {
            x: PP.x,
            y: PP.y,
            speedRamp: 0
          }, this.hasPosition = !0, this.lastHitTestMs = -1 / 0
        }
        deactivate() {
          this.active && (this.active = !1, this.page = null, this.pendingPageStart = null, this.cancelPress(), this.clearHover(), this.draggedSlider = null, this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.lg())
        }
        onFrame(PP) {
          const JP = IA();
          if (!JP) return;
          if (this.active || this.activate(JP), this.followPage(JP)) return;
          this.followLayer(JP);
          const RP = PP.wokeDevice ? (0, vP.b)() : null;
          if (RP && this.jumpTo(RP), !(0, vP.j)()) return void this.hide();
          const AP = (0, IP.j)("menuToggleCursor");
          if (PP.wasPressed(AP)) return gP.d.consumeButton(AP), void nA(this.getHandoff(null));
          if (this.handBackToFocus(PP)) return;
          const fP = (0, IP.j)("menuConfirm"),
            sP = (0, IP.j)("menuSecondary");
          if (PP.wasPressed((0, IP.j)("menuBack"))) return (0, QP.h)(JP.root) || (0, QP.f)(JP.root) || gA(), void this.lg();
          if (ER(null, PP, JP)) return PP.wasReleased(fP) && this.press && (this.updateHit(!1), this.updateConfirm(PP, fP)), void this.lg();
          if (document.pointerLockElement) return void this.hide();
          const SP = iA() ? {
              x: 0,
              y: 0
            } : (PP => {
              const JP = (PP, JP) => (PP ? 1 : 0) - (JP ? 1 : 0);
              return {
                x: JP(PP.isHeld("Right"), PP.isHeld("Left")),
                y: JP(PP.isHeld("Down"), PP.isHeld("Up"))
              }
            })(PP),
            GP = (0, jP.k)().moveDeadzone,
            lP = ((PP, JP) => {
              const RP = (0, yP.i)(PP, ZP(JP));
              return Math.hypot(RP.x, RP.y)
            })(PP.leftStick, GP) > 0 || 0 !== SP.x || 0 !== SP.y;
          if (this.hidden) {
            const JP = PP.wasPressed(fP),
              RP = PP.wasPressed(sP);
            if (!lP && !TP(PP.rightStick) && !JP && !RP && !PP.wokeDevice) return void this.lg();
            if (this.hidden = !1, this.updateHit(!1), JP || RP) return JP && (this.press = {
              kind: "ignored"
            }, PP.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.lg()
          }
          this.movePendingPageStart(lP);
          const wP = this.getPoint();
          this.state = DP(this.state, {
            stick: PP.leftStick,
            moveDeadzone: GP,
            dpad: SP,
            dtMs: PP.dtMs,
            cursorSpeedPercent: (0, jP.k)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: this.getAssistContext()
          });
          const zP = this.state.x !== wP.x || this.state.y !== wP.y,
            pP = [fP, sP].some((JP => PP.wasPressed(JP) || PP.wasReleased(JP)));
          (zP || pP || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(zP), this.updateConfirm(PP, fP), this.updateSecondary(PP, sP), this.updateScroll(PP, JP), this.lg()
        }
        followPage(PP) {
          const JP = "home" === PP.layer.kind || "gamePage" === PP.layer.kind,
            RP = this.page;
          if (this.page = JP ? {
              key: (0, RA.p)(PP.layer),
              root: PP.root
            } : null, !this.page || !RP || RP.root !== PP.root || RP.key === this.page.key) return !1;
          if (this.cancelPress(), this.secondaryArmed = !1, this.setLayer(PP), "hybrid" === ZA()) return xA = null, zA = null, LA.lock(), !0;
          const {
            key: AP
          } = this.page;
          return this.pendingPageStart = {
            root: PP.root,
            key: AP,
            returning: uA.notePageEnteredByCursor(AP),
            enteredAtMs: performance.now()
          }, !1
        }
        movePendingPageStart(PP) {
          const JP = this.pendingPageStart;
          if (!JP) return;
          if (PP || JP.root !== this.layerRoot) return void(this.pendingPageStart = null);
          const RP = JP.returning ? uA.recallStop(JP.root, JP.key) : null;
          if (!RP && JP.returning && performance.now() - JP.enteredAtMs < 1e3) return;
          const AP = null !== RP && void 0 !== RP ? RP : uA.pickInitial(JP.root, {
            includeDisabled: !0,
            waitForContent: !0,
            enteredAtMs: JP.enteredAtMs
          });
          AP && (this.pendingPageStart = null, this.jumpTo((0, QP.z)(AP)))
        }
        setLayer(PP) {
          this.layerRoot = PP.root, this.layerOrder = PP.order
        }
        followLayer(PP) {
          var JP;
          if (PP.root === this.layerRoot) return;
          null !== (JP = this.layerRoot) && void 0 !== JP && JP.isConnected && this.layerPoints.set(this.layerRoot, this.getPoint()), this.cancelPress(), this.draggedSlider = null, this.secondaryArmed = !1;
          const RP = this.layerPoints.get(PP.root),
            AP = RP && PP.order <= this.layerOrder ? RP : uA.getLayerStartPoint(PP.root);
          this.setLayer(PP), this.jumpTo(AP)
        }
        getHandoff(PP) {
          var JP;
          return {
            point: this.getPoint(),
            element: null !== (JP = this.interactive) && void 0 !== JP ? JP : this.findDraggedSliderNearby(),
            direction: PP
          }
        }
        findDraggedSliderNearby() {
          const PP = this.draggedSlider;
          if (null === PP || void 0 === PP || !PP.isConnected) return null;
          const JP = PP.getBoundingClientRect(),
            {
              y: RP
            } = this.getPoint();
          return RP >= JP.top - 40 && RP <= JP.bottom + 40 ? PP : null
        }
        handBackToFocus(PP) {
          if (!iA()) return !1;
          const JP = yP.y.find((JP => PP.wasPressed(JP)));
          return !!JP && (RP = this.getHandoff(JP), xA = vA(RP), zA = null, LA.lock(), gP.d.handOffHeldInput(), !0);
          var RP
        }
        getAssistContext() {
          const PP = this.interactive;
          if (null === PP || void 0 === PP || !PP.isConnected) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const JP = PP.getBoundingClientRect();
          if (JP.width > .4 * window.innerWidth || JP.height > .4 * window.innerHeight) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const RP = (0, jP.k)().cursorMagnetism && !(0, Es.d)(PP) && !PP.closest("[data-pad-slider]"),
            AP = this.magnet && this.magnet !== PP && this.magnet.isConnected ? this.magnet.getBoundingClientRect() : JP;
          return {
            overInteractive: !0,
            magnetTarget: RP ? {
              x: AP.left + AP.width / 2,
              y: AP.top + AP.height / 2
            } : null
          }
        }
        updateHit(PP) {
          this.lastHitTestMs = performance.now();
          const JP = this.getPoint(),
            RP = document.elementFromPoint(JP.x, JP.y),
            AP = RP && !(0, xP.p)(RP) && (PP => {
              var JP;
              const RP = IA();
              return !(RP && !RP.root.contains(PP) && !PP.closest(".tooltip-container")) || !(null !== (JP = document.getElementById("root")) && void 0 !== JP && JP.contains(PP))
            })(RP) ? RP : null;
          if (AP !== this.hit) return (0, QP.l)(this.hit, AP, JP), this.hit = AP, void this.setInteractive(AP ? (PP => {
            const JP = PP.closest(us);
            if (JP) {
              var RP, AP;
              const PP = null !== (RP = null === (AP = JP.parentElement) || void 0 === AP ? void 0 : AP.closest("[data-pad-focusable]")) && void 0 !== RP ? RP : JP;
              return (0, EP.u)(PP) ? {
                element: null,
                magnet: null
              } : {
                element: PP,
                magnet: JP
              }
            }
            const fP = JS(PP);
            return {
              element: fP,
              magnet: fP
            }
          })(AP) : {
            element: null,
            magnet: null
          });
          PP && AP && (0, QP.l)(AP, AP, JP)
        }
        setInteractive(PP) {
          let {
            element: JP,
            magnet: RP
          } = PP;
          this.interactive = JP, this.magnet = RP
        }
        clearHover() {
          this.hit && (0, QP.l)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
            element: null,
            magnet: null
          })
        }
        beginPress() {
          const PP = this.hit;
          if (!PP || (0, QP.B)(PP)) return {
            kind: "ignored"
          };
          const JP = (0, OA.d)(PP),
            RP = PP.closest("[data-pad-slider]");
          return JP && RP ? {
            kind: "slider",
            slider: RP,
            adjuster: JP
          } : ((0, QP.o)(PP, this.getPoint()), {
            kind: "pointer",
            target: PP
          })
        }
        applySliderFraction(PP) {
          var JP;
          const RP = PP.slider.getBoundingClientRect(),
            AP = RP.height > RP.width,
            fP = null === (JP = PP.slider.querySelector("[data-pad-slider-handle]")) || void 0 === JP ? void 0 : JP.getBoundingClientRect(),
            sP = fP ? AP ? fP.height : fP.width : 0,
            SP = (AP ? RP.height : RP.width) - sP;
          if (SP <= 0) return;
          const GP = AP ? RP.bottom - sP / 2 - this.state.y : this.state.x - RP.left - sP / 2;
          PP.adjuster.setFraction(Math.max(0, Math.min(1, GP / SP)))
        }
        updateConfirm(PP, JP) {
          PP.wasPressed(JP) && (this.press = PP.wokeDevice ? {
            kind: "ignored"
          } : this.beginPress(), this.draggedSlider = "slider" === this.press.kind ? this.press.slider : null, this.beginRepeat());
          const RP = this.press;
          if (!RP) return;
          if (PP.isHeld(JP)) return "slider" === RP.kind && this.applySliderFraction(RP), void this.updateRepeat();
          this.press = null;
          const AP = this.repeated;
          if (this.endRepeat(), !PP.wasReleased(JP)) return void this.endPressWithoutClick(RP);
          const fP = this.getPoint(),
            sP = this.hit;
          if ("slider" === RP.kind && RP.adjuster.endDrag(), "pointer" === RP.kind) {
            const PP = null !== sP && void 0 !== sP ? sP : RP.target.isConnected ? RP.target : null;
            PP && (0, QP.s)(PP, fP);
            const JP = sP && RP.target.isConnected && !AP ? ((PP, JP) => {
              for (let RP = PP; RP; RP = RP.parentElement)
                if (RP.contains(JP)) return RP;
              return null
            })(RP.target, sP) : null;
            JP && (uA.noteCursorActivation(JP), (0, xP.h)(JP, new MouseEvent("click", (0, QP.N)(fP, 0, 0))), (0, QP.g)(JP), (0, QP.J)(JP) && (0, QP.H)(JP))
          }
        }
        beginRepeat() {
          var PP, JP, RP;
          const AP = null !== (PP = null === (JP = this.hit) || void 0 === JP ? void 0 : JP.closest("[data-pad-repeat]")) && void 0 !== PP ? PP : null;
          this.repeatStop = AP, this.repeatKey = null !== (RP = null === AP || void 0 === AP ? void 0 : AP.getAttribute("data-pad-repeat")) && void 0 !== RP ? RP : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
        }
        updateRepeat() {
          const PP = this.repeatStop;
          if (!PP) return;
          const JP = this.hit;
          PP.isConnected && !(0, EP.u)(PP) && PP.getAttribute("data-pad-repeat") === this.repeatKey && JP && PP.contains(JP) ? PP.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, uA.noteCursorActivation(PP), (0, xP.h)(PP, new MouseEvent("click", (0, QP.N)(this.getPoint(), 0, 0)))) : this.repeatStop = null
        }
        endRepeat() {
          this.repeatStop = null, this.repeated = !1
        }
        endPressWithoutClick(PP) {
          "slider" === PP.kind && PP.adjuster.endDrag(), "pointer" === PP.kind && PP.target.isConnected && (0, QP.s)(PP.target, this.getPoint())
        }
        cancelPress() {
          this.endRepeat(), this.press && (this.endPressWithoutClick(this.press), this.press = null)
        }
        updateSecondary(PP, JP) {
          PP.wasPressed(JP) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !PP.isHeld(JP) && (this.secondaryArmed = !1, PP.wasReleased(JP) && this.hit && (0, QP.j)(this.hit, this.getPoint(), 2))
        }
        updateScroll(PP, JP) {
          const RP = hP(PP.rightStick, PP.dtMs);
          if (0 === RP.x && 0 === RP.y) return void(this.scrollRemainder = {
            x: 0,
            y: 0
          });
          this.scrollRemainder = {
            x: this.scrollRemainder.x + RP.x,
            y: this.scrollRemainder.y + RP.y
          };
          const AP = Math.trunc(this.scrollRemainder.x),
            fP = Math.trunc(this.scrollRemainder.y);
          this.scrollRemainder = {
            x: this.scrollRemainder.x - AP,
            y: this.scrollRemainder.y - fP
          };
          const sP = this.hit;
          if (!sP) return;
          let SP = !1;
          if (0 !== fP) {
            const PP = RS(sP, "y", fP > 0 ? 1 : -1, JP);
            PP && (PP.scrollBy({
              top: fP,
              behavior: "instant"
            }), SP = !0)
          }
          if (0 !== AP) {
            const PP = RS(sP, "x", AP > 0 ? 1 : -1, JP);
            PP && (PP.scrollBy({
              left: AP,
              behavior: "instant"
            }), SP = !0)
          }
          SP && (this.lastHitTestMs = -1 / 0)
        }
        lg() {
          MP.set({
            x: this.state.x,
            y: this.state.y,
            visible: this.isVisible(),
            pressed: null !== this.press && "ignored" !== this.press.kind
          })
        }
      },
      fS = () => {
        const PP = (0, cP.useMemo)((() => new KP), []),
          JP = (0, vP.B)();
        return (0, cP.useEffect)((() => {
          if (!JP) return;
          let RP = 0,
            AP = {
              of: null,
              atMs: 0,
              list: []
            };
          const fP = document.getElementsByClassName(WA),
            sP = PP => {
              for (const JP of [...fP]) JP !== PP && JP.classList.remove(WA)
            },
            SP = () => {
              var JP;
              RP = requestAnimationFrame(SP);
              const fP = (() => {
                const PP = uA.getFocused();
                if (uA.isActive() && null !== PP && void 0 !== PP && PP.isConnected) return PP;
                const JP = AS.getHighlighted();
                return null !== JP && void 0 !== JP && JP.isConnected ? JP : null
              })();
              sP(fP), fP && !fP.classList.contains(WA) && fP.classList.add(WA);
              const GP = null !== (JP = null === fP || void 0 === fP ? void 0 : fP.closest("[data-pad-reticle-box]")) && void 0 !== JP ? JP : fP;
              PP.show(GP ? ((PP, JP) => {
                let RP = PP.left,
                  AP = PP.top,
                  fP = PP.right,
                  sP = PP.bottom;
                for (const SP of JP) {
                  if (!SP) continue;
                  const PP = oP(SP);
                  RP = Math.max(RP, PP.left), AP = Math.max(AP, PP.top), fP = Math.min(fP, PP.right), sP = Math.min(sP, PP.bottom)
                }
                return fP <= RP || sP <= AP ? null : {
                  left: RP,
                  top: AP,
                  width: fP - RP,
                  height: sP - AP
                }
              })(GP.getBoundingClientRect(), (PP => {
                const JP = performance.now();
                return (AP.of !== PP || JP - AP.atMs > 500) && (AP = {
                  of: PP,
                  atMs: JP,
                  list: [iP(PP, "y"), iP(PP, "x")]
                }), AP.list
              })(GP)) : null)
            };
          return RP = requestAnimationFrame(SP), () => {
            cancelAnimationFrame(RP), sP(null), PP.hide()
          }
        }), [JP, PP]), (0, qP.jsx)(BP, {
          placer: PP,
          className: "PadFocusRing"
        })
      },
      sS = (PP, JP) => {
        PP.style.transform = `translate3d(${JP.x}px, ${JP.y}px, 0)`, PP.classList.toggle("Visible", JP.visible), PP.classList.toggle("Pressed", JP.pressed)
      },
      SS = () => {
        const PP = (0, cP.useRef)(null);
        return (0, cP.useEffect)((() => {
          const JP = MP.subscribe((JP => {
            PP.current && sS(PP.current, JP)
          }));
          return PP.current && sS(PP.current, MP.get()), JP
        }), []), (0, qP.jsx)("div", {
          ref: PP,
          className: "PadCursorView",
          "aria-hidden": "true",
          children: (0, qP.jsx)("div", {
            className: "PadCursorGlyph",
            children: "+"
          })
        })
      },
      GS = [{
        id: "google-consent",
        find: () => document.querySelector(".fc-consent-root"),
        startSelectors: [".fc-cta-do-not-consent", ".fc-cta-manage-options"]
      }],
      lS = "PadOverThirdParty",
      wS = new Set(GS.map((PP => PP.id))),
      IS = () => {
        const PP = GS.map((PP => {
            let {
              id: JP,
              find: RP,
              startSelectors: AP
            } = PP;
            return (0, RA.l)({
              id: JP,
              kind: "popup",
              getRoot: () => {
                const PP = RP(),
                  JP = PP ? ((PP, JP) => {
                    var RP;
                    for (const AP of JP) {
                      const JP = PP.querySelector(AP);
                      if (JP) return JP
                    }
                    return null !== (RP = [...PP.querySelectorAll("button")].find((PP => !PP.matches(".fc-cta-consent")))) && void 0 !== RP ? RP : null
                  })(PP, AP) : null;
                if (PP && JP && !JP.hasAttribute("data-pad-default-focus")) {
                  for (const JP of PP.querySelectorAll("[data-pad-default-focus]")) JP.removeAttribute("data-pad-default-focus");
                  for (const JP of PP.querySelectorAll("[data-pad-hint-bar-avoid]")) JP.removeAttribute("data-pad-hint-bar-avoid");
                  JP.setAttribute("data-pad-default-focus", ""), ((PP, JP) => {
                    let RP = PP;
                    for (let AP = PP.parentElement; AP && JP.contains(AP) && !(AP.getBoundingClientRect().height >= window.innerHeight / 2); AP = AP.parentElement) RP = AP;
                    return RP
                  })(JP, PP).setAttribute("data-pad-hint-bar-avoid", "")
                }
                return PP
              },
              close: null,
              memoryKey: null
            })
          })),
          JP = document.documentElement,
          RP = SP.g.onFrame((() => {
            const PP = (0, vP.j)() ? IA() : null,
              RP = !!PP && (AP = PP.layer, wS.has(AP.id));
            var AP;
            JP.classList.contains(lS) !== RP && JP.classList.toggle(lS, RP)
          }));
        return () => {
          for (const JP of PP) JP();
          RP(), JP.classList.remove(lS)
        }
      },
      gS = "PadLargePointer",
      jS = () => {
        (0, cP.useEffect)((() => {
          const PP = (0, xP.n)(document.body),
            JP = uA.install(),
            RP = AS.install(),
            AP = IS();
          return () => {
            PP(), JP(), RP(), AP()
          }
        }), []);
        const {
          largePointer: PP
        } = (0, jP.o)(), JP = (0, es.s)() && PP;
        return (0, cP.useEffect)((() => {
          if (JP) return document.documentElement.classList.add(gS), () => {
            document.documentElement.classList.remove(gS)
          }
        }), [JP]), (0, GP.createPortal)((0, qP.jsxs)(qP.Fragment, {
          children: [(0, qP.jsx)(Vs, {}), (0, qP.jsx)(fS, {}), (0, qP.jsx)(SS, {})]
        }), document.body)
      };
    var vS = RP(11134),
      yS = RP(11164),
      zS = RP(11139);
    RP(11166);
    const pS = (PP, JP) => {
        const [RP, AP] = (0, cP.useState)(!1), [fP, sP] = (0, cP.useState)(null), SP = (0, cP.useRef)(null), GP = (0, cP.useCallback)((PP => {
          SP.current = PP, sP(PP)
        }), []), lP = (0, cP.useCallback)((() => {
          AP(!1), GP(null)
        }), [GP]), IP = (0, cP.useCallback)((() => {
          AP(!0)
        }), []), gP = (0, cP.useCallback)(((PP, JP) => {
          GP((0, zS.G)(PP, JP, SP.current))
        }), [GP]);
        (0, cP.useLayoutEffect)((() => (JP(RP), (0, ds.t)(PP, RP), wP.m.lg(ds.m), () => {
          JP(!1), (0, ds.t)(PP, !1), wP.m.lg(ds.m)
        })), [RP, PP, JP]), (0, xf.h)("appManagerUpdated|activeInputDevice", (PP => {
          "gamepad" !== PP && lP()
        })), (0, xf.h)("appManagerUpdated|gameState", (PP => {
          "inGame" !== PP && lP()
        }));
        const jP = () => {
          (0, lR.n)() && lP()
        };
        return (0, xf.h)("appManagerUpdated|openEverythingMenuName", jP), (0, xf.h)("appManagerUpdated|openInGameMenuName", jP), {
          open: RP,
          picked: fP,
          pickedRef: SP,
          show: IP,
          aim: gP,
          close: lP
        }
      },
      xS = PP => {
        let {
          className: JP,
          slotCount: RP,
          picked: AP,
          slotLabel: fP,
          renderSlot: sP,
          centre: SP
        } = PP;
        const GP = Array.from({
          length: RP
        }, ((PP, JP) => JP));
        return (0, qP.jsx)("div", {
          className: kP()("EmoteWheelOverlay PadRadialWheel", JP),
          children: (0, qP.jsxs)("div", {
            className: "EmoteWheel",
            style: {
              width: 2 * zS.v + "rem",
              height: 2 * zS.v + "rem"
            },
            children: [(0, qP.jsxs)("svg", {
              className: "EmoteWheelSvg",
              viewBox: `0 0 ${zS.p} ${zS.p}`,
              children: [GP.map((PP => (0, qP.jsx)("path", {
                d: (0, zS.y)(PP, RP, zS.g, zS.i, zS.m),
                className: kP()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: PP === AP
                }),
                "aria-label": fP(PP)
              }, PP))), (0, qP.jsx)("circle", {
                className: "EmoteWheelOuterRing",
                cx: zS.g,
                cy: zS.g,
                r: zS.m
              }), (0, qP.jsx)("circle", {
                className: "EmoteWheelInnerRing",
                cx: zS.g,
                cy: zS.g,
                r: zS.i
              }), null !== AP && (0, qP.jsx)("path", {
                className: "EmoteWheelWedgeOutline",
                d: (0, zS.y)(AP, RP, zS.g, zS.i, zS.m)
              })]
            }), GP.map((PP => {
              const JP = (0, zS.B)(PP, RP);
              return (0, qP.jsx)("div", {
                className: kP()("PadRadialWheelSlot SmallTextBold", {
                  PadRadialWheelSlotPicked: PP === AP
                }),
                style: {
                  left: `calc(50% + ${zS.d*Math.cos(JP)}rem)`,
                  top: `calc(50% + ${zS.d*Math.sin(JP)}rem)`
                },
                "aria-hidden": !0,
                children: sP(PP)
              }, PP)
            })), (0, qP.jsx)("div", {
              className: "EmoteWheelHint SmallTextBold",
              children: SP
            })]
          })
        })
      },
      LS = zs.d.length,
      HS = () => {
        const {
          t: PP
        } = (0, fP.A)(), JP = pS("chat", mR.r), RP = (0, ms.o)();
        return (0, xf.h)(mR.q, (() => {
          JP.open || (0, vS.i)() || (0, yS.o)() || "inGame" !== lP.e.get("gameState") || (0, lR.n)() || !(0, iR.b)() || JP.show()
        })), (0, xf.h)(mR.i, (PP => {
          JP.open && JP.aim(PP, LS)
        })), (0, xf.h)(mR.n, (() => {
          var PP;
          if (!JP.open) return;
          const AP = JP.pickedRef.current;
          null !== AP ? zs.f.claim(performance.now()) && (JP.close(), null === (PP = (0, iR.b)()) || void 0 === PP || PP.sendLine(RP[AP])) : JP.close()
        })), (0, xf.h)(mR.l, JP.close), JP.open ? (0, qP.jsx)(xS, {
          className: "QuickChatWheel",
          slotCount: LS,
          picked: JP.picked,
          slotLabel: PP => RP[PP],
          renderSlot: PP => RP[PP],
          centre: null !== JP.picked ? RP[JP.picked] : PP("controller:quickChatPick")
        }) : null
      },
      ZS = () => {
        const {
          t: PP
        } = (0, fP.A)(), JP = pS("actionButton", yS.r), [RP, AP] = (0, cP.useState)([]);
        if ((0, xf.h)(yS.i, (PP => {
            JP.open || (0, vS.i)() || (0, mR.e)() || "inGame" !== lP.e.get("gameState") || (0, lR.n)() || (AP(PP), JP.show())
          })), (0, xf.h)(yS.c, (PP => {
            JP.open && JP.aim(PP, RP.length)
          })), (0, xf.h)(yS.g, (() => {
            if (!JP.open) return;
            const PP = JP.pickedRef.current;
            JP.close(), null !== PP && wP.m.lg(yS.k, RP[PP])
          })), (0, xf.h)(yS.e, JP.close), !JP.open) return null;
        const sP = null !== JP.picked ? RP[JP.picked] : null;
        return (0, qP.jsx)(xS, {
          className: "ActionWheel",
          slotCount: RP.length,
          picked: JP.picked,
          slotLabel: JP => {
            const AP = RP[JP];
            return "reload" === AP.kind ? PP("controller:gameplayReload") : "customButton" === AP.kind ? AP.description || AP.icon : "touchButton" === AP.kind && "string" === typeof AP.label ? AP.label : ""
          },
          renderSlot: PP => (0, qP.jsx)(af, {
            action: RP[PP]
          }),
          centre: sP ? (0, qP.jsx)(af, {
            action: sP
          }) : PP("controller:actionWheelPick")
        })
      };
    var nS = RP(115);
    const DS = () => ((0, cP.useEffect)((() => {
        var PP, JP;
        const RP = (0, xP.n)(document.getElementById("root")),
          AP = (0, vP.f)(),
          fP = (() => {
            const PP = [wP.m.subscribe(Rf.h, (() => {
                Sf("blockBreak")
              })), wP.m.subscribe("damagedByOtherPlayer", (0, Jf.i)((() => {
                Sf("damage")
              }))), wP.m.subscribe("yourAttackHit", (0, Jf.i)((PP => {
                let {
                  hitSelf: JP
                } = PP;
                JP || Sf("hit")
              })))],
              JP = SP.g.onActivePadChanged((PP => {
                PP && Sf("connect")
              }));
            return () => {
              for (const JP of PP) wP.m.unsubscribe(JP);
              JP()
            }
          })(),
          sP = (() => {
            const PP = new jf({
              getVisitId: gf.getVisitSessionId,
              peekVisitId: gf.peekVisitSessionId,
              readReportedVisitId: () => {
                const PP = If.j.getItem(vf);
                return "string" === typeof PP ? PP : null
              },
              writeReportedVisitId: PP => {
                If.j.setItem(vf, PP)
              },
              isPadActive: vP.j,
              getPadFamily: () => {
                var PP, JP;
                return null !== (PP = null === (JP = SP.g.getActivePad()) || void 0 === JP ? void 0 : JP.family) && void 0 !== PP ? PP : null
              },
              canReport: lf.isBloxdGa4Ready,
              getInputType: wf.b,
              xg: lf.logControllerUsedToGtag
            });
            let JP = 0,
              RP = null;
            const AP = fP => {
                null === RP && ("notReady" !== PP.check(fP) || null !== RP || JP >= 20 || (JP++, RP = setTimeout((() => {
                  RP = null, AP(!1)
                }), 3e3)))
              },
              fP = wP.m.subscribe("appManagerUpdated|activeInputDevice", (() => {
                AP(!0)
              })),
              sP = (0, gf.onVisitStarted)((() => {
                JP = 0, AP(!0)
              }));
            return () => {
              wP.m.unsubscribe(fP), sP(), null !== RP && clearTimeout(RP)
            }
          })(),
          GP = SP.g.onFrame(((PP, JP, RP) => {
            const AP = (0, vP.q)(PP, RP);
            gP.d.dispatch(PP, JP, AP)
          }));
        let IP = null !== (PP = null === (JP = SP.g.getActivePad()) || void 0 === JP ? void 0 : JP.family) && void 0 !== PP ? PP : null;
        const yP = SP.g.onActivePadChanged((PP => {
            var JP, RP;
            (gP.d.reset(), (0, vP.u)(), wP.m.lg(SP.e, PP), (null !== (JP = null === PP || void 0 === PP ? void 0 : PP.family) && void 0 !== JP ? JP : null) !== IP) && (IP = null !== (RP = null === PP || void 0 === PP ? void 0 : PP.family) && void 0 !== RP ? RP : null, wP.m.lg(jP.e, (0, jP.k)()));
            !PP && (0, vP.j)() && (0, vP.y)(lP.e.get("isTouchScreen") ? "touch" : "keyboardMouse")
          })),
          zP = () => {
            "visible" !== document.visibilityState && gP.d.clear()
          },
          pP = () => {
            gP.d.clear()
          };
        document.addEventListener("visibilitychange", zP), window.addEventListener("blur", pP), SP.g.start(), (0, Gf.l)();
        const LP = null;
        return () => {
          RP(), AP(), fP(), sP(), GP(), yP(), document.removeEventListener("visibilitychange", zP), window.removeEventListener("blur", pP), SP.g.stop(), null === LP || void 0 === LP || LP()
        }
      }), []), (0, qP.jsxs)("div", {
        className: "ControllerRoot",
        children: [(0, qP.jsx)(of, {}), (0, qP.jsx)(Qf, {}), (0, qP.jsx)(Cf, {}), (0, qP.jsx)(ks, {}), (0, qP.jsx)(jS, {}), (0, qP.jsx)(HS, {}), (0, qP.jsx)(ZS, {})]
      })),
      TS = () => nS.featureFlags.useControllerSupport ? (0, qP.jsx)(DS, {}) : null;
    var hS = RP(10548),
      aS = RP(11175);
    const YS = new Set(Gf.j),
      iS = PP => `${aS.p}${(0,jP.l)()}/${PP}`,
      WS = PP => {
        if (!(0, aS.m)(PP)) return null;
        const [JP, RP] = PP.slice(aS.p.length).split("/");
        return (0, hS.g)(JP) && YS.has(RP) ? (0, Gf.g)(JP, RP) : null
      };
    var mS = RP(11181);
    const OS = () => {
        const {
          t: PP
        } = (0, fP.A)(), JP = (0, vP.B)(), {
          gameState: RP,
          isUiHidden: AP
        } = (0, lP.q)(["gameState", "isUiHidden"]), {
          hideButtonHints: sP,
          sneakMode: SP
        } = (0, jP.o)(), [GP, wP] = (0, cP.useState)(mS.d);
        return (0, xf.h)(Xf.z, wP), JP && !AP && "inGame" === RP && GP ? (0, qP.jsxs)("div", {
          className: "PadSneakChip SmallTextBold",
          children: [!sP && (0, qP.jsx)(Tf, {
            glyph: (0, IP.j)("toggle" === SP ? "sneak" : "sneakToggle")
          }), (0, qP.jsx)("span", {
            children: PP("controller:gameplaySneaking")
          })]
        }) : null
      },
      rS = 12,
      XS = PP => {
        let {
          trigger: JP,
          className: RP,
          children: AP
        } = PP;
        const fP = (0, cP.useRef)(null);
        return (0, cP.useEffect)((() => {
          let PP = 0;
          const RP = iP(JP, "y"),
            AP = () => {
              PP = requestAnimationFrame(AP);
              const sP = fP.current;
              if (!sP || null === JP || void 0 === JP || !JP.isConnected) return;
              const {
                left: SP,
                top: GP
              } = function(PP, JP, RP) {
                let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                  fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const sP = PP.left + PP.width / 2,
                  SP = Math.max(rS, RP.width - rS - JP.width),
                  GP = Math.min(Math.max(sP - JP.width / 2, rS), SP),
                  lP = RP.height - AP;
                let wP = 0,
                  IP = lP;
                if (fP) {
                  const PP = Math.max(0, fP.top),
                    AP = Math.min(lP, fP.bottom);
                  AP - PP >= Math.max(RP.height / 2, JP.height + 24) && (wP = PP, IP = AP)
                }
                const gP = PP.top + PP.height / 2 < (wP + IP) / 2 ? IP - rS - JP.height : wP + rS;
                return {
                  left: GP,
                  top: Math.max(rS, gP)
                }
              }(JP.getBoundingClientRect(), {
                width: sP.offsetWidth,
                height: sP.offsetHeight
              }, {
                width: window.innerWidth,
                height: window.innerHeight
              }, parseFloat(document.documentElement.style.getPropertyValue(Cs)) || 0, null !== RP && void 0 !== RP && RP.isConnected ? RP.getBoundingClientRect() : null);
              sP.style.transform = `translate3d(${Math.round(SP)}px, ${Math.round(GP)}px, 0)`, sP.style.visibility = "visible"
            };
          return AP(), () => {
            cancelAnimationFrame(PP)
          }
        }), [JP]), (0, qP.jsx)("div", {
          ref: fP,
          className: RP,
          style: {
            position: "fixed",
            left: 0,
            top: 0,
            visibility: "hidden"
          },
          children: AP
        })
      };
    var oS = RP(1706),
      NS = RP(11188),
      cS = RP(1784),
      FS = RP(3910),
      kS = RP(11192),
      qS = RP(11198);
    const eS = {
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
      dS = () => {
        const {
          t: PP
        } = (0, fP.A)(), JP = (0, vP.B)(), RP = (0, NS.c)(), AP = (0, df.j)("_tasks"), sP = (0, df.j)("_availableLeaderboards");
        if (!JP) return null;
        const SP = (PP => {
          let {
            hasShop: JP,
            hasTasksOrLeaderboards: RP,
            canInvite: AP
          } = PP;
          const fP = [];
          return JP && fP.push("shop"), RP && fP.push("tasks"), AP && fP.push("invite"), fP.push("leave"), fP
        })({
          hasShop: RP,
          hasTasksOrLeaderboards: !(!AP && !sP),
          canInvite: (0, FS.c)()
        });
        return (0, qP.jsx)("div", {
          className: "PadLobbyShortcuts",
          children: SP.map((JP => {
            const {
              icon: RP,
              labelKey: AP
            } = eS[JP], fP = "leave" === JP ? cS.J : cS.c;
            return (0, qP.jsx)(fP, {
              className: "PadLobbyShortcut",
              onClick: () => {
                (PP => {
                  switch (PP) {
                    case "shop":
                      return wP.m.lg(qS.m), void lP.e.set({
                        openEverythingMenuName: GR.r.SHOP
                      });
                    case "tasks":
                      return void wP.m.lg("toggleMenu", "retentionFeatures");
                    case "invite":
                      return void(0, FS.g)();
                    case "leave":
                      (0, kS.e)()
                  }
                })(JP)
              },
              children: (0, qP.jsxs)("div", {
                className: "PadLobbyShortcutInner",
                children: [(0, qP.jsx)(oS.b, {
                  name: RP
                }), (0, qP.jsx)("span", {
                  children: PP(AP)
                })]
              })
            }, JP)
          }))
        })
      };
    var KS = RP(2378);
    const BS = yP.w,
      QS = ["forward", "backward", "left", "right", "sprint"],
      CS = PP => PP.ctrlKey || PP.altKey || "Alt" === PP.key || "ArrowUp" === PP.key || "ArrowDown" === PP.key || "Tab" === PP.code || "/" === PP.key || "Slash" === PP.code;
    class MS {
      constructor() {
        this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(yP.P).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
      }
      setArmed(PP) {
        this.armed = PP
      }
      blocksGameplay() {
        return this.armed || this.consumeNextFrame
      }
      onKeyDown(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return !this.armed || JP ? !PP.repeat && this.swallowedKeys.delete(PP.code) ? {
          swallow: !1,
          continues: !1
        } : {
          swallow: this.swallowedKeys.has(PP.code),
          continues: !1
        } : "Escape" === PP.key || PP.repeat && !this.swallowedKeys.has(PP.code) ? {
          swallow: !1,
          continues: !1
        } : RP ? {
          swallow: !1,
          continues: !0
        } : (this.swallowedKeys.add(PP.code), {
          swallow: !0,
          continues: (0, vP.i)(PP)
        })
      }
      onKeyUp(PP) {
        return this.swallowedKeys.delete(PP.code)
      }
      forgetKeys() {
        this.swallowedKeys.clear()
      }
      onPadFrame(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const fP = (0, yP.p)(PP.values, this.previousHeld),
          sP = null === RP ? -1 : (0, yP.k)(RP),
          SP = sP >= 0 && fP[sP] && !this.previousHeld[sP],
          GP = fP.some(((PP, JP) => PP && !this.previousHeld[JP] && JP !== sP)),
          lP = Math.hypot(PP.leftStick.x, PP.leftStick.y) >= BS,
          wP = Math.hypot(PP.rightStick.x, PP.rightStick.y) >= BS,
          IP = lP && !this.leftStickWasPressed || wP && !this.rightStickWasPressed;
        this.previousHeld = fP, this.leftStickWasPressed = lP, this.rightStickWasPressed = wP;
        let gP = !1;
        this.consumeNextFrame && (this.consumeNextFrame = !1, gP = !0);
        const jP = !JP && SP && !AP,
          vP = !jP && this.armed && !JP && (GP || IP);
        return (jP || vP) && (this.consumeNextFrame = !0, this.consumeAfterContinue = vP, gP = !0), {
          continues: vP,
          back: jP,
          consumeHeld: gP
        }
      }
      consumeLeavesMoveStick() {
        return this.consumeAfterContinue
      }
    }
    const US = new Set([...KS.j, ...KS.A]),
      tS = PP => ((PP, JP, RP) => {
        const AP = Object.keys(JP).filter((AP => !RP.has(AP) && JP[AP].includes(PP)));
        return AP.length > 0 && AP.every((PP => QS.includes(PP)))
      })(PP, KS.s, US),
      bS = (PP, JP, RP) => {
        const AP = new MS,
          fP = PP => {
            if (!PP.isTrusted) return;
            const {
              swallow: RP,
              continues: fP
            } = AP.onKeyDown(PP, !(0, vP.I)(PP) || (0, Pf.f)() || (0, lR.n)(), tS(PP.code));
            RP && (PP.stopImmediatePropagation(), CS(PP) && PP.preventDefault()), fP && ((0, vP.y)("keyboardMouse"), JP())
          },
          sP = PP => {
            PP.isTrusted && AP.onKeyUp(PP) && (PP.stopImmediatePropagation(), CS(PP) && PP.preventDefault())
          },
          GP = () => {
            AP.forgetKeys()
          };
        window.addEventListener("keydown", fP, !0), window.addEventListener("keyup", sP, !0), window.addEventListener("blur", GP);
        const lP = SP.g.onFrame((PP => {
            const fP = gP.d.getActiveConsumerName(),
              sP = RP(),
              SP = sP ? (0, IP.j)("menuBack") : null,
              GP = null !== fP && "gameplay" !== fP,
              {
                continues: lP,
                back: wP,
                consumeHeld: yP
              } = AP.onPadFrame(PP, GP, SP, (0, vP.m)(PP));
            if (yP) {
              const PP = (0, jP.k)().swapSticks ? "right" : "left";
              gP.d.consumeAllHeld(AP.consumeLeavesMoveStick() ? PP : null)
            }
            wP ? null === sP || void 0 === sP || sP() : lP && JP()
          })),
          wP = (0, Pf.i)(`pressToContinue:${PP}`, (() => AP.blocksGameplay()));
        return {
          setArmed: PP => {
            AP.setArmed(PP)
          },
          dispose: () => {
            window.removeEventListener("keydown", fP, !0), window.removeEventListener("keyup", sP, !0), window.removeEventListener("blur", GP), lP(), wP()
          }
        }
      };
    var VS = RP(7075),
      ES = RP(5598),
      uS = RP(5275),
      PG = RP(10551);
    const JG = PP => {
        let {
          text: JP
        } = PP;
        return (0, qP.jsx)("div", {
          className: "ControllerSettingsHeading",
          children: JP
        })
      },
      RG = PP => {
        let {
          label: JP,
          hint: RP,
          options: AP,
          value: sP,
          onChange: SP
        } = PP;
        const {
          t: GP
        } = (0, fP.A)();
        return (0, qP.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, qP.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: [(0, qP.jsxs)("div", {
              className: "ControllerChoiceText",
              children: [(0, qP.jsx)("div", {
                className: "SliderText",
                children: JP
              }), RP && (0, qP.jsx)("div", {
                className: "ControllerSettingsHint",
                children: RP
              })]
            }), (0, qP.jsx)(uS.c, {
              options: AP.map((PP => ({
                label: "label" in PP ? PP.label : GP(PP.labelKey),
                value: PP.value
              }))),
              value: sP,
              onChange: PP => {
                SP(PP.value)
              }
            })]
          })
        })
      },
      AG = PP => {
        let {
          settingKey: JP,
          label: RP,
          range: AP,
          format: fP
        } = PP;
        const sP = (0, jP.o)();
        return (0, qP.jsx)(VS.h, {
          name: RP,
          min: AP.min,
          max: AP.max,
          step: AP.step,
          padStep: AP.step,
          initValue: sP[JP],
          format: fP,
          onChange: PP => {
            (0, jP.n)({
              [JP]: (0, PG.B)(PP, AP)
            })
          }
        })
      };
    var fG = RP(11203),
      sG = RP(11211);
    const SG = PP => PP instanceof DOMException && ("SecurityError" === PP.name || "NotAllowedError" === PP.name),
      GG = PP => {
        const [JP] = [...PP.controllers].sort(((PP, JP) => sG.k[PP] - sG.k[JP]));
        return sG.j[JP]
      },
      lG = PP => {
        (0, fG.d)().allowPhoneMotion().catch((JP => {
          PP && SG(JP) ? PP() : console.warn("Could not enable the motion sensor", JP)
        }))
      },
      wG = {
        waiting: "controller:settingsGyroPhoneWaiting",
        noSensor: "controller:settingsGyroPhoneNoSensor",
        on: "controller:settingsGyroPhoneOn",
        denied: "controller:settingsGyroPhoneDenied"
      },
      IG = PP => {
        let {
          status: JP
        } = PP;
        const {
          t: RP
        } = (0, fP.A)(), [AP, sP] = (0, cP.useState)(null), SP = `${JP.controllers.join(",")}|${JP.phoneMotion}`;
        (0, cP.useEffect)((() => {
          sP(null)
        }), [SP]);
        const GP = () => {
          (0, fG.d)().connectController().then((PP => {
            sP(PP > 0 ? "openFailed" : null)
          })).catch((PP => {
            SG(PP) ? sP("needsClick") : console.warn("Could not connect motion controller", PP)
          }))
        };
        if (JP.hidSupported) {
          let PP = RP("controller:settingsGyroConnectHint");
          return "needsClick" === AP ? PP = RP("controller:settingsGyroConnectNeedsClick") : "openFailed" === AP ? PP = RP("controller:settingsGyroOpenFailed") : JP.controllers.length > 0 && (PP = RP("controller:settingsGyroConnected", {
            name: GG(JP)
          })), (0, qP.jsx)("div", {
            className: "SettingBox ControllerChoiceSetting",
            children: (0, qP.jsxs)("div", {
              className: "ControllerChoiceRow",
              children: [(0, qP.jsx)("div", {
                className: "ControllerSettingsHint",
                children: PP
              }), (0, qP.jsx)(cS.c, {
                onClick: GP,
                children: RP("controller:settingsGyroConnect")
              })]
            })
          })
        }
        if ("needsPermission" === JP.phoneMotion) return (0, qP.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, qP.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: ["needsTap" === AP && (0, qP.jsx)("div", {
              className: "ControllerSettingsHint",
              children: RP("controller:settingsGyroAllowNeedsTap")
            }), (0, qP.jsx)(cS.c, {
              onClick: () => {
                lG((() => {
                  sP("needsTap")
                }))
              },
              children: RP("controller:settingsGyroAllowMotion")
            })]
          })
        });
        const lP = wG[JP.phoneMotion];
        return lP ? (0, qP.jsx)("div", {
          className: "ControllerSettingsHint",
          children: RP(lP)
        }) : null
      },
      gG = () => {
        const {
          t: PP
        } = (0, fP.A)(), JP = (0, jP.o)(), RP = (0, fG.h)(), AP = (0, vP.F)(), sP = !RP.hidSupported && RP.phoneSupported && !RP.padConnected, SP = (RP.hidSupported || RP.phoneSupported) && !sP, GP = (0, IP.j)("pause");
        return (0, qP.jsxs)(qP.Fragment, {
          children: [(0, qP.jsx)(JG, {
            text: PP("controller:settingsGyro")
          }), sP && (0, qP.jsx)("div", {
            className: "ControllerSettingsHint",
            children: PP("controller:settingsGyroPhoneNeedsController")
          }), !SP && !sP && (0, qP.jsx)("div", {
            className: "ControllerSettingsHint",
            children: PP(RP.hidBlocked || RP.phoneBlocked ? "controller:settingsGyroBlocked" : "controller:settingsGyroUnsupported")
          }), SP && (0, qP.jsx)(VS.c, {
            label: PP(RP.hidSupported ? "controller:settingsGyroToggle" : "controller:settingsGyroTogglePhone"),
            checked: JP.gyroAiming,
            onClick: PP => {
              var JP, RP;
              (0, jP.n)({
                gyroAiming: PP
              });
              const AP = null === (JP = null === (RP = navigator.userActivation) || void 0 === RP ? void 0 : RP.isActive) || void 0 === JP || JP;
              if (!PP || !AP) return;
              const fP = (0, fG.d)(),
                sP = fP.getStatus();
              sP.hidSupported ? fP.connectControllerIfNoneGranted().catch((PP => {
                console.warn("Motion controller picker unavailable", PP)
              })) : "needsPermission" === sP.phoneMotion && lG()
            },
            circleInfoText: PP(RP.hidSupported ? "controller:settingsGyroToggleInfo" : "controller:settingsGyroToggleInfoPhone")
          }), SP && RP.hidSupported && (0, qP.jsx)("div", {
            className: "ControllerSettingsHint",
            children: PP("controller:settingsGyroSteamHint")
          }), SP && JP.gyroAiming && (0, qP.jsxs)(qP.Fragment, {
            children: [(0, qP.jsx)(IG, {
              status: RP
            }), (0, qP.jsx)(AG, {
              settingKey: "gyroSensitivity",
              label: PP("controller:settingsGyroSensitivity"),
              range: PG.T,
              format: PG.O
            }), (0, qP.jsx)(RG, {
              label: PP("controller:settingsGyroActivation"),
              hint: "aiming" === JP.gyroActivation && (0, qP.jsx)(ES.d, {
                text: PP("controller:settingsGyroAimingHint", {
                  button: ES.g
                }),
                glyph: (0, IP.j)("use")
              }),
              options: PG.R,
              value: JP.gyroActivation,
              onChange: PP => {
                (0, jP.n)({
                  gyroActivation: PP
                })
              }
            }), "button" === JP.gyroActivation && (0, qP.jsx)(RG, {
              label: PP("controller:settingsGyroButton"),
              hint: PP("controller:settingsGyroButtonHint"),
              options: PG.w.filter((PP => PP !== GP || PP === JP.gyroButton)).map((PP => ({
                label: Df(AP, PP),
                value: PP
              }))),
              value: JP.gyroButton,
              onChange: PP => {
                (0, jP.n)({
                  gyroButton: PP
                })
              }
            })]
          })]
        })
      };
    var jG = RP(2e3);
    const vG = () => {
      const {
        t: PP
      } = (0, fP.A)(), JP = (0, jP.o)(), RP = (0, vP.F)();
      return (0, qP.jsxs)(qP.Fragment, {
        children: [(0, qP.jsx)(JG, {
          text: PP("controller:settingsAccessibility")
        }), (0, qP.jsx)(VS.c, {
          label: PP("controller:settingsSwapConfirmBack"),
          checked: (0, IP.O)(JP.swapConfirmBack, RP),
          onClick: PP => {
            (0, jP.n)({
              swapConfirmBack: PP === (0, IP.O)(null, RP) ? null : PP
            }), jG.i.showMessage({
              translationKey: "controller:settingsSwapToast"
            })
          },
          circleInfoText: PP("controller:settingsSwapConfirmBackInfo")
        }), (0, qP.jsx)(RG, {
          label: PP("controller:settingsButtonRepeat"),
          hint: PP("controller:settingsButtonRepeatHint"),
          options: PG.s,
          value: JP.buttonRepeat,
          onChange: PP => {
            (0, jP.n)({
              buttonRepeat: PP
            })
          }
        }), (0, qP.jsx)(RG, {
          label: PP("controller:settingsTapHoldTime"),
          hint: PP("controller:settingsTapHoldTimeHint"),
          options: PG.zb,
          value: JP.tapHoldTime,
          onChange: PP => {
            (0, jP.n)({
              tapHoldTime: PP
            })
          }
        }), (0, qP.jsx)(RG, {
          label: PP("controller:settingsEmoteButton"),
          hint: PP("wheel" === JP.emoteButton ? "controller:settingsEmoteButtonWheelHint" : "controller:settingsEmoteButtonTapHoldHint"),
          options: PG.I,
          value: JP.emoteButton,
          onChange: PP => {
            (0, jP.n)({
              emoteButton: PP
            })
          }
        }), (0, qP.jsx)(RG, {
          label: PP("controller:settingsAttackMode"),
          hint: PP("toggle" === JP.attackMode ? "controller:settingsAttackToggleHint" : "controller:settingsAttackHoldHint"),
          options: PG.r,
          value: JP.attackMode,
          onChange: PP => {
            (0, jP.n)({
              attackMode: PP
            })
          }
        }), (0, qP.jsx)(VS.c, {
          label: PP("controller:settingsLargePointer"),
          checked: JP.largePointer,
          onClick: PP => {
            (0, jP.n)({
              largePointer: PP
            })
          },
          circleInfoText: PP("controller:settingsLargePointerInfo")
        })]
      })
    };
    var yG = RP(11213);
    const zG = new class {
        constructor(PP) {
          this.router = PP, this.current = null
        }
        claim(PP, JP) {
          const RP = this.current;
          RP && (this.current = null, RP.release(), RP.onTakenOver());
          const AP = this.router.register({
              ...PP,
              name: "capture"
            }),
            fP = {
              release: AP,
              onTakenOver: JP
            };
          return this.current = fP, () => {
            this.current === fP && (this.current = null), AP()
          }
        }
      }(gP.d),
      pG = PP => {
        (0, cP.useEffect)((() => {
          if (!PP) return;
          const JP = PP();
          let RP = !1;
          const AP = () => {
              RP || (RP = !0, JP.onEnd())
            },
            fP = zG.claim({
              isActive: () => !RP,
              onFrame: PP => {
                JP.onFrame(PP, AP)
              }
            }, AP),
            sP = void 0 === JP.timeoutMs ? void 0 : window.setTimeout(AP, JP.timeoutMs),
            SP = PP => {
              "Escape" === PP.key && (PP.preventDefault(), PP.stopPropagation(), AP())
            };
          return window.addEventListener("keydown", SP, !0), () => {
            RP = !0, fP(), window.clearTimeout(sP), window.removeEventListener("keydown", SP, !0)
          }
        }), [PP])
      },
      xG = PP => {
        let {
          row: JP,
          capturing: RP,
          onCapture: AP,
          holdFillRef: sP,
          onRebind: SP,
          swapped: GP
        } = PP;
        const {
          t: lP
        } = (0, fP.A)();
        if ("fixed" === JP.kind) return (0, qP.jsx)("div", {
          className: "ControlRow PadControlRow PadControlRowFixed",
          children: (0, qP.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, qP.jsx)("div", {
              className: "ControlName",
              children: lP(JP.labelKey)
            }), (0, qP.jsx)("div", {
              className: "ControlBindingsContainer",
              children: (0, qP.jsx)("div", {
                className: "ControlBindingsList",
                children: (0, qP.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  children: (0, qP.jsx)(Tf, {
                    glyph: "move" === JP.stick ? (0, IP.v)() : (0, IP.s)()
                  })
                })
              })
            })]
          })
        });
        const {
          action: wP
        } = JP, gP = (0, IP.j)(wP), jP = (0, IP.m)(wP), vP = gP !== jP && (0, IP.e)(wP, jP);
        return (0, qP.jsxs)("div", {
          className: kP()("ControlRow PadControlRow", {
            Capturing: RP
          }),
          children: [(0, qP.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, qP.jsx)("div", {
              className: "ControlName",
              children: lP(PG.k[wP])
            }), (0, qP.jsxs)("div", {
              className: "ControlBindingsContainer",
              children: [!RP && (0, qP.jsxs)("div", {
                className: "ControlBindingsList",
                children: [(0, qP.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    AP(wP)
                  },
                  children: (0, qP.jsx)(Tf, {
                    glyph: gP
                  })
                }), vP && (0, qP.jsx)("div", {
                  className: "ControlBinding PadBindingReset",
                  title: lP("controller:settingsReset"),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    SP(wP, jP)
                  },
                  children: (0, qP.jsx)(oS.b, {
                    name: "arrows-rotate"
                  })
                })]
              }), RP && (0, qP.jsxs)("div", {
                className: "ControlBindingAddInput",
                children: [(0, qP.jsxs)("div", {
                  className: "PadCaptureBox",
                  children: [(0, qP.jsx)("span", {
                    children: lP("controller:settingsCapturePrompt")
                  }), (0, qP.jsx)("div", {
                    ref: sP,
                    className: "PadCaptureHoldFill"
                  })]
                }), (0, qP.jsx)("div", {
                  className: "ControlBindingAddCancel",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    AP(null)
                  },
                  children: "\xd7"
                })]
              }), RP && (0, qP.jsx)("div", {
                className: "PadCaptureHint",
                children: (0, qP.jsx)(ES.d, {
                  text: lP((0, IP.e)(wP, (0, IP.j)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
                    button: ES.g
                  }),
                  glyph: (0, IP.j)("menuBack")
                })
              })]
            })]
          }), GP.map((PP => (0, qP.jsx)("div", {
            className: "ControlRowWarning PadSwapNotice",
            children: (0, qP.jsx)(ES.d, {
              text: lP("controller:settingsSwapNotice", {
                action: lP(PG.k[PP]),
                button: ES.g
              }),
              glyph: (0, IP.j)(PP)
            })
          }, PP))), RP && (0, qP.jsx)("div", {
            className: "PadCaptureTimer",
            style: {
              animationDuration: `${PG.x}ms`
            }
          })]
        })
      },
      LG = [],
      HG = PP => {
        let {
          layoutSetting: JP
        } = PP;
        const {
          t: RP
        } = (0, fP.A)(), AP = (0, jP.o)();
        (0, vP.F)();
        const sP = (0, cP.useRef)(null),
          [SP, GP] = (0, cP.useState)(null),
          lP = (0, cP.useCallback)(((PP, JP) => {
            const RP = (0, jP.k)().bindings;
            (0, IP.H)(PP, JP);
            const AP = (0, IP.y)(RP, PP);
            GP(AP.length > 0 ? {
              action: PP,
              swapped: AP
            } : null)
          }), []),
          [wP, zP] = ((PP, JP) => {
            const [RP, AP] = (0, cP.useState)(null), fP = (0, cP.useMemo)((() => RP ? () => {
              const fP = (0, IP.j)("menuBack"),
                sP = new PG.e(fP, (0, IP.j)("menuConfirm"), (PP => (0, IP.e)(RP, PP)));
              return {
                onFrame: (AP, SP) => {
                  var GP;
                  const lP = AP.frame.timestampMs,
                    wP = sP.update({
                      ...AP,
                      isDown: PP => (0, yP.F)(AP.frame.values, PP)
                    }, lP);
                  null === (GP = PP.current) || void 0 === GP || GP.style.setProperty("width", 100 * sP.getBindHoldProgress(lP) + "%"), wP && ("bind" === wP.kind ? (gP.d.consumeButton(wP.button), JP(RP, wP.button)) : gP.d.consumeButton(fP), SP())
                },
                onEnd: () => {
                  AP(null)
                },
                timeoutMs: PG.x
              }
            } : null), [RP, PP, JP]);
            return pG(fP), [RP, AP]
          })(sP, lP),
          pP = PP => {
            PP && GP(null), zP(PP)
          };
        (0, cP.useEffect)((() => {
          if (!SP) return;
          const PP = window.setTimeout((() => {
            GP(null)
          }), PG.xb);
          return () => {
            window.clearTimeout(PP)
          }
        }), [SP]);
        const xP = !AP.swapSticks && 0 === Object.keys(AP.bindings).length;
        return (0, qP.jsxs)("div", {
          className: "ControlsContainer PadControlsContainer",
          children: [(0, qP.jsx)("div", {
            className: "SliderText",
            children: RP("controller:settingsRemap")
          }), (0, qP.jsx)("div", {
            className: "ControllerSettingsHint",
            children: RP("controller:settingsRemapHint")
          }), (0, qP.jsx)(cS.J, {
            className: "ResetBindingsButton PadResetAllButton",
            disabled: xP,
            onClick: () => {
              pP(null), GP(null), (0, IP.L)()
            },
            children: RP("controller:settingsResetAll")
          }), JP, PG.lb.map(((PP, JP) => (0, qP.jsx)(yG.e, {
            title: RP(PP.titleKey),
            defaultOpen: 0 === JP,
            children: PP.rows.map((PP => (0, qP.jsx)(xG, {
              row: PP,
              capturing: "action" === PP.kind && PP.action === wP,
              onCapture: pP,
              holdFillRef: sP,
              onRebind: lP,
              swapped: "action" === PP.kind && (null === SP || void 0 === SP ? void 0 : SP.action) === PP.action ? SP.swapped : LG
            }, "action" === PP.kind ? PP.action : PP.labelKey)))
          }, PP.titleKey)))]
        })
      },
      ZG = PP => {
        let {
          deadzone: JP,
          dotRef: RP,
          labelKey: AP
        } = PP;
        const {
          t: sP
        } = (0, fP.A)();
        return (0, qP.jsxs)("div", {
          className: "ControllerTesterStick",
          children: [(0, qP.jsxs)("div", {
            className: "ControllerTesterStickCircle",
            children: [(0, qP.jsx)("div", {
              className: "ControllerTesterDeadzone",
              style: {
                width: 100 * JP + "%",
                height: 100 * JP + "%"
              }
            }), (0, qP.jsx)("div", {
              ref: RP,
              className: "ControllerTesterDot"
            })]
          }), (0, qP.jsx)("div", {
            className: "ControllerTesterStickLabel",
            children: sP(AP)
          })]
        })
      },
      nG = (PP, JP, RP, AP) => {
        var fP;
        PP && (PP.style.left = 50 + 50 * Math.max(-1, Math.min(1, JP.x)) + "%", PP.style.top = 50 + 50 * Math.max(-1, Math.min(1, JP.y)) + "%", null === (fP = PP.parentElement) || void 0 === fP || fP.classList.toggle("Active", AP || Math.hypot(JP.x, JP.y) > RP))
      },
      DG = PP => {
        const JP = {
            deadzone: PP.moveDeadzone,
            labelKey: "controller:settingsActionMove"
          },
          RP = {
            deadzone: PP.lookDeadzone,
            labelKey: "controller:settingsActionLook"
          };
        return PP.swapSticks ? {
          left: RP,
          right: JP
        } : {
          left: JP,
          right: RP
        }
      },
      TG = () => {
        const {
          t: PP
        } = (0, fP.A)(), JP = (() => {
          const [PP, JP] = (0, cP.useState)((() => SP.g.getActivePad()));
          return (0, xf.h)(SP.e, (() => {
            JP(SP.g.getActivePad())
          })), PP
        })(), RP = DG((0, jP.o)()), AP = (0, cP.useRef)(null), sP = (0, cP.useRef)(null), GP = (0, cP.useRef)([]), lP = (0, cP.useRef)(null), wP = (0, cP.useRef)(null), [vP, zP] = (PP => {
          const [JP, RP] = (0, cP.useState)(!1), AP = (0, cP.useMemo)((() => JP ? () => {
            const JP = (0, IP.j)("menuBack"),
              AP = new PG.h;
            return {
              onFrame: (RP, fP) => {
                var sP;
                const SP = AP.update({
                  pressed: RP.wasPressed(JP),
                  held: RP.isHeld(JP)
                }, RP.frame.timestampMs);
                null === (sP = PP.current) || void 0 === sP || sP.style.setProperty("width", 100 * SP + "%"), SP >= 1 && (gP.d.consumeButton(JP), fP())
              },
              onEnd: () => {
                RP(!1)
              }
            }
          } : null), [JP, PP]);
          return pG(AP), [JP, RP]
        })(sP);
        (0, cP.useEffect)((() => {
          const PP = PP => {
            for (const RP of yP.R) {
              const JP = (0, yP.k)(RP),
                AP = GP.current[JP];
              if (!AP) continue;
              const fP = PP.values[JP];
              AP.classList.toggle("Pressed", fP >= yP.w), (0, yP.H)(JP) && AP.style.setProperty("--trigger-fill", `${Math.round(100*fP)}%`)
            }
            const JP = DG((0, jP.k)());
            nG(lP.current, PP.leftStick, JP.left.deadzone, PP.values[(0, yP.k)("LS")] >= yP.w), nG(wP.current, PP.rightStick, JP.right.deadzone, PP.values[(0, yP.k)("RS")] >= yP.w)
          };
          return JP || PP((0, yP.u)()), SP.g.onFrame(PP)
        }), [JP]), (0, cP.useEffect)((() => {
          JP || zP(!1)
        }), [JP, zP]), (0, cP.useEffect)((() => {
          var PP;
          vP && (null === (PP = AP.current) || void 0 === PP || PP.scrollIntoView({
            block: "nearest"
          }))
        }), [vP]);
        const pP = PG.hb.find((PP => PP.value === (null === JP || void 0 === JP ? void 0 : JP.family)));
        return (0, qP.jsxs)("div", {
          ref: AP,
          className: kP()("SettingBox ControllerTester", {
            Testing: vP
          }),
          children: [(0, qP.jsxs)("div", {
            className: "ControllerTesterHeader",
            children: [(0, qP.jsxs)("div", {
              className: "ControllerTesterInfo",
              children: [JP && (0, qP.jsx)("div", {
                children: PP("controller:settingsTesterFamily", {
                  family: pP ? PP(pP.labelKey) : JP.family
                })
              }), JP && (0, qP.jsx)("div", {
                className: "ControllerTesterPadId",
                children: JP.id
              }), !JP && (0, qP.jsx)("div", {
                children: PP("controller:settingsTesterNoPad")
              })]
            }), (JP || vP) && (0, qP.jsx)(cS.c, {
              className: "ControllerTesterToggle",
              onClick: () => {
                zP(!vP)
              },
              children: PP(vP ? "controller:settingsTesterStop" : "controller:settingsTesterStart")
            })]
          }), JP && !vP && (0, qP.jsx)("div", {
            className: "ControllerSettingsHint",
            children: PP("controller:settingsTesterHint")
          }), vP && (0, qP.jsxs)("div", {
            className: "ControllerTesterBanner",
            children: [(0, qP.jsx)(ES.d, {
              text: PP("controller:settingsTesterTesting", {
                button: ES.g
              }),
              glyph: (0, IP.j)("menuBack")
            }), (0, qP.jsx)("div", {
              ref: sP,
              className: "ControllerTesterExitFill"
            })]
          }), (0, qP.jsxs)("div", {
            className: "ControllerTesterBody",
            children: [(0, qP.jsx)(ZG, {
              deadzone: RP.left.deadzone,
              dotRef: lP,
              labelKey: RP.left.labelKey
            }), (0, qP.jsx)("div", {
              className: "ControllerTesterButtons",
              children: yP.R.map((PP => {
                const RP = (0, yP.k)(PP);
                return (0, qP.jsx)("div", {
                  ref: PP => {
                    GP.current[RP] = PP
                  },
                  className: (0, yP.H)(RP) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
                  children: (0, qP.jsx)(Tf, {
                    glyph: PP,
                    family: null === JP || void 0 === JP ? void 0 : JP.family
                  })
                }, PP)
              }))
            }), (0, qP.jsx)(ZG, {
              deadzone: RP.right.deadzone,
              dotRef: wP,
              labelKey: RP.right.labelKey
            })]
          })]
        })
      },
      hG = (0, cP.memo)((function() {
        const {
          t: PP
        } = (0, fP.A)(), JP = (0, jP.o)(), [RP, AP] = (0, cP.useState)(!1);
        return (0, cP.useEffect)((() => {
          if (!RP) return;
          const PP = window.setTimeout((() => {
            AP(!1)
          }), PG.xb);
          return () => {
            window.clearTimeout(PP)
          }
        }), [RP]), (0, qP.jsxs)("div", {
          className: "SettingsMenuRightInner ControllerCategory",
          children: [(0, qP.jsx)(JG, {
            text: PP("controller:settingsLook")
          }), (0, qP.jsx)(AG, {
            settingKey: "lookSensitivityX",
            label: PP("controller:settingsLookSensitivityX"),
            range: PG.pb,
            format: PG.P
          }), (0, qP.jsx)(AG, {
            settingKey: "lookSensitivityY",
            label: PP("controller:settingsLookSensitivityY"),
            range: PG.pb,
            format: PG.P
          }), (0, qP.jsx)(AG, {
            settingKey: "aimLookSensitivity",
            label: PP("controller:settingsAimLookSensitivity"),
            range: PG.o,
            format: PG.P
          }), (0, qP.jsx)(RG, {
            label: PP("controller:settingsLookCurve"),
            hint: PP("controller:settingsLookCurveHint"),
            options: PG.cb,
            value: JP.lookCurve,
            onChange: PP => {
              (0, jP.n)({
                lookCurve: PP
              })
            }
          }), (0, qP.jsx)(VS.c, {
            label: PP("controller:settingsInvertLookX"),
            checked: JP.invertLookX,
            onClick: PP => {
              (0, jP.n)({
                invertLookX: PP
              })
            }
          }), (0, qP.jsx)(VS.c, {
            label: PP("controller:settingsInvertLookY"),
            checked: JP.invertLookY,
            onClick: PP => {
              (0, jP.n)({
                invertLookY: PP
              })
            }
          }), (0, qP.jsx)(AG, {
            settingKey: "lookDeadzone",
            label: PP("controller:settingsLookDeadzone"),
            range: PG.H,
            format: PG.L
          }), (0, qP.jsx)(gG, {}), (0, qP.jsx)(JG, {
            text: PP("controller:settingsMovement")
          }), (0, qP.jsx)(AG, {
            settingKey: "moveDeadzone",
            label: PP("controller:settingsMoveDeadzone"),
            range: PG.H,
            format: PG.L
          }), (0, qP.jsx)(VS.c, {
            label: PP("controller:settingsAutoSprint"),
            checked: JP.autoSprint,
            onClick: PP => {
              (0, jP.n)({
                autoSprint: PP
              })
            },
            circleInfoText: PP("controller:settingsAutoSprintInfo")
          }), (0, qP.jsx)(RG, {
            label: PP("controller:settingsSneak"),
            options: PG.tb,
            value: JP.sneakMode,
            onChange: PP => {
              (0, jP.n)({
                sneakMode: PP
              })
            }
          }), (0, qP.jsx)(JG, {
            text: PP("controller:settingsButtons")
          }), (0, qP.jsx)(RG, {
            label: PP("controller:settingsPromptFamily"),
            options: PG.hb,
            value: JP.promptFamily,
            onChange: PP => {
              (0, jP.n)({
                promptFamily: PP
              })
            }
          }), (0, qP.jsx)(VS.c, {
            label: PP("controller:settingsHideButtonHints"),
            checked: JP.hideButtonHints,
            onClick: PP => {
              (0, jP.n)({
                hideButtonHints: PP
              })
            }
          }), (0, qP.jsx)(VS.c, {
            label: PP("controller:settingsVibration"),
            checked: JP.vibration,
            onClick: PP => {
              (0, jP.n)({
                vibration: PP
              }), PP && Sf("preview")
            }
          }), (0, qP.jsx)(AG, {
            settingKey: "cursorSpeed",
            label: PP("controller:settingsCursorSpeed"),
            range: PG.E,
            format: PG.P
          }), (0, qP.jsx)(VS.c, {
            label: PP("controller:settingsCursorMagnetism"),
            checked: JP.cursorMagnetism,
            onClick: PP => {
              (0, jP.n)({
                cursorMagnetism: PP
              })
            }
          }), (0, qP.jsx)(VS.c, {
            label: PP("controller:settingsMenuBackToCategories"),
            checked: JP.menuBackToCategories,
            onClick: PP => {
              (0, jP.n)({
                menuBackToCategories: PP
              })
            }
          }), (0, qP.jsx)(HG, {
            layoutSetting: (0, qP.jsxs)(qP.Fragment, {
              children: [IP.h.map((RP => (0, qP.jsx)(VS.c, {
                label: PP(PG.Y[RP]),
                checked: (0, IP.G)(RP, JP),
                onClick: PP => {
                  AP(!(0, IP.R)(RP, PP))
                }
              }, RP))), RP && (0, qP.jsx)("div", {
                className: "PadLayoutRefusedNotice",
                role: "status",
                children: PP("controller:settingsLayoutRefusedToast")
              })]
            })
          }), (0, qP.jsx)(vG, {}), (0, qP.jsx)(JG, {
            text: PP("controller:settingsAlternatives")
          }), (0, qP.jsx)("div", {
            className: "ControllerSettingsHint",
            children: PP("controller:settingsAlternativesHint")
          }), (0, qP.jsx)(RG, {
            label: PP("controller:settingsMenuNavigation"),
            hint: PP("controller:settingsMenuNavigationHint"),
            options: PG.db,
            value: JP.menuNavigation,
            onChange: PP => {
              (0, jP.n)({
                menuNavigation: PP
              })
            }
          }), (0, qP.jsx)(RG, {
            label: PP("controller:settingsInventoryNavigation"),
            hint: PP("controller:settingsInventoryNavigationHint"),
            options: PG.U,
            value: JP.inventoryNavigation,
            onChange: PP => {
              (0, jP.n)({
                inventoryNavigation: PP
              })
            }
          }), (0, qP.jsx)(RG, {
            label: PP("controller:settingsQuickChat"),
            hint: PP("controller:settingsQuickChatHint"),
            options: PG.kb,
            value: JP.quickChat,
            onChange: PP => {
              (0, jP.n)({
                quickChat: PP
              })
            }
          }), (0, qP.jsx)(RG, {
            label: PP("controller:settingsLeaderboardButton"),
            hint: PP("controller:settingsLeaderboardButtonHint"),
            options: PG.ab,
            value: JP.leaderboardButton,
            onChange: PP => {
              (0, jP.n)({
                leaderboardButton: PP
              })
            }
          }), (0, qP.jsx)(JG, {
            text: PP("controller:settingsTester")
          }), (0, qP.jsx)(TG, {})]
        })
      }));
    (0, fP.b)(AP);
    for (const mG of (0, sP.n)()) mG.connected ? SP.g.handleConnectionEvent(mG) : SP.g.handleDisconnectionEvent(mG);
    const aG = () => null !== SP.g.getActivePad(),
      YG = () => fR.getState(),
      iG = () => fR.isSteppingSlots(),
      WG = (PP, JP) => {
        const RP = uA.getFocused();
        uA.isActive() && RP && PP.contains(RP) && uA.setFocus(JP, {
          scroll: !1
        })
      }
  },
  10507: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => lP,
      h: () => wP
    });
    var AP = RP(1759),
      fP = RP(1752);
    const sP = {
        "054c": "playstation",
        "057e": "nintendo"
      },
      SP = "28de",
      GP = new Set(["1205"]),
      lP = (PP, JP) => {
        const RP = (0, AP.e)(PP);
        if ((null === RP || void 0 === RP ? void 0 : RP.vendor) === SP) return GP.has(RP.product) ? "steamdeck" : "xbox";
        if (RP && sP[RP.vendor]) return sP[RP.vendor];
        if ((0, fP.d)(PP)) return "nintendo";
        const lP = `${PP} ${null!==JP&&void 0!==JP?JP:""}`.toLowerCase();
        return /dualsense|dualshock|playstation|sony/.test(lP) ? "playstation" : /nintendo|switch|joy-con|pro controller/.test(lP) ? "nintendo" : /steam deck/.test(lP) ? "steamdeck" : "xbox"
      },
      wP = PP => {
        var JP;
        return (null === (JP = (0, AP.e)(PP)) || void 0 === JP ? void 0 : JP.vendor) === SP
      }
  },
  10562: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => wP,
      h: () => GP
    });
    var AP = RP(10502);
    const fP = ["capture", "keyboard", "wheel", "inventory", "cursor", "focus", "gameplay"],
      sP = new Set(["capture", "gameplay"]),
      SP = ["Up", "Down", "Left", "Right"],
      GP = PP => SP.includes(PP),
      lP = .25;
    const wP = new class {
      constructor() {
        this.consumers = new Map, this.activeName = null, this.held = new Array(AP.P).fill(!1), this.previousHeld = new Array(AP.P).fill(!1), this.consumedButtons = new Array(AP.P).fill(!1), this.suppressedReleases = new Array(AP.P).fill(!1), this.wakeOwned = new Array(AP.P).fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.peek = null, this.lastFrame = (0, AP.u)()
      }
      register(PP) {
        return this.consumers.has(PP.name) && console.warn(`Controller consumer "${PP.name}" registered twice; the newer one replaces it.`), this.consumers.set(PP.name, PP), () => {
          var JP;
          this.consumers.get(PP.name) === PP && (this.activeName === PP.name ? (this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()) : (null === (JP = this.peek) || void 0 === JP ? void 0 : JP.over) === PP.name && (this.peek = null), this.consumers.delete(PP.name))
        }
      }
      getActiveConsumerName() {
        return this.activeName
      }
      isButtonHeld(PP) {
        return this.held[(0, AP.k)(PP)]
      }
      getLastFrame() {
        return this.lastFrame
      }
      clear() {
        this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()
      }
      reset() {
        this.deactivateCurrent(), this.activeName = null, this.held = new Array(AP.P).fill(!1), this.previousHeld = new Array(AP.P).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.lastFrame = (0, AP.u)()
      }
      dispatch(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.lastFrame = PP, this.previousHeld = this.held, this.held = (0, AP.p)(PP.values, this.previousHeld);
        for (let sP = 0; sP < AP.P; sP++) this.suppressedReleases[sP] = !this.held[sP] && this.consumedButtons[sP], this.held[sP] || (this.consumedButtons[sP] = !1), this.wakeOwned[sP] && (this.held[sP] ? (this.consumedButtons[sP] = !0, this.wakeOwned[sP] = !1) : PP.values[sP] < AP.N && (this.wakeOwned[sP] = !1));
        Math.hypot(PP.leftStick.x, PP.leftStick.y) < lP && (this.leftStickConsumed = !1), Math.hypot(PP.rightStick.x, PP.rightStick.y) < lP && (this.rightStickConsumed = !1);
        const fP = this.pickActive();
        if ((null === fP || void 0 === fP ? void 0 : fP.name) !== this.activeName) {
          var SP, GP, wP, IP, gP, jP;
          const PP = this.activeName,
            JP = {
              left: !this.leftStickConsumed,
              right: !this.rightStickConsumed
            },
            RP = null !== (SP = null === fP || void 0 === fP || null === (GP = fP.peek) || void 0 === GP ? void 0 : GP.call(fP)) && void 0 !== SP ? SP : null,
            sP = null === PP && !!RP && !(null === (wP = this.consumers.get(RP.over)) || void 0 === wP || !wP.onPeekFrame),
            lP = RP && (RP.over === PP || sP) ? RP : null,
            vP = null !== this.peek && this.peek.over === (null === fP || void 0 === fP ? void 0 : fP.name) ? this.peek : null;
          this.deactivateCurrent(null !== lP, null !== vP), this.activeName = null !== (IP = null === fP || void 0 === fP ? void 0 : fP.name) && void 0 !== IP ? IP : null, null === PP || this.handOffPending || this.consumeAllHeld();
          const yP = null === (gP = null !== lP && void 0 !== lP ? lP : vP) || void 0 === gP ? void 0 : gP.stick;
          "left" === yP && JP.left ? this.leftStickConsumed = !1 : "right" === yP && JP.right && (this.rightStickConsumed = !1), this.peek = lP, fP || null === PP ? fP && (null === (jP = this.idleResume) || void 0 === jP ? void 0 : jP.name) === fP.name && (this.idleResume.left && (this.leftStickConsumed = !1), this.idleResume.right && (this.rightStickConsumed = !1)) : this.idleResume = {
            name: PP,
            left: JP.left && this.leftStickConsumed,
            right: JP.right && this.rightStickConsumed
          }, fP && (this.idleResume = null);
          for (let fP = 0; fP < AP.P; fP++) this.previousHeld[fP] && !this.held[fP] && (this.suppressedReleases[fP] = !0)
        }
        var vP, yP;
        (this.handOffPending = !1, fP) && (RP && !sP.has(fP.name) && this.consumeWakePress(fP), fP.onFrame(this.buildInput(PP, JP, RP)), this.peek && (null === (vP = this.consumers.get(this.peek.over)) || void 0 === vP || null === (yP = vP.onPeekFrame) || void 0 === yP || yP.call(vP, this.buildInput(PP, JP, !1, this.peek.stick))))
      }
      consumeWakePress(PP) {
        for (let fP = 0; fP < AP.P; fP++) {
          var JP, RP;
          const sP = AP.R[fP];
          (null !== (JP = null === (RP = PP.wakePressActs) || void 0 === RP ? void 0 : RP.call(PP, sP)) && void 0 !== JP ? JP : SP.includes(sP)) || (this.held[fP] ? this.consumedButtons[fP] = !0 : this.lastFrame.values[fP] >= AP.J && (this.wakeOwned[fP] = !0))
        }
      }
      pickActive() {
        for (const PP of fP) {
          const JP = this.consumers.get(PP);
          if (JP && JP.isActive()) return JP
        }
        return null
      }
      deactivateCurrent() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var RP, AP, fP, sP;
        this.activeName && (null === (RP = this.consumers.get(this.activeName)) || void 0 === RP || null === (AP = RP.onDeactivate) || void 0 === AP || AP.call(RP, PP));
        this.peek && !JP && (null === (fP = this.consumers.get(this.peek.over)) || void 0 === fP || null === (sP = fP.onDeactivate) || void 0 === sP || sP.call(fP, !1));
        this.peek = null
      }
      consumeAllHeld() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.idleResume = null;
        for (let fP = 0; fP < AP.P; fP++) this.held[fP] && (this.consumedButtons[fP] = !0);
        const {
          leftStick: JP,
          rightStick: RP
        } = this.lastFrame;
        this.leftStickConsumed = "left" !== PP && (this.leftStickConsumed || Math.hypot(JP.x, JP.y) >= lP), this.rightStickConsumed = "right" !== PP && (this.rightStickConsumed || Math.hypot(RP.x, RP.y) >= lP)
      }
      handOffHeldInput() {
        this.handOffPending = !0
      }
      consumeButton(PP) {
        const JP = (0, AP.k)(PP);
        this.held[JP] && (this.consumedButtons[JP] = !0)
      }
      buildInput(PP, JP, RP, fP) {
        const sP = this.held,
          SP = this.previousHeld,
          GP = fP ? new Array(AP.P).fill(!0) : [...this.consumedButtons],
          lP = fP ? GP : [...this.suppressedReleases],
          wP = !this.leftStickConsumed && (!fP || "left" === fP),
          IP = !this.rightStickConsumed && (!fP || "right" === fP);
        return {
          frame: PP,
          dtMs: JP,
          isHeld: PP => {
            const JP = (0, AP.k)(PP);
            return sP[JP] && !GP[JP]
          },
          wasPressed: PP => {
            const JP = (0, AP.k)(PP);
            return sP[JP] && !SP[JP] && !GP[JP]
          },
          wasReleased: PP => {
            const JP = (0, AP.k)(PP);
            return !sP[JP] && SP[JP] && !lP[JP]
          },
          value: JP => {
            const RP = (0, AP.k)(JP);
            return GP[RP] ? 0 : PP.values[RP]
          },
          leftStick: wP ? PP.leftStick : {
            x: 0,
            y: 0
          },
          rightStick: IP ? PP.rightStick : {
            x: 0,
            y: 0
          },
          wokeDevice: RP
        }
      }
    }
  },
  10541: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => jP.f,
      h: () => jP.j,
      k: () => iP,
      l: () => WP,
      n: () => mP,
      o: () => OP
    });
    var AP = RP(71),
      fP = RP(1115),
      sP = RP(23),
      SP = RP(1781),
      GP = RP(36),
      lP = RP(10548),
      wP = RP(10502),
      IP = RP(10532),
      gP = RP(10498),
      jP = RP(2400),
      vP = RP(10551);
    const yP = {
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
      zP = "controllerSettings",
      pP = ["bindings", "promptFamily", "hideButtonHints", "swapSticks", "swapConfirmBack", "leaderboardButton"],
      xP = ["auto", ...lP.e],
      LP = PP => JP => "number" === typeof JP && Number.isFinite(JP) ? (0, vP.B)(JP, PP) : void 0,
      HP = PP => "boolean" === typeof PP ? PP : void 0,
      ZP = PP => JP => (0, fP.h)(PP, JP) ? JP : void 0,
      nP = {
        lookSensitivityX: LP(vP.pb),
        lookSensitivityY: LP(vP.pb),
        aimLookSensitivity: LP(vP.o),
        invertLookX: HP,
        invertLookY: HP,
        lookCurve: ZP(wP.I),
        lookDeadzone: LP(vP.H),
        moveDeadzone: LP(vP.H),
        swapSticks: HP,
        autoSprint: HP,
        sneakMode: ZP(["toggle", "hold"]),
        tapHoldTime: ZP(["short", "medium", "long"]),
        attackMode: ZP(["hold", "toggle"]),
        promptFamily: ZP(xP),
        hideButtonHints: HP,
        vibration: HP,
        cursorSpeed: LP(vP.E),
        cursorMagnetism: HP,
        buttonRepeat: ZP(wP.l),
        largePointer: HP,
        menuBackToCategories: HP,
        swapConfirmBack: HP,
        menuNavigation: ZP(["hybrid", "focus", "cursor"]),
        inventoryNavigation: ZP(["hybrid", "slot", "cursor"]),
        quickChat: ZP(["wheel", "off"]),
        leaderboardButton: ZP(["shop", "leaderboard"]),
        gyroAiming: HP,
        gyroSensitivity: LP(vP.T),
        gyroActivation: ZP(["always", "aiming", "button"]),
        gyroButton: ZP(wP.R),
        emoteButton: ZP(["tapHold", "wheel"])
      },
      DP = [{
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
      TP = PP => {
        const JP = {};
        if ("object" !== typeof PP || null === PP) return JP;
        for (const [RP, AP] of Object.entries(PP)) Object.prototype.hasOwnProperty.call(IP.i, RP) && (0, fP.h)(wP.R, AP) && (JP[RP] = AP);
        return JP
      },
      hP = PP => {
        const JP = {};
        for (const RP of Object.keys(yP))("bindings" === RP ? Object.keys(PP.bindings).length > 0 : PP[RP] !== yP[RP]) && (JP[RP] = PP[RP]);
        0 !== Object.keys(JP).length ? GP.h.setItem(zP, JP) : GP.h.removeItem(zP)
      };
    let aP = (() => {
        const PP = GP.h.getItem(zP),
          JP = (PP => {
            const JP = "object" === typeof PP && null !== PP ? PP : {},
              RP = {
                ...yP,
                bindings: TP(JP.bindings)
              };
            for (const fP of Object.keys(nP)) {
              const PP = nP[fP](JP[fP]);
              void 0 !== PP && (RP[fP] = PP)
            }
            const AP = Object.keys(JP).filter((PP => !!Object.prototype.hasOwnProperty.call(yP, PP) && ("bindings" === PP ? "object" !== typeof JP.bindings || null === JP.bindings || Object.keys(JP.bindings).length !== Object.keys(RP.bindings).length : RP[PP] !== JP[PP])));
            return AP.length > 0 && console.warn(`Stored controller settings had invalid values, replaced with defaults: ${AP.join(", ")}`), RP
          })(PP);
        return null !== PP && void 0 !== PP && hP(JP), JP
      })(),
      YP = {
        ...aP,
        ...(() => {
          if ("undefined" === typeof window) return {};
          const PP = {},
            JP = new URLSearchParams(window.location.search);
          for (const {
              param: RP,
              key: AP
            }
            of DP) {
            const fP = nP[AP](JP.get(RP));
            void 0 !== fP && (PP[AP] = fP)
          }
          return PP
        })()
      };
    const iP = () => YP,
      WP = () => {
        var PP, JP;
        const RP = iP().promptFamily;
        return "auto" !== RP ? RP : null !== (PP = null === (JP = gP.g.getActivePad()) || void 0 === JP ? void 0 : JP.family) && void 0 !== PP ? PP : "xbox"
      },
      mP = PP => {
        const JP = YP;
        aP = {
          ...aP,
          ...PP
        }, hP(aP), YP = {
          ...YP,
          ...PP
        }, (PP => {
          sP.m.lg(jP.j, YP), pP.some((JP => PP[JP] !== YP[JP])) && sP.m.lg(jP.f, YP)
        })(JP)
      },
      OP = () => {
        const [PP, JP] = (0, AP.useState)(YP);
        return (0, SP.h)(jP.j, JP), PP
      }
  },
  10992: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => fP
    });
    const AP = new Set(["Alt", "AltGraph", "Meta", "OS", "AudioVolumeUp", "AudioVolumeDown", "AudioVolumeMute", "MediaPlayPause", "MediaPlay", "MediaPause", "MediaStop", "MediaTrackNext", "MediaTrackPrevious", "BrowserBack", "BrowserForward", "BrowserHome", "GoBack", "LaunchApplication1", "LaunchApplication2", "LaunchMail", "PrintScreen", "Unidentified"]),
      fP = PP => AP.has(PP)
  },
  10498: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => jP.d,
      g: () => pP
    });
    var AP = RP(10502),
      fP = RP(10507);
    const sP = .1,
      SP = .3;
    class GP {
      constructor() {
        this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
      }
      observe(PP, JP) {
        const RP = null === this.lastMs ? 0 : Math.min(Math.max(0, JP - this.lastMs), 100);
        this.lastMs = JP;
        const AP = Math.hypot(PP.x, PP.y);
        if (AP >= SP) return this.anchor = null, void(this.returning = !0);
        AP >= sP || (this.returning = !1);
        const fP = this.anchor;
        if (!fP || Math.hypot(PP.x - fP.x, PP.y - fP.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
          x: PP.x,
          y: PP.y
        }, this.steadyMs = 0, void(this.anchorLearned = !1);
        if (this.steadyMs += RP, this.steadyMs < 1e3) return;
        const GP = Math.max(AP, Math.hypot(fP.x, fP.y));
        GP < sP ? this.deadzone = 0 : this.returning && (this.deadzone = GP + .05, this.anchorLearned = !0)
      }
      getDeadzone() {
        return this.deadzone
      }
      apply(PP) {
        return Math.hypot(PP.x, PP.y) < this.deadzone ? {
          x: 0,
          y: 0
        } : PP
      }
    }
    var lP = RP(10514),
      wP = RP(1744),
      IP = RP(1752),
      gP = RP(10523),
      jP = RP(2400);
    const vP = SP,
      yP = PP => {
        const JP = new Array(AP.P).fill(0);
        for (let RP = 0; RP < AP.P && RP < PP.buttons.length; RP++) {
          const fP = PP.buttons[RP];
          JP[RP] = fP.pressed && !(0, AP.H)(RP) ? Math.max(fP.value, AP.w) : fP.value
        }
        return JP
      },
      zP = (PP, JP) => {
        var RP, AP;
        return {
          x: null !== (RP = PP.axes[JP]) && void 0 !== RP ? RP : 0,
          y: null !== (AP = PP.axes[JP + 1]) && void 0 !== AP ? AP : 0
        }
      };
    const pP = new class {
      constructor(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : lP.d;
        this.readGamepads = PP, this.requireTrustedPads = JP, this.nativeReader = RP, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, this.loggedReadError = !1, this.frameListeners = new Set, this.connectionListeners = new Set, this.anyPadConnected = !1, this.connectedListeners = new Set, this.handleConnectionEvent = PP => {
          PP.isTrusted && this.trustedIndices.add(PP.gamepad.index), this.wake()
        }, this.handleDisconnectionEvent = PP => {
          this.trustedIndices.delete(PP.gamepad.index)
        }, this.cg = PP => {
          if (this.rafId = 0, !this.running) return;
          const JP = 0 === this.lastTimestampMs ? 16 : Math.min(100, PP - this.lastTimestampMs);
          this.lastTimestampMs = PP;
          try {
            this.poll(PP, JP)
          } finally {
            this.anyPadConnected && (this.rafId = requestAnimationFrame(this.cg))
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
      onFrame(PP) {
        return this.frameListeners.add(PP), () => {
          this.frameListeners.delete(PP)
        }
      }
      onActivePadChanged(PP) {
        return this.connectionListeners.add(PP), () => {
          this.connectionListeners.delete(PP)
        }
      }
      getActivePad() {
        return this.activeInfo
      }
      hasConnectedPad() {
        return this.anyPadConnected
      }
      onConnectedPadsChanged(PP) {
        return this.connectedListeners.add(PP), () => {
          this.connectedListeners.delete(PP)
        }
      }
      getActiveGamepad() {
        if (!this.activeInfo) return null;
        const PP = this.readPads()[this.activeInfo.index],
          JP = PP ? this.readPad(PP) : null;
        return JP && JP.id === this.activeInfo.id ? PP : null
      }
      poll(PP, JP) {
        var RP, fP;
        const sP = this.readPads();
        let SP = null,
          lP = !1;
        const wP = [],
          IP = Math.max(sP.length, this.slots.length);
        for (let HP = 0; HP < IP; HP++) {
          var gP;
          const JP = HP < sP.length ? sP[HP] : null,
            RP = JP ? this.readPad(JP) : null;
          if (!RP || !RP.connected || !this.isUsable(RP)) {
            this.slots[HP] = null;
            continue
          }
          let fP = this.slots[HP];
          fP && fP.id === RP.id || (fP = {
            id: RP.id,
            held: [],
            leftSettled: !1,
            rightSettled: !1,
            leftRest: new GP,
            rightRest: new GP
          }, this.slots[HP] = fP);
          const IP = zP(RP, 0),
            jP = zP(RP, 2);
          !fP.leftSettled && Math.hypot(IP.x, IP.y) < vP && (fP.leftSettled = !0), !fP.rightSettled && Math.hypot(jP.x, jP.y) < vP && (fP.rightSettled = !0), fP.leftRest.observe(IP, PP), fP.rightRest.observe(jP, PP);
          const pP = yP(RP),
            xP = (0, AP.p)(pP, fP.held),
            LP = fP.held,
            ZP = xP.map(((PP, JP) => PP && !LP[JP]));
          fP.held = xP;
          const nP = {
            pad: RP,
            slot: fP,
            values: pP
          };
          HP === (null === (gP = this.activeInfo) || void 0 === gP ? void 0 : gP.index) && RP.id === this.activeInfo.id ? (SP = nP, lP = ZP.includes(!0)) : ZP.includes(!0) && wP.push({
            polled: nP,
            rose: ZP
          })
        }
        const jP = this.slots.some((PP => null !== PP));
        if (jP !== this.anyPadConnected) {
          this.anyPadConnected = jP;
          for (const PP of this.connectedListeners) PP()
        }
        const pP = null !== (RP = null === (fP = SP) || void 0 === fP ? void 0 : fP.slot.held) && void 0 !== RP ? RP : [],
          xP = lP ? void 0 : wP.find((PP => {
            let {
              rose: JP
            } = PP;
            return JP.some(((PP, JP) => PP && !pP[JP]))
          }));
        if (xP ? (SP = xP.polled, this.setActive(xP.polled.pad)) : this.activeInfo && !SP && this.setActive(null), !SP || !this.activeInfo) return;
        const LP = ((PP, JP) => {
          let {
            pad: RP,
            slot: fP,
            values: sP
          } = PP;
          const SP = (0, AP.u)(JP);
          return SP.values = sP, fP.leftSettled && (SP.leftStick = fP.leftRest.apply(zP(RP, 0))), fP.rightSettled && (SP.rightStick = fP.rightRest.apply(zP(RP, 2))), SP
        })(SP, PP);
        for (const AP of this.frameListeners) AP(LP, JP, this.activeInfo)
      }
      readPad(PP) {
        const JP = this.readSnapshot(PP);
        return JP && (0, IP.h)(JP) ? (0, gP.c)(JP) : JP
      }
      readSnapshot(PP) {
        if (this.nativeReader) try {
          return this.nativeReader(PP)
        } catch {
          if (this.requireTrustedPads) return null
        }
        return this.requireTrustedPads ? null : (0, lP.i)(PP)
      }
      isUsable(PP) {
        return !(0, wP.h)(PP.id) && ("standard" !== PP.mapping ? (this.warnedNonStandardIds.has(PP.id) || (this.warnedNonStandardIds.add(PP.id), console.warn(`Controller "${PP.id}" has no standard button mapping, so it is ignored.`)), !1) : !this.requireTrustedPads || this.trustedIndices.has(PP.index))
      }
      setActive(PP) {
        this.activeInfo = PP ? {
          index: PP.index,
          id: PP.id,
          family: (0, fP.e)(PP.id, PP.vendorName)
        } : null;
        for (const JP of this.connectionListeners) JP(this.activeInfo)
      }
      readPads() {
        try {
          return this.readGamepads()
        } catch (PP) {
          return this.loggedReadError || (this.loggedReadError = !0, console.warn("Reading gamepads failed; controller input is unavailable.", PP)), []
        }
      }
      wake() {
        this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.cg))
      }
    }(lP.h, !0);
    pP.listenForConnections()
  },
  11077: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => sP,
      e: () => SP,
      h: () => GP,
      j: () => fP
    });
    var AP = RP(11085);
    const fP = PP => {
        const JP = [];
        PP.holdingGun && JP.push({
          kind: "reload"
        }), PP.touchscreenActionButton && JP.push({
          kind: "touchButton",
          label: PP.touchscreenActionButton
        });
        for (const sP of null !== (RP = null === (fP = PP.customButtons) || void 0 === fP ? void 0 : fP.filter(AP.f)) && void 0 !== RP ? RP : []) {
          var RP, fP;
          JP.push({
            kind: "customButton",
            id: sP.id,
            icon: sP.icon,
            description: sP.description
          })
        }
        return JP
      },
      sP = PP => PP.length >= 2,
      SP = PP => "specialAction" !== PP.kind,
      GP = (PP, JP) => {
        if (null === PP || null === JP) return PP === JP;
        if (PP.kind !== JP.kind) return !1;
        switch (PP.kind) {
          case "reload":
            return !0;
          case "specialAction":
            return PP.action === JP.action;
          case "customButton":
            return PP.id === JP.id && PP.icon === JP.icon;
          case "touchButton":
            return PP.label === JP.label
        }
      }
  },
  11002: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => AP
    });
    const AP = {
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
  11071: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => IP,
      c: () => vP,
      e: () => gP,
      i: () => yP
    });
    var AP = RP(71),
      fP = RP(23),
      sP = RP(1781),
      SP = RP(11077),
      GP = RP(11091);
    let lP = null;
    const wP = () => lP,
      IP = PP => {
        (0, SP.h)(lP, PP) || (lP = PP, fP.m.lg(GP.g, lP))
      },
      gP = () => {
        const [PP, JP] = (0, AP.useState)(wP);
        return (0, sP.h)(GP.g, JP), PP
      };
    let jP = !1;
    const vP = PP => {
        PP !== jP && (jP = PP, fP.m.lg(GP.j, PP))
      },
      yP = () => {
        const [PP, JP] = (0, AP.useState)(jP);
        return (0, sP.h)(GP.j, JP), PP
      }
  },
  11099: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => SP,
      c: () => GP
    });
    var AP = RP(23),
      fP = RP(11091);
    let sP = !1;
    const SP = () => sP,
      GP = PP => {
        PP !== sP && (sP = PP, AP.m.lg(fP.n, sP))
      }
  },
  11093: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => GP,
      d: () => lP
    });
    var AP = RP(23),
      fP = RP(11091);
    let sP = null,
      SP = 0;
    const GP = () => sP,
      lP = PP => {
        null === PP && null === sP || (sP = null === PP ? null : {
          id: ++SP,
          holdMs: PP
        }, AP.m.lg(fP.r, sP))
      }
  },
  11091: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => sP,
      g: () => AP,
      j: () => fP,
      n: () => GP,
      r: () => lP,
      v: () => wP,
      z: () => SP
    });
    const AP = "controllerActionHintChanged",
      fP = "controllerActionWheelHintChanged",
      sP = "controllerOpenChat",
      SP = "controllerSneakToggledChanged",
      GP = "controllerAttackLatchedChanged",
      lP = "controllerDropStackHoldChanged",
      wP = "controllerPickBlockHintChanged"
  },
  11105: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => SP,
      e: () => GP
    });
    var AP = RP(23),
      fP = RP(11091);
    let sP = !1;
    const SP = () => sP,
      GP = PP => {
        PP !== sP && (sP = PP, AP.m.lg(fP.v, sP))
      }
  },
  11181: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => SP,
      h: () => GP
    });
    var AP = RP(23),
      fP = RP(11091);
    let sP = !1;
    const SP = () => sP,
      GP = PP => {
        PP !== sP && (sP = PP, AP.m.lg(fP.z, sP))
      }
  },
  11037: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => AP
    });
    class AP {
      constructor() {
        this.downAtMs = null
      }
      update(PP, JP, RP, AP) {
        if (PP) return this.downAtMs = RP, null;
        if (null === this.downAtMs) return null;
        const fP = RP - this.downAtMs >= AP;
        return JP ? fP ? (this.downAtMs = null, "hold") : null : (this.downAtMs = null, fP ? "hold" : "tap")
      }
      release() {
        this.downAtMs = null
      }
    }
  },
  10580: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => gP,
      g: () => jP,
      j: () => GP,
      l: () => HP,
      o: () => LP
    });
    var AP = RP(36),
      fP = RP(10548),
      sP = RP(10502);
    const SP = (() => {
        try {
          return RP(10585)
        } catch {
          return null
        }
      })(),
      GP = [...sP.R, "LeftStick", "RightStick"],
      lP = new Map,
      wP = {
        xbox: "xbox",
        playstation: "playstation",
        nintendo: "nintendo",
        steamdeck: "steamdeck",
        generic: "xbox"
      },
      IP = (new Set(Object.values(wP)), {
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
      gP = (PP, JP) => {
        var RP, AP;
        return null !== (RP = null === (AP = IP[wP[PP]]) || void 0 === AP ? void 0 : AP[JP]) && void 0 !== RP ? RP : 1
      },
      jP = (PP, JP) => {
        const RP = `./${wP[PP]}/${JP}.svg`;
        let AP = lP.get(RP);
        return void 0 === AP && (AP = SP ? SP(RP) : "", lP.set(RP, AP)), AP
      },
      vP = new Set,
      yP = [],
      zP = PP => {
        if (!vP.has(PP)) {
          vP.add(PP);
          for (const JP of GP) {
            const RP = jP(PP, JP);
            if (RP) {
              const PP = new Image;
              PP.crossOrigin = "anonymous", PP.src = RP, yP.push(PP)
            }
          }
        }
      },
      pP = "controllerGlyphFamily";
    let xP = null;
    const LP = PP => {
        PP !== xP && (xP = PP, AP.h.setItem(pP, PP), zP(PP))
      },
      HP = () => {
        const PP = AP.h.getItem(pP);
        (0, fP.g)(PP) && PP !== xP && (xP = PP, zP(PP))
      }
  },
  11203: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => kP,
      h: () => qP
    });
    var AP = RP(71),
      fP = RP(23),
      sP = RP(1781),
      SP = RP(10529),
      GP = RP(10498),
      lP = RP(10562),
      wP = RP(10541);
    const IP = {
        x: 0,
        y: 0,
        z: 0
      },
      gP = Math.PI / 180,
      jP = PP => Math.hypot(PP.x, PP.y, PP.z),
      vP = (PP, JP) => ({
        x: PP.x * JP,
        y: PP.y * JP,
        z: PP.z * JP
      }),
      yP = (PP, JP) => ({
        x: PP.x + JP.x,
        y: PP.y + JP.y,
        z: PP.z + JP.z
      }),
      zP = (PP, JP) => ({
        x: PP.x - JP.x,
        y: PP.y - JP.y,
        z: PP.z - JP.z
      }),
      pP = PP => {
        const JP = jP(PP);
        return 0 === JP ? IP : vP(PP, 1 / JP)
      },
      xP = PP => ({
        min: {
          ...PP
        },
        max: {
          ...PP
        }
      }),
      LP = (PP, JP) => ({
        min: {
          x: Math.min(PP.min.x, JP.x),
          y: Math.min(PP.min.y, JP.y),
          z: Math.min(PP.min.z, JP.z)
        },
        max: {
          x: Math.max(PP.max.x, JP.x),
          y: Math.max(PP.max.y, JP.y),
          z: Math.max(PP.max.z, JP.z)
        }
      }),
      HP = (PP, JP) => PP.max.x - PP.min.x <= JP && PP.max.y - PP.min.y <= JP && PP.max.z - PP.min.z <= JP;
    class ZP {
      constructor() {
        this.bias = IP, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = IP, this.windowSec = 0
      }
      update(PP) {
        const JP = this.gyroRange ? LP(this.gyroRange, PP.gyro) : xP(PP.gyro),
          RP = PP.accel ? this.accelRange ? LP(this.accelRange, PP.accel) : xP(PP.accel) : null;
        if (!HP(JP, 1) || RP && !HP(RP, .01)) return void this.restartWindow(PP);
        if (this.gyroRange = JP, this.accelRange = RP, this.sum = yP(this.sum, vP(PP.gyro, PP.dtSec)), this.windowSec += PP.dtSec, this.windowSec < 1) return;
        const AP = vP(this.sum, 1 / this.windowSec);
        if (jP(AP) > 5) return;
        const fP = zP(AP, this.bias);
        let sP = 0;
        !this.calibrated || this.windowSec >= 3 ? sP = 1 : jP(fP) <= 1 && (sP = Math.min(1, PP.dtSec / 1)), this.bias = yP(this.bias, vP(fP, sP)), this.calibrated = this.calibrated || sP > 0
      }
      correct(PP) {
        return zP(PP, this.bias)
      }
      getBias() {
        return this.bias
      }
      isCalibrated() {
        return this.calibrated
      }
      reset() {
        this.bias = IP, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = IP, this.windowSec = 0
      }
      restartWindow(PP) {
        this.gyroRange = xP(PP.gyro), this.accelRange = PP.accel ? xP(PP.accel) : null, this.sum = IP, this.windowSec = 0
      }
    }
    class nP {
      constructor() {
        this.down = null
      }
      update(PP, JP, RP) {
        const AP = pP(vP(JP, -1));
        if (!this.down) return this.down = AP, AP;
        const fP = vP(PP, gP * RP),
          sP = this.down,
          SP = {
            x: sP.x - (fP.y * sP.z - fP.z * sP.y),
            y: sP.y - (fP.z * sP.x - fP.x * sP.z),
            z: sP.z - (fP.x * sP.y - fP.y * sP.x)
          },
          GP = 0 === jP(AP) ? 0 : Math.min(1, RP / .25);
        var lP, wP;
        return this.down = pP((wP = GP, yP(lP = SP, vP(zP(AP, lP), wP)))), this.down
      }
      reset() {
        this.down = null
      }
    }
    class DP {
      constructor() {
        this.entries = [], this.windowSec = 0
      }
      apply(PP, JP, RP) {
        const AP = Math.hypot(PP, JP),
          fP = Math.max(0, Math.min(1, (AP - 2) / 2)),
          sP = {
            yaw: PP * (1 - fP),
            pitch: JP * (1 - fP),
            dtSec: RP
          };
        for (this.entries.push(sP), this.windowSec += RP; this.entries.length > 1 && this.windowSec - this.entries[0].dtSec >= .125;) this.windowSec -= this.entries[0].dtSec, this.entries.shift();
        let SP = 0,
          GP = 0;
        for (const wP of this.entries) SP += wP.yaw * wP.dtSec, GP += wP.pitch * wP.dtSec;
        const lP = this.windowSec > 0 ? {
          yaw: SP / this.windowSec,
          pitch: GP / this.windowSec
        } : {
          yaw: sP.yaw,
          pitch: sP.pitch
        };
        return {
          yaw: PP * fP + lP.yaw,
          pitch: JP * fP + lP.pitch
        }
      }
      reset() {
        this.entries = [], this.windowSec = 0
      }
    }
    class TP {
      constructor() {
        this.calibrator = new ZP, this.gravity = new nP, this.smoother = new DP
      }
      process(PP, JP, RP) {
        const AP = Math.max(0, Math.min(.05, JP));
        this.calibrator.update({
          ...PP,
          dtSec: AP
        });
        const fP = this.calibrator.correct(PP.gyro);
        let sP = fP.y;
        "player" === RP && PP.accel && (sP = ((PP, JP) => {
          const RP = PP.y * JP.y + PP.z * JP.z;
          return -Math.sign(RP) * Math.min(1.41 * Math.abs(RP), Math.hypot(PP.y, PP.z))
        })(fP, this.gravity.update(fP, PP.accel, AP)));
        const SP = this.smoother.apply(sP, fP.x, AP),
          GP = ((PP, JP) => {
            const RP = Math.hypot(PP, JP);
            if (RP >= 1) return {
              yaw: PP,
              pitch: JP
            };
            const AP = RP / 1;
            return {
              yaw: PP * AP,
              pitch: JP * AP
            }
          })(SP.yaw, SP.pitch);
        return {
          yawDeg: GP.yaw * AP,
          pitchDeg: GP.pitch * AP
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
    const hP = (PP, JP) => {
      var RP, AP, fP;
      const sP = JP * gP,
        SP = null !== (RP = PP.beta) && void 0 !== RP ? RP : 0,
        GP = null !== (AP = PP.gamma) && void 0 !== AP ? AP : 0;
      return {
        x: SP * Math.cos(sP) - GP * Math.sin(sP),
        y: SP * Math.sin(sP) + GP * Math.cos(sP),
        z: null !== (fP = PP.alpha) && void 0 !== fP ? fP : 0
      }
    };
    var aP = RP(11211);
    class YP {
      constructor(PP, JP, RP) {
        this.hid = PP, this.sink = JP, this.onControllersChanged = RP, this.controllers = new Map, this.running = !1, this.openedCount = 0, this.opening = new Set, this.disconnectedWhileOpening = new Set, this.switchPacketCounter = 0, this.onConnect = PP => {
          this.openController(PP.device).catch((PP => {
            console.warn("Could not open motion controller", PP)
          }))
        }, this.onDisconnect = PP => {
          this.opening.has(PP.device) && this.disconnectedWhileOpening.add(PP.device);
          const JP = this.controllers.get(PP.device);
          JP && (this.forget(JP), this.onControllersChanged())
        }
      }
      async start() {
        if (this.running) return;
        this.running = !0, this.hid.addEventListener("connect", this.onConnect), this.hid.addEventListener("disconnect", this.onDisconnect);
        const PP = await this.hid.getDevices();
        for (const JP of PP) await this.openController(JP).catch((PP => {
          console.warn("Could not open motion controller", PP)
        }))
      }
      stop() {
        this.running = !1, this.hid.removeEventListener("connect", this.onConnect), this.hid.removeEventListener("disconnect", this.onDisconnect);
        for (const PP of [...this.controllers.values()]) this.forget(PP);
        this.onControllersChanged()
      }
      async request() {
        const PP = await this.hid.requestDevice({
          filters: aP.h
        });
        let JP = 0;
        for (const RP of PP) await this.openController(RP).catch((PP => {
          console.warn("Could not open motion controller", PP), JP++
        }));
        return JP
      }
      async hasGrantedController() {
        return (await this.hid.getDevices()).some((PP => null !== (0, aP.e)(PP.vendorId, PP.productId)))
      }
      getConnectedKinds() {
        return [...this.controllers.values()].map((PP => PP.kind))
      }
      forget(PP) {
        PP.device.removeEventListener("inputreport", PP.onReport), this.controllers.get(PP.device) === PP && this.controllers.delete(PP.device)
      }
      async openController(PP) {
        const JP = (0, aP.e)(PP.vendorId, PP.productId);
        if (!JP || !this.running || this.controllers.has(PP) || this.opening.has(PP)) return;
        this.opening.add(PP);
        let RP = !1;
        try {
          PP.opened || await PP.open()
        } finally {
          this.opening.delete(PP), RP = this.disconnectedWhileOpening.delete(PP)
        }
        if (RP) return void PP.close().catch((PP => {
          console.debug("Could not close an unplugged motion controller", PP)
        }));
        if (!this.running) return;
        const AP = {
          device: PP,
          kind: JP,
          lastClock: null,
          lastEventMs: null,
          lastReadingMs: -1 / 0,
          openedOrder: this.openedCount++,
          onReport: PP => {
            this.onReport(AP, PP)
          }
        };
        this.controllers.set(PP, AP), PP.addEventListener("inputreport", AP.onReport), this.onControllersChanged();
        try {
          await this.enableMotion(AP)
        } catch (fP) {
          console.warn(`Could not turn on motion for ${JP}`, fP), this.controllers.get(PP) === AP && (this.forget(AP), this.onControllersChanged())
        }
      }
      async enableMotion(PP) {
        let {
          device: JP,
          kind: RP
        } = PP;
        if ((0, aP.f)(RP))
          for (const AP of aP.r[RP]) await JP.receiveFeatureReport(AP).catch((PP => {
            console.debug(`Motion controller feature report ${AP} unavailable`, PP)
          }));
        else
          for (let AP = 0; AP < 2; AP++)
            for (const {
                subcommand: PP,
                args: RP
              }
              of aP.s) await JP.sendReport(aP.u, (0, aP.b)(this.switchPacketCounter++, PP, RP)), await new Promise((PP => {
              setTimeout(PP, 60)
            }))
      }
      onReport(PP, JP) {
        const RP = (0, aP.l)(PP.kind, JP.reportId, JP.data, PP.device.productId);
        if (!RP) return;
        const AP = null === PP.lastEventMs ? 0 : (JP.timeStamp - PP.lastEventMs) / 1e3;
        PP.lastEventMs = JP.timeStamp;
        let fP = RP.dtSec;
        if (null !== fP && AP > 0 && (fP = Math.max(.001, Math.min(.017, AP / RP.readings.length))), null === fP && null !== RP.sensorClock && (0, aP.f)(PP.kind)) {
          const JP = (0, aP.p)(PP.kind, PP.lastClock, RP.sensorClock);
          PP.lastClock = RP.sensorClock, fP = 0 === JP ? null : JP
        }
        if (PP.lastReadingMs = JP.timeStamp, this.isPreferred(PP, JP.timeStamp))
          for (const SP of RP.readings) {
            var sP;
            this.sink(SP, null !== (sP = fP) && void 0 !== sP ? sP : AP, `hid${PP.openedOrder}`)
          }
      }
      isPreferred(PP, JP) {
        const RP = PP => 1e6 * aP.k[PP.kind] + PP.openedOrder;
        for (const AP of this.controllers.values())
          if (AP !== PP && JP - AP.lastReadingMs < 500 && RP(AP) < RP(PP)) return !1;
        return !0
      }
    }
    var iP = RP(115);
    const WP = () => DeviceMotionEvent,
      mP = () => "undefined" !== typeof window && "undefined" !== typeof DeviceMotionEvent && window.isSecureContext && (0, iP.isMobile)(),
      OP = () => {
        var PP;
        const JP = null === (PP = window.screen.orientation) || void 0 === PP ? void 0 : PP.angle;
        return "number" === typeof JP ? JP : "number" === typeof window.orientation ? window.orientation : 0
      };
    class rP {
      constructor(PP, JP) {
        this.sink = PP, this.onStateChanged = JP, this.state = "off", this.lastEventMs = null, this.noSensorTimer = null, this.wanted = !1, this.permissionRequest = null, this.granted = !1, this.onGesture = () => {
          this.requestPermission().catch((PP => {
            console.warn("Could not enable the motion sensor", PP)
          }))
        }, this.onMotion = PP => {
          const JP = PP.rotationRate;
          if (!JP || null === JP.alpha && null === JP.beta && null === JP.gamma) return;
          const RP = null === this.lastEventMs ? 0 : (PP.timeStamp - this.lastEventMs) / 1e3;
          this.lastEventMs = PP.timeStamp, this.clearNoSensorTimer(), this.setState("on"), this.sink({
            gyro: hP(JP, OP()),
            accel: null
          }, RP, "phone")
        }
      }
      getState() {
        return this.state
      }
      start() {
        if (this.wanted = !0, "off" === this.state) return "function" !== typeof WP().requestPermission || this.granted ? void this.listen() : (this.setState("needsPermission"), void this.armGestureRequest())
      }
      requestPermission() {
        return this.permissionRequest || (this.permissionRequest = this.askPermission().finally((() => {
          this.permissionRequest = null
        }))), this.permissionRequest
      }
      async askPermission() {
        const PP = WP().requestPermission;
        if (!this.wanted) return;
        if ("function" !== typeof PP) return void this.listen();
        let JP;
        this.disarmGestureRequest();
        try {
          JP = await PP.call(DeviceMotionEvent)
        } catch (RP) {
          throw this.wanted && "needsPermission" === this.state && this.armGestureRequest(), RP
        }
        this.wanted && ("granted" === JP ? (this.granted = !0, this.listen()) : this.setState("denied"))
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
      setState(PP) {
        this.state !== PP && (this.state = PP, this.onStateChanged())
      }
    }
    const XP = "controllerGyroStatusChanged",
      oP = {
        bK: 0,
        PB: 0
      },
      NP = PP => {
        var JP, RP;
        return "undefined" === typeof document || (null === (JP = null === (RP = document.featurePolicy) || void 0 === RP ? void 0 : RP.allowsFeature(PP)) || void 0 === JP || JP)
      };
    class cP {
      constructor() {
        this.processor = new TP, this.hid = void 0, this.hidBlocked = void 0, this.phone = void 0, this.phoneBlocked = void 0, this.source = null, this.pendingYawDeg = 0, this.pendingPitchDeg = 0, this.lastDrainMs = -1 / 0, this.lastHidReadingMs = -1 / 0, this.running = !1, this.phoneRunning = !1, this.syncWithSettings = PP => {
          const JP = PP.gyroAiming && GP.g.hasConnectedPad();
          var RP, AP;
          JP !== this.phoneRunning && (this.phoneRunning = JP, JP ? null === (RP = this.phone) || void 0 === RP || RP.start() : null === (AP = this.phone) || void 0 === AP || AP.stop());
          if (PP.gyroAiming !== this.running) {
            var fP, sP;
            if (this.running = PP.gyroAiming, this.running) null === (fP = this.hid) || void 0 === fP || fP.start().catch((PP => {
              console.warn("Could not open motion controllers", PP)
            }));
            else null === (sP = this.hid) || void 0 === sP || sP.stop(), this.processor.reset(), this.source = null, this.discardPending();
            this.publishStatus()
          }
        }, this.publishStatus = () => {
          fP.m.lg(XP, this.getStatus())
        };
        const PP = (() => {
            var PP;
            return "undefined" !== typeof navigator && window.isSecureContext && null !== (PP = navigator.hid) && void 0 !== PP ? PP : null
          })(),
          JP = NP("hid");
        this.hidBlocked = null !== PP && !JP, this.hid = PP && JP ? new YP(PP, ((PP, JP, RP) => {
          this.lastHidReadingMs = performance.now(), this.feed(PP, JP, "player", RP)
        }), this.publishStatus) : null;
        const RP = NP("accelerometer") && NP("gyroscope");
        this.phoneBlocked = mP() && !RP, this.phone = mP() && RP ? new rP(((PP, JP, RP) => {
          performance.now() - this.lastHidReadingMs >= 500 && this.feed(PP, JP, "local", RP)
        }), this.publishStatus) : null, fP.m.subscribe(wP.h, this.syncWithSettings), GP.g.onConnectedPadsChanged((() => {
          this.syncWithSettings((0, wP.k)()), this.publishStatus()
        })), this.syncWithSettings((0, wP.k)())
      }
      isSupported() {
        return null !== this.hid || null !== this.phone
      }
      getStatus() {
        var PP, JP, RP, AP;
        return {
          hidSupported: null !== this.hid,
          hidBlocked: this.hidBlocked,
          phoneSupported: null !== this.phone,
          phoneBlocked: this.phoneBlocked,
          controllers: null !== (PP = null === (JP = this.hid) || void 0 === JP ? void 0 : JP.getConnectedKinds()) && void 0 !== PP ? PP : [],
          phoneMotion: null !== (RP = null === (AP = this.phone) || void 0 === AP ? void 0 : AP.getState()) && void 0 !== RP ? RP : "off",
          padConnected: GP.g.hasConnectedPad()
        }
      }
      async connectController() {
        return this.hid ? this.hid.request() : 0
      }
      async connectControllerIfNoneGranted() {
        this.hid && !await this.hid.hasGrantedController() && await this.hid.request()
      }
      async allowPhoneMotion() {
        var PP;
        await (null === (PP = this.phone) || void 0 === PP ? void 0 : PP.requestPermission())
      }
      drainLookDelta() {
        const PP = performance.now();
        PP - this.lastDrainMs > 500 && this.discardPending(), this.lastDrainMs = PP;
        const JP = {
          yawDeg: this.pendingYawDeg,
          pitchDeg: this.pendingPitchDeg
        };
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0;
        const RP = (0, wP.k)();
        return RP.gyroAiming && (PP => {
          let {
            activation: JP,
            isHeld: RP,
            useButton: AP,
            gyroButton: fP
          } = PP;
          return "always" === JP || RP("aiming" === JP ? AP : fP)
        })({
          activation: RP.gyroActivation,
          isHeld: PP => lP.d.isButtonHeld(PP),
          useButton: (0, SP.j)("use"),
          gyroButton: RP.gyroButton
        }) ? ((PP, JP) => ({
          bK: -PP.yawDeg * JP * gP,
          PB: -PP.pitchDeg * JP * gP
        }))(JP, RP.gyroSensitivity) : oP
      }
      discardPending() {
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0
      }
      injectMotion(PP, JP) {
        this.feed(PP, JP, "local", "injected")
      }
      getCalibration() {
        return this.processor.getCalibration()
      }
      feed(PP, JP, RP, AP) {
        this.source !== AP && (this.processor.reset(), this.source = AP);
        const fP = this.processor.process(PP, JP, RP);
        this.pendingYawDeg += fP.yawDeg, this.pendingPitchDeg += fP.pitchDeg
      }
    }
    let FP = null;
    const kP = () => (FP || (FP = new cP), FP),
      qP = () => {
        const [PP, JP] = (0, AP.useState)((() => kP().getStatus()));
        return (0, sP.h)(XP, JP), (0, AP.useEffect)((() => {
          JP(kP().getStatus())
        }), []), PP
      }
  },
  11211: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => nP,
      e: () => lP,
      f: () => AP,
      h: () => GP,
      j: () => wP,
      k: () => IP,
      l: () => LP,
      p: () => pP,
      r: () => TP,
      s: () => DP,
      u: () => HP
    });
    const AP = PP => "dualShock4" === PP || "dualSense" === PP,
      fP = 1356,
      sP = 1406,
      SP = [{
        vendorId: fP,
        productId: 1476,
        kind: "dualShock4"
      }, {
        vendorId: fP,
        productId: 2508,
        kind: "dualShock4"
      }, {
        vendorId: fP,
        productId: 2976,
        kind: "dualShock4"
      }, {
        vendorId: fP,
        productId: 3302,
        kind: "dualSense"
      }, {
        vendorId: fP,
        productId: 3570,
        kind: "dualSense"
      }, {
        vendorId: sP,
        productId: 8201,
        kind: "switchPro"
      }, {
        vendorId: sP,
        productId: 8198,
        kind: "joyConLeft"
      }, {
        vendorId: sP,
        productId: 8199,
        kind: "joyConRight"
      }],
      GP = SP.map((PP => {
        let {
          vendorId: JP,
          productId: RP
        } = PP;
        return {
          vendorId: JP,
          productId: RP
        }
      })),
      lP = (PP, JP) => {
        var RP, AP;
        return null !== (RP = null === (AP = SP.find((RP => RP.vendorId === PP && RP.productId === JP))) || void 0 === AP ? void 0 : AP.kind) && void 0 !== RP ? RP : null
      },
      wP = {
        dualShock4: "DualShock 4",
        dualSense: "DualSense",
        switchPro: "Switch Pro Controller",
        joyConLeft: "Joy-Con (L)",
        joyConRight: "Joy-Con (R)"
      },
      IP = {
        dualSense: 0,
        dualShock4: 0,
        switchPro: 0,
        joyConRight: 1,
        joyConLeft: 2
      },
      gP = 2e3 / 32767,
      jP = 1 / 8192,
      vP = 936 / 13371,
      yP = (PP, JP, RP) => ({
        x: PP.getInt16(JP, !0) * RP,
        y: PP.getInt16(JP + 2, !0) * RP,
        z: PP.getInt16(JP + 4, !0) * RP
      }),
      zP = PP => 0 === PP.x && 0 === PP.y && 0 === PP.z,
      pP = (PP, JP, RP) => null === JP ? null : "dualShock4" === PP ? 16 * (RP - JP & 65535) / 3 / 1e6 : (RP - JP >>> 0) / 3 / 1e6,
      xP = (PP, JP) => "joyConRight" === JP ? {
        x: PP.y,
        y: -PP.z,
        z: -PP.x
      } : {
        x: -PP.y,
        y: PP.z,
        z: -PP.x
      },
      LP = (PP, JP, RP, fP) => AP(PP) ? ((PP, JP, RP, AP) => {
        const fP = ((PP, JP, RP) => "dualShock4" === PP ? 1 === JP && RP >= 63 ? 0 : 17 === JP && RP >= 65 ? 2 : null : 1 === JP && RP >= 62 ? 0 : 49 === JP && RP >= 63 ? 1 : null)(PP, JP, RP.byteLength);
        if (null === fP) return null;
        if (2976 === AP && 1 === JP && 0 !== (4 & RP.getUint8(30))) return null;
        const sP = fP + ("dualShock4" === PP ? 12 : 15),
          SP = yP(RP, sP, gP),
          GP = yP(RP, sP + 6, jP);
        return zP(SP) && zP(GP) ? null : {
          readings: [{
            gyro: SP,
            accel: GP
          }],
          dtSec: null,
          sensorClock: "dualShock4" === PP ? RP.getUint16(fP + 9, !0) : RP.getUint32(fP + 27, !0)
        }
      })(PP, JP, RP, fP) : ((PP, JP, RP) => {
        if (48 !== JP && 49 !== JP || RP.byteLength < 48) return null;
        const AP = [];
        for (let fP = 0; fP < 3; fP++) {
          const JP = yP(RP, 12 + 12 * fP, 244e-6),
            sP = yP(RP, 18 + 12 * fP, vP);
          if (zP(sP) && zP(JP)) return null;
          AP.push({
            gyro: xP(sP, PP),
            accel: xP(JP, PP)
          })
        }
        return {
          readings: AP,
          dtSec: .005,
          sensorClock: null
        }
      })(PP, JP, RP),
      HP = 1,
      ZP = [0, 1, 64, 64, 0, 1, 64, 64],
      nP = (PP, JP, RP) => new Uint8Array([15 & PP, ...ZP, JP, ...RP]),
      DP = [{
        subcommand: 64,
        args: [1]
      }, {
        subcommand: 3,
        args: [48]
      }],
      TP = {
        dualShock4: [2, 5],
        dualSense: [5]
      }
  },
  10571: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => cP,
      f: () => BP,
      i: () => DP,
      j: () => vP.m,
      m: () => qP,
      q: () => kP,
      r: () => TP,
      u: () => eP,
      y: () => vP.p,
      B: () => vP.s,
      F: () => QP,
      I: () => vP.v,
      L: () => rP
    });
    var AP = RP(71),
      fP = RP(16),
      sP = RP(23),
      SP = RP(1781),
      GP = RP(1548),
      lP = RP(10541),
      wP = RP(10573),
      IP = RP(10507),
      gP = RP(10498),
      jP = RP(10580),
      vP = RP(1725),
      yP = RP(10502),
      zP = RP(10992),
      pP = RP(5943),
      xP = RP(805);
    class LP {
      constructor(PP) {
        this.deps = PP, this.pads = new Map
      }
      observe(PP, JP, RP) {
        if (!this.deps.touchOnly) return;
        const AP = this.pads.get(JP.id);
        "proven" !== AP && RP ? (this.pads.set(JP.id, "proven"), void 0 !== AP && this.deps.onReleased(JP, PP, PP.timestampMs - AP)) : void 0 === AP && (this.pads.set(JP.id, PP.timestampMs), this.deps.onHeld(JP, PP)), this.deps.setMayHide("proven" === this.pads.get(JP.id))
      }
    }
    const HP = PP => PP.values.flatMap(((PP, JP) => PP >= yP.J ? [String(JP)] : [])).join(",") || "none",
      ZP = (PP, JP, AP, fP, sP) => {
        const SP = (0, vP.h)(),
          GP = document.visibilityState,
          lP = document.hasFocus(),
          wP = "held" === PP ? "touch HUD pad held" : "touch HUD pad released";
        Promise.all([Promise.resolve().then((() => RP(5129))), Promise.resolve().then((() => RP(1556))), Promise.resolve().then((() => RP(832)))]).then((RP => {
          let [{
            logControllerHudHoldToGtag: IP
          }, {
            logClientLineFromEveryPage: gP
          }, {
            siteUsed: jP
          }] = RP;
          IP(PP, JP.family, null === sP ? void 0 : Math.round(sP / 1e3)), gP(wP, nP(JP, AP, fP, sP, SP, GP, lP, jP))
        }), (() => {}))
      },
      nP = (PP, JP, RP, AP, fP, sP, SP, GP) => {
        var lP;
        const wP = {
          pad_id: PP.id.slice(0, 120),
          pad_family: PP.family,
          pad_mapping: null !== (lP = null === RP || void 0 === RP ? void 0 : RP.mapping) && void 0 !== lP ? lP : "unread",
          pad_axes: RP ? String(RP.axes.length) : "unread",
          pad_buttons: RP ? String(RP.buttons.length) : "unread",
          pressed: HP(JP),
          ms_since_touch: null === fP ? "none" : String(Math.round(JP.timestampMs - fP)),
          visibility: sP,
          focused: String(SP),
          site: GP
        };
        return null !== AP && (wP.held_ms = String(Math.round(AP))), wP
      };
    const DP = PP => !PP.repeat && !(0, zP.d)(PP.key),
      TP = "PadHidesCursor";
    let hP = !1;
    const aP = PP => {
        PP !== hP && (hP = PP, document.documentElement.classList.toggle(TP, PP))
      },
      YP = new class {
        constructor() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
        observe(PP) {
          let JP = !1,
            RP = !1;
          PP.values.forEach(((PP, AP) => {
            const fP = PP >= (this.buttonsDown[AP] ? yP.N : yP.J);
            fP && !this.buttonsDown[AP] && (JP = !0, RP = !0), this.buttonsDown[AP] = fP
          }));
          return [PP.leftStick, PP.rightStick].forEach(((PP, AP) => {
            const fP = this.stickAnchors[AP];
            Math.hypot(PP.x, PP.y) < (fP ? yP.N : .3) ? this.stickAnchors[AP] = null : (!fP || Math.hypot(PP.x - fP.x, PP.y - fP.y) >= .3) && (this.stickAnchors[AP] = {
              x: PP.x,
              y: PP.y
            }, JP = !0, RP ||= !fP)
          })), JP && (this.lastActivityMs = PP.timestampMs), this.onlyMovedOn = JP && !RP, JP
        }
        wasOnlyMoveOn() {
          return this.onlyMovedOn
        }
        isHolding(PP) {
          return !(PP - this.lastActivityMs >= 1e3) && (this.buttonsDown.some((PP => PP)) || this.stickAnchors.some((PP => null !== PP)))
        }
        isStickOffRest() {
          return this.stickAnchors.some((PP => null !== PP))
        }
        reset() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
      },
      iP = (WP = () => gP.g.getActiveGamepad(), new LP({
        touchOnly: "touchOnly" === (0, xP.b)(),
        setMayHide: vP.r,
        onHeld: (PP, JP) => {
          ZP("held", PP, JP, WP(), null)
        },
        onReleased: (PP, JP, RP) => {
          ZP("released", PP, JP, WP(), RP)
        }
      }));
    var WP;
    let mP = null,
      OP = !1;
    const rP = () => OP;
    let XP = null,
      oP = !1,
      NP = null;
    const cP = () => NP;
    let FP = !1;
    const kP = (PP, JP) => {
        if (!YP.observe(PP)) return !1;
        if (iP.observe(PP, JP, YP.isStickOffRest()), FP && YP.wasOnlyMoveOn() && !(0, vP.m)()) return !1;
        FP = !1, OP = !1;
        const RP = !(0, vP.m)();
        return RP && (mP = PP, NP = !hP && oP && XP ? {
          ...XP
        } : null), oP = !1, (0, vP.p)("gamepad"), aP(!0), (0, jP.o)((0, lP.l)()), RP
      },
      qP = PP => !(0, vP.m)() || PP === mP,
      eP = () => {
        YP.reset()
      },
      dP = () => {
        const PP = fP.e.get("activeInputDevice"),
          JP = "gamepad" === PP ? gP.g.getActivePad() : null;
        return {
          device: PP,
          inGame: (0, GP.r)(),
          padMovesMouse: null !== JP && (0, IP.h)(JP.id)
        }
      },
      KP = PP => {
        document.pointerLockElement ? XP = null : (XP ??= {
          x: 0,
          y: 0
        }, XP.x = PP.clientX, XP.y = PP.clientY)
      },
      BP = () => {
        const PP = new pP.d,
          JP = JP => {
            PP.reset(), FP = !1, (0, vP.p)(JP)
          },
          RP = PP => {
            if (PP.isTrusted) {
              if (PP instanceof KeyboardEvent) {
                if ((0, vP.o)(PP), !DP(PP)) return;
                OP = !0
              }
              if (PP instanceof PointerEvent && "touch" === PP.pointerType) return XP = null, void JP("touch");
              PP instanceof PointerEvent && (KP(PP), oP = !0), ("pointerdown" !== PP.type || (PP => {
                let {
                  device: JP,
                  inGame: RP,
                  padMovesMouse: AP
                } = PP;
                return !("gamepad" === JP && AP && RP)
              })(dP())) && JP("keyboardMouse")
            }
          },
          AP = PP => {
            PP.isTrusted && (XP = null, JP("touch"))
          },
          SP = PP => {
            PP.isTrusted && "touch" !== PP.pointerType && !PP.relatedTarget && (XP = null)
          },
          GP = RP => {
            if (!RP.isTrusted || "touch" === RP.pointerType) return;
            KP(RP);
            const AP = RP.movementX || 0,
              sP = RP.movementY || 0;
            if (0 === AP && 0 === sP) return;
            if (oP = !0, aP(!1), "keyboardMouse" === fP.e.get("activeInputDevice")) return;
            const SP = YP.isHolding(RP.timeStamp),
              GP = dP(),
              lP = (PP => {
                let {
                  device: JP,
                  inGame: RP,
                  padMovesMouse: AP,
                  padHolding: fP
                } = PP;
                return ("gamepad" !== JP || !AP) && "keyboardMouse" !== JP && (RP || !fP)
              })({
                ...GP,
                inGame: GP.inGame && (0, wP.d)(),
                padHolding: SP
              });
            lP && PP.add(AP, sP, RP.timeStamp) && (JP("keyboardMouse"), FP = YP.isStickOffRest())
          },
          lP = PP => {
            aP("gamepad" === PP)
          },
          IP = {
            capture: !0,
            passive: !0
          };
        window.addEventListener("keydown", RP, IP), window.addEventListener("pointerdown", RP, IP), window.addEventListener("wheel", RP, IP), window.addEventListener("touchstart", AP, IP), window.addEventListener("pointermove", GP, IP), window.addEventListener("pointerout", SP, IP);
        const gP = sP.m.subscribe("appManagerUpdated|activeInputDevice", lP);
        return lP(fP.e.get("activeInputDevice")), () => {
          window.removeEventListener("keydown", RP, IP), window.removeEventListener("pointerdown", RP, IP), window.removeEventListener("wheel", RP, IP), window.removeEventListener("touchstart", AP, IP), window.removeEventListener("pointermove", GP, IP), window.removeEventListener("pointerout", SP, IP), XP = null, sP.m.unsubscribe(gP), aP(!1)
        }
      },
      QP = () => {
        const [PP, JP] = (0, AP.useState)(lP.l);
        return (0, SP.h)(lP.e, (() => {
          JP((0, lP.l)())
        })), (0, SP.h)(gP.e, (() => {
          JP((0, lP.l)())
        })), PP
      }
  },
  10548: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => AP,
      g: () => fP
    });
    const AP = ["xbox", "playstation", "nintendo", "steamdeck", "generic"],
      fP = PP => AP.includes(PP)
  },
  11028: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => SP,
      e: () => sP,
      g: () => lP,
      k: () => GP
    });
    var AP = RP(1781),
      fP = RP(1740);
    const sP = "controllerInventoryCursorChanged",
      SP = {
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
      GP = () => {
        var PP, JP;
        return (0, AP.l)(sP, null !== (PP = null === (JP = (0, fP.f)()) || void 0 === JP ? void 0 : JP.getInventoryCursorState()) && void 0 !== PP ? PP : SP)
      },
      lP = () => {
        var PP, JP;
        return null !== (PP = null === (JP = (0, fP.f)()) || void 0 === JP ? void 0 : JP.isPadSteppingSlots()) && void 0 !== PP && PP
      }
  },
  11022: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => jP,
      g: () => GP,
      i: () => lP,
      j: () => SP,
      l: () => sP,
      p: () => IP,
      r: () => gP
    });
    let AP = null;
    const fP = new Set,
      sP = PP => (AP = PP, () => {
        if (AP === PP) {
          AP = null;
          for (const PP of fP) PP()
        }
      }),
      SP = PP => (fP.add(PP), () => {
        fP.delete(PP)
      }),
      GP = () => AP,
      lP = () => null !== AP;
    let wP = null;
    const IP = PP => {
        wP = PP
      },
      gP = () => {
        const PP = wP;
        return wP = null, PP
      },
      jP = (PP, JP) => {
        var RP, AP;
        return null !== (RP = null !== (AP = PP.find((PP => PP.element === JP))) && void 0 !== AP ? AP : PP.find((PP => PP.element.contains(JP)))) && void 0 !== RP ? RP : null
      }
  },
  11030: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => sP,
      f: () => SP
    });
    var AP = RP(71);
    const fP = new WeakMap,
      sP = PP => {
        var JP, RP;
        return null !== (JP = null === (RP = fP.get(PP)) || void 0 === RP ? void 0 : RP.current) && void 0 !== JP ? JP : null
      },
      SP = (PP, JP) => {
        const RP = (0, AP.useRef)(JP);
        RP.current = JP;
        const sP = (0, AP.useRef)(null);
        (0, AP.useEffect)((() => {
          const JP = PP.current,
            AP = sP.current;
          JP !== AP && (AP && fP.get(AP) === RP && fP.delete(AP), sP.current = JP, JP && fP.set(JP, RP))
        })), (0, AP.useEffect)((() => () => {
          const PP = sP.current;
          PP && fP.get(PP) === RP && fP.delete(PP), sP.current = null
        }), [])
      }
  },
  11175: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => GP,
      e: () => wP,
      i: () => gP,
      m: () => IP,
      p: () => lP,
      s: () => vP
    });
    var AP = RP(23),
      fP = RP(2400),
      sP = RP(1740),
      SP = RP(1725);
    const GP = PP => {
        var JP, RP;
        return (0, SP.m)() && null !== (JP = null === (RP = (0, sP.f)()) || void 0 === RP ? void 0 : RP.getGlyphForNoaAction(PP)) && void 0 !== JP ? JP : null
      },
      lP = "controllerGlyph:",
      wP = PP => {
        var JP, RP;
        return null !== (JP = null === (RP = (0, sP.f)()) || void 0 === RP ? void 0 : RP.getPadGlyphIconName(PP)) && void 0 !== JP ? JP : `${lP}xbox/${PP}`
      },
      IP = PP => PP.startsWith(lP),
      gP = PP => {
        var JP, RP;
        return IP(PP) && null !== (JP = null === (RP = (0, sP.f)()) || void 0 === RP ? void 0 : RP.getPadGlyphIconUrl(PP)) && void 0 !== JP ? JP : null
      },
      jP = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", SP.e, fP.f, fP.d],
      vP = PP => {
        const JP = jP.map((JP => AP.m.subscribe(JP, PP)));
        return () => {
          for (const PP of JP) AP.m.unsubscribe(PP)
        }
      }
  },
  10514: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => SP,
      h: () => lP,
      i: () => sP
    });
    const AP = (PP, JP) => {
        var RP, AP;
        return null !== (RP = PP && (null === (AP = Object.getOwnPropertyDescriptor(PP, JP)) || void 0 === AP ? void 0 : AP.get)) && void 0 !== RP ? RP : null
      },
      fP = PP => {
        const JP = PP.vendorName;
        return "string" === typeof JP ? JP : void 0
      },
      sP = PP => {
        const JP = PP;
        return {
          index: JP.index,
          id: JP.id,
          connected: JP.connected,
          mapping: JP.mapping,
          buttons: Array.from(JP.buttons, (PP => ({
            pressed: PP.pressed,
            value: PP.value
          }))),
          axes: Array.from(JP.axes),
          vendorName: fP(PP)
        }
      },
      SP = ((PP, JP) => {
        const RP = AP(PP, "index"),
          sP = AP(PP, "id"),
          SP = AP(PP, "connected"),
          GP = AP(PP, "mapping"),
          lP = AP(PP, "buttons"),
          wP = AP(PP, "axes"),
          IP = AP(JP, "pressed"),
          gP = AP(JP, "value");
        return RP && sP && SP && GP && lP && wP && IP && gP ? PP => {
          const JP = lP.call(PP),
            AP = wP.call(PP),
            jP = {
              index: Number(RP.call(PP)),
              id: String(sP.call(PP)),
              connected: !0 === SP.call(PP),
              mapping: String(GP.call(PP)),
              buttons: [],
              axes: [],
              vendorName: fP(PP)
            };
          for (let RP = 0; RP < JP.length; RP++) jP.buttons.push({
            pressed: !0 === IP.call(JP[RP]),
            value: Number(gP.call(JP[RP]))
          });
          for (let RP = 0; RP < AP.length; RP++) jP.axes.push(Number(AP[RP]));
          return jP
        } : null
      })("undefined" === typeof Gamepad ? null : Gamepad.prototype, "undefined" === typeof GamepadButton ? null : GamepadButton.prototype),
      GP = "undefined" === typeof Navigator ? null : Navigator.prototype.getGamepads,
      lP = () => GP ? GP.call(navigator) : []
  },
  10573: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => wP,
      d: () => IP,
      f: () => lP,
      i: () => GP
    });
    var AP = RP(16),
      fP = RP(1993),
      sP = RP(2169);
    const SP = new Map,
      GP = (PP, JP) => (SP.has(PP) && console.warn(`Gameplay blocker "${PP}" registered twice; the newer one replaces it.`), SP.set(PP, JP), () => {
        SP.get(PP) === JP && SP.delete(PP)
      }),
      lP = () => (0, sP.d)(document.activeElement),
      wP = function() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const [JP, RP] of SP)
          if (!PP.includes(JP) && RP()) return JP;
        return null
      },
      IP = function() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return "inGame" === AP.e.get("gameState") && (!(0, fP.n)() && (!lP() && null === wP(PP)))
      }
  },
  10502: (PP, JP, RP) => {
    RP.d(JP, {
      $: () => nP,
      C: () => mP,
      D: () => ZP,
      F: () => xP,
      H: () => pP,
      I: () => wP,
      J: () => jP,
      N: () => vP,
      P: () => fP,
      R: () => AP,
      U: () => DP,
      W: () => iP,
      _: () => OP,
      d: () => rP,
      f: () => WP,
      h: () => IP,
      i: () => lP,
      k: () => GP,
      l: () => hP,
      p: () => LP,
      q: () => TP,
      u: () => sP,
      w: () => gP,
      y: () => HP
    });
    const AP = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "View", "Menu", "LS", "RS", "Up", "Down", "Left", "Right", "Home"],
      fP = AP.length,
      sP = function() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return {
          values: new Array(fP).fill(0),
          leftStick: {
            x: 0,
            y: 0
          },
          rightStick: {
            x: 0,
            y: 0
          },
          timestampMs: PP
        }
      },
      SP = Object.fromEntries(AP.map(((PP, JP) => [PP, JP]))),
      GP = PP => SP[PP],
      lP = function(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .95;
        const AP = Math.hypot(PP.x, PP.y);
        if (AP <= JP) return {
          x: 0,
          y: 0
        };
        const fP = Math.min(1, (AP - JP) / Math.max(1e-4, RP - JP));
        return {
          x: PP.x / AP * fP,
          y: PP.y / AP * fP
        }
      },
      wP = ["exponential", "linear", "boost"],
      IP = (PP, JP) => {
        const RP = Math.hypot(PP.x, PP.y);
        if (0 === RP) return {
          x: 0,
          y: 0
        };
        const AP = ((PP, JP) => {
          const RP = Math.max(0, Math.min(1, PP));
          return "linear" === JP ? RP : RP * RP
        })(RP, JP);
        return {
          x: PP.x / RP * AP,
          y: PP.y / RP * AP
        }
      },
      gP = .5,
      jP = .3,
      vP = .2,
      yP = GP("LT"),
      zP = GP("RT"),
      pP = PP => PP === yP || PP === zP,
      xP = (PP, JP) => {
        const RP = GP(JP);
        return pP(RP) ? PP[RP] > .35 : PP[RP] >= gP
      },
      LP = (PP, JP) => PP.map(((PP, RP) => pP(RP) ? JP[RP] ? PP > .35 : PP >= .55 : PP >= gP)),
      HP = ["Up", "Down", "Left", "Right"],
      ZP = PP => HP.includes(PP),
      nP = function(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .5;
        return Math.hypot(PP.x, PP.y) < JP ? null : Math.abs(PP.x) > Math.abs(PP.y) ? PP.x > 0 ? "Right" : "Left" : PP.y > 0 ? "Down" : "Up"
      },
      DP = {
        initialDelayMs: 350,
        intervalMs: 120
      },
      TP = {
        initialDelayMs: 350,
        intervalMs: 150
      },
      hP = ["default", "slow", "off"],
      aP = 800,
      YP = 250,
      iP = (PP, JP) => "off" === JP ? null : "slow" === JP ? {
        initialDelayMs: Math.max(PP.initialDelayMs, aP),
        intervalMs: Math.max(PP.intervalMs, YP)
      } : PP;
    class WP {
      constructor(PP) {
        this.readTiming = PP, this.held = !1, this.timing = null, this.nextFireMs = 0
      }
      update(PP, JP) {
        return PP ? this.held ? !!(this.timing && JP >= this.nextFireMs) && (this.nextFireMs = JP + this.timing.intervalMs, !0) : (this.held = !0, this.timing = this.readTiming(), this.nextFireMs = JP + (null !== (RP = null === (AP = this.timing) || void 0 === AP ? void 0 : AP.initialDelayMs) && void 0 !== RP ? RP : 0), !0) : (this.held = !1, !1);
        var RP, AP
      }
      reset() {
        this.held = !1
      }
    }
    const mP = {
        initialDelayMs: 350,
        intervalMs: 80
      },
      OP = {
        initialDelayMs: 400,
        intervalMs: 90
      };
    class rP {
      constructor(PP) {
        this.timer = PP, this.direction = null
      }
      update(PP, JP) {
        return PP !== this.direction && (this.timer.reset(), this.direction = PP), this.timer.update(null !== PP, JP) ? PP : null
      }
      reset() {
        this.timer.reset(), this.direction = null
      }
    }
  },
  11032: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => fP,
      f: () => sP
    });
    let AP = -1 / 0;
    const fP = () => {
        AP = performance.now()
      },
      sP = PP => performance.now() - AP < PP
  },
  10996: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => SP,
      g: () => sP
    });
    var AP = RP(10541),
      fP = RP(10502);
    const sP = PP => (0, fP.W)(PP, (0, AP.k)().buttonRepeat),
      SP = PP => new fP.f((() => sP(PP)))
  },
  10556: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => lP,
      f: () => sP,
      i: () => GP
    });
    var AP = RP(23),
      fP = RP(10541);
    const sP = (PP, JP) => "OpenShop" === PP ? "shop" === JP : "OpenLobbyLeaderboard" !== PP || "leaderboard" === JP;
    let SP = !1;
    const GP = PP => {
        PP !== SP && (SP = PP, AP.m.lg(fP.e, (0, fP.k)()))
      },
      lP = () => ((PP, JP) => "shop" === PP && JP ? "shop" : "leaderboard")((0, fP.k)().leaderboardButton, SP)
  },
  10551: (PP, JP, RP) => {
    RP.d(JP, {
      B: () => IP,
      E: () => lP,
      H: () => GP,
      I: () => nP,
      L: () => jP,
      O: () => vP,
      P: () => gP,
      R: () => ZP,
      T: () => wP,
      U: () => xP,
      Y: () => YP,
      ab: () => HP,
      cb: () => zP,
      db: () => pP,
      e: () => oP,
      h: () => cP,
      hb: () => yP,
      k: () => iP,
      kb: () => LP,
      lb: () => OP,
      o: () => SP,
      pb: () => sP,
      r: () => aP,
      s: () => TP,
      tb: () => DP,
      w: () => rP,
      x: () => XP,
      xb: () => NP,
      zb: () => hP
    });
    var AP = RP(10532),
      fP = RP(10502);
    const sP = {
        min: 25,
        max: 500,
        step: 5
      },
      SP = {
        min: 25,
        max: 100,
        step: 5
      },
      GP = {
        min: 0,
        max: .4,
        step: .01
      },
      lP = {
        min: 25,
        max: 300,
        step: 5
      },
      wP = {
        min: .5,
        max: 6,
        step: .1
      },
      IP = (PP, JP) => {
        if (!Number.isFinite(PP)) return JP.min;
        const RP = JP.min + Math.round((PP - JP.min) / JP.step) * JP.step,
          AP = Math.min(JP.max, Math.max(JP.min, RP));
        return Math.round(1e3 * AP) / 1e3
      },
      gP = PP => `${Math.round(PP)}%`,
      jP = PP => gP(100 * PP),
      vP = PP => `${PP.toFixed(1)}\xd7`,
      yP = [{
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
      zP = [{
        value: "exponential",
        labelKey: "controller:settingsCurveExponential"
      }, {
        value: "linear",
        labelKey: "controller:settingsCurveLinear"
      }, {
        value: "boost",
        labelKey: "controller:settingsCurveBoost"
      }],
      pP = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "focus",
        labelKey: "controller:settingsMenuNavFocus"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      xP = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "slot",
        labelKey: "controller:settingsInventoryNavSlot"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      LP = [{
        value: "wheel",
        labelKey: "controller:settingsQuickChatWheel"
      }, {
        value: "off",
        labelKey: "controller:settingsQuickChatOff"
      }],
      HP = [{
        value: "shop",
        labelKey: "controller:settingsLeaderboardButtonShop"
      }, {
        value: "leaderboard",
        labelKey: "controller:settingsLeaderboardButtonLeaderboard"
      }],
      ZP = [{
        value: "always",
        labelKey: "controller:settingsGyroAlways"
      }, {
        value: "aiming",
        labelKey: "controller:settingsGyroWhileAiming"
      }, {
        value: "button",
        labelKey: "controller:settingsGyroWhileButton"
      }],
      nP = [{
        value: "tapHold",
        labelKey: "controller:settingsEmoteButtonTapHold"
      }, {
        value: "wheel",
        labelKey: "controller:settingsEmoteButtonWheel"
      }],
      DP = [{
        value: "toggle",
        labelKey: "controller:settingsSneakToggle"
      }, {
        value: "hold",
        labelKey: "controller:settingsSneakHold"
      }],
      TP = [{
        value: "default",
        labelKey: "controller:settingsButtonRepeatDefault"
      }, {
        value: "slow",
        labelKey: "controller:settingsButtonRepeatSlow"
      }, {
        value: "off",
        labelKey: "controller:settingsButtonRepeatOff"
      }],
      hP = [{
        value: "short",
        labelKey: "controller:settingsTapHoldShort"
      }, {
        value: "medium",
        labelKey: "controller:settingsTapHoldMedium"
      }, {
        value: "long",
        labelKey: "controller:settingsTapHoldLong"
      }],
      aP = [{
        value: "hold",
        labelKey: "controller:settingsAttackHold"
      }, {
        value: "toggle",
        labelKey: "controller:settingsAttackToggle"
      }],
      YP = {
        southpaw: "controller:settingsLayoutSouthpaw",
        triggersSwapped: "controller:settingsLayoutTriggersSwapped"
      },
      iP = {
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
      WP = {
        gameplay: "controller:settingsGroupGameplay",
        menu: "controller:settingsGroupMenus",
        inventory: "controller:settingsGroupInventory",
        keyboard: "controller:settingsGroupKeyboard"
      },
      mP = [{
        kind: "fixed",
        stick: "move",
        labelKey: "controller:settingsActionMove"
      }, {
        kind: "fixed",
        stick: "look",
        labelKey: "controller:settingsActionLook"
      }],
      OP = AP.f.map((PP => {
        let {
          group: JP,
          actions: RP
        } = PP;
        const AP = RP.map((PP => ({
          kind: "action",
          action: PP
        })));
        return {
          titleKey: WP[JP],
          rows: "gameplay" === JP ? [...mP, ...AP] : AP
        }
      })),
      rP = fP.R.filter((PP => "Home" !== PP)),
      XP = 1e4;
    class oP {
      constructor(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
        this.cancelButton = PP, this.openButton = JP, this.accepts = RP, this.startMs = null, this.ignoredUntilMs = new Map, this.cancelDownAtMs = null
      }
      update(PP, JP) {
        var RP;
        this.updateIgnored(PP, JP);
        const AP = JP - (null !== (RP = this.startMs) && void 0 !== RP ? RP : JP) >= 250;
        for (const fP of rP)
          if (fP !== this.cancelButton && AP && !this.ignoredUntilMs.has(fP) && PP.wasPressed(fP) && this.accepts(fP)) return {
            kind: "bind",
            button: fP
          };
        if (this.ignoredUntilMs.has(this.cancelButton)) return null;
        if (PP.wasPressed(this.cancelButton)) {
          if (!this.accepts(this.cancelButton)) return {
            kind: "cancel"
          };
          this.cancelDownAtMs = JP
        }
        return null === this.cancelDownAtMs ? null : PP.isHeld(this.cancelButton) && JP - this.cancelDownAtMs >= 700 ? (this.cancelDownAtMs = null, {
          kind: "bind",
          button: this.cancelButton
        }) : PP.wasReleased(this.cancelButton) ? (this.cancelDownAtMs = null, {
          kind: "cancel"
        }) : null
      }
      getBindHoldProgress(PP) {
        return null === this.cancelDownAtMs ? 0 : Math.min(1, (PP - this.cancelDownAtMs) / 700)
      }
      updateIgnored(PP, JP) {
        if (null === this.startMs) {
          this.startMs = JP;
          for (const JP of rP) PP.isDown(JP) && this.ignoredUntilMs.set(JP, 1 / 0);
          this.openButton && !this.ignoredUntilMs.has(this.openButton) && this.ignoredUntilMs.set(this.openButton, JP + 250)
        }
        for (const [RP, AP] of this.ignoredUntilMs) {
          const fP = PP.isDown(RP);
          AP === 1 / 0 ? fP || RP !== this.openButton ? fP || this.ignoredUntilMs.delete(RP) : this.ignoredUntilMs.set(RP, JP + 250) : JP >= AP ? this.ignoredUntilMs.delete(RP) : fP && this.ignoredUntilMs.set(RP, 1 / 0)
        }
      }
    }
    const NP = 6e3;
    class cP {
      constructor() {
        this.downAtMs = null, this.pressesAtMs = []
      }
      update(PP, JP) {
        let {
          pressed: RP,
          held: AP
        } = PP;
        if (RP) {
          const PP = this.pressesAtMs.at(-1);
          if (this.pressesAtMs = void 0 !== PP && JP - PP < 1500 ? [...this.pressesAtMs, JP] : [JP], this.pressesAtMs.length >= 3) return 1
        }
        return AP ? (this.downAtMs ??= JP, Math.min(1, (JP - this.downAtMs) / 1500)) : (this.downAtMs = null, 0)
      }
    }
  },
  10523: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => fP
    });
    const AP = PP => ({
        pressed: PP,
        value: PP ? 1 : 0
      }),
      fP = PP => {
        const JP = JP => {
            var RP;
            return null !== (RP = PP.buttons[JP]) && void 0 !== RP ? RP : AP(!1)
          },
          RP = JP => {
            var RP;
            return null !== (RP = PP.axes[JP]) && void 0 !== RP ? RP : 0
          },
          fP = PP.axes.length > 9,
          sP = fP ? (PP => {
            const JP = 0 !== PP;
            return {
              up: JP && (PP >= -1 && PP < -.7 || PP >= .95 && PP <= 1),
              right: JP && PP >= -.75 && PP < -.1,
              down: JP && PP >= -.2 && PP < .45,
              left: JP && PP >= .4 && PP <= 1
            }
          })(RP(9)) : {
            up: RP(5) < -.5,
            down: RP(5) > .5,
            left: RP(4) < -.5,
            right: RP(4) > .5
          };
        return {
          ...PP,
          mapping: "standard",
          buttons: [JP(1), JP(2), JP(0), JP(3), JP(4), JP(5), JP(6), JP(7), JP(8), JP(9), JP(10), JP(11), AP(sP.up), AP(sP.down), AP(sP.left), AP(sP.right), JP(12)],
          axes: [RP(0), RP(1), RP(2), RP(fP ? 5 : 3)]
        }
      }
  },
  11053: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => sP,
      e: () => fP
    });
    let AP = null;
    const fP = function(PP) {
        const JP = {
          cycle: PP,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return AP = JP, () => {
          AP === JP && (AP = null)
        }
      },
      sP = () => {
        var PP;
        return null !== (PP = AP) && void 0 !== PP && PP.canCycle() ? AP.cycle : null
      }
  },
  7105: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => sP,
      f: () => SP
    });
    var AP = RP(71);
    const fP = new WeakMap,
      sP = PP => {
        var JP;
        const RP = PP.closest("[data-pad-slider]");
        return RP && null !== (JP = fP.get(RP)) && void 0 !== JP ? JP : null
      },
      SP = (PP, JP) => {
        const RP = (0, AP.useRef)(JP);
        RP.current = JP, (0, AP.useEffect)((() => {
          if (PP.current) return ((PP, JP) => (fP.set(PP, JP), () => {
            fP.get(PP) === JP && fP.delete(PP)
          }))(PP.current, {
            adjust: PP => {
              RP.current.adjust(PP)
            },
            setFraction: PP => {
              RP.current.setFraction(PP)
            },
            endDrag: () => {
              RP.current.endDrag()
            }
          })
        }), [PP])
      }
  },
  11164: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => fP,
      e: () => SP,
      g: () => sP,
      i: () => AP,
      k: () => GP,
      o: () => wP,
      r: () => IP
    });
    const AP = "controllerActionWheelOpen",
      fP = "controllerActionWheelAim",
      sP = "controllerActionWheelCommit",
      SP = "controllerActionWheelClose",
      GP = "controllerActionWheelPick";
    let lP = !1;
    const wP = () => lP,
      IP = PP => {
        lP = PP
      }
  },
  11155: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => sP,
      e: () => fP
    });
    let AP = 0;
    const fP = () => {
        AP++
      },
      sP = () => AP
  },
  11046: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => lP,
      i: () => fP,
      l: () => SP,
      n: () => sP,
      q: () => AP,
      r: () => wP
    });
    const AP = "controllerQuickChatWheelOpen",
      fP = "controllerQuickChatWheelAim",
      sP = "controllerQuickChatWheelCommit",
      SP = "controllerQuickChatWheelClose";
    let GP = !1;
    const lP = () => GP,
      wP = PP => {
        GP = PP
      }
  },
  11067: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => sP,
      h: () => fP
    });
    var AP = RP(23);
    const fP = "localBlockBroken";

    function sP() {
      return {
        onPlayerChangeBlock(PP, JP, RP, sP, SP, GP) {
          "Air" === GP && AP.m.lg(fP)
        }
      }
    }
  },
  11056: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => fP
    });
    var AP = RP(1494);

    function fP(PP, JP) {
      var RP, fP;
      try {
        const RP = (0, AP.d)();
        if ("function" === typeof RP) {
          const AP = new RP(PP, JP);
          if (AP.type === PP) return AP
        }
      } catch {}
      const sP = document.createEvent("Event");
      return sP.initEvent(PP, null !== (RP = null === JP || void 0 === JP ? void 0 : JP.bubbles) && void 0 !== RP && RP, null !== (fP = null === JP || void 0 === JP ? void 0 : JP.cancelable) && void 0 !== fP && fP), sP
    }
  },
  11114: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => SP
    });
    var AP = RP(11119),
      fP = RP(766),
      sP = RP(832);

    function SP(PP) {
      var JP, RP;
      if ((0, fP.J)(PP)) return !0;
      const SP = null !== (JP = null === (RP = sP.siteUsedData[sP.siteUsed]) || void 0 === RP ? void 0 : RP.adConfig.showRewardedAds) && void 0 !== JP && JP;
      for (const fP in PP) {
        const JP = PP[fP];
        if (null !== JP && void 0 !== JP && JP.items)
          for (const PP in JP.items)
            if ((0, AP.i)(JP.items[PP], SP)) return !1
      }
      return !0
    }
  },
  11166: () => {},
  10593: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/A.926fb88933484dfbde14.svg"
  },
  10598: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/B.9f5ec099f78f84e44427.svg"
  },
  10602: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  10608: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  10610: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/LB.3a20b15927b55d5d8b60.svg"
  },
  10616: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  10622: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/LT.9fdc5e69011b9d41f50a.svg"
  },
  10628: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  10631: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10640: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Menu.c903a662eb685211e52e.svg"
  },
  10644: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/RB.bba470ddb76ceec5d168.svg"
  },
  10649: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  10651: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/RT.e5a9fbcc3c79550111ca.svg"
  },
  10655: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  10660: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10668: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  10677: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/View.0c9378b5d720a636d50d.svg"
  },
  10682: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/X.c9377519af94e6dce1d7.svg"
  },
  10686: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Y.62d8c17731dd2e172426.svg"
  },
  10694: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/A.958a6de9474f8d0c9caf.svg"
  },
  10701: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/B.d05958bfa88a1162b47a.svg"
  },
  10705: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Down.db68fb3980768eb54671.svg"
  },
  10707: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  10714: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/LB.37a3c5128c958ec2a0c2.svg"
  },
  10722: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/LS.15b0cc5bf3f2fe7bbd8b.svg"
  },
  10724: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/LT.5412ae5222c69f8c833f.svg"
  },
  10732: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Left.4457b2895ce94a5df32e.svg"
  },
  10738: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10741: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Menu.1e8427f8133c9d456c53.svg"
  },
  10747: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/RB.c96c4aa2590209e930c7.svg"
  },
  10751: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/RS.8d70d147cf1ab136e845.svg"
  },
  10759: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/RT.1e4691bb5a7c049693df.svg"
  },
  10767: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Right.a1e101413040c540b879.svg"
  },
  10772: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10780: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Up.7544a65ad4f611a55775.svg"
  },
  10784: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/View.003cae39de89cae0b9d8.svg"
  },
  10792: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/X.d88b6e62dd8fb4bda32a.svg"
  },
  10794: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Y.428d3e70775877892f82.svg"
  },
  10798: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  10802: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  10806: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  10808: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Home.ea8b009cfa9562aa644e.svg"
  },
  10811: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/LB.f283d355d22fc107d6d6.svg"
  },
  10817: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  10824: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/LT.13e66c122e7ee04bb876.svg"
  },
  10832: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  10837: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10842: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Menu.90fc4e918900eb5062a0.svg"
  },
  10844: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/RB.918a7f16dc054d96b6f3.svg"
  },
  10848: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  10855: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/RT.a0523211130959598bed.svg"
  },
  10861: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  10870: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10874: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  10880: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/View.0bc952e292c28c3baac2.svg"
  },
  10888: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  10897: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  },
  10899: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  10908: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  10914: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  10920: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Home.8898f76b20962fe52ab7.svg"
  },
  10926: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/LB.689ba3703ae248f2e4cc.svg"
  },
  10930: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  10933: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/LT.9c2d10d335ab5c590525.svg"
  },
  10937: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  10939: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10942: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Menu.9e485791ea97009871ca.svg"
  },
  10947: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/RB.7ee5ce48dd551f993f80.svg"
  },
  10955: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  10958: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/RT.903ecadc55a9e9e00f07.svg"
  },
  10961: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  10965: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10974: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  10976: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/View.3c5eeb34f0413bde4a65.svg"
  },
  10983: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  10985: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);