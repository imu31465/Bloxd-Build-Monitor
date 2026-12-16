export const id = 196;
export const ids = [196];
export const modules = {
  12491: (II, JI, iI) => {
    iI.d(JI, {
      b: () => gI
    });
    var pI = iI(12),
      rI = iI(1566),
      mI = iI(9932),
      EI = iI(1453);

    function gI(II) {
      let {
        note: JI
      } = II;
      const {
        t: iI
      } = (0, rI.D)(), {
        clientEscMenuOptions: gI
      } = (0, pI.o)(["clientEscMenuOptions"]);
      return (0, EI.jsx)(mI.e, {
        label: iI("touchSettings:actionButtons"),
        checked: gI.touchActionButtons,
        onClick: II => {
          pI.d.setClientEscMenuOptions({
            touchActionButtons: II
          })
        },
        circleInfoText: iI("touchSettings:actionButtonsInfo"),
        note: JI
      })
    }
  },
  12477: (II, JI, iI) => {
    iI.d(JI, {
      d: () => AI,
      g: () => NI
    });
    iI(12483);
    var pI = iI(1566),
      rI = iI(66),
      mI = iI(2651),
      EI = iI(2658),
      gI = iI(1427),
      wI = iI.n(gI),
      MI = iI(1639),
      uI = iI(2008),
      xI = iI(12),
      kI = iI(114),
      eI = iI(822),
      PI = iI(9932),
      DI = iI(4376),
      LI = iI(2661),
      XI = iI(2668),
      HI = iI(12487),
      qI = iI(12491),
      hI = iI(12500),
      ZI = iI(12509),
      KI = iI(12520),
      yI = iI(12531),
      cI = iI(1453);

    function nI() {
      return (0, cI.jsxs)(cI.Fragment, {
        children: [(0, cI.jsx)(yI.e, {}), (0, cI.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, cI.jsx)(ZI.e, {}), (0, cI.jsx)(hI.e, {}), (0, cI.jsx)(qI.b, {}), (0, cI.jsx)(KI.d, {})]
        })]
      })
    }
    var CI = iI(12620),
      FI = iI(6863);

    function NI() {
      const {
        t: II
      } = (0, pI.D)(), {
        isTouchScreen: JI,
        clientEscMenuOptions: iI,
        gameState: EI
      } = (0, xI.o)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), gI = (0, DI.m)("ezBridging"), wI = (0, DI.m)("ezTowering"), MI = "inGame" !== EI || !0 === gI, LI = "inGame" !== EI || !0 === wI, [, XI] = (0, rI.useReducer)((II => II + 1), 0), qI = (0, HI.d)(), [hI, ZI] = (0, rI.useState)(FI.e);
      return (0, cI.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [qI && (0, cI.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, cI.jsx)("div", {
            children: II("controller:settingsControlsNote")
          }), (0, cI.jsx)(uI.V, {
            onClick: () => {
              xI.d.set({
                openSettingsCategory: "controller"
              })
            },
            children: II("controller:settingsOpenController")
          })]
        }), (0, kI.isTouchscreen)() && !(0, kI.isMobile)() && (0, cI.jsx)(PI.e, {
          label: II("settingsMenu:useTouchControls"),
          checked: hI,
          onClick: II => {
            (0, FI.c)(II), ZI(II)
          }
        }), JI && (0, cI.jsx)(nI, {}), "mouseOnly" !== (0, eI.b)() && (0, cI.jsx)(PI.j, {
          name: II("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: iI.touchscreenSensitivity,
          onChange: II => {
            xI.d.setClientEscMenuOptions({
              touchscreenSensitivity: II
            })
          }
        }), !(0, kI.isMobile)() && (0, cI.jsx)(PI.j, {
          name: II("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: iI.mouseSensitivity,
          onChange: II => {
            xI.d.setClientEscMenuOptions({
              mouseSensitivity: II
            })
          }
        }), (0, cI.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [MI && (0, cI.jsx)(PI.e, {
            label: II("settingsMenu:ezBridging"),
            checked: iI.ezBridging,
            onClick: II => {
              xI.d.setClientEscMenuOptions({
                ezBridging: II
              })
            },
            circleInfoText: II("settingsMenu:ezBridgingInfo")
          }), LI && (0, cI.jsx)(PI.e, {
            label: II("settingsMenu:ezTowering"),
            checked: iI.ezTowering,
            onClick: II => {
              xI.d.setClientEscMenuOptions({
                ezTowering: II
              })
            },
            circleInfoText: II("settingsMenu:ezToweringInfo")
          }), (0, cI.jsx)(PI.e, {
            label: II("settingsMenu:disableBunnyHopping"),
            checked: iI.disableBunnyHopping,
            onClick: II => {
              xI.d.setClientEscMenuOptions({
                disableBunnyHopping: II
              })
            }
          }), (0, cI.jsx)(PI.e, {
            label: II("settingsMenu:crouchToggle"),
            checked: iI.crouchIsToggle,
            onClick: II => {
              xI.d.setClientEscMenuOptions({
                crouchIsToggle: II
              })
            },
            circleInfoText: II("settingsMenu:crouchToggleInfo")
          }), (0, cI.jsx)(PI.e, {
            label: II("settingsMenu:hideUiToggle"),
            checked: iI.hideUiIsToggle,
            onClick: II => {
              xI.d.setClientEscMenuOptions({
                hideUiIsToggle: II
              })
            },
            circleInfoText: II("settingsMenu:hideUiToggleInfo")
          })]
        }), (JI || qI) && (0, cI.jsx)(CI.d, {}), !(0, kI.isMobile)() && (0, cI.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, cI.jsx)("div", {
            className: "SliderText",
            children: II("settingsMenu:keyBindings")
          }), mI.g.map((JI => (0, cI.jsx)(AI, {
            title: II(JI.name.translationKey, JI.name.params),
            defaultOpen: mI.i.has(JI.id),
            children: JI.actions.map((II => (0, cI.jsx)(VI, {
              noaAction: II,
              forceUpdate: XI,
              clashesWith: JI.clashesWith,
              showPadGlyph: qI
            }, II)))
          }, JI.name.translationKey))), (0, cI.jsx)(uI.Q, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, mI.I)(), XI()
            },
            children: II("controls:resetBindings")
          })]
        })]
      })
    }

    function AI(II) {
      let {
        title: JI,
        defaultOpen: iI,
        children: pI
      } = II;
      const [mI, EI] = (0, rI.useState)(iI);
      return (0, cI.jsxs)("div", {
        className: wI()("ControlsSection", {
          Collapsed: !mI
        }),
        children: [(0, cI.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            EI(!mI)
          },
          children: [(0, cI.jsx)("div", {
            className: "ControlsSectionTitle",
            children: JI
          }), (0, cI.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), mI && (0, cI.jsx)("div", {
          className: "ControlsSectionRows",
          children: pI
        })]
      })
    }

    function VI(II) {
      let {
        noaAction: JI,
        forceUpdate: iI,
        clashesWith: gI,
        showPadGlyph: xI
      } = II;
      const {
        t: kI
      } = (0, pI.D)(), eI = (0, XI.d)(JI), [PI, DI] = (0, rI.useState)(!1), [HI, qI] = (0, rI.useState)("controls:clickToEnterNewBinding"), [hI, ZI] = (0, rI.useState)(null), [KI, yI] = (0, rI.useState)(null), nI = (0, rI.useRef)(null);
      (0, rI.useEffect)((() => {
        PI && nI.current && nI.current.focus()
      }), [PI]);
      const CI = mI.B[JI].filter((II => EI.g[II]));
      let FI = null;
      const NI = [],
        AI = gI.flatMap((II => {
          var JI, iI;
          return null !== (JI = null === (iI = mI.g.find((JI => JI.id === II))) || void 0 === iI ? void 0 : iI.actions) && void 0 !== JI ? JI : []
        }));
      for (const pI of AI) {
        if (pI === JI) continue;
        const II = mI.B[pI];
        for (const JI of II) CI.includes(JI) && NI.push(kI(mI.C[pI].translationKey, mI.C[pI].params))
      }
      NI.length > 0 && (FI = kI("controls:sharedBindingsWarning") + " ", FI += NI.join(", "));
      const VI = () => {
          DI(!1), ZI(null), qI("controls:clickToEnterNewBinding"), yI(null)
        },
        bI = () => "BindingInput_" + JI;
      return (0, cI.jsxs)(MI.d, {
        level: 3,
        surface: "panel",
        className: wI()("ControlRow", {
          WarningBorder: null !== FI
        }),
        children: [(0, cI.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, cI.jsxs)("div", {
            className: "ControlName",
            children: [kI(mI.C[JI].translationKey, mI.C[JI].params), xI && eI && (0, cI.jsx)(LI.b, {
              glyph: eI,
              className: "ControlPadGlyph"
            })]
          }), (0, cI.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, cI.jsxs)("div", {
              className: "ControlBindingsList",
              children: [CI.map((II => (0, cI.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, cI.jsx)("div", {
                  children: (0, mI.m)(II)
                }), (0, cI.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const pI = (0, mI.D)(JI, II);
                    pI.isError() ? yI(pI.asError().message) : yI(null), iI()
                  },
                  children: "\xd7"
                })]
              }, II))), !PI && (0, cI.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                onClick: () => {
                  DI(!0), yI(null)
                },
                children: (0, cI.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), PI && (0, cI.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, cI.jsxs)("div", {
                className: "InputContainer",
                children: [(0, cI.jsx)("div", {
                  className: "InputOverlay",
                  children: hI ? (0, mI.m)(hI) : (0, cI.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: kI(HI)
                  })
                }), (0, cI.jsx)("input", {
                  ref: nI,
                  id: bI(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: II => {
                    if ("Escape" === II.code) return VI(), II.preventDefault(), void II.stopPropagation();
                    const JI = II.code;
                    EI.b.includes(JI) ? (yI(null), ZI(JI)) : (yI("controls:keyIsReserved"), ZI(null)), II.preventDefault(), II.stopPropagation()
                  },
                  onMouseDown: II => {
                    const JI = "Mouse" + (II.button + 1);
                    document.activeElement && document.activeElement.id === bI() ? EI.b.includes(JI) ? (yI(null), ZI(JI)) : (yI("controls:keyIsReserved"), ZI(null)) : qI("controls:enterNewBinding"), II.stopPropagation()
                  },
                  onBlur: () => {
                    qI("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, cI.jsx)(uI.g, {
                onPointerDown: II => {
                  II.preventDefault()
                },
                onClick: () => {
                  (0, mI.e)(JI, hI), iI(), VI()
                },
                className: "ControlBindingAddButton",
                disabled: null === hI,
                children: kI("general:add")
              }), (0, cI.jsx)("div", {
                className: "ControlBindingAddCancel",
                onClick: () => {
                  VI()
                },
                children: "\xd7"
              })]
            }), KI && (0, cI.jsx)("div", {
              className: "ControlBindingError",
              children: kI(KI)
            })]
          })]
        }), FI && (0, cI.jsx)("div", {
          className: "ControlRowWarning",
          children: FI
        })]
      })
    }
  },
  12538: (II, JI, iI) => {
    iI.d(JI, {
      e: () => EI
    });
    var pI = iI(66),
      rI = iI(1908),
      mI = iI(1453);
    const EI = (0, pI.forwardRef)((function(II, JI) {
      let {
        icon: iI,
        title: pI,
        sub: EI,
        expanded: gI,
        onClick: wI
      } = II;
      return (0, mI.jsxs)("button", {
        ref: JI,
        type: "button",
        className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
        "aria-expanded": gI,
        onClick: wI,
        children: [(0, mI.jsx)(rI.d, {
          name: iI,
          className: "FeaturedSettingsEntryIcon"
        }), (0, mI.jsxs)("span", {
          className: "FeaturedSettingsEntryText",
          children: [(0, mI.jsx)("span", {
            className: "FeaturedSettingsEntryTitle",
            children: pI
          }), (0, mI.jsx)("span", {
            className: "FeaturedSettingsEntrySub",
            children: EI
          })]
        }), (0, mI.jsx)("span", {
          className: "FeaturedSettingsEntryChevron",
          children: "\u25be"
        })]
      })
    }))
  },
  12500: (II, JI, iI) => {
    iI.d(JI, {
      e: () => MI
    });
    var pI = iI(453),
      rI = iI(12),
      mI = iI(1566),
      EI = iI(9932),
      gI = iI(1453);
    const wI = {
      floating: "settingsMenu:joystickFloating",
      fixed_shown: "settingsMenu:joystickFixed",
      fixed_hidden: "settingsMenu:joystickHidden"
    };

    function MI() {
      const {
        t: II
      } = (0, mI.D)(), {
        joystickMode: JI,
        touchSpeedCurve: iI,
        autorun: MI,
        jumpLock: uI,
        touchEdgeGuard: xI
      } = (0, rI.o)(["clientEscMenuOptions"]).clientEscMenuOptions;
      return (0, gI.jsxs)(gI.Fragment, {
        children: [(0, gI.jsx)(EI.i, {
          label: II("settingsMenu:joystick"),
          options: pI.Vb.map((JI => ({
            value: JI,
            label: II(wI[JI])
          }))),
          value: JI,
          onChange: II => {
            rI.d.setClientEscMenuOptions({
              joystickMode: II
            })
          },
          circleInfoText: II("settingsMenu:joystickInfo")
        }), (0, gI.jsx)(EI.e, {
          label: II("settingsMenu:preciseWalking"),
          checked: iI,
          onClick: II => {
            rI.d.setClientEscMenuOptions({
              touchSpeedCurve: II
            })
          },
          circleInfoText: II("settingsMenu:preciseWalkingInfo")
        }), (0, gI.jsx)(EI.e, {
          label: II("settingsMenu:autoRun"),
          checked: MI,
          onClick: II => {
            rI.d.setClientEscMenuOptions({
              autorun: II
            })
          },
          circleInfoText: II("settingsMenu:autoRunInfo")
        }), (0, gI.jsx)(EI.e, {
          label: II("settingsMenu:jumpLock"),
          checked: uI,
          onClick: II => {
            rI.d.setClientEscMenuOptions({
              jumpLock: II
            })
          },
          circleInfoText: II("settingsMenu:jumpLockInfo")
        }), (0, gI.jsx)(EI.e, {
          label: II("touchSettings:stopAtEdges"),
          checked: xI,
          onClick: II => {
            rI.d.setClientEscMenuOptions({
              touchEdgeGuard: II
            })
          },
          circleInfoText: II("touchSettings:stopAtEdgesInfo")
        })]
      })
    }
  },
  12620: (II, JI, iI) => {
    iI.d(JI, {
      d: () => PI
    });
    var pI = iI(468),
      rI = iI(66),
      mI = iI(12353),
      EI = iI(12351),
      gI = iI(1566),
      wI = iI(1908),
      MI = iI(1639),
      uI = iI(2008),
      xI = iI(2346),
      kI = iI(12477),
      eI = iI(1453);

    function PI() {
      const {
        t: II
      } = (0, gI.D)(), JI = (0, mI.s)(), iI = EI.h.filter((II => void 0 !== JI[II])).length;
      return (0, eI.jsx)("div", {
        className: "ControlsContainer QuickChatPhrasesSection",
        children: (0, eI.jsxs)(kI.d, {
          title: II("quickChat:settingsTitle"),
          defaultOpen: !1,
          children: [EI.h.map(((II, iI) => (0, eI.jsx)(DI, {
            phraseKey: II,
            number: iI + 1,
            custom: JI[II]
          }, II))), iI > 1 && (0, eI.jsx)(uI.Q, {
            className: "QuickChatPhrasesResetAll",
            onClick: mI.h,
            children: II("quickChat:resetAll")
          })]
        })
      })
    }

    function DI(II) {
      let {
        phraseKey: JI,
        number: iI,
        custom: EI
      } = II;
      const {
        t: kI
      } = (0, gI.D)(), PI = kI(JI), DI = null !== EI && void 0 !== EI ? EI : PI, LI = (0, rI.useRef)(null);
      return (0, rI.useEffect)((() => {
        const II = LI.current;
        return () => {
          var iI;
          II && (null !== (iI = (0, mI.d)()[JI]) && void 0 !== iI ? iI : PI) === DI && (0, mI.o)(JI, II.value, PI)
        }
      }), [JI, PI, DI]), (0, eI.jsxs)(MI.d, {
        level: 3,
        surface: "panel",
        className: "ControlRow QuickChatPhraseRow",
        "data-replay-mask-input": !0,
        children: [(0, eI.jsx)(xI.e, {
          domRef: LI,
          className: "QuickChatPhraseInput",
          defaultValue: DI,
          maxLength: pI._c,
          ariaLabel: kI("quickChat:phraseNumber", {
            number: iI
          }),
          onEnter: () => {
            var II;
            null === (II = LI.current) || void 0 === II || II.blur()
          },
          onBlur: () => {
            var II;
            const iI = LI.current;
            iI && ((0, mI.o)(JI, iI.value, PI), iI.value = null !== (II = (0, mI.d)()[JI]) && void 0 !== II ? II : PI)
          }
        }, DI), (0, eI.jsx)(uI.V, {
          className: "QuickChatPhraseReset",
          disabled: void 0 === EI,
          ariaLabel: kI("quickChat:resetPhrase", {
            number: iI
          }),
          onClick: () => {
            (0, mI.k)(JI)
          },
          children: (0, eI.jsx)(wI.d, {
            name: "rotate-left"
          })
        })]
      })
    }
  },
  12615: (II, JI, iI) => {
    iI.d(JI, {
      e: () => EI
    });
    var pI = iI(1427),
      rI = iI.n(pI),
      mI = iI(1453);

    function EI(II) {
      let {
        label: JI,
        value: iI,
        swatches: pI,
        customLabel: EI,
        onChange: gI
      } = II;
      const wI = !pI.some((II => II.colour === iI));
      return (0, mI.jsxs)("div", {
        className: "SettingBox SettingsColourRow",
        children: [(0, mI.jsx)("div", {
          className: "SliderText",
          children: JI
        }), (0, mI.jsxs)("div", {
          className: "SettingsSwatches",
          role: "radiogroup",
          "aria-label": JI,
          children: [pI.map((II => (0, mI.jsx)("button", {
            type: "button",
            role: "radio",
            "aria-checked": II.colour === iI,
            "aria-label": II.label,
            "data-pad-focusable": !0,
            className: rI()("SettingsSwatch", {
              Selected: II.colour === iI
            }),
            style: {
              background: II.colour
            },
            onClick: () => {
              gI(II.colour)
            }
          }, II.colour))), (0, mI.jsx)("label", {
            className: rI()("SettingsSwatch SettingsSwatchCustom", {
              Selected: wI
            }),
            style: wI ? {
              background: iI
            } : void 0,
            title: EI,
            "data-pad-focusable": !0,
            children: (0, mI.jsx)("input", {
              type: "color",
              "aria-label": EI,
              value: iI,
              onChange: II => {
                gI(II.target.value)
              }
            })
          })]
        })]
      })
    }
  },
  9932: (II, JI, iI) => {
    iI.d(JI, {
      e: () => DI,
      i: () => ZI,
      j: () => LI,
      l: () => hI
    });
    var pI = iI(66),
      rI = iI(9934),
      mI = iI(6857),
      EI = iI(1868),
      gI = iI(5158),
      wI = iI(1427),
      MI = iI.n(wI),
      uI = iI(1857),
      xI = iI(2421),
      kI = iI(9924),
      eI = iI(9951),
      PI = iI(1453);

    function DI(II) {
      let {
        label: JI,
        onClick: iI,
        checked: pI,
        circleInfoText: rI,
        className: gI,
        disabled: wI,
        note: uI
      } = II;
      return (0, PI.jsxs)("div", {
        "aria-disabled": wI || void 0,
        "data-pad-focusable": !0,
        className: MI()("SettingBox CheckboxContainer", {
          [gI]: gI,
          SettingBoxDisabled: wI
        }),
        onClick: () => {
          wI || iI(!pI)
        },
        children: [(0, PI.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, PI.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, PI.jsx)(mI.b, {
              className: "SettingsCheckbox",
              checked: pI,
              disabled: wI,
              onChange: () => {}
            })
          }), (0, PI.jsxs)("div", {
            className: "CheckboxText",
            children: [JI, rI && (0, PI.jsx)("span", {
              onClick: II => II.stopPropagation(),
              children: (0, PI.jsx)(EI.c, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: rI
              })
            })]
          })]
        }), uI && (0, PI.jsx)("div", {
          className: "SettingNote",
          children: uI
        })]
      })
    }

    function LI(II) {
      let {
        name: JI,
        onChange: iI,
        min: rI,
        max: mI,
        step: gI,
        initValue: wI,
        circleInfoText: uI,
        format: xI,
        formatLabel: kI = xI,
        className: eI,
        padStep: DI,
        disabled: LI = !1,
        selectableMax: XI,
        cappedNote: HI,
        cappedNoteOnPush: hI = !1,
        note: ZI,
        onChangeComplete: KI,
        labelAction: yI
      } = II;
      const [cI, nI] = (0, pI.useState)(wI), CI = (0, pI.useRef)(wI), [FI, NI] = (0, pI.useState)(!1);
      (0, pI.useEffect)((() => {
        wI !== CI.current && NI(!1), CI.current = wI, nI(wI)
      }), [wI]), (0, pI.useEffect)((() => {
        NI(!1)
      }), [XI]);
      const AI = void 0 !== XI && XI < mI,
        VI = AI ? {
          "--slider-selectable": (XI - rI) / (mI - rI)
        } : void 0,
        bI = AI && HI && (!hI || FI) ? HI : ZI,
        WI = (0, PI.jsxs)("div", {
          className: "SliderText",
          children: [`${JI}: ${kI?kI(cI):cI}`, uI && (0, PI.jsx)(EI.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: uI
          })]
        });
      return (0, PI.jsxs)("div", {
        className: MI()("SettingBox SettingsSliderDiv", {
          [eI]: eI,
          SettingBoxDisabled: LI,
          SliderCapped: AI
        }),
        style: VI,
        children: [void 0 === yI && WI, void 0 !== yI && (0, PI.jsxs)("div", {
          className: "SliderHeader",
          children: [WI, yI]
        }), (0, PI.jsx)("div", {
          className: "SliderDiv",
          children: (0, PI.jsx)(qI, {
            value: cI,
            min: rI,
            max: mI,
            step: gI,
            onChange: II => {
              if (AI && II > XI && NI(!0), AI && II >= XI && cI === XI) return;
              const JI = AI ? Math.min(II, XI) : II;
              AI && JI < XI && NI(!1), CI.current = JI, nI(JI), iI(JI)
            },
            onChangeComplete: KI && (() => {
              KI(CI.current)
            }),
            format: xI,
            padStep: DI,
            disabled: LI
          })
        }), bI && (0, PI.jsx)("div", {
          className: "SettingNote",
          children: bI
        })]
      })
    }
    const XI = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function HI(II) {
      var JI;
      return (null !== (JI = String(II).split(".")[1]) && void 0 !== JI ? JI : "").length
    }

    function qI(II) {
      let {
        value: JI,
        min: iI,
        max: mI,
        step: EI,
        onChange: gI,
        orientation: wI,
        reverse: MI,
        setIsChanging: uI,
        tooltip: xI,
        labels: DI,
        handleLabel: LI,
        format: qI,
        onChangeStart: hI,
        onChangeComplete: ZI,
        padStep: KI,
        disabled: yI = !1
      } = II;
      const cI = (0, pI.useRef)(null),
        nI = (0, pI.useRef)(null);
      (0, pI.useLayoutEffect)((() => {
        var II, JI, iI;
        const pI = null !== (II = null === (JI = cI.current) || void 0 === JI ? void 0 : JI.querySelector(".rangeslider")) && void 0 !== II ? II : null;
        null === pI || void 0 === pI || pI.setAttribute("data-pad-slider", ""), null === pI || void 0 === pI || pI.setAttribute("data-pad-focusable", ""), null === pI || void 0 === pI || null === (iI = pI.querySelector(".rangeslider__handle")) || void 0 === iI || iI.setAttribute("data-pad-slider-handle", ""), nI.current = pI
      }), []), (0, pI.useLayoutEffect)((() => {
        var II, JI;
        yI ? null === (II = nI.current) || void 0 === II || II.setAttribute("aria-disabled", "true") : null === (JI = nI.current) || void 0 === JI || JI.removeAttribute("aria-disabled")
      }), [yI]);
      const CI = Math.max(HI(EI), HI(iI)),
        FI = II => {
          if (II >= mI) return mI;
          if (II <= iI) return iI;
          const JI = Number((Math.round((II - iI) / EI) * EI + iI).toFixed(CI));
          return Math.min(mI, Math.max(iI, JI))
        },
        NI = (0, pI.useRef)(ZI);
      NI.current = ZI, (0, pI.useEffect)((() => {
        const II = cI.current;
        if (!II) return;
        const JI = II => {
          var JI;
          XI.has(II.key) && (null === (JI = NI.current) || void 0 === JI || JI.call(NI))
        };
        return II.addEventListener("keyup", JI), () => {
          II.removeEventListener("keyup", JI)
        }
      }), []);
      const AI = (0, pI.useRef)(null),
        VI = (0, pI.useRef)((() => {}));
      VI.current = () => {
        null === uI || void 0 === uI || uI(!1), null === ZI || void 0 === ZI || ZI()
      }, (0, pI.useLayoutEffect)((() => {
        const II = AI.current,
          JI = cI.current;
        let iI = !1;
        const pI = () => {
            II.state.active && II.handleEnd()
          },
          rI = II => {
            iI = Array.from(II.touches).some((II => II.target instanceof Node && JI.contains(II.target))), "touchcancel" !== II.type || iI || pI()
          },
          mI = () => {
            iI || document.hasFocus() || pI()
          },
          EI = II => {
            iI || II.buttons !== 1 << [0, 2, 1][II.button] || pI()
          };
        return JI.addEventListener("touchstart", rI, !0), JI.addEventListener("touchend", rI, !0), JI.addEventListener("touchcancel", rI, !0), window.addEventListener("blur", mI), document.addEventListener("mousedown", EI, !0), () => {
          JI.removeEventListener("touchstart", rI, !0), JI.removeEventListener("touchend", rI, !0), JI.removeEventListener("touchcancel", rI, !0), window.removeEventListener("blur", mI), document.removeEventListener("mousedown", EI, !0), document.removeEventListener("mousemove", II.handleDrag), document.removeEventListener("mouseup", II.handleEnd), II.state.active && VI.current()
        }
      }), []);
      const bI = (0, pI.useRef)(!1);
      return (0, kI.d)(nI, {
        adjust: II => {
          if (yI) return;
          const pI = null !== KI && void 0 !== KI ? KI : Math.max(EI, Math.round((mI - iI) / 20 / EI) * EI),
            rI = FI(JI + II * pI * (MI ? -1 : 1));
          rI !== JI && (null === hI || void 0 === hI || hI(), gI(rI), null === ZI || void 0 === ZI || ZI())
        },
        setFraction: II => {
          if (yI) return;
          const pI = FI(iI + (MI ? 1 - II : II) * (mI - iI));
          pI !== JI && (bI.current || (bI.current = !0, null === hI || void 0 === hI || hI()), gI(pI))
        },
        endDrag: () => {
          bI.current && (bI.current = !1, null === ZI || void 0 === ZI || ZI())
        }
      }), (0, PI.jsx)("div", {
        ref: cI,
        style: {
          display: "contents"
        },
        ...eI.c,
        children: (0, PI.jsx)(rI.e, {
          ref: AI,
          value: JI,
          min: iI,
          max: mI,
          step: EI,
          onChange: (II, JI) => {
            if ("keydown" !== JI.type) {
              if ("mousemove" === JI.type && 0 === JI.buttons) return void AI.current.handleEnd();
              if (AI.current.state.limit <= 0) return
            }
            gI(FI(II))
          },
          orientation: wI,
          reverse: MI,
          tooltip: xI,
          labels: DI,
          handleLabel: LI,
          format: qI,
          onChangeStart: () => {
            null === hI || void 0 === hI || hI(), null === uI || void 0 === uI || uI(!0)
          },
          onChangeComplete: () => {
            VI.current()
          }
        })
      })
    }
    async function hI() {
      const II = uI.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await II.getResult() && (0, xI.reloadBloxd)()
    }

    function ZI(II) {
      let {
        label: JI,
        options: iI,
        value: pI,
        onChange: rI,
        circleInfoText: mI
      } = II;
      return (0, PI.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, PI.jsxs)("div", {
          className: "SliderText",
          children: [JI, mI && (0, PI.jsx)(EI.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: mI
          })]
        }), (0, PI.jsx)(gI.c, {
          ariaLabel: JI,
          options: iI,
          value: pI,
          onChange: rI
        })]
      })
    }
  },
  12509: (II, JI, iI) => {
    iI.d(JI, {
      e: () => kI
    });
    var pI = iI(2048),
      rI = iI(12),
      mI = iI(1566),
      EI = iI(12516),
      gI = iI(4437),
      wI = iI(4515),
      MI = iI(4376),
      uI = iI(9932),
      xI = iI(1453);

    function kI() {
      const {
        t: II
      } = (0, mI.D)(), {
        gameState: JI
      } = (0, rI.o)(["gameState"]), iI = (0, EI.m)((0, MI.m)("runningSpeed"), (0, MI.m)("walkingSpeed")), kI = !(0, gI.v)((0, wI.e)().hudElements, "sprint");
      return "inGame" !== JI || iI ? (0, xI.jsx)(uI.e, {
        label: II("touchSettings:sprintKey"),
        checked: kI,
        onClick: II => {
          (0, gI.T)("sprint", !II), (0, pI.reportAnalyticsClick)({
            id: "touch_settings.sprint_key",
            value: II ? "show" : "hide"
          })
        },
        circleInfoText: II("touchSettings:sprintKeyInfo")
      }) : null
    }
  },
  12520: (II, JI, iI) => {
    iI.d(JI, {
      d: () => wI
    });
    var pI = iI(12),
      rI = iI(12527),
      mI = iI(1566),
      EI = iI(9932),
      gI = iI(1453);

    function wI() {
      const {
        t: II
      } = (0, mI.D)(), {
        clientEscMenuOptions: JI
      } = (0, pI.o)(["clientEscMenuOptions"]);
      return (0, rI.b)() ? (0, gI.jsx)(EI.e, {
        label: II("settingsMenu:vibration"),
        checked: JI.vibration,
        onClick: II => {
          pI.d.setClientEscMenuOptions({
            vibration: II
          })
        },
        circleInfoText: II("settingsMenu:vibrationInfo")
      }) : null
    }
  },
  12531: (II, JI, iI) => {
    iI.d(JI, {
      g: () => Ri,
      e: () => Ui
    });
    var pI = iI(66),
      rI = iI(2048),
      mI = iI(12),
      EI = iI(1566),
      gI = iI(1857),
      wI = iI(9932),
      MI = iI(12538),
      uI = iI(2008),
      xI = iI(1427),
      kI = iI.n(xI),
      eI = iI(1946),
      PI = iI(1908),
      DI = iI(12547),
      LI = iI(4437),
      XI = iI(1453);

    function HI(II) {
      let {
        className: JI,
        keepPlace: iI
      } = II;
      return iI ? (0, XI.jsx)("div", {
        className: kI()(JI, "Placeholder")
      }) : null
    }

    function qI(II) {
      let {
        id: JI,
        elements: iI,
        actionButtons: pI,
        keyNames: rI,
        className: mI,
        keepPlace: gI,
        onHidden: wI
      } = II;
      const {
        t: MI
      } = (0, EI.D)();
      if (!DI.j[JI].hide) return (0, XI.jsx)(HI, {
        className: mI,
        keepPlace: gI
      });
      const xI = (0, LI.v)(iI, JI);
      return (0, XI.jsx)(uI.V, {
        className: mI,
        ariaLabel: MI(xI ? "hudLayout:showElement" : "hudLayout:hideElement", {
          name: (0, DI.B)(JI, pI, MI, rI)
        }),
        pressed: !xI,
        onClick: () => {
          wI(JI, !xI)
        },
        children: (0, XI.jsx)(PI.d, {
          name: xI ? "eye-slash" : "eye"
        })
      })
    }

    function hI(II) {
      let {
        id: JI,
        elements: iI,
        actionButtons: pI,
        keyNames: rI,
        className: mI,
        keepPlace: gI,
        onlyWhenMoved: wI,
        locked: MI,
        onReset: xI
      } = II;
      const {
        t: kI
      } = (0, EI.D)(), eI = (0, LI.L)(iI[JI]);
      return wI && eI ? (0, XI.jsx)(HI, {
        className: mI,
        keepPlace: gI
      }) : (0, XI.jsx)(uI.V, {
        className: mI,
        disabled: eI || MI,
        ariaLabel: kI("hudLayout:resetElement", {
          name: (0, DI.B)(JI, pI, kI, rI)
        }),
        analyticsClick: {
          id: "hud_layout.reset_element",
          value: JI
        },
        onClick: II => {
          wI && cI(II.currentTarget), xI(JI)
        },
        children: (0, XI.jsx)(PI.d, {
          name: "rotate-left"
        })
      })
    }

    function ZI(II) {
      let {
        id: JI,
        actionButtons: iI,
        keyNames: pI,
        className: rI,
        keepPlace: mI,
        locked: gI,
        lockable: wI,
        onLocked: MI
      } = II;
      const {
        t: xI
      } = (0, EI.D)();
      return wI || gI ? (0, XI.jsx)(uI.V, {
        className: rI,
        ariaLabel: xI(gI ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
          name: (0, DI.B)(JI, iI, xI, pI)
        }),
        pressed: gI,
        active: gI,
        analyticsClick: {
          id: "hud_layout.edit",
          value: `${gI?"unlock":"lock"}:${JI}`
        },
        onClick: () => {
          MI(JI, !gI)
        },
        children: (0, XI.jsx)(PI.d, {
          name: gI ? "lock" : "lock-open"
        })
      }) : (0, XI.jsx)(HI, {
        className: rI,
        keepPlace: mI
      })
    }

    function KI(II) {
      let {
        className: JI,
        open: iI,
        name: pI,
        onToggle: rI
      } = II;
      const {
        t: mI
      } = (0, EI.D)();
      return (0, XI.jsx)(uI.V, {
        className: JI,
        ariaLabel: mI(iI ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
          name: pI
        }),
        pressed: iI,
        analyticsClick: {
          id: "hud_layout.children",
          value: iI ? "close" : "open"
        },
        onClick: () => {
          rI(!iI)
        },
        children: (0, XI.jsx)(PI.d, {
          name: iI ? "angle-up" : "angle-down"
        })
      })
    }

    function yI(II, JI) {
      var iI;
      II.contains(document.activeElement) && JI.focus({
        preventScroll: !0
      }), null === (iI = (0, eI.g)()) || void 0 === iI || iI.handOverPadFocus(II, JI)
    }

    function cI(II) {
      const JI = II.closest("[data-hud-row]"),
        iI = null === JI || void 0 === JI ? void 0 : JI.querySelector(".HudElementRowName");
      return !(!JI || !iI) && (yI(JI, iI), !0)
    }
    const nI = "button:not(:disabled), [role=button]:not([aria-disabled='true'])";

    function CI(II, JI) {
      return "joystick" === II && !JI
    }

    function FI() {
      const {
        t: II
      } = (0, EI.D)();
      return (0, XI.jsx)(uI.V, {
        className: "HudFixJoystickButton",
        analyticsClick: {
          id: "hud_layout.fix_joystick"
        },
        onClick: II => {
          const JI = II.currentTarget;
          if (!cI(JI)) {
            const II = function(II) {
              var JI, iI;
              const pI = [II.previousElementSibling, II.nextElementSibling].find((II => II instanceof HTMLElement && II.matches(nI)));
              return null !== (JI = null !== pI && void 0 !== pI ? pI : null === (iI = II.closest(".HudLayoutSidePanel, .HudFullScreenToolbar")) || void 0 === iI ? void 0 : iI.querySelector(`:is(${nI}):not(.HudFixJoystickButton)`)) && void 0 !== JI ? JI : null
            }(JI);
            II && yI(JI, II)
          }
          mI.d.setClientEscMenuOptions({
            joystickMode: "fixed_shown"
          })
        },
        children: II("hudLayout:fixJoystick")
      })
    }
    var NI = iI(88),
      AI = iI(1653),
      VI = iI(1639),
      bI = iI(5109),
      WI = iI(4376),
      GI = iI(5779),
      jI = iI(12556),
      oI = iI(12558),
      fI = iI(4511),
      sI = iI(4523),
      tI = iI(6171),
      SI = iI(114),
      TI = iI(468),
      dI = iI(12563);
    const aI = II => ({
      [DI.f]: II
    });

    function OI(II) {
      let {
        id: JI,
        slot: iI,
        icon: rI,
        label: mI,
        hidden: EI,
        className: gI,
        face: wI
      } = II;
      const MI = (0, pI.useRef)(null);
      return (0, pI.useLayoutEffect)((() => {
        wI && MI.current && (0, dI.k)(MI.current, wI)
      }), [wI]), (0, XI.jsxs)("div", {
        className: kI()("TouchKeyHit", `TouchSlot${iI}`, gI, {
          HudPreviewGhost: EI.has(JI)
        }),
        ...aI(JI),
        children: [wI && (0, XI.jsx)("div", {
          ref: MI,
          className: kI()("TouchKey", {
            Labelled: wI.classList.contains("Labelled")
          })
        }), !wI && (0, XI.jsxs)("div", {
          className: kI()("TouchKey", {
            Labelled: void 0 !== mI
          }),
          children: [rI && (0, XI.jsx)(PI.d, {
            name: rI
          }), void 0 !== mI && (0, XI.jsx)("span", {
            className: "TouchKeyLabel",
            children: mI
          })]
        })]
      })
    }

    function YI(II) {
      let {
        item: JI,
        selected: iI
      } = II;
      const rI = (0, pI.useRef)(null);
      return (0, pI.useLayoutEffect)((() => {
        rI.current && (0, dI.k)(rI.current, JI)
      }), [JI]), (0, XI.jsx)("div", {
        ref: rI,
        className: kI()("InvenItem", {
          Selected: iI
        })
      })
    }
    const RI = {
      emotes: "face-smile",
      perspective: "video",
      scoreboard: "list",
      tasks: "bars",
      cosmetics: "shirt",
      invite: "user-plus",
      settings: "gear"
    };

    function QI(II) {
      let {
        id: JI,
        hidden: iI,
        parked: pI,
        unslotted: rI
      } = II;
      return (0, XI.jsx)("div", {
        className: kI()("TopRightIcon", sI.n[JI], {
          HudPreviewGhost: iI.has(JI),
          [fI.d]: void 0 !== pI,
          [fI.g]: rI
        }),
        style: void 0 === pI ? void 0 : {
          "--parked": pI
        },
        children: (0, XI.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          ...aI(JI),
          children: (0, XI.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, XI.jsx)(PI.d, {
              name: RI[JI]
            })
          })
        })
      })
    }

    function UI(II) {
      let {
        portraitPhone: JI,
        hidden: iI,
        moved: pI
      } = II;
      const rI = [...LI.I].reverse(),
        mI = rI.filter((II => iI.has(II) && !pI.has(II)));
      return (0, XI.jsx)("div", {
        className: kI()("TopRightIcons TouchInGame", {
          Column: JI
        }),
        children: rI.map((II => {
          const JI = mI.indexOf(II);
          return (0, XI.jsx)(QI, {
            id: II,
            hidden: iI,
            parked: JI < 0 ? void 0 : JI,
            unslotted: iI.has(II) && pI.has(II)
          }, II)
        }))
      })
    }

    function lI(II) {
      let {
        portraitPhone: JI,
        row: iI,
        hidden: rI,
        moved: mI
      } = II;
      const {
        rowIcons: EI,
        pinnedIcons: gI,
        trayState: wI
      } = iI, MI = JI ? (0, fI.L)(EI) : [], uI = EI.filter((II => "settings" === II)), xI = EI.filter((II => "settings" !== II && !MI.includes(II))).reverse(), eI = MI.length > 0 && "gone" === wI, DI = [...uI, ...eI ? ["tray"] : [], ...xI].filter((II => "tray" === II || rI.has(II) && !mI.has(II))), LI = II => {
        const JI = DI.indexOf(II);
        return JI < 0 ? void 0 : JI
      }, HI = (II, JI) => (0, XI.jsx)(QI, {
        id: II,
        hidden: rI,
        parked: JI ? LI(II) : void 0,
        unslotted: JI && rI.has(II) && mI.has(II)
      }, II), qI = LI("tray");
      return (0, XI.jsxs)("div", {
        className: kI()("TopRightIcons TouchInGame LegacyTouchRow", {
          Column: JI
        }),
        children: [uI.map((II => HI(II, !0))), MI.length > 0 && (0, XI.jsxs)("div", {
          className: kI()("TopRightIcon TopRightTrayToggle Open", {
            [fI.d]: eI
          }),
          style: void 0 === qI ? void 0 : {
            "--parked": qI
          },
          children: [(0, XI.jsx)("div", {
            className: kI()("UiItemIcon SmallTextBold", {
              HudPreviewGhost: "filled" !== wI
            }),
            children: (0, XI.jsx)("div", {
              className: "ScaleOnHover",
              children: (0, XI.jsx)(PI.d, {
                name: "ellipsis"
              })
            })
          }), (0, XI.jsx)("div", {
            className: "TopRightTray",
            children: MI.map((II => HI(II, !1)))
          })]
        }), xI.map((II => (0, XI.jsxs)(pI.Fragment, {
          children: ["perspective" === II && null !== gI.rightOfCamera && (0, XI.jsx)(vI, {
            icon: gI.rightOfCamera
          }), HI(II, !0)]
        }, II))), null !== gI.leftEnd && (0, XI.jsx)(vI, {
          icon: gI.leftEnd
        })]
      })
    }

    function vI(II) {
      let {
        icon: JI
      } = II;
      return (0, XI.jsx)("div", {
        className: "TopRightIcon",
        children: (0, XI.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          children: (0, XI.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, XI.jsx)(PI.d, {
              name: JI
            })
          })
        })
      })
    }

    function zI() {
      return (0, XI.jsx)("div", {
        className: "SocialBarContainer",
        children: (0, XI.jsx)("div", {
          className: "SocialBarOuter",
          children: (0, XI.jsx)("div", {
            className: "SocialBar",
            children: (0, XI.jsx)("div", {
              className: "CondensedSocialBarInner",
              children: (0, XI.jsx)("div", {
                className: "CondensedSectionsContainer",
                children: (0, XI.jsxs)("div", {
                  className: "CondensedSections",
                  children: [(0, XI.jsxs)("div", {
                    className: "CondensedSection CondensedSectionFriendRequests",
                    children: [(0, XI.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, XI.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, XI.jsx)(PI.d, {
                        name: "user-clock"
                      })
                    })]
                  }), (0, XI.jsx)("div", {
                    className: "SocialBarDividerContainer",
                    children: (0, XI.jsx)("div", {
                      className: "SocialBarDivider"
                    })
                  }), (0, XI.jsxs)("div", {
                    className: "CondensedSection CondensedSectionOnlineFriends",
                    children: [(0, XI.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, XI.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, XI.jsx)(PI.d, {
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
    const BI = [{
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

    function IJ(II) {
      let {
        ghost: JI
      } = II;
      const {
        t: iI
      } = (0, EI.D)();
      return (0, XI.jsx)("div", {
        className: kI()("EffectInfosWrapper", {
          HudPreviewGhost: JI
        }),
        ...aI("effects"),
        children: BI.map((II => {
          let {
            icon: JI,
            labelKey: pI,
            level: rI,
            leftMs: mI
          } = II;
          return (0, XI.jsxs)("div", {
            className: "EffectInfo",
            children: [(0, XI.jsx)("span", {
              className: "EffectInfoIcon HudPreviewEffectIcon",
              children: (0, XI.jsx)(PI.d, {
                name: JI
              })
            }), (0, XI.jsxs)("div", {
              className: kI()("EffectInfoRightSide", {
                Untimed: null === mI
              }),
              children: [(0, XI.jsxs)("div", {
                className: "EffectInfoNameWrapper",
                children: [(0, XI.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: iI(pI)
                }), rI > 1 && (0, XI.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: (0, TI.M)(rI)
                })]
              }), null !== mI && (0, XI.jsx)("div", {
                className: "EffectInfoDuration SmallTextLight",
                children: (0, TI.kb)(mI)
              })]
            })]
          }, pI)
        }))
      })
    }

    function JJ(II, JI) {
      return II && {
        ...II,
        trayState: (0, fI.N)(JI, (0, fI.L)(II.rowIcons)).state
      }
    }
    const iJ = {
        J: "JumpKey",
        C: "CrouchKey"
      },
      pJ = {
        P: {
          icon: "crosshairs",
          labelKey: "touchKeys:scope"
        },
        X: {
          icon: "feather-pointed",
          labelKey: "touchKeys:fly"
        }
      },
      rJ = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      mJ = {
        0: "swords",
        1: "hammer",
        2: "cube",
        3: "cubes",
        5: "cookie"
      };

    function EJ(II) {
      let {
        presence: JI,
        portraitPhone: iI,
        hidden: pI,
        actionButtons: rI,
        joystickFixed: mI,
        keysAbove: gI,
        auraBar: wI,
        moved: MI,
        legacyRow: uI
      } = II;
      const {
        t: xI
      } = (0, EI.D)(), {
        faces: eI,
        items: LI
      } = JI, HI = II => ({
        HudPreviewGhost: (0, DI.O)(II).some((II => pI.has(II)))
      });
      return (0, XI.jsxs)("div", {
        className: "InGameUi HudPreviewInGameUi",
        children: [(0, XI.jsx)("div", {
          className: "InGameHeaderContainer Touchscreen",
          children: (0, XI.jsxs)("div", {
            className: "InGameHeader",
            children: [(0, XI.jsx)("div", {
              className: "InGameHeaderLogo",
              children: "bloxd.io"
            }), (0, XI.jsx)("div", {
              className: "InGameHeaderSpacer"
            }), (0, XI.jsx)("div", {
              className: "InGameHeaderGameName",
              children: xI("hudLayout:previewGameName")
            })]
          })
        }), (0, XI.jsx)("div", {
          className: "TopLeftElements",
          children: (0, XI.jsx)("div", {
            className: "InGameHeaderAndChat",
            children: (0, XI.jsxs)("div", {
              className: "Chat",
              children: [(0, XI.jsx)("div", {
                className: "ChatMessages HideScrollbar",
                children: [xI("hudLayout:previewChatLine"), xI("hudLayout:previewChatJoined", {
                  name: "Arthur"
                }), xI("hudLayout:previewChatJoined", {
                  name: "Alex"
                })].map((II => (0, XI.jsx)("div", {
                  className: "MessageWrapper",
                  children: (0, XI.jsx)("div", {
                    className: "TextFromServer",
                    children: (0, XI.jsx)("div", {
                      className: "IndividualText",
                      children: II
                    })
                  })
                }, II)))
              }), (0, XI.jsxs)("div", {
                className: "ChatIcons",
                children: [(0, XI.jsx)("button", {
                  type: "button",
                  tabIndex: -1,
                  className: kI()("ChatIconWrapper SmallTextLight", HI("chat")),
                  ...aI("chat"),
                  children: (0, XI.jsx)(PI.d, {
                    name: "comment-dots",
                    className: "ChatIcon"
                  })
                }), (0, XI.jsx)("div", {
                  className: "QuickChat",
                  children: (0, XI.jsx)("button", {
                    type: "button",
                    tabIndex: -1,
                    className: kI()("QuickChatIconWrapper SmallTextLight", HI("quickChat")),
                    ...aI("quickChat"),
                    children: (0, XI.jsx)(PI.d, {
                      name: "comment-smile",
                      className: "QuickChatIcon"
                    })
                  })
                })]
              })]
            })
          })
        }), (0, XI.jsx)("div", {
          className: "RightElements RightElementsTouchscreen",
          children: (0, XI.jsxs)("div", {
            className: "TopRightElements",
            children: [(0, XI.jsx)("div", {
              className: "TopRightElementsLeft",
              children: (0, XI.jsxs)("div", {
                className: "TopRightIconsContainer",
                ...aI("menu"),
                children: [null === uI && (0, XI.jsx)(UI, {
                  portraitPhone: iI,
                  hidden: pI,
                  moved: MI
                }), null !== uI && (0, XI.jsx)(lI, {
                  portraitPhone: iI,
                  row: uI,
                  hidden: pI,
                  moved: MI
                })]
              })
            }), SI.featureFlags.useSocialFeatures && (0, XI.jsx)("div", {
              className: "TopRightElementsRight",
              children: (0, XI.jsx)(zI, {})
            })]
          })
        }), (0, XI.jsx)("div", {
          className: "HudPreviewCrosshair"
        }), (0, XI.jsx)("div", {
          className: "TouchInteractHit HudPreviewInteract",
          children: (0, XI.jsxs)("div", {
            className: "TouchInteractKey",
            ...aI("interact"),
            children: [(0, XI.jsx)("div", {
              className: "TouchInteractIcon",
              children: (0, XI.jsx)(PI.d, {
                name: "hand-back-point-up"
              })
            }), (0, XI.jsx)("div", {
              children: xI("hudLayout:previewInteract")
            })]
          })
        }), (0, XI.jsx)("div", {
          className: "BottomCentre",
          children: (0, XI.jsxs)("div", {
            className: "BottomElements",
            children: [(0, XI.jsx)("div", {
              className: "BottomLeftElements Touch",
              children: (0, XI.jsx)(IJ, {
                ghost: pI.has("effects")
              })
            }), (0, XI.jsxs)("div", {
              className: "BottomMiddleElements",
              children: [(0, XI.jsx)("div", {
                className: "BottomScreenStatBarList",
                ...aI("hotbar"),
                children: (0, XI.jsx)("div", {
                  className: "BottomScreenStatBarWrapper",
                  children: (0, XI.jsxs)("div", {
                    className: "BottomScreenStatBarBackground",
                    children: [(0, XI.jsx)("div", {
                      className: "BottomScreenStatBar HealthBar",
                      style: {
                        transform: "scaleX(0.8)",
                        transformOrigin: "left center"
                      }
                    }), (0, XI.jsxs)("div", {
                      className: "BottomScreenStatBarText SmallTextBold",
                      children: [(0, XI.jsx)(PI.d, {
                        name: "heart"
                      }), " 80/100"]
                    })]
                  })
                })
              }), wI && (0, XI.jsxs)("div", {
                className: "AuraBarWrapper",
                children: [(0, XI.jsxs)("div", {
                  className: "AuraBarLabel SmallTextBold",
                  children: [(0, XI.jsx)("img", {
                    className: "AuraBarLabelImage",
                    src: (0, tI.g)("glint"),
                    alt: ""
                  }), (0, XI.jsx)("div", {
                    className: "AuraBarLabelText",
                    children: "0"
                  })]
                }), (0, XI.jsx)(VI.d, {
                  level: 2,
                  surface: "page",
                  className: "AuraBar",
                  children: (0, XI.jsx)("div", {
                    className: "AuraBarBackground",
                    style: {
                      width: "40%"
                    }
                  })
                })]
              }), (0, XI.jsx)("div", {
                className: "HotBarRow",
                children: (0, XI.jsx)("div", {
                  className: kI()("HotBarContainer Touch", {
                    KeysAbove: gI
                  }),
                  children: (0, XI.jsxs)("div", {
                    className: "HotBar",
                    ...aI("hotbar"),
                    children: [(0, XI.jsxs)("div", {
                      className: kI()("TouchInventoryKeys", {
                        NoAuraBar: !wI
                      }),
                      children: [(0, XI.jsx)("div", {
                        className: kI()("TouchInventoryKey ShopKey", HI("shop"), {
                          Hidden: !JI.shop
                        }),
                        ...aI("shop"),
                        children: (0, XI.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, XI.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, XI.jsx)(PI.d, {
                              name: "cart-shopping"
                            })
                          })
                        })
                      }), (0, XI.jsx)("div", {
                        className: kI()("TouchInventoryKey BagKey", HI("bag"), {
                          Hidden: !JI.bag
                        }),
                        ...aI("bag"),
                        children: (0, XI.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, XI.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, XI.jsx)(PI.d, {
                              name: "backpack"
                            })
                          })
                        })
                      })]
                    }), (0, XI.jsxs)("div", {
                      className: "HotBarGameItemsContainer",
                      children: [null !== LI && LI.map(((II, JI) => (0, XI.jsx)(YI, {
                        item: II,
                        selected: II.classList.contains("Selected")
                      }, JI))), null === LI && rJ.map((II => {
                        const JI = mJ[II];
                        return (0, XI.jsx)("div", {
                          className: kI()("InvenItem", {
                            Selected: 0 === II
                          }),
                          children: JI && (0, XI.jsx)("div", {
                            className: "HudPreviewItem",
                            children: (0, XI.jsx)(PI.d, {
                              name: JI
                            })
                          })
                        }, II)
                      }))]
                    })]
                  })
                })
              })]
            }), (0, XI.jsx)("div", {
              className: "BottomRightElements",
              children: (0, XI.jsxs)("div", {
                className: "TouchComponentsButtons",
                children: [null !== eI && dI.e.map((II => {
                  const JI = eI[II];
                  return !JI && "U" === II && rI && eI.A ? (0, XI.jsx)(OI, {
                    id: "use",
                    slot: II,
                    icon: "hand-back-point-up",
                    className: "HudPreviewContextSlot",
                    hidden: pI
                  }, II) : JI && (0, XI.jsx)(OI, {
                    id: dI.d[II],
                    slot: II,
                    face: JI,
                    className: iJ[II],
                    hidden: pI
                  }, II)
                })), (0, dI.p)(JI, rI).map((II => (0, XI.jsx)(OI, {
                  id: dI.d[II],
                  slot: II,
                  icon: pJ[II].icon,
                  label: xI(pJ[II].labelKey),
                  className: "HudPreviewContextSlot",
                  hidden: pI
                }, II))), null === eI && (0, XI.jsxs)(XI.Fragment, {
                  children: [(0, XI.jsx)(OI, {
                    id: "jump",
                    slot: "J",
                    icon: "arrow-up-from-line",
                    className: "JumpKey",
                    hidden: pI
                  }), (0, XI.jsx)(OI, {
                    id: "crouch",
                    slot: "C",
                    icon: "arrow-down-to-line",
                    className: "CrouchKey",
                    hidden: pI
                  }), rI && (0, XI.jsxs)(XI.Fragment, {
                    children: [(0, XI.jsx)(OI, {
                      id: "attack",
                      slot: "A",
                      icon: "swords",
                      hidden: pI
                    }), (0, XI.jsx)(OI, {
                      id: "use",
                      slot: "U",
                      icon: "hand-back-point-up",
                      hidden: pI
                    })]
                  }), (0, dI.i)(rI).map((II => (0, XI.jsx)(OI, {
                    id: dI.d[II],
                    slot: II,
                    icon: pJ[II].icon,
                    label: xI(pJ[II].labelKey),
                    hidden: pI
                  }, II))), (0, XI.jsx)(OI, {
                    id: "game",
                    slot: "G",
                    icon: "bolt",
                    hidden: pI
                  }), (0, XI.jsx)(OI, {
                    id: "zoom",
                    slot: "Z",
                    icon: "magnifying-glass-plus",
                    hidden: pI
                  }), (0, XI.jsx)(OI, {
                    id: "drop",
                    slot: "D",
                    icon: "hand-holding-box",
                    hidden: pI
                  })]
                })]
              })
            })]
          })
        }), (0, XI.jsxs)("div", {
          className: "TouchMovementWrapper",
          children: [(0, XI.jsx)("div", {
            className: "JoystickZone HudPreviewJoystickZone",
            children: (0, XI.jsxs)("div", {
              className: kI()("Joystick Resting HudPreviewJoystick", {
                Floating: !mI
              }),
              ...aI("joystick"),
              children: [(0, XI.jsx)("div", {
                className: "JoystickBase"
              }), (0, XI.jsx)("div", {
                className: "JoystickKnob"
              })]
            })
          }), JI.sprint && (0, XI.jsx)("div", {
            className: kI()("TouchSprintHit", HI("sprint"), {
              AtHome: !mI
            }),
            ...aI("sprint"),
            children: (0, XI.jsx)("div", {
              className: "TouchKey TouchSprintKey Lit",
              children: (0, XI.jsx)(PI.d, {
                name: "person-running"
              })
            })
          })]
        })]
      })
    }

    function gJ() {
      const [II, JI] = (0, pI.useState)({}), iI = (0, pI.useCallback)((II => {
        JI((JI => [...new Set([...Object.keys(JI), ...Object.keys(II)])].every((iI => JI[iI] === II[iI])) ? JI : II))
      }), []);
      return [II, iI]
    }
    const wJ = .05,
      MJ = 2 * wJ;

    function uJ(II) {
      var JI;
      let {
        selected: iI,
        layout: pI,
        actionButtons: rI,
        keyNames: mI,
        overlaps: gI,
        scaleCaps: wI,
        joystickFixed: MI,
        onScale: xI,
        onHidden: eI,
        onReset: HI,
        locked: KI,
        lockable: yI,
        onLocked: cI,
        extra: nI
      } = II;
      const {
        t: NI
      } = (0, EI.D)(), AI = iI ? DI.j[iI] : null, VI = null !== iI && KI.has(iI), bI = iI ? (0, LI.F)(pI.hudElements, iI)[2] : 1, WI = null !== (JI = iI && wI[iI]) && void 0 !== JI ? JI : LI.i, GI = II => {
        iI && xI(iI, Math.min(WI, Math.round(100 * (bI + II * MJ)) / 100))
      };
      return (0, XI.jsxs)(XI.Fragment, {
        children: [(0, XI.jsxs)("div", {
          className: kI()("HudQuickName SmallTextBold", {
            Overlap: gI.length > 0
          }),
          children: [gI.length > 0 && (0, XI.jsx)(PI.d, {
            name: "triangle-exclamation"
          }), AI ? (0, DI.B)(AI.id, rI, NI, mI) : NI("hudLayout:fullScreenHint"), gI.length > 0 && (0, XI.jsx)("span", {
            className: "HudQuickOverlap",
            children: NI("hudLayout:overlapsShort", {
              names: (0, DI.x)(gI, rI, NI, mI)
            })
          })]
        }), AI && (0, XI.jsxs)("div", {
          className: "HudQuickSize",
          children: [(0, XI.jsx)(uI.V, {
            disabled: VI || bI <= LI.j,
            ariaLabel: NI("hudLayout:smaller"),
            onClick: () => {
              GI(-1)
            },
            children: (0, XI.jsx)(PI.d, {
              name: "minus"
            })
          }), (0, XI.jsx)("span", {
            className: "HudQuickSizeValue",
            children: `${Math.round(100*bI)}%`
          }), (0, XI.jsx)(uI.V, {
            disabled: VI || bI >= WI,
            ariaLabel: NI("hudLayout:larger"),
            onClick: () => {
              GI(1)
            },
            children: (0, XI.jsx)(PI.d, {
              name: "plus"
            })
          })]
        }), (AI || nI) && (0, XI.jsxs)("div", {
          className: "HudQuickActions",
          children: [AI && (0, XI.jsxs)(XI.Fragment, {
            children: [(0, XI.jsx)(ZI, {
              id: AI.id,
              actionButtons: rI,
              keyNames: mI,
              locked: VI,
              lockable: yI(AI.id),
              onLocked: cI
            }), (0, XI.jsx)(qI, {
              id: AI.id,
              elements: pI.hudElements,
              actionButtons: rI,
              keyNames: mI,
              onHidden: eI
            }), (0, XI.jsx)(hI, {
              id: AI.id,
              elements: pI.hudElements,
              actionButtons: rI,
              keyNames: mI,
              locked: VI,
              onReset: HI
            }), CI(AI.id, MI) && (0, XI.jsx)(FI, {})]
          }), nI]
        })]
      })
    }
    var xJ = iI(1477),
      kJ = iI(6952),
      eJ = iI(6960);
    const PJ = "HudPreviewDoc",
      DJ = {
        hotbar: "TouchHotbar",
        keysAbove: "TouchHotbarKeysAbove",
        bagOnly: "TouchHotbarBagOnly",
        hasShop: "TouchHotbarHasShop",
        hasBag: "TouchHotbarHasBag"
      },
      LJ = new Set([PJ, ...Object.values(DJ), ...Object.values(eJ.c)]),
      XJ = new Set(LI.B.map(sI.y)),
      HJ = new Set(sI.k),
      qJ = 'style, link[rel="stylesheet"]';

    function hJ(II, JI, iI, pI) {
      const rI = new Map,
        mI = new Set,
        EI = new URL(II.baseURI).origin,
        gI = JI => {
          var iI;
          if ("LINK" !== JI.nodeName) return !0;
          const pI = null === (iI = JI.getAttribute("href")) || void 0 === iI ? void 0 : iI.trim();
          if (!pI) return !1;
          try {
            return new URL(pI, II.baseURI).origin === EI
          } catch {
            return !1
          }
        };
      let wI = null;
      const MI = () => {
          wI !== (0 === mI.size) && (wI = 0 === mI.size, null === pI || void 0 === pI || pI(wI))
        },
        uI = II => {
          const JI = II.cloneNode(!0);
          if ("LINK" === JI.tagName) {
            mI.add(JI);
            const II = () => {
              mI.delete(JI), MI()
            };
            JI.addEventListener("load", II), JI.addEventListener("error", II), iI && JI.addEventListener("load", iI)
          }
          return JI
        },
        xI = () => {
          const pI = function(II) {
              const JI = [...II.body.children].filter((II => II.matches(qJ)));
              return [...II.head.querySelectorAll(qJ), ...JI]
            }(II).filter(gI),
            EI = new Set(pI);
          for (const [II, JI] of rI) EI.has(II) || (JI.remove(), rI.delete(II), mI.delete(JI));
          let wI = null;
          for (let II = pI.length - 1; II >= 0; II--) {
            const mI = pI[II];
            let EI = rI.get(mI);
            EI ? "STYLE" === mI.tagName && EI.textContent !== mI.textContent && (EI.textContent = mI.textContent, null === iI || void 0 === iI || iI()) : (EI = uI(mI), rI.set(mI, EI), JI.head.insertBefore(EI, wI)), wI = EI
          }
          MI()
        };
      xI();
      const kI = new MutationObserver(xI);
      return kI.observe(II.head, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), kI.observe(II.body, {
        childList: !0
      }), () => {
        kI.disconnect()
      }
    }

    function ZJ(II, JI, iI) {
      const pI = [...II.documentElement.classList].filter((II => !LJ.has(II) && !HJ.has(II))),
        rI = [...JI.documentElement.classList].filter((II => HJ.has(II))),
        mI = [PJ, DJ.hotbar, DJ.hasShop, DJ.hasBag, ...Object.values(eJ.c)];
      "above" === iI ? mI.push(DJ.keysAbove) : "bagOnly" === iI && mI.push(DJ.bagOnly), JI.documentElement.className = [...pI, ...mI, ...rI].join(" ")
    }
    const KJ = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"],
      yJ = ["--in-game-zoom", "--ui-size"];

    function cJ(II, JI, iI, pI, rI) {
      const mI = (0, LI.C)(iI, pI, "joystick"),
        EI = (0, sI.A)((0, sI.N)(iI, pI, rI), pI),
        gI = EI.classes.filter((II => !XJ.has(II))),
        wI = JI.documentElement,
        MI = iI.hudLayouts[pI].hudSafe,
        uI = (0, sI.F)(MI, window.innerWidth, window.innerHeight, nJ(), MI ? (0, sI.O)(JI) : 0);
      (0, sI.S)({
        ...EI,
        classes: gI
      }, {
        vars: wI,
        safe: wI,
        classes: wI
      }), wI.style.setProperty("--preview-joystick-shift-left", `${uI[3]}px`), wI.style.setProperty("--preview-joystick-shift-bottom", `${uI[2]}px`), wI.style.setProperty("--preview-joystick-scale", String(mI[2])), (0, kJ.i)(wI, JI, iI, pI);
      for (const xI of KJ) wI.style.setProperty(xI, II.documentElement.style.getPropertyValue(xI) || "0px");
      for (const xI of yJ) wI.style.setProperty(xI, II.documentElement.style.getPropertyValue(xI))
    }

    function nJ() {
      return (0, sI.J)(mI.d.get("notchSize"), window.innerWidth, window.innerHeight)
    }

    function CJ(II) {
      return (0, sI.v)(nJ(), (0, sI.O)(II))
    }

    function FJ(II, JI, iI) {
      const pI = II.documentElement.style,
        rI = (0, sI.I)(JI),
        mI = pI.getPropertyValue(rI);
      try {
        return iI((II => {
          pI.setProperty(rI, String(II))
        }))
      } finally {
        "" === mI ? pI.removeProperty(rI) : pI.setProperty(rI, mI)
      }
    }

    function NJ(II, JI) {
      const [iI, pI] = FJ(II, "hotbar", (JI => {
        const iI = iI => {
          var pI, rI;
          return JI(iI), null !== (pI = null === (rI = II.querySelector(".HotBarGameItemsContainer")) || void 0 === rI ? void 0 : rI.getBoundingClientRect().width) && void 0 !== pI ? pI : 0
        };
        return [iI(1), iI(LI.i)]
      }));
      return iI <= 0 ? LI.i : Math.min(LI.i, Math.max(1, Math.floor(pI / iI / JI + 1e-6) * JI))
    }
    const AJ = 3,
      VJ = .5,
      bJ = II => II.right - II.left;
    const WJ = (II, JI) => Math.abs((0, jI.d)(II).x - (0, jI.d)(JI).x) + Math.abs((0, jI.d)(II).y - (0, jI.d)(JI).y) + Math.abs(bJ(II) - bJ(JI));

    function GJ(II, JI, iI, pI, rI) {
      let {
        canKeep: mI = () => !0,
        passes: EI = AJ,
        before: gI
      } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
      const wI = JI.hudLayouts[iI].hudLocked.filter(mI);
      if (0 === wI.length) return JI;
      const MI = [...DI.d].filter((pI => !wI.includes(pI) && (0, LI.C)(II, iI, pI).join() === (0, LI.C)(JI, iI, pI).join())),
        uI = II => {
          const JI = (0, jI.L)(MI.flatMap((JI => II[JI] ? [II[JI]] : [])));
          return {
            ...II,
            cluster: null !== JI && void 0 !== JI ? JI : void 0
          }
        };
      let xI = null;
      const kI = II => {
          xI = II;
          const JI = rI(II);
          return JI && {
            ...JI,
            boxes: uI(JI.boxes)
          }
        },
        eI = gI ? {
          ...gI,
          boxes: uI(gI.boxes)
        } : kI(II),
        PI = eI && kI(JI);
      if (!eI || !PI) return JI;
      const XI = eI.boxes;
      let HI = PI.boxes;
      const qI = eI.keysAbove !== PI.keysAbove,
        hI = qI || Boolean(eI.shopAlone) !== Boolean(PI.shopAlone),
        ZI = new Set(wI.filter((II => !(0, DI.F)(II) || !("bag" === II ? qI : hI))));
      let KI = JI;
      for (let DI = 0; DI < EI && ZI.size > 0; DI++) {
        var yI, cI;
        const II = new Map;
        for (const JI of ZI) {
          const rI = XI[JI],
            mI = HI[JI],
            EI = rI && mI ? jJ((0, LI.C)(KI, iI, JI), rI, mI, pI) : null;
          EI ? II.set(JI, EI) : ZI.delete(JI)
        }
        if (0 === II.size) break;
        let rI = KI;
        for (const [JI, pI] of II) rI = (0, LI.gb)(rI, iI, JI, pI);
        const mI = null === (yI = kI(rI)) || void 0 === yI ? void 0 : yI.boxes;
        if (!mI) return JI;
        let EI = KI;
        for (const [JI, pI] of II) {
          const II = mI[JI];
          II && WJ(XI[JI], II) < WJ(XI[JI], HI[JI]) - VJ ? EI = (0, LI.gb)(EI, iI, JI, pI) : ZI.delete(JI)
        }
        if (EI === KI) break;
        const gI = [...II.keys()].every((II => ZI.has(II)));
        KI = gI ? rI : EI;
        const wI = gI ? mI : null === (cI = kI(KI)) || void 0 === cI ? void 0 : cI.boxes;
        if (!wI) return JI;
        HI = wI
      }
      return xI !== KI && rI(KI), KI
    }

    function jJ(II, JI, iI, pI) {
      let [rI, mI, EI] = II;
      const gI = {};
      bJ(iI) > 0 && Math.abs(bJ(JI) - bJ(iI)) > VJ && (gI.scale = Math.max(LI.j, Math.min(LI.i, EI * bJ(JI) / bJ(iI))));
      const wI = (0, jI.d)(JI).x - (0, jI.d)(iI).x,
        MI = (0, jI.d)(JI).y - (0, jI.d)(iI).y;
      return (Math.abs(wI) > VJ || Math.abs(MI) > VJ) && (gI.dx = rI + wI / pI.width, gI.dy = mI + MI / pI.height), void 0 === gI.scale && void 0 === gI.dx ? null : gI
    }
    const oJ = 40,
      fJ = 5,
      sJ = 6,
      tJ = oJ / 2,
      SJ = 8;
    let TJ = 0;

    function dJ() {
      return TJ > 0
    }
    const aJ = II => 0 === II.dx && 0 === II.dy,
      OJ = .001,
      YJ = II => Math.abs(II.dx) >= 5e-4 || Math.abs(II.dy) >= 5e-4 ? II : {
        dx: II.dx,
        dy: II.dy < 0 ? -.001 : OJ
      };

    function RJ(II) {
      let {
        preview: JI,
        stageRef: iI,
        ringRef: rI,
        centreLineRef: mI,
        snapCentre: EI,
        ready: gI,
        measure: wI,
        k: MI,
        viewport: uI,
        boxes: xI,
        pieces: kI,
        selected: eI,
        insets: PI,
        layout: XI,
        canMove: HI,
        onSelect: qI,
        onMove: hI
      } = II;
      const ZI = (0, pI.useRef)(null),
        KI = (0, pI.useCallback)((() => null !== ZI.current), []),
        yI = (II, JI) => {
          if (!JI) return null;
          const iI = (0, jI.d)(II.origin),
            pI = (0, jI.d)(JI),
            rI = (II.to.dx - II.from.dx) * uI.width,
            mI = (II.to.dy - II.from.dy) * uI.height,
            EI = JI.right - JI.left,
            gI = JI.bottom - JI.top;
          return {
            skew: {
              x: pI.x - iI.x - rI,
              y: pI.y - iI.y - mI
            },
            box: {
              left: iI.x - EI / 2,
              top: iI.y - gI / 2,
              right: iI.x + EI / 2,
              bottom: iI.y + gI / 2
            }
          }
        },
        cI = (II, iI) => {
          var pI;
          const EI = ZI.current;
          if (!EI || EI.pointerId !== II.pointerId) return;
          ZI.current = null, null === (pI = mI.current) || void 0 === pI || pI.classList.remove("Shown", "Snapped");
          const gI = rI.current;
          if (gI && null !== EI.ringStyle && gI.setAttribute("style", EI.ringStyle), iI && EI.moved) {
            const II = aJ(EI.to) ? null : wI(EI.id),
              JI = II ? (0, jI.K)(II, (0, jI.H)(uI.width, uI.height, PI)) : {
                x: 0,
                y: 0
              },
              iI = {
                dx: EI.to.dx + JI.x / uI.width,
                dy: EI.to.dy + JI.y / uI.height
              },
              pI = aJ(EI.to) ? iI : YJ(iI);
            hI(EI.id, pI.dx, pI.dy)
          } else JI(EI.id, null), iI && EI.tapPick && qI(EI.tapPick)
        };
      return {
        busy: KI,
        handlers: {
          onPointerDown: II => {
            var JI;
            if (!gI || ZI.current || !II.target.closest(".HudPreviewHandle")) return;
            const pI = iI.current.getBoundingClientRect(),
              rI = {
                x: (II.clientX - pI.left) / MI,
                y: (II.clientY - pI.top) / MI
              },
              mI = (0, jI.A)(rI, kI, oJ / MI),
              EI = null !== eI ? DI.s.get(eI) : void 0,
              wI = void 0 !== EI && null !== (0, jI.A)(rI, kI.filter((II => {
                let {
                  id: JI
                } = II;
                return EI.has(JI)
              })), oJ / MI),
              uI = "menu" === eI && void 0 !== xI.menu && (0, jI.f)(xI.menu, rI) && ("menu" === mI || null !== mI && (0, fI.F)(mI, XI.hudElements[mI])),
              PI = wI ? eI : uI ? "menu" : null,
              LI = null !== PI,
              hI = null !== PI && void 0 !== PI ? PI : mI;
            if (!hI) return;
            if (function(II) {
                TJ++;
                const JI = iI => {
                  iI.pointerId === II && (TJ = Math.max(0, TJ - 1), window.removeEventListener("pointerup", JI, !0), window.removeEventListener("pointercancel", JI, !0))
                };
                window.addEventListener("pointerup", JI, !0), window.addEventListener("pointercancel", JI, !0)
              }(II.pointerId), !HI(hI)) return void qI(LI && mI ? mI : hI);
            qI(hI);
            const [KI, yI] = null !== (JI = XI.hudElements[hI]) && void 0 !== JI ? JI : [0, 0], cI = {
              dx: KI,
              dy: yI
            }, nI = {
              skew: {
                x: 0,
                y: 0
              },
              box: xI[hI]
            };
            ZI.current = {
              id: hI,
              pointerId: II.pointerId,
              startX: II.clientX,
              startY: II.clientY,
              origin: xI[hI],
              from: cI,
              to: cI,
              moved: !1,
              home: aJ(cI) ? {
                centre: (0, jI.d)(xI[hI]),
                anchor: nI
              } : null,
              away: aJ(cI) ? null : nI,
              anchor: nI,
              ringStyle: null,
              tapPick: LI ? mI : null
            }, II.currentTarget.setPointerCapture(II.pointerId)
          },
          onPointerMove: II => {
            const iI = ZI.current;
            if (!iI || iI.pointerId !== II.pointerId) return;
            const pI = II.clientX - iI.startX,
              gI = II.clientY - iI.startY;
            if (!iI.moved && Math.hypot(pI, gI) < fJ) return;
            const xI = !iI.moved;
            var kI, eI;
            (iI.moved = !0, xI) && (iI.ringStyle = null !== (kI = null === (eI = rI.current) || void 0 === eI ? void 0 : eI.getAttribute("style")) && void 0 !== kI ? kI : null);
            const DI = (0, jI.H)(uI.width, uI.height, PI);
            if (!iI.home) {
              var XI;
              iI.to = {
                dx: 0,
                dy: 0
              }, JI(iI.id, iI.to);
              const II = wI(iI.id),
                pI = null !== (XI = yI(iI, II)) && void 0 !== XI ? XI : {
                  skew: {
                    x: 0,
                    y: 0
                  },
                  box: iI.origin
                },
                rI = (0, jI.d)(iI.origin);
              iI.home = {
                centre: II ? (0, jI.d)(II) : {
                  x: rI.x - iI.from.dx * uI.width,
                  y: rI.y - iI.from.dy * uI.height
                },
                anchor: pI
              }
            }
            const HI = iI.home;
            let qI = !1;
            const hI = II => {
                qI = !1;
                let rI = (0, jI.q)(II.box, pI / MI, gI / MI, DI);
                const mI = uI.width / 2;
                if (EI && Math.abs((0, jI.d)(iI.origin).x + rI.x - mI) <= SJ / MI) {
                  const JI = mI - (0, jI.d)(iI.origin).x,
                    pI = (0, jI.q)(II.box, JI, rI.y, DI);
                  qI = Math.abs(pI.x - JI) < .01, qI && (rI = pI)
                }
                const wI = (0, jI.z)(iI.from, rI.x - II.skew.x, rI.y - II.skew.y, uI.width, uI.height);
                iI.to = YJ(wI), iI.anchor = II, JI(iI.id, iI.to)
              },
              KI = (0, jI.q)(HI.anchor.box, pI / MI, gI / MI, DI),
              cI = mI.current,
              nI = (0, jI.d)(iI.origin),
              CI = ((0, LI.P)(iI.id) ? tJ : sJ) / MI;
            if (Math.abs(nI.x + KI.x - HI.centre.x) <= CI && Math.abs(nI.y + KI.y - HI.centre.y) <= CI) iI.to = {
              dx: 0,
              dy: 0
            }, iI.anchor = HI.anchor, qI = EI && Math.abs(HI.centre.x - uI.width / 2) < 1, JI(iI.id, iI.to);
            else if (iI.away) hI(iI.away);
            else {
              var FI;
              hI(HI.anchor), iI.away = null !== (FI = yI(iI, wI(iI.id))) && void 0 !== FI ? FI : HI.anchor, hI(iI.away)
            }
            null === cI || void 0 === cI || cI.classList.add("Shown"), null === cI || void 0 === cI || cI.classList.toggle("Snapped", qI), (II => {
              const JI = rI.current;
              if (JI) {
                const {
                  skew: iI,
                  box: pI
                } = II.anchor;
                JI.style.left = pI.left * MI + "px", JI.style.top = pI.top * MI + "px", JI.style.width = (pI.right - pI.left) * MI + "px", JI.style.height = (pI.bottom - pI.top) * MI + "px", JI.style.translate = `${((II.to.dx-II.from.dx)*uI.width+iI.x)*MI}px ${((II.to.dy-II.from.dy)*uI.height+iI.y)*MI}px`
              }
            })(iI)
          },
          onPointerUp: II => {
            cI(II, !0)
          },
          onPointerCancel: II => {
            cI(II, !1)
          }
        }
      }
    }
    var QJ = iI(9951),
      UJ = iI(12571),
      lJ = iI(12598),
      vJ = iI(12604),
      zJ = iI(12609);
    const BJ = "<!DOCTYPE html><html><head></head><body></body></html>";

    function Ii(II, JI) {
      return Object.keys(II).filter((II => II !== JI)).map((JI => II[JI]))
    }

    function Ji(II) {
      return II.map((II => {
        let {
          id: JI,
          box: iI
        } = II;
        return `${JI}:${iI.left},${iI.top},${iI.right},${iI.bottom}`
      })).join(";")
    }

    function ii(II) {
      const JI = [],
        iI = JI => (0, LI.P)(JI) && !II.documentElement.classList.contains((0, sI.E)(JI));
      for (const gI of II.querySelectorAll(`[${DI.f}]`)) {
        if (gI.matches(".TouchInventoryKey.Hidden")) continue;
        const II = iI(gI.getAttribute(DI.f)) ? gI.querySelector(".ScaleOnHover") : null,
          pI = (null !== II && void 0 !== II ? II : gI).getBoundingClientRect();
        (pI.width > 0 || pI.height > 0) && JI.push({
          id: gI.getAttribute(DI.f),
          box: (0, jI.i)(pI)
        })
      }
      const pI = II => (0, jI.L)(JI.filter((JI => {
          let {
            id: iI
          } = JI;
          return II(iI)
        })).map((II => {
          let {
            box: JI
          } = II;
          return JI
        }))),
        rI = {};
      for (const gI of new Set(JI.map((II => II.id)))) rI[gI] = pI((II => II === gI));
      for (const [gI, wI] of DI.s) {
        const II = pI((II => wI.has(II)));
        II && (rI[gI] = II)
      }
      const mI = II.querySelector(".TouchInventoryKeys"),
        EI = mI ? (0, jI.i)(mI.getBoundingClientRect()) : null;
      return {
        boxes: rI,
        pieces: JI,
        pairHome: EI
      }
    }

    function ri(II, JI, iI) {
      const pI = JI.right - JI.left,
        rI = JI.bottom - JI.top;
      return FJ(II, "cluster", (JI => {
        const mI = iI => {
            JI(iI);
            const pI = [...II.querySelectorAll(`[${DI.f}]:not(.HudPreviewGhost)`)].filter((II => DI.d.has(II.getAttribute(DI.f)))).map((II => (0, jI.i)(II.getBoundingClientRect()))),
              rI = (0, jI.L)(pI);
            return rI ? {
              w: rI.right - rI.left,
              h: rI.bottom - rI.top
            } : null
          },
          EI = II => !II || II.w <= pI && II.h <= rI,
          gI = mI(1),
          wI = mI(LI.i);
        if (!gI || EI(wI)) return LI.i;
        const MI = (II, JI, iI) => JI > II ? 1 + (iI - II) * (LI.i - 1) / (JI - II) : LI.i;
        let uI = Math.floor(Math.min(LI.i, MI(gI.w, wI.w, pI), MI(gI.h, wI.h, rI)) / iI + 1e-6) * iI;
        for (; uI > 1 && !EI(mI(uI));) uI = Math.round(100 * (uI - iI)) / 100;
        return Math.max(1, uI)
      }))
    }

    function mi(II) {
      ZJ(document, II, "ends");
      const JI = (0, zJ.e)(II);
      return ZJ(document, II, JI), (0, lJ.e)(II, {
        inGame: !1
      }), JI
    }

    function Ei(II) {
      return "above" === mi(II)
    }

    function gi(II) {
      const JI = II.querySelector(".TouchInventoryKey.ShopKey");
      return null !== JI && "1" === getComputedStyle(JI).getPropertyValue("--touch-shop-above").trim()
    }

    function wi(II, JI) {
      let {
        layout: iI,
        orientation: rI,
        viewport: mI,
        replicaKey: EI,
        joystickFixed: gI,
        busy: wI
      } = JI;
      const [MI, uI] = (0, pI.useState)(null), [xI, kI] = (0, pI.useState)({
        boxes: {},
        pieces: []
      }), [eI, PI] = (0, pI.useState)({
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }), [LI, XI] = (0, pI.useState)("ends"), [HI, qI] = (0, pI.useState)(!1), [hI, ZI] = (0, pI.useState)(!1), KI = (0, pI.useCallback)((II => {
        qI(II), II && ZI(!0)
      }), []), yI = iI.hudLayouts[rI].hudSafe;
      (0, pI.useLayoutEffect)((() => function(II, JI) {
        const iI = II.contentDocument;
        try {
          iI.open(), iI.write(BJ), iI.close()
        } catch {
          const iI = () => {
            const pI = II.contentDocument;
            "about:srcdoc" === (null === pI || void 0 === pI ? void 0 : pI.URL) && "complete" === pI.readyState && (II.removeEventListener("load", iI), JI(pI))
          };
          return II.addEventListener("load", iI), II.srcdoc = BJ, () => {
            II.removeEventListener("load", iI)
          }
        }
        return JI(iI), () => {}
      }(II.current, uI)), [II]);
      const cI = (0, pI.useCallback)((() => {
          MI && ((0, fI.G)(MI), kI(ii(MI)), PI(function(II, JI) {
            const iI = CJ(II),
              [pI, rI, mI, EI] = JI ? (0, sI.w)(JI, window.innerWidth, window.innerHeight, iI) : iI;
            return {
              top: pI,
              right: rI,
              bottom: mI,
              left: EI
            }
          }(MI, yI)))
        }), [MI, yI]),
        nI = (0, pI.useCallback)((() => {
          MI && XI(mi(MI))
        }), [MI]),
        CI = (0, pI.useRef)((() => {}));
      return CI.current = () => {
        nI(), wI() || cI()
      }, (0, pI.useLayoutEffect)((() => {
        if (MI) return hJ(document, MI, (() => {
          CI.current()
        }), KI)
      }), [MI, KI]), (0, pI.useLayoutEffect)(nI, [nI, mI]), (0, pI.useLayoutEffect)((() => {
        MI && (ZJ(document, MI, LI), cJ(document, MI, iI, rI, gI), nI(), cI())
      }), [MI, iI, rI, LI, EI, gI, mI, cI, nI]), (0, pI.useEffect)((() => {
        var II;
        if (!MI) return;
        const JI = new ResizeObserver((() => {
          wI() || cI()
        }));
        for (const iI of MI.querySelectorAll(`[${DI.f}]`)) JI.observe(iI);
        return null === (II = MI.fonts) || void 0 === II || II.ready.then(cI), () => {
          JI.disconnect()
        }
      }), [MI, cI, wI, EI]), {
        doc: MI,
        boxes: xI.boxes,
        pieces: xI.pieces,
        insets: eI,
        keysAbove: "above" === LI,
        ready: HI,
        settled: hI
      }
    }
    const Mi = 250,
      ui = 18,
      xi = 7.5,
      ki = 14,
      ei = ["Above", "Below", "Left", "Right"];

    function Pi(II, JI, iI, pI, rI) {
      const mI = iI[II],
        EI = (mI.left + mI.right) / 2,
        gI = (mI.top + mI.bottom) / 2,
        wI = (JI.length * xi + ki) / pI,
        MI = ui / pI,
        uI = {
          Above: {
            left: EI - wI / 2,
            top: mI.top - MI,
            right: EI + wI / 2,
            bottom: mI.top
          },
          Below: {
            left: EI - wI / 2,
            top: mI.bottom,
            right: EI + wI / 2,
            bottom: mI.bottom + MI
          },
          Left: {
            left: mI.left - wI,
            top: gI - MI / 2,
            right: mI.left,
            bottom: gI + MI / 2
          },
          Right: {
            left: mI.right,
            top: gI - MI / 2,
            right: mI.right + wI,
            bottom: gI + MI / 2
          }
        },
        xI = Ii(iI, II),
        kI = {
          left: 0,
          top: 0,
          right: rI.width,
          bottom: rI.height
        };
      return ei[(0, jI.v)(ei.map((II => uI[II])), xI, {
        bounds: kI
      })]
    }

    function Di() {
      const [II, JI] = (0, bI.e)();
      return (0, pI.useMemo)((() => ({
        width: II,
        height: JI
      })), [II, JI])
    }

    function Li(II) {
      var JI;
      const {
        layout: iI,
        orientation: rI,
        selected: mI,
        onSelect: gI,
        onMove: wI,
        canMove: MI,
        actionButtons: uI,
        joystickFixed: xI,
        presence: eI,
        keyNames: HI,
        maxHeight: qI,
        fill: hI = !1,
        apiRef: ZI
      } = II, {
        t: KI
      } = (0, EI.D)(), yI = Di(), cI = (null !== (JI = (0, WI.e)("maxAuraLevel")) && void 0 !== JI ? JI : 0) > 0, nI = iI.hudLayouts[rI], CI = (0, pI.useRef)(null), FI = (0, pI.useRef)(null), AI = (0, pI.useRef)(null), VI = (0, pI.useRef)(null), bI = (0, pI.useRef)(null), tI = (0, pI.useRef)(null), SI = (0, GI.c)(CI).width, TI = hI ? 1 : SI > 0 ? (0, jI.D)(SI, yI.width, yI.height, qI) : 0, dI = (0, pI.useRef)((() => !1)), aI = (0, pI.useCallback)((() => dI.current()), []), OI = `${uI}:${xI}:${cI}`, {
        doc: YI,
        boxes: RI,
        pieces: QI,
        insets: UI,
        keysAbove: lI,
        ready: vI,
        settled: zI
      } = wi(AI, {
        layout: iI,
        orientation: rI,
        viewport: yI,
        replicaKey: OI,
        joystickFixed: xI,
        busy: aI
      }), BI = (0, pI.useCallback)((function(II) {
        YI && function(II, JI, iI, pI, rI) {
          cJ(document, II, JI, iI, pI), "shop" === rI ? Ei(II) : ("bag" !== rI && "inventory" !== rI && "hotbar" !== rI || (0, UJ.c)(II), (0, vJ.e)(II))
        }(YI, II, rI, xI, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
      }), [YI, rI, xI]), IJ = (0, pI.useCallback)((II => {
        if (!YI || !zI) return null;
        BI(II);
        const JI = Ei(YI),
          iI = function(II, JI) {
            let {
              boxes: iI,
              pieces: pI,
              pairHome: rI
            } = II;
            const mI = pI.find((II => DI.o.has(II.id)));
            if (!mI || !rI) return iI;
            const EI = (0, jI.d)(rI),
              gI = JI(mI.id),
              wI = bJ(mI.box) / gI / 2,
              MI = (mI.box.bottom - mI.box.top) / gI / 2;
            return {
              ...iI,
              inventory: {
                left: EI.x - wI,
                top: EI.y - MI,
                right: EI.x + wI,
                bottom: EI.y + MI
              }
            }
          }(ii(YI), (JI => (0, LI.C)(II, rI, JI)[2]));
        return {
          boxes: iI,
          keysAbove: JI,
          shopAlone: gi(YI)
        }
      }), [YI, zI, BI, rI]), iJ = (0, pI.useRef)(null), pJ = (0, pI.useRef)(null), rJ = (0, pI.useRef)(iI);
      rJ.current = iI;
      const mJ = (0, pI.useCallback)((() => {
        null !== iJ.current && (cancelAnimationFrame(iJ.current), iJ.current = null)
      }), []);
      (0, pI.useEffect)((() => mJ), [iI, mJ]);
      const gJ = (0, pI.useRef)(-1 / 0),
        {
          lockable: MJ
        } = II,
        uJ = (0, pI.useCallback)((function(II) {
          let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (BI(II, JI), gJ.current = performance.now(), !zI || 0 === iI.hudLayouts[rI].hudLocked.length) return;
          const pI = iI;
          mJ(), iJ.current = requestAnimationFrame((() => {
            var iI;
            if (iJ.current = null, rJ.current !== pI) return;
            const mI = (null === (iI = pJ.current) || void 0 === iI ? void 0 : iI.from) === pI ? pJ.current.measured : IJ(pI);
            mI && (pJ.current = {
              from: pI,
              measured: mI
            }), BI(mI ? GJ(pI, II, rI, yI, IJ, {
              canKeep: MJ,
              passes: 1,
              before: mI
            }) : II, JI)
          }))
        }), [BI, zI, iI, rI, yI, IJ, MJ, mJ]),
        kJ = RJ({
          preview: (II, JI) => {
            JI ? uJ((0, LI.gb)(iI, rI, II, JI), II) : (mJ(), BI(iI, II))
          },
          stageRef: FI,
          ringRef: VI,
          centreLineRef: bI,
          snapCentre: iI.hudSnapCentre,
          ready: zI,
          measure: II => {
            const JI = YI && vI ? ii(YI).boxes[II] : void 0;
            return JI && (0, jI.l)(JI, yI.width, yI.height) ? JI : null
          },
          k: TI,
          viewport: yI,
          boxes: RI,
          pieces: QI,
          selected: mI,
          insets: UI,
          layout: nI,
          canMove: MI,
          onSelect: gI,
          onMove: (II, JI, iI) => {
            mJ(), wI(II, JI, iI)
          }
        });
      (0, pI.useLayoutEffect)((() => {
        dI.current = kJ.busy
      }), [kJ.busy]);
      const eJ = (0, pI.useRef)([]),
        PJ = (0, pI.useRef)(nI.hudElements);
      (0, pI.useEffect)((() => {
        for (const rI of Object.keys(nI.hudElements)) {
          var II, JI, iI, pI;
          (null !== (II = null === (JI = nI.hudElements[rI]) || void 0 === JI ? void 0 : JI[2]) && void 0 !== II ? II : 1) > (null !== (iI = null === (pI = PJ.current[rI]) || void 0 === pI ? void 0 : pI[2]) && void 0 !== iI ? iI : 1) && MI(rI) && !(0, fI.F)(rI, nI.hudElements[rI]) && eJ.current.push(...(0, DI.L)(rI, lI, MI))
        }
        PJ.current = nI.hudElements
      }), [nI.hudElements, MI, lI]), (0, pI.useEffect)((() => {
        if (!vI) return;
        const II = (0, jI.H)(yI.width, yI.height, UI);
        for (const iI of (0, DI.I)(eJ.current.splice(0), RI, II, MI)) {
          const pI = RI[iI];
          if (!pI || kJ.busy() || !(0, jI.l)(pI, yI.width, yI.height)) continue;
          const rI = (0, jI.K)(pI, II);
          if (0 !== rI.x || 0 !== rI.y) {
            var JI;
            const [II, pI] = null !== (JI = nI.hudElements[iI]) && void 0 !== JI ? JI : [0, 0];
            wI(iI, II + rI.x / yI.width, pI + rI.y / yI.height)
          }
        }
      }), [RI, vI]), (0, pI.useImperativeHandle)(ZI, (() => ({
        setScale: (II, JI) => {
          uJ((0, LI.gb)(iI, rI, II, {
            scale: JI
          }))
        },
        setKeyStyle: II => {
          BI({
            ...iI,
            ...II
          })
        },
        keepLocks: (II, JI) => (mJ(), GJ(II, JI, rI, yI, IJ, {
          canKeep: MJ
        })),
        setSafe: II => {
          const JI = (0, sI.w)(II, yI.width, yI.height, CJ(null !== YI && void 0 !== YI ? YI : document));
          uJ((0, LI.kb)(iI, rI, II)), tI.current && (tI.current.style.inset = JI.map((II => II * TI + "px")).join(" "))
        }
      })), [BI, uJ, IJ, mJ, MJ, YI, iI, rI, yI, TI]);
      const DJ = (0, LI.s)(nI.hudElements),
        LJ = mI ? RI[mI] : void 0,
        XJ = mI ? (0, DI.B)(mI, uI, KI, HI) : "",
        HJ = (0, xJ.t)(yI.width, yI.height),
        qJ = mI ? (0, oI.g)(mI, QI, nI, null !== eI.legacyRow && HJ) : [],
        hJ = new Set((0, fI.z)(nI.hudElements)),
        ZJ = qJ.join(),
        KJ = (0, pI.useRef)(II.onReady);
      KJ.current = II.onReady, (0, pI.useEffect)((() => {
        var II;
        null === (II = KJ.current) || void 0 === II || II.call(KJ, zI)
      }), [zI]);
      const yJ = (0, pI.useRef)(II.onMeasured);
      (0, pI.useLayoutEffect)((() => {
        yJ.current = II.onMeasured
      }));
      const nJ = (0, pI.useRef)({
          layout: null,
          input: "",
          caps: {}
        }),
        FJ = [Ji(QI), yI.width, yI.height, UI.top, UI.right, UI.bottom, UI.left, vI, OI].join("|");
      (0, pI.useEffect)((() => {
        const II = ZJ ? ZJ.split(",") : [],
          JI = () => {
            var JI;
            null === (JI = yJ.current) || void 0 === JI || JI.call(yJ, RI, II, nJ.current.caps)
          };
        let iI;
        const pI = () => {
          const II = rJ.current;
          if (!YI || II === nJ.current.layout && FJ === nJ.current.input) return !1;
          const rI = gJ.current + Mi - performance.now();
          return II === nJ.current.layout && (rI > 0 || aI()) ? (iI = setTimeout((() => {
            pI() && JI()
          }), Math.max(rI, Mi / 4)), !1) : (nJ.current = {
            layout: II,
            input: FJ,
            caps: {
              hotbar: NJ(YI, wJ),
              cluster: ri(YI, (0, jI.H)(yI.width, yI.height, UI), wJ)
            }
          }, !0)
        };
        return pI(), JI(), () => {
          clearTimeout(iI)
        }
      }), [RI, ZJ, YI, yI, UI, FJ, aI]);
      const AJ = II => ({
        left: II.left * TI,
        top: II.top * TI,
        width: (II.right - II.left) * TI,
        height: (II.bottom - II.top) * TI
      });
      return (0, XI.jsx)("div", {
        ref: CI,
        className: kI()("HudPreviewBox", {
          Fill: hI
        }),
        style: {
          height: yI.height * TI
        },
        children: (0, XI.jsxs)("div", {
          ref: FI,
          className: "HudPreviewStage",
          style: {
            width: yI.width * TI,
            height: yI.height * TI
          },
          children: [(0, XI.jsx)("iframe", {
            ref: AI,
            className: "HudPreviewFrame",
            title: KI("hudLayout:preview"),
            "aria-hidden": !0,
            tabIndex: -1,
            style: {
              width: yI.width,
              height: yI.height,
              transform: `scale(${TI})`
            }
          }), YI && (0, NI.createPortal)((0, XI.jsx)(EJ, {
            presence: eI,
            portraitPhone: HJ,
            hidden: DJ,
            actionButtons: uI,
            joystickFixed: xI,
            keysAbove: lI,
            auraBar: cI,
            legacyRow: JJ(eI.legacyRow, nI),
            moved: hJ
          }), YI.body), (0, XI.jsxs)("div", {
            className: "HudPreviewOverlay",
            ...kJ.handlers,
            ...QJ.c,
            children: [(0, XI.jsx)("div", {
              ref: tI,
              className: "HudPreviewSafeZone",
              style: {
                top: UI.top * TI,
                right: UI.right * TI,
                bottom: UI.bottom * TI,
                left: UI.left * TI
              }
            }), QI.map(((II, JI) => {
              let {
                id: iI,
                box: pI
              } = II;
              return (0, XI.jsx)("div", {
                className: "HudPreviewHandle",
                style: AJ((0, jI.t)(pI, oJ / TI))
              }, `${iI}:${JI}`)
            })), nI.hudLocked.map((II => {
              const JI = RI[II];
              return JI && (0, XI.jsx)("span", {
                className: "HudPreviewLockBadge",
                style: {
                  left: JI.right * TI,
                  top: JI.top * TI
                },
                children: (0, XI.jsx)(PI.d, {
                  name: "lock"
                })
              }, II)
            })), (0, XI.jsx)("div", {
              ref: bI,
              className: "HudPreviewCentreLine",
              style: {
                left: yI.width / 2 * TI
              }
            }), mI && LJ && (0, XI.jsx)("div", {
              ref: VI,
              className: kI()("HudPreviewRing", {
                Fixed: !MI(mI),
                Overlap: qJ.length > 0
              }),
              style: AJ(LJ),
              children: (0, XI.jsx)("span", {
                className: kI()("HudPreviewRingLabel", Pi(mI, XJ, RI, TI, yI)),
                children: XJ
              })
            })]
          })]
        })
      })
    }
    var Xi = iI(5787);
    const Hi = 6;
    const qi = "hudFullScreen";

    function Zi(II) {
      let {
        onScale: JI,
        onHidden: iI,
        onReset: rI,
        locked: mI,
        lockable: gI,
        onLocked: wI,
        onClose: MI,
        ...xI
      } = II;
      const {
        t: kI
      } = (0, EI.D)(), eI = (0, pI.useRef)(null);
      (0, AI.m)("popup", eI, MI),
      function(II) {
        const JI = (0, pI.useRef)(II);
        JI.current = II, (0, pI.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [qi]: !0
          }, "");
          let II = !1;
          const iI = () => {
            II = !0, JI.current()
          };
          return window.addEventListener("popstate", iI), () => {
            var JI;
            window.removeEventListener("popstate", iI), !II && null !== (JI = window.history.state) && void 0 !== JI && JI[qi] && window.history.back()
          }
        }), [])
      }(MI), (0, pI.useEffect)((() => {
        function II(II) {
          "Escape" === II.key && (II.stopPropagation(), MI())
        }
        return window.addEventListener("keydown", II, !0), () => {
          window.removeEventListener("keydown", II, !0)
        }
      }), [MI]);
      const {
        selected: PI
      } = xI, DI = (0, pI.useRef)(null), LI = (0, pI.useRef)(null), [HI, qI] = (0, pI.useState)(!1);
      (0, Xi.c)(LI, !HI);
      const [hI, ZI] = (0, pI.useState)(null), [KI, yI] = (0, pI.useState)([]), [cI, nI] = gJ(), CI = (0, pI.useRef)(xI.selected);
      CI.current = xI.selected;
      const FI = (0, pI.useRef)({}),
        bI = (0, pI.useCallback)((() => {
          const II = DI.current;
          II && ZI(function(II, JI, iI) {
            var pI;
            const {
              innerWidth: rI,
              innerHeight: mI
            } = window, EI = II.offsetWidth, gI = II.offsetHeight, wI = Math.max(nJ()[0], Hi), MI = [];
            for (const kI of [wI, .2 * mI, .5 * mI - gI / 2, .33 * mI])
              for (const II of [.5, .3, .7]) MI.push({
                left: Math.max(0, Math.min(rI - EI - Hi, Math.max(Hi, rI * II - EI / 2))),
                top: kI
              });
            const uI = MI.map((II => ({
                left: II.left - Hi,
                top: II.top - Hi,
                right: II.left + EI + Hi,
                bottom: II.top + gI + Hi
              }))),
              xI = Ii(JI, iI);
            return MI[(0, jI.v)(uI, xI, {
              avoid: iI && null !== (pI = JI[iI]) && void 0 !== pI ? pI : null
            })]
          }(II, FI.current, CI.current))
        }), []),
        WI = (0, pI.useCallback)(((II, JI, iI) => {
          yI(JI), nI(iI), FI.current = II, bI()
        }), [bI, nI]);
      return (0, pI.useLayoutEffect)(bI, [xI.selected, bI]), (0, NI.createPortal)((0, XI.jsxs)("div", {
        ref: eI,
        className: "HudFullScreenEditor",
        children: [(0, XI.jsx)(Li, {
          ...xI,
          maxHeight: window.innerHeight,
          fill: !0,
          onMeasured: WI,
          onReady: qI,
          lockable: gI
        }), (0, XI.jsxs)(VI.d, {
          level: 2,
          surface: "hud",
          ref: DI,
          className: "HudFullScreenToolbar",
          style: null === hI ? void 0 : {
            left: hI.left,
            top: hI.top,
            transform: "none"
          },
          children: [(0, XI.jsx)("div", {
            ref: LI,
            className: "HudFullScreenControls",
            children: (0, XI.jsx)(uJ, {
              selected: PI,
              layout: xI.layout.hudLayouts[xI.orientation],
              actionButtons: xI.actionButtons,
              keyNames: xI.keyNames,
              overlaps: KI,
              scaleCaps: cI,
              onScale: JI,
              onHidden: iI,
              onReset: rI,
              locked: mI,
              lockable: gI,
              onLocked: wI,
              joystickFixed: xI.joystickFixed
            })
          }), (0, XI.jsx)(uI.g, {
            className: "HudFullScreenDone",
            onClick: MI,
            padDefaultFocus: !0,
            children: kI("hudLayout:done")
          })]
        })]
      }), document.body)
    }
    var Ki = iI(12615);
    const yi = [{
        colour: iI(4439).d,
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
      ci = 250;

    function ni(II) {
      let {
        colour: JI,
        previewApi: iI
      } = II;
      const {
        t: mI
      } = (0, EI.D)(), [gI, wI] = (0, pI.useState)(null), MI = (0, pI.useRef)(null), uI = (0, pI.useRef)(), xI = (0, pI.useRef)(!1), kI = (0, pI.useCallback)((() => {
        clearTimeout(uI.current), null !== MI.current && ((0, LI.U)(MI.current), MI.current = null)
      }), []);
      return (0, pI.useEffect)((() => kI), [kI]), (0, XI.jsx)(Ki.e, {
        label: mI("hudLayout:keyColour"),
        value: null !== gI && void 0 !== gI ? gI : JI,
        swatches: yi.map((II => ({
          colour: II.colour,
          label: mI(`hudLayout:keyColour_${II.name}`)
        }))),
        customLabel: mI("hudLayout:keyColourCustom"),
        onChange: II => {
          var JI;
          MI.current = II, wI(II), null === (JI = iI.current) || void 0 === JI || JI.setKeyStyle({
            hudKeyColour: II
          }), clearTimeout(uI.current), uI.current = setTimeout((() => {
            kI(), wI(null)
          }), ci), xI.current || (xI.current = !0, (0, rI.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: "colour"
          }))
        }
      })
    }
    const Ci = iI(1432).b ? ".SettingsMenu" : ".SettingsMenuRight",
      Fi = 150,
      Ni = 1500;
    const Ai = II => `${Math.round(100*II)}%`;

    function Vi(II) {
      let {
        info: JI,
        tuple: iI,
        props: pI
      } = II;
      const {
        t: rI
      } = (0, EI.D)();
      return (0, XI.jsx)(wI.j, {
        name: rI("hudLayout:size"),
        min: LI.j,
        max: LI.i,
        step: wJ,
        initValue: iI[2],
        disabled: pI.locked.has(JI.id),
        selectableMax: pI.scaleCaps[JI.id],
        cappedNote: rI("hudLayout:sizeCapped"),
        format: Ai,
        onChange: II => {
          pI.onScalePreview(JI.id, II)
        },
        onChangeComplete: II => {
          pI.onScale(JI.id, II)
        }
      })
    }

    function bi(II) {
      const {
        t: JI
      } = (0, EI.D)(), {
        present: iI,
        elements: rI,
        selected: mI,
        onSelect: gI,
        onHidden: wI,
        onReset: MI,
        note: uI,
        actionButtons: xI,
        keyNames: eI,
        sizeBesidePreview: PI,
        locked: HI,
        lockable: yI,
        onLocked: cI
      } = II, {
        rowIconsOpen: nI,
        onRowIconsOpen: CI
      } = II, FI = (0, pI.useRef)(null), NI = null !== mI && (nI || !(0, LI.P)(mI));
      return (0, pI.useEffect)((() => {
        var II;
        const JI = mI ? null === (II = FI.current) || void 0 === II ? void 0 : II.querySelector(`[data-hud-row="${mI}"]`) : null;
        if (!JI) return;
        const iI = JI.closest(Ci),
          pI = performance.now();
        let rI = null;
        const EI = () => {
            clearInterval(wI), null === iI || void 0 === iI || iI.removeEventListener("scroll", gI)
          },
          gI = () => {
            dJ() || EI()
          },
          wI = setInterval((() => {
            const II = performance.now();
            II - pI > Ni ? EI() : dJ() ? rI = null : null === rI ? rI = II : II - rI >= Fi && (EI(), function(II) {
              var JI;
              const iI = II.closest(Ci),
                pI = null === (JI = II.closest(".HudLayoutSettings")) || void 0 === JI ? void 0 : JI.querySelector(".HudLayoutPreviewBox");
              if (!iI || !pI) return;
              const rI = pI.getBoundingClientRect().bottom + 8,
                mI = iI.getBoundingClientRect().bottom - 8,
                EI = II.getBoundingClientRect();
              EI.top < rI ? iI.scrollBy({
                top: EI.top - rI,
                behavior: "smooth"
              }) : EI.bottom > mI && iI.scrollBy({
                top: Math.min(EI.bottom - mI, EI.top - rI),
                behavior: "smooth"
              })
            }(JI))
          }), 50);
        return null === iI || void 0 === iI || iI.addEventListener("scroll", gI, {
          passive: !0
        }), EI
      }), [mI, NI]), (0, XI.jsx)("div", {
        ref: FI,
        className: "SettingBoxGroup HudElementList",
        children: DI.m.filter((II => iI.has(II.id) && (nI || !(0, LI.P)(II.id)))).map((iI => {
          const pI = (0, LI.F)(rI, iI.id),
            EI = (0, LI.v)(rI, iI.id),
            FI = iI.id === mI,
            NI = !PI,
            AI = uI(iI.id, FI);
          return (0, XI.jsxs)("div", {
            "data-hud-row": iI.id,
            className: kI()("SettingBox HudElementRow", {
              Open: FI,
              Hidden: EI,
              Child: void 0 !== iI.parent,
              Grandchild: (0, DI.u)(iI.id).length > 1
            }),
            children: [(0, XI.jsxs)("div", {
              className: "HudElementRowHead",
              children: [(0, XI.jsx)("button", {
                type: "button",
                className: "HudElementRowName",
                "aria-expanded": NI ? FI : void 0,
                onClick: () => {
                  gI(iI.id)
                },
                children: (0, XI.jsxs)("span", {
                  className: "HudElementRowLabel",
                  children: [(0, DI.B)(iI.id, xI, JI, eI), 1 !== pI[2] && !(FI && NI) && (0, XI.jsxs)(XI.Fragment, {
                    children: [" ", (0, XI.jsx)("span", {
                      className: "HudElementRowSize",
                      children: Ai(pI[2])
                    })]
                  }), NI && (0, XI.jsxs)(XI.Fragment, {
                    children: [" ", (0, XI.jsx)("span", {
                      className: "HudElementRowChevron",
                      children: "\u25be"
                    })]
                  })]
                })
              }), (0, XI.jsx)(ZI, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: iI.id,
                actionButtons: xI,
                keyNames: eI,
                locked: HI.has(iI.id),
                lockable: yI(iI.id),
                onLocked: cI
              }), "menu" === iI.id && (0, XI.jsx)(KI, {
                className: "HudElementRowIcon",
                open: nI,
                name: (0, DI.B)(iI.id, xI, JI, eI),
                onToggle: CI
              }), "menu" !== iI.id && (0, XI.jsx)(qI, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: iI.id,
                elements: rI,
                actionButtons: xI,
                keyNames: eI,
                onHidden: wI
              }), (0, XI.jsx)(hI, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                onlyWhenMoved: !0,
                locked: HI.has(iI.id),
                id: iI.id,
                elements: rI,
                actionButtons: xI,
                keyNames: eI,
                onReset: MI
              })]
            }), FI && NI && (0, XI.jsx)(Vi, {
              info: iI,
              tuple: pI,
              props: II
            }), AI && (0, XI.jsx)("div", {
              className: "HudElementNote",
              children: AI
            })]
          }, iI.id)
        }))
      })
    }
    const Wi = 130,
      Gi = 190,
      ji = 12;

    function oi(II) {
      let {
        preview: JI,
        quick: iI,
        onFullScreen: rI,
        resting: mI,
        onSidePanel: gI
      } = II;
      const {
        t: wI
      } = (0, EI.D)(), MI = Di(), xI = (0, pI.useRef)(null), {
        width: kI
      } = (0, GI.c)(xI), eI = Math.floor(MI.width * Math.min(1, JI.maxHeight / MI.height)), DI = kI - eI - ji, LI = DI >= Wi, HI = kI > 0;
      (0, pI.useEffect)((() => {
        HI && gI(LI)
      }), [HI, LI, gI]);
      const qI = (0, jI.D)(LI ? eI : kI, MI.width, MI.height, JI.maxHeight),
        hI = mI ? (0, XI.jsx)("div", {
          className: "HudPreviewResting",
          style: {
            height: MI.height * qI
          }
        }) : (0, XI.jsx)(Li, {
          ...JI
        }),
        ZI = II => (0, XI.jsxs)(uI.V, {
          className: "HudLayoutFullScreenButton",
          ariaLabel: wI("hudLayout:fullScreen"),
          analyticsClick: {
            id: "hud_layout.full_screen"
          },
          onClick: rI,
          children: [(0, XI.jsx)(PI.d, {
            name: "expand"
          }), II && (0, XI.jsx)("span", {
            children: wI("hudLayout:fullScreen")
          })]
        });
      return (0, XI.jsxs)("div", {
        ref: xI,
        className: "SettingBox HudLayoutPreviewBox",
        children: [kI > 0 && LI && (0, XI.jsxs)("div", {
          className: "HudLayoutPreviewRow",
          children: [(0, XI.jsx)("div", {
            style: {
              width: eI
            },
            children: hI
          }), (0, XI.jsx)("div", {
            className: "HudLayoutSidePanel",
            children: (0, XI.jsx)(uJ, {
              selected: JI.selected,
              ...iI,
              joystickFixed: JI.joystickFixed,
              extra: ZI(!JI.selected || DI >= Gi + 88)
            })
          })]
        }), kI > 0 && !LI && (0, XI.jsxs)(XI.Fragment, {
          children: [hI, (0, XI.jsx)("div", {
            className: "HudLayoutCornerButton",
            children: ZI(!1)
          })]
        })]
      })
    }
    var fi = iI(4515),
      si = iI(6945);
    const ti = 2,
      Si = II => {
        const JI = sI.r * ("sides" === II ? window.innerWidth : window.innerHeight);
        return Math.min(64, Math.floor(JI / ti) * ti)
      };

    function Ti(II, JI, iI) {
      const [pI, rI, mI, EI] = II;
      return "sides" === JI ? [pI, iI, mI, iI] : [iI, rI, iI, EI]
    }
    const di = [null, null, null, null],
      ai = II => `${II}px`;

    function Oi(II) {
      let {
        safe: JI,
        onPreview: iI,
        onCommit: mI
      } = II;
      const {
        t: gI
      } = (0, EI.D)(), MI = (0, sI.w)(null !== JI && void 0 !== JI ? JI : di, window.innerWidth, window.innerHeight, CJ(document).map(Math.round)), xI = (0, pI.useRef)(null !== JI && void 0 !== JI ? JI : di);
      xI.current = null !== JI && void 0 !== JI ? JI : di;
      const kI = II => {
        const JI = Math.min(Si(II), "sides" === II ? Math.max(MI[1], MI[3]) : Math.max(MI[0], MI[2]));
        return (0, XI.jsx)(wI.j, {
          name: gI("sides" === II ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
          min: 0,
          max: Si(II),
          step: ti,
          initValue: JI,
          format: ai,
          onChange: JI => {
            iI(Ti(xI.current, II, JI))
          },
          onChangeComplete: pI => {
            if (pI === JI) return void iI(xI.current);
            const EI = Ti(xI.current, II, pI);
            xI.current = EI, mI(EI), (0, rI.reportAnalyticsClick)({
              id: "hud_layout.safe_zone",
              value: II
            })
          }
        })
      };
      return (0, XI.jsxs)("div", {
        className: "SettingBoxGroup HudSafeZone",
        children: [(0, XI.jsxs)("div", {
          className: "SettingBox HudSafeZoneHeader",
          children: [(0, XI.jsx)("div", {
            children: gI("hudLayout:safeZone")
          }), (0, XI.jsx)(uI.V, {
            active: null === JI,
            pressed: null === JI,
            onClick: () => {
              mI(null)
            },
            children: gI("hudLayout:safeZoneAuto")
          })]
        }), kI("sides"), kI("ends")]
      })
    }
    const Yi = {
      cluster: "hudLayout:clusterNote",
      inventory: "hudLayout:inventoryNote",
      menu: "hudLayout:menuNote",
      sprint: "hudLayout:sprintNote",
      effects: "hudLayout:effectsNote",
      zoom: "hudLayout:zoomNote",
      drop: "hudLayout:dropNote"
    };

    function Ri() {
      let {
        legacyRow: II = null
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        t: JI
      } = (0, EI.D)(), iI = (0, LI.db)(), {
        clientEscMenuOptions: MI
      } = (0, mI.o)(["clientEscMenuOptions"]), xI = (0, fi.i)(), kI = iI.hudLayouts[xI], [eI, PI] = (0, pI.useState)(null), {
        rowIconsOpen: HI,
        onRowIconsOpen: qI,
        select: hI
      } = function(II, JI) {
        const [iI, rI] = (0, pI.useState)((() => LI.I.some((JI => void 0 !== II.hudElements[JI] || II.hudLocked.includes(JI))))), mI = (0, pI.useCallback)((II => {
          JI(II), (0, LI.P)(II) && rI(!0)
        }), [JI]);
        return {
          rowIconsOpen: iI,
          onRowIconsOpen: rI,
          select: mI
        }
      }(kI, PI), [ZI, KI] = (0, pI.useState)([]), [yI, cI] = (0, pI.useState)(null), [nI, NI] = gJ(), AI = (0, pI.useCallback)(((II, JI, iI) => {
        KI(JI), NI(iI);
        const pI = Object.keys(II);
        cI((II => (null === II || void 0 === II ? void 0 : II.size) === pI.length && pI.every((JI => II.has(JI))) ? II : new Set(pI)))
      }), [NI]), {
        gameState: VI
      } = (0, mI.o)(["gameState"]), [bI] = (0, pI.useState)((() => "inGame" === VI ? (0, dI.t)(document, II) : dI.c)), WI = (0, pI.useRef)(null), GI = (0, pI.useRef)(null), jI = function(II) {
        const [JI, iI] = (0, pI.useState)((() => .4 * window.innerHeight));
        return (0, pI.useLayoutEffect)((() => {
          var JI;
          const pI = null === (JI = II.current) || void 0 === JI ? void 0 : JI.closest(Ci);
          if (!pI) return;
          const rI = () => {
            const II = pI.clientHeight < Qi ? .4 : .5;
            iI(Math.max(80, pI.clientHeight * II - 24))
          };
          rI();
          const mI = new ResizeObserver(rI);
          return mI.observe(pI), () => {
            mI.disconnect()
          }
        }), [II]), JI
      }(GI), oI = (0, si.u)(MI.joystickMode), sI = MI.touchActionButtons, tI = (0, pI.useMemo)((() => (0, dI.r)(bI, sI)), [bI, sI]), SI = (0, pI.useMemo)((() => new Set((0, dI.p)(bI, sI).map((II => dI.d[II])))), [bI, sI]);
      (0, pI.useEffect)((() => {
        (0, rI.reportAnalyticsClick)({
          id: "hud_layout.open"
        })
      }), []);
      const [TI, aI] = (0, pI.useState)(!1), [OI, YI] = (0, pI.useState)(!1), RI = (0, pI.useRef)(null);
      (0, Xi.c)(RI, !OI);
      const [QI, UI] = (0, pI.useState)(!1), lI = (0, pI.useCallback)((() => {
        UI(!1)
      }), []), vI = (0, pI.useMemo)((() => new Set(kI.hudLocked)), [kI.hudLocked]), zI = II => {
        var JI, iI;
        const pI = (0, LI.q)(),
          rI = II(pI);
        (0, LI._)(null !== (JI = null === (iI = WI.current) || void 0 === iI ? void 0 : iI.keepLocks(pI, rI)) && void 0 !== JI ? JI : rI)
      }, BI = (II, JI) => {
        zI((iI => (0, LI.gb)(iI, xI, II, JI)))
      }, IJ = (II, JI, iI) => {
        BI(II, {
          dx: JI,
          dy: iI
        }), (0, rI.reportAnalyticsClick)({
          id: "hud_layout.edit",
          value: `move:${II}`
        })
      }, JJ = (II, JI) => {
        zI((iI => (0, LI.jb)(iI, xI, II, JI)))
      }, iJ = II => ("joystick" !== II || oI) && !(0, fI.F)(II, kI.hudElements[II]), pJ = II => ("joystick" !== II || oI) && !vI.has(II), rJ = new Set(DI.m.map((II => II.id)).filter((II => {
        const JI = null !== bI.legacyRow && (0, LI.P)(II) && !bI.legacyRow.rowIcons.includes(II) || LI.z[II].hiddenByDefault && !(0, dI.o)(bI, II);
        return null === yI || yI.has(II) || (0, LI.v)(kI.hudElements, II) && !JI
      }))), mJ = {
        present: rJ,
        actionButtons: sI,
        keyNames: tI,
        scaleCaps: nI,
        sizeBesidePreview: TI,
        elements: kI.hudElements,
        selected: eI,
        onSelect: hI,
        rowIconsOpen: HI,
        onRowIconsOpen: qI,
        onScalePreview: (II, JI) => {
          var iI;
          null === (iI = WI.current) || void 0 === iI || iI.setScale(II, JI)
        },
        onScale: (II, JI) => {
          BI(II, {
            scale: JI
          }), (0, rI.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `size:${II}`
          })
        },
        onHidden: (II, JI) => {
          BI(II, {
            hidden: JI
          }), (0, rI.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `${JI?"hide":"show"}:${II}`
          })
        },
        onReset: II => {
          BI(II, LI.e)
        },
        locked: vI,
        lockable: iJ,
        onLocked: JJ,
        note: (II, iI) => {
          const pI = iI && ZI.length > 0 ? JI("hudLayout:overlapsNote", {
            names: (0, DI.x)(ZI, sI, JI, tI)
          }) : null;
          if (iI && CI(II, oI)) return (0, XI.jsxs)(XI.Fragment, {
            children: [pI && (0, XI.jsx)("span", {
              children: pI
            }), (0, XI.jsx)("span", {
              children: JI("hudLayout:floatingJoystickNote")
            }), !TI && (0, XI.jsx)(FI, {})]
          });
          if (pI) return pI;
          const rI = iI && vI.has(II) ? JI("hudLayout:lockedNote") : null,
            mI = iI && SI.has(II) ? JI("hudLayout:contextSlotNote") : null;
          if (rI || mI) return (0, XI.jsxs)(XI.Fragment, {
            children: [rI && (0, XI.jsx)("span", {
              children: rI
            }), mI && (0, XI.jsx)("span", {
              children: mI
            })]
          });
          if (iI && (0, fI.F)(II, kI.hudElements[II]) && pJ(II)) return JI("hudLayout:rowIconNote");
          const EI = Yi[II];
          return iI && EI ? JI(EI) : (0, DI.F)(II) && (0, LI.v)(kI.hudElements, II) ? JI("hudLayout:inventoryHiddenNote", {
            name: (0, DI.B)(II, sI, JI, tI)
          }) : null
        }
      };
      return (0, XI.jsxs)("div", {
        ref: GI,
        className: "HudLayoutSettings",
        children: [(0, XI.jsxs)("div", {
          ref: RI,
          className: "HudLayoutBody",
          children: [(0, XI.jsx)("div", {
            className: "HudLayoutOrientation",
            children: JI("landscape" === xI ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
          }), (0, XI.jsx)(oi, {
            preview: {
              layout: iI,
              orientation: xI,
              selected: eI,
              onSelect: hI,
              onMove: IJ,
              canMove: pJ,
              actionButtons: sI,
              joystickFixed: oI,
              presence: bI,
              keyNames: tI,
              maxHeight: jI,
              apiRef: WI,
              onMeasured: AI,
              onReady: YI,
              lockable: iJ
            },
            quick: {
              layout: kI,
              actionButtons: sI,
              keyNames: tI,
              scaleCaps: nI,
              overlaps: ZI,
              onScale: mJ.onScale,
              onHidden: mJ.onHidden,
              onReset: mJ.onReset,
              locked: vI,
              lockable: iJ,
              onLocked: JJ
            },
            onFullScreen: () => {
              UI(!0)
            },
            resting: QI,
            onSidePanel: aI
          }), QI && (0, XI.jsx)(Zi, {
            layout: iI,
            orientation: xI,
            selected: eI,
            onSelect: hI,
            onMove: IJ,
            canMove: pJ,
            actionButtons: sI,
            joystickFixed: oI,
            presence: bI,
            keyNames: tI,
            onScale: mJ.onScale,
            onHidden: mJ.onHidden,
            onReset: mJ.onReset,
            locked: vI,
            lockable: iJ,
            onLocked: JJ,
            apiRef: WI,
            onClose: lI
          }), (0, XI.jsx)(Oi, {
            safe: kI.hudSafe,
            onCommit: II => {
              zI((JI => (0, LI.kb)(JI, xI, II)))
            },
            onPreview: II => {
              var JI;
              null === (JI = WI.current) || void 0 === JI || JI.setSafe(II)
            }
          }), (0, XI.jsx)(wI.e, {
            label: JI("hudLayout:snapCentre"),
            checked: iI.hudSnapCentre,
            onClick: II => {
              (0, LI.Y)(II)
            },
            circleInfoText: JI("hudLayout:snapCentreInfo")
          }), (0, XI.jsx)(bi, {
            ...mJ
          }), (0, XI.jsx)(wI.i, {
            label: JI("hudLayout:shape"),
            options: LI.J.map((II => ({
              value: II,
              label: JI(`hudLayout:shape_${II}`)
            }))),
            value: iI.hudShape,
            onChange: II => {
              zI((JI => ({
                ...JI,
                hudShape: II
              }))), (0, rI.reportAnalyticsClick)({
                id: "hud_layout.shape",
                value: II
              })
            }
          }), (0, XI.jsx)(wI.j, {
            name: JI("hudLayout:opacity"),
            min: LI.h,
            max: 1,
            step: .05,
            initValue: iI.hudKeyOpacity,
            format: II => `${Math.round(100*II)}%`,
            circleInfoText: JI("hudLayout:opacityInfo"),
            onChange: II => {
              var JI;
              null === (JI = WI.current) || void 0 === JI || JI.setKeyStyle({
                hudKeyOpacity: II
              })
            },
            onChangeComplete: II => {
              (0, LI.X)(II), (0, rI.reportAnalyticsClick)({
                id: "hud_layout.edit",
                value: "opacity"
              })
            }
          }), (0, XI.jsx)(ni, {
            colour: iI.hudKeyColour,
            previewApi: WI
          })]
        }), (0, XI.jsx)(uI.Q, {
          className: "HudLayoutResetAll",
          analyticsClick: {
            id: "hud_layout.reset_all"
          },
          onClick: () => {
            !async function() {
              const II = gI.NotificationProvider.showPromptPopup({
                title: "hudLayout:resetAllTitle",
                subtitle: "hudLayout:resetAllSubtitle",
                confirmText: "hudLayout:resetAllConfirm",
                cancelText: "general:cancel",
                destructive: !0
              });
              !0 === await II.getResult() && (0, LI.Q)()
            }()
          },
          children: JI("hudLayout:resetAll")
        })]
      })
    }
    const Qi = 350;

    function Ui(II) {
      let {
        Editor: JI = Ri
      } = II;
      const {
        t: iI
      } = (0, EI.D)(), [rI, mI] = (0, pI.useState)(!1), gI = (0, pI.useRef)(null);
      return (0, pI.useEffect)((() => {
        var II;
        rI && (null === (II = gI.current) || void 0 === II || II.scrollIntoView({
          block: "start",
          behavior: "smooth"
        }))
      }), [rI]), (0, XI.jsxs)("div", {
        className: "HudLayoutSection",
        children: [(0, XI.jsx)(MI.e, {
          ref: gI,
          icon: "arrows-up-down-left-right",
          title: iI("hudLayout:title"),
          sub: iI("hudLayout:entrySub"),
          expanded: rI,
          onClick: () => {
            mI(!rI)
          }
        }), rI && (0, XI.jsx)(JI, {})]
      })
    }
  },
  12229: (II, JI, iI) => {
    iI.d(JI, {
      b: () => XI,
      c: () => LI,
      g: () => uI,
      j: () => HI,
      n: () => qI,
      r: () => kI
    });
    var pI = iI(2327),
      rI = iI(2424);
    const mI = II => II >= 56320 && II <= 57343,
      EI = II => II >= 55296 && II <= 56319,
      gI = (II, JI) => JI >= 2 && mI(II.charCodeAt(JI - 1)) && EI(II.charCodeAt(JI - 2)) ? JI - 2 : Math.max(0, JI - 1),
      wI = (II, JI) => {
        let iI;
        var pI, rI;
        return iI = II.start !== II.end ? JI < 0 ? II.start : II.end : JI < 0 ? gI(II.value, II.start) : (pI = II.value, (rI = II.start) + 1 < pI.length && EI(pI.charCodeAt(rI)) && mI(pI.charCodeAt(rI + 1)) ? rI + 2 : Math.min(pI.length, rI + 1)), {
          value: II.value,
          start: iI,
          end: iI
        }
      },
      MI = ["text", "search", "url", "email", "tel", "password", "number"],
      uI = II => !(!(0, rI.g)(II) || II.isContentEditable || II.hasAttribute("data-pad-no-osk")) && (II instanceof HTMLTextAreaElement || II instanceof HTMLInputElement && MI.includes(II.type)),
      xI = II => null !== II.selectionStart,
      kI = II => {
        var JI, iI;
        const {
          value: pI
        } = II;
        return {
          value: pI,
          start: null !== (JI = II.selectionStart) && void 0 !== JI ? JI : pI.length,
          end: null !== (iI = II.selectionEnd) && void 0 !== iI ? iI : pI.length
        }
      },
      eI = (II, JI, iI) => {
        if (II.readOnly) return;
        const rI = II instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(rI, "value").set.call(II, JI.value), xI(II) && II.setSelectionRange(JI.start, JI.end), (0, pI.d)(II, new InputEvent("input", {
          bubbles: !0,
          inputType: iI
        }))
      };
    let PI = !1;
    const DI = (II, JI) => !!document.execCommand(II, !1, JI) || (PI || (PI = !0, console.warn(`execCommand("${II}") failed; the on-screen keyboard is setting the value directly`)), !1),
      LI = (II, JI) => {
        DI("insertText", JI) || eI(II, function(II, JI) {
          let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
          const pI = II.value.slice(0, II.start),
            rI = II.value.slice(II.end);
          let mI = iI < 0 ? JI.length : Math.max(0, iI - pI.length - rI.length);
          mI > 0 && mI < JI.length && EI(JI.charCodeAt(mI - 1)) && mI--;
          const gI = JI.slice(0, mI),
            wI = pI.length + gI.length;
          return {
            value: pI + gI + rI,
            start: wI,
            end: wI
          }
        }(kI(II), JI, II.maxLength), "insertText")
      },
      XI = II => {
        DI("delete") || eI(II, (II => {
          const JI = II.start === II.end ? gI(II.value, II.start) : II.start;
          return {
            value: II.value.slice(0, JI) + II.value.slice(II.end),
            start: JI,
            end: JI
          }
        })(kI(II)), "deleteContentBackward")
      },
      HI = (II, JI) => {
        if (!xI(II)) return;
        const iI = wI(kI(II), JI);
        II.setSelectionRange(iI.start, iI.end)
      },
      qI = II => {
        xI(II) && 0 === II.selectionStart && 0 === II.selectionEnd && II.setSelectionRange(II.value.length, II.value.length)
      }
  },
  12454: (II, JI, iI) => {
    iI.d(JI, {
      b: () => wI,
      f: () => mI,
      j: () => EI,
      l: () => rI,
      o: () => gI
    });
    var pI = iI(2710);
    const rI = "controllerPadShopOpen",
      mI = II => pI.o.includes(II),
      EI = II => Object.values(II).some((II => !1 !== II.canBuy && !II.isRewardedAd)),
      gI = (II, JI, iI) => {
        var pI, rI, EI, gI;
        const wI = II.filter((II => !mI(II))),
          MI = null !== JI && II.includes(JI) ? JI : null;
        return null !== MI && !mI(MI) && iI(MI) ? MI : null !== (pI = null !== (rI = null !== (EI = null !== (gI = wI.find(iI)) && void 0 !== gI ? gI : wI[0]) && void 0 !== EI ? EI : MI) && void 0 !== rI ? rI : II[0]) && void 0 !== pI ? pI : null
      },
      wI = II => II.userInput || II.isRewardedAd || "boolean" === typeof II.isSelected ? null : JSON.stringify([II.image, II.cost, II.currency, II.amount, II.customTitle, II.buyButtonText, II.description, II.canBuy])
  },
  12487: (II, JI, iI) => {
    iI.d(JI, {
      c: () => MI,
      d: () => uI
    });
    var pI = iI(66),
      rI = iI(2002),
      mI = iI(2670),
      EI = iI(1946),
      gI = iI(1974),
      wI = iI(1453);
    const MI = () => {
        const II = (0, EI.u)();
        if ((0, pI.useEffect)((() => {
            (0, EI.o)()
          }), []), !II) return null;
        const {
          ControllerCategory: JI
        } = II;
        return (0, wI.jsx)(gI.c, {
          children: (0, wI.jsx)(JI, {})
        })
      },
      uI = () => {
        var II;
        const JI = (0, EI.u)(),
          [, iI] = (0, pI.useReducer)((II => II + 1), 0);
        return (0, rI.d)(mI.e, iI), null !== (II = null === JI || void 0 === JI ? void 0 : JI.hasActivePad()) && void 0 !== II && II
      }
  },
  12216: (II, JI, iI) => {
    iI.d(JI, {
      B: () => MI,
      C: () => CI,
      D: () => KI,
      G: () => yI,
      K: () => LI,
      M: () => wI,
      Q: () => uI,
      d: () => XI,
      f: () => nI,
      j: () => ZI,
      l: () => hI,
      p: () => PI,
      t: () => DI,
      v: () => kI,
      w: () => eI,
      x: () => cI
    });
    var pI = iI(19),
      rI = iI(2327),
      mI = iI(12222),
      EI = iI(12229),
      gI = iI(3227);
    const wI = II => (0, EI.g)(II),
      MI = II => {
        const JI = II.getBoundingClientRect();
        return {
          x: JI.left + JI.width / 2,
          y: JI.top + JI.height / 2
        }
      },
      uI = (II, JI, iI) => ({
        bubbles: !0,
        cancelable: !0,
        composed: !0,
        view: window,
        clientX: II.x,
        clientY: II.y,
        screenX: II.x,
        screenY: II.y,
        button: JI,
        buttons: iI,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: !0
      }),
      xI = (II, JI) => {
        (0, rI.d)(II, JI)
      },
      kI = function(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const pI = 0 === iI ? 1 : 2;
        xI(II, new PointerEvent("pointerdown", uI(JI, iI, pI))), xI(II, new MouseEvent("mousedown", uI(JI, iI, pI)))
      },
      eI = function(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        xI(II, new PointerEvent("pointerup", uI(JI, iI, 0))), xI(II, new MouseEvent("mouseup", uI(JI, iI, 0)))
      },
      PI = function(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        kI(II, JI, iI), eI(II, JI, iI), xI(II, 0 === iI ? new MouseEvent("click", uI(JI, 0, 0)) : new MouseEvent("contextmenu", uI(JI, 2, 0)))
      },
      DI = function(II, JI, iI) {
        let {
          leaveBelow: pI = null,
          enterBelow: rI = null
        } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        if (II !== JI) {
          if (null !== II && void 0 !== II && II.isConnected) {
            const rI = {
              ...uI(iI, 0, 0),
              relatedTarget: JI
            };
            xI(II, new PointerEvent("pointerout", rI)), xI(II, new MouseEvent("mouseout", rI));
            const mI = II => !!JI && II.contains(JI) || !!pI && II.contains(pI);
            for (let JI = II; JI && !mI(JI); JI = JI.parentElement) xI(JI, new PointerEvent("pointerleave", {
              ...rI,
              bubbles: !1
            })), xI(JI, new MouseEvent("mouseleave", {
              ...rI,
              bubbles: !1
            }))
          }
          if (JI) {
            const pI = {
              ...uI(iI, 0, 0),
              relatedTarget: II
            };
            xI(JI, new PointerEvent("pointerover", pI)), xI(JI, new MouseEvent("mouseover", pI));
            const mI = [],
              EI = JI => !(null === II || void 0 === II || !II.isConnected) && JI.contains(II) || !!rI && JI.contains(rI);
            for (let II = JI; II && !EI(II); II = II.parentElement) mI.push(II);
            for (const II of mI.reverse()) xI(II, new PointerEvent("pointerenter", {
              ...pI,
              bubbles: !1
            })), xI(II, new MouseEvent("mouseenter", {
              ...pI,
              bubbles: !1
            }));
            xI(JI, new PointerEvent("pointermove", uI(iI, 0, 0))), xI(JI, new MouseEvent("mousemove", uI(iI, 0, 0)))
          }
        } else JI && (xI(JI, new PointerEvent("pointermove", uI(iI, 0, 0))), xI(JI, new MouseEvent("mousemove", uI(iI, 0, 0))))
      },
      LI = II => {
        pI.p.Mx(mI.h, II)
      },
      XI = II => {
        if (wI(II)) return void LI(II);
        const JI = II.hasAttribute("data-pad-focusable") ? II.querySelector("a[href]") : null,
          iI = null !== JI && void 0 !== JI ? JI : II;
        PI(iI, MI(iI))
      },
      HI = ".Dropdown-root.is-open",
      qI = II => {
        const JI = II.querySelector(".Dropdown-control");
        return XI(JI), JI
      },
      hI = II => {
        var JI;
        const iI = null !== (JI = II.closest(HI)) && void 0 !== JI ? JI : II.querySelector(HI);
        return iI ? qI(iI) : null
      },
      ZI = II => {
        for (const JI of document.querySelectorAll(HI)) JI.contains(II) || qI(JI)
      },
      KI = II => null !== II.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
      yI = II => {
        const JI = II ? document.elementFromPoint(II.x, II.y) : null;
        return !(null === JI || void 0 === JI || !JI.closest("[data-pad-repeat]"))
      },
      cI = II => {
        var JI;
        return null !== (JI = [...II.querySelectorAll("[data-pad-back]")].find(gI.q)) && void 0 !== JI ? JI : null
      },
      nI = II => {
        const JI = cI(II);
        return !!JI && (XI(JI), !0)
      },
      CI = II => {
        var JI, iI, pI, rI;
        return null !== (JI = null !== (iI = null !== (pI = II.getAttribute("data-pad-key")) && void 0 !== pI ? pI : II.getAttribute("href")) && void 0 !== iI ? iI : null === (rI = II.querySelector("a[href]")) || void 0 === rI ? void 0 : rI.getAttribute("href")) && void 0 !== JI ? JI : null
      }
  },
  9924: (II, JI, iI) => {
    iI.d(JI, {
      b: () => mI,
      d: () => EI
    });
    var pI = iI(66);
    const rI = new WeakMap,
      mI = II => {
        var JI;
        const iI = II.closest("[data-pad-slider]");
        return iI && null !== (JI = rI.get(iI)) && void 0 !== JI ? JI : null
      },
      EI = (II, JI) => {
        const iI = (0, pI.useRef)(JI);
        iI.current = JI, (0, pI.useEffect)((() => {
          if (II.current) return ((II, JI) => (rI.set(II, JI), () => {
            rI.get(II) === JI && rI.delete(II)
          }))(II.current, {
            adjust: II => {
              iI.current.adjust(II)
            },
            setFraction: II => {
              iI.current.setFraction(II)
            },
            endDrag: () => {
              iI.current.endDrag()
            }
          })
        }), [II])
      }
  },
  12483: () => {}
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);