export const id = 179;
export const ids = [179];
export const modules = {
  10872: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => iF
    });
    var KF = IF(26),
      sF = IF(1393),
      AF = IF(6714),
      uF = IF(1490);

    function iF(FF) {
      let {
        note: cF
      } = FF;
      const {
        t: IF
      } = (0, sF.F)(), {
        clientEscMenuOptions: iF
      } = (0, KF.n)(["clientEscMenuOptions"]);
      return (0, uF.jsx)(AF.c, {
        label: IF("touchSettings:actionButtons"),
        checked: iF.touchActionButtons,
        onClick: FF => {
          KF.c.setClientEscMenuOptions({
            touchActionButtons: FF
          })
        },
        circleInfoText: IF("touchSettings:actionButtonsInfo"),
        note: cF
      })
    }
  },
  10854: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => UI,
      g: () => OI
    });
    var KF = IF(1393),
      sF = IF(83),
      AF = IF(2266),
      uF = IF(2276),
      iF = IF(1294),
      bF = IF.n(iF),
      oF = IF(1714),
      rF = IF(26),
      GF = IF(120),
      kF = IF(785),
      QF = IF(6714),
      YF = IF(3761),
      zF = IF(934),
      BF = IF(2280),
      JF = IF(2286),
      SF = IF(10863),
      VF = IF(10872),
      tF = IF(440),
      RF = IF(1490);
    const pF = {
      floating: "settingsMenu:joystickFloating",
      fixed_shown: "settingsMenu:joystickFixed",
      fixed_hidden: "settingsMenu:joystickHidden"
    };
    var fF = IF(1745),
      MF = IF(10878),
      eF = IF(3816),
      DF = IF(3869);
    var LF = IF(10880);
    var CF = IF(1590),
      xF = IF(10886),
      aF = IF(1661),
      qF = IF(1625),
      PF = IF(10890);

    function TF(FF) {
      let {
        className: cF,
        keepPlace: IF
      } = FF;
      return IF ? (0, RF.jsx)("div", {
        className: bF()(cF, "Placeholder")
      }) : null
    }

    function dF(FF) {
      let {
        id: cF,
        elements: IF,
        actionButtons: sF,
        keyNames: AF,
        className: uF,
        keepPlace: iF,
        onHidden: bF
      } = FF;
      const {
        t: rF
      } = (0, KF.F)();
      if (!PF.m[cF].hide) return (0, RF.jsx)(TF, {
        className: uF,
        keepPlace: iF
      });
      const GF = (0, eF.u)(IF, cF);
      return (0, RF.jsx)(oF.T, {
        className: uF,
        ariaLabel: rF(GF ? "hudLayout:showElement" : "hudLayout:hideElement", {
          name: (0, PF.y)(cF, sF, rF, AF)
        }),
        pressed: !GF,
        onClick: () => {
          bF(cF, !GF)
        },
        children: (0, RF.jsx)(qF.b, {
          name: GF ? "eye-slash" : "eye"
        })
      })
    }

    function XF(FF) {
      let {
        id: cF,
        elements: IF,
        actionButtons: sF,
        keyNames: AF,
        className: uF,
        keepPlace: iF,
        onlyWhenMoved: bF,
        locked: rF,
        onReset: GF
      } = FF;
      const {
        t: kF
      } = (0, KF.F)(), QF = PF.m[cF], YF = (0, eF.M)(IF[cF]);
      return !QF.move && !QF.scale || bF && YF ? (0, RF.jsx)(TF, {
        className: uF,
        keepPlace: iF
      }) : (0, RF.jsx)(oF.T, {
        className: uF,
        disabled: YF || rF,
        ariaLabel: kF("hudLayout:resetElement", {
          name: (0, PF.y)(cF, sF, kF, AF)
        }),
        analyticsClick: {
          id: "hud_layout.reset_element",
          value: cF
        },
        onClick: FF => {
          bF && OF(FF.currentTarget), GF(cF)
        },
        children: (0, RF.jsx)(qF.b, {
          name: "rotate-left"
        })
      })
    }

    function yF(FF) {
      let {
        id: cF,
        actionButtons: IF,
        keyNames: sF,
        className: AF,
        keepPlace: uF,
        locked: iF,
        lockable: bF,
        onLocked: rF
      } = FF;
      const {
        t: GF
      } = (0, KF.F)();
      return bF || iF ? (0, RF.jsx)(oF.T, {
        className: AF,
        ariaLabel: GF(iF ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
          name: (0, PF.y)(cF, IF, GF, sF)
        }),
        pressed: iF,
        active: iF,
        analyticsClick: {
          id: "hud_layout.edit",
          value: `${iF?"unlock":"lock"}:${cF}`
        },
        onClick: () => {
          rF(cF, !iF)
        },
        children: (0, RF.jsx)(qF.b, {
          name: iF ? "lock" : "lock-open"
        })
      }) : (0, RF.jsx)(TF, {
        className: AF,
        keepPlace: uF
      })
    }

    function lF(FF) {
      let {
        className: cF,
        open: IF,
        name: sF,
        onToggle: AF
      } = FF;
      const {
        t: uF
      } = (0, KF.F)();
      return (0, RF.jsx)(oF.T, {
        className: cF,
        ariaLabel: uF(IF ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
          name: sF
        }),
        pressed: IF,
        analyticsClick: {
          id: "hud_layout.children",
          value: IF ? "close" : "open"
        },
        onClick: () => {
          AF(!IF)
        },
        children: (0, RF.jsx)(qF.b, {
          name: IF ? "angle-up" : "angle-down"
        })
      })
    }

    function HF(FF, cF) {
      var IF;
      FF.contains(document.activeElement) && cF.focus({
        preventScroll: !0
      }), null === (IF = (0, aF.g)()) || void 0 === IF || IF.handOverPadFocus(FF, cF)
    }

    function OF(FF) {
      const cF = FF.closest("[data-hud-row]"),
        IF = null === cF || void 0 === cF ? void 0 : cF.querySelector(".HudElementRowName");
      return !(!cF || !IF) && (HF(cF, IF), !0)
    }
    const UF = "button:not(:disabled), [role=button]:not([aria-disabled='true'])";

    function hF(FF, cF) {
      return "joystick" === FF && !cF
    }

    function mF() {
      const {
        t: FF
      } = (0, KF.F)();
      return (0, RF.jsx)(oF.T, {
        className: "HudFixJoystickButton",
        analyticsClick: {
          id: "hud_layout.fix_joystick"
        },
        onClick: FF => {
          const cF = FF.currentTarget;
          if (!OF(cF)) {
            const FF = function(FF) {
              var cF, IF;
              const KF = [FF.previousElementSibling, FF.nextElementSibling].find((FF => FF instanceof HTMLElement && FF.matches(UF)));
              return null !== (cF = null !== KF && void 0 !== KF ? KF : null === (IF = FF.closest(".HudLayoutSidePanel, .HudFullScreenToolbar")) || void 0 === IF ? void 0 : IF.querySelector(`:is(${UF}):not(.HudFixJoystickButton)`)) && void 0 !== cF ? cF : null
            }(cF);
            FF && HF(cF, FF)
          }
          rF.c.setClientEscMenuOptions({
            joystickMode: "fixed_shown"
          })
        },
        children: FF("hudLayout:fixJoystick")
      })
    }
    var nF = IF(103),
      ZF = IF(1473),
      jF = IF(4905),
      NF = IF(4390),
      wF = IF(10897),
      EF = IF(10901),
      gF = IF(3866),
      WF = IF(3874),
      vF = IF(4970),
      Fc = IF(450),
      cc = IF(10910);
    const Ic = FF => ({
      [PF.i]: FF
    });

    function Kc(FF) {
      let {
        id: cF,
        slot: IF,
        icon: KF,
        label: AF,
        hidden: uF,
        className: iF,
        face: oF
      } = FF;
      const rF = (0, sF.useRef)(null);
      return (0, sF.useLayoutEffect)((() => {
        oF && rF.current && (0, cc.n)(rF.current, oF)
      }), [oF]), (0, RF.jsxs)("div", {
        className: bF()("TouchKeyHit", `TouchSlot${IF}`, iF, {
          HudPreviewGhost: uF.has(cF)
        }),
        ...Ic(cF),
        children: [oF && (0, RF.jsx)("div", {
          ref: rF,
          className: bF()("TouchKey", {
            Labelled: oF.classList.contains("Labelled")
          })
        }), !oF && (0, RF.jsxs)("div", {
          className: bF()("TouchKey", {
            Labelled: void 0 !== AF
          }),
          children: [KF && (0, RF.jsx)(qF.b, {
            name: KF
          }), void 0 !== AF && (0, RF.jsx)("span", {
            className: "TouchKeyLabel",
            children: AF
          })]
        })]
      })
    }

    function sc(FF) {
      let {
        item: cF,
        selected: IF
      } = FF;
      const KF = (0, sF.useRef)(null);
      return (0, sF.useLayoutEffect)((() => {
        KF.current && (0, cc.n)(KF.current, cF)
      }), [cF]), (0, RF.jsx)("div", {
        ref: KF,
        className: bF()("InvenItem", {
          Selected: IF
        })
      })
    }
    const Ac = {
        emotes: "face-smile",
        perspective: "video",
        scoreboard: "list",
        tasks: "bars",
        cosmetics: "shirt",
        invite: "user-plus",
        settings: "gear"
      },
      uc = FF => void 0 === FF ? {} : {
        style: {
          "--parked": FF
        }
      };

    function ic(FF) {
      let {
        id: cF,
        hidden: IF,
        parked: KF,
        unslotted: sF = !1
      } = FF;
      return (0, RF.jsx)("div", {
        className: bF()("TopRightIcon", WF.n[cF], {
          HudPreviewGhost: IF.has(cF),
          [gF.c]: void 0 !== KF,
          [gF.e]: sF
        }),
        ...uc(KF),
        children: (0, RF.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          ...Ic(cF),
          children: (0, RF.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, RF.jsx)(qF.b, {
              name: Ac[cF]
            })
          })
        })
      })
    }

    function bc(FF) {
      let {
        portraitPhone: cF,
        icons: IF,
        pinnedIcons: KF,
        hidden: AF,
        moved: uF,
        trayState: iF
      } = FF;
      const oF = cF ? (0, gF.x)(IF) : [],
        rF = IF.filter((FF => "settings" === FF)),
        GF = IF.filter((FF => "settings" !== FF && !oF.includes(FF))).reverse(),
        kF = oF.length > 0 && "gone" === iF,
        QF = [...rF, ...kF ? ["tray"] : [], ...GF].filter((FF => "tray" === FF || AF.has(FF) && !uF.has(FF))),
        YF = FF => {
          const cF = QF.indexOf(FF);
          return cF < 0 ? void 0 : cF
        },
        zF = (FF, cF) => (0, RF.jsx)(ic, {
          id: FF,
          hidden: AF,
          parked: cF ? YF(FF) : void 0,
          unslotted: cF && AF.has(FF) && uF.has(FF)
        }, FF);
      return (0, RF.jsxs)("div", {
        className: bF()("TopRightIcons TouchInGame", {
          Column: cF
        }),
        children: [rF.map((FF => zF(FF, !0))), oF.length > 0 && (0, RF.jsxs)("div", {
          className: bF()("TopRightIcon TopRightTrayToggle Open", {
            [gF.c]: kF
          }),
          ...uc(YF("tray")),
          children: [(0, RF.jsx)("div", {
            className: bF()("UiItemIcon SmallTextBold", {
              HudPreviewGhost: "filled" !== iF
            }),
            children: (0, RF.jsx)("div", {
              className: "ScaleOnHover",
              children: (0, RF.jsx)(qF.b, {
                name: "ellipsis"
              })
            })
          }), (0, RF.jsx)("div", {
            className: "TopRightTray",
            children: oF.map((FF => zF(FF, !1)))
          })]
        }), GF.map((FF => (0, RF.jsxs)(sF.Fragment, {
          children: ["perspective" === FF && null !== KF.rightOfCamera && (0, RF.jsx)(oc, {
            icon: KF.rightOfCamera
          }), zF(FF, !0)]
        }, FF))), null !== KF.leftEnd && (0, RF.jsx)(oc, {
          icon: KF.leftEnd
        })]
      })
    }

    function oc(FF) {
      let {
        icon: cF
      } = FF;
      return (0, RF.jsx)("div", {
        className: "TopRightIcon",
        children: (0, RF.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          children: (0, RF.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, RF.jsx)(qF.b, {
              name: cF
            })
          })
        })
      })
    }

    function rc(FF) {
      let {
        next: cF,
        hidden: IF
      } = FF;
      return (0, RF.jsx)("div", {
        className: bF()("HotBarArrow", cF ? "Next" : "Previous", {
          HudPreviewGhost: IF
        }),
        ...Ic("arrows"),
        children: (0, RF.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          children: (0, RF.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, RF.jsx)(qF.b, {
              name: cF ? "caret-right" : "caret-left"
            })
          })
        })
      })
    }

    function Gc() {
      return (0, RF.jsx)("div", {
        className: "SocialBarContainer",
        children: (0, RF.jsx)("div", {
          className: "SocialBarOuter",
          children: (0, RF.jsx)("div", {
            className: "SocialBar",
            children: (0, RF.jsx)("div", {
              className: "CondensedSocialBarInner",
              children: (0, RF.jsx)("div", {
                className: "CondensedSectionsContainer",
                children: (0, RF.jsxs)("div", {
                  className: "CondensedSections",
                  children: [(0, RF.jsxs)("div", {
                    className: "CondensedSection CondensedSectionFriendRequests",
                    children: [(0, RF.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, RF.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, RF.jsx)(qF.b, {
                        name: "user-clock"
                      })
                    })]
                  }), (0, RF.jsx)("div", {
                    className: "SocialBarDividerContainer",
                    children: (0, RF.jsx)("div", {
                      className: "SocialBarDivider"
                    })
                  }), (0, RF.jsxs)("div", {
                    className: "CondensedSection CondensedSectionOnlineFriends",
                    children: [(0, RF.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, RF.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, RF.jsx)(qF.b, {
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
    const kc = [{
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

    function Qc(FF) {
      let {
        ghost: cF
      } = FF;
      const {
        t: IF
      } = (0, KF.F)();
      return (0, RF.jsx)("div", {
        className: bF()("EffectInfosWrapper", {
          HudPreviewGhost: cF
        }),
        ...Ic("effects"),
        children: kc.map((FF => {
          let {
            icon: cF,
            labelKey: KF,
            level: sF,
            leftMs: AF
          } = FF;
          return (0, RF.jsxs)("div", {
            className: "EffectInfo",
            children: [(0, RF.jsx)("span", {
              className: "EffectInfoIcon HudPreviewEffectIcon",
              children: (0, RF.jsx)(qF.b, {
                name: cF
              })
            }), (0, RF.jsxs)("div", {
              className: bF()("EffectInfoRightSide", {
                Untimed: null === AF
              }),
              children: [(0, RF.jsxs)("div", {
                className: "EffectInfoNameWrapper",
                children: [(0, RF.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: IF(KF)
                }), sF > 1 && (0, RF.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: (0, Fc.R)(sF)
                })]
              }), null !== AF && (0, RF.jsx)("div", {
                className: "EffectInfoDuration SmallTextLight",
                children: (0, Fc.qb)(AF)
              })]
            })]
          }, KF)
        }))
      })
    }
    const Yc = {
        J: "JumpKey",
        C: "CrouchKey"
      },
      zc = {
        P: {
          icon: "crosshairs",
          labelKey: "touchKeys:scope"
        },
        X: {
          icon: "feather-pointed",
          labelKey: "touchKeys:fly"
        }
      },
      Bc = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      Jc = {
        0: "swords",
        1: "hammer",
        2: "cube",
        3: "cubes",
        5: "cookie"
      };

    function Sc(FF) {
      let {
        presence: cF,
        portraitPhone: IF,
        hidden: sF,
        actionButtons: AF,
        joystickFixed: uF,
        keysAbove: iF,
        auraBar: oF,
        trayState: rF,
        moved: kF
      } = FF;
      const {
        t: QF
      } = (0, KF.F)(), {
        faces: YF,
        items: zF
      } = cF, BF = FF => ({
        HudPreviewGhost: (0, PF.G)(FF).some((FF => sF.has(FF)))
      });
      return (0, RF.jsxs)("div", {
        className: "InGameUi HudPreviewInGameUi",
        children: [(0, RF.jsx)("div", {
          className: "InGameHeaderContainer Touchscreen",
          children: (0, RF.jsxs)("div", {
            className: "InGameHeader",
            children: [(0, RF.jsx)("div", {
              className: "InGameHeaderLogo",
              children: "bloxd.io"
            }), (0, RF.jsx)("div", {
              className: "InGameHeaderSpacer"
            }), (0, RF.jsx)("div", {
              className: "InGameHeaderGameName",
              children: QF("hudLayout:previewGameName")
            })]
          })
        }), (0, RF.jsx)("div", {
          className: "TopLeftElements",
          children: (0, RF.jsx)("div", {
            className: "InGameHeaderAndChat",
            children: (0, RF.jsxs)("div", {
              className: "Chat",
              children: [(0, RF.jsx)("div", {
                className: "ChatMessages HideScrollbar",
                children: [QF("hudLayout:previewChatLine"), QF("hudLayout:previewChatJoined", {
                  name: "Arthur"
                }), QF("hudLayout:previewChatJoined", {
                  name: "Alex"
                })].map((FF => (0, RF.jsx)("div", {
                  className: "MessageWrapper",
                  children: (0, RF.jsx)("div", {
                    className: "TextFromServer",
                    children: (0, RF.jsx)("div", {
                      className: "IndividualText",
                      children: FF
                    })
                  })
                }, FF)))
              }), (0, RF.jsxs)("div", {
                className: "ChatIcons",
                children: [(0, RF.jsx)("button", {
                  type: "button",
                  tabIndex: -1,
                  className: bF()("ChatIconWrapper SmallTextLight", BF("chat")),
                  ...Ic("chat"),
                  children: (0, RF.jsx)(qF.b, {
                    name: "comment-dots",
                    className: "ChatIcon"
                  })
                }), (0, RF.jsx)("div", {
                  className: "QuickChat",
                  children: (0, RF.jsx)("button", {
                    type: "button",
                    tabIndex: -1,
                    className: bF()("QuickChatIconWrapper SmallTextLight", BF("quickChat")),
                    ...Ic("quickChat"),
                    children: (0, RF.jsx)(qF.b, {
                      name: "comment-smile",
                      className: "QuickChatIcon"
                    })
                  })
                })]
              })]
            })
          })
        }), (0, RF.jsx)("div", {
          className: "RightElements RightElementsTouchscreen",
          children: (0, RF.jsxs)("div", {
            className: "TopRightElements",
            children: [(0, RF.jsx)("div", {
              className: "TopRightElementsLeft",
              children: (0, RF.jsx)("div", {
                className: "TopRightIconsContainer",
                ...Ic("menu"),
                children: (0, RF.jsx)(bc, {
                  portraitPhone: IF,
                  icons: cF.rowIcons,
                  pinnedIcons: cF.pinnedIcons,
                  hidden: sF,
                  trayState: rF,
                  moved: kF
                })
              })
            }), GF.featureFlags.useSocialFeatures && (0, RF.jsx)("div", {
              className: "TopRightElementsRight",
              children: (0, RF.jsx)(Gc, {})
            })]
          })
        }), (0, RF.jsx)("div", {
          className: "HudPreviewCrosshair"
        }), (0, RF.jsx)("div", {
          className: "TouchInteractHit HudPreviewInteract",
          children: (0, RF.jsxs)("div", {
            className: "TouchInteractKey",
            ...Ic("interact"),
            children: [(0, RF.jsx)("div", {
              className: "TouchInteractIcon",
              children: (0, RF.jsx)(qF.b, {
                name: "hand-back-point-up"
              })
            }), (0, RF.jsx)("div", {
              children: QF("hudLayout:previewInteract")
            })]
          })
        }), (0, RF.jsx)("div", {
          className: "BottomCentre",
          children: (0, RF.jsxs)("div", {
            className: "BottomElements",
            children: [(0, RF.jsx)("div", {
              className: "BottomLeftElements Touch",
              children: (0, RF.jsx)(Qc, {
                ghost: sF.has("effects")
              })
            }), (0, RF.jsxs)("div", {
              className: "BottomMiddleElements",
              children: [(0, RF.jsx)("div", {
                className: "BottomScreenStatBarList",
                ...Ic("hotbar"),
                children: (0, RF.jsx)("div", {
                  className: "BottomScreenStatBarWrapper",
                  children: (0, RF.jsxs)("div", {
                    className: "BottomScreenStatBarBackground",
                    children: [(0, RF.jsx)("div", {
                      className: "BottomScreenStatBar HealthBar",
                      style: {
                        transform: "scaleX(0.8)",
                        transformOrigin: "left center"
                      }
                    }), (0, RF.jsxs)("div", {
                      className: "BottomScreenStatBarText SmallTextBold",
                      children: [(0, RF.jsx)(qF.b, {
                        name: "heart"
                      }), " 80/100"]
                    })]
                  })
                })
              }), oF && (0, RF.jsxs)("div", {
                className: "AuraBarWrapper",
                children: [(0, RF.jsxs)("div", {
                  className: "AuraBarLabel SmallTextBold",
                  children: [(0, RF.jsx)("img", {
                    className: "AuraBarLabelImage",
                    src: (0, vF.f)("glint"),
                    alt: ""
                  }), (0, RF.jsx)("div", {
                    className: "AuraBarLabelText",
                    children: "0"
                  })]
                }), (0, RF.jsx)("div", {
                  className: "AuraBar",
                  children: (0, RF.jsx)("div", {
                    className: "AuraBarBackground",
                    style: {
                      width: "40%"
                    }
                  })
                })]
              }), (0, RF.jsx)("div", {
                className: "HotBarRow",
                children: (0, RF.jsx)("div", {
                  className: bF()("HotBarContainer Touch", {
                    KeysAbove: iF
                  }),
                  children: (0, RF.jsxs)("div", {
                    className: "HotBar",
                    ...Ic("hotbar"),
                    children: [(0, RF.jsxs)("div", {
                      className: bF()("TouchInventoryKeys", {
                        NoAuraBar: !oF
                      }),
                      children: [(0, RF.jsx)("div", {
                        className: bF()("TouchInventoryKey ShopKey", BF("shop"), {
                          Hidden: !cF.shop
                        }),
                        ...Ic("shop"),
                        children: (0, RF.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, RF.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, RF.jsx)(qF.b, {
                              name: "cart-shopping"
                            })
                          })
                        })
                      }), (0, RF.jsx)("div", {
                        className: bF()("TouchInventoryKey BagKey", BF("bag"), {
                          Hidden: !cF.bag
                        }),
                        ...Ic("bag"),
                        children: (0, RF.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, RF.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, RF.jsx)(qF.b, {
                              name: "backpack"
                            })
                          })
                        })
                      })]
                    }), (0, RF.jsx)(rc, {
                      next: !1,
                      hidden: sF.has("arrows")
                    }), (0, RF.jsxs)("div", {
                      className: "HotBarGameItemsContainer",
                      children: [null !== zF && zF.map(((FF, cF) => (0, RF.jsx)(sc, {
                        item: FF,
                        selected: FF.classList.contains("Selected")
                      }, cF))), null === zF && Bc.map((FF => {
                        const cF = Jc[FF];
                        return (0, RF.jsx)("div", {
                          className: bF()("InvenItem", {
                            Selected: 0 === FF
                          }),
                          children: cF && (0, RF.jsx)("div", {
                            className: "HudPreviewItem",
                            children: (0, RF.jsx)(qF.b, {
                              name: cF
                            })
                          })
                        }, FF)
                      }))]
                    }), (0, RF.jsx)(rc, {
                      next: !0,
                      hidden: sF.has("arrows")
                    })]
                  })
                })
              })]
            }), (0, RF.jsx)("div", {
              className: "BottomRightElements",
              children: (0, RF.jsxs)("div", {
                className: "TouchComponentsButtons",
                children: [null !== YF && cc.j.map((FF => {
                  const cF = YF[FF];
                  return cF && (0, RF.jsx)(Kc, {
                    id: cc.f[FF],
                    slot: FF,
                    face: cF,
                    className: Yc[FF],
                    hidden: sF
                  }, FF)
                })), (0, cc.r)(cF, AF).map((FF => (0, RF.jsx)(Kc, {
                  id: cc.f[FF],
                  slot: FF,
                  icon: zc[FF].icon,
                  label: QF(zc[FF].labelKey),
                  className: "HudPreviewContextSlot",
                  hidden: sF
                }, FF))), null === YF && (0, RF.jsxs)(RF.Fragment, {
                  children: [(0, RF.jsx)(Kc, {
                    id: "jump",
                    slot: "J",
                    icon: "arrow-up-from-line",
                    className: "JumpKey",
                    hidden: sF
                  }), (0, RF.jsx)(Kc, {
                    id: "crouch",
                    slot: "C",
                    icon: "arrow-down-to-line",
                    className: "CrouchKey",
                    hidden: sF
                  }), AF && (0, RF.jsxs)(RF.Fragment, {
                    children: [(0, RF.jsx)(Kc, {
                      id: "attack",
                      slot: "A",
                      icon: "swords",
                      hidden: sF
                    }), (0, RF.jsx)(Kc, {
                      id: "use",
                      slot: "U",
                      icon: "hand-back-point-up",
                      hidden: sF
                    })]
                  }), (0, cc.k)(AF).map((FF => (0, RF.jsx)(Kc, {
                    id: cc.f[FF],
                    slot: FF,
                    icon: zc[FF].icon,
                    label: QF(zc[FF].labelKey),
                    hidden: sF
                  }, FF))), (0, RF.jsx)(Kc, {
                    id: "game",
                    slot: "G",
                    icon: "bolt",
                    hidden: sF
                  }), (0, RF.jsx)(Kc, {
                    id: "zoom",
                    slot: "Z",
                    icon: "magnifying-glass-plus",
                    hidden: sF
                  }), (0, RF.jsx)(Kc, {
                    id: "drop",
                    slot: "D",
                    icon: "hand-holding-box",
                    hidden: sF
                  })]
                })]
              })
            })]
          })
        }), (0, RF.jsxs)("div", {
          className: "TouchMovementWrapper",
          children: [(0, RF.jsx)("div", {
            className: "JoystickZone HudPreviewJoystickZone",
            children: (0, RF.jsxs)("div", {
              className: bF()("Joystick Resting HudPreviewJoystick", {
                Floating: !uF
              }),
              ...Ic("joystick"),
              children: [(0, RF.jsx)("div", {
                className: "JoystickBase"
              }), (0, RF.jsx)("div", {
                className: "JoystickKnob"
              })]
            })
          }), cF.sprint && (0, RF.jsx)("div", {
            className: bF()("TouchSprintHit", BF("sprint"), {
              AtHome: !uF
            }),
            ...Ic("sprint"),
            children: (0, RF.jsx)("div", {
              className: "TouchKey TouchSprintKey Lit",
              children: (0, RF.jsx)(qF.b, {
                name: "person-running"
              })
            })
          })]
        })]
      })
    }

    function Vc() {
      const [FF, cF] = (0, sF.useState)({}), IF = (0, sF.useCallback)((FF => {
        cF((cF => [...new Set([...Object.keys(cF), ...Object.keys(FF)])].every((IF => cF[IF] === FF[IF])) ? cF : FF))
      }), []);
      return [FF, IF]
    }
    const tc = .05;

    function Rc(FF) {
      var cF;
      let {
        selected: IF,
        layout: sF,
        actionButtons: AF,
        keyNames: uF,
        overlaps: iF,
        scaleCaps: rF,
        joystickFixed: GF,
        onScale: kF,
        onHidden: QF,
        onReset: YF,
        locked: zF,
        lockable: BF,
        onLocked: JF,
        extra: SF
      } = FF;
      const {
        t: VF
      } = (0, KF.F)(), tF = IF ? PF.m[IF] : null, pF = null !== IF && zF.has(IF), fF = IF ? (0, eF.F)(sF.hudElements, IF)[2] : 1, MF = null !== (cF = IF && rF[IF]) && void 0 !== cF ? cF : eF.i, DF = FF => {
        IF && kF(IF, Math.min(MF, Math.round(100 * (fF + .1 * FF)) / 100))
      };
      return (0, RF.jsxs)(RF.Fragment, {
        children: [(0, RF.jsxs)("div", {
          className: bF()("HudQuickName SmallTextBold", {
            Overlap: iF.length > 0
          }),
          children: [iF.length > 0 && (0, RF.jsx)(qF.b, {
            name: "triangle-exclamation"
          }), tF ? (0, PF.y)(tF.id, AF, VF, uF) : VF("hudLayout:fullScreenHint"), iF.length > 0 && (0, RF.jsx)("span", {
            className: "HudQuickOverlap",
            children: VF("hudLayout:overlapsShort", {
              names: (0, PF.x)(iF, AF, VF, uF)
            })
          })]
        }), (null === tF || void 0 === tF ? void 0 : tF.scale) && (0, RF.jsxs)("div", {
          className: "HudQuickSize",
          children: [(0, RF.jsx)(oF.T, {
            disabled: pF || fF <= eF.m,
            ariaLabel: VF("hudLayout:smaller"),
            onClick: () => {
              DF(-1)
            },
            children: (0, RF.jsx)(qF.b, {
              name: "minus"
            })
          }), (0, RF.jsx)("span", {
            className: "HudQuickSizeValue",
            children: `${Math.round(100*fF)}%`
          }), (0, RF.jsx)(oF.T, {
            disabled: pF || fF >= MF,
            ariaLabel: VF("hudLayout:larger"),
            onClick: () => {
              DF(1)
            },
            children: (0, RF.jsx)(qF.b, {
              name: "plus"
            })
          })]
        }), (tF || SF) && (0, RF.jsxs)("div", {
          className: "HudQuickActions",
          children: [tF && (0, RF.jsxs)(RF.Fragment, {
            children: [(0, RF.jsx)(yF, {
              id: tF.id,
              actionButtons: AF,
              keyNames: uF,
              locked: pF,
              lockable: BF(tF.id),
              onLocked: JF
            }), (0, RF.jsx)(dF, {
              id: tF.id,
              elements: sF.hudElements,
              actionButtons: AF,
              keyNames: uF,
              onHidden: QF
            }), (0, RF.jsx)(XF, {
              id: tF.id,
              elements: sF.hudElements,
              actionButtons: AF,
              keyNames: uF,
              locked: pF,
              onReset: YF
            }), hF(tF.id, GF) && (0, RF.jsx)(mF, {})]
          }), SF]
        })]
      })
    }
    var pc = IF(1307),
      fc = IF(5719);
    const Mc = "HudPreviewDoc",
      ec = {
        hotbar: "TouchHotbar",
        keysAbove: "TouchHotbarKeysAbove",
        hasShop: "TouchHotbarHasShop",
        hasBag: "TouchHotbarHasBag"
      },
      Dc = new Set([Mc, ...Object.values(ec)]),
      Lc = new Set(eF.z.map(WF.z)),
      Cc = new Set(WF.i),
      xc = 'style, link[rel="stylesheet"]';

    function ac(FF, cF, IF, KF) {
      const sF = new Map,
        AF = new Set,
        uF = new URL(FF.baseURI).origin,
        iF = cF => {
          var IF;
          if ("LINK" !== cF.nodeName) return !0;
          const KF = null === (IF = cF.getAttribute("href")) || void 0 === IF ? void 0 : IF.trim();
          if (!KF) return !1;
          try {
            return new URL(KF, FF.baseURI).origin === uF
          } catch {
            return !1
          }
        };
      let bF = null;
      const oF = () => {
          bF !== (0 === AF.size) && (bF = 0 === AF.size, null === KF || void 0 === KF || KF(bF))
        },
        rF = FF => {
          const cF = FF.cloneNode(!0);
          if ("LINK" === cF.tagName) {
            AF.add(cF);
            const FF = () => {
              AF.delete(cF), oF()
            };
            cF.addEventListener("load", FF), cF.addEventListener("error", FF), IF && cF.addEventListener("load", IF)
          }
          return cF
        },
        GF = () => {
          const KF = function(FF) {
              const cF = [...FF.body.children].filter((FF => FF.matches(xc)));
              return [...FF.head.querySelectorAll(xc), ...cF]
            }(FF).filter(iF),
            uF = new Set(KF);
          for (const [FF, cF] of sF) uF.has(FF) || (cF.remove(), sF.delete(FF), AF.delete(cF));
          let bF = null;
          for (let FF = KF.length - 1; FF >= 0; FF--) {
            const AF = KF[FF];
            let uF = sF.get(AF);
            uF ? "STYLE" === AF.tagName && uF.textContent !== AF.textContent && (uF.textContent = AF.textContent, null === IF || void 0 === IF || IF()) : (uF = rF(AF), sF.set(AF, uF), cF.head.insertBefore(uF, bF)), bF = uF
          }
          oF()
        };
      GF();
      const kF = new MutationObserver(GF);
      return kF.observe(FF.head, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), kF.observe(FF.body, {
        childList: !0
      }), () => {
        kF.disconnect()
      }
    }

    function qc(FF, cF, IF) {
      let {
        keysAbove: KF
      } = IF;
      const sF = [...FF.documentElement.classList].filter((FF => !Dc.has(FF) && !Cc.has(FF))),
        AF = [...cF.documentElement.classList].filter((FF => Cc.has(FF))),
        uF = [Mc, ec.hotbar, ec.hasShop, ec.hasBag];
      KF && uF.push(ec.keysAbove), cF.documentElement.className = [...sF, ...uF, ...AF].join(" ")
    }
    const Pc = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"];

    function Tc(FF, cF, IF, KF, sF) {
      const AF = (0, eF.B)(IF, KF, "joystick"),
        uF = (0, WF.A)((0, WF.K)(IF, KF, sF), KF),
        iF = uF.classes.filter((FF => !Lc.has(FF))),
        bF = cF.documentElement,
        oF = IF.hudLayouts[KF].hudSafe,
        rF = (0, WF.D)(oF, window.innerWidth, window.innerHeight, dc(), oF ? (0, WF.L)(cF) : 0);
      (0, WF.N)({
        ...uF,
        classes: iF
      }, {
        vars: bF,
        safe: bF,
        classes: bF
      }), bF.style.setProperty("--preview-joystick-shift-left", `${rF[3]}px`), bF.style.setProperty("--preview-joystick-shift-bottom", `${rF[2]}px`), bF.style.setProperty("--preview-joystick-scale", String(AF[2])), (0, fc.d)(bF, cF, IF, KF);
      for (const GF of Pc) bF.style.setProperty(GF, FF.documentElement.style.getPropertyValue(GF) || "0px")
    }

    function dc() {
      return (0, WF.G)(rF.c.get("notchSize"), window.innerWidth, window.innerHeight)
    }

    function Xc(FF) {
      return (0, WF.w)(dc(), (0, WF.L)(FF))
    }

    function yc(FF, cF, IF) {
      const KF = FF.documentElement.style,
        sF = (0, WF.E)(cF),
        AF = KF.getPropertyValue(sF);
      try {
        return IF((FF => {
          KF.setProperty(sF, String(FF))
        }))
      } finally {
        "" === AF ? KF.removeProperty(sF) : KF.setProperty(sF, AF)
      }
    }

    function lc(FF, cF) {
      const [IF, KF] = yc(FF, "hotbar", (cF => {
        const IF = IF => {
          var KF, sF;
          return cF(IF), null !== (KF = null === (sF = FF.querySelector(".HotBarGameItemsContainer")) || void 0 === sF ? void 0 : sF.getBoundingClientRect().width) && void 0 !== KF ? KF : 0
        };
        return [IF(1), IF(eF.i)]
      }));
      return IF <= 0 ? eF.i : Math.min(eF.i, Math.max(1, Math.floor(KF / IF / cF + 1e-6) * cF))
    }
    const Hc = 3,
      Oc = .5,
      Uc = FF => FF.right - FF.left;
    const hc = (FF, cF) => Math.abs((0, wF.c)(FF).x - (0, wF.c)(cF).x) + Math.abs((0, wF.c)(FF).y - (0, wF.c)(cF).y) + Math.abs(Uc(FF) - Uc(cF));

    function mc(FF, cF, IF, KF, sF) {
      let {
        canKeep: AF = () => !0,
        passes: uF = Hc,
        before: iF
      } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
      const bF = cF.hudLayouts[IF].hudLocked.filter(AF);
      if (0 === bF.length) return cF;
      const oF = [...PF.e].filter((KF => !bF.includes(KF) && (0, eF.B)(FF, IF, KF).join() === (0, eF.B)(cF, IF, KF).join())),
        rF = FF => {
          const cF = (0, wF.J)(oF.flatMap((cF => FF[cF] ? [FF[cF]] : [])));
          return {
            ...FF,
            cluster: null !== cF && void 0 !== cF ? cF : void 0
          }
        };
      let GF = null;
      const kF = FF => {
          GF = FF;
          const cF = sF(FF);
          return cF && {
            ...cF,
            boxes: rF(cF.boxes)
          }
        },
        QF = iF ? {
          ...iF,
          boxes: rF(iF.boxes)
        } : kF(FF),
        YF = QF && kF(cF);
      if (!QF || !YF) return cF;
      const zF = QF.boxes;
      let BF = YF.boxes;
      const JF = QF.keysAbove !== YF.keysAbove,
        SF = JF || Boolean(QF.shopAlone) !== Boolean(YF.shopAlone),
        VF = new Set(bF.filter((FF => !(0, PF.B)(FF) || !("bag" === FF ? JF : SF))));
      let tF = cF;
      for (let fF = 0; fF < uF && VF.size > 0; fF++) {
        var RF, pF;
        const FF = new Map;
        for (const cF of VF) {
          const sF = zF[cF],
            AF = BF[cF],
            uF = sF && AF ? nc(cF, (0, eF.B)(tF, IF, cF), sF, AF, KF) : null;
          uF ? FF.set(cF, uF) : VF.delete(cF)
        }
        if (0 === FF.size) break;
        let sF = tF;
        for (const [cF, KF] of FF) sF = (0, eF.lb)(sF, IF, cF, KF);
        const AF = null === (RF = kF(sF)) || void 0 === RF ? void 0 : RF.boxes;
        if (!AF) return cF;
        let uF = tF;
        for (const [cF, KF] of FF) {
          const FF = AF[cF];
          FF && hc(zF[cF], FF) < hc(zF[cF], BF[cF]) - Oc ? uF = (0, eF.lb)(uF, IF, cF, KF) : VF.delete(cF)
        }
        if (uF === tF) break;
        const iF = [...FF.keys()].every((FF => VF.has(FF)));
        tF = iF ? sF : uF;
        const bF = iF ? AF : null === (pF = kF(tF)) || void 0 === pF ? void 0 : pF.boxes;
        if (!bF) return cF;
        BF = bF
      }
      return GF !== tF && sF(tF), tF
    }

    function nc(FF, cF, IF, KF, sF) {
      let [AF, uF, iF] = cF;
      const bF = eF.x[FF],
        oF = {};
      bF.scale && Uc(KF) > 0 && Math.abs(Uc(IF) - Uc(KF)) > Oc && (oF.scale = Math.max(eF.m, Math.min(eF.i, iF * Uc(IF) / Uc(KF))));
      const rF = (0, wF.c)(IF).x - (0, wF.c)(KF).x,
        GF = (0, wF.c)(IF).y - (0, wF.c)(KF).y;
      return bF.move && (Math.abs(rF) > Oc || Math.abs(GF) > Oc) && (oF.dx = AF + rF / sF.width, oF.dy = uF + GF / sF.height), void 0 === oF.scale && void 0 === oF.dx ? null : oF
    }
    let Zc = 0;

    function jc() {
      return Zc > 0
    }
    const Nc = FF => 0 === FF.dx && 0 === FF.dy,
      wc = .001,
      Ec = FF => Math.abs(FF.dx) >= 5e-4 || Math.abs(FF.dy) >= 5e-4 ? FF : {
        dx: FF.dx,
        dy: FF.dy < 0 ? -.001 : wc
      };

    function gc(FF) {
      let {
        preview: cF,
        stageRef: IF,
        ringRef: KF,
        centreLineRef: AF,
        snapCentre: uF,
        ready: iF,
        measure: bF,
        k: oF,
        viewport: rF,
        boxes: GF,
        pieces: kF,
        selected: QF,
        insets: YF,
        layout: zF,
        canMove: BF,
        onSelect: JF,
        onMove: SF
      } = FF;
      const VF = (0, sF.useRef)(null),
        tF = (0, sF.useCallback)((() => null !== VF.current), []),
        RF = (FF, cF) => {
          if (!cF) return null;
          const IF = (0, wF.c)(FF.origin),
            KF = (0, wF.c)(cF),
            sF = (FF.to.dx - FF.from.dx) * rF.width,
            AF = (FF.to.dy - FF.from.dy) * rF.height,
            uF = cF.right - cF.left,
            iF = cF.bottom - cF.top;
          return {
            skew: {
              x: KF.x - IF.x - sF,
              y: KF.y - IF.y - AF
            },
            box: {
              left: IF.x - uF / 2,
              top: IF.y - iF / 2,
              right: IF.x + uF / 2,
              bottom: IF.y + iF / 2
            }
          }
        },
        pF = (FF, IF) => {
          var sF;
          const uF = VF.current;
          if (!uF || uF.pointerId !== FF.pointerId) return;
          VF.current = null, null === (sF = AF.current) || void 0 === sF || sF.classList.remove("Shown", "Snapped");
          const iF = KF.current;
          if (iF && null !== uF.ringStyle && iF.setAttribute("style", uF.ringStyle), IF && uF.moved) {
            const FF = Nc(uF.to) ? null : bF(uF.id),
              cF = FF ? (0, wF.G)(FF, (0, wF.C)(rF.width, rF.height, YF)) : {
                x: 0,
                y: 0
              },
              IF = {
                dx: uF.to.dx + cF.x / rF.width,
                dy: uF.to.dy + cF.y / rF.height
              },
              KF = Nc(uF.to) ? IF : Ec(IF);
            SF(uF.id, KF.dx, KF.dy)
          } else cF(uF.id, null), IF && uF.tapPick && JF(uF.tapPick)
        };
      return {
        busy: tF,
        handlers: {
          onPointerDown: FF => {
            var cF;
            if (!iF || VF.current || !FF.target.closest(".HudPreviewHandle")) return;
            const KF = IF.current.getBoundingClientRect(),
              sF = {
                x: (FF.clientX - KF.left) / oF,
                y: (FF.clientY - KF.top) / oF
              },
              AF = (0, wF.x)(sF, kF, 40 / oF),
              uF = null !== QF ? PF.q.get(QF) : void 0,
              bF = void 0 !== uF && null !== (0, wF.x)(sF, kF.filter((FF => {
                let {
                  id: cF
                } = FF;
                return uF.has(cF)
              })), 40 / oF),
              rF = "menu" === QF && void 0 !== GF.menu && (0, wF.e)(GF.menu, sF) && ("menu" === AF || null !== AF && (0, gF.t)(AF, zF.hudElements[AF])),
              YF = bF ? QF : rF ? "menu" : null,
              SF = null !== YF,
              tF = null !== YF && void 0 !== YF ? YF : AF;
            if (!tF) return;
            if (function(FF) {
                Zc++;
                const cF = IF => {
                  IF.pointerId === FF && (Zc = Math.max(0, Zc - 1), window.removeEventListener("pointerup", cF, !0), window.removeEventListener("pointercancel", cF, !0))
                };
                window.addEventListener("pointerup", cF, !0), window.addEventListener("pointercancel", cF, !0)
              }(FF.pointerId), !BF(tF)) return void JF(SF && AF ? AF : tF);
            JF(tF);
            const [RF, pF] = null !== (cF = zF.hudElements[tF]) && void 0 !== cF ? cF : [0, 0], fF = {
              dx: RF,
              dy: pF
            }, MF = {
              skew: {
                x: 0,
                y: 0
              },
              box: GF[tF]
            };
            VF.current = {
              id: tF,
              pointerId: FF.pointerId,
              startX: FF.clientX,
              startY: FF.clientY,
              origin: GF[tF],
              from: fF,
              to: fF,
              moved: !1,
              home: Nc(fF) ? {
                centre: (0, wF.c)(GF[tF]),
                anchor: MF
              } : null,
              away: Nc(fF) ? null : MF,
              anchor: MF,
              ringStyle: null,
              tapPick: SF ? AF : null
            }, FF.currentTarget.setPointerCapture(FF.pointerId)
          },
          onPointerMove: FF => {
            const IF = VF.current;
            if (!IF || IF.pointerId !== FF.pointerId) return;
            const sF = FF.clientX - IF.startX,
              iF = FF.clientY - IF.startY;
            if (!IF.moved && Math.hypot(sF, iF) < 5) return;
            const GF = !IF.moved;
            var kF, QF;
            (IF.moved = !0, GF) && (IF.ringStyle = null !== (kF = null === (QF = KF.current) || void 0 === QF ? void 0 : QF.getAttribute("style")) && void 0 !== kF ? kF : null);
            const zF = (0, wF.C)(rF.width, rF.height, YF);
            if (!IF.home) {
              var BF;
              IF.to = {
                dx: 0,
                dy: 0
              }, cF(IF.id, IF.to);
              const FF = bF(IF.id),
                KF = null !== (BF = RF(IF, FF)) && void 0 !== BF ? BF : {
                  skew: {
                    x: 0,
                    y: 0
                  },
                  box: IF.origin
                },
                sF = (0, wF.c)(IF.origin);
              IF.home = {
                centre: FF ? (0, wF.c)(FF) : {
                  x: sF.x - IF.from.dx * rF.width,
                  y: sF.y - IF.from.dy * rF.height
                },
                anchor: KF
              }
            }
            const JF = IF.home;
            let SF = !1;
            const tF = FF => {
                SF = !1;
                let KF = (0, wF.n)(FF.box, sF / oF, iF / oF, zF);
                const AF = rF.width / 2;
                if (uF && Math.abs((0, wF.c)(IF.origin).x + KF.x - AF) <= 8 / oF) {
                  const cF = AF - (0, wF.c)(IF.origin).x,
                    sF = (0, wF.n)(FF.box, cF, KF.y, zF);
                  SF = Math.abs(sF.x - cF) < .01, SF && (KF = sF)
                }
                const bF = (0, wF.u)(IF.from, KF.x - FF.skew.x, KF.y - FF.skew.y, rF.width, rF.height);
                IF.to = Ec(bF), IF.anchor = FF, cF(IF.id, IF.to)
              },
              pF = (0, wF.n)(JF.anchor.box, sF / oF, iF / oF, zF),
              fF = AF.current,
              MF = (0, wF.c)(IF.origin),
              DF = ((0, eF.S)(IF.id) ? 20 : 6) / oF;
            if (Math.abs(MF.x + pF.x - JF.centre.x) <= DF && Math.abs(MF.y + pF.y - JF.centre.y) <= DF) IF.to = {
              dx: 0,
              dy: 0
            }, IF.anchor = JF.anchor, SF = uF && Math.abs(JF.centre.x - rF.width / 2) < 1, cF(IF.id, IF.to);
            else if (IF.away) tF(IF.away);
            else {
              var LF;
              tF(JF.anchor), IF.away = null !== (LF = RF(IF, bF(IF.id))) && void 0 !== LF ? LF : JF.anchor, tF(IF.away)
            }
            null === fF || void 0 === fF || fF.classList.add("Shown"), null === fF || void 0 === fF || fF.classList.toggle("Snapped", SF), (FF => {
              const cF = KF.current;
              if (cF) {
                const {
                  skew: IF,
                  box: KF
                } = FF.anchor;
                cF.style.left = KF.left * oF + "px", cF.style.top = KF.top * oF + "px", cF.style.width = (KF.right - KF.left) * oF + "px", cF.style.height = (KF.bottom - KF.top) * oF + "px", cF.style.translate = `${((FF.to.dx-FF.from.dx)*rF.width+IF.x)*oF}px ${((FF.to.dy-FF.from.dy)*rF.height+IF.y)*oF}px`
              }
            })(IF)
          },
          onPointerUp: FF => {
            pF(FF, !0)
          },
          onPointerCancel: FF => {
            pF(FF, !1)
          }
        }
      }
    }
    var Wc = IF(10912);

    function vc(FF, cF) {
      return Object.keys(FF).filter((FF => FF !== cF)).map((cF => FF[cF]))
    }

    function FI(FF) {
      return FF.map((FF => {
        let {
          id: cF,
          box: IF
        } = FF;
        return `${cF}:${IF.left},${IF.top},${IF.right},${IF.bottom}`
      })).join(";")
    }

    function cI(FF) {
      const cF = [],
        IF = cF => (0, eF.S)(cF) && !FF.documentElement.classList.contains((0, WF.B)(cF));
      for (const iF of FF.querySelectorAll(`[${PF.i}]`)) {
        if (iF.matches(".TouchInventoryKey.Hidden")) continue;
        const FF = IF(iF.getAttribute(PF.i)) ? iF.querySelector(".ScaleOnHover") : null,
          KF = (null !== FF && void 0 !== FF ? FF : iF).getBoundingClientRect();
        (KF.width > 0 || KF.height > 0) && cF.push({
          id: iF.getAttribute(PF.i),
          box: (0, wF.i)(KF)
        })
      }
      const KF = FF => (0, wF.J)(cF.filter((cF => {
          let {
            id: IF
          } = cF;
          return FF(IF)
        })).map((FF => {
          let {
            box: cF
          } = FF;
          return cF
        }))),
        sF = {};
      for (const iF of new Set(cF.map((FF => FF.id)))) sF[iF] = KF((FF => FF === iF));
      for (const [iF, bF] of PF.q) {
        const FF = KF((FF => bF.has(FF)));
        FF && (sF[iF] = FF)
      }
      const AF = FF.querySelector(".TouchInventoryKeys"),
        uF = AF ? (0, wF.i)(AF.getBoundingClientRect()) : null;
      return {
        boxes: sF,
        pieces: cF,
        pairHome: uF
      }
    }

    function II(FF, cF, IF) {
      const KF = cF.right - cF.left,
        sF = cF.bottom - cF.top;
      return yc(FF, "cluster", (cF => {
        const AF = IF => {
            cF(IF);
            const KF = [...FF.querySelectorAll(`[${PF.i}]:not(.HudPreviewGhost)`)].filter((FF => PF.e.has(FF.getAttribute(PF.i)))).map((FF => (0, wF.i)(FF.getBoundingClientRect()))),
              sF = (0, wF.J)(KF);
            return sF ? {
              w: sF.right - sF.left,
              h: sF.bottom - sF.top
            } : null
          },
          uF = FF => !FF || FF.w <= KF && FF.h <= sF,
          iF = AF(1),
          bF = AF(eF.i);
        if (!iF || uF(bF)) return eF.i;
        const oF = (FF, cF, IF) => cF > FF ? 1 + (IF - FF) * (eF.i - 1) / (cF - FF) : eF.i;
        let rF = Math.floor(Math.min(eF.i, oF(iF.w, bF.w, KF), oF(iF.h, bF.h, sF)) / IF + 1e-6) * IF;
        for (; rF > 1 && !uF(AF(rF));) rF = Math.round(100 * (rF - IF)) / 100;
        return Math.max(1, rF)
      }))
    }

    function KI(FF) {
      qc(document, FF, {
        keysAbove: !1
      });
      const cF = parseFloat(getComputedStyle(FF.documentElement).getPropertyValue("--touch-hotbar-ends-spare")),
        IF = Number.isFinite(cF) && cF < 0;
      return qc(document, FF, {
        keysAbove: IF
      }), (0, Wc.c)(FF), IF
    }

    function sI(FF) {
      const cF = FF.querySelector(".TouchInventoryKey.ShopKey");
      return null !== cF && "1" === getComputedStyle(cF).getPropertyValue("--touch-shop-above").trim()
    }

    function AI(FF, cF) {
      let {
        layout: IF,
        orientation: KF,
        viewport: AF,
        replicaKey: uF,
        joystickFixed: iF,
        busy: bF
      } = cF;
      const [oF, rF] = (0, sF.useState)(null), [GF, kF] = (0, sF.useState)({
        boxes: {},
        pieces: []
      }), [QF, YF] = (0, sF.useState)({
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }), [zF, BF] = (0, sF.useState)(!1), [JF, SF] = (0, sF.useState)(!1), [VF, tF] = (0, sF.useState)(!1), RF = (0, sF.useCallback)((FF => {
        SF(FF), FF && tF(!0)
      }), []), pF = IF.hudLayouts[KF].hudSafe;
      (0, sF.useLayoutEffect)((() => {
        const cF = FF.current.contentDocument;
        cF.open(), cF.write("<!DOCTYPE html><html><head></head><body></body></html>"), cF.close(), rF(cF)
      }), [FF]);
      const fF = (0, sF.useCallback)((() => {
          oF && ((0, gF.u)(oF), kF(cI(oF)), YF(function(FF, cF) {
            const IF = Xc(FF),
              [KF, sF, AF, uF] = cF ? (0, WF.x)(cF, window.innerWidth, window.innerHeight, IF) : IF;
            return {
              top: KF,
              right: sF,
              bottom: AF,
              left: uF
            }
          }(oF, pF)))
        }), [oF, pF]),
        MF = (0, sF.useCallback)((() => {
          oF && BF(KI(oF))
        }), [oF]),
        eF = (0, sF.useRef)((() => {}));
      return eF.current = () => {
        MF(), bF() || fF()
      }, (0, sF.useLayoutEffect)((() => {
        if (oF) return ac(document, oF, (() => {
          eF.current()
        }), RF)
      }), [oF, RF]), (0, sF.useLayoutEffect)(MF, [MF, AF]), (0, sF.useLayoutEffect)((() => {
        oF && (qc(document, oF, {
          keysAbove: zF
        }), Tc(document, oF, IF, KF, iF), MF(), fF())
      }), [oF, IF, KF, zF, uF, iF, AF, fF, MF]), (0, sF.useEffect)((() => {
        var FF;
        if (!oF) return;
        const cF = new ResizeObserver((() => {
          bF() || fF()
        }));
        for (const IF of oF.querySelectorAll(`[${PF.i}]`)) cF.observe(IF);
        return null === (FF = oF.fonts) || void 0 === FF || FF.ready.then(fF), () => {
          cF.disconnect()
        }
      }), [oF, fF, bF, uF]), {
        doc: oF,
        boxes: GF.boxes,
        pieces: GF.pieces,
        insets: QF,
        keysAbove: zF,
        ready: JF,
        settled: VF
      }
    }
    const uI = ["Above", "Below", "Left", "Right"];

    function iI(FF, cF, IF, KF, sF) {
      const AF = IF[FF],
        uF = (AF.left + AF.right) / 2,
        iF = (AF.top + AF.bottom) / 2,
        bF = (7.5 * cF.length + 14) / KF,
        oF = 18 / KF,
        rF = {
          Above: {
            left: uF - bF / 2,
            top: AF.top - oF,
            right: uF + bF / 2,
            bottom: AF.top
          },
          Below: {
            left: uF - bF / 2,
            top: AF.bottom,
            right: uF + bF / 2,
            bottom: AF.bottom + oF
          },
          Left: {
            left: AF.left - bF,
            top: iF - oF / 2,
            right: AF.left,
            bottom: iF + oF / 2
          },
          Right: {
            left: AF.right,
            top: iF - oF / 2,
            right: AF.right + bF,
            bottom: iF + oF / 2
          }
        },
        GF = vc(IF, FF),
        kF = {
          left: 0,
          top: 0,
          right: sF.width,
          bottom: sF.height
        };
      return uI[(0, wF.s)(uI.map((FF => rF[FF])), GF, {
        bounds: kF
      })]
    }

    function bI() {
      const [FF, cF] = (0, jF.e)();
      return (0, sF.useMemo)((() => ({
        width: FF,
        height: cF
      })), [FF, cF])
    }

    function oI(FF) {
      var cF;
      const {
        layout: IF,
        orientation: AF,
        selected: uF,
        onSelect: iF,
        onMove: oF,
        canMove: rF,
        actionButtons: GF,
        joystickFixed: kF,
        presence: QF,
        keyNames: zF,
        maxHeight: BF,
        fill: JF = !1,
        apiRef: SF
      } = FF, {
        t: VF
      } = (0, KF.F)(), tF = bI(), pF = (null !== (cF = (0, YF.e)("maxAuraLevel")) && void 0 !== cF ? cF : 0) > 0, fF = IF.hudLayouts[AF], MF = (0, sF.useRef)(null), DF = (0, sF.useRef)(null), LF = (0, sF.useRef)(null), CF = (0, sF.useRef)(null), xF = (0, sF.useRef)(null), aF = (0, sF.useRef)(null), TF = (0, NF.b)(MF).width, dF = JF ? 1 : TF > 0 ? (0, wF.A)(TF, tF.width, tF.height, BF) : 0, XF = (0, sF.useRef)((() => !1)), yF = (0, sF.useCallback)((() => XF.current()), []), lF = `${GF}:${kF}:${pF}`, {
        doc: HF,
        boxes: OF,
        pieces: UF,
        insets: hF,
        keysAbove: mF,
        ready: ZF,
        settled: jF
      } = AI(LF, {
        layout: IF,
        orientation: AF,
        viewport: tF,
        replicaKey: lF,
        joystickFixed: kF,
        busy: yF
      }), vF = (0, sF.useCallback)((FF => {
        HF && Tc(document, HF, FF, AF, kF)
      }), [HF, AF, kF]), Fc = (0, sF.useCallback)((FF => {
        if (!HF || !jF) return null;
        vF(FF);
        const cF = KI(HF),
          IF = function(FF, cF) {
            let {
              boxes: IF,
              pieces: KF,
              pairHome: sF
            } = FF;
            const AF = KF.find((FF => PF.p.has(FF.id)));
            if (!AF || !sF) return IF;
            const uF = (0, wF.c)(sF),
              iF = cF(AF.id),
              bF = Uc(AF.box) / iF / 2,
              oF = (AF.box.bottom - AF.box.top) / iF / 2;
            return {
              ...IF,
              inventory: {
                left: uF.x - bF,
                top: uF.y - oF,
                right: uF.x + bF,
                bottom: uF.y + oF
              }
            }
          }(cI(HF), (cF => (0, eF.B)(FF, AF, cF)[2]));
        return {
          boxes: IF,
          keysAbove: cF,
          shopAlone: sI(HF)
        }
      }), [HF, jF, vF, AF]), cc = (0, sF.useRef)(null), Ic = (0, sF.useRef)(null), Kc = (0, sF.useRef)(IF);
      Kc.current = IF;
      const sc = (0, sF.useCallback)((() => {
        null !== cc.current && (cancelAnimationFrame(cc.current), cc.current = null)
      }), []);
      (0, sF.useEffect)((() => sc), [IF, sc]);
      const Ac = (0, sF.useRef)(-1 / 0),
        {
          lockable: uc
        } = FF,
        ic = (0, sF.useCallback)((FF => {
          if (vF(FF), Ac.current = performance.now(), !jF || 0 === IF.hudLayouts[AF].hudLocked.length) return;
          const cF = IF;
          sc(), cc.current = requestAnimationFrame((() => {
            var IF;
            if (cc.current = null, Kc.current !== cF) return;
            const KF = (null === (IF = Ic.current) || void 0 === IF ? void 0 : IF.from) === cF ? Ic.current.measured : Fc(cF);
            KF && (Ic.current = {
              from: cF,
              measured: KF
            }), vF(KF ? mc(cF, FF, AF, tF, Fc, {
              canKeep: uc,
              passes: 1,
              before: KF
            }) : FF)
          }))
        }), [vF, jF, IF, AF, tF, Fc, uc, sc]),
        bc = gc({
          preview: (FF, cF) => {
            cF ? ic((0, eF.lb)(IF, AF, FF, cF)) : (sc(), vF(IF))
          },
          stageRef: DF,
          ringRef: CF,
          centreLineRef: xF,
          snapCentre: IF.hudSnapCentre,
          ready: jF,
          measure: FF => {
            const cF = HF && ZF ? cI(HF).boxes[FF] : void 0;
            return cF && (0, wF.k)(cF, tF.width, tF.height) ? cF : null
          },
          k: dF,
          viewport: tF,
          boxes: OF,
          pieces: UF,
          selected: uF,
          insets: hF,
          layout: fF,
          canMove: rF,
          onSelect: iF,
          onMove: (FF, cF, IF) => {
            sc(), oF(FF, cF, IF)
          }
        });
      (0, sF.useLayoutEffect)((() => {
        XF.current = bc.busy
      }), [bc.busy]);
      const oc = (0, sF.useRef)([]),
        rc = (0, sF.useRef)(fF.hudElements);
      (0, sF.useEffect)((() => {
        for (const sF of Object.keys(fF.hudElements)) {
          var FF, cF, IF, KF;
          (null !== (FF = null === (cF = fF.hudElements[sF]) || void 0 === cF ? void 0 : cF[2]) && void 0 !== FF ? FF : 1) > (null !== (IF = null === (KF = rc.current[sF]) || void 0 === KF ? void 0 : KF[2]) && void 0 !== IF ? IF : 1) && rF(sF) && !(0, gF.t)(sF, fF.hudElements[sF]) && oc.current.push(...(0, PF.F)(sF, mF, rF))
        }
        rc.current = fF.hudElements
      }), [fF.hudElements, rF, mF]), (0, sF.useEffect)((() => {
        if (!ZF) return;
        const FF = (0, wF.C)(tF.width, tF.height, hF);
        for (const IF of (0, PF.D)(oc.current.splice(0), OF, FF, rF)) {
          const KF = OF[IF];
          if (!KF || bc.busy() || !(0, wF.k)(KF, tF.width, tF.height)) continue;
          const sF = (0, wF.G)(KF, FF);
          if (0 !== sF.x || 0 !== sF.y) {
            var cF;
            const [FF, KF] = null !== (cF = fF.hudElements[IF]) && void 0 !== cF ? cF : [0, 0];
            oF(IF, FF + sF.x / tF.width, KF + sF.y / tF.height)
          }
        }
      }), [OF, ZF]), (0, sF.useImperativeHandle)(SF, (() => ({
        setScale: (FF, cF) => {
          ic((0, eF.lb)(IF, AF, FF, {
            scale: cF
          }))
        },
        setKeyStyle: FF => {
          vF({
            ...IF,
            ...FF
          })
        },
        keepLocks: (FF, cF) => (sc(), mc(FF, cF, AF, tF, Fc, {
          canKeep: uc
        })),
        setSafe: FF => {
          const cF = (0, WF.x)(FF, tF.width, tF.height, Xc(null !== HF && void 0 !== HF ? HF : document));
          ic((0, eF.rb)(IF, AF, FF)), aF.current && (aF.current.style.inset = cF.map((FF => FF * dF + "px")).join(" "))
        }
      })), [vF, ic, Fc, sc, uc, HF, IF, AF, tF, dF]);
      const Gc = (0, eF.t)(fF.hudElements),
        kc = uF ? OF[uF] : void 0,
        Qc = uF ? (0, PF.y)(uF, GF, VF, zF) : "",
        Yc = (0, pc.h)(tF.width, tF.height),
        zc = uF ? (0, EF.h)(uF, UF, fF, Yc) : [],
        Bc = new Set((0, gF.o)(fF.hudElements)),
        Jc = (0, gF.B)(fF, (0, gF.x)(QF.rowIcons)).state,
        Vc = zc.join(),
        Rc = (0, sF.useRef)(FF.onReady);
      Rc.current = FF.onReady, (0, sF.useEffect)((() => {
        var FF;
        null === (FF = Rc.current) || void 0 === FF || FF.call(Rc, jF)
      }), [jF]);
      const fc = (0, sF.useRef)(FF.onMeasured);
      (0, sF.useLayoutEffect)((() => {
        fc.current = FF.onMeasured
      }));
      const Mc = (0, sF.useRef)({
          layout: null,
          input: "",
          caps: {}
        }),
        ec = [FI(UF), tF.width, tF.height, hF.top, hF.right, hF.bottom, hF.left, ZF, lF].join("|");
      (0, sF.useEffect)((() => {
        const FF = Vc ? Vc.split(",") : [],
          cF = () => {
            var cF;
            null === (cF = fc.current) || void 0 === cF || cF.call(fc, OF, FF, Mc.current.caps)
          };
        let IF;
        const KF = () => {
          const FF = Kc.current;
          if (!HF || FF === Mc.current.layout && ec === Mc.current.input) return !1;
          const sF = Ac.current + 250 - performance.now();
          return FF === Mc.current.layout && (sF > 0 || yF()) ? (IF = setTimeout((() => {
            KF() && cF()
          }), Math.max(sF, 62.5)), !1) : (Mc.current = {
            layout: FF,
            input: ec,
            caps: {
              hotbar: lc(HF, tc),
              cluster: II(HF, (0, wF.C)(tF.width, tF.height, hF), tc)
            }
          }, !0)
        };
        return KF(), cF(), () => {
          clearTimeout(IF)
        }
      }), [OF, Vc, HF, tF, hF, ec, yF]);
      const Dc = FF => ({
        left: FF.left * dF,
        top: FF.top * dF,
        width: (FF.right - FF.left) * dF,
        height: (FF.bottom - FF.top) * dF
      });
      return (0, RF.jsx)("div", {
        ref: MF,
        className: bF()("HudPreviewBox", {
          Fill: JF
        }),
        style: {
          height: tF.height * dF
        },
        children: (0, RF.jsxs)("div", {
          ref: DF,
          className: "HudPreviewStage",
          style: {
            width: tF.width * dF,
            height: tF.height * dF
          },
          children: [(0, RF.jsx)("iframe", {
            ref: LF,
            className: "HudPreviewFrame",
            title: VF("hudLayout:preview"),
            "aria-hidden": !0,
            tabIndex: -1,
            style: {
              width: tF.width,
              height: tF.height,
              transform: `scale(${dF})`
            }
          }), HF && (0, nF.createPortal)((0, RF.jsx)(Sc, {
            presence: QF,
            portraitPhone: Yc,
            hidden: Gc,
            actionButtons: GF,
            joystickFixed: kF,
            keysAbove: mF,
            auraBar: pF,
            trayState: Jc,
            moved: Bc
          }), HF.body), (0, RF.jsxs)("div", {
            className: "HudPreviewOverlay",
            ...bc.handlers,
            children: [(0, RF.jsx)("div", {
              ref: aF,
              className: "HudPreviewSafeZone",
              style: {
                top: hF.top * dF,
                right: hF.right * dF,
                bottom: hF.bottom * dF,
                left: hF.left * dF
              }
            }), UF.map(((FF, cF) => {
              let {
                id: IF,
                box: KF
              } = FF;
              return (0, RF.jsx)("div", {
                className: "HudPreviewHandle",
                style: Dc((0, wF.p)(KF, 40 / dF))
              }, `${IF}:${cF}`)
            })), fF.hudLocked.map((FF => {
              const cF = OF[FF];
              return cF && (0, RF.jsx)("span", {
                className: "HudPreviewLockBadge",
                style: {
                  left: cF.right * dF,
                  top: cF.top * dF
                },
                children: (0, RF.jsx)(qF.b, {
                  name: "lock"
                })
              }, FF)
            })), (0, RF.jsx)("div", {
              ref: xF,
              className: "HudPreviewCentreLine",
              style: {
                left: tF.width / 2 * dF
              }
            }), uF && kc && (0, RF.jsx)("div", {
              ref: CF,
              className: bF()("HudPreviewRing", {
                Fixed: !rF(uF),
                Overlap: zc.length > 0
              }),
              style: Dc(kc),
              children: (0, RF.jsx)("span", {
                className: bF()("HudPreviewRingLabel", iI(uF, Qc, OF, dF, tF)),
                children: Qc
              })
            })]
          })]
        })
      })
    }
    var rI = IF(10926);
    const GI = "hudFullScreen";

    function kI(FF) {
      let {
        onScale: cF,
        onHidden: IF,
        onReset: AF,
        locked: uF,
        lockable: iF,
        onLocked: bF,
        onClose: rF,
        ...GF
      } = FF;
      const {
        t: kF
      } = (0, KF.F)(), QF = (0, sF.useRef)(null);
      (0, ZF.u)("popup", QF, rF),
      function(FF) {
        const cF = (0, sF.useRef)(FF);
        cF.current = FF, (0, sF.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [GI]: !0
          }, "");
          let FF = !1;
          const IF = () => {
            FF = !0, cF.current()
          };
          return window.addEventListener("popstate", IF), () => {
            var cF;
            window.removeEventListener("popstate", IF), !FF && null !== (cF = window.history.state) && void 0 !== cF && cF[GI] && window.history.back()
          }
        }), [])
      }(rF), (0, sF.useEffect)((() => {
        function FF(FF) {
          "Escape" === FF.key && (FF.stopPropagation(), rF())
        }
        return window.addEventListener("keydown", FF, !0), () => {
          window.removeEventListener("keydown", FF, !0)
        }
      }), [rF]);
      const {
        selected: YF
      } = GF, zF = (0, sF.useRef)(null), BF = (0, sF.useRef)(null), [JF, SF] = (0, sF.useState)(!1);
      (0, rI.b)(BF, !JF);
      const [VF, tF] = (0, sF.useState)(null), [pF, fF] = (0, sF.useState)([]), [MF, eF] = Vc(), DF = (0, sF.useRef)(GF.selected);
      DF.current = GF.selected;
      const LF = (0, sF.useRef)({}),
        CF = (0, sF.useCallback)((() => {
          const FF = zF.current;
          FF && tF(function(FF, cF, IF) {
            var KF;
            const {
              innerWidth: sF,
              innerHeight: AF
            } = window, uF = FF.offsetWidth, iF = FF.offsetHeight, bF = Math.max(dc()[0], 6), oF = [];
            for (const kF of [bF, .2 * AF, .5 * AF - iF / 2, .33 * AF])
              for (const FF of [.5, .3, .7]) oF.push({
                left: Math.max(0, Math.min(sF - uF - 6, Math.max(6, sF * FF - uF / 2))),
                top: kF
              });
            const rF = oF.map((FF => ({
                left: FF.left - 6,
                top: FF.top - 6,
                right: FF.left + uF + 6,
                bottom: FF.top + iF + 6
              }))),
              GF = vc(cF, IF);
            return oF[(0, wF.s)(rF, GF, {
              avoid: IF && null !== (KF = cF[IF]) && void 0 !== KF ? KF : null
            })]
          }(FF, LF.current, DF.current))
        }), []),
        xF = (0, sF.useCallback)(((FF, cF, IF) => {
          fF(cF), eF(IF), LF.current = FF, CF()
        }), [CF, eF]);
      return (0, sF.useLayoutEffect)(CF, [GF.selected, CF]), (0, nF.createPortal)((0, RF.jsxs)("div", {
        ref: QF,
        className: "HudFullScreenEditor",
        children: [(0, RF.jsx)(oI, {
          ...GF,
          maxHeight: window.innerHeight,
          fill: !0,
          onMeasured: xF,
          onReady: SF,
          lockable: iF
        }), (0, RF.jsxs)("div", {
          ref: zF,
          className: "HudFullScreenToolbar",
          style: null === VF ? void 0 : {
            left: VF.left,
            top: VF.top,
            transform: "none"
          },
          children: [(0, RF.jsx)("div", {
            ref: BF,
            className: "HudFullScreenControls",
            children: (0, RF.jsx)(Rc, {
              selected: YF,
              layout: GF.layout.hudLayouts[GF.orientation],
              actionButtons: GF.actionButtons,
              keyNames: GF.keyNames,
              overlaps: pF,
              scaleCaps: MF,
              onScale: cF,
              onHidden: IF,
              onReset: AF,
              locked: uF,
              lockable: iF,
              onLocked: bF,
              joystickFixed: GF.joystickFixed
            })
          }), (0, RF.jsx)(oF.e, {
            className: "HudFullScreenDone",
            onClick: rF,
            padDefaultFocus: !0,
            children: kF("hudLayout:done")
          })]
        })]
      }), document.body)
    }
    var QI = IF(10933);
    const YI = [{
      colour: IF(3818).b,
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

    function zI(FF) {
      let {
        colour: cF,
        previewApi: IF
      } = FF;
      const {
        t: AF
      } = (0, KF.F)(), [uF, iF] = (0, sF.useState)(null), bF = (0, sF.useRef)(null), oF = (0, sF.useRef)(), rF = (0, sF.useRef)(!1), GF = (0, sF.useCallback)((() => {
        clearTimeout(oF.current), null !== bF.current && ((0, eF.X)(bF.current), bF.current = null)
      }), []);
      return (0, sF.useEffect)((() => GF), [GF]), (0, RF.jsx)(QI.e, {
        label: AF("hudLayout:keyColour"),
        value: null !== uF && void 0 !== uF ? uF : cF,
        swatches: YI.map((FF => ({
          colour: FF.colour,
          label: AF(`hudLayout:keyColour_${FF.name}`)
        }))),
        customLabel: AF("hudLayout:keyColourCustom"),
        onChange: FF => {
          var cF;
          bF.current = FF, iF(FF), null === (cF = IF.current) || void 0 === cF || cF.setKeyStyle({
            hudKeyColour: FF
          }), clearTimeout(oF.current), oF.current = setTimeout((() => {
            GF(), iF(null)
          }), 250), rF.current || (rF.current = !0, (0, fF.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: "colour"
          }))
        }
      })
    }
    const BI = FF => `${Math.round(100*FF)}%`;

    function JI(FF) {
      let {
        info: cF,
        tuple: IF,
        props: sF
      } = FF;
      const {
        t: AF
      } = (0, KF.F)();
      return (0, RF.jsx)(QF.h, {
        name: AF("hudLayout:size"),
        min: eF.m,
        max: eF.i,
        step: tc,
        initValue: IF[2],
        disabled: sF.locked.has(cF.id),
        selectableMax: sF.scaleCaps[cF.id],
        cappedNote: AF("hudLayout:sizeCapped"),
        format: BI,
        onChange: FF => {
          sF.onScalePreview(cF.id, FF)
        },
        onChangeComplete: FF => {
          sF.onScale(cF.id, FF)
        }
      })
    }

    function SI(FF) {
      const {
        t: cF
      } = (0, KF.F)(), {
        present: IF,
        elements: AF,
        selected: uF,
        onSelect: iF,
        onHidden: oF,
        onReset: rF,
        note: GF,
        actionButtons: kF,
        keyNames: QF,
        sizeBesidePreview: YF,
        locked: zF,
        lockable: BF,
        onLocked: JF
      } = FF, {
        rowIconsOpen: SF,
        onRowIconsOpen: VF
      } = FF, tF = (0, sF.useRef)(null), pF = null !== uF && (SF || !(0, eF.S)(uF));
      return (0, sF.useEffect)((() => {
        var FF;
        const cF = uF ? null === (FF = tF.current) || void 0 === FF ? void 0 : FF.querySelector(`[data-hud-row="${uF}"]`) : null;
        if (!cF) return;
        const IF = cF.closest(".SettingsMenuRight"),
          KF = performance.now();
        let sF = null;
        const AF = () => {
            clearInterval(bF), null === IF || void 0 === IF || IF.removeEventListener("scroll", iF)
          },
          iF = () => {
            jc() || AF()
          },
          bF = setInterval((() => {
            const FF = performance.now();
            FF - KF > 1500 ? AF() : jc() ? sF = null : null === sF ? sF = FF : FF - sF >= 150 && (AF(), function(FF) {
              var cF;
              const IF = FF.closest(".SettingsMenuRight"),
                KF = null === (cF = FF.closest(".HudLayoutSettings")) || void 0 === cF ? void 0 : cF.querySelector(".HudLayoutPreviewBox");
              if (!IF || !KF) return;
              const sF = KF.getBoundingClientRect().bottom + 8,
                AF = IF.getBoundingClientRect().bottom - 8,
                uF = FF.getBoundingClientRect();
              uF.top < sF ? IF.scrollBy({
                top: uF.top - sF,
                behavior: "smooth"
              }) : uF.bottom > AF && IF.scrollBy({
                top: Math.min(uF.bottom - AF, uF.top - sF),
                behavior: "smooth"
              })
            }(cF))
          }), 50);
        return null === IF || void 0 === IF || IF.addEventListener("scroll", iF, {
          passive: !0
        }), AF
      }), [uF, pF]), (0, RF.jsx)("div", {
        ref: tF,
        className: "SettingBoxGroup HudElementList",
        children: PF.n.filter((FF => IF.has(FF.id) && (SF || !(0, eF.S)(FF.id)))).map((IF => {
          const KF = (0, eF.F)(AF, IF.id),
            sF = (0, eF.u)(AF, IF.id),
            tF = IF.id === uF,
            pF = IF.scale && !YF,
            fF = GF(IF.id, tF);
          return (0, RF.jsxs)("div", {
            "data-hud-row": IF.id,
            className: bF()("SettingBox HudElementRow", {
              Open: tF,
              Hidden: sF,
              Child: void 0 !== IF.parent,
              Grandchild: (0, PF.t)(IF.id).length > 1
            }),
            children: [(0, RF.jsxs)("div", {
              className: "HudElementRowHead",
              children: [(0, RF.jsx)("button", {
                type: "button",
                className: "HudElementRowName",
                "aria-expanded": pF ? tF : void 0,
                onClick: () => {
                  iF(IF.id)
                },
                children: (0, RF.jsxs)("span", {
                  className: "HudElementRowLabel",
                  children: [(0, PF.y)(IF.id, kF, cF, QF), IF.scale && 1 !== KF[2] && !(tF && pF) && (0, RF.jsxs)(RF.Fragment, {
                    children: [" ", (0, RF.jsx)("span", {
                      className: "HudElementRowSize",
                      children: BI(KF[2])
                    })]
                  }), pF && (0, RF.jsxs)(RF.Fragment, {
                    children: [" ", (0, RF.jsx)("span", {
                      className: "HudElementRowChevron",
                      children: "\u25be"
                    })]
                  })]
                })
              }), (0, RF.jsx)(yF, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: IF.id,
                actionButtons: kF,
                keyNames: QF,
                locked: zF.has(IF.id),
                lockable: BF(IF.id),
                onLocked: JF
              }), "menu" === IF.id && (0, RF.jsx)(lF, {
                className: "HudElementRowIcon",
                open: SF,
                name: (0, PF.y)(IF.id, kF, cF, QF),
                onToggle: VF
              }), "menu" !== IF.id && (0, RF.jsx)(dF, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: IF.id,
                elements: AF,
                actionButtons: kF,
                keyNames: QF,
                onHidden: oF
              }), (0, RF.jsx)(XF, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                onlyWhenMoved: !0,
                locked: zF.has(IF.id),
                id: IF.id,
                elements: AF,
                actionButtons: kF,
                keyNames: QF,
                onReset: rF
              })]
            }), tF && pF && (0, RF.jsx)(JI, {
              info: IF,
              tuple: KF,
              props: FF
            }), fF && (0, RF.jsx)("div", {
              className: "HudElementNote",
              children: fF
            })]
          }, IF.id)
        }))
      })
    }

    function VI(FF) {
      let {
        preview: cF,
        quick: IF,
        onFullScreen: AF,
        resting: uF,
        onSidePanel: iF
      } = FF;
      const {
        t: bF
      } = (0, KF.F)(), rF = bI(), GF = (0, sF.useRef)(null), {
        width: kF
      } = (0, NF.b)(GF), QF = Math.floor(rF.width * Math.min(1, cF.maxHeight / rF.height)), YF = kF - QF - 12, zF = YF >= 130, BF = kF > 0;
      (0, sF.useEffect)((() => {
        BF && iF(zF)
      }), [BF, zF, iF]);
      const JF = (0, wF.A)(zF ? QF : kF, rF.width, rF.height, cF.maxHeight),
        SF = uF ? (0, RF.jsx)("div", {
          className: "HudPreviewResting",
          style: {
            height: rF.height * JF
          }
        }) : (0, RF.jsx)(oI, {
          ...cF
        }),
        VF = FF => (0, RF.jsxs)(oF.T, {
          className: "HudLayoutFullScreenButton",
          ariaLabel: bF("hudLayout:fullScreen"),
          analyticsClick: {
            id: "hud_layout.full_screen"
          },
          onClick: AF,
          children: [(0, RF.jsx)(qF.b, {
            name: "expand"
          }), FF && (0, RF.jsx)("span", {
            children: bF("hudLayout:fullScreen")
          })]
        });
      return (0, RF.jsxs)("div", {
        ref: GF,
        className: "SettingBox HudLayoutPreviewBox",
        children: [kF > 0 && zF && (0, RF.jsxs)("div", {
          className: "HudLayoutPreviewRow",
          children: [(0, RF.jsx)("div", {
            style: {
              width: QF
            },
            children: SF
          }), (0, RF.jsx)("div", {
            className: "HudLayoutSidePanel",
            children: (0, RF.jsx)(Rc, {
              selected: cF.selected,
              ...IF,
              joystickFixed: cF.joystickFixed,
              extra: VF(!cF.selected || YF >= 278)
            })
          })]
        }), kF > 0 && !zF && (0, RF.jsxs)(RF.Fragment, {
          children: [SF, (0, RF.jsx)("div", {
            className: "HudLayoutCornerButton",
            children: VF(!1)
          })]
        })]
      })
    }
    var tI = IF(5715),
      RI = IF(3814),
      pI = IF(3747);
    const fI = FF => {
      const cF = WF.p * ("sides" === FF ? window.innerWidth : window.innerHeight);
      return Math.min(64, 2 * Math.floor(cF / 2))
    };

    function MI(FF, cF, IF) {
      const [KF, sF, AF, uF] = FF;
      return "sides" === cF ? [KF, IF, AF, IF] : [IF, sF, IF, uF]
    }
    const eI = [null, null, null, null],
      DI = FF => `${FF}px`;

    function LI(FF) {
      let {
        safe: cF,
        onPreview: IF,
        onCommit: AF
      } = FF;
      const {
        t: uF
      } = (0, KF.F)(), iF = (0, WF.x)(null !== cF && void 0 !== cF ? cF : eI, window.innerWidth, window.innerHeight, Xc(document).map(Math.round)), bF = (0, sF.useRef)(null !== cF && void 0 !== cF ? cF : eI);
      bF.current = null !== cF && void 0 !== cF ? cF : eI;
      const rF = FF => {
        const cF = Math.min(fI(FF), "sides" === FF ? Math.max(iF[1], iF[3]) : Math.max(iF[0], iF[2]));
        return (0, RF.jsx)(QF.h, {
          name: uF("sides" === FF ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
          min: 0,
          max: fI(FF),
          step: 2,
          initValue: cF,
          format: DI,
          onChange: cF => {
            IF(MI(bF.current, FF, cF))
          },
          onChangeComplete: KF => {
            if (KF === cF) return void IF(bF.current);
            const sF = MI(bF.current, FF, KF);
            bF.current = sF, AF(sF), (0, fF.reportAnalyticsClick)({
              id: "hud_layout.safe_zone",
              value: FF
            })
          }
        })
      };
      return (0, RF.jsxs)("div", {
        className: "SettingBoxGroup HudSafeZone",
        children: [(0, RF.jsxs)("div", {
          className: "SettingBox HudSafeZoneHeader",
          children: [(0, RF.jsx)("div", {
            children: uF("hudLayout:safeZone")
          }), (0, RF.jsx)(oF.T, {
            active: null === cF,
            pressed: null === cF,
            onClick: () => {
              AF(null)
            },
            children: uF("hudLayout:safeZoneAuto")
          })]
        }), rF("sides"), rF("ends")]
      })
    }
    const CI = {
      cluster: "hudLayout:clusterNote",
      inventory: "hudLayout:inventoryNote",
      menu: "hudLayout:menuNote",
      arrows: "hudLayout:arrowsNote",
      sprint: "hudLayout:sprintNote",
      effects: "hudLayout:effectsNote",
      zoom: "hudLayout:zoomNote",
      drop: "hudLayout:dropNote"
    };

    function xI() {
      const {
        t: FF
      } = (0, KF.F)(), cF = (0, eF.hb)(), {
        clientEscMenuOptions: IF
      } = (0, rF.n)(["clientEscMenuOptions"]), AF = (0, DF.j)(), uF = cF.hudLayouts[AF], [iF, bF] = (0, sF.useState)(null), {
        rowIconsOpen: GF,
        onRowIconsOpen: kF,
        select: YF
      } = function(FF, cF) {
        const [IF, KF] = (0, sF.useState)((() => eF.H.some((cF => void 0 !== FF.hudElements[cF] || FF.hudLocked.includes(cF))))), AF = (0, sF.useCallback)((FF => {
          cF(FF), (0, eF.S)(FF) && KF(!0)
        }), [cF]);
        return {
          rowIconsOpen: IF,
          onRowIconsOpen: KF,
          select: AF
        }
      }(uF, bF), [zF, BF] = (0, sF.useState)([]), [JF, SF] = (0, sF.useState)(null), [VF, tF] = Vc(), pF = (0, sF.useCallback)(((FF, cF, IF) => {
        BF(cF), tF(IF);
        const KF = Object.keys(FF);
        SF((FF => (null === FF || void 0 === FF ? void 0 : FF.size) === KF.length && KF.every((cF => FF.has(cF))) ? FF : new Set(KF)))
      }), [tF]), {
        gameState: MF
      } = (0, rF.n)(["gameState"]), LF = (0, RI.h)(), xF = (0, pI.s)(), [aF] = (0, sF.useState)((() => {
        var FF, cF, IF, KF;
        return "inGame" === MF ? (0, cc.v)(document, LF, {
          rightOfCamera: null !== (FF = null === (cF = xF.rightOfCamera) || void 0 === cF ? void 0 : cF.icon) && void 0 !== FF ? FF : null,
          leftEnd: null !== (IF = null === (KF = xF.leftEnd) || void 0 === KF ? void 0 : KF.icon) && void 0 !== IF ? IF : null
        }) : cc.d
      })), qF = (0, sF.useRef)(null), TF = (0, sF.useRef)(null), dF = function(FF) {
        const [cF, IF] = (0, sF.useState)((() => .4 * window.innerHeight));
        return (0, sF.useLayoutEffect)((() => {
          var cF;
          const KF = null === (cF = FF.current) || void 0 === cF ? void 0 : cF.closest(".SettingsMenuRight");
          if (!KF) return;
          const sF = () => {
            const FF = KF.clientHeight < aI ? .4 : .5;
            IF(Math.max(80, KF.clientHeight * FF - 24))
          };
          sF();
          const AF = new ResizeObserver(sF);
          return AF.observe(KF), () => {
            AF.disconnect()
          }
        }), [FF]), cF
      }(TF), XF = (0, tI.r)(IF.joystickMode), yF = IF.touchActionButtons, lF = (0, sF.useMemo)((() => (0, cc.u)(aF, yF)), [aF, yF]), HF = (0, sF.useMemo)((() => new Set((0, cc.r)(aF, yF).map((FF => cc.f[FF])))), [aF, yF]);
      (0, sF.useEffect)((() => {
        (0, fF.reportAnalyticsClick)({
          id: "hud_layout.open"
        })
      }), []);
      const [OF, UF] = (0, sF.useState)(!1), [nF, ZF] = (0, sF.useState)(!1), jF = (0, sF.useRef)(null);
      (0, rI.b)(jF, !nF);
      const [NF, wF] = (0, sF.useState)(!1), EF = (0, sF.useCallback)((() => {
        wF(!1)
      }), []), WF = (0, sF.useMemo)((() => new Set(uF.hudLocked)), [uF.hudLocked]), vF = FF => {
        var cF, IF;
        const KF = (0, eF.p)(),
          sF = FF(KF);
        (0, eF.cb)(null !== (cF = null === (IF = qF.current) || void 0 === IF ? void 0 : IF.keepLocks(KF, sF)) && void 0 !== cF ? cF : sF)
      }, Fc = (FF, cF) => {
        vF((IF => (0, eF.lb)(IF, AF, FF, cF)))
      }, Ic = (FF, cF, IF) => {
        Fc(FF, {
          dx: cF,
          dy: IF
        }), (0, fF.reportAnalyticsClick)({
          id: "hud_layout.edit",
          value: `move:${FF}`
        })
      }, Kc = (FF, cF) => {
        vF((IF => (0, eF.nb)(IF, AF, FF, cF)))
      }, sc = FF => {
        const cF = PF.m[FF];
        return (cF.move || cF.scale) && ("joystick" !== FF || XF) && !(0, gF.t)(FF, uF.hudElements[FF])
      }, Ac = FF => PF.m[FF].move && ("joystick" !== FF || XF) && !WF.has(FF), uc = new Set(PF.n.map((FF => FF.id)).filter((FF => {
        const cF = (0, eF.S)(FF) && !aF.rowIcons.includes(FF) || eF.x[FF].hiddenByDefault && !(0, cc.p)(aF, FF);
        return null === JF || JF.has(FF) || (0, eF.u)(uF.hudElements, FF) && !cF
      }))), ic = {
        present: uc,
        actionButtons: yF,
        keyNames: lF,
        scaleCaps: VF,
        sizeBesidePreview: OF,
        elements: uF.hudElements,
        selected: iF,
        onSelect: YF,
        rowIconsOpen: GF,
        onRowIconsOpen: kF,
        onScalePreview: (FF, cF) => {
          var IF;
          null === (IF = qF.current) || void 0 === IF || IF.setScale(FF, cF)
        },
        onScale: (FF, cF) => {
          Fc(FF, {
            scale: cF
          }), (0, fF.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `size:${FF}`
          })
        },
        onHidden: (FF, cF) => {
          Fc(FF, {
            hidden: cF
          }), (0, fF.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `${cF?"hide":"show"}:${FF}`
          })
        },
        onReset: FF => {
          Fc(FF, eF.c)
        },
        locked: WF,
        lockable: sc,
        onLocked: Kc,
        note: (cF, IF) => {
          const KF = IF && zF.length > 0 ? FF("hudLayout:overlapsNote", {
            names: (0, PF.x)(zF, yF, FF, lF)
          }) : null;
          if (IF && hF(cF, XF)) return (0, RF.jsxs)(RF.Fragment, {
            children: [KF && (0, RF.jsx)("span", {
              children: KF
            }), (0, RF.jsx)("span", {
              children: FF("hudLayout:floatingJoystickNote")
            }), !OF && (0, RF.jsx)(mF, {})]
          });
          if (KF) return KF;
          const sF = IF && WF.has(cF) ? FF("hudLayout:lockedNote") : null,
            AF = IF && HF.has(cF) ? FF("hudLayout:contextSlotNote") : null;
          if (sF || AF) return (0, RF.jsxs)(RF.Fragment, {
            children: [sF && (0, RF.jsx)("span", {
              children: sF
            }), AF && (0, RF.jsx)("span", {
              children: AF
            })]
          });
          if (IF && (0, gF.t)(cF, uF.hudElements[cF]) && Ac(cF)) return FF("hudLayout:rowIconNote");
          const iF = CI[cF];
          return IF && iF ? FF(iF) : (0, PF.B)(cF) && (0, eF.u)(uF.hudElements, cF) ? FF("hudLayout:inventoryHiddenNote", {
            name: (0, PF.y)(cF, yF, FF, lF)
          }) : null
        }
      };
      return (0, RF.jsxs)("div", {
        ref: TF,
        className: "HudLayoutSettings",
        children: [(0, RF.jsxs)("div", {
          ref: jF,
          className: "HudLayoutBody",
          children: [(0, RF.jsx)("div", {
            className: "HudLayoutOrientation",
            children: FF("landscape" === AF ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
          }), (0, RF.jsx)(VI, {
            preview: {
              layout: cF,
              orientation: AF,
              selected: iF,
              onSelect: YF,
              onMove: Ic,
              canMove: Ac,
              actionButtons: yF,
              joystickFixed: XF,
              presence: aF,
              keyNames: lF,
              maxHeight: dF,
              apiRef: qF,
              onMeasured: pF,
              onReady: ZF,
              lockable: sc
            },
            quick: {
              layout: uF,
              actionButtons: yF,
              keyNames: lF,
              scaleCaps: VF,
              overlaps: zF,
              onScale: ic.onScale,
              onHidden: ic.onHidden,
              onReset: ic.onReset,
              locked: WF,
              lockable: sc,
              onLocked: Kc
            },
            onFullScreen: () => {
              wF(!0)
            },
            resting: NF,
            onSidePanel: UF
          }), NF && (0, RF.jsx)(kI, {
            layout: cF,
            orientation: AF,
            selected: iF,
            onSelect: YF,
            onMove: Ic,
            canMove: Ac,
            actionButtons: yF,
            joystickFixed: XF,
            presence: aF,
            keyNames: lF,
            onScale: ic.onScale,
            onHidden: ic.onHidden,
            onReset: ic.onReset,
            locked: WF,
            lockable: sc,
            onLocked: Kc,
            apiRef: qF,
            onClose: EF
          }), (0, RF.jsx)(LI, {
            safe: uF.hudSafe,
            onCommit: FF => {
              vF((cF => (0, eF.rb)(cF, AF, FF)))
            },
            onPreview: FF => {
              var cF;
              null === (cF = qF.current) || void 0 === cF || cF.setSafe(FF)
            }
          }), (0, RF.jsx)(QF.c, {
            label: FF("hudLayout:snapCentre"),
            checked: cF.hudSnapCentre,
            onClick: FF => {
              (0, eF.$)(FF)
            },
            circleInfoText: FF("hudLayout:snapCentreInfo")
          }), (0, RF.jsx)(SI, {
            ...ic
          }), (0, RF.jsx)(QF.g, {
            label: FF("hudLayout:shape"),
            options: eF.J.map((cF => ({
              value: cF,
              label: FF(`hudLayout:shape_${cF}`)
            }))),
            value: cF.hudShape,
            onChange: FF => {
              vF((cF => ({
                ...cF,
                hudShape: FF
              }))), (0, fF.reportAnalyticsClick)({
                id: "hud_layout.shape",
                value: FF
              })
            }
          }), (0, RF.jsx)(QF.h, {
            name: FF("hudLayout:opacity"),
            min: eF.f,
            max: 1,
            step: .05,
            initValue: cF.hudKeyOpacity,
            format: FF => `${Math.round(100*FF)}%`,
            circleInfoText: FF("hudLayout:opacityInfo"),
            onChange: FF => {
              var cF;
              null === (cF = qF.current) || void 0 === cF || cF.setKeyStyle({
                hudKeyOpacity: FF
              })
            },
            onChangeComplete: FF => {
              (0, eF.Y)(FF), (0, fF.reportAnalyticsClick)({
                id: "hud_layout.edit",
                value: "opacity"
              })
            }
          }), (0, RF.jsx)(zI, {
            colour: cF.hudKeyColour,
            previewApi: qF
          })]
        }), (0, RF.jsx)(oF.J, {
          className: "HudLayoutResetAll",
          analyticsClick: {
            id: "hud_layout.reset_all"
          },
          onClick: () => {
            !async function() {
              const FF = CF.NotificationProvider.showPromptPopup({
                title: "hudLayout:resetAllTitle",
                subtitle: "hudLayout:resetAllSubtitle",
                confirmText: "hudLayout:resetAllConfirm",
                cancelText: "general:cancel",
                destructive: !0
              });
              !0 === await FF.getResult() && (0, eF.U)()
            }()
          },
          children: FF("hudLayout:resetAll")
        })]
      })
    }
    const aI = 350;
    const qI = [function() {
      const {
        t: FF
      } = (0, KF.F)(), [cF, IF] = (0, sF.useState)(!1), AF = (0, sF.useRef)(null);
      return (0, sF.useEffect)((() => {
        var FF;
        cF && (null === (FF = AF.current) || void 0 === FF || FF.scrollIntoView({
          block: "start",
          behavior: "smooth"
        }))
      }), [cF]), (0, RF.jsxs)("div", {
        className: "HudLayoutSection",
        children: [(0, RF.jsx)(xF.b, {
          ref: AF,
          icon: "arrows-up-down-left-right",
          title: FF("hudLayout:title"),
          sub: FF("hudLayout:entrySub"),
          expanded: cF,
          onClick: () => {
            IF(!cF)
          }
        }), cF && (0, RF.jsx)(xI, {})]
      })
    }, function() {
      const {
        t: FF
      } = (0, KF.F)(), {
        gameState: cF
      } = (0, rF.n)(["gameState"]), IF = (0, MF.j)((0, YF.e)("runningSpeed"), (0, YF.e)("walkingSpeed")), sF = !(0, eF.u)((0, DF.h)().hudElements, "sprint");
      return "inGame" !== cF || IF ? (0, RF.jsx)(QF.c, {
        label: FF("touchSettings:sprintKey"),
        checked: sF,
        onClick: FF => {
          (0, eF.W)("sprint", !FF), (0, fF.reportAnalyticsClick)({
            id: "touch_settings.sprint_key",
            value: FF ? "show" : "hide"
          })
        },
        circleInfoText: FF("touchSettings:sprintKeyInfo")
      }) : null
    }, function() {
      const {
        t: FF
      } = (0, KF.F)(), {
        joystickMode: cF,
        touchSpeedCurve: IF,
        autorun: sF,
        jumpLock: AF,
        touchEdgeGuard: uF
      } = (0, rF.n)(["clientEscMenuOptions"]).clientEscMenuOptions;
      return (0, RF.jsxs)(RF.Fragment, {
        children: [(0, RF.jsx)(QF.g, {
          label: FF("settingsMenu:joystick"),
          options: tF.Lb.map((cF => ({
            value: cF,
            label: FF(pF[cF])
          }))),
          value: cF,
          onChange: FF => {
            rF.c.setClientEscMenuOptions({
              joystickMode: FF
            })
          },
          circleInfoText: FF("settingsMenu:joystickInfo")
        }), (0, RF.jsx)(QF.c, {
          label: FF("settingsMenu:preciseWalking"),
          checked: IF,
          onClick: FF => {
            rF.c.setClientEscMenuOptions({
              touchSpeedCurve: FF
            })
          },
          circleInfoText: FF("settingsMenu:preciseWalkingInfo")
        }), (0, RF.jsx)(QF.c, {
          label: FF("settingsMenu:autoRun"),
          checked: sF,
          onClick: FF => {
            rF.c.setClientEscMenuOptions({
              autorun: FF
            })
          },
          circleInfoText: FF("settingsMenu:autoRunInfo")
        }), (0, RF.jsx)(QF.c, {
          label: FF("settingsMenu:jumpLock"),
          checked: AF,
          onClick: FF => {
            rF.c.setClientEscMenuOptions({
              jumpLock: FF
            })
          },
          circleInfoText: FF("settingsMenu:jumpLockInfo")
        }), (0, RF.jsx)(QF.c, {
          label: FF("touchSettings:stopAtEdges"),
          checked: uF,
          onClick: FF => {
            rF.c.setClientEscMenuOptions({
              touchEdgeGuard: FF
            })
          },
          circleInfoText: FF("touchSettings:stopAtEdgesInfo")
        })]
      })
    }, function() {
      return (0, RF.jsx)(VF.e, {})
    }, function() {
      const {
        t: FF
      } = (0, KF.F)(), {
        clientEscMenuOptions: cF
      } = (0, rF.n)(["clientEscMenuOptions"]);
      return (0, LF.e)() ? (0, RF.jsx)(QF.c, {
        label: FF("settingsMenu:vibration"),
        checked: cF.vibration,
        onClick: FF => {
          rF.c.setClientEscMenuOptions({
            vibration: FF
          })
        },
        circleInfoText: FF("settingsMenu:vibrationInfo")
      }) : null
    }];

    function PI() {
      return (0, RF.jsx)(RF.Fragment, {
        children: qI.map(((FF, cF) => (0, RF.jsx)(FF, {}, cF)))
      })
    }
    var TI = IF(10781),
      dI = IF(10772),
      XI = IF(1955);

    function yI() {
      const {
        t: FF
      } = (0, KF.F)(), cF = (0, TI.n)(), IF = dI.d.filter((FF => void 0 !== cF[FF])).length;
      return (0, RF.jsx)("div", {
        className: "ControlsContainer QuickChatPhrasesSection",
        children: (0, RF.jsxs)(UI, {
          title: FF("quickChat:settingsTitle"),
          defaultOpen: !1,
          children: [dI.d.map(((FF, IF) => (0, RF.jsx)(lI, {
            phraseKey: FF,
            number: IF + 1,
            custom: cF[FF]
          }, FF))), IF > 1 && (0, RF.jsx)(oF.J, {
            className: "QuickChatPhrasesResetAll",
            onClick: TI.e,
            children: FF("quickChat:resetAll")
          })]
        })
      })
    }

    function lI(FF) {
      let {
        phraseKey: cF,
        number: IF,
        custom: AF
      } = FF;
      const {
        t: uF
      } = (0, KF.F)(), iF = uF(cF), bF = null !== AF && void 0 !== AF ? AF : iF, rF = (0, sF.useRef)(null);
      return (0, sF.useEffect)((() => {
        const FF = rF.current;
        return () => {
          var IF;
          FF && (null !== (IF = (0, TI.d)()[cF]) && void 0 !== IF ? IF : iF) === bF && (0, TI.j)(cF, FF.value, iF)
        }
      }), [cF, iF, bF]), (0, RF.jsxs)("div", {
        className: "ControlRow QuickChatPhraseRow",
        children: [(0, RF.jsx)(XI.b, {
          domRef: rF,
          className: "QuickChatPhraseInput",
          defaultValue: bF,
          maxLength: Fc.wd,
          ariaLabel: uF("quickChat:phraseNumber", {
            number: IF
          }),
          onEnter: () => {
            var FF;
            null === (FF = rF.current) || void 0 === FF || FF.blur()
          },
          onBlur: () => {
            var FF;
            const IF = rF.current;
            IF && ((0, TI.j)(cF, IF.value, iF), IF.value = null !== (FF = (0, TI.d)()[cF]) && void 0 !== FF ? FF : iF)
          }
        }, bF), (0, RF.jsx)(oF.T, {
          className: "QuickChatPhraseReset",
          disabled: void 0 === AF,
          ariaLabel: uF("quickChat:resetPhrase", {
            number: IF
          }),
          onClick: () => {
            (0, TI.h)(cF)
          },
          children: (0, RF.jsx)(qF.b, {
            name: "rotate-left"
          })
        })]
      })
    }
    var HI = IF(5636);

    function OI() {
      const {
        t: FF
      } = (0, KF.F)(), {
        isTouchScreen: cF,
        clientEscMenuOptions: IF,
        gameState: uF
      } = (0, rF.n)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), iF = (0, YF.e)("ezBridging"), bF = (0, YF.e)("ezTowering"), BF = "inGame" !== uF || !0 === iF, JF = (0, zF.c)(), VF = null !== JF && ("inGame" !== uF || !0 === bF), [, tF] = (0, sF.useReducer)((FF => FF + 1), 0), pF = (0, SF.f)(), [fF, MF] = (0, sF.useState)(HI.f);
      return (0, RF.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [pF && (0, RF.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, RF.jsx)("div", {
            children: FF("controller:settingsControlsNote")
          }), (0, RF.jsx)(oF.T, {
            onClick: () => {
              rF.c.set({
                openSettingsCategory: "controller"
              })
            },
            children: FF("controller:settingsOpenController")
          })]
        }), (0, GF.isTouchscreen)() && !(0, GF.isMobile)() ? (0, RF.jsx)(RF.Fragment, {
          children: (0, RF.jsx)(QF.c, {
            label: FF("settingsMenu:useTouchControls"),
            checked: fF,
            onClick: FF => {
              (0, HI.c)(FF), MF(FF)
            }
          })
        }) : null, cF && (0, RF.jsx)(PI, {}), (cF || pF) && (0, RF.jsx)(yI, {}), BF && (0, RF.jsx)(QF.c, {
          label: FF("settingsMenu:ezBridging"),
          checked: IF.ezBridging,
          onClick: FF => {
            rF.c.setClientEscMenuOptions({
              ezBridging: FF
            })
          },
          circleInfoText: FF("settingsMenu:ezBridgingInfo")
        }), VF && (0, RF.jsx)(QF.c, {
          label: FF("settingsMenu:ezTowering"),
          checked: IF.ezTowering,
          onClick: FF => {
            rF.c.setClientEscMenuOptions({
              ezTowering: FF
            })
          },
          circleInfoText: FF("jump" === JF ? "ezTowering:jumpInfo" : "settingsMenu:ezToweringInfo")
        }), (0, RF.jsx)(QF.c, {
          label: FF("settingsMenu:crouchToggle"),
          checked: IF.crouchIsToggle,
          onClick: FF => {
            rF.c.setClientEscMenuOptions({
              crouchIsToggle: FF
            })
          },
          circleInfoText: FF("settingsMenu:crouchToggleInfo")
        }), (0, RF.jsx)(QF.c, {
          label: FF("settingsMenu:hideUiToggle"),
          checked: IF.hideUiIsToggle,
          onClick: FF => {
            rF.c.setClientEscMenuOptions({
              hideUiIsToggle: FF
            })
          },
          circleInfoText: FF("settingsMenu:hideUiToggleInfo")
        }), "mouseOnly" !== (0, kF.d)() && (0, RF.jsx)(QF.h, {
          name: FF("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: IF.touchscreenSensitivity,
          onChange: FF => {
            rF.c.setClientEscMenuOptions({
              touchscreenSensitivity: FF
            })
          }
        }), !(0, GF.isMobile)() && (0, RF.jsx)(QF.h, {
          name: FF("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: IF.mouseSensitivity,
          onChange: FF => {
            rF.c.setClientEscMenuOptions({
              mouseSensitivity: FF
            })
          }
        }), !(0, GF.isMobile)() && (0, RF.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, RF.jsx)("div", {
            className: "SliderText",
            children: FF("settingsMenu:keyBindings")
          }), AF.f.map((cF => (0, RF.jsx)(UI, {
            title: FF(cF.name.translationKey, cF.name.params),
            defaultOpen: AF.i.has(cF.id),
            children: cF.actions.map((FF => (0, RF.jsx)(hI, {
              noaAction: FF,
              forceUpdate: tF,
              clashesWith: cF.clashesWith,
              showPadGlyph: pF
            }, FF)))
          }, cF.name.translationKey))), (0, RF.jsx)(oF.J, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, AF.z)(), tF()
            },
            children: FF("controls:resetBindings")
          })]
        })]
      })
    }

    function UI(FF) {
      let {
        title: cF,
        defaultOpen: IF,
        children: KF
      } = FF;
      const [AF, uF] = (0, sF.useState)(IF);
      return (0, RF.jsxs)("div", {
        className: bF()("ControlsSection", {
          Collapsed: !AF
        }),
        children: [(0, RF.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            uF(!AF)
          },
          children: [(0, RF.jsx)("div", {
            className: "ControlsSectionTitle",
            children: cF
          }), (0, RF.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), AF && (0, RF.jsx)("div", {
          className: "ControlsSectionRows",
          children: KF
        })]
      })
    }

    function hI(FF) {
      let {
        noaAction: cF,
        forceUpdate: IF,
        clashesWith: iF,
        showPadGlyph: rF
      } = FF;
      const {
        t: GF
      } = (0, KF.F)(), kF = (0, JF.e)(cF), [QF, YF] = (0, sF.useState)(!1), [zF, SF] = (0, sF.useState)("controls:clickToEnterNewBinding"), [VF, tF] = (0, sF.useState)(null), [pF, fF] = (0, sF.useState)(null), MF = (0, sF.useRef)(null);
      (0, sF.useEffect)((() => {
        QF && MF.current && MF.current.focus()
      }), [QF]);
      const eF = AF.u[cF].filter((FF => uF.k[FF]));
      let DF = null;
      const LF = [],
        CF = iF.flatMap((FF => {
          var cF, IF;
          return null !== (cF = null === (IF = AF.f.find((cF => cF.id === FF))) || void 0 === IF ? void 0 : IF.actions) && void 0 !== cF ? cF : []
        }));
      for (const KF of CF) {
        if (KF === cF) continue;
        const FF = AF.u[KF];
        for (const cF of FF) eF.includes(cF) && LF.push(GF(AF.v[KF].translationKey, AF.v[KF].params))
      }
      LF.length > 0 && (DF = GF("controls:sharedBindingsWarning") + " ", DF += LF.join(", "));
      const xF = () => {
          YF(!1), tF(null), SF("controls:clickToEnterNewBinding"), fF(null)
        },
        aF = () => "BindingInput_" + cF;
      return (0, RF.jsxs)("div", {
        className: bF()("ControlRow", {
          WarningBorder: null !== DF
        }),
        children: [(0, RF.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, RF.jsxs)("div", {
            className: "ControlName",
            children: [GF(AF.v[cF].translationKey, AF.v[cF].params), rF && kF && (0, RF.jsx)(BF.c, {
              glyph: kF,
              className: "ControlPadGlyph"
            })]
          }), (0, RF.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, RF.jsxs)("div", {
              className: "ControlBindingsList",
              children: [eF.map((FF => (0, RF.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, RF.jsx)("div", {
                  children: (0, AF.l)(FF)
                }), (0, RF.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const KF = (0, AF.x)(cF, FF);
                    KF.isError() ? fF(KF.asError().message) : fF(null), IF()
                  },
                  children: "\xd7"
                })]
              }, FF))), !QF && (0, RF.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                onClick: () => {
                  YF(!0), fF(null)
                },
                children: (0, RF.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), QF && (0, RF.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, RF.jsxs)("div", {
                className: "InputContainer",
                children: [(0, RF.jsx)("div", {
                  className: "InputOverlay",
                  children: VF ? (0, AF.l)(VF) : (0, RF.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: GF(zF)
                  })
                }), (0, RF.jsx)("input", {
                  ref: MF,
                  id: aF(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: FF => {
                    if ("Escape" === FF.code) return xF(), FF.preventDefault(), void FF.stopPropagation();
                    const cF = FF.code;
                    uF.e.includes(cF) ? (fF(null), tF(cF)) : (fF("controls:keyIsReserved"), tF(null)), FF.preventDefault(), FF.stopPropagation()
                  },
                  onMouseDown: FF => {
                    const cF = "Mouse" + (FF.button + 1);
                    document.activeElement && document.activeElement.id === aF() ? uF.e.includes(cF) ? (fF(null), tF(cF)) : (fF("controls:keyIsReserved"), tF(null)) : SF("controls:enterNewBinding"), FF.stopPropagation()
                  },
                  onBlur: () => {
                    SF("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, RF.jsx)(oF.e, {
                onPointerDown: FF => {
                  FF.preventDefault()
                },
                onClick: () => {
                  (0, AF.e)(cF, VF), IF(), xF()
                },
                className: "ControlBindingAddButton",
                disabled: null === VF,
                children: GF("general:add")
              }), (0, RF.jsx)("div", {
                className: "ControlBindingAddCancel",
                onClick: () => {
                  xF()
                },
                children: "\xd7"
              })]
            }), pF && (0, RF.jsx)("div", {
              className: "ControlBindingError",
              children: GF(pF)
            })]
          })]
        }), DF && (0, RF.jsx)("div", {
          className: "ControlRowWarning",
          children: DF
        })]
      })
    }
  },
  10886: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => uF
    });
    var KF = IF(83),
      sF = IF(1625),
      AF = IF(1490);
    const uF = (0, KF.forwardRef)((function(FF, cF) {
      let {
        icon: IF,
        title: KF,
        sub: uF,
        expanded: iF,
        onClick: bF
      } = FF;
      return (0, AF.jsxs)("button", {
        ref: cF,
        type: "button",
        className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
        "aria-expanded": iF,
        onClick: bF,
        children: [(0, AF.jsx)(sF.b, {
          name: IF,
          className: "FeaturedSettingsEntryIcon"
        }), (0, AF.jsxs)("span", {
          className: "FeaturedSettingsEntryText",
          children: [(0, AF.jsx)("span", {
            className: "FeaturedSettingsEntryTitle",
            children: KF
          }), (0, AF.jsx)("span", {
            className: "FeaturedSettingsEntrySub",
            children: uF
          })]
        }), (0, AF.jsx)("span", {
          className: "FeaturedSettingsEntryChevron",
          children: "\u25be"
        })]
      })
    }))
  },
  10933: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => uF
    });
    var KF = IF(1294),
      sF = IF.n(KF),
      AF = IF(1490);

    function uF(FF) {
      let {
        label: cF,
        value: IF,
        swatches: KF,
        customLabel: uF,
        onChange: iF
      } = FF;
      const bF = !KF.some((FF => FF.colour === IF));
      return (0, AF.jsxs)("div", {
        className: "SettingBox SettingsColourRow",
        children: [(0, AF.jsx)("div", {
          className: "SliderText",
          children: cF
        }), (0, AF.jsxs)("div", {
          className: "SettingsSwatches",
          role: "radiogroup",
          "aria-label": cF,
          children: [KF.map((FF => (0, AF.jsx)("button", {
            type: "button",
            role: "radio",
            "aria-checked": FF.colour === IF,
            "aria-label": FF.label,
            "data-pad-focusable": !0,
            className: sF()("SettingsSwatch", {
              Selected: FF.colour === IF
            }),
            style: {
              background: FF.colour
            },
            onClick: () => {
              iF(FF.colour)
            }
          }, FF.colour))), (0, AF.jsx)("label", {
            className: sF()("SettingsSwatch SettingsSwatchCustom", {
              Selected: bF
            }),
            style: bF ? {
              background: IF
            } : void 0,
            title: uF,
            "data-pad-focusable": !0,
            children: (0, AF.jsx)("input", {
              type: "color",
              "aria-label": uF,
              value: IF,
              onChange: FF => {
                iF(FF.target.value)
              }
            })
          })]
        })]
      })
    }
  },
  10926: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => sF
    });
    var KF = IF(83);

    function sF(FF, cF) {
      (0, KF.useEffect)((() => {
        var IF;
        null === (IF = FF.current) || void 0 === IF || IF.toggleAttribute("inert", cF)
      }), [FF, cF])
    }
  },
  10668: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => JF,
      f: () => BF,
      g: () => rF,
      h: () => SF,
      l: () => VF,
      n: () => kF
    });
    var KF = IF(1945),
      sF = IF(2032);
    const AF = FF => FF >= 56320 && FF <= 57343,
      uF = FF => FF >= 55296 && FF <= 56319,
      iF = (FF, cF) => cF >= 2 && AF(FF.charCodeAt(cF - 1)) && uF(FF.charCodeAt(cF - 2)) ? cF - 2 : Math.max(0, cF - 1),
      bF = (FF, cF) => {
        let IF;
        var KF, sF;
        return IF = FF.start !== FF.end ? cF < 0 ? FF.start : FF.end : cF < 0 ? iF(FF.value, FF.start) : (KF = FF.value, (sF = FF.start) + 1 < KF.length && uF(KF.charCodeAt(sF)) && AF(KF.charCodeAt(sF + 1)) ? sF + 2 : Math.min(KF.length, sF + 1)), {
          value: FF.value,
          start: IF,
          end: IF
        }
      },
      oF = ["text", "search", "url", "email", "tel", "password", "number"],
      rF = FF => !(!(0, sF.c)(FF) || FF.isContentEditable || FF.hasAttribute("data-pad-no-osk")) && (FF instanceof HTMLTextAreaElement || FF instanceof HTMLInputElement && oF.includes(FF.type)),
      GF = FF => null !== FF.selectionStart,
      kF = FF => {
        var cF, IF;
        const {
          value: KF
        } = FF;
        return {
          value: KF,
          start: null !== (cF = FF.selectionStart) && void 0 !== cF ? cF : KF.length,
          end: null !== (IF = FF.selectionEnd) && void 0 !== IF ? IF : KF.length
        }
      },
      QF = (FF, cF, IF) => {
        if (FF.readOnly) return;
        const sF = FF instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(sF, "value").set.call(FF, cF.value), GF(FF) && FF.setSelectionRange(cF.start, cF.end), (0, KF.i)(FF, new InputEvent("input", {
          bubbles: !0,
          inputType: IF
        }))
      };
    let YF = !1;
    const zF = (FF, cF) => !!document.execCommand(FF, !1, cF) || (YF || (YF = !0, console.warn(`execCommand("${FF}") failed; the on-screen keyboard is setting the value directly`)), !1),
      BF = (FF, cF) => {
        zF("insertText", cF) || QF(FF, function(FF, cF) {
          let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
          const KF = FF.value.slice(0, FF.start),
            sF = FF.value.slice(FF.end);
          let AF = IF < 0 ? cF.length : Math.max(0, IF - KF.length - sF.length);
          AF > 0 && AF < cF.length && uF(cF.charCodeAt(AF - 1)) && AF--;
          const iF = cF.slice(0, AF),
            bF = KF.length + iF.length;
          return {
            value: KF + iF + sF,
            start: bF,
            end: bF
          }
        }(kF(FF), cF, FF.maxLength), "insertText")
      },
      JF = FF => {
        zF("delete") || QF(FF, (FF => {
          const cF = FF.start === FF.end ? iF(FF.value, FF.start) : FF.start;
          return {
            value: FF.value.slice(0, cF) + FF.value.slice(FF.end),
            start: cF,
            end: cF
          }
        })(kF(FF)), "deleteContentBackward")
      },
      SF = (FF, cF) => {
        if (!GF(FF)) return;
        const IF = bF(kF(FF), cF);
        FF.setSelectionRange(IF.start, IF.end)
      },
      VF = FF => {
        GF(FF) && 0 === FF.selectionStart && 0 === FF.selectionEnd && FF.setSelectionRange(FF.value.length, FF.value.length)
      }
  },
  10837: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => bF
    });
    var KF = IF(26),
      sF = IF(2618),
      AF = IF(1590),
      uF = IF(1649),
      iF = IF(5523);
    const bF = async () => {
      if ((0, uF.h)()) {
        if (!0 !== await AF.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            destructive: !0
          }).getResult() || "inGame" !== KF.c.get("gameState")) return
      }
      const FF = await (0, iF.d)();
      "stay" !== FF && "inGame" === KF.c.get("gameState") && ("save" === FF && (0, iF.i)(), (0, sF.i)())
    }
  },
  10842: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => bF,
      d: () => AF,
      h: () => uF,
      i: () => sF,
      m: () => iF
    });
    var KF = IF(2338);
    const sF = "controllerPadShopOpen",
      AF = FF => KF.n.includes(FF),
      uF = FF => Object.values(FF).some((FF => !1 !== FF.canBuy && !FF.isRewardedAd)),
      iF = (FF, cF, IF) => {
        var KF, sF, uF, iF;
        const bF = FF.filter((FF => !AF(FF))),
          oF = null !== cF && FF.includes(cF) ? cF : null;
        return null !== oF && !AF(oF) && IF(oF) ? oF : null !== (KF = null !== (sF = null !== (uF = null !== (iF = bF.find(IF)) && void 0 !== iF ? iF : bF[0]) && void 0 !== uF ? uF : oF) && void 0 !== sF ? sF : FF[0]) && void 0 !== KF ? KF : null
      },
      bF = FF => FF.userInput || FF.isRewardedAd || "boolean" === typeof FF.isSelected ? null : JSON.stringify([FF.image, FF.cost, FF.currency, FF.amount, FF.customTitle, FF.buyButtonText, FF.description, FF.canBuy])
  },
  10863: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => oF,
      f: () => rF
    });
    var KF = IF(83),
      sF = IF(1710),
      AF = IF(2293),
      uF = IF(1661),
      iF = IF(1685),
      bF = IF(1490);
    const oF = () => {
        const FF = (0, uF.r)();
        if ((0, KF.useEffect)((() => {
            (0, uF.k)()
          }), []), !FF) return null;
        const {
          ControllerCategory: cF
        } = FF;
        return (0, bF.jsx)(iF.e, {
          children: (0, bF.jsx)(cF, {})
        })
      },
      rF = () => {
        var FF;
        const cF = (0, uF.r)(),
          [, IF] = (0, KF.useReducer)((FF => FF + 1), 0);
        return (0, sF.e)(AF.d, IF), null !== (FF = null === cF || void 0 === cF ? void 0 : cF.hasActivePad()) && void 0 !== FF && FF
      }
  },
  10658: (FF, cF, IF) => {
    IF.d(cF, {
      C: () => MF,
      G: () => oF,
      J: () => DF,
      L: () => pF,
      P: () => fF,
      R: () => BF,
      V: () => bF,
      Z: () => rF,
      c: () => JF,
      g: () => eF,
      k: () => RF,
      n: () => tF,
      p: () => YF,
      t: () => zF,
      w: () => kF,
      y: () => QF
    });
    var KF = IF(34),
      sF = IF(1945),
      AF = IF(10665),
      uF = IF(10668),
      iF = IF(3694);
    const bF = FF => (0, uF.g)(FF),
      oF = FF => {
        const cF = FF.getBoundingClientRect();
        return {
          x: cF.left + cF.width / 2,
          y: cF.top + cF.height / 2
        }
      },
      rF = (FF, cF, IF) => ({
        bubbles: !0,
        cancelable: !0,
        composed: !0,
        view: window,
        clientX: FF.x,
        clientY: FF.y,
        screenX: FF.x,
        screenY: FF.y,
        button: cF,
        buttons: IF,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: !0
      }),
      GF = (FF, cF) => {
        (0, sF.i)(FF, cF)
      },
      kF = function(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const KF = 0 === IF ? 1 : 2;
        GF(FF, new PointerEvent("pointerdown", rF(cF, IF, KF))), GF(FF, new MouseEvent("mousedown", rF(cF, IF, KF)))
      },
      QF = function(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        GF(FF, new PointerEvent("pointerup", rF(cF, IF, 0))), GF(FF, new MouseEvent("mouseup", rF(cF, IF, 0)))
      },
      YF = function(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        kF(FF, cF, IF), QF(FF, cF, IF), GF(FF, 0 === IF ? new MouseEvent("click", rF(cF, 0, 0)) : new MouseEvent("contextmenu", rF(cF, 2, 0)))
      },
      zF = function(FF, cF, IF) {
        let {
          leaveBelow: KF = null,
          enterBelow: sF = null
        } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        if (FF !== cF) {
          if (null !== FF && void 0 !== FF && FF.isConnected) {
            const sF = {
              ...rF(IF, 0, 0),
              relatedTarget: cF
            };
            GF(FF, new PointerEvent("pointerout", sF)), GF(FF, new MouseEvent("mouseout", sF));
            const AF = FF => !!cF && FF.contains(cF) || !!KF && FF.contains(KF);
            for (let cF = FF; cF && !AF(cF); cF = cF.parentElement) GF(cF, new PointerEvent("pointerleave", {
              ...sF,
              bubbles: !1
            })), GF(cF, new MouseEvent("mouseleave", {
              ...sF,
              bubbles: !1
            }))
          }
          if (cF) {
            const KF = {
              ...rF(IF, 0, 0),
              relatedTarget: FF
            };
            GF(cF, new PointerEvent("pointerover", KF)), GF(cF, new MouseEvent("mouseover", KF));
            const AF = [],
              uF = cF => !(null === FF || void 0 === FF || !FF.isConnected) && cF.contains(FF) || !!sF && cF.contains(sF);
            for (let FF = cF; FF && !uF(FF); FF = FF.parentElement) AF.push(FF);
            for (const FF of AF.reverse()) GF(FF, new PointerEvent("pointerenter", {
              ...KF,
              bubbles: !1
            })), GF(FF, new MouseEvent("mouseenter", {
              ...KF,
              bubbles: !1
            }));
            GF(cF, new PointerEvent("pointermove", rF(IF, 0, 0))), GF(cF, new MouseEvent("mousemove", rF(IF, 0, 0)))
          }
        } else cF && (GF(cF, new PointerEvent("pointermove", rF(IF, 0, 0))), GF(cF, new MouseEvent("mousemove", rF(IF, 0, 0))))
      },
      BF = FF => {
        KF.k.YG(AF.f, FF)
      },
      JF = FF => {
        if (bF(FF)) return void BF(FF);
        const cF = FF.hasAttribute("data-pad-focusable") ? FF.querySelector("a[href]") : null,
          IF = null !== cF && void 0 !== cF ? cF : FF;
        YF(IF, oF(IF))
      },
      SF = ".Dropdown-root.is-open",
      VF = FF => {
        const cF = FF.querySelector(".Dropdown-control");
        return JF(cF), cF
      },
      tF = FF => {
        var cF;
        const IF = null !== (cF = FF.closest(SF)) && void 0 !== cF ? cF : FF.querySelector(SF);
        return IF ? VF(IF) : null
      },
      RF = FF => {
        for (const cF of document.querySelectorAll(SF)) cF.contains(FF) || VF(cF)
      },
      pF = FF => null !== FF.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
      fF = FF => {
        const cF = FF ? document.elementFromPoint(FF.x, FF.y) : null;
        return !(null === cF || void 0 === cF || !cF.closest("[data-pad-repeat]"))
      },
      MF = FF => {
        var cF;
        return null !== (cF = [...FF.querySelectorAll("[data-pad-back]")].find(iF.n)) && void 0 !== cF ? cF : null
      },
      eF = FF => {
        const cF = MF(FF);
        return !!cF && (JF(cF), !0)
      },
      DF = FF => {
        var cF, IF, KF, sF;
        return null !== (cF = null !== (IF = null !== (KF = FF.getAttribute("data-pad-key")) && void 0 !== KF ? KF : FF.getAttribute("href")) && void 0 !== IF ? IF : null === (sF = FF.querySelector("a[href]")) || void 0 === sF ? void 0 : sF.getAttribute("href")) && void 0 !== cF ? cF : null
      }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);