export const id = 37;
export const ids = [37];
export const modules = {
  11131: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => we,
      c: () => Ae,
      f: () => ie
    });
    je(69);
    var le = je(1315),
      Me = je.n(le),
      ae = je(767),
      Re = je(2915),
      ne = je(1412),
      Ye = je(4438),
      re = je(11139),
      oe = je(1515);

    function Ke(ee) {
      return (0, re.w)(ee, ae.l, re.e, re.h, re.l)
    }

    function ie(ee) {
      const Qe = [];
      for (let le = 0; le < ae.l; le++) {
        var je;
        Qe.push(null !== (je = ee[le]) && void 0 !== je ? je : null)
      }
      return Qe
    }

    function Ae(ee, Qe, je) {
      const le = null !== Qe ? ee[Qe] : null;
      return null !== le ? (0, Re.g)(le).displayName : je("emotes:pickEmote")
    }

    function we(ee) {
      let {
        slots: Qe,
        highlightedSlotIdx: je,
        centreLabel: le,
        onSelect: ie
      } = ee;
      const {
        t: Ae
      } = (0, ne.F)();
      return (0, oe.jsxs)("div", {
        className: "EmoteWheel",
        style: {
          width: 2 * re.s + "rem",
          height: 2 * re.s + "rem"
        },
        children: [(0, oe.jsxs)("svg", {
          className: "EmoteWheelSvg",
          viewBox: `0 0 ${re.m} ${re.m}`,
          children: [Qe.map(((ee, Qe) => (0, oe.jsx)("path", {
            d: Ke(Qe),
            className: Me()("EmoteWheelWedge", {
              EmoteWheelWedgeHighlighted: Qe === je,
              EmoteWheelWedgeDisabled: null === ee
            }),
            onClick: Qe => {
              Qe.stopPropagation(), null !== ee && (null === ie || void 0 === ie || ie(ee))
            },
            "aria-label": null !== ee ? (0, Re.g)(ee).displayName : Ae("emotes:emptySlot")
          }, Qe))), (0, oe.jsx)("circle", {
            className: "EmoteWheelOuterRing",
            cx: re.e,
            cy: re.e,
            r: re.l
          }), (0, oe.jsx)("circle", {
            className: "EmoteWheelInnerRing",
            cx: re.e,
            cy: re.e,
            r: re.h
          }), null !== je && (0, oe.jsx)("path", {
            className: "EmoteWheelWedgeOutline",
            d: Ke(je)
          })]
        }), Qe.map(((ee, Qe) => {
          const le = (0, re.B)(Qe, ae.l),
            Re = re.b * Math.cos(le),
            ne = re.b * Math.sin(le);
          return (0, oe.jsx)("div", {
            className: Me()("EmoteWheelSlotIcon", {
              EmoteWheelSlotIconHighlighted: Qe === je,
              EmoteWheelSlotIconDisabled: null === ee
            }),
            style: {
              left: `calc(50% + ${Re}rem)`,
              top: `calc(50% + ${ne}rem)`,
              backgroundImage: null !== ee ? `url(${(0,Ye.g)("emote",ee)})` : void 0
            },
            "aria-hidden": !0
          }, Qe)
        })), (0, oe.jsx)("div", {
          className: "EmoteWheelHint SmallTextBold",
          children: le
        })]
      })
    }
  },
  11123: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Le,
      e: () => te,
      g: () => Be
    });
    var le = je(69),
      Me = je(6160),
      ae = je(1333),
      Re = je(1765),
      ne = je(28),
      Ye = je(5561),
      re = je(2915),
      oe = je(767),
      Ke = je(2379),
      ie = je(2434),
      Ae = je(1412),
      we = je(20),
      fe = je(1974),
      Ne = je(1315),
      Pe = je.n(Ne),
      me = je(11131),
      pe = je(11145),
      ce = je(11139),
      ve = je(11148),
      Se = je(11028),
      he = je(11150),
      Ge = je(4119),
      Fe = (je(11159), je(1515));
    let ge = null;

    function te() {
      return null !== ge
    }

    function Be() {
      return "pad" === ge
    }

    function ze() {
      return "inGame" === we.d.get("gameState") && !(0, fe.q)()
    }
    const Le = (0, le.memo)((function() {
      const {
        t: ee
      } = (0, Ae.F)(), {
        userContext: Qe
      } = (0, ae.c)(), [je, we] = (0, le.useState)(null), [Ne, te] = (0, le.useState)(null), Be = (0, le.useRef)(null), Le = (0, le.useCallback)((ee => {
        Be.current = ee, te(ee)
      }), []), Te = (0, le.useRef)(0), Ue = (0, le.useRef)(null), qe = (0, le.useRef)({
        x: 0,
        y: 0
      }), [Je, We] = (0, le.useState)(0), Ce = (0, le.useMemo)((() => {
        const ee = (0, Ge.q)(Qe);
        return (0, me.f)(ee)
      }), [Qe, Je, Qe.getOwnedCosmeticPacks(), Qe.dailyDrop]);
      (0, ie.d)("cosmeticsUpdated", (ee => {
        ee.some((ee => ee.local && "emote" === ee.Ul)) && We((ee => ee + 1))
      }));
      const ye = (0, le.useRef)(!1),
        Ie = (0, le.useCallback)((function(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          "pad" === ee && (0, ve.e)(), ye.current = Qe, qe.current = {
            x: 0,
            y: 0
          }, Le(null), we(ee)
        }), [Le]),
        He = (0, le.useCallback)((() => {
          we(null), Le(null), qe.current = {
            x: 0,
            y: 0
          }
        }), [Le]),
        se = (0, le.useCallback)((ee => {
          if (Date.now() < Te.current) return;
          const Qe = (0, re.g)(ee),
            je = !!Qe.holdUntilMove,
            le = je ? 600 : Math.ceil(1e3 * Qe.animation.animation_length / re.e) + 200;
          Te.current = Date.now() + le, Ue.current = ee, Ke.gameBridge.send("playEmote", ee), Ke.gameBridge.send("applyTemporaryThirdPerson", je ? {} : {
            durationMs: le
          })
        }), []);
      (0, Re.e)("requestToggleEmoteWheel", (() => {
        null === je ? ze() && Ie("click") : He()
      })), (0, Re.e)("requestEmoteWheelHoldOpen", (() => {
        null === je && ze() && Ie((0, pe.e)() ? "hold" : "click")
      })), (0, Re.e)("requestEmoteWheelPadOpen", (ee => {
        null !== je || !ze() || (0, Se.b)() || (0, he.o)() || Ie("pad", ee)
      })), (0, Re.e)("requestEmoteRepeatLast", (() => {
        if (null !== je || !ze() || (0, Se.b)() || (0, he.o)()) return;
        const ee = Ue.current;
        null !== ee && Ce.includes(ee) ? se(ee) : Ie("pad", !0)
      }));
      const be = () => {
        const ee = Be.current,
          Qe = null !== ee ? Ce[ee] : null;
        null !== Qe && "pad" === je && Date.now() < Te.current || (He(), null !== Qe && se(Qe))
      };
      (0, Re.e)("emoteWheelPadAim", (ee => {
        if ("pad" !== je) return;
        const Qe = (0, ce.H)(ee, oe.l, Be.current);
        Le(null !== Qe && null !== Ce[Qe] ? Qe : null)
      })), (0, Re.e)("requestEmoteWheelPadCommit", (ee => {
        "pad" !== je || ee && ye.current || be()
      })), (0, Re.e)("appManagerUpdated|activeInputDevice", (ee => {
        null !== je && "pad" === je !== ("gamepad" === ee) && He()
      })), (0, le.useLayoutEffect)((() => (ge = je, (0, Ye.v)("emoteWheel", "pad" === je), ne.i.iK(Ye.n), () => {
        ge = null, (0, Ye.v)("emoteWheel", !1), ne.i.iK(Ye.n)
      })), [je]), (0, Re.e)("requestEmoteWheelHoldRelease", (() => {
        "hold" === je && be()
      })), (0, Re.e)("requestEmoteWheelClose", (() => {
        null !== je && He()
      })), (0, Re.e)("appManagerUpdated|gameState", (ee => {
        "inGame" !== ee && He()
      }));
      const de = () => {
        (0, fe.q)() && He()
      };
      if ((0, Re.e)("appManagerUpdated|openEverythingMenuName", de), (0, Re.e)("appManagerUpdated|openInGameMenuName", de), (0, Re.e)("pointerLockUpdate", (ee => {
          ee || "hold" !== je || He()
        })), (0, le.useEffect)((() => {
          if (null === je) return;
          const ee = ee => {
            "Escape" === ee.key && (ee.stopImmediatePropagation(), ee.preventDefault(), He())
          };
          return document.addEventListener("keydown", ee, !0), () => {
            document.removeEventListener("keydown", ee, !0)
          }
        }), [je, He]), (0, Me.b)(!0, "click" === je, "EmoteWheelOverlay"), (0, le.useEffect)((() => {
          if ("hold" === je) return Ke.gameBridge.send("holdEmoteWheel", !0), () => {
            Ke.gameBridge.send("holdEmoteWheel", !1)
          }
        }), [je]), (0, le.useEffect)((() => {
          if ("hold" !== je) return;
          const ee = parseFloat(window.getComputedStyle(document.documentElement).fontSize),
            Qe = ce.s * ee,
            le = ce.p * ee,
            Me = ee => {
              let je = qe.current.x + ee.movementX,
                Me = qe.current.y + ee.movementY;
              const ae = Math.hypot(je, Me);
              if (ae > Qe) {
                const ee = Qe / ae;
                je *= ee, Me *= ee
              }
              qe.current = {
                x: je,
                y: Me
              }, Le(function(ee, Qe, je, le) {
                if (Math.hypot(ee, Qe) < je) return null;
                const Me = (0, ce.x)(ee, Qe, oe.l);
                return null === le[Me] ? null : Me
              }(je, Me, le, Ce))
            };
          return document.addEventListener("mousemove", Me), () => {
            document.removeEventListener("mousemove", Me)
          }
        }), [je, Ce, Le]), null === je) return null;
      const ke = "hold" === je || "pad" === je,
        Oe = (0, me.c)(Ce, Ne, ee);
      return (0, Fe.jsx)("div", {
        className: Pe()("EmoteWheelOverlay", {
          EmoteWheelOverlayPad: "pad" === je
        }),
        onMouseDown: ee => {
          ee.target === ee.currentTarget && He()
        },
        children: (0, Fe.jsx)(me.b, {
          slots: Ce,
          highlightedSlotIdx: ke ? Ne : null,
          centreLabel: Oe,
          onSelect: ee => {
            He(), se(ee)
          }
        })
      })
    }))
  },
  7046: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => we,
      h: () => ce,
      i: () => fe,
      j: () => pe
    });
    var le = je(69),
      Me = je(7054),
      ae = je(5906),
      Re = je(1652),
      ne = je(4521),
      Ye = je(1315),
      re = je.n(Ye),
      oe = je(1638),
      Ke = je(2119),
      ie = je(7081),
      Ae = je(1515);

    function we(ee) {
      let {
        label: Qe,
        onClick: je,
        checked: le,
        circleInfoText: Me,
        className: ne,
        disabled: Ye,
        note: oe
      } = ee;
      return (0, Ae.jsxs)("div", {
        "aria-disabled": Ye || void 0,
        "data-pad-focusable": !0,
        className: re()("SettingBox CheckboxContainer", {
          [ne]: ne,
          SettingBoxDisabled: Ye
        }),
        onClick: () => {
          Ye || je(!le)
        },
        children: [(0, Ae.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, Ae.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, Ae.jsx)(ae.b, {
              className: "SettingsCheckbox",
              checked: le,
              disabled: Ye,
              onChange: () => {}
            })
          }), (0, Ae.jsxs)("div", {
            className: "CheckboxText",
            children: [Qe, Me && (0, Ae.jsx)("span", {
              onClick: ee => ee.stopPropagation(),
              children: (0, Ae.jsx)(Re.e, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: Me
              })
            })]
          })]
        }), oe && (0, Ae.jsx)("div", {
          className: "SettingNote",
          children: oe
        })]
      })
    }

    function fe(ee) {
      let {
        name: Qe,
        onChange: je,
        min: Me,
        max: ae,
        step: ne,
        initValue: Ye,
        circleInfoText: oe,
        format: Ke,
        formatLabel: ie = Ke,
        className: we,
        padStep: fe,
        disabled: Ne = !1,
        selectableMax: Pe,
        cappedNote: pe,
        cappedNoteOnPush: ce = !1,
        note: ve,
        onChangeComplete: Se,
        labelAction: he
      } = ee;
      const [Ge, Fe] = (0, le.useState)(Ye), ge = (0, le.useRef)(Ye), [te, Be] = (0, le.useState)(!1);
      (0, le.useEffect)((() => {
        Ye !== ge.current && Be(!1), ge.current = Ye, Fe(Ye)
      }), [Ye]), (0, le.useEffect)((() => {
        Be(!1)
      }), [Pe]);
      const ze = void 0 !== Pe && Pe < ae,
        Le = ze ? {
          "--slider-selectable": (Pe - Me) / (ae - Me)
        } : void 0,
        Te = ze && pe && (!ce || te) ? pe : ve,
        Ue = (0, Ae.jsxs)("div", {
          className: "SliderText",
          children: [`${Qe}: ${ie?ie(Ge):Ge}`, oe && (0, Ae.jsx)(Re.e, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: oe
          })]
        });
      return (0, Ae.jsxs)("div", {
        className: re()("SettingBox SettingsSliderDiv", {
          [we]: we,
          SettingBoxDisabled: Ne,
          SliderCapped: ze
        }),
        style: Le,
        children: [void 0 === he && Ue, void 0 !== he && (0, Ae.jsxs)("div", {
          className: "SliderHeader",
          children: [Ue, he]
        }), (0, Ae.jsx)("div", {
          className: "SliderDiv",
          children: (0, Ae.jsx)(me, {
            value: Ge,
            min: Me,
            max: ae,
            step: ne,
            onChange: ee => {
              if (ze && ee > Pe && Be(!0), ze && ee >= Pe && Ge === Pe) return;
              const Qe = ze ? Math.min(ee, Pe) : ee;
              ze && Qe < Pe && Be(!1), ge.current = Qe, Fe(Qe), je(Qe)
            },
            onChangeComplete: Se && (() => {
              Se(ge.current)
            }),
            format: Ke,
            padStep: fe,
            disabled: Ne
          })
        }), Te && (0, Ae.jsx)("div", {
          className: "SettingNote",
          children: Te
        })]
      })
    }
    const Ne = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function Pe(ee) {
      var Qe;
      return (null !== (Qe = String(ee).split(".")[1]) && void 0 !== Qe ? Qe : "").length
    }

    function me(ee) {
      let {
        value: Qe,
        min: je,
        max: ae,
        step: Re,
        onChange: ne,
        orientation: Ye,
        reverse: re,
        setIsChanging: oe,
        tooltip: Ke,
        labels: we,
        handleLabel: fe,
        format: me,
        onChangeStart: pe,
        onChangeComplete: ce,
        padStep: ve,
        disabled: Se = !1
      } = ee;
      const he = (0, le.useRef)(null),
        Ge = (0, le.useRef)(null);
      (0, le.useLayoutEffect)((() => {
        var ee, Qe, je;
        const le = null !== (ee = null === (Qe = he.current) || void 0 === Qe ? void 0 : Qe.querySelector(".rangeslider")) && void 0 !== ee ? ee : null;
        null === le || void 0 === le || le.setAttribute("data-pad-slider", ""), null === le || void 0 === le || le.setAttribute("data-pad-focusable", ""), null === le || void 0 === le || null === (je = le.querySelector(".rangeslider__handle")) || void 0 === je || je.setAttribute("data-pad-slider-handle", ""), Ge.current = le
      }), []), (0, le.useLayoutEffect)((() => {
        var ee, Qe;
        Se ? null === (ee = Ge.current) || void 0 === ee || ee.setAttribute("aria-disabled", "true") : null === (Qe = Ge.current) || void 0 === Qe || Qe.removeAttribute("aria-disabled")
      }), [Se]);
      const Fe = Math.max(Pe(Re), Pe(je)),
        ge = ee => {
          if (ee >= ae) return ae;
          if (ee <= je) return je;
          const Qe = Number((Math.round((ee - je) / Re) * Re + je).toFixed(Fe));
          return Math.min(ae, Math.max(je, Qe))
        },
        te = (0, le.useRef)(ce);
      te.current = ce, (0, le.useEffect)((() => {
        const ee = he.current;
        if (!ee) return;
        const Qe = ee => {
          var Qe;
          Ne.has(ee.key) && (null === (Qe = te.current) || void 0 === Qe || Qe.call(te))
        };
        return ee.addEventListener("keyup", Qe), () => {
          ee.removeEventListener("keyup", Qe)
        }
      }), []);
      const Be = (0, le.useRef)(null),
        ze = (0, le.useRef)((() => {}));
      ze.current = () => {
        null === oe || void 0 === oe || oe(!1), null === ce || void 0 === ce || ce()
      }, (0, le.useLayoutEffect)((() => {
        const ee = Be.current,
          Qe = he.current;
        let je = !1;
        const le = () => {
            ee.state.active && ee.handleEnd()
          },
          Me = ee => {
            je = Array.from(ee.touches).some((ee => ee.target instanceof Node && Qe.contains(ee.target))), "touchcancel" !== ee.type || je || le()
          },
          ae = () => {
            je || document.hasFocus() || le()
          },
          Re = ee => {
            je || ee.buttons !== 1 << [0, 2, 1][ee.button] || le()
          };
        return Qe.addEventListener("touchstart", Me, !0), Qe.addEventListener("touchend", Me, !0), Qe.addEventListener("touchcancel", Me, !0), window.addEventListener("blur", ae), document.addEventListener("mousedown", Re, !0), () => {
          Qe.removeEventListener("touchstart", Me, !0), Qe.removeEventListener("touchend", Me, !0), Qe.removeEventListener("touchcancel", Me, !0), window.removeEventListener("blur", ae), document.removeEventListener("mousedown", Re, !0), document.removeEventListener("mousemove", ee.handleDrag), document.removeEventListener("mouseup", ee.handleEnd), ee.state.active && ze.current()
        }
      }), []);
      const Le = (0, le.useRef)(!1);
      return (0, ie.d)(Ge, {
        adjust: ee => {
          if (Se) return;
          const le = null !== ve && void 0 !== ve ? ve : Math.max(Re, Math.round((ae - je) / 20 / Re) * Re),
            Me = ge(Qe + ee * le * (re ? -1 : 1));
          Me !== Qe && (null === pe || void 0 === pe || pe(), ne(Me), null === ce || void 0 === ce || ce())
        },
        setFraction: ee => {
          if (Se) return;
          const le = ge(je + (re ? 1 - ee : ee) * (ae - je));
          le !== Qe && (Le.current || (Le.current = !0, null === pe || void 0 === pe || pe()), ne(le))
        },
        endDrag: () => {
          Le.current && (Le.current = !1, null === ce || void 0 === ce || ce())
        }
      }), (0, Ae.jsx)("div", {
        ref: he,
        style: {
          display: "contents"
        },
        children: (0, Ae.jsx)(Me.d, {
          ref: Be,
          value: Qe,
          min: je,
          max: ae,
          step: Re,
          onChange: (ee, Qe) => {
            if ("keydown" !== Qe.type) {
              if ("mousemove" === Qe.type && 0 === Qe.buttons) return void Be.current.handleEnd();
              if (Be.current.state.limit <= 0) return
            }
            ne(ge(ee))
          },
          orientation: Ye,
          reverse: re,
          tooltip: Ke,
          labels: we,
          handleLabel: fe,
          format: me,
          onChangeStart: () => {
            null === pe || void 0 === pe || pe(), null === oe || void 0 === oe || oe(!0)
          },
          onChangeComplete: () => {
            ze.current()
          }
        })
      })
    }
    async function pe() {
      const ee = oe.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await ee.getResult() && (0, Ke.reloadBloxd)()
    }

    function ce(ee) {
      let {
        label: Qe,
        options: je,
        value: le,
        onChange: Me,
        circleInfoText: ae
      } = ee;
      return (0, Ae.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, Ae.jsxs)("div", {
          className: "SliderText",
          children: [Qe, ae && (0, Ae.jsx)(Re.e, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: ae
          })]
        }), (0, Ae.jsx)(ne.b, {
          ariaLabel: Qe,
          options: je,
          value: le,
          onChange: Me
        })]
      })
    }
  },
  11066: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Re,
      f: () => ae
    });
    var le = je(2354);
    const Me = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      ae = ee => "string" === typeof ee.icon && "" !== ee.icon && "string" === typeof ee.keycode && Me.test(ee.keycode),
      Re = ee => "Space" === ee ? "_" : le.l[ee]
  },
  11145: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Me
    });
    var le = je(20);

    function Me() {
      return !le.d.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  11139: (ee, Qe, je) => {
    je.d(Qe, {
      B: () => oe,
      E: () => ie,
      H: () => Ae,
      b: () => ae,
      e: () => ne,
      h: () => re,
      l: () => Ye,
      m: () => Re,
      p: () => Me,
      s: () => le,
      w: () => we,
      x: () => Ke
    });
    const le = 14,
      Me = 6,
      ae = (le + Me) / 2,
      Re = 200,
      ne = Re / 2,
      Ye = Re / 2 - 1,
      re = Me / le * (Re / 2),
      oe = (ee, Qe) => -Math.PI / 2 + 2 * ee * Math.PI / Qe,
      Ke = (ee, Qe, je) => {
        const le = 2 * Math.PI / je;
        return (Math.round((Math.atan2(Qe, ee) + Math.PI / 2) / le) % je + je) % je
      },
      ie = .5,
      Ae = (ee, Qe, je) => Math.hypot(ee.x, ee.y) < ie ? je : Ke(ee.x, ee.y, Qe),
      we = (ee, Qe, je, le, Me) => {
        const ae = Math.PI / Qe,
          Re = oe(ee, Qe),
          ne = Re - ae,
          Ye = Re + ae,
          re = (ee, Qe) => `${je+ee*Math.cos(Qe)} ${je+ee*Math.sin(Qe)}`;
        return [`M ${re(le,ne)}`, `L ${re(Me,ne)}`, `A ${Me} ${Me} 0 0 1 ${re(Me,Ye)}`, `L ${re(le,Ye)}`, `A ${le} ${le} 0 0 0 ${re(le,ne)}`, "Z"].join(" ")
      }
  },
  11174: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Re
    });
    var le = je(69),
      Me = je(11097),
      ae = je(3888);

    function Re() {
      const ee = (0, ae.k)("shopInfo"),
        [, Qe] = (0, le.useState)((() => (0, Me.b)(ee)));
      return (0, ae.i)("shopInfo", (ee => {
        Qe((0, Me.b)(ee))
      })), !(0, Me.b)(ee)
    }
  },
  11042: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ne,
      h: () => ae,
      j: () => Re,
      k: () => Ye
    });
    var le = je(2407);

    function Me() {
      var ee, Qe;
      return null !== (ee = null === (Qe = le.e.get("_spectatorHud")) || void 0 === Qe ? void 0 : Qe.watchingId) && void 0 !== ee ? ee : null
    }

    function ae() {
      return null !== Me()
    }

    function Re(ee) {
      return function() {
        ae() || ee(...arguments)
      }
    }

    function ne(ee, Qe) {
      if (null === ee || void 0 === ee) return !1;
      const je = Me();
      return null === je ? Qe(ee) : `${ee}` === `${je}`
    }

    function Ye(ee) {
      let Qe = Me();
      return le.e.subscribe("_spectatorHud", (() => {
        const je = Me();
        je !== Qe && (Qe = je, ee(je))
      }))
    }
  },
  10482: (ee, Qe, je) => {
    je.d(Qe, {
      A: () => Ae,
      B: () => we,
      e: () => Re,
      i: () => Me,
      j: () => ae,
      m: () => ie,
      q: () => Ke,
      s: () => re,
      v: () => ne,
      x: () => le
    });
    const le = ["menuConfirm", "menuBack", "menuTabPrevious", "menuTabNext", "menuPageUp", "menuPageDown", "menuSecondary", "menuToggleCursor"],
      Me = [{
        group: "gameplay",
        actions: ["jump", "sneak", "sneakToggle", "zoom", "sprint", "attack", "use", "hotbarPrevious", "hotbarNext", "inventory", "actionButton", "perspective", "pickBlock", "drop", "emoteWheel", "chat", "pause", "leaderboard"]
      }, {
        group: "menu",
        actions: le
      }, {
        group: "inventory",
        actions: ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryClose", "inventoryPanelPrevious", "inventoryPanelNext", "inventoryDrop", "inventoryHotbarSwap"]
      }, {
        group: "keyboard",
        actions: ["keyboardType", "keyboardBackspace", "keyboardSpace", "keyboardCaretLeft", "keyboardCaretRight", "keyboardShift", "keyboardSymbols", "keyboardSubmit", "keyboardClose", "keyboardChannel"]
      }],
      ae = {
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
      Re = [
        ["pickBlock", "perspective"],
        ["zoom", "sneakToggle"]
      ],
      ne = ee => {
        var Qe;
        return null !== (Qe = Re.find((Qe => Qe.includes(ee)))) && void 0 !== Qe ? Qe : [ee]
      },
      Ye = Object.fromEntries(Me.flatMap((ee => {
        let {
          group: Qe,
          actions: je
        } = ee;
        return je.map((ee => [ee, Qe]))
      }))),
      re = ee => Ye[ee],
      oe = {
        pause: ["menu"],
        leaderboard: ["menu"],
        inventory: ["menu"],
        menuPageUp: ["inventory"],
        menuPageDown: ["inventory"]
      },
      Ke = ee => {
        var Qe;
        return [re(ee), ...null !== (Qe = oe[ee]) && void 0 !== Qe ? Qe : []]
      },
      ie = new Set(["menu", "inventory", "keyboard"]),
      Ae = {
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
      we = new Set(["forward", "backward", "left", "right"])
  },
  10479: (ee, Qe, je) => {
    je.d(Qe, {
      A: () => Ge,
      C: () => pe,
      G: () => ge,
      H: () => oe,
      I: () => Fe,
      K: () => ze,
      c: () => me,
      d: () => ve,
      g: () => ie,
      k: () => Ae,
      o: () => Te,
      r: () => Be,
      s: () => te,
      v: () => ce,
      w: () => Le
    });
    var le = je(10482),
      Me = je(10487),
      ae = je(10462),
      Re = je(10501);
    const ne = ee => {
        var Qe, je;
        return null !== (Qe = null === (je = le.e.find((Qe => {
          let [je] = Qe;
          return je === ee
        }))) || void 0 === je ? void 0 : je[1]) && void 0 !== Qe ? Qe : ee
      },
      Ye = (ee, Qe) => {
        var je;
        const Me = ne(Qe);
        return null !== (je = ee[Me]) && void 0 !== je ? je : le.j[Me]
      },
      re = new Map([
        ["menuConfirm", "menuBack"],
        ["inventoryPrimary", "inventoryClose"],
        ["keyboardType", "keyboardClose"]
      ].flatMap((ee => {
        let [Qe, je] = ee;
        return [
          [Qe, je],
          [je, Qe]
        ]
      }))),
      oe = (ee, Qe) => null !== ee && void 0 !== ee ? ee : "nintendo" === Qe,
      Ke = ee => oe((0, Me.g)().swapConfirmBack, (0, Me.j)()) && re.get(ee) || ee,
      ie = ee => Ye((0, Me.g)().bindings, Ke(ee)),
      Ae = ee => le.j[ne(Ke(ee))],
      we = Object.keys(le.j),
      fe = ee => "gameplay" === (0, le.s)(ee) ? ["gameplay"] : (0, le.q)(ee),
      Ne = (ee, Qe) => {
        const je = fe(Qe);
        return fe(ee).some((ee => je.includes(ee)))
      },
      Pe = (ee, Qe, je) => {
        const Me = Ye(ee, Qe),
          Re = new Set((0, le.v)(Qe)),
          re = [...Re];
        for (let le = re.pop(); le; le = re.pop())
          for (const Qe of we) {
            const ae = Ye(ee, Qe);
            Re.has(Qe) || ae !== je && ae !== Me || !Ne(le, Qe) || (Re.add(Qe), re.push(Qe))
          }
        const oe = {
          ...ee
        };
        for (const Ke of Re) {
          const Qe = Ye(ee, Ke) === Me ? je : Me,
            Re = (0, le.q)(Ke).some((ee => le.m.has(ee)));
          if ((0, ae.H)(Qe) && Re) return null;
          oe[ne(Ke)] = Qe
        }
        for (const ae of Object.keys(oe)) oe[ae] === le.j[ae] && delete oe[ae];
        return oe
      },
      me = (ee, Qe) => null !== Pe((0, Me.g)().bindings, Ke(ee), Qe),
      pe = (ee, Qe) => {
        if (ie(ee) === Qe) return !0;
        const je = Pe((0, Me.g)().bindings, Ke(ee), Qe);
        return !!je && ((0, Me.m)({
          bindings: je
        }), !0)
      },
      ce = (ee, Qe) => {
        const je = (0, le.v)(Qe);
        return we.filter((Qe => ne(Qe) === Qe && !je.includes(Qe) && Ye(ee, Ke(Qe)) !== ie(Qe)))
      },
      ve = ["southpaw", "triggersSwapped"],
      Se = {
        southpaw: {
          sprint: "RS",
          sneakToggle: "LS"
        },
        triggersSwapped: {
          attack: "LT",
          use: "RT"
        }
      },
      he = ee => Object.keys(Se[ee]),
      Ge = (ee, Qe) => "southpaw" === ee ? Qe.swapSticks : he(ee).every((je => Ye(Qe.bindings, je) === Se[ee][je])),
      Fe = (ee, Qe) => {
        const je = (0, Me.g)();
        let ae = je.bindings;
        for (const Me of he(ee)) {
          const je = Qe ? Se[ee][Me] : le.j[Me];
          if (ae = Pe(ae, Me, je), !ae) return !1
        }
        return (0, Me.m)({
          swapSticks: "southpaw" === ee ? Qe : je.swapSticks,
          bindings: ae
        }), !0
      },
      ge = () => {
        (0, Me.m)({
          swapSticks: !1,
          bindings: {}
        })
      },
      te = () => (0, Me.g)().swapSticks ? "RightStick" : "LeftStick",
      Be = () => (0, Me.g)().swapSticks ? "LeftStick" : "RightStick",
      ze = ee => (0, Me.g)().swapSticks && (0, ae.H)(ee),
      Le = ee => ze(ee) ? te() : Be(),
      Te = ee => {
        if (le.B.has(ee)) return te();
        const Qe = le.A[ee];
        return Qe && ("leaderboard" !== Qe || (0, Re.d)(ee, (0, Re.c)())) ? ie(Qe) : null
      }
  },
  10452: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      ControllerCategory: () => hn,
      ControllerGlyph: () => hM,
      ControllerRoot: () => pR,
      PadLobbyShortcuts: () => CR,
      PadSneakChip: () => gR,
      PadTooltip: () => BR,
      attachPressToContinue: () => OR,
      getBoundButton: () => oe.g,
      getControllerSettings: () => ie.g,
      getGlyphForNoaAction: () => oe.o,
      getInventoryCursorState: () => Fn,
      getMenuShortcutButton: () => kj,
      getPadGlyphIconName: () => hR,
      getPadGlyphIconUrl: () => GR,
      getPadRepeatTiming: () => fe.g,
      handOverPadFocus: () => tn,
      hasActivePad: () => Gn,
      isPadSteppingSlots: () => gn
    });
    const le = JSON.parse('{"controller":{"inventoryTake":"Take","inventoryTakeHalf":"Take half","inventoryPlace":"Place","inventoryPlaceOne":"Place one","inventoryQuickMove":"Quick move","inventoryToHotbar":"To hotbar","inventoryPutBack":"Put back","inventoryHotbarSwap":"Swap with hotbar","inventorySwapHere":"Swap here","inventoryCancel":"Cancel","inventoryClose":"Close","inventoryDrop":"Drop (hold: stack)","inventorySelect":"Select","inventoryCraft":"Craft (hold to repeat)","inventoryCraftAll":"Craft all","inventoryChooseRecipe":"Choose","inventoryBackToRecipes":"Back to recipes","inventoryType":"Type","inventoryPanels":"Switch panel","inventoryCategory":"Category","inventoryPage":"Page","disconnected":"Controller disconnected","gameplayReload":"Reload","gameplayActionWheelHint":"(hold for more)","gameplaySneaking":"Sneaking","gameplayLoadFailedTitle":"Controller unavailable","gameplayLoadFailedSubtitle":"Reload the page to play with your controller.","gameplayDropStack":"Keep holding to drop the stack","gameplayAttackLatched":"Attacking","gameplayPickBlock":"Pick block","padButtonView":"View","padButtonMenu":"Menu","padButtonHome":"Home","padButtonCreate":"Create","padButtonOptions":"Options","padButtonDpadUp":"D-pad \u2191","padButtonDpadDown":"D-pad \u2193","padButtonDpadLeft":"D-pad \u2190","padButtonDpadRight":"D-pad \u2192","padButtonLeftStick":"L Stick","padButtonRightStick":"R Stick","settingsLook":"Look","settingsLookSensitivityX":"Look sensitivity (horizontal)","settingsLookSensitivityY":"Look sensitivity (vertical)","settingsAimLookSensitivity":"Look sensitivity while aiming (use held)","settingsInvertLookX":"Invert horizontal look","settingsInvertLookY":"Invert vertical look","settingsLookCurve":"Look curve","settingsLookCurveHint":"Steep gives finer aim near the centre, Linear turns at an even rate, and Boost turns faster when you hold the stick all the way.","settingsCurveExponential":"Steep","settingsCurveLinear":"Linear","settingsCurveBoost":"Boost","settingsLookDeadzone":"Look deadzone","settingsGyro":"Gyro aiming","settingsGyroToggle":"Aim by moving the controller","settingsGyroToggleInfo":"Turn and tilt the controller to aim, on top of the right stick.","settingsGyroTogglePhone":"Aim by moving your phone or tablet","settingsGyroToggleInfoPhone":"Turn and tilt your phone or tablet to aim, on top of the right stick.","settingsGyroUnsupported":"Gyro aiming needs Chrome or Edge.","settingsGyroBlocked":"Gyro aiming isn\'t available on this site.","settingsGyroPhoneNeedsController":"Connect a controller to aim by moving your phone or tablet.","settingsGyroSteamHint":"If Steam already turns your gyro into mouse movement, leave this off.","settingsGyroConnect":"Connect motion controller","settingsGyroConnectHint":"Works with DualSense, DualShock 4 and Switch controllers.","settingsGyroConnectNeedsClick":"Click Connect with your mouse: the browser asks before sharing a controller.","settingsGyroOpenFailed":"Another app is using the controller. Close apps such as Steam or DS4Windows, then try again.","settingsGyroConnected":"Aiming with {{name}}.","settingsGyroAllowMotion":"Allow motion sensor","settingsGyroAllowNeedsTap":"Tap Allow motion sensor on your screen to turn it on.","settingsGyroPhoneOn":"Aiming with this device\'s motion sensor.","settingsGyroPhoneWaiting":"Waiting for this device\'s motion sensor\u2026","settingsGyroPhoneNoSensor":"No motion sensor found on this device.","settingsGyroPhoneDenied":"Motion access is blocked. Allow it in your browser settings.","settingsGyroSensitivity":"Gyro sensitivity","settingsGyroActivation":"Gyro turns on","settingsGyroAlways":"Always","settingsGyroWhileAiming":"While aiming","settingsGyroWhileButton":"While holding a button","settingsGyroAimingHint":"Hold {{button}} to aim with motion.","settingsGyroButton":"Gyro button","settingsGyroButtonHint":"While gyro aiming is on, this button only turns the gyro on in game, so pick one you rarely use.","settingsMovement":"Movement","settingsMoveDeadzone":"Move deadzone","settingsAutoSprint":"Sprint at full tilt","settingsAutoSprintInfo":"Push the movement stick all the way to sprint.","settingsSneak":"Sneak","settingsSneakHold":"Hold","settingsSneakToggle":"Toggle","settingsButtons":"Buttons","settingsPromptFamily":"Button prompts","settingsPromptAuto":"Match my controller","settingsPromptXbox":"Xbox","settingsPromptPlayStation":"PlayStation","settingsPromptNintendo":"Nintendo","settingsPromptSteamDeck":"Steam Deck","settingsPromptGeneric":"Generic","settingsHideButtonHints":"Hide button hints","settingsVibration":"Vibration","settingsCursorSpeed":"Virtual cursor speed","settingsCursorMagnetism":"Cursor snaps onto buttons","settingsMenuBackToCategories":"Back returns to the category list first","settingsAccessibility":"Accessibility","settingsSwapConfirmBack":"Swap confirm and back","settingsSwapToast":"Select and Back have swapped buttons.","settingsLayoutRefusedToast":"This layout doesn\'t fit your current buttons. Reset them to use it.","settingsSwapConfirmBackInfo":"Select with the right face button and go back with the bottom one, in menus, the inventory and the on-screen keyboard. On by default for Nintendo controllers.","settingsButtonRepeat":"Button repeat","settingsButtonRepeatHint":"How a held button repeats in menus, sliders, the on-screen keyboard and crafting. Off acts once per press, and holding drop in game drops just one item.","settingsButtonRepeatDefault":"Default","settingsButtonRepeatSlow":"Slow (0.8 s, then 4 a second)","settingsButtonRepeatOff":"Off (once per press)","settingsTapHoldTime":"Tap/hold time","settingsTapHoldTimeHint":"How long to hold the chat, emote or action button to open its wheel, or the view button to change view where a tap picks a block. Dropping a whole stack takes 0.8, 1 or 1.3 s.","settingsTapHoldShort":"Short (0.25 s)","settingsTapHoldMedium":"Medium (0.5 s)","settingsTapHoldLong":"Long (0.8 s)","settingsEmoteButton":"Emote button","settingsEmoteButtonTapHoldHint":"Tap to repeat your last emote, or hold to open the emote wheel.","settingsEmoteButtonWheelHint":"Any press opens the emote wheel, with no hold to time. Pick with the stick, then select.","settingsEmoteButtonTapHold":"Tap repeats, hold opens wheel","settingsEmoteButtonWheel":"Opens the wheel","settingsAttackMode":"Attack / mine","settingsAttackHoldHint":"Hold attack to keep attacking or mining.","settingsAttackToggleHint":"Press attack once to keep attacking or mining, and again to stop.","settingsAttackHold":"Hold","settingsAttackToggle":"Toggle","settingsLargePointer":"Large pointer and focus","settingsLargePointerInfo":"A bigger menu cursor, thicker selection brackets and bigger button hints.","settingsRemap":"Remap buttons","settingsRemapHint":"Select an action, then press a button. If that button is taken, the two swap.","settingsLayoutSouthpaw":"Southpaw (move with the right stick)","settingsLayoutTriggersSwapped":"Triggers swapped (attack with the left trigger)","settingsCapturePrompt":"Press a button","settingsCaptureCancelHint":"Press {{button}} to cancel","settingsCaptureCancelOrBindHint":"Tap {{button}} to cancel, or hold it to choose it","settingsReset":"Reset","settingsSwapNotice":"{{action}} moved to {{button}}","settingsResetAll":"Reset all buttons and sticks","settingsGroupGameplay":"Movement & gameplay","settingsGroupMenus":"Menus","settingsGroupInventory":"Inventory","settingsGroupKeyboard":"On-screen keyboard","settingsActionMove":"Move","settingsActionLook":"Look around","settingsActionJump":"Jump","settingsActionSneak":"Sneak","settingsActionSneakToggle":"Toggle sneak","settingsActionZoom":"Zoom (hold)","settingsActionSprint":"Sprint","settingsActionAttack":"Attack / mine","settingsActionUse":"Use / place","settingsActionHotbarPrevious":"Previous hotbar slot","settingsActionHotbarNext":"Next hotbar slot","settingsActionInventory":"Inventory","settingsActionActionButton":"Game action","settingsActionPerspective":"Change view","settingsActionPickBlock":"Pick block (creative)","settingsActionDrop":"Drop item","settingsActionEmoteWheel":"Emotes","settingsActionChat":"Chat","settingsActionPause":"Pause menu","settingsActionLeaderboard":"Shop / leaderboard","settingsActionMenuConfirm":"Select","settingsActionMenuBack":"Back","settingsActionMenuTabPrevious":"Previous tab","settingsActionMenuTabNext":"Next tab","settingsActionMenuPageUp":"Page up","settingsActionMenuPageDown":"Page down","settingsActionMenuSecondary":"Secondary action","settingsActionMenuToggleCursor":"Switch to virtual cursor","settingsActionInventoryPrimary":"Pick up / place","settingsActionInventorySecondary":"Pick up half / place one","settingsActionInventoryQuickMove":"Quick move","settingsActionInventoryHotbarSwap":"Swap with hotbar slot","settingsActionInventoryClose":"Close","settingsActionInventoryPanelPrevious":"Previous panel","settingsActionInventoryPanelNext":"Next panel","settingsActionInventoryDrop":"Drop item","settingsActionKeyboardType":"Type key","settingsActionKeyboardBackspace":"Backspace","settingsActionKeyboardSpace":"Space","settingsActionKeyboardCaretLeft":"Move cursor left","settingsActionKeyboardCaretRight":"Move cursor right","settingsActionKeyboardShift":"Shift","settingsActionKeyboardSymbols":"Accents and symbols","settingsActionKeyboardSubmit":"Send","settingsActionKeyboardClose":"Close keyboard","settingsActionKeyboardChannel":"Chat channel","settingsAlternatives":"Try alternatives","settingsAlternativesHint":"Try each way of playing and keep the one that feels best.","settingsMenuNavigation":"Menu navigation","settingsMenuNavigationHint":"Steer a cursor with the stick and jump between buttons with the D-pad, or use just one.","settingsNavHybrid":"Cursor and D-pad","settingsMenuNavFocus":"Jump between buttons","settingsVirtualCursor":"Virtual cursor","settingsInventoryNavigation":"Inventory","settingsInventoryNavigationHint":"Steer a cursor with the stick and step slot by slot with the D-pad, or use just one.","settingsInventoryNavSlot":"Slot by slot","settingsQuickChat":"Hold chat button","settingsQuickChatHint":"Hold the chat button to pick a quick phrase. Tapping it still opens chat.","settingsQuickChatWheel":"Quick chat wheel","settingsQuickChatOff":"Off","settingsLeaderboardButton":"Shop / leaderboard button","settingsLeaderboardButtonHint":"Open the shop in one press in games that have one. The lobby leaderboard is still in the pause menu.","settingsLeaderboardButtonShop":"Shop, in games with one","settingsLeaderboardButtonLeaderboard":"Always the leaderboard","settingsTester":"Gamepad tester","settingsTesterNoPad":"Connect a gamepad and press any button to test it.","settingsTesterFamily":"Detected: {{family}}","settingsTesterHint":"Start a test to try every button and stick without moving through the menu.","settingsTesterStart":"Start test","settingsTesterStop":"Stop test","settingsTesterTesting":"Press anything to see it light up. To stop, hold {{button}} or press it three times.","settingsControlsNote":"Playing with a gamepad? Change its buttons and feel in Gamepad settings.","settingsOpenController":"Gamepad settings","keyboardSpace":"Space","keyboardSend":"Send","keyboardDone":"Done","keyboardTargetChat":"Chat","keyboardTargetSign":"Sign","keyboardTargetNameTag":"Name tag","keyboardTargetBook":"Book page","keyboardTargetBookTitle":"Book title","keyboardTargetText":"Text","quickChatPick":"Pick a phrase","actionWheelPick":"Pick an action","wheelReleaseToPick":"Release to pick","wheelClose":"Close","wheelChoose":"Choose","menusSelect":"Select","menusBack":"Back","menusClose":"Close","menusQuickChat":"Quick chat (hold)","menusSkipTutorial":"Skip tutorial","menusTabs":"Tabs","menusRows":"Rows","menusCursorMode":"Cursor","menusFocusMode":"Focus","menusClick":"Click","menusRightClick":"Right-click","menusScroll":"Scroll","menusFriends":"Friends","menusSearch":"Search","menusSettings":"Settings","menusLeaveGameTitle":"Leave the game?","menusLeaveGameLeave":"Leave","menusLeaveGameStay":"Stay","menusNotifications":"Notifications","menusLobby":"Lobby","menusShop":"Shop","menusTasks":"Tasks & leaderboards","menusInvite":"Invite friends","menusAdjust":"Adjust","menusFavourite":"Favourite","screensPressToContinue":"Press {{button}} to continue","screensPressToEnterGame":"Press {{button}} to enter game","screensEnterGame":"Enter game","screensBackToGames":"Back to games","tutorialMine":"Mine","tutorialPlace":"Place / Use","tutorialInventory":"Inventory","tutorialPause":"Pause","menusUseMouse":"Use a mouse or touch here"}}');
    var Me = je(1412),
      ae = je(1726),
      Re = je(10455),
      ne = je(89),
      Ye = je(20),
      re = je(28),
      oe = je(10479),
      Ke = je(10508),
      ie = je(10487),
      Ae = je(10512),
      we = je(10462),
      fe = je(10968),
      Ne = je(10975),
      Pe = je(2043);
    const me = (ee, Qe, je) => Math.max(Qe, Math.min(je, ee)),
      pe = ee => Math.min(ee.width, ee.height) / 720,
      ce = ee => Math.max(.15, ee);
    class ve {
      constructor() {
        this.locked = !1
      }
      lock() {
        this.locked = !0
      }
      update(ee, Qe) {
        const je = Math.hypot(ee.x, ee.y) >= (ee => Math.max(.3, ee))(Qe);
        return this.locked ? (this.locked = je, !1) : je
      }
    }
    const Se = (ee, Qe) => {
        const je = me(Qe.dtMs, 0, 100),
          le = je / 1e3,
          Me = pe(Qe.viewport) * (Qe.cursorSpeedPercent / 100),
          ae = (0, we.k)(Qe.stick, ce(Qe.moveDeadzone)),
          Re = Math.hypot(ae.x, ae.y),
          ne = ((ee, Qe, je) => {
            if (Qe < .3) return 0;
            const le = je / 350;
            return Qe >= .85 ? Math.min(1, ee + le) : Math.max(0, ee - le)
          })(ee.speedRamp, Re, je);
        let Ye = ee.x,
          re = ee.y;
        if (Re > 0) {
          const ee = .45 + .55 * ne,
            je = Qe.context.overInteractive ? .45 : 1,
            oe = 1400 * (ee => {
              const Qe = me(ee, 0, 1);
              return .3 * Qe + .7 * Qe * Qe
            })(Re) * Me * ee * je;
          Ye += ae.x / Re * oe * le, re += ae.y / Re * oe * le
        }
        const oe = Math.hypot(Qe.dpad.x, Qe.dpad.y);
        if (oe > 0) {
          const ee = 500 * Me;
          Ye += Qe.dpad.x / oe * ee * le, re += Qe.dpad.y / oe * ee * le
        }
        const Ke = Qe.context.magnetTarget;
        if (Ke && Re < .3 && 0 === oe) {
          const ee = ((ee, Qe, je, le, Me) => {
            const ae = Qe.x - ee.x,
              Re = Qe.y - ee.y,
              ne = Math.hypot(ae, Re);
            if (0 === ne) return {
              x: 0,
              y: 0
            };
            const Ye = Math.min(ne, Me * (1 - le / .3));
            let re = ae / ne * Ye,
              oe = Re / ne * Ye;
            if (le > 0) {
              const ee = je.x / le,
                Qe = je.y / le,
                Me = re * ee + oe * Qe;
              Me < 0 && (re -= Me * ee, oe -= Me * Qe)
            }
            return {
              x: re,
              y: oe
            }
          })({
            x: Ye,
            y: re
          }, Ke, ae, Re, 120 * pe(Qe.viewport) * le);
          Ye += ee.x, re += ee.y
        }
        return {
          x: me(Ye, 0, Math.max(0, Qe.viewport.width - 1)),
          y: me(re, 0, Math.max(0, Qe.viewport.height - 1)),
          speedRamp: ne
        }
      },
      he = ee => {
        const Qe = (0, we.k)(ee, .2);
        return 0 !== Qe.x || 0 !== Qe.y
      },
      Ge = (ee, Qe) => {
        const je = (0, we.k)(ee, .2),
          le = Math.hypot(je.x, je.y);
        if (0 === le) return {
          x: 0,
          y: 0
        };
        const Me = le * le * 1600,
          ae = me(Qe, 0, 100) / 1e3;
        return {
          x: je.x / le * Me * ae,
          y: je.y / le * Me * ae
        }
      },
      Fe = (ee, Qe) => "y" === Qe ? ee.scrollHeight > ee.clientHeight + 1 : ee.scrollWidth > ee.clientWidth + 1,
      ge = (ee, Qe) => {
        if (!Fe(ee, Qe)) return !1;
        const je = getComputedStyle(ee),
          le = "y" === Qe ? je.overflowY : je.overflowX;
        return "auto" === le || "scroll" === le
      },
      te = (ee, Qe, je) => {
        for (let ae = ee instanceof HTMLElement ? ee : null !== (le = null === ee || void 0 === ee ? void 0 : ee.parentElement) && void 0 !== le ? le : null; ae; ae = ae.parentElement) {
          var le;
          if (ge(ae, Qe)) return ae;
          if (ae === je) return null
        }
        if (je) return null;
        const Me = document.scrollingElement;
        return Me instanceof HTMLElement && Fe(Me, Qe) ? Me : null
      },
      Be = new WeakMap,
      ze = (ee, Qe) => {
        const je = performance.now(),
          le = Be.get(ee);
        if (le && le.axis === Qe && je - le.atMs < 500 && (!le.container || le.container.isConnected)) return le.container;
        const Me = Le(ee, Qe);
        return Be.set(ee, {
          axis: Qe,
          atMs: je,
          container: Me
        }), Me
      },
      Le = (ee, Qe) => {
        let je = ge(ee, Qe) ? ee : null,
          le = je ? je.clientWidth * je.clientHeight : 0;
        for (const Me of ee.querySelectorAll("*")) {
          const ee = Me.clientWidth * Me.clientHeight;
          ee > le && ge(Me, Qe) && (je = Me, le = ee)
        }
        return je
      },
      Te = (ee, Qe, je) => "y" === Qe ? je < 0 ? ee.scrollTop > 0 : ee.scrollTop + ee.clientHeight < ee.scrollHeight - 1 : je < 0 ? ee.scrollLeft > 0 : ee.scrollLeft + ee.clientWidth < ee.scrollWidth - 1,
      Ue = (ee, Qe, je) => {
        "y" === Qe ? ee.scrollBy({
          top: je,
          behavior: "instant"
        }) : ee.scrollBy({
          left: je,
          behavior: "instant"
        })
      },
      qe = ee => {
        if (!ee || ee === document.scrollingElement) return new DOMRect(0, 0, window.innerWidth, window.innerHeight);
        const Qe = ee.getBoundingClientRect(),
          je = Math.max(0, Qe.left),
          le = Math.max(0, Qe.top);
        return new DOMRect(je, le, Math.min(window.innerWidth, Qe.right) - je, Math.min(window.innerHeight, Qe.bottom) - le)
      },
      Je = (ee, Qe) => ee.left < Qe.right && Qe.left < ee.right && ee.top < Qe.bottom && Qe.top < ee.bottom;
    var We = je(69),
      Ce = je(1315),
      ye = je.n(Ce),
      Ie = je(1515);
    let He = 0,
      se = !1;
    class be {
      constructor() {
        this.element = null, this.shownKey = "", this.gap = null
      }
      setElement(ee) {
        this.element = ee, this.shownKey = "", this.gap = null
      }
      show(ee) {
        const Qe = this.element;
        if (!Qe) return;
        const je = ee ? this.keepOnScreen(Qe, ee) : null,
          le = je ? `${je.left},${je.top},${je.width},${je.height}` : "";
        if (le === this.shownKey) return;
        const Me = "" === this.shownKey;
        this.shownKey = le, Qe.classList.toggle("Visible", null !== je), je && (Qe.classList.toggle("Snap", Me), Qe.style.width = `${je.width}px`, Qe.style.height = `${je.height}px`, Qe.style.transform = `translate(${je.left}px, ${je.top}px)`, Me && (Qe.offsetWidth, Qe.classList.remove("Snap")))
      }
      hide() {
        this.show(null)
      }
      keepOnScreen(ee, Qe) {
        var je;
        const le = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!se){se=!0;const ee=document.createElement("div");ee.setAttribute("aria-hidden","true"),ee.style.cssText="position: fixed; top: 0; left: 0; width: 1rem; height: 0; visibility: hidden; pointer-events: none",document.body.appendChild(ee),new ResizeObserver((()=>{He++})).observe(ee)}return String(He)})()}`;
        (null === (je = this.gap) || void 0 === je ? void 0 : je.key) !== le && (this.gap = {
          px: parseFloat(getComputedStyle(ee).paddingLeft) || 0,
          key: le
        });
        const Me = this.gap.px + 2,
          ae = Math.max(Qe.left, Me),
          Re = Math.max(Qe.top, Me),
          ne = Math.min(Qe.left + Qe.width, window.innerWidth - Me),
          Ye = Math.min(Qe.top + Qe.height, window.innerHeight - Me);
        return ne <= ae || Ye <= Re ? Qe : {
          left: ae,
          top: Re,
          width: ne - ae,
          height: Ye - Re
        }
      }
    }
    const de = ee => {
      let {
        placer: Qe,
        className: je
      } = ee;
      const le = (0, We.useCallback)((ee => {
        Qe.setElement(ee)
      }), [Qe]);
      return (0, Ie.jsx)("div", {
        ref: le,
        className: ye()("PadReticle", je),
        "aria-hidden": !0
      })
    };
    var ke = je(10984);
    const Oe = {
      x: 0,
      y: 0,
      visible: !1,
      pressed: !1
    };
    const Xe = new class {
      constructor() {
        this.state = Oe, this.listeners = new Set
      }
      get() {
        return this.state
      }
      set(ee) {
        if (Qe = this.state, je = ee, (Qe.visible || je.visible) && (Qe.visible !== je.visible || Qe.x !== je.x || Qe.y !== je.y || Qe.pressed !== je.pressed)) {
          var Qe, je;
          this.state = ee;
          for (const Qe of this.listeners) Qe(ee)
        }
      }
      hide() {
        this.set(Oe)
      }
      subscribe(ee) {
        return this.listeners.add(ee), () => {
          this.listeners.delete(ee)
        }
      }
    };
    var xe = je(10993);
    const Ee = (ee, Qe) => {
        let {
          kind: je,
          holding: le,
          hasPress: Me,
          hasBack: ae,
          slotHasItem: Re
        } = Qe;
        switch (ee) {
          case "primary":
            return "slot" === je ? "slotPrimary" : "recipe" === je || "button" === je ? Me ? "pressPrimary" : "click" : "textField" === je ? "openKeyboard" : null;
          case "secondary":
            return "slot" === je ? "slotSecondary" : "button" !== je && "recipe" !== je || !Me ? null : "pressSecondary";
          case "quickMove":
            return "slot" === je && Re ? "slotQuickMove" : null;
          case "hotbarSwap":
            return "slot" === je && Re && !le ? "hotbarPick" : null;
          case "openButton":
            return "close";
          case "back":
            return le ? "cancel" : ae ? "pressBack" : "close"
        }
      },
      Ve = ee => {
        const Qe = [];
        if (ee.hotbarPicking) return Qe.push({
          actions: ["inventoryPrimary", "inventoryHotbarSwap"],
          labelKey: "inventorySwapHere"
        }), Qe.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryCancel"
        }), Qe;
        if (ee.holding) "slot" === ee.kind ? (Qe.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryPlace"
        }), Qe.push({
          actions: ["inventorySecondary"],
          labelKey: "inventoryPlaceOne"
        })) : "textField" === ee.kind && Qe.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryType"
        }), Qe.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryPutBack"
        }), Qe.push({
          actions: ["inventoryDrop"],
          labelKey: "inventoryDrop"
        }), ee.openButtonCloses && Qe.push({
          actions: ["inventory"],
          labelKey: "inventoryClose"
        });
        else {
          var je;
          "slot" === ee.kind && ee.slotHasItem ? (Qe.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryTake"
          }), Qe.push({
            actions: ["inventorySecondary"],
            labelKey: "inventoryTakeHalf"
          }), Qe.push({
            actions: ["inventoryQuickMove"],
            labelKey: ee.quickMoveToHotbar ? "inventoryToHotbar" : "inventoryQuickMove"
          }), Qe.push({
            actions: ["inventoryHotbarSwap"],
            labelKey: "inventoryHotbarSwap"
          }), Qe.push({
            actions: ["inventoryDrop"],
            labelKey: "inventoryDrop"
          })) : "button" !== ee.kind && "recipe" !== ee.kind || !ee.pressHints ? "button" === ee.kind || "recipe" === ee.kind ? Qe.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventorySelect"
          }) : "textField" === ee.kind && Qe.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryType"
          }) : (ee.pressHints.primary && Qe.push({
            actions: ["inventoryPrimary"],
            labelKey: ee.pressHints.primary
          }), ee.pressHints.secondary && Qe.push({
            actions: ["inventorySecondary"],
            labelKey: ee.pressHints.secondary
          }));
          const le = null === (je = ee.pressHints) || void 0 === je ? void 0 : je.back;
          le && Qe.push({
            actions: ["inventoryClose"],
            labelKey: le
          });
          const Me = [];
          ee.openButtonCloses && Me.push("inventory"), le || Me.push("inventoryClose"), Me.length > 0 && Qe.push({
            actions: Me,
            labelKey: "inventoryClose"
          })
        }
        return Qe.push({
          actions: ["inventoryPanelPrevious", "inventoryPanelNext"],
          labelKey: "inventoryPanels"
        }), ee.hasCategories ? Qe.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryCategory"
        }) : ee.hasList && Qe.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryPage"
        }), Qe
      };
    var ue = je(11001),
      Ze = je(2785);
    class De {
      constructor(ee) {
        this.probes = ee, this.byContainer = new Map, this.byParent = new Map
      }
      find(ee, Qe) {
        const je = te(ee, "y", Qe);
        if (!je) return null;
        let le = this.byContainer.get(je);
        return le || (this.probes.push({
          element: je,
          rect: lQ(je.getBoundingClientRect())
        }), le = {
          container: je,
          box: qe(je),
          group: jQ(je)
        }, this.byContainer.set(je, le)), le
      }
      findForParent(ee, Qe) {
        let je = this.byParent.get(ee);
        return void 0 === je && (je = this.find(ee, Qe), this.byParent.set(ee, je)), je
      }
    }
    const eQ = new WeakMap;
    let QQ = 0;
    const jQ = ee => {
        let Qe = eQ.get(ee);
        return Qe || (Qe = "el:" + QQ++, eQ.set(ee, Qe)), Qe
      },
      lQ = ee => ({
        left: ee.left,
        top: ee.top,
        width: ee.width,
        height: ee.height
      }),
      MQ = ee => ee.width > 0 && ee.height > 0,
      aQ = (ee, Qe) => MQ(ee) && ee.left + ee.width > 0 && ee.top + ee.height > 0 && ee.left < Qe.width && ee.top < Qe.height,
      RQ = (ee, Qe, je) => {
        const le = ee.top + ee.height / 2;
        return aQ(ee, Qe) && (!je || le >= je.top && le <= je.bottom)
      },
      nQ = ee => ({
        x: ee.left + ee.width / 2,
        y: ee.top + ee.height / 2
      }),
      YQ = (ee, Qe, je) => ee < 0 ? je >= 0 ? 0 : Qe - 1 : ((ee + je) % Qe + Qe) % Qe,
      rQ = ee => "Left" === ee || "Right" === ee,
      oQ = (ee, Qe, je) => {
        const le = rQ(je),
          Me = le ? ee.top : ee.left,
          ae = le ? ee.height : ee.width,
          Re = le ? Qe.top : Qe.left,
          ne = le ? Qe.height : Qe.width,
          Ye = Math.max(0, Math.max(Re - (Me + ae), Me - (Re + ne)));
        return ae > 1.5 * ne ? {
          gap: Ye,
          offset: Math.max(0, Re - Me) + .1 * Math.max(0, Me - Re)
        } : {
          gap: Ye,
          offset: Math.abs(Re + ne / 2 - (Me + ae / 2))
        }
      },
      KQ = (ee, Qe, je) => {
        const le = ((ee, Qe, je) => {
          const le = nQ(ee),
            Me = nQ(Qe),
            ae = rQ(je) ? Math.min(ee.width, Qe.width) / 4 : Math.min(ee.height, Qe.height) / 4;
          switch (je) {
            case "Right":
              return Me.x - le.x >= ae ? Math.max(0, Qe.left - (ee.left + ee.width)) : null;
            case "Left":
              return le.x - Me.x >= ae ? Math.max(0, ee.left - (Qe.left + Qe.width)) : null;
            case "Down":
              return Me.y - le.y >= ae ? Math.max(0, Qe.top - (ee.top + ee.height)) : null;
            case "Up":
              return le.y - Me.y >= ae ? Math.max(0, ee.top - (Qe.top + Qe.height)) : null
          }
        })(ee, Qe, je);
        if (null === le) return null;
        const Me = oQ(ee, Qe, je);
        return le + 3 * Me.gap + .5 * Me.offset
      },
      iQ = (ee, Qe) => Qe.visible || null !== Qe.scrollGroup && Qe.scrollGroup === ee.scrollGroup,
      AQ = (ee, Qe, je, le) => {
        let Me = null,
          ae = 1 / 0;
        for (const Re of Qe) {
          if (Re.key === ee.key || !iQ(ee, Re) || !le(Re)) continue;
          const Qe = KQ(ee.rect, Re.rect, je);
          null !== Qe && Qe < ae && (Me = Re, ae = Qe)
        }
        return Me
      },
      wQ = (ee, Qe, je) => {
        const le = AQ(ee, Qe, je, (() => !0));
        if (!le || rQ(je) || null === ee.scrollGroup || le.scrollGroup === ee.scrollGroup) return le;
        const Me = AQ(ee, Qe, je, (Qe => 0 === oQ(ee.rect, Qe.rect, je).gap));
        return null !== Me && void 0 !== Me ? Me : le
      },
      fQ = (ee, Qe, je) => {
        let le = null,
          Me = 1 / 0;
        for (const ae of Qe) {
          if (!ae.visible || je && !je(ae)) continue;
          const Qe = nQ(ae.rect),
            Re = Math.hypot(Qe.x - ee.x, Qe.y - ee.y);
          Re < Me && (le = ae, Me = Re)
        }
        return le
      },
      NQ = ee => {
        const {
          rect: Qe,
          clip: je
        } = ee;
        if (!je) return Qe;
        const le = Math.max(Qe.left, je.left),
          Me = Math.max(Qe.top, je.top);
        return {
          left: le,
          top: Me,
          width: Math.min(Qe.left + Qe.width, je.left + je.width) - le,
          height: Math.min(Qe.top + Qe.height, je.top + je.height) - Me
        }
      },
      PQ = (ee, Qe) => Qe.x >= ee.left && Qe.x < ee.left + ee.width && Qe.y >= ee.top && Qe.y < ee.top + ee.height,
      mQ = (ee, Qe) => {
        let je = null,
          le = 1 / 0;
        for (const Me of Qe) {
          const Qe = NQ(Me);
          (Me.visible || Me.clip) && PQ(Qe, ee) && (Qe.width * Qe.height < le && (je = Me, le = Qe.width * Qe.height))
        }
        return je
      },
      pQ = ee => {
        let Qe = null;
        for (const je of ee) {
          if (!je.visible) continue;
          if (!Qe) {
            Qe = je;
            continue
          }
          const ee = Math.min(Qe.rect.height, je.rect.height) / 2,
            le = je.rect.top - Qe.rect.top;
          (le < -ee || Math.abs(le) <= ee && je.rect.left < Qe.rect.left) && (Qe = je)
        }
        return Qe
      },
      cQ = (ee, Qe, je, le, Me) => {
        const ae = Me % Qe,
          Re = Math.floor(Me / Qe);
        return {
          left: ee.left + ae * je,
          top: ee.top + Re * le,
          width: ee.width,
          height: ee.height
        }
      },
      vQ = ".EntireInventoryWrapper .Inventory, .HotBarGameItemsContainer",
      SQ = ".LazyLoadedItemWrapper",
      hQ = ["[data-inven-idx]", "[data-recipe-key]", "[role=button]", "button", "input:not([type=hidden])", "textarea", ".CreativeCategoryTab", ".CreativeCategoryDropdownButton", ".CreativeCategoryDropdownOption", "[data-craft-ingredient]"].join(","),
      GQ = [
        ["hotbar", ".HotBarGameItemsContainer"],
        ["gameButtons", ".ClientGameInventoryButtons"],
        ["categories", ".CreativeCategoryRail"],
        ["recipe", ".CraftableInfo"],
        ["armour", ".ArmourItemSlots"],
        ["main", ".InvenBodyRight"],
        ["left", ".InvenLeftSide"]
      ],
      FQ = ["gameButtons", "categories", "left", "recipe", "armour", "main", "hotbar"],
      gQ = ee => ee.hasAttribute("data-inven-idx") ? "slot" : ee.hasAttribute("data-recipe-key") ? "recipe" : ee.hasAttribute("data-craft-ingredient") || (0, Ze.s)(ee) ? "info" : (0, ke.N)(ee) ? "textField" : "button",
      tQ = (ee, Qe) => "slot" === Qe ? Number(ee.getAttribute("data-inven-idx")) : null,
      BQ = ee => ee.matches(SQ) ? ee.querySelector(hQ) : ee,
      zQ = ee => {
        var Qe, je;
        return {
          element: ee,
          recipe: null !== (Qe = ee && (null === (je = BQ(ee)) || void 0 === je ? void 0 : je.getAttribute("data-recipe-key"))) && void 0 !== Qe ? Qe : null
        }
      },
      LQ = ee => {
        const Qe = BQ(ee);
        if (!Qe) return {
          kind: "pending",
          idx: null
        };
        const je = gQ(Qe);
        return {
          kind: je,
          idx: tQ(Qe, je)
        }
      },
      TQ = ee => {
        const Qe = [];
        for (const [je, le] of GQ) {
          ee.matches(le) && Qe.push([je, ee]);
          for (const Me of ee.querySelectorAll(le)) Qe.push([je, Me])
        }
        return Qe
      },
      UQ = (ee, Qe) => {
        for (const [je, le] of ee)
          if (le.contains(Qe)) return je;
        return "other"
      },
      qQ = (ee, Qe, je, le, Me, ae, Re, ne) => {
        var Ye;
        const re = ee.children,
          oe = lQ(re[0].getBoundingClientRect()),
          Ke = [{
            element: re[0],
            rect: oe
          }];
        if (ae.push(Ke[0]), 0 === oe.width || 0 === oe.height) return;
        let ie = 1;
        for (; ie < re.length && Math.abs(re[ie].getBoundingClientRect().top - oe.top) < 1;) ie++;
        const Ae = ee => {
            const Qe = {
              element: re[ee],
              rect: lQ(re[ee].getBoundingClientRect())
            };
            return ae.push(Qe), Ke.push(Qe), Qe.rect
          },
          we = ie > 1 ? Ae(1).left - oe.left : oe.width,
          fe = re.length > ie ? Ae(ie).top - oe.top : oe.height,
          Ne = Re.find(ee, Qe);
        let Pe = null;
        if (Ne) {
          var me;
          const {
            container: ee,
            box: Qe
          } = Ne;
          Pe = null !== (me = ne.get(ee)) && void 0 !== me ? me : null, Pe || (Pe = {
            top: ee.scrollTop,
            left: ee.scrollLeft,
            box: Qe,
            viewport: le,
            targets: [],
            probes: [],
            holdsOthers: !1
          }, ne.set(ee, Pe)), Pe.probes.push(...Ke)
        }
        const pe = Me.length;
        for (let he = 0; he < re.length; he++) {
          var ce, ve, Se;
          const ee = re[he],
            Qe = cQ(oe, ie, we, fe, he),
            ae = ee.firstElementChild ? ee.querySelector(hQ) : null,
            Re = ae ? gQ(ae) : "pending";
          Me.push({
            key: jQ(ee),
            rect: Qe,
            panel: je,
            scrollGroup: null !== (ce = null === Ne || void 0 === Ne ? void 0 : Ne.group) && void 0 !== ce ? ce : null,
            visible: RQ(Qe, le, null === Ne || void 0 === Ne ? void 0 : Ne.box),
            clip: null !== (ve = null === Ne || void 0 === Ne ? void 0 : Ne.box) && void 0 !== ve ? ve : null,
            element: ee,
            kind: Re,
            idx: ae ? tQ(ae, Re) : null,
            scrollContainer: null !== (Se = null === Ne || void 0 === Ne ? void 0 : Ne.container) && void 0 !== Se ? Se : null
          })
        }
        null === (Ye = Pe) || void 0 === Ye || Ye.targets.push(...Me.slice(pe))
      },
      JQ = ee => ee instanceof Element && null !== ee.closest(SQ),
      WQ = ee => null !== ee.scrollContainer && JQ(ee.element);
    class CQ {
      constructor() {
        this.latched = null, this.presses = 0
      }
      press(ee, Qe, je, le) {
        this.latched = {
          source: ee,
          focusKey: Qe,
          sinceMs: je,
          hold: {
            id: ++this.presses,
            holdMs: le
          }
        }
      }
      update(ee, Qe, je) {
        const le = this.latched;
        return le ? ee && Qe === le.focusKey ? je - le.sinceMs < le.hold.holdMs ? null : (this.latched = null, le.source) : (this.latched = null, null) : null
      }
      getHold() {
        var ee, Qe;
        return null !== (ee = null === (Qe = this.latched) || void 0 === Qe ? void 0 : Qe.hold) && void 0 !== ee ? ee : null
      }
      reset() {
        this.latched = null
      }
    }
    var yQ = je(11006);
    const IQ = {
        kind: "none"
      },
      HQ = ee => ({
        x: ee.clientX,
        y: ee.clientY
      }),
      sQ = () => 2 * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
    class bQ {
      constructor() {
        this.hovered = IQ, this.signature = "", this.holding = !1, this.lastPoint = {
          clientX: 0,
          clientY: 0
        }
      }
      sync(ee, Qe, je, le, Me) {
        const ae = null !== Qe ? {
            kind: "slot",
            idx: Qe
          } : je ? {
            kind: "element",
            element: je
          } : IQ,
          Re = `${Me}|${Math.round(le.clientX)},${Math.round(le.clientY)}`,
          ne = (Ye = this.hovered, re = ae, "slot" === Ye.kind && "slot" === re.kind ? Ye.idx === re.idx : "element" === Ye.kind && "element" === re.kind ? Ye.element === re.element : Ye.kind === re.kind);
        var Ye, re;
        if (ne && Re === this.signature) return;
        const oe = !ne || Me !== this.holding || "" === this.signature;
        this.signature = Re, this.holding = Me, this.lastPoint = le;
        const Ke = this.hovered;
        if (this.hovered = ae, "slot" === ae.kind) return this.leaveElement(Ke, null, le), void(oe ? ee.hover(ae.idx, le) : ee.moveTo(le));
        if (ne) return void("element" === ae.kind ? (0, ke.m)(ae.element, ae.element, HQ(le)) : ee.hover(null, le));
        ee.hover(null, le);
        const ie = "element" === ae.kind ? ae.element : null;
        "element" === Ke.kind ? (0, ke.m)(Ke.element, ie, HQ(le)) : ie && (0, ke.m)(null, ie, HQ(le))
      }
      invalidate() {
        this.signature = ""
      }
      clear(ee) {
        const Qe = this.hovered;
        this.hovered = IQ, this.signature = "", "none" !== Qe.kind && (this.leaveElement(Qe, null, this.lastPoint), ee && "slot" === Qe.kind && ee.hover(null, this.lastPoint))
      }
      leaveElement(ee, Qe, je) {
        "element" === ee.kind && (0, ke.m)(ee.element, Qe, HQ(je))
      }
    }
    class dQ {
      constructor() {
        this.lastTiltedMs = -1 / 0
      }
      update(ee, Qe) {
        he(ee) && (this.lastTiltedMs = Qe)
      }
      allowsClick(ee) {
        return ee - this.lastTiltedMs > 150
      }
    }
    class kQ {
      constructor() {
        this.remainder = 0, this.container = null
      }
      isScrolling(ee) {
        return 0 !== (0, we.k)(ee, .2).y
      }
      step(ee, Qe, je) {
        ee !== this.container && (this.container = ee, this.remainder = 0);
        const le = Ge(Qe, je).y;
        if (0 === le) return this.remainder = 0, !1;
        const Me = this.remainder + le,
          ae = Math.trunc(Me);
        if (this.remainder = Me - ae, 0 === ae) return !1;
        const Re = ee.scrollTop;
        return ee.scrollTop = Re + ae, ee.scrollTop !== Re
      }
      current() {
        var ee;
        return null !== (ee = this.container) && void 0 !== ee && ee.isConnected ? this.container : null
      }
      reset() {
        this.remainder = 0, this.container = null
      }
    }
    var OQ = je(11012);
    const XQ = "[data-pad-inventory-default]",
      xQ = ".HotBarGameItemsContainer .InvenItem.Selected",
      EQ = {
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
      VQ = [
        ["primary", "inventoryPrimary"],
        ["secondary", "inventorySecondary"],
        ["quickMove", "inventoryQuickMove"],
        ["hotbarSwap", "inventoryHotbarSwap"],
        ["back", "inventoryClose"],
        ["openButton", "inventory"]
      ],
      uQ = ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryHotbarSwap", "inventoryClose", "inventoryDrop"],
      ZQ = ["inventoryPanelPrevious", "inventoryPanelNext", "menuPageUp", "menuPageDown"],
      DQ = [...uQ, ...ZQ],
      ej = () => {
        return ee = (0, oe.g)("inventory"), !DQ.map(oe.g).includes(ee) && !(0, we.H)(ee);
        var ee
      },
      Qj = new Set(["slotPrimary", "slotSecondary", "slotQuickMove", "pressPrimary", "pressSecondary", "openKeyboard"]),
      jj = (ee, Qe) => {
        const je = !(null === Qe || void 0 === Qe || !Qe.isHolding());
        return function(ee, Qe) {
          const je = ee.find((ee => ee.visible && Qe(ee)));
          if (je) return je;
          for (var le = arguments.length, Me = new Array(le > 2 ? le - 2 : 0), ae = 2; ae < le; ae++) Me[ae - 2] = arguments[ae];
          for (const Re of Me) {
            const Qe = pQ(ee.filter(Re));
            if (Qe) return Qe
          }
          return pQ(ee)
        }(ee, (ee => {
          const {
            element: Qe
          } = ee;
          return Qe.matches(XQ) || null !== Qe.querySelector(XQ) || Qe.matches(xQ)
        }), (ee => "slot" === ee.kind ? je || null !== ee.idx && !(null === Qe || void 0 === Qe || !Qe.hasItemAt(ee.idx)) : "recipe" === ee.kind || "pending" === ee.kind), (ee => "slot" === ee.kind || "button" === ee.kind))
      };
    class lj {
      constructor() {
        this.set = null, this.observer = new MutationObserver((ee => {
          ee.some((ee => !JQ(ee.target))) && (this.set = null)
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
              Qe = [];
            let je = !1;
            const le = {
                width: window.innerWidth,
                height: window.innerHeight
              },
              Me = new Map,
              ae = new De(Qe);
            for (const Ke of document.querySelectorAll(vQ)) {
              const oe = TQ(Ke);
              je ||= null !== Ke.querySelector(".CreativeCategoryTab");
              for (const je of Ke.querySelectorAll(`${SQ}:first-child`)) {
                const Re = je.parentElement;
                qQ(Re, Ke, UQ(oe, Re), le, ee, Qe, ae, Me)
              }
              for (const je of Ke.querySelectorAll(hQ)) {
                var Re, ne, Ye, re;
                if (je.closest(SQ) || je.closest("[data-pad-ignore]")) continue;
                const ie = null === (Re = je.parentElement) || void 0 === Re ? void 0 : Re.closest(hQ);
                if (ie && Ke.contains(ie)) continue;
                const Ae = gQ(je),
                  we = tQ(je, Ae);
                if (-1 === we) continue;
                const fe = lQ(je.getBoundingClientRect());
                Qe.push({
                  element: je,
                  rect: fe
                });
                const Ne = ae.findForParent(je.parentElement, Ke),
                  Pe = Ne && !Me.has(Ne.container) ? Ne : null;
                (Pe ? MQ(fe) : aQ(fe, le)) && ee.push({
                  key: jQ(je),
                  rect: fe,
                  panel: UQ(oe, je),
                  scrollGroup: null !== (ne = null === Pe || void 0 === Pe ? void 0 : Pe.group) && void 0 !== ne ? ne : null,
                  visible: RQ(fe, le, null === Pe || void 0 === Pe ? void 0 : Pe.box),
                  clip: null !== (Ye = null === Pe || void 0 === Pe ? void 0 : Pe.box) && void 0 !== Ye ? Ye : null,
                  element: je,
                  kind: Ae,
                  idx: we,
                  scrollContainer: null !== (re = null === Pe || void 0 === Pe ? void 0 : Pe.container) && void 0 !== re ? re : null
                })
              }
            }
            for (const [Ke, ie] of Me) ie.holdsOthers = Qe.some((ee => ee.element !== Ke && Ke.contains(ee.element) && !ee.element.closest(SQ)));
            const oe = new Map;
            for (const Ke of ee) oe.set(Ke.element, Ke);
            return {
              targets: ee,
              byElement: oe,
              hasCategories: je,
              probes: Qe,
              scrollers: Me
            }
          })(), this.observer.disconnect();
          for (const ee of document.querySelectorAll(vQ)) this.observer.observe(ee, {
            childList: !0,
            subtree: !0,
            attributes: !0,
            attributeFilter: ["class", "disabled", "aria-disabled", "tabindex", "data-inven-idx"]
          })
        }
        return this.set
      }
      scrolled(ee) {
        !this.set || ee instanceof Element && ((ee, Qe) => {
          const je = ee.scrollers.get(Qe);
          if (!je || je.holdsOthers || Qe.scrollLeft !== je.left) return !1;
          const le = Qe.scrollTop - je.top;
          if (0 === le) return !0;
          je.top = Qe.scrollTop;
          for (const Me of je.probes) Me.rect.top -= le;
          for (const Me of je.targets) Me.rect.top -= le, Me.visible = RQ(Me.rect, je.viewport, je.box);
          return !0
        })(this.set, ee) || (this.set = null)
      }
      revalidate() {
        this.set && this.set.probes.some((ee => {
          return Qe = ee.rect, je = ee.element.getBoundingClientRect(), !(Qe.left === je.left && Qe.top === je.top && Qe.width === je.width && Qe.height === je.height);
          var Qe, je
        })) && (this.set = null)
      }
      disconnect() {
        this.observer.disconnect(), this.set = null
      }
    }
    const Mj = new class {
        constructor() {
          this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(we.A.map((ee => [ee, (0, fe.c)(we.D)]))), this.stickRepeat = new we.c((0, fe.c)(we.jb)), this.pageUpTimer = (0, fe.c)(we.eb), this.pageDownTimer = (0, fe.c)(we.eb), this.stickGate = new ve, this.pointer = null, this.activePress = null, this.dropLatch = new CQ, this.scroller = new kQ, this.scrollStickClick = new dQ, this.hover = new bQ, this.lastRealPointer = null, this.placeAfterCategory = null, this.hotbarPick = null, this.ring = new be, this.targets = new lj, this.hasCategories = !1, this.wasShowing = !1, this.state = yQ.c, this.isActive = () => (0, ue.g)(), this.isShowing = () => "inventory" === Ke.e.getActiveConsumerName() && (0, Ae.j)(), this.getState = () => this.state, this.isSteppingSlots = () => this.isShowing() && null === this.pointer, this.onDeactivate = () => {
            this.endInteraction((0, ue.c)()), (0, ue.g)() || this.forgetSurface()
          }, this.forgetSurface = () => {
            var ee;
            this.reopenSlotIdx = null !== (ee = this.focused ? LQ(this.focused).idx : null) && void 0 !== ee ? ee : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, ue.q)(), this.panelMemory.clear(), this.targets.disconnect()
          }, this.onFrame = ee => {
            (0, ne.unstable_batchedUpdates)((() => {
              this.frame(ee)
            }))
          }, this.shouldBlockRealPointer = ee => ee.isTrusted && !(0, Pe.r)(ee) && this.isShowing(), this.noteRealPointer = ee => {
            ee instanceof MouseEvent && ee.isTrusted && !(0, Pe.r)(ee) && (this.lastRealPointer ??= {
              x: 0,
              y: 0
            }, this.lastRealPointer.x = ee.clientX, this.lastRealPointer.y = ee.clientY)
          }, this.wakePressActs = ee => {
            var Qe;
            return ee === (0, oe.g)("inventoryClose") ? !(null !== (Qe = (0, ue.c)()) && void 0 !== Qe && Qe.isHolding()) : !(ee !== (0, oe.g)("inventory") || !ej()) || ((0, we.H)(ee) ? this.isNavButton(ee) : ZQ.some((Qe => (0, oe.g)(Qe) === ee)))
          }
        }
        frame(ee) {
          var Qe, je, le, Me, ae;
          const Re = (0, ue.c)();
          if (!(0, Ae.j)()) return void(this.wasShowing && (this.endInteraction(Re), this.rehoverRealPointer()));
          this.wasShowing = !0, this.applyFocusRequest(), ee.wokeDevice && this.focusWakePointer(!(null === Re || void 0 === Re || !Re.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, ie.g)().inventoryNavigation || this.pointer || this.engagePointer();
          const ne = performance.now();
          this.handleNavigation(ee, ne), this.handlePanels(ee), this.handlePaging(ee, ne), this.handleScroll(ee), this.handleButtons(ee, ne, Re), this.applyFocusRequest(), this.pointer && this.hoverAtPointer();
          const Ye = this.ensureFocus(),
            re = this.focusContext(Re);
          this.ring.show(Ye);
          const Ke = "slot" === re.kind ? re.idx : null,
            we = null !== (Qe = null === (je = re.actionElement) || void 0 === je ? void 0 : je.querySelector(".DoCraftItem")) && void 0 !== Qe ? Qe : re.actionElement;
          this.pointer ? (this.hover.sync(Re, Ke, we, ((ee, Qe) => {
            const je = Qe ? sQ() : 0;
            return {
              clientX: ee.x - je,
              clientY: ee.y - je
            }
          })(this.pointer, re.holding), re.holding), Xe.set({
            x: this.pointer.x,
            y: this.pointer.y,
            visible: !0,
            pressed: ee.isHeld((0, oe.g)("inventoryPrimary"))
          })) : Ye && this.focused && this.hover.sync(Re, Ke, we, ((ee, Qe) => {
            if (!Qe) return {
              clientX: ee.left + ee.width - 10,
              clientY: ee.top + ee.height / 2 - 10
            };
            const je = sQ();
            return {
              clientX: ee.left + ee.width / 2 - je,
              clientY: ee.top + ee.height / 2 - je
            }
          })(Ye, re.holding), re.holding), this.publishState({
            showing: !0,
            kind: re.kind,
            holding: re.holding,
            slotHasItem: re.slotHasItem,
            pressHints: null !== (le = null === (Me = re.press) || void 0 === Me ? void 0 : Me.hints) && void 0 !== le ? le : null,
            hasCategories: this.hasCategories,
            hasList: !!this.focusTarget && WQ(this.focusTarget),
            openButtonCloses: ej(),
            steppingSlots: null === this.pointer,
            quickMoveToHotbar: "slot" === re.kind && !(null === (ae = re.actionElement) || void 0 === ae || !ae.closest(".CreativeItemSlots")),
            dropStackHold: this.dropLatch.getHold(),
            hotbarPicking: null !== this.hotbarPick
          })
        }
        focusWakePointer(ee) {
          var Qe;
          const je = (0, Ae.b)();
          if (!je) return;
          this.targets.revalidate();
          const le = this.getTargets().targets;
          this.setFocus(null !== (Qe = mQ(je, le)) && void 0 !== Qe ? Qe : ee ? fQ(je, le, (ee => {
            let {
              rect: Qe
            } = ee;
            const le = Math.max(Qe.left - je.x, 0, je.x - (Qe.left + Qe.width)),
              Me = Math.max(Qe.top - je.y, 0, je.y - (Qe.top + Qe.height));
            return Math.hypot(le, Me) <= Math.min(Qe.width, Qe.height) / 2
          })) : null, !1), "cursor" === (0, ie.g)().inventoryNavigation && (this.pointer = {
            x: je.x,
            y: je.y,
            speedRamp: 0
          })
        }
        rehoverRealPointer() {
          const ee = this.lastRealPointer;
          if (!ee || "keyboardMouse" !== Ye.d.get("activeInputDevice")) return;
          const Qe = document.elementFromPoint(ee.x, ee.y);
          Qe && (0, ke.m)(null, Qe, ee)
        }
        endInteraction(ee) {
          this.wasShowing = !1, this.hotbarPick = null, this.releasePress(), this.dropLatch.reset(), this.scroller.reset();
          for (const Qe of this.dpadTimers.values()) Qe.reset();
          this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(ee), this.ring.hide(), this.releasePointer(), this.publishState(yQ.c)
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
          if (null === ee || void 0 === ee || !ee.isConnected || !ee.closest(vQ)) return null;
          const Qe = ee.getBoundingClientRect();
          return Qe.width > 0 && Qe.height > 0 ? {
            left: Qe.left,
            top: Qe.top,
            width: Qe.width,
            height: Qe.height
          } : null
        }
        ensureFocus() {
          const ee = this.readFocusRect();
          if (ee || this.pointer) return ee;
          const {
            targets: Qe,
            byElement: je
          } = this.getTargets();
          let le = null,
            Me = !1;
          if (this.lastRect) le = fQ(nQ(this.lastRect), Qe);
          else {
            var ae, Re;
            const ee = ((ee, Qe) => {
                const je = document.querySelector(".EntireInventoryWrapper [data-pad-inventory-start]");
                return je ? jj(ee.filter((ee => je.contains(ee.element))), Qe) : null
              })(Qe, (0, ue.c)()),
              ne = Qe.find((ee => null !== ee.idx && ee.idx === this.reopenSlotIdx)),
              Ye = document.querySelector(xQ);
            Me = null !== ee || void 0 !== ne, le = null !== (ae = null !== (Re = null !== ee && void 0 !== ee ? ee : ne) && void 0 !== Re ? Re : Ye && je.get(Ye)) && void 0 !== ae ? ae : pQ(Qe)
          }
          return this.setFocus(le, Me), this.lastRect
        }
        setFocus(ee) {
          let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          ee && (this.focused = ee.element, this.focusTarget = ee, this.panelMemory.set(ee.panel, ee.element), Qe && ee.scrollContainer && ((ee, Qe) => {
            const je = ee.getBoundingClientRect(),
              le = qe(Qe),
              Me = Qe.scrollTop;
            return je.top < le.top ? Qe.scrollTop -= le.top - je.top : je.bottom > le.bottom && (Qe.scrollTop += je.bottom - le.bottom), Qe.scrollTop !== Me
          })(ee.element, ee.scrollContainer) && this.targets.invalidate(), this.lastRect = this.readFocusRect(), this.followFocusJump())
        }
        followFocusJump() {
          if (this.pointer)
            if ("cursor" === (0, ie.g)().inventoryNavigation) {
              if (this.lastRect) {
                const ee = nQ(this.lastRect);
                this.pointer = {
                  x: ee.x,
                  y: ee.y,
                  speedRamp: 0
                }
              }
            } else this.releasePointer()
        }
        engagePointer() {
          const ee = this.lastRect ? nQ(this.lastRect) : {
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
          this.pointer = null, Xe.hide()
        }
        hoverAtPointer() {
          var ee;
          const Qe = mQ(this.pointer, this.getTargets().targets);
          this.focusTarget = Qe, (null === Qe || void 0 === Qe ? void 0 : Qe.element) !== this.focused && (this.focused = null !== (ee = null === Qe || void 0 === Qe ? void 0 : Qe.element) && void 0 !== ee ? ee : null, Qe && (this.panelMemory.set(Qe.panel, Qe.element), this.lastRect = this.readFocusRect()))
        }
        moveCursor(ee, Qe) {
          const je = this.focusTarget,
            le = je && (0, ie.g)().cursorMagnetism ? nQ(NQ(je)) : null;
          this.pointer = Se(this.pointer, {
            stick: ee.leftStick,
            moveDeadzone: (0, ie.g)().moveDeadzone,
            dpad: Qe,
            dtMs: ee.dtMs,
            cursorSpeedPercent: (0, ie.g)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: {
              overInteractive: !1,
              magnetTarget: le
            }
          })
        }
        move(ee) {
          this.targets.revalidate();
          const Qe = this.currentTarget();
          Qe && this.setFocus(wQ(Qe, this.getTargets().targets, ee))
        }
        step(ee) {
          const Qe = this.pointer;
          if (Qe && (this.releasePointer(), !this.focused)) return this.targets.revalidate(), void this.setFocus(((ee, Qe, je) => {
            var le;
            const Me = {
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
            return null !== (le = wQ(Me, Qe, je)) && void 0 !== le ? le : fQ(ee, Qe)
          })(Qe, this.getTargets().targets, ee));
          this.move(ee)
        }
        isNavButton(ee) {
          return !uQ.some((Qe => (0, oe.g)(Qe) === ee)) && !(ee === (0, oe.g)("inventory") && ej())
        }
        handleNavigation(ee, Qe) {
          const je = (0, ie.g)().inventoryNavigation,
            le = {
              x: 0,
              y: 0
            };
          let Me = null;
          for (const Ye of we.A) {
            const ae = this.isNavButton(Ye) && ee.isHeld(Ye);
            ae && (le.x += EQ[Ye].x, le.y += EQ[Ye].y), this.dpadTimers.get(Ye).update(ae, Qe) && "cursor" !== je && (Me ??= Ye)
          }
          const ae = this.stickGate.update(ee.leftStick, (0, ie.g)().moveDeadzone);
          if (Me && (this.step(Me), this.stickGate.lock()), "slot" !== je) {
            const Qe = ((ee, Qe, je, le) => "hybrid" !== ee ? "cursor" === ee : !le && (Qe || je))(je, null !== this.pointer, ae, null !== Me);
            return Qe && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(ee, "cursor" === je ? le : {
              x: 0,
              y: 0
            }))
          }
          const Re = (0, we.k)(ee.leftStick, (0, ie.g)().moveDeadzone),
            ne = this.stickRepeat.update(ae ? (0, we.kb)(Re) : null, Qe);
          ne && this.move(ne)
        }
        applyCategoryPlace() {
          const ee = this.placeAfterCategory;
          if (!ee) return;
          this.placeAfterCategory = null, this.targets.invalidate();
          const Qe = fQ(nQ(ee.rect), this.getTargets().targets, (Qe => Qe.scrollGroup === ee.scrollGroup));
          this.setFocus(Qe, !1)
        }
        applyFocusRequest() {
          const ee = (0, ue.q)();
          ee && (this.targets.invalidate(), this.setFocus((0, ue.b)(this.getTargets().targets, ee)))
        }
        handlePanels(ee) {
          var Qe, je, le;
          const Me = ee.wasPressed((0, oe.g)("inventoryPanelPrevious")),
            ae = ee.wasPressed((0, oe.g)("inventoryPanelNext"));
          if (!Me && !ae) return;
          const {
            targets: Re
          } = this.getTargets(), ne = (Ye = ((ee, Qe) => {
            const je = [];
            for (const Me of ee) Me.visible && !je.includes(Me.panel) && je.push(Me.panel);
            const le = ee => {
              const le = Qe.indexOf(ee);
              return -1 === le ? Qe.length + je.indexOf(ee) : le
            };
            return je.sort(((ee, Qe) => le(ee) - le(Qe)))
          })(Re, FQ), re = null !== (Qe = null === (je = this.focusTarget) || void 0 === je ? void 0 : je.panel) && void 0 !== Qe ? Qe : null, Ke = ae ? 1 : -1, 0 === Ye.length ? null : Ye[YQ(null === re ? -1 : Ye.indexOf(re), Ye.length, Ke)]);
          var Ye, re, Ke;
          if (null === ne) return;
          const ie = this.panelMemory.get(ne),
            Ae = Re.filter((ee => ee.panel === ne)),
            we = null !== (le = Ae.find((ee => ee.element === ie && ee.visible))) && void 0 !== le ? le : jj(Ae, (0, ue.c)());
          this.setFocus(we)
        }
        handlePaging(ee, Qe) {
          const je = (0, oe.g)("menuPageUp"),
            le = (0, oe.g)("menuPageDown"),
            Me = this.pageUpTimer.update(ee.isHeld(je), Qe),
            ae = this.pageDownTimer.update(ee.isHeld(le), Qe);
          if (!Me && !ae) return;
          const Re = ae ? 1 : -1;
          if (!ee.wasPressed(ae ? le : je) && this.hasCategories) return;
          if ((ee => {
              const Qe = Array.from(document.querySelectorAll(".EntireInventoryWrapper .CreativeCategoryTab"));
              if (0 === Qe.length) return !1;
              const je = Qe.findIndex((ee => ee.classList.contains("Selected"))),
                le = Qe[YQ(je, Qe.length, ee)];
              return (0, ke.k)(le, (0, ke.z)(le)), !0
            })(Re)) {
            var ne, Ye;
            this.targets.invalidate();
            const ee = null !== (ne = null === (Ye = this.focusTarget) || void 0 === Ye ? void 0 : Ye.scrollGroup) && void 0 !== ne ? ne : null,
              Qe = this.readFocusRect();
            return void(this.placeAfterCategory = null !== ee && Qe && !this.pointer ? {
              rect: Qe,
              scrollGroup: ee
            } : null)
          }
          const {
            targets: re
          } = this.getTargets(), Ke = this.currentTarget(), ie = Ke && WQ(Ke) ? Ke : re.find((ee => WQ(ee) && ee.visible));
          if (!ie) return;
          const Ae = ((ee, Qe, je, le) => {
            if (null === ee.scrollGroup) return null;
            const Me = nQ(ee.rect),
              ae = Me.x,
              Re = Me.y + ("Down" === je ? le : -le);
            let ne = null,
              Ye = 1 / 0;
            for (const re of Qe) {
              if (re.scrollGroup !== ee.scrollGroup || re.key === ee.key) continue;
              const Qe = nQ(re.rect);
              if ("Down" === je ? Qe.y <= Me.y : Qe.y >= Me.y) continue;
              const le = Math.hypot(Qe.x - ae, Qe.y - Re);
              le < Ye && (ne = re, Ye = le)
            }
            return ne
          })(ie, re, Re > 0 ? "Down" : "Up", ie.scrollContainer.clientHeight);
          this.setFocus(null !== Ae && void 0 !== Ae ? Ae : ie)
        }
        handleScroll(ee) {
          var Qe, je, le, Me, ae, Re;
          if (!this.scroller.isScrolling(ee.rightStick)) return void this.scroller.reset();
          const {
            targets: ne
          } = this.getTargets(), Ye = this.pointer, re = !Ye && this.focusTarget && WQ(this.focusTarget) ? this.focusTarget.scrollContainer : null, oe = Ye && (null === (Qe = ne.find((ee => ee.clip && PQ(ee.clip, Ye)))) || void 0 === Qe ? void 0 : Qe.scrollContainer), Ke = null !== (je = null !== (le = null !== (Me = this.scroller.current()) && void 0 !== Me ? Me : oe) && void 0 !== le ? le : re) && void 0 !== je ? je : null === (ae = ne.find(WQ)) || void 0 === ae ? void 0 : ae.scrollContainer;
          if (!Ke || !this.scroller.step(Ke, ee.rightStick, ee.dtMs)) return;
          this.targets.scrolled(Ke);
          const ie = Ye || (null === (Re = this.focusTarget) || void 0 === Re ? void 0 : Re.scrollContainer) !== Ke ? null : this.readFocusRect();
          if (!ie) return;
          const Ae = qe(Ke),
            we = nQ(ie);
          if (we.y < Ae.top || we.y > Ae.bottom) {
            const ee = this.focusTarget.scrollGroup,
              Qe = fQ(we, this.getTargets().targets, (Qe => Qe.scrollGroup === ee));
            this.setFocus(Qe, !1)
          }
        }
        focusContext(ee) {
          const {
            kind: Qe,
            idx: je
          } = this.focused ? LQ(this.focused) : {
            kind: null,
            idx: null
          }, le = this.focused ? BQ(this.focused) : null, Me = le ? (0, OQ.b)(le) : null;
          return {
            kind: Qe,
            idx: je,
            actionElement: le,
            press: Me,
            hasPress: null !== Me,
            hasBack: !(null === Me || void 0 === Me || !Me.back),
            holding: ee.isHolding(),
            slotHasItem: null !== je && ee.hasItemAt(je)
          }
        }
        handleButtons(ee, Qe, je) {
          var le, Me;
          if (!this.activePress || ee.isHeld(this.activePress.button) && (le = this.activePress.target, Me = this.focused, null !== le.recipe ? zQ(Me).recipe === le.recipe : Me === le.element) || this.releasePress(), this.scrollStickClick.update(ee.rightStick, Qe), !this.handleHotbarPick(ee, je)) {
            for (const [le, Me] of VQ) {
              const ae = (0, oe.g)(Me);
              if (!ee.wasPressed(ae) || "openButton" === le && !ej()) continue;
              if ("RS" === ae && !this.scrollStickClick.allowsClick(Qe)) continue;
              const Re = this.focusContext(je),
                ne = Ee(le, Re);
              ne && this.runIntent(ne, Re, ae, je)
            }
            this.handleDrop(ee, Qe, je)
          }
        }
        handleHotbarPick(ee, Qe) {
          const je = this.hotbarPick;
          if (!je) return !1;
          const le = ee.wasPressed((0, oe.g)("inventoryPrimary")) || ee.wasPressed((0, oe.g)("inventoryHotbarSwap"));
          if (!le && !ee.wasPressed((0, oe.g)("inventoryClose")) && !Qe.isHolding()) return !(ee.wasPressed((0, oe.g)("inventory")) && ej());
          const Me = this.focusTarget;
          le && "hotbar" === (null === Me || void 0 === Me ? void 0 : Me.panel) && null !== Me.idx && Me.idx !== je.idx && (Qe.swapWithHotbar(Me.idx, je.idx), this.afterAction()), this.hotbarPick = null;
          const ae = je.element.isConnected ? this.getTargets().byElement.get(je.element) : void 0;
          return ae && this.setFocus(ae), !0
        }
        startHotbarPick(ee) {
          var Qe;
          const {
            targets: je,
            byElement: le
          } = this.getTargets(), Me = document.querySelector(xQ), ae = null !== (Qe = Me && le.get(Me)) && void 0 !== Qe ? Qe : je.find((ee => "hotbar" === ee.panel));
          ae && this.focused && (this.hotbarPick = {
            idx: ee,
            element: this.focused
          }, this.setFocus(ae))
        }
        focusKey() {
          return this.focused ? jQ(this.focused) : null
        }
        handleDrop(ee, Qe, je) {
          const le = (0, oe.g)("inventoryDrop");
          if (ee.wasPressed(le)) {
            const ee = (Me = this.focusContext(je)).holding ? {
              kind: "held"
            } : "slot" === Me.kind && Me.slotHasItem && null !== Me.idx ? {
              kind: "slot",
              idx: Me.idx
            } : null;
            return void(ee && (this.dropFrom(ee, !1, je), this.dropLatch.press(ee, this.focusKey(), Qe, Ne.b[(0, ie.g)().tapHoldTime].dropStackMs), this.afterAction()))
          }
          var Me;
          const ae = this.dropLatch.update(ee.isHeld(le), this.focusKey(), Qe);
          ae && ((ee, Qe, je) => "held" === ee.kind ? Qe : !Qe && je(ee.idx))(ae, je.isHolding(), je.hasItemAt) && (this.dropFrom(ae, !0, je), this.afterAction())
        }
        dropFrom(ee, Qe, je) {
          "held" === ee.kind ? je.dropHeld(Qe, this.slotPoint()) : je.dropSlot(ee.idx, Qe)
        }
        slotPoint() {
          return this.pointer ? {
            clientX: this.pointer.x,
            clientY: this.pointer.y
          } : this.lastRect ? (ee => {
            const Qe = nQ(ee);
            return {
              clientX: Qe.x,
              clientY: Qe.y
            }
          })(this.lastRect) : {
            clientX: 0,
            clientY: 0
          }
        }
        runIntent(ee, Qe, je, le) {
          const Me = Qe.idx,
            ae = Qe.actionElement;
          switch (ae && Qj.has(ee) && (0, Pe.w)(ae), ee) {
            case "slotPrimary":
              le.primary(Me, this.slotPoint());
              break;
            case "slotSecondary":
              le.secondary(Me, this.slotPoint());
              break;
            case "slotQuickMove":
              le.quickMove(Me, this.slotPoint());
              break;
            case "hotbarPick":
              this.startHotbarPick(Me);
              break;
            case "pressPrimary":
            case "pressSecondary":
              this.startPress(Qe.press, "pressPrimary" === ee ? "primary" : "secondary", je);
              break;
            case "click":
              (0, ke.k)(ae, (0, ke.z)(ae));
              break;
            case "openKeyboard":
              (0, ke.N)(ae) && (0, ke.L)(ae);
              break;
            case "pressBack":
              Qe.press.back();
              break;
            case "cancel":
              le.cancel();
              break;
            case "close":
              return this.releasePress(), void le.close()
          }
          this.afterAction()
        }
        startPress(ee, Qe, je) {
          this.releasePress(), ee.press(Qe) && (this.activePress = {
            handlers: ee,
            button: je,
            target: zQ(this.focused)
          })
        }
        releasePress() {
          var ee, Qe, je;
          null === (ee = this.activePress) || void 0 === ee || null === (Qe = (je = ee.handlers).release) || void 0 === Qe || Qe.call(je), this.activePress = null
        }
        afterAction() {
          this.targets.invalidate(), this.hover.invalidate()
        }
        publishState(ee) {
          ((ee, Qe) => {
            var je, le, Me, ae, Re, ne;
            return ee.showing === Qe.showing && ee.kind === Qe.kind && ee.holding === Qe.holding && ee.slotHasItem === Qe.slotHasItem && (null === (je = ee.pressHints) || void 0 === je ? void 0 : je.primary) === (null === (le = Qe.pressHints) || void 0 === le ? void 0 : le.primary) && (null === (Me = ee.pressHints) || void 0 === Me ? void 0 : Me.secondary) === (null === (ae = Qe.pressHints) || void 0 === ae ? void 0 : ae.secondary) && (null === (Re = ee.pressHints) || void 0 === Re ? void 0 : Re.back) === (null === (ne = Qe.pressHints) || void 0 === ne ? void 0 : ne.back) && ee.hasCategories === Qe.hasCategories && ee.hasList === Qe.hasList && ee.openButtonCloses === Qe.openButtonCloses && ee.steppingSlots === Qe.steppingSlots && ee.hotbarPicking === Qe.hotbarPicking && ee.quickMoveToHotbar === Qe.quickMoveToHotbar && ee.dropStackHold === Qe.dropStackHold
          })(ee, this.state) || (this.state = ee, re.i.iK(yQ.e, ee))
        }
      },
      aj = ["pointermove", "pointerover", "pointerout", "mouseover", "mouseout"];
    var Rj = je(11018),
      nj = je(439),
      Yj = je(1974),
      rj = je(10482);
    const oj = "[data-pad-secondary]",
      Kj = ee => ee instanceof HTMLElement && (0, Ze.m)(ee) && !(0, Ze.s)(ee),
      ij = ee => {
        const Qe = ee.querySelector(oj);
        if (Qe && Kj(Qe)) return Qe;
        for (const Me of null !== (je = null === (le = ee.parentElement) || void 0 === le ? void 0 : le.children) && void 0 !== je ? je : []) {
          var je, le;
          if (Me !== ee && Me.matches(oj) && Kj(Me)) return Me
        }
        return null
      },
      Aj = (ee, Qe, je, le) => Math.max(0, Math.max(ee, je) - Math.min(Qe, le)),
      wj = (ee, Qe, je, le) => Math.max(0, Math.min(Qe, le) - Math.max(ee, je)),
      fj = (ee, Qe, je) => {
        const le = (ee.left + ee.right) / 2,
          Me = (ee.top + ee.bottom) / 2,
          ae = (Qe.left + Qe.right) / 2,
          Re = (Qe.top + Qe.bottom) / 2;
        if ("Left" === je || "Right" === je) {
          const ne = "Right" === je ? 1 : -1;
          return {
            forwardGap: "Right" === je ? Qe.left - ee.right : ee.left - Qe.right,
            centreForward: (ae - le) * ne,
            sidewaysGap: Aj(ee.top, ee.bottom, Qe.top, Qe.bottom),
            sidewaysOverlap: wj(ee.top, ee.bottom, Qe.top, Qe.bottom),
            centreSideways: Math.abs(Re - Me),
            startSideways: Math.abs(Qe.top - ee.top),
            fromSidewaysSize: ee.bottom - ee.top,
            toSidewaysSize: Qe.bottom - Qe.top,
            toLength: Qe.right - Qe.left
          }
        }
        const ne = "Down" === je ? 1 : -1;
        return {
          forwardGap: "Down" === je ? Qe.top - ee.bottom : ee.top - Qe.bottom,
          centreForward: (Re - Me) * ne,
          sidewaysGap: Aj(ee.left, ee.right, Qe.left, Qe.right),
          sidewaysOverlap: wj(ee.left, ee.right, Qe.left, Qe.right),
          centreSideways: Math.abs(ae - le),
          startSideways: Math.abs(Qe.left - ee.left),
          fromSidewaysSize: ee.right - ee.left,
          toSidewaysSize: Qe.right - Qe.left,
          toLength: Qe.bottom - Qe.top
        }
      },
      Nj = ee => ee.centreForward > .5 && ee.forwardGap >= -ee.toLength / 2,
      Pj = ee => {
        const Qe = ee.sidewaysOverlap > 0 ? 0 : 2 * ee.fromSidewaysSize,
          je = ee.fromSidewaysSize > 1.5 * ee.toSidewaysSize ? ee.startSideways : ee.centreSideways;
        return Math.max(0, ee.forwardGap) + 3 * ee.sidewaysGap + Qe + .1 * je
      },
      mj = (ee, Qe) => wj(ee.top, ee.bottom, Qe.top, Qe.bottom) > 0 || Qe.bottom - Qe.top > Qe.right - Qe.left,
      pj = (ee, Qe, je, le, Me, ae) => {
        const Re = Me ? vj(ee, Qe, je, Me) : new Set,
          ne = hj(ee, Qe, je, Re);
        return ne < 0 && Re.size > 0 && ae ? cj(ee, Qe, je, ae) : le && ne >= 0 ? Sj(ee, Qe, je, le, ne, Re) : ne
      },
      cj = (ee, Qe, je, le) => {
        const Me = new Set,
          ae = hj(ee, Qe, "Up", Me) >= 0,
          Re = hj(ee, Qe, "Down", Me) >= 0,
          ne = new Set;
        return Qe.forEach(((Qe, je) => {
          const Me = Qe.top + Qe.bottom < ee.top + ee.bottom;
          le[je] && !(Me ? ae : Re) || ne.add(je)
        })), hj(ee, Qe, je, ne)
      },
      vj = (ee, Qe, je, le) => {
        const Me = new Set;
        return "Left" !== je && "Right" !== je || Qe.forEach(((Qe, je) => {
          le[je] && wj(ee.top, ee.bottom, Qe.top, Qe.bottom) <= 0 && Me.add(je)
        })), Me
      },
      Sj = (ee, Qe, je, le, Me, ae) => {
        const Re = fj(ee, Qe[Me], je).forwardGap;
        let ne = Me,
          Ye = le[Me],
          re = 1 / 0;
        return Qe.forEach(((Qe, oe) => {
          const Ke = le[oe];
          if (ae.has(oe) || Ke < Ye || Ke === Ye && ne === Me) return;
          const ie = fj(ee, Qe, je);
          if (!Nj(ie) || ie.forwardGap < 0 || ie.forwardGap >= Re) return;
          const Ae = Pj(ie);
          (Ke > Ye || Ae < re) && (ne = oe, Ye = Ke, re = Ae)
        })), ne
      },
      hj = (ee, Qe, je, le) => {
        let Me = -1,
          ae = 1 / 0;
        if (Qe.forEach(((Qe, Re) => {
            const ne = ((ee, Qe, je) => {
              const le = fj(ee, Qe, je);
              if (!Nj(le)) return null;
              const Me = Math.max(0, le.forwardGap);
              return le.sidewaysOverlap <= 0 && le.sidewaysGap > 2 * (Me + 1) ? null : Pj(le)
            })(ee, Qe, je);
            null !== ne && ne < ae && !le.has(Re) && (ae = ne, Me = Re)
          })), Me < 0) return -1;
        const Re = Qe[Me],
          ne = fj(ee, Re, je).forwardGap;
        let Ye = ne,
          re = Me;
        return Qe.forEach(((Qe, ae) => {
          if (ae === Me || le.has(ae) || !((ee, Qe, je) => {
              const le = "Left" === je || "Right" === je,
                Me = le ? wj(ee.top, ee.bottom, Qe.top, Qe.bottom) : wj(ee.left, ee.right, Qe.left, Qe.right),
                ae = le ? Math.min(ee.bottom - ee.top, Qe.bottom - Qe.top) : Math.min(ee.right - ee.left, Qe.right - Qe.left);
              return Me > 0 && Me >= ae / 2
            })(Qe, Re, je)) return;
          const oe = fj(ee, Qe, je);
          Nj(oe) && oe.forwardGap + oe.toLength <= ne + 1 && oe.forwardGap < Ye && (Ye = oe.forwardGap, re = ae)
        })), re
      },
      Gj = (ee, Qe) => {
        let je = -1,
          le = 1 / 0;
        return Qe.forEach(((Qe, Me) => {
          const ae = Math.max(Qe.left - ee.x, 0, ee.x - Qe.right),
            Re = Math.max(Qe.top - ee.y, 0, ee.y - Qe.bottom),
            ne = Math.hypot(ae, Re);
          ne < le && (le = ne, je = Me)
        })), je
      },
      Fj = (ee, Qe) => {
        const je = Math.min(ee.bottom - ee.top, Qe.bottom - Qe.top) / 2;
        return Math.abs(ee.top - Qe.top) > je ? ee.top - Qe.top : ee.left - Qe.left
      },
      gj = ee => {
        let Qe = -1;
        for (let je = 0; je < ee.length; je++)(Qe < 0 || Fj(ee[je], ee[Qe]) < 0) && (Qe = je);
        return Qe
      };
    var tj = je(2057),
      Bj = je(11021),
      zj = je(11028);
    const Lj = ee => {
        if ("death" !== ee || "inGame" !== Ye.d.get("gameState") || "off" === (0, ie.g)().quickChat || null === (0, tj.c)()) return !1;
        const Qe = (0, oe.g)("chat");
        return Qe !== (0, oe.g)("menuConfirm") && Qe !== (0, oe.g)("menuBack")
      },
      Tj = new Bj.b;
    var Uj = je(5777),
      qj = je(11034),
      Jj = je(11037);
    const Wj = ee => {
        let Qe = null;
        for (const je of ee.querySelectorAll("[data-pad-tabs]"))(0, Ze.m)(je) && (!Qe || Number(je.dataset.padTabs) < Number(Qe.dataset.padTabs)) && (Qe = je);
        return Qe
      },
      Cj = (ee, Qe, je, le) => {
        ee.focusWhenFound((() => {
          const Me = ee.pickInitial(Qe);
          if (Me && !je.has(Me) && (null === le || void 0 === le || !le.contains(Me))) return Me;
          const ae = ((ee, Qe) => {
              const je = Qe => ee.getEnabledCandidates(Qe).filter((ee => !ee.closest("[data-pad-tabs]")));
              for (const le of (0, Ze.f)(Qe)) {
                const ee = je(le);
                if (ee.length > 0) return ee
              }
              return je(Qe)
            })(ee, Qe).filter((ee => !je.has(ee))),
            Re = gj(ae.map((ee => ee.getBoundingClientRect())));
          return Re >= 0 ? ae[Re] : null
        }), 3e3)
      },
      yj = (ee, Qe, je, le) => {
        var Me;
        const ae = ((ee, Qe) => {
          if (0 === ee.length) return null;
          const je = ee.findIndex((ee => "true" === ee.dataset.padSelected));
          return je < 0 ? Qe > 0 ? ee[0] : ee[ee.length - 1] : ee[(je + Qe + ee.length) % ee.length]
        })([...je.querySelectorAll("[data-pad-tab]")].filter((ee => (0, Ze.m)(ee) && !(0, Ze.s)(ee))), le);
        if (!ae) return;
        const Re = null !== (Me = null === ee || void 0 === ee ? void 0 : ee.getFocused()) && void 0 !== Me ? Me : null,
          ne = !(null === Re || void 0 === Re || !Re.isConnected) && je.contains(Re),
          Ye = ee && !ne ? new Set(ee.getEnabledCandidates(Qe)) : null;
        (0, ke.b)(ae), ee && (Ye ? Cj(ee, Qe, Ye, je) : ee.setFocus(ae, {
          byUser: !0
        }))
      },
      Ij = ee => {
        var Qe;
        const je = qe(null !== (Qe = te(ee, "x")) && void 0 !== Qe ? Qe : ee),
          le = (0, Ze.d)(ee).filter((ee => !(0, Ze.s)(ee))),
          Me = le.filter((ee => Je(ee.getBoundingClientRect(), je)));
        return (Me.length > 0 ? Me : le).sort(((ee, Qe) => Fj(ee.getBoundingClientRect(), Qe.getBoundingClientRect())))
      },
      Hj = (ee, Qe, je) => {
        const le = [...Qe.querySelectorAll("[data-pad-row]")].filter(Ze.m),
          Me = ee.getFocused(),
          ae = Me ? le.findIndex((ee => ee.contains(Me))) : -1;
        let Re = 0,
          ne = je > 0 ? 0 : le.length - 1;
        if (ae >= 0 && Me) Re = Math.max(0, Ij(le[ae]).indexOf(Me)), ne = ae + je;
        else if (Me) {
          const ee = Me.getBoundingClientRect(),
            Qe = le.map((Qe => {
              const le = Qe.getBoundingClientRect();
              return je > 0 ? le.top >= ee.top : le.bottom <= ee.bottom
            }));
          ne = je > 0 ? Qe.indexOf(!0) : Qe.lastIndexOf(!0)
        }
        for (let Ye = ne; Ye >= 0 && Ye < le.length; Ye += je) {
          const Qe = Ij(le[Ye]);
          if (Qe.length > 0) return void ee.setFocus(Qe[Math.min(Re, Qe.length - 1)], {
            byUser: !0
          })
        }
      },
      sj = (ee, Qe, je) => {
        var le, Me;
        const ae = null !== (le = null === ee || void 0 === ee ? void 0 : ee.getFocused()) && void 0 !== le ? le : null,
          Re = null !== ae && void 0 !== ae && ae.closest("[data-pad-row]") ? "x" : "y",
          ne = null !== (Me = ae ? te(ae, Re, Qe) : null) && void 0 !== Me ? Me : ze(Qe, Re);
        if (!ne) return;
        const Ye = ae ? (0, ke.z)(ae) : null;
        if (Ue(ne, Re, je * ("y" === Re ? ne.clientHeight : ne.clientWidth) * .85), !ee || !Ye) return;
        const re = qe(ne),
          oe = ee.getEnabledCandidates(Qe).filter((ee => ne.contains(ee) && Je(ee.getBoundingClientRect(), re))),
          Ke = Gj(Ye, oe.map((ee => ee.getBoundingClientRect())));
        Ke >= 0 && ee.setFocus(oe[Ke], {
          scroll: !1,
          byUser: !0
        })
      };
    let bj = null;
    const dj = (ee, Qe) => {
        var je, le;
        const Me = Qe.querySelector("[data-pad-friends-column]"),
          ae = ee.getFocused();
        if (!Me || !ae || !Me.contains(ae)) return !1;
        const Re = ee.getEnabledCandidates(Qe).filter((ee => !Me.contains(ee))),
          ne = Gj((0, ke.z)(ae), Re.map((ee => ee.getBoundingClientRect()))),
          Ye = null === (je = bj) || void 0 === je ? void 0 : je.deref();
        return ee.setFocus(null !== Ye && void 0 !== Ye && Ye.isConnected ? Ye : null !== (le = Re[ne]) && void 0 !== le ? le : null, {
          byUser: !0
        }), !0
      },
      kj = ee => {
        const Qe = (0, oe.g)(ee);
        return (0, we.H)(Qe) || rj.x.some((ee => (0, oe.g)(ee) === Qe)) ? null : Qe
      },
      Oj = (ee, Qe) => {
        const je = kj(Qe);
        return null !== je && ee.wasPressed(je)
      },
      Xj = function(ee, Qe, je) {
        let le = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const Me = (ee => {
            var Qe, je;
            return null !== (Qe = null === (je = Wj(ee)) || void 0 === je ? void 0 : je.querySelector("[data-pad-tab][data-pad-selected='true']")) && void 0 !== Qe ? Qe : null
          })(Qe),
          ae = ee && Me ? new Set(ee.getEnabledCandidates(Qe)) : null;
        (0, Rj.b)(), je === nj.r.SETTINGS && (0, Yj.k)(Ye.d.get("openEverythingMenuName")) ? Ye.d.set({
          openEverythingMenuName: je
        }) : (0, Yj.T)((0, Jj.c)("padMenuShortcut"), je, le), ee && ae && Me && Cj(ee, Qe, ae, Me.closest("[data-pad-tabs]"))
      },
      xj = ee => null !== ee.closest(".Dropdown-root") || null !== ee.querySelector(".Dropdown-root.is-open"),
      Ej = ee => null !== (0, qj.e)() && "popup" !== ee.layer.kind && !Wj(ee.root) && !xj(ee.root),
      Vj = (0, fe.c)(we.eb),
      uj = (0, fe.c)(we.eb),
      Zj = (ee, Qe, je) => {
        if (((ee, Qe) => {
            const je = (0, oe.g)("chat");
            return Lj(Qe) && ee.isHeld(je) ? "hold" === Tj.update(ee.wasPressed(je), ee.isHeld(je), performance.now(), Ne.b[(0, ie.g)().tapHoldTime].wheelMs) && (Ke.e.consumeButton(je), re.i.iK(zj.l), !0) : (Tj.release(), !1)
          })(Qe, je.layer.kind)) return !0;
        const le = je.root;
        for (const [Re, ne] of [
            ["menuTabPrevious", -1],
            ["menuTabNext", 1]
          ])
          if (Qe.wasPressed((0, oe.g)(Re))) {
            const Qe = xj(le) ? null : Wj(le);
            if (Qe) yj(ee, le, Qe, ne);
            else if (Ej(je)) {
              var Me;
              const Qe = ee ? new Set(ee.getEnabledCandidates(le)) : null;
              null !== (Me = (0, qj.e)()) && void 0 !== Me && Me(ne) && ee && Qe && Cj(ee, le, Qe, null)
            } else ee && Hj(ee, le, ne);
            return !0
          } for (const [Re, ne, Ye] of [
            ["menuPageUp", -1, Vj],
            ["menuPageDown", 1, uj]
          ]) {
          const je = (0, oe.g)(Re);
          if (Qe.wasPressed(je) && Ye.reset(), Ye.update(Qe.isHeld(je), performance.now())) return sj(ee, le, ne), !0
        }
        const ae = "popup" === je.layer.kind;
        return Oj(Qe, "pause") ? (ae || (0, Yj.s)() && "menu" !== je.layer.kind || Xj(ee, le, (0, Yj.s)() ? nj.r.SETTINGS : (0, Uj.d)()), !0) : !!Oj(Qe, "leaderboard") && ("home" === je.layer.kind ? (ee => {
          const Qe = [...ee.querySelectorAll("[data-pad-notifications]")].find(Ze.m);
          Qe && (0, ke.b)(Qe)
        })(le) : ae || Xj(ee, le, nj.r.LOBBY_LEADERBOARD, "inGame" === Ye.d.get("gameState")), !0)
      },
      Dj = (ee, Qe, je) => {
        if (Zj(ee, Qe, je)) return !0;
        const le = "home" === je.layer.kind;
        if (Qe.wasPressed((0, oe.g)("menuSecondary"))) {
          const Qe = ee.getFocused(),
            Me = Qe ? ij(Qe) : null;
          if (Me) return (0, ke.b)(Me), !0;
          if (le) {
            const Qe = je.root.querySelector("[data-pad-search] input");
            return Qe && (0, Ze.q)(Qe, je.root) ? (ee.setFocus(Qe, {
              byUser: !0
            }), (0, ke.b)(Qe)) : Ye.d.set({
              searchOpen: !0
            }), !0
          }
        }
        return !(!le || !Oj(Qe, "inventory")) && (((ee, Qe) => {
          var je, le;
          const Me = Qe.querySelector("[data-pad-friends-column]");
          if (!Me || !(0, Ze.m)(Me)) return void(0, Yj.T)((0, Jj.c)("padMenuShortcut"), nj.r.SOCIAL);
          if (dj(ee, Qe)) return;
          const ae = null !== (je = null === (le = Me.querySelector("[data-pad-friends-start]")) || void 0 === le ? void 0 : le.getBoundingClientRect().top) && void 0 !== je ? je : -1 / 0,
            Re = ee.getEnabledCandidates(Me),
            ne = Re.filter((ee => ee.getBoundingClientRect().top >= ae)),
            Ye = ne.length > 0 ? ne : Re,
            re = gj(Ye.map((ee => ee.getBoundingClientRect())));
          ee.setFocus(re >= 0 ? Ye[re] : null, {
            byUser: !0
          })
        })(ee, je.root), !0)
      },
      el = ee => {
        var Qe, je, le;
        const Me = (0, ke.D)(ee);
        if (null !== Me) return Me;
        const ae = (null !== (Qe = null !== (je = null !== (le = ee.getAttribute("aria-label")) && void 0 !== le ? le : ee.getAttribute("title")) && void 0 !== je ? je : ee.textContent) && void 0 !== Qe ? Qe : "").replace(/\s+/g, " ").trim();
        return ae ? `${ee.tagName}:${ae.slice(0,100)}` : null
      };
    class Ql {
      constructor() {
        this.remembered = new Map, this.history = []
      }
      enter(ee) {
        const Qe = this.history.indexOf(ee);
        if (Qe >= 0) {
          for (const ee of this.history.splice(Qe + 1)) this.remembered.delete(ee);
          return !0
        }
        return this.remembered.delete(ee), this.history.push(ee), this.history.length > 32 && this.forget(this.history[0]), !1
      }
      forget(ee) {
        this.remembered.delete(ee);
        const Qe = this.history.indexOf(ee);
        Qe >= 0 && this.history.splice(Qe, 1)
      }
      remember(ee, Qe, je, le) {
        const Me = el(Qe),
          ae = (0, ke.D)(Qe),
          Re = null !== ae && ((ee, Qe) => {
            let je = 0;
            for (const le of ee.querySelectorAll("[data-pad-key], [href]"))
              if ((le.getAttribute("data-pad-key") === Qe || le.getAttribute("href") === Qe) && (je++, je > 1)) return !0;
            return !1
          })(je, ae) ? Math.max(0, this.twins(le(), ae).indexOf(Qe)) : 0;
        this.remembered.set(ee, {
          element: new WeakRef(Qe),
          identity: Me,
          ordinal: Re
        })
      }
      has(ee) {
        return this.remembered.has(ee)
      }
      recall(ee, Qe) {
        var je, le;
        const Me = this.remembered.get(ee);
        if (!Me) return null;
        const ae = Me.element.deref();
        if (ae && Qe.includes(ae)) return ae;
        if (null === Me.identity) return null;
        const Re = this.twins(Qe, Me.identity);
        return null !== (je = null !== (le = Re[Me.ordinal]) && void 0 !== le ? le : Re[0]) && void 0 !== je ? je : null
      }
      twins(ee, Qe) {
        return ee.filter((ee => el(ee) === Qe))
      }
    }
    var jl = je(1504);
    const ll = ee => {
        const Qe = [];
        let je = ee;
        for (; je && je !== document.body;) {
          const ee = getComputedStyle(je).zIndex;
          "auto" !== ee && Qe.push(Number(ee) || 0), je = je.parentElement
        }
        return Qe.reverse()
      },
      Ml = (ee, Qe) => {
        const je = ((ee, Qe) => {
          const je = Math.max(ee.length, Qe.length);
          for (let ae = 0; ae < je; ae++) {
            var le, Me;
            const je = (null !== (le = ee[ae]) && void 0 !== le ? le : 0) - (null !== (Me = Qe[ae]) && void 0 !== Me ? Me : 0);
            if (0 !== je) return je
          }
          return 0
        })(ll(ee), ll(Qe));
        if (0 !== je) return je > 0;
        if (ee.contains(Qe)) return !1;
        if (Qe.contains(ee)) return !0;
        const le = ee.compareDocumentPosition(Qe);
        return !!(le & Node.DOCUMENT_POSITION_PRECEDING) || !(le & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      al = (ee, Qe) => {
        var je;
        return null !== (je = Ml(ee.root, Qe.root)) && void 0 !== je ? je : ee.order > Qe.order
      },
      Rl = (ee, Qe) => Qe.some((Qe => !Qe.contains(ee) && !ee.contains(Qe) && !0 === Ml(Qe, ee)));
    let nl = null,
      Yl = null,
      rl = -1;
    const ol = () => {
        var ee;
        const Qe = null === (ee = document.timeline) || void 0 === ee ? void 0 : ee.currentTime,
          je = "number" === typeof Qe ? Qe : null;
        if (null !== je && je === Yl && rl === (0, jl.c)()) return nl;
        let le = null;
        const Me = [],
          ae = [...document.querySelectorAll("[data-pad-covers]")].filter(Ze.m);
        for (const Re of (0, jl.g)()) {
          const ee = Re.getRoot(),
            Qe = !!ee && (0, Ze.m)(ee) && !Rl(ee, ae);
          if (Re.shown && !Qe && Me.push(Re), Re.shown = Qe, !ee || !Qe) continue;
          const je = {
            layer: Re,
            root: ee,
            order: Re.order
          };
          le && !al(je, le) || (le = je)
        }
        nl = le, Yl = je, rl = (0, jl.c)();
        for (const Re of Me)(0, jl.i)(Re);
        return nl
      },
      Kl = () => {
        const ee = ol();
        return !(null === ee || void 0 === ee || !ee.layer.close) && (ee.layer.close(), Yl = null, !0)
      },
      il = () => {
        var ee, Qe;
        return null !== (ee = null === (Qe = ol()) || void 0 === Qe ? void 0 : Qe.root) && void 0 !== ee ? ee : null
      },
      Al = ee => ee ? {
        ...ee,
        root: il()
      } : null;
    let wl = null,
      fl = null,
      Nl = (0, ie.g)().menuNavigation,
      Pl = null;
    const ml = new ve;
    let pl = null;
    re.i.subscribe(ie.e, (() => {
      const ee = (0, ie.g)().menuNavigation;
      ee !== Nl && (Nl = ee, wl = null, fl = null)
    }));
    const cl = () => {
        var ee;
        return null !== (ee = wl) && void 0 !== ee ? ee : (0, ie.g)().menuNavigation
      },
      vl = ee => {
        if (Fl()) {
          if (Pl = Al(ee), "hybrid" === cl()) return ml.lock(), void(fl = fl ? null : il());
          wl = "focus" === cl() ? "cursor" : "focus"
        }
      },
      Sl = () => {
        const ee = Pl;
        return Pl = null, ee
      };
    let hl = {
      root: null,
      firstSeenMs: -1 / 0,
      atMs: -1 / 0,
      has: !1
    };
    const Gl = function(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const je = hl.root === ee,
          le = je ? hl.firstSeenMs : Qe,
          Me = hl.has || Qe - le > 1e3;
        return (!je || !Me || Qe - hl.atMs > 250) && (hl = {
          root: ee,
          firstSeenMs: le,
          atMs: Qe,
          has: (0, Ze.g)(ee)
        }), hl.has
      },
      Fl = () => {
        const ee = il();
        return null !== ee && Gl(ee)
      },
      gl = () => {
        const ee = ol();
        return fl && (null === ee || void 0 === ee ? void 0 : ee.root) !== fl && (fl = null), (ee => {
          let {
            mode: Qe,
            hasLayer: je,
            hasCandidates: le,
            hybridCursorEngaged: Me
          } = ee;
          return je ? "cursor" !== Qe && le() ? "hybrid" === Qe && Me ? "cursor" : "focus" : "cursor" : null
        })({
          mode: cl(),
          hasLayer: null !== ee,
          hasCandidates: () => null !== ee && Gl(ee.root),
          hybridCursorEngaged: null !== fl
        })
      },
      tl = () => "hybrid" === cl() && Fl(),
      Bl = "pad-focused";
    var zl = je(6166),
      Ll = je(7081);
    const Tl = "[data-pad-destructive]",
      Ul = `${Tl}, [data-pad-back]`,
      ql = ee => ({
        rect: ee.getBoundingClientRect(),
        destructive: ee.matches(Tl),
        closes: null !== ee.closest("[data-pad-close-button]"),
        unavailable: ee.matches("[data-pad-unavailable]")
      }),
      Jl = ee => {
        let {
          destructive: Qe,
          closes: je,
          unavailable: le
        } = ee;
        return Qe ? je ? 2 : 3 : le ? 1 : 0
      },
      Wl = ee => {
        let Qe = -1;
        for (let je = 0; je < ee.length; je++) {
          if (Qe < 0) {
            Qe = je;
            continue
          }
          const le = ee[je],
            Me = ee[Qe];
          Jl(le) === Jl(Me) ? Fj(le.rect, Me.rect) < 0 && (Qe = je) : Jl(le) < Jl(Me) && (Qe = je)
        }
        return Qe
      },
      Cl = "[data-pad-tabs]",
      yl = "[data-pad-tab]",
      Il = (ee, Qe) => {
        const je = ee.querySelector(`${yl}[data-pad-selected='true']`);
        return je && Qe.includes(je) ? je : null
      },
      Hl = (ee, Qe) => {
        let je = Qe;
        for (let le = Qe.parentElement; le && !le.contains(ee); le = le.parentElement) je = le;
        return je
      };
    class sl {
      constructor() {
        this.contentReturn = null
      }
      redirect(ee, Qe, je, le) {
        var Me, ae;
        const Re = ee.closest(Cl),
          ne = Qe.closest(Cl);
        var Ye;
        if (ne && ne !== Re) return Re || (this.contentReturn = new WeakRef(ee)), null !== (Ye = Il(ne, je)) && void 0 !== Ye ? Ye : Qe;
        if (!Re || ne) return Qe;
        const re = Hl(ee, Qe),
          oe = null === (Me = this.contentReturn) || void 0 === Me ? void 0 : Me.deref();
        return oe && re.contains(oe) && je.includes(oe) ? oe : null !== (ae = this.pickRegionStart(re, te(Qe, "y", le), je)) && void 0 !== ae ? ae : Qe
      }
      findTabContent(ee, Qe, je) {
        const le = ee.closest(Cl);
        if (!le || !ee.matches(yl) || le.contains(Qe)) return null;
        const Me = Qe.closest(Cl);
        if (Me && Number(Me.dataset.padTabs) <= Number(le.dataset.padTabs)) return null;
        const ae = Hl(ee, Qe);
        return je.some((ee => ae.contains(ee) && !ee.closest(Ul))) || !Qe.closest(Ul) ? ae : null
      }
      pickContentStart(ee, Qe, je) {
        return this.contentReturn = null, this.pickRegionStart(ee, te(ee, "y", je), Qe)
      }
      pickReplacedContentStart(ee, Qe, je, le) {
        if (!Qe.contains(ee)) return null;
        const Me = Hl(Qe, ee),
          ae = je.filter((ee => Qe.contains(ee) && !Me.contains(ee) && !ee.closest(Ul)));
        return 0 === ae.length ? null : (this.contentReturn = null, this.pickRegionStart(Qe, te(ae[0], "y", le), ae))
      }
      backToStrip(ee, Qe, je) {
        if (ee.closest(Cl)) return null;
        const le = Wj(je);
        for (const Me of je.querySelectorAll(Cl)) {
          if (Number(Me.dataset.padTabs) <= 1 || Me === le) continue;
          const ae = Il(Me, Qe),
            Re = ae ? Hl(ee, Me).parentElement : null;
          if (ae && Re && Re !== je && je.contains(Re)) return this.contentReturn = new WeakRef(ee), ae
        }
        return null
      }
      pickRegionStart(ee, Qe, je) {
        const le = qe(Qe),
          Me = ee => {
            const Qe = je.filter((Qe => ee.contains(Qe) && !Qe.closest(Cl) && Je(Qe.getBoundingClientRect(), le))),
              Me = Wl(Qe.map(ql));
            return Me >= 0 ? Qe[Me] : null
          };
        for (const ae of (0, Ze.f)(ee)) {
          const ee = Me(ae);
          if (ee) return ee
        }
        for (const ae of ee.querySelectorAll(Cl)) {
          const ee = Il(ae, je);
          if (ee) return ee
        }
        return Me(ee)
      }
    }
    const bl = "[data-pad-default-focus], .Dropdown-option.is-selected",
      dl = ".Dropdown-root.is-open > .Dropdown-menu",
      kl = "[data-pad-no-step-in]",
      Ol = "[data-pad-tabs]",
      Xl = "[data-pad-press-area]",
      xl = ee => {
        let Qe = ee;
        for (let je = 0; Qe && je <= 4; je++, Qe = Qe.parentElement) {
          const je = Qe.querySelector(".CircleInfo");
          if (je) return Qe === ee || Qe.querySelectorAll(Ze.c).length <= 1 ? je : null;
          if (Qe !== ee && Qe.querySelectorAll(Ze.c).length > 1) return null
        }
        return null
      },
      El = (ee, Qe, je) => {
        (0, ke.m)(ee, Qe, je);
        const le = null !== ee && void 0 !== ee && ee.isConnected ? xl(ee) : null,
          Me = xl(Qe);
        le !== Me && (0, ke.m)(le, Me, Me ? (0, ke.z)(Me) : je, {
          leaveBelow: ee,
          enterBelow: Qe
        })
      },
      Vl = ee => ee.getBoundingClientRect(),
      ul = (ee, Qe, je) => {
        const le = new Set(je);
        for (let Me = ee; Me; Me = Me === Qe ? null : Me.parentElement)
          if (le.has(Me)) return Me;
        return null
      },
      Zl = (ee, Qe) => !ee.root || ee.root === Qe || Qe.matches(dl) && ee.root.contains(Qe);
    const Dl = new class {
      constructor() {
        this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new Ql, this.tabStripNav = new sl, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepeatKey = null, this.confirmRepeated = !1, this.confirmRepeat = (0, fe.c)(we.s), this.dpadRepeats = new Map(we.A.map((ee => [ee, (0, fe.c)(we.D)]))), this.stickRepeat = new we.c((0, fe.c)(we.jb)), this.lastRefocusCheckMs = -1 / 0, this.enteredLayerAtMs = 0, this.lastFocusedCentre = null, this.lastActivatedKey = null, this.lastActivated = null, this.lastActivatedAtMs = -1 / 0, this.pendingFocus = null, this.tabOpenWait = null, this.retryMove = null, this.scrollRemainder = {
          x: 0,
          y: 0
        }, this.wasActive = !1, this.layerKind = null, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.listeners = new Set, this.dropdownLayers = new WeakMap, this.dropdownLayerCounter = 0
      }
      install() {
        const ee = Ke.e.register({
            name: "focus",
            isActive: () => (0, Ae.j)() && "focus" === gl(),
            onFrame: ee => {
              this.onFrame(ee)
            },
            onDeactivate: () => {
              this.deactivate()
            },
            wakePressActs: ee => (0, Ke.i)(ee) || ee === (0, oe.g)("menuConfirm") && (0, ke.I)((0, Ae.b)())
          }),
          Qe = (0, jl.l)((ee => {
            const Qe = (0, jl.r)(ee);
            null === ee.memoryKey && this.memory.forget(Qe), Qe === this.layerKey && (this.layerKey = null)
          }));
        let je = -1 / 0;
        const le = Re.h.onFrame((ee => {
            (0, Ae.j)() || ee.timestampMs - je < 100 || (je = ee.timestampMs, ol())
          })),
          Me = ee => {
            ee.isTrusted && ee.target instanceof Element && Re.h.getActivePad() && this.noteChosenStop(ee.target)
          };
        return document.addEventListener("click", Me, !0), () => {
          ee(), Qe(), le(), document.removeEventListener("click", Me, !0), this.deactivate()
        }
      }
      noteChosenStop(ee) {
        var Qe, je;
        const le = ol();
        if (!le || !le.root.contains(ee)) return;
        const Me = null !== (Qe = null === (je = ee.closest(".Dropdown-root")) || void 0 === je ? void 0 : je.querySelector(".Dropdown-control")) && void 0 !== Qe ? Qe : ee,
          ae = ul(Me, le.root, this.getEnabledCandidates(le.root));
        if (!ae) return;
        const Re = (0, jl.r)(le.layer);
        Re === this.layerKey && le.root === this.layerRoot || this.beginLayer(le, Re), this.wasActive ? this.setFocus(ae, {
          scroll: !1,
          byUser: !0
        }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = ae, this.lastFocusedCentre = (0, ke.z)(ae), this.rememberFocus(ae), this.notify())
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
          this.stickRepeat.reset(), null !== (ee = this.focused) && void 0 !== ee && ee.isConnected && El(this.focused, null, (0, ke.z)(this.focused)), this.notify()
        }
      }
      setFocus(ee) {
        var Qe;
        let {
          scroll: je = !0,
          byUser: le = !1
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (le && (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1), ee === this.focused) return;
        const Me = null !== (Qe = this.focused) && void 0 !== Qe && Qe.isConnected ? this.focused : null;
        if (this.focused = ee, ee) {
          je && (ee.classList.add(Bl), ee.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: "instant"
          })), le && ((ee, Qe) => {
            const je = Qe.closest("[data-pad-friends-column]");
            je && ee && !je.contains(ee) && (bj = new WeakRef(ee))
          })(Me, ee);
          const Qe = (0, ke.z)(ee);
          this.lastFocusedCentre = Qe, this.movedInLayer && this.rememberFocus(ee), El(Me, ee, Qe), "false" === ee.getAttribute("aria-pressed") && ee.closest("[data-pad-select-on-focus]") && (0, ke.b)(ee)
        } else Me && El(Me, null, (0, ke.z)(Me));
        this.notify()
      }
      rememberFocus(ee) {
        const Qe = this.layerRoot;
        this.layerKey && Qe && this.memory.remember(this.layerKey, ee, Qe, (() => this.getEnabledCandidates(Qe)))
      }
      noteCursorActivation(ee) {
        const Qe = ol();
        if (!Qe || !Qe.root.contains(ee)) return;
        const je = this.getEnabledCandidates(Qe.root),
          le = new Set(je);
        let Me = ee;
        for (; Me && !le.has(Me);) Me = Me === Qe.root ? null : Me.parentElement;
        if (!(Me instanceof HTMLElement)) return;
        const ae = (0, jl.r)(Qe.layer);
        this.memory.enter(ae), this.memory.remember(ae, Me, Qe.root, (() => je))
      }
      notePageEnteredByCursor(ee) {
        return this.memory.enter(ee)
      }
      recallStop(ee, Qe) {
        return this.findRemembered(ee, Qe)
      }
      focusWhenFound(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500,
          je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.pendingFocus = {
          find: ee,
          untilMs: performance.now() + Qe,
          holdWhile: je
        }
      }
      getEnabledCandidates(ee) {
        return (0, Ze.d)(ee).filter((ee => !(0, Ze.s)(ee)))
      }
      onFrame(ee) {
        var Qe;
        const je = ol();
        if (!je) return;
        const le = null !== (Qe = this.findOpenDropdown(je)) && void 0 !== Qe ? Qe : je,
          Me = performance.now(),
          ae = (0, jl.r)(le.layer);
        if (ae !== this.layerKey || le.root !== this.layerRoot) {
          const Qe = this.focused;
          if (null !== this.layerKey && le.root === this.layerRoot && Qe && (0, Ze.q)(Qe, le.root)) this.continueLayer(ae, Qe), this.wasActive || this.resume(le.root, Me);
          else {
            const Qe = !this.wasActive && !ee.wokeDevice,
              Re = "death" === this.layerKind || Qe,
              ne = this.enterLayer(le, ae);
            "popup" !== le.layer.kind || le !== je || ne ? "menu" === le.layer.kind && Re && "inGame" === Ye.d.get("gameState") && !(0, Rj.c)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = Me + zl.b) : (this.pressGuardExtends = Qe, this.pressGuardUntilMs = Me + (Qe ? zl.b : Re ? 500 : 250))
          }
        } else this.wasActive || this.resume(le.root, Me);
        if (this.layerKind = le.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), ee.wokeDevice && this.focusPointedStop(le.root), this.validateFocus(le, Me), Me < this.pressGuardUntilMs && this.pressGuardExtends && (ee.wasPressed((0, oe.g)("menuConfirm")) || ee.wasPressed((0, oe.g)("menuBack"))) && (this.pressGuardUntilMs = Me + zl.b), Me >= this.pressGuardUntilMs && this.handleButtons(ee, le)) return;
        const Re = "hybrid" === cl();
        if (Re && (ee => {
            const Qe = il();
            return Qe !== pl && (pl = Qe, ml.lock()), ml.update(ee, (0, ie.g)().moveDeadzone)
          })(ee.leftStick)) return ne = this.getHandoff(), Pl = Al(ne), fl = il(), void Ke.e.handOffHeldInput();
        var ne;
        this.handleDirections(ee, le, Me, !Re), this.handleScroll(ee, le)
      }
      findOpenDropdown(ee) {
        const Qe = ee.root.querySelector(dl);
        if (!Qe || !(0, Ze.m)(Qe)) return null;
        let je = this.dropdownLayers.get(Qe);
        return je || (this.dropdownLayerCounter++, je = {
          id: `dropdown-${this.dropdownLayerCounter}`,
          kind: ee.layer.kind,
          getRoot: () => Qe,
          close: () => {
            (0, ke.h)(Qe)
          },
          memoryKey: null
        }, this.dropdownLayers.set(Qe, je)), {
          layer: je,
          root: Qe,
          order: ee.order
        }
      }
      focusPointedStop(ee) {
        const Qe = (0, Ae.b)(),
          je = Qe ? document.elementFromPoint(Qe.x, Qe.y) : null;
        if (!je || !ee.contains(je)) return;
        const le = ul(je, ee, this.getEnabledCandidates(ee));
        le && this.setFocus(le, {
          scroll: !1,
          byUser: !0
        })
      }
      enterLayer(ee, Qe) {
        const je = this.beginLayer(ee, Qe),
          le = Sl();
        return le && Zl(le, ee.root) ? (this.takeOver(ee.root, le, this.enteredLayerAtMs), je) : (this.restoreLayerFocus(ee.root, je), je)
      }
      beginLayer(ee, Qe) {
        return this.layerKey = Qe, this.layerRoot = ee.root, this.lastActivatedKey = null, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoreOnFocusLoss = !1, this.retryMove = null, this.pendingFocus = null, this.confirmPressedOn = null, this.lastRefocusCheckMs = -1 / 0, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.enteredLayerAtMs = performance.now(), this.lastFocusedCentre = null, this.memory.enter(Qe)
      }
      restoreLayerFocus(ee, Qe) {
        const je = Qe && this.layerKey ? this.findRemembered(ee, this.layerKey) : null;
        this.restoredFromMemory = null !== je, this.setFocus(null !== je && void 0 !== je ? je : this.pickInitial(ee, {
          waitForContent: !0
        }))
      }
      continueLayer(ee, Qe) {
        this.layerKey = ee;
        const je = this.memory.enter(ee);
        this.restoreOnFocusLoss = je, this.movedInLayer && !je && this.rememberFocus(Qe)
      }
      resume(ee, Qe) {
        var je;
        const le = Sl();
        le && Zl(le, ee) ? this.takeOver(ee, le, Qe) : null !== (je = this.focused) && void 0 !== je && je.isConnected && El(null, this.focused, (0, ke.z)(this.focused))
      }
      pickPreferred(ee) {
        var Qe;
        return null !== (Qe = this.layerKey ? this.findRemembered(ee, this.layerKey) : null) && void 0 !== Qe ? Qe : this.pickInitial(ee, {
          waitForContent: !0
        })
      }
      findRemembered(ee, Qe) {
        return this.memory.has(Qe) ? this.memory.recall(Qe, this.getEnabledCandidates(ee)) : null
      }
      getHandoff() {
        var ee, Qe, je;
        const le = null !== (ee = this.focused) && void 0 !== ee && ee.isConnected ? this.focused : null,
          Me = null !== (Qe = this.layerRoot) && void 0 !== Qe && Qe.isConnected ? this.layerRoot : null;
        return {
          point: le ? (0, ke.z)(le) : null !== (je = this.lastFocusedCentre) && void 0 !== je ? je : this.getLayerStartPoint(Me),
          element: le,
          direction: null
        }
      }
      getLayerStartPoint(ee) {
        if (!ee) return {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2
        };
        const Qe = this.pickInitial(ee, {
          includeDisabled: !0
        });
        return (0, ke.z)(null !== Qe && void 0 !== Qe ? Qe : ee)
      }
      takeOver(ee, Qe, je) {
        const {
          element: le,
          direction: Me,
          point: ae
        } = Qe, Re = le instanceof HTMLElement && (0, Ze.q)(le, ee) ? le : null;
        if (!Me) {
          const Qe = this.focused;
          return Re ? this.setFocus(Re, {
            scroll: !1,
            byUser: !0
          }) : this.focusNearest(ee, ae), void(this.focused && this.focused === Qe && this.focused.isConnected && El(null, this.focused, (0, ke.z)(this.focused)))
        }
        if (this.dpadRepeats.get(Me).update(!0, je), Re) return this.setFocus(Re, {
          scroll: !1,
          byUser: !0
        }), void this.move(ee, Me, je, !0);
        const ne = this.getEnabledCandidates(ee),
          Ye = ne.map(Vl),
          re = pj(new DOMRect(ae.x, ae.y, 0, 0), Ye, Me),
          oe = re >= 0 ? re : Gj(ae, Ye);
        this.setFocus(oe >= 0 ? ne[oe] : this.pickInitial(ee), {
          byUser: !0
        })
      }
      focusNearest(ee, Qe) {
        const je = this.getEnabledCandidates(ee),
          le = Gj(Qe, je.map(Vl));
        this.setFocus(le >= 0 ? je[le] : this.pickInitial(ee), {
          byUser: !0
        })
      }
      pickDefault(ee) {
        let {
          includeDisabled: Qe = !1,
          exclude: je = null
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const le = [...ee.querySelectorAll(bl)].filter((le => (null === je || void 0 === je || !je.has(le)) && (Qe ? (0, Ze.v)(le, ee) : (0, Ze.q)(le, ee)))),
          Me = Wl(le.map(ql));
        return Me >= 0 ? le[Me] : null
      }
      pickNewAreaStart(ee, Qe) {
        const je = [...ee.querySelectorAll(Xl)].filter(Ze.m);
        for (const le of [...(0, Ze.f)(ee), ...je]) {
          if (Qe.has(le)) continue;
          const ee = this.getEnabledCandidates(le),
            je = Wl(ee.map(ql));
          if (je >= 0) return ee[je]
        }
        return null
      }
      pickInitial(ee) {
        let {
          includeDisabled: Qe = !1,
          waitForContent: je = !1,
          enteredAtMs: le = this.enteredLayerAtMs
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Me = this.pickDefault(ee, {
          includeDisabled: Qe
        });
        if (Me) return Me;
        const ae = ee => Qe ? (0, Ze.d)(ee) : this.getEnabledCandidates(ee);
        let Re = [];
        for (const ie of (0, Ze.f)(ee))
          if (Re = ae(ie), Re.length > 0) break;
        if (0 === Re.length) {
          if (je && performance.now() - le < 1e4 && (0, Ze.j)(ee)) return null;
          Re = ae(ee)
        }
        const ne = Re.map(Vl),
          Ye = qe(null),
          re = Re.filter(((ee, Qe) => Je(ne[Qe], Ye))),
          oe = re.length > 0 ? re : Re,
          Ke = Wl(oe.map(ql));
        return Ke >= 0 ? oe[Ke] : null
      }
      validateFocus(ee, Qe) {
        if (this.pendingFocus) {
          var je, le;
          const Me = this.pendingFocus.find();
          if (Me && (0, Ze.q)(Me, ee.root)) return this.pendingFocus = null, void this.setFocus(Me, {
            byUser: !0
          });
          Qe > this.pendingFocus.untilMs && (null === (je = (le = this.pendingFocus).holdWhile) || void 0 === je || !je.call(le)) && (this.pendingFocus = null)
        }
        const Me = this.focused,
          ae = !!Me && (0, Ze.q)(Me, ee.root);
        if (!(!ae && Me && Me === this.lastActivated && Qe - this.lastActivatedAtMs < 5e3 && ee.root.contains(Me) && (0, Ze.m)(Me) && (0, Ze.s)(Me))) {
          if (!ae && this.restoreOnFocusLoss && this.layerKey) return this.restoreOnFocusLoss = !1, this.movedInLayer = !1, this.scrolledInLayer = !1, this.enteredLayerAtMs = Qe, void this.restoreLayerFocus(ee.root, !0);
          if ((!ae || !this.movedInLayer && !this.scrolledInLayer) && !(Qe - this.lastRefocusCheckMs < (ae ? 200 : 50)))
            if (this.lastRefocusCheckMs = Qe, ae) {
              const je = Qe - this.enteredLayerAtMs < 15e3 ? this.pickPreferred(ee.root) : null,
                le = null !== je && void 0 !== je ? je : this.restoredFromMemory ? null : this.pickDefault(ee.root);
              le && le !== Me && this.setFocus(le)
            } else {
              if (this.lastFocusedCentre && this.movedInLayer) {
                const Qe = this.pendingFocus;
                return this.focusNearest(ee.root, this.lastFocusedCentre), void(this.pendingFocus = Qe)
              }
              this.setFocus(this.pickPreferred(ee.root))
            }
        }
      }
      handleButtons(ee, Qe) {
        if (ee.wasPressed((0, oe.g)("menuToggleCursor"))) return vl(this.getHandoff()), !0;
        if (ee.wasPressed((0, oe.g)("menuBack"))) {
          const ee = (0, ke.h)(Qe.root);
          return ee ? this.setFocus(ee, {
            byUser: !0
          }) : dj(this, Qe.root) || ((0, ke.f)(Qe.root) ? this.returnToOpener(Qe.root) : this.backToStrip(Qe.root) || Kl()), !0
        }
        const je = (0, oe.g)("menuConfirm");
        var le, Me;
        ee.wasPressed(je) && (this.confirmPressedOn = this.focused, this.confirmRepeatKey = null !== (le = null === (Me = this.focused) || void 0 === Me ? void 0 : Me.getAttribute("data-pad-repeat")) && void 0 !== le ? le : null, this.confirmRepeated = ee.wokeDevice, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now()));
        if (ee.wasReleased(je)) {
          const ee = this.confirmPressedOn;
          if (this.confirmPressedOn = null, ee && !this.confirmRepeated && ee === this.focused && ee.isConnected && !(0, Ze.s)(ee)) {
            const je = ee.matches("[data-pad-tab]") ? ee.closest(Ol) : null;
            je ? this.enterTab(ee, je, Qe.root, performance.now()) : this.activate(ee)
          }
          return !0
        }
        return this.repeatConfirm(ee, je), Dj(this, ee, Qe)
      }
      repeatConfirm(ee, Qe) {
        const je = this.confirmPressedOn;
        je && null !== this.confirmRepeatKey && ee.isHeld(Qe) && (je === this.focused && je.isConnected && !(0, Ze.s)(je) && je.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? je.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.confirmRepeated = !0, this.activate(je)) : this.confirmRepeatKey = null)
      }
      backToStrip(ee) {
        const Qe = this.focused;
        if (!(0, ie.g)().menuBackToCategories) return !1;
        const je = null !== Qe && void 0 !== Qe && Qe.isConnected ? this.tabStripNav.backToStrip(Qe, this.getEnabledCandidates(ee), ee) : null;
        return je && this.setFocus(je, {
          byUser: !0
        }), null !== je
      }
      returnToOpener(ee) {
        const Qe = this.lastActivatedKey;
        Qe && (this.lastActivatedKey = null, this.focusWhenFound((() => {
          var je;
          return null !== (je = this.getEnabledCandidates(ee).find((ee => (0, ke.D)(ee) === Qe))) && void 0 !== je ? je : null
        })))
      }
      activate(ee) {
        var Qe;
        if ((0, Ll.b)(ee) || (0, ke.E)(ee)) return;
        this.lastActivatedKey = null !== (Qe = (0, ke.D)(ee)) && void 0 !== Qe ? Qe : this.lastActivatedKey, this.lastActivated = ee, this.lastActivatedAtMs = performance.now(), this.rememberFocus(ee);
        const je = this.layerRoot;
        if (je) {
          const Qe = new Set(je.querySelectorAll(bl)),
            le = new Set(je.querySelectorAll(`[data-pad-initial-area], ${Xl}`)),
            Me = this.lastActivatedAtMs;
          this.focusWhenFound((() => {
            var Me;
            return (0, Ze.q)(ee, je) ? null : null !== (Me = this.pickDefault(je, {
              exclude: Qe
            })) && void 0 !== Me ? Me : this.pickNewAreaStart(je, le)
          }), 5e3, (() => ee.isConnected && (0, Ze.s)(ee) && performance.now() - Me < 6e4))
        }(0, ke.b)(ee), (0, ke.g)(ee)
      }
      handleDirections(ee, Qe, je, le) {
        const Me = Lj(Qe.layer.kind) ? (0, oe.g)("chat") : null;
        for (const ne of we.A) {
          this.dpadRepeats.get(ne).update(ee.isHeld(ne), je) && (ne !== Me || ee.wasPressed(ne)) && this.move(Qe.root, ne, je, !0)
        }
        const ae = le ? (0, we.k)(ee.leftStick, (0, ie.g)().moveDeadzone) : {
            x: 0,
            y: 0
          },
          Re = this.stickRepeat.update((0, we.kb)(ae), je);
        if (Re && this.move(Qe.root, Re, je, !0), this.retryMove && je >= this.retryMove.atMs) {
          const {
            direction: ee
          } = this.retryMove;
          this.retryMove = null, this.move(Qe.root, ee, je, !1)
        }
      }
      move(ee, Qe, je, le) {
        var Me;
        let ae = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.pendingFocus && this.pendingFocus === (null === (Me = this.tabOpenWait) || void 0 === Me ? void 0 : Me.wait) && Qe === this.tabOpenWait.direction) return;
        this.pendingFocus = null;
        const Re = this.focused;
        if (!Re || !Re.isConnected) {
          const Qe = this.pickInitial(ee);
          return void(Qe && this.setFocus(Qe, {
            byUser: !0
          }))
        }
        const ne = "Left" === Qe || "Right" === Qe,
          Ye = ne ? (0, Ll.b)(Re) : null;
        if (Ye) return void Ye.adjust("Left" === Qe ? -1 : 1);
        const re = ee => null !== ee.closest("[data-pad-friends-column]"),
          oe = re(Re),
          Ke = Vl(Re),
          ie = ne || Re.closest(Ol) ? null : (ee => {
            const Qe = new Map;
            return je => {
              const le = je.closest(Ol);
              if (!le) return !1;
              let Me = Qe.get(le);
              if (void 0 === Me) {
                const je = Vl(le);
                Me = mj(ee, je) && (je.right <= ee.left || je.left >= ee.right), Qe.set(le, Me)
              }
              return Me
            }
          })(Ke),
          Ae = null !== Re.closest(kl),
          we = this.getEnabledCandidates(ee).filter((ee => ee !== Re && (ne || re(ee) === oe) && !(null !== ie && void 0 !== ie && ie(ee)) && (Ae || !ee.closest(kl)))),
          fe = we.map(Vl),
          Ne = te(Re, "y", ee),
          Pe = qe(Ne);
        if (!ae && !Je(Ke, Pe)) {
          const ee = we.filter(((ee, Qe) => Je(fe[Qe], Pe)));
          if (ee.length > 0) {
            const Qe = {
              x: Pe.left + Pe.width / 2,
              y: Pe.top + Pe.height / 2
            };
            return void this.setFocus(ee[Gj(Qe, ee.map(Vl))], {
              byUser: !0
            })
          }
        }
        const me = ne ? ((ee, Qe, je) => {
            const le = Vl(ee),
              Me = ee.closest(Ol),
              ae = Me ? Vl(Me) : null;
            return Qe.map(((Qe, Re) => {
              const ne = je[Re];
              if (ne.bottom > le.top && ne.top < le.bottom) return !0;
              const Ye = Qe.closest(Ol);
              if (Me && ae) return Ye !== Me && (null !== Ye || ne.bottom <= ae.top || ne.top >= ae.bottom);
              if (Ye) return !mj(le, Vl(Ye));
              let re = ee;
              for (let je = ee.parentElement; je && !je.contains(Qe); je = je.parentElement) re = je;
              const oe = Vl(re);
              return ne.right > oe.left && ne.left < oe.right
            }))
          })(Re, we, fe) : void 0,
          pe = ne && !Re.closest(Ol) ? (ee => ee.map((ee => !ee.closest(Ul))))(we) : void 0,
          ce = ((ee, Qe) => {
            const je = [];
            for (let Me = ee; Me; Me = Me.parentElement) je.push(Me);
            const le = new Map;
            return je.forEach(((ee, Qe) => {
              le.set(ee, je.length - 1 - Qe)
            })), Qe.map((ee => {
              for (let Qe = ee; Qe; Qe = Qe.parentElement) {
                const ee = le.get(Qe);
                if (void 0 !== ee) return ee
              }
              return -1
            }))
          })(Re, we),
          ve = ne ? "x" : "y",
          Se = te(Re, ve, ee);
        let he = pj(Ke, fe, Qe, ce, me, pe);
        if (he >= 0 && Se && !Se.contains(we[he])) {
          const ee = we.flatMap(((ee, Qe) => Se.contains(ee) ? [Qe] : [])),
            je = Qe => Qe && ee.map((ee => Qe[ee])),
            le = pj(Ke, ee.map((ee => fe[ee])), Qe, ee.map((ee => ce[ee])), je(me), je(pe));
          he = le >= 0 ? ee[le] : he
        }
        if (he >= 0) return void this.moveTo(Re, we[he], we, ee, Qe, ae);
        if (!le) return;
        const Ge = "Right" === Qe || "Down" === Qe ? 1 : -1;
        if (Se && Te(Se, ve, Ge)) {
          const ee = "y" === ve ? Se.clientHeight : Se.clientWidth;
          Ue(Se, ve, Ge * ee * .5), this.retryMove = {
            direction: Qe,
            atMs: je + 80
          }
        }
      }
      moveTo(ee, Qe, je, le, Me, ae) {
        const Re = this.tabStripNav.findTabContent(ee, Qe, je);
        Re && "true" !== ee.dataset.padSelected ? this.openTab(ee, Re, le, Me) : ae && !Re || this.setFocus(this.tabStripNav.redirect(ee, Qe, je, le), {
          byUser: !0
        })
      }
      openTab(ee, Qe, je, le) {
        const Me = Qe.parentElement;
        (0, ke.b)(ee), this.focusWhenFound((() => "true" !== ee.dataset.padSelected ? null : Qe.isConnected ? this.tabStripNav.pickContentStart(Qe, this.getEnabledCandidates(je), je) : Me ? this.tabStripNav.pickReplacedContentStart(ee, Me, this.getEnabledCandidates(je), je) : null), 3e3), this.tabOpenWait = {
          wait: this.pendingFocus,
          direction: le
        }
      }
      enterTab(ee, Qe, je, le) {
        this.move(je, (ee => {
          const Qe = [...ee.querySelectorAll(yl)].filter((Qe => Qe.closest(Cl) === ee));
          if (Qe.length >= 2) {
            const ee = Qe[0].getBoundingClientRect(),
              je = Qe[1].getBoundingClientRect();
            return Math.abs(je.top - ee.top) > Math.abs(je.left - ee.left) ? "Right" : "Down"
          }
          const je = ee.getBoundingClientRect();
          return je.height > je.width ? "Right" : "Down"
        })(Qe), le, !1, !0), this.focused !== ee || this.pendingFocus || this.activate(ee)
      }
      handleScroll(ee, Qe) {
        const je = (0, we.k)(ee.rightStick, .2);
        if (0 === je.x && 0 === je.y) return void(this.scrollRemainder = {
          x: 0,
          y: 0
        });
        const le = ee.dtMs / 1e3;
        for (const ae of ["x", "y"]) {
          var Me;
          const ee = je[ae];
          if (0 === ee) continue;
          const Re = null !== (Me = te(this.focused, ae, Qe.root)) && void 0 !== Me ? Me : ze(Qe.root, ae);
          if (!Re) continue;
          const ne = Math.sign(ee) * ee * ee * 1500 * le + this.scrollRemainder[ae],
            Ye = Math.trunc(ne);
          this.scrollRemainder[ae] = ne - Ye, 0 !== Ye && (Ue(Re, ae, Ye), this.scrolledInLayer = !0)
        }
      }
    };
    var eM = je(10517);
    var QM = je(11042),
      jM = je(11044);
    const lM = {
        duration: 80,
        strongMagnitude: .2,
        weakMagnitude: .2,
        needsPadInUse: !1
      },
      MM = {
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
          ...lM,
          minIntervalMs: 1e3
        },
        preview: {
          ...lM,
          minIntervalMs: 0
        }
      };
    const aM = new class {
        constructor(ee) {
          this.deps = ee, this.lastPlayedMs = {}, this.loggedFailure = !1, this.logFailure = ee => {
            this.loggedFailure || (this.loggedFailure = !0, console.warn("Controller vibration failed; further failures are not logged.", ee))
          }
        }
        play(ee, Qe) {
          const je = MM[ee];
          if (!this.deps.isVibrationOn() || je.needsPadInUse && !this.deps.isPadInUse()) return !1;
          const le = this.lastPlayedMs[ee];
          if (void 0 !== le && Qe - le < je.minIntervalMs) return !1;
          const Me = this.deps.getActuator();
          if (!Me) return !1;
          this.lastPlayedMs[ee] = Qe;
          const {
            duration: ae,
            strongMagnitude: Re,
            weakMagnitude: ne
          } = je;
          try {
            Me.playEffect("dual-rumble", {
              duration: ae,
              strongMagnitude: Re,
              weakMagnitude: ne
            }).catch(this.logFailure)
          } catch (Ye) {
            this.logFailure(Ye)
          }
          return !0
        }
      }({
        getActuator: () => (ee => {
          const Qe = null === ee || void 0 === ee ? void 0 : ee.vibrationActuator;
          return "function" === typeof(null === Qe || void 0 === Qe ? void 0 : Qe.playEffect) ? Qe : null
        })(Re.h.getActiveGamepad()),
        isVibrationOn: () => (0, ie.g)().vibration,
        isPadInUse: Ae.j
      }),
      RM = ee => {
        aM.play(ee, performance.now())
      };
    var nM = je(10519),
      YM = je(5121),
      rM = je(782),
      oM = je(42),
      KM = je(1039);
    class iM {
      constructor(ee) {
        this.deps = ee
      }
      check() {
        let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const Qe = this.deps.isPadActive() ? this.deps.getPadFamily() : null;
        if (!Qe) return "skipped";
        const je = ee ? this.deps.getVisitId() : this.deps.peekVisitId();
        return null === je || this.deps.readReportedVisitId() === je ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(je), this.deps.cK(Qe, this.deps.getInputType()), "reported") : "notReady"
      }
    }
    const AM = "controllerUsageReportedVisit";
    var wM = je(1638),
      fM = je(2119),
      NM = je(1019),
      PM = je(1765),
      mM = je(1474);
    const pM = ee => ({
        translationKey: `controller:${ee}`
      }),
      cM = {
        A: "A",
        B: "B",
        X: "X",
        Y: "Y",
        LB: "LB",
        RB: "RB",
        LT: "LT",
        RT: "RT",
        View: pM("padButtonView"),
        Menu: pM("padButtonMenu"),
        LS: "L3",
        RS: "R3",
        Up: pM("padButtonDpadUp"),
        Down: pM("padButtonDpadDown"),
        Left: pM("padButtonDpadLeft"),
        Right: pM("padButtonDpadRight"),
        Home: pM("padButtonHome"),
        LeftStick: pM("padButtonLeftStick"),
        RightStick: pM("padButtonRightStick")
      },
      vM = {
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
          View: pM("padButtonCreate"),
          Menu: pM("padButtonOptions")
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
      SM = (ee, Qe) => {
        var je;
        const le = null !== (je = vM[ee][Qe]) && void 0 !== je ? je : cM[Qe];
        return "string" === typeof le ? le : (0, Me.z)(mM.h.get().getCurrentLanguageCode(), le.translationKey)
      },
      hM = ee => {
        let {
          glyph: Qe,
          family: je,
          className: le
        } = ee;
        const Me = (0, Ae.y)(),
          ae = null !== je && void 0 !== je ? je : Me,
          Re = (0, nM.c)(ae, Qe);
        return (0, Ie.jsx)("span", {
          className: ye()("ControllerGlyph", le),
          role: "img",
          "aria-label": SM(ae, Qe),
          style: {
            "--pad-glyph-mask": `url(${Re})`,
            "--pad-glyph-aspect": (0, nM.b)(ae, Qe)
          }
        })
      };
    var GM = je(2320);
    const FM = ee => {
      let {
        action: Qe
      } = ee;
      const {
        t: je
      } = (0, Me.F)();
      switch (Qe.kind) {
        case "reload":
          return (0, Ie.jsx)("span", {
            children: je("controller:gameplayReload")
          });
        case "specialAction":
          return null;
        case "customButton":
          return (0, Ie.jsx)(GM.e, {
            text: Qe.description ? [{
              icon: Qe.icon
            }, ` ${Qe.description}`] : [{
              icon: Qe.icon
            }]
          });
        case "touchButton":
          return (0, Ie.jsx)(GM.e, {
            text: Qe.label
          })
      }
    };
    var gM = je(11053);
    const tM = ee => {
      let {
        hold: Qe
      } = ee;
      return (0, Ie.jsx)("div", {
        className: "DropStackFillTrack",
        style: {
          "--pad-drop-stack-hold": `${Qe.holdMs}ms`
        },
        children: (0, Ie.jsx)("div", {
          className: "DropStackFillBar"
        })
      }, Qe.id)
    };
    var BM = je(11078),
      zM = je(11084),
      LM = je(11093),
      TM = je(11072);
    const UM = () => {
        const {
          gameState: ee
        } = (0, Ye.n)(["gameState"]), Qe = (0, Ae.u)(), [le, Me] = (0, We.useState)(!1), [ae, Re] = (0, We.useState)(!1);
        return (0, We.useEffect)((() => {
          "inGame" === ee && Me(!0)
        }), [ee]), (0, We.useEffect)((() => {
          if (!le) return;
          let ee = null,
            Qe = !1;
          return (NM.t ? Promise.all([je.e(94), je.e(120), je.e(342), je.e(343), je.e(292), je.e(276), je.e(119), je.e(145)]).then((() => je(44978))).then((ee => ee.startWasmPadGameplay)) : Promise.all([je.e(94), je.e(127), je.e(299), je.e(298), je.e(98), je.e(95), je.e(99), je.e(96), je.e(97), je.e(224), je.e(295), je.e(315), je.e(101), je.e(120), je.e(286), je.e(125), je.e(301), je.e(228), je.e(148), je.e(146), je.e(100), je.e(116), je.e(194), je.e(195), je.e(292), je.e(227)]).then((() => je(45112))).then((ee => ee.startPadGameplay))).then((je => {
            Qe || (ee = je())
          })).catch((ee => {
            console.error("Pad gameplay failed to load", ee), Qe || Re(!0)
          })), () => {
            var je;
            Qe = !0, null === (je = ee) || void 0 === je || je()
          }
        }), [le]), (0, We.useEffect)((() => {
          ae && Qe && (Re(!1), wM.NotificationProvider.showPromptPopup({
            title: "controller:gameplayLoadFailedTitle",
            subtitle: "controller:gameplayLoadFailedSubtitle",
            confirmText: "settingsMenu:reloadPagePopupConfirm",
            confirmTooltip: "",
            cancelText: "general:cancel",
            cancelTooltip: ""
          }).getResult().then((ee => {
            !0 === ee && (0, fM.reloadBloxd)()
          })))
        }), [ae, Qe]), (0, Ie.jsxs)(Ie.Fragment, {
          children: [(0, Ie.jsx)(qM, {}), (0, Ie.jsx)(JM, {}), (0, Ie.jsx)(WM, {})]
        })
      },
      qM = () => {
        const {
          t: ee
        } = (0, Me.F)(), Qe = (0, Ae.u)(), {
          gameState: je,
          isUiHidden: le
        } = (0, Ye.n)(["gameState", "isUiHidden"]), {
          hideButtonHints: ae
        } = (0, ie.q)(), Re = (0, gM.g)(), ne = (0, gM.h)(), [re, Ke] = (0, We.useState)(LM.e);
        return (0, PM.e)(TM.m, Ke), !Qe || ae || le || "inGame" !== je || !Re && !re ? null : (0, Ie.jsxs)("div", {
          className: "PadActionHint SmallTextBold",
          children: [Re && (0, Ie.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, Ie.jsx)(hM, {
              glyph: (0, oe.g)("actionButton")
            }), (0, Ie.jsx)(FM, {
              action: Re
            }), ne && (0, Ie.jsx)("span", {
              className: "PadActionHintMore",
              children: ee("controller:gameplayActionWheelHint")
            })]
          }), re && (0, Ie.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, Ie.jsx)(hM, {
              glyph: (0, oe.g)("pickBlock")
            }), (0, Ie.jsx)("span", {
              children: ee("controller:gameplayPickBlock")
            })]
          })]
        })
      },
      JM = () => {
        const {
          t: ee
        } = (0, Me.F)(), Qe = (0, Ae.u)(), {
          gameState: je,
          isUiHidden: le
        } = (0, Ye.n)(["gameState", "isUiHidden"]), [ae, Re] = (0, We.useState)(BM.e);
        return (0, PM.e)(TM.l, Re), Qe && !le && "inGame" === je && ae ? (0, Ie.jsxs)("div", {
          className: "PadDropStackFill SmallTextBold",
          children: [(0, Ie.jsx)("span", {
            children: ee("controller:gameplayDropStack")
          }), (0, Ie.jsx)(tM, {
            hold: ae
          })]
        }) : null
      },
      WM = () => {
        const {
          t: ee
        } = (0, Me.F)(), Qe = (0, Ae.u)(), {
          gameState: je,
          isUiHidden: le
        } = (0, Ye.n)(["gameState", "isUiHidden"]), {
          hideButtonHints: ae
        } = (0, ie.q)(), [Re, ne] = (0, We.useState)(zM.e);
        return (0, PM.e)(TM.k, ne), Qe && !le && "inGame" === je && Re ? (0, Ie.jsxs)("div", {
          className: "PadAttackLatchedHint SmallTextBold",
          children: [!ae && (0, Ie.jsx)(hM, {
            glyph: (0, oe.g)("attack")
          }), (0, Ie.jsx)("span", {
            children: ee("controller:gameplayAttackLatched")
          })]
        }) : null
      };
    var CM = je(11097),
      yM = je(2407),
      IM = je(3888),
      HM = je(10501);
    const sM = ee => ee && !(0, CM.b)(yM.e.get("shopInfo")),
      bM = () => {
        const ee = "inGame" === (0, Ye.n)(["gameState"]).gameState;
        return (0, IM.i)("shopInfo", (() => {
          (0, HM.h)(sM(ee))
        })), (0, We.useEffect)((() => {
          (0, HM.h)(sM(ee))
        }), [ee]), null
      },
      dM = () => {
        const {
          t: ee
        } = (0, Me.F)(), {
          hideButtonHints: Qe
        } = (0, ie.q)();
        (0, Ae.y)();
        const je = (0, yQ.k)();
        return (0, We.useEffect)((() => (() => {
          const ee = Ke.e.register({
              name: "inventory",
              isActive: Mj.isActive,
              onFrame: Mj.onFrame,
              onDeactivate: Mj.onDeactivate,
              wakePressActs: Mj.wakePressActs
            }),
            Qe = ee => {
              Mj.noteRealPointer(ee), Mj.shouldBlockRealPointer(ee) && ee.stopPropagation()
            };
          for (const Re of aj) window.addEventListener(Re, Qe, !0);
          const je = (0, ue.j)((() => {
              "inventory" !== Ke.e.getActiveConsumerName() && Mj.forgetSurface()
            })),
            le = ee => {
              const Qe = ee.target;
              (0, Ae.j)() && (0, xe.h)(Qe) && Qe.closest(vQ) && (0, ue.g)() && (0, ue.m)(Qe)
            };
          document.addEventListener("focusout", le, !0);
          const {
            invalidate: Me,
            onScroll: ae
          } = Mj.targets;
          return document.addEventListener("scroll", ae, !0), window.addEventListener("resize", Me), () => {
            ee(), je();
            for (const ee of aj) window.removeEventListener(ee, Qe, !0);
            document.removeEventListener("scroll", ae, !0), document.removeEventListener("focusout", le, !0), window.removeEventListener("resize", Me), Mj.targets.disconnect()
          }
        })()), []), (0, Ie.jsxs)(Ie.Fragment, {
          children: [(0, Ie.jsx)(de, {
            placer: Mj.ring,
            className: "InventorySlotCursorRing"
          }), je.showing && !Qe && (0, Ie.jsx)("div", {
            className: "InventorySlotCursorHints SmallTextBold",
            children: Ve(je).map((Qe => {
              let {
                actions: le,
                labelKey: Me
              } = Qe;
              return (0, Ie.jsxs)("div", {
                className: "InventorySlotCursorHint",
                children: [le.map((ee => (0, Ie.jsx)(hM, {
                  glyph: (0, oe.g)(ee)
                }, ee))), (0, Ie.jsx)("span", {
                  children: ee(`controller:${Me}`)
                }), "inventoryDrop" === Me && je.dropStackHold && (0, Ie.jsx)(tM, {
                  hold: je.dropStackHold
                })]
              }, Me)
            }))
          })]
        })
      },
      kM = [{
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
      OM = ee => Array.from(ee).map((ee => ({
        type: "char",
        char: ee,
        width: 1
      }))),
      XM = function(ee) {
        return {
          type: "command",
          command: ee,
          width: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1
        }
      },
      xM = [XM("page", 2), XM("otherPage"), XM("caretLeft"), XM("space", 3), XM("caretRight"), XM("close", 1.5), XM("submit", 1.5)],
      EM = [XM("page", 2), XM("otherPage"), XM("caretLeft"), XM("space", 2), XM("caretRight"), XM("newline"), XM("close", 1.5), XM("submit", 1.5)],
      VM = [
        [...OM("1234567890"), XM("backspace")], OM("qwertyuiop/"), OM("asdfghjkl'?"), [XM("shift", 2), ...OM("zxcvbnm,.")]
      ],
      uM = [
        [...OM("1234567890"), XM("backspace")], OM("!@#$%^&*()/"), OM('-_=+[]{};:"'), OM("~`|\\<>'\u20ac\xa3,.")
      ],
      ZM = {
        letters: VM,
        accents: [
          [...OM("1234567890"), XM("backspace")], OM("\xe1\xe9\xed\xf3\xfa\xe0\xe8\xec\xf2\xf9\xf1"), OM("\xe2\xea\xee\xf4\xfb\xe4\xeb\xef\xf6\xfc\xe7"), [XM("shift", 2), ...OM("\xe3\xf5\xdf\u0153\u011f\u015f\u0131\xbf\xa1")]
        ],
        symbols: uM
      },
      DM = new Set(["de", "es", "fr", "it", "nl", "pt", "pt-BR", "tr", "vi"]),
      ea = (ee, Qe) => "letters" === ee ? Qe ? {
        page: "accents",
        otherPage: "symbols"
      } : {
        page: "symbols",
        otherPage: "accents"
      } : {
        page: "letters",
        otherPage: "accents" === ee ? "symbols" : "accents"
      },
      Qa = function(ee, Qe) {
        const je = ((ee, Qe) => [...ZM[ee], Qe ? EM : xM])(ee, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
        if (0 === Qe) return je;
        const le = Math.min(2, ja(je[0]) / Qe);
        return [Array.from({
          length: Qe
        }, ((ee, Qe) => ({
          type: "phrase",
          phraseIndex: Qe,
          width: le
        }))), ...je]
      },
      ja = ee => ee.reduce(((ee, Qe) => ee + Qe.width), 0),
      la = ee => Math.max(...ee.map(ja)),
      Ma = (ee, Qe) => {
        const je = ee[Qe.row];
        let le = (la(ee) - ja(je)) / 2;
        for (let Me = 0; Me < Qe.col; Me++) le += je[Me].width;
        return le + je[Qe.col].width / 2
      },
      aa = (ee, Qe, je) => {
        let le = 0,
          Me = 1 / 0;
        for (let ae = 0; ae < ee[Qe].length; ae++) {
          const Re = Math.abs(Ma(ee, {
            row: Qe,
            col: ae
          }) - je);
          Re < Me - 1e-9 && (le = ae, Me = Re)
        }
        return le
      },
      Ra = (ee, Qe) => {
        const je = Math.max(0, Math.min(ee.length - 1, Qe.row));
        return {
          row: je,
          col: Math.max(0, Math.min(ee[je].length - 1, Qe.col))
        }
      },
      na = (ee, Qe, je) => "once" === ee && Qe - je <= 400 ? "caps" : "off" === ee ? "once" : "off",
      Ya = (ee, Qe) => "once" === ee && (ee => ee.toLowerCase() !== ee.toUpperCase())(Qe) ? "off" : ee,
      ra = (ee, Qe, je) => {
        if ("symbols" === Qe || "off" === je) return ee;
        const le = ee.toUpperCase();
        return 1 === le.length ? le : ee
      };
    var oa = je(10966),
      Ka = je(11105);
    const ia = {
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
      Aa = ["yo", "nameTag"],
      wa = ee => {
        const Qe = ee.target instanceof HTMLTextAreaElement && !Aa.includes(ee.kind);
        return Qa(ee.page, "chat" === ee.kind ? Ka.g.length : 0, Qe)
      },
      fa = ee => {
        const Qe = ee.getBoundingClientRect(),
          je = window.innerHeight,
          le = Qe.top + Qe.height / 2 < je / 2 ? "bottom" : "top",
          Me = "bottom" === le ? je - Qe.bottom - 6 : Qe.top - 6;
        return {
          placement: le,
          maxHeightPx: Math.min(.46 * je, Math.max(.3 * je, Me))
        }
      },
      Na = ee => {
        (0, tj.h)(ee) ? (0, tj.c)().close(): (Dl.noteChosenStop(ee), ee.blur())
      };
    class Pa {
      constructor(ee) {
        this.host = ee, this.lastShiftPressMs = -1 / 0, this.phraseTexts = [], this.phrasesFill = !1
      }
      setPhraseRow(ee, Qe) {
        this.phraseTexts = ee, this.phrasesFill = Qe
      }
      pressKey(ee) {
        const Qe = this.host.getState(),
          je = wa(Qe),
          le = je[ee.row][ee.col];
        this.host.setState({
          ...Qe,
          focus: ee,
          preferredX: Ma(je, ee)
        }), "char" === le.type ? this.typeChar(le.char) : "command" === le.type ? this.runCommand(le.command) : this.sendPhrase(le.phraseIndex)
      }
      runCommand(ee) {
        const Qe = this.host.getState();
        switch (ee) {
          case "backspace":
            (0, xe.d)(Qe.target);
            break;
          case "space":
            (0, xe.g)(Qe.target, " ");
            break;
          case "newline":
            (0, xe.g)(Qe.target, "\n");
            break;
          case "caretLeft":
            (0, xe.l)(Qe.target, -1);
            break;
          case "caretRight":
            (0, xe.l)(Qe.target, 1);
            break;
          case "shift": {
            const ee = performance.now();
            this.host.setState({
              ...Qe,
              shift: na(Qe.shift, ee, this.lastShiftPressMs)
            }), this.lastShiftPressMs = ee;
            break
          }
          case "page":
          case "otherPage": {
            const je = ea(Qe.page, Qe.accentsFirst)[ee];
            this.host.setState({
              ...Qe,
              page: je,
              focus: Ra(wa({
                ...Qe,
                page: je
              }), Qe.focus)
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
            (0, tj.h)(Qe.target) && (0, tj.c)().selectNextChannel()
        }
      }
      submit() {
        var ee, Qe;
        const {
          target: je
        } = this.host.getState();
        this.host.hide(), (0, tj.h)(je) ? (0, tj.c)().submit() : (Dl.noteChosenStop(je), null === (ee = (Qe = (0, tj.g)(je)).submit) || void 0 === ee || ee.call(Qe), document.activeElement === je && je.blur())
      }
      close() {
        const {
          target: ee
        } = this.host.getState();
        this.host.hide(), Na(ee)
      }
      typeChar(ee) {
        const {
          target: Qe,
          page: je,
          shift: le
        } = this.host.getState();
        (0, xe.g)(Qe, ra(ee, je, le)), this.host.setState({
          ...this.host.getState(),
          shift: Ya(le, ee)
        })
      }
      sendPhrase(ee) {
        if (this.phrasesFill) {
          const {
            target: Qe
          } = this.host.getState(), je = this.phraseTexts[ee];
          je && (Qe.setSelectionRange(0, Qe.value.length), (0, xe.g)(Qe, je))
        } else Ka.h.claim(performance.now()) && (this.host.hide(), (0, tj.c)().sendLine(this.phraseTexts[ee]))
      }
    }
    var ma = je(10986);
    const pa = {
        initialDelayMs: 380,
        intervalMs: 85
      },
      ca = {
        initialDelayMs: 400,
        intervalMs: 55
      };
    class va {
      constructor(ee, Qe) {
        this.host = ee, this.editor = Qe, this.lastDirection = null, this.navRepeat = new we.c((0, fe.c)(pa)), this.commandRepeats = new Map(kM.filter((ee => {
          let {
            repeats: Qe
          } = ee;
          return Qe
        })).map((ee => {
          let {
            command: Qe
          } = ee;
          return [Qe, (0, fe.c)(ca)]
        })))
      }
      reset() {
        this.navRepeat.reset();
        for (const ee of this.commandRepeats.values()) ee.reset()
      }
      onVisibleFrame(ee) {
        const Qe = performance.now();
        for (const {
            command: Me,
            action: ae
          }
          of kM) {
          const je = (0, oe.g)(ae),
            le = this.commandRepeats.get(Me);
          if ((le ? le.update(ee.isHeld(je), Qe) : ee.wasPressed(je)) && (this.editor.runCommand(Me), !this.host.getState().visible)) return
        }
        if (ee.wasPressed((0, oe.g)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
        const je = this.readNavDirection(ee);
        this.lastDirection = je;
        const le = this.navRepeat.update(je, Qe);
        le && this.navigate(le)
      }
      onHiddenFrame(ee, Qe) {
        var je;
        if (ee.wasPressed((0, oe.g)("keyboardClose"))) return void Na(Qe);
        const le = (0, oe.g)("keyboardType");
        if (ee.wasPressed(le)) return Ke.e.consumeButton(le), void this.host.open(Qe);
        const Me = this.readNavDirection(ee),
          ae = null !== Me && Me !== this.lastDirection;
        if (this.lastDirection = Me, !ae || (0, tj.h)(Qe)) return;
        const Re = (null === (je = ol()) || void 0 === je ? void 0 : je.root.contains(Qe)) || null !== Qe.closest(".EntireInventoryWrapper");
        Na(Qe), Re && Ke.e.handOffHeldInput()
      }
      navigate(ee) {
        const Qe = this.host.getState();
        if ("Up" === ee && 0 === Qe.focus.row && "chat" === Qe.kind) return (0, tj.c)().stepHistory(), void this.host.setState({
          ...Qe
        });
        const je = ((ee, Qe, je, le) => {
          if ("Left" === je || "Right" === je) {
            const le = ee[Qe.row].length,
              Me = (Qe.col + ("Right" === je ? 1 : -1) + le) % le,
              ae = {
                row: Qe.row,
                col: Me
              };
            return {
              pos: ae,
              preferredX: Ma(ee, ae)
            }
          }
          const Me = (Qe.row + ("Down" === je ? 1 : -1) + ee.length) % ee.length;
          return {
            pos: {
              row: Me,
              col: aa(ee, Me, le)
            },
            preferredX: le
          }
        })(wa(Qe), Qe.focus, ee, Qe.preferredX);
        this.host.setState({
          ...Qe,
          focus: je.pos,
          preferredX: je.preferredX
        })
      }
      readNavDirection(ee) {
        for (const Qe of we.A)
          if (ee.isHeld(Qe)) return Qe;
        return (0, we.kb)((0, we.k)(ee.leftStick, (0, ie.g)().moveDeadzone))
      }
    }
    const Sa = ["Up", "Down", "Left", "Right"],
      ha = new Set(["CapsLock", "Control", "Fn", "FnLock", "Hyper", "NumLock", "ScrollLock", "Shift", "Super"]);
    const Ga = new class {
      constructor() {
        this.state = ia, this.listeners = new Set, this.ownedField = null, this.pendingChatInput = null, this.pendingChatTimeout = 0, this.savedInputMode = null, this.editor = new Pa(this), this.padInput = new va(this, this.editor)
      }
      getState() {
        return this.state
      }
      setState(ee) {
        const Qe = ee.visible !== this.state.visible;
        this.state = ee;
        for (const je of this.listeners) je();
        Qe && re.i.iK(ma.d, ee.visible)
      }
      subscribe(ee) {
        return this.listeners.add(ee), () => {
          this.listeners.delete(ee)
        }
      }
      install() {
        const ee = Ke.e.register({
            name: "keyboard",
            isActive: () => this.state.visible || (0, xe.h)(document.activeElement),
            onFrame: ee => {
              this.onFrame(ee)
            },
            onDeactivate: () => {
              this.padInput.reset()
            },
            wakePressActs: ee => Sa.includes(ee) || !this.state.visible && ee === (0, oe.g)("keyboardType")
          }),
          Qe = ee => {
            const Qe = ee.target;
            (0, xe.h)(Qe) && (Qe === this.pendingChatInput || (0, Ae.j)() ? this.open(Qe) : this.state.visible && Qe !== this.state.target && (this.ownedField = null, this.hide()))
          },
          je = () => {
            setTimeout((() => {
              this.releaseLostField()
            }), 0)
          },
          le = ee => {
            ee.isTrusted && this.state.visible && (ee => !ee.repeat && !ha.has(ee.key) && !(0, oa.d)(ee.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(ee.key))(ee) && this.hide()
          },
          Me = () => {
            this.state.visible && this.setState({
              ...this.state,
              ...fa(this.state.target)
            })
          };
        document.addEventListener("focusin", Qe, !0), document.addEventListener("focusout", je, !0), window.addEventListener("keydown", le, !0), window.addEventListener("resize", Me);
        const ae = re.i.subscribe(TM.e, (() => {
            this.openChat()
          })),
          Re = re.i.subscribe(ma.f, (ee => {
            this.openForField(ee)
          }));
        return () => {
          ee(), document.removeEventListener("focusin", Qe, !0), document.removeEventListener("focusout", je, !0), window.removeEventListener("keydown", le, !0), window.removeEventListener("resize", Me), re.i.unsubscribe(ae), re.i.unsubscribe(Re), this.clearPendingChat(), this.hide(), this.ownedField = null
        }
      }
      openChat() {
        const ee = (0, tj.c)();
        ee ? document.activeElement !== ee.input ? (this.clearPendingChat(), this.pendingChatInput = ee.input, this.pendingChatTimeout = window.setTimeout((() => {
          this.pendingChatInput = null
        }), 250), ee.open()) : this.open(ee.input) : console.warn("controllerOpenChat with no chat mounted")
      }
      openForField(ee) {
        (0, xe.h)(ee) ? (document.activeElement !== ee && ee.focus(), document.activeElement === ee && this.open(ee)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", ee)
      }
      open(ee) {
        var Qe;
        if (this.clearPendingChat(), this.ownedField = ee, this.state.visible && this.state.target === ee) return;
        this.restoreInputMode(), (0, xe.p)(ee), this.savedInputMode = ee.getAttribute("inputmode"), ee.setAttribute("inputmode", "none");
        const je = {
          ...ia,
          visible: !0,
          target: ee,
          kind: (0, tj.h)(ee) ? "chat" : null !== (Qe = (0, tj.g)(ee).kind) && void 0 !== Qe ? Qe : null,
          accentsFirst: (le = mM.h.get().getCurrentLanguageCode(), DM.has(le)),
          ...fa(ee)
        };
        var le;
        const Me = wa(je),
          ae = ((ee, Qe) => {
            for (let je = 0; je < ee.length; je++) {
              const le = ee[je].findIndex((ee => "char" === ee.type && ee.char === Qe));
              if (-1 !== le) return {
                row: je,
                col: le
              }
            }
            return null
          })(Me, "q");
        this.padInput.reset(), this.setState({
          ...je,
          focus: ae,
          preferredX: Ma(Me, ae)
        })
      }
      hide() {
        this.state.visible && (this.restoreInputMode(), this.padInput.reset(), this.setState(ia))
      }
      onFrame(ee) {
        if (this.releaseLostField()) return;
        const Qe = document.activeElement;
        this.state.visible ? this.padInput.onVisibleFrame(ee) : (0, xe.h)(Qe) && this.padInput.onHiddenFrame(ee, Qe)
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
    var Fa = je(11114),
      ga = je(4882);
    const ta = new Map(kM.map((ee => {
        let {
          command: Qe,
          action: je
        } = ee;
        return [Qe, je]
      }))),
      Ba = {
        letters: "ABC",
        accents: "\xe0\xe9",
        symbols: "&123"
      },
      za = {
        chat: "controller:keyboardTargetChat",
        sign: "controller:keyboardTargetSign",
        nameTag: "controller:keyboardTargetNameTag",
        book: "controller:keyboardTargetBook",
        yo: "controller:keyboardTargetBookTitle"
      },
      La = ee => {
        const Qe = (() => {
          const [, ee] = (0, We.useReducer)((ee => ee + 1), 0);
          return ee
        })();
        (0, We.useEffect)((() => {
          if (!ee) return;
          const je = ["input", "select", "selectionchange", "keyup", "pointerup"];
          for (const Me of je) ee.addEventListener(Me, Qe);
          document.addEventListener("selectionchange", Qe);
          const le = new MutationObserver(Qe);
          return le.observe(ee, {
            attributeFilter: ["placeholder"]
          }), () => {
            le.disconnect();
            for (const le of je) ee.removeEventListener(le, Qe);
            document.removeEventListener("selectionchange", Qe)
          }
        }), [ee, Qe])
      },
      Ta = ee => {
        ee.preventDefault()
      },
      Ua = ee => {
        "mouse" !== ee.pointerType && ee.preventDefault()
      },
      qa = () => {
        var ee;
        const {
          t: Qe
        } = (0, Me.F)(), je = (() => {
          const [ee, Qe] = (0, We.useState)(Ga.getState());
          return (0, We.useEffect)((() => Ga.subscribe((() => {
            Qe(Ga.getState())
          }))), []), ee
        })(), le = (0, Ae.u)(), ae = (0, We.useRef)(null);
        (0, ie.q)(), (0, Ae.y)(), (0, We.useEffect)((() => {
          const ee = Ga.install(),
            Qe = null;
          return () => {
            ee(), null === Qe || void 0 === Qe || Qe()
          }
        }), []);
        const Re = (0, Fa.s)(),
          ne = je.visible && "chat" === je.kind ? je.target : null;
        La(ne);
        const Ye = null !== (ee = null === ne || void 0 === ne ? void 0 : ne.value) && void 0 !== ee ? ee : "",
          re = (0, Ka.d)(Ye, Ye.startsWith("/") ? (0, ga.d)() : [], Ka.g.length),
          Ke = Ye.startsWith("/"),
          we = Ke ? Ka.g.map(((ee, Qe) => {
            var je;
            return null !== (je = re[Qe]) && void 0 !== je ? je : ""
          })) : Re;
        if ((0, We.useEffect)((() => {
            Ga.editor.setPhraseRow(we, Ke)
          })), (0, We.useEffect)((() => {
            const ee = ae.current;
            if (ee) return ee.addEventListener("touchstart", Ta, {
              passive: !1
            }), () => {
              ee.removeEventListener("touchstart", Ta)
            }
          }), [je.visible]), !je.visible) return null;
        const fe = wa(je),
          Ne = la(fe),
          Pe = ee => "char" === ee.type ? ra(ee.char, je.page, je.shift) : "phrase" === ee.type ? we[ee.phraseIndex] : (ee => {
            switch (ee) {
              case "backspace":
                return "\u232b";
              case "shift":
                return "caps" === je.shift ? "\u21ea" : "\u21e7";
              case "page":
              case "otherPage":
                return Ba[ea(je.page, je.accentsFirst)[ee]];
              case "space":
                return Qe("controller:keyboardSpace");
              case "caretLeft":
                return "\u2190";
              case "caretRight":
                return "\u2192";
              case "newline":
                return "\u21b5";
              case "submit":
                return Qe("chat" === je.kind ? "controller:keyboardSend" : "controller:keyboardDone");
              case "close":
                return "\u2715";
              case "channel":
                return "\u21c4"
            }
          })(ee.command),
          me = ee => {
            Ga.editor.pressKey(ee)
          };
        return (0, Ie.jsxs)("div", {
          ref: ae,
          className: ye()(tj.o, "top" === je.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
            PadKeyboardMultiline: je.target instanceof HTMLTextAreaElement
          }),
          style: {
            "--pad-keyboard-rows": fe.length,
            "--pad-keyboard-height": `${je.maxHeightPx}px`
          },
          onPointerDown: Ua,
          onMouseDown: Ta,
          children: [(0, Ie.jsx)(Ja, {
            target: je.target,
            label: je.kind ? Qe(za[je.kind]) : je.target.placeholder || Qe("controller:keyboardTargetText")
          }), (0, Ie.jsx)("div", {
            className: "PadKeyboardRows",
            children: fe.map(((ee, Qe) => (0, Ie.jsx)("div", {
              className: ye()("PadKeyboardRow", {
                PadKeyboardPhraseRow: "phrase" === ee[0].type
              }),
              children: ee.map(((ee, Me) => {
                const ae = le && je.focus.row === Qe && je.focus.col === Me,
                  Re = "command" === ee.type ? ta.get(ee.command) : void 0;
                return (0, Ie.jsx)("div", {
                  className: "PadKeyboardKeySlot",
                  style: {
                    width: ee.width / Ne * 100 + "%"
                  },
                  children: (0, Ie.jsxs)("div", {
                    className: ye()("PadKeyboardKey", {
                      PadKeyboardKeyFocused: ae,
                      PadKeyboardKeyCommand: "command" === ee.type,
                      PadKeyboardKeyPhrase: "phrase" === ee.type,
                      PadKeyboardKeyActive: "command" === ee.type && "shift" === ee.command && "off" !== je.shift,
                      PadKeyboardKeySubmit: "command" === ee.type && "submit" === ee.command
                    }),
                    role: "button",
                    onClick: () => {
                      me({
                        row: Qe,
                        col: Me
                      })
                    },
                    onTouchEnd: ee => {
                      var je, le;
                      ee.preventDefault(), je = ee.changedTouches[0], le = ee.currentTarget.getBoundingClientRect(), je && je.clientX >= le.left && je.clientX <= le.right && je.clientY >= le.top && je.clientY <= le.bottom && me({
                        row: Qe,
                        col: Me
                      })
                    },
                    children: [(0, Ie.jsx)("span", {
                      className: "PadKeyboardKeyLabel",
                      children: Pe(ee)
                    }), le && Re && (0, Ie.jsx)(hM, {
                      className: "PadKeyboardKeyGlyph",
                      glyph: (0, oe.g)(Re)
                    })]
                  })
                }, Me)
              }))
            }, Qe)))
          })]
        })
      },
      Ja = ee => {
        let {
          target: Qe,
          label: je
        } = ee;
        La(Qe);
        const le = (0, We.useRef)(null),
          Me = (0, We.useRef)(null),
          ae = Qe instanceof HTMLTextAreaElement;
        (0, We.useLayoutEffect)((() => {
          const ee = le.current,
            Qe = Me.current;
          ae ? ee.scrollTop = Qe.offsetTop - ee.clientHeight / 2 : ee.scrollLeft = Qe.offsetLeft - ee.clientWidth / 2
        }));
        const {
          value: Re,
          start: ne,
          end: Ye
        } = (0, xe.s)(Qe), re = "password" === Qe.type ? "\u2022".repeat(Re.length) : Re;
        return (0, Ie.jsxs)("div", {
          className: "PadKeyboardPreview",
          children: [(0, Ie.jsx)("div", {
            className: "PadKeyboardPreviewLabel SmallTextBold",
            children: je
          }), (0, Ie.jsxs)("div", {
            ref: le,
            className: ye()("PadKeyboardPreviewText", {
              PadKeyboardPreviewMultiline: ae
            }),
            children: [(0, Ie.jsx)("span", {
              children: re.slice(0, ne)
            }), (0, Ie.jsx)("span", {
              ref: Me,
              className: "PadKeyboardCaret"
            }), ne !== Ye && (0, Ie.jsx)("span", {
              className: "PadKeyboardPreviewSelection",
              children: re.slice(ne, Ye)
            }), (0, Ie.jsx)("span", {
              children: re.slice(Ye)
            }), 0 === re.length && Qe.placeholder && Qe.placeholder !== je && (0, Ie.jsx)("span", {
              className: "PadKeyboardPreviewPlaceholder",
              children: Qe.placeholder
            })]
          })]
        })
      };
    var Wa = je(1704),
      Ca = je(5561);
    const ya = function() {
        for (var ee = arguments.length, Qe = new Array(ee), je = 0; je < ee; je++) Qe[je] = arguments[je];
        return Qe.map(oe.g)
      },
      Ia = (ee, Qe) => {
        const je = kj(ee);
        return je ? [{
          glyphs: [je],
          labelKey: Qe
        }] : []
      },
      Ha = [".BottomMiddleElements", ".BottomLeftElements > *", ".BottomRightElements > *", ".MiddleTextBottom .MiddleText"],
      sa = "--pad-hint-bar-clearance",
      ba = "[data-pad-hint-bar-avoid]",
      da = ee => {
        const Qe = [];
        for (const je of ee)(0, Ze.m)(je) && Qe.push(je.getBoundingClientRect());
        return Qe
      },
      ka = ee => {
        if (!ee) return null;
        const Qe = ol(),
          je = Qe ? da(((ee, Qe) => {
            const je = ee.closest(ba);
            return je ? [je] : ("popup" === Qe ? document : ee).querySelectorAll(ba)
          })(Qe.root, Qe.layer.kind)) : [],
          le = !Qe || Qe.root.hasAttribute("data-pad-shows-hud");
        if (((0, Ca.j)(null === Qe || void 0 === Qe ? void 0 : Qe.layer.kind, (0, Ca.l)()) || le) && je.push(...da(document.querySelectorAll(Ha.join(",")))), 0 === je.length) return null;
        const {
          width: Me,
          height: ae
        } = ee.getBoundingClientRect(), Re = window.innerHeight - 8, ne = (0, Ca.r)(Re, {
          width: Me,
          height: ae
        }, window.innerWidth / 2, je, 8);
        return ne === Re ? null : Math.round(window.innerHeight - ne)
      },
      Oa = ee => {
        const Qe = document.documentElement.style,
          je = ee ? `${Math.round(window.innerHeight-ee.getBoundingClientRect().top)}px` : "";
        Qe.getPropertyValue(sa) !== je && (je ? Qe.setProperty(sa, je) : Qe.removeProperty(sa))
      },
      Xa = () => {
        const {
          t: ee
        } = (0, Me.F)(), {
          hideButtonHints: Qe
        } = (0, ie.q)(), je = (0, Ae.u)(), [le, ae] = (0, We.useState)(!1), [Re, re] = (0, We.useState)([]), [fe, Ne] = (0, We.useState)(null), Pe = (0, We.useRef)(null), me = (0, We.useRef)(null);
        (0, PM.e)(ma.d, (ee => {
          ae(ee)
        })), (0, PM.e)(Ca.n, (() => {
          var ee;
          null === (ee = me.current) || void 0 === ee || ee.call(me)
        }));
        const pe = je && !Qe && !le;
        return (0, We.useEffect)((() => {
          if (!pe) return;
          let ee = null;
          const Qe = () => {
            const Qe = (() => {
                var ee;
                const Qe = Ke.e.getActiveConsumerName(),
                  je = (0, Ca.f)();
                if (je) {
                  const ee = (0, oe.g)(je),
                    Qe = "emoteWheel" === je && "wheel" === (0, ie.g)().emoteButton || !(0, we.K)(Ke.e.getLastFrame().values, ee) ? {
                      glyphs: ya("menuConfirm"),
                      labelKey: "controller:menusSelect"
                    } : {
                      glyphs: [ee],
                      labelKey: "controller:wheelReleaseToPick"
                    };
                  return [{
                    glyphs: [(0, oe.w)(ee)],
                    labelKey: "controller:wheelChoose"
                  }, Qe, {
                    glyphs: ya("menuBack"),
                    labelKey: "controller:wheelClose"
                  }]
                }
                const le = ol();
                if (!le || "focus" !== Qe && "cursor" !== Qe) return (0, Ca.b)(oe.g);
                const Me = [],
                  ae = {
                    glyphs: ya("menuBack"),
                    labelKey: "controller:menusBack"
                  },
                  Re = (0, ke.w)(le.root),
                  ne = Re ? !(0, Ze.s)(Re) : Boolean(le.layer.close),
                  re = !Re && le.layer.closeLabelKey ? le.layer.closeLabelKey : ae.labelKey,
                  Ae = ne ? [{
                    ...ae,
                    labelKey: re
                  }] : [],
                  fe = Lj(le.layer.kind) ? [{
                    glyphs: ya("chat"),
                    labelKey: "controller:menusQuickChat"
                  }] : [];
                if ("cursor" === Qe) return Me.push({
                  glyphs: ya("menuConfirm"),
                  labelKey: "controller:menusClick"
                }), Me.push({
                  glyphs: ya("menuSecondary"),
                  labelKey: "controller:menusRightClick"
                }), Me.push(...Ae), Me.push(...fe), Me.push({
                  glyphs: ["RightStick"],
                  labelKey: "controller:menusScroll"
                }), Fl() && Me.push({
                  glyphs: ya("menuToggleCursor"),
                  labelKey: "controller:menusFocusMode"
                }), Me;
                const Ne = Dl.getFocused();
                Ne && (0, Ll.b)(Ne) ? Me.push({
                  glyphs: ["Left", "Right"],
                  labelKey: "controller:menusAdjust"
                }) : Ne && (0, ke.E)(Ne) ? Me.push({
                  glyphs: [],
                  labelKey: "controller:menusUseMouse"
                }) : Me.push({
                  glyphs: ya("menuConfirm"),
                  labelKey: "controller:menusSelect"
                });
                const Pe = Ne ? null === (ee = ij(Ne)) || void 0 === ee ? void 0 : ee.dataset.padSecondary : void 0;
                Pe && Me.push({
                  glyphs: ya("menuSecondary"),
                  labelKey: Pe
                }), Me.push(...null !== Ne && void 0 !== Ne && Ne.closest("[data-pad-friends-column]") ? [ae] : Ae), Me.push(...fe);
                const me = "home" === le.layer.kind;
                xj(le.root) || !Wj(le.root) && !Ej(le) ? me && Me.push({
                  glyphs: ya("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusRows"
                }) : Me.push({
                  glyphs: ya("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusTabs"
                }), me && (Me.push(...Ia("inventory", "controller:menusFriends")), Pe || Me.push({
                  glyphs: ya("menuSecondary"),
                  labelKey: "controller:menusSearch"
                }), Me.push(...Ia("pause", "controller:menusSettings")), Me.push(...Ia("leaderboard", "controller:menusNotifications")));
                const pe = Ye.d.get("openEverythingMenuName");
                return "inGame" === Ye.d.get("gameState") && "popup" !== le.layer.kind && null !== pe && ((0, Yj.k)(pe) ? Me.push(...Ia("leaderboard", "controller:menusClose")) : pe !== nj.r.LOBBY_LEADERBOARD && Me.push(...Ia("leaderboard", "controller:menusLobby"))), Me.push({
                  glyphs: ya("menuToggleCursor"),
                  labelKey: "controller:menusCursorMode"
                }), Me
              })(),
              je = ka(Pe.current),
              le = ((ee, Qe) => `${ee.map((ee=>`${ee.glyphs.join("+")}:${ee.labelKey}`)).join("|")}@${Qe}`)(Qe, je);
            le !== ee && (ee = le, (0, ne.unstable_batchedUpdates)((() => {
              re(Qe), Ne(je)
            }))), Oa(Pe.current)
          };
          Qe(), me.current = Qe;
          const je = requestAnimationFrame(Qe),
            le = setInterval(Qe, 150);
          return () => {
            me.current = null, cancelAnimationFrame(je), clearInterval(le), Oa(null)
          }
        }), [pe]), (0, We.useLayoutEffect)((() => {
          if (!pe) return;
          if (0 === Re.length) return void Oa(null);
          const ee = ka(Pe.current);
          ee === fe ? Oa(Pe.current) : Ne(ee)
        }), [pe, Re, fe]), pe && 0 !== Re.length ? (0, Ie.jsx)("div", {
          ref: Pe,
          className: "PadButtonHintBar SmallTextBold",
          style: null === fe ? void 0 : {
            bottom: fe
          },
          "aria-hidden": !0,
          children: Re.map((Qe => (0, Ie.jsxs)("div", {
            className: "PadButtonHint",
            children: [Qe.glyphs.map((ee => (0, Ie.jsx)(hM, {
              glyph: ee,
              className: "PadButtonHintGlyph"
            }, ee))), (0, Ie.jsx)("span", {
              children: ee(Qe.labelKey)
            })]
          }, Qe.labelKey)))
        }) : null
      };
    var xa = je(2121);
    const Ea = [Ze.c, "label", "[data-pad-slider]"].join(","),
      Va = "data-pad-cursor-probe",
      ua = ee => {
        var Qe;
        const je = (ee => {
          const Qe = [];
          for (let le = ee; le && le !== document.body && le !== document.documentElement && (Qe.push(le), !(Qe.length > 8)); le = le.parentElement);
          const je = document.documentElement.classList.contains(Ae.o) ? Qe[Qe.length - 1] : void 0;
          null === je || void 0 === je || je.setAttribute(Va, "");
          try {
            return Qe.map((ee => ({
              element: ee,
              cursor: getComputedStyle(ee).cursor
            })))
          } finally {
            null === je || void 0 === je || je.removeAttribute(Va)
          }
        })(ee);
        if ("pointer" !== (null === (Qe = je[0]) || void 0 === Qe ? void 0 : Qe.cursor)) return null;
        let le = 0;
        for (; le + 1 < je.length && "pointer" === je[le + 1].cursor;) le++;
        return je[le].element
      },
      Za = (ee, Qe, je, le) => {
        const Me = le.root.contains(ee) ? le.root : null;
        for (let ae = ee; ae && ae !== document.body && ae !== document.documentElement; ae = ae.parentElement) {
          if (ae instanceof HTMLElement && ge(ae, Qe) && Te(ae, Qe, je)) return ae;
          if (ae === Me) break
        }
        return "home" === le.layer.kind || "gamePage" === le.layer.kind ? ((ee, Qe) => {
          const je = document.scrollingElement;
          return je instanceof HTMLElement && ![document.documentElement, document.body].some((Qe => {
            const je = getComputedStyle(Qe),
              le = "y" === ee ? je.overflowY : je.overflowX;
            return "hidden" === le || "clip" === le
          })) && Te(je, ee, Qe) ? je : null
        })(Qe, je) : null
      };
    const Da = new class {
        constructor() {
          this.state = {
            x: 0,
            y: 0,
            speedRamp: 0
          }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this.confirmRepeat = (0, fe.c)(we.s), this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.layerRoot = null, this.layerOrder = 0, this.layerPoints = new WeakMap, this.page = null, this.pendingPageStart = null
        }
        install() {
          const ee = Ke.e.register({
              name: "cursor",
              isActive: () => "cursor" === gl(),
              onFrame: ee => {
                this.onFrame(ee)
              },
              onDeactivate: () => {
                this.deactivate()
              },
              wakePressActs: ee => (0, Ke.i)(ee) || ee === (0, oe.g)("menuConfirm") && (0, ke.I)((0, Ae.b)())
            }),
            Qe = (0, jl.l)((ee => {
              const Qe = ee.getRoot();
              Qe && this.layerPoints.delete(Qe), Qe === this.layerRoot && (this.layerRoot = null)
            })),
            je = re.i.subscribe("appManagerUpdated|activeInputDevice", (ee => {
              "gamepad" !== ee && this.active && !this.hidden && this.hide()
            }));
          return () => {
            ee(), Qe(), re.i.unsubscribe(je), this.deactivate()
          }
        }
        getHighlighted() {
          return this.isVisible() ? this.interactive : null
        }
        isVisible() {
          return this.active && !this.hidden && (0, Ae.j)()
        }
        getPoint() {
          return {
            x: this.state.x,
            y: this.state.y
          }
        }
        hide() {
          this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.iK()
        }
        activate(ee) {
          this.active = !0, this.hidden = !1;
          const Qe = Sl();
          !Qe || Qe.root && Qe.root !== ee.root ? this.jumpTo(this.hasPosition ? this.getPoint() : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          }) : (this.setLayer(ee), this.jumpTo(Qe.point))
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
          }, this.iK())
        }
        onFrame(ee) {
          const Qe = ol();
          if (!Qe) return;
          if (this.active || this.activate(Qe), this.followPage(Qe)) return;
          this.followLayer(Qe);
          const je = ee.wokeDevice ? (0, Ae.b)() : null;
          if (je && this.jumpTo(je), !(0, Ae.j)()) return void this.hide();
          const le = (0, oe.g)("menuToggleCursor");
          if (ee.wasPressed(le)) return Ke.e.consumeButton(le), void vl(this.getHandoff(null));
          if (this.handBackToFocus(ee)) return;
          const Me = (0, oe.g)("menuConfirm"),
            ae = (0, oe.g)("menuSecondary");
          if (ee.wasPressed((0, oe.g)("menuBack"))) return (0, ke.h)(Qe.root) || (0, ke.f)(Qe.root) || Kl(), void this.iK();
          if (Zj(null, ee, Qe)) return ee.wasReleased(Me) && this.press && (this.updateHit(!1), this.updateConfirm(ee, Me)), void this.iK();
          if (document.pointerLockElement) return void this.hide();
          const Re = tl() ? {
              x: 0,
              y: 0
            } : (ee => {
              const Qe = (ee, Qe) => (ee ? 1 : 0) - (Qe ? 1 : 0);
              return {
                x: Qe(ee.isHeld("Right"), ee.isHeld("Left")),
                y: Qe(ee.isHeld("Down"), ee.isHeld("Up"))
              }
            })(ee),
            ne = (0, ie.g)().moveDeadzone,
            Ye = ((ee, Qe) => {
              const je = (0, we.k)(ee, ce(Qe));
              return Math.hypot(je.x, je.y)
            })(ee.leftStick, ne) > 0 || 0 !== Re.x || 0 !== Re.y;
          if (this.hidden) {
            const Qe = ee.wasPressed(Me),
              je = ee.wasPressed(ae);
            if (!Ye && !he(ee.rightStick) && !Qe && !je && !ee.wokeDevice) return void this.iK();
            if (this.hidden = !1, this.updateHit(!1), Qe || je) return Qe && (this.press = {
              kind: "ignored"
            }, ee.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.iK()
          }
          this.movePendingPageStart(Ye);
          const re = this.getPoint();
          this.state = Se(this.state, {
            stick: ee.leftStick,
            moveDeadzone: ne,
            dpad: Re,
            dtMs: ee.dtMs,
            cursorSpeedPercent: (0, ie.g)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: this.getAssistContext()
          });
          const fe = this.state.x !== re.x || this.state.y !== re.y,
            Ne = [Me, ae].some((Qe => ee.wasPressed(Qe) || ee.wasReleased(Qe)));
          (fe || Ne || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(fe), this.updateConfirm(ee, Me), this.updateSecondary(ee, ae), this.updateScroll(ee, Qe), this.iK()
        }
        followPage(ee) {
          const Qe = "home" === ee.layer.kind || "gamePage" === ee.layer.kind,
            je = this.page;
          if (this.page = Qe ? {
              key: (0, jl.r)(ee.layer),
              root: ee.root
            } : null, !this.page || !je || je.root !== ee.root || je.key === this.page.key) return !1;
          if (this.cancelPress(), this.secondaryArmed = !1, this.setLayer(ee), "hybrid" === cl()) return Pl = null, fl = null, ml.lock(), !0;
          const {
            key: le
          } = this.page;
          return this.pendingPageStart = {
            root: ee.root,
            key: le,
            returning: Dl.notePageEnteredByCursor(le),
            enteredAtMs: performance.now()
          }, !1
        }
        movePendingPageStart(ee) {
          const Qe = this.pendingPageStart;
          if (!Qe) return;
          if (ee || Qe.root !== this.layerRoot) return void(this.pendingPageStart = null);
          const je = Qe.returning ? Dl.recallStop(Qe.root, Qe.key) : null;
          if (!je && Qe.returning && performance.now() - Qe.enteredAtMs < 1e3) return;
          const le = null !== je && void 0 !== je ? je : Dl.pickInitial(Qe.root, {
            includeDisabled: !0,
            waitForContent: !0,
            enteredAtMs: Qe.enteredAtMs
          });
          le && (this.pendingPageStart = null, this.jumpTo((0, ke.z)(le)))
        }
        setLayer(ee) {
          this.layerRoot = ee.root, this.layerOrder = ee.order
        }
        followLayer(ee) {
          var Qe;
          if (ee.root === this.layerRoot) return;
          null !== (Qe = this.layerRoot) && void 0 !== Qe && Qe.isConnected && this.layerPoints.set(this.layerRoot, this.getPoint()), this.cancelPress(), this.draggedSlider = null, this.secondaryArmed = !1;
          const je = this.layerPoints.get(ee.root),
            le = je && ee.order <= this.layerOrder ? je : Dl.getLayerStartPoint(ee.root);
          this.setLayer(ee), this.jumpTo(le)
        }
        getHandoff(ee) {
          var Qe;
          return {
            point: this.getPoint(),
            element: null !== (Qe = this.interactive) && void 0 !== Qe ? Qe : this.findDraggedSliderNearby(),
            direction: ee
          }
        }
        findDraggedSliderNearby() {
          const ee = this.draggedSlider;
          if (null === ee || void 0 === ee || !ee.isConnected) return null;
          const Qe = ee.getBoundingClientRect(),
            {
              y: je
            } = this.getPoint();
          return je >= Qe.top - 40 && je <= Qe.bottom + 40 ? ee : null
        }
        handBackToFocus(ee) {
          if (!tl()) return !1;
          const Qe = we.A.find((Qe => ee.wasPressed(Qe)));
          return !!Qe && (je = this.getHandoff(Qe), Pl = Al(je), fl = null, ml.lock(), Ke.e.handOffHeldInput(), !0);
          var je
        }
        getAssistContext() {
          const ee = this.interactive;
          if (null === ee || void 0 === ee || !ee.isConnected) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const Qe = ee.getBoundingClientRect();
          if (Qe.width > .4 * window.innerWidth || Qe.height > .4 * window.innerHeight) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const je = (0, ie.g)().cursorMagnetism && !(0, xa.d)(ee) && !ee.closest("[data-pad-slider]"),
            le = this.magnet && this.magnet !== ee && this.magnet.isConnected ? this.magnet.getBoundingClientRect() : Qe;
          return {
            overInteractive: !0,
            magnetTarget: je ? {
              x: le.left + le.width / 2,
              y: le.top + le.height / 2
            } : null
          }
        }
        updateHit(ee) {
          this.lastHitTestMs = performance.now();
          const Qe = this.getPoint(),
            je = document.elementFromPoint(Qe.x, Qe.y),
            le = je && !(0, Pe.p)(je) && (ee => {
              var Qe;
              const je = ol();
              return !(je && !je.root.contains(ee) && !ee.closest(".tooltip-container")) || !(null !== (Qe = document.getElementById("root")) && void 0 !== Qe && Qe.contains(ee))
            })(je) ? je : null;
          if (le !== this.hit) return (0, ke.m)(this.hit, le, Qe), this.hit = le, void this.setInteractive(le ? (ee => {
            const Qe = ee.closest(Ea);
            if (Qe) {
              var je, le;
              const ee = null !== (je = null === (le = Qe.parentElement) || void 0 === le ? void 0 : le.closest("[data-pad-focusable]")) && void 0 !== je ? je : Qe;
              return (0, Ze.s)(ee) ? {
                element: null,
                magnet: null
              } : {
                element: ee,
                magnet: Qe
              }
            }
            const Me = ua(ee);
            return {
              element: Me,
              magnet: Me
            }
          })(le) : {
            element: null,
            magnet: null
          });
          ee && le && (0, ke.m)(le, le, Qe)
        }
        setInteractive(ee) {
          let {
            element: Qe,
            magnet: je
          } = ee;
          this.interactive = Qe, this.magnet = je
        }
        clearHover() {
          this.hit && (0, ke.m)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
            element: null,
            magnet: null
          })
        }
        beginPress() {
          const ee = this.hit;
          if (!ee || (0, ke.E)(ee)) return {
            kind: "ignored"
          };
          const Qe = (0, Ll.b)(ee),
            je = ee.closest("[data-pad-slider]");
          return Qe && je ? {
            kind: "slider",
            slider: je,
            adjuster: Qe
          } : ((0, ke.q)(ee, this.getPoint()), {
            kind: "pointer",
            target: ee
          })
        }
        applySliderFraction(ee) {
          var Qe;
          const je = ee.slider.getBoundingClientRect(),
            le = je.height > je.width,
            Me = null === (Qe = ee.slider.querySelector("[data-pad-slider-handle]")) || void 0 === Qe ? void 0 : Qe.getBoundingClientRect(),
            ae = Me ? le ? Me.height : Me.width : 0,
            Re = (le ? je.height : je.width) - ae;
          if (Re <= 0) return;
          const ne = le ? je.bottom - ae / 2 - this.state.y : this.state.x - je.left - ae / 2;
          ee.adjuster.setFraction(Math.max(0, Math.min(1, ne / Re)))
        }
        updateConfirm(ee, Qe) {
          ee.wasPressed(Qe) && (this.press = ee.wokeDevice ? {
            kind: "ignored"
          } : this.beginPress(), this.draggedSlider = "slider" === this.press.kind ? this.press.slider : null, this.beginRepeat());
          const je = this.press;
          if (!je) return;
          if (ee.isHeld(Qe)) return "slider" === je.kind && this.applySliderFraction(je), void this.updateRepeat();
          this.press = null;
          const le = this.repeated;
          if (this.endRepeat(), !ee.wasReleased(Qe)) return void this.endPressWithoutClick(je);
          const Me = this.getPoint(),
            ae = this.hit;
          if ("slider" === je.kind && je.adjuster.endDrag(), "pointer" === je.kind) {
            const ee = null !== ae && void 0 !== ae ? ae : je.target.isConnected ? je.target : null;
            ee && (0, ke.u)(ee, Me);
            const Qe = ae && je.target.isConnected && !le ? ((ee, Qe) => {
              for (let je = ee; je; je = je.parentElement)
                if (je.contains(Qe)) return je;
              return null
            })(je.target, ae) : null;
            Qe && (Dl.noteCursorActivation(Qe), (0, Pe.e)(Qe, new MouseEvent("click", (0, ke.O)(Me, 0, 0))), (0, ke.g)(Qe), (0, ke.N)(Qe) && (0, ke.L)(Qe))
          }
        }
        beginRepeat() {
          var ee, Qe, je;
          const le = null !== (ee = null === (Qe = this.hit) || void 0 === Qe ? void 0 : Qe.closest("[data-pad-repeat]")) && void 0 !== ee ? ee : null;
          this.repeatStop = le, this.repeatKey = null !== (je = null === le || void 0 === le ? void 0 : le.getAttribute("data-pad-repeat")) && void 0 !== je ? je : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
        }
        updateRepeat() {
          const ee = this.repeatStop;
          if (!ee) return;
          const Qe = this.hit;
          ee.isConnected && !(0, Ze.s)(ee) && ee.getAttribute("data-pad-repeat") === this.repeatKey && Qe && ee.contains(Qe) ? ee.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, Dl.noteCursorActivation(ee), (0, Pe.e)(ee, new MouseEvent("click", (0, ke.O)(this.getPoint(), 0, 0)))) : this.repeatStop = null
        }
        endRepeat() {
          this.repeatStop = null, this.repeated = !1
        }
        endPressWithoutClick(ee) {
          "slider" === ee.kind && ee.adjuster.endDrag(), "pointer" === ee.kind && ee.target.isConnected && (0, ke.u)(ee.target, this.getPoint())
        }
        cancelPress() {
          this.endRepeat(), this.press && (this.endPressWithoutClick(this.press), this.press = null)
        }
        updateSecondary(ee, Qe) {
          ee.wasPressed(Qe) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !ee.isHeld(Qe) && (this.secondaryArmed = !1, ee.wasReleased(Qe) && this.hit && (0, ke.k)(this.hit, this.getPoint(), 2))
        }
        updateScroll(ee, Qe) {
          const je = Ge(ee.rightStick, ee.dtMs);
          if (0 === je.x && 0 === je.y) return void(this.scrollRemainder = {
            x: 0,
            y: 0
          });
          this.scrollRemainder = {
            x: this.scrollRemainder.x + je.x,
            y: this.scrollRemainder.y + je.y
          };
          const le = Math.trunc(this.scrollRemainder.x),
            Me = Math.trunc(this.scrollRemainder.y);
          this.scrollRemainder = {
            x: this.scrollRemainder.x - le,
            y: this.scrollRemainder.y - Me
          };
          const ae = this.hit;
          if (!ae) return;
          let Re = !1;
          if (0 !== Me) {
            const ee = Za(ae, "y", Me > 0 ? 1 : -1, Qe);
            ee && (ee.scrollBy({
              top: Me,
              behavior: "instant"
            }), Re = !0)
          }
          if (0 !== le) {
            const ee = Za(ae, "x", le > 0 ? 1 : -1, Qe);
            ee && (ee.scrollBy({
              left: le,
              behavior: "instant"
            }), Re = !0)
          }
          Re && (this.lastHitTestMs = -1 / 0)
        }
        iK() {
          Xe.set({
            x: this.state.x,
            y: this.state.y,
            visible: this.isVisible(),
            pressed: null !== this.press && "ignored" !== this.press.kind
          })
        }
      },
      eR = () => {
        const ee = (0, We.useMemo)((() => new be), []),
          Qe = (0, Ae.u)();
        return (0, We.useEffect)((() => {
          if (!Qe) return;
          let je = 0,
            le = {
              of: null,
              atMs: 0,
              list: []
            };
          const Me = document.getElementsByClassName(Bl),
            ae = ee => {
              for (const Qe of [...Me]) Qe !== ee && Qe.classList.remove(Bl)
            },
            Re = () => {
              var Qe;
              je = requestAnimationFrame(Re);
              const Me = (() => {
                const ee = Dl.getFocused();
                if (Dl.isActive() && null !== ee && void 0 !== ee && ee.isConnected) return ee;
                const Qe = Da.getHighlighted();
                return null !== Qe && void 0 !== Qe && Qe.isConnected ? Qe : null
              })();
              ae(Me), Me && !Me.classList.contains(Bl) && Me.classList.add(Bl);
              const ne = null !== (Qe = null === Me || void 0 === Me ? void 0 : Me.closest("[data-pad-reticle-box]")) && void 0 !== Qe ? Qe : Me;
              ee.show(ne ? ((ee, Qe) => {
                let je = ee.left,
                  le = ee.top,
                  Me = ee.right,
                  ae = ee.bottom;
                for (const Re of Qe) {
                  if (!Re) continue;
                  const ee = qe(Re);
                  je = Math.max(je, ee.left), le = Math.max(le, ee.top), Me = Math.min(Me, ee.right), ae = Math.min(ae, ee.bottom)
                }
                return Me <= je || ae <= le ? null : {
                  left: je,
                  top: le,
                  width: Me - je,
                  height: ae - le
                }
              })(ne.getBoundingClientRect(), (ee => {
                const Qe = performance.now();
                return (le.of !== ee || Qe - le.atMs > 500) && (le = {
                  of: ee,
                  atMs: Qe,
                  list: [te(ee, "y"), te(ee, "x")]
                }), le.list
              })(ne)) : null)
            };
          return je = requestAnimationFrame(Re), () => {
            cancelAnimationFrame(je), ae(null), ee.hide()
          }
        }), [Qe, ee]), (0, Ie.jsx)(de, {
          placer: ee,
          className: "PadFocusRing"
        })
      },
      QR = (ee, Qe) => {
        ee.style.transform = `translate3d(${Qe.x}px, ${Qe.y}px, 0)`, ee.classList.toggle("Visible", Qe.visible), ee.classList.toggle("Pressed", Qe.pressed)
      },
      jR = () => {
        const ee = (0, We.useRef)(null);
        return (0, We.useEffect)((() => {
          const Qe = Xe.subscribe((Qe => {
            ee.current && QR(ee.current, Qe)
          }));
          return ee.current && QR(ee.current, Xe.get()), Qe
        }), []), (0, Ie.jsx)("div", {
          ref: ee,
          className: "PadCursorView",
          "aria-hidden": "true",
          children: (0, Ie.jsx)("div", {
            className: "PadCursorGlyph",
            children: "+"
          })
        })
      },
      lR = [{
        id: "google-consent",
        find: () => document.querySelector(".fc-consent-root"),
        startSelectors: [".fc-cta-do-not-consent", ".fc-cta-manage-options"]
      }],
      MR = "PadOverThirdParty",
      aR = new Set(lR.map((ee => ee.id))),
      RR = () => {
        const ee = lR.map((ee => {
            let {
              id: Qe,
              find: je,
              startSelectors: le
            } = ee;
            return (0, jl.p)({
              id: Qe,
              kind: "popup",
              getRoot: () => {
                const ee = je(),
                  Qe = ee ? ((ee, Qe) => {
                    var je;
                    for (const le of Qe) {
                      const Qe = ee.querySelector(le);
                      if (Qe) return Qe
                    }
                    return null !== (je = [...ee.querySelectorAll("button")].find((ee => !ee.matches(".fc-cta-consent")))) && void 0 !== je ? je : null
                  })(ee, le) : null;
                if (ee && Qe && !Qe.hasAttribute("data-pad-default-focus")) {
                  for (const Qe of ee.querySelectorAll("[data-pad-default-focus]")) Qe.removeAttribute("data-pad-default-focus");
                  for (const Qe of ee.querySelectorAll("[data-pad-hint-bar-avoid]")) Qe.removeAttribute("data-pad-hint-bar-avoid");
                  Qe.setAttribute("data-pad-default-focus", ""), ((ee, Qe) => {
                    let je = ee;
                    for (let le = ee.parentElement; le && Qe.contains(le) && !(le.getBoundingClientRect().height >= window.innerHeight / 2); le = le.parentElement) je = le;
                    return je
                  })(Qe, ee).setAttribute("data-pad-hint-bar-avoid", "")
                }
                return ee
              },
              close: null,
              memoryKey: null
            })
          })),
          Qe = document.documentElement,
          je = Re.h.onFrame((() => {
            const ee = (0, Ae.j)() ? ol() : null,
              je = !!ee && (le = ee.layer, aR.has(le.id));
            var le;
            Qe.classList.contains(MR) !== je && Qe.classList.toggle(MR, je)
          }));
        return () => {
          for (const Qe of ee) Qe();
          je(), Qe.classList.remove(MR)
        }
      },
      nR = "PadLargePointer",
      YR = () => {
        (0, We.useEffect)((() => {
          const ee = (0, Pe.l)(document.body),
            Qe = Dl.install(),
            je = Da.install(),
            le = RR();
          return () => {
            ee(), Qe(), je(), le()
          }
        }), []);
        const {
          largePointer: ee
        } = (0, ie.q)(), Qe = (0, Wa.v)() && ee;
        return (0, We.useEffect)((() => {
          if (Qe) return document.documentElement.classList.add(nR), () => {
            document.documentElement.classList.remove(nR)
          }
        }), [Qe]), (0, ne.createPortal)((0, Ie.jsxs)(Ie.Fragment, {
          children: [(0, Ie.jsx)(Xa, {}), (0, Ie.jsx)(eR, {}), (0, Ie.jsx)(jR, {})]
        }), document.body)
      };
    var rR = je(11123),
      oR = je(11150),
      KR = je(11139);
    je(11159);
    const iR = (ee, Qe) => {
        const [je, le] = (0, We.useState)(!1), [Me, ae] = (0, We.useState)(null), Re = (0, We.useRef)(null), ne = (0, We.useCallback)((ee => {
          Re.current = ee, ae(ee)
        }), []), Ye = (0, We.useCallback)((() => {
          le(!1), ne(null)
        }), [ne]), oe = (0, We.useCallback)((() => {
          le(!0)
        }), []), Ke = (0, We.useCallback)(((ee, Qe) => {
          ne((0, KR.H)(ee, Qe, Re.current))
        }), [ne]);
        (0, We.useLayoutEffect)((() => (Qe(je), (0, Ca.v)(ee, je), re.i.iK(Ca.n), () => {
          Qe(!1), (0, Ca.v)(ee, !1), re.i.iK(Ca.n)
        })), [je, ee, Qe]), (0, PM.e)("appManagerUpdated|activeInputDevice", (ee => {
          "gamepad" !== ee && Ye()
        })), (0, PM.e)("appManagerUpdated|gameState", (ee => {
          "inGame" !== ee && Ye()
        }));
        const ie = () => {
          (0, Yj.q)() && Ye()
        };
        return (0, PM.e)("appManagerUpdated|openEverythingMenuName", ie), (0, PM.e)("appManagerUpdated|openInGameMenuName", ie), {
          open: je,
          picked: Me,
          pickedRef: Re,
          show: oe,
          aim: Ke,
          close: Ye
        }
      },
      AR = ee => {
        let {
          className: Qe,
          slotCount: je,
          picked: le,
          slotLabel: Me,
          renderSlot: ae,
          centre: Re
        } = ee;
        const ne = Array.from({
          length: je
        }, ((ee, Qe) => Qe));
        return (0, Ie.jsx)("div", {
          className: ye()("EmoteWheelOverlay PadRadialWheel", Qe),
          children: (0, Ie.jsxs)("div", {
            className: "EmoteWheel",
            style: {
              width: 2 * KR.s + "rem",
              height: 2 * KR.s + "rem"
            },
            children: [(0, Ie.jsxs)("svg", {
              className: "EmoteWheelSvg",
              viewBox: `0 0 ${KR.m} ${KR.m}`,
              children: [ne.map((ee => (0, Ie.jsx)("path", {
                d: (0, KR.w)(ee, je, KR.e, KR.h, KR.l),
                className: ye()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: ee === le
                }),
                "aria-label": Me(ee)
              }, ee))), (0, Ie.jsx)("circle", {
                className: "EmoteWheelOuterRing",
                cx: KR.e,
                cy: KR.e,
                r: KR.l
              }), (0, Ie.jsx)("circle", {
                className: "EmoteWheelInnerRing",
                cx: KR.e,
                cy: KR.e,
                r: KR.h
              }), null !== le && (0, Ie.jsx)("path", {
                className: "EmoteWheelWedgeOutline",
                d: (0, KR.w)(le, je, KR.e, KR.h, KR.l)
              })]
            }), ne.map((ee => {
              const Qe = (0, KR.B)(ee, je);
              return (0, Ie.jsx)("div", {
                className: ye()("PadRadialWheelSlot SmallTextBold", {
                  PadRadialWheelSlotPicked: ee === le
                }),
                style: {
                  left: `calc(50% + ${KR.b*Math.cos(Qe)}rem)`,
                  top: `calc(50% + ${KR.b*Math.sin(Qe)}rem)`
                },
                "aria-hidden": !0,
                children: ae(ee)
              }, ee)
            })), (0, Ie.jsx)("div", {
              className: "EmoteWheelHint SmallTextBold",
              children: Re
            })]
          })
        })
      },
      wR = Ka.g.length,
      fR = () => {
        const {
          t: ee
        } = (0, Me.F)(), Qe = iR("chat", zj.m), je = (0, Fa.s)();
        return (0, PM.e)(zj.l, (() => {
          Qe.open || (0, rR.e)() || (0, oR.o)() || "inGame" !== Ye.d.get("gameState") || (0, Yj.q)() || !(0, tj.c)() || Qe.show()
        })), (0, PM.e)(zj.c, (ee => {
          Qe.open && Qe.aim(ee, wR)
        })), (0, PM.e)(zj.j, (() => {
          var ee;
          if (!Qe.open) return;
          const le = Qe.pickedRef.current;
          null !== le ? Ka.h.claim(performance.now()) && (Qe.close(), null === (ee = (0, tj.c)()) || void 0 === ee || ee.sendLine(je[le])) : Qe.close()
        })), (0, PM.e)(zj.f, Qe.close), Qe.open ? (0, Ie.jsx)(AR, {
          className: "QuickChatWheel",
          slotCount: wR,
          picked: Qe.picked,
          slotLabel: ee => je[ee],
          renderSlot: ee => je[ee],
          centre: null !== Qe.picked ? je[Qe.picked] : ee("controller:quickChatPick")
        }) : null
      },
      NR = () => {
        const {
          t: ee
        } = (0, Me.F)(), Qe = iR("actionButton", oR.r), [je, le] = (0, We.useState)([]);
        if ((0, PM.e)(oR.j, (ee => {
            Qe.open || (0, rR.e)() || (0, zj.b)() || "inGame" !== Ye.d.get("gameState") || (0, Yj.q)() || (le(ee), Qe.show())
          })), (0, PM.e)(oR.c, (ee => {
            Qe.open && Qe.aim(ee, je.length)
          })), (0, PM.e)(oR.h, (() => {
            if (!Qe.open) return;
            const ee = Qe.pickedRef.current;
            Qe.close(), null !== ee && re.i.iK(oR.k, je[ee])
          })), (0, PM.e)(oR.f, Qe.close), !Qe.open) return null;
        const ae = null !== Qe.picked ? je[Qe.picked] : null;
        return (0, Ie.jsx)(AR, {
          className: "ActionWheel",
          slotCount: je.length,
          picked: Qe.picked,
          slotLabel: Qe => {
            const le = je[Qe];
            return "reload" === le.kind ? ee("controller:gameplayReload") : "customButton" === le.kind ? le.description || le.icon : "touchButton" === le.kind && "string" === typeof le.label ? le.label : ""
          },
          renderSlot: ee => (0, Ie.jsx)(FM, {
            action: je[ee]
          }),
          centre: ae ? (0, Ie.jsx)(FM, {
            action: ae
          }) : ee("controller:actionWheelPick")
        })
      };
    var PR = je(117);
    const mR = () => ((0, We.useEffect)((() => {
        var ee, Qe;
        const je = (0, Pe.l)(document.getElementById("root")),
          le = (0, Ae.e)(),
          Me = (() => {
            const ee = [re.i.subscribe(jM.d, (() => {
                RM("blockBreak")
              })), re.i.subscribe("damagedByOtherPlayer", (0, QM.j)((() => {
                RM("damage")
              }))), re.i.subscribe("yourAttackHit", (0, QM.j)((ee => {
                let {
                  hitSelf: Qe
                } = ee;
                Qe || RM("hit")
              })))],
              Qe = Re.h.onActivePadChanged((ee => {
                ee && RM("connect")
              }));
            return () => {
              for (const Qe of ee) re.i.unsubscribe(Qe);
              Qe()
            }
          })(),
          ae = (() => {
            const ee = new iM({
              getVisitId: KM.getVisitSessionId,
              peekVisitId: KM.peekVisitSessionId,
              readReportedVisitId: () => {
                const ee = oM.k.getItem(AM);
                return "string" === typeof ee ? ee : null
              },
              writeReportedVisitId: ee => {
                oM.k.setItem(AM, ee)
              },
              isPadActive: Ae.j,
              getPadFamily: () => {
                var ee, Qe;
                return null !== (ee = null === (Qe = Re.h.getActivePad()) || void 0 === Qe ? void 0 : Qe.family) && void 0 !== ee ? ee : null
              },
              canReport: YM.isBloxdGa4Ready,
              getInputType: rM.c,
              cK: YM.logControllerUsedToGtag
            });
            let Qe = 0,
              je = null;
            const le = Me => {
                null === je && ("notReady" !== ee.check(Me) || null !== je || Qe >= 20 || (Qe++, je = setTimeout((() => {
                  je = null, le(!1)
                }), 3e3)))
              },
              Me = re.i.subscribe("appManagerUpdated|activeInputDevice", (() => {
                le(!0)
              })),
              ae = (0, KM.onVisitStarted)((() => {
                Qe = 0, le(!0)
              }));
            return () => {
              re.i.unsubscribe(Me), ae(), null !== je && clearTimeout(je)
            }
          })(),
          ne = Re.h.onFrame(((ee, Qe, je) => {
            const le = (0, Ae.n)(ee, je);
            Ke.e.dispatch(ee, Qe, le)
          }));
        let oe = null !== (ee = null === (Qe = Re.h.getActivePad()) || void 0 === Qe ? void 0 : Qe.family) && void 0 !== ee ? ee : null;
        const we = Re.h.onActivePadChanged((ee => {
            var Qe, je;
            (Ke.e.reset(), (0, Ae.p)(), re.i.iK(Re.e, ee), (null !== (Qe = null === ee || void 0 === ee ? void 0 : ee.family) && void 0 !== Qe ? Qe : null) !== oe) && (oe = null !== (je = null === ee || void 0 === ee ? void 0 : ee.family) && void 0 !== je ? je : null, re.i.iK(ie.d, (0, ie.g)()));
            !ee && (0, Ae.j)() && (0, Ae.s)(Ye.d.get("isTouchScreen") ? "touch" : "keyboardMouse")
          })),
          fe = () => {
            "visible" !== document.visibilityState && Ke.e.clear()
          },
          Ne = () => {
            Ke.e.clear()
          };
        document.addEventListener("visibilitychange", fe), window.addEventListener("blur", Ne), Re.h.start(), (0, nM.j)();
        const me = null;
        return () => {
          je(), le(), Me(), ae(), ne(), we(), document.removeEventListener("visibilitychange", fe), window.removeEventListener("blur", Ne), Re.h.stop(), null === me || void 0 === me || me()
        }
      }), []), (0, Ie.jsxs)("div", {
        className: "ControllerRoot",
        children: [(0, Ie.jsx)(UM, {}), (0, Ie.jsx)(bM, {}), (0, Ie.jsx)(dM, {}), (0, Ie.jsx)(qa, {}), (0, Ie.jsx)(YR, {}), (0, Ie.jsx)(fR, {}), (0, Ie.jsx)(NR, {})]
      })),
      pR = () => PR.featureFlags.useControllerSupport ? (0, Ie.jsx)(mR, {}) : null;
    var cR = je(10492),
      vR = je(11167);
    const SR = new Set(nM.g),
      hR = ee => `${vR.n}${(0,ie.j)()}/${ee}`,
      GR = ee => {
        if (!(0, vR.m)(ee)) return null;
        const [Qe, je] = ee.slice(vR.n.length).split("/");
        return (0, cR.f)(Qe) && SR.has(je) ? (0, nM.c)(Qe, je) : null
      };
    var FR = je(11169);
    const gR = () => {
        const {
          t: ee
        } = (0, Me.F)(), Qe = (0, Ae.u)(), {
          gameState: je,
          isUiHidden: le
        } = (0, Ye.n)(["gameState", "isUiHidden"]), {
          hideButtonHints: ae,
          sneakMode: Re
        } = (0, ie.q)(), [ne, re] = (0, We.useState)(FR.c);
        return (0, PM.e)(TM.n, re), Qe && !le && "inGame" === je && ne ? (0, Ie.jsxs)("div", {
          className: "PadSneakChip SmallTextBold",
          children: [!ae && (0, Ie.jsx)(hM, {
            glyph: (0, oe.g)("toggle" === Re ? "sneak" : "sneakToggle")
          }), (0, Ie.jsx)("span", {
            children: ee("controller:gameplaySneaking")
          })]
        }) : null
      },
      tR = 12,
      BR = ee => {
        let {
          trigger: Qe,
          className: je,
          children: le
        } = ee;
        const Me = (0, We.useRef)(null);
        return (0, We.useEffect)((() => {
          let ee = 0;
          const je = te(Qe, "y"),
            le = () => {
              ee = requestAnimationFrame(le);
              const ae = Me.current;
              if (!ae || null === Qe || void 0 === Qe || !Qe.isConnected) return;
              const {
                left: Re,
                top: ne
              } = function(ee, Qe, je) {
                let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                  Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const ae = ee.left + ee.width / 2,
                  Re = Math.max(tR, je.width - tR - Qe.width),
                  ne = Math.min(Math.max(ae - Qe.width / 2, tR), Re),
                  Ye = je.height - le;
                let re = 0,
                  oe = Ye;
                if (Me) {
                  const ee = Math.max(0, Me.top),
                    le = Math.min(Ye, Me.bottom);
                  le - ee >= Math.max(je.height / 2, Qe.height + 24) && (re = ee, oe = le)
                }
                const Ke = ee.top + ee.height / 2 < (re + oe) / 2 ? oe - tR - Qe.height : re + tR;
                return {
                  left: ne,
                  top: Math.max(tR, Ke)
                }
              }(Qe.getBoundingClientRect(), {
                width: ae.offsetWidth,
                height: ae.offsetHeight
              }, {
                width: window.innerWidth,
                height: window.innerHeight
              }, parseFloat(document.documentElement.style.getPropertyValue(sa)) || 0, null !== je && void 0 !== je && je.isConnected ? je.getBoundingClientRect() : null);
              ae.style.transform = `translate3d(${Math.round(Re)}px, ${Math.round(ne)}px, 0)`, ae.style.visibility = "visible"
            };
          return le(), () => {
            cancelAnimationFrame(ee)
          }
        }), [Qe]), (0, Ie.jsx)("div", {
          ref: Me,
          className: je,
          style: {
            position: "fixed",
            left: 0,
            top: 0,
            visibility: "hidden"
          },
          children: le
        })
      };
    var zR = je(1676),
      LR = je(11174),
      TR = je(1768),
      UR = je(3927),
      qR = je(11178),
      JR = je(11180);
    const WR = {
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
      CR = () => {
        const {
          t: ee
        } = (0, Me.F)(), Qe = (0, Ae.u)(), je = (0, LR.b)(), le = (0, IM.k)("_tasks"), ae = (0, IM.k)("_availableLeaderboards");
        if (!Qe) return null;
        const Re = (ee => {
          let {
            hasShop: Qe,
            hasTasksOrLeaderboards: je,
            canInvite: le
          } = ee;
          const Me = [];
          return Qe && Me.push("shop"), je && Me.push("tasks"), le && Me.push("invite"), Me.push("leave"), Me
        })({
          hasShop: je,
          hasTasksOrLeaderboards: !(!le && !ae),
          canInvite: (0, UR.b)()
        });
        return (0, Ie.jsx)("div", {
          className: "PadLobbyShortcuts",
          children: Re.map((Qe => {
            const {
              icon: je,
              labelKey: le
            } = WR[Qe], Me = "leave" === Qe ? TR.T : TR.i;
            return (0, Ie.jsx)(Me, {
              className: "PadLobbyShortcut",
              onClick: () => {
                (ee => {
                  switch (ee) {
                    case "shop":
                      return re.i.iK(JR.i), void Ye.d.set({
                        openEverythingMenuName: nj.r.SHOP
                      });
                    case "tasks":
                      return void re.i.iK("toggleMenu", "retentionFeatures");
                    case "invite":
                      return void(0, UR.e)();
                    case "leave":
                      (0, qR.c)()
                  }
                })(Qe)
              },
              children: (0, Ie.jsxs)("div", {
                className: "PadLobbyShortcutInner",
                children: [(0, Ie.jsx)(zR.e, {
                  name: je
                }), (0, Ie.jsx)("span", {
                  children: ee(le)
                })]
              })
            }, Qe)
          }))
        })
      };
    var yR = je(2342);
    const IR = we.y,
      HR = ["forward", "backward", "left", "right", "sprint"],
      sR = ee => ee.ctrlKey || ee.altKey || "Alt" === ee.key || "ArrowUp" === ee.key || "ArrowDown" === ee.key || "Tab" === ee.code || "/" === ee.key || "Slash" === ee.code;
    class bR {
      constructor() {
        this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(we.bb).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
      }
      setArmed(ee) {
        this.armed = ee
      }
      blocksGameplay() {
        return this.armed || this.consumeNextFrame
      }
      onKeyDown(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return !this.armed || Qe ? !ee.repeat && this.swallowedKeys.delete(ee.code) ? {
          swallow: !1,
          continues: !1
        } : {
          swallow: this.swallowedKeys.has(ee.code),
          continues: !1
        } : "Escape" === ee.key || ee.repeat && !this.swallowedKeys.has(ee.code) ? {
          swallow: !1,
          continues: !1
        } : je ? {
          swallow: !1,
          continues: !0
        } : (this.swallowedKeys.add(ee.code), {
          swallow: !0,
          continues: (0, Ae.i)(ee)
        })
      }
      onKeyUp(ee) {
        return this.swallowedKeys.delete(ee.code)
      }
      forgetKeys() {
        this.swallowedKeys.clear()
      }
      onPadFrame(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          le = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Me = (0, we.q)(ee.values, this.previousHeld),
          ae = null === je ? -1 : (0, we.n)(je),
          Re = ae >= 0 && Me[ae] && !this.previousHeld[ae],
          ne = Me.some(((ee, Qe) => ee && !this.previousHeld[Qe] && Qe !== ae)),
          Ye = Math.hypot(ee.leftStick.x, ee.leftStick.y) >= IR,
          re = Math.hypot(ee.rightStick.x, ee.rightStick.y) >= IR,
          oe = Ye && !this.leftStickWasPressed || re && !this.rightStickWasPressed;
        this.previousHeld = Me, this.leftStickWasPressed = Ye, this.rightStickWasPressed = re;
        let Ke = !1;
        this.consumeNextFrame && (this.consumeNextFrame = !1, Ke = !0);
        const ie = !Qe && Re && !le,
          Ae = !ie && this.armed && !Qe && (ne || oe);
        return (ie || Ae) && (this.consumeNextFrame = !0, this.consumeAfterContinue = Ae, Ke = !0), {
          continues: Ae,
          back: ie,
          consumeHeld: Ke
        }
      }
      consumeLeavesMoveStick() {
        return this.consumeAfterContinue
      }
    }
    const dR = new Set([...yR.j, ...yR.x]),
      kR = ee => ((ee, Qe, je) => {
        const le = Object.keys(Qe).filter((le => !je.has(le) && Qe[le].includes(ee)));
        return le.length > 0 && le.every((ee => HR.includes(ee)))
      })(ee, yR.r, dR),
      OR = (ee, Qe, je) => {
        const le = new bR,
          Me = ee => {
            if (!ee.isTrusted) return;
            const {
              swallow: je,
              continues: Me
            } = le.onKeyDown(ee, !(0, Ae.z)(ee) || (0, eM.f)() || (0, Yj.q)(), kR(ee.code));
            je && (ee.stopImmediatePropagation(), sR(ee) && ee.preventDefault()), Me && ((0, Ae.s)("keyboardMouse"), Qe())
          },
          ae = ee => {
            ee.isTrusted && le.onKeyUp(ee) && (ee.stopImmediatePropagation(), sR(ee) && ee.preventDefault())
          },
          ne = () => {
            le.forgetKeys()
          };
        window.addEventListener("keydown", Me, !0), window.addEventListener("keyup", ae, !0), window.addEventListener("blur", ne);
        const Ye = Re.h.onFrame((ee => {
            const Me = Ke.e.getActiveConsumerName(),
              ae = je(),
              Re = ae ? (0, oe.g)("menuBack") : null,
              ne = null !== Me && "gameplay" !== Me,
              {
                continues: Ye,
                back: re,
                consumeHeld: we
              } = le.onPadFrame(ee, ne, Re, (0, Ae.m)(ee));
            if (we) {
              const ee = (0, ie.g)().swapSticks ? "right" : "left";
              Ke.e.consumeAllHeld(le.consumeLeavesMoveStick() ? ee : null)
            }
            re ? null === ae || void 0 === ae || ae() : Ye && Qe()
          })),
          re = (0, eM.h)(`pressToContinue:${ee}`, (() => le.blocksGameplay()));
        return {
          setArmed: ee => {
            le.setArmed(ee)
          },
          dispose: () => {
            window.removeEventListener("keydown", Me, !0), window.removeEventListener("keyup", ae, !0), window.removeEventListener("blur", ne), Ye(), re()
          }
        }
      };
    var XR = je(7046),
      xR = je(5566),
      ER = je(5263),
      VR = je(10497);
    const uR = ee => {
        let {
          text: Qe
        } = ee;
        return (0, Ie.jsx)("div", {
          className: "ControllerSettingsHeading",
          children: Qe
        })
      },
      ZR = ee => {
        let {
          label: Qe,
          hint: je,
          options: le,
          value: ae,
          onChange: Re
        } = ee;
        const {
          t: ne
        } = (0, Me.F)();
        return (0, Ie.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, Ie.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: [(0, Ie.jsxs)("div", {
              className: "ControllerChoiceText",
              children: [(0, Ie.jsx)("div", {
                className: "SliderText",
                children: Qe
              }), je && (0, Ie.jsx)("div", {
                className: "ControllerSettingsHint",
                children: je
              })]
            }), (0, Ie.jsx)(ER.c, {
              options: le.map((ee => ({
                label: "label" in ee ? ee.label : ne(ee.labelKey),
                value: ee.value
              }))),
              value: ae,
              onChange: ee => {
                Re(ee.value)
              }
            })]
          })
        })
      },
      DR = ee => {
        let {
          settingKey: Qe,
          label: je,
          range: le,
          format: Me
        } = ee;
        const ae = (0, ie.q)();
        return (0, Ie.jsx)(XR.i, {
          name: je,
          min: le.min,
          max: le.max,
          step: le.step,
          padStep: le.step,
          initValue: ae[Qe],
          format: Me,
          onChange: ee => {
            (0, ie.m)({
              [Qe]: (0, VR.t)(ee, le)
            })
          }
        })
      };
    var en = je(11182),
      Qn = je(11191);
    const jn = ee => ee instanceof DOMException && ("SecurityError" === ee.name || "NotAllowedError" === ee.name),
      Mn = ee => {
        const [Qe] = [...ee.controllers].sort(((ee, Qe) => Qn.p[ee] - Qn.p[Qe]));
        return Qn.n[Qe]
      },
      an = ee => {
        (0, en.b)().allowPhoneMotion().catch((Qe => {
          ee && jn(Qe) ? ee() : console.warn("Could not enable the motion sensor", Qe)
        }))
      },
      Rn = {
        waiting: "controller:settingsGyroPhoneWaiting",
        noSensor: "controller:settingsGyroPhoneNoSensor",
        on: "controller:settingsGyroPhoneOn",
        denied: "controller:settingsGyroPhoneDenied"
      },
      nn = ee => {
        let {
          status: Qe
        } = ee;
        const {
          t: je
        } = (0, Me.F)(), [le, ae] = (0, We.useState)(null), Re = `${Qe.controllers.join(",")}|${Qe.phoneMotion}`;
        (0, We.useEffect)((() => {
          ae(null)
        }), [Re]);
        const ne = () => {
          (0, en.b)().connectController().then((ee => {
            ae(ee > 0 ? "openFailed" : null)
          })).catch((ee => {
            jn(ee) ? ae("needsClick") : console.warn("Could not connect motion controller", ee)
          }))
        };
        if (Qe.hidSupported) {
          let ee = je("controller:settingsGyroConnectHint");
          return "needsClick" === le ? ee = je("controller:settingsGyroConnectNeedsClick") : "openFailed" === le ? ee = je("controller:settingsGyroOpenFailed") : Qe.controllers.length > 0 && (ee = je("controller:settingsGyroConnected", {
            name: Mn(Qe)
          })), (0, Ie.jsx)("div", {
            className: "SettingBox ControllerChoiceSetting",
            children: (0, Ie.jsxs)("div", {
              className: "ControllerChoiceRow",
              children: [(0, Ie.jsx)("div", {
                className: "ControllerSettingsHint",
                children: ee
              }), (0, Ie.jsx)(TR.i, {
                onClick: ne,
                children: je("controller:settingsGyroConnect")
              })]
            })
          })
        }
        if ("needsPermission" === Qe.phoneMotion) return (0, Ie.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, Ie.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: ["needsTap" === le && (0, Ie.jsx)("div", {
              className: "ControllerSettingsHint",
              children: je("controller:settingsGyroAllowNeedsTap")
            }), (0, Ie.jsx)(TR.i, {
              onClick: () => {
                an((() => {
                  ae("needsTap")
                }))
              },
              children: je("controller:settingsGyroAllowMotion")
            })]
          })
        });
        const Ye = Rn[Qe.phoneMotion];
        return Ye ? (0, Ie.jsx)("div", {
          className: "ControllerSettingsHint",
          children: je(Ye)
        }) : null
      },
      Yn = () => {
        const {
          t: ee
        } = (0, Me.F)(), Qe = (0, ie.q)(), je = (0, en.e)(), le = (0, Ae.y)(), ae = !je.hidSupported && je.phoneSupported && !je.padConnected, Re = (je.hidSupported || je.phoneSupported) && !ae, ne = (0, oe.g)("pause");
        return (0, Ie.jsxs)(Ie.Fragment, {
          children: [(0, Ie.jsx)(uR, {
            text: ee("controller:settingsGyro")
          }), ae && (0, Ie.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ee("controller:settingsGyroPhoneNeedsController")
          }), !Re && !ae && (0, Ie.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ee(je.hidBlocked || je.phoneBlocked ? "controller:settingsGyroBlocked" : "controller:settingsGyroUnsupported")
          }), Re && (0, Ie.jsx)(XR.d, {
            label: ee(je.hidSupported ? "controller:settingsGyroToggle" : "controller:settingsGyroTogglePhone"),
            checked: Qe.gyroAiming,
            onClick: ee => {
              var Qe, je;
              (0, ie.m)({
                gyroAiming: ee
              });
              const le = null === (Qe = null === (je = navigator.userActivation) || void 0 === je ? void 0 : je.isActive) || void 0 === Qe || Qe;
              if (!ee || !le) return;
              const Me = (0, en.b)(),
                ae = Me.getStatus();
              ae.hidSupported ? Me.connectControllerIfNoneGranted().catch((ee => {
                console.warn("Motion controller picker unavailable", ee)
              })) : "needsPermission" === ae.phoneMotion && an()
            },
            circleInfoText: ee(je.hidSupported ? "controller:settingsGyroToggleInfo" : "controller:settingsGyroToggleInfoPhone")
          }), Re && je.hidSupported && (0, Ie.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ee("controller:settingsGyroSteamHint")
          }), Re && Qe.gyroAiming && (0, Ie.jsxs)(Ie.Fragment, {
            children: [(0, Ie.jsx)(nn, {
              status: je
            }), (0, Ie.jsx)(DR, {
              settingKey: "gyroSensitivity",
              label: ee("controller:settingsGyroSensitivity"),
              range: VR.Q,
              format: VR.J
            }), (0, Ie.jsx)(ZR, {
              label: ee("controller:settingsGyroActivation"),
              hint: "aiming" === Qe.gyroActivation && (0, Ie.jsx)(xR.d, {
                text: ee("controller:settingsGyroAimingHint", {
                  button: xR.e
                }),
                glyph: (0, oe.g)("use")
              }),
              options: VR.P,
              value: Qe.gyroActivation,
              onChange: ee => {
                (0, ie.m)({
                  gyroActivation: ee
                })
              }
            }), "button" === Qe.gyroActivation && (0, Ie.jsx)(ZR, {
              label: ee("controller:settingsGyroButton"),
              hint: ee("controller:settingsGyroButtonHint"),
              options: VR.p.filter((ee => ee !== ne || ee === Qe.gyroButton)).map((ee => ({
                label: SM(le, ee),
                value: ee
              }))),
              value: Qe.gyroButton,
              onChange: ee => {
                (0, ie.m)({
                  gyroButton: ee
                })
              }
            })]
          })]
        })
      };
    var rn = je(1987);
    const Kn = () => {
      const {
        t: ee
      } = (0, Me.F)(), Qe = (0, ie.q)(), je = (0, Ae.y)();
      return (0, Ie.jsxs)(Ie.Fragment, {
        children: [(0, Ie.jsx)(uR, {
          text: ee("controller:settingsAccessibility")
        }), (0, Ie.jsx)(XR.d, {
          label: ee("controller:settingsSwapConfirmBack"),
          checked: (0, oe.H)(Qe.swapConfirmBack, je),
          onClick: ee => {
            (0, ie.m)({
              swapConfirmBack: ee === (0, oe.H)(null, je) ? null : ee
            }), rn.h.showMessage({
              translationKey: "controller:settingsSwapToast"
            })
          },
          circleInfoText: ee("controller:settingsSwapConfirmBackInfo")
        }), (0, Ie.jsx)(ZR, {
          label: ee("controller:settingsButtonRepeat"),
          hint: ee("controller:settingsButtonRepeatHint"),
          options: VR.o,
          value: Qe.buttonRepeat,
          onChange: ee => {
            (0, ie.m)({
              buttonRepeat: ee
            })
          }
        }), (0, Ie.jsx)(ZR, {
          label: ee("controller:settingsTapHoldTime"),
          hint: ee("controller:settingsTapHoldTimeHint"),
          options: VR.nb,
          value: Qe.tapHoldTime,
          onChange: ee => {
            (0, ie.m)({
              tapHoldTime: ee
            })
          }
        }), (0, Ie.jsx)(ZR, {
          label: ee("controller:settingsEmoteButton"),
          hint: ee("wheel" === Qe.emoteButton ? "controller:settingsEmoteButtonWheelHint" : "controller:settingsEmoteButtonTapHoldHint"),
          options: VR.D,
          value: Qe.emoteButton,
          onChange: ee => {
            (0, ie.m)({
              emoteButton: ee
            })
          }
        }), (0, Ie.jsx)(ZR, {
          label: ee("controller:settingsAttackMode"),
          hint: ee("toggle" === Qe.attackMode ? "controller:settingsAttackToggleHint" : "controller:settingsAttackHoldHint"),
          options: VR.k,
          value: Qe.attackMode,
          onChange: ee => {
            (0, ie.m)({
              attackMode: ee
            })
          }
        }), (0, Ie.jsx)(XR.d, {
          label: ee("controller:settingsLargePointer"),
          checked: Qe.largePointer,
          onClick: ee => {
            (0, ie.m)({
              largePointer: ee
            })
          },
          circleInfoText: ee("controller:settingsLargePointerInfo")
        })]
      })
    };
    var An = je(11194);
    const wn = new class {
        constructor(ee) {
          this.router = ee, this.current = null
        }
        claim(ee, Qe) {
          const je = this.current;
          je && (this.current = null, je.release(), je.onTakenOver());
          const le = this.router.register({
              ...ee,
              name: "capture"
            }),
            Me = {
              release: le,
              onTakenOver: Qe
            };
          return this.current = Me, () => {
            this.current === Me && (this.current = null), le()
          }
        }
      }(Ke.e),
      fn = ee => {
        (0, We.useEffect)((() => {
          if (!ee) return;
          const Qe = ee();
          let je = !1;
          const le = () => {
              je || (je = !0, Qe.onEnd())
            },
            Me = wn.claim({
              isActive: () => !je,
              onFrame: ee => {
                Qe.onFrame(ee, le)
              }
            }, le),
            ae = void 0 === Qe.timeoutMs ? void 0 : window.setTimeout(le, Qe.timeoutMs),
            Re = ee => {
              "Escape" === ee.key && (ee.preventDefault(), ee.stopPropagation(), le())
            };
          return window.addEventListener("keydown", Re, !0), () => {
            je = !0, Me(), window.clearTimeout(ae), window.removeEventListener("keydown", Re, !0)
          }
        }), [ee])
      },
      Nn = ee => {
        let {
          row: Qe,
          capturing: je,
          onCapture: le,
          holdFillRef: ae,
          onRebind: Re,
          swapped: ne
        } = ee;
        const {
          t: Ye
        } = (0, Me.F)();
        if ("fixed" === Qe.kind) return (0, Ie.jsx)("div", {
          className: "ControlRow PadControlRow PadControlRowFixed",
          children: (0, Ie.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, Ie.jsx)("div", {
              className: "ControlName",
              children: Ye(Qe.labelKey)
            }), (0, Ie.jsx)("div", {
              className: "ControlBindingsContainer",
              children: (0, Ie.jsx)("div", {
                className: "ControlBindingsList",
                children: (0, Ie.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  children: (0, Ie.jsx)(hM, {
                    glyph: "move" === Qe.stick ? (0, oe.s)() : (0, oe.r)()
                  })
                })
              })
            })]
          })
        });
        const {
          action: re
        } = Qe, Ke = (0, oe.g)(re), ie = (0, oe.k)(re), Ae = Ke !== ie && (0, oe.c)(re, ie);
        return (0, Ie.jsxs)("div", {
          className: ye()("ControlRow PadControlRow", {
            Capturing: je
          }),
          children: [(0, Ie.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, Ie.jsx)("div", {
              className: "ControlName",
              children: Ye(VR.g[re])
            }), (0, Ie.jsxs)("div", {
              className: "ControlBindingsContainer",
              children: [!je && (0, Ie.jsxs)("div", {
                className: "ControlBindingsList",
                children: [(0, Ie.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    le(re)
                  },
                  children: (0, Ie.jsx)(hM, {
                    glyph: Ke
                  })
                }), Ae && (0, Ie.jsx)("div", {
                  className: "ControlBinding PadBindingReset",
                  title: Ye("controller:settingsReset"),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    Re(re, ie)
                  },
                  children: (0, Ie.jsx)(zR.e, {
                    name: "arrows-rotate"
                  })
                })]
              }), je && (0, Ie.jsxs)("div", {
                className: "ControlBindingAddInput",
                children: [(0, Ie.jsxs)("div", {
                  className: "PadCaptureBox",
                  children: [(0, Ie.jsx)("span", {
                    children: Ye("controller:settingsCapturePrompt")
                  }), (0, Ie.jsx)("div", {
                    ref: ae,
                    className: "PadCaptureHoldFill"
                  })]
                }), (0, Ie.jsx)("div", {
                  className: "ControlBindingAddCancel",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    le(null)
                  },
                  children: "\xd7"
                })]
              }), je && (0, Ie.jsx)("div", {
                className: "PadCaptureHint",
                children: (0, Ie.jsx)(xR.d, {
                  text: Ye((0, oe.c)(re, (0, oe.g)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
                    button: xR.e
                  }),
                  glyph: (0, oe.g)("menuBack")
                })
              })]
            })]
          }), ne.map((ee => (0, Ie.jsx)("div", {
            className: "ControlRowWarning PadSwapNotice",
            children: (0, Ie.jsx)(xR.d, {
              text: Ye("controller:settingsSwapNotice", {
                action: Ye(VR.g[ee]),
                button: xR.e
              }),
              glyph: (0, oe.g)(ee)
            })
          }, ee))), je && (0, Ie.jsx)("div", {
            className: "PadCaptureTimer",
            style: {
              animationDuration: `${VR.s}ms`
            }
          })]
        })
      },
      Pn = [],
      mn = ee => {
        let {
          layoutSetting: Qe
        } = ee;
        const {
          t: je
        } = (0, Me.F)(), le = (0, ie.q)();
        (0, Ae.y)();
        const ae = (0, We.useRef)(null),
          [Re, ne] = (0, We.useState)(null),
          Ye = (0, We.useCallback)(((ee, Qe) => {
            const je = (0, ie.g)().bindings;
            (0, oe.C)(ee, Qe);
            const le = (0, oe.v)(je, ee);
            ne(le.length > 0 ? {
              action: ee,
              swapped: le
            } : null)
          }), []),
          [re, fe] = ((ee, Qe) => {
            const [je, le] = (0, We.useState)(null), Me = (0, We.useMemo)((() => je ? () => {
              const Me = (0, oe.g)("menuBack"),
                ae = new VR.c(Me, (0, oe.g)("menuConfirm"), (ee => (0, oe.c)(je, ee)));
              return {
                onFrame: (le, Re) => {
                  var ne;
                  const Ye = le.frame.timestampMs,
                    re = ae.update({
                      ...le,
                      isDown: ee => (0, we.K)(le.frame.values, ee)
                    }, Ye);
                  null === (ne = ee.current) || void 0 === ne || ne.style.setProperty("width", 100 * ae.getBindHoldProgress(Ye) + "%"), re && ("bind" === re.kind ? (Ke.e.consumeButton(re.button), Qe(je, re.button)) : Ke.e.consumeButton(Me), Re())
                },
                onEnd: () => {
                  le(null)
                },
                timeoutMs: VR.s
              }
            } : null), [je, ee, Qe]);
            return fn(Me), [je, le]
          })(ae, Ye),
          Ne = ee => {
            ee && ne(null), fe(ee)
          };
        (0, We.useEffect)((() => {
          if (!Re) return;
          const ee = window.setTimeout((() => {
            ne(null)
          }), VR.lb);
          return () => {
            window.clearTimeout(ee)
          }
        }), [Re]);
        const Pe = !le.swapSticks && 0 === Object.keys(le.bindings).length;
        return (0, Ie.jsxs)("div", {
          className: "ControlsContainer PadControlsContainer",
          children: [(0, Ie.jsx)("div", {
            className: "SliderText",
            children: je("controller:settingsRemap")
          }), (0, Ie.jsx)("div", {
            className: "ControllerSettingsHint",
            children: je("controller:settingsRemapHint")
          }), (0, Ie.jsx)(TR.T, {
            className: "ResetBindingsButton PadResetAllButton",
            disabled: Pe,
            onClick: () => {
              Ne(null), ne(null), (0, oe.G)()
            },
            children: je("controller:settingsResetAll")
          }), Qe, VR.eb.map(((ee, Qe) => (0, Ie.jsx)(An.e, {
            title: je(ee.titleKey),
            defaultOpen: 0 === Qe,
            children: ee.rows.map((ee => (0, Ie.jsx)(Nn, {
              row: ee,
              capturing: "action" === ee.kind && ee.action === re,
              onCapture: Ne,
              holdFillRef: ae,
              onRebind: Ye,
              swapped: "action" === ee.kind && (null === Re || void 0 === Re ? void 0 : Re.action) === ee.action ? Re.swapped : Pn
            }, "action" === ee.kind ? ee.action : ee.labelKey)))
          }, ee.titleKey)))]
        })
      },
      pn = ee => {
        let {
          deadzone: Qe,
          dotRef: je,
          labelKey: le
        } = ee;
        const {
          t: ae
        } = (0, Me.F)();
        return (0, Ie.jsxs)("div", {
          className: "ControllerTesterStick",
          children: [(0, Ie.jsxs)("div", {
            className: "ControllerTesterStickCircle",
            children: [(0, Ie.jsx)("div", {
              className: "ControllerTesterDeadzone",
              style: {
                width: 100 * Qe + "%",
                height: 100 * Qe + "%"
              }
            }), (0, Ie.jsx)("div", {
              ref: je,
              className: "ControllerTesterDot"
            })]
          }), (0, Ie.jsx)("div", {
            className: "ControllerTesterStickLabel",
            children: ae(le)
          })]
        })
      },
      cn = (ee, Qe, je, le) => {
        var Me;
        ee && (ee.style.left = 50 + 50 * Math.max(-1, Math.min(1, Qe.x)) + "%", ee.style.top = 50 + 50 * Math.max(-1, Math.min(1, Qe.y)) + "%", null === (Me = ee.parentElement) || void 0 === Me || Me.classList.toggle("Active", le || Math.hypot(Qe.x, Qe.y) > je))
      },
      vn = ee => {
        const Qe = {
            deadzone: ee.moveDeadzone,
            labelKey: "controller:settingsActionMove"
          },
          je = {
            deadzone: ee.lookDeadzone,
            labelKey: "controller:settingsActionLook"
          };
        return ee.swapSticks ? {
          left: je,
          right: Qe
        } : {
          left: Qe,
          right: je
        }
      },
      Sn = () => {
        const {
          t: ee
        } = (0, Me.F)(), Qe = (() => {
          const [ee, Qe] = (0, We.useState)((() => Re.h.getActivePad()));
          return (0, PM.e)(Re.e, (() => {
            Qe(Re.h.getActivePad())
          })), ee
        })(), je = vn((0, ie.q)()), le = (0, We.useRef)(null), ae = (0, We.useRef)(null), ne = (0, We.useRef)([]), Ye = (0, We.useRef)(null), re = (0, We.useRef)(null), [Ae, fe] = (ee => {
          const [Qe, je] = (0, We.useState)(!1), le = (0, We.useMemo)((() => Qe ? () => {
            const Qe = (0, oe.g)("menuBack"),
              le = new VR.d;
            return {
              onFrame: (je, Me) => {
                var ae;
                const Re = le.update({
                  pressed: je.wasPressed(Qe),
                  held: je.isHeld(Qe)
                }, je.frame.timestampMs);
                null === (ae = ee.current) || void 0 === ae || ae.style.setProperty("width", 100 * Re + "%"), Re >= 1 && (Ke.e.consumeButton(Qe), Me())
              },
              onEnd: () => {
                je(!1)
              }
            }
          } : null), [Qe, ee]);
          return fn(le), [Qe, je]
        })(ae);
        (0, We.useEffect)((() => {
          const ee = ee => {
            for (const je of we.cb) {
              const Qe = (0, we.n)(je),
                le = ne.current[Qe];
              if (!le) continue;
              const Me = ee.values[Qe];
              le.classList.toggle("Pressed", Me >= we.y), (0, we.O)(Qe) && le.style.setProperty("--trigger-fill", `${Math.round(100*Me)}%`)
            }
            const Qe = vn((0, ie.g)());
            cn(Ye.current, ee.leftStick, Qe.left.deadzone, ee.values[(0, we.n)("LS")] >= we.y), cn(re.current, ee.rightStick, Qe.right.deadzone, ee.values[(0, we.n)("RS")] >= we.y)
          };
          return Qe || ee((0, we.w)()), Re.h.onFrame(ee)
        }), [Qe]), (0, We.useEffect)((() => {
          Qe || fe(!1)
        }), [Qe, fe]), (0, We.useEffect)((() => {
          var ee;
          Ae && (null === (ee = le.current) || void 0 === ee || ee.scrollIntoView({
            block: "nearest"
          }))
        }), [Ae]);
        const Ne = VR.$.find((ee => ee.value === (null === Qe || void 0 === Qe ? void 0 : Qe.family)));
        return (0, Ie.jsxs)("div", {
          ref: le,
          className: ye()("SettingBox ControllerTester", {
            Testing: Ae
          }),
          children: [(0, Ie.jsxs)("div", {
            className: "ControllerTesterHeader",
            children: [(0, Ie.jsxs)("div", {
              className: "ControllerTesterInfo",
              children: [Qe && (0, Ie.jsx)("div", {
                children: ee("controller:settingsTesterFamily", {
                  family: Ne ? ee(Ne.labelKey) : Qe.family
                })
              }), Qe && (0, Ie.jsx)("div", {
                className: "ControllerTesterPadId",
                children: Qe.id
              }), !Qe && (0, Ie.jsx)("div", {
                children: ee("controller:settingsTesterNoPad")
              })]
            }), (Qe || Ae) && (0, Ie.jsx)(TR.i, {
              className: "ControllerTesterToggle",
              onClick: () => {
                fe(!Ae)
              },
              children: ee(Ae ? "controller:settingsTesterStop" : "controller:settingsTesterStart")
            })]
          }), Qe && !Ae && (0, Ie.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ee("controller:settingsTesterHint")
          }), Ae && (0, Ie.jsxs)("div", {
            className: "ControllerTesterBanner",
            children: [(0, Ie.jsx)(xR.d, {
              text: ee("controller:settingsTesterTesting", {
                button: xR.e
              }),
              glyph: (0, oe.g)("menuBack")
            }), (0, Ie.jsx)("div", {
              ref: ae,
              className: "ControllerTesterExitFill"
            })]
          }), (0, Ie.jsxs)("div", {
            className: "ControllerTesterBody",
            children: [(0, Ie.jsx)(pn, {
              deadzone: je.left.deadzone,
              dotRef: Ye,
              labelKey: je.left.labelKey
            }), (0, Ie.jsx)("div", {
              className: "ControllerTesterButtons",
              children: we.cb.map((ee => {
                const je = (0, we.n)(ee);
                return (0, Ie.jsx)("div", {
                  ref: ee => {
                    ne.current[je] = ee
                  },
                  className: (0, we.O)(je) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
                  children: (0, Ie.jsx)(hM, {
                    glyph: ee,
                    family: null === Qe || void 0 === Qe ? void 0 : Qe.family
                  })
                }, ee)
              }))
            }), (0, Ie.jsx)(pn, {
              deadzone: je.right.deadzone,
              dotRef: re,
              labelKey: je.right.labelKey
            })]
          })]
        })
      },
      hn = (0, We.memo)((function() {
        const {
          t: ee
        } = (0, Me.F)(), Qe = (0, ie.q)(), [je, le] = (0, We.useState)(!1);
        return (0, We.useEffect)((() => {
          if (!je) return;
          const ee = window.setTimeout((() => {
            le(!1)
          }), VR.lb);
          return () => {
            window.clearTimeout(ee)
          }
        }), [je]), (0, Ie.jsxs)("div", {
          className: "SettingsMenuRightInner ControllerCategory",
          children: [(0, Ie.jsx)(uR, {
            text: ee("controller:settingsLook")
          }), (0, Ie.jsx)(DR, {
            settingKey: "lookSensitivityX",
            label: ee("controller:settingsLookSensitivityX"),
            range: VR.ib,
            format: VR.M
          }), (0, Ie.jsx)(DR, {
            settingKey: "lookSensitivityY",
            label: ee("controller:settingsLookSensitivityY"),
            range: VR.ib,
            format: VR.M
          }), (0, Ie.jsx)(DR, {
            settingKey: "aimLookSensitivity",
            label: ee("controller:settingsAimLookSensitivity"),
            range: VR.i,
            format: VR.M
          }), (0, Ie.jsx)(ZR, {
            label: ee("controller:settingsLookCurve"),
            hint: ee("controller:settingsLookCurveHint"),
            options: VR.Y,
            value: Qe.lookCurve,
            onChange: ee => {
              (0, ie.m)({
                lookCurve: ee
              })
            }
          }), (0, Ie.jsx)(XR.d, {
            label: ee("controller:settingsInvertLookX"),
            checked: Qe.invertLookX,
            onClick: ee => {
              (0, ie.m)({
                invertLookX: ee
              })
            }
          }), (0, Ie.jsx)(XR.d, {
            label: ee("controller:settingsInvertLookY"),
            checked: Qe.invertLookY,
            onClick: ee => {
              (0, ie.m)({
                invertLookY: ee
              })
            }
          }), (0, Ie.jsx)(DR, {
            settingKey: "lookDeadzone",
            label: ee("controller:settingsLookDeadzone"),
            range: VR.B,
            format: VR.G
          }), (0, Ie.jsx)(Yn, {}), (0, Ie.jsx)(uR, {
            text: ee("controller:settingsMovement")
          }), (0, Ie.jsx)(DR, {
            settingKey: "moveDeadzone",
            label: ee("controller:settingsMoveDeadzone"),
            range: VR.B,
            format: VR.G
          }), (0, Ie.jsx)(XR.d, {
            label: ee("controller:settingsAutoSprint"),
            checked: Qe.autoSprint,
            onClick: ee => {
              (0, ie.m)({
                autoSprint: ee
              })
            },
            circleInfoText: ee("controller:settingsAutoSprintInfo")
          }), (0, Ie.jsx)(ZR, {
            label: ee("controller:settingsSneak"),
            options: VR.jb,
            value: Qe.sneakMode,
            onChange: ee => {
              (0, ie.m)({
                sneakMode: ee
              })
            }
          }), (0, Ie.jsx)(uR, {
            text: ee("controller:settingsButtons")
          }), (0, Ie.jsx)(ZR, {
            label: ee("controller:settingsPromptFamily"),
            options: VR.$,
            value: Qe.promptFamily,
            onChange: ee => {
              (0, ie.m)({
                promptFamily: ee
              })
            }
          }), (0, Ie.jsx)(XR.d, {
            label: ee("controller:settingsHideButtonHints"),
            checked: Qe.hideButtonHints,
            onClick: ee => {
              (0, ie.m)({
                hideButtonHints: ee
              })
            }
          }), (0, Ie.jsx)(XR.d, {
            label: ee("controller:settingsVibration"),
            checked: Qe.vibration,
            onClick: ee => {
              (0, ie.m)({
                vibration: ee
              }), ee && RM("preview")
            }
          }), (0, Ie.jsx)(DR, {
            settingKey: "cursorSpeed",
            label: ee("controller:settingsCursorSpeed"),
            range: VR.x,
            format: VR.M
          }), (0, Ie.jsx)(XR.d, {
            label: ee("controller:settingsCursorMagnetism"),
            checked: Qe.cursorMagnetism,
            onClick: ee => {
              (0, ie.m)({
                cursorMagnetism: ee
              })
            }
          }), (0, Ie.jsx)(XR.d, {
            label: ee("controller:settingsMenuBackToCategories"),
            checked: Qe.menuBackToCategories,
            onClick: ee => {
              (0, ie.m)({
                menuBackToCategories: ee
              })
            }
          }), (0, Ie.jsx)(mn, {
            layoutSetting: (0, Ie.jsxs)(Ie.Fragment, {
              children: [oe.d.map((je => (0, Ie.jsx)(XR.d, {
                label: ee(VR.S[je]),
                checked: (0, oe.A)(je, Qe),
                onClick: ee => {
                  le(!(0, oe.I)(je, ee))
                }
              }, je))), je && (0, Ie.jsx)("div", {
                className: "PadLayoutRefusedNotice",
                role: "status",
                children: ee("controller:settingsLayoutRefusedToast")
              })]
            })
          }), (0, Ie.jsx)(Kn, {}), (0, Ie.jsx)(uR, {
            text: ee("controller:settingsAlternatives")
          }), (0, Ie.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ee("controller:settingsAlternativesHint")
          }), (0, Ie.jsx)(ZR, {
            label: ee("controller:settingsMenuNavigation"),
            hint: ee("controller:settingsMenuNavigationHint"),
            options: VR._,
            value: Qe.menuNavigation,
            onChange: ee => {
              (0, ie.m)({
                menuNavigation: ee
              })
            }
          }), (0, Ie.jsx)(ZR, {
            label: ee("controller:settingsInventoryNavigation"),
            hint: ee("controller:settingsInventoryNavigationHint"),
            options: VR.R,
            value: Qe.inventoryNavigation,
            onChange: ee => {
              (0, ie.m)({
                inventoryNavigation: ee
              })
            }
          }), (0, Ie.jsx)(ZR, {
            label: ee("controller:settingsQuickChat"),
            hint: ee("controller:settingsQuickChatHint"),
            options: VR.bb,
            value: Qe.quickChat,
            onChange: ee => {
              (0, ie.m)({
                quickChat: ee
              })
            }
          }), (0, Ie.jsx)(ZR, {
            label: ee("controller:settingsLeaderboardButton"),
            hint: ee("controller:settingsLeaderboardButtonHint"),
            options: VR.U,
            value: Qe.leaderboardButton,
            onChange: ee => {
              (0, ie.m)({
                leaderboardButton: ee
              })
            }
          }), (0, Ie.jsx)(uR, {
            text: ee("controller:settingsTester")
          }), (0, Ie.jsx)(Sn, {})]
        })
      }));
    (0, Me.c)(le);
    for (const Bn of (0, ae.r)()) Bn.connected ? Re.h.handleConnectionEvent(Bn) : Re.h.handleDisconnectionEvent(Bn);
    const Gn = () => null !== Re.h.getActivePad(),
      Fn = () => Mj.getState(),
      gn = () => Mj.isSteppingSlots(),
      tn = (ee, Qe) => {
        const je = Dl.getFocused();
        Dl.isActive() && je && ee.contains(je) && Dl.setFocus(Qe, {
          scroll: !1
        })
      }
  },
  10465: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Ye,
      e: () => re
    });
    var le = je(1743),
      Me = je(1735);
    const ae = {
        "054c": "playstation",
        "057e": "nintendo"
      },
      Re = "28de",
      ne = new Set(["1205"]),
      Ye = (ee, Qe) => {
        const je = (0, le.e)(ee);
        if ((null === je || void 0 === je ? void 0 : je.vendor) === Re) return ne.has(je.product) ? "steamdeck" : "xbox";
        if (je && ae[je.vendor]) return ae[je.vendor];
        if ((0, Me.d)(ee)) return "nintendo";
        const Ye = `${ee} ${null!==Qe&&void 0!==Qe?Qe:""}`.toLowerCase();
        return /dualsense|dualshock|playstation|sony/.test(Ye) ? "playstation" : /nintendo|switch|joy-con|pro controller/.test(Ye) ? "nintendo" : /steam deck/.test(Ye) ? "steamdeck" : "xbox"
      },
      re = ee => {
        var Qe;
        return (null === (Qe = (0, le.e)(ee)) || void 0 === Qe ? void 0 : Qe.vendor) === Re
      }
  },
  10508: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => re,
      i: () => ne
    });
    var le = je(10462);
    const Me = ["capture", "keyboard", "wheel", "inventory", "cursor", "focus", "gameplay"],
      ae = new Set(["capture", "gameplay"]),
      Re = ["Up", "Down", "Left", "Right"],
      ne = ee => Re.includes(ee),
      Ye = .25;
    const re = new class {
      constructor() {
        this.consumers = new Map, this.activeName = null, this.held = new Array(le.bb).fill(!1), this.previousHeld = new Array(le.bb).fill(!1), this.consumedButtons = new Array(le.bb).fill(!1), this.suppressedReleases = new Array(le.bb).fill(!1), this.wakeOwned = new Array(le.bb).fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.peek = null, this.lastFrame = (0, le.w)()
      }
      register(ee) {
        return this.consumers.has(ee.name) && console.warn(`Controller consumer "${ee.name}" registered twice; the newer one replaces it.`), this.consumers.set(ee.name, ee), () => {
          var Qe;
          this.consumers.get(ee.name) === ee && (this.activeName === ee.name ? (this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()) : (null === (Qe = this.peek) || void 0 === Qe ? void 0 : Qe.over) === ee.name && (this.peek = null), this.consumers.delete(ee.name))
        }
      }
      getActiveConsumerName() {
        return this.activeName
      }
      isButtonHeld(ee) {
        return this.held[(0, le.n)(ee)]
      }
      getLastFrame() {
        return this.lastFrame
      }
      clear() {
        this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()
      }
      reset() {
        this.deactivateCurrent(), this.activeName = null, this.held = new Array(le.bb).fill(!1), this.previousHeld = new Array(le.bb).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.lastFrame = (0, le.w)()
      }
      dispatch(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.lastFrame = ee, this.previousHeld = this.held, this.held = (0, le.q)(ee.values, this.previousHeld);
        for (let ae = 0; ae < le.bb; ae++) this.suppressedReleases[ae] = !this.held[ae] && this.consumedButtons[ae], this.held[ae] || (this.consumedButtons[ae] = !1), this.wakeOwned[ae] && (this.held[ae] ? (this.consumedButtons[ae] = !0, this.wakeOwned[ae] = !1) : ee.values[ae] < le._ && (this.wakeOwned[ae] = !1));
        Math.hypot(ee.leftStick.x, ee.leftStick.y) < Ye && (this.leftStickConsumed = !1), Math.hypot(ee.rightStick.x, ee.rightStick.y) < Ye && (this.rightStickConsumed = !1);
        const Me = this.pickActive();
        if ((null === Me || void 0 === Me ? void 0 : Me.name) !== this.activeName) {
          var Re, ne, re, oe, Ke, ie;
          const ee = this.activeName,
            Qe = {
              left: !this.leftStickConsumed,
              right: !this.rightStickConsumed
            },
            je = null !== (Re = null === Me || void 0 === Me || null === (ne = Me.peek) || void 0 === ne ? void 0 : ne.call(Me)) && void 0 !== Re ? Re : null,
            ae = null === ee && !!je && !(null === (re = this.consumers.get(je.over)) || void 0 === re || !re.onPeekFrame),
            Ye = je && (je.over === ee || ae) ? je : null,
            Ae = null !== this.peek && this.peek.over === (null === Me || void 0 === Me ? void 0 : Me.name) ? this.peek : null;
          this.deactivateCurrent(null !== Ye, null !== Ae), this.activeName = null !== (oe = null === Me || void 0 === Me ? void 0 : Me.name) && void 0 !== oe ? oe : null, null === ee || this.handOffPending || this.consumeAllHeld();
          const we = null === (Ke = null !== Ye && void 0 !== Ye ? Ye : Ae) || void 0 === Ke ? void 0 : Ke.stick;
          "left" === we && Qe.left ? this.leftStickConsumed = !1 : "right" === we && Qe.right && (this.rightStickConsumed = !1), this.peek = Ye, Me || null === ee ? Me && (null === (ie = this.idleResume) || void 0 === ie ? void 0 : ie.name) === Me.name && (this.idleResume.left && (this.leftStickConsumed = !1), this.idleResume.right && (this.rightStickConsumed = !1)) : this.idleResume = {
            name: ee,
            left: Qe.left && this.leftStickConsumed,
            right: Qe.right && this.rightStickConsumed
          }, Me && (this.idleResume = null);
          for (let Me = 0; Me < le.bb; Me++) this.previousHeld[Me] && !this.held[Me] && (this.suppressedReleases[Me] = !0)
        }
        var Ae, we;
        (this.handOffPending = !1, Me) && (je && !ae.has(Me.name) && this.consumeWakePress(Me), Me.onFrame(this.buildInput(ee, Qe, je)), this.peek && (null === (Ae = this.consumers.get(this.peek.over)) || void 0 === Ae || null === (we = Ae.onPeekFrame) || void 0 === we || we.call(Ae, this.buildInput(ee, Qe, !1, this.peek.stick))))
      }
      consumeWakePress(ee) {
        for (let Me = 0; Me < le.bb; Me++) {
          var Qe, je;
          const ae = le.cb[Me];
          (null !== (Qe = null === (je = ee.wakePressActs) || void 0 === je ? void 0 : je.call(ee, ae)) && void 0 !== Qe ? Qe : Re.includes(ae)) || (this.held[Me] ? this.consumedButtons[Me] = !0 : this.lastFrame.values[Me] >= le.W && (this.wakeOwned[Me] = !0))
        }
      }
      pickActive() {
        for (const ee of Me) {
          const Qe = this.consumers.get(ee);
          if (Qe && Qe.isActive()) return Qe
        }
        return null
      }
      deactivateCurrent() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var je, le, Me, ae;
        this.activeName && (null === (je = this.consumers.get(this.activeName)) || void 0 === je || null === (le = je.onDeactivate) || void 0 === le || le.call(je, ee));
        this.peek && !Qe && (null === (Me = this.consumers.get(this.peek.over)) || void 0 === Me || null === (ae = Me.onDeactivate) || void 0 === ae || ae.call(Me, !1));
        this.peek = null
      }
      consumeAllHeld() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.idleResume = null;
        for (let Me = 0; Me < le.bb; Me++) this.held[Me] && (this.consumedButtons[Me] = !0);
        const {
          leftStick: Qe,
          rightStick: je
        } = this.lastFrame;
        this.leftStickConsumed = "left" !== ee && (this.leftStickConsumed || Math.hypot(Qe.x, Qe.y) >= Ye), this.rightStickConsumed = "right" !== ee && (this.rightStickConsumed || Math.hypot(je.x, je.y) >= Ye)
      }
      handOffHeldInput() {
        this.handOffPending = !0
      }
      consumeButton(ee) {
        const Qe = (0, le.n)(ee);
        this.held[Qe] && (this.consumedButtons[Qe] = !0)
      }
      buildInput(ee, Qe, je, Me) {
        const ae = this.held,
          Re = this.previousHeld,
          ne = Me ? new Array(le.bb).fill(!0) : [...this.consumedButtons],
          Ye = Me ? ne : [...this.suppressedReleases],
          re = !this.leftStickConsumed && (!Me || "left" === Me),
          oe = !this.rightStickConsumed && (!Me || "right" === Me);
        return {
          frame: ee,
          dtMs: Qe,
          isHeld: ee => {
            const Qe = (0, le.n)(ee);
            return ae[Qe] && !ne[Qe]
          },
          wasPressed: ee => {
            const Qe = (0, le.n)(ee);
            return ae[Qe] && !Re[Qe] && !ne[Qe]
          },
          wasReleased: ee => {
            const Qe = (0, le.n)(ee);
            return !ae[Qe] && Re[Qe] && !Ye[Qe]
          },
          value: Qe => {
            const je = (0, le.n)(Qe);
            return ne[je] ? 0 : ee.values[je]
          },
          leftStick: re ? ee.leftStick : {
            x: 0,
            y: 0
          },
          rightStick: oe ? ee.rightStick : {
            x: 0,
            y: 0
          },
          wokeDevice: je
        }
      }
    }
  },
  10487: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ie.f,
      e: () => ie.j,
      g: () => te,
      j: () => Be,
      m: () => ze,
      q: () => Le
    });
    var le = je(69),
      Me = je(1075),
      ae = je(28),
      Re = je(1765),
      ne = je(42),
      Ye = je(10492),
      re = je(10462),
      oe = je(10482),
      Ke = je(10455),
      ie = je(2375),
      Ae = je(10497);
    const we = {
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
      fe = "controllerSettings",
      Ne = ["bindings", "promptFamily", "hideButtonHints", "swapSticks", "swapConfirmBack", "leaderboardButton"],
      Pe = ["auto", ...Ye.c],
      me = ee => Qe => "number" === typeof Qe && Number.isFinite(Qe) ? (0, Ae.t)(Qe, ee) : void 0,
      pe = ee => "boolean" === typeof ee ? ee : void 0,
      ce = ee => Qe => (0, Me.g)(ee, Qe) ? Qe : void 0,
      ve = {
        lookSensitivityX: me(Ae.ib),
        lookSensitivityY: me(Ae.ib),
        aimLookSensitivity: me(Ae.i),
        invertLookX: pe,
        invertLookY: pe,
        lookCurve: ce(re.S),
        lookDeadzone: me(Ae.B),
        moveDeadzone: me(Ae.B),
        swapSticks: pe,
        autoSprint: pe,
        sneakMode: ce(["toggle", "hold"]),
        tapHoldTime: ce(["short", "medium", "long"]),
        attackMode: ce(["hold", "toggle"]),
        promptFamily: ce(Pe),
        hideButtonHints: pe,
        vibration: pe,
        cursorSpeed: me(Ae.x),
        cursorMagnetism: pe,
        buttonRepeat: ce(re.o),
        largePointer: pe,
        menuBackToCategories: pe,
        swapConfirmBack: pe,
        menuNavigation: ce(["hybrid", "focus", "cursor"]),
        inventoryNavigation: ce(["hybrid", "slot", "cursor"]),
        quickChat: ce(["wheel", "off"]),
        leaderboardButton: ce(["shop", "leaderboard"]),
        gyroAiming: pe,
        gyroSensitivity: me(Ae.Q),
        gyroActivation: ce(["always", "aiming", "button"]),
        gyroButton: ce(re.cb),
        emoteButton: ce(["tapHold", "wheel"])
      },
      Se = [{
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
      he = ee => {
        const Qe = {};
        if ("object" !== typeof ee || null === ee) return Qe;
        for (const [je, le] of Object.entries(ee)) Object.prototype.hasOwnProperty.call(oe.j, je) && (0, Me.g)(re.cb, le) && (Qe[je] = le);
        return Qe
      },
      Ge = ee => {
        const Qe = {};
        for (const je of Object.keys(we))("bindings" === je ? Object.keys(ee.bindings).length > 0 : ee[je] !== we[je]) && (Qe[je] = ee[je]);
        0 !== Object.keys(Qe).length ? ne.i.setItem(fe, Qe) : ne.i.removeItem(fe)
      };
    let Fe = (() => {
        const ee = ne.i.getItem(fe),
          Qe = (ee => {
            const Qe = "object" === typeof ee && null !== ee ? ee : {},
              je = {
                ...we,
                bindings: he(Qe.bindings)
              };
            for (const Me of Object.keys(ve)) {
              const ee = ve[Me](Qe[Me]);
              void 0 !== ee && (je[Me] = ee)
            }
            const le = Object.keys(Qe).filter((ee => !!Object.prototype.hasOwnProperty.call(we, ee) && ("bindings" === ee ? "object" !== typeof Qe.bindings || null === Qe.bindings || Object.keys(Qe.bindings).length !== Object.keys(je.bindings).length : je[ee] !== Qe[ee])));
            return le.length > 0 && console.warn(`Stored controller settings had invalid values, replaced with defaults: ${le.join(", ")}`), je
          })(ee);
        return null !== ee && void 0 !== ee && Ge(Qe), Qe
      })(),
      ge = {
        ...Fe,
        ...(() => {
          if ("undefined" === typeof window) return {};
          const ee = {},
            Qe = new URLSearchParams(window.location.search);
          for (const {
              param: je,
              key: le
            }
            of Se) {
            const Me = ve[le](Qe.get(je));
            void 0 !== Me && (ee[le] = Me)
          }
          return ee
        })()
      };
    const te = () => ge,
      Be = () => {
        var ee, Qe;
        const je = te().promptFamily;
        return "auto" !== je ? je : null !== (ee = null === (Qe = Ke.h.getActivePad()) || void 0 === Qe ? void 0 : Qe.family) && void 0 !== ee ? ee : "xbox"
      },
      ze = ee => {
        const Qe = ge;
        Fe = {
          ...Fe,
          ...ee
        }, Ge(Fe), ge = {
          ...ge,
          ...ee
        }, (ee => {
          ae.i.iK(ie.j, ge), Ne.some((Qe => ee[Qe] !== ge[Qe])) && ae.i.iK(ie.f, ge)
        })(Qe)
      },
      Le = () => {
        const [ee, Qe] = (0, le.useState)(ge);
        return (0, Re.e)(ie.j, Qe), ee
      }
  },
  10966: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Me
    });
    const le = new Set(["Alt", "AltGraph", "Meta", "OS", "AudioVolumeUp", "AudioVolumeDown", "AudioVolumeMute", "MediaPlayPause", "MediaPlay", "MediaPause", "MediaStop", "MediaTrackNext", "MediaTrackPrevious", "BrowserBack", "BrowserForward", "BrowserHome", "GoBack", "LaunchApplication1", "LaunchApplication2", "LaunchMail", "PrintScreen", "Unidentified"]),
      Me = ee => le.has(ee)
  },
  10455: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ie.e,
      h: () => Ne
    });
    var le = je(10462),
      Me = je(10465);
    const ae = .1,
      Re = .3;
    class ne {
      constructor() {
        this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
      }
      observe(ee, Qe) {
        const je = null === this.lastMs ? 0 : Math.min(Math.max(0, Qe - this.lastMs), 100);
        this.lastMs = Qe;
        const le = Math.hypot(ee.x, ee.y);
        if (le >= Re) return this.anchor = null, void(this.returning = !0);
        le >= ae || (this.returning = !1);
        const Me = this.anchor;
        if (!Me || Math.hypot(ee.x - Me.x, ee.y - Me.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
          x: ee.x,
          y: ee.y
        }, this.steadyMs = 0, void(this.anchorLearned = !1);
        if (this.steadyMs += je, this.steadyMs < 1e3) return;
        const ne = Math.max(le, Math.hypot(Me.x, Me.y));
        ne < ae ? this.deadzone = 0 : this.returning && (this.deadzone = ne + .05, this.anchorLearned = !0)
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
    var Ye = je(10472),
      re = je(1729),
      oe = je(1735),
      Ke = je(10476),
      ie = je(2375);
    const Ae = Re,
      we = ee => {
        const Qe = new Array(le.bb).fill(0);
        for (let je = 0; je < le.bb && je < ee.buttons.length; je++) {
          const Me = ee.buttons[je];
          Qe[je] = Me.pressed && !(0, le.O)(je) ? Math.max(Me.value, le.y) : Me.value
        }
        return Qe
      },
      fe = (ee, Qe) => {
        var je, le;
        return {
          x: null !== (je = ee.axes[Qe]) && void 0 !== je ? je : 0,
          y: null !== (le = ee.axes[Qe + 1]) && void 0 !== le ? le : 0
        }
      };
    const Ne = new class {
      constructor(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ye.c;
        this.readGamepads = ee, this.requireTrustedPads = Qe, this.nativeReader = je, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, this.loggedReadError = !1, this.frameListeners = new Set, this.connectionListeners = new Set, this.anyPadConnected = !1, this.connectedListeners = new Set, this.handleConnectionEvent = ee => {
          ee.isTrusted && this.trustedIndices.add(ee.gamepad.index), this.wake()
        }, this.handleDisconnectionEvent = ee => {
          this.trustedIndices.delete(ee.gamepad.index)
        }, this.IK = ee => {
          if (this.rafId = 0, !this.running) return;
          const Qe = 0 === this.lastTimestampMs ? 16 : Math.min(100, ee - this.lastTimestampMs);
          this.lastTimestampMs = ee;
          try {
            this.poll(ee, Qe)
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
          Qe = ee ? this.readPad(ee) : null;
        return Qe && Qe.id === this.activeInfo.id ? ee : null
      }
      poll(ee, Qe) {
        var je, Me;
        const ae = this.readPads();
        let Re = null,
          Ye = !1;
        const re = [],
          oe = Math.max(ae.length, this.slots.length);
        for (let pe = 0; pe < oe; pe++) {
          var Ke;
          const Qe = pe < ae.length ? ae[pe] : null,
            je = Qe ? this.readPad(Qe) : null;
          if (!je || !je.connected || !this.isUsable(je)) {
            this.slots[pe] = null;
            continue
          }
          let Me = this.slots[pe];
          Me && Me.id === je.id || (Me = {
            id: je.id,
            held: [],
            leftSettled: !1,
            rightSettled: !1,
            leftRest: new ne,
            rightRest: new ne
          }, this.slots[pe] = Me);
          const oe = fe(je, 0),
            ie = fe(je, 2);
          !Me.leftSettled && Math.hypot(oe.x, oe.y) < Ae && (Me.leftSettled = !0), !Me.rightSettled && Math.hypot(ie.x, ie.y) < Ae && (Me.rightSettled = !0), Me.leftRest.observe(oe, ee), Me.rightRest.observe(ie, ee);
          const Ne = we(je),
            Pe = (0, le.q)(Ne, Me.held),
            me = Me.held,
            ce = Pe.map(((ee, Qe) => ee && !me[Qe]));
          Me.held = Pe;
          const ve = {
            pad: je,
            slot: Me,
            values: Ne
          };
          pe === (null === (Ke = this.activeInfo) || void 0 === Ke ? void 0 : Ke.index) && je.id === this.activeInfo.id ? (Re = ve, Ye = ce.includes(!0)) : ce.includes(!0) && re.push({
            polled: ve,
            rose: ce
          })
        }
        const ie = this.slots.some((ee => null !== ee));
        if (ie !== this.anyPadConnected) {
          this.anyPadConnected = ie;
          for (const ee of this.connectedListeners) ee()
        }
        const Ne = null !== (je = null === (Me = Re) || void 0 === Me ? void 0 : Me.slot.held) && void 0 !== je ? je : [],
          Pe = Ye ? void 0 : re.find((ee => {
            let {
              rose: Qe
            } = ee;
            return Qe.some(((ee, Qe) => ee && !Ne[Qe]))
          }));
        if (Pe ? (Re = Pe.polled, this.setActive(Pe.polled.pad)) : this.activeInfo && !Re && this.setActive(null), !Re || !this.activeInfo) return;
        const me = ((ee, Qe) => {
          let {
            pad: je,
            slot: Me,
            values: ae
          } = ee;
          const Re = (0, le.w)(Qe);
          return Re.values = ae, Me.leftSettled && (Re.leftStick = Me.leftRest.apply(fe(je, 0))), Me.rightSettled && (Re.rightStick = Me.rightRest.apply(fe(je, 2))), Re
        })(Re, ee);
        for (const le of this.frameListeners) le(me, Qe, this.activeInfo)
      }
      readPad(ee) {
        const Qe = this.readSnapshot(ee);
        return Qe && (0, oe.g)(Qe) ? (0, Ke.b)(Qe) : Qe
      }
      readSnapshot(ee) {
        if (this.nativeReader) try {
          return this.nativeReader(ee)
        } catch {
          if (this.requireTrustedPads) return null
        }
        return this.requireTrustedPads ? null : (0, Ye.h)(ee)
      }
      isUsable(ee) {
        return !(0, re.d)(ee.id) && ("standard" !== ee.mapping ? (this.warnedNonStandardIds.has(ee.id) || (this.warnedNonStandardIds.add(ee.id), console.warn(`Controller "${ee.id}" has no standard button mapping, so it is ignored.`)), !1) : !this.requireTrustedPads || this.trustedIndices.has(ee.index))
      }
      setActive(ee) {
        this.activeInfo = ee ? {
          index: ee.index,
          id: ee.id,
          family: (0, Me.d)(ee.id, ee.vendorName)
        } : null;
        for (const Qe of this.connectionListeners) Qe(this.activeInfo)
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
    }(Ye.g, !0);
    Ne.listenForConnections()
  },
  11059: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ae,
      g: () => Re,
      k: () => ne,
      l: () => Me
    });
    var le = je(11066);
    const Me = ee => {
        const Qe = [];
        ee.holdingGun && Qe.push({
          kind: "reload"
        }), ee.touchscreenActionButton && Qe.push({
          kind: "touchButton",
          label: ee.touchscreenActionButton
        });
        for (const ae of null !== (je = null === (Me = ee.customButtons) || void 0 === Me ? void 0 : Me.filter(le.f)) && void 0 !== je ? je : []) {
          var je, Me;
          Qe.push({
            kind: "customButton",
            id: ae.id,
            icon: ae.icon,
            description: ae.description
          })
        }
        return Qe
      },
      ae = ee => ee.length >= 2,
      Re = ee => "specialAction" !== ee.kind,
      ne = (ee, Qe) => {
        if (null === ee || null === Qe) return ee === Qe;
        if (ee.kind !== Qe.kind) return !1;
        switch (ee.kind) {
          case "reload":
            return !0;
          case "specialAction":
            return ee.action === Qe.action;
          case "customButton":
            return ee.id === Qe.id && ee.icon === Qe.icon;
          case "touchButton":
            return ee.label === Qe.label
        }
      }
  },
  10975: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => le
    });
    const le = {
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
  11053: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => oe,
      c: () => Ae,
      g: () => Ke,
      h: () => we
    });
    var le = je(69),
      Me = je(28),
      ae = je(1765),
      Re = je(11059),
      ne = je(11072);
    let Ye = null;
    const re = () => Ye,
      oe = ee => {
        (0, Re.k)(Ye, ee) || (Ye = ee, Me.i.iK(ne.f, Ye))
      },
      Ke = () => {
        const [ee, Qe] = (0, le.useState)(re);
        return (0, ae.e)(ne.f, Qe), ee
      };
    let ie = !1;
    const Ae = ee => {
        ee !== ie && (ie = ee, Me.i.iK(ne.h, ee))
      },
      we = () => {
        const [ee, Qe] = (0, le.useState)(ie);
        return (0, ae.e)(ne.h, Qe), ee
      }
  },
  11084: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Re,
      g: () => ne
    });
    var le = je(28),
      Me = je(11072);
    let ae = !1;
    const Re = () => ae,
      ne = ee => {
        ee !== ae && (ae = ee, le.i.iK(Me.k, ae))
      }
  },
  11078: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ne,
      h: () => Ye
    });
    var le = je(28),
      Me = je(11072);
    let ae = null,
      Re = 0;
    const ne = () => ae,
      Ye = ee => {
        null === ee && null === ae || (ae = null === ee ? null : {
          id: ++Re,
          holdMs: ee
        }, le.i.iK(Me.l, ae))
      }
  },
  11072: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ae,
      f: () => le,
      h: () => Me,
      k: () => ne,
      l: () => Ye,
      m: () => re,
      n: () => Re
    });
    const le = "controllerActionHintChanged",
      Me = "controllerActionWheelHintChanged",
      ae = "controllerOpenChat",
      Re = "controllerSneakToggledChanged",
      ne = "controllerAttackLatchedChanged",
      Ye = "controllerDropStackHoldChanged",
      re = "controllerPickBlockHintChanged"
  },
  11093: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Re,
      h: () => ne
    });
    var le = je(28),
      Me = je(11072);
    let ae = !1;
    const Re = () => ae,
      ne = ee => {
        ee !== ae && (ae = ee, le.i.iK(Me.m, ae))
      }
  },
  11169: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Re,
      f: () => ne
    });
    var le = je(28),
      Me = je(11072);
    let ae = !1;
    const Re = () => ae,
      ne = ee => {
        ee !== ae && (ae = ee, le.i.iK(Me.n, ae))
      }
  },
  11021: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => le
    });
    class le {
      constructor() {
        this.downAtMs = null
      }
      update(ee, Qe, je, le) {
        if (ee) return this.downAtMs = je, null;
        if (null === this.downAtMs) return null;
        const Me = je - this.downAtMs >= le;
        return Qe ? Me ? (this.downAtMs = null, "hold") : null : (this.downAtMs = null, Me ? "hold" : "tap")
      }
      release() {
        this.downAtMs = null
      }
    }
  },
  10519: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Ke,
      c: () => ie,
      g: () => ne,
      j: () => pe,
      n: () => me
    });
    var le = je(42),
      Me = je(10492),
      ae = je(10462);
    const Re = (() => {
        try {
          return je(10526)
        } catch {
          return null
        }
      })(),
      ne = [...ae.cb, "LeftStick", "RightStick"],
      Ye = new Map,
      re = {
        xbox: "xbox",
        playstation: "playstation",
        nintendo: "nintendo",
        steamdeck: "steamdeck",
        generic: "xbox"
      },
      oe = (new Set(Object.values(re)), {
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
      Ke = (ee, Qe) => {
        var je, le;
        return null !== (je = null === (le = oe[re[ee]]) || void 0 === le ? void 0 : le[Qe]) && void 0 !== je ? je : 1
      },
      ie = (ee, Qe) => {
        const je = `./${re[ee]}/${Qe}.svg`;
        let le = Ye.get(je);
        return void 0 === le && (le = Re ? Re(je) : "", Ye.set(je, le)), le
      },
      Ae = new Set,
      we = [],
      fe = ee => {
        if (!Ae.has(ee)) {
          Ae.add(ee);
          for (const Qe of ne) {
            const je = ie(ee, Qe);
            if (je) {
              const ee = new Image;
              ee.crossOrigin = "anonymous", ee.src = je, we.push(ee)
            }
          }
        }
      },
      Ne = "controllerGlyphFamily";
    let Pe = null;
    const me = ee => {
        ee !== Pe && (Pe = ee, le.i.setItem(Ne, ee), fe(ee))
      },
      pe = () => {
        const ee = le.i.getItem(Ne);
        (0, Me.f)(ee) && ee !== Pe && (Pe = ee, fe(ee))
      }
  },
  11182: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ye,
      e: () => Ie
    });
    var le = je(69),
      Me = je(28),
      ae = je(1765),
      Re = je(10479),
      ne = je(10455),
      Ye = je(10508),
      re = je(10487);
    const oe = {
        x: 0,
        y: 0,
        z: 0
      },
      Ke = Math.PI / 180,
      ie = ee => Math.hypot(ee.x, ee.y, ee.z),
      Ae = (ee, Qe) => ({
        x: ee.x * Qe,
        y: ee.y * Qe,
        z: ee.z * Qe
      }),
      we = (ee, Qe) => ({
        x: ee.x + Qe.x,
        y: ee.y + Qe.y,
        z: ee.z + Qe.z
      }),
      fe = (ee, Qe) => ({
        x: ee.x - Qe.x,
        y: ee.y - Qe.y,
        z: ee.z - Qe.z
      }),
      Ne = ee => {
        const Qe = ie(ee);
        return 0 === Qe ? oe : Ae(ee, 1 / Qe)
      },
      Pe = ee => ({
        min: {
          ...ee
        },
        max: {
          ...ee
        }
      }),
      me = (ee, Qe) => ({
        min: {
          x: Math.min(ee.min.x, Qe.x),
          y: Math.min(ee.min.y, Qe.y),
          z: Math.min(ee.min.z, Qe.z)
        },
        max: {
          x: Math.max(ee.max.x, Qe.x),
          y: Math.max(ee.max.y, Qe.y),
          z: Math.max(ee.max.z, Qe.z)
        }
      }),
      pe = (ee, Qe) => ee.max.x - ee.min.x <= Qe && ee.max.y - ee.min.y <= Qe && ee.max.z - ee.min.z <= Qe;
    class ce {
      constructor() {
        this.bias = oe, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = oe, this.windowSec = 0
      }
      update(ee) {
        const Qe = this.gyroRange ? me(this.gyroRange, ee.gyro) : Pe(ee.gyro),
          je = ee.accel ? this.accelRange ? me(this.accelRange, ee.accel) : Pe(ee.accel) : null;
        if (!pe(Qe, 1) || je && !pe(je, .01)) return void this.restartWindow(ee);
        if (this.gyroRange = Qe, this.accelRange = je, this.sum = we(this.sum, Ae(ee.gyro, ee.dtSec)), this.windowSec += ee.dtSec, this.windowSec < 1) return;
        const le = Ae(this.sum, 1 / this.windowSec);
        if (ie(le) > 5) return;
        const Me = fe(le, this.bias);
        let ae = 0;
        !this.calibrated || this.windowSec >= 3 ? ae = 1 : ie(Me) <= 1 && (ae = Math.min(1, ee.dtSec / 1)), this.bias = we(this.bias, Ae(Me, ae)), this.calibrated = this.calibrated || ae > 0
      }
      correct(ee) {
        return fe(ee, this.bias)
      }
      getBias() {
        return this.bias
      }
      isCalibrated() {
        return this.calibrated
      }
      reset() {
        this.bias = oe, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = oe, this.windowSec = 0
      }
      restartWindow(ee) {
        this.gyroRange = Pe(ee.gyro), this.accelRange = ee.accel ? Pe(ee.accel) : null, this.sum = oe, this.windowSec = 0
      }
    }
    class ve {
      constructor() {
        this.down = null
      }
      update(ee, Qe, je) {
        const le = Ne(Ae(Qe, -1));
        if (!this.down) return this.down = le, le;
        const Me = Ae(ee, Ke * je),
          ae = this.down,
          Re = {
            x: ae.x - (Me.y * ae.z - Me.z * ae.y),
            y: ae.y - (Me.z * ae.x - Me.x * ae.z),
            z: ae.z - (Me.x * ae.y - Me.y * ae.x)
          },
          ne = 0 === ie(le) ? 0 : Math.min(1, je / .25);
        var Ye, re;
        return this.down = Ne((re = ne, we(Ye = Re, Ae(fe(le, Ye), re)))), this.down
      }
      reset() {
        this.down = null
      }
    }
    class Se {
      constructor() {
        this.entries = [], this.windowSec = 0
      }
      apply(ee, Qe, je) {
        const le = Math.hypot(ee, Qe),
          Me = Math.max(0, Math.min(1, (le - 2) / 2)),
          ae = {
            yaw: ee * (1 - Me),
            pitch: Qe * (1 - Me),
            dtSec: je
          };
        for (this.entries.push(ae), this.windowSec += je; this.entries.length > 1 && this.windowSec - this.entries[0].dtSec >= .125;) this.windowSec -= this.entries[0].dtSec, this.entries.shift();
        let Re = 0,
          ne = 0;
        for (const re of this.entries) Re += re.yaw * re.dtSec, ne += re.pitch * re.dtSec;
        const Ye = this.windowSec > 0 ? {
          yaw: Re / this.windowSec,
          pitch: ne / this.windowSec
        } : {
          yaw: ae.yaw,
          pitch: ae.pitch
        };
        return {
          yaw: ee * Me + Ye.yaw,
          pitch: Qe * Me + Ye.pitch
        }
      }
      reset() {
        this.entries = [], this.windowSec = 0
      }
    }
    class he {
      constructor() {
        this.calibrator = new ce, this.gravity = new ve, this.smoother = new Se
      }
      process(ee, Qe, je) {
        const le = Math.max(0, Math.min(.05, Qe));
        this.calibrator.update({
          ...ee,
          dtSec: le
        });
        const Me = this.calibrator.correct(ee.gyro);
        let ae = Me.y;
        "player" === je && ee.accel && (ae = ((ee, Qe) => {
          const je = ee.y * Qe.y + ee.z * Qe.z;
          return -Math.sign(je) * Math.min(1.41 * Math.abs(je), Math.hypot(ee.y, ee.z))
        })(Me, this.gravity.update(Me, ee.accel, le)));
        const Re = this.smoother.apply(ae, Me.x, le),
          ne = ((ee, Qe) => {
            const je = Math.hypot(ee, Qe);
            if (je >= 1) return {
              yaw: ee,
              pitch: Qe
            };
            const le = je / 1;
            return {
              yaw: ee * le,
              pitch: Qe * le
            }
          })(Re.yaw, Re.pitch);
        return {
          yawDeg: ne.yaw * le,
          pitchDeg: ne.pitch * le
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
    const Ge = (ee, Qe) => {
      var je, le, Me;
      const ae = Qe * Ke,
        Re = null !== (je = ee.beta) && void 0 !== je ? je : 0,
        ne = null !== (le = ee.gamma) && void 0 !== le ? le : 0;
      return {
        x: Re * Math.cos(ae) - ne * Math.sin(ae),
        y: Re * Math.sin(ae) + ne * Math.cos(ae),
        z: null !== (Me = ee.alpha) && void 0 !== Me ? Me : 0
      }
    };
    var Fe = je(11191);
    class ge {
      constructor(ee, Qe, je) {
        this.hid = ee, this.sink = Qe, this.onControllersChanged = je, this.controllers = new Map, this.running = !1, this.openedCount = 0, this.opening = new Set, this.disconnectedWhileOpening = new Set, this.switchPacketCounter = 0, this.onConnect = ee => {
          this.openController(ee.device).catch((ee => {
            console.warn("Could not open motion controller", ee)
          }))
        }, this.onDisconnect = ee => {
          this.opening.has(ee.device) && this.disconnectedWhileOpening.add(ee.device);
          const Qe = this.controllers.get(ee.device);
          Qe && (this.forget(Qe), this.onControllersChanged())
        }
      }
      async start() {
        if (this.running) return;
        this.running = !0, this.hid.addEventListener("connect", this.onConnect), this.hid.addEventListener("disconnect", this.onDisconnect);
        const ee = await this.hid.getDevices();
        for (const Qe of ee) await this.openController(Qe).catch((ee => {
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
          filters: Fe.l
        });
        let Qe = 0;
        for (const je of ee) await this.openController(je).catch((ee => {
          console.warn("Could not open motion controller", ee), Qe++
        }));
        return Qe
      }
      async hasGrantedController() {
        return (await this.hid.getDevices()).some((ee => null !== (0, Fe.e)(ee.vendorId, ee.productId)))
      }
      getConnectedKinds() {
        return [...this.controllers.values()].map((ee => ee.kind))
      }
      forget(ee) {
        ee.device.removeEventListener("inputreport", ee.onReport), this.controllers.get(ee.device) === ee && this.controllers.delete(ee.device)
      }
      async openController(ee) {
        const Qe = (0, Fe.e)(ee.vendorId, ee.productId);
        if (!Qe || !this.running || this.controllers.has(ee) || this.opening.has(ee)) return;
        this.opening.add(ee);
        let je = !1;
        try {
          ee.opened || await ee.open()
        } finally {
          this.opening.delete(ee), je = this.disconnectedWhileOpening.delete(ee)
        }
        if (je) return void ee.close().catch((ee => {
          console.debug("Could not close an unplugged motion controller", ee)
        }));
        if (!this.running) return;
        const le = {
          device: ee,
          kind: Qe,
          lastClock: null,
          lastEventMs: null,
          lastReadingMs: -1 / 0,
          openedOrder: this.openedCount++,
          onReport: ee => {
            this.onReport(le, ee)
          }
        };
        this.controllers.set(ee, le), ee.addEventListener("inputreport", le.onReport), this.onControllersChanged();
        try {
          await this.enableMotion(le)
        } catch (Me) {
          console.warn(`Could not turn on motion for ${Qe}`, Me), this.controllers.get(ee) === le && (this.forget(le), this.onControllersChanged())
        }
      }
      async enableMotion(ee) {
        let {
          device: Qe,
          kind: je
        } = ee;
        if ((0, Fe.h)(je))
          for (const le of Fe.y[je]) await Qe.receiveFeatureReport(le).catch((ee => {
            console.debug(`Motion controller feature report ${le} unavailable`, ee)
          }));
        else
          for (let le = 0; le < 2; le++)
            for (const {
                subcommand: ee,
                args: je
              }
              of Fe.A) await Qe.sendReport(Fe.C, (0, Fe.d)(this.switchPacketCounter++, ee, je)), await new Promise((ee => {
              setTimeout(ee, 60)
            }))
      }
      onReport(ee, Qe) {
        const je = (0, Fe.t)(ee.kind, Qe.reportId, Qe.data, ee.device.productId);
        if (!je) return;
        const le = null === ee.lastEventMs ? 0 : (Qe.timeStamp - ee.lastEventMs) / 1e3;
        ee.lastEventMs = Qe.timeStamp;
        let Me = je.dtSec;
        if (null !== Me && le > 0 && (Me = Math.max(.001, Math.min(.017, le / je.readings.length))), null === Me && null !== je.sensorClock && (0, Fe.h)(ee.kind)) {
          const Qe = (0, Fe.u)(ee.kind, ee.lastClock, je.sensorClock);
          ee.lastClock = je.sensorClock, Me = 0 === Qe ? null : Qe
        }
        if (ee.lastReadingMs = Qe.timeStamp, this.isPreferred(ee, Qe.timeStamp))
          for (const Re of je.readings) {
            var ae;
            this.sink(Re, null !== (ae = Me) && void 0 !== ae ? ae : le, `hid${ee.openedOrder}`)
          }
      }
      isPreferred(ee, Qe) {
        const je = ee => 1e6 * Fe.p[ee.kind] + ee.openedOrder;
        for (const le of this.controllers.values())
          if (le !== ee && Qe - le.lastReadingMs < 500 && je(le) < je(ee)) return !1;
        return !0
      }
    }
    var te = je(117);
    const Be = () => DeviceMotionEvent,
      ze = () => "undefined" !== typeof window && "undefined" !== typeof DeviceMotionEvent && window.isSecureContext && (0, te.isMobile)(),
      Le = () => {
        var ee;
        const Qe = null === (ee = window.screen.orientation) || void 0 === ee ? void 0 : ee.angle;
        return "number" === typeof Qe ? Qe : "number" === typeof window.orientation ? window.orientation : 0
      };
    class Te {
      constructor(ee, Qe) {
        this.sink = ee, this.onStateChanged = Qe, this.state = "off", this.lastEventMs = null, this.noSensorTimer = null, this.wanted = !1, this.permissionRequest = null, this.granted = !1, this.onGesture = () => {
          this.requestPermission().catch((ee => {
            console.warn("Could not enable the motion sensor", ee)
          }))
        }, this.onMotion = ee => {
          const Qe = ee.rotationRate;
          if (!Qe || null === Qe.alpha && null === Qe.beta && null === Qe.gamma) return;
          const je = null === this.lastEventMs ? 0 : (ee.timeStamp - this.lastEventMs) / 1e3;
          this.lastEventMs = ee.timeStamp, this.clearNoSensorTimer(), this.setState("on"), this.sink({
            gyro: Ge(Qe, Le()),
            accel: null
          }, je, "phone")
        }
      }
      getState() {
        return this.state
      }
      start() {
        if (this.wanted = !0, "off" === this.state) return "function" !== typeof Be().requestPermission || this.granted ? void this.listen() : (this.setState("needsPermission"), void this.armGestureRequest())
      }
      requestPermission() {
        return this.permissionRequest || (this.permissionRequest = this.askPermission().finally((() => {
          this.permissionRequest = null
        }))), this.permissionRequest
      }
      async askPermission() {
        const ee = Be().requestPermission;
        if (!this.wanted) return;
        if ("function" !== typeof ee) return void this.listen();
        let Qe;
        this.disarmGestureRequest();
        try {
          Qe = await ee.call(DeviceMotionEvent)
        } catch (je) {
          throw this.wanted && "needsPermission" === this.state && this.armGestureRequest(), je
        }
        this.wanted && ("granted" === Qe ? (this.granted = !0, this.listen()) : this.setState("denied"))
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
    const Ue = "controllerGyroStatusChanged",
      qe = {
        WH: 0,
        IH: 0
      },
      Je = ee => {
        var Qe, je;
        return "undefined" === typeof document || (null === (Qe = null === (je = document.featurePolicy) || void 0 === je ? void 0 : je.allowsFeature(ee)) || void 0 === Qe || Qe)
      };
    class We {
      constructor() {
        this.processor = new he, this.hid = void 0, this.hidBlocked = void 0, this.phone = void 0, this.phoneBlocked = void 0, this.source = null, this.pendingYawDeg = 0, this.pendingPitchDeg = 0, this.lastDrainMs = -1 / 0, this.lastHidReadingMs = -1 / 0, this.running = !1, this.phoneRunning = !1, this.syncWithSettings = ee => {
          const Qe = ee.gyroAiming && ne.h.hasConnectedPad();
          var je, le;
          Qe !== this.phoneRunning && (this.phoneRunning = Qe, Qe ? null === (je = this.phone) || void 0 === je || je.start() : null === (le = this.phone) || void 0 === le || le.stop());
          if (ee.gyroAiming !== this.running) {
            var Me, ae;
            if (this.running = ee.gyroAiming, this.running) null === (Me = this.hid) || void 0 === Me || Me.start().catch((ee => {
              console.warn("Could not open motion controllers", ee)
            }));
            else null === (ae = this.hid) || void 0 === ae || ae.stop(), this.processor.reset(), this.source = null, this.discardPending();
            this.publishStatus()
          }
        }, this.publishStatus = () => {
          Me.i.iK(Ue, this.getStatus())
        };
        const ee = (() => {
            var ee;
            return "undefined" !== typeof navigator && window.isSecureContext && null !== (ee = navigator.hid) && void 0 !== ee ? ee : null
          })(),
          Qe = Je("hid");
        this.hidBlocked = null !== ee && !Qe, this.hid = ee && Qe ? new ge(ee, ((ee, Qe, je) => {
          this.lastHidReadingMs = performance.now(), this.feed(ee, Qe, "player", je)
        }), this.publishStatus) : null;
        const je = Je("accelerometer") && Je("gyroscope");
        this.phoneBlocked = ze() && !je, this.phone = ze() && je ? new Te(((ee, Qe, je) => {
          performance.now() - this.lastHidReadingMs >= 500 && this.feed(ee, Qe, "local", je)
        }), this.publishStatus) : null, Me.i.subscribe(re.e, this.syncWithSettings), ne.h.onConnectedPadsChanged((() => {
          this.syncWithSettings((0, re.g)()), this.publishStatus()
        })), this.syncWithSettings((0, re.g)())
      }
      isSupported() {
        return null !== this.hid || null !== this.phone
      }
      getStatus() {
        var ee, Qe, je, le;
        return {
          hidSupported: null !== this.hid,
          hidBlocked: this.hidBlocked,
          phoneSupported: null !== this.phone,
          phoneBlocked: this.phoneBlocked,
          controllers: null !== (ee = null === (Qe = this.hid) || void 0 === Qe ? void 0 : Qe.getConnectedKinds()) && void 0 !== ee ? ee : [],
          phoneMotion: null !== (je = null === (le = this.phone) || void 0 === le ? void 0 : le.getState()) && void 0 !== je ? je : "off",
          padConnected: ne.h.hasConnectedPad()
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
        const Qe = {
          yawDeg: this.pendingYawDeg,
          pitchDeg: this.pendingPitchDeg
        };
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0;
        const je = (0, re.g)();
        return je.gyroAiming && (ee => {
          let {
            activation: Qe,
            isHeld: je,
            useButton: le,
            gyroButton: Me
          } = ee;
          return "always" === Qe || je("aiming" === Qe ? le : Me)
        })({
          activation: je.gyroActivation,
          isHeld: ee => Ye.e.isButtonHeld(ee),
          useButton: (0, Re.g)("use"),
          gyroButton: je.gyroButton
        }) ? ((ee, Qe) => ({
          WH: -ee.yawDeg * Qe * Ke,
          IH: -ee.pitchDeg * Qe * Ke
        }))(Qe, je.gyroSensitivity) : qe
      }
      discardPending() {
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0
      }
      injectMotion(ee, Qe) {
        this.feed(ee, Qe, "local", "injected")
      }
      getCalibration() {
        return this.processor.getCalibration()
      }
      feed(ee, Qe, je, le) {
        this.source !== le && (this.processor.reset(), this.source = le);
        const Me = this.processor.process(ee, Qe, je);
        this.pendingYawDeg += Me.yawDeg, this.pendingPitchDeg += Me.pitchDeg
      }
    }
    let Ce = null;
    const ye = () => (Ce || (Ce = new We), Ce),
      Ie = () => {
        const [ee, Qe] = (0, le.useState)((() => ye().getStatus()));
        return (0, ae.e)(Ue, Qe), (0, le.useEffect)((() => {
          Qe(ye().getStatus())
        }), []), ee
      }
  },
  11191: (ee, Qe, je) => {
    je.d(Qe, {
      A: () => Se,
      C: () => pe,
      d: () => ve,
      e: () => Ye,
      h: () => le,
      l: () => ne,
      n: () => re,
      p: () => oe,
      t: () => me,
      u: () => Ne,
      y: () => he
    });
    const le = ee => "dualShock4" === ee || "dualSense" === ee,
      Me = 1356,
      ae = 1406,
      Re = [{
        vendorId: Me,
        productId: 1476,
        kind: "dualShock4"
      }, {
        vendorId: Me,
        productId: 2508,
        kind: "dualShock4"
      }, {
        vendorId: Me,
        productId: 2976,
        kind: "dualShock4"
      }, {
        vendorId: Me,
        productId: 3302,
        kind: "dualSense"
      }, {
        vendorId: Me,
        productId: 3570,
        kind: "dualSense"
      }, {
        vendorId: ae,
        productId: 8201,
        kind: "switchPro"
      }, {
        vendorId: ae,
        productId: 8198,
        kind: "joyConLeft"
      }, {
        vendorId: ae,
        productId: 8199,
        kind: "joyConRight"
      }],
      ne = Re.map((ee => {
        let {
          vendorId: Qe,
          productId: je
        } = ee;
        return {
          vendorId: Qe,
          productId: je
        }
      })),
      Ye = (ee, Qe) => {
        var je, le;
        return null !== (je = null === (le = Re.find((je => je.vendorId === ee && je.productId === Qe))) || void 0 === le ? void 0 : le.kind) && void 0 !== je ? je : null
      },
      re = {
        dualShock4: "DualShock 4",
        dualSense: "DualSense",
        switchPro: "Switch Pro Controller",
        joyConLeft: "Joy-Con (L)",
        joyConRight: "Joy-Con (R)"
      },
      oe = {
        dualSense: 0,
        dualShock4: 0,
        switchPro: 0,
        joyConRight: 1,
        joyConLeft: 2
      },
      Ke = 2e3 / 32767,
      ie = 1 / 8192,
      Ae = 936 / 13371,
      we = (ee, Qe, je) => ({
        x: ee.getInt16(Qe, !0) * je,
        y: ee.getInt16(Qe + 2, !0) * je,
        z: ee.getInt16(Qe + 4, !0) * je
      }),
      fe = ee => 0 === ee.x && 0 === ee.y && 0 === ee.z,
      Ne = (ee, Qe, je) => null === Qe ? null : "dualShock4" === ee ? 16 * (je - Qe & 65535) / 3 / 1e6 : (je - Qe >>> 0) / 3 / 1e6,
      Pe = (ee, Qe) => "joyConRight" === Qe ? {
        x: ee.y,
        y: -ee.z,
        z: -ee.x
      } : {
        x: -ee.y,
        y: ee.z,
        z: -ee.x
      },
      me = (ee, Qe, je, Me) => le(ee) ? ((ee, Qe, je, le) => {
        const Me = ((ee, Qe, je) => "dualShock4" === ee ? 1 === Qe && je >= 63 ? 0 : 17 === Qe && je >= 65 ? 2 : null : 1 === Qe && je >= 62 ? 0 : 49 === Qe && je >= 63 ? 1 : null)(ee, Qe, je.byteLength);
        if (null === Me) return null;
        if (2976 === le && 1 === Qe && 0 !== (4 & je.getUint8(30))) return null;
        const ae = Me + ("dualShock4" === ee ? 12 : 15),
          Re = we(je, ae, Ke),
          ne = we(je, ae + 6, ie);
        return fe(Re) && fe(ne) ? null : {
          readings: [{
            gyro: Re,
            accel: ne
          }],
          dtSec: null,
          sensorClock: "dualShock4" === ee ? je.getUint16(Me + 9, !0) : je.getUint32(Me + 27, !0)
        }
      })(ee, Qe, je, Me) : ((ee, Qe, je) => {
        if (48 !== Qe && 49 !== Qe || je.byteLength < 48) return null;
        const le = [];
        for (let Me = 0; Me < 3; Me++) {
          const Qe = we(je, 12 + 12 * Me, 244e-6),
            ae = we(je, 18 + 12 * Me, Ae);
          if (fe(ae) && fe(Qe)) return null;
          le.push({
            gyro: Pe(ae, ee),
            accel: Pe(Qe, ee)
          })
        }
        return {
          readings: le,
          dtSec: .005,
          sensorClock: null
        }
      })(ee, Qe, je),
      pe = 1,
      ce = [0, 1, 64, 64, 0, 1, 64, 64],
      ve = (ee, Qe, je) => new Uint8Array([15 & ee, ...ce, Qe, ...je]),
      Se = [{
        subcommand: 64,
        args: [1]
      }, {
        subcommand: 3,
        args: [48]
      }],
      he = {
        dualShock4: [2, 5],
        dualSense: [5]
      }
  },
  10512: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => We,
      e: () => de,
      i: () => Se,
      j: () => Ae.k,
      m: () => Ie,
      n: () => ye,
      o: () => he,
      p: () => He,
      s: () => Ae.p,
      u: () => Ae.v,
      y: () => ke,
      z: () => Ae.y,
      D: () => Te
    });
    var le = je(69),
      Me = je(20),
      ae = je(28),
      Re = je(1765),
      ne = je(1521),
      Ye = je(10487),
      re = je(10517),
      oe = je(10465),
      Ke = je(10455),
      ie = je(10519),
      Ae = je(1704),
      we = je(10462),
      fe = je(10966),
      Ne = je(5920),
      Pe = je(782);
    class me {
      constructor(ee) {
        this.deps = ee, this.pads = new Map
      }
      observe(ee, Qe, je) {
        if (!this.deps.touchOnly) return;
        const le = this.pads.get(Qe.id);
        "proven" !== le && je ? (this.pads.set(Qe.id, "proven"), void 0 !== le && this.deps.onReleased(Qe, ee, ee.timestampMs - le)) : void 0 === le && (this.pads.set(Qe.id, ee.timestampMs), this.deps.onHeld(Qe, ee)), this.deps.setMayHide("proven" === this.pads.get(Qe.id))
      }
    }
    const pe = ee => ee.values.flatMap(((ee, Qe) => ee >= we.W ? [String(Qe)] : [])).join(",") || "none",
      ce = (ee, Qe, le, Me, ae) => {
        const Re = (0, Ae.g)(),
          ne = document.visibilityState,
          Ye = document.hasFocus(),
          re = "held" === ee ? "touch HUD pad held" : "touch HUD pad released";
        Promise.all([Promise.resolve().then((() => je(5121))), Promise.resolve().then((() => je(1539))), Promise.resolve().then((() => je(799)))]).then((je => {
          let [{
            logControllerHudHoldToGtag: oe
          }, {
            logClientLineFromEveryPage: Ke
          }, {
            siteUsed: ie
          }] = je;
          oe(ee, Qe.family, null === ae ? void 0 : Math.round(ae / 1e3)), Ke(re, ve(Qe, le, Me, ae, Re, ne, Ye, ie))
        }), (() => {}))
      },
      ve = (ee, Qe, je, le, Me, ae, Re, ne) => {
        var Ye;
        const re = {
          pad_id: ee.id.slice(0, 120),
          pad_family: ee.family,
          pad_mapping: null !== (Ye = null === je || void 0 === je ? void 0 : je.mapping) && void 0 !== Ye ? Ye : "unread",
          pad_axes: je ? String(je.axes.length) : "unread",
          pad_buttons: je ? String(je.buttons.length) : "unread",
          pressed: pe(Qe),
          ms_since_touch: null === Me ? "none" : String(Math.round(Qe.timestampMs - Me)),
          visibility: ae,
          focused: String(Re),
          site: ne
        };
        return null !== le && (re.held_ms = String(Math.round(le))), re
      };
    const Se = ee => !ee.repeat && !(0, fe.d)(ee.key),
      he = "PadHidesCursor";
    let Ge = !1;
    const Fe = ee => {
        ee !== Ge && (Ge = ee, document.documentElement.classList.toggle(he, ee))
      },
      ge = new class {
        constructor() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
        observe(ee) {
          let Qe = !1,
            je = !1;
          ee.values.forEach(((ee, le) => {
            const Me = ee >= (this.buttonsDown[le] ? we._ : we.W);
            Me && !this.buttonsDown[le] && (Qe = !0, je = !0), this.buttonsDown[le] = Me
          }));
          return [ee.leftStick, ee.rightStick].forEach(((ee, le) => {
            const Me = this.stickAnchors[le];
            Math.hypot(ee.x, ee.y) < (Me ? we._ : .3) ? this.stickAnchors[le] = null : (!Me || Math.hypot(ee.x - Me.x, ee.y - Me.y) >= .3) && (this.stickAnchors[le] = {
              x: ee.x,
              y: ee.y
            }, Qe = !0, je ||= !Me)
          })), Qe && (this.lastActivityMs = ee.timestampMs), this.onlyMovedOn = Qe && !je, Qe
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
      te = (Be = () => Ke.h.getActiveGamepad(), new me({
        touchOnly: "touchOnly" === (0, Pe.c)(),
        setMayHide: Ae.t,
        onHeld: (ee, Qe) => {
          ce("held", ee, Qe, Be(), null)
        },
        onReleased: (ee, Qe, je) => {
          ce("released", ee, Qe, Be(), je)
        }
      }));
    var Be;
    let ze = null,
      Le = !1;
    const Te = () => Le;
    let Ue = null,
      qe = !1,
      Je = null;
    const We = () => Je;
    let Ce = !1;
    const ye = (ee, Qe) => {
        if (!ge.observe(ee)) return !1;
        if (te.observe(ee, Qe, ge.isStickOffRest()), Ce && ge.wasOnlyMoveOn() && !(0, Ae.k)()) return !1;
        Ce = !1, Le = !1;
        const je = !(0, Ae.k)();
        return je && (ze = ee, Je = !Ge && qe && Ue ? {
          ...Ue
        } : null), qe = !1, (0, Ae.p)("gamepad"), Fe(!0), (0, ie.n)((0, Ye.j)()), je
      },
      Ie = ee => !(0, Ae.k)() || ee === ze,
      He = () => {
        ge.reset()
      },
      se = () => {
        const ee = Me.d.get("activeInputDevice"),
          Qe = "gamepad" === ee ? Ke.h.getActivePad() : null;
        return {
          device: ee,
          inGame: (0, ne.s)(),
          padMovesMouse: null !== Qe && (0, oe.e)(Qe.id)
        }
      },
      be = ee => {
        document.pointerLockElement ? Ue = null : (Ue ??= {
          x: 0,
          y: 0
        }, Ue.x = ee.clientX, Ue.y = ee.clientY)
      },
      de = () => {
        const ee = new Ne.b,
          Qe = Qe => {
            ee.reset(), Ce = !1, (0, Ae.p)(Qe)
          },
          je = ee => {
            if (ee.isTrusted) {
              if (ee instanceof KeyboardEvent) {
                if ((0, Ae.o)(ee), !Se(ee)) return;
                Le = !0
              }
              if (ee instanceof PointerEvent && "touch" === ee.pointerType) return Ue = null, void Qe("touch");
              ee instanceof PointerEvent && (be(ee), qe = !0), ("pointerdown" !== ee.type || (ee => {
                let {
                  device: Qe,
                  inGame: je,
                  padMovesMouse: le
                } = ee;
                return !("gamepad" === Qe && le && je)
              })(se())) && Qe("keyboardMouse")
            }
          },
          le = ee => {
            ee.isTrusted && (Ue = null, Qe("touch"))
          },
          Re = ee => {
            ee.isTrusted && "touch" !== ee.pointerType && !ee.relatedTarget && (Ue = null)
          },
          ne = je => {
            if (!je.isTrusted || "touch" === je.pointerType) return;
            be(je);
            const le = je.movementX || 0,
              ae = je.movementY || 0;
            if (0 === le && 0 === ae) return;
            if (qe = !0, Fe(!1), "keyboardMouse" === Me.d.get("activeInputDevice")) return;
            const Re = ge.isHolding(je.timeStamp),
              ne = se(),
              Ye = (ee => {
                let {
                  device: Qe,
                  inGame: je,
                  padMovesMouse: le,
                  padHolding: Me
                } = ee;
                return ("gamepad" !== Qe || !le) && "keyboardMouse" !== Qe && (je || !Me)
              })({
                ...ne,
                inGame: ne.inGame && (0, re.d)(),
                padHolding: Re
              });
            Ye && ee.add(le, ae, je.timeStamp) && (Qe("keyboardMouse"), Ce = ge.isStickOffRest())
          },
          Ye = ee => {
            Fe("gamepad" === ee)
          },
          oe = {
            capture: !0,
            passive: !0
          };
        window.addEventListener("keydown", je, oe), window.addEventListener("pointerdown", je, oe), window.addEventListener("wheel", je, oe), window.addEventListener("touchstart", le, oe), window.addEventListener("pointermove", ne, oe), window.addEventListener("pointerout", Re, oe);
        const Ke = ae.i.subscribe("appManagerUpdated|activeInputDevice", Ye);
        return Ye(Me.d.get("activeInputDevice")), () => {
          window.removeEventListener("keydown", je, oe), window.removeEventListener("pointerdown", je, oe), window.removeEventListener("wheel", je, oe), window.removeEventListener("touchstart", le, oe), window.removeEventListener("pointermove", ne, oe), window.removeEventListener("pointerout", Re, oe), Ue = null, ae.i.unsubscribe(Ke), Fe(!1)
        }
      },
      ke = () => {
        const [ee, Qe] = (0, le.useState)(Ye.j);
        return (0, Re.e)(Ye.d, (() => {
          Qe((0, Ye.j)())
        })), (0, Re.e)(Ke.e, (() => {
          Qe((0, Ye.j)())
        })), ee
      }
  },
  10492: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => le,
      f: () => Me
    });
    const le = ["xbox", "playstation", "nintendo", "steamdeck", "generic"],
      Me = ee => le.includes(ee)
  },
  11006: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Re,
      e: () => ae,
      h: () => Ye,
      k: () => ne
    });
    var le = je(1765),
      Me = je(1726);
    const ae = "controllerInventoryCursorChanged",
      Re = {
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
      ne = () => {
        var ee, Qe;
        return (0, le.f)(ae, null !== (ee = null === (Qe = (0, Me.f)()) || void 0 === Qe ? void 0 : Qe.getInventoryCursorState()) && void 0 !== ee ? ee : Re)
      },
      Ye = () => {
        var ee, Qe;
        return null !== (ee = null === (Qe = (0, Me.f)()) || void 0 === Qe ? void 0 : Qe.isPadSteppingSlots()) && void 0 !== ee && ee
      }
  },
  11001: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ie,
      c: () => ne,
      g: () => Ye,
      j: () => Re,
      l: () => ae,
      m: () => oe,
      q: () => Ke
    });
    let le = null;
    const Me = new Set,
      ae = ee => (le = ee, () => {
        if (le === ee) {
          le = null;
          for (const ee of Me) ee()
        }
      }),
      Re = ee => (Me.add(ee), () => {
        Me.delete(ee)
      }),
      ne = () => le,
      Ye = () => null !== le;
    let re = null;
    const oe = ee => {
        re = ee
      },
      Ke = () => {
        const ee = re;
        return re = null, ee
      },
      ie = (ee, Qe) => {
        var je, le;
        return null !== (je = null !== (le = ee.find((ee => ee.element === Qe))) && void 0 !== le ? le : ee.find((ee => ee.element.contains(Qe)))) && void 0 !== je ? je : null
      }
  },
  11012: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ae,
      f: () => Re
    });
    var le = je(69);
    const Me = new WeakMap,
      ae = ee => {
        var Qe, je;
        return null !== (Qe = null === (je = Me.get(ee)) || void 0 === je ? void 0 : je.current) && void 0 !== Qe ? Qe : null
      },
      Re = (ee, Qe) => {
        const je = (0, le.useRef)(Qe);
        je.current = Qe;
        const ae = (0, le.useRef)(null);
        (0, le.useEffect)((() => {
          const Qe = ee.current,
            le = ae.current;
          Qe !== le && (le && Me.get(le) === je && Me.delete(le), ae.current = Qe, Qe && Me.set(Qe, je))
        })), (0, le.useEffect)((() => () => {
          const ee = ae.current;
          ee && Me.get(ee) === je && Me.delete(ee), ae.current = null
        }), [])
      }
  },
  11167: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ne,
      g: () => re,
      j: () => Ke,
      m: () => oe,
      n: () => Ye,
      p: () => Ae
    });
    var le = je(28),
      Me = je(2375),
      ae = je(1726),
      Re = je(1704);
    const ne = ee => {
        var Qe, je;
        return (0, Re.k)() && null !== (Qe = null === (je = (0, ae.f)()) || void 0 === je ? void 0 : je.getGlyphForNoaAction(ee)) && void 0 !== Qe ? Qe : null
      },
      Ye = "controllerGlyph:",
      re = ee => {
        var Qe, je;
        return null !== (Qe = null === (je = (0, ae.f)()) || void 0 === je ? void 0 : je.getPadGlyphIconName(ee)) && void 0 !== Qe ? Qe : `${Ye}xbox/${ee}`
      },
      oe = ee => ee.startsWith(Ye),
      Ke = ee => {
        var Qe, je;
        return oe(ee) && null !== (Qe = null === (je = (0, ae.f)()) || void 0 === je ? void 0 : je.getPadGlyphIconUrl(ee)) && void 0 !== Qe ? Qe : null
      },
      ie = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", Re.c, Me.f, Me.e],
      Ae = ee => {
        const Qe = ie.map((Qe => le.i.subscribe(Qe, ee)));
        return () => {
          for (const ee of Qe) le.i.unsubscribe(ee)
        }
      }
  },
  10472: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Re,
      g: () => Ye,
      h: () => ae
    });
    const le = (ee, Qe) => {
        var je, le;
        return null !== (je = ee && (null === (le = Object.getOwnPropertyDescriptor(ee, Qe)) || void 0 === le ? void 0 : le.get)) && void 0 !== je ? je : null
      },
      Me = ee => {
        const Qe = ee.vendorName;
        return "string" === typeof Qe ? Qe : void 0
      },
      ae = ee => {
        const Qe = ee;
        return {
          index: Qe.index,
          id: Qe.id,
          connected: Qe.connected,
          mapping: Qe.mapping,
          buttons: Array.from(Qe.buttons, (ee => ({
            pressed: ee.pressed,
            value: ee.value
          }))),
          axes: Array.from(Qe.axes),
          vendorName: Me(ee)
        }
      },
      Re = ((ee, Qe) => {
        const je = le(ee, "index"),
          ae = le(ee, "id"),
          Re = le(ee, "connected"),
          ne = le(ee, "mapping"),
          Ye = le(ee, "buttons"),
          re = le(ee, "axes"),
          oe = le(Qe, "pressed"),
          Ke = le(Qe, "value");
        return je && ae && Re && ne && Ye && re && oe && Ke ? ee => {
          const Qe = Ye.call(ee),
            le = re.call(ee),
            ie = {
              index: Number(je.call(ee)),
              id: String(ae.call(ee)),
              connected: !0 === Re.call(ee),
              mapping: String(ne.call(ee)),
              buttons: [],
              axes: [],
              vendorName: Me(ee)
            };
          for (let je = 0; je < Qe.length; je++) ie.buttons.push({
            pressed: !0 === oe.call(Qe[je]),
            value: Number(Ke.call(Qe[je]))
          });
          for (let je = 0; je < le.length; je++) ie.axes.push(Number(le[je]));
          return ie
        } : null
      })("undefined" === typeof Gamepad ? null : Gamepad.prototype, "undefined" === typeof GamepadButton ? null : GamepadButton.prototype),
      ne = "undefined" === typeof Navigator ? null : Navigator.prototype.getGamepads,
      Ye = () => ne ? ne.call(navigator) : []
  },
  10517: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => re,
      d: () => oe,
      f: () => Ye,
      h: () => ne
    });
    var le = je(20),
      Me = je(1974),
      ae = je(2121);
    const Re = new Map,
      ne = (ee, Qe) => (Re.has(ee) && console.warn(`Gameplay blocker "${ee}" registered twice; the newer one replaces it.`), Re.set(ee, Qe), () => {
        Re.get(ee) === Qe && Re.delete(ee)
      }),
      Ye = () => (0, ae.d)(document.activeElement),
      re = function() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const [Qe, je] of Re)
          if (!ee.includes(Qe) && je()) return Qe;
        return null
      },
      oe = function() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return "inGame" === le.d.get("gameState") && (!(0, Me.q)() && (!Ye() && null === re(ee)))
      }
  },
  10462: (ee, Qe, je) => {
    je.d(Qe, {
      A: () => pe,
      D: () => ze,
      H: () => ce,
      K: () => Pe,
      O: () => Ne,
      S: () => re,
      W: () => ie,
      _: () => Ae,
      bb: () => Me,
      c: () => Te,
      cb: () => le,
      eb: () => Se,
      g: () => Be,
      gb: () => te,
      i: () => oe,
      jb: () => Le,
      k: () => Ye,
      kb: () => ve,
      n: () => ne,
      o: () => Ge,
      q: () => me,
      s: () => he,
      w: () => ae,
      y: () => Ke
    });
    const le = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "View", "Menu", "LS", "RS", "Up", "Down", "Left", "Right", "Home"],
      Me = le.length,
      ae = function() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return {
          values: new Array(Me).fill(0),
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
      Re = Object.fromEntries(le.map(((ee, Qe) => [ee, Qe]))),
      ne = ee => Re[ee],
      Ye = function(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .95;
        const le = Math.hypot(ee.x, ee.y);
        if (le <= Qe) return {
          x: 0,
          y: 0
        };
        const Me = Math.min(1, (le - Qe) / Math.max(1e-4, je - Qe));
        return {
          x: ee.x / le * Me,
          y: ee.y / le * Me
        }
      },
      re = ["exponential", "linear", "boost"],
      oe = (ee, Qe) => {
        const je = Math.hypot(ee.x, ee.y);
        if (0 === je) return {
          x: 0,
          y: 0
        };
        const le = ((ee, Qe) => {
          const je = Math.max(0, Math.min(1, ee));
          return "linear" === Qe ? je : je * je
        })(je, Qe);
        return {
          x: ee.x / je * le,
          y: ee.y / je * le
        }
      },
      Ke = .5,
      ie = .3,
      Ae = .2,
      we = ne("LT"),
      fe = ne("RT"),
      Ne = ee => ee === we || ee === fe,
      Pe = (ee, Qe) => {
        const je = ne(Qe);
        return Ne(je) ? ee[je] > .35 : ee[je] >= Ke
      },
      me = (ee, Qe) => ee.map(((ee, je) => Ne(je) ? Qe[je] ? ee > .35 : ee >= .55 : ee >= Ke)),
      pe = ["Up", "Down", "Left", "Right"],
      ce = ee => pe.includes(ee),
      ve = function(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .5;
        return Math.hypot(ee.x, ee.y) < Qe ? null : Math.abs(ee.x) > Math.abs(ee.y) ? ee.x > 0 ? "Right" : "Left" : ee.y > 0 ? "Down" : "Up"
      },
      Se = {
        initialDelayMs: 350,
        intervalMs: 120
      },
      he = {
        initialDelayMs: 350,
        intervalMs: 150
      },
      Ge = ["default", "slow", "off"],
      Fe = 800,
      ge = 250,
      te = (ee, Qe) => "off" === Qe ? null : "slow" === Qe ? {
        initialDelayMs: Math.max(ee.initialDelayMs, Fe),
        intervalMs: Math.max(ee.intervalMs, ge)
      } : ee;
    class Be {
      constructor(ee) {
        this.readTiming = ee, this.held = !1, this.timing = null, this.nextFireMs = 0
      }
      update(ee, Qe) {
        return ee ? this.held ? !!(this.timing && Qe >= this.nextFireMs) && (this.nextFireMs = Qe + this.timing.intervalMs, !0) : (this.held = !0, this.timing = this.readTiming(), this.nextFireMs = Qe + (null !== (je = null === (le = this.timing) || void 0 === le ? void 0 : le.initialDelayMs) && void 0 !== je ? je : 0), !0) : (this.held = !1, !1);
        var je, le
      }
      reset() {
        this.held = !1
      }
    }
    const ze = {
        initialDelayMs: 350,
        intervalMs: 80
      },
      Le = {
        initialDelayMs: 400,
        intervalMs: 90
      };
    class Te {
      constructor(ee) {
        this.timer = ee, this.direction = null
      }
      update(ee, Qe) {
        return ee !== this.direction && (this.timer.reset(), this.direction = ee), this.timer.update(null !== ee, Qe) ? ee : null
      }
      reset() {
        this.timer.reset(), this.direction = null
      }
    }
  },
  11018: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Me,
      c: () => ae
    });
    let le = -1 / 0;
    const Me = () => {
        le = performance.now()
      },
      ae = ee => performance.now() - le < ee
  },
  10968: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Re,
      g: () => ae
    });
    var le = je(10487),
      Me = je(10462);
    const ae = ee => (0, Me.gb)(ee, (0, le.g)().buttonRepeat),
      Re = ee => new Me.g((() => ae(ee)))
  },
  10501: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Ye,
      d: () => ae,
      h: () => ne
    });
    var le = je(28),
      Me = je(10487);
    const ae = (ee, Qe) => "OpenShop" === ee ? "shop" === Qe : "OpenLobbyLeaderboard" !== ee || "leaderboard" === Qe;
    let Re = !1;
    const ne = ee => {
        ee !== Re && (Re = ee, le.i.iK(Me.d, (0, Me.g)()))
      },
      Ye = () => ((ee, Qe) => "shop" === ee && Qe ? "shop" : "leaderboard")((0, Me.g)().leaderboardButton, Re)
  },
  10497: (ee, Qe, je) => {
    je.d(Qe, {
      $: () => we,
      B: () => ne,
      D: () => ve,
      G: () => ie,
      J: () => Ae,
      M: () => Ke,
      P: () => ce,
      Q: () => re,
      R: () => Pe,
      S: () => ge,
      U: () => pe,
      Y: () => fe,
      _: () => Ne,
      bb: () => me,
      c: () => qe,
      d: () => We,
      eb: () => Le,
      g: () => te,
      i: () => Re,
      ib: () => ae,
      jb: () => Se,
      k: () => Fe,
      lb: () => Je,
      nb: () => Ge,
      o: () => he,
      p: () => Te,
      s: () => Ue,
      t: () => oe,
      x: () => Ye
    });
    var le = je(10482),
      Me = je(10462);
    const ae = {
        min: 25,
        max: 500,
        step: 5
      },
      Re = {
        min: 25,
        max: 100,
        step: 5
      },
      ne = {
        min: 0,
        max: .4,
        step: .01
      },
      Ye = {
        min: 25,
        max: 300,
        step: 5
      },
      re = {
        min: .5,
        max: 6,
        step: .1
      },
      oe = (ee, Qe) => {
        if (!Number.isFinite(ee)) return Qe.min;
        const je = Qe.min + Math.round((ee - Qe.min) / Qe.step) * Qe.step,
          le = Math.min(Qe.max, Math.max(Qe.min, je));
        return Math.round(1e3 * le) / 1e3
      },
      Ke = ee => `${Math.round(ee)}%`,
      ie = ee => Ke(100 * ee),
      Ae = ee => `${ee.toFixed(1)}\xd7`,
      we = [{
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
      fe = [{
        value: "exponential",
        labelKey: "controller:settingsCurveExponential"
      }, {
        value: "linear",
        labelKey: "controller:settingsCurveLinear"
      }, {
        value: "boost",
        labelKey: "controller:settingsCurveBoost"
      }],
      Ne = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "focus",
        labelKey: "controller:settingsMenuNavFocus"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      Pe = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "slot",
        labelKey: "controller:settingsInventoryNavSlot"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      me = [{
        value: "wheel",
        labelKey: "controller:settingsQuickChatWheel"
      }, {
        value: "off",
        labelKey: "controller:settingsQuickChatOff"
      }],
      pe = [{
        value: "shop",
        labelKey: "controller:settingsLeaderboardButtonShop"
      }, {
        value: "leaderboard",
        labelKey: "controller:settingsLeaderboardButtonLeaderboard"
      }],
      ce = [{
        value: "always",
        labelKey: "controller:settingsGyroAlways"
      }, {
        value: "aiming",
        labelKey: "controller:settingsGyroWhileAiming"
      }, {
        value: "button",
        labelKey: "controller:settingsGyroWhileButton"
      }],
      ve = [{
        value: "tapHold",
        labelKey: "controller:settingsEmoteButtonTapHold"
      }, {
        value: "wheel",
        labelKey: "controller:settingsEmoteButtonWheel"
      }],
      Se = [{
        value: "toggle",
        labelKey: "controller:settingsSneakToggle"
      }, {
        value: "hold",
        labelKey: "controller:settingsSneakHold"
      }],
      he = [{
        value: "default",
        labelKey: "controller:settingsButtonRepeatDefault"
      }, {
        value: "slow",
        labelKey: "controller:settingsButtonRepeatSlow"
      }, {
        value: "off",
        labelKey: "controller:settingsButtonRepeatOff"
      }],
      Ge = [{
        value: "short",
        labelKey: "controller:settingsTapHoldShort"
      }, {
        value: "medium",
        labelKey: "controller:settingsTapHoldMedium"
      }, {
        value: "long",
        labelKey: "controller:settingsTapHoldLong"
      }],
      Fe = [{
        value: "hold",
        labelKey: "controller:settingsAttackHold"
      }, {
        value: "toggle",
        labelKey: "controller:settingsAttackToggle"
      }],
      ge = {
        southpaw: "controller:settingsLayoutSouthpaw",
        triggersSwapped: "controller:settingsLayoutTriggersSwapped"
      },
      te = {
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
      Be = {
        gameplay: "controller:settingsGroupGameplay",
        menu: "controller:settingsGroupMenus",
        inventory: "controller:settingsGroupInventory",
        keyboard: "controller:settingsGroupKeyboard"
      },
      ze = [{
        kind: "fixed",
        stick: "move",
        labelKey: "controller:settingsActionMove"
      }, {
        kind: "fixed",
        stick: "look",
        labelKey: "controller:settingsActionLook"
      }],
      Le = le.i.map((ee => {
        let {
          group: Qe,
          actions: je
        } = ee;
        const le = je.map((ee => ({
          kind: "action",
          action: ee
        })));
        return {
          titleKey: Be[Qe],
          rows: "gameplay" === Qe ? [...ze, ...le] : le
        }
      })),
      Te = Me.cb.filter((ee => "Home" !== ee)),
      Ue = 1e4;
    class qe {
      constructor(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
        this.cancelButton = ee, this.openButton = Qe, this.accepts = je, this.startMs = null, this.ignoredUntilMs = new Map, this.cancelDownAtMs = null
      }
      update(ee, Qe) {
        var je;
        this.updateIgnored(ee, Qe);
        const le = Qe - (null !== (je = this.startMs) && void 0 !== je ? je : Qe) >= 250;
        for (const Me of Te)
          if (Me !== this.cancelButton && le && !this.ignoredUntilMs.has(Me) && ee.wasPressed(Me) && this.accepts(Me)) return {
            kind: "bind",
            button: Me
          };
        if (this.ignoredUntilMs.has(this.cancelButton)) return null;
        if (ee.wasPressed(this.cancelButton)) {
          if (!this.accepts(this.cancelButton)) return {
            kind: "cancel"
          };
          this.cancelDownAtMs = Qe
        }
        return null === this.cancelDownAtMs ? null : ee.isHeld(this.cancelButton) && Qe - this.cancelDownAtMs >= 700 ? (this.cancelDownAtMs = null, {
          kind: "bind",
          button: this.cancelButton
        }) : ee.wasReleased(this.cancelButton) ? (this.cancelDownAtMs = null, {
          kind: "cancel"
        }) : null
      }
      getBindHoldProgress(ee) {
        return null === this.cancelDownAtMs ? 0 : Math.min(1, (ee - this.cancelDownAtMs) / 700)
      }
      updateIgnored(ee, Qe) {
        if (null === this.startMs) {
          this.startMs = Qe;
          for (const Qe of Te) ee.isDown(Qe) && this.ignoredUntilMs.set(Qe, 1 / 0);
          this.openButton && !this.ignoredUntilMs.has(this.openButton) && this.ignoredUntilMs.set(this.openButton, Qe + 250)
        }
        for (const [je, le] of this.ignoredUntilMs) {
          const Me = ee.isDown(je);
          le === 1 / 0 ? Me || je !== this.openButton ? Me || this.ignoredUntilMs.delete(je) : this.ignoredUntilMs.set(je, Qe + 250) : Qe >= le ? this.ignoredUntilMs.delete(je) : Me && this.ignoredUntilMs.set(je, 1 / 0)
        }
      }
    }
    const Je = 6e3;
    class We {
      constructor() {
        this.downAtMs = null, this.pressesAtMs = []
      }
      update(ee, Qe) {
        let {
          pressed: je,
          held: le
        } = ee;
        if (je) {
          const ee = this.pressesAtMs.at(-1);
          if (this.pressesAtMs = void 0 !== ee && Qe - ee < 1500 ? [...this.pressesAtMs, Qe] : [Qe], this.pressesAtMs.length >= 3) return 1
        }
        return le ? (this.downAtMs ??= Qe, Math.min(1, (Qe - this.downAtMs) / 1500)) : (this.downAtMs = null, 0)
      }
    }
  },
  10476: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Me
    });
    const le = ee => ({
        pressed: ee,
        value: ee ? 1 : 0
      }),
      Me = ee => {
        const Qe = Qe => {
            var je;
            return null !== (je = ee.buttons[Qe]) && void 0 !== je ? je : le(!1)
          },
          je = Qe => {
            var je;
            return null !== (je = ee.axes[Qe]) && void 0 !== je ? je : 0
          },
          Me = ee.axes.length > 9,
          ae = Me ? (ee => {
            const Qe = 0 !== ee;
            return {
              up: Qe && (ee >= -1 && ee < -.7 || ee >= .95 && ee <= 1),
              right: Qe && ee >= -.75 && ee < -.1,
              down: Qe && ee >= -.2 && ee < .45,
              left: Qe && ee >= .4 && ee <= 1
            }
          })(je(9)) : {
            up: je(5) < -.5,
            down: je(5) > .5,
            left: je(4) < -.5,
            right: je(4) > .5
          };
        return {
          ...ee,
          mapping: "standard",
          buttons: [Qe(1), Qe(2), Qe(0), Qe(3), Qe(4), Qe(5), Qe(6), Qe(7), Qe(8), Qe(9), Qe(10), Qe(11), le(ae.up), le(ae.down), le(ae.left), le(ae.right), Qe(12)],
          axes: [je(0), je(1), je(2), je(Me ? 5 : 3)]
        }
      }
  },
  11034: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ae,
      f: () => Me
    });
    let le = null;
    const Me = function(ee) {
        const Qe = {
          cycle: ee,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return le = Qe, () => {
          le === Qe && (le = null)
        }
      },
      ae = () => {
        var ee;
        return null !== (ee = le) && void 0 !== ee && ee.canCycle() ? le.cycle : null
      }
  },
  7081: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ae,
      d: () => Re
    });
    var le = je(69);
    const Me = new WeakMap,
      ae = ee => {
        var Qe;
        const je = ee.closest("[data-pad-slider]");
        return je && null !== (Qe = Me.get(je)) && void 0 !== Qe ? Qe : null
      },
      Re = (ee, Qe) => {
        const je = (0, le.useRef)(Qe);
        je.current = Qe, (0, le.useEffect)((() => {
          if (ee.current) return ((ee, Qe) => (Me.set(ee, Qe), () => {
            Me.get(ee) === Qe && Me.delete(ee)
          }))(ee.current, {
            adjust: ee => {
              je.current.adjust(ee)
            },
            setFraction: ee => {
              je.current.setFraction(ee)
            },
            endDrag: () => {
              je.current.endDrag()
            }
          })
        }), [ee])
      }
  },
  11150: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Me,
      f: () => Re,
      h: () => ae,
      j: () => le,
      k: () => ne,
      o: () => re,
      r: () => oe
    });
    const le = "controllerActionWheelOpen",
      Me = "controllerActionWheelAim",
      ae = "controllerActionWheelCommit",
      Re = "controllerActionWheelClose",
      ne = "controllerActionWheelPick";
    let Ye = !1;
    const re = () => Ye,
      oe = ee => {
        Ye = ee
      }
  },
  11148: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ae,
      e: () => Me
    });
    let le = 0;
    const Me = () => {
        le++
      },
      ae = () => le
  },
  11028: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Ye,
      c: () => Me,
      f: () => Re,
      j: () => ae,
      l: () => le,
      m: () => re
    });
    const le = "controllerQuickChatWheelOpen",
      Me = "controllerQuickChatWheelAim",
      ae = "controllerQuickChatWheelCommit",
      Re = "controllerQuickChatWheelClose";
    let ne = !1;
    const Ye = () => ne,
      re = ee => {
        ne = ee
      }
  },
  11044: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ae,
      d: () => Me
    });
    var le = je(28);
    const Me = "localBlockBroken";

    function ae() {
      return {
        onPlayerChangeBlock(ee, Qe, je, ae, Re, ne) {
          "Air" === ne && le.i.iK(Me)
        }
      }
    }
  },
  11037: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Me
    });
    var le = je(1480);

    function Me(ee, Qe) {
      var je, Me;
      try {
        const je = (0, le.e)();
        if ("function" === typeof je) {
          const le = new je(ee, Qe);
          if (le.type === ee) return le
        }
      } catch {}
      const ae = document.createEvent("Event");
      return ae.initEvent(ee, null !== (je = null === Qe || void 0 === Qe ? void 0 : Qe.bubbles) && void 0 !== je && je, null !== (Me = null === Qe || void 0 === Qe ? void 0 : Qe.cancelable) && void 0 !== Me && Me), ae
    }
  },
  11097: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Re
    });
    var le = je(11099),
      Me = je(735),
      ae = je(799);

    function Re(ee) {
      var Qe, je;
      if ((0, Me.F)(ee)) return !0;
      const Re = null !== (Qe = null === (je = ae.siteUsedData[ae.siteUsed]) || void 0 === je ? void 0 : je.adConfig.showRewardedAds) && void 0 !== Qe && Qe;
      for (const Me in ee) {
        const Qe = ee[Me];
        if (null !== Qe && void 0 !== Qe && Qe.items)
          for (const ee in Qe.items)
            if ((0, le.k)(Qe.items[ee], Re)) return !1
      }
      return !0
    }
  },
  11159: () => {},
  10526: (ee, Qe, je) => {
    var le = {
      "./nintendo/A.svg": 10535,
      "./nintendo/B.svg": 10537,
      "./nintendo/Down.svg": 10543,
      "./nintendo/Home.svg": 10550,
      "./nintendo/LB.svg": 10557,
      "./nintendo/LS.svg": 10565,
      "./nintendo/LT.svg": 10568,
      "./nintendo/Left.svg": 10572,
      "./nintendo/LeftStick.svg": 10579,
      "./nintendo/Menu.svg": 10587,
      "./nintendo/RB.svg": 10594,
      "./nintendo/RS.svg": 10600,
      "./nintendo/RT.svg": 10606,
      "./nintendo/Right.svg": 10608,
      "./nintendo/RightStick.svg": 10612,
      "./nintendo/Up.svg": 10620,
      "./nintendo/View.svg": 10622,
      "./nintendo/X.svg": 10630,
      "./nintendo/Y.svg": 10638,
      "./playstation/A.svg": 10641,
      "./playstation/B.svg": 10649,
      "./playstation/Down.svg": 10655,
      "./playstation/Home.svg": 10659,
      "./playstation/LB.svg": 10662,
      "./playstation/LS.svg": 10670,
      "./playstation/LT.svg": 10675,
      "./playstation/Left.svg": 10682,
      "./playstation/LeftStick.svg": 10688,
      "./playstation/Menu.svg": 10693,
      "./playstation/RB.svg": 10695,
      "./playstation/RS.svg": 10702,
      "./playstation/RT.svg": 10706,
      "./playstation/Right.svg": 10710,
      "./playstation/RightStick.svg": 10719,
      "./playstation/Up.svg": 10728,
      "./playstation/View.svg": 10737,
      "./playstation/X.svg": 10743,
      "./playstation/Y.svg": 10750,
      "./steamdeck/A.svg": 10757,
      "./steamdeck/B.svg": 10763,
      "./steamdeck/Down.svg": 10768,
      "./steamdeck/Home.svg": 10773,
      "./steamdeck/LB.svg": 10779,
      "./steamdeck/LS.svg": 10784,
      "./steamdeck/LT.svg": 10786,
      "./steamdeck/Left.svg": 10789,
      "./steamdeck/LeftStick.svg": 10792,
      "./steamdeck/Menu.svg": 10796,
      "./steamdeck/RB.svg": 10800,
      "./steamdeck/RS.svg": 10806,
      "./steamdeck/RT.svg": 10812,
      "./steamdeck/Right.svg": 10815,
      "./steamdeck/RightStick.svg": 10822,
      "./steamdeck/Up.svg": 10826,
      "./steamdeck/View.svg": 10831,
      "./steamdeck/X.svg": 10839,
      "./steamdeck/Y.svg": 10848,
      "./xbox/A.svg": 10854,
      "./xbox/B.svg": 10861,
      "./xbox/Down.svg": 10869,
      "./xbox/Home.svg": 10878,
      "./xbox/LB.svg": 10883,
      "./xbox/LS.svg": 10891,
      "./xbox/LT.svg": 10898,
      "./xbox/Left.svg": 10902,
      "./xbox/LeftStick.svg": 10907,
      "./xbox/Menu.svg": 10912,
      "./xbox/RB.svg": 10919,
      "./xbox/RS.svg": 10926,
      "./xbox/RT.svg": 10931,
      "./xbox/Right.svg": 10934,
      "./xbox/RightStick.svg": 10939,
      "./xbox/Up.svg": 10945,
      "./xbox/View.svg": 10951,
      "./xbox/X.svg": 10955,
      "./xbox/Y.svg": 10961
    };

    function Me(ee) {
      var Qe = ae(ee);
      return je(Qe)
    }

    function ae(ee) {
      if (!je.o(le, ee)) {
        var Qe = new Error("Cannot find module '" + ee + "'");
        throw Qe.code = "MODULE_NOT_FOUND", Qe
      }
      return le[ee]
    }
    Me.keys = function() {
      return Object.keys(le)
    }, Me.resolve = ae, ee.exports = Me, Me.id = 10526
  },
  10535: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/A.926fb88933484dfbde14.svg"
  },
  10537: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/B.9f5ec099f78f84e44427.svg"
  },
  10543: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  10550: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  10557: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/LB.3a20b15927b55d5d8b60.svg"
  },
  10565: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  10568: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/LT.9fdc5e69011b9d41f50a.svg"
  },
  10572: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  10579: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10587: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Menu.c903a662eb685211e52e.svg"
  },
  10594: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/RB.bba470ddb76ceec5d168.svg"
  },
  10600: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  10606: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/RT.e5a9fbcc3c79550111ca.svg"
  },
  10608: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  10612: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10620: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  10622: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/View.0c9378b5d720a636d50d.svg"
  },
  10630: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/X.c9377519af94e6dce1d7.svg"
  },
  10638: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Y.62d8c17731dd2e172426.svg"
  },
  10641: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/A.958a6de9474f8d0c9caf.svg"
  },
  10649: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/B.d05958bfa88a1162b47a.svg"
  },
  10655: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Down.db68fb3980768eb54671.svg"
  },
  10659: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  10662: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/LB.37a3c5128c958ec2a0c2.svg"
  },
  10670: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/LS.15b0cc5bf3f2fe7bbd8b.svg"
  },
  10675: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/LT.5412ae5222c69f8c833f.svg"
  },
  10682: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Left.4457b2895ce94a5df32e.svg"
  },
  10688: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10693: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Menu.1e8427f8133c9d456c53.svg"
  },
  10695: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/RB.c96c4aa2590209e930c7.svg"
  },
  10702: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/RS.8d70d147cf1ab136e845.svg"
  },
  10706: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/RT.1e4691bb5a7c049693df.svg"
  },
  10710: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Right.a1e101413040c540b879.svg"
  },
  10719: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10728: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Up.7544a65ad4f611a55775.svg"
  },
  10737: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/View.003cae39de89cae0b9d8.svg"
  },
  10743: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/X.d88b6e62dd8fb4bda32a.svg"
  },
  10750: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Y.428d3e70775877892f82.svg"
  },
  10757: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  10763: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  10768: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  10773: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Home.ea8b009cfa9562aa644e.svg"
  },
  10779: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/LB.f283d355d22fc107d6d6.svg"
  },
  10784: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  10786: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/LT.13e66c122e7ee04bb876.svg"
  },
  10789: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  10792: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10796: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Menu.90fc4e918900eb5062a0.svg"
  },
  10800: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/RB.918a7f16dc054d96b6f3.svg"
  },
  10806: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  10812: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/RT.a0523211130959598bed.svg"
  },
  10815: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  10822: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10826: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  10831: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/View.0bc952e292c28c3baac2.svg"
  },
  10839: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  10848: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  },
  10854: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  10861: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  10869: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  10878: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Home.8898f76b20962fe52ab7.svg"
  },
  10883: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/LB.689ba3703ae248f2e4cc.svg"
  },
  10891: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  10898: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/LT.9c2d10d335ab5c590525.svg"
  },
  10902: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  10907: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10912: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Menu.9e485791ea97009871ca.svg"
  },
  10919: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/RB.7ee5ce48dd551f993f80.svg"
  },
  10926: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  10931: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/RT.903ecadc55a9e9e00f07.svg"
  },
  10934: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  10939: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10945: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  10951: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/View.3c5eeb34f0413bde4a65.svg"
  },
  10955: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  10961: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);