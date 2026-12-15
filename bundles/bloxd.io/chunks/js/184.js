export const id = 184;
export const ids = [184];
export const modules = {
  11792: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => dO
    });
    var kO = EO(21),
      LO = EO(1358),
      zO = EO(9224),
      nO = EO(1265);

    function dO(OO) {
      let {
        note: yO
      } = OO;
      const {
        t: EO
      } = (0, LO.B)(), {
        clientEscMenuOptions: dO
      } = (0, kO.r)(["clientEscMenuOptions"]);
      return (0, nO.jsx)(zO.d, {
        label: EO("touchSettings:actionButtons"),
        checked: dO.touchActionButtons,
        onClick: OO => {
          kO.e.setClientEscMenuOptions({
            touchActionButtons: OO
          })
        },
        circleInfoText: EO("touchSettings:actionButtonsInfo"),
        note: yO
      })
    }
  },
  11775: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => jO,
      f: () => mO
    });
    EO(11779);
    var kO = EO(1358),
      LO = EO(58),
      zO = EO(2407),
      nO = EO(2411),
      dO = EO(1230),
      BO = EO.n(dO),
      HO = EO(1431),
      QO = EO(1768),
      hO = EO(21),
      VO = EO(92),
      tO = EO(718),
      gO = EO(9224),
      wO = EO(4082),
      bO = EO(860),
      DO = EO(2417),
      UO = EO(2423),
      RO = EO(11784),
      KO = EO(11792),
      cO = EO(11797),
      FO = EO(11804),
      fO = EO(11818),
      GO = EO(11833),
      ZO = EO(1265);

    function vO() {
      return (0, ZO.jsxs)(ZO.Fragment, {
        children: [(0, ZO.jsx)(GO.d, {}), (0, ZO.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, ZO.jsx)(FO.c, {}), (0, ZO.jsx)(cO.c, {}), (0, ZO.jsx)(KO.c, {}), (0, ZO.jsx)(fO.c, {})]
        })]
      })
    }
    var JO = EO(11898),
      pO = EO(6311);

    function mO() {
      const {
        t: OO
      } = (0, kO.B)(), {
        isTouchScreen: yO,
        clientEscMenuOptions: EO,
        gameState: nO
      } = (0, hO.r)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), dO = (0, wO.k)("ezBridging"), BO = (0, wO.k)("ezTowering"), HO = "inGame" !== nO || !0 === dO, DO = (0, bO.g)(), UO = null !== DO && ("inGame" !== nO || !0 === BO), [, KO] = (0, LO.useReducer)((OO => OO + 1), 0), cO = (0, RO.c)(), [FO, fO] = (0, LO.useState)(pO.d);
      return (0, ZO.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [cO && (0, ZO.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, ZO.jsx)("div", {
            children: OO("controller:settingsControlsNote")
          }), (0, ZO.jsx)(QO.X, {
            onClick: () => {
              hO.e.set({
                openSettingsCategory: "controller"
              })
            },
            children: OO("controller:settingsOpenController")
          })]
        }), (0, VO.isTouchscreen)() && !(0, VO.isMobile)() && (0, ZO.jsx)(gO.d, {
          label: OO("settingsMenu:useTouchControls"),
          checked: FO,
          onClick: OO => {
            (0, pO.b)(OO), fO(OO)
          }
        }), yO && (0, ZO.jsx)(vO, {}), "mouseOnly" !== (0, tO.d)() && (0, ZO.jsx)(gO.i, {
          name: OO("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: EO.touchscreenSensitivity,
          onChange: OO => {
            hO.e.setClientEscMenuOptions({
              touchscreenSensitivity: OO
            })
          }
        }), !(0, VO.isMobile)() && (0, ZO.jsx)(gO.i, {
          name: OO("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: EO.mouseSensitivity,
          onChange: OO => {
            hO.e.setClientEscMenuOptions({
              mouseSensitivity: OO
            })
          }
        }), (0, ZO.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [HO && (0, ZO.jsx)(gO.d, {
            label: OO("settingsMenu:ezBridging"),
            checked: EO.ezBridging,
            onClick: OO => {
              hO.e.setClientEscMenuOptions({
                ezBridging: OO
              })
            },
            circleInfoText: OO("settingsMenu:ezBridgingInfo")
          }), UO && (0, ZO.jsx)(gO.d, {
            label: OO("settingsMenu:ezTowering"),
            checked: EO.ezTowering,
            onClick: OO => {
              hO.e.setClientEscMenuOptions({
                ezTowering: OO
              })
            },
            circleInfoText: OO("jump" === DO ? "ezTowering:jumpInfo" : "settingsMenu:ezToweringInfo")
          }), (0, ZO.jsx)(gO.d, {
            label: OO("settingsMenu:disableBunnyHopping"),
            checked: EO.disableBunnyHopping,
            onClick: OO => {
              hO.e.setClientEscMenuOptions({
                disableBunnyHopping: OO
              })
            }
          }), (0, ZO.jsx)(gO.d, {
            label: OO("settingsMenu:crouchToggle"),
            checked: EO.crouchIsToggle,
            onClick: OO => {
              hO.e.setClientEscMenuOptions({
                crouchIsToggle: OO
              })
            },
            circleInfoText: OO("settingsMenu:crouchToggleInfo")
          }), (0, ZO.jsx)(gO.d, {
            label: OO("settingsMenu:hideUiToggle"),
            checked: EO.hideUiIsToggle,
            onClick: OO => {
              hO.e.setClientEscMenuOptions({
                hideUiIsToggle: OO
              })
            },
            circleInfoText: OO("settingsMenu:hideUiToggleInfo")
          })]
        }), (yO || cO) && (0, ZO.jsx)(JO.e, {}), !(0, VO.isMobile)() && (0, ZO.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, ZO.jsx)("div", {
            className: "SliderText",
            children: OO("settingsMenu:keyBindings")
          }), zO.f.map((yO => (0, ZO.jsx)(jO, {
            title: OO(yO.name.translationKey, yO.name.params),
            defaultOpen: zO.h.has(yO.id),
            children: yO.actions.map((OO => (0, ZO.jsx)(sO, {
              noaAction: OO,
              forceUpdate: KO,
              clashesWith: yO.clashesWith,
              showPadGlyph: cO
            }, OO)))
          }, yO.name.translationKey))), (0, ZO.jsx)(QO.N, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, zO.F)(), KO()
            },
            children: OO("controls:resetBindings")
          })]
        })]
      })
    }

    function jO(OO) {
      let {
        title: yO,
        defaultOpen: EO,
        children: kO
      } = OO;
      const [zO, nO] = (0, LO.useState)(EO);
      return (0, ZO.jsxs)("div", {
        className: BO()("ControlsSection", {
          Collapsed: !zO
        }),
        children: [(0, ZO.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            nO(!zO)
          },
          children: [(0, ZO.jsx)("div", {
            className: "ControlsSectionTitle",
            children: yO
          }), (0, ZO.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), zO && (0, ZO.jsx)("div", {
          className: "ControlsSectionRows",
          children: kO
        })]
      })
    }

    function sO(OO) {
      let {
        noaAction: yO,
        forceUpdate: EO,
        clashesWith: dO,
        showPadGlyph: hO
      } = OO;
      const {
        t: VO
      } = (0, kO.B)(), tO = (0, UO.e)(yO), [gO, wO] = (0, LO.useState)(!1), [bO, RO] = (0, LO.useState)("controls:clickToEnterNewBinding"), [KO, cO] = (0, LO.useState)(null), [FO, fO] = (0, LO.useState)(null), GO = (0, LO.useRef)(null);
      (0, LO.useEffect)((() => {
        gO && GO.current && GO.current.focus()
      }), [gO]);
      const vO = zO.w[yO].filter((OO => nO.i[OO]));
      let JO = null;
      const pO = [],
        mO = dO.flatMap((OO => {
          var yO, EO;
          return null !== (yO = null === (EO = zO.f.find((yO => yO.id === OO))) || void 0 === EO ? void 0 : EO.actions) && void 0 !== yO ? yO : []
        }));
      for (const kO of mO) {
        if (kO === yO) continue;
        const OO = zO.w[kO];
        for (const yO of OO) vO.includes(yO) && pO.push(VO(zO.x[kO].translationKey, zO.x[kO].params))
      }
      pO.length > 0 && (JO = VO("controls:sharedBindingsWarning") + " ", JO += pO.join(", "));
      const jO = () => {
          wO(!1), cO(null), RO("controls:clickToEnterNewBinding"), fO(null)
        },
        sO = () => "BindingInput_" + yO;
      return (0, ZO.jsxs)(HO.b, {
        level: 3,
        surface: "panel",
        className: BO()("ControlRow", {
          WarningBorder: null !== JO
        }),
        children: [(0, ZO.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, ZO.jsxs)("div", {
            className: "ControlName",
            children: [VO(zO.x[yO].translationKey, zO.x[yO].params), hO && tO && (0, ZO.jsx)(DO.b, {
              glyph: tO,
              className: "ControlPadGlyph"
            })]
          }), (0, ZO.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, ZO.jsxs)("div", {
              className: "ControlBindingsList",
              children: [vO.map((OO => (0, ZO.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, ZO.jsx)("div", {
                  children: (0, zO.n)(OO)
                }), (0, ZO.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const kO = (0, zO.B)(yO, OO);
                    kO.isError() ? fO(kO.asError().message) : fO(null), EO()
                  },
                  children: "\xd7"
                })]
              }, OO))), !gO && (0, ZO.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                onClick: () => {
                  wO(!0), fO(null)
                },
                children: (0, ZO.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), gO && (0, ZO.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, ZO.jsxs)("div", {
                className: "InputContainer",
                children: [(0, ZO.jsx)("div", {
                  className: "InputOverlay",
                  children: KO ? (0, zO.n)(KO) : (0, ZO.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: VO(bO)
                  })
                }), (0, ZO.jsx)("input", {
                  ref: GO,
                  id: sO(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: OO => {
                    if ("Escape" === OO.code) return jO(), OO.preventDefault(), void OO.stopPropagation();
                    const yO = OO.code;
                    nO.d.includes(yO) ? (fO(null), cO(yO)) : (fO("controls:keyIsReserved"), cO(null)), OO.preventDefault(), OO.stopPropagation()
                  },
                  onMouseDown: OO => {
                    const yO = "Mouse" + (OO.button + 1);
                    document.activeElement && document.activeElement.id === sO() ? nO.d.includes(yO) ? (fO(null), cO(yO)) : (fO("controls:keyIsReserved"), cO(null)) : RO("controls:enterNewBinding"), OO.stopPropagation()
                  },
                  onBlur: () => {
                    RO("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, ZO.jsx)(QO.d, {
                onPointerDown: OO => {
                  OO.preventDefault()
                },
                onClick: () => {
                  (0, zO.e)(yO, KO), EO(), jO()
                },
                className: "ControlBindingAddButton",
                disabled: null === KO,
                children: VO("general:add")
              }), (0, ZO.jsx)("div", {
                className: "ControlBindingAddCancel",
                onClick: () => {
                  jO()
                },
                children: "\xd7"
              })]
            }), FO && (0, ZO.jsx)("div", {
              className: "ControlBindingError",
              children: VO(FO)
            })]
          })]
        }), JO && (0, ZO.jsx)("div", {
          className: "ControlRowWarning",
          children: JO
        })]
      })
    }
  },
  11841: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => nO
    });
    var kO = EO(58),
      LO = EO(1674),
      zO = EO(1265);
    const nO = (0, kO.forwardRef)((function(OO, yO) {
      let {
        icon: EO,
        title: kO,
        sub: nO,
        expanded: dO,
        onClick: BO
      } = OO;
      return (0, zO.jsxs)("button", {
        ref: yO,
        type: "button",
        className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
        "aria-expanded": dO,
        onClick: BO,
        children: [(0, zO.jsx)(LO.c, {
          name: EO,
          className: "FeaturedSettingsEntryIcon"
        }), (0, zO.jsxs)("span", {
          className: "FeaturedSettingsEntryText",
          children: [(0, zO.jsx)("span", {
            className: "FeaturedSettingsEntryTitle",
            children: kO
          }), (0, zO.jsx)("span", {
            className: "FeaturedSettingsEntrySub",
            children: nO
          })]
        }), (0, zO.jsx)("span", {
          className: "FeaturedSettingsEntryChevron",
          children: "\u25be"
        })]
      })
    }))
  },
  11797: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => HO
    });
    var kO = EO(399),
      LO = EO(21),
      zO = EO(1358),
      nO = EO(9224),
      dO = EO(1265);
    const BO = {
      floating: "settingsMenu:joystickFloating",
      fixed_shown: "settingsMenu:joystickFixed",
      fixed_hidden: "settingsMenu:joystickHidden"
    };

    function HO() {
      const {
        t: OO
      } = (0, zO.B)(), {
        joystickMode: yO,
        touchSpeedCurve: EO,
        autorun: HO,
        jumpLock: QO,
        touchEdgeGuard: hO
      } = (0, LO.r)(["clientEscMenuOptions"]).clientEscMenuOptions;
      return (0, dO.jsxs)(dO.Fragment, {
        children: [(0, dO.jsx)(nO.e, {
          label: OO("settingsMenu:joystick"),
          options: kO.pb.map((yO => ({
            value: yO,
            label: OO(BO[yO])
          }))),
          value: yO,
          onChange: OO => {
            LO.e.setClientEscMenuOptions({
              joystickMode: OO
            })
          },
          circleInfoText: OO("settingsMenu:joystickInfo")
        }), (0, dO.jsx)(nO.d, {
          label: OO("settingsMenu:preciseWalking"),
          checked: EO,
          onClick: OO => {
            LO.e.setClientEscMenuOptions({
              touchSpeedCurve: OO
            })
          },
          circleInfoText: OO("settingsMenu:preciseWalkingInfo")
        }), (0, dO.jsx)(nO.d, {
          label: OO("settingsMenu:autoRun"),
          checked: HO,
          onClick: OO => {
            LO.e.setClientEscMenuOptions({
              autorun: OO
            })
          },
          circleInfoText: OO("settingsMenu:autoRunInfo")
        }), (0, dO.jsx)(nO.d, {
          label: OO("settingsMenu:jumpLock"),
          checked: QO,
          onClick: OO => {
            LO.e.setClientEscMenuOptions({
              jumpLock: OO
            })
          },
          circleInfoText: OO("settingsMenu:jumpLockInfo")
        }), (0, dO.jsx)(nO.d, {
          label: OO("touchSettings:stopAtEdges"),
          checked: hO,
          onClick: OO => {
            LO.e.setClientEscMenuOptions({
              touchEdgeGuard: OO
            })
          },
          circleInfoText: OO("touchSettings:stopAtEdgesInfo")
        })]
      })
    }
  },
  11898: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => gO
    });
    var kO = EO(404),
      LO = EO(58),
      zO = EO(11669),
      nO = EO(11660),
      dO = EO(1358),
      BO = EO(1674),
      HO = EO(1431),
      QO = EO(1768),
      hO = EO(2086),
      VO = EO(11775),
      tO = EO(1265);

    function gO() {
      const {
        t: OO
      } = (0, dO.B)(), yO = (0, zO.q)(), EO = nO.c.filter((OO => void 0 !== yO[OO])).length;
      return (0, tO.jsx)("div", {
        className: "ControlsContainer QuickChatPhrasesSection",
        children: (0, tO.jsxs)(VO.d, {
          title: OO("quickChat:settingsTitle"),
          defaultOpen: !1,
          children: [nO.c.map(((OO, EO) => (0, tO.jsx)(wO, {
            phraseKey: OO,
            number: EO + 1,
            custom: yO[OO]
          }, OO))), EO > 1 && (0, tO.jsx)(QO.N, {
            className: "QuickChatPhrasesResetAll",
            onClick: zO.h,
            children: OO("quickChat:resetAll")
          })]
        })
      })
    }

    function wO(OO) {
      let {
        phraseKey: yO,
        number: EO,
        custom: nO
      } = OO;
      const {
        t: VO
      } = (0, dO.B)(), gO = VO(yO), wO = null !== nO && void 0 !== nO ? nO : gO, bO = (0, LO.useRef)(null);
      return (0, LO.useEffect)((() => {
        const OO = bO.current;
        return () => {
          var EO;
          OO && (null !== (EO = (0, zO.e)()[yO]) && void 0 !== EO ? EO : gO) === wO && (0, zO.p)(yO, OO.value, gO)
        }
      }), [yO, gO, wO]), (0, tO.jsxs)(HO.b, {
        level: 3,
        surface: "panel",
        className: "ControlRow QuickChatPhraseRow",
        children: [(0, tO.jsx)(hO.d, {
          domRef: bO,
          className: "QuickChatPhraseInput",
          defaultValue: wO,
          maxLength: kO.Dc,
          ariaLabel: VO("quickChat:phraseNumber", {
            number: EO
          }),
          onEnter: () => {
            var OO;
            null === (OO = bO.current) || void 0 === OO || OO.blur()
          },
          onBlur: () => {
            var OO;
            const EO = bO.current;
            EO && ((0, zO.p)(yO, EO.value, gO), EO.value = null !== (OO = (0, zO.e)()[yO]) && void 0 !== OO ? OO : gO)
          }
        }, wO), (0, tO.jsx)(QO.X, {
          className: "QuickChatPhraseReset",
          disabled: void 0 === nO,
          ariaLabel: VO("quickChat:resetPhrase", {
            number: EO
          }),
          onClick: () => {
            (0, zO.l)(yO)
          },
          children: (0, tO.jsx)(BO.c, {
            name: "rotate-left"
          })
        })]
      })
    }
  },
  11893: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => nO
    });
    var kO = EO(1230),
      LO = EO.n(kO),
      zO = EO(1265);

    function nO(OO) {
      let {
        label: yO,
        value: EO,
        swatches: kO,
        customLabel: nO,
        onChange: dO
      } = OO;
      const BO = !kO.some((OO => OO.colour === EO));
      return (0, zO.jsxs)("div", {
        className: "SettingBox SettingsColourRow",
        children: [(0, zO.jsx)("div", {
          className: "SliderText",
          children: yO
        }), (0, zO.jsxs)("div", {
          className: "SettingsSwatches",
          role: "radiogroup",
          "aria-label": yO,
          children: [kO.map((OO => (0, zO.jsx)("button", {
            type: "button",
            role: "radio",
            "aria-checked": OO.colour === EO,
            "aria-label": OO.label,
            "data-pad-focusable": !0,
            className: LO()("SettingsSwatch", {
              Selected: OO.colour === EO
            }),
            style: {
              background: OO.colour
            },
            onClick: () => {
              dO(OO.colour)
            }
          }, OO.colour))), (0, zO.jsx)("label", {
            className: LO()("SettingsSwatch SettingsSwatchCustom", {
              Selected: BO
            }),
            style: BO ? {
              background: EO
            } : void 0,
            title: nO,
            "data-pad-focusable": !0,
            children: (0, zO.jsx)("input", {
              type: "color",
              "aria-label": nO,
              value: EO,
              onChange: OO => {
                dO(OO.target.value)
              }
            })
          })]
        })]
      })
    }
  },
  9224: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => wO,
      e: () => cO,
      i: () => bO,
      l: () => KO
    });
    var kO = EO(58),
      LO = EO(9227),
      zO = EO(6302),
      nO = EO(1643),
      dO = EO(4740),
      BO = EO(1230),
      HO = EO.n(BO),
      QO = EO(1631),
      hO = EO(2158),
      VO = EO(9217),
      tO = EO(9256),
      gO = EO(1265);

    function wO(OO) {
      let {
        label: yO,
        onClick: EO,
        checked: kO,
        circleInfoText: LO,
        className: dO,
        disabled: BO,
        note: QO
      } = OO;
      return (0, gO.jsxs)("div", {
        "aria-disabled": BO || void 0,
        "data-pad-focusable": !0,
        className: HO()("SettingBox CheckboxContainer", {
          [dO]: dO,
          SettingBoxDisabled: BO
        }),
        onClick: () => {
          BO || EO(!kO)
        },
        children: [(0, gO.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, gO.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, gO.jsx)(zO.d, {
              className: "SettingsCheckbox",
              checked: kO,
              disabled: BO,
              onChange: () => {}
            })
          }), (0, gO.jsxs)("div", {
            className: "CheckboxText",
            children: [yO, LO && (0, gO.jsx)("span", {
              onClick: OO => OO.stopPropagation(),
              children: (0, gO.jsx)(nO.e, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: LO
              })
            })]
          })]
        }), QO && (0, gO.jsx)("div", {
          className: "SettingNote",
          children: QO
        })]
      })
    }

    function bO(OO) {
      let {
        name: yO,
        onChange: EO,
        min: LO,
        max: zO,
        step: dO,
        initValue: BO,
        circleInfoText: QO,
        format: hO,
        formatLabel: VO = hO,
        className: tO,
        padStep: wO,
        disabled: bO = !1,
        selectableMax: DO,
        cappedNote: UO,
        cappedNoteOnPush: KO = !1,
        note: cO,
        onChangeComplete: FO,
        labelAction: fO
      } = OO;
      const [GO, ZO] = (0, kO.useState)(BO), vO = (0, kO.useRef)(BO), [JO, pO] = (0, kO.useState)(!1);
      (0, kO.useEffect)((() => {
        BO !== vO.current && pO(!1), vO.current = BO, ZO(BO)
      }), [BO]), (0, kO.useEffect)((() => {
        pO(!1)
      }), [DO]);
      const mO = void 0 !== DO && DO < zO,
        jO = mO ? {
          "--slider-selectable": (DO - LO) / (zO - LO)
        } : void 0,
        sO = mO && UO && (!KO || JO) ? UO : cO,
        oO = (0, gO.jsxs)("div", {
          className: "SliderText",
          children: [`${yO}: ${VO?VO(GO):GO}`, QO && (0, gO.jsx)(nO.e, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: QO
          })]
        });
      return (0, gO.jsxs)("div", {
        className: HO()("SettingBox SettingsSliderDiv", {
          [tO]: tO,
          SettingBoxDisabled: bO,
          SliderCapped: mO
        }),
        style: jO,
        children: [void 0 === fO && oO, void 0 !== fO && (0, gO.jsxs)("div", {
          className: "SliderHeader",
          children: [oO, fO]
        }), (0, gO.jsx)("div", {
          className: "SliderDiv",
          children: (0, gO.jsx)(RO, {
            value: GO,
            min: LO,
            max: zO,
            step: dO,
            onChange: OO => {
              if (mO && OO > DO && pO(!0), mO && OO >= DO && GO === DO) return;
              const yO = mO ? Math.min(OO, DO) : OO;
              mO && yO < DO && pO(!1), vO.current = yO, ZO(yO), EO(yO)
            },
            onChangeComplete: FO && (() => {
              FO(vO.current)
            }),
            format: hO,
            padStep: wO,
            disabled: bO
          })
        }), sO && (0, gO.jsx)("div", {
          className: "SettingNote",
          children: sO
        })]
      })
    }
    const DO = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function UO(OO) {
      var yO;
      return (null !== (yO = String(OO).split(".")[1]) && void 0 !== yO ? yO : "").length
    }

    function RO(OO) {
      let {
        value: yO,
        min: EO,
        max: zO,
        step: nO,
        onChange: dO,
        orientation: BO,
        reverse: HO,
        setIsChanging: QO,
        tooltip: hO,
        labels: wO,
        handleLabel: bO,
        format: RO,
        onChangeStart: KO,
        onChangeComplete: cO,
        padStep: FO,
        disabled: fO = !1
      } = OO;
      const GO = (0, kO.useRef)(null),
        ZO = (0, kO.useRef)(null);
      (0, kO.useLayoutEffect)((() => {
        var OO, yO, EO;
        const kO = null !== (OO = null === (yO = GO.current) || void 0 === yO ? void 0 : yO.querySelector(".rangeslider")) && void 0 !== OO ? OO : null;
        null === kO || void 0 === kO || kO.setAttribute("data-pad-slider", ""), null === kO || void 0 === kO || kO.setAttribute("data-pad-focusable", ""), null === kO || void 0 === kO || null === (EO = kO.querySelector(".rangeslider__handle")) || void 0 === EO || EO.setAttribute("data-pad-slider-handle", ""), ZO.current = kO
      }), []), (0, kO.useLayoutEffect)((() => {
        var OO, yO;
        fO ? null === (OO = ZO.current) || void 0 === OO || OO.setAttribute("aria-disabled", "true") : null === (yO = ZO.current) || void 0 === yO || yO.removeAttribute("aria-disabled")
      }), [fO]);
      const vO = Math.max(UO(nO), UO(EO)),
        JO = OO => {
          if (OO >= zO) return zO;
          if (OO <= EO) return EO;
          const yO = Number((Math.round((OO - EO) / nO) * nO + EO).toFixed(vO));
          return Math.min(zO, Math.max(EO, yO))
        },
        pO = (0, kO.useRef)(cO);
      pO.current = cO, (0, kO.useEffect)((() => {
        const OO = GO.current;
        if (!OO) return;
        const yO = OO => {
          var yO;
          DO.has(OO.key) && (null === (yO = pO.current) || void 0 === yO || yO.call(pO))
        };
        return OO.addEventListener("keyup", yO), () => {
          OO.removeEventListener("keyup", yO)
        }
      }), []);
      const mO = (0, kO.useRef)(null),
        jO = (0, kO.useRef)((() => {}));
      jO.current = () => {
        null === QO || void 0 === QO || QO(!1), null === cO || void 0 === cO || cO()
      }, (0, kO.useLayoutEffect)((() => {
        const OO = mO.current,
          yO = GO.current;
        let EO = !1;
        const kO = () => {
            OO.state.active && OO.handleEnd()
          },
          LO = OO => {
            EO = Array.from(OO.touches).some((OO => OO.target instanceof Node && yO.contains(OO.target))), "touchcancel" !== OO.type || EO || kO()
          },
          zO = () => {
            EO || document.hasFocus() || kO()
          },
          nO = OO => {
            EO || OO.buttons !== 1 << [0, 2, 1][OO.button] || kO()
          };
        return yO.addEventListener("touchstart", LO, !0), yO.addEventListener("touchend", LO, !0), yO.addEventListener("touchcancel", LO, !0), window.addEventListener("blur", zO), document.addEventListener("mousedown", nO, !0), () => {
          yO.removeEventListener("touchstart", LO, !0), yO.removeEventListener("touchend", LO, !0), yO.removeEventListener("touchcancel", LO, !0), window.removeEventListener("blur", zO), document.removeEventListener("mousedown", nO, !0), document.removeEventListener("mousemove", OO.handleDrag), document.removeEventListener("mouseup", OO.handleEnd), OO.state.active && jO.current()
        }
      }), []);
      const sO = (0, kO.useRef)(!1);
      return (0, VO.c)(ZO, {
        adjust: OO => {
          if (fO) return;
          const kO = null !== FO && void 0 !== FO ? FO : Math.max(nO, Math.round((zO - EO) / 20 / nO) * nO),
            LO = JO(yO + OO * kO * (HO ? -1 : 1));
          LO !== yO && (null === KO || void 0 === KO || KO(), dO(LO), null === cO || void 0 === cO || cO())
        },
        setFraction: OO => {
          if (fO) return;
          const kO = JO(EO + (HO ? 1 - OO : OO) * (zO - EO));
          kO !== yO && (sO.current || (sO.current = !0, null === KO || void 0 === KO || KO()), dO(kO))
        },
        endDrag: () => {
          sO.current && (sO.current = !1, null === cO || void 0 === cO || cO())
        }
      }), (0, gO.jsx)("div", {
        ref: GO,
        style: {
          display: "contents"
        },
        ...tO.d,
        children: (0, gO.jsx)(LO.d, {
          ref: mO,
          value: yO,
          min: EO,
          max: zO,
          step: nO,
          onChange: (OO, yO) => {
            if ("keydown" !== yO.type) {
              if ("mousemove" === yO.type && 0 === yO.buttons) return void mO.current.handleEnd();
              if (mO.current.state.limit <= 0) return
            }
            dO(JO(OO))
          },
          orientation: BO,
          reverse: HO,
          tooltip: hO,
          labels: wO,
          handleLabel: bO,
          format: RO,
          onChangeStart: () => {
            null === KO || void 0 === KO || KO(), null === QO || void 0 === QO || QO(!0)
          },
          onChangeComplete: () => {
            jO.current()
          }
        })
      })
    }
    async function KO() {
      const OO = QO.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await OO.getResult() && (0, hO.reloadBloxd)()
    }

    function cO(OO) {
      let {
        label: yO,
        options: EO,
        value: kO,
        onChange: LO,
        circleInfoText: zO
      } = OO;
      return (0, gO.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, gO.jsxs)("div", {
          className: "SliderText",
          children: [yO, zO && (0, gO.jsx)(nO.e, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: zO
          })]
        }), (0, gO.jsx)(dO.c, {
          ariaLabel: yO,
          options: EO,
          value: kO,
          onChange: LO
        })]
      })
    }
  },
  11804: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => VO
    });
    var kO = EO(1787),
      LO = EO(21),
      zO = EO(1358),
      nO = EO(11812),
      dO = EO(4134),
      BO = EO(4182),
      HO = EO(4082),
      QO = EO(9224),
      hO = EO(1265);

    function VO() {
      const {
        t: OO
      } = (0, zO.B)(), {
        gameState: yO
      } = (0, LO.r)(["gameState"]), EO = (0, nO.l)((0, HO.k)("runningSpeed"), (0, HO.k)("walkingSpeed")), VO = !(0, dO.u)((0, BO.f)().hudElements, "sprint");
      return "inGame" !== yO || EO ? (0, hO.jsx)(QO.d, {
        label: OO("touchSettings:sprintKey"),
        checked: VO,
        onClick: OO => {
          (0, dO.S)("sprint", !OO), (0, kO.reportAnalyticsClick)({
            id: "touch_settings.sprint_key",
            value: OO ? "show" : "hide"
          })
        },
        circleInfoText: OO("touchSettings:sprintKeyInfo")
      }) : null
    }
  },
  11818: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => BO
    });
    var kO = EO(21),
      LO = EO(11824),
      zO = EO(1358),
      nO = EO(9224),
      dO = EO(1265);

    function BO() {
      const {
        t: OO
      } = (0, zO.B)(), {
        clientEscMenuOptions: yO
      } = (0, kO.r)(["clientEscMenuOptions"]);
      return (0, LO.c)() ? (0, dO.jsx)(nO.d, {
        label: OO("settingsMenu:vibration"),
        checked: yO.vibration,
        onClick: OO => {
          kO.e.setClientEscMenuOptions({
            vibration: OO
          })
        },
        circleInfoText: OO("settingsMenu:vibrationInfo")
      }) : null
    }
  },
  11833: (OO, yO, EO) => {
    EO.d(yO, {
      f: () => YE,
      d: () => aE
    });
    var kO = EO(58),
      LO = EO(1787),
      zO = EO(21),
      nO = EO(1358),
      dO = EO(1631),
      BO = EO(9224),
      HO = EO(11841),
      QO = EO(1768),
      hO = EO(1230),
      VO = EO.n(hO),
      tO = EO(1710),
      gO = EO(1674),
      wO = EO(11849),
      bO = EO(4134),
      DO = EO(1265);

    function UO(OO) {
      let {
        className: yO,
        keepPlace: EO
      } = OO;
      return EO ? (0, DO.jsx)("div", {
        className: VO()(yO, "Placeholder")
      }) : null
    }

    function RO(OO) {
      let {
        id: yO,
        elements: EO,
        actionButtons: kO,
        keyNames: LO,
        className: zO,
        keepPlace: dO,
        onHidden: BO
      } = OO;
      const {
        t: HO
      } = (0, nO.B)();
      if (!wO.h[yO].hide) return (0, DO.jsx)(UO, {
        className: zO,
        keepPlace: dO
      });
      const hO = (0, bO.u)(EO, yO);
      return (0, DO.jsx)(QO.X, {
        className: zO,
        ariaLabel: HO(hO ? "hudLayout:showElement" : "hudLayout:hideElement", {
          name: (0, wO.r)(yO, kO, HO, LO)
        }),
        pressed: !hO,
        onClick: () => {
          BO(yO, !hO)
        },
        children: (0, DO.jsx)(gO.c, {
          name: hO ? "eye-slash" : "eye"
        })
      })
    }

    function KO(OO) {
      let {
        id: yO,
        elements: EO,
        actionButtons: kO,
        keyNames: LO,
        className: zO,
        keepPlace: dO,
        onlyWhenMoved: BO,
        locked: HO,
        onReset: hO
      } = OO;
      const {
        t: VO
      } = (0, nO.B)(), tO = (0, bO.I)(EO[yO]);
      return BO && tO ? (0, DO.jsx)(UO, {
        className: zO,
        keepPlace: dO
      }) : (0, DO.jsx)(QO.X, {
        className: zO,
        disabled: tO || HO,
        ariaLabel: VO("hudLayout:resetElement", {
          name: (0, wO.r)(yO, kO, VO, LO)
        }),
        analyticsClick: {
          id: "hud_layout.reset_element",
          value: yO
        },
        onClick: OO => {
          BO && GO(OO.currentTarget), hO(yO)
        },
        children: (0, DO.jsx)(gO.c, {
          name: "rotate-left"
        })
      })
    }

    function cO(OO) {
      let {
        id: yO,
        actionButtons: EO,
        keyNames: kO,
        className: LO,
        keepPlace: zO,
        locked: dO,
        lockable: BO,
        onLocked: HO
      } = OO;
      const {
        t: hO
      } = (0, nO.B)();
      return BO || dO ? (0, DO.jsx)(QO.X, {
        className: LO,
        ariaLabel: hO(dO ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
          name: (0, wO.r)(yO, EO, hO, kO)
        }),
        pressed: dO,
        active: dO,
        analyticsClick: {
          id: "hud_layout.edit",
          value: `${dO?"unlock":"lock"}:${yO}`
        },
        onClick: () => {
          HO(yO, !dO)
        },
        children: (0, DO.jsx)(gO.c, {
          name: dO ? "lock" : "lock-open"
        })
      }) : (0, DO.jsx)(UO, {
        className: LO,
        keepPlace: zO
      })
    }

    function FO(OO) {
      let {
        className: yO,
        open: EO,
        name: kO,
        onToggle: LO
      } = OO;
      const {
        t: zO
      } = (0, nO.B)();
      return (0, DO.jsx)(QO.X, {
        className: yO,
        ariaLabel: zO(EO ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
          name: kO
        }),
        pressed: EO,
        analyticsClick: {
          id: "hud_layout.children",
          value: EO ? "close" : "open"
        },
        onClick: () => {
          LO(!EO)
        },
        children: (0, DO.jsx)(gO.c, {
          name: EO ? "angle-up" : "angle-down"
        })
      })
    }

    function fO(OO, yO) {
      var EO;
      OO.contains(document.activeElement) && yO.focus({
        preventScroll: !0
      }), null === (EO = (0, tO.h)()) || void 0 === EO || EO.handOverPadFocus(OO, yO)
    }

    function GO(OO) {
      const yO = OO.closest("[data-hud-row]"),
        EO = null === yO || void 0 === yO ? void 0 : yO.querySelector(".HudElementRowName");
      return !(!yO || !EO) && (fO(yO, EO), !0)
    }
    const ZO = "button:not(:disabled), [role=button]:not([aria-disabled='true'])";

    function vO(OO, yO) {
      return "joystick" === OO && !yO
    }

    function JO() {
      const {
        t: OO
      } = (0, nO.B)();
      return (0, DO.jsx)(QO.X, {
        className: "HudFixJoystickButton",
        analyticsClick: {
          id: "hud_layout.fix_joystick"
        },
        onClick: OO => {
          const yO = OO.currentTarget;
          if (!GO(yO)) {
            const OO = function(OO) {
              var yO, EO;
              const kO = [OO.previousElementSibling, OO.nextElementSibling].find((OO => OO instanceof HTMLElement && OO.matches(ZO)));
              return null !== (yO = null !== kO && void 0 !== kO ? kO : null === (EO = OO.closest(".HudLayoutSidePanel, .HudFullScreenToolbar")) || void 0 === EO ? void 0 : EO.querySelector(`:is(${ZO}):not(.HudFixJoystickButton)`)) && void 0 !== yO ? yO : null
            }(yO);
            OO && fO(yO, OO)
          }
          zO.e.setClientEscMenuOptions({
            joystickMode: "fixed_shown"
          })
        },
        children: OO("hudLayout:fixJoystick")
      })
    }
    var pO = EO(74),
      mO = EO(1443),
      jO = EO(1431),
      sO = EO(4692),
      oO = EO(4082),
      iO = EO(5309),
      lO = EO(11854),
      TO = EO(11860),
      uO = EO(4180),
      qO = EO(4185),
      xO = EO(5689),
      NO = EO(92),
      IO = EO(404),
      YO = EO(11864);
    const XO = OO => ({
      [wO.f]: OO
    });

    function aO(OO) {
      let {
        id: yO,
        slot: EO,
        icon: LO,
        label: zO,
        hidden: nO,
        className: dO,
        face: BO
      } = OO;
      const HO = (0, kO.useRef)(null);
      return (0, kO.useLayoutEffect)((() => {
        BO && HO.current && (0, YO.o)(HO.current, BO)
      }), [BO]), (0, DO.jsxs)("div", {
        className: VO()("TouchKeyHit", `TouchSlot${EO}`, dO, {
          HudPreviewGhost: nO.has(yO)
        }),
        ...XO(yO),
        children: [BO && (0, DO.jsx)("div", {
          ref: HO,
          className: VO()("TouchKey", {
            Labelled: BO.classList.contains("Labelled")
          })
        }), !BO && (0, DO.jsxs)("div", {
          className: VO()("TouchKey", {
            Labelled: void 0 !== zO
          }),
          children: [LO && (0, DO.jsx)(gO.c, {
            name: LO
          }), void 0 !== zO && (0, DO.jsx)("span", {
            className: "TouchKeyLabel",
            children: zO
          })]
        })]
      })
    }

    function CO(OO) {
      let {
        item: yO,
        selected: EO
      } = OO;
      const LO = (0, kO.useRef)(null);
      return (0, kO.useLayoutEffect)((() => {
        LO.current && (0, YO.o)(LO.current, yO)
      }), [yO]), (0, DO.jsx)("div", {
        ref: LO,
        className: VO()("InvenItem", {
          Selected: EO
        })
      })
    }
    const PO = {
      emotes: "face-smile",
      perspective: "video",
      scoreboard: "list",
      tasks: "bars",
      cosmetics: "shirt",
      invite: "user-plus",
      settings: "gear"
    };

    function rO(OO) {
      let {
        id: yO,
        hidden: EO,
        parked: kO,
        unslotted: LO
      } = OO;
      return (0, DO.jsx)("div", {
        className: VO()("TopRightIcon", qO.i[yO], {
          HudPreviewGhost: EO.has(yO),
          [uO.c]: void 0 !== kO,
          [uO.d]: LO
        }),
        style: void 0 === kO ? void 0 : {
          "--parked": kO
        },
        children: (0, DO.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          ...XO(yO),
          children: (0, DO.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, DO.jsx)(gO.c, {
              name: PO[yO]
            })
          })
        })
      })
    }

    function WO(OO) {
      let {
        portraitPhone: yO,
        hidden: EO,
        moved: kO
      } = OO;
      const LO = [...bO.E].reverse(),
        zO = LO.filter((OO => EO.has(OO) && !kO.has(OO)));
      return (0, DO.jsx)("div", {
        className: VO()("TopRightIcons TouchInGame", {
          Column: yO
        }),
        children: LO.map((OO => {
          const yO = zO.indexOf(OO);
          return (0, DO.jsx)(rO, {
            id: OO,
            hidden: EO,
            parked: yO < 0 ? void 0 : yO,
            unslotted: EO.has(OO) && kO.has(OO)
          }, OO)
        }))
      })
    }

    function AO(OO) {
      let {
        portraitPhone: yO,
        row: EO,
        hidden: LO,
        moved: zO
      } = OO;
      const {
        rowIcons: nO,
        pinnedIcons: dO,
        trayState: BO
      } = EO, HO = yO ? (0, uO.E)(nO) : [], QO = nO.filter((OO => "settings" === OO)), hO = nO.filter((OO => "settings" !== OO && !HO.includes(OO))).reverse(), tO = HO.length > 0 && "gone" === BO, wO = [...QO, ...tO ? ["tray"] : [], ...hO].filter((OO => "tray" === OO || LO.has(OO) && !zO.has(OO))), bO = OO => {
        const yO = wO.indexOf(OO);
        return yO < 0 ? void 0 : yO
      }, UO = (OO, yO) => (0, DO.jsx)(rO, {
        id: OO,
        hidden: LO,
        parked: yO ? bO(OO) : void 0,
        unslotted: yO && LO.has(OO) && zO.has(OO)
      }, OO), RO = bO("tray");
      return (0, DO.jsxs)("div", {
        className: VO()("TopRightIcons TouchInGame LegacyTouchRow", {
          Column: yO
        }),
        children: [QO.map((OO => UO(OO, !0))), HO.length > 0 && (0, DO.jsxs)("div", {
          className: VO()("TopRightIcon TopRightTrayToggle Open", {
            [uO.c]: tO
          }),
          style: void 0 === RO ? void 0 : {
            "--parked": RO
          },
          children: [(0, DO.jsx)("div", {
            className: VO()("UiItemIcon SmallTextBold", {
              HudPreviewGhost: "filled" !== BO
            }),
            children: (0, DO.jsx)("div", {
              className: "ScaleOnHover",
              children: (0, DO.jsx)(gO.c, {
                name: "ellipsis"
              })
            })
          }), (0, DO.jsx)("div", {
            className: "TopRightTray",
            children: HO.map((OO => UO(OO, !1)))
          })]
        }), hO.map((OO => (0, DO.jsxs)(kO.Fragment, {
          children: ["perspective" === OO && null !== dO.rightOfCamera && (0, DO.jsx)(eO, {
            icon: dO.rightOfCamera
          }), UO(OO, !0)]
        }, OO))), null !== dO.leftEnd && (0, DO.jsx)(eO, {
          icon: dO.leftEnd
        })]
      })
    }

    function eO(OO) {
      let {
        icon: yO
      } = OO;
      return (0, DO.jsx)("div", {
        className: "TopRightIcon",
        children: (0, DO.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          children: (0, DO.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, DO.jsx)(gO.c, {
              name: yO
            })
          })
        })
      })
    }

    function SO() {
      return (0, DO.jsx)("div", {
        className: "SocialBarContainer",
        children: (0, DO.jsx)("div", {
          className: "SocialBarOuter",
          children: (0, DO.jsx)("div", {
            className: "SocialBar",
            children: (0, DO.jsx)("div", {
              className: "CondensedSocialBarInner",
              children: (0, DO.jsx)("div", {
                className: "CondensedSectionsContainer",
                children: (0, DO.jsxs)("div", {
                  className: "CondensedSections",
                  children: [(0, DO.jsxs)("div", {
                    className: "CondensedSection CondensedSectionFriendRequests",
                    children: [(0, DO.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, DO.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, DO.jsx)(gO.c, {
                        name: "user-clock"
                      })
                    })]
                  }), (0, DO.jsx)("div", {
                    className: "SocialBarDividerContainer",
                    children: (0, DO.jsx)("div", {
                      className: "SocialBarDivider"
                    })
                  }), (0, DO.jsxs)("div", {
                    className: "CondensedSection CondensedSectionOnlineFriends",
                    children: [(0, DO.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, DO.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, DO.jsx)(gO.c, {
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
    const MO = [{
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

    function Oy(OO) {
      let {
        ghost: yO
      } = OO;
      const {
        t: EO
      } = (0, nO.B)();
      return (0, DO.jsx)("div", {
        className: VO()("EffectInfosWrapper", {
          HudPreviewGhost: yO
        }),
        ...XO("effects"),
        children: MO.map((OO => {
          let {
            icon: yO,
            labelKey: kO,
            level: LO,
            leftMs: zO
          } = OO;
          return (0, DO.jsxs)("div", {
            className: "EffectInfo",
            children: [(0, DO.jsx)("span", {
              className: "EffectInfoIcon HudPreviewEffectIcon",
              children: (0, DO.jsx)(gO.c, {
                name: yO
              })
            }), (0, DO.jsxs)("div", {
              className: VO()("EffectInfoRightSide", {
                Untimed: null === zO
              }),
              children: [(0, DO.jsxs)("div", {
                className: "EffectInfoNameWrapper",
                children: [(0, DO.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: EO(kO)
                }), LO > 1 && (0, DO.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: (0, IO.F)(LO)
                })]
              }), null !== zO && (0, DO.jsx)("div", {
                className: "EffectInfoDuration SmallTextLight",
                children: (0, IO.X)(zO)
              })]
            })]
          }, kO)
        }))
      })
    }

    function yy(OO, yO) {
      return OO && {
        ...OO,
        trayState: (0, uO.H)(yO, (0, uO.E)(OO.rowIcons)).state
      }
    }
    const Ey = {
        J: "JumpKey",
        C: "CrouchKey"
      },
      ky = {
        P: {
          icon: "crosshairs",
          labelKey: "touchKeys:scope"
        },
        X: {
          icon: "feather-pointed",
          labelKey: "touchKeys:fly"
        }
      },
      Ly = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      zy = {
        0: "swords",
        1: "hammer",
        2: "cube",
        3: "cubes",
        5: "cookie"
      };

    function ny(OO) {
      let {
        presence: yO,
        portraitPhone: EO,
        hidden: kO,
        actionButtons: LO,
        joystickFixed: zO,
        keysAbove: dO,
        auraBar: BO,
        moved: HO,
        legacyRow: QO
      } = OO;
      const {
        t: hO
      } = (0, nO.B)(), {
        faces: tO,
        items: bO
      } = yO, UO = OO => ({
        HudPreviewGhost: (0, wO.A)(OO).some((OO => kO.has(OO)))
      });
      return (0, DO.jsxs)("div", {
        className: "InGameUi HudPreviewInGameUi",
        children: [(0, DO.jsx)("div", {
          className: "InGameHeaderContainer Touchscreen",
          children: (0, DO.jsxs)("div", {
            className: "InGameHeader",
            children: [(0, DO.jsx)("div", {
              className: "InGameHeaderLogo",
              children: "bloxd.io"
            }), (0, DO.jsx)("div", {
              className: "InGameHeaderSpacer"
            }), (0, DO.jsx)("div", {
              className: "InGameHeaderGameName",
              children: hO("hudLayout:previewGameName")
            })]
          })
        }), (0, DO.jsx)("div", {
          className: "TopLeftElements",
          children: (0, DO.jsx)("div", {
            className: "InGameHeaderAndChat",
            children: (0, DO.jsxs)("div", {
              className: "Chat",
              children: [(0, DO.jsx)("div", {
                className: "ChatMessages HideScrollbar",
                children: [hO("hudLayout:previewChatLine"), hO("hudLayout:previewChatJoined", {
                  name: "Arthur"
                }), hO("hudLayout:previewChatJoined", {
                  name: "Alex"
                })].map((OO => (0, DO.jsx)("div", {
                  className: "MessageWrapper",
                  children: (0, DO.jsx)("div", {
                    className: "TextFromServer",
                    children: (0, DO.jsx)("div", {
                      className: "IndividualText",
                      children: OO
                    })
                  })
                }, OO)))
              }), (0, DO.jsxs)("div", {
                className: "ChatIcons",
                children: [(0, DO.jsx)("button", {
                  type: "button",
                  tabIndex: -1,
                  className: VO()("ChatIconWrapper SmallTextLight", UO("chat")),
                  ...XO("chat"),
                  children: (0, DO.jsx)(gO.c, {
                    name: "comment-dots",
                    className: "ChatIcon"
                  })
                }), (0, DO.jsx)("div", {
                  className: "QuickChat",
                  children: (0, DO.jsx)("button", {
                    type: "button",
                    tabIndex: -1,
                    className: VO()("QuickChatIconWrapper SmallTextLight", UO("quickChat")),
                    ...XO("quickChat"),
                    children: (0, DO.jsx)(gO.c, {
                      name: "comment-smile",
                      className: "QuickChatIcon"
                    })
                  })
                })]
              })]
            })
          })
        }), (0, DO.jsx)("div", {
          className: "RightElements RightElementsTouchscreen",
          children: (0, DO.jsxs)("div", {
            className: "TopRightElements",
            children: [(0, DO.jsx)("div", {
              className: "TopRightElementsLeft",
              children: (0, DO.jsxs)("div", {
                className: "TopRightIconsContainer",
                ...XO("menu"),
                children: [null === QO && (0, DO.jsx)(WO, {
                  portraitPhone: EO,
                  hidden: kO,
                  moved: HO
                }), null !== QO && (0, DO.jsx)(AO, {
                  portraitPhone: EO,
                  row: QO,
                  hidden: kO,
                  moved: HO
                })]
              })
            }), NO.featureFlags.useSocialFeatures && (0, DO.jsx)("div", {
              className: "TopRightElementsRight",
              children: (0, DO.jsx)(SO, {})
            })]
          })
        }), (0, DO.jsx)("div", {
          className: "HudPreviewCrosshair"
        }), (0, DO.jsx)("div", {
          className: "TouchInteractHit HudPreviewInteract",
          children: (0, DO.jsxs)("div", {
            className: "TouchInteractKey",
            ...XO("interact"),
            children: [(0, DO.jsx)("div", {
              className: "TouchInteractIcon",
              children: (0, DO.jsx)(gO.c, {
                name: "hand-back-point-up"
              })
            }), (0, DO.jsx)("div", {
              children: hO("hudLayout:previewInteract")
            })]
          })
        }), (0, DO.jsx)("div", {
          className: "BottomCentre",
          children: (0, DO.jsxs)("div", {
            className: "BottomElements",
            children: [(0, DO.jsx)("div", {
              className: "BottomLeftElements Touch",
              children: (0, DO.jsx)(Oy, {
                ghost: kO.has("effects")
              })
            }), (0, DO.jsxs)("div", {
              className: "BottomMiddleElements",
              children: [(0, DO.jsx)("div", {
                className: "BottomScreenStatBarList",
                ...XO("hotbar"),
                children: (0, DO.jsx)("div", {
                  className: "BottomScreenStatBarWrapper",
                  children: (0, DO.jsxs)("div", {
                    className: "BottomScreenStatBarBackground",
                    children: [(0, DO.jsx)("div", {
                      className: "BottomScreenStatBar HealthBar",
                      style: {
                        transform: "scaleX(0.8)",
                        transformOrigin: "left center"
                      }
                    }), (0, DO.jsxs)("div", {
                      className: "BottomScreenStatBarText SmallTextBold",
                      children: [(0, DO.jsx)(gO.c, {
                        name: "heart"
                      }), " 80/100"]
                    })]
                  })
                })
              }), BO && (0, DO.jsxs)("div", {
                className: "AuraBarWrapper",
                children: [(0, DO.jsxs)("div", {
                  className: "AuraBarLabel SmallTextBold",
                  children: [(0, DO.jsx)("img", {
                    className: "AuraBarLabelImage",
                    src: (0, xO.d)("glint"),
                    alt: ""
                  }), (0, DO.jsx)("div", {
                    className: "AuraBarLabelText",
                    children: "0"
                  })]
                }), (0, DO.jsx)(jO.b, {
                  level: 2,
                  surface: "page",
                  className: "AuraBar",
                  children: (0, DO.jsx)("div", {
                    className: "AuraBarBackground",
                    style: {
                      width: "40%"
                    }
                  })
                })]
              }), (0, DO.jsx)("div", {
                className: "HotBarRow",
                children: (0, DO.jsx)("div", {
                  className: VO()("HotBarContainer Touch", {
                    KeysAbove: dO
                  }),
                  children: (0, DO.jsxs)("div", {
                    className: "HotBar",
                    ...XO("hotbar"),
                    children: [(0, DO.jsxs)("div", {
                      className: VO()("TouchInventoryKeys", {
                        NoAuraBar: !BO
                      }),
                      children: [(0, DO.jsx)("div", {
                        className: VO()("TouchInventoryKey ShopKey", UO("shop"), {
                          Hidden: !yO.shop
                        }),
                        ...XO("shop"),
                        children: (0, DO.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, DO.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, DO.jsx)(gO.c, {
                              name: "cart-shopping"
                            })
                          })
                        })
                      }), (0, DO.jsx)("div", {
                        className: VO()("TouchInventoryKey BagKey", UO("bag"), {
                          Hidden: !yO.bag
                        }),
                        ...XO("bag"),
                        children: (0, DO.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, DO.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, DO.jsx)(gO.c, {
                              name: "backpack"
                            })
                          })
                        })
                      })]
                    }), (0, DO.jsxs)("div", {
                      className: "HotBarGameItemsContainer",
                      children: [null !== bO && bO.map(((OO, yO) => (0, DO.jsx)(CO, {
                        item: OO,
                        selected: OO.classList.contains("Selected")
                      }, yO))), null === bO && Ly.map((OO => {
                        const yO = zy[OO];
                        return (0, DO.jsx)("div", {
                          className: VO()("InvenItem", {
                            Selected: 0 === OO
                          }),
                          children: yO && (0, DO.jsx)("div", {
                            className: "HudPreviewItem",
                            children: (0, DO.jsx)(gO.c, {
                              name: yO
                            })
                          })
                        }, OO)
                      }))]
                    })]
                  })
                })
              })]
            }), (0, DO.jsx)("div", {
              className: "BottomRightElements",
              children: (0, DO.jsxs)("div", {
                className: "TouchComponentsButtons",
                children: [null !== tO && YO.k.map((OO => {
                  const yO = tO[OO];
                  return !yO && "U" === OO && LO && tO.A ? (0, DO.jsx)(aO, {
                    id: "use",
                    slot: OO,
                    icon: "hand-back-point-up",
                    className: "HudPreviewContextSlot",
                    hidden: kO
                  }, OO) : yO && (0, DO.jsx)(aO, {
                    id: YO.g[OO],
                    slot: OO,
                    face: yO,
                    className: Ey[OO],
                    hidden: kO
                  }, OO)
                })), (0, YO.t)(yO, LO).map((OO => (0, DO.jsx)(aO, {
                  id: YO.g[OO],
                  slot: OO,
                  icon: ky[OO].icon,
                  label: hO(ky[OO].labelKey),
                  className: "HudPreviewContextSlot",
                  hidden: kO
                }, OO))), null === tO && (0, DO.jsxs)(DO.Fragment, {
                  children: [(0, DO.jsx)(aO, {
                    id: "jump",
                    slot: "J",
                    icon: "arrow-up-from-line",
                    className: "JumpKey",
                    hidden: kO
                  }), (0, DO.jsx)(aO, {
                    id: "crouch",
                    slot: "C",
                    icon: "arrow-down-to-line",
                    className: "CrouchKey",
                    hidden: kO
                  }), LO && (0, DO.jsxs)(DO.Fragment, {
                    children: [(0, DO.jsx)(aO, {
                      id: "attack",
                      slot: "A",
                      icon: "swords",
                      hidden: kO
                    }), (0, DO.jsx)(aO, {
                      id: "use",
                      slot: "U",
                      icon: "hand-back-point-up",
                      hidden: kO
                    })]
                  }), (0, YO.l)(LO).map((OO => (0, DO.jsx)(aO, {
                    id: YO.g[OO],
                    slot: OO,
                    icon: ky[OO].icon,
                    label: hO(ky[OO].labelKey),
                    hidden: kO
                  }, OO))), (0, DO.jsx)(aO, {
                    id: "game",
                    slot: "G",
                    icon: "bolt",
                    hidden: kO
                  }), (0, DO.jsx)(aO, {
                    id: "zoom",
                    slot: "Z",
                    icon: "magnifying-glass-plus",
                    hidden: kO
                  }), (0, DO.jsx)(aO, {
                    id: "drop",
                    slot: "D",
                    icon: "hand-holding-box",
                    hidden: kO
                  })]
                })]
              })
            })]
          })
        }), (0, DO.jsxs)("div", {
          className: "TouchMovementWrapper",
          children: [(0, DO.jsx)("div", {
            className: "JoystickZone HudPreviewJoystickZone",
            children: (0, DO.jsxs)("div", {
              className: VO()("Joystick Resting HudPreviewJoystick", {
                Floating: !zO
              }),
              ...XO("joystick"),
              children: [(0, DO.jsx)("div", {
                className: "JoystickBase"
              }), (0, DO.jsx)("div", {
                className: "JoystickKnob"
              })]
            })
          }), yO.sprint && (0, DO.jsx)("div", {
            className: VO()("TouchSprintHit", UO("sprint"), {
              AtHome: !zO
            }),
            ...XO("sprint"),
            children: (0, DO.jsx)("div", {
              className: "TouchKey TouchSprintKey Lit",
              children: (0, DO.jsx)(gO.c, {
                name: "person-running"
              })
            })
          })]
        })]
      })
    }

    function dy() {
      const [OO, yO] = (0, kO.useState)({}), EO = (0, kO.useCallback)((OO => {
        yO((yO => [...new Set([...Object.keys(yO), ...Object.keys(OO)])].every((EO => yO[EO] === OO[EO])) ? yO : OO))
      }), []);
      return [OO, EO]
    }
    const By = .05,
      Hy = 2 * By;

    function Qy(OO) {
      var yO;
      let {
        selected: EO,
        layout: kO,
        actionButtons: LO,
        keyNames: zO,
        overlaps: dO,
        scaleCaps: BO,
        joystickFixed: HO,
        onScale: hO,
        onHidden: tO,
        onReset: UO,
        locked: FO,
        lockable: fO,
        onLocked: GO,
        extra: ZO
      } = OO;
      const {
        t: pO
      } = (0, nO.B)(), mO = EO ? wO.h[EO] : null, jO = null !== EO && FO.has(EO), sO = EO ? (0, bO.A)(kO.hudElements, EO)[2] : 1, oO = null !== (yO = EO && BO[EO]) && void 0 !== yO ? yO : bO.j, iO = OO => {
        EO && hO(EO, Math.min(oO, Math.round(100 * (sO + OO * Hy)) / 100))
      };
      return (0, DO.jsxs)(DO.Fragment, {
        children: [(0, DO.jsxs)("div", {
          className: VO()("HudQuickName SmallTextBold", {
            Overlap: dO.length > 0
          }),
          children: [dO.length > 0 && (0, DO.jsx)(gO.c, {
            name: "triangle-exclamation"
          }), mO ? (0, wO.r)(mO.id, LO, pO, zO) : pO("hudLayout:fullScreenHint"), dO.length > 0 && (0, DO.jsx)("span", {
            className: "HudQuickOverlap",
            children: pO("hudLayout:overlapsShort", {
              names: (0, wO.q)(dO, LO, pO, zO)
            })
          })]
        }), mO && (0, DO.jsxs)("div", {
          className: "HudQuickSize",
          children: [(0, DO.jsx)(QO.X, {
            disabled: jO || sO <= bO.n,
            ariaLabel: pO("hudLayout:smaller"),
            onClick: () => {
              iO(-1)
            },
            children: (0, DO.jsx)(gO.c, {
              name: "minus"
            })
          }), (0, DO.jsx)("span", {
            className: "HudQuickSizeValue",
            children: `${Math.round(100*sO)}%`
          }), (0, DO.jsx)(QO.X, {
            disabled: jO || sO >= oO,
            ariaLabel: pO("hudLayout:larger"),
            onClick: () => {
              iO(1)
            },
            children: (0, DO.jsx)(gO.c, {
              name: "plus"
            })
          })]
        }), (mO || ZO) && (0, DO.jsxs)("div", {
          className: "HudQuickActions",
          children: [mO && (0, DO.jsxs)(DO.Fragment, {
            children: [(0, DO.jsx)(cO, {
              id: mO.id,
              actionButtons: LO,
              keyNames: zO,
              locked: jO,
              lockable: fO(mO.id),
              onLocked: GO
            }), (0, DO.jsx)(RO, {
              id: mO.id,
              elements: kO.hudElements,
              actionButtons: LO,
              keyNames: zO,
              onHidden: tO
            }), (0, DO.jsx)(KO, {
              id: mO.id,
              elements: kO.hudElements,
              actionButtons: LO,
              keyNames: zO,
              locked: jO,
              onReset: UO
            }), vO(mO.id, HO) && (0, DO.jsx)(JO, {})]
          }), ZO]
        })]
      })
    }
    var hy = EO(1280),
      Vy = EO(6403),
      ty = EO(6409);
    const gy = "HudPreviewDoc",
      wy = {
        hotbar: "TouchHotbar",
        keysAbove: "TouchHotbarKeysAbove",
        hasShop: "TouchHotbarHasShop",
        hasBag: "TouchHotbarHasBag"
      },
      by = new Set([gy, ...Object.values(wy), ...Object.values(ty.c)]),
      Dy = new Set(bO.w.map(qO.E)),
      Uy = new Set(qO.e),
      Ry = 'style, link[rel="stylesheet"]';

    function Ky(OO, yO, EO, kO) {
      const LO = new Map,
        zO = new Set,
        nO = new URL(OO.baseURI).origin,
        dO = yO => {
          var EO;
          if ("LINK" !== yO.nodeName) return !0;
          const kO = null === (EO = yO.getAttribute("href")) || void 0 === EO ? void 0 : EO.trim();
          if (!kO) return !1;
          try {
            return new URL(kO, OO.baseURI).origin === nO
          } catch {
            return !1
          }
        };
      let BO = null;
      const HO = () => {
          BO !== (0 === zO.size) && (BO = 0 === zO.size, null === kO || void 0 === kO || kO(BO))
        },
        QO = OO => {
          const yO = OO.cloneNode(!0);
          if ("LINK" === yO.tagName) {
            zO.add(yO);
            const OO = () => {
              zO.delete(yO), HO()
            };
            yO.addEventListener("load", OO), yO.addEventListener("error", OO), EO && yO.addEventListener("load", EO)
          }
          return yO
        },
        hO = () => {
          const kO = function(OO) {
              const yO = [...OO.body.children].filter((OO => OO.matches(Ry)));
              return [...OO.head.querySelectorAll(Ry), ...yO]
            }(OO).filter(dO),
            nO = new Set(kO);
          for (const [OO, yO] of LO) nO.has(OO) || (yO.remove(), LO.delete(OO), zO.delete(yO));
          let BO = null;
          for (let OO = kO.length - 1; OO >= 0; OO--) {
            const zO = kO[OO];
            let nO = LO.get(zO);
            nO ? "STYLE" === zO.tagName && nO.textContent !== zO.textContent && (nO.textContent = zO.textContent, null === EO || void 0 === EO || EO()) : (nO = QO(zO), LO.set(zO, nO), yO.head.insertBefore(nO, BO)), BO = nO
          }
          HO()
        };
      hO();
      const VO = new MutationObserver(hO);
      return VO.observe(OO.head, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), VO.observe(OO.body, {
        childList: !0
      }), () => {
        VO.disconnect()
      }
    }

    function cy(OO, yO, EO) {
      let {
        keysAbove: kO
      } = EO;
      const LO = [...OO.documentElement.classList].filter((OO => !by.has(OO) && !Uy.has(OO))),
        zO = [...yO.documentElement.classList].filter((OO => Uy.has(OO))),
        nO = [gy, wy.hotbar, wy.hasShop, wy.hasBag, ...Object.values(ty.c)];
      kO && nO.push(wy.keysAbove), yO.documentElement.className = [...LO, ...nO, ...zO].join(" ")
    }
    const Fy = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"],
      fy = ["--in-game-zoom", "--ui-size"];

    function Gy(OO, yO, EO, kO, LO) {
      const zO = (0, bO.y)(EO, kO, "joystick"),
        nO = (0, qO.G)((0, qO.Q)(EO, kO, LO), kO),
        dO = nO.classes.filter((OO => !Dy.has(OO))),
        BO = yO.documentElement,
        HO = EO.hudLayouts[kO].hudSafe,
        QO = (0, qO.J)(HO, window.innerWidth, window.innerHeight, Zy(), HO ? (0, qO.S)(yO) : 0);
      (0, qO.Y)({
        ...nO,
        classes: dO
      }, {
        vars: BO,
        safe: BO,
        classes: BO
      }), BO.style.setProperty("--preview-joystick-shift-left", `${QO[3]}px`), BO.style.setProperty("--preview-joystick-shift-bottom", `${QO[2]}px`), BO.style.setProperty("--preview-joystick-scale", String(zO[2])), (0, Vy.h)(BO, yO, EO, kO);
      for (const hO of Fy) BO.style.setProperty(hO, OO.documentElement.style.getPropertyValue(hO) || "0px");
      for (const hO of fy) BO.style.setProperty(hO, OO.documentElement.style.getPropertyValue(hO))
    }

    function Zy() {
      return (0, qO.O)(zO.e.get("notchSize"), window.innerWidth, window.innerHeight)
    }

    function vy(OO) {
      return (0, qO.t)(Zy(), (0, qO.S)(OO))
    }

    function Jy(OO, yO, EO) {
      const kO = OO.documentElement.style,
        LO = (0, qO.M)(yO),
        zO = kO.getPropertyValue(LO);
      try {
        return EO((OO => {
          kO.setProperty(LO, String(OO))
        }))
      } finally {
        "" === zO ? kO.removeProperty(LO) : kO.setProperty(LO, zO)
      }
    }

    function py(OO, yO) {
      const [EO, kO] = Jy(OO, "hotbar", (yO => {
        const EO = EO => {
          var kO, LO;
          return yO((0, qO.B)(EO, (0, qO.U)())), null !== (kO = null === (LO = OO.querySelector(".HotBarGameItemsContainer")) || void 0 === LO ? void 0 : LO.getBoundingClientRect().width) && void 0 !== kO ? kO : 0
        };
        return [EO(1), EO(bO.j)]
      }));
      return EO <= 0 ? bO.j : Math.min(bO.j, Math.max(1, Math.floor(kO / EO / yO + 1e-6) * yO))
    }
    const my = 3,
      jy = .5,
      sy = OO => OO.right - OO.left;
    const oy = (OO, yO) => Math.abs((0, lO.e)(OO).x - (0, lO.e)(yO).x) + Math.abs((0, lO.e)(OO).y - (0, lO.e)(yO).y) + Math.abs(sy(OO) - sy(yO));

    function iy(OO, yO, EO, kO, LO) {
      let {
        canKeep: zO = () => !0,
        passes: nO = my,
        before: dO
      } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
      const BO = yO.hudLayouts[EO].hudLocked.filter(zO);
      if (0 === BO.length) return yO;
      const HO = [...wO.c].filter((kO => !BO.includes(kO) && (0, bO.y)(OO, EO, kO).join() === (0, bO.y)(yO, EO, kO).join())),
        QO = OO => {
          const yO = (0, lO.T)(HO.flatMap((yO => OO[yO] ? [OO[yO]] : [])));
          return {
            ...OO,
            cluster: null !== yO && void 0 !== yO ? yO : void 0
          }
        };
      let hO = null;
      const VO = OO => {
          hO = OO;
          const yO = LO(OO);
          return yO && {
            ...yO,
            boxes: QO(yO.boxes)
          }
        },
        tO = dO ? {
          ...dO,
          boxes: QO(dO.boxes)
        } : VO(OO),
        gO = tO && VO(yO);
      if (!tO || !gO) return yO;
      const DO = tO.boxes;
      let UO = gO.boxes;
      const RO = tO.keysAbove !== gO.keysAbove,
        KO = RO || Boolean(tO.shopAlone) !== Boolean(gO.shopAlone),
        cO = new Set(BO.filter((OO => !(0, wO.v)(OO) || !("bag" === OO ? RO : KO))));
      let FO = yO;
      for (let wO = 0; wO < nO && cO.size > 0; wO++) {
        var fO, GO;
        const OO = new Map;
        for (const yO of cO) {
          const LO = DO[yO],
            zO = UO[yO],
            nO = LO && zO ? ly((0, bO.y)(FO, EO, yO), LO, zO, kO) : null;
          nO ? OO.set(yO, nO) : cO.delete(yO)
        }
        if (0 === OO.size) break;
        let LO = FO;
        for (const [yO, kO] of OO) LO = (0, bO.fb)(LO, EO, yO, kO);
        const zO = null === (fO = VO(LO)) || void 0 === fO ? void 0 : fO.boxes;
        if (!zO) return yO;
        let nO = FO;
        for (const [yO, kO] of OO) {
          const OO = zO[yO];
          OO && oy(DO[yO], OO) < oy(DO[yO], UO[yO]) - jy ? nO = (0, bO.fb)(nO, EO, yO, kO) : cO.delete(yO)
        }
        if (nO === FO) break;
        const dO = [...OO.keys()].every((OO => cO.has(OO)));
        FO = dO ? LO : nO;
        const BO = dO ? zO : null === (GO = VO(FO)) || void 0 === GO ? void 0 : GO.boxes;
        if (!BO) return yO;
        UO = BO
      }
      return hO !== FO && LO(FO), FO
    }

    function ly(OO, yO, EO, kO) {
      let [LO, zO, nO] = OO;
      const dO = {};
      sy(EO) > 0 && Math.abs(sy(yO) - sy(EO)) > jy && (dO.scale = Math.max(bO.n, Math.min(bO.j, nO * sy(yO) / sy(EO))));
      const BO = (0, lO.e)(yO).x - (0, lO.e)(EO).x,
        HO = (0, lO.e)(yO).y - (0, lO.e)(EO).y;
      return (Math.abs(BO) > jy || Math.abs(HO) > jy) && (dO.dx = LO + BO / kO.width, dO.dy = zO + HO / kO.height), void 0 === dO.scale && void 0 === dO.dx ? null : dO
    }
    const Ty = 40,
      uy = 5,
      qy = 6,
      xy = Ty / 2,
      Ny = 8;
    let Iy = 0;

    function Yy() {
      return Iy > 0
    }
    const Xy = OO => 0 === OO.dx && 0 === OO.dy,
      ay = .001,
      Cy = OO => Math.abs(OO.dx) >= 5e-4 || Math.abs(OO.dy) >= 5e-4 ? OO : {
        dx: OO.dx,
        dy: OO.dy < 0 ? -.001 : ay
      };

    function Py(OO) {
      let {
        preview: yO,
        stageRef: EO,
        ringRef: LO,
        centreLineRef: zO,
        snapCentre: nO,
        ready: dO,
        measure: BO,
        k: HO,
        viewport: QO,
        boxes: hO,
        pieces: VO,
        selected: tO,
        insets: gO,
        layout: DO,
        canMove: UO,
        onSelect: RO,
        onMove: KO
      } = OO;
      const cO = (0, kO.useRef)(null),
        FO = (0, kO.useCallback)((() => null !== cO.current), []),
        fO = (OO, yO) => {
          if (!yO) return null;
          const EO = (0, lO.e)(OO.origin),
            kO = (0, lO.e)(yO),
            LO = (OO.to.dx - OO.from.dx) * QO.width,
            zO = (OO.to.dy - OO.from.dy) * QO.height,
            nO = yO.right - yO.left,
            dO = yO.bottom - yO.top;
          return {
            skew: {
              x: kO.x - EO.x - LO,
              y: kO.y - EO.y - zO
            },
            box: {
              left: EO.x - nO / 2,
              top: EO.y - dO / 2,
              right: EO.x + nO / 2,
              bottom: EO.y + dO / 2
            }
          }
        },
        GO = (OO, EO) => {
          var kO;
          const nO = cO.current;
          if (!nO || nO.pointerId !== OO.pointerId) return;
          cO.current = null, null === (kO = zO.current) || void 0 === kO || kO.classList.remove("Shown", "Snapped");
          const dO = LO.current;
          if (dO && null !== nO.ringStyle && dO.setAttribute("style", nO.ringStyle), EO && nO.moved) {
            const OO = Xy(nO.to) ? null : BO(nO.id),
              yO = OO ? (0, lO.Q)(OO, (0, lO.P)(QO.width, QO.height, gO)) : {
                x: 0,
                y: 0
              },
              EO = {
                dx: nO.to.dx + yO.x / QO.width,
                dy: nO.to.dy + yO.y / QO.height
              },
              kO = Xy(nO.to) ? EO : Cy(EO);
            KO(nO.id, kO.dx, kO.dy)
          } else yO(nO.id, null), EO && nO.tapPick && RO(nO.tapPick)
        };
      return {
        busy: FO,
        handlers: {
          onPointerDown: OO => {
            var yO;
            if (!dO || cO.current || !OO.target.closest(".HudPreviewHandle")) return;
            const kO = EO.current.getBoundingClientRect(),
              LO = {
                x: (OO.clientX - kO.left) / HO,
                y: (OO.clientY - kO.top) / HO
              },
              zO = (0, lO.J)(LO, VO, Ty / HO),
              nO = null !== tO ? wO.o.get(tO) : void 0,
              BO = void 0 !== nO && null !== (0, lO.J)(LO, VO.filter((OO => {
                let {
                  id: yO
                } = OO;
                return nO.has(yO)
              })), Ty / HO),
              QO = "menu" === tO && void 0 !== hO.menu && (0, lO.i)(hO.menu, LO) && ("menu" === zO || null !== zO && (0, uO.y)(zO, DO.hudElements[zO])),
              gO = BO ? tO : QO ? "menu" : null,
              bO = null !== gO,
              KO = null !== gO && void 0 !== gO ? gO : zO;
            if (!KO) return;
            if (function(OO) {
                Iy++;
                const yO = EO => {
                  EO.pointerId === OO && (Iy = Math.max(0, Iy - 1), window.removeEventListener("pointerup", yO, !0), window.removeEventListener("pointercancel", yO, !0))
                };
                window.addEventListener("pointerup", yO, !0), window.addEventListener("pointercancel", yO, !0)
              }(OO.pointerId), !UO(KO)) return void RO(bO && zO ? zO : KO);
            RO(KO);
            const [FO, fO] = null !== (yO = DO.hudElements[KO]) && void 0 !== yO ? yO : [0, 0], GO = {
              dx: FO,
              dy: fO
            }, ZO = {
              skew: {
                x: 0,
                y: 0
              },
              box: hO[KO]
            };
            cO.current = {
              id: KO,
              pointerId: OO.pointerId,
              startX: OO.clientX,
              startY: OO.clientY,
              origin: hO[KO],
              from: GO,
              to: GO,
              moved: !1,
              home: Xy(GO) ? {
                centre: (0, lO.e)(hO[KO]),
                anchor: ZO
              } : null,
              away: Xy(GO) ? null : ZO,
              anchor: ZO,
              ringStyle: null,
              tapPick: bO ? zO : null
            }, OO.currentTarget.setPointerCapture(OO.pointerId)
          },
          onPointerMove: OO => {
            const EO = cO.current;
            if (!EO || EO.pointerId !== OO.pointerId) return;
            const kO = OO.clientX - EO.startX,
              dO = OO.clientY - EO.startY;
            if (!EO.moved && Math.hypot(kO, dO) < uy) return;
            const hO = !EO.moved;
            var VO, tO;
            (EO.moved = !0, hO) && (EO.ringStyle = null !== (VO = null === (tO = LO.current) || void 0 === tO ? void 0 : tO.getAttribute("style")) && void 0 !== VO ? VO : null);
            const wO = (0, lO.P)(QO.width, QO.height, gO);
            if (!EO.home) {
              var DO;
              EO.to = {
                dx: 0,
                dy: 0
              }, yO(EO.id, EO.to);
              const OO = BO(EO.id),
                kO = null !== (DO = fO(EO, OO)) && void 0 !== DO ? DO : {
                  skew: {
                    x: 0,
                    y: 0
                  },
                  box: EO.origin
                },
                LO = (0, lO.e)(EO.origin);
              EO.home = {
                centre: OO ? (0, lO.e)(OO) : {
                  x: LO.x - EO.from.dx * QO.width,
                  y: LO.y - EO.from.dy * QO.height
                },
                anchor: kO
              }
            }
            const UO = EO.home;
            let RO = !1;
            const KO = OO => {
                RO = !1;
                let LO = (0, lO.w)(OO.box, kO / HO, dO / HO, wO);
                const zO = QO.width / 2;
                if (nO && Math.abs((0, lO.e)(EO.origin).x + LO.x - zO) <= Ny / HO) {
                  const yO = zO - (0, lO.e)(EO.origin).x,
                    kO = (0, lO.w)(OO.box, yO, LO.y, wO);
                  RO = Math.abs(kO.x - yO) < .01, RO && (LO = kO)
                }
                const BO = (0, lO.F)(EO.from, LO.x - OO.skew.x, LO.y - OO.skew.y, QO.width, QO.height);
                EO.to = Cy(BO), EO.anchor = OO, yO(EO.id, EO.to)
              },
              FO = (0, lO.w)(UO.anchor.box, kO / HO, dO / HO, wO),
              GO = zO.current,
              ZO = (0, lO.e)(EO.origin),
              vO = ((0, bO.M)(EO.id) ? xy : qy) / HO;
            if (Math.abs(ZO.x + FO.x - UO.centre.x) <= vO && Math.abs(ZO.y + FO.y - UO.centre.y) <= vO) EO.to = {
              dx: 0,
              dy: 0
            }, EO.anchor = UO.anchor, RO = nO && Math.abs(UO.centre.x - QO.width / 2) < 1, yO(EO.id, EO.to);
            else if (EO.away) KO(EO.away);
            else {
              var JO;
              KO(UO.anchor), EO.away = null !== (JO = fO(EO, BO(EO.id))) && void 0 !== JO ? JO : UO.anchor, KO(EO.away)
            }
            null === GO || void 0 === GO || GO.classList.add("Shown"), null === GO || void 0 === GO || GO.classList.toggle("Snapped", RO), (OO => {
              const yO = LO.current;
              if (yO) {
                const {
                  skew: EO,
                  box: kO
                } = OO.anchor;
                yO.style.left = kO.left * HO + "px", yO.style.top = kO.top * HO + "px", yO.style.width = (kO.right - kO.left) * HO + "px", yO.style.height = (kO.bottom - kO.top) * HO + "px", yO.style.translate = `${((OO.to.dx-OO.from.dx)*QO.width+EO.x)*HO}px ${((OO.to.dy-OO.from.dy)*QO.height+EO.y)*HO}px`
              }
            })(EO)
          },
          onPointerUp: OO => {
            GO(OO, !0)
          },
          onPointerCancel: OO => {
            GO(OO, !1)
          }
        }
      }
    }
    var ry = EO(9256),
      Wy = EO(11866),
      Ay = EO(11884),
      ey = EO(11886);
    const Sy = "<!DOCTYPE html><html><head></head><body></body></html>";

    function My(OO, yO) {
      return Object.keys(OO).filter((OO => OO !== yO)).map((yO => OO[yO]))
    }

    function OE(OO) {
      return OO.map((OO => {
        let {
          id: yO,
          box: EO
        } = OO;
        return `${yO}:${EO.left},${EO.top},${EO.right},${EO.bottom}`
      })).join(";")
    }

    function yE(OO) {
      const yO = [],
        EO = yO => (0, bO.M)(yO) && !OO.documentElement.classList.contains((0, qO.H)(yO));
      for (const dO of OO.querySelectorAll(`[${wO.f}]`)) {
        if (dO.matches(".TouchInventoryKey.Hidden")) continue;
        const OO = EO(dO.getAttribute(wO.f)) ? dO.querySelector(".ScaleOnHover") : null,
          kO = (null !== OO && void 0 !== OO ? OO : dO).getBoundingClientRect();
        (kO.width > 0 || kO.height > 0) && yO.push({
          id: dO.getAttribute(wO.f),
          box: (0, lO.m)(kO)
        })
      }
      const kO = OO => (0, lO.T)(yO.filter((yO => {
          let {
            id: EO
          } = yO;
          return OO(EO)
        })).map((OO => {
          let {
            box: yO
          } = OO;
          return yO
        }))),
        LO = {};
      for (const dO of new Set(yO.map((OO => OO.id)))) LO[dO] = kO((OO => OO === dO));
      for (const [dO, BO] of wO.o) {
        const OO = kO((OO => BO.has(OO)));
        OO && (LO[dO] = OO)
      }
      const zO = OO.querySelector(".TouchInventoryKeys"),
        nO = zO ? (0, lO.m)(zO.getBoundingClientRect()) : null;
      return {
        boxes: LO,
        pieces: yO,
        pairHome: nO
      }
    }

    function EE(OO, yO, EO) {
      const kO = yO.right - yO.left,
        LO = yO.bottom - yO.top;
      return Jy(OO, "cluster", (yO => {
        const zO = EO => {
            yO(EO);
            const kO = [...OO.querySelectorAll(`[${wO.f}]:not(.HudPreviewGhost)`)].filter((OO => wO.c.has(OO.getAttribute(wO.f)))).map((OO => (0, lO.m)(OO.getBoundingClientRect()))),
              LO = (0, lO.T)(kO);
            return LO ? {
              w: LO.right - LO.left,
              h: LO.bottom - LO.top
            } : null
          },
          nO = OO => !OO || OO.w <= kO && OO.h <= LO,
          dO = zO(1),
          BO = zO(bO.j);
        if (!dO || nO(BO)) return bO.j;
        const HO = (OO, yO, EO) => yO > OO ? 1 + (EO - OO) * (bO.j - 1) / (yO - OO) : bO.j;
        let QO = Math.floor(Math.min(bO.j, HO(dO.w, BO.w, kO), HO(dO.h, BO.h, LO)) / EO + 1e-6) * EO;
        for (; QO > 1 && !nO(zO(QO));) QO = Math.round(100 * (QO - EO)) / 100;
        return Math.max(1, QO)
      }))
    }

    function kE(OO) {
      cy(document, OO, {
        keysAbove: !1
      });
      const yO = parseFloat(getComputedStyle(OO.documentElement).getPropertyValue("--touch-hotbar-ends-spare")),
        EO = Number.isFinite(yO) && yO < 0;
      return cy(document, OO, {
        keysAbove: EO
      }), (0, Ay.b)(OO, {
        inGame: !1
      }), EO
    }

    function LE(OO) {
      const yO = OO.querySelector(".TouchInventoryKey.ShopKey");
      return null !== yO && "1" === getComputedStyle(yO).getPropertyValue("--touch-shop-above").trim()
    }

    function zE(OO, yO) {
      let {
        layout: EO,
        orientation: LO,
        viewport: zO,
        replicaKey: nO,
        joystickFixed: dO,
        busy: BO
      } = yO;
      const [HO, QO] = (0, kO.useState)(null), [hO, VO] = (0, kO.useState)({
        boxes: {},
        pieces: []
      }), [tO, gO] = (0, kO.useState)({
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }), [bO, DO] = (0, kO.useState)(!1), [UO, RO] = (0, kO.useState)(!1), [KO, cO] = (0, kO.useState)(!1), FO = (0, kO.useCallback)((OO => {
        RO(OO), OO && cO(!0)
      }), []), fO = EO.hudLayouts[LO].hudSafe;
      (0, kO.useLayoutEffect)((() => function(OO, yO) {
        const EO = OO.contentDocument;
        try {
          EO.open(), EO.write(Sy), EO.close()
        } catch {
          const EO = () => {
            const kO = OO.contentDocument;
            "about:srcdoc" === (null === kO || void 0 === kO ? void 0 : kO.URL) && "complete" === kO.readyState && (OO.removeEventListener("load", EO), yO(kO))
          };
          return OO.addEventListener("load", EO), OO.srcdoc = Sy, () => {
            OO.removeEventListener("load", EO)
          }
        }
        return yO(EO), () => {}
      }(OO.current, QO)), [OO]);
      const GO = (0, kO.useCallback)((() => {
          HO && ((0, uO.C)(HO), VO(yE(HO)), gO(function(OO, yO) {
            const EO = vy(OO),
              [kO, LO, zO, nO] = yO ? (0, qO.x)(yO, window.innerWidth, window.innerHeight, EO) : EO;
            return {
              top: kO,
              right: LO,
              bottom: zO,
              left: nO
            }
          }(HO, fO)))
        }), [HO, fO]),
        ZO = (0, kO.useCallback)((() => {
          HO && DO(kE(HO))
        }), [HO]),
        vO = (0, kO.useRef)((() => {}));
      return vO.current = () => {
        ZO(), BO() || GO()
      }, (0, kO.useLayoutEffect)((() => {
        if (HO) return Ky(document, HO, (() => {
          vO.current()
        }), FO)
      }), [HO, FO]), (0, kO.useLayoutEffect)(ZO, [ZO, zO]), (0, kO.useLayoutEffect)((() => {
        HO && (cy(document, HO, {
          keysAbove: bO
        }), Gy(document, HO, EO, LO, dO), ZO(), GO())
      }), [HO, EO, LO, bO, nO, dO, zO, GO, ZO]), (0, kO.useEffect)((() => {
        var OO;
        if (!HO) return;
        const yO = new ResizeObserver((() => {
          BO() || GO()
        }));
        for (const EO of HO.querySelectorAll(`[${wO.f}]`)) yO.observe(EO);
        return null === (OO = HO.fonts) || void 0 === OO || OO.ready.then(GO), () => {
          yO.disconnect()
        }
      }), [HO, GO, BO, nO]), {
        doc: HO,
        boxes: hO.boxes,
        pieces: hO.pieces,
        insets: tO,
        keysAbove: bO,
        ready: UO,
        settled: KO
      }
    }
    const nE = 250,
      dE = 18,
      BE = 7.5,
      HE = 14,
      QE = ["Above", "Below", "Left", "Right"];

    function hE(OO, yO, EO, kO, LO) {
      const zO = EO[OO],
        nO = (zO.left + zO.right) / 2,
        dO = (zO.top + zO.bottom) / 2,
        BO = (yO.length * BE + HE) / kO,
        HO = dE / kO,
        QO = {
          Above: {
            left: nO - BO / 2,
            top: zO.top - HO,
            right: nO + BO / 2,
            bottom: zO.top
          },
          Below: {
            left: nO - BO / 2,
            top: zO.bottom,
            right: nO + BO / 2,
            bottom: zO.bottom + HO
          },
          Left: {
            left: zO.left - BO,
            top: dO - HO / 2,
            right: zO.left,
            bottom: dO + HO / 2
          },
          Right: {
            left: zO.right,
            top: dO - HO / 2,
            right: zO.right + BO,
            bottom: dO + HO / 2
          }
        },
        hO = My(EO, OO),
        VO = {
          left: 0,
          top: 0,
          right: LO.width,
          bottom: LO.height
        };
      return QE[(0, lO.D)(QE.map((OO => QO[OO])), hO, {
        bounds: VO
      })]
    }

    function VE() {
      const [OO, yO] = (0, sO.c)();
      return (0, kO.useMemo)((() => ({
        width: OO,
        height: yO
      })), [OO, yO])
    }

    function tE(OO) {
      var yO;
      const {
        layout: EO,
        orientation: LO,
        selected: zO,
        onSelect: dO,
        onMove: BO,
        canMove: HO,
        actionButtons: QO,
        joystickFixed: hO,
        presence: tO,
        keyNames: UO,
        maxHeight: RO,
        fill: KO = !1,
        apiRef: cO
      } = OO, {
        t: FO
      } = (0, nO.B)(), fO = VE(), GO = (null !== (yO = (0, oO.g)("maxAuraLevel")) && void 0 !== yO ? yO : 0) > 0, ZO = EO.hudLayouts[LO], vO = (0, kO.useRef)(null), JO = (0, kO.useRef)(null), mO = (0, kO.useRef)(null), jO = (0, kO.useRef)(null), sO = (0, kO.useRef)(null), xO = (0, kO.useRef)(null), NO = (0, iO.b)(vO).width, IO = KO ? 1 : NO > 0 ? (0, lO.M)(NO, fO.width, fO.height, RO) : 0, YO = (0, kO.useRef)((() => !1)), XO = (0, kO.useCallback)((() => YO.current()), []), aO = `${QO}:${hO}:${GO}`, {
        doc: CO,
        boxes: PO,
        pieces: rO,
        insets: WO,
        keysAbove: AO,
        ready: eO,
        settled: SO
      } = zE(mO, {
        layout: EO,
        orientation: LO,
        viewport: fO,
        replicaKey: aO,
        joystickFixed: hO,
        busy: XO
      }), MO = (0, kO.useCallback)((function(OO) {
        CO && function(OO, yO, EO, kO, LO) {
          Gy(document, OO, yO, EO, kO), "shop" === LO ? kE(OO) : ("bag" !== LO && "inventory" !== LO && "hotbar" !== LO || (0, Wy.e)(OO), (0, ey.d)(OO))
        }(CO, OO, LO, hO, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
      }), [CO, LO, hO]), Oy = (0, kO.useCallback)((OO => {
        if (!CO || !SO) return null;
        MO(OO);
        const yO = kE(CO),
          EO = function(OO, yO) {
            let {
              boxes: EO,
              pieces: kO,
              pairHome: LO
            } = OO;
            const zO = kO.find((OO => wO.m.has(OO.id)));
            if (!zO || !LO) return EO;
            const nO = (0, lO.e)(LO),
              dO = yO(zO.id),
              BO = sy(zO.box) / dO / 2,
              HO = (zO.box.bottom - zO.box.top) / dO / 2;
            return {
              ...EO,
              inventory: {
                left: nO.x - BO,
                top: nO.y - HO,
                right: nO.x + BO,
                bottom: nO.y + HO
              }
            }
          }(yE(CO), (yO => (0, bO.y)(OO, LO, yO)[2]));
        return {
          boxes: EO,
          keysAbove: yO,
          shopAlone: LE(CO)
        }
      }), [CO, SO, MO, LO]), Ey = (0, kO.useRef)(null), ky = (0, kO.useRef)(null), Ly = (0, kO.useRef)(EO);
      Ly.current = EO;
      const zy = (0, kO.useCallback)((() => {
        null !== Ey.current && (cancelAnimationFrame(Ey.current), Ey.current = null)
      }), []);
      (0, kO.useEffect)((() => zy), [EO, zy]);
      const dy = (0, kO.useRef)(-1 / 0),
        {
          lockable: Hy
        } = OO,
        Qy = (0, kO.useCallback)((function(OO) {
          let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (MO(OO, yO), dy.current = performance.now(), !SO || 0 === EO.hudLayouts[LO].hudLocked.length) return;
          const kO = EO;
          zy(), Ey.current = requestAnimationFrame((() => {
            var EO;
            if (Ey.current = null, Ly.current !== kO) return;
            const zO = (null === (EO = ky.current) || void 0 === EO ? void 0 : EO.from) === kO ? ky.current.measured : Oy(kO);
            zO && (ky.current = {
              from: kO,
              measured: zO
            }), MO(zO ? iy(kO, OO, LO, fO, Oy, {
              canKeep: Hy,
              passes: 1,
              before: zO
            }) : OO, yO)
          }))
        }), [MO, SO, EO, LO, fO, Oy, Hy, zy]),
        Vy = Py({
          preview: (OO, yO) => {
            yO ? Qy((0, bO.fb)(EO, LO, OO, yO), OO) : (zy(), MO(EO, OO))
          },
          stageRef: JO,
          ringRef: jO,
          centreLineRef: sO,
          snapCentre: EO.hudSnapCentre,
          ready: SO,
          measure: OO => {
            const yO = CO && eO ? yE(CO).boxes[OO] : void 0;
            return yO && (0, lO.p)(yO, fO.width, fO.height) ? yO : null
          },
          k: IO,
          viewport: fO,
          boxes: PO,
          pieces: rO,
          selected: zO,
          insets: WO,
          layout: ZO,
          canMove: HO,
          onSelect: dO,
          onMove: (OO, yO, EO) => {
            zy(), BO(OO, yO, EO)
          }
        });
      (0, kO.useLayoutEffect)((() => {
        YO.current = Vy.busy
      }), [Vy.busy]);
      const ty = (0, kO.useRef)([]),
        gy = (0, kO.useRef)(ZO.hudElements);
      (0, kO.useEffect)((() => {
        for (const LO of Object.keys(ZO.hudElements)) {
          var OO, yO, EO, kO;
          (null !== (OO = null === (yO = ZO.hudElements[LO]) || void 0 === yO ? void 0 : yO[2]) && void 0 !== OO ? OO : 1) > (null !== (EO = null === (kO = gy.current[LO]) || void 0 === kO ? void 0 : kO[2]) && void 0 !== EO ? EO : 1) && HO(LO) && !(0, uO.y)(LO, ZO.hudElements[LO]) && ty.current.push(...(0, wO.y)(LO, AO, HO))
        }
        gy.current = ZO.hudElements
      }), [ZO.hudElements, HO, AO]), (0, kO.useEffect)((() => {
        if (!eO) return;
        const OO = (0, lO.P)(fO.width, fO.height, WO);
        for (const EO of (0, wO.w)(ty.current.splice(0), PO, OO, HO)) {
          const kO = PO[EO];
          if (!kO || Vy.busy() || !(0, lO.p)(kO, fO.width, fO.height)) continue;
          const LO = (0, lO.Q)(kO, OO);
          if (0 !== LO.x || 0 !== LO.y) {
            var yO;
            const [OO, kO] = null !== (yO = ZO.hudElements[EO]) && void 0 !== yO ? yO : [0, 0];
            BO(EO, OO + LO.x / fO.width, kO + LO.y / fO.height)
          }
        }
      }), [PO, eO]), (0, kO.useImperativeHandle)(cO, (() => ({
        setScale: (OO, yO) => {
          Qy((0, bO.fb)(EO, LO, OO, {
            scale: yO
          }))
        },
        setKeyStyle: OO => {
          MO({
            ...EO,
            ...OO
          })
        },
        keepLocks: (OO, yO) => (zy(), iy(OO, yO, LO, fO, Oy, {
          canKeep: Hy
        })),
        setSafe: OO => {
          const yO = (0, qO.x)(OO, fO.width, fO.height, vy(null !== CO && void 0 !== CO ? CO : document));
          Qy((0, bO.kb)(EO, LO, OO)), xO.current && (xO.current.style.inset = yO.map((OO => OO * IO + "px")).join(" "))
        }
      })), [MO, Qy, Oy, zy, Hy, CO, EO, LO, fO, IO]);
      const wy = (0, bO.t)(ZO.hudElements),
        by = zO ? PO[zO] : void 0,
        Dy = zO ? (0, wO.r)(zO, QO, FO, UO) : "",
        Uy = (0, hy.j)(fO.width, fO.height),
        Ry = zO ? (0, TO.d)(zO, rO, ZO, null !== tO.legacyRow && Uy) : [],
        Ky = new Set((0, uO.q)(ZO.hudElements)),
        cy = Ry.join(),
        Fy = (0, kO.useRef)(OO.onReady);
      Fy.current = OO.onReady, (0, kO.useEffect)((() => {
        var OO;
        null === (OO = Fy.current) || void 0 === OO || OO.call(Fy, SO)
      }), [SO]);
      const fy = (0, kO.useRef)(OO.onMeasured);
      (0, kO.useLayoutEffect)((() => {
        fy.current = OO.onMeasured
      }));
      const Zy = (0, kO.useRef)({
          layout: null,
          input: "",
          caps: {}
        }),
        Jy = [OE(rO), fO.width, fO.height, WO.top, WO.right, WO.bottom, WO.left, eO, aO].join("|");
      (0, kO.useEffect)((() => {
        const OO = cy ? cy.split(",") : [],
          yO = () => {
            var yO;
            null === (yO = fy.current) || void 0 === yO || yO.call(fy, PO, OO, Zy.current.caps)
          };
        let EO;
        const kO = () => {
          const OO = Ly.current;
          if (!CO || OO === Zy.current.layout && Jy === Zy.current.input) return !1;
          const LO = dy.current + nE - performance.now();
          return OO === Zy.current.layout && (LO > 0 || XO()) ? (EO = setTimeout((() => {
            kO() && yO()
          }), Math.max(LO, nE / 4)), !1) : (Zy.current = {
            layout: OO,
            input: Jy,
            caps: {
              hotbar: py(CO, By),
              cluster: EE(CO, (0, lO.P)(fO.width, fO.height, WO), By)
            }
          }, !0)
        };
        return kO(), yO(), () => {
          clearTimeout(EO)
        }
      }), [PO, cy, CO, fO, WO, Jy, XO]);
      const my = OO => ({
        left: OO.left * IO,
        top: OO.top * IO,
        width: (OO.right - OO.left) * IO,
        height: (OO.bottom - OO.top) * IO
      });
      return (0, DO.jsx)("div", {
        ref: vO,
        className: VO()("HudPreviewBox", {
          Fill: KO
        }),
        style: {
          height: fO.height * IO
        },
        children: (0, DO.jsxs)("div", {
          ref: JO,
          className: "HudPreviewStage",
          style: {
            width: fO.width * IO,
            height: fO.height * IO
          },
          children: [(0, DO.jsx)("iframe", {
            ref: mO,
            className: "HudPreviewFrame",
            title: FO("hudLayout:preview"),
            "aria-hidden": !0,
            tabIndex: -1,
            style: {
              width: fO.width,
              height: fO.height,
              transform: `scale(${IO})`
            }
          }), CO && (0, pO.createPortal)((0, DO.jsx)(ny, {
            presence: tO,
            portraitPhone: Uy,
            hidden: wy,
            actionButtons: QO,
            joystickFixed: hO,
            keysAbove: AO,
            auraBar: GO,
            legacyRow: yy(tO.legacyRow, ZO),
            moved: Ky
          }), CO.body), (0, DO.jsxs)("div", {
            className: "HudPreviewOverlay",
            ...Vy.handlers,
            ...ry.d,
            children: [(0, DO.jsx)("div", {
              ref: xO,
              className: "HudPreviewSafeZone",
              style: {
                top: WO.top * IO,
                right: WO.right * IO,
                bottom: WO.bottom * IO,
                left: WO.left * IO
              }
            }), rO.map(((OO, yO) => {
              let {
                id: EO,
                box: kO
              } = OO;
              return (0, DO.jsx)("div", {
                className: "HudPreviewHandle",
                style: my((0, lO.A)(kO, Ty / IO))
              }, `${EO}:${yO}`)
            })), ZO.hudLocked.map((OO => {
              const yO = PO[OO];
              return yO && (0, DO.jsx)("span", {
                className: "HudPreviewLockBadge",
                style: {
                  left: yO.right * IO,
                  top: yO.top * IO
                },
                children: (0, DO.jsx)(gO.c, {
                  name: "lock"
                })
              }, OO)
            })), (0, DO.jsx)("div", {
              ref: sO,
              className: "HudPreviewCentreLine",
              style: {
                left: fO.width / 2 * IO
              }
            }), zO && by && (0, DO.jsx)("div", {
              ref: jO,
              className: VO()("HudPreviewRing", {
                Fixed: !HO(zO),
                Overlap: Ry.length > 0
              }),
              style: my(by),
              children: (0, DO.jsx)("span", {
                className: VO()("HudPreviewRingLabel", hE(zO, Dy, PO, IO, fO)),
                children: Dy
              })
            })]
          })]
        })
      })
    }
    var gE = EO(5315);
    const wE = 6;
    const bE = "hudFullScreen";

    function DE(OO) {
      let {
        onScale: yO,
        onHidden: EO,
        onReset: LO,
        locked: zO,
        lockable: dO,
        onLocked: BO,
        onClose: HO,
        ...hO
      } = OO;
      const {
        t: VO
      } = (0, nO.B)(), tO = (0, kO.useRef)(null);
      (0, mO.s)("popup", tO, HO),
      function(OO) {
        const yO = (0, kO.useRef)(OO);
        yO.current = OO, (0, kO.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [bE]: !0
          }, "");
          let OO = !1;
          const EO = () => {
            OO = !0, yO.current()
          };
          return window.addEventListener("popstate", EO), () => {
            var yO;
            window.removeEventListener("popstate", EO), !OO && null !== (yO = window.history.state) && void 0 !== yO && yO[bE] && window.history.back()
          }
        }), [])
      }(HO), (0, kO.useEffect)((() => {
        function OO(OO) {
          "Escape" === OO.key && (OO.stopPropagation(), HO())
        }
        return window.addEventListener("keydown", OO, !0), () => {
          window.removeEventListener("keydown", OO, !0)
        }
      }), [HO]);
      const {
        selected: gO
      } = hO, wO = (0, kO.useRef)(null), bO = (0, kO.useRef)(null), [UO, RO] = (0, kO.useState)(!1);
      (0, gE.d)(bO, !UO);
      const [KO, cO] = (0, kO.useState)(null), [FO, fO] = (0, kO.useState)([]), [GO, ZO] = dy(), vO = (0, kO.useRef)(hO.selected);
      vO.current = hO.selected;
      const JO = (0, kO.useRef)({}),
        sO = (0, kO.useCallback)((() => {
          const OO = wO.current;
          OO && cO(function(OO, yO, EO) {
            var kO;
            const {
              innerWidth: LO,
              innerHeight: zO
            } = window, nO = OO.offsetWidth, dO = OO.offsetHeight, BO = Math.max(Zy()[0], wE), HO = [];
            for (const VO of [BO, .2 * zO, .5 * zO - dO / 2, .33 * zO])
              for (const OO of [.5, .3, .7]) HO.push({
                left: Math.max(0, Math.min(LO - nO - wE, Math.max(wE, LO * OO - nO / 2))),
                top: VO
              });
            const QO = HO.map((OO => ({
                left: OO.left - wE,
                top: OO.top - wE,
                right: OO.left + nO + wE,
                bottom: OO.top + dO + wE
              }))),
              hO = My(yO, EO);
            return HO[(0, lO.D)(QO, hO, {
              avoid: EO && null !== (kO = yO[EO]) && void 0 !== kO ? kO : null
            })]
          }(OO, JO.current, vO.current))
        }), []),
        oO = (0, kO.useCallback)(((OO, yO, EO) => {
          fO(yO), ZO(EO), JO.current = OO, sO()
        }), [sO, ZO]);
      return (0, kO.useLayoutEffect)(sO, [hO.selected, sO]), (0, pO.createPortal)((0, DO.jsxs)("div", {
        ref: tO,
        className: "HudFullScreenEditor",
        children: [(0, DO.jsx)(tE, {
          ...hO,
          maxHeight: window.innerHeight,
          fill: !0,
          onMeasured: oO,
          onReady: RO,
          lockable: dO
        }), (0, DO.jsxs)(jO.b, {
          level: 2,
          surface: "hud",
          ref: wO,
          className: "HudFullScreenToolbar",
          style: null === KO ? void 0 : {
            left: KO.left,
            top: KO.top,
            transform: "none"
          },
          children: [(0, DO.jsx)("div", {
            ref: bO,
            className: "HudFullScreenControls",
            children: (0, DO.jsx)(Qy, {
              selected: gO,
              layout: hO.layout.hudLayouts[hO.orientation],
              actionButtons: hO.actionButtons,
              keyNames: hO.keyNames,
              overlaps: FO,
              scaleCaps: GO,
              onScale: yO,
              onHidden: EO,
              onReset: LO,
              locked: zO,
              lockable: dO,
              onLocked: BO,
              joystickFixed: hO.joystickFixed
            })
          }), (0, DO.jsx)(QO.d, {
            className: "HudFullScreenDone",
            onClick: HO,
            padDefaultFocus: !0,
            children: VO("hudLayout:done")
          })]
        })]
      }), document.body)
    }
    var UE = EO(11893);
    const RE = [{
        colour: EO(4139).c,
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
      KE = 250;

    function cE(OO) {
      let {
        colour: yO,
        previewApi: EO
      } = OO;
      const {
        t: zO
      } = (0, nO.B)(), [dO, BO] = (0, kO.useState)(null), HO = (0, kO.useRef)(null), QO = (0, kO.useRef)(), hO = (0, kO.useRef)(!1), VO = (0, kO.useCallback)((() => {
        clearTimeout(QO.current), null !== HO.current && ((0, bO.U)(HO.current), HO.current = null)
      }), []);
      return (0, kO.useEffect)((() => VO), [VO]), (0, DO.jsx)(UE.b, {
        label: zO("hudLayout:keyColour"),
        value: null !== dO && void 0 !== dO ? dO : yO,
        swatches: RE.map((OO => ({
          colour: OO.colour,
          label: zO(`hudLayout:keyColour_${OO.name}`)
        }))),
        customLabel: zO("hudLayout:keyColourCustom"),
        onChange: OO => {
          var yO;
          HO.current = OO, BO(OO), null === (yO = EO.current) || void 0 === yO || yO.setKeyStyle({
            hudKeyColour: OO
          }), clearTimeout(QO.current), QO.current = setTimeout((() => {
            VO(), BO(null)
          }), KE), hO.current || (hO.current = !0, (0, LO.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: "colour"
          }))
        }
      })
    }
    const FE = EO(1238).b ? ".SettingsMenu" : ".SettingsMenuRight",
      fE = 150,
      GE = 1500;
    const ZE = OO => `${Math.round(100*OO)}%`;

    function vE(OO) {
      let {
        info: yO,
        tuple: EO,
        props: kO
      } = OO;
      const {
        t: LO
      } = (0, nO.B)();
      return (0, DO.jsx)(BO.i, {
        name: LO("hudLayout:size"),
        min: bO.n,
        max: bO.j,
        step: By,
        initValue: EO[2],
        disabled: kO.locked.has(yO.id),
        selectableMax: kO.scaleCaps[yO.id],
        cappedNote: LO("hudLayout:sizeCapped"),
        format: ZE,
        onChange: OO => {
          kO.onScalePreview(yO.id, OO)
        },
        onChangeComplete: OO => {
          kO.onScale(yO.id, OO)
        }
      })
    }

    function JE(OO) {
      const {
        t: yO
      } = (0, nO.B)(), {
        present: EO,
        elements: LO,
        selected: zO,
        onSelect: dO,
        onHidden: BO,
        onReset: HO,
        note: QO,
        actionButtons: hO,
        keyNames: tO,
        sizeBesidePreview: gO,
        locked: UO,
        lockable: fO,
        onLocked: GO
      } = OO, {
        rowIconsOpen: ZO,
        onRowIconsOpen: vO
      } = OO, JO = (0, kO.useRef)(null), pO = null !== zO && (ZO || !(0, bO.M)(zO));
      return (0, kO.useEffect)((() => {
        var OO;
        const yO = zO ? null === (OO = JO.current) || void 0 === OO ? void 0 : OO.querySelector(`[data-hud-row="${zO}"]`) : null;
        if (!yO) return;
        const EO = yO.closest(FE),
          kO = performance.now();
        let LO = null;
        const nO = () => {
            clearInterval(BO), null === EO || void 0 === EO || EO.removeEventListener("scroll", dO)
          },
          dO = () => {
            Yy() || nO()
          },
          BO = setInterval((() => {
            const OO = performance.now();
            OO - kO > GE ? nO() : Yy() ? LO = null : null === LO ? LO = OO : OO - LO >= fE && (nO(), function(OO) {
              var yO;
              const EO = OO.closest(FE),
                kO = null === (yO = OO.closest(".HudLayoutSettings")) || void 0 === yO ? void 0 : yO.querySelector(".HudLayoutPreviewBox");
              if (!EO || !kO) return;
              const LO = kO.getBoundingClientRect().bottom + 8,
                zO = EO.getBoundingClientRect().bottom - 8,
                nO = OO.getBoundingClientRect();
              nO.top < LO ? EO.scrollBy({
                top: nO.top - LO,
                behavior: "smooth"
              }) : nO.bottom > zO && EO.scrollBy({
                top: Math.min(nO.bottom - zO, nO.top - LO),
                behavior: "smooth"
              })
            }(yO))
          }), 50);
        return null === EO || void 0 === EO || EO.addEventListener("scroll", dO, {
          passive: !0
        }), nO
      }), [zO, pO]), (0, DO.jsx)("div", {
        ref: JO,
        className: "SettingBoxGroup HudElementList",
        children: wO.l.filter((OO => EO.has(OO.id) && (ZO || !(0, bO.M)(OO.id)))).map((EO => {
          const kO = (0, bO.A)(LO, EO.id),
            nO = (0, bO.u)(LO, EO.id),
            JO = EO.id === zO,
            pO = !gO,
            mO = QO(EO.id, JO);
          return (0, DO.jsxs)("div", {
            "data-hud-row": EO.id,
            className: VO()("SettingBox HudElementRow", {
              Open: JO,
              Hidden: nO,
              Child: void 0 !== EO.parent,
              Grandchild: (0, wO.p)(EO.id).length > 1
            }),
            children: [(0, DO.jsxs)("div", {
              className: "HudElementRowHead",
              children: [(0, DO.jsx)("button", {
                type: "button",
                className: "HudElementRowName",
                "aria-expanded": pO ? JO : void 0,
                onClick: () => {
                  dO(EO.id)
                },
                children: (0, DO.jsxs)("span", {
                  className: "HudElementRowLabel",
                  children: [(0, wO.r)(EO.id, hO, yO, tO), 1 !== kO[2] && !(JO && pO) && (0, DO.jsxs)(DO.Fragment, {
                    children: [" ", (0, DO.jsx)("span", {
                      className: "HudElementRowSize",
                      children: ZE(kO[2])
                    })]
                  }), pO && (0, DO.jsxs)(DO.Fragment, {
                    children: [" ", (0, DO.jsx)("span", {
                      className: "HudElementRowChevron",
                      children: "\u25be"
                    })]
                  })]
                })
              }), (0, DO.jsx)(cO, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: EO.id,
                actionButtons: hO,
                keyNames: tO,
                locked: UO.has(EO.id),
                lockable: fO(EO.id),
                onLocked: GO
              }), "menu" === EO.id && (0, DO.jsx)(FO, {
                className: "HudElementRowIcon",
                open: ZO,
                name: (0, wO.r)(EO.id, hO, yO, tO),
                onToggle: vO
              }), "menu" !== EO.id && (0, DO.jsx)(RO, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: EO.id,
                elements: LO,
                actionButtons: hO,
                keyNames: tO,
                onHidden: BO
              }), (0, DO.jsx)(KO, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                onlyWhenMoved: !0,
                locked: UO.has(EO.id),
                id: EO.id,
                elements: LO,
                actionButtons: hO,
                keyNames: tO,
                onReset: HO
              })]
            }), JO && pO && (0, DO.jsx)(vE, {
              info: EO,
              tuple: kO,
              props: OO
            }), mO && (0, DO.jsx)("div", {
              className: "HudElementNote",
              children: mO
            })]
          }, EO.id)
        }))
      })
    }
    const pE = 130,
      mE = 190,
      jE = 12;

    function sE(OO) {
      let {
        preview: yO,
        quick: EO,
        onFullScreen: LO,
        resting: zO,
        onSidePanel: dO
      } = OO;
      const {
        t: BO
      } = (0, nO.B)(), HO = VE(), hO = (0, kO.useRef)(null), {
        width: VO
      } = (0, iO.b)(hO), tO = Math.floor(HO.width * Math.min(1, yO.maxHeight / HO.height)), wO = VO - tO - jE, bO = wO >= pE, UO = VO > 0;
      (0, kO.useEffect)((() => {
        UO && dO(bO)
      }), [UO, bO, dO]);
      const RO = (0, lO.M)(bO ? tO : VO, HO.width, HO.height, yO.maxHeight),
        KO = zO ? (0, DO.jsx)("div", {
          className: "HudPreviewResting",
          style: {
            height: HO.height * RO
          }
        }) : (0, DO.jsx)(tE, {
          ...yO
        }),
        cO = OO => (0, DO.jsxs)(QO.X, {
          className: "HudLayoutFullScreenButton",
          ariaLabel: BO("hudLayout:fullScreen"),
          analyticsClick: {
            id: "hud_layout.full_screen"
          },
          onClick: LO,
          children: [(0, DO.jsx)(gO.c, {
            name: "expand"
          }), OO && (0, DO.jsx)("span", {
            children: BO("hudLayout:fullScreen")
          })]
        });
      return (0, DO.jsxs)("div", {
        ref: hO,
        className: "SettingBox HudLayoutPreviewBox",
        children: [VO > 0 && bO && (0, DO.jsxs)("div", {
          className: "HudLayoutPreviewRow",
          children: [(0, DO.jsx)("div", {
            style: {
              width: tO
            },
            children: KO
          }), (0, DO.jsx)("div", {
            className: "HudLayoutSidePanel",
            children: (0, DO.jsx)(Qy, {
              selected: yO.selected,
              ...EO,
              joystickFixed: yO.joystickFixed,
              extra: cO(!yO.selected || wO >= mE + 88)
            })
          })]
        }), VO > 0 && !bO && (0, DO.jsxs)(DO.Fragment, {
          children: [KO, (0, DO.jsx)("div", {
            className: "HudLayoutCornerButton",
            children: cO(!1)
          })]
        })]
      })
    }
    var oE = EO(4182),
      iE = EO(6398);
    const lE = 2,
      TE = OO => {
        const yO = qO.l * ("sides" === OO ? window.innerWidth : window.innerHeight);
        return Math.min(64, Math.floor(yO / lE) * lE)
      };

    function uE(OO, yO, EO) {
      const [kO, LO, zO, nO] = OO;
      return "sides" === yO ? [kO, EO, zO, EO] : [EO, LO, EO, nO]
    }
    const qE = [null, null, null, null],
      xE = OO => `${OO}px`;

    function NE(OO) {
      let {
        safe: yO,
        onPreview: EO,
        onCommit: zO
      } = OO;
      const {
        t: dO
      } = (0, nO.B)(), HO = (0, qO.x)(null !== yO && void 0 !== yO ? yO : qE, window.innerWidth, window.innerHeight, vy(document).map(Math.round)), hO = (0, kO.useRef)(null !== yO && void 0 !== yO ? yO : qE);
      hO.current = null !== yO && void 0 !== yO ? yO : qE;
      const VO = OO => {
        const yO = Math.min(TE(OO), "sides" === OO ? Math.max(HO[1], HO[3]) : Math.max(HO[0], HO[2]));
        return (0, DO.jsx)(BO.i, {
          name: dO("sides" === OO ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
          min: 0,
          max: TE(OO),
          step: lE,
          initValue: yO,
          format: xE,
          onChange: yO => {
            EO(uE(hO.current, OO, yO))
          },
          onChangeComplete: kO => {
            if (kO === yO) return void EO(hO.current);
            const nO = uE(hO.current, OO, kO);
            hO.current = nO, zO(nO), (0, LO.reportAnalyticsClick)({
              id: "hud_layout.safe_zone",
              value: OO
            })
          }
        })
      };
      return (0, DO.jsxs)("div", {
        className: "SettingBoxGroup HudSafeZone",
        children: [(0, DO.jsxs)("div", {
          className: "SettingBox HudSafeZoneHeader",
          children: [(0, DO.jsx)("div", {
            children: dO("hudLayout:safeZone")
          }), (0, DO.jsx)(QO.X, {
            active: null === yO,
            pressed: null === yO,
            onClick: () => {
              zO(null)
            },
            children: dO("hudLayout:safeZoneAuto")
          })]
        }), VO("sides"), VO("ends")]
      })
    }
    const IE = {
      cluster: "hudLayout:clusterNote",
      inventory: "hudLayout:inventoryNote",
      menu: "hudLayout:menuNote",
      sprint: "hudLayout:sprintNote",
      effects: "hudLayout:effectsNote",
      zoom: "hudLayout:zoomNote",
      drop: "hudLayout:dropNote"
    };

    function YE() {
      let {
        legacyRow: OO = null
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        t: yO
      } = (0, nO.B)(), EO = (0, bO.db)(), {
        clientEscMenuOptions: HO
      } = (0, zO.r)(["clientEscMenuOptions"]), hO = (0, oE.i)(), VO = EO.hudLayouts[hO], [tO, gO] = (0, kO.useState)(null), {
        rowIconsOpen: UO,
        onRowIconsOpen: RO,
        select: KO
      } = function(OO, yO) {
        const [EO, LO] = (0, kO.useState)((() => bO.E.some((yO => void 0 !== OO.hudElements[yO] || OO.hudLocked.includes(yO))))), zO = (0, kO.useCallback)((OO => {
          yO(OO), (0, bO.M)(OO) && LO(!0)
        }), [yO]);
        return {
          rowIconsOpen: EO,
          onRowIconsOpen: LO,
          select: zO
        }
      }(VO, gO), [cO, FO] = (0, kO.useState)([]), [fO, GO] = (0, kO.useState)(null), [ZO, pO] = dy(), mO = (0, kO.useCallback)(((OO, yO, EO) => {
        FO(yO), pO(EO);
        const kO = Object.keys(OO);
        GO((OO => (null === OO || void 0 === OO ? void 0 : OO.size) === kO.length && kO.every((yO => OO.has(yO))) ? OO : new Set(kO)))
      }), [pO]), {
        gameState: jO
      } = (0, zO.r)(["gameState"]), [sO] = (0, kO.useState)((() => "inGame" === jO ? (0, YO.A)(document, OO) : YO.c)), oO = (0, kO.useRef)(null), iO = (0, kO.useRef)(null), lO = function(OO) {
        const [yO, EO] = (0, kO.useState)((() => .4 * window.innerHeight));
        return (0, kO.useLayoutEffect)((() => {
          var yO;
          const kO = null === (yO = OO.current) || void 0 === yO ? void 0 : yO.closest(FE);
          if (!kO) return;
          const LO = () => {
            const OO = kO.clientHeight < XE ? .4 : .5;
            EO(Math.max(80, kO.clientHeight * OO - 24))
          };
          LO();
          const zO = new ResizeObserver(LO);
          return zO.observe(kO), () => {
            zO.disconnect()
          }
        }), [OO]), yO
      }(iO), TO = (0, iE.q)(HO.joystickMode), qO = HO.touchActionButtons, xO = (0, kO.useMemo)((() => (0, YO.x)(sO, qO)), [sO, qO]), NO = (0, kO.useMemo)((() => new Set((0, YO.t)(sO, qO).map((OO => YO.g[OO])))), [sO, qO]);
      (0, kO.useEffect)((() => {
        (0, LO.reportAnalyticsClick)({
          id: "hud_layout.open"
        })
      }), []);
      const [IO, XO] = (0, kO.useState)(!1), [aO, CO] = (0, kO.useState)(!1), PO = (0, kO.useRef)(null);
      (0, gE.d)(PO, !aO);
      const [rO, WO] = (0, kO.useState)(!1), AO = (0, kO.useCallback)((() => {
        WO(!1)
      }), []), eO = (0, kO.useMemo)((() => new Set(VO.hudLocked)), [VO.hudLocked]), SO = OO => {
        var yO, EO;
        const kO = (0, bO.q)(),
          LO = OO(kO);
        (0, bO.Y)(null !== (yO = null === (EO = oO.current) || void 0 === EO ? void 0 : EO.keepLocks(kO, LO)) && void 0 !== yO ? yO : LO)
      }, MO = (OO, yO) => {
        SO((EO => (0, bO.fb)(EO, hO, OO, yO)))
      }, Oy = (OO, yO, EO) => {
        MO(OO, {
          dx: yO,
          dy: EO
        }), (0, LO.reportAnalyticsClick)({
          id: "hud_layout.edit",
          value: `move:${OO}`
        })
      }, yy = (OO, yO) => {
        SO((EO => (0, bO.ib)(EO, hO, OO, yO)))
      }, Ey = OO => ("joystick" !== OO || TO) && !(0, uO.y)(OO, VO.hudElements[OO]), ky = OO => ("joystick" !== OO || TO) && !eO.has(OO), Ly = new Set(wO.l.map((OO => OO.id)).filter((OO => {
        const yO = null !== sO.legacyRow && (0, bO.M)(OO) && !sO.legacyRow.rowIcons.includes(OO) || bO.v[OO].hiddenByDefault && !(0, YO.s)(sO, OO);
        return null === fO || fO.has(OO) || (0, bO.u)(VO.hudElements, OO) && !yO
      }))), zy = {
        present: Ly,
        actionButtons: qO,
        keyNames: xO,
        scaleCaps: ZO,
        sizeBesidePreview: IO,
        elements: VO.hudElements,
        selected: tO,
        onSelect: KO,
        rowIconsOpen: UO,
        onRowIconsOpen: RO,
        onScalePreview: (OO, yO) => {
          var EO;
          null === (EO = oO.current) || void 0 === EO || EO.setScale(OO, yO)
        },
        onScale: (OO, yO) => {
          MO(OO, {
            scale: yO
          }), (0, LO.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `size:${OO}`
          })
        },
        onHidden: (OO, yO) => {
          MO(OO, {
            hidden: yO
          }), (0, LO.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `${yO?"hide":"show"}:${OO}`
          })
        },
        onReset: OO => {
          MO(OO, bO.e)
        },
        locked: eO,
        lockable: Ey,
        onLocked: yy,
        note: (OO, EO) => {
          const kO = EO && cO.length > 0 ? yO("hudLayout:overlapsNote", {
            names: (0, wO.q)(cO, qO, yO, xO)
          }) : null;
          if (EO && vO(OO, TO)) return (0, DO.jsxs)(DO.Fragment, {
            children: [kO && (0, DO.jsx)("span", {
              children: kO
            }), (0, DO.jsx)("span", {
              children: yO("hudLayout:floatingJoystickNote")
            }), !IO && (0, DO.jsx)(JO, {})]
          });
          if (kO) return kO;
          const LO = EO && eO.has(OO) ? yO("hudLayout:lockedNote") : null,
            zO = EO && NO.has(OO) ? yO("hudLayout:contextSlotNote") : null;
          if (LO || zO) return (0, DO.jsxs)(DO.Fragment, {
            children: [LO && (0, DO.jsx)("span", {
              children: LO
            }), zO && (0, DO.jsx)("span", {
              children: zO
            })]
          });
          if (EO && (0, uO.y)(OO, VO.hudElements[OO]) && ky(OO)) return yO("hudLayout:rowIconNote");
          const nO = IE[OO];
          return EO && nO ? yO(nO) : (0, wO.v)(OO) && (0, bO.u)(VO.hudElements, OO) ? yO("hudLayout:inventoryHiddenNote", {
            name: (0, wO.r)(OO, qO, yO, xO)
          }) : null
        }
      };
      return (0, DO.jsxs)("div", {
        ref: iO,
        className: "HudLayoutSettings",
        children: [(0, DO.jsxs)("div", {
          ref: PO,
          className: "HudLayoutBody",
          children: [(0, DO.jsx)("div", {
            className: "HudLayoutOrientation",
            children: yO("landscape" === hO ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
          }), (0, DO.jsx)(sE, {
            preview: {
              layout: EO,
              orientation: hO,
              selected: tO,
              onSelect: KO,
              onMove: Oy,
              canMove: ky,
              actionButtons: qO,
              joystickFixed: TO,
              presence: sO,
              keyNames: xO,
              maxHeight: lO,
              apiRef: oO,
              onMeasured: mO,
              onReady: CO,
              lockable: Ey
            },
            quick: {
              layout: VO,
              actionButtons: qO,
              keyNames: xO,
              scaleCaps: ZO,
              overlaps: cO,
              onScale: zy.onScale,
              onHidden: zy.onHidden,
              onReset: zy.onReset,
              locked: eO,
              lockable: Ey,
              onLocked: yy
            },
            onFullScreen: () => {
              WO(!0)
            },
            resting: rO,
            onSidePanel: XO
          }), rO && (0, DO.jsx)(DE, {
            layout: EO,
            orientation: hO,
            selected: tO,
            onSelect: KO,
            onMove: Oy,
            canMove: ky,
            actionButtons: qO,
            joystickFixed: TO,
            presence: sO,
            keyNames: xO,
            onScale: zy.onScale,
            onHidden: zy.onHidden,
            onReset: zy.onReset,
            locked: eO,
            lockable: Ey,
            onLocked: yy,
            apiRef: oO,
            onClose: AO
          }), (0, DO.jsx)(NE, {
            safe: VO.hudSafe,
            onCommit: OO => {
              SO((yO => (0, bO.kb)(yO, hO, OO)))
            },
            onPreview: OO => {
              var yO;
              null === (yO = oO.current) || void 0 === yO || yO.setSafe(OO)
            }
          }), (0, DO.jsx)(BO.d, {
            label: yO("hudLayout:snapCentre"),
            checked: EO.hudSnapCentre,
            onClick: OO => {
              (0, bO.X)(OO)
            },
            circleInfoText: yO("hudLayout:snapCentreInfo")
          }), (0, DO.jsx)(JE, {
            ...zy
          }), (0, DO.jsx)(BO.e, {
            label: yO("hudLayout:shape"),
            options: bO.F.map((OO => ({
              value: OO,
              label: yO(`hudLayout:shape_${OO}`)
            }))),
            value: EO.hudShape,
            onChange: OO => {
              SO((yO => ({
                ...yO,
                hudShape: OO
              }))), (0, LO.reportAnalyticsClick)({
                id: "hud_layout.shape",
                value: OO
              })
            }
          }), (0, DO.jsx)(BO.i, {
            name: yO("hudLayout:opacity"),
            min: bO.f,
            max: 1,
            step: .05,
            initValue: EO.hudKeyOpacity,
            format: OO => `${Math.round(100*OO)}%`,
            circleInfoText: yO("hudLayout:opacityInfo"),
            onChange: OO => {
              var yO;
              null === (yO = oO.current) || void 0 === yO || yO.setKeyStyle({
                hudKeyOpacity: OO
              })
            },
            onChangeComplete: OO => {
              (0, bO.W)(OO), (0, LO.reportAnalyticsClick)({
                id: "hud_layout.edit",
                value: "opacity"
              })
            }
          }), (0, DO.jsx)(cE, {
            colour: EO.hudKeyColour,
            previewApi: oO
          })]
        }), (0, DO.jsx)(QO.N, {
          className: "HudLayoutResetAll",
          analyticsClick: {
            id: "hud_layout.reset_all"
          },
          onClick: () => {
            !async function() {
              const OO = dO.NotificationProvider.showPromptPopup({
                title: "hudLayout:resetAllTitle",
                subtitle: "hudLayout:resetAllSubtitle",
                confirmText: "hudLayout:resetAllConfirm",
                cancelText: "general:cancel",
                destructive: !0
              });
              !0 === await OO.getResult() && (0, bO.Q)()
            }()
          },
          children: yO("hudLayout:resetAll")
        })]
      })
    }
    const XE = 350;

    function aE(OO) {
      let {
        Editor: yO = YE
      } = OO;
      const {
        t: EO
      } = (0, nO.B)(), [LO, zO] = (0, kO.useState)(!1), dO = (0, kO.useRef)(null);
      return (0, kO.useEffect)((() => {
        var OO;
        LO && (null === (OO = dO.current) || void 0 === OO || OO.scrollIntoView({
          block: "start",
          behavior: "smooth"
        }))
      }), [LO]), (0, DO.jsxs)("div", {
        className: "HudLayoutSection",
        children: [(0, DO.jsx)(HO.e, {
          ref: dO,
          icon: "arrows-up-down-left-right",
          title: EO("hudLayout:title"),
          sub: EO("hudLayout:entrySub"),
          expanded: LO,
          onClick: () => {
            zO(!LO)
          }
        }), LO && (0, DO.jsx)(yO, {})]
      })
    }
  },
  11540: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => DO,
      i: () => bO,
      m: () => QO,
      o: () => UO,
      p: () => RO,
      s: () => VO
    });
    var kO = EO(2070),
      LO = EO(2167);
    const zO = OO => OO >= 56320 && OO <= 57343,
      nO = OO => OO >= 55296 && OO <= 56319,
      dO = (OO, yO) => yO >= 2 && zO(OO.charCodeAt(yO - 1)) && nO(OO.charCodeAt(yO - 2)) ? yO - 2 : Math.max(0, yO - 1),
      BO = (OO, yO) => {
        let EO;
        var kO, LO;
        return EO = OO.start !== OO.end ? yO < 0 ? OO.start : OO.end : yO < 0 ? dO(OO.value, OO.start) : (kO = OO.value, (LO = OO.start) + 1 < kO.length && nO(kO.charCodeAt(LO)) && zO(kO.charCodeAt(LO + 1)) ? LO + 2 : Math.min(kO.length, LO + 1)), {
          value: OO.value,
          start: EO,
          end: EO
        }
      },
      HO = ["text", "search", "url", "email", "tel", "password", "number"],
      QO = OO => !(!(0, LO.f)(OO) || OO.isContentEditable || OO.hasAttribute("data-pad-no-osk")) && (OO instanceof HTMLTextAreaElement || OO instanceof HTMLInputElement && HO.includes(OO.type)),
      hO = OO => null !== OO.selectionStart,
      VO = OO => {
        var yO, EO;
        const {
          value: kO
        } = OO;
        return {
          value: kO,
          start: null !== (yO = OO.selectionStart) && void 0 !== yO ? yO : kO.length,
          end: null !== (EO = OO.selectionEnd) && void 0 !== EO ? EO : kO.length
        }
      },
      tO = (OO, yO, EO) => {
        if (OO.readOnly) return;
        const LO = OO instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(LO, "value").set.call(OO, yO.value), hO(OO) && OO.setSelectionRange(yO.start, yO.end), (0, kO.e)(OO, new InputEvent("input", {
          bubbles: !0,
          inputType: EO
        }))
      };
    let gO = !1;
    const wO = (OO, yO) => !!document.execCommand(OO, !1, yO) || (gO || (gO = !0, console.warn(`execCommand("${OO}") failed; the on-screen keyboard is setting the value directly`)), !1),
      bO = (OO, yO) => {
        wO("insertText", yO) || tO(OO, function(OO, yO) {
          let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
          const kO = OO.value.slice(0, OO.start),
            LO = OO.value.slice(OO.end);
          let zO = EO < 0 ? yO.length : Math.max(0, EO - kO.length - LO.length);
          zO > 0 && zO < yO.length && nO(yO.charCodeAt(zO - 1)) && zO--;
          const dO = yO.slice(0, zO),
            BO = kO.length + dO.length;
          return {
            value: kO + dO + LO,
            start: BO,
            end: BO
          }
        }(VO(OO), yO, OO.maxLength), "insertText")
      },
      DO = OO => {
        wO("delete") || tO(OO, (OO => {
          const yO = OO.start === OO.end ? dO(OO.value, OO.start) : OO.start;
          return {
            value: OO.value.slice(0, yO) + OO.value.slice(OO.end),
            start: yO,
            end: yO
          }
        })(VO(OO)), "deleteContentBackward")
      },
      UO = (OO, yO) => {
        if (!hO(OO)) return;
        const EO = BO(VO(OO), yO);
        OO.setSelectionRange(EO.start, EO.end)
      },
      RO = OO => {
        hO(OO) && 0 === OO.selectionStart && 0 === OO.selectionEnd && OO.setSelectionRange(OO.value.length, OO.value.length)
      }
  },
  11756: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => BO
    });
    var kO = EO(21),
      LO = EO(2772),
      zO = EO(1631),
      nO = EO(1693),
      dO = EO(6191);
    const BO = async () => {
      if ((0, nO.k)()) {
        if (!0 !== await zO.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            destructive: !0
          }).getResult() || "inGame" !== kO.e.get("gameState")) return
      }
      const OO = await (0, dO.e)();
      "stay" !== OO && "inGame" === kO.e.get("gameState") && ("save" === OO && (0, dO.m)(), (0, LO.c)())
    }
  },
  11763: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => BO,
      e: () => zO,
      g: () => nO,
      j: () => LO,
      n: () => dO
    });
    var kO = EO(2470);
    const LO = "controllerPadShopOpen",
      zO = OO => kO.p.includes(OO),
      nO = OO => Object.values(OO).some((OO => !1 !== OO.canBuy && !OO.isRewardedAd)),
      dO = (OO, yO, EO) => {
        var kO, LO, nO, dO;
        const BO = OO.filter((OO => !zO(OO))),
          HO = null !== yO && OO.includes(yO) ? yO : null;
        return null !== HO && !zO(HO) && EO(HO) ? HO : null !== (kO = null !== (LO = null !== (nO = null !== (dO = BO.find(EO)) && void 0 !== dO ? dO : BO[0]) && void 0 !== nO ? nO : HO) && void 0 !== LO ? LO : OO[0]) && void 0 !== kO ? kO : null
      },
      BO = OO => OO.userInput || OO.isRewardedAd || "boolean" === typeof OO.isSelected ? null : JSON.stringify([OO.image, OO.cost, OO.currency, OO.amount, OO.customTitle, OO.buyButtonText, OO.description, OO.canBuy])
  },
  11784: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => HO,
      c: () => QO
    });
    var kO = EO(58),
      LO = EO(1759),
      zO = EO(2428),
      nO = EO(1710),
      dO = EO(1741),
      BO = EO(1265);
    const HO = () => {
        const OO = (0, nO.t)();
        if ((0, kO.useEffect)((() => {
            (0, nO.l)()
          }), []), !OO) return null;
        const {
          ControllerCategory: yO
        } = OO;
        return (0, BO.jsx)(dO.b, {
          children: (0, BO.jsx)(yO, {})
        })
      },
      QO = () => {
        var OO;
        const yO = (0, nO.t)(),
          [, EO] = (0, kO.useReducer)((OO => OO + 1), 0);
        return (0, LO.g)(zO.c, EO), null !== (OO = null === yO || void 0 === yO ? void 0 : yO.hasActivePad()) && void 0 !== OO && OO
      }
  },
  11534: (OO, yO, EO) => {
    EO.d(yO, {
      B: () => vO,
      E: () => FO,
      H: () => fO,
      K: () => bO,
      L: () => BO,
      M: () => QO,
      b: () => DO,
      d: () => ZO,
      f: () => cO,
      j: () => KO,
      n: () => gO,
      q: () => wO,
      s: () => VO,
      u: () => tO,
      x: () => GO,
      z: () => HO
    });
    var kO = EO(24),
      LO = EO(2070),
      zO = EO(11537),
      nO = EO(11540),
      dO = EO(2937);
    const BO = OO => (0, nO.m)(OO),
      HO = OO => {
        const yO = OO.getBoundingClientRect();
        return {
          x: yO.left + yO.width / 2,
          y: yO.top + yO.height / 2
        }
      },
      QO = (OO, yO, EO) => ({
        bubbles: !0,
        cancelable: !0,
        composed: !0,
        view: window,
        clientX: OO.x,
        clientY: OO.y,
        screenX: OO.x,
        screenY: OO.y,
        button: yO,
        buttons: EO,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: !0
      }),
      hO = (OO, yO) => {
        (0, LO.e)(OO, yO)
      },
      VO = function(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const kO = 0 === EO ? 1 : 2;
        hO(OO, new PointerEvent("pointerdown", QO(yO, EO, kO))), hO(OO, new MouseEvent("mousedown", QO(yO, EO, kO)))
      },
      tO = function(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        hO(OO, new PointerEvent("pointerup", QO(yO, EO, 0))), hO(OO, new MouseEvent("mouseup", QO(yO, EO, 0)))
      },
      gO = function(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        VO(OO, yO, EO), tO(OO, yO, EO), hO(OO, 0 === EO ? new MouseEvent("click", QO(yO, 0, 0)) : new MouseEvent("contextmenu", QO(yO, 2, 0)))
      },
      wO = function(OO, yO, EO) {
        let {
          leaveBelow: kO = null,
          enterBelow: LO = null
        } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        if (OO !== yO) {
          if (null !== OO && void 0 !== OO && OO.isConnected) {
            const LO = {
              ...QO(EO, 0, 0),
              relatedTarget: yO
            };
            hO(OO, new PointerEvent("pointerout", LO)), hO(OO, new MouseEvent("mouseout", LO));
            const zO = OO => !!yO && OO.contains(yO) || !!kO && OO.contains(kO);
            for (let yO = OO; yO && !zO(yO); yO = yO.parentElement) hO(yO, new PointerEvent("pointerleave", {
              ...LO,
              bubbles: !1
            })), hO(yO, new MouseEvent("mouseleave", {
              ...LO,
              bubbles: !1
            }))
          }
          if (yO) {
            const kO = {
              ...QO(EO, 0, 0),
              relatedTarget: OO
            };
            hO(yO, new PointerEvent("pointerover", kO)), hO(yO, new MouseEvent("mouseover", kO));
            const zO = [],
              nO = yO => !(null === OO || void 0 === OO || !OO.isConnected) && yO.contains(OO) || !!LO && yO.contains(LO);
            for (let OO = yO; OO && !nO(OO); OO = OO.parentElement) zO.push(OO);
            for (const OO of zO.reverse()) hO(OO, new PointerEvent("pointerenter", {
              ...kO,
              bubbles: !1
            })), hO(OO, new MouseEvent("mouseenter", {
              ...kO,
              bubbles: !1
            }));
            hO(yO, new PointerEvent("pointermove", QO(EO, 0, 0))), hO(yO, new MouseEvent("mousemove", QO(EO, 0, 0)))
          }
        } else yO && (hO(yO, new PointerEvent("pointermove", QO(EO, 0, 0))), hO(yO, new MouseEvent("mousemove", QO(EO, 0, 0))))
      },
      bO = OO => {
        kO.l.Bh(zO.f, OO)
      },
      DO = OO => {
        if (BO(OO)) return void bO(OO);
        const yO = OO.hasAttribute("data-pad-focusable") ? OO.querySelector("a[href]") : null,
          EO = null !== yO && void 0 !== yO ? yO : OO;
        gO(EO, HO(EO))
      },
      UO = ".Dropdown-root.is-open",
      RO = OO => {
        const yO = OO.querySelector(".Dropdown-control");
        return DO(yO), yO
      },
      KO = OO => {
        var yO;
        const EO = null !== (yO = OO.closest(UO)) && void 0 !== yO ? yO : OO.querySelector(UO);
        return EO ? RO(EO) : null
      },
      cO = OO => {
        for (const yO of document.querySelectorAll(UO)) yO.contains(OO) || RO(yO)
      },
      FO = OO => null !== OO.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
      fO = OO => {
        const yO = OO ? document.elementFromPoint(OO.x, OO.y) : null;
        return !(null === yO || void 0 === yO || !yO.closest("[data-pad-repeat]"))
      },
      GO = OO => {
        var yO;
        return null !== (yO = [...OO.querySelectorAll("[data-pad-back]")].find(dO.t)) && void 0 !== yO ? yO : null
      },
      ZO = OO => {
        const yO = GO(OO);
        return !!yO && (DO(yO), !0)
      },
      vO = OO => {
        var yO, EO, kO, LO;
        return null !== (yO = null !== (EO = null !== (kO = OO.getAttribute("data-pad-key")) && void 0 !== kO ? kO : OO.getAttribute("href")) && void 0 !== EO ? EO : null === (LO = OO.querySelector("a[href]")) || void 0 === LO ? void 0 : LO.getAttribute("href")) && void 0 !== yO ? yO : null
      }
  },
  9217: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => zO,
      c: () => nO
    });
    var kO = EO(58);
    const LO = new WeakMap,
      zO = OO => {
        var yO;
        const EO = OO.closest("[data-pad-slider]");
        return EO && null !== (yO = LO.get(EO)) && void 0 !== yO ? yO : null
      },
      nO = (OO, yO) => {
        const EO = (0, kO.useRef)(yO);
        EO.current = yO, (0, kO.useEffect)((() => {
          if (OO.current) return ((OO, yO) => (LO.set(OO, yO), () => {
            LO.get(OO) === yO && LO.delete(OO)
          }))(OO.current, {
            adjust: OO => {
              EO.current.adjust(OO)
            },
            setFraction: OO => {
              EO.current.setFraction(OO)
            },
            endDrag: () => {
              EO.current.endDrag()
            }
          })
        }), [OO])
      }
  },
  11779: () => {}
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);