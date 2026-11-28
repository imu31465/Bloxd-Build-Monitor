export const id = 179;
export const ids = [179];
export const modules = {
  10180: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => PJ
    });
    var eJ = cJ(16),
      sJ = cJ(1201),
      nJ = cJ(6009),
      WJ = cJ(1317);

    function PJ(JJ) {
      let {
        note: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, sJ.y)(), {
        clientEscMenuOptions: PJ
      } = (0, eJ.n)(["clientEscMenuOptions"]);
      return (0, WJ.jsx)(nJ.b, {
        label: cJ("touchSettings:actionButtons"),
        checked: PJ.touchActionButtons,
        onClick: JJ => {
          eJ.d.setClientEscMenuOptions({
            touchActionButtons: JJ
          })
        },
        circleInfoText: cJ("touchSettings:actionButtonsInfo"),
        note: ZJ
      })
    }
  },
  10164: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => lc,
      h: () => Kc
    });
    var eJ = cJ(1201),
      sJ = cJ(45),
      nJ = cJ(2149),
      WJ = cJ(2161),
      PJ = cJ(1116),
      xJ = cJ.n(PJ),
      FJ = cJ(1536),
      iJ = cJ(16),
      hJ = cJ(80),
      SJ = cJ(98),
      RJ = cJ(6009),
      CJ = cJ(3482),
      tJ = cJ(289),
      gJ = cJ(2163),
      pJ = cJ(2172),
      qJ = cJ(10173),
      jJ = cJ(10180),
      IJ = cJ(365),
      wJ = cJ(1317);
    const LJ = {
      floating: "settingsMenu:joystickFloating",
      fixed_shown: "settingsMenu:joystickFixed",
      fixed_hidden: "settingsMenu:joystickHidden"
    };
    var AJ = cJ(1572),
      bJ = cJ(10183),
      EJ = cJ(3522),
      HJ = cJ(3600);
    var aJ = cJ(10185);
    var vJ = cJ(1427),
      zJ = cJ(10192),
      QJ = cJ(1489),
      VJ = cJ(1409),
      GJ = cJ(10197);

    function kJ(JJ) {
      let {
        className: ZJ,
        keepPlace: cJ
      } = JJ;
      return cJ ? (0, wJ.jsx)("div", {
        className: xJ()(ZJ, "Placeholder")
      }) : null
    }

    function dJ(JJ) {
      let {
        id: ZJ,
        elements: cJ,
        actionButtons: sJ,
        keyNames: nJ,
        className: WJ,
        keepPlace: PJ,
        onHidden: xJ
      } = JJ;
      const {
        t: iJ
      } = (0, eJ.y)();
      if (!GJ.i[ZJ].hide) return (0, wJ.jsx)(kJ, {
        className: WJ,
        keepPlace: PJ
      });
      const hJ = (0, EJ.y)(cJ, ZJ);
      return (0, wJ.jsx)(FJ.X, {
        className: WJ,
        ariaLabel: iJ(hJ ? "hudLayout:showElement" : "hudLayout:hideElement", {
          name: (0, GJ.B)(ZJ, sJ, iJ, nJ)
        }),
        pressed: !hJ,
        onClick: () => {
          xJ(ZJ, !hJ)
        },
        children: (0, wJ.jsx)(VJ.e, {
          name: hJ ? "eye-slash" : "eye"
        })
      })
    }

    function MJ(JJ) {
      let {
        id: ZJ,
        elements: cJ,
        actionButtons: sJ,
        keyNames: nJ,
        className: WJ,
        keepPlace: PJ,
        onlyWhenMoved: xJ,
        locked: iJ,
        onReset: hJ
      } = JJ;
      const {
        t: SJ
      } = (0, eJ.y)(), RJ = GJ.i[ZJ], CJ = (0, EJ.R)(cJ[ZJ]);
      return !RJ.move && !RJ.scale || xJ && CJ ? (0, wJ.jsx)(kJ, {
        className: WJ,
        keepPlace: PJ
      }) : (0, wJ.jsx)(FJ.X, {
        className: WJ,
        disabled: CJ || iJ,
        ariaLabel: SJ("hudLayout:resetElement", {
          name: (0, GJ.B)(ZJ, sJ, SJ, nJ)
        }),
        analyticsClick: {
          id: "hud_layout.reset_element",
          value: ZJ
        },
        onClick: JJ => {
          xJ && KJ(JJ.currentTarget), hJ(ZJ)
        },
        children: (0, wJ.jsx)(VJ.e, {
          name: "rotate-left"
        })
      })
    }

    function YJ(JJ) {
      let {
        id: ZJ,
        actionButtons: cJ,
        keyNames: sJ,
        className: nJ,
        keepPlace: WJ,
        locked: PJ,
        lockable: xJ,
        onLocked: iJ
      } = JJ;
      const {
        t: hJ
      } = (0, eJ.y)();
      return xJ || PJ ? (0, wJ.jsx)(FJ.X, {
        className: nJ,
        ariaLabel: hJ(PJ ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
          name: (0, GJ.B)(ZJ, cJ, hJ, sJ)
        }),
        pressed: PJ,
        active: PJ,
        analyticsClick: {
          id: "hud_layout.edit",
          value: `${PJ?"unlock":"lock"}:${ZJ}`
        },
        onClick: () => {
          iJ(ZJ, !PJ)
        },
        children: (0, wJ.jsx)(VJ.e, {
          name: PJ ? "lock" : "lock-open"
        })
      }) : (0, wJ.jsx)(kJ, {
        className: nJ,
        keepPlace: WJ
      })
    }

    function uJ(JJ) {
      let {
        className: ZJ,
        open: cJ,
        name: sJ,
        onToggle: nJ
      } = JJ;
      const {
        t: WJ
      } = (0, eJ.y)();
      return (0, wJ.jsx)(FJ.X, {
        className: ZJ,
        ariaLabel: WJ(cJ ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
          name: sJ
        }),
        pressed: cJ,
        analyticsClick: {
          id: "hud_layout.children",
          value: cJ ? "close" : "open"
        },
        onClick: () => {
          nJ(!cJ)
        },
        children: (0, wJ.jsx)(VJ.e, {
          name: cJ ? "angle-up" : "angle-down"
        })
      })
    }

    function OJ(JJ, ZJ) {
      var cJ;
      JJ.contains(document.activeElement) && ZJ.focus({
        preventScroll: !0
      }), null === (cJ = (0, QJ.e)()) || void 0 === cJ || cJ.handOverPadFocus(JJ, ZJ)
    }

    function KJ(JJ) {
      const ZJ = JJ.closest("[data-hud-row]"),
        cJ = null === ZJ || void 0 === ZJ ? void 0 : ZJ.querySelector(".HudElementRowName");
      return !(!ZJ || !cJ) && (OJ(ZJ, cJ), !0)
    }
    const lJ = "button:not(:disabled), [role=button]:not([aria-disabled='true'])";

    function NJ(JJ, ZJ) {
      return "joystick" === JJ && !ZJ
    }

    function yJ() {
      const {
        t: JJ
      } = (0, eJ.y)();
      return (0, wJ.jsx)(FJ.X, {
        className: "HudFixJoystickButton",
        analyticsClick: {
          id: "hud_layout.fix_joystick"
        },
        onClick: JJ => {
          const ZJ = JJ.currentTarget;
          if (!KJ(ZJ)) {
            const JJ = function(JJ) {
              var ZJ, cJ;
              const eJ = [JJ.previousElementSibling, JJ.nextElementSibling].find((JJ => JJ instanceof HTMLElement && JJ.matches(lJ)));
              return null !== (ZJ = null !== eJ && void 0 !== eJ ? eJ : null === (cJ = JJ.closest(".HudLayoutSidePanel, .HudFullScreenToolbar")) || void 0 === cJ ? void 0 : cJ.querySelector(`:is(${lJ}):not(.HudFixJoystickButton)`)) && void 0 !== ZJ ? ZJ : null
            }(ZJ);
            JJ && OJ(ZJ, JJ)
          }
          iJ.d.setClientEscMenuOptions({
            joystickMode: "fixed_shown"
          })
        },
        children: JJ("hudLayout:fixJoystick")
      })
    }
    var DJ = cJ(56),
      BJ = cJ(1308),
      rJ = cJ(4417),
      mJ = cJ(3940),
      fJ = cJ(10203),
      XJ = cJ(10206),
      UJ = cJ(3586),
      TJ = cJ(3608),
      oJ = cJ(4468),
      JZ = cJ(378),
      ZZ = cJ(10214);
    const cZ = JJ => ({
      [GJ.f]: JJ
    });

    function eZ(JJ) {
      let {
        id: ZJ,
        slot: cJ,
        icon: eJ,
        label: nJ,
        hidden: WJ,
        className: PJ,
        face: FJ
      } = JJ;
      const iJ = (0, sJ.useRef)(null);
      return (0, sJ.useLayoutEffect)((() => {
        FJ && iJ.current && (0, ZZ.m)(iJ.current, FJ)
      }), [FJ]), (0, wJ.jsxs)("div", {
        className: xJ()("TouchKeyHit", `TouchSlot${cJ}`, PJ, {
          HudPreviewGhost: WJ.has(ZJ)
        }),
        ...cZ(ZJ),
        children: [FJ && (0, wJ.jsx)("div", {
          ref: iJ,
          className: xJ()("TouchKey", {
            Labelled: FJ.classList.contains("Labelled")
          })
        }), !FJ && (0, wJ.jsxs)("div", {
          className: xJ()("TouchKey", {
            Labelled: void 0 !== nJ
          }),
          children: [eJ && (0, wJ.jsx)(VJ.e, {
            name: eJ
          }), void 0 !== nJ && (0, wJ.jsx)("span", {
            className: "TouchKeyLabel",
            children: nJ
          })]
        })]
      })
    }

    function sZ(JJ) {
      let {
        item: ZJ,
        selected: cJ
      } = JJ;
      const eJ = (0, sJ.useRef)(null);
      return (0, sJ.useLayoutEffect)((() => {
        eJ.current && (0, ZZ.m)(eJ.current, ZJ)
      }), [ZJ]), (0, wJ.jsx)("div", {
        ref: eJ,
        className: xJ()("InvenItem", {
          Selected: cJ
        })
      })
    }
    const nZ = {
        emotes: "face-smile",
        perspective: "video",
        scoreboard: "list",
        tasks: "bars",
        cosmetics: "shirt",
        invite: "user-plus",
        settings: "gear"
      },
      WZ = JJ => void 0 === JJ ? {} : {
        style: {
          "--parked": JJ
        }
      };

    function PZ(JJ) {
      let {
        id: ZJ,
        hidden: cJ,
        parked: eJ,
        unslotted: sJ = !1
      } = JJ;
      return (0, wJ.jsx)("div", {
        className: xJ()("TopRightIcon", TJ.o[ZJ], {
          HudPreviewGhost: cJ.has(ZJ),
          [UJ.e]: void 0 !== eJ,
          [UJ.i]: sJ
        }),
        ...WZ(eJ),
        children: (0, wJ.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          ...cZ(ZJ),
          children: (0, wJ.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, wJ.jsx)(VJ.e, {
              name: nZ[ZJ]
            })
          })
        })
      })
    }

    function xZ(JJ) {
      let {
        portraitPhone: ZJ,
        icons: cJ,
        pinnedIcons: eJ,
        hidden: nJ,
        moved: WJ,
        trayState: PJ
      } = JJ;
      const FJ = ZJ ? (0, UJ.J)(cJ) : [],
        iJ = cJ.filter((JJ => "settings" === JJ)),
        hJ = cJ.filter((JJ => "settings" !== JJ && !FJ.includes(JJ))).reverse(),
        SJ = FJ.length > 0 && "gone" === PJ,
        RJ = [...iJ, ...SJ ? ["tray"] : [], ...hJ].filter((JJ => "tray" === JJ || nJ.has(JJ) && !WJ.has(JJ))),
        CJ = JJ => {
          const ZJ = RJ.indexOf(JJ);
          return ZJ < 0 ? void 0 : ZJ
        },
        tJ = (JJ, ZJ) => (0, wJ.jsx)(PZ, {
          id: JJ,
          hidden: nJ,
          parked: ZJ ? CJ(JJ) : void 0,
          unslotted: ZJ && nJ.has(JJ) && WJ.has(JJ)
        }, JJ);
      return (0, wJ.jsxs)("div", {
        className: xJ()("TopRightIcons TouchInGame", {
          Column: ZJ
        }),
        children: [iJ.map((JJ => tJ(JJ, !0))), FJ.length > 0 && (0, wJ.jsxs)("div", {
          className: xJ()("TopRightIcon TopRightTrayToggle Open", {
            [UJ.e]: SJ
          }),
          ...WZ(CJ("tray")),
          children: [(0, wJ.jsx)("div", {
            className: xJ()("UiItemIcon SmallTextBold", {
              HudPreviewGhost: "filled" !== PJ
            }),
            children: (0, wJ.jsx)("div", {
              className: "ScaleOnHover",
              children: (0, wJ.jsx)(VJ.e, {
                name: "ellipsis"
              })
            })
          }), (0, wJ.jsx)("div", {
            className: "TopRightTray",
            children: FJ.map((JJ => tJ(JJ, !1)))
          })]
        }), hJ.map((JJ => (0, wJ.jsxs)(sJ.Fragment, {
          children: ["perspective" === JJ && null !== eJ.rightOfCamera && (0, wJ.jsx)(FZ, {
            icon: eJ.rightOfCamera
          }), tJ(JJ, !0)]
        }, JJ))), null !== eJ.leftEnd && (0, wJ.jsx)(FZ, {
          icon: eJ.leftEnd
        })]
      })
    }

    function FZ(JJ) {
      let {
        icon: ZJ
      } = JJ;
      return (0, wJ.jsx)("div", {
        className: "TopRightIcon",
        children: (0, wJ.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          children: (0, wJ.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, wJ.jsx)(VJ.e, {
              name: ZJ
            })
          })
        })
      })
    }

    function iZ(JJ) {
      let {
        next: ZJ,
        hidden: cJ
      } = JJ;
      return (0, wJ.jsx)("div", {
        className: xJ()("HotBarArrow", ZJ ? "Next" : "Previous", {
          HudPreviewGhost: cJ
        }),
        ...cZ("arrows"),
        children: (0, wJ.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          children: (0, wJ.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, wJ.jsx)(VJ.e, {
              name: ZJ ? "caret-right" : "caret-left"
            })
          })
        })
      })
    }

    function hZ() {
      return (0, wJ.jsx)("div", {
        className: "SocialBarContainer",
        children: (0, wJ.jsx)("div", {
          className: "SocialBarOuter",
          children: (0, wJ.jsx)("div", {
            className: "SocialBar",
            children: (0, wJ.jsx)("div", {
              className: "CondensedSocialBarInner",
              children: (0, wJ.jsx)("div", {
                className: "CondensedSectionsContainer",
                children: (0, wJ.jsxs)("div", {
                  className: "CondensedSections",
                  children: [(0, wJ.jsxs)("div", {
                    className: "CondensedSection CondensedSectionFriendRequests",
                    children: [(0, wJ.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, wJ.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, wJ.jsx)(VJ.e, {
                        name: "user-clock"
                      })
                    })]
                  }), (0, wJ.jsx)("div", {
                    className: "SocialBarDividerContainer",
                    children: (0, wJ.jsx)("div", {
                      className: "SocialBarDivider"
                    })
                  }), (0, wJ.jsxs)("div", {
                    className: "CondensedSection CondensedSectionOnlineFriends",
                    children: [(0, wJ.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, wJ.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, wJ.jsx)(VJ.e, {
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
    const SZ = [{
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

    function RZ(JJ) {
      let {
        ghost: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, eJ.y)();
      return (0, wJ.jsx)("div", {
        className: xJ()("EffectInfosWrapper", {
          HudPreviewGhost: ZJ
        }),
        ...cZ("effects"),
        children: SZ.map((JJ => {
          let {
            icon: ZJ,
            labelKey: eJ,
            level: sJ,
            leftMs: nJ
          } = JJ;
          return (0, wJ.jsxs)("div", {
            className: "EffectInfo",
            children: [(0, wJ.jsx)("span", {
              className: "EffectInfoIcon HudPreviewEffectIcon",
              children: (0, wJ.jsx)(VJ.e, {
                name: ZJ
              })
            }), (0, wJ.jsxs)("div", {
              className: xJ()("EffectInfoRightSide", {
                Untimed: null === nJ
              }),
              children: [(0, wJ.jsxs)("div", {
                className: "EffectInfoNameWrapper",
                children: [(0, wJ.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: cJ(eJ)
                }), sJ > 1 && (0, wJ.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: (0, JZ.S)(sJ)
                })]
              }), null !== nJ && (0, wJ.jsx)("div", {
                className: "EffectInfoDuration SmallTextLight",
                children: (0, JZ.ib)(nJ)
              })]
            })]
          }, eJ)
        }))
      })
    }
    const CZ = {
        J: "JumpKey",
        C: "CrouchKey"
      },
      tZ = {
        P: {
          icon: "crosshairs",
          labelKey: "touchKeys:scope"
        },
        X: {
          icon: "feather-pointed",
          labelKey: "touchKeys:fly"
        }
      },
      gZ = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      pZ = {
        0: "swords",
        1: "hammer",
        2: "cube",
        3: "cubes",
        5: "cookie"
      };

    function qZ(JJ) {
      let {
        presence: ZJ,
        portraitPhone: cJ,
        hidden: sJ,
        actionButtons: nJ,
        joystickFixed: WJ,
        keysAbove: PJ,
        auraBar: FJ,
        trayState: iJ,
        moved: SJ
      } = JJ;
      const {
        t: RJ
      } = (0, eJ.y)(), {
        faces: CJ,
        items: tJ
      } = ZJ, gJ = JJ => ({
        HudPreviewGhost: (0, GJ.J)(JJ).some((JJ => sJ.has(JJ)))
      });
      return (0, wJ.jsxs)("div", {
        className: "InGameUi HudPreviewInGameUi",
        children: [(0, wJ.jsx)("div", {
          className: "InGameHeaderContainer Touchscreen",
          children: (0, wJ.jsxs)("div", {
            className: "InGameHeader",
            children: [(0, wJ.jsx)("div", {
              className: "InGameHeaderLogo",
              children: "bloxd.io"
            }), (0, wJ.jsx)("div", {
              className: "InGameHeaderSpacer"
            }), (0, wJ.jsx)("div", {
              className: "InGameHeaderGameName",
              children: RJ("hudLayout:previewGameName")
            })]
          })
        }), (0, wJ.jsx)("div", {
          className: "TopLeftElements",
          children: (0, wJ.jsx)("div", {
            className: "InGameHeaderAndChat",
            children: (0, wJ.jsxs)("div", {
              className: "Chat",
              children: [(0, wJ.jsx)("div", {
                className: "ChatMessages HideScrollbar",
                children: [RJ("hudLayout:previewChatLine"), RJ("hudLayout:previewChatJoined", {
                  name: "Arthur"
                }), RJ("hudLayout:previewChatJoined", {
                  name: "Alex"
                })].map((JJ => (0, wJ.jsx)("div", {
                  className: "MessageWrapper",
                  children: (0, wJ.jsx)("div", {
                    className: "TextFromServer",
                    children: (0, wJ.jsx)("div", {
                      className: "IndividualText",
                      children: JJ
                    })
                  })
                }, JJ)))
              }), (0, wJ.jsxs)("div", {
                className: "ChatIcons",
                children: [(0, wJ.jsx)("button", {
                  type: "button",
                  tabIndex: -1,
                  className: xJ()("ChatIconWrapper SmallTextLight", gJ("chat")),
                  ...cZ("chat"),
                  children: (0, wJ.jsx)(VJ.e, {
                    name: "comment-dots",
                    className: "ChatIcon"
                  })
                }), (0, wJ.jsx)("div", {
                  className: "QuickChat",
                  children: (0, wJ.jsx)("button", {
                    type: "button",
                    tabIndex: -1,
                    className: xJ()("QuickChatIconWrapper SmallTextLight", gJ("quickChat")),
                    ...cZ("quickChat"),
                    children: (0, wJ.jsx)(VJ.e, {
                      name: "comment-smile",
                      className: "QuickChatIcon"
                    })
                  })
                })]
              })]
            })
          })
        }), (0, wJ.jsx)("div", {
          className: "RightElements RightElementsTouchscreen",
          children: (0, wJ.jsxs)("div", {
            className: "TopRightElements",
            children: [(0, wJ.jsx)("div", {
              className: "TopRightElementsLeft",
              children: (0, wJ.jsx)("div", {
                className: "TopRightIconsContainer",
                ...cZ("menu"),
                children: (0, wJ.jsx)(xZ, {
                  portraitPhone: cJ,
                  icons: ZJ.rowIcons,
                  pinnedIcons: ZJ.pinnedIcons,
                  hidden: sJ,
                  trayState: iJ,
                  moved: SJ
                })
              })
            }), hJ.featureFlags.useSocialFeatures && (0, wJ.jsx)("div", {
              className: "TopRightElementsRight",
              children: (0, wJ.jsx)(hZ, {})
            })]
          })
        }), (0, wJ.jsx)("div", {
          className: "HudPreviewCrosshair"
        }), (0, wJ.jsx)("div", {
          className: "TouchInteractHit HudPreviewInteract",
          children: (0, wJ.jsxs)("div", {
            className: "TouchInteractKey",
            ...cZ("interact"),
            children: [(0, wJ.jsx)("div", {
              className: "TouchInteractIcon",
              children: (0, wJ.jsx)(VJ.e, {
                name: "hand-back-point-up"
              })
            }), (0, wJ.jsx)("div", {
              children: RJ("hudLayout:previewInteract")
            })]
          })
        }), (0, wJ.jsx)("div", {
          className: "BottomCentre",
          children: (0, wJ.jsxs)("div", {
            className: "BottomElements",
            children: [(0, wJ.jsx)("div", {
              className: "BottomLeftElements Touch",
              children: (0, wJ.jsx)(RZ, {
                ghost: sJ.has("effects")
              })
            }), (0, wJ.jsxs)("div", {
              className: "BottomMiddleElements",
              children: [(0, wJ.jsx)("div", {
                className: "BottomScreenStatBarList",
                ...cZ("hotbar"),
                children: (0, wJ.jsx)("div", {
                  className: "BottomScreenStatBarWrapper",
                  children: (0, wJ.jsxs)("div", {
                    className: "BottomScreenStatBarBackground",
                    children: [(0, wJ.jsx)("div", {
                      className: "BottomScreenStatBar HealthBar",
                      style: {
                        transform: "scaleX(0.8)",
                        transformOrigin: "left center"
                      }
                    }), (0, wJ.jsxs)("div", {
                      className: "BottomScreenStatBarText SmallTextBold",
                      children: [(0, wJ.jsx)(VJ.e, {
                        name: "heart"
                      }), " 80/100"]
                    })]
                  })
                })
              }), FJ && (0, wJ.jsxs)("div", {
                className: "AuraBarWrapper",
                children: [(0, wJ.jsxs)("div", {
                  className: "AuraBarLabel SmallTextBold",
                  children: [(0, wJ.jsx)("img", {
                    className: "AuraBarLabelImage",
                    src: (0, oJ.h)("glint"),
                    alt: ""
                  }), (0, wJ.jsx)("div", {
                    className: "AuraBarLabelText",
                    children: "0"
                  })]
                }), (0, wJ.jsx)("div", {
                  className: "AuraBar",
                  children: (0, wJ.jsx)("div", {
                    className: "AuraBarBackground",
                    style: {
                      width: "40%"
                    }
                  })
                })]
              }), (0, wJ.jsx)("div", {
                className: "HotBarRow",
                children: (0, wJ.jsx)("div", {
                  className: xJ()("HotBarContainer Touch", {
                    KeysAbove: PJ
                  }),
                  children: (0, wJ.jsxs)("div", {
                    className: "HotBar",
                    ...cZ("hotbar"),
                    children: [(0, wJ.jsxs)("div", {
                      className: xJ()("TouchInventoryKeys", {
                        NoAuraBar: !FJ
                      }),
                      children: [(0, wJ.jsx)("div", {
                        className: xJ()("TouchInventoryKey ShopKey", gJ("shop"), {
                          Hidden: !ZJ.shop
                        }),
                        ...cZ("shop"),
                        children: (0, wJ.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, wJ.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, wJ.jsx)(VJ.e, {
                              name: "cart-shopping"
                            })
                          })
                        })
                      }), (0, wJ.jsx)("div", {
                        className: xJ()("TouchInventoryKey BagKey", gJ("bag"), {
                          Hidden: !ZJ.bag
                        }),
                        ...cZ("bag"),
                        children: (0, wJ.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, wJ.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, wJ.jsx)(VJ.e, {
                              name: "backpack"
                            })
                          })
                        })
                      })]
                    }), (0, wJ.jsx)(iZ, {
                      next: !1,
                      hidden: sJ.has("arrows")
                    }), (0, wJ.jsxs)("div", {
                      className: "HotBarGameItemsContainer",
                      children: [null !== tJ && tJ.map(((JJ, ZJ) => (0, wJ.jsx)(sZ, {
                        item: JJ,
                        selected: JJ.classList.contains("Selected")
                      }, ZJ))), null === tJ && gZ.map((JJ => {
                        const ZJ = pZ[JJ];
                        return (0, wJ.jsx)("div", {
                          className: xJ()("InvenItem", {
                            Selected: 0 === JJ
                          }),
                          children: ZJ && (0, wJ.jsx)("div", {
                            className: "HudPreviewItem",
                            children: (0, wJ.jsx)(VJ.e, {
                              name: ZJ
                            })
                          })
                        }, JJ)
                      }))]
                    }), (0, wJ.jsx)(iZ, {
                      next: !0,
                      hidden: sJ.has("arrows")
                    })]
                  })
                })
              })]
            }), (0, wJ.jsx)("div", {
              className: "BottomRightElements",
              children: (0, wJ.jsxs)("div", {
                className: "TouchComponentsButtons",
                children: [null !== CJ && ZZ.g.map((JJ => {
                  const ZJ = CJ[JJ];
                  return ZJ && (0, wJ.jsx)(eZ, {
                    id: ZZ.f[JJ],
                    slot: JJ,
                    face: ZJ,
                    className: CZ[JJ],
                    hidden: sJ
                  }, JJ)
                })), (0, ZZ.o)(ZJ, nJ).map((JJ => (0, wJ.jsx)(eZ, {
                  id: ZZ.f[JJ],
                  slot: JJ,
                  icon: tZ[JJ].icon,
                  label: RJ(tZ[JJ].labelKey),
                  className: "HudPreviewContextSlot",
                  hidden: sJ
                }, JJ))), null === CJ && (0, wJ.jsxs)(wJ.Fragment, {
                  children: [(0, wJ.jsx)(eZ, {
                    id: "jump",
                    slot: "J",
                    icon: "arrow-up-from-line",
                    className: "JumpKey",
                    hidden: sJ
                  }), (0, wJ.jsx)(eZ, {
                    id: "crouch",
                    slot: "C",
                    icon: "arrow-down-to-line",
                    className: "CrouchKey",
                    hidden: sJ
                  }), nJ && (0, wJ.jsxs)(wJ.Fragment, {
                    children: [(0, wJ.jsx)(eZ, {
                      id: "attack",
                      slot: "A",
                      icon: "swords",
                      hidden: sJ
                    }), (0, wJ.jsx)(eZ, {
                      id: "use",
                      slot: "U",
                      icon: "hand-back-point-up",
                      hidden: sJ
                    })]
                  }), (0, ZZ.j)(nJ).map((JJ => (0, wJ.jsx)(eZ, {
                    id: ZZ.f[JJ],
                    slot: JJ,
                    icon: tZ[JJ].icon,
                    label: RJ(tZ[JJ].labelKey),
                    hidden: sJ
                  }, JJ))), (0, wJ.jsx)(eZ, {
                    id: "game",
                    slot: "G",
                    icon: "bolt",
                    hidden: sJ
                  }), (0, wJ.jsx)(eZ, {
                    id: "zoom",
                    slot: "Z",
                    icon: "magnifying-glass-plus",
                    hidden: sJ
                  }), (0, wJ.jsx)(eZ, {
                    id: "drop",
                    slot: "D",
                    icon: "hand-holding-box",
                    hidden: sJ
                  })]
                })]
              })
            })]
          })
        }), (0, wJ.jsxs)("div", {
          className: "TouchMovementWrapper",
          children: [(0, wJ.jsx)("div", {
            className: "JoystickZone HudPreviewJoystickZone",
            children: (0, wJ.jsxs)("div", {
              className: xJ()("Joystick Resting HudPreviewJoystick", {
                Floating: !WJ
              }),
              ...cZ("joystick"),
              children: [(0, wJ.jsx)("div", {
                className: "JoystickBase"
              }), (0, wJ.jsx)("div", {
                className: "JoystickKnob"
              })]
            })
          }), ZJ.sprint && (0, wJ.jsx)("div", {
            className: xJ()("TouchSprintHit", gJ("sprint"), {
              AtHome: !WJ
            }),
            ...cZ("sprint"),
            children: (0, wJ.jsx)("div", {
              className: "TouchKey TouchSprintKey Lit",
              children: (0, wJ.jsx)(VJ.e, {
                name: "person-running"
              })
            })
          })]
        })]
      })
    }

    function jZ() {
      const [JJ, ZJ] = (0, sJ.useState)({}), cJ = (0, sJ.useCallback)((JJ => {
        ZJ((ZJ => [...new Set([...Object.keys(ZJ), ...Object.keys(JJ)])].every((cJ => ZJ[cJ] === JJ[cJ])) ? ZJ : JJ))
      }), []);
      return [JJ, cJ]
    }
    const IZ = .05;

    function wZ(JJ) {
      var ZJ;
      let {
        selected: cJ,
        layout: sJ,
        actionButtons: nJ,
        keyNames: WJ,
        overlaps: PJ,
        scaleCaps: iJ,
        joystickFixed: hJ,
        onScale: SJ,
        onHidden: RJ,
        onReset: CJ,
        locked: tJ,
        lockable: gJ,
        onLocked: pJ,
        extra: qJ
      } = JJ;
      const {
        t: jJ
      } = (0, eJ.y)(), IJ = cJ ? GJ.i[cJ] : null, LJ = null !== cJ && tJ.has(cJ), AJ = cJ ? (0, EJ.K)(sJ.hudElements, cJ)[2] : 1, bJ = null !== (ZJ = cJ && iJ[cJ]) && void 0 !== ZJ ? ZJ : EJ.i, HJ = JJ => {
        cJ && SJ(cJ, Math.min(bJ, Math.round(100 * (AJ + .1 * JJ)) / 100))
      };
      return (0, wJ.jsxs)(wJ.Fragment, {
        children: [(0, wJ.jsxs)("div", {
          className: xJ()("HudQuickName SmallTextBold", {
            Overlap: PJ.length > 0
          }),
          children: [PJ.length > 0 && (0, wJ.jsx)(VJ.e, {
            name: "triangle-exclamation"
          }), IJ ? (0, GJ.B)(IJ.id, nJ, jJ, WJ) : jJ("hudLayout:fullScreenHint"), PJ.length > 0 && (0, wJ.jsx)("span", {
            className: "HudQuickOverlap",
            children: jJ("hudLayout:overlapsShort", {
              names: (0, GJ.x)(PJ, nJ, jJ, WJ)
            })
          })]
        }), (null === IJ || void 0 === IJ ? void 0 : IJ.scale) && (0, wJ.jsxs)("div", {
          className: "HudQuickSize",
          children: [(0, wJ.jsx)(FJ.X, {
            disabled: LJ || AJ <= EJ.m,
            ariaLabel: jJ("hudLayout:smaller"),
            onClick: () => {
              HJ(-1)
            },
            children: (0, wJ.jsx)(VJ.e, {
              name: "minus"
            })
          }), (0, wJ.jsx)("span", {
            className: "HudQuickSizeValue",
            children: `${Math.round(100*AJ)}%`
          }), (0, wJ.jsx)(FJ.X, {
            disabled: LJ || AJ >= bJ,
            ariaLabel: jJ("hudLayout:larger"),
            onClick: () => {
              HJ(1)
            },
            children: (0, wJ.jsx)(VJ.e, {
              name: "plus"
            })
          })]
        }), (IJ || qJ) && (0, wJ.jsxs)("div", {
          className: "HudQuickActions",
          children: [IJ && (0, wJ.jsxs)(wJ.Fragment, {
            children: [(0, wJ.jsx)(YJ, {
              id: IJ.id,
              actionButtons: nJ,
              keyNames: WJ,
              locked: LJ,
              lockable: gJ(IJ.id),
              onLocked: pJ
            }), (0, wJ.jsx)(dJ, {
              id: IJ.id,
              elements: sJ.hudElements,
              actionButtons: nJ,
              keyNames: WJ,
              onHidden: RJ
            }), (0, wJ.jsx)(MJ, {
              id: IJ.id,
              elements: sJ.hudElements,
              actionButtons: nJ,
              keyNames: WJ,
              locked: LJ,
              onReset: CJ
            }), NJ(IJ.id, hJ) && (0, wJ.jsx)(yJ, {})]
          }), qJ]
        })]
      })
    }
    var LZ = cJ(1125),
      AZ = cJ(5206);
    const bZ = "HudPreviewDoc",
      EZ = {
        hotbar: "TouchHotbar",
        keysAbove: "TouchHotbarKeysAbove",
        hasShop: "TouchHotbarHasShop",
        hasBag: "TouchHotbarHasBag"
      },
      HZ = new Set([bZ, ...Object.values(EZ)]),
      aZ = new Set(EJ.E.map(TJ.A)),
      vZ = new Set(TJ.j),
      zZ = 'style, link[rel="stylesheet"]';

    function QZ(JJ, ZJ, cJ, eJ) {
      const sJ = new Map,
        nJ = new Set,
        WJ = new URL(JJ.baseURI).origin,
        PJ = ZJ => {
          var cJ;
          if ("LINK" !== ZJ.nodeName) return !0;
          const eJ = null === (cJ = ZJ.getAttribute("href")) || void 0 === cJ ? void 0 : cJ.trim();
          if (!eJ) return !1;
          try {
            return new URL(eJ, JJ.baseURI).origin === WJ
          } catch {
            return !1
          }
        };
      let xJ = null;
      const FJ = () => {
          xJ !== (0 === nJ.size) && (xJ = 0 === nJ.size, null === eJ || void 0 === eJ || eJ(xJ))
        },
        iJ = JJ => {
          const ZJ = JJ.cloneNode(!0);
          if ("LINK" === ZJ.tagName) {
            nJ.add(ZJ);
            const JJ = () => {
              nJ.delete(ZJ), FJ()
            };
            ZJ.addEventListener("load", JJ), ZJ.addEventListener("error", JJ), cJ && ZJ.addEventListener("load", cJ)
          }
          return ZJ
        },
        hJ = () => {
          const eJ = function(JJ) {
              const ZJ = [...JJ.body.children].filter((JJ => JJ.matches(zZ)));
              return [...JJ.head.querySelectorAll(zZ), ...ZJ]
            }(JJ).filter(PJ),
            WJ = new Set(eJ);
          for (const [JJ, ZJ] of sJ) WJ.has(JJ) || (ZJ.remove(), sJ.delete(JJ), nJ.delete(ZJ));
          let xJ = null;
          for (let JJ = eJ.length - 1; JJ >= 0; JJ--) {
            const nJ = eJ[JJ];
            let WJ = sJ.get(nJ);
            WJ ? "STYLE" === nJ.tagName && WJ.textContent !== nJ.textContent && (WJ.textContent = nJ.textContent, null === cJ || void 0 === cJ || cJ()) : (WJ = iJ(nJ), sJ.set(nJ, WJ), ZJ.head.insertBefore(WJ, xJ)), xJ = WJ
          }
          FJ()
        };
      hJ();
      const SJ = new MutationObserver(hJ);
      return SJ.observe(JJ.head, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), SJ.observe(JJ.body, {
        childList: !0
      }), () => {
        SJ.disconnect()
      }
    }

    function VZ(JJ, ZJ, cJ) {
      let {
        keysAbove: eJ
      } = cJ;
      const sJ = [...JJ.documentElement.classList].filter((JJ => !HZ.has(JJ) && !vZ.has(JJ))),
        nJ = [...ZJ.documentElement.classList].filter((JJ => vZ.has(JJ))),
        WJ = [bZ, EZ.hotbar, EZ.hasShop, EZ.hasBag];
      eJ && WJ.push(EZ.keysAbove), ZJ.documentElement.className = [...sJ, ...WJ, ...nJ].join(" ")
    }
    const GZ = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"];

    function kZ(JJ, ZJ, cJ, eJ, sJ) {
      const nJ = (0, EJ.I)(cJ, eJ, "joystick"),
        WJ = (0, TJ.D)((0, TJ.O)(cJ, eJ, sJ), eJ),
        PJ = WJ.classes.filter((JJ => !aZ.has(JJ))),
        xJ = ZJ.documentElement,
        FJ = cJ.hudLayouts[eJ].hudSafe,
        iJ = (0, TJ.H)(FJ, window.innerWidth, window.innerHeight, dZ(), FJ ? (0, TJ.R)(ZJ) : 0);
      (0, TJ.U)({
        ...WJ,
        classes: PJ
      }, {
        vars: xJ,
        safe: xJ,
        classes: xJ
      }), xJ.style.setProperty("--preview-joystick-shift-left", `${iJ[3]}px`), xJ.style.setProperty("--preview-joystick-shift-bottom", `${iJ[2]}px`), xJ.style.setProperty("--preview-joystick-scale", String(nJ[2])), (0, AZ.h)(xJ, ZJ, cJ, eJ);
      for (const hJ of GZ) xJ.style.setProperty(hJ, JJ.documentElement.style.getPropertyValue(hJ) || "0px")
    }

    function dZ() {
      return (0, TJ.N)(iJ.d.get("notchSize"), window.innerWidth, window.innerHeight)
    }

    function MZ(JJ) {
      return (0, TJ.t)(dZ(), (0, TJ.R)(JJ))
    }

    function YZ(JJ, ZJ, cJ) {
      const eJ = JJ.documentElement.style,
        sJ = (0, TJ.K)(ZJ),
        nJ = eJ.getPropertyValue(sJ);
      try {
        return cJ((JJ => {
          eJ.setProperty(sJ, String(JJ))
        }))
      } finally {
        "" === nJ ? eJ.removeProperty(sJ) : eJ.setProperty(sJ, nJ)
      }
    }

    function uZ(JJ, ZJ) {
      const [cJ, eJ] = YZ(JJ, "hotbar", (ZJ => {
        const cJ = cJ => {
          var eJ, sJ;
          return ZJ(cJ), null !== (eJ = null === (sJ = JJ.querySelector(".HotBarGameItemsContainer")) || void 0 === sJ ? void 0 : sJ.getBoundingClientRect().width) && void 0 !== eJ ? eJ : 0
        };
        return [cJ(1), cJ(EJ.i)]
      }));
      return cJ <= 0 ? EJ.i : Math.min(EJ.i, Math.max(1, Math.floor(eJ / cJ / ZJ + 1e-6) * ZJ))
    }
    const OZ = 3,
      KZ = .5,
      lZ = JJ => JJ.right - JJ.left;
    const NZ = (JJ, ZJ) => Math.abs((0, fJ.d)(JJ).x - (0, fJ.d)(ZJ).x) + Math.abs((0, fJ.d)(JJ).y - (0, fJ.d)(ZJ).y) + Math.abs(lZ(JJ) - lZ(ZJ));

    function yZ(JJ, ZJ, cJ, eJ, sJ) {
      let {
        canKeep: nJ = () => !0,
        passes: WJ = OZ,
        before: PJ
      } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
      const xJ = ZJ.hudLayouts[cJ].hudLocked.filter(nJ);
      if (0 === xJ.length) return ZJ;
      const FJ = [...GJ.c].filter((eJ => !xJ.includes(eJ) && (0, EJ.I)(JJ, cJ, eJ).join() === (0, EJ.I)(ZJ, cJ, eJ).join())),
        iJ = JJ => {
          const ZJ = (0, fJ.D)(FJ.flatMap((ZJ => JJ[ZJ] ? [JJ[ZJ]] : [])));
          return {
            ...JJ,
            cluster: null !== ZJ && void 0 !== ZJ ? ZJ : void 0
          }
        };
      let hJ = null;
      const SJ = JJ => {
          hJ = JJ;
          const ZJ = sJ(JJ);
          return ZJ && {
            ...ZJ,
            boxes: iJ(ZJ.boxes)
          }
        },
        RJ = PJ ? {
          ...PJ,
          boxes: iJ(PJ.boxes)
        } : SJ(JJ),
        CJ = RJ && SJ(ZJ);
      if (!RJ || !CJ) return ZJ;
      const tJ = RJ.boxes;
      let gJ = CJ.boxes;
      const pJ = RJ.keysAbove !== CJ.keysAbove,
        qJ = pJ || Boolean(RJ.shopAlone) !== Boolean(CJ.shopAlone),
        jJ = new Set(xJ.filter((JJ => !(0, GJ.D)(JJ) || !("bag" === JJ ? pJ : qJ))));
      let IJ = ZJ;
      for (let AJ = 0; AJ < WJ && jJ.size > 0; AJ++) {
        var wJ, LJ;
        const JJ = new Map;
        for (const ZJ of jJ) {
          const sJ = tJ[ZJ],
            nJ = gJ[ZJ],
            WJ = sJ && nJ ? DZ(ZJ, (0, EJ.I)(IJ, cJ, ZJ), sJ, nJ, eJ) : null;
          WJ ? JJ.set(ZJ, WJ) : jJ.delete(ZJ)
        }
        if (0 === JJ.size) break;
        let sJ = IJ;
        for (const [ZJ, eJ] of JJ) sJ = (0, EJ.qb)(sJ, cJ, ZJ, eJ);
        const nJ = null === (wJ = SJ(sJ)) || void 0 === wJ ? void 0 : wJ.boxes;
        if (!nJ) return ZJ;
        let WJ = IJ;
        for (const [ZJ, eJ] of JJ) {
          const JJ = nJ[ZJ];
          JJ && NZ(tJ[ZJ], JJ) < NZ(tJ[ZJ], gJ[ZJ]) - KZ ? WJ = (0, EJ.qb)(WJ, cJ, ZJ, eJ) : jJ.delete(ZJ)
        }
        if (WJ === IJ) break;
        const PJ = [...JJ.keys()].every((JJ => jJ.has(JJ)));
        IJ = PJ ? sJ : WJ;
        const xJ = PJ ? nJ : null === (LJ = SJ(IJ)) || void 0 === LJ ? void 0 : LJ.boxes;
        if (!xJ) return ZJ;
        gJ = xJ
      }
      return hJ !== IJ && sJ(IJ), IJ
    }

    function DZ(JJ, ZJ, cJ, eJ, sJ) {
      let [nJ, WJ, PJ] = ZJ;
      const xJ = EJ.B[JJ],
        FJ = {};
      xJ.scale && lZ(eJ) > 0 && Math.abs(lZ(cJ) - lZ(eJ)) > KZ && (FJ.scale = Math.max(EJ.m, Math.min(EJ.i, PJ * lZ(cJ) / lZ(eJ))));
      const iJ = (0, fJ.d)(cJ).x - (0, fJ.d)(eJ).x,
        hJ = (0, fJ.d)(cJ).y - (0, fJ.d)(eJ).y;
      return xJ.move && (Math.abs(iJ) > KZ || Math.abs(hJ) > KZ) && (FJ.dx = nJ + iJ / sJ.width, FJ.dy = WJ + hJ / sJ.height), void 0 === FJ.scale && void 0 === FJ.dx ? null : FJ
    }
    let BZ = 0;

    function rZ() {
      return BZ > 0
    }
    const mZ = JJ => 0 === JJ.dx && 0 === JJ.dy,
      fZ = .001,
      XZ = JJ => Math.abs(JJ.dx) >= 5e-4 || Math.abs(JJ.dy) >= 5e-4 ? JJ : {
        dx: JJ.dx,
        dy: JJ.dy < 0 ? -.001 : fZ
      };

    function UZ(JJ) {
      let {
        preview: ZJ,
        stageRef: cJ,
        ringRef: eJ,
        centreLineRef: nJ,
        snapCentre: WJ,
        ready: PJ,
        measure: xJ,
        k: FJ,
        viewport: iJ,
        boxes: hJ,
        pieces: SJ,
        selected: RJ,
        insets: CJ,
        layout: tJ,
        canMove: gJ,
        onSelect: pJ,
        onMove: qJ
      } = JJ;
      const jJ = (0, sJ.useRef)(null),
        IJ = (0, sJ.useCallback)((() => null !== jJ.current), []),
        wJ = (JJ, ZJ) => {
          if (!ZJ) return null;
          const cJ = (0, fJ.d)(JJ.origin),
            eJ = (0, fJ.d)(ZJ),
            sJ = (JJ.to.dx - JJ.from.dx) * iJ.width,
            nJ = (JJ.to.dy - JJ.from.dy) * iJ.height,
            WJ = ZJ.right - ZJ.left,
            PJ = ZJ.bottom - ZJ.top;
          return {
            skew: {
              x: eJ.x - cJ.x - sJ,
              y: eJ.y - cJ.y - nJ
            },
            box: {
              left: cJ.x - WJ / 2,
              top: cJ.y - PJ / 2,
              right: cJ.x + WJ / 2,
              bottom: cJ.y + PJ / 2
            }
          }
        },
        LJ = (JJ, cJ) => {
          var sJ;
          const WJ = jJ.current;
          if (!WJ || WJ.pointerId !== JJ.pointerId) return;
          jJ.current = null, null === (sJ = nJ.current) || void 0 === sJ || sJ.classList.remove("Shown", "Snapped");
          const PJ = eJ.current;
          if (PJ && null !== WJ.ringStyle && PJ.setAttribute("style", WJ.ringStyle), cJ && WJ.moved) {
            const JJ = mZ(WJ.to) ? null : xJ(WJ.id),
              ZJ = JJ ? (0, fJ.C)(JJ, (0, fJ.A)(iJ.width, iJ.height, CJ)) : {
                x: 0,
                y: 0
              },
              cJ = {
                dx: WJ.to.dx + ZJ.x / iJ.width,
                dy: WJ.to.dy + ZJ.y / iJ.height
              },
              eJ = mZ(WJ.to) ? cJ : XZ(cJ);
            qJ(WJ.id, eJ.dx, eJ.dy)
          } else ZJ(WJ.id, null), cJ && WJ.tapPick && pJ(WJ.tapPick)
        };
      return {
        busy: IJ,
        handlers: {
          onPointerDown: JJ => {
            var ZJ;
            if (!PJ || jJ.current || !JJ.target.closest(".HudPreviewHandle")) return;
            const eJ = cJ.current.getBoundingClientRect(),
              sJ = {
                x: (JJ.clientX - eJ.left) / FJ,
                y: (JJ.clientY - eJ.top) / FJ
              },
              nJ = (0, fJ.t)(sJ, SJ, 40 / FJ),
              WJ = null !== RJ ? GJ.q.get(RJ) : void 0,
              xJ = void 0 !== WJ && null !== (0, fJ.t)(sJ, SJ.filter((JJ => {
                let {
                  id: ZJ
                } = JJ;
                return WJ.has(ZJ)
              })), 40 / FJ),
              iJ = "menu" === RJ && void 0 !== hJ.menu && (0, fJ.e)(hJ.menu, sJ) && ("menu" === nJ || null !== nJ && (0, UJ.D)(nJ, tJ.hudElements[nJ])),
              CJ = xJ ? RJ : iJ ? "menu" : null,
              qJ = null !== CJ,
              IJ = null !== CJ && void 0 !== CJ ? CJ : nJ;
            if (!IJ) return;
            if (function(JJ) {
                BZ++;
                const ZJ = cJ => {
                  cJ.pointerId === JJ && (BZ = Math.max(0, BZ - 1), window.removeEventListener("pointerup", ZJ, !0), window.removeEventListener("pointercancel", ZJ, !0))
                };
                window.addEventListener("pointerup", ZJ, !0), window.addEventListener("pointercancel", ZJ, !0)
              }(JJ.pointerId), !gJ(IJ)) return void pJ(qJ && nJ ? nJ : IJ);
            pJ(IJ);
            const [wJ, LJ] = null !== (ZJ = tJ.hudElements[IJ]) && void 0 !== ZJ ? ZJ : [0, 0], AJ = {
              dx: wJ,
              dy: LJ
            }, bJ = {
              skew: {
                x: 0,
                y: 0
              },
              box: hJ[IJ]
            };
            jJ.current = {
              id: IJ,
              pointerId: JJ.pointerId,
              startX: JJ.clientX,
              startY: JJ.clientY,
              origin: hJ[IJ],
              from: AJ,
              to: AJ,
              moved: !1,
              home: mZ(AJ) ? {
                centre: (0, fJ.d)(hJ[IJ]),
                anchor: bJ
              } : null,
              away: mZ(AJ) ? null : bJ,
              anchor: bJ,
              ringStyle: null,
              tapPick: qJ ? nJ : null
            }, JJ.currentTarget.setPointerCapture(JJ.pointerId)
          },
          onPointerMove: JJ => {
            const cJ = jJ.current;
            if (!cJ || cJ.pointerId !== JJ.pointerId) return;
            const sJ = JJ.clientX - cJ.startX,
              PJ = JJ.clientY - cJ.startY;
            if (!cJ.moved && Math.hypot(sJ, PJ) < 5) return;
            const hJ = !cJ.moved;
            var SJ, RJ;
            (cJ.moved = !0, hJ) && (cJ.ringStyle = null !== (SJ = null === (RJ = eJ.current) || void 0 === RJ ? void 0 : RJ.getAttribute("style")) && void 0 !== SJ ? SJ : null);
            const tJ = (0, fJ.A)(iJ.width, iJ.height, CJ);
            if (!cJ.home) {
              var gJ;
              cJ.to = {
                dx: 0,
                dy: 0
              }, ZJ(cJ.id, cJ.to);
              const JJ = xJ(cJ.id),
                eJ = null !== (gJ = wJ(cJ, JJ)) && void 0 !== gJ ? gJ : {
                  skew: {
                    x: 0,
                    y: 0
                  },
                  box: cJ.origin
                },
                sJ = (0, fJ.d)(cJ.origin);
              cJ.home = {
                centre: JJ ? (0, fJ.d)(JJ) : {
                  x: sJ.x - cJ.from.dx * iJ.width,
                  y: sJ.y - cJ.from.dy * iJ.height
                },
                anchor: eJ
              }
            }
            const pJ = cJ.home;
            let qJ = !1;
            const IJ = JJ => {
                qJ = !1;
                let eJ = (0, fJ.o)(JJ.box, sJ / FJ, PJ / FJ, tJ);
                const nJ = iJ.width / 2;
                if (WJ && Math.abs((0, fJ.d)(cJ.origin).x + eJ.x - nJ) <= 8 / FJ) {
                  const ZJ = nJ - (0, fJ.d)(cJ.origin).x,
                    sJ = (0, fJ.o)(JJ.box, ZJ, eJ.y, tJ);
                  qJ = Math.abs(sJ.x - ZJ) < .01, qJ && (eJ = sJ)
                }
                const xJ = (0, fJ.r)(cJ.from, eJ.x - JJ.skew.x, eJ.y - JJ.skew.y, iJ.width, iJ.height);
                cJ.to = XZ(xJ), cJ.anchor = JJ, ZJ(cJ.id, cJ.to)
              },
              LJ = (0, fJ.o)(pJ.anchor.box, sJ / FJ, PJ / FJ, tJ),
              AJ = nJ.current,
              bJ = (0, fJ.d)(cJ.origin),
              HJ = ((0, EJ.X)(cJ.id) ? 20 : 6) / FJ;
            if (Math.abs(bJ.x + LJ.x - pJ.centre.x) <= HJ && Math.abs(bJ.y + LJ.y - pJ.centre.y) <= HJ) cJ.to = {
              dx: 0,
              dy: 0
            }, cJ.anchor = pJ.anchor, qJ = WJ && Math.abs(pJ.centre.x - iJ.width / 2) < 1, ZJ(cJ.id, cJ.to);
            else if (cJ.away) IJ(cJ.away);
            else {
              var aJ;
              IJ(pJ.anchor), cJ.away = null !== (aJ = wJ(cJ, xJ(cJ.id))) && void 0 !== aJ ? aJ : pJ.anchor, IJ(cJ.away)
            }
            null === AJ || void 0 === AJ || AJ.classList.add("Shown"), null === AJ || void 0 === AJ || AJ.classList.toggle("Snapped", qJ), (JJ => {
              const ZJ = eJ.current;
              if (ZJ) {
                const {
                  skew: cJ,
                  box: eJ
                } = JJ.anchor;
                ZJ.style.left = eJ.left * FJ + "px", ZJ.style.top = eJ.top * FJ + "px", ZJ.style.width = (eJ.right - eJ.left) * FJ + "px", ZJ.style.height = (eJ.bottom - eJ.top) * FJ + "px", ZJ.style.translate = `${((JJ.to.dx-JJ.from.dx)*iJ.width+cJ.x)*FJ}px ${((JJ.to.dy-JJ.from.dy)*iJ.height+cJ.y)*FJ}px`
              }
            })(cJ)
          },
          onPointerUp: JJ => {
            LJ(JJ, !0)
          },
          onPointerCancel: JJ => {
            LJ(JJ, !1)
          }
        }
      }
    }
    var TZ = cJ(10218);

    function oZ(JJ, ZJ) {
      return Object.keys(JJ).filter((JJ => JJ !== ZJ)).map((ZJ => JJ[ZJ]))
    }

    function Jc(JJ) {
      return JJ.map((JJ => {
        let {
          id: ZJ,
          box: cJ
        } = JJ;
        return `${ZJ}:${cJ.left},${cJ.top},${cJ.right},${cJ.bottom}`
      })).join(";")
    }

    function Zc(JJ) {
      const ZJ = [],
        cJ = ZJ => (0, EJ.X)(ZJ) && !JJ.documentElement.classList.contains((0, TJ.G)(ZJ));
      for (const PJ of JJ.querySelectorAll(`[${GJ.f}]`)) {
        const JJ = cJ(PJ.getAttribute(GJ.f)) ? PJ.querySelector(".ScaleOnHover") : null,
          eJ = (null !== JJ && void 0 !== JJ ? JJ : PJ).getBoundingClientRect();
        (eJ.width > 0 || eJ.height > 0) && ZJ.push({
          id: PJ.getAttribute(GJ.f),
          box: (0, fJ.i)(eJ)
        })
      }
      const eJ = JJ => (0, fJ.D)(ZJ.filter((ZJ => {
          let {
            id: cJ
          } = ZJ;
          return JJ(cJ)
        })).map((JJ => {
          let {
            box: ZJ
          } = JJ;
          return ZJ
        }))),
        sJ = {};
      for (const PJ of new Set(ZJ.map((JJ => JJ.id)))) sJ[PJ] = eJ((JJ => JJ === PJ));
      for (const [PJ, xJ] of GJ.q) {
        const JJ = eJ((JJ => xJ.has(JJ)));
        JJ && (sJ[PJ] = JJ)
      }
      const nJ = JJ.querySelector(".TouchInventoryKeys"),
        WJ = nJ ? (0, fJ.i)(nJ.getBoundingClientRect()) : null;
      return {
        boxes: sJ,
        pieces: ZJ,
        pairHome: WJ
      }
    }

    function cc(JJ, ZJ, cJ) {
      const eJ = ZJ.right - ZJ.left,
        sJ = ZJ.bottom - ZJ.top;
      return YZ(JJ, "cluster", (ZJ => {
        const nJ = cJ => {
            ZJ(cJ);
            const eJ = [...JJ.querySelectorAll(`[${GJ.f}]:not(.HudPreviewGhost)`)].filter((JJ => GJ.c.has(JJ.getAttribute(GJ.f)))).map((JJ => (0, fJ.i)(JJ.getBoundingClientRect()))),
              sJ = (0, fJ.D)(eJ);
            return sJ ? {
              w: sJ.right - sJ.left,
              h: sJ.bottom - sJ.top
            } : null
          },
          WJ = JJ => !JJ || JJ.w <= eJ && JJ.h <= sJ,
          PJ = nJ(1),
          xJ = nJ(EJ.i);
        if (!PJ || WJ(xJ)) return EJ.i;
        const FJ = (JJ, ZJ, cJ) => ZJ > JJ ? 1 + (cJ - JJ) * (EJ.i - 1) / (ZJ - JJ) : EJ.i;
        let iJ = Math.floor(Math.min(EJ.i, FJ(PJ.w, xJ.w, eJ), FJ(PJ.h, xJ.h, sJ)) / cJ + 1e-6) * cJ;
        for (; iJ > 1 && !WJ(nJ(iJ));) iJ = Math.round(100 * (iJ - cJ)) / 100;
        return Math.max(1, iJ)
      }))
    }

    function ec(JJ) {
      VZ(document, JJ, {
        keysAbove: !1
      });
      const ZJ = parseFloat(getComputedStyle(JJ.documentElement).getPropertyValue("--touch-hotbar-ends-spare")),
        cJ = Number.isFinite(ZJ) && ZJ < 0;
      return VZ(document, JJ, {
        keysAbove: cJ
      }), (0, TZ.e)(JJ), cJ
    }

    function sc(JJ) {
      const ZJ = JJ.querySelector(".TouchInventoryKey.ShopKey");
      return null !== ZJ && "1" === getComputedStyle(ZJ).getPropertyValue("--touch-shop-above").trim()
    }

    function nc(JJ, ZJ) {
      let {
        layout: cJ,
        orientation: eJ,
        viewport: nJ,
        replicaKey: WJ,
        joystickFixed: PJ,
        busy: xJ
      } = ZJ;
      const [FJ, iJ] = (0, sJ.useState)(null), [hJ, SJ] = (0, sJ.useState)({
        boxes: {},
        pieces: []
      }), [RJ, CJ] = (0, sJ.useState)({
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }), [tJ, gJ] = (0, sJ.useState)(!1), [pJ, qJ] = (0, sJ.useState)(!1), [jJ, IJ] = (0, sJ.useState)(!1), wJ = (0, sJ.useCallback)((JJ => {
        qJ(JJ), JJ && IJ(!0)
      }), []), LJ = cJ.hudLayouts[eJ].hudSafe;
      (0, sJ.useLayoutEffect)((() => {
        const ZJ = JJ.current.contentDocument;
        ZJ.open(), ZJ.write("<!DOCTYPE html><html><head></head><body></body></html>"), ZJ.close(), iJ(ZJ)
      }), [JJ]);
      const AJ = (0, sJ.useCallback)((() => {
          FJ && ((0, UJ.F)(FJ), SJ(Zc(FJ)), CJ(function(JJ, ZJ) {
            const cJ = MZ(JJ),
              [eJ, sJ, nJ, WJ] = ZJ ? (0, TJ.w)(ZJ, window.innerWidth, window.innerHeight, cJ) : cJ;
            return {
              top: eJ,
              right: sJ,
              bottom: nJ,
              left: WJ
            }
          }(FJ, LJ)))
        }), [FJ, LJ]),
        bJ = (0, sJ.useCallback)((() => {
          FJ && gJ(ec(FJ))
        }), [FJ]),
        EJ = (0, sJ.useRef)((() => {}));
      return EJ.current = () => {
        bJ(), xJ() || AJ()
      }, (0, sJ.useLayoutEffect)((() => {
        if (FJ) return QZ(document, FJ, (() => {
          EJ.current()
        }), wJ)
      }), [FJ, wJ]), (0, sJ.useLayoutEffect)(bJ, [bJ, nJ]), (0, sJ.useLayoutEffect)((() => {
        FJ && (VZ(document, FJ, {
          keysAbove: tJ
        }), kZ(document, FJ, cJ, eJ, PJ), bJ(), AJ())
      }), [FJ, cJ, eJ, tJ, WJ, PJ, nJ, AJ, bJ]), (0, sJ.useEffect)((() => {
        var JJ;
        if (!FJ) return;
        const ZJ = new ResizeObserver((() => {
          xJ() || AJ()
        }));
        for (const cJ of FJ.querySelectorAll(`[${GJ.f}]`)) ZJ.observe(cJ);
        return null === (JJ = FJ.fonts) || void 0 === JJ || JJ.ready.then(AJ), () => {
          ZJ.disconnect()
        }
      }), [FJ, AJ, xJ, WJ]), {
        doc: FJ,
        boxes: hJ.boxes,
        pieces: hJ.pieces,
        insets: RJ,
        keysAbove: tJ,
        ready: pJ,
        settled: jJ
      }
    }
    const Wc = ["Above", "Below", "Left", "Right"];

    function Pc(JJ, ZJ, cJ, eJ, sJ) {
      const nJ = cJ[JJ],
        WJ = (nJ.left + nJ.right) / 2,
        PJ = (nJ.top + nJ.bottom) / 2,
        xJ = (7.5 * ZJ.length + 14) / eJ,
        FJ = 18 / eJ,
        iJ = {
          Above: {
            left: WJ - xJ / 2,
            top: nJ.top - FJ,
            right: WJ + xJ / 2,
            bottom: nJ.top
          },
          Below: {
            left: WJ - xJ / 2,
            top: nJ.bottom,
            right: WJ + xJ / 2,
            bottom: nJ.bottom + FJ
          },
          Left: {
            left: nJ.left - xJ,
            top: PJ - FJ / 2,
            right: nJ.left,
            bottom: PJ + FJ / 2
          },
          Right: {
            left: nJ.right,
            top: PJ - FJ / 2,
            right: nJ.right + xJ,
            bottom: PJ + FJ / 2
          }
        },
        hJ = oZ(cJ, JJ),
        SJ = {
          left: 0,
          top: 0,
          right: sJ.width,
          bottom: sJ.height
        };
      return Wc[(0, fJ.q)(Wc.map((JJ => iJ[JJ])), hJ, {
        bounds: SJ
      })]
    }

    function xc() {
      const [JJ, ZJ] = (0, rJ.b)();
      return (0, sJ.useMemo)((() => ({
        width: JJ,
        height: ZJ
      })), [JJ, ZJ])
    }

    function Fc(JJ) {
      var ZJ;
      const {
        layout: cJ,
        orientation: nJ,
        selected: WJ,
        onSelect: PJ,
        onMove: FJ,
        canMove: iJ,
        actionButtons: hJ,
        joystickFixed: SJ,
        presence: RJ,
        keyNames: tJ,
        maxHeight: gJ,
        fill: pJ = !1,
        apiRef: qJ
      } = JJ, {
        t: jJ
      } = (0, eJ.y)(), IJ = xc(), LJ = (null !== (ZJ = (0, CJ.h)("maxAuraLevel")) && void 0 !== ZJ ? ZJ : 0) > 0, AJ = cJ.hudLayouts[nJ], bJ = (0, sJ.useRef)(null), HJ = (0, sJ.useRef)(null), aJ = (0, sJ.useRef)(null), vJ = (0, sJ.useRef)(null), zJ = (0, sJ.useRef)(null), QJ = (0, sJ.useRef)(null), kJ = (0, mJ.b)(bJ).width, dJ = pJ ? 1 : kJ > 0 ? (0, fJ.x)(kJ, IJ.width, IJ.height, gJ) : 0, MJ = (0, sJ.useRef)((() => !1)), YJ = (0, sJ.useCallback)((() => MJ.current()), []), uJ = `${hJ}:${SJ}:${LJ}`, {
        doc: OJ,
        boxes: KJ,
        pieces: lJ,
        insets: NJ,
        keysAbove: yJ,
        ready: BJ,
        settled: rJ
      } = nc(aJ, {
        layout: cJ,
        orientation: nJ,
        viewport: IJ,
        replicaKey: uJ,
        joystickFixed: SJ,
        busy: YJ
      }), oJ = (0, sJ.useCallback)((JJ => {
        OJ && kZ(document, OJ, JJ, nJ, SJ)
      }), [OJ, nJ, SJ]), JZ = (0, sJ.useCallback)((JJ => {
        if (!OJ || !rJ) return null;
        oJ(JJ);
        const ZJ = ec(OJ),
          cJ = function(JJ, ZJ) {
            let {
              boxes: cJ,
              pieces: eJ,
              pairHome: sJ
            } = JJ;
            const nJ = eJ.find((JJ => GJ.o.has(JJ.id)));
            if (!nJ || !sJ) return cJ;
            const WJ = (0, fJ.d)(sJ),
              PJ = ZJ(nJ.id),
              xJ = lZ(nJ.box) / PJ / 2,
              FJ = (nJ.box.bottom - nJ.box.top) / PJ / 2;
            return {
              ...cJ,
              inventory: {
                left: WJ.x - xJ,
                top: WJ.y - FJ,
                right: WJ.x + xJ,
                bottom: WJ.y + FJ
              }
            }
          }(Zc(OJ), (ZJ => (0, EJ.I)(JJ, nJ, ZJ)[2]));
        return {
          boxes: cJ,
          keysAbove: ZJ,
          shopAlone: sc(OJ)
        }
      }), [OJ, rJ, oJ, nJ]), ZZ = (0, sJ.useRef)(null), cZ = (0, sJ.useRef)(null), eZ = (0, sJ.useRef)(cJ);
      eZ.current = cJ;
      const sZ = (0, sJ.useCallback)((() => {
        null !== ZZ.current && (cancelAnimationFrame(ZZ.current), ZZ.current = null)
      }), []);
      (0, sJ.useEffect)((() => sZ), [cJ, sZ]);
      const nZ = (0, sJ.useRef)(-1 / 0),
        {
          lockable: WZ
        } = JJ,
        PZ = (0, sJ.useCallback)((JJ => {
          if (oJ(JJ), nZ.current = performance.now(), !rJ || 0 === cJ.hudLayouts[nJ].hudLocked.length) return;
          const ZJ = cJ;
          sZ(), ZZ.current = requestAnimationFrame((() => {
            var cJ;
            if (ZZ.current = null, eZ.current !== ZJ) return;
            const eJ = (null === (cJ = cZ.current) || void 0 === cJ ? void 0 : cJ.from) === ZJ ? cZ.current.measured : JZ(ZJ);
            eJ && (cZ.current = {
              from: ZJ,
              measured: eJ
            }), oJ(eJ ? yZ(ZJ, JJ, nJ, IJ, JZ, {
              canKeep: WZ,
              passes: 1,
              before: eJ
            }) : JJ)
          }))
        }), [oJ, rJ, cJ, nJ, IJ, JZ, WZ, sZ]),
        xZ = UZ({
          preview: (JJ, ZJ) => {
            ZJ ? PZ((0, EJ.qb)(cJ, nJ, JJ, ZJ)) : (sZ(), oJ(cJ))
          },
          stageRef: HJ,
          ringRef: vJ,
          centreLineRef: zJ,
          snapCentre: cJ.hudSnapCentre,
          ready: rJ,
          measure: JJ => {
            const ZJ = OJ && BJ ? Zc(OJ).boxes[JJ] : void 0;
            return ZJ && (0, fJ.j)(ZJ, IJ.width, IJ.height) ? ZJ : null
          },
          k: dJ,
          viewport: IJ,
          boxes: KJ,
          pieces: lJ,
          selected: WJ,
          insets: NJ,
          layout: AJ,
          canMove: iJ,
          onSelect: PJ,
          onMove: (JJ, ZJ, cJ) => {
            sZ(), FJ(JJ, ZJ, cJ)
          }
        });
      (0, sJ.useLayoutEffect)((() => {
        MJ.current = xZ.busy
      }), [xZ.busy]);
      const FZ = (0, sJ.useRef)([]),
        iZ = (0, sJ.useRef)(AJ.hudElements);
      (0, sJ.useEffect)((() => {
        for (const sJ of Object.keys(AJ.hudElements)) {
          var JJ, ZJ, cJ, eJ;
          (null !== (JJ = null === (ZJ = AJ.hudElements[sJ]) || void 0 === ZJ ? void 0 : ZJ[2]) && void 0 !== JJ ? JJ : 1) > (null !== (cJ = null === (eJ = iZ.current[sJ]) || void 0 === eJ ? void 0 : eJ[2]) && void 0 !== cJ ? cJ : 1) && iJ(sJ) && !(0, UJ.D)(sJ, AJ.hudElements[sJ]) && FZ.current.push(...(0, GJ.H)(sJ, yJ, iJ))
        }
        iZ.current = AJ.hudElements
      }), [AJ.hudElements, iJ, yJ]), (0, sJ.useEffect)((() => {
        if (!BJ) return;
        const JJ = (0, fJ.A)(IJ.width, IJ.height, NJ);
        for (const cJ of (0, GJ.F)(FZ.current.splice(0), KJ, JJ, iJ)) {
          const eJ = KJ[cJ];
          if (!eJ || xZ.busy() || !(0, fJ.j)(eJ, IJ.width, IJ.height)) continue;
          const sJ = (0, fJ.C)(eJ, JJ);
          if (0 !== sJ.x || 0 !== sJ.y) {
            var ZJ;
            const [JJ, eJ] = null !== (ZJ = AJ.hudElements[cJ]) && void 0 !== ZJ ? ZJ : [0, 0];
            FJ(cJ, JJ + sJ.x / IJ.width, eJ + sJ.y / IJ.height)
          }
        }
      }), [KJ, BJ]), (0, sJ.useImperativeHandle)(qJ, (() => ({
        setScale: (JJ, ZJ) => {
          PZ((0, EJ.qb)(cJ, nJ, JJ, {
            scale: ZJ
          }))
        },
        setKeyStyle: JJ => {
          oJ({
            ...cJ,
            ...JJ
          })
        },
        keepLocks: (JJ, ZJ) => (sZ(), yZ(JJ, ZJ, nJ, IJ, JZ, {
          canKeep: WZ
        })),
        setSafe: JJ => {
          const ZJ = (0, TJ.w)(JJ, IJ.width, IJ.height, MZ(null !== OJ && void 0 !== OJ ? OJ : document));
          PZ((0, EJ.sb)(cJ, nJ, JJ)), QJ.current && (QJ.current.style.inset = ZJ.map((JJ => JJ * dJ + "px")).join(" "))
        }
      })), [oJ, PZ, JZ, sZ, WZ, OJ, cJ, nJ, IJ, dJ]);
      const hZ = (0, EJ.v)(AJ.hudElements),
        SZ = WJ ? KJ[WJ] : void 0,
        RZ = WJ ? (0, GJ.B)(WJ, hJ, jJ, tJ) : "",
        CZ = (0, LZ.f)(IJ.width, IJ.height),
        tZ = WJ ? (0, XJ.f)(WJ, lJ, AJ, CZ) : [],
        gZ = new Set((0, UJ.w)(AJ.hudElements)),
        pZ = (0, UJ.L)(AJ, (0, UJ.J)(RJ.rowIcons)).state,
        jZ = tZ.join(),
        wZ = (0, sJ.useRef)(JJ.onReady);
      wZ.current = JJ.onReady, (0, sJ.useEffect)((() => {
        var JJ;
        null === (JJ = wZ.current) || void 0 === JJ || JJ.call(wZ, rJ)
      }), [rJ]);
      const AZ = (0, sJ.useRef)(JJ.onMeasured);
      (0, sJ.useLayoutEffect)((() => {
        AZ.current = JJ.onMeasured
      }));
      const bZ = (0, sJ.useRef)({
          layout: null,
          input: "",
          caps: {}
        }),
        EZ = [Jc(lJ), IJ.width, IJ.height, NJ.top, NJ.right, NJ.bottom, NJ.left, BJ, uJ].join("|");
      (0, sJ.useEffect)((() => {
        const JJ = jZ ? jZ.split(",") : [],
          ZJ = () => {
            var ZJ;
            null === (ZJ = AZ.current) || void 0 === ZJ || ZJ.call(AZ, KJ, JJ, bZ.current.caps)
          };
        let cJ;
        const eJ = () => {
          const JJ = eZ.current;
          if (!OJ || JJ === bZ.current.layout && EZ === bZ.current.input) return !1;
          const sJ = nZ.current + 250 - performance.now();
          return JJ === bZ.current.layout && (sJ > 0 || YJ()) ? (cJ = setTimeout((() => {
            eJ() && ZJ()
          }), Math.max(sJ, 62.5)), !1) : (bZ.current = {
            layout: JJ,
            input: EZ,
            caps: {
              hotbar: uZ(OJ, IZ),
              cluster: cc(OJ, (0, fJ.A)(IJ.width, IJ.height, NJ), IZ)
            }
          }, !0)
        };
        return eJ(), ZJ(), () => {
          clearTimeout(cJ)
        }
      }), [KJ, jZ, OJ, IJ, NJ, EZ, YJ]);
      const HZ = JJ => ({
        left: JJ.left * dJ,
        top: JJ.top * dJ,
        width: (JJ.right - JJ.left) * dJ,
        height: (JJ.bottom - JJ.top) * dJ
      });
      return (0, wJ.jsx)("div", {
        ref: bJ,
        className: xJ()("HudPreviewBox", {
          Fill: pJ
        }),
        style: {
          height: IJ.height * dJ
        },
        children: (0, wJ.jsxs)("div", {
          ref: HJ,
          className: "HudPreviewStage",
          style: {
            width: IJ.width * dJ,
            height: IJ.height * dJ
          },
          children: [(0, wJ.jsx)("iframe", {
            ref: aJ,
            className: "HudPreviewFrame",
            title: jJ("hudLayout:preview"),
            "aria-hidden": !0,
            tabIndex: -1,
            style: {
              width: IJ.width,
              height: IJ.height,
              transform: `scale(${dJ})`
            }
          }), OJ && (0, DJ.createPortal)((0, wJ.jsx)(qZ, {
            presence: RJ,
            portraitPhone: CZ,
            hidden: hZ,
            actionButtons: hJ,
            joystickFixed: SJ,
            keysAbove: yJ,
            auraBar: LJ,
            trayState: pZ,
            moved: gZ
          }), OJ.body), (0, wJ.jsxs)("div", {
            className: "HudPreviewOverlay",
            ...xZ.handlers,
            children: [(0, wJ.jsx)("div", {
              ref: QJ,
              className: "HudPreviewSafeZone",
              style: {
                top: NJ.top * dJ,
                right: NJ.right * dJ,
                bottom: NJ.bottom * dJ,
                left: NJ.left * dJ
              }
            }), lJ.map(((JJ, ZJ) => {
              let {
                id: cJ,
                box: eJ
              } = JJ;
              return (0, wJ.jsx)("div", {
                className: "HudPreviewHandle",
                style: HZ((0, fJ.p)(eJ, 40 / dJ))
              }, `${cJ}:${ZJ}`)
            })), AJ.hudLocked.map((JJ => {
              const ZJ = KJ[JJ];
              return ZJ && (0, wJ.jsx)("span", {
                className: "HudPreviewLockBadge",
                style: {
                  left: ZJ.right * dJ,
                  top: ZJ.top * dJ
                },
                children: (0, wJ.jsx)(VJ.e, {
                  name: "lock"
                })
              }, JJ)
            })), (0, wJ.jsx)("div", {
              ref: zJ,
              className: "HudPreviewCentreLine",
              style: {
                left: IJ.width / 2 * dJ
              }
            }), WJ && SZ && (0, wJ.jsx)("div", {
              ref: vJ,
              className: xJ()("HudPreviewRing", {
                Fixed: !iJ(WJ),
                Overlap: tZ.length > 0
              }),
              style: HZ(SZ),
              children: (0, wJ.jsx)("span", {
                className: xJ()("HudPreviewRingLabel", Pc(WJ, RZ, KJ, dJ, IJ)),
                children: RZ
              })
            })]
          })]
        })
      })
    }

    function ic(JJ, ZJ) {
      (0, sJ.useEffect)((() => {
        var cJ;
        null === (cJ = JJ.current) || void 0 === cJ || cJ.toggleAttribute("inert", ZJ)
      }), [JJ, ZJ])
    }
    const hc = "hudFullScreen";

    function Sc(JJ) {
      let {
        onScale: ZJ,
        onHidden: cJ,
        onReset: nJ,
        locked: WJ,
        lockable: PJ,
        onLocked: xJ,
        onClose: iJ,
        ...hJ
      } = JJ;
      const {
        t: SJ
      } = (0, eJ.y)(), RJ = (0, sJ.useRef)(null);
      (0, BJ.r)("popup", RJ, iJ),
      function(JJ) {
        const ZJ = (0, sJ.useRef)(JJ);
        ZJ.current = JJ, (0, sJ.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [hc]: !0
          }, "");
          let JJ = !1;
          const cJ = () => {
            JJ = !0, ZJ.current()
          };
          return window.addEventListener("popstate", cJ), () => {
            var ZJ;
            window.removeEventListener("popstate", cJ), !JJ && null !== (ZJ = window.history.state) && void 0 !== ZJ && ZJ[hc] && window.history.back()
          }
        }), [])
      }(iJ), (0, sJ.useEffect)((() => {
        function JJ(JJ) {
          "Escape" === JJ.key && (JJ.stopPropagation(), iJ())
        }
        return window.addEventListener("keydown", JJ, !0), () => {
          window.removeEventListener("keydown", JJ, !0)
        }
      }), [iJ]);
      const {
        selected: CJ
      } = hJ, tJ = (0, sJ.useRef)(null), gJ = (0, sJ.useRef)(null), [pJ, qJ] = (0, sJ.useState)(!1);
      ic(gJ, !pJ);
      const [jJ, IJ] = (0, sJ.useState)(null), [LJ, AJ] = (0, sJ.useState)([]), [bJ, EJ] = jZ(), HJ = (0, sJ.useRef)(hJ.selected);
      HJ.current = hJ.selected;
      const aJ = (0, sJ.useRef)({}),
        vJ = (0, sJ.useCallback)((() => {
          const JJ = tJ.current;
          JJ && IJ(function(JJ, ZJ, cJ) {
            var eJ;
            const {
              innerWidth: sJ,
              innerHeight: nJ
            } = window, WJ = JJ.offsetWidth, PJ = JJ.offsetHeight, xJ = Math.max(dZ()[0], 6), FJ = [];
            for (const SJ of [xJ, .2 * nJ, .5 * nJ - PJ / 2, .33 * nJ])
              for (const JJ of [.5, .3, .7]) FJ.push({
                left: Math.max(0, Math.min(sJ - WJ - 6, Math.max(6, sJ * JJ - WJ / 2))),
                top: SJ
              });
            const iJ = FJ.map((JJ => ({
                left: JJ.left - 6,
                top: JJ.top - 6,
                right: JJ.left + WJ + 6,
                bottom: JJ.top + PJ + 6
              }))),
              hJ = oZ(ZJ, cJ);
            return FJ[(0, fJ.q)(iJ, hJ, {
              avoid: cJ && null !== (eJ = ZJ[cJ]) && void 0 !== eJ ? eJ : null
            })]
          }(JJ, aJ.current, HJ.current))
        }), []),
        zJ = (0, sJ.useCallback)(((JJ, ZJ, cJ) => {
          AJ(ZJ), EJ(cJ), aJ.current = JJ, vJ()
        }), [vJ, EJ]);
      return (0, sJ.useLayoutEffect)(vJ, [hJ.selected, vJ]), (0, DJ.createPortal)((0, wJ.jsxs)("div", {
        ref: RJ,
        className: "HudFullScreenEditor",
        children: [(0, wJ.jsx)(Fc, {
          ...hJ,
          maxHeight: window.innerHeight,
          fill: !0,
          onMeasured: zJ,
          onReady: qJ,
          lockable: PJ
        }), (0, wJ.jsxs)("div", {
          ref: tJ,
          className: "HudFullScreenToolbar",
          style: null === jJ ? void 0 : {
            left: jJ.left,
            top: jJ.top,
            transform: "none"
          },
          children: [(0, wJ.jsx)("div", {
            ref: gJ,
            className: "HudFullScreenControls",
            children: (0, wJ.jsx)(wZ, {
              selected: CJ,
              layout: hJ.layout.hudLayouts[hJ.orientation],
              actionButtons: hJ.actionButtons,
              keyNames: hJ.keyNames,
              overlaps: LJ,
              scaleCaps: bJ,
              onScale: ZJ,
              onHidden: cJ,
              onReset: nJ,
              locked: WJ,
              lockable: PJ,
              onLocked: xJ,
              joystickFixed: hJ.joystickFixed
            })
          }), (0, wJ.jsx)(FJ.e, {
            className: "HudFullScreenDone",
            onClick: iJ,
            padDefaultFocus: !0,
            children: SJ("hudLayout:done")
          })]
        })]
      }), document.body)
    }
    var Rc = cJ(10232);
    const Cc = [{
      colour: cJ(3527).b,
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

    function tc(JJ) {
      let {
        colour: ZJ,
        previewApi: cJ
      } = JJ;
      const {
        t: nJ
      } = (0, eJ.y)(), [WJ, PJ] = (0, sJ.useState)(null), xJ = (0, sJ.useRef)(null), FJ = (0, sJ.useRef)(), iJ = (0, sJ.useRef)(!1), hJ = (0, sJ.useCallback)((() => {
        clearTimeout(FJ.current), null !== xJ.current && ((0, EJ.fb)(xJ.current), xJ.current = null)
      }), []);
      return (0, sJ.useEffect)((() => hJ), [hJ]), (0, wJ.jsx)(Rc.c, {
        label: nJ("hudLayout:keyColour"),
        value: null !== WJ && void 0 !== WJ ? WJ : ZJ,
        swatches: Cc.map((JJ => ({
          colour: JJ.colour,
          label: nJ(`hudLayout:keyColour_${JJ.name}`)
        }))),
        customLabel: nJ("hudLayout:keyColourCustom"),
        onChange: JJ => {
          var ZJ;
          xJ.current = JJ, PJ(JJ), null === (ZJ = cJ.current) || void 0 === ZJ || ZJ.setKeyStyle({
            hudKeyColour: JJ
          }), clearTimeout(FJ.current), FJ.current = setTimeout((() => {
            hJ(), PJ(null)
          }), 250), iJ.current || (iJ.current = !0, (0, AJ.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: "colour"
          }))
        }
      })
    }
    const gc = JJ => `${Math.round(100*JJ)}%`;

    function pc(JJ) {
      let {
        info: ZJ,
        tuple: cJ,
        props: sJ
      } = JJ;
      const {
        t: nJ
      } = (0, eJ.y)();
      return (0, wJ.jsx)(RJ.f, {
        name: nJ("hudLayout:size"),
        min: EJ.m,
        max: EJ.i,
        step: IZ,
        initValue: cJ[2],
        disabled: sJ.locked.has(ZJ.id),
        selectableMax: sJ.scaleCaps[ZJ.id],
        cappedNote: nJ("hudLayout:sizeCapped"),
        format: gc,
        onChange: JJ => {
          sJ.onScalePreview(ZJ.id, JJ)
        },
        onChangeComplete: JJ => {
          sJ.onScale(ZJ.id, JJ)
        }
      })
    }

    function qc(JJ) {
      const {
        t: ZJ
      } = (0, eJ.y)(), {
        present: cJ,
        elements: nJ,
        selected: WJ,
        onSelect: PJ,
        onHidden: FJ,
        onReset: iJ,
        note: hJ,
        actionButtons: SJ,
        keyNames: RJ,
        sizeBesidePreview: CJ,
        locked: tJ,
        lockable: gJ,
        onLocked: pJ
      } = JJ, {
        rowIconsOpen: qJ,
        onRowIconsOpen: jJ
      } = JJ, IJ = (0, sJ.useRef)(null), LJ = null !== WJ && (qJ || !(0, EJ.X)(WJ));
      return (0, sJ.useEffect)((() => {
        var JJ;
        const ZJ = WJ ? null === (JJ = IJ.current) || void 0 === JJ ? void 0 : JJ.querySelector(`[data-hud-row="${WJ}"]`) : null;
        if (!ZJ) return;
        const cJ = ZJ.closest(".SettingsMenuRight"),
          eJ = performance.now();
        let sJ = null;
        const nJ = () => {
            clearInterval(xJ), null === cJ || void 0 === cJ || cJ.removeEventListener("scroll", PJ)
          },
          PJ = () => {
            rZ() || nJ()
          },
          xJ = setInterval((() => {
            const JJ = performance.now();
            JJ - eJ > 1500 ? nJ() : rZ() ? sJ = null : null === sJ ? sJ = JJ : JJ - sJ >= 150 && (nJ(), function(JJ) {
              var ZJ;
              const cJ = JJ.closest(".SettingsMenuRight"),
                eJ = null === (ZJ = JJ.closest(".HudLayoutSettings")) || void 0 === ZJ ? void 0 : ZJ.querySelector(".HudLayoutPreviewBox");
              if (!cJ || !eJ) return;
              const sJ = eJ.getBoundingClientRect().bottom + 8,
                nJ = cJ.getBoundingClientRect().bottom - 8,
                WJ = JJ.getBoundingClientRect();
              WJ.top < sJ ? cJ.scrollBy({
                top: WJ.top - sJ,
                behavior: "smooth"
              }) : WJ.bottom > nJ && cJ.scrollBy({
                top: Math.min(WJ.bottom - nJ, WJ.top - sJ),
                behavior: "smooth"
              })
            }(ZJ))
          }), 50);
        return null === cJ || void 0 === cJ || cJ.addEventListener("scroll", PJ, {
          passive: !0
        }), nJ
      }), [WJ, LJ]), (0, wJ.jsx)("div", {
        ref: IJ,
        className: "SettingBoxGroup HudElementList",
        children: GJ.m.filter((JJ => cJ.has(JJ.id) && (qJ || !(0, EJ.X)(JJ.id)))).map((cJ => {
          const eJ = (0, EJ.K)(nJ, cJ.id),
            sJ = (0, EJ.y)(nJ, cJ.id),
            IJ = cJ.id === WJ,
            LJ = cJ.scale && !CJ,
            AJ = hJ(cJ.id, IJ);
          return (0, wJ.jsxs)("div", {
            "data-hud-row": cJ.id,
            className: xJ()("SettingBox HudElementRow", {
              Open: IJ,
              Hidden: sJ,
              Child: void 0 !== cJ.parent,
              Grandchild: (0, GJ.t)(cJ.id).length > 1
            }),
            children: [(0, wJ.jsxs)("div", {
              className: "HudElementRowHead",
              children: [(0, wJ.jsx)("button", {
                type: "button",
                className: "HudElementRowName",
                "aria-expanded": LJ ? IJ : void 0,
                onClick: () => {
                  PJ(cJ.id)
                },
                children: (0, wJ.jsxs)("span", {
                  className: "HudElementRowLabel",
                  children: [(0, GJ.B)(cJ.id, SJ, ZJ, RJ), cJ.scale && 1 !== eJ[2] && !(IJ && LJ) && (0, wJ.jsxs)(wJ.Fragment, {
                    children: [" ", (0, wJ.jsx)("span", {
                      className: "HudElementRowSize",
                      children: gc(eJ[2])
                    })]
                  }), LJ && (0, wJ.jsxs)(wJ.Fragment, {
                    children: [" ", (0, wJ.jsx)("span", {
                      className: "HudElementRowChevron",
                      children: "\u25be"
                    })]
                  })]
                })
              }), (0, wJ.jsx)(YJ, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: cJ.id,
                actionButtons: SJ,
                keyNames: RJ,
                locked: tJ.has(cJ.id),
                lockable: gJ(cJ.id),
                onLocked: pJ
              }), "menu" === cJ.id && (0, wJ.jsx)(uJ, {
                className: "HudElementRowIcon",
                open: qJ,
                name: (0, GJ.B)(cJ.id, SJ, ZJ, RJ),
                onToggle: jJ
              }), "menu" !== cJ.id && (0, wJ.jsx)(dJ, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: cJ.id,
                elements: nJ,
                actionButtons: SJ,
                keyNames: RJ,
                onHidden: FJ
              }), (0, wJ.jsx)(MJ, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                onlyWhenMoved: !0,
                locked: tJ.has(cJ.id),
                id: cJ.id,
                elements: nJ,
                actionButtons: SJ,
                keyNames: RJ,
                onReset: iJ
              })]
            }), IJ && LJ && (0, wJ.jsx)(pc, {
              info: cJ,
              tuple: eJ,
              props: JJ
            }), AJ && (0, wJ.jsx)("div", {
              className: "HudElementNote",
              children: AJ
            })]
          }, cJ.id)
        }))
      })
    }

    function jc(JJ) {
      let {
        preview: ZJ,
        quick: cJ,
        onFullScreen: nJ,
        resting: WJ,
        onSidePanel: PJ
      } = JJ;
      const {
        t: xJ
      } = (0, eJ.y)(), iJ = xc(), hJ = (0, sJ.useRef)(null), {
        width: SJ
      } = (0, mJ.b)(hJ), RJ = Math.floor(iJ.width * Math.min(1, ZJ.maxHeight / iJ.height)), CJ = SJ - RJ - 12, tJ = CJ >= 130, gJ = SJ > 0;
      (0, sJ.useEffect)((() => {
        gJ && PJ(tJ)
      }), [gJ, tJ, PJ]);
      const pJ = (0, fJ.x)(tJ ? RJ : SJ, iJ.width, iJ.height, ZJ.maxHeight),
        qJ = WJ ? (0, wJ.jsx)("div", {
          className: "HudPreviewResting",
          style: {
            height: iJ.height * pJ
          }
        }) : (0, wJ.jsx)(Fc, {
          ...ZJ
        }),
        jJ = JJ => (0, wJ.jsxs)(FJ.X, {
          className: "HudLayoutFullScreenButton",
          ariaLabel: xJ("hudLayout:fullScreen"),
          analyticsClick: {
            id: "hud_layout.full_screen"
          },
          onClick: nJ,
          children: [(0, wJ.jsx)(VJ.e, {
            name: "expand"
          }), JJ && (0, wJ.jsx)("span", {
            children: xJ("hudLayout:fullScreen")
          })]
        });
      return (0, wJ.jsxs)("div", {
        ref: hJ,
        className: "SettingBox HudLayoutPreviewBox",
        children: [SJ > 0 && tJ && (0, wJ.jsxs)("div", {
          className: "HudLayoutPreviewRow",
          children: [(0, wJ.jsx)("div", {
            style: {
              width: RJ
            },
            children: qJ
          }), (0, wJ.jsx)("div", {
            className: "HudLayoutSidePanel",
            children: (0, wJ.jsx)(wZ, {
              selected: ZJ.selected,
              ...cJ,
              joystickFixed: ZJ.joystickFixed,
              extra: jJ(!ZJ.selected || CJ >= 278)
            })
          })]
        }), SJ > 0 && !tJ && (0, wJ.jsxs)(wJ.Fragment, {
          children: [qJ, (0, wJ.jsx)("div", {
            className: "HudLayoutCornerButton",
            children: jJ(!1)
          })]
        })]
      })
    }
    var Ic = cJ(5199),
      wc = cJ(3520),
      Lc = cJ(3467);
    const Ac = JJ => {
      const ZJ = TJ.q * ("sides" === JJ ? window.innerWidth : window.innerHeight);
      return Math.min(64, 2 * Math.floor(ZJ / 2))
    };

    function bc(JJ, ZJ, cJ) {
      const [eJ, sJ, nJ, WJ] = JJ;
      return "sides" === ZJ ? [eJ, cJ, nJ, cJ] : [cJ, sJ, cJ, WJ]
    }
    const Ec = [null, null, null, null],
      Hc = JJ => `${JJ}px`;

    function ac(JJ) {
      let {
        safe: ZJ,
        onPreview: cJ,
        onCommit: nJ
      } = JJ;
      const {
        t: WJ
      } = (0, eJ.y)(), PJ = (0, TJ.w)(null !== ZJ && void 0 !== ZJ ? ZJ : Ec, window.innerWidth, window.innerHeight, MZ(document).map(Math.round)), xJ = (0, sJ.useRef)(null !== ZJ && void 0 !== ZJ ? ZJ : Ec);
      xJ.current = null !== ZJ && void 0 !== ZJ ? ZJ : Ec;
      const iJ = JJ => {
        const ZJ = Math.min(Ac(JJ), "sides" === JJ ? Math.max(PJ[1], PJ[3]) : Math.max(PJ[0], PJ[2]));
        return (0, wJ.jsx)(RJ.f, {
          name: WJ("sides" === JJ ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
          min: 0,
          max: Ac(JJ),
          step: 2,
          initValue: ZJ,
          format: Hc,
          onChange: ZJ => {
            cJ(bc(xJ.current, JJ, ZJ))
          },
          onChangeComplete: eJ => {
            if (eJ === ZJ) return void cJ(xJ.current);
            const sJ = bc(xJ.current, JJ, eJ);
            xJ.current = sJ, nJ(sJ), (0, AJ.reportAnalyticsClick)({
              id: "hud_layout.safe_zone",
              value: JJ
            })
          }
        })
      };
      return (0, wJ.jsxs)("div", {
        className: "SettingBoxGroup HudSafeZone",
        children: [(0, wJ.jsxs)("div", {
          className: "SettingBox HudSafeZoneHeader",
          children: [(0, wJ.jsx)("div", {
            children: WJ("hudLayout:safeZone")
          }), (0, wJ.jsx)(FJ.X, {
            active: null === ZJ,
            pressed: null === ZJ,
            onClick: () => {
              nJ(null)
            },
            children: WJ("hudLayout:safeZoneAuto")
          })]
        }), iJ("sides"), iJ("ends")]
      })
    }
    const vc = {
      cluster: "hudLayout:clusterNote",
      inventory: "hudLayout:inventoryNote",
      menu: "hudLayout:menuNote",
      arrows: "hudLayout:arrowsNote",
      sprint: "hudLayout:sprintNote",
      effects: "hudLayout:effectsNote",
      zoom: "hudLayout:zoomNote",
      drop: "hudLayout:dropNote"
    };

    function zc() {
      const {
        t: JJ
      } = (0, eJ.y)(), ZJ = (0, EJ.ob)(), {
        clientEscMenuOptions: cJ
      } = (0, iJ.n)(["clientEscMenuOptions"]), nJ = (0, HJ.h)(), WJ = ZJ.hudLayouts[nJ], [PJ, xJ] = (0, sJ.useState)(null), {
        rowIconsOpen: hJ,
        onRowIconsOpen: SJ,
        select: CJ
      } = function(JJ, ZJ) {
        const [cJ, eJ] = (0, sJ.useState)((() => EJ.N.some((ZJ => void 0 !== JJ.hudElements[ZJ] || JJ.hudLocked.includes(ZJ))))), nJ = (0, sJ.useCallback)((JJ => {
          ZJ(JJ), (0, EJ.X)(JJ) && eJ(!0)
        }), [ZJ]);
        return {
          rowIconsOpen: cJ,
          onRowIconsOpen: eJ,
          select: nJ
        }
      }(WJ, xJ), [tJ, gJ] = (0, sJ.useState)([]), [pJ, qJ] = (0, sJ.useState)(null), [jJ, IJ] = jZ(), LJ = (0, sJ.useCallback)(((JJ, ZJ, cJ) => {
        gJ(ZJ), IJ(cJ);
        const eJ = Object.keys(JJ);
        qJ((JJ => (null === JJ || void 0 === JJ ? void 0 : JJ.size) === eJ.length && eJ.every((ZJ => JJ.has(ZJ))) ? JJ : new Set(eJ)))
      }), [IJ]), {
        gameState: bJ
      } = (0, iJ.n)(["gameState"]), aJ = (0, wc.h)(), zJ = (0, Lc.m)(), [QJ] = (0, sJ.useState)((() => {
        var JJ, ZJ, cJ, eJ;
        return "inGame" === bJ ? (0, ZZ.s)(document, aJ, {
          rightOfCamera: null !== (JJ = null === (ZJ = zJ.rightOfCamera) || void 0 === ZJ ? void 0 : ZJ.icon) && void 0 !== JJ ? JJ : null,
          leftEnd: null !== (cJ = null === (eJ = zJ.leftEnd) || void 0 === eJ ? void 0 : eJ.icon) && void 0 !== cJ ? cJ : null
        }) : ZZ.c
      })), VJ = (0, sJ.useRef)(null), kJ = (0, sJ.useRef)(null), dJ = function(JJ) {
        const [ZJ, cJ] = (0, sJ.useState)((() => .4 * window.innerHeight));
        return (0, sJ.useLayoutEffect)((() => {
          var ZJ;
          const eJ = null === (ZJ = JJ.current) || void 0 === ZJ ? void 0 : ZJ.closest(".SettingsMenuRight");
          if (!eJ) return;
          const sJ = () => {
            const JJ = eJ.clientHeight < Qc ? .4 : .5;
            cJ(Math.max(80, eJ.clientHeight * JJ - 24))
          };
          sJ();
          const nJ = new ResizeObserver(sJ);
          return nJ.observe(eJ), () => {
            nJ.disconnect()
          }
        }), [JJ]), ZJ
      }(kJ), MJ = (0, Ic.t)(cJ.joystickMode), YJ = cJ.touchActionButtons, uJ = (0, sJ.useMemo)((() => (0, ZZ.p)(QJ, YJ)), [QJ, YJ]), OJ = (0, sJ.useMemo)((() => new Set((0, ZZ.o)(QJ, YJ).map((JJ => ZZ.f[JJ])))), [QJ, YJ]);
      (0, sJ.useEffect)((() => {
        (0, AJ.reportAnalyticsClick)({
          id: "hud_layout.open"
        })
      }), []);
      const [KJ, lJ] = (0, sJ.useState)(!1), [DJ, BJ] = (0, sJ.useState)(!1), rJ = (0, sJ.useRef)(null);
      ic(rJ, !DJ);
      const [mJ, fJ] = (0, sJ.useState)(!1), XJ = (0, sJ.useCallback)((() => {
        fJ(!1)
      }), []), TJ = (0, sJ.useMemo)((() => new Set(WJ.hudLocked)), [WJ.hudLocked]), oJ = JJ => {
        var ZJ, cJ;
        const eJ = (0, EJ.s)(),
          sJ = JJ(eJ);
        (0, EJ.lb)(null !== (ZJ = null === (cJ = VJ.current) || void 0 === cJ ? void 0 : cJ.keepLocks(eJ, sJ)) && void 0 !== ZJ ? ZJ : sJ)
      }, JZ = (JJ, ZJ) => {
        oJ((cJ => (0, EJ.qb)(cJ, nJ, JJ, ZJ)))
      }, cZ = (JJ, ZJ, cJ) => {
        JZ(JJ, {
          dx: ZJ,
          dy: cJ
        }), (0, AJ.reportAnalyticsClick)({
          id: "hud_layout.edit",
          value: `move:${JJ}`
        })
      }, eZ = (JJ, ZJ) => {
        oJ((cJ => (0, EJ.rb)(cJ, nJ, JJ, ZJ)))
      }, sZ = JJ => {
        const ZJ = GJ.i[JJ];
        return (ZJ.move || ZJ.scale) && ("joystick" !== JJ || MJ) && !(0, UJ.D)(JJ, WJ.hudElements[JJ])
      }, nZ = JJ => GJ.i[JJ].move && ("joystick" !== JJ || MJ) && !TJ.has(JJ), WZ = new Set(GJ.m.map((JJ => JJ.id)).filter((JJ => {
        const ZJ = (0, EJ.X)(JJ) && !QJ.rowIcons.includes(JJ) || EJ.B[JJ].hiddenByDefault && !(0, ZZ.n)(QJ, JJ);
        return null === pJ || pJ.has(JJ) || (0, EJ.y)(WJ.hudElements, JJ) && !ZJ
      }))), PZ = {
        present: WZ,
        actionButtons: YJ,
        keyNames: uJ,
        scaleCaps: jJ,
        sizeBesidePreview: KJ,
        elements: WJ.hudElements,
        selected: PJ,
        onSelect: CJ,
        rowIconsOpen: hJ,
        onRowIconsOpen: SJ,
        onScalePreview: (JJ, ZJ) => {
          var cJ;
          null === (cJ = VJ.current) || void 0 === cJ || cJ.setScale(JJ, ZJ)
        },
        onScale: (JJ, ZJ) => {
          JZ(JJ, {
            scale: ZJ
          }), (0, AJ.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `size:${JJ}`
          })
        },
        onHidden: (JJ, ZJ) => {
          JZ(JJ, {
            hidden: ZJ
          }), (0, AJ.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `${ZJ?"hide":"show"}:${JJ}`
          })
        },
        onReset: JJ => {
          JZ(JJ, EJ.d)
        },
        locked: TJ,
        lockable: sZ,
        onLocked: eZ,
        note: (ZJ, cJ) => {
          const eJ = cJ && tJ.length > 0 ? JJ("hudLayout:overlapsNote", {
            names: (0, GJ.x)(tJ, YJ, JJ, uJ)
          }) : null;
          if (cJ && NJ(ZJ, MJ)) return (0, wJ.jsxs)(wJ.Fragment, {
            children: [eJ && (0, wJ.jsx)("span", {
              children: eJ
            }), (0, wJ.jsx)("span", {
              children: JJ("hudLayout:floatingJoystickNote")
            }), !KJ && (0, wJ.jsx)(yJ, {})]
          });
          if (eJ) return eJ;
          const sJ = cJ && TJ.has(ZJ) ? JJ("hudLayout:lockedNote") : null,
            nJ = cJ && OJ.has(ZJ) ? JJ("hudLayout:contextSlotNote") : null;
          if (sJ || nJ) return (0, wJ.jsxs)(wJ.Fragment, {
            children: [sJ && (0, wJ.jsx)("span", {
              children: sJ
            }), nJ && (0, wJ.jsx)("span", {
              children: nJ
            })]
          });
          if (cJ && (0, UJ.D)(ZJ, WJ.hudElements[ZJ]) && nZ(ZJ)) return JJ("hudLayout:rowIconNote");
          const PJ = vc[ZJ];
          return cJ && PJ ? JJ(PJ) : (0, GJ.D)(ZJ) && (0, EJ.y)(WJ.hudElements, ZJ) ? JJ("hudLayout:inventoryHiddenNote", {
            name: (0, GJ.B)(ZJ, YJ, JJ, uJ)
          }) : null
        }
      };
      return (0, wJ.jsxs)("div", {
        ref: kJ,
        className: "HudLayoutSettings",
        children: [(0, wJ.jsxs)("div", {
          ref: rJ,
          className: "HudLayoutBody",
          children: [(0, wJ.jsx)("div", {
            className: "HudLayoutOrientation",
            children: JJ("landscape" === nJ ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
          }), (0, wJ.jsx)(jc, {
            preview: {
              layout: ZJ,
              orientation: nJ,
              selected: PJ,
              onSelect: CJ,
              onMove: cZ,
              canMove: nZ,
              actionButtons: YJ,
              joystickFixed: MJ,
              presence: QJ,
              keyNames: uJ,
              maxHeight: dJ,
              apiRef: VJ,
              onMeasured: LJ,
              onReady: BJ,
              lockable: sZ
            },
            quick: {
              layout: WJ,
              actionButtons: YJ,
              keyNames: uJ,
              scaleCaps: jJ,
              overlaps: tJ,
              onScale: PZ.onScale,
              onHidden: PZ.onHidden,
              onReset: PZ.onReset,
              locked: TJ,
              lockable: sZ,
              onLocked: eZ
            },
            onFullScreen: () => {
              fJ(!0)
            },
            resting: mJ,
            onSidePanel: lJ
          }), mJ && (0, wJ.jsx)(Sc, {
            layout: ZJ,
            orientation: nJ,
            selected: PJ,
            onSelect: CJ,
            onMove: cZ,
            canMove: nZ,
            actionButtons: YJ,
            joystickFixed: MJ,
            presence: QJ,
            keyNames: uJ,
            onScale: PZ.onScale,
            onHidden: PZ.onHidden,
            onReset: PZ.onReset,
            locked: TJ,
            lockable: sZ,
            onLocked: eZ,
            apiRef: VJ,
            onClose: XJ
          }), (0, wJ.jsx)(ac, {
            safe: WJ.hudSafe,
            onCommit: JJ => {
              oJ((ZJ => (0, EJ.sb)(ZJ, nJ, JJ)))
            },
            onPreview: JJ => {
              var ZJ;
              null === (ZJ = VJ.current) || void 0 === ZJ || ZJ.setSafe(JJ)
            }
          }), (0, wJ.jsx)(RJ.b, {
            label: JJ("hudLayout:snapCentre"),
            checked: ZJ.hudSnapCentre,
            onClick: JJ => {
              (0, EJ.jb)(JJ)
            },
            circleInfoText: JJ("hudLayout:snapCentreInfo")
          }), (0, wJ.jsx)(qc, {
            ...PZ
          }), (0, wJ.jsx)(RJ.c, {
            label: JJ("hudLayout:shape"),
            options: EJ.Q.map((ZJ => ({
              value: ZJ,
              label: JJ(`hudLayout:shape_${ZJ}`)
            }))),
            value: ZJ.hudShape,
            onChange: JJ => {
              oJ((ZJ => ({
                ...ZJ,
                hudShape: JJ
              }))), (0, AJ.reportAnalyticsClick)({
                id: "hud_layout.shape",
                value: JJ
              })
            }
          }), (0, wJ.jsx)(RJ.f, {
            name: JJ("hudLayout:opacity"),
            min: EJ.f,
            max: 1,
            step: .05,
            initValue: ZJ.hudKeyOpacity,
            format: JJ => `${Math.round(100*JJ)}%`,
            circleInfoText: JJ("hudLayout:opacityInfo"),
            onChange: JJ => {
              var ZJ;
              null === (ZJ = VJ.current) || void 0 === ZJ || ZJ.setKeyStyle({
                hudKeyOpacity: JJ
              })
            },
            onChangeComplete: JJ => {
              (0, EJ.hb)(JJ), (0, AJ.reportAnalyticsClick)({
                id: "hud_layout.edit",
                value: "opacity"
              })
            }
          }), (0, wJ.jsx)(tc, {
            colour: ZJ.hudKeyColour,
            previewApi: VJ
          })]
        }), (0, wJ.jsx)(FJ.Q, {
          className: "HudLayoutResetAll",
          analyticsClick: {
            id: "hud_layout.reset_all"
          },
          onClick: () => {
            !async function() {
              const JJ = vJ.NotificationProvider.showPromptPopup({
                title: "hudLayout:resetAllTitle",
                subtitle: "hudLayout:resetAllSubtitle",
                confirmText: "hudLayout:resetAllConfirm",
                cancelText: "general:cancel",
                destructive: !0
              });
              !0 === await JJ.getResult() && (0, EJ._)()
            }()
          },
          children: JJ("hudLayout:resetAll")
        })]
      })
    }
    const Qc = 350;
    const Vc = [function() {
      const {
        t: JJ
      } = (0, eJ.y)(), [ZJ, cJ] = (0, sJ.useState)(!1), nJ = (0, sJ.useRef)(null);
      return (0, sJ.useEffect)((() => {
        var JJ;
        ZJ && (null === (JJ = nJ.current) || void 0 === JJ || JJ.scrollIntoView({
          block: "start",
          behavior: "smooth"
        }))
      }), [ZJ]), (0, wJ.jsxs)("div", {
        className: "HudLayoutSection",
        children: [(0, wJ.jsx)(zJ.e, {
          ref: nJ,
          icon: "arrows-up-down-left-right",
          title: JJ("hudLayout:title"),
          sub: JJ("hudLayout:entrySub"),
          expanded: ZJ,
          onClick: () => {
            cJ(!ZJ)
          }
        }), ZJ && (0, wJ.jsx)(zc, {})]
      })
    }, function() {
      const {
        t: JJ
      } = (0, eJ.y)(), {
        gameState: ZJ
      } = (0, iJ.n)(["gameState"]), cJ = (0, bJ.m)((0, CJ.h)("runningSpeed"), (0, CJ.h)("walkingSpeed")), sJ = !(0, EJ.y)((0, HJ.d)().hudElements, "sprint");
      return "inGame" !== ZJ || cJ ? (0, wJ.jsx)(RJ.b, {
        label: JJ("touchSettings:sprintKey"),
        checked: sJ,
        onClick: JJ => {
          (0, EJ.cb)("sprint", !JJ), (0, AJ.reportAnalyticsClick)({
            id: "touch_settings.sprint_key",
            value: JJ ? "show" : "hide"
          })
        },
        circleInfoText: JJ("touchSettings:sprintKeyInfo")
      }) : null
    }, function() {
      const {
        t: JJ
      } = (0, eJ.y)(), {
        joystickMode: ZJ,
        touchSpeedCurve: cJ,
        autorun: sJ,
        jumpLock: nJ,
        touchEdgeGuard: WJ
      } = (0, iJ.n)(["clientEscMenuOptions"]).clientEscMenuOptions;
      return (0, wJ.jsxs)(wJ.Fragment, {
        children: [(0, wJ.jsx)(RJ.c, {
          label: JJ("settingsMenu:joystick"),
          options: IJ.Ab.map((ZJ => ({
            value: ZJ,
            label: JJ(LJ[ZJ])
          }))),
          value: ZJ,
          onChange: JJ => {
            iJ.d.setClientEscMenuOptions({
              joystickMode: JJ
            })
          },
          circleInfoText: JJ("settingsMenu:joystickInfo")
        }), (0, wJ.jsx)(RJ.b, {
          label: JJ("settingsMenu:preciseWalking"),
          checked: cJ,
          onClick: JJ => {
            iJ.d.setClientEscMenuOptions({
              touchSpeedCurve: JJ
            })
          },
          circleInfoText: JJ("settingsMenu:preciseWalkingInfo")
        }), (0, wJ.jsx)(RJ.b, {
          label: JJ("settingsMenu:autoRun"),
          checked: sJ,
          onClick: JJ => {
            iJ.d.setClientEscMenuOptions({
              autorun: JJ
            })
          },
          circleInfoText: JJ("settingsMenu:autoRunInfo")
        }), (0, wJ.jsx)(RJ.b, {
          label: JJ("settingsMenu:jumpLock"),
          checked: nJ,
          onClick: JJ => {
            iJ.d.setClientEscMenuOptions({
              jumpLock: JJ
            })
          },
          circleInfoText: JJ("settingsMenu:jumpLockInfo")
        }), (0, wJ.jsx)(RJ.b, {
          label: JJ("touchSettings:stopAtEdges"),
          checked: WJ,
          onClick: JJ => {
            iJ.d.setClientEscMenuOptions({
              touchEdgeGuard: JJ
            })
          },
          circleInfoText: JJ("touchSettings:stopAtEdgesInfo")
        })]
      })
    }, function() {
      return (0, wJ.jsx)(jJ.d, {})
    }, function() {
      const {
        t: JJ
      } = (0, eJ.y)(), {
        clientEscMenuOptions: ZJ
      } = (0, iJ.n)(["clientEscMenuOptions"]);
      return (0, aJ.c)() ? (0, wJ.jsx)(RJ.b, {
        label: JJ("settingsMenu:vibration"),
        checked: ZJ.vibration,
        onClick: JJ => {
          iJ.d.setClientEscMenuOptions({
            vibration: JJ
          })
        },
        circleInfoText: JJ("settingsMenu:vibrationInfo")
      }) : null
    }];

    function Gc() {
      return (0, wJ.jsx)(wJ.Fragment, {
        children: Vc.map(((JJ, ZJ) => (0, wJ.jsx)(JJ, {}, ZJ)))
      })
    }
    var kc = cJ(10080),
      dc = cJ(10075),
      Mc = cJ(1803);

    function Yc() {
      const {
        t: JJ
      } = (0, eJ.y)(), ZJ = (0, kc.m)(), cJ = dc.f.filter((JJ => void 0 !== ZJ[JJ])).length;
      return (0, wJ.jsx)("div", {
        className: "ControlsContainer QuickChatPhrasesSection",
        children: (0, wJ.jsxs)(lc, {
          title: JJ("quickChat:settingsTitle"),
          defaultOpen: !1,
          children: [dc.f.map(((JJ, cJ) => (0, wJ.jsx)(uc, {
            phraseKey: JJ,
            number: cJ + 1,
            custom: ZJ[JJ]
          }, JJ))), cJ > 1 && (0, wJ.jsx)(FJ.Q, {
            className: "QuickChatPhrasesResetAll",
            onClick: kc.g,
            children: JJ("quickChat:resetAll")
          })]
        })
      })
    }

    function uc(JJ) {
      let {
        phraseKey: ZJ,
        number: cJ,
        custom: nJ
      } = JJ;
      const {
        t: WJ
      } = (0, eJ.y)(), PJ = WJ(ZJ), xJ = null !== nJ && void 0 !== nJ ? nJ : PJ, iJ = (0, sJ.useRef)(null);
      return (0, sJ.useEffect)((() => {
        const JJ = iJ.current;
        return () => {
          var cJ;
          JJ && (null !== (cJ = (0, kc.d)()[ZJ]) && void 0 !== cJ ? cJ : PJ) === xJ && (0, kc.k)(ZJ, JJ.value, PJ)
        }
      }), [ZJ, PJ, xJ]), (0, wJ.jsxs)("div", {
        className: "ControlRow QuickChatPhraseRow",
        children: [(0, wJ.jsx)(Mc.d, {
          domRef: iJ,
          className: "QuickChatPhraseInput",
          defaultValue: xJ,
          maxLength: JZ.pd,
          ariaLabel: WJ("quickChat:phraseNumber", {
            number: cJ
          }),
          onEnter: () => {
            var JJ;
            null === (JJ = iJ.current) || void 0 === JJ || JJ.blur()
          },
          onBlur: () => {
            var JJ;
            const cJ = iJ.current;
            cJ && ((0, kc.k)(ZJ, cJ.value, PJ), cJ.value = null !== (JJ = (0, kc.d)()[ZJ]) && void 0 !== JJ ? JJ : PJ)
          }
        }, xJ), (0, wJ.jsx)(FJ.X, {
          className: "QuickChatPhraseReset",
          disabled: void 0 === nJ,
          ariaLabel: WJ("quickChat:resetPhrase", {
            number: cJ
          }),
          onClick: () => {
            (0, kc.h)(ZJ)
          },
          children: (0, wJ.jsx)(VJ.e, {
            name: "rotate-left"
          })
        })]
      })
    }
    var Oc = cJ(5137);

    function Kc() {
      const {
        t: JJ
      } = (0, eJ.y)(), {
        isTouchScreen: ZJ,
        clientEscMenuOptions: cJ,
        gameState: WJ
      } = (0, iJ.n)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), PJ = (0, CJ.h)("ezBridging"), xJ = (0, CJ.h)("ezTowering"), gJ = "inGame" !== WJ || !0 === PJ, pJ = (0, tJ.f)(), jJ = null !== pJ && ("inGame" !== WJ || !0 === xJ), [, IJ] = (0, sJ.useReducer)((JJ => JJ + 1), 0), LJ = (0, qJ.f)(), [AJ, bJ] = (0, sJ.useState)(Oc.f);
      return (0, wJ.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [LJ && (0, wJ.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, wJ.jsx)("div", {
            children: JJ("controller:settingsControlsNote")
          }), (0, wJ.jsx)(FJ.X, {
            onClick: () => {
              iJ.d.set({
                openSettingsCategory: "controller"
              })
            },
            children: JJ("controller:settingsOpenController")
          })]
        }), (0, hJ.isTouchscreen)() && !(0, hJ.isMobile)() ? (0, wJ.jsx)(wJ.Fragment, {
          children: (0, wJ.jsx)(RJ.b, {
            label: JJ("settingsMenu:useTouchControls"),
            checked: AJ,
            onClick: JJ => {
              (0, Oc.e)(JJ), bJ(JJ)
            }
          })
        }) : null, ZJ && (0, wJ.jsx)(Gc, {}), (ZJ || LJ) && (0, wJ.jsx)(Yc, {}), gJ && (0, wJ.jsx)(RJ.b, {
          label: JJ("settingsMenu:ezBridging"),
          checked: cJ.ezBridging,
          onClick: JJ => {
            iJ.d.setClientEscMenuOptions({
              ezBridging: JJ
            })
          },
          circleInfoText: JJ("settingsMenu:ezBridgingInfo")
        }), jJ && (0, wJ.jsx)(RJ.b, {
          label: JJ("settingsMenu:ezTowering"),
          checked: cJ.ezTowering,
          onClick: JJ => {
            iJ.d.setClientEscMenuOptions({
              ezTowering: JJ
            })
          },
          circleInfoText: JJ("jump" === pJ ? "ezTowering:jumpInfo" : "settingsMenu:ezToweringInfo")
        }), (0, wJ.jsx)(RJ.b, {
          label: JJ("settingsMenu:crouchToggle"),
          checked: cJ.crouchIsToggle,
          onClick: JJ => {
            iJ.d.setClientEscMenuOptions({
              crouchIsToggle: JJ
            })
          },
          circleInfoText: JJ("settingsMenu:crouchToggleInfo")
        }), (0, wJ.jsx)(RJ.b, {
          label: JJ("settingsMenu:hideUiToggle"),
          checked: cJ.hideUiIsToggle,
          onClick: JJ => {
            iJ.d.setClientEscMenuOptions({
              hideUiIsToggle: JJ
            })
          },
          circleInfoText: JJ("settingsMenu:hideUiToggleInfo")
        }), "mouseOnly" !== (0, SJ.d)() && (0, wJ.jsx)(RJ.f, {
          name: JJ("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: cJ.touchscreenSensitivity,
          onChange: JJ => {
            iJ.d.setClientEscMenuOptions({
              touchscreenSensitivity: JJ
            })
          }
        }), !(0, hJ.isMobile)() && (0, wJ.jsx)(RJ.f, {
          name: JJ("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: cJ.mouseSensitivity,
          onChange: JJ => {
            iJ.d.setClientEscMenuOptions({
              mouseSensitivity: JJ
            })
          }
        }), !(0, hJ.isMobile)() && (0, wJ.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, wJ.jsx)("div", {
            className: "SliderText",
            children: JJ("settingsMenu:keyBindings")
          }), nJ.g.map((ZJ => (0, wJ.jsx)(lc, {
            title: JJ(ZJ.name.translationKey, ZJ.name.params),
            defaultOpen: nJ.k.has(ZJ.id),
            children: ZJ.actions.map((JJ => (0, wJ.jsx)(Nc, {
              noaAction: JJ,
              forceUpdate: IJ,
              clashesWith: ZJ.clashesWith,
              showPadGlyph: LJ
            }, JJ)))
          }, ZJ.name.translationKey))), (0, wJ.jsx)(FJ.Q, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, nJ.E)(), IJ()
            },
            children: JJ("controls:resetBindings")
          })]
        })]
      })
    }

    function lc(JJ) {
      let {
        title: ZJ,
        defaultOpen: cJ,
        children: eJ
      } = JJ;
      const [nJ, WJ] = (0, sJ.useState)(cJ);
      return (0, wJ.jsxs)("div", {
        className: xJ()("ControlsSection", {
          Collapsed: !nJ
        }),
        children: [(0, wJ.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            WJ(!nJ)
          },
          children: [(0, wJ.jsx)("div", {
            className: "ControlsSectionTitle",
            children: ZJ
          }), (0, wJ.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), nJ && (0, wJ.jsx)("div", {
          className: "ControlsSectionRows",
          children: eJ
        })]
      })
    }

    function Nc(JJ) {
      let {
        noaAction: ZJ,
        forceUpdate: cJ,
        clashesWith: PJ,
        showPadGlyph: iJ
      } = JJ;
      const {
        t: hJ
      } = (0, eJ.y)(), SJ = (0, pJ.d)(ZJ), [RJ, CJ] = (0, sJ.useState)(!1), [tJ, qJ] = (0, sJ.useState)("controls:clickToEnterNewBinding"), [jJ, IJ] = (0, sJ.useState)(null), [LJ, AJ] = (0, sJ.useState)(null), bJ = (0, sJ.useRef)(null);
      (0, sJ.useEffect)((() => {
        RJ && bJ.current && bJ.current.focus()
      }), [RJ]);
      const EJ = nJ.u[ZJ].filter((JJ => WJ.i[JJ]));
      let HJ = null;
      const aJ = [],
        vJ = PJ.flatMap((JJ => {
          var ZJ, cJ;
          return null !== (ZJ = null === (cJ = nJ.g.find((ZJ => ZJ.id === JJ))) || void 0 === cJ ? void 0 : cJ.actions) && void 0 !== ZJ ? ZJ : []
        }));
      for (const eJ of vJ) {
        if (eJ === ZJ) continue;
        const JJ = nJ.u[eJ];
        for (const ZJ of JJ) EJ.includes(ZJ) && aJ.push(hJ(nJ.w[eJ].translationKey, nJ.w[eJ].params))
      }
      aJ.length > 0 && (HJ = hJ("controls:sharedBindingsWarning") + " ", HJ += aJ.join(", "));
      const zJ = () => {
          CJ(!1), IJ(null), qJ("controls:clickToEnterNewBinding"), AJ(null)
        },
        QJ = () => "BindingInput_" + ZJ;
      return (0, wJ.jsxs)("div", {
        className: xJ()("ControlRow", {
          WarningBorder: null !== HJ
        }),
        children: [(0, wJ.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, wJ.jsxs)("div", {
            className: "ControlName",
            children: [hJ(nJ.w[ZJ].translationKey, nJ.w[ZJ].params), iJ && SJ && (0, wJ.jsx)(gJ.e, {
              glyph: SJ,
              className: "ControlPadGlyph"
            })]
          }), (0, wJ.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, wJ.jsxs)("div", {
              className: "ControlBindingsList",
              children: [EJ.map((JJ => (0, wJ.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, wJ.jsx)("div", {
                  children: (0, nJ.p)(JJ)
                }), (0, wJ.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const eJ = (0, nJ.A)(ZJ, JJ);
                    eJ.isError() ? AJ(eJ.asError().message) : AJ(null), cJ()
                  },
                  children: "\xd7"
                })]
              }, JJ))), !RJ && (0, wJ.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                onClick: () => {
                  CJ(!0), AJ(null)
                },
                children: (0, wJ.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), RJ && (0, wJ.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, wJ.jsxs)("div", {
                className: "InputContainer",
                children: [(0, wJ.jsx)("div", {
                  className: "InputOverlay",
                  children: jJ ? (0, nJ.p)(jJ) : (0, wJ.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: hJ(tJ)
                  })
                }), (0, wJ.jsx)("input", {
                  ref: bJ,
                  id: QJ(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: JJ => {
                    if ("Escape" === JJ.code) return zJ(), JJ.preventDefault(), void JJ.stopPropagation();
                    const ZJ = JJ.code;
                    WJ.d.includes(ZJ) ? (AJ(null), IJ(ZJ)) : (AJ("controls:keyIsReserved"), IJ(null)), JJ.preventDefault(), JJ.stopPropagation()
                  },
                  onMouseDown: JJ => {
                    const ZJ = "Mouse" + (JJ.button + 1);
                    document.activeElement && document.activeElement.id === QJ() ? WJ.d.includes(ZJ) ? (AJ(null), IJ(ZJ)) : (AJ("controls:keyIsReserved"), IJ(null)) : qJ("controls:enterNewBinding"), JJ.stopPropagation()
                  },
                  onBlur: () => {
                    qJ("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, wJ.jsx)(FJ.e, {
                onPointerDown: JJ => {
                  JJ.preventDefault()
                },
                onClick: () => {
                  (0, nJ.d)(ZJ, jJ), cJ(), zJ()
                },
                className: "ControlBindingAddButton",
                disabled: null === jJ,
                children: hJ("general:add")
              }), (0, wJ.jsx)("div", {
                className: "ControlBindingAddCancel",
                onClick: () => {
                  zJ()
                },
                children: "\xd7"
              })]
            }), LJ && (0, wJ.jsx)("div", {
              className: "ControlBindingError",
              children: hJ(LJ)
            })]
          })]
        }), HJ && (0, wJ.jsx)("div", {
          className: "ControlRowWarning",
          children: HJ
        })]
      })
    }
  },
  10192: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => WJ
    });
    var eJ = cJ(45),
      sJ = cJ(1409),
      nJ = cJ(1317);
    const WJ = (0, eJ.forwardRef)((function(JJ, ZJ) {
      let {
        icon: cJ,
        title: eJ,
        sub: WJ,
        expanded: PJ,
        onClick: xJ
      } = JJ;
      return (0, nJ.jsxs)("button", {
        ref: ZJ,
        type: "button",
        className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
        "aria-expanded": PJ,
        onClick: xJ,
        children: [(0, nJ.jsx)(sJ.e, {
          name: cJ,
          className: "FeaturedSettingsEntryIcon"
        }), (0, nJ.jsxs)("span", {
          className: "FeaturedSettingsEntryText",
          children: [(0, nJ.jsx)("span", {
            className: "FeaturedSettingsEntryTitle",
            children: eJ
          }), (0, nJ.jsx)("span", {
            className: "FeaturedSettingsEntrySub",
            children: WJ
          })]
        }), (0, nJ.jsx)("span", {
          className: "FeaturedSettingsEntryChevron",
          children: "\u25be"
        })]
      })
    }))
  },
  10232: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => WJ
    });
    var eJ = cJ(1116),
      sJ = cJ.n(eJ),
      nJ = cJ(1317);

    function WJ(JJ) {
      let {
        label: ZJ,
        value: cJ,
        swatches: eJ,
        customLabel: WJ,
        onChange: PJ
      } = JJ;
      const xJ = !eJ.some((JJ => JJ.colour === cJ));
      return (0, nJ.jsxs)("div", {
        className: "SettingBox SettingsColourRow",
        children: [(0, nJ.jsx)("div", {
          className: "SliderText",
          children: ZJ
        }), (0, nJ.jsxs)("div", {
          className: "SettingsSwatches",
          role: "radiogroup",
          "aria-label": ZJ,
          children: [eJ.map((JJ => (0, nJ.jsx)("button", {
            type: "button",
            role: "radio",
            "aria-checked": JJ.colour === cJ,
            "aria-label": JJ.label,
            "data-pad-focusable": !0,
            className: sJ()("SettingsSwatch", {
              Selected: JJ.colour === cJ
            }),
            style: {
              background: JJ.colour
            },
            onClick: () => {
              PJ(JJ.colour)
            }
          }, JJ.colour))), (0, nJ.jsx)("label", {
            className: sJ()("SettingsSwatch SettingsSwatchCustom", {
              Selected: xJ
            }),
            style: xJ ? {
              background: cJ
            } : void 0,
            title: WJ,
            "data-pad-focusable": !0,
            children: (0, nJ.jsx)("input", {
              type: "color",
              "aria-label": WJ,
              value: cJ,
              onChange: JJ => {
                PJ(JJ.target.value)
              }
            })
          })]
        })]
      })
    }
  },
  9975: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => pJ,
      e: () => gJ,
      g: () => iJ,
      j: () => qJ,
      m: () => jJ,
      p: () => SJ
    });
    var eJ = cJ(1792),
      sJ = cJ(1884);
    const nJ = JJ => JJ >= 56320 && JJ <= 57343,
      WJ = JJ => JJ >= 55296 && JJ <= 56319,
      PJ = (JJ, ZJ) => ZJ >= 2 && nJ(JJ.charCodeAt(ZJ - 1)) && WJ(JJ.charCodeAt(ZJ - 2)) ? ZJ - 2 : Math.max(0, ZJ - 1),
      xJ = (JJ, ZJ) => {
        let cJ;
        var eJ, sJ;
        return cJ = JJ.start !== JJ.end ? ZJ < 0 ? JJ.start : JJ.end : ZJ < 0 ? PJ(JJ.value, JJ.start) : (eJ = JJ.value, (sJ = JJ.start) + 1 < eJ.length && WJ(eJ.charCodeAt(sJ)) && nJ(eJ.charCodeAt(sJ + 1)) ? sJ + 2 : Math.min(eJ.length, sJ + 1)), {
          value: JJ.value,
          start: cJ,
          end: cJ
        }
      },
      FJ = ["text", "search", "url", "email", "tel", "password", "number"],
      iJ = JJ => !(!(0, sJ.d)(JJ) || JJ.isContentEditable || JJ.hasAttribute("data-pad-no-osk")) && (JJ instanceof HTMLTextAreaElement || JJ instanceof HTMLInputElement && FJ.includes(JJ.type)),
      hJ = JJ => null !== JJ.selectionStart,
      SJ = JJ => {
        var ZJ, cJ;
        const {
          value: eJ
        } = JJ;
        return {
          value: eJ,
          start: null !== (ZJ = JJ.selectionStart) && void 0 !== ZJ ? ZJ : eJ.length,
          end: null !== (cJ = JJ.selectionEnd) && void 0 !== cJ ? cJ : eJ.length
        }
      },
      RJ = (JJ, ZJ, cJ) => {
        if (JJ.readOnly) return;
        const sJ = JJ instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(sJ, "value").set.call(JJ, ZJ.value), hJ(JJ) && JJ.setSelectionRange(ZJ.start, ZJ.end), (0, eJ.f)(JJ, new InputEvent("input", {
          bubbles: !0,
          inputType: cJ
        }))
      };
    let CJ = !1;
    const tJ = (JJ, ZJ) => !!document.execCommand(JJ, !1, ZJ) || (CJ || (CJ = !0, console.warn(`execCommand("${JJ}") failed; the on-screen keyboard is setting the value directly`)), !1),
      gJ = (JJ, ZJ) => {
        tJ("insertText", ZJ) || RJ(JJ, function(JJ, ZJ) {
          let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
          const eJ = JJ.value.slice(0, JJ.start),
            sJ = JJ.value.slice(JJ.end);
          let nJ = cJ < 0 ? ZJ.length : Math.max(0, cJ - eJ.length - sJ.length);
          nJ > 0 && nJ < ZJ.length && WJ(ZJ.charCodeAt(nJ - 1)) && nJ--;
          const PJ = ZJ.slice(0, nJ),
            xJ = eJ.length + PJ.length;
          return {
            value: eJ + PJ + sJ,
            start: xJ,
            end: xJ
          }
        }(SJ(JJ), ZJ, JJ.maxLength), "insertText")
      },
      pJ = JJ => {
        tJ("delete") || RJ(JJ, (JJ => {
          const ZJ = JJ.start === JJ.end ? PJ(JJ.value, JJ.start) : JJ.start;
          return {
            value: JJ.value.slice(0, ZJ) + JJ.value.slice(JJ.end),
            start: ZJ,
            end: ZJ
          }
        })(SJ(JJ)), "deleteContentBackward")
      },
      qJ = (JJ, ZJ) => {
        if (!hJ(JJ)) return;
        const cJ = xJ(SJ(JJ), ZJ);
        JJ.setSelectionRange(cJ.start, cJ.end)
      },
      jJ = JJ => {
        hJ(JJ) && 0 === JJ.selectionStart && 0 === JJ.selectionEnd && JJ.setSelectionRange(JJ.value.length, JJ.value.length)
      }
  },
  10139: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => xJ
    });
    var eJ = cJ(16),
      sJ = cJ(2310),
      nJ = cJ(1427),
      WJ = cJ(1471),
      PJ = cJ(5053);
    const xJ = async () => {
      if ((0, WJ.h)()) {
        if (!0 !== await nJ.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            destructive: !0
          }).getResult() || "inGame" !== eJ.d.get("gameState")) return
      }
      const JJ = await (0, PJ.e)();
      "stay" !== JJ && "inGame" === eJ.d.get("gameState") && ("save" === JJ && (0, PJ.h)(), (0, sJ.e)())
    }
  },
  10146: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => xJ,
      f: () => nJ,
      g: () => WJ,
      h: () => sJ,
      l: () => PJ
    });
    var eJ = cJ(2121);
    const sJ = "controllerPadShopOpen",
      nJ = JJ => eJ.j.includes(JJ),
      WJ = JJ => Object.values(JJ).some((JJ => !1 !== JJ.canBuy && !JJ.isRewardedAd)),
      PJ = (JJ, ZJ, cJ) => {
        var eJ, sJ, WJ, PJ;
        const xJ = JJ.filter((JJ => !nJ(JJ))),
          FJ = null !== ZJ && JJ.includes(ZJ) ? ZJ : null;
        return null !== FJ && !nJ(FJ) && cJ(FJ) ? FJ : null !== (eJ = null !== (sJ = null !== (WJ = null !== (PJ = xJ.find(cJ)) && void 0 !== PJ ? PJ : xJ[0]) && void 0 !== WJ ? WJ : FJ) && void 0 !== sJ ? sJ : JJ[0]) && void 0 !== eJ ? eJ : null
      },
      xJ = JJ => JJ.userInput || JJ.isRewardedAd || "boolean" === typeof JJ.isSelected ? null : JSON.stringify([JJ.image, JJ.cost, JJ.currency, JJ.amount, JJ.customTitle, JJ.buyButtonText, JJ.description, JJ.canBuy])
  },
  10173: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => FJ,
      f: () => iJ
    });
    var eJ = cJ(45),
      sJ = cJ(1532),
      nJ = cJ(2178),
      WJ = cJ(1489),
      PJ = cJ(1508),
      xJ = cJ(1317);
    const FJ = () => {
        const JJ = (0, WJ.p)();
        if ((0, eJ.useEffect)((() => {
            (0, WJ.h)()
          }), []), !JJ) return null;
        const {
          ControllerCategory: ZJ
        } = JJ;
        return (0, xJ.jsx)(PJ.c, {
          children: (0, xJ.jsx)(ZJ, {})
        })
      },
      iJ = () => {
        var JJ;
        const ZJ = (0, WJ.p)(),
          [, cJ] = (0, eJ.useReducer)((JJ => JJ + 1), 0);
        return (0, sJ.f)(nJ.d, cJ), null !== (JJ = null === ZJ || void 0 === ZJ ? void 0 : ZJ.hasActivePad()) && void 0 !== JJ && JJ
      }
  },
  9965: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      A: () => HJ,
      B: () => LJ,
      F: () => AJ,
      J: () => gJ,
      M: () => xJ,
      P: () => iJ,
      e: () => pJ,
      g: () => EJ,
      i: () => wJ,
      l: () => IJ,
      p: () => CJ,
      q: () => tJ,
      r: () => SJ,
      v: () => RJ,
      x: () => bJ,
      z: () => FJ
    });
    var eJ = cJ(18),
      sJ = cJ(1792),
      nJ = cJ(9969),
      WJ = cJ(9975),
      PJ = cJ(3401);
    const xJ = JJ => (0, WJ.g)(JJ),
      FJ = JJ => {
        const ZJ = JJ.getBoundingClientRect();
        return {
          x: ZJ.left + ZJ.width / 2,
          y: ZJ.top + ZJ.height / 2
        }
      },
      iJ = (JJ, ZJ, cJ) => ({
        bubbles: !0,
        cancelable: !0,
        composed: !0,
        view: window,
        clientX: JJ.x,
        clientY: JJ.y,
        screenX: JJ.x,
        screenY: JJ.y,
        button: ZJ,
        buttons: cJ,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: !0
      }),
      hJ = (JJ, ZJ) => {
        (0, sJ.f)(JJ, ZJ)
      },
      SJ = function(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const eJ = 0 === cJ ? 1 : 2;
        hJ(JJ, new PointerEvent("pointerdown", iJ(ZJ, cJ, eJ))), hJ(JJ, new MouseEvent("mousedown", iJ(ZJ, cJ, eJ)))
      },
      RJ = function(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        hJ(JJ, new PointerEvent("pointerup", iJ(ZJ, cJ, 0))), hJ(JJ, new MouseEvent("mouseup", iJ(ZJ, cJ, 0)))
      },
      CJ = function(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        SJ(JJ, ZJ, cJ), RJ(JJ, ZJ, cJ), hJ(JJ, 0 === cJ ? new MouseEvent("click", iJ(ZJ, 0, 0)) : new MouseEvent("contextmenu", iJ(ZJ, 2, 0)))
      },
      tJ = function(JJ, ZJ, cJ) {
        let {
          leaveBelow: eJ = null,
          enterBelow: sJ = null
        } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        if (JJ !== ZJ) {
          if (null !== JJ && void 0 !== JJ && JJ.isConnected) {
            const sJ = {
              ...iJ(cJ, 0, 0),
              relatedTarget: ZJ
            };
            hJ(JJ, new PointerEvent("pointerout", sJ)), hJ(JJ, new MouseEvent("mouseout", sJ));
            const nJ = JJ => !!ZJ && JJ.contains(ZJ) || !!eJ && JJ.contains(eJ);
            for (let ZJ = JJ; ZJ && !nJ(ZJ); ZJ = ZJ.parentElement) hJ(ZJ, new PointerEvent("pointerleave", {
              ...sJ,
              bubbles: !1
            })), hJ(ZJ, new MouseEvent("mouseleave", {
              ...sJ,
              bubbles: !1
            }))
          }
          if (ZJ) {
            const eJ = {
              ...iJ(cJ, 0, 0),
              relatedTarget: JJ
            };
            hJ(ZJ, new PointerEvent("pointerover", eJ)), hJ(ZJ, new MouseEvent("mouseover", eJ));
            const nJ = [],
              WJ = ZJ => !(null === JJ || void 0 === JJ || !JJ.isConnected) && ZJ.contains(JJ) || !!sJ && ZJ.contains(sJ);
            for (let JJ = ZJ; JJ && !WJ(JJ); JJ = JJ.parentElement) nJ.push(JJ);
            for (const JJ of nJ.reverse()) hJ(JJ, new PointerEvent("pointerenter", {
              ...eJ,
              bubbles: !1
            })), hJ(JJ, new MouseEvent("mouseenter", {
              ...eJ,
              bubbles: !1
            }));
            hJ(ZJ, new PointerEvent("pointermove", iJ(cJ, 0, 0))), hJ(ZJ, new MouseEvent("mousemove", iJ(cJ, 0, 0)))
          }
        } else ZJ && (hJ(ZJ, new PointerEvent("pointermove", iJ(cJ, 0, 0))), hJ(ZJ, new MouseEvent("mousemove", iJ(cJ, 0, 0))))
      },
      gJ = JJ => {
        eJ.j.ph(nJ.f, JJ)
      },
      pJ = JJ => {
        if (xJ(JJ)) return void gJ(JJ);
        const ZJ = JJ.hasAttribute("data-pad-focusable") ? JJ.querySelector("a[href]") : null,
          cJ = null !== ZJ && void 0 !== ZJ ? ZJ : JJ;
        CJ(cJ, FJ(cJ))
      },
      qJ = ".Dropdown-root.is-open",
      jJ = JJ => {
        const ZJ = JJ.querySelector(".Dropdown-control");
        return pJ(ZJ), ZJ
      },
      IJ = JJ => {
        var ZJ;
        const cJ = null !== (ZJ = JJ.closest(qJ)) && void 0 !== ZJ ? ZJ : JJ.querySelector(qJ);
        return cJ ? jJ(cJ) : null
      },
      wJ = JJ => {
        for (const ZJ of document.querySelectorAll(qJ)) ZJ.contains(JJ) || jJ(ZJ)
      },
      LJ = JJ => null !== JJ.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
      AJ = JJ => {
        const ZJ = JJ ? document.elementFromPoint(JJ.x, JJ.y) : null;
        return !(null === ZJ || void 0 === ZJ || !ZJ.closest("[data-pad-repeat]"))
      },
      bJ = JJ => {
        var ZJ;
        return null !== (ZJ = [...JJ.querySelectorAll("[data-pad-back]")].find(PJ.l)) && void 0 !== ZJ ? ZJ : null
      },
      EJ = JJ => {
        const ZJ = bJ(JJ);
        return !!ZJ && (pJ(ZJ), !0)
      },
      HJ = JJ => {
        var ZJ, cJ, eJ, sJ;
        return null !== (ZJ = null !== (cJ = null !== (eJ = JJ.getAttribute("data-pad-key")) && void 0 !== eJ ? eJ : JJ.getAttribute("href")) && void 0 !== cJ ? cJ : null === (sJ = JJ.querySelector("a[href]")) || void 0 === sJ ? void 0 : sJ.getAttribute("href")) && void 0 !== ZJ ? ZJ : null
      }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);