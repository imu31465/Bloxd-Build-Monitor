export const id = 179;
export const ids = [179];
export const modules = {
  10864: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => nU
    });
    var tU = FU(22),
      aU = FU(1424),
      gU = FU(6617),
      pU = FU(1548);

    function nU(UU) {
      let {
        note: uU
      } = UU;
      const {
        t: FU
      } = (0, aU.C)(), {
        clientEscMenuOptions: nU
      } = (0, tU.m)(["clientEscMenuOptions"]);
      return (0, pU.jsx)(gU.c, {
        label: FU("touchSettings:actionButtons"),
        checked: nU.touchActionButtons,
        onClick: UU => {
          tU.d.setClientEscMenuOptions({
            touchActionButtons: UU
          })
        },
        circleInfoText: FU("touchSettings:actionButtonsInfo"),
        note: uU
      })
    }
  },
  10855: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => XF,
      d: () => MF
    });
    var tU = FU(1424),
      aU = FU(55),
      gU = FU(2371),
      pU = FU(2383),
      nU = FU(1331),
      NU = FU.n(nU),
      dU = FU(1796),
      AU = FU(22),
      oU = FU(101),
      WU = FU(121),
      KU = FU(6617),
      xU = FU(3888),
      LU = FU(301),
      eU = FU(2385),
      bU = FU(2389),
      qU = FU(10859),
      CU = FU(10864),
      vU = FU(371),
      iU = FU(1548);
    const sU = {
      floating: "settingsMenu:joystickFloating",
      fixed_shown: "settingsMenu:joystickFixed",
      fixed_hidden: "settingsMenu:joystickHidden"
    };
    var GU = FU(1833),
      PU = FU(10871),
      hU = FU(3934),
      EU = FU(4001);
    var yU = FU(10877);
    var cU = FU(1667),
      zU = FU(10882),
      JU = FU(1740),
      SU = FU(1712),
      ZU = FU(10890);

    function jU(UU) {
      let {
        className: uU,
        keepPlace: FU
      } = UU;
      return FU ? (0, iU.jsx)("div", {
        className: NU()(uU, "Placeholder")
      }) : null
    }

    function QU(UU) {
      let {
        id: uU,
        elements: FU,
        actionButtons: aU,
        keyNames: gU,
        className: pU,
        keepPlace: nU,
        onHidden: NU
      } = UU;
      const {
        t: AU
      } = (0, tU.C)();
      if (!ZU.i[uU].hide) return (0, iU.jsx)(jU, {
        className: pU,
        keepPlace: nU
      });
      const oU = (0, hU.p)(FU, uU);
      return (0, iU.jsx)(dU.bb, {
        className: pU,
        ariaLabel: AU(oU ? "hudLayout:showElement" : "hudLayout:hideElement", {
          name: (0, ZU.z)(uU, aU, AU, gU)
        }),
        pressed: !oU,
        onClick: () => {
          NU(uU, !oU)
        },
        children: (0, iU.jsx)(SU.c, {
          name: oU ? "eye-slash" : "eye"
        })
      })
    }

    function rU(UU) {
      let {
        id: uU,
        elements: FU,
        actionButtons: aU,
        keyNames: gU,
        className: pU,
        keepPlace: nU,
        onlyWhenMoved: NU,
        locked: AU,
        onReset: oU
      } = UU;
      const {
        t: WU
      } = (0, tU.C)(), KU = ZU.i[uU], xU = (0, hU.E)(FU[uU]);
      return !KU.move && !KU.scale || NU && xU ? (0, iU.jsx)(jU, {
        className: pU,
        keepPlace: nU
      }) : (0, iU.jsx)(dU.bb, {
        className: pU,
        disabled: xU || AU,
        ariaLabel: WU("hudLayout:resetElement", {
          name: (0, ZU.z)(uU, aU, WU, gU)
        }),
        analyticsClick: {
          id: "hud_layout.reset_element",
          value: uU
        },
        onClick: UU => {
          NU && MU(UU.currentTarget), oU(uU)
        },
        children: (0, iU.jsx)(SU.c, {
          name: "rotate-left"
        })
      })
    }

    function IU(UU) {
      let {
        id: uU,
        actionButtons: FU,
        keyNames: aU,
        className: gU,
        keepPlace: pU,
        locked: nU,
        lockable: NU,
        onLocked: AU
      } = UU;
      const {
        t: oU
      } = (0, tU.C)();
      return NU || nU ? (0, iU.jsx)(dU.bb, {
        className: gU,
        ariaLabel: oU(nU ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
          name: (0, ZU.z)(uU, FU, oU, aU)
        }),
        pressed: nU,
        active: nU,
        analyticsClick: {
          id: "hud_layout.edit",
          value: `${nU?"unlock":"lock"}:${uU}`
        },
        onClick: () => {
          AU(uU, !nU)
        },
        children: (0, iU.jsx)(SU.c, {
          name: nU ? "lock" : "lock-open"
        })
      }) : (0, iU.jsx)(jU, {
        className: gU,
        keepPlace: pU
      })
    }

    function kU(UU) {
      let {
        className: uU,
        open: FU,
        name: aU,
        onToggle: gU
      } = UU;
      const {
        t: pU
      } = (0, tU.C)();
      return (0, iU.jsx)(dU.bb, {
        className: uU,
        ariaLabel: pU(FU ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
          name: aU
        }),
        pressed: FU,
        analyticsClick: {
          id: "hud_layout.children",
          value: FU ? "close" : "open"
        },
        onClick: () => {
          gU(!FU)
        },
        children: (0, iU.jsx)(SU.c, {
          name: FU ? "angle-up" : "angle-down"
        })
      })
    }

    function BU(UU, uU) {
      var FU;
      UU.contains(document.activeElement) && uU.focus({
        preventScroll: !0
      }), null === (FU = (0, JU.h)()) || void 0 === FU || FU.handOverPadFocus(UU, uU)
    }

    function MU(UU) {
      const uU = UU.closest("[data-hud-row]"),
        FU = null === uU || void 0 === uU ? void 0 : uU.querySelector(".HudElementRowName");
      return !(!uU || !FU) && (BU(uU, FU), !0)
    }
    const XU = "button:not(:disabled), [role=button]:not([aria-disabled='true'])";

    function RU(UU, uU) {
      return "joystick" === UU && !uU
    }

    function fU() {
      const {
        t: UU
      } = (0, tU.C)();
      return (0, iU.jsx)(dU.bb, {
        className: "HudFixJoystickButton",
        analyticsClick: {
          id: "hud_layout.fix_joystick"
        },
        onClick: UU => {
          const uU = UU.currentTarget;
          if (!MU(uU)) {
            const UU = function(UU) {
              var uU, FU;
              const tU = [UU.previousElementSibling, UU.nextElementSibling].find((UU => UU instanceof HTMLElement && UU.matches(XU)));
              return null !== (uU = null !== tU && void 0 !== tU ? tU : null === (FU = UU.closest(".HudLayoutSidePanel, .HudFullScreenToolbar")) || void 0 === FU ? void 0 : FU.querySelector(`:is(${XU}):not(.HudFixJoystickButton)`)) && void 0 !== uU ? uU : null
            }(uU);
            UU && BU(uU, UU)
          }
          AU.d.setClientEscMenuOptions({
            joystickMode: "fixed_shown"
          })
        },
        children: UU("hudLayout:fixJoystick")
      })
    }
    var lU = FU(76),
      OU = FU(1530),
      TU = FU(5075),
      HU = FU(4527),
      mU = FU(10896),
      wU = FU(10898),
      YU = FU(3989),
      VU = FU(4003),
      DU = FU(5144),
      Uu = FU(384),
      uu = FU(10907);
    const Fu = UU => ({
      [ZU.f]: UU
    });

    function tu(UU) {
      let {
        id: uU,
        slot: FU,
        icon: tU,
        label: gU,
        hidden: pU,
        className: nU,
        face: dU
      } = UU;
      const AU = (0, aU.useRef)(null);
      return (0, aU.useLayoutEffect)((() => {
        dU && AU.current && (0, uu.r)(AU.current, dU)
      }), [dU]), (0, iU.jsxs)("div", {
        className: NU()("TouchKeyHit", `TouchSlot${FU}`, nU, {
          HudPreviewGhost: pU.has(uU)
        }),
        ...Fu(uU),
        children: [dU && (0, iU.jsx)("div", {
          ref: AU,
          className: NU()("TouchKey", {
            Labelled: dU.classList.contains("Labelled")
          })
        }), !dU && (0, iU.jsxs)("div", {
          className: NU()("TouchKey", {
            Labelled: void 0 !== gU
          }),
          children: [tU && (0, iU.jsx)(SU.c, {
            name: tU
          }), void 0 !== gU && (0, iU.jsx)("span", {
            className: "TouchKeyLabel",
            children: gU
          })]
        })]
      })
    }

    function au(UU) {
      let {
        item: uU,
        selected: FU
      } = UU;
      const tU = (0, aU.useRef)(null);
      return (0, aU.useLayoutEffect)((() => {
        tU.current && (0, uu.r)(tU.current, uU)
      }), [uU]), (0, iU.jsx)("div", {
        ref: tU,
        className: NU()("InvenItem", {
          Selected: FU
        })
      })
    }
    const gu = {
        emotes: "face-smile",
        perspective: "video",
        scoreboard: "list",
        tasks: "bars",
        cosmetics: "shirt",
        invite: "user-plus",
        settings: "gear"
      },
      pu = UU => void 0 === UU ? {} : {
        style: {
          "--parked": UU
        }
      };

    function nu(UU) {
      let {
        id: uU,
        hidden: FU,
        parked: tU,
        unslotted: aU = !1
      } = UU;
      return (0, iU.jsx)("div", {
        className: NU()("TopRightIcon", VU.m[uU], {
          HudPreviewGhost: FU.has(uU),
          [YU.e]: void 0 !== tU,
          [YU.f]: aU
        }),
        ...pu(tU),
        children: (0, iU.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          ...Fu(uU),
          children: (0, iU.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, iU.jsx)(SU.c, {
              name: gu[uU]
            })
          })
        })
      })
    }

    function Nu(UU) {
      let {
        portraitPhone: uU,
        icons: FU,
        pinnedIcons: tU,
        hidden: gU,
        moved: pU,
        trayState: nU
      } = UU;
      const dU = uU ? (0, YU.E)(FU) : [],
        AU = FU.filter((UU => "settings" === UU)),
        oU = FU.filter((UU => "settings" !== UU && !dU.includes(UU))).reverse(),
        WU = dU.length > 0 && "gone" === nU,
        KU = [...AU, ...WU ? ["tray"] : [], ...oU].filter((UU => "tray" === UU || gU.has(UU) && !pU.has(UU))),
        xU = UU => {
          const uU = KU.indexOf(UU);
          return uU < 0 ? void 0 : uU
        },
        LU = (UU, uU) => (0, iU.jsx)(nu, {
          id: UU,
          hidden: gU,
          parked: uU ? xU(UU) : void 0,
          unslotted: uU && gU.has(UU) && pU.has(UU)
        }, UU);
      return (0, iU.jsxs)("div", {
        className: NU()("TopRightIcons TouchInGame", {
          Column: uU
        }),
        children: [AU.map((UU => LU(UU, !0))), dU.length > 0 && (0, iU.jsxs)("div", {
          className: NU()("TopRightIcon TopRightTrayToggle Open", {
            [YU.e]: WU
          }),
          ...pu(xU("tray")),
          children: [(0, iU.jsx)("div", {
            className: NU()("UiItemIcon SmallTextBold", {
              HudPreviewGhost: "filled" !== nU
            }),
            children: (0, iU.jsx)("div", {
              className: "ScaleOnHover",
              children: (0, iU.jsx)(SU.c, {
                name: "ellipsis"
              })
            })
          }), (0, iU.jsx)("div", {
            className: "TopRightTray",
            children: dU.map((UU => LU(UU, !1)))
          })]
        }), oU.map((UU => (0, iU.jsxs)(aU.Fragment, {
          children: ["perspective" === UU && null !== tU.rightOfCamera && (0, iU.jsx)(du, {
            icon: tU.rightOfCamera
          }), LU(UU, !0)]
        }, UU))), null !== tU.leftEnd && (0, iU.jsx)(du, {
          icon: tU.leftEnd
        })]
      })
    }

    function du(UU) {
      let {
        icon: uU
      } = UU;
      return (0, iU.jsx)("div", {
        className: "TopRightIcon",
        children: (0, iU.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          children: (0, iU.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, iU.jsx)(SU.c, {
              name: uU
            })
          })
        })
      })
    }

    function Au(UU) {
      let {
        next: uU,
        hidden: FU
      } = UU;
      return (0, iU.jsx)("div", {
        className: NU()("HotBarArrow", uU ? "Next" : "Previous", {
          HudPreviewGhost: FU
        }),
        ...Fu("arrows"),
        children: (0, iU.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          children: (0, iU.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, iU.jsx)(SU.c, {
              name: uU ? "caret-right" : "caret-left"
            })
          })
        })
      })
    }

    function ou() {
      return (0, iU.jsx)("div", {
        className: "SocialBarContainer",
        children: (0, iU.jsx)("div", {
          className: "SocialBarOuter",
          children: (0, iU.jsx)("div", {
            className: "SocialBar",
            children: (0, iU.jsx)("div", {
              className: "CondensedSocialBarInner",
              children: (0, iU.jsx)("div", {
                className: "CondensedSectionsContainer",
                children: (0, iU.jsxs)("div", {
                  className: "CondensedSections",
                  children: [(0, iU.jsxs)("div", {
                    className: "CondensedSection CondensedSectionFriendRequests",
                    children: [(0, iU.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, iU.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, iU.jsx)(SU.c, {
                        name: "user-clock"
                      })
                    })]
                  }), (0, iU.jsx)("div", {
                    className: "SocialBarDividerContainer",
                    children: (0, iU.jsx)("div", {
                      className: "SocialBarDivider"
                    })
                  }), (0, iU.jsxs)("div", {
                    className: "CondensedSection CondensedSectionOnlineFriends",
                    children: [(0, iU.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, iU.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, iU.jsx)(SU.c, {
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
    const Wu = [{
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

    function Ku(UU) {
      let {
        ghost: uU
      } = UU;
      const {
        t: FU
      } = (0, tU.C)();
      return (0, iU.jsx)("div", {
        className: NU()("EffectInfosWrapper", {
          HudPreviewGhost: uU
        }),
        ...Fu("effects"),
        children: Wu.map((UU => {
          let {
            icon: uU,
            labelKey: tU,
            level: aU,
            leftMs: gU
          } = UU;
          return (0, iU.jsxs)("div", {
            className: "EffectInfo",
            children: [(0, iU.jsx)("span", {
              className: "EffectInfoIcon HudPreviewEffectIcon",
              children: (0, iU.jsx)(SU.c, {
                name: uU
              })
            }), (0, iU.jsxs)("div", {
              className: NU()("EffectInfoRightSide", {
                Untimed: null === gU
              }),
              children: [(0, iU.jsxs)("div", {
                className: "EffectInfoNameWrapper",
                children: [(0, iU.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: FU(tU)
                }), aU > 1 && (0, iU.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: (0, Uu.P)(aU)
                })]
              }), null !== gU && (0, iU.jsx)("div", {
                className: "EffectInfoDuration SmallTextLight",
                children: (0, Uu.db)(gU)
              })]
            })]
          }, tU)
        }))
      })
    }
    const xu = {
        J: "JumpKey",
        C: "CrouchKey"
      },
      Lu = {
        P: {
          icon: "crosshairs",
          labelKey: "touchKeys:scope"
        },
        X: {
          icon: "feather-pointed",
          labelKey: "touchKeys:fly"
        }
      },
      eu = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      bu = {
        0: "swords",
        1: "hammer",
        2: "cube",
        3: "cubes",
        5: "cookie"
      };

    function qu(UU) {
      let {
        presence: uU,
        portraitPhone: FU,
        hidden: aU,
        actionButtons: gU,
        joystickFixed: pU,
        keysAbove: nU,
        auraBar: dU,
        trayState: AU,
        moved: WU
      } = UU;
      const {
        t: KU
      } = (0, tU.C)(), {
        faces: xU,
        items: LU
      } = uU, eU = UU => ({
        HudPreviewGhost: (0, ZU.H)(UU).some((UU => aU.has(UU)))
      });
      return (0, iU.jsxs)("div", {
        className: "InGameUi HudPreviewInGameUi",
        children: [(0, iU.jsx)("div", {
          className: "InGameHeaderContainer Touchscreen",
          children: (0, iU.jsxs)("div", {
            className: "InGameHeader",
            children: [(0, iU.jsx)("div", {
              className: "InGameHeaderLogo",
              children: "bloxd.io"
            }), (0, iU.jsx)("div", {
              className: "InGameHeaderSpacer"
            }), (0, iU.jsx)("div", {
              className: "InGameHeaderGameName",
              children: KU("hudLayout:previewGameName")
            })]
          })
        }), (0, iU.jsx)("div", {
          className: "TopLeftElements",
          children: (0, iU.jsx)("div", {
            className: "InGameHeaderAndChat",
            children: (0, iU.jsxs)("div", {
              className: "Chat",
              children: [(0, iU.jsx)("div", {
                className: "ChatMessages HideScrollbar",
                children: [KU("hudLayout:previewChatLine"), KU("hudLayout:previewChatJoined", {
                  name: "Arthur"
                }), KU("hudLayout:previewChatJoined", {
                  name: "Alex"
                })].map((UU => (0, iU.jsx)("div", {
                  className: "MessageWrapper",
                  children: (0, iU.jsx)("div", {
                    className: "TextFromServer",
                    children: (0, iU.jsx)("div", {
                      className: "IndividualText",
                      children: UU
                    })
                  })
                }, UU)))
              }), (0, iU.jsxs)("div", {
                className: "ChatIcons",
                children: [(0, iU.jsx)("button", {
                  type: "button",
                  tabIndex: -1,
                  className: NU()("ChatIconWrapper SmallTextLight", eU("chat")),
                  ...Fu("chat"),
                  children: (0, iU.jsx)(SU.c, {
                    name: "comment-dots",
                    className: "ChatIcon"
                  })
                }), (0, iU.jsx)("div", {
                  className: "QuickChat",
                  children: (0, iU.jsx)("button", {
                    type: "button",
                    tabIndex: -1,
                    className: NU()("QuickChatIconWrapper SmallTextLight", eU("quickChat")),
                    ...Fu("quickChat"),
                    children: (0, iU.jsx)(SU.c, {
                      name: "comment-smile",
                      className: "QuickChatIcon"
                    })
                  })
                })]
              })]
            })
          })
        }), (0, iU.jsx)("div", {
          className: "RightElements RightElementsTouchscreen",
          children: (0, iU.jsxs)("div", {
            className: "TopRightElements",
            children: [(0, iU.jsx)("div", {
              className: "TopRightElementsLeft",
              children: (0, iU.jsx)("div", {
                className: "TopRightIconsContainer",
                ...Fu("menu"),
                children: (0, iU.jsx)(Nu, {
                  portraitPhone: FU,
                  icons: uU.rowIcons,
                  pinnedIcons: uU.pinnedIcons,
                  hidden: aU,
                  trayState: AU,
                  moved: WU
                })
              })
            }), oU.featureFlags.useSocialFeatures && (0, iU.jsx)("div", {
              className: "TopRightElementsRight",
              children: (0, iU.jsx)(ou, {})
            })]
          })
        }), (0, iU.jsx)("div", {
          className: "HudPreviewCrosshair"
        }), (0, iU.jsx)("div", {
          className: "TouchInteractHit HudPreviewInteract",
          children: (0, iU.jsxs)("div", {
            className: "TouchInteractKey",
            ...Fu("interact"),
            children: [(0, iU.jsx)("div", {
              className: "TouchInteractIcon",
              children: (0, iU.jsx)(SU.c, {
                name: "hand-back-point-up"
              })
            }), (0, iU.jsx)("div", {
              children: KU("hudLayout:previewInteract")
            })]
          })
        }), (0, iU.jsx)("div", {
          className: "BottomCentre",
          children: (0, iU.jsxs)("div", {
            className: "BottomElements",
            children: [(0, iU.jsx)("div", {
              className: "BottomLeftElements Touch",
              children: (0, iU.jsx)(Ku, {
                ghost: aU.has("effects")
              })
            }), (0, iU.jsxs)("div", {
              className: "BottomMiddleElements",
              children: [(0, iU.jsx)("div", {
                className: "BottomScreenStatBarList",
                ...Fu("hotbar"),
                children: (0, iU.jsx)("div", {
                  className: "BottomScreenStatBarWrapper",
                  children: (0, iU.jsxs)("div", {
                    className: "BottomScreenStatBarBackground",
                    children: [(0, iU.jsx)("div", {
                      className: "BottomScreenStatBar HealthBar",
                      style: {
                        transform: "scaleX(0.8)",
                        transformOrigin: "left center"
                      }
                    }), (0, iU.jsxs)("div", {
                      className: "BottomScreenStatBarText SmallTextBold",
                      children: [(0, iU.jsx)(SU.c, {
                        name: "heart"
                      }), " 80/100"]
                    })]
                  })
                })
              }), dU && (0, iU.jsxs)("div", {
                className: "AuraBarWrapper",
                children: [(0, iU.jsxs)("div", {
                  className: "AuraBarLabel SmallTextBold",
                  children: [(0, iU.jsx)("img", {
                    className: "AuraBarLabelImage",
                    src: (0, DU.h)("glint"),
                    alt: ""
                  }), (0, iU.jsx)("div", {
                    className: "AuraBarLabelText",
                    children: "0"
                  })]
                }), (0, iU.jsx)("div", {
                  className: "AuraBar",
                  children: (0, iU.jsx)("div", {
                    className: "AuraBarBackground",
                    style: {
                      width: "40%"
                    }
                  })
                })]
              }), (0, iU.jsx)("div", {
                className: "HotBarRow",
                children: (0, iU.jsx)("div", {
                  className: NU()("HotBarContainer Touch", {
                    KeysAbove: nU
                  }),
                  children: (0, iU.jsxs)("div", {
                    className: "HotBar",
                    ...Fu("hotbar"),
                    children: [(0, iU.jsxs)("div", {
                      className: NU()("TouchInventoryKeys", {
                        NoAuraBar: !dU
                      }),
                      children: [(0, iU.jsx)("div", {
                        className: NU()("TouchInventoryKey ShopKey", eU("shop"), {
                          Hidden: !uU.shop
                        }),
                        ...Fu("shop"),
                        children: (0, iU.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, iU.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, iU.jsx)(SU.c, {
                              name: "cart-shopping"
                            })
                          })
                        })
                      }), (0, iU.jsx)("div", {
                        className: NU()("TouchInventoryKey BagKey", eU("bag"), {
                          Hidden: !uU.bag
                        }),
                        ...Fu("bag"),
                        children: (0, iU.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, iU.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, iU.jsx)(SU.c, {
                              name: "backpack"
                            })
                          })
                        })
                      })]
                    }), (0, iU.jsx)(Au, {
                      next: !1,
                      hidden: aU.has("arrows")
                    }), (0, iU.jsxs)("div", {
                      className: "HotBarGameItemsContainer",
                      children: [null !== LU && LU.map(((UU, uU) => (0, iU.jsx)(au, {
                        item: UU,
                        selected: UU.classList.contains("Selected")
                      }, uU))), null === LU && eu.map((UU => {
                        const uU = bu[UU];
                        return (0, iU.jsx)("div", {
                          className: NU()("InvenItem", {
                            Selected: 0 === UU
                          }),
                          children: uU && (0, iU.jsx)("div", {
                            className: "HudPreviewItem",
                            children: (0, iU.jsx)(SU.c, {
                              name: uU
                            })
                          })
                        }, UU)
                      }))]
                    }), (0, iU.jsx)(Au, {
                      next: !0,
                      hidden: aU.has("arrows")
                    })]
                  })
                })
              })]
            }), (0, iU.jsx)("div", {
              className: "BottomRightElements",
              children: (0, iU.jsxs)("div", {
                className: "TouchComponentsButtons",
                children: [null !== xU && uu.j.map((UU => {
                  const uU = xU[UU];
                  return uU && (0, iU.jsx)(tu, {
                    id: uu.h[UU],
                    slot: UU,
                    face: uU,
                    className: xu[UU],
                    hidden: aU
                  }, UU)
                })), (0, uu.z)(uU, gU).map((UU => (0, iU.jsx)(tu, {
                  id: uu.h[UU],
                  slot: UU,
                  icon: Lu[UU].icon,
                  label: KU(Lu[UU].labelKey),
                  className: "HudPreviewContextSlot",
                  hidden: aU
                }, UU))), null === xU && (0, iU.jsxs)(iU.Fragment, {
                  children: [(0, iU.jsx)(tu, {
                    id: "jump",
                    slot: "J",
                    icon: "arrow-up-from-line",
                    className: "JumpKey",
                    hidden: aU
                  }), (0, iU.jsx)(tu, {
                    id: "crouch",
                    slot: "C",
                    icon: "arrow-down-to-line",
                    className: "CrouchKey",
                    hidden: aU
                  }), gU && (0, iU.jsxs)(iU.Fragment, {
                    children: [(0, iU.jsx)(tu, {
                      id: "attack",
                      slot: "A",
                      icon: "swords",
                      hidden: aU
                    }), (0, iU.jsx)(tu, {
                      id: "use",
                      slot: "U",
                      icon: "hand-back-point-up",
                      hidden: aU
                    })]
                  }), (0, uu.n)(gU).map((UU => (0, iU.jsx)(tu, {
                    id: uu.h[UU],
                    slot: UU,
                    icon: Lu[UU].icon,
                    label: KU(Lu[UU].labelKey),
                    hidden: aU
                  }, UU))), (0, iU.jsx)(tu, {
                    id: "game",
                    slot: "G",
                    icon: "bolt",
                    hidden: aU
                  }), (0, iU.jsx)(tu, {
                    id: "zoom",
                    slot: "Z",
                    icon: "magnifying-glass-plus",
                    hidden: aU
                  }), (0, iU.jsx)(tu, {
                    id: "drop",
                    slot: "D",
                    icon: "hand-holding-box",
                    hidden: aU
                  })]
                })]
              })
            })]
          })
        }), (0, iU.jsxs)("div", {
          className: "TouchMovementWrapper",
          children: [(0, iU.jsx)("div", {
            className: "JoystickZone HudPreviewJoystickZone",
            children: (0, iU.jsxs)("div", {
              className: NU()("Joystick Resting HudPreviewJoystick", {
                Floating: !pU
              }),
              ...Fu("joystick"),
              children: [(0, iU.jsx)("div", {
                className: "JoystickBase"
              }), (0, iU.jsx)("div", {
                className: "JoystickKnob"
              })]
            })
          }), uU.sprint && (0, iU.jsx)("div", {
            className: NU()("TouchSprintHit", eU("sprint"), {
              AtHome: !pU
            }),
            ...Fu("sprint"),
            children: (0, iU.jsx)("div", {
              className: "TouchKey TouchSprintKey Lit",
              children: (0, iU.jsx)(SU.c, {
                name: "person-running"
              })
            })
          })]
        })]
      })
    }

    function Cu() {
      const [UU, uU] = (0, aU.useState)({}), FU = (0, aU.useCallback)((UU => {
        uU((uU => [...new Set([...Object.keys(uU), ...Object.keys(UU)])].every((FU => uU[FU] === UU[FU])) ? uU : UU))
      }), []);
      return [UU, FU]
    }
    const vu = .05;

    function iu(UU) {
      var uU;
      let {
        selected: FU,
        layout: aU,
        actionButtons: gU,
        keyNames: pU,
        overlaps: nU,
        scaleCaps: AU,
        joystickFixed: oU,
        onScale: WU,
        onHidden: KU,
        onReset: xU,
        locked: LU,
        lockable: eU,
        onLocked: bU,
        extra: qU
      } = UU;
      const {
        t: CU
      } = (0, tU.C)(), vU = FU ? ZU.i[FU] : null, sU = null !== FU && LU.has(FU), GU = FU ? (0, hU.y)(aU.hudElements, FU)[2] : 1, PU = null !== (uU = FU && AU[FU]) && void 0 !== uU ? uU : hU.f, EU = UU => {
        FU && WU(FU, Math.min(PU, Math.round(100 * (GU + .1 * UU)) / 100))
      };
      return (0, iU.jsxs)(iU.Fragment, {
        children: [(0, iU.jsxs)("div", {
          className: NU()("HudQuickName SmallTextBold", {
            Overlap: nU.length > 0
          }),
          children: [nU.length > 0 && (0, iU.jsx)(SU.c, {
            name: "triangle-exclamation"
          }), vU ? (0, ZU.z)(vU.id, gU, CU, pU) : CU("hudLayout:fullScreenHint"), nU.length > 0 && (0, iU.jsx)("span", {
            className: "HudQuickOverlap",
            children: CU("hudLayout:overlapsShort", {
              names: (0, ZU.y)(nU, gU, CU, pU)
            })
          })]
        }), (null === vU || void 0 === vU ? void 0 : vU.scale) && (0, iU.jsxs)("div", {
          className: "HudQuickSize",
          children: [(0, iU.jsx)(dU.bb, {
            disabled: sU || GU <= hU.h,
            ariaLabel: CU("hudLayout:smaller"),
            onClick: () => {
              EU(-1)
            },
            children: (0, iU.jsx)(SU.c, {
              name: "minus"
            })
          }), (0, iU.jsx)("span", {
            className: "HudQuickSizeValue",
            children: `${Math.round(100*GU)}%`
          }), (0, iU.jsx)(dU.bb, {
            disabled: sU || GU >= PU,
            ariaLabel: CU("hudLayout:larger"),
            onClick: () => {
              EU(1)
            },
            children: (0, iU.jsx)(SU.c, {
              name: "plus"
            })
          })]
        }), (vU || qU) && (0, iU.jsxs)("div", {
          className: "HudQuickActions",
          children: [vU && (0, iU.jsxs)(iU.Fragment, {
            children: [(0, iU.jsx)(IU, {
              id: vU.id,
              actionButtons: gU,
              keyNames: pU,
              locked: sU,
              lockable: eU(vU.id),
              onLocked: bU
            }), (0, iU.jsx)(QU, {
              id: vU.id,
              elements: aU.hudElements,
              actionButtons: gU,
              keyNames: pU,
              onHidden: KU
            }), (0, iU.jsx)(rU, {
              id: vU.id,
              elements: aU.hudElements,
              actionButtons: gU,
              keyNames: pU,
              locked: sU,
              onReset: xU
            }), RU(vU.id, oU) && (0, iU.jsx)(fU, {})]
          }), qU]
        })]
      })
    }
    var su = FU(1338),
      Gu = FU(5927);
    const Pu = "HudPreviewDoc",
      hu = {
        hotbar: "TouchHotbar",
        keysAbove: "TouchHotbarKeysAbove",
        hasShop: "TouchHotbarHasShop",
        hasBag: "TouchHotbarHasBag"
      },
      Eu = new Set([Pu, ...Object.values(hu)]),
      yu = new Set(hU.u.map(VU.y)),
      cu = new Set(VU.h),
      zu = 'style, link[rel="stylesheet"]';

    function Ju(UU, uU, FU, tU) {
      const aU = new Map,
        gU = new Set,
        pU = new URL(UU.baseURI).origin,
        nU = uU => {
          var FU;
          if ("LINK" !== uU.nodeName) return !0;
          const tU = null === (FU = uU.getAttribute("href")) || void 0 === FU ? void 0 : FU.trim();
          if (!tU) return !1;
          try {
            return new URL(tU, UU.baseURI).origin === pU
          } catch {
            return !1
          }
        };
      let NU = null;
      const dU = () => {
          NU !== (0 === gU.size) && (NU = 0 === gU.size, null === tU || void 0 === tU || tU(NU))
        },
        AU = UU => {
          const uU = UU.cloneNode(!0);
          if ("LINK" === uU.tagName) {
            gU.add(uU);
            const UU = () => {
              gU.delete(uU), dU()
            };
            uU.addEventListener("load", UU), uU.addEventListener("error", UU), FU && uU.addEventListener("load", FU)
          }
          return uU
        },
        oU = () => {
          const tU = function(UU) {
              const uU = [...UU.body.children].filter((UU => UU.matches(zu)));
              return [...UU.head.querySelectorAll(zu), ...uU]
            }(UU).filter(nU),
            pU = new Set(tU);
          for (const [UU, uU] of aU) pU.has(UU) || (uU.remove(), aU.delete(UU), gU.delete(uU));
          let NU = null;
          for (let UU = tU.length - 1; UU >= 0; UU--) {
            const gU = tU[UU];
            let pU = aU.get(gU);
            pU ? "STYLE" === gU.tagName && pU.textContent !== gU.textContent && (pU.textContent = gU.textContent, null === FU || void 0 === FU || FU()) : (pU = AU(gU), aU.set(gU, pU), uU.head.insertBefore(pU, NU)), NU = pU
          }
          dU()
        };
      oU();
      const WU = new MutationObserver(oU);
      return WU.observe(UU.head, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), WU.observe(UU.body, {
        childList: !0
      }), () => {
        WU.disconnect()
      }
    }

    function Su(UU, uU, FU) {
      let {
        keysAbove: tU
      } = FU;
      const aU = [...UU.documentElement.classList].filter((UU => !Eu.has(UU) && !cu.has(UU))),
        gU = [...uU.documentElement.classList].filter((UU => cu.has(UU))),
        pU = [Pu, hu.hotbar, hu.hasShop, hu.hasBag];
      tU && pU.push(hu.keysAbove), uU.documentElement.className = [...aU, ...pU, ...gU].join(" ")
    }
    const Zu = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"];

    function ju(UU, uU, FU, tU, aU) {
      const gU = (0, hU.w)(FU, tU, "joystick"),
        pU = (0, VU.A)((0, VU.M)(FU, tU, aU), tU),
        nU = pU.classes.filter((UU => !yu.has(UU))),
        NU = uU.documentElement,
        dU = FU.hudLayouts[tU].hudSafe,
        AU = (0, VU.D)(dU, window.innerWidth, window.innerHeight, Qu(), dU ? (0, VU.N)(uU) : 0);
      (0, VU.R)({
        ...pU,
        classes: nU
      }, {
        vars: NU,
        safe: NU,
        classes: NU
      }), NU.style.setProperty("--preview-joystick-shift-left", `${AU[3]}px`), NU.style.setProperty("--preview-joystick-shift-bottom", `${AU[2]}px`), NU.style.setProperty("--preview-joystick-scale", String(gU[2])), (0, Gu.f)(NU, uU, FU, tU);
      for (const oU of Zu) NU.style.setProperty(oU, UU.documentElement.style.getPropertyValue(oU) || "0px")
    }

    function Qu() {
      return (0, VU.L)(AU.d.get("notchSize"), window.innerWidth, window.innerHeight)
    }

    function ru(UU) {
      return (0, VU.u)(Qu(), (0, VU.N)(UU))
    }

    function Iu(UU, uU, FU) {
      const tU = UU.documentElement.style,
        aU = (0, VU.H)(uU),
        gU = tU.getPropertyValue(aU);
      try {
        return FU((UU => {
          tU.setProperty(aU, String(UU))
        }))
      } finally {
        "" === gU ? tU.removeProperty(aU) : tU.setProperty(aU, gU)
      }
    }

    function ku(UU, uU) {
      const [FU, tU] = Iu(UU, "hotbar", (uU => {
        const FU = FU => {
          var tU, aU;
          return uU(FU), null !== (tU = null === (aU = UU.querySelector(".HotBarGameItemsContainer")) || void 0 === aU ? void 0 : aU.getBoundingClientRect().width) && void 0 !== tU ? tU : 0
        };
        return [FU(1), FU(hU.f)]
      }));
      return FU <= 0 ? hU.f : Math.min(hU.f, Math.max(1, Math.floor(tU / FU / uU + 1e-6) * uU))
    }
    const Bu = 3,
      Mu = .5,
      Xu = UU => UU.right - UU.left;
    const Ru = (UU, uU) => Math.abs((0, mU.d)(UU).x - (0, mU.d)(uU).x) + Math.abs((0, mU.d)(UU).y - (0, mU.d)(uU).y) + Math.abs(Xu(UU) - Xu(uU));

    function fu(UU, uU, FU, tU, aU) {
      let {
        canKeep: gU = () => !0,
        passes: pU = Bu,
        before: nU
      } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
      const NU = uU.hudLayouts[FU].hudLocked.filter(gU);
      if (0 === NU.length) return uU;
      const dU = [...ZU.d].filter((tU => !NU.includes(tU) && (0, hU.w)(UU, FU, tU).join() === (0, hU.w)(uU, FU, tU).join())),
        AU = UU => {
          const uU = (0, mU.G)(dU.flatMap((uU => UU[uU] ? [UU[uU]] : [])));
          return {
            ...UU,
            cluster: null !== uU && void 0 !== uU ? uU : void 0
          }
        };
      let oU = null;
      const WU = UU => {
          oU = UU;
          const uU = aU(UU);
          return uU && {
            ...uU,
            boxes: AU(uU.boxes)
          }
        },
        KU = nU ? {
          ...nU,
          boxes: AU(nU.boxes)
        } : WU(UU),
        xU = KU && WU(uU);
      if (!KU || !xU) return uU;
      const LU = KU.boxes;
      let eU = xU.boxes;
      const bU = KU.keysAbove !== xU.keysAbove,
        qU = bU || Boolean(KU.shopAlone) !== Boolean(xU.shopAlone),
        CU = new Set(NU.filter((UU => !(0, ZU.A)(UU) || !("bag" === UU ? bU : qU))));
      let vU = uU;
      for (let GU = 0; GU < pU && CU.size > 0; GU++) {
        var iU, sU;
        const UU = new Map;
        for (const uU of CU) {
          const aU = LU[uU],
            gU = eU[uU],
            pU = aU && gU ? lu(uU, (0, hU.w)(vU, FU, uU), aU, gU, tU) : null;
          pU ? UU.set(uU, pU) : CU.delete(uU)
        }
        if (0 === UU.size) break;
        let aU = vU;
        for (const [uU, tU] of UU) aU = (0, hU.hb)(aU, FU, uU, tU);
        const gU = null === (iU = WU(aU)) || void 0 === iU ? void 0 : iU.boxes;
        if (!gU) return uU;
        let pU = vU;
        for (const [uU, tU] of UU) {
          const UU = gU[uU];
          UU && Ru(LU[uU], UU) < Ru(LU[uU], eU[uU]) - Mu ? pU = (0, hU.hb)(pU, FU, uU, tU) : CU.delete(uU)
        }
        if (pU === vU) break;
        const nU = [...UU.keys()].every((UU => CU.has(UU)));
        vU = nU ? aU : pU;
        const NU = nU ? gU : null === (sU = WU(vU)) || void 0 === sU ? void 0 : sU.boxes;
        if (!NU) return uU;
        eU = NU
      }
      return oU !== vU && aU(vU), vU
    }

    function lu(UU, uU, FU, tU, aU) {
      let [gU, pU, nU] = uU;
      const NU = hU.r[UU],
        dU = {};
      NU.scale && Xu(tU) > 0 && Math.abs(Xu(FU) - Xu(tU)) > Mu && (dU.scale = Math.max(hU.h, Math.min(hU.f, nU * Xu(FU) / Xu(tU))));
      const AU = (0, mU.d)(FU).x - (0, mU.d)(tU).x,
        oU = (0, mU.d)(FU).y - (0, mU.d)(tU).y;
      return NU.move && (Math.abs(AU) > Mu || Math.abs(oU) > Mu) && (dU.dx = gU + AU / aU.width, dU.dy = pU + oU / aU.height), void 0 === dU.scale && void 0 === dU.dx ? null : dU
    }
    let Ou = 0;

    function Tu() {
      return Ou > 0
    }
    const Hu = UU => 0 === UU.dx && 0 === UU.dy,
      mu = .001,
      wu = UU => Math.abs(UU.dx) >= 5e-4 || Math.abs(UU.dy) >= 5e-4 ? UU : {
        dx: UU.dx,
        dy: UU.dy < 0 ? -.001 : mu
      };

    function Yu(UU) {
      let {
        preview: uU,
        stageRef: FU,
        ringRef: tU,
        centreLineRef: gU,
        snapCentre: pU,
        ready: nU,
        measure: NU,
        k: dU,
        viewport: AU,
        boxes: oU,
        pieces: WU,
        selected: KU,
        insets: xU,
        layout: LU,
        canMove: eU,
        onSelect: bU,
        onMove: qU
      } = UU;
      const CU = (0, aU.useRef)(null),
        vU = (0, aU.useCallback)((() => null !== CU.current), []),
        iU = (UU, uU) => {
          if (!uU) return null;
          const FU = (0, mU.d)(UU.origin),
            tU = (0, mU.d)(uU),
            aU = (UU.to.dx - UU.from.dx) * AU.width,
            gU = (UU.to.dy - UU.from.dy) * AU.height,
            pU = uU.right - uU.left,
            nU = uU.bottom - uU.top;
          return {
            skew: {
              x: tU.x - FU.x - aU,
              y: tU.y - FU.y - gU
            },
            box: {
              left: FU.x - pU / 2,
              top: FU.y - nU / 2,
              right: FU.x + pU / 2,
              bottom: FU.y + nU / 2
            }
          }
        },
        sU = (UU, FU) => {
          var aU;
          const pU = CU.current;
          if (!pU || pU.pointerId !== UU.pointerId) return;
          CU.current = null, null === (aU = gU.current) || void 0 === aU || aU.classList.remove("Shown", "Snapped");
          const nU = tU.current;
          if (nU && null !== pU.ringStyle && nU.setAttribute("style", pU.ringStyle), FU && pU.moved) {
            const UU = Hu(pU.to) ? null : NU(pU.id),
              uU = UU ? (0, mU.F)(UU, (0, mU.E)(AU.width, AU.height, xU)) : {
                x: 0,
                y: 0
              },
              FU = {
                dx: pU.to.dx + uU.x / AU.width,
                dy: pU.to.dy + uU.y / AU.height
              },
              tU = Hu(pU.to) ? FU : wu(FU);
            qU(pU.id, tU.dx, tU.dy)
          } else uU(pU.id, null), FU && pU.tapPick && bU(pU.tapPick)
        };
      return {
        busy: vU,
        handlers: {
          onPointerDown: UU => {
            var uU;
            if (!nU || CU.current || !UU.target.closest(".HudPreviewHandle")) return;
            const tU = FU.current.getBoundingClientRect(),
              aU = {
                x: (UU.clientX - tU.left) / dU,
                y: (UU.clientY - tU.top) / dU
              },
              gU = (0, mU.x)(aU, WU, 40 / dU),
              pU = null !== KU ? ZU.t.get(KU) : void 0,
              NU = void 0 !== pU && null !== (0, mU.x)(aU, WU.filter((UU => {
                let {
                  id: uU
                } = UU;
                return pU.has(uU)
              })), 40 / dU),
              AU = "menu" === KU && void 0 !== oU.menu && (0, mU.f)(oU.menu, aU) && ("menu" === gU || null !== gU && (0, YU.B)(gU, LU.hudElements[gU])),
              xU = NU ? KU : AU ? "menu" : null,
              qU = null !== xU,
              vU = null !== xU && void 0 !== xU ? xU : gU;
            if (!vU) return;
            if (function(UU) {
                Ou++;
                const uU = FU => {
                  FU.pointerId === UU && (Ou = Math.max(0, Ou - 1), window.removeEventListener("pointerup", uU, !0), window.removeEventListener("pointercancel", uU, !0))
                };
                window.addEventListener("pointerup", uU, !0), window.addEventListener("pointercancel", uU, !0)
              }(UU.pointerId), !eU(vU)) return void bU(qU && gU ? gU : vU);
            bU(vU);
            const [iU, sU] = null !== (uU = LU.hudElements[vU]) && void 0 !== uU ? uU : [0, 0], GU = {
              dx: iU,
              dy: sU
            }, PU = {
              skew: {
                x: 0,
                y: 0
              },
              box: oU[vU]
            };
            CU.current = {
              id: vU,
              pointerId: UU.pointerId,
              startX: UU.clientX,
              startY: UU.clientY,
              origin: oU[vU],
              from: GU,
              to: GU,
              moved: !1,
              home: Hu(GU) ? {
                centre: (0, mU.d)(oU[vU]),
                anchor: PU
              } : null,
              away: Hu(GU) ? null : PU,
              anchor: PU,
              ringStyle: null,
              tapPick: qU ? gU : null
            }, UU.currentTarget.setPointerCapture(UU.pointerId)
          },
          onPointerMove: UU => {
            const FU = CU.current;
            if (!FU || FU.pointerId !== UU.pointerId) return;
            const aU = UU.clientX - FU.startX,
              nU = UU.clientY - FU.startY;
            if (!FU.moved && Math.hypot(aU, nU) < 5) return;
            const oU = !FU.moved;
            var WU, KU;
            (FU.moved = !0, oU) && (FU.ringStyle = null !== (WU = null === (KU = tU.current) || void 0 === KU ? void 0 : KU.getAttribute("style")) && void 0 !== WU ? WU : null);
            const LU = (0, mU.E)(AU.width, AU.height, xU);
            if (!FU.home) {
              var eU;
              FU.to = {
                dx: 0,
                dy: 0
              }, uU(FU.id, FU.to);
              const UU = NU(FU.id),
                tU = null !== (eU = iU(FU, UU)) && void 0 !== eU ? eU : {
                  skew: {
                    x: 0,
                    y: 0
                  },
                  box: FU.origin
                },
                aU = (0, mU.d)(FU.origin);
              FU.home = {
                centre: UU ? (0, mU.d)(UU) : {
                  x: aU.x - FU.from.dx * AU.width,
                  y: aU.y - FU.from.dy * AU.height
                },
                anchor: tU
              }
            }
            const bU = FU.home;
            let qU = !1;
            const vU = UU => {
                qU = !1;
                let tU = (0, mU.o)(UU.box, aU / dU, nU / dU, LU);
                const gU = AU.width / 2;
                if (pU && Math.abs((0, mU.d)(FU.origin).x + tU.x - gU) <= 8 / dU) {
                  const uU = gU - (0, mU.d)(FU.origin).x,
                    aU = (0, mU.o)(UU.box, uU, tU.y, LU);
                  qU = Math.abs(aU.x - uU) < .01, qU && (tU = aU)
                }
                const NU = (0, mU.v)(FU.from, tU.x - UU.skew.x, tU.y - UU.skew.y, AU.width, AU.height);
                FU.to = wu(NU), FU.anchor = UU, uU(FU.id, FU.to)
              },
              sU = (0, mU.o)(bU.anchor.box, aU / dU, nU / dU, LU),
              GU = gU.current,
              PU = (0, mU.d)(FU.origin),
              EU = ((0, hU.J)(FU.id) ? 20 : 6) / dU;
            if (Math.abs(PU.x + sU.x - bU.centre.x) <= EU && Math.abs(PU.y + sU.y - bU.centre.y) <= EU) FU.to = {
              dx: 0,
              dy: 0
            }, FU.anchor = bU.anchor, qU = pU && Math.abs(bU.centre.x - AU.width / 2) < 1, uU(FU.id, FU.to);
            else if (FU.away) vU(FU.away);
            else {
              var yU;
              vU(bU.anchor), FU.away = null !== (yU = iU(FU, NU(FU.id))) && void 0 !== yU ? yU : bU.anchor, vU(FU.away)
            }
            null === GU || void 0 === GU || GU.classList.add("Shown"), null === GU || void 0 === GU || GU.classList.toggle("Snapped", qU), (UU => {
              const uU = tU.current;
              if (uU) {
                const {
                  skew: FU,
                  box: tU
                } = UU.anchor;
                uU.style.left = tU.left * dU + "px", uU.style.top = tU.top * dU + "px", uU.style.width = (tU.right - tU.left) * dU + "px", uU.style.height = (tU.bottom - tU.top) * dU + "px", uU.style.translate = `${((UU.to.dx-UU.from.dx)*AU.width+FU.x)*dU}px ${((UU.to.dy-UU.from.dy)*AU.height+FU.y)*dU}px`
              }
            })(FU)
          },
          onPointerUp: UU => {
            sU(UU, !0)
          },
          onPointerCancel: UU => {
            sU(UU, !1)
          }
        }
      }
    }
    var Vu = FU(10912);

    function Du(UU, uU) {
      return Object.keys(UU).filter((UU => UU !== uU)).map((uU => UU[uU]))
    }

    function UF(UU) {
      return UU.map((UU => {
        let {
          id: uU,
          box: FU
        } = UU;
        return `${uU}:${FU.left},${FU.top},${FU.right},${FU.bottom}`
      })).join(";")
    }

    function uF(UU) {
      const uU = [],
        FU = uU => (0, hU.J)(uU) && !UU.documentElement.classList.contains((0, VU.C)(uU));
      for (const nU of UU.querySelectorAll(`[${ZU.f}]`)) {
        const UU = FU(nU.getAttribute(ZU.f)) ? nU.querySelector(".ScaleOnHover") : null,
          tU = (null !== UU && void 0 !== UU ? UU : nU).getBoundingClientRect();
        (tU.width > 0 || tU.height > 0) && uU.push({
          id: nU.getAttribute(ZU.f),
          box: (0, mU.i)(tU)
        })
      }
      const tU = UU => (0, mU.G)(uU.filter((uU => {
          let {
            id: FU
          } = uU;
          return UU(FU)
        })).map((UU => {
          let {
            box: uU
          } = UU;
          return uU
        }))),
        aU = {};
      for (const nU of new Set(uU.map((UU => UU.id)))) aU[nU] = tU((UU => UU === nU));
      for (const [nU, NU] of ZU.t) {
        const UU = tU((UU => NU.has(UU)));
        UU && (aU[nU] = UU)
      }
      const gU = UU.querySelector(".TouchInventoryKeys"),
        pU = gU ? (0, mU.i)(gU.getBoundingClientRect()) : null;
      return {
        boxes: aU,
        pieces: uU,
        pairHome: pU
      }
    }

    function FF(UU, uU, FU) {
      const tU = uU.right - uU.left,
        aU = uU.bottom - uU.top;
      return Iu(UU, "cluster", (uU => {
        const gU = FU => {
            uU(FU);
            const tU = [...UU.querySelectorAll(`[${ZU.f}]:not(.HudPreviewGhost)`)].filter((UU => ZU.d.has(UU.getAttribute(ZU.f)))).map((UU => (0, mU.i)(UU.getBoundingClientRect()))),
              aU = (0, mU.G)(tU);
            return aU ? {
              w: aU.right - aU.left,
              h: aU.bottom - aU.top
            } : null
          },
          pU = UU => !UU || UU.w <= tU && UU.h <= aU,
          nU = gU(1),
          NU = gU(hU.f);
        if (!nU || pU(NU)) return hU.f;
        const dU = (UU, uU, FU) => uU > UU ? 1 + (FU - UU) * (hU.f - 1) / (uU - UU) : hU.f;
        let AU = Math.floor(Math.min(hU.f, dU(nU.w, NU.w, tU), dU(nU.h, NU.h, aU)) / FU + 1e-6) * FU;
        for (; AU > 1 && !pU(gU(AU));) AU = Math.round(100 * (AU - FU)) / 100;
        return Math.max(1, AU)
      }))
    }

    function tF(UU) {
      Su(document, UU, {
        keysAbove: !1
      });
      const uU = parseFloat(getComputedStyle(UU.documentElement).getPropertyValue("--touch-hotbar-ends-spare")),
        FU = Number.isFinite(uU) && uU < 0;
      return Su(document, UU, {
        keysAbove: FU
      }), (0, Vu.d)(UU), FU
    }

    function aF(UU) {
      const uU = UU.querySelector(".TouchInventoryKey.ShopKey");
      return null !== uU && "1" === getComputedStyle(uU).getPropertyValue("--touch-shop-above").trim()
    }

    function gF(UU, uU) {
      let {
        layout: FU,
        orientation: tU,
        viewport: gU,
        replicaKey: pU,
        joystickFixed: nU,
        busy: NU
      } = uU;
      const [dU, AU] = (0, aU.useState)(null), [oU, WU] = (0, aU.useState)({
        boxes: {},
        pieces: []
      }), [KU, xU] = (0, aU.useState)({
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }), [LU, eU] = (0, aU.useState)(!1), [bU, qU] = (0, aU.useState)(!1), [CU, vU] = (0, aU.useState)(!1), iU = (0, aU.useCallback)((UU => {
        qU(UU), UU && vU(!0)
      }), []), sU = FU.hudLayouts[tU].hudSafe;
      (0, aU.useLayoutEffect)((() => {
        const uU = UU.current.contentDocument;
        uU.open(), uU.write("<!DOCTYPE html><html><head></head><body></body></html>"), uU.close(), AU(uU)
      }), [UU]);
      const GU = (0, aU.useCallback)((() => {
          dU && ((0, YU.C)(dU), WU(uF(dU)), xU(function(UU, uU) {
            const FU = ru(UU),
              [tU, aU, gU, pU] = uU ? (0, VU.v)(uU, window.innerWidth, window.innerHeight, FU) : FU;
            return {
              top: tU,
              right: aU,
              bottom: gU,
              left: pU
            }
          }(dU, sU)))
        }), [dU, sU]),
        PU = (0, aU.useCallback)((() => {
          dU && eU(tF(dU))
        }), [dU]),
        hU = (0, aU.useRef)((() => {}));
      return hU.current = () => {
        PU(), NU() || GU()
      }, (0, aU.useLayoutEffect)((() => {
        if (dU) return Ju(document, dU, (() => {
          hU.current()
        }), iU)
      }), [dU, iU]), (0, aU.useLayoutEffect)(PU, [PU, gU]), (0, aU.useLayoutEffect)((() => {
        dU && (Su(document, dU, {
          keysAbove: LU
        }), ju(document, dU, FU, tU, nU), PU(), GU())
      }), [dU, FU, tU, LU, pU, nU, gU, GU, PU]), (0, aU.useEffect)((() => {
        var UU;
        if (!dU) return;
        const uU = new ResizeObserver((() => {
          NU() || GU()
        }));
        for (const FU of dU.querySelectorAll(`[${ZU.f}]`)) uU.observe(FU);
        return null === (UU = dU.fonts) || void 0 === UU || UU.ready.then(GU), () => {
          uU.disconnect()
        }
      }), [dU, GU, NU, pU]), {
        doc: dU,
        boxes: oU.boxes,
        pieces: oU.pieces,
        insets: KU,
        keysAbove: LU,
        ready: bU,
        settled: CU
      }
    }
    const pF = ["Above", "Below", "Left", "Right"];

    function nF(UU, uU, FU, tU, aU) {
      const gU = FU[UU],
        pU = (gU.left + gU.right) / 2,
        nU = (gU.top + gU.bottom) / 2,
        NU = (7.5 * uU.length + 14) / tU,
        dU = 18 / tU,
        AU = {
          Above: {
            left: pU - NU / 2,
            top: gU.top - dU,
            right: pU + NU / 2,
            bottom: gU.top
          },
          Below: {
            left: pU - NU / 2,
            top: gU.bottom,
            right: pU + NU / 2,
            bottom: gU.bottom + dU
          },
          Left: {
            left: gU.left - NU,
            top: nU - dU / 2,
            right: gU.left,
            bottom: nU + dU / 2
          },
          Right: {
            left: gU.right,
            top: nU - dU / 2,
            right: gU.right + NU,
            bottom: nU + dU / 2
          }
        },
        oU = Du(FU, UU),
        WU = {
          left: 0,
          top: 0,
          right: aU.width,
          bottom: aU.height
        };
      return pF[(0, mU.r)(pF.map((UU => AU[UU])), oU, {
        bounds: WU
      })]
    }

    function NF() {
      const [UU, uU] = (0, TU.c)();
      return (0, aU.useMemo)((() => ({
        width: UU,
        height: uU
      })), [UU, uU])
    }

    function dF(UU) {
      var uU;
      const {
        layout: FU,
        orientation: gU,
        selected: pU,
        onSelect: nU,
        onMove: dU,
        canMove: AU,
        actionButtons: oU,
        joystickFixed: WU,
        presence: KU,
        keyNames: LU,
        maxHeight: eU,
        fill: bU = !1,
        apiRef: qU
      } = UU, {
        t: CU
      } = (0, tU.C)(), vU = NF(), sU = (null !== (uU = (0, xU.i)("maxAuraLevel")) && void 0 !== uU ? uU : 0) > 0, GU = FU.hudLayouts[gU], PU = (0, aU.useRef)(null), EU = (0, aU.useRef)(null), yU = (0, aU.useRef)(null), cU = (0, aU.useRef)(null), zU = (0, aU.useRef)(null), JU = (0, aU.useRef)(null), jU = (0, HU.b)(PU).width, QU = bU ? 1 : jU > 0 ? (0, mU.B)(jU, vU.width, vU.height, eU) : 0, rU = (0, aU.useRef)((() => !1)), IU = (0, aU.useCallback)((() => rU.current()), []), kU = `${oU}:${WU}:${sU}`, {
        doc: BU,
        boxes: MU,
        pieces: XU,
        insets: RU,
        keysAbove: fU,
        ready: OU,
        settled: TU
      } = gF(yU, {
        layout: FU,
        orientation: gU,
        viewport: vU,
        replicaKey: kU,
        joystickFixed: WU,
        busy: IU
      }), DU = (0, aU.useCallback)((UU => {
        BU && ju(document, BU, UU, gU, WU)
      }), [BU, gU, WU]), Uu = (0, aU.useCallback)((UU => {
        if (!BU || !TU) return null;
        DU(UU);
        const uU = tF(BU),
          FU = function(UU, uU) {
            let {
              boxes: FU,
              pieces: tU,
              pairHome: aU
            } = UU;
            const gU = tU.find((UU => ZU.q.has(UU.id)));
            if (!gU || !aU) return FU;
            const pU = (0, mU.d)(aU),
              nU = uU(gU.id),
              NU = Xu(gU.box) / nU / 2,
              dU = (gU.box.bottom - gU.box.top) / nU / 2;
            return {
              ...FU,
              inventory: {
                left: pU.x - NU,
                top: pU.y - dU,
                right: pU.x + NU,
                bottom: pU.y + dU
              }
            }
          }(uF(BU), (uU => (0, hU.w)(UU, gU, uU)[2]));
        return {
          boxes: FU,
          keysAbove: uU,
          shopAlone: aF(BU)
        }
      }), [BU, TU, DU, gU]), uu = (0, aU.useRef)(null), Fu = (0, aU.useRef)(null), tu = (0, aU.useRef)(FU);
      tu.current = FU;
      const au = (0, aU.useCallback)((() => {
        null !== uu.current && (cancelAnimationFrame(uu.current), uu.current = null)
      }), []);
      (0, aU.useEffect)((() => au), [FU, au]);
      const gu = (0, aU.useRef)(-1 / 0),
        {
          lockable: pu
        } = UU,
        nu = (0, aU.useCallback)((UU => {
          if (DU(UU), gu.current = performance.now(), !TU || 0 === FU.hudLayouts[gU].hudLocked.length) return;
          const uU = FU;
          au(), uu.current = requestAnimationFrame((() => {
            var FU;
            if (uu.current = null, tu.current !== uU) return;
            const tU = (null === (FU = Fu.current) || void 0 === FU ? void 0 : FU.from) === uU ? Fu.current.measured : Uu(uU);
            tU && (Fu.current = {
              from: uU,
              measured: tU
            }), DU(tU ? fu(uU, UU, gU, vU, Uu, {
              canKeep: pu,
              passes: 1,
              before: tU
            }) : UU)
          }))
        }), [DU, TU, FU, gU, vU, Uu, pu, au]),
        Nu = Yu({
          preview: (UU, uU) => {
            uU ? nu((0, hU.hb)(FU, gU, UU, uU)) : (au(), DU(FU))
          },
          stageRef: EU,
          ringRef: cU,
          centreLineRef: zU,
          snapCentre: FU.hudSnapCentre,
          ready: TU,
          measure: UU => {
            const uU = BU && OU ? uF(BU).boxes[UU] : void 0;
            return uU && (0, mU.k)(uU, vU.width, vU.height) ? uU : null
          },
          k: QU,
          viewport: vU,
          boxes: MU,
          pieces: XU,
          selected: pU,
          insets: RU,
          layout: GU,
          canMove: AU,
          onSelect: nU,
          onMove: (UU, uU, FU) => {
            au(), dU(UU, uU, FU)
          }
        });
      (0, aU.useLayoutEffect)((() => {
        rU.current = Nu.busy
      }), [Nu.busy]);
      const du = (0, aU.useRef)([]),
        Au = (0, aU.useRef)(GU.hudElements);
      (0, aU.useEffect)((() => {
        for (const aU of Object.keys(GU.hudElements)) {
          var UU, uU, FU, tU;
          (null !== (UU = null === (uU = GU.hudElements[aU]) || void 0 === uU ? void 0 : uU[2]) && void 0 !== UU ? UU : 1) > (null !== (FU = null === (tU = Au.current[aU]) || void 0 === tU ? void 0 : tU[2]) && void 0 !== FU ? FU : 1) && AU(aU) && !(0, YU.B)(aU, GU.hudElements[aU]) && du.current.push(...(0, ZU.D)(aU, fU, AU))
        }
        Au.current = GU.hudElements
      }), [GU.hudElements, AU, fU]), (0, aU.useEffect)((() => {
        if (!OU) return;
        const UU = (0, mU.E)(vU.width, vU.height, RU);
        for (const FU of (0, ZU.C)(du.current.splice(0), MU, UU, AU)) {
          const tU = MU[FU];
          if (!tU || Nu.busy() || !(0, mU.k)(tU, vU.width, vU.height)) continue;
          const aU = (0, mU.F)(tU, UU);
          if (0 !== aU.x || 0 !== aU.y) {
            var uU;
            const [UU, tU] = null !== (uU = GU.hudElements[FU]) && void 0 !== uU ? uU : [0, 0];
            dU(FU, UU + aU.x / vU.width, tU + aU.y / vU.height)
          }
        }
      }), [MU, OU]), (0, aU.useImperativeHandle)(qU, (() => ({
        setScale: (UU, uU) => {
          nu((0, hU.hb)(FU, gU, UU, {
            scale: uU
          }))
        },
        setKeyStyle: UU => {
          DU({
            ...FU,
            ...UU
          })
        },
        keepLocks: (UU, uU) => (au(), fu(UU, uU, gU, vU, Uu, {
          canKeep: pu
        })),
        setSafe: UU => {
          const uU = (0, VU.v)(UU, vU.width, vU.height, ru(null !== BU && void 0 !== BU ? BU : document));
          nu((0, hU.kb)(FU, gU, UU)), JU.current && (JU.current.style.inset = uU.map((UU => UU * QU + "px")).join(" "))
        }
      })), [DU, nu, Uu, au, pu, BU, FU, gU, vU, QU]);
      const ou = (0, hU.o)(GU.hudElements),
        Wu = pU ? MU[pU] : void 0,
        Ku = pU ? (0, ZU.z)(pU, oU, CU, LU) : "",
        xu = (0, su.e)(vU.width, vU.height),
        Lu = pU ? (0, wU.g)(pU, XU, GU, xu) : [],
        eu = new Set((0, YU.x)(GU.hudElements)),
        bu = (0, YU.F)(GU, (0, YU.E)(KU.rowIcons)).state,
        Cu = Lu.join(),
        iu = (0, aU.useRef)(UU.onReady);
      iu.current = UU.onReady, (0, aU.useEffect)((() => {
        var UU;
        null === (UU = iu.current) || void 0 === UU || UU.call(iu, TU)
      }), [TU]);
      const Gu = (0, aU.useRef)(UU.onMeasured);
      (0, aU.useLayoutEffect)((() => {
        Gu.current = UU.onMeasured
      }));
      const Pu = (0, aU.useRef)({
          layout: null,
          input: "",
          caps: {}
        }),
        hu = [UF(XU), vU.width, vU.height, RU.top, RU.right, RU.bottom, RU.left, OU, kU].join("|");
      (0, aU.useEffect)((() => {
        const UU = Cu ? Cu.split(",") : [],
          uU = () => {
            var uU;
            null === (uU = Gu.current) || void 0 === uU || uU.call(Gu, MU, UU, Pu.current.caps)
          };
        let FU;
        const tU = () => {
          const UU = tu.current;
          if (!BU || UU === Pu.current.layout && hu === Pu.current.input) return !1;
          const aU = gu.current + 250 - performance.now();
          return UU === Pu.current.layout && (aU > 0 || IU()) ? (FU = setTimeout((() => {
            tU() && uU()
          }), Math.max(aU, 62.5)), !1) : (Pu.current = {
            layout: UU,
            input: hu,
            caps: {
              hotbar: ku(BU, vu),
              cluster: FF(BU, (0, mU.E)(vU.width, vU.height, RU), vu)
            }
          }, !0)
        };
        return tU(), uU(), () => {
          clearTimeout(FU)
        }
      }), [MU, Cu, BU, vU, RU, hu, IU]);
      const Eu = UU => ({
        left: UU.left * QU,
        top: UU.top * QU,
        width: (UU.right - UU.left) * QU,
        height: (UU.bottom - UU.top) * QU
      });
      return (0, iU.jsx)("div", {
        ref: PU,
        className: NU()("HudPreviewBox", {
          Fill: bU
        }),
        style: {
          height: vU.height * QU
        },
        children: (0, iU.jsxs)("div", {
          ref: EU,
          className: "HudPreviewStage",
          style: {
            width: vU.width * QU,
            height: vU.height * QU
          },
          children: [(0, iU.jsx)("iframe", {
            ref: yU,
            className: "HudPreviewFrame",
            title: CU("hudLayout:preview"),
            "aria-hidden": !0,
            tabIndex: -1,
            style: {
              width: vU.width,
              height: vU.height,
              transform: `scale(${QU})`
            }
          }), BU && (0, lU.createPortal)((0, iU.jsx)(qu, {
            presence: KU,
            portraitPhone: xu,
            hidden: ou,
            actionButtons: oU,
            joystickFixed: WU,
            keysAbove: fU,
            auraBar: sU,
            trayState: bu,
            moved: eu
          }), BU.body), (0, iU.jsxs)("div", {
            className: "HudPreviewOverlay",
            ...Nu.handlers,
            children: [(0, iU.jsx)("div", {
              ref: JU,
              className: "HudPreviewSafeZone",
              style: {
                top: RU.top * QU,
                right: RU.right * QU,
                bottom: RU.bottom * QU,
                left: RU.left * QU
              }
            }), XU.map(((UU, uU) => {
              let {
                id: FU,
                box: tU
              } = UU;
              return (0, iU.jsx)("div", {
                className: "HudPreviewHandle",
                style: Eu((0, mU.p)(tU, 40 / QU))
              }, `${FU}:${uU}`)
            })), GU.hudLocked.map((UU => {
              const uU = MU[UU];
              return uU && (0, iU.jsx)("span", {
                className: "HudPreviewLockBadge",
                style: {
                  left: uU.right * QU,
                  top: uU.top * QU
                },
                children: (0, iU.jsx)(SU.c, {
                  name: "lock"
                })
              }, UU)
            })), (0, iU.jsx)("div", {
              ref: zU,
              className: "HudPreviewCentreLine",
              style: {
                left: vU.width / 2 * QU
              }
            }), pU && Wu && (0, iU.jsx)("div", {
              ref: cU,
              className: NU()("HudPreviewRing", {
                Fixed: !AU(pU),
                Overlap: Lu.length > 0
              }),
              style: Eu(Wu),
              children: (0, iU.jsx)("span", {
                className: NU()("HudPreviewRingLabel", nF(pU, Ku, MU, QU, vU)),
                children: Ku
              })
            })]
          })]
        })
      })
    }
    var AF = FU(10926);
    const oF = "hudFullScreen";

    function WF(UU) {
      let {
        onScale: uU,
        onHidden: FU,
        onReset: gU,
        locked: pU,
        lockable: nU,
        onLocked: NU,
        onClose: AU,
        ...oU
      } = UU;
      const {
        t: WU
      } = (0, tU.C)(), KU = (0, aU.useRef)(null);
      (0, OU.v)("popup", KU, AU),
      function(UU) {
        const uU = (0, aU.useRef)(UU);
        uU.current = UU, (0, aU.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [oF]: !0
          }, "");
          let UU = !1;
          const FU = () => {
            UU = !0, uU.current()
          };
          return window.addEventListener("popstate", FU), () => {
            var uU;
            window.removeEventListener("popstate", FU), !UU && null !== (uU = window.history.state) && void 0 !== uU && uU[oF] && window.history.back()
          }
        }), [])
      }(AU), (0, aU.useEffect)((() => {
        function UU(UU) {
          "Escape" === UU.key && (UU.stopPropagation(), AU())
        }
        return window.addEventListener("keydown", UU, !0), () => {
          window.removeEventListener("keydown", UU, !0)
        }
      }), [AU]);
      const {
        selected: xU
      } = oU, LU = (0, aU.useRef)(null), eU = (0, aU.useRef)(null), [bU, qU] = (0, aU.useState)(!1);
      (0, AF.d)(eU, !bU);
      const [CU, vU] = (0, aU.useState)(null), [sU, GU] = (0, aU.useState)([]), [PU, hU] = Cu(), EU = (0, aU.useRef)(oU.selected);
      EU.current = oU.selected;
      const yU = (0, aU.useRef)({}),
        cU = (0, aU.useCallback)((() => {
          const UU = LU.current;
          UU && vU(function(UU, uU, FU) {
            var tU;
            const {
              innerWidth: aU,
              innerHeight: gU
            } = window, pU = UU.offsetWidth, nU = UU.offsetHeight, NU = Math.max(Qu()[0], 6), dU = [];
            for (const WU of [NU, .2 * gU, .5 * gU - nU / 2, .33 * gU])
              for (const UU of [.5, .3, .7]) dU.push({
                left: Math.max(0, Math.min(aU - pU - 6, Math.max(6, aU * UU - pU / 2))),
                top: WU
              });
            const AU = dU.map((UU => ({
                left: UU.left - 6,
                top: UU.top - 6,
                right: UU.left + pU + 6,
                bottom: UU.top + nU + 6
              }))),
              oU = Du(uU, FU);
            return dU[(0, mU.r)(AU, oU, {
              avoid: FU && null !== (tU = uU[FU]) && void 0 !== tU ? tU : null
            })]
          }(UU, yU.current, EU.current))
        }), []),
        zU = (0, aU.useCallback)(((UU, uU, FU) => {
          GU(uU), hU(FU), yU.current = UU, cU()
        }), [cU, hU]);
      return (0, aU.useLayoutEffect)(cU, [oU.selected, cU]), (0, lU.createPortal)((0, iU.jsxs)("div", {
        ref: KU,
        className: "HudFullScreenEditor",
        children: [(0, iU.jsx)(dF, {
          ...oU,
          maxHeight: window.innerHeight,
          fill: !0,
          onMeasured: zU,
          onReady: qU,
          lockable: nU
        }), (0, iU.jsxs)("div", {
          ref: LU,
          className: "HudFullScreenToolbar",
          style: null === CU ? void 0 : {
            left: CU.left,
            top: CU.top,
            transform: "none"
          },
          children: [(0, iU.jsx)("div", {
            ref: eU,
            className: "HudFullScreenControls",
            children: (0, iU.jsx)(iu, {
              selected: xU,
              layout: oU.layout.hudLayouts[oU.orientation],
              actionButtons: oU.actionButtons,
              keyNames: oU.keyNames,
              overlaps: sU,
              scaleCaps: PU,
              onScale: uU,
              onHidden: FU,
              onReset: gU,
              locked: pU,
              lockable: nU,
              onLocked: NU,
              joystickFixed: oU.joystickFixed
            })
          }), (0, iU.jsx)(dU.f, {
            className: "HudFullScreenDone",
            onClick: AU,
            padDefaultFocus: !0,
            children: WU("hudLayout:done")
          })]
        })]
      }), document.body)
    }
    var KF = FU(10931);
    const xF = [{
      colour: FU(3938).e,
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

    function LF(UU) {
      let {
        colour: uU,
        previewApi: FU
      } = UU;
      const {
        t: gU
      } = (0, tU.C)(), [pU, nU] = (0, aU.useState)(null), NU = (0, aU.useRef)(null), dU = (0, aU.useRef)(), AU = (0, aU.useRef)(!1), oU = (0, aU.useCallback)((() => {
        clearTimeout(dU.current), null !== NU.current && ((0, hU.Q)(NU.current), NU.current = null)
      }), []);
      return (0, aU.useEffect)((() => oU), [oU]), (0, iU.jsx)(KF.e, {
        label: gU("hudLayout:keyColour"),
        value: null !== pU && void 0 !== pU ? pU : uU,
        swatches: xF.map((UU => ({
          colour: UU.colour,
          label: gU(`hudLayout:keyColour_${UU.name}`)
        }))),
        customLabel: gU("hudLayout:keyColourCustom"),
        onChange: UU => {
          var uU;
          NU.current = UU, nU(UU), null === (uU = FU.current) || void 0 === uU || uU.setKeyStyle({
            hudKeyColour: UU
          }), clearTimeout(dU.current), dU.current = setTimeout((() => {
            oU(), nU(null)
          }), 250), AU.current || (AU.current = !0, (0, GU.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: "colour"
          }))
        }
      })
    }
    const eF = UU => `${Math.round(100*UU)}%`;

    function bF(UU) {
      let {
        info: uU,
        tuple: FU,
        props: aU
      } = UU;
      const {
        t: gU
      } = (0, tU.C)();
      return (0, iU.jsx)(KU.g, {
        name: gU("hudLayout:size"),
        min: hU.h,
        max: hU.f,
        step: vu,
        initValue: FU[2],
        disabled: aU.locked.has(uU.id),
        selectableMax: aU.scaleCaps[uU.id],
        cappedNote: gU("hudLayout:sizeCapped"),
        format: eF,
        onChange: UU => {
          aU.onScalePreview(uU.id, UU)
        },
        onChangeComplete: UU => {
          aU.onScale(uU.id, UU)
        }
      })
    }

    function qF(UU) {
      const {
        t: uU
      } = (0, tU.C)(), {
        present: FU,
        elements: gU,
        selected: pU,
        onSelect: nU,
        onHidden: dU,
        onReset: AU,
        note: oU,
        actionButtons: WU,
        keyNames: KU,
        sizeBesidePreview: xU,
        locked: LU,
        lockable: eU,
        onLocked: bU
      } = UU, {
        rowIconsOpen: qU,
        onRowIconsOpen: CU
      } = UU, vU = (0, aU.useRef)(null), sU = null !== pU && (qU || !(0, hU.J)(pU));
      return (0, aU.useEffect)((() => {
        var UU;
        const uU = pU ? null === (UU = vU.current) || void 0 === UU ? void 0 : UU.querySelector(`[data-hud-row="${pU}"]`) : null;
        if (!uU) return;
        const FU = uU.closest(".SettingsMenuRight"),
          tU = performance.now();
        let aU = null;
        const gU = () => {
            clearInterval(NU), null === FU || void 0 === FU || FU.removeEventListener("scroll", nU)
          },
          nU = () => {
            Tu() || gU()
          },
          NU = setInterval((() => {
            const UU = performance.now();
            UU - tU > 1500 ? gU() : Tu() ? aU = null : null === aU ? aU = UU : UU - aU >= 150 && (gU(), function(UU) {
              var uU;
              const FU = UU.closest(".SettingsMenuRight"),
                tU = null === (uU = UU.closest(".HudLayoutSettings")) || void 0 === uU ? void 0 : uU.querySelector(".HudLayoutPreviewBox");
              if (!FU || !tU) return;
              const aU = tU.getBoundingClientRect().bottom + 8,
                gU = FU.getBoundingClientRect().bottom - 8,
                pU = UU.getBoundingClientRect();
              pU.top < aU ? FU.scrollBy({
                top: pU.top - aU,
                behavior: "smooth"
              }) : pU.bottom > gU && FU.scrollBy({
                top: Math.min(pU.bottom - gU, pU.top - aU),
                behavior: "smooth"
              })
            }(uU))
          }), 50);
        return null === FU || void 0 === FU || FU.addEventListener("scroll", nU, {
          passive: !0
        }), gU
      }), [pU, sU]), (0, iU.jsx)("div", {
        ref: vU,
        className: "SettingBoxGroup HudElementList",
        children: ZU.m.filter((UU => FU.has(UU.id) && (qU || !(0, hU.J)(UU.id)))).map((FU => {
          const tU = (0, hU.y)(gU, FU.id),
            aU = (0, hU.p)(gU, FU.id),
            vU = FU.id === pU,
            sU = FU.scale && !xU,
            GU = oU(FU.id, vU);
          return (0, iU.jsxs)("div", {
            "data-hud-row": FU.id,
            className: NU()("SettingBox HudElementRow", {
              Open: vU,
              Hidden: aU,
              Child: void 0 !== FU.parent,
              Grandchild: (0, ZU.v)(FU.id).length > 1
            }),
            children: [(0, iU.jsxs)("div", {
              className: "HudElementRowHead",
              children: [(0, iU.jsx)("button", {
                type: "button",
                className: "HudElementRowName",
                "aria-expanded": sU ? vU : void 0,
                onClick: () => {
                  nU(FU.id)
                },
                children: (0, iU.jsxs)("span", {
                  className: "HudElementRowLabel",
                  children: [(0, ZU.z)(FU.id, WU, uU, KU), FU.scale && 1 !== tU[2] && !(vU && sU) && (0, iU.jsxs)(iU.Fragment, {
                    children: [" ", (0, iU.jsx)("span", {
                      className: "HudElementRowSize",
                      children: eF(tU[2])
                    })]
                  }), sU && (0, iU.jsxs)(iU.Fragment, {
                    children: [" ", (0, iU.jsx)("span", {
                      className: "HudElementRowChevron",
                      children: "\u25be"
                    })]
                  })]
                })
              }), (0, iU.jsx)(IU, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: FU.id,
                actionButtons: WU,
                keyNames: KU,
                locked: LU.has(FU.id),
                lockable: eU(FU.id),
                onLocked: bU
              }), "menu" === FU.id && (0, iU.jsx)(kU, {
                className: "HudElementRowIcon",
                open: qU,
                name: (0, ZU.z)(FU.id, WU, uU, KU),
                onToggle: CU
              }), "menu" !== FU.id && (0, iU.jsx)(QU, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: FU.id,
                elements: gU,
                actionButtons: WU,
                keyNames: KU,
                onHidden: dU
              }), (0, iU.jsx)(rU, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                onlyWhenMoved: !0,
                locked: LU.has(FU.id),
                id: FU.id,
                elements: gU,
                actionButtons: WU,
                keyNames: KU,
                onReset: AU
              })]
            }), vU && sU && (0, iU.jsx)(bF, {
              info: FU,
              tuple: tU,
              props: UU
            }), GU && (0, iU.jsx)("div", {
              className: "HudElementNote",
              children: GU
            })]
          }, FU.id)
        }))
      })
    }

    function CF(UU) {
      let {
        preview: uU,
        quick: FU,
        onFullScreen: gU,
        resting: pU,
        onSidePanel: nU
      } = UU;
      const {
        t: NU
      } = (0, tU.C)(), AU = NF(), oU = (0, aU.useRef)(null), {
        width: WU
      } = (0, HU.b)(oU), KU = Math.floor(AU.width * Math.min(1, uU.maxHeight / AU.height)), xU = WU - KU - 12, LU = xU >= 130, eU = WU > 0;
      (0, aU.useEffect)((() => {
        eU && nU(LU)
      }), [eU, LU, nU]);
      const bU = (0, mU.B)(LU ? KU : WU, AU.width, AU.height, uU.maxHeight),
        qU = pU ? (0, iU.jsx)("div", {
          className: "HudPreviewResting",
          style: {
            height: AU.height * bU
          }
        }) : (0, iU.jsx)(dF, {
          ...uU
        }),
        CU = UU => (0, iU.jsxs)(dU.bb, {
          className: "HudLayoutFullScreenButton",
          ariaLabel: NU("hudLayout:fullScreen"),
          analyticsClick: {
            id: "hud_layout.full_screen"
          },
          onClick: gU,
          children: [(0, iU.jsx)(SU.c, {
            name: "expand"
          }), UU && (0, iU.jsx)("span", {
            children: NU("hudLayout:fullScreen")
          })]
        });
      return (0, iU.jsxs)("div", {
        ref: oU,
        className: "SettingBox HudLayoutPreviewBox",
        children: [WU > 0 && LU && (0, iU.jsxs)("div", {
          className: "HudLayoutPreviewRow",
          children: [(0, iU.jsx)("div", {
            style: {
              width: KU
            },
            children: qU
          }), (0, iU.jsx)("div", {
            className: "HudLayoutSidePanel",
            children: (0, iU.jsx)(iu, {
              selected: uU.selected,
              ...FU,
              joystickFixed: uU.joystickFixed,
              extra: CU(!uU.selected || xU >= 278)
            })
          })]
        }), WU > 0 && !LU && (0, iU.jsxs)(iU.Fragment, {
          children: [qU, (0, iU.jsx)("div", {
            className: "HudLayoutCornerButton",
            children: CU(!1)
          })]
        })]
      })
    }
    var vF = FU(5919),
      iF = FU(3930),
      sF = FU(3869);
    const GF = UU => {
      const uU = VU.p * ("sides" === UU ? window.innerWidth : window.innerHeight);
      return Math.min(64, 2 * Math.floor(uU / 2))
    };

    function PF(UU, uU, FU) {
      const [tU, aU, gU, pU] = UU;
      return "sides" === uU ? [tU, FU, gU, FU] : [FU, aU, FU, pU]
    }
    const hF = [null, null, null, null],
      EF = UU => `${UU}px`;

    function yF(UU) {
      let {
        safe: uU,
        onPreview: FU,
        onCommit: gU
      } = UU;
      const {
        t: pU
      } = (0, tU.C)(), nU = (0, VU.v)(null !== uU && void 0 !== uU ? uU : hF, window.innerWidth, window.innerHeight, ru(document).map(Math.round)), NU = (0, aU.useRef)(null !== uU && void 0 !== uU ? uU : hF);
      NU.current = null !== uU && void 0 !== uU ? uU : hF;
      const AU = UU => {
        const uU = Math.min(GF(UU), "sides" === UU ? Math.max(nU[1], nU[3]) : Math.max(nU[0], nU[2]));
        return (0, iU.jsx)(KU.g, {
          name: pU("sides" === UU ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
          min: 0,
          max: GF(UU),
          step: 2,
          initValue: uU,
          format: EF,
          onChange: uU => {
            FU(PF(NU.current, UU, uU))
          },
          onChangeComplete: tU => {
            if (tU === uU) return void FU(NU.current);
            const aU = PF(NU.current, UU, tU);
            NU.current = aU, gU(aU), (0, GU.reportAnalyticsClick)({
              id: "hud_layout.safe_zone",
              value: UU
            })
          }
        })
      };
      return (0, iU.jsxs)("div", {
        className: "SettingBoxGroup HudSafeZone",
        children: [(0, iU.jsxs)("div", {
          className: "SettingBox HudSafeZoneHeader",
          children: [(0, iU.jsx)("div", {
            children: pU("hudLayout:safeZone")
          }), (0, iU.jsx)(dU.bb, {
            active: null === uU,
            pressed: null === uU,
            onClick: () => {
              gU(null)
            },
            children: pU("hudLayout:safeZoneAuto")
          })]
        }), AU("sides"), AU("ends")]
      })
    }
    const cF = {
      cluster: "hudLayout:clusterNote",
      inventory: "hudLayout:inventoryNote",
      menu: "hudLayout:menuNote",
      arrows: "hudLayout:arrowsNote",
      sprint: "hudLayout:sprintNote",
      effects: "hudLayout:effectsNote",
      zoom: "hudLayout:zoomNote",
      drop: "hudLayout:dropNote"
    };

    function zF() {
      const {
        t: UU
      } = (0, tU.C)(), uU = (0, hU.db)(), {
        clientEscMenuOptions: FU
      } = (0, AU.m)(["clientEscMenuOptions"]), gU = (0, EU.h)(), pU = uU.hudLayouts[gU], [nU, NU] = (0, aU.useState)(null), {
        rowIconsOpen: oU,
        onRowIconsOpen: WU,
        select: xU
      } = function(UU, uU) {
        const [FU, tU] = (0, aU.useState)((() => hU.B.some((uU => void 0 !== UU.hudElements[uU] || UU.hudLocked.includes(uU))))), gU = (0, aU.useCallback)((UU => {
          uU(UU), (0, hU.J)(UU) && tU(!0)
        }), [uU]);
        return {
          rowIconsOpen: FU,
          onRowIconsOpen: tU,
          select: gU
        }
      }(pU, NU), [LU, eU] = (0, aU.useState)([]), [bU, qU] = (0, aU.useState)(null), [CU, vU] = Cu(), sU = (0, aU.useCallback)(((UU, uU, FU) => {
        eU(uU), vU(FU);
        const tU = Object.keys(UU);
        qU((UU => (null === UU || void 0 === UU ? void 0 : UU.size) === tU.length && tU.every((uU => UU.has(uU))) ? UU : new Set(tU)))
      }), [vU]), {
        gameState: PU
      } = (0, AU.m)(["gameState"]), yU = (0, iF.i)(), zU = (0, sF.r)(), [JU] = (0, aU.useState)((() => {
        var UU, uU, FU, tU;
        return "inGame" === PU ? (0, uu.D)(document, yU, {
          rightOfCamera: null !== (UU = null === (uU = zU.rightOfCamera) || void 0 === uU ? void 0 : uU.icon) && void 0 !== UU ? UU : null,
          leftEnd: null !== (FU = null === (tU = zU.leftEnd) || void 0 === tU ? void 0 : tU.icon) && void 0 !== FU ? FU : null
        }) : uu.d
      })), SU = (0, aU.useRef)(null), jU = (0, aU.useRef)(null), QU = function(UU) {
        const [uU, FU] = (0, aU.useState)((() => .4 * window.innerHeight));
        return (0, aU.useLayoutEffect)((() => {
          var uU;
          const tU = null === (uU = UU.current) || void 0 === uU ? void 0 : uU.closest(".SettingsMenuRight");
          if (!tU) return;
          const aU = () => {
            const UU = tU.clientHeight < JF ? .4 : .5;
            FU(Math.max(80, tU.clientHeight * UU - 24))
          };
          aU();
          const gU = new ResizeObserver(aU);
          return gU.observe(tU), () => {
            gU.disconnect()
          }
        }), [UU]), uU
      }(jU), rU = (0, vF.o)(FU.joystickMode), IU = FU.touchActionButtons, kU = (0, aU.useMemo)((() => (0, uu.A)(JU, IU)), [JU, IU]), BU = (0, aU.useMemo)((() => new Set((0, uu.z)(JU, IU).map((UU => uu.h[UU])))), [JU, IU]);
      (0, aU.useEffect)((() => {
        (0, GU.reportAnalyticsClick)({
          id: "hud_layout.open"
        })
      }), []);
      const [MU, XU] = (0, aU.useState)(!1), [lU, OU] = (0, aU.useState)(!1), TU = (0, aU.useRef)(null);
      (0, AF.d)(TU, !lU);
      const [HU, mU] = (0, aU.useState)(!1), wU = (0, aU.useCallback)((() => {
        mU(!1)
      }), []), VU = (0, aU.useMemo)((() => new Set(pU.hudLocked)), [pU.hudLocked]), DU = UU => {
        var uU, FU;
        const tU = (0, hU.l)(),
          aU = UU(tU);
        (0, hU.Y)(null !== (uU = null === (FU = SU.current) || void 0 === FU ? void 0 : FU.keepLocks(tU, aU)) && void 0 !== uU ? uU : aU)
      }, Uu = (UU, uU) => {
        DU((FU => (0, hU.hb)(FU, gU, UU, uU)))
      }, Fu = (UU, uU, FU) => {
        Uu(UU, {
          dx: uU,
          dy: FU
        }), (0, GU.reportAnalyticsClick)({
          id: "hud_layout.edit",
          value: `move:${UU}`
        })
      }, tu = (UU, uU) => {
        DU((FU => (0, hU.jb)(FU, gU, UU, uU)))
      }, au = UU => {
        const uU = ZU.i[UU];
        return (uU.move || uU.scale) && ("joystick" !== UU || rU) && !(0, YU.B)(UU, pU.hudElements[UU])
      }, gu = UU => ZU.i[UU].move && ("joystick" !== UU || rU) && !VU.has(UU), pu = new Set(ZU.m.map((UU => UU.id)).filter((UU => {
        const uU = (0, hU.J)(UU) && !JU.rowIcons.includes(UU) || hU.r[UU].hiddenByDefault && !(0, uu.v)(JU, UU);
        return null === bU || bU.has(UU) || (0, hU.p)(pU.hudElements, UU) && !uU
      }))), nu = {
        present: pu,
        actionButtons: IU,
        keyNames: kU,
        scaleCaps: CU,
        sizeBesidePreview: MU,
        elements: pU.hudElements,
        selected: nU,
        onSelect: xU,
        rowIconsOpen: oU,
        onRowIconsOpen: WU,
        onScalePreview: (UU, uU) => {
          var FU;
          null === (FU = SU.current) || void 0 === FU || FU.setScale(UU, uU)
        },
        onScale: (UU, uU) => {
          Uu(UU, {
            scale: uU
          }), (0, GU.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `size:${UU}`
          })
        },
        onHidden: (UU, uU) => {
          Uu(UU, {
            hidden: uU
          }), (0, GU.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `${uU?"hide":"show"}:${UU}`
          })
        },
        onReset: UU => {
          Uu(UU, hU.b)
        },
        locked: VU,
        lockable: au,
        onLocked: tu,
        note: (uU, FU) => {
          const tU = FU && LU.length > 0 ? UU("hudLayout:overlapsNote", {
            names: (0, ZU.y)(LU, IU, UU, kU)
          }) : null;
          if (FU && RU(uU, rU)) return (0, iU.jsxs)(iU.Fragment, {
            children: [tU && (0, iU.jsx)("span", {
              children: tU
            }), (0, iU.jsx)("span", {
              children: UU("hudLayout:floatingJoystickNote")
            }), !MU && (0, iU.jsx)(fU, {})]
          });
          if (tU) return tU;
          const aU = FU && VU.has(uU) ? UU("hudLayout:lockedNote") : null,
            gU = FU && BU.has(uU) ? UU("hudLayout:contextSlotNote") : null;
          if (aU || gU) return (0, iU.jsxs)(iU.Fragment, {
            children: [aU && (0, iU.jsx)("span", {
              children: aU
            }), gU && (0, iU.jsx)("span", {
              children: gU
            })]
          });
          if (FU && (0, YU.B)(uU, pU.hudElements[uU]) && gu(uU)) return UU("hudLayout:rowIconNote");
          const nU = cF[uU];
          return FU && nU ? UU(nU) : (0, ZU.A)(uU) && (0, hU.p)(pU.hudElements, uU) ? UU("hudLayout:inventoryHiddenNote", {
            name: (0, ZU.z)(uU, IU, UU, kU)
          }) : null
        }
      };
      return (0, iU.jsxs)("div", {
        ref: jU,
        className: "HudLayoutSettings",
        children: [(0, iU.jsxs)("div", {
          ref: TU,
          className: "HudLayoutBody",
          children: [(0, iU.jsx)("div", {
            className: "HudLayoutOrientation",
            children: UU("landscape" === gU ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
          }), (0, iU.jsx)(CF, {
            preview: {
              layout: uU,
              orientation: gU,
              selected: nU,
              onSelect: xU,
              onMove: Fu,
              canMove: gu,
              actionButtons: IU,
              joystickFixed: rU,
              presence: JU,
              keyNames: kU,
              maxHeight: QU,
              apiRef: SU,
              onMeasured: sU,
              onReady: OU,
              lockable: au
            },
            quick: {
              layout: pU,
              actionButtons: IU,
              keyNames: kU,
              scaleCaps: CU,
              overlaps: LU,
              onScale: nu.onScale,
              onHidden: nu.onHidden,
              onReset: nu.onReset,
              locked: VU,
              lockable: au,
              onLocked: tu
            },
            onFullScreen: () => {
              mU(!0)
            },
            resting: HU,
            onSidePanel: XU
          }), HU && (0, iU.jsx)(WF, {
            layout: uU,
            orientation: gU,
            selected: nU,
            onSelect: xU,
            onMove: Fu,
            canMove: gu,
            actionButtons: IU,
            joystickFixed: rU,
            presence: JU,
            keyNames: kU,
            onScale: nu.onScale,
            onHidden: nu.onHidden,
            onReset: nu.onReset,
            locked: VU,
            lockable: au,
            onLocked: tu,
            apiRef: SU,
            onClose: wU
          }), (0, iU.jsx)(yF, {
            safe: pU.hudSafe,
            onCommit: UU => {
              DU((uU => (0, hU.kb)(uU, gU, UU)))
            },
            onPreview: UU => {
              var uU;
              null === (uU = SU.current) || void 0 === uU || uU.setSafe(UU)
            }
          }), (0, iU.jsx)(KU.c, {
            label: UU("hudLayout:snapCentre"),
            checked: uU.hudSnapCentre,
            onClick: UU => {
              (0, hU.W)(UU)
            },
            circleInfoText: UU("hudLayout:snapCentreInfo")
          }), (0, iU.jsx)(qF, {
            ...nu
          }), (0, iU.jsx)(KU.d, {
            label: UU("hudLayout:shape"),
            options: hU.D.map((uU => ({
              value: uU,
              label: UU(`hudLayout:shape_${uU}`)
            }))),
            value: uU.hudShape,
            onChange: UU => {
              DU((uU => ({
                ...uU,
                hudShape: UU
              }))), (0, GU.reportAnalyticsClick)({
                id: "hud_layout.shape",
                value: UU
              })
            }
          }), (0, iU.jsx)(KU.g, {
            name: UU("hudLayout:opacity"),
            min: hU.c,
            max: 1,
            step: .05,
            initValue: uU.hudKeyOpacity,
            format: UU => `${Math.round(100*UU)}%`,
            circleInfoText: UU("hudLayout:opacityInfo"),
            onChange: UU => {
              var uU;
              null === (uU = SU.current) || void 0 === uU || uU.setKeyStyle({
                hudKeyOpacity: UU
              })
            },
            onChangeComplete: UU => {
              (0, hU.S)(UU), (0, GU.reportAnalyticsClick)({
                id: "hud_layout.edit",
                value: "opacity"
              })
            }
          }), (0, iU.jsx)(LF, {
            colour: uU.hudKeyColour,
            previewApi: SU
          })]
        }), (0, iU.jsx)(dU.W, {
          className: "HudLayoutResetAll",
          analyticsClick: {
            id: "hud_layout.reset_all"
          },
          onClick: () => {
            !async function() {
              const UU = cU.NotificationProvider.showPromptPopup({
                title: "hudLayout:resetAllTitle",
                subtitle: "hudLayout:resetAllSubtitle",
                confirmText: "hudLayout:resetAllConfirm",
                cancelText: "general:cancel",
                destructive: !0
              });
              !0 === await UU.getResult() && (0, hU.L)()
            }()
          },
          children: UU("hudLayout:resetAll")
        })]
      })
    }
    const JF = 350;
    const SF = [function() {
      const {
        t: UU
      } = (0, tU.C)(), [uU, FU] = (0, aU.useState)(!1), gU = (0, aU.useRef)(null);
      return (0, aU.useEffect)((() => {
        var UU;
        uU && (null === (UU = gU.current) || void 0 === UU || UU.scrollIntoView({
          block: "start",
          behavior: "smooth"
        }))
      }), [uU]), (0, iU.jsxs)("div", {
        className: "HudLayoutSection",
        children: [(0, iU.jsx)(zU.b, {
          ref: gU,
          icon: "arrows-up-down-left-right",
          title: UU("hudLayout:title"),
          sub: UU("hudLayout:entrySub"),
          expanded: uU,
          onClick: () => {
            FU(!uU)
          }
        }), uU && (0, iU.jsx)(zF, {})]
      })
    }, function() {
      const {
        t: UU
      } = (0, tU.C)(), {
        gameState: uU
      } = (0, AU.m)(["gameState"]), FU = (0, PU.l)((0, xU.i)("runningSpeed"), (0, xU.i)("walkingSpeed")), aU = !(0, hU.p)((0, EU.e)().hudElements, "sprint");
      return "inGame" !== uU || FU ? (0, iU.jsx)(KU.c, {
        label: UU("touchSettings:sprintKey"),
        checked: aU,
        onClick: UU => {
          (0, hU.M)("sprint", !UU), (0, GU.reportAnalyticsClick)({
            id: "touch_settings.sprint_key",
            value: UU ? "show" : "hide"
          })
        },
        circleInfoText: UU("touchSettings:sprintKeyInfo")
      }) : null
    }, function() {
      const {
        t: UU
      } = (0, tU.C)(), {
        joystickMode: uU,
        touchSpeedCurve: FU,
        autorun: aU,
        jumpLock: gU,
        touchEdgeGuard: pU
      } = (0, AU.m)(["clientEscMenuOptions"]).clientEscMenuOptions;
      return (0, iU.jsxs)(iU.Fragment, {
        children: [(0, iU.jsx)(KU.d, {
          label: UU("settingsMenu:joystick"),
          options: vU.Kb.map((uU => ({
            value: uU,
            label: UU(sU[uU])
          }))),
          value: uU,
          onChange: UU => {
            AU.d.setClientEscMenuOptions({
              joystickMode: UU
            })
          },
          circleInfoText: UU("settingsMenu:joystickInfo")
        }), (0, iU.jsx)(KU.c, {
          label: UU("settingsMenu:preciseWalking"),
          checked: FU,
          onClick: UU => {
            AU.d.setClientEscMenuOptions({
              touchSpeedCurve: UU
            })
          },
          circleInfoText: UU("settingsMenu:preciseWalkingInfo")
        }), (0, iU.jsx)(KU.c, {
          label: UU("settingsMenu:autoRun"),
          checked: aU,
          onClick: UU => {
            AU.d.setClientEscMenuOptions({
              autorun: UU
            })
          },
          circleInfoText: UU("settingsMenu:autoRunInfo")
        }), (0, iU.jsx)(KU.c, {
          label: UU("settingsMenu:jumpLock"),
          checked: gU,
          onClick: UU => {
            AU.d.setClientEscMenuOptions({
              jumpLock: UU
            })
          },
          circleInfoText: UU("settingsMenu:jumpLockInfo")
        }), (0, iU.jsx)(KU.c, {
          label: UU("touchSettings:stopAtEdges"),
          checked: pU,
          onClick: UU => {
            AU.d.setClientEscMenuOptions({
              touchEdgeGuard: UU
            })
          },
          circleInfoText: UU("touchSettings:stopAtEdgesInfo")
        })]
      })
    }, function() {
      return (0, iU.jsx)(CU.e, {})
    }, function() {
      const {
        t: UU
      } = (0, tU.C)(), {
        clientEscMenuOptions: uU
      } = (0, AU.m)(["clientEscMenuOptions"]);
      return (0, yU.d)() ? (0, iU.jsx)(KU.c, {
        label: UU("settingsMenu:vibration"),
        checked: uU.vibration,
        onClick: UU => {
          AU.d.setClientEscMenuOptions({
            vibration: UU
          })
        },
        circleInfoText: UU("settingsMenu:vibrationInfo")
      }) : null
    }];

    function ZF() {
      return (0, iU.jsx)(iU.Fragment, {
        children: SF.map(((UU, uU) => (0, iU.jsx)(UU, {}, uU)))
      })
    }
    var jF = FU(10792),
      QF = FU(10785),
      rF = FU(2075);

    function IF() {
      const {
        t: UU
      } = (0, tU.C)(), uU = (0, jF.q)(), FU = QF.d.filter((UU => void 0 !== uU[UU])).length;
      return (0, iU.jsx)("div", {
        className: "ControlsContainer QuickChatPhrasesSection",
        children: (0, iU.jsxs)(XF, {
          title: UU("quickChat:settingsTitle"),
          defaultOpen: !1,
          children: [QF.d.map(((UU, FU) => (0, iU.jsx)(kF, {
            phraseKey: UU,
            number: FU + 1,
            custom: uU[UU]
          }, UU))), FU > 1 && (0, iU.jsx)(dU.W, {
            className: "QuickChatPhrasesResetAll",
            onClick: jF.h,
            children: UU("quickChat:resetAll")
          })]
        })
      })
    }

    function kF(UU) {
      let {
        phraseKey: uU,
        number: FU,
        custom: gU
      } = UU;
      const {
        t: pU
      } = (0, tU.C)(), nU = pU(uU), NU = null !== gU && void 0 !== gU ? gU : nU, AU = (0, aU.useRef)(null);
      return (0, aU.useEffect)((() => {
        const UU = AU.current;
        return () => {
          var FU;
          UU && (null !== (FU = (0, jF.d)()[uU]) && void 0 !== FU ? FU : nU) === NU && (0, jF.m)(uU, UU.value, nU)
        }
      }), [uU, nU, NU]), (0, iU.jsxs)("div", {
        className: "ControlRow QuickChatPhraseRow",
        children: [(0, iU.jsx)(rF.c, {
          domRef: AU,
          className: "QuickChatPhraseInput",
          defaultValue: NU,
          maxLength: Uu.id,
          ariaLabel: pU("quickChat:phraseNumber", {
            number: FU
          }),
          onEnter: () => {
            var UU;
            null === (UU = AU.current) || void 0 === UU || UU.blur()
          },
          onBlur: () => {
            var UU;
            const FU = AU.current;
            FU && ((0, jF.m)(uU, FU.value, nU), FU.value = null !== (UU = (0, jF.d)()[uU]) && void 0 !== UU ? UU : nU)
          }
        }, NU), (0, iU.jsx)(dU.bb, {
          className: "QuickChatPhraseReset",
          disabled: void 0 === gU,
          ariaLabel: pU("quickChat:resetPhrase", {
            number: FU
          }),
          onClick: () => {
            (0, jF.k)(uU)
          },
          children: (0, iU.jsx)(SU.c, {
            name: "rotate-left"
          })
        })]
      })
    }
    var BF = FU(5843);

    function MF() {
      const {
        t: UU
      } = (0, tU.C)(), {
        isTouchScreen: uU,
        clientEscMenuOptions: FU,
        gameState: pU
      } = (0, AU.m)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), nU = (0, xU.i)("ezBridging"), NU = (0, xU.i)("ezTowering"), eU = "inGame" !== pU || !0 === nU, bU = (0, LU.h)(), CU = null !== bU && ("inGame" !== pU || !0 === NU), [, vU] = (0, aU.useReducer)((UU => UU + 1), 0), sU = (0, qU.f)(), [GU, PU] = (0, aU.useState)(BF.d);
      return (0, iU.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [sU && (0, iU.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, iU.jsx)("div", {
            children: UU("controller:settingsControlsNote")
          }), (0, iU.jsx)(dU.bb, {
            onClick: () => {
              AU.d.set({
                openSettingsCategory: "controller"
              })
            },
            children: UU("controller:settingsOpenController")
          })]
        }), (0, oU.isTouchscreen)() && !(0, oU.isMobile)() ? (0, iU.jsx)(iU.Fragment, {
          children: (0, iU.jsx)(KU.c, {
            label: UU("settingsMenu:useTouchControls"),
            checked: GU,
            onClick: UU => {
              (0, BF.c)(UU), PU(UU)
            }
          })
        }) : null, uU && (0, iU.jsx)(ZF, {}), (uU || sU) && (0, iU.jsx)(IF, {}), eU && (0, iU.jsx)(KU.c, {
          label: UU("settingsMenu:ezBridging"),
          checked: FU.ezBridging,
          onClick: UU => {
            AU.d.setClientEscMenuOptions({
              ezBridging: UU
            })
          },
          circleInfoText: UU("settingsMenu:ezBridgingInfo")
        }), CU && (0, iU.jsx)(KU.c, {
          label: UU("settingsMenu:ezTowering"),
          checked: FU.ezTowering,
          onClick: UU => {
            AU.d.setClientEscMenuOptions({
              ezTowering: UU
            })
          },
          circleInfoText: UU("jump" === bU ? "ezTowering:jumpInfo" : "settingsMenu:ezToweringInfo")
        }), (0, iU.jsx)(KU.c, {
          label: UU("settingsMenu:crouchToggle"),
          checked: FU.crouchIsToggle,
          onClick: UU => {
            AU.d.setClientEscMenuOptions({
              crouchIsToggle: UU
            })
          },
          circleInfoText: UU("settingsMenu:crouchToggleInfo")
        }), (0, iU.jsx)(KU.c, {
          label: UU("settingsMenu:hideUiToggle"),
          checked: FU.hideUiIsToggle,
          onClick: UU => {
            AU.d.setClientEscMenuOptions({
              hideUiIsToggle: UU
            })
          },
          circleInfoText: UU("settingsMenu:hideUiToggleInfo")
        }), "mouseOnly" !== (0, WU.d)() && (0, iU.jsx)(KU.g, {
          name: UU("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: FU.touchscreenSensitivity,
          onChange: UU => {
            AU.d.setClientEscMenuOptions({
              touchscreenSensitivity: UU
            })
          }
        }), !(0, oU.isMobile)() && (0, iU.jsx)(KU.g, {
          name: UU("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: FU.mouseSensitivity,
          onChange: UU => {
            AU.d.setClientEscMenuOptions({
              mouseSensitivity: UU
            })
          }
        }), !(0, oU.isMobile)() && (0, iU.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, iU.jsx)("div", {
            className: "SliderText",
            children: UU("settingsMenu:keyBindings")
          }), gU.d.map((uU => (0, iU.jsx)(XF, {
            title: UU(uU.name.translationKey, uU.name.params),
            defaultOpen: gU.e.has(uU.id),
            children: uU.actions.map((UU => (0, iU.jsx)(RF, {
              noaAction: UU,
              forceUpdate: vU,
              clashesWith: uU.clashesWith,
              showPadGlyph: sU
            }, UU)))
          }, uU.name.translationKey))), (0, iU.jsx)(dU.W, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, gU.A)(), vU()
            },
            children: UU("controls:resetBindings")
          })]
        })]
      })
    }

    function XF(UU) {
      let {
        title: uU,
        defaultOpen: FU,
        children: tU
      } = UU;
      const [gU, pU] = (0, aU.useState)(FU);
      return (0, iU.jsxs)("div", {
        className: NU()("ControlsSection", {
          Collapsed: !gU
        }),
        children: [(0, iU.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            pU(!gU)
          },
          children: [(0, iU.jsx)("div", {
            className: "ControlsSectionTitle",
            children: uU
          }), (0, iU.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), gU && (0, iU.jsx)("div", {
          className: "ControlsSectionRows",
          children: tU
        })]
      })
    }

    function RF(UU) {
      let {
        noaAction: uU,
        forceUpdate: FU,
        clashesWith: nU,
        showPadGlyph: AU
      } = UU;
      const {
        t: oU
      } = (0, tU.C)(), WU = (0, bU.e)(uU), [KU, xU] = (0, aU.useState)(!1), [LU, qU] = (0, aU.useState)("controls:clickToEnterNewBinding"), [CU, vU] = (0, aU.useState)(null), [sU, GU] = (0, aU.useState)(null), PU = (0, aU.useRef)(null);
      (0, aU.useEffect)((() => {
        KU && PU.current && PU.current.focus()
      }), [KU]);
      const hU = gU.s[uU].filter((UU => pU.j[UU]));
      let EU = null;
      const yU = [],
        cU = nU.flatMap((UU => {
          var uU, FU;
          return null !== (uU = null === (FU = gU.d.find((uU => uU.id === UU))) || void 0 === FU ? void 0 : FU.actions) && void 0 !== uU ? uU : []
        }));
      for (const tU of cU) {
        if (tU === uU) continue;
        const UU = gU.s[tU];
        for (const uU of UU) hU.includes(uU) && yU.push(oU(gU.u[tU].translationKey, gU.u[tU].params))
      }
      yU.length > 0 && (EU = oU("controls:sharedBindingsWarning") + " ", EU += yU.join(", "));
      const zU = () => {
          xU(!1), vU(null), qU("controls:clickToEnterNewBinding"), GU(null)
        },
        JU = () => "BindingInput_" + uU;
      return (0, iU.jsxs)("div", {
        className: NU()("ControlRow", {
          WarningBorder: null !== EU
        }),
        children: [(0, iU.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, iU.jsxs)("div", {
            className: "ControlName",
            children: [oU(gU.u[uU].translationKey, gU.u[uU].params), AU && WU && (0, iU.jsx)(eU.c, {
              glyph: WU,
              className: "ControlPadGlyph"
            })]
          }), (0, iU.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, iU.jsxs)("div", {
              className: "ControlBindingsList",
              children: [hU.map((UU => (0, iU.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, iU.jsx)("div", {
                  children: (0, gU.j)(UU)
                }), (0, iU.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const tU = (0, gU.x)(uU, UU);
                    tU.isError() ? GU(tU.asError().message) : GU(null), FU()
                  },
                  children: "\xd7"
                })]
              }, UU))), !KU && (0, iU.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                onClick: () => {
                  xU(!0), GU(null)
                },
                children: (0, iU.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), KU && (0, iU.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, iU.jsxs)("div", {
                className: "InputContainer",
                children: [(0, iU.jsx)("div", {
                  className: "InputOverlay",
                  children: CU ? (0, gU.j)(CU) : (0, iU.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: oU(LU)
                  })
                }), (0, iU.jsx)("input", {
                  ref: PU,
                  id: JU(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: UU => {
                    if ("Escape" === UU.code) return zU(), UU.preventDefault(), void UU.stopPropagation();
                    const uU = UU.code;
                    pU.d.includes(uU) ? (GU(null), vU(uU)) : (GU("controls:keyIsReserved"), vU(null)), UU.preventDefault(), UU.stopPropagation()
                  },
                  onMouseDown: UU => {
                    const uU = "Mouse" + (UU.button + 1);
                    document.activeElement && document.activeElement.id === JU() ? pU.d.includes(uU) ? (GU(null), vU(uU)) : (GU("controls:keyIsReserved"), vU(null)) : qU("controls:enterNewBinding"), UU.stopPropagation()
                  },
                  onBlur: () => {
                    qU("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, iU.jsx)(dU.f, {
                onPointerDown: UU => {
                  UU.preventDefault()
                },
                onClick: () => {
                  (0, gU.c)(uU, CU), FU(), zU()
                },
                className: "ControlBindingAddButton",
                disabled: null === CU,
                children: oU("general:add")
              }), (0, iU.jsx)("div", {
                className: "ControlBindingAddCancel",
                onClick: () => {
                  zU()
                },
                children: "\xd7"
              })]
            }), sU && (0, iU.jsx)("div", {
              className: "ControlBindingError",
              children: oU(sU)
            })]
          })]
        }), EU && (0, iU.jsx)("div", {
          className: "ControlRowWarning",
          children: EU
        })]
      })
    }
  },
  10882: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => pU
    });
    var tU = FU(55),
      aU = FU(1712),
      gU = FU(1548);
    const pU = (0, tU.forwardRef)((function(UU, uU) {
      let {
        icon: FU,
        title: tU,
        sub: pU,
        expanded: nU,
        onClick: NU
      } = UU;
      return (0, gU.jsxs)("button", {
        ref: uU,
        type: "button",
        className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
        "aria-expanded": nU,
        onClick: NU,
        children: [(0, gU.jsx)(aU.c, {
          name: FU,
          className: "FeaturedSettingsEntryIcon"
        }), (0, gU.jsxs)("span", {
          className: "FeaturedSettingsEntryText",
          children: [(0, gU.jsx)("span", {
            className: "FeaturedSettingsEntryTitle",
            children: tU
          }), (0, gU.jsx)("span", {
            className: "FeaturedSettingsEntrySub",
            children: pU
          })]
        }), (0, gU.jsx)("span", {
          className: "FeaturedSettingsEntryChevron",
          children: "\u25be"
        })]
      })
    }))
  },
  10931: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => pU
    });
    var tU = FU(1331),
      aU = FU.n(tU),
      gU = FU(1548);

    function pU(UU) {
      let {
        label: uU,
        value: FU,
        swatches: tU,
        customLabel: pU,
        onChange: nU
      } = UU;
      const NU = !tU.some((UU => UU.colour === FU));
      return (0, gU.jsxs)("div", {
        className: "SettingBox SettingsColourRow",
        children: [(0, gU.jsx)("div", {
          className: "SliderText",
          children: uU
        }), (0, gU.jsxs)("div", {
          className: "SettingsSwatches",
          role: "radiogroup",
          "aria-label": uU,
          children: [tU.map((UU => (0, gU.jsx)("button", {
            type: "button",
            role: "radio",
            "aria-checked": UU.colour === FU,
            "aria-label": UU.label,
            "data-pad-focusable": !0,
            className: aU()("SettingsSwatch", {
              Selected: UU.colour === FU
            }),
            style: {
              background: UU.colour
            },
            onClick: () => {
              nU(UU.colour)
            }
          }, UU.colour))), (0, gU.jsx)("label", {
            className: aU()("SettingsSwatch SettingsSwatchCustom", {
              Selected: NU
            }),
            style: NU ? {
              background: FU
            } : void 0,
            title: pU,
            "data-pad-focusable": !0,
            children: (0, gU.jsx)("input", {
              type: "color",
              "aria-label": pU,
              value: FU,
              onChange: UU => {
                nU(UU.target.value)
              }
            })
          })]
        })]
      })
    }
  },
  10926: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => aU
    });
    var tU = FU(55);

    function aU(UU, uU) {
      (0, tU.useEffect)((() => {
        var FU;
        null === (FU = UU.current) || void 0 === FU || FU.toggleAttribute("inert", uU)
      }), [UU, uU])
    }
  },
  10683: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => bU,
      d: () => eU,
      g: () => AU,
      k: () => qU,
      l: () => CU,
      p: () => WU
    });
    var tU = FU(2060),
      aU = FU(2163);
    const gU = UU => UU >= 56320 && UU <= 57343,
      pU = UU => UU >= 55296 && UU <= 56319,
      nU = (UU, uU) => uU >= 2 && gU(UU.charCodeAt(uU - 1)) && pU(UU.charCodeAt(uU - 2)) ? uU - 2 : Math.max(0, uU - 1),
      NU = (UU, uU) => {
        let FU;
        var tU, aU;
        return FU = UU.start !== UU.end ? uU < 0 ? UU.start : UU.end : uU < 0 ? nU(UU.value, UU.start) : (tU = UU.value, (aU = UU.start) + 1 < tU.length && pU(tU.charCodeAt(aU)) && gU(tU.charCodeAt(aU + 1)) ? aU + 2 : Math.min(tU.length, aU + 1)), {
          value: UU.value,
          start: FU,
          end: FU
        }
      },
      dU = ["text", "search", "url", "email", "tel", "password", "number"],
      AU = UU => !(!(0, aU.e)(UU) || UU.isContentEditable || UU.hasAttribute("data-pad-no-osk")) && (UU instanceof HTMLTextAreaElement || UU instanceof HTMLInputElement && dU.includes(UU.type)),
      oU = UU => null !== UU.selectionStart,
      WU = UU => {
        var uU, FU;
        const {
          value: tU
        } = UU;
        return {
          value: tU,
          start: null !== (uU = UU.selectionStart) && void 0 !== uU ? uU : tU.length,
          end: null !== (FU = UU.selectionEnd) && void 0 !== FU ? FU : tU.length
        }
      },
      KU = (UU, uU, FU) => {
        if (UU.readOnly) return;
        const aU = UU instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(aU, "value").set.call(UU, uU.value), oU(UU) && UU.setSelectionRange(uU.start, uU.end), (0, tU.f)(UU, new InputEvent("input", {
          bubbles: !0,
          inputType: FU
        }))
      };
    let xU = !1;
    const LU = (UU, uU) => !!document.execCommand(UU, !1, uU) || (xU || (xU = !0, console.warn(`execCommand("${UU}") failed; the on-screen keyboard is setting the value directly`)), !1),
      eU = (UU, uU) => {
        LU("insertText", uU) || KU(UU, function(UU, uU) {
          let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
          const tU = UU.value.slice(0, UU.start),
            aU = UU.value.slice(UU.end);
          let gU = FU < 0 ? uU.length : Math.max(0, FU - tU.length - aU.length);
          gU > 0 && gU < uU.length && pU(uU.charCodeAt(gU - 1)) && gU--;
          const nU = uU.slice(0, gU),
            NU = tU.length + nU.length;
          return {
            value: tU + nU + aU,
            start: NU,
            end: NU
          }
        }(WU(UU), uU, UU.maxLength), "insertText")
      },
      bU = UU => {
        LU("delete") || KU(UU, (UU => {
          const uU = UU.start === UU.end ? nU(UU.value, UU.start) : UU.start;
          return {
            value: UU.value.slice(0, uU) + UU.value.slice(UU.end),
            start: uU,
            end: uU
          }
        })(WU(UU)), "deleteContentBackward")
      },
      qU = (UU, uU) => {
        if (!oU(UU)) return;
        const FU = NU(WU(UU), uU);
        UU.setSelectionRange(FU.start, FU.end)
      },
      CU = UU => {
        oU(UU) && 0 === UU.selectionStart && 0 === UU.selectionEnd && UU.setSelectionRange(UU.value.length, UU.value.length)
      }
  },
  10833: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => NU
    });
    var tU = FU(22),
      aU = FU(2747),
      gU = FU(1667),
      pU = FU(1727),
      nU = FU(5740);
    const NU = async () => {
      if ((0, pU.m)()) {
        if (!0 !== await gU.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            destructive: !0
          }).getResult() || "inGame" !== tU.d.get("gameState")) return
      }
      const UU = await (0, nU.e)();
      "stay" !== UU && "inGame" === tU.d.get("gameState") && ("save" === UU && (0, nU.i)(), (0, aU.e)())
    }
  },
  10837: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => NU,
      e: () => gU,
      f: () => pU,
      i: () => aU,
      m: () => nU
    });
    var tU = FU(2436);
    const aU = "controllerPadShopOpen",
      gU = UU => tU.q.includes(UU),
      pU = UU => Object.values(UU).some((UU => !1 !== UU.canBuy && !UU.isRewardedAd)),
      nU = (UU, uU, FU) => {
        var tU, aU, pU, nU;
        const NU = UU.filter((UU => !gU(UU))),
          dU = null !== uU && UU.includes(uU) ? uU : null;
        return null !== dU && !gU(dU) && FU(dU) ? dU : null !== (tU = null !== (aU = null !== (pU = null !== (nU = NU.find(FU)) && void 0 !== nU ? nU : NU[0]) && void 0 !== pU ? pU : dU) && void 0 !== aU ? aU : UU[0]) && void 0 !== tU ? tU : null
      },
      NU = UU => UU.userInput || UU.isRewardedAd || "boolean" === typeof UU.isSelected ? null : JSON.stringify([UU.image, UU.cost, UU.currency, UU.amount, UU.customTitle, UU.buyButtonText, UU.description, UU.canBuy])
  },
  10859: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => dU,
      f: () => AU
    });
    var tU = FU(55),
      aU = FU(1789),
      gU = FU(2393),
      pU = FU(1740),
      nU = FU(1767),
      NU = FU(1548);
    const dU = () => {
        const UU = (0, pU.r)();
        if ((0, tU.useEffect)((() => {
            (0, pU.l)()
          }), []), !UU) return null;
        const {
          ControllerCategory: uU
        } = UU;
        return (0, NU.jsx)(nU.d, {
          children: (0, NU.jsx)(uU, {})
        })
      },
      AU = () => {
        var UU;
        const uU = (0, pU.r)(),
          [, FU] = (0, tU.useReducer)((UU => UU + 1), 0);
        return (0, aU.d)(gU.c, FU), null !== (UU = null === uU || void 0 === uU ? void 0 : uU.hasActivePad()) && void 0 !== UU && UU
      }
  },
  10671: (UU, uU, FU) => {
    FU.d(uU, {
      B: () => PU,
      D: () => dU,
      F: () => EU,
      H: () => sU,
      L: () => GU,
      M: () => eU,
      O: () => NU,
      R: () => AU,
      e: () => bU,
      h: () => hU,
      i: () => iU,
      m: () => vU,
      p: () => xU,
      s: () => LU,
      t: () => WU,
      x: () => KU
    });
    var tU = FU(25),
      aU = FU(2060),
      gU = FU(10678),
      pU = FU(10683),
      nU = FU(3786);
    const NU = UU => (0, pU.g)(UU),
      dU = UU => {
        const uU = UU.getBoundingClientRect();
        return {
          x: uU.left + uU.width / 2,
          y: uU.top + uU.height / 2
        }
      },
      AU = (UU, uU, FU) => ({
        bubbles: !0,
        cancelable: !0,
        composed: !0,
        view: window,
        clientX: UU.x,
        clientY: UU.y,
        screenX: UU.x,
        screenY: UU.y,
        button: uU,
        buttons: FU,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: !0
      }),
      oU = (UU, uU) => {
        (0, aU.f)(UU, uU)
      },
      WU = function(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const tU = 0 === FU ? 1 : 2;
        oU(UU, new PointerEvent("pointerdown", AU(uU, FU, tU))), oU(UU, new MouseEvent("mousedown", AU(uU, FU, tU)))
      },
      KU = function(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        oU(UU, new PointerEvent("pointerup", AU(uU, FU, 0))), oU(UU, new MouseEvent("mouseup", AU(uU, FU, 0)))
      },
      xU = function(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        WU(UU, uU, FU), KU(UU, uU, FU), oU(UU, 0 === FU ? new MouseEvent("click", AU(uU, 0, 0)) : new MouseEvent("contextmenu", AU(uU, 2, 0)))
      },
      LU = function(UU, uU, FU) {
        let {
          leaveBelow: tU = null,
          enterBelow: aU = null
        } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        if (UU !== uU) {
          if (null !== UU && void 0 !== UU && UU.isConnected) {
            const aU = {
              ...AU(FU, 0, 0),
              relatedTarget: uU
            };
            oU(UU, new PointerEvent("pointerout", aU)), oU(UU, new MouseEvent("mouseout", aU));
            const gU = UU => !!uU && UU.contains(uU) || !!tU && UU.contains(tU);
            for (let uU = UU; uU && !gU(uU); uU = uU.parentElement) oU(uU, new PointerEvent("pointerleave", {
              ...aU,
              bubbles: !1
            })), oU(uU, new MouseEvent("mouseleave", {
              ...aU,
              bubbles: !1
            }))
          }
          if (uU) {
            const tU = {
              ...AU(FU, 0, 0),
              relatedTarget: UU
            };
            oU(uU, new PointerEvent("pointerover", tU)), oU(uU, new MouseEvent("mouseover", tU));
            const gU = [],
              pU = uU => !(null === UU || void 0 === UU || !UU.isConnected) && uU.contains(UU) || !!aU && uU.contains(aU);
            for (let UU = uU; UU && !pU(UU); UU = UU.parentElement) gU.push(UU);
            for (const UU of gU.reverse()) oU(UU, new PointerEvent("pointerenter", {
              ...tU,
              bubbles: !1
            })), oU(UU, new MouseEvent("mouseenter", {
              ...tU,
              bubbles: !1
            }));
            oU(uU, new PointerEvent("pointermove", AU(FU, 0, 0))), oU(uU, new MouseEvent("mousemove", AU(FU, 0, 0)))
          }
        } else uU && (oU(uU, new PointerEvent("pointermove", AU(FU, 0, 0))), oU(uU, new MouseEvent("mousemove", AU(FU, 0, 0))))
      },
      eU = UU => {
        tU.h.ao(gU.h, UU)
      },
      bU = UU => {
        if (NU(UU)) return void eU(UU);
        const uU = UU.hasAttribute("data-pad-focusable") ? UU.querySelector("a[href]") : null,
          FU = null !== uU && void 0 !== uU ? uU : UU;
        xU(FU, dU(FU))
      },
      qU = ".Dropdown-root.is-open",
      CU = UU => {
        const uU = UU.querySelector(".Dropdown-control");
        return bU(uU), uU
      },
      vU = UU => {
        var uU;
        const FU = null !== (uU = UU.closest(qU)) && void 0 !== uU ? uU : UU.querySelector(qU);
        return FU ? CU(FU) : null
      },
      iU = UU => {
        for (const uU of document.querySelectorAll(qU)) uU.contains(UU) || CU(uU)
      },
      sU = UU => null !== UU.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
      GU = UU => {
        const uU = UU ? document.elementFromPoint(UU.x, UU.y) : null;
        return !(null === uU || void 0 === uU || !uU.closest("[data-pad-repeat]"))
      },
      PU = UU => {
        var uU;
        return null !== (uU = [...UU.querySelectorAll("[data-pad-back]")].find(nU.n)) && void 0 !== uU ? uU : null
      },
      hU = UU => {
        const uU = PU(UU);
        return !!uU && (bU(uU), !0)
      },
      EU = UU => {
        var uU, FU, tU, aU;
        return null !== (uU = null !== (FU = null !== (tU = UU.getAttribute("data-pad-key")) && void 0 !== tU ? tU : UU.getAttribute("href")) && void 0 !== FU ? FU : null === (aU = UU.querySelector("a[href]")) || void 0 === aU ? void 0 : aU.getAttribute("href")) && void 0 !== uU ? uU : null
      }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);