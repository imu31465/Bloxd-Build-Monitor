export const id = 180;
export const ids = [180];
export const modules = {
  10415: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => tF
    });
    var HF = pF(20),
      oF = pF(1314),
      vF = pF(6274),
      WF = pF(1429);

    function tF(FF) {
      let {
        note: jF
      } = FF;
      const {
        t: pF
      } = (0, oF.C)(), {
        clientEscMenuOptions: tF
      } = (0, HF.p)(["clientEscMenuOptions"]);
      return (0, WF.jsx)(vF.e, {
        label: pF("touchSettings:actionButtons"),
        checked: tF.touchActionButtons,
        onClick: FF => {
          HF.e.setClientEscMenuOptions({
            touchActionButtons: FF
          })
        },
        circleInfoText: pF("touchSettings:actionButtonsInfo"),
        note: jF
      })
    }
  },
  10402: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => Ap,
      c: () => Bp
    });
    var HF = pF(1314),
      oF = pF(51),
      vF = pF(2273),
      WF = pF(2281),
      tF = pF(1233),
      KF = pF.n(tF),
      zF = pF(1665),
      CF = pF(20),
      qF = pF(84),
      gF = pF(101),
      iF = pF(6274),
      lF = pF(3549),
      sF = pF(271),
      ZF = pF(2283),
      yF = pF(2285),
      JF = pF(10408),
      RF = pF(10415),
      DF = pF(344),
      hF = pF(1429);
    const bF = {
      floating: "settingsMenu:joystickFloating",
      fixed_shown: "settingsMenu:joystickFixed",
      fixed_hidden: "settingsMenu:joystickHidden"
    };
    var OF = pF(1692),
      YF = pF(10424),
      XF = pF(3601),
      QF = pF(3677);
    var mF = pF(10432);
    var IF = pF(1571),
      MF = pF(10441),
      TF = pF(1625),
      LF = pF(1550),
      xF = pF(10445);

    function fF(FF) {
      let {
        className: jF,
        keepPlace: pF
      } = FF;
      return pF ? (0, hF.jsx)("div", {
        className: KF()(jF, "Placeholder")
      }) : null
    }

    function aF(FF) {
      let {
        id: jF,
        elements: pF,
        actionButtons: oF,
        keyNames: vF,
        className: WF,
        keepPlace: tF,
        onHidden: KF
      } = FF;
      const {
        t: CF
      } = (0, HF.C)();
      if (!xF.i[jF].hide) return (0, hF.jsx)(fF, {
        className: WF,
        keepPlace: tF
      });
      const qF = (0, XF.u)(pF, jF);
      return (0, hF.jsx)(zF.O, {
        className: WF,
        ariaLabel: CF(qF ? "hudLayout:showElement" : "hudLayout:hideElement", {
          name: (0, xF.A)(jF, oF, CF, vF)
        }),
        pressed: !qF,
        onClick: () => {
          KF(jF, !qF)
        },
        children: (0, hF.jsx)(LF.e, {
          name: qF ? "eye-slash" : "eye"
        })
      })
    }

    function VF(FF) {
      let {
        id: jF,
        elements: pF,
        actionButtons: oF,
        keyNames: vF,
        className: WF,
        keepPlace: tF,
        onlyWhenMoved: KF,
        locked: CF,
        onReset: qF
      } = FF;
      const {
        t: gF
      } = (0, HF.C)(), iF = xF.i[jF], lF = (0, XF.I)(pF[jF]);
      return !iF.move && !iF.scale || KF && lF ? (0, hF.jsx)(fF, {
        className: WF,
        keepPlace: tF
      }) : (0, hF.jsx)(zF.O, {
        className: WF,
        disabled: lF || CF,
        ariaLabel: gF("hudLayout:resetElement", {
          name: (0, xF.A)(jF, oF, gF, vF)
        }),
        analyticsClick: {
          id: "hud_layout.reset_element",
          value: jF
        },
        onClick: FF => {
          KF && BF(FF.currentTarget), qF(jF)
        },
        children: (0, hF.jsx)(LF.e, {
          name: "rotate-left"
        })
      })
    }

    function EF(FF) {
      let {
        id: jF,
        actionButtons: pF,
        keyNames: oF,
        className: vF,
        keepPlace: WF,
        locked: tF,
        lockable: KF,
        onLocked: CF
      } = FF;
      const {
        t: qF
      } = (0, HF.C)();
      return KF || tF ? (0, hF.jsx)(zF.O, {
        className: vF,
        ariaLabel: qF(tF ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
          name: (0, xF.A)(jF, pF, qF, oF)
        }),
        pressed: tF,
        active: tF,
        analyticsClick: {
          id: "hud_layout.edit",
          value: `${tF?"unlock":"lock"}:${jF}`
        },
        onClick: () => {
          CF(jF, !tF)
        },
        children: (0, hF.jsx)(LF.e, {
          name: tF ? "lock" : "lock-open"
        })
      }) : (0, hF.jsx)(fF, {
        className: vF,
        keepPlace: WF
      })
    }

    function dF(FF) {
      let {
        className: jF,
        open: pF,
        name: oF,
        onToggle: vF
      } = FF;
      const {
        t: WF
      } = (0, HF.C)();
      return (0, hF.jsx)(zF.O, {
        className: jF,
        ariaLabel: WF(pF ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
          name: oF
        }),
        pressed: pF,
        analyticsClick: {
          id: "hud_layout.children",
          value: pF ? "close" : "open"
        },
        onClick: () => {
          vF(!pF)
        },
        children: (0, hF.jsx)(LF.e, {
          name: pF ? "angle-up" : "angle-down"
        })
      })
    }

    function nF(FF, jF) {
      var pF;
      FF.contains(document.activeElement) && jF.focus({
        preventScroll: !0
      }), null === (pF = (0, TF.f)()) || void 0 === pF || pF.handOverPadFocus(FF, jF)
    }

    function BF(FF) {
      const jF = FF.closest("[data-hud-row]"),
        pF = null === jF || void 0 === jF ? void 0 : jF.querySelector(".HudElementRowName");
      return !(!jF || !pF) && (nF(jF, pF), !0)
    }
    const AF = "button:not(:disabled), [role=button]:not([aria-disabled='true'])";

    function UF(FF, jF) {
      return "joystick" === FF && !jF
    }

    function eF() {
      const {
        t: FF
      } = (0, HF.C)();
      return (0, hF.jsx)(zF.O, {
        className: "HudFixJoystickButton",
        analyticsClick: {
          id: "hud_layout.fix_joystick"
        },
        onClick: FF => {
          const jF = FF.currentTarget;
          if (!BF(jF)) {
            const FF = function(FF) {
              var jF, pF;
              const HF = [FF.previousElementSibling, FF.nextElementSibling].find((FF => FF instanceof HTMLElement && FF.matches(AF)));
              return null !== (jF = null !== HF && void 0 !== HF ? HF : null === (pF = FF.closest(".HudLayoutSidePanel, .HudFullScreenToolbar")) || void 0 === pF ? void 0 : pF.querySelector(`:is(${AF}):not(.HudFixJoystickButton)`)) && void 0 !== jF ? jF : null
            }(jF);
            FF && nF(jF, FF)
          }
          CF.e.setClientEscMenuOptions({
            joystickMode: "fixed_shown"
          })
        },
        children: FF("hudLayout:fixJoystick")
      })
    }
    var GF = pF(68),
      SF = pF(1416),
      wF = pF(4608),
      cF = pF(4049),
      uF = pF(10451),
      rF = pF(10453),
      kF = pF(3661),
      PF = pF(3681),
      NF = pF(4678),
      Fj = pF(362),
      jj = pF(10459);
    const pj = FF => ({
      [xF.h]: FF
    });

    function Hj(FF) {
      let {
        id: jF,
        slot: pF,
        icon: HF,
        label: vF,
        hidden: WF,
        className: tF,
        face: zF
      } = FF;
      const CF = (0, oF.useRef)(null);
      return (0, oF.useLayoutEffect)((() => {
        zF && CF.current && (0, jj.o)(CF.current, zF)
      }), [zF]), (0, hF.jsxs)("div", {
        className: KF()("TouchKeyHit", `TouchSlot${pF}`, tF, {
          HudPreviewGhost: WF.has(jF)
        }),
        ...pj(jF),
        children: [zF && (0, hF.jsx)("div", {
          ref: CF,
          className: KF()("TouchKey", {
            Labelled: zF.classList.contains("Labelled")
          })
        }), !zF && (0, hF.jsxs)("div", {
          className: KF()("TouchKey", {
            Labelled: void 0 !== vF
          }),
          children: [HF && (0, hF.jsx)(LF.e, {
            name: HF
          }), void 0 !== vF && (0, hF.jsx)("span", {
            className: "TouchKeyLabel",
            children: vF
          })]
        })]
      })
    }

    function oj(FF) {
      let {
        item: jF,
        selected: pF
      } = FF;
      const HF = (0, oF.useRef)(null);
      return (0, oF.useLayoutEffect)((() => {
        HF.current && (0, jj.o)(HF.current, jF)
      }), [jF]), (0, hF.jsx)("div", {
        ref: HF,
        className: KF()("InvenItem", {
          Selected: pF
        })
      })
    }
    const vj = {
        emotes: "face-smile",
        perspective: "video",
        scoreboard: "list",
        tasks: "bars",
        cosmetics: "shirt",
        invite: "user-plus",
        settings: "gear"
      },
      Wj = FF => void 0 === FF ? {} : {
        style: {
          "--parked": FF
        }
      };

    function tj(FF) {
      let {
        id: jF,
        hidden: pF,
        parked: HF,
        unslotted: oF = !1
      } = FF;
      return (0, hF.jsx)("div", {
        className: KF()("TopRightIcon", PF.j[jF], {
          HudPreviewGhost: pF.has(jF),
          [kF.b]: void 0 !== HF,
          [kF.f]: oF
        }),
        ...Wj(HF),
        children: (0, hF.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          ...pj(jF),
          children: (0, hF.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, hF.jsx)(LF.e, {
              name: vj[jF]
            })
          })
        })
      })
    }

    function Kj(FF) {
      let {
        portraitPhone: jF,
        icons: pF,
        pinnedIcons: HF,
        hidden: vF,
        moved: WF,
        trayState: tF
      } = FF;
      const zF = jF ? (0, kF.J)(pF) : [],
        CF = pF.filter((FF => "settings" === FF)),
        qF = pF.filter((FF => "settings" !== FF && !zF.includes(FF))).reverse(),
        gF = zF.length > 0 && "gone" === tF,
        iF = [...CF, ...gF ? ["tray"] : [], ...qF].filter((FF => "tray" === FF || vF.has(FF) && !WF.has(FF))),
        lF = FF => {
          const jF = iF.indexOf(FF);
          return jF < 0 ? void 0 : jF
        },
        sF = (FF, jF) => (0, hF.jsx)(tj, {
          id: FF,
          hidden: vF,
          parked: jF ? lF(FF) : void 0,
          unslotted: jF && vF.has(FF) && WF.has(FF)
        }, FF);
      return (0, hF.jsxs)("div", {
        className: KF()("TopRightIcons TouchInGame", {
          Column: jF
        }),
        children: [CF.map((FF => sF(FF, !0))), zF.length > 0 && (0, hF.jsxs)("div", {
          className: KF()("TopRightIcon TopRightTrayToggle Open", {
            [kF.b]: gF
          }),
          ...Wj(lF("tray")),
          children: [(0, hF.jsx)("div", {
            className: KF()("UiItemIcon SmallTextBold", {
              HudPreviewGhost: "filled" !== tF
            }),
            children: (0, hF.jsx)("div", {
              className: "ScaleOnHover",
              children: (0, hF.jsx)(LF.e, {
                name: "ellipsis"
              })
            })
          }), (0, hF.jsx)("div", {
            className: "TopRightTray",
            children: zF.map((FF => sF(FF, !1)))
          })]
        }), qF.map((FF => (0, hF.jsxs)(oF.Fragment, {
          children: ["perspective" === FF && null !== HF.rightOfCamera && (0, hF.jsx)(zj, {
            icon: HF.rightOfCamera
          }), sF(FF, !0)]
        }, FF))), null !== HF.leftEnd && (0, hF.jsx)(zj, {
          icon: HF.leftEnd
        })]
      })
    }

    function zj(FF) {
      let {
        icon: jF
      } = FF;
      return (0, hF.jsx)("div", {
        className: "TopRightIcon",
        children: (0, hF.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          children: (0, hF.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, hF.jsx)(LF.e, {
              name: jF
            })
          })
        })
      })
    }

    function Cj(FF) {
      let {
        next: jF,
        hidden: pF
      } = FF;
      return (0, hF.jsx)("div", {
        className: KF()("HotBarArrow", jF ? "Next" : "Previous", {
          HudPreviewGhost: pF
        }),
        ...pj("arrows"),
        children: (0, hF.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          children: (0, hF.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, hF.jsx)(LF.e, {
              name: jF ? "caret-right" : "caret-left"
            })
          })
        })
      })
    }

    function qj() {
      return (0, hF.jsx)("div", {
        className: "SocialBarContainer",
        children: (0, hF.jsx)("div", {
          className: "SocialBarOuter",
          children: (0, hF.jsx)("div", {
            className: "SocialBar",
            children: (0, hF.jsx)("div", {
              className: "CondensedSocialBarInner",
              children: (0, hF.jsx)("div", {
                className: "CondensedSectionsContainer",
                children: (0, hF.jsxs)("div", {
                  className: "CondensedSections",
                  children: [(0, hF.jsxs)("div", {
                    className: "CondensedSection CondensedSectionFriendRequests",
                    children: [(0, hF.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, hF.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, hF.jsx)(LF.e, {
                        name: "user-clock"
                      })
                    })]
                  }), (0, hF.jsx)("div", {
                    className: "SocialBarDividerContainer",
                    children: (0, hF.jsx)("div", {
                      className: "SocialBarDivider"
                    })
                  }), (0, hF.jsxs)("div", {
                    className: "CondensedSection CondensedSectionOnlineFriends",
                    children: [(0, hF.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, hF.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, hF.jsx)(LF.e, {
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
    const gj = [{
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

    function ij(FF) {
      let {
        ghost: jF
      } = FF;
      const {
        t: pF
      } = (0, HF.C)();
      return (0, hF.jsx)("div", {
        className: KF()("EffectInfosWrapper", {
          HudPreviewGhost: jF
        }),
        ...pj("effects"),
        children: gj.map((FF => {
          let {
            icon: jF,
            labelKey: HF,
            level: oF,
            leftMs: vF
          } = FF;
          return (0, hF.jsxs)("div", {
            className: "EffectInfo",
            children: [(0, hF.jsx)("span", {
              className: "EffectInfoIcon HudPreviewEffectIcon",
              children: (0, hF.jsx)(LF.e, {
                name: jF
              })
            }), (0, hF.jsxs)("div", {
              className: KF()("EffectInfoRightSide", {
                Untimed: null === vF
              }),
              children: [(0, hF.jsxs)("div", {
                className: "EffectInfoNameWrapper",
                children: [(0, hF.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: pF(HF)
                }), oF > 1 && (0, hF.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: (0, Fj.O)(oF)
                })]
              }), null !== vF && (0, hF.jsx)("div", {
                className: "EffectInfoDuration SmallTextLight",
                children: (0, Fj.kb)(vF)
              })]
            })]
          }, HF)
        }))
      })
    }
    const lj = {
        J: "JumpKey",
        C: "CrouchKey"
      },
      sj = {
        P: {
          icon: "crosshairs",
          labelKey: "touchKeys:scope"
        },
        X: {
          icon: "feather-pointed",
          labelKey: "touchKeys:fly"
        }
      },
      Zj = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      yj = {
        0: "swords",
        1: "hammer",
        2: "cube",
        3: "cubes",
        5: "cookie"
      };

    function Jj(FF) {
      let {
        presence: jF,
        portraitPhone: pF,
        hidden: oF,
        actionButtons: vF,
        joystickFixed: WF,
        keysAbove: tF,
        auraBar: zF,
        trayState: CF,
        moved: gF
      } = FF;
      const {
        t: iF
      } = (0, HF.C)(), {
        faces: lF,
        items: sF
      } = jF, ZF = FF => ({
        HudPreviewGhost: (0, xF.K)(FF).some((FF => oF.has(FF)))
      });
      return (0, hF.jsxs)("div", {
        className: "InGameUi HudPreviewInGameUi",
        children: [(0, hF.jsx)("div", {
          className: "InGameHeaderContainer Touchscreen",
          children: (0, hF.jsxs)("div", {
            className: "InGameHeader",
            children: [(0, hF.jsx)("div", {
              className: "InGameHeaderLogo",
              children: "bloxd.io"
            }), (0, hF.jsx)("div", {
              className: "InGameHeaderSpacer"
            }), (0, hF.jsx)("div", {
              className: "InGameHeaderGameName",
              children: iF("hudLayout:previewGameName")
            })]
          })
        }), (0, hF.jsx)("div", {
          className: "TopLeftElements",
          children: (0, hF.jsx)("div", {
            className: "InGameHeaderAndChat",
            children: (0, hF.jsxs)("div", {
              className: "Chat",
              children: [(0, hF.jsx)("div", {
                className: "ChatMessages HideScrollbar",
                children: [iF("hudLayout:previewChatLine"), iF("hudLayout:previewChatJoined", {
                  name: "Arthur"
                }), iF("hudLayout:previewChatJoined", {
                  name: "Alex"
                })].map((FF => (0, hF.jsx)("div", {
                  className: "MessageWrapper",
                  children: (0, hF.jsx)("div", {
                    className: "TextFromServer",
                    children: (0, hF.jsx)("div", {
                      className: "IndividualText",
                      children: FF
                    })
                  })
                }, FF)))
              }), (0, hF.jsxs)("div", {
                className: "ChatIcons",
                children: [(0, hF.jsx)("button", {
                  type: "button",
                  tabIndex: -1,
                  className: KF()("ChatIconWrapper SmallTextLight", ZF("chat")),
                  ...pj("chat"),
                  children: (0, hF.jsx)(LF.e, {
                    name: "comment-dots",
                    className: "ChatIcon"
                  })
                }), (0, hF.jsx)("div", {
                  className: "QuickChat",
                  children: (0, hF.jsx)("button", {
                    type: "button",
                    tabIndex: -1,
                    className: KF()("QuickChatIconWrapper SmallTextLight", ZF("quickChat")),
                    ...pj("quickChat"),
                    children: (0, hF.jsx)(LF.e, {
                      name: "comment-smile",
                      className: "QuickChatIcon"
                    })
                  })
                })]
              })]
            })
          })
        }), (0, hF.jsx)("div", {
          className: "RightElements RightElementsTouchscreen",
          children: (0, hF.jsxs)("div", {
            className: "TopRightElements",
            children: [(0, hF.jsx)("div", {
              className: "TopRightElementsLeft",
              children: (0, hF.jsx)("div", {
                className: "TopRightIconsContainer",
                ...pj("menu"),
                children: (0, hF.jsx)(Kj, {
                  portraitPhone: pF,
                  icons: jF.rowIcons,
                  pinnedIcons: jF.pinnedIcons,
                  hidden: oF,
                  trayState: CF,
                  moved: gF
                })
              })
            }), qF.featureFlags.useSocialFeatures && (0, hF.jsx)("div", {
              className: "TopRightElementsRight",
              children: (0, hF.jsx)(qj, {})
            })]
          })
        }), (0, hF.jsx)("div", {
          className: "HudPreviewCrosshair"
        }), (0, hF.jsx)("div", {
          className: "TouchInteractHit HudPreviewInteract",
          children: (0, hF.jsxs)("div", {
            className: "TouchInteractKey",
            ...pj("interact"),
            children: [(0, hF.jsx)("div", {
              className: "TouchInteractIcon",
              children: (0, hF.jsx)(LF.e, {
                name: "hand-back-point-up"
              })
            }), (0, hF.jsx)("div", {
              children: iF("hudLayout:previewInteract")
            })]
          })
        }), (0, hF.jsx)("div", {
          className: "BottomCentre",
          children: (0, hF.jsxs)("div", {
            className: "BottomElements",
            children: [(0, hF.jsx)("div", {
              className: "BottomLeftElements Touch",
              children: (0, hF.jsx)(ij, {
                ghost: oF.has("effects")
              })
            }), (0, hF.jsxs)("div", {
              className: "BottomMiddleElements",
              children: [(0, hF.jsx)("div", {
                className: "BottomScreenStatBarList",
                ...pj("hotbar"),
                children: (0, hF.jsx)("div", {
                  className: "BottomScreenStatBarWrapper",
                  children: (0, hF.jsxs)("div", {
                    className: "BottomScreenStatBarBackground",
                    children: [(0, hF.jsx)("div", {
                      className: "BottomScreenStatBar HealthBar",
                      style: {
                        transform: "scaleX(0.8)",
                        transformOrigin: "left center"
                      }
                    }), (0, hF.jsxs)("div", {
                      className: "BottomScreenStatBarText SmallTextBold",
                      children: [(0, hF.jsx)(LF.e, {
                        name: "heart"
                      }), " 80/100"]
                    })]
                  })
                })
              }), zF && (0, hF.jsxs)("div", {
                className: "AuraBarWrapper",
                children: [(0, hF.jsxs)("div", {
                  className: "AuraBarLabel SmallTextBold",
                  children: [(0, hF.jsx)("img", {
                    className: "AuraBarLabelImage",
                    src: (0, NF.g)("glint"),
                    alt: ""
                  }), (0, hF.jsx)("div", {
                    className: "AuraBarLabelText",
                    children: "0"
                  })]
                }), (0, hF.jsx)("div", {
                  className: "AuraBar",
                  children: (0, hF.jsx)("div", {
                    className: "AuraBarBackground",
                    style: {
                      width: "40%"
                    }
                  })
                })]
              }), (0, hF.jsx)("div", {
                className: "HotBarRow",
                children: (0, hF.jsx)("div", {
                  className: KF()("HotBarContainer Touch", {
                    KeysAbove: tF
                  }),
                  children: (0, hF.jsxs)("div", {
                    className: "HotBar",
                    ...pj("hotbar"),
                    children: [(0, hF.jsxs)("div", {
                      className: KF()("TouchInventoryKeys", {
                        NoAuraBar: !zF
                      }),
                      children: [(0, hF.jsx)("div", {
                        className: KF()("TouchInventoryKey ShopKey", ZF("shop"), {
                          Hidden: !jF.shop
                        }),
                        ...pj("shop"),
                        children: (0, hF.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, hF.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, hF.jsx)(LF.e, {
                              name: "cart-shopping"
                            })
                          })
                        })
                      }), (0, hF.jsx)("div", {
                        className: KF()("TouchInventoryKey BagKey", ZF("bag"), {
                          Hidden: !jF.bag
                        }),
                        ...pj("bag"),
                        children: (0, hF.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, hF.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, hF.jsx)(LF.e, {
                              name: "backpack"
                            })
                          })
                        })
                      })]
                    }), (0, hF.jsx)(Cj, {
                      next: !1,
                      hidden: oF.has("arrows")
                    }), (0, hF.jsxs)("div", {
                      className: "HotBarGameItemsContainer",
                      children: [null !== sF && sF.map(((FF, jF) => (0, hF.jsx)(oj, {
                        item: FF,
                        selected: FF.classList.contains("Selected")
                      }, jF))), null === sF && Zj.map((FF => {
                        const jF = yj[FF];
                        return (0, hF.jsx)("div", {
                          className: KF()("InvenItem", {
                            Selected: 0 === FF
                          }),
                          children: jF && (0, hF.jsx)("div", {
                            className: "HudPreviewItem",
                            children: (0, hF.jsx)(LF.e, {
                              name: jF
                            })
                          })
                        }, FF)
                      }))]
                    }), (0, hF.jsx)(Cj, {
                      next: !0,
                      hidden: oF.has("arrows")
                    })]
                  })
                })
              })]
            }), (0, hF.jsx)("div", {
              className: "BottomRightElements",
              children: (0, hF.jsxs)("div", {
                className: "TouchComponentsButtons",
                children: [null !== lF && jj.k.map((FF => {
                  const jF = lF[FF];
                  return jF && (0, hF.jsx)(Hj, {
                    id: jj.h[FF],
                    slot: FF,
                    face: jF,
                    className: lj[FF],
                    hidden: oF
                  }, FF)
                })), (0, jj.u)(jF, vF).map((FF => (0, hF.jsx)(Hj, {
                  id: jj.h[FF],
                  slot: FF,
                  icon: sj[FF].icon,
                  label: iF(sj[FF].labelKey),
                  className: "HudPreviewContextSlot",
                  hidden: oF
                }, FF))), null === lF && (0, hF.jsxs)(hF.Fragment, {
                  children: [(0, hF.jsx)(Hj, {
                    id: "jump",
                    slot: "J",
                    icon: "arrow-up-from-line",
                    className: "JumpKey",
                    hidden: oF
                  }), (0, hF.jsx)(Hj, {
                    id: "crouch",
                    slot: "C",
                    icon: "arrow-down-to-line",
                    className: "CrouchKey",
                    hidden: oF
                  }), vF && (0, hF.jsxs)(hF.Fragment, {
                    children: [(0, hF.jsx)(Hj, {
                      id: "attack",
                      slot: "A",
                      icon: "swords",
                      hidden: oF
                    }), (0, hF.jsx)(Hj, {
                      id: "use",
                      slot: "U",
                      icon: "hand-back-point-up",
                      hidden: oF
                    })]
                  }), (0, jj.m)(vF).map((FF => (0, hF.jsx)(Hj, {
                    id: jj.h[FF],
                    slot: FF,
                    icon: sj[FF].icon,
                    label: iF(sj[FF].labelKey),
                    hidden: oF
                  }, FF))), (0, hF.jsx)(Hj, {
                    id: "game",
                    slot: "G",
                    icon: "bolt",
                    hidden: oF
                  }), (0, hF.jsx)(Hj, {
                    id: "zoom",
                    slot: "Z",
                    icon: "magnifying-glass-plus",
                    hidden: oF
                  }), (0, hF.jsx)(Hj, {
                    id: "drop",
                    slot: "D",
                    icon: "hand-holding-box",
                    hidden: oF
                  })]
                })]
              })
            })]
          })
        }), (0, hF.jsxs)("div", {
          className: "TouchMovementWrapper",
          children: [(0, hF.jsx)("div", {
            className: "JoystickZone HudPreviewJoystickZone",
            children: (0, hF.jsxs)("div", {
              className: KF()("Joystick Resting HudPreviewJoystick", {
                Floating: !WF
              }),
              ...pj("joystick"),
              children: [(0, hF.jsx)("div", {
                className: "JoystickBase"
              }), (0, hF.jsx)("div", {
                className: "JoystickKnob"
              })]
            })
          }), jF.sprint && (0, hF.jsx)("div", {
            className: KF()("TouchSprintHit", ZF("sprint"), {
              AtHome: !WF
            }),
            ...pj("sprint"),
            children: (0, hF.jsx)("div", {
              className: "TouchKey TouchSprintKey Lit",
              children: (0, hF.jsx)(LF.e, {
                name: "person-running"
              })
            })
          })]
        })]
      })
    }

    function Rj() {
      const [FF, jF] = (0, oF.useState)({}), pF = (0, oF.useCallback)((FF => {
        jF((jF => [...new Set([...Object.keys(jF), ...Object.keys(FF)])].every((pF => jF[pF] === FF[pF])) ? jF : FF))
      }), []);
      return [FF, pF]
    }
    const Dj = .05;

    function hj(FF) {
      var jF;
      let {
        selected: pF,
        layout: oF,
        actionButtons: vF,
        keyNames: WF,
        overlaps: tF,
        scaleCaps: CF,
        joystickFixed: qF,
        onScale: gF,
        onHidden: iF,
        onReset: lF,
        locked: sF,
        lockable: ZF,
        onLocked: yF,
        extra: JF
      } = FF;
      const {
        t: RF
      } = (0, HF.C)(), DF = pF ? xF.i[pF] : null, bF = null !== pF && sF.has(pF), OF = pF ? (0, XF.D)(oF.hudElements, pF)[2] : 1, YF = null !== (jF = pF && CF[pF]) && void 0 !== jF ? jF : XF.i, QF = FF => {
        pF && gF(pF, Math.min(YF, Math.round(100 * (OF + .1 * FF)) / 100))
      };
      return (0, hF.jsxs)(hF.Fragment, {
        children: [(0, hF.jsxs)("div", {
          className: KF()("HudQuickName SmallTextBold", {
            Overlap: tF.length > 0
          }),
          children: [tF.length > 0 && (0, hF.jsx)(LF.e, {
            name: "triangle-exclamation"
          }), DF ? (0, xF.A)(DF.id, vF, RF, WF) : RF("hudLayout:fullScreenHint"), tF.length > 0 && (0, hF.jsx)("span", {
            className: "HudQuickOverlap",
            children: RF("hudLayout:overlapsShort", {
              names: (0, xF.y)(tF, vF, RF, WF)
            })
          })]
        }), (null === DF || void 0 === DF ? void 0 : DF.scale) && (0, hF.jsxs)("div", {
          className: "HudQuickSize",
          children: [(0, hF.jsx)(zF.O, {
            disabled: bF || OF <= XF.l,
            ariaLabel: RF("hudLayout:smaller"),
            onClick: () => {
              QF(-1)
            },
            children: (0, hF.jsx)(LF.e, {
              name: "minus"
            })
          }), (0, hF.jsx)("span", {
            className: "HudQuickSizeValue",
            children: `${Math.round(100*OF)}%`
          }), (0, hF.jsx)(zF.O, {
            disabled: bF || OF >= YF,
            ariaLabel: RF("hudLayout:larger"),
            onClick: () => {
              QF(1)
            },
            children: (0, hF.jsx)(LF.e, {
              name: "plus"
            })
          })]
        }), (DF || JF) && (0, hF.jsxs)("div", {
          className: "HudQuickActions",
          children: [DF && (0, hF.jsxs)(hF.Fragment, {
            children: [(0, hF.jsx)(EF, {
              id: DF.id,
              actionButtons: vF,
              keyNames: WF,
              locked: bF,
              lockable: ZF(DF.id),
              onLocked: yF
            }), (0, hF.jsx)(aF, {
              id: DF.id,
              elements: oF.hudElements,
              actionButtons: vF,
              keyNames: WF,
              onHidden: iF
            }), (0, hF.jsx)(VF, {
              id: DF.id,
              elements: oF.hudElements,
              actionButtons: vF,
              keyNames: WF,
              locked: bF,
              onReset: lF
            }), UF(DF.id, qF) && (0, hF.jsx)(eF, {})]
          }), JF]
        })]
      })
    }
    var bj = pF(1239),
      Oj = pF(5545);
    const Yj = "HudPreviewDoc",
      Xj = {
        hotbar: "TouchHotbar",
        keysAbove: "TouchHotbarKeysAbove",
        hasShop: "TouchHotbarHasShop",
        hasBag: "TouchHotbarHasBag"
      },
      Qj = new Set([Yj, ...Object.values(Xj)]),
      mj = new Set(XF.x.map(PF.x)),
      Ij = new Set(PF.d),
      Mj = 'style, link[rel="stylesheet"]';

    function Tj(FF, jF, pF, HF) {
      const oF = new Map,
        vF = new Set,
        WF = new URL(FF.baseURI).origin,
        tF = jF => {
          var pF;
          if ("LINK" !== jF.nodeName) return !0;
          const HF = null === (pF = jF.getAttribute("href")) || void 0 === pF ? void 0 : pF.trim();
          if (!HF) return !1;
          try {
            return new URL(HF, FF.baseURI).origin === WF
          } catch {
            return !1
          }
        };
      let KF = null;
      const zF = () => {
          KF !== (0 === vF.size) && (KF = 0 === vF.size, null === HF || void 0 === HF || HF(KF))
        },
        CF = FF => {
          const jF = FF.cloneNode(!0);
          if ("LINK" === jF.tagName) {
            vF.add(jF);
            const FF = () => {
              vF.delete(jF), zF()
            };
            jF.addEventListener("load", FF), jF.addEventListener("error", FF), pF && jF.addEventListener("load", pF)
          }
          return jF
        },
        qF = () => {
          const HF = function(FF) {
              const jF = [...FF.body.children].filter((FF => FF.matches(Mj)));
              return [...FF.head.querySelectorAll(Mj), ...jF]
            }(FF).filter(tF),
            WF = new Set(HF);
          for (const [FF, jF] of oF) WF.has(FF) || (jF.remove(), oF.delete(FF), vF.delete(jF));
          let KF = null;
          for (let FF = HF.length - 1; FF >= 0; FF--) {
            const vF = HF[FF];
            let WF = oF.get(vF);
            WF ? "STYLE" === vF.tagName && WF.textContent !== vF.textContent && (WF.textContent = vF.textContent, null === pF || void 0 === pF || pF()) : (WF = CF(vF), oF.set(vF, WF), jF.head.insertBefore(WF, KF)), KF = WF
          }
          zF()
        };
      qF();
      const gF = new MutationObserver(qF);
      return gF.observe(FF.head, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), gF.observe(FF.body, {
        childList: !0
      }), () => {
        gF.disconnect()
      }
    }

    function Lj(FF, jF, pF) {
      let {
        keysAbove: HF
      } = pF;
      const oF = [...FF.documentElement.classList].filter((FF => !Qj.has(FF) && !Ij.has(FF))),
        vF = [...jF.documentElement.classList].filter((FF => Ij.has(FF))),
        WF = [Yj, Xj.hotbar, Xj.hasShop, Xj.hasBag];
      HF && WF.push(Xj.keysAbove), jF.documentElement.className = [...oF, ...WF, ...vF].join(" ")
    }
    const xj = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"];

    function fj(FF, jF, pF, HF, oF) {
      const vF = (0, XF.B)(pF, HF, "joystick"),
        WF = (0, PF.A)((0, PF.L)(pF, HF, oF), HF),
        tF = WF.classes.filter((FF => !mj.has(FF))),
        KF = jF.documentElement,
        zF = pF.hudLayouts[HF].hudSafe,
        CF = (0, PF.F)(zF, window.innerWidth, window.innerHeight, aj(), zF ? (0, PF.M)(jF) : 0);
      (0, PF.O)({
        ...WF,
        classes: tF
      }, {
        vars: KF,
        safe: KF,
        classes: KF
      }), KF.style.setProperty("--preview-joystick-shift-left", `${CF[3]}px`), KF.style.setProperty("--preview-joystick-shift-bottom", `${CF[2]}px`), KF.style.setProperty("--preview-joystick-scale", String(vF[2])), (0, Oj.f)(KF, jF, pF, HF);
      for (const qF of xj) KF.style.setProperty(qF, FF.documentElement.style.getPropertyValue(qF) || "0px")
    }

    function aj() {
      return (0, PF.K)(CF.e.get("notchSize"), window.innerWidth, window.innerHeight)
    }

    function Vj(FF) {
      return (0, PF.s)(aj(), (0, PF.M)(FF))
    }

    function Ej(FF, jF, pF) {
      const HF = FF.documentElement.style,
        oF = (0, PF.I)(jF),
        vF = HF.getPropertyValue(oF);
      try {
        return pF((FF => {
          HF.setProperty(oF, String(FF))
        }))
      } finally {
        "" === vF ? HF.removeProperty(oF) : HF.setProperty(oF, vF)
      }
    }

    function dj(FF, jF) {
      const [pF, HF] = Ej(FF, "hotbar", (jF => {
        const pF = pF => {
          var HF, oF;
          return jF(pF), null !== (HF = null === (oF = FF.querySelector(".HotBarGameItemsContainer")) || void 0 === oF ? void 0 : oF.getBoundingClientRect().width) && void 0 !== HF ? HF : 0
        };
        return [pF(1), pF(XF.i)]
      }));
      return pF <= 0 ? XF.i : Math.min(XF.i, Math.max(1, Math.floor(HF / pF / jF + 1e-6) * jF))
    }
    const nj = 3,
      Bj = .5,
      Aj = FF => FF.right - FF.left;
    const Uj = (FF, jF) => Math.abs((0, uF.c)(FF).x - (0, uF.c)(jF).x) + Math.abs((0, uF.c)(FF).y - (0, uF.c)(jF).y) + Math.abs(Aj(FF) - Aj(jF));

    function ej(FF, jF, pF, HF, oF) {
      let {
        canKeep: vF = () => !0,
        passes: WF = nj,
        before: tF
      } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
      const KF = jF.hudLayouts[pF].hudLocked.filter(vF);
      if (0 === KF.length) return jF;
      const zF = [...xF.e].filter((HF => !KF.includes(HF) && (0, XF.B)(FF, pF, HF).join() === (0, XF.B)(jF, pF, HF).join())),
        CF = FF => {
          const jF = (0, uF.I)(zF.flatMap((jF => FF[jF] ? [FF[jF]] : [])));
          return {
            ...FF,
            cluster: null !== jF && void 0 !== jF ? jF : void 0
          }
        };
      let qF = null;
      const gF = FF => {
          qF = FF;
          const jF = oF(FF);
          return jF && {
            ...jF,
            boxes: CF(jF.boxes)
          }
        },
        iF = tF ? {
          ...tF,
          boxes: CF(tF.boxes)
        } : gF(FF),
        lF = iF && gF(jF);
      if (!iF || !lF) return jF;
      const sF = iF.boxes;
      let ZF = lF.boxes;
      const yF = iF.keysAbove !== lF.keysAbove,
        JF = yF || Boolean(iF.shopAlone) !== Boolean(lF.shopAlone),
        RF = new Set(KF.filter((FF => !(0, xF.D)(FF) || !("bag" === FF ? yF : JF))));
      let DF = jF;
      for (let OF = 0; OF < WF && RF.size > 0; OF++) {
        var hF, bF;
        const FF = new Map;
        for (const jF of RF) {
          const oF = sF[jF],
            vF = ZF[jF],
            WF = oF && vF ? Gj(jF, (0, XF.B)(DF, pF, jF), oF, vF, HF) : null;
          WF ? FF.set(jF, WF) : RF.delete(jF)
        }
        if (0 === FF.size) break;
        let oF = DF;
        for (const [jF, HF] of FF) oF = (0, XF.eb)(oF, pF, jF, HF);
        const vF = null === (hF = gF(oF)) || void 0 === hF ? void 0 : hF.boxes;
        if (!vF) return jF;
        let WF = DF;
        for (const [jF, HF] of FF) {
          const FF = vF[jF];
          FF && Uj(sF[jF], FF) < Uj(sF[jF], ZF[jF]) - Bj ? WF = (0, XF.eb)(WF, pF, jF, HF) : RF.delete(jF)
        }
        if (WF === DF) break;
        const tF = [...FF.keys()].every((FF => RF.has(FF)));
        DF = tF ? oF : WF;
        const KF = tF ? vF : null === (bF = gF(DF)) || void 0 === bF ? void 0 : bF.boxes;
        if (!KF) return jF;
        ZF = KF
      }
      return qF !== DF && oF(DF), DF
    }

    function Gj(FF, jF, pF, HF, oF) {
      let [vF, WF, tF] = jF;
      const KF = XF.w[FF],
        zF = {};
      KF.scale && Aj(HF) > 0 && Math.abs(Aj(pF) - Aj(HF)) > Bj && (zF.scale = Math.max(XF.l, Math.min(XF.i, tF * Aj(pF) / Aj(HF))));
      const CF = (0, uF.c)(pF).x - (0, uF.c)(HF).x,
        qF = (0, uF.c)(pF).y - (0, uF.c)(HF).y;
      return KF.move && (Math.abs(CF) > Bj || Math.abs(qF) > Bj) && (zF.dx = vF + CF / oF.width, zF.dy = WF + qF / oF.height), void 0 === zF.scale && void 0 === zF.dx ? null : zF
    }
    let Sj = 0;

    function wj() {
      return Sj > 0
    }
    const cj = FF => 0 === FF.dx && 0 === FF.dy,
      uj = .001,
      rj = FF => Math.abs(FF.dx) >= 5e-4 || Math.abs(FF.dy) >= 5e-4 ? FF : {
        dx: FF.dx,
        dy: FF.dy < 0 ? -.001 : uj
      };

    function kj(FF) {
      let {
        preview: jF,
        stageRef: pF,
        ringRef: HF,
        centreLineRef: vF,
        snapCentre: WF,
        ready: tF,
        measure: KF,
        k: zF,
        viewport: CF,
        boxes: qF,
        pieces: gF,
        selected: iF,
        insets: lF,
        layout: sF,
        canMove: ZF,
        onSelect: yF,
        onMove: JF
      } = FF;
      const RF = (0, oF.useRef)(null),
        DF = (0, oF.useCallback)((() => null !== RF.current), []),
        hF = (FF, jF) => {
          if (!jF) return null;
          const pF = (0, uF.c)(FF.origin),
            HF = (0, uF.c)(jF),
            oF = (FF.to.dx - FF.from.dx) * CF.width,
            vF = (FF.to.dy - FF.from.dy) * CF.height,
            WF = jF.right - jF.left,
            tF = jF.bottom - jF.top;
          return {
            skew: {
              x: HF.x - pF.x - oF,
              y: HF.y - pF.y - vF
            },
            box: {
              left: pF.x - WF / 2,
              top: pF.y - tF / 2,
              right: pF.x + WF / 2,
              bottom: pF.y + tF / 2
            }
          }
        },
        bF = (FF, pF) => {
          var oF;
          const WF = RF.current;
          if (!WF || WF.pointerId !== FF.pointerId) return;
          RF.current = null, null === (oF = vF.current) || void 0 === oF || oF.classList.remove("Shown", "Snapped");
          const tF = HF.current;
          if (tF && null !== WF.ringStyle && tF.setAttribute("style", WF.ringStyle), pF && WF.moved) {
            const FF = cj(WF.to) ? null : KF(WF.id),
              jF = FF ? (0, uF.H)(FF, (0, uF.D)(CF.width, CF.height, lF)) : {
                x: 0,
                y: 0
              },
              pF = {
                dx: WF.to.dx + jF.x / CF.width,
                dy: WF.to.dy + jF.y / CF.height
              },
              HF = cj(WF.to) ? pF : rj(pF);
            JF(WF.id, HF.dx, HF.dy)
          } else jF(WF.id, null), pF && WF.tapPick && yF(WF.tapPick)
        };
      return {
        busy: DF,
        handlers: {
          onPointerDown: FF => {
            var jF;
            if (!tF || RF.current || !FF.target.closest(".HudPreviewHandle")) return;
            const HF = pF.current.getBoundingClientRect(),
              oF = {
                x: (FF.clientX - HF.left) / zF,
                y: (FF.clientY - HF.top) / zF
              },
              vF = (0, uF.A)(oF, gF, 40 / zF),
              WF = null !== iF ? xF.r.get(iF) : void 0,
              KF = void 0 !== WF && null !== (0, uF.A)(oF, gF.filter((FF => {
                let {
                  id: jF
                } = FF;
                return WF.has(jF)
              })), 40 / zF),
              CF = "menu" === iF && void 0 !== qF.menu && (0, uF.f)(qF.menu, oF) && ("menu" === vF || null !== vF && (0, kF.A)(vF, sF.hudElements[vF])),
              lF = KF ? iF : CF ? "menu" : null,
              JF = null !== lF,
              DF = null !== lF && void 0 !== lF ? lF : vF;
            if (!DF) return;
            if (function(FF) {
                Sj++;
                const jF = pF => {
                  pF.pointerId === FF && (Sj = Math.max(0, Sj - 1), window.removeEventListener("pointerup", jF, !0), window.removeEventListener("pointercancel", jF, !0))
                };
                window.addEventListener("pointerup", jF, !0), window.addEventListener("pointercancel", jF, !0)
              }(FF.pointerId), !ZF(DF)) return void yF(JF && vF ? vF : DF);
            yF(DF);
            const [hF, bF] = null !== (jF = sF.hudElements[DF]) && void 0 !== jF ? jF : [0, 0], OF = {
              dx: hF,
              dy: bF
            }, YF = {
              skew: {
                x: 0,
                y: 0
              },
              box: qF[DF]
            };
            RF.current = {
              id: DF,
              pointerId: FF.pointerId,
              startX: FF.clientX,
              startY: FF.clientY,
              origin: qF[DF],
              from: OF,
              to: OF,
              moved: !1,
              home: cj(OF) ? {
                centre: (0, uF.c)(qF[DF]),
                anchor: YF
              } : null,
              away: cj(OF) ? null : YF,
              anchor: YF,
              ringStyle: null,
              tapPick: JF ? vF : null
            }, FF.currentTarget.setPointerCapture(FF.pointerId)
          },
          onPointerMove: FF => {
            const pF = RF.current;
            if (!pF || pF.pointerId !== FF.pointerId) return;
            const oF = FF.clientX - pF.startX,
              tF = FF.clientY - pF.startY;
            if (!pF.moved && Math.hypot(oF, tF) < 5) return;
            const qF = !pF.moved;
            var gF, iF;
            (pF.moved = !0, qF) && (pF.ringStyle = null !== (gF = null === (iF = HF.current) || void 0 === iF ? void 0 : iF.getAttribute("style")) && void 0 !== gF ? gF : null);
            const sF = (0, uF.D)(CF.width, CF.height, lF);
            if (!pF.home) {
              var ZF;
              pF.to = {
                dx: 0,
                dy: 0
              }, jF(pF.id, pF.to);
              const FF = KF(pF.id),
                HF = null !== (ZF = hF(pF, FF)) && void 0 !== ZF ? ZF : {
                  skew: {
                    x: 0,
                    y: 0
                  },
                  box: pF.origin
                },
                oF = (0, uF.c)(pF.origin);
              pF.home = {
                centre: FF ? (0, uF.c)(FF) : {
                  x: oF.x - pF.from.dx * CF.width,
                  y: oF.y - pF.from.dy * CF.height
                },
                anchor: HF
              }
            }
            const yF = pF.home;
            let JF = !1;
            const DF = FF => {
                JF = !1;
                let HF = (0, uF.q)(FF.box, oF / zF, tF / zF, sF);
                const vF = CF.width / 2;
                if (WF && Math.abs((0, uF.c)(pF.origin).x + HF.x - vF) <= 8 / zF) {
                  const jF = vF - (0, uF.c)(pF.origin).x,
                    oF = (0, uF.q)(FF.box, jF, HF.y, sF);
                  JF = Math.abs(oF.x - jF) < .01, JF && (HF = oF)
                }
                const KF = (0, uF.x)(pF.from, HF.x - FF.skew.x, HF.y - FF.skew.y, CF.width, CF.height);
                pF.to = rj(KF), pF.anchor = FF, jF(pF.id, pF.to)
              },
              bF = (0, uF.q)(yF.anchor.box, oF / zF, tF / zF, sF),
              OF = vF.current,
              YF = (0, uF.c)(pF.origin),
              QF = ((0, XF.M)(pF.id) ? 20 : 6) / zF;
            if (Math.abs(YF.x + bF.x - yF.centre.x) <= QF && Math.abs(YF.y + bF.y - yF.centre.y) <= QF) pF.to = {
              dx: 0,
              dy: 0
            }, pF.anchor = yF.anchor, JF = WF && Math.abs(yF.centre.x - CF.width / 2) < 1, jF(pF.id, pF.to);
            else if (pF.away) DF(pF.away);
            else {
              var mF;
              DF(yF.anchor), pF.away = null !== (mF = hF(pF, KF(pF.id))) && void 0 !== mF ? mF : yF.anchor, DF(pF.away)
            }
            null === OF || void 0 === OF || OF.classList.add("Shown"), null === OF || void 0 === OF || OF.classList.toggle("Snapped", JF), (FF => {
              const jF = HF.current;
              if (jF) {
                const {
                  skew: pF,
                  box: HF
                } = FF.anchor;
                jF.style.left = HF.left * zF + "px", jF.style.top = HF.top * zF + "px", jF.style.width = (HF.right - HF.left) * zF + "px", jF.style.height = (HF.bottom - HF.top) * zF + "px", jF.style.translate = `${((FF.to.dx-FF.from.dx)*CF.width+pF.x)*zF}px ${((FF.to.dy-FF.from.dy)*CF.height+pF.y)*zF}px`
              }
            })(pF)
          },
          onPointerUp: FF => {
            bF(FF, !0)
          },
          onPointerCancel: FF => {
            bF(FF, !1)
          }
        }
      }
    }
    var Pj = pF(10461);

    function Nj(FF, jF) {
      return Object.keys(FF).filter((FF => FF !== jF)).map((jF => FF[jF]))
    }

    function Fp(FF) {
      return FF.map((FF => {
        let {
          id: jF,
          box: pF
        } = FF;
        return `${jF}:${pF.left},${pF.top},${pF.right},${pF.bottom}`
      })).join(";")
    }

    function jp(FF) {
      const jF = [],
        pF = jF => (0, XF.M)(jF) && !FF.documentElement.classList.contains((0, PF.C)(jF));
      for (const tF of FF.querySelectorAll(`[${xF.h}]`)) {
        const FF = pF(tF.getAttribute(xF.h)) ? tF.querySelector(".ScaleOnHover") : null,
          HF = (null !== FF && void 0 !== FF ? FF : tF).getBoundingClientRect();
        (HF.width > 0 || HF.height > 0) && jF.push({
          id: tF.getAttribute(xF.h),
          box: (0, uF.j)(HF)
        })
      }
      const HF = FF => (0, uF.I)(jF.filter((jF => {
          let {
            id: pF
          } = jF;
          return FF(pF)
        })).map((FF => {
          let {
            box: jF
          } = FF;
          return jF
        }))),
        oF = {};
      for (const tF of new Set(jF.map((FF => FF.id)))) oF[tF] = HF((FF => FF === tF));
      for (const [tF, KF] of xF.r) {
        const FF = HF((FF => KF.has(FF)));
        FF && (oF[tF] = FF)
      }
      const vF = FF.querySelector(".TouchInventoryKeys"),
        WF = vF ? (0, uF.j)(vF.getBoundingClientRect()) : null;
      return {
        boxes: oF,
        pieces: jF,
        pairHome: WF
      }
    }

    function pp(FF, jF, pF) {
      const HF = jF.right - jF.left,
        oF = jF.bottom - jF.top;
      return Ej(FF, "cluster", (jF => {
        const vF = pF => {
            jF(pF);
            const HF = [...FF.querySelectorAll(`[${xF.h}]:not(.HudPreviewGhost)`)].filter((FF => xF.e.has(FF.getAttribute(xF.h)))).map((FF => (0, uF.j)(FF.getBoundingClientRect()))),
              oF = (0, uF.I)(HF);
            return oF ? {
              w: oF.right - oF.left,
              h: oF.bottom - oF.top
            } : null
          },
          WF = FF => !FF || FF.w <= HF && FF.h <= oF,
          tF = vF(1),
          KF = vF(XF.i);
        if (!tF || WF(KF)) return XF.i;
        const zF = (FF, jF, pF) => jF > FF ? 1 + (pF - FF) * (XF.i - 1) / (jF - FF) : XF.i;
        let CF = Math.floor(Math.min(XF.i, zF(tF.w, KF.w, HF), zF(tF.h, KF.h, oF)) / pF + 1e-6) * pF;
        for (; CF > 1 && !WF(vF(CF));) CF = Math.round(100 * (CF - pF)) / 100;
        return Math.max(1, CF)
      }))
    }

    function Hp(FF) {
      Lj(document, FF, {
        keysAbove: !1
      });
      const jF = parseFloat(getComputedStyle(FF.documentElement).getPropertyValue("--touch-hotbar-ends-spare")),
        pF = Number.isFinite(jF) && jF < 0;
      return Lj(document, FF, {
        keysAbove: pF
      }), (0, Pj.d)(FF), pF
    }

    function op(FF) {
      const jF = FF.querySelector(".TouchInventoryKey.ShopKey");
      return null !== jF && "1" === getComputedStyle(jF).getPropertyValue("--touch-shop-above").trim()
    }

    function vp(FF, jF) {
      let {
        layout: pF,
        orientation: HF,
        viewport: vF,
        replicaKey: WF,
        joystickFixed: tF,
        busy: KF
      } = jF;
      const [zF, CF] = (0, oF.useState)(null), [qF, gF] = (0, oF.useState)({
        boxes: {},
        pieces: []
      }), [iF, lF] = (0, oF.useState)({
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }), [sF, ZF] = (0, oF.useState)(!1), [yF, JF] = (0, oF.useState)(!1), [RF, DF] = (0, oF.useState)(!1), hF = (0, oF.useCallback)((FF => {
        JF(FF), FF && DF(!0)
      }), []), bF = pF.hudLayouts[HF].hudSafe;
      (0, oF.useLayoutEffect)((() => {
        const jF = FF.current.contentDocument;
        jF.open(), jF.write("<!DOCTYPE html><html><head></head><body></body></html>"), jF.close(), CF(jF)
      }), [FF]);
      const OF = (0, oF.useCallback)((() => {
          zF && ((0, kF.B)(zF), gF(jp(zF)), lF(function(FF, jF) {
            const pF = Vj(FF),
              [HF, oF, vF, WF] = jF ? (0, PF.w)(jF, window.innerWidth, window.innerHeight, pF) : pF;
            return {
              top: HF,
              right: oF,
              bottom: vF,
              left: WF
            }
          }(zF, bF)))
        }), [zF, bF]),
        YF = (0, oF.useCallback)((() => {
          zF && ZF(Hp(zF))
        }), [zF]),
        XF = (0, oF.useRef)((() => {}));
      return XF.current = () => {
        YF(), KF() || OF()
      }, (0, oF.useLayoutEffect)((() => {
        if (zF) return Tj(document, zF, (() => {
          XF.current()
        }), hF)
      }), [zF, hF]), (0, oF.useLayoutEffect)(YF, [YF, vF]), (0, oF.useLayoutEffect)((() => {
        zF && (Lj(document, zF, {
          keysAbove: sF
        }), fj(document, zF, pF, HF, tF), YF(), OF())
      }), [zF, pF, HF, sF, WF, tF, vF, OF, YF]), (0, oF.useEffect)((() => {
        var FF;
        if (!zF) return;
        const jF = new ResizeObserver((() => {
          KF() || OF()
        }));
        for (const pF of zF.querySelectorAll(`[${xF.h}]`)) jF.observe(pF);
        return null === (FF = zF.fonts) || void 0 === FF || FF.ready.then(OF), () => {
          jF.disconnect()
        }
      }), [zF, OF, KF, WF]), {
        doc: zF,
        boxes: qF.boxes,
        pieces: qF.pieces,
        insets: iF,
        keysAbove: sF,
        ready: yF,
        settled: RF
      }
    }
    const Wp = ["Above", "Below", "Left", "Right"];

    function tp(FF, jF, pF, HF, oF) {
      const vF = pF[FF],
        WF = (vF.left + vF.right) / 2,
        tF = (vF.top + vF.bottom) / 2,
        KF = (7.5 * jF.length + 14) / HF,
        zF = 18 / HF,
        CF = {
          Above: {
            left: WF - KF / 2,
            top: vF.top - zF,
            right: WF + KF / 2,
            bottom: vF.top
          },
          Below: {
            left: WF - KF / 2,
            top: vF.bottom,
            right: WF + KF / 2,
            bottom: vF.bottom + zF
          },
          Left: {
            left: vF.left - KF,
            top: tF - zF / 2,
            right: vF.left,
            bottom: tF + zF / 2
          },
          Right: {
            left: vF.right,
            top: tF - zF / 2,
            right: vF.right + KF,
            bottom: tF + zF / 2
          }
        },
        qF = Nj(pF, FF),
        gF = {
          left: 0,
          top: 0,
          right: oF.width,
          bottom: oF.height
        };
      return Wp[(0, uF.u)(Wp.map((FF => CF[FF])), qF, {
        bounds: gF
      })]
    }

    function Kp() {
      const [FF, jF] = (0, wF.c)();
      return (0, oF.useMemo)((() => ({
        width: FF,
        height: jF
      })), [FF, jF])
    }

    function zp(FF) {
      var jF;
      const {
        layout: pF,
        orientation: vF,
        selected: WF,
        onSelect: tF,
        onMove: zF,
        canMove: CF,
        actionButtons: qF,
        joystickFixed: gF,
        presence: iF,
        keyNames: sF,
        maxHeight: ZF,
        fill: yF = !1,
        apiRef: JF
      } = FF, {
        t: RF
      } = (0, HF.C)(), DF = Kp(), bF = (null !== (jF = (0, lF.h)("maxAuraLevel")) && void 0 !== jF ? jF : 0) > 0, OF = pF.hudLayouts[vF], YF = (0, oF.useRef)(null), QF = (0, oF.useRef)(null), mF = (0, oF.useRef)(null), IF = (0, oF.useRef)(null), MF = (0, oF.useRef)(null), TF = (0, oF.useRef)(null), fF = (0, cF.d)(YF).width, aF = yF ? 1 : fF > 0 ? (0, uF.C)(fF, DF.width, DF.height, ZF) : 0, VF = (0, oF.useRef)((() => !1)), EF = (0, oF.useCallback)((() => VF.current()), []), dF = `${qF}:${gF}:${bF}`, {
        doc: nF,
        boxes: BF,
        pieces: AF,
        insets: UF,
        keysAbove: eF,
        ready: SF,
        settled: wF
      } = vp(mF, {
        layout: pF,
        orientation: vF,
        viewport: DF,
        replicaKey: dF,
        joystickFixed: gF,
        busy: EF
      }), NF = (0, oF.useCallback)((FF => {
        nF && fj(document, nF, FF, vF, gF)
      }), [nF, vF, gF]), Fj = (0, oF.useCallback)((FF => {
        if (!nF || !wF) return null;
        NF(FF);
        const jF = Hp(nF),
          pF = function(FF, jF) {
            let {
              boxes: pF,
              pieces: HF,
              pairHome: oF
            } = FF;
            const vF = HF.find((FF => xF.q.has(FF.id)));
            if (!vF || !oF) return pF;
            const WF = (0, uF.c)(oF),
              tF = jF(vF.id),
              KF = Aj(vF.box) / tF / 2,
              zF = (vF.box.bottom - vF.box.top) / tF / 2;
            return {
              ...pF,
              inventory: {
                left: WF.x - KF,
                top: WF.y - zF,
                right: WF.x + KF,
                bottom: WF.y + zF
              }
            }
          }(jp(nF), (jF => (0, XF.B)(FF, vF, jF)[2]));
        return {
          boxes: pF,
          keysAbove: jF,
          shopAlone: op(nF)
        }
      }), [nF, wF, NF, vF]), jj = (0, oF.useRef)(null), pj = (0, oF.useRef)(null), Hj = (0, oF.useRef)(pF);
      Hj.current = pF;
      const oj = (0, oF.useCallback)((() => {
        null !== jj.current && (cancelAnimationFrame(jj.current), jj.current = null)
      }), []);
      (0, oF.useEffect)((() => oj), [pF, oj]);
      const vj = (0, oF.useRef)(-1 / 0),
        {
          lockable: Wj
        } = FF,
        tj = (0, oF.useCallback)((FF => {
          if (NF(FF), vj.current = performance.now(), !wF || 0 === pF.hudLayouts[vF].hudLocked.length) return;
          const jF = pF;
          oj(), jj.current = requestAnimationFrame((() => {
            var pF;
            if (jj.current = null, Hj.current !== jF) return;
            const HF = (null === (pF = pj.current) || void 0 === pF ? void 0 : pF.from) === jF ? pj.current.measured : Fj(jF);
            HF && (pj.current = {
              from: jF,
              measured: HF
            }), NF(HF ? ej(jF, FF, vF, DF, Fj, {
              canKeep: Wj,
              passes: 1,
              before: HF
            }) : FF)
          }))
        }), [NF, wF, pF, vF, DF, Fj, Wj, oj]),
        Kj = kj({
          preview: (FF, jF) => {
            jF ? tj((0, XF.eb)(pF, vF, FF, jF)) : (oj(), NF(pF))
          },
          stageRef: QF,
          ringRef: IF,
          centreLineRef: MF,
          snapCentre: pF.hudSnapCentre,
          ready: wF,
          measure: FF => {
            const jF = nF && SF ? jp(nF).boxes[FF] : void 0;
            return jF && (0, uF.l)(jF, DF.width, DF.height) ? jF : null
          },
          k: aF,
          viewport: DF,
          boxes: BF,
          pieces: AF,
          selected: WF,
          insets: UF,
          layout: OF,
          canMove: CF,
          onSelect: tF,
          onMove: (FF, jF, pF) => {
            oj(), zF(FF, jF, pF)
          }
        });
      (0, oF.useLayoutEffect)((() => {
        VF.current = Kj.busy
      }), [Kj.busy]);
      const zj = (0, oF.useRef)([]),
        Cj = (0, oF.useRef)(OF.hudElements);
      (0, oF.useEffect)((() => {
        for (const oF of Object.keys(OF.hudElements)) {
          var FF, jF, pF, HF;
          (null !== (FF = null === (jF = OF.hudElements[oF]) || void 0 === jF ? void 0 : jF[2]) && void 0 !== FF ? FF : 1) > (null !== (pF = null === (HF = Cj.current[oF]) || void 0 === HF ? void 0 : HF[2]) && void 0 !== pF ? pF : 1) && CF(oF) && !(0, kF.A)(oF, OF.hudElements[oF]) && zj.current.push(...(0, xF.H)(oF, eF, CF))
        }
        Cj.current = OF.hudElements
      }), [OF.hudElements, CF, eF]), (0, oF.useEffect)((() => {
        if (!SF) return;
        const FF = (0, uF.D)(DF.width, DF.height, UF);
        for (const pF of (0, xF.G)(zj.current.splice(0), BF, FF, CF)) {
          const HF = BF[pF];
          if (!HF || Kj.busy() || !(0, uF.l)(HF, DF.width, DF.height)) continue;
          const oF = (0, uF.H)(HF, FF);
          if (0 !== oF.x || 0 !== oF.y) {
            var jF;
            const [FF, HF] = null !== (jF = OF.hudElements[pF]) && void 0 !== jF ? jF : [0, 0];
            zF(pF, FF + oF.x / DF.width, HF + oF.y / DF.height)
          }
        }
      }), [BF, SF]), (0, oF.useImperativeHandle)(JF, (() => ({
        setScale: (FF, jF) => {
          tj((0, XF.eb)(pF, vF, FF, {
            scale: jF
          }))
        },
        setKeyStyle: FF => {
          NF({
            ...pF,
            ...FF
          })
        },
        keepLocks: (FF, jF) => (oj(), ej(FF, jF, vF, DF, Fj, {
          canKeep: Wj
        })),
        setSafe: FF => {
          const jF = (0, PF.w)(FF, DF.width, DF.height, Vj(null !== nF && void 0 !== nF ? nF : document));
          tj((0, XF.hb)(pF, vF, FF)), TF.current && (TF.current.style.inset = jF.map((FF => FF * aF + "px")).join(" "))
        }
      })), [NF, tj, Fj, oj, Wj, nF, pF, vF, DF, aF]);
      const qj = (0, XF.s)(OF.hudElements),
        gj = WF ? BF[WF] : void 0,
        ij = WF ? (0, xF.A)(WF, qF, RF, sF) : "",
        lj = (0, bj.d)(DF.width, DF.height),
        sj = WF ? (0, rF.e)(WF, AF, OF, lj) : [],
        Zj = new Set((0, kF.x)(OF.hudElements)),
        yj = (0, kF.K)(OF, (0, kF.J)(iF.rowIcons)).state,
        Rj = sj.join(),
        hj = (0, oF.useRef)(FF.onReady);
      hj.current = FF.onReady, (0, oF.useEffect)((() => {
        var FF;
        null === (FF = hj.current) || void 0 === FF || FF.call(hj, wF)
      }), [wF]);
      const Oj = (0, oF.useRef)(FF.onMeasured);
      (0, oF.useLayoutEffect)((() => {
        Oj.current = FF.onMeasured
      }));
      const Yj = (0, oF.useRef)({
          layout: null,
          input: "",
          caps: {}
        }),
        Xj = [Fp(AF), DF.width, DF.height, UF.top, UF.right, UF.bottom, UF.left, SF, dF].join("|");
      (0, oF.useEffect)((() => {
        const FF = Rj ? Rj.split(",") : [],
          jF = () => {
            var jF;
            null === (jF = Oj.current) || void 0 === jF || jF.call(Oj, BF, FF, Yj.current.caps)
          };
        let pF;
        const HF = () => {
          const FF = Hj.current;
          if (!nF || FF === Yj.current.layout && Xj === Yj.current.input) return !1;
          const oF = vj.current + 250 - performance.now();
          return FF === Yj.current.layout && (oF > 0 || EF()) ? (pF = setTimeout((() => {
            HF() && jF()
          }), Math.max(oF, 62.5)), !1) : (Yj.current = {
            layout: FF,
            input: Xj,
            caps: {
              hotbar: dj(nF, Dj),
              cluster: pp(nF, (0, uF.D)(DF.width, DF.height, UF), Dj)
            }
          }, !0)
        };
        return HF(), jF(), () => {
          clearTimeout(pF)
        }
      }), [BF, Rj, nF, DF, UF, Xj, EF]);
      const Qj = FF => ({
        left: FF.left * aF,
        top: FF.top * aF,
        width: (FF.right - FF.left) * aF,
        height: (FF.bottom - FF.top) * aF
      });
      return (0, hF.jsx)("div", {
        ref: YF,
        className: KF()("HudPreviewBox", {
          Fill: yF
        }),
        style: {
          height: DF.height * aF
        },
        children: (0, hF.jsxs)("div", {
          ref: QF,
          className: "HudPreviewStage",
          style: {
            width: DF.width * aF,
            height: DF.height * aF
          },
          children: [(0, hF.jsx)("iframe", {
            ref: mF,
            className: "HudPreviewFrame",
            title: RF("hudLayout:preview"),
            "aria-hidden": !0,
            tabIndex: -1,
            style: {
              width: DF.width,
              height: DF.height,
              transform: `scale(${aF})`
            }
          }), nF && (0, GF.createPortal)((0, hF.jsx)(Jj, {
            presence: iF,
            portraitPhone: lj,
            hidden: qj,
            actionButtons: qF,
            joystickFixed: gF,
            keysAbove: eF,
            auraBar: bF,
            trayState: yj,
            moved: Zj
          }), nF.body), (0, hF.jsxs)("div", {
            className: "HudPreviewOverlay",
            ...Kj.handlers,
            children: [(0, hF.jsx)("div", {
              ref: TF,
              className: "HudPreviewSafeZone",
              style: {
                top: UF.top * aF,
                right: UF.right * aF,
                bottom: UF.bottom * aF,
                left: UF.left * aF
              }
            }), AF.map(((FF, jF) => {
              let {
                id: pF,
                box: HF
              } = FF;
              return (0, hF.jsx)("div", {
                className: "HudPreviewHandle",
                style: Qj((0, uF.s)(HF, 40 / aF))
              }, `${pF}:${jF}`)
            })), OF.hudLocked.map((FF => {
              const jF = BF[FF];
              return jF && (0, hF.jsx)("span", {
                className: "HudPreviewLockBadge",
                style: {
                  left: jF.right * aF,
                  top: jF.top * aF
                },
                children: (0, hF.jsx)(LF.e, {
                  name: "lock"
                })
              }, FF)
            })), (0, hF.jsx)("div", {
              ref: MF,
              className: "HudPreviewCentreLine",
              style: {
                left: DF.width / 2 * aF
              }
            }), WF && gj && (0, hF.jsx)("div", {
              ref: IF,
              className: KF()("HudPreviewRing", {
                Fixed: !CF(WF),
                Overlap: sj.length > 0
              }),
              style: Qj(gj),
              children: (0, hF.jsx)("span", {
                className: KF()("HudPreviewRingLabel", tp(WF, ij, BF, aF, DF)),
                children: ij
              })
            })]
          })]
        })
      })
    }

    function Cp(FF, jF) {
      (0, oF.useEffect)((() => {
        var pF;
        null === (pF = FF.current) || void 0 === pF || pF.toggleAttribute("inert", jF)
      }), [FF, jF])
    }
    const qp = "hudFullScreen";

    function gp(FF) {
      let {
        onScale: jF,
        onHidden: pF,
        onReset: vF,
        locked: WF,
        lockable: tF,
        onLocked: KF,
        onClose: CF,
        ...qF
      } = FF;
      const {
        t: gF
      } = (0, HF.C)(), iF = (0, oF.useRef)(null);
      (0, SF.r)("popup", iF, CF),
      function(FF) {
        const jF = (0, oF.useRef)(FF);
        jF.current = FF, (0, oF.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [qp]: !0
          }, "");
          let FF = !1;
          const pF = () => {
            FF = !0, jF.current()
          };
          return window.addEventListener("popstate", pF), () => {
            var jF;
            window.removeEventListener("popstate", pF), !FF && null !== (jF = window.history.state) && void 0 !== jF && jF[qp] && window.history.back()
          }
        }), [])
      }(CF), (0, oF.useEffect)((() => {
        function FF(FF) {
          "Escape" === FF.key && (FF.stopPropagation(), CF())
        }
        return window.addEventListener("keydown", FF, !0), () => {
          window.removeEventListener("keydown", FF, !0)
        }
      }), [CF]);
      const {
        selected: lF
      } = qF, sF = (0, oF.useRef)(null), ZF = (0, oF.useRef)(null), [yF, JF] = (0, oF.useState)(!1);
      Cp(ZF, !yF);
      const [RF, DF] = (0, oF.useState)(null), [bF, OF] = (0, oF.useState)([]), [YF, XF] = Rj(), QF = (0, oF.useRef)(qF.selected);
      QF.current = qF.selected;
      const mF = (0, oF.useRef)({}),
        IF = (0, oF.useCallback)((() => {
          const FF = sF.current;
          FF && DF(function(FF, jF, pF) {
            var HF;
            const {
              innerWidth: oF,
              innerHeight: vF
            } = window, WF = FF.offsetWidth, tF = FF.offsetHeight, KF = Math.max(aj()[0], 6), zF = [];
            for (const gF of [KF, .2 * vF, .5 * vF - tF / 2, .33 * vF])
              for (const FF of [.5, .3, .7]) zF.push({
                left: Math.max(0, Math.min(oF - WF - 6, Math.max(6, oF * FF - WF / 2))),
                top: gF
              });
            const CF = zF.map((FF => ({
                left: FF.left - 6,
                top: FF.top - 6,
                right: FF.left + WF + 6,
                bottom: FF.top + tF + 6
              }))),
              qF = Nj(jF, pF);
            return zF[(0, uF.u)(CF, qF, {
              avoid: pF && null !== (HF = jF[pF]) && void 0 !== HF ? HF : null
            })]
          }(FF, mF.current, QF.current))
        }), []),
        MF = (0, oF.useCallback)(((FF, jF, pF) => {
          OF(jF), XF(pF), mF.current = FF, IF()
        }), [IF, XF]);
      return (0, oF.useLayoutEffect)(IF, [qF.selected, IF]), (0, GF.createPortal)((0, hF.jsxs)("div", {
        ref: iF,
        className: "HudFullScreenEditor",
        children: [(0, hF.jsx)(zp, {
          ...qF,
          maxHeight: window.innerHeight,
          fill: !0,
          onMeasured: MF,
          onReady: JF,
          lockable: tF
        }), (0, hF.jsxs)("div", {
          ref: sF,
          className: "HudFullScreenToolbar",
          style: null === RF ? void 0 : {
            left: RF.left,
            top: RF.top,
            transform: "none"
          },
          children: [(0, hF.jsx)("div", {
            ref: ZF,
            className: "HudFullScreenControls",
            children: (0, hF.jsx)(hj, {
              selected: lF,
              layout: qF.layout.hudLayouts[qF.orientation],
              actionButtons: qF.actionButtons,
              keyNames: qF.keyNames,
              overlaps: bF,
              scaleCaps: YF,
              onScale: jF,
              onHidden: pF,
              onReset: vF,
              locked: WF,
              lockable: tF,
              onLocked: KF,
              joystickFixed: qF.joystickFixed
            })
          }), (0, hF.jsx)(zF.f, {
            className: "HudFullScreenDone",
            onClick: CF,
            padDefaultFocus: !0,
            children: gF("hudLayout:done")
          })]
        })]
      }), document.body)
    }
    var ip = pF(10471);
    const lp = [{
      colour: pF(3608).e,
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

    function sp(FF) {
      let {
        colour: jF,
        previewApi: pF
      } = FF;
      const {
        t: vF
      } = (0, HF.C)(), [WF, tF] = (0, oF.useState)(null), KF = (0, oF.useRef)(null), zF = (0, oF.useRef)(), CF = (0, oF.useRef)(!1), qF = (0, oF.useCallback)((() => {
        clearTimeout(zF.current), null !== KF.current && ((0, XF.V)(KF.current), KF.current = null)
      }), []);
      return (0, oF.useEffect)((() => qF), [qF]), (0, hF.jsx)(ip.c, {
        label: vF("hudLayout:keyColour"),
        value: null !== WF && void 0 !== WF ? WF : jF,
        swatches: lp.map((FF => ({
          colour: FF.colour,
          label: vF(`hudLayout:keyColour_${FF.name}`)
        }))),
        customLabel: vF("hudLayout:keyColourCustom"),
        onChange: FF => {
          var jF;
          KF.current = FF, tF(FF), null === (jF = pF.current) || void 0 === jF || jF.setKeyStyle({
            hudKeyColour: FF
          }), clearTimeout(zF.current), zF.current = setTimeout((() => {
            qF(), tF(null)
          }), 250), CF.current || (CF.current = !0, (0, OF.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: "colour"
          }))
        }
      })
    }
    const Zp = FF => `${Math.round(100*FF)}%`;

    function yp(FF) {
      let {
        info: jF,
        tuple: pF,
        props: oF
      } = FF;
      const {
        t: vF
      } = (0, HF.C)();
      return (0, hF.jsx)(iF.g, {
        name: vF("hudLayout:size"),
        min: XF.l,
        max: XF.i,
        step: Dj,
        initValue: pF[2],
        disabled: oF.locked.has(jF.id),
        selectableMax: oF.scaleCaps[jF.id],
        cappedNote: vF("hudLayout:sizeCapped"),
        format: Zp,
        onChange: FF => {
          oF.onScalePreview(jF.id, FF)
        },
        onChangeComplete: FF => {
          oF.onScale(jF.id, FF)
        }
      })
    }

    function Jp(FF) {
      const {
        t: jF
      } = (0, HF.C)(), {
        present: pF,
        elements: vF,
        selected: WF,
        onSelect: tF,
        onHidden: zF,
        onReset: CF,
        note: qF,
        actionButtons: gF,
        keyNames: iF,
        sizeBesidePreview: lF,
        locked: sF,
        lockable: ZF,
        onLocked: yF
      } = FF, {
        rowIconsOpen: JF,
        onRowIconsOpen: RF
      } = FF, DF = (0, oF.useRef)(null), bF = null !== WF && (JF || !(0, XF.M)(WF));
      return (0, oF.useEffect)((() => {
        var FF;
        const jF = WF ? null === (FF = DF.current) || void 0 === FF ? void 0 : FF.querySelector(`[data-hud-row="${WF}"]`) : null;
        if (!jF) return;
        const pF = jF.closest(".SettingsMenuRight"),
          HF = performance.now();
        let oF = null;
        const vF = () => {
            clearInterval(KF), null === pF || void 0 === pF || pF.removeEventListener("scroll", tF)
          },
          tF = () => {
            wj() || vF()
          },
          KF = setInterval((() => {
            const FF = performance.now();
            FF - HF > 1500 ? vF() : wj() ? oF = null : null === oF ? oF = FF : FF - oF >= 150 && (vF(), function(FF) {
              var jF;
              const pF = FF.closest(".SettingsMenuRight"),
                HF = null === (jF = FF.closest(".HudLayoutSettings")) || void 0 === jF ? void 0 : jF.querySelector(".HudLayoutPreviewBox");
              if (!pF || !HF) return;
              const oF = HF.getBoundingClientRect().bottom + 8,
                vF = pF.getBoundingClientRect().bottom - 8,
                WF = FF.getBoundingClientRect();
              WF.top < oF ? pF.scrollBy({
                top: WF.top - oF,
                behavior: "smooth"
              }) : WF.bottom > vF && pF.scrollBy({
                top: Math.min(WF.bottom - vF, WF.top - oF),
                behavior: "smooth"
              })
            }(jF))
          }), 50);
        return null === pF || void 0 === pF || pF.addEventListener("scroll", tF, {
          passive: !0
        }), vF
      }), [WF, bF]), (0, hF.jsx)("div", {
        ref: DF,
        className: "SettingBoxGroup HudElementList",
        children: xF.m.filter((FF => pF.has(FF.id) && (JF || !(0, XF.M)(FF.id)))).map((pF => {
          const HF = (0, XF.D)(vF, pF.id),
            oF = (0, XF.u)(vF, pF.id),
            DF = pF.id === WF,
            bF = pF.scale && !lF,
            OF = qF(pF.id, DF);
          return (0, hF.jsxs)("div", {
            "data-hud-row": pF.id,
            className: KF()("SettingBox HudElementRow", {
              Open: DF,
              Hidden: oF,
              Child: void 0 !== pF.parent,
              Grandchild: (0, xF.v)(pF.id).length > 1
            }),
            children: [(0, hF.jsxs)("div", {
              className: "HudElementRowHead",
              children: [(0, hF.jsx)("button", {
                type: "button",
                className: "HudElementRowName",
                "aria-expanded": bF ? DF : void 0,
                onClick: () => {
                  tF(pF.id)
                },
                children: (0, hF.jsxs)("span", {
                  className: "HudElementRowLabel",
                  children: [(0, xF.A)(pF.id, gF, jF, iF), pF.scale && 1 !== HF[2] && !(DF && bF) && (0, hF.jsxs)(hF.Fragment, {
                    children: [" ", (0, hF.jsx)("span", {
                      className: "HudElementRowSize",
                      children: Zp(HF[2])
                    })]
                  }), bF && (0, hF.jsxs)(hF.Fragment, {
                    children: [" ", (0, hF.jsx)("span", {
                      className: "HudElementRowChevron",
                      children: "\u25be"
                    })]
                  })]
                })
              }), (0, hF.jsx)(EF, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: pF.id,
                actionButtons: gF,
                keyNames: iF,
                locked: sF.has(pF.id),
                lockable: ZF(pF.id),
                onLocked: yF
              }), "menu" === pF.id && (0, hF.jsx)(dF, {
                className: "HudElementRowIcon",
                open: JF,
                name: (0, xF.A)(pF.id, gF, jF, iF),
                onToggle: RF
              }), "menu" !== pF.id && (0, hF.jsx)(aF, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: pF.id,
                elements: vF,
                actionButtons: gF,
                keyNames: iF,
                onHidden: zF
              }), (0, hF.jsx)(VF, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                onlyWhenMoved: !0,
                locked: sF.has(pF.id),
                id: pF.id,
                elements: vF,
                actionButtons: gF,
                keyNames: iF,
                onReset: CF
              })]
            }), DF && bF && (0, hF.jsx)(yp, {
              info: pF,
              tuple: HF,
              props: FF
            }), OF && (0, hF.jsx)("div", {
              className: "HudElementNote",
              children: OF
            })]
          }, pF.id)
        }))
      })
    }

    function Rp(FF) {
      let {
        preview: jF,
        quick: pF,
        onFullScreen: vF,
        resting: WF,
        onSidePanel: tF
      } = FF;
      const {
        t: KF
      } = (0, HF.C)(), CF = Kp(), qF = (0, oF.useRef)(null), {
        width: gF
      } = (0, cF.d)(qF), iF = Math.floor(CF.width * Math.min(1, jF.maxHeight / CF.height)), lF = gF - iF - 12, sF = lF >= 130, ZF = gF > 0;
      (0, oF.useEffect)((() => {
        ZF && tF(sF)
      }), [ZF, sF, tF]);
      const yF = (0, uF.C)(sF ? iF : gF, CF.width, CF.height, jF.maxHeight),
        JF = WF ? (0, hF.jsx)("div", {
          className: "HudPreviewResting",
          style: {
            height: CF.height * yF
          }
        }) : (0, hF.jsx)(zp, {
          ...jF
        }),
        RF = FF => (0, hF.jsxs)(zF.O, {
          className: "HudLayoutFullScreenButton",
          ariaLabel: KF("hudLayout:fullScreen"),
          analyticsClick: {
            id: "hud_layout.full_screen"
          },
          onClick: vF,
          children: [(0, hF.jsx)(LF.e, {
            name: "expand"
          }), FF && (0, hF.jsx)("span", {
            children: KF("hudLayout:fullScreen")
          })]
        });
      return (0, hF.jsxs)("div", {
        ref: qF,
        className: "SettingBox HudLayoutPreviewBox",
        children: [gF > 0 && sF && (0, hF.jsxs)("div", {
          className: "HudLayoutPreviewRow",
          children: [(0, hF.jsx)("div", {
            style: {
              width: iF
            },
            children: JF
          }), (0, hF.jsx)("div", {
            className: "HudLayoutSidePanel",
            children: (0, hF.jsx)(hj, {
              selected: jF.selected,
              ...pF,
              joystickFixed: jF.joystickFixed,
              extra: RF(!jF.selected || lF >= 278)
            })
          })]
        }), gF > 0 && !sF && (0, hF.jsxs)(hF.Fragment, {
          children: [JF, (0, hF.jsx)("div", {
            className: "HudLayoutCornerButton",
            children: RF(!1)
          })]
        })]
      })
    }
    var Dp = pF(5537),
      hp = pF(3599),
      bp = pF(3535);
    const Op = FF => {
      const jF = PF.k * ("sides" === FF ? window.innerWidth : window.innerHeight);
      return Math.min(64, 2 * Math.floor(jF / 2))
    };

    function Yp(FF, jF, pF) {
      const [HF, oF, vF, WF] = FF;
      return "sides" === jF ? [HF, pF, vF, pF] : [pF, oF, pF, WF]
    }
    const Xp = [null, null, null, null],
      Qp = FF => `${FF}px`;

    function mp(FF) {
      let {
        safe: jF,
        onPreview: pF,
        onCommit: vF
      } = FF;
      const {
        t: WF
      } = (0, HF.C)(), tF = (0, PF.w)(null !== jF && void 0 !== jF ? jF : Xp, window.innerWidth, window.innerHeight, Vj(document).map(Math.round)), KF = (0, oF.useRef)(null !== jF && void 0 !== jF ? jF : Xp);
      KF.current = null !== jF && void 0 !== jF ? jF : Xp;
      const CF = FF => {
        const jF = Math.min(Op(FF), "sides" === FF ? Math.max(tF[1], tF[3]) : Math.max(tF[0], tF[2]));
        return (0, hF.jsx)(iF.g, {
          name: WF("sides" === FF ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
          min: 0,
          max: Op(FF),
          step: 2,
          initValue: jF,
          format: Qp,
          onChange: jF => {
            pF(Yp(KF.current, FF, jF))
          },
          onChangeComplete: HF => {
            if (HF === jF) return void pF(KF.current);
            const oF = Yp(KF.current, FF, HF);
            KF.current = oF, vF(oF), (0, OF.reportAnalyticsClick)({
              id: "hud_layout.safe_zone",
              value: FF
            })
          }
        })
      };
      return (0, hF.jsxs)("div", {
        className: "SettingBoxGroup HudSafeZone",
        children: [(0, hF.jsxs)("div", {
          className: "SettingBox HudSafeZoneHeader",
          children: [(0, hF.jsx)("div", {
            children: WF("hudLayout:safeZone")
          }), (0, hF.jsx)(zF.O, {
            active: null === jF,
            pressed: null === jF,
            onClick: () => {
              vF(null)
            },
            children: WF("hudLayout:safeZoneAuto")
          })]
        }), CF("sides"), CF("ends")]
      })
    }
    const Ip = {
      cluster: "hudLayout:clusterNote",
      inventory: "hudLayout:inventoryNote",
      menu: "hudLayout:menuNote",
      arrows: "hudLayout:arrowsNote",
      sprint: "hudLayout:sprintNote",
      effects: "hudLayout:effectsNote",
      zoom: "hudLayout:zoomNote",
      drop: "hudLayout:dropNote"
    };

    function Mp() {
      const {
        t: FF
      } = (0, HF.C)(), jF = (0, XF.cb)(), {
        clientEscMenuOptions: pF
      } = (0, CF.p)(["clientEscMenuOptions"]), vF = (0, QF.e)(), WF = jF.hudLayouts[vF], [tF, KF] = (0, oF.useState)(null), {
        rowIconsOpen: qF,
        onRowIconsOpen: gF,
        select: lF
      } = function(FF, jF) {
        const [pF, HF] = (0, oF.useState)((() => XF.E.some((jF => void 0 !== FF.hudElements[jF] || FF.hudLocked.includes(jF))))), vF = (0, oF.useCallback)((FF => {
          jF(FF), (0, XF.M)(FF) && HF(!0)
        }), [jF]);
        return {
          rowIconsOpen: pF,
          onRowIconsOpen: HF,
          select: vF
        }
      }(WF, KF), [sF, ZF] = (0, oF.useState)([]), [yF, JF] = (0, oF.useState)(null), [RF, DF] = Rj(), bF = (0, oF.useCallback)(((FF, jF, pF) => {
        ZF(jF), DF(pF);
        const HF = Object.keys(FF);
        JF((FF => (null === FF || void 0 === FF ? void 0 : FF.size) === HF.length && HF.every((jF => FF.has(jF))) ? FF : new Set(HF)))
      }), [DF]), {
        gameState: YF
      } = (0, CF.p)(["gameState"]), mF = (0, hp.i)(), MF = (0, bp.k)(), [TF] = (0, oF.useState)((() => {
        var FF, jF, pF, HF;
        return "inGame" === YF ? (0, jj.A)(document, mF, {
          rightOfCamera: null !== (FF = null === (jF = MF.rightOfCamera) || void 0 === jF ? void 0 : jF.icon) && void 0 !== FF ? FF : null,
          leftEnd: null !== (pF = null === (HF = MF.leftEnd) || void 0 === HF ? void 0 : HF.icon) && void 0 !== pF ? pF : null
        }) : jj.e
      })), LF = (0, oF.useRef)(null), fF = (0, oF.useRef)(null), aF = function(FF) {
        const [jF, pF] = (0, oF.useState)((() => .4 * window.innerHeight));
        return (0, oF.useLayoutEffect)((() => {
          var jF;
          const HF = null === (jF = FF.current) || void 0 === jF ? void 0 : jF.closest(".SettingsMenuRight");
          if (!HF) return;
          const oF = () => {
            const FF = HF.clientHeight < Tp ? .4 : .5;
            pF(Math.max(80, HF.clientHeight * FF - 24))
          };
          oF();
          const vF = new ResizeObserver(oF);
          return vF.observe(HF), () => {
            vF.disconnect()
          }
        }), [FF]), jF
      }(fF), VF = (0, Dp.m)(pF.joystickMode), EF = pF.touchActionButtons, dF = (0, oF.useMemo)((() => (0, jj.w)(TF, EF)), [TF, EF]), nF = (0, oF.useMemo)((() => new Set((0, jj.u)(TF, EF).map((FF => jj.h[FF])))), [TF, EF]);
      (0, oF.useEffect)((() => {
        (0, OF.reportAnalyticsClick)({
          id: "hud_layout.open"
        })
      }), []);
      const [BF, AF] = (0, oF.useState)(!1), [GF, SF] = (0, oF.useState)(!1), wF = (0, oF.useRef)(null);
      Cp(wF, !GF);
      const [cF, uF] = (0, oF.useState)(!1), rF = (0, oF.useCallback)((() => {
        uF(!1)
      }), []), PF = (0, oF.useMemo)((() => new Set(WF.hudLocked)), [WF.hudLocked]), NF = FF => {
        var jF, pF;
        const HF = (0, XF.p)(),
          oF = FF(HF);
        (0, XF.ab)(null !== (jF = null === (pF = LF.current) || void 0 === pF ? void 0 : pF.keepLocks(HF, oF)) && void 0 !== jF ? jF : oF)
      }, Fj = (FF, jF) => {
        NF((pF => (0, XF.eb)(pF, vF, FF, jF)))
      }, pj = (FF, jF, pF) => {
        Fj(FF, {
          dx: jF,
          dy: pF
        }), (0, OF.reportAnalyticsClick)({
          id: "hud_layout.edit",
          value: `move:${FF}`
        })
      }, Hj = (FF, jF) => {
        NF((pF => (0, XF.fb)(pF, vF, FF, jF)))
      }, oj = FF => {
        const jF = xF.i[FF];
        return (jF.move || jF.scale) && ("joystick" !== FF || VF) && !(0, kF.A)(FF, WF.hudElements[FF])
      }, vj = FF => xF.i[FF].move && ("joystick" !== FF || VF) && !PF.has(FF), Wj = new Set(xF.m.map((FF => FF.id)).filter((FF => {
        const jF = (0, XF.M)(FF) && !TF.rowIcons.includes(FF) || XF.w[FF].hiddenByDefault && !(0, jj.q)(TF, FF);
        return null === yF || yF.has(FF) || (0, XF.u)(WF.hudElements, FF) && !jF
      }))), tj = {
        present: Wj,
        actionButtons: EF,
        keyNames: dF,
        scaleCaps: RF,
        sizeBesidePreview: BF,
        elements: WF.hudElements,
        selected: tF,
        onSelect: lF,
        rowIconsOpen: qF,
        onRowIconsOpen: gF,
        onScalePreview: (FF, jF) => {
          var pF;
          null === (pF = LF.current) || void 0 === pF || pF.setScale(FF, jF)
        },
        onScale: (FF, jF) => {
          Fj(FF, {
            scale: jF
          }), (0, OF.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `size:${FF}`
          })
        },
        onHidden: (FF, jF) => {
          Fj(FF, {
            hidden: jF
          }), (0, OF.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `${jF?"hide":"show"}:${FF}`
          })
        },
        onReset: FF => {
          Fj(FF, XF.e)
        },
        locked: PF,
        lockable: oj,
        onLocked: Hj,
        note: (jF, pF) => {
          const HF = pF && sF.length > 0 ? FF("hudLayout:overlapsNote", {
            names: (0, xF.y)(sF, EF, FF, dF)
          }) : null;
          if (pF && UF(jF, VF)) return (0, hF.jsxs)(hF.Fragment, {
            children: [HF && (0, hF.jsx)("span", {
              children: HF
            }), (0, hF.jsx)("span", {
              children: FF("hudLayout:floatingJoystickNote")
            }), !BF && (0, hF.jsx)(eF, {})]
          });
          if (HF) return HF;
          const oF = pF && PF.has(jF) ? FF("hudLayout:lockedNote") : null,
            vF = pF && nF.has(jF) ? FF("hudLayout:contextSlotNote") : null;
          if (oF || vF) return (0, hF.jsxs)(hF.Fragment, {
            children: [oF && (0, hF.jsx)("span", {
              children: oF
            }), vF && (0, hF.jsx)("span", {
              children: vF
            })]
          });
          if (pF && (0, kF.A)(jF, WF.hudElements[jF]) && vj(jF)) return FF("hudLayout:rowIconNote");
          const tF = Ip[jF];
          return pF && tF ? FF(tF) : (0, xF.D)(jF) && (0, XF.u)(WF.hudElements, jF) ? FF("hudLayout:inventoryHiddenNote", {
            name: (0, xF.A)(jF, EF, FF, dF)
          }) : null
        }
      };
      return (0, hF.jsxs)("div", {
        ref: fF,
        className: "HudLayoutSettings",
        children: [(0, hF.jsxs)("div", {
          ref: wF,
          className: "HudLayoutBody",
          children: [(0, hF.jsx)("div", {
            className: "HudLayoutOrientation",
            children: FF("landscape" === vF ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
          }), (0, hF.jsx)(Rp, {
            preview: {
              layout: jF,
              orientation: vF,
              selected: tF,
              onSelect: lF,
              onMove: pj,
              canMove: vj,
              actionButtons: EF,
              joystickFixed: VF,
              presence: TF,
              keyNames: dF,
              maxHeight: aF,
              apiRef: LF,
              onMeasured: bF,
              onReady: SF,
              lockable: oj
            },
            quick: {
              layout: WF,
              actionButtons: EF,
              keyNames: dF,
              scaleCaps: RF,
              overlaps: sF,
              onScale: tj.onScale,
              onHidden: tj.onHidden,
              onReset: tj.onReset,
              locked: PF,
              lockable: oj,
              onLocked: Hj
            },
            onFullScreen: () => {
              uF(!0)
            },
            resting: cF,
            onSidePanel: AF
          }), cF && (0, hF.jsx)(gp, {
            layout: jF,
            orientation: vF,
            selected: tF,
            onSelect: lF,
            onMove: pj,
            canMove: vj,
            actionButtons: EF,
            joystickFixed: VF,
            presence: TF,
            keyNames: dF,
            onScale: tj.onScale,
            onHidden: tj.onHidden,
            onReset: tj.onReset,
            locked: PF,
            lockable: oj,
            onLocked: Hj,
            apiRef: LF,
            onClose: rF
          }), (0, hF.jsx)(mp, {
            safe: WF.hudSafe,
            onCommit: FF => {
              NF((jF => (0, XF.hb)(jF, vF, FF)))
            },
            onPreview: FF => {
              var jF;
              null === (jF = LF.current) || void 0 === jF || jF.setSafe(FF)
            }
          }), (0, hF.jsx)(iF.e, {
            label: FF("hudLayout:snapCentre"),
            checked: jF.hudSnapCentre,
            onClick: FF => {
              (0, XF.$)(FF)
            },
            circleInfoText: FF("hudLayout:snapCentreInfo")
          }), (0, hF.jsx)(Jp, {
            ...tj
          }), (0, hF.jsx)(iF.f, {
            label: FF("hudLayout:shape"),
            options: XF.G.map((jF => ({
              value: jF,
              label: FF(`hudLayout:shape_${jF}`)
            }))),
            value: jF.hudShape,
            onChange: FF => {
              NF((jF => ({
                ...jF,
                hudShape: FF
              }))), (0, OF.reportAnalyticsClick)({
                id: "hud_layout.shape",
                value: FF
              })
            }
          }), (0, hF.jsx)(iF.g, {
            name: FF("hudLayout:opacity"),
            min: XF.f,
            max: 1,
            step: .05,
            initValue: jF.hudKeyOpacity,
            format: FF => `${Math.round(100*FF)}%`,
            circleInfoText: FF("hudLayout:opacityInfo"),
            onChange: FF => {
              var jF;
              null === (jF = LF.current) || void 0 === jF || jF.setKeyStyle({
                hudKeyOpacity: FF
              })
            },
            onChangeComplete: FF => {
              (0, XF.Y)(FF), (0, OF.reportAnalyticsClick)({
                id: "hud_layout.edit",
                value: "opacity"
              })
            }
          }), (0, hF.jsx)(sp, {
            colour: jF.hudKeyColour,
            previewApi: LF
          })]
        }), (0, hF.jsx)(zF.H, {
          className: "HudLayoutResetAll",
          analyticsClick: {
            id: "hud_layout.reset_all"
          },
          onClick: () => {
            !async function() {
              const FF = IF.NotificationProvider.showPromptPopup({
                title: "hudLayout:resetAllTitle",
                subtitle: "hudLayout:resetAllSubtitle",
                confirmText: "hudLayout:resetAllConfirm",
                cancelText: "general:cancel",
                destructive: !0
              });
              !0 === await FF.getResult() && (0, XF.Q)()
            }()
          },
          children: FF("hudLayout:resetAll")
        })]
      })
    }
    const Tp = 350;
    const Lp = [function() {
      const {
        t: FF
      } = (0, HF.C)(), [jF, pF] = (0, oF.useState)(!1), vF = (0, oF.useRef)(null);
      return (0, oF.useEffect)((() => {
        var FF;
        jF && (null === (FF = vF.current) || void 0 === FF || FF.scrollIntoView({
          block: "start",
          behavior: "smooth"
        }))
      }), [jF]), (0, hF.jsxs)("div", {
        className: "HudLayoutSection",
        children: [(0, hF.jsx)(MF.e, {
          ref: vF,
          icon: "arrows-up-down-left-right",
          title: FF("hudLayout:title"),
          sub: FF("hudLayout:entrySub"),
          expanded: jF,
          onClick: () => {
            pF(!jF)
          }
        }), jF && (0, hF.jsx)(Mp, {})]
      })
    }, function() {
      const {
        t: FF
      } = (0, HF.C)(), {
        gameState: jF
      } = (0, CF.p)(["gameState"]), pF = (0, YF.l)((0, lF.h)("runningSpeed"), (0, lF.h)("walkingSpeed")), oF = !(0, XF.u)((0, QF.d)().hudElements, "sprint");
      return "inGame" !== jF || pF ? (0, hF.jsx)(iF.e, {
        label: FF("touchSettings:sprintKey"),
        checked: oF,
        onClick: FF => {
          (0, XF.U)("sprint", !FF), (0, OF.reportAnalyticsClick)({
            id: "touch_settings.sprint_key",
            value: FF ? "show" : "hide"
          })
        },
        circleInfoText: FF("touchSettings:sprintKeyInfo")
      }) : null
    }, function() {
      const {
        t: FF
      } = (0, HF.C)(), {
        joystickMode: jF,
        touchSpeedCurve: pF,
        autorun: oF,
        jumpLock: vF,
        touchEdgeGuard: WF
      } = (0, CF.p)(["clientEscMenuOptions"]).clientEscMenuOptions;
      return (0, hF.jsxs)(hF.Fragment, {
        children: [(0, hF.jsx)(iF.f, {
          label: FF("settingsMenu:joystick"),
          options: DF.Db.map((jF => ({
            value: jF,
            label: FF(bF[jF])
          }))),
          value: jF,
          onChange: FF => {
            CF.e.setClientEscMenuOptions({
              joystickMode: FF
            })
          },
          circleInfoText: FF("settingsMenu:joystickInfo")
        }), (0, hF.jsx)(iF.e, {
          label: FF("settingsMenu:preciseWalking"),
          checked: pF,
          onClick: FF => {
            CF.e.setClientEscMenuOptions({
              touchSpeedCurve: FF
            })
          },
          circleInfoText: FF("settingsMenu:preciseWalkingInfo")
        }), (0, hF.jsx)(iF.e, {
          label: FF("settingsMenu:autoRun"),
          checked: oF,
          onClick: FF => {
            CF.e.setClientEscMenuOptions({
              autorun: FF
            })
          },
          circleInfoText: FF("settingsMenu:autoRunInfo")
        }), (0, hF.jsx)(iF.e, {
          label: FF("settingsMenu:jumpLock"),
          checked: vF,
          onClick: FF => {
            CF.e.setClientEscMenuOptions({
              jumpLock: FF
            })
          },
          circleInfoText: FF("settingsMenu:jumpLockInfo")
        }), (0, hF.jsx)(iF.e, {
          label: FF("touchSettings:stopAtEdges"),
          checked: WF,
          onClick: FF => {
            CF.e.setClientEscMenuOptions({
              touchEdgeGuard: FF
            })
          },
          circleInfoText: FF("touchSettings:stopAtEdgesInfo")
        })]
      })
    }, function() {
      return (0, hF.jsx)(RF.b, {})
    }, function() {
      const {
        t: FF
      } = (0, HF.C)(), {
        clientEscMenuOptions: jF
      } = (0, CF.p)(["clientEscMenuOptions"]);
      return (0, mF.c)() ? (0, hF.jsx)(iF.e, {
        label: FF("settingsMenu:vibration"),
        checked: jF.vibration,
        onClick: FF => {
          CF.e.setClientEscMenuOptions({
            vibration: FF
          })
        },
        circleInfoText: FF("settingsMenu:vibrationInfo")
      }) : null
    }];

    function xp() {
      return (0, hF.jsx)(hF.Fragment, {
        children: Lp.map(((FF, jF) => (0, hF.jsx)(FF, {}, jF)))
      })
    }
    var fp = pF(10325),
      ap = pF(10320),
      Vp = pF(1920);

    function Ep() {
      const {
        t: FF
      } = (0, HF.C)(), jF = (0, fp.m)(), pF = ap.c.filter((FF => void 0 !== jF[FF])).length;
      return (0, hF.jsx)("div", {
        className: "ControlsContainer QuickChatPhrasesSection",
        children: (0, hF.jsxs)(Ap, {
          title: FF("quickChat:settingsTitle"),
          defaultOpen: !1,
          children: [ap.c.map(((FF, pF) => (0, hF.jsx)(dp, {
            phraseKey: FF,
            number: pF + 1,
            custom: jF[FF]
          }, FF))), pF > 1 && (0, hF.jsx)(zF.H, {
            className: "QuickChatPhrasesResetAll",
            onClick: fp.f,
            children: FF("quickChat:resetAll")
          })]
        })
      })
    }

    function dp(FF) {
      let {
        phraseKey: jF,
        number: pF,
        custom: vF
      } = FF;
      const {
        t: WF
      } = (0, HF.C)(), tF = WF(jF), KF = null !== vF && void 0 !== vF ? vF : tF, CF = (0, oF.useRef)(null);
      return (0, oF.useEffect)((() => {
        const FF = CF.current;
        return () => {
          var pF;
          FF && (null !== (pF = (0, fp.d)()[jF]) && void 0 !== pF ? pF : tF) === KF && (0, fp.l)(jF, FF.value, tF)
        }
      }), [jF, tF, KF]), (0, hF.jsxs)("div", {
        className: "ControlRow QuickChatPhraseRow",
        children: [(0, hF.jsx)(Vp.e, {
          domRef: CF,
          className: "QuickChatPhraseInput",
          defaultValue: KF,
          maxLength: Fj.kd,
          ariaLabel: WF("quickChat:phraseNumber", {
            number: pF
          }),
          onEnter: () => {
            var FF;
            null === (FF = CF.current) || void 0 === FF || FF.blur()
          },
          onBlur: () => {
            var FF;
            const pF = CF.current;
            pF && ((0, fp.l)(jF, pF.value, tF), pF.value = null !== (FF = (0, fp.d)()[jF]) && void 0 !== FF ? FF : tF)
          }
        }, KF), (0, hF.jsx)(zF.O, {
          className: "QuickChatPhraseReset",
          disabled: void 0 === vF,
          ariaLabel: WF("quickChat:resetPhrase", {
            number: pF
          }),
          onClick: () => {
            (0, fp.h)(jF)
          },
          children: (0, hF.jsx)(LF.e, {
            name: "rotate-left"
          })
        })]
      })
    }
    var np = pF(5469);

    function Bp() {
      const {
        t: FF
      } = (0, HF.C)(), {
        isTouchScreen: jF,
        clientEscMenuOptions: pF,
        gameState: WF
      } = (0, CF.p)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), tF = (0, lF.h)("ezBridging"), KF = (0, lF.h)("ezTowering"), ZF = "inGame" !== WF || !0 === tF, yF = (0, sF.h)(), RF = null !== yF && ("inGame" !== WF || !0 === KF), [, DF] = (0, oF.useReducer)((FF => FF + 1), 0), bF = (0, JF.f)(), [OF, YF] = (0, oF.useState)(np.i);
      return (0, hF.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [bF && (0, hF.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, hF.jsx)("div", {
            children: FF("controller:settingsControlsNote")
          }), (0, hF.jsx)(zF.O, {
            onClick: () => {
              CF.e.set({
                openSettingsCategory: "controller"
              })
            },
            children: FF("controller:settingsOpenController")
          })]
        }), (0, qF.isTouchscreen)() && !(0, qF.isMobile)() ? (0, hF.jsx)(hF.Fragment, {
          children: (0, hF.jsx)(iF.e, {
            label: FF("settingsMenu:useTouchControls"),
            checked: OF,
            onClick: FF => {
              (0, np.e)(FF), YF(FF)
            }
          })
        }) : null, jF && (0, hF.jsx)(xp, {}), (jF || bF) && (0, hF.jsx)(Ep, {}), ZF && (0, hF.jsx)(iF.e, {
          label: FF("settingsMenu:ezBridging"),
          checked: pF.ezBridging,
          onClick: FF => {
            CF.e.setClientEscMenuOptions({
              ezBridging: FF
            })
          },
          circleInfoText: FF("settingsMenu:ezBridgingInfo")
        }), RF && (0, hF.jsx)(iF.e, {
          label: FF("settingsMenu:ezTowering"),
          checked: pF.ezTowering,
          onClick: FF => {
            CF.e.setClientEscMenuOptions({
              ezTowering: FF
            })
          },
          circleInfoText: FF("jump" === yF ? "ezTowering:jumpInfo" : "settingsMenu:ezToweringInfo")
        }), (0, hF.jsx)(iF.e, {
          label: FF("settingsMenu:crouchToggle"),
          checked: pF.crouchIsToggle,
          onClick: FF => {
            CF.e.setClientEscMenuOptions({
              crouchIsToggle: FF
            })
          },
          circleInfoText: FF("settingsMenu:crouchToggleInfo")
        }), (0, hF.jsx)(iF.e, {
          label: FF("settingsMenu:hideUiToggle"),
          checked: pF.hideUiIsToggle,
          onClick: FF => {
            CF.e.setClientEscMenuOptions({
              hideUiIsToggle: FF
            })
          },
          circleInfoText: FF("settingsMenu:hideUiToggleInfo")
        }), "mouseOnly" !== (0, gF.b)() && (0, hF.jsx)(iF.g, {
          name: FF("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: pF.touchscreenSensitivity,
          onChange: FF => {
            CF.e.setClientEscMenuOptions({
              touchscreenSensitivity: FF
            })
          }
        }), !(0, qF.isMobile)() && (0, hF.jsx)(iF.g, {
          name: FF("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: pF.mouseSensitivity,
          onChange: FF => {
            CF.e.setClientEscMenuOptions({
              mouseSensitivity: FF
            })
          }
        }), !(0, qF.isMobile)() && (0, hF.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, hF.jsx)("div", {
            className: "SliderText",
            children: FF("settingsMenu:keyBindings")
          }), vF.d.map((jF => (0, hF.jsx)(Ap, {
            title: FF(jF.name.translationKey, jF.name.params),
            defaultOpen: vF.g.has(jF.id),
            children: jF.actions.map((FF => (0, hF.jsx)(Up, {
              noaAction: FF,
              forceUpdate: DF,
              clashesWith: jF.clashesWith,
              showPadGlyph: bF
            }, FF)))
          }, jF.name.translationKey))), (0, hF.jsx)(zF.H, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, vF.E)(), DF()
            },
            children: FF("controls:resetBindings")
          })]
        })]
      })
    }

    function Ap(FF) {
      let {
        title: jF,
        defaultOpen: pF,
        children: HF
      } = FF;
      const [vF, WF] = (0, oF.useState)(pF);
      return (0, hF.jsxs)("div", {
        className: KF()("ControlsSection", {
          Collapsed: !vF
        }),
        children: [(0, hF.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            WF(!vF)
          },
          children: [(0, hF.jsx)("div", {
            className: "ControlsSectionTitle",
            children: jF
          }), (0, hF.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), vF && (0, hF.jsx)("div", {
          className: "ControlsSectionRows",
          children: HF
        })]
      })
    }

    function Up(FF) {
      let {
        noaAction: jF,
        forceUpdate: pF,
        clashesWith: tF,
        showPadGlyph: CF
      } = FF;
      const {
        t: qF
      } = (0, HF.C)(), gF = (0, yF.b)(jF), [iF, lF] = (0, oF.useState)(!1), [sF, JF] = (0, oF.useState)("controls:clickToEnterNewBinding"), [RF, DF] = (0, oF.useState)(null), [bF, OF] = (0, oF.useState)(null), YF = (0, oF.useRef)(null);
      (0, oF.useEffect)((() => {
        iF && YF.current && YF.current.focus()
      }), [iF]);
      const XF = vF.v[jF].filter((FF => WF.l[FF]));
      let QF = null;
      const mF = [],
        IF = tF.flatMap((FF => {
          var jF, pF;
          return null !== (jF = null === (pF = vF.d.find((jF => jF.id === FF))) || void 0 === pF ? void 0 : pF.actions) && void 0 !== jF ? jF : []
        }));
      for (const HF of IF) {
        if (HF === jF) continue;
        const FF = vF.v[HF];
        for (const jF of FF) XF.includes(jF) && mF.push(qF(vF.x[HF].translationKey, vF.x[HF].params))
      }
      mF.length > 0 && (QF = qF("controls:sharedBindingsWarning") + " ", QF += mF.join(", "));
      const MF = () => {
          lF(!1), DF(null), JF("controls:clickToEnterNewBinding"), OF(null)
        },
        TF = () => "BindingInput_" + jF;
      return (0, hF.jsxs)("div", {
        className: KF()("ControlRow", {
          WarningBorder: null !== QF
        }),
        children: [(0, hF.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, hF.jsxs)("div", {
            className: "ControlName",
            children: [qF(vF.x[jF].translationKey, vF.x[jF].params), CF && gF && (0, hF.jsx)(ZF.d, {
              glyph: gF,
              className: "ControlPadGlyph"
            })]
          }), (0, hF.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, hF.jsxs)("div", {
              className: "ControlBindingsList",
              children: [XF.map((FF => (0, hF.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, hF.jsx)("div", {
                  children: (0, vF.m)(FF)
                }), (0, hF.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const HF = (0, vF.z)(jF, FF);
                    HF.isError() ? OF(HF.asError().message) : OF(null), pF()
                  },
                  children: "\xd7"
                })]
              }, FF))), !iF && (0, hF.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                onClick: () => {
                  lF(!0), OF(null)
                },
                children: (0, hF.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), iF && (0, hF.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, hF.jsxs)("div", {
                className: "InputContainer",
                children: [(0, hF.jsx)("div", {
                  className: "InputOverlay",
                  children: RF ? (0, vF.m)(RF) : (0, hF.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: qF(sF)
                  })
                }), (0, hF.jsx)("input", {
                  ref: YF,
                  id: TF(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: FF => {
                    if ("Escape" === FF.code) return MF(), FF.preventDefault(), void FF.stopPropagation();
                    const jF = FF.code;
                    WF.e.includes(jF) ? (OF(null), DF(jF)) : (OF("controls:keyIsReserved"), DF(null)), FF.preventDefault(), FF.stopPropagation()
                  },
                  onMouseDown: FF => {
                    const jF = "Mouse" + (FF.button + 1);
                    document.activeElement && document.activeElement.id === TF() ? WF.e.includes(jF) ? (OF(null), DF(jF)) : (OF("controls:keyIsReserved"), DF(null)) : JF("controls:enterNewBinding"), FF.stopPropagation()
                  },
                  onBlur: () => {
                    JF("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, hF.jsx)(zF.f, {
                onPointerDown: FF => {
                  FF.preventDefault()
                },
                onClick: () => {
                  (0, vF.b)(jF, RF), pF(), MF()
                },
                className: "ControlBindingAddButton",
                disabled: null === RF,
                children: qF("general:add")
              }), (0, hF.jsx)("div", {
                className: "ControlBindingAddCancel",
                onClick: () => {
                  MF()
                },
                children: "\xd7"
              })]
            }), bF && (0, hF.jsx)("div", {
              className: "ControlBindingError",
              children: qF(bF)
            })]
          })]
        }), QF && (0, hF.jsx)("div", {
          className: "ControlRowWarning",
          children: QF
        })]
      })
    }
  },
  10441: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => WF
    });
    var HF = pF(51),
      oF = pF(1550),
      vF = pF(1429);
    const WF = (0, HF.forwardRef)((function(FF, jF) {
      let {
        icon: pF,
        title: HF,
        sub: WF,
        expanded: tF,
        onClick: KF
      } = FF;
      return (0, vF.jsxs)("button", {
        ref: jF,
        type: "button",
        className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
        "aria-expanded": tF,
        onClick: KF,
        children: [(0, vF.jsx)(oF.e, {
          name: pF,
          className: "FeaturedSettingsEntryIcon"
        }), (0, vF.jsxs)("span", {
          className: "FeaturedSettingsEntryText",
          children: [(0, vF.jsx)("span", {
            className: "FeaturedSettingsEntryTitle",
            children: HF
          }), (0, vF.jsx)("span", {
            className: "FeaturedSettingsEntrySub",
            children: WF
          })]
        }), (0, vF.jsx)("span", {
          className: "FeaturedSettingsEntryChevron",
          children: "\u25be"
        })]
      })
    }))
  },
  10471: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => WF
    });
    var HF = pF(1233),
      oF = pF.n(HF),
      vF = pF(1429);

    function WF(FF) {
      let {
        label: jF,
        value: pF,
        swatches: HF,
        customLabel: WF,
        onChange: tF
      } = FF;
      const KF = !HF.some((FF => FF.colour === pF));
      return (0, vF.jsxs)("div", {
        className: "SettingBox SettingsColourRow",
        children: [(0, vF.jsx)("div", {
          className: "SliderText",
          children: jF
        }), (0, vF.jsxs)("div", {
          className: "SettingsSwatches",
          role: "radiogroup",
          "aria-label": jF,
          children: [HF.map((FF => (0, vF.jsx)("button", {
            type: "button",
            role: "radio",
            "aria-checked": FF.colour === pF,
            "aria-label": FF.label,
            "data-pad-focusable": !0,
            className: oF()("SettingsSwatch", {
              Selected: FF.colour === pF
            }),
            style: {
              background: FF.colour
            },
            onClick: () => {
              tF(FF.colour)
            }
          }, FF.colour))), (0, vF.jsx)("label", {
            className: oF()("SettingsSwatch SettingsSwatchCustom", {
              Selected: KF
            }),
            style: KF ? {
              background: pF
            } : void 0,
            title: WF,
            "data-pad-focusable": !0,
            children: (0, vF.jsx)("input", {
              type: "color",
              "aria-label": WF,
              value: pF,
              onChange: FF => {
                tF(FF.target.value)
              }
            })
          })]
        })]
      })
    }
  },
  10208: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => yF,
      e: () => ZF,
      f: () => CF,
      i: () => JF,
      l: () => RF,
      p: () => gF
    });
    var HF = pF(1912),
      oF = pF(2015);
    const vF = FF => FF >= 56320 && FF <= 57343,
      WF = FF => FF >= 55296 && FF <= 56319,
      tF = (FF, jF) => jF >= 2 && vF(FF.charCodeAt(jF - 1)) && WF(FF.charCodeAt(jF - 2)) ? jF - 2 : Math.max(0, jF - 1),
      KF = (FF, jF) => {
        let pF;
        var HF, oF;
        return pF = FF.start !== FF.end ? jF < 0 ? FF.start : FF.end : jF < 0 ? tF(FF.value, FF.start) : (HF = FF.value, (oF = FF.start) + 1 < HF.length && WF(HF.charCodeAt(oF)) && vF(HF.charCodeAt(oF + 1)) ? oF + 2 : Math.min(HF.length, oF + 1)), {
          value: FF.value,
          start: pF,
          end: pF
        }
      },
      zF = ["text", "search", "url", "email", "tel", "password", "number"],
      CF = FF => !(!(0, oF.d)(FF) || FF.isContentEditable || FF.hasAttribute("data-pad-no-osk")) && (FF instanceof HTMLTextAreaElement || FF instanceof HTMLInputElement && zF.includes(FF.type)),
      qF = FF => null !== FF.selectionStart,
      gF = FF => {
        var jF, pF;
        const {
          value: HF
        } = FF;
        return {
          value: HF,
          start: null !== (jF = FF.selectionStart) && void 0 !== jF ? jF : HF.length,
          end: null !== (pF = FF.selectionEnd) && void 0 !== pF ? pF : HF.length
        }
      },
      iF = (FF, jF, pF) => {
        if (FF.readOnly) return;
        const oF = FF instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(oF, "value").set.call(FF, jF.value), qF(FF) && FF.setSelectionRange(jF.start, jF.end), (0, HF.f)(FF, new InputEvent("input", {
          bubbles: !0,
          inputType: pF
        }))
      };
    let lF = !1;
    const sF = (FF, jF) => !!document.execCommand(FF, !1, jF) || (lF || (lF = !0, console.warn(`execCommand("${FF}") failed; the on-screen keyboard is setting the value directly`)), !1),
      ZF = (FF, jF) => {
        sF("insertText", jF) || iF(FF, function(FF, jF) {
          let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
          const HF = FF.value.slice(0, FF.start),
            oF = FF.value.slice(FF.end);
          let vF = pF < 0 ? jF.length : Math.max(0, pF - HF.length - oF.length);
          vF > 0 && vF < jF.length && WF(jF.charCodeAt(vF - 1)) && vF--;
          const tF = jF.slice(0, vF),
            KF = HF.length + tF.length;
          return {
            value: HF + tF + oF,
            start: KF,
            end: KF
          }
        }(gF(FF), jF, FF.maxLength), "insertText")
      },
      yF = FF => {
        sF("delete") || iF(FF, (FF => {
          const jF = FF.start === FF.end ? tF(FF.value, FF.start) : FF.start;
          return {
            value: FF.value.slice(0, jF) + FF.value.slice(FF.end),
            start: jF,
            end: jF
          }
        })(gF(FF)), "deleteContentBackward")
      },
      JF = (FF, jF) => {
        if (!qF(FF)) return;
        const pF = KF(gF(FF), jF);
        FF.setSelectionRange(pF.start, pF.end)
      },
      RF = FF => {
        qF(FF) && 0 === FF.selectionStart && 0 === FF.selectionEnd && FF.setSelectionRange(FF.value.length, FF.value.length)
      }
  },
  10381: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => KF
    });
    var HF = pF(20),
      oF = pF(2420),
      vF = pF(1571),
      WF = pF(1603),
      tF = pF(5341);
    const KF = async () => {
      if ((0, WF.o)()) {
        if (!0 !== await vF.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            destructive: !0
          }).getResult() || "inGame" !== HF.e.get("gameState")) return
      }
      const FF = await (0, tF.d)();
      "stay" !== FF && "inGame" === HF.e.get("gameState") && ("save" === FF && (0, tF.i)(), (0, oF.f)())
    }
  },
  10383: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => KF,
      i: () => vF,
      l: () => WF,
      m: () => oF,
      n: () => tF
    });
    var HF = pF(2253);
    const oF = "controllerPadShopOpen",
      vF = FF => HF.d.includes(FF),
      WF = FF => Object.values(FF).some((FF => !1 !== FF.canBuy && !FF.isRewardedAd)),
      tF = (FF, jF, pF) => {
        var HF, oF, WF, tF;
        const KF = FF.filter((FF => !vF(FF))),
          zF = null !== jF && FF.includes(jF) ? jF : null;
        return null !== zF && !vF(zF) && pF(zF) ? zF : null !== (HF = null !== (oF = null !== (WF = null !== (tF = KF.find(pF)) && void 0 !== tF ? tF : KF[0]) && void 0 !== WF ? WF : zF) && void 0 !== oF ? oF : FF[0]) && void 0 !== HF ? HF : null
      },
      KF = FF => FF.userInput || FF.isRewardedAd || "boolean" === typeof FF.isSelected ? null : JSON.stringify([FF.image, FF.cost, FF.currency, FF.amount, FF.customTitle, FF.buyButtonText, FF.description, FF.canBuy])
  },
  10408: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => zF,
      f: () => CF
    });
    var HF = pF(51),
      oF = pF(1659),
      vF = pF(2289),
      WF = pF(1625),
      tF = pF(1642),
      KF = pF(1429);
    const zF = () => {
        const FF = (0, WF.s)();
        if ((0, HF.useEffect)((() => {
            (0, WF.k)()
          }), []), !FF) return null;
        const {
          ControllerCategory: jF
        } = FF;
        return (0, KF.jsx)(tF.c, {
          children: (0, KF.jsx)(jF, {})
        })
      },
      CF = () => {
        var FF;
        const jF = (0, WF.s)(),
          [, pF] = (0, HF.useReducer)((FF => FF + 1), 0);
        return (0, oF.h)(vF.c, pF), null !== (FF = null === jF || void 0 === jF ? void 0 : jF.hasActivePad()) && void 0 !== FF && FF
      }
  },
  10200: (FF, jF, pF) => {
    pF.d(jF, {
      B: () => bF,
      F: () => OF,
      I: () => ZF,
      L: () => KF,
      P: () => CF,
      b: () => yF,
      c: () => XF,
      d: () => hF,
      f: () => DF,
      i: () => lF,
      j: () => sF,
      k: () => gF,
      n: () => iF,
      p: () => YF,
      t: () => zF,
      x: () => QF
    });
    var HF = pF(23),
      oF = pF(1912),
      vF = pF(10204),
      WF = pF(10208),
      tF = pF(3463);
    const KF = FF => (0, WF.f)(FF),
      zF = FF => {
        const jF = FF.getBoundingClientRect();
        return {
          x: jF.left + jF.width / 2,
          y: jF.top + jF.height / 2
        }
      },
      CF = (FF, jF, pF) => ({
        bubbles: !0,
        cancelable: !0,
        composed: !0,
        view: window,
        clientX: FF.x,
        clientY: FF.y,
        screenX: FF.x,
        screenY: FF.y,
        button: jF,
        buttons: pF,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: !0
      }),
      qF = (FF, jF) => {
        (0, oF.f)(FF, jF)
      },
      gF = function(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const HF = 0 === pF ? 1 : 2;
        qF(FF, new PointerEvent("pointerdown", CF(jF, pF, HF))), qF(FF, new MouseEvent("mousedown", CF(jF, pF, HF)))
      },
      iF = function(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        qF(FF, new PointerEvent("pointerup", CF(jF, pF, 0))), qF(FF, new MouseEvent("mouseup", CF(jF, pF, 0)))
      },
      lF = function(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        gF(FF, jF, pF), iF(FF, jF, pF), qF(FF, 0 === pF ? new MouseEvent("click", CF(jF, 0, 0)) : new MouseEvent("contextmenu", CF(jF, 2, 0)))
      },
      sF = function(FF, jF, pF) {
        let {
          leaveBelow: HF = null,
          enterBelow: oF = null
        } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        if (FF !== jF) {
          if (null !== FF && void 0 !== FF && FF.isConnected) {
            const oF = {
              ...CF(pF, 0, 0),
              relatedTarget: jF
            };
            qF(FF, new PointerEvent("pointerout", oF)), qF(FF, new MouseEvent("mouseout", oF));
            const vF = FF => !!jF && FF.contains(jF) || !!HF && FF.contains(HF);
            for (let jF = FF; jF && !vF(jF); jF = jF.parentElement) qF(jF, new PointerEvent("pointerleave", {
              ...oF,
              bubbles: !1
            })), qF(jF, new MouseEvent("mouseleave", {
              ...oF,
              bubbles: !1
            }))
          }
          if (jF) {
            const HF = {
              ...CF(pF, 0, 0),
              relatedTarget: FF
            };
            qF(jF, new PointerEvent("pointerover", HF)), qF(jF, new MouseEvent("mouseover", HF));
            const vF = [],
              WF = jF => !(null === FF || void 0 === FF || !FF.isConnected) && jF.contains(FF) || !!oF && jF.contains(oF);
            for (let FF = jF; FF && !WF(FF); FF = FF.parentElement) vF.push(FF);
            for (const FF of vF.reverse()) qF(FF, new PointerEvent("pointerenter", {
              ...HF,
              bubbles: !1
            })), qF(FF, new MouseEvent("mouseenter", {
              ...HF,
              bubbles: !1
            }));
            qF(jF, new PointerEvent("pointermove", CF(pF, 0, 0))), qF(jF, new MouseEvent("mousemove", CF(pF, 0, 0)))
          }
        } else jF && (qF(jF, new PointerEvent("pointermove", CF(pF, 0, 0))), qF(jF, new MouseEvent("mousemove", CF(pF, 0, 0))))
      },
      ZF = FF => {
        HF.l.Hq(vF.h, FF)
      },
      yF = FF => {
        if (KF(FF)) return void ZF(FF);
        const jF = FF.hasAttribute("data-pad-focusable") ? FF.querySelector("a[href]") : null,
          pF = null !== jF && void 0 !== jF ? jF : FF;
        lF(pF, zF(pF))
      },
      JF = ".Dropdown-root.is-open",
      RF = FF => {
        const jF = FF.querySelector(".Dropdown-control");
        return yF(jF), jF
      },
      DF = FF => {
        var jF;
        const pF = null !== (jF = FF.closest(JF)) && void 0 !== jF ? jF : FF.querySelector(JF);
        return pF ? RF(pF) : null
      },
      hF = FF => {
        for (const jF of document.querySelectorAll(JF)) jF.contains(FF) || RF(jF)
      },
      bF = FF => null !== FF.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
      OF = FF => {
        const jF = FF ? document.elementFromPoint(FF.x, FF.y) : null;
        return !(null === jF || void 0 === jF || !jF.closest("[data-pad-repeat]"))
      },
      YF = FF => {
        var jF;
        return null !== (jF = [...FF.querySelectorAll("[data-pad-back]")].find(tF.o)) && void 0 !== jF ? jF : null
      },
      XF = FF => {
        const jF = YF(FF);
        return !!jF && (yF(jF), !0)
      },
      QF = FF => {
        var jF, pF, HF, oF;
        return null !== (jF = null !== (pF = null !== (HF = FF.getAttribute("data-pad-key")) && void 0 !== HF ? HF : FF.getAttribute("href")) && void 0 !== pF ? pF : null === (oF = FF.querySelector("a[href]")) || void 0 === oF ? void 0 : oF.getAttribute("href")) && void 0 !== jF ? jF : null
      }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);