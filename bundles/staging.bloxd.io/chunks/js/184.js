export const id = 184;
export const ids = [184];
export const modules = {
  11222: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => GP
    });
    var AP = RP(16),
      fP = RP(1442),
      sP = RP(7075),
      SP = RP(1536);

    function GP(PP) {
      let {
        note: JP
      } = PP;
      const {
        t: RP
      } = (0, fP.A)(), {
        clientEscMenuOptions: GP
      } = (0, AP.q)(["clientEscMenuOptions"]);
      return (0, SP.jsx)(sP.c, {
        label: RP("touchSettings:actionButtons"),
        checked: GP.touchActionButtons,
        onClick: PP => {
          AP.e.setClientEscMenuOptions({
            touchActionButtons: PP
          })
        },
        circleInfoText: RP("touchSettings:actionButtonsInfo"),
        note: JP
      })
    }
  },
  11213: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => KR,
      f: () => dR
    });
    var AP = RP(1442),
      fP = RP(71),
      sP = RP(2378),
      SP = RP(2383),
      GP = RP(1337),
      lP = RP.n(GP),
      wP = RP(1784),
      IP = RP(16),
      gP = RP(115),
      jP = RP(805),
      vP = RP(7075),
      yP = RP(3867),
      zP = RP(948),
      pP = RP(2389),
      xP = RP(2392),
      LP = RP(11218),
      HP = RP(11222),
      ZP = RP(445),
      nP = RP(1536);
    const DP = {
      floating: "settingsMenu:joystickFloating",
      fixed_shown: "settingsMenu:joystickFixed",
      fixed_hidden: "settingsMenu:joystickHidden"
    };
    var TP = RP(1826),
      hP = RP(11227),
      aP = RP(3927),
      YP = RP(4e3);
    var iP = RP(11235);
    var WP = RP(1658),
      mP = RP(11242),
      OP = RP(1740),
      rP = RP(1706),
      XP = RP(11247);

    function oP(PP) {
      let {
        className: JP,
        keepPlace: RP
      } = PP;
      return RP ? (0, nP.jsx)("div", {
        className: lP()(JP, "Placeholder")
      }) : null
    }

    function NP(PP) {
      let {
        id: JP,
        elements: RP,
        actionButtons: fP,
        keyNames: sP,
        className: SP,
        keepPlace: GP,
        onHidden: lP
      } = PP;
      const {
        t: IP
      } = (0, AP.A)();
      if (!XP.g[JP].hide) return (0, nP.jsx)(oP, {
        className: SP,
        keepPlace: GP
      });
      const gP = (0, aP.u)(RP, JP);
      return (0, nP.jsx)(wP.O, {
        className: SP,
        ariaLabel: IP(gP ? "hudLayout:showElement" : "hudLayout:hideElement", {
          name: (0, XP.r)(JP, fP, IP, sP)
        }),
        pressed: !gP,
        onClick: () => {
          lP(JP, !gP)
        },
        children: (0, nP.jsx)(rP.b, {
          name: gP ? "eye-slash" : "eye"
        })
      })
    }

    function cP(PP) {
      let {
        id: JP,
        elements: RP,
        actionButtons: fP,
        keyNames: sP,
        className: SP,
        keepPlace: GP,
        onlyWhenMoved: lP,
        locked: IP,
        onReset: gP
      } = PP;
      const {
        t: jP
      } = (0, AP.A)(), vP = XP.g[JP], yP = (0, aP.O)(RP[JP]);
      return !vP.move && !vP.scale || lP && yP ? (0, nP.jsx)(oP, {
        className: SP,
        keepPlace: GP
      }) : (0, nP.jsx)(wP.O, {
        className: SP,
        disabled: yP || IP,
        ariaLabel: jP("hudLayout:resetElement", {
          name: (0, XP.r)(JP, fP, jP, sP)
        }),
        analyticsClick: {
          id: "hud_layout.reset_element",
          value: JP
        },
        onClick: PP => {
          lP && eP(PP.currentTarget), gP(JP)
        },
        children: (0, nP.jsx)(rP.b, {
          name: "rotate-left"
        })
      })
    }

    function FP(PP) {
      let {
        id: JP,
        actionButtons: RP,
        keyNames: fP,
        className: sP,
        keepPlace: SP,
        locked: GP,
        lockable: lP,
        onLocked: IP
      } = PP;
      const {
        t: gP
      } = (0, AP.A)();
      return lP || GP ? (0, nP.jsx)(wP.O, {
        className: sP,
        ariaLabel: gP(GP ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
          name: (0, XP.r)(JP, RP, gP, fP)
        }),
        pressed: GP,
        active: GP,
        analyticsClick: {
          id: "hud_layout.edit",
          value: `${GP?"unlock":"lock"}:${JP}`
        },
        onClick: () => {
          IP(JP, !GP)
        },
        children: (0, nP.jsx)(rP.b, {
          name: GP ? "lock" : "lock-open"
        })
      }) : (0, nP.jsx)(oP, {
        className: sP,
        keepPlace: SP
      })
    }

    function kP(PP) {
      let {
        className: JP,
        open: RP,
        name: fP,
        onToggle: sP
      } = PP;
      const {
        t: SP
      } = (0, AP.A)();
      return (0, nP.jsx)(wP.O, {
        className: JP,
        ariaLabel: SP(RP ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
          name: fP
        }),
        pressed: RP,
        analyticsClick: {
          id: "hud_layout.children",
          value: RP ? "close" : "open"
        },
        onClick: () => {
          sP(!RP)
        },
        children: (0, nP.jsx)(rP.b, {
          name: RP ? "angle-up" : "angle-down"
        })
      })
    }

    function qP(PP, JP) {
      var RP;
      PP.contains(document.activeElement) && JP.focus({
        preventScroll: !0
      }), null === (RP = (0, OP.f)()) || void 0 === RP || RP.handOverPadFocus(PP, JP)
    }

    function eP(PP) {
      const JP = PP.closest("[data-hud-row]"),
        RP = null === JP || void 0 === JP ? void 0 : JP.querySelector(".HudElementRowName");
      return !(!JP || !RP) && (qP(JP, RP), !0)
    }
    const dP = "button:not(:disabled), [role=button]:not([aria-disabled='true'])";

    function KP(PP, JP) {
      return "joystick" === PP && !JP
    }

    function BP() {
      const {
        t: PP
      } = (0, AP.A)();
      return (0, nP.jsx)(wP.O, {
        className: "HudFixJoystickButton",
        analyticsClick: {
          id: "hud_layout.fix_joystick"
        },
        onClick: PP => {
          const JP = PP.currentTarget;
          if (!eP(JP)) {
            const PP = function(PP) {
              var JP, RP;
              const AP = [PP.previousElementSibling, PP.nextElementSibling].find((PP => PP instanceof HTMLElement && PP.matches(dP)));
              return null !== (JP = null !== AP && void 0 !== AP ? AP : null === (RP = PP.closest(".HudLayoutSidePanel, .HudFullScreenToolbar")) || void 0 === RP ? void 0 : RP.querySelector(`:is(${dP}):not(.HudFixJoystickButton)`)) && void 0 !== JP ? JP : null
            }(JP);
            PP && qP(JP, PP)
          }
          IP.e.setClientEscMenuOptions({
            joystickMode: "fixed_shown"
          })
        },
        children: PP("hudLayout:fixJoystick")
      })
    }
    var QP = RP(93),
      CP = RP(1521),
      MP = RP(4486),
      UP = RP(4940),
      tP = RP(11251),
      bP = RP(11257),
      VP = RP(3994),
      EP = RP(4003),
      uP = RP(5319),
      PJ = RP(457),
      JJ = RP(11262);
    const RJ = PP => ({
      [XP.d]: PP
    });

    function AJ(PP) {
      let {
        id: JP,
        slot: RP,
        icon: AP,
        label: sP,
        hidden: SP,
        className: GP,
        face: wP
      } = PP;
      const IP = (0, fP.useRef)(null);
      return (0, fP.useLayoutEffect)((() => {
        wP && IP.current && (0, JJ.p)(IP.current, wP)
      }), [wP]), (0, nP.jsxs)("div", {
        className: lP()("TouchKeyHit", `TouchSlot${RP}`, GP, {
          HudPreviewGhost: SP.has(JP)
        }),
        ...RJ(JP),
        children: [wP && (0, nP.jsx)("div", {
          ref: IP,
          className: lP()("TouchKey", {
            Labelled: wP.classList.contains("Labelled")
          })
        }), !wP && (0, nP.jsxs)("div", {
          className: lP()("TouchKey", {
            Labelled: void 0 !== sP
          }),
          children: [AP && (0, nP.jsx)(rP.b, {
            name: AP
          }), void 0 !== sP && (0, nP.jsx)("span", {
            className: "TouchKeyLabel",
            children: sP
          })]
        })]
      })
    }

    function fJ(PP) {
      let {
        item: JP,
        selected: RP
      } = PP;
      const AP = (0, fP.useRef)(null);
      return (0, fP.useLayoutEffect)((() => {
        AP.current && (0, JJ.p)(AP.current, JP)
      }), [JP]), (0, nP.jsx)("div", {
        ref: AP,
        className: lP()("InvenItem", {
          Selected: RP
        })
      })
    }
    const sJ = {
        emotes: "face-smile",
        perspective: "video",
        scoreboard: "list",
        tasks: "bars",
        cosmetics: "shirt",
        invite: "user-plus",
        settings: "gear"
      },
      SJ = PP => void 0 === PP ? {} : {
        style: {
          "--parked": PP
        }
      };

    function GJ(PP) {
      let {
        id: JP,
        hidden: RP,
        parked: AP,
        unslotted: fP = !1
      } = PP;
      return (0, nP.jsx)("div", {
        className: lP()("TopRightIcon", EP.o[JP], {
          HudPreviewGhost: RP.has(JP),
          [VP.d]: void 0 !== AP,
          [VP.g]: fP
        }),
        ...SJ(AP),
        children: (0, nP.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          ...RJ(JP),
          children: (0, nP.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, nP.jsx)(rP.b, {
              name: sJ[JP]
            })
          })
        })
      })
    }

    function lJ(PP) {
      let {
        portraitPhone: JP,
        icons: RP,
        pinnedIcons: AP,
        hidden: sP,
        moved: SP,
        trayState: GP
      } = PP;
      const wP = JP ? (0, VP.G)(RP) : [],
        IP = RP.filter((PP => "settings" === PP)),
        gP = RP.filter((PP => "settings" !== PP && !wP.includes(PP))).reverse(),
        jP = wP.length > 0 && "gone" === GP,
        vP = [...IP, ...jP ? ["tray"] : [], ...gP].filter((PP => "tray" === PP || sP.has(PP) && !SP.has(PP))),
        yP = PP => {
          const JP = vP.indexOf(PP);
          return JP < 0 ? void 0 : JP
        },
        zP = (PP, JP) => (0, nP.jsx)(GJ, {
          id: PP,
          hidden: sP,
          parked: JP ? yP(PP) : void 0,
          unslotted: JP && sP.has(PP) && SP.has(PP)
        }, PP);
      return (0, nP.jsxs)("div", {
        className: lP()("TopRightIcons TouchInGame", {
          Column: JP
        }),
        children: [IP.map((PP => zP(PP, !0))), wP.length > 0 && (0, nP.jsxs)("div", {
          className: lP()("TopRightIcon TopRightTrayToggle Open", {
            [VP.d]: jP
          }),
          ...SJ(yP("tray")),
          children: [(0, nP.jsx)("div", {
            className: lP()("UiItemIcon SmallTextBold", {
              HudPreviewGhost: "filled" !== GP
            }),
            children: (0, nP.jsx)("div", {
              className: "ScaleOnHover",
              children: (0, nP.jsx)(rP.b, {
                name: "ellipsis"
              })
            })
          }), (0, nP.jsx)("div", {
            className: "TopRightTray",
            children: wP.map((PP => zP(PP, !1)))
          })]
        }), gP.map((PP => (0, nP.jsxs)(fP.Fragment, {
          children: ["perspective" === PP && null !== AP.rightOfCamera && (0, nP.jsx)(wJ, {
            icon: AP.rightOfCamera
          }), zP(PP, !0)]
        }, PP))), null !== AP.leftEnd && (0, nP.jsx)(wJ, {
          icon: AP.leftEnd
        })]
      })
    }

    function wJ(PP) {
      let {
        icon: JP
      } = PP;
      return (0, nP.jsx)("div", {
        className: "TopRightIcon",
        children: (0, nP.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          children: (0, nP.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, nP.jsx)(rP.b, {
              name: JP
            })
          })
        })
      })
    }

    function IJ(PP) {
      let {
        next: JP,
        hidden: RP
      } = PP;
      return (0, nP.jsx)("div", {
        className: lP()("HotBarArrow", JP ? "Next" : "Previous", {
          HudPreviewGhost: RP
        }),
        ...RJ("arrows"),
        children: (0, nP.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          children: (0, nP.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, nP.jsx)(rP.b, {
              name: JP ? "caret-right" : "caret-left"
            })
          })
        })
      })
    }

    function gJ() {
      return (0, nP.jsx)("div", {
        className: "SocialBarContainer",
        children: (0, nP.jsx)("div", {
          className: "SocialBarOuter",
          children: (0, nP.jsx)("div", {
            className: "SocialBar",
            children: (0, nP.jsx)("div", {
              className: "CondensedSocialBarInner",
              children: (0, nP.jsx)("div", {
                className: "CondensedSectionsContainer",
                children: (0, nP.jsxs)("div", {
                  className: "CondensedSections",
                  children: [(0, nP.jsxs)("div", {
                    className: "CondensedSection CondensedSectionFriendRequests",
                    children: [(0, nP.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, nP.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, nP.jsx)(rP.b, {
                        name: "user-clock"
                      })
                    })]
                  }), (0, nP.jsx)("div", {
                    className: "SocialBarDividerContainer",
                    children: (0, nP.jsx)("div", {
                      className: "SocialBarDivider"
                    })
                  }), (0, nP.jsxs)("div", {
                    className: "CondensedSection CondensedSectionOnlineFriends",
                    children: [(0, nP.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, nP.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, nP.jsx)(rP.b, {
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
    const jJ = [{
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

    function vJ(PP) {
      let {
        ghost: JP
      } = PP;
      const {
        t: RP
      } = (0, AP.A)();
      return (0, nP.jsx)("div", {
        className: lP()("EffectInfosWrapper", {
          HudPreviewGhost: JP
        }),
        ...RJ("effects"),
        children: jJ.map((PP => {
          let {
            icon: JP,
            labelKey: AP,
            level: fP,
            leftMs: sP
          } = PP;
          return (0, nP.jsxs)("div", {
            className: "EffectInfo",
            children: [(0, nP.jsx)("span", {
              className: "EffectInfoIcon HudPreviewEffectIcon",
              children: (0, nP.jsx)(rP.b, {
                name: JP
              })
            }), (0, nP.jsxs)("div", {
              className: lP()("EffectInfoRightSide", {
                Untimed: null === sP
              }),
              children: [(0, nP.jsxs)("div", {
                className: "EffectInfoNameWrapper",
                children: [(0, nP.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: RP(AP)
                }), fP > 1 && (0, nP.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: (0, PJ.W)(fP)
                })]
              }), null !== sP && (0, nP.jsx)("div", {
                className: "EffectInfoDuration SmallTextLight",
                children: (0, PJ.ob)(sP)
              })]
            })]
          }, AP)
        }))
      })
    }
    const yJ = {
        J: "JumpKey",
        C: "CrouchKey"
      },
      zJ = {
        P: {
          icon: "crosshairs",
          labelKey: "touchKeys:scope"
        },
        X: {
          icon: "feather-pointed",
          labelKey: "touchKeys:fly"
        }
      },
      pJ = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      xJ = {
        0: "swords",
        1: "hammer",
        2: "cube",
        3: "cubes",
        5: "cookie"
      };

    function LJ(PP) {
      let {
        presence: JP,
        portraitPhone: RP,
        hidden: fP,
        actionButtons: sP,
        joystickFixed: SP,
        keysAbove: GP,
        auraBar: wP,
        trayState: IP,
        moved: jP
      } = PP;
      const {
        t: vP
      } = (0, AP.A)(), {
        faces: yP,
        items: zP
      } = JP, pP = PP => ({
        HudPreviewGhost: (0, XP.A)(PP).some((PP => fP.has(PP)))
      });
      return (0, nP.jsxs)("div", {
        className: "InGameUi HudPreviewInGameUi",
        children: [(0, nP.jsx)("div", {
          className: "InGameHeaderContainer Touchscreen",
          children: (0, nP.jsxs)("div", {
            className: "InGameHeader",
            children: [(0, nP.jsx)("div", {
              className: "InGameHeaderLogo",
              children: "bloxd.io"
            }), (0, nP.jsx)("div", {
              className: "InGameHeaderSpacer"
            }), (0, nP.jsx)("div", {
              className: "InGameHeaderGameName",
              children: vP("hudLayout:previewGameName")
            })]
          })
        }), (0, nP.jsx)("div", {
          className: "TopLeftElements",
          children: (0, nP.jsx)("div", {
            className: "InGameHeaderAndChat",
            children: (0, nP.jsxs)("div", {
              className: "Chat",
              children: [(0, nP.jsx)("div", {
                className: "ChatMessages HideScrollbar",
                children: [vP("hudLayout:previewChatLine"), vP("hudLayout:previewChatJoined", {
                  name: "Arthur"
                }), vP("hudLayout:previewChatJoined", {
                  name: "Alex"
                })].map((PP => (0, nP.jsx)("div", {
                  className: "MessageWrapper",
                  children: (0, nP.jsx)("div", {
                    className: "TextFromServer",
                    children: (0, nP.jsx)("div", {
                      className: "IndividualText",
                      children: PP
                    })
                  })
                }, PP)))
              }), (0, nP.jsxs)("div", {
                className: "ChatIcons",
                children: [(0, nP.jsx)("button", {
                  type: "button",
                  tabIndex: -1,
                  className: lP()("ChatIconWrapper SmallTextLight", pP("chat")),
                  ...RJ("chat"),
                  children: (0, nP.jsx)(rP.b, {
                    name: "comment-dots",
                    className: "ChatIcon"
                  })
                }), (0, nP.jsx)("div", {
                  className: "QuickChat",
                  children: (0, nP.jsx)("button", {
                    type: "button",
                    tabIndex: -1,
                    className: lP()("QuickChatIconWrapper SmallTextLight", pP("quickChat")),
                    ...RJ("quickChat"),
                    children: (0, nP.jsx)(rP.b, {
                      name: "comment-smile",
                      className: "QuickChatIcon"
                    })
                  })
                })]
              })]
            })
          })
        }), (0, nP.jsx)("div", {
          className: "RightElements RightElementsTouchscreen",
          children: (0, nP.jsxs)("div", {
            className: "TopRightElements",
            children: [(0, nP.jsx)("div", {
              className: "TopRightElementsLeft",
              children: (0, nP.jsx)("div", {
                className: "TopRightIconsContainer",
                ...RJ("menu"),
                children: (0, nP.jsx)(lJ, {
                  portraitPhone: RP,
                  icons: JP.rowIcons,
                  pinnedIcons: JP.pinnedIcons,
                  hidden: fP,
                  trayState: IP,
                  moved: jP
                })
              })
            }), gP.featureFlags.useSocialFeatures && (0, nP.jsx)("div", {
              className: "TopRightElementsRight",
              children: (0, nP.jsx)(gJ, {})
            })]
          })
        }), (0, nP.jsx)("div", {
          className: "HudPreviewCrosshair"
        }), (0, nP.jsx)("div", {
          className: "TouchInteractHit HudPreviewInteract",
          children: (0, nP.jsxs)("div", {
            className: "TouchInteractKey",
            ...RJ("interact"),
            children: [(0, nP.jsx)("div", {
              className: "TouchInteractIcon",
              children: (0, nP.jsx)(rP.b, {
                name: "hand-back-point-up"
              })
            }), (0, nP.jsx)("div", {
              children: vP("hudLayout:previewInteract")
            })]
          })
        }), (0, nP.jsx)("div", {
          className: "BottomCentre",
          children: (0, nP.jsxs)("div", {
            className: "BottomElements",
            children: [(0, nP.jsx)("div", {
              className: "BottomLeftElements Touch",
              children: (0, nP.jsx)(vJ, {
                ghost: fP.has("effects")
              })
            }), (0, nP.jsxs)("div", {
              className: "BottomMiddleElements",
              children: [(0, nP.jsx)("div", {
                className: "BottomScreenStatBarList",
                ...RJ("hotbar"),
                children: (0, nP.jsx)("div", {
                  className: "BottomScreenStatBarWrapper",
                  children: (0, nP.jsxs)("div", {
                    className: "BottomScreenStatBarBackground",
                    children: [(0, nP.jsx)("div", {
                      className: "BottomScreenStatBar HealthBar",
                      style: {
                        transform: "scaleX(0.8)",
                        transformOrigin: "left center"
                      }
                    }), (0, nP.jsxs)("div", {
                      className: "BottomScreenStatBarText SmallTextBold",
                      children: [(0, nP.jsx)(rP.b, {
                        name: "heart"
                      }), " 80/100"]
                    })]
                  })
                })
              }), wP && (0, nP.jsxs)("div", {
                className: "AuraBarWrapper",
                children: [(0, nP.jsxs)("div", {
                  className: "AuraBarLabel SmallTextBold",
                  children: [(0, nP.jsx)("img", {
                    className: "AuraBarLabelImage",
                    src: (0, uP.g)("glint"),
                    alt: ""
                  }), (0, nP.jsx)("div", {
                    className: "AuraBarLabelText",
                    children: "0"
                  })]
                }), (0, nP.jsx)("div", {
                  className: "AuraBar",
                  children: (0, nP.jsx)("div", {
                    className: "AuraBarBackground",
                    style: {
                      width: "40%"
                    }
                  })
                })]
              }), (0, nP.jsx)("div", {
                className: "HotBarRow",
                children: (0, nP.jsx)("div", {
                  className: lP()("HotBarContainer Touch", {
                    KeysAbove: GP
                  }),
                  children: (0, nP.jsxs)("div", {
                    className: "HotBar",
                    ...RJ("hotbar"),
                    children: [(0, nP.jsxs)("div", {
                      className: lP()("TouchInventoryKeys", {
                        NoAuraBar: !wP
                      }),
                      children: [(0, nP.jsx)("div", {
                        className: lP()("TouchInventoryKey ShopKey", pP("shop"), {
                          Hidden: !JP.shop
                        }),
                        ...RJ("shop"),
                        children: (0, nP.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, nP.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, nP.jsx)(rP.b, {
                              name: "cart-shopping"
                            })
                          })
                        })
                      }), (0, nP.jsx)("div", {
                        className: lP()("TouchInventoryKey BagKey", pP("bag"), {
                          Hidden: !JP.bag
                        }),
                        ...RJ("bag"),
                        children: (0, nP.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, nP.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, nP.jsx)(rP.b, {
                              name: "backpack"
                            })
                          })
                        })
                      })]
                    }), (0, nP.jsx)(IJ, {
                      next: !1,
                      hidden: fP.has("arrows")
                    }), (0, nP.jsxs)("div", {
                      className: "HotBarGameItemsContainer",
                      children: [null !== zP && zP.map(((PP, JP) => (0, nP.jsx)(fJ, {
                        item: PP,
                        selected: PP.classList.contains("Selected")
                      }, JP))), null === zP && pJ.map((PP => {
                        const JP = xJ[PP];
                        return (0, nP.jsx)("div", {
                          className: lP()("InvenItem", {
                            Selected: 0 === PP
                          }),
                          children: JP && (0, nP.jsx)("div", {
                            className: "HudPreviewItem",
                            children: (0, nP.jsx)(rP.b, {
                              name: JP
                            })
                          })
                        }, PP)
                      }))]
                    }), (0, nP.jsx)(IJ, {
                      next: !0,
                      hidden: fP.has("arrows")
                    })]
                  })
                })
              })]
            }), (0, nP.jsx)("div", {
              className: "BottomRightElements",
              children: (0, nP.jsxs)("div", {
                className: "TouchComponentsButtons",
                children: [null !== yP && JJ.k.map((PP => {
                  const JP = yP[PP];
                  return !JP && "U" === PP && sP && yP.A ? (0, nP.jsx)(AJ, {
                    id: "use",
                    slot: PP,
                    icon: "hand-back-point-up",
                    className: "HudPreviewContextSlot",
                    hidden: fP
                  }, PP) : JP && (0, nP.jsx)(AJ, {
                    id: JJ.i[PP],
                    slot: PP,
                    face: JP,
                    className: yJ[PP],
                    hidden: fP
                  }, PP)
                })), (0, JJ.v)(JP, sP).map((PP => (0, nP.jsx)(AJ, {
                  id: JJ.i[PP],
                  slot: PP,
                  icon: zJ[PP].icon,
                  label: vP(zJ[PP].labelKey),
                  className: "HudPreviewContextSlot",
                  hidden: fP
                }, PP))), null === yP && (0, nP.jsxs)(nP.Fragment, {
                  children: [(0, nP.jsx)(AJ, {
                    id: "jump",
                    slot: "J",
                    icon: "arrow-up-from-line",
                    className: "JumpKey",
                    hidden: fP
                  }), (0, nP.jsx)(AJ, {
                    id: "crouch",
                    slot: "C",
                    icon: "arrow-down-to-line",
                    className: "CrouchKey",
                    hidden: fP
                  }), sP && (0, nP.jsxs)(nP.Fragment, {
                    children: [(0, nP.jsx)(AJ, {
                      id: "attack",
                      slot: "A",
                      icon: "swords",
                      hidden: fP
                    }), (0, nP.jsx)(AJ, {
                      id: "use",
                      slot: "U",
                      icon: "hand-back-point-up",
                      hidden: fP
                    })]
                  }), (0, JJ.l)(sP).map((PP => (0, nP.jsx)(AJ, {
                    id: JJ.i[PP],
                    slot: PP,
                    icon: zJ[PP].icon,
                    label: vP(zJ[PP].labelKey),
                    hidden: fP
                  }, PP))), (0, nP.jsx)(AJ, {
                    id: "game",
                    slot: "G",
                    icon: "bolt",
                    hidden: fP
                  }), (0, nP.jsx)(AJ, {
                    id: "zoom",
                    slot: "Z",
                    icon: "magnifying-glass-plus",
                    hidden: fP
                  }), (0, nP.jsx)(AJ, {
                    id: "drop",
                    slot: "D",
                    icon: "hand-holding-box",
                    hidden: fP
                  })]
                })]
              })
            })]
          })
        }), (0, nP.jsxs)("div", {
          className: "TouchMovementWrapper",
          children: [(0, nP.jsx)("div", {
            className: "JoystickZone HudPreviewJoystickZone",
            children: (0, nP.jsxs)("div", {
              className: lP()("Joystick Resting HudPreviewJoystick", {
                Floating: !SP
              }),
              ...RJ("joystick"),
              children: [(0, nP.jsx)("div", {
                className: "JoystickBase"
              }), (0, nP.jsx)("div", {
                className: "JoystickKnob"
              })]
            })
          }), JP.sprint && (0, nP.jsx)("div", {
            className: lP()("TouchSprintHit", pP("sprint"), {
              AtHome: !SP
            }),
            ...RJ("sprint"),
            children: (0, nP.jsx)("div", {
              className: "TouchKey TouchSprintKey Lit",
              children: (0, nP.jsx)(rP.b, {
                name: "person-running"
              })
            })
          })]
        })]
      })
    }

    function HJ() {
      const [PP, JP] = (0, fP.useState)({}), RP = (0, fP.useCallback)((PP => {
        JP((JP => [...new Set([...Object.keys(JP), ...Object.keys(PP)])].every((RP => JP[RP] === PP[RP])) ? JP : PP))
      }), []);
      return [PP, RP]
    }
    const ZJ = .05;

    function nJ(PP) {
      var JP;
      let {
        selected: RP,
        layout: fP,
        actionButtons: sP,
        keyNames: SP,
        overlaps: GP,
        scaleCaps: IP,
        joystickFixed: gP,
        onScale: jP,
        onHidden: vP,
        onReset: yP,
        locked: zP,
        lockable: pP,
        onLocked: xP,
        extra: LP
      } = PP;
      const {
        t: HP
      } = (0, AP.A)(), ZP = RP ? XP.g[RP] : null, DP = null !== RP && zP.has(RP), TP = RP ? (0, aP.F)(fP.hudElements, RP)[2] : 1, hP = null !== (JP = RP && IP[RP]) && void 0 !== JP ? JP : aP.k, YP = PP => {
        RP && jP(RP, Math.min(hP, Math.round(100 * (TP + .1 * PP)) / 100))
      };
      return (0, nP.jsxs)(nP.Fragment, {
        children: [(0, nP.jsxs)("div", {
          className: lP()("HudQuickName SmallTextBold", {
            Overlap: GP.length > 0
          }),
          children: [GP.length > 0 && (0, nP.jsx)(rP.b, {
            name: "triangle-exclamation"
          }), ZP ? (0, XP.r)(ZP.id, sP, HP, SP) : HP("hudLayout:fullScreenHint"), GP.length > 0 && (0, nP.jsx)("span", {
            className: "HudQuickOverlap",
            children: HP("hudLayout:overlapsShort", {
              names: (0, XP.o)(GP, sP, HP, SP)
            })
          })]
        }), (null === ZP || void 0 === ZP ? void 0 : ZP.scale) && (0, nP.jsxs)("div", {
          className: "HudQuickSize",
          children: [(0, nP.jsx)(wP.O, {
            disabled: DP || TP <= aP.m,
            ariaLabel: HP("hudLayout:smaller"),
            onClick: () => {
              YP(-1)
            },
            children: (0, nP.jsx)(rP.b, {
              name: "minus"
            })
          }), (0, nP.jsx)("span", {
            className: "HudQuickSizeValue",
            children: `${Math.round(100*TP)}%`
          }), (0, nP.jsx)(wP.O, {
            disabled: DP || TP >= hP,
            ariaLabel: HP("hudLayout:larger"),
            onClick: () => {
              YP(1)
            },
            children: (0, nP.jsx)(rP.b, {
              name: "plus"
            })
          })]
        }), (ZP || LP) && (0, nP.jsxs)("div", {
          className: "HudQuickActions",
          children: [ZP && (0, nP.jsxs)(nP.Fragment, {
            children: [(0, nP.jsx)(FP, {
              id: ZP.id,
              actionButtons: sP,
              keyNames: SP,
              locked: DP,
              lockable: pP(ZP.id),
              onLocked: xP
            }), (0, nP.jsx)(NP, {
              id: ZP.id,
              elements: fP.hudElements,
              actionButtons: sP,
              keyNames: SP,
              onHidden: vP
            }), (0, nP.jsx)(cP, {
              id: ZP.id,
              elements: fP.hudElements,
              actionButtons: sP,
              keyNames: SP,
              locked: DP,
              onReset: yP
            }), KP(ZP.id, gP) && (0, nP.jsx)(BP, {})]
          }), LP]
        })]
      })
    }
    var DJ = RP(1348),
      TJ = RP(6038);
    const hJ = "HudPreviewDoc",
      aJ = {
        hotbar: "TouchHotbar",
        keysAbove: "TouchHotbarKeysAbove",
        hasShop: "TouchHotbarHasShop",
        hasBag: "TouchHotbarHasBag"
      },
      YJ = new Set([hJ, ...Object.values(aJ)]),
      iJ = new Set(aP.y.map(EP.F)),
      WJ = new Set(EP.i),
      mJ = 'style, link[rel="stylesheet"]';

    function OJ(PP, JP, RP, AP) {
      const fP = new Map,
        sP = new Set,
        SP = new URL(PP.baseURI).origin,
        GP = JP => {
          var RP;
          if ("LINK" !== JP.nodeName) return !0;
          const AP = null === (RP = JP.getAttribute("href")) || void 0 === RP ? void 0 : RP.trim();
          if (!AP) return !1;
          try {
            return new URL(AP, PP.baseURI).origin === SP
          } catch {
            return !1
          }
        };
      let lP = null;
      const wP = () => {
          lP !== (0 === sP.size) && (lP = 0 === sP.size, null === AP || void 0 === AP || AP(lP))
        },
        IP = PP => {
          const JP = PP.cloneNode(!0);
          if ("LINK" === JP.tagName) {
            sP.add(JP);
            const PP = () => {
              sP.delete(JP), wP()
            };
            JP.addEventListener("load", PP), JP.addEventListener("error", PP), RP && JP.addEventListener("load", RP)
          }
          return JP
        },
        gP = () => {
          const AP = function(PP) {
              const JP = [...PP.body.children].filter((PP => PP.matches(mJ)));
              return [...PP.head.querySelectorAll(mJ), ...JP]
            }(PP).filter(GP),
            SP = new Set(AP);
          for (const [PP, JP] of fP) SP.has(PP) || (JP.remove(), fP.delete(PP), sP.delete(JP));
          let lP = null;
          for (let PP = AP.length - 1; PP >= 0; PP--) {
            const sP = AP[PP];
            let SP = fP.get(sP);
            SP ? "STYLE" === sP.tagName && SP.textContent !== sP.textContent && (SP.textContent = sP.textContent, null === RP || void 0 === RP || RP()) : (SP = IP(sP), fP.set(sP, SP), JP.head.insertBefore(SP, lP)), lP = SP
          }
          wP()
        };
      gP();
      const jP = new MutationObserver(gP);
      return jP.observe(PP.head, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), jP.observe(PP.body, {
        childList: !0
      }), () => {
        jP.disconnect()
      }
    }

    function rJ(PP, JP, RP) {
      let {
        keysAbove: AP
      } = RP;
      const fP = [...PP.documentElement.classList].filter((PP => !YJ.has(PP) && !WJ.has(PP))),
        sP = [...JP.documentElement.classList].filter((PP => WJ.has(PP))),
        SP = [hJ, aJ.hotbar, aJ.hasShop, aJ.hasBag];
      AP && SP.push(aJ.keysAbove), JP.documentElement.className = [...fP, ...SP, ...sP].join(" ")
    }
    const XJ = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"];

    function oJ(PP, JP, RP, AP, fP) {
      const sP = (0, aP.C)(RP, AP, "joystick"),
        SP = (0, EP.J)((0, EP.T)(RP, AP, fP), AP),
        GP = SP.classes.filter((PP => !iJ.has(PP))),
        lP = JP.documentElement,
        wP = RP.hudLayouts[AP].hudSafe,
        IP = (0, EP.M)(wP, window.innerWidth, window.innerHeight, NJ(), wP ? (0, EP.U)(JP) : 0);
      (0, EP.X)({
        ...SP,
        classes: GP
      }, {
        vars: lP,
        safe: lP,
        classes: lP
      }), lP.style.setProperty("--preview-joystick-shift-left", `${IP[3]}px`), lP.style.setProperty("--preview-joystick-shift-bottom", `${IP[2]}px`), lP.style.setProperty("--preview-joystick-scale", String(sP[2])), (0, TJ.g)(lP, JP, RP, AP);
      for (const gP of XJ) lP.style.setProperty(gP, PP.documentElement.style.getPropertyValue(gP) || "0px")
    }

    function NJ() {
      return (0, EP.P)(IP.e.get("notchSize"), window.innerWidth, window.innerHeight)
    }

    function cJ(PP) {
      return (0, EP.x)(NJ(), (0, EP.U)(PP))
    }

    function FJ(PP, JP, RP) {
      const AP = PP.documentElement.style,
        fP = (0, EP.N)(JP),
        sP = AP.getPropertyValue(fP);
      try {
        return RP((PP => {
          AP.setProperty(fP, String(PP))
        }))
      } finally {
        "" === sP ? AP.removeProperty(fP) : AP.setProperty(fP, sP)
      }
    }

    function kJ(PP, JP) {
      const [RP, AP] = FJ(PP, "hotbar", (JP => {
        const RP = RP => {
          var AP, fP;
          return JP(RP), null !== (AP = null === (fP = PP.querySelector(".HotBarGameItemsContainer")) || void 0 === fP ? void 0 : fP.getBoundingClientRect().width) && void 0 !== AP ? AP : 0
        };
        return [RP(1), RP(aP.k)]
      }));
      return RP <= 0 ? aP.k : Math.min(aP.k, Math.max(1, Math.floor(AP / RP / JP + 1e-6) * JP))
    }
    const qJ = 3,
      eJ = .5,
      dJ = PP => PP.right - PP.left;
    const KJ = (PP, JP) => Math.abs((0, tP.e)(PP).x - (0, tP.e)(JP).x) + Math.abs((0, tP.e)(PP).y - (0, tP.e)(JP).y) + Math.abs(dJ(PP) - dJ(JP));

    function BJ(PP, JP, RP, AP, fP) {
      let {
        canKeep: sP = () => !0,
        passes: SP = qJ,
        before: GP
      } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
      const lP = JP.hudLayouts[RP].hudLocked.filter(sP);
      if (0 === lP.length) return JP;
      const wP = [...XP.c].filter((AP => !lP.includes(AP) && (0, aP.C)(PP, RP, AP).join() === (0, aP.C)(JP, RP, AP).join())),
        IP = PP => {
          const JP = (0, tP.K)(wP.flatMap((JP => PP[JP] ? [PP[JP]] : [])));
          return {
            ...PP,
            cluster: null !== JP && void 0 !== JP ? JP : void 0
          }
        };
      let gP = null;
      const jP = PP => {
          gP = PP;
          const JP = fP(PP);
          return JP && {
            ...JP,
            boxes: IP(JP.boxes)
          }
        },
        vP = GP ? {
          ...GP,
          boxes: IP(GP.boxes)
        } : jP(PP),
        yP = vP && jP(JP);
      if (!vP || !yP) return JP;
      const zP = vP.boxes;
      let pP = yP.boxes;
      const xP = vP.keysAbove !== yP.keysAbove,
        LP = xP || Boolean(vP.shopAlone) !== Boolean(yP.shopAlone),
        HP = new Set(lP.filter((PP => !(0, XP.s)(PP) || !("bag" === PP ? xP : LP))));
      let ZP = JP;
      for (let TP = 0; TP < SP && HP.size > 0; TP++) {
        var nP, DP;
        const PP = new Map;
        for (const JP of HP) {
          const fP = zP[JP],
            sP = pP[JP],
            SP = fP && sP ? QJ(JP, (0, aP.C)(ZP, RP, JP), fP, sP, AP) : null;
          SP ? PP.set(JP, SP) : HP.delete(JP)
        }
        if (0 === PP.size) break;
        let fP = ZP;
        for (const [JP, AP] of PP) fP = (0, aP.gb)(fP, RP, JP, AP);
        const sP = null === (nP = jP(fP)) || void 0 === nP ? void 0 : nP.boxes;
        if (!sP) return JP;
        let SP = ZP;
        for (const [JP, AP] of PP) {
          const PP = sP[JP];
          PP && KJ(zP[JP], PP) < KJ(zP[JP], pP[JP]) - eJ ? SP = (0, aP.gb)(SP, RP, JP, AP) : HP.delete(JP)
        }
        if (SP === ZP) break;
        const GP = [...PP.keys()].every((PP => HP.has(PP)));
        ZP = GP ? fP : SP;
        const lP = GP ? sP : null === (DP = jP(ZP)) || void 0 === DP ? void 0 : DP.boxes;
        if (!lP) return JP;
        pP = lP
      }
      return gP !== ZP && fP(ZP), ZP
    }

    function QJ(PP, JP, RP, AP, fP) {
      let [sP, SP, GP] = JP;
      const lP = aP.v[PP],
        wP = {};
      lP.scale && dJ(AP) > 0 && Math.abs(dJ(RP) - dJ(AP)) > eJ && (wP.scale = Math.max(aP.m, Math.min(aP.k, GP * dJ(RP) / dJ(AP))));
      const IP = (0, tP.e)(RP).x - (0, tP.e)(AP).x,
        gP = (0, tP.e)(RP).y - (0, tP.e)(AP).y;
      return lP.move && (Math.abs(IP) > eJ || Math.abs(gP) > eJ) && (wP.dx = sP + IP / fP.width, wP.dy = SP + gP / fP.height), void 0 === wP.scale && void 0 === wP.dx ? null : wP
    }
    let CJ = 0;

    function MJ() {
      return CJ > 0
    }
    const UJ = PP => 0 === PP.dx && 0 === PP.dy,
      tJ = .001,
      bJ = PP => Math.abs(PP.dx) >= 5e-4 || Math.abs(PP.dy) >= 5e-4 ? PP : {
        dx: PP.dx,
        dy: PP.dy < 0 ? -.001 : tJ
      };

    function VJ(PP) {
      let {
        preview: JP,
        stageRef: RP,
        ringRef: AP,
        centreLineRef: sP,
        snapCentre: SP,
        ready: GP,
        measure: lP,
        k: wP,
        viewport: IP,
        boxes: gP,
        pieces: jP,
        selected: vP,
        insets: yP,
        layout: zP,
        canMove: pP,
        onSelect: xP,
        onMove: LP
      } = PP;
      const HP = (0, fP.useRef)(null),
        ZP = (0, fP.useCallback)((() => null !== HP.current), []),
        nP = (PP, JP) => {
          if (!JP) return null;
          const RP = (0, tP.e)(PP.origin),
            AP = (0, tP.e)(JP),
            fP = (PP.to.dx - PP.from.dx) * IP.width,
            sP = (PP.to.dy - PP.from.dy) * IP.height,
            SP = JP.right - JP.left,
            GP = JP.bottom - JP.top;
          return {
            skew: {
              x: AP.x - RP.x - fP,
              y: AP.y - RP.y - sP
            },
            box: {
              left: RP.x - SP / 2,
              top: RP.y - GP / 2,
              right: RP.x + SP / 2,
              bottom: RP.y + GP / 2
            }
          }
        },
        DP = (PP, RP) => {
          var fP;
          const SP = HP.current;
          if (!SP || SP.pointerId !== PP.pointerId) return;
          HP.current = null, null === (fP = sP.current) || void 0 === fP || fP.classList.remove("Shown", "Snapped");
          const GP = AP.current;
          if (GP && null !== SP.ringStyle && GP.setAttribute("style", SP.ringStyle), RP && SP.moved) {
            const PP = UJ(SP.to) ? null : lP(SP.id),
              JP = PP ? (0, tP.G)(PP, (0, tP.C)(IP.width, IP.height, yP)) : {
                x: 0,
                y: 0
              },
              RP = {
                dx: SP.to.dx + JP.x / IP.width,
                dy: SP.to.dy + JP.y / IP.height
              },
              AP = UJ(SP.to) ? RP : bJ(RP);
            LP(SP.id, AP.dx, AP.dy)
          } else JP(SP.id, null), RP && SP.tapPick && xP(SP.tapPick)
        };
      return {
        busy: ZP,
        handlers: {
          onPointerDown: PP => {
            var JP;
            if (!GP || HP.current || !PP.target.closest(".HudPreviewHandle")) return;
            const AP = RP.current.getBoundingClientRect(),
              fP = {
                x: (PP.clientX - AP.left) / wP,
                y: (PP.clientY - AP.top) / wP
              },
              sP = (0, tP.z)(fP, jP, 40 / wP),
              SP = null !== vP ? XP.k.get(vP) : void 0,
              lP = void 0 !== SP && null !== (0, tP.z)(fP, jP.filter((PP => {
                let {
                  id: JP
                } = PP;
                return SP.has(JP)
              })), 40 / wP),
              IP = "menu" === vP && void 0 !== gP.menu && (0, tP.g)(gP.menu, fP) && ("menu" === sP || null !== sP && (0, VP.w)(sP, zP.hudElements[sP])),
              yP = lP ? vP : IP ? "menu" : null,
              LP = null !== yP,
              ZP = null !== yP && void 0 !== yP ? yP : sP;
            if (!ZP) return;
            if (function(PP) {
                CJ++;
                const JP = RP => {
                  RP.pointerId === PP && (CJ = Math.max(0, CJ - 1), window.removeEventListener("pointerup", JP, !0), window.removeEventListener("pointercancel", JP, !0))
                };
                window.addEventListener("pointerup", JP, !0), window.addEventListener("pointercancel", JP, !0)
              }(PP.pointerId), !pP(ZP)) return void xP(LP && sP ? sP : ZP);
            xP(ZP);
            const [nP, DP] = null !== (JP = zP.hudElements[ZP]) && void 0 !== JP ? JP : [0, 0], TP = {
              dx: nP,
              dy: DP
            }, hP = {
              skew: {
                x: 0,
                y: 0
              },
              box: gP[ZP]
            };
            HP.current = {
              id: ZP,
              pointerId: PP.pointerId,
              startX: PP.clientX,
              startY: PP.clientY,
              origin: gP[ZP],
              from: TP,
              to: TP,
              moved: !1,
              home: UJ(TP) ? {
                centre: (0, tP.e)(gP[ZP]),
                anchor: hP
              } : null,
              away: UJ(TP) ? null : hP,
              anchor: hP,
              ringStyle: null,
              tapPick: LP ? sP : null
            }, PP.currentTarget.setPointerCapture(PP.pointerId)
          },
          onPointerMove: PP => {
            const RP = HP.current;
            if (!RP || RP.pointerId !== PP.pointerId) return;
            const fP = PP.clientX - RP.startX,
              GP = PP.clientY - RP.startY;
            if (!RP.moved && Math.hypot(fP, GP) < 5) return;
            const gP = !RP.moved;
            var jP, vP;
            (RP.moved = !0, gP) && (RP.ringStyle = null !== (jP = null === (vP = AP.current) || void 0 === vP ? void 0 : vP.getAttribute("style")) && void 0 !== jP ? jP : null);
            const zP = (0, tP.C)(IP.width, IP.height, yP);
            if (!RP.home) {
              var pP;
              RP.to = {
                dx: 0,
                dy: 0
              }, JP(RP.id, RP.to);
              const PP = lP(RP.id),
                AP = null !== (pP = nP(RP, PP)) && void 0 !== pP ? pP : {
                  skew: {
                    x: 0,
                    y: 0
                  },
                  box: RP.origin
                },
                fP = (0, tP.e)(RP.origin);
              RP.home = {
                centre: PP ? (0, tP.e)(PP) : {
                  x: fP.x - RP.from.dx * IP.width,
                  y: fP.y - RP.from.dy * IP.height
                },
                anchor: AP
              }
            }
            const xP = RP.home;
            let LP = !1;
            const ZP = PP => {
                LP = !1;
                let AP = (0, tP.p)(PP.box, fP / wP, GP / wP, zP);
                const sP = IP.width / 2;
                if (SP && Math.abs((0, tP.e)(RP.origin).x + AP.x - sP) <= 8 / wP) {
                  const JP = sP - (0, tP.e)(RP.origin).x,
                    fP = (0, tP.p)(PP.box, JP, AP.y, zP);
                  LP = Math.abs(fP.x - JP) < .01, LP && (AP = fP)
                }
                const lP = (0, tP.x)(RP.from, AP.x - PP.skew.x, AP.y - PP.skew.y, IP.width, IP.height);
                RP.to = bJ(lP), RP.anchor = PP, JP(RP.id, RP.to)
              },
              DP = (0, tP.p)(xP.anchor.box, fP / wP, GP / wP, zP),
              TP = sP.current,
              hP = (0, tP.e)(RP.origin),
              YP = ((0, aP.R)(RP.id) ? 20 : 6) / wP;
            if (Math.abs(hP.x + DP.x - xP.centre.x) <= YP && Math.abs(hP.y + DP.y - xP.centre.y) <= YP) RP.to = {
              dx: 0,
              dy: 0
            }, RP.anchor = xP.anchor, LP = SP && Math.abs(xP.centre.x - IP.width / 2) < 1, JP(RP.id, RP.to);
            else if (RP.away) ZP(RP.away);
            else {
              var iP;
              ZP(xP.anchor), RP.away = null !== (iP = nP(RP, lP(RP.id))) && void 0 !== iP ? iP : xP.anchor, ZP(RP.away)
            }
            null === TP || void 0 === TP || TP.classList.add("Shown"), null === TP || void 0 === TP || TP.classList.toggle("Snapped", LP), (PP => {
              const JP = AP.current;
              if (JP) {
                const {
                  skew: RP,
                  box: AP
                } = PP.anchor;
                JP.style.left = AP.left * wP + "px", JP.style.top = AP.top * wP + "px", JP.style.width = (AP.right - AP.left) * wP + "px", JP.style.height = (AP.bottom - AP.top) * wP + "px", JP.style.translate = `${((PP.to.dx-PP.from.dx)*IP.width+RP.x)*wP}px ${((PP.to.dy-PP.from.dy)*IP.height+RP.y)*wP}px`
              }
            })(RP)
          },
          onPointerUp: PP => {
            DP(PP, !0)
          },
          onPointerCancel: PP => {
            DP(PP, !1)
          }
        }
      }
    }
    var EJ = RP(11269),
      uJ = RP(11284);

    function PR(PP, JP) {
      return Object.keys(PP).filter((PP => PP !== JP)).map((JP => PP[JP]))
    }

    function JR(PP) {
      return PP.map((PP => {
        let {
          id: JP,
          box: RP
        } = PP;
        return `${JP}:${RP.left},${RP.top},${RP.right},${RP.bottom}`
      })).join(";")
    }

    function RR(PP) {
      const JP = [],
        RP = JP => (0, aP.R)(JP) && !PP.documentElement.classList.contains((0, EP.K)(JP));
      for (const GP of PP.querySelectorAll(`[${XP.d}]`)) {
        if (GP.matches(".TouchInventoryKey.Hidden")) continue;
        const PP = RP(GP.getAttribute(XP.d)) ? GP.querySelector(".ScaleOnHover") : null,
          AP = (null !== PP && void 0 !== PP ? PP : GP).getBoundingClientRect();
        (AP.width > 0 || AP.height > 0) && JP.push({
          id: GP.getAttribute(XP.d),
          box: (0, tP.j)(AP)
        })
      }
      const AP = PP => (0, tP.K)(JP.filter((JP => {
          let {
            id: RP
          } = JP;
          return PP(RP)
        })).map((PP => {
          let {
            box: JP
          } = PP;
          return JP
        }))),
        fP = {};
      for (const GP of new Set(JP.map((PP => PP.id)))) fP[GP] = AP((PP => PP === GP));
      for (const [GP, lP] of XP.k) {
        const PP = AP((PP => lP.has(PP)));
        PP && (fP[GP] = PP)
      }
      const sP = PP.querySelector(".TouchInventoryKeys"),
        SP = sP ? (0, tP.j)(sP.getBoundingClientRect()) : null;
      return {
        boxes: fP,
        pieces: JP,
        pairHome: SP
      }
    }

    function AR(PP, JP, RP) {
      const AP = JP.right - JP.left,
        fP = JP.bottom - JP.top;
      return FJ(PP, "cluster", (JP => {
        const sP = RP => {
            JP(RP);
            const AP = [...PP.querySelectorAll(`[${XP.d}]:not(.HudPreviewGhost)`)].filter((PP => XP.c.has(PP.getAttribute(XP.d)))).map((PP => (0, tP.j)(PP.getBoundingClientRect()))),
              fP = (0, tP.K)(AP);
            return fP ? {
              w: fP.right - fP.left,
              h: fP.bottom - fP.top
            } : null
          },
          SP = PP => !PP || PP.w <= AP && PP.h <= fP,
          GP = sP(1),
          lP = sP(aP.k);
        if (!GP || SP(lP)) return aP.k;
        const wP = (PP, JP, RP) => JP > PP ? 1 + (RP - PP) * (aP.k - 1) / (JP - PP) : aP.k;
        let IP = Math.floor(Math.min(aP.k, wP(GP.w, lP.w, AP), wP(GP.h, lP.h, fP)) / RP + 1e-6) * RP;
        for (; IP > 1 && !SP(sP(IP));) IP = Math.round(100 * (IP - RP)) / 100;
        return Math.max(1, IP)
      }))
    }

    function fR(PP) {
      rJ(document, PP, {
        keysAbove: !1
      });
      const JP = parseFloat(getComputedStyle(PP.documentElement).getPropertyValue("--touch-hotbar-ends-spare")),
        RP = Number.isFinite(JP) && JP < 0;
      return rJ(document, PP, {
        keysAbove: RP
      }), (0, EJ.e)(PP), RP
    }

    function sR(PP) {
      const JP = PP.querySelector(".TouchInventoryKey.ShopKey");
      return null !== JP && "1" === getComputedStyle(JP).getPropertyValue("--touch-shop-above").trim()
    }

    function SR(PP, JP) {
      let {
        layout: RP,
        orientation: AP,
        viewport: sP,
        replicaKey: SP,
        joystickFixed: GP,
        busy: lP
      } = JP;
      const [wP, IP] = (0, fP.useState)(null), [gP, jP] = (0, fP.useState)({
        boxes: {},
        pieces: []
      }), [vP, yP] = (0, fP.useState)({
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }), [zP, pP] = (0, fP.useState)(!1), [xP, LP] = (0, fP.useState)(!1), [HP, ZP] = (0, fP.useState)(!1), nP = (0, fP.useCallback)((PP => {
        LP(PP), PP && ZP(!0)
      }), []), DP = RP.hudLayouts[AP].hudSafe;
      (0, fP.useLayoutEffect)((() => {
        const JP = PP.current.contentDocument;
        JP.open(), JP.write("<!DOCTYPE html><html><head></head><body></body></html>"), JP.close(), IP(JP)
      }), [PP]);
      const TP = (0, fP.useCallback)((() => {
          wP && ((0, VP.z)(wP), jP(RR(wP)), yP(function(PP, JP) {
            const RP = cJ(PP),
              [AP, fP, sP, SP] = JP ? (0, EP.B)(JP, window.innerWidth, window.innerHeight, RP) : RP;
            return {
              top: AP,
              right: fP,
              bottom: sP,
              left: SP
            }
          }(wP, DP)))
        }), [wP, DP]),
        hP = (0, fP.useCallback)((() => {
          wP && pP(fR(wP))
        }), [wP]),
        aP = (0, fP.useRef)((() => {}));
      return aP.current = () => {
        hP(), lP() || TP()
      }, (0, fP.useLayoutEffect)((() => {
        if (wP) return OJ(document, wP, (() => {
          aP.current()
        }), nP)
      }), [wP, nP]), (0, fP.useLayoutEffect)(hP, [hP, sP]), (0, fP.useLayoutEffect)((() => {
        wP && (rJ(document, wP, {
          keysAbove: zP
        }), oJ(document, wP, RP, AP, GP), hP(), TP())
      }), [wP, RP, AP, zP, SP, GP, sP, TP, hP]), (0, fP.useEffect)((() => {
        var PP;
        if (!wP) return;
        const JP = new ResizeObserver((() => {
          lP() || TP()
        }));
        for (const RP of wP.querySelectorAll(`[${XP.d}]`)) JP.observe(RP);
        return null === (PP = wP.fonts) || void 0 === PP || PP.ready.then(TP), () => {
          JP.disconnect()
        }
      }), [wP, TP, lP, SP]), {
        doc: wP,
        boxes: gP.boxes,
        pieces: gP.pieces,
        insets: vP,
        keysAbove: zP,
        ready: xP,
        settled: HP
      }
    }
    const GR = ["Above", "Below", "Left", "Right"];

    function lR(PP, JP, RP, AP, fP) {
      const sP = RP[PP],
        SP = (sP.left + sP.right) / 2,
        GP = (sP.top + sP.bottom) / 2,
        lP = (7.5 * JP.length + 14) / AP,
        wP = 18 / AP,
        IP = {
          Above: {
            left: SP - lP / 2,
            top: sP.top - wP,
            right: SP + lP / 2,
            bottom: sP.top
          },
          Below: {
            left: SP - lP / 2,
            top: sP.bottom,
            right: SP + lP / 2,
            bottom: sP.bottom + wP
          },
          Left: {
            left: sP.left - lP,
            top: GP - wP / 2,
            right: sP.left,
            bottom: GP + wP / 2
          },
          Right: {
            left: sP.right,
            top: GP - wP / 2,
            right: sP.right + lP,
            bottom: GP + wP / 2
          }
        },
        gP = PR(RP, PP),
        jP = {
          left: 0,
          top: 0,
          right: fP.width,
          bottom: fP.height
        };
      return GR[(0, tP.w)(GR.map((PP => IP[PP])), gP, {
        bounds: jP
      })]
    }

    function wR() {
      const [PP, JP] = (0, MP.d)();
      return (0, fP.useMemo)((() => ({
        width: PP,
        height: JP
      })), [PP, JP])
    }

    function IR(PP) {
      var JP;
      const {
        layout: RP,
        orientation: sP,
        selected: SP,
        onSelect: GP,
        onMove: wP,
        canMove: IP,
        actionButtons: gP,
        joystickFixed: jP,
        presence: vP,
        keyNames: zP,
        maxHeight: pP,
        fill: xP = !1,
        apiRef: LP
      } = PP, {
        t: HP
      } = (0, AP.A)(), ZP = wR(), DP = (null !== (JP = (0, yP.f)("maxAuraLevel")) && void 0 !== JP ? JP : 0) > 0, TP = RP.hudLayouts[sP], hP = (0, fP.useRef)(null), YP = (0, fP.useRef)(null), iP = (0, fP.useRef)(null), WP = (0, fP.useRef)(null), mP = (0, fP.useRef)(null), OP = (0, fP.useRef)(null), oP = (0, UP.b)(hP).width, NP = xP ? 1 : oP > 0 ? (0, tP.A)(oP, ZP.width, ZP.height, pP) : 0, cP = (0, fP.useRef)((() => !1)), FP = (0, fP.useCallback)((() => cP.current()), []), kP = `${gP}:${jP}:${DP}`, {
        doc: qP,
        boxes: eP,
        pieces: dP,
        insets: KP,
        keysAbove: BP,
        ready: CP,
        settled: MP
      } = SR(iP, {
        layout: RP,
        orientation: sP,
        viewport: ZP,
        replicaKey: kP,
        joystickFixed: jP,
        busy: FP
      }), uP = (0, fP.useCallback)((function(PP) {
        qP && function(PP, JP, RP, AP, fP) {
          oJ(document, PP, JP, RP, AP), "shop" === fP ? fR(PP) : (0, uJ.e)(PP)
        }(qP, PP, sP, jP, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
      }), [qP, sP, jP]), PJ = (0, fP.useCallback)((PP => {
        if (!qP || !MP) return null;
        uP(PP);
        const JP = fR(qP),
          RP = function(PP, JP) {
            let {
              boxes: RP,
              pieces: AP,
              pairHome: fP
            } = PP;
            const sP = AP.find((PP => XP.j.has(PP.id)));
            if (!sP || !fP) return RP;
            const SP = (0, tP.e)(fP),
              GP = JP(sP.id),
              lP = dJ(sP.box) / GP / 2,
              wP = (sP.box.bottom - sP.box.top) / GP / 2;
            return {
              ...RP,
              inventory: {
                left: SP.x - lP,
                top: SP.y - wP,
                right: SP.x + lP,
                bottom: SP.y + wP
              }
            }
          }(RR(qP), (JP => (0, aP.C)(PP, sP, JP)[2]));
        return {
          boxes: RP,
          keysAbove: JP,
          shopAlone: sR(qP)
        }
      }), [qP, MP, uP, sP]), JJ = (0, fP.useRef)(null), RJ = (0, fP.useRef)(null), AJ = (0, fP.useRef)(RP);
      AJ.current = RP;
      const fJ = (0, fP.useCallback)((() => {
        null !== JJ.current && (cancelAnimationFrame(JJ.current), JJ.current = null)
      }), []);
      (0, fP.useEffect)((() => fJ), [RP, fJ]);
      const sJ = (0, fP.useRef)(-1 / 0),
        {
          lockable: SJ
        } = PP,
        GJ = (0, fP.useCallback)((function(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (uP(PP, JP), sJ.current = performance.now(), !MP || 0 === RP.hudLayouts[sP].hudLocked.length) return;
          const AP = RP;
          fJ(), JJ.current = requestAnimationFrame((() => {
            var RP;
            if (JJ.current = null, AJ.current !== AP) return;
            const fP = (null === (RP = RJ.current) || void 0 === RP ? void 0 : RP.from) === AP ? RJ.current.measured : PJ(AP);
            fP && (RJ.current = {
              from: AP,
              measured: fP
            }), uP(fP ? BJ(AP, PP, sP, ZP, PJ, {
              canKeep: SJ,
              passes: 1,
              before: fP
            }) : PP, JP)
          }))
        }), [uP, MP, RP, sP, ZP, PJ, SJ, fJ]),
        lJ = VJ({
          preview: (PP, JP) => {
            JP ? GJ((0, aP.gb)(RP, sP, PP, JP), PP) : (fJ(), uP(RP, PP))
          },
          stageRef: YP,
          ringRef: WP,
          centreLineRef: mP,
          snapCentre: RP.hudSnapCentre,
          ready: MP,
          measure: PP => {
            const JP = qP && CP ? RR(qP).boxes[PP] : void 0;
            return JP && (0, tP.l)(JP, ZP.width, ZP.height) ? JP : null
          },
          k: NP,
          viewport: ZP,
          boxes: eP,
          pieces: dP,
          selected: SP,
          insets: KP,
          layout: TP,
          canMove: IP,
          onSelect: GP,
          onMove: (PP, JP, RP) => {
            fJ(), wP(PP, JP, RP)
          }
        });
      (0, fP.useLayoutEffect)((() => {
        cP.current = lJ.busy
      }), [lJ.busy]);
      const wJ = (0, fP.useRef)([]),
        IJ = (0, fP.useRef)(TP.hudElements);
      (0, fP.useEffect)((() => {
        for (const fP of Object.keys(TP.hudElements)) {
          var PP, JP, RP, AP;
          (null !== (PP = null === (JP = TP.hudElements[fP]) || void 0 === JP ? void 0 : JP[2]) && void 0 !== PP ? PP : 1) > (null !== (RP = null === (AP = IJ.current[fP]) || void 0 === AP ? void 0 : AP[2]) && void 0 !== RP ? RP : 1) && IP(fP) && !(0, VP.w)(fP, TP.hudElements[fP]) && wJ.current.push(...(0, XP.z)(fP, BP, IP))
        }
        IJ.current = TP.hudElements
      }), [TP.hudElements, IP, BP]), (0, fP.useEffect)((() => {
        if (!CP) return;
        const PP = (0, tP.C)(ZP.width, ZP.height, KP);
        for (const RP of (0, XP.w)(wJ.current.splice(0), eP, PP, IP)) {
          const AP = eP[RP];
          if (!AP || lJ.busy() || !(0, tP.l)(AP, ZP.width, ZP.height)) continue;
          const fP = (0, tP.G)(AP, PP);
          if (0 !== fP.x || 0 !== fP.y) {
            var JP;
            const [PP, AP] = null !== (JP = TP.hudElements[RP]) && void 0 !== JP ? JP : [0, 0];
            wP(RP, PP + fP.x / ZP.width, AP + fP.y / ZP.height)
          }
        }
      }), [eP, CP]), (0, fP.useImperativeHandle)(LP, (() => ({
        setScale: (PP, JP) => {
          GJ((0, aP.gb)(RP, sP, PP, {
            scale: JP
          }))
        },
        setKeyStyle: PP => {
          uP({
            ...RP,
            ...PP
          })
        },
        keepLocks: (PP, JP) => (fJ(), BJ(PP, JP, sP, ZP, PJ, {
          canKeep: SJ
        })),
        setSafe: PP => {
          const JP = (0, EP.B)(PP, ZP.width, ZP.height, cJ(null !== qP && void 0 !== qP ? qP : document));
          GJ((0, aP.nb)(RP, sP, PP)), OP.current && (OP.current.style.inset = JP.map((PP => PP * NP + "px")).join(" "))
        }
      })), [uP, GJ, PJ, fJ, SJ, qP, RP, sP, ZP, NP]);
      const gJ = (0, aP.r)(TP.hudElements),
        jJ = SP ? eP[SP] : void 0,
        vJ = SP ? (0, XP.r)(SP, gP, HP, zP) : "",
        yJ = (0, DJ.m)(ZP.width, ZP.height),
        zJ = SP ? (0, bP.h)(SP, dP, TP, yJ) : [],
        pJ = new Set((0, VP.t)(TP.hudElements)),
        xJ = (0, VP.H)(TP, (0, VP.G)(vP.rowIcons)).state,
        HJ = zJ.join(),
        nJ = (0, fP.useRef)(PP.onReady);
      nJ.current = PP.onReady, (0, fP.useEffect)((() => {
        var PP;
        null === (PP = nJ.current) || void 0 === PP || PP.call(nJ, MP)
      }), [MP]);
      const TJ = (0, fP.useRef)(PP.onMeasured);
      (0, fP.useLayoutEffect)((() => {
        TJ.current = PP.onMeasured
      }));
      const hJ = (0, fP.useRef)({
          layout: null,
          input: "",
          caps: {}
        }),
        aJ = [JR(dP), ZP.width, ZP.height, KP.top, KP.right, KP.bottom, KP.left, CP, kP].join("|");
      (0, fP.useEffect)((() => {
        const PP = HJ ? HJ.split(",") : [],
          JP = () => {
            var JP;
            null === (JP = TJ.current) || void 0 === JP || JP.call(TJ, eP, PP, hJ.current.caps)
          };
        let RP;
        const AP = () => {
          const PP = AJ.current;
          if (!qP || PP === hJ.current.layout && aJ === hJ.current.input) return !1;
          const fP = sJ.current + 250 - performance.now();
          return PP === hJ.current.layout && (fP > 0 || FP()) ? (RP = setTimeout((() => {
            AP() && JP()
          }), Math.max(fP, 62.5)), !1) : (hJ.current = {
            layout: PP,
            input: aJ,
            caps: {
              hotbar: kJ(qP, ZJ),
              cluster: AR(qP, (0, tP.C)(ZP.width, ZP.height, KP), ZJ)
            }
          }, !0)
        };
        return AP(), JP(), () => {
          clearTimeout(RP)
        }
      }), [eP, HJ, qP, ZP, KP, aJ, FP]);
      const YJ = PP => ({
        left: PP.left * NP,
        top: PP.top * NP,
        width: (PP.right - PP.left) * NP,
        height: (PP.bottom - PP.top) * NP
      });
      return (0, nP.jsx)("div", {
        ref: hP,
        className: lP()("HudPreviewBox", {
          Fill: xP
        }),
        style: {
          height: ZP.height * NP
        },
        children: (0, nP.jsxs)("div", {
          ref: YP,
          className: "HudPreviewStage",
          style: {
            width: ZP.width * NP,
            height: ZP.height * NP
          },
          children: [(0, nP.jsx)("iframe", {
            ref: iP,
            className: "HudPreviewFrame",
            title: HP("hudLayout:preview"),
            "aria-hidden": !0,
            tabIndex: -1,
            style: {
              width: ZP.width,
              height: ZP.height,
              transform: `scale(${NP})`
            }
          }), qP && (0, QP.createPortal)((0, nP.jsx)(LJ, {
            presence: vP,
            portraitPhone: yJ,
            hidden: gJ,
            actionButtons: gP,
            joystickFixed: jP,
            keysAbove: BP,
            auraBar: DP,
            trayState: xJ,
            moved: pJ
          }), qP.body), (0, nP.jsxs)("div", {
            className: "HudPreviewOverlay",
            ...lJ.handlers,
            children: [(0, nP.jsx)("div", {
              ref: OP,
              className: "HudPreviewSafeZone",
              style: {
                top: KP.top * NP,
                right: KP.right * NP,
                bottom: KP.bottom * NP,
                left: KP.left * NP
              }
            }), dP.map(((PP, JP) => {
              let {
                id: RP,
                box: AP
              } = PP;
              return (0, nP.jsx)("div", {
                className: "HudPreviewHandle",
                style: YJ((0, tP.t)(AP, 40 / NP))
              }, `${RP}:${JP}`)
            })), TP.hudLocked.map((PP => {
              const JP = eP[PP];
              return JP && (0, nP.jsx)("span", {
                className: "HudPreviewLockBadge",
                style: {
                  left: JP.right * NP,
                  top: JP.top * NP
                },
                children: (0, nP.jsx)(rP.b, {
                  name: "lock"
                })
              }, PP)
            })), (0, nP.jsx)("div", {
              ref: mP,
              className: "HudPreviewCentreLine",
              style: {
                left: ZP.width / 2 * NP
              }
            }), SP && jJ && (0, nP.jsx)("div", {
              ref: WP,
              className: lP()("HudPreviewRing", {
                Fixed: !IP(SP),
                Overlap: zJ.length > 0
              }),
              style: YJ(jJ),
              children: (0, nP.jsx)("span", {
                className: lP()("HudPreviewRingLabel", lR(SP, vJ, eP, NP, ZP)),
                children: vJ
              })
            })]
          })]
        })
      })
    }
    var gR = RP(11286);
    const jR = "hudFullScreen";

    function vR(PP) {
      let {
        onScale: JP,
        onHidden: RP,
        onReset: sP,
        locked: SP,
        lockable: GP,
        onLocked: lP,
        onClose: IP,
        ...gP
      } = PP;
      const {
        t: jP
      } = (0, AP.A)(), vP = (0, fP.useRef)(null);
      (0, CP.t)("popup", vP, IP),
      function(PP) {
        const JP = (0, fP.useRef)(PP);
        JP.current = PP, (0, fP.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [jR]: !0
          }, "");
          let PP = !1;
          const RP = () => {
            PP = !0, JP.current()
          };
          return window.addEventListener("popstate", RP), () => {
            var JP;
            window.removeEventListener("popstate", RP), !PP && null !== (JP = window.history.state) && void 0 !== JP && JP[jR] && window.history.back()
          }
        }), [])
      }(IP), (0, fP.useEffect)((() => {
        function PP(PP) {
          "Escape" === PP.key && (PP.stopPropagation(), IP())
        }
        return window.addEventListener("keydown", PP, !0), () => {
          window.removeEventListener("keydown", PP, !0)
        }
      }), [IP]);
      const {
        selected: yP
      } = gP, zP = (0, fP.useRef)(null), pP = (0, fP.useRef)(null), [xP, LP] = (0, fP.useState)(!1);
      (0, gR.c)(pP, !xP);
      const [HP, ZP] = (0, fP.useState)(null), [DP, TP] = (0, fP.useState)([]), [hP, aP] = HJ(), YP = (0, fP.useRef)(gP.selected);
      YP.current = gP.selected;
      const iP = (0, fP.useRef)({}),
        WP = (0, fP.useCallback)((() => {
          const PP = zP.current;
          PP && ZP(function(PP, JP, RP) {
            var AP;
            const {
              innerWidth: fP,
              innerHeight: sP
            } = window, SP = PP.offsetWidth, GP = PP.offsetHeight, lP = Math.max(NJ()[0], 6), wP = [];
            for (const jP of [lP, .2 * sP, .5 * sP - GP / 2, .33 * sP])
              for (const PP of [.5, .3, .7]) wP.push({
                left: Math.max(0, Math.min(fP - SP - 6, Math.max(6, fP * PP - SP / 2))),
                top: jP
              });
            const IP = wP.map((PP => ({
                left: PP.left - 6,
                top: PP.top - 6,
                right: PP.left + SP + 6,
                bottom: PP.top + GP + 6
              }))),
              gP = PR(JP, RP);
            return wP[(0, tP.w)(IP, gP, {
              avoid: RP && null !== (AP = JP[RP]) && void 0 !== AP ? AP : null
            })]
          }(PP, iP.current, YP.current))
        }), []),
        mP = (0, fP.useCallback)(((PP, JP, RP) => {
          TP(JP), aP(RP), iP.current = PP, WP()
        }), [WP, aP]);
      return (0, fP.useLayoutEffect)(WP, [gP.selected, WP]), (0, QP.createPortal)((0, nP.jsxs)("div", {
        ref: vP,
        className: "HudFullScreenEditor",
        children: [(0, nP.jsx)(IR, {
          ...gP,
          maxHeight: window.innerHeight,
          fill: !0,
          onMeasured: mP,
          onReady: LP,
          lockable: GP
        }), (0, nP.jsxs)("div", {
          ref: zP,
          className: "HudFullScreenToolbar",
          style: null === HP ? void 0 : {
            left: HP.left,
            top: HP.top,
            transform: "none"
          },
          children: [(0, nP.jsx)("div", {
            ref: pP,
            className: "HudFullScreenControls",
            children: (0, nP.jsx)(nJ, {
              selected: yP,
              layout: gP.layout.hudLayouts[gP.orientation],
              actionButtons: gP.actionButtons,
              keyNames: gP.keyNames,
              overlaps: DP,
              scaleCaps: hP,
              onScale: JP,
              onHidden: RP,
              onReset: sP,
              locked: SP,
              lockable: GP,
              onLocked: lP,
              joystickFixed: gP.joystickFixed
            })
          }), (0, nP.jsx)(wP.c, {
            className: "HudFullScreenDone",
            onClick: IP,
            padDefaultFocus: !0,
            children: jP("hudLayout:done")
          })]
        })]
      }), document.body)
    }
    var yR = RP(11292);
    const zR = [{
      colour: RP(3933).b,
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

    function pR(PP) {
      let {
        colour: JP,
        previewApi: RP
      } = PP;
      const {
        t: sP
      } = (0, AP.A)(), [SP, GP] = (0, fP.useState)(null), lP = (0, fP.useRef)(null), wP = (0, fP.useRef)(), IP = (0, fP.useRef)(!1), gP = (0, fP.useCallback)((() => {
        clearTimeout(wP.current), null !== lP.current && ((0, aP.V)(lP.current), lP.current = null)
      }), []);
      return (0, fP.useEffect)((() => gP), [gP]), (0, nP.jsx)(yR.d, {
        label: sP("hudLayout:keyColour"),
        value: null !== SP && void 0 !== SP ? SP : JP,
        swatches: zR.map((PP => ({
          colour: PP.colour,
          label: sP(`hudLayout:keyColour_${PP.name}`)
        }))),
        customLabel: sP("hudLayout:keyColourCustom"),
        onChange: PP => {
          var JP;
          lP.current = PP, GP(PP), null === (JP = RP.current) || void 0 === JP || JP.setKeyStyle({
            hudKeyColour: PP
          }), clearTimeout(wP.current), wP.current = setTimeout((() => {
            gP(), GP(null)
          }), 250), IP.current || (IP.current = !0, (0, TP.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: "colour"
          }))
        }
      })
    }
    const xR = PP => `${Math.round(100*PP)}%`;

    function LR(PP) {
      let {
        info: JP,
        tuple: RP,
        props: fP
      } = PP;
      const {
        t: sP
      } = (0, AP.A)();
      return (0, nP.jsx)(vP.h, {
        name: sP("hudLayout:size"),
        min: aP.m,
        max: aP.k,
        step: ZJ,
        initValue: RP[2],
        disabled: fP.locked.has(JP.id),
        selectableMax: fP.scaleCaps[JP.id],
        cappedNote: sP("hudLayout:sizeCapped"),
        format: xR,
        onChange: PP => {
          fP.onScalePreview(JP.id, PP)
        },
        onChangeComplete: PP => {
          fP.onScale(JP.id, PP)
        }
      })
    }

    function HR(PP) {
      const {
        t: JP
      } = (0, AP.A)(), {
        present: RP,
        elements: sP,
        selected: SP,
        onSelect: GP,
        onHidden: wP,
        onReset: IP,
        note: gP,
        actionButtons: jP,
        keyNames: vP,
        sizeBesidePreview: yP,
        locked: zP,
        lockable: pP,
        onLocked: xP
      } = PP, {
        rowIconsOpen: LP,
        onRowIconsOpen: HP
      } = PP, ZP = (0, fP.useRef)(null), DP = null !== SP && (LP || !(0, aP.R)(SP));
      return (0, fP.useEffect)((() => {
        var PP;
        const JP = SP ? null === (PP = ZP.current) || void 0 === PP ? void 0 : PP.querySelector(`[data-hud-row="${SP}"]`) : null;
        if (!JP) return;
        const RP = JP.closest(".SettingsMenuRight"),
          AP = performance.now();
        let fP = null;
        const sP = () => {
            clearInterval(lP), null === RP || void 0 === RP || RP.removeEventListener("scroll", GP)
          },
          GP = () => {
            MJ() || sP()
          },
          lP = setInterval((() => {
            const PP = performance.now();
            PP - AP > 1500 ? sP() : MJ() ? fP = null : null === fP ? fP = PP : PP - fP >= 150 && (sP(), function(PP) {
              var JP;
              const RP = PP.closest(".SettingsMenuRight"),
                AP = null === (JP = PP.closest(".HudLayoutSettings")) || void 0 === JP ? void 0 : JP.querySelector(".HudLayoutPreviewBox");
              if (!RP || !AP) return;
              const fP = AP.getBoundingClientRect().bottom + 8,
                sP = RP.getBoundingClientRect().bottom - 8,
                SP = PP.getBoundingClientRect();
              SP.top < fP ? RP.scrollBy({
                top: SP.top - fP,
                behavior: "smooth"
              }) : SP.bottom > sP && RP.scrollBy({
                top: Math.min(SP.bottom - sP, SP.top - fP),
                behavior: "smooth"
              })
            }(JP))
          }), 50);
        return null === RP || void 0 === RP || RP.addEventListener("scroll", GP, {
          passive: !0
        }), sP
      }), [SP, DP]), (0, nP.jsx)("div", {
        ref: ZP,
        className: "SettingBoxGroup HudElementList",
        children: XP.i.filter((PP => RP.has(PP.id) && (LP || !(0, aP.R)(PP.id)))).map((RP => {
          const AP = (0, aP.F)(sP, RP.id),
            fP = (0, aP.u)(sP, RP.id),
            ZP = RP.id === SP,
            DP = RP.scale && !yP,
            TP = gP(RP.id, ZP);
          return (0, nP.jsxs)("div", {
            "data-hud-row": RP.id,
            className: lP()("SettingBox HudElementRow", {
              Open: ZP,
              Hidden: fP,
              Child: void 0 !== RP.parent,
              Grandchild: (0, XP.m)(RP.id).length > 1
            }),
            children: [(0, nP.jsxs)("div", {
              className: "HudElementRowHead",
              children: [(0, nP.jsx)("button", {
                type: "button",
                className: "HudElementRowName",
                "aria-expanded": DP ? ZP : void 0,
                onClick: () => {
                  GP(RP.id)
                },
                children: (0, nP.jsxs)("span", {
                  className: "HudElementRowLabel",
                  children: [(0, XP.r)(RP.id, jP, JP, vP), RP.scale && 1 !== AP[2] && !(ZP && DP) && (0, nP.jsxs)(nP.Fragment, {
                    children: [" ", (0, nP.jsx)("span", {
                      className: "HudElementRowSize",
                      children: xR(AP[2])
                    })]
                  }), DP && (0, nP.jsxs)(nP.Fragment, {
                    children: [" ", (0, nP.jsx)("span", {
                      className: "HudElementRowChevron",
                      children: "\u25be"
                    })]
                  })]
                })
              }), (0, nP.jsx)(FP, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: RP.id,
                actionButtons: jP,
                keyNames: vP,
                locked: zP.has(RP.id),
                lockable: pP(RP.id),
                onLocked: xP
              }), "menu" === RP.id && (0, nP.jsx)(kP, {
                className: "HudElementRowIcon",
                open: LP,
                name: (0, XP.r)(RP.id, jP, JP, vP),
                onToggle: HP
              }), "menu" !== RP.id && (0, nP.jsx)(NP, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: RP.id,
                elements: sP,
                actionButtons: jP,
                keyNames: vP,
                onHidden: wP
              }), (0, nP.jsx)(cP, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                onlyWhenMoved: !0,
                locked: zP.has(RP.id),
                id: RP.id,
                elements: sP,
                actionButtons: jP,
                keyNames: vP,
                onReset: IP
              })]
            }), ZP && DP && (0, nP.jsx)(LR, {
              info: RP,
              tuple: AP,
              props: PP
            }), TP && (0, nP.jsx)("div", {
              className: "HudElementNote",
              children: TP
            })]
          }, RP.id)
        }))
      })
    }

    function ZR(PP) {
      let {
        preview: JP,
        quick: RP,
        onFullScreen: sP,
        resting: SP,
        onSidePanel: GP
      } = PP;
      const {
        t: lP
      } = (0, AP.A)(), IP = wR(), gP = (0, fP.useRef)(null), {
        width: jP
      } = (0, UP.b)(gP), vP = Math.floor(IP.width * Math.min(1, JP.maxHeight / IP.height)), yP = jP - vP - 12, zP = yP >= 130, pP = jP > 0;
      (0, fP.useEffect)((() => {
        pP && GP(zP)
      }), [pP, zP, GP]);
      const xP = (0, tP.A)(zP ? vP : jP, IP.width, IP.height, JP.maxHeight),
        LP = SP ? (0, nP.jsx)("div", {
          className: "HudPreviewResting",
          style: {
            height: IP.height * xP
          }
        }) : (0, nP.jsx)(IR, {
          ...JP
        }),
        HP = PP => (0, nP.jsxs)(wP.O, {
          className: "HudLayoutFullScreenButton",
          ariaLabel: lP("hudLayout:fullScreen"),
          analyticsClick: {
            id: "hud_layout.full_screen"
          },
          onClick: sP,
          children: [(0, nP.jsx)(rP.b, {
            name: "expand"
          }), PP && (0, nP.jsx)("span", {
            children: lP("hudLayout:fullScreen")
          })]
        });
      return (0, nP.jsxs)("div", {
        ref: gP,
        className: "SettingBox HudLayoutPreviewBox",
        children: [jP > 0 && zP && (0, nP.jsxs)("div", {
          className: "HudLayoutPreviewRow",
          children: [(0, nP.jsx)("div", {
            style: {
              width: vP
            },
            children: LP
          }), (0, nP.jsx)("div", {
            className: "HudLayoutSidePanel",
            children: (0, nP.jsx)(nJ, {
              selected: JP.selected,
              ...RP,
              joystickFixed: JP.joystickFixed,
              extra: HP(!JP.selected || yP >= 278)
            })
          })]
        }), jP > 0 && !zP && (0, nP.jsxs)(nP.Fragment, {
          children: [LP, (0, nP.jsx)("div", {
            className: "HudLayoutCornerButton",
            children: HP(!1)
          })]
        })]
      })
    }
    var nR = RP(6029),
      DR = RP(3922),
      TR = RP(3844);
    const hR = PP => {
      const JP = EP.r * ("sides" === PP ? window.innerWidth : window.innerHeight);
      return Math.min(64, 2 * Math.floor(JP / 2))
    };

    function aR(PP, JP, RP) {
      const [AP, fP, sP, SP] = PP;
      return "sides" === JP ? [AP, RP, sP, RP] : [RP, fP, RP, SP]
    }
    const YR = [null, null, null, null],
      iR = PP => `${PP}px`;

    function WR(PP) {
      let {
        safe: JP,
        onPreview: RP,
        onCommit: sP
      } = PP;
      const {
        t: SP
      } = (0, AP.A)(), GP = (0, EP.B)(null !== JP && void 0 !== JP ? JP : YR, window.innerWidth, window.innerHeight, cJ(document).map(Math.round)), lP = (0, fP.useRef)(null !== JP && void 0 !== JP ? JP : YR);
      lP.current = null !== JP && void 0 !== JP ? JP : YR;
      const IP = PP => {
        const JP = Math.min(hR(PP), "sides" === PP ? Math.max(GP[1], GP[3]) : Math.max(GP[0], GP[2]));
        return (0, nP.jsx)(vP.h, {
          name: SP("sides" === PP ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
          min: 0,
          max: hR(PP),
          step: 2,
          initValue: JP,
          format: iR,
          onChange: JP => {
            RP(aR(lP.current, PP, JP))
          },
          onChangeComplete: AP => {
            if (AP === JP) return void RP(lP.current);
            const fP = aR(lP.current, PP, AP);
            lP.current = fP, sP(fP), (0, TP.reportAnalyticsClick)({
              id: "hud_layout.safe_zone",
              value: PP
            })
          }
        })
      };
      return (0, nP.jsxs)("div", {
        className: "SettingBoxGroup HudSafeZone",
        children: [(0, nP.jsxs)("div", {
          className: "SettingBox HudSafeZoneHeader",
          children: [(0, nP.jsx)("div", {
            children: SP("hudLayout:safeZone")
          }), (0, nP.jsx)(wP.O, {
            active: null === JP,
            pressed: null === JP,
            onClick: () => {
              sP(null)
            },
            children: SP("hudLayout:safeZoneAuto")
          })]
        }), IP("sides"), IP("ends")]
      })
    }
    const mR = {
      cluster: "hudLayout:clusterNote",
      inventory: "hudLayout:inventoryNote",
      menu: "hudLayout:menuNote",
      arrows: "hudLayout:arrowsNote",
      sprint: "hudLayout:sprintNote",
      effects: "hudLayout:effectsNote",
      zoom: "hudLayout:zoomNote",
      drop: "hudLayout:dropNote"
    };

    function OR() {
      const {
        t: PP
      } = (0, AP.A)(), JP = (0, aP.fb)(), {
        clientEscMenuOptions: RP
      } = (0, IP.q)(["clientEscMenuOptions"]), sP = (0, YP.h)(), SP = JP.hudLayouts[sP], [GP, lP] = (0, fP.useState)(null), {
        rowIconsOpen: gP,
        onRowIconsOpen: jP,
        select: yP
      } = function(PP, JP) {
        const [RP, AP] = (0, fP.useState)((() => aP.J.some((JP => void 0 !== PP.hudElements[JP] || PP.hudLocked.includes(JP))))), sP = (0, fP.useCallback)((PP => {
          JP(PP), (0, aP.R)(PP) && AP(!0)
        }), [JP]);
        return {
          rowIconsOpen: RP,
          onRowIconsOpen: AP,
          select: sP
        }
      }(SP, lP), [zP, pP] = (0, fP.useState)([]), [xP, LP] = (0, fP.useState)(null), [HP, ZP] = HJ(), DP = (0, fP.useCallback)(((PP, JP, RP) => {
        pP(JP), ZP(RP);
        const AP = Object.keys(PP);
        LP((PP => (null === PP || void 0 === PP ? void 0 : PP.size) === AP.length && AP.every((JP => PP.has(JP))) ? PP : new Set(AP)))
      }), [ZP]), {
        gameState: hP
      } = (0, IP.q)(["gameState"]), iP = (0, DR.j)(), mP = (0, TR.q)(), [OP] = (0, fP.useState)((() => {
        var PP, JP, RP, AP;
        return "inGame" === hP ? (0, JJ.A)(document, iP, {
          rightOfCamera: null !== (PP = null === (JP = mP.rightOfCamera) || void 0 === JP ? void 0 : JP.icon) && void 0 !== PP ? PP : null,
          leftEnd: null !== (RP = null === (AP = mP.leftEnd) || void 0 === AP ? void 0 : AP.icon) && void 0 !== RP ? RP : null
        }) : JJ.e
      })), rP = (0, fP.useRef)(null), oP = (0, fP.useRef)(null), NP = function(PP) {
        const [JP, RP] = (0, fP.useState)((() => .4 * window.innerHeight));
        return (0, fP.useLayoutEffect)((() => {
          var JP;
          const AP = null === (JP = PP.current) || void 0 === JP ? void 0 : JP.closest(".SettingsMenuRight");
          if (!AP) return;
          const fP = () => {
            const PP = AP.clientHeight < rR ? .4 : .5;
            RP(Math.max(80, AP.clientHeight * PP - 24))
          };
          fP();
          const sP = new ResizeObserver(fP);
          return sP.observe(AP), () => {
            sP.disconnect()
          }
        }), [PP]), JP
      }(oP), cP = (0, nR.p)(RP.joystickMode), FP = RP.touchActionButtons, kP = (0, fP.useMemo)((() => (0, JJ.w)(OP, FP)), [OP, FP]), qP = (0, fP.useMemo)((() => new Set((0, JJ.v)(OP, FP).map((PP => JJ.i[PP])))), [OP, FP]);
      (0, fP.useEffect)((() => {
        (0, TP.reportAnalyticsClick)({
          id: "hud_layout.open"
        })
      }), []);
      const [eP, dP] = (0, fP.useState)(!1), [QP, CP] = (0, fP.useState)(!1), MP = (0, fP.useRef)(null);
      (0, gR.c)(MP, !QP);
      const [UP, tP] = (0, fP.useState)(!1), bP = (0, fP.useCallback)((() => {
        tP(!1)
      }), []), EP = (0, fP.useMemo)((() => new Set(SP.hudLocked)), [SP.hudLocked]), uP = PP => {
        var JP, RP;
        const AP = (0, aP.o)(),
          fP = PP(AP);
        (0, aP.bb)(null !== (JP = null === (RP = rP.current) || void 0 === RP ? void 0 : RP.keepLocks(AP, fP)) && void 0 !== JP ? JP : fP)
      }, PJ = (PP, JP) => {
        uP((RP => (0, aP.gb)(RP, sP, PP, JP)))
      }, RJ = (PP, JP, RP) => {
        PJ(PP, {
          dx: JP,
          dy: RP
        }), (0, TP.reportAnalyticsClick)({
          id: "hud_layout.edit",
          value: `move:${PP}`
        })
      }, AJ = (PP, JP) => {
        uP((RP => (0, aP.jb)(RP, sP, PP, JP)))
      }, fJ = PP => {
        const JP = XP.g[PP];
        return (JP.move || JP.scale) && ("joystick" !== PP || cP) && !(0, VP.w)(PP, SP.hudElements[PP])
      }, sJ = PP => XP.g[PP].move && ("joystick" !== PP || cP) && !EP.has(PP), SJ = new Set(XP.i.map((PP => PP.id)).filter((PP => {
        const JP = (0, aP.R)(PP) && !OP.rowIcons.includes(PP) || aP.v[PP].hiddenByDefault && !(0, JJ.t)(OP, PP);
        return null === xP || xP.has(PP) || (0, aP.u)(SP.hudElements, PP) && !JP
      }))), GJ = {
        present: SJ,
        actionButtons: FP,
        keyNames: kP,
        scaleCaps: HP,
        sizeBesidePreview: eP,
        elements: SP.hudElements,
        selected: GP,
        onSelect: yP,
        rowIconsOpen: gP,
        onRowIconsOpen: jP,
        onScalePreview: (PP, JP) => {
          var RP;
          null === (RP = rP.current) || void 0 === RP || RP.setScale(PP, JP)
        },
        onScale: (PP, JP) => {
          PJ(PP, {
            scale: JP
          }), (0, TP.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `size:${PP}`
          })
        },
        onHidden: (PP, JP) => {
          PJ(PP, {
            hidden: JP
          }), (0, TP.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `${JP?"hide":"show"}:${PP}`
          })
        },
        onReset: PP => {
          PJ(PP, aP.e)
        },
        locked: EP,
        lockable: fJ,
        onLocked: AJ,
        note: (JP, RP) => {
          const AP = RP && zP.length > 0 ? PP("hudLayout:overlapsNote", {
            names: (0, XP.o)(zP, FP, PP, kP)
          }) : null;
          if (RP && KP(JP, cP)) return (0, nP.jsxs)(nP.Fragment, {
            children: [AP && (0, nP.jsx)("span", {
              children: AP
            }), (0, nP.jsx)("span", {
              children: PP("hudLayout:floatingJoystickNote")
            }), !eP && (0, nP.jsx)(BP, {})]
          });
          if (AP) return AP;
          const fP = RP && EP.has(JP) ? PP("hudLayout:lockedNote") : null,
            sP = RP && qP.has(JP) ? PP("hudLayout:contextSlotNote") : null;
          if (fP || sP) return (0, nP.jsxs)(nP.Fragment, {
            children: [fP && (0, nP.jsx)("span", {
              children: fP
            }), sP && (0, nP.jsx)("span", {
              children: sP
            })]
          });
          if (RP && (0, VP.w)(JP, SP.hudElements[JP]) && sJ(JP)) return PP("hudLayout:rowIconNote");
          const GP = mR[JP];
          return RP && GP ? PP(GP) : (0, XP.s)(JP) && (0, aP.u)(SP.hudElements, JP) ? PP("hudLayout:inventoryHiddenNote", {
            name: (0, XP.r)(JP, FP, PP, kP)
          }) : null
        }
      };
      return (0, nP.jsxs)("div", {
        ref: oP,
        className: "HudLayoutSettings",
        children: [(0, nP.jsxs)("div", {
          ref: MP,
          className: "HudLayoutBody",
          children: [(0, nP.jsx)("div", {
            className: "HudLayoutOrientation",
            children: PP("landscape" === sP ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
          }), (0, nP.jsx)(ZR, {
            preview: {
              layout: JP,
              orientation: sP,
              selected: GP,
              onSelect: yP,
              onMove: RJ,
              canMove: sJ,
              actionButtons: FP,
              joystickFixed: cP,
              presence: OP,
              keyNames: kP,
              maxHeight: NP,
              apiRef: rP,
              onMeasured: DP,
              onReady: CP,
              lockable: fJ
            },
            quick: {
              layout: SP,
              actionButtons: FP,
              keyNames: kP,
              scaleCaps: HP,
              overlaps: zP,
              onScale: GJ.onScale,
              onHidden: GJ.onHidden,
              onReset: GJ.onReset,
              locked: EP,
              lockable: fJ,
              onLocked: AJ
            },
            onFullScreen: () => {
              tP(!0)
            },
            resting: UP,
            onSidePanel: dP
          }), UP && (0, nP.jsx)(vR, {
            layout: JP,
            orientation: sP,
            selected: GP,
            onSelect: yP,
            onMove: RJ,
            canMove: sJ,
            actionButtons: FP,
            joystickFixed: cP,
            presence: OP,
            keyNames: kP,
            onScale: GJ.onScale,
            onHidden: GJ.onHidden,
            onReset: GJ.onReset,
            locked: EP,
            lockable: fJ,
            onLocked: AJ,
            apiRef: rP,
            onClose: bP
          }), (0, nP.jsx)(WR, {
            safe: SP.hudSafe,
            onCommit: PP => {
              uP((JP => (0, aP.nb)(JP, sP, PP)))
            },
            onPreview: PP => {
              var JP;
              null === (JP = rP.current) || void 0 === JP || JP.setSafe(PP)
            }
          }), (0, nP.jsx)(vP.c, {
            label: PP("hudLayout:snapCentre"),
            checked: JP.hudSnapCentre,
            onClick: PP => {
              (0, aP.$)(PP)
            },
            circleInfoText: PP("hudLayout:snapCentreInfo")
          }), (0, nP.jsx)(HR, {
            ...GJ
          }), (0, nP.jsx)(vP.d, {
            label: PP("hudLayout:shape"),
            options: aP.N.map((JP => ({
              value: JP,
              label: PP(`hudLayout:shape_${JP}`)
            }))),
            value: JP.hudShape,
            onChange: PP => {
              uP((JP => ({
                ...JP,
                hudShape: PP
              }))), (0, TP.reportAnalyticsClick)({
                id: "hud_layout.shape",
                value: PP
              })
            }
          }), (0, nP.jsx)(vP.h, {
            name: PP("hudLayout:opacity"),
            min: aP.g,
            max: 1,
            step: .05,
            initValue: JP.hudKeyOpacity,
            format: PP => `${Math.round(100*PP)}%`,
            circleInfoText: PP("hudLayout:opacityInfo"),
            onChange: PP => {
              var JP;
              null === (JP = rP.current) || void 0 === JP || JP.setKeyStyle({
                hudKeyOpacity: PP
              })
            },
            onChangeComplete: PP => {
              (0, aP.Y)(PP), (0, TP.reportAnalyticsClick)({
                id: "hud_layout.edit",
                value: "opacity"
              })
            }
          }), (0, nP.jsx)(pR, {
            colour: JP.hudKeyColour,
            previewApi: rP
          })]
        }), (0, nP.jsx)(wP.J, {
          className: "HudLayoutResetAll",
          analyticsClick: {
            id: "hud_layout.reset_all"
          },
          onClick: () => {
            !async function() {
              const PP = WP.NotificationProvider.showPromptPopup({
                title: "hudLayout:resetAllTitle",
                subtitle: "hudLayout:resetAllSubtitle",
                confirmText: "hudLayout:resetAllConfirm",
                cancelText: "general:cancel",
                destructive: !0
              });
              !0 === await PP.getResult() && (0, aP.S)()
            }()
          },
          children: PP("hudLayout:resetAll")
        })]
      })
    }
    const rR = 350;
    const XR = [function() {
      const {
        t: PP
      } = (0, AP.A)(), [JP, RP] = (0, fP.useState)(!1), sP = (0, fP.useRef)(null);
      return (0, fP.useEffect)((() => {
        var PP;
        JP && (null === (PP = sP.current) || void 0 === PP || PP.scrollIntoView({
          block: "start",
          behavior: "smooth"
        }))
      }), [JP]), (0, nP.jsxs)("div", {
        className: "HudLayoutSection",
        children: [(0, nP.jsx)(mP.d, {
          ref: sP,
          icon: "arrows-up-down-left-right",
          title: PP("hudLayout:title"),
          sub: PP("hudLayout:entrySub"),
          expanded: JP,
          onClick: () => {
            RP(!JP)
          }
        }), JP && (0, nP.jsx)(OR, {})]
      })
    }, function() {
      const {
        t: PP
      } = (0, AP.A)(), {
        gameState: JP
      } = (0, IP.q)(["gameState"]), RP = (0, hP.k)((0, yP.j)("runningSpeed"), (0, yP.j)("walkingSpeed")), fP = !(0, aP.u)((0, YP.g)().hudElements, "sprint");
      return "inGame" !== JP || RP ? (0, nP.jsx)(vP.c, {
        label: PP("touchSettings:sprintKey"),
        checked: fP,
        onClick: PP => {
          (0, aP.U)("sprint", !PP), (0, TP.reportAnalyticsClick)({
            id: "touch_settings.sprint_key",
            value: PP ? "show" : "hide"
          })
        },
        circleInfoText: PP("touchSettings:sprintKeyInfo")
      }) : null
    }, function() {
      const {
        t: PP
      } = (0, AP.A)(), {
        joystickMode: JP,
        touchSpeedCurve: RP,
        autorun: fP,
        jumpLock: sP,
        touchEdgeGuard: SP
      } = (0, IP.q)(["clientEscMenuOptions"]).clientEscMenuOptions;
      return (0, nP.jsxs)(nP.Fragment, {
        children: [(0, nP.jsx)(vP.d, {
          label: PP("settingsMenu:joystick"),
          options: ZP.Mb.map((JP => ({
            value: JP,
            label: PP(DP[JP])
          }))),
          value: JP,
          onChange: PP => {
            IP.e.setClientEscMenuOptions({
              joystickMode: PP
            })
          },
          circleInfoText: PP("settingsMenu:joystickInfo")
        }), (0, nP.jsx)(vP.c, {
          label: PP("settingsMenu:preciseWalking"),
          checked: RP,
          onClick: PP => {
            IP.e.setClientEscMenuOptions({
              touchSpeedCurve: PP
            })
          },
          circleInfoText: PP("settingsMenu:preciseWalkingInfo")
        }), (0, nP.jsx)(vP.c, {
          label: PP("settingsMenu:autoRun"),
          checked: fP,
          onClick: PP => {
            IP.e.setClientEscMenuOptions({
              autorun: PP
            })
          },
          circleInfoText: PP("settingsMenu:autoRunInfo")
        }), (0, nP.jsx)(vP.c, {
          label: PP("settingsMenu:jumpLock"),
          checked: sP,
          onClick: PP => {
            IP.e.setClientEscMenuOptions({
              jumpLock: PP
            })
          },
          circleInfoText: PP("settingsMenu:jumpLockInfo")
        }), (0, nP.jsx)(vP.c, {
          label: PP("touchSettings:stopAtEdges"),
          checked: SP,
          onClick: PP => {
            IP.e.setClientEscMenuOptions({
              touchEdgeGuard: PP
            })
          },
          circleInfoText: PP("touchSettings:stopAtEdgesInfo")
        })]
      })
    }, function() {
      return (0, nP.jsx)(HP.b, {})
    }, function() {
      const {
        t: PP
      } = (0, AP.A)(), {
        clientEscMenuOptions: JP
      } = (0, IP.q)(["clientEscMenuOptions"]);
      return (0, iP.e)() ? (0, nP.jsx)(vP.c, {
        label: PP("settingsMenu:vibration"),
        checked: JP.vibration,
        onClick: PP => {
          IP.e.setClientEscMenuOptions({
            vibration: PP
          })
        },
        circleInfoText: PP("settingsMenu:vibrationInfo")
      }) : null
    }];

    function oR() {
      return (0, nP.jsx)(nP.Fragment, {
        children: XR.map(((PP, JP) => (0, nP.jsx)(PP, {}, JP)))
      })
    }
    var NR = RP(11127),
      cR = RP(11125),
      FR = RP(2078);

    function kR() {
      const {
        t: PP
      } = (0, AP.A)(), JP = (0, NR.m)(), RP = cR.d.filter((PP => void 0 !== JP[PP])).length;
      return (0, nP.jsx)("div", {
        className: "ControlsContainer QuickChatPhrasesSection",
        children: (0, nP.jsxs)(KR, {
          title: PP("quickChat:settingsTitle"),
          defaultOpen: !1,
          children: [cR.d.map(((PP, RP) => (0, nP.jsx)(qR, {
            phraseKey: PP,
            number: RP + 1,
            custom: JP[PP]
          }, PP))), RP > 1 && (0, nP.jsx)(wP.J, {
            className: "QuickChatPhrasesResetAll",
            onClick: NR.i,
            children: PP("quickChat:resetAll")
          })]
        })
      })
    }

    function qR(PP) {
      let {
        phraseKey: JP,
        number: RP,
        custom: sP
      } = PP;
      const {
        t: SP
      } = (0, AP.A)(), GP = SP(JP), lP = null !== sP && void 0 !== sP ? sP : GP, IP = (0, fP.useRef)(null);
      return (0, fP.useEffect)((() => {
        const PP = IP.current;
        return () => {
          var RP;
          PP && (null !== (RP = (0, NR.e)()[JP]) && void 0 !== RP ? RP : GP) === lP && (0, NR.l)(JP, PP.value, GP)
        }
      }), [JP, GP, lP]), (0, nP.jsxs)("div", {
        className: "ControlRow QuickChatPhraseRow",
        children: [(0, nP.jsx)(FR.b, {
          domRef: IP,
          className: "QuickChatPhraseInput",
          defaultValue: lP,
          maxLength: PJ.Fd,
          ariaLabel: SP("quickChat:phraseNumber", {
            number: RP
          }),
          onEnter: () => {
            var PP;
            null === (PP = IP.current) || void 0 === PP || PP.blur()
          },
          onBlur: () => {
            var PP;
            const RP = IP.current;
            RP && ((0, NR.l)(JP, RP.value, GP), RP.value = null !== (PP = (0, NR.e)()[JP]) && void 0 !== PP ? PP : GP)
          }
        }, lP), (0, nP.jsx)(wP.O, {
          className: "QuickChatPhraseReset",
          disabled: void 0 === sP,
          ariaLabel: SP("quickChat:resetPhrase", {
            number: RP
          }),
          onClick: () => {
            (0, NR.j)(JP)
          },
          children: (0, nP.jsx)(rP.b, {
            name: "rotate-left"
          })
        })]
      })
    }
    var eR = RP(5941);

    function dR() {
      const {
        t: PP
      } = (0, AP.A)(), {
        isTouchScreen: JP,
        clientEscMenuOptions: RP,
        gameState: SP
      } = (0, IP.q)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), GP = (0, yP.j)("ezBridging"), lP = (0, yP.j)("ezTowering"), pP = "inGame" !== SP || !0 === GP, xP = (0, zP.i)(), HP = null !== xP && ("inGame" !== SP || !0 === lP), [, ZP] = (0, fP.useReducer)((PP => PP + 1), 0), DP = (0, LP.e)(), [TP, hP] = (0, fP.useState)(eR.g);
      return (0, nP.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [DP && (0, nP.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, nP.jsx)("div", {
            children: PP("controller:settingsControlsNote")
          }), (0, nP.jsx)(wP.O, {
            onClick: () => {
              IP.e.set({
                openSettingsCategory: "controller"
              })
            },
            children: PP("controller:settingsOpenController")
          })]
        }), (0, gP.isTouchscreen)() && !(0, gP.isMobile)() ? (0, nP.jsx)(nP.Fragment, {
          children: (0, nP.jsx)(vP.c, {
            label: PP("settingsMenu:useTouchControls"),
            checked: TP,
            onClick: PP => {
              (0, eR.c)(PP), hP(PP)
            }
          })
        }) : null, JP && (0, nP.jsx)(oR, {}), (JP || DP) && (0, nP.jsx)(kR, {}), pP && (0, nP.jsx)(vP.c, {
          label: PP("settingsMenu:ezBridging"),
          checked: RP.ezBridging,
          onClick: PP => {
            IP.e.setClientEscMenuOptions({
              ezBridging: PP
            })
          },
          circleInfoText: PP("settingsMenu:ezBridgingInfo")
        }), HP && (0, nP.jsx)(vP.c, {
          label: PP("settingsMenu:ezTowering"),
          checked: RP.ezTowering,
          onClick: PP => {
            IP.e.setClientEscMenuOptions({
              ezTowering: PP
            })
          },
          circleInfoText: PP("jump" === xP ? "ezTowering:jumpInfo" : "settingsMenu:ezToweringInfo")
        }), (0, nP.jsx)(vP.c, {
          label: PP("settingsMenu:crouchToggle"),
          checked: RP.crouchIsToggle,
          onClick: PP => {
            IP.e.setClientEscMenuOptions({
              crouchIsToggle: PP
            })
          },
          circleInfoText: PP("settingsMenu:crouchToggleInfo")
        }), (0, nP.jsx)(vP.c, {
          label: PP("settingsMenu:hideUiToggle"),
          checked: RP.hideUiIsToggle,
          onClick: PP => {
            IP.e.setClientEscMenuOptions({
              hideUiIsToggle: PP
            })
          },
          circleInfoText: PP("settingsMenu:hideUiToggleInfo")
        }), "mouseOnly" !== (0, jP.b)() && (0, nP.jsx)(vP.h, {
          name: PP("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: RP.touchscreenSensitivity,
          onChange: PP => {
            IP.e.setClientEscMenuOptions({
              touchscreenSensitivity: PP
            })
          }
        }), !(0, gP.isMobile)() && (0, nP.jsx)(vP.h, {
          name: PP("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: RP.mouseSensitivity,
          onChange: PP => {
            IP.e.setClientEscMenuOptions({
              mouseSensitivity: PP
            })
          }
        }), !(0, gP.isMobile)() && (0, nP.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, nP.jsx)("div", {
            className: "SliderText",
            children: PP("settingsMenu:keyBindings")
          }), sP.e.map((JP => (0, nP.jsx)(KR, {
            title: PP(JP.name.translationKey, JP.name.params),
            defaultOpen: sP.h.has(JP.id),
            children: JP.actions.map((PP => (0, nP.jsx)(BR, {
              noaAction: PP,
              forceUpdate: ZP,
              clashesWith: JP.clashesWith,
              showPadGlyph: DP
            }, PP)))
          }, JP.name.translationKey))), (0, nP.jsx)(wP.J, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, sP.E)(), ZP()
            },
            children: PP("controls:resetBindings")
          })]
        })]
      })
    }

    function KR(PP) {
      let {
        title: JP,
        defaultOpen: RP,
        children: AP
      } = PP;
      const [sP, SP] = (0, fP.useState)(RP);
      return (0, nP.jsxs)("div", {
        className: lP()("ControlsSection", {
          Collapsed: !sP
        }),
        children: [(0, nP.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            SP(!sP)
          },
          children: [(0, nP.jsx)("div", {
            className: "ControlsSectionTitle",
            children: JP
          }), (0, nP.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), sP && (0, nP.jsx)("div", {
          className: "ControlsSectionRows",
          children: AP
        })]
      })
    }

    function BR(PP) {
      let {
        noaAction: JP,
        forceUpdate: RP,
        clashesWith: GP,
        showPadGlyph: IP
      } = PP;
      const {
        t: gP
      } = (0, AP.A)(), jP = (0, xP.d)(JP), [vP, yP] = (0, fP.useState)(!1), [zP, LP] = (0, fP.useState)("controls:clickToEnterNewBinding"), [HP, ZP] = (0, fP.useState)(null), [DP, TP] = (0, fP.useState)(null), hP = (0, fP.useRef)(null);
      (0, fP.useEffect)((() => {
        vP && hP.current && hP.current.focus()
      }), [vP]);
      const aP = sP.s[JP].filter((PP => SP.d[PP]));
      let YP = null;
      const iP = [],
        WP = GP.flatMap((PP => {
          var JP, RP;
          return null !== (JP = null === (RP = sP.e.find((JP => JP.id === PP))) || void 0 === RP ? void 0 : RP.actions) && void 0 !== JP ? JP : []
        }));
      for (const AP of WP) {
        if (AP === JP) continue;
        const PP = sP.s[AP];
        for (const JP of PP) aP.includes(JP) && iP.push(gP(sP.t[AP].translationKey, sP.t[AP].params))
      }
      iP.length > 0 && (YP = gP("controls:sharedBindingsWarning") + " ", YP += iP.join(", "));
      const mP = () => {
          yP(!1), ZP(null), LP("controls:clickToEnterNewBinding"), TP(null)
        },
        OP = () => "BindingInput_" + JP;
      return (0, nP.jsxs)("div", {
        className: lP()("ControlRow", {
          WarningBorder: null !== YP
        }),
        children: [(0, nP.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, nP.jsxs)("div", {
            className: "ControlName",
            children: [gP(sP.t[JP].translationKey, sP.t[JP].params), IP && jP && (0, nP.jsx)(pP.e, {
              glyph: jP,
              className: "ControlPadGlyph"
            })]
          }), (0, nP.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, nP.jsxs)("div", {
              className: "ControlBindingsList",
              children: [aP.map((PP => (0, nP.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, nP.jsx)("div", {
                  children: (0, sP.m)(PP)
                }), (0, nP.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const AP = (0, sP.x)(JP, PP);
                    AP.isError() ? TP(AP.asError().message) : TP(null), RP()
                  },
                  children: "\xd7"
                })]
              }, PP))), !vP && (0, nP.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                onClick: () => {
                  yP(!0), TP(null)
                },
                children: (0, nP.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), vP && (0, nP.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, nP.jsxs)("div", {
                className: "InputContainer",
                children: [(0, nP.jsx)("div", {
                  className: "InputOverlay",
                  children: HP ? (0, sP.m)(HP) : (0, nP.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: gP(zP)
                  })
                }), (0, nP.jsx)("input", {
                  ref: hP,
                  id: OP(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: PP => {
                    if ("Escape" === PP.code) return mP(), PP.preventDefault(), void PP.stopPropagation();
                    const JP = PP.code;
                    SP.b.includes(JP) ? (TP(null), ZP(JP)) : (TP("controls:keyIsReserved"), ZP(null)), PP.preventDefault(), PP.stopPropagation()
                  },
                  onMouseDown: PP => {
                    const JP = "Mouse" + (PP.button + 1);
                    document.activeElement && document.activeElement.id === OP() ? SP.b.includes(JP) ? (TP(null), ZP(JP)) : (TP("controls:keyIsReserved"), ZP(null)) : LP("controls:enterNewBinding"), PP.stopPropagation()
                  },
                  onBlur: () => {
                    LP("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, nP.jsx)(wP.c, {
                onPointerDown: PP => {
                  PP.preventDefault()
                },
                onClick: () => {
                  (0, sP.c)(JP, HP), RP(), mP()
                },
                className: "ControlBindingAddButton",
                disabled: null === HP,
                children: gP("general:add")
              }), (0, nP.jsx)("div", {
                className: "ControlBindingAddCancel",
                onClick: () => {
                  mP()
                },
                children: "\xd7"
              })]
            }), DP && (0, nP.jsx)("div", {
              className: "ControlBindingError",
              children: gP(DP)
            })]
          })]
        }), YP && (0, nP.jsx)("div", {
          className: "ControlRowWarning",
          children: YP
        })]
      })
    }
  },
  11242: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => SP
    });
    var AP = RP(71),
      fP = RP(1706),
      sP = RP(1536);
    const SP = (0, AP.forwardRef)((function(PP, JP) {
      let {
        icon: RP,
        title: AP,
        sub: SP,
        expanded: GP,
        onClick: lP
      } = PP;
      return (0, sP.jsxs)("button", {
        ref: JP,
        type: "button",
        className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
        "aria-expanded": GP,
        onClick: lP,
        children: [(0, sP.jsx)(fP.b, {
          name: RP,
          className: "FeaturedSettingsEntryIcon"
        }), (0, sP.jsxs)("span", {
          className: "FeaturedSettingsEntryText",
          children: [(0, sP.jsx)("span", {
            className: "FeaturedSettingsEntryTitle",
            children: AP
          }), (0, sP.jsx)("span", {
            className: "FeaturedSettingsEntrySub",
            children: SP
          })]
        }), (0, sP.jsx)("span", {
          className: "FeaturedSettingsEntryChevron",
          children: "\u25be"
        })]
      })
    }))
  },
  11292: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => SP
    });
    var AP = RP(1337),
      fP = RP.n(AP),
      sP = RP(1536);

    function SP(PP) {
      let {
        label: JP,
        value: RP,
        swatches: AP,
        customLabel: SP,
        onChange: GP
      } = PP;
      const lP = !AP.some((PP => PP.colour === RP));
      return (0, sP.jsxs)("div", {
        className: "SettingBox SettingsColourRow",
        children: [(0, sP.jsx)("div", {
          className: "SliderText",
          children: JP
        }), (0, sP.jsxs)("div", {
          className: "SettingsSwatches",
          role: "radiogroup",
          "aria-label": JP,
          children: [AP.map((PP => (0, sP.jsx)("button", {
            type: "button",
            role: "radio",
            "aria-checked": PP.colour === RP,
            "aria-label": PP.label,
            "data-pad-focusable": !0,
            className: fP()("SettingsSwatch", {
              Selected: PP.colour === RP
            }),
            style: {
              background: PP.colour
            },
            onClick: () => {
              GP(PP.colour)
            }
          }, PP.colour))), (0, sP.jsx)("label", {
            className: fP()("SettingsSwatch SettingsSwatchCustom", {
              Selected: lP
            }),
            style: lP ? {
              background: RP
            } : void 0,
            title: SP,
            "data-pad-focusable": !0,
            children: (0, sP.jsx)("input", {
              type: "color",
              "aria-label": SP,
              value: RP,
              onChange: PP => {
                GP(PP.target.value)
              }
            })
          })]
        })]
      })
    }
  },
  11286: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => fP
    });
    var AP = RP(71);

    function fP(PP, JP) {
      (0, AP.useEffect)((() => {
        var RP;
        null === (RP = PP.current) || void 0 === RP || RP.toggleAttribute("inert", JP)
      }), [PP, JP])
    }
  },
  11015: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => xP,
      i: () => pP,
      l: () => IP,
      p: () => LP,
      t: () => HP,
      x: () => jP
    });
    var AP = RP(2064),
      fP = RP(2169);
    const sP = PP => PP >= 56320 && PP <= 57343,
      SP = PP => PP >= 55296 && PP <= 56319,
      GP = (PP, JP) => JP >= 2 && sP(PP.charCodeAt(JP - 1)) && SP(PP.charCodeAt(JP - 2)) ? JP - 2 : Math.max(0, JP - 1),
      lP = (PP, JP) => {
        let RP;
        var AP, fP;
        return RP = PP.start !== PP.end ? JP < 0 ? PP.start : PP.end : JP < 0 ? GP(PP.value, PP.start) : (AP = PP.value, (fP = PP.start) + 1 < AP.length && SP(AP.charCodeAt(fP)) && sP(AP.charCodeAt(fP + 1)) ? fP + 2 : Math.min(AP.length, fP + 1)), {
          value: PP.value,
          start: RP,
          end: RP
        }
      },
      wP = ["text", "search", "url", "email", "tel", "password", "number"],
      IP = PP => !(!(0, fP.d)(PP) || PP.isContentEditable || PP.hasAttribute("data-pad-no-osk")) && (PP instanceof HTMLTextAreaElement || PP instanceof HTMLInputElement && wP.includes(PP.type)),
      gP = PP => null !== PP.selectionStart,
      jP = PP => {
        var JP, RP;
        const {
          value: AP
        } = PP;
        return {
          value: AP,
          start: null !== (JP = PP.selectionStart) && void 0 !== JP ? JP : AP.length,
          end: null !== (RP = PP.selectionEnd) && void 0 !== RP ? RP : AP.length
        }
      },
      vP = (PP, JP, RP) => {
        if (PP.readOnly) return;
        const fP = PP instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(fP, "value").set.call(PP, JP.value), gP(PP) && PP.setSelectionRange(JP.start, JP.end), (0, AP.h)(PP, new InputEvent("input", {
          bubbles: !0,
          inputType: RP
        }))
      };
    let yP = !1;
    const zP = (PP, JP) => !!document.execCommand(PP, !1, JP) || (yP || (yP = !0, console.warn(`execCommand("${PP}") failed; the on-screen keyboard is setting the value directly`)), !1),
      pP = (PP, JP) => {
        zP("insertText", JP) || vP(PP, function(PP, JP) {
          let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
          const AP = PP.value.slice(0, PP.start),
            fP = PP.value.slice(PP.end);
          let sP = RP < 0 ? JP.length : Math.max(0, RP - AP.length - fP.length);
          sP > 0 && sP < JP.length && SP(JP.charCodeAt(sP - 1)) && sP--;
          const GP = JP.slice(0, sP),
            lP = AP.length + GP.length;
          return {
            value: AP + GP + fP,
            start: lP,
            end: lP
          }
        }(jP(PP), JP, PP.maxLength), "insertText")
      },
      xP = PP => {
        zP("delete") || vP(PP, (PP => {
          const JP = PP.start === PP.end ? GP(PP.value, PP.start) : PP.start;
          return {
            value: PP.value.slice(0, JP) + PP.value.slice(PP.end),
            start: JP,
            end: JP
          }
        })(jP(PP)), "deleteContentBackward")
      },
      LP = (PP, JP) => {
        if (!gP(PP)) return;
        const RP = lP(jP(PP), JP);
        PP.setSelectionRange(RP.start, RP.end)
      },
      HP = PP => {
        gP(PP) && 0 === PP.selectionStart && 0 === PP.selectionEnd && PP.setSelectionRange(PP.value.length, PP.value.length)
      }
  },
  11192: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => lP
    });
    var AP = RP(16),
      fP = RP(2769),
      sP = RP(1658),
      SP = RP(1725),
      GP = RP(5834);
    const lP = async () => {
      if ((0, SP.m)()) {
        if (!0 !== await sP.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            destructive: !0
          }).getResult() || "inGame" !== AP.e.get("gameState")) return
      }
      const PP = await (0, GP.e)();
      "stay" !== PP && "inGame" === AP.e.get("gameState") && ("save" === PP && (0, GP.j)(), (0, fP.d)())
    }
  },
  11198: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => lP,
      h: () => sP,
      i: () => SP,
      m: () => fP,
      q: () => GP
    });
    var AP = RP(2442);
    const fP = "controllerPadShopOpen",
      sP = PP => AP.p.includes(PP),
      SP = PP => Object.values(PP).some((PP => !1 !== PP.canBuy && !PP.isRewardedAd)),
      GP = (PP, JP, RP) => {
        var AP, fP, SP, GP;
        const lP = PP.filter((PP => !sP(PP))),
          wP = null !== JP && PP.includes(JP) ? JP : null;
        return null !== wP && !sP(wP) && RP(wP) ? wP : null !== (AP = null !== (fP = null !== (SP = null !== (GP = lP.find(RP)) && void 0 !== GP ? GP : lP[0]) && void 0 !== SP ? SP : wP) && void 0 !== fP ? fP : PP[0]) && void 0 !== AP ? AP : null
      },
      lP = PP => PP.userInput || PP.isRewardedAd || "boolean" === typeof PP.isSelected ? null : JSON.stringify([PP.image, PP.cost, PP.currency, PP.amount, PP.customTitle, PP.buyButtonText, PP.description, PP.canBuy])
  },
  11218: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => wP,
      e: () => IP
    });
    var AP = RP(71),
      fP = RP(1781),
      sP = RP(2400),
      SP = RP(1740),
      GP = RP(1766),
      lP = RP(1536);
    const wP = () => {
        const PP = (0, SP.q)();
        if ((0, AP.useEffect)((() => {
            (0, SP.k)()
          }), []), !PP) return null;
        const {
          ControllerCategory: JP
        } = PP;
        return (0, lP.jsx)(GP.d, {
          children: (0, lP.jsx)(JP, {})
        })
      },
      IP = () => {
        var PP;
        const JP = (0, SP.q)(),
          [, RP] = (0, AP.useReducer)((PP => PP + 1), 0);
        return (0, fP.h)(sP.d, RP), null !== (PP = null === JP || void 0 === JP ? void 0 : JP.hasActivePad()) && void 0 !== PP && PP
      }
  },
  11010: (PP, JP, RP) => {
    RP.d(JP, {
      A: () => YP,
      B: () => DP,
      E: () => TP,
      H: () => pP,
      J: () => lP,
      N: () => IP,
      c: () => xP,
      f: () => aP,
      g: () => nP,
      h: () => ZP,
      j: () => yP,
      l: () => zP,
      o: () => jP,
      s: () => vP,
      v: () => hP,
      z: () => wP
    });
    var AP = RP(23),
      fP = RP(2064),
      sP = RP(11013),
      SP = RP(11015),
      GP = RP(2823);
    const lP = PP => (0, SP.l)(PP),
      wP = PP => {
        const JP = PP.getBoundingClientRect();
        return {
          x: JP.left + JP.width / 2,
          y: JP.top + JP.height / 2
        }
      },
      IP = (PP, JP, RP) => ({
        bubbles: !0,
        cancelable: !0,
        composed: !0,
        view: window,
        clientX: PP.x,
        clientY: PP.y,
        screenX: PP.x,
        screenY: PP.y,
        button: JP,
        buttons: RP,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: !0
      }),
      gP = (PP, JP) => {
        (0, fP.h)(PP, JP)
      },
      jP = function(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const AP = 0 === RP ? 1 : 2;
        gP(PP, new PointerEvent("pointerdown", IP(JP, RP, AP))), gP(PP, new MouseEvent("mousedown", IP(JP, RP, AP)))
      },
      vP = function(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        gP(PP, new PointerEvent("pointerup", IP(JP, RP, 0))), gP(PP, new MouseEvent("mouseup", IP(JP, RP, 0)))
      },
      yP = function(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        jP(PP, JP, RP), vP(PP, JP, RP), gP(PP, 0 === RP ? new MouseEvent("click", IP(JP, 0, 0)) : new MouseEvent("contextmenu", IP(JP, 2, 0)))
      },
      zP = function(PP, JP, RP) {
        let {
          leaveBelow: AP = null,
          enterBelow: fP = null
        } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        if (PP !== JP) {
          if (null !== PP && void 0 !== PP && PP.isConnected) {
            const fP = {
              ...IP(RP, 0, 0),
              relatedTarget: JP
            };
            gP(PP, new PointerEvent("pointerout", fP)), gP(PP, new MouseEvent("mouseout", fP));
            const sP = PP => !!JP && PP.contains(JP) || !!AP && PP.contains(AP);
            for (let JP = PP; JP && !sP(JP); JP = JP.parentElement) gP(JP, new PointerEvent("pointerleave", {
              ...fP,
              bubbles: !1
            })), gP(JP, new MouseEvent("mouseleave", {
              ...fP,
              bubbles: !1
            }))
          }
          if (JP) {
            const AP = {
              ...IP(RP, 0, 0),
              relatedTarget: PP
            };
            gP(JP, new PointerEvent("pointerover", AP)), gP(JP, new MouseEvent("mouseover", AP));
            const sP = [],
              SP = JP => !(null === PP || void 0 === PP || !PP.isConnected) && JP.contains(PP) || !!fP && JP.contains(fP);
            for (let PP = JP; PP && !SP(PP); PP = PP.parentElement) sP.push(PP);
            for (const PP of sP.reverse()) gP(PP, new PointerEvent("pointerenter", {
              ...AP,
              bubbles: !1
            })), gP(PP, new MouseEvent("mouseenter", {
              ...AP,
              bubbles: !1
            }));
            gP(JP, new PointerEvent("pointermove", IP(RP, 0, 0))), gP(JP, new MouseEvent("mousemove", IP(RP, 0, 0)))
          }
        } else JP && (gP(JP, new PointerEvent("pointermove", IP(RP, 0, 0))), gP(JP, new MouseEvent("mousemove", IP(RP, 0, 0))))
      },
      pP = PP => {
        AP.m.lg(sP.f, PP)
      },
      xP = PP => {
        if (lP(PP)) return void pP(PP);
        const JP = PP.hasAttribute("data-pad-focusable") ? PP.querySelector("a[href]") : null,
          RP = null !== JP && void 0 !== JP ? JP : PP;
        yP(RP, wP(RP))
      },
      LP = ".Dropdown-root.is-open",
      HP = PP => {
        const JP = PP.querySelector(".Dropdown-control");
        return xP(JP), JP
      },
      ZP = PP => {
        var JP;
        const RP = null !== (JP = PP.closest(LP)) && void 0 !== JP ? JP : PP.querySelector(LP);
        return RP ? HP(RP) : null
      },
      nP = PP => {
        for (const JP of document.querySelectorAll(LP)) JP.contains(PP) || HP(JP)
      },
      DP = PP => null !== PP.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
      TP = PP => {
        const JP = PP ? document.elementFromPoint(PP.x, PP.y) : null;
        return !(null === JP || void 0 === JP || !JP.closest("[data-pad-repeat]"))
      },
      hP = PP => {
        var JP;
        return null !== (JP = [...PP.querySelectorAll("[data-pad-back]")].find(GP.p)) && void 0 !== JP ? JP : null
      },
      aP = PP => {
        const JP = hP(PP);
        return !!JP && (xP(JP), !0)
      },
      YP = PP => {
        var JP, RP, AP, fP;
        return null !== (JP = null !== (RP = null !== (AP = PP.getAttribute("data-pad-key")) && void 0 !== AP ? AP : PP.getAttribute("href")) && void 0 !== RP ? RP : null === (fP = PP.querySelector("a[href]")) || void 0 === fP ? void 0 : fP.getAttribute("href")) && void 0 !== JP ? JP : null
      }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);