export const id = 36;
export const ids = [36];
export const modules = {
  9674: (ee, Me, Pe) => {
    var Be = {
      "./nintendo/A.svg": 9677,
      "./nintendo/B.svg": 9682,
      "./nintendo/Down.svg": 9684,
      "./nintendo/Home.svg": 9693,
      "./nintendo/LB.svg": 9698,
      "./nintendo/LS.svg": 9700,
      "./nintendo/LT.svg": 9703,
      "./nintendo/Left.svg": 9711,
      "./nintendo/LeftStick.svg": 9720,
      "./nintendo/Menu.svg": 9725,
      "./nintendo/RB.svg": 9727,
      "./nintendo/RS.svg": 9735,
      "./nintendo/RT.svg": 9740,
      "./nintendo/Right.svg": 9746,
      "./nintendo/RightStick.svg": 9751,
      "./nintendo/Up.svg": 9760,
      "./nintendo/View.svg": 9769,
      "./nintendo/X.svg": 9773,
      "./nintendo/Y.svg": 9780,
      "./playstation/A.svg": 9785,
      "./playstation/B.svg": 9790,
      "./playstation/Down.svg": 9792,
      "./playstation/Home.svg": 9794,
      "./playstation/LB.svg": 9796,
      "./playstation/LS.svg": 9802,
      "./playstation/LT.svg": 9811,
      "./playstation/Left.svg": 9820,
      "./playstation/LeftStick.svg": 9824,
      "./playstation/Menu.svg": 9827,
      "./playstation/RB.svg": 9830,
      "./playstation/RS.svg": 9837,
      "./playstation/RT.svg": 9844,
      "./playstation/Right.svg": 9847,
      "./playstation/RightStick.svg": 9855,
      "./playstation/Up.svg": 9858,
      "./playstation/View.svg": 9866,
      "./playstation/X.svg": 9874,
      "./playstation/Y.svg": 9880,
      "./steamdeck/A.svg": 9888,
      "./steamdeck/B.svg": 9893,
      "./steamdeck/Down.svg": 9900,
      "./steamdeck/Home.svg": 9906,
      "./steamdeck/LB.svg": 9908,
      "./steamdeck/LS.svg": 9914,
      "./steamdeck/LT.svg": 9916,
      "./steamdeck/Left.svg": 9921,
      "./steamdeck/LeftStick.svg": 9924,
      "./steamdeck/Menu.svg": 9932,
      "./steamdeck/RB.svg": 9939,
      "./steamdeck/RS.svg": 9946,
      "./steamdeck/RT.svg": 9950,
      "./steamdeck/Right.svg": 9957,
      "./steamdeck/RightStick.svg": 9962,
      "./steamdeck/Up.svg": 9964,
      "./steamdeck/View.svg": 9968,
      "./steamdeck/X.svg": 9977,
      "./steamdeck/Y.svg": 9979,
      "./xbox/A.svg": 9988,
      "./xbox/B.svg": 9996,
      "./xbox/Down.svg": 10004,
      "./xbox/Home.svg": 10009,
      "./xbox/LB.svg": 10012,
      "./xbox/LS.svg": 10017,
      "./xbox/LT.svg": 10024,
      "./xbox/Left.svg": 10027,
      "./xbox/LeftStick.svg": 10034,
      "./xbox/Menu.svg": 10041,
      "./xbox/RB.svg": 10044,
      "./xbox/RS.svg": 10052,
      "./xbox/RT.svg": 10056,
      "./xbox/Right.svg": 10063,
      "./xbox/RightStick.svg": 10069,
      "./xbox/Up.svg": 10077,
      "./xbox/View.svg": 10083,
      "./xbox/X.svg": 10086,
      "./xbox/Y.svg": 10089
    };

    function fe(ee) {
      var Me = Ee(ee);
      return Pe(Me)
    }

    function Ee(ee) {
      if (!Pe.o(Be, ee)) {
        var Me = new Error("Cannot find module '" + ee + "'");
        throw Me.code = "MODULE_NOT_FOUND", Me
      }
      return Be[ee]
    }
    fe.keys = function() {
      return Object.keys(Be)
    }, fe.resolve = Ee, ee.exports = fe, fe.id = 9674
  },
  10234: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Je,
      h: () => Ae,
      j: () => ae
    });
    var Be = Pe(59),
      fe = Pe(5533),
      Ee = Pe(1272),
      Ne = Pe(1697),
      Qe = Pe(26),
      Fe = Pe(4869),
      ge = Pe(3252),
      Ue = Pe(1408),
      Ke = Pe(3738),
      ke = Pe(2269),
      ie = Pe(2306),
      de = Pe(1355),
      me = Pe(24),
      Oe = Pe(1901),
      Re = Pe(1251),
      ue = Pe.n(Re),
      Ze = Pe(10242),
      Se = Pe(10250),
      re = Pe(10256),
      Ie = Pe(10150),
      De = Pe(10260),
      be = Pe(4531),
      ve = (Pe(10268), Pe(1456));
    let ne = null;

    function Ae() {
      return null !== ne
    }

    function ae() {
      return "pad" === ne
    }

    function oe() {
      return "inGame" === me.d.get("gameState") && !(0, Oe.s)()
    }

    function we(ee) {
      return (0, Se.r)(ee, Ue.n, Se.e, Se.f, Se.i)
    }
    const Je = (0, Be.memo)((function() {
      const {
        t: ee
      } = (0, de.A)(), {
        userContext: Me
      } = (0, Ee.c)(), [Pe, me] = (0, Be.useState)(null), [Re, Ae] = (0, Be.useState)(null), ae = (0, Be.useRef)(null), Je = (0, Be.useCallback)((ee => {
        ae.current = ee, Ae(ee)
      }), []), Xe = (0, Be.useRef)(0), le = (0, Be.useRef)(null), Ge = (0, Be.useRef)({
        x: 0,
        y: 0
      }), [Ve, ye] = (0, Be.useState)(0), Le = (0, Be.useMemo)((() => function(ee) {
        const Me = [];
        for (let Be = 0; Be < Ue.n; Be++) {
          var Pe;
          Me.push(null !== (Pe = ee[Be]) && void 0 !== Pe ? Pe : null)
        }
        return Me
      }((0, Ke.h)(Me.getPlayerCosmetics().emote))), [Me, Ve]);
      (0, ie.b)("cosmeticsUpdated", (ee => {
        ee.some((ee => ee.local && "emote" === ee.lE)) && ye((ee => ee + 1))
      }));
      const Ce = (0, Be.useRef)(!1),
        We = (0, Be.useCallback)((function(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          "pad" === ee && (0, re.g)(), Ce.current = Me, Ge.current = {
            x: 0,
            y: 0
          }, Je(null), me(ee)
        }), [Je]),
        Ye = (0, Be.useCallback)((() => {
          me(null), Je(null), Ge.current = {
            x: 0,
            y: 0
          }
        }), [Je]),
        Te = (0, Be.useCallback)((ee => {
          if (Date.now() < Xe.current) return;
          const Me = (0, ge.f)(ee),
            Pe = !!Me.holdUntilMove,
            Be = Pe ? 600 : Math.ceil(1e3 * Me.animation.animation_length / ge.c) + 200;
          Xe.current = Date.now() + Be, le.current = ee, ke.gameBridge.send("playEmote", ee), ke.gameBridge.send("applyTemporaryThirdPerson", Pe ? {} : {
            durationMs: Be
          })
        }), []);
      (0, Ne.h)("requestToggleEmoteWheel", (() => {
        null === Pe ? oe() && We("click") : Ye()
      })), (0, Ne.h)("requestEmoteWheelHoldOpen", (() => {
        null === Pe && oe() && We((0, Ze.e)() ? "hold" : "click")
      })), (0, Ne.h)("requestEmoteWheelPadOpen", (ee => {
        null !== Pe || !oe() || (0, Ie.d)() || (0, De.p)() || We("pad", ee)
      })), (0, Ne.h)("requestEmoteRepeatLast", (() => {
        if (null !== Pe || !oe() || (0, Ie.d)() || (0, De.p)()) return;
        const ee = le.current;
        null !== ee && Le.includes(ee) ? Te(ee) : We("pad", !0)
      }));
      const xe = () => {
        const ee = ae.current,
          Me = null !== ee ? Le[ee] : null;
        null !== Me && "pad" === Pe && Date.now() < Xe.current || (Ye(), null !== Me && Te(Me))
      };
      (0, Ne.h)("emoteWheelPadAim", (ee => {
        if ("pad" !== Pe) return;
        const Me = (0, Se.A)(ee, Ue.n, ae.current);
        Je(null !== Me && null !== Le[Me] ? Me : null)
      })), (0, Ne.h)("requestEmoteWheelPadCommit", (ee => {
        "pad" !== Pe || ee && Ce.current || xe()
      })), (0, Ne.h)("appManagerUpdated|activeInputDevice", (ee => {
        null !== Pe && "pad" === Pe !== ("gamepad" === ee) && Ye()
      })), (0, Be.useLayoutEffect)((() => (ne = Pe, (0, Fe.t)("emoteWheel", "pad" === Pe), Qe.i.cU(Fe.j), () => {
        ne = null, (0, Fe.t)("emoteWheel", !1), Qe.i.cU(Fe.j)
      })), [Pe]), (0, Ne.h)("requestEmoteWheelHoldRelease", (() => {
        "hold" === Pe && xe()
      })), (0, Ne.h)("requestEmoteWheelClose", (() => {
        null !== Pe && Ye()
      })), (0, Ne.h)("appManagerUpdated|gameState", (ee => {
        "inGame" !== ee && Ye()
      }));
      const He = () => {
        (0, Oe.s)() && Ye()
      };
      if ((0, Ne.h)("appManagerUpdated|openEverythingMenuName", He), (0, Ne.h)("appManagerUpdated|openInGameMenuName", He), (0, Ne.h)("pointerLockUpdate", (ee => {
          ee || "hold" !== Pe || Ye()
        })), (0, Be.useEffect)((() => {
          if (null === Pe) return;
          const ee = ee => {
            "Escape" === ee.key && (ee.stopImmediatePropagation(), ee.preventDefault(), Ye())
          };
          return document.addEventListener("keydown", ee, !0), () => {
            document.removeEventListener("keydown", ee, !0)
          }
        }), [Pe, Ye]), (0, fe.b)(!0, "click" === Pe, "EmoteWheelOverlay"), (0, Be.useEffect)((() => {
          if ("hold" === Pe) return ke.gameBridge.send("holdEmoteWheel", !0), () => {
            ke.gameBridge.send("holdEmoteWheel", !1)
          }
        }), [Pe]), (0, Be.useEffect)((() => {
          if ("hold" !== Pe) return;
          const ee = parseFloat(window.getComputedStyle(document.documentElement).fontSize),
            Me = Se.o * ee,
            Be = Se.n * ee,
            fe = ee => {
              let Pe = Ge.current.x + ee.movementX,
                fe = Ge.current.y + ee.movementY;
              const Ee = Math.hypot(Pe, fe);
              if (Ee > Me) {
                const ee = Me / Ee;
                Pe *= ee, fe *= ee
              }
              Ge.current = {
                x: Pe,
                y: fe
              }, Je(function(ee, Me, Pe, Be) {
                if (Math.hypot(ee, Me) < Pe) return null;
                const fe = (0, Se.t)(ee, Me, Ue.n);
                return null === Be[fe] ? null : fe
              }(Pe, fe, Be, Le))
            };
          return document.addEventListener("mousemove", fe), () => {
            document.removeEventListener("mousemove", fe)
          }
        }), [Pe, Le, Je]), null === Pe) return null;
      const qe = "hold" === Pe || "pad" === Pe,
        ze = null !== Re ? Le[Re] : null,
        pe = null !== ze ? (0, ge.f)(ze).displayName : ee("emotes:pickEmote");
      return (0, ve.jsx)("div", {
        className: ue()("EmoteWheelOverlay", {
          EmoteWheelOverlayPad: "pad" === Pe
        }),
        onMouseDown: ee => {
          ee.target === ee.currentTarget && Ye()
        },
        children: (0, ve.jsxs)("div", {
          className: "EmoteWheel",
          style: {
            width: 2 * Se.o + "rem",
            height: 2 * Se.o + "rem"
          },
          children: [(0, ve.jsxs)("svg", {
            className: "EmoteWheelSvg",
            viewBox: `0 0 ${Se.j} ${Se.j}`,
            children: [Le.map(((Me, Pe) => {
              const Be = null !== Me,
                fe = qe && Pe === Re;
              return (0, ve.jsx)("path", {
                d: we(Pe),
                className: ue()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: fe,
                  EmoteWheelWedgeDisabled: !Be
                }),
                onClick: ee => {
                  ee.stopPropagation(), null !== Me && (ee => {
                    Ye(), Te(ee)
                  })(Me)
                },
                "aria-label": null !== Me ? (0, ge.f)(Me).displayName : ee("emotes:emptySlot")
              }, Pe)
            })), (0, ve.jsx)("circle", {
              className: "EmoteWheelOuterRing",
              cx: Se.e,
              cy: Se.e,
              r: Se.i
            }), (0, ve.jsx)("circle", {
              className: "EmoteWheelInnerRing",
              cx: Se.e,
              cy: Se.e,
              r: Se.f
            }), qe && null !== Re && (0, ve.jsx)("path", {
              className: "EmoteWheelWedgeOutline",
              d: we(Re)
            })]
          }), Le.map(((ee, Me) => {
            const Pe = null !== ee,
              Be = qe && Me === Re,
              fe = (0, Se.v)(Me, Ue.n),
              Ee = Se.c * Math.cos(fe),
              Ne = Se.c * Math.sin(fe);
            return (0, ve.jsx)("div", {
              className: ue()("EmoteWheelSlotIcon", {
                EmoteWheelSlotIconHighlighted: Be,
                EmoteWheelSlotIconDisabled: !Pe
              }),
              style: {
                left: `calc(50% + ${Ee}rem)`,
                top: `calc(50% + ${Ne}rem)`,
                backgroundImage: Pe ? `url(${(0,be.d)("emote",ee)})` : void 0
              },
              "aria-hidden": !0
            }, Me)
          })), (0, ve.jsx)("div", {
            className: "EmoteWheelHint SmallTextBold",
            children: pe
          })]
        })
      })
    }))
  },
  6159: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => de,
      h: () => Se,
      j: () => me,
      k: () => Ze
    });
    var Be = Pe(59),
      fe = Pe(6164),
      Ee = Pe(5298),
      Ne = Pe(1617),
      Qe = Pe(4410),
      Fe = Pe(1251),
      ge = Pe.n(Fe),
      Ue = Pe(1605),
      Ke = Pe(2034),
      ke = Pe(6189),
      ie = Pe(1456);

    function de(ee) {
      let {
        label: Me,
        onClick: Pe,
        checked: Be,
        circleInfoText: fe,
        className: Qe,
        disabled: Fe,
        note: Ue
      } = ee;
      return (0, ie.jsxs)("div", {
        "aria-disabled": Fe || void 0,
        "data-pad-focusable": !0,
        className: ge()("SettingBox CheckboxContainer", {
          [Qe]: Qe,
          SettingBoxDisabled: Fe
        }),
        onClick: () => {
          Fe || Pe(!Be)
        },
        children: [(0, ie.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, ie.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, ie.jsx)(Ee.b, {
              className: "SettingsCheckbox",
              checked: Be,
              disabled: Fe,
              onChange: () => {}
            })
          }), (0, ie.jsxs)("div", {
            className: "CheckboxText",
            children: [Me, fe && (0, ie.jsx)("span", {
              onClick: ee => ee.stopPropagation(),
              children: (0, ie.jsx)(Ne.d, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: fe
              })
            })]
          })]
        }), Ue && (0, ie.jsx)("div", {
          className: "SettingNote",
          children: Ue
        })]
      })
    }

    function me(ee) {
      let {
        name: Me,
        onChange: Pe,
        min: fe,
        max: Ee,
        step: Qe,
        initValue: Fe,
        circleInfoText: Ue,
        format: Ke,
        className: ke,
        padStep: de,
        disabled: me = !1,
        selectableMax: Oe,
        cappedNote: Re,
        note: Ze,
        onChangeComplete: Se,
        labelAction: re
      } = ee;
      const [Ie, De] = (0, Be.useState)(Fe), be = (0, Be.useRef)(Fe);
      (0, Be.useEffect)((() => {
        be.current = Fe, De(Fe)
      }), [Fe]);
      const ve = void 0 !== Oe && Oe < Ee,
        ne = ve ? {
          "--slider-selectable": (Oe - fe) / (Ee - fe)
        } : void 0,
        Ae = ve && Re ? Re : Ze,
        ae = (0, ie.jsxs)("div", {
          className: "SliderText",
          children: [`${Me}: ${Ke?Ke(Ie):Ie}`, Ue && (0, ie.jsx)(Ne.d, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Ue
          })]
        });
      return (0, ie.jsxs)("div", {
        className: ge()("SettingBox SettingsSliderDiv", {
          [ke]: ke,
          SettingBoxDisabled: me,
          SliderCapped: ve
        }),
        style: ne,
        children: [void 0 === re && ae, void 0 !== re && (0, ie.jsxs)("div", {
          className: "SliderHeader",
          children: [ae, re]
        }), (0, ie.jsx)("div", {
          className: "SliderDiv",
          children: (0, ie.jsx)(ue, {
            value: Ie,
            min: fe,
            max: Ee,
            step: Qe,
            onChange: ee => {
              if (ve && ee >= Oe && Ie === Oe) return;
              const Me = ve ? Math.min(ee, Oe) : ee;
              be.current = Me, De(Me), Pe(Me)
            },
            onChangeComplete: Se && (() => {
              Se(be.current)
            }),
            format: Ke,
            padStep: de,
            disabled: me
          })
        }), Ae && (0, ie.jsx)("div", {
          className: "SettingNote",
          children: Ae
        })]
      })
    }
    const Oe = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function Re(ee) {
      var Me;
      return (null !== (Me = String(ee).split(".")[1]) && void 0 !== Me ? Me : "").length
    }

    function ue(ee) {
      let {
        value: Me,
        min: Pe,
        max: Ee,
        step: Ne,
        onChange: Qe,
        orientation: Fe,
        reverse: ge,
        setIsChanging: Ue,
        tooltip: Ke,
        labels: de,
        handleLabel: me,
        format: ue,
        onChangeStart: Ze,
        onChangeComplete: Se,
        padStep: re,
        disabled: Ie = !1
      } = ee;
      const De = (0, Be.useRef)(null),
        be = (0, Be.useRef)(null);
      (0, Be.useLayoutEffect)((() => {
        var ee, Me, Pe;
        const Be = null !== (ee = null === (Me = De.current) || void 0 === Me ? void 0 : Me.querySelector(".rangeslider")) && void 0 !== ee ? ee : null;
        null === Be || void 0 === Be || Be.setAttribute("data-pad-slider", ""), null === Be || void 0 === Be || Be.setAttribute("data-pad-focusable", ""), null === Be || void 0 === Be || null === (Pe = Be.querySelector(".rangeslider__handle")) || void 0 === Pe || Pe.setAttribute("data-pad-slider-handle", ""), be.current = Be
      }), []), (0, Be.useLayoutEffect)((() => {
        var ee, Me;
        Ie ? null === (ee = be.current) || void 0 === ee || ee.setAttribute("aria-disabled", "true") : null === (Me = be.current) || void 0 === Me || Me.removeAttribute("aria-disabled")
      }), [Ie]);
      const ve = Math.max(Re(Ne), Re(Pe)),
        ne = ee => {
          if (ee >= Ee) return Ee;
          if (ee <= Pe) return Pe;
          const Me = Number((Math.round((ee - Pe) / Ne) * Ne + Pe).toFixed(ve));
          return Math.min(Ee, Math.max(Pe, Me))
        },
        Ae = (0, Be.useRef)(Se);
      Ae.current = Se, (0, Be.useEffect)((() => {
        const ee = De.current;
        if (!ee) return;
        const Me = ee => {
          var Me;
          Oe.has(ee.key) && (null === (Me = Ae.current) || void 0 === Me || Me.call(Ae))
        };
        return ee.addEventListener("keyup", Me), () => {
          ee.removeEventListener("keyup", Me)
        }
      }), []);
      const ae = (0, Be.useRef)(null),
        oe = (0, Be.useRef)((() => {}));
      oe.current = () => {
        null === Ue || void 0 === Ue || Ue(!1), null === Se || void 0 === Se || Se()
      }, (0, Be.useLayoutEffect)((() => {
        const ee = ae.current,
          Me = De.current;
        let Pe = !1;
        const Be = () => {
            ee.state.active && ee.handleEnd()
          },
          fe = ee => {
            Pe = Array.from(ee.touches).some((ee => ee.target instanceof Node && Me.contains(ee.target))), "touchcancel" !== ee.type || Pe || Be()
          },
          Ee = () => {
            Pe || document.hasFocus() || Be()
          },
          Ne = ee => {
            Pe || ee.buttons !== 1 << [0, 2, 1][ee.button] || Be()
          };
        return Me.addEventListener("touchstart", fe, !0), Me.addEventListener("touchend", fe, !0), Me.addEventListener("touchcancel", fe, !0), window.addEventListener("blur", Ee), document.addEventListener("mousedown", Ne, !0), () => {
          Me.removeEventListener("touchstart", fe, !0), Me.removeEventListener("touchend", fe, !0), Me.removeEventListener("touchcancel", fe, !0), window.removeEventListener("blur", Ee), document.removeEventListener("mousedown", Ne, !0), document.removeEventListener("mousemove", ee.handleDrag), document.removeEventListener("mouseup", ee.handleEnd), ee.state.active && oe.current()
        }
      }), []);
      const we = (0, Be.useRef)(!1);
      return (0, ke.g)(be, {
        adjust: ee => {
          if (Ie) return;
          const Be = null !== re && void 0 !== re ? re : Math.max(Ne, Math.round((Ee - Pe) / 20 / Ne) * Ne),
            fe = ne(Me + ee * Be * (ge ? -1 : 1));
          fe !== Me && (null === Ze || void 0 === Ze || Ze(), Qe(fe), null === Se || void 0 === Se || Se())
        },
        setFraction: ee => {
          if (Ie) return;
          const Be = ne(Pe + (ge ? 1 - ee : ee) * (Ee - Pe));
          Be !== Me && (we.current || (we.current = !0, null === Ze || void 0 === Ze || Ze()), Qe(Be))
        },
        endDrag: () => {
          we.current && (we.current = !1, null === Se || void 0 === Se || Se())
        }
      }), (0, ie.jsx)("div", {
        ref: De,
        style: {
          display: "contents"
        },
        children: (0, ie.jsx)(fe.c, {
          ref: ae,
          value: Me,
          min: Pe,
          max: Ee,
          step: Ne,
          onChange: (ee, Me) => {
            if ("keydown" !== Me.type) {
              if ("mousemove" === Me.type && 0 === Me.buttons) return void ae.current.handleEnd();
              if (ae.current.state.limit <= 0) return
            }
            Qe(ne(ee))
          },
          orientation: Fe,
          reverse: ge,
          tooltip: Ke,
          labels: de,
          handleLabel: me,
          format: ue,
          onChangeStart: () => {
            null === Ze || void 0 === Ze || Ze(), null === Ue || void 0 === Ue || Ue(!0)
          },
          onChangeComplete: () => {
            oe.current()
          }
        })
      })
    }
    async function Ze() {
      const ee = Ue.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await ee.getResult() && (0, Ke.reloadBloxd)()
    }

    function Se(ee) {
      let {
        label: Me,
        options: Pe,
        value: Be,
        onChange: fe,
        circleInfoText: Ee
      } = ee;
      return (0, ie.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, ie.jsxs)("div", {
          className: "SliderText",
          children: [Me, Ee && (0, ie.jsx)(Ne.d, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Ee
          })]
        }), (0, ie.jsx)(Qe.d, {
          ariaLabel: Me,
          options: Pe,
          value: Be,
          onChange: fe
        })]
      })
    }
  },
  10183: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ne,
      d: () => Ee
    });
    var Be = Pe(2341);
    const fe = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      Ee = ee => "string" === typeof ee.icon && "" !== ee.icon && "string" === typeof ee.keycode && fe.test(ee.keycode),
      Ne = ee => "Space" === ee ? "_" : Be.k[ee]
  },
  10242: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => fe
    });
    var Be = Pe(24);

    function fe() {
      return !Be.d.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  10250: (ee, Me, Pe) => {
    Pe.d(Me, {
      A: () => ie,
      c: () => Ee,
      e: () => Qe,
      f: () => ge,
      i: () => Fe,
      j: () => Ne,
      n: () => fe,
      o: () => Be,
      r: () => de,
      t: () => Ke,
      v: () => Ue,
      w: () => ke
    });
    const Be = 14,
      fe = 6,
      Ee = (Be + fe) / 2,
      Ne = 200,
      Qe = Ne / 2,
      Fe = Ne / 2 - 1,
      ge = fe / Be * (Ne / 2),
      Ue = (ee, Me) => -Math.PI / 2 + 2 * ee * Math.PI / Me,
      Ke = (ee, Me, Pe) => {
        const Be = 2 * Math.PI / Pe;
        return (Math.round((Math.atan2(Me, ee) + Math.PI / 2) / Be) % Pe + Pe) % Pe
      },
      ke = .5,
      ie = (ee, Me, Pe) => Math.hypot(ee.x, ee.y) < ke ? Pe : Ke(ee.x, ee.y, Me),
      de = (ee, Me, Pe, Be, fe) => {
        const Ee = Math.PI / Me,
          Ne = Ue(ee, Me),
          Qe = Ne - Ee,
          Fe = Ne + Ee,
          ge = (ee, Me) => `${Pe+ee*Math.cos(Me)} ${Pe+ee*Math.sin(Me)}`;
        return [`M ${ge(Be,Qe)}`, `L ${ge(fe,Qe)}`, `A ${fe} ${fe} 0 0 1 ${ge(fe,Fe)}`, `L ${ge(Be,Fe)}`, `A ${Be} ${Be} 0 0 0 ${ge(Be,Qe)}`, "Z"].join(" ")
      }
  },
  10282: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ne
    });
    var Be = Pe(59),
      fe = Pe(10208),
      Ee = Pe(3529);

    function Ne() {
      const ee = (0, Ee.k)("shopInfo"),
        [, Me] = (0, Be.useState)((() => (0, fe.b)(ee)));
      return (0, Ee.i)("shopInfo", (ee => {
        Me((0, fe.b)(ee))
      })), !(0, fe.b)(ee)
    }
  },
  9626: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ne,
      g: () => fe,
      h: () => Ee,
      i: () => ke,
      m: () => Ke,
      o: () => ge,
      q: () => Qe,
      u: () => Be,
      v: () => ie,
      w: () => de
    });
    const Be = ["menuConfirm", "menuBack", "menuTabPrevious", "menuTabNext", "menuPageUp", "menuPageDown", "menuSecondary", "menuToggleCursor"],
      fe = [{
        group: "gameplay",
        actions: ["jump", "sneak", "sneakToggle", "zoom", "sprint", "attack", "use", "hotbarPrevious", "hotbarNext", "inventory", "actionButton", "perspective", "pickBlock", "drop", "emoteWheel", "chat", "pause", "leaderboard"]
      }, {
        group: "menu",
        actions: Be
      }, {
        group: "inventory",
        actions: ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryClose", "inventoryPanelPrevious", "inventoryPanelNext", "inventoryDrop", "inventoryHotbarSwap"]
      }, {
        group: "keyboard",
        actions: ["keyboardType", "keyboardBackspace", "keyboardSpace", "keyboardCaretLeft", "keyboardCaretRight", "keyboardShift", "keyboardSymbols", "keyboardSubmit", "keyboardClose", "keyboardChannel"]
      }],
      Ee = {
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
      Ne = [
        ["pickBlock", "perspective"],
        ["zoom", "sneakToggle"]
      ],
      Qe = ee => {
        var Me;
        return null !== (Me = Ne.find((Me => Me.includes(ee)))) && void 0 !== Me ? Me : [ee]
      },
      Fe = Object.fromEntries(fe.flatMap((ee => {
        let {
          group: Me,
          actions: Pe
        } = ee;
        return Pe.map((ee => [ee, Me]))
      }))),
      ge = ee => Fe[ee],
      Ue = {
        pause: ["menu"],
        leaderboard: ["menu"],
        inventory: ["menu"],
        menuPageUp: ["inventory"],
        menuPageDown: ["inventory"]
      },
      Ke = ee => {
        var Me;
        return [ge(ee), ...null !== (Me = Ue[ee]) && void 0 !== Me ? Me : []]
      },
      ke = new Set(["menu", "inventory", "keyboard"]),
      ie = {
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
      de = new Set(["forward", "backward", "left", "right"])
  },
  9623: (ee, Me, Pe) => {
    Pe.d(Me, {
      B: () => we,
      F: () => be,
      I: () => Ze,
      L: () => ne,
      N: () => Ue,
      R: () => ve,
      T: () => oe,
      c: () => ue,
      g: () => re,
      k: () => ke,
      m: () => ie,
      o: () => Je,
      r: () => ae,
      u: () => Ae,
      x: () => Se
    });
    var Be = Pe(9626),
      fe = Pe(9635),
      Ee = Pe(9611),
      Ne = Pe(9645);
    const Qe = ee => {
        var Me, Pe;
        return null !== (Me = null === (Pe = Be.e.find((Me => {
          let [Pe] = Me;
          return Pe === ee
        }))) || void 0 === Pe ? void 0 : Pe[1]) && void 0 !== Me ? Me : ee
      },
      Fe = (ee, Me) => {
        var Pe;
        const fe = Qe(Me);
        return null !== (Pe = ee[fe]) && void 0 !== Pe ? Pe : Be.h[fe]
      },
      ge = new Map([
        ["menuConfirm", "menuBack"],
        ["inventoryPrimary", "inventoryClose"],
        ["keyboardType", "keyboardClose"]
      ].flatMap((ee => {
        let [Me, Pe] = ee;
        return [
          [Me, Pe],
          [Pe, Me]
        ]
      }))),
      Ue = (ee, Me) => null !== ee && void 0 !== ee ? ee : "nintendo" === Me,
      Ke = ee => Ue((0, fe.i)().swapConfirmBack, (0, fe.l)()) && ge.get(ee) || ee,
      ke = ee => Fe((0, fe.i)().bindings, Ke(ee)),
      ie = ee => Be.h[Qe(Ke(ee))],
      de = Object.keys(Be.h),
      me = ee => "gameplay" === (0, Be.o)(ee) ? ["gameplay"] : (0, Be.m)(ee),
      Oe = (ee, Me) => {
        const Pe = me(Me);
        return me(ee).some((ee => Pe.includes(ee)))
      },
      Re = (ee, Me, Pe) => {
        const fe = Fe(ee, Me),
          Ne = new Set((0, Be.q)(Me)),
          ge = [...Ne];
        for (let Be = ge.pop(); Be; Be = ge.pop())
          for (const Me of de) {
            const Ee = Fe(ee, Me);
            Ne.has(Me) || Ee !== Pe && Ee !== fe || !Oe(Be, Me) || (Ne.add(Me), ge.push(Me))
          }
        const Ue = {
          ...ee
        };
        for (const Ke of Ne) {
          const Me = Fe(ee, Ke) === fe ? Pe : fe,
            Ne = (0, Be.m)(Ke).some((ee => Be.i.has(ee)));
          if ((0, Ee.z)(Me) && Ne) return null;
          Ue[Qe(Ke)] = Me
        }
        for (const Ee of Object.keys(Ue)) Ue[Ee] === Be.h[Ee] && delete Ue[Ee];
        return Ue
      },
      ue = (ee, Me) => null !== Re((0, fe.i)().bindings, Ke(ee), Me),
      Ze = (ee, Me) => {
        if (ke(ee) === Me) return !0;
        const Pe = Re((0, fe.i)().bindings, Ke(ee), Me);
        return !!Pe && ((0, fe.m)({
          bindings: Pe
        }), !0)
      },
      Se = (ee, Me) => {
        const Pe = (0, Be.q)(Me);
        return de.filter((Me => Qe(Me) === Me && !Pe.includes(Me) && Fe(ee, Ke(Me)) !== ke(Me)))
      },
      re = ["southpaw", "triggersSwapped"],
      Ie = {
        southpaw: {
          sprint: "RS",
          sneakToggle: "LS"
        },
        triggersSwapped: {
          attack: "LT",
          use: "RT"
        }
      },
      De = ee => Object.keys(Ie[ee]),
      be = (ee, Me) => "southpaw" === ee ? Me.swapSticks : De(ee).every((Pe => Fe(Me.bindings, Pe) === Ie[ee][Pe])),
      ve = (ee, Me) => {
        const Pe = (0, fe.i)();
        let Ee = Pe.bindings;
        for (const fe of De(ee)) {
          const Pe = Me ? Ie[ee][fe] : Be.h[fe];
          if (Ee = Re(Ee, fe, Pe), !Ee) return !1
        }
        return (0, fe.m)({
          swapSticks: "southpaw" === ee ? Me : Pe.swapSticks,
          bindings: Ee
        }), !0
      },
      ne = () => {
        (0, fe.m)({
          swapSticks: !1,
          bindings: {}
        })
      },
      Ae = () => (0, fe.i)().swapSticks ? "RightStick" : "LeftStick",
      ae = () => (0, fe.i)().swapSticks ? "LeftStick" : "RightStick",
      oe = ee => (0, fe.i)().swapSticks && (0, Ee.z)(ee),
      we = ee => oe(ee) ? Ae() : ae(),
      Je = ee => {
        if (Be.w.has(ee)) return Ae();
        const Me = Be.v[ee];
        return Me && ("leaderboard" !== Me || (0, Ne.f)(ee, (0, Ne.b)())) ? ke(Me) : null
      }
  },
  9601: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      ControllerCategory: () => SQ,
      ControllerGlyph: () => Df,
      ControllerRoot: () => SN,
      PadLobbyShortcuts: () => yN,
      PadSneakChip: () => AN,
      PadTooltip: () => oN,
      attachPressToContinue: () => qN,
      getBoundButton: () => Ue.k,
      getControllerSettings: () => ke.i,
      getGlyphForNoaAction: () => Ue.o,
      getInventoryCursorState: () => IQ,
      getMenuShortcutButton: () => HP,
      getPadGlyphIconName: () => bN,
      getPadGlyphIconUrl: () => vN,
      getPadRepeatTiming: () => me.c,
      handOverPadFocus: () => bQ,
      hasActivePad: () => rQ,
      isPadSteppingSlots: () => DQ
    });
    const Be = JSON.parse('{"controller":{"inventoryTake":"Take","inventoryTakeHalf":"Take half","inventoryPlace":"Place","inventoryPlaceOne":"Place one","inventoryQuickMove":"Quick move","inventoryToHotbar":"To hotbar","inventoryPutBack":"Put back","inventoryHotbarSwap":"Swap with hotbar","inventorySwapHere":"Swap here","inventoryCancel":"Cancel","inventoryClose":"Close","inventoryDrop":"Drop (hold: stack)","inventorySelect":"Select","inventoryCraft":"Craft (hold to repeat)","inventoryCraftAll":"Craft all","inventoryChooseRecipe":"Choose","inventoryBackToRecipes":"Back to recipes","inventoryType":"Type","inventoryPanels":"Switch panel","inventoryCategory":"Category","inventoryPage":"Page","disconnected":"Controller disconnected","gameplayReload":"Reload","gameplayActionWheelHint":"(hold for more)","gameplaySneaking":"Sneaking","gameplayLoadFailedTitle":"Controller unavailable","gameplayLoadFailedSubtitle":"Reload the page to play with your controller.","gameplayDropStack":"Keep holding to drop the stack","gameplayAttackLatched":"Attacking","gameplayPickBlock":"Pick block","padButtonView":"View","padButtonMenu":"Menu","padButtonHome":"Home","padButtonCreate":"Create","padButtonOptions":"Options","padButtonDpadUp":"D-pad \u2191","padButtonDpadDown":"D-pad \u2193","padButtonDpadLeft":"D-pad \u2190","padButtonDpadRight":"D-pad \u2192","padButtonLeftStick":"L Stick","padButtonRightStick":"R Stick","settingsLook":"Look","settingsLookSensitivityX":"Look sensitivity (horizontal)","settingsLookSensitivityY":"Look sensitivity (vertical)","settingsAimLookSensitivity":"Look sensitivity while aiming (use held)","settingsInvertLookX":"Invert horizontal look","settingsInvertLookY":"Invert vertical look","settingsLookCurve":"Look curve","settingsLookCurveHint":"Steep gives finer aim near the centre, Linear turns at an even rate, and Boost turns faster when you hold the stick all the way.","settingsCurveExponential":"Steep","settingsCurveLinear":"Linear","settingsCurveBoost":"Boost","settingsLookDeadzone":"Look deadzone","settingsGyro":"Gyro aiming","settingsGyroToggle":"Aim by moving the controller","settingsGyroToggleInfo":"Turn and tilt the controller to aim, on top of the right stick.","settingsGyroTogglePhone":"Aim by moving your phone or tablet","settingsGyroToggleInfoPhone":"Turn and tilt your phone or tablet to aim, on top of the right stick.","settingsGyroUnsupported":"Gyro aiming needs Chrome or Edge.","settingsGyroBlocked":"Gyro aiming isn\'t available on this site.","settingsGyroPhoneNeedsController":"Connect a controller to aim by moving your phone or tablet.","settingsGyroSteamHint":"If Steam already turns your gyro into mouse movement, leave this off.","settingsGyroConnect":"Connect motion controller","settingsGyroConnectHint":"Works with DualSense, DualShock 4 and Switch controllers.","settingsGyroConnectNeedsClick":"Click Connect with your mouse: the browser asks before sharing a controller.","settingsGyroOpenFailed":"Another app is using the controller. Close apps such as Steam or DS4Windows, then try again.","settingsGyroConnected":"Aiming with {{name}}.","settingsGyroAllowMotion":"Allow motion sensor","settingsGyroAllowNeedsTap":"Tap Allow motion sensor on your screen to turn it on.","settingsGyroPhoneOn":"Aiming with this device\'s motion sensor.","settingsGyroPhoneWaiting":"Waiting for this device\'s motion sensor\u2026","settingsGyroPhoneNoSensor":"No motion sensor found on this device.","settingsGyroPhoneDenied":"Motion access is blocked. Allow it in your browser settings.","settingsGyroSensitivity":"Gyro sensitivity","settingsGyroActivation":"Gyro turns on","settingsGyroAlways":"Always","settingsGyroWhileAiming":"While aiming","settingsGyroWhileButton":"While holding a button","settingsGyroAimingHint":"Hold {{button}} to aim with motion.","settingsGyroButton":"Gyro button","settingsGyroButtonHint":"While gyro aiming is on, this button only turns the gyro on in game, so pick one you rarely use.","settingsMovement":"Movement","settingsMoveDeadzone":"Move deadzone","settingsAutoSprint":"Sprint at full tilt","settingsAutoSprintInfo":"Push the movement stick all the way to sprint.","settingsSneak":"Sneak","settingsSneakHold":"Hold","settingsSneakToggle":"Toggle","settingsButtons":"Buttons","settingsPromptFamily":"Button prompts","settingsPromptAuto":"Match my controller","settingsPromptXbox":"Xbox","settingsPromptPlayStation":"PlayStation","settingsPromptNintendo":"Nintendo","settingsPromptSteamDeck":"Steam Deck","settingsPromptGeneric":"Generic","settingsHideButtonHints":"Hide button hints","settingsVibration":"Vibration","settingsCursorSpeed":"Virtual cursor speed","settingsCursorMagnetism":"Cursor snaps onto buttons","settingsMenuBackToCategories":"Back returns to the category list first","settingsAccessibility":"Accessibility","settingsSwapConfirmBack":"Swap confirm and back","settingsSwapToast":"Select and Back have swapped buttons.","settingsLayoutRefusedToast":"This layout doesn\'t fit your current buttons. Reset them to use it.","settingsSwapConfirmBackInfo":"Select with the right face button and go back with the bottom one, in menus, the inventory and the on-screen keyboard. On by default for Nintendo controllers.","settingsButtonRepeat":"Button repeat","settingsButtonRepeatHint":"How a held button repeats in menus, sliders, the on-screen keyboard and crafting. Off acts once per press, and holding drop in game drops just one item.","settingsButtonRepeatDefault":"Default","settingsButtonRepeatSlow":"Slow (0.8 s, then 4 a second)","settingsButtonRepeatOff":"Off (once per press)","settingsTapHoldTime":"Tap/hold time","settingsTapHoldTimeHint":"How long to hold the chat, emote or action button to open its wheel, or the view button to change view where a tap picks a block. Dropping a whole stack takes 0.8, 1 or 1.3 s.","settingsTapHoldShort":"Short (0.25 s)","settingsTapHoldMedium":"Medium (0.5 s)","settingsTapHoldLong":"Long (0.8 s)","settingsEmoteButton":"Emote button","settingsEmoteButtonTapHoldHint":"Tap to repeat your last emote, or hold to open the emote wheel.","settingsEmoteButtonWheelHint":"Any press opens the emote wheel, with no hold to time. Pick with the stick, then select.","settingsEmoteButtonTapHold":"Tap repeats, hold opens wheel","settingsEmoteButtonWheel":"Opens the wheel","settingsAttackMode":"Attack / mine","settingsAttackHoldHint":"Hold attack to keep attacking or mining.","settingsAttackToggleHint":"Press attack once to keep attacking or mining, and again to stop.","settingsAttackHold":"Hold","settingsAttackToggle":"Toggle","settingsLargePointer":"Large pointer and focus","settingsLargePointerInfo":"A bigger menu cursor, thicker selection brackets and bigger button hints.","settingsRemap":"Remap buttons","settingsRemapHint":"Select an action, then press a button. If that button is taken, the two swap.","settingsLayoutSouthpaw":"Southpaw (move with the right stick)","settingsLayoutTriggersSwapped":"Triggers swapped (attack with the left trigger)","settingsCapturePrompt":"Press a button","settingsCaptureCancelHint":"Press {{button}} to cancel","settingsCaptureCancelOrBindHint":"Tap {{button}} to cancel, or hold it to choose it","settingsReset":"Reset","settingsSwapNotice":"{{action}} moved to {{button}}","settingsResetAll":"Reset all buttons and sticks","settingsGroupGameplay":"Movement & gameplay","settingsGroupMenus":"Menus","settingsGroupInventory":"Inventory","settingsGroupKeyboard":"On-screen keyboard","settingsActionMove":"Move","settingsActionLook":"Look around","settingsActionJump":"Jump","settingsActionSneak":"Sneak","settingsActionSneakToggle":"Toggle sneak","settingsActionZoom":"Zoom (hold)","settingsActionSprint":"Sprint","settingsActionAttack":"Attack / mine","settingsActionUse":"Use / place","settingsActionHotbarPrevious":"Previous hotbar slot","settingsActionHotbarNext":"Next hotbar slot","settingsActionInventory":"Inventory","settingsActionActionButton":"Game action","settingsActionPerspective":"Change view","settingsActionPickBlock":"Pick block (creative)","settingsActionDrop":"Drop item","settingsActionEmoteWheel":"Emotes","settingsActionChat":"Chat","settingsActionPause":"Pause menu","settingsActionLeaderboard":"Shop / leaderboard","settingsActionMenuConfirm":"Select","settingsActionMenuBack":"Back","settingsActionMenuTabPrevious":"Previous tab","settingsActionMenuTabNext":"Next tab","settingsActionMenuPageUp":"Page up","settingsActionMenuPageDown":"Page down","settingsActionMenuSecondary":"Secondary action","settingsActionMenuToggleCursor":"Switch to virtual cursor","settingsActionInventoryPrimary":"Pick up / place","settingsActionInventorySecondary":"Pick up half / place one","settingsActionInventoryQuickMove":"Quick move","settingsActionInventoryHotbarSwap":"Swap with hotbar slot","settingsActionInventoryClose":"Close","settingsActionInventoryPanelPrevious":"Previous panel","settingsActionInventoryPanelNext":"Next panel","settingsActionInventoryDrop":"Drop item","settingsActionKeyboardType":"Type key","settingsActionKeyboardBackspace":"Backspace","settingsActionKeyboardSpace":"Space","settingsActionKeyboardCaretLeft":"Move cursor left","settingsActionKeyboardCaretRight":"Move cursor right","settingsActionKeyboardShift":"Shift","settingsActionKeyboardSymbols":"Accents and symbols","settingsActionKeyboardSubmit":"Send","settingsActionKeyboardClose":"Close keyboard","settingsActionKeyboardChannel":"Chat channel","settingsAlternatives":"Try alternatives","settingsAlternativesHint":"Try each way of playing and keep the one that feels best.","settingsMenuNavigation":"Menu navigation","settingsMenuNavigationHint":"Steer a cursor with the stick and jump between buttons with the D-pad, or use just one.","settingsNavHybrid":"Cursor and D-pad","settingsMenuNavFocus":"Jump between buttons","settingsVirtualCursor":"Virtual cursor","settingsInventoryNavigation":"Inventory","settingsInventoryNavigationHint":"Steer a cursor with the stick and step slot by slot with the D-pad, or use just one.","settingsInventoryNavSlot":"Slot by slot","settingsQuickChat":"Hold chat button","settingsQuickChatHint":"Hold the chat button to pick a quick phrase. Tapping it still opens chat.","settingsQuickChatWheel":"Quick chat wheel","settingsQuickChatOff":"Off","settingsLeaderboardButton":"Shop / leaderboard button","settingsLeaderboardButtonHint":"Open the shop in one press in games that have one. The lobby leaderboard is still in the pause menu.","settingsLeaderboardButtonShop":"Shop, in games with one","settingsLeaderboardButtonLeaderboard":"Always the leaderboard","settingsTester":"Gamepad tester","settingsTesterNoPad":"Connect a gamepad and press any button to test it.","settingsTesterFamily":"Detected: {{family}}","settingsTesterHint":"Start a test to try every button and stick without moving through the menu.","settingsTesterStart":"Start test","settingsTesterStop":"Stop test","settingsTesterTesting":"Press anything to see it light up. To stop, hold {{button}} or press it three times.","settingsControlsNote":"Playing with a gamepad? Change its buttons and feel in Gamepad settings.","settingsOpenController":"Gamepad settings","keyboardSpace":"Space","keyboardSend":"Send","keyboardDone":"Done","keyboardTargetChat":"Chat","keyboardTargetSign":"Sign","keyboardTargetNameTag":"Name tag","keyboardTargetBook":"Book page","keyboardTargetBookTitle":"Book title","keyboardTargetText":"Text","quickChatPick":"Pick a phrase","actionWheelPick":"Pick an action","wheelReleaseToPick":"Release to pick","wheelClose":"Close","wheelChoose":"Choose","menusSelect":"Select","menusBack":"Back","menusClose":"Close","menusQuickChat":"Quick chat (hold)","menusSkipTutorial":"Skip tutorial","menusTabs":"Tabs","menusRows":"Rows","menusCursorMode":"Cursor","menusFocusMode":"Focus","menusClick":"Click","menusRightClick":"Right-click","menusScroll":"Scroll","menusFriends":"Friends","menusSearch":"Search","menusSettings":"Settings","menusLeaveGameTitle":"Leave the game?","menusLeaveGameLeave":"Leave","menusLeaveGameStay":"Stay","menusNotifications":"Notifications","menusLobby":"Lobby","menusShop":"Shop","menusTasks":"Tasks & leaderboards","menusInvite":"Invite friends","menusAdjust":"Adjust","menusFavourite":"Favourite","screensPressToContinue":"Press {{button}} to continue","screensPressToEnterGame":"Press {{button}} to enter game","screensEnterGame":"Enter game","screensBackToGames":"Back to games","tutorialMine":"Mine","tutorialPlace":"Place / Use","tutorialInventory":"Inventory","tutorialPause":"Pause","menusUseMouse":"Use a mouse or touch here"}}');
    var fe = Pe(1355),
      Ee = Pe(1661),
      Ne = Pe(9607),
      Qe = Pe(80),
      Fe = Pe(24),
      ge = Pe(26),
      Ue = Pe(9623),
      Ke = Pe(9652),
      ke = Pe(9635),
      ie = Pe(9656),
      de = Pe(9611),
      me = Pe(10098),
      Oe = Pe(10103),
      Re = Pe(1938);
    const ue = (ee, Me, Pe) => Math.max(Me, Math.min(Pe, ee)),
      Ze = ee => Math.min(ee.width, ee.height) / 720,
      Se = ee => Math.max(.15, ee);
    class re {
      constructor() {
        this.locked = !1
      }
      lock() {
        this.locked = !0
      }
      update(ee, Me) {
        const Pe = Math.hypot(ee.x, ee.y) >= (ee => Math.max(.3, ee))(Me);
        return this.locked ? (this.locked = Pe, !1) : Pe
      }
    }
    const Ie = (ee, Me) => {
        const Pe = ue(Me.dtMs, 0, 100),
          Be = Pe / 1e3,
          fe = Ze(Me.viewport) * (Me.cursorSpeedPercent / 100),
          Ee = (0, de.h)(Me.stick, Se(Me.moveDeadzone)),
          Ne = Math.hypot(Ee.x, Ee.y),
          Qe = ((ee, Me, Pe) => {
            if (Me < .3) return 0;
            const Be = Pe / 350;
            return Me >= .85 ? Math.min(1, ee + Be) : Math.max(0, ee - Be)
          })(ee.speedRamp, Ne, Pe);
        let Fe = ee.x,
          ge = ee.y;
        if (Ne > 0) {
          const ee = .45 + .55 * Qe,
            Pe = Me.context.overInteractive ? .45 : 1,
            Ue = 1400 * (ee => {
              const Me = ue(ee, 0, 1);
              return .3 * Me + .7 * Me * Me
            })(Ne) * fe * ee * Pe;
          Fe += Ee.x / Ne * Ue * Be, ge += Ee.y / Ne * Ue * Be
        }
        const Ue = Math.hypot(Me.dpad.x, Me.dpad.y);
        if (Ue > 0) {
          const ee = 500 * fe;
          Fe += Me.dpad.x / Ue * ee * Be, ge += Me.dpad.y / Ue * ee * Be
        }
        const Ke = Me.context.magnetTarget;
        if (Ke && Ne < .3 && 0 === Ue) {
          const ee = ((ee, Me, Pe, Be, fe) => {
            const Ee = Me.x - ee.x,
              Ne = Me.y - ee.y,
              Qe = Math.hypot(Ee, Ne);
            if (0 === Qe) return {
              x: 0,
              y: 0
            };
            const Fe = Math.min(Qe, fe * (1 - Be / .3));
            let ge = Ee / Qe * Fe,
              Ue = Ne / Qe * Fe;
            if (Be > 0) {
              const ee = Pe.x / Be,
                Me = Pe.y / Be,
                fe = ge * ee + Ue * Me;
              fe < 0 && (ge -= fe * ee, Ue -= fe * Me)
            }
            return {
              x: ge,
              y: Ue
            }
          })({
            x: Fe,
            y: ge
          }, Ke, Ee, Ne, 120 * Ze(Me.viewport) * Be);
          Fe += ee.x, ge += ee.y
        }
        return {
          x: ue(Fe, 0, Math.max(0, Me.viewport.width - 1)),
          y: ue(ge, 0, Math.max(0, Me.viewport.height - 1)),
          speedRamp: Qe
        }
      },
      De = ee => {
        const Me = (0, de.h)(ee, .2);
        return 0 !== Me.x || 0 !== Me.y
      },
      be = (ee, Me) => {
        const Pe = (0, de.h)(ee, .2),
          Be = Math.hypot(Pe.x, Pe.y);
        if (0 === Be) return {
          x: 0,
          y: 0
        };
        const fe = Be * Be * 1600,
          Ee = ue(Me, 0, 100) / 1e3;
        return {
          x: Pe.x / Be * fe * Ee,
          y: Pe.y / Be * fe * Ee
        }
      },
      ve = (ee, Me) => "y" === Me ? ee.scrollHeight > ee.clientHeight + 1 : ee.scrollWidth > ee.clientWidth + 1,
      ne = (ee, Me) => {
        if (!ve(ee, Me)) return !1;
        const Pe = getComputedStyle(ee),
          Be = "y" === Me ? Pe.overflowY : Pe.overflowX;
        return "auto" === Be || "scroll" === Be
      },
      Ae = (ee, Me, Pe) => {
        for (let Ee = ee instanceof HTMLElement ? ee : null !== (Be = null === ee || void 0 === ee ? void 0 : ee.parentElement) && void 0 !== Be ? Be : null; Ee; Ee = Ee.parentElement) {
          var Be;
          if (ne(Ee, Me)) return Ee;
          if (Ee === Pe) return null
        }
        if (Pe) return null;
        const fe = document.scrollingElement;
        return fe instanceof HTMLElement && ve(fe, Me) ? fe : null
      },
      ae = new WeakMap,
      oe = (ee, Me) => {
        const Pe = performance.now(),
          Be = ae.get(ee);
        if (Be && Be.axis === Me && Pe - Be.atMs < 500 && (!Be.container || Be.container.isConnected)) return Be.container;
        const fe = we(ee, Me);
        return ae.set(ee, {
          axis: Me,
          atMs: Pe,
          container: fe
        }), fe
      },
      we = (ee, Me) => {
        let Pe = ne(ee, Me) ? ee : null,
          Be = Pe ? Pe.clientWidth * Pe.clientHeight : 0;
        for (const fe of ee.querySelectorAll("*")) {
          const ee = fe.clientWidth * fe.clientHeight;
          ee > Be && ne(fe, Me) && (Pe = fe, Be = ee)
        }
        return Pe
      },
      Je = (ee, Me, Pe) => "y" === Me ? Pe < 0 ? ee.scrollTop > 0 : ee.scrollTop + ee.clientHeight < ee.scrollHeight - 1 : Pe < 0 ? ee.scrollLeft > 0 : ee.scrollLeft + ee.clientWidth < ee.scrollWidth - 1,
      Xe = (ee, Me, Pe) => {
        "y" === Me ? ee.scrollBy({
          top: Pe,
          behavior: "instant"
        }) : ee.scrollBy({
          left: Pe,
          behavior: "instant"
        })
      },
      le = ee => {
        if (!ee || ee === document.scrollingElement) return new DOMRect(0, 0, window.innerWidth, window.innerHeight);
        const Me = ee.getBoundingClientRect(),
          Pe = Math.max(0, Me.left),
          Be = Math.max(0, Me.top);
        return new DOMRect(Pe, Be, Math.min(window.innerWidth, Me.right) - Pe, Math.min(window.innerHeight, Me.bottom) - Be)
      },
      Ge = (ee, Me) => ee.left < Me.right && Me.left < ee.right && ee.top < Me.bottom && Me.top < ee.bottom;
    var Ve = Pe(59),
      ye = Pe(1251),
      Le = Pe.n(ye),
      Ce = Pe(1456);
    let We = 0,
      Ye = !1;
    class Te {
      constructor() {
        this.element = null, this.shownKey = "", this.gap = null
      }
      setElement(ee) {
        this.element = ee, this.shownKey = "", this.gap = null
      }
      show(ee) {
        const Me = this.element;
        if (!Me) return;
        const Pe = ee ? this.keepOnScreen(Me, ee) : null,
          Be = Pe ? `${Pe.left},${Pe.top},${Pe.width},${Pe.height}` : "";
        if (Be === this.shownKey) return;
        const fe = "" === this.shownKey;
        this.shownKey = Be, Me.classList.toggle("Visible", null !== Pe), Pe && (Me.classList.toggle("Snap", fe), Me.style.width = `${Pe.width}px`, Me.style.height = `${Pe.height}px`, Me.style.transform = `translate(${Pe.left}px, ${Pe.top}px)`, fe && (Me.offsetWidth, Me.classList.remove("Snap")))
      }
      hide() {
        this.show(null)
      }
      keepOnScreen(ee, Me) {
        var Pe;
        const Be = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!Ye){Ye=!0;const ee=document.createElement("div");ee.setAttribute("aria-hidden","true"),ee.style.cssText="position: fixed; top: 0; left: 0; width: 1rem; height: 0; visibility: hidden; pointer-events: none",document.body.appendChild(ee),new ResizeObserver((()=>{We++})).observe(ee)}return String(We)})()}`;
        (null === (Pe = this.gap) || void 0 === Pe ? void 0 : Pe.key) !== Be && (this.gap = {
          px: parseFloat(getComputedStyle(ee).paddingLeft) || 0,
          key: Be
        });
        const fe = this.gap.px + 2,
          Ee = Math.max(Me.left, fe),
          Ne = Math.max(Me.top, fe),
          Qe = Math.min(Me.left + Me.width, window.innerWidth - fe),
          Fe = Math.min(Me.top + Me.height, window.innerHeight - fe);
        return Qe <= Ee || Fe <= Ne ? Me : {
          left: Ee,
          top: Ne,
          width: Qe - Ee,
          height: Fe - Ne
        }
      }
    }
    const xe = ee => {
      let {
        placer: Me,
        className: Pe
      } = ee;
      const Be = (0, Ve.useCallback)((ee => {
        Me.setElement(ee)
      }), [Me]);
      return (0, Ce.jsx)("div", {
        ref: Be,
        className: Le()("PadReticle", Pe),
        "aria-hidden": !0
      })
    };
    var He = Pe(10108);
    const qe = {
      x: 0,
      y: 0,
      visible: !1,
      pressed: !1
    };
    const ze = new class {
      constructor() {
        this.state = qe, this.listeners = new Set
      }
      get() {
        return this.state
      }
      set(ee) {
        if (Me = this.state, Pe = ee, (Me.visible || Pe.visible) && (Me.visible !== Pe.visible || Me.x !== Pe.x || Me.y !== Pe.y || Me.pressed !== Pe.pressed)) {
          var Me, Pe;
          this.state = ee;
          for (const Me of this.listeners) Me(ee)
        }
      }
      hide() {
        this.set(qe)
      }
      subscribe(ee) {
        return this.listeners.add(ee), () => {
          this.listeners.delete(ee)
        }
      }
    };
    var pe = Pe(10117);
    const ce = (ee, Me) => {
        let {
          kind: Pe,
          holding: Be,
          hasPress: fe,
          hasBack: Ee,
          slotHasItem: Ne
        } = Me;
        switch (ee) {
          case "primary":
            return "slot" === Pe ? "slotPrimary" : "recipe" === Pe || "button" === Pe ? fe ? "pressPrimary" : "click" : "textField" === Pe ? "openKeyboard" : null;
          case "secondary":
            return "slot" === Pe ? "slotSecondary" : "button" !== Pe && "recipe" !== Pe || !fe ? null : "pressSecondary";
          case "quickMove":
            return "slot" === Pe && Ne ? "slotQuickMove" : null;
          case "hotbarSwap":
            return "slot" === Pe && Ne && !Be ? "hotbarPick" : null;
          case "openButton":
            return "close";
          case "back":
            return Be ? "cancel" : Ee ? "pressBack" : "close"
        }
      },
      je = ee => {
        const Me = [];
        if (ee.hotbarPicking) return Me.push({
          actions: ["inventoryPrimary", "inventoryHotbarSwap"],
          labelKey: "inventorySwapHere"
        }), Me.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryCancel"
        }), Me;
        if (ee.holding) "slot" === ee.kind ? (Me.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryPlace"
        }), Me.push({
          actions: ["inventorySecondary"],
          labelKey: "inventoryPlaceOne"
        })) : "textField" === ee.kind && Me.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryType"
        }), Me.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryPutBack"
        }), Me.push({
          actions: ["inventoryDrop"],
          labelKey: "inventoryDrop"
        }), ee.openButtonCloses && Me.push({
          actions: ["inventory"],
          labelKey: "inventoryClose"
        });
        else {
          var Pe;
          "slot" === ee.kind && ee.slotHasItem ? (Me.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryTake"
          }), Me.push({
            actions: ["inventorySecondary"],
            labelKey: "inventoryTakeHalf"
          }), Me.push({
            actions: ["inventoryQuickMove"],
            labelKey: ee.quickMoveToHotbar ? "inventoryToHotbar" : "inventoryQuickMove"
          }), Me.push({
            actions: ["inventoryHotbarSwap"],
            labelKey: "inventoryHotbarSwap"
          }), Me.push({
            actions: ["inventoryDrop"],
            labelKey: "inventoryDrop"
          })) : "button" !== ee.kind && "recipe" !== ee.kind || !ee.pressHints ? "button" === ee.kind || "recipe" === ee.kind ? Me.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventorySelect"
          }) : "textField" === ee.kind && Me.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryType"
          }) : (ee.pressHints.primary && Me.push({
            actions: ["inventoryPrimary"],
            labelKey: ee.pressHints.primary
          }), ee.pressHints.secondary && Me.push({
            actions: ["inventorySecondary"],
            labelKey: ee.pressHints.secondary
          }));
          const Be = null === (Pe = ee.pressHints) || void 0 === Pe ? void 0 : Pe.back;
          Be && Me.push({
            actions: ["inventoryClose"],
            labelKey: Be
          });
          const fe = [];
          ee.openButtonCloses && fe.push("inventory"), Be || fe.push("inventoryClose"), fe.length > 0 && Me.push({
            actions: fe,
            labelKey: "inventoryClose"
          })
        }
        return Me.push({
          actions: ["inventoryPanelPrevious", "inventoryPanelNext"],
          labelKey: "inventoryPanels"
        }), ee.hasCategories ? Me.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryCategory"
        }) : ee.hasList && Me.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryPage"
        }), Me
      };
    var se = Pe(10120),
      he = Pe(3465);
    class te {
      constructor(ee) {
        this.probes = ee, this.byContainer = new Map, this.byParent = new Map
      }
      find(ee, Me) {
        const Pe = Ae(ee, "y", Me);
        if (!Pe) return null;
        let Be = this.byContainer.get(Pe);
        return Be || (this.probes.push({
          element: Pe,
          rect: BM(Pe.getBoundingClientRect())
        }), Be = {
          container: Pe,
          box: le(Pe),
          group: PM(Pe)
        }, this.byContainer.set(Pe, Be)), Be
      }
      findForParent(ee, Me) {
        let Pe = this.byParent.get(ee);
        return void 0 === Pe && (Pe = this.find(ee, Me), this.byParent.set(ee, Pe)), Pe
      }
    }
    const eM = new WeakMap;
    let MM = 0;
    const PM = ee => {
        let Me = eM.get(ee);
        return Me || (Me = "el:" + MM++, eM.set(ee, Me)), Me
      },
      BM = ee => ({
        left: ee.left,
        top: ee.top,
        width: ee.width,
        height: ee.height
      }),
      fM = ee => ee.width > 0 && ee.height > 0,
      EM = (ee, Me) => fM(ee) && ee.left + ee.width > 0 && ee.top + ee.height > 0 && ee.left < Me.width && ee.top < Me.height,
      NM = (ee, Me, Pe) => {
        const Be = ee.top + ee.height / 2;
        return EM(ee, Me) && (!Pe || Be >= Pe.top && Be <= Pe.bottom)
      },
      QM = ee => ({
        x: ee.left + ee.width / 2,
        y: ee.top + ee.height / 2
      }),
      FM = (ee, Me, Pe) => ee < 0 ? Pe >= 0 ? 0 : Me - 1 : ((ee + Pe) % Me + Me) % Me,
      gM = ee => "Left" === ee || "Right" === ee,
      UM = (ee, Me, Pe) => {
        const Be = gM(Pe),
          fe = Be ? ee.top : ee.left,
          Ee = Be ? ee.height : ee.width,
          Ne = Be ? Me.top : Me.left,
          Qe = Be ? Me.height : Me.width,
          Fe = Math.max(0, Math.max(Ne - (fe + Ee), fe - (Ne + Qe)));
        return Ee > 1.5 * Qe ? {
          gap: Fe,
          offset: Math.max(0, Ne - fe) + .1 * Math.max(0, fe - Ne)
        } : {
          gap: Fe,
          offset: Math.abs(Ne + Qe / 2 - (fe + Ee / 2))
        }
      },
      KM = (ee, Me, Pe) => {
        const Be = ((ee, Me, Pe) => {
          const Be = QM(ee),
            fe = QM(Me),
            Ee = gM(Pe) ? Math.min(ee.width, Me.width) / 4 : Math.min(ee.height, Me.height) / 4;
          switch (Pe) {
            case "Right":
              return fe.x - Be.x >= Ee ? Math.max(0, Me.left - (ee.left + ee.width)) : null;
            case "Left":
              return Be.x - fe.x >= Ee ? Math.max(0, ee.left - (Me.left + Me.width)) : null;
            case "Down":
              return fe.y - Be.y >= Ee ? Math.max(0, Me.top - (ee.top + ee.height)) : null;
            case "Up":
              return Be.y - fe.y >= Ee ? Math.max(0, ee.top - (Me.top + Me.height)) : null
          }
        })(ee, Me, Pe);
        if (null === Be) return null;
        const fe = UM(ee, Me, Pe);
        return Be + 3 * fe.gap + .5 * fe.offset
      },
      kM = (ee, Me) => Me.visible || null !== Me.scrollGroup && Me.scrollGroup === ee.scrollGroup,
      iM = (ee, Me, Pe, Be) => {
        let fe = null,
          Ee = 1 / 0;
        for (const Ne of Me) {
          if (Ne.key === ee.key || !kM(ee, Ne) || !Be(Ne)) continue;
          const Me = KM(ee.rect, Ne.rect, Pe);
          null !== Me && Me < Ee && (fe = Ne, Ee = Me)
        }
        return fe
      },
      dM = (ee, Me, Pe) => {
        const Be = iM(ee, Me, Pe, (() => !0));
        if (!Be || gM(Pe) || null === ee.scrollGroup || Be.scrollGroup === ee.scrollGroup) return Be;
        const fe = iM(ee, Me, Pe, (Me => 0 === UM(ee.rect, Me.rect, Pe).gap));
        return null !== fe && void 0 !== fe ? fe : Be
      },
      mM = (ee, Me, Pe) => {
        let Be = null,
          fe = 1 / 0;
        for (const Ee of Me) {
          if (!Ee.visible || Pe && !Pe(Ee)) continue;
          const Me = QM(Ee.rect),
            Ne = Math.hypot(Me.x - ee.x, Me.y - ee.y);
          Ne < fe && (Be = Ee, fe = Ne)
        }
        return Be
      },
      OM = ee => {
        const {
          rect: Me,
          clip: Pe
        } = ee;
        if (!Pe) return Me;
        const Be = Math.max(Me.left, Pe.left),
          fe = Math.max(Me.top, Pe.top);
        return {
          left: Be,
          top: fe,
          width: Math.min(Me.left + Me.width, Pe.left + Pe.width) - Be,
          height: Math.min(Me.top + Me.height, Pe.top + Pe.height) - fe
        }
      },
      RM = (ee, Me) => Me.x >= ee.left && Me.x < ee.left + ee.width && Me.y >= ee.top && Me.y < ee.top + ee.height,
      uM = (ee, Me) => {
        let Pe = null,
          Be = 1 / 0;
        for (const fe of Me) {
          const Me = OM(fe);
          (fe.visible || fe.clip) && RM(Me, ee) && (Me.width * Me.height < Be && (Pe = fe, Be = Me.width * Me.height))
        }
        return Pe
      },
      ZM = ee => {
        let Me = null;
        for (const Pe of ee) {
          if (!Pe.visible) continue;
          if (!Me) {
            Me = Pe;
            continue
          }
          const ee = Math.min(Me.rect.height, Pe.rect.height) / 2,
            Be = Pe.rect.top - Me.rect.top;
          (Be < -ee || Math.abs(Be) <= ee && Pe.rect.left < Me.rect.left) && (Me = Pe)
        }
        return Me
      },
      SM = (ee, Me, Pe, Be, fe) => {
        const Ee = fe % Me,
          Ne = Math.floor(fe / Me);
        return {
          left: ee.left + Ee * Pe,
          top: ee.top + Ne * Be,
          width: ee.width,
          height: ee.height
        }
      },
      rM = ".EntireInventoryWrapper .Inventory, .HotBarGameItemsContainer",
      IM = ".LazyLoadedItemWrapper",
      DM = ["[data-inven-idx]", "[data-recipe-key]", "[role=button]", "button", "input:not([type=hidden])", "textarea", ".CreativeCategoryTab", ".CreativeCategoryDropdownButton", ".CreativeCategoryDropdownOption", "[data-craft-ingredient]"].join(","),
      bM = [
        ["hotbar", ".HotBarGameItemsContainer"],
        ["gameButtons", ".ClientGameInventoryButtons"],
        ["categories", ".CreativeCategoryRail"],
        ["recipe", ".CraftableInfo"],
        ["armour", ".ArmourItemSlots"],
        ["main", ".InvenBodyRight"],
        ["left", ".InvenLeftSide"]
      ],
      vM = ["gameButtons", "categories", "left", "recipe", "armour", "main", "hotbar"],
      nM = ee => ee.hasAttribute("data-inven-idx") ? "slot" : ee.hasAttribute("data-recipe-key") ? "recipe" : ee.hasAttribute("data-craft-ingredient") || (0, he.x)(ee) ? "info" : (0, He.M)(ee) ? "textField" : "button",
      AM = (ee, Me) => "slot" === Me ? Number(ee.getAttribute("data-inven-idx")) : null,
      aM = ee => ee.matches(IM) ? ee.querySelector(DM) : ee,
      oM = ee => {
        var Me, Pe;
        return {
          element: ee,
          recipe: null !== (Me = ee && (null === (Pe = aM(ee)) || void 0 === Pe ? void 0 : Pe.getAttribute("data-recipe-key"))) && void 0 !== Me ? Me : null
        }
      },
      wM = ee => {
        const Me = aM(ee);
        if (!Me) return {
          kind: "pending",
          idx: null
        };
        const Pe = nM(Me);
        return {
          kind: Pe,
          idx: AM(Me, Pe)
        }
      },
      JM = ee => {
        const Me = [];
        for (const [Pe, Be] of bM) {
          ee.matches(Be) && Me.push([Pe, ee]);
          for (const fe of ee.querySelectorAll(Be)) Me.push([Pe, fe])
        }
        return Me
      },
      XM = (ee, Me) => {
        for (const [Pe, Be] of ee)
          if (Be.contains(Me)) return Pe;
        return "other"
      },
      lM = (ee, Me, Pe, Be, fe, Ee, Ne, Qe) => {
        var Fe;
        const ge = ee.children,
          Ue = BM(ge[0].getBoundingClientRect()),
          Ke = [{
            element: ge[0],
            rect: Ue
          }];
        if (Ee.push(Ke[0]), 0 === Ue.width || 0 === Ue.height) return;
        let ke = 1;
        for (; ke < ge.length && Math.abs(ge[ke].getBoundingClientRect().top - Ue.top) < 1;) ke++;
        const ie = ee => {
            const Me = {
              element: ge[ee],
              rect: BM(ge[ee].getBoundingClientRect())
            };
            return Ee.push(Me), Ke.push(Me), Me.rect
          },
          de = ke > 1 ? ie(1).left - Ue.left : Ue.width,
          me = ge.length > ke ? ie(ke).top - Ue.top : Ue.height,
          Oe = Ne.find(ee, Me);
        let Re = null;
        if (Oe) {
          var ue;
          const {
            container: ee,
            box: Me
          } = Oe;
          Re = null !== (ue = Qe.get(ee)) && void 0 !== ue ? ue : null, Re || (Re = {
            top: ee.scrollTop,
            left: ee.scrollLeft,
            box: Me,
            viewport: Be,
            targets: [],
            probes: [],
            holdsOthers: !1
          }, Qe.set(ee, Re)), Re.probes.push(...Ke)
        }
        const Ze = fe.length;
        for (let De = 0; De < ge.length; De++) {
          var Se, re, Ie;
          const ee = ge[De],
            Me = SM(Ue, ke, de, me, De),
            Ee = ee.firstElementChild ? ee.querySelector(DM) : null,
            Ne = Ee ? nM(Ee) : "pending";
          fe.push({
            key: PM(ee),
            rect: Me,
            panel: Pe,
            scrollGroup: null !== (Se = null === Oe || void 0 === Oe ? void 0 : Oe.group) && void 0 !== Se ? Se : null,
            visible: NM(Me, Be, null === Oe || void 0 === Oe ? void 0 : Oe.box),
            clip: null !== (re = null === Oe || void 0 === Oe ? void 0 : Oe.box) && void 0 !== re ? re : null,
            element: ee,
            kind: Ne,
            idx: Ee ? AM(Ee, Ne) : null,
            scrollContainer: null !== (Ie = null === Oe || void 0 === Oe ? void 0 : Oe.container) && void 0 !== Ie ? Ie : null
          })
        }
        null === (Fe = Re) || void 0 === Fe || Fe.targets.push(...fe.slice(Ze))
      },
      GM = ee => ee instanceof Element && null !== ee.closest(IM),
      VM = ee => null !== ee.scrollContainer && GM(ee.element);
    class yM {
      constructor() {
        this.latched = null, this.presses = 0
      }
      press(ee, Me, Pe, Be) {
        this.latched = {
          source: ee,
          focusKey: Me,
          sinceMs: Pe,
          hold: {
            id: ++this.presses,
            holdMs: Be
          }
        }
      }
      update(ee, Me, Pe) {
        const Be = this.latched;
        return Be ? ee && Me === Be.focusKey ? Pe - Be.sinceMs < Be.hold.holdMs ? null : (this.latched = null, Be.source) : (this.latched = null, null) : null
      }
      getHold() {
        var ee, Me;
        return null !== (ee = null === (Me = this.latched) || void 0 === Me ? void 0 : Me.hold) && void 0 !== ee ? ee : null
      }
      reset() {
        this.latched = null
      }
    }
    var LM = Pe(10126);
    const CM = {
        kind: "none"
      },
      WM = ee => ({
        x: ee.clientX,
        y: ee.clientY
      }),
      YM = () => 2 * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
    class TM {
      constructor() {
        this.hovered = CM, this.signature = "", this.holding = !1, this.lastPoint = {
          clientX: 0,
          clientY: 0
        }
      }
      sync(ee, Me, Pe, Be, fe) {
        const Ee = null !== Me ? {
            kind: "slot",
            idx: Me
          } : Pe ? {
            kind: "element",
            element: Pe
          } : CM,
          Ne = `${fe}|${Math.round(Be.clientX)},${Math.round(Be.clientY)}`,
          Qe = (Fe = this.hovered, ge = Ee, "slot" === Fe.kind && "slot" === ge.kind ? Fe.idx === ge.idx : "element" === Fe.kind && "element" === ge.kind ? Fe.element === ge.element : Fe.kind === ge.kind);
        var Fe, ge;
        if (Qe && Ne === this.signature) return;
        const Ue = !Qe || fe !== this.holding || "" === this.signature;
        this.signature = Ne, this.holding = fe, this.lastPoint = Be;
        const Ke = this.hovered;
        if (this.hovered = Ee, "slot" === Ee.kind) return this.leaveElement(Ke, null, Be), void(Ue ? ee.hover(Ee.idx, Be) : ee.moveTo(Be));
        if (Qe) return void("element" === Ee.kind ? (0, He.o)(Ee.element, Ee.element, WM(Be)) : ee.hover(null, Be));
        ee.hover(null, Be);
        const ke = "element" === Ee.kind ? Ee.element : null;
        "element" === Ke.kind ? (0, He.o)(Ke.element, ke, WM(Be)) : ke && (0, He.o)(null, ke, WM(Be))
      }
      invalidate() {
        this.signature = ""
      }
      clear(ee) {
        const Me = this.hovered;
        this.hovered = CM, this.signature = "", "none" !== Me.kind && (this.leaveElement(Me, null, this.lastPoint), ee && "slot" === Me.kind && ee.hover(null, this.lastPoint))
      }
      leaveElement(ee, Me, Pe) {
        "element" === ee.kind && (0, He.o)(ee.element, Me, WM(Pe))
      }
    }
    class xM {
      constructor() {
        this.lastTiltedMs = -1 / 0
      }
      update(ee, Me) {
        De(ee) && (this.lastTiltedMs = Me)
      }
      allowsClick(ee) {
        return ee - this.lastTiltedMs > 150
      }
    }
    class HM {
      constructor() {
        this.remainder = 0, this.container = null
      }
      isScrolling(ee) {
        return 0 !== (0, de.h)(ee, .2).y
      }
      step(ee, Me, Pe) {
        ee !== this.container && (this.container = ee, this.remainder = 0);
        const Be = be(Me, Pe).y;
        if (0 === Be) return this.remainder = 0, !1;
        const fe = this.remainder + Be,
          Ee = Math.trunc(fe);
        if (this.remainder = fe - Ee, 0 === Ee) return !1;
        const Ne = ee.scrollTop;
        return ee.scrollTop = Ne + Ee, ee.scrollTop !== Ne
      }
      current() {
        var ee;
        return null !== (ee = this.container) && void 0 !== ee && ee.isConnected ? this.container : null
      }
      reset() {
        this.remainder = 0, this.container = null
      }
    }
    var qM = Pe(10131);
    const zM = "[data-pad-inventory-default]",
      pM = ".HotBarGameItemsContainer .InvenItem.Selected",
      cM = {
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
      sM = ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryHotbarSwap", "inventoryClose", "inventoryDrop"],
      hM = ["inventoryPanelPrevious", "inventoryPanelNext", "menuPageUp", "menuPageDown"],
      tM = [...sM, ...hM],
      eP = () => {
        return ee = (0, Ue.k)("inventory"), !tM.map(Ue.k).includes(ee) && !(0, de.z)(ee);
        var ee
      },
      MP = new Set(["slotPrimary", "slotSecondary", "slotQuickMove", "pressPrimary", "pressSecondary", "openKeyboard"]),
      PP = (ee, Me) => {
        const Pe = !(null === Me || void 0 === Me || !Me.isHolding());
        return function(ee, Me) {
          const Pe = ee.find((ee => ee.visible && Me(ee)));
          if (Pe) return Pe;
          for (var Be = arguments.length, fe = new Array(Be > 2 ? Be - 2 : 0), Ee = 2; Ee < Be; Ee++) fe[Ee - 2] = arguments[Ee];
          for (const Ne of fe) {
            const Me = ZM(ee.filter(Ne));
            if (Me) return Me
          }
          return ZM(ee)
        }(ee, (ee => {
          const {
            element: Me
          } = ee;
          return Me.matches(zM) || null !== Me.querySelector(zM) || Me.matches(pM)
        }), (ee => "slot" === ee.kind ? Pe || null !== ee.idx && !(null === Me || void 0 === Me || !Me.hasItemAt(ee.idx)) : "recipe" === ee.kind || "pending" === ee.kind), (ee => "slot" === ee.kind || "button" === ee.kind))
      };
    class BP {
      constructor() {
        this.set = null, this.observer = new MutationObserver((ee => {
          ee.some((ee => !GM(ee.target))) && (this.set = null)
        })), this.invalidate = () => {
          this.set = null
        }, this.onScroll = ee => {
          this.scrolled(ee.target)
        }
      }
      get() {
        if (!this.set) {
          this.set = (() => {
            const ee = [],
              Me = [];
            let Pe = !1;
            const Be = {
                width: window.innerWidth,
                height: window.innerHeight
              },
              fe = new Map,
              Ee = new te(Me);
            for (const Ke of document.querySelectorAll(rM)) {
              const Ue = JM(Ke);
              Pe ||= null !== Ke.querySelector(".CreativeCategoryTab");
              for (const Pe of Ke.querySelectorAll(`${IM}:first-child`)) {
                const Ne = Pe.parentElement;
                lM(Ne, Ke, XM(Ue, Ne), Be, ee, Me, Ee, fe)
              }
              for (const Pe of Ke.querySelectorAll(DM)) {
                var Ne, Qe, Fe, ge;
                if (Pe.closest(IM) || Pe.closest("[data-pad-ignore]")) continue;
                const ke = null === (Ne = Pe.parentElement) || void 0 === Ne ? void 0 : Ne.closest(DM);
                if (ke && Ke.contains(ke)) continue;
                const ie = nM(Pe),
                  de = AM(Pe, ie);
                if (-1 === de) continue;
                const me = BM(Pe.getBoundingClientRect());
                Me.push({
                  element: Pe,
                  rect: me
                });
                const Oe = Ee.findForParent(Pe.parentElement, Ke),
                  Re = Oe && !fe.has(Oe.container) ? Oe : null;
                (Re ? fM(me) : EM(me, Be)) && ee.push({
                  key: PM(Pe),
                  rect: me,
                  panel: XM(Ue, Pe),
                  scrollGroup: null !== (Qe = null === Re || void 0 === Re ? void 0 : Re.group) && void 0 !== Qe ? Qe : null,
                  visible: NM(me, Be, null === Re || void 0 === Re ? void 0 : Re.box),
                  clip: null !== (Fe = null === Re || void 0 === Re ? void 0 : Re.box) && void 0 !== Fe ? Fe : null,
                  element: Pe,
                  kind: ie,
                  idx: de,
                  scrollContainer: null !== (ge = null === Re || void 0 === Re ? void 0 : Re.container) && void 0 !== ge ? ge : null
                })
              }
            }
            for (const [Ke, ke] of fe) ke.holdsOthers = Me.some((ee => ee.element !== Ke && Ke.contains(ee.element) && !ee.element.closest(IM)));
            const Ue = new Map;
            for (const Ke of ee) Ue.set(Ke.element, Ke);
            return {
              targets: ee,
              byElement: Ue,
              hasCategories: Pe,
              probes: Me,
              scrollers: fe
            }
          })(), this.observer.disconnect();
          for (const ee of document.querySelectorAll(rM)) this.observer.observe(ee, {
            childList: !0,
            subtree: !0,
            attributes: !0,
            attributeFilter: ["class", "disabled", "aria-disabled", "tabindex", "data-inven-idx"]
          })
        }
        return this.set
      }
      scrolled(ee) {
        !this.set || ee instanceof Element && ((ee, Me) => {
          const Pe = ee.scrollers.get(Me);
          if (!Pe || Pe.holdsOthers || Me.scrollLeft !== Pe.left) return !1;
          const Be = Me.scrollTop - Pe.top;
          if (0 === Be) return !0;
          Pe.top = Me.scrollTop;
          for (const fe of Pe.probes) fe.rect.top -= Be;
          for (const fe of Pe.targets) fe.rect.top -= Be, fe.visible = NM(fe.rect, Pe.viewport, Pe.box);
          return !0
        })(this.set, ee) || (this.set = null)
      }
      revalidate() {
        this.set && this.set.probes.some((ee => {
          return Me = ee.rect, Pe = ee.element.getBoundingClientRect(), !(Me.left === Pe.left && Me.top === Pe.top && Me.width === Pe.width && Me.height === Pe.height);
          var Me, Pe
        })) && (this.set = null)
      }
      disconnect() {
        this.observer.disconnect(), this.set = null
      }
    }
    const fP = new class {
        constructor() {
          this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(de.u.map((ee => [ee, (0, me.b)(de.w)]))), this.stickRepeat = new de.c((0, me.b)(de.W)), this.pageUpTimer = (0, me.b)(de.P), this.pageDownTimer = (0, me.b)(de.P), this.stickGate = new re, this.pointer = null, this.activePress = null, this.dropLatch = new yM, this.scroller = new HM, this.scrollStickClick = new xM, this.hover = new TM, this.lastRealPointer = null, this.placeAfterCategory = null, this.hotbarPick = null, this.ring = new Te, this.targets = new BP, this.hasCategories = !1, this.wasShowing = !1, this.state = LM.b, this.isActive = () => (0, se.e)(), this.isShowing = () => "inventory" === Ke.c.getActiveConsumerName() && (0, ie.l)(), this.getState = () => this.state, this.isSteppingSlots = () => this.isShowing() && null === this.pointer, this.onDeactivate = () => {
            this.endInteraction((0, se.d)()), (0, se.e)() || this.forgetSurface()
          }, this.forgetSurface = () => {
            var ee;
            this.reopenSlotIdx = null !== (ee = this.focused ? wM(this.focused).idx : null) && void 0 !== ee ? ee : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, se.q)(), this.panelMemory.clear(), this.targets.disconnect()
          }, this.onFrame = ee => {
            (0, Qe.unstable_batchedUpdates)((() => {
              this.frame(ee)
            }))
          }, this.shouldBlockRealPointer = ee => ee.isTrusted && !(0, Re.u)(ee) && this.isShowing(), this.noteRealPointer = ee => {
            ee instanceof MouseEvent && ee.isTrusted && !(0, Re.u)(ee) && (this.lastRealPointer ??= {
              x: 0,
              y: 0
            }, this.lastRealPointer.x = ee.clientX, this.lastRealPointer.y = ee.clientY)
          }, this.wakePressActs = ee => {
            var Me;
            return ee === (0, Ue.k)("inventoryClose") ? !(null !== (Me = (0, se.d)()) && void 0 !== Me && Me.isHolding()) : !(ee !== (0, Ue.k)("inventory") || !eP()) || ((0, de.z)(ee) ? this.isNavButton(ee) : hM.some((Me => (0, Ue.k)(Me) === ee)))
          }
        }
        frame(ee) {
          var Me, Pe, Be, fe, Ee;
          const Ne = (0, se.d)();
          if (!(0, ie.l)()) return void(this.wasShowing && (this.endInteraction(Ne), this.rehoverRealPointer()));
          this.wasShowing = !0, this.applyFocusRequest(), ee.wokeDevice && this.focusWakePointer(!(null === Ne || void 0 === Ne || !Ne.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, ke.i)().inventoryNavigation || this.pointer || this.engagePointer();
          const Qe = performance.now();
          this.handleNavigation(ee, Qe), this.handlePanels(ee), this.handlePaging(ee, Qe), this.handleScroll(ee), this.handleButtons(ee, Qe, Ne), this.applyFocusRequest(), this.pointer && this.hoverAtPointer();
          const Fe = this.ensureFocus(),
            ge = this.focusContext(Ne);
          this.ring.show(Fe);
          const Ke = "slot" === ge.kind ? ge.idx : null,
            de = null !== (Me = null === (Pe = ge.actionElement) || void 0 === Pe ? void 0 : Pe.querySelector(".DoCraftItem")) && void 0 !== Me ? Me : ge.actionElement;
          this.pointer ? (this.hover.sync(Ne, Ke, de, ((ee, Me) => {
            const Pe = Me ? YM() : 0;
            return {
              clientX: ee.x - Pe,
              clientY: ee.y - Pe
            }
          })(this.pointer, ge.holding), ge.holding), ze.set({
            x: this.pointer.x,
            y: this.pointer.y,
            visible: !0,
            pressed: ee.isHeld((0, Ue.k)("inventoryPrimary"))
          })) : Fe && this.focused && this.hover.sync(Ne, Ke, de, ((ee, Me) => {
            if (!Me) return {
              clientX: ee.left + ee.width - 10,
              clientY: ee.top + ee.height / 2 - 10
            };
            const Pe = YM();
            return {
              clientX: ee.left + ee.width / 2 - Pe,
              clientY: ee.top + ee.height / 2 - Pe
            }
          })(Fe, ge.holding), ge.holding), this.publishState({
            showing: !0,
            kind: ge.kind,
            holding: ge.holding,
            slotHasItem: ge.slotHasItem,
            pressHints: null !== (Be = null === (fe = ge.press) || void 0 === fe ? void 0 : fe.hints) && void 0 !== Be ? Be : null,
            hasCategories: this.hasCategories,
            hasList: !!this.focusTarget && VM(this.focusTarget),
            openButtonCloses: eP(),
            steppingSlots: null === this.pointer,
            quickMoveToHotbar: "slot" === ge.kind && !(null === (Ee = ge.actionElement) || void 0 === Ee || !Ee.closest(".CreativeItemSlots")),
            dropStackHold: this.dropLatch.getHold(),
            hotbarPicking: null !== this.hotbarPick
          })
        }
        focusWakePointer(ee) {
          var Me;
          const Pe = (0, ie.e)();
          if (!Pe) return;
          this.targets.revalidate();
          const Be = this.getTargets().targets;
          this.setFocus(null !== (Me = uM(Pe, Be)) && void 0 !== Me ? Me : ee ? mM(Pe, Be, (ee => {
            let {
              rect: Me
            } = ee;
            const Be = Math.max(Me.left - Pe.x, 0, Pe.x - (Me.left + Me.width)),
              fe = Math.max(Me.top - Pe.y, 0, Pe.y - (Me.top + Me.height));
            return Math.hypot(Be, fe) <= Math.min(Me.width, Me.height) / 2
          })) : null, !1), "cursor" === (0, ke.i)().inventoryNavigation && (this.pointer = {
            x: Pe.x,
            y: Pe.y,
            speedRamp: 0
          })
        }
        rehoverRealPointer() {
          const ee = this.lastRealPointer;
          if (!ee || "keyboardMouse" !== Fe.d.get("activeInputDevice")) return;
          const Me = document.elementFromPoint(ee.x, ee.y);
          Me && (0, He.o)(null, Me, ee)
        }
        endInteraction(ee) {
          this.wasShowing = !1, this.hotbarPick = null, this.releasePress(), this.dropLatch.reset(), this.scroller.reset();
          for (const Me of this.dpadTimers.values()) Me.reset();
          this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(ee), this.ring.hide(), this.releasePointer(), this.publishState(LM.b)
        }
        getTargets() {
          const ee = this.targets.get();
          return this.hasCategories = ee.hasCategories, ee
        }
        currentTarget() {
          var ee;
          return this.focused && null !== (ee = this.getTargets().byElement.get(this.focused)) && void 0 !== ee ? ee : null
        }
        readFocusRect() {
          const ee = this.focused;
          if (null === ee || void 0 === ee || !ee.isConnected || !ee.closest(rM)) return null;
          const Me = ee.getBoundingClientRect();
          return Me.width > 0 && Me.height > 0 ? {
            left: Me.left,
            top: Me.top,
            width: Me.width,
            height: Me.height
          } : null
        }
        ensureFocus() {
          const ee = this.readFocusRect();
          if (ee || this.pointer) return ee;
          const {
            targets: Me,
            byElement: Pe
          } = this.getTargets();
          let Be = null,
            fe = !1;
          if (this.lastRect) Be = mM(QM(this.lastRect), Me);
          else {
            var Ee, Ne;
            const ee = ((ee, Me) => {
                const Pe = document.querySelector(".EntireInventoryWrapper [data-pad-inventory-start]");
                return Pe ? PP(ee.filter((ee => Pe.contains(ee.element))), Me) : null
              })(Me, (0, se.d)()),
              Qe = Me.find((ee => null !== ee.idx && ee.idx === this.reopenSlotIdx)),
              Fe = document.querySelector(pM);
            fe = null !== ee || void 0 !== Qe, Be = null !== (Ee = null !== (Ne = null !== ee && void 0 !== ee ? ee : Qe) && void 0 !== Ne ? Ne : Fe && Pe.get(Fe)) && void 0 !== Ee ? Ee : ZM(Me)
          }
          return this.setFocus(Be, fe), this.lastRect
        }
        setFocus(ee) {
          let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          ee && (this.focused = ee.element, this.focusTarget = ee, this.panelMemory.set(ee.panel, ee.element), Me && ee.scrollContainer && ((ee, Me) => {
            const Pe = ee.getBoundingClientRect(),
              Be = le(Me),
              fe = Me.scrollTop;
            return Pe.top < Be.top ? Me.scrollTop -= Be.top - Pe.top : Pe.bottom > Be.bottom && (Me.scrollTop += Pe.bottom - Be.bottom), Me.scrollTop !== fe
          })(ee.element, ee.scrollContainer) && this.targets.invalidate(), this.lastRect = this.readFocusRect(), this.followFocusJump())
        }
        followFocusJump() {
          if (this.pointer)
            if ("cursor" === (0, ke.i)().inventoryNavigation) {
              if (this.lastRect) {
                const ee = QM(this.lastRect);
                this.pointer = {
                  x: ee.x,
                  y: ee.y,
                  speedRamp: 0
                }
              }
            } else this.releasePointer()
        }
        engagePointer() {
          const ee = this.lastRect ? QM(this.lastRect) : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          };
          this.pointer = {
            x: ee.x,
            y: ee.y,
            speedRamp: 0
          }
        }
        releasePointer() {
          this.pointer = null, ze.hide()
        }
        hoverAtPointer() {
          var ee;
          const Me = uM(this.pointer, this.getTargets().targets);
          this.focusTarget = Me, (null === Me || void 0 === Me ? void 0 : Me.element) !== this.focused && (this.focused = null !== (ee = null === Me || void 0 === Me ? void 0 : Me.element) && void 0 !== ee ? ee : null, Me && (this.panelMemory.set(Me.panel, Me.element), this.lastRect = this.readFocusRect()))
        }
        moveCursor(ee, Me) {
          const Pe = this.focusTarget,
            Be = Pe && (0, ke.i)().cursorMagnetism ? QM(OM(Pe)) : null;
          this.pointer = Ie(this.pointer, {
            stick: ee.leftStick,
            moveDeadzone: (0, ke.i)().moveDeadzone,
            dpad: Me,
            dtMs: ee.dtMs,
            cursorSpeedPercent: (0, ke.i)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: {
              overInteractive: !1,
              magnetTarget: Be
            }
          })
        }
        move(ee) {
          this.targets.revalidate();
          const Me = this.currentTarget();
          Me && this.setFocus(dM(Me, this.getTargets().targets, ee))
        }
        step(ee) {
          const Me = this.pointer;
          if (Me && (this.releasePointer(), !this.focused)) return this.targets.revalidate(), void this.setFocus(((ee, Me, Pe) => {
            var Be;
            const fe = {
              key: "",
              rect: {
                left: ee.x,
                top: ee.y,
                width: 0,
                height: 0
              },
              panel: "",
              scrollGroup: null,
              visible: !0,
              clip: null
            };
            return null !== (Be = dM(fe, Me, Pe)) && void 0 !== Be ? Be : mM(ee, Me)
          })(Me, this.getTargets().targets, ee));
          this.move(ee)
        }
        isNavButton(ee) {
          return !sM.some((Me => (0, Ue.k)(Me) === ee)) && !(ee === (0, Ue.k)("inventory") && eP())
        }
        handleNavigation(ee, Me) {
          const Pe = (0, ke.i)().inventoryNavigation,
            Be = {
              x: 0,
              y: 0
            };
          let fe = null;
          for (const Fe of de.u) {
            const Ee = this.isNavButton(Fe) && ee.isHeld(Fe);
            Ee && (Be.x += cM[Fe].x, Be.y += cM[Fe].y), this.dpadTimers.get(Fe).update(Ee, Me) && "cursor" !== Pe && (fe ??= Fe)
          }
          const Ee = this.stickGate.update(ee.leftStick, (0, ke.i)().moveDeadzone);
          if (fe && (this.step(fe), this.stickGate.lock()), "slot" !== Pe) {
            const Me = ((ee, Me, Pe, Be) => "hybrid" !== ee ? "cursor" === ee : !Be && (Me || Pe))(Pe, null !== this.pointer, Ee, null !== fe);
            return Me && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(ee, "cursor" === Pe ? Be : {
              x: 0,
              y: 0
            }))
          }
          const Ne = (0, de.h)(ee.leftStick, (0, ke.i)().moveDeadzone),
            Qe = this.stickRepeat.update(Ee ? (0, de.X)(Ne) : null, Me);
          Qe && this.move(Qe)
        }
        applyCategoryPlace() {
          const ee = this.placeAfterCategory;
          if (!ee) return;
          this.placeAfterCategory = null, this.targets.invalidate();
          const Me = mM(QM(ee.rect), this.getTargets().targets, (Me => Me.scrollGroup === ee.scrollGroup));
          this.setFocus(Me, !1)
        }
        applyFocusRequest() {
          const ee = (0, se.q)();
          ee && (this.targets.invalidate(), this.setFocus((0, se.c)(this.getTargets().targets, ee)))
        }
        handlePanels(ee) {
          var Me, Pe, Be;
          const fe = ee.wasPressed((0, Ue.k)("inventoryPanelPrevious")),
            Ee = ee.wasPressed((0, Ue.k)("inventoryPanelNext"));
          if (!fe && !Ee) return;
          const {
            targets: Ne
          } = this.getTargets(), Qe = (Fe = ((ee, Me) => {
            const Pe = [];
            for (const fe of ee) fe.visible && !Pe.includes(fe.panel) && Pe.push(fe.panel);
            const Be = ee => {
              const Be = Me.indexOf(ee);
              return -1 === Be ? Me.length + Pe.indexOf(ee) : Be
            };
            return Pe.sort(((ee, Me) => Be(ee) - Be(Me)))
          })(Ne, vM), ge = null !== (Me = null === (Pe = this.focusTarget) || void 0 === Pe ? void 0 : Pe.panel) && void 0 !== Me ? Me : null, Ke = Ee ? 1 : -1, 0 === Fe.length ? null : Fe[FM(null === ge ? -1 : Fe.indexOf(ge), Fe.length, Ke)]);
          var Fe, ge, Ke;
          if (null === Qe) return;
          const ke = this.panelMemory.get(Qe),
            ie = Ne.filter((ee => ee.panel === Qe)),
            de = null !== (Be = ie.find((ee => ee.element === ke && ee.visible))) && void 0 !== Be ? Be : PP(ie, (0, se.d)());
          this.setFocus(de)
        }
        handlePaging(ee, Me) {
          const Pe = (0, Ue.k)("menuPageUp"),
            Be = (0, Ue.k)("menuPageDown"),
            fe = this.pageUpTimer.update(ee.isHeld(Pe), Me),
            Ee = this.pageDownTimer.update(ee.isHeld(Be), Me);
          if (!fe && !Ee) return;
          const Ne = Ee ? 1 : -1;
          if (!ee.wasPressed(Ee ? Be : Pe) && this.hasCategories) return;
          if ((ee => {
              const Me = Array.from(document.querySelectorAll(".EntireInventoryWrapper .CreativeCategoryTab"));
              if (0 === Me.length) return !1;
              const Pe = Me.findIndex((ee => ee.classList.contains("Selected"))),
                Be = Me[FM(Pe, Me.length, ee)];
              return (0, He.k)(Be, (0, He.y)(Be)), !0
            })(Ne)) {
            var Qe, Fe;
            this.targets.invalidate();
            const ee = null !== (Qe = null === (Fe = this.focusTarget) || void 0 === Fe ? void 0 : Fe.scrollGroup) && void 0 !== Qe ? Qe : null,
              Me = this.readFocusRect();
            return void(this.placeAfterCategory = null !== ee && Me && !this.pointer ? {
              rect: Me,
              scrollGroup: ee
            } : null)
          }
          const {
            targets: ge
          } = this.getTargets(), Ke = this.currentTarget(), ke = Ke && VM(Ke) ? Ke : ge.find((ee => VM(ee) && ee.visible));
          if (!ke) return;
          const ie = ((ee, Me, Pe, Be) => {
            if (null === ee.scrollGroup) return null;
            const fe = QM(ee.rect),
              Ee = fe.x,
              Ne = fe.y + ("Down" === Pe ? Be : -Be);
            let Qe = null,
              Fe = 1 / 0;
            for (const ge of Me) {
              if (ge.scrollGroup !== ee.scrollGroup || ge.key === ee.key) continue;
              const Me = QM(ge.rect);
              if ("Down" === Pe ? Me.y <= fe.y : Me.y >= fe.y) continue;
              const Be = Math.hypot(Me.x - Ee, Me.y - Ne);
              Be < Fe && (Qe = ge, Fe = Be)
            }
            return Qe
          })(ke, ge, Ne > 0 ? "Down" : "Up", ke.scrollContainer.clientHeight);
          this.setFocus(null !== ie && void 0 !== ie ? ie : ke)
        }
        handleScroll(ee) {
          var Me, Pe, Be, fe, Ee, Ne;
          if (!this.scroller.isScrolling(ee.rightStick)) return void this.scroller.reset();
          const {
            targets: Qe
          } = this.getTargets(), Fe = this.pointer, ge = !Fe && this.focusTarget && VM(this.focusTarget) ? this.focusTarget.scrollContainer : null, Ue = Fe && (null === (Me = Qe.find((ee => ee.clip && RM(ee.clip, Fe)))) || void 0 === Me ? void 0 : Me.scrollContainer), Ke = null !== (Pe = null !== (Be = null !== (fe = this.scroller.current()) && void 0 !== fe ? fe : Ue) && void 0 !== Be ? Be : ge) && void 0 !== Pe ? Pe : null === (Ee = Qe.find(VM)) || void 0 === Ee ? void 0 : Ee.scrollContainer;
          if (!Ke || !this.scroller.step(Ke, ee.rightStick, ee.dtMs)) return;
          this.targets.scrolled(Ke);
          const ke = Fe || (null === (Ne = this.focusTarget) || void 0 === Ne ? void 0 : Ne.scrollContainer) !== Ke ? null : this.readFocusRect();
          if (!ke) return;
          const ie = le(Ke),
            de = QM(ke);
          if (de.y < ie.top || de.y > ie.bottom) {
            const ee = this.focusTarget.scrollGroup,
              Me = mM(de, this.getTargets().targets, (Me => Me.scrollGroup === ee));
            this.setFocus(Me, !1)
          }
        }
        focusContext(ee) {
          const {
            kind: Me,
            idx: Pe
          } = this.focused ? wM(this.focused) : {
            kind: null,
            idx: null
          }, Be = this.focused ? aM(this.focused) : null, fe = Be ? (0, qM.b)(Be) : null;
          return {
            kind: Me,
            idx: Pe,
            actionElement: Be,
            press: fe,
            hasPress: null !== fe,
            hasBack: !(null === fe || void 0 === fe || !fe.back),
            holding: ee.isHolding(),
            slotHasItem: null !== Pe && ee.hasItemAt(Pe)
          }
        }
        handleButtons(ee, Me, Pe) {
          var Be, fe;
          if (!this.activePress || ee.isHeld(this.activePress.button) && (Be = this.activePress.target, fe = this.focused, null !== Be.recipe ? oM(fe).recipe === Be.recipe : fe === Be.element) || this.releasePress(), this.scrollStickClick.update(ee.rightStick, Me), !this.handleHotbarPick(ee, Pe)) {
            for (const [Be, fe] of jM) {
              const Ee = (0, Ue.k)(fe);
              if (!ee.wasPressed(Ee) || "openButton" === Be && !eP()) continue;
              if ("RS" === Ee && !this.scrollStickClick.allowsClick(Me)) continue;
              const Ne = this.focusContext(Pe),
                Qe = ce(Be, Ne);
              Qe && this.runIntent(Qe, Ne, Ee, Pe)
            }
            this.handleDrop(ee, Me, Pe)
          }
        }
        handleHotbarPick(ee, Me) {
          const Pe = this.hotbarPick;
          if (!Pe) return !1;
          const Be = ee.wasPressed((0, Ue.k)("inventoryPrimary")) || ee.wasPressed((0, Ue.k)("inventoryHotbarSwap"));
          if (!Be && !ee.wasPressed((0, Ue.k)("inventoryClose")) && !Me.isHolding()) return !(ee.wasPressed((0, Ue.k)("inventory")) && eP());
          const fe = this.focusTarget;
          Be && "hotbar" === (null === fe || void 0 === fe ? void 0 : fe.panel) && null !== fe.idx && fe.idx !== Pe.idx && (Me.swapWithHotbar(fe.idx, Pe.idx), this.afterAction()), this.hotbarPick = null;
          const Ee = Pe.element.isConnected ? this.getTargets().byElement.get(Pe.element) : void 0;
          return Ee && this.setFocus(Ee), !0
        }
        startHotbarPick(ee) {
          var Me;
          const {
            targets: Pe,
            byElement: Be
          } = this.getTargets(), fe = document.querySelector(pM), Ee = null !== (Me = fe && Be.get(fe)) && void 0 !== Me ? Me : Pe.find((ee => "hotbar" === ee.panel));
          Ee && this.focused && (this.hotbarPick = {
            idx: ee,
            element: this.focused
          }, this.setFocus(Ee))
        }
        focusKey() {
          return this.focused ? PM(this.focused) : null
        }
        handleDrop(ee, Me, Pe) {
          const Be = (0, Ue.k)("inventoryDrop");
          if (ee.wasPressed(Be)) {
            const ee = (fe = this.focusContext(Pe)).holding ? {
              kind: "Gg"
            } : "slot" === fe.kind && fe.slotHasItem && null !== fe.idx ? {
              kind: "slot",
              idx: fe.idx
            } : null;
            return void(ee && (this.dropFrom(ee, !1, Pe), this.dropLatch.press(ee, this.focusKey(), Me, Oe.d[(0, ke.i)().tapHoldTime].dropStackMs), this.afterAction()))
          }
          var fe;
          const Ee = this.dropLatch.update(ee.isHeld(Be), this.focusKey(), Me);
          Ee && ((ee, Me, Pe) => "Gg" === ee.kind ? Me : !Me && Pe(ee.idx))(Ee, Pe.isHolding(), Pe.hasItemAt) && (this.dropFrom(Ee, !0, Pe), this.afterAction())
        }
        dropFrom(ee, Me, Pe) {
          "Gg" === ee.kind ? Pe.dropHeld(Me, this.slotPoint()) : Pe.dropSlot(ee.idx, Me)
        }
        slotPoint() {
          return this.pointer ? {
            clientX: this.pointer.x,
            clientY: this.pointer.y
          } : this.lastRect ? (ee => {
            const Me = QM(ee);
            return {
              clientX: Me.x,
              clientY: Me.y
            }
          })(this.lastRect) : {
            clientX: 0,
            clientY: 0
          }
        }
        runIntent(ee, Me, Pe, Be) {
          const fe = Me.idx,
            Ee = Me.actionElement;
          switch (Ee && MP.has(ee) && (0, Re.z)(Ee), ee) {
            case "slotPrimary":
              Be.primary(fe, this.slotPoint());
              break;
            case "slotSecondary":
              Be.secondary(fe, this.slotPoint());
              break;
            case "slotQuickMove":
              Be.quickMove(fe, this.slotPoint());
              break;
            case "hotbarPick":
              this.startHotbarPick(fe);
              break;
            case "pressPrimary":
            case "pressSecondary":
              this.startPress(Me.press, "pressPrimary" === ee ? "primary" : "secondary", Pe);
              break;
            case "click":
              (0, He.k)(Ee, (0, He.y)(Ee));
              break;
            case "openKeyboard":
              (0, He.M)(Ee) && (0, He.I)(Ee);
              break;
            case "pressBack":
              Me.press.back();
              break;
            case "cancel":
              Be.cancel();
              break;
            case "close":
              return this.releasePress(), void Be.close()
          }
          this.afterAction()
        }
        startPress(ee, Me, Pe) {
          this.releasePress(), ee.press(Me) && (this.activePress = {
            handlers: ee,
            button: Pe,
            target: oM(this.focused)
          })
        }
        releasePress() {
          var ee, Me, Pe;
          null === (ee = this.activePress) || void 0 === ee || null === (Me = (Pe = ee.handlers).release) || void 0 === Me || Me.call(Pe), this.activePress = null
        }
        afterAction() {
          this.targets.invalidate(), this.hover.invalidate()
        }
        publishState(ee) {
          ((ee, Me) => {
            var Pe, Be, fe, Ee, Ne, Qe;
            return ee.showing === Me.showing && ee.kind === Me.kind && ee.holding === Me.holding && ee.slotHasItem === Me.slotHasItem && (null === (Pe = ee.pressHints) || void 0 === Pe ? void 0 : Pe.primary) === (null === (Be = Me.pressHints) || void 0 === Be ? void 0 : Be.primary) && (null === (fe = ee.pressHints) || void 0 === fe ? void 0 : fe.secondary) === (null === (Ee = Me.pressHints) || void 0 === Ee ? void 0 : Ee.secondary) && (null === (Ne = ee.pressHints) || void 0 === Ne ? void 0 : Ne.back) === (null === (Qe = Me.pressHints) || void 0 === Qe ? void 0 : Qe.back) && ee.hasCategories === Me.hasCategories && ee.hasList === Me.hasList && ee.openButtonCloses === Me.openButtonCloses && ee.steppingSlots === Me.steppingSlots && ee.hotbarPicking === Me.hotbarPicking && ee.quickMoveToHotbar === Me.quickMoveToHotbar && ee.dropStackHold === Me.dropStackHold
          })(ee, this.state) || (this.state = ee, ge.i.cU(LM.d, ee))
        }
      },
      EP = ["pointermove", "pointerover", "pointerout", "mouseover", "mouseout"];
    var NP = Pe(10139),
      QP = Pe(340),
      FP = Pe(1901),
      gP = Pe(9626);
    const UP = "[data-pad-secondary]",
      KP = ee => ee instanceof HTMLElement && (0, he.s)(ee) && !(0, he.x)(ee),
      kP = ee => {
        const Me = ee.querySelector(UP);
        if (Me && KP(Me)) return Me;
        for (const fe of null !== (Pe = null === (Be = ee.parentElement) || void 0 === Be ? void 0 : Be.children) && void 0 !== Pe ? Pe : []) {
          var Pe, Be;
          if (fe !== ee && fe.matches(UP) && KP(fe)) return fe
        }
        return null
      },
      iP = (ee, Me, Pe, Be) => Math.max(0, Math.max(ee, Pe) - Math.min(Me, Be)),
      dP = (ee, Me, Pe, Be) => Math.max(0, Math.min(Me, Be) - Math.max(ee, Pe)),
      mP = (ee, Me, Pe) => {
        const Be = (ee.left + ee.right) / 2,
          fe = (ee.top + ee.bottom) / 2,
          Ee = (Me.left + Me.right) / 2,
          Ne = (Me.top + Me.bottom) / 2;
        if ("Left" === Pe || "Right" === Pe) {
          const Qe = "Right" === Pe ? 1 : -1;
          return {
            forwardGap: "Right" === Pe ? Me.left - ee.right : ee.left - Me.right,
            centreForward: (Ee - Be) * Qe,
            sidewaysGap: iP(ee.top, ee.bottom, Me.top, Me.bottom),
            sidewaysOverlap: dP(ee.top, ee.bottom, Me.top, Me.bottom),
            centreSideways: Math.abs(Ne - fe),
            startSideways: Math.abs(Me.top - ee.top),
            fromSidewaysSize: ee.bottom - ee.top,
            toSidewaysSize: Me.bottom - Me.top,
            toLength: Me.right - Me.left
          }
        }
        const Qe = "Down" === Pe ? 1 : -1;
        return {
          forwardGap: "Down" === Pe ? Me.top - ee.bottom : ee.top - Me.bottom,
          centreForward: (Ne - fe) * Qe,
          sidewaysGap: iP(ee.left, ee.right, Me.left, Me.right),
          sidewaysOverlap: dP(ee.left, ee.right, Me.left, Me.right),
          centreSideways: Math.abs(Ee - Be),
          startSideways: Math.abs(Me.left - ee.left),
          fromSidewaysSize: ee.right - ee.left,
          toSidewaysSize: Me.right - Me.left,
          toLength: Me.bottom - Me.top
        }
      },
      OP = ee => ee.centreForward > .5 && ee.forwardGap >= -ee.toLength / 2,
      RP = ee => {
        const Me = ee.sidewaysOverlap > 0 ? 0 : 2 * ee.fromSidewaysSize,
          Pe = ee.fromSidewaysSize > 1.5 * ee.toSidewaysSize ? ee.startSideways : ee.centreSideways;
        return Math.max(0, ee.forwardGap) + 3 * ee.sidewaysGap + Me + .1 * Pe
      },
      uP = (ee, Me) => dP(ee.top, ee.bottom, Me.top, Me.bottom) > 0 || Me.bottom - Me.top > Me.right - Me.left,
      ZP = (ee, Me, Pe, Be, fe, Ee) => {
        const Ne = fe ? rP(ee, Me, Pe, fe) : new Set,
          Qe = DP(ee, Me, Pe, Ne);
        return Qe < 0 && Ne.size > 0 && Ee ? SP(ee, Me, Pe, Ee) : Be && Qe >= 0 ? IP(ee, Me, Pe, Be, Qe, Ne) : Qe
      },
      SP = (ee, Me, Pe, Be) => {
        const fe = new Set,
          Ee = DP(ee, Me, "Up", fe) >= 0,
          Ne = DP(ee, Me, "Down", fe) >= 0,
          Qe = new Set;
        return Me.forEach(((Me, Pe) => {
          const fe = Me.top + Me.bottom < ee.top + ee.bottom;
          Be[Pe] && !(fe ? Ee : Ne) || Qe.add(Pe)
        })), DP(ee, Me, Pe, Qe)
      },
      rP = (ee, Me, Pe, Be) => {
        const fe = new Set;
        return "Left" !== Pe && "Right" !== Pe || Me.forEach(((Me, Pe) => {
          Be[Pe] && dP(ee.top, ee.bottom, Me.top, Me.bottom) <= 0 && fe.add(Pe)
        })), fe
      },
      IP = (ee, Me, Pe, Be, fe, Ee) => {
        const Ne = mP(ee, Me[fe], Pe).forwardGap;
        let Qe = fe,
          Fe = Be[fe],
          ge = 1 / 0;
        return Me.forEach(((Me, Ue) => {
          const Ke = Be[Ue];
          if (Ee.has(Ue) || Ke < Fe || Ke === Fe && Qe === fe) return;
          const ke = mP(ee, Me, Pe);
          if (!OP(ke) || ke.forwardGap < 0 || ke.forwardGap >= Ne) return;
          const ie = RP(ke);
          (Ke > Fe || ie < ge) && (Qe = Ue, Fe = Ke, ge = ie)
        })), Qe
      },
      DP = (ee, Me, Pe, Be) => {
        let fe = -1,
          Ee = 1 / 0;
        if (Me.forEach(((Me, Ne) => {
            const Qe = ((ee, Me, Pe) => {
              const Be = mP(ee, Me, Pe);
              if (!OP(Be)) return null;
              const fe = Math.max(0, Be.forwardGap);
              return Be.sidewaysOverlap <= 0 && Be.sidewaysGap > 2 * (fe + 1) ? null : RP(Be)
            })(ee, Me, Pe);
            null !== Qe && Qe < Ee && !Be.has(Ne) && (Ee = Qe, fe = Ne)
          })), fe < 0) return -1;
        const Ne = Me[fe],
          Qe = mP(ee, Ne, Pe).forwardGap;
        let Fe = Qe,
          ge = fe;
        return Me.forEach(((Me, Ee) => {
          if (Ee === fe || Be.has(Ee) || !((ee, Me, Pe) => {
              const Be = "Left" === Pe || "Right" === Pe,
                fe = Be ? dP(ee.top, ee.bottom, Me.top, Me.bottom) : dP(ee.left, ee.right, Me.left, Me.right),
                Ee = Be ? Math.min(ee.bottom - ee.top, Me.bottom - Me.top) : Math.min(ee.right - ee.left, Me.right - Me.left);
              return fe > 0 && fe >= Ee / 2
            })(Me, Ne, Pe)) return;
          const Ue = mP(ee, Me, Pe);
          OP(Ue) && Ue.forwardGap + Ue.toLength <= Qe + 1 && Ue.forwardGap < Fe && (Fe = Ue.forwardGap, ge = Ee)
        })), ge
      },
      bP = (ee, Me) => {
        let Pe = -1,
          Be = 1 / 0;
        return Me.forEach(((Me, fe) => {
          const Ee = Math.max(Me.left - ee.x, 0, ee.x - Me.right),
            Ne = Math.max(Me.top - ee.y, 0, ee.y - Me.bottom),
            Qe = Math.hypot(Ee, Ne);
          Qe < Be && (Be = Qe, Pe = fe)
        })), Pe
      },
      vP = (ee, Me) => {
        const Pe = Math.min(ee.bottom - ee.top, Me.bottom - Me.top) / 2;
        return Math.abs(ee.top - Me.top) > Pe ? ee.top - Me.top : ee.left - Me.left
      },
      nP = ee => {
        let Me = -1;
        for (let Pe = 0; Pe < ee.length; Pe++)(Me < 0 || vP(ee[Pe], ee[Me]) < 0) && (Me = Pe);
        return Me
      };
    var AP = Pe(1955),
      aP = Pe(10146),
      oP = Pe(10150);
    const wP = ee => {
        if ("death" !== ee || "inGame" !== Fe.d.get("gameState") || "off" === (0, ke.i)().quickChat || null === (0, AP.d)()) return !1;
        const Me = (0, Ue.k)("chat");
        return Me !== (0, Ue.k)("menuConfirm") && Me !== (0, Ue.k)("menuBack")
      },
      JP = new aP.c;
    var XP = Pe(5178),
      lP = Pe(10155),
      GP = Pe(10157);
    const VP = ee => {
        let Me = null;
        for (const Pe of ee.querySelectorAll("[data-pad-tabs]"))(0, he.s)(Pe) && (!Me || Number(Pe.dataset.padTabs) < Number(Me.dataset.padTabs)) && (Me = Pe);
        return Me
      },
      yP = (ee, Me, Pe, Be) => {
        ee.focusWhenFound((() => {
          const fe = ee.pickInitial(Me);
          if (fe && !Pe.has(fe) && (null === Be || void 0 === Be || !Be.contains(fe))) return fe;
          const Ee = ((ee, Me) => {
              const Pe = Me => ee.getEnabledCandidates(Me).filter((ee => !ee.closest("[data-pad-tabs]")));
              for (const Be of (0, he.i)(Me)) {
                const ee = Pe(Be);
                if (ee.length > 0) return ee
              }
              return Pe(Me)
            })(ee, Me).filter((ee => !Pe.has(ee))),
            Ne = nP(Ee.map((ee => ee.getBoundingClientRect())));
          return Ne >= 0 ? Ee[Ne] : null
        }), 3e3)
      },
      LP = (ee, Me, Pe, Be) => {
        var fe;
        const Ee = ((ee, Me) => {
          if (0 === ee.length) return null;
          const Pe = ee.findIndex((ee => "true" === ee.dataset.padSelected));
          return Pe < 0 ? Me > 0 ? ee[0] : ee[ee.length - 1] : ee[(Pe + Me + ee.length) % ee.length]
        })([...Pe.querySelectorAll("[data-pad-tab]")].filter((ee => (0, he.s)(ee) && !(0, he.x)(ee))), Be);
        if (!Ee) return;
        const Ne = null !== (fe = null === ee || void 0 === ee ? void 0 : ee.getFocused()) && void 0 !== fe ? fe : null,
          Qe = !(null === Ne || void 0 === Ne || !Ne.isConnected) && Pe.contains(Ne),
          Fe = ee && !Qe ? new Set(ee.getEnabledCandidates(Me)) : null;
        (0, He.b)(Ee), ee && (Fe ? yP(ee, Me, Fe, Pe) : ee.setFocus(Ee, {
          byUser: !0
        }))
      },
      CP = ee => {
        var Me;
        const Pe = le(null !== (Me = Ae(ee, "x")) && void 0 !== Me ? Me : ee),
          Be = (0, he.e)(ee).filter((ee => !(0, he.x)(ee))),
          fe = Be.filter((ee => Ge(ee.getBoundingClientRect(), Pe)));
        return (fe.length > 0 ? fe : Be).sort(((ee, Me) => vP(ee.getBoundingClientRect(), Me.getBoundingClientRect())))
      },
      WP = (ee, Me, Pe) => {
        const Be = [...Me.querySelectorAll("[data-pad-row]")].filter(he.s),
          fe = ee.getFocused(),
          Ee = fe ? Be.findIndex((ee => ee.contains(fe))) : -1;
        let Ne = 0,
          Qe = Pe > 0 ? 0 : Be.length - 1;
        if (Ee >= 0 && fe) Ne = Math.max(0, CP(Be[Ee]).indexOf(fe)), Qe = Ee + Pe;
        else if (fe) {
          const ee = fe.getBoundingClientRect(),
            Me = Be.map((Me => {
              const Be = Me.getBoundingClientRect();
              return Pe > 0 ? Be.top >= ee.top : Be.bottom <= ee.bottom
            }));
          Qe = Pe > 0 ? Me.indexOf(!0) : Me.lastIndexOf(!0)
        }
        for (let Fe = Qe; Fe >= 0 && Fe < Be.length; Fe += Pe) {
          const Me = CP(Be[Fe]);
          if (Me.length > 0) return void ee.setFocus(Me[Math.min(Ne, Me.length - 1)], {
            byUser: !0
          })
        }
      },
      YP = (ee, Me, Pe) => {
        var Be, fe;
        const Ee = null !== (Be = null === ee || void 0 === ee ? void 0 : ee.getFocused()) && void 0 !== Be ? Be : null,
          Ne = null !== Ee && void 0 !== Ee && Ee.closest("[data-pad-row]") ? "x" : "y",
          Qe = null !== (fe = Ee ? Ae(Ee, Ne, Me) : null) && void 0 !== fe ? fe : oe(Me, Ne);
        if (!Qe) return;
        const Fe = Ee ? (0, He.y)(Ee) : null;
        if (Xe(Qe, Ne, Pe * ("y" === Ne ? Qe.clientHeight : Qe.clientWidth) * .85), !ee || !Fe) return;
        const ge = le(Qe),
          Ue = ee.getEnabledCandidates(Me).filter((ee => Qe.contains(ee) && Ge(ee.getBoundingClientRect(), ge))),
          Ke = bP(Fe, Ue.map((ee => ee.getBoundingClientRect())));
        Ke >= 0 && ee.setFocus(Ue[Ke], {
          scroll: !1,
          byUser: !0
        })
      };
    let TP = null;
    const xP = (ee, Me) => {
        var Pe, Be;
        const fe = Me.querySelector("[data-pad-friends-column]"),
          Ee = ee.getFocused();
        if (!fe || !Ee || !fe.contains(Ee)) return !1;
        const Ne = ee.getEnabledCandidates(Me).filter((ee => !fe.contains(ee))),
          Qe = bP((0, He.y)(Ee), Ne.map((ee => ee.getBoundingClientRect()))),
          Fe = null === (Pe = TP) || void 0 === Pe ? void 0 : Pe.deref();
        return ee.setFocus(null !== Fe && void 0 !== Fe && Fe.isConnected ? Fe : null !== (Be = Ne[Qe]) && void 0 !== Be ? Be : null, {
          byUser: !0
        }), !0
      },
      HP = ee => {
        const Me = (0, Ue.k)(ee);
        return (0, de.z)(Me) || gP.u.some((ee => (0, Ue.k)(ee) === Me)) ? null : Me
      },
      qP = (ee, Me) => {
        const Pe = HP(Me);
        return null !== Pe && ee.wasPressed(Pe)
      },
      zP = function(ee, Me, Pe) {
        let Be = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const fe = (ee => {
            var Me, Pe;
            return null !== (Me = null === (Pe = VP(ee)) || void 0 === Pe ? void 0 : Pe.querySelector("[data-pad-tab][data-pad-selected='true']")) && void 0 !== Me ? Me : null
          })(Me),
          Ee = ee && fe ? new Set(ee.getEnabledCandidates(Me)) : null;
        (0, NP.b)(), Pe === QP.r.SETTINGS && (0, FP.m)(Fe.d.get("openEverythingMenuName")) ? Fe.d.set({
          openEverythingMenuName: Pe
        }) : (0, FP.I)((0, GP.b)("padMenuShortcut"), Pe, Be), ee && Ee && fe && yP(ee, Me, Ee, fe.closest("[data-pad-tabs]"))
      },
      pP = ee => null !== ee.closest(".Dropdown-root") || null !== ee.querySelector(".Dropdown-root.is-open"),
      cP = ee => null !== (0, lP.d)() && "popup" !== ee.layer.kind && !VP(ee.root) && !pP(ee.root),
      jP = (0, me.b)(de.P),
      sP = (0, me.b)(de.P),
      hP = (ee, Me, Pe) => {
        if (((ee, Me) => {
            const Pe = (0, Ue.k)("chat");
            return wP(Me) && ee.isHeld(Pe) ? "hold" === JP.update(ee.wasPressed(Pe), ee.isHeld(Pe), performance.now(), Oe.d[(0, ke.i)().tapHoldTime].wheelMs) && (Ke.c.consumeButton(Pe), ge.i.cU(oP.n), !0) : (JP.release(), !1)
          })(Me, Pe.layer.kind)) return !0;
        const Be = Pe.root;
        for (const [Ne, Qe] of [
            ["menuTabPrevious", -1],
            ["menuTabNext", 1]
          ])
          if (Me.wasPressed((0, Ue.k)(Ne))) {
            const Me = pP(Be) ? null : VP(Be);
            if (Me) LP(ee, Be, Me, Qe);
            else if (cP(Pe)) {
              var fe;
              const Me = ee ? new Set(ee.getEnabledCandidates(Be)) : null;
              null !== (fe = (0, lP.d)()) && void 0 !== fe && fe(Qe) && ee && Me && yP(ee, Be, Me, null)
            } else ee && WP(ee, Be, Qe);
            return !0
          } for (const [Ne, Qe, Fe] of [
            ["menuPageUp", -1, jP],
            ["menuPageDown", 1, sP]
          ]) {
          const Pe = (0, Ue.k)(Ne);
          if (Me.wasPressed(Pe) && Fe.reset(), Fe.update(Me.isHeld(Pe), performance.now())) return YP(ee, Be, Qe), !0
        }
        const Ee = "popup" === Pe.layer.kind;
        return qP(Me, "pause") ? (Ee || (0, FP.v)() && "menu" !== Pe.layer.kind || zP(ee, Be, (0, FP.v)() ? QP.r.SETTINGS : (0, XP.d)()), !0) : !!qP(Me, "leaderboard") && ("home" === Pe.layer.kind ? (ee => {
          const Me = [...ee.querySelectorAll("[data-pad-notifications]")].find(he.s);
          Me && (0, He.b)(Me)
        })(Be) : Ee || zP(ee, Be, QP.r.LOBBY_LEADERBOARD, "inGame" === Fe.d.get("gameState")), !0)
      },
      tP = (ee, Me, Pe) => {
        if (hP(ee, Me, Pe)) return !0;
        const Be = "home" === Pe.layer.kind;
        if (Me.wasPressed((0, Ue.k)("menuSecondary"))) {
          const Me = ee.getFocused(),
            fe = Me ? kP(Me) : null;
          if (fe) return (0, He.b)(fe), !0;
          if (Be) {
            const Me = Pe.root.querySelector("[data-pad-search] input");
            return Me && (0, he.v)(Me, Pe.root) ? (ee.setFocus(Me, {
              byUser: !0
            }), (0, He.b)(Me)) : Fe.d.set({
              searchOpen: !0
            }), !0
          }
        }
        return !(!Be || !qP(Me, "inventory")) && (((ee, Me) => {
          var Pe, Be;
          const fe = Me.querySelector("[data-pad-friends-column]");
          if (!fe || !(0, he.s)(fe)) return void(0, FP.I)((0, GP.b)("padMenuShortcut"), QP.r.SOCIAL);
          if (xP(ee, Me)) return;
          const Ee = null !== (Pe = null === (Be = fe.querySelector("[data-pad-friends-start]")) || void 0 === Be ? void 0 : Be.getBoundingClientRect().top) && void 0 !== Pe ? Pe : -1 / 0,
            Ne = ee.getEnabledCandidates(fe),
            Qe = Ne.filter((ee => ee.getBoundingClientRect().top >= Ee)),
            Fe = Qe.length > 0 ? Qe : Ne,
            ge = nP(Fe.map((ee => ee.getBoundingClientRect())));
          ee.setFocus(ge >= 0 ? Fe[ge] : null, {
            byUser: !0
          })
        })(ee, Pe.root), !0)
      },
      eB = ee => {
        var Me, Pe, Be;
        const fe = (0, He.B)(ee);
        if (null !== fe) return fe;
        const Ee = (null !== (Me = null !== (Pe = null !== (Be = ee.getAttribute("aria-label")) && void 0 !== Be ? Be : ee.getAttribute("title")) && void 0 !== Pe ? Pe : ee.textContent) && void 0 !== Me ? Me : "").replace(/\s+/g, " ").trim();
        return Ee ? `${ee.tagName}:${Ee.slice(0,100)}` : null
      };
    class MB {
      constructor() {
        this.remembered = new Map, this.history = []
      }
      enter(ee) {
        const Me = this.history.indexOf(ee);
        if (Me >= 0) {
          for (const ee of this.history.splice(Me + 1)) this.remembered.delete(ee);
          return !0
        }
        return this.remembered.delete(ee), this.history.push(ee), this.history.length > 32 && this.forget(this.history[0]), !1
      }
      forget(ee) {
        this.remembered.delete(ee);
        const Me = this.history.indexOf(ee);
        Me >= 0 && this.history.splice(Me, 1)
      }
      remember(ee, Me, Pe, Be) {
        const fe = eB(Me),
          Ee = (0, He.B)(Me),
          Ne = null !== Ee && ((ee, Me) => {
            let Pe = 0;
            for (const Be of ee.querySelectorAll("[data-pad-key], [href]"))
              if ((Be.getAttribute("data-pad-key") === Me || Be.getAttribute("href") === Me) && (Pe++, Pe > 1)) return !0;
            return !1
          })(Pe, Ee) ? Math.max(0, this.twins(Be(), Ee).indexOf(Me)) : 0;
        this.remembered.set(ee, {
          element: new WeakRef(Me),
          identity: fe,
          ordinal: Ne
        })
      }
      has(ee) {
        return this.remembered.has(ee)
      }
      recall(ee, Me) {
        var Pe, Be;
        const fe = this.remembered.get(ee);
        if (!fe) return null;
        const Ee = fe.element.deref();
        if (Ee && Me.includes(Ee)) return Ee;
        if (null === fe.identity) return null;
        const Ne = this.twins(Me, fe.identity);
        return null !== (Pe = null !== (Be = Ne[fe.ordinal]) && void 0 !== Be ? Be : Ne[0]) && void 0 !== Pe ? Pe : null
      }
      twins(ee, Me) {
        return ee.filter((ee => eB(ee) === Me))
      }
    }
    var PB = Pe(1442);
    const BB = ee => {
        const Me = [];
        let Pe = ee;
        for (; Pe && Pe !== document.body;) {
          const ee = getComputedStyle(Pe).zIndex;
          "auto" !== ee && Me.push(Number(ee) || 0), Pe = Pe.parentElement
        }
        return Me.reverse()
      },
      fB = (ee, Me) => {
        const Pe = ((ee, Me) => {
          const Pe = Math.max(ee.length, Me.length);
          for (let Ee = 0; Ee < Pe; Ee++) {
            var Be, fe;
            const Pe = (null !== (Be = ee[Ee]) && void 0 !== Be ? Be : 0) - (null !== (fe = Me[Ee]) && void 0 !== fe ? fe : 0);
            if (0 !== Pe) return Pe
          }
          return 0
        })(BB(ee), BB(Me));
        if (0 !== Pe) return Pe > 0;
        if (ee.contains(Me)) return !1;
        if (Me.contains(ee)) return !0;
        const Be = ee.compareDocumentPosition(Me);
        return !!(Be & Node.DOCUMENT_POSITION_PRECEDING) || !(Be & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      EB = (ee, Me) => {
        var Pe;
        return null !== (Pe = fB(ee.root, Me.root)) && void 0 !== Pe ? Pe : ee.order > Me.order
      },
      NB = (ee, Me) => Me.some((Me => !Me.contains(ee) && !ee.contains(Me) && !0 === fB(Me, ee)));
    let QB = null,
      FB = null,
      gB = -1;
    const UB = () => {
        var ee;
        const Me = null === (ee = document.timeline) || void 0 === ee ? void 0 : ee.currentTime,
          Pe = "number" === typeof Me ? Me : null;
        if (null !== Pe && Pe === FB && gB === (0, PB.e)()) return QB;
        let Be = null;
        const fe = [],
          Ee = [...document.querySelectorAll("[data-pad-covers]")].filter(he.s);
        for (const Ne of (0, PB.i)()) {
          const ee = Ne.getRoot(),
            Me = !!ee && (0, he.s)(ee) && !NB(ee, Ee);
          if (Ne.shown && !Me && fe.push(Ne), Ne.shown = Me, !ee || !Me) continue;
          const Pe = {
            layer: Ne,
            root: ee,
            order: Ne.order
          };
          Be && !EB(Pe, Be) || (Be = Pe)
        }
        QB = Be, FB = Pe, gB = (0, PB.e)();
        for (const Ne of fe)(0, PB.l)(Ne);
        return QB
      },
      KB = () => {
        const ee = UB();
        return !(null === ee || void 0 === ee || !ee.layer.close) && (ee.layer.close(), FB = null, !0)
      },
      kB = () => {
        var ee, Me;
        return null !== (ee = null === (Me = UB()) || void 0 === Me ? void 0 : Me.root) && void 0 !== ee ? ee : null
      },
      iB = ee => ee ? {
        ...ee,
        root: kB()
      } : null;
    let dB = null,
      mB = null,
      OB = (0, ke.i)().menuNavigation,
      RB = null;
    const uB = new re;
    let ZB = null;
    ge.i.subscribe(ke.e, (() => {
      const ee = (0, ke.i)().menuNavigation;
      ee !== OB && (OB = ee, dB = null, mB = null)
    }));
    const SB = () => {
        var ee;
        return null !== (ee = dB) && void 0 !== ee ? ee : (0, ke.i)().menuNavigation
      },
      rB = ee => {
        if (vB()) {
          if (RB = iB(ee), "hybrid" === SB()) return uB.lock(), void(mB = mB ? null : kB());
          dB = "focus" === SB() ? "cursor" : "focus"
        }
      },
      IB = () => {
        const ee = RB;
        return RB = null, ee
      };
    let DB = {
      root: null,
      firstSeenMs: -1 / 0,
      atMs: -1 / 0,
      has: !1
    };
    const bB = function(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const Pe = DB.root === ee,
          Be = Pe ? DB.firstSeenMs : Me,
          fe = DB.has || Me - Be > 1e3;
        return (!Pe || !fe || Me - DB.atMs > 250) && (DB = {
          root: ee,
          firstSeenMs: Be,
          atMs: Me,
          has: (0, he.m)(ee)
        }), DB.has
      },
      vB = () => {
        const ee = kB();
        return null !== ee && bB(ee)
      },
      nB = () => {
        const ee = UB();
        return mB && (null === ee || void 0 === ee ? void 0 : ee.root) !== mB && (mB = null), (ee => {
          let {
            mode: Me,
            hasLayer: Pe,
            hasCandidates: Be,
            hybridCursorEngaged: fe
          } = ee;
          return Pe ? "cursor" !== Me && Be() ? "hybrid" === Me && fe ? "cursor" : "focus" : "cursor" : null
        })({
          mode: SB(),
          hasLayer: null !== ee,
          hasCandidates: () => null !== ee && bB(ee.root),
          hybridCursorEngaged: null !== mB
        })
      },
      AB = () => "hybrid" === SB() && vB(),
      aB = "pad-focused";
    var oB = Pe(5535),
      wB = Pe(6189);
    const JB = "[data-pad-destructive]",
      XB = `${JB}, [data-pad-back]`,
      lB = ee => ({
        rect: ee.getBoundingClientRect(),
        destructive: ee.matches(JB),
        closes: null !== ee.closest("[data-pad-close-button]"),
        unavailable: ee.matches("[data-pad-unavailable]")
      }),
      GB = ee => {
        let {
          destructive: Me,
          closes: Pe,
          unavailable: Be
        } = ee;
        return Me ? Pe ? 2 : 3 : Be ? 1 : 0
      },
      VB = ee => {
        let Me = -1;
        for (let Pe = 0; Pe < ee.length; Pe++) {
          if (Me < 0) {
            Me = Pe;
            continue
          }
          const Be = ee[Pe],
            fe = ee[Me];
          GB(Be) === GB(fe) ? vP(Be.rect, fe.rect) < 0 && (Me = Pe) : GB(Be) < GB(fe) && (Me = Pe)
        }
        return Me
      },
      yB = "[data-pad-tabs]",
      LB = "[data-pad-tab]",
      CB = (ee, Me) => {
        const Pe = ee.querySelector(`${LB}[data-pad-selected='true']`);
        return Pe && Me.includes(Pe) ? Pe : null
      },
      WB = (ee, Me) => {
        let Pe = Me;
        for (let Be = Me.parentElement; Be && !Be.contains(ee); Be = Be.parentElement) Pe = Be;
        return Pe
      };
    class YB {
      constructor() {
        this.contentReturn = null
      }
      redirect(ee, Me, Pe, Be) {
        var fe, Ee;
        const Ne = ee.closest(yB),
          Qe = Me.closest(yB);
        var Fe;
        if (Qe && Qe !== Ne) return Ne || (this.contentReturn = new WeakRef(ee)), null !== (Fe = CB(Qe, Pe)) && void 0 !== Fe ? Fe : Me;
        if (!Ne || Qe) return Me;
        const ge = WB(ee, Me),
          Ue = null === (fe = this.contentReturn) || void 0 === fe ? void 0 : fe.deref();
        return Ue && ge.contains(Ue) && Pe.includes(Ue) ? Ue : null !== (Ee = this.pickRegionStart(ge, Ae(Me, "y", Be), Pe)) && void 0 !== Ee ? Ee : Me
      }
      findTabContent(ee, Me, Pe) {
        const Be = ee.closest(yB);
        if (!Be || !ee.matches(LB) || Be.contains(Me)) return null;
        const fe = Me.closest(yB);
        if (fe && Number(fe.dataset.padTabs) <= Number(Be.dataset.padTabs)) return null;
        const Ee = WB(ee, Me);
        return Pe.some((ee => Ee.contains(ee) && !ee.closest(XB))) || !Me.closest(XB) ? Ee : null
      }
      pickContentStart(ee, Me, Pe) {
        return this.contentReturn = null, this.pickRegionStart(ee, Ae(ee, "y", Pe), Me)
      }
      pickReplacedContentStart(ee, Me, Pe, Be) {
        if (!Me.contains(ee)) return null;
        const fe = WB(Me, ee),
          Ee = Pe.filter((ee => Me.contains(ee) && !fe.contains(ee) && !ee.closest(XB)));
        return 0 === Ee.length ? null : (this.contentReturn = null, this.pickRegionStart(Me, Ae(Ee[0], "y", Be), Ee))
      }
      backToStrip(ee, Me, Pe) {
        if (ee.closest(yB)) return null;
        const Be = VP(Pe);
        for (const fe of Pe.querySelectorAll(yB)) {
          if (Number(fe.dataset.padTabs) <= 1 || fe === Be) continue;
          const Ee = CB(fe, Me),
            Ne = Ee ? WB(ee, fe).parentElement : null;
          if (Ee && Ne && Ne !== Pe && Pe.contains(Ne)) return this.contentReturn = new WeakRef(ee), Ee
        }
        return null
      }
      pickRegionStart(ee, Me, Pe) {
        const Be = le(Me),
          fe = ee => {
            const Me = Pe.filter((Me => ee.contains(Me) && !Me.closest(yB) && Ge(Me.getBoundingClientRect(), Be))),
              fe = VB(Me.map(lB));
            return fe >= 0 ? Me[fe] : null
          };
        for (const Ee of (0, he.i)(ee)) {
          const ee = fe(Ee);
          if (ee) return ee
        }
        for (const Ee of ee.querySelectorAll(yB)) {
          const ee = CB(Ee, Pe);
          if (ee) return ee
        }
        return fe(ee)
      }
    }
    const TB = "[data-pad-default-focus], .Dropdown-option.is-selected",
      xB = ".Dropdown-root.is-open > .Dropdown-menu",
      HB = "[data-pad-no-step-in]",
      qB = "[data-pad-tabs]",
      zB = "[data-pad-press-area]",
      pB = ee => {
        let Me = ee;
        for (let Pe = 0; Me && Pe <= 4; Pe++, Me = Me.parentElement) {
          const Pe = Me.querySelector(".CircleInfo");
          if (Pe) return Me === ee || Me.querySelectorAll(he.d).length <= 1 ? Pe : null;
          if (Me !== ee && Me.querySelectorAll(he.d).length > 1) return null
        }
        return null
      },
      cB = (ee, Me, Pe) => {
        (0, He.o)(ee, Me, Pe);
        const Be = null !== ee && void 0 !== ee && ee.isConnected ? pB(ee) : null,
          fe = pB(Me);
        Be !== fe && (0, He.o)(Be, fe, fe ? (0, He.y)(fe) : Pe, {
          leaveBelow: ee,
          enterBelow: Me
        })
      },
      jB = ee => ee.getBoundingClientRect(),
      sB = (ee, Me, Pe) => {
        const Be = new Set(Pe);
        for (let fe = ee; fe; fe = fe === Me ? null : fe.parentElement)
          if (Be.has(fe)) return fe;
        return null
      },
      hB = (ee, Me) => !ee.root || ee.root === Me || Me.matches(xB) && ee.root.contains(Me);
    const tB = new class {
      constructor() {
        this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new MB, this.tabStripNav = new YB, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepeatKey = null, this.confirmRepeated = !1, this.confirmRepeat = (0, me.b)(de.q), this.dpadRepeats = new Map(de.u.map((ee => [ee, (0, me.b)(de.w)]))), this.stickRepeat = new de.c((0, me.b)(de.W)), this.lastRefocusCheckMs = -1 / 0, this.enteredLayerAtMs = 0, this.lastFocusedCentre = null, this.lastActivatedKey = null, this.lastActivated = null, this.lastActivatedAtMs = -1 / 0, this.pendingFocus = null, this.tabOpenWait = null, this.retryMove = null, this.scrollRemainder = {
          x: 0,
          y: 0
        }, this.wasActive = !1, this.layerKind = null, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.listeners = new Set, this.dropdownLayers = new WeakMap, this.dropdownLayerCounter = 0
      }
      install() {
        const ee = Ke.c.register({
            name: "focus",
            isActive: () => (0, ie.l)() && "focus" === nB(),
            onFrame: ee => {
              this.onFrame(ee)
            },
            onDeactivate: () => {
              this.deactivate()
            },
            wakePressActs: ee => (0, Ke.d)(ee) || ee === (0, Ue.k)("menuConfirm") && (0, He.E)((0, ie.e)())
          }),
          Me = (0, PB.p)((ee => {
            const Me = (0, PB.u)(ee);
            null === ee.memoryKey && this.memory.forget(Me), Me === this.layerKey && (this.layerKey = null)
          }));
        let Pe = -1 / 0;
        const Be = Ne.f.onFrame((ee => {
            (0, ie.l)() || ee.timestampMs - Pe < 100 || (Pe = ee.timestampMs, UB())
          })),
          fe = ee => {
            ee.isTrusted && ee.target instanceof Element && Ne.f.getActivePad() && this.noteChosenStop(ee.target)
          };
        return document.addEventListener("click", fe, !0), () => {
          ee(), Me(), Be(), document.removeEventListener("click", fe, !0), this.deactivate()
        }
      }
      noteChosenStop(ee) {
        var Me, Pe;
        const Be = UB();
        if (!Be || !Be.root.contains(ee)) return;
        const fe = null !== (Me = null === (Pe = ee.closest(".Dropdown-root")) || void 0 === Pe ? void 0 : Pe.querySelector(".Dropdown-control")) && void 0 !== Me ? Me : ee,
          Ee = sB(fe, Be.root, this.getEnabledCandidates(Be.root));
        if (!Ee) return;
        const Ne = (0, PB.u)(Be.layer);
        Ne === this.layerKey && Be.root === this.layerRoot || this.beginLayer(Be, Ne), this.wasActive ? this.setFocus(Ee, {
          scroll: !1,
          byUser: !0
        }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = Ee, this.lastFocusedCentre = (0, He.y)(Ee), this.rememberFocus(Ee), this.notify())
      }
      getFocused() {
        return this.focused
      }
      isActive() {
        return this.wasActive
      }
      onChange(ee) {
        return this.listeners.add(ee), () => {
          this.listeners.delete(ee)
        }
      }
      notify() {
        for (const ee of this.listeners) ee()
      }
      deactivate() {
        var ee;
        if (this.wasActive) {
          this.wasActive = !1, this.layerKind = null, this.confirmPressedOn = null, this.retryMove = null, this.pendingFocus = null;
          for (const ee of this.dpadRepeats.values()) ee.reset();
          this.stickRepeat.reset(), null !== (ee = this.focused) && void 0 !== ee && ee.isConnected && cB(this.focused, null, (0, He.y)(this.focused)), this.notify()
        }
      }
      setFocus(ee) {
        var Me;
        let {
          scroll: Pe = !0,
          byUser: Be = !1
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (Be && (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1), ee === this.focused) return;
        const fe = null !== (Me = this.focused) && void 0 !== Me && Me.isConnected ? this.focused : null;
        if (this.focused = ee, ee) {
          Pe && (ee.classList.add(aB), ee.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: "instant"
          })), Be && ((ee, Me) => {
            const Pe = Me.closest("[data-pad-friends-column]");
            Pe && ee && !Pe.contains(ee) && (TP = new WeakRef(ee))
          })(fe, ee);
          const Me = (0, He.y)(ee);
          this.lastFocusedCentre = Me, this.movedInLayer && this.rememberFocus(ee), cB(fe, ee, Me), "false" === ee.getAttribute("aria-pressed") && ee.closest("[data-pad-select-on-focus]") && (0, He.b)(ee)
        } else fe && cB(fe, null, (0, He.y)(fe));
        this.notify()
      }
      rememberFocus(ee) {
        const Me = this.layerRoot;
        this.layerKey && Me && this.memory.remember(this.layerKey, ee, Me, (() => this.getEnabledCandidates(Me)))
      }
      noteCursorActivation(ee) {
        const Me = UB();
        if (!Me || !Me.root.contains(ee)) return;
        const Pe = this.getEnabledCandidates(Me.root),
          Be = new Set(Pe);
        let fe = ee;
        for (; fe && !Be.has(fe);) fe = fe === Me.root ? null : fe.parentElement;
        if (!(fe instanceof HTMLElement)) return;
        const Ee = (0, PB.u)(Me.layer);
        this.memory.enter(Ee), this.memory.remember(Ee, fe, Me.root, (() => Pe))
      }
      notePageEnteredByCursor(ee) {
        return this.memory.enter(ee)
      }
      recallStop(ee, Me) {
        return this.findRemembered(ee, Me)
      }
      focusWhenFound(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500,
          Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.pendingFocus = {
          find: ee,
          untilMs: performance.now() + Me,
          holdWhile: Pe
        }
      }
      getEnabledCandidates(ee) {
        return (0, he.e)(ee).filter((ee => !(0, he.x)(ee)))
      }
      onFrame(ee) {
        var Me;
        const Pe = UB();
        if (!Pe) return;
        const Be = null !== (Me = this.findOpenDropdown(Pe)) && void 0 !== Me ? Me : Pe,
          fe = performance.now(),
          Ee = (0, PB.u)(Be.layer);
        if (Ee !== this.layerKey || Be.root !== this.layerRoot) {
          const Me = this.focused;
          if (null !== this.layerKey && Be.root === this.layerRoot && Me && (0, he.v)(Me, Be.root)) this.continueLayer(Ee, Me), this.wasActive || this.resume(Be.root, fe);
          else {
            const Me = !this.wasActive && !ee.wokeDevice,
              Ne = "death" === this.layerKind || Me,
              Qe = this.enterLayer(Be, Ee);
            "popup" !== Be.layer.kind || Be !== Pe || Qe ? "menu" === Be.layer.kind && Ne && "inGame" === Fe.d.get("gameState") && !(0, NP.d)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = fe + oB.c) : (this.pressGuardExtends = Me, this.pressGuardUntilMs = fe + (Me ? oB.c : Ne ? 500 : 250))
          }
        } else this.wasActive || this.resume(Be.root, fe);
        if (this.layerKind = Be.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), ee.wokeDevice && this.focusPointedStop(Be.root), this.validateFocus(Be, fe), fe < this.pressGuardUntilMs && this.pressGuardExtends && (ee.wasPressed((0, Ue.k)("menuConfirm")) || ee.wasPressed((0, Ue.k)("menuBack"))) && (this.pressGuardUntilMs = fe + oB.c), fe >= this.pressGuardUntilMs && this.handleButtons(ee, Be)) return;
        const Ne = "hybrid" === SB();
        if (Ne && (ee => {
            const Me = kB();
            return Me !== ZB && (ZB = Me, uB.lock()), uB.update(ee, (0, ke.i)().moveDeadzone)
          })(ee.leftStick)) return Qe = this.getHandoff(), RB = iB(Qe), mB = kB(), void Ke.c.handOffHeldInput();
        var Qe;
        this.handleDirections(ee, Be, fe, !Ne), this.handleScroll(ee, Be)
      }
      findOpenDropdown(ee) {
        const Me = ee.root.querySelector(xB);
        if (!Me || !(0, he.s)(Me)) return null;
        let Pe = this.dropdownLayers.get(Me);
        return Pe || (this.dropdownLayerCounter++, Pe = {
          id: `dropdown-${this.dropdownLayerCounter}`,
          kind: ee.layer.kind,
          getRoot: () => Me,
          close: () => {
            (0, He.i)(Me)
          },
          memoryKey: null
        }, this.dropdownLayers.set(Me, Pe)), {
          layer: Pe,
          root: Me,
          order: ee.order
        }
      }
      focusPointedStop(ee) {
        const Me = (0, ie.e)(),
          Pe = Me ? document.elementFromPoint(Me.x, Me.y) : null;
        if (!Pe || !ee.contains(Pe)) return;
        const Be = sB(Pe, ee, this.getEnabledCandidates(ee));
        Be && this.setFocus(Be, {
          scroll: !1,
          byUser: !0
        })
      }
      enterLayer(ee, Me) {
        const Pe = this.beginLayer(ee, Me),
          Be = IB();
        return Be && hB(Be, ee.root) ? (this.takeOver(ee.root, Be, this.enteredLayerAtMs), Pe) : (this.restoreLayerFocus(ee.root, Pe), Pe)
      }
      beginLayer(ee, Me) {
        return this.layerKey = Me, this.layerRoot = ee.root, this.lastActivatedKey = null, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoreOnFocusLoss = !1, this.retryMove = null, this.pendingFocus = null, this.confirmPressedOn = null, this.lastRefocusCheckMs = -1 / 0, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.enteredLayerAtMs = performance.now(), this.lastFocusedCentre = null, this.memory.enter(Me)
      }
      restoreLayerFocus(ee, Me) {
        const Pe = Me && this.layerKey ? this.findRemembered(ee, this.layerKey) : null;
        this.restoredFromMemory = null !== Pe, this.setFocus(null !== Pe && void 0 !== Pe ? Pe : this.pickInitial(ee, {
          waitForContent: !0
        }))
      }
      continueLayer(ee, Me) {
        this.layerKey = ee;
        const Pe = this.memory.enter(ee);
        this.restoreOnFocusLoss = Pe, this.movedInLayer && !Pe && this.rememberFocus(Me)
      }
      resume(ee, Me) {
        var Pe;
        const Be = IB();
        Be && hB(Be, ee) ? this.takeOver(ee, Be, Me) : null !== (Pe = this.focused) && void 0 !== Pe && Pe.isConnected && cB(null, this.focused, (0, He.y)(this.focused))
      }
      pickPreferred(ee) {
        var Me;
        return null !== (Me = this.layerKey ? this.findRemembered(ee, this.layerKey) : null) && void 0 !== Me ? Me : this.pickInitial(ee, {
          waitForContent: !0
        })
      }
      findRemembered(ee, Me) {
        return this.memory.has(Me) ? this.memory.recall(Me, this.getEnabledCandidates(ee)) : null
      }
      getHandoff() {
        var ee, Me, Pe;
        const Be = null !== (ee = this.focused) && void 0 !== ee && ee.isConnected ? this.focused : null,
          fe = null !== (Me = this.layerRoot) && void 0 !== Me && Me.isConnected ? this.layerRoot : null;
        return {
          point: Be ? (0, He.y)(Be) : null !== (Pe = this.lastFocusedCentre) && void 0 !== Pe ? Pe : this.getLayerStartPoint(fe),
          element: Be,
          direction: null
        }
      }
      getLayerStartPoint(ee) {
        if (!ee) return {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2
        };
        const Me = this.pickInitial(ee, {
          includeDisabled: !0
        });
        return (0, He.y)(null !== Me && void 0 !== Me ? Me : ee)
      }
      takeOver(ee, Me, Pe) {
        const {
          element: Be,
          direction: fe,
          point: Ee
        } = Me, Ne = Be instanceof HTMLElement && (0, he.v)(Be, ee) ? Be : null;
        if (!fe) {
          const Me = this.focused;
          return Ne ? this.setFocus(Ne, {
            scroll: !1,
            byUser: !0
          }) : this.focusNearest(ee, Ee), void(this.focused && this.focused === Me && this.focused.isConnected && cB(null, this.focused, (0, He.y)(this.focused)))
        }
        if (this.dpadRepeats.get(fe).update(!0, Pe), Ne) return this.setFocus(Ne, {
          scroll: !1,
          byUser: !0
        }), void this.move(ee, fe, Pe, !0);
        const Qe = this.getEnabledCandidates(ee),
          Fe = Qe.map(jB),
          ge = ZP(new DOMRect(Ee.x, Ee.y, 0, 0), Fe, fe),
          Ue = ge >= 0 ? ge : bP(Ee, Fe);
        this.setFocus(Ue >= 0 ? Qe[Ue] : this.pickInitial(ee), {
          byUser: !0
        })
      }
      focusNearest(ee, Me) {
        const Pe = this.getEnabledCandidates(ee),
          Be = bP(Me, Pe.map(jB));
        this.setFocus(Be >= 0 ? Pe[Be] : this.pickInitial(ee), {
          byUser: !0
        })
      }
      pickDefault(ee) {
        let {
          includeDisabled: Me = !1,
          exclude: Pe = null
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Be = [...ee.querySelectorAll(TB)].filter((Be => (null === Pe || void 0 === Pe || !Pe.has(Be)) && (Me ? (0, he.y)(Be, ee) : (0, he.v)(Be, ee)))),
          fe = VB(Be.map(lB));
        return fe >= 0 ? Be[fe] : null
      }
      pickNewAreaStart(ee, Me) {
        const Pe = [...ee.querySelectorAll(zB)].filter(he.s);
        for (const Be of [...(0, he.i)(ee), ...Pe]) {
          if (Me.has(Be)) continue;
          const ee = this.getEnabledCandidates(Be),
            Pe = VB(ee.map(lB));
          if (Pe >= 0) return ee[Pe]
        }
        return null
      }
      pickInitial(ee) {
        let {
          includeDisabled: Me = !1,
          waitForContent: Pe = !1,
          enteredAtMs: Be = this.enteredLayerAtMs
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const fe = this.pickDefault(ee, {
          includeDisabled: Me
        });
        if (fe) return fe;
        const Ee = ee => Me ? (0, he.e)(ee) : this.getEnabledCandidates(ee);
        let Ne = [];
        for (const ke of (0, he.i)(ee))
          if (Ne = Ee(ke), Ne.length > 0) break;
        if (0 === Ne.length) {
          if (Pe && performance.now() - Be < 1e4 && (0, he.o)(ee)) return null;
          Ne = Ee(ee)
        }
        const Qe = Ne.map(jB),
          Fe = le(null),
          ge = Ne.filter(((ee, Me) => Ge(Qe[Me], Fe))),
          Ue = ge.length > 0 ? ge : Ne,
          Ke = VB(Ue.map(lB));
        return Ke >= 0 ? Ue[Ke] : null
      }
      validateFocus(ee, Me) {
        if (this.pendingFocus) {
          var Pe, Be;
          const fe = this.pendingFocus.find();
          if (fe && (0, he.v)(fe, ee.root)) return this.pendingFocus = null, void this.setFocus(fe, {
            byUser: !0
          });
          Me > this.pendingFocus.untilMs && (null === (Pe = (Be = this.pendingFocus).holdWhile) || void 0 === Pe || !Pe.call(Be)) && (this.pendingFocus = null)
        }
        const fe = this.focused,
          Ee = !!fe && (0, he.v)(fe, ee.root);
        if (!(!Ee && fe && fe === this.lastActivated && Me - this.lastActivatedAtMs < 5e3 && ee.root.contains(fe) && (0, he.s)(fe) && (0, he.x)(fe))) {
          if (!Ee && this.restoreOnFocusLoss && this.layerKey) return this.restoreOnFocusLoss = !1, this.movedInLayer = !1, this.scrolledInLayer = !1, this.enteredLayerAtMs = Me, void this.restoreLayerFocus(ee.root, !0);
          if ((!Ee || !this.movedInLayer && !this.scrolledInLayer) && !(Me - this.lastRefocusCheckMs < (Ee ? 200 : 50)))
            if (this.lastRefocusCheckMs = Me, Ee) {
              const Pe = Me - this.enteredLayerAtMs < 15e3 ? this.pickPreferred(ee.root) : null,
                Be = null !== Pe && void 0 !== Pe ? Pe : this.restoredFromMemory ? null : this.pickDefault(ee.root);
              Be && Be !== fe && this.setFocus(Be)
            } else {
              if (this.lastFocusedCentre && this.movedInLayer) {
                const Me = this.pendingFocus;
                return this.focusNearest(ee.root, this.lastFocusedCentre), void(this.pendingFocus = Me)
              }
              this.setFocus(this.pickPreferred(ee.root))
            }
        }
      }
      handleButtons(ee, Me) {
        if (ee.wasPressed((0, Ue.k)("menuToggleCursor"))) return rB(this.getHandoff()), !0;
        if (ee.wasPressed((0, Ue.k)("menuBack"))) {
          const ee = (0, He.i)(Me.root);
          return ee ? this.setFocus(ee, {
            byUser: !0
          }) : xP(this, Me.root) || ((0, He.c)(Me.root) ? this.returnToOpener(Me.root) : this.backToStrip(Me.root) || KB()), !0
        }
        const Pe = (0, Ue.k)("menuConfirm");
        var Be, fe;
        ee.wasPressed(Pe) && (this.confirmPressedOn = this.focused, this.confirmRepeatKey = null !== (Be = null === (fe = this.focused) || void 0 === fe ? void 0 : fe.getAttribute("data-pad-repeat")) && void 0 !== Be ? Be : null, this.confirmRepeated = ee.wokeDevice, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now()));
        if (ee.wasReleased(Pe)) {
          const ee = this.confirmPressedOn;
          if (this.confirmPressedOn = null, ee && !this.confirmRepeated && ee === this.focused && ee.isConnected && !(0, he.x)(ee)) {
            const Pe = ee.matches("[data-pad-tab]") ? ee.closest(qB) : null;
            Pe ? this.enterTab(ee, Pe, Me.root, performance.now()) : this.activate(ee)
          }
          return !0
        }
        return this.repeatConfirm(ee, Pe), tP(this, ee, Me)
      }
      repeatConfirm(ee, Me) {
        const Pe = this.confirmPressedOn;
        Pe && null !== this.confirmRepeatKey && ee.isHeld(Me) && (Pe === this.focused && Pe.isConnected && !(0, he.x)(Pe) && Pe.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? Pe.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.confirmRepeated = !0, this.activate(Pe)) : this.confirmRepeatKey = null)
      }
      backToStrip(ee) {
        const Me = this.focused;
        if (!(0, ke.i)().menuBackToCategories) return !1;
        const Pe = null !== Me && void 0 !== Me && Me.isConnected ? this.tabStripNav.backToStrip(Me, this.getEnabledCandidates(ee), ee) : null;
        return Pe && this.setFocus(Pe, {
          byUser: !0
        }), null !== Pe
      }
      returnToOpener(ee) {
        const Me = this.lastActivatedKey;
        Me && (this.lastActivatedKey = null, this.focusWhenFound((() => {
          var Pe;
          return null !== (Pe = this.getEnabledCandidates(ee).find((ee => (0, He.B)(ee) === Me))) && void 0 !== Pe ? Pe : null
        })))
      }
      activate(ee) {
        var Me;
        if ((0, wB.c)(ee) || (0, He.C)(ee)) return;
        this.lastActivatedKey = null !== (Me = (0, He.B)(ee)) && void 0 !== Me ? Me : this.lastActivatedKey, this.lastActivated = ee, this.lastActivatedAtMs = performance.now(), this.rememberFocus(ee);
        const Pe = this.layerRoot;
        if (Pe) {
          const Me = new Set(Pe.querySelectorAll(TB)),
            Be = new Set(Pe.querySelectorAll(`[data-pad-initial-area], ${zB}`)),
            fe = this.lastActivatedAtMs;
          this.focusWhenFound((() => {
            var fe;
            return (0, he.v)(ee, Pe) ? null : null !== (fe = this.pickDefault(Pe, {
              exclude: Me
            })) && void 0 !== fe ? fe : this.pickNewAreaStart(Pe, Be)
          }), 5e3, (() => ee.isConnected && (0, he.x)(ee) && performance.now() - fe < 6e4))
        }(0, He.b)(ee), (0, He.f)(ee)
      }
      handleDirections(ee, Me, Pe, Be) {
        const fe = wP(Me.layer.kind) ? (0, Ue.k)("chat") : null;
        for (const Qe of de.u) {
          this.dpadRepeats.get(Qe).update(ee.isHeld(Qe), Pe) && (Qe !== fe || ee.wasPressed(Qe)) && this.move(Me.root, Qe, Pe, !0)
        }
        const Ee = Be ? (0, de.h)(ee.leftStick, (0, ke.i)().moveDeadzone) : {
            x: 0,
            y: 0
          },
          Ne = this.stickRepeat.update((0, de.X)(Ee), Pe);
        if (Ne && this.move(Me.root, Ne, Pe, !0), this.retryMove && Pe >= this.retryMove.atMs) {
          const {
            direction: ee
          } = this.retryMove;
          this.retryMove = null, this.move(Me.root, ee, Pe, !1)
        }
      }
      move(ee, Me, Pe, Be) {
        var fe;
        let Ee = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.pendingFocus && this.pendingFocus === (null === (fe = this.tabOpenWait) || void 0 === fe ? void 0 : fe.wait) && Me === this.tabOpenWait.direction) return;
        this.pendingFocus = null;
        const Ne = this.focused;
        if (!Ne || !Ne.isConnected) {
          const Me = this.pickInitial(ee);
          return void(Me && this.setFocus(Me, {
            byUser: !0
          }))
        }
        const Qe = "Left" === Me || "Right" === Me,
          Fe = Qe ? (0, wB.c)(Ne) : null;
        if (Fe) return void Fe.adjust("Left" === Me ? -1 : 1);
        const ge = ee => null !== ee.closest("[data-pad-friends-column]"),
          Ue = ge(Ne),
          Ke = jB(Ne),
          ke = Qe || Ne.closest(qB) ? null : (ee => {
            const Me = new Map;
            return Pe => {
              const Be = Pe.closest(qB);
              if (!Be) return !1;
              let fe = Me.get(Be);
              if (void 0 === fe) {
                const Pe = jB(Be);
                fe = uP(ee, Pe) && (Pe.right <= ee.left || Pe.left >= ee.right), Me.set(Be, fe)
              }
              return fe
            }
          })(Ke),
          ie = null !== Ne.closest(HB),
          de = this.getEnabledCandidates(ee).filter((ee => ee !== Ne && (Qe || ge(ee) === Ue) && !(null !== ke && void 0 !== ke && ke(ee)) && (ie || !ee.closest(HB)))),
          me = de.map(jB),
          Oe = Ae(Ne, "y", ee),
          Re = le(Oe);
        if (!Ee && !Ge(Ke, Re)) {
          const ee = de.filter(((ee, Me) => Ge(me[Me], Re)));
          if (ee.length > 0) {
            const Me = {
              x: Re.left + Re.width / 2,
              y: Re.top + Re.height / 2
            };
            return void this.setFocus(ee[bP(Me, ee.map(jB))], {
              byUser: !0
            })
          }
        }
        const ue = Qe ? ((ee, Me, Pe) => {
            const Be = jB(ee),
              fe = ee.closest(qB),
              Ee = fe ? jB(fe) : null;
            return Me.map(((Me, Ne) => {
              const Qe = Pe[Ne];
              if (Qe.bottom > Be.top && Qe.top < Be.bottom) return !0;
              const Fe = Me.closest(qB);
              if (fe && Ee) return Fe !== fe && (null !== Fe || Qe.bottom <= Ee.top || Qe.top >= Ee.bottom);
              if (Fe) return !uP(Be, jB(Fe));
              let ge = ee;
              for (let Pe = ee.parentElement; Pe && !Pe.contains(Me); Pe = Pe.parentElement) ge = Pe;
              const Ue = jB(ge);
              return Qe.right > Ue.left && Qe.left < Ue.right
            }))
          })(Ne, de, me) : void 0,
          Ze = Qe && !Ne.closest(qB) ? (ee => ee.map((ee => !ee.closest(XB))))(de) : void 0,
          Se = ((ee, Me) => {
            const Pe = [];
            for (let fe = ee; fe; fe = fe.parentElement) Pe.push(fe);
            const Be = new Map;
            return Pe.forEach(((ee, Me) => {
              Be.set(ee, Pe.length - 1 - Me)
            })), Me.map((ee => {
              for (let Me = ee; Me; Me = Me.parentElement) {
                const ee = Be.get(Me);
                if (void 0 !== ee) return ee
              }
              return -1
            }))
          })(Ne, de),
          re = Qe ? "x" : "y",
          Ie = Ae(Ne, re, ee);
        let De = ZP(Ke, me, Me, Se, ue, Ze);
        if (De >= 0 && Ie && !Ie.contains(de[De])) {
          const ee = de.flatMap(((ee, Me) => Ie.contains(ee) ? [Me] : [])),
            Pe = Me => Me && ee.map((ee => Me[ee])),
            Be = ZP(Ke, ee.map((ee => me[ee])), Me, ee.map((ee => Se[ee])), Pe(ue), Pe(Ze));
          De = Be >= 0 ? ee[Be] : De
        }
        if (De >= 0) return void this.moveTo(Ne, de[De], de, ee, Me, Ee);
        if (!Be) return;
        const be = "Right" === Me || "Down" === Me ? 1 : -1;
        if (Ie && Je(Ie, re, be)) {
          const ee = "y" === re ? Ie.clientHeight : Ie.clientWidth;
          Xe(Ie, re, be * ee * .5), this.retryMove = {
            direction: Me,
            atMs: Pe + 80
          }
        }
      }
      moveTo(ee, Me, Pe, Be, fe, Ee) {
        const Ne = this.tabStripNav.findTabContent(ee, Me, Pe);
        Ne && "true" !== ee.dataset.padSelected ? this.openTab(ee, Ne, Be, fe) : Ee && !Ne || this.setFocus(this.tabStripNav.redirect(ee, Me, Pe, Be), {
          byUser: !0
        })
      }
      openTab(ee, Me, Pe, Be) {
        const fe = Me.parentElement;
        (0, He.b)(ee), this.focusWhenFound((() => "true" !== ee.dataset.padSelected ? null : Me.isConnected ? this.tabStripNav.pickContentStart(Me, this.getEnabledCandidates(Pe), Pe) : fe ? this.tabStripNav.pickReplacedContentStart(ee, fe, this.getEnabledCandidates(Pe), Pe) : null), 3e3), this.tabOpenWait = {
          wait: this.pendingFocus,
          direction: Be
        }
      }
      enterTab(ee, Me, Pe, Be) {
        this.move(Pe, (ee => {
          const Me = [...ee.querySelectorAll(LB)].filter((Me => Me.closest(yB) === ee));
          if (Me.length >= 2) {
            const ee = Me[0].getBoundingClientRect(),
              Pe = Me[1].getBoundingClientRect();
            return Math.abs(Pe.top - ee.top) > Math.abs(Pe.left - ee.left) ? "Right" : "Down"
          }
          const Pe = ee.getBoundingClientRect();
          return Pe.height > Pe.width ? "Right" : "Down"
        })(Me), Be, !1, !0), this.focused !== ee || this.pendingFocus || this.activate(ee)
      }
      handleScroll(ee, Me) {
        const Pe = (0, de.h)(ee.rightStick, .2);
        if (0 === Pe.x && 0 === Pe.y) return void(this.scrollRemainder = {
          x: 0,
          y: 0
        });
        const Be = ee.dtMs / 1e3;
        for (const Ee of ["x", "y"]) {
          var fe;
          const ee = Pe[Ee];
          if (0 === ee) continue;
          const Ne = null !== (fe = Ae(this.focused, Ee, Me.root)) && void 0 !== fe ? fe : oe(Me.root, Ee);
          if (!Ne) continue;
          const Qe = Math.sign(ee) * ee * ee * 1500 * Be + this.scrollRemainder[Ee],
            Fe = Math.trunc(Qe);
          this.scrollRemainder[Ee] = Qe - Fe, 0 !== Fe && (Xe(Ne, Ee, Fe), this.scrolledInLayer = !0)
        }
      }
    };
    var ef = Pe(9665);
    var Mf = Pe(10161);
    const Pf = {
        duration: 80,
        strongMagnitude: .2,
        weakMagnitude: .2,
        needsPadInUse: !1
      },
      Bf = {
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
          ...Pf,
          minIntervalMs: 1e3
        },
        preview: {
          ...Pf,
          minIntervalMs: 0
        }
      };
    const ff = new class {
        constructor(ee) {
          this.deps = ee, this.lastPlayedMs = {}, this.loggedFailure = !1, this.logFailure = ee => {
            this.loggedFailure || (this.loggedFailure = !0, console.warn("Controller vibration failed; further failures are not logged.", ee))
          }
        }
        play(ee, Me) {
          const Pe = Bf[ee];
          if (!this.deps.isVibrationOn() || Pe.needsPadInUse && !this.deps.isPadInUse()) return !1;
          const Be = this.lastPlayedMs[ee];
          if (void 0 !== Be && Me - Be < Pe.minIntervalMs) return !1;
          const fe = this.deps.getActuator();
          if (!fe) return !1;
          this.lastPlayedMs[ee] = Me;
          const {
            duration: Ee,
            strongMagnitude: Ne,
            weakMagnitude: Qe
          } = Pe;
          try {
            fe.playEffect("dual-rumble", {
              duration: Ee,
              strongMagnitude: Ne,
              weakMagnitude: Qe
            }).catch(this.logFailure)
          } catch (Fe) {
            this.logFailure(Fe)
          }
          return !0
        }
      }({
        getActuator: () => (ee => {
          const Me = null === ee || void 0 === ee ? void 0 : ee.vibrationActuator;
          return "function" === typeof(null === Me || void 0 === Me ? void 0 : Me.playEffect) ? Me : null
        })(Ne.f.getActiveGamepad()),
        isVibrationOn: () => (0, ke.i)().vibration,
        isPadInUse: ie.l
      }),
      Ef = ee => {
        ff.play(ee, performance.now())
      };
    var Nf = Pe(9672),
      Qf = Pe(4178),
      Ff = Pe(126),
      gf = Pe(36),
      Uf = Pe(712);
    class Kf {
      constructor(ee) {
        this.deps = ee
      }
      check() {
        let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const Me = this.deps.isPadActive() ? this.deps.getPadFamily() : null;
        if (!Me) return "skipped";
        const Pe = ee ? this.deps.getVisitId() : this.deps.peekVisitId();
        return null === Pe || this.deps.readReportedVisitId() === Pe ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(Pe), this.deps.BK(Me, this.deps.getInputType()), "reported") : "notReady"
      }
    }
    const kf = "controllerUsageReportedVisit";
    var df = Pe(1605),
      mf = Pe(2034),
      Of = Pe(696),
      Rf = Pe(1697),
      uf = Pe(1415);
    const Zf = ee => ({
        translationKey: `controller:${ee}`
      }),
      Sf = {
        A: "A",
        B: "B",
        X: "X",
        Y: "Y",
        LB: "LB",
        RB: "RB",
        LT: "LT",
        RT: "RT",
        View: Zf("padButtonView"),
        Menu: Zf("padButtonMenu"),
        LS: "L3",
        RS: "R3",
        Up: Zf("padButtonDpadUp"),
        Down: Zf("padButtonDpadDown"),
        Left: Zf("padButtonDpadLeft"),
        Right: Zf("padButtonDpadRight"),
        Home: Zf("padButtonHome"),
        LeftStick: Zf("padButtonLeftStick"),
        RightStick: Zf("padButtonRightStick")
      },
      rf = {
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
          View: Zf("padButtonCreate"),
          Menu: Zf("padButtonOptions")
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
      If = (ee, Me) => {
        var Pe;
        const Be = null !== (Pe = rf[ee][Me]) && void 0 !== Pe ? Pe : Sf[Me];
        return "string" === typeof Be ? Be : (0, fe.v)(uf.e.get().getCurrentLanguageCode(), Be.translationKey)
      },
      Df = ee => {
        let {
          glyph: Me,
          family: Pe,
          className: Be
        } = ee;
        const fe = (0, ie.E)(),
          Ee = null !== Pe && void 0 !== Pe ? Pe : fe,
          Ne = (0, Nf.f)(Ee, Me);
        return (0, Ce.jsx)("span", {
          className: Le()("ControllerGlyph", Be),
          role: "img",
          "aria-label": If(Ee, Me),
          style: {
            "--pad-glyph-mask": `url(${Ne})`,
            "--pad-glyph-aspect": (0, Nf.d)(Ee, Me)
          }
        })
      };
    var bf = Pe(2242);
    const vf = ee => {
      let {
        action: Me
      } = ee;
      const {
        t: Pe
      } = (0, fe.A)();
      switch (Me.kind) {
        case "reload":
          return (0, Ce.jsx)("span", {
            children: Pe("controller:gameplayReload")
          });
        case "specialAction":
          return null;
        case "customButton":
          return (0, Ce.jsx)(bf.e, {
            text: Me.description ? [{
              icon: Me.icon
            }, ` ${Me.description}`] : [{
              icon: Me.icon
            }]
          });
        case "touchButton":
          return (0, Ce.jsx)(bf.e, {
            text: Me.label
          })
      }
    };
    var nf = Pe(10168);
    const Af = ee => {
      let {
        hold: Me
      } = ee;
      return (0, Ce.jsx)("div", {
        className: "DropStackFillTrack",
        style: {
          "--pad-drop-stack-hold": `${Me.holdMs}ms`
        },
        children: (0, Ce.jsx)("div", {
          className: "DropStackFillBar"
        })
      }, Me.id)
    };
    var af = Pe(10194),
      of = Pe(10201),
      wf = Pe(10203),
      Jf = Pe(10187);
    const Xf = () => {
        const {
          gameState: ee
        } = (0, Fe.o)(["gameState"]), Me = (0, ie.C)(), [Be, fe] = (0, Ve.useState)(!1), [Ee, Ne] = (0, Ve.useState)(!1);
        return (0, Ve.useEffect)((() => {
          "inGame" === ee && fe(!0)
        }), [ee]), (0, Ve.useEffect)((() => {
          if (!Be) return;
          let ee = null,
            Me = !1;
          return (Of.E ? Promise.all([Pe.e(89), Pe.e(112), Pe.e(319), Pe.e(222), Pe.e(270), Pe.e(259), Pe.e(111)]).then((() => Pe(43547))).then((ee => ee.startWasmPadGameplay)) : Promise.all([Pe.e(89), Pe.e(278), Pe.e(277), Pe.e(119), Pe.e(93), Pe.e(90), Pe.e(91), Pe.e(92), Pe.e(218), Pe.e(274), Pe.e(95), Pe.e(112), Pe.e(267), Pe.e(138), Pe.e(118), Pe.e(280), Pe.e(219), Pe.e(271), Pe.e(136), Pe.e(109), Pe.e(94), Pe.e(187), Pe.e(188), Pe.e(270), Pe.e(268)]).then((() => Pe(43645))).then((ee => ee.startPadGameplay))).then((Pe => {
            Me || (ee = Pe())
          })).catch((ee => {
            console.error("Pad gameplay failed to load", ee), Me || Ne(!0)
          })), () => {
            var Pe;
            Me = !0, null === (Pe = ee) || void 0 === Pe || Pe()
          }
        }), [Be]), (0, Ve.useEffect)((() => {
          Ee && Me && (Ne(!1), df.NotificationProvider.showPromptPopup({
            title: "controller:gameplayLoadFailedTitle",
            subtitle: "controller:gameplayLoadFailedSubtitle",
            confirmText: "settingsMenu:reloadPagePopupConfirm",
            confirmTooltip: "",
            cancelText: "general:cancel",
            cancelTooltip: ""
          }).getResult().then((ee => {
            !0 === ee && (0, mf.reloadBloxd)()
          })))
        }), [Ee, Me]), (0, Ce.jsxs)(Ce.Fragment, {
          children: [(0, Ce.jsx)(lf, {}), (0, Ce.jsx)(Gf, {}), (0, Ce.jsx)(Vf, {})]
        })
      },
      lf = () => {
        const {
          t: ee
        } = (0, fe.A)(), Me = (0, ie.C)(), {
          gameState: Pe,
          isUiHidden: Be
        } = (0, Fe.o)(["gameState", "isUiHidden"]), {
          hideButtonHints: Ee
        } = (0, ke.p)(), Ne = (0, nf.h)(), Qe = (0, nf.j)(), [ge, Ke] = (0, Ve.useState)(wf.b);
        return (0, Rf.h)(Jf.r, Ke), !Me || Ee || Be || "inGame" !== Pe || !Ne && !ge ? null : (0, Ce.jsxs)("div", {
          className: "PadActionHint SmallTextBold",
          children: [Ne && (0, Ce.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, Ce.jsx)(Df, {
              glyph: (0, Ue.k)("actionButton")
            }), (0, Ce.jsx)(vf, {
              action: Ne
            }), Qe && (0, Ce.jsx)("span", {
              className: "PadActionHintMore",
              children: ee("controller:gameplayActionWheelHint")
            })]
          }), ge && (0, Ce.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, Ce.jsx)(Df, {
              glyph: (0, Ue.k)("pickBlock")
            }), (0, Ce.jsx)("span", {
              children: ee("controller:gameplayPickBlock")
            })]
          })]
        })
      },
      Gf = () => {
        const {
          t: ee
        } = (0, fe.A)(), Me = (0, ie.C)(), {
          gameState: Pe,
          isUiHidden: Be
        } = (0, Fe.o)(["gameState", "isUiHidden"]), [Ee, Ne] = (0, Ve.useState)(af.d);
        return (0, Rf.h)(Jf.p, Ne), Me && !Be && "inGame" === Pe && Ee ? (0, Ce.jsxs)("div", {
          className: "PadDropStackFill SmallTextBold",
          children: [(0, Ce.jsx)("span", {
            children: ee("controller:gameplayDropStack")
          }), (0, Ce.jsx)(Af, {
            hold: Ee
          })]
        }) : null
      },
      Vf = () => {
        const {
          t: ee
        } = (0, fe.A)(), Me = (0, ie.C)(), {
          gameState: Pe,
          isUiHidden: Be
        } = (0, Fe.o)(["gameState", "isUiHidden"]), {
          hideButtonHints: Ee
        } = (0, ke.p)(), [Ne, Qe] = (0, Ve.useState)(of.d);
        return (0, Rf.h)(Jf.n, Qe), Me && !Be && "inGame" === Pe && Ne ? (0, Ce.jsxs)("div", {
          className: "PadAttackLatchedHint SmallTextBold",
          children: [!Ee && (0, Ce.jsx)(Df, {
            glyph: (0, Ue.k)("attack")
          }), (0, Ce.jsx)("span", {
            children: ee("controller:gameplayAttackLatched")
          })]
        }) : null
      };
    var yf = Pe(10208),
      Lf = Pe(2293),
      Cf = Pe(3529),
      Wf = Pe(9645);
    const Yf = ee => ee && !(0, yf.b)(Lf.e.get("shopInfo")),
      Tf = () => {
        const ee = "inGame" === (0, Fe.o)(["gameState"]).gameState;
        return (0, Cf.i)("shopInfo", (() => {
          (0, Wf.h)(Yf(ee))
        })), (0, Ve.useEffect)((() => {
          (0, Wf.h)(Yf(ee))
        }), [ee]), null
      },
      xf = () => {
        const {
          t: ee
        } = (0, fe.A)(), {
          hideButtonHints: Me
        } = (0, ke.p)();
        (0, ie.E)();
        const Pe = (0, LM.h)();
        return (0, Ve.useEffect)((() => (() => {
          const ee = Ke.c.register({
              name: "inventory",
              isActive: fP.isActive,
              onFrame: fP.onFrame,
              onDeactivate: fP.onDeactivate,
              wakePressActs: fP.wakePressActs
            }),
            Me = ee => {
              fP.noteRealPointer(ee), fP.shouldBlockRealPointer(ee) && ee.stopPropagation()
            };
          for (const Ne of EP) window.addEventListener(Ne, Me, !0);
          const Pe = (0, se.h)((() => {
              "inventory" !== Ke.c.getActiveConsumerName() && fP.forgetSurface()
            })),
            Be = ee => {
              const Me = ee.target;
              (0, ie.l)() && (0, pe.h)(Me) && Me.closest(rM) && (0, se.e)() && (0, se.n)(Me)
            };
          document.addEventListener("focusout", Be, !0);
          const {
            invalidate: fe,
            onScroll: Ee
          } = fP.targets;
          return document.addEventListener("scroll", Ee, !0), window.addEventListener("resize", fe), () => {
            ee(), Pe();
            for (const ee of EP) window.removeEventListener(ee, Me, !0);
            document.removeEventListener("scroll", Ee, !0), document.removeEventListener("focusout", Be, !0), window.removeEventListener("resize", fe), fP.targets.disconnect()
          }
        })()), []), (0, Ce.jsxs)(Ce.Fragment, {
          children: [(0, Ce.jsx)(xe, {
            placer: fP.ring,
            className: "InventorySlotCursorRing"
          }), Pe.showing && !Me && (0, Ce.jsx)("div", {
            className: "InventorySlotCursorHints SmallTextBold",
            children: je(Pe).map((Me => {
              let {
                actions: Be,
                labelKey: fe
              } = Me;
              return (0, Ce.jsxs)("div", {
                className: "InventorySlotCursorHint",
                children: [Be.map((ee => (0, Ce.jsx)(Df, {
                  glyph: (0, Ue.k)(ee)
                }, ee))), (0, Ce.jsx)("span", {
                  children: ee(`controller:${fe}`)
                }), "inventoryDrop" === fe && Pe.dropStackHold && (0, Ce.jsx)(Af, {
                  hold: Pe.dropStackHold
                })]
              }, fe)
            }))
          })]
        })
      },
      Hf = [{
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
      qf = ee => Array.from(ee).map((ee => ({
        type: "char",
        char: ee,
        width: 1
      }))),
      zf = function(ee) {
        return {
          type: "command",
          command: ee,
          width: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1
        }
      },
      pf = [zf("page", 2), zf("otherPage"), zf("caretLeft"), zf("space", 3), zf("caretRight"), zf("close", 1.5), zf("submit", 1.5)],
      jf = [zf("page", 2), zf("otherPage"), zf("caretLeft"), zf("space", 2), zf("caretRight"), zf("newline"), zf("close", 1.5), zf("submit", 1.5)],
      sf = [
        [...qf("1234567890"), zf("backspace")], qf("qwertyuiop/"), qf("asdfghjkl'?"), [zf("shift", 2), ...qf("zxcvbnm,.")]
      ],
      hf = [
        [...qf("1234567890"), zf("backspace")], qf("!@#$%^&*()/"), qf('-_=+[]{};:"'), qf("~`|\\<>'\u20ac\xa3,.")
      ],
      tf = {
        letters: sf,
        accents: [
          [...qf("1234567890"), zf("backspace")], qf("\xe1\xe9\xed\xf3\xfa\xe0\xe8\xec\xf2\xf9\xf1"), qf("\xe2\xea\xee\xf4\xfb\xe4\xeb\xef\xf6\xfc\xe7"), [zf("shift", 2), ...qf("\xe3\xf5\xdf\u0153\u011f\u015f\u0131\xbf\xa1")]
        ],
        symbols: hf
      },
      eE = new Set(["de", "es", "fr", "it", "nl", "pt", "pt-BR", "tr", "vi"]),
      ME = (ee, Me) => "letters" === ee ? Me ? {
        page: "accents",
        otherPage: "symbols"
      } : {
        page: "symbols",
        otherPage: "accents"
      } : {
        page: "letters",
        otherPage: "accents" === ee ? "symbols" : "accents"
      },
      PE = function(ee, Me) {
        const Pe = ((ee, Me) => [...tf[ee], Me ? jf : pf])(ee, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
        if (0 === Me) return Pe;
        const Be = Math.min(2, BE(Pe[0]) / Me);
        return [Array.from({
          length: Me
        }, ((ee, Me) => ({
          type: "phrase",
          phraseIndex: Me,
          width: Be
        }))), ...Pe]
      },
      BE = ee => ee.reduce(((ee, Me) => ee + Me.width), 0),
      fE = ee => Math.max(...ee.map(BE)),
      EE = (ee, Me) => {
        const Pe = ee[Me.row];
        let Be = (fE(ee) - BE(Pe)) / 2;
        for (let fe = 0; fe < Me.col; fe++) Be += Pe[fe].width;
        return Be + Pe[Me.col].width / 2
      },
      NE = (ee, Me, Pe) => {
        let Be = 0,
          fe = 1 / 0;
        for (let Ee = 0; Ee < ee[Me].length; Ee++) {
          const Ne = Math.abs(EE(ee, {
            row: Me,
            col: Ee
          }) - Pe);
          Ne < fe - 1e-9 && (Be = Ee, fe = Ne)
        }
        return Be
      },
      QE = (ee, Me) => {
        const Pe = Math.max(0, Math.min(ee.length - 1, Me.row));
        return {
          row: Pe,
          col: Math.max(0, Math.min(ee[Pe].length - 1, Me.col))
        }
      },
      FE = (ee, Me, Pe) => "once" === ee && Me - Pe <= 400 ? "caps" : "off" === ee ? "once" : "off",
      gE = (ee, Me) => "once" === ee && (ee => ee.toLowerCase() !== ee.toUpperCase())(Me) ? "off" : ee,
      UE = (ee, Me, Pe) => {
        if ("symbols" === Me || "off" === Pe) return ee;
        const Be = ee.toUpperCase();
        return 1 === Be.length ? Be : ee
      };
    var KE = Pe(10091),
      kE = Pe(10224);
    const iE = {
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
      dE = ["JN", "nameTag"],
      mE = ee => {
        const Me = ee.target instanceof HTMLTextAreaElement && !dE.includes(ee.kind);
        return PE(ee.page, "chat" === ee.kind ? kE.e.length : 0, Me)
      },
      OE = ee => {
        const Me = ee.getBoundingClientRect(),
          Pe = window.innerHeight,
          Be = Me.top + Me.height / 2 < Pe / 2 ? "bottom" : "top",
          fe = "bottom" === Be ? Pe - Me.bottom - 6 : Me.top - 6;
        return {
          placement: Be,
          maxHeightPx: Math.min(.46 * Pe, Math.max(.3 * Pe, fe))
        }
      },
      RE = ee => {
        (0, AP.k)(ee) ? (0, AP.d)().close(): (tB.noteChosenStop(ee), ee.blur())
      };
    class uE {
      constructor(ee) {
        this.host = ee, this.lastShiftPressMs = -1 / 0, this.phraseTexts = [], this.phrasesFill = !1
      }
      setPhraseRow(ee, Me) {
        this.phraseTexts = ee, this.phrasesFill = Me
      }
      pressKey(ee) {
        const Me = this.host.getState(),
          Pe = mE(Me),
          Be = Pe[ee.row][ee.col];
        this.host.setState({
          ...Me,
          focus: ee,
          preferredX: EE(Pe, ee)
        }), "char" === Be.type ? this.typeChar(Be.char) : "command" === Be.type ? this.runCommand(Be.command) : this.sendPhrase(Be.phraseIndex)
      }
      runCommand(ee) {
        const Me = this.host.getState();
        switch (ee) {
          case "backspace":
            (0, pe.b)(Me.target);
            break;
          case "space":
            (0, pe.f)(Me.target, " ");
            break;
          case "newline":
            (0, pe.f)(Me.target, "\n");
            break;
          case "caretLeft":
            (0, pe.i)(Me.target, -1);
            break;
          case "caretRight":
            (0, pe.i)(Me.target, 1);
            break;
          case "shift": {
            const ee = performance.now();
            this.host.setState({
              ...Me,
              shift: FE(Me.shift, ee, this.lastShiftPressMs)
            }), this.lastShiftPressMs = ee;
            break
          }
          case "page":
          case "otherPage": {
            const Pe = ME(Me.page, Me.accentsFirst)[ee];
            this.host.setState({
              ...Me,
              page: Pe,
              focus: QE(mE({
                ...Me,
                page: Pe
              }), Me.focus)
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
            (0, AP.k)(Me.target) && (0, AP.d)().selectNextChannel()
        }
      }
      submit() {
        var ee, Me;
        const {
          target: Pe
        } = this.host.getState();
        this.host.hide(), (0, AP.k)(Pe) ? (0, AP.d)().submit() : (tB.noteChosenStop(Pe), null === (ee = (Me = (0, AP.g)(Pe)).submit) || void 0 === ee || ee.call(Me), document.activeElement === Pe && Pe.blur())
      }
      close() {
        const {
          target: ee
        } = this.host.getState();
        this.host.hide(), RE(ee)
      }
      typeChar(ee) {
        const {
          target: Me,
          page: Pe,
          shift: Be
        } = this.host.getState();
        (0, pe.f)(Me, UE(ee, Pe, Be)), this.host.setState({
          ...this.host.getState(),
          shift: gE(Be, ee)
        })
      }
      sendPhrase(ee) {
        if (this.phrasesFill) {
          const {
            target: Me
          } = this.host.getState(), Pe = this.phraseTexts[ee];
          Pe && (Me.setSelectionRange(0, Me.value.length), (0, pe.f)(Me, Pe))
        } else kE.g.claim(performance.now()) && (this.host.hide(), (0, AP.d)().sendLine(this.phraseTexts[ee]))
      }
    }
    var ZE = Pe(10115);
    const SE = {
        initialDelayMs: 380,
        intervalMs: 85
      },
      rE = {
        initialDelayMs: 400,
        intervalMs: 55
      };
    class IE {
      constructor(ee, Me) {
        this.host = ee, this.editor = Me, this.lastDirection = null, this.navRepeat = new de.c((0, me.b)(SE)), this.commandRepeats = new Map(Hf.filter((ee => {
          let {
            repeats: Me
          } = ee;
          return Me
        })).map((ee => {
          let {
            command: Me
          } = ee;
          return [Me, (0, me.b)(rE)]
        })))
      }
      reset() {
        this.navRepeat.reset();
        for (const ee of this.commandRepeats.values()) ee.reset()
      }
      onVisibleFrame(ee) {
        const Me = performance.now();
        for (const {
            command: fe,
            action: Ee
          }
          of Hf) {
          const Pe = (0, Ue.k)(Ee),
            Be = this.commandRepeats.get(fe);
          if ((Be ? Be.update(ee.isHeld(Pe), Me) : ee.wasPressed(Pe)) && (this.editor.runCommand(fe), !this.host.getState().visible)) return
        }
        if (ee.wasPressed((0, Ue.k)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
        const Pe = this.readNavDirection(ee);
        this.lastDirection = Pe;
        const Be = this.navRepeat.update(Pe, Me);
        Be && this.navigate(Be)
      }
      onHiddenFrame(ee, Me) {
        var Pe;
        if (ee.wasPressed((0, Ue.k)("keyboardClose"))) return void RE(Me);
        const Be = (0, Ue.k)("keyboardType");
        if (ee.wasPressed(Be)) return Ke.c.consumeButton(Be), void this.host.open(Me);
        const fe = this.readNavDirection(ee),
          Ee = null !== fe && fe !== this.lastDirection;
        if (this.lastDirection = fe, !Ee || (0, AP.k)(Me)) return;
        const Ne = (null === (Pe = UB()) || void 0 === Pe ? void 0 : Pe.root.contains(Me)) || null !== Me.closest(".EntireInventoryWrapper");
        RE(Me), Ne && Ke.c.handOffHeldInput()
      }
      navigate(ee) {
        const Me = this.host.getState();
        if ("Up" === ee && 0 === Me.focus.row && "chat" === Me.kind) return (0, AP.d)().stepHistory(), void this.host.setState({
          ...Me
        });
        const Pe = ((ee, Me, Pe, Be) => {
          if ("Left" === Pe || "Right" === Pe) {
            const Be = ee[Me.row].length,
              fe = (Me.col + ("Right" === Pe ? 1 : -1) + Be) % Be,
              Ee = {
                row: Me.row,
                col: fe
              };
            return {
              pos: Ee,
              preferredX: EE(ee, Ee)
            }
          }
          const fe = (Me.row + ("Down" === Pe ? 1 : -1) + ee.length) % ee.length;
          return {
            pos: {
              row: fe,
              col: NE(ee, fe, Be)
            },
            preferredX: Be
          }
        })(mE(Me), Me.focus, ee, Me.preferredX);
        this.host.setState({
          ...Me,
          focus: Pe.pos,
          preferredX: Pe.preferredX
        })
      }
      readNavDirection(ee) {
        for (const Me of de.u)
          if (ee.isHeld(Me)) return Me;
        return (0, de.X)((0, de.h)(ee.leftStick, (0, ke.i)().moveDeadzone))
      }
    }
    const DE = ["Up", "Down", "Left", "Right"],
      bE = new Set(["CapsLock", "Control", "Fn", "FnLock", "Hyper", "NumLock", "ScrollLock", "Shift", "Super"]);
    const vE = new class {
      constructor() {
        this.state = iE, this.listeners = new Set, this.ownedField = null, this.pendingChatInput = null, this.pendingChatTimeout = 0, this.savedInputMode = null, this.editor = new uE(this), this.padInput = new IE(this, this.editor)
      }
      getState() {
        return this.state
      }
      setState(ee) {
        const Me = ee.visible !== this.state.visible;
        this.state = ee;
        for (const Pe of this.listeners) Pe();
        Me && ge.i.cU(ZE.e, ee.visible)
      }
      subscribe(ee) {
        return this.listeners.add(ee), () => {
          this.listeners.delete(ee)
        }
      }
      install() {
        const ee = Ke.c.register({
            name: "keyboard",
            isActive: () => this.state.visible || (0, pe.h)(document.activeElement),
            onFrame: ee => {
              this.onFrame(ee)
            },
            onDeactivate: () => {
              this.padInput.reset()
            },
            wakePressActs: ee => DE.includes(ee) || !this.state.visible && ee === (0, Ue.k)("keyboardType")
          }),
          Me = ee => {
            const Me = ee.target;
            (0, pe.h)(Me) && (Me === this.pendingChatInput || (0, ie.l)() ? this.open(Me) : this.state.visible && Me !== this.state.target && (this.ownedField = null, this.hide()))
          },
          Pe = () => {
            setTimeout((() => {
              this.releaseLostField()
            }), 0)
          },
          Be = ee => {
            ee.isTrusted && this.state.visible && (ee => !ee.repeat && !bE.has(ee.key) && !(0, KE.e)(ee.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(ee.key))(ee) && this.hide()
          },
          fe = () => {
            this.state.visible && this.setState({
              ...this.state,
              ...OE(this.state.target)
            })
          };
        document.addEventListener("focusin", Me, !0), document.addEventListener("focusout", Pe, !0), window.addEventListener("keydown", Be, !0), window.addEventListener("resize", fe);
        const Ee = ge.i.subscribe(Jf.d, (() => {
            this.openChat()
          })),
          Ne = ge.i.subscribe(ZE.h, (ee => {
            this.openForField(ee)
          }));
        return () => {
          ee(), document.removeEventListener("focusin", Me, !0), document.removeEventListener("focusout", Pe, !0), window.removeEventListener("keydown", Be, !0), window.removeEventListener("resize", fe), ge.i.unsubscribe(Ee), ge.i.unsubscribe(Ne), this.clearPendingChat(), this.hide(), this.ownedField = null
        }
      }
      openChat() {
        const ee = (0, AP.d)();
        ee ? document.activeElement !== ee.input ? (this.clearPendingChat(), this.pendingChatInput = ee.input, this.pendingChatTimeout = window.setTimeout((() => {
          this.pendingChatInput = null
        }), 250), ee.open()) : this.open(ee.input) : console.warn("controllerOpenChat with no chat mounted")
      }
      openForField(ee) {
        (0, pe.h)(ee) ? (document.activeElement !== ee && ee.focus(), document.activeElement === ee && this.open(ee)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", ee)
      }
      open(ee) {
        var Me;
        if (this.clearPendingChat(), this.ownedField = ee, this.state.visible && this.state.target === ee) return;
        this.restoreInputMode(), (0, pe.j)(ee), this.savedInputMode = ee.getAttribute("inputmode"), ee.setAttribute("inputmode", "none");
        const Pe = {
          ...iE,
          visible: !0,
          target: ee,
          kind: (0, AP.k)(ee) ? "chat" : null !== (Me = (0, AP.g)(ee).kind) && void 0 !== Me ? Me : null,
          accentsFirst: (Be = uf.e.get().getCurrentLanguageCode(), eE.has(Be)),
          ...OE(ee)
        };
        var Be;
        const fe = mE(Pe),
          Ee = ((ee, Me) => {
            for (let Pe = 0; Pe < ee.length; Pe++) {
              const Be = ee[Pe].findIndex((ee => "char" === ee.type && ee.char === Me));
              if (-1 !== Be) return {
                row: Pe,
                col: Be
              }
            }
            return null
          })(fe, "q");
        this.padInput.reset(), this.setState({
          ...Pe,
          focus: Ee,
          preferredX: EE(fe, Ee)
        })
      }
      hide() {
        this.state.visible && (this.restoreInputMode(), this.padInput.reset(), this.setState(iE))
      }
      onFrame(ee) {
        if (this.releaseLostField()) return;
        const Me = document.activeElement;
        this.state.visible ? this.padInput.onVisibleFrame(ee) : (0, pe.h)(Me) && this.padInput.onHiddenFrame(ee, Me)
      }
      releaseLostField() {
        const ee = this.ownedField;
        return !(null === ee || ee.isConnected && document.activeElement === ee) && (this.ownedField = null, this.hide(), !0)
      }
      clearPendingChat() {
        window.clearTimeout(this.pendingChatTimeout), this.pendingChatInput = null
      }
      restoreInputMode() {
        const {
          target: ee
        } = this.state;
        ee && (null === this.savedInputMode ? ee.removeAttribute("inputmode") : ee.setAttribute("inputmode", this.savedInputMode), this.savedInputMode = null)
      }
    };
    var nE = Pe(10232),
      AE = Pe(3986);
    const aE = new Map(Hf.map((ee => {
        let {
          command: Me,
          action: Pe
        } = ee;
        return [Me, Pe]
      }))),
      oE = {
        letters: "ABC",
        accents: "\xe0\xe9",
        symbols: "&123"
      },
      wE = {
        chat: "controller:keyboardTargetChat",
        sign: "controller:keyboardTargetSign",
        nameTag: "controller:keyboardTargetNameTag",
        book: "controller:keyboardTargetBook",
        JN: "controller:keyboardTargetBookTitle"
      },
      JE = ee => {
        const Me = (() => {
          const [, ee] = (0, Ve.useReducer)((ee => ee + 1), 0);
          return ee
        })();
        (0, Ve.useEffect)((() => {
          if (!ee) return;
          const Pe = ["input", "select", "selectionchange", "keyup", "pointerup"];
          for (const fe of Pe) ee.addEventListener(fe, Me);
          document.addEventListener("selectionchange", Me);
          const Be = new MutationObserver(Me);
          return Be.observe(ee, {
            attributeFilter: ["placeholder"]
          }), () => {
            Be.disconnect();
            for (const Be of Pe) ee.removeEventListener(Be, Me);
            document.removeEventListener("selectionchange", Me)
          }
        }), [ee, Me])
      },
      XE = ee => {
        ee.preventDefault()
      },
      lE = ee => {
        "mouse" !== ee.pointerType && ee.preventDefault()
      },
      GE = () => {
        var ee;
        const {
          t: Me
        } = (0, fe.A)(), Pe = (() => {
          const [ee, Me] = (0, Ve.useState)(vE.getState());
          return (0, Ve.useEffect)((() => vE.subscribe((() => {
            Me(vE.getState())
          }))), []), ee
        })(), Be = (0, ie.C)(), Ee = (0, Ve.useRef)(null);
        (0, ke.p)(), (0, ie.E)(), (0, Ve.useEffect)((() => {
          const ee = vE.install(),
            Me = null;
          return () => {
            ee(), null === Me || void 0 === Me || Me()
          }
        }), []);
        const Ne = (0, nE.u)(),
          Qe = Pe.visible && "chat" === Pe.kind ? Pe.target : null;
        JE(Qe);
        const Fe = null !== (ee = null === Qe || void 0 === Qe ? void 0 : Qe.value) && void 0 !== ee ? ee : "",
          ge = (0, kE.c)(Fe, Fe.startsWith("/") ? (0, AE.i)() : [], kE.e.length),
          Ke = Fe.startsWith("/"),
          de = Ke ? kE.e.map(((ee, Me) => {
            var Pe;
            return null !== (Pe = ge[Me]) && void 0 !== Pe ? Pe : ""
          })) : Ne;
        if ((0, Ve.useEffect)((() => {
            vE.editor.setPhraseRow(de, Ke)
          })), (0, Ve.useEffect)((() => {
            const ee = Ee.current;
            if (ee) return ee.addEventListener("touchstart", XE, {
              passive: !1
            }), () => {
              ee.removeEventListener("touchstart", XE)
            }
          }), [Pe.visible]), !Pe.visible) return null;
        const me = mE(Pe),
          Oe = fE(me),
          Re = ee => "char" === ee.type ? UE(ee.char, Pe.page, Pe.shift) : "phrase" === ee.type ? de[ee.phraseIndex] : (ee => {
            switch (ee) {
              case "backspace":
                return "\u232b";
              case "shift":
                return "caps" === Pe.shift ? "\u21ea" : "\u21e7";
              case "page":
              case "otherPage":
                return oE[ME(Pe.page, Pe.accentsFirst)[ee]];
              case "space":
                return Me("controller:keyboardSpace");
              case "caretLeft":
                return "\u2190";
              case "caretRight":
                return "\u2192";
              case "newline":
                return "\u21b5";
              case "submit":
                return Me("chat" === Pe.kind ? "controller:keyboardSend" : "controller:keyboardDone");
              case "close":
                return "\u2715";
              case "channel":
                return "\u21c4"
            }
          })(ee.command),
          ue = ee => {
            vE.editor.pressKey(ee)
          };
        return (0, Ce.jsxs)("div", {
          ref: Ee,
          className: Le()(AP.o, "top" === Pe.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
            PadKeyboardMultiline: Pe.target instanceof HTMLTextAreaElement
          }),
          style: {
            "--pad-keyboard-rows": me.length,
            "--pad-keyboard-height": `${Pe.maxHeightPx}px`
          },
          onPointerDown: lE,
          onMouseDown: XE,
          children: [(0, Ce.jsx)(VE, {
            target: Pe.target,
            label: Pe.kind ? Me(wE[Pe.kind]) : Pe.target.placeholder || Me("controller:keyboardTargetText")
          }), (0, Ce.jsx)("div", {
            className: "PadKeyboardRows",
            children: me.map(((ee, Me) => (0, Ce.jsx)("div", {
              className: Le()("PadKeyboardRow", {
                PadKeyboardPhraseRow: "phrase" === ee[0].type
              }),
              children: ee.map(((ee, fe) => {
                const Ee = Be && Pe.focus.row === Me && Pe.focus.col === fe,
                  Ne = "command" === ee.type ? aE.get(ee.command) : void 0;
                return (0, Ce.jsx)("div", {
                  className: "PadKeyboardKeySlot",
                  style: {
                    width: ee.width / Oe * 100 + "%"
                  },
                  children: (0, Ce.jsxs)("div", {
                    className: Le()("PadKeyboardKey", {
                      PadKeyboardKeyFocused: Ee,
                      PadKeyboardKeyCommand: "command" === ee.type,
                      PadKeyboardKeyPhrase: "phrase" === ee.type,
                      PadKeyboardKeyActive: "command" === ee.type && "shift" === ee.command && "off" !== Pe.shift,
                      PadKeyboardKeySubmit: "command" === ee.type && "submit" === ee.command
                    }),
                    role: "button",
                    onClick: () => {
                      ue({
                        row: Me,
                        col: fe
                      })
                    },
                    onTouchEnd: ee => {
                      var Pe, Be;
                      ee.preventDefault(), Pe = ee.changedTouches[0], Be = ee.currentTarget.getBoundingClientRect(), Pe && Pe.clientX >= Be.left && Pe.clientX <= Be.right && Pe.clientY >= Be.top && Pe.clientY <= Be.bottom && ue({
                        row: Me,
                        col: fe
                      })
                    },
                    children: [(0, Ce.jsx)("span", {
                      className: "PadKeyboardKeyLabel",
                      children: Re(ee)
                    }), Be && Ne && (0, Ce.jsx)(Df, {
                      className: "PadKeyboardKeyGlyph",
                      glyph: (0, Ue.k)(Ne)
                    })]
                  })
                }, fe)
              }))
            }, Me)))
          })]
        })
      },
      VE = ee => {
        let {
          target: Me,
          label: Pe
        } = ee;
        JE(Me);
        const Be = (0, Ve.useRef)(null),
          fe = (0, Ve.useRef)(null),
          Ee = Me instanceof HTMLTextAreaElement;
        (0, Ve.useLayoutEffect)((() => {
          const ee = Be.current,
            Me = fe.current;
          Ee ? ee.scrollTop = Me.offsetTop - ee.clientHeight / 2 : ee.scrollLeft = Me.offsetLeft - ee.clientWidth / 2
        }));
        const {
          value: Ne,
          start: Qe,
          end: Fe
        } = (0, pe.l)(Me), ge = "password" === Me.type ? "\u2022".repeat(Ne.length) : Ne;
        return (0, Ce.jsxs)("div", {
          className: "PadKeyboardPreview",
          children: [(0, Ce.jsx)("div", {
            className: "PadKeyboardPreviewLabel SmallTextBold",
            children: Pe
          }), (0, Ce.jsxs)("div", {
            ref: Be,
            className: Le()("PadKeyboardPreviewText", {
              PadKeyboardPreviewMultiline: Ee
            }),
            children: [(0, Ce.jsx)("span", {
              children: ge.slice(0, Qe)
            }), (0, Ce.jsx)("span", {
              ref: fe,
              className: "PadKeyboardCaret"
            }), Qe !== Fe && (0, Ce.jsx)("span", {
              className: "PadKeyboardPreviewSelection",
              children: ge.slice(Qe, Fe)
            }), (0, Ce.jsx)("span", {
              children: ge.slice(Fe)
            }), 0 === ge.length && Me.placeholder && Me.placeholder !== Pe && (0, Ce.jsx)("span", {
              className: "PadKeyboardPreviewPlaceholder",
              children: Me.placeholder
            })]
          })]
        })
      };
    var yE = Pe(1646),
      LE = Pe(4869);
    const CE = function() {
        for (var ee = arguments.length, Me = new Array(ee), Pe = 0; Pe < ee; Pe++) Me[Pe] = arguments[Pe];
        return Me.map(Ue.k)
      },
      WE = (ee, Me) => {
        const Pe = HP(ee);
        return Pe ? [{
          glyphs: [Pe],
          labelKey: Me
        }] : []
      },
      YE = [".BottomMiddleElements", ".BottomLeftElements > *", ".BottomRightElements > *", ".MiddleTextBottom .MiddleText"],
      TE = "--pad-hint-bar-clearance",
      xE = "[data-pad-hint-bar-avoid]",
      HE = ee => {
        const Me = [];
        for (const Pe of ee)(0, he.s)(Pe) && Me.push(Pe.getBoundingClientRect());
        return Me
      },
      qE = ee => {
        if (!ee) return null;
        const Me = UB(),
          Pe = Me ? HE(((ee, Me) => {
            const Pe = ee.closest(xE);
            return Pe ? [Pe] : ("popup" === Me ? document : ee).querySelectorAll(xE)
          })(Me.root, Me.layer.kind)) : [],
          Be = !Me || Me.root.hasAttribute("data-pad-shows-hud");
        if (((0, LE.h)(null === Me || void 0 === Me ? void 0 : Me.layer.kind, (0, LE.i)()) || Be) && Pe.push(...HE(document.querySelectorAll(YE.join(",")))), 0 === Pe.length) return null;
        const {
          width: fe,
          height: Ee
        } = ee.getBoundingClientRect(), Ne = window.innerHeight - 8, Qe = (0, LE.n)(Ne, {
          width: fe,
          height: Ee
        }, window.innerWidth / 2, Pe, 8);
        return Qe === Ne ? null : Math.round(window.innerHeight - Qe)
      },
      zE = ee => {
        const Me = document.documentElement.style,
          Pe = ee ? `${Math.round(window.innerHeight-ee.getBoundingClientRect().top)}px` : "";
        Me.getPropertyValue(TE) !== Pe && (Pe ? Me.setProperty(TE, Pe) : Me.removeProperty(TE))
      },
      pE = () => {
        const {
          t: ee
        } = (0, fe.A)(), {
          hideButtonHints: Me
        } = (0, ke.p)(), Pe = (0, ie.C)(), [Be, Ee] = (0, Ve.useState)(!1), [Ne, ge] = (0, Ve.useState)([]), [me, Oe] = (0, Ve.useState)(null), Re = (0, Ve.useRef)(null), ue = (0, Ve.useRef)(null);
        (0, Rf.h)(ZE.e, (ee => {
          Ee(ee)
        })), (0, Rf.h)(LE.j, (() => {
          var ee;
          null === (ee = ue.current) || void 0 === ee || ee.call(ue)
        }));
        const Ze = Pe && !Me && !Be;
        return (0, Ve.useEffect)((() => {
          if (!Ze) return;
          let ee = null;
          const Me = () => {
            const Me = (() => {
                var ee;
                const Me = Ke.c.getActiveConsumerName(),
                  Pe = (0, LE.f)();
                if (Pe) {
                  const ee = (0, Ue.k)(Pe),
                    Me = "emoteWheel" === Pe && "wheel" === (0, ke.i)().emoteButton || !(0, de.C)(Ke.c.getLastFrame().values, ee) ? {
                      glyphs: CE("menuConfirm"),
                      labelKey: "controller:menusSelect"
                    } : {
                      glyphs: [ee],
                      labelKey: "controller:wheelReleaseToPick"
                    };
                  return [{
                    glyphs: [(0, Ue.B)(ee)],
                    labelKey: "controller:wheelChoose"
                  }, Me, {
                    glyphs: CE("menuBack"),
                    labelKey: "controller:wheelClose"
                  }]
                }
                const Be = UB();
                if (!Be || "focus" !== Me && "cursor" !== Me) return (0, LE.e)(Ue.k);
                const fe = [],
                  Ee = {
                    glyphs: CE("menuBack"),
                    labelKey: "controller:menusBack"
                  },
                  Ne = (0, He.v)(Be.root),
                  Qe = Ne ? !(0, he.x)(Ne) : Boolean(Be.layer.close),
                  ge = !Ne && Be.layer.closeLabelKey ? Be.layer.closeLabelKey : Ee.labelKey,
                  ie = Qe ? [{
                    ...Ee,
                    labelKey: ge
                  }] : [],
                  me = wP(Be.layer.kind) ? [{
                    glyphs: CE("chat"),
                    labelKey: "controller:menusQuickChat"
                  }] : [];
                if ("cursor" === Me) return fe.push({
                  glyphs: CE("menuConfirm"),
                  labelKey: "controller:menusClick"
                }), fe.push({
                  glyphs: CE("menuSecondary"),
                  labelKey: "controller:menusRightClick"
                }), fe.push(...ie), fe.push(...me), fe.push({
                  glyphs: ["RightStick"],
                  labelKey: "controller:menusScroll"
                }), vB() && fe.push({
                  glyphs: CE("menuToggleCursor"),
                  labelKey: "controller:menusFocusMode"
                }), fe;
                const Oe = tB.getFocused();
                Oe && (0, wB.c)(Oe) ? fe.push({
                  glyphs: ["Left", "Right"],
                  labelKey: "controller:menusAdjust"
                }) : Oe && (0, He.C)(Oe) ? fe.push({
                  glyphs: [],
                  labelKey: "controller:menusUseMouse"
                }) : fe.push({
                  glyphs: CE("menuConfirm"),
                  labelKey: "controller:menusSelect"
                });
                const Re = Oe ? null === (ee = kP(Oe)) || void 0 === ee ? void 0 : ee.dataset.padSecondary : void 0;
                Re && fe.push({
                  glyphs: CE("menuSecondary"),
                  labelKey: Re
                }), fe.push(...null !== Oe && void 0 !== Oe && Oe.closest("[data-pad-friends-column]") ? [Ee] : ie), fe.push(...me);
                const ue = "home" === Be.layer.kind;
                pP(Be.root) || !VP(Be.root) && !cP(Be) ? ue && fe.push({
                  glyphs: CE("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusRows"
                }) : fe.push({
                  glyphs: CE("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusTabs"
                }), ue && (fe.push(...WE("inventory", "controller:menusFriends")), Re || fe.push({
                  glyphs: CE("menuSecondary"),
                  labelKey: "controller:menusSearch"
                }), fe.push(...WE("pause", "controller:menusSettings")), fe.push(...WE("leaderboard", "controller:menusNotifications")));
                const Ze = Fe.d.get("openEverythingMenuName");
                return "inGame" === Fe.d.get("gameState") && "popup" !== Be.layer.kind && null !== Ze && ((0, FP.m)(Ze) ? fe.push(...WE("leaderboard", "controller:menusClose")) : Ze !== QP.r.LOBBY_LEADERBOARD && fe.push(...WE("leaderboard", "controller:menusLobby"))), fe.push({
                  glyphs: CE("menuToggleCursor"),
                  labelKey: "controller:menusCursorMode"
                }), fe
              })(),
              Pe = qE(Re.current),
              Be = ((ee, Me) => `${ee.map((ee=>`${ee.glyphs.join("+")}:${ee.labelKey}`)).join("|")}@${Me}`)(Me, Pe);
            Be !== ee && (ee = Be, (0, Qe.unstable_batchedUpdates)((() => {
              ge(Me), Oe(Pe)
            }))), zE(Re.current)
          };
          Me(), ue.current = Me;
          const Pe = requestAnimationFrame(Me),
            Be = setInterval(Me, 150);
          return () => {
            ue.current = null, cancelAnimationFrame(Pe), clearInterval(Be), zE(null)
          }
        }), [Ze]), (0, Ve.useLayoutEffect)((() => {
          if (!Ze) return;
          if (0 === Ne.length) return void zE(null);
          const ee = qE(Re.current);
          ee === me ? zE(Re.current) : Oe(ee)
        }), [Ze, Ne, me]), Ze && 0 !== Ne.length ? (0, Ce.jsx)("div", {
          ref: Re,
          className: "PadButtonHintBar SmallTextBold",
          style: null === me ? void 0 : {
            bottom: me
          },
          "aria-hidden": !0,
          children: Ne.map((Me => (0, Ce.jsxs)("div", {
            className: "PadButtonHint",
            children: [Me.glyphs.map((ee => (0, Ce.jsx)(Df, {
              glyph: ee,
              className: "PadButtonHintGlyph"
            }, ee))), (0, Ce.jsx)("span", {
              children: ee(Me.labelKey)
            })]
          }, Me.labelKey)))
        }) : null
      };
    var cE = Pe(2041);
    const jE = [he.d, "label", "[data-pad-slider]"].join(","),
      sE = "data-pad-cursor-probe",
      hE = ee => {
        var Me;
        const Pe = (ee => {
          const Me = [];
          for (let Be = ee; Be && Be !== document.body && Be !== document.documentElement && (Me.push(Be), !(Me.length > 8)); Be = Be.parentElement);
          const Pe = document.documentElement.classList.contains(ie.s) ? Me[Me.length - 1] : void 0;
          null === Pe || void 0 === Pe || Pe.setAttribute(sE, "");
          try {
            return Me.map((ee => ({
              element: ee,
              cursor: getComputedStyle(ee).cursor
            })))
          } finally {
            null === Pe || void 0 === Pe || Pe.removeAttribute(sE)
          }
        })(ee);
        if ("pointer" !== (null === (Me = Pe[0]) || void 0 === Me ? void 0 : Me.cursor)) return null;
        let Be = 0;
        for (; Be + 1 < Pe.length && "pointer" === Pe[Be + 1].cursor;) Be++;
        return Pe[Be].element
      },
      tE = (ee, Me, Pe, Be) => {
        const fe = Be.root.contains(ee) ? Be.root : null;
        for (let Ee = ee; Ee && Ee !== document.body && Ee !== document.documentElement; Ee = Ee.parentElement) {
          if (Ee instanceof HTMLElement && ne(Ee, Me) && Je(Ee, Me, Pe)) return Ee;
          if (Ee === fe) break
        }
        return "home" === Be.layer.kind || "gamePage" === Be.layer.kind ? ((ee, Me) => {
          const Pe = document.scrollingElement;
          return Pe instanceof HTMLElement && ![document.documentElement, document.body].some((Me => {
            const Pe = getComputedStyle(Me),
              Be = "y" === ee ? Pe.overflowY : Pe.overflowX;
            return "hidden" === Be || "clip" === Be
          })) && Je(Pe, ee, Me) ? Pe : null
        })(Me, Pe) : null
      };
    const eN = new class {
        constructor() {
          this.state = {
            x: 0,
            y: 0,
            speedRamp: 0
          }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this.confirmRepeat = (0, me.b)(de.q), this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.layerRoot = null, this.layerOrder = 0, this.layerPoints = new WeakMap, this.page = null, this.pendingPageStart = null
        }
        install() {
          const ee = Ke.c.register({
              name: "cursor",
              isActive: () => "cursor" === nB(),
              onFrame: ee => {
                this.onFrame(ee)
              },
              onDeactivate: () => {
                this.deactivate()
              },
              wakePressActs: ee => (0, Ke.d)(ee) || ee === (0, Ue.k)("menuConfirm") && (0, He.E)((0, ie.e)())
            }),
            Me = (0, PB.p)((ee => {
              const Me = ee.getRoot();
              Me && this.layerPoints.delete(Me), Me === this.layerRoot && (this.layerRoot = null)
            })),
            Pe = ge.i.subscribe("appManagerUpdated|activeInputDevice", (ee => {
              "gamepad" !== ee && this.active && !this.hidden && this.hide()
            }));
          return () => {
            ee(), Me(), ge.i.unsubscribe(Pe), this.deactivate()
          }
        }
        getHighlighted() {
          return this.isVisible() ? this.interactive : null
        }
        isVisible() {
          return this.active && !this.hidden && (0, ie.l)()
        }
        getPoint() {
          return {
            x: this.state.x,
            y: this.state.y
          }
        }
        hide() {
          this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.cU()
        }
        activate(ee) {
          this.active = !0, this.hidden = !1;
          const Me = IB();
          !Me || Me.root && Me.root !== ee.root ? this.jumpTo(this.hasPosition ? this.getPoint() : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          }) : (this.setLayer(ee), this.jumpTo(Me.point))
        }
        jumpTo(ee) {
          this.state = {
            x: ee.x,
            y: ee.y,
            speedRamp: 0
          }, this.hasPosition = !0, this.lastHitTestMs = -1 / 0
        }
        deactivate() {
          this.active && (this.active = !1, this.page = null, this.pendingPageStart = null, this.cancelPress(), this.clearHover(), this.draggedSlider = null, this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.cU())
        }
        onFrame(ee) {
          const Me = UB();
          if (!Me) return;
          if (this.active || this.activate(Me), this.followPage(Me)) return;
          this.followLayer(Me);
          const Pe = ee.wokeDevice ? (0, ie.e)() : null;
          if (Pe && this.jumpTo(Pe), !(0, ie.l)()) return void this.hide();
          const Be = (0, Ue.k)("menuToggleCursor");
          if (ee.wasPressed(Be)) return Ke.c.consumeButton(Be), void rB(this.getHandoff(null));
          if (this.handBackToFocus(ee)) return;
          const fe = (0, Ue.k)("menuConfirm"),
            Ee = (0, Ue.k)("menuSecondary");
          if (ee.wasPressed((0, Ue.k)("menuBack"))) return (0, He.i)(Me.root) || (0, He.c)(Me.root) || KB(), void this.cU();
          if (hP(null, ee, Me)) return ee.wasReleased(fe) && this.press && (this.updateHit(!1), this.updateConfirm(ee, fe)), void this.cU();
          if (document.pointerLockElement) return void this.hide();
          const Ne = AB() ? {
              x: 0,
              y: 0
            } : (ee => {
              const Me = (ee, Me) => (ee ? 1 : 0) - (Me ? 1 : 0);
              return {
                x: Me(ee.isHeld("Right"), ee.isHeld("Left")),
                y: Me(ee.isHeld("Down"), ee.isHeld("Up"))
              }
            })(ee),
            Qe = (0, ke.i)().moveDeadzone,
            Fe = ((ee, Me) => {
              const Pe = (0, de.h)(ee, Se(Me));
              return Math.hypot(Pe.x, Pe.y)
            })(ee.leftStick, Qe) > 0 || 0 !== Ne.x || 0 !== Ne.y;
          if (this.hidden) {
            const Me = ee.wasPressed(fe),
              Pe = ee.wasPressed(Ee);
            if (!Fe && !De(ee.rightStick) && !Me && !Pe && !ee.wokeDevice) return void this.cU();
            if (this.hidden = !1, this.updateHit(!1), Me || Pe) return Me && (this.press = {
              kind: "ignored"
            }, ee.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.cU()
          }
          this.movePendingPageStart(Fe);
          const ge = this.getPoint();
          this.state = Ie(this.state, {
            stick: ee.leftStick,
            moveDeadzone: Qe,
            dpad: Ne,
            dtMs: ee.dtMs,
            cursorSpeedPercent: (0, ke.i)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: this.getAssistContext()
          });
          const me = this.state.x !== ge.x || this.state.y !== ge.y,
            Oe = [fe, Ee].some((Me => ee.wasPressed(Me) || ee.wasReleased(Me)));
          (me || Oe || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(me), this.updateConfirm(ee, fe), this.updateSecondary(ee, Ee), this.updateScroll(ee, Me), this.cU()
        }
        followPage(ee) {
          const Me = "home" === ee.layer.kind || "gamePage" === ee.layer.kind,
            Pe = this.page;
          if (this.page = Me ? {
              key: (0, PB.u)(ee.layer),
              root: ee.root
            } : null, !this.page || !Pe || Pe.root !== ee.root || Pe.key === this.page.key) return !1;
          if (this.cancelPress(), this.secondaryArmed = !1, this.setLayer(ee), "hybrid" === SB()) return RB = null, mB = null, uB.lock(), !0;
          const {
            key: Be
          } = this.page;
          return this.pendingPageStart = {
            root: ee.root,
            key: Be,
            returning: tB.notePageEnteredByCursor(Be),
            enteredAtMs: performance.now()
          }, !1
        }
        movePendingPageStart(ee) {
          const Me = this.pendingPageStart;
          if (!Me) return;
          if (ee || Me.root !== this.layerRoot) return void(this.pendingPageStart = null);
          const Pe = Me.returning ? tB.recallStop(Me.root, Me.key) : null;
          if (!Pe && Me.returning && performance.now() - Me.enteredAtMs < 1e3) return;
          const Be = null !== Pe && void 0 !== Pe ? Pe : tB.pickInitial(Me.root, {
            includeDisabled: !0,
            waitForContent: !0,
            enteredAtMs: Me.enteredAtMs
          });
          Be && (this.pendingPageStart = null, this.jumpTo((0, He.y)(Be)))
        }
        setLayer(ee) {
          this.layerRoot = ee.root, this.layerOrder = ee.order
        }
        followLayer(ee) {
          var Me;
          if (ee.root === this.layerRoot) return;
          null !== (Me = this.layerRoot) && void 0 !== Me && Me.isConnected && this.layerPoints.set(this.layerRoot, this.getPoint()), this.cancelPress(), this.draggedSlider = null, this.secondaryArmed = !1;
          const Pe = this.layerPoints.get(ee.root),
            Be = Pe && ee.order <= this.layerOrder ? Pe : tB.getLayerStartPoint(ee.root);
          this.setLayer(ee), this.jumpTo(Be)
        }
        getHandoff(ee) {
          var Me;
          return {
            point: this.getPoint(),
            element: null !== (Me = this.interactive) && void 0 !== Me ? Me : this.findDraggedSliderNearby(),
            direction: ee
          }
        }
        findDraggedSliderNearby() {
          const ee = this.draggedSlider;
          if (null === ee || void 0 === ee || !ee.isConnected) return null;
          const Me = ee.getBoundingClientRect(),
            {
              y: Pe
            } = this.getPoint();
          return Pe >= Me.top - 40 && Pe <= Me.bottom + 40 ? ee : null
        }
        handBackToFocus(ee) {
          if (!AB()) return !1;
          const Me = de.u.find((Me => ee.wasPressed(Me)));
          return !!Me && (Pe = this.getHandoff(Me), RB = iB(Pe), mB = null, uB.lock(), Ke.c.handOffHeldInput(), !0);
          var Pe
        }
        getAssistContext() {
          const ee = this.interactive;
          if (null === ee || void 0 === ee || !ee.isConnected) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const Me = ee.getBoundingClientRect();
          if (Me.width > .4 * window.innerWidth || Me.height > .4 * window.innerHeight) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const Pe = (0, ke.i)().cursorMagnetism && !(0, cE.d)(ee) && !ee.closest("[data-pad-slider]"),
            Be = this.magnet && this.magnet !== ee && this.magnet.isConnected ? this.magnet.getBoundingClientRect() : Me;
          return {
            overInteractive: !0,
            magnetTarget: Pe ? {
              x: Be.left + Be.width / 2,
              y: Be.top + Be.height / 2
            } : null
          }
        }
        updateHit(ee) {
          this.lastHitTestMs = performance.now();
          const Me = this.getPoint(),
            Pe = document.elementFromPoint(Me.x, Me.y),
            Be = Pe && !(0, Re.q)(Pe) && (ee => {
              var Me;
              const Pe = UB();
              return !(Pe && !Pe.root.contains(ee) && !ee.closest(".tooltip-container")) || !(null !== (Me = document.getElementById("root")) && void 0 !== Me && Me.contains(ee))
            })(Pe) ? Pe : null;
          if (Be !== this.hit) return (0, He.o)(this.hit, Be, Me), this.hit = Be, void this.setInteractive(Be ? (ee => {
            const Me = ee.closest(jE);
            if (Me) {
              var Pe, Be;
              const ee = null !== (Pe = null === (Be = Me.parentElement) || void 0 === Be ? void 0 : Be.closest("[data-pad-focusable]")) && void 0 !== Pe ? Pe : Me;
              return (0, he.x)(ee) ? {
                element: null,
                magnet: null
              } : {
                element: ee,
                magnet: Me
              }
            }
            const fe = hE(ee);
            return {
              element: fe,
              magnet: fe
            }
          })(Be) : {
            element: null,
            magnet: null
          });
          ee && Be && (0, He.o)(Be, Be, Me)
        }
        setInteractive(ee) {
          let {
            element: Me,
            magnet: Pe
          } = ee;
          this.interactive = Me, this.magnet = Pe
        }
        clearHover() {
          this.hit && (0, He.o)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
            element: null,
            magnet: null
          })
        }
        beginPress() {
          const ee = this.hit;
          if (!ee || (0, He.C)(ee)) return {
            kind: "ignored"
          };
          const Me = (0, wB.c)(ee),
            Pe = ee.closest("[data-pad-slider]");
          return Me && Pe ? {
            kind: "slider",
            slider: Pe,
            adjuster: Me
          } : ((0, He.q)(ee, this.getPoint()), {
            kind: "pointer",
            target: ee
          })
        }
        applySliderFraction(ee) {
          var Me;
          const Pe = ee.slider.getBoundingClientRect(),
            Be = Pe.height > Pe.width,
            fe = null === (Me = ee.slider.querySelector("[data-pad-slider-handle]")) || void 0 === Me ? void 0 : Me.getBoundingClientRect(),
            Ee = fe ? Be ? fe.height : fe.width : 0,
            Ne = (Be ? Pe.height : Pe.width) - Ee;
          if (Ne <= 0) return;
          const Qe = Be ? Pe.bottom - Ee / 2 - this.state.y : this.state.x - Pe.left - Ee / 2;
          ee.adjuster.setFraction(Math.max(0, Math.min(1, Qe / Ne)))
        }
        updateConfirm(ee, Me) {
          ee.wasPressed(Me) && (this.press = ee.wokeDevice ? {
            kind: "ignored"
          } : this.beginPress(), this.draggedSlider = "slider" === this.press.kind ? this.press.slider : null, this.beginRepeat());
          const Pe = this.press;
          if (!Pe) return;
          if (ee.isHeld(Me)) return "slider" === Pe.kind && this.applySliderFraction(Pe), void this.updateRepeat();
          this.press = null;
          const Be = this.repeated;
          if (this.endRepeat(), !ee.wasReleased(Me)) return void this.endPressWithoutClick(Pe);
          const fe = this.getPoint(),
            Ee = this.hit;
          if ("slider" === Pe.kind && Pe.adjuster.endDrag(), "pointer" === Pe.kind) {
            const ee = null !== Ee && void 0 !== Ee ? Ee : Pe.target.isConnected ? Pe.target : null;
            ee && (0, He.u)(ee, fe);
            const Me = Ee && Pe.target.isConnected && !Be ? ((ee, Me) => {
              for (let Pe = ee; Pe; Pe = Pe.parentElement)
                if (Pe.contains(Me)) return Pe;
              return null
            })(Pe.target, Ee) : null;
            Me && (tB.noteCursorActivation(Me), (0, Re.h)(Me, new MouseEvent("click", (0, He.O)(fe, 0, 0))), (0, He.f)(Me), (0, He.M)(Me) && (0, He.I)(Me))
          }
        }
        beginRepeat() {
          var ee, Me, Pe;
          const Be = null !== (ee = null === (Me = this.hit) || void 0 === Me ? void 0 : Me.closest("[data-pad-repeat]")) && void 0 !== ee ? ee : null;
          this.repeatStop = Be, this.repeatKey = null !== (Pe = null === Be || void 0 === Be ? void 0 : Be.getAttribute("data-pad-repeat")) && void 0 !== Pe ? Pe : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
        }
        updateRepeat() {
          const ee = this.repeatStop;
          if (!ee) return;
          const Me = this.hit;
          ee.isConnected && !(0, he.x)(ee) && ee.getAttribute("data-pad-repeat") === this.repeatKey && Me && ee.contains(Me) ? ee.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, tB.noteCursorActivation(ee), (0, Re.h)(ee, new MouseEvent("click", (0, He.O)(this.getPoint(), 0, 0)))) : this.repeatStop = null
        }
        endRepeat() {
          this.repeatStop = null, this.repeated = !1
        }
        endPressWithoutClick(ee) {
          "slider" === ee.kind && ee.adjuster.endDrag(), "pointer" === ee.kind && ee.target.isConnected && (0, He.u)(ee.target, this.getPoint())
        }
        cancelPress() {
          this.endRepeat(), this.press && (this.endPressWithoutClick(this.press), this.press = null)
        }
        updateSecondary(ee, Me) {
          ee.wasPressed(Me) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !ee.isHeld(Me) && (this.secondaryArmed = !1, ee.wasReleased(Me) && this.hit && (0, He.k)(this.hit, this.getPoint(), 2))
        }
        updateScroll(ee, Me) {
          const Pe = be(ee.rightStick, ee.dtMs);
          if (0 === Pe.x && 0 === Pe.y) return void(this.scrollRemainder = {
            x: 0,
            y: 0
          });
          this.scrollRemainder = {
            x: this.scrollRemainder.x + Pe.x,
            y: this.scrollRemainder.y + Pe.y
          };
          const Be = Math.trunc(this.scrollRemainder.x),
            fe = Math.trunc(this.scrollRemainder.y);
          this.scrollRemainder = {
            x: this.scrollRemainder.x - Be,
            y: this.scrollRemainder.y - fe
          };
          const Ee = this.hit;
          if (!Ee) return;
          let Ne = !1;
          if (0 !== fe) {
            const ee = tE(Ee, "y", fe > 0 ? 1 : -1, Me);
            ee && (ee.scrollBy({
              top: fe,
              behavior: "instant"
            }), Ne = !0)
          }
          if (0 !== Be) {
            const ee = tE(Ee, "x", Be > 0 ? 1 : -1, Me);
            ee && (ee.scrollBy({
              left: Be,
              behavior: "instant"
            }), Ne = !0)
          }
          Ne && (this.lastHitTestMs = -1 / 0)
        }
        cU() {
          ze.set({
            x: this.state.x,
            y: this.state.y,
            visible: this.isVisible(),
            pressed: null !== this.press && "ignored" !== this.press.kind
          })
        }
      },
      MN = () => {
        const ee = (0, Ve.useMemo)((() => new Te), []),
          Me = (0, ie.C)();
        return (0, Ve.useEffect)((() => {
          if (!Me) return;
          let Pe = 0,
            Be = {
              of: null,
              atMs: 0,
              list: []
            };
          const fe = document.getElementsByClassName(aB),
            Ee = ee => {
              for (const Me of [...fe]) Me !== ee && Me.classList.remove(aB)
            },
            Ne = () => {
              var Me;
              Pe = requestAnimationFrame(Ne);
              const fe = (() => {
                const ee = tB.getFocused();
                if (tB.isActive() && null !== ee && void 0 !== ee && ee.isConnected) return ee;
                const Me = eN.getHighlighted();
                return null !== Me && void 0 !== Me && Me.isConnected ? Me : null
              })();
              Ee(fe), fe && !fe.classList.contains(aB) && fe.classList.add(aB);
              const Qe = null !== (Me = null === fe || void 0 === fe ? void 0 : fe.closest("[data-pad-reticle-box]")) && void 0 !== Me ? Me : fe;
              ee.show(Qe ? ((ee, Me) => {
                let Pe = ee.left,
                  Be = ee.top,
                  fe = ee.right,
                  Ee = ee.bottom;
                for (const Ne of Me) {
                  if (!Ne) continue;
                  const ee = le(Ne);
                  Pe = Math.max(Pe, ee.left), Be = Math.max(Be, ee.top), fe = Math.min(fe, ee.right), Ee = Math.min(Ee, ee.bottom)
                }
                return fe <= Pe || Ee <= Be ? null : {
                  left: Pe,
                  top: Be,
                  width: fe - Pe,
                  height: Ee - Be
                }
              })(Qe.getBoundingClientRect(), (ee => {
                const Me = performance.now();
                return (Be.of !== ee || Me - Be.atMs > 500) && (Be = {
                  of: ee,
                  atMs: Me,
                  list: [Ae(ee, "y"), Ae(ee, "x")]
                }), Be.list
              })(Qe)) : null)
            };
          return Pe = requestAnimationFrame(Ne), () => {
            cancelAnimationFrame(Pe), Ee(null), ee.hide()
          }
        }), [Me, ee]), (0, Ce.jsx)(xe, {
          placer: ee,
          className: "PadFocusRing"
        })
      },
      PN = (ee, Me) => {
        ee.style.transform = `translate3d(${Me.x}px, ${Me.y}px, 0)`, ee.classList.toggle("Visible", Me.visible), ee.classList.toggle("Pressed", Me.pressed)
      },
      BN = () => {
        const ee = (0, Ve.useRef)(null);
        return (0, Ve.useEffect)((() => {
          const Me = ze.subscribe((Me => {
            ee.current && PN(ee.current, Me)
          }));
          return ee.current && PN(ee.current, ze.get()), Me
        }), []), (0, Ce.jsx)("div", {
          ref: ee,
          className: "PadCursorView",
          "aria-hidden": "true",
          children: (0, Ce.jsx)("div", {
            className: "PadCursorGlyph",
            children: "+"
          })
        })
      },
      fN = [{
        id: "google-consent",
        find: () => document.querySelector(".fc-consent-root"),
        startSelectors: [".fc-cta-do-not-consent", ".fc-cta-manage-options"]
      }],
      EN = "PadOverThirdParty",
      NN = new Set(fN.map((ee => ee.id))),
      QN = () => {
        const ee = fN.map((ee => {
            let {
              id: Me,
              find: Pe,
              startSelectors: Be
            } = ee;
            return (0, PB.s)({
              id: Me,
              kind: "popup",
              getRoot: () => {
                const ee = Pe(),
                  Me = ee ? ((ee, Me) => {
                    var Pe;
                    for (const Be of Me) {
                      const Me = ee.querySelector(Be);
                      if (Me) return Me
                    }
                    return null !== (Pe = [...ee.querySelectorAll("button")].find((ee => !ee.matches(".fc-cta-consent")))) && void 0 !== Pe ? Pe : null
                  })(ee, Be) : null;
                if (ee && Me && !Me.hasAttribute("data-pad-default-focus")) {
                  for (const Me of ee.querySelectorAll("[data-pad-default-focus]")) Me.removeAttribute("data-pad-default-focus");
                  for (const Me of ee.querySelectorAll("[data-pad-hint-bar-avoid]")) Me.removeAttribute("data-pad-hint-bar-avoid");
                  Me.setAttribute("data-pad-default-focus", ""), ((ee, Me) => {
                    let Pe = ee;
                    for (let Be = ee.parentElement; Be && Me.contains(Be) && !(Be.getBoundingClientRect().height >= window.innerHeight / 2); Be = Be.parentElement) Pe = Be;
                    return Pe
                  })(Me, ee).setAttribute("data-pad-hint-bar-avoid", "")
                }
                return ee
              },
              close: null,
              memoryKey: null
            })
          })),
          Me = document.documentElement,
          Pe = Ne.f.onFrame((() => {
            const ee = (0, ie.l)() ? UB() : null,
              Pe = !!ee && (Be = ee.layer, NN.has(Be.id));
            var Be;
            Me.classList.contains(EN) !== Pe && Me.classList.toggle(EN, Pe)
          }));
        return () => {
          for (const Me of ee) Me();
          Pe(), Me.classList.remove(EN)
        }
      },
      FN = "PadLargePointer",
      gN = () => {
        (0, Ve.useEffect)((() => {
          const ee = (0, Re.l)(document.body),
            Me = tB.install(),
            Pe = eN.install(),
            Be = QN();
          return () => {
            ee(), Me(), Pe(), Be()
          }
        }), []);
        const {
          largePointer: ee
        } = (0, ke.p)(), Me = (0, yE.u)() && ee;
        return (0, Ve.useEffect)((() => {
          if (Me) return document.documentElement.classList.add(FN), () => {
            document.documentElement.classList.remove(FN)
          }
        }), [Me]), (0, Qe.createPortal)((0, Ce.jsxs)(Ce.Fragment, {
          children: [(0, Ce.jsx)(pE, {}), (0, Ce.jsx)(MN, {}), (0, Ce.jsx)(BN, {})]
        }), document.body)
      };
    var UN = Pe(10234),
      KN = Pe(10260),
      kN = Pe(10250);
    Pe(10268);
    const iN = (ee, Me) => {
        const [Pe, Be] = (0, Ve.useState)(!1), [fe, Ee] = (0, Ve.useState)(null), Ne = (0, Ve.useRef)(null), Qe = (0, Ve.useCallback)((ee => {
          Ne.current = ee, Ee(ee)
        }), []), Fe = (0, Ve.useCallback)((() => {
          Be(!1), Qe(null)
        }), [Qe]), Ue = (0, Ve.useCallback)((() => {
          Be(!0)
        }), []), Ke = (0, Ve.useCallback)(((ee, Me) => {
          Qe((0, kN.A)(ee, Me, Ne.current))
        }), [Qe]);
        (0, Ve.useLayoutEffect)((() => (Me(Pe), (0, LE.t)(ee, Pe), ge.i.cU(LE.j), () => {
          Me(!1), (0, LE.t)(ee, !1), ge.i.cU(LE.j)
        })), [Pe, ee, Me]), (0, Rf.h)("appManagerUpdated|activeInputDevice", (ee => {
          "gamepad" !== ee && Fe()
        })), (0, Rf.h)("appManagerUpdated|gameState", (ee => {
          "inGame" !== ee && Fe()
        }));
        const ke = () => {
          (0, FP.s)() && Fe()
        };
        return (0, Rf.h)("appManagerUpdated|openEverythingMenuName", ke), (0, Rf.h)("appManagerUpdated|openInGameMenuName", ke), {
          open: Pe,
          picked: fe,
          pickedRef: Ne,
          show: Ue,
          aim: Ke,
          close: Fe
        }
      },
      dN = ee => {
        let {
          className: Me,
          slotCount: Pe,
          picked: Be,
          slotLabel: fe,
          renderSlot: Ee,
          centre: Ne
        } = ee;
        const Qe = Array.from({
          length: Pe
        }, ((ee, Me) => Me));
        return (0, Ce.jsx)("div", {
          className: Le()("EmoteWheelOverlay PadRadialWheel", Me),
          children: (0, Ce.jsxs)("div", {
            className: "EmoteWheel",
            style: {
              width: 2 * kN.o + "rem",
              height: 2 * kN.o + "rem"
            },
            children: [(0, Ce.jsxs)("svg", {
              className: "EmoteWheelSvg",
              viewBox: `0 0 ${kN.j} ${kN.j}`,
              children: [Qe.map((ee => (0, Ce.jsx)("path", {
                d: (0, kN.r)(ee, Pe, kN.e, kN.f, kN.i),
                className: Le()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: ee === Be
                }),
                "aria-label": fe(ee)
              }, ee))), (0, Ce.jsx)("circle", {
                className: "EmoteWheelOuterRing",
                cx: kN.e,
                cy: kN.e,
                r: kN.i
              }), (0, Ce.jsx)("circle", {
                className: "EmoteWheelInnerRing",
                cx: kN.e,
                cy: kN.e,
                r: kN.f
              }), null !== Be && (0, Ce.jsx)("path", {
                className: "EmoteWheelWedgeOutline",
                d: (0, kN.r)(Be, Pe, kN.e, kN.f, kN.i)
              })]
            }), Qe.map((ee => {
              const Me = (0, kN.v)(ee, Pe);
              return (0, Ce.jsx)("div", {
                className: Le()("PadRadialWheelSlot SmallTextBold", {
                  PadRadialWheelSlotPicked: ee === Be
                }),
                style: {
                  left: `calc(50% + ${kN.c*Math.cos(Me)}rem)`,
                  top: `calc(50% + ${kN.c*Math.sin(Me)}rem)`
                },
                "aria-hidden": !0,
                children: Ee(ee)
              }, ee)
            })), (0, Ce.jsx)("div", {
              className: "EmoteWheelHint SmallTextBold",
              children: Ne
            })]
          })
        })
      },
      mN = kE.e.length,
      ON = () => {
        const {
          t: ee
        } = (0, fe.A)(), Me = iN("chat", oP.r), Pe = (0, nE.u)();
        return (0, Rf.h)(oP.n, (() => {
          Me.open || (0, UN.h)() || (0, KN.p)() || "inGame" !== Fe.d.get("gameState") || (0, FP.s)() || !(0, AP.d)() || Me.show()
        })), (0, Rf.h)(oP.g, (ee => {
          Me.open && Me.aim(ee, mN)
        })), (0, Rf.h)(oP.l, (() => {
          var ee;
          if (!Me.open) return;
          const Be = Me.pickedRef.current;
          null !== Be ? kE.g.claim(performance.now()) && (Me.close(), null === (ee = (0, AP.d)()) || void 0 === ee || ee.sendLine(Pe[Be])) : Me.close()
        })), (0, Rf.h)(oP.i, Me.close), Me.open ? (0, Ce.jsx)(dN, {
          className: "QuickChatWheel",
          slotCount: mN,
          picked: Me.picked,
          slotLabel: ee => Pe[ee],
          renderSlot: ee => Pe[ee],
          centre: null !== Me.picked ? Pe[Me.picked] : ee("controller:quickChatPick")
        }) : null
      },
      RN = () => {
        const {
          t: ee
        } = (0, fe.A)(), Me = iN("actionButton", KN.t), [Pe, Be] = (0, Ve.useState)([]);
        if ((0, Rf.h)(KN.l, (ee => {
            Me.open || (0, UN.h)() || (0, oP.d)() || "inGame" !== Fe.d.get("gameState") || (0, FP.s)() || (Be(ee), Me.show())
          })), (0, Rf.h)(KN.b, (ee => {
            Me.open && Me.aim(ee, Pe.length)
          })), (0, Rf.h)(KN.h, (() => {
            if (!Me.open) return;
            const ee = Me.pickedRef.current;
            Me.close(), null !== ee && ge.i.cU(KN.n, Pe[ee])
          })), (0, Rf.h)(KN.e, Me.close), !Me.open) return null;
        const Ee = null !== Me.picked ? Pe[Me.picked] : null;
        return (0, Ce.jsx)(dN, {
          className: "ActionWheel",
          slotCount: Pe.length,
          picked: Me.picked,
          slotLabel: Me => {
            const Be = Pe[Me];
            return "reload" === Be.kind ? ee("controller:gameplayReload") : "customButton" === Be.kind ? Be.description || Be.icon : "touchButton" === Be.kind && "string" === typeof Be.label ? Be.label : ""
          },
          renderSlot: ee => (0, Ce.jsx)(vf, {
            action: Pe[ee]
          }),
          centre: Ee ? (0, Ce.jsx)(vf, {
            action: Ee
          }) : ee("controller:actionWheelPick")
        })
      };
    var uN = Pe(105);
    const ZN = () => ((0, Ve.useEffect)((() => {
        var ee, Me;
        const Pe = (0, Re.l)(document.getElementById("root")),
          Be = (0, ie.h)(),
          fe = (() => {
            const ee = [ge.i.subscribe(Mf.f, (() => {
                Ef("blockBreak")
              })), ge.i.subscribe("damagedByOtherPlayer", (() => {
                Ef("damage")
              })), ge.i.subscribe("yourAttackHit", (ee => {
                let {
                  hitSelf: Me
                } = ee;
                Me || Ef("hit")
              }))],
              Me = Ne.f.onActivePadChanged((ee => {
                ee && Ef("connect")
              }));
            return () => {
              for (const Me of ee) ge.i.unsubscribe(Me);
              Me()
            }
          })(),
          Ee = (() => {
            const ee = new Kf({
              getVisitId: Uf.getVisitSessionId,
              peekVisitId: Uf.peekVisitSessionId,
              readReportedVisitId: () => {
                const ee = gf.l.getItem(kf);
                return "string" === typeof ee ? ee : null
              },
              writeReportedVisitId: ee => {
                gf.l.setItem(kf, ee)
              },
              isPadActive: ie.l,
              getPadFamily: () => {
                var ee, Me;
                return null !== (ee = null === (Me = Ne.f.getActivePad()) || void 0 === Me ? void 0 : Me.family) && void 0 !== ee ? ee : null
              },
              canReport: Qf.isBloxdGa4Ready,
              getInputType: Ff.b,
              BK: Qf.logControllerUsedToGtag
            });
            let Me = 0,
              Pe = null;
            const Be = fe => {
                null === Pe && ("notReady" !== ee.check(fe) || null !== Pe || Me >= 20 || (Me++, Pe = setTimeout((() => {
                  Pe = null, Be(!1)
                }), 3e3)))
              },
              fe = ge.i.subscribe("appManagerUpdated|activeInputDevice", (() => {
                Be(!0)
              })),
              Ee = (0, Uf.onVisitStarted)((() => {
                Me = 0, Be(!0)
              }));
            return () => {
              ge.i.unsubscribe(fe), Ee(), null !== Pe && clearTimeout(Pe)
            }
          })(),
          Qe = Ne.f.onFrame(((ee, Me, Pe) => {
            const Be = (0, ie.q)(ee, Pe);
            Ke.c.dispatch(ee, Me, Be)
          }));
        let Ue = null !== (ee = null === (Me = Ne.f.getActivePad()) || void 0 === Me ? void 0 : Me.family) && void 0 !== ee ? ee : null;
        const de = Ne.f.onActivePadChanged((ee => {
            var Me, Pe;
            (Ke.c.reset(), (0, ie.w)(), ge.i.cU(Ne.d, ee), (null !== (Me = null === ee || void 0 === ee ? void 0 : ee.family) && void 0 !== Me ? Me : null) !== Ue) && (Ue = null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.family) && void 0 !== Pe ? Pe : null, ge.i.cU(ke.d, (0, ke.i)()));
            !ee && (0, ie.l)() && (0, ie.y)(Fe.d.get("isTouchScreen") ? "touch" : "keyboardMouse")
          })),
          me = () => {
            "visible" !== document.visibilityState && Ke.c.clear()
          },
          Oe = () => {
            Ke.c.clear()
          };
        document.addEventListener("visibilitychange", me), window.addEventListener("blur", Oe), Ne.f.start(), (0, Nf.j)();
        const ue = null;
        return () => {
          Pe(), Be(), fe(), Ee(), Qe(), de(), document.removeEventListener("visibilitychange", me), window.removeEventListener("blur", Oe), Ne.f.stop(), null === ue || void 0 === ue || ue()
        }
      }), []), (0, Ce.jsxs)("div", {
        className: "ControllerRoot",
        children: [(0, Ce.jsx)(Xf, {}), (0, Ce.jsx)(Tf, {}), (0, Ce.jsx)(xf, {}), (0, Ce.jsx)(GE, {}), (0, Ce.jsx)(gN, {}), (0, Ce.jsx)(ON, {}), (0, Ce.jsx)(RN, {})]
      })),
      SN = () => uN.featureFlags.useControllerSupport ? (0, Ce.jsx)(ZN, {}) : null;
    var rN = Pe(9637),
      IN = Pe(10271);
    const DN = new Set(Nf.g),
      bN = ee => `${IN.j}${(0,ke.l)()}/${ee}`,
      vN = ee => {
        if (!(0, IN.g)(ee)) return null;
        const [Me, Pe] = ee.slice(IN.j.length).split("/");
        return (0, rN.i)(Me) && DN.has(Pe) ? (0, Nf.f)(Me, Pe) : null
      };
    var nN = Pe(10273);
    const AN = () => {
        const {
          t: ee
        } = (0, fe.A)(), Me = (0, ie.C)(), {
          gameState: Pe,
          isUiHidden: Be
        } = (0, Fe.o)(["gameState", "isUiHidden"]), {
          hideButtonHints: Ee,
          sneakMode: Ne
        } = (0, ke.p)(), [Qe, ge] = (0, Ve.useState)(nN.e);
        return (0, Rf.h)(Jf.s, ge), Me && !Be && "inGame" === Pe && Qe ? (0, Ce.jsxs)("div", {
          className: "PadSneakChip SmallTextBold",
          children: [!Ee && (0, Ce.jsx)(Df, {
            glyph: (0, Ue.k)("toggle" === Ne ? "sneak" : "sneakToggle")
          }), (0, Ce.jsx)("span", {
            children: ee("controller:gameplaySneaking")
          })]
        }) : null
      },
      aN = 12,
      oN = ee => {
        let {
          trigger: Me,
          className: Pe,
          children: Be
        } = ee;
        const fe = (0, Ve.useRef)(null);
        return (0, Ve.useEffect)((() => {
          let ee = 0;
          const Pe = Ae(Me, "y"),
            Be = () => {
              ee = requestAnimationFrame(Be);
              const Ee = fe.current;
              if (!Ee || null === Me || void 0 === Me || !Me.isConnected) return;
              const {
                left: Ne,
                top: Qe
              } = function(ee, Me, Pe) {
                let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                  fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const Ee = ee.left + ee.width / 2,
                  Ne = Math.max(aN, Pe.width - aN - Me.width),
                  Qe = Math.min(Math.max(Ee - Me.width / 2, aN), Ne),
                  Fe = Pe.height - Be;
                let ge = 0,
                  Ue = Fe;
                if (fe) {
                  const ee = Math.max(0, fe.top),
                    Be = Math.min(Fe, fe.bottom);
                  Be - ee >= Math.max(Pe.height / 2, Me.height + 24) && (ge = ee, Ue = Be)
                }
                const Ke = ee.top + ee.height / 2 < (ge + Ue) / 2 ? Ue - aN - Me.height : ge + aN;
                return {
                  left: Qe,
                  top: Math.max(aN, Ke)
                }
              }(Me.getBoundingClientRect(), {
                width: Ee.offsetWidth,
                height: Ee.offsetHeight
              }, {
                width: window.innerWidth,
                height: window.innerHeight
              }, parseFloat(document.documentElement.style.getPropertyValue(TE)) || 0, null !== Pe && void 0 !== Pe && Pe.isConnected ? Pe.getBoundingClientRect() : null);
              Ee.style.transform = `translate3d(${Math.round(Ne)}px, ${Math.round(Qe)}px, 0)`, Ee.style.visibility = "visible"
            };
          return Be(), () => {
            cancelAnimationFrame(ee)
          }
        }), [Me]), (0, Ce.jsx)("div", {
          ref: fe,
          className: Pe,
          style: {
            position: "fixed",
            left: 0,
            top: 0,
            visibility: "hidden"
          },
          children: Be
        })
      };
    var wN = Pe(1585),
      JN = Pe(10282),
      XN = Pe(1702),
      lN = Pe(10287),
      GN = Pe(10294);
    const VN = {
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
      yN = () => {
        const {
          t: ee
        } = (0, fe.A)(), Me = (0, ie.C)(), Pe = (0, JN.c)(), Be = (0, Cf.k)("_tasks"), Ee = (0, Cf.k)("_availableLeaderboards");
        if (!Me) return null;
        const Ne = (ee => {
          let {
            hasShop: Me,
            hasTasksOrLeaderboards: Pe,
            canInvite: Be
          } = ee;
          const fe = [];
          return Me && fe.push("shop"), Pe && fe.push("tasks"), Be && fe.push("invite"), fe.push("leave"), fe
        })({
          hasShop: Pe,
          hasTasksOrLeaderboards: !(!Be && !Ee),
          canInvite: !!uN.featureFlags.canUseInviteLinks
        });
        return (0, Ce.jsx)("div", {
          className: "PadLobbyShortcuts",
          children: Ne.map((Me => {
            const {
              icon: Pe,
              labelKey: Be
            } = VN[Me], fe = "leave" === Me ? XN.K : XN.h;
            return (0, Ce.jsx)(fe, {
              className: "PadLobbyShortcut",
              onClick: () => {
                (ee => {
                  switch (ee) {
                    case "shop":
                      return ge.i.cU(GN.h), void Fe.d.set({
                        openEverythingMenuName: QP.r.SHOP
                      });
                    case "tasks":
                      return void ge.i.cU("toggleMenu", "retentionFeatures");
                    case "invite":
                      return void ge.i.cU("toggleMenu", "inviteLink");
                    case "leave":
                      (0, lN.d)()
                  }
                })(Me)
              },
              children: (0, Ce.jsxs)("div", {
                className: "PadLobbyShortcutInner",
                children: [(0, Ce.jsx)(wN.c, {
                  name: Pe
                }), (0, Ce.jsx)("span", {
                  children: ee(Be)
                })]
              })
            }, Me)
          }))
        })
      };
    var LN = Pe(2329);
    const CN = de.t,
      WN = ["forward", "backward", "left", "right", "sprint"],
      YN = ee => ee.ctrlKey || ee.altKey || "Alt" === ee.key || "ArrowUp" === ee.key || "ArrowDown" === ee.key || "Tab" === ee.code || "/" === ee.key || "Slash" === ee.code;
    class TN {
      constructor() {
        this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(de.N).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
      }
      setArmed(ee) {
        this.armed = ee
      }
      blocksGameplay() {
        return this.armed || this.consumeNextFrame
      }
      onKeyDown(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return !this.armed || Me ? !ee.repeat && this.swallowedKeys.delete(ee.code) ? {
          swallow: !1,
          continues: !1
        } : {
          swallow: this.swallowedKeys.has(ee.code),
          continues: !1
        } : "Escape" === ee.key || ee.repeat && !this.swallowedKeys.has(ee.code) ? {
          swallow: !1,
          continues: !1
        } : Pe ? {
          swallow: !1,
          continues: !0
        } : (this.swallowedKeys.add(ee.code), {
          swallow: !0,
          continues: (0, ie.j)(ee)
        })
      }
      onKeyUp(ee) {
        return this.swallowedKeys.delete(ee.code)
      }
      forgetKeys() {
        this.swallowedKeys.clear()
      }
      onPadFrame(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const fe = (0, de.p)(ee.values, this.previousHeld),
          Ee = null === Pe ? -1 : (0, de.l)(Pe),
          Ne = Ee >= 0 && fe[Ee] && !this.previousHeld[Ee],
          Qe = fe.some(((ee, Me) => ee && !this.previousHeld[Me] && Me !== Ee)),
          Fe = Math.hypot(ee.leftStick.x, ee.leftStick.y) >= CN,
          ge = Math.hypot(ee.rightStick.x, ee.rightStick.y) >= CN,
          Ue = Fe && !this.leftStickWasPressed || ge && !this.rightStickWasPressed;
        this.previousHeld = fe, this.leftStickWasPressed = Fe, this.rightStickWasPressed = ge;
        let Ke = !1;
        this.consumeNextFrame && (this.consumeNextFrame = !1, Ke = !0);
        const ke = !Me && Ne && !Be,
          ie = !ke && this.armed && !Me && (Qe || Ue);
        return (ke || ie) && (this.consumeNextFrame = !0, this.consumeAfterContinue = ie, Ke = !0), {
          continues: ie,
          back: ke,
          consumeHeld: Ke
        }
      }
      consumeLeavesMoveStick() {
        return this.consumeAfterContinue
      }
    }
    const xN = new Set([...LN.j, ...LN.B]),
      HN = ee => ((ee, Me, Pe) => {
        const Be = Object.keys(Me).filter((Be => !Pe.has(Be) && Me[Be].includes(ee)));
        return Be.length > 0 && Be.every((ee => WN.includes(ee)))
      })(ee, LN.s, xN),
      qN = (ee, Me, Pe) => {
        const Be = new TN,
          fe = ee => {
            if (!ee.isTrusted) return;
            const {
              swallow: Pe,
              continues: fe
            } = Be.onKeyDown(ee, !(0, ie.G)(ee) || (0, ef.f)() || (0, FP.s)(), HN(ee.code));
            Pe && (ee.stopImmediatePropagation(), YN(ee) && ee.preventDefault()), fe && ((0, ie.y)("keyboardMouse"), Me())
          },
          Ee = ee => {
            ee.isTrusted && Be.onKeyUp(ee) && (ee.stopImmediatePropagation(), YN(ee) && ee.preventDefault())
          },
          Qe = () => {
            Be.forgetKeys()
          };
        window.addEventListener("keydown", fe, !0), window.addEventListener("keyup", Ee, !0), window.addEventListener("blur", Qe);
        const Fe = Ne.f.onFrame((ee => {
            const fe = Ke.c.getActiveConsumerName(),
              Ee = Pe(),
              Ne = Ee ? (0, Ue.k)("menuBack") : null,
              Qe = null !== fe && "gameplay" !== fe,
              {
                continues: Fe,
                back: ge,
                consumeHeld: de
              } = Be.onPadFrame(ee, Qe, Ne, (0, ie.n)(ee));
            if (de) {
              const ee = (0, ke.i)().swapSticks ? "right" : "left";
              Ke.c.consumeAllHeld(Be.consumeLeavesMoveStick() ? ee : null)
            }
            ge ? null === Ee || void 0 === Ee || Ee() : Fe && Me()
          })),
          ge = (0, ef.j)(`pressToContinue:${ee}`, (() => Be.blocksGameplay()));
        return {
          setArmed: ee => {
            Be.setArmed(ee)
          },
          dispose: () => {
            window.removeEventListener("keydown", fe, !0), window.removeEventListener("keyup", Ee, !0), window.removeEventListener("blur", Qe), Fe(), ge()
          }
        }
      };
    var zN = Pe(6159),
      pN = Pe(4876),
      cN = Pe(4564),
      jN = Pe(9642);
    const sN = ee => {
        let {
          text: Me
        } = ee;
        return (0, Ce.jsx)("div", {
          className: "ControllerSettingsHeading",
          children: Me
        })
      },
      hN = ee => {
        let {
          label: Me,
          hint: Pe,
          options: Be,
          value: Ee,
          onChange: Ne
        } = ee;
        const {
          t: Qe
        } = (0, fe.A)();
        return (0, Ce.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, Ce.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: [(0, Ce.jsxs)("div", {
              className: "ControllerChoiceText",
              children: [(0, Ce.jsx)("div", {
                className: "SliderText",
                children: Me
              }), Pe && (0, Ce.jsx)("div", {
                className: "ControllerSettingsHint",
                children: Pe
              })]
            }), (0, Ce.jsx)(cN.c, {
              options: Be.map((ee => ({
                label: "label" in ee ? ee.label : Qe(ee.labelKey),
                value: ee.value
              }))),
              value: Ee,
              onChange: ee => {
                Ne(ee.value)
              }
            })]
          })
        })
      },
      tN = ee => {
        let {
          settingKey: Me,
          label: Pe,
          range: Be,
          format: fe
        } = ee;
        const Ee = (0, ke.p)();
        return (0, Ce.jsx)(zN.j, {
          name: Pe,
          min: Be.min,
          max: Be.max,
          step: Be.step,
          padStep: Be.step,
          initValue: Ee[Me],
          format: fe,
          onChange: ee => {
            (0, ke.m)({
              [Me]: (0, jN.A)(ee, Be)
            })
          }
        })
      };
    var eQ = Pe(10302),
      MQ = Pe(10305);
    const PQ = ee => ee instanceof DOMException && ("SecurityError" === ee.name || "NotAllowedError" === ee.name),
      BQ = ee => {
        const [Me] = [...ee.controllers].sort(((ee, Me) => MQ.s[ee] - MQ.s[Me]));
        return MQ.o[Me]
      },
      fQ = ee => {
        (0, eQ.d)().allowPhoneMotion().catch((Me => {
          ee && PQ(Me) ? ee() : console.warn("Could not enable the motion sensor", Me)
        }))
      },
      EQ = {
        waiting: "controller:settingsGyroPhoneWaiting",
        noSensor: "controller:settingsGyroPhoneNoSensor",
        on: "controller:settingsGyroPhoneOn",
        denied: "controller:settingsGyroPhoneDenied"
      },
      NQ = ee => {
        let {
          status: Me
        } = ee;
        const {
          t: Pe
        } = (0, fe.A)(), [Be, Ee] = (0, Ve.useState)(null), Ne = `${Me.controllers.join(",")}|${Me.phoneMotion}`;
        (0, Ve.useEffect)((() => {
          Ee(null)
        }), [Ne]);
        const Qe = () => {
          (0, eQ.d)().connectController().then((ee => {
            Ee(ee > 0 ? "openFailed" : null)
          })).catch((ee => {
            PQ(ee) ? Ee("needsClick") : console.warn("Could not connect motion controller", ee)
          }))
        };
        if (Me.hidSupported) {
          let ee = Pe("controller:settingsGyroConnectHint");
          return "needsClick" === Be ? ee = Pe("controller:settingsGyroConnectNeedsClick") : "openFailed" === Be ? ee = Pe("controller:settingsGyroOpenFailed") : Me.controllers.length > 0 && (ee = Pe("controller:settingsGyroConnected", {
            name: BQ(Me)
          })), (0, Ce.jsx)("div", {
            className: "SettingBox ControllerChoiceSetting",
            children: (0, Ce.jsxs)("div", {
              className: "ControllerChoiceRow",
              children: [(0, Ce.jsx)("div", {
                className: "ControllerSettingsHint",
                children: ee
              }), (0, Ce.jsx)(XN.h, {
                onClick: Qe,
                children: Pe("controller:settingsGyroConnect")
              })]
            })
          })
        }
        if ("needsPermission" === Me.phoneMotion) return (0, Ce.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, Ce.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: ["needsTap" === Be && (0, Ce.jsx)("div", {
              className: "ControllerSettingsHint",
              children: Pe("controller:settingsGyroAllowNeedsTap")
            }), (0, Ce.jsx)(XN.h, {
              onClick: () => {
                fQ((() => {
                  Ee("needsTap")
                }))
              },
              children: Pe("controller:settingsGyroAllowMotion")
            })]
          })
        });
        const Fe = EQ[Me.phoneMotion];
        return Fe ? (0, Ce.jsx)("div", {
          className: "ControllerSettingsHint",
          children: Pe(Fe)
        }) : null
      },
      QQ = () => {
        const {
          t: ee
        } = (0, fe.A)(), Me = (0, ke.p)(), Pe = (0, eQ.e)(), Be = (0, ie.E)(), Ee = !Pe.hidSupported && Pe.phoneSupported && !Pe.padConnected, Ne = (Pe.hidSupported || Pe.phoneSupported) && !Ee, Qe = (0, Ue.k)("pause");
        return (0, Ce.jsxs)(Ce.Fragment, {
          children: [(0, Ce.jsx)(sN, {
            text: ee("controller:settingsGyro")
          }), Ee && (0, Ce.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ee("controller:settingsGyroPhoneNeedsController")
          }), !Ne && !Ee && (0, Ce.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ee(Pe.hidBlocked || Pe.phoneBlocked ? "controller:settingsGyroBlocked" : "controller:settingsGyroUnsupported")
          }), Ne && (0, Ce.jsx)(zN.d, {
            label: ee(Pe.hidSupported ? "controller:settingsGyroToggle" : "controller:settingsGyroTogglePhone"),
            checked: Me.gyroAiming,
            onClick: ee => {
              var Me, Pe;
              (0, ke.m)({
                gyroAiming: ee
              });
              const Be = null === (Me = null === (Pe = navigator.userActivation) || void 0 === Pe ? void 0 : Pe.isActive) || void 0 === Me || Me;
              if (!ee || !Be) return;
              const fe = (0, eQ.d)(),
                Ee = fe.getStatus();
              Ee.hidSupported ? fe.connectControllerIfNoneGranted().catch((ee => {
                console.warn("Motion controller picker unavailable", ee)
              })) : "needsPermission" === Ee.phoneMotion && fQ()
            },
            circleInfoText: ee(Pe.hidSupported ? "controller:settingsGyroToggleInfo" : "controller:settingsGyroToggleInfoPhone")
          }), Ne && Pe.hidSupported && (0, Ce.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ee("controller:settingsGyroSteamHint")
          }), Ne && Me.gyroAiming && (0, Ce.jsxs)(Ce.Fragment, {
            children: [(0, Ce.jsx)(NQ, {
              status: Pe
            }), (0, Ce.jsx)(tN, {
              settingKey: "gyroSensitivity",
              label: ee("controller:settingsGyroSensitivity"),
              range: jN.T,
              format: jN.J
            }), (0, Ce.jsx)(hN, {
              label: ee("controller:settingsGyroActivation"),
              hint: "aiming" === Me.gyroActivation && (0, Ce.jsx)(pN.c, {
                text: ee("controller:settingsGyroAimingHint", {
                  button: pN.d
                }),
                glyph: (0, Ue.k)("use")
              }),
              options: jN.R,
              value: Me.gyroActivation,
              onChange: ee => {
                (0, ke.m)({
                  gyroActivation: ee
                })
              }
            }), "button" === Me.gyroActivation && (0, Ce.jsx)(hN, {
              label: ee("controller:settingsGyroButton"),
              hint: ee("controller:settingsGyroButtonHint"),
              options: jN.w.filter((ee => ee !== Qe || ee === Me.gyroButton)).map((ee => ({
                label: If(Be, ee),
                value: ee
              }))),
              value: Me.gyroButton,
              onChange: ee => {
                (0, ke.m)({
                  gyroButton: ee
                })
              }
            })]
          })]
        })
      };
    var FQ = Pe(2193);
    const gQ = () => {
      const {
        t: ee
      } = (0, fe.A)(), Me = (0, ke.p)(), Pe = (0, ie.E)();
      return (0, Ce.jsxs)(Ce.Fragment, {
        children: [(0, Ce.jsx)(sN, {
          text: ee("controller:settingsAccessibility")
        }), (0, Ce.jsx)(zN.d, {
          label: ee("controller:settingsSwapConfirmBack"),
          checked: (0, Ue.N)(Me.swapConfirmBack, Pe),
          onClick: ee => {
            (0, ke.m)({
              swapConfirmBack: ee === (0, Ue.N)(null, Pe) ? null : ee
            }), FQ.h.showMessage({
              translationKey: "controller:settingsSwapToast"
            })
          },
          circleInfoText: ee("controller:settingsSwapConfirmBackInfo")
        }), (0, Ce.jsx)(hN, {
          label: ee("controller:settingsButtonRepeat"),
          hint: ee("controller:settingsButtonRepeatHint"),
          options: jN.u,
          value: Me.buttonRepeat,
          onChange: ee => {
            (0, ke.m)({
              buttonRepeat: ee
            })
          }
        }), (0, Ce.jsx)(hN, {
          label: ee("controller:settingsTapHoldTime"),
          hint: ee("controller:settingsTapHoldTimeHint"),
          options: jN.xb,
          value: Me.tapHoldTime,
          onChange: ee => {
            (0, ke.m)({
              tapHoldTime: ee
            })
          }
        }), (0, Ce.jsx)(hN, {
          label: ee("controller:settingsEmoteButton"),
          hint: ee("wheel" === Me.emoteButton ? "controller:settingsEmoteButtonWheelHint" : "controller:settingsEmoteButtonTapHoldHint"),
          options: jN.E,
          value: Me.emoteButton,
          onChange: ee => {
            (0, ke.m)({
              emoteButton: ee
            })
          }
        }), (0, Ce.jsx)(hN, {
          label: ee("controller:settingsAttackMode"),
          hint: ee("toggle" === Me.attackMode ? "controller:settingsAttackToggleHint" : "controller:settingsAttackHoldHint"),
          options: jN.q,
          value: Me.attackMode,
          onChange: ee => {
            (0, ke.m)({
              attackMode: ee
            })
          }
        }), (0, Ce.jsx)(zN.d, {
          label: ee("controller:settingsLargePointer"),
          checked: Me.largePointer,
          onClick: ee => {
            (0, ke.m)({
              largePointer: ee
            })
          },
          circleInfoText: ee("controller:settingsLargePointerInfo")
        })]
      })
    };
    var UQ = Pe(10310);
    const KQ = new class {
        constructor(ee) {
          this.router = ee, this.current = null
        }
        claim(ee, Me) {
          const Pe = this.current;
          Pe && (this.current = null, Pe.release(), Pe.onTakenOver());
          const Be = this.router.register({
              ...ee,
              name: "capture"
            }),
            fe = {
              release: Be,
              onTakenOver: Me
            };
          return this.current = fe, () => {
            this.current === fe && (this.current = null), Be()
          }
        }
      }(Ke.c),
      kQ = ee => {
        (0, Ve.useEffect)((() => {
          if (!ee) return;
          const Me = ee();
          let Pe = !1;
          const Be = () => {
              Pe || (Pe = !0, Me.onEnd())
            },
            fe = KQ.claim({
              isActive: () => !Pe,
              onFrame: ee => {
                Me.onFrame(ee, Be)
              }
            }, Be),
            Ee = void 0 === Me.timeoutMs ? void 0 : window.setTimeout(Be, Me.timeoutMs),
            Ne = ee => {
              "Escape" === ee.key && (ee.preventDefault(), ee.stopPropagation(), Be())
            };
          return window.addEventListener("keydown", Ne, !0), () => {
            Pe = !0, fe(), window.clearTimeout(Ee), window.removeEventListener("keydown", Ne, !0)
          }
        }), [ee])
      },
      iQ = ee => {
        let {
          row: Me,
          capturing: Pe,
          onCapture: Be,
          holdFillRef: Ee,
          onRebind: Ne,
          swapped: Qe
        } = ee;
        const {
          t: Fe
        } = (0, fe.A)();
        if ("fixed" === Me.kind) return (0, Ce.jsx)("div", {
          className: "ControlRow PadControlRow PadControlRowFixed",
          children: (0, Ce.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, Ce.jsx)("div", {
              className: "ControlName",
              children: Fe(Me.labelKey)
            }), (0, Ce.jsx)("div", {
              className: "ControlBindingsContainer",
              children: (0, Ce.jsx)("div", {
                className: "ControlBindingsList",
                children: (0, Ce.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  children: (0, Ce.jsx)(Df, {
                    glyph: "move" === Me.stick ? (0, Ue.u)() : (0, Ue.r)()
                  })
                })
              })
            })]
          })
        });
        const {
          action: ge
        } = Me, Ke = (0, Ue.k)(ge), ke = (0, Ue.m)(ge), ie = Ke !== ke && (0, Ue.c)(ge, ke);
        return (0, Ce.jsxs)("div", {
          className: Le()("ControlRow PadControlRow", {
            Capturing: Pe
          }),
          children: [(0, Ce.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, Ce.jsx)("div", {
              className: "ControlName",
              children: Fe(jN.i[ge])
            }), (0, Ce.jsxs)("div", {
              className: "ControlBindingsContainer",
              children: [!Pe && (0, Ce.jsxs)("div", {
                className: "ControlBindingsList",
                children: [(0, Ce.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    Be(ge)
                  },
                  children: (0, Ce.jsx)(Df, {
                    glyph: Ke
                  })
                }), ie && (0, Ce.jsx)("div", {
                  className: "ControlBinding PadBindingReset",
                  title: Fe("controller:settingsReset"),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    Ne(ge, ke)
                  },
                  children: (0, Ce.jsx)(wN.c, {
                    name: "arrows-rotate"
                  })
                })]
              }), Pe && (0, Ce.jsxs)("div", {
                className: "ControlBindingAddInput",
                children: [(0, Ce.jsxs)("div", {
                  className: "PadCaptureBox",
                  children: [(0, Ce.jsx)("span", {
                    children: Fe("controller:settingsCapturePrompt")
                  }), (0, Ce.jsx)("div", {
                    ref: Ee,
                    className: "PadCaptureHoldFill"
                  })]
                }), (0, Ce.jsx)("div", {
                  className: "ControlBindingAddCancel",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    Be(null)
                  },
                  children: "\xd7"
                })]
              }), Pe && (0, Ce.jsx)("div", {
                className: "PadCaptureHint",
                children: (0, Ce.jsx)(pN.c, {
                  text: Fe((0, Ue.c)(ge, (0, Ue.k)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
                    button: pN.d
                  }),
                  glyph: (0, Ue.k)("menuBack")
                })
              })]
            })]
          }), Qe.map((ee => (0, Ce.jsx)("div", {
            className: "ControlRowWarning PadSwapNotice",
            children: (0, Ce.jsx)(pN.c, {
              text: Fe("controller:settingsSwapNotice", {
                action: Fe(jN.i[ee]),
                button: pN.d
              }),
              glyph: (0, Ue.k)(ee)
            })
          }, ee))), Pe && (0, Ce.jsx)("div", {
            className: "PadCaptureTimer",
            style: {
              animationDuration: `${jN.y}ms`
            }
          })]
        })
      },
      dQ = [],
      mQ = ee => {
        let {
          layoutSetting: Me
        } = ee;
        const {
          t: Pe
        } = (0, fe.A)(), Be = (0, ke.p)();
        (0, ie.E)();
        const Ee = (0, Ve.useRef)(null),
          [Ne, Qe] = (0, Ve.useState)(null),
          Fe = (0, Ve.useCallback)(((ee, Me) => {
            const Pe = (0, ke.i)().bindings;
            (0, Ue.I)(ee, Me);
            const Be = (0, Ue.x)(Pe, ee);
            Qe(Be.length > 0 ? {
              action: ee,
              swapped: Be
            } : null)
          }), []),
          [ge, me] = ((ee, Me) => {
            const [Pe, Be] = (0, Ve.useState)(null), fe = (0, Ve.useMemo)((() => Pe ? () => {
              const fe = (0, Ue.k)("menuBack"),
                Ee = new jN.d(fe, (0, Ue.k)("menuConfirm"), (ee => (0, Ue.c)(Pe, ee)));
              return {
                onFrame: (Be, Ne) => {
                  var Qe;
                  const Fe = Be.frame.timestampMs,
                    ge = Ee.update({
                      ...Be,
                      isDown: ee => (0, de.C)(Be.frame.values, ee)
                    }, Fe);
                  null === (Qe = ee.current) || void 0 === Qe || Qe.style.setProperty("width", 100 * Ee.getBindHoldProgress(Fe) + "%"), ge && ("bind" === ge.kind ? (Ke.c.consumeButton(ge.button), Me(Pe, ge.button)) : Ke.c.consumeButton(fe), Ne())
                },
                onEnd: () => {
                  Be(null)
                },
                timeoutMs: jN.y
              }
            } : null), [Pe, ee, Me]);
            return kQ(fe), [Pe, Be]
          })(Ee, Fe),
          Oe = ee => {
            ee && Qe(null), me(ee)
          };
        (0, Ve.useEffect)((() => {
          if (!Ne) return;
          const ee = window.setTimeout((() => {
            Qe(null)
          }), jN.vb);
          return () => {
            window.clearTimeout(ee)
          }
        }), [Ne]);
        const Re = !Be.swapSticks && 0 === Object.keys(Be.bindings).length;
        return (0, Ce.jsxs)("div", {
          className: "ControlsContainer PadControlsContainer",
          children: [(0, Ce.jsx)("div", {
            className: "SliderText",
            children: Pe("controller:settingsRemap")
          }), (0, Ce.jsx)("div", {
            className: "ControllerSettingsHint",
            children: Pe("controller:settingsRemapHint")
          }), (0, Ce.jsx)(XN.K, {
            className: "ResetBindingsButton PadResetAllButton",
            disabled: Re,
            onClick: () => {
              Oe(null), Qe(null), (0, Ue.L)()
            },
            children: Pe("controller:settingsResetAll")
          }), Me, jN.mb.map(((ee, Me) => (0, Ce.jsx)(UQ.c, {
            title: Pe(ee.titleKey),
            defaultOpen: 0 === Me,
            children: ee.rows.map((ee => (0, Ce.jsx)(iQ, {
              row: ee,
              capturing: "action" === ee.kind && ee.action === ge,
              onCapture: Oe,
              holdFillRef: Ee,
              onRebind: Fe,
              swapped: "action" === ee.kind && (null === Ne || void 0 === Ne ? void 0 : Ne.action) === ee.action ? Ne.swapped : dQ
            }, "action" === ee.kind ? ee.action : ee.labelKey)))
          }, ee.titleKey)))]
        })
      },
      OQ = ee => {
        let {
          deadzone: Me,
          dotRef: Pe,
          labelKey: Be
        } = ee;
        const {
          t: Ee
        } = (0, fe.A)();
        return (0, Ce.jsxs)("div", {
          className: "ControllerTesterStick",
          children: [(0, Ce.jsxs)("div", {
            className: "ControllerTesterStickCircle",
            children: [(0, Ce.jsx)("div", {
              className: "ControllerTesterDeadzone",
              style: {
                width: 100 * Me + "%",
                height: 100 * Me + "%"
              }
            }), (0, Ce.jsx)("div", {
              ref: Pe,
              className: "ControllerTesterDot"
            })]
          }), (0, Ce.jsx)("div", {
            className: "ControllerTesterStickLabel",
            children: Ee(Be)
          })]
        })
      },
      RQ = (ee, Me, Pe, Be) => {
        var fe;
        ee && (ee.style.left = 50 + 50 * Math.max(-1, Math.min(1, Me.x)) + "%", ee.style.top = 50 + 50 * Math.max(-1, Math.min(1, Me.y)) + "%", null === (fe = ee.parentElement) || void 0 === fe || fe.classList.toggle("Active", Be || Math.hypot(Me.x, Me.y) > Pe))
      },
      uQ = ee => {
        const Me = {
            deadzone: ee.moveDeadzone,
            labelKey: "controller:settingsActionMove"
          },
          Pe = {
            deadzone: ee.lookDeadzone,
            labelKey: "controller:settingsActionLook"
          };
        return ee.swapSticks ? {
          left: Pe,
          right: Me
        } : {
          left: Me,
          right: Pe
        }
      },
      ZQ = () => {
        const {
          t: ee
        } = (0, fe.A)(), Me = (() => {
          const [ee, Me] = (0, Ve.useState)((() => Ne.f.getActivePad()));
          return (0, Rf.h)(Ne.d, (() => {
            Me(Ne.f.getActivePad())
          })), ee
        })(), Pe = uQ((0, ke.p)()), Be = (0, Ve.useRef)(null), Ee = (0, Ve.useRef)(null), Qe = (0, Ve.useRef)([]), Fe = (0, Ve.useRef)(null), ge = (0, Ve.useRef)(null), [ie, me] = (ee => {
          const [Me, Pe] = (0, Ve.useState)(!1), Be = (0, Ve.useMemo)((() => Me ? () => {
            const Me = (0, Ue.k)("menuBack"),
              Be = new jN.h;
            return {
              onFrame: (Pe, fe) => {
                var Ee;
                const Ne = Be.update({
                  pressed: Pe.wasPressed(Me),
                  Gg: Pe.isHeld(Me)
                }, Pe.frame.timestampMs);
                null === (Ee = ee.current) || void 0 === Ee || Ee.style.setProperty("width", 100 * Ne + "%"), Ne >= 1 && (Ke.c.consumeButton(Me), fe())
              },
              onEnd: () => {
                Pe(!1)
              }
            }
          } : null), [Me, ee]);
          return kQ(Be), [Me, Pe]
        })(Ee);
        (0, Ve.useEffect)((() => {
          const ee = ee => {
            for (const Pe of de.O) {
              const Me = (0, de.l)(Pe),
                Be = Qe.current[Me];
              if (!Be) continue;
              const fe = ee.values[Me];
              Be.classList.toggle("Pressed", fe >= de.t), (0, de.D)(Me) && Be.style.setProperty("--trigger-fill", `${Math.round(100*fe)}%`)
            }
            const Me = uQ((0, ke.i)());
            RQ(Fe.current, ee.leftStick, Me.left.deadzone, ee.values[(0, de.l)("LS")] >= de.t), RQ(ge.current, ee.rightStick, Me.right.deadzone, ee.values[(0, de.l)("RS")] >= de.t)
          };
          return Me || ee((0, de.r)()), Ne.f.onFrame(ee)
        }), [Me]), (0, Ve.useEffect)((() => {
          Me || me(!1)
        }), [Me, me]), (0, Ve.useEffect)((() => {
          var ee;
          ie && (null === (ee = Be.current) || void 0 === ee || ee.scrollIntoView({
            block: "nearest"
          }))
        }), [ie]);
        const Oe = jN.gb.find((ee => ee.value === (null === Me || void 0 === Me ? void 0 : Me.family)));
        return (0, Ce.jsxs)("div", {
          ref: Be,
          className: Le()("SettingBox ControllerTester", {
            Testing: ie
          }),
          children: [(0, Ce.jsxs)("div", {
            className: "ControllerTesterHeader",
            children: [(0, Ce.jsxs)("div", {
              className: "ControllerTesterInfo",
              children: [Me && (0, Ce.jsx)("div", {
                children: ee("controller:settingsTesterFamily", {
                  family: Oe ? ee(Oe.labelKey) : Me.family
                })
              }), Me && (0, Ce.jsx)("div", {
                className: "ControllerTesterPadId",
                children: Me.id
              }), !Me && (0, Ce.jsx)("div", {
                children: ee("controller:settingsTesterNoPad")
              })]
            }), (Me || ie) && (0, Ce.jsx)(XN.h, {
              className: "ControllerTesterToggle",
              onClick: () => {
                me(!ie)
              },
              children: ee(ie ? "controller:settingsTesterStop" : "controller:settingsTesterStart")
            })]
          }), Me && !ie && (0, Ce.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ee("controller:settingsTesterHint")
          }), ie && (0, Ce.jsxs)("div", {
            className: "ControllerTesterBanner",
            children: [(0, Ce.jsx)(pN.c, {
              text: ee("controller:settingsTesterTesting", {
                button: pN.d
              }),
              glyph: (0, Ue.k)("menuBack")
            }), (0, Ce.jsx)("div", {
              ref: Ee,
              className: "ControllerTesterExitFill"
            })]
          }), (0, Ce.jsxs)("div", {
            className: "ControllerTesterBody",
            children: [(0, Ce.jsx)(OQ, {
              deadzone: Pe.left.deadzone,
              dotRef: Fe,
              labelKey: Pe.left.labelKey
            }), (0, Ce.jsx)("div", {
              className: "ControllerTesterButtons",
              children: de.O.map((ee => {
                const Pe = (0, de.l)(ee);
                return (0, Ce.jsx)("div", {
                  ref: ee => {
                    Qe.current[Pe] = ee
                  },
                  className: (0, de.D)(Pe) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
                  children: (0, Ce.jsx)(Df, {
                    glyph: ee,
                    family: null === Me || void 0 === Me ? void 0 : Me.family
                  })
                }, ee)
              }))
            }), (0, Ce.jsx)(OQ, {
              deadzone: Pe.right.deadzone,
              dotRef: ge,
              labelKey: Pe.right.labelKey
            })]
          })]
        })
      },
      SQ = (0, Ve.memo)((function() {
        const {
          t: ee
        } = (0, fe.A)(), Me = (0, ke.p)(), [Pe, Be] = (0, Ve.useState)(!1);
        return (0, Ve.useEffect)((() => {
          if (!Pe) return;
          const ee = window.setTimeout((() => {
            Be(!1)
          }), jN.vb);
          return () => {
            window.clearTimeout(ee)
          }
        }), [Pe]), (0, Ce.jsxs)("div", {
          className: "SettingsMenuRightInner ControllerCategory",
          children: [(0, Ce.jsx)(sN, {
            text: ee("controller:settingsLook")
          }), (0, Ce.jsx)(tN, {
            settingKey: "lookSensitivityX",
            label: ee("controller:settingsLookSensitivityX"),
            range: jN.qb,
            format: jN.N
          }), (0, Ce.jsx)(tN, {
            settingKey: "lookSensitivityY",
            label: ee("controller:settingsLookSensitivityY"),
            range: jN.qb,
            format: jN.N
          }), (0, Ce.jsx)(tN, {
            settingKey: "aimLookSensitivity",
            label: ee("controller:settingsAimLookSensitivity"),
            range: jN.m,
            format: jN.N
          }), (0, Ce.jsx)(hN, {
            label: ee("controller:settingsLookCurve"),
            hint: ee("controller:settingsLookCurveHint"),
            options: jN.bb,
            value: Me.lookCurve,
            onChange: ee => {
              (0, ke.m)({
                lookCurve: ee
              })
            }
          }), (0, Ce.jsx)(zN.d, {
            label: ee("controller:settingsInvertLookX"),
            checked: Me.invertLookX,
            onClick: ee => {
              (0, ke.m)({
                invertLookX: ee
              })
            }
          }), (0, Ce.jsx)(zN.d, {
            label: ee("controller:settingsInvertLookY"),
            checked: Me.invertLookY,
            onClick: ee => {
              (0, ke.m)({
                invertLookY: ee
              })
            }
          }), (0, Ce.jsx)(tN, {
            settingKey: "lookDeadzone",
            label: ee("controller:settingsLookDeadzone"),
            range: jN.D,
            format: jN.H
          }), (0, Ce.jsx)(QQ, {}), (0, Ce.jsx)(sN, {
            text: ee("controller:settingsMovement")
          }), (0, Ce.jsx)(tN, {
            settingKey: "moveDeadzone",
            label: ee("controller:settingsMoveDeadzone"),
            range: jN.D,
            format: jN.H
          }), (0, Ce.jsx)(zN.d, {
            label: ee("controller:settingsAutoSprint"),
            checked: Me.autoSprint,
            onClick: ee => {
              (0, ke.m)({
                autoSprint: ee
              })
            },
            circleInfoText: ee("controller:settingsAutoSprintInfo")
          }), (0, Ce.jsx)(hN, {
            label: ee("controller:settingsSneak"),
            options: jN.sb,
            value: Me.sneakMode,
            onChange: ee => {
              (0, ke.m)({
                sneakMode: ee
              })
            }
          }), (0, Ce.jsx)(sN, {
            text: ee("controller:settingsButtons")
          }), (0, Ce.jsx)(hN, {
            label: ee("controller:settingsPromptFamily"),
            options: jN.gb,
            value: Me.promptFamily,
            onChange: ee => {
              (0, ke.m)({
                promptFamily: ee
              })
            }
          }), (0, Ce.jsx)(zN.d, {
            label: ee("controller:settingsHideButtonHints"),
            checked: Me.hideButtonHints,
            onClick: ee => {
              (0, ke.m)({
                hideButtonHints: ee
              })
            }
          }), (0, Ce.jsx)(zN.d, {
            label: ee("controller:settingsVibration"),
            checked: Me.vibration,
            onClick: ee => {
              (0, ke.m)({
                vibration: ee
              }), ee && Ef("preview")
            }
          }), (0, Ce.jsx)(tN, {
            settingKey: "cursorSpeed",
            label: ee("controller:settingsCursorSpeed"),
            range: jN.C,
            format: jN.N
          }), (0, Ce.jsx)(zN.d, {
            label: ee("controller:settingsCursorMagnetism"),
            checked: Me.cursorMagnetism,
            onClick: ee => {
              (0, ke.m)({
                cursorMagnetism: ee
              })
            }
          }), (0, Ce.jsx)(zN.d, {
            label: ee("controller:settingsMenuBackToCategories"),
            checked: Me.menuBackToCategories,
            onClick: ee => {
              (0, ke.m)({
                menuBackToCategories: ee
              })
            }
          }), (0, Ce.jsx)(mQ, {
            layoutSetting: (0, Ce.jsxs)(Ce.Fragment, {
              children: [Ue.g.map((Pe => (0, Ce.jsx)(zN.d, {
                label: ee(jN._[Pe]),
                checked: (0, Ue.F)(Pe, Me),
                onClick: ee => {
                  Be(!(0, Ue.R)(Pe, ee))
                }
              }, Pe))), Pe && (0, Ce.jsx)("div", {
                className: "PadLayoutRefusedNotice",
                role: "status",
                children: ee("controller:settingsLayoutRefusedToast")
              })]
            })
          }), (0, Ce.jsx)(gQ, {}), (0, Ce.jsx)(sN, {
            text: ee("controller:settingsAlternatives")
          }), (0, Ce.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ee("controller:settingsAlternativesHint")
          }), (0, Ce.jsx)(hN, {
            label: ee("controller:settingsMenuNavigation"),
            hint: ee("controller:settingsMenuNavigationHint"),
            options: jN.eb,
            value: Me.menuNavigation,
            onChange: ee => {
              (0, ke.m)({
                menuNavigation: ee
              })
            }
          }), (0, Ce.jsx)(hN, {
            label: ee("controller:settingsInventoryNavigation"),
            hint: ee("controller:settingsInventoryNavigationHint"),
            options: jN.W,
            value: Me.inventoryNavigation,
            onChange: ee => {
              (0, ke.m)({
                inventoryNavigation: ee
              })
            }
          }), (0, Ce.jsx)(hN, {
            label: ee("controller:settingsQuickChat"),
            hint: ee("controller:settingsQuickChatHint"),
            options: jN.ib,
            value: Me.quickChat,
            onChange: ee => {
              (0, ke.m)({
                quickChat: ee
              })
            }
          }), (0, Ce.jsx)(hN, {
            label: ee("controller:settingsLeaderboardButton"),
            hint: ee("controller:settingsLeaderboardButtonHint"),
            options: jN.ab,
            value: Me.leaderboardButton,
            onChange: ee => {
              (0, ke.m)({
                leaderboardButton: ee
              })
            }
          }), (0, Ce.jsx)(sN, {
            text: ee("controller:settingsTester")
          }), (0, Ce.jsx)(ZQ, {})]
        })
      }));
    (0, fe.d)(Be);
    for (const vQ of (0, Ee.q)()) vQ.connected ? Ne.f.handleConnectionEvent(vQ) : Ne.f.handleDisconnectionEvent(vQ);
    const rQ = () => null !== Ne.f.getActivePad(),
      IQ = () => fP.getState(),
      DQ = () => fP.isSteppingSlots(),
      bQ = (ee, Me) => {
        const Pe = tB.getFocused();
        tB.isActive() && Pe && ee.contains(Pe) && tB.setFocus(Me, {
          scroll: !1
        })
      }
  },
  9614: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Fe,
      d: () => ge
    });
    var Be = Pe(1681),
      fe = Pe(1675);
    const Ee = {
        "054c": "playstation",
        "057e": "nintendo"
      },
      Ne = "28de",
      Qe = new Set(["1205"]),
      Fe = (ee, Me) => {
        const Pe = (0, Be.e)(ee);
        if ((null === Pe || void 0 === Pe ? void 0 : Pe.vendor) === Ne) return Qe.has(Pe.product) ? "steamdeck" : "xbox";
        if (Pe && Ee[Pe.vendor]) return Ee[Pe.vendor];
        if ((0, fe.e)(ee)) return "nintendo";
        const Fe = `${ee} ${null!==Me&&void 0!==Me?Me:""}`.toLowerCase();
        return /dualsense|dualshock|playstation|sony/.test(Fe) ? "playstation" : /nintendo|switch|joy-con|pro controller/.test(Fe) ? "nintendo" : /steam deck/.test(Fe) ? "steamdeck" : "xbox"
      },
      ge = ee => {
        var Me;
        return (null === (Me = (0, Be.e)(ee)) || void 0 === Me ? void 0 : Me.vendor) === Ne
      }
  },
  9652: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => ge,
      d: () => Qe
    });
    var Be = Pe(9611);
    const fe = ["capture", "keyboard", "wheel", "inventory", "cursor", "focus", "gameplay"],
      Ee = new Set(["capture", "gameplay"]),
      Ne = ["Up", "Down", "Left", "Right"],
      Qe = ee => Ne.includes(ee),
      Fe = .25;
    const ge = new class {
      constructor() {
        this.consumers = new Map, this.activeName = null, this.Gg = new Array(Be.N).fill(!1), this.previousHeld = new Array(Be.N).fill(!1), this.consumedButtons = new Array(Be.N).fill(!1), this.suppressedReleases = new Array(Be.N).fill(!1), this.wakeOwned = new Array(Be.N).fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.peek = null, this.lastFrame = (0, Be.r)()
      }
      register(ee) {
        return this.consumers.has(ee.name) && console.warn(`Controller consumer "${ee.name}" registered twice; the newer one replaces it.`), this.consumers.set(ee.name, ee), () => {
          var Me;
          this.consumers.get(ee.name) === ee && (this.activeName === ee.name ? (this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()) : (null === (Me = this.peek) || void 0 === Me ? void 0 : Me.over) === ee.name && (this.peek = null), this.consumers.delete(ee.name))
        }
      }
      getActiveConsumerName() {
        return this.activeName
      }
      isButtonHeld(ee) {
        return this.Gg[(0, Be.l)(ee)]
      }
      getLastFrame() {
        return this.lastFrame
      }
      clear() {
        this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()
      }
      reset() {
        this.deactivateCurrent(), this.activeName = null, this.Gg = new Array(Be.N).fill(!1), this.previousHeld = new Array(Be.N).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.lastFrame = (0, Be.r)()
      }
      dispatch(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.lastFrame = ee, this.previousHeld = this.Gg, this.Gg = (0, Be.p)(ee.values, this.previousHeld);
        for (let Ee = 0; Ee < Be.N; Ee++) this.suppressedReleases[Ee] = !this.Gg[Ee] && this.consumedButtons[Ee], this.Gg[Ee] || (this.consumedButtons[Ee] = !1), this.wakeOwned[Ee] && (this.Gg[Ee] ? (this.consumedButtons[Ee] = !0, this.wakeOwned[Ee] = !1) : ee.values[Ee] < Be.J && (this.wakeOwned[Ee] = !1));
        Math.hypot(ee.leftStick.x, ee.leftStick.y) < Fe && (this.leftStickConsumed = !1), Math.hypot(ee.rightStick.x, ee.rightStick.y) < Fe && (this.rightStickConsumed = !1);
        const fe = this.pickActive();
        if ((null === fe || void 0 === fe ? void 0 : fe.name) !== this.activeName) {
          var Ne, Qe, ge, Ue, Ke, ke;
          const ee = this.activeName,
            Me = {
              left: !this.leftStickConsumed,
              right: !this.rightStickConsumed
            },
            Pe = null !== (Ne = null === fe || void 0 === fe || null === (Qe = fe.peek) || void 0 === Qe ? void 0 : Qe.call(fe)) && void 0 !== Ne ? Ne : null,
            Ee = null === ee && !!Pe && !(null === (ge = this.consumers.get(Pe.over)) || void 0 === ge || !ge.onPeekFrame),
            Fe = Pe && (Pe.over === ee || Ee) ? Pe : null,
            ie = null !== this.peek && this.peek.over === (null === fe || void 0 === fe ? void 0 : fe.name) ? this.peek : null;
          this.deactivateCurrent(null !== Fe, null !== ie), this.activeName = null !== (Ue = null === fe || void 0 === fe ? void 0 : fe.name) && void 0 !== Ue ? Ue : null, null === ee || this.handOffPending || this.consumeAllHeld();
          const de = null === (Ke = null !== Fe && void 0 !== Fe ? Fe : ie) || void 0 === Ke ? void 0 : Ke.stick;
          "left" === de && Me.left ? this.leftStickConsumed = !1 : "right" === de && Me.right && (this.rightStickConsumed = !1), this.peek = Fe, fe || null === ee ? fe && (null === (ke = this.idleResume) || void 0 === ke ? void 0 : ke.name) === fe.name && (this.idleResume.left && (this.leftStickConsumed = !1), this.idleResume.right && (this.rightStickConsumed = !1)) : this.idleResume = {
            name: ee,
            left: Me.left && this.leftStickConsumed,
            right: Me.right && this.rightStickConsumed
          }, fe && (this.idleResume = null);
          for (let fe = 0; fe < Be.N; fe++) this.previousHeld[fe] && !this.Gg[fe] && (this.suppressedReleases[fe] = !0)
        }
        var ie, de;
        (this.handOffPending = !1, fe) && (Pe && !Ee.has(fe.name) && this.consumeWakePress(fe), fe.onFrame(this.buildInput(ee, Me, Pe)), this.peek && (null === (ie = this.consumers.get(this.peek.over)) || void 0 === ie || null === (de = ie.onPeekFrame) || void 0 === de || de.call(ie, this.buildInput(ee, Me, !1, this.peek.stick))))
      }
      consumeWakePress(ee) {
        for (let fe = 0; fe < Be.N; fe++) {
          var Me, Pe;
          const Ee = Be.O[fe];
          (null !== (Me = null === (Pe = ee.wakePressActs) || void 0 === Pe ? void 0 : Pe.call(ee, Ee)) && void 0 !== Me ? Me : Ne.includes(Ee)) || (this.Gg[fe] ? this.consumedButtons[fe] = !0 : this.lastFrame.values[fe] >= Be.I && (this.wakeOwned[fe] = !0))
        }
      }
      pickActive() {
        for (const ee of fe) {
          const Me = this.consumers.get(ee);
          if (Me && Me.isActive()) return Me
        }
        return null
      }
      deactivateCurrent() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var Pe, Be, fe, Ee;
        this.activeName && (null === (Pe = this.consumers.get(this.activeName)) || void 0 === Pe || null === (Be = Pe.onDeactivate) || void 0 === Be || Be.call(Pe, ee));
        this.peek && !Me && (null === (fe = this.consumers.get(this.peek.over)) || void 0 === fe || null === (Ee = fe.onDeactivate) || void 0 === Ee || Ee.call(fe, !1));
        this.peek = null
      }
      consumeAllHeld() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.idleResume = null;
        for (let fe = 0; fe < Be.N; fe++) this.Gg[fe] && (this.consumedButtons[fe] = !0);
        const {
          leftStick: Me,
          rightStick: Pe
        } = this.lastFrame;
        this.leftStickConsumed = "left" !== ee && (this.leftStickConsumed || Math.hypot(Me.x, Me.y) >= Fe), this.rightStickConsumed = "right" !== ee && (this.rightStickConsumed || Math.hypot(Pe.x, Pe.y) >= Fe)
      }
      handOffHeldInput() {
        this.handOffPending = !0
      }
      consumeButton(ee) {
        const Me = (0, Be.l)(ee);
        this.Gg[Me] && (this.consumedButtons[Me] = !0)
      }
      buildInput(ee, Me, Pe, fe) {
        const Ee = this.Gg,
          Ne = this.previousHeld,
          Qe = fe ? new Array(Be.N).fill(!0) : [...this.consumedButtons],
          Fe = fe ? Qe : [...this.suppressedReleases],
          ge = !this.leftStickConsumed && (!fe || "left" === fe),
          Ue = !this.rightStickConsumed && (!fe || "right" === fe);
        return {
          frame: ee,
          dtMs: Me,
          isHeld: ee => {
            const Me = (0, Be.l)(ee);
            return Ee[Me] && !Qe[Me]
          },
          wasPressed: ee => {
            const Me = (0, Be.l)(ee);
            return Ee[Me] && !Ne[Me] && !Qe[Me]
          },
          wasReleased: ee => {
            const Me = (0, Be.l)(ee);
            return !Ee[Me] && Ne[Me] && !Fe[Me]
          },
          value: Me => {
            const Pe = (0, Be.l)(Me);
            return Qe[Pe] ? 0 : ee.values[Pe]
          },
          leftStick: ge ? ee.leftStick : {
            x: 0,
            y: 0
          },
          rightStick: Ue ? ee.rightStick : {
            x: 0,
            y: 0
          },
          wokeDevice: Pe
        }
      }
    }
  },
  9635: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ke.f,
      e: () => Ke.i,
      i: () => Ae,
      l: () => ae,
      m: () => oe,
      p: () => we
    });
    var Be = Pe(59),
      fe = Pe(26),
      Ee = Pe(1697),
      Ne = Pe(36),
      Qe = Pe(9637),
      Fe = Pe(9611),
      ge = Pe(9626),
      Ue = Pe(9607),
      Ke = Pe(2359),
      ke = Pe(9642);
    const ie = {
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
      de = "controllerSettings",
      me = ["bindings", "promptFamily", "hideButtonHints", "swapSticks", "swapConfirmBack", "leaderboardButton"],
      Oe = ["auto", ...Qe.e],
      Re = (ee, Me) => "string" === typeof Me && ee.includes(Me),
      ue = ee => Me => "number" === typeof Me && Number.isFinite(Me) ? (0, ke.A)(Me, ee) : void 0,
      Ze = ee => "boolean" === typeof ee ? ee : void 0,
      Se = ee => Me => Re(ee, Me) ? Me : void 0,
      re = {
        lookSensitivityX: ue(ke.qb),
        lookSensitivityY: ue(ke.qb),
        aimLookSensitivity: ue(ke.m),
        invertLookX: Ze,
        invertLookY: Ze,
        lookCurve: Se(Fe.G),
        lookDeadzone: ue(ke.D),
        moveDeadzone: ue(ke.D),
        swapSticks: Ze,
        autoSprint: Ze,
        sneakMode: Se(["toggle", "hold"]),
        tapHoldTime: Se(["short", "medium", "long"]),
        attackMode: Se(["hold", "toggle"]),
        promptFamily: Se(Oe),
        hideButtonHints: Ze,
        vibration: Ze,
        cursorSpeed: ue(ke.C),
        cursorMagnetism: Ze,
        buttonRepeat: Se(Fe.o),
        largePointer: Ze,
        menuBackToCategories: Ze,
        swapConfirmBack: Ze,
        menuNavigation: Se(["hybrid", "focus", "cursor"]),
        inventoryNavigation: Se(["hybrid", "slot", "cursor"]),
        quickChat: Se(["wheel", "off"]),
        leaderboardButton: Se(["shop", "leaderboard"]),
        gyroAiming: Ze,
        gyroSensitivity: ue(ke.T),
        gyroActivation: Se(["always", "aiming", "button"]),
        gyroButton: Se(Fe.O),
        emoteButton: Se(["tapHold", "wheel"])
      },
      Ie = [{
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
      De = ee => {
        const Me = {};
        if ("object" !== typeof ee || null === ee) return Me;
        for (const [Pe, Be] of Object.entries(ee)) Object.prototype.hasOwnProperty.call(ge.h, Pe) && Re(Fe.O, Be) && (Me[Pe] = Be);
        return Me
      },
      be = ee => {
        const Me = {};
        for (const Pe of Object.keys(ie))("bindings" === Pe ? Object.keys(ee.bindings).length > 0 : ee[Pe] !== ie[Pe]) && (Me[Pe] = ee[Pe]);
        0 !== Object.keys(Me).length ? Ne.k.setItem(de, Me) : Ne.k.removeItem(de)
      };
    let ve = (() => {
        const ee = Ne.k.getItem(de),
          Me = (ee => {
            const Me = "object" === typeof ee && null !== ee ? ee : {},
              Pe = {
                ...ie,
                bindings: De(Me.bindings)
              };
            for (const fe of Object.keys(re)) {
              const ee = re[fe](Me[fe]);
              void 0 !== ee && (Pe[fe] = ee)
            }
            const Be = Object.keys(Me).filter((ee => !!Object.prototype.hasOwnProperty.call(ie, ee) && ("bindings" === ee ? "object" !== typeof Me.bindings || null === Me.bindings || Object.keys(Me.bindings).length !== Object.keys(Pe.bindings).length : Pe[ee] !== Me[ee])));
            return Be.length > 0 && console.warn(`Stored controller settings had invalid values, replaced with defaults: ${Be.join(", ")}`), Pe
          })(ee);
        return null !== ee && void 0 !== ee && be(Me), Me
      })(),
      ne = {
        ...ve,
        ...(() => {
          if ("undefined" === typeof window) return {};
          const ee = {},
            Me = new URLSearchParams(window.location.search);
          for (const {
              param: Pe,
              key: Be
            }
            of Ie) {
            const fe = re[Be](Me.get(Pe));
            void 0 !== fe && (ee[Be] = fe)
          }
          return ee
        })()
      };
    const Ae = () => ne,
      ae = () => {
        var ee, Me;
        const Pe = Ae().promptFamily;
        return "auto" !== Pe ? Pe : null !== (ee = null === (Me = Ue.f.getActivePad()) || void 0 === Me ? void 0 : Me.family) && void 0 !== ee ? ee : "xbox"
      },
      oe = ee => {
        const Me = ne;
        ve = {
          ...ve,
          ...ee
        }, be(ve), ne = {
          ...ne,
          ...ee
        }, (ee => {
          fe.i.cU(Ke.i, ne), me.some((Me => ee[Me] !== ne[Me])) && fe.i.cU(Ke.f, ne)
        })(Me)
      },
      we = () => {
        const [ee, Me] = (0, Be.useState)(ne);
        return (0, Ee.h)(Ke.i, Me), ee
      }
  },
  10091: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => fe
    });
    const Be = new Set(["Alt", "AltGraph", "Meta", "OS", "AudioVolumeUp", "AudioVolumeDown", "AudioVolumeMute", "MediaPlayPause", "MediaPlay", "MediaPause", "MediaStop", "MediaTrackNext", "MediaTrackPrevious", "BrowserBack", "BrowserForward", "BrowserHome", "GoBack", "LaunchApplication1", "LaunchApplication2", "LaunchMail", "PrintScreen", "Unidentified"]),
      fe = ee => Be.has(ee)
  },
  9607: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => me.b,
      f: () => Ze
    });
    var Be = Pe(9611),
      fe = Pe(9614);
    const Ee = .1,
      Ne = .3;
    class Qe {
      constructor() {
        this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
      }
      observe(ee, Me) {
        const Pe = null === this.lastMs ? 0 : Math.min(Math.max(0, Me - this.lastMs), 100);
        this.lastMs = Me;
        const Be = Math.hypot(ee.x, ee.y);
        if (Be >= Ne) return this.anchor = null, void(this.returning = !0);
        Be >= Ee || (this.returning = !1);
        const fe = this.anchor;
        if (!fe || Math.hypot(ee.x - fe.x, ee.y - fe.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
          x: ee.x,
          y: ee.y
        }, this.steadyMs = 0, void(this.anchorLearned = !1);
        if (this.steadyMs += Pe, this.steadyMs < 1e3) return;
        const Qe = Math.max(Be, Math.hypot(fe.x, fe.y));
        Qe < Ee ? this.deadzone = 0 : this.returning && (this.deadzone = Qe + .05, this.anchorLearned = !0)
      }
      getDeadzone() {
        return this.deadzone
      }
      apply(ee) {
        return Math.hypot(ee.x, ee.y) < this.deadzone ? {
          x: 0,
          y: 0
        } : ee
      }
    }
    const Fe = (ee, Me) => {
        var Pe, Be;
        return null !== (Pe = ee && (null === (Be = Object.getOwnPropertyDescriptor(ee, Me)) || void 0 === Be ? void 0 : Be.get)) && void 0 !== Pe ? Pe : null
      },
      ge = ee => {
        const Me = ee.vendorName;
        return "string" === typeof Me ? Me : void 0
      },
      Ue = ((ee, Me) => {
        const Pe = Fe(ee, "index"),
          Be = Fe(ee, "id"),
          fe = Fe(ee, "connected"),
          Ee = Fe(ee, "mapping"),
          Ne = Fe(ee, "buttons"),
          Qe = Fe(ee, "axes"),
          Ue = Fe(Me, "pressed"),
          Ke = Fe(Me, "value");
        return Pe && Be && fe && Ee && Ne && Qe && Ue && Ke ? ee => {
          const Me = Ne.call(ee),
            Fe = Qe.call(ee),
            ke = {
              index: Number(Pe.call(ee)),
              id: String(Be.call(ee)),
              connected: !0 === fe.call(ee),
              mapping: String(Ee.call(ee)),
              buttons: [],
              axes: [],
              vendorName: ge(ee)
            };
          for (let Pe = 0; Pe < Me.length; Pe++) ke.buttons.push({
            pressed: !0 === Ue.call(Me[Pe]),
            value: Number(Ke.call(Me[Pe]))
          });
          for (let Pe = 0; Pe < Fe.length; Pe++) ke.axes.push(Number(Fe[Pe]));
          return ke
        } : null
      })("undefined" === typeof Gamepad ? null : Gamepad.prototype, "undefined" === typeof GamepadButton ? null : GamepadButton.prototype),
      Ke = "undefined" === typeof Navigator ? null : Navigator.prototype.getGamepads;
    var ke = Pe(1668),
      ie = Pe(1675);
    const de = ee => ({
      pressed: ee,
      value: ee ? 1 : 0
    });
    var me = Pe(2359);
    const Oe = Ne,
      Re = ee => {
        const Me = new Array(Be.N).fill(0);
        for (let Pe = 0; Pe < Be.N && Pe < ee.buttons.length; Pe++) {
          const fe = ee.buttons[Pe];
          Me[Pe] = fe.pressed && !(0, Be.D)(Pe) ? Math.max(fe.value, Be.t) : fe.value
        }
        return Me
      },
      ue = (ee, Me) => {
        var Pe, Be;
        return {
          x: null !== (Pe = ee.axes[Me]) && void 0 !== Pe ? Pe : 0,
          y: null !== (Be = ee.axes[Me + 1]) && void 0 !== Be ? Be : 0
        }
      };
    const Ze = new class {
      constructor(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ue;
        this.readGamepads = ee, this.requireTrustedPads = Me, this.nativeReader = Pe, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, this.loggedReadError = !1, this.frameListeners = new Set, this.connectionListeners = new Set, this.anyPadConnected = !1, this.connectedListeners = new Set, this.handleConnectionEvent = ee => {
          ee.isTrusted && this.trustedIndices.add(ee.gamepad.index), this.wake()
        }, this.handleDisconnectionEvent = ee => {
          this.trustedIndices.delete(ee.gamepad.index)
        }, this.IK = ee => {
          if (this.rafId = 0, !this.running) return;
          const Me = 0 === this.lastTimestampMs ? 16 : Math.min(100, ee - this.lastTimestampMs);
          this.lastTimestampMs = ee;
          try {
            this.poll(ee, Me)
          } finally {
            this.anyPadConnected && (this.rafId = requestAnimationFrame(this.IK))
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
      onFrame(ee) {
        return this.frameListeners.add(ee), () => {
          this.frameListeners.delete(ee)
        }
      }
      onActivePadChanged(ee) {
        return this.connectionListeners.add(ee), () => {
          this.connectionListeners.delete(ee)
        }
      }
      getActivePad() {
        return this.activeInfo
      }
      hasConnectedPad() {
        return this.anyPadConnected
      }
      onConnectedPadsChanged(ee) {
        return this.connectedListeners.add(ee), () => {
          this.connectedListeners.delete(ee)
        }
      }
      getActiveGamepad() {
        if (!this.activeInfo) return null;
        const ee = this.readPads()[this.activeInfo.index],
          Me = ee ? this.readPad(ee) : null;
        return Me && Me.id === this.activeInfo.id ? ee : null
      }
      poll(ee, Me) {
        var Pe, fe;
        const Ee = this.readPads();
        let Ne = null,
          Fe = !1;
        const ge = [],
          Ue = Math.max(Ee.length, this.slots.length);
        for (let Ze = 0; Ze < Ue; Ze++) {
          var Ke;
          const Me = Ze < Ee.length ? Ee[Ze] : null,
            Pe = Me ? this.readPad(Me) : null;
          if (!Pe || !Pe.connected || !this.isUsable(Pe)) {
            this.slots[Ze] = null;
            continue
          }
          let fe = this.slots[Ze];
          fe && fe.id === Pe.id || (fe = {
            id: Pe.id,
            Gg: [],
            leftSettled: !1,
            rightSettled: !1,
            leftRest: new Qe,
            rightRest: new Qe
          }, this.slots[Ze] = fe);
          const Ue = ue(Pe, 0),
            ke = ue(Pe, 2);
          !fe.leftSettled && Math.hypot(Ue.x, Ue.y) < Oe && (fe.leftSettled = !0), !fe.rightSettled && Math.hypot(ke.x, ke.y) < Oe && (fe.rightSettled = !0), fe.leftRest.observe(Ue, ee), fe.rightRest.observe(ke, ee);
          const ie = Re(Pe),
            de = (0, Be.p)(ie, fe.Gg),
            me = fe.Gg,
            Se = de.map(((ee, Me) => ee && !me[Me]));
          fe.Gg = de;
          const re = {
            pad: Pe,
            slot: fe,
            values: ie
          };
          Ze === (null === (Ke = this.activeInfo) || void 0 === Ke ? void 0 : Ke.index) && Pe.id === this.activeInfo.id ? (Ne = re, Fe = Se.includes(!0)) : Se.includes(!0) && ge.push({
            polled: re,
            rose: Se
          })
        }
        const ke = this.slots.some((ee => null !== ee));
        if (ke !== this.anyPadConnected) {
          this.anyPadConnected = ke;
          for (const ee of this.connectedListeners) ee()
        }
        const ie = null !== (Pe = null === (fe = Ne) || void 0 === fe ? void 0 : fe.slot.Gg) && void 0 !== Pe ? Pe : [],
          de = Fe ? void 0 : ge.find((ee => {
            let {
              rose: Me
            } = ee;
            return Me.some(((ee, Me) => ee && !ie[Me]))
          }));
        if (de ? (Ne = de.polled, this.setActive(de.polled.pad)) : this.activeInfo && !Ne && this.setActive(null), !Ne || !this.activeInfo) return;
        const me = ((ee, Me) => {
          let {
            pad: Pe,
            slot: fe,
            values: Ee
          } = ee;
          const Ne = (0, Be.r)(Me);
          return Ne.values = Ee, fe.leftSettled && (Ne.leftStick = fe.leftRest.apply(ue(Pe, 0))), fe.rightSettled && (Ne.rightStick = fe.rightRest.apply(ue(Pe, 2))), Ne
        })(Ne, ee);
        for (const Be of this.frameListeners) Be(me, Me, this.activeInfo)
      }
      readPad(ee) {
        const Me = this.readSnapshot(ee);
        return Me && (0, ie.f)(Me) ? (ee => {
          const Me = Me => {
              var Pe;
              return null !== (Pe = ee.buttons[Me]) && void 0 !== Pe ? Pe : de(!1)
            },
            Pe = Me => {
              var Pe;
              return null !== (Pe = ee.axes[Me]) && void 0 !== Pe ? Pe : 0
            },
            Be = ee.axes.length > 9,
            fe = Be ? (ee => {
              const Me = 0 !== ee;
              return {
                up: Me && (ee >= -1 && ee < -.7 || ee >= .95 && ee <= 1),
                right: Me && ee >= -.75 && ee < -.1,
                down: Me && ee >= -.2 && ee < .45,
                left: Me && ee >= .4 && ee <= 1
              }
            })(Pe(9)) : {
              up: Pe(5) < -.5,
              down: Pe(5) > .5,
              left: Pe(4) < -.5,
              right: Pe(4) > .5
            };
          return {
            ...ee,
            mapping: "standard",
            buttons: [Me(1), Me(2), Me(0), Me(3), Me(4), Me(5), Me(6), Me(7), Me(8), Me(9), Me(10), Me(11), de(fe.up), de(fe.down), de(fe.left), de(fe.right), Me(12)],
            axes: [Pe(0), Pe(1), Pe(2), Pe(Be ? 5 : 3)]
          }
        })(Me) : Me
      }
      readSnapshot(ee) {
        if (this.nativeReader) try {
          return this.nativeReader(ee)
        } catch {
          if (this.requireTrustedPads) return null
        }
        return this.requireTrustedPads ? null : (ee => {
          const Me = ee;
          return {
            index: Me.index,
            id: Me.id,
            connected: Me.connected,
            mapping: Me.mapping,
            buttons: Array.from(Me.buttons, (ee => ({
              pressed: ee.pressed,
              value: ee.value
            }))),
            axes: Array.from(Me.axes),
            vendorName: ge(ee)
          }
        })(ee)
      }
      isUsable(ee) {
        return !(0, ke.f)(ee.id) && ("standard" !== ee.mapping ? (this.warnedNonStandardIds.has(ee.id) || (this.warnedNonStandardIds.add(ee.id), console.warn(`Controller "${ee.id}" has no standard button mapping, so it is ignored.`)), !1) : !this.requireTrustedPads || this.trustedIndices.has(ee.index))
      }
      setActive(ee) {
        this.activeInfo = ee ? {
          index: ee.index,
          id: ee.id,
          family: (0, fe.c)(ee.id, ee.vendorName)
        } : null;
        for (const Me of this.connectionListeners) Me(this.activeInfo)
      }
      readPads() {
        try {
          return this.readGamepads()
        } catch (ee) {
          return this.loggedReadError || (this.loggedReadError = !0, console.warn("Reading gamepads failed; controller input is unavailable.", ee)), []
        }
      }
      wake() {
        this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.IK))
      }
    }((() => Ke ? Ke.call(navigator) : []), !0);
    Ze.listenForConnections()
  },
  10177: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ee,
      d: () => Ne,
      h: () => Qe,
      j: () => fe
    });
    var Be = Pe(10183);
    const fe = ee => {
        const Me = [];
        ee.holdingGun && Me.push({
          kind: "reload"
        }), ee.touchscreenActionButton && Me.push({
          kind: "touchButton",
          label: ee.touchscreenActionButton
        });
        for (const Ee of null !== (Pe = null === (fe = ee.customButtons) || void 0 === fe ? void 0 : fe.filter(Be.d)) && void 0 !== Pe ? Pe : []) {
          var Pe, fe;
          Me.push({
            kind: "customButton",
            id: Ee.id,
            icon: Ee.icon,
            description: Ee.description
          })
        }
        return Me
      },
      Ee = ee => ee.length >= 2,
      Ne = ee => "specialAction" !== ee.kind,
      Qe = (ee, Me) => {
        if (null === ee || null === Me) return ee === Me;
        if (ee.kind !== Me.kind) return !1;
        switch (ee.kind) {
          case "reload":
            return !0;
          case "specialAction":
            return ee.action === Me.action;
          case "customButton":
            return ee.id === Me.id && ee.icon === Me.icon;
          case "touchButton":
            return ee.label === Me.label
        }
      }
  },
  10103: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Be
    });
    const Be = {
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
  10168: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ue,
      e: () => ie,
      h: () => Ke,
      j: () => de
    });
    var Be = Pe(59),
      fe = Pe(26),
      Ee = Pe(1697),
      Ne = Pe(10177),
      Qe = Pe(10187);
    let Fe = null;
    const ge = () => Fe,
      Ue = ee => {
        (0, Ne.h)(Fe, ee) || (Fe = ee, fe.i.cU(Qe.h, Fe))
      },
      Ke = () => {
        const [ee, Me] = (0, Be.useState)(ge);
        return (0, Ee.h)(Qe.h, Me), ee
      };
    let ke = !1;
    const ie = ee => {
        ee !== ke && (ke = ee, fe.i.cU(Qe.l, ee))
      },
      de = () => {
        const [ee, Me] = (0, Be.useState)(ke);
        return (0, Ee.h)(Qe.l, Me), ee
      }
  },
  10201: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ne,
      h: () => Qe
    });
    var Be = Pe(26),
      fe = Pe(10187);
    let Ee = !1;
    const Ne = () => Ee,
      Qe = ee => {
        ee !== Ee && (Ee = ee, Be.i.cU(fe.n, Ee))
      }
  },
  10194: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Qe,
      h: () => Fe
    });
    var Be = Pe(26),
      fe = Pe(10187);
    let Ee = null,
      Ne = 0;
    const Qe = () => Ee,
      Fe = ee => {
        null === ee && null === Ee || (Ee = null === ee ? null : {
          id: ++Ne,
          holdMs: ee
        }, Be.i.cU(fe.p, Ee))
      }
  },
  10187: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ee,
      h: () => Be,
      l: () => fe,
      n: () => Qe,
      p: () => Fe,
      r: () => ge,
      s: () => Ne
    });
    const Be = "controllerActionHintChanged",
      fe = "controllerActionWheelHintChanged",
      Ee = "controllerOpenChat",
      Ne = "controllerSneakToggledChanged",
      Qe = "controllerAttackLatchedChanged",
      Fe = "controllerDropStackHoldChanged",
      ge = "controllerPickBlockHintChanged"
  },
  10203: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ne,
      c: () => Qe
    });
    var Be = Pe(26),
      fe = Pe(10187);
    let Ee = !1;
    const Ne = () => Ee,
      Qe = ee => {
        ee !== Ee && (Ee = ee, Be.i.cU(fe.r, Ee))
      }
  },
  10273: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ne,
      i: () => Qe
    });
    var Be = Pe(26),
      fe = Pe(10187);
    let Ee = !1;
    const Ne = () => Ee,
      Qe = ee => {
        ee !== Ee && (Ee = ee, Be.i.cU(fe.s, Ee))
      }
  },
  10146: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Be
    });
    class Be {
      constructor() {
        this.downAtMs = null
      }
      update(ee, Me, Pe, Be) {
        if (ee) return this.downAtMs = Pe, null;
        if (null === this.downAtMs) return null;
        const fe = Pe - this.downAtMs >= Be;
        return Me ? fe ? (this.downAtMs = null, "hold") : null : (this.downAtMs = null, fe ? "hold" : "tap")
      }
      release() {
        this.downAtMs = null
      }
    }
  },
  9672: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ke,
      f: () => ke,
      g: () => Qe,
      j: () => Ze,
      m: () => ue
    });
    var Be = Pe(36),
      fe = Pe(9637),
      Ee = Pe(9611);
    const Ne = (() => {
        try {
          return Pe(9674)
        } catch {
          return null
        }
      })(),
      Qe = [...Ee.O, "LeftStick", "RightStick"],
      Fe = new Map,
      ge = {
        xbox: "xbox",
        playstation: "playstation",
        nintendo: "nintendo",
        steamdeck: "steamdeck",
        generic: "xbox"
      },
      Ue = (new Set(Object.values(ge)), {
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
      Ke = (ee, Me) => {
        var Pe, Be;
        return null !== (Pe = null === (Be = Ue[ge[ee]]) || void 0 === Be ? void 0 : Be[Me]) && void 0 !== Pe ? Pe : 1
      },
      ke = (ee, Me) => {
        const Pe = `./${ge[ee]}/${Me}.svg`;
        let Be = Fe.get(Pe);
        return void 0 === Be && (Be = Ne ? Ne(Pe) : "", Fe.set(Pe, Be)), Be
      },
      ie = new Set,
      de = [],
      me = ee => {
        if (!ie.has(ee)) {
          ie.add(ee);
          for (const Me of Qe) {
            const Pe = ke(ee, Me);
            if (Pe) {
              const ee = new Image;
              ee.crossOrigin = "anonymous", ee.src = Pe, de.push(ee)
            }
          }
        }
      },
      Oe = "controllerGlyphFamily";
    let Re = null;
    const ue = ee => {
        ee !== Re && (Re = ee, Be.k.setItem(Oe, ee), me(ee))
      },
      Ze = () => {
        const ee = Be.k.getItem(Oe);
        (0, fe.i)(ee) && ee !== Re && (Re = ee, me(ee))
      }
  },
  10302: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Le,
      e: () => Ce
    });
    var Be = Pe(59),
      fe = Pe(26),
      Ee = Pe(1697),
      Ne = Pe(9623),
      Qe = Pe(9607),
      Fe = Pe(9652),
      ge = Pe(9635);
    const Ue = {
        x: 0,
        y: 0,
        z: 0
      },
      Ke = Math.PI / 180,
      ke = ee => Math.hypot(ee.x, ee.y, ee.z),
      ie = (ee, Me) => ({
        x: ee.x * Me,
        y: ee.y * Me,
        z: ee.z * Me
      }),
      de = (ee, Me) => ({
        x: ee.x + Me.x,
        y: ee.y + Me.y,
        z: ee.z + Me.z
      }),
      me = (ee, Me) => ({
        x: ee.x - Me.x,
        y: ee.y - Me.y,
        z: ee.z - Me.z
      }),
      Oe = ee => {
        const Me = ke(ee);
        return 0 === Me ? Ue : ie(ee, 1 / Me)
      },
      Re = ee => ({
        min: {
          ...ee
        },
        max: {
          ...ee
        }
      }),
      ue = (ee, Me) => ({
        min: {
          x: Math.min(ee.min.x, Me.x),
          y: Math.min(ee.min.y, Me.y),
          z: Math.min(ee.min.z, Me.z)
        },
        max: {
          x: Math.max(ee.max.x, Me.x),
          y: Math.max(ee.max.y, Me.y),
          z: Math.max(ee.max.z, Me.z)
        }
      }),
      Ze = (ee, Me) => ee.max.x - ee.min.x <= Me && ee.max.y - ee.min.y <= Me && ee.max.z - ee.min.z <= Me;
    class Se {
      constructor() {
        this.bias = Ue, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = Ue, this.windowSec = 0
      }
      update(ee) {
        const Me = this.gyroRange ? ue(this.gyroRange, ee.gyro) : Re(ee.gyro),
          Pe = ee.accel ? this.accelRange ? ue(this.accelRange, ee.accel) : Re(ee.accel) : null;
        if (!Ze(Me, 1) || Pe && !Ze(Pe, .01)) return void this.restartWindow(ee);
        if (this.gyroRange = Me, this.accelRange = Pe, this.sum = de(this.sum, ie(ee.gyro, ee.dtSec)), this.windowSec += ee.dtSec, this.windowSec < 1) return;
        const Be = ie(this.sum, 1 / this.windowSec);
        if (ke(Be) > 5) return;
        const fe = me(Be, this.bias);
        let Ee = 0;
        !this.calibrated || this.windowSec >= 3 ? Ee = 1 : ke(fe) <= 1 && (Ee = Math.min(1, ee.dtSec / 1)), this.bias = de(this.bias, ie(fe, Ee)), this.calibrated = this.calibrated || Ee > 0
      }
      correct(ee) {
        return me(ee, this.bias)
      }
      getBias() {
        return this.bias
      }
      isCalibrated() {
        return this.calibrated
      }
      reset() {
        this.bias = Ue, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = Ue, this.windowSec = 0
      }
      restartWindow(ee) {
        this.gyroRange = Re(ee.gyro), this.accelRange = ee.accel ? Re(ee.accel) : null, this.sum = Ue, this.windowSec = 0
      }
    }
    class re {
      constructor() {
        this.down = null
      }
      update(ee, Me, Pe) {
        const Be = Oe(ie(Me, -1));
        if (!this.down) return this.down = Be, Be;
        const fe = ie(ee, Ke * Pe),
          Ee = this.down,
          Ne = {
            x: Ee.x - (fe.y * Ee.z - fe.z * Ee.y),
            y: Ee.y - (fe.z * Ee.x - fe.x * Ee.z),
            z: Ee.z - (fe.x * Ee.y - fe.y * Ee.x)
          },
          Qe = 0 === ke(Be) ? 0 : Math.min(1, Pe / .25);
        var Fe, ge;
        return this.down = Oe((ge = Qe, de(Fe = Ne, ie(me(Be, Fe), ge)))), this.down
      }
      reset() {
        this.down = null
      }
    }
    class Ie {
      constructor() {
        this.entries = [], this.windowSec = 0
      }
      apply(ee, Me, Pe) {
        const Be = Math.hypot(ee, Me),
          fe = Math.max(0, Math.min(1, (Be - 2) / 2)),
          Ee = {
            yaw: ee * (1 - fe),
            pitch: Me * (1 - fe),
            dtSec: Pe
          };
        for (this.entries.push(Ee), this.windowSec += Pe; this.entries.length > 1 && this.windowSec - this.entries[0].dtSec >= .125;) this.windowSec -= this.entries[0].dtSec, this.entries.shift();
        let Ne = 0,
          Qe = 0;
        for (const ge of this.entries) Ne += ge.yaw * ge.dtSec, Qe += ge.pitch * ge.dtSec;
        const Fe = this.windowSec > 0 ? {
          yaw: Ne / this.windowSec,
          pitch: Qe / this.windowSec
        } : {
          yaw: Ee.yaw,
          pitch: Ee.pitch
        };
        return {
          yaw: ee * fe + Fe.yaw,
          pitch: Me * fe + Fe.pitch
        }
      }
      reset() {
        this.entries = [], this.windowSec = 0
      }
    }
    class De {
      constructor() {
        this.calibrator = new Se, this.gravity = new re, this.smoother = new Ie
      }
      process(ee, Me, Pe) {
        const Be = Math.max(0, Math.min(.05, Me));
        this.calibrator.update({
          ...ee,
          dtSec: Be
        });
        const fe = this.calibrator.correct(ee.gyro);
        let Ee = fe.y;
        "player" === Pe && ee.accel && (Ee = ((ee, Me) => {
          const Pe = ee.y * Me.y + ee.z * Me.z;
          return -Math.sign(Pe) * Math.min(1.41 * Math.abs(Pe), Math.hypot(ee.y, ee.z))
        })(fe, this.gravity.update(fe, ee.accel, Be)));
        const Ne = this.smoother.apply(Ee, fe.x, Be),
          Qe = ((ee, Me) => {
            const Pe = Math.hypot(ee, Me);
            if (Pe >= 1) return {
              yaw: ee,
              pitch: Me
            };
            const Be = Pe / 1;
            return {
              yaw: ee * Be,
              pitch: Me * Be
            }
          })(Ne.yaw, Ne.pitch);
        return {
          yawDeg: Qe.yaw * Be,
          pitchDeg: Qe.pitch * Be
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
    const be = (ee, Me) => {
      var Pe, Be, fe;
      const Ee = Me * Ke,
        Ne = null !== (Pe = ee.beta) && void 0 !== Pe ? Pe : 0,
        Qe = null !== (Be = ee.gamma) && void 0 !== Be ? Be : 0;
      return {
        x: Ne * Math.cos(Ee) - Qe * Math.sin(Ee),
        y: Ne * Math.sin(Ee) + Qe * Math.cos(Ee),
        z: null !== (fe = ee.alpha) && void 0 !== fe ? fe : 0
      }
    };
    var ve = Pe(10305);
    class ne {
      constructor(ee, Me, Pe) {
        this.hid = ee, this.sink = Me, this.onControllersChanged = Pe, this.controllers = new Map, this.running = !1, this.openedCount = 0, this.opening = new Set, this.disconnectedWhileOpening = new Set, this.switchPacketCounter = 0, this.onConnect = ee => {
          this.openController(ee.device).catch((ee => {
            console.warn("Could not open motion controller", ee)
          }))
        }, this.onDisconnect = ee => {
          this.opening.has(ee.device) && this.disconnectedWhileOpening.add(ee.device);
          const Me = this.controllers.get(ee.device);
          Me && (this.forget(Me), this.onControllersChanged())
        }
      }
      async start() {
        if (this.running) return;
        this.running = !0, this.hid.addEventListener("connect", this.onConnect), this.hid.addEventListener("disconnect", this.onDisconnect);
        const ee = await this.hid.getDevices();
        for (const Me of ee) await this.openController(Me).catch((ee => {
          console.warn("Could not open motion controller", ee)
        }))
      }
      stop() {
        this.running = !1, this.hid.removeEventListener("connect", this.onConnect), this.hid.removeEventListener("disconnect", this.onDisconnect);
        for (const ee of [...this.controllers.values()]) this.forget(ee);
        this.onControllersChanged()
      }
      async request() {
        const ee = await this.hid.requestDevice({
          filters: ve.m
        });
        let Me = 0;
        for (const Pe of ee) await this.openController(Pe).catch((ee => {
          console.warn("Could not open motion controller", ee), Me++
        }));
        return Me
      }
      async hasGrantedController() {
        return (await this.hid.getDevices()).some((ee => null !== (0, ve.h)(ee.vendorId, ee.productId)))
      }
      getConnectedKinds() {
        return [...this.controllers.values()].map((ee => ee.kind))
      }
      forget(ee) {
        ee.device.removeEventListener("inputreport", ee.onReport), this.controllers.get(ee.device) === ee && this.controllers.delete(ee.device)
      }
      async openController(ee) {
        const Me = (0, ve.h)(ee.vendorId, ee.productId);
        if (!Me || !this.running || this.controllers.has(ee) || this.opening.has(ee)) return;
        this.opening.add(ee);
        let Pe = !1;
        try {
          ee.opened || await ee.open()
        } finally {
          this.opening.delete(ee), Pe = this.disconnectedWhileOpening.delete(ee)
        }
        if (Pe) return void ee.close().catch((ee => {
          console.debug("Could not close an unplugged motion controller", ee)
        }));
        if (!this.running) return;
        const Be = {
          device: ee,
          kind: Me,
          lastClock: null,
          lastEventMs: null,
          lastReadingMs: -1 / 0,
          openedOrder: this.openedCount++,
          onReport: ee => {
            this.onReport(Be, ee)
          }
        };
        this.controllers.set(ee, Be), ee.addEventListener("inputreport", Be.onReport), this.onControllersChanged();
        try {
          await this.enableMotion(Be)
        } catch (fe) {
          console.warn(`Could not turn on motion for ${Me}`, fe), this.controllers.get(ee) === Be && (this.forget(Be), this.onControllersChanged())
        }
      }
      async enableMotion(ee) {
        let {
          device: Me,
          kind: Pe
        } = ee;
        if ((0, ve.j)(Pe))
          for (const Be of ve.A[Pe]) await Me.receiveFeatureReport(Be).catch((ee => {
            console.debug(`Motion controller feature report ${Be} unavailable`, ee)
          }));
        else
          for (let Be = 0; Be < 2; Be++)
            for (const {
                subcommand: ee,
                args: Pe
              }
              of ve.E) await Me.sendReport(ve.F, (0, ve.d)(this.switchPacketCounter++, ee, Pe)), await new Promise((ee => {
              setTimeout(ee, 60)
            }))
      }
      onReport(ee, Me) {
        const Pe = (0, ve.v)(ee.kind, Me.reportId, Me.data, ee.device.productId);
        if (!Pe) return;
        const Be = null === ee.lastEventMs ? 0 : (Me.timeStamp - ee.lastEventMs) / 1e3;
        ee.lastEventMs = Me.timeStamp;
        let fe = Pe.dtSec;
        if (null !== fe && Be > 0 && (fe = Math.max(.001, Math.min(.017, Be / Pe.readings.length))), null === fe && null !== Pe.sensorClock && (0, ve.j)(ee.kind)) {
          const Me = (0, ve.x)(ee.kind, ee.lastClock, Pe.sensorClock);
          ee.lastClock = Pe.sensorClock, fe = 0 === Me ? null : Me
        }
        if (ee.lastReadingMs = Me.timeStamp, this.isPreferred(ee, Me.timeStamp))
          for (const Ne of Pe.readings) {
            var Ee;
            this.sink(Ne, null !== (Ee = fe) && void 0 !== Ee ? Ee : Be, `hid${ee.openedOrder}`)
          }
      }
      isPreferred(ee, Me) {
        const Pe = ee => 1e6 * ve.s[ee.kind] + ee.openedOrder;
        for (const Be of this.controllers.values())
          if (Be !== ee && Me - Be.lastReadingMs < 500 && Pe(Be) < Pe(ee)) return !1;
        return !0
      }
    }
    var Ae = Pe(105);
    const ae = () => DeviceMotionEvent,
      oe = () => "undefined" !== typeof window && "undefined" !== typeof DeviceMotionEvent && window.isSecureContext && (0, Ae.isMobile)(),
      we = () => {
        var ee;
        const Me = null === (ee = window.screen.orientation) || void 0 === ee ? void 0 : ee.angle;
        return "number" === typeof Me ? Me : "number" === typeof window.orientation ? window.orientation : 0
      };
    class Je {
      constructor(ee, Me) {
        this.sink = ee, this.onStateChanged = Me, this.state = "off", this.lastEventMs = null, this.noSensorTimer = null, this.wanted = !1, this.permissionRequest = null, this.granted = !1, this.onGesture = () => {
          this.requestPermission().catch((ee => {
            console.warn("Could not enable the motion sensor", ee)
          }))
        }, this.onMotion = ee => {
          const Me = ee.rotationRate;
          if (!Me || null === Me.alpha && null === Me.beta && null === Me.gamma) return;
          const Pe = null === this.lastEventMs ? 0 : (ee.timeStamp - this.lastEventMs) / 1e3;
          this.lastEventMs = ee.timeStamp, this.clearNoSensorTimer(), this.setState("on"), this.sink({
            gyro: be(Me, we()),
            accel: null
          }, Pe, "phone")
        }
      }
      getState() {
        return this.state
      }
      start() {
        if (this.wanted = !0, "off" === this.state) return "function" !== typeof ae().requestPermission || this.granted ? void this.listen() : (this.setState("needsPermission"), void this.armGestureRequest())
      }
      requestPermission() {
        return this.permissionRequest || (this.permissionRequest = this.askPermission().finally((() => {
          this.permissionRequest = null
        }))), this.permissionRequest
      }
      async askPermission() {
        const ee = ae().requestPermission;
        if (!this.wanted) return;
        if ("function" !== typeof ee) return void this.listen();
        let Me;
        this.disarmGestureRequest();
        try {
          Me = await ee.call(DeviceMotionEvent)
        } catch (Pe) {
          throw this.wanted && "needsPermission" === this.state && this.armGestureRequest(), Pe
        }
        this.wanted && ("granted" === Me ? (this.granted = !0, this.listen()) : this.setState("denied"))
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
      setState(ee) {
        this.state !== ee && (this.state = ee, this.onStateChanged())
      }
    }
    const Xe = "controllerGyroStatusChanged",
      le = {
        fC: 0,
        gC: 0
      },
      Ge = ee => {
        var Me, Pe;
        return "undefined" === typeof document || (null === (Me = null === (Pe = document.featurePolicy) || void 0 === Pe ? void 0 : Pe.allowsFeature(ee)) || void 0 === Me || Me)
      };
    class Ve {
      constructor() {
        this.processor = new De, this.hid = void 0, this.hidBlocked = void 0, this.phone = void 0, this.phoneBlocked = void 0, this.source = null, this.pendingYawDeg = 0, this.pendingPitchDeg = 0, this.lastDrainMs = -1 / 0, this.lastHidReadingMs = -1 / 0, this.running = !1, this.phoneRunning = !1, this.syncWithSettings = ee => {
          const Me = ee.gyroAiming && Qe.f.hasConnectedPad();
          var Pe, Be;
          Me !== this.phoneRunning && (this.phoneRunning = Me, Me ? null === (Pe = this.phone) || void 0 === Pe || Pe.start() : null === (Be = this.phone) || void 0 === Be || Be.stop());
          if (ee.gyroAiming !== this.running) {
            var fe, Ee;
            if (this.running = ee.gyroAiming, this.running) null === (fe = this.hid) || void 0 === fe || fe.start().catch((ee => {
              console.warn("Could not open motion controllers", ee)
            }));
            else null === (Ee = this.hid) || void 0 === Ee || Ee.stop(), this.processor.reset(), this.source = null, this.discardPending();
            this.publishStatus()
          }
        }, this.publishStatus = () => {
          fe.i.cU(Xe, this.getStatus())
        };
        const ee = (() => {
            var ee;
            return "undefined" !== typeof navigator && window.isSecureContext && null !== (ee = navigator.hid) && void 0 !== ee ? ee : null
          })(),
          Me = Ge("hid");
        this.hidBlocked = null !== ee && !Me, this.hid = ee && Me ? new ne(ee, ((ee, Me, Pe) => {
          this.lastHidReadingMs = performance.now(), this.feed(ee, Me, "player", Pe)
        }), this.publishStatus) : null;
        const Pe = Ge("accelerometer") && Ge("gyroscope");
        this.phoneBlocked = oe() && !Pe, this.phone = oe() && Pe ? new Je(((ee, Me, Pe) => {
          performance.now() - this.lastHidReadingMs >= 500 && this.feed(ee, Me, "local", Pe)
        }), this.publishStatus) : null, fe.i.subscribe(ge.e, this.syncWithSettings), Qe.f.onConnectedPadsChanged((() => {
          this.syncWithSettings((0, ge.i)()), this.publishStatus()
        })), this.syncWithSettings((0, ge.i)())
      }
      isSupported() {
        return null !== this.hid || null !== this.phone
      }
      getStatus() {
        var ee, Me, Pe, Be;
        return {
          hidSupported: null !== this.hid,
          hidBlocked: this.hidBlocked,
          phoneSupported: null !== this.phone,
          phoneBlocked: this.phoneBlocked,
          controllers: null !== (ee = null === (Me = this.hid) || void 0 === Me ? void 0 : Me.getConnectedKinds()) && void 0 !== ee ? ee : [],
          phoneMotion: null !== (Pe = null === (Be = this.phone) || void 0 === Be ? void 0 : Be.getState()) && void 0 !== Pe ? Pe : "off",
          padConnected: Qe.f.hasConnectedPad()
        }
      }
      async connectController() {
        return this.hid ? this.hid.request() : 0
      }
      async connectControllerIfNoneGranted() {
        this.hid && !await this.hid.hasGrantedController() && await this.hid.request()
      }
      async allowPhoneMotion() {
        var ee;
        await (null === (ee = this.phone) || void 0 === ee ? void 0 : ee.requestPermission())
      }
      drainLookDelta() {
        const ee = performance.now();
        ee - this.lastDrainMs > 500 && this.discardPending(), this.lastDrainMs = ee;
        const Me = {
          yawDeg: this.pendingYawDeg,
          pitchDeg: this.pendingPitchDeg
        };
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0;
        const Pe = (0, ge.i)();
        return Pe.gyroAiming && (ee => {
          let {
            activation: Me,
            isHeld: Pe,
            useButton: Be,
            gyroButton: fe
          } = ee;
          return "always" === Me || Pe("aiming" === Me ? Be : fe)
        })({
          activation: Pe.gyroActivation,
          isHeld: ee => Fe.c.isButtonHeld(ee),
          useButton: (0, Ne.k)("use"),
          gyroButton: Pe.gyroButton
        }) ? ((ee, Me) => ({
          fC: -ee.yawDeg * Me * Ke,
          gC: -ee.pitchDeg * Me * Ke
        }))(Me, Pe.gyroSensitivity) : le
      }
      discardPending() {
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0
      }
      injectMotion(ee, Me) {
        this.feed(ee, Me, "local", "injected")
      }
      getCalibration() {
        return this.processor.getCalibration()
      }
      feed(ee, Me, Pe, Be) {
        this.source !== Be && (this.processor.reset(), this.source = Be);
        const fe = this.processor.process(ee, Me, Pe);
        this.pendingYawDeg += fe.yawDeg, this.pendingPitchDeg += fe.pitchDeg
      }
    }
    let ye = null;
    const Le = () => (ye || (ye = new Ve), ye),
      Ce = () => {
        const [ee, Me] = (0, Be.useState)((() => Le().getStatus()));
        return (0, Ee.h)(Xe, Me), (0, Be.useEffect)((() => {
          Me(Le().getStatus())
        }), []), ee
      }
  },
  10305: (ee, Me, Pe) => {
    Pe.d(Me, {
      A: () => De,
      E: () => Ie,
      F: () => Ze,
      d: () => re,
      h: () => Fe,
      j: () => Be,
      m: () => Qe,
      o: () => ge,
      s: () => Ue,
      v: () => ue,
      x: () => Oe
    });
    const Be = ee => "dualShock4" === ee || "dualSense" === ee,
      fe = 1356,
      Ee = 1406,
      Ne = [{
        vendorId: fe,
        productId: 1476,
        kind: "dualShock4"
      }, {
        vendorId: fe,
        productId: 2508,
        kind: "dualShock4"
      }, {
        vendorId: fe,
        productId: 2976,
        kind: "dualShock4"
      }, {
        vendorId: fe,
        productId: 3302,
        kind: "dualSense"
      }, {
        vendorId: fe,
        productId: 3570,
        kind: "dualSense"
      }, {
        vendorId: Ee,
        productId: 8201,
        kind: "switchPro"
      }, {
        vendorId: Ee,
        productId: 8198,
        kind: "joyConLeft"
      }, {
        vendorId: Ee,
        productId: 8199,
        kind: "joyConRight"
      }],
      Qe = Ne.map((ee => {
        let {
          vendorId: Me,
          productId: Pe
        } = ee;
        return {
          vendorId: Me,
          productId: Pe
        }
      })),
      Fe = (ee, Me) => {
        var Pe, Be;
        return null !== (Pe = null === (Be = Ne.find((Pe => Pe.vendorId === ee && Pe.productId === Me))) || void 0 === Be ? void 0 : Be.kind) && void 0 !== Pe ? Pe : null
      },
      ge = {
        dualShock4: "DualShock 4",
        dualSense: "DualSense",
        switchPro: "Switch Pro Controller",
        joyConLeft: "Joy-Con (L)",
        joyConRight: "Joy-Con (R)"
      },
      Ue = {
        dualSense: 0,
        dualShock4: 0,
        switchPro: 0,
        joyConRight: 1,
        joyConLeft: 2
      },
      Ke = 2e3 / 32767,
      ke = 1 / 8192,
      ie = 936 / 13371,
      de = (ee, Me, Pe) => ({
        x: ee.getInt16(Me, !0) * Pe,
        y: ee.getInt16(Me + 2, !0) * Pe,
        z: ee.getInt16(Me + 4, !0) * Pe
      }),
      me = ee => 0 === ee.x && 0 === ee.y && 0 === ee.z,
      Oe = (ee, Me, Pe) => null === Me ? null : "dualShock4" === ee ? 16 * (Pe - Me & 65535) / 3 / 1e6 : (Pe - Me >>> 0) / 3 / 1e6,
      Re = (ee, Me) => "joyConRight" === Me ? {
        x: ee.y,
        y: -ee.z,
        z: -ee.x
      } : {
        x: -ee.y,
        y: ee.z,
        z: -ee.x
      },
      ue = (ee, Me, Pe, fe) => Be(ee) ? ((ee, Me, Pe, Be) => {
        const fe = ((ee, Me, Pe) => "dualShock4" === ee ? 1 === Me && Pe >= 63 ? 0 : 17 === Me && Pe >= 65 ? 2 : null : 1 === Me && Pe >= 62 ? 0 : 49 === Me && Pe >= 63 ? 1 : null)(ee, Me, Pe.byteLength);
        if (null === fe) return null;
        if (2976 === Be && 1 === Me && 0 !== (4 & Pe.getUint8(30))) return null;
        const Ee = fe + ("dualShock4" === ee ? 12 : 15),
          Ne = de(Pe, Ee, Ke),
          Qe = de(Pe, Ee + 6, ke);
        return me(Ne) && me(Qe) ? null : {
          readings: [{
            gyro: Ne,
            accel: Qe
          }],
          dtSec: null,
          sensorClock: "dualShock4" === ee ? Pe.getUint16(fe + 9, !0) : Pe.getUint32(fe + 27, !0)
        }
      })(ee, Me, Pe, fe) : ((ee, Me, Pe) => {
        if (48 !== Me && 49 !== Me || Pe.byteLength < 48) return null;
        const Be = [];
        for (let fe = 0; fe < 3; fe++) {
          const Me = de(Pe, 12 + 12 * fe, 244e-6),
            Ee = de(Pe, 18 + 12 * fe, ie);
          if (me(Ee) && me(Me)) return null;
          Be.push({
            gyro: Re(Ee, ee),
            accel: Re(Me, ee)
          })
        }
        return {
          readings: Be,
          dtSec: .005,
          sensorClock: null
        }
      })(ee, Me, Pe),
      Ze = 1,
      Se = [0, 1, 64, 64, 0, 1, 64, 64],
      re = (ee, Me, Pe) => new Uint8Array([15 & ee, ...Se, Me, ...Pe]),
      Ie = [{
        subcommand: 64,
        args: [1]
      }, {
        subcommand: 3,
        args: [48]
      }],
      De = {
        dualShock4: [2, 5],
        dualSense: [5]
      }
  },
  9656: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ve,
      h: () => xe,
      j: () => Ie,
      l: () => ie.j,
      n: () => Ce,
      q: () => Le,
      s: () => De,
      w: () => We,
      y: () => ie.p,
      C: () => ie.u,
      E: () => He,
      G: () => ie.y,
      I: () => Je
    });
    var Be = Pe(59),
      fe = Pe(24),
      Ee = Pe(26),
      Ne = Pe(1697),
      Qe = Pe(1465),
      Fe = Pe(9635),
      ge = Pe(9665),
      Ue = Pe(9614),
      Ke = Pe(9607),
      ke = Pe(9672),
      ie = Pe(1646),
      de = Pe(9611),
      me = Pe(10091),
      Oe = Pe(5309),
      Re = Pe(126);
    class ue {
      constructor(ee) {
        this.deps = ee, this.pads = new Map
      }
      observe(ee, Me, Pe) {
        if (!this.deps.touchOnly) return;
        const Be = this.pads.get(Me.id);
        "proven" !== Be && Pe ? (this.pads.set(Me.id, "proven"), void 0 !== Be && this.deps.onReleased(Me, ee, ee.timestampMs - Be)) : void 0 === Be && (this.pads.set(Me.id, ee.timestampMs), this.deps.onHeld(Me, ee)), this.deps.setMayHide("proven" === this.pads.get(Me.id))
      }
    }
    const Ze = ee => ee.values.flatMap(((ee, Me) => ee >= de.I ? [String(Me)] : [])).join(",") || "none",
      Se = (ee, Me, Be, fe, Ee) => {
        const Ne = (0, ie.f)(),
          Qe = document.visibilityState,
          Fe = document.hasFocus(),
          ge = "Gg" === ee ? "touch HUD pad held" : "touch HUD pad released";
        Promise.all([Promise.resolve().then((() => Pe(4178))), Promise.resolve().then((() => Pe(1478))), Promise.resolve().then((() => Pe(151)))]).then((Pe => {
          let [{
            logControllerHudHoldToGtag: Ue
          }, {
            logClientLineFromEveryPage: Ke
          }, {
            siteUsed: ke
          }] = Pe;
          Ue(ee, Me.family, null === Ee ? void 0 : Math.round(Ee / 1e3)), Ke(ge, re(Me, Be, fe, Ee, Ne, Qe, Fe, ke))
        }), (() => {}))
      },
      re = (ee, Me, Pe, Be, fe, Ee, Ne, Qe) => {
        var Fe;
        const ge = {
          pad_id: ee.id.slice(0, 120),
          pad_family: ee.family,
          pad_mapping: null !== (Fe = null === Pe || void 0 === Pe ? void 0 : Pe.mapping) && void 0 !== Fe ? Fe : "unread",
          pad_axes: Pe ? String(Pe.axes.length) : "unread",
          pad_buttons: Pe ? String(Pe.buttons.length) : "unread",
          pressed: Ze(Me),
          ms_since_touch: null === fe ? "none" : String(Math.round(Me.timestampMs - fe)),
          visibility: Ee,
          focused: String(Ne),
          site: Qe
        };
        return null !== Be && (ge.held_ms = String(Math.round(Be))), ge
      };
    const Ie = ee => !ee.repeat && !(0, me.e)(ee.key),
      De = "PadHidesCursor";
    let be = !1;
    const ve = ee => {
        ee !== be && (be = ee, document.documentElement.classList.toggle(De, ee))
      },
      ne = new class {
        constructor() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
        observe(ee) {
          let Me = !1,
            Pe = !1;
          ee.values.forEach(((ee, Be) => {
            const fe = ee >= (this.buttonsDown[Be] ? de.J : de.I);
            fe && !this.buttonsDown[Be] && (Me = !0, Pe = !0), this.buttonsDown[Be] = fe
          }));
          return [ee.leftStick, ee.rightStick].forEach(((ee, Be) => {
            const fe = this.stickAnchors[Be];
            Math.hypot(ee.x, ee.y) < (fe ? de.J : .3) ? this.stickAnchors[Be] = null : (!fe || Math.hypot(ee.x - fe.x, ee.y - fe.y) >= .3) && (this.stickAnchors[Be] = {
              x: ee.x,
              y: ee.y
            }, Me = !0, Pe ||= !fe)
          })), Me && (this.lastActivityMs = ee.timestampMs), this.onlyMovedOn = Me && !Pe, Me
        }
        wasOnlyMoveOn() {
          return this.onlyMovedOn
        }
        isHolding(ee) {
          return !(ee - this.lastActivityMs >= 1e3) && (this.buttonsDown.some((ee => ee)) || this.stickAnchors.some((ee => null !== ee)))
        }
        isStickOffRest() {
          return this.stickAnchors.some((ee => null !== ee))
        }
        reset() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
      },
      Ae = (ae = () => Ke.f.getActiveGamepad(), new ue({
        touchOnly: "touchOnly" === (0, Re.b)(),
        setMayHide: ie.q,
        onHeld: (ee, Me) => {
          Se("Gg", ee, Me, ae(), null)
        },
        onReleased: (ee, Me, Pe) => {
          Se("released", ee, Me, ae(), Pe)
        }
      }));
    var ae;
    let oe = null,
      we = !1;
    const Je = () => we;
    let Xe = null,
      le = !1,
      Ge = null;
    const Ve = () => Ge;
    let ye = !1;
    const Le = (ee, Me) => {
        if (!ne.observe(ee)) return !1;
        if (Ae.observe(ee, Me, ne.isStickOffRest()), ye && ne.wasOnlyMoveOn() && !(0, ie.j)()) return !1;
        ye = !1, we = !1;
        const Pe = !(0, ie.j)();
        return Pe && (oe = ee, Ge = !be && le && Xe ? {
          ...Xe
        } : null), le = !1, (0, ie.p)("gamepad"), ve(!0), (0, ke.m)((0, Fe.l)()), Pe
      },
      Ce = ee => !(0, ie.j)() || ee === oe,
      We = () => {
        ne.reset()
      },
      Ye = () => {
        const ee = fe.d.get("activeInputDevice"),
          Me = "gamepad" === ee ? Ke.f.getActivePad() : null;
        return {
          device: ee,
          inGame: (0, Qe.z)(),
          padMovesMouse: null !== Me && (0, Ue.d)(Me.id)
        }
      },
      Te = ee => {
        document.pointerLockElement ? Xe = null : (Xe ??= {
          x: 0,
          y: 0
        }, Xe.x = ee.clientX, Xe.y = ee.clientY)
      },
      xe = () => {
        const ee = new Oe.c,
          Me = Me => {
            ee.reset(), ye = !1, (0, ie.p)(Me)
          },
          Pe = ee => {
            if (ee.isTrusted) {
              if (ee instanceof KeyboardEvent) {
                if ((0, ie.m)(ee), !Ie(ee)) return;
                we = !0
              }
              if (ee instanceof PointerEvent && "touch" === ee.pointerType) return Xe = null, void Me("touch");
              ee instanceof PointerEvent && (Te(ee), le = !0), ("pointerdown" !== ee.type || (ee => {
                let {
                  device: Me,
                  inGame: Pe,
                  padMovesMouse: Be
                } = ee;
                return !("gamepad" === Me && Be && Pe)
              })(Ye())) && Me("keyboardMouse")
            }
          },
          Be = ee => {
            ee.isTrusted && (Xe = null, Me("touch"))
          },
          Ne = ee => {
            ee.isTrusted && "touch" !== ee.pointerType && !ee.relatedTarget && (Xe = null)
          },
          Qe = Pe => {
            if (!Pe.isTrusted || "touch" === Pe.pointerType) return;
            Te(Pe);
            const Be = Pe.movementX || 0,
              Ee = Pe.movementY || 0;
            if (0 === Be && 0 === Ee) return;
            if (le = !0, ve(!1), "keyboardMouse" === fe.d.get("activeInputDevice")) return;
            const Ne = ne.isHolding(Pe.timeStamp),
              Qe = Ye(),
              Fe = (ee => {
                let {
                  device: Me,
                  inGame: Pe,
                  padMovesMouse: Be,
                  padHolding: fe
                } = ee;
                return ("gamepad" !== Me || !Be) && "keyboardMouse" !== Me && (Pe || !fe)
              })({
                ...Qe,
                inGame: Qe.inGame && (0, ge.e)(),
                padHolding: Ne
              });
            Fe && ee.add(Be, Ee, Pe.timeStamp) && (Me("keyboardMouse"), ye = ne.isStickOffRest())
          },
          Fe = ee => {
            ve("gamepad" === ee)
          },
          Ue = {
            capture: !0,
            passive: !0
          };
        window.addEventListener("keydown", Pe, Ue), window.addEventListener("pointerdown", Pe, Ue), window.addEventListener("wheel", Pe, Ue), window.addEventListener("touchstart", Be, Ue), window.addEventListener("pointermove", Qe, Ue), window.addEventListener("pointerout", Ne, Ue);
        const Ke = Ee.i.subscribe("appManagerUpdated|activeInputDevice", Fe);
        return Fe(fe.d.get("activeInputDevice")), () => {
          window.removeEventListener("keydown", Pe, Ue), window.removeEventListener("pointerdown", Pe, Ue), window.removeEventListener("wheel", Pe, Ue), window.removeEventListener("touchstart", Be, Ue), window.removeEventListener("pointermove", Qe, Ue), window.removeEventListener("pointerout", Ne, Ue), Xe = null, Ee.i.unsubscribe(Ke), ve(!1)
        }
      },
      He = () => {
        const [ee, Me] = (0, Be.useState)(Fe.l);
        return (0, Ne.h)(Fe.d, (() => {
          Me((0, Fe.l)())
        })), (0, Ne.h)(Ke.d, (() => {
          Me((0, Fe.l)())
        })), ee
      }
  },
  9637: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Be,
      i: () => fe
    });
    const Be = ["xbox", "playstation", "nintendo", "steamdeck", "generic"],
      fe = ee => Be.includes(ee)
  },
  10126: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ne,
      d: () => Ee,
      g: () => Fe,
      h: () => Qe
    });
    var Be = Pe(1697),
      fe = Pe(1661);
    const Ee = "controllerInventoryCursorChanged",
      Ne = {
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
      Qe = () => {
        var ee, Me;
        return (0, Be.i)(Ee, null !== (ee = null === (Me = (0, fe.f)()) || void 0 === Me ? void 0 : Me.getInventoryCursorState()) && void 0 !== ee ? ee : Ne)
      },
      Fe = () => {
        var ee, Me;
        return null !== (ee = null === (Me = (0, fe.f)()) || void 0 === Me ? void 0 : Me.isPadSteppingSlots()) && void 0 !== ee && ee
      }
  },
  10120: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => ke,
      d: () => Qe,
      e: () => Fe,
      h: () => Ne,
      j: () => Ee,
      n: () => Ue,
      q: () => Ke
    });
    let Be = null;
    const fe = new Set,
      Ee = ee => (Be = ee, () => {
        if (Be === ee) {
          Be = null;
          for (const ee of fe) ee()
        }
      }),
      Ne = ee => (fe.add(ee), () => {
        fe.delete(ee)
      }),
      Qe = () => Be,
      Fe = () => null !== Be;
    let ge = null;
    const Ue = ee => {
        ge = ee
      },
      Ke = () => {
        const ee = ge;
        return ge = null, ee
      },
      ke = (ee, Me) => {
        var Pe, Be;
        return null !== (Pe = null !== (Be = ee.find((ee => ee.element === Me))) && void 0 !== Be ? Be : ee.find((ee => ee.element.contains(Me)))) && void 0 !== Pe ? Pe : null
      }
  },
  10131: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ee,
      c: () => Ne
    });
    var Be = Pe(59);
    const fe = new WeakMap,
      Ee = ee => {
        var Me, Pe;
        return null !== (Me = null === (Pe = fe.get(ee)) || void 0 === Pe ? void 0 : Pe.current) && void 0 !== Me ? Me : null
      },
      Ne = (ee, Me) => {
        const Pe = (0, Be.useRef)(Me);
        Pe.current = Me;
        const Ee = (0, Be.useRef)(null);
        (0, Be.useEffect)((() => {
          const Me = ee.current,
            Be = Ee.current;
          Me !== Be && (Be && fe.get(Be) === Pe && fe.delete(Be), Ee.current = Me, Me && fe.set(Me, Pe))
        })), (0, Be.useEffect)((() => () => {
          const ee = Ee.current;
          ee && fe.get(ee) === Pe && fe.delete(ee), Ee.current = null
        }), [])
      }
  },
  10271: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Qe,
      c: () => ge,
      f: () => Ke,
      g: () => Ue,
      j: () => Fe,
      k: () => ie
    });
    var Be = Pe(26),
      fe = Pe(2359),
      Ee = Pe(1661),
      Ne = Pe(1646);
    const Qe = ee => {
        var Me, Pe;
        return (0, Ne.j)() && null !== (Me = null === (Pe = (0, Ee.f)()) || void 0 === Pe ? void 0 : Pe.getGlyphForNoaAction(ee)) && void 0 !== Me ? Me : null
      },
      Fe = "controllerGlyph:",
      ge = ee => {
        var Me, Pe;
        return null !== (Me = null === (Pe = (0, Ee.f)()) || void 0 === Pe ? void 0 : Pe.getPadGlyphIconName(ee)) && void 0 !== Me ? Me : `${Fe}xbox/${ee}`
      },
      Ue = ee => ee.startsWith(Fe),
      Ke = ee => {
        var Me, Pe;
        return Ue(ee) && null !== (Me = null === (Pe = (0, Ee.f)()) || void 0 === Pe ? void 0 : Pe.getPadGlyphIconUrl(ee)) && void 0 !== Me ? Me : null
      },
      ke = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", Ne.c, fe.f, fe.b],
      ie = ee => {
        const Me = ke.map((Me => Be.i.subscribe(Me, ee)));
        return () => {
          for (const ee of Me) Be.i.unsubscribe(ee)
        }
      }
  },
  9665: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => ge,
      e: () => Ue,
      f: () => Fe,
      j: () => Qe
    });
    var Be = Pe(24),
      fe = Pe(1901),
      Ee = Pe(2041);
    const Ne = new Map,
      Qe = (ee, Me) => (Ne.has(ee) && console.warn(`Gameplay blocker "${ee}" registered twice; the newer one replaces it.`), Ne.set(ee, Me), () => {
        Ne.get(ee) === Me && Ne.delete(ee)
      }),
      Fe = () => (0, Ee.d)(document.activeElement),
      ge = function() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const [Me, Pe] of Ne)
          if (!ee.includes(Me) && Pe()) return Me;
        return null
      },
      Ue = function() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return "inGame" === Be.d.get("gameState") && (!(0, fe.s)() && (!Fe() && null === ge(ee)))
      }
  },
  9611: (ee, Me, Pe) => {
    Pe.d(Me, {
      C: () => Re,
      D: () => Oe,
      G: () => ge,
      I: () => ke,
      J: () => ie,
      N: () => fe,
      O: () => Be,
      P: () => Ie,
      S: () => Ae,
      W: () => we,
      X: () => re,
      c: () => Je,
      e: () => ae,
      g: () => Ue,
      h: () => Fe,
      l: () => Qe,
      o: () => be,
      p: () => ue,
      q: () => De,
      r: () => Ee,
      t: () => Ke,
      u: () => Ze,
      w: () => oe,
      z: () => Se
    });
    const Be = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "View", "Menu", "LS", "RS", "Up", "Down", "Left", "Right", "Home"],
      fe = Be.length,
      Ee = function() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return {
          values: new Array(fe).fill(0),
          leftStick: {
            x: 0,
            y: 0
          },
          rightStick: {
            x: 0,
            y: 0
          },
          timestampMs: ee
        }
      },
      Ne = Object.fromEntries(Be.map(((ee, Me) => [ee, Me]))),
      Qe = ee => Ne[ee],
      Fe = function(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .95;
        const Be = Math.hypot(ee.x, ee.y);
        if (Be <= Me) return {
          x: 0,
          y: 0
        };
        const fe = Math.min(1, (Be - Me) / Math.max(1e-4, Pe - Me));
        return {
          x: ee.x / Be * fe,
          y: ee.y / Be * fe
        }
      },
      ge = ["exponential", "linear", "boost"],
      Ue = (ee, Me) => {
        const Pe = Math.hypot(ee.x, ee.y);
        if (0 === Pe) return {
          x: 0,
          y: 0
        };
        const Be = ((ee, Me) => {
          const Pe = Math.max(0, Math.min(1, ee));
          return "linear" === Me ? Pe : Pe * Pe
        })(Pe, Me);
        return {
          x: ee.x / Pe * Be,
          y: ee.y / Pe * Be
        }
      },
      Ke = .5,
      ke = .3,
      ie = .2,
      de = Qe("LT"),
      me = Qe("RT"),
      Oe = ee => ee === de || ee === me,
      Re = (ee, Me) => {
        const Pe = Qe(Me);
        return Oe(Pe) ? ee[Pe] > .35 : ee[Pe] >= Ke
      },
      ue = (ee, Me) => ee.map(((ee, Pe) => Oe(Pe) ? Me[Pe] ? ee > .35 : ee >= .55 : ee >= Ke)),
      Ze = ["Up", "Down", "Left", "Right"],
      Se = ee => Ze.includes(ee),
      re = function(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .5;
        return Math.hypot(ee.x, ee.y) < Me ? null : Math.abs(ee.x) > Math.abs(ee.y) ? ee.x > 0 ? "Right" : "Left" : ee.y > 0 ? "Down" : "Up"
      },
      Ie = {
        initialDelayMs: 350,
        intervalMs: 120
      },
      De = {
        initialDelayMs: 350,
        intervalMs: 150
      },
      be = ["default", "slow", "off"],
      ve = 800,
      ne = 250,
      Ae = (ee, Me) => "off" === Me ? null : "slow" === Me ? {
        initialDelayMs: Math.max(ee.initialDelayMs, ve),
        intervalMs: Math.max(ee.intervalMs, ne)
      } : ee;
    class ae {
      constructor(ee) {
        this.readTiming = ee, this.Gg = !1, this.timing = null, this.nextFireMs = 0
      }
      update(ee, Me) {
        return ee ? this.Gg ? !!(this.timing && Me >= this.nextFireMs) && (this.nextFireMs = Me + this.timing.intervalMs, !0) : (this.Gg = !0, this.timing = this.readTiming(), this.nextFireMs = Me + (null !== (Pe = null === (Be = this.timing) || void 0 === Be ? void 0 : Be.initialDelayMs) && void 0 !== Pe ? Pe : 0), !0) : (this.Gg = !1, !1);
        var Pe, Be
      }
      reset() {
        this.Gg = !1
      }
    }
    const oe = {
        initialDelayMs: 350,
        intervalMs: 80
      },
      we = {
        initialDelayMs: 400,
        intervalMs: 90
      };
    class Je {
      constructor(ee) {
        this.timer = ee, this.direction = null
      }
      update(ee, Me) {
        return ee !== this.direction && (this.timer.reset(), this.direction = ee), this.timer.update(null !== ee, Me) ? ee : null
      }
      reset() {
        this.timer.reset(), this.direction = null
      }
    }
  },
  10139: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => fe,
      d: () => Ee
    });
    let Be = -1 / 0;
    const fe = () => {
        Be = performance.now()
      },
      Ee = ee => performance.now() - Be < ee
  },
  10098: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ne,
      c: () => Ee
    });
    var Be = Pe(9635),
      fe = Pe(9611);
    const Ee = ee => (0, fe.S)(ee, (0, Be.i)().buttonRepeat),
      Ne = ee => new fe.e((() => Ee(ee)))
  },
  9645: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Fe,
      f: () => Ee,
      h: () => Qe
    });
    var Be = Pe(26),
      fe = Pe(9635);
    const Ee = (ee, Me) => "OpenShop" === ee ? "shop" === Me : "OpenLobbyLeaderboard" !== ee || "leaderboard" === Me;
    let Ne = !1;
    const Qe = ee => {
        ee !== Ne && (Ne = ee, Be.i.cU(fe.d, (0, fe.i)()))
      },
      Fe = () => ((ee, Me) => "shop" === ee && Me ? "shop" : "leaderboard")((0, fe.i)().leaderboardButton, Ne)
  },
  9642: (ee, Me, Pe) => {
    Pe.d(Me, {
      A: () => Ue,
      C: () => Fe,
      D: () => Qe,
      E: () => re,
      H: () => ke,
      J: () => ie,
      N: () => Ke,
      R: () => Se,
      T: () => ge,
      W: () => Re,
      _: () => ne,
      ab: () => Ze,
      bb: () => me,
      d: () => le,
      eb: () => Oe,
      gb: () => de,
      h: () => Ve,
      i: () => Ae,
      ib: () => ue,
      m: () => Ne,
      mb: () => we,
      q: () => ve,
      qb: () => Ee,
      sb: () => Ie,
      u: () => De,
      vb: () => Ge,
      w: () => Je,
      xb: () => be,
      y: () => Xe
    });
    var Be = Pe(9626),
      fe = Pe(9611);
    const Ee = {
        min: 25,
        max: 500,
        step: 5
      },
      Ne = {
        min: 25,
        max: 100,
        step: 5
      },
      Qe = {
        min: 0,
        max: .4,
        step: .01
      },
      Fe = {
        min: 25,
        max: 300,
        step: 5
      },
      ge = {
        min: .5,
        max: 6,
        step: .1
      },
      Ue = (ee, Me) => {
        if (!Number.isFinite(ee)) return Me.min;
        const Pe = Me.min + Math.round((ee - Me.min) / Me.step) * Me.step,
          Be = Math.min(Me.max, Math.max(Me.min, Pe));
        return Math.round(1e3 * Be) / 1e3
      },
      Ke = ee => `${Math.round(ee)}%`,
      ke = ee => Ke(100 * ee),
      ie = ee => `${ee.toFixed(1)}\xd7`,
      de = [{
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
      me = [{
        value: "exponential",
        labelKey: "controller:settingsCurveExponential"
      }, {
        value: "linear",
        labelKey: "controller:settingsCurveLinear"
      }, {
        value: "boost",
        labelKey: "controller:settingsCurveBoost"
      }],
      Oe = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "focus",
        labelKey: "controller:settingsMenuNavFocus"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      Re = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "slot",
        labelKey: "controller:settingsInventoryNavSlot"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      ue = [{
        value: "wheel",
        labelKey: "controller:settingsQuickChatWheel"
      }, {
        value: "off",
        labelKey: "controller:settingsQuickChatOff"
      }],
      Ze = [{
        value: "shop",
        labelKey: "controller:settingsLeaderboardButtonShop"
      }, {
        value: "leaderboard",
        labelKey: "controller:settingsLeaderboardButtonLeaderboard"
      }],
      Se = [{
        value: "always",
        labelKey: "controller:settingsGyroAlways"
      }, {
        value: "aiming",
        labelKey: "controller:settingsGyroWhileAiming"
      }, {
        value: "button",
        labelKey: "controller:settingsGyroWhileButton"
      }],
      re = [{
        value: "tapHold",
        labelKey: "controller:settingsEmoteButtonTapHold"
      }, {
        value: "wheel",
        labelKey: "controller:settingsEmoteButtonWheel"
      }],
      Ie = [{
        value: "toggle",
        labelKey: "controller:settingsSneakToggle"
      }, {
        value: "hold",
        labelKey: "controller:settingsSneakHold"
      }],
      De = [{
        value: "default",
        labelKey: "controller:settingsButtonRepeatDefault"
      }, {
        value: "slow",
        labelKey: "controller:settingsButtonRepeatSlow"
      }, {
        value: "off",
        labelKey: "controller:settingsButtonRepeatOff"
      }],
      be = [{
        value: "short",
        labelKey: "controller:settingsTapHoldShort"
      }, {
        value: "medium",
        labelKey: "controller:settingsTapHoldMedium"
      }, {
        value: "long",
        labelKey: "controller:settingsTapHoldLong"
      }],
      ve = [{
        value: "hold",
        labelKey: "controller:settingsAttackHold"
      }, {
        value: "toggle",
        labelKey: "controller:settingsAttackToggle"
      }],
      ne = {
        southpaw: "controller:settingsLayoutSouthpaw",
        triggersSwapped: "controller:settingsLayoutTriggersSwapped"
      },
      Ae = {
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
      ae = {
        gameplay: "controller:settingsGroupGameplay",
        menu: "controller:settingsGroupMenus",
        inventory: "controller:settingsGroupInventory",
        keyboard: "controller:settingsGroupKeyboard"
      },
      oe = [{
        kind: "fixed",
        stick: "move",
        labelKey: "controller:settingsActionMove"
      }, {
        kind: "fixed",
        stick: "look",
        labelKey: "controller:settingsActionLook"
      }],
      we = Be.g.map((ee => {
        let {
          group: Me,
          actions: Pe
        } = ee;
        const Be = Pe.map((ee => ({
          kind: "action",
          action: ee
        })));
        return {
          titleKey: ae[Me],
          rows: "gameplay" === Me ? [...oe, ...Be] : Be
        }
      })),
      Je = fe.O.filter((ee => "Home" !== ee)),
      Xe = 1e4;
    class le {
      constructor(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
        this.cancelButton = ee, this.openButton = Me, this.accepts = Pe, this.startMs = null, this.ignoredUntilMs = new Map, this.cancelDownAtMs = null
      }
      update(ee, Me) {
        var Pe;
        this.updateIgnored(ee, Me);
        const Be = Me - (null !== (Pe = this.startMs) && void 0 !== Pe ? Pe : Me) >= 250;
        for (const fe of Je)
          if (fe !== this.cancelButton && Be && !this.ignoredUntilMs.has(fe) && ee.wasPressed(fe) && this.accepts(fe)) return {
            kind: "bind",
            button: fe
          };
        if (this.ignoredUntilMs.has(this.cancelButton)) return null;
        if (ee.wasPressed(this.cancelButton)) {
          if (!this.accepts(this.cancelButton)) return {
            kind: "cancel"
          };
          this.cancelDownAtMs = Me
        }
        return null === this.cancelDownAtMs ? null : ee.isHeld(this.cancelButton) && Me - this.cancelDownAtMs >= 700 ? (this.cancelDownAtMs = null, {
          kind: "bind",
          button: this.cancelButton
        }) : ee.wasReleased(this.cancelButton) ? (this.cancelDownAtMs = null, {
          kind: "cancel"
        }) : null
      }
      getBindHoldProgress(ee) {
        return null === this.cancelDownAtMs ? 0 : Math.min(1, (ee - this.cancelDownAtMs) / 700)
      }
      updateIgnored(ee, Me) {
        if (null === this.startMs) {
          this.startMs = Me;
          for (const Me of Je) ee.isDown(Me) && this.ignoredUntilMs.set(Me, 1 / 0);
          this.openButton && !this.ignoredUntilMs.has(this.openButton) && this.ignoredUntilMs.set(this.openButton, Me + 250)
        }
        for (const [Pe, Be] of this.ignoredUntilMs) {
          const fe = ee.isDown(Pe);
          Be === 1 / 0 ? fe || Pe !== this.openButton ? fe || this.ignoredUntilMs.delete(Pe) : this.ignoredUntilMs.set(Pe, Me + 250) : Me >= Be ? this.ignoredUntilMs.delete(Pe) : fe && this.ignoredUntilMs.set(Pe, 1 / 0)
        }
      }
    }
    const Ge = 6e3;
    class Ve {
      constructor() {
        this.downAtMs = null, this.pressesAtMs = []
      }
      update(ee, Me) {
        let {
          pressed: Pe,
          Gg: Be
        } = ee;
        if (Pe) {
          const ee = this.pressesAtMs.at(-1);
          if (this.pressesAtMs = void 0 !== ee && Me - ee < 1500 ? [...this.pressesAtMs, Me] : [Me], this.pressesAtMs.length >= 3) return 1
        }
        return Be ? (this.downAtMs ??= Me, Math.min(1, (Me - this.downAtMs) / 1500)) : (this.downAtMs = null, 0)
      }
    }
  },
  10155: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ee,
      f: () => fe
    });
    let Be = null;
    const fe = function(ee) {
        const Me = {
          cycle: ee,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Be = Me, () => {
          Be === Me && (Be = null)
        }
      },
      Ee = () => {
        var ee;
        return null !== (ee = Be) && void 0 !== ee && ee.canCycle() ? Be.cycle : null
      }
  },
  6189: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ee,
      g: () => Ne
    });
    var Be = Pe(59);
    const fe = new WeakMap,
      Ee = ee => {
        var Me;
        const Pe = ee.closest("[data-pad-slider]");
        return Pe && null !== (Me = fe.get(Pe)) && void 0 !== Me ? Me : null
      },
      Ne = (ee, Me) => {
        const Pe = (0, Be.useRef)(Me);
        Pe.current = Me, (0, Be.useEffect)((() => {
          if (ee.current) return ((ee, Me) => (fe.set(ee, Me), () => {
            fe.get(ee) === Me && fe.delete(ee)
          }))(ee.current, {
            adjust: ee => {
              Pe.current.adjust(ee)
            },
            setFraction: ee => {
              Pe.current.setFraction(ee)
            },
            endDrag: () => {
              Pe.current.endDrag()
            }
          })
        }), [ee])
      }
  },
  10260: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => fe,
      e: () => Ne,
      h: () => Ee,
      l: () => Be,
      n: () => Qe,
      p: () => ge,
      t: () => Ue
    });
    const Be = "controllerActionWheelOpen",
      fe = "controllerActionWheelAim",
      Ee = "controllerActionWheelCommit",
      Ne = "controllerActionWheelClose",
      Qe = "controllerActionWheelPick";
    let Fe = !1;
    const ge = () => Fe,
      Ue = ee => {
        Fe = ee
      }
  },
  10256: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ee,
      g: () => fe
    });
    let Be = 0;
    const fe = () => {
        Be++
      },
      Ee = () => Be
  },
  10150: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Fe,
      g: () => fe,
      i: () => Ne,
      l: () => Ee,
      n: () => Be,
      r: () => ge
    });
    const Be = "controllerQuickChatWheelOpen",
      fe = "controllerQuickChatWheelAim",
      Ee = "controllerQuickChatWheelCommit",
      Ne = "controllerQuickChatWheelClose";
    let Qe = !1;
    const Fe = () => Qe,
      ge = ee => {
        Qe = ee
      }
  },
  10161: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ee,
      f: () => fe
    });
    var Be = Pe(26);
    const fe = "localBlockBroken";

    function Ee() {
      return {
        onPlayerChangeBlock(ee, Me, Pe, Ee, Ne, Qe) {
          "Air" === Qe && Be.i.cU(fe)
        }
      }
    }
  },
  10157: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => fe
    });
    var Be = Pe(1424);

    function fe(ee, Me) {
      var Pe, fe;
      try {
        const Pe = (0, Be.b)();
        if ("function" === typeof Pe) {
          const Be = new Pe(ee, Me);
          if (Be.type === ee) return Be
        }
      } catch {}
      const Ee = document.createEvent("Event");
      return Ee.initEvent(ee, null !== (Pe = null === Me || void 0 === Me ? void 0 : Me.bubbles) && void 0 !== Pe && Pe, null !== (fe = null === Me || void 0 === Me ? void 0 : Me.cancelable) && void 0 !== fe && fe), Ee
    }
  },
  10208: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ne
    });
    var Be = Pe(10215),
      fe = Pe(666),
      Ee = Pe(151);

    function Ne(ee) {
      var Me, Pe;
      if ((0, fe.M)(ee)) return !0;
      const Ne = null !== (Me = null === (Pe = Ee.siteUsedData[Ee.siteUsed]) || void 0 === Pe ? void 0 : Pe.adConfig.showRewardedAds) && void 0 !== Me && Me;
      for (const fe in ee) {
        const Me = ee[fe];
        if (null !== Me && void 0 !== Me && Me.items)
          for (const ee in Me.items)
            if ((0, Be.j)(Me.items[ee], Ne)) return !1
      }
      return !0
    }
  },
  10268: () => {},
  9677: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/A.926fb88933484dfbde14.svg"
  },
  9682: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/B.9f5ec099f78f84e44427.svg"
  },
  9684: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  9693: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  9698: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/LB.3a20b15927b55d5d8b60.svg"
  },
  9700: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  9703: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/LT.9fdc5e69011b9d41f50a.svg"
  },
  9711: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  9720: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  9725: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Menu.c903a662eb685211e52e.svg"
  },
  9727: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/RB.bba470ddb76ceec5d168.svg"
  },
  9735: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  9740: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/RT.e5a9fbcc3c79550111ca.svg"
  },
  9746: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  9751: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  9760: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  9769: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/View.0c9378b5d720a636d50d.svg"
  },
  9773: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/X.c9377519af94e6dce1d7.svg"
  },
  9780: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Y.62d8c17731dd2e172426.svg"
  },
  9785: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/A.958a6de9474f8d0c9caf.svg"
  },
  9790: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/B.d05958bfa88a1162b47a.svg"
  },
  9792: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Down.db68fb3980768eb54671.svg"
  },
  9794: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  9796: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/LB.37a3c5128c958ec2a0c2.svg"
  },
  9802: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/LS.15b0cc5bf3f2fe7bbd8b.svg"
  },
  9811: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/LT.5412ae5222c69f8c833f.svg"
  },
  9820: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Left.4457b2895ce94a5df32e.svg"
  },
  9824: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  9827: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Menu.1e8427f8133c9d456c53.svg"
  },
  9830: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/RB.c96c4aa2590209e930c7.svg"
  },
  9837: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/RS.8d70d147cf1ab136e845.svg"
  },
  9844: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/RT.1e4691bb5a7c049693df.svg"
  },
  9847: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Right.a1e101413040c540b879.svg"
  },
  9855: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  9858: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Up.7544a65ad4f611a55775.svg"
  },
  9866: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/View.003cae39de89cae0b9d8.svg"
  },
  9874: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/X.d88b6e62dd8fb4bda32a.svg"
  },
  9880: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Y.428d3e70775877892f82.svg"
  },
  9888: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  9893: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  9900: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  9906: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Home.ea8b009cfa9562aa644e.svg"
  },
  9908: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/LB.f283d355d22fc107d6d6.svg"
  },
  9914: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  9916: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/LT.13e66c122e7ee04bb876.svg"
  },
  9921: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  9924: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  9932: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Menu.90fc4e918900eb5062a0.svg"
  },
  9939: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/RB.918a7f16dc054d96b6f3.svg"
  },
  9946: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  9950: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/RT.a0523211130959598bed.svg"
  },
  9957: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  9962: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  9964: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  9968: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/View.0bc952e292c28c3baac2.svg"
  },
  9977: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  9979: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  },
  9988: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  9996: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  10004: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  10009: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Home.8898f76b20962fe52ab7.svg"
  },
  10012: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/LB.689ba3703ae248f2e4cc.svg"
  },
  10017: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  10024: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/LT.9c2d10d335ab5c590525.svg"
  },
  10027: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  10034: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10041: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Menu.9e485791ea97009871ca.svg"
  },
  10044: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/RB.7ee5ce48dd551f993f80.svg"
  },
  10052: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  10056: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/RT.903ecadc55a9e9e00f07.svg"
  },
  10063: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  10069: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10077: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  10083: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/View.3c5eeb34f0413bde4a65.svg"
  },
  10086: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  10089: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);