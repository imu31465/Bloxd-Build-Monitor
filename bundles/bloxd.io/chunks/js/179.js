export const id = 179;
export const ids = [179];
export const modules = {
  10057: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => oX
    });
    var fX = CX(23),
      aX = CX(1275),
      nX = CX(5869),
      AX = CX(1373);

    function oX(XX) {
      let {
        note: RX
      } = XX;
      const {
        t: CX
      } = (0, aX.E)(), {
        clientEscMenuOptions: oX
      } = (0, fX.n)(["clientEscMenuOptions"]);
      return (0, AX.jsx)(nX.e, {
        label: CX("touchSettings:actionButtons"),
        checked: oX.touchActionButtons,
        onClick: XX => {
          fX.d.setClientEscMenuOptions({
            touchActionButtons: XX
          })
        },
        circleInfoText: CX("touchSettings:actionButtonsInfo"),
        note: RX
      })
    }
  },
  10047: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => lC,
      h: () => qC
    });
    var fX = CX(1275),
      aX = CX(58),
      nX = CX(2206),
      AX = CX(2214),
      oX = CX(1189),
      iX = CX.n(oX),
      LX = CX(1590),
      cX = CX(23),
      dX = CX(104),
      hX = CX(123),
      PX = CX(5869),
      GX = CX(3460),
      NX = CX(305),
      eX = CX(2220),
      bX = CX(2225),
      QX = CX(10053),
      TX = CX(10057),
      uX = CX(381),
      jX = CX(1373);
    const SX = {
      floating: "settingsMenu:joystickFloating",
      fixed_shown: "settingsMenu:joystickFixed",
      fixed_hidden: "settingsMenu:joystickHidden"
    };
    var zX = CX(1619),
      WX = CX(10063),
      ZX = CX(3500),
      JX = CX(3561);
    var pX = CX(10070);
    var BX = CX(1503),
      VX = CX(10075),
      MX = CX(1549),
      UX = CX(1482),
      FX = CX(10082);

    function xX(XX) {
      let {
        className: RX,
        keepPlace: CX
      } = XX;
      return CX ? (0, jX.jsx)("div", {
        className: iX()(RX, "Placeholder")
      }) : null
    }

    function yX(XX) {
      let {
        id: RX,
        elements: CX,
        actionButtons: aX,
        keyNames: nX,
        className: AX,
        keepPlace: oX,
        onHidden: iX
      } = XX;
      const {
        t: cX
      } = (0, fX.E)();
      if (!FX.i[RX].hide) return (0, jX.jsx)(xX, {
        className: AX,
        keepPlace: oX
      });
      const dX = (0, ZX.w)(CX, RX);
      return (0, jX.jsx)(LX.R, {
        className: AX,
        ariaLabel: cX(dX ? "hudLayout:showElement" : "hudLayout:hideElement", {
          name: (0, FX.w)(RX, aX, cX, nX)
        }),
        pressed: !dX,
        onClick: () => {
          iX(RX, !dX)
        },
        children: (0, jX.jsx)(UX.c, {
          name: dX ? "eye-slash" : "eye"
        })
      })
    }

    function kX(XX) {
      let {
        id: RX,
        elements: CX,
        actionButtons: aX,
        keyNames: nX,
        className: AX,
        keepPlace: oX,
        onlyWhenMoved: iX,
        locked: cX,
        onReset: dX
      } = XX;
      const {
        t: hX
      } = (0, fX.E)(), PX = FX.i[RX], GX = (0, ZX.P)(CX[RX]);
      return !PX.move && !PX.scale || iX && GX ? (0, jX.jsx)(xX, {
        className: AX,
        keepPlace: oX
      }) : (0, jX.jsx)(LX.R, {
        className: AX,
        disabled: GX || cX,
        ariaLabel: hX("hudLayout:resetElement", {
          name: (0, FX.w)(RX, aX, hX, nX)
        }),
        analyticsClick: {
          id: "hud_layout.reset_element",
          value: RX
        },
        onClick: XX => {
          iX && qX(XX.currentTarget), dX(RX)
        },
        children: (0, jX.jsx)(UX.c, {
          name: "rotate-left"
        })
      })
    }

    function mX(XX) {
      let {
        id: RX,
        actionButtons: CX,
        keyNames: aX,
        className: nX,
        keepPlace: AX,
        locked: oX,
        lockable: iX,
        onLocked: cX
      } = XX;
      const {
        t: dX
      } = (0, fX.E)();
      return iX || oX ? (0, jX.jsx)(LX.R, {
        className: nX,
        ariaLabel: dX(oX ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
          name: (0, FX.w)(RX, CX, dX, aX)
        }),
        pressed: oX,
        active: oX,
        analyticsClick: {
          id: "hud_layout.edit",
          value: `${oX?"unlock":"lock"}:${RX}`
        },
        onClick: () => {
          cX(RX, !oX)
        },
        children: (0, jX.jsx)(UX.c, {
          name: oX ? "lock" : "lock-open"
        })
      }) : (0, jX.jsx)(xX, {
        className: nX,
        keepPlace: AX
      })
    }

    function vX(XX) {
      let {
        className: RX,
        open: CX,
        name: aX,
        onToggle: nX
      } = XX;
      const {
        t: AX
      } = (0, fX.E)();
      return (0, jX.jsx)(LX.R, {
        className: RX,
        ariaLabel: AX(CX ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
          name: aX
        }),
        pressed: CX,
        analyticsClick: {
          id: "hud_layout.children",
          value: CX ? "close" : "open"
        },
        onClick: () => {
          nX(!CX)
        },
        children: (0, jX.jsx)(UX.c, {
          name: CX ? "angle-up" : "angle-down"
        })
      })
    }

    function KX(XX, RX) {
      var CX;
      XX.contains(document.activeElement) && RX.focus({
        preventScroll: !0
      }), null === (CX = (0, MX.h)()) || void 0 === CX || CX.handOverPadFocus(XX, RX)
    }

    function qX(XX) {
      const RX = XX.closest("[data-hud-row]"),
        CX = null === RX || void 0 === RX ? void 0 : RX.querySelector(".HudElementRowName");
      return !(!RX || !CX) && (KX(RX, CX), !0)
    }
    const lX = "button:not(:disabled), [role=button]:not([aria-disabled='true'])";

    function YX(XX, RX) {
      return "joystick" === XX && !RX
    }

    function DX() {
      const {
        t: XX
      } = (0, fX.E)();
      return (0, jX.jsx)(LX.R, {
        className: "HudFixJoystickButton",
        analyticsClick: {
          id: "hud_layout.fix_joystick"
        },
        onClick: XX => {
          const RX = XX.currentTarget;
          if (!qX(RX)) {
            const XX = function(XX) {
              var RX, CX;
              const fX = [XX.previousElementSibling, XX.nextElementSibling].find((XX => XX instanceof HTMLElement && XX.matches(lX)));
              return null !== (RX = null !== fX && void 0 !== fX ? fX : null === (CX = XX.closest(".HudLayoutSidePanel, .HudFullScreenToolbar")) || void 0 === CX ? void 0 : CX.querySelector(`:is(${lX}):not(.HudFixJoystickButton)`)) && void 0 !== RX ? RX : null
            }(RX);
            XX && KX(RX, XX)
          }
          cX.d.setClientEscMenuOptions({
            joystickMode: "fixed_shown"
          })
        },
        children: XX("hudLayout:fixJoystick")
      })
    }
    var IX = CX(82),
      wX = CX(1356),
      HX = CX(4334),
      sX = CX(3886),
      OX = CX(10088),
      gX = CX(10095),
      EX = CX(3548),
      tX = CX(3570),
      rX = CX(4389),
      XR = CX(395),
      RR = CX(10099);
    const CR = XX => ({
      [FX.f]: XX
    });

    function fR(XX) {
      let {
        id: RX,
        slot: CX,
        icon: fX,
        label: nX,
        hidden: AX,
        className: oX,
        face: LX
      } = XX;
      const cX = (0, aX.useRef)(null);
      return (0, aX.useLayoutEffect)((() => {
        LX && cX.current && (0, RR.q)(cX.current, LX)
      }), [LX]), (0, jX.jsxs)("div", {
        className: iX()("TouchKeyHit", `TouchSlot${CX}`, oX, {
          HudPreviewGhost: AX.has(RX)
        }),
        ...CR(RX),
        children: [LX && (0, jX.jsx)("div", {
          ref: cX,
          className: iX()("TouchKey", {
            Labelled: LX.classList.contains("Labelled")
          })
        }), !LX && (0, jX.jsxs)("div", {
          className: iX()("TouchKey", {
            Labelled: void 0 !== nX
          }),
          children: [fX && (0, jX.jsx)(UX.c, {
            name: fX
          }), void 0 !== nX && (0, jX.jsx)("span", {
            className: "TouchKeyLabel",
            children: nX
          })]
        })]
      })
    }

    function aR(XX) {
      let {
        item: RX,
        selected: CX
      } = XX;
      const fX = (0, aX.useRef)(null);
      return (0, aX.useLayoutEffect)((() => {
        fX.current && (0, RR.q)(fX.current, RX)
      }), [RX]), (0, jX.jsx)("div", {
        ref: fX,
        className: iX()("InvenItem", {
          Selected: CX
        })
      })
    }
    const nR = {
        emotes: "face-smile",
        perspective: "video",
        scoreboard: "list",
        tasks: "bars",
        cosmetics: "shirt",
        invite: "user-plus",
        settings: "gear"
      },
      AR = XX => void 0 === XX ? {} : {
        style: {
          "--parked": XX
        }
      };

    function oR(XX) {
      let {
        id: RX,
        hidden: CX,
        parked: fX,
        unslotted: aX = !1
      } = XX;
      return (0, jX.jsx)("div", {
        className: iX()("TopRightIcon", tX.l[RX], {
          HudPreviewGhost: CX.has(RX),
          [EX.b]: void 0 !== fX,
          [EX.c]: aX
        }),
        ...AR(fX),
        children: (0, jX.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          ...CR(RX),
          children: (0, jX.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, jX.jsx)(UX.c, {
              name: nR[RX]
            })
          })
        })
      })
    }

    function iR(XX) {
      let {
        portraitPhone: RX,
        icons: CX,
        pinnedIcons: fX,
        hidden: nX,
        moved: AX,
        trayState: oX
      } = XX;
      const LX = RX ? (0, EX.E)(CX) : [],
        cX = CX.filter((XX => "settings" === XX)),
        dX = CX.filter((XX => "settings" !== XX && !LX.includes(XX))).reverse(),
        hX = LX.length > 0 && "gone" === oX,
        PX = [...cX, ...hX ? ["tray"] : [], ...dX].filter((XX => "tray" === XX || nX.has(XX) && !AX.has(XX))),
        GX = XX => {
          const RX = PX.indexOf(XX);
          return RX < 0 ? void 0 : RX
        },
        NX = (XX, RX) => (0, jX.jsx)(oR, {
          id: XX,
          hidden: nX,
          parked: RX ? GX(XX) : void 0,
          unslotted: RX && nX.has(XX) && AX.has(XX)
        }, XX);
      return (0, jX.jsxs)("div", {
        className: iX()("TopRightIcons TouchInGame", {
          Column: RX
        }),
        children: [cX.map((XX => NX(XX, !0))), LX.length > 0 && (0, jX.jsxs)("div", {
          className: iX()("TopRightIcon TopRightTrayToggle Open", {
            [EX.b]: hX
          }),
          ...AR(GX("tray")),
          children: [(0, jX.jsx)("div", {
            className: iX()("UiItemIcon SmallTextBold", {
              HudPreviewGhost: "filled" !== oX
            }),
            children: (0, jX.jsx)("div", {
              className: "ScaleOnHover",
              children: (0, jX.jsx)(UX.c, {
                name: "ellipsis"
              })
            })
          }), (0, jX.jsx)("div", {
            className: "TopRightTray",
            children: LX.map((XX => NX(XX, !1)))
          })]
        }), dX.map((XX => (0, jX.jsxs)(aX.Fragment, {
          children: ["perspective" === XX && null !== fX.rightOfCamera && (0, jX.jsx)(LR, {
            icon: fX.rightOfCamera
          }), NX(XX, !0)]
        }, XX))), null !== fX.leftEnd && (0, jX.jsx)(LR, {
          icon: fX.leftEnd
        })]
      })
    }

    function LR(XX) {
      let {
        icon: RX
      } = XX;
      return (0, jX.jsx)("div", {
        className: "TopRightIcon",
        children: (0, jX.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          children: (0, jX.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, jX.jsx)(UX.c, {
              name: RX
            })
          })
        })
      })
    }

    function cR(XX) {
      let {
        next: RX,
        hidden: CX
      } = XX;
      return (0, jX.jsx)("div", {
        className: iX()("HotBarArrow", RX ? "Next" : "Previous", {
          HudPreviewGhost: CX
        }),
        ...CR("arrows"),
        children: (0, jX.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          children: (0, jX.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, jX.jsx)(UX.c, {
              name: RX ? "caret-right" : "caret-left"
            })
          })
        })
      })
    }

    function dR() {
      return (0, jX.jsx)("div", {
        className: "SocialBarContainer",
        children: (0, jX.jsx)("div", {
          className: "SocialBarOuter",
          children: (0, jX.jsx)("div", {
            className: "SocialBar",
            children: (0, jX.jsx)("div", {
              className: "CondensedSocialBarInner",
              children: (0, jX.jsx)("div", {
                className: "CondensedSectionsContainer",
                children: (0, jX.jsxs)("div", {
                  className: "CondensedSections",
                  children: [(0, jX.jsxs)("div", {
                    className: "CondensedSection CondensedSectionFriendRequests",
                    children: [(0, jX.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, jX.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, jX.jsx)(UX.c, {
                        name: "user-clock"
                      })
                    })]
                  }), (0, jX.jsx)("div", {
                    className: "SocialBarDividerContainer",
                    children: (0, jX.jsx)("div", {
                      className: "SocialBarDivider"
                    })
                  }), (0, jX.jsxs)("div", {
                    className: "CondensedSection CondensedSectionOnlineFriends",
                    children: [(0, jX.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, jX.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, jX.jsx)(UX.c, {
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
    const hR = [{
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

    function PR(XX) {
      let {
        ghost: RX
      } = XX;
      const {
        t: CX
      } = (0, fX.E)();
      return (0, jX.jsx)("div", {
        className: iX()("EffectInfosWrapper", {
          HudPreviewGhost: RX
        }),
        ...CR("effects"),
        children: hR.map((XX => {
          let {
            icon: RX,
            labelKey: fX,
            level: aX,
            leftMs: nX
          } = XX;
          return (0, jX.jsxs)("div", {
            className: "EffectInfo",
            children: [(0, jX.jsx)("span", {
              className: "EffectInfoIcon HudPreviewEffectIcon",
              children: (0, jX.jsx)(UX.c, {
                name: RX
              })
            }), (0, jX.jsxs)("div", {
              className: iX()("EffectInfoRightSide", {
                Untimed: null === nX
              }),
              children: [(0, jX.jsxs)("div", {
                className: "EffectInfoNameWrapper",
                children: [(0, jX.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: CX(fX)
                }), aX > 1 && (0, jX.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: (0, XR.bb)(aX)
                })]
              }), null !== nX && (0, jX.jsx)("div", {
                className: "EffectInfoDuration SmallTextLight",
                children: (0, XR.tb)(nX)
              })]
            })]
          }, fX)
        }))
      })
    }
    const GR = {
        J: "JumpKey",
        C: "CrouchKey"
      },
      NR = {
        P: {
          icon: "crosshairs",
          labelKey: "touchKeys:scope"
        },
        X: {
          icon: "feather-pointed",
          labelKey: "touchKeys:fly"
        }
      },
      eR = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      bR = {
        0: "swords",
        1: "hammer",
        2: "cube",
        3: "cubes",
        5: "cookie"
      };

    function QR(XX) {
      let {
        presence: RX,
        portraitPhone: CX,
        hidden: aX,
        actionButtons: nX,
        joystickFixed: AX,
        keysAbove: oX,
        auraBar: LX,
        trayState: cX,
        moved: hX
      } = XX;
      const {
        t: PX
      } = (0, fX.E)(), {
        faces: GX,
        items: NX
      } = RX, eX = XX => ({
        HudPreviewGhost: (0, FX.H)(XX).some((XX => aX.has(XX)))
      });
      return (0, jX.jsxs)("div", {
        className: "InGameUi HudPreviewInGameUi",
        children: [(0, jX.jsx)("div", {
          className: "InGameHeaderContainer Touchscreen",
          children: (0, jX.jsxs)("div", {
            className: "InGameHeader",
            children: [(0, jX.jsx)("div", {
              className: "InGameHeaderLogo",
              children: "bloxd.io"
            }), (0, jX.jsx)("div", {
              className: "InGameHeaderSpacer"
            }), (0, jX.jsx)("div", {
              className: "InGameHeaderGameName",
              children: PX("hudLayout:previewGameName")
            })]
          })
        }), (0, jX.jsx)("div", {
          className: "TopLeftElements",
          children: (0, jX.jsx)("div", {
            className: "InGameHeaderAndChat",
            children: (0, jX.jsxs)("div", {
              className: "Chat",
              children: [(0, jX.jsx)("div", {
                className: "ChatMessages HideScrollbar",
                children: [PX("hudLayout:previewChatLine"), PX("hudLayout:previewChatJoined", {
                  name: "Arthur"
                }), PX("hudLayout:previewChatJoined", {
                  name: "Alex"
                })].map((XX => (0, jX.jsx)("div", {
                  className: "MessageWrapper",
                  children: (0, jX.jsx)("div", {
                    className: "TextFromServer",
                    children: (0, jX.jsx)("div", {
                      className: "IndividualText",
                      children: XX
                    })
                  })
                }, XX)))
              }), (0, jX.jsxs)("div", {
                className: "ChatIcons",
                children: [(0, jX.jsx)("button", {
                  type: "button",
                  tabIndex: -1,
                  className: iX()("ChatIconWrapper SmallTextLight", eX("chat")),
                  ...CR("chat"),
                  children: (0, jX.jsx)(UX.c, {
                    name: "comment-dots",
                    className: "ChatIcon"
                  })
                }), (0, jX.jsx)("div", {
                  className: "QuickChat",
                  children: (0, jX.jsx)("button", {
                    type: "button",
                    tabIndex: -1,
                    className: iX()("QuickChatIconWrapper SmallTextLight", eX("quickChat")),
                    ...CR("quickChat"),
                    children: (0, jX.jsx)(UX.c, {
                      name: "comment-smile",
                      className: "QuickChatIcon"
                    })
                  })
                })]
              })]
            })
          })
        }), (0, jX.jsx)("div", {
          className: "RightElements RightElementsTouchscreen",
          children: (0, jX.jsxs)("div", {
            className: "TopRightElements",
            children: [(0, jX.jsx)("div", {
              className: "TopRightElementsLeft",
              children: (0, jX.jsx)("div", {
                className: "TopRightIconsContainer",
                ...CR("menu"),
                children: (0, jX.jsx)(iR, {
                  portraitPhone: CX,
                  icons: RX.rowIcons,
                  pinnedIcons: RX.pinnedIcons,
                  hidden: aX,
                  trayState: cX,
                  moved: hX
                })
              })
            }), dX.featureFlags.useSocialFeatures && (0, jX.jsx)("div", {
              className: "TopRightElementsRight",
              children: (0, jX.jsx)(dR, {})
            })]
          })
        }), (0, jX.jsx)("div", {
          className: "HudPreviewCrosshair"
        }), (0, jX.jsx)("div", {
          className: "TouchInteractHit HudPreviewInteract",
          children: (0, jX.jsxs)("div", {
            className: "TouchInteractKey",
            ...CR("interact"),
            children: [(0, jX.jsx)("div", {
              className: "TouchInteractIcon",
              children: (0, jX.jsx)(UX.c, {
                name: "hand-back-point-up"
              })
            }), (0, jX.jsx)("div", {
              children: PX("hudLayout:previewInteract")
            })]
          })
        }), (0, jX.jsx)("div", {
          className: "BottomCentre",
          children: (0, jX.jsxs)("div", {
            className: "BottomElements",
            children: [(0, jX.jsx)("div", {
              className: "BottomLeftElements Touch",
              children: (0, jX.jsx)(PR, {
                ghost: aX.has("effects")
              })
            }), (0, jX.jsxs)("div", {
              className: "BottomMiddleElements",
              children: [(0, jX.jsx)("div", {
                className: "BottomScreenStatBarList",
                ...CR("hotbar"),
                children: (0, jX.jsx)("div", {
                  className: "BottomScreenStatBarWrapper",
                  children: (0, jX.jsxs)("div", {
                    className: "BottomScreenStatBarBackground",
                    children: [(0, jX.jsx)("div", {
                      className: "BottomScreenStatBar HealthBar",
                      style: {
                        transform: "scaleX(0.8)",
                        transformOrigin: "left center"
                      }
                    }), (0, jX.jsxs)("div", {
                      className: "BottomScreenStatBarText SmallTextBold",
                      children: [(0, jX.jsx)(UX.c, {
                        name: "heart"
                      }), " 80/100"]
                    })]
                  })
                })
              }), LX && (0, jX.jsxs)("div", {
                className: "AuraBarWrapper",
                children: [(0, jX.jsxs)("div", {
                  className: "AuraBarLabel SmallTextBold",
                  children: [(0, jX.jsx)("img", {
                    className: "AuraBarLabelImage",
                    src: (0, rX.f)("glint"),
                    alt: ""
                  }), (0, jX.jsx)("div", {
                    className: "AuraBarLabelText",
                    children: "0"
                  })]
                }), (0, jX.jsx)("div", {
                  className: "AuraBar",
                  children: (0, jX.jsx)("div", {
                    className: "AuraBarBackground",
                    style: {
                      width: "40%"
                    }
                  })
                })]
              }), (0, jX.jsx)("div", {
                className: "HotBarRow",
                children: (0, jX.jsx)("div", {
                  className: iX()("HotBarContainer Touch", {
                    KeysAbove: oX
                  }),
                  children: (0, jX.jsxs)("div", {
                    className: "HotBar",
                    ...CR("hotbar"),
                    children: [(0, jX.jsxs)("div", {
                      className: iX()("TouchInventoryKeys", {
                        NoAuraBar: !LX
                      }),
                      children: [(0, jX.jsx)("div", {
                        className: iX()("TouchInventoryKey ShopKey", eX("shop"), {
                          Hidden: !RX.shop
                        }),
                        ...CR("shop"),
                        children: (0, jX.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, jX.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, jX.jsx)(UX.c, {
                              name: "cart-shopping"
                            })
                          })
                        })
                      }), (0, jX.jsx)("div", {
                        className: iX()("TouchInventoryKey BagKey", eX("bag"), {
                          Hidden: !RX.bag
                        }),
                        ...CR("bag"),
                        children: (0, jX.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, jX.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, jX.jsx)(UX.c, {
                              name: "backpack"
                            })
                          })
                        })
                      })]
                    }), (0, jX.jsx)(cR, {
                      next: !1,
                      hidden: aX.has("arrows")
                    }), (0, jX.jsxs)("div", {
                      className: "HotBarGameItemsContainer",
                      children: [null !== NX && NX.map(((XX, RX) => (0, jX.jsx)(aR, {
                        item: XX,
                        selected: XX.classList.contains("Selected")
                      }, RX))), null === NX && eR.map((XX => {
                        const RX = bR[XX];
                        return (0, jX.jsx)("div", {
                          className: iX()("InvenItem", {
                            Selected: 0 === XX
                          }),
                          children: RX && (0, jX.jsx)("div", {
                            className: "HudPreviewItem",
                            children: (0, jX.jsx)(UX.c, {
                              name: RX
                            })
                          })
                        }, XX)
                      }))]
                    }), (0, jX.jsx)(cR, {
                      next: !0,
                      hidden: aX.has("arrows")
                    })]
                  })
                })
              })]
            }), (0, jX.jsx)("div", {
              className: "BottomRightElements",
              children: (0, jX.jsxs)("div", {
                className: "TouchComponentsButtons",
                children: [null !== GX && RR.k.map((XX => {
                  const RX = GX[XX];
                  return RX && (0, jX.jsx)(fR, {
                    id: RR.g[XX],
                    slot: XX,
                    face: RX,
                    className: GR[XX],
                    hidden: aX
                  }, XX)
                })), (0, RR.v)(RX, nX).map((XX => (0, jX.jsx)(fR, {
                  id: RR.g[XX],
                  slot: XX,
                  icon: NR[XX].icon,
                  label: PX(NR[XX].labelKey),
                  className: "HudPreviewContextSlot",
                  hidden: aX
                }, XX))), null === GX && (0, jX.jsxs)(jX.Fragment, {
                  children: [(0, jX.jsx)(fR, {
                    id: "jump",
                    slot: "J",
                    icon: "arrow-up-from-line",
                    className: "JumpKey",
                    hidden: aX
                  }), (0, jX.jsx)(fR, {
                    id: "crouch",
                    slot: "C",
                    icon: "arrow-down-to-line",
                    className: "CrouchKey",
                    hidden: aX
                  }), nX && (0, jX.jsxs)(jX.Fragment, {
                    children: [(0, jX.jsx)(fR, {
                      id: "attack",
                      slot: "A",
                      icon: "swords",
                      hidden: aX
                    }), (0, jX.jsx)(fR, {
                      id: "use",
                      slot: "U",
                      icon: "hand-back-point-up",
                      hidden: aX
                    })]
                  }), (0, RR.n)(nX).map((XX => (0, jX.jsx)(fR, {
                    id: RR.g[XX],
                    slot: XX,
                    icon: NR[XX].icon,
                    label: PX(NR[XX].labelKey),
                    hidden: aX
                  }, XX))), (0, jX.jsx)(fR, {
                    id: "game",
                    slot: "G",
                    icon: "bolt",
                    hidden: aX
                  }), (0, jX.jsx)(fR, {
                    id: "zoom",
                    slot: "Z",
                    icon: "magnifying-glass-plus",
                    hidden: aX
                  }), (0, jX.jsx)(fR, {
                    id: "drop",
                    slot: "D",
                    icon: "hand-holding-box",
                    hidden: aX
                  })]
                })]
              })
            })]
          })
        }), (0, jX.jsxs)("div", {
          className: "TouchMovementWrapper",
          children: [(0, jX.jsx)("div", {
            className: "JoystickZone HudPreviewJoystickZone",
            children: (0, jX.jsxs)("div", {
              className: iX()("Joystick Resting HudPreviewJoystick", {
                Floating: !AX
              }),
              ...CR("joystick"),
              children: [(0, jX.jsx)("div", {
                className: "JoystickBase"
              }), (0, jX.jsx)("div", {
                className: "JoystickKnob"
              })]
            })
          }), RX.sprint && (0, jX.jsx)("div", {
            className: iX()("TouchSprintHit", eX("sprint"), {
              AtHome: !AX
            }),
            ...CR("sprint"),
            children: (0, jX.jsx)("div", {
              className: "TouchKey TouchSprintKey Lit",
              children: (0, jX.jsx)(UX.c, {
                name: "person-running"
              })
            })
          })]
        })]
      })
    }

    function TR() {
      const [XX, RX] = (0, aX.useState)({}), CX = (0, aX.useCallback)((XX => {
        RX((RX => [...new Set([...Object.keys(RX), ...Object.keys(XX)])].every((CX => RX[CX] === XX[CX])) ? RX : XX))
      }), []);
      return [XX, CX]
    }
    const uR = .05;

    function jR(XX) {
      var RX;
      let {
        selected: CX,
        layout: aX,
        actionButtons: nX,
        keyNames: AX,
        overlaps: oX,
        scaleCaps: cX,
        joystickFixed: dX,
        onScale: hX,
        onHidden: PX,
        onReset: GX,
        locked: NX,
        lockable: eX,
        onLocked: bX,
        extra: QX
      } = XX;
      const {
        t: TX
      } = (0, fX.E)(), uX = CX ? FX.i[CX] : null, SX = null !== CX && NX.has(CX), zX = CX ? (0, ZX.F)(aX.hudElements, CX)[2] : 1, WX = null !== (RX = CX && cX[CX]) && void 0 !== RX ? RX : ZX.g, JX = XX => {
        CX && hX(CX, Math.min(WX, Math.round(100 * (zX + .1 * XX)) / 100))
      };
      return (0, jX.jsxs)(jX.Fragment, {
        children: [(0, jX.jsxs)("div", {
          className: iX()("HudQuickName SmallTextBold", {
            Overlap: oX.length > 0
          }),
          children: [oX.length > 0 && (0, jX.jsx)(UX.c, {
            name: "triangle-exclamation"
          }), uX ? (0, FX.w)(uX.id, nX, TX, AX) : TX("hudLayout:fullScreenHint"), oX.length > 0 && (0, jX.jsx)("span", {
            className: "HudQuickOverlap",
            children: TX("hudLayout:overlapsShort", {
              names: (0, FX.s)(oX, nX, TX, AX)
            })
          })]
        }), (null === uX || void 0 === uX ? void 0 : uX.scale) && (0, jX.jsxs)("div", {
          className: "HudQuickSize",
          children: [(0, jX.jsx)(LX.R, {
            disabled: SX || zX <= ZX.j,
            ariaLabel: TX("hudLayout:smaller"),
            onClick: () => {
              JX(-1)
            },
            children: (0, jX.jsx)(UX.c, {
              name: "minus"
            })
          }), (0, jX.jsx)("span", {
            className: "HudQuickSizeValue",
            children: `${Math.round(100*zX)}%`
          }), (0, jX.jsx)(LX.R, {
            disabled: SX || zX >= WX,
            ariaLabel: TX("hudLayout:larger"),
            onClick: () => {
              JX(1)
            },
            children: (0, jX.jsx)(UX.c, {
              name: "plus"
            })
          })]
        }), (uX || QX) && (0, jX.jsxs)("div", {
          className: "HudQuickActions",
          children: [uX && (0, jX.jsxs)(jX.Fragment, {
            children: [(0, jX.jsx)(mX, {
              id: uX.id,
              actionButtons: nX,
              keyNames: AX,
              locked: SX,
              lockable: eX(uX.id),
              onLocked: bX
            }), (0, jX.jsx)(yX, {
              id: uX.id,
              elements: aX.hudElements,
              actionButtons: nX,
              keyNames: AX,
              onHidden: PX
            }), (0, jX.jsx)(kX, {
              id: uX.id,
              elements: aX.hudElements,
              actionButtons: nX,
              keyNames: AX,
              locked: SX,
              onReset: GX
            }), YX(uX.id, dX) && (0, jX.jsx)(DX, {})]
          }), QX]
        })]
      })
    }
    var SR = CX(1200),
      zR = CX(5097);
    const WR = "HudPreviewDoc",
      ZR = {
        hotbar: "TouchHotbar",
        keysAbove: "TouchHotbarKeysAbove",
        hasShop: "TouchHotbarHasShop",
        hasBag: "TouchHotbarHasBag"
      },
      JR = new Set([WR, ...Object.values(ZR)]),
      pR = new Set(ZX.z.map(tX.x)),
      BR = new Set(tX.i),
      VR = 'style, link[rel="stylesheet"]';

    function MR(XX, RX, CX, fX) {
      const aX = new Map,
        nX = new Set,
        AX = new URL(XX.baseURI).origin,
        oX = RX => {
          var CX;
          if ("LINK" !== RX.nodeName) return !0;
          const fX = null === (CX = RX.getAttribute("href")) || void 0 === CX ? void 0 : CX.trim();
          if (!fX) return !1;
          try {
            return new URL(fX, XX.baseURI).origin === AX
          } catch {
            return !1
          }
        };
      let iX = null;
      const LX = () => {
          iX !== (0 === nX.size) && (iX = 0 === nX.size, null === fX || void 0 === fX || fX(iX))
        },
        cX = XX => {
          const RX = XX.cloneNode(!0);
          if ("LINK" === RX.tagName) {
            nX.add(RX);
            const XX = () => {
              nX.delete(RX), LX()
            };
            RX.addEventListener("load", XX), RX.addEventListener("error", XX), CX && RX.addEventListener("load", CX)
          }
          return RX
        },
        dX = () => {
          const fX = function(XX) {
              const RX = [...XX.body.children].filter((XX => XX.matches(VR)));
              return [...XX.head.querySelectorAll(VR), ...RX]
            }(XX).filter(oX),
            AX = new Set(fX);
          for (const [XX, RX] of aX) AX.has(XX) || (RX.remove(), aX.delete(XX), nX.delete(RX));
          let iX = null;
          for (let XX = fX.length - 1; XX >= 0; XX--) {
            const nX = fX[XX];
            let AX = aX.get(nX);
            AX ? "STYLE" === nX.tagName && AX.textContent !== nX.textContent && (AX.textContent = nX.textContent, null === CX || void 0 === CX || CX()) : (AX = cX(nX), aX.set(nX, AX), RX.head.insertBefore(AX, iX)), iX = AX
          }
          LX()
        };
      dX();
      const hX = new MutationObserver(dX);
      return hX.observe(XX.head, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), hX.observe(XX.body, {
        childList: !0
      }), () => {
        hX.disconnect()
      }
    }

    function UR(XX, RX, CX) {
      let {
        keysAbove: fX
      } = CX;
      const aX = [...XX.documentElement.classList].filter((XX => !JR.has(XX) && !BR.has(XX))),
        nX = [...RX.documentElement.classList].filter((XX => BR.has(XX))),
        AX = [WR, ZR.hotbar, ZR.hasShop, ZR.hasBag];
      fX && AX.push(ZR.keysAbove), RX.documentElement.className = [...aX, ...AX, ...nX].join(" ")
    }
    const FR = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"];

    function xR(XX, RX, CX, fX, aX) {
      const nX = (0, ZX.C)(CX, fX, "joystick"),
        AX = (0, tX.z)((0, tX.J)(CX, fX, aX), fX),
        oX = AX.classes.filter((XX => !pR.has(XX))),
        iX = RX.documentElement,
        LX = CX.hudLayouts[fX].hudSafe,
        cX = (0, tX.D)(LX, window.innerWidth, window.innerHeight, yR(), LX ? (0, tX.L)(RX) : 0);
      (0, tX.P)({
        ...AX,
        classes: oX
      }, {
        vars: iX,
        safe: iX,
        classes: iX
      }), iX.style.setProperty("--preview-joystick-shift-left", `${cX[3]}px`), iX.style.setProperty("--preview-joystick-shift-bottom", `${cX[2]}px`), iX.style.setProperty("--preview-joystick-scale", String(nX[2])), (0, zR.g)(iX, RX, CX, fX);
      for (const dX of FR) iX.style.setProperty(dX, XX.documentElement.style.getPropertyValue(dX) || "0px")
    }

    function yR() {
      return (0, tX.I)(cX.d.get("notchSize"), window.innerWidth, window.innerHeight)
    }

    function kR(XX) {
      return (0, tX.t)(yR(), (0, tX.L)(XX))
    }

    function mR(XX, RX, CX) {
      const fX = XX.documentElement.style,
        aX = (0, tX.F)(RX),
        nX = fX.getPropertyValue(aX);
      try {
        return CX((XX => {
          fX.setProperty(aX, String(XX))
        }))
      } finally {
        "" === nX ? fX.removeProperty(aX) : fX.setProperty(aX, nX)
      }
    }

    function vR(XX, RX) {
      const [CX, fX] = mR(XX, "hotbar", (RX => {
        const CX = CX => {
          var fX, aX;
          return RX(CX), null !== (fX = null === (aX = XX.querySelector(".HotBarGameItemsContainer")) || void 0 === aX ? void 0 : aX.getBoundingClientRect().width) && void 0 !== fX ? fX : 0
        };
        return [CX(1), CX(ZX.g)]
      }));
      return CX <= 0 ? ZX.g : Math.min(ZX.g, Math.max(1, Math.floor(fX / CX / RX + 1e-6) * RX))
    }
    const KR = 3,
      qR = .5,
      lR = XX => XX.right - XX.left;
    const YR = (XX, RX) => Math.abs((0, OX.b)(XX).x - (0, OX.b)(RX).x) + Math.abs((0, OX.b)(XX).y - (0, OX.b)(RX).y) + Math.abs(lR(XX) - lR(RX));

    function DR(XX, RX, CX, fX, aX) {
      let {
        canKeep: nX = () => !0,
        passes: AX = KR,
        before: oX
      } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
      const iX = RX.hudLayouts[CX].hudLocked.filter(nX);
      if (0 === iX.length) return RX;
      const LX = [...FX.c].filter((fX => !iX.includes(fX) && (0, ZX.C)(XX, CX, fX).join() === (0, ZX.C)(RX, CX, fX).join())),
        cX = XX => {
          const RX = (0, OX.K)(LX.flatMap((RX => XX[RX] ? [XX[RX]] : [])));
          return {
            ...XX,
            cluster: null !== RX && void 0 !== RX ? RX : void 0
          }
        };
      let dX = null;
      const hX = XX => {
          dX = XX;
          const RX = aX(XX);
          return RX && {
            ...RX,
            boxes: cX(RX.boxes)
          }
        },
        PX = oX ? {
          ...oX,
          boxes: cX(oX.boxes)
        } : hX(XX),
        GX = PX && hX(RX);
      if (!PX || !GX) return RX;
      const NX = PX.boxes;
      let eX = GX.boxes;
      const bX = PX.keysAbove !== GX.keysAbove,
        QX = bX || Boolean(PX.shopAlone) !== Boolean(GX.shopAlone),
        TX = new Set(iX.filter((XX => !(0, FX.A)(XX) || !("bag" === XX ? bX : QX))));
      let uX = RX;
      for (let zX = 0; zX < AX && TX.size > 0; zX++) {
        var jX, SX;
        const XX = new Map;
        for (const RX of TX) {
          const aX = NX[RX],
            nX = eX[RX],
            AX = aX && nX ? IR(RX, (0, ZX.C)(uX, CX, RX), aX, nX, fX) : null;
          AX ? XX.set(RX, AX) : TX.delete(RX)
        }
        if (0 === XX.size) break;
        let aX = uX;
        for (const [RX, fX] of XX) aX = (0, ZX.pb)(aX, CX, RX, fX);
        const nX = null === (jX = hX(aX)) || void 0 === jX ? void 0 : jX.boxes;
        if (!nX) return RX;
        let AX = uX;
        for (const [RX, fX] of XX) {
          const XX = nX[RX];
          XX && YR(NX[RX], XX) < YR(NX[RX], eX[RX]) - qR ? AX = (0, ZX.pb)(AX, CX, RX, fX) : TX.delete(RX)
        }
        if (AX === uX) break;
        const oX = [...XX.keys()].every((XX => TX.has(XX)));
        uX = oX ? aX : AX;
        const iX = oX ? nX : null === (SX = hX(uX)) || void 0 === SX ? void 0 : SX.boxes;
        if (!iX) return RX;
        eX = iX
      }
      return dX !== uX && aX(uX), uX
    }

    function IR(XX, RX, CX, fX, aX) {
      let [nX, AX, oX] = RX;
      const iX = ZX.y[XX],
        LX = {};
      iX.scale && lR(fX) > 0 && Math.abs(lR(CX) - lR(fX)) > qR && (LX.scale = Math.max(ZX.j, Math.min(ZX.g, oX * lR(CX) / lR(fX))));
      const cX = (0, OX.b)(CX).x - (0, OX.b)(fX).x,
        dX = (0, OX.b)(CX).y - (0, OX.b)(fX).y;
      return iX.move && (Math.abs(cX) > qR || Math.abs(dX) > qR) && (LX.dx = nX + cX / aX.width, LX.dy = AX + dX / aX.height), void 0 === LX.scale && void 0 === LX.dx ? null : LX
    }
    let wR = 0;

    function HR() {
      return wR > 0
    }
    const sR = XX => 0 === XX.dx && 0 === XX.dy,
      OR = .001,
      gR = XX => Math.abs(XX.dx) >= 5e-4 || Math.abs(XX.dy) >= 5e-4 ? XX : {
        dx: XX.dx,
        dy: XX.dy < 0 ? -.001 : OR
      };

    function ER(XX) {
      let {
        preview: RX,
        stageRef: CX,
        ringRef: fX,
        centreLineRef: nX,
        snapCentre: AX,
        ready: oX,
        measure: iX,
        k: LX,
        viewport: cX,
        boxes: dX,
        pieces: hX,
        selected: PX,
        insets: GX,
        layout: NX,
        canMove: eX,
        onSelect: bX,
        onMove: QX
      } = XX;
      const TX = (0, aX.useRef)(null),
        uX = (0, aX.useCallback)((() => null !== TX.current), []),
        jX = (XX, RX) => {
          if (!RX) return null;
          const CX = (0, OX.b)(XX.origin),
            fX = (0, OX.b)(RX),
            aX = (XX.to.dx - XX.from.dx) * cX.width,
            nX = (XX.to.dy - XX.from.dy) * cX.height,
            AX = RX.right - RX.left,
            oX = RX.bottom - RX.top;
          return {
            skew: {
              x: fX.x - CX.x - aX,
              y: fX.y - CX.y - nX
            },
            box: {
              left: CX.x - AX / 2,
              top: CX.y - oX / 2,
              right: CX.x + AX / 2,
              bottom: CX.y + oX / 2
            }
          }
        },
        SX = (XX, CX) => {
          var aX;
          const AX = TX.current;
          if (!AX || AX.pointerId !== XX.pointerId) return;
          TX.current = null, null === (aX = nX.current) || void 0 === aX || aX.classList.remove("Shown", "Snapped");
          const oX = fX.current;
          if (oX && null !== AX.ringStyle && oX.setAttribute("style", AX.ringStyle), CX && AX.moved) {
            const XX = sR(AX.to) ? null : iX(AX.id),
              RX = XX ? (0, OX.J)(XX, (0, OX.I)(cX.width, cX.height, GX)) : {
                x: 0,
                y: 0
              },
              CX = {
                dx: AX.to.dx + RX.x / cX.width,
                dy: AX.to.dy + RX.y / cX.height
              },
              fX = sR(AX.to) ? CX : gR(CX);
            QX(AX.id, fX.dx, fX.dy)
          } else RX(AX.id, null), CX && AX.tapPick && bX(AX.tapPick)
        };
      return {
        busy: uX,
        handlers: {
          onPointerDown: XX => {
            var RX;
            if (!oX || TX.current || !XX.target.closest(".HudPreviewHandle")) return;
            const fX = CX.current.getBoundingClientRect(),
              aX = {
                x: (XX.clientX - fX.left) / LX,
                y: (XX.clientY - fX.top) / LX
              },
              nX = (0, OX.E)(aX, hX, 40 / LX),
              AX = null !== PX ? FX.n.get(PX) : void 0,
              iX = void 0 !== AX && null !== (0, OX.E)(aX, hX.filter((XX => {
                let {
                  id: RX
                } = XX;
                return AX.has(RX)
              })), 40 / LX),
              cX = "menu" === PX && void 0 !== dX.menu && (0, OX.f)(dX.menu, aX) && ("menu" === nX || null !== nX && (0, EX.x)(nX, NX.hudElements[nX])),
              GX = iX ? PX : cX ? "menu" : null,
              QX = null !== GX,
              uX = null !== GX && void 0 !== GX ? GX : nX;
            if (!uX) return;
            if (function(XX) {
                wR++;
                const RX = CX => {
                  CX.pointerId === XX && (wR = Math.max(0, wR - 1), window.removeEventListener("pointerup", RX, !0), window.removeEventListener("pointercancel", RX, !0))
                };
                window.addEventListener("pointerup", RX, !0), window.addEventListener("pointercancel", RX, !0)
              }(XX.pointerId), !eX(uX)) return void bX(QX && nX ? nX : uX);
            bX(uX);
            const [jX, SX] = null !== (RX = NX.hudElements[uX]) && void 0 !== RX ? RX : [0, 0], zX = {
              dx: jX,
              dy: SX
            }, WX = {
              skew: {
                x: 0,
                y: 0
              },
              box: dX[uX]
            };
            TX.current = {
              id: uX,
              pointerId: XX.pointerId,
              startX: XX.clientX,
              startY: XX.clientY,
              origin: dX[uX],
              from: zX,
              to: zX,
              moved: !1,
              home: sR(zX) ? {
                centre: (0, OX.b)(dX[uX]),
                anchor: WX
              } : null,
              away: sR(zX) ? null : WX,
              anchor: WX,
              ringStyle: null,
              tapPick: QX ? nX : null
            }, XX.currentTarget.setPointerCapture(XX.pointerId)
          },
          onPointerMove: XX => {
            const CX = TX.current;
            if (!CX || CX.pointerId !== XX.pointerId) return;
            const aX = XX.clientX - CX.startX,
              oX = XX.clientY - CX.startY;
            if (!CX.moved && Math.hypot(aX, oX) < 5) return;
            const dX = !CX.moved;
            var hX, PX;
            (CX.moved = !0, dX) && (CX.ringStyle = null !== (hX = null === (PX = fX.current) || void 0 === PX ? void 0 : PX.getAttribute("style")) && void 0 !== hX ? hX : null);
            const NX = (0, OX.I)(cX.width, cX.height, GX);
            if (!CX.home) {
              var eX;
              CX.to = {
                dx: 0,
                dy: 0
              }, RX(CX.id, CX.to);
              const XX = iX(CX.id),
                fX = null !== (eX = jX(CX, XX)) && void 0 !== eX ? eX : {
                  skew: {
                    x: 0,
                    y: 0
                  },
                  box: CX.origin
                },
                aX = (0, OX.b)(CX.origin);
              CX.home = {
                centre: XX ? (0, OX.b)(XX) : {
                  x: aX.x - CX.from.dx * cX.width,
                  y: aX.y - CX.from.dy * cX.height
                },
                anchor: fX
              }
            }
            const bX = CX.home;
            let QX = !1;
            const uX = XX => {
                QX = !1;
                let fX = (0, OX.r)(XX.box, aX / LX, oX / LX, NX);
                const nX = cX.width / 2;
                if (AX && Math.abs((0, OX.b)(CX.origin).x + fX.x - nX) <= 8 / LX) {
                  const RX = nX - (0, OX.b)(CX.origin).x,
                    aX = (0, OX.r)(XX.box, RX, fX.y, NX);
                  QX = Math.abs(aX.x - RX) < .01, QX && (fX = aX)
                }
                const iX = (0, OX.C)(CX.from, fX.x - XX.skew.x, fX.y - XX.skew.y, cX.width, cX.height);
                CX.to = gR(iX), CX.anchor = XX, RX(CX.id, CX.to)
              },
              SX = (0, OX.r)(bX.anchor.box, aX / LX, oX / LX, NX),
              zX = nX.current,
              WX = (0, OX.b)(CX.origin),
              JX = ((0, ZX.V)(CX.id) ? 20 : 6) / LX;
            if (Math.abs(WX.x + SX.x - bX.centre.x) <= JX && Math.abs(WX.y + SX.y - bX.centre.y) <= JX) CX.to = {
              dx: 0,
              dy: 0
            }, CX.anchor = bX.anchor, QX = AX && Math.abs(bX.centre.x - cX.width / 2) < 1, RX(CX.id, CX.to);
            else if (CX.away) uX(CX.away);
            else {
              var pX;
              uX(bX.anchor), CX.away = null !== (pX = jX(CX, iX(CX.id))) && void 0 !== pX ? pX : bX.anchor, uX(CX.away)
            }
            null === zX || void 0 === zX || zX.classList.add("Shown"), null === zX || void 0 === zX || zX.classList.toggle("Snapped", QX), (XX => {
              const RX = fX.current;
              if (RX) {
                const {
                  skew: CX,
                  box: fX
                } = XX.anchor;
                RX.style.left = fX.left * LX + "px", RX.style.top = fX.top * LX + "px", RX.style.width = (fX.right - fX.left) * LX + "px", RX.style.height = (fX.bottom - fX.top) * LX + "px", RX.style.translate = `${((XX.to.dx-XX.from.dx)*cX.width+CX.x)*LX}px ${((XX.to.dy-XX.from.dy)*cX.height+CX.y)*LX}px`
              }
            })(CX)
          },
          onPointerUp: XX => {
            SX(XX, !0)
          },
          onPointerCancel: XX => {
            SX(XX, !1)
          }
        }
      }
    }
    var tR = CX(10105);

    function rR(XX, RX) {
      return Object.keys(XX).filter((XX => XX !== RX)).map((RX => XX[RX]))
    }

    function XC(XX) {
      return XX.map((XX => {
        let {
          id: RX,
          box: CX
        } = XX;
        return `${RX}:${CX.left},${CX.top},${CX.right},${CX.bottom}`
      })).join(";")
    }

    function RC(XX) {
      const RX = [],
        CX = RX => (0, ZX.V)(RX) && !XX.documentElement.classList.contains((0, tX.C)(RX));
      for (const oX of XX.querySelectorAll(`[${FX.f}]`)) {
        const XX = CX(oX.getAttribute(FX.f)) ? oX.querySelector(".ScaleOnHover") : null,
          fX = (null !== XX && void 0 !== XX ? XX : oX).getBoundingClientRect();
        (fX.width > 0 || fX.height > 0) && RX.push({
          id: oX.getAttribute(FX.f),
          box: (0, OX.i)(fX)
        })
      }
      const fX = XX => (0, OX.K)(RX.filter((RX => {
          let {
            id: CX
          } = RX;
          return XX(CX)
        })).map((XX => {
          let {
            box: RX
          } = XX;
          return RX
        }))),
        aX = {};
      for (const oX of new Set(RX.map((XX => XX.id)))) aX[oX] = fX((XX => XX === oX));
      for (const [oX, iX] of FX.n) {
        const XX = fX((XX => iX.has(XX)));
        XX && (aX[oX] = XX)
      }
      const nX = XX.querySelector(".TouchInventoryKeys"),
        AX = nX ? (0, OX.i)(nX.getBoundingClientRect()) : null;
      return {
        boxes: aX,
        pieces: RX,
        pairHome: AX
      }
    }

    function CC(XX, RX, CX) {
      const fX = RX.right - RX.left,
        aX = RX.bottom - RX.top;
      return mR(XX, "cluster", (RX => {
        const nX = CX => {
            RX(CX);
            const fX = [...XX.querySelectorAll(`[${FX.f}]:not(.HudPreviewGhost)`)].filter((XX => FX.c.has(XX.getAttribute(FX.f)))).map((XX => (0, OX.i)(XX.getBoundingClientRect()))),
              aX = (0, OX.K)(fX);
            return aX ? {
              w: aX.right - aX.left,
              h: aX.bottom - aX.top
            } : null
          },
          AX = XX => !XX || XX.w <= fX && XX.h <= aX,
          oX = nX(1),
          iX = nX(ZX.g);
        if (!oX || AX(iX)) return ZX.g;
        const LX = (XX, RX, CX) => RX > XX ? 1 + (CX - XX) * (ZX.g - 1) / (RX - XX) : ZX.g;
        let cX = Math.floor(Math.min(ZX.g, LX(oX.w, iX.w, fX), LX(oX.h, iX.h, aX)) / CX + 1e-6) * CX;
        for (; cX > 1 && !AX(nX(cX));) cX = Math.round(100 * (cX - CX)) / 100;
        return Math.max(1, cX)
      }))
    }

    function fC(XX) {
      UR(document, XX, {
        keysAbove: !1
      });
      const RX = parseFloat(getComputedStyle(XX.documentElement).getPropertyValue("--touch-hotbar-ends-spare")),
        CX = Number.isFinite(RX) && RX < 0;
      return UR(document, XX, {
        keysAbove: CX
      }), (0, tR.e)(XX), CX
    }

    function aC(XX) {
      const RX = XX.querySelector(".TouchInventoryKey.ShopKey");
      return null !== RX && "1" === getComputedStyle(RX).getPropertyValue("--touch-shop-above").trim()
    }

    function nC(XX, RX) {
      let {
        layout: CX,
        orientation: fX,
        viewport: nX,
        replicaKey: AX,
        joystickFixed: oX,
        busy: iX
      } = RX;
      const [LX, cX] = (0, aX.useState)(null), [dX, hX] = (0, aX.useState)({
        boxes: {},
        pieces: []
      }), [PX, GX] = (0, aX.useState)({
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }), [NX, eX] = (0, aX.useState)(!1), [bX, QX] = (0, aX.useState)(!1), [TX, uX] = (0, aX.useState)(!1), jX = (0, aX.useCallback)((XX => {
        QX(XX), XX && uX(!0)
      }), []), SX = CX.hudLayouts[fX].hudSafe;
      (0, aX.useLayoutEffect)((() => {
        const RX = XX.current.contentDocument;
        RX.open(), RX.write("<!DOCTYPE html><html><head></head><body></body></html>"), RX.close(), cX(RX)
      }), [XX]);
      const zX = (0, aX.useCallback)((() => {
          LX && ((0, EX.B)(LX), hX(RC(LX)), GX(function(XX, RX) {
            const CX = kR(XX),
              [fX, aX, nX, AX] = RX ? (0, tX.v)(RX, window.innerWidth, window.innerHeight, CX) : CX;
            return {
              top: fX,
              right: aX,
              bottom: nX,
              left: AX
            }
          }(LX, SX)))
        }), [LX, SX]),
        WX = (0, aX.useCallback)((() => {
          LX && eX(fC(LX))
        }), [LX]),
        ZX = (0, aX.useRef)((() => {}));
      return ZX.current = () => {
        WX(), iX() || zX()
      }, (0, aX.useLayoutEffect)((() => {
        if (LX) return MR(document, LX, (() => {
          ZX.current()
        }), jX)
      }), [LX, jX]), (0, aX.useLayoutEffect)(WX, [WX, nX]), (0, aX.useLayoutEffect)((() => {
        LX && (UR(document, LX, {
          keysAbove: NX
        }), xR(document, LX, CX, fX, oX), WX(), zX())
      }), [LX, CX, fX, NX, AX, oX, nX, zX, WX]), (0, aX.useEffect)((() => {
        var XX;
        if (!LX) return;
        const RX = new ResizeObserver((() => {
          iX() || zX()
        }));
        for (const CX of LX.querySelectorAll(`[${FX.f}]`)) RX.observe(CX);
        return null === (XX = LX.fonts) || void 0 === XX || XX.ready.then(zX), () => {
          RX.disconnect()
        }
      }), [LX, zX, iX, AX]), {
        doc: LX,
        boxes: dX.boxes,
        pieces: dX.pieces,
        insets: PX,
        keysAbove: NX,
        ready: bX,
        settled: TX
      }
    }
    const AC = ["Above", "Below", "Left", "Right"];

    function oC(XX, RX, CX, fX, aX) {
      const nX = CX[XX],
        AX = (nX.left + nX.right) / 2,
        oX = (nX.top + nX.bottom) / 2,
        iX = (7.5 * RX.length + 14) / fX,
        LX = 18 / fX,
        cX = {
          Above: {
            left: AX - iX / 2,
            top: nX.top - LX,
            right: AX + iX / 2,
            bottom: nX.top
          },
          Below: {
            left: AX - iX / 2,
            top: nX.bottom,
            right: AX + iX / 2,
            bottom: nX.bottom + LX
          },
          Left: {
            left: nX.left - iX,
            top: oX - LX / 2,
            right: nX.left,
            bottom: oX + LX / 2
          },
          Right: {
            left: nX.right,
            top: oX - LX / 2,
            right: nX.right + iX,
            bottom: oX + LX / 2
          }
        },
        dX = rR(CX, XX),
        hX = {
          left: 0,
          top: 0,
          right: aX.width,
          bottom: aX.height
        };
      return AC[(0, OX.y)(AC.map((XX => cX[XX])), dX, {
        bounds: hX
      })]
    }

    function iC() {
      const [XX, RX] = (0, HX.b)();
      return (0, aX.useMemo)((() => ({
        width: XX,
        height: RX
      })), [XX, RX])
    }

    function LC(XX) {
      var RX;
      const {
        layout: CX,
        orientation: nX,
        selected: AX,
        onSelect: oX,
        onMove: LX,
        canMove: cX,
        actionButtons: dX,
        joystickFixed: hX,
        presence: PX,
        keyNames: NX,
        maxHeight: eX,
        fill: bX = !1,
        apiRef: QX
      } = XX, {
        t: TX
      } = (0, fX.E)(), uX = iC(), SX = (null !== (RX = (0, GX.k)("maxAuraLevel")) && void 0 !== RX ? RX : 0) > 0, zX = CX.hudLayouts[nX], WX = (0, aX.useRef)(null), JX = (0, aX.useRef)(null), pX = (0, aX.useRef)(null), BX = (0, aX.useRef)(null), VX = (0, aX.useRef)(null), MX = (0, aX.useRef)(null), xX = (0, sX.c)(WX).width, yX = bX ? 1 : xX > 0 ? (0, OX.G)(xX, uX.width, uX.height, eX) : 0, kX = (0, aX.useRef)((() => !1)), mX = (0, aX.useCallback)((() => kX.current()), []), vX = `${dX}:${hX}:${SX}`, {
        doc: KX,
        boxes: qX,
        pieces: lX,
        insets: YX,
        keysAbove: DX,
        ready: wX,
        settled: HX
      } = nC(pX, {
        layout: CX,
        orientation: nX,
        viewport: uX,
        replicaKey: vX,
        joystickFixed: hX,
        busy: mX
      }), rX = (0, aX.useCallback)((XX => {
        KX && xR(document, KX, XX, nX, hX)
      }), [KX, nX, hX]), XR = (0, aX.useCallback)((XX => {
        if (!KX || !HX) return null;
        rX(XX);
        const RX = fC(KX),
          CX = function(XX, RX) {
            let {
              boxes: CX,
              pieces: fX,
              pairHome: aX
            } = XX;
            const nX = fX.find((XX => FX.m.has(XX.id)));
            if (!nX || !aX) return CX;
            const AX = (0, OX.b)(aX),
              oX = RX(nX.id),
              iX = lR(nX.box) / oX / 2,
              LX = (nX.box.bottom - nX.box.top) / oX / 2;
            return {
              ...CX,
              inventory: {
                left: AX.x - iX,
                top: AX.y - LX,
                right: AX.x + iX,
                bottom: AX.y + LX
              }
            }
          }(RC(KX), (RX => (0, ZX.C)(XX, nX, RX)[2]));
        return {
          boxes: CX,
          keysAbove: RX,
          shopAlone: aC(KX)
        }
      }), [KX, HX, rX, nX]), RR = (0, aX.useRef)(null), CR = (0, aX.useRef)(null), fR = (0, aX.useRef)(CX);
      fR.current = CX;
      const aR = (0, aX.useCallback)((() => {
        null !== RR.current && (cancelAnimationFrame(RR.current), RR.current = null)
      }), []);
      (0, aX.useEffect)((() => aR), [CX, aR]);
      const nR = (0, aX.useRef)(-1 / 0),
        {
          lockable: AR
        } = XX,
        oR = (0, aX.useCallback)((XX => {
          if (rX(XX), nR.current = performance.now(), !HX || 0 === CX.hudLayouts[nX].hudLocked.length) return;
          const RX = CX;
          aR(), RR.current = requestAnimationFrame((() => {
            var CX;
            if (RR.current = null, fR.current !== RX) return;
            const fX = (null === (CX = CR.current) || void 0 === CX ? void 0 : CX.from) === RX ? CR.current.measured : XR(RX);
            fX && (CR.current = {
              from: RX,
              measured: fX
            }), rX(fX ? DR(RX, XX, nX, uX, XR, {
              canKeep: AR,
              passes: 1,
              before: fX
            }) : XX)
          }))
        }), [rX, HX, CX, nX, uX, XR, AR, aR]),
        iR = ER({
          preview: (XX, RX) => {
            RX ? oR((0, ZX.pb)(CX, nX, XX, RX)) : (aR(), rX(CX))
          },
          stageRef: JX,
          ringRef: BX,
          centreLineRef: VX,
          snapCentre: CX.hudSnapCentre,
          ready: HX,
          measure: XX => {
            const RX = KX && wX ? RC(KX).boxes[XX] : void 0;
            return RX && (0, OX.k)(RX, uX.width, uX.height) ? RX : null
          },
          k: yX,
          viewport: uX,
          boxes: qX,
          pieces: lX,
          selected: AX,
          insets: YX,
          layout: zX,
          canMove: cX,
          onSelect: oX,
          onMove: (XX, RX, CX) => {
            aR(), LX(XX, RX, CX)
          }
        });
      (0, aX.useLayoutEffect)((() => {
        kX.current = iR.busy
      }), [iR.busy]);
      const LR = (0, aX.useRef)([]),
        cR = (0, aX.useRef)(zX.hudElements);
      (0, aX.useEffect)((() => {
        for (const aX of Object.keys(zX.hudElements)) {
          var XX, RX, CX, fX;
          (null !== (XX = null === (RX = zX.hudElements[aX]) || void 0 === RX ? void 0 : RX[2]) && void 0 !== XX ? XX : 1) > (null !== (CX = null === (fX = cR.current[aX]) || void 0 === fX ? void 0 : fX[2]) && void 0 !== CX ? CX : 1) && cX(aX) && !(0, EX.x)(aX, zX.hudElements[aX]) && LR.current.push(...(0, FX.E)(aX, DX, cX))
        }
        cR.current = zX.hudElements
      }), [zX.hudElements, cX, DX]), (0, aX.useEffect)((() => {
        if (!wX) return;
        const XX = (0, OX.I)(uX.width, uX.height, YX);
        for (const CX of (0, FX.B)(LR.current.splice(0), qX, XX, cX)) {
          const fX = qX[CX];
          if (!fX || iR.busy() || !(0, OX.k)(fX, uX.width, uX.height)) continue;
          const aX = (0, OX.J)(fX, XX);
          if (0 !== aX.x || 0 !== aX.y) {
            var RX;
            const [XX, fX] = null !== (RX = zX.hudElements[CX]) && void 0 !== RX ? RX : [0, 0];
            LX(CX, XX + aX.x / uX.width, fX + aX.y / uX.height)
          }
        }
      }), [qX, wX]), (0, aX.useImperativeHandle)(QX, (() => ({
        setScale: (XX, RX) => {
          oR((0, ZX.pb)(CX, nX, XX, {
            scale: RX
          }))
        },
        setKeyStyle: XX => {
          rX({
            ...CX,
            ...XX
          })
        },
        keepLocks: (XX, RX) => (aR(), DR(XX, RX, nX, uX, XR, {
          canKeep: AR
        })),
        setSafe: XX => {
          const RX = (0, tX.v)(XX, uX.width, uX.height, kR(null !== KX && void 0 !== KX ? KX : document));
          oR((0, ZX.ub)(CX, nX, XX)), MX.current && (MX.current.style.inset = RX.map((XX => XX * yX + "px")).join(" "))
        }
      })), [rX, oR, XR, aR, AR, KX, CX, nX, uX, yX]);
      const dR = (0, ZX.v)(zX.hudElements),
        hR = AX ? qX[AX] : void 0,
        PR = AX ? (0, FX.w)(AX, dX, TX, NX) : "",
        GR = (0, SR.f)(uX.width, uX.height),
        NR = AX ? (0, gX.e)(AX, lX, zX, GR) : [],
        eR = new Set((0, EX.s)(zX.hudElements)),
        bR = (0, EX.I)(zX, (0, EX.E)(PX.rowIcons)).state,
        TR = NR.join(),
        jR = (0, aX.useRef)(XX.onReady);
      jR.current = XX.onReady, (0, aX.useEffect)((() => {
        var XX;
        null === (XX = jR.current) || void 0 === XX || XX.call(jR, HX)
      }), [HX]);
      const zR = (0, aX.useRef)(XX.onMeasured);
      (0, aX.useLayoutEffect)((() => {
        zR.current = XX.onMeasured
      }));
      const WR = (0, aX.useRef)({
          layout: null,
          input: "",
          caps: {}
        }),
        ZR = [XC(lX), uX.width, uX.height, YX.top, YX.right, YX.bottom, YX.left, wX, vX].join("|");
      (0, aX.useEffect)((() => {
        const XX = TR ? TR.split(",") : [],
          RX = () => {
            var RX;
            null === (RX = zR.current) || void 0 === RX || RX.call(zR, qX, XX, WR.current.caps)
          };
        let CX;
        const fX = () => {
          const XX = fR.current;
          if (!KX || XX === WR.current.layout && ZR === WR.current.input) return !1;
          const aX = nR.current + 250 - performance.now();
          return XX === WR.current.layout && (aX > 0 || mX()) ? (CX = setTimeout((() => {
            fX() && RX()
          }), Math.max(aX, 62.5)), !1) : (WR.current = {
            layout: XX,
            input: ZR,
            caps: {
              hotbar: vR(KX, uR),
              cluster: CC(KX, (0, OX.I)(uX.width, uX.height, YX), uR)
            }
          }, !0)
        };
        return fX(), RX(), () => {
          clearTimeout(CX)
        }
      }), [qX, TR, KX, uX, YX, ZR, mX]);
      const JR = XX => ({
        left: XX.left * yX,
        top: XX.top * yX,
        width: (XX.right - XX.left) * yX,
        height: (XX.bottom - XX.top) * yX
      });
      return (0, jX.jsx)("div", {
        ref: WX,
        className: iX()("HudPreviewBox", {
          Fill: bX
        }),
        style: {
          height: uX.height * yX
        },
        children: (0, jX.jsxs)("div", {
          ref: JX,
          className: "HudPreviewStage",
          style: {
            width: uX.width * yX,
            height: uX.height * yX
          },
          children: [(0, jX.jsx)("iframe", {
            ref: pX,
            className: "HudPreviewFrame",
            title: TX("hudLayout:preview"),
            "aria-hidden": !0,
            tabIndex: -1,
            style: {
              width: uX.width,
              height: uX.height,
              transform: `scale(${yX})`
            }
          }), KX && (0, IX.createPortal)((0, jX.jsx)(QR, {
            presence: PX,
            portraitPhone: GR,
            hidden: dR,
            actionButtons: dX,
            joystickFixed: hX,
            keysAbove: DX,
            auraBar: SX,
            trayState: bR,
            moved: eR
          }), KX.body), (0, jX.jsxs)("div", {
            className: "HudPreviewOverlay",
            ...iR.handlers,
            children: [(0, jX.jsx)("div", {
              ref: MX,
              className: "HudPreviewSafeZone",
              style: {
                top: YX.top * yX,
                right: YX.right * yX,
                bottom: YX.bottom * yX,
                left: YX.left * yX
              }
            }), lX.map(((XX, RX) => {
              let {
                id: CX,
                box: fX
              } = XX;
              return (0, jX.jsx)("div", {
                className: "HudPreviewHandle",
                style: JR((0, OX.v)(fX, 40 / yX))
              }, `${CX}:${RX}`)
            })), zX.hudLocked.map((XX => {
              const RX = qX[XX];
              return RX && (0, jX.jsx)("span", {
                className: "HudPreviewLockBadge",
                style: {
                  left: RX.right * yX,
                  top: RX.top * yX
                },
                children: (0, jX.jsx)(UX.c, {
                  name: "lock"
                })
              }, XX)
            })), (0, jX.jsx)("div", {
              ref: VX,
              className: "HudPreviewCentreLine",
              style: {
                left: uX.width / 2 * yX
              }
            }), AX && hR && (0, jX.jsx)("div", {
              ref: BX,
              className: iX()("HudPreviewRing", {
                Fixed: !cX(AX),
                Overlap: NR.length > 0
              }),
              style: JR(hR),
              children: (0, jX.jsx)("span", {
                className: iX()("HudPreviewRingLabel", oC(AX, PR, qX, yX, uX)),
                children: PR
              })
            })]
          })]
        })
      })
    }

    function cC(XX, RX) {
      (0, aX.useEffect)((() => {
        var CX;
        null === (CX = XX.current) || void 0 === CX || CX.toggleAttribute("inert", RX)
      }), [XX, RX])
    }
    const dC = "hudFullScreen";

    function hC(XX) {
      let {
        onScale: RX,
        onHidden: CX,
        onReset: nX,
        locked: AX,
        lockable: oX,
        onLocked: iX,
        onClose: cX,
        ...dX
      } = XX;
      const {
        t: hX
      } = (0, fX.E)(), PX = (0, aX.useRef)(null);
      (0, wX.q)("popup", PX, cX),
      function(XX) {
        const RX = (0, aX.useRef)(XX);
        RX.current = XX, (0, aX.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [dC]: !0
          }, "");
          let XX = !1;
          const CX = () => {
            XX = !0, RX.current()
          };
          return window.addEventListener("popstate", CX), () => {
            var RX;
            window.removeEventListener("popstate", CX), !XX && null !== (RX = window.history.state) && void 0 !== RX && RX[dC] && window.history.back()
          }
        }), [])
      }(cX), (0, aX.useEffect)((() => {
        function XX(XX) {
          "Escape" === XX.key && (XX.stopPropagation(), cX())
        }
        return window.addEventListener("keydown", XX, !0), () => {
          window.removeEventListener("keydown", XX, !0)
        }
      }), [cX]);
      const {
        selected: GX
      } = dX, NX = (0, aX.useRef)(null), eX = (0, aX.useRef)(null), [bX, QX] = (0, aX.useState)(!1);
      cC(eX, !bX);
      const [TX, uX] = (0, aX.useState)(null), [SX, zX] = (0, aX.useState)([]), [WX, ZX] = TR(), JX = (0, aX.useRef)(dX.selected);
      JX.current = dX.selected;
      const pX = (0, aX.useRef)({}),
        BX = (0, aX.useCallback)((() => {
          const XX = NX.current;
          XX && uX(function(XX, RX, CX) {
            var fX;
            const {
              innerWidth: aX,
              innerHeight: nX
            } = window, AX = XX.offsetWidth, oX = XX.offsetHeight, iX = Math.max(yR()[0], 6), LX = [];
            for (const hX of [iX, .2 * nX, .5 * nX - oX / 2, .33 * nX])
              for (const XX of [.5, .3, .7]) LX.push({
                left: Math.max(0, Math.min(aX - AX - 6, Math.max(6, aX * XX - AX / 2))),
                top: hX
              });
            const cX = LX.map((XX => ({
                left: XX.left - 6,
                top: XX.top - 6,
                right: XX.left + AX + 6,
                bottom: XX.top + oX + 6
              }))),
              dX = rR(RX, CX);
            return LX[(0, OX.y)(cX, dX, {
              avoid: CX && null !== (fX = RX[CX]) && void 0 !== fX ? fX : null
            })]
          }(XX, pX.current, JX.current))
        }), []),
        VX = (0, aX.useCallback)(((XX, RX, CX) => {
          zX(RX), ZX(CX), pX.current = XX, BX()
        }), [BX, ZX]);
      return (0, aX.useLayoutEffect)(BX, [dX.selected, BX]), (0, IX.createPortal)((0, jX.jsxs)("div", {
        ref: PX,
        className: "HudFullScreenEditor",
        children: [(0, jX.jsx)(LC, {
          ...dX,
          maxHeight: window.innerHeight,
          fill: !0,
          onMeasured: VX,
          onReady: QX,
          lockable: oX
        }), (0, jX.jsxs)("div", {
          ref: NX,
          className: "HudFullScreenToolbar",
          style: null === TX ? void 0 : {
            left: TX.left,
            top: TX.top,
            transform: "none"
          },
          children: [(0, jX.jsx)("div", {
            ref: eX,
            className: "HudFullScreenControls",
            children: (0, jX.jsx)(jR, {
              selected: GX,
              layout: dX.layout.hudLayouts[dX.orientation],
              actionButtons: dX.actionButtons,
              keyNames: dX.keyNames,
              overlaps: SX,
              scaleCaps: WX,
              onScale: RX,
              onHidden: CX,
              onReset: nX,
              locked: AX,
              lockable: oX,
              onLocked: iX,
              joystickFixed: dX.joystickFixed
            })
          }), (0, jX.jsx)(LX.d, {
            className: "HudFullScreenDone",
            onClick: cX,
            padDefaultFocus: !0,
            children: hX("hudLayout:done")
          })]
        })]
      }), document.body)
    }
    var PC = CX(10121);
    const GC = [{
      colour: CX(3503).b,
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

    function NC(XX) {
      let {
        colour: RX,
        previewApi: CX
      } = XX;
      const {
        t: nX
      } = (0, fX.E)(), [AX, oX] = (0, aX.useState)(null), iX = (0, aX.useRef)(null), LX = (0, aX.useRef)(), cX = (0, aX.useRef)(!1), dX = (0, aX.useCallback)((() => {
        clearTimeout(LX.current), null !== iX.current && ((0, ZX.ab)(iX.current), iX.current = null)
      }), []);
      return (0, aX.useEffect)((() => dX), [dX]), (0, jX.jsx)(PC.d, {
        label: nX("hudLayout:keyColour"),
        value: null !== AX && void 0 !== AX ? AX : RX,
        swatches: GC.map((XX => ({
          colour: XX.colour,
          label: nX(`hudLayout:keyColour_${XX.name}`)
        }))),
        customLabel: nX("hudLayout:keyColourCustom"),
        onChange: XX => {
          var RX;
          iX.current = XX, oX(XX), null === (RX = CX.current) || void 0 === RX || RX.setKeyStyle({
            hudKeyColour: XX
          }), clearTimeout(LX.current), LX.current = setTimeout((() => {
            dX(), oX(null)
          }), 250), cX.current || (cX.current = !0, (0, zX.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: "colour"
          }))
        }
      })
    }
    const eC = XX => `${Math.round(100*XX)}%`;

    function bC(XX) {
      let {
        info: RX,
        tuple: CX,
        props: aX
      } = XX;
      const {
        t: nX
      } = (0, fX.E)();
      return (0, jX.jsx)(PX.k, {
        name: nX("hudLayout:size"),
        min: ZX.j,
        max: ZX.g,
        step: uR,
        initValue: CX[2],
        disabled: aX.locked.has(RX.id),
        selectableMax: aX.scaleCaps[RX.id],
        cappedNote: nX("hudLayout:sizeCapped"),
        format: eC,
        onChange: XX => {
          aX.onScalePreview(RX.id, XX)
        },
        onChangeComplete: XX => {
          aX.onScale(RX.id, XX)
        }
      })
    }

    function QC(XX) {
      const {
        t: RX
      } = (0, fX.E)(), {
        present: CX,
        elements: nX,
        selected: AX,
        onSelect: oX,
        onHidden: LX,
        onReset: cX,
        note: dX,
        actionButtons: hX,
        keyNames: PX,
        sizeBesidePreview: GX,
        locked: NX,
        lockable: eX,
        onLocked: bX
      } = XX, {
        rowIconsOpen: QX,
        onRowIconsOpen: TX
      } = XX, uX = (0, aX.useRef)(null), SX = null !== AX && (QX || !(0, ZX.V)(AX));
      return (0, aX.useEffect)((() => {
        var XX;
        const RX = AX ? null === (XX = uX.current) || void 0 === XX ? void 0 : XX.querySelector(`[data-hud-row="${AX}"]`) : null;
        if (!RX) return;
        const CX = RX.closest(".SettingsMenuRight"),
          fX = performance.now();
        let aX = null;
        const nX = () => {
            clearInterval(iX), null === CX || void 0 === CX || CX.removeEventListener("scroll", oX)
          },
          oX = () => {
            HR() || nX()
          },
          iX = setInterval((() => {
            const XX = performance.now();
            XX - fX > 1500 ? nX() : HR() ? aX = null : null === aX ? aX = XX : XX - aX >= 150 && (nX(), function(XX) {
              var RX;
              const CX = XX.closest(".SettingsMenuRight"),
                fX = null === (RX = XX.closest(".HudLayoutSettings")) || void 0 === RX ? void 0 : RX.querySelector(".HudLayoutPreviewBox");
              if (!CX || !fX) return;
              const aX = fX.getBoundingClientRect().bottom + 8,
                nX = CX.getBoundingClientRect().bottom - 8,
                AX = XX.getBoundingClientRect();
              AX.top < aX ? CX.scrollBy({
                top: AX.top - aX,
                behavior: "smooth"
              }) : AX.bottom > nX && CX.scrollBy({
                top: Math.min(AX.bottom - nX, AX.top - aX),
                behavior: "smooth"
              })
            }(RX))
          }), 50);
        return null === CX || void 0 === CX || CX.addEventListener("scroll", oX, {
          passive: !0
        }), nX
      }), [AX, SX]), (0, jX.jsx)("div", {
        ref: uX,
        className: "SettingBoxGroup HudElementList",
        children: FX.l.filter((XX => CX.has(XX.id) && (QX || !(0, ZX.V)(XX.id)))).map((CX => {
          const fX = (0, ZX.F)(nX, CX.id),
            aX = (0, ZX.w)(nX, CX.id),
            uX = CX.id === AX,
            SX = CX.scale && !GX,
            zX = dX(CX.id, uX);
          return (0, jX.jsxs)("div", {
            "data-hud-row": CX.id,
            className: iX()("SettingBox HudElementRow", {
              Open: uX,
              Hidden: aX,
              Child: void 0 !== CX.parent,
              Grandchild: (0, FX.p)(CX.id).length > 1
            }),
            children: [(0, jX.jsxs)("div", {
              className: "HudElementRowHead",
              children: [(0, jX.jsx)("button", {
                type: "button",
                className: "HudElementRowName",
                "aria-expanded": SX ? uX : void 0,
                onClick: () => {
                  oX(CX.id)
                },
                children: (0, jX.jsxs)("span", {
                  className: "HudElementRowLabel",
                  children: [(0, FX.w)(CX.id, hX, RX, PX), CX.scale && 1 !== fX[2] && !(uX && SX) && (0, jX.jsxs)(jX.Fragment, {
                    children: [" ", (0, jX.jsx)("span", {
                      className: "HudElementRowSize",
                      children: eC(fX[2])
                    })]
                  }), SX && (0, jX.jsxs)(jX.Fragment, {
                    children: [" ", (0, jX.jsx)("span", {
                      className: "HudElementRowChevron",
                      children: "\u25be"
                    })]
                  })]
                })
              }), (0, jX.jsx)(mX, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: CX.id,
                actionButtons: hX,
                keyNames: PX,
                locked: NX.has(CX.id),
                lockable: eX(CX.id),
                onLocked: bX
              }), "menu" === CX.id && (0, jX.jsx)(vX, {
                className: "HudElementRowIcon",
                open: QX,
                name: (0, FX.w)(CX.id, hX, RX, PX),
                onToggle: TX
              }), "menu" !== CX.id && (0, jX.jsx)(yX, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: CX.id,
                elements: nX,
                actionButtons: hX,
                keyNames: PX,
                onHidden: LX
              }), (0, jX.jsx)(kX, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                onlyWhenMoved: !0,
                locked: NX.has(CX.id),
                id: CX.id,
                elements: nX,
                actionButtons: hX,
                keyNames: PX,
                onReset: cX
              })]
            }), uX && SX && (0, jX.jsx)(bC, {
              info: CX,
              tuple: fX,
              props: XX
            }), zX && (0, jX.jsx)("div", {
              className: "HudElementNote",
              children: zX
            })]
          }, CX.id)
        }))
      })
    }

    function TC(XX) {
      let {
        preview: RX,
        quick: CX,
        onFullScreen: nX,
        resting: AX,
        onSidePanel: oX
      } = XX;
      const {
        t: iX
      } = (0, fX.E)(), cX = iC(), dX = (0, aX.useRef)(null), {
        width: hX
      } = (0, sX.c)(dX), PX = Math.floor(cX.width * Math.min(1, RX.maxHeight / cX.height)), GX = hX - PX - 12, NX = GX >= 130, eX = hX > 0;
      (0, aX.useEffect)((() => {
        eX && oX(NX)
      }), [eX, NX, oX]);
      const bX = (0, OX.G)(NX ? PX : hX, cX.width, cX.height, RX.maxHeight),
        QX = AX ? (0, jX.jsx)("div", {
          className: "HudPreviewResting",
          style: {
            height: cX.height * bX
          }
        }) : (0, jX.jsx)(LC, {
          ...RX
        }),
        TX = XX => (0, jX.jsxs)(LX.R, {
          className: "HudLayoutFullScreenButton",
          ariaLabel: iX("hudLayout:fullScreen"),
          analyticsClick: {
            id: "hud_layout.full_screen"
          },
          onClick: nX,
          children: [(0, jX.jsx)(UX.c, {
            name: "expand"
          }), XX && (0, jX.jsx)("span", {
            children: iX("hudLayout:fullScreen")
          })]
        });
      return (0, jX.jsxs)("div", {
        ref: dX,
        className: "SettingBox HudLayoutPreviewBox",
        children: [hX > 0 && NX && (0, jX.jsxs)("div", {
          className: "HudLayoutPreviewRow",
          children: [(0, jX.jsx)("div", {
            style: {
              width: PX
            },
            children: QX
          }), (0, jX.jsx)("div", {
            className: "HudLayoutSidePanel",
            children: (0, jX.jsx)(jR, {
              selected: RX.selected,
              ...CX,
              joystickFixed: RX.joystickFixed,
              extra: TX(!RX.selected || GX >= 278)
            })
          })]
        }), hX > 0 && !NX && (0, jX.jsxs)(jX.Fragment, {
          children: [QX, (0, jX.jsx)("div", {
            className: "HudLayoutCornerButton",
            children: TX(!1)
          })]
        })]
      })
    }
    var uC = CX(5092),
      jC = CX(3497),
      SC = CX(3449);
    const zC = XX => {
      const RX = tX.m * ("sides" === XX ? window.innerWidth : window.innerHeight);
      return Math.min(64, 2 * Math.floor(RX / 2))
    };

    function WC(XX, RX, CX) {
      const [fX, aX, nX, AX] = XX;
      return "sides" === RX ? [fX, CX, nX, CX] : [CX, aX, CX, AX]
    }
    const ZC = [null, null, null, null],
      JC = XX => `${XX}px`;

    function pC(XX) {
      let {
        safe: RX,
        onPreview: CX,
        onCommit: nX
      } = XX;
      const {
        t: AX
      } = (0, fX.E)(), oX = (0, tX.v)(null !== RX && void 0 !== RX ? RX : ZC, window.innerWidth, window.innerHeight, kR(document).map(Math.round)), iX = (0, aX.useRef)(null !== RX && void 0 !== RX ? RX : ZC);
      iX.current = null !== RX && void 0 !== RX ? RX : ZC;
      const cX = XX => {
        const RX = Math.min(zC(XX), "sides" === XX ? Math.max(oX[1], oX[3]) : Math.max(oX[0], oX[2]));
        return (0, jX.jsx)(PX.k, {
          name: AX("sides" === XX ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
          min: 0,
          max: zC(XX),
          step: 2,
          initValue: RX,
          format: JC,
          onChange: RX => {
            CX(WC(iX.current, XX, RX))
          },
          onChangeComplete: fX => {
            if (fX === RX) return void CX(iX.current);
            const aX = WC(iX.current, XX, fX);
            iX.current = aX, nX(aX), (0, zX.reportAnalyticsClick)({
              id: "hud_layout.safe_zone",
              value: XX
            })
          }
        })
      };
      return (0, jX.jsxs)("div", {
        className: "SettingBoxGroup HudSafeZone",
        children: [(0, jX.jsxs)("div", {
          className: "SettingBox HudSafeZoneHeader",
          children: [(0, jX.jsx)("div", {
            children: AX("hudLayout:safeZone")
          }), (0, jX.jsx)(LX.R, {
            active: null === RX,
            pressed: null === RX,
            onClick: () => {
              nX(null)
            },
            children: AX("hudLayout:safeZoneAuto")
          })]
        }), cX("sides"), cX("ends")]
      })
    }
    const BC = {
      cluster: "hudLayout:clusterNote",
      inventory: "hudLayout:inventoryNote",
      menu: "hudLayout:menuNote",
      arrows: "hudLayout:arrowsNote",
      sprint: "hudLayout:sprintNote",
      effects: "hudLayout:effectsNote",
      zoom: "hudLayout:zoomNote",
      drop: "hudLayout:dropNote"
    };

    function VC() {
      const {
        t: XX
      } = (0, fX.E)(), RX = (0, ZX.lb)(), {
        clientEscMenuOptions: CX
      } = (0, cX.n)(["clientEscMenuOptions"]), nX = (0, JX.d)(), AX = RX.hudLayouts[nX], [oX, iX] = (0, aX.useState)(null), {
        rowIconsOpen: dX,
        onRowIconsOpen: hX,
        select: GX
      } = function(XX, RX) {
        const [CX, fX] = (0, aX.useState)((() => ZX.J.some((RX => void 0 !== XX.hudElements[RX] || XX.hudLocked.includes(RX))))), nX = (0, aX.useCallback)((XX => {
          RX(XX), (0, ZX.V)(XX) && fX(!0)
        }), [RX]);
        return {
          rowIconsOpen: CX,
          onRowIconsOpen: fX,
          select: nX
        }
      }(AX, iX), [NX, eX] = (0, aX.useState)([]), [bX, QX] = (0, aX.useState)(null), [TX, uX] = TR(), SX = (0, aX.useCallback)(((XX, RX, CX) => {
        eX(RX), uX(CX);
        const fX = Object.keys(XX);
        QX((XX => (null === XX || void 0 === XX ? void 0 : XX.size) === fX.length && fX.every((RX => XX.has(RX))) ? XX : new Set(fX)))
      }), [uX]), {
        gameState: WX
      } = (0, cX.n)(["gameState"]), pX = (0, jC.g)(), VX = (0, SC.r)(), [MX] = (0, aX.useState)((() => {
        var XX, RX, CX, fX;
        return "inGame" === WX ? (0, RR.A)(document, pX, {
          rightOfCamera: null !== (XX = null === (RX = VX.rightOfCamera) || void 0 === RX ? void 0 : RX.icon) && void 0 !== XX ? XX : null,
          leftEnd: null !== (CX = null === (fX = VX.leftEnd) || void 0 === fX ? void 0 : fX.icon) && void 0 !== CX ? CX : null
        }) : RR.d
      })), UX = (0, aX.useRef)(null), xX = (0, aX.useRef)(null), yX = function(XX) {
        const [RX, CX] = (0, aX.useState)((() => .4 * window.innerHeight));
        return (0, aX.useLayoutEffect)((() => {
          var RX;
          const fX = null === (RX = XX.current) || void 0 === RX ? void 0 : RX.closest(".SettingsMenuRight");
          if (!fX) return;
          const aX = () => {
            const XX = fX.clientHeight < MC ? .4 : .5;
            CX(Math.max(80, fX.clientHeight * XX - 24))
          };
          aX();
          const nX = new ResizeObserver(aX);
          return nX.observe(fX), () => {
            nX.disconnect()
          }
        }), [XX]), RX
      }(xX), kX = (0, uC.p)(CX.joystickMode), mX = CX.touchActionButtons, vX = (0, aX.useMemo)((() => (0, RR.x)(MX, mX)), [MX, mX]), KX = (0, aX.useMemo)((() => new Set((0, RR.v)(MX, mX).map((XX => RR.g[XX])))), [MX, mX]);
      (0, aX.useEffect)((() => {
        (0, zX.reportAnalyticsClick)({
          id: "hud_layout.open"
        })
      }), []);
      const [qX, lX] = (0, aX.useState)(!1), [IX, wX] = (0, aX.useState)(!1), HX = (0, aX.useRef)(null);
      cC(HX, !IX);
      const [sX, OX] = (0, aX.useState)(!1), gX = (0, aX.useCallback)((() => {
        OX(!1)
      }), []), tX = (0, aX.useMemo)((() => new Set(AX.hudLocked)), [AX.hudLocked]), rX = XX => {
        var RX, CX;
        const fX = (0, ZX.r)(),
          aX = XX(fX);
        (0, ZX.gb)(null !== (RX = null === (CX = UX.current) || void 0 === CX ? void 0 : CX.keepLocks(fX, aX)) && void 0 !== RX ? RX : aX)
      }, XR = (XX, RX) => {
        rX((CX => (0, ZX.pb)(CX, nX, XX, RX)))
      }, CR = (XX, RX, CX) => {
        XR(XX, {
          dx: RX,
          dy: CX
        }), (0, zX.reportAnalyticsClick)({
          id: "hud_layout.edit",
          value: `move:${XX}`
        })
      }, fR = (XX, RX) => {
        rX((CX => (0, ZX.sb)(CX, nX, XX, RX)))
      }, aR = XX => {
        const RX = FX.i[XX];
        return (RX.move || RX.scale) && ("joystick" !== XX || kX) && !(0, EX.x)(XX, AX.hudElements[XX])
      }, nR = XX => FX.i[XX].move && ("joystick" !== XX || kX) && !tX.has(XX), AR = new Set(FX.l.map((XX => XX.id)).filter((XX => {
        const RX = (0, ZX.V)(XX) && !MX.rowIcons.includes(XX) || ZX.y[XX].hiddenByDefault && !(0, RR.r)(MX, XX);
        return null === bX || bX.has(XX) || (0, ZX.w)(AX.hudElements, XX) && !RX
      }))), oR = {
        present: AR,
        actionButtons: mX,
        keyNames: vX,
        scaleCaps: TX,
        sizeBesidePreview: qX,
        elements: AX.hudElements,
        selected: oX,
        onSelect: GX,
        rowIconsOpen: dX,
        onRowIconsOpen: hX,
        onScalePreview: (XX, RX) => {
          var CX;
          null === (CX = UX.current) || void 0 === CX || CX.setScale(XX, RX)
        },
        onScale: (XX, RX) => {
          XR(XX, {
            scale: RX
          }), (0, zX.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `size:${XX}`
          })
        },
        onHidden: (XX, RX) => {
          XR(XX, {
            hidden: RX
          }), (0, zX.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `${RX?"hide":"show"}:${XX}`
          })
        },
        onReset: XX => {
          XR(XX, ZX.b)
        },
        locked: tX,
        lockable: aR,
        onLocked: fR,
        note: (RX, CX) => {
          const fX = CX && NX.length > 0 ? XX("hudLayout:overlapsNote", {
            names: (0, FX.s)(NX, mX, XX, vX)
          }) : null;
          if (CX && YX(RX, kX)) return (0, jX.jsxs)(jX.Fragment, {
            children: [fX && (0, jX.jsx)("span", {
              children: fX
            }), (0, jX.jsx)("span", {
              children: XX("hudLayout:floatingJoystickNote")
            }), !qX && (0, jX.jsx)(DX, {})]
          });
          if (fX) return fX;
          const aX = CX && tX.has(RX) ? XX("hudLayout:lockedNote") : null,
            nX = CX && KX.has(RX) ? XX("hudLayout:contextSlotNote") : null;
          if (aX || nX) return (0, jX.jsxs)(jX.Fragment, {
            children: [aX && (0, jX.jsx)("span", {
              children: aX
            }), nX && (0, jX.jsx)("span", {
              children: nX
            })]
          });
          if (CX && (0, EX.x)(RX, AX.hudElements[RX]) && nR(RX)) return XX("hudLayout:rowIconNote");
          const oX = BC[RX];
          return CX && oX ? XX(oX) : (0, FX.A)(RX) && (0, ZX.w)(AX.hudElements, RX) ? XX("hudLayout:inventoryHiddenNote", {
            name: (0, FX.w)(RX, mX, XX, vX)
          }) : null
        }
      };
      return (0, jX.jsxs)("div", {
        ref: xX,
        className: "HudLayoutSettings",
        children: [(0, jX.jsxs)("div", {
          ref: HX,
          className: "HudLayoutBody",
          children: [(0, jX.jsx)("div", {
            className: "HudLayoutOrientation",
            children: XX("landscape" === nX ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
          }), (0, jX.jsx)(TC, {
            preview: {
              layout: RX,
              orientation: nX,
              selected: oX,
              onSelect: GX,
              onMove: CR,
              canMove: nR,
              actionButtons: mX,
              joystickFixed: kX,
              presence: MX,
              keyNames: vX,
              maxHeight: yX,
              apiRef: UX,
              onMeasured: SX,
              onReady: wX,
              lockable: aR
            },
            quick: {
              layout: AX,
              actionButtons: mX,
              keyNames: vX,
              scaleCaps: TX,
              overlaps: NX,
              onScale: oR.onScale,
              onHidden: oR.onHidden,
              onReset: oR.onReset,
              locked: tX,
              lockable: aR,
              onLocked: fR
            },
            onFullScreen: () => {
              OX(!0)
            },
            resting: sX,
            onSidePanel: lX
          }), sX && (0, jX.jsx)(hC, {
            layout: RX,
            orientation: nX,
            selected: oX,
            onSelect: GX,
            onMove: CR,
            canMove: nR,
            actionButtons: mX,
            joystickFixed: kX,
            presence: MX,
            keyNames: vX,
            onScale: oR.onScale,
            onHidden: oR.onHidden,
            onReset: oR.onReset,
            locked: tX,
            lockable: aR,
            onLocked: fR,
            apiRef: UX,
            onClose: gX
          }), (0, jX.jsx)(pC, {
            safe: AX.hudSafe,
            onCommit: XX => {
              rX((RX => (0, ZX.ub)(RX, nX, XX)))
            },
            onPreview: XX => {
              var RX;
              null === (RX = UX.current) || void 0 === RX || RX.setSafe(XX)
            }
          }), (0, jX.jsx)(PX.e, {
            label: XX("hudLayout:snapCentre"),
            checked: RX.hudSnapCentre,
            onClick: XX => {
              (0, ZX.db)(XX)
            },
            circleInfoText: XX("hudLayout:snapCentreInfo")
          }), (0, jX.jsx)(QC, {
            ...oR
          }), (0, jX.jsx)(PX.i, {
            label: XX("hudLayout:shape"),
            options: ZX.L.map((RX => ({
              value: RX,
              label: XX(`hudLayout:shape_${RX}`)
            }))),
            value: RX.hudShape,
            onChange: XX => {
              rX((RX => ({
                ...RX,
                hudShape: XX
              }))), (0, zX.reportAnalyticsClick)({
                id: "hud_layout.shape",
                value: XX
              })
            }
          }), (0, jX.jsx)(PX.k, {
            name: XX("hudLayout:opacity"),
            min: ZX.c,
            max: 1,
            step: .05,
            initValue: RX.hudKeyOpacity,
            format: XX => `${Math.round(100*XX)}%`,
            circleInfoText: XX("hudLayout:opacityInfo"),
            onChange: XX => {
              var RX;
              null === (RX = UX.current) || void 0 === RX || RX.setKeyStyle({
                hudKeyOpacity: XX
              })
            },
            onChangeComplete: XX => {
              (0, ZX.bb)(XX), (0, zX.reportAnalyticsClick)({
                id: "hud_layout.edit",
                value: "opacity"
              })
            }
          }), (0, jX.jsx)(NC, {
            colour: RX.hudKeyColour,
            previewApi: UX
          })]
        }), (0, jX.jsx)(LX.I, {
          className: "HudLayoutResetAll",
          analyticsClick: {
            id: "hud_layout.reset_all"
          },
          onClick: () => {
            !async function() {
              const XX = BX.NotificationProvider.showPromptPopup({
                title: "hudLayout:resetAllTitle",
                subtitle: "hudLayout:resetAllSubtitle",
                confirmText: "hudLayout:resetAllConfirm",
                cancelText: "general:cancel",
                destructive: !0
              });
              !0 === await XX.getResult() && (0, ZX.W)()
            }()
          },
          children: XX("hudLayout:resetAll")
        })]
      })
    }
    const MC = 350;
    const UC = [function() {
      const {
        t: XX
      } = (0, fX.E)(), [RX, CX] = (0, aX.useState)(!1), nX = (0, aX.useRef)(null);
      return (0, aX.useEffect)((() => {
        var XX;
        RX && (null === (XX = nX.current) || void 0 === XX || XX.scrollIntoView({
          block: "start",
          behavior: "smooth"
        }))
      }), [RX]), (0, jX.jsxs)("div", {
        className: "HudLayoutSection",
        children: [(0, jX.jsx)(VX.e, {
          ref: nX,
          icon: "arrows-up-down-left-right",
          title: XX("hudLayout:title"),
          sub: XX("hudLayout:entrySub"),
          expanded: RX,
          onClick: () => {
            CX(!RX)
          }
        }), RX && (0, jX.jsx)(VC, {})]
      })
    }, function() {
      const {
        t: XX
      } = (0, fX.E)(), {
        gameState: RX
      } = (0, cX.n)(["gameState"]), CX = (0, WX.o)((0, GX.k)("runningSpeed"), (0, GX.k)("walkingSpeed")), aX = !(0, ZX.w)((0, JX.c)().hudElements, "sprint");
      return "inGame" !== RX || CX ? (0, jX.jsx)(PX.e, {
        label: XX("touchSettings:sprintKey"),
        checked: aX,
        onClick: XX => {
          (0, ZX.Y)("sprint", !XX), (0, zX.reportAnalyticsClick)({
            id: "touch_settings.sprint_key",
            value: XX ? "show" : "hide"
          })
        },
        circleInfoText: XX("touchSettings:sprintKeyInfo")
      }) : null
    }, function() {
      const {
        t: XX
      } = (0, fX.E)(), {
        joystickMode: RX,
        touchSpeedCurve: CX,
        autorun: aX,
        jumpLock: nX,
        touchEdgeGuard: AX
      } = (0, cX.n)(["clientEscMenuOptions"]).clientEscMenuOptions;
      return (0, jX.jsxs)(jX.Fragment, {
        children: [(0, jX.jsx)(PX.i, {
          label: XX("settingsMenu:joystick"),
          options: uX.Hb.map((RX => ({
            value: RX,
            label: XX(SX[RX])
          }))),
          value: RX,
          onChange: XX => {
            cX.d.setClientEscMenuOptions({
              joystickMode: XX
            })
          },
          circleInfoText: XX("settingsMenu:joystickInfo")
        }), (0, jX.jsx)(PX.e, {
          label: XX("settingsMenu:preciseWalking"),
          checked: CX,
          onClick: XX => {
            cX.d.setClientEscMenuOptions({
              touchSpeedCurve: XX
            })
          },
          circleInfoText: XX("settingsMenu:preciseWalkingInfo")
        }), (0, jX.jsx)(PX.e, {
          label: XX("settingsMenu:autoRun"),
          checked: aX,
          onClick: XX => {
            cX.d.setClientEscMenuOptions({
              autorun: XX
            })
          },
          circleInfoText: XX("settingsMenu:autoRunInfo")
        }), (0, jX.jsx)(PX.e, {
          label: XX("settingsMenu:jumpLock"),
          checked: nX,
          onClick: XX => {
            cX.d.setClientEscMenuOptions({
              jumpLock: XX
            })
          },
          circleInfoText: XX("settingsMenu:jumpLockInfo")
        }), (0, jX.jsx)(PX.e, {
          label: XX("touchSettings:stopAtEdges"),
          checked: AX,
          onClick: XX => {
            cX.d.setClientEscMenuOptions({
              touchEdgeGuard: XX
            })
          },
          circleInfoText: XX("touchSettings:stopAtEdgesInfo")
        })]
      })
    }, function() {
      return (0, jX.jsx)(TX.e, {})
    }, function() {
      const {
        t: XX
      } = (0, fX.E)(), {
        clientEscMenuOptions: RX
      } = (0, cX.n)(["clientEscMenuOptions"]);
      return (0, pX.c)() ? (0, jX.jsx)(PX.e, {
        label: XX("settingsMenu:vibration"),
        checked: RX.vibration,
        onClick: XX => {
          cX.d.setClientEscMenuOptions({
            vibration: XX
          })
        },
        circleInfoText: XX("settingsMenu:vibrationInfo")
      }) : null
    }];

    function FC() {
      return (0, jX.jsx)(jX.Fragment, {
        children: UC.map(((XX, RX) => (0, jX.jsx)(XX, {}, RX)))
      })
    }
    var xC = CX(9970),
      yC = CX(9963),
      kC = CX(1860);

    function mC() {
      const {
        t: XX
      } = (0, fX.E)(), RX = (0, xC.j)(), CX = yC.h.filter((XX => void 0 !== RX[XX])).length;
      return (0, jX.jsx)("div", {
        className: "ControlsContainer QuickChatPhrasesSection",
        children: (0, jX.jsxs)(lC, {
          title: XX("quickChat:settingsTitle"),
          defaultOpen: !1,
          children: [yC.h.map(((XX, CX) => (0, jX.jsx)(vC, {
            phraseKey: XX,
            number: CX + 1,
            custom: RX[XX]
          }, XX))), CX > 1 && (0, jX.jsx)(LX.I, {
            className: "QuickChatPhrasesResetAll",
            onClick: xC.d,
            children: XX("quickChat:resetAll")
          })]
        })
      })
    }

    function vC(XX) {
      let {
        phraseKey: RX,
        number: CX,
        custom: nX
      } = XX;
      const {
        t: AX
      } = (0, fX.E)(), oX = AX(RX), iX = null !== nX && void 0 !== nX ? nX : oX, cX = (0, aX.useRef)(null);
      return (0, aX.useEffect)((() => {
        const XX = cX.current;
        return () => {
          var CX;
          XX && (null !== (CX = (0, xC.b)()[RX]) && void 0 !== CX ? CX : oX) === iX && (0, xC.i)(RX, XX.value, oX)
        }
      }), [RX, oX, iX]), (0, jX.jsxs)("div", {
        className: "ControlRow QuickChatPhraseRow",
        children: [(0, jX.jsx)(kC.c, {
          domRef: cX,
          className: "QuickChatPhraseInput",
          defaultValue: iX,
          maxLength: XR.Fd,
          ariaLabel: AX("quickChat:phraseNumber", {
            number: CX
          }),
          onEnter: () => {
            var XX;
            null === (XX = cX.current) || void 0 === XX || XX.blur()
          },
          onBlur: () => {
            var XX;
            const CX = cX.current;
            CX && ((0, xC.i)(RX, CX.value, oX), CX.value = null !== (XX = (0, xC.b)()[RX]) && void 0 !== XX ? XX : oX)
          }
        }, iX), (0, jX.jsx)(LX.R, {
          className: "QuickChatPhraseReset",
          disabled: void 0 === nX,
          ariaLabel: AX("quickChat:resetPhrase", {
            number: CX
          }),
          onClick: () => {
            (0, xC.h)(RX)
          },
          children: (0, jX.jsx)(UX.c, {
            name: "rotate-left"
          })
        })]
      })
    }
    var KC = CX(5030);

    function qC() {
      const {
        t: XX
      } = (0, fX.E)(), {
        isTouchScreen: RX,
        clientEscMenuOptions: CX,
        gameState: AX
      } = (0, cX.n)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), oX = (0, GX.k)("ezBridging"), iX = (0, GX.k)("ezTowering"), eX = "inGame" !== AX || !0 === oX, bX = (0, NX.g)(), TX = null !== bX && ("inGame" !== AX || !0 === iX), [, uX] = (0, aX.useReducer)((XX => XX + 1), 0), SX = (0, QX.g)(), [zX, WX] = (0, aX.useState)(KC.g);
      return (0, jX.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [SX && (0, jX.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, jX.jsx)("div", {
            children: XX("controller:settingsControlsNote")
          }), (0, jX.jsx)(LX.R, {
            onClick: () => {
              cX.d.set({
                openSettingsCategory: "controller"
              })
            },
            children: XX("controller:settingsOpenController")
          })]
        }), (0, dX.isTouchscreen)() && !(0, dX.isMobile)() ? (0, jX.jsx)(jX.Fragment, {
          children: (0, jX.jsx)(PX.e, {
            label: XX("settingsMenu:useTouchControls"),
            checked: zX,
            onClick: XX => {
              (0, KC.d)(XX), WX(XX)
            }
          })
        }) : null, RX && (0, jX.jsx)(FC, {}), (RX || SX) && (0, jX.jsx)(mC, {}), eX && (0, jX.jsx)(PX.e, {
          label: XX("settingsMenu:ezBridging"),
          checked: CX.ezBridging,
          onClick: XX => {
            cX.d.setClientEscMenuOptions({
              ezBridging: XX
            })
          },
          circleInfoText: XX("settingsMenu:ezBridgingInfo")
        }), TX && (0, jX.jsx)(PX.e, {
          label: XX("settingsMenu:ezTowering"),
          checked: CX.ezTowering,
          onClick: XX => {
            cX.d.setClientEscMenuOptions({
              ezTowering: XX
            })
          },
          circleInfoText: XX("jump" === bX ? "ezTowering:jumpInfo" : "settingsMenu:ezToweringInfo")
        }), (0, jX.jsx)(PX.e, {
          label: XX("settingsMenu:crouchToggle"),
          checked: CX.crouchIsToggle,
          onClick: XX => {
            cX.d.setClientEscMenuOptions({
              crouchIsToggle: XX
            })
          },
          circleInfoText: XX("settingsMenu:crouchToggleInfo")
        }), (0, jX.jsx)(PX.e, {
          label: XX("settingsMenu:hideUiToggle"),
          checked: CX.hideUiIsToggle,
          onClick: XX => {
            cX.d.setClientEscMenuOptions({
              hideUiIsToggle: XX
            })
          },
          circleInfoText: XX("settingsMenu:hideUiToggleInfo")
        }), "mouseOnly" !== (0, hX.c)() && (0, jX.jsx)(PX.k, {
          name: XX("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: CX.touchscreenSensitivity,
          onChange: XX => {
            cX.d.setClientEscMenuOptions({
              touchscreenSensitivity: XX
            })
          }
        }), !(0, dX.isMobile)() && (0, jX.jsx)(PX.k, {
          name: XX("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: CX.mouseSensitivity,
          onChange: XX => {
            cX.d.setClientEscMenuOptions({
              mouseSensitivity: XX
            })
          }
        }), !(0, dX.isMobile)() && (0, jX.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, jX.jsx)("div", {
            className: "SliderText",
            children: XX("settingsMenu:keyBindings")
          }), nX.h.map((RX => (0, jX.jsx)(lC, {
            title: XX(RX.name.translationKey, RX.name.params),
            defaultOpen: nX.k.has(RX.id),
            children: RX.actions.map((XX => (0, jX.jsx)(YC, {
              noaAction: XX,
              forceUpdate: uX,
              clashesWith: RX.clashesWith,
              showPadGlyph: SX
            }, XX)))
          }, RX.name.translationKey))), (0, jX.jsx)(LX.I, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, nX.I)(), uX()
            },
            children: XX("controls:resetBindings")
          })]
        })]
      })
    }

    function lC(XX) {
      let {
        title: RX,
        defaultOpen: CX,
        children: fX
      } = XX;
      const [nX, AX] = (0, aX.useState)(CX);
      return (0, jX.jsxs)("div", {
        className: iX()("ControlsSection", {
          Collapsed: !nX
        }),
        children: [(0, jX.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            AX(!nX)
          },
          children: [(0, jX.jsx)("div", {
            className: "ControlsSectionTitle",
            children: RX
          }), (0, jX.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), nX && (0, jX.jsx)("div", {
          className: "ControlsSectionRows",
          children: fX
        })]
      })
    }

    function YC(XX) {
      let {
        noaAction: RX,
        forceUpdate: CX,
        clashesWith: oX,
        showPadGlyph: cX
      } = XX;
      const {
        t: dX
      } = (0, fX.E)(), hX = (0, bX.c)(RX), [PX, GX] = (0, aX.useState)(!1), [NX, QX] = (0, aX.useState)("controls:clickToEnterNewBinding"), [TX, uX] = (0, aX.useState)(null), [SX, zX] = (0, aX.useState)(null), WX = (0, aX.useRef)(null);
      (0, aX.useEffect)((() => {
        PX && WX.current && WX.current.focus()
      }), [PX]);
      const ZX = nX.A[RX].filter((XX => AX.g[XX]));
      let JX = null;
      const pX = [],
        BX = oX.flatMap((XX => {
          var RX, CX;
          return null !== (RX = null === (CX = nX.h.find((RX => RX.id === XX))) || void 0 === CX ? void 0 : CX.actions) && void 0 !== RX ? RX : []
        }));
      for (const fX of BX) {
        if (fX === RX) continue;
        const XX = nX.A[fX];
        for (const RX of XX) ZX.includes(RX) && pX.push(dX(nX.D[fX].translationKey, nX.D[fX].params))
      }
      pX.length > 0 && (JX = dX("controls:sharedBindingsWarning") + " ", JX += pX.join(", "));
      const VX = () => {
          GX(!1), uX(null), QX("controls:clickToEnterNewBinding"), zX(null)
        },
        MX = () => "BindingInput_" + RX;
      return (0, jX.jsxs)("div", {
        className: iX()("ControlRow", {
          WarningBorder: null !== JX
        }),
        children: [(0, jX.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, jX.jsxs)("div", {
            className: "ControlName",
            children: [dX(nX.D[RX].translationKey, nX.D[RX].params), cX && hX && (0, jX.jsx)(eX.d, {
              glyph: hX,
              className: "ControlPadGlyph"
            })]
          }), (0, jX.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, jX.jsxs)("div", {
              className: "ControlBindingsList",
              children: [ZX.map((XX => (0, jX.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, jX.jsx)("div", {
                  children: (0, nX.s)(XX)
                }), (0, jX.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const fX = (0, nX.E)(RX, XX);
                    fX.isError() ? zX(fX.asError().message) : zX(null), CX()
                  },
                  children: "\xd7"
                })]
              }, XX))), !PX && (0, jX.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                onClick: () => {
                  GX(!0), zX(null)
                },
                children: (0, jX.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), PX && (0, jX.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, jX.jsxs)("div", {
                className: "InputContainer",
                children: [(0, jX.jsx)("div", {
                  className: "InputOverlay",
                  children: TX ? (0, nX.s)(TX) : (0, jX.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: dX(NX)
                  })
                }), (0, jX.jsx)("input", {
                  ref: WX,
                  id: MX(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: XX => {
                    if ("Escape" === XX.code) return VX(), XX.preventDefault(), void XX.stopPropagation();
                    const RX = XX.code;
                    AX.c.includes(RX) ? (zX(null), uX(RX)) : (zX("controls:keyIsReserved"), uX(null)), XX.preventDefault(), XX.stopPropagation()
                  },
                  onMouseDown: XX => {
                    const RX = "Mouse" + (XX.button + 1);
                    document.activeElement && document.activeElement.id === MX() ? AX.c.includes(RX) ? (zX(null), uX(RX)) : (zX("controls:keyIsReserved"), uX(null)) : QX("controls:enterNewBinding"), XX.stopPropagation()
                  },
                  onBlur: () => {
                    QX("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, jX.jsx)(LX.d, {
                onPointerDown: XX => {
                  XX.preventDefault()
                },
                onClick: () => {
                  (0, nX.e)(RX, TX), CX(), VX()
                },
                className: "ControlBindingAddButton",
                disabled: null === TX,
                children: dX("general:add")
              }), (0, jX.jsx)("div", {
                className: "ControlBindingAddCancel",
                onClick: () => {
                  VX()
                },
                children: "\xd7"
              })]
            }), SX && (0, jX.jsx)("div", {
              className: "ControlBindingError",
              children: dX(SX)
            })]
          })]
        }), JX && (0, jX.jsx)("div", {
          className: "ControlRowWarning",
          children: JX
        })]
      })
    }
  },
  10075: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => AX
    });
    var fX = CX(58),
      aX = CX(1482),
      nX = CX(1373);
    const AX = (0, fX.forwardRef)((function(XX, RX) {
      let {
        icon: CX,
        title: fX,
        sub: AX,
        expanded: oX,
        onClick: iX
      } = XX;
      return (0, nX.jsxs)("button", {
        ref: RX,
        type: "button",
        className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
        "aria-expanded": oX,
        onClick: iX,
        children: [(0, nX.jsx)(aX.c, {
          name: CX,
          className: "FeaturedSettingsEntryIcon"
        }), (0, nX.jsxs)("span", {
          className: "FeaturedSettingsEntryText",
          children: [(0, nX.jsx)("span", {
            className: "FeaturedSettingsEntryTitle",
            children: fX
          }), (0, nX.jsx)("span", {
            className: "FeaturedSettingsEntrySub",
            children: AX
          })]
        }), (0, nX.jsx)("span", {
          className: "FeaturedSettingsEntryChevron",
          children: "\u25be"
        })]
      })
    }))
  },
  10121: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => AX
    });
    var fX = CX(1189),
      aX = CX.n(fX),
      nX = CX(1373);

    function AX(XX) {
      let {
        label: RX,
        value: CX,
        swatches: fX,
        customLabel: AX,
        onChange: oX
      } = XX;
      const iX = !fX.some((XX => XX.colour === CX));
      return (0, nX.jsxs)("div", {
        className: "SettingBox SettingsColourRow",
        children: [(0, nX.jsx)("div", {
          className: "SliderText",
          children: RX
        }), (0, nX.jsxs)("div", {
          className: "SettingsSwatches",
          role: "radiogroup",
          "aria-label": RX,
          children: [fX.map((XX => (0, nX.jsx)("button", {
            type: "button",
            role: "radio",
            "aria-checked": XX.colour === CX,
            "aria-label": XX.label,
            "data-pad-focusable": !0,
            className: aX()("SettingsSwatch", {
              Selected: XX.colour === CX
            }),
            style: {
              background: XX.colour
            },
            onClick: () => {
              oX(XX.colour)
            }
          }, XX.colour))), (0, nX.jsx)("label", {
            className: aX()("SettingsSwatch SettingsSwatchCustom", {
              Selected: iX
            }),
            style: iX ? {
              background: CX
            } : void 0,
            title: AX,
            "data-pad-focusable": !0,
            children: (0, nX.jsx)("input", {
              type: "color",
              "aria-label": AX,
              value: CX,
              onChange: XX => {
                oX(XX.target.value)
              }
            })
          })]
        })]
      })
    }
  },
  9857: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => bX,
      g: () => eX,
      i: () => cX,
      j: () => QX,
      n: () => TX,
      p: () => hX
    });
    var fX = CX(1851),
      aX = CX(1931);
    const nX = XX => XX >= 56320 && XX <= 57343,
      AX = XX => XX >= 55296 && XX <= 56319,
      oX = (XX, RX) => RX >= 2 && nX(XX.charCodeAt(RX - 1)) && AX(XX.charCodeAt(RX - 2)) ? RX - 2 : Math.max(0, RX - 1),
      iX = (XX, RX) => {
        let CX;
        var fX, aX;
        return CX = XX.start !== XX.end ? RX < 0 ? XX.start : XX.end : RX < 0 ? oX(XX.value, XX.start) : (fX = XX.value, (aX = XX.start) + 1 < fX.length && AX(fX.charCodeAt(aX)) && nX(fX.charCodeAt(aX + 1)) ? aX + 2 : Math.min(fX.length, aX + 1)), {
          value: XX.value,
          start: CX,
          end: CX
        }
      },
      LX = ["text", "search", "url", "email", "tel", "password", "number"],
      cX = XX => !(!(0, aX.b)(XX) || XX.isContentEditable || XX.hasAttribute("data-pad-no-osk")) && (XX instanceof HTMLTextAreaElement || XX instanceof HTMLInputElement && LX.includes(XX.type)),
      dX = XX => null !== XX.selectionStart,
      hX = XX => {
        var RX, CX;
        const {
          value: fX
        } = XX;
        return {
          value: fX,
          start: null !== (RX = XX.selectionStart) && void 0 !== RX ? RX : fX.length,
          end: null !== (CX = XX.selectionEnd) && void 0 !== CX ? CX : fX.length
        }
      },
      PX = (XX, RX, CX) => {
        if (XX.readOnly) return;
        const aX = XX instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(aX, "value").set.call(XX, RX.value), dX(XX) && XX.setSelectionRange(RX.start, RX.end), (0, fX.d)(XX, new InputEvent("input", {
          bubbles: !0,
          inputType: CX
        }))
      };
    let GX = !1;
    const NX = (XX, RX) => !!document.execCommand(XX, !1, RX) || (GX || (GX = !0, console.warn(`execCommand("${XX}") failed; the on-screen keyboard is setting the value directly`)), !1),
      eX = (XX, RX) => {
        NX("insertText", RX) || PX(XX, function(XX, RX) {
          let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
          const fX = XX.value.slice(0, XX.start),
            aX = XX.value.slice(XX.end);
          let nX = CX < 0 ? RX.length : Math.max(0, CX - fX.length - aX.length);
          nX > 0 && nX < RX.length && AX(RX.charCodeAt(nX - 1)) && nX--;
          const oX = RX.slice(0, nX),
            iX = fX.length + oX.length;
          return {
            value: fX + oX + aX,
            start: iX,
            end: iX
          }
        }(hX(XX), RX, XX.maxLength), "insertText")
      },
      bX = XX => {
        NX("delete") || PX(XX, (XX => {
          const RX = XX.start === XX.end ? oX(XX.value, XX.start) : XX.start;
          return {
            value: XX.value.slice(0, RX) + XX.value.slice(XX.end),
            start: RX,
            end: RX
          }
        })(hX(XX)), "deleteContentBackward")
      },
      QX = (XX, RX) => {
        if (!dX(XX)) return;
        const CX = iX(hX(XX), RX);
        XX.setSelectionRange(CX.start, CX.end)
      },
      TX = XX => {
        dX(XX) && 0 === XX.selectionStart && 0 === XX.selectionEnd && XX.setSelectionRange(XX.value.length, XX.value.length)
      }
  },
  10032: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => iX
    });
    var fX = CX(23),
      aX = CX(2362),
      nX = CX(1503),
      AX = CX(1539),
      oX = CX(4941);
    const iX = async () => {
      if ((0, AX.m)()) {
        if (!0 !== await nX.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            destructive: !0
          }).getResult() || "inGame" !== fX.d.get("gameState")) return
      }
      const XX = await (0, oX.d)();
      "stay" !== XX && "inGame" === fX.d.get("gameState") && ("save" === XX && (0, oX.j)(), (0, aX.h)())
    }
  },
  10039: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => iX,
      d: () => nX,
      h: () => AX,
      i: () => aX,
      j: () => oX
    });
    var fX = CX(2174);
    const aX = "controllerPadShopOpen",
      nX = XX => fX.k.includes(XX),
      AX = XX => Object.values(XX).some((XX => !1 !== XX.canBuy && !XX.isRewardedAd)),
      oX = (XX, RX, CX) => {
        var fX, aX, AX, oX;
        const iX = XX.filter((XX => !nX(XX))),
          LX = null !== RX && XX.includes(RX) ? RX : null;
        return null !== LX && !nX(LX) && CX(LX) ? LX : null !== (fX = null !== (aX = null !== (AX = null !== (oX = iX.find(CX)) && void 0 !== oX ? oX : iX[0]) && void 0 !== AX ? AX : LX) && void 0 !== aX ? aX : XX[0]) && void 0 !== fX ? fX : null
      },
      iX = XX => XX.userInput || XX.isRewardedAd || "boolean" === typeof XX.isSelected ? null : JSON.stringify([XX.image, XX.cost, XX.currency, XX.amount, XX.customTitle, XX.buyButtonText, XX.description, XX.canBuy])
  },
  10053: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => LX,
      g: () => cX
    });
    var fX = CX(58),
      aX = CX(1585),
      nX = CX(2234),
      AX = CX(1549),
      oX = CX(1567),
      iX = CX(1373);
    const LX = () => {
        const XX = (0, AX.r)();
        if ((0, fX.useEffect)((() => {
            (0, AX.l)()
          }), []), !XX) return null;
        const {
          ControllerCategory: RX
        } = XX;
        return (0, iX.jsx)(oX.c, {
          children: (0, iX.jsx)(RX, {})
        })
      },
      cX = () => {
        var XX;
        const RX = (0, AX.r)(),
          [, CX] = (0, fX.useReducer)((XX => XX + 1), 0);
        return (0, aX.c)(nX.b, CX), null !== (XX = null === RX || void 0 === RX ? void 0 : RX.hasActivePad()) && void 0 !== XX && XX
      }
  },
  9852: (XX, RX, CX) => {
    CX.d(RX, {
      A: () => WX,
      C: () => LX,
      D: () => JX,
      E: () => SX,
      G: () => zX,
      I: () => eX,
      L: () => iX,
      N: () => cX,
      b: () => bX,
      f: () => ZX,
      h: () => jX,
      l: () => uX,
      p: () => GX,
      s: () => NX,
      u: () => hX,
      y: () => PX
    });
    var fX = CX(27),
      aX = CX(1851),
      nX = CX(9854),
      AX = CX(9857),
      oX = CX(3403);
    const iX = XX => (0, AX.i)(XX),
      LX = XX => {
        const RX = XX.getBoundingClientRect();
        return {
          x: RX.left + RX.width / 2,
          y: RX.top + RX.height / 2
        }
      },
      cX = (XX, RX, CX) => ({
        bubbles: !0,
        cancelable: !0,
        composed: !0,
        view: window,
        clientX: XX.x,
        clientY: XX.y,
        screenX: XX.x,
        screenY: XX.y,
        button: RX,
        buttons: CX,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: !0
      }),
      dX = (XX, RX) => {
        (0, aX.d)(XX, RX)
      },
      hX = function(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const fX = 0 === CX ? 1 : 2;
        dX(XX, new PointerEvent("pointerdown", cX(RX, CX, fX))), dX(XX, new MouseEvent("mousedown", cX(RX, CX, fX)))
      },
      PX = function(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        dX(XX, new PointerEvent("pointerup", cX(RX, CX, 0))), dX(XX, new MouseEvent("mouseup", cX(RX, CX, 0)))
      },
      GX = function(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        hX(XX, RX, CX), PX(XX, RX, CX), dX(XX, 0 === CX ? new MouseEvent("click", cX(RX, 0, 0)) : new MouseEvent("contextmenu", cX(RX, 2, 0)))
      },
      NX = function(XX, RX, CX) {
        let {
          leaveBelow: fX = null,
          enterBelow: aX = null
        } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        if (XX !== RX) {
          if (null !== XX && void 0 !== XX && XX.isConnected) {
            const aX = {
              ...cX(CX, 0, 0),
              relatedTarget: RX
            };
            dX(XX, new PointerEvent("pointerout", aX)), dX(XX, new MouseEvent("mouseout", aX));
            const nX = XX => !!RX && XX.contains(RX) || !!fX && XX.contains(fX);
            for (let RX = XX; RX && !nX(RX); RX = RX.parentElement) dX(RX, new PointerEvent("pointerleave", {
              ...aX,
              bubbles: !1
            })), dX(RX, new MouseEvent("mouseleave", {
              ...aX,
              bubbles: !1
            }))
          }
          if (RX) {
            const fX = {
              ...cX(CX, 0, 0),
              relatedTarget: XX
            };
            dX(RX, new PointerEvent("pointerover", fX)), dX(RX, new MouseEvent("mouseover", fX));
            const nX = [],
              AX = RX => !(null === XX || void 0 === XX || !XX.isConnected) && RX.contains(XX) || !!aX && RX.contains(aX);
            for (let XX = RX; XX && !AX(XX); XX = XX.parentElement) nX.push(XX);
            for (const XX of nX.reverse()) dX(XX, new PointerEvent("pointerenter", {
              ...fX,
              bubbles: !1
            })), dX(XX, new MouseEvent("mouseenter", {
              ...fX,
              bubbles: !1
            }));
            dX(RX, new PointerEvent("pointermove", cX(CX, 0, 0))), dX(RX, new MouseEvent("mousemove", cX(CX, 0, 0)))
          }
        } else RX && (dX(RX, new PointerEvent("pointermove", cX(CX, 0, 0))), dX(RX, new MouseEvent("mousemove", cX(CX, 0, 0))))
      },
      eX = XX => {
        fX.j.ed(nX.h, XX)
      },
      bX = XX => {
        if (iX(XX)) return void eX(XX);
        const RX = XX.hasAttribute("data-pad-focusable") ? XX.querySelector("a[href]") : null,
          CX = null !== RX && void 0 !== RX ? RX : XX;
        GX(CX, LX(CX))
      },
      QX = ".Dropdown-root.is-open",
      TX = XX => {
        const RX = XX.querySelector(".Dropdown-control");
        return bX(RX), RX
      },
      uX = XX => {
        var RX;
        const CX = null !== (RX = XX.closest(QX)) && void 0 !== RX ? RX : XX.querySelector(QX);
        return CX ? TX(CX) : null
      },
      jX = XX => {
        for (const RX of document.querySelectorAll(QX)) RX.contains(XX) || TX(RX)
      },
      SX = XX => null !== XX.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
      zX = XX => {
        const RX = XX ? document.elementFromPoint(XX.x, XX.y) : null;
        return !(null === RX || void 0 === RX || !RX.closest("[data-pad-repeat]"))
      },
      WX = XX => {
        var RX;
        return null !== (RX = [...XX.querySelectorAll("[data-pad-back]")].find(oX.r)) && void 0 !== RX ? RX : null
      },
      ZX = XX => {
        const RX = WX(XX);
        return !!RX && (bX(RX), !0)
      },
      JX = XX => {
        var RX, CX, fX, aX;
        return null !== (RX = null !== (CX = null !== (fX = XX.getAttribute("data-pad-key")) && void 0 !== fX ? fX : XX.getAttribute("href")) && void 0 !== CX ? CX : null === (aX = XX.querySelector("a[href]")) || void 0 === aX ? void 0 : aX.getAttribute("href")) && void 0 !== RX ? RX : null
      }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);