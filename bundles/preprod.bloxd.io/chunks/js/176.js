export const id = 176;
export const ids = [176];
export const modules = {
  10617: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => SV
    });
    var tV = PV(24),
      pV = PV(1338),
      fV = PV(6442),
      IV = PV(1452);

    function SV(VV) {
      let {
        note: XV
      } = VV;
      const {
        t: PV
      } = (0, pV.F)(), {
        clientEscMenuOptions: SV
      } = (0, tV.k)(["clientEscMenuOptions"]);
      return (0, IV.jsx)(fV.b, {
        label: PV("touchSettings:actionButtons"),
        checked: SV.touchActionButtons,
        onClick: VV => {
          tV.b.setClientEscMenuOptions({
            touchActionButtons: VV
          })
        },
        circleInfoText: PV("touchSettings:actionButtonsInfo"),
        note: XV
      })
    }
  },
  10606: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => hP,
      e: () => oP
    });
    var tV = PV(1338),
      pV = PV(70),
      fV = PV(2363),
      IV = PV(2370),
      SV = PV(1250),
      gV = PV.n(SV),
      jV = PV(1736),
      ZV = PV(24),
      cV = PV(112),
      bV = PV(124),
      kV = PV(6442),
      LV = PV(3727),
      TV = PV(306),
      wV = PV(2375),
      nV = PV(2382),
      eV = PV(10610),
      sV = PV(10617),
      YV = PV(396),
      UV = PV(1452);
    const CV = {
      floating: "settingsMenu:joystickFloating",
      fixed_shown: "settingsMenu:joystickFixed",
      fixed_hidden: "settingsMenu:joystickHidden"
    };
    var lV = PV(1763),
      EV = PV(10624),
      OV = PV(3771),
      FV = PV(3855);
    var KV = PV(10632);
    var rV = PV(1634),
      WV = PV(10641),
      dV = PV(1682),
      aV = PV(1596),
      iV = PV(10649);

    function zV(VV) {
      let {
        className: XV,
        keepPlace: PV
      } = VV;
      return PV ? (0, UV.jsx)("div", {
        className: gV()(XV, "Placeholder")
      }) : null
    }

    function uV(VV) {
      let {
        id: XV,
        elements: PV,
        actionButtons: pV,
        keyNames: fV,
        className: IV,
        keepPlace: SV,
        onHidden: gV
      } = VV;
      const {
        t: ZV
      } = (0, tV.F)();
      if (!iV.l[XV].hide) return (0, UV.jsx)(zV, {
        className: IV,
        keepPlace: SV
      });
      const cV = (0, OV.v)(PV, XV);
      return (0, UV.jsx)(jV.N, {
        className: IV,
        ariaLabel: ZV(cV ? "hudLayout:showElement" : "hudLayout:hideElement", {
          name: (0, iV.A)(XV, pV, ZV, fV)
        }),
        pressed: !cV,
        onClick: () => {
          gV(XV, !cV)
        },
        children: (0, UV.jsx)(aV.e, {
          name: cV ? "eye-slash" : "eye"
        })
      })
    }

    function vV(VV) {
      let {
        id: XV,
        elements: PV,
        actionButtons: pV,
        keyNames: fV,
        className: IV,
        keepPlace: SV,
        onlyWhenMoved: gV,
        locked: ZV,
        onReset: cV
      } = VV;
      const {
        t: bV
      } = (0, tV.F)(), kV = iV.l[XV], LV = (0, OV.H)(PV[XV]);
      return !kV.move && !kV.scale || gV && LV ? (0, UV.jsx)(zV, {
        className: IV,
        keepPlace: SV
      }) : (0, UV.jsx)(jV.N, {
        className: IV,
        disabled: LV || ZV,
        ariaLabel: bV("hudLayout:resetElement", {
          name: (0, iV.A)(XV, pV, bV, fV)
        }),
        analyticsClick: {
          id: "hud_layout.reset_element",
          value: XV
        },
        onClick: VV => {
          gV && oV(VV.currentTarget), cV(XV)
        },
        children: (0, UV.jsx)(aV.e, {
          name: "rotate-left"
        })
      })
    }

    function DV(VV) {
      let {
        id: XV,
        actionButtons: PV,
        keyNames: pV,
        className: fV,
        keepPlace: IV,
        locked: SV,
        lockable: gV,
        onLocked: ZV
      } = VV;
      const {
        t: cV
      } = (0, tV.F)();
      return gV || SV ? (0, UV.jsx)(jV.N, {
        className: fV,
        ariaLabel: cV(SV ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
          name: (0, iV.A)(XV, PV, cV, pV)
        }),
        pressed: SV,
        active: SV,
        analyticsClick: {
          id: "hud_layout.edit",
          value: `${SV?"unlock":"lock"}:${XV}`
        },
        onClick: () => {
          ZV(XV, !SV)
        },
        children: (0, UV.jsx)(aV.e, {
          name: SV ? "lock" : "lock-open"
        })
      }) : (0, UV.jsx)(zV, {
        className: fV,
        keepPlace: IV
      })
    }

    function BV(VV) {
      let {
        className: XV,
        open: PV,
        name: pV,
        onToggle: fV
      } = VV;
      const {
        t: IV
      } = (0, tV.F)();
      return (0, UV.jsx)(jV.N, {
        className: XV,
        ariaLabel: IV(PV ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
          name: pV
        }),
        pressed: PV,
        analyticsClick: {
          id: "hud_layout.children",
          value: PV ? "close" : "open"
        },
        onClick: () => {
          fV(!PV)
        },
        children: (0, UV.jsx)(aV.e, {
          name: PV ? "angle-up" : "angle-down"
        })
      })
    }

    function QV(VV, XV) {
      var PV;
      VV.contains(document.activeElement) && XV.focus({
        preventScroll: !0
      }), null === (PV = (0, dV.i)()) || void 0 === PV || PV.handOverPadFocus(VV, XV)
    }

    function oV(VV) {
      const XV = VV.closest("[data-hud-row]"),
        PV = null === XV || void 0 === XV ? void 0 : XV.querySelector(".HudElementRowName");
      return !(!XV || !PV) && (QV(XV, PV), !0)
    }
    const hV = "button:not(:disabled), [role=button]:not([aria-disabled='true'])";

    function qV(VV, XV) {
      return "joystick" === VV && !XV
    }

    function GV() {
      const {
        t: VV
      } = (0, tV.F)();
      return (0, UV.jsx)(jV.N, {
        className: "HudFixJoystickButton",
        analyticsClick: {
          id: "hud_layout.fix_joystick"
        },
        onClick: VV => {
          const XV = VV.currentTarget;
          if (!oV(XV)) {
            const VV = function(VV) {
              var XV, PV;
              const tV = [VV.previousElementSibling, VV.nextElementSibling].find((VV => VV instanceof HTMLElement && VV.matches(hV)));
              return null !== (XV = null !== tV && void 0 !== tV ? tV : null === (PV = VV.closest(".HudLayoutSidePanel, .HudFullScreenToolbar")) || void 0 === PV ? void 0 : PV.querySelector(`:is(${hV}):not(.HudFixJoystickButton)`)) && void 0 !== XV ? XV : null
            }(XV);
            VV && QV(XV, VV)
          }
          ZV.b.setClientEscMenuOptions({
            joystickMode: "fixed_shown"
          })
        },
        children: VV("hudLayout:fixJoystick")
      })
    }
    var JV = PV(87),
      NV = PV(1439),
      RV = PV(4906),
      MV = PV(4359),
      AV = PV(10652),
      yV = PV(10659),
      xV = PV(3839),
      HV = PV(3860),
      mV = PV(4986),
      VX = PV(411),
      XX = PV(10662);
    const PX = VV => ({
      [iV.h]: VV
    });

    function tX(VV) {
      let {
        id: XV,
        slot: PV,
        icon: tV,
        label: fV,
        hidden: IV,
        className: SV,
        face: jV
      } = VV;
      const ZV = (0, pV.useRef)(null);
      return (0, pV.useLayoutEffect)((() => {
        jV && ZV.current && (0, XX.p)(ZV.current, jV)
      }), [jV]), (0, UV.jsxs)("div", {
        className: gV()("TouchKeyHit", `TouchSlot${PV}`, SV, {
          HudPreviewGhost: IV.has(XV)
        }),
        ...PX(XV),
        children: [jV && (0, UV.jsx)("div", {
          ref: ZV,
          className: gV()("TouchKey", {
            Labelled: jV.classList.contains("Labelled")
          })
        }), !jV && (0, UV.jsxs)("div", {
          className: gV()("TouchKey", {
            Labelled: void 0 !== fV
          }),
          children: [tV && (0, UV.jsx)(aV.e, {
            name: tV
          }), void 0 !== fV && (0, UV.jsx)("span", {
            className: "TouchKeyLabel",
            children: fV
          })]
        })]
      })
    }

    function pX(VV) {
      let {
        item: XV,
        selected: PV
      } = VV;
      const tV = (0, pV.useRef)(null);
      return (0, pV.useLayoutEffect)((() => {
        tV.current && (0, XX.p)(tV.current, XV)
      }), [XV]), (0, UV.jsx)("div", {
        ref: tV,
        className: gV()("InvenItem", {
          Selected: PV
        })
      })
    }
    const fX = {
        emotes: "face-smile",
        perspective: "video",
        scoreboard: "list",
        tasks: "bars",
        cosmetics: "shirt",
        invite: "user-plus",
        settings: "gear"
      },
      IX = VV => void 0 === VV ? {} : {
        style: {
          "--parked": VV
        }
      };

    function SX(VV) {
      let {
        id: XV,
        hidden: PV,
        parked: tV,
        unslotted: pV = !1
      } = VV;
      return (0, UV.jsx)("div", {
        className: gV()("TopRightIcon", HV.o[XV], {
          HudPreviewGhost: PV.has(XV),
          [xV.b]: void 0 !== tV,
          [xV.f]: pV
        }),
        ...IX(tV),
        children: (0, UV.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          ...PX(XV),
          children: (0, UV.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, UV.jsx)(aV.e, {
              name: fX[XV]
            })
          })
        })
      })
    }

    function gX(VV) {
      let {
        portraitPhone: XV,
        icons: PV,
        pinnedIcons: tV,
        hidden: fV,
        moved: IV,
        trayState: SV
      } = VV;
      const jV = XV ? (0, xV.B)(PV) : [],
        ZV = PV.filter((VV => "settings" === VV)),
        cV = PV.filter((VV => "settings" !== VV && !jV.includes(VV))).reverse(),
        bV = jV.length > 0 && "gone" === SV,
        kV = [...ZV, ...bV ? ["tray"] : [], ...cV].filter((VV => "tray" === VV || fV.has(VV) && !IV.has(VV))),
        LV = VV => {
          const XV = kV.indexOf(VV);
          return XV < 0 ? void 0 : XV
        },
        TV = (VV, XV) => (0, UV.jsx)(SX, {
          id: VV,
          hidden: fV,
          parked: XV ? LV(VV) : void 0,
          unslotted: XV && fV.has(VV) && IV.has(VV)
        }, VV);
      return (0, UV.jsxs)("div", {
        className: gV()("TopRightIcons TouchInGame", {
          Column: XV
        }),
        children: [ZV.map((VV => TV(VV, !0))), jV.length > 0 && (0, UV.jsxs)("div", {
          className: gV()("TopRightIcon TopRightTrayToggle Open", {
            [xV.b]: bV
          }),
          ...IX(LV("tray")),
          children: [(0, UV.jsx)("div", {
            className: gV()("UiItemIcon SmallTextBold", {
              HudPreviewGhost: "filled" !== SV
            }),
            children: (0, UV.jsx)("div", {
              className: "ScaleOnHover",
              children: (0, UV.jsx)(aV.e, {
                name: "ellipsis"
              })
            })
          }), (0, UV.jsx)("div", {
            className: "TopRightTray",
            children: jV.map((VV => TV(VV, !1)))
          })]
        }), cV.map((VV => (0, UV.jsxs)(pV.Fragment, {
          children: ["perspective" === VV && null !== tV.rightOfCamera && (0, UV.jsx)(jX, {
            icon: tV.rightOfCamera
          }), TV(VV, !0)]
        }, VV))), null !== tV.leftEnd && (0, UV.jsx)(jX, {
          icon: tV.leftEnd
        })]
      })
    }

    function jX(VV) {
      let {
        icon: XV
      } = VV;
      return (0, UV.jsx)("div", {
        className: "TopRightIcon",
        children: (0, UV.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          children: (0, UV.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, UV.jsx)(aV.e, {
              name: XV
            })
          })
        })
      })
    }

    function ZX(VV) {
      let {
        next: XV,
        hidden: PV
      } = VV;
      return (0, UV.jsx)("div", {
        className: gV()("HotBarArrow", XV ? "Next" : "Previous", {
          HudPreviewGhost: PV
        }),
        ...PX("arrows"),
        children: (0, UV.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          children: (0, UV.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, UV.jsx)(aV.e, {
              name: XV ? "caret-right" : "caret-left"
            })
          })
        })
      })
    }

    function cX() {
      return (0, UV.jsx)("div", {
        className: "SocialBarContainer",
        children: (0, UV.jsx)("div", {
          className: "SocialBarOuter",
          children: (0, UV.jsx)("div", {
            className: "SocialBar",
            children: (0, UV.jsx)("div", {
              className: "CondensedSocialBarInner",
              children: (0, UV.jsx)("div", {
                className: "CondensedSectionsContainer",
                children: (0, UV.jsxs)("div", {
                  className: "CondensedSections",
                  children: [(0, UV.jsxs)("div", {
                    className: "CondensedSection CondensedSectionFriendRequests",
                    children: [(0, UV.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, UV.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, UV.jsx)(aV.e, {
                        name: "user-clock"
                      })
                    })]
                  }), (0, UV.jsx)("div", {
                    className: "SocialBarDividerContainer",
                    children: (0, UV.jsx)("div", {
                      className: "SocialBarDivider"
                    })
                  }), (0, UV.jsxs)("div", {
                    className: "CondensedSection CondensedSectionOnlineFriends",
                    children: [(0, UV.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, UV.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, UV.jsx)(aV.e, {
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
    const bX = [{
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

    function kX(VV) {
      let {
        ghost: XV
      } = VV;
      const {
        t: PV
      } = (0, tV.F)();
      return (0, UV.jsx)("div", {
        className: gV()("EffectInfosWrapper", {
          HudPreviewGhost: XV
        }),
        ...PX("effects"),
        children: bX.map((VV => {
          let {
            icon: XV,
            labelKey: tV,
            level: pV,
            leftMs: fV
          } = VV;
          return (0, UV.jsxs)("div", {
            className: "EffectInfo",
            children: [(0, UV.jsx)("span", {
              className: "EffectInfoIcon HudPreviewEffectIcon",
              children: (0, UV.jsx)(aV.e, {
                name: XV
              })
            }), (0, UV.jsxs)("div", {
              className: gV()("EffectInfoRightSide", {
                Untimed: null === fV
              }),
              children: [(0, UV.jsxs)("div", {
                className: "EffectInfoNameWrapper",
                children: [(0, UV.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: PV(tV)
                }), pV > 1 && (0, UV.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: (0, VX.U)(pV)
                })]
              }), null !== fV && (0, UV.jsx)("div", {
                className: "EffectInfoDuration SmallTextLight",
                children: (0, VX.nb)(fV)
              })]
            })]
          }, tV)
        }))
      })
    }
    const LX = {
        J: "JumpKey",
        C: "CrouchKey"
      },
      TX = {
        P: {
          icon: "crosshairs",
          labelKey: "touchKeys:scope"
        },
        X: {
          icon: "feather-pointed",
          labelKey: "touchKeys:fly"
        }
      },
      wX = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      nX = {
        0: "swords",
        1: "hammer",
        2: "cube",
        3: "cubes",
        5: "cookie"
      };

    function eX(VV) {
      let {
        presence: XV,
        portraitPhone: PV,
        hidden: pV,
        actionButtons: fV,
        joystickFixed: IV,
        keysAbove: SV,
        auraBar: jV,
        trayState: ZV,
        moved: bV
      } = VV;
      const {
        t: kV
      } = (0, tV.F)(), {
        faces: LV,
        items: TV
      } = XV, wV = VV => ({
        HudPreviewGhost: (0, iV.L)(VV).some((VV => pV.has(VV)))
      });
      return (0, UV.jsxs)("div", {
        className: "InGameUi HudPreviewInGameUi",
        children: [(0, UV.jsx)("div", {
          className: "InGameHeaderContainer Touchscreen",
          children: (0, UV.jsxs)("div", {
            className: "InGameHeader",
            children: [(0, UV.jsx)("div", {
              className: "InGameHeaderLogo",
              children: "bloxd.io"
            }), (0, UV.jsx)("div", {
              className: "InGameHeaderSpacer"
            }), (0, UV.jsx)("div", {
              className: "InGameHeaderGameName",
              children: kV("hudLayout:previewGameName")
            })]
          })
        }), (0, UV.jsx)("div", {
          className: "TopLeftElements",
          children: (0, UV.jsx)("div", {
            className: "InGameHeaderAndChat",
            children: (0, UV.jsxs)("div", {
              className: "Chat",
              children: [(0, UV.jsx)("div", {
                className: "ChatMessages HideScrollbar",
                children: [kV("hudLayout:previewChatLine"), kV("hudLayout:previewChatJoined", {
                  name: "Arthur"
                }), kV("hudLayout:previewChatJoined", {
                  name: "Alex"
                })].map((VV => (0, UV.jsx)("div", {
                  className: "MessageWrapper",
                  children: (0, UV.jsx)("div", {
                    className: "TextFromServer",
                    children: (0, UV.jsx)("div", {
                      className: "IndividualText",
                      children: VV
                    })
                  })
                }, VV)))
              }), (0, UV.jsxs)("div", {
                className: "ChatIcons",
                children: [(0, UV.jsx)("button", {
                  type: "button",
                  tabIndex: -1,
                  className: gV()("ChatIconWrapper SmallTextLight", wV("chat")),
                  ...PX("chat"),
                  children: (0, UV.jsx)(aV.e, {
                    name: "comment-dots",
                    className: "ChatIcon"
                  })
                }), (0, UV.jsx)("div", {
                  className: "QuickChat",
                  children: (0, UV.jsx)("button", {
                    type: "button",
                    tabIndex: -1,
                    className: gV()("QuickChatIconWrapper SmallTextLight", wV("quickChat")),
                    ...PX("quickChat"),
                    children: (0, UV.jsx)(aV.e, {
                      name: "comment-smile",
                      className: "QuickChatIcon"
                    })
                  })
                })]
              })]
            })
          })
        }), (0, UV.jsx)("div", {
          className: "RightElements RightElementsTouchscreen",
          children: (0, UV.jsxs)("div", {
            className: "TopRightElements",
            children: [(0, UV.jsx)("div", {
              className: "TopRightElementsLeft",
              children: (0, UV.jsx)("div", {
                className: "TopRightIconsContainer",
                ...PX("menu"),
                children: (0, UV.jsx)(gX, {
                  portraitPhone: PV,
                  icons: XV.rowIcons,
                  pinnedIcons: XV.pinnedIcons,
                  hidden: pV,
                  trayState: ZV,
                  moved: bV
                })
              })
            }), cV.featureFlags.useSocialFeatures && (0, UV.jsx)("div", {
              className: "TopRightElementsRight",
              children: (0, UV.jsx)(cX, {})
            })]
          })
        }), (0, UV.jsx)("div", {
          className: "HudPreviewCrosshair"
        }), (0, UV.jsx)("div", {
          className: "TouchInteractHit HudPreviewInteract",
          children: (0, UV.jsxs)("div", {
            className: "TouchInteractKey",
            ...PX("interact"),
            children: [(0, UV.jsx)("div", {
              className: "TouchInteractIcon",
              children: (0, UV.jsx)(aV.e, {
                name: "hand-back-point-up"
              })
            }), (0, UV.jsx)("div", {
              children: kV("hudLayout:previewInteract")
            })]
          })
        }), (0, UV.jsx)("div", {
          className: "BottomCentre",
          children: (0, UV.jsxs)("div", {
            className: "BottomElements",
            children: [(0, UV.jsx)("div", {
              className: "BottomLeftElements Touch",
              children: (0, UV.jsx)(kX, {
                ghost: pV.has("effects")
              })
            }), (0, UV.jsxs)("div", {
              className: "BottomMiddleElements",
              children: [(0, UV.jsx)("div", {
                className: "BottomScreenStatBarList",
                ...PX("hotbar"),
                children: (0, UV.jsx)("div", {
                  className: "BottomScreenStatBarWrapper",
                  children: (0, UV.jsxs)("div", {
                    className: "BottomScreenStatBarBackground",
                    children: [(0, UV.jsx)("div", {
                      className: "BottomScreenStatBar HealthBar",
                      style: {
                        transform: "scaleX(0.8)",
                        transformOrigin: "left center"
                      }
                    }), (0, UV.jsxs)("div", {
                      className: "BottomScreenStatBarText SmallTextBold",
                      children: [(0, UV.jsx)(aV.e, {
                        name: "heart"
                      }), " 80/100"]
                    })]
                  })
                })
              }), jV && (0, UV.jsxs)("div", {
                className: "AuraBarWrapper",
                children: [(0, UV.jsxs)("div", {
                  className: "AuraBarLabel SmallTextBold",
                  children: [(0, UV.jsx)("img", {
                    className: "AuraBarLabelImage",
                    src: (0, mV.f)("glint"),
                    alt: ""
                  }), (0, UV.jsx)("div", {
                    className: "AuraBarLabelText",
                    children: "0"
                  })]
                }), (0, UV.jsx)("div", {
                  className: "AuraBar",
                  children: (0, UV.jsx)("div", {
                    className: "AuraBarBackground",
                    style: {
                      width: "40%"
                    }
                  })
                })]
              }), (0, UV.jsx)("div", {
                className: "HotBarRow",
                children: (0, UV.jsx)("div", {
                  className: gV()("HotBarContainer Touch", {
                    KeysAbove: SV
                  }),
                  children: (0, UV.jsxs)("div", {
                    className: "HotBar",
                    ...PX("hotbar"),
                    children: [(0, UV.jsxs)("div", {
                      className: gV()("TouchInventoryKeys", {
                        NoAuraBar: !jV
                      }),
                      children: [(0, UV.jsx)("div", {
                        className: gV()("TouchInventoryKey ShopKey", wV("shop"), {
                          Hidden: !XV.shop
                        }),
                        ...PX("shop"),
                        children: (0, UV.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, UV.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, UV.jsx)(aV.e, {
                              name: "cart-shopping"
                            })
                          })
                        })
                      }), (0, UV.jsx)("div", {
                        className: gV()("TouchInventoryKey BagKey", wV("bag"), {
                          Hidden: !XV.bag
                        }),
                        ...PX("bag"),
                        children: (0, UV.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, UV.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, UV.jsx)(aV.e, {
                              name: "backpack"
                            })
                          })
                        })
                      })]
                    }), (0, UV.jsx)(ZX, {
                      next: !1,
                      hidden: pV.has("arrows")
                    }), (0, UV.jsxs)("div", {
                      className: "HotBarGameItemsContainer",
                      children: [null !== TV && TV.map(((VV, XV) => (0, UV.jsx)(pX, {
                        item: VV,
                        selected: VV.classList.contains("Selected")
                      }, XV))), null === TV && wX.map((VV => {
                        const XV = nX[VV];
                        return (0, UV.jsx)("div", {
                          className: gV()("InvenItem", {
                            Selected: 0 === VV
                          }),
                          children: XV && (0, UV.jsx)("div", {
                            className: "HudPreviewItem",
                            children: (0, UV.jsx)(aV.e, {
                              name: XV
                            })
                          })
                        }, VV)
                      }))]
                    }), (0, UV.jsx)(ZX, {
                      next: !0,
                      hidden: pV.has("arrows")
                    })]
                  })
                })
              })]
            }), (0, UV.jsx)("div", {
              className: "BottomRightElements",
              children: (0, UV.jsxs)("div", {
                className: "TouchComponentsButtons",
                children: [null !== LV && XX.i.map((VV => {
                  const XV = LV[VV];
                  return XV && (0, UV.jsx)(tX, {
                    id: XX.g[VV],
                    slot: VV,
                    face: XV,
                    className: LX[VV],
                    hidden: pV
                  }, VV)
                })), (0, XX.u)(XV, fV).map((VV => (0, UV.jsx)(tX, {
                  id: XX.g[VV],
                  slot: VV,
                  icon: TX[VV].icon,
                  label: kV(TX[VV].labelKey),
                  className: "HudPreviewContextSlot",
                  hidden: pV
                }, VV))), null === LV && (0, UV.jsxs)(UV.Fragment, {
                  children: [(0, UV.jsx)(tX, {
                    id: "jump",
                    slot: "J",
                    icon: "arrow-up-from-line",
                    className: "JumpKey",
                    hidden: pV
                  }), (0, UV.jsx)(tX, {
                    id: "crouch",
                    slot: "C",
                    icon: "arrow-down-to-line",
                    className: "CrouchKey",
                    hidden: pV
                  }), fV && (0, UV.jsxs)(UV.Fragment, {
                    children: [(0, UV.jsx)(tX, {
                      id: "attack",
                      slot: "A",
                      icon: "swords",
                      hidden: pV
                    }), (0, UV.jsx)(tX, {
                      id: "use",
                      slot: "U",
                      icon: "hand-back-point-up",
                      hidden: pV
                    })]
                  }), (0, XX.l)(fV).map((VV => (0, UV.jsx)(tX, {
                    id: XX.g[VV],
                    slot: VV,
                    icon: TX[VV].icon,
                    label: kV(TX[VV].labelKey),
                    hidden: pV
                  }, VV))), (0, UV.jsx)(tX, {
                    id: "game",
                    slot: "G",
                    icon: "bolt",
                    hidden: pV
                  }), (0, UV.jsx)(tX, {
                    id: "zoom",
                    slot: "Z",
                    icon: "magnifying-glass-plus",
                    hidden: pV
                  }), (0, UV.jsx)(tX, {
                    id: "drop",
                    slot: "D",
                    icon: "hand-holding-box",
                    hidden: pV
                  })]
                })]
              })
            })]
          })
        }), (0, UV.jsxs)("div", {
          className: "TouchMovementWrapper",
          children: [(0, UV.jsx)("div", {
            className: "JoystickZone HudPreviewJoystickZone",
            children: (0, UV.jsxs)("div", {
              className: gV()("Joystick Resting HudPreviewJoystick", {
                Floating: !IV
              }),
              ...PX("joystick"),
              children: [(0, UV.jsx)("div", {
                className: "JoystickBase"
              }), (0, UV.jsx)("div", {
                className: "JoystickKnob"
              })]
            })
          }), XV.sprint && (0, UV.jsx)("div", {
            className: gV()("TouchSprintHit", wV("sprint"), {
              AtHome: !IV
            }),
            ...PX("sprint"),
            children: (0, UV.jsx)("div", {
              className: "TouchKey TouchSprintKey Lit",
              children: (0, UV.jsx)(aV.e, {
                name: "person-running"
              })
            })
          })]
        })]
      })
    }

    function sX() {
      const [VV, XV] = (0, pV.useState)({}), PV = (0, pV.useCallback)((VV => {
        XV((XV => [...new Set([...Object.keys(XV), ...Object.keys(VV)])].every((PV => XV[PV] === VV[PV])) ? XV : VV))
      }), []);
      return [VV, PV]
    }
    const YX = .05;

    function UX(VV) {
      var XV;
      let {
        selected: PV,
        layout: pV,
        actionButtons: fV,
        keyNames: IV,
        overlaps: SV,
        scaleCaps: ZV,
        joystickFixed: cV,
        onScale: bV,
        onHidden: kV,
        onReset: LV,
        locked: TV,
        lockable: wV,
        onLocked: nV,
        extra: eV
      } = VV;
      const {
        t: sV
      } = (0, tV.F)(), YV = PV ? iV.l[PV] : null, CV = null !== PV && TV.has(PV), lV = PV ? (0, OV.C)(pV.hudElements, PV)[2] : 1, EV = null !== (XV = PV && ZV[PV]) && void 0 !== XV ? XV : OV.k, FV = VV => {
        PV && bV(PV, Math.min(EV, Math.round(100 * (lV + .1 * VV)) / 100))
      };
      return (0, UV.jsxs)(UV.Fragment, {
        children: [(0, UV.jsxs)("div", {
          className: gV()("HudQuickName SmallTextBold", {
            Overlap: SV.length > 0
          }),
          children: [SV.length > 0 && (0, UV.jsx)(aV.e, {
            name: "triangle-exclamation"
          }), YV ? (0, iV.A)(YV.id, fV, sV, IV) : sV("hudLayout:fullScreenHint"), SV.length > 0 && (0, UV.jsx)("span", {
            className: "HudQuickOverlap",
            children: sV("hudLayout:overlapsShort", {
              names: (0, iV.z)(SV, fV, sV, IV)
            })
          })]
        }), (null === YV || void 0 === YV ? void 0 : YV.scale) && (0, UV.jsxs)("div", {
          className: "HudQuickSize",
          children: [(0, UV.jsx)(jV.N, {
            disabled: CV || lV <= OV.l,
            ariaLabel: sV("hudLayout:smaller"),
            onClick: () => {
              FV(-1)
            },
            children: (0, UV.jsx)(aV.e, {
              name: "minus"
            })
          }), (0, UV.jsx)("span", {
            className: "HudQuickSizeValue",
            children: `${Math.round(100*lV)}%`
          }), (0, UV.jsx)(jV.N, {
            disabled: CV || lV >= EV,
            ariaLabel: sV("hudLayout:larger"),
            onClick: () => {
              FV(1)
            },
            children: (0, UV.jsx)(aV.e, {
              name: "plus"
            })
          })]
        }), (YV || eV) && (0, UV.jsxs)("div", {
          className: "HudQuickActions",
          children: [YV && (0, UV.jsxs)(UV.Fragment, {
            children: [(0, UV.jsx)(DV, {
              id: YV.id,
              actionButtons: fV,
              keyNames: IV,
              locked: CV,
              lockable: wV(YV.id),
              onLocked: nV
            }), (0, UV.jsx)(uV, {
              id: YV.id,
              elements: pV.hudElements,
              actionButtons: fV,
              keyNames: IV,
              onHidden: kV
            }), (0, UV.jsx)(vV, {
              id: YV.id,
              elements: pV.hudElements,
              actionButtons: fV,
              keyNames: IV,
              locked: CV,
              onReset: LV
            }), qV(YV.id, cV) && (0, UV.jsx)(GV, {})]
          }), eV]
        })]
      })
    }
    var CX = PV(1267),
      lX = PV(5702);
    const EX = "HudPreviewDoc",
      OX = {
        hotbar: "TouchHotbar",
        keysAbove: "TouchHotbarKeysAbove",
        hasShop: "TouchHotbarHasShop",
        hasBag: "TouchHotbarHasBag"
      },
      FX = new Set([EX, ...Object.values(OX)]),
      KX = new Set(OV.A.map(HV.A)),
      rX = new Set(HV.j),
      WX = 'style, link[rel="stylesheet"]';

    function dX(VV, XV, PV, tV) {
      const pV = new Map,
        fV = new Set,
        IV = new URL(VV.baseURI).origin,
        SV = XV => {
          var PV;
          if ("LINK" !== XV.nodeName) return !0;
          const tV = null === (PV = XV.getAttribute("href")) || void 0 === PV ? void 0 : PV.trim();
          if (!tV) return !1;
          try {
            return new URL(tV, VV.baseURI).origin === IV
          } catch {
            return !1
          }
        };
      let gV = null;
      const jV = () => {
          gV !== (0 === fV.size) && (gV = 0 === fV.size, null === tV || void 0 === tV || tV(gV))
        },
        ZV = VV => {
          const XV = VV.cloneNode(!0);
          if ("LINK" === XV.tagName) {
            fV.add(XV);
            const VV = () => {
              fV.delete(XV), jV()
            };
            XV.addEventListener("load", VV), XV.addEventListener("error", VV), PV && XV.addEventListener("load", PV)
          }
          return XV
        },
        cV = () => {
          const tV = function(VV) {
              const XV = [...VV.body.children].filter((VV => VV.matches(WX)));
              return [...VV.head.querySelectorAll(WX), ...XV]
            }(VV).filter(SV),
            IV = new Set(tV);
          for (const [VV, XV] of pV) IV.has(VV) || (XV.remove(), pV.delete(VV), fV.delete(XV));
          let gV = null;
          for (let VV = tV.length - 1; VV >= 0; VV--) {
            const fV = tV[VV];
            let IV = pV.get(fV);
            IV ? "STYLE" === fV.tagName && IV.textContent !== fV.textContent && (IV.textContent = fV.textContent, null === PV || void 0 === PV || PV()) : (IV = ZV(fV), pV.set(fV, IV), XV.head.insertBefore(IV, gV)), gV = IV
          }
          jV()
        };
      cV();
      const bV = new MutationObserver(cV);
      return bV.observe(VV.head, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), bV.observe(VV.body, {
        childList: !0
      }), () => {
        bV.disconnect()
      }
    }

    function aX(VV, XV, PV) {
      let {
        keysAbove: tV
      } = PV;
      const pV = [...VV.documentElement.classList].filter((VV => !FX.has(VV) && !rX.has(VV))),
        fV = [...XV.documentElement.classList].filter((VV => rX.has(VV))),
        IV = [EX, OX.hotbar, OX.hasShop, OX.hasBag];
      tV && IV.push(OX.keysAbove), XV.documentElement.className = [...pV, ...IV, ...fV].join(" ")
    }
    const iX = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"];

    function zX(VV, XV, PV, tV, pV) {
      const fV = (0, OV.B)(PV, tV, "joystick"),
        IV = (0, HV.E)((0, HV.P)(PV, tV, pV), tV),
        SV = IV.classes.filter((VV => !KX.has(VV))),
        gV = XV.documentElement,
        jV = PV.hudLayouts[tV].hudSafe,
        ZV = (0, HV.J)(jV, window.innerWidth, window.innerHeight, uX(), jV ? (0, HV.S)(XV) : 0);
      (0, HV.T)({
        ...IV,
        classes: SV
      }, {
        vars: gV,
        safe: gV,
        classes: gV
      }), gV.style.setProperty("--preview-joystick-shift-left", `${ZV[3]}px`), gV.style.setProperty("--preview-joystick-shift-bottom", `${ZV[2]}px`), gV.style.setProperty("--preview-joystick-scale", String(fV[2])), (0, lX.e)(gV, XV, PV, tV);
      for (const cV of iX) gV.style.setProperty(cV, VV.documentElement.style.getPropertyValue(cV) || "0px")
    }

    function uX() {
      return (0, HV.L)(ZV.b.get("notchSize"), window.innerWidth, window.innerHeight)
    }

    function vX(VV) {
      return (0, HV.v)(uX(), (0, HV.S)(VV))
    }

    function DX(VV, XV, PV) {
      const tV = VV.documentElement.style,
        pV = (0, HV.K)(XV),
        fV = tV.getPropertyValue(pV);
      try {
        return PV((VV => {
          tV.setProperty(pV, String(VV))
        }))
      } finally {
        "" === fV ? tV.removeProperty(pV) : tV.setProperty(pV, fV)
      }
    }

    function BX(VV, XV) {
      const [PV, tV] = DX(VV, "hotbar", (XV => {
        const PV = PV => {
          var tV, pV;
          return XV(PV), null !== (tV = null === (pV = VV.querySelector(".HotBarGameItemsContainer")) || void 0 === pV ? void 0 : pV.getBoundingClientRect().width) && void 0 !== tV ? tV : 0
        };
        return [PV(1), PV(OV.k)]
      }));
      return PV <= 0 ? OV.k : Math.min(OV.k, Math.max(1, Math.floor(tV / PV / XV + 1e-6) * XV))
    }
    const QX = 3,
      oX = .5,
      hX = VV => VV.right - VV.left;
    const qX = (VV, XV) => Math.abs((0, AV.c)(VV).x - (0, AV.c)(XV).x) + Math.abs((0, AV.c)(VV).y - (0, AV.c)(XV).y) + Math.abs(hX(VV) - hX(XV));

    function GX(VV, XV, PV, tV, pV) {
      let {
        canKeep: fV = () => !0,
        passes: IV = QX,
        before: SV
      } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
      const gV = XV.hudLayouts[PV].hudLocked.filter(fV);
      if (0 === gV.length) return XV;
      const jV = [...iV.e].filter((tV => !gV.includes(tV) && (0, OV.B)(VV, PV, tV).join() === (0, OV.B)(XV, PV, tV).join())),
        ZV = VV => {
          const XV = (0, AV.I)(jV.flatMap((XV => VV[XV] ? [VV[XV]] : [])));
          return {
            ...VV,
            cluster: null !== XV && void 0 !== XV ? XV : void 0
          }
        };
      let cV = null;
      const bV = VV => {
          cV = VV;
          const XV = pV(VV);
          return XV && {
            ...XV,
            boxes: ZV(XV.boxes)
          }
        },
        kV = SV ? {
          ...SV,
          boxes: ZV(SV.boxes)
        } : bV(VV),
        LV = kV && bV(XV);
      if (!kV || !LV) return XV;
      const TV = kV.boxes;
      let wV = LV.boxes;
      const nV = kV.keysAbove !== LV.keysAbove,
        eV = nV || Boolean(kV.shopAlone) !== Boolean(LV.shopAlone),
        sV = new Set(gV.filter((VV => !(0, iV.C)(VV) || !("bag" === VV ? nV : eV))));
      let YV = XV;
      for (let lV = 0; lV < IV && sV.size > 0; lV++) {
        var UV, CV;
        const VV = new Map;
        for (const XV of sV) {
          const pV = TV[XV],
            fV = wV[XV],
            IV = pV && fV ? JX(XV, (0, OV.B)(YV, PV, XV), pV, fV, tV) : null;
          IV ? VV.set(XV, IV) : sV.delete(XV)
        }
        if (0 === VV.size) break;
        let pV = YV;
        for (const [XV, tV] of VV) pV = (0, OV.kb)(pV, PV, XV, tV);
        const fV = null === (UV = bV(pV)) || void 0 === UV ? void 0 : UV.boxes;
        if (!fV) return XV;
        let IV = YV;
        for (const [XV, tV] of VV) {
          const VV = fV[XV];
          VV && qX(TV[XV], VV) < qX(TV[XV], wV[XV]) - oX ? IV = (0, OV.kb)(IV, PV, XV, tV) : sV.delete(XV)
        }
        if (IV === YV) break;
        const SV = [...VV.keys()].every((VV => sV.has(VV)));
        YV = SV ? pV : IV;
        const gV = SV ? fV : null === (CV = bV(YV)) || void 0 === CV ? void 0 : CV.boxes;
        if (!gV) return XV;
        wV = gV
      }
      return cV !== YV && pV(YV), YV
    }

    function JX(VV, XV, PV, tV, pV) {
      let [fV, IV, SV] = XV;
      const gV = OV.w[VV],
        jV = {};
      gV.scale && hX(tV) > 0 && Math.abs(hX(PV) - hX(tV)) > oX && (jV.scale = Math.max(OV.l, Math.min(OV.k, SV * hX(PV) / hX(tV))));
      const ZV = (0, AV.c)(PV).x - (0, AV.c)(tV).x,
        cV = (0, AV.c)(PV).y - (0, AV.c)(tV).y;
      return gV.move && (Math.abs(ZV) > oX || Math.abs(cV) > oX) && (jV.dx = fV + ZV / pV.width, jV.dy = IV + cV / pV.height), void 0 === jV.scale && void 0 === jV.dx ? null : jV
    }
    let NX = 0;

    function RX() {
      return NX > 0
    }
    const MX = VV => 0 === VV.dx && 0 === VV.dy,
      AX = .001,
      yX = VV => Math.abs(VV.dx) >= 5e-4 || Math.abs(VV.dy) >= 5e-4 ? VV : {
        dx: VV.dx,
        dy: VV.dy < 0 ? -.001 : AX
      };

    function xX(VV) {
      let {
        preview: XV,
        stageRef: PV,
        ringRef: tV,
        centreLineRef: fV,
        snapCentre: IV,
        ready: SV,
        measure: gV,
        k: jV,
        viewport: ZV,
        boxes: cV,
        pieces: bV,
        selected: kV,
        insets: LV,
        layout: TV,
        canMove: wV,
        onSelect: nV,
        onMove: eV
      } = VV;
      const sV = (0, pV.useRef)(null),
        YV = (0, pV.useCallback)((() => null !== sV.current), []),
        UV = (VV, XV) => {
          if (!XV) return null;
          const PV = (0, AV.c)(VV.origin),
            tV = (0, AV.c)(XV),
            pV = (VV.to.dx - VV.from.dx) * ZV.width,
            fV = (VV.to.dy - VV.from.dy) * ZV.height,
            IV = XV.right - XV.left,
            SV = XV.bottom - XV.top;
          return {
            skew: {
              x: tV.x - PV.x - pV,
              y: tV.y - PV.y - fV
            },
            box: {
              left: PV.x - IV / 2,
              top: PV.y - SV / 2,
              right: PV.x + IV / 2,
              bottom: PV.y + SV / 2
            }
          }
        },
        CV = (VV, PV) => {
          var pV;
          const IV = sV.current;
          if (!IV || IV.pointerId !== VV.pointerId) return;
          sV.current = null, null === (pV = fV.current) || void 0 === pV || pV.classList.remove("Shown", "Snapped");
          const SV = tV.current;
          if (SV && null !== IV.ringStyle && SV.setAttribute("style", IV.ringStyle), PV && IV.moved) {
            const VV = MX(IV.to) ? null : gV(IV.id),
              XV = VV ? (0, AV.F)(VV, (0, AV.B)(ZV.width, ZV.height, LV)) : {
                x: 0,
                y: 0
              },
              PV = {
                dx: IV.to.dx + XV.x / ZV.width,
                dy: IV.to.dy + XV.y / ZV.height
              },
              tV = MX(IV.to) ? PV : yX(PV);
            eV(IV.id, tV.dx, tV.dy)
          } else XV(IV.id, null), PV && IV.tapPick && nV(IV.tapPick)
        };
      return {
        busy: YV,
        handlers: {
          onPointerDown: VV => {
            var XV;
            if (!SV || sV.current || !VV.target.closest(".HudPreviewHandle")) return;
            const tV = PV.current.getBoundingClientRect(),
              pV = {
                x: (VV.clientX - tV.left) / jV,
                y: (VV.clientY - tV.top) / jV
              },
              fV = (0, AV.y)(pV, bV, 40 / jV),
              IV = null !== kV ? iV.t.get(kV) : void 0,
              gV = void 0 !== IV && null !== (0, AV.y)(pV, bV.filter((VV => {
                let {
                  id: XV
                } = VV;
                return IV.has(XV)
              })), 40 / jV),
              ZV = "menu" === kV && void 0 !== cV.menu && (0, AV.d)(cV.menu, pV) && ("menu" === fV || null !== fV && (0, xV.t)(fV, TV.hudElements[fV])),
              LV = gV ? kV : ZV ? "menu" : null,
              eV = null !== LV,
              YV = null !== LV && void 0 !== LV ? LV : fV;
            if (!YV) return;
            if (function(VV) {
                NX++;
                const XV = PV => {
                  PV.pointerId === VV && (NX = Math.max(0, NX - 1), window.removeEventListener("pointerup", XV, !0), window.removeEventListener("pointercancel", XV, !0))
                };
                window.addEventListener("pointerup", XV, !0), window.addEventListener("pointercancel", XV, !0)
              }(VV.pointerId), !wV(YV)) return void nV(eV && fV ? fV : YV);
            nV(YV);
            const [UV, CV] = null !== (XV = TV.hudElements[YV]) && void 0 !== XV ? XV : [0, 0], lV = {
              dx: UV,
              dy: CV
            }, EV = {
              skew: {
                x: 0,
                y: 0
              },
              box: cV[YV]
            };
            sV.current = {
              id: YV,
              pointerId: VV.pointerId,
              startX: VV.clientX,
              startY: VV.clientY,
              origin: cV[YV],
              from: lV,
              to: lV,
              moved: !1,
              home: MX(lV) ? {
                centre: (0, AV.c)(cV[YV]),
                anchor: EV
              } : null,
              away: MX(lV) ? null : EV,
              anchor: EV,
              ringStyle: null,
              tapPick: eV ? fV : null
            }, VV.currentTarget.setPointerCapture(VV.pointerId)
          },
          onPointerMove: VV => {
            const PV = sV.current;
            if (!PV || PV.pointerId !== VV.pointerId) return;
            const pV = VV.clientX - PV.startX,
              SV = VV.clientY - PV.startY;
            if (!PV.moved && Math.hypot(pV, SV) < 5) return;
            const cV = !PV.moved;
            var bV, kV;
            (PV.moved = !0, cV) && (PV.ringStyle = null !== (bV = null === (kV = tV.current) || void 0 === kV ? void 0 : kV.getAttribute("style")) && void 0 !== bV ? bV : null);
            const TV = (0, AV.B)(ZV.width, ZV.height, LV);
            if (!PV.home) {
              var wV;
              PV.to = {
                dx: 0,
                dy: 0
              }, XV(PV.id, PV.to);
              const VV = gV(PV.id),
                tV = null !== (wV = UV(PV, VV)) && void 0 !== wV ? wV : {
                  skew: {
                    x: 0,
                    y: 0
                  },
                  box: PV.origin
                },
                pV = (0, AV.c)(PV.origin);
              PV.home = {
                centre: VV ? (0, AV.c)(VV) : {
                  x: pV.x - PV.from.dx * ZV.width,
                  y: pV.y - PV.from.dy * ZV.height
                },
                anchor: tV
              }
            }
            const nV = PV.home;
            let eV = !1;
            const YV = VV => {
                eV = !1;
                let tV = (0, AV.l)(VV.box, pV / jV, SV / jV, TV);
                const fV = ZV.width / 2;
                if (IV && Math.abs((0, AV.c)(PV.origin).x + tV.x - fV) <= 8 / jV) {
                  const XV = fV - (0, AV.c)(PV.origin).x,
                    pV = (0, AV.l)(VV.box, XV, tV.y, TV);
                  eV = Math.abs(pV.x - XV) < .01, eV && (tV = pV)
                }
                const gV = (0, AV.u)(PV.from, tV.x - VV.skew.x, tV.y - VV.skew.y, ZV.width, ZV.height);
                PV.to = yX(gV), PV.anchor = VV, XV(PV.id, PV.to)
              },
              CV = (0, AV.l)(nV.anchor.box, pV / jV, SV / jV, TV),
              lV = fV.current,
              EV = (0, AV.c)(PV.origin),
              FV = ((0, OV.L)(PV.id) ? 20 : 6) / jV;
            if (Math.abs(EV.x + CV.x - nV.centre.x) <= FV && Math.abs(EV.y + CV.y - nV.centre.y) <= FV) PV.to = {
              dx: 0,
              dy: 0
            }, PV.anchor = nV.anchor, eV = IV && Math.abs(nV.centre.x - ZV.width / 2) < 1, XV(PV.id, PV.to);
            else if (PV.away) YV(PV.away);
            else {
              var KV;
              YV(nV.anchor), PV.away = null !== (KV = UV(PV, gV(PV.id))) && void 0 !== KV ? KV : nV.anchor, YV(PV.away)
            }
            null === lV || void 0 === lV || lV.classList.add("Shown"), null === lV || void 0 === lV || lV.classList.toggle("Snapped", eV), (VV => {
              const XV = tV.current;
              if (XV) {
                const {
                  skew: PV,
                  box: tV
                } = VV.anchor;
                XV.style.left = tV.left * jV + "px", XV.style.top = tV.top * jV + "px", XV.style.width = (tV.right - tV.left) * jV + "px", XV.style.height = (tV.bottom - tV.top) * jV + "px", XV.style.translate = `${((VV.to.dx-VV.from.dx)*ZV.width+PV.x)*jV}px ${((VV.to.dy-VV.from.dy)*ZV.height+PV.y)*jV}px`
              }
            })(PV)
          },
          onPointerUp: VV => {
            CV(VV, !0)
          },
          onPointerCancel: VV => {
            CV(VV, !1)
          }
        }
      }
    }
    var HX = PV(10671);

    function mX(VV, XV) {
      return Object.keys(VV).filter((VV => VV !== XV)).map((XV => VV[XV]))
    }

    function VP(VV) {
      return VV.map((VV => {
        let {
          id: XV,
          box: PV
        } = VV;
        return `${XV}:${PV.left},${PV.top},${PV.right},${PV.bottom}`
      })).join(";")
    }

    function XP(VV) {
      const XV = [],
        PV = XV => (0, OV.L)(XV) && !VV.documentElement.classList.contains((0, HV.G)(XV));
      for (const SV of VV.querySelectorAll(`[${iV.h}]`)) {
        const VV = PV(SV.getAttribute(iV.h)) ? SV.querySelector(".ScaleOnHover") : null,
          tV = (null !== VV && void 0 !== VV ? VV : SV).getBoundingClientRect();
        (tV.width > 0 || tV.height > 0) && XV.push({
          id: SV.getAttribute(iV.h),
          box: (0, AV.g)(tV)
        })
      }
      const tV = VV => (0, AV.I)(XV.filter((XV => {
          let {
            id: PV
          } = XV;
          return VV(PV)
        })).map((VV => {
          let {
            box: XV
          } = VV;
          return XV
        }))),
        pV = {};
      for (const SV of new Set(XV.map((VV => VV.id)))) pV[SV] = tV((VV => VV === SV));
      for (const [SV, gV] of iV.t) {
        const VV = tV((VV => gV.has(VV)));
        VV && (pV[SV] = VV)
      }
      const fV = VV.querySelector(".TouchInventoryKeys"),
        IV = fV ? (0, AV.g)(fV.getBoundingClientRect()) : null;
      return {
        boxes: pV,
        pieces: XV,
        pairHome: IV
      }
    }

    function PP(VV, XV, PV) {
      const tV = XV.right - XV.left,
        pV = XV.bottom - XV.top;
      return DX(VV, "cluster", (XV => {
        const fV = PV => {
            XV(PV);
            const tV = [...VV.querySelectorAll(`[${iV.h}]:not(.HudPreviewGhost)`)].filter((VV => iV.e.has(VV.getAttribute(iV.h)))).map((VV => (0, AV.g)(VV.getBoundingClientRect()))),
              pV = (0, AV.I)(tV);
            return pV ? {
              w: pV.right - pV.left,
              h: pV.bottom - pV.top
            } : null
          },
          IV = VV => !VV || VV.w <= tV && VV.h <= pV,
          SV = fV(1),
          gV = fV(OV.k);
        if (!SV || IV(gV)) return OV.k;
        const jV = (VV, XV, PV) => XV > VV ? 1 + (PV - VV) * (OV.k - 1) / (XV - VV) : OV.k;
        let ZV = Math.floor(Math.min(OV.k, jV(SV.w, gV.w, tV), jV(SV.h, gV.h, pV)) / PV + 1e-6) * PV;
        for (; ZV > 1 && !IV(fV(ZV));) ZV = Math.round(100 * (ZV - PV)) / 100;
        return Math.max(1, ZV)
      }))
    }

    function tP(VV) {
      aX(document, VV, {
        keysAbove: !1
      });
      const XV = parseFloat(getComputedStyle(VV.documentElement).getPropertyValue("--touch-hotbar-ends-spare")),
        PV = Number.isFinite(XV) && XV < 0;
      return aX(document, VV, {
        keysAbove: PV
      }), (0, HX.b)(VV), PV
    }

    function pP(VV) {
      const XV = VV.querySelector(".TouchInventoryKey.ShopKey");
      return null !== XV && "1" === getComputedStyle(XV).getPropertyValue("--touch-shop-above").trim()
    }

    function fP(VV, XV) {
      let {
        layout: PV,
        orientation: tV,
        viewport: fV,
        replicaKey: IV,
        joystickFixed: SV,
        busy: gV
      } = XV;
      const [jV, ZV] = (0, pV.useState)(null), [cV, bV] = (0, pV.useState)({
        boxes: {},
        pieces: []
      }), [kV, LV] = (0, pV.useState)({
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }), [TV, wV] = (0, pV.useState)(!1), [nV, eV] = (0, pV.useState)(!1), [sV, YV] = (0, pV.useState)(!1), UV = (0, pV.useCallback)((VV => {
        eV(VV), VV && YV(!0)
      }), []), CV = PV.hudLayouts[tV].hudSafe;
      (0, pV.useLayoutEffect)((() => {
        const XV = VV.current.contentDocument;
        XV.open(), XV.write("<!DOCTYPE html><html><head></head><body></body></html>"), XV.close(), ZV(XV)
      }), [VV]);
      const lV = (0, pV.useCallback)((() => {
          jV && ((0, xV.w)(jV), bV(XP(jV)), LV(function(VV, XV) {
            const PV = vX(VV),
              [tV, pV, fV, IV] = XV ? (0, HV.z)(XV, window.innerWidth, window.innerHeight, PV) : PV;
            return {
              top: tV,
              right: pV,
              bottom: fV,
              left: IV
            }
          }(jV, CV)))
        }), [jV, CV]),
        EV = (0, pV.useCallback)((() => {
          jV && wV(tP(jV))
        }), [jV]),
        OV = (0, pV.useRef)((() => {}));
      return OV.current = () => {
        EV(), gV() || lV()
      }, (0, pV.useLayoutEffect)((() => {
        if (jV) return dX(document, jV, (() => {
          OV.current()
        }), UV)
      }), [jV, UV]), (0, pV.useLayoutEffect)(EV, [EV, fV]), (0, pV.useLayoutEffect)((() => {
        jV && (aX(document, jV, {
          keysAbove: TV
        }), zX(document, jV, PV, tV, SV), EV(), lV())
      }), [jV, PV, tV, TV, IV, SV, fV, lV, EV]), (0, pV.useEffect)((() => {
        var VV;
        if (!jV) return;
        const XV = new ResizeObserver((() => {
          gV() || lV()
        }));
        for (const PV of jV.querySelectorAll(`[${iV.h}]`)) XV.observe(PV);
        return null === (VV = jV.fonts) || void 0 === VV || VV.ready.then(lV), () => {
          XV.disconnect()
        }
      }), [jV, lV, gV, IV]), {
        doc: jV,
        boxes: cV.boxes,
        pieces: cV.pieces,
        insets: kV,
        keysAbove: TV,
        ready: nV,
        settled: sV
      }
    }
    const IP = ["Above", "Below", "Left", "Right"];

    function SP(VV, XV, PV, tV, pV) {
      const fV = PV[VV],
        IV = (fV.left + fV.right) / 2,
        SV = (fV.top + fV.bottom) / 2,
        gV = (7.5 * XV.length + 14) / tV,
        jV = 18 / tV,
        ZV = {
          Above: {
            left: IV - gV / 2,
            top: fV.top - jV,
            right: IV + gV / 2,
            bottom: fV.top
          },
          Below: {
            left: IV - gV / 2,
            top: fV.bottom,
            right: IV + gV / 2,
            bottom: fV.bottom + jV
          },
          Left: {
            left: fV.left - gV,
            top: SV - jV / 2,
            right: fV.left,
            bottom: SV + jV / 2
          },
          Right: {
            left: fV.right,
            top: SV - jV / 2,
            right: fV.right + gV,
            bottom: SV + jV / 2
          }
        },
        cV = mX(PV, VV),
        bV = {
          left: 0,
          top: 0,
          right: pV.width,
          bottom: pV.height
        };
      return IP[(0, AV.q)(IP.map((VV => ZV[VV])), cV, {
        bounds: bV
      })]
    }

    function gP() {
      const [VV, XV] = (0, RV.b)();
      return (0, pV.useMemo)((() => ({
        width: VV,
        height: XV
      })), [VV, XV])
    }

    function jP(VV) {
      var XV;
      const {
        layout: PV,
        orientation: fV,
        selected: IV,
        onSelect: SV,
        onMove: jV,
        canMove: ZV,
        actionButtons: cV,
        joystickFixed: bV,
        presence: kV,
        keyNames: TV,
        maxHeight: wV,
        fill: nV = !1,
        apiRef: eV
      } = VV, {
        t: sV
      } = (0, tV.F)(), YV = gP(), CV = (null !== (XV = (0, LV.k)("maxAuraLevel")) && void 0 !== XV ? XV : 0) > 0, lV = PV.hudLayouts[fV], EV = (0, pV.useRef)(null), FV = (0, pV.useRef)(null), KV = (0, pV.useRef)(null), rV = (0, pV.useRef)(null), WV = (0, pV.useRef)(null), dV = (0, pV.useRef)(null), zV = (0, MV.c)(EV).width, uV = nV ? 1 : zV > 0 ? (0, AV.z)(zV, YV.width, YV.height, wV) : 0, vV = (0, pV.useRef)((() => !1)), DV = (0, pV.useCallback)((() => vV.current()), []), BV = `${cV}:${bV}:${CV}`, {
        doc: QV,
        boxes: oV,
        pieces: hV,
        insets: qV,
        keysAbove: GV,
        ready: NV,
        settled: RV
      } = fP(KV, {
        layout: PV,
        orientation: fV,
        viewport: YV,
        replicaKey: BV,
        joystickFixed: bV,
        busy: DV
      }), mV = (0, pV.useCallback)((VV => {
        QV && zX(document, QV, VV, fV, bV)
      }), [QV, fV, bV]), VX = (0, pV.useCallback)((VV => {
        if (!QV || !RV) return null;
        mV(VV);
        const XV = tP(QV),
          PV = function(VV, XV) {
            let {
              boxes: PV,
              pieces: tV,
              pairHome: pV
            } = VV;
            const fV = tV.find((VV => iV.q.has(VV.id)));
            if (!fV || !pV) return PV;
            const IV = (0, AV.c)(pV),
              SV = XV(fV.id),
              gV = hX(fV.box) / SV / 2,
              jV = (fV.box.bottom - fV.box.top) / SV / 2;
            return {
              ...PV,
              inventory: {
                left: IV.x - gV,
                top: IV.y - jV,
                right: IV.x + gV,
                bottom: IV.y + jV
              }
            }
          }(XP(QV), (XV => (0, OV.B)(VV, fV, XV)[2]));
        return {
          boxes: PV,
          keysAbove: XV,
          shopAlone: pP(QV)
        }
      }), [QV, RV, mV, fV]), XX = (0, pV.useRef)(null), PX = (0, pV.useRef)(null), tX = (0, pV.useRef)(PV);
      tX.current = PV;
      const pX = (0, pV.useCallback)((() => {
        null !== XX.current && (cancelAnimationFrame(XX.current), XX.current = null)
      }), []);
      (0, pV.useEffect)((() => pX), [PV, pX]);
      const fX = (0, pV.useRef)(-1 / 0),
        {
          lockable: IX
        } = VV,
        SX = (0, pV.useCallback)((VV => {
          if (mV(VV), fX.current = performance.now(), !RV || 0 === PV.hudLayouts[fV].hudLocked.length) return;
          const XV = PV;
          pX(), XX.current = requestAnimationFrame((() => {
            var PV;
            if (XX.current = null, tX.current !== XV) return;
            const tV = (null === (PV = PX.current) || void 0 === PV ? void 0 : PV.from) === XV ? PX.current.measured : VX(XV);
            tV && (PX.current = {
              from: XV,
              measured: tV
            }), mV(tV ? GX(XV, VV, fV, YV, VX, {
              canKeep: IX,
              passes: 1,
              before: tV
            }) : VV)
          }))
        }), [mV, RV, PV, fV, YV, VX, IX, pX]),
        gX = xX({
          preview: (VV, XV) => {
            XV ? SX((0, OV.kb)(PV, fV, VV, XV)) : (pX(), mV(PV))
          },
          stageRef: FV,
          ringRef: rV,
          centreLineRef: WV,
          snapCentre: PV.hudSnapCentre,
          ready: RV,
          measure: VV => {
            const XV = QV && NV ? XP(QV).boxes[VV] : void 0;
            return XV && (0, AV.i)(XV, YV.width, YV.height) ? XV : null
          },
          k: uV,
          viewport: YV,
          boxes: oV,
          pieces: hV,
          selected: IV,
          insets: qV,
          layout: lV,
          canMove: ZV,
          onSelect: SV,
          onMove: (VV, XV, PV) => {
            pX(), jV(VV, XV, PV)
          }
        });
      (0, pV.useLayoutEffect)((() => {
        vV.current = gX.busy
      }), [gX.busy]);
      const jX = (0, pV.useRef)([]),
        ZX = (0, pV.useRef)(lV.hudElements);
      (0, pV.useEffect)((() => {
        for (const pV of Object.keys(lV.hudElements)) {
          var VV, XV, PV, tV;
          (null !== (VV = null === (XV = lV.hudElements[pV]) || void 0 === XV ? void 0 : XV[2]) && void 0 !== VV ? VV : 1) > (null !== (PV = null === (tV = ZX.current[pV]) || void 0 === tV ? void 0 : tV[2]) && void 0 !== PV ? PV : 1) && ZV(pV) && !(0, xV.t)(pV, lV.hudElements[pV]) && jX.current.push(...(0, iV.I)(pV, GV, ZV))
        }
        ZX.current = lV.hudElements
      }), [lV.hudElements, ZV, GV]), (0, pV.useEffect)((() => {
        if (!NV) return;
        const VV = (0, AV.B)(YV.width, YV.height, qV);
        for (const PV of (0, iV.G)(jX.current.splice(0), oV, VV, ZV)) {
          const tV = oV[PV];
          if (!tV || gX.busy() || !(0, AV.i)(tV, YV.width, YV.height)) continue;
          const pV = (0, AV.F)(tV, VV);
          if (0 !== pV.x || 0 !== pV.y) {
            var XV;
            const [VV, tV] = null !== (XV = lV.hudElements[PV]) && void 0 !== XV ? XV : [0, 0];
            jV(PV, VV + pV.x / YV.width, tV + pV.y / YV.height)
          }
        }
      }), [oV, NV]), (0, pV.useImperativeHandle)(eV, (() => ({
        setScale: (VV, XV) => {
          SX((0, OV.kb)(PV, fV, VV, {
            scale: XV
          }))
        },
        setKeyStyle: VV => {
          mV({
            ...PV,
            ...VV
          })
        },
        keepLocks: (VV, XV) => (pX(), GX(VV, XV, fV, YV, VX, {
          canKeep: IX
        })),
        setSafe: VV => {
          const XV = (0, HV.z)(VV, YV.width, YV.height, vX(null !== QV && void 0 !== QV ? QV : document));
          SX((0, OV.nb)(PV, fV, VV)), dV.current && (dV.current.style.inset = XV.map((VV => VV * uV + "px")).join(" "))
        }
      })), [mV, SX, VX, pX, IX, QV, PV, fV, YV, uV]);
      const cX = (0, OV.r)(lV.hudElements),
        bX = IV ? oV[IV] : void 0,
        kX = IV ? (0, iV.A)(IV, cV, sV, TV) : "",
        LX = (0, CX.h)(YV.width, YV.height),
        TX = IV ? (0, yV.e)(IV, hV, lV, LX) : [],
        wX = new Set((0, xV.q)(lV.hudElements)),
        nX = (0, xV.E)(lV, (0, xV.B)(kV.rowIcons)).state,
        sX = TX.join(),
        UX = (0, pV.useRef)(VV.onReady);
      UX.current = VV.onReady, (0, pV.useEffect)((() => {
        var VV;
        null === (VV = UX.current) || void 0 === VV || VV.call(UX, RV)
      }), [RV]);
      const lX = (0, pV.useRef)(VV.onMeasured);
      (0, pV.useLayoutEffect)((() => {
        lX.current = VV.onMeasured
      }));
      const EX = (0, pV.useRef)({
          layout: null,
          input: "",
          caps: {}
        }),
        OX = [VP(hV), YV.width, YV.height, qV.top, qV.right, qV.bottom, qV.left, NV, BV].join("|");
      (0, pV.useEffect)((() => {
        const VV = sX ? sX.split(",") : [],
          XV = () => {
            var XV;
            null === (XV = lX.current) || void 0 === XV || XV.call(lX, oV, VV, EX.current.caps)
          };
        let PV;
        const tV = () => {
          const VV = tX.current;
          if (!QV || VV === EX.current.layout && OX === EX.current.input) return !1;
          const pV = fX.current + 250 - performance.now();
          return VV === EX.current.layout && (pV > 0 || DV()) ? (PV = setTimeout((() => {
            tV() && XV()
          }), Math.max(pV, 62.5)), !1) : (EX.current = {
            layout: VV,
            input: OX,
            caps: {
              hotbar: BX(QV, YX),
              cluster: PP(QV, (0, AV.B)(YV.width, YV.height, qV), YX)
            }
          }, !0)
        };
        return tV(), XV(), () => {
          clearTimeout(PV)
        }
      }), [oV, sX, QV, YV, qV, OX, DV]);
      const FX = VV => ({
        left: VV.left * uV,
        top: VV.top * uV,
        width: (VV.right - VV.left) * uV,
        height: (VV.bottom - VV.top) * uV
      });
      return (0, UV.jsx)("div", {
        ref: EV,
        className: gV()("HudPreviewBox", {
          Fill: nV
        }),
        style: {
          height: YV.height * uV
        },
        children: (0, UV.jsxs)("div", {
          ref: FV,
          className: "HudPreviewStage",
          style: {
            width: YV.width * uV,
            height: YV.height * uV
          },
          children: [(0, UV.jsx)("iframe", {
            ref: KV,
            className: "HudPreviewFrame",
            title: sV("hudLayout:preview"),
            "aria-hidden": !0,
            tabIndex: -1,
            style: {
              width: YV.width,
              height: YV.height,
              transform: `scale(${uV})`
            }
          }), QV && (0, JV.createPortal)((0, UV.jsx)(eX, {
            presence: kV,
            portraitPhone: LX,
            hidden: cX,
            actionButtons: cV,
            joystickFixed: bV,
            keysAbove: GV,
            auraBar: CV,
            trayState: nX,
            moved: wX
          }), QV.body), (0, UV.jsxs)("div", {
            className: "HudPreviewOverlay",
            ...gX.handlers,
            children: [(0, UV.jsx)("div", {
              ref: dV,
              className: "HudPreviewSafeZone",
              style: {
                top: qV.top * uV,
                right: qV.right * uV,
                bottom: qV.bottom * uV,
                left: qV.left * uV
              }
            }), hV.map(((VV, XV) => {
              let {
                id: PV,
                box: tV
              } = VV;
              return (0, UV.jsx)("div", {
                className: "HudPreviewHandle",
                style: FX((0, AV.p)(tV, 40 / uV))
              }, `${PV}:${XV}`)
            })), lV.hudLocked.map((VV => {
              const XV = oV[VV];
              return XV && (0, UV.jsx)("span", {
                className: "HudPreviewLockBadge",
                style: {
                  left: XV.right * uV,
                  top: XV.top * uV
                },
                children: (0, UV.jsx)(aV.e, {
                  name: "lock"
                })
              }, VV)
            })), (0, UV.jsx)("div", {
              ref: WV,
              className: "HudPreviewCentreLine",
              style: {
                left: YV.width / 2 * uV
              }
            }), IV && bX && (0, UV.jsx)("div", {
              ref: rV,
              className: gV()("HudPreviewRing", {
                Fixed: !ZV(IV),
                Overlap: TX.length > 0
              }),
              style: FX(bX),
              children: (0, UV.jsx)("span", {
                className: gV()("HudPreviewRingLabel", SP(IV, kX, oV, uV, YV)),
                children: kX
              })
            })]
          })]
        })
      })
    }
    var ZP = PV(10675);
    const cP = "hudFullScreen";

    function bP(VV) {
      let {
        onScale: XV,
        onHidden: PV,
        onReset: fV,
        locked: IV,
        lockable: SV,
        onLocked: gV,
        onClose: ZV,
        ...cV
      } = VV;
      const {
        t: bV
      } = (0, tV.F)(), kV = (0, pV.useRef)(null);
      (0, NV.l)("popup", kV, ZV),
      function(VV) {
        const XV = (0, pV.useRef)(VV);
        XV.current = VV, (0, pV.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [cP]: !0
          }, "");
          let VV = !1;
          const PV = () => {
            VV = !0, XV.current()
          };
          return window.addEventListener("popstate", PV), () => {
            var XV;
            window.removeEventListener("popstate", PV), !VV && null !== (XV = window.history.state) && void 0 !== XV && XV[cP] && window.history.back()
          }
        }), [])
      }(ZV), (0, pV.useEffect)((() => {
        function VV(VV) {
          "Escape" === VV.key && (VV.stopPropagation(), ZV())
        }
        return window.addEventListener("keydown", VV, !0), () => {
          window.removeEventListener("keydown", VV, !0)
        }
      }), [ZV]);
      const {
        selected: LV
      } = cV, TV = (0, pV.useRef)(null), wV = (0, pV.useRef)(null), [nV, eV] = (0, pV.useState)(!1);
      (0, ZP.d)(wV, !nV);
      const [sV, YV] = (0, pV.useState)(null), [CV, lV] = (0, pV.useState)([]), [EV, OV] = sX(), FV = (0, pV.useRef)(cV.selected);
      FV.current = cV.selected;
      const KV = (0, pV.useRef)({}),
        rV = (0, pV.useCallback)((() => {
          const VV = TV.current;
          VV && YV(function(VV, XV, PV) {
            var tV;
            const {
              innerWidth: pV,
              innerHeight: fV
            } = window, IV = VV.offsetWidth, SV = VV.offsetHeight, gV = Math.max(uX()[0], 6), jV = [];
            for (const bV of [gV, .2 * fV, .5 * fV - SV / 2, .33 * fV])
              for (const VV of [.5, .3, .7]) jV.push({
                left: Math.max(0, Math.min(pV - IV - 6, Math.max(6, pV * VV - IV / 2))),
                top: bV
              });
            const ZV = jV.map((VV => ({
                left: VV.left - 6,
                top: VV.top - 6,
                right: VV.left + IV + 6,
                bottom: VV.top + SV + 6
              }))),
              cV = mX(XV, PV);
            return jV[(0, AV.q)(ZV, cV, {
              avoid: PV && null !== (tV = XV[PV]) && void 0 !== tV ? tV : null
            })]
          }(VV, KV.current, FV.current))
        }), []),
        WV = (0, pV.useCallback)(((VV, XV, PV) => {
          lV(XV), OV(PV), KV.current = VV, rV()
        }), [rV, OV]);
      return (0, pV.useLayoutEffect)(rV, [cV.selected, rV]), (0, JV.createPortal)((0, UV.jsxs)("div", {
        ref: kV,
        className: "HudFullScreenEditor",
        children: [(0, UV.jsx)(jP, {
          ...cV,
          maxHeight: window.innerHeight,
          fill: !0,
          onMeasured: WV,
          onReady: eV,
          lockable: SV
        }), (0, UV.jsxs)("div", {
          ref: TV,
          className: "HudFullScreenToolbar",
          style: null === sV ? void 0 : {
            left: sV.left,
            top: sV.top,
            transform: "none"
          },
          children: [(0, UV.jsx)("div", {
            ref: wV,
            className: "HudFullScreenControls",
            children: (0, UV.jsx)(UX, {
              selected: LV,
              layout: cV.layout.hudLayouts[cV.orientation],
              actionButtons: cV.actionButtons,
              keyNames: cV.keyNames,
              overlaps: CV,
              scaleCaps: EV,
              onScale: XV,
              onHidden: PV,
              onReset: fV,
              locked: IV,
              lockable: SV,
              onLocked: gV,
              joystickFixed: cV.joystickFixed
            })
          }), (0, UV.jsx)(jV.d, {
            className: "HudFullScreenDone",
            onClick: ZV,
            padDefaultFocus: !0,
            children: bV("hudLayout:done")
          })]
        })]
      }), document.body)
    }
    var kP = PV(10680);
    const LP = [{
      colour: PV(3777).d,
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

    function TP(VV) {
      let {
        colour: XV,
        previewApi: PV
      } = VV;
      const {
        t: fV
      } = (0, tV.F)(), [IV, SV] = (0, pV.useState)(null), gV = (0, pV.useRef)(null), jV = (0, pV.useRef)(), ZV = (0, pV.useRef)(!1), cV = (0, pV.useCallback)((() => {
        clearTimeout(jV.current), null !== gV.current && ((0, OV.W)(gV.current), gV.current = null)
      }), []);
      return (0, pV.useEffect)((() => cV), [cV]), (0, UV.jsx)(kP.c, {
        label: fV("hudLayout:keyColour"),
        value: null !== IV && void 0 !== IV ? IV : XV,
        swatches: LP.map((VV => ({
          colour: VV.colour,
          label: fV(`hudLayout:keyColour_${VV.name}`)
        }))),
        customLabel: fV("hudLayout:keyColourCustom"),
        onChange: VV => {
          var XV;
          gV.current = VV, SV(VV), null === (XV = PV.current) || void 0 === XV || XV.setKeyStyle({
            hudKeyColour: VV
          }), clearTimeout(jV.current), jV.current = setTimeout((() => {
            cV(), SV(null)
          }), 250), ZV.current || (ZV.current = !0, (0, lV.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: "colour"
          }))
        }
      })
    }
    const wP = VV => `${Math.round(100*VV)}%`;

    function nP(VV) {
      let {
        info: XV,
        tuple: PV,
        props: pV
      } = VV;
      const {
        t: fV
      } = (0, tV.F)();
      return (0, UV.jsx)(kV.f, {
        name: fV("hudLayout:size"),
        min: OV.l,
        max: OV.k,
        step: YX,
        initValue: PV[2],
        disabled: pV.locked.has(XV.id),
        selectableMax: pV.scaleCaps[XV.id],
        cappedNote: fV("hudLayout:sizeCapped"),
        format: wP,
        onChange: VV => {
          pV.onScalePreview(XV.id, VV)
        },
        onChangeComplete: VV => {
          pV.onScale(XV.id, VV)
        }
      })
    }

    function eP(VV) {
      const {
        t: XV
      } = (0, tV.F)(), {
        present: PV,
        elements: fV,
        selected: IV,
        onSelect: SV,
        onHidden: jV,
        onReset: ZV,
        note: cV,
        actionButtons: bV,
        keyNames: kV,
        sizeBesidePreview: LV,
        locked: TV,
        lockable: wV,
        onLocked: nV
      } = VV, {
        rowIconsOpen: eV,
        onRowIconsOpen: sV
      } = VV, YV = (0, pV.useRef)(null), CV = null !== IV && (eV || !(0, OV.L)(IV));
      return (0, pV.useEffect)((() => {
        var VV;
        const XV = IV ? null === (VV = YV.current) || void 0 === VV ? void 0 : VV.querySelector(`[data-hud-row="${IV}"]`) : null;
        if (!XV) return;
        const PV = XV.closest(".SettingsMenuRight"),
          tV = performance.now();
        let pV = null;
        const fV = () => {
            clearInterval(gV), null === PV || void 0 === PV || PV.removeEventListener("scroll", SV)
          },
          SV = () => {
            RX() || fV()
          },
          gV = setInterval((() => {
            const VV = performance.now();
            VV - tV > 1500 ? fV() : RX() ? pV = null : null === pV ? pV = VV : VV - pV >= 150 && (fV(), function(VV) {
              var XV;
              const PV = VV.closest(".SettingsMenuRight"),
                tV = null === (XV = VV.closest(".HudLayoutSettings")) || void 0 === XV ? void 0 : XV.querySelector(".HudLayoutPreviewBox");
              if (!PV || !tV) return;
              const pV = tV.getBoundingClientRect().bottom + 8,
                fV = PV.getBoundingClientRect().bottom - 8,
                IV = VV.getBoundingClientRect();
              IV.top < pV ? PV.scrollBy({
                top: IV.top - pV,
                behavior: "smooth"
              }) : IV.bottom > fV && PV.scrollBy({
                top: Math.min(IV.bottom - fV, IV.top - pV),
                behavior: "smooth"
              })
            }(XV))
          }), 50);
        return null === PV || void 0 === PV || PV.addEventListener("scroll", SV, {
          passive: !0
        }), fV
      }), [IV, CV]), (0, UV.jsx)("div", {
        ref: YV,
        className: "SettingBoxGroup HudElementList",
        children: iV.p.filter((VV => PV.has(VV.id) && (eV || !(0, OV.L)(VV.id)))).map((PV => {
          const tV = (0, OV.C)(fV, PV.id),
            pV = (0, OV.v)(fV, PV.id),
            YV = PV.id === IV,
            CV = PV.scale && !LV,
            lV = cV(PV.id, YV);
          return (0, UV.jsxs)("div", {
            "data-hud-row": PV.id,
            className: gV()("SettingBox HudElementRow", {
              Open: YV,
              Hidden: pV,
              Child: void 0 !== PV.parent,
              Grandchild: (0, iV.v)(PV.id).length > 1
            }),
            children: [(0, UV.jsxs)("div", {
              className: "HudElementRowHead",
              children: [(0, UV.jsx)("button", {
                type: "button",
                className: "HudElementRowName",
                "aria-expanded": CV ? YV : void 0,
                onClick: () => {
                  SV(PV.id)
                },
                children: (0, UV.jsxs)("span", {
                  className: "HudElementRowLabel",
                  children: [(0, iV.A)(PV.id, bV, XV, kV), PV.scale && 1 !== tV[2] && !(YV && CV) && (0, UV.jsxs)(UV.Fragment, {
                    children: [" ", (0, UV.jsx)("span", {
                      className: "HudElementRowSize",
                      children: wP(tV[2])
                    })]
                  }), CV && (0, UV.jsxs)(UV.Fragment, {
                    children: [" ", (0, UV.jsx)("span", {
                      className: "HudElementRowChevron",
                      children: "\u25be"
                    })]
                  })]
                })
              }), (0, UV.jsx)(DV, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: PV.id,
                actionButtons: bV,
                keyNames: kV,
                locked: TV.has(PV.id),
                lockable: wV(PV.id),
                onLocked: nV
              }), "menu" === PV.id && (0, UV.jsx)(BV, {
                className: "HudElementRowIcon",
                open: eV,
                name: (0, iV.A)(PV.id, bV, XV, kV),
                onToggle: sV
              }), "menu" !== PV.id && (0, UV.jsx)(uV, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: PV.id,
                elements: fV,
                actionButtons: bV,
                keyNames: kV,
                onHidden: jV
              }), (0, UV.jsx)(vV, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                onlyWhenMoved: !0,
                locked: TV.has(PV.id),
                id: PV.id,
                elements: fV,
                actionButtons: bV,
                keyNames: kV,
                onReset: ZV
              })]
            }), YV && CV && (0, UV.jsx)(nP, {
              info: PV,
              tuple: tV,
              props: VV
            }), lV && (0, UV.jsx)("div", {
              className: "HudElementNote",
              children: lV
            })]
          }, PV.id)
        }))
      })
    }

    function sP(VV) {
      let {
        preview: XV,
        quick: PV,
        onFullScreen: fV,
        resting: IV,
        onSidePanel: SV
      } = VV;
      const {
        t: gV
      } = (0, tV.F)(), ZV = gP(), cV = (0, pV.useRef)(null), {
        width: bV
      } = (0, MV.c)(cV), kV = Math.floor(ZV.width * Math.min(1, XV.maxHeight / ZV.height)), LV = bV - kV - 12, TV = LV >= 130, wV = bV > 0;
      (0, pV.useEffect)((() => {
        wV && SV(TV)
      }), [wV, TV, SV]);
      const nV = (0, AV.z)(TV ? kV : bV, ZV.width, ZV.height, XV.maxHeight),
        eV = IV ? (0, UV.jsx)("div", {
          className: "HudPreviewResting",
          style: {
            height: ZV.height * nV
          }
        }) : (0, UV.jsx)(jP, {
          ...XV
        }),
        sV = VV => (0, UV.jsxs)(jV.N, {
          className: "HudLayoutFullScreenButton",
          ariaLabel: gV("hudLayout:fullScreen"),
          analyticsClick: {
            id: "hud_layout.full_screen"
          },
          onClick: fV,
          children: [(0, UV.jsx)(aV.e, {
            name: "expand"
          }), VV && (0, UV.jsx)("span", {
            children: gV("hudLayout:fullScreen")
          })]
        });
      return (0, UV.jsxs)("div", {
        ref: cV,
        className: "SettingBox HudLayoutPreviewBox",
        children: [bV > 0 && TV && (0, UV.jsxs)("div", {
          className: "HudLayoutPreviewRow",
          children: [(0, UV.jsx)("div", {
            style: {
              width: kV
            },
            children: eV
          }), (0, UV.jsx)("div", {
            className: "HudLayoutSidePanel",
            children: (0, UV.jsx)(UX, {
              selected: XV.selected,
              ...PV,
              joystickFixed: XV.joystickFixed,
              extra: sV(!XV.selected || LV >= 278)
            })
          })]
        }), bV > 0 && !TV && (0, UV.jsxs)(UV.Fragment, {
          children: [eV, (0, UV.jsx)("div", {
            className: "HudLayoutCornerButton",
            children: sV(!1)
          })]
        })]
      })
    }
    var YP = PV(5696),
      UP = PV(3764),
      CP = PV(3715);
    const lP = VV => {
      const XV = HV.q * ("sides" === VV ? window.innerWidth : window.innerHeight);
      return Math.min(64, 2 * Math.floor(XV / 2))
    };

    function EP(VV, XV, PV) {
      const [tV, pV, fV, IV] = VV;
      return "sides" === XV ? [tV, PV, fV, PV] : [PV, pV, PV, IV]
    }
    const OP = [null, null, null, null],
      FP = VV => `${VV}px`;

    function KP(VV) {
      let {
        safe: XV,
        onPreview: PV,
        onCommit: fV
      } = VV;
      const {
        t: IV
      } = (0, tV.F)(), SV = (0, HV.z)(null !== XV && void 0 !== XV ? XV : OP, window.innerWidth, window.innerHeight, vX(document).map(Math.round)), gV = (0, pV.useRef)(null !== XV && void 0 !== XV ? XV : OP);
      gV.current = null !== XV && void 0 !== XV ? XV : OP;
      const ZV = VV => {
        const XV = Math.min(lP(VV), "sides" === VV ? Math.max(SV[1], SV[3]) : Math.max(SV[0], SV[2]));
        return (0, UV.jsx)(kV.f, {
          name: IV("sides" === VV ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
          min: 0,
          max: lP(VV),
          step: 2,
          initValue: XV,
          format: FP,
          onChange: XV => {
            PV(EP(gV.current, VV, XV))
          },
          onChangeComplete: tV => {
            if (tV === XV) return void PV(gV.current);
            const pV = EP(gV.current, VV, tV);
            gV.current = pV, fV(pV), (0, lV.reportAnalyticsClick)({
              id: "hud_layout.safe_zone",
              value: VV
            })
          }
        })
      };
      return (0, UV.jsxs)("div", {
        className: "SettingBoxGroup HudSafeZone",
        children: [(0, UV.jsxs)("div", {
          className: "SettingBox HudSafeZoneHeader",
          children: [(0, UV.jsx)("div", {
            children: IV("hudLayout:safeZone")
          }), (0, UV.jsx)(jV.N, {
            active: null === XV,
            pressed: null === XV,
            onClick: () => {
              fV(null)
            },
            children: IV("hudLayout:safeZoneAuto")
          })]
        }), ZV("sides"), ZV("ends")]
      })
    }
    const rP = {
      cluster: "hudLayout:clusterNote",
      inventory: "hudLayout:inventoryNote",
      menu: "hudLayout:menuNote",
      arrows: "hudLayout:arrowsNote",
      sprint: "hudLayout:sprintNote",
      effects: "hudLayout:effectsNote",
      zoom: "hudLayout:zoomNote",
      drop: "hudLayout:dropNote"
    };

    function WP() {
      const {
        t: VV
      } = (0, tV.F)(), XV = (0, OV.hb)(), {
        clientEscMenuOptions: PV
      } = (0, ZV.k)(["clientEscMenuOptions"]), fV = (0, FV.k)(), IV = XV.hudLayouts[fV], [SV, gV] = (0, pV.useState)(null), {
        rowIconsOpen: cV,
        onRowIconsOpen: bV,
        select: LV
      } = function(VV, XV) {
        const [PV, tV] = (0, pV.useState)((() => OV.D.some((XV => void 0 !== VV.hudElements[XV] || VV.hudLocked.includes(XV))))), fV = (0, pV.useCallback)((VV => {
          XV(VV), (0, OV.L)(VV) && tV(!0)
        }), [XV]);
        return {
          rowIconsOpen: PV,
          onRowIconsOpen: tV,
          select: fV
        }
      }(IV, gV), [TV, wV] = (0, pV.useState)([]), [nV, eV] = (0, pV.useState)(null), [sV, YV] = sX(), CV = (0, pV.useCallback)(((VV, XV, PV) => {
        wV(XV), YV(PV);
        const tV = Object.keys(VV);
        eV((VV => (null === VV || void 0 === VV ? void 0 : VV.size) === tV.length && tV.every((XV => VV.has(XV))) ? VV : new Set(tV)))
      }), [YV]), {
        gameState: EV
      } = (0, ZV.k)(["gameState"]), KV = (0, UP.j)(), WV = (0, CP.v)(), [dV] = (0, pV.useState)((() => {
        var VV, XV, PV, tV;
        return "inGame" === EV ? (0, XX.z)(document, KV, {
          rightOfCamera: null !== (VV = null === (XV = WV.rightOfCamera) || void 0 === XV ? void 0 : XV.icon) && void 0 !== VV ? VV : null,
          leftEnd: null !== (PV = null === (tV = WV.leftEnd) || void 0 === tV ? void 0 : tV.icon) && void 0 !== PV ? PV : null
        }) : XX.c
      })), aV = (0, pV.useRef)(null), zV = (0, pV.useRef)(null), uV = function(VV) {
        const [XV, PV] = (0, pV.useState)((() => .4 * window.innerHeight));
        return (0, pV.useLayoutEffect)((() => {
          var XV;
          const tV = null === (XV = VV.current) || void 0 === XV ? void 0 : XV.closest(".SettingsMenuRight");
          if (!tV) return;
          const pV = () => {
            const VV = tV.clientHeight < dP ? .4 : .5;
            PV(Math.max(80, tV.clientHeight * VV - 24))
          };
          pV();
          const fV = new ResizeObserver(pV);
          return fV.observe(tV), () => {
            fV.disconnect()
          }
        }), [VV]), XV
      }(zV), vV = (0, YP.l)(PV.joystickMode), DV = PV.touchActionButtons, BV = (0, pV.useMemo)((() => (0, XX.x)(dV, DV)), [dV, DV]), QV = (0, pV.useMemo)((() => new Set((0, XX.u)(dV, DV).map((VV => XX.g[VV])))), [dV, DV]);
      (0, pV.useEffect)((() => {
        (0, lV.reportAnalyticsClick)({
          id: "hud_layout.open"
        })
      }), []);
      const [oV, hV] = (0, pV.useState)(!1), [JV, NV] = (0, pV.useState)(!1), RV = (0, pV.useRef)(null);
      (0, ZP.d)(RV, !JV);
      const [MV, AV] = (0, pV.useState)(!1), yV = (0, pV.useCallback)((() => {
        AV(!1)
      }), []), HV = (0, pV.useMemo)((() => new Set(IV.hudLocked)), [IV.hudLocked]), mV = VV => {
        var XV, PV;
        const tV = (0, OV.o)(),
          pV = VV(tV);
        (0, OV.cb)(null !== (XV = null === (PV = aV.current) || void 0 === PV ? void 0 : PV.keepLocks(tV, pV)) && void 0 !== XV ? XV : pV)
      }, VX = (VV, XV) => {
        mV((PV => (0, OV.kb)(PV, fV, VV, XV)))
      }, PX = (VV, XV, PV) => {
        VX(VV, {
          dx: XV,
          dy: PV
        }), (0, lV.reportAnalyticsClick)({
          id: "hud_layout.edit",
          value: `move:${VV}`
        })
      }, tX = (VV, XV) => {
        mV((PV => (0, OV.mb)(PV, fV, VV, XV)))
      }, pX = VV => {
        const XV = iV.l[VV];
        return (XV.move || XV.scale) && ("joystick" !== VV || vV) && !(0, xV.t)(VV, IV.hudElements[VV])
      }, fX = VV => iV.l[VV].move && ("joystick" !== VV || vV) && !HV.has(VV), IX = new Set(iV.p.map((VV => VV.id)).filter((VV => {
        const XV = (0, OV.L)(VV) && !dV.rowIcons.includes(VV) || OV.w[VV].hiddenByDefault && !(0, XX.q)(dV, VV);
        return null === nV || nV.has(VV) || (0, OV.v)(IV.hudElements, VV) && !XV
      }))), SX = {
        present: IX,
        actionButtons: DV,
        keyNames: BV,
        scaleCaps: sV,
        sizeBesidePreview: oV,
        elements: IV.hudElements,
        selected: SV,
        onSelect: LV,
        rowIconsOpen: cV,
        onRowIconsOpen: bV,
        onScalePreview: (VV, XV) => {
          var PV;
          null === (PV = aV.current) || void 0 === PV || PV.setScale(VV, XV)
        },
        onScale: (VV, XV) => {
          VX(VV, {
            scale: XV
          }), (0, lV.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `size:${VV}`
          })
        },
        onHidden: (VV, XV) => {
          VX(VV, {
            hidden: XV
          }), (0, lV.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `${XV?"hide":"show"}:${VV}`
          })
        },
        onReset: VV => {
          VX(VV, OV.e)
        },
        locked: HV,
        lockable: pX,
        onLocked: tX,
        note: (XV, PV) => {
          const tV = PV && TV.length > 0 ? VV("hudLayout:overlapsNote", {
            names: (0, iV.z)(TV, DV, VV, BV)
          }) : null;
          if (PV && qV(XV, vV)) return (0, UV.jsxs)(UV.Fragment, {
            children: [tV && (0, UV.jsx)("span", {
              children: tV
            }), (0, UV.jsx)("span", {
              children: VV("hudLayout:floatingJoystickNote")
            }), !oV && (0, UV.jsx)(GV, {})]
          });
          if (tV) return tV;
          const pV = PV && HV.has(XV) ? VV("hudLayout:lockedNote") : null,
            fV = PV && QV.has(XV) ? VV("hudLayout:contextSlotNote") : null;
          if (pV || fV) return (0, UV.jsxs)(UV.Fragment, {
            children: [pV && (0, UV.jsx)("span", {
              children: pV
            }), fV && (0, UV.jsx)("span", {
              children: fV
            })]
          });
          if (PV && (0, xV.t)(XV, IV.hudElements[XV]) && fX(XV)) return VV("hudLayout:rowIconNote");
          const SV = rP[XV];
          return PV && SV ? VV(SV) : (0, iV.C)(XV) && (0, OV.v)(IV.hudElements, XV) ? VV("hudLayout:inventoryHiddenNote", {
            name: (0, iV.A)(XV, DV, VV, BV)
          }) : null
        }
      };
      return (0, UV.jsxs)("div", {
        ref: zV,
        className: "HudLayoutSettings",
        children: [(0, UV.jsxs)("div", {
          ref: RV,
          className: "HudLayoutBody",
          children: [(0, UV.jsx)("div", {
            className: "HudLayoutOrientation",
            children: VV("landscape" === fV ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
          }), (0, UV.jsx)(sP, {
            preview: {
              layout: XV,
              orientation: fV,
              selected: SV,
              onSelect: LV,
              onMove: PX,
              canMove: fX,
              actionButtons: DV,
              joystickFixed: vV,
              presence: dV,
              keyNames: BV,
              maxHeight: uV,
              apiRef: aV,
              onMeasured: CV,
              onReady: NV,
              lockable: pX
            },
            quick: {
              layout: IV,
              actionButtons: DV,
              keyNames: BV,
              scaleCaps: sV,
              overlaps: TV,
              onScale: SX.onScale,
              onHidden: SX.onHidden,
              onReset: SX.onReset,
              locked: HV,
              lockable: pX,
              onLocked: tX
            },
            onFullScreen: () => {
              AV(!0)
            },
            resting: MV,
            onSidePanel: hV
          }), MV && (0, UV.jsx)(bP, {
            layout: XV,
            orientation: fV,
            selected: SV,
            onSelect: LV,
            onMove: PX,
            canMove: fX,
            actionButtons: DV,
            joystickFixed: vV,
            presence: dV,
            keyNames: BV,
            onScale: SX.onScale,
            onHidden: SX.onHidden,
            onReset: SX.onReset,
            locked: HV,
            lockable: pX,
            onLocked: tX,
            apiRef: aV,
            onClose: yV
          }), (0, UV.jsx)(KP, {
            safe: IV.hudSafe,
            onCommit: VV => {
              mV((XV => (0, OV.nb)(XV, fV, VV)))
            },
            onPreview: VV => {
              var XV;
              null === (XV = aV.current) || void 0 === XV || XV.setSafe(VV)
            }
          }), (0, UV.jsx)(kV.b, {
            label: VV("hudLayout:snapCentre"),
            checked: XV.hudSnapCentre,
            onClick: VV => {
              (0, OV.$)(VV)
            },
            circleInfoText: VV("hudLayout:snapCentreInfo")
          }), (0, UV.jsx)(eP, {
            ...SX
          }), (0, UV.jsx)(kV.d, {
            label: VV("hudLayout:shape"),
            options: OV.F.map((XV => ({
              value: XV,
              label: VV(`hudLayout:shape_${XV}`)
            }))),
            value: XV.hudShape,
            onChange: VV => {
              mV((XV => ({
                ...XV,
                hudShape: VV
              }))), (0, lV.reportAnalyticsClick)({
                id: "hud_layout.shape",
                value: VV
              })
            }
          }), (0, UV.jsx)(kV.f, {
            name: VV("hudLayout:opacity"),
            min: OV.i,
            max: 1,
            step: .05,
            initValue: XV.hudKeyOpacity,
            format: VV => `${Math.round(100*VV)}%`,
            circleInfoText: VV("hudLayout:opacityInfo"),
            onChange: VV => {
              var XV;
              null === (XV = aV.current) || void 0 === XV || XV.setKeyStyle({
                hudKeyOpacity: VV
              })
            },
            onChangeComplete: VV => {
              (0, OV.X)(VV), (0, lV.reportAnalyticsClick)({
                id: "hud_layout.edit",
                value: "opacity"
              })
            }
          }), (0, UV.jsx)(TP, {
            colour: XV.hudKeyColour,
            previewApi: aV
          })]
        }), (0, UV.jsx)(jV.I, {
          className: "HudLayoutResetAll",
          analyticsClick: {
            id: "hud_layout.reset_all"
          },
          onClick: () => {
            !async function() {
              const VV = rV.NotificationProvider.showPromptPopup({
                title: "hudLayout:resetAllTitle",
                subtitle: "hudLayout:resetAllSubtitle",
                confirmText: "hudLayout:resetAllConfirm",
                cancelText: "general:cancel",
                destructive: !0
              });
              !0 === await VV.getResult() && (0, OV.O)()
            }()
          },
          children: VV("hudLayout:resetAll")
        })]
      })
    }
    const dP = 350;
    const aP = [function() {
      const {
        t: VV
      } = (0, tV.F)(), [XV, PV] = (0, pV.useState)(!1), fV = (0, pV.useRef)(null);
      return (0, pV.useEffect)((() => {
        var VV;
        XV && (null === (VV = fV.current) || void 0 === VV || VV.scrollIntoView({
          block: "start",
          behavior: "smooth"
        }))
      }), [XV]), (0, UV.jsxs)("div", {
        className: "HudLayoutSection",
        children: [(0, UV.jsx)(WV.b, {
          ref: fV,
          icon: "arrows-up-down-left-right",
          title: VV("hudLayout:title"),
          sub: VV("hudLayout:entrySub"),
          expanded: XV,
          onClick: () => {
            PV(!XV)
          }
        }), XV && (0, UV.jsx)(WP, {})]
      })
    }, function() {
      const {
        t: VV
      } = (0, tV.F)(), {
        gameState: XV
      } = (0, ZV.k)(["gameState"]), PV = (0, EV.n)((0, LV.k)("runningSpeed"), (0, LV.k)("walkingSpeed")), pV = !(0, OV.v)((0, FV.h)().hudElements, "sprint");
      return "inGame" !== XV || PV ? (0, UV.jsx)(kV.b, {
        label: VV("touchSettings:sprintKey"),
        checked: pV,
        onClick: VV => {
          (0, OV.S)("sprint", !VV), (0, lV.reportAnalyticsClick)({
            id: "touch_settings.sprint_key",
            value: VV ? "show" : "hide"
          })
        },
        circleInfoText: VV("touchSettings:sprintKeyInfo")
      }) : null
    }, function() {
      const {
        t: VV
      } = (0, tV.F)(), {
        joystickMode: XV,
        touchSpeedCurve: PV,
        autorun: pV,
        jumpLock: fV,
        touchEdgeGuard: IV
      } = (0, ZV.k)(["clientEscMenuOptions"]).clientEscMenuOptions;
      return (0, UV.jsxs)(UV.Fragment, {
        children: [(0, UV.jsx)(kV.d, {
          label: VV("settingsMenu:joystick"),
          options: YV.wb.map((XV => ({
            value: XV,
            label: VV(CV[XV])
          }))),
          value: XV,
          onChange: VV => {
            ZV.b.setClientEscMenuOptions({
              joystickMode: VV
            })
          },
          circleInfoText: VV("settingsMenu:joystickInfo")
        }), (0, UV.jsx)(kV.b, {
          label: VV("settingsMenu:preciseWalking"),
          checked: PV,
          onClick: VV => {
            ZV.b.setClientEscMenuOptions({
              touchSpeedCurve: VV
            })
          },
          circleInfoText: VV("settingsMenu:preciseWalkingInfo")
        }), (0, UV.jsx)(kV.b, {
          label: VV("settingsMenu:autoRun"),
          checked: pV,
          onClick: VV => {
            ZV.b.setClientEscMenuOptions({
              autorun: VV
            })
          },
          circleInfoText: VV("settingsMenu:autoRunInfo")
        }), (0, UV.jsx)(kV.b, {
          label: VV("settingsMenu:jumpLock"),
          checked: fV,
          onClick: VV => {
            ZV.b.setClientEscMenuOptions({
              jumpLock: VV
            })
          },
          circleInfoText: VV("settingsMenu:jumpLockInfo")
        }), (0, UV.jsx)(kV.b, {
          label: VV("touchSettings:stopAtEdges"),
          checked: IV,
          onClick: VV => {
            ZV.b.setClientEscMenuOptions({
              touchEdgeGuard: VV
            })
          },
          circleInfoText: VV("touchSettings:stopAtEdgesInfo")
        })]
      })
    }, function() {
      return (0, UV.jsx)(sV.d, {})
    }, function() {
      const {
        t: VV
      } = (0, tV.F)(), {
        clientEscMenuOptions: XV
      } = (0, ZV.k)(["clientEscMenuOptions"]);
      return (0, KV.d)() ? (0, UV.jsx)(kV.b, {
        label: VV("settingsMenu:vibration"),
        checked: XV.vibration,
        onClick: VV => {
          ZV.b.setClientEscMenuOptions({
            vibration: VV
          })
        },
        circleInfoText: VV("settingsMenu:vibrationInfo")
      }) : null
    }];

    function iP() {
      return (0, UV.jsx)(UV.Fragment, {
        children: aP.map(((VV, XV) => (0, UV.jsx)(VV, {}, XV)))
      })
    }
    var zP = PV(10531),
      uP = PV(10522),
      vP = PV(1982);

    function DP() {
      const {
        t: VV
      } = (0, tV.F)(), XV = (0, zP.m)(), PV = uP.f.filter((VV => void 0 !== XV[VV])).length;
      return (0, UV.jsx)("div", {
        className: "ControlsContainer QuickChatPhrasesSection",
        children: (0, UV.jsxs)(hP, {
          title: VV("quickChat:settingsTitle"),
          defaultOpen: !1,
          children: [uP.f.map(((VV, PV) => (0, UV.jsx)(BP, {
            phraseKey: VV,
            number: PV + 1,
            custom: XV[VV]
          }, VV))), PV > 1 && (0, UV.jsx)(jV.I, {
            className: "QuickChatPhrasesResetAll",
            onClick: zP.d,
            children: VV("quickChat:resetAll")
          })]
        })
      })
    }

    function BP(VV) {
      let {
        phraseKey: XV,
        number: PV,
        custom: fV
      } = VV;
      const {
        t: IV
      } = (0, tV.F)(), SV = IV(XV), gV = null !== fV && void 0 !== fV ? fV : SV, ZV = (0, pV.useRef)(null);
      return (0, pV.useEffect)((() => {
        const VV = ZV.current;
        return () => {
          var PV;
          VV && (null !== (PV = (0, zP.b)()[XV]) && void 0 !== PV ? PV : SV) === gV && (0, zP.i)(XV, VV.value, SV)
        }
      }), [XV, SV, gV]), (0, UV.jsxs)("div", {
        className: "ControlRow QuickChatPhraseRow",
        children: [(0, UV.jsx)(vP.c, {
          domRef: ZV,
          className: "QuickChatPhraseInput",
          defaultValue: gV,
          maxLength: VX.md,
          ariaLabel: IV("quickChat:phraseNumber", {
            number: PV
          }),
          onEnter: () => {
            var VV;
            null === (VV = ZV.current) || void 0 === VV || VV.blur()
          },
          onBlur: () => {
            var VV;
            const PV = ZV.current;
            PV && ((0, zP.i)(XV, PV.value, SV), PV.value = null !== (VV = (0, zP.b)()[XV]) && void 0 !== VV ? VV : SV)
          }
        }, gV), (0, UV.jsx)(jV.N, {
          className: "QuickChatPhraseReset",
          disabled: void 0 === fV,
          ariaLabel: IV("quickChat:resetPhrase", {
            number: PV
          }),
          onClick: () => {
            (0, zP.e)(XV)
          },
          children: (0, UV.jsx)(aV.e, {
            name: "rotate-left"
          })
        })]
      })
    }
    var QP = PV(5607);

    function oP() {
      const {
        t: VV
      } = (0, tV.F)(), {
        isTouchScreen: XV,
        clientEscMenuOptions: PV,
        gameState: IV
      } = (0, ZV.k)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), SV = (0, LV.k)("ezBridging"), gV = (0, LV.k)("ezTowering"), wV = "inGame" !== IV || !0 === SV, nV = (0, TV.e)(), sV = null !== nV && ("inGame" !== IV || !0 === gV), [, YV] = (0, pV.useReducer)((VV => VV + 1), 0), CV = (0, eV.h)(), [lV, EV] = (0, pV.useState)(QP.d);
      return (0, UV.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [CV && (0, UV.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, UV.jsx)("div", {
            children: VV("controller:settingsControlsNote")
          }), (0, UV.jsx)(jV.N, {
            onClick: () => {
              ZV.b.set({
                openSettingsCategory: "controller"
              })
            },
            children: VV("controller:settingsOpenController")
          })]
        }), (0, cV.isTouchscreen)() && !(0, cV.isMobile)() ? (0, UV.jsx)(UV.Fragment, {
          children: (0, UV.jsx)(kV.b, {
            label: VV("settingsMenu:useTouchControls"),
            checked: lV,
            onClick: VV => {
              (0, QP.c)(VV), EV(VV)
            }
          })
        }) : null, XV && (0, UV.jsx)(iP, {}), (XV || CV) && (0, UV.jsx)(DP, {}), wV && (0, UV.jsx)(kV.b, {
          label: VV("settingsMenu:ezBridging"),
          checked: PV.ezBridging,
          onClick: VV => {
            ZV.b.setClientEscMenuOptions({
              ezBridging: VV
            })
          },
          circleInfoText: VV("settingsMenu:ezBridgingInfo")
        }), sV && (0, UV.jsx)(kV.b, {
          label: VV("settingsMenu:ezTowering"),
          checked: PV.ezTowering,
          onClick: VV => {
            ZV.b.setClientEscMenuOptions({
              ezTowering: VV
            })
          },
          circleInfoText: VV("jump" === nV ? "ezTowering:jumpInfo" : "settingsMenu:ezToweringInfo")
        }), (0, UV.jsx)(kV.b, {
          label: VV("settingsMenu:crouchToggle"),
          checked: PV.crouchIsToggle,
          onClick: VV => {
            ZV.b.setClientEscMenuOptions({
              crouchIsToggle: VV
            })
          },
          circleInfoText: VV("settingsMenu:crouchToggleInfo")
        }), (0, UV.jsx)(kV.b, {
          label: VV("settingsMenu:hideUiToggle"),
          checked: PV.hideUiIsToggle,
          onClick: VV => {
            ZV.b.setClientEscMenuOptions({
              hideUiIsToggle: VV
            })
          },
          circleInfoText: VV("settingsMenu:hideUiToggleInfo")
        }), "mouseOnly" !== (0, bV.c)() && (0, UV.jsx)(kV.f, {
          name: VV("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: PV.touchscreenSensitivity,
          onChange: VV => {
            ZV.b.setClientEscMenuOptions({
              touchscreenSensitivity: VV
            })
          }
        }), !(0, cV.isMobile)() && (0, UV.jsx)(kV.f, {
          name: VV("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: PV.mouseSensitivity,
          onChange: VV => {
            ZV.b.setClientEscMenuOptions({
              mouseSensitivity: VV
            })
          }
        }), !(0, cV.isMobile)() && (0, UV.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, UV.jsx)("div", {
            className: "SliderText",
            children: VV("settingsMenu:keyBindings")
          }), fV.g.map((XV => (0, UV.jsx)(hP, {
            title: VV(XV.name.translationKey, XV.name.params),
            defaultOpen: fV.k.has(XV.id),
            children: XV.actions.map((VV => (0, UV.jsx)(qP, {
              noaAction: VV,
              forceUpdate: YV,
              clashesWith: XV.clashesWith,
              showPadGlyph: CV
            }, VV)))
          }, XV.name.translationKey))), (0, UV.jsx)(jV.I, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, fV.y)(), YV()
            },
            children: VV("controls:resetBindings")
          })]
        })]
      })
    }

    function hP(VV) {
      let {
        title: XV,
        defaultOpen: PV,
        children: tV
      } = VV;
      const [fV, IV] = (0, pV.useState)(PV);
      return (0, UV.jsxs)("div", {
        className: gV()("ControlsSection", {
          Collapsed: !fV
        }),
        children: [(0, UV.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            IV(!fV)
          },
          children: [(0, UV.jsx)("div", {
            className: "ControlsSectionTitle",
            children: XV
          }), (0, UV.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), fV && (0, UV.jsx)("div", {
          className: "ControlsSectionRows",
          children: tV
        })]
      })
    }

    function qP(VV) {
      let {
        noaAction: XV,
        forceUpdate: PV,
        clashesWith: SV,
        showPadGlyph: ZV
      } = VV;
      const {
        t: cV
      } = (0, tV.F)(), bV = (0, nV.c)(XV), [kV, LV] = (0, pV.useState)(!1), [TV, eV] = (0, pV.useState)("controls:clickToEnterNewBinding"), [sV, YV] = (0, pV.useState)(null), [CV, lV] = (0, pV.useState)(null), EV = (0, pV.useRef)(null);
      (0, pV.useEffect)((() => {
        kV && EV.current && EV.current.focus()
      }), [kV]);
      const OV = fV.t[XV].filter((VV => IV.l[VV]));
      let FV = null;
      const KV = [],
        rV = SV.flatMap((VV => {
          var XV, PV;
          return null !== (XV = null === (PV = fV.g.find((XV => XV.id === VV))) || void 0 === PV ? void 0 : PV.actions) && void 0 !== XV ? XV : []
        }));
      for (const tV of rV) {
        if (tV === XV) continue;
        const VV = fV.t[tV];
        for (const XV of VV) OV.includes(XV) && KV.push(cV(fV.u[tV].translationKey, fV.u[tV].params))
      }
      KV.length > 0 && (FV = cV("controls:sharedBindingsWarning") + " ", FV += KV.join(", "));
      const WV = () => {
          LV(!1), YV(null), eV("controls:clickToEnterNewBinding"), lV(null)
        },
        dV = () => "BindingInput_" + XV;
      return (0, UV.jsxs)("div", {
        className: gV()("ControlRow", {
          WarningBorder: null !== FV
        }),
        children: [(0, UV.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, UV.jsxs)("div", {
            className: "ControlName",
            children: [cV(fV.u[XV].translationKey, fV.u[XV].params), ZV && bV && (0, UV.jsx)(wV.c, {
              glyph: bV,
              className: "ControlPadGlyph"
            })]
          }), (0, UV.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, UV.jsxs)("div", {
              className: "ControlBindingsList",
              children: [OV.map((VV => (0, UV.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, UV.jsx)("div", {
                  children: (0, fV.o)(VV)
                }), (0, UV.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const tV = (0, fV.v)(XV, VV);
                    tV.isError() ? lV(tV.asError().message) : lV(null), PV()
                  },
                  children: "\xd7"
                })]
              }, VV))), !kV && (0, UV.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                onClick: () => {
                  LV(!0), lV(null)
                },
                children: (0, UV.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), kV && (0, UV.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, UV.jsxs)("div", {
                className: "InputContainer",
                children: [(0, UV.jsx)("div", {
                  className: "InputOverlay",
                  children: sV ? (0, fV.o)(sV) : (0, UV.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: cV(TV)
                  })
                }), (0, UV.jsx)("input", {
                  ref: EV,
                  id: dV(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: VV => {
                    if ("Escape" === VV.code) return WV(), VV.preventDefault(), void VV.stopPropagation();
                    const XV = VV.code;
                    IV.e.includes(XV) ? (lV(null), YV(XV)) : (lV("controls:keyIsReserved"), YV(null)), VV.preventDefault(), VV.stopPropagation()
                  },
                  onMouseDown: VV => {
                    const XV = "Mouse" + (VV.button + 1);
                    document.activeElement && document.activeElement.id === dV() ? IV.e.includes(XV) ? (lV(null), YV(XV)) : (lV("controls:keyIsReserved"), YV(null)) : eV("controls:enterNewBinding"), VV.stopPropagation()
                  },
                  onBlur: () => {
                    eV("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, UV.jsx)(jV.d, {
                onPointerDown: VV => {
                  VV.preventDefault()
                },
                onClick: () => {
                  (0, fV.e)(XV, sV), PV(), WV()
                },
                className: "ControlBindingAddButton",
                disabled: null === sV,
                children: cV("general:add")
              }), (0, UV.jsx)("div", {
                className: "ControlBindingAddCancel",
                onClick: () => {
                  WV()
                },
                children: "\xd7"
              })]
            }), CV && (0, UV.jsx)("div", {
              className: "ControlBindingError",
              children: cV(CV)
            })]
          })]
        }), FV && (0, UV.jsx)("div", {
          className: "ControlRowWarning",
          children: FV
        })]
      })
    }
  },
  10641: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => IV
    });
    var tV = PV(70),
      pV = PV(1596),
      fV = PV(1452);
    const IV = (0, tV.forwardRef)((function(VV, XV) {
      let {
        icon: PV,
        title: tV,
        sub: IV,
        expanded: SV,
        onClick: gV
      } = VV;
      return (0, fV.jsxs)("button", {
        ref: XV,
        type: "button",
        className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
        "aria-expanded": SV,
        onClick: gV,
        children: [(0, fV.jsx)(pV.e, {
          name: PV,
          className: "FeaturedSettingsEntryIcon"
        }), (0, fV.jsxs)("span", {
          className: "FeaturedSettingsEntryText",
          children: [(0, fV.jsx)("span", {
            className: "FeaturedSettingsEntryTitle",
            children: tV
          }), (0, fV.jsx)("span", {
            className: "FeaturedSettingsEntrySub",
            children: IV
          })]
        }), (0, fV.jsx)("span", {
          className: "FeaturedSettingsEntryChevron",
          children: "\u25be"
        })]
      })
    }))
  },
  10680: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => IV
    });
    var tV = PV(1250),
      pV = PV.n(tV),
      fV = PV(1452);

    function IV(VV) {
      let {
        label: XV,
        value: PV,
        swatches: tV,
        customLabel: IV,
        onChange: SV
      } = VV;
      const gV = !tV.some((VV => VV.colour === PV));
      return (0, fV.jsxs)("div", {
        className: "SettingBox SettingsColourRow",
        children: [(0, fV.jsx)("div", {
          className: "SliderText",
          children: XV
        }), (0, fV.jsxs)("div", {
          className: "SettingsSwatches",
          role: "radiogroup",
          "aria-label": XV,
          children: [tV.map((VV => (0, fV.jsx)("button", {
            type: "button",
            role: "radio",
            "aria-checked": VV.colour === PV,
            "aria-label": VV.label,
            "data-pad-focusable": !0,
            className: pV()("SettingsSwatch", {
              Selected: VV.colour === PV
            }),
            style: {
              background: VV.colour
            },
            onClick: () => {
              SV(VV.colour)
            }
          }, VV.colour))), (0, fV.jsx)("label", {
            className: pV()("SettingsSwatch SettingsSwatchCustom", {
              Selected: gV
            }),
            style: gV ? {
              background: PV
            } : void 0,
            title: IV,
            "data-pad-focusable": !0,
            children: (0, fV.jsx)("input", {
              type: "color",
              "aria-label": IV,
              value: PV,
              onChange: VV => {
                SV(VV.target.value)
              }
            })
          })]
        })]
      })
    }
  },
  10675: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => pV
    });
    var tV = PV(70);

    function pV(VV, XV) {
      (0, tV.useEffect)((() => {
        var PV;
        null === (PV = VV.current) || void 0 === PV || PV.toggleAttribute("inert", XV)
      }), [VV, XV])
    }
  },
  10400: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => nV,
      h: () => wV,
      k: () => ZV,
      o: () => eV,
      s: () => sV,
      u: () => bV
    });
    var tV = PV(1975),
      pV = PV(2077);
    const fV = VV => VV >= 56320 && VV <= 57343,
      IV = VV => VV >= 55296 && VV <= 56319,
      SV = (VV, XV) => XV >= 2 && fV(VV.charCodeAt(XV - 1)) && IV(VV.charCodeAt(XV - 2)) ? XV - 2 : Math.max(0, XV - 1),
      gV = (VV, XV) => {
        let PV;
        var tV, pV;
        return PV = VV.start !== VV.end ? XV < 0 ? VV.start : VV.end : XV < 0 ? SV(VV.value, VV.start) : (tV = VV.value, (pV = VV.start) + 1 < tV.length && IV(tV.charCodeAt(pV)) && fV(tV.charCodeAt(pV + 1)) ? pV + 2 : Math.min(tV.length, pV + 1)), {
          value: VV.value,
          start: PV,
          end: PV
        }
      },
      jV = ["text", "search", "url", "email", "tel", "password", "number"],
      ZV = VV => !(!(0, pV.d)(VV) || VV.isContentEditable || VV.hasAttribute("data-pad-no-osk")) && (VV instanceof HTMLTextAreaElement || VV instanceof HTMLInputElement && jV.includes(VV.type)),
      cV = VV => null !== VV.selectionStart,
      bV = VV => {
        var XV, PV;
        const {
          value: tV
        } = VV;
        return {
          value: tV,
          start: null !== (XV = VV.selectionStart) && void 0 !== XV ? XV : tV.length,
          end: null !== (PV = VV.selectionEnd) && void 0 !== PV ? PV : tV.length
        }
      },
      kV = (VV, XV, PV) => {
        if (VV.readOnly) return;
        const pV = VV instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(pV, "value").set.call(VV, XV.value), cV(VV) && VV.setSelectionRange(XV.start, XV.end), (0, tV.e)(VV, new InputEvent("input", {
          bubbles: !0,
          inputType: PV
        }))
      };
    let LV = !1;
    const TV = (VV, XV) => !!document.execCommand(VV, !1, XV) || (LV || (LV = !0, console.warn(`execCommand("${VV}") failed; the on-screen keyboard is setting the value directly`)), !1),
      wV = (VV, XV) => {
        TV("insertText", XV) || kV(VV, function(VV, XV) {
          let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
          const tV = VV.value.slice(0, VV.start),
            pV = VV.value.slice(VV.end);
          let fV = PV < 0 ? XV.length : Math.max(0, PV - tV.length - pV.length);
          fV > 0 && fV < XV.length && IV(XV.charCodeAt(fV - 1)) && fV--;
          const SV = XV.slice(0, fV),
            gV = tV.length + SV.length;
          return {
            value: tV + SV + pV,
            start: gV,
            end: gV
          }
        }(bV(VV), XV, VV.maxLength), "insertText")
      },
      nV = VV => {
        TV("delete") || kV(VV, (VV => {
          const XV = VV.start === VV.end ? SV(VV.value, VV.start) : VV.start;
          return {
            value: VV.value.slice(0, XV) + VV.value.slice(VV.end),
            start: XV,
            end: XV
          }
        })(bV(VV)), "deleteContentBackward")
      },
      eV = (VV, XV) => {
        if (!cV(VV)) return;
        const PV = gV(bV(VV), XV);
        VV.setSelectionRange(PV.start, PV.end)
      },
      sV = VV => {
        cV(VV) && 0 === VV.selectionStart && 0 === VV.selectionEnd && VV.setSelectionRange(VV.value.length, VV.value.length)
      }
  },
  10594: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => gV
    });
    var tV = PV(24),
      pV = PV(2619),
      fV = PV(1634),
      IV = PV(1669),
      SV = PV(5513);
    const gV = async () => {
      if ((0, IV.i)()) {
        if (!0 !== await fV.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            destructive: !0
          }).getResult() || "inGame" !== tV.b.get("gameState")) return
      }
      const VV = await (0, SV.e)();
      "stay" !== VV && "inGame" === tV.b.get("gameState") && ("save" === VV && (0, SV.i)(), (0, pV.e)())
    }
  },
  10597: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => gV,
      g: () => fV,
      j: () => IV,
      k: () => pV,
      n: () => SV
    });
    var tV = PV(2329);
    const pV = "controllerPadShopOpen",
      fV = VV => tV.o.includes(VV),
      IV = VV => Object.values(VV).some((VV => !1 !== VV.canBuy && !VV.isRewardedAd)),
      SV = (VV, XV, PV) => {
        var tV, pV, IV, SV;
        const gV = VV.filter((VV => !fV(VV))),
          jV = null !== XV && VV.includes(XV) ? XV : null;
        return null !== jV && !fV(jV) && PV(jV) ? jV : null !== (tV = null !== (pV = null !== (IV = null !== (SV = gV.find(PV)) && void 0 !== SV ? SV : gV[0]) && void 0 !== IV ? IV : jV) && void 0 !== pV ? pV : VV[0]) && void 0 !== tV ? tV : null
      },
      gV = VV => VV.userInput || VV.isRewardedAd || "boolean" === typeof VV.isSelected ? null : JSON.stringify([VV.image, VV.cost, VV.currency, VV.amount, VV.customTitle, VV.buyButtonText, VV.description, VV.canBuy])
  },
  10610: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => jV,
      h: () => ZV
    });
    var tV = PV(70),
      pV = PV(1728),
      fV = PV(2385),
      IV = PV(1682),
      SV = PV(1709),
      gV = PV(1452);
    const jV = () => {
        const VV = (0, IV.s)();
        if ((0, tV.useEffect)((() => {
            (0, IV.m)()
          }), []), !VV) return null;
        const {
          ControllerCategory: XV
        } = VV;
        return (0, gV.jsx)(SV.b, {
          children: (0, gV.jsx)(XV, {})
        })
      },
      ZV = () => {
        var VV;
        const XV = (0, IV.s)(),
          [, PV] = (0, tV.useReducer)((VV => VV + 1), 0);
        return (0, pV.f)(fV.b, PV), null !== (VV = null === XV || void 0 === XV ? void 0 : XV.hasActivePad()) && void 0 !== VV && VV
      }
  },
  10388: (VV, XV, PV) => {
    PV.d(XV, {
      A: () => FV,
      D: () => CV,
      F: () => lV,
      G: () => wV,
      H: () => gV,
      K: () => ZV,
      b: () => nV,
      f: () => OV,
      h: () => UV,
      i: () => YV,
      l: () => LV,
      n: () => TV,
      o: () => bV,
      q: () => kV,
      u: () => EV,
      w: () => jV
    });
    var tV = PV(32),
      pV = PV(1975),
      fV = PV(10397),
      IV = PV(10400),
      SV = PV(3652);
    const gV = VV => (0, IV.k)(VV),
      jV = VV => {
        const XV = VV.getBoundingClientRect();
        return {
          x: XV.left + XV.width / 2,
          y: XV.top + XV.height / 2
        }
      },
      ZV = (VV, XV, PV) => ({
        bubbles: !0,
        cancelable: !0,
        composed: !0,
        view: window,
        clientX: VV.x,
        clientY: VV.y,
        screenX: VV.x,
        screenY: VV.y,
        button: XV,
        buttons: PV,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: !0
      }),
      cV = (VV, XV) => {
        (0, pV.e)(VV, XV)
      },
      bV = function(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const tV = 0 === PV ? 1 : 2;
        cV(VV, new PointerEvent("pointerdown", ZV(XV, PV, tV))), cV(VV, new MouseEvent("mousedown", ZV(XV, PV, tV)))
      },
      kV = function(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        cV(VV, new PointerEvent("pointerup", ZV(XV, PV, 0))), cV(VV, new MouseEvent("mouseup", ZV(XV, PV, 0)))
      },
      LV = function(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        bV(VV, XV, PV), kV(VV, XV, PV), cV(VV, 0 === PV ? new MouseEvent("click", ZV(XV, 0, 0)) : new MouseEvent("contextmenu", ZV(XV, 2, 0)))
      },
      TV = function(VV, XV, PV) {
        let {
          leaveBelow: tV = null,
          enterBelow: pV = null
        } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        if (VV !== XV) {
          if (null !== VV && void 0 !== VV && VV.isConnected) {
            const pV = {
              ...ZV(PV, 0, 0),
              relatedTarget: XV
            };
            cV(VV, new PointerEvent("pointerout", pV)), cV(VV, new MouseEvent("mouseout", pV));
            const fV = VV => !!XV && VV.contains(XV) || !!tV && VV.contains(tV);
            for (let XV = VV; XV && !fV(XV); XV = XV.parentElement) cV(XV, new PointerEvent("pointerleave", {
              ...pV,
              bubbles: !1
            })), cV(XV, new MouseEvent("mouseleave", {
              ...pV,
              bubbles: !1
            }))
          }
          if (XV) {
            const tV = {
              ...ZV(PV, 0, 0),
              relatedTarget: VV
            };
            cV(XV, new PointerEvent("pointerover", tV)), cV(XV, new MouseEvent("mouseover", tV));
            const fV = [],
              IV = XV => !(null === VV || void 0 === VV || !VV.isConnected) && XV.contains(VV) || !!pV && XV.contains(pV);
            for (let VV = XV; VV && !IV(VV); VV = VV.parentElement) fV.push(VV);
            for (const VV of fV.reverse()) cV(VV, new PointerEvent("pointerenter", {
              ...tV,
              bubbles: !1
            })), cV(VV, new MouseEvent("mouseenter", {
              ...tV,
              bubbles: !1
            }));
            cV(XV, new PointerEvent("pointermove", ZV(PV, 0, 0))), cV(XV, new MouseEvent("mousemove", ZV(PV, 0, 0)))
          }
        } else XV && (cV(XV, new PointerEvent("pointermove", ZV(PV, 0, 0))), cV(XV, new MouseEvent("mousemove", ZV(PV, 0, 0))))
      },
      wV = VV => {
        tV.j.mZ(fV.d, VV)
      },
      nV = VV => {
        if (gV(VV)) return void wV(VV);
        const XV = VV.hasAttribute("data-pad-focusable") ? VV.querySelector("a[href]") : null,
          PV = null !== XV && void 0 !== XV ? XV : VV;
        LV(PV, jV(PV))
      },
      eV = ".Dropdown-root.is-open",
      sV = VV => {
        const XV = VV.querySelector(".Dropdown-control");
        return nV(XV), XV
      },
      YV = VV => {
        var XV;
        const PV = null !== (XV = VV.closest(eV)) && void 0 !== XV ? XV : VV.querySelector(eV);
        return PV ? sV(PV) : null
      },
      UV = VV => {
        for (const XV of document.querySelectorAll(eV)) XV.contains(VV) || sV(XV)
      },
      CV = VV => null !== VV.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
      lV = VV => {
        const XV = VV ? document.elementFromPoint(VV.x, VV.y) : null;
        return !(null === XV || void 0 === XV || !XV.closest("[data-pad-repeat]"))
      },
      EV = VV => {
        var XV;
        return null !== (XV = [...VV.querySelectorAll("[data-pad-back]")].find(SV.q)) && void 0 !== XV ? XV : null
      },
      OV = VV => {
        const XV = EV(VV);
        return !!XV && (nV(XV), !0)
      },
      FV = VV => {
        var XV, PV, tV, pV;
        return null !== (XV = null !== (PV = null !== (tV = VV.getAttribute("data-pad-key")) && void 0 !== tV ? tV : VV.getAttribute("href")) && void 0 !== PV ? PV : null === (pV = VV.querySelector("a[href]")) || void 0 === pV ? void 0 : pV.getAttribute("href")) && void 0 !== XV ? XV : null
      }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);