export const id = 205;
export const ids = [205];
export const modules = {
  12860: (UU, jU, eU) => {
    function nU(UU) {
      return !(!UU.lobbyLeaderboardInfo && !UU.lobbyManage)
    }

    function FU(UU, jU) {
      return "inGame" === UU && nU(jU)
    }
    eU.d(jU, {
      d: () => nU,
      f: () => FU
    })
  },
  13089: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => KU
    });
    var nU = eU(15),
      FU = eU(1527),
      OU = eU(10450),
      pU = eU(1435);

    function KU(UU) {
      let {
        note: jU
      } = UU;
      const {
        t: eU
      } = (0, FU.P)(), {
        clientEscMenuOptions: KU
      } = (0, nU.p)(["clientEscMenuOptions"]);
      return (0, pU.jsx)(OU.e, {
        label: eU("touchSettings:actionButtons"),
        checked: KU.touchActionButtons,
        onClick: UU => {
          nU.e.setClientEscMenuOptions({
            touchActionButtons: UU
          })
        },
        circleInfoText: eU("touchSettings:actionButtonsInfo"),
        note: jU
      })
    }
  },
  13071: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => Un,
      e: () => de
    });
    var nU = eU(1527),
      FU = eU(70),
      OU = eU(2656),
      pU = eU(2664),
      KU = eU(1406),
      TU = eU.n(KU),
      wU = eU(1621),
      qU = eU(1979),
      uU = eU(15),
      AU = eU(113),
      lU = eU(819),
      JU = eU(10450),
      WU = eU(4340),
      aU = eU(2673),
      zU = eU(2681),
      fU = eU(13080),
      tU = eU(13089),
      HU = eU(460),
      DU = eU(1435);
    const RU = {
      floating: "settingsMenu:joystickFloating",
      fixed_shown: "settingsMenu:joystickFixed",
      fixed_hidden: "settingsMenu:joystickHidden"
    };

    function LU() {
      const {
        t: UU
      } = (0, nU.P)(), {
        joystickMode: jU,
        touchSpeedCurve: eU,
        autorun: FU,
        jumpLock: OU,
        touchEdgeGuard: pU
      } = (0, uU.p)(["clientEscMenuOptions"]).clientEscMenuOptions;
      return (0, DU.jsxs)(DU.Fragment, {
        children: [(0, DU.jsx)(JU.g, {
          label: UU("settingsMenu:joystick"),
          options: HU.Hb.map((jU => ({
            value: jU,
            label: UU(RU[jU])
          }))),
          value: jU,
          onChange: UU => {
            uU.e.setClientEscMenuOptions({
              joystickMode: UU
            })
          },
          circleInfoText: UU("settingsMenu:joystickInfo")
        }), (0, DU.jsx)(JU.e, {
          label: UU("settingsMenu:preciseWalking"),
          checked: eU,
          onClick: UU => {
            uU.e.setClientEscMenuOptions({
              touchSpeedCurve: UU
            })
          },
          circleInfoText: UU("settingsMenu:preciseWalkingInfo")
        }), (0, DU.jsx)(JU.e, {
          label: UU("settingsMenu:autoRun"),
          checked: FU,
          onClick: UU => {
            uU.e.setClientEscMenuOptions({
              autorun: UU
            })
          },
          circleInfoText: UU("settingsMenu:autoRunInfo")
        }), (0, DU.jsx)(JU.e, {
          label: UU("settingsMenu:jumpLock"),
          checked: OU,
          onClick: UU => {
            uU.e.setClientEscMenuOptions({
              jumpLock: UU
            })
          },
          circleInfoText: UU("settingsMenu:jumpLockInfo")
        }), (0, DU.jsx)(JU.e, {
          label: UU("touchSettings:stopAtEdges"),
          checked: pU,
          onClick: UU => {
            uU.e.setClientEscMenuOptions({
              touchEdgeGuard: UU
            })
          },
          circleInfoText: UU("touchSettings:stopAtEdgesInfo")
        })]
      })
    }
    var SU = eU(2004),
      cU = eU(13095),
      NU = eU(4399),
      XU = eU(4474);

    function oU() {
      const {
        t: UU
      } = (0, nU.P)(), {
        gameState: jU
      } = (0, uU.p)(["gameState"]), eU = (0, cU.m)((0, WU.h)("runningSpeed"), (0, WU.h)("walkingSpeed")), FU = !(0, NU.v)((0, XU.f)().hudElements, "sprint");
      return "inGame" !== jU || eU ? (0, DU.jsx)(JU.e, {
        label: UU("touchSettings:sprintKey"),
        checked: FU,
        onClick: UU => {
          (0, NU.ab)("sprint", !UU), (0, SU.reportAnalyticsClick)({
            id: "touch_settings.sprint_key",
            value: UU ? "show" : "hide"
          })
        },
        circleInfoText: UU("touchSettings:sprintKeyInfo")
      }) : null
    }
    var EU = eU(13099);

    function BU() {
      const {
        t: UU
      } = (0, nU.P)(), {
        clientEscMenuOptions: jU
      } = (0, uU.p)(["clientEscMenuOptions"]);
      return (0, EU.e)() ? (0, DU.jsx)(JU.e, {
        label: UU("settingsMenu:vibration"),
        checked: jU.vibration,
        onClick: UU => {
          uU.e.setClientEscMenuOptions({
            vibration: UU
          })
        },
        circleInfoText: UU("settingsMenu:vibrationInfo")
      }) : null
    }
    var ZU = eU(91),
      rU = eU(13101),
      YU = eU(1899),
      IU = eU(1858),
      GU = eU(1921),
      hU = eU(13106);

    function VU(UU) {
      let {
        className: jU,
        keepPlace: eU
      } = UU;
      return eU ? (0, DU.jsx)("div", {
        className: TU()(jU, "Placeholder")
      }) : null
    }

    function yU(UU) {
      let {
        id: jU,
        elements: eU,
        actionButtons: FU,
        keyNames: OU,
        className: pU,
        keepPlace: KU,
        onHidden: TU
      } = UU;
      const {
        t: wU
      } = (0, nU.P)();
      if (!hU.j[jU].hide) return (0, DU.jsx)(VU, {
        className: pU,
        keepPlace: KU
      });
      const uU = (0, NU.v)(eU, jU);
      return (0, DU.jsx)(qU.Z, {
        className: pU,
        ariaLabel: wU(uU ? "hudLayout:showElement" : "hudLayout:hideElement", {
          name: (0, hU.z)(jU, FU, wU, OU)
        }),
        pressed: !uU,
        onClick: () => {
          TU(jU, !uU)
        },
        children: (0, DU.jsx)(YU.c, {
          name: uU ? "eye-slash" : "eye"
        })
      })
    }

    function iU(UU) {
      let {
        id: jU,
        elements: eU,
        actionButtons: FU,
        keyNames: OU,
        className: pU,
        keepPlace: KU,
        onlyWhenMoved: TU,
        locked: wU,
        onReset: uU
      } = UU;
      const {
        t: AU
      } = (0, nU.P)(), lU = (0, NU.Q)(eU[jU]);
      return TU && lU ? (0, DU.jsx)(VU, {
        className: pU,
        keepPlace: KU
      }) : (0, DU.jsx)(qU.Z, {
        className: pU,
        disabled: lU || wU,
        ariaLabel: AU("hudLayout:resetElement", {
          name: (0, hU.z)(jU, FU, AU, OU)
        }),
        analyticsClick: {
          id: "hud_layout.reset_element",
          value: jU
        },
        onClick: UU => {
          TU && CU(UU.currentTarget), uU(jU)
        },
        children: (0, DU.jsx)(YU.c, {
          name: "rotate-left"
        })
      })
    }

    function gU(UU) {
      let {
        id: jU,
        actionButtons: eU,
        keyNames: FU,
        className: OU,
        keepPlace: pU,
        locked: KU,
        lockable: TU,
        onLocked: wU
      } = UU;
      const {
        t: uU
      } = (0, nU.P)();
      return TU || KU ? (0, DU.jsx)(qU.Z, {
        className: OU,
        ariaLabel: uU(KU ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
          name: (0, hU.z)(jU, eU, uU, FU)
        }),
        pressed: KU,
        active: KU,
        analyticsClick: {
          id: "hud_layout.edit",
          value: `${KU?"unlock":"lock"}:${jU}`
        },
        onClick: () => {
          wU(jU, !KU)
        },
        children: (0, DU.jsx)(YU.c, {
          name: KU ? "lock" : "lock-open"
        })
      }) : (0, DU.jsx)(VU, {
        className: OU,
        keepPlace: pU
      })
    }

    function QU(UU) {
      let {
        className: jU,
        open: eU,
        name: FU,
        onToggle: OU
      } = UU;
      const {
        t: pU
      } = (0, nU.P)();
      return (0, DU.jsx)(qU.Z, {
        className: jU,
        ariaLabel: pU(eU ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
          name: FU
        }),
        pressed: eU,
        analyticsClick: {
          id: "hud_layout.children",
          value: eU ? "close" : "open"
        },
        onClick: () => {
          OU(!eU)
        },
        children: (0, DU.jsx)(YU.c, {
          name: eU ? "angle-up" : "angle-down"
        })
      })
    }

    function CU(UU) {
      const jU = UU.closest("[data-hud-row]"),
        eU = null === jU || void 0 === jU ? void 0 : jU.querySelector(".HudElementRowName");
      jU && eU && function(UU, jU) {
        var eU;
        UU.contains(document.activeElement) && jU.focus({
          preventScroll: !0
        }), null === (eU = (0, GU.f)()) || void 0 === eU || eU.handOverPadFocus(UU, jU)
      }(jU, eU)
    }

    function mU() {
      const {
        t: UU
      } = (0, nU.P)();
      return (0, DU.jsx)(qU.Z, {
        className: "HudFixJoystickButton",
        analyticsClick: {
          id: "hud_layout.fix_joystick"
        },
        onClick: UU => {
          CU(UU.currentTarget), uU.e.setClientEscMenuOptions({
            joystickMode: "fixed_shown"
          })
        },
        children: UU("hudLayout:fixJoystick")
      })
    }
    var kU = eU(1637),
      sU = eU(5099),
      bU = eU(5792),
      MU = eU(13112),
      xU = eU(13119),
      vU = eU(4466),
      PU = eU(4478),
      dU = eU(6252),
      Uj = eU(474),
      jj = eU(13128);
    const ej = UU => ({
      [hU.i]: UU
    });

    function nj(UU) {
      let {
        id: jU,
        slot: eU,
        icon: nU,
        label: OU,
        hidden: pU,
        className: KU,
        face: wU
      } = UU;
      const qU = (0, FU.useRef)(null);
      return (0, FU.useLayoutEffect)((() => {
        wU && qU.current && (0, jj.n)(qU.current, wU)
      }), [wU]), (0, DU.jsxs)("div", {
        className: TU()("TouchKeyHit", `TouchSlot${eU}`, KU, {
          HudPreviewGhost: pU.has(jU)
        }),
        ...ej(jU),
        children: [wU && (0, DU.jsx)("div", {
          ref: qU,
          className: TU()("TouchKey", {
            Labelled: wU.classList.contains("Labelled")
          })
        }), !wU && (0, DU.jsxs)("div", {
          className: TU()("TouchKey", {
            Labelled: void 0 !== OU
          }),
          children: [nU && (0, DU.jsx)(YU.c, {
            name: nU
          }), void 0 !== OU && (0, DU.jsx)("span", {
            className: "TouchKeyLabel",
            children: OU
          })]
        })]
      })
    }

    function Fj(UU) {
      let {
        item: jU,
        selected: eU
      } = UU;
      const nU = (0, FU.useRef)(null);
      return (0, FU.useLayoutEffect)((() => {
        nU.current && (0, jj.n)(nU.current, jU)
      }), [jU]), (0, DU.jsx)("div", {
        ref: nU,
        className: TU()("InvenItem", {
          Selected: eU
        })
      })
    }
    const Oj = {
      emotes: "face-smile",
      perspective: "video",
      settings: "gear"
    };

    function pj(UU) {
      let {
        id: jU,
        hidden: eU,
        parked: nU,
        unslotted: FU
      } = UU;
      return (0, DU.jsx)("div", {
        className: TU()("TopRightIcon", PU.s[jU], {
          HudPreviewGhost: eU.has(jU),
          [vU.c]: void 0 !== nU,
          [vU.g]: FU
        }),
        style: void 0 === nU ? void 0 : {
          "--parked": nU
        },
        children: (0, DU.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          ...ej(jU),
          children: (0, DU.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, DU.jsx)(YU.c, {
              name: Oj[jU]
            })
          })
        })
      })
    }

    function Kj(UU) {
      let {
        portraitPhone: jU,
        hidden: eU,
        moved: nU
      } = UU;
      const FU = [...NU.J].reverse(),
        OU = FU.filter((UU => eU.has(UU) && !nU.has(UU)));
      return (0, DU.jsx)("div", {
        className: TU()("TopRightIcons TouchInGame", {
          Column: jU
        }),
        children: FU.map((UU => {
          const jU = OU.indexOf(UU);
          return (0, DU.jsx)(pj, {
            id: UU,
            hidden: eU,
            parked: jU < 0 ? void 0 : jU,
            unslotted: eU.has(UU) && nU.has(UU)
          }, UU)
        }))
      })
    }

    function Tj() {
      return (0, DU.jsx)("div", {
        className: "SocialBarContainer",
        children: (0, DU.jsx)("div", {
          className: "SocialBarOuter",
          children: (0, DU.jsx)("div", {
            className: "SocialBar",
            children: (0, DU.jsx)("div", {
              className: "CondensedSocialBarInner",
              children: (0, DU.jsx)("div", {
                className: "CondensedSectionsContainer",
                children: (0, DU.jsxs)("div", {
                  className: "CondensedSections",
                  children: [(0, DU.jsxs)("div", {
                    className: "CondensedSection CondensedSectionFriendRequests",
                    children: [(0, DU.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, DU.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, DU.jsx)(YU.c, {
                        name: "user-clock"
                      })
                    })]
                  }), (0, DU.jsx)("div", {
                    className: "SocialBarDividerContainer",
                    children: (0, DU.jsx)("div", {
                      className: "SocialBarDivider"
                    })
                  }), (0, DU.jsxs)("div", {
                    className: "CondensedSection CondensedSectionOnlineFriends",
                    children: [(0, DU.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, DU.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, DU.jsx)(YU.c, {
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
    const wj = [{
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

    function qj(UU) {
      let {
        ghost: jU
      } = UU;
      const {
        t: eU
      } = (0, nU.P)();
      return (0, DU.jsx)("div", {
        className: TU()("EffectInfosWrapper", {
          HudPreviewGhost: jU
        }),
        ...ej("effects"),
        children: wj.map((UU => {
          let {
            icon: jU,
            labelKey: nU,
            level: FU,
            leftMs: OU
          } = UU;
          return (0, DU.jsxs)("div", {
            className: "EffectInfo",
            children: [(0, DU.jsx)("span", {
              className: "EffectInfoIcon HudPreviewEffectIcon",
              children: (0, DU.jsx)(YU.c, {
                name: jU
              })
            }), (0, DU.jsxs)("div", {
              className: TU()("EffectInfoRightSide", {
                Untimed: null === OU
              }),
              children: [(0, DU.jsxs)("div", {
                className: "EffectInfoNameWrapper",
                children: [(0, DU.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: eU(nU)
                }), FU > 1 && (0, DU.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: (0, Uj.N)(FU)
                })]
              }), null !== OU && (0, DU.jsx)("div", {
                className: "EffectInfoDuration SmallTextLight",
                children: (0, Uj.bb)(OU)
              })]
            })]
          }, nU)
        }))
      })
    }
    const uj = {
        J: "JumpKey",
        C: "CrouchKey"
      },
      Aj = {
        P: {
          icon: "crosshairs",
          labelKey: "touchKeys:scope"
        },
        X: {
          icon: "feather-pointed",
          labelKey: "touchKeys:fly"
        }
      },
      lj = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      Jj = {
        0: "swords",
        1: "hammer",
        2: "cube",
        3: "cubes",
        5: "cookie"
      };

    function Wj(UU) {
      let {
        presence: jU,
        portraitPhone: eU,
        hidden: FU,
        actionButtons: OU,
        joystickFixed: pU,
        keysAbove: KU,
        auraBar: qU,
        moved: uU
      } = UU;
      const {
        t: lU
      } = (0, nU.P)(), {
        faces: JU,
        items: WU
      } = jU, aU = UU => ({
        HudPreviewGhost: (0, hU.L)(UU).some((UU => FU.has(UU)))
      });
      return (0, DU.jsxs)("div", {
        className: "InGameUi HudPreviewInGameUi",
        children: [(0, DU.jsx)("div", {
          className: "InGameHeaderContainer Touchscreen",
          children: (0, DU.jsxs)("div", {
            className: "InGameHeader",
            children: [(0, DU.jsx)("div", {
              className: "InGameHeaderLogo",
              children: "bloxd.io"
            }), (0, DU.jsx)("div", {
              className: "InGameHeaderSpacer"
            }), (0, DU.jsx)("div", {
              className: "InGameHeaderGameName",
              children: lU("hudLayout:previewGameName")
            })]
          })
        }), (0, DU.jsx)("div", {
          className: "TopLeftElements",
          children: (0, DU.jsx)("div", {
            className: "InGameHeaderAndChat",
            children: (0, DU.jsxs)("div", {
              className: "Chat",
              children: [(0, DU.jsx)("div", {
                className: "ChatMessages HideScrollbar",
                children: [lU("hudLayout:previewChatLine"), lU("hudLayout:previewChatJoined", {
                  name: "Arthur"
                }), lU("hudLayout:previewChatJoined", {
                  name: "Alex"
                })].map((UU => (0, DU.jsx)("div", {
                  className: "MessageWrapper",
                  children: (0, DU.jsx)("div", {
                    className: "TextFromServer",
                    children: (0, DU.jsx)("div", {
                      className: "IndividualText",
                      children: UU
                    })
                  })
                }, UU)))
              }), (0, DU.jsxs)("div", {
                className: "ChatIcons",
                children: [(0, DU.jsx)("button", {
                  type: "button",
                  tabIndex: -1,
                  className: TU()("ChatIconWrapper SmallTextLight", aU("chat")),
                  ...ej("chat"),
                  children: (0, DU.jsx)(YU.c, {
                    name: "comment-dots",
                    className: "ChatIcon"
                  })
                }), (0, DU.jsx)("div", {
                  className: "QuickChat",
                  children: (0, DU.jsx)("button", {
                    type: "button",
                    tabIndex: -1,
                    className: TU()("QuickChatIconWrapper SmallTextLight", aU("quickChat")),
                    ...ej("quickChat"),
                    children: (0, DU.jsx)(YU.c, {
                      name: "comment-smile",
                      className: "QuickChatIcon"
                    })
                  })
                })]
              })]
            })
          })
        }), (0, DU.jsx)("div", {
          className: "RightElements RightElementsTouchscreen",
          children: (0, DU.jsxs)("div", {
            className: "TopRightElements",
            children: [(0, DU.jsx)("div", {
              className: "TopRightElementsLeft",
              children: (0, DU.jsx)("div", {
                className: "TopRightIconsContainer",
                ...ej("menu"),
                children: (0, DU.jsx)(Kj, {
                  portraitPhone: eU,
                  hidden: FU,
                  moved: uU
                })
              })
            }), AU.featureFlags.useSocialFeatures && (0, DU.jsx)("div", {
              className: "TopRightElementsRight",
              children: (0, DU.jsx)(Tj, {})
            })]
          })
        }), (0, DU.jsx)("div", {
          className: "HudPreviewCrosshair"
        }), (0, DU.jsx)("div", {
          className: "TouchInteractHit HudPreviewInteract",
          children: (0, DU.jsxs)("div", {
            className: "TouchInteractKey",
            ...ej("interact"),
            children: [(0, DU.jsx)("div", {
              className: "TouchInteractIcon",
              children: (0, DU.jsx)(YU.c, {
                name: "hand-back-point-up"
              })
            }), (0, DU.jsx)("div", {
              children: lU("hudLayout:previewInteract")
            })]
          })
        }), (0, DU.jsx)("div", {
          className: "BottomCentre",
          children: (0, DU.jsxs)("div", {
            className: "BottomElements",
            children: [(0, DU.jsx)("div", {
              className: "BottomLeftElements Touch",
              children: (0, DU.jsx)(qj, {
                ghost: FU.has("effects")
              })
            }), (0, DU.jsxs)("div", {
              className: "BottomMiddleElements",
              children: [(0, DU.jsx)("div", {
                className: "BottomScreenStatBarList",
                ...ej("hotbar"),
                children: (0, DU.jsx)("div", {
                  className: "BottomScreenStatBarWrapper",
                  children: (0, DU.jsxs)("div", {
                    className: "BottomScreenStatBarBackground",
                    children: [(0, DU.jsx)("div", {
                      className: "BottomScreenStatBar HealthBar",
                      style: {
                        transform: "scaleX(0.8)",
                        transformOrigin: "left center"
                      }
                    }), (0, DU.jsxs)("div", {
                      className: "BottomScreenStatBarText SmallTextBold",
                      children: [(0, DU.jsx)(YU.c, {
                        name: "heart"
                      }), " 80/100"]
                    })]
                  })
                })
              }), qU && (0, DU.jsxs)("div", {
                className: "AuraBarWrapper",
                children: [(0, DU.jsxs)("div", {
                  className: "AuraBarLabel SmallTextBold",
                  children: [(0, DU.jsx)("img", {
                    className: "AuraBarLabelImage",
                    src: (0, dU.h)("glint"),
                    alt: ""
                  }), (0, DU.jsx)("div", {
                    className: "AuraBarLabelText",
                    children: "0"
                  })]
                }), (0, DU.jsx)(wU.c, {
                  level: 2,
                  surface: "page",
                  className: "AuraBar",
                  children: (0, DU.jsx)("div", {
                    className: "AuraBarBackground",
                    style: {
                      width: "40%"
                    }
                  })
                })]
              }), (0, DU.jsx)("div", {
                className: "HotBarRow",
                children: (0, DU.jsx)("div", {
                  className: TU()("HotBarContainer Touch", {
                    KeysAbove: KU
                  }),
                  children: (0, DU.jsxs)("div", {
                    className: "HotBar",
                    ...ej("hotbar"),
                    children: [(0, DU.jsxs)("div", {
                      className: TU()("TouchInventoryKeys", {
                        NoAuraBar: !qU
                      }),
                      children: [(0, DU.jsx)("div", {
                        className: TU()("TouchInventoryKey ShopKey", aU("shop"), {
                          Hidden: !jU.shop
                        }),
                        ...ej("shop"),
                        children: (0, DU.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, DU.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, DU.jsx)(YU.c, {
                              name: "cart-shopping"
                            })
                          })
                        })
                      }), (0, DU.jsx)("div", {
                        className: TU()("TouchInventoryKey BagKey", aU("bag"), {
                          Hidden: !jU.bag
                        }),
                        ...ej("bag"),
                        children: (0, DU.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, DU.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, DU.jsx)(YU.c, {
                              name: "backpack"
                            })
                          })
                        })
                      })]
                    }), (0, DU.jsxs)("div", {
                      className: "HotBarGameItemsContainer",
                      children: [null !== WU && WU.map(((UU, jU) => (0, DU.jsx)(Fj, {
                        item: UU,
                        selected: UU.classList.contains("Selected")
                      }, jU))), null === WU && lj.map((UU => {
                        const jU = Jj[UU];
                        return (0, DU.jsx)("div", {
                          className: TU()("InvenItem", {
                            Selected: 0 === UU
                          }),
                          children: jU && (0, DU.jsx)("div", {
                            className: "HudPreviewItem",
                            children: (0, DU.jsx)(YU.c, {
                              name: jU
                            })
                          })
                        }, UU)
                      }))]
                    })]
                  })
                })
              })]
            }), (0, DU.jsx)("div", {
              className: "BottomRightElements",
              children: (0, DU.jsxs)("div", {
                className: "TouchComponentsButtons",
                children: [null !== JU && jj.h.map((UU => {
                  const jU = JU[UU];
                  return !jU && "U" === UU && OU && JU.A ? (0, DU.jsx)(nj, {
                    id: "use",
                    slot: UU,
                    icon: "hand-back-point-up",
                    className: "HudPreviewContextSlot",
                    hidden: FU
                  }, UU) : jU && (0, DU.jsx)(nj, {
                    id: jj.g[UU],
                    slot: UU,
                    face: jU,
                    className: uj[UU],
                    hidden: FU
                  }, UU)
                })), (0, jj.r)(jU, OU).map((UU => (0, DU.jsx)(nj, {
                  id: jj.g[UU],
                  slot: UU,
                  icon: Aj[UU].icon,
                  label: lU(Aj[UU].labelKey),
                  className: "HudPreviewContextSlot",
                  hidden: FU
                }, UU))), null === JU && (0, DU.jsxs)(DU.Fragment, {
                  children: [(0, DU.jsx)(nj, {
                    id: "jump",
                    slot: "J",
                    icon: "arrow-up-from-line",
                    className: "JumpKey",
                    hidden: FU
                  }), (0, DU.jsx)(nj, {
                    id: "crouch",
                    slot: "C",
                    icon: "arrow-down-to-line",
                    className: "CrouchKey",
                    hidden: FU
                  }), OU && (0, DU.jsxs)(DU.Fragment, {
                    children: [(0, DU.jsx)(nj, {
                      id: "attack",
                      slot: "A",
                      icon: "swords",
                      hidden: FU
                    }), (0, DU.jsx)(nj, {
                      id: "use",
                      slot: "U",
                      icon: "hand-back-point-up",
                      hidden: FU
                    })]
                  }), (0, jj.j)(OU).map((UU => (0, DU.jsx)(nj, {
                    id: jj.g[UU],
                    slot: UU,
                    icon: Aj[UU].icon,
                    label: lU(Aj[UU].labelKey),
                    hidden: FU
                  }, UU))), (0, DU.jsx)(nj, {
                    id: "game",
                    slot: "G",
                    icon: "bolt",
                    hidden: FU
                  }), (0, DU.jsx)(nj, {
                    id: "zoom",
                    slot: "Z",
                    icon: "magnifying-glass-plus",
                    hidden: FU
                  }), (0, DU.jsx)(nj, {
                    id: "drop",
                    slot: "D",
                    icon: "hand-holding-box",
                    hidden: FU
                  })]
                })]
              })
            })]
          })
        }), (0, DU.jsxs)("div", {
          className: "TouchMovementWrapper",
          children: [(0, DU.jsx)("div", {
            className: "JoystickZone HudPreviewJoystickZone",
            children: (0, DU.jsxs)("div", {
              className: TU()("Joystick Resting HudPreviewJoystick", {
                Floating: !pU
              }),
              ...ej("joystick"),
              children: [(0, DU.jsx)("div", {
                className: "JoystickBase"
              }), (0, DU.jsx)("div", {
                className: "JoystickKnob"
              })]
            })
          }), jU.sprint && (0, DU.jsx)("div", {
            className: TU()("TouchSprintHit", aU("sprint"), {
              AtHome: !pU
            }),
            ...ej("sprint"),
            children: (0, DU.jsx)("div", {
              className: "TouchKey TouchSprintKey Lit",
              children: (0, DU.jsx)(YU.c, {
                name: "person-running"
              })
            })
          })]
        })]
      })
    }
    var aj = eU(1466),
      zj = eU(7058),
      fj = eU(7067);
    const tj = "HudPreviewDoc",
      Hj = {
        hotbar: "TouchHotbar",
        keysAbove: "TouchHotbarKeysAbove",
        bagOnly: "TouchHotbarBagOnly",
        hasShop: "TouchHotbarHasShop",
        hasBag: "TouchHotbarHasBag"
      },
      Dj = new Set([tj, ...Object.values(Hj), ...Object.values(fj.c)]),
      Rj = new Set(NU.z.map(PU.E)),
      Lj = new Set(PU.j),
      Sj = 'style, link[rel="stylesheet"]';

    function cj(UU, jU, eU, nU) {
      const FU = new Map,
        OU = new Set,
        pU = new URL(UU.baseURI).origin,
        KU = jU => {
          var eU;
          if ("LINK" !== jU.nodeName) return !0;
          const nU = null === (eU = jU.getAttribute("href")) || void 0 === eU ? void 0 : eU.trim();
          if (!nU) return !1;
          try {
            return new URL(nU, UU.baseURI).origin === pU
          } catch {
            return !1
          }
        };
      let TU = null;
      const wU = () => {
          TU !== (0 === OU.size) && (TU = 0 === OU.size, null === nU || void 0 === nU || nU(TU))
        },
        qU = UU => {
          const jU = UU.cloneNode(!0);
          if ("LINK" === jU.tagName) {
            OU.add(jU);
            const UU = () => {
              OU.delete(jU), wU()
            };
            jU.addEventListener("load", UU), jU.addEventListener("error", UU), eU && jU.addEventListener("load", eU)
          }
          return jU
        },
        uU = () => {
          const nU = function(UU) {
              const jU = [...UU.body.children].filter((UU => UU.matches(Sj)));
              return [...UU.head.querySelectorAll(Sj), ...jU]
            }(UU).filter(KU),
            pU = new Set(nU);
          for (const [UU, jU] of FU) pU.has(UU) || (jU.remove(), FU.delete(UU), OU.delete(jU));
          let TU = null;
          for (let UU = nU.length - 1; UU >= 0; UU--) {
            const OU = nU[UU];
            let pU = FU.get(OU);
            pU ? "STYLE" === OU.tagName && pU.textContent !== OU.textContent && (pU.textContent = OU.textContent, null === eU || void 0 === eU || eU()) : (pU = qU(OU), FU.set(OU, pU), jU.head.insertBefore(pU, TU)), TU = pU
          }
          wU()
        };
      uU();
      const AU = new MutationObserver(uU);
      return AU.observe(UU.head, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), AU.observe(UU.body, {
        childList: !0
      }), () => {
        AU.disconnect()
      }
    }

    function Nj(UU, jU, eU) {
      const nU = [...UU.documentElement.classList].filter((UU => !Dj.has(UU) && !Lj.has(UU))),
        FU = [...jU.documentElement.classList].filter((UU => Lj.has(UU))),
        OU = [tj, Hj.hotbar, Hj.hasShop, Hj.hasBag, ...Object.values(fj.c)];
      "above" === eU ? OU.push(Hj.keysAbove) : "bagOnly" === eU && OU.push(Hj.bagOnly), jU.documentElement.className = [...nU, ...OU, ...FU].join(" ")
    }
    const Xj = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"],
      oj = ["--in-game-zoom", "--ui-size"];

    function Ej(UU, jU, eU, nU, FU) {
      const OU = (0, NU.C)(eU, nU, "joystick"),
        pU = (0, PU.H)((0, PU.Z)(eU, nU, FU), nU),
        KU = pU.classes.filter((UU => !Rj.has(UU))),
        TU = jU.documentElement,
        wU = eU.hudLayouts[nU].hudSafe,
        qU = (0, PU.P)(wU, window.innerWidth, window.innerHeight, Bj(), wU ? (0, PU.$)(jU) : 0);
      (0, PU.ab)({
        ...pU,
        classes: KU
      }, {
        vars: TU,
        safe: TU,
        classes: TU
      }), TU.style.setProperty("--preview-joystick-shift-left", `${qU[3]}px`), TU.style.setProperty("--preview-joystick-shift-bottom", `${qU[2]}px`), TU.style.setProperty("--preview-joystick-scale", String(OU[2])), (0, zj.e)(TU, jU, eU, nU);
      for (const uU of Xj) TU.style.setProperty(uU, UU.documentElement.style.getPropertyValue(uU) || "0px");
      for (const uU of oj) TU.style.setProperty(uU, UU.documentElement.style.getPropertyValue(uU))
    }

    function Bj() {
      return (0, PU.W)(uU.e.get("notchSize"), window.innerWidth, window.innerHeight)
    }

    function Zj(UU) {
      return (0, PU.z)(Bj(), (0, PU.$)(UU))
    }

    function rj(UU, jU, eU) {
      const nU = UU.documentElement.style,
        FU = (0, PU.S)(jU),
        OU = nU.getPropertyValue(FU);
      try {
        return eU((UU => {
          nU.setProperty(FU, String(UU))
        }))
      } finally {
        "" === OU ? nU.removeProperty(FU) : nU.setProperty(FU, OU)
      }
    }

    function Yj(UU, jU) {
      const [eU, nU] = rj(UU, "hotbar", (jU => {
        const eU = eU => {
          var nU, FU;
          return jU(eU), null !== (nU = null === (FU = UU.querySelector(".HotBarGameItemsContainer")) || void 0 === FU ? void 0 : FU.getBoundingClientRect().width) && void 0 !== nU ? nU : 0
        };
        return [eU(1), eU(NU.h)]
      }));
      return eU <= 0 ? NU.h : Math.min(NU.h, Math.max(1, Math.floor(nU / eU / jU + 1e-6) * jU))
    }
    const Ij = 3,
      Gj = .5,
      hj = UU => UU.right - UU.left;
    const Vj = (UU, jU) => Math.abs((0, MU.c)(UU).x - (0, MU.c)(jU).x) + Math.abs((0, MU.c)(UU).y - (0, MU.c)(jU).y) + Math.abs(hj(UU) - hj(jU));

    function yj(UU, jU, eU, nU, FU) {
      let {
        canKeep: OU = () => !0,
        passes: pU = Ij,
        before: KU
      } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
      const TU = jU.hudLayouts[eU].hudLocked.filter(OU);
      if (0 === TU.length) return jU;
      const wU = [...hU.e].filter((nU => !TU.includes(nU) && (0, NU.C)(UU, eU, nU).join() === (0, NU.C)(jU, eU, nU).join())),
        qU = UU => {
          const jU = (0, MU.Y)(wU.flatMap((jU => UU[jU] ? [UU[jU]] : [])));
          return {
            ...UU,
            cluster: null !== jU && void 0 !== jU ? jU : void 0
          }
        };
      let uU = null;
      const AU = UU => {
          uU = UU;
          const jU = FU(UU);
          return jU && {
            ...jU,
            boxes: qU(jU.boxes)
          }
        },
        lU = KU ? {
          ...KU,
          boxes: qU(KU.boxes)
        } : AU(UU),
        JU = lU && AU(jU);
      if (!lU || !JU) return jU;
      const WU = lU.boxes;
      let aU = JU.boxes;
      const zU = lU.keysAbove !== JU.keysAbove,
        fU = zU || Boolean(lU.shopAlone) !== Boolean(JU.shopAlone),
        tU = new Set(TU.filter((UU => !(0, hU.C)(UU) || !("bag" === UU ? zU : fU))));
      let HU = jU;
      for (let LU = 0; LU < pU && tU.size > 0; LU++) {
        var DU, RU;
        const UU = new Map;
        for (const jU of tU) {
          const FU = WU[jU],
            OU = aU[jU],
            pU = FU && OU ? ij((0, NU.C)(HU, eU, jU), FU, OU, nU) : null;
          pU ? UU.set(jU, pU) : tU.delete(jU)
        }
        if (0 === UU.size) break;
        let FU = HU;
        for (const [jU, nU] of UU) FU = (0, NU.sb)(FU, eU, jU, nU);
        const OU = null === (DU = AU(FU)) || void 0 === DU ? void 0 : DU.boxes;
        if (!OU) return jU;
        let pU = HU;
        for (const [jU, nU] of UU) {
          const UU = OU[jU];
          UU && Vj(WU[jU], UU) < Vj(WU[jU], aU[jU]) - Gj ? pU = (0, NU.sb)(pU, eU, jU, nU) : tU.delete(jU)
        }
        if (pU === HU) break;
        const KU = [...UU.keys()].every((UU => tU.has(UU)));
        HU = KU ? FU : pU;
        const TU = KU ? OU : null === (RU = AU(HU)) || void 0 === RU ? void 0 : RU.boxes;
        if (!TU) return jU;
        aU = TU
      }
      return uU !== HU && FU(HU), HU
    }

    function ij(UU, jU, eU, nU) {
      let [FU, OU, pU] = UU;
      const KU = {};
      hj(eU) > 0 && Math.abs(hj(jU) - hj(eU)) > Gj && (KU.scale = Math.max(NU.l, Math.min(NU.h, pU * hj(jU) / hj(eU))));
      const TU = (0, MU.c)(jU).x - (0, MU.c)(eU).x,
        wU = (0, MU.c)(jU).y - (0, MU.c)(eU).y;
      return (Math.abs(TU) > Gj || Math.abs(wU) > Gj) && (KU.dx = FU + TU / nU.width, KU.dy = OU + wU / nU.height), void 0 === KU.scale && void 0 === KU.dx ? null : KU
    }
    const gj = 40,
      Qj = 5,
      Cj = 6,
      mj = gj / 2,
      kj = 8;
    let sj = 0;

    function bj() {
      return sj > 0
    }
    const Mj = UU => 0 === UU.dx && 0 === UU.dy,
      xj = .001,
      vj = UU => Math.abs(UU.dx) >= 5e-4 || Math.abs(UU.dy) >= 5e-4 ? UU : {
        dx: UU.dx,
        dy: UU.dy < 0 ? -.001 : xj
      };

    function Pj(UU) {
      let {
        preview: jU,
        stageRef: eU,
        ringRef: nU,
        centreLineRef: OU,
        snapCentre: pU,
        ready: KU,
        measure: TU,
        k: wU,
        viewport: qU,
        boxes: uU,
        pieces: AU,
        selected: lU,
        insets: JU,
        layout: WU,
        canMove: aU,
        onSelect: zU,
        onMove: fU
      } = UU;
      const tU = (0, FU.useRef)(null),
        HU = (0, FU.useCallback)((() => null !== tU.current), []),
        DU = (UU, jU) => {
          if (!jU) return null;
          const eU = (0, MU.c)(UU.origin),
            nU = (0, MU.c)(jU),
            FU = (UU.to.dx - UU.from.dx) * qU.width,
            OU = (UU.to.dy - UU.from.dy) * qU.height,
            pU = jU.right - jU.left,
            KU = jU.bottom - jU.top;
          return {
            skew: {
              x: nU.x - eU.x - FU,
              y: nU.y - eU.y - OU
            },
            box: {
              left: eU.x - pU / 2,
              top: eU.y - KU / 2,
              right: eU.x + pU / 2,
              bottom: eU.y + KU / 2
            }
          }
        },
        RU = (UU, eU) => {
          var FU;
          const pU = tU.current;
          if (!pU || pU.pointerId !== UU.pointerId) return;
          tU.current = null, null === (FU = OU.current) || void 0 === FU || FU.classList.remove("Shown", "Snapped");
          const KU = nU.current;
          if (KU && null !== pU.ringStyle && KU.setAttribute("style", pU.ringStyle), eU && pU.moved) {
            const UU = Mj(pU.to) ? null : TU(pU.id),
              jU = UU ? (0, MU.U)(UU, (0, MU.Q)(qU.width, qU.height, JU)) : {
                x: 0,
                y: 0
              },
              eU = {
                dx: pU.to.dx + jU.x / qU.width,
                dy: pU.to.dy + jU.y / qU.height
              },
              nU = Mj(pU.to) ? eU : vj(eU);
            fU(pU.id, nU.dx, nU.dy)
          } else jU(pU.id, null), eU && pU.tapPick && zU(pU.tapPick)
        };
      return {
        busy: HU,
        handlers: {
          onPointerDown: UU => {
            var jU;
            if (!KU || tU.current || !UU.target.closest(".HudPreviewHandle")) return;
            const nU = eU.current.getBoundingClientRect(),
              FU = {
                x: (UU.clientX - nU.left) / wU,
                y: (UU.clientY - nU.top) / wU
              },
              OU = (0, MU.I)(FU, AU, gj / wU),
              pU = null !== lU ? hU.r.get(lU) : void 0,
              TU = void 0 !== pU && null !== (0, MU.I)(FU, AU.filter((UU => {
                let {
                  id: jU
                } = UU;
                return pU.has(jU)
              })), gj / wU),
              qU = "menu" === lU && void 0 !== uU.menu && (0, MU.f)(uU.menu, FU) && ("menu" === OU || null !== OU && (0, vU.s)(OU, WU.hudElements[OU])),
              JU = TU ? lU : qU ? "menu" : null,
              fU = null !== JU,
              HU = null !== JU && void 0 !== JU ? JU : OU;
            if (!HU) return;
            if (function(UU) {
                sj++;
                const jU = eU => {
                  eU.pointerId === UU && (sj = Math.max(0, sj - 1), window.removeEventListener("pointerup", jU, !0), window.removeEventListener("pointercancel", jU, !0))
                };
                window.addEventListener("pointerup", jU, !0), window.addEventListener("pointercancel", jU, !0)
              }(UU.pointerId), !aU(HU)) return void zU(fU && OU ? OU : HU);
            zU(HU);
            const [DU, RU] = null !== (jU = WU.hudElements[HU]) && void 0 !== jU ? jU : [0, 0], LU = {
              dx: DU,
              dy: RU
            }, SU = {
              skew: {
                x: 0,
                y: 0
              },
              box: uU[HU]
            };
            tU.current = {
              id: HU,
              pointerId: UU.pointerId,
              startX: UU.clientX,
              startY: UU.clientY,
              origin: uU[HU],
              from: LU,
              to: LU,
              moved: !1,
              home: Mj(LU) ? {
                centre: (0, MU.c)(uU[HU]),
                anchor: SU
              } : null,
              away: Mj(LU) ? null : SU,
              anchor: SU,
              ringStyle: null,
              tapPick: fU ? OU : null
            }, UU.currentTarget.setPointerCapture(UU.pointerId)
          },
          onPointerMove: UU => {
            const eU = tU.current;
            if (!eU || eU.pointerId !== UU.pointerId) return;
            const FU = UU.clientX - eU.startX,
              KU = UU.clientY - eU.startY;
            if (!eU.moved && Math.hypot(FU, KU) < Qj) return;
            const uU = !eU.moved;
            var AU, lU;
            (eU.moved = !0, uU) && (eU.ringStyle = null !== (AU = null === (lU = nU.current) || void 0 === lU ? void 0 : lU.getAttribute("style")) && void 0 !== AU ? AU : null);
            const WU = (0, MU.Q)(qU.width, qU.height, JU);
            if (!eU.home) {
              var aU;
              eU.to = {
                dx: 0,
                dy: 0
              }, jU(eU.id, eU.to);
              const UU = TU(eU.id),
                nU = null !== (aU = DU(eU, UU)) && void 0 !== aU ? aU : {
                  skew: {
                    x: 0,
                    y: 0
                  },
                  box: eU.origin
                },
                FU = (0, MU.c)(eU.origin);
              eU.home = {
                centre: UU ? (0, MU.c)(UU) : {
                  x: FU.x - eU.from.dx * qU.width,
                  y: FU.y - eU.from.dy * qU.height
                },
                anchor: nU
              }
            }
            const zU = eU.home;
            let fU = !1;
            const HU = UU => {
                fU = !1;
                let nU = (0, MU.q)(UU.box, FU / wU, KU / wU, WU);
                const OU = qU.width / 2;
                if (pU && Math.abs((0, MU.c)(eU.origin).x + nU.x - OU) <= kj / wU) {
                  const jU = OU - (0, MU.c)(eU.origin).x,
                    FU = (0, MU.q)(UU.box, jU, nU.y, WU);
                  fU = Math.abs(FU.x - jU) < .01, fU && (nU = FU)
                }
                const TU = (0, MU.D)(eU.from, nU.x - UU.skew.x, nU.y - UU.skew.y, qU.width, qU.height);
                eU.to = vj(TU), eU.anchor = UU, jU(eU.id, eU.to)
              },
              RU = (0, MU.q)(zU.anchor.box, FU / wU, KU / wU, WU),
              LU = OU.current,
              SU = (0, MU.c)(eU.origin),
              cU = ((0, NU.V)(eU.id) ? mj : Cj) / wU;
            if (Math.abs(SU.x + RU.x - zU.centre.x) <= cU && Math.abs(SU.y + RU.y - zU.centre.y) <= cU) eU.to = {
              dx: 0,
              dy: 0
            }, eU.anchor = zU.anchor, fU = pU && Math.abs(zU.centre.x - qU.width / 2) < 1, jU(eU.id, eU.to);
            else if (eU.away) HU(eU.away);
            else {
              var XU;
              HU(zU.anchor), eU.away = null !== (XU = DU(eU, TU(eU.id))) && void 0 !== XU ? XU : zU.anchor, HU(eU.away)
            }
            null === LU || void 0 === LU || LU.classList.add("Shown"), null === LU || void 0 === LU || LU.classList.toggle("Snapped", fU), (UU => {
              const jU = nU.current;
              if (jU) {
                const {
                  skew: eU,
                  box: nU
                } = UU.anchor;
                jU.style.left = nU.left * wU + "px", jU.style.top = nU.top * wU + "px", jU.style.width = (nU.right - nU.left) * wU + "px", jU.style.height = (nU.bottom - nU.top) * wU + "px", jU.style.translate = `${((UU.to.dx-UU.from.dx)*qU.width+eU.x)*wU}px ${((UU.to.dy-UU.from.dy)*qU.height+eU.y)*wU}px`
              }
            })(eU)
          },
          onPointerUp: UU => {
            RU(UU, !0)
          },
          onPointerCancel: UU => {
            RU(UU, !1)
          }
        }
      }
    }
    var dj = eU(10477),
      Ue = eU(13133),
      je = eU(13155),
      ee = eU(13161),
      ne = eU(13167);
    const Fe = "<!DOCTYPE html><html><head></head><body></body></html>";

    function Oe(UU) {
      return UU.map((UU => {
        let {
          id: jU,
          box: eU
        } = UU;
        return `${jU}:${eU.left},${eU.top},${eU.right},${eU.bottom}`
      })).join(";")
    }

    function pe(UU) {
      const jU = [],
        eU = jU => (0, NU.V)(jU) && !UU.documentElement.classList.contains((0, PU.L)(jU));
      for (const KU of UU.querySelectorAll(`[${hU.i}]`)) {
        if (KU.matches(".TouchInventoryKey.Hidden")) continue;
        const UU = eU(KU.getAttribute(hU.i)) ? KU.querySelector(".ScaleOnHover") : null,
          nU = (null !== UU && void 0 !== UU ? UU : KU).getBoundingClientRect();
        (nU.width > 0 || nU.height > 0) && jU.push({
          id: KU.getAttribute(hU.i),
          box: (0, MU.i)(nU)
        })
      }
      const nU = UU => (0, MU.Y)(jU.filter((jU => {
          let {
            id: eU
          } = jU;
          return UU(eU)
        })).map((UU => {
          let {
            box: jU
          } = UU;
          return jU
        }))),
        FU = {};
      for (const KU of new Set(jU.map((UU => UU.id)))) FU[KU] = nU((UU => UU === KU));
      for (const [KU, TU] of hU.r) {
        const UU = nU((UU => TU.has(UU)));
        UU && (FU[KU] = UU)
      }
      const OU = UU.querySelector(".TouchInventoryKeys"),
        pU = OU ? (0, MU.i)(OU.getBoundingClientRect()) : null;
      return {
        boxes: FU,
        pieces: jU,
        pairHome: pU
      }
    }

    function Ke(UU, jU, eU) {
      const nU = jU.right - jU.left,
        FU = jU.bottom - jU.top;
      return rj(UU, "cluster", (jU => {
        const OU = eU => {
            jU(eU);
            const nU = [...UU.querySelectorAll(`[${hU.i}]:not(.HudPreviewGhost)`)].filter((UU => hU.e.has(UU.getAttribute(hU.i)))).map((UU => (0, MU.i)(UU.getBoundingClientRect()))),
              FU = (0, MU.Y)(nU);
            return FU ? {
              w: FU.right - FU.left,
              h: FU.bottom - FU.top
            } : null
          },
          pU = UU => !UU || UU.w <= nU && UU.h <= FU,
          KU = OU(1),
          TU = OU(NU.h);
        if (!KU || pU(TU)) return NU.h;
        const wU = (UU, jU, eU) => jU > UU ? 1 + (eU - UU) * (NU.h - 1) / (jU - UU) : NU.h;
        let qU = Math.floor(Math.min(NU.h, wU(KU.w, TU.w, nU), wU(KU.h, TU.h, FU)) / eU + 1e-6) * eU;
        for (; qU > 1 && !pU(OU(qU));) qU = Math.round(100 * (qU - eU)) / 100;
        return Math.max(1, qU)
      }))
    }

    function Te(UU) {
      Nj(document, UU, "ends");
      const jU = (0, ne.e)(UU);
      return Nj(document, UU, jU), (0, je.e)(UU, {
        inGame: !1
      }), jU
    }

    function we(UU) {
      return "above" === Te(UU)
    }

    function qe(UU) {
      const jU = UU.querySelector(".TouchInventoryKey.ShopKey");
      return null !== jU && "1" === getComputedStyle(jU).getPropertyValue("--touch-shop-above").trim()
    }

    function ue(UU, jU) {
      let {
        layout: eU,
        orientation: nU,
        viewport: OU,
        replicaKey: pU,
        joystickFixed: KU,
        busy: TU
      } = jU;
      const [wU, qU] = (0, FU.useState)(null), [uU, AU] = (0, FU.useState)({
        boxes: {},
        pieces: []
      }), [lU, JU] = (0, FU.useState)({
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }), [WU, aU] = (0, FU.useState)("ends"), [zU, fU] = (0, FU.useState)(!1), [tU, HU] = (0, FU.useState)(!1), DU = (0, FU.useCallback)((UU => {
        fU(UU), UU && HU(!0)
      }), []), RU = eU.hudLayouts[nU].hudSafe;
      (0, FU.useLayoutEffect)((() => function(UU, jU) {
        const eU = UU.contentDocument;
        try {
          eU.open(), eU.write(Fe), eU.close()
        } catch {
          const eU = () => {
            const nU = UU.contentDocument;
            "about:srcdoc" === (null === nU || void 0 === nU ? void 0 : nU.URL) && "complete" === nU.readyState && (UU.removeEventListener("load", eU), jU(nU))
          };
          return UU.addEventListener("load", eU), UU.srcdoc = Fe, () => {
            UU.removeEventListener("load", eU)
          }
        }
        return jU(eU), () => {}
      }(UU.current, qU)), [UU]);
      const LU = (0, FU.useCallback)((() => {
          wU && ((0, vU.w)(wU), AU(pe(wU)), JU(function(UU, jU) {
            const eU = Zj(UU),
              [nU, FU, OU, pU] = jU ? (0, PU.A)(jU, window.innerWidth, window.innerHeight, eU) : eU;
            return {
              top: nU,
              right: FU,
              bottom: OU,
              left: pU
            }
          }(wU, RU)))
        }), [wU, RU]),
        SU = (0, FU.useCallback)((() => {
          wU && aU(Te(wU))
        }), [wU]),
        cU = (0, FU.useRef)((() => {}));
      return cU.current = () => {
        SU(), TU() || LU()
      }, (0, FU.useLayoutEffect)((() => {
        if (wU) return cj(document, wU, (() => {
          cU.current()
        }), DU)
      }), [wU, DU]), (0, FU.useLayoutEffect)(SU, [SU, OU]), (0, FU.useLayoutEffect)((() => {
        wU && (Nj(document, wU, WU), Ej(document, wU, eU, nU, KU), SU(), LU())
      }), [wU, eU, nU, WU, pU, KU, OU, LU, SU]), (0, FU.useEffect)((() => {
        var UU;
        if (!wU) return;
        const jU = new ResizeObserver((() => {
          TU() || LU()
        }));
        for (const eU of wU.querySelectorAll(`[${hU.i}]`)) jU.observe(eU);
        return null === (UU = wU.fonts) || void 0 === UU || UU.ready.then(LU), () => {
          jU.disconnect()
        }
      }), [wU, LU, TU, pU]), {
        doc: wU,
        boxes: uU.boxes,
        pieces: uU.pieces,
        insets: lU,
        keysAbove: "above" === WU,
        ready: zU,
        settled: tU
      }
    }
    const Ae = 250,
      le = 18,
      Je = 7.5,
      We = 14,
      ae = ["Above", "Below", "Left", "Right"];

    function ze(UU, jU, eU, nU, FU) {
      const OU = eU[UU],
        pU = (OU.left + OU.right) / 2,
        KU = (OU.top + OU.bottom) / 2,
        TU = (jU.length * Je + We) / nU,
        wU = le / nU,
        qU = {
          Above: {
            left: pU - TU / 2,
            top: OU.top - wU,
            right: pU + TU / 2,
            bottom: OU.top
          },
          Below: {
            left: pU - TU / 2,
            top: OU.bottom,
            right: pU + TU / 2,
            bottom: OU.bottom + wU
          },
          Left: {
            left: OU.left - TU,
            top: KU - wU / 2,
            right: OU.left,
            bottom: KU + wU / 2
          },
          Right: {
            left: OU.right,
            top: KU - wU / 2,
            right: OU.right + TU,
            bottom: KU + wU / 2
          }
        },
        uU = function(UU, jU) {
          return Object.keys(UU).filter((UU => UU !== jU)).map((jU => UU[jU]))
        }(eU, UU),
        AU = {
          left: 0,
          top: 0,
          right: FU.width,
          bottom: FU.height
        };
      return ae[(0, MU.z)(ae.map((UU => qU[UU])), uU, {
        bounds: AU
      })]
    }

    function fe(UU) {
      var jU;
      const {
        layout: eU,
        orientation: OU,
        selected: pU,
        onSelect: KU,
        onMove: wU,
        canMove: qU,
        actionButtons: uU,
        joystickFixed: AU,
        presence: lU,
        keyNames: JU,
        maxHeight: aU,
        apiRef: zU
      } = UU, {
        t: fU
      } = (0, nU.P)(), tU = function() {
        const [UU, jU] = (0, sU.e)();
        return (0, FU.useMemo)((() => ({
          width: UU,
          height: jU
        })), [UU, jU])
      }(), HU = (null !== (jU = (0, WU.d)("maxAuraLevel")) && void 0 !== jU ? jU : 0) > 0, RU = eU.hudLayouts[OU], LU = (0, FU.useRef)(null), SU = (0, FU.useRef)(null), cU = (0, FU.useRef)(null), XU = (0, FU.useRef)(null), oU = (0, FU.useRef)(null), EU = (0, FU.useRef)(null), BU = (0, bU.e)(LU).width, rU = BU > 0 ? (0, MU.M)(BU, tU.width, tU.height, aU) : 0, IU = (0, FU.useRef)((() => !1)), GU = (0, FU.useCallback)((() => IU.current()), []), VU = `${uU}:${AU}:${HU}`, {
        doc: yU,
        boxes: iU,
        pieces: gU,
        insets: QU,
        keysAbove: CU,
        ready: mU,
        settled: kU
      } = ue(cU, {
        layout: eU,
        orientation: OU,
        viewport: tU,
        replicaKey: VU,
        joystickFixed: AU,
        busy: GU
      }), dU = (0, FU.useCallback)((function(UU) {
        yU && function(UU, jU, eU, nU, FU) {
          Ej(document, UU, jU, eU, nU), "shop" === FU ? we(UU) : ("bag" !== FU && "inventory" !== FU && "hotbar" !== FU || (0, Ue.d)(UU), (0, ee.m)(UU))
        }(yU, UU, OU, AU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
      }), [yU, OU, AU]), Uj = (0, FU.useCallback)((UU => {
        if (!yU || !kU) return null;
        dU(UU);
        const jU = we(yU),
          eU = function(UU, jU) {
            let {
              boxes: eU,
              pieces: nU,
              pairHome: FU
            } = UU;
            const OU = nU.find((UU => hU.p.has(UU.id)));
            if (!OU || !FU) return eU;
            const pU = (0, MU.c)(FU),
              KU = jU(OU.id),
              TU = hj(OU.box) / KU / 2,
              wU = (OU.box.bottom - OU.box.top) / KU / 2;
            return {
              ...eU,
              inventory: {
                left: pU.x - TU,
                top: pU.y - wU,
                right: pU.x + TU,
                bottom: pU.y + wU
              }
            }
          }(pe(yU), (jU => (0, NU.C)(UU, OU, jU)[2]));
        return {
          boxes: eU,
          keysAbove: jU,
          shopAlone: qe(yU)
        }
      }), [yU, kU, dU, OU]), jj = (0, FU.useRef)(null), ej = (0, FU.useRef)(null), nj = (0, FU.useRef)(eU);
      nj.current = eU;
      const Fj = (0, FU.useCallback)((() => {
        null !== jj.current && (cancelAnimationFrame(jj.current), jj.current = null)
      }), []);
      (0, FU.useEffect)((() => Fj), [eU, Fj]);
      const Oj = (0, FU.useRef)(-1 / 0),
        {
          lockable: pj
        } = UU,
        Kj = (0, FU.useCallback)((function(UU) {
          let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (dU(UU, jU), Oj.current = performance.now(), !kU || 0 === eU.hudLayouts[OU].hudLocked.length) return;
          const nU = eU;
          Fj(), jj.current = requestAnimationFrame((() => {
            var eU;
            if (jj.current = null, nj.current !== nU) return;
            const FU = (null === (eU = ej.current) || void 0 === eU ? void 0 : eU.from) === nU ? ej.current.measured : Uj(nU);
            FU && (ej.current = {
              from: nU,
              measured: FU
            }), dU(FU ? yj(nU, UU, OU, tU, Uj, {
              canKeep: pj,
              passes: 1,
              before: FU
            }) : UU, jU)
          }))
        }), [dU, kU, eU, OU, tU, Uj, pj, Fj]),
        Tj = Pj({
          preview: (UU, jU) => {
            jU ? Kj((0, NU.sb)(eU, OU, UU, jU), UU) : (Fj(), dU(eU, UU))
          },
          stageRef: SU,
          ringRef: XU,
          centreLineRef: oU,
          snapCentre: eU.hudSnapCentre,
          ready: kU,
          measure: UU => {
            const jU = yU && mU ? pe(yU).boxes[UU] : void 0;
            return jU && (0, MU.k)(jU, tU.width, tU.height) ? jU : null
          },
          k: rU,
          viewport: tU,
          boxes: iU,
          pieces: gU,
          selected: pU,
          insets: QU,
          layout: RU,
          canMove: qU,
          onSelect: KU,
          onMove: (UU, jU, eU) => {
            Fj(), wU(UU, jU, eU)
          }
        });
      (0, FU.useLayoutEffect)((() => {
        IU.current = Tj.busy
      }), [Tj.busy]);
      const wj = (0, FU.useRef)([]),
        qj = (0, FU.useRef)(RU.hudElements);
      (0, FU.useEffect)((() => {
        for (const FU of Object.keys(RU.hudElements)) {
          var UU, jU, eU, nU;
          (null !== (UU = null === (jU = RU.hudElements[FU]) || void 0 === jU ? void 0 : jU[2]) && void 0 !== UU ? UU : 1) > (null !== (eU = null === (nU = qj.current[FU]) || void 0 === nU ? void 0 : nU[2]) && void 0 !== eU ? eU : 1) && qU(FU) && !(0, vU.s)(FU, RU.hudElements[FU]) && wj.current.push(...(0, hU.K)(FU, CU, qU))
        }
        qj.current = RU.hudElements
      }), [RU.hudElements, qU, CU]), (0, FU.useEffect)((() => {
        if (!mU) return;
        const UU = (0, MU.Q)(tU.width, tU.height, QU);
        for (const eU of (0, hU.G)(wj.current.splice(0), iU, UU, qU)) {
          const nU = iU[eU];
          if (!nU || Tj.busy() || !(0, MU.k)(nU, tU.width, tU.height)) continue;
          const FU = (0, MU.U)(nU, UU);
          if (0 !== FU.x || 0 !== FU.y) {
            var jU;
            const [UU, nU] = null !== (jU = RU.hudElements[eU]) && void 0 !== jU ? jU : [0, 0];
            wU(eU, UU + FU.x / tU.width, nU + FU.y / tU.height, !0)
          }
        }
      }), [iU, mU]), (0, FU.useImperativeHandle)(zU, (() => ({
        setScale: (UU, jU) => {
          Kj((0, NU.sb)(eU, OU, UU, {
            scale: jU
          }))
        },
        setKeyStyle: UU => {
          dU({
            ...eU,
            ...UU
          })
        },
        keepLocks: (UU, jU) => (Fj(), yj(UU, jU, OU, tU, Uj, {
          canKeep: pj
        })),
        setSafe: UU => {
          const jU = (0, PU.A)(UU, tU.width, tU.height, Zj(null !== yU && void 0 !== yU ? yU : document));
          Kj((0, NU.xb)(eU, OU, UU)), EU.current && (EU.current.style.inset = jU.map((UU => UU * rU + "px")).join(" "))
        }
      })), [dU, Kj, Uj, Fj, pj, yU, eU, OU, tU, rU]);
      const uj = (0, NU.u)(RU.hudElements),
        Aj = pU ? iU[pU] : void 0,
        lj = pU ? (0, hU.z)(pU, uU, fU, JU) : "",
        Jj = pU ? (0, xU.h)(pU, gU, RU) : [],
        zj = new Set((0, vU.r)(RU.hudElements)),
        fj = Jj.join(),
        tj = (0, FU.useRef)(UU.onReady);
      tj.current = UU.onReady, (0, FU.useEffect)((() => {
        var UU;
        null === (UU = tj.current) || void 0 === UU || UU.call(tj, kU)
      }), [kU]);
      const Hj = (0, FU.useRef)(UU.onMeasured);
      (0, FU.useLayoutEffect)((() => {
        Hj.current = UU.onMeasured
      }));
      const Dj = (0, FU.useRef)({
          layout: null,
          input: "",
          caps: {}
        }),
        Rj = [Oe(gU), tU.width, tU.height, QU.top, QU.right, QU.bottom, QU.left, mU, VU].join("|");
      (0, FU.useEffect)((() => {
        const UU = fj ? fj.split(",") : [],
          jU = () => {
            var jU;
            null === (jU = Hj.current) || void 0 === jU || jU.call(Hj, iU, UU, Dj.current.caps)
          };
        let eU;
        const nU = () => {
          const UU = nj.current;
          if (!yU || UU === Dj.current.layout && Rj === Dj.current.input) return !1;
          const FU = Oj.current + Ae - performance.now();
          return UU === Dj.current.layout && (FU > 0 || GU()) ? (eU = setTimeout((() => {
            nU() && jU()
          }), Math.max(FU, Ae / 4)), !1) : (Dj.current = {
            layout: UU,
            input: Rj,
            caps: {
              hotbar: Yj(yU, NU.m),
              cluster: Ke(yU, (0, MU.Q)(tU.width, tU.height, QU), NU.m)
            }
          }, !0)
        };
        return nU(), jU(), () => {
          clearTimeout(eU)
        }
      }), [iU, fj, yU, tU, QU, Rj, GU]);
      const Lj = UU => ({
        left: UU.left * rU,
        top: UU.top * rU,
        width: (UU.right - UU.left) * rU,
        height: (UU.bottom - UU.top) * rU
      });
      return (0, DU.jsx)("div", {
        ref: LU,
        className: "HudPreviewBox",
        style: {
          height: tU.height * rU
        },
        children: (0, DU.jsxs)("div", {
          ref: SU,
          className: "HudPreviewStage",
          style: {
            width: tU.width * rU,
            height: tU.height * rU
          },
          children: [(0, DU.jsx)("iframe", {
            ref: cU,
            className: "HudPreviewFrame",
            title: fU("hudLayout:preview"),
            "aria-hidden": !0,
            tabIndex: -1,
            style: {
              width: tU.width,
              height: tU.height,
              transform: `scale(${rU})`
            }
          }), yU && (0, ZU.createPortal)((0, DU.jsx)(Wj, {
            presence: lU,
            portraitPhone: (0, aj.s)(tU.width, tU.height),
            hidden: uj,
            actionButtons: uU,
            joystickFixed: AU,
            keysAbove: CU,
            auraBar: HU,
            moved: zj
          }), yU.body), (0, DU.jsxs)("div", {
            className: "HudPreviewOverlay",
            ...Tj.handlers,
            ...dj.b,
            children: [(0, DU.jsx)("div", {
              ref: EU,
              className: "HudPreviewSafeZone",
              style: {
                top: QU.top * rU,
                right: QU.right * rU,
                bottom: QU.bottom * rU,
                left: QU.left * rU
              }
            }), gU.map(((UU, jU) => {
              let {
                id: eU,
                box: nU
              } = UU;
              return (0, DU.jsx)("div", {
                className: "HudPreviewHandle",
                style: Lj((0, MU.t)(nU, gj / rU))
              }, `${eU}:${jU}`)
            })), RU.hudLocked.map((UU => {
              const jU = iU[UU];
              return jU && (0, DU.jsx)("span", {
                className: "HudPreviewLockBadge",
                style: {
                  left: jU.right * rU,
                  top: jU.top * rU
                },
                children: (0, DU.jsx)(YU.c, {
                  name: "lock"
                })
              }, UU)
            })), (0, DU.jsx)("div", {
              ref: oU,
              className: "HudPreviewCentreLine",
              style: {
                left: tU.width / 2 * rU
              }
            }), pU && Aj && (0, DU.jsx)("div", {
              ref: XU,
              className: TU()("HudPreviewRing", {
                Fixed: !qU(pU),
                Overlap: Jj.length > 0
              }),
              style: Lj(Aj),
              children: (0, DU.jsx)("span", {
                className: TU()("HudPreviewRingLabel", ze(pU, lj, iU, rU, tU)),
                children: lj
              })
            })]
          })]
        })
      })
    }
    var te = eU(5801);
    const He = "hudFullScreen";

    function De(UU) {
      let {
        onClose: jU,
        onUndo: eU,
        undoSteps: OU,
        closePopup: pU,
        children: KU,
        ...wU
      } = UU;
      const {
        t: uU
      } = (0, nU.P)(), AU = (0, FU.useRef)(null);
      (0, kU.r)("popup", AU, jU),
      function(UU) {
        const jU = (0, FU.useRef)(UU);
        jU.current = UU, (0, FU.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [He]: !0
          }, "");
          let UU = !1;
          const eU = () => {
            UU = !0, jU.current()
          };
          return window.addEventListener("popstate", eU), () => {
            var jU;
            window.removeEventListener("popstate", eU), !UU && null !== (jU = window.history.state) && void 0 !== jU && jU[He] && window.history.back()
          }
        }), [])
      }(jU), (0, FU.useEffect)((() => {
        function UU(UU) {
          if ("Escape" === UU.key) {
            if (UU.stopPropagation(), UU.repeat) return;
            (null !== pU && void 0 !== pU ? pU : jU)()
          }
        }
        return window.addEventListener("keydown", UU, !0), () => {
          window.removeEventListener("keydown", UU, !0)
        }
      }), [jU, pU]);
      const [lU, JU] = (0, FU.useState)(!1), {
        onReady: WU
      } = wU, aU = (0, FU.useCallback)((UU => {
        JU(UU), null === WU || void 0 === WU || WU(UU)
      }), [WU]), zU = (0, FU.useRef)(null), fU = (0, FU.useRef)(null);
      (0, te.e)(zU, !lU), (0, te.e)(fU, !lU);
      const tU = (0, FU.useRef)(null),
        HU = (0, bU.e)(tU).height;
      return (0, ZU.createPortal)((0, DU.jsxs)("div", {
        ref: AU,
        className: TU()("HudFullScreenEditor TooltipLayer", {
          Upright: "portrait" === wU.orientation
        }),
        children: [(0, DU.jsxs)("div", {
          className: "HudEditorSide",
          children: [(0, DU.jsxs)("div", {
            className: "HudEditorHead",
            children: [(0, DU.jsx)("div", {
              ref: zU,
              children: (0, DU.jsx)(qU.Z, {
                className: "HudEditorUndo",
                disabled: 0 === OU,
                analyticsClick: {
                  id: "hud_layout.undo"
                },
                onClick: eU,
                children: uU("hudLayout:undo")
              })
            }), (0, DU.jsx)(qU.f, {
              className: "HudEditorDone",
              onClick: jU,
              padDefaultFocus: !0,
              children: uU("hudLayout:done")
            })]
          }), (0, DU.jsx)("div", {
            ref: fU,
            className: "HudEditorScroll",
            children: KU
          })]
        }), (0, DU.jsx)("div", {
          ref: tU,
          className: "HudEditorStage",
          children: HU > 0 && (0, DU.jsx)(fe, {
            ...wU,
            maxHeight: HU,
            onReady: aU
          })
        })]
      }), document.body)
    }
    var Re = eU(13170);
    const Le = [{
        colour: eU(4403).c,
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
      Se = 250;

    function ce(UU) {
      let {
        colour: jU,
        previewApi: eU,
        flushRef: OU
      } = UU;
      const {
        t: pU
      } = (0, nU.P)(), [KU, TU] = (0, FU.useState)(null), wU = (0, FU.useRef)(null), qU = (0, FU.useRef)(), uU = (0, FU.useRef)(!1), AU = (0, FU.useCallback)((() => {
        clearTimeout(qU.current), null !== wU.current && ((0, NU.db)(wU.current), wU.current = null)
      }), []);
      (0, FU.useEffect)((() => AU), [AU]);
      const lU = (0, FU.useCallback)((() => {
        AU(), TU(null)
      }), [AU]);
      return (0, FU.useImperativeHandle)(OU, (() => lU), [lU]), (0, DU.jsx)(Re.b, {
        label: pU("hudLayout:keyColour"),
        value: null !== KU && void 0 !== KU ? KU : jU,
        swatches: Le.map((UU => ({
          colour: UU.colour,
          label: pU(`hudLayout:keyColour_${UU.name}`)
        }))),
        customLabel: pU("hudLayout:keyColourCustom"),
        onChange: UU => {
          var jU;
          wU.current = UU, TU(UU), null === (jU = eU.current) || void 0 === jU || jU.setKeyStyle({
            hudKeyColour: UU
          }), clearTimeout(qU.current), qU.current = setTimeout(lU, Se), uU.current || (uU.current = !0, (0, SU.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: "colour"
          }))
        }
      })
    }
    const Ne = ".HudEditorScroll",
      Xe = 150,
      oe = 1500;
    const Ee = UU => `${Math.round(100*UU)}%`;

    function Be(UU) {
      let {
        info: jU,
        tuple: eU,
        props: FU
      } = UU;
      const {
        t: OU
      } = (0, nU.P)();
      return (0, DU.jsx)(JU.i, {
        name: OU("hudLayout:size"),
        min: NU.l,
        max: NU.h,
        step: NU.m,
        initValue: eU[2],
        disabled: FU.locked.has(jU.id),
        selectableMax: FU.scaleCaps[jU.id],
        cappedNote: OU("hudLayout:sizeCapped"),
        format: Ee,
        onChange: UU => {
          FU.onScalePreview(jU.id, UU)
        },
        onChangeComplete: UU => {
          FU.onScale(jU.id, UU)
        }
      })
    }

    function Ze(UU) {
      const {
        t: jU
      } = (0, nU.P)(), {
        present: eU,
        elements: OU,
        selected: pU,
        onSelect: KU,
        onHidden: wU,
        onReset: qU,
        note: uU,
        actionButtons: AU,
        keyNames: lU,
        locked: JU,
        lockable: WU,
        onLocked: aU
      } = UU, {
        rowIconsOpen: zU,
        onRowIconsOpen: fU
      } = UU, tU = (0, FU.useRef)(null), HU = null !== pU && (zU || !(0, NU.V)(pU));
      return (0, FU.useEffect)((() => {
        var UU;
        const jU = pU ? null === (UU = tU.current) || void 0 === UU ? void 0 : UU.querySelector(`[data-hud-row="${pU}"]`) : null;
        if (!jU) return;
        const eU = jU.closest(Ne),
          nU = performance.now();
        let FU = null;
        const OU = () => {
            clearInterval(TU), null === eU || void 0 === eU || eU.removeEventListener("scroll", KU)
          },
          KU = () => {
            bj() || OU()
          },
          TU = setInterval((() => {
            const UU = performance.now();
            UU - nU > oe ? OU() : bj() ? FU = null : null === FU ? FU = UU : UU - FU >= Xe && (OU(), function(UU) {
              const jU = UU.closest(Ne);
              if (!jU) return;
              const {
                top: eU,
                bottom: nU
              } = jU.getBoundingClientRect(), FU = eU + 8, OU = nU - 8, pU = UU.getBoundingClientRect();
              pU.top < FU ? jU.scrollBy({
                top: pU.top - FU,
                behavior: "smooth"
              }) : pU.bottom > OU && jU.scrollBy({
                top: Math.min(pU.bottom - OU, pU.top - FU),
                behavior: "smooth"
              })
            }(jU))
          }), 50);
        return null === eU || void 0 === eU || eU.addEventListener("scroll", KU, {
          passive: !0
        }), OU
      }), [pU, HU]), (0, DU.jsx)("div", {
        ref: tU,
        className: "SettingBoxGroup HudElementList",
        children: hU.l.filter((UU => eU.has(UU.id) && (zU || !(0, NU.V)(UU.id)))).map((eU => {
          const nU = (0, NU.G)(OU, eU.id),
            FU = (0, NU.v)(OU, eU.id),
            tU = eU.id === pU,
            HU = uU(eU.id, tU);
          return (0, DU.jsxs)("div", {
            "data-hud-row": eU.id,
            className: TU()("SettingBox HudElementRow", {
              Open: tU,
              Hidden: FU,
              Child: void 0 !== eU.parent,
              Grandchild: (0, hU.v)(eU.id).length > 1
            }),
            children: [(0, DU.jsxs)("div", {
              className: "HudElementRowHead",
              children: [(0, DU.jsx)("button", {
                type: "button",
                className: "HudElementRowName",
                "aria-expanded": tU,
                onClick: () => {
                  KU(eU.id)
                },
                children: (0, DU.jsxs)("span", {
                  className: "HudElementRowLabel",
                  children: [(0, hU.z)(eU.id, AU, jU, lU), 1 !== nU[2] && !tU && (0, DU.jsxs)(DU.Fragment, {
                    children: [" ", (0, DU.jsx)("span", {
                      className: "HudElementRowSize",
                      children: Ee(nU[2])
                    })]
                  }), " ", (0, DU.jsx)("span", {
                    className: "HudElementRowChevron",
                    children: "\u25be"
                  })]
                })
              }), (0, DU.jsx)(gU, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: eU.id,
                actionButtons: AU,
                keyNames: lU,
                locked: JU.has(eU.id),
                lockable: WU(eU.id),
                onLocked: aU
              }), "menu" === eU.id && (0, DU.jsx)(QU, {
                className: "HudElementRowIcon",
                open: zU,
                name: (0, hU.z)(eU.id, AU, jU, lU),
                onToggle: fU
              }), "menu" !== eU.id && (0, DU.jsx)(yU, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: eU.id,
                elements: OU,
                actionButtons: AU,
                keyNames: lU,
                onHidden: wU
              }), (0, DU.jsx)(iU, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                onlyWhenMoved: !0,
                locked: JU.has(eU.id),
                id: eU.id,
                elements: OU,
                actionButtons: AU,
                keyNames: lU,
                onReset: qU
              })]
            }), tU && (0, DU.jsx)(Be, {
              info: eU,
              tuple: nU,
              props: UU
            }), HU && (0, DU.jsx)("div", {
              className: "HudElementNote",
              children: HU
            })]
          }, eU.id)
        }))
      })
    }
    var re = eU(7051);
    const Ye = 2,
      Ie = UU => {
        const jU = PU.u * ("sides" === UU ? window.innerWidth : window.innerHeight);
        return Math.min(64, Math.floor(jU / Ye) * Ye)
      };

    function Ge(UU, jU, eU) {
      const [nU, FU, OU, pU] = UU;
      return "sides" === jU ? [nU, eU, OU, eU] : [eU, FU, eU, pU]
    }
    const he = [null, null, null, null],
      Ve = UU => `${UU}px`;

    function ye(UU) {
      let {
        safe: jU,
        onPreview: eU,
        onCommit: OU
      } = UU;
      const {
        t: pU
      } = (0, nU.P)(), KU = (0, PU.A)(null !== jU && void 0 !== jU ? jU : he, window.innerWidth, window.innerHeight, Zj(document).map(Math.round)), TU = (0, FU.useRef)(null !== jU && void 0 !== jU ? jU : he);
      TU.current = null !== jU && void 0 !== jU ? jU : he;
      const wU = UU => {
        const jU = Math.min(Ie(UU), "sides" === UU ? Math.max(KU[1], KU[3]) : Math.max(KU[0], KU[2]));
        return (0, DU.jsx)(JU.i, {
          name: pU("sides" === UU ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
          min: 0,
          max: Ie(UU),
          step: Ye,
          initValue: jU,
          format: Ve,
          onChange: jU => {
            eU(Ge(TU.current, UU, jU))
          },
          onChangeComplete: nU => {
            if (nU === jU) return void eU(TU.current);
            const FU = Ge(TU.current, UU, nU);
            TU.current = FU, OU(FU), (0, SU.reportAnalyticsClick)({
              id: "hud_layout.safe_zone",
              value: UU
            })
          }
        })
      };
      return (0, DU.jsxs)("div", {
        className: "SettingBoxGroup HudSafeZone",
        children: [(0, DU.jsxs)("div", {
          className: "SettingBox HudSafeZoneHeader",
          children: [(0, DU.jsx)("div", {
            children: pU("hudLayout:safeZone")
          }), (0, DU.jsx)(qU.Z, {
            active: null === jU,
            pressed: null === jU,
            onClick: () => {
              OU(null)
            },
            children: pU("hudLayout:safeZoneAuto")
          })]
        }), wU("sides"), wU("ends")]
      })
    }
    const ie = 50;
    const ge = {
      cluster: "hudLayout:clusterNote",
      inventory: "hudLayout:inventoryNote",
      menu: "hudLayout:menuNote",
      sprint: "hudLayout:sprintNote",
      effects: "hudLayout:effectsNote",
      zoom: "hudLayout:zoomNote",
      drop: "hudLayout:dropNote"
    };

    function Qe(UU) {
      let {
        onClose: jU
      } = UU;
      const {
        t: eU
      } = (0, nU.P)(), OU = (0, NU.rb)(), {
        clientEscMenuOptions: pU
      } = (0, uU.p)(["clientEscMenuOptions"]), KU = (0, XU.h)(), TU = OU.hudLayouts[KU], [wU, AU] = (0, FU.useState)(null), {
        rowIconsOpen: lU,
        onRowIconsOpen: WU,
        select: aU
      } = function(UU, jU) {
        const [eU, nU] = (0, FU.useState)((() => NU.J.some((jU => void 0 !== UU.hudElements[jU] || UU.hudLocked.includes(jU))))), OU = (0, FU.useCallback)((UU => {
          jU(UU), (0, NU.V)(UU) && nU(!0)
        }), [jU]);
        return {
          rowIconsOpen: eU,
          onRowIconsOpen: nU,
          select: OU
        }
      }(TU, AU), [zU, fU] = (0, FU.useState)([]), [tU, HU] = (0, FU.useState)(null), [RU, LU] = function() {
        const [UU, jU] = (0, FU.useState)({}), eU = (0, FU.useCallback)((UU => {
          jU((jU => [...new Set([...Object.keys(jU), ...Object.keys(UU)])].every((eU => jU[eU] === UU[eU])) ? jU : UU))
        }), []);
        return [UU, eU]
      }(), cU = (0, FU.useCallback)(((UU, jU, eU) => {
        fU(jU), LU(eU);
        const nU = Object.keys(UU);
        HU((UU => (null === UU || void 0 === UU ? void 0 : UU.size) === nU.length && nU.every((jU => UU.has(jU))) ? UU : new Set(nU)))
      }), [LU]), {
        gameState: oU
      } = (0, uU.p)(["gameState"]), [EU] = (0, FU.useState)((() => "inGame" === oU ? (0, jj.v)(document) : jj.d)), BU = (0, FU.useRef)(null), ZU = (0, re.r)(pU.joystickMode), rU = pU.touchActionButtons, IU = (0, FU.useMemo)((() => (0, jj.t)(EU, rU)), [EU, rU]), GU = (0, FU.useMemo)((() => new Set((0, jj.r)(EU, rU).map((UU => jj.g[UU])))), [EU, rU]);
      (0, FU.useEffect)((() => {
        (0, SU.reportAnalyticsClick)({
          id: "hud_layout.open"
        })
      }), []);
      const VU = function(UU, jU) {
          const eU = (0, FU.useRef)([]),
            nU = (0, FU.useRef)(UU),
            [OU, pU] = (0, FU.useState)(0),
            KU = (0, FU.useCallback)((UU => {
              UU !== nU.current && (eU.current.push(nU.current), eU.current.length > ie && eU.current.shift(), nU.current = UU, pU(eU.current.length))
            }), []);
          (0, FU.useEffect)((() => {
            KU((0, NU.r)())
          }), [UU, KU]), (0, FU.useEffect)((() => {
            eU.current = [], pU(0)
          }), [jU]);
          const TU = (0, FU.useCallback)((UU => {
            KU((0, NU.r)()), UU() && (nU.current = (0, NU.r)())
          }), [KU]);
          return {
            steps: OU,
            onUndo: (0, FU.useCallback)((() => {
              KU((0, NU.r)());
              const UU = eU.current.pop();
              pU(eU.current.length), UU && TU((() => (0, NU.mb)(UU)))
            }), [KU, TU]),
            amend: TU
          }
        }(OU, KU),
        yU = (0, FU.useRef)(null),
        [iU, gU] = (0, FU.useState)(!1),
        QU = (0, FU.useCallback)((() => {
          gU(!1)
        }), []),
        CU = (0, FU.useMemo)((() => new Set(TU.hudLocked)), [TU.hudLocked]),
        kU = UU => {
          var jU, eU;
          const nU = (0, NU.r)(),
            FU = UU(nU);
          return (0, NU.mb)(null !== (jU = null === (eU = BU.current) || void 0 === eU ? void 0 : eU.keepLocks(nU, FU)) && void 0 !== jU ? jU : FU)
        },
        sU = (UU, jU) => kU((eU => (0, NU.sb)(eU, KU, UU, jU))),
        bU = UU => ("joystick" !== UU || ZU) && !(0, vU.s)(UU, TU.hudElements[UU]),
        MU = UU => ("joystick" !== UU || ZU) && !CU.has(UU),
        xU = new Set(hU.l.map((UU => UU.id)).filter((UU => {
          const jU = NU.x[UU].hiddenByDefault && !(0, jj.o)(EU, UU);
          return null === tU || tU.has(UU) || (0, NU.v)(TU.hudElements, UU) && !jU
        }))),
        PU = {
          present: xU,
          actionButtons: rU,
          keyNames: IU,
          scaleCaps: RU,
          elements: TU.hudElements,
          selected: wU,
          onSelect: aU,
          rowIconsOpen: lU,
          onRowIconsOpen: WU,
          onScalePreview: (UU, jU) => {
            var eU;
            null === (eU = BU.current) || void 0 === eU || eU.setScale(UU, jU)
          },
          onScale: (UU, jU) => {
            sU(UU, {
              scale: jU
            }), (0, SU.reportAnalyticsClick)({
              id: "hud_layout.edit",
              value: `size:${UU}`
            })
          },
          onHidden: (UU, jU) => {
            sU(UU, {
              hidden: jU
            }), (0, SU.reportAnalyticsClick)({
              id: "hud_layout.edit",
              value: `${jU?"hide":"show"}:${UU}`
            })
          },
          onReset: UU => {
            sU(UU, NU.e)
          },
          locked: CU,
          lockable: bU,
          onLocked: (UU, jU) => {
            kU((eU => (0, NU.ub)(eU, KU, UU, jU)))
          },
          note: (UU, jU) => {
            const nU = jU && zU.length > 0 ? (0, DU.jsxs)("span", {
              className: "HudElementOverlap",
              children: [(0, DU.jsx)(YU.c, {
                name: "triangle-exclamation"
              }), eU("hudLayout:overlapsNote", {
                names: (0, hU.x)(zU, rU, eU, IU)
              })]
            }) : null;
            if (jU && function(UU, jU) {
                return "joystick" === UU && !jU
              }(UU, ZU)) return (0, DU.jsxs)(DU.Fragment, {
              children: [nU, (0, DU.jsx)("span", {
                children: eU("hudLayout:floatingJoystickNote")
              }), (0, DU.jsx)(mU, {})]
            });
            if (nU) return nU;
            const FU = jU && CU.has(UU) ? eU("hudLayout:lockedNote") : null,
              OU = jU && GU.has(UU) ? eU("hudLayout:contextSlotNote") : null;
            if (FU || OU) return (0, DU.jsxs)(DU.Fragment, {
              children: [FU && (0, DU.jsx)("span", {
                children: FU
              }), OU && (0, DU.jsx)("span", {
                children: OU
              })]
            });
            if (jU && (0, vU.s)(UU, TU.hudElements[UU]) && MU(UU)) return eU("hudLayout:rowIconNote");
            const pU = ge[UU];
            return jU && pU ? eU(pU) : (0, hU.C)(UU) && (0, NU.v)(TU.hudElements, UU) ? eU("hudLayout:inventoryHiddenNote", {
              name: (0, hU.z)(UU, rU, eU, IU)
            }) : null
          }
        };
      return (0, DU.jsxs)(De, {
        layout: OU,
        orientation: KU,
        selected: wU,
        onSelect: aU,
        onMove: function(UU, jU, eU) {
          arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? VU.amend((() => sU(UU, {
            dx: jU,
            dy: eU
          }))) : (sU(UU, {
            dx: jU,
            dy: eU
          }), (0, SU.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `move:${UU}`
          }))
        },
        canMove: MU,
        actionButtons: rU,
        joystickFixed: ZU,
        presence: EU,
        keyNames: IU,
        apiRef: BU,
        onMeasured: cU,
        lockable: bU,
        onClose: jU,
        onUndo: () => {
          var UU;
          null === (UU = yU.current) || void 0 === UU || UU.call(yU), VU.onUndo()
        },
        undoSteps: VU.steps,
        closePopup: iU ? QU : null,
        children: [(0, DU.jsxs)("div", {
          className: "HudLayoutSettings",
          children: [(0, DU.jsx)("div", {
            className: "HudLayoutHint",
            children: eU("hudLayout:editorHint")
          }), (0, DU.jsx)("div", {
            className: "HudLayoutOrientation",
            children: eU("landscape" === KU ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
          }), (0, DU.jsx)(Ze, {
            ...PU
          }), (0, DU.jsx)("div", {
            className: "HudLayoutHeading",
            children: eU("hudLayout:lookHeading")
          }), (0, DU.jsx)(ce, {
            colour: OU.hudKeyColour,
            flushRef: yU,
            previewApi: BU
          }), (0, DU.jsx)(JU.i, {
            name: eU("hudLayout:opacity"),
            min: NU.g,
            max: 1,
            step: .05,
            initValue: OU.hudKeyOpacity,
            format: UU => `${Math.round(100*UU)}%`,
            circleInfoText: eU("hudLayout:opacityInfo"),
            onChange: UU => {
              var jU;
              null === (jU = BU.current) || void 0 === jU || jU.setKeyStyle({
                hudKeyOpacity: UU
              })
            },
            onChangeComplete: UU => {
              (0, NU.gb)(UU), (0, SU.reportAnalyticsClick)({
                id: "hud_layout.edit",
                value: "opacity"
              })
            }
          }), (0, DU.jsx)(JU.g, {
            label: eU("hudLayout:shape"),
            options: NU.M.map((UU => ({
              value: UU,
              label: eU(`hudLayout:shape_${UU}`)
            }))),
            value: OU.hudShape,
            onChange: UU => {
              kU((jU => ({
                ...jU,
                hudShape: UU
              }))), (0, SU.reportAnalyticsClick)({
                id: "hud_layout.shape",
                value: UU
              })
            }
          }), (0, DU.jsx)("div", {
            className: "HudLayoutHeading",
            children: eU("hudLayout:layoutHeading")
          }), (0, DU.jsx)(ye, {
            safe: TU.hudSafe,
            onCommit: UU => {
              kU((jU => (0, NU.xb)(jU, KU, UU)))
            },
            onPreview: UU => {
              var jU;
              null === (jU = BU.current) || void 0 === jU || jU.setSafe(UU)
            }
          }), (0, DU.jsx)(JU.e, {
            label: eU("hudLayout:snapCentre"),
            checked: OU.hudSnapCentre,
            onClick: UU => {
              (0, NU.jb)(UU)
            },
            circleInfoText: eU("hudLayout:snapCentreInfo")
          }), (0, DU.jsx)(qU.T, {
            className: "HudLayoutResetAll",
            analyticsClick: {
              id: "hud_layout.reset_all"
            },
            onClick: () => {
              gU(!0)
            },
            children: eU("hudLayout:resetAll")
          })]
        }), iU && (0, DU.jsx)(Ce, {
          close: QU
        })]
      })
    }

    function Ce(UU) {
      let {
        close: jU
      } = UU;
      return (0, ZU.createPortal)((0, DU.jsx)(IU.d, {
        close: jU,
        disableExitButton: !0,
        body: (0, DU.jsx)(IU.n, {
          title: "hudLayout:resetAllTitle",
          subtitle: "hudLayout:resetAllSubtitle",
          tone: "destructive",
          confirm: {
            text: "hudLayout:resetAllConfirm",
            onClick: () => {
              jU(), (0, NU.Y)()
            }
          },
          cancel: {
            text: "general:cancel",
            onClick: jU
          }
        })
      }), document.body)
    }

    function me() {
      const {
        t: UU
      } = (0, nU.P)(), [jU, eU] = (0, FU.useState)(!1), OU = (0, FU.useCallback)((() => {
        eU(!1)
      }), []);
      return (0, DU.jsxs)(DU.Fragment, {
        children: [(0, DU.jsx)(rU.e, {
          icon: "arrows-up-down-left-right",
          title: UU("hudLayout:title"),
          sub: UU("hudLayout:entrySub"),
          onClick: () => {
            eU(!0)
          }
        }), jU && (0, DU.jsx)(Qe, {
          onClose: OU
        })]
      })
    }

    function ke() {
      return (0, DU.jsxs)(DU.Fragment, {
        children: [(0, DU.jsx)(me, {}), (0, DU.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, DU.jsx)(oU, {}), (0, DU.jsx)(LU, {}), (0, DU.jsx)(tU.b, {}), (0, DU.jsx)(BU, {})]
        })]
      })
    }
    var se = eU(12957),
      be = eU(12955),
      Me = eU(2351);

    function xe() {
      const {
        t: UU
      } = (0, nU.P)(), jU = (0, se.k)(), eU = be.g.filter((UU => void 0 !== jU[UU])).length;
      return (0, DU.jsx)("div", {
        className: "ControlsContainer QuickChatPhrasesSection",
        children: (0, DU.jsxs)(Un, {
          title: UU("quickChat:settingsTitle"),
          defaultOpen: !1,
          children: [be.g.map(((UU, eU) => (0, DU.jsx)(ve, {
            phraseKey: UU,
            number: eU + 1,
            custom: jU[UU]
          }, UU))), eU > 1 && (0, DU.jsx)(qU.T, {
            className: "QuickChatPhrasesResetAll",
            onClick: se.f,
            children: UU("quickChat:resetAll")
          })]
        })
      })
    }

    function ve(UU) {
      let {
        phraseKey: jU,
        number: eU,
        custom: OU
      } = UU;
      const {
        t: pU
      } = (0, nU.P)(), KU = pU(jU), TU = null !== OU && void 0 !== OU ? OU : KU, uU = (0, FU.useRef)(null);
      return (0, FU.useEffect)((() => {
        const UU = uU.current;
        return () => {
          var eU;
          UU && (null !== (eU = (0, se.e)()[jU]) && void 0 !== eU ? eU : KU) === TU && (0, se.j)(jU, UU.value, KU)
        }
      }), [jU, KU, TU]), (0, DU.jsxs)(wU.c, {
        level: 3,
        surface: "panel",
        className: "ControlRow QuickChatPhraseRow",
        "data-replay-mask-input": !0,
        children: [(0, DU.jsx)(Me.c, {
          domRef: uU,
          className: "QuickChatPhraseInput",
          defaultValue: TU,
          maxLength: Uj.Sc,
          ariaLabel: pU("quickChat:phraseNumber", {
            number: eU
          }),
          onEnter: () => {
            var UU;
            null === (UU = uU.current) || void 0 === UU || UU.blur()
          },
          onBlur: () => {
            var UU;
            const eU = uU.current;
            eU && ((0, se.j)(jU, eU.value, KU), eU.value = null !== (UU = (0, se.e)()[jU]) && void 0 !== UU ? UU : KU)
          }
        }, TU), (0, DU.jsx)(qU.Z, {
          className: "QuickChatPhraseReset",
          disabled: void 0 === OU,
          ariaLabel: pU("quickChat:resetPhrase", {
            number: eU
          }),
          onClick: () => {
            (0, se.g)(jU)
          },
          children: (0, DU.jsx)(YU.c, {
            name: "rotate-left"
          })
        })]
      })
    }
    var Pe = eU(6951);

    function de() {
      const {
        t: UU
      } = (0, nU.P)(), {
        isTouchScreen: jU,
        clientEscMenuOptions: eU,
        gameState: pU
      } = (0, uU.p)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), KU = (0, WU.h)("ezBridging"), TU = (0, WU.h)("ezTowering"), wU = "inGame" !== pU || !0 === KU, aU = "inGame" !== pU || !0 === TU, [, zU] = (0, FU.useReducer)((UU => UU + 1), 0), tU = (0, fU.f)(), [HU, RU] = (0, FU.useState)(Pe.h);
      return (0, DU.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [tU && (0, DU.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, DU.jsx)("div", {
            children: UU("controller:settingsControlsNote")
          }), (0, DU.jsx)(qU.Z, {
            onClick: () => {
              uU.e.set({
                openSettingsCategory: "controller"
              })
            },
            children: UU("controller:settingsOpenController")
          })]
        }), (0, AU.isTouchscreen)() && !(0, AU.isMobile)() && (0, DU.jsx)(JU.e, {
          label: UU("settingsMenu:useTouchControls"),
          checked: HU,
          onClick: UU => {
            (0, Pe.d)(UU), RU(UU)
          }
        }), jU && (0, DU.jsx)(ke, {}), "mouseOnly" !== (0, lU.d)() && (0, DU.jsx)(JU.i, {
          name: UU("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: eU.touchscreenSensitivity,
          onChange: UU => {
            uU.e.setClientEscMenuOptions({
              touchscreenSensitivity: UU
            })
          }
        }), !(0, AU.isMobile)() && (0, DU.jsx)(JU.i, {
          name: UU("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: eU.mouseSensitivity,
          onChange: UU => {
            uU.e.setClientEscMenuOptions({
              mouseSensitivity: UU
            })
          }
        }), (0, DU.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [wU && (0, DU.jsx)(JU.e, {
            label: UU("settingsMenu:ezBridging"),
            checked: eU.ezBridging,
            onClick: UU => {
              uU.e.setClientEscMenuOptions({
                ezBridging: UU
              })
            },
            circleInfoText: UU("settingsMenu:ezBridgingInfo")
          }), aU && (0, DU.jsx)(JU.e, {
            label: UU("settingsMenu:ezTowering"),
            checked: eU.ezTowering,
            onClick: UU => {
              uU.e.setClientEscMenuOptions({
                ezTowering: UU
              })
            },
            circleInfoText: UU("settingsMenu:ezToweringInfo")
          }), (0, DU.jsx)(JU.e, {
            label: UU("settingsMenu:disableBunnyHopping"),
            checked: eU.disableBunnyHopping,
            onClick: UU => {
              uU.e.setClientEscMenuOptions({
                disableBunnyHopping: UU
              })
            }
          }), (0, DU.jsx)(JU.e, {
            label: UU("settingsMenu:crouchToggle"),
            checked: eU.crouchIsToggle,
            onClick: UU => {
              uU.e.setClientEscMenuOptions({
                crouchIsToggle: UU
              })
            },
            circleInfoText: UU("settingsMenu:crouchToggleInfo")
          }), (0, DU.jsx)(JU.e, {
            label: UU("settingsMenu:hideUiToggle"),
            checked: eU.hideUiIsToggle,
            onClick: UU => {
              uU.e.setClientEscMenuOptions({
                hideUiIsToggle: UU
              })
            },
            circleInfoText: UU("settingsMenu:hideUiToggleInfo")
          })]
        }), (jU || tU) && (0, DU.jsx)(xe, {}), !(0, AU.isMobile)() && (0, DU.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, DU.jsx)("div", {
            className: "SliderText",
            children: UU("settingsMenu:keyBindings")
          }), OU.d.map((jU => (0, DU.jsx)(Un, {
            title: UU(jU.name.translationKey, jU.name.params),
            defaultOpen: OU.h.has(jU.id),
            children: jU.actions.map((UU => (0, DU.jsx)(jn, {
              noaAction: UU,
              forceUpdate: zU,
              clashesWith: jU.clashesWith,
              showPadGlyph: tU
            }, UU)))
          }, jU.name.translationKey))), (0, DU.jsx)(qU.T, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, OU.H)(), zU()
            },
            children: UU("controls:resetBindings")
          })]
        })]
      })
    }

    function Un(UU) {
      let {
        title: jU,
        defaultOpen: eU,
        children: nU
      } = UU;
      const [OU, pU] = (0, FU.useState)(eU);
      return (0, DU.jsxs)("div", {
        className: TU()("ControlsSection", {
          Collapsed: !OU
        }),
        children: [(0, DU.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            pU(!OU)
          },
          children: [(0, DU.jsx)("div", {
            className: "ControlsSectionTitle",
            children: jU
          }), (0, DU.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), OU && (0, DU.jsx)("div", {
          className: "ControlsSectionRows",
          children: nU
        })]
      })
    }

    function jn(UU) {
      let {
        noaAction: jU,
        forceUpdate: eU,
        clashesWith: KU,
        showPadGlyph: uU
      } = UU;
      const {
        t: AU
      } = (0, nU.P)(), lU = (0, zU.c)(jU), [JU, WU] = (0, FU.useState)(!1), [fU, tU] = (0, FU.useState)("controls:clickToEnterNewBinding"), [HU, RU] = (0, FU.useState)(null), [LU, SU] = (0, FU.useState)(null), cU = (0, FU.useRef)(null);
      (0, FU.useEffect)((() => {
        JU && cU.current && cU.current.focus()
      }), [JU]);
      const NU = OU.x[jU].filter((UU => pU.f[UU]));
      let XU = null;
      const oU = [],
        EU = KU.flatMap((UU => {
          var jU, eU;
          return null !== (jU = null === (eU = OU.d.find((jU => jU.id === UU))) || void 0 === eU ? void 0 : eU.actions) && void 0 !== jU ? jU : []
        }));
      for (const nU of EU) {
        if (nU === jU) continue;
        const UU = OU.x[nU];
        for (const jU of UU) NU.includes(jU) && oU.push(AU(OU.y[nU].translationKey, OU.y[nU].params))
      }
      oU.length > 0 && (XU = AU("controls:sharedBindingsWarning") + " ", XU += oU.join(", "));
      const BU = () => {
          WU(!1), RU(null), tU("controls:clickToEnterNewBinding"), SU(null)
        },
        ZU = () => "BindingInput_" + jU;
      return (0, DU.jsxs)(wU.c, {
        level: 3,
        surface: "panel",
        className: TU()("ControlRow", {
          WarningBorder: null !== XU
        }),
        children: [(0, DU.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, DU.jsxs)("div", {
            className: "ControlName",
            children: [AU(OU.y[jU].translationKey, OU.y[jU].params), uU && lU && (0, DU.jsx)(aU.e, {
              glyph: lU,
              className: "ControlPadGlyph"
            })]
          }), (0, DU.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, DU.jsxs)("div", {
              className: "ControlBindingsList",
              children: [NU.map((UU => (0, DU.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, DU.jsx)("div", {
                  children: (0, OU.o)(UU)
                }), (0, DU.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const nU = (0, OU.C)(jU, UU);
                    nU.isError() ? SU(nU.asError().message) : SU(null), eU()
                  },
                  children: "\xd7"
                })]
              }, UU))), !JU && (0, DU.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                onClick: () => {
                  WU(!0), SU(null)
                },
                children: (0, DU.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), JU && (0, DU.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, DU.jsxs)("div", {
                className: "InputContainer",
                children: [(0, DU.jsx)("div", {
                  className: "InputOverlay",
                  children: HU ? (0, OU.o)(HU) : (0, DU.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: AU(fU)
                  })
                }), (0, DU.jsx)("input", {
                  ref: cU,
                  id: ZU(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: UU => {
                    if ("Escape" === UU.code) return BU(), UU.preventDefault(), void UU.stopPropagation();
                    const jU = UU.code;
                    pU.b.includes(jU) ? (SU(null), RU(jU)) : (SU("controls:keyIsReserved"), RU(null)), UU.preventDefault(), UU.stopPropagation()
                  },
                  onMouseDown: UU => {
                    const jU = "Mouse" + (UU.button + 1);
                    document.activeElement && document.activeElement.id === ZU() ? pU.b.includes(jU) ? (SU(null), RU(jU)) : (SU("controls:keyIsReserved"), RU(null)) : tU("controls:enterNewBinding"), UU.stopPropagation()
                  },
                  onBlur: () => {
                    tU("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, DU.jsx)(qU.f, {
                onPointerDown: UU => {
                  UU.preventDefault()
                },
                onClick: () => {
                  (0, OU.c)(jU, HU), eU(), BU()
                },
                className: "ControlBindingAddButton",
                disabled: null === HU,
                children: AU("general:add")
              }), (0, DU.jsx)("div", {
                className: "ControlBindingAddCancel",
                onClick: () => {
                  BU()
                },
                children: "\xd7"
              })]
            }), LU && (0, DU.jsx)("div", {
              className: "ControlBindingError",
              children: AU(LU)
            })]
          })]
        }), XU && (0, DU.jsx)("div", {
          className: "ControlRowWarning",
          children: XU
        })]
      })
    }
  },
  13101: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => pU
    });
    var nU = eU(70),
      FU = eU(1899),
      OU = eU(1435);
    const pU = (0, nU.forwardRef)((function(UU, jU) {
      let {
        icon: eU,
        title: nU,
        sub: pU,
        expanded: KU,
        onClick: TU
      } = UU;
      return (0, OU.jsxs)("button", {
        ref: jU,
        type: "button",
        className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
        "aria-expanded": KU,
        onClick: TU,
        children: [(0, OU.jsx)(FU.c, {
          name: eU,
          className: "FeaturedSettingsEntryIcon"
        }), (0, OU.jsxs)("span", {
          className: "FeaturedSettingsEntryText",
          children: [(0, OU.jsx)("span", {
            className: "FeaturedSettingsEntryTitle",
            children: nU
          }), (0, OU.jsx)("span", {
            className: "FeaturedSettingsEntrySub",
            children: pU
          })]
        }), (0, OU.jsx)("span", {
          className: "FeaturedSettingsEntryChevron",
          children: "\u25be"
        })]
      })
    }))
  },
  13170: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => pU
    });
    var nU = eU(1406),
      FU = eU.n(nU),
      OU = eU(1435);

    function pU(UU) {
      let {
        label: jU,
        value: eU,
        swatches: nU,
        customLabel: pU,
        onChange: KU
      } = UU;
      const TU = !nU.some((UU => UU.colour === eU));
      return (0, OU.jsxs)("div", {
        className: "SettingBox SettingsColourRow",
        children: [(0, OU.jsx)("div", {
          className: "SliderText",
          children: jU
        }), (0, OU.jsxs)("div", {
          className: "SettingsSwatches",
          role: "radiogroup",
          "aria-label": jU,
          children: [nU.map((UU => (0, OU.jsx)("button", {
            type: "button",
            role: "radio",
            "aria-checked": UU.colour === eU,
            "aria-label": UU.label,
            "data-pad-focusable": !0,
            className: FU()("SettingsSwatch", {
              Selected: UU.colour === eU
            }),
            style: {
              background: UU.colour
            },
            onClick: () => {
              KU(UU.colour)
            }
          }, UU.colour))), (0, OU.jsx)("label", {
            className: FU()("SettingsSwatch SettingsSwatchCustom", {
              Selected: TU
            }),
            style: TU ? {
              background: eU
            } : void 0,
            title: pU,
            "data-pad-focusable": !0,
            children: (0, OU.jsx)("input", {
              type: "color",
              "aria-label": pU,
              value: eU,
              onChange: UU => {
                KU(UU.target.value)
              }
            })
          })]
        })]
      })
    }
  },
  10450: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => zU,
      g: () => LU,
      i: () => fU,
      l: () => RU
    });
    var nU = eU(70),
      FU = eU(10456),
      OU = eU(6948),
      pU = eU(1863),
      KU = eU(5158),
      TU = eU(1406),
      wU = eU.n(TU),
      qU = eU(15),
      uU = eU(2228),
      AU = eU(1853),
      lU = eU(2427),
      JU = eU(10441),
      WU = eU(10477),
      aU = eU(1435);

    function zU(UU) {
      let {
        label: jU,
        onClick: eU,
        checked: nU,
        circleInfoText: FU,
        className: KU,
        disabled: TU,
        note: qU
      } = UU;
      return (0, aU.jsxs)("div", {
        "aria-disabled": TU || void 0,
        "data-pad-focusable": !0,
        className: wU()("SettingBox CheckboxContainer", {
          [KU]: KU,
          SettingBoxDisabled: TU
        }),
        onClick: () => {
          TU || eU(!nU)
        },
        children: [(0, aU.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, aU.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, aU.jsx)(OU.d, {
              className: "SettingsCheckbox",
              checked: nU,
              disabled: TU,
              onChange: () => {}
            })
          }), (0, aU.jsxs)("div", {
            className: "CheckboxText",
            children: [jU, FU && (0, aU.jsx)("span", {
              onClick: UU => UU.stopPropagation(),
              children: (0, aU.jsx)(pU.c, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: FU
              })
            })]
          })]
        }), qU && (0, aU.jsx)("div", {
          className: "SettingNote",
          children: qU
        })]
      })
    }

    function fU(UU) {
      let {
        name: jU,
        onChange: eU,
        min: FU,
        max: OU,
        step: KU,
        initValue: TU,
        circleInfoText: qU,
        format: uU,
        formatLabel: AU = uU,
        className: lU,
        padStep: JU,
        disabled: WU = !1,
        selectableMax: zU,
        cappedNote: fU,
        cappedNoteOnPush: tU = !1,
        note: HU,
        onChangeComplete: RU,
        labelAction: LU
      } = UU;
      const [SU, cU] = (0, nU.useState)(TU), NU = (0, nU.useRef)(TU), [XU, oU] = (0, nU.useState)(!1);
      (0, nU.useEffect)((() => {
        TU !== NU.current && oU(!1), NU.current = TU, cU(TU)
      }), [TU]), (0, nU.useEffect)((() => {
        oU(!1)
      }), [zU]);
      const EU = void 0 !== zU && zU < OU,
        BU = EU ? {
          "--slider-selectable": (zU - FU) / (OU - FU)
        } : void 0,
        ZU = EU && fU && (!tU || XU) ? fU : HU,
        rU = (0, aU.jsxs)("div", {
          className: "SliderText",
          children: [`${jU}: ${AU?AU(SU):SU}`, qU && (0, aU.jsx)(pU.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: qU
          })]
        });
      return (0, aU.jsxs)("div", {
        className: wU()("SettingBox SettingsSliderDiv", {
          [lU]: lU,
          SettingBoxDisabled: WU,
          SliderCapped: EU
        }),
        style: BU,
        children: [void 0 === LU && rU, void 0 !== LU && (0, aU.jsxs)("div", {
          className: "SliderHeader",
          children: [rU, LU]
        }), (0, aU.jsx)("div", {
          className: "SliderDiv",
          children: (0, aU.jsx)(DU, {
            value: SU,
            min: FU,
            max: OU,
            step: KU,
            onChange: UU => {
              if (EU && UU > zU && oU(!0), EU && UU >= zU && SU === zU) return;
              const jU = EU ? Math.min(UU, zU) : UU;
              EU && jU < zU && oU(!1), NU.current = jU, cU(jU), eU(jU)
            },
            onChangeComplete: RU && (() => {
              RU(NU.current)
            }),
            format: uU,
            padStep: JU,
            disabled: WU
          })
        }), ZU && (0, aU.jsx)("div", {
          className: "SettingNote",
          children: ZU
        })]
      })
    }
    const tU = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function HU(UU) {
      var jU;
      return (null !== (jU = String(UU).split(".")[1]) && void 0 !== jU ? jU : "").length
    }

    function DU(UU) {
      let {
        value: jU,
        min: eU,
        max: OU,
        step: pU,
        onChange: KU,
        orientation: TU,
        reverse: wU,
        setIsChanging: qU,
        tooltip: uU,
        labels: AU,
        handleLabel: lU,
        format: zU,
        onChangeStart: fU,
        onChangeComplete: DU,
        padStep: RU,
        disabled: LU = !1
      } = UU;
      const SU = (0, nU.useRef)(null),
        cU = (0, nU.useRef)(null);
      (0, nU.useLayoutEffect)((() => {
        var UU, jU, eU;
        const nU = null !== (UU = null === (jU = SU.current) || void 0 === jU ? void 0 : jU.querySelector(".rangeslider")) && void 0 !== UU ? UU : null;
        null === nU || void 0 === nU || nU.setAttribute("data-pad-slider", ""), null === nU || void 0 === nU || nU.setAttribute("data-pad-focusable", ""), null === nU || void 0 === nU || null === (eU = nU.querySelector(".rangeslider__handle")) || void 0 === eU || eU.setAttribute("data-pad-slider-handle", ""), cU.current = nU
      }), []), (0, nU.useLayoutEffect)((() => {
        var UU, jU;
        LU ? null === (UU = cU.current) || void 0 === UU || UU.setAttribute("aria-disabled", "true") : null === (jU = cU.current) || void 0 === jU || jU.removeAttribute("aria-disabled")
      }), [LU]);
      const NU = Math.max(HU(pU), HU(eU)),
        XU = UU => {
          if (UU >= OU) return OU;
          if (UU <= eU) return eU;
          const jU = Number((Math.round((UU - eU) / pU) * pU + eU).toFixed(NU));
          return Math.min(OU, Math.max(eU, jU))
        },
        oU = (0, nU.useRef)(DU);
      oU.current = DU, (0, nU.useEffect)((() => {
        const UU = SU.current;
        if (!UU) return;
        const jU = UU => {
          var jU;
          tU.has(UU.key) && (null === (jU = oU.current) || void 0 === jU || jU.call(oU))
        };
        return UU.addEventListener("keyup", jU), () => {
          UU.removeEventListener("keyup", jU)
        }
      }), []);
      const EU = (0, nU.useRef)(null),
        BU = (0, nU.useRef)((() => {}));
      BU.current = () => {
        null === qU || void 0 === qU || qU(!1), null === DU || void 0 === DU || DU()
      }, (0, nU.useLayoutEffect)((() => {
        const UU = EU.current,
          jU = SU.current;
        let eU = !1;
        const nU = () => {
            UU.state.active && UU.handleEnd()
          },
          FU = UU => {
            eU = Array.from(UU.touches).some((UU => UU.target instanceof Node && jU.contains(UU.target))), "touchcancel" !== UU.type || eU || nU()
          },
          OU = () => {
            eU || document.hasFocus() || nU()
          },
          pU = UU => {
            eU || UU.buttons !== 1 << [0, 2, 1][UU.button] || nU()
          };
        return jU.addEventListener("touchstart", FU, !0), jU.addEventListener("touchend", FU, !0), jU.addEventListener("touchcancel", FU, !0), window.addEventListener("blur", OU), document.addEventListener("mousedown", pU, !0), () => {
          jU.removeEventListener("touchstart", FU, !0), jU.removeEventListener("touchend", FU, !0), jU.removeEventListener("touchcancel", FU, !0), window.removeEventListener("blur", OU), document.removeEventListener("mousedown", pU, !0), document.removeEventListener("mousemove", UU.handleDrag), document.removeEventListener("mouseup", UU.handleEnd), UU.state.active && BU.current()
        }
      }), []);
      const ZU = (0, nU.useRef)(!1);
      return (0, JU.h)(cU, {
        adjust: UU => {
          if (LU) return;
          const nU = null !== RU && void 0 !== RU ? RU : Math.max(pU, Math.round((OU - eU) / 20 / pU) * pU),
            FU = XU(jU + UU * nU * (wU ? -1 : 1));
          FU !== jU && (null === fU || void 0 === fU || fU(), KU(FU), null === DU || void 0 === DU || DU())
        },
        setFraction: UU => {
          if (LU) return;
          const nU = XU(eU + (wU ? 1 - UU : UU) * (OU - eU));
          nU !== jU && (ZU.current || (ZU.current = !0, null === fU || void 0 === fU || fU()), KU(nU))
        },
        endDrag: () => {
          ZU.current && (ZU.current = !1, null === DU || void 0 === DU || DU())
        }
      }), (0, aU.jsx)("div", {
        ref: SU,
        style: {
          display: "contents"
        },
        ...WU.b,
        children: (0, aU.jsx)(FU.d, {
          ref: EU,
          value: jU,
          min: eU,
          max: OU,
          step: pU,
          onChange: (UU, jU) => {
            if ("keydown" !== jU.type) {
              if ("mousemove" === jU.type && 0 === jU.buttons) return void EU.current.handleEnd();
              if (EU.current.state.limit <= 0) return
            }
            KU(XU(UU))
          },
          orientation: TU,
          reverse: wU,
          tooltip: uU,
          labels: AU,
          handleLabel: lU,
          format: zU,
          onChangeStart: () => {
            null === fU || void 0 === fU || fU(), null === qU || void 0 === qU || qU(!0)
          },
          onChangeComplete: () => {
            BU.current()
          }
        })
      })
    }
    async function RU() {
      const UU = AU.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: "",
        unlockPointerKey: "reloadToApplyPopup",
        padStartsOn: "inGame" !== qU.e.get("gameState") || (0, uU.s)() ? "confirm" : "cancel"
      });
      !0 === await UU.getResult() && (0, lU.reloadBloxd)()
    }

    function LU(UU) {
      let {
        label: jU,
        options: eU,
        value: nU,
        onChange: FU,
        circleInfoText: OU
      } = UU;
      return (0, aU.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, aU.jsxs)("div", {
          className: "SliderText",
          children: [jU, OU && (0, aU.jsx)(pU.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: OU
          })]
        }), (0, aU.jsx)(KU.b, {
          ariaLabel: jU,
          options: eU,
          value: nU,
          onChange: FU
        })]
      })
    }
  },
  12827: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => zU,
      e: () => aU,
      f: () => qU,
      i: () => fU,
      j: () => tU,
      k: () => AU
    });
    var nU = eU(2332),
      FU = eU(2436);
    const OU = UU => UU >= 56320 && UU <= 57343,
      pU = UU => UU >= 55296 && UU <= 56319,
      KU = (UU, jU) => jU >= 2 && OU(UU.charCodeAt(jU - 1)) && pU(UU.charCodeAt(jU - 2)) ? jU - 2 : Math.max(0, jU - 1),
      TU = (UU, jU) => {
        let eU;
        var nU, FU;
        return eU = UU.start !== UU.end ? jU < 0 ? UU.start : UU.end : jU < 0 ? KU(UU.value, UU.start) : (nU = UU.value, (FU = UU.start) + 1 < nU.length && pU(nU.charCodeAt(FU)) && OU(nU.charCodeAt(FU + 1)) ? FU + 2 : Math.min(nU.length, FU + 1)), {
          value: UU.value,
          start: eU,
          end: eU
        }
      },
      wU = ["text", "search", "url", "email", "tel", "password", "number"],
      qU = UU => !(!(0, FU.g)(UU) || UU.isContentEditable || UU.hasAttribute("data-pad-no-osk")) && (UU instanceof HTMLTextAreaElement || UU instanceof HTMLInputElement && wU.includes(UU.type)),
      uU = UU => null !== UU.selectionStart,
      AU = UU => {
        var jU, eU;
        const {
          value: nU
        } = UU;
        return {
          value: nU,
          start: null !== (jU = UU.selectionStart) && void 0 !== jU ? jU : nU.length,
          end: null !== (eU = UU.selectionEnd) && void 0 !== eU ? eU : nU.length
        }
      },
      lU = (UU, jU, eU) => {
        if (UU.readOnly) return;
        const FU = UU instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(FU, "value").set.call(UU, jU.value), uU(UU) && UU.setSelectionRange(jU.start, jU.end), (0, nU.d)(UU, new InputEvent("input", {
          bubbles: !0,
          inputType: eU
        }))
      };
    let JU = !1;
    const WU = (UU, jU) => !!document.execCommand(UU, !1, jU) || (JU || (JU = !0, console.warn(`execCommand("${UU}") failed; the on-screen keyboard is setting the value directly`)), !1),
      aU = (UU, jU) => {
        WU("insertText", jU) || lU(UU, function(UU, jU) {
          let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
          const nU = UU.value.slice(0, UU.start),
            FU = UU.value.slice(UU.end);
          let OU = eU < 0 ? jU.length : Math.max(0, eU - nU.length - FU.length);
          OU > 0 && OU < jU.length && pU(jU.charCodeAt(OU - 1)) && OU--;
          const KU = jU.slice(0, OU),
            TU = nU.length + KU.length;
          return {
            value: nU + KU + FU,
            start: TU,
            end: TU
          }
        }(AU(UU), jU, UU.maxLength), "insertText")
      },
      zU = UU => {
        WU("delete") || lU(UU, (UU => {
          const jU = UU.start === UU.end ? KU(UU.value, UU.start) : UU.start;
          return {
            value: UU.value.slice(0, jU) + UU.value.slice(UU.end),
            start: jU,
            end: jU
          }
        })(AU(UU)), "deleteContentBackward")
      },
      fU = (UU, jU) => {
        if (!uU(UU)) return;
        const eU = TU(AU(UU), jU);
        UU.setSelectionRange(eU.start, eU.end)
      },
      tU = UU => {
        uU(UU) && 0 === UU.selectionStart && 0 === UU.selectionEnd && UU.setSelectionRange(UU.value.length, UU.value.length)
      }
  },
  13061: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => TU,
      g: () => OU,
      k: () => pU,
      l: () => FU,
      n: () => KU
    });
    var nU = eU(2723);
    const FU = "controllerPadShopOpen",
      OU = UU => nU.w.includes(UU),
      pU = UU => Object.values(UU).some((UU => !1 !== UU.canBuy && !UU.isRewardedAd)),
      KU = (UU, jU, eU) => {
        var nU, FU, pU, KU;
        const TU = UU.filter((UU => !OU(UU))),
          wU = null !== jU && UU.includes(jU) ? jU : null;
        return null !== wU && !OU(wU) && eU(wU) ? wU : null !== (nU = null !== (FU = null !== (pU = null !== (KU = TU.find(eU)) && void 0 !== KU ? KU : TU[0]) && void 0 !== pU ? pU : wU) && void 0 !== FU ? FU : UU[0]) && void 0 !== nU ? nU : null
      },
      TU = UU => UU.userInput || UU.isRewardedAd || "boolean" === typeof UU.isSelected ? null : JSON.stringify([UU.image, UU.cost, UU.currency, UU.amount, UU.customTitle, UU.buyButtonText, UU.description, UU.canBuy])
  },
  13080: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => wU,
      f: () => qU
    });
    var nU = eU(70),
      FU = eU(1970),
      OU = eU(2686),
      pU = eU(1921),
      KU = eU(1949),
      TU = eU(1435);
    const wU = () => {
        const UU = (0, pU.r)();
        if ((0, nU.useEffect)((() => {
            (0, pU.i)()
          }), []), !UU) return null;
        const {
          ControllerCategory: jU
        } = UU;
        return (0, TU.jsx)(KU.d, {
          children: (0, TU.jsx)(jU, {})
        })
      },
      qU = () => {
        var UU;
        const jU = (0, pU.r)(),
          [, eU] = (0, nU.useReducer)((UU => UU + 1), 0);
        return (0, FU.f)(OU.c, eU), null !== (UU = null === jU || void 0 === jU ? void 0 : jU.hasActivePad()) && void 0 !== UU && UU
      }
  },
  12814: (UU, jU, eU) => {
    eU.d(jU, {
      A: () => NU,
      B: () => RU,
      C: () => LU,
      D: () => aU,
      G: () => TU,
      I: () => qU,
      e: () => zU,
      i: () => cU,
      l: () => DU,
      p: () => HU,
      q: () => JU,
      r: () => WU,
      t: () => AU,
      u: () => lU,
      v: () => SU,
      y: () => wU
    });
    var nU = eU(22),
      FU = eU(2332),
      OU = eU(12823),
      pU = eU(12827),
      KU = eU(3258);
    const TU = UU => (0, pU.f)(UU),
      wU = UU => {
        const jU = UU.getBoundingClientRect();
        return {
          x: jU.left + jU.width / 2,
          y: jU.top + jU.height / 2
        }
      },
      qU = (UU, jU, eU) => ({
        bubbles: !0,
        cancelable: !0,
        composed: !0,
        view: window,
        clientX: UU.x,
        clientY: UU.y,
        screenX: UU.x,
        screenY: UU.y,
        button: jU,
        buttons: eU,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: !0
      }),
      uU = (UU, jU) => {
        (0, FU.d)(UU, jU)
      },
      AU = function(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const nU = 0 === eU ? 1 : 2;
        uU(UU, new PointerEvent("pointerdown", qU(jU, eU, nU))), uU(UU, new MouseEvent("mousedown", qU(jU, eU, nU)))
      },
      lU = function(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        uU(UU, new PointerEvent("pointerup", qU(jU, eU, 0))), uU(UU, new MouseEvent("mouseup", qU(jU, eU, 0)))
      },
      JU = function(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        AU(UU, jU, eU), lU(UU, jU, eU), uU(UU, 0 === eU ? new MouseEvent("click", qU(jU, 0, 0)) : new MouseEvent("contextmenu", qU(jU, 2, 0)))
      },
      WU = function(UU, jU, eU) {
        let {
          leaveBelow: nU = null,
          enterBelow: FU = null
        } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        if (UU !== jU) {
          if (null !== UU && void 0 !== UU && UU.isConnected) {
            const FU = {
              ...qU(eU, 0, 0),
              relatedTarget: jU
            };
            uU(UU, new PointerEvent("pointerout", FU)), uU(UU, new MouseEvent("mouseout", FU));
            const OU = UU => !!jU && UU.contains(jU) || !!nU && UU.contains(nU);
            for (let jU = UU; jU && !OU(jU); jU = jU.parentElement) uU(jU, new PointerEvent("pointerleave", {
              ...FU,
              bubbles: !1
            })), uU(jU, new MouseEvent("mouseleave", {
              ...FU,
              bubbles: !1
            }))
          }
          if (jU) {
            const nU = {
              ...qU(eU, 0, 0),
              relatedTarget: UU
            };
            uU(jU, new PointerEvent("pointerover", nU)), uU(jU, new MouseEvent("mouseover", nU));
            const OU = [],
              pU = jU => !(null === UU || void 0 === UU || !UU.isConnected) && jU.contains(UU) || !!FU && jU.contains(FU);
            for (let UU = jU; UU && !pU(UU); UU = UU.parentElement) OU.push(UU);
            for (const UU of OU.reverse()) uU(UU, new PointerEvent("pointerenter", {
              ...nU,
              bubbles: !1
            })), uU(UU, new MouseEvent("mouseenter", {
              ...nU,
              bubbles: !1
            }));
            uU(jU, new PointerEvent("pointermove", qU(eU, 0, 0))), uU(jU, new MouseEvent("mousemove", qU(eU, 0, 0)))
          }
        } else jU && (uU(jU, new PointerEvent("pointermove", qU(eU, 0, 0))), uU(jU, new MouseEvent("mousemove", qU(eU, 0, 0))))
      },
      aU = UU => {
        nU.m.Au(OU.f, UU)
      },
      zU = UU => {
        if (TU(UU)) return void aU(UU);
        const jU = UU.hasAttribute("data-pad-focusable") ? UU.querySelector("a[href]") : null,
          eU = null !== jU && void 0 !== jU ? jU : UU;
        JU(eU, wU(eU))
      },
      fU = ".Dropdown-root.is-open",
      tU = UU => {
        const jU = UU.querySelector(".Dropdown-control");
        return zU(jU), jU
      },
      HU = UU => {
        var jU;
        const eU = null !== (jU = UU.closest(fU)) && void 0 !== jU ? jU : UU.querySelector(fU);
        return eU ? tU(eU) : null
      },
      DU = UU => {
        for (const jU of document.querySelectorAll(fU)) jU.contains(UU) || tU(jU)
      },
      RU = UU => null !== UU.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
      LU = UU => {
        const jU = UU ? document.elementFromPoint(UU.x, UU.y) : null;
        return !(null === jU || void 0 === jU || !jU.closest("[data-pad-repeat]"))
      },
      SU = UU => {
        var jU;
        return null !== (jU = [...UU.querySelectorAll("[data-pad-back]")].find(KU.q)) && void 0 !== jU ? jU : null
      },
      cU = UU => {
        const jU = SU(UU);
        return !!jU && (zU(jU), !0)
      },
      NU = UU => {
        var jU, eU, nU, FU;
        return null !== (jU = null !== (eU = null !== (nU = UU.getAttribute("data-pad-key")) && void 0 !== nU ? nU : UU.getAttribute("href")) && void 0 !== eU ? eU : null === (FU = UU.querySelector("a[href]")) || void 0 === FU ? void 0 : FU.getAttribute("href")) && void 0 !== jU ? jU : null
      }
  },
  10441: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => OU,
      h: () => pU
    });
    var nU = eU(70);
    const FU = new WeakMap,
      OU = UU => {
        var jU;
        const eU = UU.closest("[data-pad-slider]");
        return eU && null !== (jU = FU.get(eU)) && void 0 !== jU ? jU : null
      },
      pU = (UU, jU) => {
        const eU = (0, nU.useRef)(jU);
        eU.current = jU, (0, nU.useEffect)((() => {
          if (UU.current) return ((UU, jU) => (FU.set(UU, jU), () => {
            FU.get(UU) === jU && FU.delete(UU)
          }))(UU.current, {
            adjust: UU => {
              eU.current.adjust(UU)
            },
            setFraction: UU => {
              eU.current.setFraction(UU)
            },
            endDrag: () => {
              eU.current.endDrag()
            }
          })
        }), [UU])
      }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);