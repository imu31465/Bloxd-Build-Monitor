export const id = 183;
export const ids = [183];
export const modules = {
  11592: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => YT
    });
    var dT = NT(26),
      yT = NT(1414),
      rT = NT(9088),
      xT = NT(1513);

    function YT(TT) {
      let {
        note: wT
      } = TT;
      const {
        t: NT
      } = (0, yT.G)(), {
        clientEscMenuOptions: YT
      } = (0, dT.i)(["clientEscMenuOptions"]);
      return (0, xT.jsx)(rT.c, {
        label: NT("touchSettings:actionButtons"),
        checked: YT.touchActionButtons,
        onClick: TT => {
          dT.b.setClientEscMenuOptions({
            touchActionButtons: TT
          })
        },
        circleInfoText: NT("touchSettings:actionButtonsInfo"),
        note: wT
      })
    }
  },
  11584: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => CN,
      g: () => ON
    });
    var dT = NT(1414),
      yT = NT(78),
      rT = NT(2466),
      xT = NT(2470),
      YT = NT(1318),
      GT = NT.n(YT),
      oT = NT(1501),
      VT = NT(1828),
      hT = NT(26),
      mT = NT(120),
      WT = NT(768),
      BT = NT(9088),
      FT = NT(4081),
      RT = NT(926),
      ST = NT(2476),
      AT = NT(2485),
      DT = NT(11589),
      MT = NT(11592),
      uT = NT(425),
      fT = NT(1513);
    const kT = {
      floating: "settingsMenu:joystickFloating",
      fixed_shown: "settingsMenu:joystickFixed",
      fixed_hidden: "settingsMenu:joystickHidden"
    };
    var XT = NT(1860),
      UT = NT(11598),
      lT = NT(4134),
      bT = NT(4201);
    var gT = NT(11603);
    var eT = NT(1720),
      LT = NT(11610),
      ET = NT(1793),
      iT = NT(1763),
      cT = NT(11614);

    function KT(TT) {
      let {
        className: wT,
        keepPlace: NT
      } = TT;
      return NT ? (0, fT.jsx)("div", {
        className: GT()(wT, "Placeholder")
      }) : null
    }

    function jT(TT) {
      let {
        id: wT,
        elements: NT,
        actionButtons: yT,
        keyNames: rT,
        className: xT,
        keepPlace: YT,
        onHidden: GT
      } = TT;
      const {
        t: oT
      } = (0, dT.G)();
      if (!cT.h[wT].hide) return (0, fT.jsx)(KT, {
        className: xT,
        keepPlace: YT
      });
      const hT = (0, lT.v)(NT, wT);
      return (0, fT.jsx)(VT.W, {
        className: xT,
        ariaLabel: oT(hT ? "hudLayout:showElement" : "hudLayout:hideElement", {
          name: (0, cT.w)(wT, yT, oT, rT)
        }),
        pressed: !hT,
        onClick: () => {
          GT(wT, !hT)
        },
        children: (0, fT.jsx)(iT.d, {
          name: hT ? "eye-slash" : "eye"
        })
      })
    }

    function PT(TT) {
      let {
        id: wT,
        elements: NT,
        actionButtons: yT,
        keyNames: rT,
        className: xT,
        keepPlace: YT,
        onlyWhenMoved: GT,
        locked: oT,
        onReset: hT
      } = TT;
      const {
        t: mT
      } = (0, dT.G)(), WT = (0, lT.N)(NT[wT]);
      return GT && WT ? (0, fT.jsx)(KT, {
        className: xT,
        keepPlace: YT
      }) : (0, fT.jsx)(VT.W, {
        className: xT,
        disabled: WT || oT,
        ariaLabel: mT("hudLayout:resetElement", {
          name: (0, cT.w)(wT, yT, mT, rT)
        }),
        analyticsClick: {
          id: "hud_layout.reset_element",
          value: wT
        },
        onClick: TT => {
          GT && aT(TT.currentTarget), hT(wT)
        },
        children: (0, fT.jsx)(iT.d, {
          name: "rotate-left"
        })
      })
    }

    function qT(TT) {
      let {
        id: wT,
        actionButtons: NT,
        keyNames: yT,
        className: rT,
        keepPlace: xT,
        locked: YT,
        lockable: GT,
        onLocked: oT
      } = TT;
      const {
        t: hT
      } = (0, dT.G)();
      return GT || YT ? (0, fT.jsx)(VT.W, {
        className: rT,
        ariaLabel: hT(YT ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
          name: (0, cT.w)(wT, NT, hT, yT)
        }),
        pressed: YT,
        active: YT,
        analyticsClick: {
          id: "hud_layout.edit",
          value: `${YT?"unlock":"lock"}:${wT}`
        },
        onClick: () => {
          oT(wT, !YT)
        },
        children: (0, fT.jsx)(iT.d, {
          name: YT ? "lock" : "lock-open"
        })
      }) : (0, fT.jsx)(KT, {
        className: rT,
        keepPlace: xT
      })
    }

    function zT(TT) {
      let {
        className: wT,
        open: NT,
        name: yT,
        onToggle: rT
      } = TT;
      const {
        t: xT
      } = (0, dT.G)();
      return (0, fT.jsx)(VT.W, {
        className: wT,
        ariaLabel: xT(NT ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
          name: yT
        }),
        pressed: NT,
        analyticsClick: {
          id: "hud_layout.children",
          value: NT ? "close" : "open"
        },
        onClick: () => {
          rT(!NT)
        },
        children: (0, fT.jsx)(iT.d, {
          name: NT ? "angle-up" : "angle-down"
        })
      })
    }

    function sT(TT, wT) {
      var NT;
      TT.contains(document.activeElement) && wT.focus({
        preventScroll: !0
      }), null === (NT = (0, ET.e)()) || void 0 === NT || NT.handOverPadFocus(TT, wT)
    }

    function aT(TT) {
      const wT = TT.closest("[data-hud-row]"),
        NT = null === wT || void 0 === wT ? void 0 : wT.querySelector(".HudElementRowName");
      return !(!wT || !NT) && (sT(wT, NT), !0)
    }
    const pT = "button:not(:disabled), [role=button]:not([aria-disabled='true'])";

    function nT(TT, wT) {
      return "joystick" === TT && !wT
    }

    function vT() {
      const {
        t: TT
      } = (0, dT.G)();
      return (0, fT.jsx)(VT.W, {
        className: "HudFixJoystickButton",
        analyticsClick: {
          id: "hud_layout.fix_joystick"
        },
        onClick: TT => {
          const wT = TT.currentTarget;
          if (!aT(wT)) {
            const TT = function(TT) {
              var wT, NT;
              const dT = [TT.previousElementSibling, TT.nextElementSibling].find((TT => TT instanceof HTMLElement && TT.matches(pT)));
              return null !== (wT = null !== dT && void 0 !== dT ? dT : null === (NT = TT.closest(".HudLayoutSidePanel, .HudFullScreenToolbar")) || void 0 === NT ? void 0 : NT.querySelector(`:is(${pT}):not(.HudFixJoystickButton)`)) && void 0 !== wT ? wT : null
            }(wT);
            TT && sT(wT, TT)
          }
          hT.b.setClientEscMenuOptions({
            joystickMode: "fixed_shown"
          })
        },
        children: TT("hudLayout:fixJoystick")
      })
    }
    var JT = NT(93),
      OT = NT(1520),
      CT = NT(4720),
      ZT = NT(5331),
      IT = NT(11618),
      tT = NT(11622),
      QT = NT(4198),
      HT = NT(4203),
      Tw = NT(5698),
      ww = NT(433),
      Nw = NT(11628);
    const dw = TT => ({
      [cT.e]: TT
    });

    function yw(TT) {
      let {
        id: wT,
        slot: NT,
        icon: dT,
        label: rT,
        hidden: xT,
        className: YT,
        face: oT
      } = TT;
      const VT = (0, yT.useRef)(null);
      return (0, yT.useLayoutEffect)((() => {
        oT && VT.current && (0, Nw.n)(VT.current, oT)
      }), [oT]), (0, fT.jsxs)("div", {
        className: GT()("TouchKeyHit", `TouchSlot${NT}`, YT, {
          HudPreviewGhost: xT.has(wT)
        }),
        ...dw(wT),
        children: [oT && (0, fT.jsx)("div", {
          ref: VT,
          className: GT()("TouchKey", {
            Labelled: oT.classList.contains("Labelled")
          })
        }), !oT && (0, fT.jsxs)("div", {
          className: GT()("TouchKey", {
            Labelled: void 0 !== rT
          }),
          children: [dT && (0, fT.jsx)(iT.d, {
            name: dT
          }), void 0 !== rT && (0, fT.jsx)("span", {
            className: "TouchKeyLabel",
            children: rT
          })]
        })]
      })
    }

    function rw(TT) {
      let {
        item: wT,
        selected: NT
      } = TT;
      const dT = (0, yT.useRef)(null);
      return (0, yT.useLayoutEffect)((() => {
        dT.current && (0, Nw.n)(dT.current, wT)
      }), [wT]), (0, fT.jsx)("div", {
        ref: dT,
        className: GT()("InvenItem", {
          Selected: NT
        })
      })
    }
    const xw = {
        emotes: "face-smile",
        perspective: "video",
        scoreboard: "list",
        tasks: "bars",
        cosmetics: "shirt",
        invite: "user-plus",
        settings: "gear"
      },
      Yw = TT => void 0 === TT ? {} : {
        style: {
          "--parked": TT
        }
      };

    function Gw(TT) {
      let {
        id: wT,
        hidden: NT,
        parked: dT,
        unslotted: yT = !1
      } = TT;
      return (0, fT.jsx)("div", {
        className: GT()("TopRightIcon", HT.o[wT], {
          HudPreviewGhost: NT.has(wT),
          [QT.d]: void 0 !== dT,
          [QT.f]: yT
        }),
        ...Yw(dT),
        children: (0, fT.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          ...dw(wT),
          children: (0, fT.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, fT.jsx)(iT.d, {
              name: xw[wT]
            })
          })
        })
      })
    }

    function ow(TT) {
      let {
        portraitPhone: wT,
        icons: NT,
        pinnedIcons: dT,
        hidden: rT,
        moved: xT,
        trayState: YT
      } = TT;
      const oT = wT ? (0, QT.J)(NT) : [],
        VT = NT.filter((TT => "settings" === TT)),
        hT = NT.filter((TT => "settings" !== TT && !oT.includes(TT))).reverse(),
        mT = oT.length > 0 && "gone" === YT,
        WT = [...VT, ...mT ? ["tray"] : [], ...hT].filter((TT => "tray" === TT || rT.has(TT) && !xT.has(TT))),
        BT = TT => {
          const wT = WT.indexOf(TT);
          return wT < 0 ? void 0 : wT
        },
        FT = (TT, wT) => (0, fT.jsx)(Gw, {
          id: TT,
          hidden: rT,
          parked: wT ? BT(TT) : void 0,
          unslotted: wT && rT.has(TT) && xT.has(TT)
        }, TT);
      return (0, fT.jsxs)("div", {
        className: GT()("TopRightIcons TouchInGame", {
          Column: wT
        }),
        children: [VT.map((TT => FT(TT, !0))), oT.length > 0 && (0, fT.jsxs)("div", {
          className: GT()("TopRightIcon TopRightTrayToggle Open", {
            [QT.d]: mT
          }),
          ...Yw(BT("tray")),
          children: [(0, fT.jsx)("div", {
            className: GT()("UiItemIcon SmallTextBold", {
              HudPreviewGhost: "filled" !== YT
            }),
            children: (0, fT.jsx)("div", {
              className: "ScaleOnHover",
              children: (0, fT.jsx)(iT.d, {
                name: "ellipsis"
              })
            })
          }), (0, fT.jsx)("div", {
            className: "TopRightTray",
            children: oT.map((TT => FT(TT, !1)))
          })]
        }), hT.map((TT => (0, fT.jsxs)(yT.Fragment, {
          children: ["perspective" === TT && null !== dT.rightOfCamera && (0, fT.jsx)(Vw, {
            icon: dT.rightOfCamera
          }), FT(TT, !0)]
        }, TT))), null !== dT.leftEnd && (0, fT.jsx)(Vw, {
          icon: dT.leftEnd
        })]
      })
    }

    function Vw(TT) {
      let {
        icon: wT
      } = TT;
      return (0, fT.jsx)("div", {
        className: "TopRightIcon",
        children: (0, fT.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          children: (0, fT.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, fT.jsx)(iT.d, {
              name: wT
            })
          })
        })
      })
    }

    function hw() {
      return (0, fT.jsx)("div", {
        className: "SocialBarContainer",
        children: (0, fT.jsx)("div", {
          className: "SocialBarOuter",
          children: (0, fT.jsx)("div", {
            className: "SocialBar",
            children: (0, fT.jsx)("div", {
              className: "CondensedSocialBarInner",
              children: (0, fT.jsx)("div", {
                className: "CondensedSectionsContainer",
                children: (0, fT.jsxs)("div", {
                  className: "CondensedSections",
                  children: [(0, fT.jsxs)("div", {
                    className: "CondensedSection CondensedSectionFriendRequests",
                    children: [(0, fT.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, fT.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, fT.jsx)(iT.d, {
                        name: "user-clock"
                      })
                    })]
                  }), (0, fT.jsx)("div", {
                    className: "SocialBarDividerContainer",
                    children: (0, fT.jsx)("div", {
                      className: "SocialBarDivider"
                    })
                  }), (0, fT.jsxs)("div", {
                    className: "CondensedSection CondensedSectionOnlineFriends",
                    children: [(0, fT.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, fT.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, fT.jsx)(iT.d, {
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
    const mw = [{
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

    function Ww(TT) {
      let {
        ghost: wT
      } = TT;
      const {
        t: NT
      } = (0, dT.G)();
      return (0, fT.jsx)("div", {
        className: GT()("EffectInfosWrapper", {
          HudPreviewGhost: wT
        }),
        ...dw("effects"),
        children: mw.map((TT => {
          let {
            icon: wT,
            labelKey: dT,
            level: yT,
            leftMs: rT
          } = TT;
          return (0, fT.jsxs)("div", {
            className: "EffectInfo",
            children: [(0, fT.jsx)("span", {
              className: "EffectInfoIcon HudPreviewEffectIcon",
              children: (0, fT.jsx)(iT.d, {
                name: wT
              })
            }), (0, fT.jsxs)("div", {
              className: GT()("EffectInfoRightSide", {
                Untimed: null === rT
              }),
              children: [(0, fT.jsxs)("div", {
                className: "EffectInfoNameWrapper",
                children: [(0, fT.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: NT(dT)
                }), yT > 1 && (0, fT.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: (0, ww.L)(yT)
                })]
              }), null !== rT && (0, fT.jsx)("div", {
                className: "EffectInfoDuration SmallTextLight",
                children: (0, ww.kb)(rT)
              })]
            })]
          }, dT)
        }))
      })
    }
    const Bw = {
        J: "JumpKey",
        C: "CrouchKey"
      },
      Fw = {
        P: {
          icon: "crosshairs",
          labelKey: "touchKeys:scope"
        },
        X: {
          icon: "feather-pointed",
          labelKey: "touchKeys:fly"
        }
      },
      Rw = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      Sw = {
        0: "swords",
        1: "hammer",
        2: "cube",
        3: "cubes",
        5: "cookie"
      };

    function Aw(TT) {
      let {
        presence: wT,
        portraitPhone: NT,
        hidden: yT,
        actionButtons: rT,
        joystickFixed: xT,
        keysAbove: YT,
        auraBar: VT,
        trayState: hT,
        moved: WT
      } = TT;
      const {
        t: BT
      } = (0, dT.G)(), {
        faces: FT,
        items: RT
      } = wT, ST = TT => ({
        HudPreviewGhost: (0, cT.C)(TT).some((TT => yT.has(TT)))
      });
      return (0, fT.jsxs)("div", {
        className: "InGameUi HudPreviewInGameUi",
        children: [(0, fT.jsx)("div", {
          className: "InGameHeaderContainer Touchscreen",
          children: (0, fT.jsxs)("div", {
            className: "InGameHeader",
            children: [(0, fT.jsx)("div", {
              className: "InGameHeaderLogo",
              children: "bloxd.io"
            }), (0, fT.jsx)("div", {
              className: "InGameHeaderSpacer"
            }), (0, fT.jsx)("div", {
              className: "InGameHeaderGameName",
              children: BT("hudLayout:previewGameName")
            })]
          })
        }), (0, fT.jsx)("div", {
          className: "TopLeftElements",
          children: (0, fT.jsx)("div", {
            className: "InGameHeaderAndChat",
            children: (0, fT.jsxs)("div", {
              className: "Chat",
              children: [(0, fT.jsx)("div", {
                className: "ChatMessages HideScrollbar",
                children: [BT("hudLayout:previewChatLine"), BT("hudLayout:previewChatJoined", {
                  name: "Arthur"
                }), BT("hudLayout:previewChatJoined", {
                  name: "Alex"
                })].map((TT => (0, fT.jsx)("div", {
                  className: "MessageWrapper",
                  children: (0, fT.jsx)("div", {
                    className: "TextFromServer",
                    children: (0, fT.jsx)("div", {
                      className: "IndividualText",
                      children: TT
                    })
                  })
                }, TT)))
              }), (0, fT.jsxs)("div", {
                className: "ChatIcons",
                children: [(0, fT.jsx)("button", {
                  type: "button",
                  tabIndex: -1,
                  className: GT()("ChatIconWrapper SmallTextLight", ST("chat")),
                  ...dw("chat"),
                  children: (0, fT.jsx)(iT.d, {
                    name: "comment-dots",
                    className: "ChatIcon"
                  })
                }), (0, fT.jsx)("div", {
                  className: "QuickChat",
                  children: (0, fT.jsx)("button", {
                    type: "button",
                    tabIndex: -1,
                    className: GT()("QuickChatIconWrapper SmallTextLight", ST("quickChat")),
                    ...dw("quickChat"),
                    children: (0, fT.jsx)(iT.d, {
                      name: "comment-smile",
                      className: "QuickChatIcon"
                    })
                  })
                })]
              })]
            })
          })
        }), (0, fT.jsx)("div", {
          className: "RightElements RightElementsTouchscreen",
          children: (0, fT.jsxs)("div", {
            className: "TopRightElements",
            children: [(0, fT.jsx)("div", {
              className: "TopRightElementsLeft",
              children: (0, fT.jsx)("div", {
                className: "TopRightIconsContainer",
                ...dw("menu"),
                children: (0, fT.jsx)(ow, {
                  portraitPhone: NT,
                  icons: wT.rowIcons,
                  pinnedIcons: wT.pinnedIcons,
                  hidden: yT,
                  trayState: hT,
                  moved: WT
                })
              })
            }), mT.featureFlags.useSocialFeatures && (0, fT.jsx)("div", {
              className: "TopRightElementsRight",
              children: (0, fT.jsx)(hw, {})
            })]
          })
        }), (0, fT.jsx)("div", {
          className: "HudPreviewCrosshair"
        }), (0, fT.jsx)("div", {
          className: "TouchInteractHit HudPreviewInteract",
          children: (0, fT.jsxs)("div", {
            className: "TouchInteractKey",
            ...dw("interact"),
            children: [(0, fT.jsx)("div", {
              className: "TouchInteractIcon",
              children: (0, fT.jsx)(iT.d, {
                name: "hand-back-point-up"
              })
            }), (0, fT.jsx)("div", {
              children: BT("hudLayout:previewInteract")
            })]
          })
        }), (0, fT.jsx)("div", {
          className: "BottomCentre",
          children: (0, fT.jsxs)("div", {
            className: "BottomElements",
            children: [(0, fT.jsx)("div", {
              className: "BottomLeftElements Touch",
              children: (0, fT.jsx)(Ww, {
                ghost: yT.has("effects")
              })
            }), (0, fT.jsxs)("div", {
              className: "BottomMiddleElements",
              children: [(0, fT.jsx)("div", {
                className: "BottomScreenStatBarList",
                ...dw("hotbar"),
                children: (0, fT.jsx)("div", {
                  className: "BottomScreenStatBarWrapper",
                  children: (0, fT.jsxs)("div", {
                    className: "BottomScreenStatBarBackground",
                    children: [(0, fT.jsx)("div", {
                      className: "BottomScreenStatBar HealthBar",
                      style: {
                        transform: "scaleX(0.8)",
                        transformOrigin: "left center"
                      }
                    }), (0, fT.jsxs)("div", {
                      className: "BottomScreenStatBarText SmallTextBold",
                      children: [(0, fT.jsx)(iT.d, {
                        name: "heart"
                      }), " 80/100"]
                    })]
                  })
                })
              }), VT && (0, fT.jsxs)("div", {
                className: "AuraBarWrapper",
                children: [(0, fT.jsxs)("div", {
                  className: "AuraBarLabel SmallTextBold",
                  children: [(0, fT.jsx)("img", {
                    className: "AuraBarLabelImage",
                    src: (0, Tw.g)("glint"),
                    alt: ""
                  }), (0, fT.jsx)("div", {
                    className: "AuraBarLabelText",
                    children: "0"
                  })]
                }), (0, fT.jsx)(oT.d, {
                  level: 2,
                  surface: "page",
                  className: "AuraBar",
                  children: (0, fT.jsx)("div", {
                    className: "AuraBarBackground",
                    style: {
                      width: "40%"
                    }
                  })
                })]
              }), (0, fT.jsx)("div", {
                className: "HotBarRow",
                children: (0, fT.jsx)("div", {
                  className: GT()("HotBarContainer Touch", {
                    KeysAbove: YT
                  }),
                  children: (0, fT.jsxs)("div", {
                    className: "HotBar",
                    ...dw("hotbar"),
                    children: [(0, fT.jsxs)("div", {
                      className: GT()("TouchInventoryKeys", {
                        NoAuraBar: !VT
                      }),
                      children: [(0, fT.jsx)("div", {
                        className: GT()("TouchInventoryKey ShopKey", ST("shop"), {
                          Hidden: !wT.shop
                        }),
                        ...dw("shop"),
                        children: (0, fT.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, fT.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, fT.jsx)(iT.d, {
                              name: "cart-shopping"
                            })
                          })
                        })
                      }), (0, fT.jsx)("div", {
                        className: GT()("TouchInventoryKey BagKey", ST("bag"), {
                          Hidden: !wT.bag
                        }),
                        ...dw("bag"),
                        children: (0, fT.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, fT.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, fT.jsx)(iT.d, {
                              name: "backpack"
                            })
                          })
                        })
                      })]
                    }), (0, fT.jsxs)("div", {
                      className: "HotBarGameItemsContainer",
                      children: [null !== RT && RT.map(((TT, wT) => (0, fT.jsx)(rw, {
                        item: TT,
                        selected: TT.classList.contains("Selected")
                      }, wT))), null === RT && Rw.map((TT => {
                        const wT = Sw[TT];
                        return (0, fT.jsx)("div", {
                          className: GT()("InvenItem", {
                            Selected: 0 === TT
                          }),
                          children: wT && (0, fT.jsx)("div", {
                            className: "HudPreviewItem",
                            children: (0, fT.jsx)(iT.d, {
                              name: wT
                            })
                          })
                        }, TT)
                      }))]
                    })]
                  })
                })
              })]
            }), (0, fT.jsx)("div", {
              className: "BottomRightElements",
              children: (0, fT.jsxs)("div", {
                className: "TouchComponentsButtons",
                children: [null !== FT && Nw.j.map((TT => {
                  const wT = FT[TT];
                  return !wT && "U" === TT && rT && FT.A ? (0, fT.jsx)(yw, {
                    id: "use",
                    slot: TT,
                    icon: "hand-back-point-up",
                    className: "HudPreviewContextSlot",
                    hidden: yT
                  }, TT) : wT && (0, fT.jsx)(yw, {
                    id: Nw.f[TT],
                    slot: TT,
                    face: wT,
                    className: Bw[TT],
                    hidden: yT
                  }, TT)
                })), (0, Nw.t)(wT, rT).map((TT => (0, fT.jsx)(yw, {
                  id: Nw.f[TT],
                  slot: TT,
                  icon: Fw[TT].icon,
                  label: BT(Fw[TT].labelKey),
                  className: "HudPreviewContextSlot",
                  hidden: yT
                }, TT))), null === FT && (0, fT.jsxs)(fT.Fragment, {
                  children: [(0, fT.jsx)(yw, {
                    id: "jump",
                    slot: "J",
                    icon: "arrow-up-from-line",
                    className: "JumpKey",
                    hidden: yT
                  }), (0, fT.jsx)(yw, {
                    id: "crouch",
                    slot: "C",
                    icon: "arrow-down-to-line",
                    className: "CrouchKey",
                    hidden: yT
                  }), rT && (0, fT.jsxs)(fT.Fragment, {
                    children: [(0, fT.jsx)(yw, {
                      id: "attack",
                      slot: "A",
                      icon: "swords",
                      hidden: yT
                    }), (0, fT.jsx)(yw, {
                      id: "use",
                      slot: "U",
                      icon: "hand-back-point-up",
                      hidden: yT
                    })]
                  }), (0, Nw.l)(rT).map((TT => (0, fT.jsx)(yw, {
                    id: Nw.f[TT],
                    slot: TT,
                    icon: Fw[TT].icon,
                    label: BT(Fw[TT].labelKey),
                    hidden: yT
                  }, TT))), (0, fT.jsx)(yw, {
                    id: "game",
                    slot: "G",
                    icon: "bolt",
                    hidden: yT
                  }), (0, fT.jsx)(yw, {
                    id: "zoom",
                    slot: "Z",
                    icon: "magnifying-glass-plus",
                    hidden: yT
                  }), (0, fT.jsx)(yw, {
                    id: "drop",
                    slot: "D",
                    icon: "hand-holding-box",
                    hidden: yT
                  })]
                })]
              })
            })]
          })
        }), (0, fT.jsxs)("div", {
          className: "TouchMovementWrapper",
          children: [(0, fT.jsx)("div", {
            className: "JoystickZone HudPreviewJoystickZone",
            children: (0, fT.jsxs)("div", {
              className: GT()("Joystick Resting HudPreviewJoystick", {
                Floating: !xT
              }),
              ...dw("joystick"),
              children: [(0, fT.jsx)("div", {
                className: "JoystickBase"
              }), (0, fT.jsx)("div", {
                className: "JoystickKnob"
              })]
            })
          }), wT.sprint && (0, fT.jsx)("div", {
            className: GT()("TouchSprintHit", ST("sprint"), {
              AtHome: !xT
            }),
            ...dw("sprint"),
            children: (0, fT.jsx)("div", {
              className: "TouchKey TouchSprintKey Lit",
              children: (0, fT.jsx)(iT.d, {
                name: "person-running"
              })
            })
          })]
        })]
      })
    }

    function Dw() {
      const [TT, wT] = (0, yT.useState)({}), NT = (0, yT.useCallback)((TT => {
        wT((wT => [...new Set([...Object.keys(wT), ...Object.keys(TT)])].every((NT => wT[NT] === TT[NT])) ? wT : TT))
      }), []);
      return [TT, NT]
    }
    const Mw = .05;

    function uw(TT) {
      var wT;
      let {
        selected: NT,
        layout: yT,
        actionButtons: rT,
        keyNames: xT,
        overlaps: YT,
        scaleCaps: oT,
        joystickFixed: hT,
        onScale: mT,
        onHidden: WT,
        onReset: BT,
        locked: FT,
        lockable: RT,
        onLocked: ST,
        extra: AT
      } = TT;
      const {
        t: DT
      } = (0, dT.G)(), MT = NT ? cT.h[NT] : null, uT = null !== NT && FT.has(NT), kT = NT ? (0, lT.G)(yT.hudElements, NT)[2] : 1, XT = null !== (wT = NT && oT[NT]) && void 0 !== wT ? wT : lT.k, UT = TT => {
        NT && mT(NT, Math.min(XT, Math.round(100 * (kT + .1 * TT)) / 100))
      };
      return (0, fT.jsxs)(fT.Fragment, {
        children: [(0, fT.jsxs)("div", {
          className: GT()("HudQuickName SmallTextBold", {
            Overlap: YT.length > 0
          }),
          children: [YT.length > 0 && (0, fT.jsx)(iT.d, {
            name: "triangle-exclamation"
          }), MT ? (0, cT.w)(MT.id, rT, DT, xT) : DT("hudLayout:fullScreenHint"), YT.length > 0 && (0, fT.jsx)("span", {
            className: "HudQuickOverlap",
            children: DT("hudLayout:overlapsShort", {
              names: (0, cT.u)(YT, rT, DT, xT)
            })
          })]
        }), MT && (0, fT.jsxs)("div", {
          className: "HudQuickSize",
          children: [(0, fT.jsx)(VT.W, {
            disabled: uT || kT <= lT.l,
            ariaLabel: DT("hudLayout:smaller"),
            onClick: () => {
              UT(-1)
            },
            children: (0, fT.jsx)(iT.d, {
              name: "minus"
            })
          }), (0, fT.jsx)("span", {
            className: "HudQuickSizeValue",
            children: `${Math.round(100*kT)}%`
          }), (0, fT.jsx)(VT.W, {
            disabled: uT || kT >= XT,
            ariaLabel: DT("hudLayout:larger"),
            onClick: () => {
              UT(1)
            },
            children: (0, fT.jsx)(iT.d, {
              name: "plus"
            })
          })]
        }), (MT || AT) && (0, fT.jsxs)("div", {
          className: "HudQuickActions",
          children: [MT && (0, fT.jsxs)(fT.Fragment, {
            children: [(0, fT.jsx)(qT, {
              id: MT.id,
              actionButtons: rT,
              keyNames: xT,
              locked: uT,
              lockable: RT(MT.id),
              onLocked: ST
            }), (0, fT.jsx)(jT, {
              id: MT.id,
              elements: yT.hudElements,
              actionButtons: rT,
              keyNames: xT,
              onHidden: WT
            }), (0, fT.jsx)(PT, {
              id: MT.id,
              elements: yT.hudElements,
              actionButtons: rT,
              keyNames: xT,
              locked: uT,
              onReset: BT
            }), nT(MT.id, hT) && (0, fT.jsx)(vT, {})]
          }), AT]
        })]
      })
    }
    var fw = NT(1332),
      kw = NT(6420),
      Xw = NT(6425);
    const Uw = "HudPreviewDoc",
      lw = {
        hotbar: "TouchHotbar",
        keysAbove: "TouchHotbarKeysAbove",
        hasShop: "TouchHotbarHasShop",
        hasBag: "TouchHotbarHasBag"
      },
      bw = new Set([Uw, ...Object.values(lw), ...Object.values(Xw.d)]),
      gw = new Set(lT.B.map(HT.B)),
      ew = new Set(HT.i),
      Lw = 'style, link[rel="stylesheet"]';

    function Ew(TT, wT, NT, dT) {
      const yT = new Map,
        rT = new Set,
        xT = new URL(TT.baseURI).origin,
        YT = wT => {
          var NT;
          if ("LINK" !== wT.nodeName) return !0;
          const dT = null === (NT = wT.getAttribute("href")) || void 0 === NT ? void 0 : NT.trim();
          if (!dT) return !1;
          try {
            return new URL(dT, TT.baseURI).origin === xT
          } catch {
            return !1
          }
        };
      let GT = null;
      const oT = () => {
          GT !== (0 === rT.size) && (GT = 0 === rT.size, null === dT || void 0 === dT || dT(GT))
        },
        VT = TT => {
          const wT = TT.cloneNode(!0);
          if ("LINK" === wT.tagName) {
            rT.add(wT);
            const TT = () => {
              rT.delete(wT), oT()
            };
            wT.addEventListener("load", TT), wT.addEventListener("error", TT), NT && wT.addEventListener("load", NT)
          }
          return wT
        },
        hT = () => {
          const dT = function(TT) {
              const wT = [...TT.body.children].filter((TT => TT.matches(Lw)));
              return [...TT.head.querySelectorAll(Lw), ...wT]
            }(TT).filter(YT),
            xT = new Set(dT);
          for (const [TT, wT] of yT) xT.has(TT) || (wT.remove(), yT.delete(TT), rT.delete(wT));
          let GT = null;
          for (let TT = dT.length - 1; TT >= 0; TT--) {
            const rT = dT[TT];
            let xT = yT.get(rT);
            xT ? "STYLE" === rT.tagName && xT.textContent !== rT.textContent && (xT.textContent = rT.textContent, null === NT || void 0 === NT || NT()) : (xT = VT(rT), yT.set(rT, xT), wT.head.insertBefore(xT, GT)), GT = xT
          }
          oT()
        };
      hT();
      const mT = new MutationObserver(hT);
      return mT.observe(TT.head, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), mT.observe(TT.body, {
        childList: !0
      }), () => {
        mT.disconnect()
      }
    }

    function iw(TT, wT, NT) {
      let {
        keysAbove: dT
      } = NT;
      const yT = [...TT.documentElement.classList].filter((TT => !bw.has(TT) && !ew.has(TT))),
        rT = [...wT.documentElement.classList].filter((TT => ew.has(TT))),
        xT = [Uw, lw.hotbar, lw.hasShop, lw.hasBag, ...Object.values(Xw.d)];
      dT && xT.push(lw.keysAbove), wT.documentElement.className = [...yT, ...xT, ...rT].join(" ")
    }
    const Kw = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"],
      jw = ["--ui-size"];

    function Pw(TT, wT, NT, dT, yT) {
      const rT = (0, lT.D)(NT, dT, "joystick"),
        xT = (0, HT.F)((0, HT.V)(NT, dT, yT), dT),
        YT = xT.classes.filter((TT => !gw.has(TT))),
        GT = wT.documentElement,
        oT = NT.hudLayouts[dT].hudSafe,
        VT = (0, HT.K)(oT, window.innerWidth, window.innerHeight, qw(), oT ? (0, HT.X)(wT) : 0);
      (0, HT.ab)({
        ...xT,
        classes: YT
      }, {
        vars: GT,
        safe: GT,
        classes: GT
      }), GT.style.setProperty("--preview-joystick-shift-left", `${VT[3]}px`), GT.style.setProperty("--preview-joystick-shift-bottom", `${VT[2]}px`), GT.style.setProperty("--preview-joystick-scale", String(rT[2])), (0, kw.i)(GT, wT, NT, dT);
      for (const hT of Kw) GT.style.setProperty(hT, TT.documentElement.style.getPropertyValue(hT) || "0px");
      for (const hT of jw) GT.style.setProperty(hT, TT.documentElement.style.getPropertyValue(hT))
    }

    function qw() {
      return (0, HT.R)(hT.b.get("notchSize"), window.innerWidth, window.innerHeight)
    }

    function zw(TT) {
      return (0, HT.u)(qw(), (0, HT.X)(TT))
    }

    function sw(TT, wT, NT) {
      const dT = TT.documentElement.style,
        yT = (0, HT.N)(wT),
        rT = dT.getPropertyValue(yT);
      try {
        return NT((TT => {
          dT.setProperty(yT, String(TT))
        }))
      } finally {
        "" === rT ? dT.removeProperty(yT) : dT.setProperty(yT, rT)
      }
    }

    function aw(TT, wT) {
      const [NT, dT] = sw(TT, "hotbar", (wT => {
        const NT = NT => {
          var dT, yT;
          return wT((0, HT.y)(NT, (0, HT.$)())), null !== (dT = null === (yT = TT.querySelector(".HotBarGameItemsContainer")) || void 0 === yT ? void 0 : yT.getBoundingClientRect().width) && void 0 !== dT ? dT : 0
        };
        return [NT(1), NT(lT.k)]
      }));
      return NT <= 0 ? lT.k : Math.min(lT.k, Math.max(1, Math.floor(dT / NT / wT + 1e-6) * wT))
    }
    const pw = 3,
      nw = .5,
      vw = TT => TT.right - TT.left;
    const Jw = (TT, wT) => Math.abs((0, IT.e)(TT).x - (0, IT.e)(wT).x) + Math.abs((0, IT.e)(TT).y - (0, IT.e)(wT).y) + Math.abs(vw(TT) - vw(wT));

    function Ow(TT, wT, NT, dT, yT) {
      let {
        canKeep: rT = () => !0,
        passes: xT = pw,
        before: YT
      } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
      const GT = wT.hudLayouts[NT].hudLocked.filter(rT);
      if (0 === GT.length) return wT;
      const oT = [...cT.d].filter((dT => !GT.includes(dT) && (0, lT.D)(TT, NT, dT).join() === (0, lT.D)(wT, NT, dT).join())),
        VT = TT => {
          const wT = (0, IT.F)(oT.flatMap((wT => TT[wT] ? [TT[wT]] : [])));
          return {
            ...TT,
            cluster: null !== wT && void 0 !== wT ? wT : void 0
          }
        };
      let hT = null;
      const mT = TT => {
          hT = TT;
          const wT = yT(TT);
          return wT && {
            ...wT,
            boxes: VT(wT.boxes)
          }
        },
        WT = YT ? {
          ...YT,
          boxes: VT(YT.boxes)
        } : mT(TT),
        BT = WT && mT(wT);
      if (!WT || !BT) return wT;
      const FT = WT.boxes;
      let RT = BT.boxes;
      const ST = WT.keysAbove !== BT.keysAbove,
        AT = ST || Boolean(WT.shopAlone) !== Boolean(BT.shopAlone),
        DT = new Set(GT.filter((TT => !(0, cT.x)(TT) || !("bag" === TT ? ST : AT))));
      let MT = wT;
      for (let kT = 0; kT < xT && DT.size > 0; kT++) {
        var uT, fT;
        const TT = new Map;
        for (const wT of DT) {
          const yT = FT[wT],
            rT = RT[wT],
            xT = yT && rT ? Cw((0, lT.D)(MT, NT, wT), yT, rT, dT) : null;
          xT ? TT.set(wT, xT) : DT.delete(wT)
        }
        if (0 === TT.size) break;
        let yT = MT;
        for (const [wT, dT] of TT) yT = (0, lT.rb)(yT, NT, wT, dT);
        const rT = null === (uT = mT(yT)) || void 0 === uT ? void 0 : uT.boxes;
        if (!rT) return wT;
        let xT = MT;
        for (const [wT, dT] of TT) {
          const TT = rT[wT];
          TT && Jw(FT[wT], TT) < Jw(FT[wT], RT[wT]) - nw ? xT = (0, lT.rb)(xT, NT, wT, dT) : DT.delete(wT)
        }
        if (xT === MT) break;
        const YT = [...TT.keys()].every((TT => DT.has(TT)));
        MT = YT ? yT : xT;
        const GT = YT ? rT : null === (fT = mT(MT)) || void 0 === fT ? void 0 : fT.boxes;
        if (!GT) return wT;
        RT = GT
      }
      return hT !== MT && yT(MT), MT
    }

    function Cw(TT, wT, NT, dT) {
      let [yT, rT, xT] = TT;
      const YT = {};
      vw(NT) > 0 && Math.abs(vw(wT) - vw(NT)) > nw && (YT.scale = Math.max(lT.l, Math.min(lT.k, xT * vw(wT) / vw(NT))));
      const GT = (0, IT.e)(wT).x - (0, IT.e)(NT).x,
        oT = (0, IT.e)(wT).y - (0, IT.e)(NT).y;
      return (Math.abs(GT) > nw || Math.abs(oT) > nw) && (YT.dx = yT + GT / dT.width, YT.dy = rT + oT / dT.height), void 0 === YT.scale && void 0 === YT.dx ? null : YT
    }
    let Zw = 0;

    function Iw() {
      return Zw > 0
    }
    const tw = TT => 0 === TT.dx && 0 === TT.dy,
      Qw = .001,
      Hw = TT => Math.abs(TT.dx) >= 5e-4 || Math.abs(TT.dy) >= 5e-4 ? TT : {
        dx: TT.dx,
        dy: TT.dy < 0 ? -.001 : Qw
      };

    function TN(TT) {
      let {
        preview: wT,
        stageRef: NT,
        ringRef: dT,
        centreLineRef: rT,
        snapCentre: xT,
        ready: YT,
        measure: GT,
        k: oT,
        viewport: VT,
        boxes: hT,
        pieces: mT,
        selected: WT,
        insets: BT,
        layout: FT,
        canMove: RT,
        onSelect: ST,
        onMove: AT
      } = TT;
      const DT = (0, yT.useRef)(null),
        MT = (0, yT.useCallback)((() => null !== DT.current), []),
        uT = (TT, wT) => {
          if (!wT) return null;
          const NT = (0, IT.e)(TT.origin),
            dT = (0, IT.e)(wT),
            yT = (TT.to.dx - TT.from.dx) * VT.width,
            rT = (TT.to.dy - TT.from.dy) * VT.height,
            xT = wT.right - wT.left,
            YT = wT.bottom - wT.top;
          return {
            skew: {
              x: dT.x - NT.x - yT,
              y: dT.y - NT.y - rT
            },
            box: {
              left: NT.x - xT / 2,
              top: NT.y - YT / 2,
              right: NT.x + xT / 2,
              bottom: NT.y + YT / 2
            }
          }
        },
        fT = (TT, NT) => {
          var yT;
          const xT = DT.current;
          if (!xT || xT.pointerId !== TT.pointerId) return;
          DT.current = null, null === (yT = rT.current) || void 0 === yT || yT.classList.remove("Shown", "Snapped");
          const YT = dT.current;
          if (YT && null !== xT.ringStyle && YT.setAttribute("style", xT.ringStyle), NT && xT.moved) {
            const TT = tw(xT.to) ? null : GT(xT.id),
              wT = TT ? (0, IT.C)(TT, (0, IT.B)(VT.width, VT.height, BT)) : {
                x: 0,
                y: 0
              },
              NT = {
                dx: xT.to.dx + wT.x / VT.width,
                dy: xT.to.dy + wT.y / VT.height
              },
              dT = tw(xT.to) ? NT : Hw(NT);
            AT(xT.id, dT.dx, dT.dy)
          } else wT(xT.id, null), NT && xT.tapPick && ST(xT.tapPick)
        };
      return {
        busy: MT,
        handlers: {
          onPointerDown: TT => {
            var wT;
            if (!YT || DT.current || !TT.target.closest(".HudPreviewHandle")) return;
            const dT = NT.current.getBoundingClientRect(),
              yT = {
                x: (TT.clientX - dT.left) / oT,
                y: (TT.clientY - dT.top) / oT
              },
              rT = (0, IT.y)(yT, mT, 40 / oT),
              xT = null !== WT ? cT.o.get(WT) : void 0,
              GT = void 0 !== xT && null !== (0, IT.y)(yT, mT.filter((TT => {
                let {
                  id: wT
                } = TT;
                return xT.has(wT)
              })), 40 / oT),
              VT = "menu" === WT && void 0 !== hT.menu && (0, IT.g)(hT.menu, yT) && ("menu" === rT || null !== rT && (0, QT.B)(rT, FT.hudElements[rT])),
              BT = GT ? WT : VT ? "menu" : null,
              AT = null !== BT,
              MT = null !== BT && void 0 !== BT ? BT : rT;
            if (!MT) return;
            if (function(TT) {
                Zw++;
                const wT = NT => {
                  NT.pointerId === TT && (Zw = Math.max(0, Zw - 1), window.removeEventListener("pointerup", wT, !0), window.removeEventListener("pointercancel", wT, !0))
                };
                window.addEventListener("pointerup", wT, !0), window.addEventListener("pointercancel", wT, !0)
              }(TT.pointerId), !RT(MT)) return void ST(AT && rT ? rT : MT);
            ST(MT);
            const [uT, fT] = null !== (wT = FT.hudElements[MT]) && void 0 !== wT ? wT : [0, 0], kT = {
              dx: uT,
              dy: fT
            }, XT = {
              skew: {
                x: 0,
                y: 0
              },
              box: hT[MT]
            };
            DT.current = {
              id: MT,
              pointerId: TT.pointerId,
              startX: TT.clientX,
              startY: TT.clientY,
              origin: hT[MT],
              from: kT,
              to: kT,
              moved: !1,
              home: tw(kT) ? {
                centre: (0, IT.e)(hT[MT]),
                anchor: XT
              } : null,
              away: tw(kT) ? null : XT,
              anchor: XT,
              ringStyle: null,
              tapPick: AT ? rT : null
            }, TT.currentTarget.setPointerCapture(TT.pointerId)
          },
          onPointerMove: TT => {
            const NT = DT.current;
            if (!NT || NT.pointerId !== TT.pointerId) return;
            const yT = TT.clientX - NT.startX,
              YT = TT.clientY - NT.startY;
            if (!NT.moved && Math.hypot(yT, YT) < 5) return;
            const hT = !NT.moved;
            var mT, WT;
            (NT.moved = !0, hT) && (NT.ringStyle = null !== (mT = null === (WT = dT.current) || void 0 === WT ? void 0 : WT.getAttribute("style")) && void 0 !== mT ? mT : null);
            const FT = (0, IT.B)(VT.width, VT.height, BT);
            if (!NT.home) {
              var RT;
              NT.to = {
                dx: 0,
                dy: 0
              }, wT(NT.id, NT.to);
              const TT = GT(NT.id),
                dT = null !== (RT = uT(NT, TT)) && void 0 !== RT ? RT : {
                  skew: {
                    x: 0,
                    y: 0
                  },
                  box: NT.origin
                },
                yT = (0, IT.e)(NT.origin);
              NT.home = {
                centre: TT ? (0, IT.e)(TT) : {
                  x: yT.x - NT.from.dx * VT.width,
                  y: yT.y - NT.from.dy * VT.height
                },
                anchor: dT
              }
            }
            const ST = NT.home;
            let AT = !1;
            const MT = TT => {
                AT = !1;
                let dT = (0, IT.n)(TT.box, yT / oT, YT / oT, FT);
                const rT = VT.width / 2;
                if (xT && Math.abs((0, IT.e)(NT.origin).x + dT.x - rT) <= 8 / oT) {
                  const wT = rT - (0, IT.e)(NT.origin).x,
                    yT = (0, IT.n)(TT.box, wT, dT.y, FT);
                  AT = Math.abs(yT.x - wT) < .01, AT && (dT = yT)
                }
                const GT = (0, IT.u)(NT.from, dT.x - TT.skew.x, dT.y - TT.skew.y, VT.width, VT.height);
                NT.to = Hw(GT), NT.anchor = TT, wT(NT.id, NT.to)
              },
              fT = (0, IT.n)(ST.anchor.box, yT / oT, YT / oT, FT),
              kT = rT.current,
              XT = (0, IT.e)(NT.origin),
              UT = ((0, lT.T)(NT.id) ? 20 : 6) / oT;
            if (Math.abs(XT.x + fT.x - ST.centre.x) <= UT && Math.abs(XT.y + fT.y - ST.centre.y) <= UT) NT.to = {
              dx: 0,
              dy: 0
            }, NT.anchor = ST.anchor, AT = xT && Math.abs(ST.centre.x - VT.width / 2) < 1, wT(NT.id, NT.to);
            else if (NT.away) MT(NT.away);
            else {
              var bT;
              MT(ST.anchor), NT.away = null !== (bT = uT(NT, GT(NT.id))) && void 0 !== bT ? bT : ST.anchor, MT(NT.away)
            }
            null === kT || void 0 === kT || kT.classList.add("Shown"), null === kT || void 0 === kT || kT.classList.toggle("Snapped", AT), (TT => {
              const wT = dT.current;
              if (wT) {
                const {
                  skew: NT,
                  box: dT
                } = TT.anchor;
                wT.style.left = dT.left * oT + "px", wT.style.top = dT.top * oT + "px", wT.style.width = (dT.right - dT.left) * oT + "px", wT.style.height = (dT.bottom - dT.top) * oT + "px", wT.style.translate = `${((TT.to.dx-TT.from.dx)*VT.width+NT.x)*oT}px ${((TT.to.dy-TT.from.dy)*VT.height+NT.y)*oT}px`
              }
            })(NT)
          },
          onPointerUp: TT => {
            fT(TT, !0)
          },
          onPointerCancel: TT => {
            fT(TT, !1)
          }
        }
      }
    }
    var wN = NT(11631),
      NN = NT(11666),
      dN = NT(11669);
    const yN = "<!DOCTYPE html><html><head></head><body></body></html>";

    function rN(TT, wT) {
      return Object.keys(TT).filter((TT => TT !== wT)).map((wT => TT[wT]))
    }

    function xN(TT) {
      return TT.map((TT => {
        let {
          id: wT,
          box: NT
        } = TT;
        return `${wT}:${NT.left},${NT.top},${NT.right},${NT.bottom}`
      })).join(";")
    }

    function YN(TT) {
      const wT = [],
        NT = wT => (0, lT.T)(wT) && !TT.documentElement.classList.contains((0, HT.I)(wT));
      for (const YT of TT.querySelectorAll(`[${cT.e}]`)) {
        if (YT.matches(".TouchInventoryKey.Hidden")) continue;
        const TT = NT(YT.getAttribute(cT.e)) ? YT.querySelector(".ScaleOnHover") : null,
          dT = (null !== TT && void 0 !== TT ? TT : YT).getBoundingClientRect();
        (dT.width > 0 || dT.height > 0) && wT.push({
          id: YT.getAttribute(cT.e),
          box: (0, IT.j)(dT)
        })
      }
      const dT = TT => (0, IT.F)(wT.filter((wT => {
          let {
            id: NT
          } = wT;
          return TT(NT)
        })).map((TT => {
          let {
            box: wT
          } = TT;
          return wT
        }))),
        yT = {};
      for (const YT of new Set(wT.map((TT => TT.id)))) yT[YT] = dT((TT => TT === YT));
      for (const [YT, GT] of cT.o) {
        const TT = dT((TT => GT.has(TT)));
        TT && (yT[YT] = TT)
      }
      const rT = TT.querySelector(".TouchInventoryKeys"),
        xT = rT ? (0, IT.j)(rT.getBoundingClientRect()) : null;
      return {
        boxes: yT,
        pieces: wT,
        pairHome: xT
      }
    }

    function GN(TT, wT, NT) {
      const dT = wT.right - wT.left,
        yT = wT.bottom - wT.top;
      return sw(TT, "cluster", (wT => {
        const rT = NT => {
            wT(NT);
            const dT = [...TT.querySelectorAll(`[${cT.e}]:not(.HudPreviewGhost)`)].filter((TT => cT.d.has(TT.getAttribute(cT.e)))).map((TT => (0, IT.j)(TT.getBoundingClientRect()))),
              yT = (0, IT.F)(dT);
            return yT ? {
              w: yT.right - yT.left,
              h: yT.bottom - yT.top
            } : null
          },
          xT = TT => !TT || TT.w <= dT && TT.h <= yT,
          YT = rT(1),
          GT = rT(lT.k);
        if (!YT || xT(GT)) return lT.k;
        const oT = (TT, wT, NT) => wT > TT ? 1 + (NT - TT) * (lT.k - 1) / (wT - TT) : lT.k;
        let VT = Math.floor(Math.min(lT.k, oT(YT.w, GT.w, dT), oT(YT.h, GT.h, yT)) / NT + 1e-6) * NT;
        for (; VT > 1 && !xT(rT(VT));) VT = Math.round(100 * (VT - NT)) / 100;
        return Math.max(1, VT)
      }))
    }

    function oN(TT) {
      iw(document, TT, {
        keysAbove: !1
      });
      const wT = parseFloat(getComputedStyle(TT.documentElement).getPropertyValue("--touch-hotbar-ends-spare")),
        NT = Number.isFinite(wT) && wT < 0;
      return iw(document, TT, {
        keysAbove: NT
      }), (0, NN.e)(TT, {
        inGame: !1
      }), NT
    }

    function VN(TT) {
      const wT = TT.querySelector(".TouchInventoryKey.ShopKey");
      return null !== wT && "1" === getComputedStyle(wT).getPropertyValue("--touch-shop-above").trim()
    }

    function hN(TT, wT) {
      let {
        layout: NT,
        orientation: dT,
        viewport: rT,
        replicaKey: xT,
        joystickFixed: YT,
        busy: GT
      } = wT;
      const [oT, VT] = (0, yT.useState)(null), [hT, mT] = (0, yT.useState)({
        boxes: {},
        pieces: []
      }), [WT, BT] = (0, yT.useState)({
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }), [FT, RT] = (0, yT.useState)(!1), [ST, AT] = (0, yT.useState)(!1), [DT, MT] = (0, yT.useState)(!1), uT = (0, yT.useCallback)((TT => {
        AT(TT), TT && MT(!0)
      }), []), fT = NT.hudLayouts[dT].hudSafe;
      (0, yT.useLayoutEffect)((() => function(TT, wT) {
        const NT = TT.contentDocument;
        try {
          NT.open(), NT.write(yN), NT.close()
        } catch {
          const NT = () => {
            const dT = TT.contentDocument;
            "about:srcdoc" === (null === dT || void 0 === dT ? void 0 : dT.URL) && "complete" === dT.readyState && (TT.removeEventListener("load", NT), wT(dT))
          };
          return TT.addEventListener("load", NT), TT.srcdoc = yN, () => {
            TT.removeEventListener("load", NT)
          }
        }
        return wT(NT), () => {}
      }(TT.current, VT)), [TT]);
      const kT = (0, yT.useCallback)((() => {
          oT && ((0, QT.E)(oT), mT(YN(oT)), BT(function(TT, wT) {
            const NT = zw(TT),
              [dT, yT, rT, xT] = wT ? (0, HT.w)(wT, window.innerWidth, window.innerHeight, NT) : NT;
            return {
              top: dT,
              right: yT,
              bottom: rT,
              left: xT
            }
          }(oT, fT)))
        }), [oT, fT]),
        XT = (0, yT.useCallback)((() => {
          oT && RT(oN(oT))
        }), [oT]),
        UT = (0, yT.useRef)((() => {}));
      return UT.current = () => {
        XT(), GT() || kT()
      }, (0, yT.useLayoutEffect)((() => {
        if (oT) return Ew(document, oT, (() => {
          UT.current()
        }), uT)
      }), [oT, uT]), (0, yT.useLayoutEffect)(XT, [XT, rT]), (0, yT.useLayoutEffect)((() => {
        oT && (iw(document, oT, {
          keysAbove: FT
        }), Pw(document, oT, NT, dT, YT), XT(), kT())
      }), [oT, NT, dT, FT, xT, YT, rT, kT, XT]), (0, yT.useEffect)((() => {
        var TT;
        if (!oT) return;
        const wT = new ResizeObserver((() => {
          GT() || kT()
        }));
        for (const NT of oT.querySelectorAll(`[${cT.e}]`)) wT.observe(NT);
        return null === (TT = oT.fonts) || void 0 === TT || TT.ready.then(kT), () => {
          wT.disconnect()
        }
      }), [oT, kT, GT, xT]), {
        doc: oT,
        boxes: hT.boxes,
        pieces: hT.pieces,
        insets: WT,
        keysAbove: FT,
        ready: ST,
        settled: DT
      }
    }
    const mN = ["Above", "Below", "Left", "Right"];

    function WN(TT, wT, NT, dT, yT) {
      const rT = NT[TT],
        xT = (rT.left + rT.right) / 2,
        YT = (rT.top + rT.bottom) / 2,
        GT = (7.5 * wT.length + 14) / dT,
        oT = 18 / dT,
        VT = {
          Above: {
            left: xT - GT / 2,
            top: rT.top - oT,
            right: xT + GT / 2,
            bottom: rT.top
          },
          Below: {
            left: xT - GT / 2,
            top: rT.bottom,
            right: xT + GT / 2,
            bottom: rT.bottom + oT
          },
          Left: {
            left: rT.left - GT,
            top: YT - oT / 2,
            right: rT.left,
            bottom: YT + oT / 2
          },
          Right: {
            left: rT.right,
            top: YT - oT / 2,
            right: rT.right + GT,
            bottom: YT + oT / 2
          }
        },
        hT = rN(NT, TT),
        mT = {
          left: 0,
          top: 0,
          right: yT.width,
          bottom: yT.height
        };
      return mN[(0, IT.r)(mN.map((TT => VT[TT])), hT, {
        bounds: mT
      })]
    }

    function BN() {
      const [TT, wT] = (0, CT.e)();
      return (0, yT.useMemo)((() => ({
        width: TT,
        height: wT
      })), [TT, wT])
    }

    function FN(TT) {
      var wT;
      const {
        layout: NT,
        orientation: rT,
        selected: xT,
        onSelect: YT,
        onMove: oT,
        canMove: VT,
        actionButtons: hT,
        joystickFixed: mT,
        presence: WT,
        keyNames: BT,
        maxHeight: RT,
        fill: ST = !1,
        apiRef: AT
      } = TT, {
        t: DT
      } = (0, dT.G)(), MT = BN(), uT = (null !== (wT = (0, FT.g)("maxAuraLevel")) && void 0 !== wT ? wT : 0) > 0, kT = NT.hudLayouts[rT], XT = (0, yT.useRef)(null), UT = (0, yT.useRef)(null), bT = (0, yT.useRef)(null), gT = (0, yT.useRef)(null), eT = (0, yT.useRef)(null), LT = (0, yT.useRef)(null), ET = (0, ZT.d)(XT).width, KT = ST ? 1 : ET > 0 ? (0, IT.A)(ET, MT.width, MT.height, RT) : 0, jT = (0, yT.useRef)((() => !1)), PT = (0, yT.useCallback)((() => jT.current()), []), qT = `${hT}:${mT}:${uT}`, {
        doc: zT,
        boxes: sT,
        pieces: aT,
        insets: pT,
        keysAbove: nT,
        ready: vT,
        settled: OT
      } = hN(bT, {
        layout: NT,
        orientation: rT,
        viewport: MT,
        replicaKey: qT,
        joystickFixed: mT,
        busy: PT
      }), CT = (0, yT.useCallback)((function(TT) {
        zT && function(TT, wT, NT, dT, yT) {
          Pw(document, TT, wT, NT, dT), "shop" === yT ? oN(TT) : ("bag" !== yT && "inventory" !== yT && "hotbar" !== yT || (0, wN.c)(TT), (0, dN.d)(TT))
        }(zT, TT, rT, mT, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
      }), [zT, rT, mT]), Tw = (0, yT.useCallback)((TT => {
        if (!zT || !OT) return null;
        CT(TT);
        const wT = oN(zT),
          NT = function(TT, wT) {
            let {
              boxes: NT,
              pieces: dT,
              pairHome: yT
            } = TT;
            const rT = dT.find((TT => cT.l.has(TT.id)));
            if (!rT || !yT) return NT;
            const xT = (0, IT.e)(yT),
              YT = wT(rT.id),
              GT = vw(rT.box) / YT / 2,
              oT = (rT.box.bottom - rT.box.top) / YT / 2;
            return {
              ...NT,
              inventory: {
                left: xT.x - GT,
                top: xT.y - oT,
                right: xT.x + GT,
                bottom: xT.y + oT
              }
            }
          }(YN(zT), (wT => (0, lT.D)(TT, rT, wT)[2]));
        return {
          boxes: NT,
          keysAbove: wT,
          shopAlone: VN(zT)
        }
      }), [zT, OT, CT, rT]), ww = (0, yT.useRef)(null), Nw = (0, yT.useRef)(null), dw = (0, yT.useRef)(NT);
      dw.current = NT;
      const yw = (0, yT.useCallback)((() => {
        null !== ww.current && (cancelAnimationFrame(ww.current), ww.current = null)
      }), []);
      (0, yT.useEffect)((() => yw), [NT, yw]);
      const rw = (0, yT.useRef)(-1 / 0),
        {
          lockable: xw
        } = TT,
        Yw = (0, yT.useCallback)((function(TT) {
          let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (CT(TT, wT), rw.current = performance.now(), !OT || 0 === NT.hudLayouts[rT].hudLocked.length) return;
          const dT = NT;
          yw(), ww.current = requestAnimationFrame((() => {
            var NT;
            if (ww.current = null, dw.current !== dT) return;
            const yT = (null === (NT = Nw.current) || void 0 === NT ? void 0 : NT.from) === dT ? Nw.current.measured : Tw(dT);
            yT && (Nw.current = {
              from: dT,
              measured: yT
            }), CT(yT ? Ow(dT, TT, rT, MT, Tw, {
              canKeep: xw,
              passes: 1,
              before: yT
            }) : TT, wT)
          }))
        }), [CT, OT, NT, rT, MT, Tw, xw, yw]),
        Gw = TN({
          preview: (TT, wT) => {
            wT ? Yw((0, lT.rb)(NT, rT, TT, wT), TT) : (yw(), CT(NT, TT))
          },
          stageRef: UT,
          ringRef: gT,
          centreLineRef: eT,
          snapCentre: NT.hudSnapCentre,
          ready: OT,
          measure: TT => {
            const wT = zT && vT ? YN(zT).boxes[TT] : void 0;
            return wT && (0, IT.k)(wT, MT.width, MT.height) ? wT : null
          },
          k: KT,
          viewport: MT,
          boxes: sT,
          pieces: aT,
          selected: xT,
          insets: pT,
          layout: kT,
          canMove: VT,
          onSelect: YT,
          onMove: (TT, wT, NT) => {
            yw(), oT(TT, wT, NT)
          }
        });
      (0, yT.useLayoutEffect)((() => {
        jT.current = Gw.busy
      }), [Gw.busy]);
      const ow = (0, yT.useRef)([]),
        Vw = (0, yT.useRef)(kT.hudElements);
      (0, yT.useEffect)((() => {
        for (const yT of Object.keys(kT.hudElements)) {
          var TT, wT, NT, dT;
          (null !== (TT = null === (wT = kT.hudElements[yT]) || void 0 === wT ? void 0 : wT[2]) && void 0 !== TT ? TT : 1) > (null !== (NT = null === (dT = Vw.current[yT]) || void 0 === dT ? void 0 : dT[2]) && void 0 !== NT ? NT : 1) && VT(yT) && !(0, QT.B)(yT, kT.hudElements[yT]) && ow.current.push(...(0, cT.A)(yT, nT, VT))
        }
        Vw.current = kT.hudElements
      }), [kT.hudElements, VT, nT]), (0, yT.useEffect)((() => {
        if (!vT) return;
        const TT = (0, IT.B)(MT.width, MT.height, pT);
        for (const NT of (0, cT.y)(ow.current.splice(0), sT, TT, VT)) {
          const dT = sT[NT];
          if (!dT || Gw.busy() || !(0, IT.k)(dT, MT.width, MT.height)) continue;
          const yT = (0, IT.C)(dT, TT);
          if (0 !== yT.x || 0 !== yT.y) {
            var wT;
            const [TT, dT] = null !== (wT = kT.hudElements[NT]) && void 0 !== wT ? wT : [0, 0];
            oT(NT, TT + yT.x / MT.width, dT + yT.y / MT.height)
          }
        }
      }), [sT, vT]), (0, yT.useImperativeHandle)(AT, (() => ({
        setScale: (TT, wT) => {
          Yw((0, lT.rb)(NT, rT, TT, {
            scale: wT
          }))
        },
        setKeyStyle: TT => {
          CT({
            ...NT,
            ...TT
          })
        },
        keepLocks: (TT, wT) => (yw(), Ow(TT, wT, rT, MT, Tw, {
          canKeep: xw
        })),
        setSafe: TT => {
          const wT = (0, HT.w)(TT, MT.width, MT.height, zw(null !== zT && void 0 !== zT ? zT : document));
          Yw((0, lT.ub)(NT, rT, TT)), LT.current && (LT.current.style.inset = wT.map((TT => TT * KT + "px")).join(" "))
        }
      })), [CT, Yw, Tw, yw, xw, zT, NT, rT, MT, KT]);
      const hw = (0, lT.t)(kT.hudElements),
        mw = xT ? sT[xT] : void 0,
        Ww = xT ? (0, cT.w)(xT, hT, DT, BT) : "",
        Bw = (0, fw.k)(MT.width, MT.height),
        Fw = xT ? (0, tT.i)(xT, aT, kT, Bw) : [],
        Rw = new Set((0, QT.x)(kT.hudElements)),
        Sw = (0, QT.K)(kT, (0, QT.J)(WT.rowIcons)).state,
        Dw = Fw.join(),
        uw = (0, yT.useRef)(TT.onReady);
      uw.current = TT.onReady, (0, yT.useEffect)((() => {
        var TT;
        null === (TT = uw.current) || void 0 === TT || TT.call(uw, OT)
      }), [OT]);
      const kw = (0, yT.useRef)(TT.onMeasured);
      (0, yT.useLayoutEffect)((() => {
        kw.current = TT.onMeasured
      }));
      const Xw = (0, yT.useRef)({
          layout: null,
          input: "",
          caps: {}
        }),
        Uw = [xN(aT), MT.width, MT.height, pT.top, pT.right, pT.bottom, pT.left, vT, qT].join("|");
      (0, yT.useEffect)((() => {
        const TT = Dw ? Dw.split(",") : [],
          wT = () => {
            var wT;
            null === (wT = kw.current) || void 0 === wT || wT.call(kw, sT, TT, Xw.current.caps)
          };
        let NT;
        const dT = () => {
          const TT = dw.current;
          if (!zT || TT === Xw.current.layout && Uw === Xw.current.input) return !1;
          const yT = rw.current + 250 - performance.now();
          return TT === Xw.current.layout && (yT > 0 || PT()) ? (NT = setTimeout((() => {
            dT() && wT()
          }), Math.max(yT, 62.5)), !1) : (Xw.current = {
            layout: TT,
            input: Uw,
            caps: {
              hotbar: aw(zT, Mw),
              cluster: GN(zT, (0, IT.B)(MT.width, MT.height, pT), Mw)
            }
          }, !0)
        };
        return dT(), wT(), () => {
          clearTimeout(NT)
        }
      }), [sT, Dw, zT, MT, pT, Uw, PT]);
      const lw = TT => ({
        left: TT.left * KT,
        top: TT.top * KT,
        width: (TT.right - TT.left) * KT,
        height: (TT.bottom - TT.top) * KT
      });
      return (0, fT.jsx)("div", {
        ref: XT,
        className: GT()("HudPreviewBox", {
          Fill: ST
        }),
        style: {
          height: MT.height * KT
        },
        children: (0, fT.jsxs)("div", {
          ref: UT,
          className: "HudPreviewStage",
          style: {
            width: MT.width * KT,
            height: MT.height * KT
          },
          children: [(0, fT.jsx)("iframe", {
            ref: bT,
            className: "HudPreviewFrame",
            title: DT("hudLayout:preview"),
            "aria-hidden": !0,
            tabIndex: -1,
            style: {
              width: MT.width,
              height: MT.height,
              transform: `scale(${KT})`
            }
          }), zT && (0, JT.createPortal)((0, fT.jsx)(Aw, {
            presence: WT,
            portraitPhone: Bw,
            hidden: hw,
            actionButtons: hT,
            joystickFixed: mT,
            keysAbove: nT,
            auraBar: uT,
            trayState: Sw,
            moved: Rw
          }), zT.body), (0, fT.jsxs)("div", {
            className: "HudPreviewOverlay",
            ...Gw.handlers,
            children: [(0, fT.jsx)("div", {
              ref: LT,
              className: "HudPreviewSafeZone",
              style: {
                top: pT.top * KT,
                right: pT.right * KT,
                bottom: pT.bottom * KT,
                left: pT.left * KT
              }
            }), aT.map(((TT, wT) => {
              let {
                id: NT,
                box: dT
              } = TT;
              return (0, fT.jsx)("div", {
                className: "HudPreviewHandle",
                style: lw((0, IT.p)(dT, 40 / KT))
              }, `${NT}:${wT}`)
            })), kT.hudLocked.map((TT => {
              const wT = sT[TT];
              return wT && (0, fT.jsx)("span", {
                className: "HudPreviewLockBadge",
                style: {
                  left: wT.right * KT,
                  top: wT.top * KT
                },
                children: (0, fT.jsx)(iT.d, {
                  name: "lock"
                })
              }, TT)
            })), (0, fT.jsx)("div", {
              ref: eT,
              className: "HudPreviewCentreLine",
              style: {
                left: MT.width / 2 * KT
              }
            }), xT && mw && (0, fT.jsx)("div", {
              ref: gT,
              className: GT()("HudPreviewRing", {
                Fixed: !VT(xT),
                Overlap: Fw.length > 0
              }),
              style: lw(mw),
              children: (0, fT.jsx)("span", {
                className: GT()("HudPreviewRingLabel", WN(xT, Ww, sT, KT, MT)),
                children: Ww
              })
            })]
          })]
        })
      })
    }
    var RN = NT(5338);
    const SN = "hudFullScreen";

    function AN(TT) {
      let {
        onScale: wT,
        onHidden: NT,
        onReset: rT,
        locked: xT,
        lockable: YT,
        onLocked: GT,
        onClose: hT,
        ...mT
      } = TT;
      const {
        t: WT
      } = (0, dT.G)(), BT = (0, yT.useRef)(null);
      (0, OT.m)("popup", BT, hT),
      function(TT) {
        const wT = (0, yT.useRef)(TT);
        wT.current = TT, (0, yT.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [SN]: !0
          }, "");
          let TT = !1;
          const NT = () => {
            TT = !0, wT.current()
          };
          return window.addEventListener("popstate", NT), () => {
            var wT;
            window.removeEventListener("popstate", NT), !TT && null !== (wT = window.history.state) && void 0 !== wT && wT[SN] && window.history.back()
          }
        }), [])
      }(hT), (0, yT.useEffect)((() => {
        function TT(TT) {
          "Escape" === TT.key && (TT.stopPropagation(), hT())
        }
        return window.addEventListener("keydown", TT, !0), () => {
          window.removeEventListener("keydown", TT, !0)
        }
      }), [hT]);
      const {
        selected: FT
      } = mT, RT = (0, yT.useRef)(null), ST = (0, yT.useRef)(null), [AT, DT] = (0, yT.useState)(!1);
      (0, RN.d)(ST, !AT);
      const [MT, uT] = (0, yT.useState)(null), [kT, XT] = (0, yT.useState)([]), [UT, lT] = Dw(), bT = (0, yT.useRef)(mT.selected);
      bT.current = mT.selected;
      const gT = (0, yT.useRef)({}),
        eT = (0, yT.useCallback)((() => {
          const TT = RT.current;
          TT && uT(function(TT, wT, NT) {
            var dT;
            const {
              innerWidth: yT,
              innerHeight: rT
            } = window, xT = TT.offsetWidth, YT = TT.offsetHeight, GT = Math.max(qw()[0], 6), oT = [];
            for (const mT of [GT, .2 * rT, .5 * rT - YT / 2, .33 * rT])
              for (const TT of [.5, .3, .7]) oT.push({
                left: Math.max(0, Math.min(yT - xT - 6, Math.max(6, yT * TT - xT / 2))),
                top: mT
              });
            const VT = oT.map((TT => ({
                left: TT.left - 6,
                top: TT.top - 6,
                right: TT.left + xT + 6,
                bottom: TT.top + YT + 6
              }))),
              hT = rN(wT, NT);
            return oT[(0, IT.r)(VT, hT, {
              avoid: NT && null !== (dT = wT[NT]) && void 0 !== dT ? dT : null
            })]
          }(TT, gT.current, bT.current))
        }), []),
        LT = (0, yT.useCallback)(((TT, wT, NT) => {
          XT(wT), lT(NT), gT.current = TT, eT()
        }), [eT, lT]);
      return (0, yT.useLayoutEffect)(eT, [mT.selected, eT]), (0, JT.createPortal)((0, fT.jsxs)("div", {
        ref: BT,
        className: "HudFullScreenEditor",
        children: [(0, fT.jsx)(FN, {
          ...mT,
          maxHeight: window.innerHeight,
          fill: !0,
          onMeasured: LT,
          onReady: DT,
          lockable: YT
        }), (0, fT.jsxs)(oT.d, {
          level: 2,
          surface: "hud",
          ref: RT,
          className: "HudFullScreenToolbar",
          style: null === MT ? void 0 : {
            left: MT.left,
            top: MT.top,
            transform: "none"
          },
          children: [(0, fT.jsx)("div", {
            ref: ST,
            className: "HudFullScreenControls",
            children: (0, fT.jsx)(uw, {
              selected: FT,
              layout: mT.layout.hudLayouts[mT.orientation],
              actionButtons: mT.actionButtons,
              keyNames: mT.keyNames,
              overlaps: kT,
              scaleCaps: UT,
              onScale: wT,
              onHidden: NT,
              onReset: rT,
              locked: xT,
              lockable: YT,
              onLocked: GT,
              joystickFixed: mT.joystickFixed
            })
          }), (0, fT.jsx)(VT.f, {
            className: "HudFullScreenDone",
            onClick: hT,
            padDefaultFocus: !0,
            children: WT("hudLayout:done")
          })]
        })]
      }), document.body)
    }
    var DN = NT(11671);
    const MN = [{
      colour: NT(4136).d,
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

    function uN(TT) {
      let {
        colour: wT,
        previewApi: NT
      } = TT;
      const {
        t: rT
      } = (0, dT.G)(), [xT, YT] = (0, yT.useState)(null), GT = (0, yT.useRef)(null), oT = (0, yT.useRef)(), VT = (0, yT.useRef)(!1), hT = (0, yT.useCallback)((() => {
        clearTimeout(oT.current), null !== GT.current && ((0, lT.bb)(GT.current), GT.current = null)
      }), []);
      return (0, yT.useEffect)((() => hT), [hT]), (0, fT.jsx)(DN.e, {
        label: rT("hudLayout:keyColour"),
        value: null !== xT && void 0 !== xT ? xT : wT,
        swatches: MN.map((TT => ({
          colour: TT.colour,
          label: rT(`hudLayout:keyColour_${TT.name}`)
        }))),
        customLabel: rT("hudLayout:keyColourCustom"),
        onChange: TT => {
          var wT;
          GT.current = TT, YT(TT), null === (wT = NT.current) || void 0 === wT || wT.setKeyStyle({
            hudKeyColour: TT
          }), clearTimeout(oT.current), oT.current = setTimeout((() => {
            hT(), YT(null)
          }), 250), VT.current || (VT.current = !0, (0, XT.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: "colour"
          }))
        }
      })
    }
    const fN = TT => `${Math.round(100*TT)}%`;

    function kN(TT) {
      let {
        info: wT,
        tuple: NT,
        props: yT
      } = TT;
      const {
        t: rT
      } = (0, dT.G)();
      return (0, fT.jsx)(BT.g, {
        name: rT("hudLayout:size"),
        min: lT.l,
        max: lT.k,
        step: Mw,
        initValue: NT[2],
        disabled: yT.locked.has(wT.id),
        selectableMax: yT.scaleCaps[wT.id],
        cappedNote: rT("hudLayout:sizeCapped"),
        format: fN,
        onChange: TT => {
          yT.onScalePreview(wT.id, TT)
        },
        onChangeComplete: TT => {
          yT.onScale(wT.id, TT)
        }
      })
    }

    function XN(TT) {
      const {
        t: wT
      } = (0, dT.G)(), {
        present: NT,
        elements: rT,
        selected: xT,
        onSelect: YT,
        onHidden: oT,
        onReset: VT,
        note: hT,
        actionButtons: mT,
        keyNames: WT,
        sizeBesidePreview: BT,
        locked: FT,
        lockable: RT,
        onLocked: ST
      } = TT, {
        rowIconsOpen: AT,
        onRowIconsOpen: DT
      } = TT, MT = (0, yT.useRef)(null), uT = null !== xT && (AT || !(0, lT.T)(xT));
      return (0, yT.useEffect)((() => {
        var TT;
        const wT = xT ? null === (TT = MT.current) || void 0 === TT ? void 0 : TT.querySelector(`[data-hud-row="${xT}"]`) : null;
        if (!wT) return;
        const NT = wT.closest(".SettingsMenuRight"),
          dT = performance.now();
        let yT = null;
        const rT = () => {
            clearInterval(GT), null === NT || void 0 === NT || NT.removeEventListener("scroll", YT)
          },
          YT = () => {
            Iw() || rT()
          },
          GT = setInterval((() => {
            const TT = performance.now();
            TT - dT > 1500 ? rT() : Iw() ? yT = null : null === yT ? yT = TT : TT - yT >= 150 && (rT(), function(TT) {
              var wT;
              const NT = TT.closest(".SettingsMenuRight"),
                dT = null === (wT = TT.closest(".HudLayoutSettings")) || void 0 === wT ? void 0 : wT.querySelector(".HudLayoutPreviewBox");
              if (!NT || !dT) return;
              const yT = dT.getBoundingClientRect().bottom + 8,
                rT = NT.getBoundingClientRect().bottom - 8,
                xT = TT.getBoundingClientRect();
              xT.top < yT ? NT.scrollBy({
                top: xT.top - yT,
                behavior: "smooth"
              }) : xT.bottom > rT && NT.scrollBy({
                top: Math.min(xT.bottom - rT, xT.top - yT),
                behavior: "smooth"
              })
            }(wT))
          }), 50);
        return null === NT || void 0 === NT || NT.addEventListener("scroll", YT, {
          passive: !0
        }), rT
      }), [xT, uT]), (0, fT.jsx)("div", {
        ref: MT,
        className: "SettingBoxGroup HudElementList",
        children: cT.j.filter((TT => NT.has(TT.id) && (AT || !(0, lT.T)(TT.id)))).map((NT => {
          const dT = (0, lT.G)(rT, NT.id),
            yT = (0, lT.v)(rT, NT.id),
            MT = NT.id === xT,
            uT = !BT,
            kT = hT(NT.id, MT);
          return (0, fT.jsxs)("div", {
            "data-hud-row": NT.id,
            className: GT()("SettingBox HudElementRow", {
              Open: MT,
              Hidden: yT,
              Child: void 0 !== NT.parent,
              Grandchild: (0, cT.r)(NT.id).length > 1
            }),
            children: [(0, fT.jsxs)("div", {
              className: "HudElementRowHead",
              children: [(0, fT.jsx)("button", {
                type: "button",
                className: "HudElementRowName",
                "aria-expanded": uT ? MT : void 0,
                onClick: () => {
                  YT(NT.id)
                },
                children: (0, fT.jsxs)("span", {
                  className: "HudElementRowLabel",
                  children: [(0, cT.w)(NT.id, mT, wT, WT), 1 !== dT[2] && !(MT && uT) && (0, fT.jsxs)(fT.Fragment, {
                    children: [" ", (0, fT.jsx)("span", {
                      className: "HudElementRowSize",
                      children: fN(dT[2])
                    })]
                  }), uT && (0, fT.jsxs)(fT.Fragment, {
                    children: [" ", (0, fT.jsx)("span", {
                      className: "HudElementRowChevron",
                      children: "\u25be"
                    })]
                  })]
                })
              }), (0, fT.jsx)(qT, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: NT.id,
                actionButtons: mT,
                keyNames: WT,
                locked: FT.has(NT.id),
                lockable: RT(NT.id),
                onLocked: ST
              }), "menu" === NT.id && (0, fT.jsx)(zT, {
                className: "HudElementRowIcon",
                open: AT,
                name: (0, cT.w)(NT.id, mT, wT, WT),
                onToggle: DT
              }), "menu" !== NT.id && (0, fT.jsx)(jT, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: NT.id,
                elements: rT,
                actionButtons: mT,
                keyNames: WT,
                onHidden: oT
              }), (0, fT.jsx)(PT, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                onlyWhenMoved: !0,
                locked: FT.has(NT.id),
                id: NT.id,
                elements: rT,
                actionButtons: mT,
                keyNames: WT,
                onReset: VT
              })]
            }), MT && uT && (0, fT.jsx)(kN, {
              info: NT,
              tuple: dT,
              props: TT
            }), kT && (0, fT.jsx)("div", {
              className: "HudElementNote",
              children: kT
            })]
          }, NT.id)
        }))
      })
    }

    function UN(TT) {
      let {
        preview: wT,
        quick: NT,
        onFullScreen: rT,
        resting: xT,
        onSidePanel: YT
      } = TT;
      const {
        t: GT
      } = (0, dT.G)(), oT = BN(), hT = (0, yT.useRef)(null), {
        width: mT
      } = (0, ZT.d)(hT), WT = Math.floor(oT.width * Math.min(1, wT.maxHeight / oT.height)), BT = mT - WT - 12, FT = BT >= 130, RT = mT > 0;
      (0, yT.useEffect)((() => {
        RT && YT(FT)
      }), [RT, FT, YT]);
      const ST = (0, IT.A)(FT ? WT : mT, oT.width, oT.height, wT.maxHeight),
        AT = xT ? (0, fT.jsx)("div", {
          className: "HudPreviewResting",
          style: {
            height: oT.height * ST
          }
        }) : (0, fT.jsx)(FN, {
          ...wT
        }),
        DT = TT => (0, fT.jsxs)(VT.W, {
          className: "HudLayoutFullScreenButton",
          ariaLabel: GT("hudLayout:fullScreen"),
          analyticsClick: {
            id: "hud_layout.full_screen"
          },
          onClick: rT,
          children: [(0, fT.jsx)(iT.d, {
            name: "expand"
          }), TT && (0, fT.jsx)("span", {
            children: GT("hudLayout:fullScreen")
          })]
        });
      return (0, fT.jsxs)("div", {
        ref: hT,
        className: "SettingBox HudLayoutPreviewBox",
        children: [mT > 0 && FT && (0, fT.jsxs)("div", {
          className: "HudLayoutPreviewRow",
          children: [(0, fT.jsx)("div", {
            style: {
              width: WT
            },
            children: AT
          }), (0, fT.jsx)("div", {
            className: "HudLayoutSidePanel",
            children: (0, fT.jsx)(uw, {
              selected: wT.selected,
              ...NT,
              joystickFixed: wT.joystickFixed,
              extra: DT(!wT.selected || BT >= 278)
            })
          })]
        }), mT > 0 && !FT && (0, fT.jsxs)(fT.Fragment, {
          children: [AT, (0, fT.jsx)("div", {
            className: "HudLayoutCornerButton",
            children: DT(!1)
          })]
        })]
      })
    }
    var lN = NT(6414),
      bN = NT(4130),
      gN = NT(4063);
    const eN = TT => {
      const wT = HT.q * ("sides" === TT ? window.innerWidth : window.innerHeight);
      return Math.min(64, 2 * Math.floor(wT / 2))
    };

    function LN(TT, wT, NT) {
      const [dT, yT, rT, xT] = TT;
      return "sides" === wT ? [dT, NT, rT, NT] : [NT, yT, NT, xT]
    }
    const EN = [null, null, null, null],
      iN = TT => `${TT}px`;

    function cN(TT) {
      let {
        safe: wT,
        onPreview: NT,
        onCommit: rT
      } = TT;
      const {
        t: xT
      } = (0, dT.G)(), YT = (0, HT.w)(null !== wT && void 0 !== wT ? wT : EN, window.innerWidth, window.innerHeight, zw(document).map(Math.round)), GT = (0, yT.useRef)(null !== wT && void 0 !== wT ? wT : EN);
      GT.current = null !== wT && void 0 !== wT ? wT : EN;
      const oT = TT => {
        const wT = Math.min(eN(TT), "sides" === TT ? Math.max(YT[1], YT[3]) : Math.max(YT[0], YT[2]));
        return (0, fT.jsx)(BT.g, {
          name: xT("sides" === TT ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
          min: 0,
          max: eN(TT),
          step: 2,
          initValue: wT,
          format: iN,
          onChange: wT => {
            NT(LN(GT.current, TT, wT))
          },
          onChangeComplete: dT => {
            if (dT === wT) return void NT(GT.current);
            const yT = LN(GT.current, TT, dT);
            GT.current = yT, rT(yT), (0, XT.reportAnalyticsClick)({
              id: "hud_layout.safe_zone",
              value: TT
            })
          }
        })
      };
      return (0, fT.jsxs)("div", {
        className: "SettingBoxGroup HudSafeZone",
        children: [(0, fT.jsxs)("div", {
          className: "SettingBox HudSafeZoneHeader",
          children: [(0, fT.jsx)("div", {
            children: xT("hudLayout:safeZone")
          }), (0, fT.jsx)(VT.W, {
            active: null === wT,
            pressed: null === wT,
            onClick: () => {
              rT(null)
            },
            children: xT("hudLayout:safeZoneAuto")
          })]
        }), oT("sides"), oT("ends")]
      })
    }
    const KN = {
      cluster: "hudLayout:clusterNote",
      inventory: "hudLayout:inventoryNote",
      menu: "hudLayout:menuNote",
      sprint: "hudLayout:sprintNote",
      effects: "hudLayout:effectsNote",
      zoom: "hudLayout:zoomNote",
      drop: "hudLayout:dropNote"
    };

    function jN() {
      const {
        t: TT
      } = (0, dT.G)(), wT = (0, lT.nb)(), {
        clientEscMenuOptions: NT
      } = (0, hT.i)(["clientEscMenuOptions"]), rT = (0, bT.h)(), xT = wT.hudLayouts[rT], [YT, GT] = (0, yT.useState)(null), {
        rowIconsOpen: oT,
        onRowIconsOpen: mT,
        select: WT
      } = function(TT, wT) {
        const [NT, dT] = (0, yT.useState)((() => lT.I.some((wT => void 0 !== TT.hudElements[wT] || TT.hudLocked.includes(wT))))), rT = (0, yT.useCallback)((TT => {
          wT(TT), (0, lT.T)(TT) && dT(!0)
        }), [wT]);
        return {
          rowIconsOpen: NT,
          onRowIconsOpen: dT,
          select: rT
        }
      }(xT, GT), [FT, RT] = (0, yT.useState)([]), [ST, AT] = (0, yT.useState)(null), [DT, MT] = Dw(), uT = (0, yT.useCallback)(((TT, wT, NT) => {
        RT(wT), MT(NT);
        const dT = Object.keys(TT);
        AT((TT => (null === TT || void 0 === TT ? void 0 : TT.size) === dT.length && dT.every((wT => TT.has(wT))) ? TT : new Set(dT)))
      }), [MT]), {
        gameState: kT
      } = (0, hT.i)(["gameState"]), UT = (0, bN.i)(), gT = (0, gN.p)(), [LT] = (0, yT.useState)((() => {
        var TT, wT, NT, dT;
        return "inGame" === kT ? (0, Nw.z)(document, UT, {
          rightOfCamera: null !== (TT = null === (wT = gT.rightOfCamera) || void 0 === wT ? void 0 : wT.icon) && void 0 !== TT ? TT : null,
          leftEnd: null !== (NT = null === (dT = gT.leftEnd) || void 0 === dT ? void 0 : dT.icon) && void 0 !== NT ? NT : null
        }) : Nw.d
      })), ET = (0, yT.useRef)(null), iT = (0, yT.useRef)(null), KT = function(TT) {
        const [wT, NT] = (0, yT.useState)((() => .4 * window.innerHeight));
        return (0, yT.useLayoutEffect)((() => {
          var wT;
          const dT = null === (wT = TT.current) || void 0 === wT ? void 0 : wT.closest(".SettingsMenuRight");
          if (!dT) return;
          const yT = () => {
            const TT = dT.clientHeight < PN ? .4 : .5;
            NT(Math.max(80, dT.clientHeight * TT - 24))
          };
          yT();
          const rT = new ResizeObserver(yT);
          return rT.observe(dT), () => {
            rT.disconnect()
          }
        }), [TT]), wT
      }(iT), jT = (0, lN.o)(NT.joystickMode), PT = NT.touchActionButtons, qT = (0, yT.useMemo)((() => (0, Nw.w)(LT, PT)), [LT, PT]), zT = (0, yT.useMemo)((() => new Set((0, Nw.t)(LT, PT).map((TT => Nw.f[TT])))), [LT, PT]);
      (0, yT.useEffect)((() => {
        (0, XT.reportAnalyticsClick)({
          id: "hud_layout.open"
        })
      }), []);
      const [sT, aT] = (0, yT.useState)(!1), [pT, JT] = (0, yT.useState)(!1), OT = (0, yT.useRef)(null);
      (0, RN.d)(OT, !pT);
      const [CT, ZT] = (0, yT.useState)(!1), IT = (0, yT.useCallback)((() => {
        ZT(!1)
      }), []), tT = (0, yT.useMemo)((() => new Set(xT.hudLocked)), [xT.hudLocked]), HT = TT => {
        var wT, NT;
        const dT = (0, lT.r)(),
          yT = TT(dT);
        (0, lT.ib)(null !== (wT = null === (NT = ET.current) || void 0 === NT ? void 0 : NT.keepLocks(dT, yT)) && void 0 !== wT ? wT : yT)
      }, Tw = (TT, wT) => {
        HT((NT => (0, lT.rb)(NT, rT, TT, wT)))
      }, ww = (TT, wT, NT) => {
        Tw(TT, {
          dx: wT,
          dy: NT
        }), (0, XT.reportAnalyticsClick)({
          id: "hud_layout.edit",
          value: `move:${TT}`
        })
      }, dw = (TT, wT) => {
        HT((NT => (0, lT.sb)(NT, rT, TT, wT)))
      }, yw = TT => ("joystick" !== TT || jT) && !(0, QT.B)(TT, xT.hudElements[TT]), rw = TT => ("joystick" !== TT || jT) && !tT.has(TT), xw = new Set(cT.j.map((TT => TT.id)).filter((TT => {
        const wT = (0, lT.T)(TT) && !LT.rowIcons.includes(TT) || lT.y[TT].hiddenByDefault && !(0, Nw.p)(LT, TT);
        return null === ST || ST.has(TT) || (0, lT.v)(xT.hudElements, TT) && !wT
      }))), Yw = {
        present: xw,
        actionButtons: PT,
        keyNames: qT,
        scaleCaps: DT,
        sizeBesidePreview: sT,
        elements: xT.hudElements,
        selected: YT,
        onSelect: WT,
        rowIconsOpen: oT,
        onRowIconsOpen: mT,
        onScalePreview: (TT, wT) => {
          var NT;
          null === (NT = ET.current) || void 0 === NT || NT.setScale(TT, wT)
        },
        onScale: (TT, wT) => {
          Tw(TT, {
            scale: wT
          }), (0, XT.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `size:${TT}`
          })
        },
        onHidden: (TT, wT) => {
          Tw(TT, {
            hidden: wT
          }), (0, XT.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `${wT?"hide":"show"}:${TT}`
          })
        },
        onReset: TT => {
          Tw(TT, lT.e)
        },
        locked: tT,
        lockable: yw,
        onLocked: dw,
        note: (wT, NT) => {
          const dT = NT && FT.length > 0 ? TT("hudLayout:overlapsNote", {
            names: (0, cT.u)(FT, PT, TT, qT)
          }) : null;
          if (NT && nT(wT, jT)) return (0, fT.jsxs)(fT.Fragment, {
            children: [dT && (0, fT.jsx)("span", {
              children: dT
            }), (0, fT.jsx)("span", {
              children: TT("hudLayout:floatingJoystickNote")
            }), !sT && (0, fT.jsx)(vT, {})]
          });
          if (dT) return dT;
          const yT = NT && tT.has(wT) ? TT("hudLayout:lockedNote") : null,
            rT = NT && zT.has(wT) ? TT("hudLayout:contextSlotNote") : null;
          if (yT || rT) return (0, fT.jsxs)(fT.Fragment, {
            children: [yT && (0, fT.jsx)("span", {
              children: yT
            }), rT && (0, fT.jsx)("span", {
              children: rT
            })]
          });
          if (NT && (0, QT.B)(wT, xT.hudElements[wT]) && rw(wT)) return TT("hudLayout:rowIconNote");
          const YT = KN[wT];
          return NT && YT ? TT(YT) : (0, cT.x)(wT) && (0, lT.v)(xT.hudElements, wT) ? TT("hudLayout:inventoryHiddenNote", {
            name: (0, cT.w)(wT, PT, TT, qT)
          }) : null
        }
      };
      return (0, fT.jsxs)("div", {
        ref: iT,
        className: "HudLayoutSettings",
        children: [(0, fT.jsxs)("div", {
          ref: OT,
          className: "HudLayoutBody",
          children: [(0, fT.jsx)("div", {
            className: "HudLayoutOrientation",
            children: TT("landscape" === rT ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
          }), (0, fT.jsx)(UN, {
            preview: {
              layout: wT,
              orientation: rT,
              selected: YT,
              onSelect: WT,
              onMove: ww,
              canMove: rw,
              actionButtons: PT,
              joystickFixed: jT,
              presence: LT,
              keyNames: qT,
              maxHeight: KT,
              apiRef: ET,
              onMeasured: uT,
              onReady: JT,
              lockable: yw
            },
            quick: {
              layout: xT,
              actionButtons: PT,
              keyNames: qT,
              scaleCaps: DT,
              overlaps: FT,
              onScale: Yw.onScale,
              onHidden: Yw.onHidden,
              onReset: Yw.onReset,
              locked: tT,
              lockable: yw,
              onLocked: dw
            },
            onFullScreen: () => {
              ZT(!0)
            },
            resting: CT,
            onSidePanel: aT
          }), CT && (0, fT.jsx)(AN, {
            layout: wT,
            orientation: rT,
            selected: YT,
            onSelect: WT,
            onMove: ww,
            canMove: rw,
            actionButtons: PT,
            joystickFixed: jT,
            presence: LT,
            keyNames: qT,
            onScale: Yw.onScale,
            onHidden: Yw.onHidden,
            onReset: Yw.onReset,
            locked: tT,
            lockable: yw,
            onLocked: dw,
            apiRef: ET,
            onClose: IT
          }), (0, fT.jsx)(cN, {
            safe: xT.hudSafe,
            onCommit: TT => {
              HT((wT => (0, lT.ub)(wT, rT, TT)))
            },
            onPreview: TT => {
              var wT;
              null === (wT = ET.current) || void 0 === wT || wT.setSafe(TT)
            }
          }), (0, fT.jsx)(BT.c, {
            label: TT("hudLayout:snapCentre"),
            checked: wT.hudSnapCentre,
            onClick: TT => {
              (0, lT.hb)(TT)
            },
            circleInfoText: TT("hudLayout:snapCentreInfo")
          }), (0, fT.jsx)(XN, {
            ...Yw
          }), (0, fT.jsx)(BT.d, {
            label: TT("hudLayout:shape"),
            options: lT.K.map((wT => ({
              value: wT,
              label: TT(`hudLayout:shape_${wT}`)
            }))),
            value: wT.hudShape,
            onChange: TT => {
              HT((wT => ({
                ...wT,
                hudShape: TT
              }))), (0, XT.reportAnalyticsClick)({
                id: "hud_layout.shape",
                value: TT
              })
            }
          }), (0, fT.jsx)(BT.g, {
            name: TT("hudLayout:opacity"),
            min: lT.h,
            max: 1,
            step: .05,
            initValue: wT.hudKeyOpacity,
            format: TT => `${Math.round(100*TT)}%`,
            circleInfoText: TT("hudLayout:opacityInfo"),
            onChange: TT => {
              var wT;
              null === (wT = ET.current) || void 0 === wT || wT.setKeyStyle({
                hudKeyOpacity: TT
              })
            },
            onChangeComplete: TT => {
              (0, lT.db)(TT), (0, XT.reportAnalyticsClick)({
                id: "hud_layout.edit",
                value: "opacity"
              })
            }
          }), (0, fT.jsx)(uN, {
            colour: wT.hudKeyColour,
            previewApi: ET
          })]
        }), (0, fT.jsx)(VT.Q, {
          className: "HudLayoutResetAll",
          analyticsClick: {
            id: "hud_layout.reset_all"
          },
          onClick: () => {
            !async function() {
              const TT = eT.NotificationProvider.showPromptPopup({
                title: "hudLayout:resetAllTitle",
                subtitle: "hudLayout:resetAllSubtitle",
                confirmText: "hudLayout:resetAllConfirm",
                cancelText: "general:cancel",
                destructive: !0
              });
              !0 === await TT.getResult() && (0, lT.X)()
            }()
          },
          children: TT("hudLayout:resetAll")
        })]
      })
    }
    const PN = 350;
    const qN = [function() {
      const {
        t: TT
      } = (0, dT.G)(), [wT, NT] = (0, yT.useState)(!1), rT = (0, yT.useRef)(null);
      return (0, yT.useEffect)((() => {
        var TT;
        wT && (null === (TT = rT.current) || void 0 === TT || TT.scrollIntoView({
          block: "start",
          behavior: "smooth"
        }))
      }), [wT]), (0, fT.jsxs)("div", {
        className: "HudLayoutSection",
        children: [(0, fT.jsx)(LT.d, {
          ref: rT,
          icon: "arrows-up-down-left-right",
          title: TT("hudLayout:title"),
          sub: TT("hudLayout:entrySub"),
          expanded: wT,
          onClick: () => {
            NT(!wT)
          }
        }), wT && (0, fT.jsx)(jN, {})]
      })
    }, function() {
      const {
        t: TT
      } = (0, dT.G)(), {
        gameState: wT
      } = (0, hT.i)(["gameState"]), NT = (0, UT.j)((0, FT.l)("runningSpeed"), (0, FT.l)("walkingSpeed")), yT = !(0, lT.v)((0, bT.g)().hudElements, "sprint");
      return "inGame" !== wT || NT ? (0, fT.jsx)(BT.c, {
        label: TT("touchSettings:sprintKey"),
        checked: yT,
        onClick: TT => {
          (0, lT.$)("sprint", !TT), (0, XT.reportAnalyticsClick)({
            id: "touch_settings.sprint_key",
            value: TT ? "show" : "hide"
          })
        },
        circleInfoText: TT("touchSettings:sprintKeyInfo")
      }) : null
    }, function() {
      const {
        t: TT
      } = (0, dT.G)(), {
        joystickMode: wT,
        touchSpeedCurve: NT,
        autorun: yT,
        jumpLock: rT,
        touchEdgeGuard: xT
      } = (0, hT.i)(["clientEscMenuOptions"]).clientEscMenuOptions;
      return (0, fT.jsxs)(fT.Fragment, {
        children: [(0, fT.jsx)(BT.d, {
          label: TT("settingsMenu:joystick"),
          options: uT.sb.map((wT => ({
            value: wT,
            label: TT(kT[wT])
          }))),
          value: wT,
          onChange: TT => {
            hT.b.setClientEscMenuOptions({
              joystickMode: TT
            })
          },
          circleInfoText: TT("settingsMenu:joystickInfo")
        }), (0, fT.jsx)(BT.c, {
          label: TT("settingsMenu:preciseWalking"),
          checked: NT,
          onClick: TT => {
            hT.b.setClientEscMenuOptions({
              touchSpeedCurve: TT
            })
          },
          circleInfoText: TT("settingsMenu:preciseWalkingInfo")
        }), (0, fT.jsx)(BT.c, {
          label: TT("settingsMenu:autoRun"),
          checked: yT,
          onClick: TT => {
            hT.b.setClientEscMenuOptions({
              autorun: TT
            })
          },
          circleInfoText: TT("settingsMenu:autoRunInfo")
        }), (0, fT.jsx)(BT.c, {
          label: TT("settingsMenu:jumpLock"),
          checked: rT,
          onClick: TT => {
            hT.b.setClientEscMenuOptions({
              jumpLock: TT
            })
          },
          circleInfoText: TT("settingsMenu:jumpLockInfo")
        }), (0, fT.jsx)(BT.c, {
          label: TT("touchSettings:stopAtEdges"),
          checked: xT,
          onClick: TT => {
            hT.b.setClientEscMenuOptions({
              touchEdgeGuard: TT
            })
          },
          circleInfoText: TT("touchSettings:stopAtEdgesInfo")
        })]
      })
    }, function() {
      return (0, fT.jsx)(MT.e, {})
    }, function() {
      const {
        t: TT
      } = (0, dT.G)(), {
        clientEscMenuOptions: wT
      } = (0, hT.i)(["clientEscMenuOptions"]);
      return (0, gT.d)() ? (0, fT.jsx)(BT.c, {
        label: TT("settingsMenu:vibration"),
        checked: wT.vibration,
        onClick: TT => {
          hT.b.setClientEscMenuOptions({
            vibration: TT
          })
        },
        circleInfoText: TT("settingsMenu:vibrationInfo")
      }) : null
    }];

    function zN() {
      return (0, fT.jsx)(fT.Fragment, {
        children: qN.map(((TT, wT) => (0, fT.jsx)(TT, {}, wT)))
      })
    }
    var sN = NT(11475),
      aN = NT(11470),
      pN = NT(2139);

    function nN() {
      const {
        t: TT
      } = (0, dT.G)(), wT = (0, sN.k)(), NT = aN.e.filter((TT => void 0 !== wT[TT])).length;
      return (0, fT.jsx)("div", {
        className: "ControlsContainer QuickChatPhrasesSection",
        children: (0, fT.jsxs)(CN, {
          title: TT("quickChat:settingsTitle"),
          defaultOpen: !1,
          children: [aN.e.map(((TT, NT) => (0, fT.jsx)(vN, {
            phraseKey: TT,
            number: NT + 1,
            custom: wT[TT]
          }, TT))), NT > 1 && (0, fT.jsx)(VT.Q, {
            className: "QuickChatPhrasesResetAll",
            onClick: sN.d,
            children: TT("quickChat:resetAll")
          })]
        })
      })
    }

    function vN(TT) {
      let {
        phraseKey: wT,
        number: NT,
        custom: rT
      } = TT;
      const {
        t: xT
      } = (0, dT.G)(), YT = xT(wT), GT = null !== rT && void 0 !== rT ? rT : YT, hT = (0, yT.useRef)(null);
      return (0, yT.useEffect)((() => {
        const TT = hT.current;
        return () => {
          var NT;
          TT && (null !== (NT = (0, sN.b)()[wT]) && void 0 !== NT ? NT : YT) === GT && (0, sN.j)(wT, TT.value, YT)
        }
      }), [wT, YT, GT]), (0, fT.jsxs)(oT.d, {
        level: 3,
        surface: "panel",
        className: "ControlRow QuickChatPhraseRow",
        children: [(0, fT.jsx)(pN.b, {
          domRef: hT,
          className: "QuickChatPhraseInput",
          defaultValue: GT,
          maxLength: ww.Sc,
          ariaLabel: xT("quickChat:phraseNumber", {
            number: NT
          }),
          onEnter: () => {
            var TT;
            null === (TT = hT.current) || void 0 === TT || TT.blur()
          },
          onBlur: () => {
            var TT;
            const NT = hT.current;
            NT && ((0, sN.j)(wT, NT.value, YT), NT.value = null !== (TT = (0, sN.b)()[wT]) && void 0 !== TT ? TT : YT)
          }
        }, GT), (0, fT.jsx)(VT.W, {
          className: "QuickChatPhraseReset",
          disabled: void 0 === rT,
          ariaLabel: xT("quickChat:resetPhrase", {
            number: NT
          }),
          onClick: () => {
            (0, sN.f)(wT)
          },
          children: (0, fT.jsx)(iT.d, {
            name: "rotate-left"
          })
        })]
      })
    }
    var JN = NT(6336);

    function ON() {
      const {
        t: TT
      } = (0, dT.G)(), {
        isTouchScreen: wT,
        clientEscMenuOptions: NT,
        gameState: xT
      } = (0, hT.i)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), YT = (0, FT.l)("ezBridging"), GT = (0, FT.l)("ezTowering"), oT = "inGame" !== xT || !0 === YT, ST = (0, RT.d)(), AT = null !== ST && ("inGame" !== xT || !0 === GT), [, MT] = (0, yT.useReducer)((TT => TT + 1), 0), uT = (0, DT.e)(), [kT, XT] = (0, yT.useState)(JN.f);
      return (0, fT.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [uT && (0, fT.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, fT.jsx)("div", {
            children: TT("controller:settingsControlsNote")
          }), (0, fT.jsx)(VT.W, {
            onClick: () => {
              hT.b.set({
                openSettingsCategory: "controller"
              })
            },
            children: TT("controller:settingsOpenController")
          })]
        }), (0, mT.isTouchscreen)() && !(0, mT.isMobile)() ? (0, fT.jsx)(fT.Fragment, {
          children: (0, fT.jsx)(BT.c, {
            label: TT("settingsMenu:useTouchControls"),
            checked: kT,
            onClick: TT => {
              (0, JN.c)(TT), XT(TT)
            }
          })
        }) : null, wT && (0, fT.jsx)(zN, {}), (wT || uT) && (0, fT.jsx)(nN, {}), oT && (0, fT.jsx)(BT.c, {
          label: TT("settingsMenu:ezBridging"),
          checked: NT.ezBridging,
          onClick: TT => {
            hT.b.setClientEscMenuOptions({
              ezBridging: TT
            })
          },
          circleInfoText: TT("settingsMenu:ezBridgingInfo")
        }), AT && (0, fT.jsx)(BT.c, {
          label: TT("settingsMenu:ezTowering"),
          checked: NT.ezTowering,
          onClick: TT => {
            hT.b.setClientEscMenuOptions({
              ezTowering: TT
            })
          },
          circleInfoText: TT("jump" === ST ? "ezTowering:jumpInfo" : "settingsMenu:ezToweringInfo")
        }), (0, fT.jsx)(BT.c, {
          label: TT("settingsMenu:crouchToggle"),
          checked: NT.crouchIsToggle,
          onClick: TT => {
            hT.b.setClientEscMenuOptions({
              crouchIsToggle: TT
            })
          },
          circleInfoText: TT("settingsMenu:crouchToggleInfo")
        }), (0, fT.jsx)(BT.c, {
          label: TT("settingsMenu:hideUiToggle"),
          checked: NT.hideUiIsToggle,
          onClick: TT => {
            hT.b.setClientEscMenuOptions({
              hideUiIsToggle: TT
            })
          },
          circleInfoText: TT("settingsMenu:hideUiToggleInfo")
        }), "mouseOnly" !== (0, WT.d)() && (0, fT.jsx)(BT.g, {
          name: TT("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: NT.touchscreenSensitivity,
          onChange: TT => {
            hT.b.setClientEscMenuOptions({
              touchscreenSensitivity: TT
            })
          }
        }), !(0, mT.isMobile)() && (0, fT.jsx)(BT.g, {
          name: TT("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: NT.mouseSensitivity,
          onChange: TT => {
            hT.b.setClientEscMenuOptions({
              mouseSensitivity: TT
            })
          }
        }), !(0, mT.isMobile)() && (0, fT.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, fT.jsx)("div", {
            className: "SliderText",
            children: TT("settingsMenu:keyBindings")
          }), rT.f.map((wT => (0, fT.jsx)(CN, {
            title: TT(wT.name.translationKey, wT.name.params),
            defaultOpen: rT.i.has(wT.id),
            children: wT.actions.map((TT => (0, fT.jsx)(ZN, {
              noaAction: TT,
              forceUpdate: MT,
              clashesWith: wT.clashesWith,
              showPadGlyph: uT
            }, TT)))
          }, wT.name.translationKey))), (0, fT.jsx)(VT.Q, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, rT.I)(), MT()
            },
            children: TT("controls:resetBindings")
          })]
        })]
      })
    }

    function CN(TT) {
      let {
        title: wT,
        defaultOpen: NT,
        children: dT
      } = TT;
      const [rT, xT] = (0, yT.useState)(NT);
      return (0, fT.jsxs)("div", {
        className: GT()("ControlsSection", {
          Collapsed: !rT
        }),
        children: [(0, fT.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            xT(!rT)
          },
          children: [(0, fT.jsx)("div", {
            className: "ControlsSectionTitle",
            children: wT
          }), (0, fT.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), rT && (0, fT.jsx)("div", {
          className: "ControlsSectionRows",
          children: dT
        })]
      })
    }

    function ZN(TT) {
      let {
        noaAction: wT,
        forceUpdate: NT,
        clashesWith: YT,
        showPadGlyph: hT
      } = TT;
      const {
        t: mT
      } = (0, dT.G)(), WT = (0, AT.e)(wT), [BT, FT] = (0, yT.useState)(!1), [RT, DT] = (0, yT.useState)("controls:clickToEnterNewBinding"), [MT, uT] = (0, yT.useState)(null), [kT, XT] = (0, yT.useState)(null), UT = (0, yT.useRef)(null);
      (0, yT.useEffect)((() => {
        BT && UT.current && UT.current.focus()
      }), [BT]);
      const lT = rT.z[wT].filter((TT => xT.j[TT]));
      let bT = null;
      const gT = [],
        eT = YT.flatMap((TT => {
          var wT, NT;
          return null !== (wT = null === (NT = rT.f.find((wT => wT.id === TT))) || void 0 === NT ? void 0 : NT.actions) && void 0 !== wT ? wT : []
        }));
      for (const dT of eT) {
        if (dT === wT) continue;
        const TT = rT.z[dT];
        for (const wT of TT) lT.includes(wT) && gT.push(mT(rT.D[dT].translationKey, rT.D[dT].params))
      }
      gT.length > 0 && (bT = mT("controls:sharedBindingsWarning") + " ", bT += gT.join(", "));
      const LT = () => {
          FT(!1), uT(null), DT("controls:clickToEnterNewBinding"), XT(null)
        },
        ET = () => "BindingInput_" + wT;
      return (0, fT.jsxs)(oT.d, {
        level: 3,
        surface: "panel",
        className: GT()("ControlRow", {
          WarningBorder: null !== bT
        }),
        children: [(0, fT.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, fT.jsxs)("div", {
            className: "ControlName",
            children: [mT(rT.D[wT].translationKey, rT.D[wT].params), hT && WT && (0, fT.jsx)(ST.d, {
              glyph: WT,
              className: "ControlPadGlyph"
            })]
          }), (0, fT.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, fT.jsxs)("div", {
              className: "ControlBindingsList",
              children: [lT.map((TT => (0, fT.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, fT.jsx)("div", {
                  children: (0, rT.n)(TT)
                }), (0, fT.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const dT = (0, rT.E)(wT, TT);
                    dT.isError() ? XT(dT.asError().message) : XT(null), NT()
                  },
                  children: "\xd7"
                })]
              }, TT))), !BT && (0, fT.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                onClick: () => {
                  FT(!0), XT(null)
                },
                children: (0, fT.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), BT && (0, fT.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, fT.jsxs)("div", {
                className: "InputContainer",
                children: [(0, fT.jsx)("div", {
                  className: "InputOverlay",
                  children: MT ? (0, rT.n)(MT) : (0, fT.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: mT(RT)
                  })
                }), (0, fT.jsx)("input", {
                  ref: UT,
                  id: ET(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: TT => {
                    if ("Escape" === TT.code) return LT(), TT.preventDefault(), void TT.stopPropagation();
                    const wT = TT.code;
                    xT.e.includes(wT) ? (XT(null), uT(wT)) : (XT("controls:keyIsReserved"), uT(null)), TT.preventDefault(), TT.stopPropagation()
                  },
                  onMouseDown: TT => {
                    const wT = "Mouse" + (TT.button + 1);
                    document.activeElement && document.activeElement.id === ET() ? xT.e.includes(wT) ? (XT(null), uT(wT)) : (XT("controls:keyIsReserved"), uT(null)) : DT("controls:enterNewBinding"), TT.stopPropagation()
                  },
                  onBlur: () => {
                    DT("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, fT.jsx)(VT.f, {
                onPointerDown: TT => {
                  TT.preventDefault()
                },
                onClick: () => {
                  (0, rT.c)(wT, MT), NT(), LT()
                },
                className: "ControlBindingAddButton",
                disabled: null === MT,
                children: mT("general:add")
              }), (0, fT.jsx)("div", {
                className: "ControlBindingAddCancel",
                onClick: () => {
                  LT()
                },
                children: "\xd7"
              })]
            }), kT && (0, fT.jsx)("div", {
              className: "ControlBindingError",
              children: mT(kT)
            })]
          })]
        }), bT && (0, fT.jsx)("div", {
          className: "ControlRowWarning",
          children: bT
        })]
      })
    }
  },
  11610: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => xT
    });
    var dT = NT(78),
      yT = NT(1763),
      rT = NT(1513);
    const xT = (0, dT.forwardRef)((function(TT, wT) {
      let {
        icon: NT,
        title: dT,
        sub: xT,
        expanded: YT,
        onClick: GT
      } = TT;
      return (0, rT.jsxs)("button", {
        ref: wT,
        type: "button",
        className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
        "aria-expanded": YT,
        onClick: GT,
        children: [(0, rT.jsx)(yT.d, {
          name: NT,
          className: "FeaturedSettingsEntryIcon"
        }), (0, rT.jsxs)("span", {
          className: "FeaturedSettingsEntryText",
          children: [(0, rT.jsx)("span", {
            className: "FeaturedSettingsEntryTitle",
            children: dT
          }), (0, rT.jsx)("span", {
            className: "FeaturedSettingsEntrySub",
            children: xT
          })]
        }), (0, rT.jsx)("span", {
          className: "FeaturedSettingsEntryChevron",
          children: "\u25be"
        })]
      })
    }))
  },
  11671: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => xT
    });
    var dT = NT(1318),
      yT = NT.n(dT),
      rT = NT(1513);

    function xT(TT) {
      let {
        label: wT,
        value: NT,
        swatches: dT,
        customLabel: xT,
        onChange: YT
      } = TT;
      const GT = !dT.some((TT => TT.colour === NT));
      return (0, rT.jsxs)("div", {
        className: "SettingBox SettingsColourRow",
        children: [(0, rT.jsx)("div", {
          className: "SliderText",
          children: wT
        }), (0, rT.jsxs)("div", {
          className: "SettingsSwatches",
          role: "radiogroup",
          "aria-label": wT,
          children: [dT.map((TT => (0, rT.jsx)("button", {
            type: "button",
            role: "radio",
            "aria-checked": TT.colour === NT,
            "aria-label": TT.label,
            "data-pad-focusable": !0,
            className: yT()("SettingsSwatch", {
              Selected: TT.colour === NT
            }),
            style: {
              background: TT.colour
            },
            onClick: () => {
              YT(TT.colour)
            }
          }, TT.colour))), (0, rT.jsx)("label", {
            className: yT()("SettingsSwatch SettingsSwatchCustom", {
              Selected: GT
            }),
            style: GT ? {
              background: NT
            } : void 0,
            title: xT,
            "data-pad-focusable": !0,
            children: (0, rT.jsx)("input", {
              type: "color",
              "aria-label": xT,
              value: NT,
              onChange: TT => {
                YT(TT.target.value)
              }
            })
          })]
        })]
      })
    }
  },
  9088: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => BT,
      d: () => MT,
      g: () => FT,
      j: () => DT
    });
    var dT = NT(78),
      yT = NT(9095),
      rT = NT(6327),
      xT = NT(1734),
      YT = NT(4767),
      GT = NT(1318),
      oT = NT.n(GT),
      VT = NT(1720),
      hT = NT(2230),
      mT = NT(9081),
      WT = NT(1513);

    function BT(TT) {
      let {
        label: wT,
        onClick: NT,
        checked: dT,
        circleInfoText: yT,
        className: YT,
        disabled: GT,
        note: VT
      } = TT;
      return (0, WT.jsxs)("div", {
        "aria-disabled": GT || void 0,
        "data-pad-focusable": !0,
        className: oT()("SettingBox CheckboxContainer", {
          [YT]: YT,
          SettingBoxDisabled: GT
        }),
        onClick: () => {
          GT || NT(!dT)
        },
        children: [(0, WT.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, WT.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, WT.jsx)(rT.e, {
              className: "SettingsCheckbox",
              checked: dT,
              disabled: GT,
              onChange: () => {}
            })
          }), (0, WT.jsxs)("div", {
            className: "CheckboxText",
            children: [wT, yT && (0, WT.jsx)("span", {
              onClick: TT => TT.stopPropagation(),
              children: (0, WT.jsx)(xT.b, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: yT
              })
            })]
          })]
        }), VT && (0, WT.jsx)("div", {
          className: "SettingNote",
          children: VT
        })]
      })
    }

    function FT(TT) {
      let {
        name: wT,
        onChange: NT,
        min: yT,
        max: rT,
        step: YT,
        initValue: GT,
        circleInfoText: VT,
        format: hT,
        formatLabel: mT = hT,
        className: BT,
        padStep: FT,
        disabled: RT = !1,
        selectableMax: ST,
        cappedNote: DT,
        cappedNoteOnPush: MT = !1,
        note: uT,
        onChangeComplete: fT,
        labelAction: kT
      } = TT;
      const [XT, UT] = (0, dT.useState)(GT), lT = (0, dT.useRef)(GT), [bT, gT] = (0, dT.useState)(!1);
      (0, dT.useEffect)((() => {
        GT !== lT.current && gT(!1), lT.current = GT, UT(GT)
      }), [GT]), (0, dT.useEffect)((() => {
        gT(!1)
      }), [ST]);
      const eT = void 0 !== ST && ST < rT,
        LT = eT ? {
          "--slider-selectable": (ST - yT) / (rT - yT)
        } : void 0,
        ET = eT && DT && (!MT || bT) ? DT : uT,
        iT = (0, WT.jsxs)("div", {
          className: "SliderText",
          children: [`${wT}: ${mT?mT(XT):XT}`, VT && (0, WT.jsx)(xT.b, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: VT
          })]
        });
      return (0, WT.jsxs)("div", {
        className: oT()("SettingBox SettingsSliderDiv", {
          [BT]: BT,
          SettingBoxDisabled: RT,
          SliderCapped: eT
        }),
        style: LT,
        children: [void 0 === kT && iT, void 0 !== kT && (0, WT.jsxs)("div", {
          className: "SliderHeader",
          children: [iT, kT]
        }), (0, WT.jsx)("div", {
          className: "SliderDiv",
          children: (0, WT.jsx)(AT, {
            value: XT,
            min: yT,
            max: rT,
            step: YT,
            onChange: TT => {
              if (eT && TT > ST && gT(!0), eT && TT >= ST && XT === ST) return;
              const wT = eT ? Math.min(TT, ST) : TT;
              eT && wT < ST && gT(!1), lT.current = wT, UT(wT), NT(wT)
            },
            onChangeComplete: fT && (() => {
              fT(lT.current)
            }),
            format: hT,
            padStep: FT,
            disabled: RT
          })
        }), ET && (0, WT.jsx)("div", {
          className: "SettingNote",
          children: ET
        })]
      })
    }
    const RT = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function ST(TT) {
      var wT;
      return (null !== (wT = String(TT).split(".")[1]) && void 0 !== wT ? wT : "").length
    }

    function AT(TT) {
      let {
        value: wT,
        min: NT,
        max: rT,
        step: xT,
        onChange: YT,
        orientation: GT,
        reverse: oT,
        setIsChanging: VT,
        tooltip: hT,
        labels: BT,
        handleLabel: FT,
        format: AT,
        onChangeStart: DT,
        onChangeComplete: MT,
        padStep: uT,
        disabled: fT = !1
      } = TT;
      const kT = (0, dT.useRef)(null),
        XT = (0, dT.useRef)(null);
      (0, dT.useLayoutEffect)((() => {
        var TT, wT, NT;
        const dT = null !== (TT = null === (wT = kT.current) || void 0 === wT ? void 0 : wT.querySelector(".rangeslider")) && void 0 !== TT ? TT : null;
        null === dT || void 0 === dT || dT.setAttribute("data-pad-slider", ""), null === dT || void 0 === dT || dT.setAttribute("data-pad-focusable", ""), null === dT || void 0 === dT || null === (NT = dT.querySelector(".rangeslider__handle")) || void 0 === NT || NT.setAttribute("data-pad-slider-handle", ""), XT.current = dT
      }), []), (0, dT.useLayoutEffect)((() => {
        var TT, wT;
        fT ? null === (TT = XT.current) || void 0 === TT || TT.setAttribute("aria-disabled", "true") : null === (wT = XT.current) || void 0 === wT || wT.removeAttribute("aria-disabled")
      }), [fT]);
      const UT = Math.max(ST(xT), ST(NT)),
        lT = TT => {
          if (TT >= rT) return rT;
          if (TT <= NT) return NT;
          const wT = Number((Math.round((TT - NT) / xT) * xT + NT).toFixed(UT));
          return Math.min(rT, Math.max(NT, wT))
        },
        bT = (0, dT.useRef)(MT);
      bT.current = MT, (0, dT.useEffect)((() => {
        const TT = kT.current;
        if (!TT) return;
        const wT = TT => {
          var wT;
          RT.has(TT.key) && (null === (wT = bT.current) || void 0 === wT || wT.call(bT))
        };
        return TT.addEventListener("keyup", wT), () => {
          TT.removeEventListener("keyup", wT)
        }
      }), []);
      const gT = (0, dT.useRef)(null),
        eT = (0, dT.useRef)((() => {}));
      eT.current = () => {
        null === VT || void 0 === VT || VT(!1), null === MT || void 0 === MT || MT()
      }, (0, dT.useLayoutEffect)((() => {
        const TT = gT.current,
          wT = kT.current;
        let NT = !1;
        const dT = () => {
            TT.state.active && TT.handleEnd()
          },
          yT = TT => {
            NT = Array.from(TT.touches).some((TT => TT.target instanceof Node && wT.contains(TT.target))), "touchcancel" !== TT.type || NT || dT()
          },
          rT = () => {
            NT || document.hasFocus() || dT()
          },
          xT = TT => {
            NT || TT.buttons !== 1 << [0, 2, 1][TT.button] || dT()
          };
        return wT.addEventListener("touchstart", yT, !0), wT.addEventListener("touchend", yT, !0), wT.addEventListener("touchcancel", yT, !0), window.addEventListener("blur", rT), document.addEventListener("mousedown", xT, !0), () => {
          wT.removeEventListener("touchstart", yT, !0), wT.removeEventListener("touchend", yT, !0), wT.removeEventListener("touchcancel", yT, !0), window.removeEventListener("blur", rT), document.removeEventListener("mousedown", xT, !0), document.removeEventListener("mousemove", TT.handleDrag), document.removeEventListener("mouseup", TT.handleEnd), TT.state.active && eT.current()
        }
      }), []);
      const LT = (0, dT.useRef)(!1);
      return (0, mT.g)(XT, {
        adjust: TT => {
          if (fT) return;
          const dT = null !== uT && void 0 !== uT ? uT : Math.max(xT, Math.round((rT - NT) / 20 / xT) * xT),
            yT = lT(wT + TT * dT * (oT ? -1 : 1));
          yT !== wT && (null === DT || void 0 === DT || DT(), YT(yT), null === MT || void 0 === MT || MT())
        },
        setFraction: TT => {
          if (fT) return;
          const dT = lT(NT + (oT ? 1 - TT : TT) * (rT - NT));
          dT !== wT && (LT.current || (LT.current = !0, null === DT || void 0 === DT || DT()), YT(dT))
        },
        endDrag: () => {
          LT.current && (LT.current = !1, null === MT || void 0 === MT || MT())
        }
      }), (0, WT.jsx)("div", {
        ref: kT,
        style: {
          display: "contents"
        },
        children: (0, WT.jsx)(yT.d, {
          ref: gT,
          value: wT,
          min: NT,
          max: rT,
          step: xT,
          onChange: (TT, wT) => {
            if ("keydown" !== wT.type) {
              if ("mousemove" === wT.type && 0 === wT.buttons) return void gT.current.handleEnd();
              if (gT.current.state.limit <= 0) return
            }
            YT(lT(TT))
          },
          orientation: GT,
          reverse: oT,
          tooltip: hT,
          labels: BT,
          handleLabel: FT,
          format: AT,
          onChangeStart: () => {
            null === DT || void 0 === DT || DT(), null === VT || void 0 === VT || VT(!0)
          },
          onChangeComplete: () => {
            eT.current()
          }
        })
      })
    }
    async function DT() {
      const TT = VT.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await TT.getResult() && (0, hT.reloadBloxd)()
    }

    function MT(TT) {
      let {
        label: wT,
        options: NT,
        value: dT,
        onChange: yT,
        circleInfoText: rT
      } = TT;
      return (0, WT.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, WT.jsxs)("div", {
          className: "SliderText",
          children: [wT, rT && (0, WT.jsx)(xT.b, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: rT
          })]
        }), (0, WT.jsx)(YT.e, {
          ariaLabel: wT,
          options: NT,
          value: dT,
          onChange: yT
        })]
      })
    }
  },
  11340: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => ST,
      c: () => RT,
      e: () => VT,
      h: () => AT,
      i: () => DT,
      m: () => mT
    });
    var dT = NT(2117),
      yT = NT(2237);
    const rT = TT => TT >= 56320 && TT <= 57343,
      xT = TT => TT >= 55296 && TT <= 56319,
      YT = (TT, wT) => wT >= 2 && rT(TT.charCodeAt(wT - 1)) && xT(TT.charCodeAt(wT - 2)) ? wT - 2 : Math.max(0, wT - 1),
      GT = (TT, wT) => {
        let NT;
        var dT, yT;
        return NT = TT.start !== TT.end ? wT < 0 ? TT.start : TT.end : wT < 0 ? YT(TT.value, TT.start) : (dT = TT.value, (yT = TT.start) + 1 < dT.length && xT(dT.charCodeAt(yT)) && rT(dT.charCodeAt(yT + 1)) ? yT + 2 : Math.min(dT.length, yT + 1)), {
          value: TT.value,
          start: NT,
          end: NT
        }
      },
      oT = ["text", "search", "url", "email", "tel", "password", "number"],
      VT = TT => !(!(0, yT.d)(TT) || TT.isContentEditable || TT.hasAttribute("data-pad-no-osk")) && (TT instanceof HTMLTextAreaElement || TT instanceof HTMLInputElement && oT.includes(TT.type)),
      hT = TT => null !== TT.selectionStart,
      mT = TT => {
        var wT, NT;
        const {
          value: dT
        } = TT;
        return {
          value: dT,
          start: null !== (wT = TT.selectionStart) && void 0 !== wT ? wT : dT.length,
          end: null !== (NT = TT.selectionEnd) && void 0 !== NT ? NT : dT.length
        }
      },
      WT = (TT, wT, NT) => {
        if (TT.readOnly) return;
        const yT = TT instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(yT, "value").set.call(TT, wT.value), hT(TT) && TT.setSelectionRange(wT.start, wT.end), (0, dT.g)(TT, new InputEvent("input", {
          bubbles: !0,
          inputType: NT
        }))
      };
    let BT = !1;
    const FT = (TT, wT) => !!document.execCommand(TT, !1, wT) || (BT || (BT = !0, console.warn(`execCommand("${TT}") failed; the on-screen keyboard is setting the value directly`)), !1),
      RT = (TT, wT) => {
        FT("insertText", wT) || WT(TT, function(TT, wT) {
          let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
          const dT = TT.value.slice(0, TT.start),
            yT = TT.value.slice(TT.end);
          let rT = NT < 0 ? wT.length : Math.max(0, NT - dT.length - yT.length);
          rT > 0 && rT < wT.length && xT(wT.charCodeAt(rT - 1)) && rT--;
          const YT = wT.slice(0, rT),
            GT = dT.length + YT.length;
          return {
            value: dT + YT + yT,
            start: GT,
            end: GT
          }
        }(mT(TT), wT, TT.maxLength), "insertText")
      },
      ST = TT => {
        FT("delete") || WT(TT, (TT => {
          const wT = TT.start === TT.end ? YT(TT.value, TT.start) : TT.start;
          return {
            value: TT.value.slice(0, wT) + TT.value.slice(TT.end),
            start: wT,
            end: wT
          }
        })(mT(TT)), "deleteContentBackward")
      },
      AT = (TT, wT) => {
        if (!hT(TT)) return;
        const NT = GT(mT(TT), wT);
        TT.setSelectionRange(NT.start, NT.end)
      },
      DT = TT => {
        hT(TT) && 0 === TT.selectionStart && 0 === TT.selectionEnd && TT.setSelectionRange(TT.value.length, TT.value.length)
      }
  },
  11561: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => GT
    });
    var dT = NT(26),
      yT = NT(2834),
      rT = NT(1720),
      xT = NT(1777),
      YT = NT(6197);
    const GT = async () => {
      if ((0, xT.j)()) {
        if (!0 !== await rT.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            destructive: !0
          }).getResult() || "inGame" !== dT.b.get("gameState")) return
      }
      const TT = await (0, YT.e)();
      "stay" !== TT && "inGame" === dT.b.get("gameState") && ("save" === TT && (0, YT.i)(), (0, yT.g)())
    }
  },
  11570: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => GT,
      f: () => rT,
      h: () => xT,
      k: () => yT,
      n: () => YT
    });
    var dT = NT(2524);
    const yT = "controllerPadShopOpen",
      rT = TT => dT.s.includes(TT),
      xT = TT => Object.values(TT).some((TT => !1 !== TT.canBuy && !TT.isRewardedAd)),
      YT = (TT, wT, NT) => {
        var dT, yT, xT, YT;
        const GT = TT.filter((TT => !rT(TT))),
          oT = null !== wT && TT.includes(wT) ? wT : null;
        return null !== oT && !rT(oT) && NT(oT) ? oT : null !== (dT = null !== (yT = null !== (xT = null !== (YT = GT.find(NT)) && void 0 !== YT ? YT : GT[0]) && void 0 !== xT ? xT : oT) && void 0 !== yT ? yT : TT[0]) && void 0 !== dT ? dT : null
      },
      GT = TT => TT.userInput || TT.isRewardedAd || "boolean" === typeof TT.isSelected ? null : JSON.stringify([TT.image, TT.cost, TT.currency, TT.amount, TT.customTitle, TT.buyButtonText, TT.description, TT.canBuy])
  },
  11589: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => oT,
      e: () => VT
    });
    var dT = NT(78),
      yT = NT(1826),
      rT = NT(2490),
      xT = NT(1793),
      YT = NT(1818),
      GT = NT(1513);
    const oT = () => {
        const TT = (0, xT.n)();
        if ((0, dT.useEffect)((() => {
            (0, xT.h)()
          }), []), !TT) return null;
        const {
          ControllerCategory: wT
        } = TT;
        return (0, GT.jsx)(YT.e, {
          children: (0, GT.jsx)(wT, {})
        })
      },
      VT = () => {
        var TT;
        const wT = (0, xT.n)(),
          [, NT] = (0, dT.useReducer)((TT => TT + 1), 0);
        return (0, yT.i)(rT.c, NT), null !== (TT = null === wT || void 0 === wT ? void 0 : wT.hasActivePad()) && void 0 !== TT && TT
      }
  },
  11335: (TT, wT, NT) => {
    NT.d(wT, {
      C: () => RT,
      E: () => GT,
      G: () => VT,
      d: () => ST,
      e: () => UT,
      g: () => uT,
      j: () => MT,
      k: () => BT,
      l: () => FT,
      m: () => mT,
      o: () => WT,
      p: () => XT,
      s: () => oT,
      t: () => lT,
      w: () => fT,
      z: () => kT
    });
    var dT = NT(32),
      yT = NT(2117),
      rT = NT(11337),
      xT = NT(11340),
      YT = NT(2993);
    const GT = TT => (0, xT.e)(TT),
      oT = TT => {
        const wT = TT.getBoundingClientRect();
        return {
          x: wT.left + wT.width / 2,
          y: wT.top + wT.height / 2
        }
      },
      VT = (TT, wT, NT) => ({
        bubbles: !0,
        cancelable: !0,
        composed: !0,
        view: window,
        clientX: TT.x,
        clientY: TT.y,
        screenX: TT.x,
        screenY: TT.y,
        button: wT,
        buttons: NT,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: !0
      }),
      hT = (TT, wT) => {
        (0, yT.g)(TT, wT)
      },
      mT = function(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const dT = 0 === NT ? 1 : 2;
        hT(TT, new PointerEvent("pointerdown", VT(wT, NT, dT))), hT(TT, new MouseEvent("mousedown", VT(wT, NT, dT)))
      },
      WT = function(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        hT(TT, new PointerEvent("pointerup", VT(wT, NT, 0))), hT(TT, new MouseEvent("mouseup", VT(wT, NT, 0)))
      },
      BT = function(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        mT(TT, wT, NT), WT(TT, wT, NT), hT(TT, 0 === NT ? new MouseEvent("click", VT(wT, 0, 0)) : new MouseEvent("contextmenu", VT(wT, 2, 0)))
      },
      FT = function(TT, wT, NT) {
        let {
          leaveBelow: dT = null,
          enterBelow: yT = null
        } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        if (TT !== wT) {
          if (null !== TT && void 0 !== TT && TT.isConnected) {
            const yT = {
              ...VT(NT, 0, 0),
              relatedTarget: wT
            };
            hT(TT, new PointerEvent("pointerout", yT)), hT(TT, new MouseEvent("mouseout", yT));
            const rT = TT => !!wT && TT.contains(wT) || !!dT && TT.contains(dT);
            for (let wT = TT; wT && !rT(wT); wT = wT.parentElement) hT(wT, new PointerEvent("pointerleave", {
              ...yT,
              bubbles: !1
            })), hT(wT, new MouseEvent("mouseleave", {
              ...yT,
              bubbles: !1
            }))
          }
          if (wT) {
            const dT = {
              ...VT(NT, 0, 0),
              relatedTarget: TT
            };
            hT(wT, new PointerEvent("pointerover", dT)), hT(wT, new MouseEvent("mouseover", dT));
            const rT = [],
              xT = wT => !(null === TT || void 0 === TT || !TT.isConnected) && wT.contains(TT) || !!yT && wT.contains(yT);
            for (let TT = wT; TT && !xT(TT); TT = TT.parentElement) rT.push(TT);
            for (const TT of rT.reverse()) hT(TT, new PointerEvent("pointerenter", {
              ...dT,
              bubbles: !1
            })), hT(TT, new MouseEvent("mouseenter", {
              ...dT,
              bubbles: !1
            }));
            hT(wT, new PointerEvent("pointermove", VT(NT, 0, 0))), hT(wT, new MouseEvent("mousemove", VT(NT, 0, 0)))
          }
        } else wT && (hT(wT, new PointerEvent("pointermove", VT(NT, 0, 0))), hT(wT, new MouseEvent("mousemove", VT(NT, 0, 0))))
      },
      RT = TT => {
        dT.h.Xh(rT.f, TT)
      },
      ST = TT => {
        if (GT(TT)) return void RT(TT);
        const wT = TT.hasAttribute("data-pad-focusable") ? TT.querySelector("a[href]") : null,
          NT = null !== wT && void 0 !== wT ? wT : TT;
        BT(NT, oT(NT))
      },
      AT = ".Dropdown-root.is-open",
      DT = TT => {
        const wT = TT.querySelector(".Dropdown-control");
        return ST(wT), wT
      },
      MT = TT => {
        var wT;
        const NT = null !== (wT = TT.closest(AT)) && void 0 !== wT ? wT : TT.querySelector(AT);
        return NT ? DT(NT) : null
      },
      uT = TT => {
        for (const wT of document.querySelectorAll(AT)) wT.contains(TT) || DT(wT)
      },
      fT = TT => null !== TT.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
      kT = TT => {
        const wT = TT ? document.elementFromPoint(TT.x, TT.y) : null;
        return !(null === wT || void 0 === wT || !wT.closest("[data-pad-repeat]"))
      },
      XT = TT => {
        var wT;
        return null !== (wT = [...TT.querySelectorAll("[data-pad-back]")].find(YT.q)) && void 0 !== wT ? wT : null
      },
      UT = TT => {
        const wT = XT(TT);
        return !!wT && (ST(wT), !0)
      },
      lT = TT => {
        var wT, NT, dT, yT;
        return null !== (wT = null !== (NT = null !== (dT = TT.getAttribute("data-pad-key")) && void 0 !== dT ? dT : TT.getAttribute("href")) && void 0 !== NT ? NT : null === (yT = TT.querySelector("a[href]")) || void 0 === yT ? void 0 : yT.getAttribute("href")) && void 0 !== wT ? wT : null
      }
  },
  9081: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => rT,
      g: () => xT
    });
    var dT = NT(78);
    const yT = new WeakMap,
      rT = TT => {
        var wT;
        const NT = TT.closest("[data-pad-slider]");
        return NT && null !== (wT = yT.get(NT)) && void 0 !== wT ? wT : null
      },
      xT = (TT, wT) => {
        const NT = (0, dT.useRef)(wT);
        NT.current = wT, (0, dT.useEffect)((() => {
          if (TT.current) return ((TT, wT) => (yT.set(TT, wT), () => {
            yT.get(TT) === wT && yT.delete(TT)
          }))(TT.current, {
            adjust: TT => {
              NT.current.adjust(TT)
            },
            setFraction: TT => {
              NT.current.setFraction(TT)
            },
            endDrag: () => {
              NT.current.endDrag()
            }
          })
        }), [TT])
      }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);