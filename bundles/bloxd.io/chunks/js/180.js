export const id = 180;
export const ids = [180];
export const modules = {
  10326: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Qe
    });
    var Be = Pe(24),
      fe = Pe(1355),
      Ee = Pe(6159),
      Ne = Pe(1456);

    function Qe(ee) {
      let {
        note: Me
      } = ee;
      const {
        t: Pe
      } = (0, fe.A)(), {
        clientEscMenuOptions: Qe
      } = (0, Be.o)(["clientEscMenuOptions"]);
      return (0, Ne.jsx)(Ee.d, {
        label: Pe("touchSettings:actionButtons"),
        checked: Qe.touchActionButtons,
        onClick: ee => {
          Be.d.setClientEscMenuOptions({
            touchActionButtons: ee
          })
        },
        circleInfoText: Pe("touchSettings:actionButtonsInfo"),
        note: Me
      })
    }
  },
  10310: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => YP,
      g: () => WP
    });
    var Be = Pe(1355),
      fe = Pe(59),
      Ee = Pe(2329),
      Ne = Pe(2341),
      Qe = Pe(1251),
      Fe = Pe.n(Qe),
      ge = Pe(1702),
      Ue = Pe(24),
      Ke = Pe(105),
      ke = Pe(126),
      ie = Pe(6159),
      de = Pe(3529),
      me = Pe(282),
      Oe = Pe(2348),
      Re = Pe(2354),
      ue = Pe(10318),
      Ze = Pe(10326),
      Se = Pe(340),
      re = Pe(1456);
    const Ie = {
      floating: "settingsMenu:joystickFloating",
      fixed_shown: "settingsMenu:joystickFixed",
      fixed_hidden: "settingsMenu:joystickHidden"
    };
    var De = Pe(1729),
      be = Pe(10335),
      ve = Pe(3560),
      ne = Pe(3636);
    var Ae = Pe(10343);
    var ae = Pe(1605),
      oe = Pe(10346),
      we = Pe(1661),
      Je = Pe(1585),
      Xe = Pe(10350);

    function le(ee) {
      let {
        className: Me,
        keepPlace: Pe
      } = ee;
      return Pe ? (0, re.jsx)("div", {
        className: Fe()(Me, "Placeholder")
      }) : null
    }

    function Ge(ee) {
      let {
        id: Me,
        elements: Pe,
        actionButtons: fe,
        keyNames: Ee,
        className: Ne,
        keepPlace: Qe,
        onHidden: Fe
      } = ee;
      const {
        t: Ue
      } = (0, Be.A)();
      if (!Xe.j[Me].hide) return (0, re.jsx)(le, {
        className: Ne,
        keepPlace: Qe
      });
      const Ke = (0, ve.t)(Pe, Me);
      return (0, re.jsx)(ge.S, {
        className: Ne,
        ariaLabel: Ue(Ke ? "hudLayout:showElement" : "hudLayout:hideElement", {
          name: (0, Xe.z)(Me, fe, Ue, Ee)
        }),
        pressed: !Ke,
        onClick: () => {
          Fe(Me, !Ke)
        },
        children: (0, re.jsx)(Je.c, {
          name: Ke ? "eye-slash" : "eye"
        })
      })
    }

    function Ve(ee) {
      let {
        id: Me,
        elements: Pe,
        actionButtons: fe,
        keyNames: Ee,
        className: Ne,
        keepPlace: Qe,
        onlyWhenMoved: Fe,
        locked: Ue,
        onReset: Ke
      } = ee;
      const {
        t: ke
      } = (0, Be.A)(), ie = Xe.j[Me], de = (0, ve.O)(Pe[Me]);
      return !ie.move && !ie.scale || Fe && de ? (0, re.jsx)(le, {
        className: Ne,
        keepPlace: Qe
      }) : (0, re.jsx)(ge.S, {
        className: Ne,
        disabled: de || Ue,
        ariaLabel: ke("hudLayout:resetElement", {
          name: (0, Xe.z)(Me, fe, ke, Ee)
        }),
        analyticsClick: {
          id: "hud_layout.reset_element",
          value: Me
        },
        onClick: ee => {
          Fe && We(ee.currentTarget), Ke(Me)
        },
        children: (0, re.jsx)(Je.c, {
          name: "rotate-left"
        })
      })
    }

    function ye(ee) {
      let {
        id: Me,
        actionButtons: Pe,
        keyNames: fe,
        className: Ee,
        keepPlace: Ne,
        locked: Qe,
        lockable: Fe,
        onLocked: Ue
      } = ee;
      const {
        t: Ke
      } = (0, Be.A)();
      return Fe || Qe ? (0, re.jsx)(ge.S, {
        className: Ee,
        ariaLabel: Ke(Qe ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
          name: (0, Xe.z)(Me, Pe, Ke, fe)
        }),
        pressed: Qe,
        active: Qe,
        analyticsClick: {
          id: "hud_layout.edit",
          value: `${Qe?"unlock":"lock"}:${Me}`
        },
        onClick: () => {
          Ue(Me, !Qe)
        },
        children: (0, re.jsx)(Je.c, {
          name: Qe ? "lock" : "lock-open"
        })
      }) : (0, re.jsx)(le, {
        className: Ee,
        keepPlace: Ne
      })
    }

    function Le(ee) {
      let {
        className: Me,
        open: Pe,
        name: fe,
        onToggle: Ee
      } = ee;
      const {
        t: Ne
      } = (0, Be.A)();
      return (0, re.jsx)(ge.S, {
        className: Me,
        ariaLabel: Ne(Pe ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
          name: fe
        }),
        pressed: Pe,
        analyticsClick: {
          id: "hud_layout.children",
          value: Pe ? "close" : "open"
        },
        onClick: () => {
          Ee(!Pe)
        },
        children: (0, re.jsx)(Je.c, {
          name: Pe ? "angle-up" : "angle-down"
        })
      })
    }

    function Ce(ee, Me) {
      var Pe;
      ee.contains(document.activeElement) && Me.focus({
        preventScroll: !0
      }), null === (Pe = (0, we.f)()) || void 0 === Pe || Pe.handOverPadFocus(ee, Me)
    }

    function We(ee) {
      const Me = ee.closest("[data-hud-row]"),
        Pe = null === Me || void 0 === Me ? void 0 : Me.querySelector(".HudElementRowName");
      return !(!Me || !Pe) && (Ce(Me, Pe), !0)
    }
    const Ye = "button:not(:disabled), [role=button]:not([aria-disabled='true'])";

    function Te(ee, Me) {
      return "joystick" === ee && !Me
    }

    function xe() {
      const {
        t: ee
      } = (0, Be.A)();
      return (0, re.jsx)(ge.S, {
        className: "HudFixJoystickButton",
        analyticsClick: {
          id: "hud_layout.fix_joystick"
        },
        onClick: ee => {
          const Me = ee.currentTarget;
          if (!We(Me)) {
            const ee = function(ee) {
              var Me, Pe;
              const Be = [ee.previousElementSibling, ee.nextElementSibling].find((ee => ee instanceof HTMLElement && ee.matches(Ye)));
              return null !== (Me = null !== Be && void 0 !== Be ? Be : null === (Pe = ee.closest(".HudLayoutSidePanel, .HudFullScreenToolbar")) || void 0 === Pe ? void 0 : Pe.querySelector(`:is(${Ye}):not(.HudFixJoystickButton)`)) && void 0 !== Me ? Me : null
            }(Me);
            ee && Ce(Me, ee)
          }
          Ue.d.setClientEscMenuOptions({
            joystickMode: "fixed_shown"
          })
        },
        children: ee("hudLayout:fixJoystick")
      })
    }
    var He = Pe(80),
      qe = Pe(1442),
      ze = Pe(4539),
      pe = Pe(4009),
      ce = Pe(10352),
      je = Pe(10361),
      se = Pe(3624),
      he = Pe(3645),
      te = Pe(4601),
      eM = Pe(349),
      MM = Pe(10365);
    const PM = ee => ({
      [Xe.g]: ee
    });

    function BM(ee) {
      let {
        id: Me,
        slot: Pe,
        icon: Be,
        label: Ee,
        hidden: Ne,
        className: Qe,
        face: ge
      } = ee;
      const Ue = (0, fe.useRef)(null);
      return (0, fe.useLayoutEffect)((() => {
        ge && Ue.current && (0, MM.l)(Ue.current, ge)
      }), [ge]), (0, re.jsxs)("div", {
        className: Fe()("TouchKeyHit", `TouchSlot${Pe}`, Qe, {
          HudPreviewGhost: Ne.has(Me)
        }),
        ...PM(Me),
        children: [ge && (0, re.jsx)("div", {
          ref: Ue,
          className: Fe()("TouchKey", {
            Labelled: ge.classList.contains("Labelled")
          })
        }), !ge && (0, re.jsxs)("div", {
          className: Fe()("TouchKey", {
            Labelled: void 0 !== Ee
          }),
          children: [Be && (0, re.jsx)(Je.c, {
            name: Be
          }), void 0 !== Ee && (0, re.jsx)("span", {
            className: "TouchKeyLabel",
            children: Ee
          })]
        })]
      })
    }

    function fM(ee) {
      let {
        item: Me,
        selected: Pe
      } = ee;
      const Be = (0, fe.useRef)(null);
      return (0, fe.useLayoutEffect)((() => {
        Be.current && (0, MM.l)(Be.current, Me)
      }), [Me]), (0, re.jsx)("div", {
        ref: Be,
        className: Fe()("InvenItem", {
          Selected: Pe
        })
      })
    }
    const EM = {
        emotes: "face-smile",
        perspective: "video",
        scoreboard: "list",
        tasks: "bars",
        cosmetics: "shirt",
        invite: "user-plus",
        settings: "gear"
      },
      NM = ee => void 0 === ee ? {} : {
        style: {
          "--parked": ee
        }
      };

    function QM(ee) {
      let {
        id: Me,
        hidden: Pe,
        parked: Be,
        unslotted: fe = !1
      } = ee;
      return (0, re.jsx)("div", {
        className: Fe()("TopRightIcon", he.o[Me], {
          HudPreviewGhost: Pe.has(Me),
          [se.e]: void 0 !== Be,
          [se.f]: fe
        }),
        ...NM(Be),
        children: (0, re.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          ...PM(Me),
          children: (0, re.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, re.jsx)(Je.c, {
              name: EM[Me]
            })
          })
        })
      })
    }

    function FM(ee) {
      let {
        portraitPhone: Me,
        icons: Pe,
        pinnedIcons: Be,
        hidden: Ee,
        moved: Ne,
        trayState: Qe
      } = ee;
      const ge = Me ? (0, se.B)(Pe) : [],
        Ue = Pe.filter((ee => "settings" === ee)),
        Ke = Pe.filter((ee => "settings" !== ee && !ge.includes(ee))).reverse(),
        ke = ge.length > 0 && "gone" === Qe,
        ie = [...Ue, ...ke ? ["tray"] : [], ...Ke].filter((ee => "tray" === ee || Ee.has(ee) && !Ne.has(ee))),
        de = ee => {
          const Me = ie.indexOf(ee);
          return Me < 0 ? void 0 : Me
        },
        me = (ee, Me) => (0, re.jsx)(QM, {
          id: ee,
          hidden: Ee,
          parked: Me ? de(ee) : void 0,
          unslotted: Me && Ee.has(ee) && Ne.has(ee)
        }, ee);
      return (0, re.jsxs)("div", {
        className: Fe()("TopRightIcons TouchInGame", {
          Column: Me
        }),
        children: [Ue.map((ee => me(ee, !0))), ge.length > 0 && (0, re.jsxs)("div", {
          className: Fe()("TopRightIcon TopRightTrayToggle Open", {
            [se.e]: ke
          }),
          ...NM(de("tray")),
          children: [(0, re.jsx)("div", {
            className: Fe()("UiItemIcon SmallTextBold", {
              HudPreviewGhost: "filled" !== Qe
            }),
            children: (0, re.jsx)("div", {
              className: "ScaleOnHover",
              children: (0, re.jsx)(Je.c, {
                name: "ellipsis"
              })
            })
          }), (0, re.jsx)("div", {
            className: "TopRightTray",
            children: ge.map((ee => me(ee, !1)))
          })]
        }), Ke.map((ee => (0, re.jsxs)(fe.Fragment, {
          children: ["perspective" === ee && null !== Be.rightOfCamera && (0, re.jsx)(gM, {
            icon: Be.rightOfCamera
          }), me(ee, !0)]
        }, ee))), null !== Be.leftEnd && (0, re.jsx)(gM, {
          icon: Be.leftEnd
        })]
      })
    }

    function gM(ee) {
      let {
        icon: Me
      } = ee;
      return (0, re.jsx)("div", {
        className: "TopRightIcon",
        children: (0, re.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          children: (0, re.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, re.jsx)(Je.c, {
              name: Me
            })
          })
        })
      })
    }

    function UM(ee) {
      let {
        next: Me,
        hidden: Pe
      } = ee;
      return (0, re.jsx)("div", {
        className: Fe()("HotBarArrow", Me ? "Next" : "Previous", {
          HudPreviewGhost: Pe
        }),
        ...PM("arrows"),
        children: (0, re.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          children: (0, re.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, re.jsx)(Je.c, {
              name: Me ? "caret-right" : "caret-left"
            })
          })
        })
      })
    }

    function KM() {
      return (0, re.jsx)("div", {
        className: "SocialBarContainer",
        children: (0, re.jsx)("div", {
          className: "SocialBarOuter",
          children: (0, re.jsx)("div", {
            className: "SocialBar",
            children: (0, re.jsx)("div", {
              className: "CondensedSocialBarInner",
              children: (0, re.jsx)("div", {
                className: "CondensedSectionsContainer",
                children: (0, re.jsxs)("div", {
                  className: "CondensedSections",
                  children: [(0, re.jsxs)("div", {
                    className: "CondensedSection CondensedSectionFriendRequests",
                    children: [(0, re.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, re.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, re.jsx)(Je.c, {
                        name: "user-clock"
                      })
                    })]
                  }), (0, re.jsx)("div", {
                    className: "SocialBarDividerContainer",
                    children: (0, re.jsx)("div", {
                      className: "SocialBarDivider"
                    })
                  }), (0, re.jsxs)("div", {
                    className: "CondensedSection CondensedSectionOnlineFriends",
                    children: [(0, re.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, re.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, re.jsx)(Je.c, {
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
    const kM = [{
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

    function iM(ee) {
      let {
        ghost: Me
      } = ee;
      const {
        t: Pe
      } = (0, Be.A)();
      return (0, re.jsx)("div", {
        className: Fe()("EffectInfosWrapper", {
          HudPreviewGhost: Me
        }),
        ...PM("effects"),
        children: kM.map((ee => {
          let {
            icon: Me,
            labelKey: Be,
            level: fe,
            leftMs: Ee
          } = ee;
          return (0, re.jsxs)("div", {
            className: "EffectInfo",
            children: [(0, re.jsx)("span", {
              className: "EffectInfoIcon HudPreviewEffectIcon",
              children: (0, re.jsx)(Je.c, {
                name: Me
              })
            }), (0, re.jsxs)("div", {
              className: Fe()("EffectInfoRightSide", {
                Untimed: null === Ee
              }),
              children: [(0, re.jsxs)("div", {
                className: "EffectInfoNameWrapper",
                children: [(0, re.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: Pe(Be)
                }), fe > 1 && (0, re.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: (0, eM.N)(fe)
                })]
              }), null !== Ee && (0, re.jsx)("div", {
                className: "EffectInfoDuration SmallTextLight",
                children: (0, eM.cb)(Ee)
              })]
            })]
          }, Be)
        }))
      })
    }
    const dM = {
        J: "JumpKey",
        C: "CrouchKey"
      },
      mM = {
        P: {
          icon: "crosshairs",
          labelKey: "touchKeys:scope"
        },
        X: {
          icon: "feather-pointed",
          labelKey: "touchKeys:fly"
        }
      },
      OM = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      RM = {
        0: "swords",
        1: "hammer",
        2: "cube",
        3: "cubes",
        5: "cookie"
      };

    function uM(ee) {
      let {
        presence: Me,
        portraitPhone: Pe,
        hidden: fe,
        actionButtons: Ee,
        joystickFixed: Ne,
        keysAbove: Qe,
        auraBar: ge,
        trayState: Ue,
        moved: ke
      } = ee;
      const {
        t: ie
      } = (0, Be.A)(), {
        faces: de,
        items: me
      } = Me, Oe = ee => ({
        HudPreviewGhost: (0, Xe.G)(ee).some((ee => fe.has(ee)))
      });
      return (0, re.jsxs)("div", {
        className: "InGameUi HudPreviewInGameUi",
        children: [(0, re.jsx)("div", {
          className: "InGameHeaderContainer Touchscreen",
          children: (0, re.jsxs)("div", {
            className: "InGameHeader",
            children: [(0, re.jsx)("div", {
              className: "InGameHeaderLogo",
              children: "bloxd.io"
            }), (0, re.jsx)("div", {
              className: "InGameHeaderSpacer"
            }), (0, re.jsx)("div", {
              className: "InGameHeaderGameName",
              children: ie("hudLayout:previewGameName")
            })]
          })
        }), (0, re.jsx)("div", {
          className: "TopLeftElements",
          children: (0, re.jsx)("div", {
            className: "InGameHeaderAndChat",
            children: (0, re.jsxs)("div", {
              className: "Chat",
              children: [(0, re.jsx)("div", {
                className: "ChatMessages HideScrollbar",
                children: [ie("hudLayout:previewChatLine"), ie("hudLayout:previewChatJoined", {
                  name: "Arthur"
                }), ie("hudLayout:previewChatJoined", {
                  name: "Alex"
                })].map((ee => (0, re.jsx)("div", {
                  className: "MessageWrapper",
                  children: (0, re.jsx)("div", {
                    className: "TextFromServer",
                    children: (0, re.jsx)("div", {
                      className: "IndividualText",
                      children: ee
                    })
                  })
                }, ee)))
              }), (0, re.jsxs)("div", {
                className: "ChatIcons",
                children: [(0, re.jsx)("button", {
                  type: "button",
                  tabIndex: -1,
                  className: Fe()("ChatIconWrapper SmallTextLight", Oe("chat")),
                  ...PM("chat"),
                  children: (0, re.jsx)(Je.c, {
                    name: "comment-dots",
                    className: "ChatIcon"
                  })
                }), (0, re.jsx)("div", {
                  className: "QuickChat",
                  children: (0, re.jsx)("button", {
                    type: "button",
                    tabIndex: -1,
                    className: Fe()("QuickChatIconWrapper SmallTextLight", Oe("quickChat")),
                    ...PM("quickChat"),
                    children: (0, re.jsx)(Je.c, {
                      name: "comment-smile",
                      className: "QuickChatIcon"
                    })
                  })
                })]
              })]
            })
          })
        }), (0, re.jsx)("div", {
          className: "RightElements RightElementsTouchscreen",
          children: (0, re.jsxs)("div", {
            className: "TopRightElements",
            children: [(0, re.jsx)("div", {
              className: "TopRightElementsLeft",
              children: (0, re.jsx)("div", {
                className: "TopRightIconsContainer",
                ...PM("menu"),
                children: (0, re.jsx)(FM, {
                  portraitPhone: Pe,
                  icons: Me.rowIcons,
                  pinnedIcons: Me.pinnedIcons,
                  hidden: fe,
                  trayState: Ue,
                  moved: ke
                })
              })
            }), Ke.featureFlags.useSocialFeatures && (0, re.jsx)("div", {
              className: "TopRightElementsRight",
              children: (0, re.jsx)(KM, {})
            })]
          })
        }), (0, re.jsx)("div", {
          className: "HudPreviewCrosshair"
        }), (0, re.jsx)("div", {
          className: "TouchInteractHit HudPreviewInteract",
          children: (0, re.jsxs)("div", {
            className: "TouchInteractKey",
            ...PM("interact"),
            children: [(0, re.jsx)("div", {
              className: "TouchInteractIcon",
              children: (0, re.jsx)(Je.c, {
                name: "hand-back-point-up"
              })
            }), (0, re.jsx)("div", {
              children: ie("hudLayout:previewInteract")
            })]
          })
        }), (0, re.jsx)("div", {
          className: "BottomCentre",
          children: (0, re.jsxs)("div", {
            className: "BottomElements",
            children: [(0, re.jsx)("div", {
              className: "BottomLeftElements Touch",
              children: (0, re.jsx)(iM, {
                ghost: fe.has("effects")
              })
            }), (0, re.jsxs)("div", {
              className: "BottomMiddleElements",
              children: [(0, re.jsx)("div", {
                className: "BottomScreenStatBarList",
                ...PM("hotbar"),
                children: (0, re.jsx)("div", {
                  className: "BottomScreenStatBarWrapper",
                  children: (0, re.jsxs)("div", {
                    className: "BottomScreenStatBarBackground",
                    children: [(0, re.jsx)("div", {
                      className: "BottomScreenStatBar HealthBar",
                      style: {
                        transform: "scaleX(0.8)",
                        transformOrigin: "left center"
                      }
                    }), (0, re.jsxs)("div", {
                      className: "BottomScreenStatBarText SmallTextBold",
                      children: [(0, re.jsx)(Je.c, {
                        name: "heart"
                      }), " 80/100"]
                    })]
                  })
                })
              }), ge && (0, re.jsxs)("div", {
                className: "AuraBarWrapper",
                children: [(0, re.jsxs)("div", {
                  className: "AuraBarLabel SmallTextBold",
                  children: [(0, re.jsx)("img", {
                    className: "AuraBarLabelImage",
                    src: (0, te.h)("glint"),
                    alt: ""
                  }), (0, re.jsx)("div", {
                    className: "AuraBarLabelText",
                    children: "0"
                  })]
                }), (0, re.jsx)("div", {
                  className: "AuraBar",
                  children: (0, re.jsx)("div", {
                    className: "AuraBarBackground",
                    style: {
                      width: "40%"
                    }
                  })
                })]
              }), (0, re.jsx)("div", {
                className: "HotBarRow",
                children: (0, re.jsx)("div", {
                  className: Fe()("HotBarContainer Touch", {
                    KeysAbove: Qe
                  }),
                  children: (0, re.jsxs)("div", {
                    className: "HotBar",
                    ...PM("hotbar"),
                    children: [(0, re.jsxs)("div", {
                      className: Fe()("TouchInventoryKeys", {
                        NoAuraBar: !ge
                      }),
                      children: [(0, re.jsx)("div", {
                        className: Fe()("TouchInventoryKey ShopKey", Oe("shop"), {
                          Hidden: !Me.shop
                        }),
                        ...PM("shop"),
                        children: (0, re.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, re.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, re.jsx)(Je.c, {
                              name: "cart-shopping"
                            })
                          })
                        })
                      }), (0, re.jsx)("div", {
                        className: Fe()("TouchInventoryKey BagKey", Oe("bag"), {
                          Hidden: !Me.bag
                        }),
                        ...PM("bag"),
                        children: (0, re.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, re.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, re.jsx)(Je.c, {
                              name: "backpack"
                            })
                          })
                        })
                      })]
                    }), (0, re.jsx)(UM, {
                      next: !1,
                      hidden: fe.has("arrows")
                    }), (0, re.jsxs)("div", {
                      className: "HotBarGameItemsContainer",
                      children: [null !== me && me.map(((ee, Me) => (0, re.jsx)(fM, {
                        item: ee,
                        selected: ee.classList.contains("Selected")
                      }, Me))), null === me && OM.map((ee => {
                        const Me = RM[ee];
                        return (0, re.jsx)("div", {
                          className: Fe()("InvenItem", {
                            Selected: 0 === ee
                          }),
                          children: Me && (0, re.jsx)("div", {
                            className: "HudPreviewItem",
                            children: (0, re.jsx)(Je.c, {
                              name: Me
                            })
                          })
                        }, ee)
                      }))]
                    }), (0, re.jsx)(UM, {
                      next: !0,
                      hidden: fe.has("arrows")
                    })]
                  })
                })
              })]
            }), (0, re.jsx)("div", {
              className: "BottomRightElements",
              children: (0, re.jsxs)("div", {
                className: "TouchComponentsButtons",
                children: [null !== de && MM.g.map((ee => {
                  const Me = de[ee];
                  return Me && (0, re.jsx)(BM, {
                    id: MM.d[ee],
                    slot: ee,
                    face: Me,
                    className: dM[ee],
                    hidden: fe
                  }, ee)
                })), (0, MM.p)(Me, Ee).map((ee => (0, re.jsx)(BM, {
                  id: MM.d[ee],
                  slot: ee,
                  icon: mM[ee].icon,
                  label: ie(mM[ee].labelKey),
                  className: "HudPreviewContextSlot",
                  hidden: fe
                }, ee))), null === de && (0, re.jsxs)(re.Fragment, {
                  children: [(0, re.jsx)(BM, {
                    id: "jump",
                    slot: "J",
                    icon: "arrow-up-from-line",
                    className: "JumpKey",
                    hidden: fe
                  }), (0, re.jsx)(BM, {
                    id: "crouch",
                    slot: "C",
                    icon: "arrow-down-to-line",
                    className: "CrouchKey",
                    hidden: fe
                  }), Ee && (0, re.jsxs)(re.Fragment, {
                    children: [(0, re.jsx)(BM, {
                      id: "attack",
                      slot: "A",
                      icon: "swords",
                      hidden: fe
                    }), (0, re.jsx)(BM, {
                      id: "use",
                      slot: "U",
                      icon: "hand-back-point-up",
                      hidden: fe
                    })]
                  }), (0, MM.k)(Ee).map((ee => (0, re.jsx)(BM, {
                    id: MM.d[ee],
                    slot: ee,
                    icon: mM[ee].icon,
                    label: ie(mM[ee].labelKey),
                    hidden: fe
                  }, ee))), (0, re.jsx)(BM, {
                    id: "game",
                    slot: "G",
                    icon: "bolt",
                    hidden: fe
                  }), (0, re.jsx)(BM, {
                    id: "zoom",
                    slot: "Z",
                    icon: "magnifying-glass-plus",
                    hidden: fe
                  }), (0, re.jsx)(BM, {
                    id: "drop",
                    slot: "D",
                    icon: "hand-holding-box",
                    hidden: fe
                  })]
                })]
              })
            })]
          })
        }), (0, re.jsxs)("div", {
          className: "TouchMovementWrapper",
          children: [(0, re.jsx)("div", {
            className: "JoystickZone HudPreviewJoystickZone",
            children: (0, re.jsxs)("div", {
              className: Fe()("Joystick Resting HudPreviewJoystick", {
                Floating: !Ne
              }),
              ...PM("joystick"),
              children: [(0, re.jsx)("div", {
                className: "JoystickBase"
              }), (0, re.jsx)("div", {
                className: "JoystickKnob"
              })]
            })
          }), Me.sprint && (0, re.jsx)("div", {
            className: Fe()("TouchSprintHit", Oe("sprint"), {
              AtHome: !Ne
            }),
            ...PM("sprint"),
            children: (0, re.jsx)("div", {
              className: "TouchKey TouchSprintKey Lit",
              children: (0, re.jsx)(Je.c, {
                name: "person-running"
              })
            })
          })]
        })]
      })
    }

    function ZM() {
      const [ee, Me] = (0, fe.useState)({}), Pe = (0, fe.useCallback)((ee => {
        Me((Me => [...new Set([...Object.keys(Me), ...Object.keys(ee)])].every((Pe => Me[Pe] === ee[Pe])) ? Me : ee))
      }), []);
      return [ee, Pe]
    }
    const SM = .05;

    function rM(ee) {
      var Me;
      let {
        selected: Pe,
        layout: fe,
        actionButtons: Ee,
        keyNames: Ne,
        overlaps: Qe,
        scaleCaps: Ue,
        joystickFixed: Ke,
        onScale: ke,
        onHidden: ie,
        onReset: de,
        locked: me,
        lockable: Oe,
        onLocked: Re,
        extra: ue
      } = ee;
      const {
        t: Ze
      } = (0, Be.A)(), Se = Pe ? Xe.j[Pe] : null, Ie = null !== Pe && me.has(Pe), De = Pe ? (0, ve.F)(fe.hudElements, Pe)[2] : 1, be = null !== (Me = Pe && Ue[Pe]) && void 0 !== Me ? Me : ve.k, ne = ee => {
        Pe && ke(Pe, Math.min(be, Math.round(100 * (De + .1 * ee)) / 100))
      };
      return (0, re.jsxs)(re.Fragment, {
        children: [(0, re.jsxs)("div", {
          className: Fe()("HudQuickName SmallTextBold", {
            Overlap: Qe.length > 0
          }),
          children: [Qe.length > 0 && (0, re.jsx)(Je.c, {
            name: "triangle-exclamation"
          }), Se ? (0, Xe.z)(Se.id, Ee, Ze, Ne) : Ze("hudLayout:fullScreenHint"), Qe.length > 0 && (0, re.jsx)("span", {
            className: "HudQuickOverlap",
            children: Ze("hudLayout:overlapsShort", {
              names: (0, Xe.x)(Qe, Ee, Ze, Ne)
            })
          })]
        }), (null === Se || void 0 === Se ? void 0 : Se.scale) && (0, re.jsxs)("div", {
          className: "HudQuickSize",
          children: [(0, re.jsx)(ge.S, {
            disabled: Ie || De <= ve.m,
            ariaLabel: Ze("hudLayout:smaller"),
            onClick: () => {
              ne(-1)
            },
            children: (0, re.jsx)(Je.c, {
              name: "minus"
            })
          }), (0, re.jsx)("span", {
            className: "HudQuickSizeValue",
            children: `${Math.round(100*De)}%`
          }), (0, re.jsx)(ge.S, {
            disabled: Ie || De >= be,
            ariaLabel: Ze("hudLayout:larger"),
            onClick: () => {
              ne(1)
            },
            children: (0, re.jsx)(Je.c, {
              name: "plus"
            })
          })]
        }), (Se || ue) && (0, re.jsxs)("div", {
          className: "HudQuickActions",
          children: [Se && (0, re.jsxs)(re.Fragment, {
            children: [(0, re.jsx)(ye, {
              id: Se.id,
              actionButtons: Ee,
              keyNames: Ne,
              locked: Ie,
              lockable: Oe(Se.id),
              onLocked: Re
            }), (0, re.jsx)(Ge, {
              id: Se.id,
              elements: fe.hudElements,
              actionButtons: Ee,
              keyNames: Ne,
              onHidden: ie
            }), (0, re.jsx)(Ve, {
              id: Se.id,
              elements: fe.hudElements,
              actionButtons: Ee,
              keyNames: Ne,
              locked: Ie,
              onReset: de
            }), Te(Se.id, Ke) && (0, re.jsx)(xe, {})]
          }), ue]
        })]
      })
    }
    var IM = Pe(1266),
      DM = Pe(5385);
    const bM = "HudPreviewDoc",
      vM = {
        hotbar: "TouchHotbar",
        keysAbove: "TouchHotbarKeysAbove",
        hasShop: "TouchHotbarHasShop",
        hasBag: "TouchHotbarHasBag"
      },
      nM = new Set([bM, ...Object.values(vM)]),
      AM = new Set(ve.A.map(he.B)),
      aM = new Set(he.k),
      oM = 'style, link[rel="stylesheet"]';

    function wM(ee, Me, Pe, Be) {
      const fe = new Map,
        Ee = new Set,
        Ne = new URL(ee.baseURI).origin,
        Qe = Me => {
          var Pe;
          if ("LINK" !== Me.nodeName) return !0;
          const Be = null === (Pe = Me.getAttribute("href")) || void 0 === Pe ? void 0 : Pe.trim();
          if (!Be) return !1;
          try {
            return new URL(Be, ee.baseURI).origin === Ne
          } catch {
            return !1
          }
        };
      let Fe = null;
      const ge = () => {
          Fe !== (0 === Ee.size) && (Fe = 0 === Ee.size, null === Be || void 0 === Be || Be(Fe))
        },
        Ue = ee => {
          const Me = ee.cloneNode(!0);
          if ("LINK" === Me.tagName) {
            Ee.add(Me);
            const ee = () => {
              Ee.delete(Me), ge()
            };
            Me.addEventListener("load", ee), Me.addEventListener("error", ee), Pe && Me.addEventListener("load", Pe)
          }
          return Me
        },
        Ke = () => {
          const Be = function(ee) {
              const Me = [...ee.body.children].filter((ee => ee.matches(oM)));
              return [...ee.head.querySelectorAll(oM), ...Me]
            }(ee).filter(Qe),
            Ne = new Set(Be);
          for (const [ee, Me] of fe) Ne.has(ee) || (Me.remove(), fe.delete(ee), Ee.delete(Me));
          let Fe = null;
          for (let ee = Be.length - 1; ee >= 0; ee--) {
            const Ee = Be[ee];
            let Ne = fe.get(Ee);
            Ne ? "STYLE" === Ee.tagName && Ne.textContent !== Ee.textContent && (Ne.textContent = Ee.textContent, null === Pe || void 0 === Pe || Pe()) : (Ne = Ue(Ee), fe.set(Ee, Ne), Me.head.insertBefore(Ne, Fe)), Fe = Ne
          }
          ge()
        };
      Ke();
      const ke = new MutationObserver(Ke);
      return ke.observe(ee.head, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), ke.observe(ee.body, {
        childList: !0
      }), () => {
        ke.disconnect()
      }
    }

    function JM(ee, Me, Pe) {
      let {
        keysAbove: Be
      } = Pe;
      const fe = [...ee.documentElement.classList].filter((ee => !nM.has(ee) && !aM.has(ee))),
        Ee = [...Me.documentElement.classList].filter((ee => aM.has(ee))),
        Ne = [bM, vM.hotbar, vM.hasShop, vM.hasBag];
      Be && Ne.push(vM.keysAbove), Me.documentElement.className = [...fe, ...Ne, ...Ee].join(" ")
    }
    const XM = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"];

    function lM(ee, Me, Pe, Be, fe) {
      const Ee = (0, ve.D)(Pe, Be, "joystick"),
        Ne = (0, he.D)((0, he.R)(Pe, Be, fe), Be),
        Qe = Ne.classes.filter((ee => !AM.has(ee))),
        Fe = Me.documentElement,
        ge = Pe.hudLayouts[Be].hudSafe,
        Ue = (0, he.I)(ge, window.innerWidth, window.innerHeight, GM(), ge ? (0, he.S)(Me) : 0);
      (0, he.U)({
        ...Ne,
        classes: Qe
      }, {
        vars: Fe,
        safe: Fe,
        classes: Fe
      }), Fe.style.setProperty("--preview-joystick-shift-left", `${Ue[3]}px`), Fe.style.setProperty("--preview-joystick-shift-bottom", `${Ue[2]}px`), Fe.style.setProperty("--preview-joystick-scale", String(Ee[2])), (0, DM.f)(Fe, Me, Pe, Be);
      for (const Ke of XM) Fe.style.setProperty(Ke, ee.documentElement.style.getPropertyValue(Ke) || "0px")
    }

    function GM() {
      return (0, he.N)(Ue.d.get("notchSize"), window.innerWidth, window.innerHeight)
    }

    function VM(ee) {
      return (0, he.x)(GM(), (0, he.S)(ee))
    }

    function yM(ee, Me, Pe) {
      const Be = ee.documentElement.style,
        fe = (0, he.L)(Me),
        Ee = Be.getPropertyValue(fe);
      try {
        return Pe((ee => {
          Be.setProperty(fe, String(ee))
        }))
      } finally {
        "" === Ee ? Be.removeProperty(fe) : Be.setProperty(fe, Ee)
      }
    }

    function LM(ee, Me) {
      const [Pe, Be] = yM(ee, "hotbar", (Me => {
        const Pe = Pe => {
          var Be, fe;
          return Me(Pe), null !== (Be = null === (fe = ee.querySelector(".HotBarGameItemsContainer")) || void 0 === fe ? void 0 : fe.getBoundingClientRect().width) && void 0 !== Be ? Be : 0
        };
        return [Pe(1), Pe(ve.k)]
      }));
      return Pe <= 0 ? ve.k : Math.min(ve.k, Math.max(1, Math.floor(Be / Pe / Me + 1e-6) * Me))
    }
    const CM = 3,
      WM = .5,
      YM = ee => ee.right - ee.left;
    const TM = (ee, Me) => Math.abs((0, ce.e)(ee).x - (0, ce.e)(Me).x) + Math.abs((0, ce.e)(ee).y - (0, ce.e)(Me).y) + Math.abs(YM(ee) - YM(Me));

    function xM(ee, Me, Pe, Be, fe) {
      let {
        canKeep: Ee = () => !0,
        passes: Ne = CM,
        before: Qe
      } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
      const Fe = Me.hudLayouts[Pe].hudLocked.filter(Ee);
      if (0 === Fe.length) return Me;
      const ge = [...Xe.c].filter((Be => !Fe.includes(Be) && (0, ve.D)(ee, Pe, Be).join() === (0, ve.D)(Me, Pe, Be).join())),
        Ue = ee => {
          const Me = (0, ce.O)(ge.flatMap((Me => ee[Me] ? [ee[Me]] : [])));
          return {
            ...ee,
            cluster: null !== Me && void 0 !== Me ? Me : void 0
          }
        };
      let Ke = null;
      const ke = ee => {
          Ke = ee;
          const Me = fe(ee);
          return Me && {
            ...Me,
            boxes: Ue(Me.boxes)
          }
        },
        ie = Qe ? {
          ...Qe,
          boxes: Ue(Qe.boxes)
        } : ke(ee),
        de = ie && ke(Me);
      if (!ie || !de) return Me;
      const me = ie.boxes;
      let Oe = de.boxes;
      const Re = ie.keysAbove !== de.keysAbove,
        ue = Re || Boolean(ie.shopAlone) !== Boolean(de.shopAlone),
        Ze = new Set(Fe.filter((ee => !(0, Xe.A)(ee) || !("bag" === ee ? Re : ue))));
      let Se = Me;
      for (let De = 0; De < Ne && Ze.size > 0; De++) {
        var re, Ie;
        const ee = new Map;
        for (const Me of Ze) {
          const fe = me[Me],
            Ee = Oe[Me],
            Ne = fe && Ee ? HM(Me, (0, ve.D)(Se, Pe, Me), fe, Ee, Be) : null;
          Ne ? ee.set(Me, Ne) : Ze.delete(Me)
        }
        if (0 === ee.size) break;
        let fe = Se;
        for (const [Me, Be] of ee) fe = (0, ve.ob)(fe, Pe, Me, Be);
        const Ee = null === (re = ke(fe)) || void 0 === re ? void 0 : re.boxes;
        if (!Ee) return Me;
        let Ne = Se;
        for (const [Me, Be] of ee) {
          const ee = Ee[Me];
          ee && TM(me[Me], ee) < TM(me[Me], Oe[Me]) - WM ? Ne = (0, ve.ob)(Ne, Pe, Me, Be) : Ze.delete(Me)
        }
        if (Ne === Se) break;
        const Qe = [...ee.keys()].every((ee => Ze.has(ee)));
        Se = Qe ? fe : Ne;
        const Fe = Qe ? Ee : null === (Ie = ke(Se)) || void 0 === Ie ? void 0 : Ie.boxes;
        if (!Fe) return Me;
        Oe = Fe
      }
      return Ke !== Se && fe(Se), Se
    }

    function HM(ee, Me, Pe, Be, fe) {
      let [Ee, Ne, Qe] = Me;
      const Fe = ve.w[ee],
        ge = {};
      Fe.scale && YM(Be) > 0 && Math.abs(YM(Pe) - YM(Be)) > WM && (ge.scale = Math.max(ve.m, Math.min(ve.k, Qe * YM(Pe) / YM(Be))));
      const Ue = (0, ce.e)(Pe).x - (0, ce.e)(Be).x,
        Ke = (0, ce.e)(Pe).y - (0, ce.e)(Be).y;
      return Fe.move && (Math.abs(Ue) > WM || Math.abs(Ke) > WM) && (ge.dx = Ee + Ue / fe.width, ge.dy = Ne + Ke / fe.height), void 0 === ge.scale && void 0 === ge.dx ? null : ge
    }
    let qM = 0;

    function zM() {
      return qM > 0
    }
    const pM = ee => 0 === ee.dx && 0 === ee.dy,
      cM = .001,
      jM = ee => Math.abs(ee.dx) >= 5e-4 || Math.abs(ee.dy) >= 5e-4 ? ee : {
        dx: ee.dx,
        dy: ee.dy < 0 ? -.001 : cM
      };

    function sM(ee) {
      let {
        preview: Me,
        stageRef: Pe,
        ringRef: Be,
        centreLineRef: Ee,
        snapCentre: Ne,
        ready: Qe,
        measure: Fe,
        k: ge,
        viewport: Ue,
        boxes: Ke,
        pieces: ke,
        selected: ie,
        insets: de,
        layout: me,
        canMove: Oe,
        onSelect: Re,
        onMove: ue
      } = ee;
      const Ze = (0, fe.useRef)(null),
        Se = (0, fe.useCallback)((() => null !== Ze.current), []),
        re = (ee, Me) => {
          if (!Me) return null;
          const Pe = (0, ce.e)(ee.origin),
            Be = (0, ce.e)(Me),
            fe = (ee.to.dx - ee.from.dx) * Ue.width,
            Ee = (ee.to.dy - ee.from.dy) * Ue.height,
            Ne = Me.right - Me.left,
            Qe = Me.bottom - Me.top;
          return {
            skew: {
              x: Be.x - Pe.x - fe,
              y: Be.y - Pe.y - Ee
            },
            box: {
              left: Pe.x - Ne / 2,
              top: Pe.y - Qe / 2,
              right: Pe.x + Ne / 2,
              bottom: Pe.y + Qe / 2
            }
          }
        },
        Ie = (ee, Pe) => {
          var fe;
          const Ne = Ze.current;
          if (!Ne || Ne.pointerId !== ee.pointerId) return;
          Ze.current = null, null === (fe = Ee.current) || void 0 === fe || fe.classList.remove("Shown", "Snapped");
          const Qe = Be.current;
          if (Qe && null !== Ne.ringStyle && Qe.setAttribute("style", Ne.ringStyle), Pe && Ne.moved) {
            const ee = pM(Ne.to) ? null : Fe(Ne.id),
              Me = ee ? (0, ce.M)(ee, (0, ce.I)(Ue.width, Ue.height, de)) : {
                x: 0,
                y: 0
              },
              Pe = {
                dx: Ne.to.dx + Me.x / Ue.width,
                dy: Ne.to.dy + Me.y / Ue.height
              },
              Be = pM(Ne.to) ? Pe : jM(Pe);
            ue(Ne.id, Be.dx, Be.dy)
          } else Me(Ne.id, null), Pe && Ne.tapPick && Re(Ne.tapPick)
        };
      return {
        busy: Se,
        handlers: {
          onPointerDown: ee => {
            var Me;
            if (!Qe || Ze.current || !ee.target.closest(".HudPreviewHandle")) return;
            const Be = Pe.current.getBoundingClientRect(),
              fe = {
                x: (ee.clientX - Be.left) / ge,
                y: (ee.clientY - Be.top) / ge
              },
              Ee = (0, ce.E)(fe, ke, 40 / ge),
              Ne = null !== ie ? Xe.q.get(ie) : void 0,
              Fe = void 0 !== Ne && null !== (0, ce.E)(fe, ke.filter((ee => {
                let {
                  id: Me
                } = ee;
                return Ne.has(Me)
              })), 40 / ge),
              Ue = "menu" === ie && void 0 !== Ke.menu && (0, ce.f)(Ke.menu, fe) && ("menu" === Ee || null !== Ee && (0, se.v)(Ee, me.hudElements[Ee])),
              de = Fe ? ie : Ue ? "menu" : null,
              ue = null !== de,
              Se = null !== de && void 0 !== de ? de : Ee;
            if (!Se) return;
            if (function(ee) {
                qM++;
                const Me = Pe => {
                  Pe.pointerId === ee && (qM = Math.max(0, qM - 1), window.removeEventListener("pointerup", Me, !0), window.removeEventListener("pointercancel", Me, !0))
                };
                window.addEventListener("pointerup", Me, !0), window.addEventListener("pointercancel", Me, !0)
              }(ee.pointerId), !Oe(Se)) return void Re(ue && Ee ? Ee : Se);
            Re(Se);
            const [re, Ie] = null !== (Me = me.hudElements[Se]) && void 0 !== Me ? Me : [0, 0], De = {
              dx: re,
              dy: Ie
            }, be = {
              skew: {
                x: 0,
                y: 0
              },
              box: Ke[Se]
            };
            Ze.current = {
              id: Se,
              pointerId: ee.pointerId,
              startX: ee.clientX,
              startY: ee.clientY,
              origin: Ke[Se],
              from: De,
              to: De,
              moved: !1,
              home: pM(De) ? {
                centre: (0, ce.e)(Ke[Se]),
                anchor: be
              } : null,
              away: pM(De) ? null : be,
              anchor: be,
              ringStyle: null,
              tapPick: ue ? Ee : null
            }, ee.currentTarget.setPointerCapture(ee.pointerId)
          },
          onPointerMove: ee => {
            const Pe = Ze.current;
            if (!Pe || Pe.pointerId !== ee.pointerId) return;
            const fe = ee.clientX - Pe.startX,
              Qe = ee.clientY - Pe.startY;
            if (!Pe.moved && Math.hypot(fe, Qe) < 5) return;
            const Ke = !Pe.moved;
            var ke, ie;
            (Pe.moved = !0, Ke) && (Pe.ringStyle = null !== (ke = null === (ie = Be.current) || void 0 === ie ? void 0 : ie.getAttribute("style")) && void 0 !== ke ? ke : null);
            const me = (0, ce.I)(Ue.width, Ue.height, de);
            if (!Pe.home) {
              var Oe;
              Pe.to = {
                dx: 0,
                dy: 0
              }, Me(Pe.id, Pe.to);
              const ee = Fe(Pe.id),
                Be = null !== (Oe = re(Pe, ee)) && void 0 !== Oe ? Oe : {
                  skew: {
                    x: 0,
                    y: 0
                  },
                  box: Pe.origin
                },
                fe = (0, ce.e)(Pe.origin);
              Pe.home = {
                centre: ee ? (0, ce.e)(ee) : {
                  x: fe.x - Pe.from.dx * Ue.width,
                  y: fe.y - Pe.from.dy * Ue.height
                },
                anchor: Be
              }
            }
            const Re = Pe.home;
            let ue = !1;
            const Se = ee => {
                ue = !1;
                let Be = (0, ce.u)(ee.box, fe / ge, Qe / ge, me);
                const Ee = Ue.width / 2;
                if (Ne && Math.abs((0, ce.e)(Pe.origin).x + Be.x - Ee) <= 8 / ge) {
                  const Me = Ee - (0, ce.e)(Pe.origin).x,
                    fe = (0, ce.u)(ee.box, Me, Be.y, me);
                  ue = Math.abs(fe.x - Me) < .01, ue && (Be = fe)
                }
                const Fe = (0, ce.B)(Pe.from, Be.x - ee.skew.x, Be.y - ee.skew.y, Ue.width, Ue.height);
                Pe.to = jM(Fe), Pe.anchor = ee, Me(Pe.id, Pe.to)
              },
              Ie = (0, ce.u)(Re.anchor.box, fe / ge, Qe / ge, me),
              De = Ee.current,
              be = (0, ce.e)(Pe.origin),
              ne = ((0, ve.U)(Pe.id) ? 20 : 6) / ge;
            if (Math.abs(be.x + Ie.x - Re.centre.x) <= ne && Math.abs(be.y + Ie.y - Re.centre.y) <= ne) Pe.to = {
              dx: 0,
              dy: 0
            }, Pe.anchor = Re.anchor, ue = Ne && Math.abs(Re.centre.x - Ue.width / 2) < 1, Me(Pe.id, Pe.to);
            else if (Pe.away) Se(Pe.away);
            else {
              var Ae;
              Se(Re.anchor), Pe.away = null !== (Ae = re(Pe, Fe(Pe.id))) && void 0 !== Ae ? Ae : Re.anchor, Se(Pe.away)
            }
            null === De || void 0 === De || De.classList.add("Shown"), null === De || void 0 === De || De.classList.toggle("Snapped", ue), (ee => {
              const Me = Be.current;
              if (Me) {
                const {
                  skew: Pe,
                  box: Be
                } = ee.anchor;
                Me.style.left = Be.left * ge + "px", Me.style.top = Be.top * ge + "px", Me.style.width = (Be.right - Be.left) * ge + "px", Me.style.height = (Be.bottom - Be.top) * ge + "px", Me.style.translate = `${((ee.to.dx-ee.from.dx)*Ue.width+Pe.x)*ge}px ${((ee.to.dy-ee.from.dy)*Ue.height+Pe.y)*ge}px`
              }
            })(Pe)
          },
          onPointerUp: ee => {
            Ie(ee, !0)
          },
          onPointerCancel: ee => {
            Ie(ee, !1)
          }
        }
      }
    }
    var hM = Pe(10371);

    function tM(ee, Me) {
      return Object.keys(ee).filter((ee => ee !== Me)).map((Me => ee[Me]))
    }

    function eP(ee) {
      return ee.map((ee => {
        let {
          id: Me,
          box: Pe
        } = ee;
        return `${Me}:${Pe.left},${Pe.top},${Pe.right},${Pe.bottom}`
      })).join(";")
    }

    function MP(ee) {
      const Me = [],
        Pe = Me => (0, ve.U)(Me) && !ee.documentElement.classList.contains((0, he.F)(Me));
      for (const Qe of ee.querySelectorAll(`[${Xe.g}]`)) {
        const ee = Pe(Qe.getAttribute(Xe.g)) ? Qe.querySelector(".ScaleOnHover") : null,
          Be = (null !== ee && void 0 !== ee ? ee : Qe).getBoundingClientRect();
        (Be.width > 0 || Be.height > 0) && Me.push({
          id: Qe.getAttribute(Xe.g),
          box: (0, ce.j)(Be)
        })
      }
      const Be = ee => (0, ce.O)(Me.filter((Me => {
          let {
            id: Pe
          } = Me;
          return ee(Pe)
        })).map((ee => {
          let {
            box: Me
          } = ee;
          return Me
        }))),
        fe = {};
      for (const Qe of new Set(Me.map((ee => ee.id)))) fe[Qe] = Be((ee => ee === Qe));
      for (const [Qe, Fe] of Xe.q) {
        const ee = Be((ee => Fe.has(ee)));
        ee && (fe[Qe] = ee)
      }
      const Ee = ee.querySelector(".TouchInventoryKeys"),
        Ne = Ee ? (0, ce.j)(Ee.getBoundingClientRect()) : null;
      return {
        boxes: fe,
        pieces: Me,
        pairHome: Ne
      }
    }

    function PP(ee, Me, Pe) {
      const Be = Me.right - Me.left,
        fe = Me.bottom - Me.top;
      return yM(ee, "cluster", (Me => {
        const Ee = Pe => {
            Me(Pe);
            const Be = [...ee.querySelectorAll(`[${Xe.g}]:not(.HudPreviewGhost)`)].filter((ee => Xe.c.has(ee.getAttribute(Xe.g)))).map((ee => (0, ce.j)(ee.getBoundingClientRect()))),
              fe = (0, ce.O)(Be);
            return fe ? {
              w: fe.right - fe.left,
              h: fe.bottom - fe.top
            } : null
          },
          Ne = ee => !ee || ee.w <= Be && ee.h <= fe,
          Qe = Ee(1),
          Fe = Ee(ve.k);
        if (!Qe || Ne(Fe)) return ve.k;
        const ge = (ee, Me, Pe) => Me > ee ? 1 + (Pe - ee) * (ve.k - 1) / (Me - ee) : ve.k;
        let Ue = Math.floor(Math.min(ve.k, ge(Qe.w, Fe.w, Be), ge(Qe.h, Fe.h, fe)) / Pe + 1e-6) * Pe;
        for (; Ue > 1 && !Ne(Ee(Ue));) Ue = Math.round(100 * (Ue - Pe)) / 100;
        return Math.max(1, Ue)
      }))
    }

    function BP(ee) {
      JM(document, ee, {
        keysAbove: !1
      });
      const Me = parseFloat(getComputedStyle(ee.documentElement).getPropertyValue("--touch-hotbar-ends-spare")),
        Pe = Number.isFinite(Me) && Me < 0;
      return JM(document, ee, {
        keysAbove: Pe
      }), (0, hM.e)(ee), Pe
    }

    function fP(ee) {
      const Me = ee.querySelector(".TouchInventoryKey.ShopKey");
      return null !== Me && "1" === getComputedStyle(Me).getPropertyValue("--touch-shop-above").trim()
    }

    function EP(ee, Me) {
      let {
        layout: Pe,
        orientation: Be,
        viewport: Ee,
        replicaKey: Ne,
        joystickFixed: Qe,
        busy: Fe
      } = Me;
      const [ge, Ue] = (0, fe.useState)(null), [Ke, ke] = (0, fe.useState)({
        boxes: {},
        pieces: []
      }), [ie, de] = (0, fe.useState)({
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }), [me, Oe] = (0, fe.useState)(!1), [Re, ue] = (0, fe.useState)(!1), [Ze, Se] = (0, fe.useState)(!1), re = (0, fe.useCallback)((ee => {
        ue(ee), ee && Se(!0)
      }), []), Ie = Pe.hudLayouts[Be].hudSafe;
      (0, fe.useLayoutEffect)((() => {
        const Me = ee.current.contentDocument;
        Me.open(), Me.write("<!DOCTYPE html><html><head></head><body></body></html>"), Me.close(), Ue(Me)
      }), [ee]);
      const De = (0, fe.useCallback)((() => {
          ge && ((0, se.w)(ge), ke(MP(ge)), de(function(ee, Me) {
            const Pe = VM(ee),
              [Be, fe, Ee, Ne] = Me ? (0, he.z)(Me, window.innerWidth, window.innerHeight, Pe) : Pe;
            return {
              top: Be,
              right: fe,
              bottom: Ee,
              left: Ne
            }
          }(ge, Ie)))
        }), [ge, Ie]),
        be = (0, fe.useCallback)((() => {
          ge && Oe(BP(ge))
        }), [ge]),
        ve = (0, fe.useRef)((() => {}));
      return ve.current = () => {
        be(), Fe() || De()
      }, (0, fe.useLayoutEffect)((() => {
        if (ge) return wM(document, ge, (() => {
          ve.current()
        }), re)
      }), [ge, re]), (0, fe.useLayoutEffect)(be, [be, Ee]), (0, fe.useLayoutEffect)((() => {
        ge && (JM(document, ge, {
          keysAbove: me
        }), lM(document, ge, Pe, Be, Qe), be(), De())
      }), [ge, Pe, Be, me, Ne, Qe, Ee, De, be]), (0, fe.useEffect)((() => {
        var ee;
        if (!ge) return;
        const Me = new ResizeObserver((() => {
          Fe() || De()
        }));
        for (const Pe of ge.querySelectorAll(`[${Xe.g}]`)) Me.observe(Pe);
        return null === (ee = ge.fonts) || void 0 === ee || ee.ready.then(De), () => {
          Me.disconnect()
        }
      }), [ge, De, Fe, Ne]), {
        doc: ge,
        boxes: Ke.boxes,
        pieces: Ke.pieces,
        insets: ie,
        keysAbove: me,
        ready: Re,
        settled: Ze
      }
    }
    const NP = ["Above", "Below", "Left", "Right"];

    function QP(ee, Me, Pe, Be, fe) {
      const Ee = Pe[ee],
        Ne = (Ee.left + Ee.right) / 2,
        Qe = (Ee.top + Ee.bottom) / 2,
        Fe = (7.5 * Me.length + 14) / Be,
        ge = 18 / Be,
        Ue = {
          Above: {
            left: Ne - Fe / 2,
            top: Ee.top - ge,
            right: Ne + Fe / 2,
            bottom: Ee.top
          },
          Below: {
            left: Ne - Fe / 2,
            top: Ee.bottom,
            right: Ne + Fe / 2,
            bottom: Ee.bottom + ge
          },
          Left: {
            left: Ee.left - Fe,
            top: Qe - ge / 2,
            right: Ee.left,
            bottom: Qe + ge / 2
          },
          Right: {
            left: Ee.right,
            top: Qe - ge / 2,
            right: Ee.right + Fe,
            bottom: Qe + ge / 2
          }
        },
        Ke = tM(Pe, ee),
        ke = {
          left: 0,
          top: 0,
          right: fe.width,
          bottom: fe.height
        };
      return NP[(0, ce.y)(NP.map((ee => Ue[ee])), Ke, {
        bounds: ke
      })]
    }

    function FP() {
      const [ee, Me] = (0, ze.c)();
      return (0, fe.useMemo)((() => ({
        width: ee,
        height: Me
      })), [ee, Me])
    }

    function gP(ee) {
      var Me;
      const {
        layout: Pe,
        orientation: Ee,
        selected: Ne,
        onSelect: Qe,
        onMove: ge,
        canMove: Ue,
        actionButtons: Ke,
        joystickFixed: ke,
        presence: ie,
        keyNames: me,
        maxHeight: Oe,
        fill: Re = !1,
        apiRef: ue
      } = ee, {
        t: Ze
      } = (0, Be.A)(), Se = FP(), Ie = (null !== (Me = (0, de.k)("maxAuraLevel")) && void 0 !== Me ? Me : 0) > 0, De = Pe.hudLayouts[Ee], be = (0, fe.useRef)(null), ne = (0, fe.useRef)(null), Ae = (0, fe.useRef)(null), ae = (0, fe.useRef)(null), oe = (0, fe.useRef)(null), we = (0, fe.useRef)(null), le = (0, pe.b)(be).width, Ge = Re ? 1 : le > 0 ? (0, ce.F)(le, Se.width, Se.height, Oe) : 0, Ve = (0, fe.useRef)((() => !1)), ye = (0, fe.useCallback)((() => Ve.current()), []), Le = `${Ke}:${ke}:${Ie}`, {
        doc: Ce,
        boxes: We,
        pieces: Ye,
        insets: Te,
        keysAbove: xe,
        ready: qe,
        settled: ze
      } = EP(Ae, {
        layout: Pe,
        orientation: Ee,
        viewport: Se,
        replicaKey: Le,
        joystickFixed: ke,
        busy: ye
      }), te = (0, fe.useCallback)((ee => {
        Ce && lM(document, Ce, ee, Ee, ke)
      }), [Ce, Ee, ke]), eM = (0, fe.useCallback)((ee => {
        if (!Ce || !ze) return null;
        te(ee);
        const Me = BP(Ce),
          Pe = function(ee, Me) {
            let {
              boxes: Pe,
              pieces: Be,
              pairHome: fe
            } = ee;
            const Ee = Be.find((ee => Xe.p.has(ee.id)));
            if (!Ee || !fe) return Pe;
            const Ne = (0, ce.e)(fe),
              Qe = Me(Ee.id),
              Fe = YM(Ee.box) / Qe / 2,
              ge = (Ee.box.bottom - Ee.box.top) / Qe / 2;
            return {
              ...Pe,
              inventory: {
                left: Ne.x - Fe,
                top: Ne.y - ge,
                right: Ne.x + Fe,
                bottom: Ne.y + ge
              }
            }
          }(MP(Ce), (Me => (0, ve.D)(ee, Ee, Me)[2]));
        return {
          boxes: Pe,
          keysAbove: Me,
          shopAlone: fP(Ce)
        }
      }), [Ce, ze, te, Ee]), MM = (0, fe.useRef)(null), PM = (0, fe.useRef)(null), BM = (0, fe.useRef)(Pe);
      BM.current = Pe;
      const fM = (0, fe.useCallback)((() => {
        null !== MM.current && (cancelAnimationFrame(MM.current), MM.current = null)
      }), []);
      (0, fe.useEffect)((() => fM), [Pe, fM]);
      const EM = (0, fe.useRef)(-1 / 0),
        {
          lockable: NM
        } = ee,
        QM = (0, fe.useCallback)((ee => {
          if (te(ee), EM.current = performance.now(), !ze || 0 === Pe.hudLayouts[Ee].hudLocked.length) return;
          const Me = Pe;
          fM(), MM.current = requestAnimationFrame((() => {
            var Pe;
            if (MM.current = null, BM.current !== Me) return;
            const Be = (null === (Pe = PM.current) || void 0 === Pe ? void 0 : Pe.from) === Me ? PM.current.measured : eM(Me);
            Be && (PM.current = {
              from: Me,
              measured: Be
            }), te(Be ? xM(Me, ee, Ee, Se, eM, {
              canKeep: NM,
              passes: 1,
              before: Be
            }) : ee)
          }))
        }), [te, ze, Pe, Ee, Se, eM, NM, fM]),
        FM = sM({
          preview: (ee, Me) => {
            Me ? QM((0, ve.ob)(Pe, Ee, ee, Me)) : (fM(), te(Pe))
          },
          stageRef: ne,
          ringRef: ae,
          centreLineRef: oe,
          snapCentre: Pe.hudSnapCentre,
          ready: ze,
          measure: ee => {
            const Me = Ce && qe ? MP(Ce).boxes[ee] : void 0;
            return Me && (0, ce.n)(Me, Se.width, Se.height) ? Me : null
          },
          k: Ge,
          viewport: Se,
          boxes: We,
          pieces: Ye,
          selected: Ne,
          insets: Te,
          layout: De,
          canMove: Ue,
          onSelect: Qe,
          onMove: (ee, Me, Pe) => {
            fM(), ge(ee, Me, Pe)
          }
        });
      (0, fe.useLayoutEffect)((() => {
        Ve.current = FM.busy
      }), [FM.busy]);
      const gM = (0, fe.useRef)([]),
        UM = (0, fe.useRef)(De.hudElements);
      (0, fe.useEffect)((() => {
        for (const fe of Object.keys(De.hudElements)) {
          var ee, Me, Pe, Be;
          (null !== (ee = null === (Me = De.hudElements[fe]) || void 0 === Me ? void 0 : Me[2]) && void 0 !== ee ? ee : 1) > (null !== (Pe = null === (Be = UM.current[fe]) || void 0 === Be ? void 0 : Be[2]) && void 0 !== Pe ? Pe : 1) && Ue(fe) && !(0, se.v)(fe, De.hudElements[fe]) && gM.current.push(...(0, Xe.F)(fe, xe, Ue))
        }
        UM.current = De.hudElements
      }), [De.hudElements, Ue, xe]), (0, fe.useEffect)((() => {
        if (!qe) return;
        const ee = (0, ce.I)(Se.width, Se.height, Te);
        for (const Pe of (0, Xe.E)(gM.current.splice(0), We, ee, Ue)) {
          const Be = We[Pe];
          if (!Be || FM.busy() || !(0, ce.n)(Be, Se.width, Se.height)) continue;
          const fe = (0, ce.M)(Be, ee);
          if (0 !== fe.x || 0 !== fe.y) {
            var Me;
            const [ee, Be] = null !== (Me = De.hudElements[Pe]) && void 0 !== Me ? Me : [0, 0];
            ge(Pe, ee + fe.x / Se.width, Be + fe.y / Se.height)
          }
        }
      }), [We, qe]), (0, fe.useImperativeHandle)(ue, (() => ({
        setScale: (ee, Me) => {
          QM((0, ve.ob)(Pe, Ee, ee, {
            scale: Me
          }))
        },
        setKeyStyle: ee => {
          te({
            ...Pe,
            ...ee
          })
        },
        keepLocks: (ee, Me) => (fM(), xM(ee, Me, Ee, Se, eM, {
          canKeep: NM
        })),
        setSafe: ee => {
          const Me = (0, he.z)(ee, Se.width, Se.height, VM(null !== Ce && void 0 !== Ce ? Ce : document));
          QM((0, ve.vb)(Pe, Ee, ee)), we.current && (we.current.style.inset = Me.map((ee => ee * Ge + "px")).join(" "))
        }
      })), [te, QM, eM, fM, NM, Ce, Pe, Ee, Se, Ge]);
      const KM = (0, ve.q)(De.hudElements),
        kM = Ne ? We[Ne] : void 0,
        iM = Ne ? (0, Xe.z)(Ne, Ke, Ze, me) : "",
        dM = (0, IM.e)(Se.width, Se.height),
        mM = Ne ? (0, je.i)(Ne, Ye, De, dM) : [],
        OM = new Set((0, se.s)(De.hudElements)),
        RM = (0, se.D)(De, (0, se.B)(ie.rowIcons)).state,
        ZM = mM.join(),
        rM = (0, fe.useRef)(ee.onReady);
      rM.current = ee.onReady, (0, fe.useEffect)((() => {
        var ee;
        null === (ee = rM.current) || void 0 === ee || ee.call(rM, ze)
      }), [ze]);
      const DM = (0, fe.useRef)(ee.onMeasured);
      (0, fe.useLayoutEffect)((() => {
        DM.current = ee.onMeasured
      }));
      const bM = (0, fe.useRef)({
          layout: null,
          input: "",
          caps: {}
        }),
        vM = [eP(Ye), Se.width, Se.height, Te.top, Te.right, Te.bottom, Te.left, qe, Le].join("|");
      (0, fe.useEffect)((() => {
        const ee = ZM ? ZM.split(",") : [],
          Me = () => {
            var Me;
            null === (Me = DM.current) || void 0 === Me || Me.call(DM, We, ee, bM.current.caps)
          };
        let Pe;
        const Be = () => {
          const ee = BM.current;
          if (!Ce || ee === bM.current.layout && vM === bM.current.input) return !1;
          const fe = EM.current + 250 - performance.now();
          return ee === bM.current.layout && (fe > 0 || ye()) ? (Pe = setTimeout((() => {
            Be() && Me()
          }), Math.max(fe, 62.5)), !1) : (bM.current = {
            layout: ee,
            input: vM,
            caps: {
              hotbar: LM(Ce, SM),
              cluster: PP(Ce, (0, ce.I)(Se.width, Se.height, Te), SM)
            }
          }, !0)
        };
        return Be(), Me(), () => {
          clearTimeout(Pe)
        }
      }), [We, ZM, Ce, Se, Te, vM, ye]);
      const nM = ee => ({
        left: ee.left * Ge,
        top: ee.top * Ge,
        width: (ee.right - ee.left) * Ge,
        height: (ee.bottom - ee.top) * Ge
      });
      return (0, re.jsx)("div", {
        ref: be,
        className: Fe()("HudPreviewBox", {
          Fill: Re
        }),
        style: {
          height: Se.height * Ge
        },
        children: (0, re.jsxs)("div", {
          ref: ne,
          className: "HudPreviewStage",
          style: {
            width: Se.width * Ge,
            height: Se.height * Ge
          },
          children: [(0, re.jsx)("iframe", {
            ref: Ae,
            className: "HudPreviewFrame",
            title: Ze("hudLayout:preview"),
            "aria-hidden": !0,
            tabIndex: -1,
            style: {
              width: Se.width,
              height: Se.height,
              transform: `scale(${Ge})`
            }
          }), Ce && (0, He.createPortal)((0, re.jsx)(uM, {
            presence: ie,
            portraitPhone: dM,
            hidden: KM,
            actionButtons: Ke,
            joystickFixed: ke,
            keysAbove: xe,
            auraBar: Ie,
            trayState: RM,
            moved: OM
          }), Ce.body), (0, re.jsxs)("div", {
            className: "HudPreviewOverlay",
            ...FM.handlers,
            children: [(0, re.jsx)("div", {
              ref: we,
              className: "HudPreviewSafeZone",
              style: {
                top: Te.top * Ge,
                right: Te.right * Ge,
                bottom: Te.bottom * Ge,
                left: Te.left * Ge
              }
            }), Ye.map(((ee, Me) => {
              let {
                id: Pe,
                box: Be
              } = ee;
              return (0, re.jsx)("div", {
                className: "HudPreviewHandle",
                style: nM((0, ce.v)(Be, 40 / Ge))
              }, `${Pe}:${Me}`)
            })), De.hudLocked.map((ee => {
              const Me = We[ee];
              return Me && (0, re.jsx)("span", {
                className: "HudPreviewLockBadge",
                style: {
                  left: Me.right * Ge,
                  top: Me.top * Ge
                },
                children: (0, re.jsx)(Je.c, {
                  name: "lock"
                })
              }, ee)
            })), (0, re.jsx)("div", {
              ref: oe,
              className: "HudPreviewCentreLine",
              style: {
                left: Se.width / 2 * Ge
              }
            }), Ne && kM && (0, re.jsx)("div", {
              ref: ae,
              className: Fe()("HudPreviewRing", {
                Fixed: !Ue(Ne),
                Overlap: mM.length > 0
              }),
              style: nM(kM),
              children: (0, re.jsx)("span", {
                className: Fe()("HudPreviewRingLabel", QP(Ne, iM, We, Ge, Se)),
                children: iM
              })
            })]
          })]
        })
      })
    }

    function UP(ee, Me) {
      (0, fe.useEffect)((() => {
        var Pe;
        null === (Pe = ee.current) || void 0 === Pe || Pe.toggleAttribute("inert", Me)
      }), [ee, Me])
    }
    const KP = "hudFullScreen";

    function kP(ee) {
      let {
        onScale: Me,
        onHidden: Pe,
        onReset: Ee,
        locked: Ne,
        lockable: Qe,
        onLocked: Fe,
        onClose: Ue,
        ...Ke
      } = ee;
      const {
        t: ke
      } = (0, Be.A)(), ie = (0, fe.useRef)(null);
      (0, qe.y)("popup", ie, Ue),
      function(ee) {
        const Me = (0, fe.useRef)(ee);
        Me.current = ee, (0, fe.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [KP]: !0
          }, "");
          let ee = !1;
          const Pe = () => {
            ee = !0, Me.current()
          };
          return window.addEventListener("popstate", Pe), () => {
            var Me;
            window.removeEventListener("popstate", Pe), !ee && null !== (Me = window.history.state) && void 0 !== Me && Me[KP] && window.history.back()
          }
        }), [])
      }(Ue), (0, fe.useEffect)((() => {
        function ee(ee) {
          "Escape" === ee.key && (ee.stopPropagation(), Ue())
        }
        return window.addEventListener("keydown", ee, !0), () => {
          window.removeEventListener("keydown", ee, !0)
        }
      }), [Ue]);
      const {
        selected: de
      } = Ke, me = (0, fe.useRef)(null), Oe = (0, fe.useRef)(null), [Re, ue] = (0, fe.useState)(!1);
      UP(Oe, !Re);
      const [Ze, Se] = (0, fe.useState)(null), [Ie, De] = (0, fe.useState)([]), [be, ve] = ZM(), ne = (0, fe.useRef)(Ke.selected);
      ne.current = Ke.selected;
      const Ae = (0, fe.useRef)({}),
        ae = (0, fe.useCallback)((() => {
          const ee = me.current;
          ee && Se(function(ee, Me, Pe) {
            var Be;
            const {
              innerWidth: fe,
              innerHeight: Ee
            } = window, Ne = ee.offsetWidth, Qe = ee.offsetHeight, Fe = Math.max(GM()[0], 6), ge = [];
            for (const ke of [Fe, .2 * Ee, .5 * Ee - Qe / 2, .33 * Ee])
              for (const ee of [.5, .3, .7]) ge.push({
                left: Math.max(0, Math.min(fe - Ne - 6, Math.max(6, fe * ee - Ne / 2))),
                top: ke
              });
            const Ue = ge.map((ee => ({
                left: ee.left - 6,
                top: ee.top - 6,
                right: ee.left + Ne + 6,
                bottom: ee.top + Qe + 6
              }))),
              Ke = tM(Me, Pe);
            return ge[(0, ce.y)(Ue, Ke, {
              avoid: Pe && null !== (Be = Me[Pe]) && void 0 !== Be ? Be : null
            })]
          }(ee, Ae.current, ne.current))
        }), []),
        oe = (0, fe.useCallback)(((ee, Me, Pe) => {
          De(Me), ve(Pe), Ae.current = ee, ae()
        }), [ae, ve]);
      return (0, fe.useLayoutEffect)(ae, [Ke.selected, ae]), (0, He.createPortal)((0, re.jsxs)("div", {
        ref: ie,
        className: "HudFullScreenEditor",
        children: [(0, re.jsx)(gP, {
          ...Ke,
          maxHeight: window.innerHeight,
          fill: !0,
          onMeasured: oe,
          onReady: ue,
          lockable: Qe
        }), (0, re.jsxs)("div", {
          ref: me,
          className: "HudFullScreenToolbar",
          style: null === Ze ? void 0 : {
            left: Ze.left,
            top: Ze.top,
            transform: "none"
          },
          children: [(0, re.jsx)("div", {
            ref: Oe,
            className: "HudFullScreenControls",
            children: (0, re.jsx)(rM, {
              selected: de,
              layout: Ke.layout.hudLayouts[Ke.orientation],
              actionButtons: Ke.actionButtons,
              keyNames: Ke.keyNames,
              overlaps: Ie,
              scaleCaps: be,
              onScale: Me,
              onHidden: Pe,
              onReset: Ee,
              locked: Ne,
              lockable: Qe,
              onLocked: Fe,
              joystickFixed: Ke.joystickFixed
            })
          }), (0, re.jsx)(ge.h, {
            className: "HudFullScreenDone",
            onClick: Ue,
            padDefaultFocus: !0,
            children: ke("hudLayout:done")
          })]
        })]
      }), document.body)
    }
    var iP = Pe(10382);
    const dP = [{
      colour: Pe(3567).c,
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

    function mP(ee) {
      let {
        colour: Me,
        previewApi: Pe
      } = ee;
      const {
        t: Ee
      } = (0, Be.A)(), [Ne, Qe] = (0, fe.useState)(null), Fe = (0, fe.useRef)(null), ge = (0, fe.useRef)(), Ue = (0, fe.useRef)(!1), Ke = (0, fe.useCallback)((() => {
        clearTimeout(ge.current), null !== Fe.current && ((0, ve.$)(Fe.current), Fe.current = null)
      }), []);
      return (0, fe.useEffect)((() => Ke), [Ke]), (0, re.jsx)(iP.b, {
        label: Ee("hudLayout:keyColour"),
        value: null !== Ne && void 0 !== Ne ? Ne : Me,
        swatches: dP.map((ee => ({
          colour: ee.colour,
          label: Ee(`hudLayout:keyColour_${ee.name}`)
        }))),
        customLabel: Ee("hudLayout:keyColourCustom"),
        onChange: ee => {
          var Me;
          Fe.current = ee, Qe(ee), null === (Me = Pe.current) || void 0 === Me || Me.setKeyStyle({
            hudKeyColour: ee
          }), clearTimeout(ge.current), ge.current = setTimeout((() => {
            Ke(), Qe(null)
          }), 250), Ue.current || (Ue.current = !0, (0, De.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: "colour"
          }))
        }
      })
    }
    const OP = ee => `${Math.round(100*ee)}%`;

    function RP(ee) {
      let {
        info: Me,
        tuple: Pe,
        props: fe
      } = ee;
      const {
        t: Ee
      } = (0, Be.A)();
      return (0, re.jsx)(ie.j, {
        name: Ee("hudLayout:size"),
        min: ve.m,
        max: ve.k,
        step: SM,
        initValue: Pe[2],
        disabled: fe.locked.has(Me.id),
        selectableMax: fe.scaleCaps[Me.id],
        cappedNote: Ee("hudLayout:sizeCapped"),
        format: OP,
        onChange: ee => {
          fe.onScalePreview(Me.id, ee)
        },
        onChangeComplete: ee => {
          fe.onScale(Me.id, ee)
        }
      })
    }

    function uP(ee) {
      const {
        t: Me
      } = (0, Be.A)(), {
        present: Pe,
        elements: Ee,
        selected: Ne,
        onSelect: Qe,
        onHidden: ge,
        onReset: Ue,
        note: Ke,
        actionButtons: ke,
        keyNames: ie,
        sizeBesidePreview: de,
        locked: me,
        lockable: Oe,
        onLocked: Re
      } = ee, {
        rowIconsOpen: ue,
        onRowIconsOpen: Ze
      } = ee, Se = (0, fe.useRef)(null), Ie = null !== Ne && (ue || !(0, ve.U)(Ne));
      return (0, fe.useEffect)((() => {
        var ee;
        const Me = Ne ? null === (ee = Se.current) || void 0 === ee ? void 0 : ee.querySelector(`[data-hud-row="${Ne}"]`) : null;
        if (!Me) return;
        const Pe = Me.closest(".SettingsMenuRight"),
          Be = performance.now();
        let fe = null;
        const Ee = () => {
            clearInterval(Fe), null === Pe || void 0 === Pe || Pe.removeEventListener("scroll", Qe)
          },
          Qe = () => {
            zM() || Ee()
          },
          Fe = setInterval((() => {
            const ee = performance.now();
            ee - Be > 1500 ? Ee() : zM() ? fe = null : null === fe ? fe = ee : ee - fe >= 150 && (Ee(), function(ee) {
              var Me;
              const Pe = ee.closest(".SettingsMenuRight"),
                Be = null === (Me = ee.closest(".HudLayoutSettings")) || void 0 === Me ? void 0 : Me.querySelector(".HudLayoutPreviewBox");
              if (!Pe || !Be) return;
              const fe = Be.getBoundingClientRect().bottom + 8,
                Ee = Pe.getBoundingClientRect().bottom - 8,
                Ne = ee.getBoundingClientRect();
              Ne.top < fe ? Pe.scrollBy({
                top: Ne.top - fe,
                behavior: "smooth"
              }) : Ne.bottom > Ee && Pe.scrollBy({
                top: Math.min(Ne.bottom - Ee, Ne.top - fe),
                behavior: "smooth"
              })
            }(Me))
          }), 50);
        return null === Pe || void 0 === Pe || Pe.addEventListener("scroll", Qe, {
          passive: !0
        }), Ee
      }), [Ne, Ie]), (0, re.jsx)("div", {
        ref: Se,
        className: "SettingBoxGroup HudElementList",
        children: Xe.m.filter((ee => Pe.has(ee.id) && (ue || !(0, ve.U)(ee.id)))).map((Pe => {
          const Be = (0, ve.F)(Ee, Pe.id),
            fe = (0, ve.t)(Ee, Pe.id),
            Se = Pe.id === Ne,
            Ie = Pe.scale && !de,
            De = Ke(Pe.id, Se);
          return (0, re.jsxs)("div", {
            "data-hud-row": Pe.id,
            className: Fe()("SettingBox HudElementRow", {
              Open: Se,
              Hidden: fe,
              Child: void 0 !== Pe.parent,
              Grandchild: (0, Xe.t)(Pe.id).length > 1
            }),
            children: [(0, re.jsxs)("div", {
              className: "HudElementRowHead",
              children: [(0, re.jsx)("button", {
                type: "button",
                className: "HudElementRowName",
                "aria-expanded": Ie ? Se : void 0,
                onClick: () => {
                  Qe(Pe.id)
                },
                children: (0, re.jsxs)("span", {
                  className: "HudElementRowLabel",
                  children: [(0, Xe.z)(Pe.id, ke, Me, ie), Pe.scale && 1 !== Be[2] && !(Se && Ie) && (0, re.jsxs)(re.Fragment, {
                    children: [" ", (0, re.jsx)("span", {
                      className: "HudElementRowSize",
                      children: OP(Be[2])
                    })]
                  }), Ie && (0, re.jsxs)(re.Fragment, {
                    children: [" ", (0, re.jsx)("span", {
                      className: "HudElementRowChevron",
                      children: "\u25be"
                    })]
                  })]
                })
              }), (0, re.jsx)(ye, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: Pe.id,
                actionButtons: ke,
                keyNames: ie,
                locked: me.has(Pe.id),
                lockable: Oe(Pe.id),
                onLocked: Re
              }), "menu" === Pe.id && (0, re.jsx)(Le, {
                className: "HudElementRowIcon",
                open: ue,
                name: (0, Xe.z)(Pe.id, ke, Me, ie),
                onToggle: Ze
              }), "menu" !== Pe.id && (0, re.jsx)(Ge, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: Pe.id,
                elements: Ee,
                actionButtons: ke,
                keyNames: ie,
                onHidden: ge
              }), (0, re.jsx)(Ve, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                onlyWhenMoved: !0,
                locked: me.has(Pe.id),
                id: Pe.id,
                elements: Ee,
                actionButtons: ke,
                keyNames: ie,
                onReset: Ue
              })]
            }), Se && Ie && (0, re.jsx)(RP, {
              info: Pe,
              tuple: Be,
              props: ee
            }), De && (0, re.jsx)("div", {
              className: "HudElementNote",
              children: De
            })]
          }, Pe.id)
        }))
      })
    }

    function ZP(ee) {
      let {
        preview: Me,
        quick: Pe,
        onFullScreen: Ee,
        resting: Ne,
        onSidePanel: Qe
      } = ee;
      const {
        t: Fe
      } = (0, Be.A)(), Ue = FP(), Ke = (0, fe.useRef)(null), {
        width: ke
      } = (0, pe.b)(Ke), ie = Math.floor(Ue.width * Math.min(1, Me.maxHeight / Ue.height)), de = ke - ie - 12, me = de >= 130, Oe = ke > 0;
      (0, fe.useEffect)((() => {
        Oe && Qe(me)
      }), [Oe, me, Qe]);
      const Re = (0, ce.F)(me ? ie : ke, Ue.width, Ue.height, Me.maxHeight),
        ue = Ne ? (0, re.jsx)("div", {
          className: "HudPreviewResting",
          style: {
            height: Ue.height * Re
          }
        }) : (0, re.jsx)(gP, {
          ...Me
        }),
        Ze = ee => (0, re.jsxs)(ge.S, {
          className: "HudLayoutFullScreenButton",
          ariaLabel: Fe("hudLayout:fullScreen"),
          analyticsClick: {
            id: "hud_layout.full_screen"
          },
          onClick: Ee,
          children: [(0, re.jsx)(Je.c, {
            name: "expand"
          }), ee && (0, re.jsx)("span", {
            children: Fe("hudLayout:fullScreen")
          })]
        });
      return (0, re.jsxs)("div", {
        ref: Ke,
        className: "SettingBox HudLayoutPreviewBox",
        children: [ke > 0 && me && (0, re.jsxs)("div", {
          className: "HudLayoutPreviewRow",
          children: [(0, re.jsx)("div", {
            style: {
              width: ie
            },
            children: ue
          }), (0, re.jsx)("div", {
            className: "HudLayoutSidePanel",
            children: (0, re.jsx)(rM, {
              selected: Me.selected,
              ...Pe,
              joystickFixed: Me.joystickFixed,
              extra: Ze(!Me.selected || de >= 278)
            })
          })]
        }), ke > 0 && !me && (0, re.jsxs)(re.Fragment, {
          children: [ue, (0, re.jsx)("div", {
            className: "HudLayoutCornerButton",
            children: Ze(!1)
          })]
        })]
      })
    }
    var SP = Pe(5383),
      rP = Pe(3557),
      IP = Pe(3515);
    const DP = ee => {
      const Me = he.r * ("sides" === ee ? window.innerWidth : window.innerHeight);
      return Math.min(64, 2 * Math.floor(Me / 2))
    };

    function bP(ee, Me, Pe) {
      const [Be, fe, Ee, Ne] = ee;
      return "sides" === Me ? [Be, Pe, Ee, Pe] : [Pe, fe, Pe, Ne]
    }
    const vP = [null, null, null, null],
      nP = ee => `${ee}px`;

    function AP(ee) {
      let {
        safe: Me,
        onPreview: Pe,
        onCommit: Ee
      } = ee;
      const {
        t: Ne
      } = (0, Be.A)(), Qe = (0, he.z)(null !== Me && void 0 !== Me ? Me : vP, window.innerWidth, window.innerHeight, VM(document).map(Math.round)), Fe = (0, fe.useRef)(null !== Me && void 0 !== Me ? Me : vP);
      Fe.current = null !== Me && void 0 !== Me ? Me : vP;
      const Ue = ee => {
        const Me = Math.min(DP(ee), "sides" === ee ? Math.max(Qe[1], Qe[3]) : Math.max(Qe[0], Qe[2]));
        return (0, re.jsx)(ie.j, {
          name: Ne("sides" === ee ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
          min: 0,
          max: DP(ee),
          step: 2,
          initValue: Me,
          format: nP,
          onChange: Me => {
            Pe(bP(Fe.current, ee, Me))
          },
          onChangeComplete: Be => {
            if (Be === Me) return void Pe(Fe.current);
            const fe = bP(Fe.current, ee, Be);
            Fe.current = fe, Ee(fe), (0, De.reportAnalyticsClick)({
              id: "hud_layout.safe_zone",
              value: ee
            })
          }
        })
      };
      return (0, re.jsxs)("div", {
        className: "SettingBoxGroup HudSafeZone",
        children: [(0, re.jsxs)("div", {
          className: "SettingBox HudSafeZoneHeader",
          children: [(0, re.jsx)("div", {
            children: Ne("hudLayout:safeZone")
          }), (0, re.jsx)(ge.S, {
            active: null === Me,
            pressed: null === Me,
            onClick: () => {
              Ee(null)
            },
            children: Ne("hudLayout:safeZoneAuto")
          })]
        }), Ue("sides"), Ue("ends")]
      })
    }
    const aP = {
      cluster: "hudLayout:clusterNote",
      inventory: "hudLayout:inventoryNote",
      menu: "hudLayout:menuNote",
      arrows: "hudLayout:arrowsNote",
      sprint: "hudLayout:sprintNote",
      effects: "hudLayout:effectsNote",
      zoom: "hudLayout:zoomNote",
      drop: "hudLayout:dropNote"
    };

    function oP() {
      const {
        t: ee
      } = (0, Be.A)(), Me = (0, ve.nb)(), {
        clientEscMenuOptions: Pe
      } = (0, Ue.o)(["clientEscMenuOptions"]), Ee = (0, ne.h)(), Ne = Me.hudLayouts[Ee], [Qe, Fe] = (0, fe.useState)(null), {
        rowIconsOpen: Ke,
        onRowIconsOpen: ke,
        select: de
      } = function(ee, Me) {
        const [Pe, Be] = (0, fe.useState)((() => ve.J.some((Me => void 0 !== ee.hudElements[Me] || ee.hudLocked.includes(Me))))), Ee = (0, fe.useCallback)((ee => {
          Me(ee), (0, ve.U)(ee) && Be(!0)
        }), [Me]);
        return {
          rowIconsOpen: Pe,
          onRowIconsOpen: Be,
          select: Ee
        }
      }(Ne, Fe), [me, Oe] = (0, fe.useState)([]), [Re, ue] = (0, fe.useState)(null), [Ze, Se] = ZM(), Ie = (0, fe.useCallback)(((ee, Me, Pe) => {
        Oe(Me), Se(Pe);
        const Be = Object.keys(ee);
        ue((ee => (null === ee || void 0 === ee ? void 0 : ee.size) === Be.length && Be.every((Me => ee.has(Me))) ? ee : new Set(Be)))
      }), [Se]), {
        gameState: be
      } = (0, Ue.o)(["gameState"]), Ae = (0, rP.f)(), oe = (0, IP.m)(), [we] = (0, fe.useState)((() => {
        var ee, Me, Pe, Be;
        return "inGame" === be ? (0, MM.v)(document, Ae, {
          rightOfCamera: null !== (ee = null === (Me = oe.rightOfCamera) || void 0 === Me ? void 0 : Me.icon) && void 0 !== ee ? ee : null,
          leftEnd: null !== (Pe = null === (Be = oe.leftEnd) || void 0 === Be ? void 0 : Be.icon) && void 0 !== Pe ? Pe : null
        }) : MM.b
      })), Je = (0, fe.useRef)(null), le = (0, fe.useRef)(null), Ge = function(ee) {
        const [Me, Pe] = (0, fe.useState)((() => .4 * window.innerHeight));
        return (0, fe.useLayoutEffect)((() => {
          var Me;
          const Be = null === (Me = ee.current) || void 0 === Me ? void 0 : Me.closest(".SettingsMenuRight");
          if (!Be) return;
          const fe = () => {
            const ee = Be.clientHeight < wP ? .4 : .5;
            Pe(Math.max(80, Be.clientHeight * ee - 24))
          };
          fe();
          const Ee = new ResizeObserver(fe);
          return Ee.observe(Be), () => {
            Ee.disconnect()
          }
        }), [ee]), Me
      }(le), Ve = (0, SP.r)(Pe.joystickMode), ye = Pe.touchActionButtons, Le = (0, fe.useMemo)((() => (0, MM.s)(we, ye)), [we, ye]), Ce = (0, fe.useMemo)((() => new Set((0, MM.p)(we, ye).map((ee => MM.d[ee])))), [we, ye]);
      (0, fe.useEffect)((() => {
        (0, De.reportAnalyticsClick)({
          id: "hud_layout.open"
        })
      }), []);
      const [We, Ye] = (0, fe.useState)(!1), [He, qe] = (0, fe.useState)(!1), ze = (0, fe.useRef)(null);
      UP(ze, !He);
      const [pe, ce] = (0, fe.useState)(!1), je = (0, fe.useCallback)((() => {
        ce(!1)
      }), []), he = (0, fe.useMemo)((() => new Set(Ne.hudLocked)), [Ne.hudLocked]), te = ee => {
        var Me, Pe;
        const Be = (0, ve.o)(),
          fe = ee(Be);
        (0, ve.ib)(null !== (Me = null === (Pe = Je.current) || void 0 === Pe ? void 0 : Pe.keepLocks(Be, fe)) && void 0 !== Me ? Me : fe)
      }, eM = (ee, Me) => {
        te((Pe => (0, ve.ob)(Pe, Ee, ee, Me)))
      }, PM = (ee, Me, Pe) => {
        eM(ee, {
          dx: Me,
          dy: Pe
        }), (0, De.reportAnalyticsClick)({
          id: "hud_layout.edit",
          value: `move:${ee}`
        })
      }, BM = (ee, Me) => {
        te((Pe => (0, ve.sb)(Pe, Ee, ee, Me)))
      }, fM = ee => {
        const Me = Xe.j[ee];
        return (Me.move || Me.scale) && ("joystick" !== ee || Ve) && !(0, se.v)(ee, Ne.hudElements[ee])
      }, EM = ee => Xe.j[ee].move && ("joystick" !== ee || Ve) && !he.has(ee), NM = new Set(Xe.m.map((ee => ee.id)).filter((ee => {
        const Me = (0, ve.U)(ee) && !we.rowIcons.includes(ee) || ve.w[ee].hiddenByDefault && !(0, MM.m)(we, ee);
        return null === Re || Re.has(ee) || (0, ve.t)(Ne.hudElements, ee) && !Me
      }))), QM = {
        present: NM,
        actionButtons: ye,
        keyNames: Le,
        scaleCaps: Ze,
        sizeBesidePreview: We,
        elements: Ne.hudElements,
        selected: Qe,
        onSelect: de,
        rowIconsOpen: Ke,
        onRowIconsOpen: ke,
        onScalePreview: (ee, Me) => {
          var Pe;
          null === (Pe = Je.current) || void 0 === Pe || Pe.setScale(ee, Me)
        },
        onScale: (ee, Me) => {
          eM(ee, {
            scale: Me
          }), (0, De.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `size:${ee}`
          })
        },
        onHidden: (ee, Me) => {
          eM(ee, {
            hidden: Me
          }), (0, De.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `${Me?"hide":"show"}:${ee}`
          })
        },
        onReset: ee => {
          eM(ee, ve.d)
        },
        locked: he,
        lockable: fM,
        onLocked: BM,
        note: (Me, Pe) => {
          const Be = Pe && me.length > 0 ? ee("hudLayout:overlapsNote", {
            names: (0, Xe.x)(me, ye, ee, Le)
          }) : null;
          if (Pe && Te(Me, Ve)) return (0, re.jsxs)(re.Fragment, {
            children: [Be && (0, re.jsx)("span", {
              children: Be
            }), (0, re.jsx)("span", {
              children: ee("hudLayout:floatingJoystickNote")
            }), !We && (0, re.jsx)(xe, {})]
          });
          if (Be) return Be;
          const fe = Pe && he.has(Me) ? ee("hudLayout:lockedNote") : null,
            Ee = Pe && Ce.has(Me) ? ee("hudLayout:contextSlotNote") : null;
          if (fe || Ee) return (0, re.jsxs)(re.Fragment, {
            children: [fe && (0, re.jsx)("span", {
              children: fe
            }), Ee && (0, re.jsx)("span", {
              children: Ee
            })]
          });
          if (Pe && (0, se.v)(Me, Ne.hudElements[Me]) && EM(Me)) return ee("hudLayout:rowIconNote");
          const Qe = aP[Me];
          return Pe && Qe ? ee(Qe) : (0, Xe.A)(Me) && (0, ve.t)(Ne.hudElements, Me) ? ee("hudLayout:inventoryHiddenNote", {
            name: (0, Xe.z)(Me, ye, ee, Le)
          }) : null
        }
      };
      return (0, re.jsxs)("div", {
        ref: le,
        className: "HudLayoutSettings",
        children: [(0, re.jsxs)("div", {
          ref: ze,
          className: "HudLayoutBody",
          children: [(0, re.jsx)("div", {
            className: "HudLayoutOrientation",
            children: ee("landscape" === Ee ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
          }), (0, re.jsx)(ZP, {
            preview: {
              layout: Me,
              orientation: Ee,
              selected: Qe,
              onSelect: de,
              onMove: PM,
              canMove: EM,
              actionButtons: ye,
              joystickFixed: Ve,
              presence: we,
              keyNames: Le,
              maxHeight: Ge,
              apiRef: Je,
              onMeasured: Ie,
              onReady: qe,
              lockable: fM
            },
            quick: {
              layout: Ne,
              actionButtons: ye,
              keyNames: Le,
              scaleCaps: Ze,
              overlaps: me,
              onScale: QM.onScale,
              onHidden: QM.onHidden,
              onReset: QM.onReset,
              locked: he,
              lockable: fM,
              onLocked: BM
            },
            onFullScreen: () => {
              ce(!0)
            },
            resting: pe,
            onSidePanel: Ye
          }), pe && (0, re.jsx)(kP, {
            layout: Me,
            orientation: Ee,
            selected: Qe,
            onSelect: de,
            onMove: PM,
            canMove: EM,
            actionButtons: ye,
            joystickFixed: Ve,
            presence: we,
            keyNames: Le,
            onScale: QM.onScale,
            onHidden: QM.onHidden,
            onReset: QM.onReset,
            locked: he,
            lockable: fM,
            onLocked: BM,
            apiRef: Je,
            onClose: je
          }), (0, re.jsx)(AP, {
            safe: Ne.hudSafe,
            onCommit: ee => {
              te((Me => (0, ve.vb)(Me, Ee, ee)))
            },
            onPreview: ee => {
              var Me;
              null === (Me = Je.current) || void 0 === Me || Me.setSafe(ee)
            }
          }), (0, re.jsx)(ie.d, {
            label: ee("hudLayout:snapCentre"),
            checked: Me.hudSnapCentre,
            onClick: ee => {
              (0, ve.hb)(ee)
            },
            circleInfoText: ee("hudLayout:snapCentreInfo")
          }), (0, re.jsx)(uP, {
            ...QM
          }), (0, re.jsx)(ie.h, {
            label: ee("hudLayout:shape"),
            options: ve.N.map((Me => ({
              value: Me,
              label: ee(`hudLayout:shape_${Me}`)
            }))),
            value: Me.hudShape,
            onChange: ee => {
              te((Me => ({
                ...Me,
                hudShape: ee
              }))), (0, De.reportAnalyticsClick)({
                id: "hud_layout.shape",
                value: ee
              })
            }
          }), (0, re.jsx)(ie.j, {
            name: ee("hudLayout:opacity"),
            min: ve.g,
            max: 1,
            step: .05,
            initValue: Me.hudKeyOpacity,
            format: ee => `${Math.round(100*ee)}%`,
            circleInfoText: ee("hudLayout:opacityInfo"),
            onChange: ee => {
              var Me;
              null === (Me = Je.current) || void 0 === Me || Me.setKeyStyle({
                hudKeyOpacity: ee
              })
            },
            onChangeComplete: ee => {
              (0, ve.db)(ee), (0, De.reportAnalyticsClick)({
                id: "hud_layout.edit",
                value: "opacity"
              })
            }
          }), (0, re.jsx)(mP, {
            colour: Me.hudKeyColour,
            previewApi: Je
          })]
        }), (0, re.jsx)(ge.K, {
          className: "HudLayoutResetAll",
          analyticsClick: {
            id: "hud_layout.reset_all"
          },
          onClick: () => {
            !async function() {
              const ee = ae.NotificationProvider.showPromptPopup({
                title: "hudLayout:resetAllTitle",
                subtitle: "hudLayout:resetAllSubtitle",
                confirmText: "hudLayout:resetAllConfirm",
                cancelText: "general:cancel",
                destructive: !0
              });
              !0 === await ee.getResult() && (0, ve.V)()
            }()
          },
          children: ee("hudLayout:resetAll")
        })]
      })
    }
    const wP = 350;
    const JP = [function() {
      const {
        t: ee
      } = (0, Be.A)(), [Me, Pe] = (0, fe.useState)(!1), Ee = (0, fe.useRef)(null);
      return (0, fe.useEffect)((() => {
        var ee;
        Me && (null === (ee = Ee.current) || void 0 === ee || ee.scrollIntoView({
          block: "start",
          behavior: "smooth"
        }))
      }), [Me]), (0, re.jsxs)("div", {
        className: "HudLayoutSection",
        children: [(0, re.jsx)(oe.b, {
          ref: Ee,
          icon: "arrows-up-down-left-right",
          title: ee("hudLayout:title"),
          sub: ee("hudLayout:entrySub"),
          expanded: Me,
          onClick: () => {
            Pe(!Me)
          }
        }), Me && (0, re.jsx)(oP, {})]
      })
    }, function() {
      const {
        t: ee
      } = (0, Be.A)(), {
        gameState: Me
      } = (0, Ue.o)(["gameState"]), Pe = (0, be.k)((0, de.k)("runningSpeed"), (0, de.k)("walkingSpeed")), fe = !(0, ve.t)((0, ne.e)().hudElements, "sprint");
      return "inGame" !== Me || Pe ? (0, re.jsx)(ie.d, {
        label: ee("touchSettings:sprintKey"),
        checked: fe,
        onClick: ee => {
          (0, ve.X)("sprint", !ee), (0, De.reportAnalyticsClick)({
            id: "touch_settings.sprint_key",
            value: ee ? "show" : "hide"
          })
        },
        circleInfoText: ee("touchSettings:sprintKeyInfo")
      }) : null
    }, function() {
      const {
        t: ee
      } = (0, Be.A)(), {
        joystickMode: Me,
        touchSpeedCurve: Pe,
        autorun: fe,
        jumpLock: Ee,
        touchEdgeGuard: Ne
      } = (0, Ue.o)(["clientEscMenuOptions"]).clientEscMenuOptions;
      return (0, re.jsxs)(re.Fragment, {
        children: [(0, re.jsx)(ie.h, {
          label: ee("settingsMenu:joystick"),
          options: Se.Rb.map((Me => ({
            value: Me,
            label: ee(Ie[Me])
          }))),
          value: Me,
          onChange: ee => {
            Ue.d.setClientEscMenuOptions({
              joystickMode: ee
            })
          },
          circleInfoText: ee("settingsMenu:joystickInfo")
        }), (0, re.jsx)(ie.d, {
          label: ee("settingsMenu:preciseWalking"),
          checked: Pe,
          onClick: ee => {
            Ue.d.setClientEscMenuOptions({
              touchSpeedCurve: ee
            })
          },
          circleInfoText: ee("settingsMenu:preciseWalkingInfo")
        }), (0, re.jsx)(ie.d, {
          label: ee("settingsMenu:autoRun"),
          checked: fe,
          onClick: ee => {
            Ue.d.setClientEscMenuOptions({
              autorun: ee
            })
          },
          circleInfoText: ee("settingsMenu:autoRunInfo")
        }), (0, re.jsx)(ie.d, {
          label: ee("settingsMenu:jumpLock"),
          checked: Ee,
          onClick: ee => {
            Ue.d.setClientEscMenuOptions({
              jumpLock: ee
            })
          },
          circleInfoText: ee("settingsMenu:jumpLockInfo")
        }), (0, re.jsx)(ie.d, {
          label: ee("touchSettings:stopAtEdges"),
          checked: Ne,
          onClick: ee => {
            Ue.d.setClientEscMenuOptions({
              touchEdgeGuard: ee
            })
          },
          circleInfoText: ee("touchSettings:stopAtEdgesInfo")
        })]
      })
    }, function() {
      return (0, re.jsx)(Ze.b, {})
    }, function() {
      const {
        t: ee
      } = (0, Be.A)(), {
        clientEscMenuOptions: Me
      } = (0, Ue.o)(["clientEscMenuOptions"]);
      return (0, Ae.c)() ? (0, re.jsx)(ie.d, {
        label: ee("settingsMenu:vibration"),
        checked: Me.vibration,
        onClick: ee => {
          Ue.d.setClientEscMenuOptions({
            vibration: ee
          })
        },
        circleInfoText: ee("settingsMenu:vibrationInfo")
      }) : null
    }];

    function XP() {
      return (0, re.jsx)(re.Fragment, {
        children: JP.map(((ee, Me) => (0, re.jsx)(ee, {}, Me)))
      })
    }
    var lP = Pe(10232),
      GP = Pe(10224),
      VP = Pe(1951);

    function yP() {
      const {
        t: ee
      } = (0, Be.A)(), Me = (0, lP.r)(), Pe = GP.e.filter((ee => void 0 !== Me[ee])).length;
      return (0, re.jsx)("div", {
        className: "ControlsContainer QuickChatPhrasesSection",
        children: (0, re.jsxs)(YP, {
          title: ee("quickChat:settingsTitle"),
          defaultOpen: !1,
          children: [GP.e.map(((ee, Pe) => (0, re.jsx)(LP, {
            phraseKey: ee,
            number: Pe + 1,
            custom: Me[ee]
          }, ee))), Pe > 1 && (0, re.jsx)(ge.K, {
            className: "QuickChatPhrasesResetAll",
            onClick: lP.h,
            children: ee("quickChat:resetAll")
          })]
        })
      })
    }

    function LP(ee) {
      let {
        phraseKey: Me,
        number: Pe,
        custom: Ee
      } = ee;
      const {
        t: Ne
      } = (0, Be.A)(), Qe = Ne(Me), Fe = null !== Ee && void 0 !== Ee ? Ee : Qe, Ue = (0, fe.useRef)(null);
      return (0, fe.useEffect)((() => {
        const ee = Ue.current;
        return () => {
          var Pe;
          ee && (null !== (Pe = (0, lP.e)()[Me]) && void 0 !== Pe ? Pe : Qe) === Fe && (0, lP.n)(Me, ee.value, Qe)
        }
      }), [Me, Qe, Fe]), (0, re.jsxs)("div", {
        className: "ControlRow QuickChatPhraseRow",
        children: [(0, re.jsx)(VP.d, {
          domRef: Ue,
          className: "QuickChatPhraseInput",
          defaultValue: Fe,
          maxLength: eM.$c,
          ariaLabel: Ne("quickChat:phraseNumber", {
            number: Pe
          }),
          onEnter: () => {
            var ee;
            null === (ee = Ue.current) || void 0 === ee || ee.blur()
          },
          onBlur: () => {
            var ee;
            const Pe = Ue.current;
            Pe && ((0, lP.n)(Me, Pe.value, Qe), Pe.value = null !== (ee = (0, lP.e)()[Me]) && void 0 !== ee ? ee : Qe)
          }
        }, Fe), (0, re.jsx)(ge.S, {
          className: "QuickChatPhraseReset",
          disabled: void 0 === Ee,
          ariaLabel: Ne("quickChat:resetPhrase", {
            number: Pe
          }),
          onClick: () => {
            (0, lP.j)(Me)
          },
          children: (0, re.jsx)(Je.c, {
            name: "rotate-left"
          })
        })]
      })
    }
    var CP = Pe(5306);

    function WP() {
      const {
        t: ee
      } = (0, Be.A)(), {
        isTouchScreen: Me,
        clientEscMenuOptions: Pe,
        gameState: Ne
      } = (0, Ue.o)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), Qe = (0, de.k)("ezBridging"), Fe = (0, de.k)("ezTowering"), Oe = "inGame" !== Ne || !0 === Qe, Re = (0, me.f)(), Ze = null !== Re && ("inGame" !== Ne || !0 === Fe), [, Se] = (0, fe.useReducer)((ee => ee + 1), 0), Ie = (0, ue.f)(), [De, be] = (0, fe.useState)(CP.g);
      return (0, re.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [Ie && (0, re.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, re.jsx)("div", {
            children: ee("controller:settingsControlsNote")
          }), (0, re.jsx)(ge.S, {
            onClick: () => {
              Ue.d.set({
                openSettingsCategory: "controller"
              })
            },
            children: ee("controller:settingsOpenController")
          })]
        }), (0, Ke.isTouchscreen)() && !(0, Ke.isMobile)() ? (0, re.jsx)(re.Fragment, {
          children: (0, re.jsx)(ie.d, {
            label: ee("settingsMenu:useTouchControls"),
            checked: De,
            onClick: ee => {
              (0, CP.c)(ee), be(ee)
            }
          })
        }) : null, Me && (0, re.jsx)(XP, {}), (Me || Ie) && (0, re.jsx)(yP, {}), Oe && (0, re.jsx)(ie.d, {
          label: ee("settingsMenu:ezBridging"),
          checked: Pe.ezBridging,
          onClick: ee => {
            Ue.d.setClientEscMenuOptions({
              ezBridging: ee
            })
          },
          circleInfoText: ee("settingsMenu:ezBridgingInfo")
        }), Ze && (0, re.jsx)(ie.d, {
          label: ee("settingsMenu:ezTowering"),
          checked: Pe.ezTowering,
          onClick: ee => {
            Ue.d.setClientEscMenuOptions({
              ezTowering: ee
            })
          },
          circleInfoText: ee("jump" === Re ? "ezTowering:jumpInfo" : "settingsMenu:ezToweringInfo")
        }), (0, re.jsx)(ie.d, {
          label: ee("settingsMenu:crouchToggle"),
          checked: Pe.crouchIsToggle,
          onClick: ee => {
            Ue.d.setClientEscMenuOptions({
              crouchIsToggle: ee
            })
          },
          circleInfoText: ee("settingsMenu:crouchToggleInfo")
        }), (0, re.jsx)(ie.d, {
          label: ee("settingsMenu:hideUiToggle"),
          checked: Pe.hideUiIsToggle,
          onClick: ee => {
            Ue.d.setClientEscMenuOptions({
              hideUiIsToggle: ee
            })
          },
          circleInfoText: ee("settingsMenu:hideUiToggleInfo")
        }), "mouseOnly" !== (0, ke.b)() && (0, re.jsx)(ie.j, {
          name: ee("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: Pe.touchscreenSensitivity,
          onChange: ee => {
            Ue.d.setClientEscMenuOptions({
              touchscreenSensitivity: ee
            })
          }
        }), !(0, Ke.isMobile)() && (0, re.jsx)(ie.j, {
          name: ee("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: Pe.mouseSensitivity,
          onChange: ee => {
            Ue.d.setClientEscMenuOptions({
              mouseSensitivity: ee
            })
          }
        }), !(0, Ke.isMobile)() && (0, re.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, re.jsx)("div", {
            className: "SliderText",
            children: ee("settingsMenu:keyBindings")
          }), Ee.f.map((Me => (0, re.jsx)(YP, {
            title: ee(Me.name.translationKey, Me.name.params),
            defaultOpen: Ee.i.has(Me.id),
            children: Me.actions.map((ee => (0, re.jsx)(TP, {
              noaAction: ee,
              forceUpdate: Se,
              clashesWith: Me.clashesWith,
              showPadGlyph: Ie
            }, ee)))
          }, Me.name.translationKey))), (0, re.jsx)(ge.K, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, Ee.E)(), Se()
            },
            children: ee("controls:resetBindings")
          })]
        })]
      })
    }

    function YP(ee) {
      let {
        title: Me,
        defaultOpen: Pe,
        children: Be
      } = ee;
      const [Ee, Ne] = (0, fe.useState)(Pe);
      return (0, re.jsxs)("div", {
        className: Fe()("ControlsSection", {
          Collapsed: !Ee
        }),
        children: [(0, re.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            Ne(!Ee)
          },
          children: [(0, re.jsx)("div", {
            className: "ControlsSectionTitle",
            children: Me
          }), (0, re.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), Ee && (0, re.jsx)("div", {
          className: "ControlsSectionRows",
          children: Be
        })]
      })
    }

    function TP(ee) {
      let {
        noaAction: Me,
        forceUpdate: Pe,
        clashesWith: Qe,
        showPadGlyph: Ue
      } = ee;
      const {
        t: Ke
      } = (0, Be.A)(), ke = (0, Re.e)(Me), [ie, de] = (0, fe.useState)(!1), [me, ue] = (0, fe.useState)("controls:clickToEnterNewBinding"), [Ze, Se] = (0, fe.useState)(null), [Ie, De] = (0, fe.useState)(null), be = (0, fe.useRef)(null);
      (0, fe.useEffect)((() => {
        ie && be.current && be.current.focus()
      }), [ie]);
      const ve = Ee.s[Me].filter((ee => Ne.k[ee]));
      let ne = null;
      const Ae = [],
        ae = Qe.flatMap((ee => {
          var Me, Pe;
          return null !== (Me = null === (Pe = Ee.f.find((Me => Me.id === ee))) || void 0 === Pe ? void 0 : Pe.actions) && void 0 !== Me ? Me : []
        }));
      for (const Be of ae) {
        if (Be === Me) continue;
        const ee = Ee.s[Be];
        for (const Me of ee) ve.includes(Me) && Ae.push(Ke(Ee.t[Be].translationKey, Ee.t[Be].params))
      }
      Ae.length > 0 && (ne = Ke("controls:sharedBindingsWarning") + " ", ne += Ae.join(", "));
      const oe = () => {
          de(!1), Se(null), ue("controls:clickToEnterNewBinding"), De(null)
        },
        we = () => "BindingInput_" + Me;
      return (0, re.jsxs)("div", {
        className: Fe()("ControlRow", {
          WarningBorder: null !== ne
        }),
        children: [(0, re.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, re.jsxs)("div", {
            className: "ControlName",
            children: [Ke(Ee.t[Me].translationKey, Ee.t[Me].params), Ue && ke && (0, re.jsx)(Oe.c, {
              glyph: ke,
              className: "ControlPadGlyph"
            })]
          }), (0, re.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, re.jsxs)("div", {
              className: "ControlBindingsList",
              children: [ve.map((ee => (0, re.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, re.jsx)("div", {
                  children: (0, Ee.m)(ee)
                }), (0, re.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const Be = (0, Ee.x)(Me, ee);
                    Be.isError() ? De(Be.asError().message) : De(null), Pe()
                  },
                  children: "\xd7"
                })]
              }, ee))), !ie && (0, re.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                onClick: () => {
                  de(!0), De(null)
                },
                children: (0, re.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), ie && (0, re.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, re.jsxs)("div", {
                className: "InputContainer",
                children: [(0, re.jsx)("div", {
                  className: "InputOverlay",
                  children: Ze ? (0, Ee.m)(Ze) : (0, re.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: Ke(me)
                  })
                }), (0, re.jsx)("input", {
                  ref: be,
                  id: we(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: ee => {
                    if ("Escape" === ee.code) return oe(), ee.preventDefault(), void ee.stopPropagation();
                    const Me = ee.code;
                    Ne.d.includes(Me) ? (De(null), Se(Me)) : (De("controls:keyIsReserved"), Se(null)), ee.preventDefault(), ee.stopPropagation()
                  },
                  onMouseDown: ee => {
                    const Me = "Mouse" + (ee.button + 1);
                    document.activeElement && document.activeElement.id === we() ? Ne.d.includes(Me) ? (De(null), Se(Me)) : (De("controls:keyIsReserved"), Se(null)) : ue("controls:enterNewBinding"), ee.stopPropagation()
                  },
                  onBlur: () => {
                    ue("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, re.jsx)(ge.h, {
                onPointerDown: ee => {
                  ee.preventDefault()
                },
                onClick: () => {
                  (0, Ee.e)(Me, Ze), Pe(), oe()
                },
                className: "ControlBindingAddButton",
                disabled: null === Ze,
                children: Ke("general:add")
              }), (0, re.jsx)("div", {
                className: "ControlBindingAddCancel",
                onClick: () => {
                  oe()
                },
                children: "\xd7"
              })]
            }), Ie && (0, re.jsx)("div", {
              className: "ControlBindingError",
              children: Ke(Ie)
            })]
          })]
        }), ne && (0, re.jsx)("div", {
          className: "ControlRowWarning",
          children: ne
        })]
      })
    }
  },
  10346: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ne
    });
    var Be = Pe(59),
      fe = Pe(1585),
      Ee = Pe(1456);
    const Ne = (0, Be.forwardRef)((function(ee, Me) {
      let {
        icon: Pe,
        title: Be,
        sub: Ne,
        expanded: Qe,
        onClick: Fe
      } = ee;
      return (0, Ee.jsxs)("button", {
        ref: Me,
        type: "button",
        className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
        "aria-expanded": Qe,
        onClick: Fe,
        children: [(0, Ee.jsx)(fe.c, {
          name: Pe,
          className: "FeaturedSettingsEntryIcon"
        }), (0, Ee.jsxs)("span", {
          className: "FeaturedSettingsEntryText",
          children: [(0, Ee.jsx)("span", {
            className: "FeaturedSettingsEntryTitle",
            children: Be
          }), (0, Ee.jsx)("span", {
            className: "FeaturedSettingsEntrySub",
            children: Ne
          })]
        }), (0, Ee.jsx)("span", {
          className: "FeaturedSettingsEntryChevron",
          children: "\u25be"
        })]
      })
    }))
  },
  10382: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ne
    });
    var Be = Pe(1251),
      fe = Pe.n(Be),
      Ee = Pe(1456);

    function Ne(ee) {
      let {
        label: Me,
        value: Pe,
        swatches: Be,
        customLabel: Ne,
        onChange: Qe
      } = ee;
      const Fe = !Be.some((ee => ee.colour === Pe));
      return (0, Ee.jsxs)("div", {
        className: "SettingBox SettingsColourRow",
        children: [(0, Ee.jsx)("div", {
          className: "SliderText",
          children: Me
        }), (0, Ee.jsxs)("div", {
          className: "SettingsSwatches",
          role: "radiogroup",
          "aria-label": Me,
          children: [Be.map((ee => (0, Ee.jsx)("button", {
            type: "button",
            role: "radio",
            "aria-checked": ee.colour === Pe,
            "aria-label": ee.label,
            "data-pad-focusable": !0,
            className: fe()("SettingsSwatch", {
              Selected: ee.colour === Pe
            }),
            style: {
              background: ee.colour
            },
            onClick: () => {
              Qe(ee.colour)
            }
          }, ee.colour))), (0, Ee.jsx)("label", {
            className: fe()("SettingsSwatch SettingsSwatchCustom", {
              Selected: Fe
            }),
            style: Fe ? {
              background: Pe
            } : void 0,
            title: Ne,
            "data-pad-focusable": !0,
            children: (0, Ee.jsx)("input", {
              type: "color",
              "aria-label": Ne,
              value: Pe,
              onChange: ee => {
                Qe(ee.target.value)
              }
            })
          })]
        })]
      })
    }
  },
  10117: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Re,
      f: () => Oe,
      h: () => Ue,
      i: () => ue,
      j: () => Ze,
      l: () => ke
    });
    var Be = Pe(1938),
      fe = Pe(2041);
    const Ee = ee => ee >= 56320 && ee <= 57343,
      Ne = ee => ee >= 55296 && ee <= 56319,
      Qe = (ee, Me) => Me >= 2 && Ee(ee.charCodeAt(Me - 1)) && Ne(ee.charCodeAt(Me - 2)) ? Me - 2 : Math.max(0, Me - 1),
      Fe = (ee, Me) => {
        let Pe;
        var Be, fe;
        return Pe = ee.start !== ee.end ? Me < 0 ? ee.start : ee.end : Me < 0 ? Qe(ee.value, ee.start) : (Be = ee.value, (fe = ee.start) + 1 < Be.length && Ne(Be.charCodeAt(fe)) && Ee(Be.charCodeAt(fe + 1)) ? fe + 2 : Math.min(Be.length, fe + 1)), {
          value: ee.value,
          start: Pe,
          end: Pe
        }
      },
      ge = ["text", "search", "url", "email", "tel", "password", "number"],
      Ue = ee => !(!(0, fe.d)(ee) || ee.isContentEditable || ee.hasAttribute("data-pad-no-osk")) && (ee instanceof HTMLTextAreaElement || ee instanceof HTMLInputElement && ge.includes(ee.type)),
      Ke = ee => null !== ee.selectionStart,
      ke = ee => {
        var Me, Pe;
        const {
          value: Be
        } = ee;
        return {
          value: Be,
          start: null !== (Me = ee.selectionStart) && void 0 !== Me ? Me : Be.length,
          end: null !== (Pe = ee.selectionEnd) && void 0 !== Pe ? Pe : Be.length
        }
      },
      ie = (ee, Me, Pe) => {
        if (ee.readOnly) return;
        const fe = ee instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(fe, "value").set.call(ee, Me.value), Ke(ee) && ee.setSelectionRange(Me.start, Me.end), (0, Be.h)(ee, new InputEvent("input", {
          bubbles: !0,
          inputType: Pe
        }))
      };
    let de = !1;
    const me = (ee, Me) => !!document.execCommand(ee, !1, Me) || (de || (de = !0, console.warn(`execCommand("${ee}") failed; the on-screen keyboard is setting the value directly`)), !1),
      Oe = (ee, Me) => {
        me("insertText", Me) || ie(ee, function(ee, Me) {
          let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
          const Be = ee.value.slice(0, ee.start),
            fe = ee.value.slice(ee.end);
          let Ee = Pe < 0 ? Me.length : Math.max(0, Pe - Be.length - fe.length);
          Ee > 0 && Ee < Me.length && Ne(Me.charCodeAt(Ee - 1)) && Ee--;
          const Qe = Me.slice(0, Ee),
            Fe = Be.length + Qe.length;
          return {
            value: Be + Qe + fe,
            start: Fe,
            end: Fe
          }
        }(ke(ee), Me, ee.maxLength), "insertText")
      },
      Re = ee => {
        me("delete") || ie(ee, (ee => {
          const Me = ee.start === ee.end ? Qe(ee.value, ee.start) : ee.start;
          return {
            value: ee.value.slice(0, Me) + ee.value.slice(ee.end),
            start: Me,
            end: Me
          }
        })(ke(ee)), "deleteContentBackward")
      },
      ue = (ee, Me) => {
        if (!Ke(ee)) return;
        const Pe = Fe(ke(ee), Me);
        ee.setSelectionRange(Pe.start, Pe.end)
      },
      Ze = ee => {
        Ke(ee) && 0 === ee.selectionStart && 0 === ee.selectionEnd && ee.setSelectionRange(ee.value.length, ee.value.length)
      }
  },
  10287: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Fe
    });
    var Be = Pe(24),
      fe = Pe(2516),
      Ee = Pe(1605),
      Ne = Pe(1646),
      Qe = Pe(5197);
    const Fe = async () => {
      if ((0, Ne.j)()) {
        if (!0 !== await Ee.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            destructive: !0
          }).getResult() || "inGame" !== Be.d.get("gameState")) return
      }
      const ee = await (0, Qe.c)();
      "stay" !== ee && "inGame" === Be.d.get("gameState") && ("save" === ee && (0, Qe.k)(), (0, fe.g)())
    }
  },
  10294: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Fe,
      e: () => Ee,
      g: () => Ne,
      h: () => fe,
      j: () => Qe
    });
    var Be = Pe(2298);
    const fe = "controllerPadShopOpen",
      Ee = ee => Be.i.includes(ee),
      Ne = ee => Object.values(ee).some((ee => !1 !== ee.canBuy && !ee.isRewardedAd)),
      Qe = (ee, Me, Pe) => {
        var Be, fe, Ne, Qe;
        const Fe = ee.filter((ee => !Ee(ee))),
          ge = null !== Me && ee.includes(Me) ? Me : null;
        return null !== ge && !Ee(ge) && Pe(ge) ? ge : null !== (Be = null !== (fe = null !== (Ne = null !== (Qe = Fe.find(Pe)) && void 0 !== Qe ? Qe : Fe[0]) && void 0 !== Ne ? Ne : ge) && void 0 !== fe ? fe : ee[0]) && void 0 !== Be ? Be : null
      },
      Fe = ee => ee.userInput || ee.isRewardedAd || "boolean" === typeof ee.isSelected ? null : JSON.stringify([ee.image, ee.cost, ee.currency, ee.amount, ee.customTitle, ee.buyButtonText, ee.description, ee.canBuy])
  },
  10318: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => ge,
      f: () => Ue
    });
    var Be = Pe(59),
      fe = Pe(1697),
      Ee = Pe(2359),
      Ne = Pe(1661),
      Qe = Pe(1690),
      Fe = Pe(1456);
    const ge = () => {
        const ee = (0, Ne.u)();
        if ((0, Be.useEffect)((() => {
            (0, Ne.k)()
          }), []), !ee) return null;
        const {
          ControllerCategory: Me
        } = ee;
        return (0, Fe.jsx)(Qe.b, {
          children: (0, Fe.jsx)(Me, {})
        })
      },
      Ue = () => {
        var ee;
        const Me = (0, Ne.u)(),
          [, Pe] = (0, Be.useReducer)((ee => ee + 1), 0);
        return (0, fe.h)(Ee.b, Pe), null !== (ee = null === Me || void 0 === Me ? void 0 : Me.hasActivePad()) && void 0 !== ee && ee
      }
  },
  10108: (ee, Me, Pe) => {
    Pe.d(Me, {
      B: () => ne,
      C: () => Ie,
      E: () => De,
      I: () => Oe,
      M: () => Fe,
      O: () => Ue,
      b: () => Re,
      c: () => ve,
      f: () => re,
      i: () => Se,
      k: () => de,
      o: () => me,
      q: () => ke,
      u: () => ie,
      v: () => be,
      y: () => ge
    });
    var Be = Pe(26),
      fe = Pe(1938),
      Ee = Pe(10115),
      Ne = Pe(10117),
      Qe = Pe(3465);
    const Fe = ee => (0, Ne.h)(ee),
      ge = ee => {
        const Me = ee.getBoundingClientRect();
        return {
          x: Me.left + Me.width / 2,
          y: Me.top + Me.height / 2
        }
      },
      Ue = (ee, Me, Pe) => ({
        bubbles: !0,
        cancelable: !0,
        composed: !0,
        view: window,
        clientX: ee.x,
        clientY: ee.y,
        screenX: ee.x,
        screenY: ee.y,
        button: Me,
        buttons: Pe,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: !0
      }),
      Ke = (ee, Me) => {
        (0, fe.h)(ee, Me)
      },
      ke = function(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const Be = 0 === Pe ? 1 : 2;
        Ke(ee, new PointerEvent("pointerdown", Ue(Me, Pe, Be))), Ke(ee, new MouseEvent("mousedown", Ue(Me, Pe, Be)))
      },
      ie = function(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        Ke(ee, new PointerEvent("pointerup", Ue(Me, Pe, 0))), Ke(ee, new MouseEvent("mouseup", Ue(Me, Pe, 0)))
      },
      de = function(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        ke(ee, Me, Pe), ie(ee, Me, Pe), Ke(ee, 0 === Pe ? new MouseEvent("click", Ue(Me, 0, 0)) : new MouseEvent("contextmenu", Ue(Me, 2, 0)))
      },
      me = function(ee, Me, Pe) {
        let {
          leaveBelow: Be = null,
          enterBelow: fe = null
        } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        if (ee !== Me) {
          if (null !== ee && void 0 !== ee && ee.isConnected) {
            const fe = {
              ...Ue(Pe, 0, 0),
              relatedTarget: Me
            };
            Ke(ee, new PointerEvent("pointerout", fe)), Ke(ee, new MouseEvent("mouseout", fe));
            const Ee = ee => !!Me && ee.contains(Me) || !!Be && ee.contains(Be);
            for (let Me = ee; Me && !Ee(Me); Me = Me.parentElement) Ke(Me, new PointerEvent("pointerleave", {
              ...fe,
              bubbles: !1
            })), Ke(Me, new MouseEvent("mouseleave", {
              ...fe,
              bubbles: !1
            }))
          }
          if (Me) {
            const Be = {
              ...Ue(Pe, 0, 0),
              relatedTarget: ee
            };
            Ke(Me, new PointerEvent("pointerover", Be)), Ke(Me, new MouseEvent("mouseover", Be));
            const Ee = [],
              Ne = Me => !(null === ee || void 0 === ee || !ee.isConnected) && Me.contains(ee) || !!fe && Me.contains(fe);
            for (let ee = Me; ee && !Ne(ee); ee = ee.parentElement) Ee.push(ee);
            for (const ee of Ee.reverse()) Ke(ee, new PointerEvent("pointerenter", {
              ...Be,
              bubbles: !1
            })), Ke(ee, new MouseEvent("mouseenter", {
              ...Be,
              bubbles: !1
            }));
            Ke(Me, new PointerEvent("pointermove", Ue(Pe, 0, 0))), Ke(Me, new MouseEvent("mousemove", Ue(Pe, 0, 0)))
          }
        } else Me && (Ke(Me, new PointerEvent("pointermove", Ue(Pe, 0, 0))), Ke(Me, new MouseEvent("mousemove", Ue(Pe, 0, 0))))
      },
      Oe = ee => {
        Be.i.cU(Ee.h, ee)
      },
      Re = ee => {
        if (Fe(ee)) return void Oe(ee);
        const Me = ee.hasAttribute("data-pad-focusable") ? ee.querySelector("a[href]") : null,
          Pe = null !== Me && void 0 !== Me ? Me : ee;
        de(Pe, ge(Pe))
      },
      ue = ".Dropdown-root.is-open",
      Ze = ee => {
        const Me = ee.querySelector(".Dropdown-control");
        return Re(Me), Me
      },
      Se = ee => {
        var Me;
        const Pe = null !== (Me = ee.closest(ue)) && void 0 !== Me ? Me : ee.querySelector(ue);
        return Pe ? Ze(Pe) : null
      },
      re = ee => {
        for (const Me of document.querySelectorAll(ue)) Me.contains(ee) || Ze(Me)
      },
      Ie = ee => null !== ee.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
      De = ee => {
        const Me = ee ? document.elementFromPoint(ee.x, ee.y) : null;
        return !(null === Me || void 0 === Me || !Me.closest("[data-pad-repeat]"))
      },
      be = ee => {
        var Me;
        return null !== (Me = [...ee.querySelectorAll("[data-pad-back]")].find(Qe.s)) && void 0 !== Me ? Me : null
      },
      ve = ee => {
        const Me = be(ee);
        return !!Me && (Re(Me), !0)
      },
      ne = ee => {
        var Me, Pe, Be, fe;
        return null !== (Me = null !== (Pe = null !== (Be = ee.getAttribute("data-pad-key")) && void 0 !== Be ? Be : ee.getAttribute("href")) && void 0 !== Pe ? Pe : null === (fe = ee.querySelector("a[href]")) || void 0 === fe ? void 0 : fe.getAttribute("href")) && void 0 !== Me ? Me : null
      }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);