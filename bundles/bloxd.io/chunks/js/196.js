export const id = 196;
export const ids = [196];
export const modules = {
  12288: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => pw
    });
    var Fw = Uw(18),
      Dw = Uw(1527),
      uw = Uw(9697),
      jw = Uw(1428);

    function pw(ww) {
      let {
        note: Pw
      } = ww;
      const {
        t: Uw
      } = (0, Dw.F)(), {
        clientEscMenuOptions: pw
      } = (0, Fw.p)(["clientEscMenuOptions"]);
      return (0, jw.jsx)(uw.e, {
        label: Uw("touchSettings:actionButtons"),
        checked: pw.touchActionButtons,
        onClick: ww => {
          Fw.d.setClientEscMenuOptions({
            touchActionButtons: ww
          })
        },
        circleInfoText: Uw("touchSettings:actionButtonsInfo"),
        note: Pw
      })
    }
  },
  12265: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => fw,
      e: () => mw
    });
    Uw(12274);
    var Fw = Uw(1527),
      Dw = Uw(76),
      uw = Uw(2597),
      jw = Uw(2605),
      pw = Uw(1390),
      ow = Uw.n(pw),
      Lw = Uw(1597),
      Kw = Uw(1943),
      tw = Uw(18),
      ew = Uw(127),
      Qw = Uw(833),
      hw = Uw(9697),
      Ew = Uw(4325),
      Zw = Uw(2608),
      gw = Uw(2612),
      Ww = Uw(12280),
      nw = Uw(12288),
      sw = Uw(12294),
      aw = Uw(12301),
      Aw = Uw(12316),
      lw = Uw(12329),
      dw = Uw(1428);

    function Hw() {
      return (0, dw.jsxs)(dw.Fragment, {
        children: [(0, dw.jsx)(lw.e, {}), (0, dw.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, dw.jsx)(aw.d, {}), (0, dw.jsx)(sw.c, {}), (0, dw.jsx)(nw.c, {}), (0, dw.jsx)(Aw.d, {})]
        })]
      })
    }
    var qw = Uw(12425),
      Mw = Uw(6788);

    function mw() {
      const {
        t: ww
      } = (0, Fw.F)(), {
        isTouchScreen: Pw,
        clientEscMenuOptions: Uw,
        gameState: jw
      } = (0, tw.p)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), pw = (0, Ew.n)("ezBridging"), ow = (0, Ew.n)("ezTowering"), Lw = "inGame" !== jw || !0 === pw, Zw = "inGame" !== jw || !0 === ow, [, gw] = (0, Dw.useReducer)((ww => ww + 1), 0), nw = (0, Ww.g)(), [sw, aw] = (0, Dw.useState)(Mw.f);
      return (0, dw.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [nw && (0, dw.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, dw.jsx)("div", {
            children: ww("controller:settingsControlsNote")
          }), (0, dw.jsx)(Kw.W, {
            onClick: () => {
              tw.d.set({
                openSettingsCategory: "controller"
              })
            },
            children: ww("controller:settingsOpenController")
          })]
        }), (0, ew.isTouchscreen)() && !(0, ew.isMobile)() && (0, dw.jsx)(hw.e, {
          label: ww("settingsMenu:useTouchControls"),
          checked: sw,
          onClick: ww => {
            (0, Mw.d)(ww), aw(ww)
          }
        }), Pw && (0, dw.jsx)(Hw, {}), "mouseOnly" !== (0, Qw.d)() && (0, dw.jsx)(hw.j, {
          name: ww("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: Uw.touchscreenSensitivity,
          onChange: ww => {
            tw.d.setClientEscMenuOptions({
              touchscreenSensitivity: ww
            })
          }
        }), !(0, ew.isMobile)() && (0, dw.jsx)(hw.j, {
          name: ww("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: Uw.mouseSensitivity,
          onChange: ww => {
            tw.d.setClientEscMenuOptions({
              mouseSensitivity: ww
            })
          }
        }), (0, dw.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Lw && (0, dw.jsx)(hw.e, {
            label: ww("settingsMenu:ezBridging"),
            checked: Uw.ezBridging,
            onClick: ww => {
              tw.d.setClientEscMenuOptions({
                ezBridging: ww
              })
            },
            circleInfoText: ww("settingsMenu:ezBridgingInfo")
          }), Zw && (0, dw.jsx)(hw.e, {
            label: ww("settingsMenu:ezTowering"),
            checked: Uw.ezTowering,
            onClick: ww => {
              tw.d.setClientEscMenuOptions({
                ezTowering: ww
              })
            },
            circleInfoText: ww("settingsMenu:ezToweringInfo")
          }), (0, dw.jsx)(hw.e, {
            label: ww("settingsMenu:disableBunnyHopping"),
            checked: Uw.disableBunnyHopping,
            onClick: ww => {
              tw.d.setClientEscMenuOptions({
                disableBunnyHopping: ww
              })
            }
          }), (0, dw.jsx)(hw.e, {
            label: ww("settingsMenu:crouchToggle"),
            checked: Uw.crouchIsToggle,
            onClick: ww => {
              tw.d.setClientEscMenuOptions({
                crouchIsToggle: ww
              })
            },
            circleInfoText: ww("settingsMenu:crouchToggleInfo")
          }), (0, dw.jsx)(hw.e, {
            label: ww("settingsMenu:hideUiToggle"),
            checked: Uw.hideUiIsToggle,
            onClick: ww => {
              tw.d.setClientEscMenuOptions({
                hideUiIsToggle: ww
              })
            },
            circleInfoText: ww("settingsMenu:hideUiToggleInfo")
          })]
        }), (Pw || nw) && (0, dw.jsx)(qw.b, {}), !(0, ew.isMobile)() && (0, dw.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, dw.jsx)("div", {
            className: "SliderText",
            children: ww("settingsMenu:keyBindings")
          }), uw.f.map((Pw => (0, dw.jsx)(fw, {
            title: ww(Pw.name.translationKey, Pw.name.params),
            defaultOpen: uw.i.has(Pw.id),
            children: Pw.actions.map((ww => (0, dw.jsx)(Bw, {
              noaAction: ww,
              forceUpdate: gw,
              clashesWith: Pw.clashesWith,
              showPadGlyph: nw
            }, ww)))
          }, Pw.name.translationKey))), (0, dw.jsx)(Kw.P, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, uw.M)(), gw()
            },
            children: ww("controls:resetBindings")
          })]
        })]
      })
    }

    function fw(ww) {
      let {
        title: Pw,
        defaultOpen: Uw,
        children: Fw
      } = ww;
      const [uw, jw] = (0, Dw.useState)(Uw);
      return (0, dw.jsxs)("div", {
        className: ow()("ControlsSection", {
          Collapsed: !uw
        }),
        children: [(0, dw.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            jw(!uw)
          },
          children: [(0, dw.jsx)("div", {
            className: "ControlsSectionTitle",
            children: Pw
          }), (0, dw.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), uw && (0, dw.jsx)("div", {
          className: "ControlsSectionRows",
          children: Fw
        })]
      })
    }

    function Bw(ww) {
      let {
        noaAction: Pw,
        forceUpdate: Uw,
        clashesWith: pw,
        showPadGlyph: tw
      } = ww;
      const {
        t: ew
      } = (0, Fw.F)(), Qw = (0, gw.e)(Pw), [hw, Ew] = (0, Dw.useState)(!1), [Ww, nw] = (0, Dw.useState)("controls:clickToEnterNewBinding"), [sw, aw] = (0, Dw.useState)(null), [Aw, lw] = (0, Dw.useState)(null), Hw = (0, Dw.useRef)(null);
      (0, Dw.useEffect)((() => {
        hw && Hw.current && Hw.current.focus()
      }), [hw]);
      const qw = uw.A[Pw].filter((ww => jw.j[ww]));
      let Mw = null;
      const mw = [],
        fw = pw.flatMap((ww => {
          var Pw, Uw;
          return null !== (Pw = null === (Uw = uw.f.find((Pw => Pw.id === ww))) || void 0 === Uw ? void 0 : Uw.actions) && void 0 !== Pw ? Pw : []
        }));
      for (const Fw of fw) {
        if (Fw === Pw) continue;
        const ww = uw.A[Fw];
        for (const Pw of ww) qw.includes(Pw) && mw.push(ew(uw.C[Fw].translationKey, uw.C[Fw].params))
      }
      mw.length > 0 && (Mw = ew("controls:sharedBindingsWarning") + " ", Mw += mw.join(", "));
      const Bw = () => {
          Ew(!1), aw(null), nw("controls:clickToEnterNewBinding"), lw(null)
        },
        zw = () => "BindingInput_" + Pw;
      return (0, dw.jsxs)(Lw.d, {
        level: 3,
        surface: "panel",
        className: ow()("ControlRow", {
          WarningBorder: null !== Mw
        }),
        children: [(0, dw.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, dw.jsxs)("div", {
            className: "ControlName",
            children: [ew(uw.C[Pw].translationKey, uw.C[Pw].params), tw && Qw && (0, dw.jsx)(Zw.c, {
              glyph: Qw,
              className: "ControlPadGlyph"
            })]
          }), (0, dw.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, dw.jsxs)("div", {
              className: "ControlBindingsList",
              children: [qw.map((ww => (0, dw.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, dw.jsx)("div", {
                  children: (0, uw.o)(ww)
                }), (0, dw.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const Fw = (0, uw.E)(Pw, ww);
                    Fw.isError() ? lw(Fw.asError().message) : lw(null), Uw()
                  },
                  children: "\xd7"
                })]
              }, ww))), !hw && (0, dw.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                onClick: () => {
                  Ew(!0), lw(null)
                },
                children: (0, dw.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), hw && (0, dw.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, dw.jsxs)("div", {
                className: "InputContainer",
                children: [(0, dw.jsx)("div", {
                  className: "InputOverlay",
                  children: sw ? (0, uw.o)(sw) : (0, dw.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: ew(Ww)
                  })
                }), (0, dw.jsx)("input", {
                  ref: Hw,
                  id: zw(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: ww => {
                    if ("Escape" === ww.code) return Bw(), ww.preventDefault(), void ww.stopPropagation();
                    const Pw = ww.code;
                    jw.e.includes(Pw) ? (lw(null), aw(Pw)) : (lw("controls:keyIsReserved"), aw(null)), ww.preventDefault(), ww.stopPropagation()
                  },
                  onMouseDown: ww => {
                    const Pw = "Mouse" + (ww.button + 1);
                    document.activeElement && document.activeElement.id === zw() ? jw.e.includes(Pw) ? (lw(null), aw(Pw)) : (lw("controls:keyIsReserved"), aw(null)) : nw("controls:enterNewBinding"), ww.stopPropagation()
                  },
                  onBlur: () => {
                    nw("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, dw.jsx)(Kw.g, {
                onPointerDown: ww => {
                  ww.preventDefault()
                },
                onClick: () => {
                  (0, uw.e)(Pw, sw), Uw(), Bw()
                },
                className: "ControlBindingAddButton",
                disabled: null === sw,
                children: ew("general:add")
              }), (0, dw.jsx)("div", {
                className: "ControlBindingAddCancel",
                onClick: () => {
                  Bw()
                },
                children: "\xd7"
              })]
            }), Aw && (0, dw.jsx)("div", {
              className: "ControlBindingError",
              children: ew(Aw)
            })]
          })]
        }), Mw && (0, dw.jsx)("div", {
          className: "ControlRowWarning",
          children: Mw
        })]
      })
    }
  },
  12337: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => jw
    });
    var Fw = Uw(76),
      Dw = Uw(1853),
      uw = Uw(1428);
    const jw = (0, Fw.forwardRef)((function(ww, Pw) {
      let {
        icon: Uw,
        title: Fw,
        sub: jw,
        expanded: pw,
        onClick: ow
      } = ww;
      return (0, uw.jsxs)("button", {
        ref: Pw,
        type: "button",
        className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
        "aria-expanded": pw,
        onClick: ow,
        children: [(0, uw.jsx)(Dw.b, {
          name: Uw,
          className: "FeaturedSettingsEntryIcon"
        }), (0, uw.jsxs)("span", {
          className: "FeaturedSettingsEntryText",
          children: [(0, uw.jsx)("span", {
            className: "FeaturedSettingsEntryTitle",
            children: Fw
          }), (0, uw.jsx)("span", {
            className: "FeaturedSettingsEntrySub",
            children: jw
          })]
        }), (0, uw.jsx)("span", {
          className: "FeaturedSettingsEntryChevron",
          children: "\u25be"
        })]
      })
    }))
  },
  12294: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Lw
    });
    var Fw = Uw(459),
      Dw = Uw(18),
      uw = Uw(1527),
      jw = Uw(9697),
      pw = Uw(1428);
    const ow = {
      floating: "settingsMenu:joystickFloating",
      fixed_shown: "settingsMenu:joystickFixed",
      fixed_hidden: "settingsMenu:joystickHidden"
    };

    function Lw() {
      const {
        t: ww
      } = (0, uw.F)(), {
        joystickMode: Pw,
        touchSpeedCurve: Uw,
        autorun: Lw,
        jumpLock: Kw,
        touchEdgeGuard: tw
      } = (0, Dw.p)(["clientEscMenuOptions"]).clientEscMenuOptions;
      return (0, pw.jsxs)(pw.Fragment, {
        children: [(0, pw.jsx)(jw.f, {
          label: ww("settingsMenu:joystick"),
          options: Fw.Lb.map((Pw => ({
            value: Pw,
            label: ww(ow[Pw])
          }))),
          value: Pw,
          onChange: ww => {
            Dw.d.setClientEscMenuOptions({
              joystickMode: ww
            })
          },
          circleInfoText: ww("settingsMenu:joystickInfo")
        }), (0, pw.jsx)(jw.e, {
          label: ww("settingsMenu:preciseWalking"),
          checked: Uw,
          onClick: ww => {
            Dw.d.setClientEscMenuOptions({
              touchSpeedCurve: ww
            })
          },
          circleInfoText: ww("settingsMenu:preciseWalkingInfo")
        }), (0, pw.jsx)(jw.e, {
          label: ww("settingsMenu:autoRun"),
          checked: Lw,
          onClick: ww => {
            Dw.d.setClientEscMenuOptions({
              autorun: ww
            })
          },
          circleInfoText: ww("settingsMenu:autoRunInfo")
        }), (0, pw.jsx)(jw.e, {
          label: ww("settingsMenu:jumpLock"),
          checked: Kw,
          onClick: ww => {
            Dw.d.setClientEscMenuOptions({
              jumpLock: ww
            })
          },
          circleInfoText: ww("settingsMenu:jumpLockInfo")
        }), (0, pw.jsx)(jw.e, {
          label: ww("touchSettings:stopAtEdges"),
          checked: tw,
          onClick: ww => {
            Dw.d.setClientEscMenuOptions({
              touchEdgeGuard: ww
            })
          },
          circleInfoText: ww("touchSettings:stopAtEdgesInfo")
        })]
      })
    }
  },
  12425: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => hw
    });
    var Fw = Uw(472),
      Dw = Uw(76),
      uw = Uw(12147),
      jw = Uw(12145),
      pw = Uw(1527),
      ow = Uw(1853),
      Lw = Uw(1597),
      Kw = Uw(1943),
      tw = Uw(2289),
      ew = Uw(12265),
      Qw = Uw(1428);

    function hw() {
      const {
        t: ww
      } = (0, pw.F)(), Pw = (0, uw.r)(), Uw = jw.e.filter((ww => void 0 !== Pw[ww])).length;
      return (0, Qw.jsx)("div", {
        className: "ControlsContainer QuickChatPhrasesSection",
        children: (0, Qw.jsxs)(ew.d, {
          title: ww("quickChat:settingsTitle"),
          defaultOpen: !1,
          children: [jw.e.map(((ww, Uw) => (0, Qw.jsx)(Ew, {
            phraseKey: ww,
            number: Uw + 1,
            custom: Pw[ww]
          }, ww))), Uw > 1 && (0, Qw.jsx)(Kw.P, {
            className: "QuickChatPhrasesResetAll",
            onClick: uw.h,
            children: ww("quickChat:resetAll")
          })]
        })
      })
    }

    function Ew(ww) {
      let {
        phraseKey: Pw,
        number: Uw,
        custom: jw
      } = ww;
      const {
        t: ew
      } = (0, pw.F)(), hw = ew(Pw), Ew = null !== jw && void 0 !== jw ? jw : hw, Zw = (0, Dw.useRef)(null);
      return (0, Dw.useEffect)((() => {
        const ww = Zw.current;
        return () => {
          var Uw;
          ww && (null !== (Uw = (0, uw.d)()[Pw]) && void 0 !== Uw ? Uw : hw) === Ew && (0, uw.n)(Pw, ww.value, hw)
        }
      }), [Pw, hw, Ew]), (0, Qw.jsxs)(Lw.d, {
        level: 3,
        surface: "panel",
        className: "ControlRow QuickChatPhraseRow",
        "data-replay-mask-input": !0,
        children: [(0, Qw.jsx)(tw.e, {
          domRef: Zw,
          className: "QuickChatPhraseInput",
          defaultValue: Ew,
          maxLength: Fw.Tc,
          ariaLabel: ew("quickChat:phraseNumber", {
            number: Uw
          }),
          onEnter: () => {
            var ww;
            null === (ww = Zw.current) || void 0 === ww || ww.blur()
          },
          onBlur: () => {
            var ww;
            const Uw = Zw.current;
            Uw && ((0, uw.n)(Pw, Uw.value, hw), Uw.value = null !== (ww = (0, uw.d)()[Pw]) && void 0 !== ww ? ww : hw)
          }
        }, Ew), (0, Qw.jsx)(Kw.W, {
          className: "QuickChatPhraseReset",
          disabled: void 0 === jw,
          ariaLabel: ew("quickChat:resetPhrase", {
            number: Uw
          }),
          onClick: () => {
            (0, uw.j)(Pw)
          },
          children: (0, Qw.jsx)(ow.b, {
            name: "rotate-left"
          })
        })]
      })
    }
  },
  12418: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => jw
    });
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(1428);

    function jw(ww) {
      let {
        label: Pw,
        value: Uw,
        swatches: Fw,
        customLabel: jw,
        onChange: pw
      } = ww;
      const ow = !Fw.some((ww => ww.colour === Uw));
      return (0, uw.jsxs)("div", {
        className: "SettingBox SettingsColourRow",
        children: [(0, uw.jsx)("div", {
          className: "SliderText",
          children: Pw
        }), (0, uw.jsxs)("div", {
          className: "SettingsSwatches",
          role: "radiogroup",
          "aria-label": Pw,
          children: [Fw.map((ww => (0, uw.jsx)("button", {
            type: "button",
            role: "radio",
            "aria-checked": ww.colour === Uw,
            "aria-label": ww.label,
            "data-pad-focusable": !0,
            className: Dw()("SettingsSwatch", {
              Selected: ww.colour === Uw
            }),
            style: {
              background: ww.colour
            },
            onClick: () => {
              pw(ww.colour)
            }
          }, ww.colour))), (0, uw.jsx)("label", {
            className: Dw()("SettingsSwatch SettingsSwatchCustom", {
              Selected: ow
            }),
            style: ow ? {
              background: Uw
            } : void 0,
            title: jw,
            "data-pad-focusable": !0,
            children: (0, uw.jsx)("input", {
              type: "color",
              "aria-label": jw,
              value: Uw,
              onChange: ww => {
                pw(ww.target.value)
              }
            })
          })]
        })]
      })
    }
  },
  9697: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Ew,
      f: () => aw,
      j: () => Zw,
      n: () => sw
    });
    var Fw = Uw(76),
      Dw = Uw(9699),
      uw = Uw(6783),
      jw = Uw(1825),
      pw = Uw(5074),
      ow = Uw(1390),
      Lw = Uw.n(ow),
      Kw = Uw(1813),
      tw = Uw(2360),
      ew = Uw(9694),
      Qw = Uw(9719),
      hw = Uw(1428);

    function Ew(ww) {
      let {
        label: Pw,
        onClick: Uw,
        checked: Fw,
        circleInfoText: Dw,
        className: pw,
        disabled: ow,
        note: Kw
      } = ww;
      return (0, hw.jsxs)("div", {
        "aria-disabled": ow || void 0,
        "data-pad-focusable": !0,
        className: Lw()("SettingBox CheckboxContainer", {
          [pw]: pw,
          SettingBoxDisabled: ow
        }),
        onClick: () => {
          ow || Uw(!Fw)
        },
        children: [(0, hw.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, hw.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, hw.jsx)(uw.b, {
              className: "SettingsCheckbox",
              checked: Fw,
              disabled: ow,
              onChange: () => {}
            })
          }), (0, hw.jsxs)("div", {
            className: "CheckboxText",
            children: [Pw, Dw && (0, hw.jsx)("span", {
              onClick: ww => ww.stopPropagation(),
              children: (0, hw.jsx)(jw.b, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: Dw
              })
            })]
          })]
        }), Kw && (0, hw.jsx)("div", {
          className: "SettingNote",
          children: Kw
        })]
      })
    }

    function Zw(ww) {
      let {
        name: Pw,
        onChange: Uw,
        min: Dw,
        max: uw,
        step: pw,
        initValue: ow,
        circleInfoText: Kw,
        format: tw,
        formatLabel: ew = tw,
        className: Qw,
        padStep: Ew,
        disabled: Zw = !1,
        selectableMax: gw,
        cappedNote: Ww,
        cappedNoteOnPush: sw = !1,
        note: aw,
        onChangeComplete: Aw,
        labelAction: lw
      } = ww;
      const [dw, Hw] = (0, Fw.useState)(ow), qw = (0, Fw.useRef)(ow), [Mw, mw] = (0, Fw.useState)(!1);
      (0, Fw.useEffect)((() => {
        ow !== qw.current && mw(!1), qw.current = ow, Hw(ow)
      }), [ow]), (0, Fw.useEffect)((() => {
        mw(!1)
      }), [gw]);
      const fw = void 0 !== gw && gw < uw,
        Bw = fw ? {
          "--slider-selectable": (gw - Dw) / (uw - Dw)
        } : void 0,
        zw = fw && Ww && (!sw || Mw) ? Ww : aw,
        Yw = (0, hw.jsxs)("div", {
          className: "SliderText",
          children: [`${Pw}: ${ew?ew(dw):dw}`, Kw && (0, hw.jsx)(jw.b, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Kw
          })]
        });
      return (0, hw.jsxs)("div", {
        className: Lw()("SettingBox SettingsSliderDiv", {
          [Qw]: Qw,
          SettingBoxDisabled: Zw,
          SliderCapped: fw
        }),
        style: Bw,
        children: [void 0 === lw && Yw, void 0 !== lw && (0, hw.jsxs)("div", {
          className: "SliderHeader",
          children: [Yw, lw]
        }), (0, hw.jsx)("div", {
          className: "SliderDiv",
          children: (0, hw.jsx)(nw, {
            value: dw,
            min: Dw,
            max: uw,
            step: pw,
            onChange: ww => {
              if (fw && ww > gw && mw(!0), fw && ww >= gw && dw === gw) return;
              const Pw = fw ? Math.min(ww, gw) : ww;
              fw && Pw < gw && mw(!1), qw.current = Pw, Hw(Pw), Uw(Pw)
            },
            onChangeComplete: Aw && (() => {
              Aw(qw.current)
            }),
            format: tw,
            padStep: Ew,
            disabled: Zw
          })
        }), zw && (0, hw.jsx)("div", {
          className: "SettingNote",
          children: zw
        })]
      })
    }
    const gw = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function Ww(ww) {
      var Pw;
      return (null !== (Pw = String(ww).split(".")[1]) && void 0 !== Pw ? Pw : "").length
    }

    function nw(ww) {
      let {
        value: Pw,
        min: Uw,
        max: uw,
        step: jw,
        onChange: pw,
        orientation: ow,
        reverse: Lw,
        setIsChanging: Kw,
        tooltip: tw,
        labels: Ew,
        handleLabel: Zw,
        format: nw,
        onChangeStart: sw,
        onChangeComplete: aw,
        padStep: Aw,
        disabled: lw = !1
      } = ww;
      const dw = (0, Fw.useRef)(null),
        Hw = (0, Fw.useRef)(null);
      (0, Fw.useLayoutEffect)((() => {
        var ww, Pw, Uw;
        const Fw = null !== (ww = null === (Pw = dw.current) || void 0 === Pw ? void 0 : Pw.querySelector(".rangeslider")) && void 0 !== ww ? ww : null;
        null === Fw || void 0 === Fw || Fw.setAttribute("data-pad-slider", ""), null === Fw || void 0 === Fw || Fw.setAttribute("data-pad-focusable", ""), null === Fw || void 0 === Fw || null === (Uw = Fw.querySelector(".rangeslider__handle")) || void 0 === Uw || Uw.setAttribute("data-pad-slider-handle", ""), Hw.current = Fw
      }), []), (0, Fw.useLayoutEffect)((() => {
        var ww, Pw;
        lw ? null === (ww = Hw.current) || void 0 === ww || ww.setAttribute("aria-disabled", "true") : null === (Pw = Hw.current) || void 0 === Pw || Pw.removeAttribute("aria-disabled")
      }), [lw]);
      const qw = Math.max(Ww(jw), Ww(Uw)),
        Mw = ww => {
          if (ww >= uw) return uw;
          if (ww <= Uw) return Uw;
          const Pw = Number((Math.round((ww - Uw) / jw) * jw + Uw).toFixed(qw));
          return Math.min(uw, Math.max(Uw, Pw))
        },
        mw = (0, Fw.useRef)(aw);
      mw.current = aw, (0, Fw.useEffect)((() => {
        const ww = dw.current;
        if (!ww) return;
        const Pw = ww => {
          var Pw;
          gw.has(ww.key) && (null === (Pw = mw.current) || void 0 === Pw || Pw.call(mw))
        };
        return ww.addEventListener("keyup", Pw), () => {
          ww.removeEventListener("keyup", Pw)
        }
      }), []);
      const fw = (0, Fw.useRef)(null),
        Bw = (0, Fw.useRef)((() => {}));
      Bw.current = () => {
        null === Kw || void 0 === Kw || Kw(!1), null === aw || void 0 === aw || aw()
      }, (0, Fw.useLayoutEffect)((() => {
        const ww = fw.current,
          Pw = dw.current;
        let Uw = !1;
        const Fw = () => {
            ww.state.active && ww.handleEnd()
          },
          Dw = ww => {
            Uw = Array.from(ww.touches).some((ww => ww.target instanceof Node && Pw.contains(ww.target))), "touchcancel" !== ww.type || Uw || Fw()
          },
          uw = () => {
            Uw || document.hasFocus() || Fw()
          },
          jw = ww => {
            Uw || ww.buttons !== 1 << [0, 2, 1][ww.button] || Fw()
          };
        return Pw.addEventListener("touchstart", Dw, !0), Pw.addEventListener("touchend", Dw, !0), Pw.addEventListener("touchcancel", Dw, !0), window.addEventListener("blur", uw), document.addEventListener("mousedown", jw, !0), () => {
          Pw.removeEventListener("touchstart", Dw, !0), Pw.removeEventListener("touchend", Dw, !0), Pw.removeEventListener("touchcancel", Dw, !0), window.removeEventListener("blur", uw), document.removeEventListener("mousedown", jw, !0), document.removeEventListener("mousemove", ww.handleDrag), document.removeEventListener("mouseup", ww.handleEnd), ww.state.active && Bw.current()
        }
      }), []);
      const zw = (0, Fw.useRef)(!1);
      return (0, ew.h)(Hw, {
        adjust: ww => {
          if (lw) return;
          const Fw = null !== Aw && void 0 !== Aw ? Aw : Math.max(jw, Math.round((uw - Uw) / 20 / jw) * jw),
            Dw = Mw(Pw + ww * Fw * (Lw ? -1 : 1));
          Dw !== Pw && (null === sw || void 0 === sw || sw(), pw(Dw), null === aw || void 0 === aw || aw())
        },
        setFraction: ww => {
          if (lw) return;
          const Fw = Mw(Uw + (Lw ? 1 - ww : ww) * (uw - Uw));
          Fw !== Pw && (zw.current || (zw.current = !0, null === sw || void 0 === sw || sw()), pw(Fw))
        },
        endDrag: () => {
          zw.current && (zw.current = !1, null === aw || void 0 === aw || aw())
        }
      }), (0, hw.jsx)("div", {
        ref: dw,
        style: {
          display: "contents"
        },
        ...Qw.d,
        children: (0, hw.jsx)(Dw.c, {
          ref: fw,
          value: Pw,
          min: Uw,
          max: uw,
          step: jw,
          onChange: (ww, Pw) => {
            if ("keydown" !== Pw.type) {
              if ("mousemove" === Pw.type && 0 === Pw.buttons) return void fw.current.handleEnd();
              if (fw.current.state.limit <= 0) return
            }
            pw(Mw(ww))
          },
          orientation: ow,
          reverse: Lw,
          tooltip: tw,
          labels: Ew,
          handleLabel: Zw,
          format: nw,
          onChangeStart: () => {
            null === sw || void 0 === sw || sw(), null === Kw || void 0 === Kw || Kw(!0)
          },
          onChangeComplete: () => {
            Bw.current()
          }
        })
      })
    }
    async function sw() {
      const ww = Kw.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await ww.getResult() && (0, tw.reloadBloxd)()
    }

    function aw(ww) {
      let {
        label: Pw,
        options: Uw,
        value: Fw,
        onChange: Dw,
        circleInfoText: uw
      } = ww;
      return (0, hw.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, hw.jsxs)("div", {
          className: "SliderText",
          children: [Pw, uw && (0, hw.jsx)(jw.b, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: uw
          })]
        }), (0, hw.jsx)(pw.c, {
          ariaLabel: Pw,
          options: Uw,
          value: Fw,
          onChange: Dw
        })]
      })
    }
  },
  12301: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => ew
    });
    var Fw = Uw(1972),
      Dw = Uw(18),
      uw = Uw(1527),
      jw = Uw(12307),
      pw = Uw(4367),
      ow = Uw(4444),
      Lw = Uw(4325),
      Kw = Uw(9697),
      tw = Uw(1428);

    function ew() {
      const {
        t: ww
      } = (0, uw.F)(), {
        gameState: Pw
      } = (0, Dw.p)(["gameState"]), Uw = (0, jw.l)((0, Lw.n)("runningSpeed"), (0, Lw.n)("walkingSpeed")), ew = !(0, pw.w)((0, ow.i)().hudElements, "sprint");
      return "inGame" !== Pw || Uw ? (0, tw.jsx)(Kw.e, {
        label: ww("touchSettings:sprintKey"),
        checked: ew,
        onClick: ww => {
          (0, pw.V)("sprint", !ww), (0, Fw.reportAnalyticsClick)({
            id: "touch_settings.sprint_key",
            value: ww ? "show" : "hide"
          })
        },
        circleInfoText: ww("touchSettings:sprintKeyInfo")
      }) : null
    }
  },
  12316: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => ow
    });
    var Fw = Uw(18),
      Dw = Uw(12322),
      uw = Uw(1527),
      jw = Uw(9697),
      pw = Uw(1428);

    function ow() {
      const {
        t: ww
      } = (0, uw.F)(), {
        clientEscMenuOptions: Pw
      } = (0, Fw.p)(["clientEscMenuOptions"]);
      return (0, Dw.d)() ? (0, pw.jsx)(jw.e, {
        label: ww("settingsMenu:vibration"),
        checked: Pw.vibration,
        onClick: ww => {
          Fw.d.setClientEscMenuOptions({
            vibration: ww
          })
        },
        circleInfoText: ww("settingsMenu:vibrationInfo")
      }) : null
    }
  },
  12329: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      h: () => TU,
      e: () => VU
    });
    var Fw = Uw(76),
      Dw = Uw(1972),
      uw = Uw(18),
      jw = Uw(1527),
      pw = Uw(1813),
      ow = Uw(9697),
      Lw = Uw(12337),
      Kw = Uw(1943),
      tw = Uw(1390),
      ew = Uw.n(tw),
      Qw = Uw(1885),
      hw = Uw(1853),
      Ew = Uw(12345),
      Zw = Uw(4367),
      gw = Uw(1428);

    function Ww(ww) {
      let {
        className: Pw,
        keepPlace: Uw
      } = ww;
      return Uw ? (0, gw.jsx)("div", {
        className: ew()(Pw, "Placeholder")
      }) : null
    }

    function nw(ww) {
      let {
        id: Pw,
        elements: Uw,
        actionButtons: Fw,
        keyNames: Dw,
        className: uw,
        keepPlace: pw,
        onHidden: ow
      } = ww;
      const {
        t: Lw
      } = (0, jw.F)();
      if (!Ew.g[Pw].hide) return (0, gw.jsx)(Ww, {
        className: uw,
        keepPlace: pw
      });
      const tw = (0, Zw.w)(Uw, Pw);
      return (0, gw.jsx)(Kw.W, {
        className: uw,
        ariaLabel: Lw(tw ? "hudLayout:showElement" : "hudLayout:hideElement", {
          name: (0, Ew.y)(Pw, Fw, Lw, Dw)
        }),
        pressed: !tw,
        onClick: () => {
          ow(Pw, !tw)
        },
        children: (0, gw.jsx)(hw.b, {
          name: tw ? "eye-slash" : "eye"
        })
      })
    }

    function sw(ww) {
      let {
        id: Pw,
        elements: Uw,
        actionButtons: Fw,
        keyNames: Dw,
        className: uw,
        keepPlace: pw,
        onlyWhenMoved: ow,
        locked: Lw,
        onReset: tw
      } = ww;
      const {
        t: ew
      } = (0, jw.F)(), Qw = (0, Zw.L)(Uw[Pw]);
      return ow && Qw ? (0, gw.jsx)(Ww, {
        className: uw,
        keepPlace: pw
      }) : (0, gw.jsx)(Kw.W, {
        className: uw,
        disabled: Qw || Lw,
        ariaLabel: ew("hudLayout:resetElement", {
          name: (0, Ew.y)(Pw, Fw, ew, Dw)
        }),
        analyticsClick: {
          id: "hud_layout.reset_element",
          value: Pw
        },
        onClick: ww => {
          ow && dw(ww.currentTarget), tw(Pw)
        },
        children: (0, gw.jsx)(hw.b, {
          name: "rotate-left"
        })
      })
    }

    function aw(ww) {
      let {
        id: Pw,
        actionButtons: Uw,
        keyNames: Fw,
        className: Dw,
        keepPlace: uw,
        locked: pw,
        lockable: ow,
        onLocked: Lw
      } = ww;
      const {
        t: tw
      } = (0, jw.F)();
      return ow || pw ? (0, gw.jsx)(Kw.W, {
        className: Dw,
        ariaLabel: tw(pw ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
          name: (0, Ew.y)(Pw, Uw, tw, Fw)
        }),
        pressed: pw,
        active: pw,
        analyticsClick: {
          id: "hud_layout.edit",
          value: `${pw?"unlock":"lock"}:${Pw}`
        },
        onClick: () => {
          Lw(Pw, !pw)
        },
        children: (0, gw.jsx)(hw.b, {
          name: pw ? "lock" : "lock-open"
        })
      }) : (0, gw.jsx)(Ww, {
        className: Dw,
        keepPlace: uw
      })
    }

    function Aw(ww) {
      let {
        className: Pw,
        open: Uw,
        name: Fw,
        onToggle: Dw
      } = ww;
      const {
        t: uw
      } = (0, jw.F)();
      return (0, gw.jsx)(Kw.W, {
        className: Pw,
        ariaLabel: uw(Uw ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
          name: Fw
        }),
        pressed: Uw,
        analyticsClick: {
          id: "hud_layout.children",
          value: Uw ? "close" : "open"
        },
        onClick: () => {
          Dw(!Uw)
        },
        children: (0, gw.jsx)(hw.b, {
          name: Uw ? "angle-up" : "angle-down"
        })
      })
    }

    function lw(ww, Pw) {
      var Uw;
      ww.contains(document.activeElement) && Pw.focus({
        preventScroll: !0
      }), null === (Uw = (0, Qw.h)()) || void 0 === Uw || Uw.handOverPadFocus(ww, Pw)
    }

    function dw(ww) {
      const Pw = ww.closest("[data-hud-row]"),
        Uw = null === Pw || void 0 === Pw ? void 0 : Pw.querySelector(".HudElementRowName");
      return !(!Pw || !Uw) && (lw(Pw, Uw), !0)
    }
    const Hw = "button:not(:disabled), [role=button]:not([aria-disabled='true'])";

    function qw(ww, Pw) {
      return "joystick" === ww && !Pw
    }

    function Mw() {
      const {
        t: ww
      } = (0, jw.F)();
      return (0, gw.jsx)(Kw.W, {
        className: "HudFixJoystickButton",
        analyticsClick: {
          id: "hud_layout.fix_joystick"
        },
        onClick: ww => {
          const Pw = ww.currentTarget;
          if (!dw(Pw)) {
            const ww = function(ww) {
              var Pw, Uw;
              const Fw = [ww.previousElementSibling, ww.nextElementSibling].find((ww => ww instanceof HTMLElement && ww.matches(Hw)));
              return null !== (Pw = null !== Fw && void 0 !== Fw ? Fw : null === (Uw = ww.closest(".HudLayoutSidePanel, .HudFullScreenToolbar")) || void 0 === Uw ? void 0 : Uw.querySelector(`:is(${Hw}):not(.HudFixJoystickButton)`)) && void 0 !== Pw ? Pw : null
            }(Pw);
            ww && lw(Pw, ww)
          }
          uw.d.setClientEscMenuOptions({
            joystickMode: "fixed_shown"
          })
        },
        children: ww("hudLayout:fixJoystick")
      })
    }
    var mw = Uw(97),
      fw = Uw(1612),
      Bw = Uw(1597),
      zw = Uw(5033),
      Yw = Uw(4325),
      Sw = Uw(5645),
      iw = Uw(12354),
      kw = Uw(12362),
      xw = Uw(4441),
      Gw = Uw(4447),
      vw = Uw(6061),
      Cw = Uw(127),
      yw = Uw(472),
      Rw = Uw(12367);
    const Ow = ww => ({
      [Ew.f]: ww
    });

    function Tw(ww) {
      let {
        id: Pw,
        slot: Uw,
        icon: Dw,
        label: uw,
        hidden: jw,
        className: pw,
        face: ow
      } = ww;
      const Lw = (0, Fw.useRef)(null);
      return (0, Fw.useLayoutEffect)((() => {
        ow && Lw.current && (0, Rw.o)(Lw.current, ow)
      }), [ow]), (0, gw.jsxs)("div", {
        className: ew()("TouchKeyHit", `TouchSlot${Uw}`, pw, {
          HudPreviewGhost: jw.has(Pw)
        }),
        ...Ow(Pw),
        children: [ow && (0, gw.jsx)("div", {
          ref: Lw,
          className: ew()("TouchKey", {
            Labelled: ow.classList.contains("Labelled")
          })
        }), !ow && (0, gw.jsxs)("div", {
          className: ew()("TouchKey", {
            Labelled: void 0 !== uw
          }),
          children: [Dw && (0, gw.jsx)(hw.b, {
            name: Dw
          }), void 0 !== uw && (0, gw.jsx)("span", {
            className: "TouchKeyLabel",
            children: uw
          })]
        })]
      })
    }

    function Jw(ww) {
      let {
        item: Pw,
        selected: Uw
      } = ww;
      const Dw = (0, Fw.useRef)(null);
      return (0, Fw.useLayoutEffect)((() => {
        Dw.current && (0, Rw.o)(Dw.current, Pw)
      }), [Pw]), (0, gw.jsx)("div", {
        ref: Dw,
        className: ew()("InvenItem", {
          Selected: Uw
        })
      })
    }
    const Vw = {
      emotes: "face-smile",
      perspective: "video",
      scoreboard: "list",
      tasks: "bars",
      cosmetics: "shirt",
      invite: "user-plus",
      settings: "gear"
    };

    function rw(ww) {
      let {
        id: Pw,
        hidden: Uw,
        parked: Fw,
        unslotted: Dw
      } = ww;
      return (0, gw.jsx)("div", {
        className: ew()("TopRightIcon", Gw.o[Pw], {
          HudPreviewGhost: Uw.has(Pw),
          [xw.e]: void 0 !== Fw,
          [xw.g]: Dw
        }),
        style: void 0 === Fw ? void 0 : {
          "--parked": Fw
        },
        children: (0, gw.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          ...Ow(Pw),
          children: (0, gw.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, gw.jsx)(hw.b, {
              name: Vw[Pw]
            })
          })
        })
      })
    }

    function Iw(ww) {
      let {
        portraitPhone: Pw,
        hidden: Uw,
        moved: Fw
      } = ww;
      const Dw = [...Zw.F].reverse(),
        uw = Dw.filter((ww => Uw.has(ww) && !Fw.has(ww)));
      return (0, gw.jsx)("div", {
        className: ew()("TopRightIcons TouchInGame", {
          Column: Pw
        }),
        children: Dw.map((ww => {
          const Pw = uw.indexOf(ww);
          return (0, gw.jsx)(rw, {
            id: ww,
            hidden: Uw,
            parked: Pw < 0 ? void 0 : Pw,
            unslotted: Uw.has(ww) && Fw.has(ww)
          }, ww)
        }))
      })
    }

    function Xw(ww) {
      let {
        portraitPhone: Pw,
        row: Uw,
        hidden: Dw,
        moved: uw
      } = ww;
      const {
        rowIcons: jw,
        pinnedIcons: pw,
        trayState: ow
      } = Uw, Lw = Pw ? (0, xw.G)(jw) : [], Kw = jw.filter((ww => "settings" === ww)), tw = jw.filter((ww => "settings" !== ww && !Lw.includes(ww))).reverse(), Qw = Lw.length > 0 && "gone" === ow, Ew = [...Kw, ...Qw ? ["tray"] : [], ...tw].filter((ww => "tray" === ww || Dw.has(ww) && !uw.has(ww))), Zw = ww => {
        const Pw = Ew.indexOf(ww);
        return Pw < 0 ? void 0 : Pw
      }, Ww = (ww, Pw) => (0, gw.jsx)(rw, {
        id: ww,
        hidden: Dw,
        parked: Pw ? Zw(ww) : void 0,
        unslotted: Pw && Dw.has(ww) && uw.has(ww)
      }, ww), nw = Zw("tray");
      return (0, gw.jsxs)("div", {
        className: ew()("TopRightIcons TouchInGame LegacyTouchRow", {
          Column: Pw
        }),
        children: [Kw.map((ww => Ww(ww, !0))), Lw.length > 0 && (0, gw.jsxs)("div", {
          className: ew()("TopRightIcon TopRightTrayToggle Open", {
            [xw.e]: Qw
          }),
          style: void 0 === nw ? void 0 : {
            "--parked": nw
          },
          children: [(0, gw.jsx)("div", {
            className: ew()("UiItemIcon SmallTextBold", {
              HudPreviewGhost: "filled" !== ow
            }),
            children: (0, gw.jsx)("div", {
              className: "ScaleOnHover",
              children: (0, gw.jsx)(hw.b, {
                name: "ellipsis"
              })
            })
          }), (0, gw.jsx)("div", {
            className: "TopRightTray",
            children: Lw.map((ww => Ww(ww, !1)))
          })]
        }), tw.map((ww => (0, gw.jsxs)(Fw.Fragment, {
          children: ["perspective" === ww && null !== pw.rightOfCamera && (0, gw.jsx)(Nw, {
            icon: pw.rightOfCamera
          }), Ww(ww, !0)]
        }, ww))), null !== pw.leftEnd && (0, gw.jsx)(Nw, {
          icon: pw.leftEnd
        })]
      })
    }

    function Nw(ww) {
      let {
        icon: Pw
      } = ww;
      return (0, gw.jsx)("div", {
        className: "TopRightIcon",
        children: (0, gw.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          children: (0, gw.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, gw.jsx)(hw.b, {
              name: Pw
            })
          })
        })
      })
    }

    function bw() {
      return (0, gw.jsx)("div", {
        className: "SocialBarContainer",
        children: (0, gw.jsx)("div", {
          className: "SocialBarOuter",
          children: (0, gw.jsx)("div", {
            className: "SocialBar",
            children: (0, gw.jsx)("div", {
              className: "CondensedSocialBarInner",
              children: (0, gw.jsx)("div", {
                className: "CondensedSectionsContainer",
                children: (0, gw.jsxs)("div", {
                  className: "CondensedSections",
                  children: [(0, gw.jsxs)("div", {
                    className: "CondensedSection CondensedSectionFriendRequests",
                    children: [(0, gw.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, gw.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, gw.jsx)(hw.b, {
                        name: "user-clock"
                      })
                    })]
                  }), (0, gw.jsx)("div", {
                    className: "SocialBarDividerContainer",
                    children: (0, gw.jsx)("div", {
                      className: "SocialBarDivider"
                    })
                  }), (0, gw.jsxs)("div", {
                    className: "CondensedSection CondensedSectionOnlineFriends",
                    children: [(0, gw.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, gw.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, gw.jsx)(hw.b, {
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
    const wP = [{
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

    function PP(ww) {
      let {
        ghost: Pw
      } = ww;
      const {
        t: Uw
      } = (0, jw.F)();
      return (0, gw.jsx)("div", {
        className: ew()("EffectInfosWrapper", {
          HudPreviewGhost: Pw
        }),
        ...Ow("effects"),
        children: wP.map((ww => {
          let {
            icon: Pw,
            labelKey: Fw,
            level: Dw,
            leftMs: uw
          } = ww;
          return (0, gw.jsxs)("div", {
            className: "EffectInfo",
            children: [(0, gw.jsx)("span", {
              className: "EffectInfoIcon HudPreviewEffectIcon",
              children: (0, gw.jsx)(hw.b, {
                name: Pw
              })
            }), (0, gw.jsxs)("div", {
              className: ew()("EffectInfoRightSide", {
                Untimed: null === uw
              }),
              children: [(0, gw.jsxs)("div", {
                className: "EffectInfoNameWrapper",
                children: [(0, gw.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: Uw(Fw)
                }), Dw > 1 && (0, gw.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: (0, yw.I)(Dw)
                })]
              }), null !== uw && (0, gw.jsx)("div", {
                className: "EffectInfoDuration SmallTextLight",
                children: (0, yw.hb)(uw)
              })]
            })]
          }, Fw)
        }))
      })
    }

    function UP(ww, Pw) {
      return ww && {
        ...ww,
        trayState: (0, xw.H)(Pw, (0, xw.G)(ww.rowIcons)).state
      }
    }
    const FP = {
        J: "JumpKey",
        C: "CrouchKey"
      },
      DP = {
        P: {
          icon: "crosshairs",
          labelKey: "touchKeys:scope"
        },
        X: {
          icon: "feather-pointed",
          labelKey: "touchKeys:fly"
        }
      },
      uP = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      jP = {
        0: "swords",
        1: "hammer",
        2: "cube",
        3: "cubes",
        5: "cookie"
      };

    function pP(ww) {
      let {
        presence: Pw,
        portraitPhone: Uw,
        hidden: Fw,
        actionButtons: Dw,
        joystickFixed: uw,
        keysAbove: pw,
        auraBar: ow,
        moved: Lw,
        legacyRow: Kw
      } = ww;
      const {
        t: tw
      } = (0, jw.F)(), {
        faces: Qw,
        items: Zw
      } = Pw, Ww = ww => ({
        HudPreviewGhost: (0, Ew.F)(ww).some((ww => Fw.has(ww)))
      });
      return (0, gw.jsxs)("div", {
        className: "InGameUi HudPreviewInGameUi",
        children: [(0, gw.jsx)("div", {
          className: "InGameHeaderContainer Touchscreen",
          children: (0, gw.jsxs)("div", {
            className: "InGameHeader",
            children: [(0, gw.jsx)("div", {
              className: "InGameHeaderLogo",
              children: "bloxd.io"
            }), (0, gw.jsx)("div", {
              className: "InGameHeaderSpacer"
            }), (0, gw.jsx)("div", {
              className: "InGameHeaderGameName",
              children: tw("hudLayout:previewGameName")
            })]
          })
        }), (0, gw.jsx)("div", {
          className: "TopLeftElements",
          children: (0, gw.jsx)("div", {
            className: "InGameHeaderAndChat",
            children: (0, gw.jsxs)("div", {
              className: "Chat",
              children: [(0, gw.jsx)("div", {
                className: "ChatMessages HideScrollbar",
                children: [tw("hudLayout:previewChatLine"), tw("hudLayout:previewChatJoined", {
                  name: "Arthur"
                }), tw("hudLayout:previewChatJoined", {
                  name: "Alex"
                })].map((ww => (0, gw.jsx)("div", {
                  className: "MessageWrapper",
                  children: (0, gw.jsx)("div", {
                    className: "TextFromServer",
                    children: (0, gw.jsx)("div", {
                      className: "IndividualText",
                      children: ww
                    })
                  })
                }, ww)))
              }), (0, gw.jsxs)("div", {
                className: "ChatIcons",
                children: [(0, gw.jsx)("button", {
                  type: "button",
                  tabIndex: -1,
                  className: ew()("ChatIconWrapper SmallTextLight", Ww("chat")),
                  ...Ow("chat"),
                  children: (0, gw.jsx)(hw.b, {
                    name: "comment-dots",
                    className: "ChatIcon"
                  })
                }), (0, gw.jsx)("div", {
                  className: "QuickChat",
                  children: (0, gw.jsx)("button", {
                    type: "button",
                    tabIndex: -1,
                    className: ew()("QuickChatIconWrapper SmallTextLight", Ww("quickChat")),
                    ...Ow("quickChat"),
                    children: (0, gw.jsx)(hw.b, {
                      name: "comment-smile",
                      className: "QuickChatIcon"
                    })
                  })
                })]
              })]
            })
          })
        }), (0, gw.jsx)("div", {
          className: "RightElements RightElementsTouchscreen",
          children: (0, gw.jsxs)("div", {
            className: "TopRightElements",
            children: [(0, gw.jsx)("div", {
              className: "TopRightElementsLeft",
              children: (0, gw.jsxs)("div", {
                className: "TopRightIconsContainer",
                ...Ow("menu"),
                children: [null === Kw && (0, gw.jsx)(Iw, {
                  portraitPhone: Uw,
                  hidden: Fw,
                  moved: Lw
                }), null !== Kw && (0, gw.jsx)(Xw, {
                  portraitPhone: Uw,
                  row: Kw,
                  hidden: Fw,
                  moved: Lw
                })]
              })
            }), Cw.featureFlags.useSocialFeatures && (0, gw.jsx)("div", {
              className: "TopRightElementsRight",
              children: (0, gw.jsx)(bw, {})
            })]
          })
        }), (0, gw.jsx)("div", {
          className: "HudPreviewCrosshair"
        }), (0, gw.jsx)("div", {
          className: "TouchInteractHit HudPreviewInteract",
          children: (0, gw.jsxs)("div", {
            className: "TouchInteractKey",
            ...Ow("interact"),
            children: [(0, gw.jsx)("div", {
              className: "TouchInteractIcon",
              children: (0, gw.jsx)(hw.b, {
                name: "hand-back-point-up"
              })
            }), (0, gw.jsx)("div", {
              children: tw("hudLayout:previewInteract")
            })]
          })
        }), (0, gw.jsx)("div", {
          className: "BottomCentre",
          children: (0, gw.jsxs)("div", {
            className: "BottomElements",
            children: [(0, gw.jsx)("div", {
              className: "BottomLeftElements Touch",
              children: (0, gw.jsx)(PP, {
                ghost: Fw.has("effects")
              })
            }), (0, gw.jsxs)("div", {
              className: "BottomMiddleElements",
              children: [(0, gw.jsx)("div", {
                className: "BottomScreenStatBarList",
                ...Ow("hotbar"),
                children: (0, gw.jsx)("div", {
                  className: "BottomScreenStatBarWrapper",
                  children: (0, gw.jsxs)("div", {
                    className: "BottomScreenStatBarBackground",
                    children: [(0, gw.jsx)("div", {
                      className: "BottomScreenStatBar HealthBar",
                      style: {
                        transform: "scaleX(0.8)",
                        transformOrigin: "left center"
                      }
                    }), (0, gw.jsxs)("div", {
                      className: "BottomScreenStatBarText SmallTextBold",
                      children: [(0, gw.jsx)(hw.b, {
                        name: "heart"
                      }), " 80/100"]
                    })]
                  })
                })
              }), ow && (0, gw.jsxs)("div", {
                className: "AuraBarWrapper",
                children: [(0, gw.jsxs)("div", {
                  className: "AuraBarLabel SmallTextBold",
                  children: [(0, gw.jsx)("img", {
                    className: "AuraBarLabelImage",
                    src: (0, vw.f)("glint"),
                    alt: ""
                  }), (0, gw.jsx)("div", {
                    className: "AuraBarLabelText",
                    children: "0"
                  })]
                }), (0, gw.jsx)(Bw.d, {
                  level: 2,
                  surface: "page",
                  className: "AuraBar",
                  children: (0, gw.jsx)("div", {
                    className: "AuraBarBackground",
                    style: {
                      width: "40%"
                    }
                  })
                })]
              }), (0, gw.jsx)("div", {
                className: "HotBarRow",
                children: (0, gw.jsx)("div", {
                  className: ew()("HotBarContainer Touch", {
                    KeysAbove: pw
                  }),
                  children: (0, gw.jsxs)("div", {
                    className: "HotBar",
                    ...Ow("hotbar"),
                    children: [(0, gw.jsxs)("div", {
                      className: ew()("TouchInventoryKeys", {
                        NoAuraBar: !ow
                      }),
                      children: [(0, gw.jsx)("div", {
                        className: ew()("TouchInventoryKey ShopKey", Ww("shop"), {
                          Hidden: !Pw.shop
                        }),
                        ...Ow("shop"),
                        children: (0, gw.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, gw.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, gw.jsx)(hw.b, {
                              name: "cart-shopping"
                            })
                          })
                        })
                      }), (0, gw.jsx)("div", {
                        className: ew()("TouchInventoryKey BagKey", Ww("bag"), {
                          Hidden: !Pw.bag
                        }),
                        ...Ow("bag"),
                        children: (0, gw.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, gw.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, gw.jsx)(hw.b, {
                              name: "backpack"
                            })
                          })
                        })
                      })]
                    }), (0, gw.jsxs)("div", {
                      className: "HotBarGameItemsContainer",
                      children: [null !== Zw && Zw.map(((ww, Pw) => (0, gw.jsx)(Jw, {
                        item: ww,
                        selected: ww.classList.contains("Selected")
                      }, Pw))), null === Zw && uP.map((ww => {
                        const Pw = jP[ww];
                        return (0, gw.jsx)("div", {
                          className: ew()("InvenItem", {
                            Selected: 0 === ww
                          }),
                          children: Pw && (0, gw.jsx)("div", {
                            className: "HudPreviewItem",
                            children: (0, gw.jsx)(hw.b, {
                              name: Pw
                            })
                          })
                        }, ww)
                      }))]
                    })]
                  })
                })
              })]
            }), (0, gw.jsx)("div", {
              className: "BottomRightElements",
              children: (0, gw.jsxs)("div", {
                className: "TouchComponentsButtons",
                children: [null !== Qw && Rw.i.map((ww => {
                  const Pw = Qw[ww];
                  return !Pw && "U" === ww && Dw && Qw.A ? (0, gw.jsx)(Tw, {
                    id: "use",
                    slot: ww,
                    icon: "hand-back-point-up",
                    className: "HudPreviewContextSlot",
                    hidden: Fw
                  }, ww) : Pw && (0, gw.jsx)(Tw, {
                    id: Rw.e[ww],
                    slot: ww,
                    face: Pw,
                    className: FP[ww],
                    hidden: Fw
                  }, ww)
                })), (0, Rw.t)(Pw, Dw).map((ww => (0, gw.jsx)(Tw, {
                  id: Rw.e[ww],
                  slot: ww,
                  icon: DP[ww].icon,
                  label: tw(DP[ww].labelKey),
                  className: "HudPreviewContextSlot",
                  hidden: Fw
                }, ww))), null === Qw && (0, gw.jsxs)(gw.Fragment, {
                  children: [(0, gw.jsx)(Tw, {
                    id: "jump",
                    slot: "J",
                    icon: "arrow-up-from-line",
                    className: "JumpKey",
                    hidden: Fw
                  }), (0, gw.jsx)(Tw, {
                    id: "crouch",
                    slot: "C",
                    icon: "arrow-down-to-line",
                    className: "CrouchKey",
                    hidden: Fw
                  }), Dw && (0, gw.jsxs)(gw.Fragment, {
                    children: [(0, gw.jsx)(Tw, {
                      id: "attack",
                      slot: "A",
                      icon: "swords",
                      hidden: Fw
                    }), (0, gw.jsx)(Tw, {
                      id: "use",
                      slot: "U",
                      icon: "hand-back-point-up",
                      hidden: Fw
                    })]
                  }), (0, Rw.k)(Dw).map((ww => (0, gw.jsx)(Tw, {
                    id: Rw.e[ww],
                    slot: ww,
                    icon: DP[ww].icon,
                    label: tw(DP[ww].labelKey),
                    hidden: Fw
                  }, ww))), (0, gw.jsx)(Tw, {
                    id: "game",
                    slot: "G",
                    icon: "bolt",
                    hidden: Fw
                  }), (0, gw.jsx)(Tw, {
                    id: "zoom",
                    slot: "Z",
                    icon: "magnifying-glass-plus",
                    hidden: Fw
                  }), (0, gw.jsx)(Tw, {
                    id: "drop",
                    slot: "D",
                    icon: "hand-holding-box",
                    hidden: Fw
                  })]
                })]
              })
            })]
          })
        }), (0, gw.jsxs)("div", {
          className: "TouchMovementWrapper",
          children: [(0, gw.jsx)("div", {
            className: "JoystickZone HudPreviewJoystickZone",
            children: (0, gw.jsxs)("div", {
              className: ew()("Joystick Resting HudPreviewJoystick", {
                Floating: !uw
              }),
              ...Ow("joystick"),
              children: [(0, gw.jsx)("div", {
                className: "JoystickBase"
              }), (0, gw.jsx)("div", {
                className: "JoystickKnob"
              })]
            })
          }), Pw.sprint && (0, gw.jsx)("div", {
            className: ew()("TouchSprintHit", Ww("sprint"), {
              AtHome: !uw
            }),
            ...Ow("sprint"),
            children: (0, gw.jsx)("div", {
              className: "TouchKey TouchSprintKey Lit",
              children: (0, gw.jsx)(hw.b, {
                name: "person-running"
              })
            })
          })]
        })]
      })
    }

    function oP() {
      const [ww, Pw] = (0, Fw.useState)({}), Uw = (0, Fw.useCallback)((ww => {
        Pw((Pw => [...new Set([...Object.keys(Pw), ...Object.keys(ww)])].every((Uw => Pw[Uw] === ww[Uw])) ? Pw : ww))
      }), []);
      return [ww, Uw]
    }
    const LP = .05,
      KP = 2 * LP;

    function tP(ww) {
      var Pw;
      let {
        selected: Uw,
        layout: Fw,
        actionButtons: Dw,
        keyNames: uw,
        overlaps: pw,
        scaleCaps: ow,
        joystickFixed: Lw,
        onScale: tw,
        onHidden: Qw,
        onReset: Ww,
        locked: Aw,
        lockable: lw,
        onLocked: dw,
        extra: Hw
      } = ww;
      const {
        t: mw
      } = (0, jw.F)(), fw = Uw ? Ew.g[Uw] : null, Bw = null !== Uw && Aw.has(Uw), zw = Uw ? (0, Zw.D)(Fw.hudElements, Uw)[2] : 1, Yw = null !== (Pw = Uw && ow[Uw]) && void 0 !== Pw ? Pw : Zw.i, Sw = ww => {
        Uw && tw(Uw, Math.min(Yw, Math.round(100 * (zw + ww * KP)) / 100))
      };
      return (0, gw.jsxs)(gw.Fragment, {
        children: [(0, gw.jsxs)("div", {
          className: ew()("HudQuickName SmallTextBold", {
            Overlap: pw.length > 0
          }),
          children: [pw.length > 0 && (0, gw.jsx)(hw.b, {
            name: "triangle-exclamation"
          }), fw ? (0, Ew.y)(fw.id, Dw, mw, uw) : mw("hudLayout:fullScreenHint"), pw.length > 0 && (0, gw.jsx)("span", {
            className: "HudQuickOverlap",
            children: mw("hudLayout:overlapsShort", {
              names: (0, Ew.v)(pw, Dw, mw, uw)
            })
          })]
        }), fw && (0, gw.jsxs)("div", {
          className: "HudQuickSize",
          children: [(0, gw.jsx)(Kw.W, {
            disabled: Bw || zw <= Zw.k,
            ariaLabel: mw("hudLayout:smaller"),
            onClick: () => {
              Sw(-1)
            },
            children: (0, gw.jsx)(hw.b, {
              name: "minus"
            })
          }), (0, gw.jsx)("span", {
            className: "HudQuickSizeValue",
            children: `${Math.round(100*zw)}%`
          }), (0, gw.jsx)(Kw.W, {
            disabled: Bw || zw >= Yw,
            ariaLabel: mw("hudLayout:larger"),
            onClick: () => {
              Sw(1)
            },
            children: (0, gw.jsx)(hw.b, {
              name: "plus"
            })
          })]
        }), (fw || Hw) && (0, gw.jsxs)("div", {
          className: "HudQuickActions",
          children: [fw && (0, gw.jsxs)(gw.Fragment, {
            children: [(0, gw.jsx)(aw, {
              id: fw.id,
              actionButtons: Dw,
              keyNames: uw,
              locked: Bw,
              lockable: lw(fw.id),
              onLocked: dw
            }), (0, gw.jsx)(nw, {
              id: fw.id,
              elements: Fw.hudElements,
              actionButtons: Dw,
              keyNames: uw,
              onHidden: Qw
            }), (0, gw.jsx)(sw, {
              id: fw.id,
              elements: Fw.hudElements,
              actionButtons: Dw,
              keyNames: uw,
              locked: Bw,
              onReset: Ww
            }), qw(fw.id, Lw) && (0, gw.jsx)(Mw, {})]
          }), Hw]
        })]
      })
    }
    var eP = Uw(1448),
      QP = Uw(6880),
      hP = Uw(6886);
    const EP = "HudPreviewDoc",
      ZP = {
        hotbar: "TouchHotbar",
        keysAbove: "TouchHotbarKeysAbove",
        bagOnly: "TouchHotbarBagOnly",
        hasShop: "TouchHotbarHasShop",
        hasBag: "TouchHotbarHasBag"
      },
      gP = new Set([EP, ...Object.values(ZP), ...Object.values(hP.e)]),
      WP = new Set(Zw.z.map(Gw.y)),
      nP = new Set(Gw.i),
      sP = 'style, link[rel="stylesheet"]';

    function aP(ww, Pw, Uw, Fw) {
      const Dw = new Map,
        uw = new Set,
        jw = new URL(ww.baseURI).origin,
        pw = Pw => {
          var Uw;
          if ("LINK" !== Pw.nodeName) return !0;
          const Fw = null === (Uw = Pw.getAttribute("href")) || void 0 === Uw ? void 0 : Uw.trim();
          if (!Fw) return !1;
          try {
            return new URL(Fw, ww.baseURI).origin === jw
          } catch {
            return !1
          }
        };
      let ow = null;
      const Lw = () => {
          ow !== (0 === uw.size) && (ow = 0 === uw.size, null === Fw || void 0 === Fw || Fw(ow))
        },
        Kw = ww => {
          const Pw = ww.cloneNode(!0);
          if ("LINK" === Pw.tagName) {
            uw.add(Pw);
            const ww = () => {
              uw.delete(Pw), Lw()
            };
            Pw.addEventListener("load", ww), Pw.addEventListener("error", ww), Uw && Pw.addEventListener("load", Uw)
          }
          return Pw
        },
        tw = () => {
          const Fw = function(ww) {
              const Pw = [...ww.body.children].filter((ww => ww.matches(sP)));
              return [...ww.head.querySelectorAll(sP), ...Pw]
            }(ww).filter(pw),
            jw = new Set(Fw);
          for (const [ww, Pw] of Dw) jw.has(ww) || (Pw.remove(), Dw.delete(ww), uw.delete(Pw));
          let ow = null;
          for (let ww = Fw.length - 1; ww >= 0; ww--) {
            const uw = Fw[ww];
            let jw = Dw.get(uw);
            jw ? "STYLE" === uw.tagName && jw.textContent !== uw.textContent && (jw.textContent = uw.textContent, null === Uw || void 0 === Uw || Uw()) : (jw = Kw(uw), Dw.set(uw, jw), Pw.head.insertBefore(jw, ow)), ow = jw
          }
          Lw()
        };
      tw();
      const ew = new MutationObserver(tw);
      return ew.observe(ww.head, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), ew.observe(ww.body, {
        childList: !0
      }), () => {
        ew.disconnect()
      }
    }

    function AP(ww, Pw, Uw) {
      const Fw = [...ww.documentElement.classList].filter((ww => !gP.has(ww) && !nP.has(ww))),
        Dw = [...Pw.documentElement.classList].filter((ww => nP.has(ww))),
        uw = [EP, ZP.hotbar, ZP.hasShop, ZP.hasBag, ...Object.values(hP.e)];
      "above" === Uw ? uw.push(ZP.keysAbove) : "bagOnly" === Uw && uw.push(ZP.bagOnly), Pw.documentElement.className = [...Fw, ...uw, ...Dw].join(" ")
    }
    const lP = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"],
      dP = ["--in-game-zoom", "--ui-size"];

    function HP(ww, Pw, Uw, Fw, Dw) {
      const uw = (0, Zw.A)(Uw, Fw, "joystick"),
        jw = (0, Gw.A)((0, Gw.J)(Uw, Fw, Dw), Fw),
        pw = jw.classes.filter((ww => !WP.has(ww))),
        ow = Pw.documentElement,
        Lw = Uw.hudLayouts[Fw].hudSafe,
        Kw = (0, Gw.E)(Lw, window.innerWidth, window.innerHeight, qP(), Lw ? (0, Gw.K)(Pw) : 0);
      (0, Gw.N)({
        ...jw,
        classes: pw
      }, {
        vars: ow,
        safe: ow,
        classes: ow
      }), ow.style.setProperty("--preview-joystick-shift-left", `${Kw[3]}px`), ow.style.setProperty("--preview-joystick-shift-bottom", `${Kw[2]}px`), ow.style.setProperty("--preview-joystick-scale", String(uw[2])), (0, QP.g)(ow, Pw, Uw, Fw);
      for (const tw of lP) ow.style.setProperty(tw, ww.documentElement.style.getPropertyValue(tw) || "0px");
      for (const tw of dP) ow.style.setProperty(tw, ww.documentElement.style.getPropertyValue(tw))
    }

    function qP() {
      return (0, Gw.H)(uw.d.get("notchSize"), window.innerWidth, window.innerHeight)
    }

    function MP(ww) {
      return (0, Gw.v)(qP(), (0, Gw.K)(ww))
    }

    function mP(ww, Pw, Uw) {
      const Fw = ww.documentElement.style,
        Dw = (0, Gw.G)(Pw),
        uw = Fw.getPropertyValue(Dw);
      try {
        return Uw((ww => {
          Fw.setProperty(Dw, String(ww))
        }))
      } finally {
        "" === uw ? Fw.removeProperty(Dw) : Fw.setProperty(Dw, uw)
      }
    }

    function fP(ww, Pw) {
      const [Uw, Fw] = mP(ww, "hotbar", (Pw => {
        const Uw = Uw => {
          var Fw, Dw;
          return Pw(Uw), null !== (Fw = null === (Dw = ww.querySelector(".HotBarGameItemsContainer")) || void 0 === Dw ? void 0 : Dw.getBoundingClientRect().width) && void 0 !== Fw ? Fw : 0
        };
        return [Uw(1), Uw(Zw.i)]
      }));
      return Uw <= 0 ? Zw.i : Math.min(Zw.i, Math.max(1, Math.floor(Fw / Uw / Pw + 1e-6) * Pw))
    }
    const BP = 3,
      zP = .5,
      YP = ww => ww.right - ww.left;
    const SP = (ww, Pw) => Math.abs((0, iw.b)(ww).x - (0, iw.b)(Pw).x) + Math.abs((0, iw.b)(ww).y - (0, iw.b)(Pw).y) + Math.abs(YP(ww) - YP(Pw));

    function iP(ww, Pw, Uw, Fw, Dw) {
      let {
        canKeep: uw = () => !0,
        passes: jw = BP,
        before: pw
      } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
      const ow = Pw.hudLayouts[Uw].hudLocked.filter(uw);
      if (0 === ow.length) return Pw;
      const Lw = [...Ew.d].filter((Fw => !ow.includes(Fw) && (0, Zw.A)(ww, Uw, Fw).join() === (0, Zw.A)(Pw, Uw, Fw).join())),
        Kw = ww => {
          const Pw = (0, iw.L)(Lw.flatMap((Pw => ww[Pw] ? [ww[Pw]] : [])));
          return {
            ...ww,
            cluster: null !== Pw && void 0 !== Pw ? Pw : void 0
          }
        };
      let tw = null;
      const ew = ww => {
          tw = ww;
          const Pw = Dw(ww);
          return Pw && {
            ...Pw,
            boxes: Kw(Pw.boxes)
          }
        },
        Qw = pw ? {
          ...pw,
          boxes: Kw(pw.boxes)
        } : ew(ww),
        hw = Qw && ew(Pw);
      if (!Qw || !hw) return Pw;
      const gw = Qw.boxes;
      let Ww = hw.boxes;
      const nw = Qw.keysAbove !== hw.keysAbove,
        sw = nw || Boolean(Qw.shopAlone) !== Boolean(hw.shopAlone),
        aw = new Set(ow.filter((ww => !(0, Ew.z)(ww) || !("bag" === ww ? nw : sw))));
      let Aw = Pw;
      for (let Ew = 0; Ew < jw && aw.size > 0; Ew++) {
        var lw, dw;
        const ww = new Map;
        for (const Pw of aw) {
          const Dw = gw[Pw],
            uw = Ww[Pw],
            jw = Dw && uw ? kP((0, Zw.A)(Aw, Uw, Pw), Dw, uw, Fw) : null;
          jw ? ww.set(Pw, jw) : aw.delete(Pw)
        }
        if (0 === ww.size) break;
        let Dw = Aw;
        for (const [Pw, Fw] of ww) Dw = (0, Zw.pb)(Dw, Uw, Pw, Fw);
        const uw = null === (lw = ew(Dw)) || void 0 === lw ? void 0 : lw.boxes;
        if (!uw) return Pw;
        let jw = Aw;
        for (const [Pw, Fw] of ww) {
          const ww = uw[Pw];
          ww && SP(gw[Pw], ww) < SP(gw[Pw], Ww[Pw]) - zP ? jw = (0, Zw.pb)(jw, Uw, Pw, Fw) : aw.delete(Pw)
        }
        if (jw === Aw) break;
        const pw = [...ww.keys()].every((ww => aw.has(ww)));
        Aw = pw ? Dw : jw;
        const ow = pw ? uw : null === (dw = ew(Aw)) || void 0 === dw ? void 0 : dw.boxes;
        if (!ow) return Pw;
        Ww = ow
      }
      return tw !== Aw && Dw(Aw), Aw
    }

    function kP(ww, Pw, Uw, Fw) {
      let [Dw, uw, jw] = ww;
      const pw = {};
      YP(Uw) > 0 && Math.abs(YP(Pw) - YP(Uw)) > zP && (pw.scale = Math.max(Zw.k, Math.min(Zw.i, jw * YP(Pw) / YP(Uw))));
      const ow = (0, iw.b)(Pw).x - (0, iw.b)(Uw).x,
        Lw = (0, iw.b)(Pw).y - (0, iw.b)(Uw).y;
      return (Math.abs(ow) > zP || Math.abs(Lw) > zP) && (pw.dx = Dw + ow / Fw.width, pw.dy = uw + Lw / Fw.height), void 0 === pw.scale && void 0 === pw.dx ? null : pw
    }
    const xP = 40,
      GP = 5,
      vP = 6,
      CP = xP / 2,
      yP = 8;
    let RP = 0;

    function OP() {
      return RP > 0
    }
    const cP = ww => 0 === ww.dx && 0 === ww.dy,
      TP = .001,
      JP = ww => Math.abs(ww.dx) >= 5e-4 || Math.abs(ww.dy) >= 5e-4 ? ww : {
        dx: ww.dx,
        dy: ww.dy < 0 ? -.001 : TP
      };

    function VP(ww) {
      let {
        preview: Pw,
        stageRef: Uw,
        ringRef: Dw,
        centreLineRef: uw,
        snapCentre: jw,
        ready: pw,
        measure: ow,
        k: Lw,
        viewport: Kw,
        boxes: tw,
        pieces: ew,
        selected: Qw,
        insets: hw,
        layout: gw,
        canMove: Ww,
        onSelect: nw,
        onMove: sw
      } = ww;
      const aw = (0, Fw.useRef)(null),
        Aw = (0, Fw.useCallback)((() => null !== aw.current), []),
        lw = (ww, Pw) => {
          if (!Pw) return null;
          const Uw = (0, iw.b)(ww.origin),
            Fw = (0, iw.b)(Pw),
            Dw = (ww.to.dx - ww.from.dx) * Kw.width,
            uw = (ww.to.dy - ww.from.dy) * Kw.height,
            jw = Pw.right - Pw.left,
            pw = Pw.bottom - Pw.top;
          return {
            skew: {
              x: Fw.x - Uw.x - Dw,
              y: Fw.y - Uw.y - uw
            },
            box: {
              left: Uw.x - jw / 2,
              top: Uw.y - pw / 2,
              right: Uw.x + jw / 2,
              bottom: Uw.y + pw / 2
            }
          }
        },
        dw = (ww, Uw) => {
          var Fw;
          const jw = aw.current;
          if (!jw || jw.pointerId !== ww.pointerId) return;
          aw.current = null, null === (Fw = uw.current) || void 0 === Fw || Fw.classList.remove("Shown", "Snapped");
          const pw = Dw.current;
          if (pw && null !== jw.ringStyle && pw.setAttribute("style", jw.ringStyle), Uw && jw.moved) {
            const ww = cP(jw.to) ? null : ow(jw.id),
              Pw = ww ? (0, iw.I)(ww, (0, iw.E)(Kw.width, Kw.height, hw)) : {
                x: 0,
                y: 0
              },
              Uw = {
                dx: jw.to.dx + Pw.x / Kw.width,
                dy: jw.to.dy + Pw.y / Kw.height
              },
              Fw = cP(jw.to) ? Uw : JP(Uw);
            sw(jw.id, Fw.dx, Fw.dy)
          } else Pw(jw.id, null), Uw && jw.tapPick && nw(jw.tapPick)
        };
      return {
        busy: Aw,
        handlers: {
          onPointerDown: ww => {
            var Pw;
            if (!pw || aw.current || !ww.target.closest(".HudPreviewHandle")) return;
            const Fw = Uw.current.getBoundingClientRect(),
              Dw = {
                x: (ww.clientX - Fw.left) / Lw,
                y: (ww.clientY - Fw.top) / Lw
              },
              uw = (0, iw.y)(Dw, ew, xP / Lw),
              jw = null !== Qw ? Ew.p.get(Qw) : void 0,
              ow = void 0 !== jw && null !== (0, iw.y)(Dw, ew.filter((ww => {
                let {
                  id: Pw
                } = ww;
                return jw.has(Pw)
              })), xP / Lw),
              Kw = "menu" === Qw && void 0 !== tw.menu && (0, iw.f)(tw.menu, Dw) && ("menu" === uw || null !== uw && (0, xw.B)(uw, gw.hudElements[uw])),
              hw = ow ? Qw : Kw ? "menu" : null,
              Zw = null !== hw,
              sw = null !== hw && void 0 !== hw ? hw : uw;
            if (!sw) return;
            if (function(ww) {
                RP++;
                const Pw = Uw => {
                  Uw.pointerId === ww && (RP = Math.max(0, RP - 1), window.removeEventListener("pointerup", Pw, !0), window.removeEventListener("pointercancel", Pw, !0))
                };
                window.addEventListener("pointerup", Pw, !0), window.addEventListener("pointercancel", Pw, !0)
              }(ww.pointerId), !Ww(sw)) return void nw(Zw && uw ? uw : sw);
            nw(sw);
            const [Aw, lw] = null !== (Pw = gw.hudElements[sw]) && void 0 !== Pw ? Pw : [0, 0], dw = {
              dx: Aw,
              dy: lw
            }, Hw = {
              skew: {
                x: 0,
                y: 0
              },
              box: tw[sw]
            };
            aw.current = {
              id: sw,
              pointerId: ww.pointerId,
              startX: ww.clientX,
              startY: ww.clientY,
              origin: tw[sw],
              from: dw,
              to: dw,
              moved: !1,
              home: cP(dw) ? {
                centre: (0, iw.b)(tw[sw]),
                anchor: Hw
              } : null,
              away: cP(dw) ? null : Hw,
              anchor: Hw,
              ringStyle: null,
              tapPick: Zw ? uw : null
            }, ww.currentTarget.setPointerCapture(ww.pointerId)
          },
          onPointerMove: ww => {
            const Uw = aw.current;
            if (!Uw || Uw.pointerId !== ww.pointerId) return;
            const Fw = ww.clientX - Uw.startX,
              pw = ww.clientY - Uw.startY;
            if (!Uw.moved && Math.hypot(Fw, pw) < GP) return;
            const tw = !Uw.moved;
            var ew, Qw;
            (Uw.moved = !0, tw) && (Uw.ringStyle = null !== (ew = null === (Qw = Dw.current) || void 0 === Qw ? void 0 : Qw.getAttribute("style")) && void 0 !== ew ? ew : null);
            const Ew = (0, iw.E)(Kw.width, Kw.height, hw);
            if (!Uw.home) {
              var gw;
              Uw.to = {
                dx: 0,
                dy: 0
              }, Pw(Uw.id, Uw.to);
              const ww = ow(Uw.id),
                Fw = null !== (gw = lw(Uw, ww)) && void 0 !== gw ? gw : {
                  skew: {
                    x: 0,
                    y: 0
                  },
                  box: Uw.origin
                },
                Dw = (0, iw.b)(Uw.origin);
              Uw.home = {
                centre: ww ? (0, iw.b)(ww) : {
                  x: Dw.x - Uw.from.dx * Kw.width,
                  y: Dw.y - Uw.from.dy * Kw.height
                },
                anchor: Fw
              }
            }
            const Ww = Uw.home;
            let nw = !1;
            const sw = ww => {
                nw = !1;
                let Dw = (0, iw.n)(ww.box, Fw / Lw, pw / Lw, Ew);
                const uw = Kw.width / 2;
                if (jw && Math.abs((0, iw.b)(Uw.origin).x + Dw.x - uw) <= yP / Lw) {
                  const Pw = uw - (0, iw.b)(Uw.origin).x,
                    Fw = (0, iw.n)(ww.box, Pw, Dw.y, Ew);
                  nw = Math.abs(Fw.x - Pw) < .01, nw && (Dw = Fw)
                }
                const ow = (0, iw.w)(Uw.from, Dw.x - ww.skew.x, Dw.y - ww.skew.y, Kw.width, Kw.height);
                Uw.to = JP(ow), Uw.anchor = ww, Pw(Uw.id, Uw.to)
              },
              Aw = (0, iw.n)(Ww.anchor.box, Fw / Lw, pw / Lw, Ew),
              dw = uw.current,
              Hw = (0, iw.b)(Uw.origin),
              qw = ((0, Zw.S)(Uw.id) ? CP : vP) / Lw;
            if (Math.abs(Hw.x + Aw.x - Ww.centre.x) <= qw && Math.abs(Hw.y + Aw.y - Ww.centre.y) <= qw) Uw.to = {
              dx: 0,
              dy: 0
            }, Uw.anchor = Ww.anchor, nw = jw && Math.abs(Ww.centre.x - Kw.width / 2) < 1, Pw(Uw.id, Uw.to);
            else if (Uw.away) sw(Uw.away);
            else {
              var Mw;
              sw(Ww.anchor), Uw.away = null !== (Mw = lw(Uw, ow(Uw.id))) && void 0 !== Mw ? Mw : Ww.anchor, sw(Uw.away)
            }
            null === dw || void 0 === dw || dw.classList.add("Shown"), null === dw || void 0 === dw || dw.classList.toggle("Snapped", nw), (ww => {
              const Pw = Dw.current;
              if (Pw) {
                const {
                  skew: Uw,
                  box: Fw
                } = ww.anchor;
                Pw.style.left = Fw.left * Lw + "px", Pw.style.top = Fw.top * Lw + "px", Pw.style.width = (Fw.right - Fw.left) * Lw + "px", Pw.style.height = (Fw.bottom - Fw.top) * Lw + "px", Pw.style.translate = `${((ww.to.dx-ww.from.dx)*Kw.width+Uw.x)*Lw}px ${((ww.to.dy-ww.from.dy)*Kw.height+Uw.y)*Lw}px`
              }
            })(Uw)
          },
          onPointerUp: ww => {
            dw(ww, !0)
          },
          onPointerCancel: ww => {
            dw(ww, !1)
          }
        }
      }
    }
    var rP = Uw(9719),
      IP = Uw(12376),
      XP = Uw(12400),
      NP = Uw(12408),
      bP = Uw(12414);
    const wU = "<!DOCTYPE html><html><head></head><body></body></html>";

    function PU(ww, Pw) {
      return Object.keys(ww).filter((ww => ww !== Pw)).map((Pw => ww[Pw]))
    }

    function UU(ww) {
      return ww.map((ww => {
        let {
          id: Pw,
          box: Uw
        } = ww;
        return `${Pw}:${Uw.left},${Uw.top},${Uw.right},${Uw.bottom}`
      })).join(";")
    }

    function FU(ww) {
      const Pw = [],
        Uw = Pw => (0, Zw.S)(Pw) && !ww.documentElement.classList.contains((0, Gw.B)(Pw));
      for (const pw of ww.querySelectorAll(`[${Ew.f}]`)) {
        if (pw.matches(".TouchInventoryKey.Hidden")) continue;
        const ww = Uw(pw.getAttribute(Ew.f)) ? pw.querySelector(".ScaleOnHover") : null,
          Fw = (null !== ww && void 0 !== ww ? ww : pw).getBoundingClientRect();
        (Fw.width > 0 || Fw.height > 0) && Pw.push({
          id: pw.getAttribute(Ew.f),
          box: (0, iw.i)(Fw)
        })
      }
      const Fw = ww => (0, iw.L)(Pw.filter((Pw => {
          let {
            id: Uw
          } = Pw;
          return ww(Uw)
        })).map((ww => {
          let {
            box: Pw
          } = ww;
          return Pw
        }))),
        Dw = {};
      for (const pw of new Set(Pw.map((ww => ww.id)))) Dw[pw] = Fw((ww => ww === pw));
      for (const [pw, ow] of Ew.p) {
        const ww = Fw((ww => ow.has(ww)));
        ww && (Dw[pw] = ww)
      }
      const uw = ww.querySelector(".TouchInventoryKeys"),
        jw = uw ? (0, iw.i)(uw.getBoundingClientRect()) : null;
      return {
        boxes: Dw,
        pieces: Pw,
        pairHome: jw
      }
    }

    function DU(ww, Pw, Uw) {
      const Fw = Pw.right - Pw.left,
        Dw = Pw.bottom - Pw.top;
      return mP(ww, "cluster", (Pw => {
        const uw = Uw => {
            Pw(Uw);
            const Fw = [...ww.querySelectorAll(`[${Ew.f}]:not(.HudPreviewGhost)`)].filter((ww => Ew.d.has(ww.getAttribute(Ew.f)))).map((ww => (0, iw.i)(ww.getBoundingClientRect()))),
              Dw = (0, iw.L)(Fw);
            return Dw ? {
              w: Dw.right - Dw.left,
              h: Dw.bottom - Dw.top
            } : null
          },
          jw = ww => !ww || ww.w <= Fw && ww.h <= Dw,
          pw = uw(1),
          ow = uw(Zw.i);
        if (!pw || jw(ow)) return Zw.i;
        const Lw = (ww, Pw, Uw) => Pw > ww ? 1 + (Uw - ww) * (Zw.i - 1) / (Pw - ww) : Zw.i;
        let Kw = Math.floor(Math.min(Zw.i, Lw(pw.w, ow.w, Fw), Lw(pw.h, ow.h, Dw)) / Uw + 1e-6) * Uw;
        for (; Kw > 1 && !jw(uw(Kw));) Kw = Math.round(100 * (Kw - Uw)) / 100;
        return Math.max(1, Kw)
      }))
    }

    function uU(ww) {
      AP(document, ww, "ends");
      const Pw = (0, bP.e)(ww);
      return AP(document, ww, Pw), (0, XP.b)(ww, {
        inGame: !1
      }), Pw
    }

    function jU(ww) {
      return "above" === uU(ww)
    }

    function pU(ww) {
      const Pw = ww.querySelector(".TouchInventoryKey.ShopKey");
      return null !== Pw && "1" === getComputedStyle(Pw).getPropertyValue("--touch-shop-above").trim()
    }

    function oU(ww, Pw) {
      let {
        layout: Uw,
        orientation: Dw,
        viewport: uw,
        replicaKey: jw,
        joystickFixed: pw,
        busy: ow
      } = Pw;
      const [Lw, Kw] = (0, Fw.useState)(null), [tw, ew] = (0, Fw.useState)({
        boxes: {},
        pieces: []
      }), [Qw, hw] = (0, Fw.useState)({
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }), [Zw, gw] = (0, Fw.useState)("ends"), [Ww, nw] = (0, Fw.useState)(!1), [sw, aw] = (0, Fw.useState)(!1), Aw = (0, Fw.useCallback)((ww => {
        nw(ww), ww && aw(!0)
      }), []), lw = Uw.hudLayouts[Dw].hudSafe;
      (0, Fw.useLayoutEffect)((() => function(ww, Pw) {
        const Uw = ww.contentDocument;
        try {
          Uw.open(), Uw.write(wU), Uw.close()
        } catch {
          const Uw = () => {
            const Fw = ww.contentDocument;
            "about:srcdoc" === (null === Fw || void 0 === Fw ? void 0 : Fw.URL) && "complete" === Fw.readyState && (ww.removeEventListener("load", Uw), Pw(Fw))
          };
          return ww.addEventListener("load", Uw), ww.srcdoc = wU, () => {
            ww.removeEventListener("load", Uw)
          }
        }
        return Pw(Uw), () => {}
      }(ww.current, Kw)), [ww]);
      const dw = (0, Fw.useCallback)((() => {
          Lw && ((0, xw.C)(Lw), ew(FU(Lw)), hw(function(ww, Pw) {
            const Uw = MP(ww),
              [Fw, Dw, uw, jw] = Pw ? (0, Gw.w)(Pw, window.innerWidth, window.innerHeight, Uw) : Uw;
            return {
              top: Fw,
              right: Dw,
              bottom: uw,
              left: jw
            }
          }(Lw, lw)))
        }), [Lw, lw]),
        Hw = (0, Fw.useCallback)((() => {
          Lw && gw(uU(Lw))
        }), [Lw]),
        qw = (0, Fw.useRef)((() => {}));
      return qw.current = () => {
        Hw(), ow() || dw()
      }, (0, Fw.useLayoutEffect)((() => {
        if (Lw) return aP(document, Lw, (() => {
          qw.current()
        }), Aw)
      }), [Lw, Aw]), (0, Fw.useLayoutEffect)(Hw, [Hw, uw]), (0, Fw.useLayoutEffect)((() => {
        Lw && (AP(document, Lw, Zw), HP(document, Lw, Uw, Dw, pw), Hw(), dw())
      }), [Lw, Uw, Dw, Zw, jw, pw, uw, dw, Hw]), (0, Fw.useEffect)((() => {
        var ww;
        if (!Lw) return;
        const Pw = new ResizeObserver((() => {
          ow() || dw()
        }));
        for (const Uw of Lw.querySelectorAll(`[${Ew.f}]`)) Pw.observe(Uw);
        return null === (ww = Lw.fonts) || void 0 === ww || ww.ready.then(dw), () => {
          Pw.disconnect()
        }
      }), [Lw, dw, ow, jw]), {
        doc: Lw,
        boxes: tw.boxes,
        pieces: tw.pieces,
        insets: Qw,
        keysAbove: "above" === Zw,
        ready: Ww,
        settled: sw
      }
    }
    const LU = 250,
      KU = 18,
      tU = 7.5,
      eU = 14,
      QU = ["Above", "Below", "Left", "Right"];

    function hU(ww, Pw, Uw, Fw, Dw) {
      const uw = Uw[ww],
        jw = (uw.left + uw.right) / 2,
        pw = (uw.top + uw.bottom) / 2,
        ow = (Pw.length * tU + eU) / Fw,
        Lw = KU / Fw,
        Kw = {
          Above: {
            left: jw - ow / 2,
            top: uw.top - Lw,
            right: jw + ow / 2,
            bottom: uw.top
          },
          Below: {
            left: jw - ow / 2,
            top: uw.bottom,
            right: jw + ow / 2,
            bottom: uw.bottom + Lw
          },
          Left: {
            left: uw.left - ow,
            top: pw - Lw / 2,
            right: uw.left,
            bottom: pw + Lw / 2
          },
          Right: {
            left: uw.right,
            top: pw - Lw / 2,
            right: uw.right + ow,
            bottom: pw + Lw / 2
          }
        },
        tw = PU(Uw, ww),
        ew = {
          left: 0,
          top: 0,
          right: Dw.width,
          bottom: Dw.height
        };
      return QU[(0, iw.u)(QU.map((ww => Kw[ww])), tw, {
        bounds: ew
      })]
    }

    function EU() {
      const [ww, Pw] = (0, zw.d)();
      return (0, Fw.useMemo)((() => ({
        width: ww,
        height: Pw
      })), [ww, Pw])
    }

    function ZU(ww) {
      var Pw;
      const {
        layout: Uw,
        orientation: Dw,
        selected: uw,
        onSelect: pw,
        onMove: ow,
        canMove: Lw,
        actionButtons: Kw,
        joystickFixed: tw,
        presence: Qw,
        keyNames: Ww,
        maxHeight: nw,
        fill: sw = !1,
        apiRef: aw
      } = ww, {
        t: Aw
      } = (0, jw.F)(), lw = EU(), dw = (null !== (Pw = (0, Yw.f)("maxAuraLevel")) && void 0 !== Pw ? Pw : 0) > 0, Hw = Uw.hudLayouts[Dw], qw = (0, Fw.useRef)(null), Mw = (0, Fw.useRef)(null), fw = (0, Fw.useRef)(null), Bw = (0, Fw.useRef)(null), zw = (0, Fw.useRef)(null), vw = (0, Fw.useRef)(null), Cw = (0, Sw.b)(qw).width, yw = sw ? 1 : Cw > 0 ? (0, iw.C)(Cw, lw.width, lw.height, nw) : 0, Rw = (0, Fw.useRef)((() => !1)), Ow = (0, Fw.useCallback)((() => Rw.current()), []), Tw = `${Kw}:${tw}:${dw}`, {
        doc: Jw,
        boxes: Vw,
        pieces: rw,
        insets: Iw,
        keysAbove: Xw,
        ready: Nw,
        settled: bw
      } = oU(fw, {
        layout: Uw,
        orientation: Dw,
        viewport: lw,
        replicaKey: Tw,
        joystickFixed: tw,
        busy: Ow
      }), wP = (0, Fw.useCallback)((function(ww) {
        Jw && function(ww, Pw, Uw, Fw, Dw) {
          HP(document, ww, Pw, Uw, Fw), "shop" === Dw ? jU(ww) : ("bag" !== Dw && "inventory" !== Dw && "hotbar" !== Dw || (0, IP.e)(ww), (0, NP.d)(ww))
        }(Jw, ww, Dw, tw, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
      }), [Jw, Dw, tw]), PP = (0, Fw.useCallback)((ww => {
        if (!Jw || !bw) return null;
        wP(ww);
        const Pw = jU(Jw),
          Uw = function(ww, Pw) {
            let {
              boxes: Uw,
              pieces: Fw,
              pairHome: Dw
            } = ww;
            const uw = Fw.find((ww => Ew.o.has(ww.id)));
            if (!uw || !Dw) return Uw;
            const jw = (0, iw.b)(Dw),
              pw = Pw(uw.id),
              ow = YP(uw.box) / pw / 2,
              Lw = (uw.box.bottom - uw.box.top) / pw / 2;
            return {
              ...Uw,
              inventory: {
                left: jw.x - ow,
                top: jw.y - Lw,
                right: jw.x + ow,
                bottom: jw.y + Lw
              }
            }
          }(FU(Jw), (Pw => (0, Zw.A)(ww, Dw, Pw)[2]));
        return {
          boxes: Uw,
          keysAbove: Pw,
          shopAlone: pU(Jw)
        }
      }), [Jw, bw, wP, Dw]), FP = (0, Fw.useRef)(null), DP = (0, Fw.useRef)(null), uP = (0, Fw.useRef)(Uw);
      uP.current = Uw;
      const jP = (0, Fw.useCallback)((() => {
        null !== FP.current && (cancelAnimationFrame(FP.current), FP.current = null)
      }), []);
      (0, Fw.useEffect)((() => jP), [Uw, jP]);
      const oP = (0, Fw.useRef)(-1 / 0),
        {
          lockable: KP
        } = ww,
        tP = (0, Fw.useCallback)((function(ww) {
          let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (wP(ww, Pw), oP.current = performance.now(), !bw || 0 === Uw.hudLayouts[Dw].hudLocked.length) return;
          const Fw = Uw;
          jP(), FP.current = requestAnimationFrame((() => {
            var Uw;
            if (FP.current = null, uP.current !== Fw) return;
            const uw = (null === (Uw = DP.current) || void 0 === Uw ? void 0 : Uw.from) === Fw ? DP.current.measured : PP(Fw);
            uw && (DP.current = {
              from: Fw,
              measured: uw
            }), wP(uw ? iP(Fw, ww, Dw, lw, PP, {
              canKeep: KP,
              passes: 1,
              before: uw
            }) : ww, Pw)
          }))
        }), [wP, bw, Uw, Dw, lw, PP, KP, jP]),
        QP = VP({
          preview: (ww, Pw) => {
            Pw ? tP((0, Zw.pb)(Uw, Dw, ww, Pw), ww) : (jP(), wP(Uw, ww))
          },
          stageRef: Mw,
          ringRef: Bw,
          centreLineRef: zw,
          snapCentre: Uw.hudSnapCentre,
          ready: bw,
          measure: ww => {
            const Pw = Jw && Nw ? FU(Jw).boxes[ww] : void 0;
            return Pw && (0, iw.k)(Pw, lw.width, lw.height) ? Pw : null
          },
          k: yw,
          viewport: lw,
          boxes: Vw,
          pieces: rw,
          selected: uw,
          insets: Iw,
          layout: Hw,
          canMove: Lw,
          onSelect: pw,
          onMove: (ww, Pw, Uw) => {
            jP(), ow(ww, Pw, Uw)
          }
        });
      (0, Fw.useLayoutEffect)((() => {
        Rw.current = QP.busy
      }), [QP.busy]);
      const hP = (0, Fw.useRef)([]),
        EP = (0, Fw.useRef)(Hw.hudElements);
      (0, Fw.useEffect)((() => {
        for (const Dw of Object.keys(Hw.hudElements)) {
          var ww, Pw, Uw, Fw;
          (null !== (ww = null === (Pw = Hw.hudElements[Dw]) || void 0 === Pw ? void 0 : Pw[2]) && void 0 !== ww ? ww : 1) > (null !== (Uw = null === (Fw = EP.current[Dw]) || void 0 === Fw ? void 0 : Fw[2]) && void 0 !== Uw ? Uw : 1) && Lw(Dw) && !(0, xw.B)(Dw, Hw.hudElements[Dw]) && hP.current.push(...(0, Ew.E)(Dw, Xw, Lw))
        }
        EP.current = Hw.hudElements
      }), [Hw.hudElements, Lw, Xw]), (0, Fw.useEffect)((() => {
        if (!Nw) return;
        const ww = (0, iw.E)(lw.width, lw.height, Iw);
        for (const Uw of (0, Ew.A)(hP.current.splice(0), Vw, ww, Lw)) {
          const Fw = Vw[Uw];
          if (!Fw || QP.busy() || !(0, iw.k)(Fw, lw.width, lw.height)) continue;
          const Dw = (0, iw.I)(Fw, ww);
          if (0 !== Dw.x || 0 !== Dw.y) {
            var Pw;
            const [ww, Fw] = null !== (Pw = Hw.hudElements[Uw]) && void 0 !== Pw ? Pw : [0, 0];
            ow(Uw, ww + Dw.x / lw.width, Fw + Dw.y / lw.height)
          }
        }
      }), [Vw, Nw]), (0, Fw.useImperativeHandle)(aw, (() => ({
        setScale: (ww, Pw) => {
          tP((0, Zw.pb)(Uw, Dw, ww, {
            scale: Pw
          }))
        },
        setKeyStyle: ww => {
          wP({
            ...Uw,
            ...ww
          })
        },
        keepLocks: (ww, Pw) => (jP(), iP(ww, Pw, Dw, lw, PP, {
          canKeep: KP
        })),
        setSafe: ww => {
          const Pw = (0, Gw.w)(ww, lw.width, lw.height, MP(null !== Jw && void 0 !== Jw ? Jw : document));
          tP((0, Zw.vb)(Uw, Dw, ww)), vw.current && (vw.current.style.inset = Pw.map((ww => ww * yw + "px")).join(" "))
        }
      })), [wP, tP, PP, jP, KP, Jw, Uw, Dw, lw, yw]);
      const ZP = (0, Zw.s)(Hw.hudElements),
        gP = uw ? Vw[uw] : void 0,
        WP = uw ? (0, Ew.y)(uw, Kw, Aw, Ww) : "",
        nP = (0, eP.s)(lw.width, lw.height),
        sP = uw ? (0, kw.f)(uw, rw, Hw, null !== Qw.legacyRow && nP) : [],
        aP = new Set((0, xw.t)(Hw.hudElements)),
        AP = sP.join(),
        lP = (0, Fw.useRef)(ww.onReady);
      lP.current = ww.onReady, (0, Fw.useEffect)((() => {
        var ww;
        null === (ww = lP.current) || void 0 === ww || ww.call(lP, bw)
      }), [bw]);
      const dP = (0, Fw.useRef)(ww.onMeasured);
      (0, Fw.useLayoutEffect)((() => {
        dP.current = ww.onMeasured
      }));
      const qP = (0, Fw.useRef)({
          layout: null,
          input: "",
          caps: {}
        }),
        mP = [UU(rw), lw.width, lw.height, Iw.top, Iw.right, Iw.bottom, Iw.left, Nw, Tw].join("|");
      (0, Fw.useEffect)((() => {
        const ww = AP ? AP.split(",") : [],
          Pw = () => {
            var Pw;
            null === (Pw = dP.current) || void 0 === Pw || Pw.call(dP, Vw, ww, qP.current.caps)
          };
        let Uw;
        const Fw = () => {
          const ww = uP.current;
          if (!Jw || ww === qP.current.layout && mP === qP.current.input) return !1;
          const Dw = oP.current + LU - performance.now();
          return ww === qP.current.layout && (Dw > 0 || Ow()) ? (Uw = setTimeout((() => {
            Fw() && Pw()
          }), Math.max(Dw, LU / 4)), !1) : (qP.current = {
            layout: ww,
            input: mP,
            caps: {
              hotbar: fP(Jw, LP),
              cluster: DU(Jw, (0, iw.E)(lw.width, lw.height, Iw), LP)
            }
          }, !0)
        };
        return Fw(), Pw(), () => {
          clearTimeout(Uw)
        }
      }), [Vw, AP, Jw, lw, Iw, mP, Ow]);
      const BP = ww => ({
        left: ww.left * yw,
        top: ww.top * yw,
        width: (ww.right - ww.left) * yw,
        height: (ww.bottom - ww.top) * yw
      });
      return (0, gw.jsx)("div", {
        ref: qw,
        className: ew()("HudPreviewBox", {
          Fill: sw
        }),
        style: {
          height: lw.height * yw
        },
        children: (0, gw.jsxs)("div", {
          ref: Mw,
          className: "HudPreviewStage",
          style: {
            width: lw.width * yw,
            height: lw.height * yw
          },
          children: [(0, gw.jsx)("iframe", {
            ref: fw,
            className: "HudPreviewFrame",
            title: Aw("hudLayout:preview"),
            "aria-hidden": !0,
            tabIndex: -1,
            style: {
              width: lw.width,
              height: lw.height,
              transform: `scale(${yw})`
            }
          }), Jw && (0, mw.createPortal)((0, gw.jsx)(pP, {
            presence: Qw,
            portraitPhone: nP,
            hidden: ZP,
            actionButtons: Kw,
            joystickFixed: tw,
            keysAbove: Xw,
            auraBar: dw,
            legacyRow: UP(Qw.legacyRow, Hw),
            moved: aP
          }), Jw.body), (0, gw.jsxs)("div", {
            className: "HudPreviewOverlay",
            ...QP.handlers,
            ...rP.d,
            children: [(0, gw.jsx)("div", {
              ref: vw,
              className: "HudPreviewSafeZone",
              style: {
                top: Iw.top * yw,
                right: Iw.right * yw,
                bottom: Iw.bottom * yw,
                left: Iw.left * yw
              }
            }), rw.map(((ww, Pw) => {
              let {
                id: Uw,
                box: Fw
              } = ww;
              return (0, gw.jsx)("div", {
                className: "HudPreviewHandle",
                style: BP((0, iw.r)(Fw, xP / yw))
              }, `${Uw}:${Pw}`)
            })), Hw.hudLocked.map((ww => {
              const Pw = Vw[ww];
              return Pw && (0, gw.jsx)("span", {
                className: "HudPreviewLockBadge",
                style: {
                  left: Pw.right * yw,
                  top: Pw.top * yw
                },
                children: (0, gw.jsx)(hw.b, {
                  name: "lock"
                })
              }, ww)
            })), (0, gw.jsx)("div", {
              ref: zw,
              className: "HudPreviewCentreLine",
              style: {
                left: lw.width / 2 * yw
              }
            }), uw && gP && (0, gw.jsx)("div", {
              ref: Bw,
              className: ew()("HudPreviewRing", {
                Fixed: !Lw(uw),
                Overlap: sP.length > 0
              }),
              style: BP(gP),
              children: (0, gw.jsx)("span", {
                className: ew()("HudPreviewRingLabel", hU(uw, WP, Vw, yw, lw)),
                children: WP
              })
            })]
          })]
        })
      })
    }
    var gU = Uw(5650);
    const WU = 6;
    const nU = "hudFullScreen";

    function sU(ww) {
      let {
        onScale: Pw,
        onHidden: Uw,
        onReset: Dw,
        locked: uw,
        lockable: pw,
        onLocked: ow,
        onClose: Lw,
        ...tw
      } = ww;
      const {
        t: ew
      } = (0, jw.F)(), Qw = (0, Fw.useRef)(null);
      (0, fw.r)("popup", Qw, Lw),
      function(ww) {
        const Pw = (0, Fw.useRef)(ww);
        Pw.current = ww, (0, Fw.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [nU]: !0
          }, "");
          let ww = !1;
          const Uw = () => {
            ww = !0, Pw.current()
          };
          return window.addEventListener("popstate", Uw), () => {
            var Pw;
            window.removeEventListener("popstate", Uw), !ww && null !== (Pw = window.history.state) && void 0 !== Pw && Pw[nU] && window.history.back()
          }
        }), [])
      }(Lw), (0, Fw.useEffect)((() => {
        function ww(ww) {
          "Escape" === ww.key && (ww.stopPropagation(), Lw())
        }
        return window.addEventListener("keydown", ww, !0), () => {
          window.removeEventListener("keydown", ww, !0)
        }
      }), [Lw]);
      const {
        selected: hw
      } = tw, Ew = (0, Fw.useRef)(null), Zw = (0, Fw.useRef)(null), [Ww, nw] = (0, Fw.useState)(!1);
      (0, gU.d)(Zw, !Ww);
      const [sw, aw] = (0, Fw.useState)(null), [Aw, lw] = (0, Fw.useState)([]), [dw, Hw] = oP(), qw = (0, Fw.useRef)(tw.selected);
      qw.current = tw.selected;
      const Mw = (0, Fw.useRef)({}),
        zw = (0, Fw.useCallback)((() => {
          const ww = Ew.current;
          ww && aw(function(ww, Pw, Uw) {
            var Fw;
            const {
              innerWidth: Dw,
              innerHeight: uw
            } = window, jw = ww.offsetWidth, pw = ww.offsetHeight, ow = Math.max(qP()[0], WU), Lw = [];
            for (const ew of [ow, .2 * uw, .5 * uw - pw / 2, .33 * uw])
              for (const ww of [.5, .3, .7]) Lw.push({
                left: Math.max(0, Math.min(Dw - jw - WU, Math.max(WU, Dw * ww - jw / 2))),
                top: ew
              });
            const Kw = Lw.map((ww => ({
                left: ww.left - WU,
                top: ww.top - WU,
                right: ww.left + jw + WU,
                bottom: ww.top + pw + WU
              }))),
              tw = PU(Pw, Uw);
            return Lw[(0, iw.u)(Kw, tw, {
              avoid: Uw && null !== (Fw = Pw[Uw]) && void 0 !== Fw ? Fw : null
            })]
          }(ww, Mw.current, qw.current))
        }), []),
        Yw = (0, Fw.useCallback)(((ww, Pw, Uw) => {
          lw(Pw), Hw(Uw), Mw.current = ww, zw()
        }), [zw, Hw]);
      return (0, Fw.useLayoutEffect)(zw, [tw.selected, zw]), (0, mw.createPortal)((0, gw.jsxs)("div", {
        ref: Qw,
        className: "HudFullScreenEditor",
        children: [(0, gw.jsx)(ZU, {
          ...tw,
          maxHeight: window.innerHeight,
          fill: !0,
          onMeasured: Yw,
          onReady: nw,
          lockable: pw
        }), (0, gw.jsxs)(Bw.d, {
          level: 2,
          surface: "hud",
          ref: Ew,
          className: "HudFullScreenToolbar",
          style: null === sw ? void 0 : {
            left: sw.left,
            top: sw.top,
            transform: "none"
          },
          children: [(0, gw.jsx)("div", {
            ref: Zw,
            className: "HudFullScreenControls",
            children: (0, gw.jsx)(tP, {
              selected: hw,
              layout: tw.layout.hudLayouts[tw.orientation],
              actionButtons: tw.actionButtons,
              keyNames: tw.keyNames,
              overlaps: Aw,
              scaleCaps: dw,
              onScale: Pw,
              onHidden: Uw,
              onReset: Dw,
              locked: uw,
              lockable: pw,
              onLocked: ow,
              joystickFixed: tw.joystickFixed
            })
          }), (0, gw.jsx)(Kw.g, {
            className: "HudFullScreenDone",
            onClick: Lw,
            padDefaultFocus: !0,
            children: ew("hudLayout:done")
          })]
        })]
      }), document.body)
    }
    var aU = Uw(12418);
    const AU = [{
        colour: Uw(4374).d,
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
      lU = 250;

    function dU(ww) {
      let {
        colour: Pw,
        previewApi: Uw
      } = ww;
      const {
        t: uw
      } = (0, jw.F)(), [pw, ow] = (0, Fw.useState)(null), Lw = (0, Fw.useRef)(null), Kw = (0, Fw.useRef)(), tw = (0, Fw.useRef)(!1), ew = (0, Fw.useCallback)((() => {
        clearTimeout(Kw.current), null !== Lw.current && ((0, Zw.Z)(Lw.current), Lw.current = null)
      }), []);
      return (0, Fw.useEffect)((() => ew), [ew]), (0, gw.jsx)(aU.e, {
        label: uw("hudLayout:keyColour"),
        value: null !== pw && void 0 !== pw ? pw : Pw,
        swatches: AU.map((ww => ({
          colour: ww.colour,
          label: uw(`hudLayout:keyColour_${ww.name}`)
        }))),
        customLabel: uw("hudLayout:keyColourCustom"),
        onChange: ww => {
          var Pw;
          Lw.current = ww, ow(ww), null === (Pw = Uw.current) || void 0 === Pw || Pw.setKeyStyle({
            hudKeyColour: ww
          }), clearTimeout(Kw.current), Kw.current = setTimeout((() => {
            ew(), ow(null)
          }), lU), tw.current || (tw.current = !0, (0, Dw.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: "colour"
          }))
        }
      })
    }
    const HU = Uw(1401).b ? ".SettingsMenu" : ".SettingsMenuRight",
      qU = 150,
      MU = 1500;
    const mU = ww => `${Math.round(100*ww)}%`;

    function fU(ww) {
      let {
        info: Pw,
        tuple: Uw,
        props: Fw
      } = ww;
      const {
        t: Dw
      } = (0, jw.F)();
      return (0, gw.jsx)(ow.j, {
        name: Dw("hudLayout:size"),
        min: Zw.k,
        max: Zw.i,
        step: LP,
        initValue: Uw[2],
        disabled: Fw.locked.has(Pw.id),
        selectableMax: Fw.scaleCaps[Pw.id],
        cappedNote: Dw("hudLayout:sizeCapped"),
        format: mU,
        onChange: ww => {
          Fw.onScalePreview(Pw.id, ww)
        },
        onChangeComplete: ww => {
          Fw.onScale(Pw.id, ww)
        }
      })
    }

    function BU(ww) {
      const {
        t: Pw
      } = (0, jw.F)(), {
        present: Uw,
        elements: Dw,
        selected: uw,
        onSelect: pw,
        onHidden: ow,
        onReset: Lw,
        note: Kw,
        actionButtons: tw,
        keyNames: Qw,
        sizeBesidePreview: hw,
        locked: Ww,
        lockable: lw,
        onLocked: dw
      } = ww, {
        rowIconsOpen: Hw,
        onRowIconsOpen: qw
      } = ww, Mw = (0, Fw.useRef)(null), mw = null !== uw && (Hw || !(0, Zw.S)(uw));
      return (0, Fw.useEffect)((() => {
        var ww;
        const Pw = uw ? null === (ww = Mw.current) || void 0 === ww ? void 0 : ww.querySelector(`[data-hud-row="${uw}"]`) : null;
        if (!Pw) return;
        const Uw = Pw.closest(HU),
          Fw = performance.now();
        let Dw = null;
        const jw = () => {
            clearInterval(ow), null === Uw || void 0 === Uw || Uw.removeEventListener("scroll", pw)
          },
          pw = () => {
            OP() || jw()
          },
          ow = setInterval((() => {
            const ww = performance.now();
            ww - Fw > MU ? jw() : OP() ? Dw = null : null === Dw ? Dw = ww : ww - Dw >= qU && (jw(), function(ww) {
              var Pw;
              const Uw = ww.closest(HU),
                Fw = null === (Pw = ww.closest(".HudLayoutSettings")) || void 0 === Pw ? void 0 : Pw.querySelector(".HudLayoutPreviewBox");
              if (!Uw || !Fw) return;
              const Dw = Fw.getBoundingClientRect().bottom + 8,
                uw = Uw.getBoundingClientRect().bottom - 8,
                jw = ww.getBoundingClientRect();
              jw.top < Dw ? Uw.scrollBy({
                top: jw.top - Dw,
                behavior: "smooth"
              }) : jw.bottom > uw && Uw.scrollBy({
                top: Math.min(jw.bottom - uw, jw.top - Dw),
                behavior: "smooth"
              })
            }(Pw))
          }), 50);
        return null === Uw || void 0 === Uw || Uw.addEventListener("scroll", pw, {
          passive: !0
        }), jw
      }), [uw, mw]), (0, gw.jsx)("div", {
        ref: Mw,
        className: "SettingBoxGroup HudElementList",
        children: Ew.k.filter((ww => Uw.has(ww.id) && (Hw || !(0, Zw.S)(ww.id)))).map((Uw => {
          const Fw = (0, Zw.D)(Dw, Uw.id),
            jw = (0, Zw.w)(Dw, Uw.id),
            Mw = Uw.id === uw,
            mw = !hw,
            fw = Kw(Uw.id, Mw);
          return (0, gw.jsxs)("div", {
            "data-hud-row": Uw.id,
            className: ew()("SettingBox HudElementRow", {
              Open: Mw,
              Hidden: jw,
              Child: void 0 !== Uw.parent,
              Grandchild: (0, Ew.t)(Uw.id).length > 1
            }),
            children: [(0, gw.jsxs)("div", {
              className: "HudElementRowHead",
              children: [(0, gw.jsx)("button", {
                type: "button",
                className: "HudElementRowName",
                "aria-expanded": mw ? Mw : void 0,
                onClick: () => {
                  pw(Uw.id)
                },
                children: (0, gw.jsxs)("span", {
                  className: "HudElementRowLabel",
                  children: [(0, Ew.y)(Uw.id, tw, Pw, Qw), 1 !== Fw[2] && !(Mw && mw) && (0, gw.jsxs)(gw.Fragment, {
                    children: [" ", (0, gw.jsx)("span", {
                      className: "HudElementRowSize",
                      children: mU(Fw[2])
                    })]
                  }), mw && (0, gw.jsxs)(gw.Fragment, {
                    children: [" ", (0, gw.jsx)("span", {
                      className: "HudElementRowChevron",
                      children: "\u25be"
                    })]
                  })]
                })
              }), (0, gw.jsx)(aw, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: Uw.id,
                actionButtons: tw,
                keyNames: Qw,
                locked: Ww.has(Uw.id),
                lockable: lw(Uw.id),
                onLocked: dw
              }), "menu" === Uw.id && (0, gw.jsx)(Aw, {
                className: "HudElementRowIcon",
                open: Hw,
                name: (0, Ew.y)(Uw.id, tw, Pw, Qw),
                onToggle: qw
              }), "menu" !== Uw.id && (0, gw.jsx)(nw, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: Uw.id,
                elements: Dw,
                actionButtons: tw,
                keyNames: Qw,
                onHidden: ow
              }), (0, gw.jsx)(sw, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                onlyWhenMoved: !0,
                locked: Ww.has(Uw.id),
                id: Uw.id,
                elements: Dw,
                actionButtons: tw,
                keyNames: Qw,
                onReset: Lw
              })]
            }), Mw && mw && (0, gw.jsx)(fU, {
              info: Uw,
              tuple: Fw,
              props: ww
            }), fw && (0, gw.jsx)("div", {
              className: "HudElementNote",
              children: fw
            })]
          }, Uw.id)
        }))
      })
    }
    const zU = 130,
      YU = 190,
      SU = 12;

    function iU(ww) {
      let {
        preview: Pw,
        quick: Uw,
        onFullScreen: Dw,
        resting: uw,
        onSidePanel: pw
      } = ww;
      const {
        t: ow
      } = (0, jw.F)(), Lw = EU(), tw = (0, Fw.useRef)(null), {
        width: ew
      } = (0, Sw.b)(tw), Qw = Math.floor(Lw.width * Math.min(1, Pw.maxHeight / Lw.height)), Ew = ew - Qw - SU, Zw = Ew >= zU, Ww = ew > 0;
      (0, Fw.useEffect)((() => {
        Ww && pw(Zw)
      }), [Ww, Zw, pw]);
      const nw = (0, iw.C)(Zw ? Qw : ew, Lw.width, Lw.height, Pw.maxHeight),
        sw = uw ? (0, gw.jsx)("div", {
          className: "HudPreviewResting",
          style: {
            height: Lw.height * nw
          }
        }) : (0, gw.jsx)(ZU, {
          ...Pw
        }),
        aw = ww => (0, gw.jsxs)(Kw.W, {
          className: "HudLayoutFullScreenButton",
          ariaLabel: ow("hudLayout:fullScreen"),
          analyticsClick: {
            id: "hud_layout.full_screen"
          },
          onClick: Dw,
          children: [(0, gw.jsx)(hw.b, {
            name: "expand"
          }), ww && (0, gw.jsx)("span", {
            children: ow("hudLayout:fullScreen")
          })]
        });
      return (0, gw.jsxs)("div", {
        ref: tw,
        className: "SettingBox HudLayoutPreviewBox",
        children: [ew > 0 && Zw && (0, gw.jsxs)("div", {
          className: "HudLayoutPreviewRow",
          children: [(0, gw.jsx)("div", {
            style: {
              width: Qw
            },
            children: sw
          }), (0, gw.jsx)("div", {
            className: "HudLayoutSidePanel",
            children: (0, gw.jsx)(tP, {
              selected: Pw.selected,
              ...Uw,
              joystickFixed: Pw.joystickFixed,
              extra: aw(!Pw.selected || Ew >= YU + 88)
            })
          })]
        }), ew > 0 && !Zw && (0, gw.jsxs)(gw.Fragment, {
          children: [sw, (0, gw.jsx)("div", {
            className: "HudLayoutCornerButton",
            children: aw(!1)
          })]
        })]
      })
    }
    var kU = Uw(4444),
      xU = Uw(6878);
    const GU = 2,
      vU = ww => {
        const Pw = Gw.q * ("sides" === ww ? window.innerWidth : window.innerHeight);
        return Math.min(64, Math.floor(Pw / GU) * GU)
      };

    function CU(ww, Pw, Uw) {
      const [Fw, Dw, uw, jw] = ww;
      return "sides" === Pw ? [Fw, Uw, uw, Uw] : [Uw, Dw, Uw, jw]
    }
    const yU = [null, null, null, null],
      RU = ww => `${ww}px`;

    function OU(ww) {
      let {
        safe: Pw,
        onPreview: Uw,
        onCommit: uw
      } = ww;
      const {
        t: pw
      } = (0, jw.F)(), Lw = (0, Gw.w)(null !== Pw && void 0 !== Pw ? Pw : yU, window.innerWidth, window.innerHeight, MP(document).map(Math.round)), tw = (0, Fw.useRef)(null !== Pw && void 0 !== Pw ? Pw : yU);
      tw.current = null !== Pw && void 0 !== Pw ? Pw : yU;
      const ew = ww => {
        const Pw = Math.min(vU(ww), "sides" === ww ? Math.max(Lw[1], Lw[3]) : Math.max(Lw[0], Lw[2]));
        return (0, gw.jsx)(ow.j, {
          name: pw("sides" === ww ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
          min: 0,
          max: vU(ww),
          step: GU,
          initValue: Pw,
          format: RU,
          onChange: Pw => {
            Uw(CU(tw.current, ww, Pw))
          },
          onChangeComplete: Fw => {
            if (Fw === Pw) return void Uw(tw.current);
            const jw = CU(tw.current, ww, Fw);
            tw.current = jw, uw(jw), (0, Dw.reportAnalyticsClick)({
              id: "hud_layout.safe_zone",
              value: ww
            })
          }
        })
      };
      return (0, gw.jsxs)("div", {
        className: "SettingBoxGroup HudSafeZone",
        children: [(0, gw.jsxs)("div", {
          className: "SettingBox HudSafeZoneHeader",
          children: [(0, gw.jsx)("div", {
            children: pw("hudLayout:safeZone")
          }), (0, gw.jsx)(Kw.W, {
            active: null === Pw,
            pressed: null === Pw,
            onClick: () => {
              uw(null)
            },
            children: pw("hudLayout:safeZoneAuto")
          })]
        }), ew("sides"), ew("ends")]
      })
    }
    const cU = {
      cluster: "hudLayout:clusterNote",
      inventory: "hudLayout:inventoryNote",
      menu: "hudLayout:menuNote",
      sprint: "hudLayout:sprintNote",
      effects: "hudLayout:effectsNote",
      zoom: "hudLayout:zoomNote",
      drop: "hudLayout:dropNote"
    };

    function TU() {
      let {
        legacyRow: ww = null
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        t: Pw
      } = (0, jw.F)(), Uw = (0, Zw.mb)(), {
        clientEscMenuOptions: Lw
      } = (0, uw.p)(["clientEscMenuOptions"]), tw = (0, kU.m)(), ew = Uw.hudLayouts[tw], [Qw, hw] = (0, Fw.useState)(null), {
        rowIconsOpen: Ww,
        onRowIconsOpen: nw,
        select: sw
      } = function(ww, Pw) {
        const [Uw, Dw] = (0, Fw.useState)((() => Zw.F.some((Pw => void 0 !== ww.hudElements[Pw] || ww.hudLocked.includes(Pw))))), uw = (0, Fw.useCallback)((ww => {
          Pw(ww), (0, Zw.S)(ww) && Dw(!0)
        }), [Pw]);
        return {
          rowIconsOpen: Uw,
          onRowIconsOpen: Dw,
          select: uw
        }
      }(ew, hw), [aw, Aw] = (0, Fw.useState)([]), [lw, dw] = (0, Fw.useState)(null), [Hw, mw] = oP(), fw = (0, Fw.useCallback)(((ww, Pw, Uw) => {
        Aw(Pw), mw(Uw);
        const Fw = Object.keys(ww);
        dw((ww => (null === ww || void 0 === ww ? void 0 : ww.size) === Fw.length && Fw.every((Pw => ww.has(Pw))) ? ww : new Set(Fw)))
      }), [mw]), {
        gameState: Bw
      } = (0, uw.p)(["gameState"]), [zw] = (0, Fw.useState)((() => "inGame" === Bw ? (0, Rw.A)(document, ww) : Rw.b)), Yw = (0, Fw.useRef)(null), Sw = (0, Fw.useRef)(null), iw = function(ww) {
        const [Pw, Uw] = (0, Fw.useState)((() => .4 * window.innerHeight));
        return (0, Fw.useLayoutEffect)((() => {
          var Pw;
          const Fw = null === (Pw = ww.current) || void 0 === Pw ? void 0 : Pw.closest(HU);
          if (!Fw) return;
          const Dw = () => {
            const ww = Fw.clientHeight < JU ? .4 : .5;
            Uw(Math.max(80, Fw.clientHeight * ww - 24))
          };
          Dw();
          const uw = new ResizeObserver(Dw);
          return uw.observe(Fw), () => {
            uw.disconnect()
          }
        }), [ww]), Pw
      }(Sw), kw = (0, xU.w)(Lw.joystickMode), Gw = Lw.touchActionButtons, vw = (0, Fw.useMemo)((() => (0, Rw.w)(zw, Gw)), [zw, Gw]), Cw = (0, Fw.useMemo)((() => new Set((0, Rw.t)(zw, Gw).map((ww => Rw.e[ww])))), [zw, Gw]);
      (0, Fw.useEffect)((() => {
        (0, Dw.reportAnalyticsClick)({
          id: "hud_layout.open"
        })
      }), []);
      const [yw, Ow] = (0, Fw.useState)(!1), [Tw, Jw] = (0, Fw.useState)(!1), Vw = (0, Fw.useRef)(null);
      (0, gU.d)(Vw, !Tw);
      const [rw, Iw] = (0, Fw.useState)(!1), Xw = (0, Fw.useCallback)((() => {
        Iw(!1)
      }), []), Nw = (0, Fw.useMemo)((() => new Set(ew.hudLocked)), [ew.hudLocked]), bw = ww => {
        var Pw, Uw;
        const Fw = (0, Zw.p)(),
          Dw = ww(Fw);
        (0, Zw.fb)(null !== (Pw = null === (Uw = Yw.current) || void 0 === Uw ? void 0 : Uw.keepLocks(Fw, Dw)) && void 0 !== Pw ? Pw : Dw)
      }, wP = (ww, Pw) => {
        bw((Uw => (0, Zw.pb)(Uw, tw, ww, Pw)))
      }, PP = (ww, Pw, Uw) => {
        wP(ww, {
          dx: Pw,
          dy: Uw
        }), (0, Dw.reportAnalyticsClick)({
          id: "hud_layout.edit",
          value: `move:${ww}`
        })
      }, UP = (ww, Pw) => {
        bw((Uw => (0, Zw.sb)(Uw, tw, ww, Pw)))
      }, FP = ww => ("joystick" !== ww || kw) && !(0, xw.B)(ww, ew.hudElements[ww]), DP = ww => ("joystick" !== ww || kw) && !Nw.has(ww), uP = new Set(Ew.k.map((ww => ww.id)).filter((ww => {
        const Pw = null !== zw.legacyRow && (0, Zw.S)(ww) && !zw.legacyRow.rowIcons.includes(ww) || Zw.y[ww].hiddenByDefault && !(0, Rw.r)(zw, ww);
        return null === lw || lw.has(ww) || (0, Zw.w)(ew.hudElements, ww) && !Pw
      }))), jP = {
        present: uP,
        actionButtons: Gw,
        keyNames: vw,
        scaleCaps: Hw,
        sizeBesidePreview: yw,
        elements: ew.hudElements,
        selected: Qw,
        onSelect: sw,
        rowIconsOpen: Ww,
        onRowIconsOpen: nw,
        onScalePreview: (ww, Pw) => {
          var Uw;
          null === (Uw = Yw.current) || void 0 === Uw || Uw.setScale(ww, Pw)
        },
        onScale: (ww, Pw) => {
          wP(ww, {
            scale: Pw
          }), (0, Dw.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `size:${ww}`
          })
        },
        onHidden: (ww, Pw) => {
          wP(ww, {
            hidden: Pw
          }), (0, Dw.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `${Pw?"hide":"show"}:${ww}`
          })
        },
        onReset: ww => {
          wP(ww, Zw.e)
        },
        locked: Nw,
        lockable: FP,
        onLocked: UP,
        note: (ww, Uw) => {
          const Fw = Uw && aw.length > 0 ? Pw("hudLayout:overlapsNote", {
            names: (0, Ew.v)(aw, Gw, Pw, vw)
          }) : null;
          if (Uw && qw(ww, kw)) return (0, gw.jsxs)(gw.Fragment, {
            children: [Fw && (0, gw.jsx)("span", {
              children: Fw
            }), (0, gw.jsx)("span", {
              children: Pw("hudLayout:floatingJoystickNote")
            }), !yw && (0, gw.jsx)(Mw, {})]
          });
          if (Fw) return Fw;
          const Dw = Uw && Nw.has(ww) ? Pw("hudLayout:lockedNote") : null,
            uw = Uw && Cw.has(ww) ? Pw("hudLayout:contextSlotNote") : null;
          if (Dw || uw) return (0, gw.jsxs)(gw.Fragment, {
            children: [Dw && (0, gw.jsx)("span", {
              children: Dw
            }), uw && (0, gw.jsx)("span", {
              children: uw
            })]
          });
          if (Uw && (0, xw.B)(ww, ew.hudElements[ww]) && DP(ww)) return Pw("hudLayout:rowIconNote");
          const jw = cU[ww];
          return Uw && jw ? Pw(jw) : (0, Ew.z)(ww) && (0, Zw.w)(ew.hudElements, ww) ? Pw("hudLayout:inventoryHiddenNote", {
            name: (0, Ew.y)(ww, Gw, Pw, vw)
          }) : null
        }
      };
      return (0, gw.jsxs)("div", {
        ref: Sw,
        className: "HudLayoutSettings",
        children: [(0, gw.jsxs)("div", {
          ref: Vw,
          className: "HudLayoutBody",
          children: [(0, gw.jsx)("div", {
            className: "HudLayoutOrientation",
            children: Pw("landscape" === tw ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
          }), (0, gw.jsx)(iU, {
            preview: {
              layout: Uw,
              orientation: tw,
              selected: Qw,
              onSelect: sw,
              onMove: PP,
              canMove: DP,
              actionButtons: Gw,
              joystickFixed: kw,
              presence: zw,
              keyNames: vw,
              maxHeight: iw,
              apiRef: Yw,
              onMeasured: fw,
              onReady: Jw,
              lockable: FP
            },
            quick: {
              layout: ew,
              actionButtons: Gw,
              keyNames: vw,
              scaleCaps: Hw,
              overlaps: aw,
              onScale: jP.onScale,
              onHidden: jP.onHidden,
              onReset: jP.onReset,
              locked: Nw,
              lockable: FP,
              onLocked: UP
            },
            onFullScreen: () => {
              Iw(!0)
            },
            resting: rw,
            onSidePanel: Ow
          }), rw && (0, gw.jsx)(sU, {
            layout: Uw,
            orientation: tw,
            selected: Qw,
            onSelect: sw,
            onMove: PP,
            canMove: DP,
            actionButtons: Gw,
            joystickFixed: kw,
            presence: zw,
            keyNames: vw,
            onScale: jP.onScale,
            onHidden: jP.onHidden,
            onReset: jP.onReset,
            locked: Nw,
            lockable: FP,
            onLocked: UP,
            apiRef: Yw,
            onClose: Xw
          }), (0, gw.jsx)(OU, {
            safe: ew.hudSafe,
            onCommit: ww => {
              bw((Pw => (0, Zw.vb)(Pw, tw, ww)))
            },
            onPreview: ww => {
              var Pw;
              null === (Pw = Yw.current) || void 0 === Pw || Pw.setSafe(ww)
            }
          }), (0, gw.jsx)(ow.e, {
            label: Pw("hudLayout:snapCentre"),
            checked: Uw.hudSnapCentre,
            onClick: ww => {
              (0, Zw.bb)(ww)
            },
            circleInfoText: Pw("hudLayout:snapCentreInfo")
          }), (0, gw.jsx)(BU, {
            ...jP
          }), (0, gw.jsx)(ow.f, {
            label: Pw("hudLayout:shape"),
            options: Zw.I.map((ww => ({
              value: ww,
              label: Pw(`hudLayout:shape_${ww}`)
            }))),
            value: Uw.hudShape,
            onChange: ww => {
              bw((Pw => ({
                ...Pw,
                hudShape: ww
              }))), (0, Dw.reportAnalyticsClick)({
                id: "hud_layout.shape",
                value: ww
              })
            }
          }), (0, gw.jsx)(ow.j, {
            name: Pw("hudLayout:opacity"),
            min: Zw.f,
            max: 1,
            step: .05,
            initValue: Uw.hudKeyOpacity,
            format: ww => `${Math.round(100*ww)}%`,
            circleInfoText: Pw("hudLayout:opacityInfo"),
            onChange: ww => {
              var Pw;
              null === (Pw = Yw.current) || void 0 === Pw || Pw.setKeyStyle({
                hudKeyOpacity: ww
              })
            },
            onChangeComplete: ww => {
              (0, Zw.$)(ww), (0, Dw.reportAnalyticsClick)({
                id: "hud_layout.edit",
                value: "opacity"
              })
            }
          }), (0, gw.jsx)(dU, {
            colour: Uw.hudKeyColour,
            previewApi: Yw
          })]
        }), (0, gw.jsx)(Kw.P, {
          className: "HudLayoutResetAll",
          analyticsClick: {
            id: "hud_layout.reset_all"
          },
          onClick: () => {
            !async function() {
              const ww = pw.NotificationProvider.showPromptPopup({
                title: "hudLayout:resetAllTitle",
                subtitle: "hudLayout:resetAllSubtitle",
                confirmText: "hudLayout:resetAllConfirm",
                cancelText: "general:cancel",
                destructive: !0
              });
              !0 === await ww.getResult() && (0, Zw.U)()
            }()
          },
          children: Pw("hudLayout:resetAll")
        })]
      })
    }
    const JU = 350;

    function VU(ww) {
      let {
        Editor: Pw = TU
      } = ww;
      const {
        t: Uw
      } = (0, jw.F)(), [Dw, uw] = (0, Fw.useState)(!1), pw = (0, Fw.useRef)(null);
      return (0, Fw.useEffect)((() => {
        var ww;
        Dw && (null === (ww = pw.current) || void 0 === ww || ww.scrollIntoView({
          block: "start",
          behavior: "smooth"
        }))
      }), [Dw]), (0, gw.jsxs)("div", {
        className: "HudLayoutSection",
        children: [(0, gw.jsx)(Lw.e, {
          ref: pw,
          icon: "arrows-up-down-left-right",
          title: Uw("hudLayout:title"),
          sub: Uw("hudLayout:entrySub"),
          expanded: Dw,
          onClick: () => {
            uw(!Dw)
          }
        }), Dw && (0, gw.jsx)(Pw, {})]
      })
    }
  },
  12024: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => gw,
      g: () => Zw,
      k: () => Kw,
      o: () => Ww,
      r: () => nw,
      v: () => ew
    });
    var Fw = Uw(2274),
      Dw = Uw(2368);
    const uw = ww => ww >= 56320 && ww <= 57343,
      jw = ww => ww >= 55296 && ww <= 56319,
      pw = (ww, Pw) => Pw >= 2 && uw(ww.charCodeAt(Pw - 1)) && jw(ww.charCodeAt(Pw - 2)) ? Pw - 2 : Math.max(0, Pw - 1),
      ow = (ww, Pw) => {
        let Uw;
        var Fw, Dw;
        return Uw = ww.start !== ww.end ? Pw < 0 ? ww.start : ww.end : Pw < 0 ? pw(ww.value, ww.start) : (Fw = ww.value, (Dw = ww.start) + 1 < Fw.length && jw(Fw.charCodeAt(Dw)) && uw(Fw.charCodeAt(Dw + 1)) ? Dw + 2 : Math.min(Fw.length, Dw + 1)), {
          value: ww.value,
          start: Uw,
          end: Uw
        }
      },
      Lw = ["text", "search", "url", "email", "tel", "password", "number"],
      Kw = ww => !(!(0, Dw.e)(ww) || ww.isContentEditable || ww.hasAttribute("data-pad-no-osk")) && (ww instanceof HTMLTextAreaElement || ww instanceof HTMLInputElement && Lw.includes(ww.type)),
      tw = ww => null !== ww.selectionStart,
      ew = ww => {
        var Pw, Uw;
        const {
          value: Fw
        } = ww;
        return {
          value: Fw,
          start: null !== (Pw = ww.selectionStart) && void 0 !== Pw ? Pw : Fw.length,
          end: null !== (Uw = ww.selectionEnd) && void 0 !== Uw ? Uw : Fw.length
        }
      },
      Qw = (ww, Pw, Uw) => {
        if (ww.readOnly) return;
        const Dw = ww instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(Dw, "value").set.call(ww, Pw.value), tw(ww) && ww.setSelectionRange(Pw.start, Pw.end), (0, Fw.h)(ww, new InputEvent("input", {
          bubbles: !0,
          inputType: Uw
        }))
      };
    let hw = !1;
    const Ew = (ww, Pw) => !!document.execCommand(ww, !1, Pw) || (hw || (hw = !0, console.warn(`execCommand("${ww}") failed; the on-screen keyboard is setting the value directly`)), !1),
      Zw = (ww, Pw) => {
        Ew("insertText", Pw) || Qw(ww, function(ww, Pw) {
          let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
          const Fw = ww.value.slice(0, ww.start),
            Dw = ww.value.slice(ww.end);
          let uw = Uw < 0 ? Pw.length : Math.max(0, Uw - Fw.length - Dw.length);
          uw > 0 && uw < Pw.length && jw(Pw.charCodeAt(uw - 1)) && uw--;
          const pw = Pw.slice(0, uw),
            ow = Fw.length + pw.length;
          return {
            value: Fw + pw + Dw,
            start: ow,
            end: ow
          }
        }(ew(ww), Pw, ww.maxLength), "insertText")
      },
      gw = ww => {
        Ew("delete") || Qw(ww, (ww => {
          const Pw = ww.start === ww.end ? pw(ww.value, ww.start) : ww.start;
          return {
            value: ww.value.slice(0, Pw) + ww.value.slice(ww.end),
            start: Pw,
            end: Pw
          }
        })(ew(ww)), "deleteContentBackward")
      },
      Ww = (ww, Pw) => {
        if (!tw(ww)) return;
        const Uw = ow(ew(ww), Pw);
        ww.setSelectionRange(Uw.start, Uw.end)
      },
      nw = ww => {
        tw(ww) && 0 === ww.selectionStart && 0 === ww.selectionEnd && ww.setSelectionRange(ww.value.length, ww.value.length)
      }
  },
  12243: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => ow,
      i: () => uw,
      k: () => jw,
      n: () => Dw,
      o: () => pw
    });
    var Fw = Uw(2658);
    const Dw = "controllerPadShopOpen",
      uw = ww => Fw.l.includes(ww),
      jw = ww => Object.values(ww).some((ww => !1 !== ww.canBuy && !ww.isRewardedAd)),
      pw = (ww, Pw, Uw) => {
        var Fw, Dw, jw, pw;
        const ow = ww.filter((ww => !uw(ww))),
          Lw = null !== Pw && ww.includes(Pw) ? Pw : null;
        return null !== Lw && !uw(Lw) && Uw(Lw) ? Lw : null !== (Fw = null !== (Dw = null !== (jw = null !== (pw = ow.find(Uw)) && void 0 !== pw ? pw : ow[0]) && void 0 !== jw ? jw : Lw) && void 0 !== Dw ? Dw : ww[0]) && void 0 !== Fw ? Fw : null
      },
      ow = ww => ww.userInput || ww.isRewardedAd || "boolean" === typeof ww.isSelected ? null : JSON.stringify([ww.image, ww.cost, ww.currency, ww.amount, ww.customTitle, ww.buyButtonText, ww.description, ww.canBuy])
  },
  12280: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Lw,
      g: () => Kw
    });
    var Fw = Uw(76),
      Dw = Uw(1938),
      uw = Uw(2621),
      jw = Uw(1885),
      pw = Uw(1916),
      ow = Uw(1428);
    const Lw = () => {
        const ww = (0, jw.s)();
        if ((0, Fw.useEffect)((() => {
            (0, jw.k)()
          }), []), !ww) return null;
        const {
          ControllerCategory: Pw
        } = ww;
        return (0, ow.jsx)(pw.c, {
          children: (0, ow.jsx)(Pw, {})
        })
      },
      Kw = () => {
        var ww;
        const Pw = (0, jw.s)(),
          [, Uw] = (0, Fw.useReducer)((ww => ww + 1), 0);
        return (0, Dw.i)(uw.c, Uw), null !== (ww = null === Pw || void 0 === Pw ? void 0 : Pw.hasActivePad()) && void 0 !== ww && ww
      }
  },
  12015: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      C: () => lw,
      F: () => Zw,
      I: () => ow,
      M: () => Kw,
      c: () => gw,
      d: () => Hw,
      e: () => aw,
      h: () => sw,
      j: () => hw,
      n: () => Ew,
      p: () => ew,
      r: () => Qw,
      t: () => dw,
      u: () => Lw,
      v: () => qw,
      z: () => Aw
    });
    var Fw = Uw(25),
      Dw = Uw(2274),
      uw = Uw(12018),
      jw = Uw(12024),
      pw = Uw(3184);
    const ow = ww => (0, jw.k)(ww),
      Lw = ww => {
        const Pw = ww.getBoundingClientRect();
        return {
          x: Pw.left + Pw.width / 2,
          y: Pw.top + Pw.height / 2
        }
      },
      Kw = (ww, Pw, Uw) => ({
        bubbles: !0,
        cancelable: !0,
        composed: !0,
        view: window,
        clientX: ww.x,
        clientY: ww.y,
        screenX: ww.x,
        screenY: ww.y,
        button: Pw,
        buttons: Uw,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: !0
      }),
      tw = (ww, Pw) => {
        (0, Dw.h)(ww, Pw)
      },
      ew = function(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const Fw = 0 === Uw ? 1 : 2;
        tw(ww, new PointerEvent("pointerdown", Kw(Pw, Uw, Fw))), tw(ww, new MouseEvent("mousedown", Kw(Pw, Uw, Fw)))
      },
      Qw = function(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        tw(ww, new PointerEvent("pointerup", Kw(Pw, Uw, 0))), tw(ww, new MouseEvent("mouseup", Kw(Pw, Uw, 0)))
      },
      hw = function(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        ew(ww, Pw, Uw), Qw(ww, Pw, Uw), tw(ww, 0 === Uw ? new MouseEvent("click", Kw(Pw, 0, 0)) : new MouseEvent("contextmenu", Kw(Pw, 2, 0)))
      },
      Ew = function(ww, Pw, Uw) {
        let {
          leaveBelow: Fw = null,
          enterBelow: Dw = null
        } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        if (ww !== Pw) {
          if (null !== ww && void 0 !== ww && ww.isConnected) {
            const Dw = {
              ...Kw(Uw, 0, 0),
              relatedTarget: Pw
            };
            tw(ww, new PointerEvent("pointerout", Dw)), tw(ww, new MouseEvent("mouseout", Dw));
            const uw = ww => !!Pw && ww.contains(Pw) || !!Fw && ww.contains(Fw);
            for (let Pw = ww; Pw && !uw(Pw); Pw = Pw.parentElement) tw(Pw, new PointerEvent("pointerleave", {
              ...Dw,
              bubbles: !1
            })), tw(Pw, new MouseEvent("mouseleave", {
              ...Dw,
              bubbles: !1
            }))
          }
          if (Pw) {
            const Fw = {
              ...Kw(Uw, 0, 0),
              relatedTarget: ww
            };
            tw(Pw, new PointerEvent("pointerover", Fw)), tw(Pw, new MouseEvent("mouseover", Fw));
            const uw = [],
              jw = Pw => !(null === ww || void 0 === ww || !ww.isConnected) && Pw.contains(ww) || !!Dw && Pw.contains(Dw);
            for (let ww = Pw; ww && !jw(ww); ww = ww.parentElement) uw.push(ww);
            for (const ww of uw.reverse()) tw(ww, new PointerEvent("pointerenter", {
              ...Fw,
              bubbles: !1
            })), tw(ww, new MouseEvent("mouseenter", {
              ...Fw,
              bubbles: !1
            }));
            tw(Pw, new PointerEvent("pointermove", Kw(Uw, 0, 0))), tw(Pw, new MouseEvent("mousemove", Kw(Uw, 0, 0)))
          }
        } else Pw && (tw(Pw, new PointerEvent("pointermove", Kw(Uw, 0, 0))), tw(Pw, new MouseEvent("mousemove", Kw(Uw, 0, 0))))
      },
      Zw = ww => {
        Fw.l.Kt(uw.e, ww)
      },
      gw = ww => {
        if (ow(ww)) return void Zw(ww);
        const Pw = ww.hasAttribute("data-pad-focusable") ? ww.querySelector("a[href]") : null,
          Uw = null !== Pw && void 0 !== Pw ? Pw : ww;
        hw(Uw, Lw(Uw))
      },
      Ww = ".Dropdown-root.is-open",
      nw = ww => {
        const Pw = ww.querySelector(".Dropdown-control");
        return gw(Pw), Pw
      },
      sw = ww => {
        var Pw;
        const Uw = null !== (Pw = ww.closest(Ww)) && void 0 !== Pw ? Pw : ww.querySelector(Ww);
        return Uw ? nw(Uw) : null
      },
      aw = ww => {
        for (const Pw of document.querySelectorAll(Ww)) Pw.contains(ww) || nw(Pw)
      },
      Aw = ww => null !== ww.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
      lw = ww => {
        const Pw = ww ? document.elementFromPoint(ww.x, ww.y) : null;
        return !(null === Pw || void 0 === Pw || !Pw.closest("[data-pad-repeat]"))
      },
      dw = ww => {
        var Pw;
        return null !== (Pw = [...ww.querySelectorAll("[data-pad-back]")].find(pw.k)) && void 0 !== Pw ? Pw : null
      },
      Hw = ww => {
        const Pw = dw(ww);
        return !!Pw && (gw(Pw), !0)
      },
      qw = ww => {
        var Pw, Uw, Fw, Dw;
        return null !== (Pw = null !== (Uw = null !== (Fw = ww.getAttribute("data-pad-key")) && void 0 !== Fw ? Fw : ww.getAttribute("href")) && void 0 !== Uw ? Uw : null === (Dw = ww.querySelector("a[href]")) || void 0 === Dw ? void 0 : Dw.getAttribute("href")) && void 0 !== Pw ? Pw : null
      }
  },
  9694: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => uw,
      h: () => jw
    });
    var Fw = Uw(76);
    const Dw = new WeakMap,
      uw = ww => {
        var Pw;
        const Uw = ww.closest("[data-pad-slider]");
        return Uw && null !== (Pw = Dw.get(Uw)) && void 0 !== Pw ? Pw : null
      },
      jw = (ww, Pw) => {
        const Uw = (0, Fw.useRef)(Pw);
        Uw.current = Pw, (0, Fw.useEffect)((() => {
          if (ww.current) return ((ww, Pw) => (Dw.set(ww, Pw), () => {
            Dw.get(ww) === Pw && Dw.delete(ww)
          }))(ww.current, {
            adjust: ww => {
              Uw.current.adjust(ww)
            },
            setFraction: ww => {
              Uw.current.setFraction(ww)
            },
            endDrag: () => {
              Uw.current.endDrag()
            }
          })
        }), [ww])
      }
  },
  12274: () => {}
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);