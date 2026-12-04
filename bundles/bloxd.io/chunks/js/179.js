export const id = 179;
export const ids = [179];
export const modules = {
  10825: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => gs
    });
    var Ps = qs(25),
      as = qs(1467),
      Ys = qs(6707),
      bs = qs(1552);

    function gs(ss) {
      let {
        note: Ms
      } = ss;
      const {
        t: qs
      } = (0, as.H)(), {
        clientEscMenuOptions: gs
      } = (0, Ps.p)(["clientEscMenuOptions"]);
      return (0, bs.jsx)(Ys.b, {
        label: qs("touchSettings:actionButtons"),
        checked: gs.touchActionButtons,
        onClick: ss => {
          Ps.d.setClientEscMenuOptions({
            touchActionButtons: ss
          })
        },
        circleInfoText: qs("touchSettings:actionButtonsInfo"),
        note: Ms
      })
    }
  },
  10814: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Cq,
      f: () => yq
    });
    var Ps = qs(1467),
      as = qs(60),
      Ys = qs(2348),
      bs = qs(2359),
      gs = qs(1345),
      vs = qs.n(gs),
      Fs = qs(1785),
      zs = qs(25),
      Xs = qs(90),
      ds = qs(800),
      os = qs(6707),
      Bs = qs(3819),
      Os = qs(964),
      is = qs(2361),
      Ds = qs(2365),
      ts = qs(10821),
      Gs = qs(10825),
      Zs = qs(436),
      Us = qs(1552);
    const Qs = {
      floating: "settingsMenu:joystickFloating",
      fixed_shown: "settingsMenu:joystickFixed",
      fixed_hidden: "settingsMenu:joystickHidden"
    };
    var Ws = qs(1814),
      Es = qs(10833),
      cs = qs(3866),
      Ss = qs(3925);
    var ps = qs(10842);
    var Hs = qs(1666),
      Ks = qs(10850),
      ns = qs(1755),
      Is = qs(1713),
      ks = qs(10856);

    function xs(ss) {
      let {
        className: Ms,
        keepPlace: qs
      } = ss;
      return qs ? (0, Us.jsx)("div", {
        className: vs()(Ms, "Placeholder")
      }) : null
    }

    function Ls(ss) {
      let {
        id: Ms,
        elements: qs,
        actionButtons: as,
        keyNames: Ys,
        className: bs,
        keepPlace: gs,
        onHidden: vs
      } = ss;
      const {
        t: zs
      } = (0, Ps.H)();
      if (!ks.d[Ms].hide) return (0, Us.jsx)(xs, {
        className: bs,
        keepPlace: gs
      });
      const Xs = (0, cs.D)(qs, Ms);
      return (0, Us.jsx)(Fs.P, {
        className: bs,
        ariaLabel: zs(Xs ? "hudLayout:showElement" : "hudLayout:hideElement", {
          name: (0, ks.o)(Ms, as, zs, Ys)
        }),
        pressed: !Xs,
        onClick: () => {
          vs(Ms, !Xs)
        },
        children: (0, Us.jsx)(Is.c, {
          name: Xs ? "eye-slash" : "eye"
        })
      })
    }

    function Ts(ss) {
      let {
        id: Ms,
        elements: qs,
        actionButtons: as,
        keyNames: Ys,
        className: bs,
        keepPlace: gs,
        onlyWhenMoved: vs,
        locked: zs,
        onReset: Xs
      } = ss;
      const {
        t: ds
      } = (0, Ps.H)(), os = ks.d[Ms], Bs = (0, cs.U)(qs[Ms]);
      return !os.move && !os.scale || vs && Bs ? (0, Us.jsx)(xs, {
        className: bs,
        keepPlace: gs
      }) : (0, Us.jsx)(Fs.P, {
        className: bs,
        disabled: Bs || zs,
        ariaLabel: ds("hudLayout:resetElement", {
          name: (0, ks.o)(Ms, as, ds, Ys)
        }),
        analyticsClick: {
          id: "hud_layout.reset_element",
          value: Ms
        },
        onClick: ss => {
          vs && Rs(ss.currentTarget), Xs(Ms)
        },
        children: (0, Us.jsx)(Is.c, {
          name: "rotate-left"
        })
      })
    }

    function ls(ss) {
      let {
        id: Ms,
        actionButtons: qs,
        keyNames: as,
        className: Ys,
        keepPlace: bs,
        locked: gs,
        lockable: vs,
        onLocked: zs
      } = ss;
      const {
        t: Xs
      } = (0, Ps.H)();
      return vs || gs ? (0, Us.jsx)(Fs.P, {
        className: Ys,
        ariaLabel: Xs(gs ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
          name: (0, ks.o)(Ms, qs, Xs, as)
        }),
        pressed: gs,
        active: gs,
        analyticsClick: {
          id: "hud_layout.edit",
          value: `${gs?"unlock":"lock"}:${Ms}`
        },
        onClick: () => {
          zs(Ms, !gs)
        },
        children: (0, Us.jsx)(Is.c, {
          name: gs ? "lock" : "lock-open"
        })
      }) : (0, Us.jsx)(xs, {
        className: Ys,
        keepPlace: bs
      })
    }

    function As(ss) {
      let {
        className: Ms,
        open: qs,
        name: as,
        onToggle: Ys
      } = ss;
      const {
        t: bs
      } = (0, Ps.H)();
      return (0, Us.jsx)(Fs.P, {
        className: Ms,
        ariaLabel: bs(qs ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
          name: as
        }),
        pressed: qs,
        analyticsClick: {
          id: "hud_layout.children",
          value: qs ? "close" : "open"
        },
        onClick: () => {
          Ys(!qs)
        },
        children: (0, Us.jsx)(Is.c, {
          name: qs ? "angle-up" : "angle-down"
        })
      })
    }

    function fs(ss, Ms) {
      var qs;
      ss.contains(document.activeElement) && Ms.focus({
        preventScroll: !0
      }), null === (qs = (0, ns.f)()) || void 0 === qs || qs.handOverPadFocus(ss, Ms)
    }

    function Rs(ss) {
      const Ms = ss.closest("[data-hud-row]"),
        qs = null === Ms || void 0 === Ms ? void 0 : Ms.querySelector(".HudElementRowName");
      return !(!Ms || !qs) && (fs(Ms, qs), !0)
    }
    const ys = "button:not(:disabled), [role=button]:not([aria-disabled='true'])";

    function Cs(ss, Ms) {
      return "joystick" === ss && !Ms
    }

    function es() {
      const {
        t: ss
      } = (0, Ps.H)();
      return (0, Us.jsx)(Fs.P, {
        className: "HudFixJoystickButton",
        analyticsClick: {
          id: "hud_layout.fix_joystick"
        },
        onClick: ss => {
          const Ms = ss.currentTarget;
          if (!Rs(Ms)) {
            const ss = function(ss) {
              var Ms, qs;
              const Ps = [ss.previousElementSibling, ss.nextElementSibling].find((ss => ss instanceof HTMLElement && ss.matches(ys)));
              return null !== (Ms = null !== Ps && void 0 !== Ps ? Ps : null === (qs = ss.closest(".HudLayoutSidePanel, .HudFullScreenToolbar")) || void 0 === qs ? void 0 : qs.querySelector(`:is(${ys}):not(.HudFixJoystickButton)`)) && void 0 !== Ms ? Ms : null
            }(Ms);
            ss && fs(Ms, ss)
          }
          zs.d.setClientEscMenuOptions({
            joystickMode: "fixed_shown"
          })
        },
        children: ss("hudLayout:fixJoystick")
      })
    }
    var hs = qs(74),
      Ns = qs(1534),
      us = qs(4921),
      Vs = qs(4409),
      ws = qs(10864),
      rs = qs(10869),
      ms = qs(3921),
      sM = qs(3933),
      MM = qs(4989),
      qM = qs(450),
      PM = qs(10871);
    const aM = ss => ({
      [ks.c]: ss
    });

    function YM(ss) {
      let {
        id: Ms,
        slot: qs,
        icon: Ps,
        label: Ys,
        hidden: bs,
        className: gs,
        face: Fs
      } = ss;
      const zs = (0, as.useRef)(null);
      return (0, as.useLayoutEffect)((() => {
        Fs && zs.current && (0, PM.o)(zs.current, Fs)
      }), [Fs]), (0, Us.jsxs)("div", {
        className: vs()("TouchKeyHit", `TouchSlot${qs}`, gs, {
          HudPreviewGhost: bs.has(Ms)
        }),
        ...aM(Ms),
        children: [Fs && (0, Us.jsx)("div", {
          ref: zs,
          className: vs()("TouchKey", {
            Labelled: Fs.classList.contains("Labelled")
          })
        }), !Fs && (0, Us.jsxs)("div", {
          className: vs()("TouchKey", {
            Labelled: void 0 !== Ys
          }),
          children: [Ps && (0, Us.jsx)(Is.c, {
            name: Ps
          }), void 0 !== Ys && (0, Us.jsx)("span", {
            className: "TouchKeyLabel",
            children: Ys
          })]
        })]
      })
    }

    function bM(ss) {
      let {
        item: Ms,
        selected: qs
      } = ss;
      const Ps = (0, as.useRef)(null);
      return (0, as.useLayoutEffect)((() => {
        Ps.current && (0, PM.o)(Ps.current, Ms)
      }), [Ms]), (0, Us.jsx)("div", {
        ref: Ps,
        className: vs()("InvenItem", {
          Selected: qs
        })
      })
    }
    const gM = {
        emotes: "face-smile",
        perspective: "video",
        scoreboard: "list",
        tasks: "bars",
        cosmetics: "shirt",
        invite: "user-plus",
        settings: "gear"
      },
      vM = ss => void 0 === ss ? {} : {
        style: {
          "--parked": ss
        }
      };

    function FM(ss) {
      let {
        id: Ms,
        hidden: qs,
        parked: Ps,
        unslotted: as = !1
      } = ss;
      return (0, Us.jsx)("div", {
        className: vs()("TopRightIcon", sM.k[Ms], {
          HudPreviewGhost: qs.has(Ms),
          [ms.d]: void 0 !== Ps,
          [ms.h]: as
        }),
        ...vM(Ps),
        children: (0, Us.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          ...aM(Ms),
          children: (0, Us.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, Us.jsx)(Is.c, {
              name: gM[Ms]
            })
          })
        })
      })
    }

    function zM(ss) {
      let {
        portraitPhone: Ms,
        icons: qs,
        pinnedIcons: Ps,
        hidden: Ys,
        moved: bs,
        trayState: gs
      } = ss;
      const Fs = Ms ? (0, ms.H)(qs) : [],
        zs = qs.filter((ss => "settings" === ss)),
        Xs = qs.filter((ss => "settings" !== ss && !Fs.includes(ss))).reverse(),
        ds = Fs.length > 0 && "gone" === gs,
        os = [...zs, ...ds ? ["tray"] : [], ...Xs].filter((ss => "tray" === ss || Ys.has(ss) && !bs.has(ss))),
        Bs = ss => {
          const Ms = os.indexOf(ss);
          return Ms < 0 ? void 0 : Ms
        },
        Os = (ss, Ms) => (0, Us.jsx)(FM, {
          id: ss,
          hidden: Ys,
          parked: Ms ? Bs(ss) : void 0,
          unslotted: Ms && Ys.has(ss) && bs.has(ss)
        }, ss);
      return (0, Us.jsxs)("div", {
        className: vs()("TopRightIcons TouchInGame", {
          Column: Ms
        }),
        children: [zs.map((ss => Os(ss, !0))), Fs.length > 0 && (0, Us.jsxs)("div", {
          className: vs()("TopRightIcon TopRightTrayToggle Open", {
            [ms.d]: ds
          }),
          ...vM(Bs("tray")),
          children: [(0, Us.jsx)("div", {
            className: vs()("UiItemIcon SmallTextBold", {
              HudPreviewGhost: "filled" !== gs
            }),
            children: (0, Us.jsx)("div", {
              className: "ScaleOnHover",
              children: (0, Us.jsx)(Is.c, {
                name: "ellipsis"
              })
            })
          }), (0, Us.jsx)("div", {
            className: "TopRightTray",
            children: Fs.map((ss => Os(ss, !1)))
          })]
        }), Xs.map((ss => (0, Us.jsxs)(as.Fragment, {
          children: ["perspective" === ss && null !== Ps.rightOfCamera && (0, Us.jsx)(XM, {
            icon: Ps.rightOfCamera
          }), Os(ss, !0)]
        }, ss))), null !== Ps.leftEnd && (0, Us.jsx)(XM, {
          icon: Ps.leftEnd
        })]
      })
    }

    function XM(ss) {
      let {
        icon: Ms
      } = ss;
      return (0, Us.jsx)("div", {
        className: "TopRightIcon",
        children: (0, Us.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          children: (0, Us.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, Us.jsx)(Is.c, {
              name: Ms
            })
          })
        })
      })
    }

    function dM(ss) {
      let {
        next: Ms,
        hidden: qs
      } = ss;
      return (0, Us.jsx)("div", {
        className: vs()("HotBarArrow", Ms ? "Next" : "Previous", {
          HudPreviewGhost: qs
        }),
        ...aM("arrows"),
        children: (0, Us.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          children: (0, Us.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, Us.jsx)(Is.c, {
              name: Ms ? "caret-right" : "caret-left"
            })
          })
        })
      })
    }

    function oM() {
      return (0, Us.jsx)("div", {
        className: "SocialBarContainer",
        children: (0, Us.jsx)("div", {
          className: "SocialBarOuter",
          children: (0, Us.jsx)("div", {
            className: "SocialBar",
            children: (0, Us.jsx)("div", {
              className: "CondensedSocialBarInner",
              children: (0, Us.jsx)("div", {
                className: "CondensedSectionsContainer",
                children: (0, Us.jsxs)("div", {
                  className: "CondensedSections",
                  children: [(0, Us.jsxs)("div", {
                    className: "CondensedSection CondensedSectionFriendRequests",
                    children: [(0, Us.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, Us.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, Us.jsx)(Is.c, {
                        name: "user-clock"
                      })
                    })]
                  }), (0, Us.jsx)("div", {
                    className: "SocialBarDividerContainer",
                    children: (0, Us.jsx)("div", {
                      className: "SocialBarDivider"
                    })
                  }), (0, Us.jsxs)("div", {
                    className: "CondensedSection CondensedSectionOnlineFriends",
                    children: [(0, Us.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, Us.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, Us.jsx)(Is.c, {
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
    const BM = [{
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

    function OM(ss) {
      let {
        ghost: Ms
      } = ss;
      const {
        t: qs
      } = (0, Ps.H)();
      return (0, Us.jsx)("div", {
        className: vs()("EffectInfosWrapper", {
          HudPreviewGhost: Ms
        }),
        ...aM("effects"),
        children: BM.map((ss => {
          let {
            icon: Ms,
            labelKey: Ps,
            level: as,
            leftMs: Ys
          } = ss;
          return (0, Us.jsxs)("div", {
            className: "EffectInfo",
            children: [(0, Us.jsx)("span", {
              className: "EffectInfoIcon HudPreviewEffectIcon",
              children: (0, Us.jsx)(Is.c, {
                name: Ms
              })
            }), (0, Us.jsxs)("div", {
              className: vs()("EffectInfoRightSide", {
                Untimed: null === Ys
              }),
              children: [(0, Us.jsxs)("div", {
                className: "EffectInfoNameWrapper",
                children: [(0, Us.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: qs(Ps)
                }), as > 1 && (0, Us.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: (0, qM.R)(as)
                })]
              }), null !== Ys && (0, Us.jsx)("div", {
                className: "EffectInfoDuration SmallTextLight",
                children: (0, qM.kb)(Ys)
              })]
            })]
          }, Ps)
        }))
      })
    }
    const JM = {
        J: "JumpKey",
        C: "CrouchKey"
      },
      iM = {
        P: {
          icon: "crosshairs",
          labelKey: "touchKeys:scope"
        },
        X: {
          icon: "feather-pointed",
          labelKey: "touchKeys:fly"
        }
      },
      DM = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      tM = {
        0: "swords",
        1: "hammer",
        2: "cube",
        3: "cubes",
        5: "cookie"
      };

    function GM(ss) {
      let {
        presence: Ms,
        portraitPhone: qs,
        hidden: as,
        actionButtons: Ys,
        joystickFixed: bs,
        keysAbove: gs,
        auraBar: Fs,
        trayState: zs,
        moved: ds
      } = ss;
      const {
        t: os
      } = (0, Ps.H)(), {
        faces: Bs,
        items: Os
      } = Ms, is = ss => ({
        HudPreviewGhost: (0, ks.y)(ss).some((ss => as.has(ss)))
      });
      return (0, Us.jsxs)("div", {
        className: "InGameUi HudPreviewInGameUi",
        children: [(0, Us.jsx)("div", {
          className: "InGameHeaderContainer Touchscreen",
          children: (0, Us.jsxs)("div", {
            className: "InGameHeader",
            children: [(0, Us.jsx)("div", {
              className: "InGameHeaderLogo",
              children: "bloxd.io"
            }), (0, Us.jsx)("div", {
              className: "InGameHeaderSpacer"
            }), (0, Us.jsx)("div", {
              className: "InGameHeaderGameName",
              children: os("hudLayout:previewGameName")
            })]
          })
        }), (0, Us.jsx)("div", {
          className: "TopLeftElements",
          children: (0, Us.jsx)("div", {
            className: "InGameHeaderAndChat",
            children: (0, Us.jsxs)("div", {
              className: "Chat",
              children: [(0, Us.jsx)("div", {
                className: "ChatMessages HideScrollbar",
                children: [os("hudLayout:previewChatLine"), os("hudLayout:previewChatJoined", {
                  name: "Arthur"
                }), os("hudLayout:previewChatJoined", {
                  name: "Alex"
                })].map((ss => (0, Us.jsx)("div", {
                  className: "MessageWrapper",
                  children: (0, Us.jsx)("div", {
                    className: "TextFromServer",
                    children: (0, Us.jsx)("div", {
                      className: "IndividualText",
                      children: ss
                    })
                  })
                }, ss)))
              }), (0, Us.jsxs)("div", {
                className: "ChatIcons",
                children: [(0, Us.jsx)("button", {
                  type: "button",
                  tabIndex: -1,
                  className: vs()("ChatIconWrapper SmallTextLight", is("chat")),
                  ...aM("chat"),
                  children: (0, Us.jsx)(Is.c, {
                    name: "comment-dots",
                    className: "ChatIcon"
                  })
                }), (0, Us.jsx)("div", {
                  className: "QuickChat",
                  children: (0, Us.jsx)("button", {
                    type: "button",
                    tabIndex: -1,
                    className: vs()("QuickChatIconWrapper SmallTextLight", is("quickChat")),
                    ...aM("quickChat"),
                    children: (0, Us.jsx)(Is.c, {
                      name: "comment-smile",
                      className: "QuickChatIcon"
                    })
                  })
                })]
              })]
            })
          })
        }), (0, Us.jsx)("div", {
          className: "RightElements RightElementsTouchscreen",
          children: (0, Us.jsxs)("div", {
            className: "TopRightElements",
            children: [(0, Us.jsx)("div", {
              className: "TopRightElementsLeft",
              children: (0, Us.jsx)("div", {
                className: "TopRightIconsContainer",
                ...aM("menu"),
                children: (0, Us.jsx)(zM, {
                  portraitPhone: qs,
                  icons: Ms.rowIcons,
                  pinnedIcons: Ms.pinnedIcons,
                  hidden: as,
                  trayState: zs,
                  moved: ds
                })
              })
            }), Xs.featureFlags.useSocialFeatures && (0, Us.jsx)("div", {
              className: "TopRightElementsRight",
              children: (0, Us.jsx)(oM, {})
            })]
          })
        }), (0, Us.jsx)("div", {
          className: "HudPreviewCrosshair"
        }), (0, Us.jsx)("div", {
          className: "TouchInteractHit HudPreviewInteract",
          children: (0, Us.jsxs)("div", {
            className: "TouchInteractKey",
            ...aM("interact"),
            children: [(0, Us.jsx)("div", {
              className: "TouchInteractIcon",
              children: (0, Us.jsx)(Is.c, {
                name: "hand-back-point-up"
              })
            }), (0, Us.jsx)("div", {
              children: os("hudLayout:previewInteract")
            })]
          })
        }), (0, Us.jsx)("div", {
          className: "BottomCentre",
          children: (0, Us.jsxs)("div", {
            className: "BottomElements",
            children: [(0, Us.jsx)("div", {
              className: "BottomLeftElements Touch",
              children: (0, Us.jsx)(OM, {
                ghost: as.has("effects")
              })
            }), (0, Us.jsxs)("div", {
              className: "BottomMiddleElements",
              children: [(0, Us.jsx)("div", {
                className: "BottomScreenStatBarList",
                ...aM("hotbar"),
                children: (0, Us.jsx)("div", {
                  className: "BottomScreenStatBarWrapper",
                  children: (0, Us.jsxs)("div", {
                    className: "BottomScreenStatBarBackground",
                    children: [(0, Us.jsx)("div", {
                      className: "BottomScreenStatBar HealthBar",
                      style: {
                        transform: "scaleX(0.8)",
                        transformOrigin: "left center"
                      }
                    }), (0, Us.jsxs)("div", {
                      className: "BottomScreenStatBarText SmallTextBold",
                      children: [(0, Us.jsx)(Is.c, {
                        name: "heart"
                      }), " 80/100"]
                    })]
                  })
                })
              }), Fs && (0, Us.jsxs)("div", {
                className: "AuraBarWrapper",
                children: [(0, Us.jsxs)("div", {
                  className: "AuraBarLabel SmallTextBold",
                  children: [(0, Us.jsx)("img", {
                    className: "AuraBarLabelImage",
                    src: (0, MM.c)("glint"),
                    alt: ""
                  }), (0, Us.jsx)("div", {
                    className: "AuraBarLabelText",
                    children: "0"
                  })]
                }), (0, Us.jsx)("div", {
                  className: "AuraBar",
                  children: (0, Us.jsx)("div", {
                    className: "AuraBarBackground",
                    style: {
                      width: "40%"
                    }
                  })
                })]
              }), (0, Us.jsx)("div", {
                className: "HotBarRow",
                children: (0, Us.jsx)("div", {
                  className: vs()("HotBarContainer Touch", {
                    KeysAbove: gs
                  }),
                  children: (0, Us.jsxs)("div", {
                    className: "HotBar",
                    ...aM("hotbar"),
                    children: [(0, Us.jsxs)("div", {
                      className: vs()("TouchInventoryKeys", {
                        NoAuraBar: !Fs
                      }),
                      children: [(0, Us.jsx)("div", {
                        className: vs()("TouchInventoryKey ShopKey", is("shop"), {
                          Hidden: !Ms.shop
                        }),
                        ...aM("shop"),
                        children: (0, Us.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, Us.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, Us.jsx)(Is.c, {
                              name: "cart-shopping"
                            })
                          })
                        })
                      }), (0, Us.jsx)("div", {
                        className: vs()("TouchInventoryKey BagKey", is("bag"), {
                          Hidden: !Ms.bag
                        }),
                        ...aM("bag"),
                        children: (0, Us.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, Us.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, Us.jsx)(Is.c, {
                              name: "backpack"
                            })
                          })
                        })
                      })]
                    }), (0, Us.jsx)(dM, {
                      next: !1,
                      hidden: as.has("arrows")
                    }), (0, Us.jsxs)("div", {
                      className: "HotBarGameItemsContainer",
                      children: [null !== Os && Os.map(((ss, Ms) => (0, Us.jsx)(bM, {
                        item: ss,
                        selected: ss.classList.contains("Selected")
                      }, Ms))), null === Os && DM.map((ss => {
                        const Ms = tM[ss];
                        return (0, Us.jsx)("div", {
                          className: vs()("InvenItem", {
                            Selected: 0 === ss
                          }),
                          children: Ms && (0, Us.jsx)("div", {
                            className: "HudPreviewItem",
                            children: (0, Us.jsx)(Is.c, {
                              name: Ms
                            })
                          })
                        }, ss)
                      }))]
                    }), (0, Us.jsx)(dM, {
                      next: !0,
                      hidden: as.has("arrows")
                    })]
                  })
                })
              })]
            }), (0, Us.jsx)("div", {
              className: "BottomRightElements",
              children: (0, Us.jsxs)("div", {
                className: "TouchComponentsButtons",
                children: [null !== Bs && PM.j.map((ss => {
                  const Ms = Bs[ss];
                  return Ms && (0, Us.jsx)(YM, {
                    id: PM.f[ss],
                    slot: ss,
                    face: Ms,
                    className: JM[ss],
                    hidden: as
                  }, ss)
                })), (0, PM.q)(Ms, Ys).map((ss => (0, Us.jsx)(YM, {
                  id: PM.f[ss],
                  slot: ss,
                  icon: iM[ss].icon,
                  label: os(iM[ss].labelKey),
                  className: "HudPreviewContextSlot",
                  hidden: as
                }, ss))), null === Bs && (0, Us.jsxs)(Us.Fragment, {
                  children: [(0, Us.jsx)(YM, {
                    id: "jump",
                    slot: "J",
                    icon: "arrow-up-from-line",
                    className: "JumpKey",
                    hidden: as
                  }), (0, Us.jsx)(YM, {
                    id: "crouch",
                    slot: "C",
                    icon: "arrow-down-to-line",
                    className: "CrouchKey",
                    hidden: as
                  }), Ys && (0, Us.jsxs)(Us.Fragment, {
                    children: [(0, Us.jsx)(YM, {
                      id: "attack",
                      slot: "A",
                      icon: "swords",
                      hidden: as
                    }), (0, Us.jsx)(YM, {
                      id: "use",
                      slot: "U",
                      icon: "hand-back-point-up",
                      hidden: as
                    })]
                  }), (0, PM.k)(Ys).map((ss => (0, Us.jsx)(YM, {
                    id: PM.f[ss],
                    slot: ss,
                    icon: iM[ss].icon,
                    label: os(iM[ss].labelKey),
                    hidden: as
                  }, ss))), (0, Us.jsx)(YM, {
                    id: "game",
                    slot: "G",
                    icon: "bolt",
                    hidden: as
                  }), (0, Us.jsx)(YM, {
                    id: "zoom",
                    slot: "Z",
                    icon: "magnifying-glass-plus",
                    hidden: as
                  }), (0, Us.jsx)(YM, {
                    id: "drop",
                    slot: "D",
                    icon: "hand-holding-box",
                    hidden: as
                  })]
                })]
              })
            })]
          })
        }), (0, Us.jsxs)("div", {
          className: "TouchMovementWrapper",
          children: [(0, Us.jsx)("div", {
            className: "JoystickZone HudPreviewJoystickZone",
            children: (0, Us.jsxs)("div", {
              className: vs()("Joystick Resting HudPreviewJoystick", {
                Floating: !bs
              }),
              ...aM("joystick"),
              children: [(0, Us.jsx)("div", {
                className: "JoystickBase"
              }), (0, Us.jsx)("div", {
                className: "JoystickKnob"
              })]
            })
          }), Ms.sprint && (0, Us.jsx)("div", {
            className: vs()("TouchSprintHit", is("sprint"), {
              AtHome: !bs
            }),
            ...aM("sprint"),
            children: (0, Us.jsx)("div", {
              className: "TouchKey TouchSprintKey Lit",
              children: (0, Us.jsx)(Is.c, {
                name: "person-running"
              })
            })
          })]
        })]
      })
    }

    function ZM() {
      const [ss, Ms] = (0, as.useState)({}), qs = (0, as.useCallback)((ss => {
        Ms((Ms => [...new Set([...Object.keys(Ms), ...Object.keys(ss)])].every((qs => Ms[qs] === ss[qs])) ? Ms : ss))
      }), []);
      return [ss, qs]
    }
    const UM = .05;

    function QM(ss) {
      var Ms;
      let {
        selected: qs,
        layout: as,
        actionButtons: Ys,
        keyNames: bs,
        overlaps: gs,
        scaleCaps: zs,
        joystickFixed: Xs,
        onScale: ds,
        onHidden: os,
        onReset: Bs,
        locked: Os,
        lockable: is,
        onLocked: Ds,
        extra: ts
      } = ss;
      const {
        t: Gs
      } = (0, Ps.H)(), Zs = qs ? ks.d[qs] : null, Qs = null !== qs && Os.has(qs), Ws = qs ? (0, cs.N)(as.hudElements, qs)[2] : 1, Es = null !== (Ms = qs && zs[qs]) && void 0 !== Ms ? Ms : cs.l, Ss = ss => {
        qs && ds(qs, Math.min(Es, Math.round(100 * (Ws + .1 * ss)) / 100))
      };
      return (0, Us.jsxs)(Us.Fragment, {
        children: [(0, Us.jsxs)("div", {
          className: vs()("HudQuickName SmallTextBold", {
            Overlap: gs.length > 0
          }),
          children: [gs.length > 0 && (0, Us.jsx)(Is.c, {
            name: "triangle-exclamation"
          }), Zs ? (0, ks.o)(Zs.id, Ys, Gs, bs) : Gs("hudLayout:fullScreenHint"), gs.length > 0 && (0, Us.jsx)("span", {
            className: "HudQuickOverlap",
            children: Gs("hudLayout:overlapsShort", {
              names: (0, ks.m)(gs, Ys, Gs, bs)
            })
          })]
        }), (null === Zs || void 0 === Zs ? void 0 : Zs.scale) && (0, Us.jsxs)("div", {
          className: "HudQuickSize",
          children: [(0, Us.jsx)(Fs.P, {
            disabled: Qs || Ws <= cs.p,
            ariaLabel: Gs("hudLayout:smaller"),
            onClick: () => {
              Ss(-1)
            },
            children: (0, Us.jsx)(Is.c, {
              name: "minus"
            })
          }), (0, Us.jsx)("span", {
            className: "HudQuickSizeValue",
            children: `${Math.round(100*Ws)}%`
          }), (0, Us.jsx)(Fs.P, {
            disabled: Qs || Ws >= Es,
            ariaLabel: Gs("hudLayout:larger"),
            onClick: () => {
              Ss(1)
            },
            children: (0, Us.jsx)(Is.c, {
              name: "plus"
            })
          })]
        }), (Zs || ts) && (0, Us.jsxs)("div", {
          className: "HudQuickActions",
          children: [Zs && (0, Us.jsxs)(Us.Fragment, {
            children: [(0, Us.jsx)(ls, {
              id: Zs.id,
              actionButtons: Ys,
              keyNames: bs,
              locked: Qs,
              lockable: is(Zs.id),
              onLocked: Ds
            }), (0, Us.jsx)(Ls, {
              id: Zs.id,
              elements: as.hudElements,
              actionButtons: Ys,
              keyNames: bs,
              onHidden: os
            }), (0, Us.jsx)(Ts, {
              id: Zs.id,
              elements: as.hudElements,
              actionButtons: Ys,
              keyNames: bs,
              locked: Qs,
              onReset: Bs
            }), Cs(Zs.id, Xs) && (0, Us.jsx)(es, {})]
          }), ts]
        })]
      })
    }
    var WM = qs(1359),
      EM = qs(5752);
    const cM = "HudPreviewDoc",
      SM = {
        hotbar: "TouchHotbar",
        keysAbove: "TouchHotbarKeysAbove",
        hasShop: "TouchHotbarHasShop",
        hasBag: "TouchHotbarHasBag"
      },
      pM = new Set([cM, ...Object.values(SM)]),
      HM = new Set(cs.J.map(sM.z)),
      KM = new Set(sM.g),
      nM = 'style, link[rel="stylesheet"]';

    function IM(ss, Ms, qs, Ps) {
      const as = new Map,
        Ys = new Set,
        bs = new URL(ss.baseURI).origin,
        gs = Ms => {
          var qs;
          if ("LINK" !== Ms.nodeName) return !0;
          const Ps = null === (qs = Ms.getAttribute("href")) || void 0 === qs ? void 0 : qs.trim();
          if (!Ps) return !1;
          try {
            return new URL(Ps, ss.baseURI).origin === bs
          } catch {
            return !1
          }
        };
      let vs = null;
      const Fs = () => {
          vs !== (0 === Ys.size) && (vs = 0 === Ys.size, null === Ps || void 0 === Ps || Ps(vs))
        },
        zs = ss => {
          const Ms = ss.cloneNode(!0);
          if ("LINK" === Ms.tagName) {
            Ys.add(Ms);
            const ss = () => {
              Ys.delete(Ms), Fs()
            };
            Ms.addEventListener("load", ss), Ms.addEventListener("error", ss), qs && Ms.addEventListener("load", qs)
          }
          return Ms
        },
        Xs = () => {
          const Ps = function(ss) {
              const Ms = [...ss.body.children].filter((ss => ss.matches(nM)));
              return [...ss.head.querySelectorAll(nM), ...Ms]
            }(ss).filter(gs),
            bs = new Set(Ps);
          for (const [ss, Ms] of as) bs.has(ss) || (Ms.remove(), as.delete(ss), Ys.delete(Ms));
          let vs = null;
          for (let ss = Ps.length - 1; ss >= 0; ss--) {
            const Ys = Ps[ss];
            let bs = as.get(Ys);
            bs ? "STYLE" === Ys.tagName && bs.textContent !== Ys.textContent && (bs.textContent = Ys.textContent, null === qs || void 0 === qs || qs()) : (bs = zs(Ys), as.set(Ys, bs), Ms.head.insertBefore(bs, vs)), vs = bs
          }
          Fs()
        };
      Xs();
      const ds = new MutationObserver(Xs);
      return ds.observe(ss.head, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), ds.observe(ss.body, {
        childList: !0
      }), () => {
        ds.disconnect()
      }
    }

    function kM(ss, Ms, qs) {
      let {
        keysAbove: Ps
      } = qs;
      const as = [...ss.documentElement.classList].filter((ss => !pM.has(ss) && !KM.has(ss))),
        Ys = [...Ms.documentElement.classList].filter((ss => KM.has(ss))),
        bs = [cM, SM.hotbar, SM.hasShop, SM.hasBag];
      Ps && bs.push(SM.keysAbove), Ms.documentElement.className = [...as, ...bs, ...Ys].join(" ")
    }
    const xM = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"];

    function LM(ss, Ms, qs, Ps, as) {
      const Ys = (0, cs.K)(qs, Ps, "joystick"),
        bs = (0, sM.A)((0, sM.K)(qs, Ps, as), Ps),
        gs = bs.classes.filter((ss => !HM.has(ss))),
        vs = Ms.documentElement,
        Fs = qs.hudLayouts[Ps].hudSafe,
        zs = (0, sM.D)(Fs, window.innerWidth, window.innerHeight, TM(), Fs ? (0, sM.M)(Ms) : 0);
      (0, sM.Q)({
        ...bs,
        classes: gs
      }, {
        vars: vs,
        safe: vs,
        classes: vs
      }), vs.style.setProperty("--preview-joystick-shift-left", `${zs[3]}px`), vs.style.setProperty("--preview-joystick-shift-bottom", `${zs[2]}px`), vs.style.setProperty("--preview-joystick-scale", String(Ys[2])), (0, EM.e)(vs, Ms, qs, Ps);
      for (const Xs of xM) vs.style.setProperty(Xs, ss.documentElement.style.getPropertyValue(Xs) || "0px")
    }

    function TM() {
      return (0, sM.I)(zs.d.get("notchSize"), window.innerWidth, window.innerHeight)
    }

    function lM(ss) {
      return (0, sM.v)(TM(), (0, sM.M)(ss))
    }

    function AM(ss, Ms, qs) {
      const Ps = ss.documentElement.style,
        as = (0, sM.E)(Ms),
        Ys = Ps.getPropertyValue(as);
      try {
        return qs((ss => {
          Ps.setProperty(as, String(ss))
        }))
      } finally {
        "" === Ys ? Ps.removeProperty(as) : Ps.setProperty(as, Ys)
      }
    }

    function fM(ss, Ms) {
      const [qs, Ps] = AM(ss, "hotbar", (Ms => {
        const qs = qs => {
          var Ps, as;
          return Ms(qs), null !== (Ps = null === (as = ss.querySelector(".HotBarGameItemsContainer")) || void 0 === as ? void 0 : as.getBoundingClientRect().width) && void 0 !== Ps ? Ps : 0
        };
        return [qs(1), qs(cs.l)]
      }));
      return qs <= 0 ? cs.l : Math.min(cs.l, Math.max(1, Math.floor(Ps / qs / Ms + 1e-6) * Ms))
    }
    const RM = 3,
      yM = .5,
      CM = ss => ss.right - ss.left;
    const eM = (ss, Ms) => Math.abs((0, ws.e)(ss).x - (0, ws.e)(Ms).x) + Math.abs((0, ws.e)(ss).y - (0, ws.e)(Ms).y) + Math.abs(CM(ss) - CM(Ms));

    function hM(ss, Ms, qs, Ps, as) {
      let {
        canKeep: Ys = () => !0,
        passes: bs = RM,
        before: gs
      } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
      const vs = Ms.hudLayouts[qs].hudLocked.filter(Ys);
      if (0 === vs.length) return Ms;
      const Fs = [...ks.b].filter((Ps => !vs.includes(Ps) && (0, cs.K)(ss, qs, Ps).join() === (0, cs.K)(Ms, qs, Ps).join())),
        zs = ss => {
          const Ms = (0, ws.D)(Fs.flatMap((Ms => ss[Ms] ? [ss[Ms]] : [])));
          return {
            ...ss,
            cluster: null !== Ms && void 0 !== Ms ? Ms : void 0
          }
        };
      let Xs = null;
      const ds = ss => {
          Xs = ss;
          const Ms = as(ss);
          return Ms && {
            ...Ms,
            boxes: zs(Ms.boxes)
          }
        },
        os = gs ? {
          ...gs,
          boxes: zs(gs.boxes)
        } : ds(ss),
        Bs = os && ds(Ms);
      if (!os || !Bs) return Ms;
      const Os = os.boxes;
      let is = Bs.boxes;
      const Ds = os.keysAbove !== Bs.keysAbove,
        ts = Ds || Boolean(os.shopAlone) !== Boolean(Bs.shopAlone),
        Gs = new Set(vs.filter((ss => !(0, ks.p)(ss) || !("bag" === ss ? Ds : ts))));
      let Zs = Ms;
      for (let Ws = 0; Ws < bs && Gs.size > 0; Ws++) {
        var Us, Qs;
        const ss = new Map;
        for (const Ms of Gs) {
          const as = Os[Ms],
            Ys = is[Ms],
            bs = as && Ys ? NM(Ms, (0, cs.K)(Zs, qs, Ms), as, Ys, Ps) : null;
          bs ? ss.set(Ms, bs) : Gs.delete(Ms)
        }
        if (0 === ss.size) break;
        let as = Zs;
        for (const [Ms, Ps] of ss) as = (0, cs.ub)(as, qs, Ms, Ps);
        const Ys = null === (Us = ds(as)) || void 0 === Us ? void 0 : Us.boxes;
        if (!Ys) return Ms;
        let bs = Zs;
        for (const [Ms, Ps] of ss) {
          const ss = Ys[Ms];
          ss && eM(Os[Ms], ss) < eM(Os[Ms], is[Ms]) - yM ? bs = (0, cs.ub)(bs, qs, Ms, Ps) : Gs.delete(Ms)
        }
        if (bs === Zs) break;
        const gs = [...ss.keys()].every((ss => Gs.has(ss)));
        Zs = gs ? as : bs;
        const vs = gs ? Ys : null === (Qs = ds(Zs)) || void 0 === Qs ? void 0 : Qs.boxes;
        if (!vs) return Ms;
        is = vs
      }
      return Xs !== Zs && as(Zs), Zs
    }

    function NM(ss, Ms, qs, Ps, as) {
      let [Ys, bs, gs] = Ms;
      const vs = cs.H[ss],
        Fs = {};
      vs.scale && CM(Ps) > 0 && Math.abs(CM(qs) - CM(Ps)) > yM && (Fs.scale = Math.max(cs.p, Math.min(cs.l, gs * CM(qs) / CM(Ps))));
      const zs = (0, ws.e)(qs).x - (0, ws.e)(Ps).x,
        Xs = (0, ws.e)(qs).y - (0, ws.e)(Ps).y;
      return vs.move && (Math.abs(zs) > yM || Math.abs(Xs) > yM) && (Fs.dx = Ys + zs / as.width, Fs.dy = bs + Xs / as.height), void 0 === Fs.scale && void 0 === Fs.dx ? null : Fs
    }
    let uM = 0;

    function VM() {
      return uM > 0
    }
    const wM = ss => 0 === ss.dx && 0 === ss.dy,
      rM = .001,
      jM = ss => Math.abs(ss.dx) >= 5e-4 || Math.abs(ss.dy) >= 5e-4 ? ss : {
        dx: ss.dx,
        dy: ss.dy < 0 ? -.001 : rM
      };

    function mM(ss) {
      let {
        preview: Ms,
        stageRef: qs,
        ringRef: Ps,
        centreLineRef: Ys,
        snapCentre: bs,
        ready: gs,
        measure: vs,
        k: Fs,
        viewport: zs,
        boxes: Xs,
        pieces: ds,
        selected: os,
        insets: Bs,
        layout: Os,
        canMove: is,
        onSelect: Ds,
        onMove: ts
      } = ss;
      const Gs = (0, as.useRef)(null),
        Zs = (0, as.useCallback)((() => null !== Gs.current), []),
        Us = (ss, Ms) => {
          if (!Ms) return null;
          const qs = (0, ws.e)(ss.origin),
            Ps = (0, ws.e)(Ms),
            as = (ss.to.dx - ss.from.dx) * zs.width,
            Ys = (ss.to.dy - ss.from.dy) * zs.height,
            bs = Ms.right - Ms.left,
            gs = Ms.bottom - Ms.top;
          return {
            skew: {
              x: Ps.x - qs.x - as,
              y: Ps.y - qs.y - Ys
            },
            box: {
              left: qs.x - bs / 2,
              top: qs.y - gs / 2,
              right: qs.x + bs / 2,
              bottom: qs.y + gs / 2
            }
          }
        },
        Qs = (ss, qs) => {
          var as;
          const bs = Gs.current;
          if (!bs || bs.pointerId !== ss.pointerId) return;
          Gs.current = null, null === (as = Ys.current) || void 0 === as || as.classList.remove("Shown", "Snapped");
          const gs = Ps.current;
          if (gs && null !== bs.ringStyle && gs.setAttribute("style", bs.ringStyle), qs && bs.moved) {
            const ss = wM(bs.to) ? null : vs(bs.id),
              Ms = ss ? (0, ws.C)(ss, (0, ws.z)(zs.width, zs.height, Bs)) : {
                x: 0,
                y: 0
              },
              qs = {
                dx: bs.to.dx + Ms.x / zs.width,
                dy: bs.to.dy + Ms.y / zs.height
              },
              Ps = wM(bs.to) ? qs : jM(qs);
            ts(bs.id, Ps.dx, Ps.dy)
          } else Ms(bs.id, null), qs && bs.tapPick && Ds(bs.tapPick)
        };
      return {
        busy: Zs,
        handlers: {
          onPointerDown: ss => {
            var Ms;
            if (!gs || Gs.current || !ss.target.closest(".HudPreviewHandle")) return;
            const Ps = qs.current.getBoundingClientRect(),
              as = {
                x: (ss.clientX - Ps.left) / Fs,
                y: (ss.clientY - Ps.top) / Fs
              },
              Ys = (0, ws.w)(as, ds, 40 / Fs),
              bs = null !== os ? ks.j.get(os) : void 0,
              vs = void 0 !== bs && null !== (0, ws.w)(as, ds.filter((ss => {
                let {
                  id: Ms
                } = ss;
                return bs.has(Ms)
              })), 40 / Fs),
              zs = "menu" === os && void 0 !== Xs.menu && (0, ws.h)(Xs.menu, as) && ("menu" === Ys || null !== Ys && (0, ms.B)(Ys, Os.hudElements[Ys])),
              Bs = vs ? os : zs ? "menu" : null,
              ts = null !== Bs,
              Zs = null !== Bs && void 0 !== Bs ? Bs : Ys;
            if (!Zs) return;
            if (function(ss) {
                uM++;
                const Ms = qs => {
                  qs.pointerId === ss && (uM = Math.max(0, uM - 1), window.removeEventListener("pointerup", Ms, !0), window.removeEventListener("pointercancel", Ms, !0))
                };
                window.addEventListener("pointerup", Ms, !0), window.addEventListener("pointercancel", Ms, !0)
              }(ss.pointerId), !is(Zs)) return void Ds(ts && Ys ? Ys : Zs);
            Ds(Zs);
            const [Us, Qs] = null !== (Ms = Os.hudElements[Zs]) && void 0 !== Ms ? Ms : [0, 0], Ws = {
              dx: Us,
              dy: Qs
            }, Es = {
              skew: {
                x: 0,
                y: 0
              },
              box: Xs[Zs]
            };
            Gs.current = {
              id: Zs,
              pointerId: ss.pointerId,
              startX: ss.clientX,
              startY: ss.clientY,
              origin: Xs[Zs],
              from: Ws,
              to: Ws,
              moved: !1,
              home: wM(Ws) ? {
                centre: (0, ws.e)(Xs[Zs]),
                anchor: Es
              } : null,
              away: wM(Ws) ? null : Es,
              anchor: Es,
              ringStyle: null,
              tapPick: ts ? Ys : null
            }, ss.currentTarget.setPointerCapture(ss.pointerId)
          },
          onPointerMove: ss => {
            const qs = Gs.current;
            if (!qs || qs.pointerId !== ss.pointerId) return;
            const as = ss.clientX - qs.startX,
              gs = ss.clientY - qs.startY;
            if (!qs.moved && Math.hypot(as, gs) < 5) return;
            const Xs = !qs.moved;
            var ds, os;
            (qs.moved = !0, Xs) && (qs.ringStyle = null !== (ds = null === (os = Ps.current) || void 0 === os ? void 0 : os.getAttribute("style")) && void 0 !== ds ? ds : null);
            const Os = (0, ws.z)(zs.width, zs.height, Bs);
            if (!qs.home) {
              var is;
              qs.to = {
                dx: 0,
                dy: 0
              }, Ms(qs.id, qs.to);
              const ss = vs(qs.id),
                Ps = null !== (is = Us(qs, ss)) && void 0 !== is ? is : {
                  skew: {
                    x: 0,
                    y: 0
                  },
                  box: qs.origin
                },
                as = (0, ws.e)(qs.origin);
              qs.home = {
                centre: ss ? (0, ws.e)(ss) : {
                  x: as.x - qs.from.dx * zs.width,
                  y: as.y - qs.from.dy * zs.height
                },
                anchor: Ps
              }
            }
            const Ds = qs.home;
            let ts = !1;
            const Zs = ss => {
                ts = !1;
                let Ps = (0, ws.r)(ss.box, as / Fs, gs / Fs, Os);
                const Ys = zs.width / 2;
                if (bs && Math.abs((0, ws.e)(qs.origin).x + Ps.x - Ys) <= 8 / Fs) {
                  const Ms = Ys - (0, ws.e)(qs.origin).x,
                    as = (0, ws.r)(ss.box, Ms, Ps.y, Os);
                  ts = Math.abs(as.x - Ms) < .01, ts && (Ps = as)
                }
                const vs = (0, ws.v)(qs.from, Ps.x - ss.skew.x, Ps.y - ss.skew.y, zs.width, zs.height);
                qs.to = jM(vs), qs.anchor = ss, Ms(qs.id, qs.to)
              },
              Qs = (0, ws.r)(Ds.anchor.box, as / Fs, gs / Fs, Os),
              Ws = Ys.current,
              Es = (0, ws.e)(qs.origin),
              Ss = ((0, cs._)(qs.id) ? 20 : 6) / Fs;
            if (Math.abs(Es.x + Qs.x - Ds.centre.x) <= Ss && Math.abs(Es.y + Qs.y - Ds.centre.y) <= Ss) qs.to = {
              dx: 0,
              dy: 0
            }, qs.anchor = Ds.anchor, ts = bs && Math.abs(Ds.centre.x - zs.width / 2) < 1, Ms(qs.id, qs.to);
            else if (qs.away) Zs(qs.away);
            else {
              var ps;
              Zs(Ds.anchor), qs.away = null !== (ps = Us(qs, vs(qs.id))) && void 0 !== ps ? ps : Ds.anchor, Zs(qs.away)
            }
            null === Ws || void 0 === Ws || Ws.classList.add("Shown"), null === Ws || void 0 === Ws || Ws.classList.toggle("Snapped", ts), (ss => {
              const Ms = Ps.current;
              if (Ms) {
                const {
                  skew: qs,
                  box: Ps
                } = ss.anchor;
                Ms.style.left = Ps.left * Fs + "px", Ms.style.top = Ps.top * Fs + "px", Ms.style.width = (Ps.right - Ps.left) * Fs + "px", Ms.style.height = (Ps.bottom - Ps.top) * Fs + "px", Ms.style.translate = `${((ss.to.dx-ss.from.dx)*zs.width+qs.x)*Fs}px ${((ss.to.dy-ss.from.dy)*zs.height+qs.y)*Fs}px`
              }
            })(qs)
          },
          onPointerUp: ss => {
            Qs(ss, !0)
          },
          onPointerCancel: ss => {
            Qs(ss, !1)
          }
        }
      }
    }
    var sq = qs(10877);

    function Mq(ss, Ms) {
      return Object.keys(ss).filter((ss => ss !== Ms)).map((Ms => ss[Ms]))
    }

    function qq(ss) {
      return ss.map((ss => {
        let {
          id: Ms,
          box: qs
        } = ss;
        return `${Ms}:${qs.left},${qs.top},${qs.right},${qs.bottom}`
      })).join(";")
    }

    function Pq(ss) {
      const Ms = [],
        qs = Ms => (0, cs._)(Ms) && !ss.documentElement.classList.contains((0, sM.C)(Ms));
      for (const gs of ss.querySelectorAll(`[${ks.c}]`)) {
        if (gs.matches(".TouchInventoryKey.Hidden")) continue;
        const ss = qs(gs.getAttribute(ks.c)) ? gs.querySelector(".ScaleOnHover") : null,
          Ps = (null !== ss && void 0 !== ss ? ss : gs).getBoundingClientRect();
        (Ps.width > 0 || Ps.height > 0) && Ms.push({
          id: gs.getAttribute(ks.c),
          box: (0, ws.k)(Ps)
        })
      }
      const Ps = ss => (0, ws.D)(Ms.filter((Ms => {
          let {
            id: qs
          } = Ms;
          return ss(qs)
        })).map((ss => {
          let {
            box: Ms
          } = ss;
          return Ms
        }))),
        as = {};
      for (const gs of new Set(Ms.map((ss => ss.id)))) as[gs] = Ps((ss => ss === gs));
      for (const [gs, vs] of ks.j) {
        const ss = Ps((ss => vs.has(ss)));
        ss && (as[gs] = ss)
      }
      const Ys = ss.querySelector(".TouchInventoryKeys"),
        bs = Ys ? (0, ws.k)(Ys.getBoundingClientRect()) : null;
      return {
        boxes: as,
        pieces: Ms,
        pairHome: bs
      }
    }

    function aq(ss, Ms, qs) {
      const Ps = Ms.right - Ms.left,
        as = Ms.bottom - Ms.top;
      return AM(ss, "cluster", (Ms => {
        const Ys = qs => {
            Ms(qs);
            const Ps = [...ss.querySelectorAll(`[${ks.c}]:not(.HudPreviewGhost)`)].filter((ss => ks.b.has(ss.getAttribute(ks.c)))).map((ss => (0, ws.k)(ss.getBoundingClientRect()))),
              as = (0, ws.D)(Ps);
            return as ? {
              w: as.right - as.left,
              h: as.bottom - as.top
            } : null
          },
          bs = ss => !ss || ss.w <= Ps && ss.h <= as,
          gs = Ys(1),
          vs = Ys(cs.l);
        if (!gs || bs(vs)) return cs.l;
        const Fs = (ss, Ms, qs) => Ms > ss ? 1 + (qs - ss) * (cs.l - 1) / (Ms - ss) : cs.l;
        let zs = Math.floor(Math.min(cs.l, Fs(gs.w, vs.w, Ps), Fs(gs.h, vs.h, as)) / qs + 1e-6) * qs;
        for (; zs > 1 && !bs(Ys(zs));) zs = Math.round(100 * (zs - qs)) / 100;
        return Math.max(1, zs)
      }))
    }

    function Yq(ss) {
      kM(document, ss, {
        keysAbove: !1
      });
      const Ms = parseFloat(getComputedStyle(ss.documentElement).getPropertyValue("--touch-hotbar-ends-spare")),
        qs = Number.isFinite(Ms) && Ms < 0;
      return kM(document, ss, {
        keysAbove: qs
      }), (0, sq.d)(ss), qs
    }

    function bq(ss) {
      const Ms = ss.querySelector(".TouchInventoryKey.ShopKey");
      return null !== Ms && "1" === getComputedStyle(Ms).getPropertyValue("--touch-shop-above").trim()
    }

    function gq(ss, Ms) {
      let {
        layout: qs,
        orientation: Ps,
        viewport: Ys,
        replicaKey: bs,
        joystickFixed: gs,
        busy: vs
      } = Ms;
      const [Fs, zs] = (0, as.useState)(null), [Xs, ds] = (0, as.useState)({
        boxes: {},
        pieces: []
      }), [os, Bs] = (0, as.useState)({
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }), [Os, is] = (0, as.useState)(!1), [Ds, ts] = (0, as.useState)(!1), [Gs, Zs] = (0, as.useState)(!1), Us = (0, as.useCallback)((ss => {
        ts(ss), ss && Zs(!0)
      }), []), Qs = qs.hudLayouts[Ps].hudSafe;
      (0, as.useLayoutEffect)((() => {
        const Ms = ss.current.contentDocument;
        Ms.open(), Ms.write("<!DOCTYPE html><html><head></head><body></body></html>"), Ms.close(), zs(Ms)
      }), [ss]);
      const Ws = (0, as.useCallback)((() => {
          Fs && ((0, ms.E)(Fs), ds(Pq(Fs)), Bs(function(ss, Ms) {
            const qs = lM(ss),
              [Ps, as, Ys, bs] = Ms ? (0, sM.y)(Ms, window.innerWidth, window.innerHeight, qs) : qs;
            return {
              top: Ps,
              right: as,
              bottom: Ys,
              left: bs
            }
          }(Fs, Qs)))
        }), [Fs, Qs]),
        Es = (0, as.useCallback)((() => {
          Fs && is(Yq(Fs))
        }), [Fs]),
        cs = (0, as.useRef)((() => {}));
      return cs.current = () => {
        Es(), vs() || Ws()
      }, (0, as.useLayoutEffect)((() => {
        if (Fs) return IM(document, Fs, (() => {
          cs.current()
        }), Us)
      }), [Fs, Us]), (0, as.useLayoutEffect)(Es, [Es, Ys]), (0, as.useLayoutEffect)((() => {
        Fs && (kM(document, Fs, {
          keysAbove: Os
        }), LM(document, Fs, qs, Ps, gs), Es(), Ws())
      }), [Fs, qs, Ps, Os, bs, gs, Ys, Ws, Es]), (0, as.useEffect)((() => {
        var ss;
        if (!Fs) return;
        const Ms = new ResizeObserver((() => {
          vs() || Ws()
        }));
        for (const qs of Fs.querySelectorAll(`[${ks.c}]`)) Ms.observe(qs);
        return null === (ss = Fs.fonts) || void 0 === ss || ss.ready.then(Ws), () => {
          Ms.disconnect()
        }
      }), [Fs, Ws, vs, bs]), {
        doc: Fs,
        boxes: Xs.boxes,
        pieces: Xs.pieces,
        insets: os,
        keysAbove: Os,
        ready: Ds,
        settled: Gs
      }
    }
    const vq = ["Above", "Below", "Left", "Right"];

    function Fq(ss, Ms, qs, Ps, as) {
      const Ys = qs[ss],
        bs = (Ys.left + Ys.right) / 2,
        gs = (Ys.top + Ys.bottom) / 2,
        vs = (7.5 * Ms.length + 14) / Ps,
        Fs = 18 / Ps,
        zs = {
          Above: {
            left: bs - vs / 2,
            top: Ys.top - Fs,
            right: bs + vs / 2,
            bottom: Ys.top
          },
          Below: {
            left: bs - vs / 2,
            top: Ys.bottom,
            right: bs + vs / 2,
            bottom: Ys.bottom + Fs
          },
          Left: {
            left: Ys.left - vs,
            top: gs - Fs / 2,
            right: Ys.left,
            bottom: gs + Fs / 2
          },
          Right: {
            left: Ys.right,
            top: gs - Fs / 2,
            right: Ys.right + vs,
            bottom: gs + Fs / 2
          }
        },
        Xs = Mq(qs, ss),
        ds = {
          left: 0,
          top: 0,
          right: as.width,
          bottom: as.height
        };
      return vq[(0, ws.t)(vq.map((ss => zs[ss])), Xs, {
        bounds: ds
      })]
    }

    function zq() {
      const [ss, Ms] = (0, us.d)();
      return (0, as.useMemo)((() => ({
        width: ss,
        height: Ms
      })), [ss, Ms])
    }

    function Xq(ss) {
      var Ms;
      const {
        layout: qs,
        orientation: Ys,
        selected: bs,
        onSelect: gs,
        onMove: Fs,
        canMove: zs,
        actionButtons: Xs,
        joystickFixed: ds,
        presence: os,
        keyNames: Os,
        maxHeight: is,
        fill: Ds = !1,
        apiRef: ts
      } = ss, {
        t: Gs
      } = (0, Ps.H)(), Zs = zq(), Qs = (null !== (Ms = (0, Bs.i)("maxAuraLevel")) && void 0 !== Ms ? Ms : 0) > 0, Ws = qs.hudLayouts[Ys], Es = (0, as.useRef)(null), Ss = (0, as.useRef)(null), ps = (0, as.useRef)(null), Hs = (0, as.useRef)(null), Ks = (0, as.useRef)(null), ns = (0, as.useRef)(null), xs = (0, Vs.d)(Es).width, Ls = Ds ? 1 : xs > 0 ? (0, ws.y)(xs, Zs.width, Zs.height, is) : 0, Ts = (0, as.useRef)((() => !1)), ls = (0, as.useCallback)((() => Ts.current()), []), As = `${Xs}:${ds}:${Qs}`, {
        doc: fs,
        boxes: Rs,
        pieces: ys,
        insets: Cs,
        keysAbove: es,
        ready: Ns,
        settled: us
      } = gq(ps, {
        layout: qs,
        orientation: Ys,
        viewport: Zs,
        replicaKey: As,
        joystickFixed: ds,
        busy: ls
      }), MM = (0, as.useCallback)((ss => {
        fs && LM(document, fs, ss, Ys, ds)
      }), [fs, Ys, ds]), qM = (0, as.useCallback)((ss => {
        if (!fs || !us) return null;
        MM(ss);
        const Ms = Yq(fs),
          qs = function(ss, Ms) {
            let {
              boxes: qs,
              pieces: Ps,
              pairHome: as
            } = ss;
            const Ys = Ps.find((ss => ks.h.has(ss.id)));
            if (!Ys || !as) return qs;
            const bs = (0, ws.e)(as),
              gs = Ms(Ys.id),
              vs = CM(Ys.box) / gs / 2,
              Fs = (Ys.box.bottom - Ys.box.top) / gs / 2;
            return {
              ...qs,
              inventory: {
                left: bs.x - vs,
                top: bs.y - Fs,
                right: bs.x + vs,
                bottom: bs.y + Fs
              }
            }
          }(Pq(fs), (Ms => (0, cs.K)(ss, Ys, Ms)[2]));
        return {
          boxes: qs,
          keysAbove: Ms,
          shopAlone: bq(fs)
        }
      }), [fs, us, MM, Ys]), PM = (0, as.useRef)(null), aM = (0, as.useRef)(null), YM = (0, as.useRef)(qs);
      YM.current = qs;
      const bM = (0, as.useCallback)((() => {
        null !== PM.current && (cancelAnimationFrame(PM.current), PM.current = null)
      }), []);
      (0, as.useEffect)((() => bM), [qs, bM]);
      const gM = (0, as.useRef)(-1 / 0),
        {
          lockable: vM
        } = ss,
        FM = (0, as.useCallback)((ss => {
          if (MM(ss), gM.current = performance.now(), !us || 0 === qs.hudLayouts[Ys].hudLocked.length) return;
          const Ms = qs;
          bM(), PM.current = requestAnimationFrame((() => {
            var qs;
            if (PM.current = null, YM.current !== Ms) return;
            const Ps = (null === (qs = aM.current) || void 0 === qs ? void 0 : qs.from) === Ms ? aM.current.measured : qM(Ms);
            Ps && (aM.current = {
              from: Ms,
              measured: Ps
            }), MM(Ps ? hM(Ms, ss, Ys, Zs, qM, {
              canKeep: vM,
              passes: 1,
              before: Ps
            }) : ss)
          }))
        }), [MM, us, qs, Ys, Zs, qM, vM, bM]),
        zM = mM({
          preview: (ss, Ms) => {
            Ms ? FM((0, cs.ub)(qs, Ys, ss, Ms)) : (bM(), MM(qs))
          },
          stageRef: Ss,
          ringRef: Hs,
          centreLineRef: Ks,
          snapCentre: qs.hudSnapCentre,
          ready: us,
          measure: ss => {
            const Ms = fs && Ns ? Pq(fs).boxes[ss] : void 0;
            return Ms && (0, ws.n)(Ms, Zs.width, Zs.height) ? Ms : null
          },
          k: Ls,
          viewport: Zs,
          boxes: Rs,
          pieces: ys,
          selected: bs,
          insets: Cs,
          layout: Ws,
          canMove: zs,
          onSelect: gs,
          onMove: (ss, Ms, qs) => {
            bM(), Fs(ss, Ms, qs)
          }
        });
      (0, as.useLayoutEffect)((() => {
        Ts.current = zM.busy
      }), [zM.busy]);
      const XM = (0, as.useRef)([]),
        dM = (0, as.useRef)(Ws.hudElements);
      (0, as.useEffect)((() => {
        for (const as of Object.keys(Ws.hudElements)) {
          var ss, Ms, qs, Ps;
          (null !== (ss = null === (Ms = Ws.hudElements[as]) || void 0 === Ms ? void 0 : Ms[2]) && void 0 !== ss ? ss : 1) > (null !== (qs = null === (Ps = dM.current[as]) || void 0 === Ps ? void 0 : Ps[2]) && void 0 !== qs ? qs : 1) && zs(as) && !(0, ms.B)(as, Ws.hudElements[as]) && XM.current.push(...(0, ks.v)(as, es, zs))
        }
        dM.current = Ws.hudElements
      }), [Ws.hudElements, zs, es]), (0, as.useEffect)((() => {
        if (!Ns) return;
        const ss = (0, ws.z)(Zs.width, Zs.height, Cs);
        for (const qs of (0, ks.t)(XM.current.splice(0), Rs, ss, zs)) {
          const Ps = Rs[qs];
          if (!Ps || zM.busy() || !(0, ws.n)(Ps, Zs.width, Zs.height)) continue;
          const as = (0, ws.C)(Ps, ss);
          if (0 !== as.x || 0 !== as.y) {
            var Ms;
            const [ss, Ps] = null !== (Ms = Ws.hudElements[qs]) && void 0 !== Ms ? Ms : [0, 0];
            Fs(qs, ss + as.x / Zs.width, Ps + as.y / Zs.height)
          }
        }
      }), [Rs, Ns]), (0, as.useImperativeHandle)(ts, (() => ({
        setScale: (ss, Ms) => {
          FM((0, cs.ub)(qs, Ys, ss, {
            scale: Ms
          }))
        },
        setKeyStyle: ss => {
          MM({
            ...qs,
            ...ss
          })
        },
        keepLocks: (ss, Ms) => (bM(), hM(ss, Ms, Ys, Zs, qM, {
          canKeep: vM
        })),
        setSafe: ss => {
          const Ms = (0, sM.y)(ss, Zs.width, Zs.height, lM(null !== fs && void 0 !== fs ? fs : document));
          FM((0, cs.xb)(qs, Ys, ss)), ns.current && (ns.current.style.inset = Ms.map((ss => ss * Ls + "px")).join(" "))
        }
      })), [MM, FM, qM, bM, vM, fs, qs, Ys, Zs, Ls]);
      const oM = (0, cs.A)(Ws.hudElements),
        BM = bs ? Rs[bs] : void 0,
        OM = bs ? (0, ks.o)(bs, Xs, Gs, Os) : "",
        JM = (0, WM.g)(Zs.width, Zs.height),
        iM = bs ? (0, rs.e)(bs, ys, Ws, JM) : [],
        DM = new Set((0, ms.w)(Ws.hudElements)),
        tM = (0, ms.J)(Ws, (0, ms.H)(os.rowIcons)).state,
        ZM = iM.join(),
        QM = (0, as.useRef)(ss.onReady);
      QM.current = ss.onReady, (0, as.useEffect)((() => {
        var ss;
        null === (ss = QM.current) || void 0 === ss || ss.call(QM, us)
      }), [us]);
      const EM = (0, as.useRef)(ss.onMeasured);
      (0, as.useLayoutEffect)((() => {
        EM.current = ss.onMeasured
      }));
      const cM = (0, as.useRef)({
          layout: null,
          input: "",
          caps: {}
        }),
        SM = [qq(ys), Zs.width, Zs.height, Cs.top, Cs.right, Cs.bottom, Cs.left, Ns, As].join("|");
      (0, as.useEffect)((() => {
        const ss = ZM ? ZM.split(",") : [],
          Ms = () => {
            var Ms;
            null === (Ms = EM.current) || void 0 === Ms || Ms.call(EM, Rs, ss, cM.current.caps)
          };
        let qs;
        const Ps = () => {
          const ss = YM.current;
          if (!fs || ss === cM.current.layout && SM === cM.current.input) return !1;
          const as = gM.current + 250 - performance.now();
          return ss === cM.current.layout && (as > 0 || ls()) ? (qs = setTimeout((() => {
            Ps() && Ms()
          }), Math.max(as, 62.5)), !1) : (cM.current = {
            layout: ss,
            input: SM,
            caps: {
              hotbar: fM(fs, UM),
              cluster: aq(fs, (0, ws.z)(Zs.width, Zs.height, Cs), UM)
            }
          }, !0)
        };
        return Ps(), Ms(), () => {
          clearTimeout(qs)
        }
      }), [Rs, ZM, fs, Zs, Cs, SM, ls]);
      const pM = ss => ({
        left: ss.left * Ls,
        top: ss.top * Ls,
        width: (ss.right - ss.left) * Ls,
        height: (ss.bottom - ss.top) * Ls
      });
      return (0, Us.jsx)("div", {
        ref: Es,
        className: vs()("HudPreviewBox", {
          Fill: Ds
        }),
        style: {
          height: Zs.height * Ls
        },
        children: (0, Us.jsxs)("div", {
          ref: Ss,
          className: "HudPreviewStage",
          style: {
            width: Zs.width * Ls,
            height: Zs.height * Ls
          },
          children: [(0, Us.jsx)("iframe", {
            ref: ps,
            className: "HudPreviewFrame",
            title: Gs("hudLayout:preview"),
            "aria-hidden": !0,
            tabIndex: -1,
            style: {
              width: Zs.width,
              height: Zs.height,
              transform: `scale(${Ls})`
            }
          }), fs && (0, hs.createPortal)((0, Us.jsx)(GM, {
            presence: os,
            portraitPhone: JM,
            hidden: oM,
            actionButtons: Xs,
            joystickFixed: ds,
            keysAbove: es,
            auraBar: Qs,
            trayState: tM,
            moved: DM
          }), fs.body), (0, Us.jsxs)("div", {
            className: "HudPreviewOverlay",
            ...zM.handlers,
            children: [(0, Us.jsx)("div", {
              ref: ns,
              className: "HudPreviewSafeZone",
              style: {
                top: Cs.top * Ls,
                right: Cs.right * Ls,
                bottom: Cs.bottom * Ls,
                left: Cs.left * Ls
              }
            }), ys.map(((ss, Ms) => {
              let {
                id: qs,
                box: Ps
              } = ss;
              return (0, Us.jsx)("div", {
                className: "HudPreviewHandle",
                style: pM((0, ws.s)(Ps, 40 / Ls))
              }, `${qs}:${Ms}`)
            })), Ws.hudLocked.map((ss => {
              const Ms = Rs[ss];
              return Ms && (0, Us.jsx)("span", {
                className: "HudPreviewLockBadge",
                style: {
                  left: Ms.right * Ls,
                  top: Ms.top * Ls
                },
                children: (0, Us.jsx)(Is.c, {
                  name: "lock"
                })
              }, ss)
            })), (0, Us.jsx)("div", {
              ref: Ks,
              className: "HudPreviewCentreLine",
              style: {
                left: Zs.width / 2 * Ls
              }
            }), bs && BM && (0, Us.jsx)("div", {
              ref: Hs,
              className: vs()("HudPreviewRing", {
                Fixed: !zs(bs),
                Overlap: iM.length > 0
              }),
              style: pM(BM),
              children: (0, Us.jsx)("span", {
                className: vs()("HudPreviewRingLabel", Fq(bs, OM, Rs, Ls, Zs)),
                children: OM
              })
            })]
          })]
        })
      })
    }
    var dq = qs(10885);
    const oq = "hudFullScreen";

    function Bq(ss) {
      let {
        onScale: Ms,
        onHidden: qs,
        onReset: Ys,
        locked: bs,
        lockable: gs,
        onLocked: vs,
        onClose: zs,
        ...Xs
      } = ss;
      const {
        t: ds
      } = (0, Ps.H)(), os = (0, as.useRef)(null);
      (0, Ns.r)("popup", os, zs),
      function(ss) {
        const Ms = (0, as.useRef)(ss);
        Ms.current = ss, (0, as.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [oq]: !0
          }, "");
          let ss = !1;
          const qs = () => {
            ss = !0, Ms.current()
          };
          return window.addEventListener("popstate", qs), () => {
            var Ms;
            window.removeEventListener("popstate", qs), !ss && null !== (Ms = window.history.state) && void 0 !== Ms && Ms[oq] && window.history.back()
          }
        }), [])
      }(zs), (0, as.useEffect)((() => {
        function ss(ss) {
          "Escape" === ss.key && (ss.stopPropagation(), zs())
        }
        return window.addEventListener("keydown", ss, !0), () => {
          window.removeEventListener("keydown", ss, !0)
        }
      }), [zs]);
      const {
        selected: Bs
      } = Xs, Os = (0, as.useRef)(null), is = (0, as.useRef)(null), [Ds, ts] = (0, as.useState)(!1);
      (0, dq.e)(is, !Ds);
      const [Gs, Zs] = (0, as.useState)(null), [Qs, Ws] = (0, as.useState)([]), [Es, cs] = ZM(), Ss = (0, as.useRef)(Xs.selected);
      Ss.current = Xs.selected;
      const ps = (0, as.useRef)({}),
        Hs = (0, as.useCallback)((() => {
          const ss = Os.current;
          ss && Zs(function(ss, Ms, qs) {
            var Ps;
            const {
              innerWidth: as,
              innerHeight: Ys
            } = window, bs = ss.offsetWidth, gs = ss.offsetHeight, vs = Math.max(TM()[0], 6), Fs = [];
            for (const ds of [vs, .2 * Ys, .5 * Ys - gs / 2, .33 * Ys])
              for (const ss of [.5, .3, .7]) Fs.push({
                left: Math.max(0, Math.min(as - bs - 6, Math.max(6, as * ss - bs / 2))),
                top: ds
              });
            const zs = Fs.map((ss => ({
                left: ss.left - 6,
                top: ss.top - 6,
                right: ss.left + bs + 6,
                bottom: ss.top + gs + 6
              }))),
              Xs = Mq(Ms, qs);
            return Fs[(0, ws.t)(zs, Xs, {
              avoid: qs && null !== (Ps = Ms[qs]) && void 0 !== Ps ? Ps : null
            })]
          }(ss, ps.current, Ss.current))
        }), []),
        Ks = (0, as.useCallback)(((ss, Ms, qs) => {
          Ws(Ms), cs(qs), ps.current = ss, Hs()
        }), [Hs, cs]);
      return (0, as.useLayoutEffect)(Hs, [Xs.selected, Hs]), (0, hs.createPortal)((0, Us.jsxs)("div", {
        ref: os,
        className: "HudFullScreenEditor",
        children: [(0, Us.jsx)(Xq, {
          ...Xs,
          maxHeight: window.innerHeight,
          fill: !0,
          onMeasured: Ks,
          onReady: ts,
          lockable: gs
        }), (0, Us.jsxs)("div", {
          ref: Os,
          className: "HudFullScreenToolbar",
          style: null === Gs ? void 0 : {
            left: Gs.left,
            top: Gs.top,
            transform: "none"
          },
          children: [(0, Us.jsx)("div", {
            ref: is,
            className: "HudFullScreenControls",
            children: (0, Us.jsx)(QM, {
              selected: Bs,
              layout: Xs.layout.hudLayouts[Xs.orientation],
              actionButtons: Xs.actionButtons,
              keyNames: Xs.keyNames,
              overlaps: Qs,
              scaleCaps: Es,
              onScale: Ms,
              onHidden: qs,
              onReset: Ys,
              locked: bs,
              lockable: gs,
              onLocked: vs,
              joystickFixed: Xs.joystickFixed
            })
          }), (0, Us.jsx)(Fs.c, {
            className: "HudFullScreenDone",
            onClick: zs,
            padDefaultFocus: !0,
            children: ds("hudLayout:done")
          })]
        })]
      }), document.body)
    }
    var Oq = qs(10894);
    const Jq = [{
      colour: qs(3872).c,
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

    function iq(ss) {
      let {
        colour: Ms,
        previewApi: qs
      } = ss;
      const {
        t: Ys
      } = (0, Ps.H)(), [bs, gs] = (0, as.useState)(null), vs = (0, as.useRef)(null), Fs = (0, as.useRef)(), zs = (0, as.useRef)(!1), Xs = (0, as.useCallback)((() => {
        clearTimeout(Fs.current), null !== vs.current && ((0, cs.gb)(vs.current), vs.current = null)
      }), []);
      return (0, as.useEffect)((() => Xs), [Xs]), (0, Us.jsx)(Oq.d, {
        label: Ys("hudLayout:keyColour"),
        value: null !== bs && void 0 !== bs ? bs : Ms,
        swatches: Jq.map((ss => ({
          colour: ss.colour,
          label: Ys(`hudLayout:keyColour_${ss.name}`)
        }))),
        customLabel: Ys("hudLayout:keyColourCustom"),
        onChange: ss => {
          var Ms;
          vs.current = ss, gs(ss), null === (Ms = qs.current) || void 0 === Ms || Ms.setKeyStyle({
            hudKeyColour: ss
          }), clearTimeout(Fs.current), Fs.current = setTimeout((() => {
            Xs(), gs(null)
          }), 250), zs.current || (zs.current = !0, (0, Ws.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: "colour"
          }))
        }
      })
    }
    const Dq = ss => `${Math.round(100*ss)}%`;

    function tq(ss) {
      let {
        info: Ms,
        tuple: qs,
        props: as
      } = ss;
      const {
        t: Ys
      } = (0, Ps.H)();
      return (0, Us.jsx)(os.e, {
        name: Ys("hudLayout:size"),
        min: cs.p,
        max: cs.l,
        step: UM,
        initValue: qs[2],
        disabled: as.locked.has(Ms.id),
        selectableMax: as.scaleCaps[Ms.id],
        cappedNote: Ys("hudLayout:sizeCapped"),
        format: Dq,
        onChange: ss => {
          as.onScalePreview(Ms.id, ss)
        },
        onChangeComplete: ss => {
          as.onScale(Ms.id, ss)
        }
      })
    }

    function Gq(ss) {
      const {
        t: Ms
      } = (0, Ps.H)(), {
        present: qs,
        elements: Ys,
        selected: bs,
        onSelect: gs,
        onHidden: Fs,
        onReset: zs,
        note: Xs,
        actionButtons: ds,
        keyNames: os,
        sizeBesidePreview: Bs,
        locked: Os,
        lockable: is,
        onLocked: Ds
      } = ss, {
        rowIconsOpen: ts,
        onRowIconsOpen: Gs
      } = ss, Zs = (0, as.useRef)(null), Qs = null !== bs && (ts || !(0, cs._)(bs));
      return (0, as.useEffect)((() => {
        var ss;
        const Ms = bs ? null === (ss = Zs.current) || void 0 === ss ? void 0 : ss.querySelector(`[data-hud-row="${bs}"]`) : null;
        if (!Ms) return;
        const qs = Ms.closest(".SettingsMenuRight"),
          Ps = performance.now();
        let as = null;
        const Ys = () => {
            clearInterval(vs), null === qs || void 0 === qs || qs.removeEventListener("scroll", gs)
          },
          gs = () => {
            VM() || Ys()
          },
          vs = setInterval((() => {
            const ss = performance.now();
            ss - Ps > 1500 ? Ys() : VM() ? as = null : null === as ? as = ss : ss - as >= 150 && (Ys(), function(ss) {
              var Ms;
              const qs = ss.closest(".SettingsMenuRight"),
                Ps = null === (Ms = ss.closest(".HudLayoutSettings")) || void 0 === Ms ? void 0 : Ms.querySelector(".HudLayoutPreviewBox");
              if (!qs || !Ps) return;
              const as = Ps.getBoundingClientRect().bottom + 8,
                Ys = qs.getBoundingClientRect().bottom - 8,
                bs = ss.getBoundingClientRect();
              bs.top < as ? qs.scrollBy({
                top: bs.top - as,
                behavior: "smooth"
              }) : bs.bottom > Ys && qs.scrollBy({
                top: Math.min(bs.bottom - Ys, bs.top - as),
                behavior: "smooth"
              })
            }(Ms))
          }), 50);
        return null === qs || void 0 === qs || qs.addEventListener("scroll", gs, {
          passive: !0
        }), Ys
      }), [bs, Qs]), (0, Us.jsx)("div", {
        ref: Zs,
        className: "SettingBoxGroup HudElementList",
        children: ks.e.filter((ss => qs.has(ss.id) && (ts || !(0, cs._)(ss.id)))).map((qs => {
          const Ps = (0, cs.N)(Ys, qs.id),
            as = (0, cs.D)(Ys, qs.id),
            Zs = qs.id === bs,
            Qs = qs.scale && !Bs,
            Ws = Xs(qs.id, Zs);
          return (0, Us.jsxs)("div", {
            "data-hud-row": qs.id,
            className: vs()("SettingBox HudElementRow", {
              Open: Zs,
              Hidden: as,
              Child: void 0 !== qs.parent,
              Grandchild: (0, ks.k)(qs.id).length > 1
            }),
            children: [(0, Us.jsxs)("div", {
              className: "HudElementRowHead",
              children: [(0, Us.jsx)("button", {
                type: "button",
                className: "HudElementRowName",
                "aria-expanded": Qs ? Zs : void 0,
                onClick: () => {
                  gs(qs.id)
                },
                children: (0, Us.jsxs)("span", {
                  className: "HudElementRowLabel",
                  children: [(0, ks.o)(qs.id, ds, Ms, os), qs.scale && 1 !== Ps[2] && !(Zs && Qs) && (0, Us.jsxs)(Us.Fragment, {
                    children: [" ", (0, Us.jsx)("span", {
                      className: "HudElementRowSize",
                      children: Dq(Ps[2])
                    })]
                  }), Qs && (0, Us.jsxs)(Us.Fragment, {
                    children: [" ", (0, Us.jsx)("span", {
                      className: "HudElementRowChevron",
                      children: "\u25be"
                    })]
                  })]
                })
              }), (0, Us.jsx)(ls, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: qs.id,
                actionButtons: ds,
                keyNames: os,
                locked: Os.has(qs.id),
                lockable: is(qs.id),
                onLocked: Ds
              }), "menu" === qs.id && (0, Us.jsx)(As, {
                className: "HudElementRowIcon",
                open: ts,
                name: (0, ks.o)(qs.id, ds, Ms, os),
                onToggle: Gs
              }), "menu" !== qs.id && (0, Us.jsx)(Ls, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: qs.id,
                elements: Ys,
                actionButtons: ds,
                keyNames: os,
                onHidden: Fs
              }), (0, Us.jsx)(Ts, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                onlyWhenMoved: !0,
                locked: Os.has(qs.id),
                id: qs.id,
                elements: Ys,
                actionButtons: ds,
                keyNames: os,
                onReset: zs
              })]
            }), Zs && Qs && (0, Us.jsx)(tq, {
              info: qs,
              tuple: Ps,
              props: ss
            }), Ws && (0, Us.jsx)("div", {
              className: "HudElementNote",
              children: Ws
            })]
          }, qs.id)
        }))
      })
    }

    function Zq(ss) {
      let {
        preview: Ms,
        quick: qs,
        onFullScreen: Ys,
        resting: bs,
        onSidePanel: gs
      } = ss;
      const {
        t: vs
      } = (0, Ps.H)(), zs = zq(), Xs = (0, as.useRef)(null), {
        width: ds
      } = (0, Vs.d)(Xs), os = Math.floor(zs.width * Math.min(1, Ms.maxHeight / zs.height)), Bs = ds - os - 12, Os = Bs >= 130, is = ds > 0;
      (0, as.useEffect)((() => {
        is && gs(Os)
      }), [is, Os, gs]);
      const Ds = (0, ws.y)(Os ? os : ds, zs.width, zs.height, Ms.maxHeight),
        ts = bs ? (0, Us.jsx)("div", {
          className: "HudPreviewResting",
          style: {
            height: zs.height * Ds
          }
        }) : (0, Us.jsx)(Xq, {
          ...Ms
        }),
        Gs = ss => (0, Us.jsxs)(Fs.P, {
          className: "HudLayoutFullScreenButton",
          ariaLabel: vs("hudLayout:fullScreen"),
          analyticsClick: {
            id: "hud_layout.full_screen"
          },
          onClick: Ys,
          children: [(0, Us.jsx)(Is.c, {
            name: "expand"
          }), ss && (0, Us.jsx)("span", {
            children: vs("hudLayout:fullScreen")
          })]
        });
      return (0, Us.jsxs)("div", {
        ref: Xs,
        className: "SettingBox HudLayoutPreviewBox",
        children: [ds > 0 && Os && (0, Us.jsxs)("div", {
          className: "HudLayoutPreviewRow",
          children: [(0, Us.jsx)("div", {
            style: {
              width: os
            },
            children: ts
          }), (0, Us.jsx)("div", {
            className: "HudLayoutSidePanel",
            children: (0, Us.jsx)(QM, {
              selected: Ms.selected,
              ...qs,
              joystickFixed: Ms.joystickFixed,
              extra: Gs(!Ms.selected || Bs >= 278)
            })
          })]
        }), ds > 0 && !Os && (0, Us.jsxs)(Us.Fragment, {
          children: [ts, (0, Us.jsx)("div", {
            className: "HudLayoutCornerButton",
            children: Gs(!1)
          })]
        })]
      })
    }
    var Uq = qs(5750),
      Qq = qs(3864),
      Wq = qs(3804);
    const Eq = ss => {
      const Ms = sM.o * ("sides" === ss ? window.innerWidth : window.innerHeight);
      return Math.min(64, 2 * Math.floor(Ms / 2))
    };

    function cq(ss, Ms, qs) {
      const [Ps, as, Ys, bs] = ss;
      return "sides" === Ms ? [Ps, qs, Ys, qs] : [qs, as, qs, bs]
    }
    const Sq = [null, null, null, null],
      pq = ss => `${ss}px`;

    function Hq(ss) {
      let {
        safe: Ms,
        onPreview: qs,
        onCommit: Ys
      } = ss;
      const {
        t: bs
      } = (0, Ps.H)(), gs = (0, sM.y)(null !== Ms && void 0 !== Ms ? Ms : Sq, window.innerWidth, window.innerHeight, lM(document).map(Math.round)), vs = (0, as.useRef)(null !== Ms && void 0 !== Ms ? Ms : Sq);
      vs.current = null !== Ms && void 0 !== Ms ? Ms : Sq;
      const zs = ss => {
        const Ms = Math.min(Eq(ss), "sides" === ss ? Math.max(gs[1], gs[3]) : Math.max(gs[0], gs[2]));
        return (0, Us.jsx)(os.e, {
          name: bs("sides" === ss ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
          min: 0,
          max: Eq(ss),
          step: 2,
          initValue: Ms,
          format: pq,
          onChange: Ms => {
            qs(cq(vs.current, ss, Ms))
          },
          onChangeComplete: Ps => {
            if (Ps === Ms) return void qs(vs.current);
            const as = cq(vs.current, ss, Ps);
            vs.current = as, Ys(as), (0, Ws.reportAnalyticsClick)({
              id: "hud_layout.safe_zone",
              value: ss
            })
          }
        })
      };
      return (0, Us.jsxs)("div", {
        className: "SettingBoxGroup HudSafeZone",
        children: [(0, Us.jsxs)("div", {
          className: "SettingBox HudSafeZoneHeader",
          children: [(0, Us.jsx)("div", {
            children: bs("hudLayout:safeZone")
          }), (0, Us.jsx)(Fs.P, {
            active: null === Ms,
            pressed: null === Ms,
            onClick: () => {
              Ys(null)
            },
            children: bs("hudLayout:safeZoneAuto")
          })]
        }), zs("sides"), zs("ends")]
      })
    }
    const Kq = {
      cluster: "hudLayout:clusterNote",
      inventory: "hudLayout:inventoryNote",
      menu: "hudLayout:menuNote",
      arrows: "hudLayout:arrowsNote",
      sprint: "hudLayout:sprintNote",
      effects: "hudLayout:effectsNote",
      zoom: "hudLayout:zoomNote",
      drop: "hudLayout:dropNote"
    };

    function nq() {
      const {
        t: ss
      } = (0, Ps.H)(), Ms = (0, cs.rb)(), {
        clientEscMenuOptions: qs
      } = (0, zs.p)(["clientEscMenuOptions"]), Ys = (0, Ss.h)(), bs = Ms.hudLayouts[Ys], [gs, vs] = (0, as.useState)(null), {
        rowIconsOpen: Xs,
        onRowIconsOpen: ds,
        select: Bs
      } = function(ss, Ms) {
        const [qs, Ps] = (0, as.useState)((() => cs.O.some((Ms => void 0 !== ss.hudElements[Ms] || ss.hudLocked.includes(Ms))))), Ys = (0, as.useCallback)((ss => {
          Ms(ss), (0, cs._)(ss) && Ps(!0)
        }), [Ms]);
        return {
          rowIconsOpen: qs,
          onRowIconsOpen: Ps,
          select: Ys
        }
      }(bs, vs), [Os, is] = (0, as.useState)([]), [Ds, ts] = (0, as.useState)(null), [Gs, Zs] = ZM(), Qs = (0, as.useCallback)(((ss, Ms, qs) => {
        is(Ms), Zs(qs);
        const Ps = Object.keys(ss);
        ts((ss => (null === ss || void 0 === ss ? void 0 : ss.size) === Ps.length && Ps.every((Ms => ss.has(Ms))) ? ss : new Set(Ps)))
      }), [Zs]), {
        gameState: Es
      } = (0, zs.p)(["gameState"]), ps = (0, Qq.h)(), Ks = (0, Wq.o)(), [ns] = (0, as.useState)((() => {
        var ss, Ms, qs, Ps;
        return "inGame" === Es ? (0, PM.u)(document, ps, {
          rightOfCamera: null !== (ss = null === (Ms = Ks.rightOfCamera) || void 0 === Ms ? void 0 : Ms.icon) && void 0 !== ss ? ss : null,
          leftEnd: null !== (qs = null === (Ps = Ks.leftEnd) || void 0 === Ps ? void 0 : Ps.icon) && void 0 !== qs ? qs : null
        }) : PM.d
      })), Is = (0, as.useRef)(null), xs = (0, as.useRef)(null), Ls = function(ss) {
        const [Ms, qs] = (0, as.useState)((() => .4 * window.innerHeight));
        return (0, as.useLayoutEffect)((() => {
          var Ms;
          const Ps = null === (Ms = ss.current) || void 0 === Ms ? void 0 : Ms.closest(".SettingsMenuRight");
          if (!Ps) return;
          const as = () => {
            const ss = Ps.clientHeight < Iq ? .4 : .5;
            qs(Math.max(80, Ps.clientHeight * ss - 24))
          };
          as();
          const Ys = new ResizeObserver(as);
          return Ys.observe(Ps), () => {
            Ys.disconnect()
          }
        }), [ss]), Ms
      }(xs), Ts = (0, Uq.r)(qs.joystickMode), ls = qs.touchActionButtons, As = (0, as.useMemo)((() => (0, PM.t)(ns, ls)), [ns, ls]), fs = (0, as.useMemo)((() => new Set((0, PM.q)(ns, ls).map((ss => PM.f[ss])))), [ns, ls]);
      (0, as.useEffect)((() => {
        (0, Ws.reportAnalyticsClick)({
          id: "hud_layout.open"
        })
      }), []);
      const [Rs, ys] = (0, as.useState)(!1), [hs, Ns] = (0, as.useState)(!1), us = (0, as.useRef)(null);
      (0, dq.e)(us, !hs);
      const [Vs, ws] = (0, as.useState)(!1), rs = (0, as.useCallback)((() => {
        ws(!1)
      }), []), sM = (0, as.useMemo)((() => new Set(bs.hudLocked)), [bs.hudLocked]), MM = ss => {
        var Ms, qs;
        const Ps = (0, cs.x)(),
          as = ss(Ps);
        (0, cs.lb)(null !== (Ms = null === (qs = Is.current) || void 0 === qs ? void 0 : qs.keepLocks(Ps, as)) && void 0 !== Ms ? Ms : as)
      }, qM = (ss, Ms) => {
        MM((qs => (0, cs.ub)(qs, Ys, ss, Ms)))
      }, aM = (ss, Ms, qs) => {
        qM(ss, {
          dx: Ms,
          dy: qs
        }), (0, Ws.reportAnalyticsClick)({
          id: "hud_layout.edit",
          value: `move:${ss}`
        })
      }, YM = (ss, Ms) => {
        MM((qs => (0, cs.wb)(qs, Ys, ss, Ms)))
      }, bM = ss => {
        const Ms = ks.d[ss];
        return (Ms.move || Ms.scale) && ("joystick" !== ss || Ts) && !(0, ms.B)(ss, bs.hudElements[ss])
      }, gM = ss => ks.d[ss].move && ("joystick" !== ss || Ts) && !sM.has(ss), vM = new Set(ks.e.map((ss => ss.id)).filter((ss => {
        const Ms = (0, cs._)(ss) && !ns.rowIcons.includes(ss) || cs.H[ss].hiddenByDefault && !(0, PM.p)(ns, ss);
        return null === Ds || Ds.has(ss) || (0, cs.D)(bs.hudElements, ss) && !Ms
      }))), FM = {
        present: vM,
        actionButtons: ls,
        keyNames: As,
        scaleCaps: Gs,
        sizeBesidePreview: Rs,
        elements: bs.hudElements,
        selected: gs,
        onSelect: Bs,
        rowIconsOpen: Xs,
        onRowIconsOpen: ds,
        onScalePreview: (ss, Ms) => {
          var qs;
          null === (qs = Is.current) || void 0 === qs || qs.setScale(ss, Ms)
        },
        onScale: (ss, Ms) => {
          qM(ss, {
            scale: Ms
          }), (0, Ws.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `size:${ss}`
          })
        },
        onHidden: (ss, Ms) => {
          qM(ss, {
            hidden: Ms
          }), (0, Ws.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `${Ms?"hide":"show"}:${ss}`
          })
        },
        onReset: ss => {
          qM(ss, cs.e)
        },
        locked: sM,
        lockable: bM,
        onLocked: YM,
        note: (Ms, qs) => {
          const Ps = qs && Os.length > 0 ? ss("hudLayout:overlapsNote", {
            names: (0, ks.m)(Os, ls, ss, As)
          }) : null;
          if (qs && Cs(Ms, Ts)) return (0, Us.jsxs)(Us.Fragment, {
            children: [Ps && (0, Us.jsx)("span", {
              children: Ps
            }), (0, Us.jsx)("span", {
              children: ss("hudLayout:floatingJoystickNote")
            }), !Rs && (0, Us.jsx)(es, {})]
          });
          if (Ps) return Ps;
          const as = qs && sM.has(Ms) ? ss("hudLayout:lockedNote") : null,
            Ys = qs && fs.has(Ms) ? ss("hudLayout:contextSlotNote") : null;
          if (as || Ys) return (0, Us.jsxs)(Us.Fragment, {
            children: [as && (0, Us.jsx)("span", {
              children: as
            }), Ys && (0, Us.jsx)("span", {
              children: Ys
            })]
          });
          if (qs && (0, ms.B)(Ms, bs.hudElements[Ms]) && gM(Ms)) return ss("hudLayout:rowIconNote");
          const gs = Kq[Ms];
          return qs && gs ? ss(gs) : (0, ks.p)(Ms) && (0, cs.D)(bs.hudElements, Ms) ? ss("hudLayout:inventoryHiddenNote", {
            name: (0, ks.o)(Ms, ls, ss, As)
          }) : null
        }
      };
      return (0, Us.jsxs)("div", {
        ref: xs,
        className: "HudLayoutSettings",
        children: [(0, Us.jsxs)("div", {
          ref: us,
          className: "HudLayoutBody",
          children: [(0, Us.jsx)("div", {
            className: "HudLayoutOrientation",
            children: ss("landscape" === Ys ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
          }), (0, Us.jsx)(Zq, {
            preview: {
              layout: Ms,
              orientation: Ys,
              selected: gs,
              onSelect: Bs,
              onMove: aM,
              canMove: gM,
              actionButtons: ls,
              joystickFixed: Ts,
              presence: ns,
              keyNames: As,
              maxHeight: Ls,
              apiRef: Is,
              onMeasured: Qs,
              onReady: Ns,
              lockable: bM
            },
            quick: {
              layout: bs,
              actionButtons: ls,
              keyNames: As,
              scaleCaps: Gs,
              overlaps: Os,
              onScale: FM.onScale,
              onHidden: FM.onHidden,
              onReset: FM.onReset,
              locked: sM,
              lockable: bM,
              onLocked: YM
            },
            onFullScreen: () => {
              ws(!0)
            },
            resting: Vs,
            onSidePanel: ys
          }), Vs && (0, Us.jsx)(Bq, {
            layout: Ms,
            orientation: Ys,
            selected: gs,
            onSelect: Bs,
            onMove: aM,
            canMove: gM,
            actionButtons: ls,
            joystickFixed: Ts,
            presence: ns,
            keyNames: As,
            onScale: FM.onScale,
            onHidden: FM.onHidden,
            onReset: FM.onReset,
            locked: sM,
            lockable: bM,
            onLocked: YM,
            apiRef: Is,
            onClose: rs
          }), (0, Us.jsx)(Hq, {
            safe: bs.hudSafe,
            onCommit: ss => {
              MM((Ms => (0, cs.xb)(Ms, Ys, ss)))
            },
            onPreview: ss => {
              var Ms;
              null === (Ms = Is.current) || void 0 === Ms || Ms.setSafe(ss)
            }
          }), (0, Us.jsx)(os.b, {
            label: ss("hudLayout:snapCentre"),
            checked: Ms.hudSnapCentre,
            onClick: ss => {
              (0, cs.kb)(ss)
            },
            circleInfoText: ss("hudLayout:snapCentreInfo")
          }), (0, Us.jsx)(Gq, {
            ...FM
          }), (0, Us.jsx)(os.c, {
            label: ss("hudLayout:shape"),
            options: cs.S.map((Ms => ({
              value: Ms,
              label: ss(`hudLayout:shape_${Ms}`)
            }))),
            value: Ms.hudShape,
            onChange: ss => {
              MM((Ms => ({
                ...Ms,
                hudShape: ss
              }))), (0, Ws.reportAnalyticsClick)({
                id: "hud_layout.shape",
                value: ss
              })
            }
          }), (0, Us.jsx)(os.e, {
            name: ss("hudLayout:opacity"),
            min: cs.i,
            max: 1,
            step: .05,
            initValue: Ms.hudKeyOpacity,
            format: ss => `${Math.round(100*ss)}%`,
            circleInfoText: ss("hudLayout:opacityInfo"),
            onChange: ss => {
              var Ms;
              null === (Ms = Is.current) || void 0 === Ms || Ms.setKeyStyle({
                hudKeyOpacity: ss
              })
            },
            onChangeComplete: ss => {
              (0, cs.jb)(ss), (0, Ws.reportAnalyticsClick)({
                id: "hud_layout.edit",
                value: "opacity"
              })
            }
          }), (0, Us.jsx)(iq, {
            colour: Ms.hudKeyColour,
            previewApi: Is
          })]
        }), (0, Us.jsx)(Fs.J, {
          className: "HudLayoutResetAll",
          analyticsClick: {
            id: "hud_layout.reset_all"
          },
          onClick: () => {
            !async function() {
              const ss = Hs.NotificationProvider.showPromptPopup({
                title: "hudLayout:resetAllTitle",
                subtitle: "hudLayout:resetAllSubtitle",
                confirmText: "hudLayout:resetAllConfirm",
                cancelText: "general:cancel",
                destructive: !0
              });
              !0 === await ss.getResult() && (0, cs.bb)()
            }()
          },
          children: ss("hudLayout:resetAll")
        })]
      })
    }
    const Iq = 350;
    const kq = [function() {
      const {
        t: ss
      } = (0, Ps.H)(), [Ms, qs] = (0, as.useState)(!1), Ys = (0, as.useRef)(null);
      return (0, as.useEffect)((() => {
        var ss;
        Ms && (null === (ss = Ys.current) || void 0 === ss || ss.scrollIntoView({
          block: "start",
          behavior: "smooth"
        }))
      }), [Ms]), (0, Us.jsxs)("div", {
        className: "HudLayoutSection",
        children: [(0, Us.jsx)(Ks.c, {
          ref: Ys,
          icon: "arrows-up-down-left-right",
          title: ss("hudLayout:title"),
          sub: ss("hudLayout:entrySub"),
          expanded: Ms,
          onClick: () => {
            qs(!Ms)
          }
        }), Ms && (0, Us.jsx)(nq, {})]
      })
    }, function() {
      const {
        t: ss
      } = (0, Ps.H)(), {
        gameState: Ms
      } = (0, zs.p)(["gameState"]), qs = (0, Es.j)((0, Bs.i)("runningSpeed"), (0, Bs.i)("walkingSpeed")), as = !(0, cs.D)((0, Ss.g)().hudElements, "sprint");
      return "inGame" !== Ms || qs ? (0, Us.jsx)(os.b, {
        label: ss("touchSettings:sprintKey"),
        checked: as,
        onClick: ss => {
          (0, cs.cb)("sprint", !ss), (0, Ws.reportAnalyticsClick)({
            id: "touch_settings.sprint_key",
            value: ss ? "show" : "hide"
          })
        },
        circleInfoText: ss("touchSettings:sprintKeyInfo")
      }) : null
    }, function() {
      const {
        t: ss
      } = (0, Ps.H)(), {
        joystickMode: Ms,
        touchSpeedCurve: qs,
        autorun: as,
        jumpLock: Ys,
        touchEdgeGuard: bs
      } = (0, zs.p)(["clientEscMenuOptions"]).clientEscMenuOptions;
      return (0, Us.jsxs)(Us.Fragment, {
        children: [(0, Us.jsx)(os.c, {
          label: ss("settingsMenu:joystick"),
          options: Zs.Hb.map((Ms => ({
            value: Ms,
            label: ss(Qs[Ms])
          }))),
          value: Ms,
          onChange: ss => {
            zs.d.setClientEscMenuOptions({
              joystickMode: ss
            })
          },
          circleInfoText: ss("settingsMenu:joystickInfo")
        }), (0, Us.jsx)(os.b, {
          label: ss("settingsMenu:preciseWalking"),
          checked: qs,
          onClick: ss => {
            zs.d.setClientEscMenuOptions({
              touchSpeedCurve: ss
            })
          },
          circleInfoText: ss("settingsMenu:preciseWalkingInfo")
        }), (0, Us.jsx)(os.b, {
          label: ss("settingsMenu:autoRun"),
          checked: as,
          onClick: ss => {
            zs.d.setClientEscMenuOptions({
              autorun: ss
            })
          },
          circleInfoText: ss("settingsMenu:autoRunInfo")
        }), (0, Us.jsx)(os.b, {
          label: ss("settingsMenu:jumpLock"),
          checked: Ys,
          onClick: ss => {
            zs.d.setClientEscMenuOptions({
              jumpLock: ss
            })
          },
          circleInfoText: ss("settingsMenu:jumpLockInfo")
        }), (0, Us.jsx)(os.b, {
          label: ss("touchSettings:stopAtEdges"),
          checked: bs,
          onClick: ss => {
            zs.d.setClientEscMenuOptions({
              touchEdgeGuard: ss
            })
          },
          circleInfoText: ss("touchSettings:stopAtEdgesInfo")
        })]
      })
    }, function() {
      return (0, Us.jsx)(Gs.b, {})
    }, function() {
      const {
        t: ss
      } = (0, Ps.H)(), {
        clientEscMenuOptions: Ms
      } = (0, zs.p)(["clientEscMenuOptions"]);
      return (0, ps.b)() ? (0, Us.jsx)(os.b, {
        label: ss("settingsMenu:vibration"),
        checked: Ms.vibration,
        onClick: ss => {
          zs.d.setClientEscMenuOptions({
            vibration: ss
          })
        },
        circleInfoText: ss("settingsMenu:vibrationInfo")
      }) : null
    }];

    function xq() {
      return (0, Us.jsx)(Us.Fragment, {
        children: kq.map(((ss, Ms) => (0, Us.jsx)(ss, {}, Ms)))
      })
    }
    var Lq = qs(10738),
      Tq = qs(10731),
      lq = qs(2052);

    function Aq() {
      const {
        t: ss
      } = (0, Ps.H)(), Ms = (0, Lq.n)(), qs = Tq.f.filter((ss => void 0 !== Ms[ss])).length;
      return (0, Us.jsx)("div", {
        className: "ControlsContainer QuickChatPhrasesSection",
        children: (0, Us.jsxs)(Cq, {
          title: ss("quickChat:settingsTitle"),
          defaultOpen: !1,
          children: [Tq.f.map(((ss, qs) => (0, Us.jsx)(fq, {
            phraseKey: ss,
            number: qs + 1,
            custom: Ms[ss]
          }, ss))), qs > 1 && (0, Us.jsx)(Fs.J, {
            className: "QuickChatPhrasesResetAll",
            onClick: Lq.h,
            children: ss("quickChat:resetAll")
          })]
        })
      })
    }

    function fq(ss) {
      let {
        phraseKey: Ms,
        number: qs,
        custom: Ys
      } = ss;
      const {
        t: bs
      } = (0, Ps.H)(), gs = bs(Ms), vs = null !== Ys && void 0 !== Ys ? Ys : gs, zs = (0, as.useRef)(null);
      return (0, as.useEffect)((() => {
        const ss = zs.current;
        return () => {
          var qs;
          ss && (null !== (qs = (0, Lq.e)()[Ms]) && void 0 !== qs ? qs : gs) === vs && (0, Lq.m)(Ms, ss.value, gs)
        }
      }), [Ms, gs, vs]), (0, Us.jsxs)("div", {
        className: "ControlRow QuickChatPhraseRow",
        children: [(0, Us.jsx)(lq.e, {
          domRef: zs,
          className: "QuickChatPhraseInput",
          defaultValue: vs,
          maxLength: qM.yd,
          ariaLabel: bs("quickChat:phraseNumber", {
            number: qs
          }),
          onEnter: () => {
            var ss;
            null === (ss = zs.current) || void 0 === ss || ss.blur()
          },
          onBlur: () => {
            var ss;
            const qs = zs.current;
            qs && ((0, Lq.m)(Ms, qs.value, gs), qs.value = null !== (ss = (0, Lq.e)()[Ms]) && void 0 !== ss ? ss : gs)
          }
        }, vs), (0, Us.jsx)(Fs.P, {
          className: "QuickChatPhraseReset",
          disabled: void 0 === Ys,
          ariaLabel: bs("quickChat:resetPhrase", {
            number: qs
          }),
          onClick: () => {
            (0, Lq.l)(Ms)
          },
          children: (0, Us.jsx)(Is.c, {
            name: "rotate-left"
          })
        })]
      })
    }
    var Rq = qs(5660);

    function yq() {
      const {
        t: ss
      } = (0, Ps.H)(), {
        isTouchScreen: Ms,
        clientEscMenuOptions: qs,
        gameState: bs
      } = (0, zs.p)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), gs = (0, Bs.i)("ezBridging"), vs = (0, Bs.i)("ezTowering"), is = "inGame" !== bs || !0 === gs, Ds = (0, Os.i)(), Gs = null !== Ds && ("inGame" !== bs || !0 === vs), [, Zs] = (0, as.useReducer)((ss => ss + 1), 0), Qs = (0, ts.g)(), [Ws, Es] = (0, as.useState)(Rq.h);
      return (0, Us.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [Qs && (0, Us.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, Us.jsx)("div", {
            children: ss("controller:settingsControlsNote")
          }), (0, Us.jsx)(Fs.P, {
            onClick: () => {
              zs.d.set({
                openSettingsCategory: "controller"
              })
            },
            children: ss("controller:settingsOpenController")
          })]
        }), (0, Xs.isTouchscreen)() && !(0, Xs.isMobile)() ? (0, Us.jsx)(Us.Fragment, {
          children: (0, Us.jsx)(os.b, {
            label: ss("settingsMenu:useTouchControls"),
            checked: Ws,
            onClick: ss => {
              (0, Rq.e)(ss), Es(ss)
            }
          })
        }) : null, Ms && (0, Us.jsx)(xq, {}), (Ms || Qs) && (0, Us.jsx)(Aq, {}), is && (0, Us.jsx)(os.b, {
          label: ss("settingsMenu:ezBridging"),
          checked: qs.ezBridging,
          onClick: ss => {
            zs.d.setClientEscMenuOptions({
              ezBridging: ss
            })
          },
          circleInfoText: ss("settingsMenu:ezBridgingInfo")
        }), Gs && (0, Us.jsx)(os.b, {
          label: ss("settingsMenu:ezTowering"),
          checked: qs.ezTowering,
          onClick: ss => {
            zs.d.setClientEscMenuOptions({
              ezTowering: ss
            })
          },
          circleInfoText: ss("jump" === Ds ? "ezTowering:jumpInfo" : "settingsMenu:ezToweringInfo")
        }), (0, Us.jsx)(os.b, {
          label: ss("settingsMenu:crouchToggle"),
          checked: qs.crouchIsToggle,
          onClick: ss => {
            zs.d.setClientEscMenuOptions({
              crouchIsToggle: ss
            })
          },
          circleInfoText: ss("settingsMenu:crouchToggleInfo")
        }), (0, Us.jsx)(os.b, {
          label: ss("settingsMenu:hideUiToggle"),
          checked: qs.hideUiIsToggle,
          onClick: ss => {
            zs.d.setClientEscMenuOptions({
              hideUiIsToggle: ss
            })
          },
          circleInfoText: ss("settingsMenu:hideUiToggleInfo")
        }), "mouseOnly" !== (0, ds.c)() && (0, Us.jsx)(os.e, {
          name: ss("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: qs.touchscreenSensitivity,
          onChange: ss => {
            zs.d.setClientEscMenuOptions({
              touchscreenSensitivity: ss
            })
          }
        }), !(0, Xs.isMobile)() && (0, Us.jsx)(os.e, {
          name: ss("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: qs.mouseSensitivity,
          onChange: ss => {
            zs.d.setClientEscMenuOptions({
              mouseSensitivity: ss
            })
          }
        }), !(0, Xs.isMobile)() && (0, Us.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, Us.jsx)("div", {
            className: "SliderText",
            children: ss("settingsMenu:keyBindings")
          }), Ys.h.map((Ms => (0, Us.jsx)(Cq, {
            title: ss(Ms.name.translationKey, Ms.name.params),
            defaultOpen: Ys.l.has(Ms.id),
            children: Ms.actions.map((ss => (0, Us.jsx)(eq, {
              noaAction: ss,
              forceUpdate: Zs,
              clashesWith: Ms.clashesWith,
              showPadGlyph: Qs
            }, ss)))
          }, Ms.name.translationKey))), (0, Us.jsx)(Fs.J, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, Ys.H)(), Zs()
            },
            children: ss("controls:resetBindings")
          })]
        })]
      })
    }

    function Cq(ss) {
      let {
        title: Ms,
        defaultOpen: qs,
        children: Ps
      } = ss;
      const [Ys, bs] = (0, as.useState)(qs);
      return (0, Us.jsxs)("div", {
        className: vs()("ControlsSection", {
          Collapsed: !Ys
        }),
        children: [(0, Us.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            bs(!Ys)
          },
          children: [(0, Us.jsx)("div", {
            className: "ControlsSectionTitle",
            children: Ms
          }), (0, Us.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), Ys && (0, Us.jsx)("div", {
          className: "ControlsSectionRows",
          children: Ps
        })]
      })
    }

    function eq(ss) {
      let {
        noaAction: Ms,
        forceUpdate: qs,
        clashesWith: gs,
        showPadGlyph: zs
      } = ss;
      const {
        t: Xs
      } = (0, Ps.H)(), ds = (0, Ds.e)(Ms), [os, Bs] = (0, as.useState)(!1), [Os, ts] = (0, as.useState)("controls:clickToEnterNewBinding"), [Gs, Zs] = (0, as.useState)(null), [Qs, Ws] = (0, as.useState)(null), Es = (0, as.useRef)(null);
      (0, as.useEffect)((() => {
        os && Es.current && Es.current.focus()
      }), [os]);
      const cs = Ys.z[Ms].filter((ss => bs.g[ss]));
      let Ss = null;
      const ps = [],
        Hs = gs.flatMap((ss => {
          var Ms, qs;
          return null !== (Ms = null === (qs = Ys.h.find((Ms => Ms.id === ss))) || void 0 === qs ? void 0 : qs.actions) && void 0 !== Ms ? Ms : []
        }));
      for (const Ps of Hs) {
        if (Ps === Ms) continue;
        const ss = Ys.z[Ps];
        for (const Ms of ss) cs.includes(Ms) && ps.push(Xs(Ys.A[Ps].translationKey, Ys.A[Ps].params))
      }
      ps.length > 0 && (Ss = Xs("controls:sharedBindingsWarning") + " ", Ss += ps.join(", "));
      const Ks = () => {
          Bs(!1), Zs(null), ts("controls:clickToEnterNewBinding"), Ws(null)
        },
        ns = () => "BindingInput_" + Ms;
      return (0, Us.jsxs)("div", {
        className: vs()("ControlRow", {
          WarningBorder: null !== Ss
        }),
        children: [(0, Us.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, Us.jsxs)("div", {
            className: "ControlName",
            children: [Xs(Ys.A[Ms].translationKey, Ys.A[Ms].params), zs && ds && (0, Us.jsx)(is.b, {
              glyph: ds,
              className: "ControlPadGlyph"
            })]
          }), (0, Us.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, Us.jsxs)("div", {
              className: "ControlBindingsList",
              children: [cs.map((ss => (0, Us.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, Us.jsx)("div", {
                  children: (0, Ys.q)(ss)
                }), (0, Us.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const Ps = (0, Ys.D)(Ms, ss);
                    Ps.isError() ? Ws(Ps.asError().message) : Ws(null), qs()
                  },
                  children: "\xd7"
                })]
              }, ss))), !os && (0, Us.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                onClick: () => {
                  Bs(!0), Ws(null)
                },
                children: (0, Us.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), os && (0, Us.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, Us.jsxs)("div", {
                className: "InputContainer",
                children: [(0, Us.jsx)("div", {
                  className: "InputOverlay",
                  children: Gs ? (0, Ys.q)(Gs) : (0, Us.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: Xs(Os)
                  })
                }), (0, Us.jsx)("input", {
                  ref: Es,
                  id: ns(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: ss => {
                    if ("Escape" === ss.code) return Ks(), ss.preventDefault(), void ss.stopPropagation();
                    const Ms = ss.code;
                    bs.c.includes(Ms) ? (Ws(null), Zs(Ms)) : (Ws("controls:keyIsReserved"), Zs(null)), ss.preventDefault(), ss.stopPropagation()
                  },
                  onMouseDown: ss => {
                    const Ms = "Mouse" + (ss.button + 1);
                    document.activeElement && document.activeElement.id === ns() ? bs.c.includes(Ms) ? (Ws(null), Zs(Ms)) : (Ws("controls:keyIsReserved"), Zs(null)) : ts("controls:enterNewBinding"), ss.stopPropagation()
                  },
                  onBlur: () => {
                    ts("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, Us.jsx)(Fs.c, {
                onPointerDown: ss => {
                  ss.preventDefault()
                },
                onClick: () => {
                  (0, Ys.e)(Ms, Gs), qs(), Ks()
                },
                className: "ControlBindingAddButton",
                disabled: null === Gs,
                children: Xs("general:add")
              }), (0, Us.jsx)("div", {
                className: "ControlBindingAddCancel",
                onClick: () => {
                  Ks()
                },
                children: "\xd7"
              })]
            }), Qs && (0, Us.jsx)("div", {
              className: "ControlBindingError",
              children: Xs(Qs)
            })]
          })]
        }), Ss && (0, Us.jsx)("div", {
          className: "ControlRowWarning",
          children: Ss
        })]
      })
    }
  },
  10850: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => bs
    });
    var Ps = qs(60),
      as = qs(1713),
      Ys = qs(1552);
    const bs = (0, Ps.forwardRef)((function(ss, Ms) {
      let {
        icon: qs,
        title: Ps,
        sub: bs,
        expanded: gs,
        onClick: vs
      } = ss;
      return (0, Ys.jsxs)("button", {
        ref: Ms,
        type: "button",
        className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
        "aria-expanded": gs,
        onClick: vs,
        children: [(0, Ys.jsx)(as.c, {
          name: qs,
          className: "FeaturedSettingsEntryIcon"
        }), (0, Ys.jsxs)("span", {
          className: "FeaturedSettingsEntryText",
          children: [(0, Ys.jsx)("span", {
            className: "FeaturedSettingsEntryTitle",
            children: Ps
          }), (0, Ys.jsx)("span", {
            className: "FeaturedSettingsEntrySub",
            children: bs
          })]
        }), (0, Ys.jsx)("span", {
          className: "FeaturedSettingsEntryChevron",
          children: "\u25be"
        })]
      })
    }))
  },
  10894: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => bs
    });
    var Ps = qs(1345),
      as = qs.n(Ps),
      Ys = qs(1552);

    function bs(ss) {
      let {
        label: Ms,
        value: qs,
        swatches: Ps,
        customLabel: bs,
        onChange: gs
      } = ss;
      const vs = !Ps.some((ss => ss.colour === qs));
      return (0, Ys.jsxs)("div", {
        className: "SettingBox SettingsColourRow",
        children: [(0, Ys.jsx)("div", {
          className: "SliderText",
          children: Ms
        }), (0, Ys.jsxs)("div", {
          className: "SettingsSwatches",
          role: "radiogroup",
          "aria-label": Ms,
          children: [Ps.map((ss => (0, Ys.jsx)("button", {
            type: "button",
            role: "radio",
            "aria-checked": ss.colour === qs,
            "aria-label": ss.label,
            "data-pad-focusable": !0,
            className: as()("SettingsSwatch", {
              Selected: ss.colour === qs
            }),
            style: {
              background: ss.colour
            },
            onClick: () => {
              gs(ss.colour)
            }
          }, ss.colour))), (0, Ys.jsx)("label", {
            className: as()("SettingsSwatch SettingsSwatchCustom", {
              Selected: vs
            }),
            style: vs ? {
              background: qs
            } : void 0,
            title: bs,
            "data-pad-focusable": !0,
            children: (0, Ys.jsx)("input", {
              type: "color",
              "aria-label": bs,
              value: qs,
              onChange: ss => {
                gs(ss.target.value)
              }
            })
          })]
        })]
      })
    }
  },
  10885: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => as
    });
    var Ps = qs(60);

    function as(ss, Ms) {
      (0, Ps.useEffect)((() => {
        var qs;
        null === (qs = ss.current) || void 0 === qs || qs.toggleAttribute("inert", Ms)
      }), [ss, Ms])
    }
  },
  10615: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ds,
      e: () => is,
      i: () => zs,
      m: () => ts,
      q: () => Gs,
      r: () => ds
    });
    var Ps = qs(2036),
      as = qs(2117);
    const Ys = ss => ss >= 56320 && ss <= 57343,
      bs = ss => ss >= 55296 && ss <= 56319,
      gs = (ss, Ms) => Ms >= 2 && Ys(ss.charCodeAt(Ms - 1)) && bs(ss.charCodeAt(Ms - 2)) ? Ms - 2 : Math.max(0, Ms - 1),
      vs = (ss, Ms) => {
        let qs;
        var Ps, as;
        return qs = ss.start !== ss.end ? Ms < 0 ? ss.start : ss.end : Ms < 0 ? gs(ss.value, ss.start) : (Ps = ss.value, (as = ss.start) + 1 < Ps.length && bs(Ps.charCodeAt(as)) && Ys(Ps.charCodeAt(as + 1)) ? as + 2 : Math.min(Ps.length, as + 1)), {
          value: ss.value,
          start: qs,
          end: qs
        }
      },
      Fs = ["text", "search", "url", "email", "tel", "password", "number"],
      zs = ss => !(!(0, as.e)(ss) || ss.isContentEditable || ss.hasAttribute("data-pad-no-osk")) && (ss instanceof HTMLTextAreaElement || ss instanceof HTMLInputElement && Fs.includes(ss.type)),
      Xs = ss => null !== ss.selectionStart,
      ds = ss => {
        var Ms, qs;
        const {
          value: Ps
        } = ss;
        return {
          value: Ps,
          start: null !== (Ms = ss.selectionStart) && void 0 !== Ms ? Ms : Ps.length,
          end: null !== (qs = ss.selectionEnd) && void 0 !== qs ? qs : Ps.length
        }
      },
      os = (ss, Ms, qs) => {
        if (ss.readOnly) return;
        const as = ss instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(as, "value").set.call(ss, Ms.value), Xs(ss) && ss.setSelectionRange(Ms.start, Ms.end), (0, Ps.c)(ss, new InputEvent("input", {
          bubbles: !0,
          inputType: qs
        }))
      };
    let Bs = !1;
    const Os = (ss, Ms) => !!document.execCommand(ss, !1, Ms) || (Bs || (Bs = !0, console.warn(`execCommand("${ss}") failed; the on-screen keyboard is setting the value directly`)), !1),
      is = (ss, Ms) => {
        Os("insertText", Ms) || os(ss, function(ss, Ms) {
          let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
          const Ps = ss.value.slice(0, ss.start),
            as = ss.value.slice(ss.end);
          let Ys = qs < 0 ? Ms.length : Math.max(0, qs - Ps.length - as.length);
          Ys > 0 && Ys < Ms.length && bs(Ms.charCodeAt(Ys - 1)) && Ys--;
          const gs = Ms.slice(0, Ys),
            vs = Ps.length + gs.length;
          return {
            value: Ps + gs + as,
            start: vs,
            end: vs
          }
        }(ds(ss), Ms, ss.maxLength), "insertText")
      },
      Ds = ss => {
        Os("delete") || os(ss, (ss => {
          const Ms = ss.start === ss.end ? gs(ss.value, ss.start) : ss.start;
          return {
            value: ss.value.slice(0, Ms) + ss.value.slice(ss.end),
            start: Ms,
            end: Ms
          }
        })(ds(ss)), "deleteContentBackward")
      },
      ts = (ss, Ms) => {
        if (!Xs(ss)) return;
        const qs = vs(ds(ss), Ms);
        ss.setSelectionRange(qs.start, qs.end)
      },
      Gs = ss => {
        Xs(ss) && 0 === ss.selectionStart && 0 === ss.selectionEnd && ss.setSelectionRange(ss.value.length, ss.value.length)
      }
  },
  10798: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => vs
    });
    var Ps = qs(25),
      as = qs(2685),
      Ys = qs(1666),
      bs = qs(1740),
      gs = qs(5550);
    const vs = async () => {
      if ((0, bs.n)()) {
        if (!0 !== await Ys.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            destructive: !0
          }).getResult() || "inGame" !== Ps.d.get("gameState")) return
      }
      const ss = await (0, gs.c)();
      "stay" !== ss && "inGame" === Ps.d.get("gameState") && ("save" === ss && (0, gs.j)(), (0, as.d)())
    }
  },
  10806: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => vs,
      c: () => Ys,
      d: () => bs,
      e: () => as,
      i: () => gs
    });
    var Ps = qs(2409);
    const as = "controllerPadShopOpen",
      Ys = ss => Ps.m.includes(ss),
      bs = ss => Object.values(ss).some((ss => !1 !== ss.canBuy && !ss.isRewardedAd)),
      gs = (ss, Ms, qs) => {
        var Ps, as, bs, gs;
        const vs = ss.filter((ss => !Ys(ss))),
          Fs = null !== Ms && ss.includes(Ms) ? Ms : null;
        return null !== Fs && !Ys(Fs) && qs(Fs) ? Fs : null !== (Ps = null !== (as = null !== (bs = null !== (gs = vs.find(qs)) && void 0 !== gs ? gs : vs[0]) && void 0 !== bs ? bs : Fs) && void 0 !== as ? as : ss[0]) && void 0 !== Ps ? Ps : null
      },
      vs = ss => ss.userInput || ss.isRewardedAd || "boolean" === typeof ss.isSelected ? null : JSON.stringify([ss.image, ss.cost, ss.currency, ss.amount, ss.customTitle, ss.buyButtonText, ss.description, ss.canBuy])
  },
  10821: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Fs,
      g: () => zs
    });
    var Ps = qs(60),
      as = qs(1777),
      Ys = qs(2372),
      bs = qs(1755),
      gs = qs(1768),
      vs = qs(1552);
    const Fs = () => {
        const ss = (0, bs.p)();
        if ((0, Ps.useEffect)((() => {
            (0, bs.k)()
          }), []), !ss) return null;
        const {
          ControllerCategory: Ms
        } = ss;
        return (0, vs.jsx)(gs.b, {
          children: (0, vs.jsx)(Ms, {})
        })
      },
      zs = () => {
        var ss;
        const Ms = (0, bs.p)(),
          [, qs] = (0, Ps.useReducer)((ss => ss + 1), 0);
        return (0, as.f)(Ys.c, qs), null !== (ss = null === Ms || void 0 === Ms ? void 0 : Ms.hasActivePad()) && void 0 !== ss && ss
      }
  },
  10601: (ss, Ms, qs) => {
    qs.d(Ms, {
      A: () => Fs,
      E: () => Ss,
      H: () => Qs,
      L: () => Ws,
      O: () => is,
      S: () => vs,
      T: () => zs,
      c: () => Ds,
      d: () => cs,
      f: () => Us,
      j: () => Zs,
      k: () => Bs,
      l: () => Os,
      p: () => ds,
      t: () => os,
      x: () => Es
    });
    var Ps = qs(28),
      as = qs(2036),
      Ys = qs(10609),
      bs = qs(10615),
      gs = qs(3748);
    const vs = ss => (0, bs.i)(ss),
      Fs = ss => {
        const Ms = ss.getBoundingClientRect();
        return {
          x: Ms.left + Ms.width / 2,
          y: Ms.top + Ms.height / 2
        }
      },
      zs = (ss, Ms, qs) => ({
        bubbles: !0,
        cancelable: !0,
        composed: !0,
        view: window,
        clientX: ss.x,
        clientY: ss.y,
        screenX: ss.x,
        screenY: ss.y,
        button: Ms,
        buttons: qs,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: !0
      }),
      Xs = (ss, Ms) => {
        (0, as.c)(ss, Ms)
      },
      ds = function(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const Ps = 0 === qs ? 1 : 2;
        Xs(ss, new PointerEvent("pointerdown", zs(Ms, qs, Ps))), Xs(ss, new MouseEvent("mousedown", zs(Ms, qs, Ps)))
      },
      os = function(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        Xs(ss, new PointerEvent("pointerup", zs(Ms, qs, 0))), Xs(ss, new MouseEvent("mouseup", zs(Ms, qs, 0)))
      },
      Bs = function(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        ds(ss, Ms, qs), os(ss, Ms, qs), Xs(ss, 0 === qs ? new MouseEvent("click", zs(Ms, 0, 0)) : new MouseEvent("contextmenu", zs(Ms, 2, 0)))
      },
      Os = function(ss, Ms, qs) {
        let {
          leaveBelow: Ps = null,
          enterBelow: as = null
        } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        if (ss !== Ms) {
          if (null !== ss && void 0 !== ss && ss.isConnected) {
            const as = {
              ...zs(qs, 0, 0),
              relatedTarget: Ms
            };
            Xs(ss, new PointerEvent("pointerout", as)), Xs(ss, new MouseEvent("mouseout", as));
            const Ys = ss => !!Ms && ss.contains(Ms) || !!Ps && ss.contains(Ps);
            for (let Ms = ss; Ms && !Ys(Ms); Ms = Ms.parentElement) Xs(Ms, new PointerEvent("pointerleave", {
              ...as,
              bubbles: !1
            })), Xs(Ms, new MouseEvent("mouseleave", {
              ...as,
              bubbles: !1
            }))
          }
          if (Ms) {
            const Ps = {
              ...zs(qs, 0, 0),
              relatedTarget: ss
            };
            Xs(Ms, new PointerEvent("pointerover", Ps)), Xs(Ms, new MouseEvent("mouseover", Ps));
            const Ys = [],
              bs = Ms => !(null === ss || void 0 === ss || !ss.isConnected) && Ms.contains(ss) || !!as && Ms.contains(as);
            for (let ss = Ms; ss && !bs(ss); ss = ss.parentElement) Ys.push(ss);
            for (const ss of Ys.reverse()) Xs(ss, new PointerEvent("pointerenter", {
              ...Ps,
              bubbles: !1
            })), Xs(ss, new MouseEvent("mouseenter", {
              ...Ps,
              bubbles: !1
            }));
            Xs(Ms, new PointerEvent("pointermove", zs(qs, 0, 0))), Xs(Ms, new MouseEvent("mousemove", zs(qs, 0, 0)))
          }
        } else Ms && (Xs(Ms, new PointerEvent("pointermove", zs(qs, 0, 0))), Xs(Ms, new MouseEvent("mousemove", zs(qs, 0, 0))))
      },
      is = ss => {
        Ps.l.ez(Ys.h, ss)
      },
      Ds = ss => {
        if (vs(ss)) return void is(ss);
        const Ms = ss.hasAttribute("data-pad-focusable") ? ss.querySelector("a[href]") : null,
          qs = null !== Ms && void 0 !== Ms ? Ms : ss;
        Bs(qs, Fs(qs))
      },
      ts = ".Dropdown-root.is-open",
      Gs = ss => {
        const Ms = ss.querySelector(".Dropdown-control");
        return Ds(Ms), Ms
      },
      Zs = ss => {
        var Ms;
        const qs = null !== (Ms = ss.closest(ts)) && void 0 !== Ms ? Ms : ss.querySelector(ts);
        return qs ? Gs(qs) : null
      },
      Us = ss => {
        for (const Ms of document.querySelectorAll(ts)) Ms.contains(ss) || Gs(Ms)
      },
      Qs = ss => null !== ss.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
      Ws = ss => {
        const Ms = ss ? document.elementFromPoint(ss.x, ss.y) : null;
        return !(null === Ms || void 0 === Ms || !Ms.closest("[data-pad-repeat]"))
      },
      Es = ss => {
        var Ms;
        return null !== (Ms = [...ss.querySelectorAll("[data-pad-back]")].find(gs.n)) && void 0 !== Ms ? Ms : null
      },
      cs = ss => {
        const Ms = Es(ss);
        return !!Ms && (Ds(Ms), !0)
      },
      Ss = ss => {
        var Ms, qs, Ps, as;
        return null !== (Ms = null !== (qs = null !== (Ps = ss.getAttribute("data-pad-key")) && void 0 !== Ps ? Ps : ss.getAttribute("href")) && void 0 !== qs ? qs : null === (as = ss.querySelector("a[href]")) || void 0 === as ? void 0 : as.getAttribute("href")) && void 0 !== Ms ? Ms : null
      }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);