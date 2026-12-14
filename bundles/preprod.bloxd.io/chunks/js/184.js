export const id = 184;
export const ids = [184];
export const modules = {
  11849: (pp, op, gp) => {
    gp.d(op, {
      c: () => Dp
    });
    var Zp = gp(18),
      Tp = gp(1521),
      zp = gp(9338),
      Op = gp(1620);

    function Dp(pp) {
      let {
        note: op
      } = pp;
      const {
        t: gp
      } = (0, Tp.D)(), {
        clientEscMenuOptions: Dp
      } = (0, Zp.m)(["clientEscMenuOptions"]);
      return (0, Op.jsx)(zp.d, {
        label: gp("touchSettings:actionButtons"),
        checked: Dp.touchActionButtons,
        onClick: pp => {
          Zp.b.setClientEscMenuOptions({
            touchActionButtons: pp
          })
        },
        circleInfoText: gp("touchSettings:actionButtonsInfo"),
        note: op
      })
    }
  },
  11833: (pp, op, gp) => {
    gp.d(op, {
      c: () => kp,
      g: () => Lp
    });
    gp(11842);
    var Zp = gp(1521),
      Tp = gp(64),
      zp = gp(2573),
      Op = gp(2581),
      Dp = gp(1396),
      ap = gp.n(Dp),
      Bp = gp(1607),
      Ip = gp(1954),
      lp = gp(18),
      bp = gp(106),
      jp = gp(828),
      qp = gp(9338),
      Cp = gp(4239),
      ip = gp(988),
      Up = gp(2586),
      rp = gp(2595),
      dp = gp(11847),
      Vp = gp(11849),
      vp = gp(11858),
      Sp = gp(11863),
      Rp = gp(11873),
      Fp = gp(11888),
      Ap = gp(1620);

    function yp() {
      return (0, Ap.jsxs)(Ap.Fragment, {
        children: [(0, Ap.jsx)(Fp.e, {}), (0, Ap.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Ap.jsx)(Sp.e, {}), (0, Ap.jsx)(vp.e, {}), (0, Ap.jsx)(Vp.c, {}), (0, Ap.jsx)(Rp.b, {})]
        })]
      })
    }
    var sp = gp(11960),
      Jp = gp(6506);

    function Lp() {
      const {
        t: pp
      } = (0, Zp.D)(), {
        isTouchScreen: op,
        clientEscMenuOptions: gp,
        gameState: Op
      } = (0, lp.m)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), Dp = (0, Cp.h)("ezBridging"), ap = (0, Cp.h)("ezTowering"), Bp = "inGame" !== Op || !0 === Dp, Up = (0, ip.e)(), rp = null !== Up && ("inGame" !== Op || !0 === ap), [, Vp] = (0, Tp.useReducer)((pp => pp + 1), 0), vp = (0, dp.e)(), [Sp, Rp] = (0, Tp.useState)(Jp.d);
      return (0, Ap.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [vp && (0, Ap.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, Ap.jsx)("div", {
            children: pp("controller:settingsControlsNote")
          }), (0, Ap.jsx)(Ip.Y, {
            onClick: () => {
              lp.b.set({
                openSettingsCategory: "controller"
              })
            },
            children: pp("controller:settingsOpenController")
          })]
        }), (0, bp.isTouchscreen)() && !(0, bp.isMobile)() && (0, Ap.jsx)(qp.d, {
          label: pp("settingsMenu:useTouchControls"),
          checked: Sp,
          onClick: pp => {
            (0, Jp.b)(pp), Rp(pp)
          }
        }), op && (0, Ap.jsx)(yp, {}), "mouseOnly" !== (0, jp.e)() && (0, Ap.jsx)(qp.i, {
          name: pp("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: gp.touchscreenSensitivity,
          onChange: pp => {
            lp.b.setClientEscMenuOptions({
              touchscreenSensitivity: pp
            })
          }
        }), !(0, bp.isMobile)() && (0, Ap.jsx)(qp.i, {
          name: pp("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: gp.mouseSensitivity,
          onChange: pp => {
            lp.b.setClientEscMenuOptions({
              mouseSensitivity: pp
            })
          }
        }), (0, Ap.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Bp && (0, Ap.jsx)(qp.d, {
            label: pp("settingsMenu:ezBridging"),
            checked: gp.ezBridging,
            onClick: pp => {
              lp.b.setClientEscMenuOptions({
                ezBridging: pp
              })
            },
            circleInfoText: pp("settingsMenu:ezBridgingInfo")
          }), rp && (0, Ap.jsx)(qp.d, {
            label: pp("settingsMenu:ezTowering"),
            checked: gp.ezTowering,
            onClick: pp => {
              lp.b.setClientEscMenuOptions({
                ezTowering: pp
              })
            },
            circleInfoText: pp("jump" === Up ? "ezTowering:jumpInfo" : "settingsMenu:ezToweringInfo")
          }), (0, Ap.jsx)(qp.d, {
            label: pp("settingsMenu:disableBunnyHopping"),
            checked: gp.disableBunnyHopping,
            onClick: pp => {
              lp.b.setClientEscMenuOptions({
                disableBunnyHopping: pp
              })
            }
          }), (0, Ap.jsx)(qp.d, {
            label: pp("settingsMenu:crouchToggle"),
            checked: gp.crouchIsToggle,
            onClick: pp => {
              lp.b.setClientEscMenuOptions({
                crouchIsToggle: pp
              })
            },
            circleInfoText: pp("settingsMenu:crouchToggleInfo")
          }), (0, Ap.jsx)(qp.d, {
            label: pp("settingsMenu:hideUiToggle"),
            checked: gp.hideUiIsToggle,
            onClick: pp => {
              lp.b.setClientEscMenuOptions({
                hideUiIsToggle: pp
              })
            },
            circleInfoText: pp("settingsMenu:hideUiToggleInfo")
          })]
        }), (op || vp) && (0, Ap.jsx)(sp.c, {}), !(0, bp.isMobile)() && (0, Ap.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, Ap.jsx)("div", {
            className: "SliderText",
            children: pp("settingsMenu:keyBindings")
          }), zp.d.map((op => (0, Ap.jsx)(kp, {
            title: pp(op.name.translationKey, op.name.params),
            defaultOpen: zp.f.has(op.id),
            children: op.actions.map((pp => (0, Ap.jsx)(Mp, {
              noaAction: pp,
              forceUpdate: Vp,
              clashesWith: op.clashesWith,
              showPadGlyph: vp
            }, pp)))
          }, op.name.translationKey))), (0, Ap.jsx)(Ip.T, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, zp.H)(), Vp()
            },
            children: pp("controls:resetBindings")
          })]
        })]
      })
    }

    function kp(pp) {
      let {
        title: op,
        defaultOpen: gp,
        children: Zp
      } = pp;
      const [zp, Op] = (0, Tp.useState)(gp);
      return (0, Ap.jsxs)("div", {
        className: ap()("ControlsSection", {
          Collapsed: !zp
        }),
        children: [(0, Ap.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            Op(!zp)
          },
          children: [(0, Ap.jsx)("div", {
            className: "ControlsSectionTitle",
            children: op
          }), (0, Ap.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), zp && (0, Ap.jsx)("div", {
          className: "ControlsSectionRows",
          children: Zp
        })]
      })
    }

    function Mp(pp) {
      let {
        noaAction: op,
        forceUpdate: gp,
        clashesWith: Dp,
        showPadGlyph: lp
      } = pp;
      const {
        t: bp
      } = (0, Zp.D)(), jp = (0, rp.c)(op), [qp, Cp] = (0, Tp.useState)(!1), [ip, dp] = (0, Tp.useState)("controls:clickToEnterNewBinding"), [Vp, vp] = (0, Tp.useState)(null), [Sp, Rp] = (0, Tp.useState)(null), Fp = (0, Tp.useRef)(null);
      (0, Tp.useEffect)((() => {
        qp && Fp.current && Fp.current.focus()
      }), [qp]);
      const yp = zp.x[op].filter((pp => Op.g[pp]));
      let sp = null;
      const Jp = [],
        Lp = Dp.flatMap((pp => {
          var op, gp;
          return null !== (op = null === (gp = zp.d.find((op => op.id === pp))) || void 0 === gp ? void 0 : gp.actions) && void 0 !== op ? op : []
        }));
      for (const Zp of Lp) {
        if (Zp === op) continue;
        const pp = zp.x[Zp];
        for (const op of pp) yp.includes(op) && Jp.push(bp(zp.A[Zp].translationKey, zp.A[Zp].params))
      }
      Jp.length > 0 && (sp = bp("controls:sharedBindingsWarning") + " ", sp += Jp.join(", "));
      const kp = () => {
          Cp(!1), vp(null), dp("controls:clickToEnterNewBinding"), Rp(null)
        },
        Mp = () => "BindingInput_" + op;
      return (0, Ap.jsxs)(Bp.b, {
        level: 3,
        surface: "panel",
        className: ap()("ControlRow", {
          WarningBorder: null !== sp
        }),
        children: [(0, Ap.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, Ap.jsxs)("div", {
            className: "ControlName",
            children: [bp(zp.A[op].translationKey, zp.A[op].params), lp && jp && (0, Ap.jsx)(Up.b, {
              glyph: jp,
              className: "ControlPadGlyph"
            })]
          }), (0, Ap.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, Ap.jsxs)("div", {
              className: "ControlBindingsList",
              children: [yp.map((pp => (0, Ap.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, Ap.jsx)("div", {
                  children: (0, zp.k)(pp)
                }), (0, Ap.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const Zp = (0, zp.D)(op, pp);
                    Zp.isError() ? Rp(Zp.asError().message) : Rp(null), gp()
                  },
                  children: "\xd7"
                })]
              }, pp))), !qp && (0, Ap.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                onClick: () => {
                  Cp(!0), Rp(null)
                },
                children: (0, Ap.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), qp && (0, Ap.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, Ap.jsxs)("div", {
                className: "InputContainer",
                children: [(0, Ap.jsx)("div", {
                  className: "InputOverlay",
                  children: Vp ? (0, zp.k)(Vp) : (0, Ap.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: bp(ip)
                  })
                }), (0, Ap.jsx)("input", {
                  ref: Fp,
                  id: Mp(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: pp => {
                    if ("Escape" === pp.code) return kp(), pp.preventDefault(), void pp.stopPropagation();
                    const op = pp.code;
                    Op.c.includes(op) ? (Rp(null), vp(op)) : (Rp("controls:keyIsReserved"), vp(null)), pp.preventDefault(), pp.stopPropagation()
                  },
                  onMouseDown: pp => {
                    const op = "Mouse" + (pp.button + 1);
                    document.activeElement && document.activeElement.id === Mp() ? Op.c.includes(op) ? (Rp(null), vp(op)) : (Rp("controls:keyIsReserved"), vp(null)) : dp("controls:enterNewBinding"), pp.stopPropagation()
                  },
                  onBlur: () => {
                    dp("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, Ap.jsx)(Ip.d, {
                onPointerDown: pp => {
                  pp.preventDefault()
                },
                onClick: () => {
                  (0, zp.c)(op, Vp), gp(), kp()
                },
                className: "ControlBindingAddButton",
                disabled: null === Vp,
                children: bp("general:add")
              }), (0, Ap.jsx)("div", {
                className: "ControlBindingAddCancel",
                onClick: () => {
                  kp()
                },
                children: "\xd7"
              })]
            }), Sp && (0, Ap.jsx)("div", {
              className: "ControlBindingError",
              children: bp(Sp)
            })]
          })]
        }), sp && (0, Ap.jsx)("div", {
          className: "ControlRowWarning",
          children: sp
        })]
      })
    }
  },
  11896: (pp, op, gp) => {
    gp.d(op, {
      d: () => Op
    });
    var Zp = gp(64),
      Tp = gp(1875),
      zp = gp(1620);
    const Op = (0, Zp.forwardRef)((function(pp, op) {
      let {
        icon: gp,
        title: Zp,
        sub: Op,
        expanded: Dp,
        onClick: ap
      } = pp;
      return (0, zp.jsxs)("button", {
        ref: op,
        type: "button",
        className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
        "aria-expanded": Dp,
        onClick: ap,
        children: [(0, zp.jsx)(Tp.e, {
          name: gp,
          className: "FeaturedSettingsEntryIcon"
        }), (0, zp.jsxs)("span", {
          className: "FeaturedSettingsEntryText",
          children: [(0, zp.jsx)("span", {
            className: "FeaturedSettingsEntryTitle",
            children: Zp
          }), (0, zp.jsx)("span", {
            className: "FeaturedSettingsEntrySub",
            children: Op
          })]
        }), (0, zp.jsx)("span", {
          className: "FeaturedSettingsEntryChevron",
          children: "\u25be"
        })]
      })
    }))
  },
  11858: (pp, op, gp) => {
    gp.d(op, {
      e: () => Bp
    });
    var Zp = gp(432),
      Tp = gp(18),
      zp = gp(1521),
      Op = gp(9338),
      Dp = gp(1620);
    const ap = {
      floating: "settingsMenu:joystickFloating",
      fixed_shown: "settingsMenu:joystickFixed",
      fixed_hidden: "settingsMenu:joystickHidden"
    };

    function Bp() {
      const {
        t: pp
      } = (0, zp.D)(), {
        joystickMode: op,
        touchSpeedCurve: gp,
        autorun: Bp,
        jumpLock: Ip,
        touchEdgeGuard: lp
      } = (0, Tp.m)(["clientEscMenuOptions"]).clientEscMenuOptions;
      return (0, Dp.jsxs)(Dp.Fragment, {
        children: [(0, Dp.jsx)(Op.f, {
          label: pp("settingsMenu:joystick"),
          options: Zp.yb.map((op => ({
            value: op,
            label: pp(ap[op])
          }))),
          value: op,
          onChange: pp => {
            Tp.b.setClientEscMenuOptions({
              joystickMode: pp
            })
          },
          circleInfoText: pp("settingsMenu:joystickInfo")
        }), (0, Dp.jsx)(Op.d, {
          label: pp("settingsMenu:preciseWalking"),
          checked: gp,
          onClick: pp => {
            Tp.b.setClientEscMenuOptions({
              touchSpeedCurve: pp
            })
          },
          circleInfoText: pp("settingsMenu:preciseWalkingInfo")
        }), (0, Dp.jsx)(Op.d, {
          label: pp("settingsMenu:autoRun"),
          checked: Bp,
          onClick: pp => {
            Tp.b.setClientEscMenuOptions({
              autorun: pp
            })
          },
          circleInfoText: pp("settingsMenu:autoRunInfo")
        }), (0, Dp.jsx)(Op.d, {
          label: pp("settingsMenu:jumpLock"),
          checked: Ip,
          onClick: pp => {
            Tp.b.setClientEscMenuOptions({
              jumpLock: pp
            })
          },
          circleInfoText: pp("settingsMenu:jumpLockInfo")
        }), (0, Dp.jsx)(Op.d, {
          label: pp("touchSettings:stopAtEdges"),
          checked: lp,
          onClick: pp => {
            Tp.b.setClientEscMenuOptions({
              touchEdgeGuard: pp
            })
          },
          circleInfoText: pp("touchSettings:stopAtEdgesInfo")
        })]
      })
    }
  },
  11960: (pp, op, gp) => {
    gp.d(op, {
      c: () => qp
    });
    var Zp = gp(441),
      Tp = gp(64),
      zp = gp(11725),
      Op = gp(11722),
      Dp = gp(1521),
      ap = gp(1875),
      Bp = gp(1607),
      Ip = gp(1954),
      lp = gp(2279),
      bp = gp(11833),
      jp = gp(1620);

    function qp() {
      const {
        t: pp
      } = (0, Dp.D)(), op = (0, zp.n)(), gp = Op.f.filter((pp => void 0 !== op[pp])).length;
      return (0, jp.jsx)("div", {
        className: "ControlsContainer QuickChatPhrasesSection",
        children: (0, jp.jsxs)(bp.c, {
          title: pp("quickChat:settingsTitle"),
          defaultOpen: !1,
          children: [Op.f.map(((pp, gp) => (0, jp.jsx)(Cp, {
            phraseKey: pp,
            number: gp + 1,
            custom: op[pp]
          }, pp))), gp > 1 && (0, jp.jsx)(Ip.T, {
            className: "QuickChatPhrasesResetAll",
            onClick: zp.f,
            children: pp("quickChat:resetAll")
          })]
        })
      })
    }

    function Cp(pp) {
      let {
        phraseKey: op,
        number: gp,
        custom: Op
      } = pp;
      const {
        t: bp
      } = (0, Dp.D)(), qp = bp(op), Cp = null !== Op && void 0 !== Op ? Op : qp, ip = (0, Tp.useRef)(null);
      return (0, Tp.useEffect)((() => {
        const pp = ip.current;
        return () => {
          var gp;
          pp && (null !== (gp = (0, zp.e)()[op]) && void 0 !== gp ? gp : qp) === Cp && (0, zp.j)(op, pp.value, qp)
        }
      }), [op, qp, Cp]), (0, jp.jsxs)(Bp.b, {
        level: 3,
        surface: "panel",
        className: "ControlRow QuickChatPhraseRow",
        children: [(0, jp.jsx)(lp.b, {
          domRef: ip,
          className: "QuickChatPhraseInput",
          defaultValue: Cp,
          maxLength: Zp.Tc,
          ariaLabel: bp("quickChat:phraseNumber", {
            number: gp
          }),
          onEnter: () => {
            var pp;
            null === (pp = ip.current) || void 0 === pp || pp.blur()
          },
          onBlur: () => {
            var pp;
            const gp = ip.current;
            gp && ((0, zp.j)(op, gp.value, qp), gp.value = null !== (pp = (0, zp.e)()[op]) && void 0 !== pp ? pp : qp)
          }
        }, Cp), (0, jp.jsx)(Ip.Y, {
          className: "QuickChatPhraseReset",
          disabled: void 0 === Op,
          ariaLabel: bp("quickChat:resetPhrase", {
            number: gp
          }),
          onClick: () => {
            (0, zp.i)(op)
          },
          children: (0, jp.jsx)(ap.e, {
            name: "rotate-left"
          })
        })]
      })
    }
  },
  11957: (pp, op, gp) => {
    gp.d(op, {
      e: () => Op
    });
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(1620);

    function Op(pp) {
      let {
        label: op,
        value: gp,
        swatches: Zp,
        customLabel: Op,
        onChange: Dp
      } = pp;
      const ap = !Zp.some((pp => pp.colour === gp));
      return (0, zp.jsxs)("div", {
        className: "SettingBox SettingsColourRow",
        children: [(0, zp.jsx)("div", {
          className: "SliderText",
          children: op
        }), (0, zp.jsxs)("div", {
          className: "SettingsSwatches",
          role: "radiogroup",
          "aria-label": op,
          children: [Zp.map((pp => (0, zp.jsx)("button", {
            type: "button",
            role: "radio",
            "aria-checked": pp.colour === gp,
            "aria-label": pp.label,
            "data-pad-focusable": !0,
            className: Tp()("SettingsSwatch", {
              Selected: pp.colour === gp
            }),
            style: {
              background: pp.colour
            },
            onClick: () => {
              Dp(pp.colour)
            }
          }, pp.colour))), (0, zp.jsx)("label", {
            className: Tp()("SettingsSwatch SettingsSwatchCustom", {
              Selected: ap
            }),
            style: ap ? {
              background: gp
            } : void 0,
            title: Op,
            "data-pad-focusable": !0,
            children: (0, zp.jsx)("input", {
              type: "color",
              "aria-label": Op,
              value: gp,
              onChange: pp => {
                Dp(pp.target.value)
              }
            })
          })]
        })]
      })
    }
  },
  9338: (pp, op, gp) => {
    gp.d(op, {
      d: () => Cp,
      f: () => vp,
      i: () => ip,
      m: () => Vp
    });
    var Zp = gp(64),
      Tp = gp(9341),
      zp = gp(6499),
      Op = gp(1847),
      Dp = gp(4904),
      ap = gp(1396),
      Bp = gp.n(ap),
      Ip = gp(1840),
      lp = gp(2348),
      bp = gp(9330),
      jp = gp(9364),
      qp = gp(1620);

    function Cp(pp) {
      let {
        label: op,
        onClick: gp,
        checked: Zp,
        circleInfoText: Tp,
        className: Dp,
        disabled: ap,
        note: Ip
      } = pp;
      return (0, qp.jsxs)("div", {
        "aria-disabled": ap || void 0,
        "data-pad-focusable": !0,
        className: Bp()("SettingBox CheckboxContainer", {
          [Dp]: Dp,
          SettingBoxDisabled: ap
        }),
        onClick: () => {
          ap || gp(!Zp)
        },
        children: [(0, qp.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, qp.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, qp.jsx)(zp.d, {
              className: "SettingsCheckbox",
              checked: Zp,
              disabled: ap,
              onChange: () => {}
            })
          }), (0, qp.jsxs)("div", {
            className: "CheckboxText",
            children: [op, Tp && (0, qp.jsx)("span", {
              onClick: pp => pp.stopPropagation(),
              children: (0, qp.jsx)(Op.c, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: Tp
              })
            })]
          })]
        }), Ip && (0, qp.jsx)("div", {
          className: "SettingNote",
          children: Ip
        })]
      })
    }

    function ip(pp) {
      let {
        name: op,
        onChange: gp,
        min: Tp,
        max: zp,
        step: Dp,
        initValue: ap,
        circleInfoText: Ip,
        format: lp,
        formatLabel: bp = lp,
        className: jp,
        padStep: Cp,
        disabled: ip = !1,
        selectableMax: Up,
        cappedNote: rp,
        cappedNoteOnPush: Vp = !1,
        note: vp,
        onChangeComplete: Sp,
        labelAction: Rp
      } = pp;
      const [Fp, Ap] = (0, Zp.useState)(ap), yp = (0, Zp.useRef)(ap), [sp, Jp] = (0, Zp.useState)(!1);
      (0, Zp.useEffect)((() => {
        ap !== yp.current && Jp(!1), yp.current = ap, Ap(ap)
      }), [ap]), (0, Zp.useEffect)((() => {
        Jp(!1)
      }), [Up]);
      const Lp = void 0 !== Up && Up < zp,
        kp = Lp ? {
          "--slider-selectable": (Up - Tp) / (zp - Tp)
        } : void 0,
        Mp = Lp && rp && (!Vp || sp) ? rp : vp,
        np = (0, qp.jsxs)("div", {
          className: "SliderText",
          children: [`${op}: ${bp?bp(Fp):Fp}`, Ip && (0, qp.jsx)(Op.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Ip
          })]
        });
      return (0, qp.jsxs)("div", {
        className: Bp()("SettingBox SettingsSliderDiv", {
          [jp]: jp,
          SettingBoxDisabled: ip,
          SliderCapped: Lp
        }),
        style: kp,
        children: [void 0 === Rp && np, void 0 !== Rp && (0, qp.jsxs)("div", {
          className: "SliderHeader",
          children: [np, Rp]
        }), (0, qp.jsx)("div", {
          className: "SliderDiv",
          children: (0, qp.jsx)(dp, {
            value: Fp,
            min: Tp,
            max: zp,
            step: Dp,
            onChange: pp => {
              if (Lp && pp > Up && Jp(!0), Lp && pp >= Up && Fp === Up) return;
              const op = Lp ? Math.min(pp, Up) : pp;
              Lp && op < Up && Jp(!1), yp.current = op, Ap(op), gp(op)
            },
            onChangeComplete: Sp && (() => {
              Sp(yp.current)
            }),
            format: lp,
            padStep: Cp,
            disabled: ip
          })
        }), Mp && (0, qp.jsx)("div", {
          className: "SettingNote",
          children: Mp
        })]
      })
    }
    const Up = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function rp(pp) {
      var op;
      return (null !== (op = String(pp).split(".")[1]) && void 0 !== op ? op : "").length
    }

    function dp(pp) {
      let {
        value: op,
        min: gp,
        max: zp,
        step: Op,
        onChange: Dp,
        orientation: ap,
        reverse: Bp,
        setIsChanging: Ip,
        tooltip: lp,
        labels: Cp,
        handleLabel: ip,
        format: dp,
        onChangeStart: Vp,
        onChangeComplete: vp,
        padStep: Sp,
        disabled: Rp = !1
      } = pp;
      const Fp = (0, Zp.useRef)(null),
        Ap = (0, Zp.useRef)(null);
      (0, Zp.useLayoutEffect)((() => {
        var pp, op, gp;
        const Zp = null !== (pp = null === (op = Fp.current) || void 0 === op ? void 0 : op.querySelector(".rangeslider")) && void 0 !== pp ? pp : null;
        null === Zp || void 0 === Zp || Zp.setAttribute("data-pad-slider", ""), null === Zp || void 0 === Zp || Zp.setAttribute("data-pad-focusable", ""), null === Zp || void 0 === Zp || null === (gp = Zp.querySelector(".rangeslider__handle")) || void 0 === gp || gp.setAttribute("data-pad-slider-handle", ""), Ap.current = Zp
      }), []), (0, Zp.useLayoutEffect)((() => {
        var pp, op;
        Rp ? null === (pp = Ap.current) || void 0 === pp || pp.setAttribute("aria-disabled", "true") : null === (op = Ap.current) || void 0 === op || op.removeAttribute("aria-disabled")
      }), [Rp]);
      const yp = Math.max(rp(Op), rp(gp)),
        sp = pp => {
          if (pp >= zp) return zp;
          if (pp <= gp) return gp;
          const op = Number((Math.round((pp - gp) / Op) * Op + gp).toFixed(yp));
          return Math.min(zp, Math.max(gp, op))
        },
        Jp = (0, Zp.useRef)(vp);
      Jp.current = vp, (0, Zp.useEffect)((() => {
        const pp = Fp.current;
        if (!pp) return;
        const op = pp => {
          var op;
          Up.has(pp.key) && (null === (op = Jp.current) || void 0 === op || op.call(Jp))
        };
        return pp.addEventListener("keyup", op), () => {
          pp.removeEventListener("keyup", op)
        }
      }), []);
      const Lp = (0, Zp.useRef)(null),
        kp = (0, Zp.useRef)((() => {}));
      kp.current = () => {
        null === Ip || void 0 === Ip || Ip(!1), null === vp || void 0 === vp || vp()
      }, (0, Zp.useLayoutEffect)((() => {
        const pp = Lp.current,
          op = Fp.current;
        let gp = !1;
        const Zp = () => {
            pp.state.active && pp.handleEnd()
          },
          Tp = pp => {
            gp = Array.from(pp.touches).some((pp => pp.target instanceof Node && op.contains(pp.target))), "touchcancel" !== pp.type || gp || Zp()
          },
          zp = () => {
            gp || document.hasFocus() || Zp()
          },
          Op = pp => {
            gp || pp.buttons !== 1 << [0, 2, 1][pp.button] || Zp()
          };
        return op.addEventListener("touchstart", Tp, !0), op.addEventListener("touchend", Tp, !0), op.addEventListener("touchcancel", Tp, !0), window.addEventListener("blur", zp), document.addEventListener("mousedown", Op, !0), () => {
          op.removeEventListener("touchstart", Tp, !0), op.removeEventListener("touchend", Tp, !0), op.removeEventListener("touchcancel", Tp, !0), window.removeEventListener("blur", zp), document.removeEventListener("mousedown", Op, !0), document.removeEventListener("mousemove", pp.handleDrag), document.removeEventListener("mouseup", pp.handleEnd), pp.state.active && kp.current()
        }
      }), []);
      const Mp = (0, Zp.useRef)(!1);
      return (0, bp.h)(Ap, {
        adjust: pp => {
          if (Rp) return;
          const Zp = null !== Sp && void 0 !== Sp ? Sp : Math.max(Op, Math.round((zp - gp) / 20 / Op) * Op),
            Tp = sp(op + pp * Zp * (Bp ? -1 : 1));
          Tp !== op && (null === Vp || void 0 === Vp || Vp(), Dp(Tp), null === vp || void 0 === vp || vp())
        },
        setFraction: pp => {
          if (Rp) return;
          const Zp = sp(gp + (Bp ? 1 - pp : pp) * (zp - gp));
          Zp !== op && (Mp.current || (Mp.current = !0, null === Vp || void 0 === Vp || Vp()), Dp(Zp))
        },
        endDrag: () => {
          Mp.current && (Mp.current = !1, null === vp || void 0 === vp || vp())
        }
      }), (0, qp.jsx)("div", {
        ref: Fp,
        style: {
          display: "contents"
        },
        ...jp.d,
        children: (0, qp.jsx)(Tp.b, {
          ref: Lp,
          value: op,
          min: gp,
          max: zp,
          step: Op,
          onChange: (pp, op) => {
            if ("keydown" !== op.type) {
              if ("mousemove" === op.type && 0 === op.buttons) return void Lp.current.handleEnd();
              if (Lp.current.state.limit <= 0) return
            }
            Dp(sp(pp))
          },
          orientation: ap,
          reverse: Bp,
          tooltip: lp,
          labels: Cp,
          handleLabel: ip,
          format: dp,
          onChangeStart: () => {
            null === Vp || void 0 === Vp || Vp(), null === Ip || void 0 === Ip || Ip(!0)
          },
          onChangeComplete: () => {
            kp.current()
          }
        })
      })
    }
    async function Vp() {
      const pp = Ip.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await pp.getResult() && (0, lp.reloadBloxd)()
    }

    function vp(pp) {
      let {
        label: op,
        options: gp,
        value: Zp,
        onChange: Tp,
        circleInfoText: zp
      } = pp;
      return (0, qp.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, qp.jsxs)("div", {
          className: "SliderText",
          children: [op, zp && (0, qp.jsx)(Op.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: zp
          })]
        }), (0, qp.jsx)(Dp.d, {
          ariaLabel: op,
          options: gp,
          value: Zp,
          onChange: Tp
        })]
      })
    }
  },
  11863: (pp, op, gp) => {
    gp.d(op, {
      e: () => bp
    });
    var Zp = gp(1981),
      Tp = gp(18),
      zp = gp(1521),
      Op = gp(11867),
      Dp = gp(4291),
      ap = gp(4340),
      Bp = gp(4239),
      Ip = gp(9338),
      lp = gp(1620);

    function bp() {
      const {
        t: pp
      } = (0, zp.D)(), {
        gameState: op
      } = (0, Tp.m)(["gameState"]), gp = (0, Op.n)((0, Bp.h)("runningSpeed"), (0, Bp.h)("walkingSpeed")), bp = !(0, Dp.q)((0, ap.d)().hudElements, "sprint");
      return "inGame" !== op || gp ? (0, lp.jsx)(Ip.d, {
        label: pp("touchSettings:sprintKey"),
        checked: bp,
        onClick: pp => {
          (0, Dp.Q)("sprint", !pp), (0, Zp.reportAnalyticsClick)({
            id: "touch_settings.sprint_key",
            value: pp ? "show" : "hide"
          })
        },
        circleInfoText: pp("touchSettings:sprintKeyInfo")
      }) : null
    }
  },
  11873: (pp, op, gp) => {
    gp.d(op, {
      b: () => ap
    });
    var Zp = gp(18),
      Tp = gp(11882),
      zp = gp(1521),
      Op = gp(9338),
      Dp = gp(1620);

    function ap() {
      const {
        t: pp
      } = (0, zp.D)(), {
        clientEscMenuOptions: op
      } = (0, Zp.m)(["clientEscMenuOptions"]);
      return (0, Tp.b)() ? (0, Dp.jsx)(Op.d, {
        label: pp("settingsMenu:vibration"),
        checked: op.vibration,
        onClick: pp => {
          Zp.b.setClientEscMenuOptions({
            vibration: pp
          })
        },
        circleInfoText: pp("settingsMenu:vibrationInfo")
      }) : null
    }
  },
  11888: (pp, op, gp) => {
    gp.d(op, {
      i: () => Qg,
      e: () => hg
    });
    var Zp = gp(64),
      Tp = gp(1981),
      zp = gp(18),
      Op = gp(1521),
      Dp = gp(1840),
      ap = gp(9338),
      Bp = gp(11896),
      Ip = gp(1954),
      lp = gp(1396),
      bp = gp.n(lp),
      jp = gp(1912),
      qp = gp(1875),
      Cp = gp(11905),
      ip = gp(4291),
      Up = gp(1620);

    function rp(pp) {
      let {
        className: op,
        keepPlace: gp
      } = pp;
      return gp ? (0, Up.jsx)("div", {
        className: bp()(op, "Placeholder")
      }) : null
    }

    function dp(pp) {
      let {
        id: op,
        elements: gp,
        actionButtons: Zp,
        keyNames: Tp,
        className: zp,
        keepPlace: Dp,
        onHidden: ap
      } = pp;
      const {
        t: Bp
      } = (0, Op.D)();
      if (!Cp.g[op].hide) return (0, Up.jsx)(rp, {
        className: zp,
        keepPlace: Dp
      });
      const lp = (0, ip.q)(gp, op);
      return (0, Up.jsx)(Ip.Y, {
        className: zp,
        ariaLabel: Bp(lp ? "hudLayout:showElement" : "hudLayout:hideElement", {
          name: (0, Cp.y)(op, Zp, Bp, Tp)
        }),
        pressed: !lp,
        onClick: () => {
          ap(op, !lp)
        },
        children: (0, Up.jsx)(qp.e, {
          name: lp ? "eye-slash" : "eye"
        })
      })
    }

    function Vp(pp) {
      let {
        id: op,
        elements: gp,
        actionButtons: Zp,
        keyNames: Tp,
        className: zp,
        keepPlace: Dp,
        onlyWhenMoved: ap,
        locked: Bp,
        onReset: lp
      } = pp;
      const {
        t: bp
      } = (0, Op.D)(), jp = (0, ip.K)(gp[op]);
      return ap && jp ? (0, Up.jsx)(rp, {
        className: zp,
        keepPlace: Dp
      }) : (0, Up.jsx)(Ip.Y, {
        className: zp,
        disabled: jp || Bp,
        ariaLabel: bp("hudLayout:resetElement", {
          name: (0, Cp.y)(op, Zp, bp, Tp)
        }),
        analyticsClick: {
          id: "hud_layout.reset_element",
          value: op
        },
        onClick: pp => {
          ap && Fp(pp.currentTarget), lp(op)
        },
        children: (0, Up.jsx)(qp.e, {
          name: "rotate-left"
        })
      })
    }

    function vp(pp) {
      let {
        id: op,
        actionButtons: gp,
        keyNames: Zp,
        className: Tp,
        keepPlace: zp,
        locked: Dp,
        lockable: ap,
        onLocked: Bp
      } = pp;
      const {
        t: lp
      } = (0, Op.D)();
      return ap || Dp ? (0, Up.jsx)(Ip.Y, {
        className: Tp,
        ariaLabel: lp(Dp ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
          name: (0, Cp.y)(op, gp, lp, Zp)
        }),
        pressed: Dp,
        active: Dp,
        analyticsClick: {
          id: "hud_layout.edit",
          value: `${Dp?"unlock":"lock"}:${op}`
        },
        onClick: () => {
          Bp(op, !Dp)
        },
        children: (0, Up.jsx)(qp.e, {
          name: Dp ? "lock" : "lock-open"
        })
      }) : (0, Up.jsx)(rp, {
        className: Tp,
        keepPlace: zp
      })
    }

    function Sp(pp) {
      let {
        className: op,
        open: gp,
        name: Zp,
        onToggle: Tp
      } = pp;
      const {
        t: zp
      } = (0, Op.D)();
      return (0, Up.jsx)(Ip.Y, {
        className: op,
        ariaLabel: zp(gp ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
          name: Zp
        }),
        pressed: gp,
        analyticsClick: {
          id: "hud_layout.children",
          value: gp ? "close" : "open"
        },
        onClick: () => {
          Tp(!gp)
        },
        children: (0, Up.jsx)(qp.e, {
          name: gp ? "angle-up" : "angle-down"
        })
      })
    }

    function Rp(pp, op) {
      var gp;
      pp.contains(document.activeElement) && op.focus({
        preventScroll: !0
      }), null === (gp = (0, jp.f)()) || void 0 === gp || gp.handOverPadFocus(pp, op)
    }

    function Fp(pp) {
      const op = pp.closest("[data-hud-row]"),
        gp = null === op || void 0 === op ? void 0 : op.querySelector(".HudElementRowName");
      return !(!op || !gp) && (Rp(op, gp), !0)
    }
    const Ap = "button:not(:disabled), [role=button]:not([aria-disabled='true'])";

    function yp(pp, op) {
      return "joystick" === pp && !op
    }

    function sp() {
      const {
        t: pp
      } = (0, Op.D)();
      return (0, Up.jsx)(Ip.Y, {
        className: "HudFixJoystickButton",
        analyticsClick: {
          id: "hud_layout.fix_joystick"
        },
        onClick: pp => {
          const op = pp.currentTarget;
          if (!Fp(op)) {
            const pp = function(pp) {
              var op, gp;
              const Zp = [pp.previousElementSibling, pp.nextElementSibling].find((pp => pp instanceof HTMLElement && pp.matches(Ap)));
              return null !== (op = null !== Zp && void 0 !== Zp ? Zp : null === (gp = pp.closest(".HudLayoutSidePanel, .HudFullScreenToolbar")) || void 0 === gp ? void 0 : gp.querySelector(`:is(${Ap}):not(.HudFixJoystickButton)`)) && void 0 !== op ? op : null
            }(op);
            pp && Rp(op, pp)
          }
          zp.b.setClientEscMenuOptions({
            joystickMode: "fixed_shown"
          })
        },
        children: pp("hudLayout:fixJoystick")
      })
    }
    var Jp = gp(79),
      Lp = gp(1631),
      kp = gp(1607),
      Mp = gp(4870),
      np = gp(4239),
      Xp = gp(5545),
      mp = gp(11907),
      Wp = gp(11913),
      cp = gp(4338),
      Gp = gp(4344),
      wp = gp(5932),
      Pp = gp(106),
      Hp = gp(441),
      Yp = gp(11922);
    const xp = pp => ({
      [Cp.e]: pp
    });

    function Qp(pp) {
      let {
        id: op,
        slot: gp,
        icon: Tp,
        label: zp,
        hidden: Op,
        className: Dp,
        face: ap
      } = pp;
      const Bp = (0, Zp.useRef)(null);
      return (0, Zp.useLayoutEffect)((() => {
        ap && Bp.current && (0, Yp.m)(Bp.current, ap)
      }), [ap]), (0, Up.jsxs)("div", {
        className: bp()("TouchKeyHit", `TouchSlot${gp}`, Dp, {
          HudPreviewGhost: Op.has(op)
        }),
        ...xp(op),
        children: [ap && (0, Up.jsx)("div", {
          ref: Bp,
          className: bp()("TouchKey", {
            Labelled: ap.classList.contains("Labelled")
          })
        }), !ap && (0, Up.jsxs)("div", {
          className: bp()("TouchKey", {
            Labelled: void 0 !== zp
          }),
          children: [Tp && (0, Up.jsx)(qp.e, {
            name: Tp
          }), void 0 !== zp && (0, Up.jsx)("span", {
            className: "TouchKeyLabel",
            children: zp
          })]
        })]
      })
    }

    function Ep(pp) {
      let {
        item: op,
        selected: gp
      } = pp;
      const Tp = (0, Zp.useRef)(null);
      return (0, Zp.useLayoutEffect)((() => {
        Tp.current && (0, Yp.m)(Tp.current, op)
      }), [op]), (0, Up.jsx)("div", {
        ref: Tp,
        className: bp()("InvenItem", {
          Selected: gp
        })
      })
    }
    const hp = {
      emotes: "face-smile",
      perspective: "video",
      scoreboard: "list",
      tasks: "bars",
      cosmetics: "shirt",
      invite: "user-plus",
      settings: "gear"
    };

    function tp(pp) {
      let {
        id: op,
        hidden: gp,
        parked: Zp,
        unslotted: Tp
      } = pp;
      return (0, Up.jsx)("div", {
        className: bp()("TopRightIcon", Gp.o[op], {
          HudPreviewGhost: gp.has(op),
          [cp.c]: void 0 !== Zp,
          [cp.g]: Tp
        }),
        style: void 0 === Zp ? void 0 : {
          "--parked": Zp
        },
        children: (0, Up.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          ...xp(op),
          children: (0, Up.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, Up.jsx)(qp.e, {
              name: hp[op]
            })
          })
        })
      })
    }

    function ep(pp) {
      let {
        portraitPhone: op,
        hidden: gp,
        moved: Zp
      } = pp;
      const Tp = [...ip.E].reverse(),
        zp = Tp.filter((pp => gp.has(pp) && !Zp.has(pp)));
      return (0, Up.jsx)("div", {
        className: bp()("TopRightIcons TouchInGame", {
          Column: op
        }),
        children: Tp.map((pp => {
          const op = zp.indexOf(pp);
          return (0, Up.jsx)(tp, {
            id: pp,
            hidden: gp,
            parked: op < 0 ? void 0 : op,
            unslotted: gp.has(pp) && Zp.has(pp)
          }, pp)
        }))
      })
    }

    function fp(pp) {
      let {
        portraitPhone: op,
        row: gp,
        hidden: Tp,
        moved: zp
      } = pp;
      const {
        rowIcons: Op,
        pinnedIcons: Dp,
        trayState: ap
      } = gp, Bp = op ? (0, cp.N)(Op) : [], Ip = Op.filter((pp => "settings" === pp)), lp = Op.filter((pp => "settings" !== pp && !Bp.includes(pp))).reverse(), jp = Bp.length > 0 && "gone" === ap, Cp = [...Ip, ...jp ? ["tray"] : [], ...lp].filter((pp => "tray" === pp || Tp.has(pp) && !zp.has(pp))), ip = pp => {
        const op = Cp.indexOf(pp);
        return op < 0 ? void 0 : op
      }, rp = (pp, op) => (0, Up.jsx)(tp, {
        id: pp,
        hidden: Tp,
        parked: op ? ip(pp) : void 0,
        unslotted: op && Tp.has(pp) && zp.has(pp)
      }, pp), dp = ip("tray");
      return (0, Up.jsxs)("div", {
        className: bp()("TopRightIcons TouchInGame LegacyTouchRow", {
          Column: op
        }),
        children: [Ip.map((pp => rp(pp, !0))), Bp.length > 0 && (0, Up.jsxs)("div", {
          className: bp()("TopRightIcon TopRightTrayToggle Open", {
            [cp.c]: jp
          }),
          style: void 0 === dp ? void 0 : {
            "--parked": dp
          },
          children: [(0, Up.jsx)("div", {
            className: bp()("UiItemIcon SmallTextBold", {
              HudPreviewGhost: "filled" !== ap
            }),
            children: (0, Up.jsx)("div", {
              className: "ScaleOnHover",
              children: (0, Up.jsx)(qp.e, {
                name: "ellipsis"
              })
            })
          }), (0, Up.jsx)("div", {
            className: "TopRightTray",
            children: Bp.map((pp => rp(pp, !1)))
          })]
        }), lp.map((pp => (0, Up.jsxs)(Zp.Fragment, {
          children: ["perspective" === pp && null !== Dp.rightOfCamera && (0, Up.jsx)(Kp, {
            icon: Dp.rightOfCamera
          }), rp(pp, !0)]
        }, pp))), null !== Dp.leftEnd && (0, Up.jsx)(Kp, {
          icon: Dp.leftEnd
        })]
      })
    }

    function Kp(pp) {
      let {
        icon: op
      } = pp;
      return (0, Up.jsx)("div", {
        className: "TopRightIcon",
        children: (0, Up.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          children: (0, Up.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, Up.jsx)(qp.e, {
              name: op
            })
          })
        })
      })
    }

    function Np() {
      return (0, Up.jsx)("div", {
        className: "SocialBarContainer",
        children: (0, Up.jsx)("div", {
          className: "SocialBarOuter",
          children: (0, Up.jsx)("div", {
            className: "SocialBar",
            children: (0, Up.jsx)("div", {
              className: "CondensedSocialBarInner",
              children: (0, Up.jsx)("div", {
                className: "CondensedSectionsContainer",
                children: (0, Up.jsxs)("div", {
                  className: "CondensedSections",
                  children: [(0, Up.jsxs)("div", {
                    className: "CondensedSection CondensedSectionFriendRequests",
                    children: [(0, Up.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, Up.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, Up.jsx)(qp.e, {
                        name: "user-clock"
                      })
                    })]
                  }), (0, Up.jsx)("div", {
                    className: "SocialBarDividerContainer",
                    children: (0, Up.jsx)("div", {
                      className: "SocialBarDivider"
                    })
                  }), (0, Up.jsxs)("div", {
                    className: "CondensedSection CondensedSectionOnlineFriends",
                    children: [(0, Up.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, Up.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, Up.jsx)(qp.e, {
                        name: "user"
                      })
                    })]
                  })]
                })
              })
            })
          })
        })
      })
    }
    const po = [{
      icon: "person-running",
      labelKey: "hudLayout:previewEffectSpeed",
      level: 2,
      leftMs: 45e3
    }, {
      icon: "angles-up",
      labelKey: "hudLayout:previewEffectJump",
      level: 1,
      leftMs: 9e4
    }, {
      icon: "paw",
      labelKey: "hudLayout:previewEffectBunnyHop",
      level: 3,
      leftMs: null
    }];

    function oo(pp) {
      let {
        ghost: op
      } = pp;
      const {
        t: gp
      } = (0, Op.D)();
      return (0, Up.jsx)("div", {
        className: bp()("EffectInfosWrapper", {
          HudPreviewGhost: op
        }),
        ...xp("effects"),
        children: po.map((pp => {
          let {
            icon: op,
            labelKey: Zp,
            level: Tp,
            leftMs: zp
          } = pp;
          return (0, Up.jsxs)("div", {
            className: "EffectInfo",
            children: [(0, Up.jsx)("span", {
              className: "EffectInfoIcon HudPreviewEffectIcon",
              children: (0, Up.jsx)(qp.e, {
                name: op
              })
            }), (0, Up.jsxs)("div", {
              className: bp()("EffectInfoRightSide", {
                Untimed: null === zp
              }),
              children: [(0, Up.jsxs)("div", {
                className: "EffectInfoNameWrapper",
                children: [(0, Up.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: gp(Zp)
                }), Tp > 1 && (0, Up.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: (0, Hp.O)(Tp)
                })]
              }), null !== zp && (0, Up.jsx)("div", {
                className: "EffectInfoDuration SmallTextLight",
                children: (0, Hp.cb)(zp)
              })]
            })]
          }, Zp)
        }))
      })
    }

    function go(pp, op) {
      return pp && {
        ...pp,
        trayState: (0, cp.P)(op, (0, cp.N)(pp.rowIcons)).state
      }
    }
    const Zo = {
        J: "JumpKey",
        C: "CrouchKey"
      },
      To = {
        P: {
          icon: "crosshairs",
          labelKey: "touchKeys:scope"
        },
        X: {
          icon: "feather-pointed",
          labelKey: "touchKeys:fly"
        }
      },
      zo = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      Oo = {
        0: "swords",
        1: "hammer",
        2: "cube",
        3: "cubes",
        5: "cookie"
      };

    function Do(pp) {
      let {
        presence: op,
        portraitPhone: gp,
        hidden: Zp,
        actionButtons: Tp,
        joystickFixed: zp,
        keysAbove: Dp,
        auraBar: ap,
        moved: Bp,
        legacyRow: Ip
      } = pp;
      const {
        t: lp
      } = (0, Op.D)(), {
        faces: jp,
        items: ip
      } = op, rp = pp => ({
        HudPreviewGhost: (0, Cp.I)(pp).some((pp => Zp.has(pp)))
      });
      return (0, Up.jsxs)("div", {
        className: "InGameUi HudPreviewInGameUi",
        children: [(0, Up.jsx)("div", {
          className: "InGameHeaderContainer Touchscreen",
          children: (0, Up.jsxs)("div", {
            className: "InGameHeader",
            children: [(0, Up.jsx)("div", {
              className: "InGameHeaderLogo",
              children: "bloxd.io"
            }), (0, Up.jsx)("div", {
              className: "InGameHeaderSpacer"
            }), (0, Up.jsx)("div", {
              className: "InGameHeaderGameName",
              children: lp("hudLayout:previewGameName")
            })]
          })
        }), (0, Up.jsx)("div", {
          className: "TopLeftElements",
          children: (0, Up.jsx)("div", {
            className: "InGameHeaderAndChat",
            children: (0, Up.jsxs)("div", {
              className: "Chat",
              children: [(0, Up.jsx)("div", {
                className: "ChatMessages HideScrollbar",
                children: [lp("hudLayout:previewChatLine"), lp("hudLayout:previewChatJoined", {
                  name: "Arthur"
                }), lp("hudLayout:previewChatJoined", {
                  name: "Alex"
                })].map((pp => (0, Up.jsx)("div", {
                  className: "MessageWrapper",
                  children: (0, Up.jsx)("div", {
                    className: "TextFromServer",
                    children: (0, Up.jsx)("div", {
                      className: "IndividualText",
                      children: pp
                    })
                  })
                }, pp)))
              }), (0, Up.jsxs)("div", {
                className: "ChatIcons",
                children: [(0, Up.jsx)("button", {
                  type: "button",
                  tabIndex: -1,
                  className: bp()("ChatIconWrapper SmallTextLight", rp("chat")),
                  ...xp("chat"),
                  children: (0, Up.jsx)(qp.e, {
                    name: "comment-dots",
                    className: "ChatIcon"
                  })
                }), (0, Up.jsx)("div", {
                  className: "QuickChat",
                  children: (0, Up.jsx)("button", {
                    type: "button",
                    tabIndex: -1,
                    className: bp()("QuickChatIconWrapper SmallTextLight", rp("quickChat")),
                    ...xp("quickChat"),
                    children: (0, Up.jsx)(qp.e, {
                      name: "comment-smile",
                      className: "QuickChatIcon"
                    })
                  })
                })]
              })]
            })
          })
        }), (0, Up.jsx)("div", {
          className: "RightElements RightElementsTouchscreen",
          children: (0, Up.jsxs)("div", {
            className: "TopRightElements",
            children: [(0, Up.jsx)("div", {
              className: "TopRightElementsLeft",
              children: (0, Up.jsxs)("div", {
                className: "TopRightIconsContainer",
                ...xp("menu"),
                children: [null === Ip && (0, Up.jsx)(ep, {
                  portraitPhone: gp,
                  hidden: Zp,
                  moved: Bp
                }), null !== Ip && (0, Up.jsx)(fp, {
                  portraitPhone: gp,
                  row: Ip,
                  hidden: Zp,
                  moved: Bp
                })]
              })
            }), Pp.featureFlags.useSocialFeatures && (0, Up.jsx)("div", {
              className: "TopRightElementsRight",
              children: (0, Up.jsx)(Np, {})
            })]
          })
        }), (0, Up.jsx)("div", {
          className: "HudPreviewCrosshair"
        }), (0, Up.jsx)("div", {
          className: "TouchInteractHit HudPreviewInteract",
          children: (0, Up.jsxs)("div", {
            className: "TouchInteractKey",
            ...xp("interact"),
            children: [(0, Up.jsx)("div", {
              className: "TouchInteractIcon",
              children: (0, Up.jsx)(qp.e, {
                name: "hand-back-point-up"
              })
            }), (0, Up.jsx)("div", {
              children: lp("hudLayout:previewInteract")
            })]
          })
        }), (0, Up.jsx)("div", {
          className: "BottomCentre",
          children: (0, Up.jsxs)("div", {
            className: "BottomElements",
            children: [(0, Up.jsx)("div", {
              className: "BottomLeftElements Touch",
              children: (0, Up.jsx)(oo, {
                ghost: Zp.has("effects")
              })
            }), (0, Up.jsxs)("div", {
              className: "BottomMiddleElements",
              children: [(0, Up.jsx)("div", {
                className: "BottomScreenStatBarList",
                ...xp("hotbar"),
                children: (0, Up.jsx)("div", {
                  className: "BottomScreenStatBarWrapper",
                  children: (0, Up.jsxs)("div", {
                    className: "BottomScreenStatBarBackground",
                    children: [(0, Up.jsx)("div", {
                      className: "BottomScreenStatBar HealthBar",
                      style: {
                        transform: "scaleX(0.8)",
                        transformOrigin: "left center"
                      }
                    }), (0, Up.jsxs)("div", {
                      className: "BottomScreenStatBarText SmallTextBold",
                      children: [(0, Up.jsx)(qp.e, {
                        name: "heart"
                      }), " 80/100"]
                    })]
                  })
                })
              }), ap && (0, Up.jsxs)("div", {
                className: "AuraBarWrapper",
                children: [(0, Up.jsxs)("div", {
                  className: "AuraBarLabel SmallTextBold",
                  children: [(0, Up.jsx)("img", {
                    className: "AuraBarLabelImage",
                    src: (0, wp.e)("glint"),
                    alt: ""
                  }), (0, Up.jsx)("div", {
                    className: "AuraBarLabelText",
                    children: "0"
                  })]
                }), (0, Up.jsx)(kp.b, {
                  level: 2,
                  surface: "page",
                  className: "AuraBar",
                  children: (0, Up.jsx)("div", {
                    className: "AuraBarBackground",
                    style: {
                      width: "40%"
                    }
                  })
                })]
              }), (0, Up.jsx)("div", {
                className: "HotBarRow",
                children: (0, Up.jsx)("div", {
                  className: bp()("HotBarContainer Touch", {
                    KeysAbove: Dp
                  }),
                  children: (0, Up.jsxs)("div", {
                    className: "HotBar",
                    ...xp("hotbar"),
                    children: [(0, Up.jsxs)("div", {
                      className: bp()("TouchInventoryKeys", {
                        NoAuraBar: !ap
                      }),
                      children: [(0, Up.jsx)("div", {
                        className: bp()("TouchInventoryKey ShopKey", rp("shop"), {
                          Hidden: !op.shop
                        }),
                        ...xp("shop"),
                        children: (0, Up.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, Up.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, Up.jsx)(qp.e, {
                              name: "cart-shopping"
                            })
                          })
                        })
                      }), (0, Up.jsx)("div", {
                        className: bp()("TouchInventoryKey BagKey", rp("bag"), {
                          Hidden: !op.bag
                        }),
                        ...xp("bag"),
                        children: (0, Up.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, Up.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, Up.jsx)(qp.e, {
                              name: "backpack"
                            })
                          })
                        })
                      })]
                    }), (0, Up.jsxs)("div", {
                      className: "HotBarGameItemsContainer",
                      children: [null !== ip && ip.map(((pp, op) => (0, Up.jsx)(Ep, {
                        item: pp,
                        selected: pp.classList.contains("Selected")
                      }, op))), null === ip && zo.map((pp => {
                        const op = Oo[pp];
                        return (0, Up.jsx)("div", {
                          className: bp()("InvenItem", {
                            Selected: 0 === pp
                          }),
                          children: op && (0, Up.jsx)("div", {
                            className: "HudPreviewItem",
                            children: (0, Up.jsx)(qp.e, {
                              name: op
                            })
                          })
                        }, pp)
                      }))]
                    })]
                  })
                })
              })]
            }), (0, Up.jsx)("div", {
              className: "BottomRightElements",
              children: (0, Up.jsxs)("div", {
                className: "TouchComponentsButtons",
                children: [null !== jp && Yp.f.map((pp => {
                  const op = jp[pp];
                  return !op && "U" === pp && Tp && jp.A ? (0, Up.jsx)(Qp, {
                    id: "use",
                    slot: pp,
                    icon: "hand-back-point-up",
                    className: "HudPreviewContextSlot",
                    hidden: Zp
                  }, pp) : op && (0, Up.jsx)(Qp, {
                    id: Yp.e[pp],
                    slot: pp,
                    face: op,
                    className: Zo[pp],
                    hidden: Zp
                  }, pp)
                })), (0, Yp.r)(op, Tp).map((pp => (0, Up.jsx)(Qp, {
                  id: Yp.e[pp],
                  slot: pp,
                  icon: To[pp].icon,
                  label: lp(To[pp].labelKey),
                  className: "HudPreviewContextSlot",
                  hidden: Zp
                }, pp))), null === jp && (0, Up.jsxs)(Up.Fragment, {
                  children: [(0, Up.jsx)(Qp, {
                    id: "jump",
                    slot: "J",
                    icon: "arrow-up-from-line",
                    className: "JumpKey",
                    hidden: Zp
                  }), (0, Up.jsx)(Qp, {
                    id: "crouch",
                    slot: "C",
                    icon: "arrow-down-to-line",
                    className: "CrouchKey",
                    hidden: Zp
                  }), Tp && (0, Up.jsxs)(Up.Fragment, {
                    children: [(0, Up.jsx)(Qp, {
                      id: "attack",
                      slot: "A",
                      icon: "swords",
                      hidden: Zp
                    }), (0, Up.jsx)(Qp, {
                      id: "use",
                      slot: "U",
                      icon: "hand-back-point-up",
                      hidden: Zp
                    })]
                  }), (0, Yp.j)(Tp).map((pp => (0, Up.jsx)(Qp, {
                    id: Yp.e[pp],
                    slot: pp,
                    icon: To[pp].icon,
                    label: lp(To[pp].labelKey),
                    hidden: Zp
                  }, pp))), (0, Up.jsx)(Qp, {
                    id: "game",
                    slot: "G",
                    icon: "bolt",
                    hidden: Zp
                  }), (0, Up.jsx)(Qp, {
                    id: "zoom",
                    slot: "Z",
                    icon: "magnifying-glass-plus",
                    hidden: Zp
                  }), (0, Up.jsx)(Qp, {
                    id: "drop",
                    slot: "D",
                    icon: "hand-holding-box",
                    hidden: Zp
                  })]
                })]
              })
            })]
          })
        }), (0, Up.jsxs)("div", {
          className: "TouchMovementWrapper",
          children: [(0, Up.jsx)("div", {
            className: "JoystickZone HudPreviewJoystickZone",
            children: (0, Up.jsxs)("div", {
              className: bp()("Joystick Resting HudPreviewJoystick", {
                Floating: !zp
              }),
              ...xp("joystick"),
              children: [(0, Up.jsx)("div", {
                className: "JoystickBase"
              }), (0, Up.jsx)("div", {
                className: "JoystickKnob"
              })]
            })
          }), op.sprint && (0, Up.jsx)("div", {
            className: bp()("TouchSprintHit", rp("sprint"), {
              AtHome: !zp
            }),
            ...xp("sprint"),
            children: (0, Up.jsx)("div", {
              className: "TouchKey TouchSprintKey Lit",
              children: (0, Up.jsx)(qp.e, {
                name: "person-running"
              })
            })
          })]
        })]
      })
    }

    function ao() {
      const [pp, op] = (0, Zp.useState)({}), gp = (0, Zp.useCallback)((pp => {
        op((op => [...new Set([...Object.keys(op), ...Object.keys(pp)])].every((gp => op[gp] === pp[gp])) ? op : pp))
      }), []);
      return [pp, gp]
    }
    const Bo = .05,
      Io = 2 * Bo;

    function bo(pp) {
      var op;
      let {
        selected: gp,
        layout: Zp,
        actionButtons: Tp,
        keyNames: zp,
        overlaps: Dp,
        scaleCaps: ap,
        joystickFixed: Bp,
        onScale: lp,
        onHidden: jp,
        onReset: rp,
        locked: Sp,
        lockable: Rp,
        onLocked: Fp,
        extra: Ap
      } = pp;
      const {
        t: Jp
      } = (0, Op.D)(), Lp = gp ? Cp.g[gp] : null, kp = null !== gp && Sp.has(gp), Mp = gp ? (0, ip.B)(Zp.hudElements, gp)[2] : 1, np = null !== (op = gp && ap[gp]) && void 0 !== op ? op : ip.h, Xp = pp => {
        gp && lp(gp, Math.min(np, Math.round(100 * (Mp + pp * Io)) / 100))
      };
      return (0, Up.jsxs)(Up.Fragment, {
        children: [(0, Up.jsxs)("div", {
          className: bp()("HudQuickName SmallTextBold", {
            Overlap: Dp.length > 0
          }),
          children: [Dp.length > 0 && (0, Up.jsx)(qp.e, {
            name: "triangle-exclamation"
          }), Lp ? (0, Cp.y)(Lp.id, Tp, Jp, zp) : Jp("hudLayout:fullScreenHint"), Dp.length > 0 && (0, Up.jsx)("span", {
            className: "HudQuickOverlap",
            children: Jp("hudLayout:overlapsShort", {
              names: (0, Cp.u)(Dp, Tp, Jp, zp)
            })
          })]
        }), Lp && (0, Up.jsxs)("div", {
          className: "HudQuickSize",
          children: [(0, Up.jsx)(Ip.Y, {
            disabled: kp || Mp <= ip.j,
            ariaLabel: Jp("hudLayout:smaller"),
            onClick: () => {
              Xp(-1)
            },
            children: (0, Up.jsx)(qp.e, {
              name: "minus"
            })
          }), (0, Up.jsx)("span", {
            className: "HudQuickSizeValue",
            children: `${Math.round(100*Mp)}%`
          }), (0, Up.jsx)(Ip.Y, {
            disabled: kp || Mp >= np,
            ariaLabel: Jp("hudLayout:larger"),
            onClick: () => {
              Xp(1)
            },
            children: (0, Up.jsx)(qp.e, {
              name: "plus"
            })
          })]
        }), (Lp || Ap) && (0, Up.jsxs)("div", {
          className: "HudQuickActions",
          children: [Lp && (0, Up.jsxs)(Up.Fragment, {
            children: [(0, Up.jsx)(vp, {
              id: Lp.id,
              actionButtons: Tp,
              keyNames: zp,
              locked: kp,
              lockable: Rp(Lp.id),
              onLocked: Fp
            }), (0, Up.jsx)(dp, {
              id: Lp.id,
              elements: Zp.hudElements,
              actionButtons: Tp,
              keyNames: zp,
              onHidden: jp
            }), (0, Up.jsx)(Vp, {
              id: Lp.id,
              elements: Zp.hudElements,
              actionButtons: Tp,
              keyNames: zp,
              locked: kp,
              onReset: rp
            }), yp(Lp.id, Bp) && (0, Up.jsx)(sp, {})]
          }), Ap]
        })]
      })
    }
    var jo = gp(1432),
      qo = gp(6589),
      Co = gp(6591);
    const io = "HudPreviewDoc",
      Uo = {
        hotbar: "TouchHotbar",
        keysAbove: "TouchHotbarKeysAbove",
        hasShop: "TouchHotbarHasShop",
        hasBag: "TouchHotbarHasBag"
      },
      ro = new Set([io, ...Object.values(Uo), ...Object.values(Co.b)]),
      Vo = new Set(ip.v.map(Gp.D)),
      vo = new Set(Gp.j),
      So = 'style, link[rel="stylesheet"]';

    function Ro(pp, op, gp, Zp) {
      const Tp = new Map,
        zp = new Set,
        Op = new URL(pp.baseURI).origin,
        Dp = op => {
          var gp;
          if ("LINK" !== op.nodeName) return !0;
          const Zp = null === (gp = op.getAttribute("href")) || void 0 === gp ? void 0 : gp.trim();
          if (!Zp) return !1;
          try {
            return new URL(Zp, pp.baseURI).origin === Op
          } catch {
            return !1
          }
        };
      let ap = null;
      const Bp = () => {
          ap !== (0 === zp.size) && (ap = 0 === zp.size, null === Zp || void 0 === Zp || Zp(ap))
        },
        Ip = pp => {
          const op = pp.cloneNode(!0);
          if ("LINK" === op.tagName) {
            zp.add(op);
            const pp = () => {
              zp.delete(op), Bp()
            };
            op.addEventListener("load", pp), op.addEventListener("error", pp), gp && op.addEventListener("load", gp)
          }
          return op
        },
        lp = () => {
          const Zp = function(pp) {
              const op = [...pp.body.children].filter((pp => pp.matches(So)));
              return [...pp.head.querySelectorAll(So), ...op]
            }(pp).filter(Dp),
            Op = new Set(Zp);
          for (const [pp, op] of Tp) Op.has(pp) || (op.remove(), Tp.delete(pp), zp.delete(op));
          let ap = null;
          for (let pp = Zp.length - 1; pp >= 0; pp--) {
            const zp = Zp[pp];
            let Op = Tp.get(zp);
            Op ? "STYLE" === zp.tagName && Op.textContent !== zp.textContent && (Op.textContent = zp.textContent, null === gp || void 0 === gp || gp()) : (Op = Ip(zp), Tp.set(zp, Op), op.head.insertBefore(Op, ap)), ap = Op
          }
          Bp()
        };
      lp();
      const bp = new MutationObserver(lp);
      return bp.observe(pp.head, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), bp.observe(pp.body, {
        childList: !0
      }), () => {
        bp.disconnect()
      }
    }

    function Fo(pp, op, gp) {
      let {
        keysAbove: Zp
      } = gp;
      const Tp = [...pp.documentElement.classList].filter((pp => !ro.has(pp) && !vo.has(pp))),
        zp = [...op.documentElement.classList].filter((pp => vo.has(pp))),
        Op = [io, Uo.hotbar, Uo.hasShop, Uo.hasBag, ...Object.values(Co.b)];
      Zp && Op.push(Uo.keysAbove), op.documentElement.className = [...Tp, ...Op, ...zp].join(" ")
    }
    const Ao = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"],
      yo = ["--in-game-zoom", "--ui-size"];

    function so(pp, op, gp, Zp, Tp) {
      const zp = (0, ip.y)(gp, Zp, "joystick"),
        Op = (0, Gp.H)((0, Gp.R)(gp, Zp, Tp), Zp),
        Dp = Op.classes.filter((pp => !Vo.has(pp))),
        ap = op.documentElement,
        Bp = gp.hudLayouts[Zp].hudSafe,
        Ip = (0, Gp.K)(Bp, window.innerWidth, window.innerHeight, Jo(), Bp ? (0, Gp.T)(op) : 0);
      (0, Gp.V)({
        ...Op,
        classes: Dp
      }, {
        vars: ap,
        safe: ap,
        classes: ap
      }), ap.style.setProperty("--preview-joystick-shift-left", `${Ip[3]}px`), ap.style.setProperty("--preview-joystick-shift-bottom", `${Ip[2]}px`), ap.style.setProperty("--preview-joystick-scale", String(zp[2])), (0, qo.e)(ap, op, gp, Zp);
      for (const lp of Ao) ap.style.setProperty(lp, pp.documentElement.style.getPropertyValue(lp) || "0px");
      for (const lp of yo) ap.style.setProperty(lp, pp.documentElement.style.getPropertyValue(lp))
    }

    function Jo() {
      return (0, Gp.Q)(zp.b.get("notchSize"), window.innerWidth, window.innerHeight)
    }

    function Lo(pp) {
      return (0, Gp.v)(Jo(), (0, Gp.T)(pp))
    }

    function ko(pp, op, gp) {
      const Zp = pp.documentElement.style,
        Tp = (0, Gp.O)(op),
        zp = Zp.getPropertyValue(Tp);
      try {
        return gp((pp => {
          Zp.setProperty(Tp, String(pp))
        }))
      } finally {
        "" === zp ? Zp.removeProperty(Tp) : Zp.setProperty(Tp, zp)
      }
    }

    function Mo(pp, op) {
      const [gp, Zp] = ko(pp, "hotbar", (op => {
        const gp = gp => {
          var Zp, Tp;
          return op((0, Gp.C)(gp, (0, Gp.U)())), null !== (Zp = null === (Tp = pp.querySelector(".HotBarGameItemsContainer")) || void 0 === Tp ? void 0 : Tp.getBoundingClientRect().width) && void 0 !== Zp ? Zp : 0
        };
        return [gp(1), gp(ip.h)]
      }));
      return gp <= 0 ? ip.h : Math.min(ip.h, Math.max(1, Math.floor(Zp / gp / op + 1e-6) * op))
    }
    const no = 3,
      Xo = .5,
      mo = pp => pp.right - pp.left;
    const Wo = (pp, op) => Math.abs((0, mp.e)(pp).x - (0, mp.e)(op).x) + Math.abs((0, mp.e)(pp).y - (0, mp.e)(op).y) + Math.abs(mo(pp) - mo(op));

    function co(pp, op, gp, Zp, Tp) {
      let {
        canKeep: zp = () => !0,
        passes: Op = no,
        before: Dp
      } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
      const ap = op.hudLayouts[gp].hudLocked.filter(zp);
      if (0 === ap.length) return op;
      const Bp = [...Cp.b].filter((Zp => !ap.includes(Zp) && (0, ip.y)(pp, gp, Zp).join() === (0, ip.y)(op, gp, Zp).join())),
        Ip = pp => {
          const op = (0, mp.N)(Bp.flatMap((op => pp[op] ? [pp[op]] : [])));
          return {
            ...pp,
            cluster: null !== op && void 0 !== op ? op : void 0
          }
        };
      let lp = null;
      const bp = pp => {
          lp = pp;
          const op = Tp(pp);
          return op && {
            ...op,
            boxes: Ip(op.boxes)
          }
        },
        jp = Dp ? {
          ...Dp,
          boxes: Ip(Dp.boxes)
        } : bp(pp),
        qp = jp && bp(op);
      if (!jp || !qp) return op;
      const Up = jp.boxes;
      let rp = qp.boxes;
      const dp = jp.keysAbove !== qp.keysAbove,
        Vp = dp || Boolean(jp.shopAlone) !== Boolean(qp.shopAlone),
        vp = new Set(ap.filter((pp => !(0, Cp.C)(pp) || !("bag" === pp ? dp : Vp))));
      let Sp = op;
      for (let Cp = 0; Cp < Op && vp.size > 0; Cp++) {
        var Rp, Fp;
        const pp = new Map;
        for (const op of vp) {
          const Tp = Up[op],
            zp = rp[op],
            Op = Tp && zp ? Go((0, ip.y)(Sp, gp, op), Tp, zp, Zp) : null;
          Op ? pp.set(op, Op) : vp.delete(op)
        }
        if (0 === pp.size) break;
        let Tp = Sp;
        for (const [op, Zp] of pp) Tp = (0, ip.hb)(Tp, gp, op, Zp);
        const zp = null === (Rp = bp(Tp)) || void 0 === Rp ? void 0 : Rp.boxes;
        if (!zp) return op;
        let Op = Sp;
        for (const [op, Zp] of pp) {
          const pp = zp[op];
          pp && Wo(Up[op], pp) < Wo(Up[op], rp[op]) - Xo ? Op = (0, ip.hb)(Op, gp, op, Zp) : vp.delete(op)
        }
        if (Op === Sp) break;
        const Dp = [...pp.keys()].every((pp => vp.has(pp)));
        Sp = Dp ? Tp : Op;
        const ap = Dp ? zp : null === (Fp = bp(Sp)) || void 0 === Fp ? void 0 : Fp.boxes;
        if (!ap) return op;
        rp = ap
      }
      return lp !== Sp && Tp(Sp), Sp
    }

    function Go(pp, op, gp, Zp) {
      let [Tp, zp, Op] = pp;
      const Dp = {};
      mo(gp) > 0 && Math.abs(mo(op) - mo(gp)) > Xo && (Dp.scale = Math.max(ip.j, Math.min(ip.h, Op * mo(op) / mo(gp))));
      const ap = (0, mp.e)(op).x - (0, mp.e)(gp).x,
        Bp = (0, mp.e)(op).y - (0, mp.e)(gp).y;
      return (Math.abs(ap) > Xo || Math.abs(Bp) > Xo) && (Dp.dx = Tp + ap / Zp.width, Dp.dy = zp + Bp / Zp.height), void 0 === Dp.scale && void 0 === Dp.dx ? null : Dp
    }
    const wo = 40,
      Po = 5,
      Ho = 6,
      uo = wo / 2,
      Yo = 8;
    let xo = 0;

    function Qo() {
      return xo > 0
    }
    const Eo = pp => 0 === pp.dx && 0 === pp.dy,
      ho = .001,
      to = pp => Math.abs(pp.dx) >= 5e-4 || Math.abs(pp.dy) >= 5e-4 ? pp : {
        dx: pp.dx,
        dy: pp.dy < 0 ? -.001 : ho
      };

    function eo(pp) {
      let {
        preview: op,
        stageRef: gp,
        ringRef: Tp,
        centreLineRef: zp,
        snapCentre: Op,
        ready: Dp,
        measure: ap,
        k: Bp,
        viewport: Ip,
        boxes: lp,
        pieces: bp,
        selected: jp,
        insets: qp,
        layout: Up,
        canMove: rp,
        onSelect: dp,
        onMove: Vp
      } = pp;
      const vp = (0, Zp.useRef)(null),
        Sp = (0, Zp.useCallback)((() => null !== vp.current), []),
        Rp = (pp, op) => {
          if (!op) return null;
          const gp = (0, mp.e)(pp.origin),
            Zp = (0, mp.e)(op),
            Tp = (pp.to.dx - pp.from.dx) * Ip.width,
            zp = (pp.to.dy - pp.from.dy) * Ip.height,
            Op = op.right - op.left,
            Dp = op.bottom - op.top;
          return {
            skew: {
              x: Zp.x - gp.x - Tp,
              y: Zp.y - gp.y - zp
            },
            box: {
              left: gp.x - Op / 2,
              top: gp.y - Dp / 2,
              right: gp.x + Op / 2,
              bottom: gp.y + Dp / 2
            }
          }
        },
        Fp = (pp, gp) => {
          var Zp;
          const Op = vp.current;
          if (!Op || Op.pointerId !== pp.pointerId) return;
          vp.current = null, null === (Zp = zp.current) || void 0 === Zp || Zp.classList.remove("Shown", "Snapped");
          const Dp = Tp.current;
          if (Dp && null !== Op.ringStyle && Dp.setAttribute("style", Op.ringStyle), gp && Op.moved) {
            const pp = Eo(Op.to) ? null : ap(Op.id),
              op = pp ? (0, mp.M)(pp, (0, mp.K)(Ip.width, Ip.height, qp)) : {
                x: 0,
                y: 0
              },
              gp = {
                dx: Op.to.dx + op.x / Ip.width,
                dy: Op.to.dy + op.y / Ip.height
              },
              Zp = Eo(Op.to) ? gp : to(gp);
            Vp(Op.id, Zp.dx, Zp.dy)
          } else op(Op.id, null), gp && Op.tapPick && dp(Op.tapPick)
        };
      return {
        busy: Sp,
        handlers: {
          onPointerDown: pp => {
            var op;
            if (!Dp || vp.current || !pp.target.closest(".HudPreviewHandle")) return;
            const Zp = gp.current.getBoundingClientRect(),
              Tp = {
                x: (pp.clientX - Zp.left) / Bp,
                y: (pp.clientY - Zp.top) / Bp
              },
              zp = (0, mp.G)(Tp, bp, wo / Bp),
              Op = null !== jp ? Cp.n.get(jp) : void 0,
              ap = void 0 !== Op && null !== (0, mp.G)(Tp, bp.filter((pp => {
                let {
                  id: op
                } = pp;
                return Op.has(op)
              })), wo / Bp),
              Ip = "menu" === jp && void 0 !== lp.menu && (0, mp.i)(lp.menu, Tp) && ("menu" === zp || null !== zp && (0, cp.H)(zp, Up.hudElements[zp])),
              qp = ap ? jp : Ip ? "menu" : null,
              ip = null !== qp,
              Vp = null !== qp && void 0 !== qp ? qp : zp;
            if (!Vp) return;
            if (function(pp) {
                xo++;
                const op = gp => {
                  gp.pointerId === pp && (xo = Math.max(0, xo - 1), window.removeEventListener("pointerup", op, !0), window.removeEventListener("pointercancel", op, !0))
                };
                window.addEventListener("pointerup", op, !0), window.addEventListener("pointercancel", op, !0)
              }(pp.pointerId), !rp(Vp)) return void dp(ip && zp ? zp : Vp);
            dp(Vp);
            const [Sp, Rp] = null !== (op = Up.hudElements[Vp]) && void 0 !== op ? op : [0, 0], Fp = {
              dx: Sp,
              dy: Rp
            }, Ap = {
              skew: {
                x: 0,
                y: 0
              },
              box: lp[Vp]
            };
            vp.current = {
              id: Vp,
              pointerId: pp.pointerId,
              startX: pp.clientX,
              startY: pp.clientY,
              origin: lp[Vp],
              from: Fp,
              to: Fp,
              moved: !1,
              home: Eo(Fp) ? {
                centre: (0, mp.e)(lp[Vp]),
                anchor: Ap
              } : null,
              away: Eo(Fp) ? null : Ap,
              anchor: Ap,
              ringStyle: null,
              tapPick: ip ? zp : null
            }, pp.currentTarget.setPointerCapture(pp.pointerId)
          },
          onPointerMove: pp => {
            const gp = vp.current;
            if (!gp || gp.pointerId !== pp.pointerId) return;
            const Zp = pp.clientX - gp.startX,
              Dp = pp.clientY - gp.startY;
            if (!gp.moved && Math.hypot(Zp, Dp) < Po) return;
            const lp = !gp.moved;
            var bp, jp;
            (gp.moved = !0, lp) && (gp.ringStyle = null !== (bp = null === (jp = Tp.current) || void 0 === jp ? void 0 : jp.getAttribute("style")) && void 0 !== bp ? bp : null);
            const Cp = (0, mp.K)(Ip.width, Ip.height, qp);
            if (!gp.home) {
              var Up;
              gp.to = {
                dx: 0,
                dy: 0
              }, op(gp.id, gp.to);
              const pp = ap(gp.id),
                Zp = null !== (Up = Rp(gp, pp)) && void 0 !== Up ? Up : {
                  skew: {
                    x: 0,
                    y: 0
                  },
                  box: gp.origin
                },
                Tp = (0, mp.e)(gp.origin);
              gp.home = {
                centre: pp ? (0, mp.e)(pp) : {
                  x: Tp.x - gp.from.dx * Ip.width,
                  y: Tp.y - gp.from.dy * Ip.height
                },
                anchor: Zp
              }
            }
            const rp = gp.home;
            let dp = !1;
            const Vp = pp => {
                dp = !1;
                let Tp = (0, mp.w)(pp.box, Zp / Bp, Dp / Bp, Cp);
                const zp = Ip.width / 2;
                if (Op && Math.abs((0, mp.e)(gp.origin).x + Tp.x - zp) <= Yo / Bp) {
                  const op = zp - (0, mp.e)(gp.origin).x,
                    Zp = (0, mp.w)(pp.box, op, Tp.y, Cp);
                  dp = Math.abs(Zp.x - op) < .01, dp && (Tp = Zp)
                }
                const ap = (0, mp.F)(gp.from, Tp.x - pp.skew.x, Tp.y - pp.skew.y, Ip.width, Ip.height);
                gp.to = to(ap), gp.anchor = pp, op(gp.id, gp.to)
              },
              Sp = (0, mp.w)(rp.anchor.box, Zp / Bp, Dp / Bp, Cp),
              Fp = zp.current,
              Ap = (0, mp.e)(gp.origin),
              yp = ((0, ip.O)(gp.id) ? uo : Ho) / Bp;
            if (Math.abs(Ap.x + Sp.x - rp.centre.x) <= yp && Math.abs(Ap.y + Sp.y - rp.centre.y) <= yp) gp.to = {
              dx: 0,
              dy: 0
            }, gp.anchor = rp.anchor, dp = Op && Math.abs(rp.centre.x - Ip.width / 2) < 1, op(gp.id, gp.to);
            else if (gp.away) Vp(gp.away);
            else {
              var sp;
              Vp(rp.anchor), gp.away = null !== (sp = Rp(gp, ap(gp.id))) && void 0 !== sp ? sp : rp.anchor, Vp(gp.away)
            }
            null === Fp || void 0 === Fp || Fp.classList.add("Shown"), null === Fp || void 0 === Fp || Fp.classList.toggle("Snapped", dp), (pp => {
              const op = Tp.current;
              if (op) {
                const {
                  skew: gp,
                  box: Zp
                } = pp.anchor;
                op.style.left = Zp.left * Bp + "px", op.style.top = Zp.top * Bp + "px", op.style.width = (Zp.right - Zp.left) * Bp + "px", op.style.height = (Zp.bottom - Zp.top) * Bp + "px", op.style.translate = `${((pp.to.dx-pp.from.dx)*Ip.width+gp.x)*Bp}px ${((pp.to.dy-pp.from.dy)*Ip.height+gp.y)*Bp}px`
              }
            })(gp)
          },
          onPointerUp: pp => {
            Fp(pp, !0)
          },
          onPointerCancel: pp => {
            Fp(pp, !1)
          }
        }
      }
    }
    var fo = gp(9364),
      Ko = gp(11927),
      No = gp(11941),
      pg = gp(11949);
    const og = "<!DOCTYPE html><html><head></head><body></body></html>";

    function gg(pp, op) {
      return Object.keys(pp).filter((pp => pp !== op)).map((op => pp[op]))
    }

    function Zg(pp) {
      return pp.map((pp => {
        let {
          id: op,
          box: gp
        } = pp;
        return `${op}:${gp.left},${gp.top},${gp.right},${gp.bottom}`
      })).join(";")
    }

    function Tg(pp) {
      const op = [],
        gp = op => (0, ip.O)(op) && !pp.documentElement.classList.contains((0, Gp.I)(op));
      for (const Dp of pp.querySelectorAll(`[${Cp.e}]`)) {
        if (Dp.matches(".TouchInventoryKey.Hidden")) continue;
        const pp = gp(Dp.getAttribute(Cp.e)) ? Dp.querySelector(".ScaleOnHover") : null,
          Zp = (null !== pp && void 0 !== pp ? pp : Dp).getBoundingClientRect();
        (Zp.width > 0 || Zp.height > 0) && op.push({
          id: Dp.getAttribute(Cp.e),
          box: (0, mp.l)(Zp)
        })
      }
      const Zp = pp => (0, mp.N)(op.filter((op => {
          let {
            id: gp
          } = op;
          return pp(gp)
        })).map((pp => {
          let {
            box: op
          } = pp;
          return op
        }))),
        Tp = {};
      for (const Dp of new Set(op.map((pp => pp.id)))) Tp[Dp] = Zp((pp => pp === Dp));
      for (const [Dp, ap] of Cp.n) {
        const pp = Zp((pp => ap.has(pp)));
        pp && (Tp[Dp] = pp)
      }
      const zp = pp.querySelector(".TouchInventoryKeys"),
        Op = zp ? (0, mp.l)(zp.getBoundingClientRect()) : null;
      return {
        boxes: Tp,
        pieces: op,
        pairHome: Op
      }
    }

    function zg(pp, op, gp) {
      const Zp = op.right - op.left,
        Tp = op.bottom - op.top;
      return ko(pp, "cluster", (op => {
        const zp = gp => {
            op(gp);
            const Zp = [...pp.querySelectorAll(`[${Cp.e}]:not(.HudPreviewGhost)`)].filter((pp => Cp.b.has(pp.getAttribute(Cp.e)))).map((pp => (0, mp.l)(pp.getBoundingClientRect()))),
              Tp = (0, mp.N)(Zp);
            return Tp ? {
              w: Tp.right - Tp.left,
              h: Tp.bottom - Tp.top
            } : null
          },
          Op = pp => !pp || pp.w <= Zp && pp.h <= Tp,
          Dp = zp(1),
          ap = zp(ip.h);
        if (!Dp || Op(ap)) return ip.h;
        const Bp = (pp, op, gp) => op > pp ? 1 + (gp - pp) * (ip.h - 1) / (op - pp) : ip.h;
        let Ip = Math.floor(Math.min(ip.h, Bp(Dp.w, ap.w, Zp), Bp(Dp.h, ap.h, Tp)) / gp + 1e-6) * gp;
        for (; Ip > 1 && !Op(zp(Ip));) Ip = Math.round(100 * (Ip - gp)) / 100;
        return Math.max(1, Ip)
      }))
    }

    function Og(pp) {
      Fo(document, pp, {
        keysAbove: !1
      });
      const op = parseFloat(getComputedStyle(pp.documentElement).getPropertyValue("--touch-hotbar-ends-spare")),
        gp = Number.isFinite(op) && op < 0;
      return Fo(document, pp, {
        keysAbove: gp
      }), (0, No.e)(pp, {
        inGame: !1
      }), gp
    }

    function Dg(pp) {
      const op = pp.querySelector(".TouchInventoryKey.ShopKey");
      return null !== op && "1" === getComputedStyle(op).getPropertyValue("--touch-shop-above").trim()
    }

    function ag(pp, op) {
      let {
        layout: gp,
        orientation: Tp,
        viewport: zp,
        replicaKey: Op,
        joystickFixed: Dp,
        busy: ap
      } = op;
      const [Bp, Ip] = (0, Zp.useState)(null), [lp, bp] = (0, Zp.useState)({
        boxes: {},
        pieces: []
      }), [jp, qp] = (0, Zp.useState)({
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }), [ip, Up] = (0, Zp.useState)(!1), [rp, dp] = (0, Zp.useState)(!1), [Vp, vp] = (0, Zp.useState)(!1), Sp = (0, Zp.useCallback)((pp => {
        dp(pp), pp && vp(!0)
      }), []), Rp = gp.hudLayouts[Tp].hudSafe;
      (0, Zp.useLayoutEffect)((() => function(pp, op) {
        const gp = pp.contentDocument;
        try {
          gp.open(), gp.write(og), gp.close()
        } catch {
          const gp = () => {
            const Zp = pp.contentDocument;
            "about:srcdoc" === (null === Zp || void 0 === Zp ? void 0 : Zp.URL) && "complete" === Zp.readyState && (pp.removeEventListener("load", gp), op(Zp))
          };
          return pp.addEventListener("load", gp), pp.srcdoc = og, () => {
            pp.removeEventListener("load", gp)
          }
        }
        return op(gp), () => {}
      }(pp.current, Ip)), [pp]);
      const Fp = (0, Zp.useCallback)((() => {
          Bp && ((0, cp.I)(Bp), bp(Tg(Bp)), qp(function(pp, op) {
            const gp = Lo(pp),
              [Zp, Tp, zp, Op] = op ? (0, Gp.y)(op, window.innerWidth, window.innerHeight, gp) : gp;
            return {
              top: Zp,
              right: Tp,
              bottom: zp,
              left: Op
            }
          }(Bp, Rp)))
        }), [Bp, Rp]),
        Ap = (0, Zp.useCallback)((() => {
          Bp && Up(Og(Bp))
        }), [Bp]),
        yp = (0, Zp.useRef)((() => {}));
      return yp.current = () => {
        Ap(), ap() || Fp()
      }, (0, Zp.useLayoutEffect)((() => {
        if (Bp) return Ro(document, Bp, (() => {
          yp.current()
        }), Sp)
      }), [Bp, Sp]), (0, Zp.useLayoutEffect)(Ap, [Ap, zp]), (0, Zp.useLayoutEffect)((() => {
        Bp && (Fo(document, Bp, {
          keysAbove: ip
        }), so(document, Bp, gp, Tp, Dp), Ap(), Fp())
      }), [Bp, gp, Tp, ip, Op, Dp, zp, Fp, Ap]), (0, Zp.useEffect)((() => {
        var pp;
        if (!Bp) return;
        const op = new ResizeObserver((() => {
          ap() || Fp()
        }));
        for (const gp of Bp.querySelectorAll(`[${Cp.e}]`)) op.observe(gp);
        return null === (pp = Bp.fonts) || void 0 === pp || pp.ready.then(Fp), () => {
          op.disconnect()
        }
      }), [Bp, Fp, ap, Op]), {
        doc: Bp,
        boxes: lp.boxes,
        pieces: lp.pieces,
        insets: jp,
        keysAbove: ip,
        ready: rp,
        settled: Vp
      }
    }
    const Bg = 250,
      Ig = 18,
      lg = 7.5,
      bg = 14,
      jg = ["Above", "Below", "Left", "Right"];

    function qg(pp, op, gp, Zp, Tp) {
      const zp = gp[pp],
        Op = (zp.left + zp.right) / 2,
        Dp = (zp.top + zp.bottom) / 2,
        ap = (op.length * lg + bg) / Zp,
        Bp = Ig / Zp,
        Ip = {
          Above: {
            left: Op - ap / 2,
            top: zp.top - Bp,
            right: Op + ap / 2,
            bottom: zp.top
          },
          Below: {
            left: Op - ap / 2,
            top: zp.bottom,
            right: Op + ap / 2,
            bottom: zp.bottom + Bp
          },
          Left: {
            left: zp.left - ap,
            top: Dp - Bp / 2,
            right: zp.left,
            bottom: Dp + Bp / 2
          },
          Right: {
            left: zp.right,
            top: Dp - Bp / 2,
            right: zp.right + ap,
            bottom: Dp + Bp / 2
          }
        },
        lp = gg(gp, pp),
        bp = {
          left: 0,
          top: 0,
          right: Tp.width,
          bottom: Tp.height
        };
      return jg[(0, mp.B)(jg.map((pp => Ip[pp])), lp, {
        bounds: bp
      })]
    }

    function Cg() {
      const [pp, op] = (0, Mp.c)();
      return (0, Zp.useMemo)((() => ({
        width: pp,
        height: op
      })), [pp, op])
    }

    function ig(pp) {
      var op;
      const {
        layout: gp,
        orientation: Tp,
        selected: zp,
        onSelect: Dp,
        onMove: ap,
        canMove: Bp,
        actionButtons: Ip,
        joystickFixed: lp,
        presence: jp,
        keyNames: rp,
        maxHeight: dp,
        fill: Vp = !1,
        apiRef: vp
      } = pp, {
        t: Sp
      } = (0, Op.D)(), Rp = Cg(), Fp = (null !== (op = (0, np.d)("maxAuraLevel")) && void 0 !== op ? op : 0) > 0, Ap = gp.hudLayouts[Tp], yp = (0, Zp.useRef)(null), sp = (0, Zp.useRef)(null), Lp = (0, Zp.useRef)(null), kp = (0, Zp.useRef)(null), Mp = (0, Zp.useRef)(null), wp = (0, Zp.useRef)(null), Pp = (0, Xp.c)(yp).width, Hp = Vp ? 1 : Pp > 0 ? (0, mp.J)(Pp, Rp.width, Rp.height, dp) : 0, Yp = (0, Zp.useRef)((() => !1)), xp = (0, Zp.useCallback)((() => Yp.current()), []), Qp = `${Ip}:${lp}:${Fp}`, {
        doc: Ep,
        boxes: hp,
        pieces: tp,
        insets: ep,
        keysAbove: fp,
        ready: Kp,
        settled: Np
      } = ag(Lp, {
        layout: gp,
        orientation: Tp,
        viewport: Rp,
        replicaKey: Qp,
        joystickFixed: lp,
        busy: xp
      }), po = (0, Zp.useCallback)((function(pp) {
        Ep && function(pp, op, gp, Zp, Tp) {
          so(document, pp, op, gp, Zp), "shop" === Tp ? Og(pp) : ("bag" !== Tp && "inventory" !== Tp && "hotbar" !== Tp || (0, Ko.d)(pp), (0, pg.b)(pp))
        }(Ep, pp, Tp, lp, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
      }), [Ep, Tp, lp]), oo = (0, Zp.useCallback)((pp => {
        if (!Ep || !Np) return null;
        po(pp);
        const op = Og(Ep),
          gp = function(pp, op) {
            let {
              boxes: gp,
              pieces: Zp,
              pairHome: Tp
            } = pp;
            const zp = Zp.find((pp => Cp.l.has(pp.id)));
            if (!zp || !Tp) return gp;
            const Op = (0, mp.e)(Tp),
              Dp = op(zp.id),
              ap = mo(zp.box) / Dp / 2,
              Bp = (zp.box.bottom - zp.box.top) / Dp / 2;
            return {
              ...gp,
              inventory: {
                left: Op.x - ap,
                top: Op.y - Bp,
                right: Op.x + ap,
                bottom: Op.y + Bp
              }
            }
          }(Tg(Ep), (op => (0, ip.y)(pp, Tp, op)[2]));
        return {
          boxes: gp,
          keysAbove: op,
          shopAlone: Dg(Ep)
        }
      }), [Ep, Np, po, Tp]), Zo = (0, Zp.useRef)(null), To = (0, Zp.useRef)(null), zo = (0, Zp.useRef)(gp);
      zo.current = gp;
      const Oo = (0, Zp.useCallback)((() => {
        null !== Zo.current && (cancelAnimationFrame(Zo.current), Zo.current = null)
      }), []);
      (0, Zp.useEffect)((() => Oo), [gp, Oo]);
      const ao = (0, Zp.useRef)(-1 / 0),
        {
          lockable: Io
        } = pp,
        bo = (0, Zp.useCallback)((function(pp) {
          let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (po(pp, op), ao.current = performance.now(), !Np || 0 === gp.hudLayouts[Tp].hudLocked.length) return;
          const Zp = gp;
          Oo(), Zo.current = requestAnimationFrame((() => {
            var gp;
            if (Zo.current = null, zo.current !== Zp) return;
            const zp = (null === (gp = To.current) || void 0 === gp ? void 0 : gp.from) === Zp ? To.current.measured : oo(Zp);
            zp && (To.current = {
              from: Zp,
              measured: zp
            }), po(zp ? co(Zp, pp, Tp, Rp, oo, {
              canKeep: Io,
              passes: 1,
              before: zp
            }) : pp, op)
          }))
        }), [po, Np, gp, Tp, Rp, oo, Io, Oo]),
        qo = eo({
          preview: (pp, op) => {
            op ? bo((0, ip.hb)(gp, Tp, pp, op), pp) : (Oo(), po(gp, pp))
          },
          stageRef: sp,
          ringRef: kp,
          centreLineRef: Mp,
          snapCentre: gp.hudSnapCentre,
          ready: Np,
          measure: pp => {
            const op = Ep && Kp ? Tg(Ep).boxes[pp] : void 0;
            return op && (0, mp.p)(op, Rp.width, Rp.height) ? op : null
          },
          k: Hp,
          viewport: Rp,
          boxes: hp,
          pieces: tp,
          selected: zp,
          insets: ep,
          layout: Ap,
          canMove: Bp,
          onSelect: Dp,
          onMove: (pp, op, gp) => {
            Oo(), ap(pp, op, gp)
          }
        });
      (0, Zp.useLayoutEffect)((() => {
        Yp.current = qo.busy
      }), [qo.busy]);
      const Co = (0, Zp.useRef)([]),
        io = (0, Zp.useRef)(Ap.hudElements);
      (0, Zp.useEffect)((() => {
        for (const Tp of Object.keys(Ap.hudElements)) {
          var pp, op, gp, Zp;
          (null !== (pp = null === (op = Ap.hudElements[Tp]) || void 0 === op ? void 0 : op[2]) && void 0 !== pp ? pp : 1) > (null !== (gp = null === (Zp = io.current[Tp]) || void 0 === Zp ? void 0 : Zp[2]) && void 0 !== gp ? gp : 1) && Bp(Tp) && !(0, cp.H)(Tp, Ap.hudElements[Tp]) && Co.current.push(...(0, Cp.F)(Tp, fp, Bp))
        }
        io.current = Ap.hudElements
      }), [Ap.hudElements, Bp, fp]), (0, Zp.useEffect)((() => {
        if (!Kp) return;
        const pp = (0, mp.K)(Rp.width, Rp.height, ep);
        for (const gp of (0, Cp.D)(Co.current.splice(0), hp, pp, Bp)) {
          const Zp = hp[gp];
          if (!Zp || qo.busy() || !(0, mp.p)(Zp, Rp.width, Rp.height)) continue;
          const Tp = (0, mp.M)(Zp, pp);
          if (0 !== Tp.x || 0 !== Tp.y) {
            var op;
            const [pp, Zp] = null !== (op = Ap.hudElements[gp]) && void 0 !== op ? op : [0, 0];
            ap(gp, pp + Tp.x / Rp.width, Zp + Tp.y / Rp.height)
          }
        }
      }), [hp, Kp]), (0, Zp.useImperativeHandle)(vp, (() => ({
        setScale: (pp, op) => {
          bo((0, ip.hb)(gp, Tp, pp, {
            scale: op
          }))
        },
        setKeyStyle: pp => {
          po({
            ...gp,
            ...pp
          })
        },
        keepLocks: (pp, op) => (Oo(), co(pp, op, Tp, Rp, oo, {
          canKeep: Io
        })),
        setSafe: pp => {
          const op = (0, Gp.y)(pp, Rp.width, Rp.height, Lo(null !== Ep && void 0 !== Ep ? Ep : document));
          bo((0, ip.lb)(gp, Tp, pp)), wp.current && (wp.current.style.inset = op.map((pp => pp * Hp + "px")).join(" "))
        }
      })), [po, bo, oo, Oo, Io, Ep, gp, Tp, Rp, Hp]);
      const Uo = (0, ip.o)(Ap.hudElements),
        ro = zp ? hp[zp] : void 0,
        Vo = zp ? (0, Cp.y)(zp, Ip, Sp, rp) : "",
        vo = (0, jo.g)(Rp.width, Rp.height),
        So = zp ? (0, Wp.f)(zp, tp, Ap, null !== jp.legacyRow && vo) : [],
        Ro = new Set((0, cp.B)(Ap.hudElements)),
        Fo = So.join(),
        Ao = (0, Zp.useRef)(pp.onReady);
      Ao.current = pp.onReady, (0, Zp.useEffect)((() => {
        var pp;
        null === (pp = Ao.current) || void 0 === pp || pp.call(Ao, Np)
      }), [Np]);
      const yo = (0, Zp.useRef)(pp.onMeasured);
      (0, Zp.useLayoutEffect)((() => {
        yo.current = pp.onMeasured
      }));
      const Jo = (0, Zp.useRef)({
          layout: null,
          input: "",
          caps: {}
        }),
        ko = [Zg(tp), Rp.width, Rp.height, ep.top, ep.right, ep.bottom, ep.left, Kp, Qp].join("|");
      (0, Zp.useEffect)((() => {
        const pp = Fo ? Fo.split(",") : [],
          op = () => {
            var op;
            null === (op = yo.current) || void 0 === op || op.call(yo, hp, pp, Jo.current.caps)
          };
        let gp;
        const Zp = () => {
          const pp = zo.current;
          if (!Ep || pp === Jo.current.layout && ko === Jo.current.input) return !1;
          const Tp = ao.current + Bg - performance.now();
          return pp === Jo.current.layout && (Tp > 0 || xp()) ? (gp = setTimeout((() => {
            Zp() && op()
          }), Math.max(Tp, Bg / 4)), !1) : (Jo.current = {
            layout: pp,
            input: ko,
            caps: {
              hotbar: Mo(Ep, Bo),
              cluster: zg(Ep, (0, mp.K)(Rp.width, Rp.height, ep), Bo)
            }
          }, !0)
        };
        return Zp(), op(), () => {
          clearTimeout(gp)
        }
      }), [hp, Fo, Ep, Rp, ep, ko, xp]);
      const no = pp => ({
        left: pp.left * Hp,
        top: pp.top * Hp,
        width: (pp.right - pp.left) * Hp,
        height: (pp.bottom - pp.top) * Hp
      });
      return (0, Up.jsx)("div", {
        ref: yp,
        className: bp()("HudPreviewBox", {
          Fill: Vp
        }),
        style: {
          height: Rp.height * Hp
        },
        children: (0, Up.jsxs)("div", {
          ref: sp,
          className: "HudPreviewStage",
          style: {
            width: Rp.width * Hp,
            height: Rp.height * Hp
          },
          children: [(0, Up.jsx)("iframe", {
            ref: Lp,
            className: "HudPreviewFrame",
            title: Sp("hudLayout:preview"),
            "aria-hidden": !0,
            tabIndex: -1,
            style: {
              width: Rp.width,
              height: Rp.height,
              transform: `scale(${Hp})`
            }
          }), Ep && (0, Jp.createPortal)((0, Up.jsx)(Do, {
            presence: jp,
            portraitPhone: vo,
            hidden: Uo,
            actionButtons: Ip,
            joystickFixed: lp,
            keysAbove: fp,
            auraBar: Fp,
            legacyRow: go(jp.legacyRow, Ap),
            moved: Ro
          }), Ep.body), (0, Up.jsxs)("div", {
            className: "HudPreviewOverlay",
            ...qo.handlers,
            ...fo.d,
            children: [(0, Up.jsx)("div", {
              ref: wp,
              className: "HudPreviewSafeZone",
              style: {
                top: ep.top * Hp,
                right: ep.right * Hp,
                bottom: ep.bottom * Hp,
                left: ep.left * Hp
              }
            }), tp.map(((pp, op) => {
              let {
                id: gp,
                box: Zp
              } = pp;
              return (0, Up.jsx)("div", {
                className: "HudPreviewHandle",
                style: no((0, mp.A)(Zp, wo / Hp))
              }, `${gp}:${op}`)
            })), Ap.hudLocked.map((pp => {
              const op = hp[pp];
              return op && (0, Up.jsx)("span", {
                className: "HudPreviewLockBadge",
                style: {
                  left: op.right * Hp,
                  top: op.top * Hp
                },
                children: (0, Up.jsx)(qp.e, {
                  name: "lock"
                })
              }, pp)
            })), (0, Up.jsx)("div", {
              ref: Mp,
              className: "HudPreviewCentreLine",
              style: {
                left: Rp.width / 2 * Hp
              }
            }), zp && ro && (0, Up.jsx)("div", {
              ref: kp,
              className: bp()("HudPreviewRing", {
                Fixed: !Bp(zp),
                Overlap: So.length > 0
              }),
              style: no(ro),
              children: (0, Up.jsx)("span", {
                className: bp()("HudPreviewRingLabel", qg(zp, Vo, hp, Hp, Rp)),
                children: Vo
              })
            })]
          })]
        })
      })
    }
    var Ug = gp(5547);
    const rg = 6;
    const dg = "hudFullScreen";

    function Vg(pp) {
      let {
        onScale: op,
        onHidden: gp,
        onReset: Tp,
        locked: zp,
        lockable: Dp,
        onLocked: ap,
        onClose: Bp,
        ...lp
      } = pp;
      const {
        t: bp
      } = (0, Op.D)(), jp = (0, Zp.useRef)(null);
      (0, Lp.p)("popup", jp, Bp),
      function(pp) {
        const op = (0, Zp.useRef)(pp);
        op.current = pp, (0, Zp.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [dg]: !0
          }, "");
          let pp = !1;
          const gp = () => {
            pp = !0, op.current()
          };
          return window.addEventListener("popstate", gp), () => {
            var op;
            window.removeEventListener("popstate", gp), !pp && null !== (op = window.history.state) && void 0 !== op && op[dg] && window.history.back()
          }
        }), [])
      }(Bp), (0, Zp.useEffect)((() => {
        function pp(pp) {
          "Escape" === pp.key && (pp.stopPropagation(), Bp())
        }
        return window.addEventListener("keydown", pp, !0), () => {
          window.removeEventListener("keydown", pp, !0)
        }
      }), [Bp]);
      const {
        selected: qp
      } = lp, Cp = (0, Zp.useRef)(null), ip = (0, Zp.useRef)(null), [rp, dp] = (0, Zp.useState)(!1);
      (0, Ug.b)(ip, !rp);
      const [Vp, vp] = (0, Zp.useState)(null), [Sp, Rp] = (0, Zp.useState)([]), [Fp, Ap] = ao(), yp = (0, Zp.useRef)(lp.selected);
      yp.current = lp.selected;
      const sp = (0, Zp.useRef)({}),
        Mp = (0, Zp.useCallback)((() => {
          const pp = Cp.current;
          pp && vp(function(pp, op, gp) {
            var Zp;
            const {
              innerWidth: Tp,
              innerHeight: zp
            } = window, Op = pp.offsetWidth, Dp = pp.offsetHeight, ap = Math.max(Jo()[0], rg), Bp = [];
            for (const bp of [ap, .2 * zp, .5 * zp - Dp / 2, .33 * zp])
              for (const pp of [.5, .3, .7]) Bp.push({
                left: Math.max(0, Math.min(Tp - Op - rg, Math.max(rg, Tp * pp - Op / 2))),
                top: bp
              });
            const Ip = Bp.map((pp => ({
                left: pp.left - rg,
                top: pp.top - rg,
                right: pp.left + Op + rg,
                bottom: pp.top + Dp + rg
              }))),
              lp = gg(op, gp);
            return Bp[(0, mp.B)(Ip, lp, {
              avoid: gp && null !== (Zp = op[gp]) && void 0 !== Zp ? Zp : null
            })]
          }(pp, sp.current, yp.current))
        }), []),
        np = (0, Zp.useCallback)(((pp, op, gp) => {
          Rp(op), Ap(gp), sp.current = pp, Mp()
        }), [Mp, Ap]);
      return (0, Zp.useLayoutEffect)(Mp, [lp.selected, Mp]), (0, Jp.createPortal)((0, Up.jsxs)("div", {
        ref: jp,
        className: "HudFullScreenEditor",
        children: [(0, Up.jsx)(ig, {
          ...lp,
          maxHeight: window.innerHeight,
          fill: !0,
          onMeasured: np,
          onReady: dp,
          lockable: Dp
        }), (0, Up.jsxs)(kp.b, {
          level: 2,
          surface: "hud",
          ref: Cp,
          className: "HudFullScreenToolbar",
          style: null === Vp ? void 0 : {
            left: Vp.left,
            top: Vp.top,
            transform: "none"
          },
          children: [(0, Up.jsx)("div", {
            ref: ip,
            className: "HudFullScreenControls",
            children: (0, Up.jsx)(bo, {
              selected: qp,
              layout: lp.layout.hudLayouts[lp.orientation],
              actionButtons: lp.actionButtons,
              keyNames: lp.keyNames,
              overlaps: Sp,
              scaleCaps: Fp,
              onScale: op,
              onHidden: gp,
              onReset: Tp,
              locked: zp,
              lockable: Dp,
              onLocked: ap,
              joystickFixed: lp.joystickFixed
            })
          }), (0, Up.jsx)(Ip.d, {
            className: "HudFullScreenDone",
            onClick: Bp,
            padDefaultFocus: !0,
            children: bp("hudLayout:done")
          })]
        })]
      }), document.body)
    }
    var vg = gp(11957);
    const Sg = [{
        colour: gp(4300).d,
        name: "default"
      }, {
        colour: "#e34f4f",
        name: "red"
      }, {
        colour: "#e8590c",
        name: "orange"
      }, {
        colour: "#07940e",
        name: "green"
      }, {
        colour: "#2671d7",
        name: "blue"
      }, {
        colour: "#9b39d5",
        name: "purple"
      }, {
        colour: "#c16088",
        name: "pink"
      }, {
        colour: "#0f0f0f",
        name: "black"
      }],
      Rg = 250;

    function Fg(pp) {
      let {
        colour: op,
        previewApi: gp
      } = pp;
      const {
        t: zp
      } = (0, Op.D)(), [Dp, ap] = (0, Zp.useState)(null), Bp = (0, Zp.useRef)(null), Ip = (0, Zp.useRef)(), lp = (0, Zp.useRef)(!1), bp = (0, Zp.useCallback)((() => {
        clearTimeout(Ip.current), null !== Bp.current && ((0, ip.S)(Bp.current), Bp.current = null)
      }), []);
      return (0, Zp.useEffect)((() => bp), [bp]), (0, Up.jsx)(vg.e, {
        label: zp("hudLayout:keyColour"),
        value: null !== Dp && void 0 !== Dp ? Dp : op,
        swatches: Sg.map((pp => ({
          colour: pp.colour,
          label: zp(`hudLayout:keyColour_${pp.name}`)
        }))),
        customLabel: zp("hudLayout:keyColourCustom"),
        onChange: pp => {
          var op;
          Bp.current = pp, ap(pp), null === (op = gp.current) || void 0 === op || op.setKeyStyle({
            hudKeyColour: pp
          }), clearTimeout(Ip.current), Ip.current = setTimeout((() => {
            bp(), ap(null)
          }), Rg), lp.current || (lp.current = !0, (0, Tp.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: "colour"
          }))
        }
      })
    }
    const Ag = gp(1407).c ? ".SettingsMenu" : ".SettingsMenuRight",
      yg = 150,
      sg = 1500;
    const Jg = pp => `${Math.round(100*pp)}%`;

    function Lg(pp) {
      let {
        info: op,
        tuple: gp,
        props: Zp
      } = pp;
      const {
        t: Tp
      } = (0, Op.D)();
      return (0, Up.jsx)(ap.i, {
        name: Tp("hudLayout:size"),
        min: ip.j,
        max: ip.h,
        step: Bo,
        initValue: gp[2],
        disabled: Zp.locked.has(op.id),
        selectableMax: Zp.scaleCaps[op.id],
        cappedNote: Tp("hudLayout:sizeCapped"),
        format: Jg,
        onChange: pp => {
          Zp.onScalePreview(op.id, pp)
        },
        onChangeComplete: pp => {
          Zp.onScale(op.id, pp)
        }
      })
    }

    function kg(pp) {
      const {
        t: op
      } = (0, Op.D)(), {
        present: gp,
        elements: Tp,
        selected: zp,
        onSelect: Dp,
        onHidden: ap,
        onReset: Bp,
        note: Ip,
        actionButtons: lp,
        keyNames: jp,
        sizeBesidePreview: qp,
        locked: rp,
        lockable: Rp,
        onLocked: Fp
      } = pp, {
        rowIconsOpen: Ap,
        onRowIconsOpen: yp
      } = pp, sp = (0, Zp.useRef)(null), Jp = null !== zp && (Ap || !(0, ip.O)(zp));
      return (0, Zp.useEffect)((() => {
        var pp;
        const op = zp ? null === (pp = sp.current) || void 0 === pp ? void 0 : pp.querySelector(`[data-hud-row="${zp}"]`) : null;
        if (!op) return;
        const gp = op.closest(Ag),
          Zp = performance.now();
        let Tp = null;
        const Op = () => {
            clearInterval(ap), null === gp || void 0 === gp || gp.removeEventListener("scroll", Dp)
          },
          Dp = () => {
            Qo() || Op()
          },
          ap = setInterval((() => {
            const pp = performance.now();
            pp - Zp > sg ? Op() : Qo() ? Tp = null : null === Tp ? Tp = pp : pp - Tp >= yg && (Op(), function(pp) {
              var op;
              const gp = pp.closest(Ag),
                Zp = null === (op = pp.closest(".HudLayoutSettings")) || void 0 === op ? void 0 : op.querySelector(".HudLayoutPreviewBox");
              if (!gp || !Zp) return;
              const Tp = Zp.getBoundingClientRect().bottom + 8,
                zp = gp.getBoundingClientRect().bottom - 8,
                Op = pp.getBoundingClientRect();
              Op.top < Tp ? gp.scrollBy({
                top: Op.top - Tp,
                behavior: "smooth"
              }) : Op.bottom > zp && gp.scrollBy({
                top: Math.min(Op.bottom - zp, Op.top - Tp),
                behavior: "smooth"
              })
            }(op))
          }), 50);
        return null === gp || void 0 === gp || gp.addEventListener("scroll", Dp, {
          passive: !0
        }), Op
      }), [zp, Jp]), (0, Up.jsx)("div", {
        ref: sp,
        className: "SettingBoxGroup HudElementList",
        children: Cp.h.filter((pp => gp.has(pp.id) && (Ap || !(0, ip.O)(pp.id)))).map((gp => {
          const Zp = (0, ip.B)(Tp, gp.id),
            Op = (0, ip.q)(Tp, gp.id),
            sp = gp.id === zp,
            Jp = !qp,
            Lp = Ip(gp.id, sp);
          return (0, Up.jsxs)("div", {
            "data-hud-row": gp.id,
            className: bp()("SettingBox HudElementRow", {
              Open: sp,
              Hidden: Op,
              Child: void 0 !== gp.parent,
              Grandchild: (0, Cp.q)(gp.id).length > 1
            }),
            children: [(0, Up.jsxs)("div", {
              className: "HudElementRowHead",
              children: [(0, Up.jsx)("button", {
                type: "button",
                className: "HudElementRowName",
                "aria-expanded": Jp ? sp : void 0,
                onClick: () => {
                  Dp(gp.id)
                },
                children: (0, Up.jsxs)("span", {
                  className: "HudElementRowLabel",
                  children: [(0, Cp.y)(gp.id, lp, op, jp), 1 !== Zp[2] && !(sp && Jp) && (0, Up.jsxs)(Up.Fragment, {
                    children: [" ", (0, Up.jsx)("span", {
                      className: "HudElementRowSize",
                      children: Jg(Zp[2])
                    })]
                  }), Jp && (0, Up.jsxs)(Up.Fragment, {
                    children: [" ", (0, Up.jsx)("span", {
                      className: "HudElementRowChevron",
                      children: "\u25be"
                    })]
                  })]
                })
              }), (0, Up.jsx)(vp, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: gp.id,
                actionButtons: lp,
                keyNames: jp,
                locked: rp.has(gp.id),
                lockable: Rp(gp.id),
                onLocked: Fp
              }), "menu" === gp.id && (0, Up.jsx)(Sp, {
                className: "HudElementRowIcon",
                open: Ap,
                name: (0, Cp.y)(gp.id, lp, op, jp),
                onToggle: yp
              }), "menu" !== gp.id && (0, Up.jsx)(dp, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: gp.id,
                elements: Tp,
                actionButtons: lp,
                keyNames: jp,
                onHidden: ap
              }), (0, Up.jsx)(Vp, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                onlyWhenMoved: !0,
                locked: rp.has(gp.id),
                id: gp.id,
                elements: Tp,
                actionButtons: lp,
                keyNames: jp,
                onReset: Bp
              })]
            }), sp && Jp && (0, Up.jsx)(Lg, {
              info: gp,
              tuple: Zp,
              props: pp
            }), Lp && (0, Up.jsx)("div", {
              className: "HudElementNote",
              children: Lp
            })]
          }, gp.id)
        }))
      })
    }
    const Mg = 130,
      ng = 190,
      Xg = 12;

    function mg(pp) {
      let {
        preview: op,
        quick: gp,
        onFullScreen: Tp,
        resting: zp,
        onSidePanel: Dp
      } = pp;
      const {
        t: ap
      } = (0, Op.D)(), Bp = Cg(), lp = (0, Zp.useRef)(null), {
        width: bp
      } = (0, Xp.c)(lp), jp = Math.floor(Bp.width * Math.min(1, op.maxHeight / Bp.height)), Cp = bp - jp - Xg, ip = Cp >= Mg, rp = bp > 0;
      (0, Zp.useEffect)((() => {
        rp && Dp(ip)
      }), [rp, ip, Dp]);
      const dp = (0, mp.J)(ip ? jp : bp, Bp.width, Bp.height, op.maxHeight),
        Vp = zp ? (0, Up.jsx)("div", {
          className: "HudPreviewResting",
          style: {
            height: Bp.height * dp
          }
        }) : (0, Up.jsx)(ig, {
          ...op
        }),
        vp = pp => (0, Up.jsxs)(Ip.Y, {
          className: "HudLayoutFullScreenButton",
          ariaLabel: ap("hudLayout:fullScreen"),
          analyticsClick: {
            id: "hud_layout.full_screen"
          },
          onClick: Tp,
          children: [(0, Up.jsx)(qp.e, {
            name: "expand"
          }), pp && (0, Up.jsx)("span", {
            children: ap("hudLayout:fullScreen")
          })]
        });
      return (0, Up.jsxs)("div", {
        ref: lp,
        className: "SettingBox HudLayoutPreviewBox",
        children: [bp > 0 && ip && (0, Up.jsxs)("div", {
          className: "HudLayoutPreviewRow",
          children: [(0, Up.jsx)("div", {
            style: {
              width: jp
            },
            children: Vp
          }), (0, Up.jsx)("div", {
            className: "HudLayoutSidePanel",
            children: (0, Up.jsx)(bo, {
              selected: op.selected,
              ...gp,
              joystickFixed: op.joystickFixed,
              extra: vp(!op.selected || Cp >= ng + 88)
            })
          })]
        }), bp > 0 && !ip && (0, Up.jsxs)(Up.Fragment, {
          children: [Vp, (0, Up.jsx)("div", {
            className: "HudLayoutCornerButton",
            children: vp(!1)
          })]
        })]
      })
    }
    var Wg = gp(4340),
      cg = gp(6585);
    const Gg = 2,
      wg = pp => {
        const op = Gp.s * ("sides" === pp ? window.innerWidth : window.innerHeight);
        return Math.min(64, Math.floor(op / Gg) * Gg)
      };

    function Pg(pp, op, gp) {
      const [Zp, Tp, zp, Op] = pp;
      return "sides" === op ? [Zp, gp, zp, gp] : [gp, Tp, gp, Op]
    }
    const Hg = [null, null, null, null],
      ug = pp => `${pp}px`;

    function Yg(pp) {
      let {
        safe: op,
        onPreview: gp,
        onCommit: zp
      } = pp;
      const {
        t: Dp
      } = (0, Op.D)(), Bp = (0, Gp.y)(null !== op && void 0 !== op ? op : Hg, window.innerWidth, window.innerHeight, Lo(document).map(Math.round)), lp = (0, Zp.useRef)(null !== op && void 0 !== op ? op : Hg);
      lp.current = null !== op && void 0 !== op ? op : Hg;
      const bp = pp => {
        const op = Math.min(wg(pp), "sides" === pp ? Math.max(Bp[1], Bp[3]) : Math.max(Bp[0], Bp[2]));
        return (0, Up.jsx)(ap.i, {
          name: Dp("sides" === pp ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
          min: 0,
          max: wg(pp),
          step: Gg,
          initValue: op,
          format: ug,
          onChange: op => {
            gp(Pg(lp.current, pp, op))
          },
          onChangeComplete: Zp => {
            if (Zp === op) return void gp(lp.current);
            const Op = Pg(lp.current, pp, Zp);
            lp.current = Op, zp(Op), (0, Tp.reportAnalyticsClick)({
              id: "hud_layout.safe_zone",
              value: pp
            })
          }
        })
      };
      return (0, Up.jsxs)("div", {
        className: "SettingBoxGroup HudSafeZone",
        children: [(0, Up.jsxs)("div", {
          className: "SettingBox HudSafeZoneHeader",
          children: [(0, Up.jsx)("div", {
            children: Dp("hudLayout:safeZone")
          }), (0, Up.jsx)(Ip.Y, {
            active: null === op,
            pressed: null === op,
            onClick: () => {
              zp(null)
            },
            children: Dp("hudLayout:safeZoneAuto")
          })]
        }), bp("sides"), bp("ends")]
      })
    }
    const xg = {
      cluster: "hudLayout:clusterNote",
      inventory: "hudLayout:inventoryNote",
      menu: "hudLayout:menuNote",
      sprint: "hudLayout:sprintNote",
      effects: "hudLayout:effectsNote",
      zoom: "hudLayout:zoomNote",
      drop: "hudLayout:dropNote"
    };

    function Qg() {
      let {
        legacyRow: pp = null
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        t: op
      } = (0, Op.D)(), gp = (0, ip.gb)(), {
        clientEscMenuOptions: Bp
      } = (0, zp.m)(["clientEscMenuOptions"]), lp = (0, Wg.f)(), bp = gp.hudLayouts[lp], [jp, qp] = (0, Zp.useState)(null), {
        rowIconsOpen: rp,
        onRowIconsOpen: dp,
        select: Vp
      } = function(pp, op) {
        const [gp, Tp] = (0, Zp.useState)((() => ip.E.some((op => void 0 !== pp.hudElements[op] || pp.hudLocked.includes(op))))), zp = (0, Zp.useCallback)((pp => {
          op(pp), (0, ip.O)(pp) && Tp(!0)
        }), [op]);
        return {
          rowIconsOpen: gp,
          onRowIconsOpen: Tp,
          select: zp
        }
      }(bp, qp), [vp, Sp] = (0, Zp.useState)([]), [Rp, Fp] = (0, Zp.useState)(null), [Ap, Jp] = ao(), Lp = (0, Zp.useCallback)(((pp, op, gp) => {
        Sp(op), Jp(gp);
        const Zp = Object.keys(pp);
        Fp((pp => (null === pp || void 0 === pp ? void 0 : pp.size) === Zp.length && Zp.every((op => pp.has(op))) ? pp : new Set(Zp)))
      }), [Jp]), {
        gameState: kp
      } = (0, zp.m)(["gameState"]), [Mp] = (0, Zp.useState)((() => "inGame" === kp ? (0, Yp.w)(document, pp) : Yp.c)), np = (0, Zp.useRef)(null), Xp = (0, Zp.useRef)(null), mp = function(pp) {
        const [op, gp] = (0, Zp.useState)((() => .4 * window.innerHeight));
        return (0, Zp.useLayoutEffect)((() => {
          var op;
          const Zp = null === (op = pp.current) || void 0 === op ? void 0 : op.closest(Ag);
          if (!Zp) return;
          const Tp = () => {
            const pp = Zp.clientHeight < Eg ? .4 : .5;
            gp(Math.max(80, Zp.clientHeight * pp - 24))
          };
          Tp();
          const zp = new ResizeObserver(Tp);
          return zp.observe(Zp), () => {
            zp.disconnect()
          }
        }), [pp]), op
      }(Xp), Wp = (0, cg.v)(Bp.joystickMode), Gp = Bp.touchActionButtons, wp = (0, Zp.useMemo)((() => (0, Yp.v)(Mp, Gp)), [Mp, Gp]), Pp = (0, Zp.useMemo)((() => new Set((0, Yp.r)(Mp, Gp).map((pp => Yp.e[pp])))), [Mp, Gp]);
      (0, Zp.useEffect)((() => {
        (0, Tp.reportAnalyticsClick)({
          id: "hud_layout.open"
        })
      }), []);
      const [Hp, xp] = (0, Zp.useState)(!1), [Qp, Ep] = (0, Zp.useState)(!1), hp = (0, Zp.useRef)(null);
      (0, Ug.b)(hp, !Qp);
      const [tp, ep] = (0, Zp.useState)(!1), fp = (0, Zp.useCallback)((() => {
        ep(!1)
      }), []), Kp = (0, Zp.useMemo)((() => new Set(bp.hudLocked)), [bp.hudLocked]), Np = pp => {
        var op, gp;
        const Zp = (0, ip.n)(),
          Tp = pp(Zp);
        (0, ip.bb)(null !== (op = null === (gp = np.current) || void 0 === gp ? void 0 : gp.keepLocks(Zp, Tp)) && void 0 !== op ? op : Tp)
      }, po = (pp, op) => {
        Np((gp => (0, ip.hb)(gp, lp, pp, op)))
      }, oo = (pp, op, gp) => {
        po(pp, {
          dx: op,
          dy: gp
        }), (0, Tp.reportAnalyticsClick)({
          id: "hud_layout.edit",
          value: `move:${pp}`
        })
      }, go = (pp, op) => {
        Np((gp => (0, ip.jb)(gp, lp, pp, op)))
      }, Zo = pp => ("joystick" !== pp || Wp) && !(0, cp.H)(pp, bp.hudElements[pp]), To = pp => ("joystick" !== pp || Wp) && !Kp.has(pp), zo = new Set(Cp.h.map((pp => pp.id)).filter((pp => {
        const op = null !== Mp.legacyRow && (0, ip.O)(pp) && !Mp.legacyRow.rowIcons.includes(pp) || ip.t[pp].hiddenByDefault && !(0, Yp.n)(Mp, pp);
        return null === Rp || Rp.has(pp) || (0, ip.q)(bp.hudElements, pp) && !op
      }))), Oo = {
        present: zo,
        actionButtons: Gp,
        keyNames: wp,
        scaleCaps: Ap,
        sizeBesidePreview: Hp,
        elements: bp.hudElements,
        selected: jp,
        onSelect: Vp,
        rowIconsOpen: rp,
        onRowIconsOpen: dp,
        onScalePreview: (pp, op) => {
          var gp;
          null === (gp = np.current) || void 0 === gp || gp.setScale(pp, op)
        },
        onScale: (pp, op) => {
          po(pp, {
            scale: op
          }), (0, Tp.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `size:${pp}`
          })
        },
        onHidden: (pp, op) => {
          po(pp, {
            hidden: op
          }), (0, Tp.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `${op?"hide":"show"}:${pp}`
          })
        },
        onReset: pp => {
          po(pp, ip.b)
        },
        locked: Kp,
        lockable: Zo,
        onLocked: go,
        note: (pp, gp) => {
          const Zp = gp && vp.length > 0 ? op("hudLayout:overlapsNote", {
            names: (0, Cp.u)(vp, Gp, op, wp)
          }) : null;
          if (gp && yp(pp, Wp)) return (0, Up.jsxs)(Up.Fragment, {
            children: [Zp && (0, Up.jsx)("span", {
              children: Zp
            }), (0, Up.jsx)("span", {
              children: op("hudLayout:floatingJoystickNote")
            }), !Hp && (0, Up.jsx)(sp, {})]
          });
          if (Zp) return Zp;
          const Tp = gp && Kp.has(pp) ? op("hudLayout:lockedNote") : null,
            zp = gp && Pp.has(pp) ? op("hudLayout:contextSlotNote") : null;
          if (Tp || zp) return (0, Up.jsxs)(Up.Fragment, {
            children: [Tp && (0, Up.jsx)("span", {
              children: Tp
            }), zp && (0, Up.jsx)("span", {
              children: zp
            })]
          });
          if (gp && (0, cp.H)(pp, bp.hudElements[pp]) && To(pp)) return op("hudLayout:rowIconNote");
          const Op = xg[pp];
          return gp && Op ? op(Op) : (0, Cp.C)(pp) && (0, ip.q)(bp.hudElements, pp) ? op("hudLayout:inventoryHiddenNote", {
            name: (0, Cp.y)(pp, Gp, op, wp)
          }) : null
        }
      };
      return (0, Up.jsxs)("div", {
        ref: Xp,
        className: "HudLayoutSettings",
        children: [(0, Up.jsxs)("div", {
          ref: hp,
          className: "HudLayoutBody",
          children: [(0, Up.jsx)("div", {
            className: "HudLayoutOrientation",
            children: op("landscape" === lp ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
          }), (0, Up.jsx)(mg, {
            preview: {
              layout: gp,
              orientation: lp,
              selected: jp,
              onSelect: Vp,
              onMove: oo,
              canMove: To,
              actionButtons: Gp,
              joystickFixed: Wp,
              presence: Mp,
              keyNames: wp,
              maxHeight: mp,
              apiRef: np,
              onMeasured: Lp,
              onReady: Ep,
              lockable: Zo
            },
            quick: {
              layout: bp,
              actionButtons: Gp,
              keyNames: wp,
              scaleCaps: Ap,
              overlaps: vp,
              onScale: Oo.onScale,
              onHidden: Oo.onHidden,
              onReset: Oo.onReset,
              locked: Kp,
              lockable: Zo,
              onLocked: go
            },
            onFullScreen: () => {
              ep(!0)
            },
            resting: tp,
            onSidePanel: xp
          }), tp && (0, Up.jsx)(Vg, {
            layout: gp,
            orientation: lp,
            selected: jp,
            onSelect: Vp,
            onMove: oo,
            canMove: To,
            actionButtons: Gp,
            joystickFixed: Wp,
            presence: Mp,
            keyNames: wp,
            onScale: Oo.onScale,
            onHidden: Oo.onHidden,
            onReset: Oo.onReset,
            locked: Kp,
            lockable: Zo,
            onLocked: go,
            apiRef: np,
            onClose: fp
          }), (0, Up.jsx)(Yg, {
            safe: bp.hudSafe,
            onCommit: pp => {
              Np((op => (0, ip.lb)(op, lp, pp)))
            },
            onPreview: pp => {
              var op;
              null === (op = np.current) || void 0 === op || op.setSafe(pp)
            }
          }), (0, Up.jsx)(ap.d, {
            label: op("hudLayout:snapCentre"),
            checked: gp.hudSnapCentre,
            onClick: pp => {
              (0, ip.Z)(pp)
            },
            circleInfoText: op("hudLayout:snapCentreInfo")
          }), (0, Up.jsx)(kg, {
            ...Oo
          }), (0, Up.jsx)(ap.f, {
            label: op("hudLayout:shape"),
            options: ip.G.map((pp => ({
              value: pp,
              label: op(`hudLayout:shape_${pp}`)
            }))),
            value: gp.hudShape,
            onChange: pp => {
              Np((op => ({
                ...op,
                hudShape: pp
              }))), (0, Tp.reportAnalyticsClick)({
                id: "hud_layout.shape",
                value: pp
              })
            }
          }), (0, Up.jsx)(ap.i, {
            name: op("hudLayout:opacity"),
            min: ip.e,
            max: 1,
            step: .05,
            initValue: gp.hudKeyOpacity,
            format: pp => `${Math.round(100*pp)}%`,
            circleInfoText: op("hudLayout:opacityInfo"),
            onChange: pp => {
              var op;
              null === (op = np.current) || void 0 === op || op.setKeyStyle({
                hudKeyOpacity: pp
              })
            },
            onChangeComplete: pp => {
              (0, ip.V)(pp), (0, Tp.reportAnalyticsClick)({
                id: "hud_layout.edit",
                value: "opacity"
              })
            }
          }), (0, Up.jsx)(Fg, {
            colour: gp.hudKeyColour,
            previewApi: np
          })]
        }), (0, Up.jsx)(Ip.T, {
          className: "HudLayoutResetAll",
          analyticsClick: {
            id: "hud_layout.reset_all"
          },
          onClick: () => {
            !async function() {
              const pp = Dp.NotificationProvider.showPromptPopup({
                title: "hudLayout:resetAllTitle",
                subtitle: "hudLayout:resetAllSubtitle",
                confirmText: "hudLayout:resetAllConfirm",
                cancelText: "general:cancel",
                destructive: !0
              });
              !0 === await pp.getResult() && (0, ip.P)()
            }()
          },
          children: op("hudLayout:resetAll")
        })]
      })
    }
    const Eg = 350;

    function hg(pp) {
      let {
        Editor: op = Qg
      } = pp;
      const {
        t: gp
      } = (0, Op.D)(), [Tp, zp] = (0, Zp.useState)(!1), Dp = (0, Zp.useRef)(null);
      return (0, Zp.useEffect)((() => {
        var pp;
        Tp && (null === (pp = Dp.current) || void 0 === pp || pp.scrollIntoView({
          block: "start",
          behavior: "smooth"
        }))
      }), [Tp]), (0, Up.jsxs)("div", {
        className: "HudLayoutSection",
        children: [(0, Up.jsx)(Bp.d, {
          ref: Dp,
          icon: "arrows-up-down-left-right",
          title: gp("hudLayout:title"),
          sub: gp("hudLayout:entrySub"),
          expanded: Tp,
          onClick: () => {
            zp(!Tp)
          }
        }), Tp && (0, Up.jsx)(op, {})]
      })
    }
  },
  11601: (pp, op, gp) => {
    gp.d(op, {
      e: () => Up,
      h: () => ip,
      k: () => Ip,
      o: () => rp,
      q: () => dp,
      r: () => bp
    });
    var Zp = gp(2255),
      Tp = gp(2353);
    const zp = pp => pp >= 56320 && pp <= 57343,
      Op = pp => pp >= 55296 && pp <= 56319,
      Dp = (pp, op) => op >= 2 && zp(pp.charCodeAt(op - 1)) && Op(pp.charCodeAt(op - 2)) ? op - 2 : Math.max(0, op - 1),
      ap = (pp, op) => {
        let gp;
        var Zp, Tp;
        return gp = pp.start !== pp.end ? op < 0 ? pp.start : pp.end : op < 0 ? Dp(pp.value, pp.start) : (Zp = pp.value, (Tp = pp.start) + 1 < Zp.length && Op(Zp.charCodeAt(Tp)) && zp(Zp.charCodeAt(Tp + 1)) ? Tp + 2 : Math.min(Zp.length, Tp + 1)), {
          value: pp.value,
          start: gp,
          end: gp
        }
      },
      Bp = ["text", "search", "url", "email", "tel", "password", "number"],
      Ip = pp => !(!(0, Tp.d)(pp) || pp.isContentEditable || pp.hasAttribute("data-pad-no-osk")) && (pp instanceof HTMLTextAreaElement || pp instanceof HTMLInputElement && Bp.includes(pp.type)),
      lp = pp => null !== pp.selectionStart,
      bp = pp => {
        var op, gp;
        const {
          value: Zp
        } = pp;
        return {
          value: Zp,
          start: null !== (op = pp.selectionStart) && void 0 !== op ? op : Zp.length,
          end: null !== (gp = pp.selectionEnd) && void 0 !== gp ? gp : Zp.length
        }
      },
      jp = (pp, op, gp) => {
        if (pp.readOnly) return;
        const Tp = pp instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(Tp, "value").set.call(pp, op.value), lp(pp) && pp.setSelectionRange(op.start, op.end), (0, Zp.h)(pp, new InputEvent("input", {
          bubbles: !0,
          inputType: gp
        }))
      };
    let qp = !1;
    const Cp = (pp, op) => !!document.execCommand(pp, !1, op) || (qp || (qp = !0, console.warn(`execCommand("${pp}") failed; the on-screen keyboard is setting the value directly`)), !1),
      ip = (pp, op) => {
        Cp("insertText", op) || jp(pp, function(pp, op) {
          let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
          const Zp = pp.value.slice(0, pp.start),
            Tp = pp.value.slice(pp.end);
          let zp = gp < 0 ? op.length : Math.max(0, gp - Zp.length - Tp.length);
          zp > 0 && zp < op.length && Op(op.charCodeAt(zp - 1)) && zp--;
          const Dp = op.slice(0, zp),
            ap = Zp.length + Dp.length;
          return {
            value: Zp + Dp + Tp,
            start: ap,
            end: ap
          }
        }(bp(pp), op, pp.maxLength), "insertText")
      },
      Up = pp => {
        Cp("delete") || jp(pp, (pp => {
          const op = pp.start === pp.end ? Dp(pp.value, pp.start) : pp.start;
          return {
            value: pp.value.slice(0, op) + pp.value.slice(pp.end),
            start: op,
            end: op
          }
        })(bp(pp)), "deleteContentBackward")
      },
      rp = (pp, op) => {
        if (!lp(pp)) return;
        const gp = ap(bp(pp), op);
        pp.setSelectionRange(gp.start, gp.end)
      },
      dp = pp => {
        lp(pp) && 0 === pp.selectionStart && 0 === pp.selectionEnd && pp.setSelectionRange(pp.value.length, pp.value.length)
      }
  },
  11817: (pp, op, gp) => {
    gp.d(op, {
      e: () => ap
    });
    var Zp = gp(18),
      Tp = gp(2970),
      zp = gp(1840),
      Op = gp(1894),
      Dp = gp(6407);
    const ap = async () => {
      if ((0, Op.j)()) {
        if (!0 !== await zp.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            destructive: !0
          }).getResult() || "inGame" !== Zp.b.get("gameState")) return
      }
      const pp = await (0, Dp.e)();
      "stay" !== pp && "inGame" === Zp.b.get("gameState") && ("save" === pp && (0, Dp.i)(), (0, Tp.g)())
    }
  },
  11819: (pp, op, gp) => {
    gp.d(op, {
      b: () => ap,
      c: () => zp,
      g: () => Op,
      i: () => Tp,
      j: () => Dp
    });
    var Zp = gp(2643);
    const Tp = "controllerPadShopOpen",
      zp = pp => Zp.q.includes(pp),
      Op = pp => Object.values(pp).some((pp => !1 !== pp.canBuy && !pp.isRewardedAd)),
      Dp = (pp, op, gp) => {
        var Zp, Tp, Op, Dp;
        const ap = pp.filter((pp => !zp(pp))),
          Bp = null !== op && pp.includes(op) ? op : null;
        return null !== Bp && !zp(Bp) && gp(Bp) ? Bp : null !== (Zp = null !== (Tp = null !== (Op = null !== (Dp = ap.find(gp)) && void 0 !== Dp ? Dp : ap[0]) && void 0 !== Op ? Op : Bp) && void 0 !== Tp ? Tp : pp[0]) && void 0 !== Zp ? Zp : null
      },
      ap = pp => pp.userInput || pp.isRewardedAd || "boolean" === typeof pp.isSelected ? null : JSON.stringify([pp.image, pp.cost, pp.currency, pp.amount, pp.customTitle, pp.buyButtonText, pp.description, pp.canBuy])
  },
  11847: (pp, op, gp) => {
    gp.d(op, {
      b: () => Bp,
      e: () => Ip
    });
    var Zp = gp(64),
      Tp = gp(1946),
      zp = gp(2602),
      Op = gp(1912),
      Dp = gp(1932),
      ap = gp(1620);
    const Bp = () => {
        const pp = (0, Op.q)();
        if ((0, Zp.useEffect)((() => {
            (0, Op.l)()
          }), []), !pp) return null;
        const {
          ControllerCategory: op
        } = pp;
        return (0, ap.jsx)(Dp.c, {
          children: (0, ap.jsx)(op, {})
        })
      },
      Ip = () => {
        var pp;
        const op = (0, Op.q)(),
          [, gp] = (0, Zp.useReducer)((pp => pp + 1), 0);
        return (0, Tp.f)(zp.b, gp), null !== (pp = null === op || void 0 === op ? void 0 : op.hasActivePad()) && void 0 !== pp && pp
      }
  },
  11587: (pp, op, gp) => {
    gp.d(op, {
      B: () => Bp,
      F: () => yp,
      I: () => Sp,
      K: () => Rp,
      O: () => ip,
      P: () => ap,
      T: () => Ip,
      d: () => Up,
      h: () => Ap,
      l: () => vp,
      n: () => Vp,
      o: () => qp,
      s: () => Cp,
      u: () => bp,
      x: () => jp,
      z: () => Fp
    });
    var Zp = gp(20),
      Tp = gp(2255),
      zp = gp(11594),
      Op = gp(11601),
      Dp = gp(3117);
    const ap = pp => (0, Op.k)(pp),
      Bp = pp => {
        const op = pp.getBoundingClientRect();
        return {
          x: op.left + op.width / 2,
          y: op.top + op.height / 2
        }
      },
      Ip = (pp, op, gp) => ({
        bubbles: !0,
        cancelable: !0,
        composed: !0,
        view: window,
        clientX: pp.x,
        clientY: pp.y,
        screenX: pp.x,
        screenY: pp.y,
        button: op,
        buttons: gp,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: !0
      }),
      lp = (pp, op) => {
        (0, Tp.h)(pp, op)
      },
      bp = function(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const Zp = 0 === gp ? 1 : 2;
        lp(pp, new PointerEvent("pointerdown", Ip(op, gp, Zp))), lp(pp, new MouseEvent("mousedown", Ip(op, gp, Zp)))
      },
      jp = function(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        lp(pp, new PointerEvent("pointerup", Ip(op, gp, 0))), lp(pp, new MouseEvent("mouseup", Ip(op, gp, 0)))
      },
      qp = function(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        bp(pp, op, gp), jp(pp, op, gp), lp(pp, 0 === gp ? new MouseEvent("click", Ip(op, 0, 0)) : new MouseEvent("contextmenu", Ip(op, 2, 0)))
      },
      Cp = function(pp, op, gp) {
        let {
          leaveBelow: Zp = null,
          enterBelow: Tp = null
        } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        if (pp !== op) {
          if (null !== pp && void 0 !== pp && pp.isConnected) {
            const Tp = {
              ...Ip(gp, 0, 0),
              relatedTarget: op
            };
            lp(pp, new PointerEvent("pointerout", Tp)), lp(pp, new MouseEvent("mouseout", Tp));
            const zp = pp => !!op && pp.contains(op) || !!Zp && pp.contains(Zp);
            for (let op = pp; op && !zp(op); op = op.parentElement) lp(op, new PointerEvent("pointerleave", {
              ...Tp,
              bubbles: !1
            })), lp(op, new MouseEvent("mouseleave", {
              ...Tp,
              bubbles: !1
            }))
          }
          if (op) {
            const Zp = {
              ...Ip(gp, 0, 0),
              relatedTarget: pp
            };
            lp(op, new PointerEvent("pointerover", Zp)), lp(op, new MouseEvent("mouseover", Zp));
            const zp = [],
              Op = op => !(null === pp || void 0 === pp || !pp.isConnected) && op.contains(pp) || !!Tp && op.contains(Tp);
            for (let pp = op; pp && !Op(pp); pp = pp.parentElement) zp.push(pp);
            for (const pp of zp.reverse()) lp(pp, new PointerEvent("pointerenter", {
              ...Zp,
              bubbles: !1
            })), lp(pp, new MouseEvent("mouseenter", {
              ...Zp,
              bubbles: !1
            }));
            lp(op, new PointerEvent("pointermove", Ip(gp, 0, 0))), lp(op, new MouseEvent("mousemove", Ip(gp, 0, 0)))
          }
        } else op && (lp(op, new PointerEvent("pointermove", Ip(gp, 0, 0))), lp(op, new MouseEvent("mousemove", Ip(gp, 0, 0))))
      },
      ip = pp => {
        Zp.e.Zl(zp.f, pp)
      },
      Up = pp => {
        if (ap(pp)) return void ip(pp);
        const op = pp.hasAttribute("data-pad-focusable") ? pp.querySelector("a[href]") : null,
          gp = null !== op && void 0 !== op ? op : pp;
        qp(gp, Bp(gp))
      },
      rp = ".Dropdown-root.is-open",
      dp = pp => {
        const op = pp.querySelector(".Dropdown-control");
        return Up(op), op
      },
      Vp = pp => {
        var op;
        const gp = null !== (op = pp.closest(rp)) && void 0 !== op ? op : pp.querySelector(rp);
        return gp ? dp(gp) : null
      },
      vp = pp => {
        for (const op of document.querySelectorAll(rp)) op.contains(pp) || dp(op)
      },
      Sp = pp => null !== pp.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
      Rp = pp => {
        const op = pp ? document.elementFromPoint(pp.x, pp.y) : null;
        return !(null === op || void 0 === op || !op.closest("[data-pad-repeat]"))
      },
      Fp = pp => {
        var op;
        return null !== (op = [...pp.querySelectorAll("[data-pad-back]")].find(Dp.q)) && void 0 !== op ? op : null
      },
      Ap = pp => {
        const op = Fp(pp);
        return !!op && (Up(op), !0)
      },
      yp = pp => {
        var op, gp, Zp, Tp;
        return null !== (op = null !== (gp = null !== (Zp = pp.getAttribute("data-pad-key")) && void 0 !== Zp ? Zp : pp.getAttribute("href")) && void 0 !== gp ? gp : null === (Tp = pp.querySelector("a[href]")) || void 0 === Tp ? void 0 : Tp.getAttribute("href")) && void 0 !== op ? op : null
      }
  },
  9330: (pp, op, gp) => {
    gp.d(op, {
      d: () => zp,
      h: () => Op
    });
    var Zp = gp(64);
    const Tp = new WeakMap,
      zp = pp => {
        var op;
        const gp = pp.closest("[data-pad-slider]");
        return gp && null !== (op = Tp.get(gp)) && void 0 !== op ? op : null
      },
      Op = (pp, op) => {
        const gp = (0, Zp.useRef)(op);
        gp.current = op, (0, Zp.useEffect)((() => {
          if (pp.current) return ((pp, op) => (Tp.set(pp, op), () => {
            Tp.get(pp) === op && Tp.delete(pp)
          }))(pp.current, {
            adjust: pp => {
              gp.current.adjust(pp)
            },
            setFraction: pp => {
              gp.current.setFraction(pp)
            },
            endDrag: () => {
              gp.current.endDrag()
            }
          })
        }), [pp])
      }
  },
  11842: () => {}
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);