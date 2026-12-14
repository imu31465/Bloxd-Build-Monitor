export const id = 184;
export const ids = [184];
export const modules = {
  12039: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => BY
    });
    var lY = bY(16),
      HY = bY(1517),
      vY = bY(9493),
      qY = bY(1418);

    function BY(YY) {
      let {
        note: QY
      } = YY;
      const {
        t: bY
      } = (0, HY.B)(), {
        clientEscMenuOptions: BY
      } = (0, lY.o)(["clientEscMenuOptions"]);
      return (0, qY.jsx)(vY.c, {
        label: bY("touchSettings:actionButtons"),
        checked: BY.touchActionButtons,
        onClick: YY => {
          lY.d.setClientEscMenuOptions({
            touchActionButtons: YY
          })
        },
        circleInfoText: bY("touchSettings:actionButtonsInfo"),
        note: QY
      })
    }
  },
  12027: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => dY,
      g: () => wY
    });
    bY(12031);
    var lY = bY(1517),
      HY = bY(64),
      vY = bY(2520),
      qY = bY(2525),
      BY = bY(1391),
      VY = bY.n(BY),
      yY = bY(1587),
      pY = bY(1900),
      ZY = bY(16),
      fY = bY(105),
      CY = bY(781),
      oY = bY(9493),
      FY = bY(4158),
      xY = bY(978),
      KY = bY(2528),
      eY = bY(2532),
      DY = bY(12034),
      GY = bY(12039),
      AY = bY(12042),
      LY = bY(12047),
      mY = bY(12054),
      PY = bY(12065),
      rY = bY(1418);

    function jY() {
      return (0, rY.jsxs)(rY.Fragment, {
        children: [(0, rY.jsx)(PY.c, {}), (0, rY.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, rY.jsx)(LY.e, {}), (0, rY.jsx)(AY.e, {}), (0, rY.jsx)(GY.c, {}), (0, rY.jsx)(mY.b, {})]
        })]
      })
    }
    var cY = bY(12153),
      hY = bY(6496);

    function wY() {
      const {
        t: YY
      } = (0, lY.B)(), {
        isTouchScreen: QY,
        clientEscMenuOptions: bY,
        gameState: qY
      } = (0, ZY.o)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), BY = (0, FY.k)("ezBridging"), VY = (0, FY.k)("ezTowering"), yY = "inGame" !== qY || !0 === BY, KY = (0, xY.f)(), eY = null !== KY && ("inGame" !== qY || !0 === VY), [, GY] = (0, HY.useReducer)((YY => YY + 1), 0), AY = (0, DY.g)(), [LY, mY] = (0, HY.useState)(hY.g);
      return (0, rY.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [AY && (0, rY.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, rY.jsx)("div", {
            children: YY("controller:settingsControlsNote")
          }), (0, rY.jsx)(pY.Y, {
            onClick: () => {
              ZY.d.set({
                openSettingsCategory: "controller"
              })
            },
            children: YY("controller:settingsOpenController")
          })]
        }), (0, fY.isTouchscreen)() && !(0, fY.isMobile)() && (0, rY.jsx)(oY.c, {
          label: YY("settingsMenu:useTouchControls"),
          checked: LY,
          onClick: YY => {
            (0, hY.d)(YY), mY(YY)
          }
        }), QY && (0, rY.jsx)(jY, {}), "mouseOnly" !== (0, CY.c)() && (0, rY.jsx)(oY.k, {
          name: YY("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: bY.touchscreenSensitivity,
          onChange: YY => {
            ZY.d.setClientEscMenuOptions({
              touchscreenSensitivity: YY
            })
          }
        }), !(0, fY.isMobile)() && (0, rY.jsx)(oY.k, {
          name: YY("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: bY.mouseSensitivity,
          onChange: YY => {
            ZY.d.setClientEscMenuOptions({
              mouseSensitivity: YY
            })
          }
        }), (0, rY.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [yY && (0, rY.jsx)(oY.c, {
            label: YY("settingsMenu:ezBridging"),
            checked: bY.ezBridging,
            onClick: YY => {
              ZY.d.setClientEscMenuOptions({
                ezBridging: YY
              })
            },
            circleInfoText: YY("settingsMenu:ezBridgingInfo")
          }), eY && (0, rY.jsx)(oY.c, {
            label: YY("settingsMenu:ezTowering"),
            checked: bY.ezTowering,
            onClick: YY => {
              ZY.d.setClientEscMenuOptions({
                ezTowering: YY
              })
            },
            circleInfoText: YY("jump" === KY ? "ezTowering:jumpInfo" : "settingsMenu:ezToweringInfo")
          }), (0, rY.jsx)(oY.c, {
            label: YY("settingsMenu:disableBunnyHopping"),
            checked: bY.disableBunnyHopping,
            onClick: YY => {
              ZY.d.setClientEscMenuOptions({
                disableBunnyHopping: YY
              })
            }
          }), (0, rY.jsx)(oY.c, {
            label: YY("settingsMenu:crouchToggle"),
            checked: bY.crouchIsToggle,
            onClick: YY => {
              ZY.d.setClientEscMenuOptions({
                crouchIsToggle: YY
              })
            },
            circleInfoText: YY("settingsMenu:crouchToggleInfo")
          }), (0, rY.jsx)(oY.c, {
            label: YY("settingsMenu:hideUiToggle"),
            checked: bY.hideUiIsToggle,
            onClick: YY => {
              ZY.d.setClientEscMenuOptions({
                hideUiIsToggle: YY
              })
            },
            circleInfoText: YY("settingsMenu:hideUiToggleInfo")
          })]
        }), (QY || AY) && (0, rY.jsx)(cY.e, {}), !(0, fY.isMobile)() && (0, rY.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, rY.jsx)("div", {
            className: "SliderText",
            children: YY("settingsMenu:keyBindings")
          }), vY.g.map((QY => (0, rY.jsx)(dY, {
            title: YY(QY.name.translationKey, QY.name.params),
            defaultOpen: vY.h.has(QY.id),
            children: QY.actions.map((YY => (0, rY.jsx)(gY, {
              noaAction: YY,
              forceUpdate: GY,
              clashesWith: QY.clashesWith,
              showPadGlyph: AY
            }, YY)))
          }, QY.name.translationKey))), (0, rY.jsx)(pY.R, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, vY.G)(), GY()
            },
            children: YY("controls:resetBindings")
          })]
        })]
      })
    }

    function dY(YY) {
      let {
        title: QY,
        defaultOpen: bY,
        children: lY
      } = YY;
      const [vY, qY] = (0, HY.useState)(bY);
      return (0, rY.jsxs)("div", {
        className: VY()("ControlsSection", {
          Collapsed: !vY
        }),
        children: [(0, rY.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            qY(!vY)
          },
          children: [(0, rY.jsx)("div", {
            className: "ControlsSectionTitle",
            children: QY
          }), (0, rY.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), vY && (0, rY.jsx)("div", {
          className: "ControlsSectionRows",
          children: lY
        })]
      })
    }

    function gY(YY) {
      let {
        noaAction: QY,
        forceUpdate: bY,
        clashesWith: BY,
        showPadGlyph: ZY
      } = YY;
      const {
        t: fY
      } = (0, lY.B)(), CY = (0, eY.e)(QY), [oY, FY] = (0, HY.useState)(!1), [xY, DY] = (0, HY.useState)("controls:clickToEnterNewBinding"), [GY, AY] = (0, HY.useState)(null), [LY, mY] = (0, HY.useState)(null), PY = (0, HY.useRef)(null);
      (0, HY.useEffect)((() => {
        oY && PY.current && PY.current.focus()
      }), [oY]);
      const jY = vY.v[QY].filter((YY => qY.j[YY]));
      let cY = null;
      const hY = [],
        wY = BY.flatMap((YY => {
          var QY, bY;
          return null !== (QY = null === (bY = vY.g.find((QY => QY.id === YY))) || void 0 === bY ? void 0 : bY.actions) && void 0 !== QY ? QY : []
        }));
      for (const lY of wY) {
        if (lY === QY) continue;
        const YY = vY.v[lY];
        for (const QY of YY) jY.includes(QY) && hY.push(fY(vY.x[lY].translationKey, vY.x[lY].params))
      }
      hY.length > 0 && (cY = fY("controls:sharedBindingsWarning") + " ", cY += hY.join(", "));
      const dY = () => {
          FY(!1), AY(null), DY("controls:clickToEnterNewBinding"), mY(null)
        },
        gY = () => "BindingInput_" + QY;
      return (0, rY.jsxs)(yY.c, {
        level: 3,
        surface: "panel",
        className: VY()("ControlRow", {
          WarningBorder: null !== cY
        }),
        children: [(0, rY.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, rY.jsxs)("div", {
            className: "ControlName",
            children: [fY(vY.x[QY].translationKey, vY.x[QY].params), ZY && CY && (0, rY.jsx)(KY.b, {
              glyph: CY,
              className: "ControlPadGlyph"
            })]
          }), (0, rY.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, rY.jsxs)("div", {
              className: "ControlBindingsList",
              children: [jY.map((YY => (0, rY.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, rY.jsx)("div", {
                  children: (0, vY.l)(YY)
                }), (0, rY.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const lY = (0, vY.B)(QY, YY);
                    lY.isError() ? mY(lY.asError().message) : mY(null), bY()
                  },
                  children: "\xd7"
                })]
              }, YY))), !oY && (0, rY.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                onClick: () => {
                  FY(!0), mY(null)
                },
                children: (0, rY.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), oY && (0, rY.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, rY.jsxs)("div", {
                className: "InputContainer",
                children: [(0, rY.jsx)("div", {
                  className: "InputOverlay",
                  children: GY ? (0, vY.l)(GY) : (0, rY.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: fY(xY)
                  })
                }), (0, rY.jsx)("input", {
                  ref: PY,
                  id: gY(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: YY => {
                    if ("Escape" === YY.code) return dY(), YY.preventDefault(), void YY.stopPropagation();
                    const QY = YY.code;
                    qY.e.includes(QY) ? (mY(null), AY(QY)) : (mY("controls:keyIsReserved"), AY(null)), YY.preventDefault(), YY.stopPropagation()
                  },
                  onMouseDown: YY => {
                    const QY = "Mouse" + (YY.button + 1);
                    document.activeElement && document.activeElement.id === gY() ? qY.e.includes(QY) ? (mY(null), AY(QY)) : (mY("controls:keyIsReserved"), AY(null)) : DY("controls:enterNewBinding"), YY.stopPropagation()
                  },
                  onBlur: () => {
                    DY("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, rY.jsx)(pY.e, {
                onPointerDown: YY => {
                  YY.preventDefault()
                },
                onClick: () => {
                  (0, vY.d)(QY, GY), bY(), dY()
                },
                className: "ControlBindingAddButton",
                disabled: null === GY,
                children: fY("general:add")
              }), (0, rY.jsx)("div", {
                className: "ControlBindingAddCancel",
                onClick: () => {
                  dY()
                },
                children: "\xd7"
              })]
            }), LY && (0, rY.jsx)("div", {
              className: "ControlBindingError",
              children: fY(LY)
            })]
          })]
        }), cY && (0, rY.jsx)("div", {
          className: "ControlRowWarning",
          children: cY
        })]
      })
    }
  },
  12074: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => qY
    });
    var lY = bY(64),
      HY = bY(1813),
      vY = bY(1418);
    const qY = (0, lY.forwardRef)((function(YY, QY) {
      let {
        icon: bY,
        title: lY,
        sub: qY,
        expanded: BY,
        onClick: VY
      } = YY;
      return (0, vY.jsxs)("button", {
        ref: QY,
        type: "button",
        className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
        "aria-expanded": BY,
        onClick: VY,
        children: [(0, vY.jsx)(HY.e, {
          name: bY,
          className: "FeaturedSettingsEntryIcon"
        }), (0, vY.jsxs)("span", {
          className: "FeaturedSettingsEntryText",
          children: [(0, vY.jsx)("span", {
            className: "FeaturedSettingsEntryTitle",
            children: lY
          }), (0, vY.jsx)("span", {
            className: "FeaturedSettingsEntrySub",
            children: qY
          })]
        }), (0, vY.jsx)("span", {
          className: "FeaturedSettingsEntryChevron",
          children: "\u25be"
        })]
      })
    }))
  },
  12042: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => yY
    });
    var lY = bY(438),
      HY = bY(16),
      vY = bY(1517),
      qY = bY(9493),
      BY = bY(1418);
    const VY = {
      floating: "settingsMenu:joystickFloating",
      fixed_shown: "settingsMenu:joystickFixed",
      fixed_hidden: "settingsMenu:joystickHidden"
    };

    function yY() {
      const {
        t: YY
      } = (0, vY.B)(), {
        joystickMode: QY,
        touchSpeedCurve: bY,
        autorun: yY,
        jumpLock: pY,
        touchEdgeGuard: ZY
      } = (0, HY.o)(["clientEscMenuOptions"]).clientEscMenuOptions;
      return (0, BY.jsxs)(BY.Fragment, {
        children: [(0, BY.jsx)(qY.g, {
          label: YY("settingsMenu:joystick"),
          options: lY.Ib.map((QY => ({
            value: QY,
            label: YY(VY[QY])
          }))),
          value: QY,
          onChange: YY => {
            HY.d.setClientEscMenuOptions({
              joystickMode: YY
            })
          },
          circleInfoText: YY("settingsMenu:joystickInfo")
        }), (0, BY.jsx)(qY.c, {
          label: YY("settingsMenu:preciseWalking"),
          checked: bY,
          onClick: YY => {
            HY.d.setClientEscMenuOptions({
              touchSpeedCurve: YY
            })
          },
          circleInfoText: YY("settingsMenu:preciseWalkingInfo")
        }), (0, BY.jsx)(qY.c, {
          label: YY("settingsMenu:autoRun"),
          checked: yY,
          onClick: YY => {
            HY.d.setClientEscMenuOptions({
              autorun: YY
            })
          },
          circleInfoText: YY("settingsMenu:autoRunInfo")
        }), (0, BY.jsx)(qY.c, {
          label: YY("settingsMenu:jumpLock"),
          checked: pY,
          onClick: YY => {
            HY.d.setClientEscMenuOptions({
              jumpLock: YY
            })
          },
          circleInfoText: YY("settingsMenu:jumpLockInfo")
        }), (0, BY.jsx)(qY.c, {
          label: YY("touchSettings:stopAtEdges"),
          checked: ZY,
          onClick: YY => {
            HY.d.setClientEscMenuOptions({
              touchEdgeGuard: YY
            })
          },
          circleInfoText: YY("touchSettings:stopAtEdgesInfo")
        })]
      })
    }
  },
  12153: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => oY
    });
    var lY = bY(446),
      HY = bY(64),
      vY = bY(11905),
      qY = bY(11903),
      BY = bY(1517),
      VY = bY(1813),
      yY = bY(1587),
      pY = bY(1900),
      ZY = bY(2213),
      fY = bY(12027),
      CY = bY(1418);

    function oY() {
      const {
        t: YY
      } = (0, BY.B)(), QY = (0, vY.j)(), bY = qY.e.filter((YY => void 0 !== QY[YY])).length;
      return (0, CY.jsx)("div", {
        className: "ControlsContainer QuickChatPhrasesSection",
        children: (0, CY.jsxs)(fY.d, {
          title: YY("quickChat:settingsTitle"),
          defaultOpen: !1,
          children: [qY.e.map(((YY, bY) => (0, CY.jsx)(FY, {
            phraseKey: YY,
            number: bY + 1,
            custom: QY[YY]
          }, YY))), bY > 1 && (0, CY.jsx)(pY.R, {
            className: "QuickChatPhrasesResetAll",
            onClick: vY.f,
            children: YY("quickChat:resetAll")
          })]
        })
      })
    }

    function FY(YY) {
      let {
        phraseKey: QY,
        number: bY,
        custom: qY
      } = YY;
      const {
        t: fY
      } = (0, BY.B)(), oY = fY(QY), FY = null !== qY && void 0 !== qY ? qY : oY, xY = (0, HY.useRef)(null);
      return (0, HY.useEffect)((() => {
        const YY = xY.current;
        return () => {
          var bY;
          YY && (null !== (bY = (0, vY.c)()[QY]) && void 0 !== bY ? bY : oY) === FY && (0, vY.i)(QY, YY.value, oY)
        }
      }), [QY, oY, FY]), (0, CY.jsxs)(yY.c, {
        level: 3,
        surface: "panel",
        className: "ControlRow QuickChatPhraseRow",
        children: [(0, CY.jsx)(ZY.b, {
          domRef: xY,
          className: "QuickChatPhraseInput",
          defaultValue: FY,
          maxLength: lY._c,
          ariaLabel: fY("quickChat:phraseNumber", {
            number: bY
          }),
          onEnter: () => {
            var YY;
            null === (YY = xY.current) || void 0 === YY || YY.blur()
          },
          onBlur: () => {
            var YY;
            const bY = xY.current;
            bY && ((0, vY.i)(QY, bY.value, oY), bY.value = null !== (YY = (0, vY.c)()[QY]) && void 0 !== YY ? YY : oY)
          }
        }, FY), (0, CY.jsx)(pY.Y, {
          className: "QuickChatPhraseReset",
          disabled: void 0 === qY,
          ariaLabel: fY("quickChat:resetPhrase", {
            number: bY
          }),
          onClick: () => {
            (0, vY.g)(QY)
          },
          children: (0, CY.jsx)(VY.e, {
            name: "rotate-left"
          })
        })]
      })
    }
  },
  12147: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => qY
    });
    var lY = bY(1391),
      HY = bY.n(lY),
      vY = bY(1418);

    function qY(YY) {
      let {
        label: QY,
        value: bY,
        swatches: lY,
        customLabel: qY,
        onChange: BY
      } = YY;
      const VY = !lY.some((YY => YY.colour === bY));
      return (0, vY.jsxs)("div", {
        className: "SettingBox SettingsColourRow",
        children: [(0, vY.jsx)("div", {
          className: "SliderText",
          children: QY
        }), (0, vY.jsxs)("div", {
          className: "SettingsSwatches",
          role: "radiogroup",
          "aria-label": QY,
          children: [lY.map((YY => (0, vY.jsx)("button", {
            type: "button",
            role: "radio",
            "aria-checked": YY.colour === bY,
            "aria-label": YY.label,
            "data-pad-focusable": !0,
            className: HY()("SettingsSwatch", {
              Selected: YY.colour === bY
            }),
            style: {
              background: YY.colour
            },
            onClick: () => {
              BY(YY.colour)
            }
          }, YY.colour))), (0, vY.jsx)("label", {
            className: HY()("SettingsSwatch SettingsSwatchCustom", {
              Selected: VY
            }),
            style: VY ? {
              background: bY
            } : void 0,
            title: qY,
            "data-pad-focusable": !0,
            children: (0, vY.jsx)("input", {
              type: "color",
              "aria-label": qY,
              value: bY,
              onChange: YY => {
                BY(YY.target.value)
              }
            })
          })]
        })]
      })
    }
  },
  9493: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => FY,
      g: () => AY,
      k: () => xY,
      o: () => GY
    });
    var lY = bY(64),
      HY = bY(9498),
      vY = bY(6488),
      qY = bY(1792),
      BY = bY(4846),
      VY = bY(1391),
      yY = bY.n(VY),
      pY = bY(1776),
      ZY = bY(2297),
      fY = bY(9484),
      CY = bY(9520),
      oY = bY(1418);

    function FY(YY) {
      let {
        label: QY,
        onClick: bY,
        checked: lY,
        circleInfoText: HY,
        className: BY,
        disabled: VY,
        note: pY
      } = YY;
      return (0, oY.jsxs)("div", {
        "aria-disabled": VY || void 0,
        "data-pad-focusable": !0,
        className: yY()("SettingBox CheckboxContainer", {
          [BY]: BY,
          SettingBoxDisabled: VY
        }),
        onClick: () => {
          VY || bY(!lY)
        },
        children: [(0, oY.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, oY.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, oY.jsx)(vY.c, {
              className: "SettingsCheckbox",
              checked: lY,
              disabled: VY,
              onChange: () => {}
            })
          }), (0, oY.jsxs)("div", {
            className: "CheckboxText",
            children: [QY, HY && (0, oY.jsx)("span", {
              onClick: YY => YY.stopPropagation(),
              children: (0, oY.jsx)(qY.d, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: HY
              })
            })]
          })]
        }), pY && (0, oY.jsx)("div", {
          className: "SettingNote",
          children: pY
        })]
      })
    }

    function xY(YY) {
      let {
        name: QY,
        onChange: bY,
        min: HY,
        max: vY,
        step: BY,
        initValue: VY,
        circleInfoText: pY,
        format: ZY,
        formatLabel: fY = ZY,
        className: CY,
        padStep: FY,
        disabled: xY = !1,
        selectableMax: KY,
        cappedNote: eY,
        cappedNoteOnPush: GY = !1,
        note: AY,
        onChangeComplete: LY,
        labelAction: mY
      } = YY;
      const [PY, rY] = (0, lY.useState)(VY), jY = (0, lY.useRef)(VY), [cY, hY] = (0, lY.useState)(!1);
      (0, lY.useEffect)((() => {
        VY !== jY.current && hY(!1), jY.current = VY, rY(VY)
      }), [VY]), (0, lY.useEffect)((() => {
        hY(!1)
      }), [KY]);
      const wY = void 0 !== KY && KY < vY,
        dY = wY ? {
          "--slider-selectable": (KY - HY) / (vY - HY)
        } : void 0,
        gY = wY && eY && (!GY || cY) ? eY : AY,
        zY = (0, oY.jsxs)("div", {
          className: "SliderText",
          children: [`${QY}: ${fY?fY(PY):PY}`, pY && (0, oY.jsx)(qY.d, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: pY
          })]
        });
      return (0, oY.jsxs)("div", {
        className: yY()("SettingBox SettingsSliderDiv", {
          [CY]: CY,
          SettingBoxDisabled: xY,
          SliderCapped: wY
        }),
        style: dY,
        children: [void 0 === mY && zY, void 0 !== mY && (0, oY.jsxs)("div", {
          className: "SliderHeader",
          children: [zY, mY]
        }), (0, oY.jsx)("div", {
          className: "SliderDiv",
          children: (0, oY.jsx)(DY, {
            value: PY,
            min: HY,
            max: vY,
            step: BY,
            onChange: YY => {
              if (wY && YY > KY && hY(!0), wY && YY >= KY && PY === KY) return;
              const QY = wY ? Math.min(YY, KY) : YY;
              wY && QY < KY && hY(!1), jY.current = QY, rY(QY), bY(QY)
            },
            onChangeComplete: LY && (() => {
              LY(jY.current)
            }),
            format: ZY,
            padStep: FY,
            disabled: xY
          })
        }), gY && (0, oY.jsx)("div", {
          className: "SettingNote",
          children: gY
        })]
      })
    }
    const KY = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function eY(YY) {
      var QY;
      return (null !== (QY = String(YY).split(".")[1]) && void 0 !== QY ? QY : "").length
    }

    function DY(YY) {
      let {
        value: QY,
        min: bY,
        max: vY,
        step: qY,
        onChange: BY,
        orientation: VY,
        reverse: yY,
        setIsChanging: pY,
        tooltip: ZY,
        labels: FY,
        handleLabel: xY,
        format: DY,
        onChangeStart: GY,
        onChangeComplete: AY,
        padStep: LY,
        disabled: mY = !1
      } = YY;
      const PY = (0, lY.useRef)(null),
        rY = (0, lY.useRef)(null);
      (0, lY.useLayoutEffect)((() => {
        var YY, QY, bY;
        const lY = null !== (YY = null === (QY = PY.current) || void 0 === QY ? void 0 : QY.querySelector(".rangeslider")) && void 0 !== YY ? YY : null;
        null === lY || void 0 === lY || lY.setAttribute("data-pad-slider", ""), null === lY || void 0 === lY || lY.setAttribute("data-pad-focusable", ""), null === lY || void 0 === lY || null === (bY = lY.querySelector(".rangeslider__handle")) || void 0 === bY || bY.setAttribute("data-pad-slider-handle", ""), rY.current = lY
      }), []), (0, lY.useLayoutEffect)((() => {
        var YY, QY;
        mY ? null === (YY = rY.current) || void 0 === YY || YY.setAttribute("aria-disabled", "true") : null === (QY = rY.current) || void 0 === QY || QY.removeAttribute("aria-disabled")
      }), [mY]);
      const jY = Math.max(eY(qY), eY(bY)),
        cY = YY => {
          if (YY >= vY) return vY;
          if (YY <= bY) return bY;
          const QY = Number((Math.round((YY - bY) / qY) * qY + bY).toFixed(jY));
          return Math.min(vY, Math.max(bY, QY))
        },
        hY = (0, lY.useRef)(AY);
      hY.current = AY, (0, lY.useEffect)((() => {
        const YY = PY.current;
        if (!YY) return;
        const QY = YY => {
          var QY;
          KY.has(YY.key) && (null === (QY = hY.current) || void 0 === QY || QY.call(hY))
        };
        return YY.addEventListener("keyup", QY), () => {
          YY.removeEventListener("keyup", QY)
        }
      }), []);
      const wY = (0, lY.useRef)(null),
        dY = (0, lY.useRef)((() => {}));
      dY.current = () => {
        null === pY || void 0 === pY || pY(!1), null === AY || void 0 === AY || AY()
      }, (0, lY.useLayoutEffect)((() => {
        const YY = wY.current,
          QY = PY.current;
        let bY = !1;
        const lY = () => {
            YY.state.active && YY.handleEnd()
          },
          HY = YY => {
            bY = Array.from(YY.touches).some((YY => YY.target instanceof Node && QY.contains(YY.target))), "touchcancel" !== YY.type || bY || lY()
          },
          vY = () => {
            bY || document.hasFocus() || lY()
          },
          qY = YY => {
            bY || YY.buttons !== 1 << [0, 2, 1][YY.button] || lY()
          };
        return QY.addEventListener("touchstart", HY, !0), QY.addEventListener("touchend", HY, !0), QY.addEventListener("touchcancel", HY, !0), window.addEventListener("blur", vY), document.addEventListener("mousedown", qY, !0), () => {
          QY.removeEventListener("touchstart", HY, !0), QY.removeEventListener("touchend", HY, !0), QY.removeEventListener("touchcancel", HY, !0), window.removeEventListener("blur", vY), document.removeEventListener("mousedown", qY, !0), document.removeEventListener("mousemove", YY.handleDrag), document.removeEventListener("mouseup", YY.handleEnd), YY.state.active && dY.current()
        }
      }), []);
      const gY = (0, lY.useRef)(!1);
      return (0, fY.g)(rY, {
        adjust: YY => {
          if (mY) return;
          const lY = null !== LY && void 0 !== LY ? LY : Math.max(qY, Math.round((vY - bY) / 20 / qY) * qY),
            HY = cY(QY + YY * lY * (yY ? -1 : 1));
          HY !== QY && (null === GY || void 0 === GY || GY(), BY(HY), null === AY || void 0 === AY || AY())
        },
        setFraction: YY => {
          if (mY) return;
          const lY = cY(bY + (yY ? 1 - YY : YY) * (vY - bY));
          lY !== QY && (gY.current || (gY.current = !0, null === GY || void 0 === GY || GY()), BY(lY))
        },
        endDrag: () => {
          gY.current && (gY.current = !1, null === AY || void 0 === AY || AY())
        }
      }), (0, oY.jsx)("div", {
        ref: PY,
        style: {
          display: "contents"
        },
        ...CY.c,
        children: (0, oY.jsx)(HY.c, {
          ref: wY,
          value: QY,
          min: bY,
          max: vY,
          step: qY,
          onChange: (YY, QY) => {
            if ("keydown" !== QY.type) {
              if ("mousemove" === QY.type && 0 === QY.buttons) return void wY.current.handleEnd();
              if (wY.current.state.limit <= 0) return
            }
            BY(cY(YY))
          },
          orientation: VY,
          reverse: yY,
          tooltip: ZY,
          labels: FY,
          handleLabel: xY,
          format: DY,
          onChangeStart: () => {
            null === GY || void 0 === GY || GY(), null === pY || void 0 === pY || pY(!0)
          },
          onChangeComplete: () => {
            dY.current()
          }
        })
      })
    }
    async function GY() {
      const YY = pY.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await YY.getResult() && (0, ZY.reloadBloxd)()
    }

    function AY(YY) {
      let {
        label: QY,
        options: bY,
        value: lY,
        onChange: HY,
        circleInfoText: vY
      } = YY;
      return (0, oY.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, oY.jsxs)("div", {
          className: "SliderText",
          children: [QY, vY && (0, oY.jsx)(qY.d, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: vY
          })]
        }), (0, oY.jsx)(BY.e, {
          ariaLabel: QY,
          options: bY,
          value: lY,
          onChange: HY
        })]
      })
    }
  },
  12047: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => fY
    });
    var lY = bY(1932),
      HY = bY(16),
      vY = bY(1517),
      qY = bY(12052),
      BY = bY(4217),
      VY = bY(4287),
      yY = bY(4158),
      pY = bY(9493),
      ZY = bY(1418);

    function fY() {
      const {
        t: YY
      } = (0, vY.B)(), {
        gameState: QY
      } = (0, HY.o)(["gameState"]), bY = (0, qY.j)((0, yY.k)("runningSpeed"), (0, yY.k)("walkingSpeed")), fY = !(0, BY.o)((0, VY.g)().hudElements, "sprint");
      return "inGame" !== QY || bY ? (0, ZY.jsx)(pY.c, {
        label: YY("touchSettings:sprintKey"),
        checked: fY,
        onClick: YY => {
          (0, BY.N)("sprint", !YY), (0, lY.reportAnalyticsClick)({
            id: "touch_settings.sprint_key",
            value: YY ? "show" : "hide"
          })
        },
        circleInfoText: YY("touchSettings:sprintKeyInfo")
      }) : null
    }
  },
  12054: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => VY
    });
    var lY = bY(16),
      HY = bY(12062),
      vY = bY(1517),
      qY = bY(9493),
      BY = bY(1418);

    function VY() {
      const {
        t: YY
      } = (0, vY.B)(), {
        clientEscMenuOptions: QY
      } = (0, lY.o)(["clientEscMenuOptions"]);
      return (0, HY.e)() ? (0, BY.jsx)(qY.c, {
        label: YY("settingsMenu:vibration"),
        checked: QY.vibration,
        onClick: YY => {
          lY.d.setClientEscMenuOptions({
            vibration: YY
          })
        },
        circleInfoText: YY("settingsMenu:vibrationInfo")
      }) : null
    }
  },
  12065: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => Ib,
      c: () => nb
    });
    var lY = bY(64),
      HY = bY(1932),
      vY = bY(16),
      qY = bY(1517),
      BY = bY(1776),
      VY = bY(9493),
      yY = bY(12074),
      pY = bY(1900),
      ZY = bY(1391),
      fY = bY.n(ZY),
      CY = bY(1853),
      oY = bY(1813),
      FY = bY(12080),
      xY = bY(4217),
      KY = bY(1418);

    function eY(YY) {
      let {
        className: QY,
        keepPlace: bY
      } = YY;
      return bY ? (0, KY.jsx)("div", {
        className: fY()(QY, "Placeholder")
      }) : null
    }

    function DY(YY) {
      let {
        id: QY,
        elements: bY,
        actionButtons: lY,
        keyNames: HY,
        className: vY,
        keepPlace: BY,
        onHidden: VY
      } = YY;
      const {
        t: yY
      } = (0, qY.B)();
      if (!FY.i[QY].hide) return (0, KY.jsx)(eY, {
        className: vY,
        keepPlace: BY
      });
      const ZY = (0, xY.o)(bY, QY);
      return (0, KY.jsx)(pY.Y, {
        className: vY,
        ariaLabel: yY(ZY ? "hudLayout:showElement" : "hudLayout:hideElement", {
          name: (0, FY.x)(QY, lY, yY, HY)
        }),
        pressed: !ZY,
        onClick: () => {
          VY(QY, !ZY)
        },
        children: (0, KY.jsx)(oY.e, {
          name: ZY ? "eye-slash" : "eye"
        })
      })
    }

    function GY(YY) {
      let {
        id: QY,
        elements: bY,
        actionButtons: lY,
        keyNames: HY,
        className: vY,
        keepPlace: BY,
        onlyWhenMoved: VY,
        locked: yY,
        onReset: ZY
      } = YY;
      const {
        t: fY
      } = (0, qY.B)(), CY = (0, xY.D)(bY[QY]);
      return VY && CY ? (0, KY.jsx)(eY, {
        className: vY,
        keepPlace: BY
      }) : (0, KY.jsx)(pY.Y, {
        className: vY,
        disabled: CY || yY,
        ariaLabel: fY("hudLayout:resetElement", {
          name: (0, FY.x)(QY, lY, fY, HY)
        }),
        analyticsClick: {
          id: "hud_layout.reset_element",
          value: QY
        },
        onClick: YY => {
          VY && PY(YY.currentTarget), ZY(QY)
        },
        children: (0, KY.jsx)(oY.e, {
          name: "rotate-left"
        })
      })
    }

    function AY(YY) {
      let {
        id: QY,
        actionButtons: bY,
        keyNames: lY,
        className: HY,
        keepPlace: vY,
        locked: BY,
        lockable: VY,
        onLocked: yY
      } = YY;
      const {
        t: ZY
      } = (0, qY.B)();
      return VY || BY ? (0, KY.jsx)(pY.Y, {
        className: HY,
        ariaLabel: ZY(BY ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
          name: (0, FY.x)(QY, bY, ZY, lY)
        }),
        pressed: BY,
        active: BY,
        analyticsClick: {
          id: "hud_layout.edit",
          value: `${BY?"unlock":"lock"}:${QY}`
        },
        onClick: () => {
          yY(QY, !BY)
        },
        children: (0, KY.jsx)(oY.e, {
          name: BY ? "lock" : "lock-open"
        })
      }) : (0, KY.jsx)(eY, {
        className: HY,
        keepPlace: vY
      })
    }

    function LY(YY) {
      let {
        className: QY,
        open: bY,
        name: lY,
        onToggle: HY
      } = YY;
      const {
        t: vY
      } = (0, qY.B)();
      return (0, KY.jsx)(pY.Y, {
        className: QY,
        ariaLabel: vY(bY ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
          name: lY
        }),
        pressed: bY,
        analyticsClick: {
          id: "hud_layout.children",
          value: bY ? "close" : "open"
        },
        onClick: () => {
          HY(!bY)
        },
        children: (0, KY.jsx)(oY.e, {
          name: bY ? "angle-up" : "angle-down"
        })
      })
    }

    function mY(YY, QY) {
      var bY;
      YY.contains(document.activeElement) && QY.focus({
        preventScroll: !0
      }), null === (bY = (0, CY.e)()) || void 0 === bY || bY.handOverPadFocus(YY, QY)
    }

    function PY(YY) {
      const QY = YY.closest("[data-hud-row]"),
        bY = null === QY || void 0 === QY ? void 0 : QY.querySelector(".HudElementRowName");
      return !(!QY || !bY) && (mY(QY, bY), !0)
    }
    const rY = "button:not(:disabled), [role=button]:not([aria-disabled='true'])";

    function jY(YY, QY) {
      return "joystick" === YY && !QY
    }

    function cY() {
      const {
        t: YY
      } = (0, qY.B)();
      return (0, KY.jsx)(pY.Y, {
        className: "HudFixJoystickButton",
        analyticsClick: {
          id: "hud_layout.fix_joystick"
        },
        onClick: YY => {
          const QY = YY.currentTarget;
          if (!PY(QY)) {
            const YY = function(YY) {
              var QY, bY;
              const lY = [YY.previousElementSibling, YY.nextElementSibling].find((YY => YY instanceof HTMLElement && YY.matches(rY)));
              return null !== (QY = null !== lY && void 0 !== lY ? lY : null === (bY = YY.closest(".HudLayoutSidePanel, .HudFullScreenToolbar")) || void 0 === bY ? void 0 : bY.querySelector(`:is(${rY}):not(.HudFixJoystickButton)`)) && void 0 !== QY ? QY : null
            }(QY);
            YY && mY(QY, YY)
          }
          vY.d.setClientEscMenuOptions({
            joystickMode: "fixed_shown"
          })
        },
        children: YY("hudLayout:fixJoystick")
      })
    }
    var hY = bY(84),
      wY = bY(1598),
      dY = bY(1587),
      gY = bY(4809),
      zY = bY(4158),
      iY = bY(5439),
      uY = bY(12088),
      OY = bY(12097),
      WY = bY(4283),
      tY = bY(4293),
      EY = bY(5796),
      UY = bY(105),
      NY = bY(446),
      IY = bY(12100);
    const sY = YY => ({
      [FY.f]: YY
    });

    function nY(YY) {
      let {
        id: QY,
        slot: bY,
        icon: HY,
        label: vY,
        hidden: qY,
        className: BY,
        face: VY
      } = YY;
      const yY = (0, lY.useRef)(null);
      return (0, lY.useLayoutEffect)((() => {
        VY && yY.current && (0, IY.j)(yY.current, VY)
      }), [VY]), (0, KY.jsxs)("div", {
        className: fY()("TouchKeyHit", `TouchSlot${bY}`, BY, {
          HudPreviewGhost: qY.has(QY)
        }),
        ...sY(QY),
        children: [VY && (0, KY.jsx)("div", {
          ref: yY,
          className: fY()("TouchKey", {
            Labelled: VY.classList.contains("Labelled")
          })
        }), !VY && (0, KY.jsxs)("div", {
          className: fY()("TouchKey", {
            Labelled: void 0 !== vY
          }),
          children: [HY && (0, KY.jsx)(oY.e, {
            name: HY
          }), void 0 !== vY && (0, KY.jsx)("span", {
            className: "TouchKeyLabel",
            children: vY
          })]
        })]
      })
    }

    function MY(YY) {
      let {
        item: QY,
        selected: bY
      } = YY;
      const HY = (0, lY.useRef)(null);
      return (0, lY.useLayoutEffect)((() => {
        HY.current && (0, IY.j)(HY.current, QY)
      }), [QY]), (0, KY.jsx)("div", {
        ref: HY,
        className: fY()("InvenItem", {
          Selected: bY
        })
      })
    }
    const aY = {
      emotes: "face-smile",
      perspective: "video",
      scoreboard: "list",
      tasks: "bars",
      cosmetics: "shirt",
      invite: "user-plus",
      settings: "gear"
    };

    function XY(YY) {
      let {
        id: QY,
        hidden: bY,
        parked: lY,
        unslotted: HY
      } = YY;
      return (0, KY.jsx)("div", {
        className: fY()("TopRightIcon", tY.q[QY], {
          HudPreviewGhost: bY.has(QY),
          [WY.c]: void 0 !== lY,
          [WY.e]: HY
        }),
        style: void 0 === lY ? void 0 : {
          "--parked": lY
        },
        children: (0, KY.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          ...sY(QY),
          children: (0, KY.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, KY.jsx)(oY.e, {
              name: aY[QY]
            })
          })
        })
      })
    }

    function TY(YY) {
      let {
        portraitPhone: QY,
        hidden: bY,
        moved: lY
      } = YY;
      const HY = [...xY.B].reverse(),
        vY = HY.filter((YY => bY.has(YY) && !lY.has(YY)));
      return (0, KY.jsx)("div", {
        className: fY()("TopRightIcons TouchInGame", {
          Column: QY
        }),
        children: HY.map((YY => {
          const QY = vY.indexOf(YY);
          return (0, KY.jsx)(XY, {
            id: YY,
            hidden: bY,
            parked: QY < 0 ? void 0 : QY,
            unslotted: bY.has(YY) && lY.has(YY)
          }, YY)
        }))
      })
    }

    function RY(YY) {
      let {
        portraitPhone: QY,
        row: bY,
        hidden: HY,
        moved: vY
      } = YY;
      const {
        rowIcons: qY,
        pinnedIcons: BY,
        trayState: VY
      } = bY, yY = QY ? (0, WY.B)(qY) : [], pY = qY.filter((YY => "settings" === YY)), ZY = qY.filter((YY => "settings" !== YY && !yY.includes(YY))).reverse(), CY = yY.length > 0 && "gone" === VY, FY = [...pY, ...CY ? ["tray"] : [], ...ZY].filter((YY => "tray" === YY || HY.has(YY) && !vY.has(YY))), xY = YY => {
        const QY = FY.indexOf(YY);
        return QY < 0 ? void 0 : QY
      }, eY = (YY, QY) => (0, KY.jsx)(XY, {
        id: YY,
        hidden: HY,
        parked: QY ? xY(YY) : void 0,
        unslotted: QY && HY.has(YY) && vY.has(YY)
      }, YY), DY = xY("tray");
      return (0, KY.jsxs)("div", {
        className: fY()("TopRightIcons TouchInGame LegacyTouchRow", {
          Column: QY
        }),
        children: [pY.map((YY => eY(YY, !0))), yY.length > 0 && (0, KY.jsxs)("div", {
          className: fY()("TopRightIcon TopRightTrayToggle Open", {
            [WY.c]: CY
          }),
          style: void 0 === DY ? void 0 : {
            "--parked": DY
          },
          children: [(0, KY.jsx)("div", {
            className: fY()("UiItemIcon SmallTextBold", {
              HudPreviewGhost: "filled" !== VY
            }),
            children: (0, KY.jsx)("div", {
              className: "ScaleOnHover",
              children: (0, KY.jsx)(oY.e, {
                name: "ellipsis"
              })
            })
          }), (0, KY.jsx)("div", {
            className: "TopRightTray",
            children: yY.map((YY => eY(YY, !1)))
          })]
        }), ZY.map((YY => (0, KY.jsxs)(lY.Fragment, {
          children: ["perspective" === YY && null !== BY.rightOfCamera && (0, KY.jsx)(SY, {
            icon: BY.rightOfCamera
          }), eY(YY, !0)]
        }, YY))), null !== BY.leftEnd && (0, KY.jsx)(SY, {
          icon: BY.leftEnd
        })]
      })
    }

    function SY(YY) {
      let {
        icon: QY
      } = YY;
      return (0, KY.jsx)("div", {
        className: "TopRightIcon",
        children: (0, KY.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          children: (0, KY.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, KY.jsx)(oY.e, {
              name: QY
            })
          })
        })
      })
    }

    function JY() {
      return (0, KY.jsx)("div", {
        className: "SocialBarContainer",
        children: (0, KY.jsx)("div", {
          className: "SocialBarOuter",
          children: (0, KY.jsx)("div", {
            className: "SocialBar",
            children: (0, KY.jsx)("div", {
              className: "CondensedSocialBarInner",
              children: (0, KY.jsx)("div", {
                className: "CondensedSectionsContainer",
                children: (0, KY.jsxs)("div", {
                  className: "CondensedSections",
                  children: [(0, KY.jsxs)("div", {
                    className: "CondensedSection CondensedSectionFriendRequests",
                    children: [(0, KY.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, KY.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, KY.jsx)(oY.e, {
                        name: "user-clock"
                      })
                    })]
                  }), (0, KY.jsx)("div", {
                    className: "SocialBarDividerContainer",
                    children: (0, KY.jsx)("div", {
                      className: "SocialBarDivider"
                    })
                  }), (0, KY.jsxs)("div", {
                    className: "CondensedSection CondensedSectionOnlineFriends",
                    children: [(0, KY.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, KY.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, KY.jsx)(oY.e, {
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
    const kY = [{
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

    function YQ(YY) {
      let {
        ghost: QY
      } = YY;
      const {
        t: bY
      } = (0, qY.B)();
      return (0, KY.jsx)("div", {
        className: fY()("EffectInfosWrapper", {
          HudPreviewGhost: QY
        }),
        ...sY("effects"),
        children: kY.map((YY => {
          let {
            icon: QY,
            labelKey: lY,
            level: HY,
            leftMs: vY
          } = YY;
          return (0, KY.jsxs)("div", {
            className: "EffectInfo",
            children: [(0, KY.jsx)("span", {
              className: "EffectInfoIcon HudPreviewEffectIcon",
              children: (0, KY.jsx)(oY.e, {
                name: QY
              })
            }), (0, KY.jsxs)("div", {
              className: fY()("EffectInfoRightSide", {
                Untimed: null === vY
              }),
              children: [(0, KY.jsxs)("div", {
                className: "EffectInfoNameWrapper",
                children: [(0, KY.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: bY(lY)
                }), HY > 1 && (0, KY.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: (0, NY.M)(HY)
                })]
              }), null !== vY && (0, KY.jsx)("div", {
                className: "EffectInfoDuration SmallTextLight",
                children: (0, NY.eb)(vY)
              })]
            })]
          }, lY)
        }))
      })
    }

    function QQ(YY, QY) {
      return YY && {
        ...YY,
        trayState: (0, WY.C)(QY, (0, WY.B)(YY.rowIcons)).state
      }
    }
    const bQ = {
        J: "JumpKey",
        C: "CrouchKey"
      },
      lQ = {
        P: {
          icon: "crosshairs",
          labelKey: "touchKeys:scope"
        },
        X: {
          icon: "feather-pointed",
          labelKey: "touchKeys:fly"
        }
      },
      HQ = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      vQ = {
        0: "swords",
        1: "hammer",
        2: "cube",
        3: "cubes",
        5: "cookie"
      };

    function qQ(YY) {
      let {
        presence: QY,
        portraitPhone: bY,
        hidden: lY,
        actionButtons: HY,
        joystickFixed: vY,
        keysAbove: BY,
        auraBar: VY,
        moved: yY,
        legacyRow: pY
      } = YY;
      const {
        t: ZY
      } = (0, qY.B)(), {
        faces: CY,
        items: xY
      } = QY, eY = YY => ({
        HudPreviewGhost: (0, FY.G)(YY).some((YY => lY.has(YY)))
      });
      return (0, KY.jsxs)("div", {
        className: "InGameUi HudPreviewInGameUi",
        children: [(0, KY.jsx)("div", {
          className: "InGameHeaderContainer Touchscreen",
          children: (0, KY.jsxs)("div", {
            className: "InGameHeader",
            children: [(0, KY.jsx)("div", {
              className: "InGameHeaderLogo",
              children: "bloxd.io"
            }), (0, KY.jsx)("div", {
              className: "InGameHeaderSpacer"
            }), (0, KY.jsx)("div", {
              className: "InGameHeaderGameName",
              children: ZY("hudLayout:previewGameName")
            })]
          })
        }), (0, KY.jsx)("div", {
          className: "TopLeftElements",
          children: (0, KY.jsx)("div", {
            className: "InGameHeaderAndChat",
            children: (0, KY.jsxs)("div", {
              className: "Chat",
              children: [(0, KY.jsx)("div", {
                className: "ChatMessages HideScrollbar",
                children: [ZY("hudLayout:previewChatLine"), ZY("hudLayout:previewChatJoined", {
                  name: "Arthur"
                }), ZY("hudLayout:previewChatJoined", {
                  name: "Alex"
                })].map((YY => (0, KY.jsx)("div", {
                  className: "MessageWrapper",
                  children: (0, KY.jsx)("div", {
                    className: "TextFromServer",
                    children: (0, KY.jsx)("div", {
                      className: "IndividualText",
                      children: YY
                    })
                  })
                }, YY)))
              }), (0, KY.jsxs)("div", {
                className: "ChatIcons",
                children: [(0, KY.jsx)("button", {
                  type: "button",
                  tabIndex: -1,
                  className: fY()("ChatIconWrapper SmallTextLight", eY("chat")),
                  ...sY("chat"),
                  children: (0, KY.jsx)(oY.e, {
                    name: "comment-dots",
                    className: "ChatIcon"
                  })
                }), (0, KY.jsx)("div", {
                  className: "QuickChat",
                  children: (0, KY.jsx)("button", {
                    type: "button",
                    tabIndex: -1,
                    className: fY()("QuickChatIconWrapper SmallTextLight", eY("quickChat")),
                    ...sY("quickChat"),
                    children: (0, KY.jsx)(oY.e, {
                      name: "comment-smile",
                      className: "QuickChatIcon"
                    })
                  })
                })]
              })]
            })
          })
        }), (0, KY.jsx)("div", {
          className: "RightElements RightElementsTouchscreen",
          children: (0, KY.jsxs)("div", {
            className: "TopRightElements",
            children: [(0, KY.jsx)("div", {
              className: "TopRightElementsLeft",
              children: (0, KY.jsxs)("div", {
                className: "TopRightIconsContainer",
                ...sY("menu"),
                children: [null === pY && (0, KY.jsx)(TY, {
                  portraitPhone: bY,
                  hidden: lY,
                  moved: yY
                }), null !== pY && (0, KY.jsx)(RY, {
                  portraitPhone: bY,
                  row: pY,
                  hidden: lY,
                  moved: yY
                })]
              })
            }), UY.featureFlags.useSocialFeatures && (0, KY.jsx)("div", {
              className: "TopRightElementsRight",
              children: (0, KY.jsx)(JY, {})
            })]
          })
        }), (0, KY.jsx)("div", {
          className: "HudPreviewCrosshair"
        }), (0, KY.jsx)("div", {
          className: "TouchInteractHit HudPreviewInteract",
          children: (0, KY.jsxs)("div", {
            className: "TouchInteractKey",
            ...sY("interact"),
            children: [(0, KY.jsx)("div", {
              className: "TouchInteractIcon",
              children: (0, KY.jsx)(oY.e, {
                name: "hand-back-point-up"
              })
            }), (0, KY.jsx)("div", {
              children: ZY("hudLayout:previewInteract")
            })]
          })
        }), (0, KY.jsx)("div", {
          className: "BottomCentre",
          children: (0, KY.jsxs)("div", {
            className: "BottomElements",
            children: [(0, KY.jsx)("div", {
              className: "BottomLeftElements Touch",
              children: (0, KY.jsx)(YQ, {
                ghost: lY.has("effects")
              })
            }), (0, KY.jsxs)("div", {
              className: "BottomMiddleElements",
              children: [(0, KY.jsx)("div", {
                className: "BottomScreenStatBarList",
                ...sY("hotbar"),
                children: (0, KY.jsx)("div", {
                  className: "BottomScreenStatBarWrapper",
                  children: (0, KY.jsxs)("div", {
                    className: "BottomScreenStatBarBackground",
                    children: [(0, KY.jsx)("div", {
                      className: "BottomScreenStatBar HealthBar",
                      style: {
                        transform: "scaleX(0.8)",
                        transformOrigin: "left center"
                      }
                    }), (0, KY.jsxs)("div", {
                      className: "BottomScreenStatBarText SmallTextBold",
                      children: [(0, KY.jsx)(oY.e, {
                        name: "heart"
                      }), " 80/100"]
                    })]
                  })
                })
              }), VY && (0, KY.jsxs)("div", {
                className: "AuraBarWrapper",
                children: [(0, KY.jsxs)("div", {
                  className: "AuraBarLabel SmallTextBold",
                  children: [(0, KY.jsx)("img", {
                    className: "AuraBarLabelImage",
                    src: (0, EY.f)("glint"),
                    alt: ""
                  }), (0, KY.jsx)("div", {
                    className: "AuraBarLabelText",
                    children: "0"
                  })]
                }), (0, KY.jsx)(dY.c, {
                  level: 2,
                  surface: "page",
                  className: "AuraBar",
                  children: (0, KY.jsx)("div", {
                    className: "AuraBarBackground",
                    style: {
                      width: "40%"
                    }
                  })
                })]
              }), (0, KY.jsx)("div", {
                className: "HotBarRow",
                children: (0, KY.jsx)("div", {
                  className: fY()("HotBarContainer Touch", {
                    KeysAbove: BY
                  }),
                  children: (0, KY.jsxs)("div", {
                    className: "HotBar",
                    ...sY("hotbar"),
                    children: [(0, KY.jsxs)("div", {
                      className: fY()("TouchInventoryKeys", {
                        NoAuraBar: !VY
                      }),
                      children: [(0, KY.jsx)("div", {
                        className: fY()("TouchInventoryKey ShopKey", eY("shop"), {
                          Hidden: !QY.shop
                        }),
                        ...sY("shop"),
                        children: (0, KY.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, KY.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, KY.jsx)(oY.e, {
                              name: "cart-shopping"
                            })
                          })
                        })
                      }), (0, KY.jsx)("div", {
                        className: fY()("TouchInventoryKey BagKey", eY("bag"), {
                          Hidden: !QY.bag
                        }),
                        ...sY("bag"),
                        children: (0, KY.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, KY.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, KY.jsx)(oY.e, {
                              name: "backpack"
                            })
                          })
                        })
                      })]
                    }), (0, KY.jsxs)("div", {
                      className: "HotBarGameItemsContainer",
                      children: [null !== xY && xY.map(((YY, QY) => (0, KY.jsx)(MY, {
                        item: YY,
                        selected: YY.classList.contains("Selected")
                      }, QY))), null === xY && HQ.map((YY => {
                        const QY = vQ[YY];
                        return (0, KY.jsx)("div", {
                          className: fY()("InvenItem", {
                            Selected: 0 === YY
                          }),
                          children: QY && (0, KY.jsx)("div", {
                            className: "HudPreviewItem",
                            children: (0, KY.jsx)(oY.e, {
                              name: QY
                            })
                          })
                        }, YY)
                      }))]
                    })]
                  })
                })
              })]
            }), (0, KY.jsx)("div", {
              className: "BottomRightElements",
              children: (0, KY.jsxs)("div", {
                className: "TouchComponentsButtons",
                children: [null !== CY && IY.h.map((YY => {
                  const QY = CY[YY];
                  return !QY && "U" === YY && HY && CY.A ? (0, KY.jsx)(nY, {
                    id: "use",
                    slot: YY,
                    icon: "hand-back-point-up",
                    className: "HudPreviewContextSlot",
                    hidden: lY
                  }, YY) : QY && (0, KY.jsx)(nY, {
                    id: IY.e[YY],
                    slot: YY,
                    face: QY,
                    className: bQ[YY],
                    hidden: lY
                  }, YY)
                })), (0, IY.n)(QY, HY).map((YY => (0, KY.jsx)(nY, {
                  id: IY.e[YY],
                  slot: YY,
                  icon: lQ[YY].icon,
                  label: ZY(lQ[YY].labelKey),
                  className: "HudPreviewContextSlot",
                  hidden: lY
                }, YY))), null === CY && (0, KY.jsxs)(KY.Fragment, {
                  children: [(0, KY.jsx)(nY, {
                    id: "jump",
                    slot: "J",
                    icon: "arrow-up-from-line",
                    className: "JumpKey",
                    hidden: lY
                  }), (0, KY.jsx)(nY, {
                    id: "crouch",
                    slot: "C",
                    icon: "arrow-down-to-line",
                    className: "CrouchKey",
                    hidden: lY
                  }), HY && (0, KY.jsxs)(KY.Fragment, {
                    children: [(0, KY.jsx)(nY, {
                      id: "attack",
                      slot: "A",
                      icon: "swords",
                      hidden: lY
                    }), (0, KY.jsx)(nY, {
                      id: "use",
                      slot: "U",
                      icon: "hand-back-point-up",
                      hidden: lY
                    })]
                  }), (0, IY.i)(HY).map((YY => (0, KY.jsx)(nY, {
                    id: IY.e[YY],
                    slot: YY,
                    icon: lQ[YY].icon,
                    label: ZY(lQ[YY].labelKey),
                    hidden: lY
                  }, YY))), (0, KY.jsx)(nY, {
                    id: "game",
                    slot: "G",
                    icon: "bolt",
                    hidden: lY
                  }), (0, KY.jsx)(nY, {
                    id: "zoom",
                    slot: "Z",
                    icon: "magnifying-glass-plus",
                    hidden: lY
                  }), (0, KY.jsx)(nY, {
                    id: "drop",
                    slot: "D",
                    icon: "hand-holding-box",
                    hidden: lY
                  })]
                })]
              })
            })]
          })
        }), (0, KY.jsxs)("div", {
          className: "TouchMovementWrapper",
          children: [(0, KY.jsx)("div", {
            className: "JoystickZone HudPreviewJoystickZone",
            children: (0, KY.jsxs)("div", {
              className: fY()("Joystick Resting HudPreviewJoystick", {
                Floating: !vY
              }),
              ...sY("joystick"),
              children: [(0, KY.jsx)("div", {
                className: "JoystickBase"
              }), (0, KY.jsx)("div", {
                className: "JoystickKnob"
              })]
            })
          }), QY.sprint && (0, KY.jsx)("div", {
            className: fY()("TouchSprintHit", eY("sprint"), {
              AtHome: !vY
            }),
            ...sY("sprint"),
            children: (0, KY.jsx)("div", {
              className: "TouchKey TouchSprintKey Lit",
              children: (0, KY.jsx)(oY.e, {
                name: "person-running"
              })
            })
          })]
        })]
      })
    }

    function BQ() {
      const [YY, QY] = (0, lY.useState)({}), bY = (0, lY.useCallback)((YY => {
        QY((QY => [...new Set([...Object.keys(QY), ...Object.keys(YY)])].every((bY => QY[bY] === YY[bY])) ? QY : YY))
      }), []);
      return [YY, bY]
    }
    const VQ = .05,
      yQ = 2 * VQ;

    function pQ(YY) {
      var QY;
      let {
        selected: bY,
        layout: lY,
        actionButtons: HY,
        keyNames: vY,
        overlaps: BY,
        scaleCaps: VY,
        joystickFixed: yY,
        onScale: ZY,
        onHidden: CY,
        onReset: eY,
        locked: LY,
        lockable: mY,
        onLocked: PY,
        extra: rY
      } = YY;
      const {
        t: hY
      } = (0, qY.B)(), wY = bY ? FY.i[bY] : null, dY = null !== bY && LY.has(bY), gY = bY ? (0, xY.z)(lY.hudElements, bY)[2] : 1, zY = null !== (QY = bY && VY[bY]) && void 0 !== QY ? QY : xY.f, iY = YY => {
        bY && ZY(bY, Math.min(zY, Math.round(100 * (gY + YY * yQ)) / 100))
      };
      return (0, KY.jsxs)(KY.Fragment, {
        children: [(0, KY.jsxs)("div", {
          className: fY()("HudQuickName SmallTextBold", {
            Overlap: BY.length > 0
          }),
          children: [BY.length > 0 && (0, KY.jsx)(oY.e, {
            name: "triangle-exclamation"
          }), wY ? (0, FY.x)(wY.id, HY, hY, vY) : hY("hudLayout:fullScreenHint"), BY.length > 0 && (0, KY.jsx)("span", {
            className: "HudQuickOverlap",
            children: hY("hudLayout:overlapsShort", {
              names: (0, FY.v)(BY, HY, hY, vY)
            })
          })]
        }), wY && (0, KY.jsxs)("div", {
          className: "HudQuickSize",
          children: [(0, KY.jsx)(pY.Y, {
            disabled: dY || gY <= xY.g,
            ariaLabel: hY("hudLayout:smaller"),
            onClick: () => {
              iY(-1)
            },
            children: (0, KY.jsx)(oY.e, {
              name: "minus"
            })
          }), (0, KY.jsx)("span", {
            className: "HudQuickSizeValue",
            children: `${Math.round(100*gY)}%`
          }), (0, KY.jsx)(pY.Y, {
            disabled: dY || gY >= zY,
            ariaLabel: hY("hudLayout:larger"),
            onClick: () => {
              iY(1)
            },
            children: (0, KY.jsx)(oY.e, {
              name: "plus"
            })
          })]
        }), (wY || rY) && (0, KY.jsxs)("div", {
          className: "HudQuickActions",
          children: [wY && (0, KY.jsxs)(KY.Fragment, {
            children: [(0, KY.jsx)(AY, {
              id: wY.id,
              actionButtons: HY,
              keyNames: vY,
              locked: dY,
              lockable: mY(wY.id),
              onLocked: PY
            }), (0, KY.jsx)(DY, {
              id: wY.id,
              elements: lY.hudElements,
              actionButtons: HY,
              keyNames: vY,
              onHidden: CY
            }), (0, KY.jsx)(GY, {
              id: wY.id,
              elements: lY.hudElements,
              actionButtons: HY,
              keyNames: vY,
              locked: dY,
              onReset: eY
            }), jY(wY.id, yY) && (0, KY.jsx)(cY, {})]
          }), rY]
        })]
      })
    }
    var ZQ = bY(1436),
      fQ = bY(6587),
      CQ = bY(6592);
    const oQ = "HudPreviewDoc",
      FQ = {
        hotbar: "TouchHotbar",
        keysAbove: "TouchHotbarKeysAbove",
        hasShop: "TouchHotbarHasShop",
        hasBag: "TouchHotbarHasBag"
      },
      xQ = new Set([oQ, ...Object.values(FQ), ...Object.values(CQ.d)]),
      KQ = new Set(xY.u.map(tY.I)),
      eQ = new Set(tY.j),
      DQ = 'style, link[rel="stylesheet"]';

    function GQ(YY, QY, bY, lY) {
      const HY = new Map,
        vY = new Set,
        qY = new URL(YY.baseURI).origin,
        BY = QY => {
          var bY;
          if ("LINK" !== QY.nodeName) return !0;
          const lY = null === (bY = QY.getAttribute("href")) || void 0 === bY ? void 0 : bY.trim();
          if (!lY) return !1;
          try {
            return new URL(lY, YY.baseURI).origin === qY
          } catch {
            return !1
          }
        };
      let VY = null;
      const yY = () => {
          VY !== (0 === vY.size) && (VY = 0 === vY.size, null === lY || void 0 === lY || lY(VY))
        },
        pY = YY => {
          const QY = YY.cloneNode(!0);
          if ("LINK" === QY.tagName) {
            vY.add(QY);
            const YY = () => {
              vY.delete(QY), yY()
            };
            QY.addEventListener("load", YY), QY.addEventListener("error", YY), bY && QY.addEventListener("load", bY)
          }
          return QY
        },
        ZY = () => {
          const lY = function(YY) {
              const QY = [...YY.body.children].filter((YY => YY.matches(DQ)));
              return [...YY.head.querySelectorAll(DQ), ...QY]
            }(YY).filter(BY),
            qY = new Set(lY);
          for (const [YY, QY] of HY) qY.has(YY) || (QY.remove(), HY.delete(YY), vY.delete(QY));
          let VY = null;
          for (let YY = lY.length - 1; YY >= 0; YY--) {
            const vY = lY[YY];
            let qY = HY.get(vY);
            qY ? "STYLE" === vY.tagName && qY.textContent !== vY.textContent && (qY.textContent = vY.textContent, null === bY || void 0 === bY || bY()) : (qY = pY(vY), HY.set(vY, qY), QY.head.insertBefore(qY, VY)), VY = qY
          }
          yY()
        };
      ZY();
      const fY = new MutationObserver(ZY);
      return fY.observe(YY.head, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), fY.observe(YY.body, {
        childList: !0
      }), () => {
        fY.disconnect()
      }
    }

    function AQ(YY, QY, bY) {
      let {
        keysAbove: lY
      } = bY;
      const HY = [...YY.documentElement.classList].filter((YY => !xQ.has(YY) && !eQ.has(YY))),
        vY = [...QY.documentElement.classList].filter((YY => eQ.has(YY))),
        qY = [oQ, FQ.hotbar, FQ.hasShop, FQ.hasBag, ...Object.values(CQ.d)];
      lY && qY.push(FQ.keysAbove), QY.documentElement.className = [...HY, ...qY, ...vY].join(" ")
    }
    const LQ = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"],
      mQ = ["--in-game-zoom", "--ui-size"];

    function PQ(YY, QY, bY, lY, HY) {
      const vY = (0, xY.v)(bY, lY, "joystick"),
        qY = (0, tY.K)((0, tY.U)(bY, lY, HY), lY),
        BY = qY.classes.filter((YY => !KQ.has(YY))),
        VY = QY.documentElement,
        yY = bY.hudLayouts[lY].hudSafe,
        pY = (0, tY.N)(yY, window.innerWidth, window.innerHeight, rQ(), yY ? (0, tY.X)(QY) : 0);
      (0, tY.cb)({
        ...qY,
        classes: BY
      }, {
        vars: VY,
        safe: VY,
        classes: VY
      }), VY.style.setProperty("--preview-joystick-shift-left", `${pY[3]}px`), VY.style.setProperty("--preview-joystick-shift-bottom", `${pY[2]}px`), VY.style.setProperty("--preview-joystick-scale", String(vY[2])), (0, fQ.f)(VY, QY, bY, lY);
      for (const ZY of LQ) VY.style.setProperty(ZY, YY.documentElement.style.getPropertyValue(ZY) || "0px");
      for (const ZY of mQ) VY.style.setProperty(ZY, YY.documentElement.style.getPropertyValue(ZY))
    }

    function rQ() {
      return (0, tY.R)(vY.d.get("notchSize"), window.innerWidth, window.innerHeight)
    }

    function jQ(YY) {
      return (0, tY.z)(rQ(), (0, tY.X)(YY))
    }

    function cQ(YY, QY, bY) {
      const lY = YY.documentElement.style,
        HY = (0, tY.P)(QY),
        vY = lY.getPropertyValue(HY);
      try {
        return bY((YY => {
          lY.setProperty(HY, String(YY))
        }))
      } finally {
        "" === vY ? lY.removeProperty(HY) : lY.setProperty(HY, vY)
      }
    }

    function hQ(YY, QY) {
      const [bY, lY] = cQ(YY, "hotbar", (QY => {
        const bY = bY => {
          var lY, HY;
          return QY((0, tY.F)(bY, (0, tY.$)())), null !== (lY = null === (HY = YY.querySelector(".HotBarGameItemsContainer")) || void 0 === HY ? void 0 : HY.getBoundingClientRect().width) && void 0 !== lY ? lY : 0
        };
        return [bY(1), bY(xY.f)]
      }));
      return bY <= 0 ? xY.f : Math.min(xY.f, Math.max(1, Math.floor(lY / bY / QY + 1e-6) * QY))
    }
    const wQ = 3,
      dQ = .5,
      gQ = YY => YY.right - YY.left;
    const zQ = (YY, QY) => Math.abs((0, uY.e)(YY).x - (0, uY.e)(QY).x) + Math.abs((0, uY.e)(YY).y - (0, uY.e)(QY).y) + Math.abs(gQ(YY) - gQ(QY));

    function iQ(YY, QY, bY, lY, HY) {
      let {
        canKeep: vY = () => !0,
        passes: qY = wQ,
        before: BY
      } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
      const VY = QY.hudLayouts[bY].hudLocked.filter(vY);
      if (0 === VY.length) return QY;
      const yY = [...FY.c].filter((lY => !VY.includes(lY) && (0, xY.v)(YY, bY, lY).join() === (0, xY.v)(QY, bY, lY).join())),
        pY = YY => {
          const QY = (0, uY.F)(yY.flatMap((QY => YY[QY] ? [YY[QY]] : [])));
          return {
            ...YY,
            cluster: null !== QY && void 0 !== QY ? QY : void 0
          }
        };
      let ZY = null;
      const fY = YY => {
          ZY = YY;
          const QY = HY(YY);
          return QY && {
            ...QY,
            boxes: pY(QY.boxes)
          }
        },
        CY = BY ? {
          ...BY,
          boxes: pY(BY.boxes)
        } : fY(YY),
        oY = CY && fY(QY);
      if (!CY || !oY) return QY;
      const KY = CY.boxes;
      let eY = oY.boxes;
      const DY = CY.keysAbove !== oY.keysAbove,
        GY = DY || Boolean(CY.shopAlone) !== Boolean(oY.shopAlone),
        AY = new Set(VY.filter((YY => !(0, FY.B)(YY) || !("bag" === YY ? DY : GY))));
      let LY = QY;
      for (let FY = 0; FY < qY && AY.size > 0; FY++) {
        var mY, PY;
        const YY = new Map;
        for (const QY of AY) {
          const HY = KY[QY],
            vY = eY[QY],
            qY = HY && vY ? uQ((0, xY.v)(LY, bY, QY), HY, vY, lY) : null;
          qY ? YY.set(QY, qY) : AY.delete(QY)
        }
        if (0 === YY.size) break;
        let HY = LY;
        for (const [QY, lY] of YY) HY = (0, xY.bb)(HY, bY, QY, lY);
        const vY = null === (mY = fY(HY)) || void 0 === mY ? void 0 : mY.boxes;
        if (!vY) return QY;
        let qY = LY;
        for (const [QY, lY] of YY) {
          const YY = vY[QY];
          YY && zQ(KY[QY], YY) < zQ(KY[QY], eY[QY]) - dQ ? qY = (0, xY.bb)(qY, bY, QY, lY) : AY.delete(QY)
        }
        if (qY === LY) break;
        const BY = [...YY.keys()].every((YY => AY.has(YY)));
        LY = BY ? HY : qY;
        const VY = BY ? vY : null === (PY = fY(LY)) || void 0 === PY ? void 0 : PY.boxes;
        if (!VY) return QY;
        eY = VY
      }
      return ZY !== LY && HY(LY), LY
    }

    function uQ(YY, QY, bY, lY) {
      let [HY, vY, qY] = YY;
      const BY = {};
      gQ(bY) > 0 && Math.abs(gQ(QY) - gQ(bY)) > dQ && (BY.scale = Math.max(xY.g, Math.min(xY.f, qY * gQ(QY) / gQ(bY))));
      const VY = (0, uY.e)(QY).x - (0, uY.e)(bY).x,
        yY = (0, uY.e)(QY).y - (0, uY.e)(bY).y;
      return (Math.abs(VY) > dQ || Math.abs(yY) > dQ) && (BY.dx = HY + VY / lY.width, BY.dy = vY + yY / lY.height), void 0 === BY.scale && void 0 === BY.dx ? null : BY
    }
    const OQ = 40,
      WQ = 5,
      tQ = 6,
      EQ = OQ / 2,
      UQ = 8;
    let NQ = 0;

    function IQ() {
      return NQ > 0
    }
    const sQ = YY => 0 === YY.dx && 0 === YY.dy,
      nQ = .001,
      MQ = YY => Math.abs(YY.dx) >= 5e-4 || Math.abs(YY.dy) >= 5e-4 ? YY : {
        dx: YY.dx,
        dy: YY.dy < 0 ? -.001 : nQ
      };

    function aQ(YY) {
      let {
        preview: QY,
        stageRef: bY,
        ringRef: HY,
        centreLineRef: vY,
        snapCentre: qY,
        ready: BY,
        measure: VY,
        k: yY,
        viewport: pY,
        boxes: ZY,
        pieces: fY,
        selected: CY,
        insets: oY,
        layout: KY,
        canMove: eY,
        onSelect: DY,
        onMove: GY
      } = YY;
      const AY = (0, lY.useRef)(null),
        LY = (0, lY.useCallback)((() => null !== AY.current), []),
        mY = (YY, QY) => {
          if (!QY) return null;
          const bY = (0, uY.e)(YY.origin),
            lY = (0, uY.e)(QY),
            HY = (YY.to.dx - YY.from.dx) * pY.width,
            vY = (YY.to.dy - YY.from.dy) * pY.height,
            qY = QY.right - QY.left,
            BY = QY.bottom - QY.top;
          return {
            skew: {
              x: lY.x - bY.x - HY,
              y: lY.y - bY.y - vY
            },
            box: {
              left: bY.x - qY / 2,
              top: bY.y - BY / 2,
              right: bY.x + qY / 2,
              bottom: bY.y + BY / 2
            }
          }
        },
        PY = (YY, bY) => {
          var lY;
          const qY = AY.current;
          if (!qY || qY.pointerId !== YY.pointerId) return;
          AY.current = null, null === (lY = vY.current) || void 0 === lY || lY.classList.remove("Shown", "Snapped");
          const BY = HY.current;
          if (BY && null !== qY.ringStyle && BY.setAttribute("style", qY.ringStyle), bY && qY.moved) {
            const YY = sQ(qY.to) ? null : VY(qY.id),
              QY = YY ? (0, uY.E)(YY, (0, uY.B)(pY.width, pY.height, oY)) : {
                x: 0,
                y: 0
              },
              bY = {
                dx: qY.to.dx + QY.x / pY.width,
                dy: qY.to.dy + QY.y / pY.height
              },
              lY = sQ(qY.to) ? bY : MQ(bY);
            GY(qY.id, lY.dx, lY.dy)
          } else QY(qY.id, null), bY && qY.tapPick && DY(qY.tapPick)
        };
      return {
        busy: LY,
        handlers: {
          onPointerDown: YY => {
            var QY;
            if (!BY || AY.current || !YY.target.closest(".HudPreviewHandle")) return;
            const lY = bY.current.getBoundingClientRect(),
              HY = {
                x: (YY.clientX - lY.left) / yY,
                y: (YY.clientY - lY.top) / yY
              },
              vY = (0, uY.w)(HY, fY, OQ / yY),
              qY = null !== CY ? FY.q.get(CY) : void 0,
              VY = void 0 !== qY && null !== (0, uY.w)(HY, fY.filter((YY => {
                let {
                  id: QY
                } = YY;
                return qY.has(QY)
              })), OQ / yY),
              pY = "menu" === CY && void 0 !== ZY.menu && (0, uY.g)(ZY.menu, HY) && ("menu" === vY || null !== vY && (0, WY.u)(vY, KY.hudElements[vY])),
              oY = VY ? CY : pY ? "menu" : null,
              xY = null !== oY,
              GY = null !== oY && void 0 !== oY ? oY : vY;
            if (!GY) return;
            if (function(YY) {
                NQ++;
                const QY = bY => {
                  bY.pointerId === YY && (NQ = Math.max(0, NQ - 1), window.removeEventListener("pointerup", QY, !0), window.removeEventListener("pointercancel", QY, !0))
                };
                window.addEventListener("pointerup", QY, !0), window.addEventListener("pointercancel", QY, !0)
              }(YY.pointerId), !eY(GY)) return void DY(xY && vY ? vY : GY);
            DY(GY);
            const [LY, mY] = null !== (QY = KY.hudElements[GY]) && void 0 !== QY ? QY : [0, 0], PY = {
              dx: LY,
              dy: mY
            }, rY = {
              skew: {
                x: 0,
                y: 0
              },
              box: ZY[GY]
            };
            AY.current = {
              id: GY,
              pointerId: YY.pointerId,
              startX: YY.clientX,
              startY: YY.clientY,
              origin: ZY[GY],
              from: PY,
              to: PY,
              moved: !1,
              home: sQ(PY) ? {
                centre: (0, uY.e)(ZY[GY]),
                anchor: rY
              } : null,
              away: sQ(PY) ? null : rY,
              anchor: rY,
              ringStyle: null,
              tapPick: xY ? vY : null
            }, YY.currentTarget.setPointerCapture(YY.pointerId)
          },
          onPointerMove: YY => {
            const bY = AY.current;
            if (!bY || bY.pointerId !== YY.pointerId) return;
            const lY = YY.clientX - bY.startX,
              BY = YY.clientY - bY.startY;
            if (!bY.moved && Math.hypot(lY, BY) < WQ) return;
            const ZY = !bY.moved;
            var fY, CY;
            (bY.moved = !0, ZY) && (bY.ringStyle = null !== (fY = null === (CY = HY.current) || void 0 === CY ? void 0 : CY.getAttribute("style")) && void 0 !== fY ? fY : null);
            const FY = (0, uY.B)(pY.width, pY.height, oY);
            if (!bY.home) {
              var KY;
              bY.to = {
                dx: 0,
                dy: 0
              }, QY(bY.id, bY.to);
              const YY = VY(bY.id),
                lY = null !== (KY = mY(bY, YY)) && void 0 !== KY ? KY : {
                  skew: {
                    x: 0,
                    y: 0
                  },
                  box: bY.origin
                },
                HY = (0, uY.e)(bY.origin);
              bY.home = {
                centre: YY ? (0, uY.e)(YY) : {
                  x: HY.x - bY.from.dx * pY.width,
                  y: HY.y - bY.from.dy * pY.height
                },
                anchor: lY
              }
            }
            const eY = bY.home;
            let DY = !1;
            const GY = YY => {
                DY = !1;
                let HY = (0, uY.r)(YY.box, lY / yY, BY / yY, FY);
                const vY = pY.width / 2;
                if (qY && Math.abs((0, uY.e)(bY.origin).x + HY.x - vY) <= UQ / yY) {
                  const QY = vY - (0, uY.e)(bY.origin).x,
                    lY = (0, uY.r)(YY.box, QY, HY.y, FY);
                  DY = Math.abs(lY.x - QY) < .01, DY && (HY = lY)
                }
                const VY = (0, uY.v)(bY.from, HY.x - YY.skew.x, HY.y - YY.skew.y, pY.width, pY.height);
                bY.to = MQ(VY), bY.anchor = YY, QY(bY.id, bY.to)
              },
              LY = (0, uY.r)(eY.anchor.box, lY / yY, BY / yY, FY),
              PY = vY.current,
              rY = (0, uY.e)(bY.origin),
              jY = ((0, xY.J)(bY.id) ? EQ : tQ) / yY;
            if (Math.abs(rY.x + LY.x - eY.centre.x) <= jY && Math.abs(rY.y + LY.y - eY.centre.y) <= jY) bY.to = {
              dx: 0,
              dy: 0
            }, bY.anchor = eY.anchor, DY = qY && Math.abs(eY.centre.x - pY.width / 2) < 1, QY(bY.id, bY.to);
            else if (bY.away) GY(bY.away);
            else {
              var cY;
              GY(eY.anchor), bY.away = null !== (cY = mY(bY, VY(bY.id))) && void 0 !== cY ? cY : eY.anchor, GY(bY.away)
            }
            null === PY || void 0 === PY || PY.classList.add("Shown"), null === PY || void 0 === PY || PY.classList.toggle("Snapped", DY), (YY => {
              const QY = HY.current;
              if (QY) {
                const {
                  skew: bY,
                  box: lY
                } = YY.anchor;
                QY.style.left = lY.left * yY + "px", QY.style.top = lY.top * yY + "px", QY.style.width = (lY.right - lY.left) * yY + "px", QY.style.height = (lY.bottom - lY.top) * yY + "px", QY.style.translate = `${((YY.to.dx-YY.from.dx)*pY.width+bY.x)*yY}px ${((YY.to.dy-YY.from.dy)*pY.height+bY.y)*yY}px`
              }
            })(bY)
          },
          onPointerUp: YY => {
            PY(YY, !0)
          },
          onPointerCancel: YY => {
            PY(YY, !1)
          }
        }
      }
    }
    var XQ = bY(9520),
      TQ = bY(12106),
      RQ = bY(12134),
      SQ = bY(12138);
    const JQ = "<!DOCTYPE html><html><head></head><body></body></html>";

    function kQ(YY, QY) {
      return Object.keys(YY).filter((YY => YY !== QY)).map((QY => YY[QY]))
    }

    function Yb(YY) {
      return YY.map((YY => {
        let {
          id: QY,
          box: bY
        } = YY;
        return `${QY}:${bY.left},${bY.top},${bY.right},${bY.bottom}`
      })).join(";")
    }

    function Qb(YY) {
      const QY = [],
        bY = QY => (0, xY.J)(QY) && !YY.documentElement.classList.contains((0, tY.M)(QY));
      for (const BY of YY.querySelectorAll(`[${FY.f}]`)) {
        if (BY.matches(".TouchInventoryKey.Hidden")) continue;
        const YY = bY(BY.getAttribute(FY.f)) ? BY.querySelector(".ScaleOnHover") : null,
          lY = (null !== YY && void 0 !== YY ? YY : BY).getBoundingClientRect();
        (lY.width > 0 || lY.height > 0) && QY.push({
          id: BY.getAttribute(FY.f),
          box: (0, uY.j)(lY)
        })
      }
      const lY = YY => (0, uY.F)(QY.filter((QY => {
          let {
            id: bY
          } = QY;
          return YY(bY)
        })).map((YY => {
          let {
            box: QY
          } = YY;
          return QY
        }))),
        HY = {};
      for (const BY of new Set(QY.map((YY => YY.id)))) HY[BY] = lY((YY => YY === BY));
      for (const [BY, VY] of FY.q) {
        const YY = lY((YY => VY.has(YY)));
        YY && (HY[BY] = YY)
      }
      const vY = YY.querySelector(".TouchInventoryKeys"),
        qY = vY ? (0, uY.j)(vY.getBoundingClientRect()) : null;
      return {
        boxes: HY,
        pieces: QY,
        pairHome: qY
      }
    }

    function bb(YY, QY, bY) {
      const lY = QY.right - QY.left,
        HY = QY.bottom - QY.top;
      return cQ(YY, "cluster", (QY => {
        const vY = bY => {
            QY(bY);
            const lY = [...YY.querySelectorAll(`[${FY.f}]:not(.HudPreviewGhost)`)].filter((YY => FY.c.has(YY.getAttribute(FY.f)))).map((YY => (0, uY.j)(YY.getBoundingClientRect()))),
              HY = (0, uY.F)(lY);
            return HY ? {
              w: HY.right - HY.left,
              h: HY.bottom - HY.top
            } : null
          },
          qY = YY => !YY || YY.w <= lY && YY.h <= HY,
          BY = vY(1),
          VY = vY(xY.f);
        if (!BY || qY(VY)) return xY.f;
        const yY = (YY, QY, bY) => QY > YY ? 1 + (bY - YY) * (xY.f - 1) / (QY - YY) : xY.f;
        let pY = Math.floor(Math.min(xY.f, yY(BY.w, VY.w, lY), yY(BY.h, VY.h, HY)) / bY + 1e-6) * bY;
        for (; pY > 1 && !qY(vY(pY));) pY = Math.round(100 * (pY - bY)) / 100;
        return Math.max(1, pY)
      }))
    }

    function lb(YY) {
      AQ(document, YY, {
        keysAbove: !1
      });
      const QY = parseFloat(getComputedStyle(YY.documentElement).getPropertyValue("--touch-hotbar-ends-spare")),
        bY = Number.isFinite(QY) && QY < 0;
      return AQ(document, YY, {
        keysAbove: bY
      }), (0, RQ.d)(YY, {
        inGame: !1
      }), bY
    }

    function Hb(YY) {
      const QY = YY.querySelector(".TouchInventoryKey.ShopKey");
      return null !== QY && "1" === getComputedStyle(QY).getPropertyValue("--touch-shop-above").trim()
    }

    function vb(YY, QY) {
      let {
        layout: bY,
        orientation: HY,
        viewport: vY,
        replicaKey: qY,
        joystickFixed: BY,
        busy: VY
      } = QY;
      const [yY, pY] = (0, lY.useState)(null), [ZY, fY] = (0, lY.useState)({
        boxes: {},
        pieces: []
      }), [CY, oY] = (0, lY.useState)({
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }), [xY, KY] = (0, lY.useState)(!1), [eY, DY] = (0, lY.useState)(!1), [GY, AY] = (0, lY.useState)(!1), LY = (0, lY.useCallback)((YY => {
        DY(YY), YY && AY(!0)
      }), []), mY = bY.hudLayouts[HY].hudSafe;
      (0, lY.useLayoutEffect)((() => function(YY, QY) {
        const bY = YY.contentDocument;
        try {
          bY.open(), bY.write(JQ), bY.close()
        } catch {
          const bY = () => {
            const lY = YY.contentDocument;
            "about:srcdoc" === (null === lY || void 0 === lY ? void 0 : lY.URL) && "complete" === lY.readyState && (YY.removeEventListener("load", bY), QY(lY))
          };
          return YY.addEventListener("load", bY), YY.srcdoc = JQ, () => {
            YY.removeEventListener("load", bY)
          }
        }
        return QY(bY), () => {}
      }(YY.current, pY)), [YY]);
      const PY = (0, lY.useCallback)((() => {
          yY && ((0, WY.v)(yY), fY(Qb(yY)), oY(function(YY, QY) {
            const bY = jQ(YY),
              [lY, HY, vY, qY] = QY ? (0, tY.D)(QY, window.innerWidth, window.innerHeight, bY) : bY;
            return {
              top: lY,
              right: HY,
              bottom: vY,
              left: qY
            }
          }(yY, mY)))
        }), [yY, mY]),
        rY = (0, lY.useCallback)((() => {
          yY && KY(lb(yY))
        }), [yY]),
        jY = (0, lY.useRef)((() => {}));
      return jY.current = () => {
        rY(), VY() || PY()
      }, (0, lY.useLayoutEffect)((() => {
        if (yY) return GQ(document, yY, (() => {
          jY.current()
        }), LY)
      }), [yY, LY]), (0, lY.useLayoutEffect)(rY, [rY, vY]), (0, lY.useLayoutEffect)((() => {
        yY && (AQ(document, yY, {
          keysAbove: xY
        }), PQ(document, yY, bY, HY, BY), rY(), PY())
      }), [yY, bY, HY, xY, qY, BY, vY, PY, rY]), (0, lY.useEffect)((() => {
        var YY;
        if (!yY) return;
        const QY = new ResizeObserver((() => {
          VY() || PY()
        }));
        for (const bY of yY.querySelectorAll(`[${FY.f}]`)) QY.observe(bY);
        return null === (YY = yY.fonts) || void 0 === YY || YY.ready.then(PY), () => {
          QY.disconnect()
        }
      }), [yY, PY, VY, qY]), {
        doc: yY,
        boxes: ZY.boxes,
        pieces: ZY.pieces,
        insets: CY,
        keysAbove: xY,
        ready: eY,
        settled: GY
      }
    }
    const qb = 250,
      Bb = 18,
      Vb = 7.5,
      yb = 14,
      pb = ["Above", "Below", "Left", "Right"];

    function Zb(YY, QY, bY, lY, HY) {
      const vY = bY[YY],
        qY = (vY.left + vY.right) / 2,
        BY = (vY.top + vY.bottom) / 2,
        VY = (QY.length * Vb + yb) / lY,
        yY = Bb / lY,
        pY = {
          Above: {
            left: qY - VY / 2,
            top: vY.top - yY,
            right: qY + VY / 2,
            bottom: vY.top
          },
          Below: {
            left: qY - VY / 2,
            top: vY.bottom,
            right: qY + VY / 2,
            bottom: vY.bottom + yY
          },
          Left: {
            left: vY.left - VY,
            top: BY - yY / 2,
            right: vY.left,
            bottom: BY + yY / 2
          },
          Right: {
            left: vY.right,
            top: BY - yY / 2,
            right: vY.right + VY,
            bottom: BY + yY / 2
          }
        },
        ZY = kQ(bY, YY),
        fY = {
          left: 0,
          top: 0,
          right: HY.width,
          bottom: HY.height
        };
      return pb[(0, uY.t)(pb.map((YY => pY[YY])), ZY, {
        bounds: fY
      })]
    }

    function fb() {
      const [YY, QY] = (0, gY.c)();
      return (0, lY.useMemo)((() => ({
        width: YY,
        height: QY
      })), [YY, QY])
    }

    function Cb(YY) {
      var QY;
      const {
        layout: bY,
        orientation: HY,
        selected: vY,
        onSelect: BY,
        onMove: VY,
        canMove: yY,
        actionButtons: pY,
        joystickFixed: ZY,
        presence: CY,
        keyNames: eY,
        maxHeight: DY,
        fill: GY = !1,
        apiRef: AY
      } = YY, {
        t: LY
      } = (0, qY.B)(), mY = fb(), PY = (null !== (QY = (0, zY.f)("maxAuraLevel")) && void 0 !== QY ? QY : 0) > 0, rY = bY.hudLayouts[HY], jY = (0, lY.useRef)(null), cY = (0, lY.useRef)(null), wY = (0, lY.useRef)(null), dY = (0, lY.useRef)(null), gY = (0, lY.useRef)(null), EY = (0, lY.useRef)(null), UY = (0, iY.b)(jY).width, NY = GY ? 1 : UY > 0 ? (0, uY.A)(UY, mY.width, mY.height, DY) : 0, IY = (0, lY.useRef)((() => !1)), sY = (0, lY.useCallback)((() => IY.current()), []), nY = `${pY}:${ZY}:${PY}`, {
        doc: MY,
        boxes: aY,
        pieces: XY,
        insets: TY,
        keysAbove: RY,
        ready: SY,
        settled: JY
      } = vb(wY, {
        layout: bY,
        orientation: HY,
        viewport: mY,
        replicaKey: nY,
        joystickFixed: ZY,
        busy: sY
      }), kY = (0, lY.useCallback)((function(YY) {
        MY && function(YY, QY, bY, lY, HY) {
          PQ(document, YY, QY, bY, lY), "shop" === HY ? lb(YY) : ("bag" !== HY && "inventory" !== HY && "hotbar" !== HY || (0, TQ.f)(YY), (0, SQ.d)(YY))
        }(MY, YY, HY, ZY, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
      }), [MY, HY, ZY]), YQ = (0, lY.useCallback)((YY => {
        if (!MY || !JY) return null;
        kY(YY);
        const QY = lb(MY),
          bY = function(YY, QY) {
            let {
              boxes: bY,
              pieces: lY,
              pairHome: HY
            } = YY;
            const vY = lY.find((YY => FY.o.has(YY.id)));
            if (!vY || !HY) return bY;
            const qY = (0, uY.e)(HY),
              BY = QY(vY.id),
              VY = gQ(vY.box) / BY / 2,
              yY = (vY.box.bottom - vY.box.top) / BY / 2;
            return {
              ...bY,
              inventory: {
                left: qY.x - VY,
                top: qY.y - yY,
                right: qY.x + VY,
                bottom: qY.y + yY
              }
            }
          }(Qb(MY), (QY => (0, xY.v)(YY, HY, QY)[2]));
        return {
          boxes: bY,
          keysAbove: QY,
          shopAlone: Hb(MY)
        }
      }), [MY, JY, kY, HY]), bQ = (0, lY.useRef)(null), lQ = (0, lY.useRef)(null), HQ = (0, lY.useRef)(bY);
      HQ.current = bY;
      const vQ = (0, lY.useCallback)((() => {
        null !== bQ.current && (cancelAnimationFrame(bQ.current), bQ.current = null)
      }), []);
      (0, lY.useEffect)((() => vQ), [bY, vQ]);
      const BQ = (0, lY.useRef)(-1 / 0),
        {
          lockable: yQ
        } = YY,
        pQ = (0, lY.useCallback)((function(YY) {
          let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (kY(YY, QY), BQ.current = performance.now(), !JY || 0 === bY.hudLayouts[HY].hudLocked.length) return;
          const lY = bY;
          vQ(), bQ.current = requestAnimationFrame((() => {
            var bY;
            if (bQ.current = null, HQ.current !== lY) return;
            const vY = (null === (bY = lQ.current) || void 0 === bY ? void 0 : bY.from) === lY ? lQ.current.measured : YQ(lY);
            vY && (lQ.current = {
              from: lY,
              measured: vY
            }), kY(vY ? iQ(lY, YY, HY, mY, YQ, {
              canKeep: yQ,
              passes: 1,
              before: vY
            }) : YY, QY)
          }))
        }), [kY, JY, bY, HY, mY, YQ, yQ, vQ]),
        fQ = aQ({
          preview: (YY, QY) => {
            QY ? pQ((0, xY.bb)(bY, HY, YY, QY), YY) : (vQ(), kY(bY, YY))
          },
          stageRef: cY,
          ringRef: dY,
          centreLineRef: gY,
          snapCentre: bY.hudSnapCentre,
          ready: JY,
          measure: YY => {
            const QY = MY && SY ? Qb(MY).boxes[YY] : void 0;
            return QY && (0, uY.m)(QY, mY.width, mY.height) ? QY : null
          },
          k: NY,
          viewport: mY,
          boxes: aY,
          pieces: XY,
          selected: vY,
          insets: TY,
          layout: rY,
          canMove: yY,
          onSelect: BY,
          onMove: (YY, QY, bY) => {
            vQ(), VY(YY, QY, bY)
          }
        });
      (0, lY.useLayoutEffect)((() => {
        IY.current = fQ.busy
      }), [fQ.busy]);
      const CQ = (0, lY.useRef)([]),
        oQ = (0, lY.useRef)(rY.hudElements);
      (0, lY.useEffect)((() => {
        for (const HY of Object.keys(rY.hudElements)) {
          var YY, QY, bY, lY;
          (null !== (YY = null === (QY = rY.hudElements[HY]) || void 0 === QY ? void 0 : QY[2]) && void 0 !== YY ? YY : 1) > (null !== (bY = null === (lY = oQ.current[HY]) || void 0 === lY ? void 0 : lY[2]) && void 0 !== bY ? bY : 1) && yY(HY) && !(0, WY.u)(HY, rY.hudElements[HY]) && CQ.current.push(...(0, FY.F)(HY, RY, yY))
        }
        oQ.current = rY.hudElements
      }), [rY.hudElements, yY, RY]), (0, lY.useEffect)((() => {
        if (!SY) return;
        const YY = (0, uY.B)(mY.width, mY.height, TY);
        for (const bY of (0, FY.E)(CQ.current.splice(0), aY, YY, yY)) {
          const lY = aY[bY];
          if (!lY || fQ.busy() || !(0, uY.m)(lY, mY.width, mY.height)) continue;
          const HY = (0, uY.E)(lY, YY);
          if (0 !== HY.x || 0 !== HY.y) {
            var QY;
            const [YY, lY] = null !== (QY = rY.hudElements[bY]) && void 0 !== QY ? QY : [0, 0];
            VY(bY, YY + HY.x / mY.width, lY + HY.y / mY.height)
          }
        }
      }), [aY, SY]), (0, lY.useImperativeHandle)(AY, (() => ({
        setScale: (YY, QY) => {
          pQ((0, xY.bb)(bY, HY, YY, {
            scale: QY
          }))
        },
        setKeyStyle: YY => {
          kY({
            ...bY,
            ...YY
          })
        },
        keepLocks: (YY, QY) => (vQ(), iQ(YY, QY, HY, mY, YQ, {
          canKeep: yQ
        })),
        setSafe: YY => {
          const QY = (0, tY.D)(YY, mY.width, mY.height, jQ(null !== MY && void 0 !== MY ? MY : document));
          pQ((0, xY.gb)(bY, HY, YY)), EY.current && (EY.current.style.inset = QY.map((YY => YY * NY + "px")).join(" "))
        }
      })), [kY, pQ, YQ, vQ, yQ, MY, bY, HY, mY, NY]);
      const FQ = (0, xY.k)(rY.hudElements),
        xQ = vY ? aY[vY] : void 0,
        KQ = vY ? (0, FY.x)(vY, pY, LY, eY) : "",
        eQ = (0, ZQ.p)(mY.width, mY.height),
        DQ = vY ? (0, OY.f)(vY, XY, rY, null !== CY.legacyRow && eQ) : [],
        GQ = new Set((0, WY.r)(rY.hudElements)),
        AQ = DQ.join(),
        LQ = (0, lY.useRef)(YY.onReady);
      LQ.current = YY.onReady, (0, lY.useEffect)((() => {
        var YY;
        null === (YY = LQ.current) || void 0 === YY || YY.call(LQ, JY)
      }), [JY]);
      const mQ = (0, lY.useRef)(YY.onMeasured);
      (0, lY.useLayoutEffect)((() => {
        mQ.current = YY.onMeasured
      }));
      const rQ = (0, lY.useRef)({
          layout: null,
          input: "",
          caps: {}
        }),
        cQ = [Yb(XY), mY.width, mY.height, TY.top, TY.right, TY.bottom, TY.left, SY, nY].join("|");
      (0, lY.useEffect)((() => {
        const YY = AQ ? AQ.split(",") : [],
          QY = () => {
            var QY;
            null === (QY = mQ.current) || void 0 === QY || QY.call(mQ, aY, YY, rQ.current.caps)
          };
        let bY;
        const lY = () => {
          const YY = HQ.current;
          if (!MY || YY === rQ.current.layout && cQ === rQ.current.input) return !1;
          const HY = BQ.current + qb - performance.now();
          return YY === rQ.current.layout && (HY > 0 || sY()) ? (bY = setTimeout((() => {
            lY() && QY()
          }), Math.max(HY, qb / 4)), !1) : (rQ.current = {
            layout: YY,
            input: cQ,
            caps: {
              hotbar: hQ(MY, VQ),
              cluster: bb(MY, (0, uY.B)(mY.width, mY.height, TY), VQ)
            }
          }, !0)
        };
        return lY(), QY(), () => {
          clearTimeout(bY)
        }
      }), [aY, AQ, MY, mY, TY, cQ, sY]);
      const wQ = YY => ({
        left: YY.left * NY,
        top: YY.top * NY,
        width: (YY.right - YY.left) * NY,
        height: (YY.bottom - YY.top) * NY
      });
      return (0, KY.jsx)("div", {
        ref: jY,
        className: fY()("HudPreviewBox", {
          Fill: GY
        }),
        style: {
          height: mY.height * NY
        },
        children: (0, KY.jsxs)("div", {
          ref: cY,
          className: "HudPreviewStage",
          style: {
            width: mY.width * NY,
            height: mY.height * NY
          },
          children: [(0, KY.jsx)("iframe", {
            ref: wY,
            className: "HudPreviewFrame",
            title: LY("hudLayout:preview"),
            "aria-hidden": !0,
            tabIndex: -1,
            style: {
              width: mY.width,
              height: mY.height,
              transform: `scale(${NY})`
            }
          }), MY && (0, hY.createPortal)((0, KY.jsx)(qQ, {
            presence: CY,
            portraitPhone: eQ,
            hidden: FQ,
            actionButtons: pY,
            joystickFixed: ZY,
            keysAbove: RY,
            auraBar: PY,
            legacyRow: QQ(CY.legacyRow, rY),
            moved: GQ
          }), MY.body), (0, KY.jsxs)("div", {
            className: "HudPreviewOverlay",
            ...fQ.handlers,
            ...XQ.c,
            children: [(0, KY.jsx)("div", {
              ref: EY,
              className: "HudPreviewSafeZone",
              style: {
                top: TY.top * NY,
                right: TY.right * NY,
                bottom: TY.bottom * NY,
                left: TY.left * NY
              }
            }), XY.map(((YY, QY) => {
              let {
                id: bY,
                box: lY
              } = YY;
              return (0, KY.jsx)("div", {
                className: "HudPreviewHandle",
                style: wQ((0, uY.s)(lY, OQ / NY))
              }, `${bY}:${QY}`)
            })), rY.hudLocked.map((YY => {
              const QY = aY[YY];
              return QY && (0, KY.jsx)("span", {
                className: "HudPreviewLockBadge",
                style: {
                  left: QY.right * NY,
                  top: QY.top * NY
                },
                children: (0, KY.jsx)(oY.e, {
                  name: "lock"
                })
              }, YY)
            })), (0, KY.jsx)("div", {
              ref: gY,
              className: "HudPreviewCentreLine",
              style: {
                left: mY.width / 2 * NY
              }
            }), vY && xQ && (0, KY.jsx)("div", {
              ref: dY,
              className: fY()("HudPreviewRing", {
                Fixed: !yY(vY),
                Overlap: DQ.length > 0
              }),
              style: wQ(xQ),
              children: (0, KY.jsx)("span", {
                className: fY()("HudPreviewRingLabel", Zb(vY, KQ, aY, NY, mY)),
                children: KQ
              })
            })]
          })]
        })
      })
    }
    var ob = bY(5443);
    const Fb = 6;
    const xb = "hudFullScreen";

    function Kb(YY) {
      let {
        onScale: QY,
        onHidden: bY,
        onReset: HY,
        locked: vY,
        lockable: BY,
        onLocked: VY,
        onClose: yY,
        ...ZY
      } = YY;
      const {
        t: fY
      } = (0, qY.B)(), CY = (0, lY.useRef)(null);
      (0, wY.s)("popup", CY, yY),
      function(YY) {
        const QY = (0, lY.useRef)(YY);
        QY.current = YY, (0, lY.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [xb]: !0
          }, "");
          let YY = !1;
          const bY = () => {
            YY = !0, QY.current()
          };
          return window.addEventListener("popstate", bY), () => {
            var QY;
            window.removeEventListener("popstate", bY), !YY && null !== (QY = window.history.state) && void 0 !== QY && QY[xb] && window.history.back()
          }
        }), [])
      }(yY), (0, lY.useEffect)((() => {
        function YY(YY) {
          "Escape" === YY.key && (YY.stopPropagation(), yY())
        }
        return window.addEventListener("keydown", YY, !0), () => {
          window.removeEventListener("keydown", YY, !0)
        }
      }), [yY]);
      const {
        selected: oY
      } = ZY, FY = (0, lY.useRef)(null), xY = (0, lY.useRef)(null), [eY, DY] = (0, lY.useState)(!1);
      (0, ob.c)(xY, !eY);
      const [GY, AY] = (0, lY.useState)(null), [LY, mY] = (0, lY.useState)([]), [PY, rY] = BQ(), jY = (0, lY.useRef)(ZY.selected);
      jY.current = ZY.selected;
      const cY = (0, lY.useRef)({}),
        gY = (0, lY.useCallback)((() => {
          const YY = FY.current;
          YY && AY(function(YY, QY, bY) {
            var lY;
            const {
              innerWidth: HY,
              innerHeight: vY
            } = window, qY = YY.offsetWidth, BY = YY.offsetHeight, VY = Math.max(rQ()[0], Fb), yY = [];
            for (const fY of [VY, .2 * vY, .5 * vY - BY / 2, .33 * vY])
              for (const YY of [.5, .3, .7]) yY.push({
                left: Math.max(0, Math.min(HY - qY - Fb, Math.max(Fb, HY * YY - qY / 2))),
                top: fY
              });
            const pY = yY.map((YY => ({
                left: YY.left - Fb,
                top: YY.top - Fb,
                right: YY.left + qY + Fb,
                bottom: YY.top + BY + Fb
              }))),
              ZY = kQ(QY, bY);
            return yY[(0, uY.t)(pY, ZY, {
              avoid: bY && null !== (lY = QY[bY]) && void 0 !== lY ? lY : null
            })]
          }(YY, cY.current, jY.current))
        }), []),
        zY = (0, lY.useCallback)(((YY, QY, bY) => {
          mY(QY), rY(bY), cY.current = YY, gY()
        }), [gY, rY]);
      return (0, lY.useLayoutEffect)(gY, [ZY.selected, gY]), (0, hY.createPortal)((0, KY.jsxs)("div", {
        ref: CY,
        className: "HudFullScreenEditor",
        children: [(0, KY.jsx)(Cb, {
          ...ZY,
          maxHeight: window.innerHeight,
          fill: !0,
          onMeasured: zY,
          onReady: DY,
          lockable: BY
        }), (0, KY.jsxs)(dY.c, {
          level: 2,
          surface: "hud",
          ref: FY,
          className: "HudFullScreenToolbar",
          style: null === GY ? void 0 : {
            left: GY.left,
            top: GY.top,
            transform: "none"
          },
          children: [(0, KY.jsx)("div", {
            ref: xY,
            className: "HudFullScreenControls",
            children: (0, KY.jsx)(pQ, {
              selected: oY,
              layout: ZY.layout.hudLayouts[ZY.orientation],
              actionButtons: ZY.actionButtons,
              keyNames: ZY.keyNames,
              overlaps: LY,
              scaleCaps: PY,
              onScale: QY,
              onHidden: bY,
              onReset: HY,
              locked: vY,
              lockable: BY,
              onLocked: VY,
              joystickFixed: ZY.joystickFixed
            })
          }), (0, KY.jsx)(pY.e, {
            className: "HudFullScreenDone",
            onClick: yY,
            padDefaultFocus: !0,
            children: fY("hudLayout:done")
          })]
        })]
      }), document.body)
    }
    var eb = bY(12147);
    const Db = [{
        colour: bY(4225).d,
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
      Gb = 250;

    function Ab(YY) {
      let {
        colour: QY,
        previewApi: bY
      } = YY;
      const {
        t: vY
      } = (0, qY.B)(), [BY, VY] = (0, lY.useState)(null), yY = (0, lY.useRef)(null), pY = (0, lY.useRef)(), ZY = (0, lY.useRef)(!1), fY = (0, lY.useCallback)((() => {
        clearTimeout(pY.current), null !== yY.current && ((0, xY.R)(yY.current), yY.current = null)
      }), []);
      return (0, lY.useEffect)((() => fY), [fY]), (0, KY.jsx)(eb.e, {
        label: vY("hudLayout:keyColour"),
        value: null !== BY && void 0 !== BY ? BY : QY,
        swatches: Db.map((YY => ({
          colour: YY.colour,
          label: vY(`hudLayout:keyColour_${YY.name}`)
        }))),
        customLabel: vY("hudLayout:keyColourCustom"),
        onChange: YY => {
          var QY;
          yY.current = YY, VY(YY), null === (QY = bY.current) || void 0 === QY || QY.setKeyStyle({
            hudKeyColour: YY
          }), clearTimeout(pY.current), pY.current = setTimeout((() => {
            fY(), VY(null)
          }), Gb), ZY.current || (ZY.current = !0, (0, HY.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: "colour"
          }))
        }
      })
    }
    const Lb = bY(1400).b ? ".SettingsMenu" : ".SettingsMenuRight",
      mb = 150,
      Pb = 1500;
    const rb = YY => `${Math.round(100*YY)}%`;

    function jb(YY) {
      let {
        info: QY,
        tuple: bY,
        props: lY
      } = YY;
      const {
        t: HY
      } = (0, qY.B)();
      return (0, KY.jsx)(VY.k, {
        name: HY("hudLayout:size"),
        min: xY.g,
        max: xY.f,
        step: VQ,
        initValue: bY[2],
        disabled: lY.locked.has(QY.id),
        selectableMax: lY.scaleCaps[QY.id],
        cappedNote: HY("hudLayout:sizeCapped"),
        format: rb,
        onChange: YY => {
          lY.onScalePreview(QY.id, YY)
        },
        onChangeComplete: YY => {
          lY.onScale(QY.id, YY)
        }
      })
    }

    function cb(YY) {
      const {
        t: QY
      } = (0, qY.B)(), {
        present: bY,
        elements: HY,
        selected: vY,
        onSelect: BY,
        onHidden: VY,
        onReset: yY,
        note: pY,
        actionButtons: ZY,
        keyNames: CY,
        sizeBesidePreview: oY,
        locked: eY,
        lockable: mY,
        onLocked: PY
      } = YY, {
        rowIconsOpen: rY,
        onRowIconsOpen: jY
      } = YY, cY = (0, lY.useRef)(null), hY = null !== vY && (rY || !(0, xY.J)(vY));
      return (0, lY.useEffect)((() => {
        var YY;
        const QY = vY ? null === (YY = cY.current) || void 0 === YY ? void 0 : YY.querySelector(`[data-hud-row="${vY}"]`) : null;
        if (!QY) return;
        const bY = QY.closest(Lb),
          lY = performance.now();
        let HY = null;
        const qY = () => {
            clearInterval(VY), null === bY || void 0 === bY || bY.removeEventListener("scroll", BY)
          },
          BY = () => {
            IQ() || qY()
          },
          VY = setInterval((() => {
            const YY = performance.now();
            YY - lY > Pb ? qY() : IQ() ? HY = null : null === HY ? HY = YY : YY - HY >= mb && (qY(), function(YY) {
              var QY;
              const bY = YY.closest(Lb),
                lY = null === (QY = YY.closest(".HudLayoutSettings")) || void 0 === QY ? void 0 : QY.querySelector(".HudLayoutPreviewBox");
              if (!bY || !lY) return;
              const HY = lY.getBoundingClientRect().bottom + 8,
                vY = bY.getBoundingClientRect().bottom - 8,
                qY = YY.getBoundingClientRect();
              qY.top < HY ? bY.scrollBy({
                top: qY.top - HY,
                behavior: "smooth"
              }) : qY.bottom > vY && bY.scrollBy({
                top: Math.min(qY.bottom - vY, qY.top - HY),
                behavior: "smooth"
              })
            }(QY))
          }), 50);
        return null === bY || void 0 === bY || bY.addEventListener("scroll", BY, {
          passive: !0
        }), qY
      }), [vY, hY]), (0, KY.jsx)("div", {
        ref: cY,
        className: "SettingBoxGroup HudElementList",
        children: FY.l.filter((YY => bY.has(YY.id) && (rY || !(0, xY.J)(YY.id)))).map((bY => {
          const lY = (0, xY.z)(HY, bY.id),
            qY = (0, xY.o)(HY, bY.id),
            cY = bY.id === vY,
            hY = !oY,
            wY = pY(bY.id, cY);
          return (0, KY.jsxs)("div", {
            "data-hud-row": bY.id,
            className: fY()("SettingBox HudElementRow", {
              Open: cY,
              Hidden: qY,
              Child: void 0 !== bY.parent,
              Grandchild: (0, FY.r)(bY.id).length > 1
            }),
            children: [(0, KY.jsxs)("div", {
              className: "HudElementRowHead",
              children: [(0, KY.jsx)("button", {
                type: "button",
                className: "HudElementRowName",
                "aria-expanded": hY ? cY : void 0,
                onClick: () => {
                  BY(bY.id)
                },
                children: (0, KY.jsxs)("span", {
                  className: "HudElementRowLabel",
                  children: [(0, FY.x)(bY.id, ZY, QY, CY), 1 !== lY[2] && !(cY && hY) && (0, KY.jsxs)(KY.Fragment, {
                    children: [" ", (0, KY.jsx)("span", {
                      className: "HudElementRowSize",
                      children: rb(lY[2])
                    })]
                  }), hY && (0, KY.jsxs)(KY.Fragment, {
                    children: [" ", (0, KY.jsx)("span", {
                      className: "HudElementRowChevron",
                      children: "\u25be"
                    })]
                  })]
                })
              }), (0, KY.jsx)(AY, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: bY.id,
                actionButtons: ZY,
                keyNames: CY,
                locked: eY.has(bY.id),
                lockable: mY(bY.id),
                onLocked: PY
              }), "menu" === bY.id && (0, KY.jsx)(LY, {
                className: "HudElementRowIcon",
                open: rY,
                name: (0, FY.x)(bY.id, ZY, QY, CY),
                onToggle: jY
              }), "menu" !== bY.id && (0, KY.jsx)(DY, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: bY.id,
                elements: HY,
                actionButtons: ZY,
                keyNames: CY,
                onHidden: VY
              }), (0, KY.jsx)(GY, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                onlyWhenMoved: !0,
                locked: eY.has(bY.id),
                id: bY.id,
                elements: HY,
                actionButtons: ZY,
                keyNames: CY,
                onReset: yY
              })]
            }), cY && hY && (0, KY.jsx)(jb, {
              info: bY,
              tuple: lY,
              props: YY
            }), wY && (0, KY.jsx)("div", {
              className: "HudElementNote",
              children: wY
            })]
          }, bY.id)
        }))
      })
    }
    const hb = 130,
      wb = 190,
      db = 12;

    function gb(YY) {
      let {
        preview: QY,
        quick: bY,
        onFullScreen: HY,
        resting: vY,
        onSidePanel: BY
      } = YY;
      const {
        t: VY
      } = (0, qY.B)(), yY = fb(), ZY = (0, lY.useRef)(null), {
        width: fY
      } = (0, iY.b)(ZY), CY = Math.floor(yY.width * Math.min(1, QY.maxHeight / yY.height)), FY = fY - CY - db, xY = FY >= hb, eY = fY > 0;
      (0, lY.useEffect)((() => {
        eY && BY(xY)
      }), [eY, xY, BY]);
      const DY = (0, uY.A)(xY ? CY : fY, yY.width, yY.height, QY.maxHeight),
        GY = vY ? (0, KY.jsx)("div", {
          className: "HudPreviewResting",
          style: {
            height: yY.height * DY
          }
        }) : (0, KY.jsx)(Cb, {
          ...QY
        }),
        AY = YY => (0, KY.jsxs)(pY.Y, {
          className: "HudLayoutFullScreenButton",
          ariaLabel: VY("hudLayout:fullScreen"),
          analyticsClick: {
            id: "hud_layout.full_screen"
          },
          onClick: HY,
          children: [(0, KY.jsx)(oY.e, {
            name: "expand"
          }), YY && (0, KY.jsx)("span", {
            children: VY("hudLayout:fullScreen")
          })]
        });
      return (0, KY.jsxs)("div", {
        ref: ZY,
        className: "SettingBox HudLayoutPreviewBox",
        children: [fY > 0 && xY && (0, KY.jsxs)("div", {
          className: "HudLayoutPreviewRow",
          children: [(0, KY.jsx)("div", {
            style: {
              width: CY
            },
            children: GY
          }), (0, KY.jsx)("div", {
            className: "HudLayoutSidePanel",
            children: (0, KY.jsx)(pQ, {
              selected: QY.selected,
              ...bY,
              joystickFixed: QY.joystickFixed,
              extra: AY(!QY.selected || FY >= wb + 88)
            })
          })]
        }), fY > 0 && !xY && (0, KY.jsxs)(KY.Fragment, {
          children: [GY, (0, KY.jsx)("div", {
            className: "HudLayoutCornerButton",
            children: AY(!1)
          })]
        })]
      })
    }
    var zb = bY(4287),
      ib = bY(6583);
    const ub = 2,
      Ob = YY => {
        const QY = tY.t * ("sides" === YY ? window.innerWidth : window.innerHeight);
        return Math.min(64, Math.floor(QY / ub) * ub)
      };

    function Wb(YY, QY, bY) {
      const [lY, HY, vY, qY] = YY;
      return "sides" === QY ? [lY, bY, vY, bY] : [bY, HY, bY, qY]
    }
    const tb = [null, null, null, null],
      Eb = YY => `${YY}px`;

    function Ub(YY) {
      let {
        safe: QY,
        onPreview: bY,
        onCommit: vY
      } = YY;
      const {
        t: BY
      } = (0, qY.B)(), yY = (0, tY.D)(null !== QY && void 0 !== QY ? QY : tb, window.innerWidth, window.innerHeight, jQ(document).map(Math.round)), ZY = (0, lY.useRef)(null !== QY && void 0 !== QY ? QY : tb);
      ZY.current = null !== QY && void 0 !== QY ? QY : tb;
      const fY = YY => {
        const QY = Math.min(Ob(YY), "sides" === YY ? Math.max(yY[1], yY[3]) : Math.max(yY[0], yY[2]));
        return (0, KY.jsx)(VY.k, {
          name: BY("sides" === YY ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
          min: 0,
          max: Ob(YY),
          step: ub,
          initValue: QY,
          format: Eb,
          onChange: QY => {
            bY(Wb(ZY.current, YY, QY))
          },
          onChangeComplete: lY => {
            if (lY === QY) return void bY(ZY.current);
            const qY = Wb(ZY.current, YY, lY);
            ZY.current = qY, vY(qY), (0, HY.reportAnalyticsClick)({
              id: "hud_layout.safe_zone",
              value: YY
            })
          }
        })
      };
      return (0, KY.jsxs)("div", {
        className: "SettingBoxGroup HudSafeZone",
        children: [(0, KY.jsxs)("div", {
          className: "SettingBox HudSafeZoneHeader",
          children: [(0, KY.jsx)("div", {
            children: BY("hudLayout:safeZone")
          }), (0, KY.jsx)(pY.Y, {
            active: null === QY,
            pressed: null === QY,
            onClick: () => {
              vY(null)
            },
            children: BY("hudLayout:safeZoneAuto")
          })]
        }), fY("sides"), fY("ends")]
      })
    }
    const Nb = {
      cluster: "hudLayout:clusterNote",
      inventory: "hudLayout:inventoryNote",
      menu: "hudLayout:menuNote",
      sprint: "hudLayout:sprintNote",
      effects: "hudLayout:effectsNote",
      zoom: "hudLayout:zoomNote",
      drop: "hudLayout:dropNote"
    };

    function Ib() {
      let {
        legacyRow: YY = null
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        t: QY
      } = (0, qY.B)(), bY = (0, xY.ab)(), {
        clientEscMenuOptions: yY
      } = (0, vY.o)(["clientEscMenuOptions"]), ZY = (0, zb.k)(), fY = bY.hudLayouts[ZY], [CY, oY] = (0, lY.useState)(null), {
        rowIconsOpen: eY,
        onRowIconsOpen: DY,
        select: GY
      } = function(YY, QY) {
        const [bY, HY] = (0, lY.useState)((() => xY.B.some((QY => void 0 !== YY.hudElements[QY] || YY.hudLocked.includes(QY))))), vY = (0, lY.useCallback)((YY => {
          QY(YY), (0, xY.J)(YY) && HY(!0)
        }), [QY]);
        return {
          rowIconsOpen: bY,
          onRowIconsOpen: HY,
          select: vY
        }
      }(fY, oY), [AY, LY] = (0, lY.useState)([]), [mY, PY] = (0, lY.useState)(null), [rY, hY] = BQ(), wY = (0, lY.useCallback)(((YY, QY, bY) => {
        LY(QY), hY(bY);
        const lY = Object.keys(YY);
        PY((YY => (null === YY || void 0 === YY ? void 0 : YY.size) === lY.length && lY.every((QY => YY.has(QY))) ? YY : new Set(lY)))
      }), [hY]), {
        gameState: dY
      } = (0, vY.o)(["gameState"]), [gY] = (0, lY.useState)((() => "inGame" === dY ? (0, IY.r)(document, YY) : IY.b)), zY = (0, lY.useRef)(null), iY = (0, lY.useRef)(null), uY = function(YY) {
        const [QY, bY] = (0, lY.useState)((() => .4 * window.innerHeight));
        return (0, lY.useLayoutEffect)((() => {
          var QY;
          const lY = null === (QY = YY.current) || void 0 === QY ? void 0 : QY.closest(Lb);
          if (!lY) return;
          const HY = () => {
            const YY = lY.clientHeight < sb ? .4 : .5;
            bY(Math.max(80, lY.clientHeight * YY - 24))
          };
          HY();
          const vY = new ResizeObserver(HY);
          return vY.observe(lY), () => {
            vY.disconnect()
          }
        }), [YY]), QY
      }(iY), OY = (0, ib.q)(yY.joystickMode), tY = yY.touchActionButtons, EY = (0, lY.useMemo)((() => (0, IY.o)(gY, tY)), [gY, tY]), UY = (0, lY.useMemo)((() => new Set((0, IY.n)(gY, tY).map((YY => IY.e[YY])))), [gY, tY]);
      (0, lY.useEffect)((() => {
        (0, HY.reportAnalyticsClick)({
          id: "hud_layout.open"
        })
      }), []);
      const [NY, sY] = (0, lY.useState)(!1), [nY, MY] = (0, lY.useState)(!1), aY = (0, lY.useRef)(null);
      (0, ob.c)(aY, !nY);
      const [XY, TY] = (0, lY.useState)(!1), RY = (0, lY.useCallback)((() => {
        TY(!1)
      }), []), SY = (0, lY.useMemo)((() => new Set(fY.hudLocked)), [fY.hudLocked]), JY = YY => {
        var QY, bY;
        const lY = (0, xY.i)(),
          HY = YY(lY);
        (0, xY.X)(null !== (QY = null === (bY = zY.current) || void 0 === bY ? void 0 : bY.keepLocks(lY, HY)) && void 0 !== QY ? QY : HY)
      }, kY = (YY, QY) => {
        JY((bY => (0, xY.bb)(bY, ZY, YY, QY)))
      }, YQ = (YY, QY, bY) => {
        kY(YY, {
          dx: QY,
          dy: bY
        }), (0, HY.reportAnalyticsClick)({
          id: "hud_layout.edit",
          value: `move:${YY}`
        })
      }, QQ = (YY, QY) => {
        JY((bY => (0, xY.eb)(bY, ZY, YY, QY)))
      }, bQ = YY => ("joystick" !== YY || OY) && !(0, WY.u)(YY, fY.hudElements[YY]), lQ = YY => ("joystick" !== YY || OY) && !SY.has(YY), HQ = new Set(FY.l.map((YY => YY.id)).filter((YY => {
        const QY = null !== gY.legacyRow && (0, xY.J)(YY) && !gY.legacyRow.rowIcons.includes(YY) || xY.r[YY].hiddenByDefault && !(0, IY.m)(gY, YY);
        return null === mY || mY.has(YY) || (0, xY.o)(fY.hudElements, YY) && !QY
      }))), vQ = {
        present: HQ,
        actionButtons: tY,
        keyNames: EY,
        scaleCaps: rY,
        sizeBesidePreview: NY,
        elements: fY.hudElements,
        selected: CY,
        onSelect: GY,
        rowIconsOpen: eY,
        onRowIconsOpen: DY,
        onScalePreview: (YY, QY) => {
          var bY;
          null === (bY = zY.current) || void 0 === bY || bY.setScale(YY, QY)
        },
        onScale: (YY, QY) => {
          kY(YY, {
            scale: QY
          }), (0, HY.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `size:${YY}`
          })
        },
        onHidden: (YY, QY) => {
          kY(YY, {
            hidden: QY
          }), (0, HY.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `${QY?"hide":"show"}:${YY}`
          })
        },
        onReset: YY => {
          kY(YY, xY.b)
        },
        locked: SY,
        lockable: bQ,
        onLocked: QQ,
        note: (YY, bY) => {
          const lY = bY && AY.length > 0 ? QY("hudLayout:overlapsNote", {
            names: (0, FY.v)(AY, tY, QY, EY)
          }) : null;
          if (bY && jY(YY, OY)) return (0, KY.jsxs)(KY.Fragment, {
            children: [lY && (0, KY.jsx)("span", {
              children: lY
            }), (0, KY.jsx)("span", {
              children: QY("hudLayout:floatingJoystickNote")
            }), !NY && (0, KY.jsx)(cY, {})]
          });
          if (lY) return lY;
          const HY = bY && SY.has(YY) ? QY("hudLayout:lockedNote") : null,
            vY = bY && UY.has(YY) ? QY("hudLayout:contextSlotNote") : null;
          if (HY || vY) return (0, KY.jsxs)(KY.Fragment, {
            children: [HY && (0, KY.jsx)("span", {
              children: HY
            }), vY && (0, KY.jsx)("span", {
              children: vY
            })]
          });
          if (bY && (0, WY.u)(YY, fY.hudElements[YY]) && lQ(YY)) return QY("hudLayout:rowIconNote");
          const qY = Nb[YY];
          return bY && qY ? QY(qY) : (0, FY.B)(YY) && (0, xY.o)(fY.hudElements, YY) ? QY("hudLayout:inventoryHiddenNote", {
            name: (0, FY.x)(YY, tY, QY, EY)
          }) : null
        }
      };
      return (0, KY.jsxs)("div", {
        ref: iY,
        className: "HudLayoutSettings",
        children: [(0, KY.jsxs)("div", {
          ref: aY,
          className: "HudLayoutBody",
          children: [(0, KY.jsx)("div", {
            className: "HudLayoutOrientation",
            children: QY("landscape" === ZY ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
          }), (0, KY.jsx)(gb, {
            preview: {
              layout: bY,
              orientation: ZY,
              selected: CY,
              onSelect: GY,
              onMove: YQ,
              canMove: lQ,
              actionButtons: tY,
              joystickFixed: OY,
              presence: gY,
              keyNames: EY,
              maxHeight: uY,
              apiRef: zY,
              onMeasured: wY,
              onReady: MY,
              lockable: bQ
            },
            quick: {
              layout: fY,
              actionButtons: tY,
              keyNames: EY,
              scaleCaps: rY,
              overlaps: AY,
              onScale: vQ.onScale,
              onHidden: vQ.onHidden,
              onReset: vQ.onReset,
              locked: SY,
              lockable: bQ,
              onLocked: QQ
            },
            onFullScreen: () => {
              TY(!0)
            },
            resting: XY,
            onSidePanel: sY
          }), XY && (0, KY.jsx)(Kb, {
            layout: bY,
            orientation: ZY,
            selected: CY,
            onSelect: GY,
            onMove: YQ,
            canMove: lQ,
            actionButtons: tY,
            joystickFixed: OY,
            presence: gY,
            keyNames: EY,
            onScale: vQ.onScale,
            onHidden: vQ.onHidden,
            onReset: vQ.onReset,
            locked: SY,
            lockable: bQ,
            onLocked: QQ,
            apiRef: zY,
            onClose: RY
          }), (0, KY.jsx)(Ub, {
            safe: fY.hudSafe,
            onCommit: YY => {
              JY((QY => (0, xY.gb)(QY, ZY, YY)))
            },
            onPreview: YY => {
              var QY;
              null === (QY = zY.current) || void 0 === QY || QY.setSafe(YY)
            }
          }), (0, KY.jsx)(VY.c, {
            label: QY("hudLayout:snapCentre"),
            checked: bY.hudSnapCentre,
            onClick: YY => {
              (0, xY.V)(YY)
            },
            circleInfoText: QY("hudLayout:snapCentreInfo")
          }), (0, KY.jsx)(cb, {
            ...vQ
          }), (0, KY.jsx)(VY.g, {
            label: QY("hudLayout:shape"),
            options: xY.C.map((YY => ({
              value: YY,
              label: QY(`hudLayout:shape_${YY}`)
            }))),
            value: bY.hudShape,
            onChange: YY => {
              JY((QY => ({
                ...QY,
                hudShape: YY
              }))), (0, HY.reportAnalyticsClick)({
                id: "hud_layout.shape",
                value: YY
              })
            }
          }), (0, KY.jsx)(VY.k, {
            name: QY("hudLayout:opacity"),
            min: xY.d,
            max: 1,
            step: .05,
            initValue: bY.hudKeyOpacity,
            format: YY => `${Math.round(100*YY)}%`,
            circleInfoText: QY("hudLayout:opacityInfo"),
            onChange: YY => {
              var QY;
              null === (QY = zY.current) || void 0 === QY || QY.setKeyStyle({
                hudKeyOpacity: YY
              })
            },
            onChangeComplete: YY => {
              (0, xY.T)(YY), (0, HY.reportAnalyticsClick)({
                id: "hud_layout.edit",
                value: "opacity"
              })
            }
          }), (0, KY.jsx)(Ab, {
            colour: bY.hudKeyColour,
            previewApi: zY
          })]
        }), (0, KY.jsx)(pY.R, {
          className: "HudLayoutResetAll",
          analyticsClick: {
            id: "hud_layout.reset_all"
          },
          onClick: () => {
            !async function() {
              const YY = BY.NotificationProvider.showPromptPopup({
                title: "hudLayout:resetAllTitle",
                subtitle: "hudLayout:resetAllSubtitle",
                confirmText: "hudLayout:resetAllConfirm",
                cancelText: "general:cancel",
                destructive: !0
              });
              !0 === await YY.getResult() && (0, xY.K)()
            }()
          },
          children: QY("hudLayout:resetAll")
        })]
      })
    }
    const sb = 350;

    function nb(YY) {
      let {
        Editor: QY = Ib
      } = YY;
      const {
        t: bY
      } = (0, qY.B)(), [HY, vY] = (0, lY.useState)(!1), BY = (0, lY.useRef)(null);
      return (0, lY.useEffect)((() => {
        var YY;
        HY && (null === (YY = BY.current) || void 0 === YY || YY.scrollIntoView({
          block: "start",
          behavior: "smooth"
        }))
      }), [HY]), (0, KY.jsxs)("div", {
        className: "HudLayoutSection",
        children: [(0, KY.jsx)(yY.b, {
          ref: BY,
          icon: "arrows-up-down-left-right",
          title: bY("hudLayout:title"),
          sub: bY("hudLayout:entrySub"),
          expanded: HY,
          onClick: () => {
            vY(!HY)
          }
        }), HY && (0, KY.jsx)(QY, {})]
      })
    }
  },
  11811: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => KY,
      g: () => xY,
      i: () => pY,
      k: () => eY,
      o: () => DY,
      s: () => fY
    });
    var lY = bY(2193),
      HY = bY(2305);
    const vY = YY => YY >= 56320 && YY <= 57343,
      qY = YY => YY >= 55296 && YY <= 56319,
      BY = (YY, QY) => QY >= 2 && vY(YY.charCodeAt(QY - 1)) && qY(YY.charCodeAt(QY - 2)) ? QY - 2 : Math.max(0, QY - 1),
      VY = (YY, QY) => {
        let bY;
        var lY, HY;
        return bY = YY.start !== YY.end ? QY < 0 ? YY.start : YY.end : QY < 0 ? BY(YY.value, YY.start) : (lY = YY.value, (HY = YY.start) + 1 < lY.length && qY(lY.charCodeAt(HY)) && vY(lY.charCodeAt(HY + 1)) ? HY + 2 : Math.min(lY.length, HY + 1)), {
          value: YY.value,
          start: bY,
          end: bY
        }
      },
      yY = ["text", "search", "url", "email", "tel", "password", "number"],
      pY = YY => !(!(0, HY.i)(YY) || YY.isContentEditable || YY.hasAttribute("data-pad-no-osk")) && (YY instanceof HTMLTextAreaElement || YY instanceof HTMLInputElement && yY.includes(YY.type)),
      ZY = YY => null !== YY.selectionStart,
      fY = YY => {
        var QY, bY;
        const {
          value: lY
        } = YY;
        return {
          value: lY,
          start: null !== (QY = YY.selectionStart) && void 0 !== QY ? QY : lY.length,
          end: null !== (bY = YY.selectionEnd) && void 0 !== bY ? bY : lY.length
        }
      },
      CY = (YY, QY, bY) => {
        if (YY.readOnly) return;
        const HY = YY instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(HY, "value").set.call(YY, QY.value), ZY(YY) && YY.setSelectionRange(QY.start, QY.end), (0, lY.c)(YY, new InputEvent("input", {
          bubbles: !0,
          inputType: bY
        }))
      };
    let oY = !1;
    const FY = (YY, QY) => !!document.execCommand(YY, !1, QY) || (oY || (oY = !0, console.warn(`execCommand("${YY}") failed; the on-screen keyboard is setting the value directly`)), !1),
      xY = (YY, QY) => {
        FY("insertText", QY) || CY(YY, function(YY, QY) {
          let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
          const lY = YY.value.slice(0, YY.start),
            HY = YY.value.slice(YY.end);
          let vY = bY < 0 ? QY.length : Math.max(0, bY - lY.length - HY.length);
          vY > 0 && vY < QY.length && qY(QY.charCodeAt(vY - 1)) && vY--;
          const BY = QY.slice(0, vY),
            VY = lY.length + BY.length;
          return {
            value: lY + BY + HY,
            start: VY,
            end: VY
          }
        }(fY(YY), QY, YY.maxLength), "insertText")
      },
      KY = YY => {
        FY("delete") || CY(YY, (YY => {
          const QY = YY.start === YY.end ? BY(YY.value, YY.start) : YY.start;
          return {
            value: YY.value.slice(0, QY) + YY.value.slice(YY.end),
            start: QY,
            end: QY
          }
        })(fY(YY)), "deleteContentBackward")
      },
      eY = (YY, QY) => {
        if (!ZY(YY)) return;
        const bY = VY(fY(YY), QY);
        YY.setSelectionRange(bY.start, bY.end)
      },
      DY = YY => {
        ZY(YY) && 0 === YY.selectionStart && 0 === YY.selectionEnd && YY.setSelectionRange(YY.value.length, YY.value.length)
      }
  },
  12001: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => VY
    });
    var lY = bY(16),
      HY = bY(2875),
      vY = bY(1776),
      qY = bY(1843),
      BY = bY(6356);
    const VY = async () => {
      if ((0, qY.k)()) {
        if (!0 !== await vY.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            destructive: !0
          }).getResult() || "inGame" !== lY.d.get("gameState")) return
      }
      const YY = await (0, BY.d)();
      "stay" !== YY && "inGame" === lY.d.get("gameState") && ("save" === YY && (0, BY.j)(), (0, HY.f)())
    }
  },
  12006: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => VY,
      e: () => vY,
      i: () => qY,
      j: () => HY,
      l: () => BY
    });
    var lY = bY(2575);
    const HY = "controllerPadShopOpen",
      vY = YY => lY.r.includes(YY),
      qY = YY => Object.values(YY).some((YY => !1 !== YY.canBuy && !YY.isRewardedAd)),
      BY = (YY, QY, bY) => {
        var lY, HY, qY, BY;
        const VY = YY.filter((YY => !vY(YY))),
          yY = null !== QY && YY.includes(QY) ? QY : null;
        return null !== yY && !vY(yY) && bY(yY) ? yY : null !== (lY = null !== (HY = null !== (qY = null !== (BY = VY.find(bY)) && void 0 !== BY ? BY : VY[0]) && void 0 !== qY ? qY : yY) && void 0 !== HY ? HY : YY[0]) && void 0 !== lY ? lY : null
      },
      VY = YY => YY.userInput || YY.isRewardedAd || "boolean" === typeof YY.isSelected ? null : JSON.stringify([YY.image, YY.cost, YY.currency, YY.amount, YY.customTitle, YY.buyButtonText, YY.description, YY.canBuy])
  },
  12034: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => yY,
      g: () => pY
    });
    var lY = bY(64),
      HY = bY(1897),
      vY = bY(2540),
      qY = bY(1853),
      BY = bY(1874),
      VY = bY(1418);
    const yY = () => {
        const YY = (0, qY.o)();
        if ((0, lY.useEffect)((() => {
            (0, qY.j)()
          }), []), !YY) return null;
        const {
          ControllerCategory: QY
        } = YY;
        return (0, VY.jsx)(BY.e, {
          children: (0, VY.jsx)(QY, {})
        })
      },
      pY = () => {
        var YY;
        const QY = (0, qY.o)(),
          [, bY] = (0, lY.useReducer)((YY => YY + 1), 0);
        return (0, HY.e)(vY.d, bY), null !== (YY = null === QY || void 0 === QY ? void 0 : QY.hasActivePad()) && void 0 !== YY && YY
      }
  },
  11803: (YY, QY, bY) => {
    bY.d(QY, {
      A: () => CY,
      C: () => PY,
      G: () => yY,
      J: () => jY,
      N: () => LY,
      Q: () => mY,
      T: () => xY,
      V: () => VY,
      Y: () => pY,
      e: () => KY,
      i: () => rY,
      k: () => AY,
      m: () => GY,
      p: () => oY,
      t: () => FY,
      w: () => fY
    });
    var lY = bY(18),
      HY = bY(2193),
      vY = bY(11806),
      qY = bY(11811),
      BY = bY(3017);
    const VY = YY => (0, qY.i)(YY),
      yY = YY => {
        const QY = YY.getBoundingClientRect();
        return {
          x: QY.left + QY.width / 2,
          y: QY.top + QY.height / 2
        }
      },
      pY = (YY, QY, bY) => ({
        bubbles: !0,
        cancelable: !0,
        composed: !0,
        view: window,
        clientX: YY.x,
        clientY: YY.y,
        screenX: YY.x,
        screenY: YY.y,
        button: QY,
        buttons: bY,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: !0
      }),
      ZY = (YY, QY) => {
        (0, HY.c)(YY, QY)
      },
      fY = function(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const lY = 0 === bY ? 1 : 2;
        ZY(YY, new PointerEvent("pointerdown", pY(QY, bY, lY))), ZY(YY, new MouseEvent("mousedown", pY(QY, bY, lY)))
      },
      CY = function(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        ZY(YY, new PointerEvent("pointerup", pY(QY, bY, 0))), ZY(YY, new MouseEvent("mouseup", pY(QY, bY, 0)))
      },
      oY = function(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        fY(YY, QY, bY), CY(YY, QY, bY), ZY(YY, 0 === bY ? new MouseEvent("click", pY(QY, 0, 0)) : new MouseEvent("contextmenu", pY(QY, 2, 0)))
      },
      FY = function(YY, QY, bY) {
        let {
          leaveBelow: lY = null,
          enterBelow: HY = null
        } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        if (YY !== QY) {
          if (null !== YY && void 0 !== YY && YY.isConnected) {
            const HY = {
              ...pY(bY, 0, 0),
              relatedTarget: QY
            };
            ZY(YY, new PointerEvent("pointerout", HY)), ZY(YY, new MouseEvent("mouseout", HY));
            const vY = YY => !!QY && YY.contains(QY) || !!lY && YY.contains(lY);
            for (let QY = YY; QY && !vY(QY); QY = QY.parentElement) ZY(QY, new PointerEvent("pointerleave", {
              ...HY,
              bubbles: !1
            })), ZY(QY, new MouseEvent("mouseleave", {
              ...HY,
              bubbles: !1
            }))
          }
          if (QY) {
            const lY = {
              ...pY(bY, 0, 0),
              relatedTarget: YY
            };
            ZY(QY, new PointerEvent("pointerover", lY)), ZY(QY, new MouseEvent("mouseover", lY));
            const vY = [],
              qY = QY => !(null === YY || void 0 === YY || !YY.isConnected) && QY.contains(YY) || !!HY && QY.contains(HY);
            for (let YY = QY; YY && !qY(YY); YY = YY.parentElement) vY.push(YY);
            for (const YY of vY.reverse()) ZY(YY, new PointerEvent("pointerenter", {
              ...lY,
              bubbles: !1
            })), ZY(YY, new MouseEvent("mouseenter", {
              ...lY,
              bubbles: !1
            }));
            ZY(QY, new PointerEvent("pointermove", pY(bY, 0, 0))), ZY(QY, new MouseEvent("mousemove", pY(bY, 0, 0)))
          }
        } else QY && (ZY(QY, new PointerEvent("pointermove", pY(bY, 0, 0))), ZY(QY, new MouseEvent("mousemove", pY(bY, 0, 0))))
      },
      xY = YY => {
        lY.n.Rp(vY.f, YY)
      },
      KY = YY => {
        if (VY(YY)) return void xY(YY);
        const QY = YY.hasAttribute("data-pad-focusable") ? YY.querySelector("a[href]") : null,
          bY = null !== QY && void 0 !== QY ? QY : YY;
        oY(bY, yY(bY))
      },
      eY = ".Dropdown-root.is-open",
      DY = YY => {
        const QY = YY.querySelector(".Dropdown-control");
        return KY(QY), QY
      },
      GY = YY => {
        var QY;
        const bY = null !== (QY = YY.closest(eY)) && void 0 !== QY ? QY : YY.querySelector(eY);
        return bY ? DY(bY) : null
      },
      AY = YY => {
        for (const QY of document.querySelectorAll(eY)) QY.contains(YY) || DY(QY)
      },
      LY = YY => null !== YY.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
      mY = YY => {
        const QY = YY ? document.elementFromPoint(YY.x, YY.y) : null;
        return !(null === QY || void 0 === QY || !QY.closest("[data-pad-repeat]"))
      },
      PY = YY => {
        var QY;
        return null !== (QY = [...YY.querySelectorAll("[data-pad-back]")].find(BY.j)) && void 0 !== QY ? QY : null
      },
      rY = YY => {
        const QY = PY(YY);
        return !!QY && (KY(QY), !0)
      },
      jY = YY => {
        var QY, bY, lY, HY;
        return null !== (QY = null !== (bY = null !== (lY = YY.getAttribute("data-pad-key")) && void 0 !== lY ? lY : YY.getAttribute("href")) && void 0 !== bY ? bY : null === (HY = YY.querySelector("a[href]")) || void 0 === HY ? void 0 : HY.getAttribute("href")) && void 0 !== QY ? QY : null
      }
  },
  9484: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => vY,
      g: () => qY
    });
    var lY = bY(64);
    const HY = new WeakMap,
      vY = YY => {
        var QY;
        const bY = YY.closest("[data-pad-slider]");
        return bY && null !== (QY = HY.get(bY)) && void 0 !== QY ? QY : null
      },
      qY = (YY, QY) => {
        const bY = (0, lY.useRef)(QY);
        bY.current = QY, (0, lY.useEffect)((() => {
          if (YY.current) return ((YY, QY) => (HY.set(YY, QY), () => {
            HY.get(YY) === QY && HY.delete(YY)
          }))(YY.current, {
            adjust: YY => {
              bY.current.adjust(YY)
            },
            setFraction: YY => {
              bY.current.setFraction(YY)
            },
            endDrag: () => {
              bY.current.endDrag()
            }
          })
        }), [YY])
      }
  },
  12031: () => {}
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);