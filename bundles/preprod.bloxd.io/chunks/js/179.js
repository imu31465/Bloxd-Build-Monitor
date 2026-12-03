export const id = 179;
export const ids = [179];
export const modules = {
  10875: (II, RI, sI) => {
    sI.d(RI, {
      b: () => gI
    });
    var WI = sI(30),
      QI = sI(1468),
      TI = sI(6658),
      eI = sI(1575);

    function gI(II) {
      let {
        note: RI
      } = II;
      const {
        t: sI
      } = (0, QI.H)(), {
        clientEscMenuOptions: gI
      } = (0, WI.n)(["clientEscMenuOptions"]);
      return (0, eI.jsx)(TI.e, {
        label: sI("touchSettings:actionButtons"),
        checked: gI.touchActionButtons,
        onClick: II => {
          WI.b.setClientEscMenuOptions({
            touchActionButtons: II
          })
        },
        circleInfoText: sI("touchSettings:actionButtonsInfo"),
        note: RI
      })
    }
  },
  10867: (II, RI, sI) => {
    sI.d(RI, {
      c: () => Ys,
      f: () => fs
    });
    var WI = sI(1468),
      QI = sI(73),
      TI = sI(2421),
      eI = sI(2432),
      gI = sI(1368),
      MI = sI.n(gI),
      OI = sI(1829),
      lI = sI(30),
      AI = sI(117),
      cI = sI(138),
      zI = sI(6658),
      JI = sI(3850),
      qI = sI(329),
      XI = sI(2437),
      wI = sI(2441),
      EI = sI(10872),
      kI = sI(10875),
      bI = sI(406),
      xI = sI(1575);
    const SI = {
      floating: "settingsMenu:joystickFloating",
      fixed_shown: "settingsMenu:joystickFixed",
      fixed_hidden: "settingsMenu:joystickHidden"
    };
    var HI = sI(1872),
      pI = sI(10878),
      vI = sI(3888),
      KI = sI(3966);
    var rI = sI(10886);
    var dI = sI(1703),
      jI = sI(10892),
      nI = sI(1779),
      ZI = sI(1747),
      LI = sI(10894);

    function CI(II) {
      let {
        className: RI,
        keepPlace: sI
      } = II;
      return sI ? (0, xI.jsx)("div", {
        className: MI()(RI, "Placeholder")
      }) : null
    }

    function FI(II) {
      let {
        id: RI,
        elements: sI,
        actionButtons: QI,
        keyNames: TI,
        className: eI,
        keepPlace: gI,
        onHidden: MI
      } = II;
      const {
        t: lI
      } = (0, WI.H)();
      if (!LI.i[RI].hide) return (0, xI.jsx)(CI, {
        className: eI,
        keepPlace: gI
      });
      const AI = (0, vI.w)(sI, RI);
      return (0, xI.jsx)(OI.V, {
        className: eI,
        ariaLabel: lI(AI ? "hudLayout:showElement" : "hudLayout:hideElement", {
          name: (0, LI.v)(RI, QI, lI, TI)
        }),
        pressed: !AI,
        onClick: () => {
          MI(RI, !AI)
        },
        children: (0, xI.jsx)(ZI.b, {
          name: AI ? "eye-slash" : "eye"
        })
      })
    }

    function iI(II) {
      let {
        id: RI,
        elements: sI,
        actionButtons: QI,
        keyNames: TI,
        className: eI,
        keepPlace: gI,
        onlyWhenMoved: MI,
        locked: lI,
        onReset: AI
      } = II;
      const {
        t: cI
      } = (0, WI.H)(), zI = LI.i[RI], JI = (0, vI.O)(sI[RI]);
      return !zI.move && !zI.scale || MI && JI ? (0, xI.jsx)(CI, {
        className: eI,
        keepPlace: gI
      }) : (0, xI.jsx)(OI.V, {
        className: eI,
        disabled: JI || lI,
        ariaLabel: cI("hudLayout:resetElement", {
          name: (0, LI.v)(RI, QI, cI, TI)
        }),
        analyticsClick: {
          id: "hud_layout.reset_element",
          value: RI
        },
        onClick: II => {
          MI && BI(II.currentTarget), AI(RI)
        },
        children: (0, xI.jsx)(ZI.b, {
          name: "rotate-left"
        })
      })
    }

    function mI(II) {
      let {
        id: RI,
        actionButtons: sI,
        keyNames: QI,
        className: TI,
        keepPlace: eI,
        locked: gI,
        lockable: MI,
        onLocked: lI
      } = II;
      const {
        t: AI
      } = (0, WI.H)();
      return MI || gI ? (0, xI.jsx)(OI.V, {
        className: TI,
        ariaLabel: AI(gI ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
          name: (0, LI.v)(RI, sI, AI, QI)
        }),
        pressed: gI,
        active: gI,
        analyticsClick: {
          id: "hud_layout.edit",
          value: `${gI?"unlock":"lock"}:${RI}`
        },
        onClick: () => {
          lI(RI, !gI)
        },
        children: (0, xI.jsx)(ZI.b, {
          name: gI ? "lock" : "lock-open"
        })
      }) : (0, xI.jsx)(CI, {
        className: TI,
        keepPlace: eI
      })
    }

    function VI(II) {
      let {
        className: RI,
        open: sI,
        name: QI,
        onToggle: TI
      } = II;
      const {
        t: eI
      } = (0, WI.H)();
      return (0, xI.jsx)(OI.V, {
        className: RI,
        ariaLabel: eI(sI ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
          name: QI
        }),
        pressed: sI,
        analyticsClick: {
          id: "hud_layout.children",
          value: sI ? "close" : "open"
        },
        onClick: () => {
          TI(!sI)
        },
        children: (0, xI.jsx)(ZI.b, {
          name: sI ? "angle-up" : "angle-down"
        })
      })
    }

    function DI(II, RI) {
      var sI;
      II.contains(document.activeElement) && RI.focus({
        preventScroll: !0
      }), null === (sI = (0, nI.h)()) || void 0 === sI || sI.handOverPadFocus(II, RI)
    }

    function BI(II) {
      const RI = II.closest("[data-hud-row]"),
        sI = null === RI || void 0 === RI ? void 0 : RI.querySelector(".HudElementRowName");
      return !(!RI || !sI) && (DI(RI, sI), !0)
    }
    const tI = "button:not(:disabled), [role=button]:not([aria-disabled='true'])";

    function fI(II, RI) {
      return "joystick" === II && !RI
    }

    function YI() {
      const {
        t: II
      } = (0, WI.H)();
      return (0, xI.jsx)(OI.V, {
        className: "HudFixJoystickButton",
        analyticsClick: {
          id: "hud_layout.fix_joystick"
        },
        onClick: II => {
          const RI = II.currentTarget;
          if (!BI(RI)) {
            const II = function(II) {
              var RI, sI;
              const WI = [II.previousElementSibling, II.nextElementSibling].find((II => II instanceof HTMLElement && II.matches(tI)));
              return null !== (RI = null !== WI && void 0 !== WI ? WI : null === (sI = II.closest(".HudLayoutSidePanel, .HudFullScreenToolbar")) || void 0 === sI ? void 0 : sI.querySelector(`:is(${tI}):not(.HudFixJoystickButton)`)) && void 0 !== RI ? RI : null
            }(RI);
            II && DI(RI, II)
          }
          lI.b.setClientEscMenuOptions({
            joystickMode: "fixed_shown"
          })
        },
        children: II("hudLayout:fixJoystick")
      })
    }
    var UI = sI(95),
      GI = sI(1557),
      uI = sI(5031),
      NI = sI(4472),
      aI = sI(10901),
      oI = sI(10906),
      PI = sI(3958),
      yI = sI(3969),
      hI = sI(5109),
      IR = sI(421),
      RR = sI(10908);
    const sR = II => ({
      [LI.h]: II
    });

    function WR(II) {
      let {
        id: RI,
        slot: sI,
        icon: WI,
        label: TI,
        hidden: eI,
        className: gI,
        face: OI
      } = II;
      const lI = (0, QI.useRef)(null);
      return (0, QI.useLayoutEffect)((() => {
        OI && lI.current && (0, RR.s)(lI.current, OI)
      }), [OI]), (0, xI.jsxs)("div", {
        className: MI()("TouchKeyHit", `TouchSlot${sI}`, gI, {
          HudPreviewGhost: eI.has(RI)
        }),
        ...sR(RI),
        children: [OI && (0, xI.jsx)("div", {
          ref: lI,
          className: MI()("TouchKey", {
            Labelled: OI.classList.contains("Labelled")
          })
        }), !OI && (0, xI.jsxs)("div", {
          className: MI()("TouchKey", {
            Labelled: void 0 !== TI
          }),
          children: [WI && (0, xI.jsx)(ZI.b, {
            name: WI
          }), void 0 !== TI && (0, xI.jsx)("span", {
            className: "TouchKeyLabel",
            children: TI
          })]
        })]
      })
    }

    function QR(II) {
      let {
        item: RI,
        selected: sI
      } = II;
      const WI = (0, QI.useRef)(null);
      return (0, QI.useLayoutEffect)((() => {
        WI.current && (0, RR.s)(WI.current, RI)
      }), [RI]), (0, xI.jsx)("div", {
        ref: WI,
        className: MI()("InvenItem", {
          Selected: sI
        })
      })
    }
    const TR = {
        emotes: "face-smile",
        perspective: "video",
        scoreboard: "list",
        tasks: "bars",
        cosmetics: "shirt",
        invite: "user-plus",
        settings: "gear"
      },
      eR = II => void 0 === II ? {} : {
        style: {
          "--parked": II
        }
      };

    function gR(II) {
      let {
        id: RI,
        hidden: sI,
        parked: WI,
        unslotted: QI = !1
      } = II;
      return (0, xI.jsx)("div", {
        className: MI()("TopRightIcon", yI.l[RI], {
          HudPreviewGhost: sI.has(RI),
          [PI.d]: void 0 !== WI,
          [PI.g]: QI
        }),
        ...eR(WI),
        children: (0, xI.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          ...sR(RI),
          children: (0, xI.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, xI.jsx)(ZI.b, {
              name: TR[RI]
            })
          })
        })
      })
    }

    function MR(II) {
      let {
        portraitPhone: RI,
        icons: sI,
        pinnedIcons: WI,
        hidden: TI,
        moved: eI,
        trayState: gI
      } = II;
      const OI = RI ? (0, PI.Q)(sI) : [],
        lI = sI.filter((II => "settings" === II)),
        AI = sI.filter((II => "settings" !== II && !OI.includes(II))).reverse(),
        cI = OI.length > 0 && "gone" === gI,
        zI = [...lI, ...cI ? ["tray"] : [], ...AI].filter((II => "tray" === II || TI.has(II) && !eI.has(II))),
        JI = II => {
          const RI = zI.indexOf(II);
          return RI < 0 ? void 0 : RI
        },
        qI = (II, RI) => (0, xI.jsx)(gR, {
          id: II,
          hidden: TI,
          parked: RI ? JI(II) : void 0,
          unslotted: RI && TI.has(II) && eI.has(II)
        }, II);
      return (0, xI.jsxs)("div", {
        className: MI()("TopRightIcons TouchInGame", {
          Column: RI
        }),
        children: [lI.map((II => qI(II, !0))), OI.length > 0 && (0, xI.jsxs)("div", {
          className: MI()("TopRightIcon TopRightTrayToggle Open", {
            [PI.d]: cI
          }),
          ...eR(JI("tray")),
          children: [(0, xI.jsx)("div", {
            className: MI()("UiItemIcon SmallTextBold", {
              HudPreviewGhost: "filled" !== gI
            }),
            children: (0, xI.jsx)("div", {
              className: "ScaleOnHover",
              children: (0, xI.jsx)(ZI.b, {
                name: "ellipsis"
              })
            })
          }), (0, xI.jsx)("div", {
            className: "TopRightTray",
            children: OI.map((II => qI(II, !1)))
          })]
        }), AI.map((II => (0, xI.jsxs)(QI.Fragment, {
          children: ["perspective" === II && null !== WI.rightOfCamera && (0, xI.jsx)(OR, {
            icon: WI.rightOfCamera
          }), qI(II, !0)]
        }, II))), null !== WI.leftEnd && (0, xI.jsx)(OR, {
          icon: WI.leftEnd
        })]
      })
    }

    function OR(II) {
      let {
        icon: RI
      } = II;
      return (0, xI.jsx)("div", {
        className: "TopRightIcon",
        children: (0, xI.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          children: (0, xI.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, xI.jsx)(ZI.b, {
              name: RI
            })
          })
        })
      })
    }

    function lR(II) {
      let {
        next: RI,
        hidden: sI
      } = II;
      return (0, xI.jsx)("div", {
        className: MI()("HotBarArrow", RI ? "Next" : "Previous", {
          HudPreviewGhost: sI
        }),
        ...sR("arrows"),
        children: (0, xI.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          children: (0, xI.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, xI.jsx)(ZI.b, {
              name: RI ? "caret-right" : "caret-left"
            })
          })
        })
      })
    }

    function AR() {
      return (0, xI.jsx)("div", {
        className: "SocialBarContainer",
        children: (0, xI.jsx)("div", {
          className: "SocialBarOuter",
          children: (0, xI.jsx)("div", {
            className: "SocialBar",
            children: (0, xI.jsx)("div", {
              className: "CondensedSocialBarInner",
              children: (0, xI.jsx)("div", {
                className: "CondensedSectionsContainer",
                children: (0, xI.jsxs)("div", {
                  className: "CondensedSections",
                  children: [(0, xI.jsxs)("div", {
                    className: "CondensedSection CondensedSectionFriendRequests",
                    children: [(0, xI.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, xI.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, xI.jsx)(ZI.b, {
                        name: "user-clock"
                      })
                    })]
                  }), (0, xI.jsx)("div", {
                    className: "SocialBarDividerContainer",
                    children: (0, xI.jsx)("div", {
                      className: "SocialBarDivider"
                    })
                  }), (0, xI.jsxs)("div", {
                    className: "CondensedSection CondensedSectionOnlineFriends",
                    children: [(0, xI.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, xI.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, xI.jsx)(ZI.b, {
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
    const cR = [{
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

    function zR(II) {
      let {
        ghost: RI
      } = II;
      const {
        t: sI
      } = (0, WI.H)();
      return (0, xI.jsx)("div", {
        className: MI()("EffectInfosWrapper", {
          HudPreviewGhost: RI
        }),
        ...sR("effects"),
        children: cR.map((II => {
          let {
            icon: RI,
            labelKey: WI,
            level: QI,
            leftMs: TI
          } = II;
          return (0, xI.jsxs)("div", {
            className: "EffectInfo",
            children: [(0, xI.jsx)("span", {
              className: "EffectInfoIcon HudPreviewEffectIcon",
              children: (0, xI.jsx)(ZI.b, {
                name: RI
              })
            }), (0, xI.jsxs)("div", {
              className: MI()("EffectInfoRightSide", {
                Untimed: null === TI
              }),
              children: [(0, xI.jsxs)("div", {
                className: "EffectInfoNameWrapper",
                children: [(0, xI.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: sI(WI)
                }), QI > 1 && (0, xI.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: (0, IR.Z)(QI)
                })]
              }), null !== TI && (0, xI.jsx)("div", {
                className: "EffectInfoDuration SmallTextLight",
                children: (0, IR.ob)(TI)
              })]
            })]
          }, WI)
        }))
      })
    }
    const JR = {
        J: "JumpKey",
        C: "CrouchKey"
      },
      qR = {
        P: {
          icon: "crosshairs",
          labelKey: "touchKeys:scope"
        },
        X: {
          icon: "feather-pointed",
          labelKey: "touchKeys:fly"
        }
      },
      XR = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      wR = {
        0: "swords",
        1: "hammer",
        2: "cube",
        3: "cubes",
        5: "cookie"
      };

    function ER(II) {
      let {
        presence: RI,
        portraitPhone: sI,
        hidden: QI,
        actionButtons: TI,
        joystickFixed: eI,
        keysAbove: gI,
        auraBar: OI,
        trayState: lI,
        moved: cI
      } = II;
      const {
        t: zI
      } = (0, WI.H)(), {
        faces: JI,
        items: qI
      } = RI, XI = II => ({
        HudPreviewGhost: (0, LI.G)(II).some((II => QI.has(II)))
      });
      return (0, xI.jsxs)("div", {
        className: "InGameUi HudPreviewInGameUi",
        children: [(0, xI.jsx)("div", {
          className: "InGameHeaderContainer Touchscreen",
          children: (0, xI.jsxs)("div", {
            className: "InGameHeader",
            children: [(0, xI.jsx)("div", {
              className: "InGameHeaderLogo",
              children: "bloxd.io"
            }), (0, xI.jsx)("div", {
              className: "InGameHeaderSpacer"
            }), (0, xI.jsx)("div", {
              className: "InGameHeaderGameName",
              children: zI("hudLayout:previewGameName")
            })]
          })
        }), (0, xI.jsx)("div", {
          className: "TopLeftElements",
          children: (0, xI.jsx)("div", {
            className: "InGameHeaderAndChat",
            children: (0, xI.jsxs)("div", {
              className: "Chat",
              children: [(0, xI.jsx)("div", {
                className: "ChatMessages HideScrollbar",
                children: [zI("hudLayout:previewChatLine"), zI("hudLayout:previewChatJoined", {
                  name: "Arthur"
                }), zI("hudLayout:previewChatJoined", {
                  name: "Alex"
                })].map((II => (0, xI.jsx)("div", {
                  className: "MessageWrapper",
                  children: (0, xI.jsx)("div", {
                    className: "TextFromServer",
                    children: (0, xI.jsx)("div", {
                      className: "IndividualText",
                      children: II
                    })
                  })
                }, II)))
              }), (0, xI.jsxs)("div", {
                className: "ChatIcons",
                children: [(0, xI.jsx)("button", {
                  type: "button",
                  tabIndex: -1,
                  className: MI()("ChatIconWrapper SmallTextLight", XI("chat")),
                  ...sR("chat"),
                  children: (0, xI.jsx)(ZI.b, {
                    name: "comment-dots",
                    className: "ChatIcon"
                  })
                }), (0, xI.jsx)("div", {
                  className: "QuickChat",
                  children: (0, xI.jsx)("button", {
                    type: "button",
                    tabIndex: -1,
                    className: MI()("QuickChatIconWrapper SmallTextLight", XI("quickChat")),
                    ...sR("quickChat"),
                    children: (0, xI.jsx)(ZI.b, {
                      name: "comment-smile",
                      className: "QuickChatIcon"
                    })
                  })
                })]
              })]
            })
          })
        }), (0, xI.jsx)("div", {
          className: "RightElements RightElementsTouchscreen",
          children: (0, xI.jsxs)("div", {
            className: "TopRightElements",
            children: [(0, xI.jsx)("div", {
              className: "TopRightElementsLeft",
              children: (0, xI.jsx)("div", {
                className: "TopRightIconsContainer",
                ...sR("menu"),
                children: (0, xI.jsx)(MR, {
                  portraitPhone: sI,
                  icons: RI.rowIcons,
                  pinnedIcons: RI.pinnedIcons,
                  hidden: QI,
                  trayState: lI,
                  moved: cI
                })
              })
            }), AI.featureFlags.useSocialFeatures && (0, xI.jsx)("div", {
              className: "TopRightElementsRight",
              children: (0, xI.jsx)(AR, {})
            })]
          })
        }), (0, xI.jsx)("div", {
          className: "HudPreviewCrosshair"
        }), (0, xI.jsx)("div", {
          className: "TouchInteractHit HudPreviewInteract",
          children: (0, xI.jsxs)("div", {
            className: "TouchInteractKey",
            ...sR("interact"),
            children: [(0, xI.jsx)("div", {
              className: "TouchInteractIcon",
              children: (0, xI.jsx)(ZI.b, {
                name: "hand-back-point-up"
              })
            }), (0, xI.jsx)("div", {
              children: zI("hudLayout:previewInteract")
            })]
          })
        }), (0, xI.jsx)("div", {
          className: "BottomCentre",
          children: (0, xI.jsxs)("div", {
            className: "BottomElements",
            children: [(0, xI.jsx)("div", {
              className: "BottomLeftElements Touch",
              children: (0, xI.jsx)(zR, {
                ghost: QI.has("effects")
              })
            }), (0, xI.jsxs)("div", {
              className: "BottomMiddleElements",
              children: [(0, xI.jsx)("div", {
                className: "BottomScreenStatBarList",
                ...sR("hotbar"),
                children: (0, xI.jsx)("div", {
                  className: "BottomScreenStatBarWrapper",
                  children: (0, xI.jsxs)("div", {
                    className: "BottomScreenStatBarBackground",
                    children: [(0, xI.jsx)("div", {
                      className: "BottomScreenStatBar HealthBar",
                      style: {
                        transform: "scaleX(0.8)",
                        transformOrigin: "left center"
                      }
                    }), (0, xI.jsxs)("div", {
                      className: "BottomScreenStatBarText SmallTextBold",
                      children: [(0, xI.jsx)(ZI.b, {
                        name: "heart"
                      }), " 80/100"]
                    })]
                  })
                })
              }), OI && (0, xI.jsxs)("div", {
                className: "AuraBarWrapper",
                children: [(0, xI.jsxs)("div", {
                  className: "AuraBarLabel SmallTextBold",
                  children: [(0, xI.jsx)("img", {
                    className: "AuraBarLabelImage",
                    src: (0, hI.f)("glint"),
                    alt: ""
                  }), (0, xI.jsx)("div", {
                    className: "AuraBarLabelText",
                    children: "0"
                  })]
                }), (0, xI.jsx)("div", {
                  className: "AuraBar",
                  children: (0, xI.jsx)("div", {
                    className: "AuraBarBackground",
                    style: {
                      width: "40%"
                    }
                  })
                })]
              }), (0, xI.jsx)("div", {
                className: "HotBarRow",
                children: (0, xI.jsx)("div", {
                  className: MI()("HotBarContainer Touch", {
                    KeysAbove: gI
                  }),
                  children: (0, xI.jsxs)("div", {
                    className: "HotBar",
                    ...sR("hotbar"),
                    children: [(0, xI.jsxs)("div", {
                      className: MI()("TouchInventoryKeys", {
                        NoAuraBar: !OI
                      }),
                      children: [(0, xI.jsx)("div", {
                        className: MI()("TouchInventoryKey ShopKey", XI("shop"), {
                          Hidden: !RI.shop
                        }),
                        ...sR("shop"),
                        children: (0, xI.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, xI.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, xI.jsx)(ZI.b, {
                              name: "cart-shopping"
                            })
                          })
                        })
                      }), (0, xI.jsx)("div", {
                        className: MI()("TouchInventoryKey BagKey", XI("bag"), {
                          Hidden: !RI.bag
                        }),
                        ...sR("bag"),
                        children: (0, xI.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, xI.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, xI.jsx)(ZI.b, {
                              name: "backpack"
                            })
                          })
                        })
                      })]
                    }), (0, xI.jsx)(lR, {
                      next: !1,
                      hidden: QI.has("arrows")
                    }), (0, xI.jsxs)("div", {
                      className: "HotBarGameItemsContainer",
                      children: [null !== qI && qI.map(((II, RI) => (0, xI.jsx)(QR, {
                        item: II,
                        selected: II.classList.contains("Selected")
                      }, RI))), null === qI && XR.map((II => {
                        const RI = wR[II];
                        return (0, xI.jsx)("div", {
                          className: MI()("InvenItem", {
                            Selected: 0 === II
                          }),
                          children: RI && (0, xI.jsx)("div", {
                            className: "HudPreviewItem",
                            children: (0, xI.jsx)(ZI.b, {
                              name: RI
                            })
                          })
                        }, II)
                      }))]
                    }), (0, xI.jsx)(lR, {
                      next: !0,
                      hidden: QI.has("arrows")
                    })]
                  })
                })
              })]
            }), (0, xI.jsx)("div", {
              className: "BottomRightElements",
              children: (0, xI.jsxs)("div", {
                className: "TouchComponentsButtons",
                children: [null !== JI && RR.k.map((II => {
                  const RI = JI[II];
                  return RI && (0, xI.jsx)(WR, {
                    id: RR.g[II],
                    slot: II,
                    face: RI,
                    className: JR[II],
                    hidden: QI
                  }, II)
                })), (0, RR.x)(RI, TI).map((II => (0, xI.jsx)(WR, {
                  id: RR.g[II],
                  slot: II,
                  icon: qR[II].icon,
                  label: zI(qR[II].labelKey),
                  className: "HudPreviewContextSlot",
                  hidden: QI
                }, II))), null === JI && (0, xI.jsxs)(xI.Fragment, {
                  children: [(0, xI.jsx)(WR, {
                    id: "jump",
                    slot: "J",
                    icon: "arrow-up-from-line",
                    className: "JumpKey",
                    hidden: QI
                  }), (0, xI.jsx)(WR, {
                    id: "crouch",
                    slot: "C",
                    icon: "arrow-down-to-line",
                    className: "CrouchKey",
                    hidden: QI
                  }), TI && (0, xI.jsxs)(xI.Fragment, {
                    children: [(0, xI.jsx)(WR, {
                      id: "attack",
                      slot: "A",
                      icon: "swords",
                      hidden: QI
                    }), (0, xI.jsx)(WR, {
                      id: "use",
                      slot: "U",
                      icon: "hand-back-point-up",
                      hidden: QI
                    })]
                  }), (0, RR.o)(TI).map((II => (0, xI.jsx)(WR, {
                    id: RR.g[II],
                    slot: II,
                    icon: qR[II].icon,
                    label: zI(qR[II].labelKey),
                    hidden: QI
                  }, II))), (0, xI.jsx)(WR, {
                    id: "game",
                    slot: "G",
                    icon: "bolt",
                    hidden: QI
                  }), (0, xI.jsx)(WR, {
                    id: "zoom",
                    slot: "Z",
                    icon: "magnifying-glass-plus",
                    hidden: QI
                  }), (0, xI.jsx)(WR, {
                    id: "drop",
                    slot: "D",
                    icon: "hand-holding-box",
                    hidden: QI
                  })]
                })]
              })
            })]
          })
        }), (0, xI.jsxs)("div", {
          className: "TouchMovementWrapper",
          children: [(0, xI.jsx)("div", {
            className: "JoystickZone HudPreviewJoystickZone",
            children: (0, xI.jsxs)("div", {
              className: MI()("Joystick Resting HudPreviewJoystick", {
                Floating: !eI
              }),
              ...sR("joystick"),
              children: [(0, xI.jsx)("div", {
                className: "JoystickBase"
              }), (0, xI.jsx)("div", {
                className: "JoystickKnob"
              })]
            })
          }), RI.sprint && (0, xI.jsx)("div", {
            className: MI()("TouchSprintHit", XI("sprint"), {
              AtHome: !eI
            }),
            ...sR("sprint"),
            children: (0, xI.jsx)("div", {
              className: "TouchKey TouchSprintKey Lit",
              children: (0, xI.jsx)(ZI.b, {
                name: "person-running"
              })
            })
          })]
        })]
      })
    }

    function kR() {
      const [II, RI] = (0, QI.useState)({}), sI = (0, QI.useCallback)((II => {
        RI((RI => [...new Set([...Object.keys(RI), ...Object.keys(II)])].every((sI => RI[sI] === II[sI])) ? RI : II))
      }), []);
      return [II, sI]
    }
    const bR = .05;

    function xR(II) {
      var RI;
      let {
        selected: sI,
        layout: QI,
        actionButtons: TI,
        keyNames: eI,
        overlaps: gI,
        scaleCaps: lI,
        joystickFixed: AI,
        onScale: cI,
        onHidden: zI,
        onReset: JI,
        locked: qI,
        lockable: XI,
        onLocked: wI,
        extra: EI
      } = II;
      const {
        t: kI
      } = (0, WI.H)(), bI = sI ? LI.i[sI] : null, SI = null !== sI && qI.has(sI), HI = sI ? (0, vI.I)(QI.hudElements, sI)[2] : 1, pI = null !== (RI = sI && lI[sI]) && void 0 !== RI ? RI : vI.i, KI = II => {
        sI && cI(sI, Math.min(pI, Math.round(100 * (HI + .1 * II)) / 100))
      };
      return (0, xI.jsxs)(xI.Fragment, {
        children: [(0, xI.jsxs)("div", {
          className: MI()("HudQuickName SmallTextBold", {
            Overlap: gI.length > 0
          }),
          children: [gI.length > 0 && (0, xI.jsx)(ZI.b, {
            name: "triangle-exclamation"
          }), bI ? (0, LI.v)(bI.id, TI, kI, eI) : kI("hudLayout:fullScreenHint"), gI.length > 0 && (0, xI.jsx)("span", {
            className: "HudQuickOverlap",
            children: kI("hudLayout:overlapsShort", {
              names: (0, LI.u)(gI, TI, kI, eI)
            })
          })]
        }), (null === bI || void 0 === bI ? void 0 : bI.scale) && (0, xI.jsxs)("div", {
          className: "HudQuickSize",
          children: [(0, xI.jsx)(OI.V, {
            disabled: SI || HI <= vI.m,
            ariaLabel: kI("hudLayout:smaller"),
            onClick: () => {
              KI(-1)
            },
            children: (0, xI.jsx)(ZI.b, {
              name: "minus"
            })
          }), (0, xI.jsx)("span", {
            className: "HudQuickSizeValue",
            children: `${Math.round(100*HI)}%`
          }), (0, xI.jsx)(OI.V, {
            disabled: SI || HI >= pI,
            ariaLabel: kI("hudLayout:larger"),
            onClick: () => {
              KI(1)
            },
            children: (0, xI.jsx)(ZI.b, {
              name: "plus"
            })
          })]
        }), (bI || EI) && (0, xI.jsxs)("div", {
          className: "HudQuickActions",
          children: [bI && (0, xI.jsxs)(xI.Fragment, {
            children: [(0, xI.jsx)(mI, {
              id: bI.id,
              actionButtons: TI,
              keyNames: eI,
              locked: SI,
              lockable: XI(bI.id),
              onLocked: wI
            }), (0, xI.jsx)(FI, {
              id: bI.id,
              elements: QI.hudElements,
              actionButtons: TI,
              keyNames: eI,
              onHidden: zI
            }), (0, xI.jsx)(iI, {
              id: bI.id,
              elements: QI.hudElements,
              actionButtons: TI,
              keyNames: eI,
              locked: SI,
              onReset: JI
            }), fI(bI.id, AI) && (0, xI.jsx)(YI, {})]
          }), EI]
        })]
      })
    }
    var SR = sI(1379),
      HR = sI(5889);
    const pR = "HudPreviewDoc",
      vR = {
        hotbar: "TouchHotbar",
        keysAbove: "TouchHotbarKeysAbove",
        hasShop: "TouchHotbarHasShop",
        hasBag: "TouchHotbarHasBag"
      },
      KR = new Set([pR, ...Object.values(vR)]),
      rR = new Set(vI.E.map(yI.C)),
      dR = new Set(yI.g),
      jR = 'style, link[rel="stylesheet"]';

    function nR(II, RI, sI, WI) {
      const QI = new Map,
        TI = new Set,
        eI = new URL(II.baseURI).origin,
        gI = RI => {
          var sI;
          if ("LINK" !== RI.nodeName) return !0;
          const WI = null === (sI = RI.getAttribute("href")) || void 0 === sI ? void 0 : sI.trim();
          if (!WI) return !1;
          try {
            return new URL(WI, II.baseURI).origin === eI
          } catch {
            return !1
          }
        };
      let MI = null;
      const OI = () => {
          MI !== (0 === TI.size) && (MI = 0 === TI.size, null === WI || void 0 === WI || WI(MI))
        },
        lI = II => {
          const RI = II.cloneNode(!0);
          if ("LINK" === RI.tagName) {
            TI.add(RI);
            const II = () => {
              TI.delete(RI), OI()
            };
            RI.addEventListener("load", II), RI.addEventListener("error", II), sI && RI.addEventListener("load", sI)
          }
          return RI
        },
        AI = () => {
          const WI = function(II) {
              const RI = [...II.body.children].filter((II => II.matches(jR)));
              return [...II.head.querySelectorAll(jR), ...RI]
            }(II).filter(gI),
            eI = new Set(WI);
          for (const [II, RI] of QI) eI.has(II) || (RI.remove(), QI.delete(II), TI.delete(RI));
          let MI = null;
          for (let II = WI.length - 1; II >= 0; II--) {
            const TI = WI[II];
            let eI = QI.get(TI);
            eI ? "STYLE" === TI.tagName && eI.textContent !== TI.textContent && (eI.textContent = TI.textContent, null === sI || void 0 === sI || sI()) : (eI = lI(TI), QI.set(TI, eI), RI.head.insertBefore(eI, MI)), MI = eI
          }
          OI()
        };
      AI();
      const cI = new MutationObserver(AI);
      return cI.observe(II.head, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), cI.observe(II.body, {
        childList: !0
      }), () => {
        cI.disconnect()
      }
    }

    function ZR(II, RI, sI) {
      let {
        keysAbove: WI
      } = sI;
      const QI = [...II.documentElement.classList].filter((II => !KR.has(II) && !dR.has(II))),
        TI = [...RI.documentElement.classList].filter((II => dR.has(II))),
        eI = [pR, vR.hotbar, vR.hasShop, vR.hasBag];
      WI && eI.push(vR.keysAbove), RI.documentElement.className = [...QI, ...eI, ...TI].join(" ")
    }
    const LR = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"];

    function CR(II, RI, sI, WI, QI) {
      const TI = (0, vI.F)(sI, WI, "joystick"),
        eI = (0, yI.G)((0, yI.V)(sI, WI, QI), WI),
        gI = eI.classes.filter((II => !rR.has(II))),
        MI = RI.documentElement,
        OI = sI.hudLayouts[WI].hudSafe,
        lI = (0, yI.N)(OI, window.innerWidth, window.innerHeight, FR(), OI ? (0, yI.Z)(RI) : 0);
      (0, yI._)({
        ...eI,
        classes: gI
      }, {
        vars: MI,
        safe: MI,
        classes: MI
      }), MI.style.setProperty("--preview-joystick-shift-left", `${lI[3]}px`), MI.style.setProperty("--preview-joystick-shift-bottom", `${lI[2]}px`), MI.style.setProperty("--preview-joystick-scale", String(TI[2])), (0, HR.f)(MI, RI, sI, WI);
      for (const AI of LR) MI.style.setProperty(AI, II.documentElement.style.getPropertyValue(AI) || "0px")
    }

    function FR() {
      return (0, yI.U)(lI.b.get("notchSize"), window.innerWidth, window.innerHeight)
    }

    function iR(II) {
      return (0, yI.v)(FR(), (0, yI.Z)(II))
    }

    function mR(II, RI, sI) {
      const WI = II.documentElement.style,
        QI = (0, yI.Q)(RI),
        TI = WI.getPropertyValue(QI);
      try {
        return sI((II => {
          WI.setProperty(QI, String(II))
        }))
      } finally {
        "" === TI ? WI.removeProperty(QI) : WI.setProperty(QI, TI)
      }
    }

    function VR(II, RI) {
      const [sI, WI] = mR(II, "hotbar", (RI => {
        const sI = sI => {
          var WI, QI;
          return RI(sI), null !== (WI = null === (QI = II.querySelector(".HotBarGameItemsContainer")) || void 0 === QI ? void 0 : QI.getBoundingClientRect().width) && void 0 !== WI ? WI : 0
        };
        return [sI(1), sI(vI.i)]
      }));
      return sI <= 0 ? vI.i : Math.min(vI.i, Math.max(1, Math.floor(WI / sI / RI + 1e-6) * RI))
    }
    const DR = 3,
      BR = .5,
      tR = II => II.right - II.left;
    const fR = (II, RI) => Math.abs((0, aI.e)(II).x - (0, aI.e)(RI).x) + Math.abs((0, aI.e)(II).y - (0, aI.e)(RI).y) + Math.abs(tR(II) - tR(RI));

    function YR(II, RI, sI, WI, QI) {
      let {
        canKeep: TI = () => !0,
        passes: eI = DR,
        before: gI
      } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
      const MI = RI.hudLayouts[sI].hudLocked.filter(TI);
      if (0 === MI.length) return RI;
      const OI = [...LI.e].filter((WI => !MI.includes(WI) && (0, vI.F)(II, sI, WI).join() === (0, vI.F)(RI, sI, WI).join())),
        lI = II => {
          const RI = (0, aI.W)(OI.flatMap((RI => II[RI] ? [II[RI]] : [])));
          return {
            ...II,
            cluster: null !== RI && void 0 !== RI ? RI : void 0
          }
        };
      let AI = null;
      const cI = II => {
          AI = II;
          const RI = QI(II);
          return RI && {
            ...RI,
            boxes: lI(RI.boxes)
          }
        },
        zI = gI ? {
          ...gI,
          boxes: lI(gI.boxes)
        } : cI(II),
        JI = zI && cI(RI);
      if (!zI || !JI) return RI;
      const qI = zI.boxes;
      let XI = JI.boxes;
      const wI = zI.keysAbove !== JI.keysAbove,
        EI = wI || Boolean(zI.shopAlone) !== Boolean(JI.shopAlone),
        kI = new Set(MI.filter((II => !(0, LI.x)(II) || !("bag" === II ? wI : EI))));
      let bI = RI;
      for (let HI = 0; HI < eI && kI.size > 0; HI++) {
        var xI, SI;
        const II = new Map;
        for (const RI of kI) {
          const QI = qI[RI],
            TI = XI[RI],
            eI = QI && TI ? UR(RI, (0, vI.F)(bI, sI, RI), QI, TI, WI) : null;
          eI ? II.set(RI, eI) : kI.delete(RI)
        }
        if (0 === II.size) break;
        let QI = bI;
        for (const [RI, WI] of II) QI = (0, vI.rb)(QI, sI, RI, WI);
        const TI = null === (xI = cI(QI)) || void 0 === xI ? void 0 : xI.boxes;
        if (!TI) return RI;
        let eI = bI;
        for (const [RI, WI] of II) {
          const II = TI[RI];
          II && fR(qI[RI], II) < fR(qI[RI], XI[RI]) - BR ? eI = (0, vI.rb)(eI, sI, RI, WI) : kI.delete(RI)
        }
        if (eI === bI) break;
        const gI = [...II.keys()].every((II => kI.has(II)));
        bI = gI ? QI : eI;
        const MI = gI ? TI : null === (SI = cI(bI)) || void 0 === SI ? void 0 : SI.boxes;
        if (!MI) return RI;
        XI = MI
      }
      return AI !== bI && QI(bI), bI
    }

    function UR(II, RI, sI, WI, QI) {
      let [TI, eI, gI] = RI;
      const MI = vI.A[II],
        OI = {};
      MI.scale && tR(WI) > 0 && Math.abs(tR(sI) - tR(WI)) > BR && (OI.scale = Math.max(vI.m, Math.min(vI.i, gI * tR(sI) / tR(WI))));
      const lI = (0, aI.e)(sI).x - (0, aI.e)(WI).x,
        AI = (0, aI.e)(sI).y - (0, aI.e)(WI).y;
      return MI.move && (Math.abs(lI) > BR || Math.abs(AI) > BR) && (OI.dx = TI + lI / QI.width, OI.dy = eI + AI / QI.height), void 0 === OI.scale && void 0 === OI.dx ? null : OI
    }
    let GR = 0;

    function uR() {
      return GR > 0
    }
    const NR = II => 0 === II.dx && 0 === II.dy,
      aR = .001,
      oR = II => Math.abs(II.dx) >= 5e-4 || Math.abs(II.dy) >= 5e-4 ? II : {
        dx: II.dx,
        dy: II.dy < 0 ? -.001 : aR
      };

    function PR(II) {
      let {
        preview: RI,
        stageRef: sI,
        ringRef: WI,
        centreLineRef: TI,
        snapCentre: eI,
        ready: gI,
        measure: MI,
        k: OI,
        viewport: lI,
        boxes: AI,
        pieces: cI,
        selected: zI,
        insets: JI,
        layout: qI,
        canMove: XI,
        onSelect: wI,
        onMove: EI
      } = II;
      const kI = (0, QI.useRef)(null),
        bI = (0, QI.useCallback)((() => null !== kI.current), []),
        xI = (II, RI) => {
          if (!RI) return null;
          const sI = (0, aI.e)(II.origin),
            WI = (0, aI.e)(RI),
            QI = (II.to.dx - II.from.dx) * lI.width,
            TI = (II.to.dy - II.from.dy) * lI.height,
            eI = RI.right - RI.left,
            gI = RI.bottom - RI.top;
          return {
            skew: {
              x: WI.x - sI.x - QI,
              y: WI.y - sI.y - TI
            },
            box: {
              left: sI.x - eI / 2,
              top: sI.y - gI / 2,
              right: sI.x + eI / 2,
              bottom: sI.y + gI / 2
            }
          }
        },
        SI = (II, sI) => {
          var QI;
          const eI = kI.current;
          if (!eI || eI.pointerId !== II.pointerId) return;
          kI.current = null, null === (QI = TI.current) || void 0 === QI || QI.classList.remove("Shown", "Snapped");
          const gI = WI.current;
          if (gI && null !== eI.ringStyle && gI.setAttribute("style", eI.ringStyle), sI && eI.moved) {
            const II = NR(eI.to) ? null : MI(eI.id),
              RI = II ? (0, aI.U)(II, (0, aI.Q)(lI.width, lI.height, JI)) : {
                x: 0,
                y: 0
              },
              sI = {
                dx: eI.to.dx + RI.x / lI.width,
                dy: eI.to.dy + RI.y / lI.height
              },
              WI = NR(eI.to) ? sI : oR(sI);
            EI(eI.id, WI.dx, WI.dy)
          } else RI(eI.id, null), sI && eI.tapPick && wI(eI.tapPick)
        };
      return {
        busy: bI,
        handlers: {
          onPointerDown: II => {
            var RI;
            if (!gI || kI.current || !II.target.closest(".HudPreviewHandle")) return;
            const WI = sI.current.getBoundingClientRect(),
              QI = {
                x: (II.clientX - WI.left) / OI,
                y: (II.clientY - WI.top) / OI
              },
              TI = (0, aI.K)(QI, cI, 40 / OI),
              eI = null !== zI ? LI.o.get(zI) : void 0,
              MI = void 0 !== eI && null !== (0, aI.K)(QI, cI.filter((II => {
                let {
                  id: RI
                } = II;
                return eI.has(RI)
              })), 40 / OI),
              lI = "menu" === zI && void 0 !== AI.menu && (0, aI.i)(AI.menu, QI) && ("menu" === TI || null !== TI && (0, PI.F)(TI, qI.hudElements[TI])),
              JI = MI ? zI : lI ? "menu" : null,
              EI = null !== JI,
              bI = null !== JI && void 0 !== JI ? JI : TI;
            if (!bI) return;
            if (function(II) {
                GR++;
                const RI = sI => {
                  sI.pointerId === II && (GR = Math.max(0, GR - 1), window.removeEventListener("pointerup", RI, !0), window.removeEventListener("pointercancel", RI, !0))
                };
                window.addEventListener("pointerup", RI, !0), window.addEventListener("pointercancel", RI, !0)
              }(II.pointerId), !XI(bI)) return void wI(EI && TI ? TI : bI);
            wI(bI);
            const [xI, SI] = null !== (RI = qI.hudElements[bI]) && void 0 !== RI ? RI : [0, 0], HI = {
              dx: xI,
              dy: SI
            }, pI = {
              skew: {
                x: 0,
                y: 0
              },
              box: AI[bI]
            };
            kI.current = {
              id: bI,
              pointerId: II.pointerId,
              startX: II.clientX,
              startY: II.clientY,
              origin: AI[bI],
              from: HI,
              to: HI,
              moved: !1,
              home: NR(HI) ? {
                centre: (0, aI.e)(AI[bI]),
                anchor: pI
              } : null,
              away: NR(HI) ? null : pI,
              anchor: pI,
              ringStyle: null,
              tapPick: EI ? TI : null
            }, II.currentTarget.setPointerCapture(II.pointerId)
          },
          onPointerMove: II => {
            const sI = kI.current;
            if (!sI || sI.pointerId !== II.pointerId) return;
            const QI = II.clientX - sI.startX,
              gI = II.clientY - sI.startY;
            if (!sI.moved && Math.hypot(QI, gI) < 5) return;
            const AI = !sI.moved;
            var cI, zI;
            (sI.moved = !0, AI) && (sI.ringStyle = null !== (cI = null === (zI = WI.current) || void 0 === zI ? void 0 : zI.getAttribute("style")) && void 0 !== cI ? cI : null);
            const qI = (0, aI.Q)(lI.width, lI.height, JI);
            if (!sI.home) {
              var XI;
              sI.to = {
                dx: 0,
                dy: 0
              }, RI(sI.id, sI.to);
              const II = MI(sI.id),
                WI = null !== (XI = xI(sI, II)) && void 0 !== XI ? XI : {
                  skew: {
                    x: 0,
                    y: 0
                  },
                  box: sI.origin
                },
                QI = (0, aI.e)(sI.origin);
              sI.home = {
                centre: II ? (0, aI.e)(II) : {
                  x: QI.x - sI.from.dx * lI.width,
                  y: QI.y - sI.from.dy * lI.height
                },
                anchor: WI
              }
            }
            const wI = sI.home;
            let EI = !1;
            const bI = II => {
                EI = !1;
                let WI = (0, aI.u)(II.box, QI / OI, gI / OI, qI);
                const TI = lI.width / 2;
                if (eI && Math.abs((0, aI.e)(sI.origin).x + WI.x - TI) <= 8 / OI) {
                  const RI = TI - (0, aI.e)(sI.origin).x,
                    QI = (0, aI.u)(II.box, RI, WI.y, qI);
                  EI = Math.abs(QI.x - RI) < .01, EI && (WI = QI)
                }
                const MI = (0, aI.G)(sI.from, WI.x - II.skew.x, WI.y - II.skew.y, lI.width, lI.height);
                sI.to = oR(MI), sI.anchor = II, RI(sI.id, sI.to)
              },
              SI = (0, aI.u)(wI.anchor.box, QI / OI, gI / OI, qI),
              HI = TI.current,
              pI = (0, aI.e)(sI.origin),
              KI = ((0, vI.T)(sI.id) ? 20 : 6) / OI;
            if (Math.abs(pI.x + SI.x - wI.centre.x) <= KI && Math.abs(pI.y + SI.y - wI.centre.y) <= KI) sI.to = {
              dx: 0,
              dy: 0
            }, sI.anchor = wI.anchor, EI = eI && Math.abs(wI.centre.x - lI.width / 2) < 1, RI(sI.id, sI.to);
            else if (sI.away) bI(sI.away);
            else {
              var rI;
              bI(wI.anchor), sI.away = null !== (rI = xI(sI, MI(sI.id))) && void 0 !== rI ? rI : wI.anchor, bI(sI.away)
            }
            null === HI || void 0 === HI || HI.classList.add("Shown"), null === HI || void 0 === HI || HI.classList.toggle("Snapped", EI), (II => {
              const RI = WI.current;
              if (RI) {
                const {
                  skew: sI,
                  box: WI
                } = II.anchor;
                RI.style.left = WI.left * OI + "px", RI.style.top = WI.top * OI + "px", RI.style.width = (WI.right - WI.left) * OI + "px", RI.style.height = (WI.bottom - WI.top) * OI + "px", RI.style.translate = `${((II.to.dx-II.from.dx)*lI.width+sI.x)*OI}px ${((II.to.dy-II.from.dy)*lI.height+sI.y)*OI}px`
              }
            })(sI)
          },
          onPointerUp: II => {
            SI(II, !0)
          },
          onPointerCancel: II => {
            SI(II, !1)
          }
        }
      }
    }
    var yR = sI(10911);

    function hR(II, RI) {
      return Object.keys(II).filter((II => II !== RI)).map((RI => II[RI]))
    }

    function Is(II) {
      return II.map((II => {
        let {
          id: RI,
          box: sI
        } = II;
        return `${RI}:${sI.left},${sI.top},${sI.right},${sI.bottom}`
      })).join(";")
    }

    function Rs(II) {
      const RI = [],
        sI = RI => (0, vI.T)(RI) && !II.documentElement.classList.contains((0, yI.K)(RI));
      for (const gI of II.querySelectorAll(`[${LI.h}]`)) {
        const II = sI(gI.getAttribute(LI.h)) ? gI.querySelector(".ScaleOnHover") : null,
          WI = (null !== II && void 0 !== II ? II : gI).getBoundingClientRect();
        (WI.width > 0 || WI.height > 0) && RI.push({
          id: gI.getAttribute(LI.h),
          box: (0, aI.k)(WI)
        })
      }
      const WI = II => (0, aI.W)(RI.filter((RI => {
          let {
            id: sI
          } = RI;
          return II(sI)
        })).map((II => {
          let {
            box: RI
          } = II;
          return RI
        }))),
        QI = {};
      for (const gI of new Set(RI.map((II => II.id)))) QI[gI] = WI((II => II === gI));
      for (const [gI, MI] of LI.o) {
        const II = WI((II => MI.has(II)));
        II && (QI[gI] = II)
      }
      const TI = II.querySelector(".TouchInventoryKeys"),
        eI = TI ? (0, aI.k)(TI.getBoundingClientRect()) : null;
      return {
        boxes: QI,
        pieces: RI,
        pairHome: eI
      }
    }

    function ss(II, RI, sI) {
      const WI = RI.right - RI.left,
        QI = RI.bottom - RI.top;
      return mR(II, "cluster", (RI => {
        const TI = sI => {
            RI(sI);
            const WI = [...II.querySelectorAll(`[${LI.h}]:not(.HudPreviewGhost)`)].filter((II => LI.e.has(II.getAttribute(LI.h)))).map((II => (0, aI.k)(II.getBoundingClientRect()))),
              QI = (0, aI.W)(WI);
            return QI ? {
              w: QI.right - QI.left,
              h: QI.bottom - QI.top
            } : null
          },
          eI = II => !II || II.w <= WI && II.h <= QI,
          gI = TI(1),
          MI = TI(vI.i);
        if (!gI || eI(MI)) return vI.i;
        const OI = (II, RI, sI) => RI > II ? 1 + (sI - II) * (vI.i - 1) / (RI - II) : vI.i;
        let lI = Math.floor(Math.min(vI.i, OI(gI.w, MI.w, WI), OI(gI.h, MI.h, QI)) / sI + 1e-6) * sI;
        for (; lI > 1 && !eI(TI(lI));) lI = Math.round(100 * (lI - sI)) / 100;
        return Math.max(1, lI)
      }))
    }

    function Ws(II) {
      ZR(document, II, {
        keysAbove: !1
      });
      const RI = parseFloat(getComputedStyle(II.documentElement).getPropertyValue("--touch-hotbar-ends-spare")),
        sI = Number.isFinite(RI) && RI < 0;
      return ZR(document, II, {
        keysAbove: sI
      }), (0, yR.e)(II), sI
    }

    function Qs(II) {
      const RI = II.querySelector(".TouchInventoryKey.ShopKey");
      return null !== RI && "1" === getComputedStyle(RI).getPropertyValue("--touch-shop-above").trim()
    }

    function Ts(II, RI) {
      let {
        layout: sI,
        orientation: WI,
        viewport: TI,
        replicaKey: eI,
        joystickFixed: gI,
        busy: MI
      } = RI;
      const [OI, lI] = (0, QI.useState)(null), [AI, cI] = (0, QI.useState)({
        boxes: {},
        pieces: []
      }), [zI, JI] = (0, QI.useState)({
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }), [qI, XI] = (0, QI.useState)(!1), [wI, EI] = (0, QI.useState)(!1), [kI, bI] = (0, QI.useState)(!1), xI = (0, QI.useCallback)((II => {
        EI(II), II && bI(!0)
      }), []), SI = sI.hudLayouts[WI].hudSafe;
      (0, QI.useLayoutEffect)((() => {
        const RI = II.current.contentDocument;
        RI.open(), RI.write("<!DOCTYPE html><html><head></head><body></body></html>"), RI.close(), lI(RI)
      }), [II]);
      const HI = (0, QI.useCallback)((() => {
          OI && ((0, PI.J)(OI), cI(Rs(OI)), JI(function(II, RI) {
            const sI = iR(II),
              [WI, QI, TI, eI] = RI ? (0, yI.y)(RI, window.innerWidth, window.innerHeight, sI) : sI;
            return {
              top: WI,
              right: QI,
              bottom: TI,
              left: eI
            }
          }(OI, SI)))
        }), [OI, SI]),
        pI = (0, QI.useCallback)((() => {
          OI && XI(Ws(OI))
        }), [OI]),
        vI = (0, QI.useRef)((() => {}));
      return vI.current = () => {
        pI(), MI() || HI()
      }, (0, QI.useLayoutEffect)((() => {
        if (OI) return nR(document, OI, (() => {
          vI.current()
        }), xI)
      }), [OI, xI]), (0, QI.useLayoutEffect)(pI, [pI, TI]), (0, QI.useLayoutEffect)((() => {
        OI && (ZR(document, OI, {
          keysAbove: qI
        }), CR(document, OI, sI, WI, gI), pI(), HI())
      }), [OI, sI, WI, qI, eI, gI, TI, HI, pI]), (0, QI.useEffect)((() => {
        var II;
        if (!OI) return;
        const RI = new ResizeObserver((() => {
          MI() || HI()
        }));
        for (const sI of OI.querySelectorAll(`[${LI.h}]`)) RI.observe(sI);
        return null === (II = OI.fonts) || void 0 === II || II.ready.then(HI), () => {
          RI.disconnect()
        }
      }), [OI, HI, MI, eI]), {
        doc: OI,
        boxes: AI.boxes,
        pieces: AI.pieces,
        insets: zI,
        keysAbove: qI,
        ready: wI,
        settled: kI
      }
    }
    const es = ["Above", "Below", "Left", "Right"];

    function gs(II, RI, sI, WI, QI) {
      const TI = sI[II],
        eI = (TI.left + TI.right) / 2,
        gI = (TI.top + TI.bottom) / 2,
        MI = (7.5 * RI.length + 14) / WI,
        OI = 18 / WI,
        lI = {
          Above: {
            left: eI - MI / 2,
            top: TI.top - OI,
            right: eI + MI / 2,
            bottom: TI.top
          },
          Below: {
            left: eI - MI / 2,
            top: TI.bottom,
            right: eI + MI / 2,
            bottom: TI.bottom + OI
          },
          Left: {
            left: TI.left - MI,
            top: gI - OI / 2,
            right: TI.left,
            bottom: gI + OI / 2
          },
          Right: {
            left: TI.right,
            top: gI - OI / 2,
            right: TI.right + MI,
            bottom: gI + OI / 2
          }
        },
        AI = hR(sI, II),
        cI = {
          left: 0,
          top: 0,
          right: QI.width,
          bottom: QI.height
        };
      return es[(0, aI.C)(es.map((II => lI[II])), AI, {
        bounds: cI
      })]
    }

    function Ms() {
      const [II, RI] = (0, uI.c)();
      return (0, QI.useMemo)((() => ({
        width: II,
        height: RI
      })), [II, RI])
    }

    function Os(II) {
      var RI;
      const {
        layout: sI,
        orientation: TI,
        selected: eI,
        onSelect: gI,
        onMove: OI,
        canMove: lI,
        actionButtons: AI,
        joystickFixed: cI,
        presence: zI,
        keyNames: qI,
        maxHeight: XI,
        fill: wI = !1,
        apiRef: EI
      } = II, {
        t: kI
      } = (0, WI.H)(), bI = Ms(), SI = (null !== (RI = (0, JI.f)("maxAuraLevel")) && void 0 !== RI ? RI : 0) > 0, HI = sI.hudLayouts[TI], pI = (0, QI.useRef)(null), KI = (0, QI.useRef)(null), rI = (0, QI.useRef)(null), dI = (0, QI.useRef)(null), jI = (0, QI.useRef)(null), nI = (0, QI.useRef)(null), CI = (0, NI.b)(pI).width, FI = wI ? 1 : CI > 0 ? (0, aI.N)(CI, bI.width, bI.height, XI) : 0, iI = (0, QI.useRef)((() => !1)), mI = (0, QI.useCallback)((() => iI.current()), []), VI = `${AI}:${cI}:${SI}`, {
        doc: DI,
        boxes: BI,
        pieces: tI,
        insets: fI,
        keysAbove: YI,
        ready: GI,
        settled: uI
      } = Ts(rI, {
        layout: sI,
        orientation: TI,
        viewport: bI,
        replicaKey: VI,
        joystickFixed: cI,
        busy: mI
      }), hI = (0, QI.useCallback)((II => {
        DI && CR(document, DI, II, TI, cI)
      }), [DI, TI, cI]), IR = (0, QI.useCallback)((II => {
        if (!DI || !uI) return null;
        hI(II);
        const RI = Ws(DI),
          sI = function(II, RI) {
            let {
              boxes: sI,
              pieces: WI,
              pairHome: QI
            } = II;
            const TI = WI.find((II => LI.l.has(II.id)));
            if (!TI || !QI) return sI;
            const eI = (0, aI.e)(QI),
              gI = RI(TI.id),
              MI = tR(TI.box) / gI / 2,
              OI = (TI.box.bottom - TI.box.top) / gI / 2;
            return {
              ...sI,
              inventory: {
                left: eI.x - MI,
                top: eI.y - OI,
                right: eI.x + MI,
                bottom: eI.y + OI
              }
            }
          }(Rs(DI), (RI => (0, vI.F)(II, TI, RI)[2]));
        return {
          boxes: sI,
          keysAbove: RI,
          shopAlone: Qs(DI)
        }
      }), [DI, uI, hI, TI]), RR = (0, QI.useRef)(null), sR = (0, QI.useRef)(null), WR = (0, QI.useRef)(sI);
      WR.current = sI;
      const QR = (0, QI.useCallback)((() => {
        null !== RR.current && (cancelAnimationFrame(RR.current), RR.current = null)
      }), []);
      (0, QI.useEffect)((() => QR), [sI, QR]);
      const TR = (0, QI.useRef)(-1 / 0),
        {
          lockable: eR
        } = II,
        gR = (0, QI.useCallback)((II => {
          if (hI(II), TR.current = performance.now(), !uI || 0 === sI.hudLayouts[TI].hudLocked.length) return;
          const RI = sI;
          QR(), RR.current = requestAnimationFrame((() => {
            var sI;
            if (RR.current = null, WR.current !== RI) return;
            const WI = (null === (sI = sR.current) || void 0 === sI ? void 0 : sI.from) === RI ? sR.current.measured : IR(RI);
            WI && (sR.current = {
              from: RI,
              measured: WI
            }), hI(WI ? YR(RI, II, TI, bI, IR, {
              canKeep: eR,
              passes: 1,
              before: WI
            }) : II)
          }))
        }), [hI, uI, sI, TI, bI, IR, eR, QR]),
        MR = PR({
          preview: (II, RI) => {
            RI ? gR((0, vI.rb)(sI, TI, II, RI)) : (QR(), hI(sI))
          },
          stageRef: KI,
          ringRef: dI,
          centreLineRef: jI,
          snapCentre: sI.hudSnapCentre,
          ready: uI,
          measure: II => {
            const RI = DI && GI ? Rs(DI).boxes[II] : void 0;
            return RI && (0, aI.o)(RI, bI.width, bI.height) ? RI : null
          },
          k: FI,
          viewport: bI,
          boxes: BI,
          pieces: tI,
          selected: eI,
          insets: fI,
          layout: HI,
          canMove: lI,
          onSelect: gI,
          onMove: (II, RI, sI) => {
            QR(), OI(II, RI, sI)
          }
        });
      (0, QI.useLayoutEffect)((() => {
        iI.current = MR.busy
      }), [MR.busy]);
      const OR = (0, QI.useRef)([]),
        lR = (0, QI.useRef)(HI.hudElements);
      (0, QI.useEffect)((() => {
        for (const QI of Object.keys(HI.hudElements)) {
          var II, RI, sI, WI;
          (null !== (II = null === (RI = HI.hudElements[QI]) || void 0 === RI ? void 0 : RI[2]) && void 0 !== II ? II : 1) > (null !== (sI = null === (WI = lR.current[QI]) || void 0 === WI ? void 0 : WI[2]) && void 0 !== sI ? sI : 1) && lI(QI) && !(0, PI.F)(QI, HI.hudElements[QI]) && OR.current.push(...(0, LI.E)(QI, YI, lI))
        }
        lR.current = HI.hudElements
      }), [HI.hudElements, lI, YI]), (0, QI.useEffect)((() => {
        if (!GI) return;
        const II = (0, aI.Q)(bI.width, bI.height, fI);
        for (const sI of (0, LI.A)(OR.current.splice(0), BI, II, lI)) {
          const WI = BI[sI];
          if (!WI || MR.busy() || !(0, aI.o)(WI, bI.width, bI.height)) continue;
          const QI = (0, aI.U)(WI, II);
          if (0 !== QI.x || 0 !== QI.y) {
            var RI;
            const [II, WI] = null !== (RI = HI.hudElements[sI]) && void 0 !== RI ? RI : [0, 0];
            OI(sI, II + QI.x / bI.width, WI + QI.y / bI.height)
          }
        }
      }), [BI, GI]), (0, QI.useImperativeHandle)(EI, (() => ({
        setScale: (II, RI) => {
          gR((0, vI.rb)(sI, TI, II, {
            scale: RI
          }))
        },
        setKeyStyle: II => {
          hI({
            ...sI,
            ...II
          })
        },
        keepLocks: (II, RI) => (QR(), YR(II, RI, TI, bI, IR, {
          canKeep: eR
        })),
        setSafe: II => {
          const RI = (0, yI.y)(II, bI.width, bI.height, iR(null !== DI && void 0 !== DI ? DI : document));
          gR((0, vI.xb)(sI, TI, II)), nI.current && (nI.current.style.inset = RI.map((II => II * FI + "px")).join(" "))
        }
      })), [hI, gR, IR, QR, eR, DI, sI, TI, bI, FI]);
      const AR = (0, vI.u)(HI.hudElements),
        cR = eI ? BI[eI] : void 0,
        zR = eI ? (0, LI.v)(eI, AI, kI, qI) : "",
        JR = (0, SR.e)(bI.width, bI.height),
        qR = eI ? (0, oI.h)(eI, tI, HI, JR) : [],
        XR = new Set((0, PI.x)(HI.hudElements)),
        wR = (0, PI.R)(HI, (0, PI.Q)(zI.rowIcons)).state,
        kR = qR.join(),
        xR = (0, QI.useRef)(II.onReady);
      xR.current = II.onReady, (0, QI.useEffect)((() => {
        var II;
        null === (II = xR.current) || void 0 === II || II.call(xR, uI)
      }), [uI]);
      const HR = (0, QI.useRef)(II.onMeasured);
      (0, QI.useLayoutEffect)((() => {
        HR.current = II.onMeasured
      }));
      const pR = (0, QI.useRef)({
          layout: null,
          input: "",
          caps: {}
        }),
        vR = [Is(tI), bI.width, bI.height, fI.top, fI.right, fI.bottom, fI.left, GI, VI].join("|");
      (0, QI.useEffect)((() => {
        const II = kR ? kR.split(",") : [],
          RI = () => {
            var RI;
            null === (RI = HR.current) || void 0 === RI || RI.call(HR, BI, II, pR.current.caps)
          };
        let sI;
        const WI = () => {
          const II = WR.current;
          if (!DI || II === pR.current.layout && vR === pR.current.input) return !1;
          const QI = TR.current + 250 - performance.now();
          return II === pR.current.layout && (QI > 0 || mI()) ? (sI = setTimeout((() => {
            WI() && RI()
          }), Math.max(QI, 62.5)), !1) : (pR.current = {
            layout: II,
            input: vR,
            caps: {
              hotbar: VR(DI, bR),
              cluster: ss(DI, (0, aI.Q)(bI.width, bI.height, fI), bR)
            }
          }, !0)
        };
        return WI(), RI(), () => {
          clearTimeout(sI)
        }
      }), [BI, kR, DI, bI, fI, vR, mI]);
      const KR = II => ({
        left: II.left * FI,
        top: II.top * FI,
        width: (II.right - II.left) * FI,
        height: (II.bottom - II.top) * FI
      });
      return (0, xI.jsx)("div", {
        ref: pI,
        className: MI()("HudPreviewBox", {
          Fill: wI
        }),
        style: {
          height: bI.height * FI
        },
        children: (0, xI.jsxs)("div", {
          ref: KI,
          className: "HudPreviewStage",
          style: {
            width: bI.width * FI,
            height: bI.height * FI
          },
          children: [(0, xI.jsx)("iframe", {
            ref: rI,
            className: "HudPreviewFrame",
            title: kI("hudLayout:preview"),
            "aria-hidden": !0,
            tabIndex: -1,
            style: {
              width: bI.width,
              height: bI.height,
              transform: `scale(${FI})`
            }
          }), DI && (0, UI.createPortal)((0, xI.jsx)(ER, {
            presence: zI,
            portraitPhone: JR,
            hidden: AR,
            actionButtons: AI,
            joystickFixed: cI,
            keysAbove: YI,
            auraBar: SI,
            trayState: wR,
            moved: XR
          }), DI.body), (0, xI.jsxs)("div", {
            className: "HudPreviewOverlay",
            ...MR.handlers,
            children: [(0, xI.jsx)("div", {
              ref: nI,
              className: "HudPreviewSafeZone",
              style: {
                top: fI.top * FI,
                right: fI.right * FI,
                bottom: fI.bottom * FI,
                left: fI.left * FI
              }
            }), tI.map(((II, RI) => {
              let {
                id: sI,
                box: WI
              } = II;
              return (0, xI.jsx)("div", {
                className: "HudPreviewHandle",
                style: KR((0, aI.y)(WI, 40 / FI))
              }, `${sI}:${RI}`)
            })), HI.hudLocked.map((II => {
              const RI = BI[II];
              return RI && (0, xI.jsx)("span", {
                className: "HudPreviewLockBadge",
                style: {
                  left: RI.right * FI,
                  top: RI.top * FI
                },
                children: (0, xI.jsx)(ZI.b, {
                  name: "lock"
                })
              }, II)
            })), (0, xI.jsx)("div", {
              ref: jI,
              className: "HudPreviewCentreLine",
              style: {
                left: bI.width / 2 * FI
              }
            }), eI && cR && (0, xI.jsx)("div", {
              ref: dI,
              className: MI()("HudPreviewRing", {
                Fixed: !lI(eI),
                Overlap: qR.length > 0
              }),
              style: KR(cR),
              children: (0, xI.jsx)("span", {
                className: MI()("HudPreviewRingLabel", gs(eI, zR, BI, FI, bI)),
                children: zR
              })
            })]
          })]
        })
      })
    }
    var ls = sI(10920);
    const As = "hudFullScreen";

    function cs(II) {
      let {
        onScale: RI,
        onHidden: sI,
        onReset: TI,
        locked: eI,
        lockable: gI,
        onLocked: MI,
        onClose: lI,
        ...AI
      } = II;
      const {
        t: cI
      } = (0, WI.H)(), zI = (0, QI.useRef)(null);
      (0, GI.s)("popup", zI, lI),
      function(II) {
        const RI = (0, QI.useRef)(II);
        RI.current = II, (0, QI.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [As]: !0
          }, "");
          let II = !1;
          const sI = () => {
            II = !0, RI.current()
          };
          return window.addEventListener("popstate", sI), () => {
            var RI;
            window.removeEventListener("popstate", sI), !II && null !== (RI = window.history.state) && void 0 !== RI && RI[As] && window.history.back()
          }
        }), [])
      }(lI), (0, QI.useEffect)((() => {
        function II(II) {
          "Escape" === II.key && (II.stopPropagation(), lI())
        }
        return window.addEventListener("keydown", II, !0), () => {
          window.removeEventListener("keydown", II, !0)
        }
      }), [lI]);
      const {
        selected: JI
      } = AI, qI = (0, QI.useRef)(null), XI = (0, QI.useRef)(null), [wI, EI] = (0, QI.useState)(!1);
      (0, ls.e)(XI, !wI);
      const [kI, bI] = (0, QI.useState)(null), [SI, HI] = (0, QI.useState)([]), [pI, vI] = kR(), KI = (0, QI.useRef)(AI.selected);
      KI.current = AI.selected;
      const rI = (0, QI.useRef)({}),
        dI = (0, QI.useCallback)((() => {
          const II = qI.current;
          II && bI(function(II, RI, sI) {
            var WI;
            const {
              innerWidth: QI,
              innerHeight: TI
            } = window, eI = II.offsetWidth, gI = II.offsetHeight, MI = Math.max(FR()[0], 6), OI = [];
            for (const cI of [MI, .2 * TI, .5 * TI - gI / 2, .33 * TI])
              for (const II of [.5, .3, .7]) OI.push({
                left: Math.max(0, Math.min(QI - eI - 6, Math.max(6, QI * II - eI / 2))),
                top: cI
              });
            const lI = OI.map((II => ({
                left: II.left - 6,
                top: II.top - 6,
                right: II.left + eI + 6,
                bottom: II.top + gI + 6
              }))),
              AI = hR(RI, sI);
            return OI[(0, aI.C)(lI, AI, {
              avoid: sI && null !== (WI = RI[sI]) && void 0 !== WI ? WI : null
            })]
          }(II, rI.current, KI.current))
        }), []),
        jI = (0, QI.useCallback)(((II, RI, sI) => {
          HI(RI), vI(sI), rI.current = II, dI()
        }), [dI, vI]);
      return (0, QI.useLayoutEffect)(dI, [AI.selected, dI]), (0, UI.createPortal)((0, xI.jsxs)("div", {
        ref: zI,
        className: "HudFullScreenEditor",
        children: [(0, xI.jsx)(Os, {
          ...AI,
          maxHeight: window.innerHeight,
          fill: !0,
          onMeasured: jI,
          onReady: EI,
          lockable: gI
        }), (0, xI.jsxs)("div", {
          ref: qI,
          className: "HudFullScreenToolbar",
          style: null === kI ? void 0 : {
            left: kI.left,
            top: kI.top,
            transform: "none"
          },
          children: [(0, xI.jsx)("div", {
            ref: XI,
            className: "HudFullScreenControls",
            children: (0, xI.jsx)(xR, {
              selected: JI,
              layout: AI.layout.hudLayouts[AI.orientation],
              actionButtons: AI.actionButtons,
              keyNames: AI.keyNames,
              overlaps: SI,
              scaleCaps: pI,
              onScale: RI,
              onHidden: sI,
              onReset: TI,
              locked: eI,
              lockable: gI,
              onLocked: MI,
              joystickFixed: AI.joystickFixed
            })
          }), (0, xI.jsx)(OI.g, {
            className: "HudFullScreenDone",
            onClick: lI,
            padDefaultFocus: !0,
            children: cI("hudLayout:done")
          })]
        })]
      }), document.body)
    }
    var zs = sI(10929);
    const qs = [{
      colour: sI(3891).e,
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
    }];

    function Xs(II) {
      let {
        colour: RI,
        previewApi: sI
      } = II;
      const {
        t: TI
      } = (0, WI.H)(), [eI, gI] = (0, QI.useState)(null), MI = (0, QI.useRef)(null), OI = (0, QI.useRef)(), lI = (0, QI.useRef)(!1), AI = (0, QI.useCallback)((() => {
        clearTimeout(OI.current), null !== MI.current && ((0, vI.cb)(MI.current), MI.current = null)
      }), []);
      return (0, QI.useEffect)((() => AI), [AI]), (0, xI.jsx)(zs.b, {
        label: TI("hudLayout:keyColour"),
        value: null !== eI && void 0 !== eI ? eI : RI,
        swatches: qs.map((II => ({
          colour: II.colour,
          label: TI(`hudLayout:keyColour_${II.name}`)
        }))),
        customLabel: TI("hudLayout:keyColourCustom"),
        onChange: II => {
          var RI;
          MI.current = II, gI(II), null === (RI = sI.current) || void 0 === RI || RI.setKeyStyle({
            hudKeyColour: II
          }), clearTimeout(OI.current), OI.current = setTimeout((() => {
            AI(), gI(null)
          }), 250), lI.current || (lI.current = !0, (0, HI.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: "colour"
          }))
        }
      })
    }
    const ws = II => `${Math.round(100*II)}%`;

    function Es(II) {
      let {
        info: RI,
        tuple: sI,
        props: QI
      } = II;
      const {
        t: TI
      } = (0, WI.H)();
      return (0, xI.jsx)(zI.j, {
        name: TI("hudLayout:size"),
        min: vI.m,
        max: vI.i,
        step: bR,
        initValue: sI[2],
        disabled: QI.locked.has(RI.id),
        selectableMax: QI.scaleCaps[RI.id],
        cappedNote: TI("hudLayout:sizeCapped"),
        format: ws,
        onChange: II => {
          QI.onScalePreview(RI.id, II)
        },
        onChangeComplete: II => {
          QI.onScale(RI.id, II)
        }
      })
    }

    function ks(II) {
      const {
        t: RI
      } = (0, WI.H)(), {
        present: sI,
        elements: TI,
        selected: eI,
        onSelect: gI,
        onHidden: OI,
        onReset: lI,
        note: AI,
        actionButtons: cI,
        keyNames: zI,
        sizeBesidePreview: JI,
        locked: qI,
        lockable: XI,
        onLocked: wI
      } = II, {
        rowIconsOpen: EI,
        onRowIconsOpen: kI
      } = II, bI = (0, QI.useRef)(null), SI = null !== eI && (EI || !(0, vI.T)(eI));
      return (0, QI.useEffect)((() => {
        var II;
        const RI = eI ? null === (II = bI.current) || void 0 === II ? void 0 : II.querySelector(`[data-hud-row="${eI}"]`) : null;
        if (!RI) return;
        const sI = RI.closest(".SettingsMenuRight"),
          WI = performance.now();
        let QI = null;
        const TI = () => {
            clearInterval(MI), null === sI || void 0 === sI || sI.removeEventListener("scroll", gI)
          },
          gI = () => {
            uR() || TI()
          },
          MI = setInterval((() => {
            const II = performance.now();
            II - WI > 1500 ? TI() : uR() ? QI = null : null === QI ? QI = II : II - QI >= 150 && (TI(), function(II) {
              var RI;
              const sI = II.closest(".SettingsMenuRight"),
                WI = null === (RI = II.closest(".HudLayoutSettings")) || void 0 === RI ? void 0 : RI.querySelector(".HudLayoutPreviewBox");
              if (!sI || !WI) return;
              const QI = WI.getBoundingClientRect().bottom + 8,
                TI = sI.getBoundingClientRect().bottom - 8,
                eI = II.getBoundingClientRect();
              eI.top < QI ? sI.scrollBy({
                top: eI.top - QI,
                behavior: "smooth"
              }) : eI.bottom > TI && sI.scrollBy({
                top: Math.min(eI.bottom - TI, eI.top - QI),
                behavior: "smooth"
              })
            }(RI))
          }), 50);
        return null === sI || void 0 === sI || sI.addEventListener("scroll", gI, {
          passive: !0
        }), TI
      }), [eI, SI]), (0, xI.jsx)("div", {
        ref: bI,
        className: "SettingBoxGroup HudElementList",
        children: LI.k.filter((II => sI.has(II.id) && (EI || !(0, vI.T)(II.id)))).map((sI => {
          const WI = (0, vI.I)(TI, sI.id),
            QI = (0, vI.w)(TI, sI.id),
            bI = sI.id === eI,
            SI = sI.scale && !JI,
            HI = AI(sI.id, bI);
          return (0, xI.jsxs)("div", {
            "data-hud-row": sI.id,
            className: MI()("SettingBox HudElementRow", {
              Open: bI,
              Hidden: QI,
              Child: void 0 !== sI.parent,
              Grandchild: (0, LI.q)(sI.id).length > 1
            }),
            children: [(0, xI.jsxs)("div", {
              className: "HudElementRowHead",
              children: [(0, xI.jsx)("button", {
                type: "button",
                className: "HudElementRowName",
                "aria-expanded": SI ? bI : void 0,
                onClick: () => {
                  gI(sI.id)
                },
                children: (0, xI.jsxs)("span", {
                  className: "HudElementRowLabel",
                  children: [(0, LI.v)(sI.id, cI, RI, zI), sI.scale && 1 !== WI[2] && !(bI && SI) && (0, xI.jsxs)(xI.Fragment, {
                    children: [" ", (0, xI.jsx)("span", {
                      className: "HudElementRowSize",
                      children: ws(WI[2])
                    })]
                  }), SI && (0, xI.jsxs)(xI.Fragment, {
                    children: [" ", (0, xI.jsx)("span", {
                      className: "HudElementRowChevron",
                      children: "\u25be"
                    })]
                  })]
                })
              }), (0, xI.jsx)(mI, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: sI.id,
                actionButtons: cI,
                keyNames: zI,
                locked: qI.has(sI.id),
                lockable: XI(sI.id),
                onLocked: wI
              }), "menu" === sI.id && (0, xI.jsx)(VI, {
                className: "HudElementRowIcon",
                open: EI,
                name: (0, LI.v)(sI.id, cI, RI, zI),
                onToggle: kI
              }), "menu" !== sI.id && (0, xI.jsx)(FI, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: sI.id,
                elements: TI,
                actionButtons: cI,
                keyNames: zI,
                onHidden: OI
              }), (0, xI.jsx)(iI, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                onlyWhenMoved: !0,
                locked: qI.has(sI.id),
                id: sI.id,
                elements: TI,
                actionButtons: cI,
                keyNames: zI,
                onReset: lI
              })]
            }), bI && SI && (0, xI.jsx)(Es, {
              info: sI,
              tuple: WI,
              props: II
            }), HI && (0, xI.jsx)("div", {
              className: "HudElementNote",
              children: HI
            })]
          }, sI.id)
        }))
      })
    }

    function bs(II) {
      let {
        preview: RI,
        quick: sI,
        onFullScreen: TI,
        resting: eI,
        onSidePanel: gI
      } = II;
      const {
        t: MI
      } = (0, WI.H)(), lI = Ms(), AI = (0, QI.useRef)(null), {
        width: cI
      } = (0, NI.b)(AI), zI = Math.floor(lI.width * Math.min(1, RI.maxHeight / lI.height)), JI = cI - zI - 12, qI = JI >= 130, XI = cI > 0;
      (0, QI.useEffect)((() => {
        XI && gI(qI)
      }), [XI, qI, gI]);
      const wI = (0, aI.N)(qI ? zI : cI, lI.width, lI.height, RI.maxHeight),
        EI = eI ? (0, xI.jsx)("div", {
          className: "HudPreviewResting",
          style: {
            height: lI.height * wI
          }
        }) : (0, xI.jsx)(Os, {
          ...RI
        }),
        kI = II => (0, xI.jsxs)(OI.V, {
          className: "HudLayoutFullScreenButton",
          ariaLabel: MI("hudLayout:fullScreen"),
          analyticsClick: {
            id: "hud_layout.full_screen"
          },
          onClick: TI,
          children: [(0, xI.jsx)(ZI.b, {
            name: "expand"
          }), II && (0, xI.jsx)("span", {
            children: MI("hudLayout:fullScreen")
          })]
        });
      return (0, xI.jsxs)("div", {
        ref: AI,
        className: "SettingBox HudLayoutPreviewBox",
        children: [cI > 0 && qI && (0, xI.jsxs)("div", {
          className: "HudLayoutPreviewRow",
          children: [(0, xI.jsx)("div", {
            style: {
              width: zI
            },
            children: EI
          }), (0, xI.jsx)("div", {
            className: "HudLayoutSidePanel",
            children: (0, xI.jsx)(xR, {
              selected: RI.selected,
              ...sI,
              joystickFixed: RI.joystickFixed,
              extra: kI(!RI.selected || JI >= 278)
            })
          })]
        }), cI > 0 && !qI && (0, xI.jsxs)(xI.Fragment, {
          children: [EI, (0, xI.jsx)("div", {
            className: "HudLayoutCornerButton",
            children: kI(!1)
          })]
        })]
      })
    }
    var xs = sI(5887),
      Ss = sI(3886),
      Hs = sI(3836);
    const ps = II => {
      const RI = yI.p * ("sides" === II ? window.innerWidth : window.innerHeight);
      return Math.min(64, 2 * Math.floor(RI / 2))
    };

    function vs(II, RI, sI) {
      const [WI, QI, TI, eI] = II;
      return "sides" === RI ? [WI, sI, TI, sI] : [sI, QI, sI, eI]
    }
    const Ks = [null, null, null, null],
      rs = II => `${II}px`;

    function ds(II) {
      let {
        safe: RI,
        onPreview: sI,
        onCommit: TI
      } = II;
      const {
        t: eI
      } = (0, WI.H)(), gI = (0, yI.y)(null !== RI && void 0 !== RI ? RI : Ks, window.innerWidth, window.innerHeight, iR(document).map(Math.round)), MI = (0, QI.useRef)(null !== RI && void 0 !== RI ? RI : Ks);
      MI.current = null !== RI && void 0 !== RI ? RI : Ks;
      const lI = II => {
        const RI = Math.min(ps(II), "sides" === II ? Math.max(gI[1], gI[3]) : Math.max(gI[0], gI[2]));
        return (0, xI.jsx)(zI.j, {
          name: eI("sides" === II ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
          min: 0,
          max: ps(II),
          step: 2,
          initValue: RI,
          format: rs,
          onChange: RI => {
            sI(vs(MI.current, II, RI))
          },
          onChangeComplete: WI => {
            if (WI === RI) return void sI(MI.current);
            const QI = vs(MI.current, II, WI);
            MI.current = QI, TI(QI), (0, HI.reportAnalyticsClick)({
              id: "hud_layout.safe_zone",
              value: II
            })
          }
        })
      };
      return (0, xI.jsxs)("div", {
        className: "SettingBoxGroup HudSafeZone",
        children: [(0, xI.jsxs)("div", {
          className: "SettingBox HudSafeZoneHeader",
          children: [(0, xI.jsx)("div", {
            children: eI("hudLayout:safeZone")
          }), (0, xI.jsx)(OI.V, {
            active: null === RI,
            pressed: null === RI,
            onClick: () => {
              TI(null)
            },
            children: eI("hudLayout:safeZoneAuto")
          })]
        }), lI("sides"), lI("ends")]
      })
    }
    const ns = {
      cluster: "hudLayout:clusterNote",
      inventory: "hudLayout:inventoryNote",
      menu: "hudLayout:menuNote",
      arrows: "hudLayout:arrowsNote",
      sprint: "hudLayout:sprintNote",
      effects: "hudLayout:effectsNote",
      zoom: "hudLayout:zoomNote",
      drop: "hudLayout:dropNote"
    };

    function Zs() {
      const {
        t: II
      } = (0, WI.H)(), RI = (0, vI.pb)(), {
        clientEscMenuOptions: sI
      } = (0, lI.n)(["clientEscMenuOptions"]), TI = (0, KI.g)(), eI = RI.hudLayouts[TI], [gI, MI] = (0, QI.useState)(null), {
        rowIconsOpen: AI,
        onRowIconsOpen: cI,
        select: JI
      } = function(II, RI) {
        const [sI, WI] = (0, QI.useState)((() => vI.J.some((RI => void 0 !== II.hudElements[RI] || II.hudLocked.includes(RI))))), TI = (0, QI.useCallback)((II => {
          RI(II), (0, vI.T)(II) && WI(!0)
        }), [RI]);
        return {
          rowIconsOpen: sI,
          onRowIconsOpen: WI,
          select: TI
        }
      }(eI, MI), [qI, XI] = (0, QI.useState)([]), [wI, EI] = (0, QI.useState)(null), [kI, bI] = kR(), SI = (0, QI.useCallback)(((II, RI, sI) => {
        XI(RI), bI(sI);
        const WI = Object.keys(II);
        EI((II => (null === II || void 0 === II ? void 0 : II.size) === WI.length && WI.every((RI => II.has(RI))) ? II : new Set(WI)))
      }), [bI]), {
        gameState: pI
      } = (0, lI.n)(["gameState"]), rI = (0, Ss.f)(), jI = (0, Hs.p)(), [nI] = (0, QI.useState)((() => {
        var II, RI, sI, WI;
        return "inGame" === pI ? (0, RR.D)(document, rI, {
          rightOfCamera: null !== (II = null === (RI = jI.rightOfCamera) || void 0 === RI ? void 0 : RI.icon) && void 0 !== II ? II : null,
          leftEnd: null !== (sI = null === (WI = jI.leftEnd) || void 0 === WI ? void 0 : WI.icon) && void 0 !== sI ? sI : null
        }) : RR.d
      })), ZI = (0, QI.useRef)(null), CI = (0, QI.useRef)(null), FI = function(II) {
        const [RI, sI] = (0, QI.useState)((() => .4 * window.innerHeight));
        return (0, QI.useLayoutEffect)((() => {
          var RI;
          const WI = null === (RI = II.current) || void 0 === RI ? void 0 : RI.closest(".SettingsMenuRight");
          if (!WI) return;
          const QI = () => {
            const II = WI.clientHeight < Ls ? .4 : .5;
            sI(Math.max(80, WI.clientHeight * II - 24))
          };
          QI();
          const TI = new ResizeObserver(QI);
          return TI.observe(WI), () => {
            TI.disconnect()
          }
        }), [II]), RI
      }(CI), iI = (0, xs.m)(sI.joystickMode), mI = sI.touchActionButtons, VI = (0, QI.useMemo)((() => (0, RR.z)(nI, mI)), [nI, mI]), DI = (0, QI.useMemo)((() => new Set((0, RR.x)(nI, mI).map((II => RR.g[II])))), [nI, mI]);
      (0, QI.useEffect)((() => {
        (0, HI.reportAnalyticsClick)({
          id: "hud_layout.open"
        })
      }), []);
      const [BI, tI] = (0, QI.useState)(!1), [UI, GI] = (0, QI.useState)(!1), uI = (0, QI.useRef)(null);
      (0, ls.e)(uI, !UI);
      const [NI, aI] = (0, QI.useState)(!1), oI = (0, QI.useCallback)((() => {
        aI(!1)
      }), []), yI = (0, QI.useMemo)((() => new Set(eI.hudLocked)), [eI.hudLocked]), hI = II => {
        var RI, sI;
        const WI = (0, vI.r)(),
          QI = II(WI);
        (0, vI.kb)(null !== (RI = null === (sI = ZI.current) || void 0 === sI ? void 0 : sI.keepLocks(WI, QI)) && void 0 !== RI ? RI : QI)
      }, IR = (II, RI) => {
        hI((sI => (0, vI.rb)(sI, TI, II, RI)))
      }, sR = (II, RI, sI) => {
        IR(II, {
          dx: RI,
          dy: sI
        }), (0, HI.reportAnalyticsClick)({
          id: "hud_layout.edit",
          value: `move:${II}`
        })
      }, WR = (II, RI) => {
        hI((sI => (0, vI.ub)(sI, TI, II, RI)))
      }, QR = II => {
        const RI = LI.i[II];
        return (RI.move || RI.scale) && ("joystick" !== II || iI) && !(0, PI.F)(II, eI.hudElements[II])
      }, TR = II => LI.i[II].move && ("joystick" !== II || iI) && !yI.has(II), eR = new Set(LI.k.map((II => II.id)).filter((II => {
        const RI = (0, vI.T)(II) && !nI.rowIcons.includes(II) || vI.A[II].hiddenByDefault && !(0, RR.w)(nI, II);
        return null === wI || wI.has(II) || (0, vI.w)(eI.hudElements, II) && !RI
      }))), gR = {
        present: eR,
        actionButtons: mI,
        keyNames: VI,
        scaleCaps: kI,
        sizeBesidePreview: BI,
        elements: eI.hudElements,
        selected: gI,
        onSelect: JI,
        rowIconsOpen: AI,
        onRowIconsOpen: cI,
        onScalePreview: (II, RI) => {
          var sI;
          null === (sI = ZI.current) || void 0 === sI || sI.setScale(II, RI)
        },
        onScale: (II, RI) => {
          IR(II, {
            scale: RI
          }), (0, HI.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `size:${II}`
          })
        },
        onHidden: (II, RI) => {
          IR(II, {
            hidden: RI
          }), (0, HI.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `${RI?"hide":"show"}:${II}`
          })
        },
        onReset: II => {
          IR(II, vI.d)
        },
        locked: yI,
        lockable: QR,
        onLocked: WR,
        note: (RI, sI) => {
          const WI = sI && qI.length > 0 ? II("hudLayout:overlapsNote", {
            names: (0, LI.u)(qI, mI, II, VI)
          }) : null;
          if (sI && fI(RI, iI)) return (0, xI.jsxs)(xI.Fragment, {
            children: [WI && (0, xI.jsx)("span", {
              children: WI
            }), (0, xI.jsx)("span", {
              children: II("hudLayout:floatingJoystickNote")
            }), !BI && (0, xI.jsx)(YI, {})]
          });
          if (WI) return WI;
          const QI = sI && yI.has(RI) ? II("hudLayout:lockedNote") : null,
            TI = sI && DI.has(RI) ? II("hudLayout:contextSlotNote") : null;
          if (QI || TI) return (0, xI.jsxs)(xI.Fragment, {
            children: [QI && (0, xI.jsx)("span", {
              children: QI
            }), TI && (0, xI.jsx)("span", {
              children: TI
            })]
          });
          if (sI && (0, PI.F)(RI, eI.hudElements[RI]) && TR(RI)) return II("hudLayout:rowIconNote");
          const gI = ns[RI];
          return sI && gI ? II(gI) : (0, LI.x)(RI) && (0, vI.w)(eI.hudElements, RI) ? II("hudLayout:inventoryHiddenNote", {
            name: (0, LI.v)(RI, mI, II, VI)
          }) : null
        }
      };
      return (0, xI.jsxs)("div", {
        ref: CI,
        className: "HudLayoutSettings",
        children: [(0, xI.jsxs)("div", {
          ref: uI,
          className: "HudLayoutBody",
          children: [(0, xI.jsx)("div", {
            className: "HudLayoutOrientation",
            children: II("landscape" === TI ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
          }), (0, xI.jsx)(bs, {
            preview: {
              layout: RI,
              orientation: TI,
              selected: gI,
              onSelect: JI,
              onMove: sR,
              canMove: TR,
              actionButtons: mI,
              joystickFixed: iI,
              presence: nI,
              keyNames: VI,
              maxHeight: FI,
              apiRef: ZI,
              onMeasured: SI,
              onReady: GI,
              lockable: QR
            },
            quick: {
              layout: eI,
              actionButtons: mI,
              keyNames: VI,
              scaleCaps: kI,
              overlaps: qI,
              onScale: gR.onScale,
              onHidden: gR.onHidden,
              onReset: gR.onReset,
              locked: yI,
              lockable: QR,
              onLocked: WR
            },
            onFullScreen: () => {
              aI(!0)
            },
            resting: NI,
            onSidePanel: tI
          }), NI && (0, xI.jsx)(cs, {
            layout: RI,
            orientation: TI,
            selected: gI,
            onSelect: JI,
            onMove: sR,
            canMove: TR,
            actionButtons: mI,
            joystickFixed: iI,
            presence: nI,
            keyNames: VI,
            onScale: gR.onScale,
            onHidden: gR.onHidden,
            onReset: gR.onReset,
            locked: yI,
            lockable: QR,
            onLocked: WR,
            apiRef: ZI,
            onClose: oI
          }), (0, xI.jsx)(ds, {
            safe: eI.hudSafe,
            onCommit: II => {
              hI((RI => (0, vI.xb)(RI, TI, II)))
            },
            onPreview: II => {
              var RI;
              null === (RI = ZI.current) || void 0 === RI || RI.setSafe(II)
            }
          }), (0, xI.jsx)(zI.e, {
            label: II("hudLayout:snapCentre"),
            checked: RI.hudSnapCentre,
            onClick: II => {
              (0, vI.gb)(II)
            },
            circleInfoText: II("hudLayout:snapCentreInfo")
          }), (0, xI.jsx)(ks, {
            ...gR
          }), (0, xI.jsx)(zI.g, {
            label: II("hudLayout:shape"),
            options: vI.N.map((RI => ({
              value: RI,
              label: II(`hudLayout:shape_${RI}`)
            }))),
            value: RI.hudShape,
            onChange: II => {
              hI((RI => ({
                ...RI,
                hudShape: II
              }))), (0, HI.reportAnalyticsClick)({
                id: "hud_layout.shape",
                value: II
              })
            }
          }), (0, xI.jsx)(zI.j, {
            name: II("hudLayout:opacity"),
            min: vI.e,
            max: 1,
            step: .05,
            initValue: RI.hudKeyOpacity,
            format: II => `${Math.round(100*II)}%`,
            circleInfoText: II("hudLayout:opacityInfo"),
            onChange: II => {
              var RI;
              null === (RI = ZI.current) || void 0 === RI || RI.setKeyStyle({
                hudKeyOpacity: II
              })
            },
            onChangeComplete: II => {
              (0, vI.db)(II), (0, HI.reportAnalyticsClick)({
                id: "hud_layout.edit",
                value: "opacity"
              })
            }
          }), (0, xI.jsx)(Xs, {
            colour: RI.hudKeyColour,
            previewApi: ZI
          })]
        }), (0, xI.jsx)(OI.R, {
          className: "HudLayoutResetAll",
          analyticsClick: {
            id: "hud_layout.reset_all"
          },
          onClick: () => {
            !async function() {
              const II = dI.NotificationProvider.showPromptPopup({
                title: "hudLayout:resetAllTitle",
                subtitle: "hudLayout:resetAllSubtitle",
                confirmText: "hudLayout:resetAllConfirm",
                cancelText: "general:cancel",
                destructive: !0
              });
              !0 === await II.getResult() && (0, vI.W)()
            }()
          },
          children: II("hudLayout:resetAll")
        })]
      })
    }
    const Ls = 350;
    const Cs = [function() {
      const {
        t: II
      } = (0, WI.H)(), [RI, sI] = (0, QI.useState)(!1), TI = (0, QI.useRef)(null);
      return (0, QI.useEffect)((() => {
        var II;
        RI && (null === (II = TI.current) || void 0 === II || II.scrollIntoView({
          block: "start",
          behavior: "smooth"
        }))
      }), [RI]), (0, xI.jsxs)("div", {
        className: "HudLayoutSection",
        children: [(0, xI.jsx)(jI.e, {
          ref: TI,
          icon: "arrows-up-down-left-right",
          title: II("hudLayout:title"),
          sub: II("hudLayout:entrySub"),
          expanded: RI,
          onClick: () => {
            sI(!RI)
          }
        }), RI && (0, xI.jsx)(Zs, {})]
      })
    }, function() {
      const {
        t: II
      } = (0, WI.H)(), {
        gameState: RI
      } = (0, lI.n)(["gameState"]), sI = (0, pI.k)((0, JI.f)("runningSpeed"), (0, JI.f)("walkingSpeed")), QI = !(0, vI.w)((0, KI.e)().hudElements, "sprint");
      return "inGame" !== RI || sI ? (0, xI.jsx)(zI.e, {
        label: II("touchSettings:sprintKey"),
        checked: QI,
        onClick: II => {
          (0, vI._)("sprint", !II), (0, HI.reportAnalyticsClick)({
            id: "touch_settings.sprint_key",
            value: II ? "show" : "hide"
          })
        },
        circleInfoText: II("touchSettings:sprintKeyInfo")
      }) : null
    }, function() {
      const {
        t: II
      } = (0, WI.H)(), {
        joystickMode: RI,
        touchSpeedCurve: sI,
        autorun: QI,
        jumpLock: TI,
        touchEdgeGuard: eI
      } = (0, lI.n)(["clientEscMenuOptions"]).clientEscMenuOptions;
      return (0, xI.jsxs)(xI.Fragment, {
        children: [(0, xI.jsx)(zI.g, {
          label: II("settingsMenu:joystick"),
          options: bI.Nb.map((RI => ({
            value: RI,
            label: II(SI[RI])
          }))),
          value: RI,
          onChange: II => {
            lI.b.setClientEscMenuOptions({
              joystickMode: II
            })
          },
          circleInfoText: II("settingsMenu:joystickInfo")
        }), (0, xI.jsx)(zI.e, {
          label: II("settingsMenu:preciseWalking"),
          checked: sI,
          onClick: II => {
            lI.b.setClientEscMenuOptions({
              touchSpeedCurve: II
            })
          },
          circleInfoText: II("settingsMenu:preciseWalkingInfo")
        }), (0, xI.jsx)(zI.e, {
          label: II("settingsMenu:autoRun"),
          checked: QI,
          onClick: II => {
            lI.b.setClientEscMenuOptions({
              autorun: II
            })
          },
          circleInfoText: II("settingsMenu:autoRunInfo")
        }), (0, xI.jsx)(zI.e, {
          label: II("settingsMenu:jumpLock"),
          checked: TI,
          onClick: II => {
            lI.b.setClientEscMenuOptions({
              jumpLock: II
            })
          },
          circleInfoText: II("settingsMenu:jumpLockInfo")
        }), (0, xI.jsx)(zI.e, {
          label: II("touchSettings:stopAtEdges"),
          checked: eI,
          onClick: II => {
            lI.b.setClientEscMenuOptions({
              touchEdgeGuard: II
            })
          },
          circleInfoText: II("touchSettings:stopAtEdgesInfo")
        })]
      })
    }, function() {
      return (0, xI.jsx)(kI.b, {})
    }, function() {
      const {
        t: II
      } = (0, WI.H)(), {
        clientEscMenuOptions: RI
      } = (0, lI.n)(["clientEscMenuOptions"]);
      return (0, rI.c)() ? (0, xI.jsx)(zI.e, {
        label: II("settingsMenu:vibration"),
        checked: RI.vibration,
        onClick: II => {
          lI.b.setClientEscMenuOptions({
            vibration: II
          })
        },
        circleInfoText: II("settingsMenu:vibrationInfo")
      }) : null
    }];

    function Fs() {
      return (0, xI.jsx)(xI.Fragment, {
        children: Cs.map(((II, RI) => (0, xI.jsx)(II, {}, RI)))
      })
    }
    var is = sI(10808),
      ms = sI(10799),
      Vs = sI(2129);

    function Ds() {
      const {
        t: II
      } = (0, WI.H)(), RI = (0, is.l)(), sI = ms.d.filter((II => void 0 !== RI[II])).length;
      return (0, xI.jsx)("div", {
        className: "ControlsContainer QuickChatPhrasesSection",
        children: (0, xI.jsxs)(Ys, {
          title: II("quickChat:settingsTitle"),
          defaultOpen: !1,
          children: [ms.d.map(((II, sI) => (0, xI.jsx)(Bs, {
            phraseKey: II,
            number: sI + 1,
            custom: RI[II]
          }, II))), sI > 1 && (0, xI.jsx)(OI.R, {
            className: "QuickChatPhrasesResetAll",
            onClick: is.e,
            children: II("quickChat:resetAll")
          })]
        })
      })
    }

    function Bs(II) {
      let {
        phraseKey: RI,
        number: sI,
        custom: TI
      } = II;
      const {
        t: eI
      } = (0, WI.H)(), gI = eI(RI), MI = null !== TI && void 0 !== TI ? TI : gI, lI = (0, QI.useRef)(null);
      return (0, QI.useEffect)((() => {
        const II = lI.current;
        return () => {
          var sI;
          II && (null !== (sI = (0, is.d)()[RI]) && void 0 !== sI ? sI : gI) === MI && (0, is.h)(RI, II.value, gI)
        }
      }), [RI, gI, MI]), (0, xI.jsxs)("div", {
        className: "ControlRow QuickChatPhraseRow",
        children: [(0, xI.jsx)(Vs.d, {
          domRef: lI,
          className: "QuickChatPhraseInput",
          defaultValue: MI,
          maxLength: IR.wd,
          ariaLabel: eI("quickChat:phraseNumber", {
            number: sI
          }),
          onEnter: () => {
            var II;
            null === (II = lI.current) || void 0 === II || II.blur()
          },
          onBlur: () => {
            var II;
            const sI = lI.current;
            sI && ((0, is.h)(RI, sI.value, gI), sI.value = null !== (II = (0, is.d)()[RI]) && void 0 !== II ? II : gI)
          }
        }, MI), (0, xI.jsx)(OI.V, {
          className: "QuickChatPhraseReset",
          disabled: void 0 === TI,
          ariaLabel: eI("quickChat:resetPhrase", {
            number: sI
          }),
          onClick: () => {
            (0, is.f)(RI)
          },
          children: (0, xI.jsx)(ZI.b, {
            name: "rotate-left"
          })
        })]
      })
    }
    var ts = sI(5786);

    function fs() {
      const {
        t: II
      } = (0, WI.H)(), {
        isTouchScreen: RI,
        clientEscMenuOptions: sI,
        gameState: eI
      } = (0, lI.n)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), gI = (0, JI.f)("ezBridging"), MI = (0, JI.f)("ezTowering"), XI = "inGame" !== eI || !0 === gI, wI = (0, qI.d)(), kI = null !== wI && ("inGame" !== eI || !0 === MI), [, bI] = (0, QI.useReducer)((II => II + 1), 0), SI = (0, EI.f)(), [HI, pI] = (0, QI.useState)(ts.g);
      return (0, xI.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [SI && (0, xI.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, xI.jsx)("div", {
            children: II("controller:settingsControlsNote")
          }), (0, xI.jsx)(OI.V, {
            onClick: () => {
              lI.b.set({
                openSettingsCategory: "controller"
              })
            },
            children: II("controller:settingsOpenController")
          })]
        }), (0, AI.isTouchscreen)() && !(0, AI.isMobile)() ? (0, xI.jsx)(xI.Fragment, {
          children: (0, xI.jsx)(zI.e, {
            label: II("settingsMenu:useTouchControls"),
            checked: HI,
            onClick: II => {
              (0, ts.e)(II), pI(II)
            }
          })
        }) : null, RI && (0, xI.jsx)(Fs, {}), (RI || SI) && (0, xI.jsx)(Ds, {}), XI && (0, xI.jsx)(zI.e, {
          label: II("settingsMenu:ezBridging"),
          checked: sI.ezBridging,
          onClick: II => {
            lI.b.setClientEscMenuOptions({
              ezBridging: II
            })
          },
          circleInfoText: II("settingsMenu:ezBridgingInfo")
        }), kI && (0, xI.jsx)(zI.e, {
          label: II("settingsMenu:ezTowering"),
          checked: sI.ezTowering,
          onClick: II => {
            lI.b.setClientEscMenuOptions({
              ezTowering: II
            })
          },
          circleInfoText: II("jump" === wI ? "ezTowering:jumpInfo" : "settingsMenu:ezToweringInfo")
        }), (0, xI.jsx)(zI.e, {
          label: II("settingsMenu:crouchToggle"),
          checked: sI.crouchIsToggle,
          onClick: II => {
            lI.b.setClientEscMenuOptions({
              crouchIsToggle: II
            })
          },
          circleInfoText: II("settingsMenu:crouchToggleInfo")
        }), (0, xI.jsx)(zI.e, {
          label: II("settingsMenu:hideUiToggle"),
          checked: sI.hideUiIsToggle,
          onClick: II => {
            lI.b.setClientEscMenuOptions({
              hideUiIsToggle: II
            })
          },
          circleInfoText: II("settingsMenu:hideUiToggleInfo")
        }), "mouseOnly" !== (0, cI.e)() && (0, xI.jsx)(zI.j, {
          name: II("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: sI.touchscreenSensitivity,
          onChange: II => {
            lI.b.setClientEscMenuOptions({
              touchscreenSensitivity: II
            })
          }
        }), !(0, AI.isMobile)() && (0, xI.jsx)(zI.j, {
          name: II("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: sI.mouseSensitivity,
          onChange: II => {
            lI.b.setClientEscMenuOptions({
              mouseSensitivity: II
            })
          }
        }), !(0, AI.isMobile)() && (0, xI.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, xI.jsx)("div", {
            className: "SliderText",
            children: II("settingsMenu:keyBindings")
          }), TI.e.map((RI => (0, xI.jsx)(Ys, {
            title: II(RI.name.translationKey, RI.name.params),
            defaultOpen: TI.i.has(RI.id),
            children: RI.actions.map((II => (0, xI.jsx)(Us, {
              noaAction: II,
              forceUpdate: bI,
              clashesWith: RI.clashesWith,
              showPadGlyph: SI
            }, II)))
          }, RI.name.translationKey))), (0, xI.jsx)(OI.R, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, TI.H)(), bI()
            },
            children: II("controls:resetBindings")
          })]
        })]
      })
    }

    function Ys(II) {
      let {
        title: RI,
        defaultOpen: sI,
        children: WI
      } = II;
      const [TI, eI] = (0, QI.useState)(sI);
      return (0, xI.jsxs)("div", {
        className: MI()("ControlsSection", {
          Collapsed: !TI
        }),
        children: [(0, xI.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            eI(!TI)
          },
          children: [(0, xI.jsx)("div", {
            className: "ControlsSectionTitle",
            children: RI
          }), (0, xI.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), TI && (0, xI.jsx)("div", {
          className: "ControlsSectionRows",
          children: WI
        })]
      })
    }

    function Us(II) {
      let {
        noaAction: RI,
        forceUpdate: sI,
        clashesWith: gI,
        showPadGlyph: lI
      } = II;
      const {
        t: AI
      } = (0, WI.H)(), cI = (0, wI.b)(RI), [zI, JI] = (0, QI.useState)(!1), [qI, EI] = (0, QI.useState)("controls:clickToEnterNewBinding"), [kI, bI] = (0, QI.useState)(null), [SI, HI] = (0, QI.useState)(null), pI = (0, QI.useRef)(null);
      (0, QI.useEffect)((() => {
        zI && pI.current && pI.current.focus()
      }), [zI]);
      const vI = TI.w[RI].filter((II => eI.i[II]));
      let KI = null;
      const rI = [],
        dI = gI.flatMap((II => {
          var RI, sI;
          return null !== (RI = null === (sI = TI.e.find((RI => RI.id === II))) || void 0 === sI ? void 0 : sI.actions) && void 0 !== RI ? RI : []
        }));
      for (const WI of dI) {
        if (WI === RI) continue;
        const II = TI.w[WI];
        for (const RI of II) vI.includes(RI) && rI.push(AI(TI.z[WI].translationKey, TI.z[WI].params))
      }
      rI.length > 0 && (KI = AI("controls:sharedBindingsWarning") + " ", KI += rI.join(", "));
      const jI = () => {
          JI(!1), bI(null), EI("controls:clickToEnterNewBinding"), HI(null)
        },
        nI = () => "BindingInput_" + RI;
      return (0, xI.jsxs)("div", {
        className: MI()("ControlRow", {
          WarningBorder: null !== KI
        }),
        children: [(0, xI.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, xI.jsxs)("div", {
            className: "ControlName",
            children: [AI(TI.z[RI].translationKey, TI.z[RI].params), lI && cI && (0, xI.jsx)(XI.b, {
              glyph: cI,
              className: "ControlPadGlyph"
            })]
          }), (0, xI.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, xI.jsxs)("div", {
              className: "ControlBindingsList",
              children: [vI.map((II => (0, xI.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, xI.jsx)("div", {
                  children: (0, TI.n)(II)
                }), (0, xI.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const WI = (0, TI.C)(RI, II);
                    WI.isError() ? HI(WI.asError().message) : HI(null), sI()
                  },
                  children: "\xd7"
                })]
              }, II))), !zI && (0, xI.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                onClick: () => {
                  JI(!0), HI(null)
                },
                children: (0, xI.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), zI && (0, xI.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, xI.jsxs)("div", {
                className: "InputContainer",
                children: [(0, xI.jsx)("div", {
                  className: "InputOverlay",
                  children: kI ? (0, TI.n)(kI) : (0, xI.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: AI(qI)
                  })
                }), (0, xI.jsx)("input", {
                  ref: pI,
                  id: nI(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: II => {
                    if ("Escape" === II.code) return jI(), II.preventDefault(), void II.stopPropagation();
                    const RI = II.code;
                    eI.c.includes(RI) ? (HI(null), bI(RI)) : (HI("controls:keyIsReserved"), bI(null)), II.preventDefault(), II.stopPropagation()
                  },
                  onMouseDown: II => {
                    const RI = "Mouse" + (II.button + 1);
                    document.activeElement && document.activeElement.id === nI() ? eI.c.includes(RI) ? (HI(null), bI(RI)) : (HI("controls:keyIsReserved"), bI(null)) : EI("controls:enterNewBinding"), II.stopPropagation()
                  },
                  onBlur: () => {
                    EI("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, xI.jsx)(OI.g, {
                onPointerDown: II => {
                  II.preventDefault()
                },
                onClick: () => {
                  (0, TI.c)(RI, kI), sI(), jI()
                },
                className: "ControlBindingAddButton",
                disabled: null === kI,
                children: AI("general:add")
              }), (0, xI.jsx)("div", {
                className: "ControlBindingAddCancel",
                onClick: () => {
                  jI()
                },
                children: "\xd7"
              })]
            }), SI && (0, xI.jsx)("div", {
              className: "ControlBindingError",
              children: AI(SI)
            })]
          })]
        }), KI && (0, xI.jsx)("div", {
          className: "ControlRowWarning",
          children: KI
        })]
      })
    }
  },
  10892: (II, RI, sI) => {
    sI.d(RI, {
      e: () => eI
    });
    var WI = sI(73),
      QI = sI(1747),
      TI = sI(1575);
    const eI = (0, WI.forwardRef)((function(II, RI) {
      let {
        icon: sI,
        title: WI,
        sub: eI,
        expanded: gI,
        onClick: MI
      } = II;
      return (0, TI.jsxs)("button", {
        ref: RI,
        type: "button",
        className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
        "aria-expanded": gI,
        onClick: MI,
        children: [(0, TI.jsx)(QI.b, {
          name: sI,
          className: "FeaturedSettingsEntryIcon"
        }), (0, TI.jsxs)("span", {
          className: "FeaturedSettingsEntryText",
          children: [(0, TI.jsx)("span", {
            className: "FeaturedSettingsEntryTitle",
            children: WI
          }), (0, TI.jsx)("span", {
            className: "FeaturedSettingsEntrySub",
            children: eI
          })]
        }), (0, TI.jsx)("span", {
          className: "FeaturedSettingsEntryChevron",
          children: "\u25be"
        })]
      })
    }))
  },
  10929: (II, RI, sI) => {
    sI.d(RI, {
      b: () => eI
    });
    var WI = sI(1368),
      QI = sI.n(WI),
      TI = sI(1575);

    function eI(II) {
      let {
        label: RI,
        value: sI,
        swatches: WI,
        customLabel: eI,
        onChange: gI
      } = II;
      const MI = !WI.some((II => II.colour === sI));
      return (0, TI.jsxs)("div", {
        className: "SettingBox SettingsColourRow",
        children: [(0, TI.jsx)("div", {
          className: "SliderText",
          children: RI
        }), (0, TI.jsxs)("div", {
          className: "SettingsSwatches",
          role: "radiogroup",
          "aria-label": RI,
          children: [WI.map((II => (0, TI.jsx)("button", {
            type: "button",
            role: "radio",
            "aria-checked": II.colour === sI,
            "aria-label": II.label,
            "data-pad-focusable": !0,
            className: QI()("SettingsSwatch", {
              Selected: II.colour === sI
            }),
            style: {
              background: II.colour
            },
            onClick: () => {
              gI(II.colour)
            }
          }, II.colour))), (0, TI.jsx)("label", {
            className: QI()("SettingsSwatch SettingsSwatchCustom", {
              Selected: MI
            }),
            style: MI ? {
              background: sI
            } : void 0,
            title: eI,
            "data-pad-focusable": !0,
            children: (0, TI.jsx)("input", {
              type: "color",
              "aria-label": eI,
              value: sI,
              onChange: II => {
                gI(II.target.value)
              }
            })
          })]
        })]
      })
    }
  },
  10920: (II, RI, sI) => {
    sI.d(RI, {
      e: () => QI
    });
    var WI = sI(73);

    function QI(II, RI) {
      (0, WI.useEffect)((() => {
        var sI;
        null === (sI = II.current) || void 0 === sI || sI.toggleAttribute("inert", RI)
      }), [II, RI])
    }
  },
  10679: (II, RI, sI) => {
    sI.d(RI, {
      b: () => wI,
      f: () => XI,
      g: () => lI,
      k: () => EI,
      n: () => kI,
      p: () => cI
    });
    var WI = sI(2113),
      QI = sI(2202);
    const TI = II => II >= 56320 && II <= 57343,
      eI = II => II >= 55296 && II <= 56319,
      gI = (II, RI) => RI >= 2 && TI(II.charCodeAt(RI - 1)) && eI(II.charCodeAt(RI - 2)) ? RI - 2 : Math.max(0, RI - 1),
      MI = (II, RI) => {
        let sI;
        var WI, QI;
        return sI = II.start !== II.end ? RI < 0 ? II.start : II.end : RI < 0 ? gI(II.value, II.start) : (WI = II.value, (QI = II.start) + 1 < WI.length && eI(WI.charCodeAt(QI)) && TI(WI.charCodeAt(QI + 1)) ? QI + 2 : Math.min(WI.length, QI + 1)), {
          value: II.value,
          start: sI,
          end: sI
        }
      },
      OI = ["text", "search", "url", "email", "tel", "password", "number"],
      lI = II => !(!(0, QI.e)(II) || II.isContentEditable || II.hasAttribute("data-pad-no-osk")) && (II instanceof HTMLTextAreaElement || II instanceof HTMLInputElement && OI.includes(II.type)),
      AI = II => null !== II.selectionStart,
      cI = II => {
        var RI, sI;
        const {
          value: WI
        } = II;
        return {
          value: WI,
          start: null !== (RI = II.selectionStart) && void 0 !== RI ? RI : WI.length,
          end: null !== (sI = II.selectionEnd) && void 0 !== sI ? sI : WI.length
        }
      },
      zI = (II, RI, sI) => {
        if (II.readOnly) return;
        const QI = II instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(QI, "value").set.call(II, RI.value), AI(II) && II.setSelectionRange(RI.start, RI.end), (0, WI.f)(II, new InputEvent("input", {
          bubbles: !0,
          inputType: sI
        }))
      };
    let JI = !1;
    const qI = (II, RI) => !!document.execCommand(II, !1, RI) || (JI || (JI = !0, console.warn(`execCommand("${II}") failed; the on-screen keyboard is setting the value directly`)), !1),
      XI = (II, RI) => {
        qI("insertText", RI) || zI(II, function(II, RI) {
          let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
          const WI = II.value.slice(0, II.start),
            QI = II.value.slice(II.end);
          let TI = sI < 0 ? RI.length : Math.max(0, sI - WI.length - QI.length);
          TI > 0 && TI < RI.length && eI(RI.charCodeAt(TI - 1)) && TI--;
          const gI = RI.slice(0, TI),
            MI = WI.length + gI.length;
          return {
            value: WI + gI + QI,
            start: MI,
            end: MI
          }
        }(cI(II), RI, II.maxLength), "insertText")
      },
      wI = II => {
        qI("delete") || zI(II, (II => {
          const RI = II.start === II.end ? gI(II.value, II.start) : II.start;
          return {
            value: II.value.slice(0, RI) + II.value.slice(II.end),
            start: RI,
            end: RI
          }
        })(cI(II)), "deleteContentBackward")
      },
      EI = (II, RI) => {
        if (!AI(II)) return;
        const sI = MI(cI(II), RI);
        II.setSelectionRange(sI.start, sI.end)
      },
      kI = II => {
        AI(II) && 0 === II.selectionStart && 0 === II.selectionEnd && II.setSelectionRange(II.value.length, II.value.length)
      }
  },
  10843: (II, RI, sI) => {
    sI.d(RI, {
      b: () => MI
    });
    var WI = sI(30),
      QI = sI(2768),
      TI = sI(1703),
      eI = sI(1766),
      gI = sI(5682);
    const MI = async () => {
      if ((0, eI.h)()) {
        if (!0 !== await TI.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            destructive: !0
          }).getResult() || "inGame" !== WI.b.get("gameState")) return
      }
      const II = await (0, gI.b)();
      "stay" !== II && "inGame" === WI.b.get("gameState") && ("save" === II && (0, gI.f)(), (0, QI.f)())
    }
  },
  10848: (II, RI, sI) => {
    sI.d(RI, {
      c: () => MI,
      d: () => TI,
      e: () => eI,
      g: () => QI,
      h: () => gI
    });
    var WI = sI(2475);
    const QI = "controllerPadShopOpen",
      TI = II => WI.t.includes(II),
      eI = II => Object.values(II).some((II => !1 !== II.canBuy && !II.isRewardedAd)),
      gI = (II, RI, sI) => {
        var WI, QI, eI, gI;
        const MI = II.filter((II => !TI(II))),
          OI = null !== RI && II.includes(RI) ? RI : null;
        return null !== OI && !TI(OI) && sI(OI) ? OI : null !== (WI = null !== (QI = null !== (eI = null !== (gI = MI.find(sI)) && void 0 !== gI ? gI : MI[0]) && void 0 !== eI ? eI : OI) && void 0 !== QI ? QI : II[0]) && void 0 !== WI ? WI : null
      },
      MI = II => II.userInput || II.isRewardedAd || "boolean" === typeof II.isSelected ? null : JSON.stringify([II.image, II.cost, II.currency, II.amount, II.customTitle, II.buyButtonText, II.description, II.canBuy])
  },
  10872: (II, RI, sI) => {
    sI.d(RI, {
      e: () => OI,
      f: () => lI
    });
    var WI = sI(73),
      QI = sI(1825),
      TI = sI(2444),
      eI = sI(1779),
      gI = sI(1809),
      MI = sI(1575);
    const OI = () => {
        const II = (0, eI.s)();
        if ((0, WI.useEffect)((() => {
            (0, eI.o)()
          }), []), !II) return null;
        const {
          ControllerCategory: RI
        } = II;
        return (0, MI.jsx)(gI.e, {
          children: (0, MI.jsx)(RI, {})
        })
      },
      lI = () => {
        var II;
        const RI = (0, eI.s)(),
          [, sI] = (0, WI.useReducer)((II => II + 1), 0);
        return (0, QI.g)(TI.d, sI), null !== (II = null === RI || void 0 === RI ? void 0 : RI.hasActivePad()) && void 0 !== II && II
      }
  },
  10665: (II, RI, sI) => {
    sI.d(RI, {
      C: () => OI,
      E: () => KI,
      I: () => SI,
      M: () => HI,
      P: () => XI,
      R: () => MI,
      V: () => lI,
      d: () => wI,
      h: () => vI,
      i: () => xI,
      l: () => bI,
      o: () => JI,
      r: () => qI,
      t: () => cI,
      v: () => zI,
      y: () => pI
    });
    var WI = sI(35),
      QI = sI(2113),
      TI = sI(10673),
      eI = sI(10679),
      gI = sI(3766);
    const MI = II => (0, eI.g)(II),
      OI = II => {
        const RI = II.getBoundingClientRect();
        return {
          x: RI.left + RI.width / 2,
          y: RI.top + RI.height / 2
        }
      },
      lI = (II, RI, sI) => ({
        bubbles: !0,
        cancelable: !0,
        composed: !0,
        view: window,
        clientX: II.x,
        clientY: II.y,
        screenX: II.x,
        screenY: II.y,
        button: RI,
        buttons: sI,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: !0
      }),
      AI = (II, RI) => {
        (0, QI.f)(II, RI)
      },
      cI = function(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const WI = 0 === sI ? 1 : 2;
        AI(II, new PointerEvent("pointerdown", lI(RI, sI, WI))), AI(II, new MouseEvent("mousedown", lI(RI, sI, WI)))
      },
      zI = function(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        AI(II, new PointerEvent("pointerup", lI(RI, sI, 0))), AI(II, new MouseEvent("mouseup", lI(RI, sI, 0)))
      },
      JI = function(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        cI(II, RI, sI), zI(II, RI, sI), AI(II, 0 === sI ? new MouseEvent("click", lI(RI, 0, 0)) : new MouseEvent("contextmenu", lI(RI, 2, 0)))
      },
      qI = function(II, RI, sI) {
        let {
          leaveBelow: WI = null,
          enterBelow: QI = null
        } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        if (II !== RI) {
          if (null !== II && void 0 !== II && II.isConnected) {
            const QI = {
              ...lI(sI, 0, 0),
              relatedTarget: RI
            };
            AI(II, new PointerEvent("pointerout", QI)), AI(II, new MouseEvent("mouseout", QI));
            const TI = II => !!RI && II.contains(RI) || !!WI && II.contains(WI);
            for (let RI = II; RI && !TI(RI); RI = RI.parentElement) AI(RI, new PointerEvent("pointerleave", {
              ...QI,
              bubbles: !1
            })), AI(RI, new MouseEvent("mouseleave", {
              ...QI,
              bubbles: !1
            }))
          }
          if (RI) {
            const WI = {
              ...lI(sI, 0, 0),
              relatedTarget: II
            };
            AI(RI, new PointerEvent("pointerover", WI)), AI(RI, new MouseEvent("mouseover", WI));
            const TI = [],
              eI = RI => !(null === II || void 0 === II || !II.isConnected) && RI.contains(II) || !!QI && RI.contains(QI);
            for (let II = RI; II && !eI(II); II = II.parentElement) TI.push(II);
            for (const II of TI.reverse()) AI(II, new PointerEvent("pointerenter", {
              ...WI,
              bubbles: !1
            })), AI(II, new MouseEvent("mouseenter", {
              ...WI,
              bubbles: !1
            }));
            AI(RI, new PointerEvent("pointermove", lI(sI, 0, 0))), AI(RI, new MouseEvent("mousemove", lI(sI, 0, 0)))
          }
        } else RI && (AI(RI, new PointerEvent("pointermove", lI(sI, 0, 0))), AI(RI, new MouseEvent("mousemove", lI(sI, 0, 0))))
      },
      XI = II => {
        WI.m.QA(TI.f, II)
      },
      wI = II => {
        if (MI(II)) return void XI(II);
        const RI = II.hasAttribute("data-pad-focusable") ? II.querySelector("a[href]") : null,
          sI = null !== RI && void 0 !== RI ? RI : II;
        JI(sI, OI(sI))
      },
      EI = ".Dropdown-root.is-open",
      kI = II => {
        const RI = II.querySelector(".Dropdown-control");
        return wI(RI), RI
      },
      bI = II => {
        var RI;
        const sI = null !== (RI = II.closest(EI)) && void 0 !== RI ? RI : II.querySelector(EI);
        return sI ? kI(sI) : null
      },
      xI = II => {
        for (const RI of document.querySelectorAll(EI)) RI.contains(II) || kI(RI)
      },
      SI = II => null !== II.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
      HI = II => {
        const RI = II ? document.elementFromPoint(II.x, II.y) : null;
        return !(null === RI || void 0 === RI || !RI.closest("[data-pad-repeat]"))
      },
      pI = II => {
        var RI;
        return null !== (RI = [...II.querySelectorAll("[data-pad-back]")].find(gI.t)) && void 0 !== RI ? RI : null
      },
      vI = II => {
        const RI = pI(II);
        return !!RI && (wI(RI), !0)
      },
      KI = II => {
        var RI, sI, WI, QI;
        return null !== (RI = null !== (sI = null !== (WI = II.getAttribute("data-pad-key")) && void 0 !== WI ? WI : II.getAttribute("href")) && void 0 !== sI ? sI : null === (QI = II.querySelector("a[href]")) || void 0 === QI ? void 0 : QI.getAttribute("href")) && void 0 !== RI ? RI : null
      }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);