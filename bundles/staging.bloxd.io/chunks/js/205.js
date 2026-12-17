export const id = 205;
export const ids = [205];
export const modules = {
  12521: (OO, DO, MO) => {
    function TO(OO) {
      return !(!OO.lobbyLeaderboardInfo && !OO.lobbyManage)
    }

    function SO(OO, DO) {
      return "inGame" === OO && TO(DO)
    }
    MO.d(DO, {
      b: () => TO,
      d: () => SO
    })
  },
  12764: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => uO
    });
    var TO = MO(13),
      SO = MO(1489),
      HO = MO(10125),
      IO = MO(1386);

    function uO(OO) {
      let {
        note: DO
      } = OO;
      const {
        t: MO
      } = (0, SO.E)(), {
        clientEscMenuOptions: uO
      } = (0, TO.n)(["clientEscMenuOptions"]);
      return (0, IO.jsx)(HO.b, {
        label: MO("touchSettings:actionButtons"),
        checked: uO.touchActionButtons,
        onClick: OO => {
          TO.e.setClientEscMenuOptions({
            touchActionButtons: OO
          })
        },
        circleInfoText: MO("touchSettings:actionButtonsInfo"),
        note: DO
      })
    }
  },
  12755: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => OT,
      d: () => nM
    });
    var TO = MO(1489),
      SO = MO(63),
      HO = MO(2573),
      IO = MO(2576),
      uO = MO(1348),
      kO = MO.n(uO),
      aO = MO(1564),
      QO = MO(1940),
      LO = MO(13),
      gO = MO(96),
      zO = MO(718),
      EO = MO(10125),
      PO = MO(4238),
      xO = MO(2585),
      XO = MO(2589),
      pO = MO(12757),
      wO = MO(12764),
      CO = MO(383),
      ZO = MO(1386);
    const KO = {
      floating: "settingsMenu:joystickFloating",
      fixed_shown: "settingsMenu:joystickFixed",
      fixed_hidden: "settingsMenu:joystickHidden"
    };

    function UO() {
      const {
        t: OO
      } = (0, TO.E)(), {
        joystickMode: DO,
        touchSpeedCurve: MO,
        autorun: SO,
        jumpLock: HO,
        touchEdgeGuard: IO
      } = (0, LO.n)(["clientEscMenuOptions"]).clientEscMenuOptions;
      return (0, ZO.jsxs)(ZO.Fragment, {
        children: [(0, ZO.jsx)(EO.e, {
          label: OO("settingsMenu:joystick"),
          options: CO.Vb.map((DO => ({
            value: DO,
            label: OO(KO[DO])
          }))),
          value: DO,
          onChange: OO => {
            LO.e.setClientEscMenuOptions({
              joystickMode: OO
            })
          },
          circleInfoText: OO("settingsMenu:joystickInfo")
        }), (0, ZO.jsx)(EO.b, {
          label: OO("settingsMenu:preciseWalking"),
          checked: MO,
          onClick: OO => {
            LO.e.setClientEscMenuOptions({
              touchSpeedCurve: OO
            })
          },
          circleInfoText: OO("settingsMenu:preciseWalkingInfo")
        }), (0, ZO.jsx)(EO.b, {
          label: OO("settingsMenu:autoRun"),
          checked: SO,
          onClick: OO => {
            LO.e.setClientEscMenuOptions({
              autorun: OO
            })
          },
          circleInfoText: OO("settingsMenu:autoRunInfo")
        }), (0, ZO.jsx)(EO.b, {
          label: OO("settingsMenu:jumpLock"),
          checked: HO,
          onClick: OO => {
            LO.e.setClientEscMenuOptions({
              jumpLock: OO
            })
          },
          circleInfoText: OO("settingsMenu:jumpLockInfo")
        }), (0, ZO.jsx)(EO.b, {
          label: OO("touchSettings:stopAtEdges"),
          checked: IO,
          onClick: OO => {
            LO.e.setClientEscMenuOptions({
              touchEdgeGuard: OO
            })
          },
          circleInfoText: OO("touchSettings:stopAtEdgesInfo")
        })]
      })
    }
    var sO = MO(1960),
      AO = MO(12768),
      RO = MO(4278),
      jO = MO(4361);

    function eO() {
      const {
        t: OO
      } = (0, TO.E)(), {
        gameState: DO
      } = (0, LO.n)(["gameState"]), MO = (0, AO.g)((0, PO.i)("runningSpeed"), (0, PO.i)("walkingSpeed")), SO = !(0, RO.p)((0, jO.f)().hudElements, "sprint");
      return "inGame" !== DO || MO ? (0, ZO.jsx)(EO.b, {
        label: OO("touchSettings:sprintKey"),
        checked: SO,
        onClick: OO => {
          (0, RO.J)("sprint", !OO), (0, sO.reportAnalyticsClick)({
            id: "touch_settings.sprint_key",
            value: OO ? "show" : "hide"
          })
        },
        circleInfoText: OO("touchSettings:sprintKeyInfo")
      }) : null
    }
    var yO = MO(12777);

    function iO() {
      const {
        t: OO
      } = (0, TO.E)(), {
        clientEscMenuOptions: DO
      } = (0, LO.n)(["clientEscMenuOptions"]);
      return (0, yO.e)() ? (0, ZO.jsx)(EO.b, {
        label: OO("settingsMenu:vibration"),
        checked: DO.vibration,
        onClick: OO => {
          LO.e.setClientEscMenuOptions({
            vibration: OO
          })
        },
        circleInfoText: OO("settingsMenu:vibrationInfo")
      }) : null
    }
    var YO = MO(80),
      WO = MO(12780),
      fO = MO(1844),
      NO = MO(1809),
      lO = MO(1873),
      dO = MO(12784);

    function qO(OO) {
      let {
        className: DO,
        keepPlace: MO
      } = OO;
      return MO ? (0, ZO.jsx)("div", {
        className: kO()(DO, "Placeholder")
      }) : null
    }

    function hO(OO) {
      let {
        id: DO,
        elements: MO,
        actionButtons: SO,
        keyNames: HO,
        className: IO,
        keepPlace: uO,
        onHidden: kO
      } = OO;
      const {
        t: aO
      } = (0, TO.E)();
      if (!dO.g[DO].hide) return (0, ZO.jsx)(qO, {
        className: IO,
        keepPlace: uO
      });
      const LO = (0, RO.p)(MO, DO);
      return (0, ZO.jsx)(QO.X, {
        className: IO,
        ariaLabel: aO(LO ? "hudLayout:showElement" : "hudLayout:hideElement", {
          name: (0, dO.D)(DO, SO, aO, HO)
        }),
        pressed: !LO,
        onClick: () => {
          kO(DO, !LO)
        },
        children: (0, ZO.jsx)(fO.b, {
          name: LO ? "eye-slash" : "eye"
        })
      })
    }

    function rO(OO) {
      let {
        id: DO,
        elements: MO,
        actionButtons: SO,
        keyNames: HO,
        className: IO,
        keepPlace: uO,
        onlyWhenMoved: kO,
        locked: aO,
        onReset: LO
      } = OO;
      const {
        t: gO
      } = (0, TO.E)(), zO = (0, RO.C)(MO[DO]);
      return kO && zO ? (0, ZO.jsx)(qO, {
        className: IO,
        keepPlace: uO
      }) : (0, ZO.jsx)(QO.X, {
        className: IO,
        disabled: zO || aO,
        ariaLabel: gO("hudLayout:resetElement", {
          name: (0, dO.D)(DO, SO, gO, HO)
        }),
        analyticsClick: {
          id: "hud_layout.reset_element",
          value: DO
        },
        onClick: OO => {
          kO && BO(OO.currentTarget), LO(DO)
        },
        children: (0, ZO.jsx)(fO.b, {
          name: "rotate-left"
        })
      })
    }

    function cO(OO) {
      let {
        id: DO,
        actionButtons: MO,
        keyNames: SO,
        className: HO,
        keepPlace: IO,
        locked: uO,
        lockable: kO,
        onLocked: aO
      } = OO;
      const {
        t: LO
      } = (0, TO.E)();
      return kO || uO ? (0, ZO.jsx)(QO.X, {
        className: HO,
        ariaLabel: LO(uO ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
          name: (0, dO.D)(DO, MO, LO, SO)
        }),
        pressed: uO,
        active: uO,
        analyticsClick: {
          id: "hud_layout.edit",
          value: `${uO?"unlock":"lock"}:${DO}`
        },
        onClick: () => {
          aO(DO, !uO)
        },
        children: (0, ZO.jsx)(fO.b, {
          name: uO ? "lock" : "lock-open"
        })
      }) : (0, ZO.jsx)(qO, {
        className: HO,
        keepPlace: IO
      })
    }

    function JO(OO) {
      let {
        className: DO,
        open: MO,
        name: SO,
        onToggle: HO
      } = OO;
      const {
        t: IO
      } = (0, TO.E)();
      return (0, ZO.jsx)(QO.X, {
        className: DO,
        ariaLabel: IO(MO ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
          name: SO
        }),
        pressed: MO,
        analyticsClick: {
          id: "hud_layout.children",
          value: MO ? "close" : "open"
        },
        onClick: () => {
          HO(!MO)
        },
        children: (0, ZO.jsx)(fO.b, {
          name: MO ? "angle-up" : "angle-down"
        })
      })
    }

    function BO(OO) {
      const DO = OO.closest("[data-hud-row]"),
        MO = null === DO || void 0 === DO ? void 0 : DO.querySelector(".HudElementRowName");
      DO && MO && function(OO, DO) {
        var MO;
        OO.contains(document.activeElement) && DO.focus({
          preventScroll: !0
        }), null === (MO = (0, lO.d)()) || void 0 === MO || MO.handOverPadFocus(OO, DO)
      }(DO, MO)
    }

    function mO() {
      const {
        t: OO
      } = (0, TO.E)();
      return (0, ZO.jsx)(QO.X, {
        className: "HudFixJoystickButton",
        analyticsClick: {
          id: "hud_layout.fix_joystick"
        },
        onClick: OO => {
          BO(OO.currentTarget), LO.e.setClientEscMenuOptions({
            joystickMode: "fixed_shown"
          })
        },
        children: OO("hudLayout:fixJoystick")
      })
    }
    var FO = MO(1579),
      tO = MO(4935),
      oO = MO(5591),
      vO = MO(12792),
      VO = MO(12800),
      bO = MO(4358),
      GO = MO(4370),
      nO = MO(6065),
      OD = MO(390),
      DD = MO(12808);
    const MD = OO => ({
      [dO.e]: OO
    });

    function TD(OO) {
      let {
        id: DO,
        slot: MO,
        icon: TO,
        label: HO,
        hidden: IO,
        className: uO,
        face: aO
      } = OO;
      const QO = (0, SO.useRef)(null);
      return (0, SO.useLayoutEffect)((() => {
        aO && QO.current && (0, DD.k)(QO.current, aO)
      }), [aO]), (0, ZO.jsxs)("div", {
        className: kO()("TouchKeyHit", `TouchSlot${MO}`, uO, {
          HudPreviewGhost: IO.has(DO)
        }),
        ...MD(DO),
        children: [aO && (0, ZO.jsx)("div", {
          ref: QO,
          className: kO()("TouchKey", {
            Labelled: aO.classList.contains("Labelled")
          })
        }), !aO && (0, ZO.jsxs)("div", {
          className: kO()("TouchKey", {
            Labelled: void 0 !== HO
          }),
          children: [TO && (0, ZO.jsx)(fO.b, {
            name: TO
          }), void 0 !== HO && (0, ZO.jsx)("span", {
            className: "TouchKeyLabel",
            children: HO
          })]
        })]
      })
    }

    function SD(OO) {
      let {
        item: DO,
        selected: MO
      } = OO;
      const TO = (0, SO.useRef)(null);
      return (0, SO.useLayoutEffect)((() => {
        TO.current && (0, DD.k)(TO.current, DO)
      }), [DO]), (0, ZO.jsx)("div", {
        ref: TO,
        className: kO()("InvenItem", {
          Selected: MO
        })
      })
    }
    const HD = {
      emotes: "face-smile",
      perspective: "video",
      settings: "gear"
    };

    function ID(OO) {
      let {
        id: DO,
        hidden: MO,
        parked: TO,
        unslotted: SO
      } = OO;
      return (0, ZO.jsx)("div", {
        className: kO()("TopRightIcon", GO.t[DO], {
          HudPreviewGhost: MO.has(DO),
          [bO.c]: void 0 !== TO,
          [bO.g]: SO
        }),
        style: void 0 === TO ? void 0 : {
          "--parked": TO
        },
        children: (0, ZO.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          ...MD(DO),
          children: (0, ZO.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, ZO.jsx)(fO.b, {
              name: HD[DO]
            })
          })
        })
      })
    }

    function uD(OO) {
      let {
        portraitPhone: DO,
        hidden: MO,
        moved: TO
      } = OO;
      const SO = [...RO.A].reverse(),
        HO = SO.filter((OO => MO.has(OO) && !TO.has(OO)));
      return (0, ZO.jsx)("div", {
        className: kO()("TopRightIcons TouchInGame", {
          Column: DO
        }),
        children: SO.map((OO => {
          const DO = HO.indexOf(OO);
          return (0, ZO.jsx)(ID, {
            id: OO,
            hidden: MO,
            parked: DO < 0 ? void 0 : DO,
            unslotted: MO.has(OO) && TO.has(OO)
          }, OO)
        }))
      })
    }

    function kD() {
      return (0, ZO.jsx)("div", {
        className: "SocialBarContainer",
        children: (0, ZO.jsx)("div", {
          className: "SocialBarOuter",
          children: (0, ZO.jsx)("div", {
            className: "SocialBar",
            children: (0, ZO.jsx)("div", {
              className: "CondensedSocialBarInner",
              children: (0, ZO.jsx)("div", {
                className: "CondensedSectionsContainer",
                children: (0, ZO.jsxs)("div", {
                  className: "CondensedSections",
                  children: [(0, ZO.jsxs)("div", {
                    className: "CondensedSection CondensedSectionFriendRequests",
                    children: [(0, ZO.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, ZO.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, ZO.jsx)(fO.b, {
                        name: "user-clock"
                      })
                    })]
                  }), (0, ZO.jsx)("div", {
                    className: "SocialBarDividerContainer",
                    children: (0, ZO.jsx)("div", {
                      className: "SocialBarDivider"
                    })
                  }), (0, ZO.jsxs)("div", {
                    className: "CondensedSection CondensedSectionOnlineFriends",
                    children: [(0, ZO.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, ZO.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, ZO.jsx)(fO.b, {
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
    const aD = [{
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

    function QD(OO) {
      let {
        ghost: DO
      } = OO;
      const {
        t: MO
      } = (0, TO.E)();
      return (0, ZO.jsx)("div", {
        className: kO()("EffectInfosWrapper", {
          HudPreviewGhost: DO
        }),
        ...MD("effects"),
        children: aD.map((OO => {
          let {
            icon: DO,
            labelKey: TO,
            level: SO,
            leftMs: HO
          } = OO;
          return (0, ZO.jsxs)("div", {
            className: "EffectInfo",
            children: [(0, ZO.jsx)("span", {
              className: "EffectInfoIcon HudPreviewEffectIcon",
              children: (0, ZO.jsx)(fO.b, {
                name: DO
              })
            }), (0, ZO.jsxs)("div", {
              className: kO()("EffectInfoRightSide", {
                Untimed: null === HO
              }),
              children: [(0, ZO.jsxs)("div", {
                className: "EffectInfoNameWrapper",
                children: [(0, ZO.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: MO(TO)
                }), SO > 1 && (0, ZO.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: (0, OD.R)(SO)
                })]
              }), null !== HO && (0, ZO.jsx)("div", {
                className: "EffectInfoDuration SmallTextLight",
                children: (0, OD.lb)(HO)
              })]
            })]
          }, TO)
        }))
      })
    }
    const LD = {
        J: "JumpKey",
        C: "CrouchKey"
      },
      gD = {
        P: {
          icon: "crosshairs",
          labelKey: "touchKeys:scope"
        },
        X: {
          icon: "feather-pointed",
          labelKey: "touchKeys:fly"
        }
      },
      zD = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      ED = {
        0: "swords",
        1: "hammer",
        2: "cube",
        3: "cubes",
        5: "cookie"
      };

    function PD(OO) {
      let {
        presence: DO,
        portraitPhone: MO,
        hidden: SO,
        actionButtons: HO,
        joystickFixed: IO,
        keysAbove: uO,
        auraBar: QO,
        moved: LO
      } = OO;
      const {
        t: zO
      } = (0, TO.E)(), {
        faces: EO,
        items: PO
      } = DO, xO = OO => ({
        HudPreviewGhost: (0, dO.J)(OO).some((OO => SO.has(OO)))
      });
      return (0, ZO.jsxs)("div", {
        className: "InGameUi HudPreviewInGameUi",
        children: [(0, ZO.jsx)("div", {
          className: "InGameHeaderContainer Touchscreen",
          children: (0, ZO.jsxs)("div", {
            className: "InGameHeader",
            children: [(0, ZO.jsx)("div", {
              className: "InGameHeaderLogo",
              children: "bloxd.io"
            }), (0, ZO.jsx)("div", {
              className: "InGameHeaderSpacer"
            }), (0, ZO.jsx)("div", {
              className: "InGameHeaderGameName",
              children: zO("hudLayout:previewGameName")
            })]
          })
        }), (0, ZO.jsx)("div", {
          className: "TopLeftElements",
          children: (0, ZO.jsx)("div", {
            className: "InGameHeaderAndChat",
            children: (0, ZO.jsxs)("div", {
              className: "Chat",
              children: [(0, ZO.jsx)("div", {
                className: "ChatMessages HideScrollbar",
                children: [zO("hudLayout:previewChatLine"), zO("hudLayout:previewChatJoined", {
                  name: "Arthur"
                }), zO("hudLayout:previewChatJoined", {
                  name: "Alex"
                })].map((OO => (0, ZO.jsx)("div", {
                  className: "MessageWrapper",
                  children: (0, ZO.jsx)("div", {
                    className: "TextFromServer",
                    children: (0, ZO.jsx)("div", {
                      className: "IndividualText",
                      children: OO
                    })
                  })
                }, OO)))
              }), (0, ZO.jsxs)("div", {
                className: "ChatIcons",
                children: [(0, ZO.jsx)("button", {
                  type: "button",
                  tabIndex: -1,
                  className: kO()("ChatIconWrapper SmallTextLight", xO("chat")),
                  ...MD("chat"),
                  children: (0, ZO.jsx)(fO.b, {
                    name: "comment-dots",
                    className: "ChatIcon"
                  })
                }), (0, ZO.jsx)("div", {
                  className: "QuickChat",
                  children: (0, ZO.jsx)("button", {
                    type: "button",
                    tabIndex: -1,
                    className: kO()("QuickChatIconWrapper SmallTextLight", xO("quickChat")),
                    ...MD("quickChat"),
                    children: (0, ZO.jsx)(fO.b, {
                      name: "comment-smile",
                      className: "QuickChatIcon"
                    })
                  })
                })]
              })]
            })
          })
        }), (0, ZO.jsx)("div", {
          className: "RightElements RightElementsTouchscreen",
          children: (0, ZO.jsxs)("div", {
            className: "TopRightElements",
            children: [(0, ZO.jsx)("div", {
              className: "TopRightElementsLeft",
              children: (0, ZO.jsx)("div", {
                className: "TopRightIconsContainer",
                ...MD("menu"),
                children: (0, ZO.jsx)(uD, {
                  portraitPhone: MO,
                  hidden: SO,
                  moved: LO
                })
              })
            }), gO.featureFlags.useSocialFeatures && (0, ZO.jsx)("div", {
              className: "TopRightElementsRight",
              children: (0, ZO.jsx)(kD, {})
            })]
          })
        }), (0, ZO.jsx)("div", {
          className: "HudPreviewCrosshair"
        }), (0, ZO.jsx)("div", {
          className: "TouchInteractHit HudPreviewInteract",
          children: (0, ZO.jsxs)("div", {
            className: "TouchInteractKey",
            ...MD("interact"),
            children: [(0, ZO.jsx)("div", {
              className: "TouchInteractIcon",
              children: (0, ZO.jsx)(fO.b, {
                name: "hand-back-point-up"
              })
            }), (0, ZO.jsx)("div", {
              children: zO("hudLayout:previewInteract")
            })]
          })
        }), (0, ZO.jsx)("div", {
          className: "BottomCentre",
          children: (0, ZO.jsxs)("div", {
            className: "BottomElements",
            children: [(0, ZO.jsx)("div", {
              className: "BottomLeftElements Touch",
              children: (0, ZO.jsx)(QD, {
                ghost: SO.has("effects")
              })
            }), (0, ZO.jsxs)("div", {
              className: "BottomMiddleElements",
              children: [(0, ZO.jsx)("div", {
                className: "BottomScreenStatBarList",
                ...MD("hotbar"),
                children: (0, ZO.jsx)("div", {
                  className: "BottomScreenStatBarWrapper",
                  children: (0, ZO.jsxs)("div", {
                    className: "BottomScreenStatBarBackground",
                    children: [(0, ZO.jsx)("div", {
                      className: "BottomScreenStatBar HealthBar",
                      style: {
                        transform: "scaleX(0.8)",
                        transformOrigin: "left center"
                      }
                    }), (0, ZO.jsxs)("div", {
                      className: "BottomScreenStatBarText SmallTextBold",
                      children: [(0, ZO.jsx)(fO.b, {
                        name: "heart"
                      }), " 80/100"]
                    })]
                  })
                })
              }), QO && (0, ZO.jsxs)("div", {
                className: "AuraBarWrapper",
                children: [(0, ZO.jsxs)("div", {
                  className: "AuraBarLabel SmallTextBold",
                  children: [(0, ZO.jsx)("img", {
                    className: "AuraBarLabelImage",
                    src: (0, nO.c)("glint"),
                    alt: ""
                  }), (0, ZO.jsx)("div", {
                    className: "AuraBarLabelText",
                    children: "0"
                  })]
                }), (0, ZO.jsx)(aO.b, {
                  level: 2,
                  surface: "page",
                  className: "AuraBar",
                  children: (0, ZO.jsx)("div", {
                    className: "AuraBarBackground",
                    style: {
                      width: "40%"
                    }
                  })
                })]
              }), (0, ZO.jsx)("div", {
                className: "HotBarRow",
                children: (0, ZO.jsx)("div", {
                  className: kO()("HotBarContainer Touch", {
                    KeysAbove: uO
                  }),
                  children: (0, ZO.jsxs)("div", {
                    className: "HotBar",
                    ...MD("hotbar"),
                    children: [(0, ZO.jsxs)("div", {
                      className: kO()("TouchInventoryKeys", {
                        NoAuraBar: !QO
                      }),
                      children: [(0, ZO.jsx)("div", {
                        className: kO()("TouchInventoryKey ShopKey", xO("shop"), {
                          Hidden: !DO.shop
                        }),
                        ...MD("shop"),
                        children: (0, ZO.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, ZO.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, ZO.jsx)(fO.b, {
                              name: "cart-shopping"
                            })
                          })
                        })
                      }), (0, ZO.jsx)("div", {
                        className: kO()("TouchInventoryKey BagKey", xO("bag"), {
                          Hidden: !DO.bag
                        }),
                        ...MD("bag"),
                        children: (0, ZO.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, ZO.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, ZO.jsx)(fO.b, {
                              name: "backpack"
                            })
                          })
                        })
                      })]
                    }), (0, ZO.jsxs)("div", {
                      className: "HotBarGameItemsContainer",
                      children: [null !== PO && PO.map(((OO, DO) => (0, ZO.jsx)(SD, {
                        item: OO,
                        selected: OO.classList.contains("Selected")
                      }, DO))), null === PO && zD.map((OO => {
                        const DO = ED[OO];
                        return (0, ZO.jsx)("div", {
                          className: kO()("InvenItem", {
                            Selected: 0 === OO
                          }),
                          children: DO && (0, ZO.jsx)("div", {
                            className: "HudPreviewItem",
                            children: (0, ZO.jsx)(fO.b, {
                              name: DO
                            })
                          })
                        }, OO)
                      }))]
                    })]
                  })
                })
              })]
            }), (0, ZO.jsx)("div", {
              className: "BottomRightElements",
              children: (0, ZO.jsxs)("div", {
                className: "TouchComponentsButtons",
                children: [null !== EO && DD.f.map((OO => {
                  const DO = EO[OO];
                  return !DO && "U" === OO && HO && EO.A ? (0, ZO.jsx)(TD, {
                    id: "use",
                    slot: OO,
                    icon: "hand-back-point-up",
                    className: "HudPreviewContextSlot",
                    hidden: SO
                  }, OO) : DO && (0, ZO.jsx)(TD, {
                    id: DD.e[OO],
                    slot: OO,
                    face: DO,
                    className: LD[OO],
                    hidden: SO
                  }, OO)
                })), (0, DD.o)(DO, HO).map((OO => (0, ZO.jsx)(TD, {
                  id: DD.e[OO],
                  slot: OO,
                  icon: gD[OO].icon,
                  label: zO(gD[OO].labelKey),
                  className: "HudPreviewContextSlot",
                  hidden: SO
                }, OO))), null === EO && (0, ZO.jsxs)(ZO.Fragment, {
                  children: [(0, ZO.jsx)(TD, {
                    id: "jump",
                    slot: "J",
                    icon: "arrow-up-from-line",
                    className: "JumpKey",
                    hidden: SO
                  }), (0, ZO.jsx)(TD, {
                    id: "crouch",
                    slot: "C",
                    icon: "arrow-down-to-line",
                    className: "CrouchKey",
                    hidden: SO
                  }), HO && (0, ZO.jsxs)(ZO.Fragment, {
                    children: [(0, ZO.jsx)(TD, {
                      id: "attack",
                      slot: "A",
                      icon: "swords",
                      hidden: SO
                    }), (0, ZO.jsx)(TD, {
                      id: "use",
                      slot: "U",
                      icon: "hand-back-point-up",
                      hidden: SO
                    })]
                  }), (0, DD.j)(HO).map((OO => (0, ZO.jsx)(TD, {
                    id: DD.e[OO],
                    slot: OO,
                    icon: gD[OO].icon,
                    label: zO(gD[OO].labelKey),
                    hidden: SO
                  }, OO))), (0, ZO.jsx)(TD, {
                    id: "game",
                    slot: "G",
                    icon: "bolt",
                    hidden: SO
                  }), (0, ZO.jsx)(TD, {
                    id: "zoom",
                    slot: "Z",
                    icon: "magnifying-glass-plus",
                    hidden: SO
                  }), (0, ZO.jsx)(TD, {
                    id: "drop",
                    slot: "D",
                    icon: "hand-holding-box",
                    hidden: SO
                  })]
                })]
              })
            })]
          })
        }), (0, ZO.jsxs)("div", {
          className: "TouchMovementWrapper",
          children: [(0, ZO.jsx)("div", {
            className: "JoystickZone HudPreviewJoystickZone",
            children: (0, ZO.jsxs)("div", {
              className: kO()("Joystick Resting HudPreviewJoystick", {
                Floating: !IO
              }),
              ...MD("joystick"),
              children: [(0, ZO.jsx)("div", {
                className: "JoystickBase"
              }), (0, ZO.jsx)("div", {
                className: "JoystickKnob"
              })]
            })
          }), DO.sprint && (0, ZO.jsx)("div", {
            className: kO()("TouchSprintHit", xO("sprint"), {
              AtHome: !IO
            }),
            ...MD("sprint"),
            children: (0, ZO.jsx)("div", {
              className: "TouchKey TouchSprintKey Lit",
              children: (0, ZO.jsx)(fO.b, {
                name: "person-running"
              })
            })
          })]
        })]
      })
    }
    var xD = MO(1407),
      XD = MO(6891),
      pD = MO(6895);
    const wD = "HudPreviewDoc",
      CD = {
        hotbar: "TouchHotbar",
        keysAbove: "TouchHotbarKeysAbove",
        bagOnly: "TouchHotbarBagOnly",
        hasShop: "TouchHotbarHasShop",
        hasBag: "TouchHotbarHasBag"
      },
      ZD = new Set([wD, ...Object.values(CD), ...Object.values(pD.e)]),
      KD = new Set(RO.s.map(GO.G)),
      UD = new Set(GO.j),
      sD = 'style, link[rel="stylesheet"]';

    function AD(OO, DO, MO, TO) {
      const SO = new Map,
        HO = new Set,
        IO = new URL(OO.baseURI).origin,
        uO = DO => {
          var MO;
          if ("LINK" !== DO.nodeName) return !0;
          const TO = null === (MO = DO.getAttribute("href")) || void 0 === MO ? void 0 : MO.trim();
          if (!TO) return !1;
          try {
            return new URL(TO, OO.baseURI).origin === IO
          } catch {
            return !1
          }
        };
      let kO = null;
      const aO = () => {
          kO !== (0 === HO.size) && (kO = 0 === HO.size, null === TO || void 0 === TO || TO(kO))
        },
        QO = OO => {
          const DO = OO.cloneNode(!0);
          if ("LINK" === DO.tagName) {
            HO.add(DO);
            const OO = () => {
              HO.delete(DO), aO()
            };
            DO.addEventListener("load", OO), DO.addEventListener("error", OO), MO && DO.addEventListener("load", MO)
          }
          return DO
        },
        LO = () => {
          const TO = function(OO) {
              const DO = [...OO.body.children].filter((OO => OO.matches(sD)));
              return [...OO.head.querySelectorAll(sD), ...DO]
            }(OO).filter(uO),
            IO = new Set(TO);
          for (const [OO, DO] of SO) IO.has(OO) || (DO.remove(), SO.delete(OO), HO.delete(DO));
          let kO = null;
          for (let OO = TO.length - 1; OO >= 0; OO--) {
            const HO = TO[OO];
            let IO = SO.get(HO);
            IO ? "STYLE" === HO.tagName && IO.textContent !== HO.textContent && (IO.textContent = HO.textContent, null === MO || void 0 === MO || MO()) : (IO = QO(HO), SO.set(HO, IO), DO.head.insertBefore(IO, kO)), kO = IO
          }
          aO()
        };
      LO();
      const gO = new MutationObserver(LO);
      return gO.observe(OO.head, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), gO.observe(OO.body, {
        childList: !0
      }), () => {
        gO.disconnect()
      }
    }

    function RD(OO, DO, MO) {
      const TO = [...OO.documentElement.classList].filter((OO => !ZD.has(OO) && !UD.has(OO))),
        SO = [...DO.documentElement.classList].filter((OO => UD.has(OO))),
        HO = [wD, CD.hotbar, CD.hasShop, CD.hasBag, ...Object.values(pD.e)];
      "above" === MO ? HO.push(CD.keysAbove) : "bagOnly" === MO && HO.push(CD.bagOnly), DO.documentElement.className = [...TO, ...HO, ...SO].join(" ")
    }
    const jD = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"],
      eD = ["--in-game-zoom", "--ui-size"];

    function yD(OO, DO, MO, TO, SO) {
      const HO = (0, RO.v)(MO, TO, "joystick"),
        IO = (0, GO.J)((0, GO.Z)(MO, TO, SO), TO),
        uO = IO.classes.filter((OO => !KD.has(OO))),
        kO = DO.documentElement,
        aO = MO.hudLayouts[TO].hudSafe,
        QO = (0, GO.P)(aO, window.innerWidth, window.innerHeight, iD(), aO ? (0, GO.bb)(DO) : 0);
      (0, GO.fb)({
        ...IO,
        classes: uO
      }, {
        vars: kO,
        safe: kO,
        classes: kO
      }), kO.style.setProperty("--preview-joystick-shift-left", `${QO[3]}px`), kO.style.setProperty("--preview-joystick-shift-bottom", `${QO[2]}px`), kO.style.setProperty("--preview-joystick-scale", String(HO[2])), (0, XD.e)(kO, DO, MO, TO);
      for (const LO of jD) kO.style.setProperty(LO, OO.documentElement.style.getPropertyValue(LO) || "0px");
      for (const LO of eD) kO.style.setProperty(LO, OO.documentElement.style.getPropertyValue(LO))
    }

    function iD() {
      return (0, GO.W)(LO.e.get("notchSize"), window.innerWidth, window.innerHeight)
    }

    function YD(OO) {
      return (0, GO.B)(iD(), (0, GO.bb)(OO))
    }

    function WD(OO, DO, MO) {
      const TO = OO.documentElement.style,
        SO = (0, GO.T)(DO),
        HO = TO.getPropertyValue(SO);
      try {
        return MO((OO => {
          TO.setProperty(SO, String(OO))
        }))
      } finally {
        "" === HO ? TO.removeProperty(SO) : TO.setProperty(SO, HO)
      }
    }

    function fD(OO, DO) {
      const [MO, TO] = WD(OO, "hotbar", (DO => {
        const MO = MO => {
          var TO, SO;
          return DO(MO), null !== (TO = null === (SO = OO.querySelector(".HotBarGameItemsContainer")) || void 0 === SO ? void 0 : SO.getBoundingClientRect().width) && void 0 !== TO ? TO : 0
        };
        return [MO(1), MO(RO.h)]
      }));
      return MO <= 0 ? RO.h : Math.min(RO.h, Math.max(1, Math.floor(TO / MO / DO + 1e-6) * DO))
    }
    const ND = 3,
      lD = .5,
      dD = OO => OO.right - OO.left;
    const qD = (OO, DO) => Math.abs((0, vO.c)(OO).x - (0, vO.c)(DO).x) + Math.abs((0, vO.c)(OO).y - (0, vO.c)(DO).y) + Math.abs(dD(OO) - dD(DO));

    function hD(OO, DO, MO, TO, SO) {
      let {
        canKeep: HO = () => !0,
        passes: IO = ND,
        before: uO
      } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
      const kO = DO.hudLayouts[MO].hudLocked.filter(HO);
      if (0 === kO.length) return DO;
      const aO = [...dO.c].filter((TO => !kO.includes(TO) && (0, RO.v)(OO, MO, TO).join() === (0, RO.v)(DO, MO, TO).join())),
        QO = OO => {
          const DO = (0, vO.O)(aO.flatMap((DO => OO[DO] ? [OO[DO]] : [])));
          return {
            ...OO,
            cluster: null !== DO && void 0 !== DO ? DO : void 0
          }
        };
      let LO = null;
      const gO = OO => {
          LO = OO;
          const DO = SO(OO);
          return DO && {
            ...DO,
            boxes: QO(DO.boxes)
          }
        },
        zO = uO ? {
          ...uO,
          boxes: QO(uO.boxes)
        } : gO(OO),
        EO = zO && gO(DO);
      if (!zO || !EO) return DO;
      const PO = zO.boxes;
      let xO = EO.boxes;
      const XO = zO.keysAbove !== EO.keysAbove,
        pO = XO || Boolean(zO.shopAlone) !== Boolean(EO.shopAlone),
        wO = new Set(kO.filter((OO => !(0, dO.G)(OO) || !("bag" === OO ? XO : pO))));
      let CO = DO;
      for (let UO = 0; UO < IO && wO.size > 0; UO++) {
        var ZO, KO;
        const OO = new Map;
        for (const DO of wO) {
          const SO = PO[DO],
            HO = xO[DO],
            IO = SO && HO ? rD((0, RO.v)(CO, MO, DO), SO, HO, TO) : null;
          IO ? OO.set(DO, IO) : wO.delete(DO)
        }
        if (0 === OO.size) break;
        let SO = CO;
        for (const [DO, TO] of OO) SO = (0, RO._)(SO, MO, DO, TO);
        const HO = null === (ZO = gO(SO)) || void 0 === ZO ? void 0 : ZO.boxes;
        if (!HO) return DO;
        let IO = CO;
        for (const [DO, TO] of OO) {
          const OO = HO[DO];
          OO && qD(PO[DO], OO) < qD(PO[DO], xO[DO]) - lD ? IO = (0, RO._)(IO, MO, DO, TO) : wO.delete(DO)
        }
        if (IO === CO) break;
        const uO = [...OO.keys()].every((OO => wO.has(OO)));
        CO = uO ? SO : IO;
        const kO = uO ? HO : null === (KO = gO(CO)) || void 0 === KO ? void 0 : KO.boxes;
        if (!kO) return DO;
        xO = kO
      }
      return LO !== CO && SO(CO), CO
    }

    function rD(OO, DO, MO, TO) {
      let [SO, HO, IO] = OO;
      const uO = {};
      dD(MO) > 0 && Math.abs(dD(DO) - dD(MO)) > lD && (uO.scale = Math.max(RO.j, Math.min(RO.h, IO * dD(DO) / dD(MO))));
      const kO = (0, vO.c)(DO).x - (0, vO.c)(MO).x,
        aO = (0, vO.c)(DO).y - (0, vO.c)(MO).y;
      return (Math.abs(kO) > lD || Math.abs(aO) > lD) && (uO.dx = SO + kO / TO.width, uO.dy = HO + aO / TO.height), void 0 === uO.scale && void 0 === uO.dx ? null : uO
    }
    const cD = 40,
      JD = 5,
      BD = 6,
      mD = cD / 2,
      FD = 8;
    let tD = 0;

    function oD() {
      return tD > 0
    }
    const vD = OO => 0 === OO.dx && 0 === OO.dy,
      VD = .001,
      bD = OO => Math.abs(OO.dx) >= 5e-4 || Math.abs(OO.dy) >= 5e-4 ? OO : {
        dx: OO.dx,
        dy: OO.dy < 0 ? -.001 : VD
      };

    function GD(OO) {
      let {
        preview: DO,
        stageRef: MO,
        ringRef: TO,
        centreLineRef: HO,
        snapCentre: IO,
        ready: uO,
        measure: kO,
        k: aO,
        viewport: QO,
        boxes: LO,
        pieces: gO,
        selected: zO,
        insets: EO,
        layout: PO,
        canMove: xO,
        onSelect: XO,
        onMove: pO
      } = OO;
      const wO = (0, SO.useRef)(null),
        CO = (0, SO.useCallback)((() => null !== wO.current), []),
        ZO = (OO, DO) => {
          if (!DO) return null;
          const MO = (0, vO.c)(OO.origin),
            TO = (0, vO.c)(DO),
            SO = (OO.to.dx - OO.from.dx) * QO.width,
            HO = (OO.to.dy - OO.from.dy) * QO.height,
            IO = DO.right - DO.left,
            uO = DO.bottom - DO.top;
          return {
            skew: {
              x: TO.x - MO.x - SO,
              y: TO.y - MO.y - HO
            },
            box: {
              left: MO.x - IO / 2,
              top: MO.y - uO / 2,
              right: MO.x + IO / 2,
              bottom: MO.y + uO / 2
            }
          }
        },
        KO = (OO, MO) => {
          var SO;
          const IO = wO.current;
          if (!IO || IO.pointerId !== OO.pointerId) return;
          wO.current = null, null === (SO = HO.current) || void 0 === SO || SO.classList.remove("Shown", "Snapped");
          const uO = TO.current;
          if (uO && null !== IO.ringStyle && uO.setAttribute("style", IO.ringStyle), MO && IO.moved) {
            const OO = vD(IO.to) ? null : kO(IO.id),
              DO = OO ? (0, vO.L)(OO, (0, vO.I)(QO.width, QO.height, EO)) : {
                x: 0,
                y: 0
              },
              MO = {
                dx: IO.to.dx + DO.x / QO.width,
                dy: IO.to.dy + DO.y / QO.height
              },
              TO = vD(IO.to) ? MO : bD(MO);
            pO(IO.id, TO.dx, TO.dy)
          } else DO(IO.id, null), MO && IO.tapPick && XO(IO.tapPick)
        };
      return {
        busy: CO,
        handlers: {
          onPointerDown: OO => {
            var DO;
            if (!uO || wO.current || !OO.target.closest(".HudPreviewHandle")) return;
            const TO = MO.current.getBoundingClientRect(),
              SO = {
                x: (OO.clientX - TO.left) / aO,
                y: (OO.clientY - TO.top) / aO
              },
              HO = (0, vO.D)(SO, gO, cD / aO),
              IO = null !== zO ? dO.s.get(zO) : void 0,
              kO = void 0 !== IO && null !== (0, vO.D)(SO, gO.filter((OO => {
                let {
                  id: DO
                } = OO;
                return IO.has(DO)
              })), cD / aO),
              QO = "menu" === zO && void 0 !== LO.menu && (0, vO.e)(LO.menu, SO) && ("menu" === HO || null !== HO && (0, bO.n)(HO, PO.hudElements[HO])),
              EO = kO ? zO : QO ? "menu" : null,
              pO = null !== EO,
              CO = null !== EO && void 0 !== EO ? EO : HO;
            if (!CO) return;
            if (function(OO) {
                tD++;
                const DO = MO => {
                  MO.pointerId === OO && (tD = Math.max(0, tD - 1), window.removeEventListener("pointerup", DO, !0), window.removeEventListener("pointercancel", DO, !0))
                };
                window.addEventListener("pointerup", DO, !0), window.addEventListener("pointercancel", DO, !0)
              }(OO.pointerId), !xO(CO)) return void XO(pO && HO ? HO : CO);
            XO(CO);
            const [ZO, KO] = null !== (DO = PO.hudElements[CO]) && void 0 !== DO ? DO : [0, 0], UO = {
              dx: ZO,
              dy: KO
            }, sO = {
              skew: {
                x: 0,
                y: 0
              },
              box: LO[CO]
            };
            wO.current = {
              id: CO,
              pointerId: OO.pointerId,
              startX: OO.clientX,
              startY: OO.clientY,
              origin: LO[CO],
              from: UO,
              to: UO,
              moved: !1,
              home: vD(UO) ? {
                centre: (0, vO.c)(LO[CO]),
                anchor: sO
              } : null,
              away: vD(UO) ? null : sO,
              anchor: sO,
              ringStyle: null,
              tapPick: pO ? HO : null
            }, OO.currentTarget.setPointerCapture(OO.pointerId)
          },
          onPointerMove: OO => {
            const MO = wO.current;
            if (!MO || MO.pointerId !== OO.pointerId) return;
            const SO = OO.clientX - MO.startX,
              uO = OO.clientY - MO.startY;
            if (!MO.moved && Math.hypot(SO, uO) < JD) return;
            const LO = !MO.moved;
            var gO, zO;
            (MO.moved = !0, LO) && (MO.ringStyle = null !== (gO = null === (zO = TO.current) || void 0 === zO ? void 0 : zO.getAttribute("style")) && void 0 !== gO ? gO : null);
            const PO = (0, vO.I)(QO.width, QO.height, EO);
            if (!MO.home) {
              var xO;
              MO.to = {
                dx: 0,
                dy: 0
              }, DO(MO.id, MO.to);
              const OO = kO(MO.id),
                TO = null !== (xO = ZO(MO, OO)) && void 0 !== xO ? xO : {
                  skew: {
                    x: 0,
                    y: 0
                  },
                  box: MO.origin
                },
                SO = (0, vO.c)(MO.origin);
              MO.home = {
                centre: OO ? (0, vO.c)(OO) : {
                  x: SO.x - MO.from.dx * QO.width,
                  y: SO.y - MO.from.dy * QO.height
                },
                anchor: TO
              }
            }
            const XO = MO.home;
            let pO = !1;
            const CO = OO => {
                pO = !1;
                let TO = (0, vO.n)(OO.box, SO / aO, uO / aO, PO);
                const HO = QO.width / 2;
                if (IO && Math.abs((0, vO.c)(MO.origin).x + TO.x - HO) <= FD / aO) {
                  const DO = HO - (0, vO.c)(MO.origin).x,
                    SO = (0, vO.n)(OO.box, DO, TO.y, PO);
                  pO = Math.abs(SO.x - DO) < .01, pO && (TO = SO)
                }
                const kO = (0, vO.y)(MO.from, TO.x - OO.skew.x, TO.y - OO.skew.y, QO.width, QO.height);
                MO.to = bD(kO), MO.anchor = OO, DO(MO.id, MO.to)
              },
              KO = (0, vO.n)(XO.anchor.box, SO / aO, uO / aO, PO),
              UO = HO.current,
              sO = (0, vO.c)(MO.origin),
              AO = ((0, RO.F)(MO.id) ? mD : BD) / aO;
            if (Math.abs(sO.x + KO.x - XO.centre.x) <= AO && Math.abs(sO.y + KO.y - XO.centre.y) <= AO) MO.to = {
              dx: 0,
              dy: 0
            }, MO.anchor = XO.anchor, pO = IO && Math.abs(XO.centre.x - QO.width / 2) < 1, DO(MO.id, MO.to);
            else if (MO.away) CO(MO.away);
            else {
              var jO;
              CO(XO.anchor), MO.away = null !== (jO = ZO(MO, kO(MO.id))) && void 0 !== jO ? jO : XO.anchor, CO(MO.away)
            }
            null === UO || void 0 === UO || UO.classList.add("Shown"), null === UO || void 0 === UO || UO.classList.toggle("Snapped", pO), (OO => {
              const DO = TO.current;
              if (DO) {
                const {
                  skew: MO,
                  box: TO
                } = OO.anchor;
                DO.style.left = TO.left * aO + "px", DO.style.top = TO.top * aO + "px", DO.style.width = (TO.right - TO.left) * aO + "px", DO.style.height = (TO.bottom - TO.top) * aO + "px", DO.style.translate = `${((OO.to.dx-OO.from.dx)*QO.width+MO.x)*aO}px ${((OO.to.dy-OO.from.dy)*QO.height+MO.y)*aO}px`
              }
            })(MO)
          },
          onPointerUp: OO => {
            KO(OO, !0)
          },
          onPointerCancel: OO => {
            KO(OO, !1)
          }
        }
      }
    }
    var nD = MO(10151),
      OM = MO(12814),
      DM = MO(12839),
      MM = MO(12848),
      TM = MO(12852);
    const SM = "<!DOCTYPE html><html><head></head><body></body></html>";

    function HM(OO) {
      return OO.map((OO => {
        let {
          id: DO,
          box: MO
        } = OO;
        return `${DO}:${MO.left},${MO.top},${MO.right},${MO.bottom}`
      })).join(";")
    }

    function IM(OO) {
      const DO = [],
        MO = DO => (0, RO.F)(DO) && !OO.documentElement.classList.contains((0, GO.M)(DO));
      for (const uO of OO.querySelectorAll(`[${dO.e}]`)) {
        if (uO.matches(".TouchInventoryKey.Hidden")) continue;
        const OO = MO(uO.getAttribute(dO.e)) ? uO.querySelector(".ScaleOnHover") : null,
          TO = (null !== OO && void 0 !== OO ? OO : uO).getBoundingClientRect();
        (TO.width > 0 || TO.height > 0) && DO.push({
          id: uO.getAttribute(dO.e),
          box: (0, vO.g)(TO)
        })
      }
      const TO = OO => (0, vO.O)(DO.filter((DO => {
          let {
            id: MO
          } = DO;
          return OO(MO)
        })).map((OO => {
          let {
            box: DO
          } = OO;
          return DO
        }))),
        SO = {};
      for (const uO of new Set(DO.map((OO => OO.id)))) SO[uO] = TO((OO => OO === uO));
      for (const [uO, kO] of dO.s) {
        const OO = TO((OO => kO.has(OO)));
        OO && (SO[uO] = OO)
      }
      const HO = OO.querySelector(".TouchInventoryKeys"),
        IO = HO ? (0, vO.g)(HO.getBoundingClientRect()) : null;
      return {
        boxes: SO,
        pieces: DO,
        pairHome: IO
      }
    }

    function uM(OO, DO, MO) {
      const TO = DO.right - DO.left,
        SO = DO.bottom - DO.top;
      return WD(OO, "cluster", (DO => {
        const HO = MO => {
            DO(MO);
            const TO = [...OO.querySelectorAll(`[${dO.e}]:not(.HudPreviewGhost)`)].filter((OO => dO.c.has(OO.getAttribute(dO.e)))).map((OO => (0, vO.g)(OO.getBoundingClientRect()))),
              SO = (0, vO.O)(TO);
            return SO ? {
              w: SO.right - SO.left,
              h: SO.bottom - SO.top
            } : null
          },
          IO = OO => !OO || OO.w <= TO && OO.h <= SO,
          uO = HO(1),
          kO = HO(RO.h);
        if (!uO || IO(kO)) return RO.h;
        const aO = (OO, DO, MO) => DO > OO ? 1 + (MO - OO) * (RO.h - 1) / (DO - OO) : RO.h;
        let QO = Math.floor(Math.min(RO.h, aO(uO.w, kO.w, TO), aO(uO.h, kO.h, SO)) / MO + 1e-6) * MO;
        for (; QO > 1 && !IO(HO(QO));) QO = Math.round(100 * (QO - MO)) / 100;
        return Math.max(1, QO)
      }))
    }

    function kM(OO) {
      RD(document, OO, "ends");
      const DO = (0, TM.d)(OO);
      return RD(document, OO, DO), (0, DM.d)(OO, {
        inGame: !1
      }), DO
    }

    function aM(OO) {
      return "above" === kM(OO)
    }

    function QM(OO) {
      const DO = OO.querySelector(".TouchInventoryKey.ShopKey");
      return null !== DO && "1" === getComputedStyle(DO).getPropertyValue("--touch-shop-above").trim()
    }

    function LM(OO, DO) {
      let {
        layout: MO,
        orientation: TO,
        viewport: HO,
        replicaKey: IO,
        joystickFixed: uO,
        busy: kO
      } = DO;
      const [aO, QO] = (0, SO.useState)(null), [LO, gO] = (0, SO.useState)({
        boxes: {},
        pieces: []
      }), [zO, EO] = (0, SO.useState)({
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }), [PO, xO] = (0, SO.useState)("ends"), [XO, pO] = (0, SO.useState)(!1), [wO, CO] = (0, SO.useState)(!1), ZO = (0, SO.useCallback)((OO => {
        pO(OO), OO && CO(!0)
      }), []), KO = MO.hudLayouts[TO].hudSafe;
      (0, SO.useLayoutEffect)((() => function(OO, DO) {
        const MO = OO.contentDocument;
        try {
          MO.open(), MO.write(SM), MO.close()
        } catch {
          const MO = () => {
            const TO = OO.contentDocument;
            "about:srcdoc" === (null === TO || void 0 === TO ? void 0 : TO.URL) && "complete" === TO.readyState && (OO.removeEventListener("load", MO), DO(TO))
          };
          return OO.addEventListener("load", MO), OO.srcdoc = SM, () => {
            OO.removeEventListener("load", MO)
          }
        }
        return DO(MO), () => {}
      }(OO.current, QO)), [OO]);
      const UO = (0, SO.useCallback)((() => {
          aO && ((0, bO.q)(aO), gO(IM(aO)), EO(function(OO, DO) {
            const MO = YD(OO),
              [TO, SO, HO, IO] = DO ? (0, GO.F)(DO, window.innerWidth, window.innerHeight, MO) : MO;
            return {
              top: TO,
              right: SO,
              bottom: HO,
              left: IO
            }
          }(aO, KO)))
        }), [aO, KO]),
        sO = (0, SO.useCallback)((() => {
          aO && xO(kM(aO))
        }), [aO]),
        AO = (0, SO.useRef)((() => {}));
      return AO.current = () => {
        sO(), kO() || UO()
      }, (0, SO.useLayoutEffect)((() => {
        if (aO) return AD(document, aO, (() => {
          AO.current()
        }), ZO)
      }), [aO, ZO]), (0, SO.useLayoutEffect)(sO, [sO, HO]), (0, SO.useLayoutEffect)((() => {
        aO && (RD(document, aO, PO), yD(document, aO, MO, TO, uO), sO(), UO())
      }), [aO, MO, TO, PO, IO, uO, HO, UO, sO]), (0, SO.useEffect)((() => {
        var OO;
        if (!aO) return;
        const DO = new ResizeObserver((() => {
          kO() || UO()
        }));
        for (const MO of aO.querySelectorAll(`[${dO.e}]`)) DO.observe(MO);
        return null === (OO = aO.fonts) || void 0 === OO || OO.ready.then(UO), () => {
          DO.disconnect()
        }
      }), [aO, UO, kO, IO]), {
        doc: aO,
        boxes: LO.boxes,
        pieces: LO.pieces,
        insets: zO,
        keysAbove: "above" === PO,
        ready: XO,
        settled: wO
      }
    }
    const gM = 250,
      zM = 18,
      EM = 7.5,
      PM = 14,
      xM = ["Above", "Below", "Left", "Right"];

    function XM(OO, DO, MO, TO, SO) {
      const HO = MO[OO],
        IO = (HO.left + HO.right) / 2,
        uO = (HO.top + HO.bottom) / 2,
        kO = (DO.length * EM + PM) / TO,
        aO = zM / TO,
        QO = {
          Above: {
            left: IO - kO / 2,
            top: HO.top - aO,
            right: IO + kO / 2,
            bottom: HO.top
          },
          Below: {
            left: IO - kO / 2,
            top: HO.bottom,
            right: IO + kO / 2,
            bottom: HO.bottom + aO
          },
          Left: {
            left: HO.left - kO,
            top: uO - aO / 2,
            right: HO.left,
            bottom: uO + aO / 2
          },
          Right: {
            left: HO.right,
            top: uO - aO / 2,
            right: HO.right + kO,
            bottom: uO + aO / 2
          }
        },
        LO = function(OO, DO) {
          return Object.keys(OO).filter((OO => OO !== DO)).map((DO => OO[DO]))
        }(MO, OO),
        gO = {
          left: 0,
          top: 0,
          right: SO.width,
          bottom: SO.height
        };
      return xM[(0, vO.u)(xM.map((OO => QO[OO])), LO, {
        bounds: gO
      })]
    }

    function pM(OO) {
      var DO;
      const {
        layout: MO,
        orientation: HO,
        selected: IO,
        onSelect: uO,
        onMove: aO,
        canMove: QO,
        actionButtons: LO,
        joystickFixed: gO,
        presence: zO,
        keyNames: EO,
        maxHeight: xO,
        apiRef: XO
      } = OO, {
        t: pO
      } = (0, TO.E)(), wO = function() {
        const [OO, DO] = (0, tO.b)();
        return (0, SO.useMemo)((() => ({
          width: OO,
          height: DO
        })), [OO, DO])
      }(), CO = (null !== (DO = (0, PO.d)("maxAuraLevel")) && void 0 !== DO ? DO : 0) > 0, KO = MO.hudLayouts[HO], UO = (0, SO.useRef)(null), sO = (0, SO.useRef)(null), AO = (0, SO.useRef)(null), jO = (0, SO.useRef)(null), eO = (0, SO.useRef)(null), yO = (0, SO.useRef)(null), iO = (0, oO.b)(UO).width, WO = iO > 0 ? (0, vO.E)(iO, wO.width, wO.height, xO) : 0, NO = (0, SO.useRef)((() => !1)), lO = (0, SO.useCallback)((() => NO.current()), []), qO = `${LO}:${gO}:${CO}`, {
        doc: hO,
        boxes: rO,
        pieces: cO,
        insets: JO,
        keysAbove: BO,
        ready: mO,
        settled: FO
      } = LM(AO, {
        layout: MO,
        orientation: HO,
        viewport: wO,
        replicaKey: qO,
        joystickFixed: gO,
        busy: lO
      }), nO = (0, SO.useCallback)((function(OO) {
        hO && function(OO, DO, MO, TO, SO) {
          yD(document, OO, DO, MO, TO), "shop" === SO ? aM(OO) : ("bag" !== SO && "inventory" !== SO && "hotbar" !== SO || (0, OM.e)(OO), (0, MM.j)(OO))
        }(hO, OO, HO, gO, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
      }), [hO, HO, gO]), OD = (0, SO.useCallback)((OO => {
        if (!hO || !FO) return null;
        nO(OO);
        const DO = aM(hO),
          MO = function(OO, DO) {
            let {
              boxes: MO,
              pieces: TO,
              pairHome: SO
            } = OO;
            const HO = TO.find((OO => dO.o.has(OO.id)));
            if (!HO || !SO) return MO;
            const IO = (0, vO.c)(SO),
              uO = DO(HO.id),
              kO = dD(HO.box) / uO / 2,
              aO = (HO.box.bottom - HO.box.top) / uO / 2;
            return {
              ...MO,
              inventory: {
                left: IO.x - kO,
                top: IO.y - aO,
                right: IO.x + kO,
                bottom: IO.y + aO
              }
            }
          }(IM(hO), (DO => (0, RO.v)(OO, HO, DO)[2]));
        return {
          boxes: MO,
          keysAbove: DO,
          shopAlone: QM(hO)
        }
      }), [hO, FO, nO, HO]), DD = (0, SO.useRef)(null), MD = (0, SO.useRef)(null), TD = (0, SO.useRef)(MO);
      TD.current = MO;
      const SD = (0, SO.useCallback)((() => {
        null !== DD.current && (cancelAnimationFrame(DD.current), DD.current = null)
      }), []);
      (0, SO.useEffect)((() => SD), [MO, SD]);
      const HD = (0, SO.useRef)(-1 / 0),
        {
          lockable: ID
        } = OO,
        uD = (0, SO.useCallback)((function(OO) {
          let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (nO(OO, DO), HD.current = performance.now(), !FO || 0 === MO.hudLayouts[HO].hudLocked.length) return;
          const TO = MO;
          SD(), DD.current = requestAnimationFrame((() => {
            var MO;
            if (DD.current = null, TD.current !== TO) return;
            const SO = (null === (MO = MD.current) || void 0 === MO ? void 0 : MO.from) === TO ? MD.current.measured : OD(TO);
            SO && (MD.current = {
              from: TO,
              measured: SO
            }), nO(SO ? hD(TO, OO, HO, wO, OD, {
              canKeep: ID,
              passes: 1,
              before: SO
            }) : OO, DO)
          }))
        }), [nO, FO, MO, HO, wO, OD, ID, SD]),
        kD = GD({
          preview: (OO, DO) => {
            DO ? uD((0, RO._)(MO, HO, OO, DO), OO) : (SD(), nO(MO, OO))
          },
          stageRef: sO,
          ringRef: jO,
          centreLineRef: eO,
          snapCentre: MO.hudSnapCentre,
          ready: FO,
          measure: OO => {
            const DO = hO && mO ? IM(hO).boxes[OO] : void 0;
            return DO && (0, vO.k)(DO, wO.width, wO.height) ? DO : null
          },
          k: WO,
          viewport: wO,
          boxes: rO,
          pieces: cO,
          selected: IO,
          insets: JO,
          layout: KO,
          canMove: QO,
          onSelect: uO,
          onMove: (OO, DO, MO) => {
            SD(), aO(OO, DO, MO)
          }
        });
      (0, SO.useLayoutEffect)((() => {
        NO.current = kD.busy
      }), [kD.busy]);
      const aD = (0, SO.useRef)([]),
        QD = (0, SO.useRef)(KO.hudElements);
      (0, SO.useEffect)((() => {
        for (const SO of Object.keys(KO.hudElements)) {
          var OO, DO, MO, TO;
          (null !== (OO = null === (DO = KO.hudElements[SO]) || void 0 === DO ? void 0 : DO[2]) && void 0 !== OO ? OO : 1) > (null !== (MO = null === (TO = QD.current[SO]) || void 0 === TO ? void 0 : TO[2]) && void 0 !== MO ? MO : 1) && QO(SO) && !(0, bO.n)(SO, KO.hudElements[SO]) && aD.current.push(...(0, dO.I)(SO, BO, QO))
        }
        QD.current = KO.hudElements
      }), [KO.hudElements, QO, BO]), (0, SO.useEffect)((() => {
        if (!mO) return;
        const OO = (0, vO.I)(wO.width, wO.height, JO);
        for (const MO of (0, dO.H)(aD.current.splice(0), rO, OO, QO)) {
          const TO = rO[MO];
          if (!TO || kD.busy() || !(0, vO.k)(TO, wO.width, wO.height)) continue;
          const SO = (0, vO.L)(TO, OO);
          if (0 !== SO.x || 0 !== SO.y) {
            var DO;
            const [OO, TO] = null !== (DO = KO.hudElements[MO]) && void 0 !== DO ? DO : [0, 0];
            aO(MO, OO + SO.x / wO.width, TO + SO.y / wO.height, !0)
          }
        }
      }), [rO, mO]), (0, SO.useImperativeHandle)(XO, (() => ({
        setScale: (OO, DO) => {
          uD((0, RO._)(MO, HO, OO, {
            scale: DO
          }))
        },
        setKeyStyle: OO => {
          nO({
            ...MO,
            ...OO
          })
        },
        keepLocks: (OO, DO) => (SD(), hD(OO, DO, HO, wO, OD, {
          canKeep: ID
        })),
        setSafe: OO => {
          const DO = (0, GO.F)(OO, wO.width, wO.height, YD(null !== hO && void 0 !== hO ? hO : document));
          uD((0, RO.ab)(MO, HO, OO)), yO.current && (yO.current.style.inset = DO.map((OO => OO * WO + "px")).join(" "))
        }
      })), [nO, uD, OD, SD, ID, hO, MO, HO, wO, WO]);
      const LD = (0, RO.o)(KO.hudElements),
        gD = IO ? rO[IO] : void 0,
        zD = IO ? (0, dO.D)(IO, LO, pO, EO) : "",
        ED = IO ? (0, VO.f)(IO, cO, KO) : [],
        XD = new Set((0, bO.l)(KO.hudElements)),
        pD = ED.join(),
        wD = (0, SO.useRef)(OO.onReady);
      wD.current = OO.onReady, (0, SO.useEffect)((() => {
        var OO;
        null === (OO = wD.current) || void 0 === OO || OO.call(wD, FO)
      }), [FO]);
      const CD = (0, SO.useRef)(OO.onMeasured);
      (0, SO.useLayoutEffect)((() => {
        CD.current = OO.onMeasured
      }));
      const ZD = (0, SO.useRef)({
          layout: null,
          input: "",
          caps: {}
        }),
        KD = [HM(cO), wO.width, wO.height, JO.top, JO.right, JO.bottom, JO.left, mO, qO].join("|");
      (0, SO.useEffect)((() => {
        const OO = pD ? pD.split(",") : [],
          DO = () => {
            var DO;
            null === (DO = CD.current) || void 0 === DO || DO.call(CD, rO, OO, ZD.current.caps)
          };
        let MO;
        const TO = () => {
          const OO = TD.current;
          if (!hO || OO === ZD.current.layout && KD === ZD.current.input) return !1;
          const SO = HD.current + gM - performance.now();
          return OO === ZD.current.layout && (SO > 0 || lO()) ? (MO = setTimeout((() => {
            TO() && DO()
          }), Math.max(SO, gM / 4)), !1) : (ZD.current = {
            layout: OO,
            input: KD,
            caps: {
              hotbar: fD(hO, RO.k),
              cluster: uM(hO, (0, vO.I)(wO.width, wO.height, JO), RO.k)
            }
          }, !0)
        };
        return TO(), DO(), () => {
          clearTimeout(MO)
        }
      }), [rO, pD, hO, wO, JO, KD, lO]);
      const UD = OO => ({
        left: OO.left * WO,
        top: OO.top * WO,
        width: (OO.right - OO.left) * WO,
        height: (OO.bottom - OO.top) * WO
      });
      return (0, ZO.jsx)("div", {
        ref: UO,
        className: "HudPreviewBox",
        style: {
          height: wO.height * WO
        },
        children: (0, ZO.jsxs)("div", {
          ref: sO,
          className: "HudPreviewStage",
          style: {
            width: wO.width * WO,
            height: wO.height * WO
          },
          children: [(0, ZO.jsx)("iframe", {
            ref: AO,
            className: "HudPreviewFrame",
            title: pO("hudLayout:preview"),
            "aria-hidden": !0,
            tabIndex: -1,
            style: {
              width: wO.width,
              height: wO.height,
              transform: `scale(${WO})`
            }
          }), hO && (0, YO.createPortal)((0, ZO.jsx)(PD, {
            presence: zO,
            portraitPhone: (0, xD.y)(wO.width, wO.height),
            hidden: LD,
            actionButtons: LO,
            joystickFixed: gO,
            keysAbove: BO,
            auraBar: CO,
            moved: XD
          }), hO.body), (0, ZO.jsxs)("div", {
            className: "HudPreviewOverlay",
            ...kD.handlers,
            ...nD.d,
            children: [(0, ZO.jsx)("div", {
              ref: yO,
              className: "HudPreviewSafeZone",
              style: {
                top: JO.top * WO,
                right: JO.right * WO,
                bottom: JO.bottom * WO,
                left: JO.left * WO
              }
            }), cO.map(((OO, DO) => {
              let {
                id: MO,
                box: TO
              } = OO;
              return (0, ZO.jsx)("div", {
                className: "HudPreviewHandle",
                style: UD((0, vO.p)(TO, cD / WO))
              }, `${MO}:${DO}`)
            })), KO.hudLocked.map((OO => {
              const DO = rO[OO];
              return DO && (0, ZO.jsx)("span", {
                className: "HudPreviewLockBadge",
                style: {
                  left: DO.right * WO,
                  top: DO.top * WO
                },
                children: (0, ZO.jsx)(fO.b, {
                  name: "lock"
                })
              }, OO)
            })), (0, ZO.jsx)("div", {
              ref: eO,
              className: "HudPreviewCentreLine",
              style: {
                left: wO.width / 2 * WO
              }
            }), IO && gD && (0, ZO.jsx)("div", {
              ref: jO,
              className: kO()("HudPreviewRing", {
                Fixed: !QO(IO),
                Overlap: ED.length > 0
              }),
              style: UD(gD),
              children: (0, ZO.jsx)("span", {
                className: kO()("HudPreviewRingLabel", XM(IO, zD, rO, WO, wO)),
                children: zD
              })
            })]
          })]
        })
      })
    }
    var wM = MO(5598);
    const CM = "hudFullScreen";

    function ZM(OO) {
      let {
        onClose: DO,
        onUndo: MO,
        undoSteps: HO,
        closePopup: IO,
        children: uO,
        ...aO
      } = OO;
      const {
        t: LO
      } = (0, TO.E)(), gO = (0, SO.useRef)(null);
      (0, FO.r)("popup", gO, DO),
      function(OO) {
        const DO = (0, SO.useRef)(OO);
        DO.current = OO, (0, SO.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [CM]: !0
          }, "");
          let OO = !1;
          const MO = () => {
            OO = !0, DO.current()
          };
          return window.addEventListener("popstate", MO), () => {
            var DO;
            window.removeEventListener("popstate", MO), !OO && null !== (DO = window.history.state) && void 0 !== DO && DO[CM] && window.history.back()
          }
        }), [])
      }(DO), (0, SO.useEffect)((() => {
        function OO(OO) {
          if ("Escape" === OO.key) {
            if (OO.stopPropagation(), OO.repeat) return;
            (null !== IO && void 0 !== IO ? IO : DO)()
          }
        }
        return window.addEventListener("keydown", OO, !0), () => {
          window.removeEventListener("keydown", OO, !0)
        }
      }), [DO, IO]);
      const [zO, EO] = (0, SO.useState)(!1), {
        onReady: PO
      } = aO, xO = (0, SO.useCallback)((OO => {
        EO(OO), null === PO || void 0 === PO || PO(OO)
      }), [PO]), XO = (0, SO.useRef)(null), pO = (0, SO.useRef)(null);
      (0, wM.d)(XO, !zO), (0, wM.d)(pO, !zO);
      const wO = (0, SO.useRef)(null),
        CO = (0, oO.b)(wO).height;
      return (0, YO.createPortal)((0, ZO.jsxs)("div", {
        ref: gO,
        className: kO()("HudFullScreenEditor TooltipLayer", {
          Upright: "portrait" === aO.orientation
        }),
        children: [(0, ZO.jsxs)("div", {
          className: "HudEditorSide",
          children: [(0, ZO.jsxs)("div", {
            className: "HudEditorHead",
            children: [(0, ZO.jsx)("div", {
              ref: XO,
              children: (0, ZO.jsx)(QO.X, {
                className: "HudEditorUndo",
                disabled: 0 === HO,
                analyticsClick: {
                  id: "hud_layout.undo"
                },
                onClick: MO,
                children: LO("hudLayout:undo")
              })
            }), (0, ZO.jsx)(QO.f, {
              className: "HudEditorDone",
              onClick: DO,
              padDefaultFocus: !0,
              children: LO("hudLayout:done")
            })]
          }), (0, ZO.jsx)("div", {
            ref: pO,
            className: "HudEditorScroll",
            children: uO
          })]
        }), (0, ZO.jsx)("div", {
          ref: wO,
          className: "HudEditorStage",
          children: CO > 0 && (0, ZO.jsx)(pM, {
            ...aO,
            maxHeight: CO,
            onReady: xO
          })
        })]
      }), document.body)
    }
    var KM = MO(12861);
    const UM = [{
        colour: MO(4286).c,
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
      sM = 250;

    function AM(OO) {
      let {
        colour: DO,
        previewApi: MO,
        flushRef: HO
      } = OO;
      const {
        t: IO
      } = (0, TO.E)(), [uO, kO] = (0, SO.useState)(null), aO = (0, SO.useRef)(null), QO = (0, SO.useRef)(), LO = (0, SO.useRef)(!1), gO = (0, SO.useCallback)((() => {
        clearTimeout(QO.current), null !== aO.current && ((0, RO.N)(aO.current), aO.current = null)
      }), []);
      (0, SO.useEffect)((() => gO), [gO]);
      const zO = (0, SO.useCallback)((() => {
        gO(), kO(null)
      }), [gO]);
      return (0, SO.useImperativeHandle)(HO, (() => zO), [zO]), (0, ZO.jsx)(KM.e, {
        label: IO("hudLayout:keyColour"),
        value: null !== uO && void 0 !== uO ? uO : DO,
        swatches: UM.map((OO => ({
          colour: OO.colour,
          label: IO(`hudLayout:keyColour_${OO.name}`)
        }))),
        customLabel: IO("hudLayout:keyColourCustom"),
        onChange: OO => {
          var DO;
          aO.current = OO, kO(OO), null === (DO = MO.current) || void 0 === DO || DO.setKeyStyle({
            hudKeyColour: OO
          }), clearTimeout(QO.current), QO.current = setTimeout(zO, sM), LO.current || (LO.current = !0, (0, sO.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: "colour"
          }))
        }
      })
    }
    const RM = ".HudEditorScroll",
      jM = 150,
      eM = 1500;
    const yM = OO => `${Math.round(100*OO)}%`;

    function iM(OO) {
      let {
        info: DO,
        tuple: MO,
        props: SO
      } = OO;
      const {
        t: HO
      } = (0, TO.E)();
      return (0, ZO.jsx)(EO.g, {
        name: HO("hudLayout:size"),
        min: RO.j,
        max: RO.h,
        step: RO.k,
        initValue: MO[2],
        disabled: SO.locked.has(DO.id),
        selectableMax: SO.scaleCaps[DO.id],
        cappedNote: HO("hudLayout:sizeCapped"),
        format: yM,
        onChange: OO => {
          SO.onScalePreview(DO.id, OO)
        },
        onChangeComplete: OO => {
          SO.onScale(DO.id, OO)
        }
      })
    }

    function YM(OO) {
      const {
        t: DO
      } = (0, TO.E)(), {
        present: MO,
        elements: HO,
        selected: IO,
        onSelect: uO,
        onHidden: aO,
        onReset: QO,
        note: LO,
        actionButtons: gO,
        keyNames: zO,
        locked: EO,
        lockable: PO,
        onLocked: xO
      } = OO, {
        rowIconsOpen: XO,
        onRowIconsOpen: pO
      } = OO, wO = (0, SO.useRef)(null), CO = null !== IO && (XO || !(0, RO.F)(IO));
      return (0, SO.useEffect)((() => {
        var OO;
        const DO = IO ? null === (OO = wO.current) || void 0 === OO ? void 0 : OO.querySelector(`[data-hud-row="${IO}"]`) : null;
        if (!DO) return;
        const MO = DO.closest(RM),
          TO = performance.now();
        let SO = null;
        const HO = () => {
            clearInterval(kO), null === MO || void 0 === MO || MO.removeEventListener("scroll", uO)
          },
          uO = () => {
            oD() || HO()
          },
          kO = setInterval((() => {
            const OO = performance.now();
            OO - TO > eM ? HO() : oD() ? SO = null : null === SO ? SO = OO : OO - SO >= jM && (HO(), function(OO) {
              const DO = OO.closest(RM);
              if (!DO) return;
              const {
                top: MO,
                bottom: TO
              } = DO.getBoundingClientRect(), SO = MO + 8, HO = TO - 8, IO = OO.getBoundingClientRect();
              IO.top < SO ? DO.scrollBy({
                top: IO.top - SO,
                behavior: "smooth"
              }) : IO.bottom > HO && DO.scrollBy({
                top: Math.min(IO.bottom - HO, IO.top - SO),
                behavior: "smooth"
              })
            }(DO))
          }), 50);
        return null === MO || void 0 === MO || MO.addEventListener("scroll", uO, {
          passive: !0
        }), HO
      }), [IO, CO]), (0, ZO.jsx)("div", {
        ref: wO,
        className: "SettingBoxGroup HudElementList",
        children: dO.k.filter((OO => MO.has(OO.id) && (XO || !(0, RO.F)(OO.id)))).map((MO => {
          const TO = (0, RO.x)(HO, MO.id),
            SO = (0, RO.p)(HO, MO.id),
            wO = MO.id === IO,
            CO = LO(MO.id, wO);
          return (0, ZO.jsxs)("div", {
            "data-hud-row": MO.id,
            className: kO()("SettingBox HudElementRow", {
              Open: wO,
              Hidden: SO,
              Child: void 0 !== MO.parent,
              Grandchild: (0, dO.w)(MO.id).length > 1
            }),
            children: [(0, ZO.jsxs)("div", {
              className: "HudElementRowHead",
              children: [(0, ZO.jsx)("button", {
                type: "button",
                className: "HudElementRowName",
                "aria-expanded": wO,
                onClick: () => {
                  uO(MO.id)
                },
                children: (0, ZO.jsxs)("span", {
                  className: "HudElementRowLabel",
                  children: [(0, dO.D)(MO.id, gO, DO, zO), 1 !== TO[2] && !wO && (0, ZO.jsxs)(ZO.Fragment, {
                    children: [" ", (0, ZO.jsx)("span", {
                      className: "HudElementRowSize",
                      children: yM(TO[2])
                    })]
                  }), " ", (0, ZO.jsx)("span", {
                    className: "HudElementRowChevron",
                    children: "\u25be"
                  })]
                })
              }), (0, ZO.jsx)(cO, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: MO.id,
                actionButtons: gO,
                keyNames: zO,
                locked: EO.has(MO.id),
                lockable: PO(MO.id),
                onLocked: xO
              }), "menu" === MO.id && (0, ZO.jsx)(JO, {
                className: "HudElementRowIcon",
                open: XO,
                name: (0, dO.D)(MO.id, gO, DO, zO),
                onToggle: pO
              }), "menu" !== MO.id && (0, ZO.jsx)(hO, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: MO.id,
                elements: HO,
                actionButtons: gO,
                keyNames: zO,
                onHidden: aO
              }), (0, ZO.jsx)(rO, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                onlyWhenMoved: !0,
                locked: EO.has(MO.id),
                id: MO.id,
                elements: HO,
                actionButtons: gO,
                keyNames: zO,
                onReset: QO
              })]
            }), wO && (0, ZO.jsx)(iM, {
              info: MO,
              tuple: TO,
              props: OO
            }), CO && (0, ZO.jsx)("div", {
              className: "HudElementNote",
              children: CO
            })]
          }, MO.id)
        }))
      })
    }
    var WM = MO(6882);
    const fM = 2,
      NM = OO => {
        const DO = GO.w * ("sides" === OO ? window.innerWidth : window.innerHeight);
        return Math.min(64, Math.floor(DO / fM) * fM)
      };

    function lM(OO, DO, MO) {
      const [TO, SO, HO, IO] = OO;
      return "sides" === DO ? [TO, MO, HO, MO] : [MO, SO, MO, IO]
    }
    const dM = [null, null, null, null],
      qM = OO => `${OO}px`;

    function hM(OO) {
      let {
        safe: DO,
        onPreview: MO,
        onCommit: HO
      } = OO;
      const {
        t: IO
      } = (0, TO.E)(), uO = (0, GO.F)(null !== DO && void 0 !== DO ? DO : dM, window.innerWidth, window.innerHeight, YD(document).map(Math.round)), kO = (0, SO.useRef)(null !== DO && void 0 !== DO ? DO : dM);
      kO.current = null !== DO && void 0 !== DO ? DO : dM;
      const aO = OO => {
        const DO = Math.min(NM(OO), "sides" === OO ? Math.max(uO[1], uO[3]) : Math.max(uO[0], uO[2]));
        return (0, ZO.jsx)(EO.g, {
          name: IO("sides" === OO ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
          min: 0,
          max: NM(OO),
          step: fM,
          initValue: DO,
          format: qM,
          onChange: DO => {
            MO(lM(kO.current, OO, DO))
          },
          onChangeComplete: TO => {
            if (TO === DO) return void MO(kO.current);
            const SO = lM(kO.current, OO, TO);
            kO.current = SO, HO(SO), (0, sO.reportAnalyticsClick)({
              id: "hud_layout.safe_zone",
              value: OO
            })
          }
        })
      };
      return (0, ZO.jsxs)("div", {
        className: "SettingBoxGroup HudSafeZone",
        children: [(0, ZO.jsxs)("div", {
          className: "SettingBox HudSafeZoneHeader",
          children: [(0, ZO.jsx)("div", {
            children: IO("hudLayout:safeZone")
          }), (0, ZO.jsx)(QO.X, {
            active: null === DO,
            pressed: null === DO,
            onClick: () => {
              HO(null)
            },
            children: IO("hudLayout:safeZoneAuto")
          })]
        }), aO("sides"), aO("ends")]
      })
    }
    const rM = 50;
    const cM = {
      cluster: "hudLayout:clusterNote",
      inventory: "hudLayout:inventoryNote",
      menu: "hudLayout:menuNote",
      sprint: "hudLayout:sprintNote",
      effects: "hudLayout:effectsNote",
      zoom: "hudLayout:zoomNote",
      drop: "hudLayout:dropNote"
    };

    function JM(OO) {
      let {
        onClose: DO
      } = OO;
      const {
        t: MO
      } = (0, TO.E)(), HO = (0, RO.W)(), {
        clientEscMenuOptions: IO
      } = (0, LO.n)(["clientEscMenuOptions"]), uO = (0, jO.h)(), kO = HO.hudLayouts[uO], [aO, gO] = (0, SO.useState)(null), {
        rowIconsOpen: zO,
        onRowIconsOpen: PO,
        select: xO
      } = function(OO, DO) {
        const [MO, TO] = (0, SO.useState)((() => RO.A.some((DO => void 0 !== OO.hudElements[DO] || OO.hudLocked.includes(DO))))), HO = (0, SO.useCallback)((OO => {
          DO(OO), (0, RO.F)(OO) && TO(!0)
        }), [DO]);
        return {
          rowIconsOpen: MO,
          onRowIconsOpen: TO,
          select: HO
        }
      }(kO, gO), [XO, pO] = (0, SO.useState)([]), [wO, CO] = (0, SO.useState)(null), [KO, UO] = function() {
        const [OO, DO] = (0, SO.useState)({}), MO = (0, SO.useCallback)((OO => {
          DO((DO => [...new Set([...Object.keys(DO), ...Object.keys(OO)])].every((MO => DO[MO] === OO[MO])) ? DO : OO))
        }), []);
        return [OO, MO]
      }(), AO = (0, SO.useCallback)(((OO, DO, MO) => {
        pO(DO), UO(MO);
        const TO = Object.keys(OO);
        CO((OO => (null === OO || void 0 === OO ? void 0 : OO.size) === TO.length && TO.every((DO => OO.has(DO))) ? OO : new Set(TO)))
      }), [UO]), {
        gameState: eO
      } = (0, LO.n)(["gameState"]), [yO] = (0, SO.useState)((() => "inGame" === eO ? (0, DD.s)(document) : DD.d)), iO = (0, SO.useRef)(null), YO = (0, WM.u)(IO.joystickMode), WO = IO.touchActionButtons, NO = (0, SO.useMemo)((() => (0, DD.p)(yO, WO)), [yO, WO]), lO = (0, SO.useMemo)((() => new Set((0, DD.o)(yO, WO).map((OO => DD.e[OO])))), [yO, WO]);
      (0, SO.useEffect)((() => {
        (0, sO.reportAnalyticsClick)({
          id: "hud_layout.open"
        })
      }), []);
      const qO = function(OO, DO) {
          const MO = (0, SO.useRef)([]),
            TO = (0, SO.useRef)(OO),
            [HO, IO] = (0, SO.useState)(0),
            uO = (0, SO.useCallback)((OO => {
              OO !== TO.current && (MO.current.push(TO.current), MO.current.length > rM && MO.current.shift(), TO.current = OO, IO(MO.current.length))
            }), []);
          (0, SO.useEffect)((() => {
            uO((0, RO.n)())
          }), [OO, uO]), (0, SO.useEffect)((() => {
            MO.current = [], IO(0)
          }), [DO]);
          const kO = (0, SO.useCallback)((OO => {
            uO((0, RO.n)()), OO() && (TO.current = (0, RO.n)())
          }), [uO]);
          return {
            steps: HO,
            onUndo: (0, SO.useCallback)((() => {
              uO((0, RO.n)());
              const OO = MO.current.pop();
              IO(MO.current.length), OO && kO((() => (0, RO.S)(OO)))
            }), [uO, kO]),
            amend: kO
          }
        }(HO, uO),
        hO = (0, SO.useRef)(null),
        [rO, cO] = (0, SO.useState)(!1),
        JO = (0, SO.useCallback)((() => {
          cO(!1)
        }), []),
        BO = (0, SO.useMemo)((() => new Set(kO.hudLocked)), [kO.hudLocked]),
        FO = OO => {
          var DO, MO;
          const TO = (0, RO.n)(),
            SO = OO(TO);
          return (0, RO.S)(null !== (DO = null === (MO = iO.current) || void 0 === MO ? void 0 : MO.keepLocks(TO, SO)) && void 0 !== DO ? DO : SO)
        },
        tO = (OO, DO) => FO((MO => (0, RO._)(MO, uO, OO, DO))),
        oO = OO => ("joystick" !== OO || YO) && !(0, bO.n)(OO, kO.hudElements[OO]),
        vO = OO => ("joystick" !== OO || YO) && !BO.has(OO),
        VO = new Set(dO.k.map((OO => OO.id)).filter((OO => {
          const DO = RO.q[OO].hiddenByDefault && !(0, DD.m)(yO, OO);
          return null === wO || wO.has(OO) || (0, RO.p)(kO.hudElements, OO) && !DO
        }))),
        GO = {
          present: VO,
          actionButtons: WO,
          keyNames: NO,
          scaleCaps: KO,
          elements: kO.hudElements,
          selected: aO,
          onSelect: xO,
          rowIconsOpen: zO,
          onRowIconsOpen: PO,
          onScalePreview: (OO, DO) => {
            var MO;
            null === (MO = iO.current) || void 0 === MO || MO.setScale(OO, DO)
          },
          onScale: (OO, DO) => {
            tO(OO, {
              scale: DO
            }), (0, sO.reportAnalyticsClick)({
              id: "hud_layout.edit",
              value: `size:${OO}`
            })
          },
          onHidden: (OO, DO) => {
            tO(OO, {
              hidden: DO
            }), (0, sO.reportAnalyticsClick)({
              id: "hud_layout.edit",
              value: `${DO?"hide":"show"}:${OO}`
            })
          },
          onReset: OO => {
            tO(OO, RO.c)
          },
          locked: BO,
          lockable: oO,
          onLocked: (OO, DO) => {
            FO((MO => (0, RO.$)(MO, uO, OO, DO)))
          },
          note: (OO, DO) => {
            const TO = DO && XO.length > 0 ? (0, ZO.jsxs)("span", {
              className: "HudElementOverlap",
              children: [(0, ZO.jsx)(fO.b, {
                name: "triangle-exclamation"
              }), MO("hudLayout:overlapsNote", {
                names: (0, dO.A)(XO, WO, MO, NO)
              })]
            }) : null;
            if (DO && function(OO, DO) {
                return "joystick" === OO && !DO
              }(OO, YO)) return (0, ZO.jsxs)(ZO.Fragment, {
              children: [TO, (0, ZO.jsx)("span", {
                children: MO("hudLayout:floatingJoystickNote")
              }), (0, ZO.jsx)(mO, {})]
            });
            if (TO) return TO;
            const SO = DO && BO.has(OO) ? MO("hudLayout:lockedNote") : null,
              HO = DO && lO.has(OO) ? MO("hudLayout:contextSlotNote") : null;
            if (SO || HO) return (0, ZO.jsxs)(ZO.Fragment, {
              children: [SO && (0, ZO.jsx)("span", {
                children: SO
              }), HO && (0, ZO.jsx)("span", {
                children: HO
              })]
            });
            if (DO && (0, bO.n)(OO, kO.hudElements[OO]) && vO(OO)) return MO("hudLayout:rowIconNote");
            const IO = cM[OO];
            return DO && IO ? MO(IO) : (0, dO.G)(OO) && (0, RO.p)(kO.hudElements, OO) ? MO("hudLayout:inventoryHiddenNote", {
              name: (0, dO.D)(OO, WO, MO, NO)
            }) : null
          }
        };
      return (0, ZO.jsxs)(ZM, {
        layout: HO,
        orientation: uO,
        selected: aO,
        onSelect: xO,
        onMove: function(OO, DO, MO) {
          arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? qO.amend((() => tO(OO, {
            dx: DO,
            dy: MO
          }))) : (tO(OO, {
            dx: DO,
            dy: MO
          }), (0, sO.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `move:${OO}`
          }))
        },
        canMove: vO,
        actionButtons: WO,
        joystickFixed: YO,
        presence: yO,
        keyNames: NO,
        apiRef: iO,
        onMeasured: AO,
        lockable: oO,
        onClose: DO,
        onUndo: () => {
          var OO;
          null === (OO = hO.current) || void 0 === OO || OO.call(hO), qO.onUndo()
        },
        undoSteps: qO.steps,
        closePopup: rO ? JO : null,
        children: [(0, ZO.jsxs)("div", {
          className: "HudLayoutSettings",
          children: [(0, ZO.jsx)("div", {
            className: "HudLayoutHint",
            children: MO("hudLayout:editorHint")
          }), (0, ZO.jsx)("div", {
            className: "HudLayoutOrientation",
            children: MO("landscape" === uO ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
          }), (0, ZO.jsx)(YM, {
            ...GO
          }), (0, ZO.jsx)("div", {
            className: "HudLayoutHeading",
            children: MO("hudLayout:lookHeading")
          }), (0, ZO.jsx)(AM, {
            colour: HO.hudKeyColour,
            flushRef: hO,
            previewApi: iO
          }), (0, ZO.jsx)(EO.g, {
            name: MO("hudLayout:opacity"),
            min: RO.f,
            max: 1,
            step: .05,
            initValue: HO.hudKeyOpacity,
            format: OO => `${Math.round(100*OO)}%`,
            circleInfoText: MO("hudLayout:opacityInfo"),
            onChange: OO => {
              var DO;
              null === (DO = iO.current) || void 0 === DO || DO.setKeyStyle({
                hudKeyOpacity: OO
              })
            },
            onChangeComplete: OO => {
              (0, RO.P)(OO), (0, sO.reportAnalyticsClick)({
                id: "hud_layout.edit",
                value: "opacity"
              })
            }
          }), (0, ZO.jsx)(EO.e, {
            label: MO("hudLayout:shape"),
            options: RO.B.map((OO => ({
              value: OO,
              label: MO(`hudLayout:shape_${OO}`)
            }))),
            value: HO.hudShape,
            onChange: OO => {
              FO((DO => ({
                ...DO,
                hudShape: OO
              }))), (0, sO.reportAnalyticsClick)({
                id: "hud_layout.shape",
                value: OO
              })
            }
          }), (0, ZO.jsx)("div", {
            className: "HudLayoutHeading",
            children: MO("hudLayout:layoutHeading")
          }), (0, ZO.jsx)(hM, {
            safe: kO.hudSafe,
            onCommit: OO => {
              FO((DO => (0, RO.ab)(DO, uO, OO)))
            },
            onPreview: OO => {
              var DO;
              null === (DO = iO.current) || void 0 === DO || DO.setSafe(OO)
            }
          }), (0, ZO.jsx)(EO.b, {
            label: MO("hudLayout:snapCentre"),
            checked: HO.hudSnapCentre,
            onClick: OO => {
              (0, RO.Q)(OO)
            },
            circleInfoText: MO("hudLayout:snapCentreInfo")
          }), (0, ZO.jsx)(QO.R, {
            className: "HudLayoutResetAll",
            analyticsClick: {
              id: "hud_layout.reset_all"
            },
            onClick: () => {
              cO(!0)
            },
            children: MO("hudLayout:resetAll")
          })]
        }), rO && (0, ZO.jsx)(BM, {
          close: JO
        })]
      })
    }

    function BM(OO) {
      let {
        close: DO
      } = OO;
      return (0, YO.createPortal)((0, ZO.jsx)(NO.b, {
        close: DO,
        disableExitButton: !0,
        body: (0, ZO.jsx)(NO.h, {
          title: "hudLayout:resetAllTitle",
          subtitle: "hudLayout:resetAllSubtitle",
          tone: "destructive",
          confirm: {
            text: "hudLayout:resetAllConfirm",
            onClick: () => {
              DO(), (0, RO.I)()
            }
          },
          cancel: {
            text: "general:cancel",
            onClick: DO
          }
        })
      }), document.body)
    }

    function mM() {
      const {
        t: OO
      } = (0, TO.E)(), [DO, MO] = (0, SO.useState)(!1), HO = (0, SO.useCallback)((() => {
        MO(!1)
      }), []);
      return (0, ZO.jsxs)(ZO.Fragment, {
        children: [(0, ZO.jsx)(WO.c, {
          icon: "arrows-up-down-left-right",
          title: OO("hudLayout:title"),
          sub: OO("hudLayout:entrySub"),
          onClick: () => {
            MO(!0)
          }
        }), DO && (0, ZO.jsx)(JM, {
          onClose: HO
        })]
      })
    }

    function FM() {
      return (0, ZO.jsxs)(ZO.Fragment, {
        children: [(0, ZO.jsx)(mM, {}), (0, ZO.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, ZO.jsx)(eO, {}), (0, ZO.jsx)(UO, {}), (0, ZO.jsx)(wO.e, {}), (0, ZO.jsx)(iO, {})]
        })]
      })
    }
    var tM = MO(12627),
      oM = MO(12624),
      vM = MO(2236);

    function VM() {
      const {
        t: OO
      } = (0, TO.E)(), DO = (0, tM.k)(), MO = oM.f.filter((OO => void 0 !== DO[OO])).length;
      return (0, ZO.jsx)("div", {
        className: "ControlsContainer QuickChatPhrasesSection",
        children: (0, ZO.jsxs)(OT, {
          title: OO("quickChat:settingsTitle"),
          defaultOpen: !1,
          children: [oM.f.map(((OO, MO) => (0, ZO.jsx)(bM, {
            phraseKey: OO,
            number: MO + 1,
            custom: DO[OO]
          }, OO))), MO > 1 && (0, ZO.jsx)(QO.R, {
            className: "QuickChatPhrasesResetAll",
            onClick: tM.e,
            children: OO("quickChat:resetAll")
          })]
        })
      })
    }

    function bM(OO) {
      let {
        phraseKey: DO,
        number: MO,
        custom: HO
      } = OO;
      const {
        t: IO
      } = (0, TO.E)(), uO = IO(DO), kO = null !== HO && void 0 !== HO ? HO : uO, LO = (0, SO.useRef)(null);
      return (0, SO.useEffect)((() => {
        const OO = LO.current;
        return () => {
          var MO;
          OO && (null !== (MO = (0, tM.b)()[DO]) && void 0 !== MO ? MO : uO) === kO && (0, tM.j)(DO, OO.value, uO)
        }
      }), [DO, uO, kO]), (0, ZO.jsxs)(aO.b, {
        level: 3,
        surface: "panel",
        className: "ControlRow QuickChatPhraseRow",
        "data-replay-mask-input": !0,
        children: [(0, ZO.jsx)(vM.b, {
          domRef: LO,
          className: "QuickChatPhraseInput",
          defaultValue: kO,
          maxLength: OD.ad,
          ariaLabel: IO("quickChat:phraseNumber", {
            number: MO
          }),
          onEnter: () => {
            var OO;
            null === (OO = LO.current) || void 0 === OO || OO.blur()
          },
          onBlur: () => {
            var OO;
            const MO = LO.current;
            MO && ((0, tM.j)(DO, MO.value, uO), MO.value = null !== (OO = (0, tM.b)()[DO]) && void 0 !== OO ? OO : uO)
          }
        }, kO), (0, ZO.jsx)(QO.X, {
          className: "QuickChatPhraseReset",
          disabled: void 0 === HO,
          ariaLabel: IO("quickChat:resetPhrase", {
            number: MO
          }),
          onClick: () => {
            (0, tM.g)(DO)
          },
          children: (0, ZO.jsx)(fO.b, {
            name: "rotate-left"
          })
        })]
      })
    }
    var GM = MO(6805);

    function nM() {
      const {
        t: OO
      } = (0, TO.E)(), {
        isTouchScreen: DO,
        clientEscMenuOptions: MO,
        gameState: IO
      } = (0, LO.n)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), uO = (0, PO.i)("ezBridging"), kO = (0, PO.i)("ezTowering"), aO = "inGame" !== IO || !0 === uO, xO = "inGame" !== IO || !0 === kO, [, XO] = (0, SO.useReducer)((OO => OO + 1), 0), wO = (0, pO.c)(), [CO, KO] = (0, SO.useState)(GM.g);
      return (0, ZO.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [wO && (0, ZO.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, ZO.jsx)("div", {
            children: OO("controller:settingsControlsNote")
          }), (0, ZO.jsx)(QO.X, {
            onClick: () => {
              LO.e.set({
                openSettingsCategory: "controller"
              })
            },
            children: OO("controller:settingsOpenController")
          })]
        }), (0, gO.isTouchscreen)() && !(0, gO.isMobile)() && (0, ZO.jsx)(EO.b, {
          label: OO("settingsMenu:useTouchControls"),
          checked: CO,
          onClick: OO => {
            (0, GM.c)(OO), KO(OO)
          }
        }), DO && (0, ZO.jsx)(FM, {}), "mouseOnly" !== (0, zO.c)() && (0, ZO.jsx)(EO.g, {
          name: OO("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: MO.touchscreenSensitivity,
          onChange: OO => {
            LO.e.setClientEscMenuOptions({
              touchscreenSensitivity: OO
            })
          }
        }), !(0, gO.isMobile)() && (0, ZO.jsx)(EO.g, {
          name: OO("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: MO.mouseSensitivity,
          onChange: OO => {
            LO.e.setClientEscMenuOptions({
              mouseSensitivity: OO
            })
          }
        }), (0, ZO.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [aO && (0, ZO.jsx)(EO.b, {
            label: OO("settingsMenu:ezBridging"),
            checked: MO.ezBridging,
            onClick: OO => {
              LO.e.setClientEscMenuOptions({
                ezBridging: OO
              })
            },
            circleInfoText: OO("settingsMenu:ezBridgingInfo")
          }), xO && (0, ZO.jsx)(EO.b, {
            label: OO("settingsMenu:ezTowering"),
            checked: MO.ezTowering,
            onClick: OO => {
              LO.e.setClientEscMenuOptions({
                ezTowering: OO
              })
            },
            circleInfoText: OO("settingsMenu:ezToweringInfo")
          }), (0, ZO.jsx)(EO.b, {
            label: OO("settingsMenu:disableBunnyHopping"),
            checked: MO.disableBunnyHopping,
            onClick: OO => {
              LO.e.setClientEscMenuOptions({
                disableBunnyHopping: OO
              })
            }
          }), (0, ZO.jsx)(EO.b, {
            label: OO("settingsMenu:crouchToggle"),
            checked: MO.crouchIsToggle,
            onClick: OO => {
              LO.e.setClientEscMenuOptions({
                crouchIsToggle: OO
              })
            },
            circleInfoText: OO("settingsMenu:crouchToggleInfo")
          }), (0, ZO.jsx)(EO.b, {
            label: OO("settingsMenu:hideUiToggle"),
            checked: MO.hideUiIsToggle,
            onClick: OO => {
              LO.e.setClientEscMenuOptions({
                hideUiIsToggle: OO
              })
            },
            circleInfoText: OO("settingsMenu:hideUiToggleInfo")
          })]
        }), (DO || wO) && (0, ZO.jsx)(VM, {}), !(0, gO.isMobile)() && (0, ZO.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, ZO.jsx)("div", {
            className: "SliderText",
            children: OO("settingsMenu:keyBindings")
          }), HO.f.map((DO => (0, ZO.jsx)(OT, {
            title: OO(DO.name.translationKey, DO.name.params),
            defaultOpen: HO.h.has(DO.id),
            children: DO.actions.map((OO => (0, ZO.jsx)(DT, {
              noaAction: OO,
              forceUpdate: XO,
              clashesWith: DO.clashesWith,
              showPadGlyph: wO
            }, OO)))
          }, DO.name.translationKey))), (0, ZO.jsx)(QO.R, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, HO.G)(), XO()
            },
            children: OO("controls:resetBindings")
          })]
        })]
      })
    }

    function OT(OO) {
      let {
        title: DO,
        defaultOpen: MO,
        children: TO
      } = OO;
      const [HO, IO] = (0, SO.useState)(MO);
      return (0, ZO.jsxs)("div", {
        className: kO()("ControlsSection", {
          Collapsed: !HO
        }),
        children: [(0, ZO.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            IO(!HO)
          },
          children: [(0, ZO.jsx)("div", {
            className: "ControlsSectionTitle",
            children: DO
          }), (0, ZO.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), HO && (0, ZO.jsx)("div", {
          className: "ControlsSectionRows",
          children: TO
        })]
      })
    }

    function DT(OO) {
      let {
        noaAction: DO,
        forceUpdate: MO,
        clashesWith: uO,
        showPadGlyph: LO
      } = OO;
      const {
        t: gO
      } = (0, TO.E)(), zO = (0, XO.d)(DO), [EO, PO] = (0, SO.useState)(!1), [pO, wO] = (0, SO.useState)("controls:clickToEnterNewBinding"), [CO, KO] = (0, SO.useState)(null), [UO, sO] = (0, SO.useState)(null), AO = (0, SO.useRef)(null);
      (0, SO.useEffect)((() => {
        EO && AO.current && AO.current.focus()
      }), [EO]);
      const RO = HO.w[DO].filter((OO => IO.d[OO]));
      let jO = null;
      const eO = [],
        yO = uO.flatMap((OO => {
          var DO, MO;
          return null !== (DO = null === (MO = HO.f.find((DO => DO.id === OO))) || void 0 === MO ? void 0 : MO.actions) && void 0 !== DO ? DO : []
        }));
      for (const TO of yO) {
        if (TO === DO) continue;
        const OO = HO.w[TO];
        for (const DO of OO) RO.includes(DO) && eO.push(gO(HO.z[TO].translationKey, HO.z[TO].params))
      }
      eO.length > 0 && (jO = gO("controls:sharedBindingsWarning") + " ", jO += eO.join(", "));
      const iO = () => {
          PO(!1), KO(null), wO("controls:clickToEnterNewBinding"), sO(null)
        },
        YO = () => "BindingInput_" + DO;
      return (0, ZO.jsxs)(aO.b, {
        level: 3,
        surface: "panel",
        className: kO()("ControlRow", {
          WarningBorder: null !== jO
        }),
        children: [(0, ZO.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, ZO.jsxs)("div", {
            className: "ControlName",
            children: [gO(HO.z[DO].translationKey, HO.z[DO].params), LO && zO && (0, ZO.jsx)(xO.b, {
              glyph: zO,
              className: "ControlPadGlyph"
            })]
          }), (0, ZO.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, ZO.jsxs)("div", {
              className: "ControlBindingsList",
              children: [RO.map((OO => (0, ZO.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, ZO.jsx)("div", {
                  children: (0, HO.m)(OO)
                }), (0, ZO.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const TO = (0, HO.C)(DO, OO);
                    TO.isError() ? sO(TO.asError().message) : sO(null), MO()
                  },
                  children: "\xd7"
                })]
              }, OO))), !EO && (0, ZO.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                onClick: () => {
                  PO(!0), sO(null)
                },
                children: (0, ZO.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), EO && (0, ZO.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, ZO.jsxs)("div", {
                className: "InputContainer",
                children: [(0, ZO.jsx)("div", {
                  className: "InputOverlay",
                  children: CO ? (0, HO.m)(CO) : (0, ZO.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: gO(pO)
                  })
                }), (0, ZO.jsx)("input", {
                  ref: AO,
                  id: YO(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: OO => {
                    if ("Escape" === OO.code) return iO(), OO.preventDefault(), void OO.stopPropagation();
                    const DO = OO.code;
                    IO.b.includes(DO) ? (sO(null), KO(DO)) : (sO("controls:keyIsReserved"), KO(null)), OO.preventDefault(), OO.stopPropagation()
                  },
                  onMouseDown: OO => {
                    const DO = "Mouse" + (OO.button + 1);
                    document.activeElement && document.activeElement.id === YO() ? IO.b.includes(DO) ? (sO(null), KO(DO)) : (sO("controls:keyIsReserved"), KO(null)) : wO("controls:enterNewBinding"), OO.stopPropagation()
                  },
                  onBlur: () => {
                    wO("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, ZO.jsx)(QO.f, {
                onPointerDown: OO => {
                  OO.preventDefault()
                },
                onClick: () => {
                  (0, HO.c)(DO, CO), MO(), iO()
                },
                className: "ControlBindingAddButton",
                disabled: null === CO,
                children: gO("general:add")
              }), (0, ZO.jsx)("div", {
                className: "ControlBindingAddCancel",
                onClick: () => {
                  iO()
                },
                children: "\xd7"
              })]
            }), UO && (0, ZO.jsx)("div", {
              className: "ControlBindingError",
              children: gO(UO)
            })]
          })]
        }), jO && (0, ZO.jsx)("div", {
          className: "ControlRowWarning",
          children: jO
        })]
      })
    }
  },
  12780: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => IO
    });
    var TO = MO(63),
      SO = MO(1844),
      HO = MO(1386);
    const IO = (0, TO.forwardRef)((function(OO, DO) {
      let {
        icon: MO,
        title: TO,
        sub: IO,
        expanded: uO,
        onClick: kO
      } = OO;
      return (0, HO.jsxs)("button", {
        ref: DO,
        type: "button",
        className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
        "aria-expanded": uO,
        onClick: kO,
        children: [(0, HO.jsx)(SO.b, {
          name: MO,
          className: "FeaturedSettingsEntryIcon"
        }), (0, HO.jsxs)("span", {
          className: "FeaturedSettingsEntryText",
          children: [(0, HO.jsx)("span", {
            className: "FeaturedSettingsEntryTitle",
            children: TO
          }), (0, HO.jsx)("span", {
            className: "FeaturedSettingsEntrySub",
            children: IO
          })]
        }), (0, HO.jsx)("span", {
          className: "FeaturedSettingsEntryChevron",
          children: "\u25be"
        })]
      })
    }))
  },
  12861: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => IO
    });
    var TO = MO(1348),
      SO = MO.n(TO),
      HO = MO(1386);

    function IO(OO) {
      let {
        label: DO,
        value: MO,
        swatches: TO,
        customLabel: IO,
        onChange: uO
      } = OO;
      const kO = !TO.some((OO => OO.colour === MO));
      return (0, HO.jsxs)("div", {
        className: "SettingBox SettingsColourRow",
        children: [(0, HO.jsx)("div", {
          className: "SliderText",
          children: DO
        }), (0, HO.jsxs)("div", {
          className: "SettingsSwatches",
          role: "radiogroup",
          "aria-label": DO,
          children: [TO.map((OO => (0, HO.jsx)("button", {
            type: "button",
            role: "radio",
            "aria-checked": OO.colour === MO,
            "aria-label": OO.label,
            "data-pad-focusable": !0,
            className: SO()("SettingsSwatch", {
              Selected: OO.colour === MO
            }),
            style: {
              background: OO.colour
            },
            onClick: () => {
              uO(OO.colour)
            }
          }, OO.colour))), (0, HO.jsx)("label", {
            className: SO()("SettingsSwatch SettingsSwatchCustom", {
              Selected: kO
            }),
            style: kO ? {
              background: MO
            } : void 0,
            title: IO,
            "data-pad-focusable": !0,
            children: (0, HO.jsx)("input", {
              type: "color",
              "aria-label": IO,
              value: MO,
              onChange: OO => {
                uO(OO.target.value)
              }
            })
          })]
        })]
      })
    }
  },
  10125: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => XO,
      e: () => UO,
      g: () => pO,
      k: () => KO
    });
    var TO = MO(63),
      SO = MO(10128),
      HO = MO(6797),
      IO = MO(1812),
      uO = MO(4987),
      kO = MO(1348),
      aO = MO.n(kO),
      QO = MO(13),
      LO = MO(2146),
      gO = MO(1804),
      zO = MO(2341),
      EO = MO(10116),
      PO = MO(10151),
      xO = MO(1386);

    function XO(OO) {
      let {
        label: DO,
        onClick: MO,
        checked: TO,
        circleInfoText: SO,
        className: uO,
        disabled: kO,
        note: QO
      } = OO;
      return (0, xO.jsxs)("div", {
        "aria-disabled": kO || void 0,
        "data-pad-focusable": !0,
        className: aO()("SettingBox CheckboxContainer", {
          [uO]: uO,
          SettingBoxDisabled: kO
        }),
        onClick: () => {
          kO || MO(!TO)
        },
        children: [(0, xO.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, xO.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, xO.jsx)(HO.c, {
              className: "SettingsCheckbox",
              checked: TO,
              disabled: kO,
              onChange: () => {}
            })
          }), (0, xO.jsxs)("div", {
            className: "CheckboxText",
            children: [DO, SO && (0, xO.jsx)("span", {
              onClick: OO => OO.stopPropagation(),
              children: (0, xO.jsx)(IO.c, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: SO
              })
            })]
          })]
        }), QO && (0, xO.jsx)("div", {
          className: "SettingNote",
          children: QO
        })]
      })
    }

    function pO(OO) {
      let {
        name: DO,
        onChange: MO,
        min: SO,
        max: HO,
        step: uO,
        initValue: kO,
        circleInfoText: QO,
        format: LO,
        formatLabel: gO = LO,
        className: zO,
        padStep: EO,
        disabled: PO = !1,
        selectableMax: XO,
        cappedNote: pO,
        cappedNoteOnPush: wO = !1,
        note: CO,
        onChangeComplete: KO,
        labelAction: UO
      } = OO;
      const [sO, AO] = (0, TO.useState)(kO), RO = (0, TO.useRef)(kO), [jO, eO] = (0, TO.useState)(!1);
      (0, TO.useEffect)((() => {
        kO !== RO.current && eO(!1), RO.current = kO, AO(kO)
      }), [kO]), (0, TO.useEffect)((() => {
        eO(!1)
      }), [XO]);
      const yO = void 0 !== XO && XO < HO,
        iO = yO ? {
          "--slider-selectable": (XO - SO) / (HO - SO)
        } : void 0,
        YO = yO && pO && (!wO || jO) ? pO : CO,
        WO = (0, xO.jsxs)("div", {
          className: "SliderText",
          children: [`${DO}: ${gO?gO(sO):sO}`, QO && (0, xO.jsx)(IO.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: QO
          })]
        });
      return (0, xO.jsxs)("div", {
        className: aO()("SettingBox SettingsSliderDiv", {
          [zO]: zO,
          SettingBoxDisabled: PO,
          SliderCapped: yO
        }),
        style: iO,
        children: [void 0 === UO && WO, void 0 !== UO && (0, xO.jsxs)("div", {
          className: "SliderHeader",
          children: [WO, UO]
        }), (0, xO.jsx)("div", {
          className: "SliderDiv",
          children: (0, xO.jsx)(ZO, {
            value: sO,
            min: SO,
            max: HO,
            step: uO,
            onChange: OO => {
              if (yO && OO > XO && eO(!0), yO && OO >= XO && sO === XO) return;
              const DO = yO ? Math.min(OO, XO) : OO;
              yO && DO < XO && eO(!1), RO.current = DO, AO(DO), MO(DO)
            },
            onChangeComplete: KO && (() => {
              KO(RO.current)
            }),
            format: LO,
            padStep: EO,
            disabled: PO
          })
        }), YO && (0, xO.jsx)("div", {
          className: "SettingNote",
          children: YO
        })]
      })
    }
    const wO = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function CO(OO) {
      var DO;
      return (null !== (DO = String(OO).split(".")[1]) && void 0 !== DO ? DO : "").length
    }

    function ZO(OO) {
      let {
        value: DO,
        min: MO,
        max: HO,
        step: IO,
        onChange: uO,
        orientation: kO,
        reverse: aO,
        setIsChanging: QO,
        tooltip: LO,
        labels: gO,
        handleLabel: zO,
        format: XO,
        onChangeStart: pO,
        onChangeComplete: ZO,
        padStep: KO,
        disabled: UO = !1
      } = OO;
      const sO = (0, TO.useRef)(null),
        AO = (0, TO.useRef)(null);
      (0, TO.useLayoutEffect)((() => {
        var OO, DO, MO;
        const TO = null !== (OO = null === (DO = sO.current) || void 0 === DO ? void 0 : DO.querySelector(".rangeslider")) && void 0 !== OO ? OO : null;
        null === TO || void 0 === TO || TO.setAttribute("data-pad-slider", ""), null === TO || void 0 === TO || TO.setAttribute("data-pad-focusable", ""), null === TO || void 0 === TO || null === (MO = TO.querySelector(".rangeslider__handle")) || void 0 === MO || MO.setAttribute("data-pad-slider-handle", ""), AO.current = TO
      }), []), (0, TO.useLayoutEffect)((() => {
        var OO, DO;
        UO ? null === (OO = AO.current) || void 0 === OO || OO.setAttribute("aria-disabled", "true") : null === (DO = AO.current) || void 0 === DO || DO.removeAttribute("aria-disabled")
      }), [UO]);
      const RO = Math.max(CO(IO), CO(MO)),
        jO = OO => {
          if (OO >= HO) return HO;
          if (OO <= MO) return MO;
          const DO = Number((Math.round((OO - MO) / IO) * IO + MO).toFixed(RO));
          return Math.min(HO, Math.max(MO, DO))
        },
        eO = (0, TO.useRef)(ZO);
      eO.current = ZO, (0, TO.useEffect)((() => {
        const OO = sO.current;
        if (!OO) return;
        const DO = OO => {
          var DO;
          wO.has(OO.key) && (null === (DO = eO.current) || void 0 === DO || DO.call(eO))
        };
        return OO.addEventListener("keyup", DO), () => {
          OO.removeEventListener("keyup", DO)
        }
      }), []);
      const yO = (0, TO.useRef)(null),
        iO = (0, TO.useRef)((() => {}));
      iO.current = () => {
        null === QO || void 0 === QO || QO(!1), null === ZO || void 0 === ZO || ZO()
      }, (0, TO.useLayoutEffect)((() => {
        const OO = yO.current,
          DO = sO.current;
        let MO = !1;
        const TO = () => {
            OO.state.active && OO.handleEnd()
          },
          SO = OO => {
            MO = Array.from(OO.touches).some((OO => OO.target instanceof Node && DO.contains(OO.target))), "touchcancel" !== OO.type || MO || TO()
          },
          HO = () => {
            MO || document.hasFocus() || TO()
          },
          IO = OO => {
            MO || OO.buttons !== 1 << [0, 2, 1][OO.button] || TO()
          };
        return DO.addEventListener("touchstart", SO, !0), DO.addEventListener("touchend", SO, !0), DO.addEventListener("touchcancel", SO, !0), window.addEventListener("blur", HO), document.addEventListener("mousedown", IO, !0), () => {
          DO.removeEventListener("touchstart", SO, !0), DO.removeEventListener("touchend", SO, !0), DO.removeEventListener("touchcancel", SO, !0), window.removeEventListener("blur", HO), document.removeEventListener("mousedown", IO, !0), document.removeEventListener("mousemove", OO.handleDrag), document.removeEventListener("mouseup", OO.handleEnd), OO.state.active && iO.current()
        }
      }), []);
      const YO = (0, TO.useRef)(!1);
      return (0, EO.h)(AO, {
        adjust: OO => {
          if (UO) return;
          const TO = null !== KO && void 0 !== KO ? KO : Math.max(IO, Math.round((HO - MO) / 20 / IO) * IO),
            SO = jO(DO + OO * TO * (aO ? -1 : 1));
          SO !== DO && (null === pO || void 0 === pO || pO(), uO(SO), null === ZO || void 0 === ZO || ZO())
        },
        setFraction: OO => {
          if (UO) return;
          const TO = jO(MO + (aO ? 1 - OO : OO) * (HO - MO));
          TO !== DO && (YO.current || (YO.current = !0, null === pO || void 0 === pO || pO()), uO(TO))
        },
        endDrag: () => {
          YO.current && (YO.current = !1, null === ZO || void 0 === ZO || ZO())
        }
      }), (0, xO.jsx)("div", {
        ref: sO,
        style: {
          display: "contents"
        },
        ...PO.d,
        children: (0, xO.jsx)(SO.e, {
          ref: yO,
          value: DO,
          min: MO,
          max: HO,
          step: IO,
          onChange: (OO, DO) => {
            if ("keydown" !== DO.type) {
              if ("mousemove" === DO.type && 0 === DO.buttons) return void yO.current.handleEnd();
              if (yO.current.state.limit <= 0) return
            }
            uO(jO(OO))
          },
          orientation: kO,
          reverse: aO,
          tooltip: LO,
          labels: gO,
          handleLabel: zO,
          format: XO,
          onChangeStart: () => {
            null === pO || void 0 === pO || pO(), null === QO || void 0 === QO || QO(!0)
          },
          onChangeComplete: () => {
            iO.current()
          }
        })
      })
    }
    async function KO() {
      const OO = gO.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: "",
        unlockPointerKey: "reloadToApplyPopup",
        padStartsOn: "inGame" !== QO.e.get("gameState") || (0, LO.v)() ? "confirm" : "cancel"
      });
      !0 === await OO.getResult() && (0, zO.reloadBloxd)()
    }

    function UO(OO) {
      let {
        label: DO,
        options: MO,
        value: TO,
        onChange: SO,
        circleInfoText: HO
      } = OO;
      return (0, xO.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, xO.jsxs)("div", {
          className: "SliderText",
          children: [DO, HO && (0, xO.jsx)(IO.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: HO
          })]
        }), (0, xO.jsx)(uO.c, {
          ariaLabel: DO,
          options: MO,
          value: TO,
          onChange: SO
        })]
      })
    }
  },
  12484: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => XO,
      e: () => xO,
      g: () => QO,
      h: () => pO,
      l: () => wO,
      n: () => gO
    });
    var TO = MO(2222),
      SO = MO(2345);
    const HO = OO => OO >= 56320 && OO <= 57343,
      IO = OO => OO >= 55296 && OO <= 56319,
      uO = (OO, DO) => DO >= 2 && HO(OO.charCodeAt(DO - 1)) && IO(OO.charCodeAt(DO - 2)) ? DO - 2 : Math.max(0, DO - 1),
      kO = (OO, DO) => {
        let MO;
        var TO, SO;
        return MO = OO.start !== OO.end ? DO < 0 ? OO.start : OO.end : DO < 0 ? uO(OO.value, OO.start) : (TO = OO.value, (SO = OO.start) + 1 < TO.length && IO(TO.charCodeAt(SO)) && HO(TO.charCodeAt(SO + 1)) ? SO + 2 : Math.min(TO.length, SO + 1)), {
          value: OO.value,
          start: MO,
          end: MO
        }
      },
      aO = ["text", "search", "url", "email", "tel", "password", "number"],
      QO = OO => !(!(0, SO.d)(OO) || OO.isContentEditable || OO.hasAttribute("data-pad-no-osk")) && (OO instanceof HTMLTextAreaElement || OO instanceof HTMLInputElement && aO.includes(OO.type)),
      LO = OO => null !== OO.selectionStart,
      gO = OO => {
        var DO, MO;
        const {
          value: TO
        } = OO;
        return {
          value: TO,
          start: null !== (DO = OO.selectionStart) && void 0 !== DO ? DO : TO.length,
          end: null !== (MO = OO.selectionEnd) && void 0 !== MO ? MO : TO.length
        }
      },
      zO = (OO, DO, MO) => {
        if (OO.readOnly) return;
        const SO = OO instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(SO, "value").set.call(OO, DO.value), LO(OO) && OO.setSelectionRange(DO.start, DO.end), (0, TO.e)(OO, new InputEvent("input", {
          bubbles: !0,
          inputType: MO
        }))
      };
    let EO = !1;
    const PO = (OO, DO) => !!document.execCommand(OO, !1, DO) || (EO || (EO = !0, console.warn(`execCommand("${OO}") failed; the on-screen keyboard is setting the value directly`)), !1),
      xO = (OO, DO) => {
        PO("insertText", DO) || zO(OO, function(OO, DO) {
          let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
          const TO = OO.value.slice(0, OO.start),
            SO = OO.value.slice(OO.end);
          let HO = MO < 0 ? DO.length : Math.max(0, MO - TO.length - SO.length);
          HO > 0 && HO < DO.length && IO(DO.charCodeAt(HO - 1)) && HO--;
          const uO = DO.slice(0, HO),
            kO = TO.length + uO.length;
          return {
            value: TO + uO + SO,
            start: kO,
            end: kO
          }
        }(gO(OO), DO, OO.maxLength), "insertText")
      },
      XO = OO => {
        PO("delete") || zO(OO, (OO => {
          const DO = OO.start === OO.end ? uO(OO.value, OO.start) : OO.start;
          return {
            value: OO.value.slice(0, DO) + OO.value.slice(OO.end),
            start: DO,
            end: DO
          }
        })(gO(OO)), "deleteContentBackward")
      },
      pO = (OO, DO) => {
        if (!LO(OO)) return;
        const MO = kO(gO(OO), DO);
        OO.setSelectionRange(MO.start, MO.end)
      },
      wO = OO => {
        LO(OO) && 0 === OO.selectionStart && 0 === OO.selectionEnd && OO.setSelectionRange(OO.value.length, OO.value.length)
      }
  },
  12736: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => kO,
      f: () => HO,
      j: () => IO,
      l: () => SO,
      p: () => uO
    });
    var TO = MO(2631);
    const SO = "controllerPadShopOpen",
      HO = OO => TO.t.includes(OO),
      IO = OO => Object.values(OO).some((OO => !1 !== OO.canBuy && !OO.isRewardedAd)),
      uO = (OO, DO, MO) => {
        var TO, SO, IO, uO;
        const kO = OO.filter((OO => !HO(OO))),
          aO = null !== DO && OO.includes(DO) ? DO : null;
        return null !== aO && !HO(aO) && MO(aO) ? aO : null !== (TO = null !== (SO = null !== (IO = null !== (uO = kO.find(MO)) && void 0 !== uO ? uO : kO[0]) && void 0 !== IO ? IO : aO) && void 0 !== SO ? SO : OO[0]) && void 0 !== TO ? TO : null
      },
      kO = OO => OO.userInput || OO.isRewardedAd || "boolean" === typeof OO.isSelected ? null : JSON.stringify([OO.image, OO.cost, OO.currency, OO.amount, OO.customTitle, OO.buyButtonText, OO.description, OO.canBuy])
  },
  12757: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => aO,
      c: () => QO
    });
    var TO = MO(63),
      SO = MO(1926),
      HO = MO(2593),
      IO = MO(1873),
      uO = MO(1904),
      kO = MO(1386);
    const aO = () => {
        const OO = (0, IO.o)();
        if ((0, TO.useEffect)((() => {
            (0, IO.h)()
          }), []), !OO) return null;
        const {
          ControllerCategory: DO
        } = OO;
        return (0, kO.jsx)(uO.c, {
          children: (0, kO.jsx)(DO, {})
        })
      },
      QO = () => {
        var OO;
        const DO = (0, IO.o)(),
          [, MO] = (0, TO.useReducer)((OO => OO + 1), 0);
        return (0, SO.f)(HO.d, MO), null !== (OO = null === DO || void 0 === DO ? void 0 : DO.hasActivePad()) && void 0 !== OO && OO
      }
  },
  12472: (OO, DO, MO) => {
    MO.d(DO, {
      A: () => sO,
      B: () => aO,
      E: () => RO,
      H: () => KO,
      J: () => UO,
      L: () => xO,
      O: () => kO,
      R: () => QO,
      c: () => XO,
      f: () => AO,
      i: () => ZO,
      m: () => CO,
      q: () => EO,
      t: () => PO,
      u: () => gO,
      y: () => zO
    });
    var TO = MO(18),
      SO = MO(2222),
      HO = MO(12477),
      IO = MO(12484),
      uO = MO(3137);
    const kO = OO => (0, IO.g)(OO),
      aO = OO => {
        const DO = OO.getBoundingClientRect();
        return {
          x: DO.left + DO.width / 2,
          y: DO.top + DO.height / 2
        }
      },
      QO = (OO, DO, MO) => ({
        bubbles: !0,
        cancelable: !0,
        composed: !0,
        view: window,
        clientX: OO.x,
        clientY: OO.y,
        screenX: OO.x,
        screenY: OO.y,
        button: DO,
        buttons: MO,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: !0
      }),
      LO = (OO, DO) => {
        (0, SO.e)(OO, DO)
      },
      gO = function(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const TO = 0 === MO ? 1 : 2;
        LO(OO, new PointerEvent("pointerdown", QO(DO, MO, TO))), LO(OO, new MouseEvent("mousedown", QO(DO, MO, TO)))
      },
      zO = function(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        LO(OO, new PointerEvent("pointerup", QO(DO, MO, 0))), LO(OO, new MouseEvent("mouseup", QO(DO, MO, 0)))
      },
      EO = function(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        gO(OO, DO, MO), zO(OO, DO, MO), LO(OO, 0 === MO ? new MouseEvent("click", QO(DO, 0, 0)) : new MouseEvent("contextmenu", QO(DO, 2, 0)))
      },
      PO = function(OO, DO, MO) {
        let {
          leaveBelow: TO = null,
          enterBelow: SO = null
        } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        if (OO !== DO) {
          if (null !== OO && void 0 !== OO && OO.isConnected) {
            const SO = {
              ...QO(MO, 0, 0),
              relatedTarget: DO
            };
            LO(OO, new PointerEvent("pointerout", SO)), LO(OO, new MouseEvent("mouseout", SO));
            const HO = OO => !!DO && OO.contains(DO) || !!TO && OO.contains(TO);
            for (let DO = OO; DO && !HO(DO); DO = DO.parentElement) LO(DO, new PointerEvent("pointerleave", {
              ...SO,
              bubbles: !1
            })), LO(DO, new MouseEvent("mouseleave", {
              ...SO,
              bubbles: !1
            }))
          }
          if (DO) {
            const TO = {
              ...QO(MO, 0, 0),
              relatedTarget: OO
            };
            LO(DO, new PointerEvent("pointerover", TO)), LO(DO, new MouseEvent("mouseover", TO));
            const HO = [],
              IO = DO => !(null === OO || void 0 === OO || !OO.isConnected) && DO.contains(OO) || !!SO && DO.contains(SO);
            for (let OO = DO; OO && !IO(OO); OO = OO.parentElement) HO.push(OO);
            for (const OO of HO.reverse()) LO(OO, new PointerEvent("pointerenter", {
              ...TO,
              bubbles: !1
            })), LO(OO, new MouseEvent("mouseenter", {
              ...TO,
              bubbles: !1
            }));
            LO(DO, new PointerEvent("pointermove", QO(MO, 0, 0))), LO(DO, new MouseEvent("mousemove", QO(MO, 0, 0)))
          }
        } else DO && (LO(DO, new PointerEvent("pointermove", QO(MO, 0, 0))), LO(DO, new MouseEvent("mousemove", QO(MO, 0, 0))))
      },
      xO = OO => {
        TO.k.kL(HO.h, OO)
      },
      XO = OO => {
        if (kO(OO)) return void xO(OO);
        const DO = OO.hasAttribute("data-pad-focusable") ? OO.querySelector("a[href]") : null,
          MO = null !== DO && void 0 !== DO ? DO : OO;
        EO(MO, aO(MO))
      },
      pO = ".Dropdown-root.is-open",
      wO = OO => {
        const DO = OO.querySelector(".Dropdown-control");
        return XO(DO), DO
      },
      CO = OO => {
        var DO;
        const MO = null !== (DO = OO.closest(pO)) && void 0 !== DO ? DO : OO.querySelector(pO);
        return MO ? wO(MO) : null
      },
      ZO = OO => {
        for (const DO of document.querySelectorAll(pO)) DO.contains(OO) || wO(DO)
      },
      KO = OO => null !== OO.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
      UO = OO => {
        const DO = OO ? document.elementFromPoint(OO.x, OO.y) : null;
        return !(null === DO || void 0 === DO || !DO.closest("[data-pad-repeat]"))
      },
      sO = OO => {
        var DO;
        return null !== (DO = [...OO.querySelectorAll("[data-pad-back]")].find(uO.r)) && void 0 !== DO ? DO : null
      },
      AO = OO => {
        const DO = sO(OO);
        return !!DO && (XO(DO), !0)
      },
      RO = OO => {
        var DO, MO, TO, SO;
        return null !== (DO = null !== (MO = null !== (TO = OO.getAttribute("data-pad-key")) && void 0 !== TO ? TO : OO.getAttribute("href")) && void 0 !== MO ? MO : null === (SO = OO.querySelector("a[href]")) || void 0 === SO ? void 0 : SO.getAttribute("href")) && void 0 !== DO ? DO : null
      }
  },
  10116: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => HO,
      h: () => IO
    });
    var TO = MO(63);
    const SO = new WeakMap,
      HO = OO => {
        var DO;
        const MO = OO.closest("[data-pad-slider]");
        return MO && null !== (DO = SO.get(MO)) && void 0 !== DO ? DO : null
      },
      IO = (OO, DO) => {
        const MO = (0, TO.useRef)(DO);
        MO.current = DO, (0, TO.useEffect)((() => {
          if (OO.current) return ((OO, DO) => (SO.set(OO, DO), () => {
            SO.get(OO) === DO && SO.delete(OO)
          }))(OO.current, {
            adjust: OO => {
              MO.current.adjust(OO)
            },
            setFraction: OO => {
              MO.current.setFraction(OO)
            },
            endDrag: () => {
              MO.current.endDrag()
            }
          })
        }), [OO])
      }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);