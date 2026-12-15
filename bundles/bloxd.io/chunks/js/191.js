export const id = 191;
export const ids = [191];
export const modules = {
  12132: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => dD
    });
    var kD = FD(18),
      sD = FD(1447),
      UD = FD(9546),
      xD = FD(1349);

    function dD(DD) {
      let {
        note: JD
      } = DD;
      const {
        t: FD
      } = (0, sD.I)(), {
        clientEscMenuOptions: dD
      } = (0, kD.p)(["clientEscMenuOptions"]);
      return (0, xD.jsx)(UD.d, {
        label: FD("touchSettings:actionButtons"),
        checked: dD.touchActionButtons,
        onClick: DD => {
          kD.e.setClientEscMenuOptions({
            touchActionButtons: DD
          })
        },
        circleInfoText: FD("touchSettings:actionButtonsInfo"),
        note: JD
      })
    }
  },
  12112: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => bD,
      e: () => VD
    });
    FD(12116);
    var kD = FD(1447),
      sD = FD(66),
      UD = FD(2686),
      xD = FD(2688),
      dD = FD(1319),
      uD = FD.n(dD),
      pD = FD(1530),
      zD = FD(1862),
      jD = FD(18),
      tD = FD(105),
      eD = FD(770),
      yD = FD(9546),
      hD = FD(4150),
      rD = FD(2696),
      GD = FD(2698),
      BD = FD(12124),
      LD = FD(12132),
      SD = FD(12141),
      fD = FD(12147),
      nD = FD(12159),
      qD = FD(12172),
      ID = FD(1349);

    function cD() {
      return (0, ID.jsxs)(ID.Fragment, {
        children: [(0, ID.jsx)(qD.b, {}), (0, ID.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, ID.jsx)(fD.c, {}), (0, ID.jsx)(SD.d, {}), (0, ID.jsx)(LD.b, {}), (0, ID.jsx)(nD.b, {})]
        })]
      })
    }
    var CD = FD(12257),
      ZD = FD(6573);

    function VD() {
      const {
        t: DD
      } = (0, kD.I)(), {
        isTouchScreen: JD,
        clientEscMenuOptions: FD,
        gameState: xD
      } = (0, jD.p)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), dD = (0, hD.n)("ezBridging"), uD = (0, hD.n)("ezTowering"), pD = "inGame" !== xD || !0 === dD, rD = "inGame" !== xD || !0 === uD, [, GD] = (0, sD.useReducer)((DD => DD + 1), 0), LD = (0, BD.e)(), [SD, fD] = (0, sD.useState)(ZD.d);
      return (0, ID.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [LD && (0, ID.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, ID.jsx)("div", {
            children: DD("controller:settingsControlsNote")
          }), (0, ID.jsx)(zD.X, {
            onClick: () => {
              jD.e.set({
                openSettingsCategory: "controller"
              })
            },
            children: DD("controller:settingsOpenController")
          })]
        }), (0, tD.isTouchscreen)() && !(0, tD.isMobile)() && (0, ID.jsx)(yD.d, {
          label: DD("settingsMenu:useTouchControls"),
          checked: SD,
          onClick: DD => {
            (0, ZD.b)(DD), fD(DD)
          }
        }), JD && (0, ID.jsx)(cD, {}), "mouseOnly" !== (0, eD.b)() && (0, ID.jsx)(yD.f, {
          name: DD("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: FD.touchscreenSensitivity,
          onChange: DD => {
            jD.e.setClientEscMenuOptions({
              touchscreenSensitivity: DD
            })
          }
        }), !(0, tD.isMobile)() && (0, ID.jsx)(yD.f, {
          name: DD("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: FD.mouseSensitivity,
          onChange: DD => {
            jD.e.setClientEscMenuOptions({
              mouseSensitivity: DD
            })
          }
        }), (0, ID.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [pD && (0, ID.jsx)(yD.d, {
            label: DD("settingsMenu:ezBridging"),
            checked: FD.ezBridging,
            onClick: DD => {
              jD.e.setClientEscMenuOptions({
                ezBridging: DD
              })
            },
            circleInfoText: DD("settingsMenu:ezBridgingInfo")
          }), rD && (0, ID.jsx)(yD.d, {
            label: DD("settingsMenu:ezTowering"),
            checked: FD.ezTowering,
            onClick: DD => {
              jD.e.setClientEscMenuOptions({
                ezTowering: DD
              })
            },
            circleInfoText: DD("settingsMenu:ezToweringInfo")
          }), (0, ID.jsx)(yD.d, {
            label: DD("settingsMenu:disableBunnyHopping"),
            checked: FD.disableBunnyHopping,
            onClick: DD => {
              jD.e.setClientEscMenuOptions({
                disableBunnyHopping: DD
              })
            }
          }), (0, ID.jsx)(yD.d, {
            label: DD("settingsMenu:crouchToggle"),
            checked: FD.crouchIsToggle,
            onClick: DD => {
              jD.e.setClientEscMenuOptions({
                crouchIsToggle: DD
              })
            },
            circleInfoText: DD("settingsMenu:crouchToggleInfo")
          }), (0, ID.jsx)(yD.d, {
            label: DD("settingsMenu:hideUiToggle"),
            checked: FD.hideUiIsToggle,
            onClick: DD => {
              jD.e.setClientEscMenuOptions({
                hideUiIsToggle: DD
              })
            },
            circleInfoText: DD("settingsMenu:hideUiToggleInfo")
          })]
        }), (JD || LD) && (0, ID.jsx)(CD.b, {}), !(0, tD.isMobile)() && (0, ID.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, ID.jsx)("div", {
            className: "SliderText",
            children: DD("settingsMenu:keyBindings")
          }), UD.d.map((JD => (0, ID.jsx)(bD, {
            title: DD(JD.name.translationKey, JD.name.params),
            defaultOpen: UD.f.has(JD.id),
            children: JD.actions.map((DD => (0, ID.jsx)(TD, {
              noaAction: DD,
              forceUpdate: GD,
              clashesWith: JD.clashesWith,
              showPadGlyph: LD
            }, DD)))
          }, JD.name.translationKey))), (0, ID.jsx)(zD.S, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, UD.C)(), GD()
            },
            children: DD("controls:resetBindings")
          })]
        })]
      })
    }

    function bD(DD) {
      let {
        title: JD,
        defaultOpen: FD,
        children: kD
      } = DD;
      const [UD, xD] = (0, sD.useState)(FD);
      return (0, ID.jsxs)("div", {
        className: uD()("ControlsSection", {
          Collapsed: !UD
        }),
        children: [(0, ID.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            xD(!UD)
          },
          children: [(0, ID.jsx)("div", {
            className: "ControlsSectionTitle",
            children: JD
          }), (0, ID.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), UD && (0, ID.jsx)("div", {
          className: "ControlsSectionRows",
          children: kD
        })]
      })
    }

    function TD(DD) {
      let {
        noaAction: JD,
        forceUpdate: FD,
        clashesWith: dD,
        showPadGlyph: jD
      } = DD;
      const {
        t: tD
      } = (0, kD.I)(), eD = (0, GD.c)(JD), [yD, hD] = (0, sD.useState)(!1), [BD, LD] = (0, sD.useState)("controls:clickToEnterNewBinding"), [SD, fD] = (0, sD.useState)(null), [nD, qD] = (0, sD.useState)(null), cD = (0, sD.useRef)(null);
      (0, sD.useEffect)((() => {
        yD && cD.current && cD.current.focus()
      }), [yD]);
      const CD = UD.t[JD].filter((DD => xD.i[DD]));
      let ZD = null;
      const VD = [],
        bD = dD.flatMap((DD => {
          var JD, FD;
          return null !== (JD = null === (FD = UD.d.find((JD => JD.id === DD))) || void 0 === FD ? void 0 : FD.actions) && void 0 !== JD ? JD : []
        }));
      for (const kD of bD) {
        if (kD === JD) continue;
        const DD = UD.t[kD];
        for (const JD of DD) CD.includes(JD) && VD.push(tD(UD.w[kD].translationKey, UD.w[kD].params))
      }
      VD.length > 0 && (ZD = tD("controls:sharedBindingsWarning") + " ", ZD += VD.join(", "));
      const TD = () => {
          hD(!1), fD(null), LD("controls:clickToEnterNewBinding"), qD(null)
        },
        iD = () => "BindingInput_" + JD;
      return (0, ID.jsxs)(pD.e, {
        level: 3,
        surface: "panel",
        className: uD()("ControlRow", {
          WarningBorder: null !== ZD
        }),
        children: [(0, ID.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, ID.jsxs)("div", {
            className: "ControlName",
            children: [tD(UD.w[JD].translationKey, UD.w[JD].params), jD && eD && (0, ID.jsx)(rD.e, {
              glyph: eD,
              className: "ControlPadGlyph"
            })]
          }), (0, ID.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, ID.jsxs)("div", {
              className: "ControlBindingsList",
              children: [CD.map((DD => (0, ID.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, ID.jsx)("div", {
                  children: (0, UD.k)(DD)
                }), (0, ID.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const kD = (0, UD.z)(JD, DD);
                    kD.isError() ? qD(kD.asError().message) : qD(null), FD()
                  },
                  children: "\xd7"
                })]
              }, DD))), !yD && (0, ID.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                onClick: () => {
                  hD(!0), qD(null)
                },
                children: (0, ID.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), yD && (0, ID.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, ID.jsxs)("div", {
                className: "InputContainer",
                children: [(0, ID.jsx)("div", {
                  className: "InputOverlay",
                  children: SD ? (0, UD.k)(SD) : (0, ID.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: tD(BD)
                  })
                }), (0, ID.jsx)("input", {
                  ref: cD,
                  id: iD(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: DD => {
                    if ("Escape" === DD.code) return TD(), DD.preventDefault(), void DD.stopPropagation();
                    const JD = DD.code;
                    xD.c.includes(JD) ? (qD(null), fD(JD)) : (qD("controls:keyIsReserved"), fD(null)), DD.preventDefault(), DD.stopPropagation()
                  },
                  onMouseDown: DD => {
                    const JD = "Mouse" + (DD.button + 1);
                    document.activeElement && document.activeElement.id === iD() ? xD.c.includes(JD) ? (qD(null), fD(JD)) : (qD("controls:keyIsReserved"), fD(null)) : LD("controls:enterNewBinding"), DD.stopPropagation()
                  },
                  onBlur: () => {
                    LD("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, ID.jsx)(zD.h, {
                onPointerDown: DD => {
                  DD.preventDefault()
                },
                onClick: () => {
                  (0, UD.b)(JD, SD), FD(), TD()
                },
                className: "ControlBindingAddButton",
                disabled: null === SD,
                children: tD("general:add")
              }), (0, ID.jsx)("div", {
                className: "ControlBindingAddCancel",
                onClick: () => {
                  TD()
                },
                children: "\xd7"
              })]
            }), nD && (0, ID.jsx)("div", {
              className: "ControlBindingError",
              children: tD(nD)
            })]
          })]
        }), ZD && (0, ID.jsx)("div", {
          className: "ControlRowWarning",
          children: ZD
        })]
      })
    }
  },
  12179: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => xD
    });
    var kD = FD(66),
      sD = FD(1788),
      UD = FD(1349);
    const xD = (0, kD.forwardRef)((function(DD, JD) {
      let {
        icon: FD,
        title: kD,
        sub: xD,
        expanded: dD,
        onClick: uD
      } = DD;
      return (0, UD.jsxs)("button", {
        ref: JD,
        type: "button",
        className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
        "aria-expanded": dD,
        onClick: uD,
        children: [(0, UD.jsx)(sD.e, {
          name: FD,
          className: "FeaturedSettingsEntryIcon"
        }), (0, UD.jsxs)("span", {
          className: "FeaturedSettingsEntryText",
          children: [(0, UD.jsx)("span", {
            className: "FeaturedSettingsEntryTitle",
            children: kD
          }), (0, UD.jsx)("span", {
            className: "FeaturedSettingsEntrySub",
            children: xD
          })]
        }), (0, UD.jsx)("span", {
          className: "FeaturedSettingsEntryChevron",
          children: "\u25be"
        })]
      })
    }))
  },
  12141: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => pD
    });
    var kD = FD(414),
      sD = FD(18),
      UD = FD(1447),
      xD = FD(9546),
      dD = FD(1349);
    const uD = {
      floating: "settingsMenu:joystickFloating",
      fixed_shown: "settingsMenu:joystickFixed",
      fixed_hidden: "settingsMenu:joystickHidden"
    };

    function pD() {
      const {
        t: DD
      } = (0, UD.I)(), {
        joystickMode: JD,
        touchSpeedCurve: FD,
        autorun: pD,
        jumpLock: zD,
        touchEdgeGuard: jD
      } = (0, sD.p)(["clientEscMenuOptions"]).clientEscMenuOptions;
      return (0, dD.jsxs)(dD.Fragment, {
        children: [(0, dD.jsx)(xD.e, {
          label: DD("settingsMenu:joystick"),
          options: kD.Bb.map((JD => ({
            value: JD,
            label: DD(uD[JD])
          }))),
          value: JD,
          onChange: DD => {
            sD.e.setClientEscMenuOptions({
              joystickMode: DD
            })
          },
          circleInfoText: DD("settingsMenu:joystickInfo")
        }), (0, dD.jsx)(xD.d, {
          label: DD("settingsMenu:preciseWalking"),
          checked: FD,
          onClick: DD => {
            sD.e.setClientEscMenuOptions({
              touchSpeedCurve: DD
            })
          },
          circleInfoText: DD("settingsMenu:preciseWalkingInfo")
        }), (0, dD.jsx)(xD.d, {
          label: DD("settingsMenu:autoRun"),
          checked: pD,
          onClick: DD => {
            sD.e.setClientEscMenuOptions({
              autorun: DD
            })
          },
          circleInfoText: DD("settingsMenu:autoRunInfo")
        }), (0, dD.jsx)(xD.d, {
          label: DD("settingsMenu:jumpLock"),
          checked: zD,
          onClick: DD => {
            sD.e.setClientEscMenuOptions({
              jumpLock: DD
            })
          },
          circleInfoText: DD("settingsMenu:jumpLockInfo")
        }), (0, dD.jsx)(xD.d, {
          label: DD("touchSettings:stopAtEdges"),
          checked: jD,
          onClick: DD => {
            sD.e.setClientEscMenuOptions({
              touchEdgeGuard: DD
            })
          },
          circleInfoText: DD("touchSettings:stopAtEdgesInfo")
        })]
      })
    }
  },
  12257: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => yD
    });
    var kD = FD(424),
      sD = FD(66),
      UD = FD(12006),
      xD = FD(11999),
      dD = FD(1447),
      uD = FD(1788),
      pD = FD(1530),
      zD = FD(1862),
      jD = FD(2204),
      tD = FD(12112),
      eD = FD(1349);

    function yD() {
      const {
        t: DD
      } = (0, dD.I)(), JD = (0, UD.o)(), FD = xD.g.filter((DD => void 0 !== JD[DD])).length;
      return (0, eD.jsx)("div", {
        className: "ControlsContainer QuickChatPhrasesSection",
        children: (0, eD.jsxs)(tD.c, {
          title: DD("quickChat:settingsTitle"),
          defaultOpen: !1,
          children: [xD.g.map(((DD, FD) => (0, eD.jsx)(hD, {
            phraseKey: DD,
            number: FD + 1,
            custom: JD[DD]
          }, DD))), FD > 1 && (0, eD.jsx)(zD.S, {
            className: "QuickChatPhrasesResetAll",
            onClick: UD.g,
            children: DD("quickChat:resetAll")
          })]
        })
      })
    }

    function hD(DD) {
      let {
        phraseKey: JD,
        number: FD,
        custom: xD
      } = DD;
      const {
        t: tD
      } = (0, dD.I)(), yD = tD(JD), hD = null !== xD && void 0 !== xD ? xD : yD, rD = (0, sD.useRef)(null);
      return (0, sD.useEffect)((() => {
        const DD = rD.current;
        return () => {
          var FD;
          DD && (null !== (FD = (0, UD.c)()[JD]) && void 0 !== FD ? FD : yD) === hD && (0, UD.m)(JD, DD.value, yD)
        }
      }), [JD, yD, hD]), (0, eD.jsxs)(pD.e, {
        level: 3,
        surface: "panel",
        className: "ControlRow QuickChatPhraseRow",
        "data-replay-mask-input": !0,
        children: [(0, eD.jsx)(jD.b, {
          domRef: rD,
          className: "QuickChatPhraseInput",
          defaultValue: hD,
          maxLength: kD.fd,
          ariaLabel: tD("quickChat:phraseNumber", {
            number: FD
          }),
          onEnter: () => {
            var DD;
            null === (DD = rD.current) || void 0 === DD || DD.blur()
          },
          onBlur: () => {
            var DD;
            const FD = rD.current;
            FD && ((0, UD.m)(JD, FD.value, yD), FD.value = null !== (DD = (0, UD.c)()[JD]) && void 0 !== DD ? DD : yD)
          }
        }, hD), (0, eD.jsx)(zD.X, {
          className: "QuickChatPhraseReset",
          disabled: void 0 === xD,
          ariaLabel: tD("quickChat:resetPhrase", {
            number: FD
          }),
          onClick: () => {
            (0, UD.k)(JD)
          },
          children: (0, eD.jsx)(uD.e, {
            name: "rotate-left"
          })
        })]
      })
    }
  },
  12248: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => xD
    });
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(1349);

    function xD(DD) {
      let {
        label: JD,
        value: FD,
        swatches: kD,
        customLabel: xD,
        onChange: dD
      } = DD;
      const uD = !kD.some((DD => DD.colour === FD));
      return (0, UD.jsxs)("div", {
        className: "SettingBox SettingsColourRow",
        children: [(0, UD.jsx)("div", {
          className: "SliderText",
          children: JD
        }), (0, UD.jsxs)("div", {
          className: "SettingsSwatches",
          role: "radiogroup",
          "aria-label": JD,
          children: [kD.map((DD => (0, UD.jsx)("button", {
            type: "button",
            role: "radio",
            "aria-checked": DD.colour === FD,
            "aria-label": DD.label,
            "data-pad-focusable": !0,
            className: sD()("SettingsSwatch", {
              Selected: DD.colour === FD
            }),
            style: {
              background: DD.colour
            },
            onClick: () => {
              dD(DD.colour)
            }
          }, DD.colour))), (0, UD.jsx)("label", {
            className: sD()("SettingsSwatch SettingsSwatchCustom", {
              Selected: uD
            }),
            style: uD ? {
              background: FD
            } : void 0,
            title: xD,
            "data-pad-focusable": !0,
            children: (0, UD.jsx)("input", {
              type: "color",
              "aria-label": xD,
              value: FD,
              onChange: DD => {
                dD(DD.target.value)
              }
            })
          })]
        })]
      })
    }
  },
  9546: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => hD,
      e: () => fD,
      f: () => rD,
      g: () => SD
    });
    var kD = FD(66),
      sD = FD(9549),
      UD = FD(6565),
      xD = FD(1761),
      dD = FD(4850),
      uD = FD(1319),
      pD = FD.n(uD),
      zD = FD(1748),
      jD = FD(2481),
      tD = FD(9542),
      eD = FD(9577),
      yD = FD(1349);

    function hD(DD) {
      let {
        label: JD,
        onClick: FD,
        checked: kD,
        circleInfoText: sD,
        className: dD,
        disabled: uD,
        note: zD
      } = DD;
      return (0, yD.jsxs)("div", {
        "aria-disabled": uD || void 0,
        "data-pad-focusable": !0,
        className: pD()("SettingBox CheckboxContainer", {
          [dD]: dD,
          SettingBoxDisabled: uD
        }),
        onClick: () => {
          uD || FD(!kD)
        },
        children: [(0, yD.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, yD.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, yD.jsx)(UD.d, {
              className: "SettingsCheckbox",
              checked: kD,
              disabled: uD,
              onChange: () => {}
            })
          }), (0, yD.jsxs)("div", {
            className: "CheckboxText",
            children: [JD, sD && (0, yD.jsx)("span", {
              onClick: DD => DD.stopPropagation(),
              children: (0, yD.jsx)(xD.c, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: sD
              })
            })]
          })]
        }), zD && (0, yD.jsx)("div", {
          className: "SettingNote",
          children: zD
        })]
      })
    }

    function rD(DD) {
      let {
        name: JD,
        onChange: FD,
        min: sD,
        max: UD,
        step: dD,
        initValue: uD,
        circleInfoText: zD,
        format: jD,
        formatLabel: tD = jD,
        className: eD,
        padStep: hD,
        disabled: rD = !1,
        selectableMax: GD,
        cappedNote: BD,
        cappedNoteOnPush: SD = !1,
        note: fD,
        onChangeComplete: nD,
        labelAction: qD
      } = DD;
      const [ID, cD] = (0, kD.useState)(uD), CD = (0, kD.useRef)(uD), [ZD, VD] = (0, kD.useState)(!1);
      (0, kD.useEffect)((() => {
        uD !== CD.current && VD(!1), CD.current = uD, cD(uD)
      }), [uD]), (0, kD.useEffect)((() => {
        VD(!1)
      }), [GD]);
      const bD = void 0 !== GD && GD < UD,
        TD = bD ? {
          "--slider-selectable": (GD - sD) / (UD - sD)
        } : void 0,
        iD = bD && BD && (!SD || ZD) ? BD : fD,
        mD = (0, yD.jsxs)("div", {
          className: "SliderText",
          children: [`${JD}: ${tD?tD(ID):ID}`, zD && (0, yD.jsx)(xD.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: zD
          })]
        });
      return (0, yD.jsxs)("div", {
        className: pD()("SettingBox SettingsSliderDiv", {
          [eD]: eD,
          SettingBoxDisabled: rD,
          SliderCapped: bD
        }),
        style: TD,
        children: [void 0 === qD && mD, void 0 !== qD && (0, yD.jsxs)("div", {
          className: "SliderHeader",
          children: [mD, qD]
        }), (0, yD.jsx)("div", {
          className: "SliderDiv",
          children: (0, yD.jsx)(LD, {
            value: ID,
            min: sD,
            max: UD,
            step: dD,
            onChange: DD => {
              if (bD && DD > GD && VD(!0), bD && DD >= GD && ID === GD) return;
              const JD = bD ? Math.min(DD, GD) : DD;
              bD && JD < GD && VD(!1), CD.current = JD, cD(JD), FD(JD)
            },
            onChangeComplete: nD && (() => {
              nD(CD.current)
            }),
            format: jD,
            padStep: hD,
            disabled: rD
          })
        }), iD && (0, yD.jsx)("div", {
          className: "SettingNote",
          children: iD
        })]
      })
    }
    const GD = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function BD(DD) {
      var JD;
      return (null !== (JD = String(DD).split(".")[1]) && void 0 !== JD ? JD : "").length
    }

    function LD(DD) {
      let {
        value: JD,
        min: FD,
        max: UD,
        step: xD,
        onChange: dD,
        orientation: uD,
        reverse: pD,
        setIsChanging: zD,
        tooltip: jD,
        labels: hD,
        handleLabel: rD,
        format: LD,
        onChangeStart: SD,
        onChangeComplete: fD,
        padStep: nD,
        disabled: qD = !1
      } = DD;
      const ID = (0, kD.useRef)(null),
        cD = (0, kD.useRef)(null);
      (0, kD.useLayoutEffect)((() => {
        var DD, JD, FD;
        const kD = null !== (DD = null === (JD = ID.current) || void 0 === JD ? void 0 : JD.querySelector(".rangeslider")) && void 0 !== DD ? DD : null;
        null === kD || void 0 === kD || kD.setAttribute("data-pad-slider", ""), null === kD || void 0 === kD || kD.setAttribute("data-pad-focusable", ""), null === kD || void 0 === kD || null === (FD = kD.querySelector(".rangeslider__handle")) || void 0 === FD || FD.setAttribute("data-pad-slider-handle", ""), cD.current = kD
      }), []), (0, kD.useLayoutEffect)((() => {
        var DD, JD;
        qD ? null === (DD = cD.current) || void 0 === DD || DD.setAttribute("aria-disabled", "true") : null === (JD = cD.current) || void 0 === JD || JD.removeAttribute("aria-disabled")
      }), [qD]);
      const CD = Math.max(BD(xD), BD(FD)),
        ZD = DD => {
          if (DD >= UD) return UD;
          if (DD <= FD) return FD;
          const JD = Number((Math.round((DD - FD) / xD) * xD + FD).toFixed(CD));
          return Math.min(UD, Math.max(FD, JD))
        },
        VD = (0, kD.useRef)(fD);
      VD.current = fD, (0, kD.useEffect)((() => {
        const DD = ID.current;
        if (!DD) return;
        const JD = DD => {
          var JD;
          GD.has(DD.key) && (null === (JD = VD.current) || void 0 === JD || JD.call(VD))
        };
        return DD.addEventListener("keyup", JD), () => {
          DD.removeEventListener("keyup", JD)
        }
      }), []);
      const bD = (0, kD.useRef)(null),
        TD = (0, kD.useRef)((() => {}));
      TD.current = () => {
        null === zD || void 0 === zD || zD(!1), null === fD || void 0 === fD || fD()
      }, (0, kD.useLayoutEffect)((() => {
        const DD = bD.current,
          JD = ID.current;
        let FD = !1;
        const kD = () => {
            DD.state.active && DD.handleEnd()
          },
          sD = DD => {
            FD = Array.from(DD.touches).some((DD => DD.target instanceof Node && JD.contains(DD.target))), "touchcancel" !== DD.type || FD || kD()
          },
          UD = () => {
            FD || document.hasFocus() || kD()
          },
          xD = DD => {
            FD || DD.buttons !== 1 << [0, 2, 1][DD.button] || kD()
          };
        return JD.addEventListener("touchstart", sD, !0), JD.addEventListener("touchend", sD, !0), JD.addEventListener("touchcancel", sD, !0), window.addEventListener("blur", UD), document.addEventListener("mousedown", xD, !0), () => {
          JD.removeEventListener("touchstart", sD, !0), JD.removeEventListener("touchend", sD, !0), JD.removeEventListener("touchcancel", sD, !0), window.removeEventListener("blur", UD), document.removeEventListener("mousedown", xD, !0), document.removeEventListener("mousemove", DD.handleDrag), document.removeEventListener("mouseup", DD.handleEnd), DD.state.active && TD.current()
        }
      }), []);
      const iD = (0, kD.useRef)(!1);
      return (0, tD.h)(cD, {
        adjust: DD => {
          if (qD) return;
          const kD = null !== nD && void 0 !== nD ? nD : Math.max(xD, Math.round((UD - FD) / 20 / xD) * xD),
            sD = ZD(JD + DD * kD * (pD ? -1 : 1));
          sD !== JD && (null === SD || void 0 === SD || SD(), dD(sD), null === fD || void 0 === fD || fD())
        },
        setFraction: DD => {
          if (qD) return;
          const kD = ZD(FD + (pD ? 1 - DD : DD) * (UD - FD));
          kD !== JD && (iD.current || (iD.current = !0, null === SD || void 0 === SD || SD()), dD(kD))
        },
        endDrag: () => {
          iD.current && (iD.current = !1, null === fD || void 0 === fD || fD())
        }
      }), (0, yD.jsx)("div", {
        ref: ID,
        style: {
          display: "contents"
        },
        ...eD.d,
        children: (0, yD.jsx)(sD.b, {
          ref: bD,
          value: JD,
          min: FD,
          max: UD,
          step: xD,
          onChange: (DD, JD) => {
            if ("keydown" !== JD.type) {
              if ("mousemove" === JD.type && 0 === JD.buttons) return void bD.current.handleEnd();
              if (bD.current.state.limit <= 0) return
            }
            dD(ZD(DD))
          },
          orientation: uD,
          reverse: pD,
          tooltip: jD,
          labels: hD,
          handleLabel: rD,
          format: LD,
          onChangeStart: () => {
            null === SD || void 0 === SD || SD(), null === zD || void 0 === zD || zD(!0)
          },
          onChangeComplete: () => {
            TD.current()
          }
        })
      })
    }
    async function SD() {
      const DD = zD.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await DD.getResult() && (0, jD.reloadBloxd)()
    }

    function fD(DD) {
      let {
        label: JD,
        options: FD,
        value: kD,
        onChange: sD,
        circleInfoText: UD
      } = DD;
      return (0, yD.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, yD.jsxs)("div", {
          className: "SliderText",
          children: [JD, UD && (0, yD.jsx)(xD.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: UD
          })]
        }), (0, yD.jsx)(dD.c, {
          ariaLabel: JD,
          options: FD,
          value: kD,
          onChange: sD
        })]
      })
    }
  },
  12147: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => tD
    });
    var kD = FD(1902),
      sD = FD(18),
      UD = FD(1447),
      xD = FD(12156),
      dD = FD(4203),
      uD = FD(4255),
      pD = FD(4150),
      zD = FD(9546),
      jD = FD(1349);

    function tD() {
      const {
        t: DD
      } = (0, UD.I)(), {
        gameState: JD
      } = (0, sD.p)(["gameState"]), FD = (0, xD.k)((0, pD.n)("runningSpeed"), (0, pD.n)("walkingSpeed")), tD = !(0, dD.p)((0, uD.d)().hudElements, "sprint");
      return "inGame" !== JD || FD ? (0, jD.jsx)(zD.d, {
        label: DD("touchSettings:sprintKey"),
        checked: tD,
        onClick: DD => {
          (0, dD.O)("sprint", !DD), (0, kD.reportAnalyticsClick)({
            id: "touch_settings.sprint_key",
            value: DD ? "show" : "hide"
          })
        },
        circleInfoText: DD("touchSettings:sprintKeyInfo")
      }) : null
    }
  },
  12159: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => uD
    });
    var kD = FD(18),
      sD = FD(12164),
      UD = FD(1447),
      xD = FD(9546),
      dD = FD(1349);

    function uD() {
      const {
        t: DD
      } = (0, UD.I)(), {
        clientEscMenuOptions: JD
      } = (0, kD.p)(["clientEscMenuOptions"]);
      return (0, sD.d)() ? (0, dD.jsx)(xD.d, {
        label: DD("settingsMenu:vibration"),
        checked: JD.vibration,
        onClick: DD => {
          kD.e.setClientEscMenuOptions({
            vibration: DD
          })
        },
        circleInfoText: DD("settingsMenu:vibrationInfo")
      }) : null
    }
  },
  12172: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => oF,
      b: () => vF
    });
    var kD = FD(66),
      sD = FD(1902),
      UD = FD(18),
      xD = FD(1447),
      dD = FD(1748),
      uD = FD(9546),
      pD = FD(12179),
      zD = FD(1862),
      jD = FD(1319),
      tD = FD.n(jD),
      eD = FD(1825),
      yD = FD(1788),
      hD = FD(12188),
      rD = FD(4203),
      GD = FD(1349);

    function BD(DD) {
      let {
        className: JD,
        keepPlace: FD
      } = DD;
      return FD ? (0, GD.jsx)("div", {
        className: tD()(JD, "Placeholder")
      }) : null
    }

    function LD(DD) {
      let {
        id: JD,
        elements: FD,
        actionButtons: kD,
        keyNames: sD,
        className: UD,
        keepPlace: dD,
        onHidden: uD
      } = DD;
      const {
        t: pD
      } = (0, xD.I)();
      if (!hD.j[JD].hide) return (0, GD.jsx)(BD, {
        className: UD,
        keepPlace: dD
      });
      const jD = (0, rD.p)(FD, JD);
      return (0, GD.jsx)(zD.X, {
        className: UD,
        ariaLabel: pD(jD ? "hudLayout:showElement" : "hudLayout:hideElement", {
          name: (0, hD.y)(JD, kD, pD, sD)
        }),
        pressed: !jD,
        onClick: () => {
          uD(JD, !jD)
        },
        children: (0, GD.jsx)(yD.e, {
          name: jD ? "eye-slash" : "eye"
        })
      })
    }

    function SD(DD) {
      let {
        id: JD,
        elements: FD,
        actionButtons: kD,
        keyNames: sD,
        className: UD,
        keepPlace: dD,
        onlyWhenMoved: uD,
        locked: pD,
        onReset: jD
      } = DD;
      const {
        t: tD
      } = (0, xD.I)(), eD = (0, rD.D)(FD[JD]);
      return uD && eD ? (0, GD.jsx)(BD, {
        className: UD,
        keepPlace: dD
      }) : (0, GD.jsx)(zD.X, {
        className: UD,
        disabled: eD || pD,
        ariaLabel: tD("hudLayout:resetElement", {
          name: (0, hD.y)(JD, kD, tD, sD)
        }),
        analyticsClick: {
          id: "hud_layout.reset_element",
          value: JD
        },
        onClick: DD => {
          uD && ID(DD.currentTarget), jD(JD)
        },
        children: (0, GD.jsx)(yD.e, {
          name: "rotate-left"
        })
      })
    }

    function fD(DD) {
      let {
        id: JD,
        actionButtons: FD,
        keyNames: kD,
        className: sD,
        keepPlace: UD,
        locked: dD,
        lockable: uD,
        onLocked: pD
      } = DD;
      const {
        t: jD
      } = (0, xD.I)();
      return uD || dD ? (0, GD.jsx)(zD.X, {
        className: sD,
        ariaLabel: jD(dD ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
          name: (0, hD.y)(JD, FD, jD, kD)
        }),
        pressed: dD,
        active: dD,
        analyticsClick: {
          id: "hud_layout.edit",
          value: `${dD?"unlock":"lock"}:${JD}`
        },
        onClick: () => {
          pD(JD, !dD)
        },
        children: (0, GD.jsx)(yD.e, {
          name: dD ? "lock" : "lock-open"
        })
      }) : (0, GD.jsx)(BD, {
        className: sD,
        keepPlace: UD
      })
    }

    function nD(DD) {
      let {
        className: JD,
        open: FD,
        name: kD,
        onToggle: sD
      } = DD;
      const {
        t: UD
      } = (0, xD.I)();
      return (0, GD.jsx)(zD.X, {
        className: JD,
        ariaLabel: UD(FD ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
          name: kD
        }),
        pressed: FD,
        analyticsClick: {
          id: "hud_layout.children",
          value: FD ? "close" : "open"
        },
        onClick: () => {
          sD(!FD)
        },
        children: (0, GD.jsx)(yD.e, {
          name: FD ? "angle-up" : "angle-down"
        })
      })
    }

    function qD(DD, JD) {
      var FD;
      DD.contains(document.activeElement) && JD.focus({
        preventScroll: !0
      }), null === (FD = (0, eD.g)()) || void 0 === FD || FD.handOverPadFocus(DD, JD)
    }

    function ID(DD) {
      const JD = DD.closest("[data-hud-row]"),
        FD = null === JD || void 0 === JD ? void 0 : JD.querySelector(".HudElementRowName");
      return !(!JD || !FD) && (qD(JD, FD), !0)
    }
    const cD = "button:not(:disabled), [role=button]:not([aria-disabled='true'])";

    function CD(DD, JD) {
      return "joystick" === DD && !JD
    }

    function ZD() {
      const {
        t: DD
      } = (0, xD.I)();
      return (0, GD.jsx)(zD.X, {
        className: "HudFixJoystickButton",
        analyticsClick: {
          id: "hud_layout.fix_joystick"
        },
        onClick: DD => {
          const JD = DD.currentTarget;
          if (!ID(JD)) {
            const DD = function(DD) {
              var JD, FD;
              const kD = [DD.previousElementSibling, DD.nextElementSibling].find((DD => DD instanceof HTMLElement && DD.matches(cD)));
              return null !== (JD = null !== kD && void 0 !== kD ? kD : null === (FD = DD.closest(".HudLayoutSidePanel, .HudFullScreenToolbar")) || void 0 === FD ? void 0 : FD.querySelector(`:is(${cD}):not(.HudFixJoystickButton)`)) && void 0 !== JD ? JD : null
            }(JD);
            DD && qD(JD, DD)
          }
          UD.e.setClientEscMenuOptions({
            joystickMode: "fixed_shown"
          })
        },
        children: DD("hudLayout:fixJoystick")
      })
    }
    var VD = FD(84),
      bD = FD(1536),
      TD = FD(1530),
      iD = FD(4812),
      mD = FD(4150),
      KD = FD(5516),
      ED = FD(12192),
      YD = FD(12201),
      MD = FD(4252),
      ND = FD(4261),
      aD = FD(5913),
      RD = FD(105),
      HD = FD(424),
      oD = FD(12208);
    const gD = DD => ({
      [hD.f]: DD
    });

    function vD(DD) {
      let {
        id: JD,
        slot: FD,
        icon: sD,
        label: UD,
        hidden: xD,
        className: dD,
        face: uD
      } = DD;
      const pD = (0, kD.useRef)(null);
      return (0, kD.useLayoutEffect)((() => {
        uD && pD.current && (0, oD.k)(pD.current, uD)
      }), [uD]), (0, GD.jsxs)("div", {
        className: tD()("TouchKeyHit", `TouchSlot${FD}`, dD, {
          HudPreviewGhost: xD.has(JD)
        }),
        ...gD(JD),
        children: [uD && (0, GD.jsx)("div", {
          ref: pD,
          className: tD()("TouchKey", {
            Labelled: uD.classList.contains("Labelled")
          })
        }), !uD && (0, GD.jsxs)("div", {
          className: tD()("TouchKey", {
            Labelled: void 0 !== UD
          }),
          children: [sD && (0, GD.jsx)(yD.e, {
            name: sD
          }), void 0 !== UD && (0, GD.jsx)("span", {
            className: "TouchKeyLabel",
            children: UD
          })]
        })]
      })
    }

    function PD(DD) {
      let {
        item: JD,
        selected: FD
      } = DD;
      const sD = (0, kD.useRef)(null);
      return (0, kD.useLayoutEffect)((() => {
        sD.current && (0, oD.k)(sD.current, JD)
      }), [JD]), (0, GD.jsx)("div", {
        ref: sD,
        className: tD()("InvenItem", {
          Selected: FD
        })
      })
    }
    const lD = {
      emotes: "face-smile",
      perspective: "video",
      scoreboard: "list",
      tasks: "bars",
      cosmetics: "shirt",
      invite: "user-plus",
      settings: "gear"
    };

    function OD(DD) {
      let {
        id: JD,
        hidden: FD,
        parked: kD,
        unslotted: sD
      } = DD;
      return (0, GD.jsx)("div", {
        className: tD()("TopRightIcon", ND.o[JD], {
          HudPreviewGhost: FD.has(JD),
          [MD.c]: void 0 !== kD,
          [MD.f]: sD
        }),
        style: void 0 === kD ? void 0 : {
          "--parked": kD
        },
        children: (0, GD.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          ...gD(JD),
          children: (0, GD.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, GD.jsx)(yD.e, {
              name: lD[JD]
            })
          })
        })
      })
    }

    function QD(DD) {
      let {
        portraitPhone: JD,
        hidden: FD,
        moved: kD
      } = DD;
      const sD = [...rD.A].reverse(),
        UD = sD.filter((DD => FD.has(DD) && !kD.has(DD)));
      return (0, GD.jsx)("div", {
        className: tD()("TopRightIcons TouchInGame", {
          Column: JD
        }),
        children: sD.map((DD => {
          const JD = UD.indexOf(DD);
          return (0, GD.jsx)(OD, {
            id: DD,
            hidden: FD,
            parked: JD < 0 ? void 0 : JD,
            unslotted: FD.has(DD) && kD.has(DD)
          }, DD)
        }))
      })
    }

    function XD(DD) {
      let {
        portraitPhone: JD,
        row: FD,
        hidden: sD,
        moved: UD
      } = DD;
      const {
        rowIcons: xD,
        pinnedIcons: dD,
        trayState: uD
      } = FD, pD = JD ? (0, MD.K)(xD) : [], zD = xD.filter((DD => "settings" === DD)), jD = xD.filter((DD => "settings" !== DD && !pD.includes(DD))).reverse(), eD = pD.length > 0 && "gone" === uD, hD = [...zD, ...eD ? ["tray"] : [], ...jD].filter((DD => "tray" === DD || sD.has(DD) && !UD.has(DD))), rD = DD => {
        const JD = hD.indexOf(DD);
        return JD < 0 ? void 0 : JD
      }, BD = (DD, JD) => (0, GD.jsx)(OD, {
        id: DD,
        hidden: sD,
        parked: JD ? rD(DD) : void 0,
        unslotted: JD && sD.has(DD) && UD.has(DD)
      }, DD), LD = rD("tray");
      return (0, GD.jsxs)("div", {
        className: tD()("TopRightIcons TouchInGame LegacyTouchRow", {
          Column: JD
        }),
        children: [zD.map((DD => BD(DD, !0))), pD.length > 0 && (0, GD.jsxs)("div", {
          className: tD()("TopRightIcon TopRightTrayToggle Open", {
            [MD.c]: eD
          }),
          style: void 0 === LD ? void 0 : {
            "--parked": LD
          },
          children: [(0, GD.jsx)("div", {
            className: tD()("UiItemIcon SmallTextBold", {
              HudPreviewGhost: "filled" !== uD
            }),
            children: (0, GD.jsx)("div", {
              className: "ScaleOnHover",
              children: (0, GD.jsx)(yD.e, {
                name: "ellipsis"
              })
            })
          }), (0, GD.jsx)("div", {
            className: "TopRightTray",
            children: pD.map((DD => BD(DD, !1)))
          })]
        }), jD.map((DD => (0, GD.jsxs)(kD.Fragment, {
          children: ["perspective" === DD && null !== dD.rightOfCamera && (0, GD.jsx)(wD, {
            icon: dD.rightOfCamera
          }), BD(DD, !0)]
        }, DD))), null !== dD.leftEnd && (0, GD.jsx)(wD, {
          icon: dD.leftEnd
        })]
      })
    }

    function wD(DD) {
      let {
        icon: JD
      } = DD;
      return (0, GD.jsx)("div", {
        className: "TopRightIcon",
        children: (0, GD.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          children: (0, GD.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, GD.jsx)(yD.e, {
              name: JD
            })
          })
        })
      })
    }

    function WD() {
      return (0, GD.jsx)("div", {
        className: "SocialBarContainer",
        children: (0, GD.jsx)("div", {
          className: "SocialBarOuter",
          children: (0, GD.jsx)("div", {
            className: "SocialBar",
            children: (0, GD.jsx)("div", {
              className: "CondensedSocialBarInner",
              children: (0, GD.jsx)("div", {
                className: "CondensedSectionsContainer",
                children: (0, GD.jsxs)("div", {
                  className: "CondensedSections",
                  children: [(0, GD.jsxs)("div", {
                    className: "CondensedSection CondensedSectionFriendRequests",
                    children: [(0, GD.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, GD.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, GD.jsx)(yD.e, {
                        name: "user-clock"
                      })
                    })]
                  }), (0, GD.jsx)("div", {
                    className: "SocialBarDividerContainer",
                    children: (0, GD.jsx)("div", {
                      className: "SocialBarDivider"
                    })
                  }), (0, GD.jsxs)("div", {
                    className: "CondensedSection CondensedSectionOnlineFriends",
                    children: [(0, GD.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, GD.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, GD.jsx)(yD.e, {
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
    const AD = [{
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

    function DJ(DD) {
      let {
        ghost: JD
      } = DD;
      const {
        t: FD
      } = (0, xD.I)();
      return (0, GD.jsx)("div", {
        className: tD()("EffectInfosWrapper", {
          HudPreviewGhost: JD
        }),
        ...gD("effects"),
        children: AD.map((DD => {
          let {
            icon: JD,
            labelKey: kD,
            level: sD,
            leftMs: UD
          } = DD;
          return (0, GD.jsxs)("div", {
            className: "EffectInfo",
            children: [(0, GD.jsx)("span", {
              className: "EffectInfoIcon HudPreviewEffectIcon",
              children: (0, GD.jsx)(yD.e, {
                name: JD
              })
            }), (0, GD.jsxs)("div", {
              className: tD()("EffectInfoRightSide", {
                Untimed: null === UD
              }),
              children: [(0, GD.jsxs)("div", {
                className: "EffectInfoNameWrapper",
                children: [(0, GD.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: FD(kD)
                }), sD > 1 && (0, GD.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: (0, HD.O)(sD)
                })]
              }), null !== UD && (0, GD.jsx)("div", {
                className: "EffectInfoDuration SmallTextLight",
                children: (0, HD.kb)(UD)
              })]
            })]
          }, kD)
        }))
      })
    }

    function JJ(DD, JD) {
      return DD && {
        ...DD,
        trayState: (0, MD.O)(JD, (0, MD.K)(DD.rowIcons)).state
      }
    }
    const FJ = {
        J: "JumpKey",
        C: "CrouchKey"
      },
      kJ = {
        P: {
          icon: "crosshairs",
          labelKey: "touchKeys:scope"
        },
        X: {
          icon: "feather-pointed",
          labelKey: "touchKeys:fly"
        }
      },
      sJ = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      UJ = {
        0: "swords",
        1: "hammer",
        2: "cube",
        3: "cubes",
        5: "cookie"
      };

    function xJ(DD) {
      let {
        presence: JD,
        portraitPhone: FD,
        hidden: kD,
        actionButtons: sD,
        joystickFixed: UD,
        keysAbove: dD,
        auraBar: uD,
        moved: pD,
        legacyRow: zD
      } = DD;
      const {
        t: jD
      } = (0, xD.I)(), {
        faces: eD,
        items: rD
      } = JD, BD = DD => ({
        HudPreviewGhost: (0, hD.J)(DD).some((DD => kD.has(DD)))
      });
      return (0, GD.jsxs)("div", {
        className: "InGameUi HudPreviewInGameUi",
        children: [(0, GD.jsx)("div", {
          className: "InGameHeaderContainer Touchscreen",
          children: (0, GD.jsxs)("div", {
            className: "InGameHeader",
            children: [(0, GD.jsx)("div", {
              className: "InGameHeaderLogo",
              children: "bloxd.io"
            }), (0, GD.jsx)("div", {
              className: "InGameHeaderSpacer"
            }), (0, GD.jsx)("div", {
              className: "InGameHeaderGameName",
              children: jD("hudLayout:previewGameName")
            })]
          })
        }), (0, GD.jsx)("div", {
          className: "TopLeftElements",
          children: (0, GD.jsx)("div", {
            className: "InGameHeaderAndChat",
            children: (0, GD.jsxs)("div", {
              className: "Chat",
              children: [(0, GD.jsx)("div", {
                className: "ChatMessages HideScrollbar",
                children: [jD("hudLayout:previewChatLine"), jD("hudLayout:previewChatJoined", {
                  name: "Arthur"
                }), jD("hudLayout:previewChatJoined", {
                  name: "Alex"
                })].map((DD => (0, GD.jsx)("div", {
                  className: "MessageWrapper",
                  children: (0, GD.jsx)("div", {
                    className: "TextFromServer",
                    children: (0, GD.jsx)("div", {
                      className: "IndividualText",
                      children: DD
                    })
                  })
                }, DD)))
              }), (0, GD.jsxs)("div", {
                className: "ChatIcons",
                children: [(0, GD.jsx)("button", {
                  type: "button",
                  tabIndex: -1,
                  className: tD()("ChatIconWrapper SmallTextLight", BD("chat")),
                  ...gD("chat"),
                  children: (0, GD.jsx)(yD.e, {
                    name: "comment-dots",
                    className: "ChatIcon"
                  })
                }), (0, GD.jsx)("div", {
                  className: "QuickChat",
                  children: (0, GD.jsx)("button", {
                    type: "button",
                    tabIndex: -1,
                    className: tD()("QuickChatIconWrapper SmallTextLight", BD("quickChat")),
                    ...gD("quickChat"),
                    children: (0, GD.jsx)(yD.e, {
                      name: "comment-smile",
                      className: "QuickChatIcon"
                    })
                  })
                })]
              })]
            })
          })
        }), (0, GD.jsx)("div", {
          className: "RightElements RightElementsTouchscreen",
          children: (0, GD.jsxs)("div", {
            className: "TopRightElements",
            children: [(0, GD.jsx)("div", {
              className: "TopRightElementsLeft",
              children: (0, GD.jsxs)("div", {
                className: "TopRightIconsContainer",
                ...gD("menu"),
                children: [null === zD && (0, GD.jsx)(QD, {
                  portraitPhone: FD,
                  hidden: kD,
                  moved: pD
                }), null !== zD && (0, GD.jsx)(XD, {
                  portraitPhone: FD,
                  row: zD,
                  hidden: kD,
                  moved: pD
                })]
              })
            }), RD.featureFlags.useSocialFeatures && (0, GD.jsx)("div", {
              className: "TopRightElementsRight",
              children: (0, GD.jsx)(WD, {})
            })]
          })
        }), (0, GD.jsx)("div", {
          className: "HudPreviewCrosshair"
        }), (0, GD.jsx)("div", {
          className: "TouchInteractHit HudPreviewInteract",
          children: (0, GD.jsxs)("div", {
            className: "TouchInteractKey",
            ...gD("interact"),
            children: [(0, GD.jsx)("div", {
              className: "TouchInteractIcon",
              children: (0, GD.jsx)(yD.e, {
                name: "hand-back-point-up"
              })
            }), (0, GD.jsx)("div", {
              children: jD("hudLayout:previewInteract")
            })]
          })
        }), (0, GD.jsx)("div", {
          className: "BottomCentre",
          children: (0, GD.jsxs)("div", {
            className: "BottomElements",
            children: [(0, GD.jsx)("div", {
              className: "BottomLeftElements Touch",
              children: (0, GD.jsx)(DJ, {
                ghost: kD.has("effects")
              })
            }), (0, GD.jsxs)("div", {
              className: "BottomMiddleElements",
              children: [(0, GD.jsx)("div", {
                className: "BottomScreenStatBarList",
                ...gD("hotbar"),
                children: (0, GD.jsx)("div", {
                  className: "BottomScreenStatBarWrapper",
                  children: (0, GD.jsxs)("div", {
                    className: "BottomScreenStatBarBackground",
                    children: [(0, GD.jsx)("div", {
                      className: "BottomScreenStatBar HealthBar",
                      style: {
                        transform: "scaleX(0.8)",
                        transformOrigin: "left center"
                      }
                    }), (0, GD.jsxs)("div", {
                      className: "BottomScreenStatBarText SmallTextBold",
                      children: [(0, GD.jsx)(yD.e, {
                        name: "heart"
                      }), " 80/100"]
                    })]
                  })
                })
              }), uD && (0, GD.jsxs)("div", {
                className: "AuraBarWrapper",
                children: [(0, GD.jsxs)("div", {
                  className: "AuraBarLabel SmallTextBold",
                  children: [(0, GD.jsx)("img", {
                    className: "AuraBarLabelImage",
                    src: (0, aD.e)("glint"),
                    alt: ""
                  }), (0, GD.jsx)("div", {
                    className: "AuraBarLabelText",
                    children: "0"
                  })]
                }), (0, GD.jsx)(TD.e, {
                  level: 2,
                  surface: "page",
                  className: "AuraBar",
                  children: (0, GD.jsx)("div", {
                    className: "AuraBarBackground",
                    style: {
                      width: "40%"
                    }
                  })
                })]
              }), (0, GD.jsx)("div", {
                className: "HotBarRow",
                children: (0, GD.jsx)("div", {
                  className: tD()("HotBarContainer Touch", {
                    KeysAbove: dD
                  }),
                  children: (0, GD.jsxs)("div", {
                    className: "HotBar",
                    ...gD("hotbar"),
                    children: [(0, GD.jsxs)("div", {
                      className: tD()("TouchInventoryKeys", {
                        NoAuraBar: !uD
                      }),
                      children: [(0, GD.jsx)("div", {
                        className: tD()("TouchInventoryKey ShopKey", BD("shop"), {
                          Hidden: !JD.shop
                        }),
                        ...gD("shop"),
                        children: (0, GD.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, GD.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, GD.jsx)(yD.e, {
                              name: "cart-shopping"
                            })
                          })
                        })
                      }), (0, GD.jsx)("div", {
                        className: tD()("TouchInventoryKey BagKey", BD("bag"), {
                          Hidden: !JD.bag
                        }),
                        ...gD("bag"),
                        children: (0, GD.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, GD.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, GD.jsx)(yD.e, {
                              name: "backpack"
                            })
                          })
                        })
                      })]
                    }), (0, GD.jsxs)("div", {
                      className: "HotBarGameItemsContainer",
                      children: [null !== rD && rD.map(((DD, JD) => (0, GD.jsx)(PD, {
                        item: DD,
                        selected: DD.classList.contains("Selected")
                      }, JD))), null === rD && sJ.map((DD => {
                        const JD = UJ[DD];
                        return (0, GD.jsx)("div", {
                          className: tD()("InvenItem", {
                            Selected: 0 === DD
                          }),
                          children: JD && (0, GD.jsx)("div", {
                            className: "HudPreviewItem",
                            children: (0, GD.jsx)(yD.e, {
                              name: JD
                            })
                          })
                        }, DD)
                      }))]
                    })]
                  })
                })
              })]
            }), (0, GD.jsx)("div", {
              className: "BottomRightElements",
              children: (0, GD.jsxs)("div", {
                className: "TouchComponentsButtons",
                children: [null !== eD && oD.h.map((DD => {
                  const JD = eD[DD];
                  return !JD && "U" === DD && sD && eD.A ? (0, GD.jsx)(vD, {
                    id: "use",
                    slot: DD,
                    icon: "hand-back-point-up",
                    className: "HudPreviewContextSlot",
                    hidden: kD
                  }, DD) : JD && (0, GD.jsx)(vD, {
                    id: oD.e[DD],
                    slot: DD,
                    face: JD,
                    className: FJ[DD],
                    hidden: kD
                  }, DD)
                })), (0, oD.p)(JD, sD).map((DD => (0, GD.jsx)(vD, {
                  id: oD.e[DD],
                  slot: DD,
                  icon: kJ[DD].icon,
                  label: jD(kJ[DD].labelKey),
                  className: "HudPreviewContextSlot",
                  hidden: kD
                }, DD))), null === eD && (0, GD.jsxs)(GD.Fragment, {
                  children: [(0, GD.jsx)(vD, {
                    id: "jump",
                    slot: "J",
                    icon: "arrow-up-from-line",
                    className: "JumpKey",
                    hidden: kD
                  }), (0, GD.jsx)(vD, {
                    id: "crouch",
                    slot: "C",
                    icon: "arrow-down-to-line",
                    className: "CrouchKey",
                    hidden: kD
                  }), sD && (0, GD.jsxs)(GD.Fragment, {
                    children: [(0, GD.jsx)(vD, {
                      id: "attack",
                      slot: "A",
                      icon: "swords",
                      hidden: kD
                    }), (0, GD.jsx)(vD, {
                      id: "use",
                      slot: "U",
                      icon: "hand-back-point-up",
                      hidden: kD
                    })]
                  }), (0, oD.j)(sD).map((DD => (0, GD.jsx)(vD, {
                    id: oD.e[DD],
                    slot: DD,
                    icon: kJ[DD].icon,
                    label: jD(kJ[DD].labelKey),
                    hidden: kD
                  }, DD))), (0, GD.jsx)(vD, {
                    id: "game",
                    slot: "G",
                    icon: "bolt",
                    hidden: kD
                  }), (0, GD.jsx)(vD, {
                    id: "zoom",
                    slot: "Z",
                    icon: "magnifying-glass-plus",
                    hidden: kD
                  }), (0, GD.jsx)(vD, {
                    id: "drop",
                    slot: "D",
                    icon: "hand-holding-box",
                    hidden: kD
                  })]
                })]
              })
            })]
          })
        }), (0, GD.jsxs)("div", {
          className: "TouchMovementWrapper",
          children: [(0, GD.jsx)("div", {
            className: "JoystickZone HudPreviewJoystickZone",
            children: (0, GD.jsxs)("div", {
              className: tD()("Joystick Resting HudPreviewJoystick", {
                Floating: !UD
              }),
              ...gD("joystick"),
              children: [(0, GD.jsx)("div", {
                className: "JoystickBase"
              }), (0, GD.jsx)("div", {
                className: "JoystickKnob"
              })]
            })
          }), JD.sprint && (0, GD.jsx)("div", {
            className: tD()("TouchSprintHit", BD("sprint"), {
              AtHome: !UD
            }),
            ...gD("sprint"),
            children: (0, GD.jsx)("div", {
              className: "TouchKey TouchSprintKey Lit",
              children: (0, GD.jsx)(yD.e, {
                name: "person-running"
              })
            })
          })]
        })]
      })
    }

    function dJ() {
      const [DD, JD] = (0, kD.useState)({}), FD = (0, kD.useCallback)((DD => {
        JD((JD => [...new Set([...Object.keys(JD), ...Object.keys(DD)])].every((FD => JD[FD] === DD[FD])) ? JD : DD))
      }), []);
      return [DD, FD]
    }
    const uJ = .05,
      pJ = 2 * uJ;

    function zJ(DD) {
      var JD;
      let {
        selected: FD,
        layout: kD,
        actionButtons: sD,
        keyNames: UD,
        overlaps: dD,
        scaleCaps: uD,
        joystickFixed: pD,
        onScale: jD,
        onHidden: eD,
        onReset: BD,
        locked: nD,
        lockable: qD,
        onLocked: ID,
        extra: cD
      } = DD;
      const {
        t: VD
      } = (0, xD.I)(), bD = FD ? hD.j[FD] : null, TD = null !== FD && nD.has(FD), iD = FD ? (0, rD.x)(kD.hudElements, FD)[2] : 1, mD = null !== (JD = FD && uD[FD]) && void 0 !== JD ? JD : rD.h, KD = DD => {
        FD && jD(FD, Math.min(mD, Math.round(100 * (iD + DD * pJ)) / 100))
      };
      return (0, GD.jsxs)(GD.Fragment, {
        children: [(0, GD.jsxs)("div", {
          className: tD()("HudQuickName SmallTextBold", {
            Overlap: dD.length > 0
          }),
          children: [dD.length > 0 && (0, GD.jsx)(yD.e, {
            name: "triangle-exclamation"
          }), bD ? (0, hD.y)(bD.id, sD, VD, UD) : VD("hudLayout:fullScreenHint"), dD.length > 0 && (0, GD.jsx)("span", {
            className: "HudQuickOverlap",
            children: VD("hudLayout:overlapsShort", {
              names: (0, hD.x)(dD, sD, VD, UD)
            })
          })]
        }), bD && (0, GD.jsxs)("div", {
          className: "HudQuickSize",
          children: [(0, GD.jsx)(zD.X, {
            disabled: TD || iD <= rD.i,
            ariaLabel: VD("hudLayout:smaller"),
            onClick: () => {
              KD(-1)
            },
            children: (0, GD.jsx)(yD.e, {
              name: "minus"
            })
          }), (0, GD.jsx)("span", {
            className: "HudQuickSizeValue",
            children: `${Math.round(100*iD)}%`
          }), (0, GD.jsx)(zD.X, {
            disabled: TD || iD >= mD,
            ariaLabel: VD("hudLayout:larger"),
            onClick: () => {
              KD(1)
            },
            children: (0, GD.jsx)(yD.e, {
              name: "plus"
            })
          })]
        }), (bD || cD) && (0, GD.jsxs)("div", {
          className: "HudQuickActions",
          children: [bD && (0, GD.jsxs)(GD.Fragment, {
            children: [(0, GD.jsx)(fD, {
              id: bD.id,
              actionButtons: sD,
              keyNames: UD,
              locked: TD,
              lockable: qD(bD.id),
              onLocked: ID
            }), (0, GD.jsx)(LD, {
              id: bD.id,
              elements: kD.hudElements,
              actionButtons: sD,
              keyNames: UD,
              onHidden: eD
            }), (0, GD.jsx)(SD, {
              id: bD.id,
              elements: kD.hudElements,
              actionButtons: sD,
              keyNames: UD,
              locked: TD,
              onReset: BD
            }), CD(bD.id, pD) && (0, GD.jsx)(ZD, {})]
          }), cD]
        })]
      })
    }
    var jJ = FD(1377),
      tJ = FD(6658),
      eJ = FD(6667);
    const yJ = "HudPreviewDoc",
      hJ = {
        hotbar: "TouchHotbar",
        keysAbove: "TouchHotbarKeysAbove",
        hasShop: "TouchHotbarHasShop",
        hasBag: "TouchHotbarHasBag"
      },
      rJ = new Set([yJ, ...Object.values(hJ), ...Object.values(eJ.c)]),
      GJ = new Set(rD.u.map(ND.C)),
      BJ = new Set(ND.i),
      LJ = 'style, link[rel="stylesheet"]';

    function SJ(DD, JD, FD, kD) {
      const sD = new Map,
        UD = new Set,
        xD = new URL(DD.baseURI).origin,
        dD = JD => {
          var FD;
          if ("LINK" !== JD.nodeName) return !0;
          const kD = null === (FD = JD.getAttribute("href")) || void 0 === FD ? void 0 : FD.trim();
          if (!kD) return !1;
          try {
            return new URL(kD, DD.baseURI).origin === xD
          } catch {
            return !1
          }
        };
      let uD = null;
      const pD = () => {
          uD !== (0 === UD.size) && (uD = 0 === UD.size, null === kD || void 0 === kD || kD(uD))
        },
        zD = DD => {
          const JD = DD.cloneNode(!0);
          if ("LINK" === JD.tagName) {
            UD.add(JD);
            const DD = () => {
              UD.delete(JD), pD()
            };
            JD.addEventListener("load", DD), JD.addEventListener("error", DD), FD && JD.addEventListener("load", FD)
          }
          return JD
        },
        jD = () => {
          const kD = function(DD) {
              const JD = [...DD.body.children].filter((DD => DD.matches(LJ)));
              return [...DD.head.querySelectorAll(LJ), ...JD]
            }(DD).filter(dD),
            xD = new Set(kD);
          for (const [DD, JD] of sD) xD.has(DD) || (JD.remove(), sD.delete(DD), UD.delete(JD));
          let uD = null;
          for (let DD = kD.length - 1; DD >= 0; DD--) {
            const UD = kD[DD];
            let xD = sD.get(UD);
            xD ? "STYLE" === UD.tagName && xD.textContent !== UD.textContent && (xD.textContent = UD.textContent, null === FD || void 0 === FD || FD()) : (xD = zD(UD), sD.set(UD, xD), JD.head.insertBefore(xD, uD)), uD = xD
          }
          pD()
        };
      jD();
      const tD = new MutationObserver(jD);
      return tD.observe(DD.head, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), tD.observe(DD.body, {
        childList: !0
      }), () => {
        tD.disconnect()
      }
    }

    function fJ(DD, JD, FD) {
      let {
        keysAbove: kD
      } = FD;
      const sD = [...DD.documentElement.classList].filter((DD => !rJ.has(DD) && !BJ.has(DD))),
        UD = [...JD.documentElement.classList].filter((DD => BJ.has(DD))),
        xD = [yJ, hJ.hotbar, hJ.hasShop, hJ.hasBag, ...Object.values(eJ.c)];
      kD && xD.push(hJ.keysAbove), JD.documentElement.className = [...sD, ...xD, ...UD].join(" ")
    }
    const nJ = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"],
      qJ = ["--in-game-zoom", "--ui-size"];

    function IJ(DD, JD, FD, kD, sD) {
      const UD = (0, rD.w)(FD, kD, "joystick"),
        xD = (0, ND.G)((0, ND.X)(FD, kD, sD), kD),
        dD = xD.classes.filter((DD => !GJ.has(DD))),
        uD = JD.documentElement,
        pD = FD.hudLayouts[kD].hudSafe,
        zD = (0, ND.M)(pD, window.innerWidth, window.innerHeight, cJ(), pD ? (0, ND.Z)(JD) : 0);
      (0, ND.bb)({
        ...xD,
        classes: dD
      }, {
        vars: uD,
        safe: uD,
        classes: uD
      }), uD.style.setProperty("--preview-joystick-shift-left", `${zD[3]}px`), uD.style.setProperty("--preview-joystick-shift-bottom", `${zD[2]}px`), uD.style.setProperty("--preview-joystick-scale", String(UD[2])), (0, tJ.d)(uD, JD, FD, kD);
      for (const jD of nJ) uD.style.setProperty(jD, DD.documentElement.style.getPropertyValue(jD) || "0px");
      for (const jD of qJ) uD.style.setProperty(jD, DD.documentElement.style.getPropertyValue(jD))
    }

    function cJ() {
      return (0, ND.U)(UD.e.get("notchSize"), window.innerWidth, window.innerHeight)
    }

    function CJ(DD) {
      return (0, ND.v)(cJ(), (0, ND.Z)(DD))
    }

    function ZJ(DD, JD, FD) {
      const kD = DD.documentElement.style,
        sD = (0, ND.Q)(JD),
        UD = kD.getPropertyValue(sD);
      try {
        return FD((DD => {
          kD.setProperty(sD, String(DD))
        }))
      } finally {
        "" === UD ? kD.removeProperty(sD) : kD.setProperty(sD, UD)
      }
    }

    function VJ(DD, JD) {
      const [FD, kD] = ZJ(DD, "hotbar", (JD => {
        const FD = FD => {
          var kD, sD;
          return JD((0, ND.A)(FD, (0, ND.ab)())), null !== (kD = null === (sD = DD.querySelector(".HotBarGameItemsContainer")) || void 0 === sD ? void 0 : sD.getBoundingClientRect().width) && void 0 !== kD ? kD : 0
        };
        return [FD(1), FD(rD.h)]
      }));
      return FD <= 0 ? rD.h : Math.min(rD.h, Math.max(1, Math.floor(kD / FD / JD + 1e-6) * JD))
    }
    const bJ = 3,
      TJ = .5,
      iJ = DD => DD.right - DD.left;
    const mJ = (DD, JD) => Math.abs((0, ED.c)(DD).x - (0, ED.c)(JD).x) + Math.abs((0, ED.c)(DD).y - (0, ED.c)(JD).y) + Math.abs(iJ(DD) - iJ(JD));

    function KJ(DD, JD, FD, kD, sD) {
      let {
        canKeep: UD = () => !0,
        passes: xD = bJ,
        before: dD
      } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
      const uD = JD.hudLayouts[FD].hudLocked.filter(UD);
      if (0 === uD.length) return JD;
      const pD = [...hD.d].filter((kD => !uD.includes(kD) && (0, rD.w)(DD, FD, kD).join() === (0, rD.w)(JD, FD, kD).join())),
        zD = DD => {
          const JD = (0, ED.G)(pD.flatMap((JD => DD[JD] ? [DD[JD]] : [])));
          return {
            ...DD,
            cluster: null !== JD && void 0 !== JD ? JD : void 0
          }
        };
      let jD = null;
      const tD = DD => {
          jD = DD;
          const JD = sD(DD);
          return JD && {
            ...JD,
            boxes: zD(JD.boxes)
          }
        },
        eD = dD ? {
          ...dD,
          boxes: zD(dD.boxes)
        } : tD(DD),
        yD = eD && tD(JD);
      if (!eD || !yD) return JD;
      const GD = eD.boxes;
      let BD = yD.boxes;
      const LD = eD.keysAbove !== yD.keysAbove,
        SD = LD || Boolean(eD.shopAlone) !== Boolean(yD.shopAlone),
        fD = new Set(uD.filter((DD => !(0, hD.C)(DD) || !("bag" === DD ? LD : SD))));
      let nD = JD;
      for (let hD = 0; hD < xD && fD.size > 0; hD++) {
        var qD, ID;
        const DD = new Map;
        for (const JD of fD) {
          const sD = GD[JD],
            UD = BD[JD],
            xD = sD && UD ? EJ((0, rD.w)(nD, FD, JD), sD, UD, kD) : null;
          xD ? DD.set(JD, xD) : fD.delete(JD)
        }
        if (0 === DD.size) break;
        let sD = nD;
        for (const [JD, kD] of DD) sD = (0, rD.hb)(sD, FD, JD, kD);
        const UD = null === (qD = tD(sD)) || void 0 === qD ? void 0 : qD.boxes;
        if (!UD) return JD;
        let xD = nD;
        for (const [JD, kD] of DD) {
          const DD = UD[JD];
          DD && mJ(GD[JD], DD) < mJ(GD[JD], BD[JD]) - TJ ? xD = (0, rD.hb)(xD, FD, JD, kD) : fD.delete(JD)
        }
        if (xD === nD) break;
        const dD = [...DD.keys()].every((DD => fD.has(DD)));
        nD = dD ? sD : xD;
        const uD = dD ? UD : null === (ID = tD(nD)) || void 0 === ID ? void 0 : ID.boxes;
        if (!uD) return JD;
        BD = uD
      }
      return jD !== nD && sD(nD), nD
    }

    function EJ(DD, JD, FD, kD) {
      let [sD, UD, xD] = DD;
      const dD = {};
      iJ(FD) > 0 && Math.abs(iJ(JD) - iJ(FD)) > TJ && (dD.scale = Math.max(rD.i, Math.min(rD.h, xD * iJ(JD) / iJ(FD))));
      const uD = (0, ED.c)(JD).x - (0, ED.c)(FD).x,
        pD = (0, ED.c)(JD).y - (0, ED.c)(FD).y;
      return (Math.abs(uD) > TJ || Math.abs(pD) > TJ) && (dD.dx = sD + uD / kD.width, dD.dy = UD + pD / kD.height), void 0 === dD.scale && void 0 === dD.dx ? null : dD
    }
    const YJ = 40,
      MJ = 5,
      NJ = 6,
      aJ = YJ / 2,
      RJ = 8;
    let HJ = 0;

    function oJ() {
      return HJ > 0
    }
    const gJ = DD => 0 === DD.dx && 0 === DD.dy,
      vJ = .001,
      PJ = DD => Math.abs(DD.dx) >= 5e-4 || Math.abs(DD.dy) >= 5e-4 ? DD : {
        dx: DD.dx,
        dy: DD.dy < 0 ? -.001 : vJ
      };

    function lJ(DD) {
      let {
        preview: JD,
        stageRef: FD,
        ringRef: sD,
        centreLineRef: UD,
        snapCentre: xD,
        ready: dD,
        measure: uD,
        k: pD,
        viewport: zD,
        boxes: jD,
        pieces: tD,
        selected: eD,
        insets: yD,
        layout: GD,
        canMove: BD,
        onSelect: LD,
        onMove: SD
      } = DD;
      const fD = (0, kD.useRef)(null),
        nD = (0, kD.useCallback)((() => null !== fD.current), []),
        qD = (DD, JD) => {
          if (!JD) return null;
          const FD = (0, ED.c)(DD.origin),
            kD = (0, ED.c)(JD),
            sD = (DD.to.dx - DD.from.dx) * zD.width,
            UD = (DD.to.dy - DD.from.dy) * zD.height,
            xD = JD.right - JD.left,
            dD = JD.bottom - JD.top;
          return {
            skew: {
              x: kD.x - FD.x - sD,
              y: kD.y - FD.y - UD
            },
            box: {
              left: FD.x - xD / 2,
              top: FD.y - dD / 2,
              right: FD.x + xD / 2,
              bottom: FD.y + dD / 2
            }
          }
        },
        ID = (DD, FD) => {
          var kD;
          const xD = fD.current;
          if (!xD || xD.pointerId !== DD.pointerId) return;
          fD.current = null, null === (kD = UD.current) || void 0 === kD || kD.classList.remove("Shown", "Snapped");
          const dD = sD.current;
          if (dD && null !== xD.ringStyle && dD.setAttribute("style", xD.ringStyle), FD && xD.moved) {
            const DD = gJ(xD.to) ? null : uD(xD.id),
              JD = DD ? (0, ED.D)(DD, (0, ED.B)(zD.width, zD.height, yD)) : {
                x: 0,
                y: 0
              },
              FD = {
                dx: xD.to.dx + JD.x / zD.width,
                dy: xD.to.dy + JD.y / zD.height
              },
              kD = gJ(xD.to) ? FD : PJ(FD);
            SD(xD.id, kD.dx, kD.dy)
          } else JD(xD.id, null), FD && xD.tapPick && LD(xD.tapPick)
        };
      return {
        busy: nD,
        handlers: {
          onPointerDown: DD => {
            var JD;
            if (!dD || fD.current || !DD.target.closest(".HudPreviewHandle")) return;
            const kD = FD.current.getBoundingClientRect(),
              sD = {
                x: (DD.clientX - kD.left) / pD,
                y: (DD.clientY - kD.top) / pD
              },
              UD = (0, ED.w)(sD, tD, YJ / pD),
              xD = null !== eD ? hD.s.get(eD) : void 0,
              uD = void 0 !== xD && null !== (0, ED.w)(sD, tD.filter((DD => {
                let {
                  id: JD
                } = DD;
                return xD.has(JD)
              })), YJ / pD),
              zD = "menu" === eD && void 0 !== jD.menu && (0, ED.d)(jD.menu, sD) && ("menu" === UD || null !== UD && (0, MD.D)(UD, GD.hudElements[UD])),
              yD = uD ? eD : zD ? "menu" : null,
              rD = null !== yD,
              SD = null !== yD && void 0 !== yD ? yD : UD;
            if (!SD) return;
            if (function(DD) {
                HJ++;
                const JD = FD => {
                  FD.pointerId === DD && (HJ = Math.max(0, HJ - 1), window.removeEventListener("pointerup", JD, !0), window.removeEventListener("pointercancel", JD, !0))
                };
                window.addEventListener("pointerup", JD, !0), window.addEventListener("pointercancel", JD, !0)
              }(DD.pointerId), !BD(SD)) return void LD(rD && UD ? UD : SD);
            LD(SD);
            const [nD, qD] = null !== (JD = GD.hudElements[SD]) && void 0 !== JD ? JD : [0, 0], ID = {
              dx: nD,
              dy: qD
            }, cD = {
              skew: {
                x: 0,
                y: 0
              },
              box: jD[SD]
            };
            fD.current = {
              id: SD,
              pointerId: DD.pointerId,
              startX: DD.clientX,
              startY: DD.clientY,
              origin: jD[SD],
              from: ID,
              to: ID,
              moved: !1,
              home: gJ(ID) ? {
                centre: (0, ED.c)(jD[SD]),
                anchor: cD
              } : null,
              away: gJ(ID) ? null : cD,
              anchor: cD,
              ringStyle: null,
              tapPick: rD ? UD : null
            }, DD.currentTarget.setPointerCapture(DD.pointerId)
          },
          onPointerMove: DD => {
            const FD = fD.current;
            if (!FD || FD.pointerId !== DD.pointerId) return;
            const kD = DD.clientX - FD.startX,
              dD = DD.clientY - FD.startY;
            if (!FD.moved && Math.hypot(kD, dD) < MJ) return;
            const jD = !FD.moved;
            var tD, eD;
            (FD.moved = !0, jD) && (FD.ringStyle = null !== (tD = null === (eD = sD.current) || void 0 === eD ? void 0 : eD.getAttribute("style")) && void 0 !== tD ? tD : null);
            const hD = (0, ED.B)(zD.width, zD.height, yD);
            if (!FD.home) {
              var GD;
              FD.to = {
                dx: 0,
                dy: 0
              }, JD(FD.id, FD.to);
              const DD = uD(FD.id),
                kD = null !== (GD = qD(FD, DD)) && void 0 !== GD ? GD : {
                  skew: {
                    x: 0,
                    y: 0
                  },
                  box: FD.origin
                },
                sD = (0, ED.c)(FD.origin);
              FD.home = {
                centre: DD ? (0, ED.c)(DD) : {
                  x: sD.x - FD.from.dx * zD.width,
                  y: sD.y - FD.from.dy * zD.height
                },
                anchor: kD
              }
            }
            const BD = FD.home;
            let LD = !1;
            const SD = DD => {
                LD = !1;
                let sD = (0, ED.m)(DD.box, kD / pD, dD / pD, hD);
                const UD = zD.width / 2;
                if (xD && Math.abs((0, ED.c)(FD.origin).x + sD.x - UD) <= RJ / pD) {
                  const JD = UD - (0, ED.c)(FD.origin).x,
                    kD = (0, ED.m)(DD.box, JD, sD.y, hD);
                  LD = Math.abs(kD.x - JD) < .01, LD && (sD = kD)
                }
                const uD = (0, ED.v)(FD.from, sD.x - DD.skew.x, sD.y - DD.skew.y, zD.width, zD.height);
                FD.to = PJ(uD), FD.anchor = DD, JD(FD.id, FD.to)
              },
              nD = (0, ED.m)(BD.anchor.box, kD / pD, dD / pD, hD),
              ID = UD.current,
              cD = (0, ED.c)(FD.origin),
              CD = ((0, rD.H)(FD.id) ? aJ : NJ) / pD;
            if (Math.abs(cD.x + nD.x - BD.centre.x) <= CD && Math.abs(cD.y + nD.y - BD.centre.y) <= CD) FD.to = {
              dx: 0,
              dy: 0
            }, FD.anchor = BD.anchor, LD = xD && Math.abs(BD.centre.x - zD.width / 2) < 1, JD(FD.id, FD.to);
            else if (FD.away) SD(FD.away);
            else {
              var ZD;
              SD(BD.anchor), FD.away = null !== (ZD = qD(FD, uD(FD.id))) && void 0 !== ZD ? ZD : BD.anchor, SD(FD.away)
            }
            null === ID || void 0 === ID || ID.classList.add("Shown"), null === ID || void 0 === ID || ID.classList.toggle("Snapped", LD), (DD => {
              const JD = sD.current;
              if (JD) {
                const {
                  skew: FD,
                  box: kD
                } = DD.anchor;
                JD.style.left = kD.left * pD + "px", JD.style.top = kD.top * pD + "px", JD.style.width = (kD.right - kD.left) * pD + "px", JD.style.height = (kD.bottom - kD.top) * pD + "px", JD.style.translate = `${((DD.to.dx-DD.from.dx)*zD.width+FD.x)*pD}px ${((DD.to.dy-DD.from.dy)*zD.height+FD.y)*pD}px`
              }
            })(FD)
          },
          onPointerUp: DD => {
            ID(DD, !0)
          },
          onPointerCancel: DD => {
            ID(DD, !1)
          }
        }
      }
    }
    var OJ = FD(9577),
      QJ = FD(12212),
      XJ = FD(12233),
      wJ = FD(12241);
    const WJ = "<!DOCTYPE html><html><head></head><body></body></html>";

    function AJ(DD, JD) {
      return Object.keys(DD).filter((DD => DD !== JD)).map((JD => DD[JD]))
    }

    function DF(DD) {
      return DD.map((DD => {
        let {
          id: JD,
          box: FD
        } = DD;
        return `${JD}:${FD.left},${FD.top},${FD.right},${FD.bottom}`
      })).join(";")
    }

    function JF(DD) {
      const JD = [],
        FD = JD => (0, rD.H)(JD) && !DD.documentElement.classList.contains((0, ND.I)(JD));
      for (const dD of DD.querySelectorAll(`[${hD.f}]`)) {
        if (dD.matches(".TouchInventoryKey.Hidden")) continue;
        const DD = FD(dD.getAttribute(hD.f)) ? dD.querySelector(".ScaleOnHover") : null,
          kD = (null !== DD && void 0 !== DD ? DD : dD).getBoundingClientRect();
        (kD.width > 0 || kD.height > 0) && JD.push({
          id: dD.getAttribute(hD.f),
          box: (0, ED.f)(kD)
        })
      }
      const kD = DD => (0, ED.G)(JD.filter((JD => {
          let {
            id: FD
          } = JD;
          return DD(FD)
        })).map((DD => {
          let {
            box: JD
          } = DD;
          return JD
        }))),
        sD = {};
      for (const dD of new Set(JD.map((DD => DD.id)))) sD[dD] = kD((DD => DD === dD));
      for (const [dD, uD] of hD.s) {
        const DD = kD((DD => uD.has(DD)));
        DD && (sD[dD] = DD)
      }
      const UD = DD.querySelector(".TouchInventoryKeys"),
        xD = UD ? (0, ED.f)(UD.getBoundingClientRect()) : null;
      return {
        boxes: sD,
        pieces: JD,
        pairHome: xD
      }
    }

    function FF(DD, JD, FD) {
      const kD = JD.right - JD.left,
        sD = JD.bottom - JD.top;
      return ZJ(DD, "cluster", (JD => {
        const UD = FD => {
            JD(FD);
            const kD = [...DD.querySelectorAll(`[${hD.f}]:not(.HudPreviewGhost)`)].filter((DD => hD.d.has(DD.getAttribute(hD.f)))).map((DD => (0, ED.f)(DD.getBoundingClientRect()))),
              sD = (0, ED.G)(kD);
            return sD ? {
              w: sD.right - sD.left,
              h: sD.bottom - sD.top
            } : null
          },
          xD = DD => !DD || DD.w <= kD && DD.h <= sD,
          dD = UD(1),
          uD = UD(rD.h);
        if (!dD || xD(uD)) return rD.h;
        const pD = (DD, JD, FD) => JD > DD ? 1 + (FD - DD) * (rD.h - 1) / (JD - DD) : rD.h;
        let zD = Math.floor(Math.min(rD.h, pD(dD.w, uD.w, kD), pD(dD.h, uD.h, sD)) / FD + 1e-6) * FD;
        for (; zD > 1 && !xD(UD(zD));) zD = Math.round(100 * (zD - FD)) / 100;
        return Math.max(1, zD)
      }))
    }

    function kF(DD) {
      fJ(document, DD, {
        keysAbove: !1
      });
      const JD = parseFloat(getComputedStyle(DD.documentElement).getPropertyValue("--touch-hotbar-ends-spare")),
        FD = Number.isFinite(JD) && JD < 0;
      return fJ(document, DD, {
        keysAbove: FD
      }), (0, XJ.d)(DD, {
        inGame: !1
      }), FD
    }

    function sF(DD) {
      const JD = DD.querySelector(".TouchInventoryKey.ShopKey");
      return null !== JD && "1" === getComputedStyle(JD).getPropertyValue("--touch-shop-above").trim()
    }

    function UF(DD, JD) {
      let {
        layout: FD,
        orientation: sD,
        viewport: UD,
        replicaKey: xD,
        joystickFixed: dD,
        busy: uD
      } = JD;
      const [pD, zD] = (0, kD.useState)(null), [jD, tD] = (0, kD.useState)({
        boxes: {},
        pieces: []
      }), [eD, yD] = (0, kD.useState)({
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }), [rD, GD] = (0, kD.useState)(!1), [BD, LD] = (0, kD.useState)(!1), [SD, fD] = (0, kD.useState)(!1), nD = (0, kD.useCallback)((DD => {
        LD(DD), DD && fD(!0)
      }), []), qD = FD.hudLayouts[sD].hudSafe;
      (0, kD.useLayoutEffect)((() => function(DD, JD) {
        const FD = DD.contentDocument;
        try {
          FD.open(), FD.write(WJ), FD.close()
        } catch {
          const FD = () => {
            const kD = DD.contentDocument;
            "about:srcdoc" === (null === kD || void 0 === kD ? void 0 : kD.URL) && "complete" === kD.readyState && (DD.removeEventListener("load", FD), JD(kD))
          };
          return DD.addEventListener("load", FD), DD.srcdoc = WJ, () => {
            DD.removeEventListener("load", FD)
          }
        }
        return JD(FD), () => {}
      }(DD.current, zD)), [DD]);
      const ID = (0, kD.useCallback)((() => {
          pD && ((0, MD.G)(pD), tD(JF(pD)), yD(function(DD, JD) {
            const FD = CJ(DD),
              [kD, sD, UD, xD] = JD ? (0, ND.w)(JD, window.innerWidth, window.innerHeight, FD) : FD;
            return {
              top: kD,
              right: sD,
              bottom: UD,
              left: xD
            }
          }(pD, qD)))
        }), [pD, qD]),
        cD = (0, kD.useCallback)((() => {
          pD && GD(kF(pD))
        }), [pD]),
        CD = (0, kD.useRef)((() => {}));
      return CD.current = () => {
        cD(), uD() || ID()
      }, (0, kD.useLayoutEffect)((() => {
        if (pD) return SJ(document, pD, (() => {
          CD.current()
        }), nD)
      }), [pD, nD]), (0, kD.useLayoutEffect)(cD, [cD, UD]), (0, kD.useLayoutEffect)((() => {
        pD && (fJ(document, pD, {
          keysAbove: rD
        }), IJ(document, pD, FD, sD, dD), cD(), ID())
      }), [pD, FD, sD, rD, xD, dD, UD, ID, cD]), (0, kD.useEffect)((() => {
        var DD;
        if (!pD) return;
        const JD = new ResizeObserver((() => {
          uD() || ID()
        }));
        for (const FD of pD.querySelectorAll(`[${hD.f}]`)) JD.observe(FD);
        return null === (DD = pD.fonts) || void 0 === DD || DD.ready.then(ID), () => {
          JD.disconnect()
        }
      }), [pD, ID, uD, xD]), {
        doc: pD,
        boxes: jD.boxes,
        pieces: jD.pieces,
        insets: eD,
        keysAbove: rD,
        ready: BD,
        settled: SD
      }
    }
    const xF = 250,
      dF = 18,
      uF = 7.5,
      pF = 14,
      zF = ["Above", "Below", "Left", "Right"];

    function jF(DD, JD, FD, kD, sD) {
      const UD = FD[DD],
        xD = (UD.left + UD.right) / 2,
        dD = (UD.top + UD.bottom) / 2,
        uD = (JD.length * uF + pF) / kD,
        pD = dF / kD,
        zD = {
          Above: {
            left: xD - uD / 2,
            top: UD.top - pD,
            right: xD + uD / 2,
            bottom: UD.top
          },
          Below: {
            left: xD - uD / 2,
            top: UD.bottom,
            right: xD + uD / 2,
            bottom: UD.bottom + pD
          },
          Left: {
            left: UD.left - uD,
            top: dD - pD / 2,
            right: UD.left,
            bottom: dD + pD / 2
          },
          Right: {
            left: UD.right,
            top: dD - pD / 2,
            right: UD.right + uD,
            bottom: dD + pD / 2
          }
        },
        jD = AJ(FD, DD),
        tD = {
          left: 0,
          top: 0,
          right: sD.width,
          bottom: sD.height
        };
      return zF[(0, ED.s)(zF.map((DD => zD[DD])), jD, {
        bounds: tD
      })]
    }

    function tF() {
      const [DD, JD] = (0, iD.b)();
      return (0, kD.useMemo)((() => ({
        width: DD,
        height: JD
      })), [DD, JD])
    }

    function eF(DD) {
      var JD;
      const {
        layout: FD,
        orientation: sD,
        selected: UD,
        onSelect: dD,
        onMove: uD,
        canMove: pD,
        actionButtons: zD,
        joystickFixed: jD,
        presence: eD,
        keyNames: BD,
        maxHeight: LD,
        fill: SD = !1,
        apiRef: fD
      } = DD, {
        t: nD
      } = (0, xD.I)(), qD = tF(), ID = (null !== (JD = (0, mD.i)("maxAuraLevel")) && void 0 !== JD ? JD : 0) > 0, cD = FD.hudLayouts[sD], CD = (0, kD.useRef)(null), ZD = (0, kD.useRef)(null), bD = (0, kD.useRef)(null), TD = (0, kD.useRef)(null), iD = (0, kD.useRef)(null), aD = (0, kD.useRef)(null), RD = (0, KD.e)(CD).width, HD = SD ? 1 : RD > 0 ? (0, ED.y)(RD, qD.width, qD.height, LD) : 0, oD = (0, kD.useRef)((() => !1)), gD = (0, kD.useCallback)((() => oD.current()), []), vD = `${zD}:${jD}:${ID}`, {
        doc: PD,
        boxes: lD,
        pieces: OD,
        insets: QD,
        keysAbove: XD,
        ready: wD,
        settled: WD
      } = UF(bD, {
        layout: FD,
        orientation: sD,
        viewport: qD,
        replicaKey: vD,
        joystickFixed: jD,
        busy: gD
      }), AD = (0, kD.useCallback)((function(DD) {
        PD && function(DD, JD, FD, kD, sD) {
          IJ(document, DD, JD, FD, kD), "shop" === sD ? kF(DD) : ("bag" !== sD && "inventory" !== sD && "hotbar" !== sD || (0, QJ.d)(DD), (0, wJ.e)(DD))
        }(PD, DD, sD, jD, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
      }), [PD, sD, jD]), DJ = (0, kD.useCallback)((DD => {
        if (!PD || !WD) return null;
        AD(DD);
        const JD = kF(PD),
          FD = function(DD, JD) {
            let {
              boxes: FD,
              pieces: kD,
              pairHome: sD
            } = DD;
            const UD = kD.find((DD => hD.p.has(DD.id)));
            if (!UD || !sD) return FD;
            const xD = (0, ED.c)(sD),
              dD = JD(UD.id),
              uD = iJ(UD.box) / dD / 2,
              pD = (UD.box.bottom - UD.box.top) / dD / 2;
            return {
              ...FD,
              inventory: {
                left: xD.x - uD,
                top: xD.y - pD,
                right: xD.x + uD,
                bottom: xD.y + pD
              }
            }
          }(JF(PD), (JD => (0, rD.w)(DD, sD, JD)[2]));
        return {
          boxes: FD,
          keysAbove: JD,
          shopAlone: sF(PD)
        }
      }), [PD, WD, AD, sD]), FJ = (0, kD.useRef)(null), kJ = (0, kD.useRef)(null), sJ = (0, kD.useRef)(FD);
      sJ.current = FD;
      const UJ = (0, kD.useCallback)((() => {
        null !== FJ.current && (cancelAnimationFrame(FJ.current), FJ.current = null)
      }), []);
      (0, kD.useEffect)((() => UJ), [FD, UJ]);
      const dJ = (0, kD.useRef)(-1 / 0),
        {
          lockable: pJ
        } = DD,
        zJ = (0, kD.useCallback)((function(DD) {
          let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (AD(DD, JD), dJ.current = performance.now(), !WD || 0 === FD.hudLayouts[sD].hudLocked.length) return;
          const kD = FD;
          UJ(), FJ.current = requestAnimationFrame((() => {
            var FD;
            if (FJ.current = null, sJ.current !== kD) return;
            const UD = (null === (FD = kJ.current) || void 0 === FD ? void 0 : FD.from) === kD ? kJ.current.measured : DJ(kD);
            UD && (kJ.current = {
              from: kD,
              measured: UD
            }), AD(UD ? KJ(kD, DD, sD, qD, DJ, {
              canKeep: pJ,
              passes: 1,
              before: UD
            }) : DD, JD)
          }))
        }), [AD, WD, FD, sD, qD, DJ, pJ, UJ]),
        tJ = lJ({
          preview: (DD, JD) => {
            JD ? zJ((0, rD.hb)(FD, sD, DD, JD), DD) : (UJ(), AD(FD, DD))
          },
          stageRef: ZD,
          ringRef: TD,
          centreLineRef: iD,
          snapCentre: FD.hudSnapCentre,
          ready: WD,
          measure: DD => {
            const JD = PD && wD ? JF(PD).boxes[DD] : void 0;
            return JD && (0, ED.i)(JD, qD.width, qD.height) ? JD : null
          },
          k: HD,
          viewport: qD,
          boxes: lD,
          pieces: OD,
          selected: UD,
          insets: QD,
          layout: cD,
          canMove: pD,
          onSelect: dD,
          onMove: (DD, JD, FD) => {
            UJ(), uD(DD, JD, FD)
          }
        });
      (0, kD.useLayoutEffect)((() => {
        oD.current = tJ.busy
      }), [tJ.busy]);
      const eJ = (0, kD.useRef)([]),
        yJ = (0, kD.useRef)(cD.hudElements);
      (0, kD.useEffect)((() => {
        for (const sD of Object.keys(cD.hudElements)) {
          var DD, JD, FD, kD;
          (null !== (DD = null === (JD = cD.hudElements[sD]) || void 0 === JD ? void 0 : JD[2]) && void 0 !== DD ? DD : 1) > (null !== (FD = null === (kD = yJ.current[sD]) || void 0 === kD ? void 0 : kD[2]) && void 0 !== FD ? FD : 1) && pD(sD) && !(0, MD.D)(sD, cD.hudElements[sD]) && eJ.current.push(...(0, hD.G)(sD, XD, pD))
        }
        yJ.current = cD.hudElements
      }), [cD.hudElements, pD, XD]), (0, kD.useEffect)((() => {
        if (!wD) return;
        const DD = (0, ED.B)(qD.width, qD.height, QD);
        for (const FD of (0, hD.E)(eJ.current.splice(0), lD, DD, pD)) {
          const kD = lD[FD];
          if (!kD || tJ.busy() || !(0, ED.i)(kD, qD.width, qD.height)) continue;
          const sD = (0, ED.D)(kD, DD);
          if (0 !== sD.x || 0 !== sD.y) {
            var JD;
            const [DD, kD] = null !== (JD = cD.hudElements[FD]) && void 0 !== JD ? JD : [0, 0];
            uD(FD, DD + sD.x / qD.width, kD + sD.y / qD.height)
          }
        }
      }), [lD, wD]), (0, kD.useImperativeHandle)(fD, (() => ({
        setScale: (DD, JD) => {
          zJ((0, rD.hb)(FD, sD, DD, {
            scale: JD
          }))
        },
        setKeyStyle: DD => {
          AD({
            ...FD,
            ...DD
          })
        },
        keepLocks: (DD, JD) => (UJ(), KJ(DD, JD, sD, qD, DJ, {
          canKeep: pJ
        })),
        setSafe: DD => {
          const JD = (0, ND.w)(DD, qD.width, qD.height, CJ(null !== PD && void 0 !== PD ? PD : document));
          zJ((0, rD.mb)(FD, sD, DD)), aD.current && (aD.current.style.inset = JD.map((DD => DD * HD + "px")).join(" "))
        }
      })), [AD, zJ, DJ, UJ, pJ, PD, FD, sD, qD, HD]);
      const hJ = (0, rD.o)(cD.hudElements),
        rJ = UD ? lD[UD] : void 0,
        GJ = UD ? (0, hD.y)(UD, zD, nD, BD) : "",
        BJ = (0, jJ.i)(qD.width, qD.height),
        LJ = UD ? (0, YD.d)(UD, OD, cD, null !== eD.legacyRow && BJ) : [],
        SJ = new Set((0, MD.y)(cD.hudElements)),
        fJ = LJ.join(),
        nJ = (0, kD.useRef)(DD.onReady);
      nJ.current = DD.onReady, (0, kD.useEffect)((() => {
        var DD;
        null === (DD = nJ.current) || void 0 === DD || DD.call(nJ, WD)
      }), [WD]);
      const qJ = (0, kD.useRef)(DD.onMeasured);
      (0, kD.useLayoutEffect)((() => {
        qJ.current = DD.onMeasured
      }));
      const cJ = (0, kD.useRef)({
          layout: null,
          input: "",
          caps: {}
        }),
        ZJ = [DF(OD), qD.width, qD.height, QD.top, QD.right, QD.bottom, QD.left, wD, vD].join("|");
      (0, kD.useEffect)((() => {
        const DD = fJ ? fJ.split(",") : [],
          JD = () => {
            var JD;
            null === (JD = qJ.current) || void 0 === JD || JD.call(qJ, lD, DD, cJ.current.caps)
          };
        let FD;
        const kD = () => {
          const DD = sJ.current;
          if (!PD || DD === cJ.current.layout && ZJ === cJ.current.input) return !1;
          const sD = dJ.current + xF - performance.now();
          return DD === cJ.current.layout && (sD > 0 || gD()) ? (FD = setTimeout((() => {
            kD() && JD()
          }), Math.max(sD, xF / 4)), !1) : (cJ.current = {
            layout: DD,
            input: ZJ,
            caps: {
              hotbar: VJ(PD, uJ),
              cluster: FF(PD, (0, ED.B)(qD.width, qD.height, QD), uJ)
            }
          }, !0)
        };
        return kD(), JD(), () => {
          clearTimeout(FD)
        }
      }), [lD, fJ, PD, qD, QD, ZJ, gD]);
      const bJ = DD => ({
        left: DD.left * HD,
        top: DD.top * HD,
        width: (DD.right - DD.left) * HD,
        height: (DD.bottom - DD.top) * HD
      });
      return (0, GD.jsx)("div", {
        ref: CD,
        className: tD()("HudPreviewBox", {
          Fill: SD
        }),
        style: {
          height: qD.height * HD
        },
        children: (0, GD.jsxs)("div", {
          ref: ZD,
          className: "HudPreviewStage",
          style: {
            width: qD.width * HD,
            height: qD.height * HD
          },
          children: [(0, GD.jsx)("iframe", {
            ref: bD,
            className: "HudPreviewFrame",
            title: nD("hudLayout:preview"),
            "aria-hidden": !0,
            tabIndex: -1,
            style: {
              width: qD.width,
              height: qD.height,
              transform: `scale(${HD})`
            }
          }), PD && (0, VD.createPortal)((0, GD.jsx)(xJ, {
            presence: eD,
            portraitPhone: BJ,
            hidden: hJ,
            actionButtons: zD,
            joystickFixed: jD,
            keysAbove: XD,
            auraBar: ID,
            legacyRow: JJ(eD.legacyRow, cD),
            moved: SJ
          }), PD.body), (0, GD.jsxs)("div", {
            className: "HudPreviewOverlay",
            ...tJ.handlers,
            ...OJ.d,
            children: [(0, GD.jsx)("div", {
              ref: aD,
              className: "HudPreviewSafeZone",
              style: {
                top: QD.top * HD,
                right: QD.right * HD,
                bottom: QD.bottom * HD,
                left: QD.left * HD
              }
            }), OD.map(((DD, JD) => {
              let {
                id: FD,
                box: kD
              } = DD;
              return (0, GD.jsx)("div", {
                className: "HudPreviewHandle",
                style: bJ((0, ED.q)(kD, YJ / HD))
              }, `${FD}:${JD}`)
            })), cD.hudLocked.map((DD => {
              const JD = lD[DD];
              return JD && (0, GD.jsx)("span", {
                className: "HudPreviewLockBadge",
                style: {
                  left: JD.right * HD,
                  top: JD.top * HD
                },
                children: (0, GD.jsx)(yD.e, {
                  name: "lock"
                })
              }, DD)
            })), (0, GD.jsx)("div", {
              ref: iD,
              className: "HudPreviewCentreLine",
              style: {
                left: qD.width / 2 * HD
              }
            }), UD && rJ && (0, GD.jsx)("div", {
              ref: TD,
              className: tD()("HudPreviewRing", {
                Fixed: !pD(UD),
                Overlap: LJ.length > 0
              }),
              style: bJ(rJ),
              children: (0, GD.jsx)("span", {
                className: tD()("HudPreviewRingLabel", jF(UD, GJ, lD, HD, qD)),
                children: GJ
              })
            })]
          })]
        })
      })
    }
    var yF = FD(5522);
    const hF = 6;
    const rF = "hudFullScreen";

    function GF(DD) {
      let {
        onScale: JD,
        onHidden: FD,
        onReset: sD,
        locked: UD,
        lockable: dD,
        onLocked: uD,
        onClose: pD,
        ...jD
      } = DD;
      const {
        t: tD
      } = (0, xD.I)(), eD = (0, kD.useRef)(null);
      (0, bD.o)("popup", eD, pD),
      function(DD) {
        const JD = (0, kD.useRef)(DD);
        JD.current = DD, (0, kD.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [rF]: !0
          }, "");
          let DD = !1;
          const FD = () => {
            DD = !0, JD.current()
          };
          return window.addEventListener("popstate", FD), () => {
            var JD;
            window.removeEventListener("popstate", FD), !DD && null !== (JD = window.history.state) && void 0 !== JD && JD[rF] && window.history.back()
          }
        }), [])
      }(pD), (0, kD.useEffect)((() => {
        function DD(DD) {
          "Escape" === DD.key && (DD.stopPropagation(), pD())
        }
        return window.addEventListener("keydown", DD, !0), () => {
          window.removeEventListener("keydown", DD, !0)
        }
      }), [pD]);
      const {
        selected: yD
      } = jD, hD = (0, kD.useRef)(null), rD = (0, kD.useRef)(null), [BD, LD] = (0, kD.useState)(!1);
      (0, yF.c)(rD, !BD);
      const [SD, fD] = (0, kD.useState)(null), [nD, qD] = (0, kD.useState)([]), [ID, cD] = dJ(), CD = (0, kD.useRef)(jD.selected);
      CD.current = jD.selected;
      const ZD = (0, kD.useRef)({}),
        iD = (0, kD.useCallback)((() => {
          const DD = hD.current;
          DD && fD(function(DD, JD, FD) {
            var kD;
            const {
              innerWidth: sD,
              innerHeight: UD
            } = window, xD = DD.offsetWidth, dD = DD.offsetHeight, uD = Math.max(cJ()[0], hF), pD = [];
            for (const tD of [uD, .2 * UD, .5 * UD - dD / 2, .33 * UD])
              for (const DD of [.5, .3, .7]) pD.push({
                left: Math.max(0, Math.min(sD - xD - hF, Math.max(hF, sD * DD - xD / 2))),
                top: tD
              });
            const zD = pD.map((DD => ({
                left: DD.left - hF,
                top: DD.top - hF,
                right: DD.left + xD + hF,
                bottom: DD.top + dD + hF
              }))),
              jD = AJ(JD, FD);
            return pD[(0, ED.s)(zD, jD, {
              avoid: FD && null !== (kD = JD[FD]) && void 0 !== kD ? kD : null
            })]
          }(DD, ZD.current, CD.current))
        }), []),
        mD = (0, kD.useCallback)(((DD, JD, FD) => {
          qD(JD), cD(FD), ZD.current = DD, iD()
        }), [iD, cD]);
      return (0, kD.useLayoutEffect)(iD, [jD.selected, iD]), (0, VD.createPortal)((0, GD.jsxs)("div", {
        ref: eD,
        className: "HudFullScreenEditor",
        children: [(0, GD.jsx)(eF, {
          ...jD,
          maxHeight: window.innerHeight,
          fill: !0,
          onMeasured: mD,
          onReady: LD,
          lockable: dD
        }), (0, GD.jsxs)(TD.e, {
          level: 2,
          surface: "hud",
          ref: hD,
          className: "HudFullScreenToolbar",
          style: null === SD ? void 0 : {
            left: SD.left,
            top: SD.top,
            transform: "none"
          },
          children: [(0, GD.jsx)("div", {
            ref: rD,
            className: "HudFullScreenControls",
            children: (0, GD.jsx)(zJ, {
              selected: yD,
              layout: jD.layout.hudLayouts[jD.orientation],
              actionButtons: jD.actionButtons,
              keyNames: jD.keyNames,
              overlaps: nD,
              scaleCaps: ID,
              onScale: JD,
              onHidden: FD,
              onReset: sD,
              locked: UD,
              lockable: dD,
              onLocked: uD,
              joystickFixed: jD.joystickFixed
            })
          }), (0, GD.jsx)(zD.h, {
            className: "HudFullScreenDone",
            onClick: pD,
            padDefaultFocus: !0,
            children: tD("hudLayout:done")
          })]
        })]
      }), document.body)
    }
    var BF = FD(12248);
    const LF = [{
        colour: FD(4206).e,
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
      SF = 250;

    function fF(DD) {
      let {
        colour: JD,
        previewApi: FD
      } = DD;
      const {
        t: UD
      } = (0, xD.I)(), [dD, uD] = (0, kD.useState)(null), pD = (0, kD.useRef)(null), zD = (0, kD.useRef)(), jD = (0, kD.useRef)(!1), tD = (0, kD.useCallback)((() => {
        clearTimeout(zD.current), null !== pD.current && ((0, rD.Q)(pD.current), pD.current = null)
      }), []);
      return (0, kD.useEffect)((() => tD), [tD]), (0, GD.jsx)(BF.d, {
        label: UD("hudLayout:keyColour"),
        value: null !== dD && void 0 !== dD ? dD : JD,
        swatches: LF.map((DD => ({
          colour: DD.colour,
          label: UD(`hudLayout:keyColour_${DD.name}`)
        }))),
        customLabel: UD("hudLayout:keyColourCustom"),
        onChange: DD => {
          var JD;
          pD.current = DD, uD(DD), null === (JD = FD.current) || void 0 === JD || JD.setKeyStyle({
            hudKeyColour: DD
          }), clearTimeout(zD.current), zD.current = setTimeout((() => {
            tD(), uD(null)
          }), SF), jD.current || (jD.current = !0, (0, sD.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: "colour"
          }))
        }
      })
    }
    const nF = FD(1331).b ? ".SettingsMenu" : ".SettingsMenuRight",
      qF = 150,
      IF = 1500;
    const cF = DD => `${Math.round(100*DD)}%`;

    function CF(DD) {
      let {
        info: JD,
        tuple: FD,
        props: kD
      } = DD;
      const {
        t: sD
      } = (0, xD.I)();
      return (0, GD.jsx)(uD.f, {
        name: sD("hudLayout:size"),
        min: rD.i,
        max: rD.h,
        step: uJ,
        initValue: FD[2],
        disabled: kD.locked.has(JD.id),
        selectableMax: kD.scaleCaps[JD.id],
        cappedNote: sD("hudLayout:sizeCapped"),
        format: cF,
        onChange: DD => {
          kD.onScalePreview(JD.id, DD)
        },
        onChangeComplete: DD => {
          kD.onScale(JD.id, DD)
        }
      })
    }

    function ZF(DD) {
      const {
        t: JD
      } = (0, xD.I)(), {
        present: FD,
        elements: sD,
        selected: UD,
        onSelect: dD,
        onHidden: uD,
        onReset: pD,
        note: zD,
        actionButtons: jD,
        keyNames: eD,
        sizeBesidePreview: yD,
        locked: BD,
        lockable: qD,
        onLocked: ID
      } = DD, {
        rowIconsOpen: cD,
        onRowIconsOpen: CD
      } = DD, ZD = (0, kD.useRef)(null), VD = null !== UD && (cD || !(0, rD.H)(UD));
      return (0, kD.useEffect)((() => {
        var DD;
        const JD = UD ? null === (DD = ZD.current) || void 0 === DD ? void 0 : DD.querySelector(`[data-hud-row="${UD}"]`) : null;
        if (!JD) return;
        const FD = JD.closest(nF),
          kD = performance.now();
        let sD = null;
        const xD = () => {
            clearInterval(uD), null === FD || void 0 === FD || FD.removeEventListener("scroll", dD)
          },
          dD = () => {
            oJ() || xD()
          },
          uD = setInterval((() => {
            const DD = performance.now();
            DD - kD > IF ? xD() : oJ() ? sD = null : null === sD ? sD = DD : DD - sD >= qF && (xD(), function(DD) {
              var JD;
              const FD = DD.closest(nF),
                kD = null === (JD = DD.closest(".HudLayoutSettings")) || void 0 === JD ? void 0 : JD.querySelector(".HudLayoutPreviewBox");
              if (!FD || !kD) return;
              const sD = kD.getBoundingClientRect().bottom + 8,
                UD = FD.getBoundingClientRect().bottom - 8,
                xD = DD.getBoundingClientRect();
              xD.top < sD ? FD.scrollBy({
                top: xD.top - sD,
                behavior: "smooth"
              }) : xD.bottom > UD && FD.scrollBy({
                top: Math.min(xD.bottom - UD, xD.top - sD),
                behavior: "smooth"
              })
            }(JD))
          }), 50);
        return null === FD || void 0 === FD || FD.addEventListener("scroll", dD, {
          passive: !0
        }), xD
      }), [UD, VD]), (0, GD.jsx)("div", {
        ref: ZD,
        className: "SettingBoxGroup HudElementList",
        children: hD.l.filter((DD => FD.has(DD.id) && (cD || !(0, rD.H)(DD.id)))).map((FD => {
          const kD = (0, rD.x)(sD, FD.id),
            xD = (0, rD.p)(sD, FD.id),
            ZD = FD.id === UD,
            VD = !yD,
            bD = zD(FD.id, ZD);
          return (0, GD.jsxs)("div", {
            "data-hud-row": FD.id,
            className: tD()("SettingBox HudElementRow", {
              Open: ZD,
              Hidden: xD,
              Child: void 0 !== FD.parent,
              Grandchild: (0, hD.w)(FD.id).length > 1
            }),
            children: [(0, GD.jsxs)("div", {
              className: "HudElementRowHead",
              children: [(0, GD.jsx)("button", {
                type: "button",
                className: "HudElementRowName",
                "aria-expanded": VD ? ZD : void 0,
                onClick: () => {
                  dD(FD.id)
                },
                children: (0, GD.jsxs)("span", {
                  className: "HudElementRowLabel",
                  children: [(0, hD.y)(FD.id, jD, JD, eD), 1 !== kD[2] && !(ZD && VD) && (0, GD.jsxs)(GD.Fragment, {
                    children: [" ", (0, GD.jsx)("span", {
                      className: "HudElementRowSize",
                      children: cF(kD[2])
                    })]
                  }), VD && (0, GD.jsxs)(GD.Fragment, {
                    children: [" ", (0, GD.jsx)("span", {
                      className: "HudElementRowChevron",
                      children: "\u25be"
                    })]
                  })]
                })
              }), (0, GD.jsx)(fD, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: FD.id,
                actionButtons: jD,
                keyNames: eD,
                locked: BD.has(FD.id),
                lockable: qD(FD.id),
                onLocked: ID
              }), "menu" === FD.id && (0, GD.jsx)(nD, {
                className: "HudElementRowIcon",
                open: cD,
                name: (0, hD.y)(FD.id, jD, JD, eD),
                onToggle: CD
              }), "menu" !== FD.id && (0, GD.jsx)(LD, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: FD.id,
                elements: sD,
                actionButtons: jD,
                keyNames: eD,
                onHidden: uD
              }), (0, GD.jsx)(SD, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                onlyWhenMoved: !0,
                locked: BD.has(FD.id),
                id: FD.id,
                elements: sD,
                actionButtons: jD,
                keyNames: eD,
                onReset: pD
              })]
            }), ZD && VD && (0, GD.jsx)(CF, {
              info: FD,
              tuple: kD,
              props: DD
            }), bD && (0, GD.jsx)("div", {
              className: "HudElementNote",
              children: bD
            })]
          }, FD.id)
        }))
      })
    }
    const VF = 130,
      bF = 190,
      TF = 12;

    function iF(DD) {
      let {
        preview: JD,
        quick: FD,
        onFullScreen: sD,
        resting: UD,
        onSidePanel: dD
      } = DD;
      const {
        t: uD
      } = (0, xD.I)(), pD = tF(), jD = (0, kD.useRef)(null), {
        width: tD
      } = (0, KD.e)(jD), eD = Math.floor(pD.width * Math.min(1, JD.maxHeight / pD.height)), hD = tD - eD - TF, rD = hD >= VF, BD = tD > 0;
      (0, kD.useEffect)((() => {
        BD && dD(rD)
      }), [BD, rD, dD]);
      const LD = (0, ED.y)(rD ? eD : tD, pD.width, pD.height, JD.maxHeight),
        SD = UD ? (0, GD.jsx)("div", {
          className: "HudPreviewResting",
          style: {
            height: pD.height * LD
          }
        }) : (0, GD.jsx)(eF, {
          ...JD
        }),
        fD = DD => (0, GD.jsxs)(zD.X, {
          className: "HudLayoutFullScreenButton",
          ariaLabel: uD("hudLayout:fullScreen"),
          analyticsClick: {
            id: "hud_layout.full_screen"
          },
          onClick: sD,
          children: [(0, GD.jsx)(yD.e, {
            name: "expand"
          }), DD && (0, GD.jsx)("span", {
            children: uD("hudLayout:fullScreen")
          })]
        });
      return (0, GD.jsxs)("div", {
        ref: jD,
        className: "SettingBox HudLayoutPreviewBox",
        children: [tD > 0 && rD && (0, GD.jsxs)("div", {
          className: "HudLayoutPreviewRow",
          children: [(0, GD.jsx)("div", {
            style: {
              width: eD
            },
            children: SD
          }), (0, GD.jsx)("div", {
            className: "HudLayoutSidePanel",
            children: (0, GD.jsx)(zJ, {
              selected: JD.selected,
              ...FD,
              joystickFixed: JD.joystickFixed,
              extra: fD(!JD.selected || hD >= bF + 88)
            })
          })]
        }), tD > 0 && !rD && (0, GD.jsxs)(GD.Fragment, {
          children: [SD, (0, GD.jsx)("div", {
            className: "HudLayoutCornerButton",
            children: fD(!1)
          })]
        })]
      })
    }
    var mF = FD(4255),
      KF = FD(6656);
    const EF = 2,
      YF = DD => {
        const JD = ND.s * ("sides" === DD ? window.innerWidth : window.innerHeight);
        return Math.min(64, Math.floor(JD / EF) * EF)
      };

    function MF(DD, JD, FD) {
      const [kD, sD, UD, xD] = DD;
      return "sides" === JD ? [kD, FD, UD, FD] : [FD, sD, FD, xD]
    }
    const NF = [null, null, null, null],
      aF = DD => `${DD}px`;

    function RF(DD) {
      let {
        safe: JD,
        onPreview: FD,
        onCommit: UD
      } = DD;
      const {
        t: dD
      } = (0, xD.I)(), pD = (0, ND.w)(null !== JD && void 0 !== JD ? JD : NF, window.innerWidth, window.innerHeight, CJ(document).map(Math.round)), jD = (0, kD.useRef)(null !== JD && void 0 !== JD ? JD : NF);
      jD.current = null !== JD && void 0 !== JD ? JD : NF;
      const tD = DD => {
        const JD = Math.min(YF(DD), "sides" === DD ? Math.max(pD[1], pD[3]) : Math.max(pD[0], pD[2]));
        return (0, GD.jsx)(uD.f, {
          name: dD("sides" === DD ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
          min: 0,
          max: YF(DD),
          step: EF,
          initValue: JD,
          format: aF,
          onChange: JD => {
            FD(MF(jD.current, DD, JD))
          },
          onChangeComplete: kD => {
            if (kD === JD) return void FD(jD.current);
            const xD = MF(jD.current, DD, kD);
            jD.current = xD, UD(xD), (0, sD.reportAnalyticsClick)({
              id: "hud_layout.safe_zone",
              value: DD
            })
          }
        })
      };
      return (0, GD.jsxs)("div", {
        className: "SettingBoxGroup HudSafeZone",
        children: [(0, GD.jsxs)("div", {
          className: "SettingBox HudSafeZoneHeader",
          children: [(0, GD.jsx)("div", {
            children: dD("hudLayout:safeZone")
          }), (0, GD.jsx)(zD.X, {
            active: null === JD,
            pressed: null === JD,
            onClick: () => {
              UD(null)
            },
            children: dD("hudLayout:safeZoneAuto")
          })]
        }), tD("sides"), tD("ends")]
      })
    }
    const HF = {
      cluster: "hudLayout:clusterNote",
      inventory: "hudLayout:inventoryNote",
      menu: "hudLayout:menuNote",
      sprint: "hudLayout:sprintNote",
      effects: "hudLayout:effectsNote",
      zoom: "hudLayout:zoomNote",
      drop: "hudLayout:dropNote"
    };

    function oF() {
      let {
        legacyRow: DD = null
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        t: JD
      } = (0, xD.I)(), FD = (0, rD.fb)(), {
        clientEscMenuOptions: pD
      } = (0, UD.p)(["clientEscMenuOptions"]), jD = (0, mF.h)(), tD = FD.hudLayouts[jD], [eD, yD] = (0, kD.useState)(null), {
        rowIconsOpen: BD,
        onRowIconsOpen: LD,
        select: SD
      } = function(DD, JD) {
        const [FD, sD] = (0, kD.useState)((() => rD.A.some((JD => void 0 !== DD.hudElements[JD] || DD.hudLocked.includes(JD))))), UD = (0, kD.useCallback)((DD => {
          JD(DD), (0, rD.H)(DD) && sD(!0)
        }), [JD]);
        return {
          rowIconsOpen: FD,
          onRowIconsOpen: sD,
          select: UD
        }
      }(tD, yD), [fD, nD] = (0, kD.useState)([]), [qD, ID] = (0, kD.useState)(null), [cD, VD] = dJ(), bD = (0, kD.useCallback)(((DD, JD, FD) => {
        nD(JD), VD(FD);
        const kD = Object.keys(DD);
        ID((DD => (null === DD || void 0 === DD ? void 0 : DD.size) === kD.length && kD.every((JD => DD.has(JD))) ? DD : new Set(kD)))
      }), [VD]), {
        gameState: TD
      } = (0, UD.p)(["gameState"]), [iD] = (0, kD.useState)((() => "inGame" === TD ? (0, oD.u)(document, DD) : oD.b)), mD = (0, kD.useRef)(null), KD = (0, kD.useRef)(null), ED = function(DD) {
        const [JD, FD] = (0, kD.useState)((() => .4 * window.innerHeight));
        return (0, kD.useLayoutEffect)((() => {
          var JD;
          const kD = null === (JD = DD.current) || void 0 === JD ? void 0 : JD.closest(nF);
          if (!kD) return;
          const sD = () => {
            const DD = kD.clientHeight < gF ? .4 : .5;
            FD(Math.max(80, kD.clientHeight * DD - 24))
          };
          sD();
          const UD = new ResizeObserver(sD);
          return UD.observe(kD), () => {
            UD.disconnect()
          }
        }), [DD]), JD
      }(KD), YD = (0, KF.q)(pD.joystickMode), ND = pD.touchActionButtons, aD = (0, kD.useMemo)((() => (0, oD.s)(iD, ND)), [iD, ND]), RD = (0, kD.useMemo)((() => new Set((0, oD.p)(iD, ND).map((DD => oD.e[DD])))), [iD, ND]);
      (0, kD.useEffect)((() => {
        (0, sD.reportAnalyticsClick)({
          id: "hud_layout.open"
        })
      }), []);
      const [HD, gD] = (0, kD.useState)(!1), [vD, PD] = (0, kD.useState)(!1), lD = (0, kD.useRef)(null);
      (0, yF.c)(lD, !vD);
      const [OD, QD] = (0, kD.useState)(!1), XD = (0, kD.useCallback)((() => {
        QD(!1)
      }), []), wD = (0, kD.useMemo)((() => new Set(tD.hudLocked)), [tD.hudLocked]), WD = DD => {
        var JD, FD;
        const kD = (0, rD.m)(),
          sD = DD(kD);
        (0, rD.$)(null !== (JD = null === (FD = mD.current) || void 0 === FD ? void 0 : FD.keepLocks(kD, sD)) && void 0 !== JD ? JD : sD)
      }, AD = (DD, JD) => {
        WD((FD => (0, rD.hb)(FD, jD, DD, JD)))
      }, DJ = (DD, JD, FD) => {
        AD(DD, {
          dx: JD,
          dy: FD
        }), (0, sD.reportAnalyticsClick)({
          id: "hud_layout.edit",
          value: `move:${DD}`
        })
      }, JJ = (DD, JD) => {
        WD((FD => (0, rD.lb)(FD, jD, DD, JD)))
      }, FJ = DD => ("joystick" !== DD || YD) && !(0, MD.D)(DD, tD.hudElements[DD]), kJ = DD => ("joystick" !== DD || YD) && !wD.has(DD), sJ = new Set(hD.l.map((DD => DD.id)).filter((DD => {
        const JD = null !== iD.legacyRow && (0, rD.H)(DD) && !iD.legacyRow.rowIcons.includes(DD) || rD.r[DD].hiddenByDefault && !(0, oD.n)(iD, DD);
        return null === qD || qD.has(DD) || (0, rD.p)(tD.hudElements, DD) && !JD
      }))), UJ = {
        present: sJ,
        actionButtons: ND,
        keyNames: aD,
        scaleCaps: cD,
        sizeBesidePreview: HD,
        elements: tD.hudElements,
        selected: eD,
        onSelect: SD,
        rowIconsOpen: BD,
        onRowIconsOpen: LD,
        onScalePreview: (DD, JD) => {
          var FD;
          null === (FD = mD.current) || void 0 === FD || FD.setScale(DD, JD)
        },
        onScale: (DD, JD) => {
          AD(DD, {
            scale: JD
          }), (0, sD.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `size:${DD}`
          })
        },
        onHidden: (DD, JD) => {
          AD(DD, {
            hidden: JD
          }), (0, sD.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `${JD?"hide":"show"}:${DD}`
          })
        },
        onReset: DD => {
          AD(DD, rD.d)
        },
        locked: wD,
        lockable: FJ,
        onLocked: JJ,
        note: (DD, FD) => {
          const kD = FD && fD.length > 0 ? JD("hudLayout:overlapsNote", {
            names: (0, hD.x)(fD, ND, JD, aD)
          }) : null;
          if (FD && CD(DD, YD)) return (0, GD.jsxs)(GD.Fragment, {
            children: [kD && (0, GD.jsx)("span", {
              children: kD
            }), (0, GD.jsx)("span", {
              children: JD("hudLayout:floatingJoystickNote")
            }), !HD && (0, GD.jsx)(ZD, {})]
          });
          if (kD) return kD;
          const sD = FD && wD.has(DD) ? JD("hudLayout:lockedNote") : null,
            UD = FD && RD.has(DD) ? JD("hudLayout:contextSlotNote") : null;
          if (sD || UD) return (0, GD.jsxs)(GD.Fragment, {
            children: [sD && (0, GD.jsx)("span", {
              children: sD
            }), UD && (0, GD.jsx)("span", {
              children: UD
            })]
          });
          if (FD && (0, MD.D)(DD, tD.hudElements[DD]) && kJ(DD)) return JD("hudLayout:rowIconNote");
          const xD = HF[DD];
          return FD && xD ? JD(xD) : (0, hD.C)(DD) && (0, rD.p)(tD.hudElements, DD) ? JD("hudLayout:inventoryHiddenNote", {
            name: (0, hD.y)(DD, ND, JD, aD)
          }) : null
        }
      };
      return (0, GD.jsxs)("div", {
        ref: KD,
        className: "HudLayoutSettings",
        children: [(0, GD.jsxs)("div", {
          ref: lD,
          className: "HudLayoutBody",
          children: [(0, GD.jsx)("div", {
            className: "HudLayoutOrientation",
            children: JD("landscape" === jD ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
          }), (0, GD.jsx)(iF, {
            preview: {
              layout: FD,
              orientation: jD,
              selected: eD,
              onSelect: SD,
              onMove: DJ,
              canMove: kJ,
              actionButtons: ND,
              joystickFixed: YD,
              presence: iD,
              keyNames: aD,
              maxHeight: ED,
              apiRef: mD,
              onMeasured: bD,
              onReady: PD,
              lockable: FJ
            },
            quick: {
              layout: tD,
              actionButtons: ND,
              keyNames: aD,
              scaleCaps: cD,
              overlaps: fD,
              onScale: UJ.onScale,
              onHidden: UJ.onHidden,
              onReset: UJ.onReset,
              locked: wD,
              lockable: FJ,
              onLocked: JJ
            },
            onFullScreen: () => {
              QD(!0)
            },
            resting: OD,
            onSidePanel: gD
          }), OD && (0, GD.jsx)(GF, {
            layout: FD,
            orientation: jD,
            selected: eD,
            onSelect: SD,
            onMove: DJ,
            canMove: kJ,
            actionButtons: ND,
            joystickFixed: YD,
            presence: iD,
            keyNames: aD,
            onScale: UJ.onScale,
            onHidden: UJ.onHidden,
            onReset: UJ.onReset,
            locked: wD,
            lockable: FJ,
            onLocked: JJ,
            apiRef: mD,
            onClose: XD
          }), (0, GD.jsx)(RF, {
            safe: tD.hudSafe,
            onCommit: DD => {
              WD((JD => (0, rD.mb)(JD, jD, DD)))
            },
            onPreview: DD => {
              var JD;
              null === (JD = mD.current) || void 0 === JD || JD.setSafe(DD)
            }
          }), (0, GD.jsx)(uD.d, {
            label: JD("hudLayout:snapCentre"),
            checked: FD.hudSnapCentre,
            onClick: DD => {
              (0, rD.X)(DD)
            },
            circleInfoText: JD("hudLayout:snapCentreInfo")
          }), (0, GD.jsx)(ZF, {
            ...UJ
          }), (0, GD.jsx)(uD.e, {
            label: JD("hudLayout:shape"),
            options: rD.C.map((DD => ({
              value: DD,
              label: JD(`hudLayout:shape_${DD}`)
            }))),
            value: FD.hudShape,
            onChange: DD => {
              WD((JD => ({
                ...JD,
                hudShape: DD
              }))), (0, sD.reportAnalyticsClick)({
                id: "hud_layout.shape",
                value: DD
              })
            }
          }), (0, GD.jsx)(uD.f, {
            name: JD("hudLayout:opacity"),
            min: rD.g,
            max: 1,
            step: .05,
            initValue: FD.hudKeyOpacity,
            format: DD => `${Math.round(100*DD)}%`,
            circleInfoText: JD("hudLayout:opacityInfo"),
            onChange: DD => {
              var JD;
              null === (JD = mD.current) || void 0 === JD || JD.setKeyStyle({
                hudKeyOpacity: DD
              })
            },
            onChangeComplete: DD => {
              (0, rD.U)(DD), (0, sD.reportAnalyticsClick)({
                id: "hud_layout.edit",
                value: "opacity"
              })
            }
          }), (0, GD.jsx)(fF, {
            colour: FD.hudKeyColour,
            previewApi: mD
          })]
        }), (0, GD.jsx)(zD.S, {
          className: "HudLayoutResetAll",
          analyticsClick: {
            id: "hud_layout.reset_all"
          },
          onClick: () => {
            !async function() {
              const DD = dD.NotificationProvider.showPromptPopup({
                title: "hudLayout:resetAllTitle",
                subtitle: "hudLayout:resetAllSubtitle",
                confirmText: "hudLayout:resetAllConfirm",
                cancelText: "general:cancel",
                destructive: !0
              });
              !0 === await DD.getResult() && (0, rD.K)()
            }()
          },
          children: JD("hudLayout:resetAll")
        })]
      })
    }
    const gF = 350;

    function vF(DD) {
      let {
        Editor: JD = oF
      } = DD;
      const {
        t: FD
      } = (0, xD.I)(), [sD, UD] = (0, kD.useState)(!1), dD = (0, kD.useRef)(null);
      return (0, kD.useEffect)((() => {
        var DD;
        sD && (null === (DD = dD.current) || void 0 === DD || DD.scrollIntoView({
          block: "start",
          behavior: "smooth"
        }))
      }), [sD]), (0, GD.jsxs)("div", {
        className: "HudLayoutSection",
        children: [(0, GD.jsx)(pD.b, {
          ref: dD,
          icon: "arrows-up-down-left-right",
          title: FD("hudLayout:title"),
          sub: FD("hudLayout:entrySub"),
          expanded: sD,
          onClick: () => {
            UD(!sD)
          }
        }), sD && (0, GD.jsx)(JD, {})]
      })
    }
  },
  11863: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => GD,
      f: () => rD,
      h: () => zD,
      j: () => BD,
      m: () => LD,
      n: () => tD
    });
    var kD = FD(2192),
      sD = FD(2484);
    const UD = DD => DD >= 56320 && DD <= 57343,
      xD = DD => DD >= 55296 && DD <= 56319,
      dD = (DD, JD) => JD >= 2 && UD(DD.charCodeAt(JD - 1)) && xD(DD.charCodeAt(JD - 2)) ? JD - 2 : Math.max(0, JD - 1),
      uD = (DD, JD) => {
        let FD;
        var kD, sD;
        return FD = DD.start !== DD.end ? JD < 0 ? DD.start : DD.end : JD < 0 ? dD(DD.value, DD.start) : (kD = DD.value, (sD = DD.start) + 1 < kD.length && xD(kD.charCodeAt(sD)) && UD(kD.charCodeAt(sD + 1)) ? sD + 2 : Math.min(kD.length, sD + 1)), {
          value: DD.value,
          start: FD,
          end: FD
        }
      },
      pD = ["text", "search", "url", "email", "tel", "password", "number"],
      zD = DD => !(!(0, sD.g)(DD) || DD.isContentEditable || DD.hasAttribute("data-pad-no-osk")) && (DD instanceof HTMLTextAreaElement || DD instanceof HTMLInputElement && pD.includes(DD.type)),
      jD = DD => null !== DD.selectionStart,
      tD = DD => {
        var JD, FD;
        const {
          value: kD
        } = DD;
        return {
          value: kD,
          start: null !== (JD = DD.selectionStart) && void 0 !== JD ? JD : kD.length,
          end: null !== (FD = DD.selectionEnd) && void 0 !== FD ? FD : kD.length
        }
      },
      eD = (DD, JD, FD) => {
        if (DD.readOnly) return;
        const sD = DD instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(sD, "value").set.call(DD, JD.value), jD(DD) && DD.setSelectionRange(JD.start, JD.end), (0, kD.g)(DD, new InputEvent("input", {
          bubbles: !0,
          inputType: FD
        }))
      };
    let yD = !1;
    const hD = (DD, JD) => !!document.execCommand(DD, !1, JD) || (yD || (yD = !0, console.warn(`execCommand("${DD}") failed; the on-screen keyboard is setting the value directly`)), !1),
      rD = (DD, JD) => {
        hD("insertText", JD) || eD(DD, function(DD, JD) {
          let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
          const kD = DD.value.slice(0, DD.start),
            sD = DD.value.slice(DD.end);
          let UD = FD < 0 ? JD.length : Math.max(0, FD - kD.length - sD.length);
          UD > 0 && UD < JD.length && xD(JD.charCodeAt(UD - 1)) && UD--;
          const dD = JD.slice(0, UD),
            uD = kD.length + dD.length;
          return {
            value: kD + dD + sD,
            start: uD,
            end: uD
          }
        }(tD(DD), JD, DD.maxLength), "insertText")
      },
      GD = DD => {
        hD("delete") || eD(DD, (DD => {
          const JD = DD.start === DD.end ? dD(DD.value, DD.start) : DD.start;
          return {
            value: DD.value.slice(0, JD) + DD.value.slice(DD.end),
            start: JD,
            end: JD
          }
        })(tD(DD)), "deleteContentBackward")
      },
      BD = (DD, JD) => {
        if (!jD(DD)) return;
        const FD = uD(tD(DD), JD);
        DD.setSelectionRange(FD.start, FD.end)
      },
      LD = DD => {
        jD(DD) && 0 === DD.selectionStart && 0 === DD.selectionEnd && DD.setSelectionRange(DD.value.length, DD.value.length)
      }
  },
  12101: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => uD,
      e: () => UD,
      i: () => xD,
      k: () => sD,
      n: () => dD
    });
    var kD = FD(2751);
    const sD = "controllerPadShopOpen",
      UD = DD => kD.r.includes(DD),
      xD = DD => Object.values(DD).some((DD => !1 !== DD.canBuy && !DD.isRewardedAd)),
      dD = (DD, JD, FD) => {
        var kD, sD, xD, dD;
        const uD = DD.filter((DD => !UD(DD))),
          pD = null !== JD && DD.includes(JD) ? JD : null;
        return null !== pD && !UD(pD) && FD(pD) ? pD : null !== (kD = null !== (sD = null !== (xD = null !== (dD = uD.find(FD)) && void 0 !== dD ? dD : uD[0]) && void 0 !== xD ? xD : pD) && void 0 !== sD ? sD : DD[0]) && void 0 !== kD ? kD : null
      },
      uD = DD => DD.userInput || DD.isRewardedAd || "boolean" === typeof DD.isSelected ? null : JSON.stringify([DD.image, DD.cost, DD.currency, DD.amount, DD.customTitle, DD.buyButtonText, DD.description, DD.canBuy])
  },
  12124: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => pD,
      e: () => zD
    });
    var kD = FD(66),
      sD = FD(1855),
      UD = FD(2705),
      xD = FD(1825),
      dD = FD(1845),
      uD = FD(1349);
    const pD = () => {
        const DD = (0, xD.w)();
        if ((0, kD.useEffect)((() => {
            (0, xD.m)()
          }), []), !DD) return null;
        const {
          ControllerCategory: JD
        } = DD;
        return (0, uD.jsx)(dD.e, {
          children: (0, uD.jsx)(JD, {})
        })
      },
      zD = () => {
        var DD;
        const JD = (0, xD.w)(),
          [, FD] = (0, kD.useReducer)((DD => DD + 1), 0);
        return (0, sD.f)(UD.d, FD), null !== (DD = null === JD || void 0 === JD ? void 0 : JD.hasActivePad()) && void 0 !== DD && DD
      }
  },
  11850: (DD, JD, FD) => {
    FD.d(JD, {
      B: () => pD,
      E: () => CD,
      I: () => nD,
      J: () => qD,
      M: () => rD,
      P: () => uD,
      T: () => zD,
      c: () => GD,
      e: () => cD,
      h: () => fD,
      l: () => SD,
      p: () => yD,
      q: () => hD,
      r: () => tD,
      t: () => eD,
      x: () => ID
    });
    var kD = FD(22),
      sD = FD(2192),
      UD = FD(11854),
      xD = FD(11863),
      dD = FD(3185);
    const uD = DD => (0, xD.h)(DD),
      pD = DD => {
        const JD = DD.getBoundingClientRect();
        return {
          x: JD.left + JD.width / 2,
          y: JD.top + JD.height / 2
        }
      },
      zD = (DD, JD, FD) => ({
        bubbles: !0,
        cancelable: !0,
        composed: !0,
        view: window,
        clientX: DD.x,
        clientY: DD.y,
        screenX: DD.x,
        screenY: DD.y,
        button: JD,
        buttons: FD,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: !0
      }),
      jD = (DD, JD) => {
        (0, sD.g)(DD, JD)
      },
      tD = function(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const kD = 0 === FD ? 1 : 2;
        jD(DD, new PointerEvent("pointerdown", zD(JD, FD, kD))), jD(DD, new MouseEvent("mousedown", zD(JD, FD, kD)))
      },
      eD = function(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        jD(DD, new PointerEvent("pointerup", zD(JD, FD, 0))), jD(DD, new MouseEvent("mouseup", zD(JD, FD, 0)))
      },
      yD = function(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        tD(DD, JD, FD), eD(DD, JD, FD), jD(DD, 0 === FD ? new MouseEvent("click", zD(JD, 0, 0)) : new MouseEvent("contextmenu", zD(JD, 2, 0)))
      },
      hD = function(DD, JD, FD) {
        let {
          leaveBelow: kD = null,
          enterBelow: sD = null
        } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        if (DD !== JD) {
          if (null !== DD && void 0 !== DD && DD.isConnected) {
            const sD = {
              ...zD(FD, 0, 0),
              relatedTarget: JD
            };
            jD(DD, new PointerEvent("pointerout", sD)), jD(DD, new MouseEvent("mouseout", sD));
            const UD = DD => !!JD && DD.contains(JD) || !!kD && DD.contains(kD);
            for (let JD = DD; JD && !UD(JD); JD = JD.parentElement) jD(JD, new PointerEvent("pointerleave", {
              ...sD,
              bubbles: !1
            })), jD(JD, new MouseEvent("mouseleave", {
              ...sD,
              bubbles: !1
            }))
          }
          if (JD) {
            const kD = {
              ...zD(FD, 0, 0),
              relatedTarget: DD
            };
            jD(JD, new PointerEvent("pointerover", kD)), jD(JD, new MouseEvent("mouseover", kD));
            const UD = [],
              xD = JD => !(null === DD || void 0 === DD || !DD.isConnected) && JD.contains(DD) || !!sD && JD.contains(sD);
            for (let DD = JD; DD && !xD(DD); DD = DD.parentElement) UD.push(DD);
            for (const DD of UD.reverse()) jD(DD, new PointerEvent("pointerenter", {
              ...kD,
              bubbles: !1
            })), jD(DD, new MouseEvent("mouseenter", {
              ...kD,
              bubbles: !1
            }));
            jD(JD, new PointerEvent("pointermove", zD(FD, 0, 0))), jD(JD, new MouseEvent("mousemove", zD(FD, 0, 0)))
          }
        } else JD && (jD(JD, new PointerEvent("pointermove", zD(FD, 0, 0))), jD(JD, new MouseEvent("mousemove", zD(FD, 0, 0))))
      },
      rD = DD => {
        kD.h.zj(UD.g, DD)
      },
      GD = DD => {
        if (uD(DD)) return void rD(DD);
        const JD = DD.hasAttribute("data-pad-focusable") ? DD.querySelector("a[href]") : null,
          FD = null !== JD && void 0 !== JD ? JD : DD;
        yD(FD, pD(FD))
      },
      BD = ".Dropdown-root.is-open",
      LD = DD => {
        const JD = DD.querySelector(".Dropdown-control");
        return GD(JD), JD
      },
      SD = DD => {
        var JD;
        const FD = null !== (JD = DD.closest(BD)) && void 0 !== JD ? JD : DD.querySelector(BD);
        return FD ? LD(FD) : null
      },
      fD = DD => {
        for (const JD of document.querySelectorAll(BD)) JD.contains(DD) || LD(JD)
      },
      nD = DD => null !== DD.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
      qD = DD => {
        const JD = DD ? document.elementFromPoint(DD.x, DD.y) : null;
        return !(null === JD || void 0 === JD || !JD.closest("[data-pad-repeat]"))
      },
      ID = DD => {
        var JD;
        return null !== (JD = [...DD.querySelectorAll("[data-pad-back]")].find(dD.q)) && void 0 !== JD ? JD : null
      },
      cD = DD => {
        const JD = ID(DD);
        return !!JD && (GD(JD), !0)
      },
      CD = DD => {
        var JD, FD, kD, sD;
        return null !== (JD = null !== (FD = null !== (kD = DD.getAttribute("data-pad-key")) && void 0 !== kD ? kD : DD.getAttribute("href")) && void 0 !== FD ? FD : null === (sD = DD.querySelector("a[href]")) || void 0 === sD ? void 0 : sD.getAttribute("href")) && void 0 !== JD ? JD : null
      }
  },
  9542: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => UD,
      h: () => xD
    });
    var kD = FD(66);
    const sD = new WeakMap,
      UD = DD => {
        var JD;
        const FD = DD.closest("[data-pad-slider]");
        return FD && null !== (JD = sD.get(FD)) && void 0 !== JD ? JD : null
      },
      xD = (DD, JD) => {
        const FD = (0, kD.useRef)(JD);
        FD.current = JD, (0, kD.useEffect)((() => {
          if (DD.current) return ((DD, JD) => (sD.set(DD, JD), () => {
            sD.get(DD) === JD && sD.delete(DD)
          }))(DD.current, {
            adjust: DD => {
              FD.current.adjust(DD)
            },
            setFraction: DD => {
              FD.current.setFraction(DD)
            },
            endDrag: () => {
              FD.current.endDrag()
            }
          })
        }), [DD])
      }
  },
  12116: () => {}
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);