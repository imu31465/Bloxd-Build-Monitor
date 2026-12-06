export const id = 179;
export const ids = [179];
export const modules = {
  11076: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Os
    });
    var ks = ts(12),
      os = ts(1428),
      Es = ts(6876),
      Ps = ts(1516);

    function Os(ss) {
      let {
        note: Cs
      } = ss;
      const {
        t: ts
      } = (0, os.F)(), {
        clientEscMenuOptions: Os
      } = (0, ks.j)(["clientEscMenuOptions"]);
      return (0, Ps.jsx)(Es.d, {
        label: ts("touchSettings:actionButtons"),
        checked: Os.touchActionButtons,
        onClick: ss => {
          ks.c.setClientEscMenuOptions({
            touchActionButtons: ss
          })
        },
        circleInfoText: ts("touchSettings:actionButtonsInfo"),
        note: Cs
      })
    }
  },
  11063: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Qt,
      d: () => Zt
    });
    var ks = ts(1428),
      os = ts(49),
      Es = ts(2312),
      Ps = ts(2324),
      Os = ts(1325),
      zs = ts.n(Os),
      hs = ts(1766),
      ps = ts(12),
      xs = ts(91),
      Ds = ts(740),
      qs = ts(6876),
      fs = ts(3846),
      Hs = ts(881),
      Ts = ts(2328),
      Ms = ts(2335),
      ws = ts(11072),
      Xs = ts(11076),
      As = ts(392),
      Ss = ts(1516);
    const us = {
      floating: "settingsMenu:joystickFloating",
      fixed_shown: "settingsMenu:joystickFixed",
      fixed_hidden: "settingsMenu:joystickHidden"
    };
    var ns = ts(1803),
      vs = ts(11079),
      ls = ts(3892),
      Vs = ts(3956);
    var Gs = ts(11087);
    var as = ts(1636),
      Fs = ts(11095),
      Bs = ts(1717),
      bs = ts(1679),
      cs = ts(11098);

    function Ks(ss) {
      let {
        className: Cs,
        keepPlace: ts
      } = ss;
      return ts ? (0, Ss.jsx)("div", {
        className: zs()(Cs, "Placeholder")
      }) : null
    }

    function Rs(ss) {
      let {
        id: Cs,
        elements: ts,
        actionButtons: os,
        keyNames: Es,
        className: Ps,
        keepPlace: Os,
        onHidden: zs
      } = ss;
      const {
        t: ps
      } = (0, ks.F)();
      if (!cs.f[Cs].hide) return (0, Ss.jsx)(Ks, {
        className: Ps,
        keepPlace: Os
      });
      const xs = (0, ls.u)(ts, Cs);
      return (0, Ss.jsx)(hs.P, {
        className: Ps,
        ariaLabel: ps(xs ? "hudLayout:showElement" : "hudLayout:hideElement", {
          name: (0, cs.x)(Cs, os, ps, Es)
        }),
        pressed: !xs,
        onClick: () => {
          zs(Cs, !xs)
        },
        children: (0, Ss.jsx)(bs.c, {
          name: xs ? "eye-slash" : "eye"
        })
      })
    }

    function Ls(ss) {
      let {
        id: Cs,
        elements: ts,
        actionButtons: os,
        keyNames: Es,
        className: Ps,
        keepPlace: Os,
        onlyWhenMoved: zs,
        locked: ps,
        onReset: xs
      } = ss;
      const {
        t: Ds
      } = (0, ks.F)(), qs = cs.f[Cs], fs = (0, ls.L)(ts[Cs]);
      return !qs.move && !qs.scale || zs && fs ? (0, Ss.jsx)(Ks, {
        className: Ps,
        keepPlace: Os
      }) : (0, Ss.jsx)(hs.P, {
        className: Ps,
        disabled: fs || ps,
        ariaLabel: Ds("hudLayout:resetElement", {
          name: (0, cs.x)(Cs, os, Ds, Es)
        }),
        analyticsClick: {
          id: "hud_layout.reset_element",
          value: Cs
        },
        onClick: ss => {
          zs && Ws(ss.currentTarget), xs(Cs)
        },
        children: (0, Ss.jsx)(bs.c, {
          name: "rotate-left"
        })
      })
    }

    function gs(ss) {
      let {
        id: Cs,
        actionButtons: ts,
        keyNames: os,
        className: Es,
        keepPlace: Ps,
        locked: Os,
        lockable: zs,
        onLocked: ps
      } = ss;
      const {
        t: xs
      } = (0, ks.F)();
      return zs || Os ? (0, Ss.jsx)(hs.P, {
        className: Es,
        ariaLabel: xs(Os ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
          name: (0, cs.x)(Cs, ts, xs, os)
        }),
        pressed: Os,
        active: Os,
        analyticsClick: {
          id: "hud_layout.edit",
          value: `${Os?"unlock":"lock"}:${Cs}`
        },
        onClick: () => {
          ps(Cs, !Os)
        },
        children: (0, Ss.jsx)(bs.c, {
          name: Os ? "lock" : "lock-open"
        })
      }) : (0, Ss.jsx)(Ks, {
        className: Es,
        keepPlace: Ps
      })
    }

    function Us(ss) {
      let {
        className: Cs,
        open: ts,
        name: os,
        onToggle: Es
      } = ss;
      const {
        t: Ps
      } = (0, ks.F)();
      return (0, Ss.jsx)(hs.P, {
        className: Cs,
        ariaLabel: Ps(ts ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
          name: os
        }),
        pressed: ts,
        analyticsClick: {
          id: "hud_layout.children",
          value: ts ? "close" : "open"
        },
        onClick: () => {
          Es(!ts)
        },
        children: (0, Ss.jsx)(bs.c, {
          name: ts ? "angle-up" : "angle-down"
        })
      })
    }

    function ys(ss, Cs) {
      var ts;
      ss.contains(document.activeElement) && Cs.focus({
        preventScroll: !0
      }), null === (ts = (0, Bs.d)()) || void 0 === ts || ts.handOverPadFocus(ss, Cs)
    }

    function Ws(ss) {
      const Cs = ss.closest("[data-hud-row]"),
        ts = null === Cs || void 0 === Cs ? void 0 : Cs.querySelector(".HudElementRowName");
      return !(!Cs || !ts) && (ys(Cs, ts), !0)
    }
    const is = "button:not(:disabled), [role=button]:not([aria-disabled='true'])";

    function rs(ss, Cs) {
      return "joystick" === ss && !Cs
    }

    function Zs() {
      const {
        t: ss
      } = (0, ks.F)();
      return (0, Ss.jsx)(hs.P, {
        className: "HudFixJoystickButton",
        analyticsClick: {
          id: "hud_layout.fix_joystick"
        },
        onClick: ss => {
          const Cs = ss.currentTarget;
          if (!Ws(Cs)) {
            const ss = function(ss) {
              var Cs, ts;
              const ks = [ss.previousElementSibling, ss.nextElementSibling].find((ss => ss instanceof HTMLElement && ss.matches(is)));
              return null !== (Cs = null !== ks && void 0 !== ks ? ks : null === (ts = ss.closest(".HudLayoutSidePanel, .HudFullScreenToolbar")) || void 0 === ts ? void 0 : ts.querySelector(`:is(${is}):not(.HudFixJoystickButton)`)) && void 0 !== Cs ? Cs : null
            }(Cs);
            ss && ys(Cs, ss)
          }
          ps.c.setClientEscMenuOptions({
            joystickMode: "fixed_shown"
          })
        },
        children: ss("hudLayout:fixJoystick")
      })
    }
    var Qs = ts(66),
      Is = ts(1489),
      Ys = ts(5037),
      ds = ts(4499),
      es = ts(11101),
      Ns = ts(11105),
      ms = ts(3952),
      sC = ts(3959),
      CC = ts(5092),
      tC = ts(404),
      kC = ts(11114);
    const oC = ss => ({
      [cs.c]: ss
    });

    function EC(ss) {
      let {
        id: Cs,
        slot: ts,
        icon: ks,
        label: Es,
        hidden: Ps,
        className: Os,
        face: hs
      } = ss;
      const ps = (0, os.useRef)(null);
      return (0, os.useLayoutEffect)((() => {
        hs && ps.current && (0, kC.i)(ps.current, hs)
      }), [hs]), (0, Ss.jsxs)("div", {
        className: zs()("TouchKeyHit", `TouchSlot${ts}`, Os, {
          HudPreviewGhost: Ps.has(Cs)
        }),
        ...oC(Cs),
        children: [hs && (0, Ss.jsx)("div", {
          ref: ps,
          className: zs()("TouchKey", {
            Labelled: hs.classList.contains("Labelled")
          })
        }), !hs && (0, Ss.jsxs)("div", {
          className: zs()("TouchKey", {
            Labelled: void 0 !== Es
          }),
          children: [ks && (0, Ss.jsx)(bs.c, {
            name: ks
          }), void 0 !== Es && (0, Ss.jsx)("span", {
            className: "TouchKeyLabel",
            children: Es
          })]
        })]
      })
    }

    function PC(ss) {
      let {
        item: Cs,
        selected: ts
      } = ss;
      const ks = (0, os.useRef)(null);
      return (0, os.useLayoutEffect)((() => {
        ks.current && (0, kC.i)(ks.current, Cs)
      }), [Cs]), (0, Ss.jsx)("div", {
        ref: ks,
        className: zs()("InvenItem", {
          Selected: ts
        })
      })
    }
    const OC = {
        emotes: "face-smile",
        perspective: "video",
        scoreboard: "list",
        tasks: "bars",
        cosmetics: "shirt",
        invite: "user-plus",
        settings: "gear"
      },
      zC = ss => void 0 === ss ? {} : {
        style: {
          "--parked": ss
        }
      };

    function hC(ss) {
      let {
        id: Cs,
        hidden: ts,
        parked: ks,
        unslotted: os = !1
      } = ss;
      return (0, Ss.jsx)("div", {
        className: zs()("TopRightIcon", sC.o[Cs], {
          HudPreviewGhost: ts.has(Cs),
          [ms.c]: void 0 !== ks,
          [ms.d]: os
        }),
        ...zC(ks),
        children: (0, Ss.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          ...oC(Cs),
          children: (0, Ss.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, Ss.jsx)(bs.c, {
              name: OC[Cs]
            })
          })
        })
      })
    }

    function pC(ss) {
      let {
        portraitPhone: Cs,
        icons: ts,
        pinnedIcons: ks,
        hidden: Es,
        moved: Ps,
        trayState: Os
      } = ss;
      const hs = Cs ? (0, ms.H)(ts) : [],
        ps = ts.filter((ss => "settings" === ss)),
        xs = ts.filter((ss => "settings" !== ss && !hs.includes(ss))).reverse(),
        Ds = hs.length > 0 && "gone" === Os,
        qs = [...ps, ...Ds ? ["tray"] : [], ...xs].filter((ss => "tray" === ss || Es.has(ss) && !Ps.has(ss))),
        fs = ss => {
          const Cs = qs.indexOf(ss);
          return Cs < 0 ? void 0 : Cs
        },
        Hs = (ss, Cs) => (0, Ss.jsx)(hC, {
          id: ss,
          hidden: Es,
          parked: Cs ? fs(ss) : void 0,
          unslotted: Cs && Es.has(ss) && Ps.has(ss)
        }, ss);
      return (0, Ss.jsxs)("div", {
        className: zs()("TopRightIcons TouchInGame", {
          Column: Cs
        }),
        children: [ps.map((ss => Hs(ss, !0))), hs.length > 0 && (0, Ss.jsxs)("div", {
          className: zs()("TopRightIcon TopRightTrayToggle Open", {
            [ms.c]: Ds
          }),
          ...zC(fs("tray")),
          children: [(0, Ss.jsx)("div", {
            className: zs()("UiItemIcon SmallTextBold", {
              HudPreviewGhost: "filled" !== Os
            }),
            children: (0, Ss.jsx)("div", {
              className: "ScaleOnHover",
              children: (0, Ss.jsx)(bs.c, {
                name: "ellipsis"
              })
            })
          }), (0, Ss.jsx)("div", {
            className: "TopRightTray",
            children: hs.map((ss => Hs(ss, !1)))
          })]
        }), xs.map((ss => (0, Ss.jsxs)(os.Fragment, {
          children: ["perspective" === ss && null !== ks.rightOfCamera && (0, Ss.jsx)(xC, {
            icon: ks.rightOfCamera
          }), Hs(ss, !0)]
        }, ss))), null !== ks.leftEnd && (0, Ss.jsx)(xC, {
          icon: ks.leftEnd
        })]
      })
    }

    function xC(ss) {
      let {
        icon: Cs
      } = ss;
      return (0, Ss.jsx)("div", {
        className: "TopRightIcon",
        children: (0, Ss.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          children: (0, Ss.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, Ss.jsx)(bs.c, {
              name: Cs
            })
          })
        })
      })
    }

    function DC(ss) {
      let {
        next: Cs,
        hidden: ts
      } = ss;
      return (0, Ss.jsx)("div", {
        className: zs()("HotBarArrow", Cs ? "Next" : "Previous", {
          HudPreviewGhost: ts
        }),
        ...oC("arrows"),
        children: (0, Ss.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          children: (0, Ss.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, Ss.jsx)(bs.c, {
              name: Cs ? "caret-right" : "caret-left"
            })
          })
        })
      })
    }

    function qC() {
      return (0, Ss.jsx)("div", {
        className: "SocialBarContainer",
        children: (0, Ss.jsx)("div", {
          className: "SocialBarOuter",
          children: (0, Ss.jsx)("div", {
            className: "SocialBar",
            children: (0, Ss.jsx)("div", {
              className: "CondensedSocialBarInner",
              children: (0, Ss.jsx)("div", {
                className: "CondensedSectionsContainer",
                children: (0, Ss.jsxs)("div", {
                  className: "CondensedSections",
                  children: [(0, Ss.jsxs)("div", {
                    className: "CondensedSection CondensedSectionFriendRequests",
                    children: [(0, Ss.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, Ss.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, Ss.jsx)(bs.c, {
                        name: "user-clock"
                      })
                    })]
                  }), (0, Ss.jsx)("div", {
                    className: "SocialBarDividerContainer",
                    children: (0, Ss.jsx)("div", {
                      className: "SocialBarDivider"
                    })
                  }), (0, Ss.jsxs)("div", {
                    className: "CondensedSection CondensedSectionOnlineFriends",
                    children: [(0, Ss.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, Ss.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, Ss.jsx)(bs.c, {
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
    const fC = [{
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

    function HC(ss) {
      let {
        ghost: Cs
      } = ss;
      const {
        t: ts
      } = (0, ks.F)();
      return (0, Ss.jsx)("div", {
        className: zs()("EffectInfosWrapper", {
          HudPreviewGhost: Cs
        }),
        ...oC("effects"),
        children: fC.map((ss => {
          let {
            icon: Cs,
            labelKey: ks,
            level: os,
            leftMs: Es
          } = ss;
          return (0, Ss.jsxs)("div", {
            className: "EffectInfo",
            children: [(0, Ss.jsx)("span", {
              className: "EffectInfoIcon HudPreviewEffectIcon",
              children: (0, Ss.jsx)(bs.c, {
                name: Cs
              })
            }), (0, Ss.jsxs)("div", {
              className: zs()("EffectInfoRightSide", {
                Untimed: null === Es
              }),
              children: [(0, Ss.jsxs)("div", {
                className: "EffectInfoNameWrapper",
                children: [(0, Ss.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: ts(ks)
                }), os > 1 && (0, Ss.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: (0, tC.T)(os)
                })]
              }), null !== Es && (0, Ss.jsx)("div", {
                className: "EffectInfoDuration SmallTextLight",
                children: (0, tC.qb)(Es)
              })]
            })]
          }, ks)
        }))
      })
    }
    const TC = {
        J: "JumpKey",
        C: "CrouchKey"
      },
      MC = {
        P: {
          icon: "crosshairs",
          labelKey: "touchKeys:scope"
        },
        X: {
          icon: "feather-pointed",
          labelKey: "touchKeys:fly"
        }
      },
      wC = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      XC = {
        0: "swords",
        1: "hammer",
        2: "cube",
        3: "cubes",
        5: "cookie"
      };

    function AC(ss) {
      let {
        presence: Cs,
        portraitPhone: ts,
        hidden: os,
        actionButtons: Es,
        joystickFixed: Ps,
        keysAbove: Os,
        auraBar: hs,
        trayState: ps,
        moved: Ds
      } = ss;
      const {
        t: qs
      } = (0, ks.F)(), {
        faces: fs,
        items: Hs
      } = Cs, Ts = ss => ({
        HudPreviewGhost: (0, cs.J)(ss).some((ss => os.has(ss)))
      });
      return (0, Ss.jsxs)("div", {
        className: "InGameUi HudPreviewInGameUi",
        children: [(0, Ss.jsx)("div", {
          className: "InGameHeaderContainer Touchscreen",
          children: (0, Ss.jsxs)("div", {
            className: "InGameHeader",
            children: [(0, Ss.jsx)("div", {
              className: "InGameHeaderLogo",
              children: "bloxd.io"
            }), (0, Ss.jsx)("div", {
              className: "InGameHeaderSpacer"
            }), (0, Ss.jsx)("div", {
              className: "InGameHeaderGameName",
              children: qs("hudLayout:previewGameName")
            })]
          })
        }), (0, Ss.jsx)("div", {
          className: "TopLeftElements",
          children: (0, Ss.jsx)("div", {
            className: "InGameHeaderAndChat",
            children: (0, Ss.jsxs)("div", {
              className: "Chat",
              children: [(0, Ss.jsx)("div", {
                className: "ChatMessages HideScrollbar",
                children: [qs("hudLayout:previewChatLine"), qs("hudLayout:previewChatJoined", {
                  name: "Arthur"
                }), qs("hudLayout:previewChatJoined", {
                  name: "Alex"
                })].map((ss => (0, Ss.jsx)("div", {
                  className: "MessageWrapper",
                  children: (0, Ss.jsx)("div", {
                    className: "TextFromServer",
                    children: (0, Ss.jsx)("div", {
                      className: "IndividualText",
                      children: ss
                    })
                  })
                }, ss)))
              }), (0, Ss.jsxs)("div", {
                className: "ChatIcons",
                children: [(0, Ss.jsx)("button", {
                  type: "button",
                  tabIndex: -1,
                  className: zs()("ChatIconWrapper SmallTextLight", Ts("chat")),
                  ...oC("chat"),
                  children: (0, Ss.jsx)(bs.c, {
                    name: "comment-dots",
                    className: "ChatIcon"
                  })
                }), (0, Ss.jsx)("div", {
                  className: "QuickChat",
                  children: (0, Ss.jsx)("button", {
                    type: "button",
                    tabIndex: -1,
                    className: zs()("QuickChatIconWrapper SmallTextLight", Ts("quickChat")),
                    ...oC("quickChat"),
                    children: (0, Ss.jsx)(bs.c, {
                      name: "comment-smile",
                      className: "QuickChatIcon"
                    })
                  })
                })]
              })]
            })
          })
        }), (0, Ss.jsx)("div", {
          className: "RightElements RightElementsTouchscreen",
          children: (0, Ss.jsxs)("div", {
            className: "TopRightElements",
            children: [(0, Ss.jsx)("div", {
              className: "TopRightElementsLeft",
              children: (0, Ss.jsx)("div", {
                className: "TopRightIconsContainer",
                ...oC("menu"),
                children: (0, Ss.jsx)(pC, {
                  portraitPhone: ts,
                  icons: Cs.rowIcons,
                  pinnedIcons: Cs.pinnedIcons,
                  hidden: os,
                  trayState: ps,
                  moved: Ds
                })
              })
            }), xs.featureFlags.useSocialFeatures && (0, Ss.jsx)("div", {
              className: "TopRightElementsRight",
              children: (0, Ss.jsx)(qC, {})
            })]
          })
        }), (0, Ss.jsx)("div", {
          className: "HudPreviewCrosshair"
        }), (0, Ss.jsx)("div", {
          className: "TouchInteractHit HudPreviewInteract",
          children: (0, Ss.jsxs)("div", {
            className: "TouchInteractKey",
            ...oC("interact"),
            children: [(0, Ss.jsx)("div", {
              className: "TouchInteractIcon",
              children: (0, Ss.jsx)(bs.c, {
                name: "hand-back-point-up"
              })
            }), (0, Ss.jsx)("div", {
              children: qs("hudLayout:previewInteract")
            })]
          })
        }), (0, Ss.jsx)("div", {
          className: "BottomCentre",
          children: (0, Ss.jsxs)("div", {
            className: "BottomElements",
            children: [(0, Ss.jsx)("div", {
              className: "BottomLeftElements Touch",
              children: (0, Ss.jsx)(HC, {
                ghost: os.has("effects")
              })
            }), (0, Ss.jsxs)("div", {
              className: "BottomMiddleElements",
              children: [(0, Ss.jsx)("div", {
                className: "BottomScreenStatBarList",
                ...oC("hotbar"),
                children: (0, Ss.jsx)("div", {
                  className: "BottomScreenStatBarWrapper",
                  children: (0, Ss.jsxs)("div", {
                    className: "BottomScreenStatBarBackground",
                    children: [(0, Ss.jsx)("div", {
                      className: "BottomScreenStatBar HealthBar",
                      style: {
                        transform: "scaleX(0.8)",
                        transformOrigin: "left center"
                      }
                    }), (0, Ss.jsxs)("div", {
                      className: "BottomScreenStatBarText SmallTextBold",
                      children: [(0, Ss.jsx)(bs.c, {
                        name: "heart"
                      }), " 80/100"]
                    })]
                  })
                })
              }), hs && (0, Ss.jsxs)("div", {
                className: "AuraBarWrapper",
                children: [(0, Ss.jsxs)("div", {
                  className: "AuraBarLabel SmallTextBold",
                  children: [(0, Ss.jsx)("img", {
                    className: "AuraBarLabelImage",
                    src: (0, CC.f)("glint"),
                    alt: ""
                  }), (0, Ss.jsx)("div", {
                    className: "AuraBarLabelText",
                    children: "0"
                  })]
                }), (0, Ss.jsx)("div", {
                  className: "AuraBar",
                  children: (0, Ss.jsx)("div", {
                    className: "AuraBarBackground",
                    style: {
                      width: "40%"
                    }
                  })
                })]
              }), (0, Ss.jsx)("div", {
                className: "HotBarRow",
                children: (0, Ss.jsx)("div", {
                  className: zs()("HotBarContainer Touch", {
                    KeysAbove: Os
                  }),
                  children: (0, Ss.jsxs)("div", {
                    className: "HotBar",
                    ...oC("hotbar"),
                    children: [(0, Ss.jsxs)("div", {
                      className: zs()("TouchInventoryKeys", {
                        NoAuraBar: !hs
                      }),
                      children: [(0, Ss.jsx)("div", {
                        className: zs()("TouchInventoryKey ShopKey", Ts("shop"), {
                          Hidden: !Cs.shop
                        }),
                        ...oC("shop"),
                        children: (0, Ss.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, Ss.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, Ss.jsx)(bs.c, {
                              name: "cart-shopping"
                            })
                          })
                        })
                      }), (0, Ss.jsx)("div", {
                        className: zs()("TouchInventoryKey BagKey", Ts("bag"), {
                          Hidden: !Cs.bag
                        }),
                        ...oC("bag"),
                        children: (0, Ss.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, Ss.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, Ss.jsx)(bs.c, {
                              name: "backpack"
                            })
                          })
                        })
                      })]
                    }), (0, Ss.jsx)(DC, {
                      next: !1,
                      hidden: os.has("arrows")
                    }), (0, Ss.jsxs)("div", {
                      className: "HotBarGameItemsContainer",
                      children: [null !== Hs && Hs.map(((ss, Cs) => (0, Ss.jsx)(PC, {
                        item: ss,
                        selected: ss.classList.contains("Selected")
                      }, Cs))), null === Hs && wC.map((ss => {
                        const Cs = XC[ss];
                        return (0, Ss.jsx)("div", {
                          className: zs()("InvenItem", {
                            Selected: 0 === ss
                          }),
                          children: Cs && (0, Ss.jsx)("div", {
                            className: "HudPreviewItem",
                            children: (0, Ss.jsx)(bs.c, {
                              name: Cs
                            })
                          })
                        }, ss)
                      }))]
                    }), (0, Ss.jsx)(DC, {
                      next: !0,
                      hidden: os.has("arrows")
                    })]
                  })
                })
              })]
            }), (0, Ss.jsx)("div", {
              className: "BottomRightElements",
              children: (0, Ss.jsxs)("div", {
                className: "TouchComponentsButtons",
                children: [null !== fs && kC.e.map((ss => {
                  const Cs = fs[ss];
                  return Cs && (0, Ss.jsx)(EC, {
                    id: kC.c[ss],
                    slot: ss,
                    face: Cs,
                    className: TC[ss],
                    hidden: os
                  }, ss)
                })), (0, kC.n)(Cs, Es).map((ss => (0, Ss.jsx)(EC, {
                  id: kC.c[ss],
                  slot: ss,
                  icon: MC[ss].icon,
                  label: qs(MC[ss].labelKey),
                  className: "HudPreviewContextSlot",
                  hidden: os
                }, ss))), null === fs && (0, Ss.jsxs)(Ss.Fragment, {
                  children: [(0, Ss.jsx)(EC, {
                    id: "jump",
                    slot: "J",
                    icon: "arrow-up-from-line",
                    className: "JumpKey",
                    hidden: os
                  }), (0, Ss.jsx)(EC, {
                    id: "crouch",
                    slot: "C",
                    icon: "arrow-down-to-line",
                    className: "CrouchKey",
                    hidden: os
                  }), Es && (0, Ss.jsxs)(Ss.Fragment, {
                    children: [(0, Ss.jsx)(EC, {
                      id: "attack",
                      slot: "A",
                      icon: "swords",
                      hidden: os
                    }), (0, Ss.jsx)(EC, {
                      id: "use",
                      slot: "U",
                      icon: "hand-back-point-up",
                      hidden: os
                    })]
                  }), (0, kC.g)(Es).map((ss => (0, Ss.jsx)(EC, {
                    id: kC.c[ss],
                    slot: ss,
                    icon: MC[ss].icon,
                    label: qs(MC[ss].labelKey),
                    hidden: os
                  }, ss))), (0, Ss.jsx)(EC, {
                    id: "game",
                    slot: "G",
                    icon: "bolt",
                    hidden: os
                  }), (0, Ss.jsx)(EC, {
                    id: "zoom",
                    slot: "Z",
                    icon: "magnifying-glass-plus",
                    hidden: os
                  }), (0, Ss.jsx)(EC, {
                    id: "drop",
                    slot: "D",
                    icon: "hand-holding-box",
                    hidden: os
                  })]
                })]
              })
            })]
          })
        }), (0, Ss.jsxs)("div", {
          className: "TouchMovementWrapper",
          children: [(0, Ss.jsx)("div", {
            className: "JoystickZone HudPreviewJoystickZone",
            children: (0, Ss.jsxs)("div", {
              className: zs()("Joystick Resting HudPreviewJoystick", {
                Floating: !Ps
              }),
              ...oC("joystick"),
              children: [(0, Ss.jsx)("div", {
                className: "JoystickBase"
              }), (0, Ss.jsx)("div", {
                className: "JoystickKnob"
              })]
            })
          }), Cs.sprint && (0, Ss.jsx)("div", {
            className: zs()("TouchSprintHit", Ts("sprint"), {
              AtHome: !Ps
            }),
            ...oC("sprint"),
            children: (0, Ss.jsx)("div", {
              className: "TouchKey TouchSprintKey Lit",
              children: (0, Ss.jsx)(bs.c, {
                name: "person-running"
              })
            })
          })]
        })]
      })
    }

    function SC() {
      const [ss, Cs] = (0, os.useState)({}), ts = (0, os.useCallback)((ss => {
        Cs((Cs => [...new Set([...Object.keys(Cs), ...Object.keys(ss)])].every((ts => Cs[ts] === ss[ts])) ? Cs : ss))
      }), []);
      return [ss, ts]
    }
    const uC = .05;

    function nC(ss) {
      var Cs;
      let {
        selected: ts,
        layout: os,
        actionButtons: Es,
        keyNames: Ps,
        overlaps: Os,
        scaleCaps: ps,
        joystickFixed: xs,
        onScale: Ds,
        onHidden: qs,
        onReset: fs,
        locked: Hs,
        lockable: Ts,
        onLocked: Ms,
        extra: ws
      } = ss;
      const {
        t: Xs
      } = (0, ks.F)(), As = ts ? cs.f[ts] : null, us = null !== ts && Hs.has(ts), ns = ts ? (0, ls.H)(os.hudElements, ts)[2] : 1, vs = null !== (Cs = ts && ps[ts]) && void 0 !== Cs ? Cs : ls.h, Vs = ss => {
        ts && Ds(ts, Math.min(vs, Math.round(100 * (ns + .1 * ss)) / 100))
      };
      return (0, Ss.jsxs)(Ss.Fragment, {
        children: [(0, Ss.jsxs)("div", {
          className: zs()("HudQuickName SmallTextBold", {
            Overlap: Os.length > 0
          }),
          children: [Os.length > 0 && (0, Ss.jsx)(bs.c, {
            name: "triangle-exclamation"
          }), As ? (0, cs.x)(As.id, Es, Xs, Ps) : Xs("hudLayout:fullScreenHint"), Os.length > 0 && (0, Ss.jsx)("span", {
            className: "HudQuickOverlap",
            children: Xs("hudLayout:overlapsShort", {
              names: (0, cs.t)(Os, Es, Xs, Ps)
            })
          })]
        }), (null === As || void 0 === As ? void 0 : As.scale) && (0, Ss.jsxs)("div", {
          className: "HudQuickSize",
          children: [(0, Ss.jsx)(hs.P, {
            disabled: us || ns <= ls.l,
            ariaLabel: Xs("hudLayout:smaller"),
            onClick: () => {
              Vs(-1)
            },
            children: (0, Ss.jsx)(bs.c, {
              name: "minus"
            })
          }), (0, Ss.jsx)("span", {
            className: "HudQuickSizeValue",
            children: `${Math.round(100*ns)}%`
          }), (0, Ss.jsx)(hs.P, {
            disabled: us || ns >= vs,
            ariaLabel: Xs("hudLayout:larger"),
            onClick: () => {
              Vs(1)
            },
            children: (0, Ss.jsx)(bs.c, {
              name: "plus"
            })
          })]
        }), (As || ws) && (0, Ss.jsxs)("div", {
          className: "HudQuickActions",
          children: [As && (0, Ss.jsxs)(Ss.Fragment, {
            children: [(0, Ss.jsx)(gs, {
              id: As.id,
              actionButtons: Es,
              keyNames: Ps,
              locked: us,
              lockable: Ts(As.id),
              onLocked: Ms
            }), (0, Ss.jsx)(Rs, {
              id: As.id,
              elements: os.hudElements,
              actionButtons: Es,
              keyNames: Ps,
              onHidden: qs
            }), (0, Ss.jsx)(Ls, {
              id: As.id,
              elements: os.hudElements,
              actionButtons: Es,
              keyNames: Ps,
              locked: us,
              onReset: fs
            }), rs(As.id, xs) && (0, Ss.jsx)(Zs, {})]
          }), ws]
        })]
      })
    }
    var vC = ts(1334),
      lC = ts(5840);
    const VC = "HudPreviewDoc",
      GC = {
        hotbar: "TouchHotbar",
        keysAbove: "TouchHotbarKeysAbove",
        hasShop: "TouchHotbarHasShop",
        hasBag: "TouchHotbarHasBag"
      },
      aC = new Set([VC, ...Object.values(GC)]),
      FC = new Set(ls.A.map(sC.E)),
      BC = new Set(sC.i),
      bC = 'style, link[rel="stylesheet"]';

    function cC(ss, Cs, ts, ks) {
      const os = new Map,
        Es = new Set,
        Ps = new URL(ss.baseURI).origin,
        Os = Cs => {
          var ts;
          if ("LINK" !== Cs.nodeName) return !0;
          const ks = null === (ts = Cs.getAttribute("href")) || void 0 === ts ? void 0 : ts.trim();
          if (!ks) return !1;
          try {
            return new URL(ks, ss.baseURI).origin === Ps
          } catch {
            return !1
          }
        };
      let zs = null;
      const hs = () => {
          zs !== (0 === Es.size) && (zs = 0 === Es.size, null === ks || void 0 === ks || ks(zs))
        },
        ps = ss => {
          const Cs = ss.cloneNode(!0);
          if ("LINK" === Cs.tagName) {
            Es.add(Cs);
            const ss = () => {
              Es.delete(Cs), hs()
            };
            Cs.addEventListener("load", ss), Cs.addEventListener("error", ss), ts && Cs.addEventListener("load", ts)
          }
          return Cs
        },
        xs = () => {
          const ks = function(ss) {
              const Cs = [...ss.body.children].filter((ss => ss.matches(bC)));
              return [...ss.head.querySelectorAll(bC), ...Cs]
            }(ss).filter(Os),
            Ps = new Set(ks);
          for (const [ss, Cs] of os) Ps.has(ss) || (Cs.remove(), os.delete(ss), Es.delete(Cs));
          let zs = null;
          for (let ss = ks.length - 1; ss >= 0; ss--) {
            const Es = ks[ss];
            let Ps = os.get(Es);
            Ps ? "STYLE" === Es.tagName && Ps.textContent !== Es.textContent && (Ps.textContent = Es.textContent, null === ts || void 0 === ts || ts()) : (Ps = ps(Es), os.set(Es, Ps), Cs.head.insertBefore(Ps, zs)), zs = Ps
          }
          hs()
        };
      xs();
      const Ds = new MutationObserver(xs);
      return Ds.observe(ss.head, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), Ds.observe(ss.body, {
        childList: !0
      }), () => {
        Ds.disconnect()
      }
    }

    function KC(ss, Cs, ts) {
      let {
        keysAbove: ks
      } = ts;
      const os = [...ss.documentElement.classList].filter((ss => !aC.has(ss) && !BC.has(ss))),
        Es = [...Cs.documentElement.classList].filter((ss => BC.has(ss))),
        Ps = [VC, GC.hotbar, GC.hasShop, GC.hasBag];
      ks && Ps.push(GC.keysAbove), Cs.documentElement.className = [...os, ...Ps, ...Es].join(" ")
    }
    const RC = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"];

    function LC(ss, Cs, ts, ks, os) {
      const Es = (0, ls.D)(ts, ks, "joystick"),
        Ps = (0, sC.G)((0, sC.O)(ts, ks, os), ks),
        Os = Ps.classes.filter((ss => !FC.has(ss))),
        zs = Cs.documentElement,
        hs = ts.hudLayouts[ks].hudSafe,
        ps = (0, sC.I)(hs, window.innerWidth, window.innerHeight, gC(), hs ? (0, sC.S)(Cs) : 0);
      (0, sC.U)({
        ...Ps,
        classes: Os
      }, {
        vars: zs,
        safe: zs,
        classes: zs
      }), zs.style.setProperty("--preview-joystick-shift-left", `${ps[3]}px`), zs.style.setProperty("--preview-joystick-shift-bottom", `${ps[2]}px`), zs.style.setProperty("--preview-joystick-scale", String(Es[2])), (0, lC.i)(zs, Cs, ts, ks);
      for (const xs of RC) zs.style.setProperty(xs, ss.documentElement.style.getPropertyValue(xs) || "0px")
    }

    function gC() {
      return (0, sC.N)(ps.c.get("notchSize"), window.innerWidth, window.innerHeight)
    }

    function UC(ss) {
      return (0, sC.z)(gC(), (0, sC.S)(ss))
    }

    function yC(ss, Cs, ts) {
      const ks = ss.documentElement.style,
        os = (0, sC.L)(Cs),
        Es = ks.getPropertyValue(os);
      try {
        return ts((ss => {
          ks.setProperty(os, String(ss))
        }))
      } finally {
        "" === Es ? ks.removeProperty(os) : ks.setProperty(os, Es)
      }
    }

    function WC(ss, Cs) {
      const [ts, ks] = yC(ss, "hotbar", (Cs => {
        const ts = ts => {
          var ks, os;
          return Cs(ts), null !== (ks = null === (os = ss.querySelector(".HotBarGameItemsContainer")) || void 0 === os ? void 0 : os.getBoundingClientRect().width) && void 0 !== ks ? ks : 0
        };
        return [ts(1), ts(ls.h)]
      }));
      return ts <= 0 ? ls.h : Math.min(ls.h, Math.max(1, Math.floor(ks / ts / Cs + 1e-6) * Cs))
    }
    const iC = 3,
      rC = .5,
      ZC = ss => ss.right - ss.left;
    const QC = (ss, Cs) => Math.abs((0, es.c)(ss).x - (0, es.c)(Cs).x) + Math.abs((0, es.c)(ss).y - (0, es.c)(Cs).y) + Math.abs(ZC(ss) - ZC(Cs));

    function JC(ss, Cs, ts, ks, os) {
      let {
        canKeep: Es = () => !0,
        passes: Ps = iC,
        before: Os
      } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
      const zs = Cs.hudLayouts[ts].hudLocked.filter(Es);
      if (0 === zs.length) return Cs;
      const hs = [...cs.b].filter((ks => !zs.includes(ks) && (0, ls.D)(ss, ts, ks).join() === (0, ls.D)(Cs, ts, ks).join())),
        ps = ss => {
          const Cs = (0, es.P)(hs.flatMap((Cs => ss[Cs] ? [ss[Cs]] : [])));
          return {
            ...ss,
            cluster: null !== Cs && void 0 !== Cs ? Cs : void 0
          }
        };
      let xs = null;
      const Ds = ss => {
          xs = ss;
          const Cs = os(ss);
          return Cs && {
            ...Cs,
            boxes: ps(Cs.boxes)
          }
        },
        qs = Os ? {
          ...Os,
          boxes: ps(Os.boxes)
        } : Ds(ss),
        fs = qs && Ds(Cs);
      if (!qs || !fs) return Cs;
      const Hs = qs.boxes;
      let Ts = fs.boxes;
      const Ms = qs.keysAbove !== fs.keysAbove,
        ws = Ms || Boolean(qs.shopAlone) !== Boolean(fs.shopAlone),
        Xs = new Set(zs.filter((ss => !(0, cs.A)(ss) || !("bag" === ss ? Ms : ws))));
      let As = Cs;
      for (let ns = 0; ns < Ps && Xs.size > 0; ns++) {
        var Ss, us;
        const ss = new Map;
        for (const Cs of Xs) {
          const os = Hs[Cs],
            Es = Ts[Cs],
            Ps = os && Es ? IC(Cs, (0, ls.D)(As, ts, Cs), os, Es, ks) : null;
          Ps ? ss.set(Cs, Ps) : Xs.delete(Cs)
        }
        if (0 === ss.size) break;
        let os = As;
        for (const [Cs, ks] of ss) os = (0, ls.tb)(os, ts, Cs, ks);
        const Es = null === (Ss = Ds(os)) || void 0 === Ss ? void 0 : Ss.boxes;
        if (!Es) return Cs;
        let Ps = As;
        for (const [Cs, ks] of ss) {
          const ss = Es[Cs];
          ss && QC(Hs[Cs], ss) < QC(Hs[Cs], Ts[Cs]) - rC ? Ps = (0, ls.tb)(Ps, ts, Cs, ks) : Xs.delete(Cs)
        }
        if (Ps === As) break;
        const Os = [...ss.keys()].every((ss => Xs.has(ss)));
        As = Os ? os : Ps;
        const zs = Os ? Es : null === (us = Ds(As)) || void 0 === us ? void 0 : us.boxes;
        if (!zs) return Cs;
        Ts = zs
      }
      return xs !== As && os(As), As
    }

    function IC(ss, Cs, ts, ks, os) {
      let [Es, Ps, Os] = Cs;
      const zs = ls.y[ss],
        hs = {};
      zs.scale && ZC(ks) > 0 && Math.abs(ZC(ts) - ZC(ks)) > rC && (hs.scale = Math.max(ls.l, Math.min(ls.h, Os * ZC(ts) / ZC(ks))));
      const ps = (0, es.c)(ts).x - (0, es.c)(ks).x,
        xs = (0, es.c)(ts).y - (0, es.c)(ks).y;
      return zs.move && (Math.abs(ps) > rC || Math.abs(xs) > rC) && (hs.dx = Es + ps / os.width, hs.dy = Ps + xs / os.height), void 0 === hs.scale && void 0 === hs.dx ? null : hs
    }
    let YC = 0;

    function dC() {
      return YC > 0
    }
    const eC = ss => 0 === ss.dx && 0 === ss.dy,
      NC = .001,
      mC = ss => Math.abs(ss.dx) >= 5e-4 || Math.abs(ss.dy) >= 5e-4 ? ss : {
        dx: ss.dx,
        dy: ss.dy < 0 ? -.001 : NC
      };

    function jC(ss) {
      let {
        preview: Cs,
        stageRef: ts,
        ringRef: ks,
        centreLineRef: Es,
        snapCentre: Ps,
        ready: Os,
        measure: zs,
        k: hs,
        viewport: ps,
        boxes: xs,
        pieces: Ds,
        selected: qs,
        insets: fs,
        layout: Hs,
        canMove: Ts,
        onSelect: Ms,
        onMove: ws
      } = ss;
      const Xs = (0, os.useRef)(null),
        As = (0, os.useCallback)((() => null !== Xs.current), []),
        Ss = (ss, Cs) => {
          if (!Cs) return null;
          const ts = (0, es.c)(ss.origin),
            ks = (0, es.c)(Cs),
            os = (ss.to.dx - ss.from.dx) * ps.width,
            Es = (ss.to.dy - ss.from.dy) * ps.height,
            Ps = Cs.right - Cs.left,
            Os = Cs.bottom - Cs.top;
          return {
            skew: {
              x: ks.x - ts.x - os,
              y: ks.y - ts.y - Es
            },
            box: {
              left: ts.x - Ps / 2,
              top: ts.y - Os / 2,
              right: ts.x + Ps / 2,
              bottom: ts.y + Os / 2
            }
          }
        },
        us = (ss, ts) => {
          var os;
          const Ps = Xs.current;
          if (!Ps || Ps.pointerId !== ss.pointerId) return;
          Xs.current = null, null === (os = Es.current) || void 0 === os || os.classList.remove("Shown", "Snapped");
          const Os = ks.current;
          if (Os && null !== Ps.ringStyle && Os.setAttribute("style", Ps.ringStyle), ts && Ps.moved) {
            const ss = eC(Ps.to) ? null : zs(Ps.id),
              Cs = ss ? (0, es.M)(ss, (0, es.L)(ps.width, ps.height, fs)) : {
                x: 0,
                y: 0
              },
              ts = {
                dx: Ps.to.dx + Cs.x / ps.width,
                dy: Ps.to.dy + Cs.y / ps.height
              },
              ks = eC(Ps.to) ? ts : mC(ts);
            ws(Ps.id, ks.dx, ks.dy)
          } else Cs(Ps.id, null), ts && Ps.tapPick && Ms(Ps.tapPick)
        };
      return {
        busy: As,
        handlers: {
          onPointerDown: ss => {
            var Cs;
            if (!Os || Xs.current || !ss.target.closest(".HudPreviewHandle")) return;
            const ks = ts.current.getBoundingClientRect(),
              os = {
                x: (ss.clientX - ks.left) / hs,
                y: (ss.clientY - ks.top) / hs
              },
              Es = (0, es.G)(os, Ds, 40 / hs),
              Ps = null !== qs ? cs.n.get(qs) : void 0,
              zs = void 0 !== Ps && null !== (0, es.G)(os, Ds.filter((ss => {
                let {
                  id: Cs
                } = ss;
                return Ps.has(Cs)
              })), 40 / hs),
              ps = "menu" === qs && void 0 !== xs.menu && (0, es.g)(xs.menu, os) && ("menu" === Es || null !== Es && (0, ms.w)(Es, Hs.hudElements[Es])),
              fs = zs ? qs : ps ? "menu" : null,
              ws = null !== fs,
              As = null !== fs && void 0 !== fs ? fs : Es;
            if (!As) return;
            if (function(ss) {
                YC++;
                const Cs = ts => {
                  ts.pointerId === ss && (YC = Math.max(0, YC - 1), window.removeEventListener("pointerup", Cs, !0), window.removeEventListener("pointercancel", Cs, !0))
                };
                window.addEventListener("pointerup", Cs, !0), window.addEventListener("pointercancel", Cs, !0)
              }(ss.pointerId), !Ts(As)) return void Ms(ws && Es ? Es : As);
            Ms(As);
            const [Ss, us] = null !== (Cs = Hs.hudElements[As]) && void 0 !== Cs ? Cs : [0, 0], ns = {
              dx: Ss,
              dy: us
            }, vs = {
              skew: {
                x: 0,
                y: 0
              },
              box: xs[As]
            };
            Xs.current = {
              id: As,
              pointerId: ss.pointerId,
              startX: ss.clientX,
              startY: ss.clientY,
              origin: xs[As],
              from: ns,
              to: ns,
              moved: !1,
              home: eC(ns) ? {
                centre: (0, es.c)(xs[As]),
                anchor: vs
              } : null,
              away: eC(ns) ? null : vs,
              anchor: vs,
              ringStyle: null,
              tapPick: ws ? Es : null
            }, ss.currentTarget.setPointerCapture(ss.pointerId)
          },
          onPointerMove: ss => {
            const ts = Xs.current;
            if (!ts || ts.pointerId !== ss.pointerId) return;
            const os = ss.clientX - ts.startX,
              Os = ss.clientY - ts.startY;
            if (!ts.moved && Math.hypot(os, Os) < 5) return;
            const xs = !ts.moved;
            var Ds, qs;
            (ts.moved = !0, xs) && (ts.ringStyle = null !== (Ds = null === (qs = ks.current) || void 0 === qs ? void 0 : qs.getAttribute("style")) && void 0 !== Ds ? Ds : null);
            const Hs = (0, es.L)(ps.width, ps.height, fs);
            if (!ts.home) {
              var Ts;
              ts.to = {
                dx: 0,
                dy: 0
              }, Cs(ts.id, ts.to);
              const ss = zs(ts.id),
                ks = null !== (Ts = Ss(ts, ss)) && void 0 !== Ts ? Ts : {
                  skew: {
                    x: 0,
                    y: 0
                  },
                  box: ts.origin
                },
                os = (0, es.c)(ts.origin);
              ts.home = {
                centre: ss ? (0, es.c)(ss) : {
                  x: os.x - ts.from.dx * ps.width,
                  y: os.y - ts.from.dy * ps.height
                },
                anchor: ks
              }
            }
            const Ms = ts.home;
            let ws = !1;
            const As = ss => {
                ws = !1;
                let ks = (0, es.t)(ss.box, os / hs, Os / hs, Hs);
                const Es = ps.width / 2;
                if (Ps && Math.abs((0, es.c)(ts.origin).x + ks.x - Es) <= 8 / hs) {
                  const Cs = Es - (0, es.c)(ts.origin).x,
                    os = (0, es.t)(ss.box, Cs, ks.y, Hs);
                  ws = Math.abs(os.x - Cs) < .01, ws && (ks = os)
                }
                const zs = (0, es.D)(ts.from, ks.x - ss.skew.x, ks.y - ss.skew.y, ps.width, ps.height);
                ts.to = mC(zs), ts.anchor = ss, Cs(ts.id, ts.to)
              },
              us = (0, es.t)(Ms.anchor.box, os / hs, Os / hs, Hs),
              ns = Es.current,
              vs = (0, es.c)(ts.origin),
              Vs = ((0, ls.S)(ts.id) ? 20 : 6) / hs;
            if (Math.abs(vs.x + us.x - Ms.centre.x) <= Vs && Math.abs(vs.y + us.y - Ms.centre.y) <= Vs) ts.to = {
              dx: 0,
              dy: 0
            }, ts.anchor = Ms.anchor, ws = Ps && Math.abs(Ms.centre.x - ps.width / 2) < 1, Cs(ts.id, ts.to);
            else if (ts.away) As(ts.away);
            else {
              var Gs;
              As(Ms.anchor), ts.away = null !== (Gs = Ss(ts, zs(ts.id))) && void 0 !== Gs ? Gs : Ms.anchor, As(ts.away)
            }
            null === ns || void 0 === ns || ns.classList.add("Shown"), null === ns || void 0 === ns || ns.classList.toggle("Snapped", ws), (ss => {
              const Cs = ks.current;
              if (Cs) {
                const {
                  skew: ts,
                  box: ks
                } = ss.anchor;
                Cs.style.left = ks.left * hs + "px", Cs.style.top = ks.top * hs + "px", Cs.style.width = (ks.right - ks.left) * hs + "px", Cs.style.height = (ks.bottom - ks.top) * hs + "px", Cs.style.translate = `${((ss.to.dx-ss.from.dx)*ps.width+ts.x)*hs}px ${((ss.to.dy-ss.from.dy)*ps.height+ts.y)*hs}px`
              }
            })(ts)
          },
          onPointerUp: ss => {
            us(ss, !0)
          },
          onPointerCancel: ss => {
            us(ss, !1)
          }
        }
      }
    }
    var st = ts(11118);

    function Ct(ss, Cs) {
      return Object.keys(ss).filter((ss => ss !== Cs)).map((Cs => ss[Cs]))
    }

    function tt(ss) {
      return ss.map((ss => {
        let {
          id: Cs,
          box: ts
        } = ss;
        return `${Cs}:${ts.left},${ts.top},${ts.right},${ts.bottom}`
      })).join(";")
    }

    function kt(ss) {
      const Cs = [],
        ts = Cs => (0, ls.S)(Cs) && !ss.documentElement.classList.contains((0, sC.H)(Cs));
      for (const Os of ss.querySelectorAll(`[${cs.c}]`)) {
        if (Os.matches(".TouchInventoryKey.Hidden")) continue;
        const ss = ts(Os.getAttribute(cs.c)) ? Os.querySelector(".ScaleOnHover") : null,
          ks = (null !== ss && void 0 !== ss ? ss : Os).getBoundingClientRect();
        (ks.width > 0 || ks.height > 0) && Cs.push({
          id: Os.getAttribute(cs.c),
          box: (0, es.j)(ks)
        })
      }
      const ks = ss => (0, es.P)(Cs.filter((Cs => {
          let {
            id: ts
          } = Cs;
          return ss(ts)
        })).map((ss => {
          let {
            box: Cs
          } = ss;
          return Cs
        }))),
        os = {};
      for (const Os of new Set(Cs.map((ss => ss.id)))) os[Os] = ks((ss => ss === Os));
      for (const [Os, zs] of cs.n) {
        const ss = ks((ss => zs.has(ss)));
        ss && (os[Os] = ss)
      }
      const Es = ss.querySelector(".TouchInventoryKeys"),
        Ps = Es ? (0, es.j)(Es.getBoundingClientRect()) : null;
      return {
        boxes: os,
        pieces: Cs,
        pairHome: Ps
      }
    }

    function ot(ss, Cs, ts) {
      const ks = Cs.right - Cs.left,
        os = Cs.bottom - Cs.top;
      return yC(ss, "cluster", (Cs => {
        const Es = ts => {
            Cs(ts);
            const ks = [...ss.querySelectorAll(`[${cs.c}]:not(.HudPreviewGhost)`)].filter((ss => cs.b.has(ss.getAttribute(cs.c)))).map((ss => (0, es.j)(ss.getBoundingClientRect()))),
              os = (0, es.P)(ks);
            return os ? {
              w: os.right - os.left,
              h: os.bottom - os.top
            } : null
          },
          Ps = ss => !ss || ss.w <= ks && ss.h <= os,
          Os = Es(1),
          zs = Es(ls.h);
        if (!Os || Ps(zs)) return ls.h;
        const hs = (ss, Cs, ts) => Cs > ss ? 1 + (ts - ss) * (ls.h - 1) / (Cs - ss) : ls.h;
        let ps = Math.floor(Math.min(ls.h, hs(Os.w, zs.w, ks), hs(Os.h, zs.h, os)) / ts + 1e-6) * ts;
        for (; ps > 1 && !Ps(Es(ps));) ps = Math.round(100 * (ps - ts)) / 100;
        return Math.max(1, ps)
      }))
    }

    function Et(ss) {
      KC(document, ss, {
        keysAbove: !1
      });
      const Cs = parseFloat(getComputedStyle(ss.documentElement).getPropertyValue("--touch-hotbar-ends-spare")),
        ts = Number.isFinite(Cs) && Cs < 0;
      return KC(document, ss, {
        keysAbove: ts
      }), (0, st.b)(ss), ts
    }

    function Pt(ss) {
      const Cs = ss.querySelector(".TouchInventoryKey.ShopKey");
      return null !== Cs && "1" === getComputedStyle(Cs).getPropertyValue("--touch-shop-above").trim()
    }

    function Ot(ss, Cs) {
      let {
        layout: ts,
        orientation: ks,
        viewport: Es,
        replicaKey: Ps,
        joystickFixed: Os,
        busy: zs
      } = Cs;
      const [hs, ps] = (0, os.useState)(null), [xs, Ds] = (0, os.useState)({
        boxes: {},
        pieces: []
      }), [qs, fs] = (0, os.useState)({
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }), [Hs, Ts] = (0, os.useState)(!1), [Ms, ws] = (0, os.useState)(!1), [Xs, As] = (0, os.useState)(!1), Ss = (0, os.useCallback)((ss => {
        ws(ss), ss && As(!0)
      }), []), us = ts.hudLayouts[ks].hudSafe;
      (0, os.useLayoutEffect)((() => {
        const Cs = ss.current.contentDocument;
        Cs.open(), Cs.write("<!DOCTYPE html><html><head></head><body></body></html>"), Cs.close(), ps(Cs)
      }), [ss]);
      const ns = (0, os.useCallback)((() => {
          hs && ((0, ms.A)(hs), Ds(kt(hs)), fs(function(ss, Cs) {
            const ts = UC(ss),
              [ks, os, Es, Ps] = Cs ? (0, sC.D)(Cs, window.innerWidth, window.innerHeight, ts) : ts;
            return {
              top: ks,
              right: os,
              bottom: Es,
              left: Ps
            }
          }(hs, us)))
        }), [hs, us]),
        vs = (0, os.useCallback)((() => {
          hs && Ts(Et(hs))
        }), [hs]),
        ls = (0, os.useRef)((() => {}));
      return ls.current = () => {
        vs(), zs() || ns()
      }, (0, os.useLayoutEffect)((() => {
        if (hs) return cC(document, hs, (() => {
          ls.current()
        }), Ss)
      }), [hs, Ss]), (0, os.useLayoutEffect)(vs, [vs, Es]), (0, os.useLayoutEffect)((() => {
        hs && (KC(document, hs, {
          keysAbove: Hs
        }), LC(document, hs, ts, ks, Os), vs(), ns())
      }), [hs, ts, ks, Hs, Ps, Os, Es, ns, vs]), (0, os.useEffect)((() => {
        var ss;
        if (!hs) return;
        const Cs = new ResizeObserver((() => {
          zs() || ns()
        }));
        for (const ts of hs.querySelectorAll(`[${cs.c}]`)) Cs.observe(ts);
        return null === (ss = hs.fonts) || void 0 === ss || ss.ready.then(ns), () => {
          Cs.disconnect()
        }
      }), [hs, ns, zs, Ps]), {
        doc: hs,
        boxes: xs.boxes,
        pieces: xs.pieces,
        insets: qs,
        keysAbove: Hs,
        ready: Ms,
        settled: Xs
      }
    }
    const zt = ["Above", "Below", "Left", "Right"];

    function ht(ss, Cs, ts, ks, os) {
      const Es = ts[ss],
        Ps = (Es.left + Es.right) / 2,
        Os = (Es.top + Es.bottom) / 2,
        zs = (7.5 * Cs.length + 14) / ks,
        hs = 18 / ks,
        ps = {
          Above: {
            left: Ps - zs / 2,
            top: Es.top - hs,
            right: Ps + zs / 2,
            bottom: Es.top
          },
          Below: {
            left: Ps - zs / 2,
            top: Es.bottom,
            right: Ps + zs / 2,
            bottom: Es.bottom + hs
          },
          Left: {
            left: Es.left - zs,
            top: Os - hs / 2,
            right: Es.left,
            bottom: Os + hs / 2
          },
          Right: {
            left: Es.right,
            top: Os - hs / 2,
            right: Es.right + zs,
            bottom: Os + hs / 2
          }
        },
        xs = Ct(ts, ss),
        Ds = {
          left: 0,
          top: 0,
          right: os.width,
          bottom: os.height
        };
      return zt[(0, es.B)(zt.map((ss => ps[ss])), xs, {
        bounds: Ds
      })]
    }

    function pt() {
      const [ss, Cs] = (0, Ys.b)();
      return (0, os.useMemo)((() => ({
        width: ss,
        height: Cs
      })), [ss, Cs])
    }

    function xt(ss) {
      var Cs;
      const {
        layout: ts,
        orientation: Es,
        selected: Ps,
        onSelect: Os,
        onMove: hs,
        canMove: ps,
        actionButtons: xs,
        joystickFixed: Ds,
        presence: qs,
        keyNames: Hs,
        maxHeight: Ts,
        fill: Ms = !1,
        apiRef: ws
      } = ss, {
        t: Xs
      } = (0, ks.F)(), As = pt(), us = (null !== (Cs = (0, fs.i)("maxAuraLevel")) && void 0 !== Cs ? Cs : 0) > 0, ns = ts.hudLayouts[Es], vs = (0, os.useRef)(null), Vs = (0, os.useRef)(null), Gs = (0, os.useRef)(null), as = (0, os.useRef)(null), Fs = (0, os.useRef)(null), Bs = (0, os.useRef)(null), Ks = (0, ds.e)(vs).width, Rs = Ms ? 1 : Ks > 0 ? (0, es.J)(Ks, As.width, As.height, Ts) : 0, Ls = (0, os.useRef)((() => !1)), gs = (0, os.useCallback)((() => Ls.current()), []), Us = `${xs}:${Ds}:${us}`, {
        doc: ys,
        boxes: Ws,
        pieces: is,
        insets: rs,
        keysAbove: Zs,
        ready: Is,
        settled: Ys
      } = Ot(Gs, {
        layout: ts,
        orientation: Es,
        viewport: As,
        replicaKey: Us,
        joystickFixed: Ds,
        busy: gs
      }), CC = (0, os.useCallback)((ss => {
        ys && LC(document, ys, ss, Es, Ds)
      }), [ys, Es, Ds]), tC = (0, os.useCallback)((ss => {
        if (!ys || !Ys) return null;
        CC(ss);
        const Cs = Et(ys),
          ts = function(ss, Cs) {
            let {
              boxes: ts,
              pieces: ks,
              pairHome: os
            } = ss;
            const Es = ks.find((ss => cs.j.has(ss.id)));
            if (!Es || !os) return ts;
            const Ps = (0, es.c)(os),
              Os = Cs(Es.id),
              zs = ZC(Es.box) / Os / 2,
              hs = (Es.box.bottom - Es.box.top) / Os / 2;
            return {
              ...ts,
              inventory: {
                left: Ps.x - zs,
                top: Ps.y - hs,
                right: Ps.x + zs,
                bottom: Ps.y + hs
              }
            }
          }(kt(ys), (Cs => (0, ls.D)(ss, Es, Cs)[2]));
        return {
          boxes: ts,
          keysAbove: Cs,
          shopAlone: Pt(ys)
        }
      }), [ys, Ys, CC, Es]), kC = (0, os.useRef)(null), oC = (0, os.useRef)(null), EC = (0, os.useRef)(ts);
      EC.current = ts;
      const PC = (0, os.useCallback)((() => {
        null !== kC.current && (cancelAnimationFrame(kC.current), kC.current = null)
      }), []);
      (0, os.useEffect)((() => PC), [ts, PC]);
      const OC = (0, os.useRef)(-1 / 0),
        {
          lockable: zC
        } = ss,
        hC = (0, os.useCallback)((ss => {
          if (CC(ss), OC.current = performance.now(), !Ys || 0 === ts.hudLayouts[Es].hudLocked.length) return;
          const Cs = ts;
          PC(), kC.current = requestAnimationFrame((() => {
            var ts;
            if (kC.current = null, EC.current !== Cs) return;
            const ks = (null === (ts = oC.current) || void 0 === ts ? void 0 : ts.from) === Cs ? oC.current.measured : tC(Cs);
            ks && (oC.current = {
              from: Cs,
              measured: ks
            }), CC(ks ? JC(Cs, ss, Es, As, tC, {
              canKeep: zC,
              passes: 1,
              before: ks
            }) : ss)
          }))
        }), [CC, Ys, ts, Es, As, tC, zC, PC]),
        pC = jC({
          preview: (ss, Cs) => {
            Cs ? hC((0, ls.tb)(ts, Es, ss, Cs)) : (PC(), CC(ts))
          },
          stageRef: Vs,
          ringRef: as,
          centreLineRef: Fs,
          snapCentre: ts.hudSnapCentre,
          ready: Ys,
          measure: ss => {
            const Cs = ys && Is ? kt(ys).boxes[ss] : void 0;
            return Cs && (0, es.m)(Cs, As.width, As.height) ? Cs : null
          },
          k: Rs,
          viewport: As,
          boxes: Ws,
          pieces: is,
          selected: Ps,
          insets: rs,
          layout: ns,
          canMove: ps,
          onSelect: Os,
          onMove: (ss, Cs, ts) => {
            PC(), hs(ss, Cs, ts)
          }
        });
      (0, os.useLayoutEffect)((() => {
        Ls.current = pC.busy
      }), [pC.busy]);
      const xC = (0, os.useRef)([]),
        DC = (0, os.useRef)(ns.hudElements);
      (0, os.useEffect)((() => {
        for (const os of Object.keys(ns.hudElements)) {
          var ss, Cs, ts, ks;
          (null !== (ss = null === (Cs = ns.hudElements[os]) || void 0 === Cs ? void 0 : Cs[2]) && void 0 !== ss ? ss : 1) > (null !== (ts = null === (ks = DC.current[os]) || void 0 === ks ? void 0 : ks[2]) && void 0 !== ts ? ts : 1) && ps(os) && !(0, ms.w)(os, ns.hudElements[os]) && xC.current.push(...(0, cs.H)(os, Zs, ps))
        }
        DC.current = ns.hudElements
      }), [ns.hudElements, ps, Zs]), (0, os.useEffect)((() => {
        if (!Is) return;
        const ss = (0, es.L)(As.width, As.height, rs);
        for (const ts of (0, cs.E)(xC.current.splice(0), Ws, ss, ps)) {
          const ks = Ws[ts];
          if (!ks || pC.busy() || !(0, es.m)(ks, As.width, As.height)) continue;
          const os = (0, es.M)(ks, ss);
          if (0 !== os.x || 0 !== os.y) {
            var Cs;
            const [ss, ks] = null !== (Cs = ns.hudElements[ts]) && void 0 !== Cs ? Cs : [0, 0];
            hs(ts, ss + os.x / As.width, ks + os.y / As.height)
          }
        }
      }), [Ws, Is]), (0, os.useImperativeHandle)(ws, (() => ({
        setScale: (ss, Cs) => {
          hC((0, ls.tb)(ts, Es, ss, {
            scale: Cs
          }))
        },
        setKeyStyle: ss => {
          CC({
            ...ts,
            ...ss
          })
        },
        keepLocks: (ss, Cs) => (PC(), JC(ss, Cs, Es, As, tC, {
          canKeep: zC
        })),
        setSafe: ss => {
          const Cs = (0, sC.D)(ss, As.width, As.height, UC(null !== ys && void 0 !== ys ? ys : document));
          hC((0, ls.wb)(ts, Es, ss)), Bs.current && (Bs.current.style.inset = Cs.map((ss => ss * Rs + "px")).join(" "))
        }
      })), [CC, hC, tC, PC, zC, ys, ts, Es, As, Rs]);
      const qC = (0, ls.q)(ns.hudElements),
        fC = Ps ? Ws[Ps] : void 0,
        HC = Ps ? (0, cs.x)(Ps, xs, Xs, Hs) : "",
        TC = (0, vC.h)(As.width, As.height),
        MC = Ps ? (0, Ns.h)(Ps, is, ns, TC) : [],
        wC = new Set((0, ms.o)(ns.hudElements)),
        XC = (0, ms.L)(ns, (0, ms.H)(qs.rowIcons)).state,
        SC = MC.join(),
        nC = (0, os.useRef)(ss.onReady);
      nC.current = ss.onReady, (0, os.useEffect)((() => {
        var ss;
        null === (ss = nC.current) || void 0 === ss || ss.call(nC, Ys)
      }), [Ys]);
      const lC = (0, os.useRef)(ss.onMeasured);
      (0, os.useLayoutEffect)((() => {
        lC.current = ss.onMeasured
      }));
      const VC = (0, os.useRef)({
          layout: null,
          input: "",
          caps: {}
        }),
        GC = [tt(is), As.width, As.height, rs.top, rs.right, rs.bottom, rs.left, Is, Us].join("|");
      (0, os.useEffect)((() => {
        const ss = SC ? SC.split(",") : [],
          Cs = () => {
            var Cs;
            null === (Cs = lC.current) || void 0 === Cs || Cs.call(lC, Ws, ss, VC.current.caps)
          };
        let ts;
        const ks = () => {
          const ss = EC.current;
          if (!ys || ss === VC.current.layout && GC === VC.current.input) return !1;
          const os = OC.current + 250 - performance.now();
          return ss === VC.current.layout && (os > 0 || gs()) ? (ts = setTimeout((() => {
            ks() && Cs()
          }), Math.max(os, 62.5)), !1) : (VC.current = {
            layout: ss,
            input: GC,
            caps: {
              hotbar: WC(ys, uC),
              cluster: ot(ys, (0, es.L)(As.width, As.height, rs), uC)
            }
          }, !0)
        };
        return ks(), Cs(), () => {
          clearTimeout(ts)
        }
      }), [Ws, SC, ys, As, rs, GC, gs]);
      const aC = ss => ({
        left: ss.left * Rs,
        top: ss.top * Rs,
        width: (ss.right - ss.left) * Rs,
        height: (ss.bottom - ss.top) * Rs
      });
      return (0, Ss.jsx)("div", {
        ref: vs,
        className: zs()("HudPreviewBox", {
          Fill: Ms
        }),
        style: {
          height: As.height * Rs
        },
        children: (0, Ss.jsxs)("div", {
          ref: Vs,
          className: "HudPreviewStage",
          style: {
            width: As.width * Rs,
            height: As.height * Rs
          },
          children: [(0, Ss.jsx)("iframe", {
            ref: Gs,
            className: "HudPreviewFrame",
            title: Xs("hudLayout:preview"),
            "aria-hidden": !0,
            tabIndex: -1,
            style: {
              width: As.width,
              height: As.height,
              transform: `scale(${Rs})`
            }
          }), ys && (0, Qs.createPortal)((0, Ss.jsx)(AC, {
            presence: qs,
            portraitPhone: TC,
            hidden: qC,
            actionButtons: xs,
            joystickFixed: Ds,
            keysAbove: Zs,
            auraBar: us,
            trayState: XC,
            moved: wC
          }), ys.body), (0, Ss.jsxs)("div", {
            className: "HudPreviewOverlay",
            ...pC.handlers,
            children: [(0, Ss.jsx)("div", {
              ref: Bs,
              className: "HudPreviewSafeZone",
              style: {
                top: rs.top * Rs,
                right: rs.right * Rs,
                bottom: rs.bottom * Rs,
                left: rs.left * Rs
              }
            }), is.map(((ss, Cs) => {
              let {
                id: ts,
                box: ks
              } = ss;
              return (0, Ss.jsx)("div", {
                className: "HudPreviewHandle",
                style: aC((0, es.x)(ks, 40 / Rs))
              }, `${ts}:${Cs}`)
            })), ns.hudLocked.map((ss => {
              const Cs = Ws[ss];
              return Cs && (0, Ss.jsx)("span", {
                className: "HudPreviewLockBadge",
                style: {
                  left: Cs.right * Rs,
                  top: Cs.top * Rs
                },
                children: (0, Ss.jsx)(bs.c, {
                  name: "lock"
                })
              }, ss)
            })), (0, Ss.jsx)("div", {
              ref: Fs,
              className: "HudPreviewCentreLine",
              style: {
                left: As.width / 2 * Rs
              }
            }), Ps && fC && (0, Ss.jsx)("div", {
              ref: as,
              className: zs()("HudPreviewRing", {
                Fixed: !ps(Ps),
                Overlap: MC.length > 0
              }),
              style: aC(fC),
              children: (0, Ss.jsx)("span", {
                className: zs()("HudPreviewRingLabel", ht(Ps, HC, Ws, Rs, As)),
                children: HC
              })
            })]
          })]
        })
      })
    }
    var Dt = ts(11134);
    const qt = "hudFullScreen";

    function ft(ss) {
      let {
        onScale: Cs,
        onHidden: ts,
        onReset: Es,
        locked: Ps,
        lockable: Os,
        onLocked: zs,
        onClose: ps,
        ...xs
      } = ss;
      const {
        t: Ds
      } = (0, ks.F)(), qs = (0, os.useRef)(null);
      (0, Is.n)("popup", qs, ps),
      function(ss) {
        const Cs = (0, os.useRef)(ss);
        Cs.current = ss, (0, os.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [qt]: !0
          }, "");
          let ss = !1;
          const ts = () => {
            ss = !0, Cs.current()
          };
          return window.addEventListener("popstate", ts), () => {
            var Cs;
            window.removeEventListener("popstate", ts), !ss && null !== (Cs = window.history.state) && void 0 !== Cs && Cs[qt] && window.history.back()
          }
        }), [])
      }(ps), (0, os.useEffect)((() => {
        function ss(ss) {
          "Escape" === ss.key && (ss.stopPropagation(), ps())
        }
        return window.addEventListener("keydown", ss, !0), () => {
          window.removeEventListener("keydown", ss, !0)
        }
      }), [ps]);
      const {
        selected: fs
      } = xs, Hs = (0, os.useRef)(null), Ts = (0, os.useRef)(null), [Ms, ws] = (0, os.useState)(!1);
      (0, Dt.c)(Ts, !Ms);
      const [Xs, As] = (0, os.useState)(null), [us, ns] = (0, os.useState)([]), [vs, ls] = SC(), Vs = (0, os.useRef)(xs.selected);
      Vs.current = xs.selected;
      const Gs = (0, os.useRef)({}),
        as = (0, os.useCallback)((() => {
          const ss = Hs.current;
          ss && As(function(ss, Cs, ts) {
            var ks;
            const {
              innerWidth: os,
              innerHeight: Es
            } = window, Ps = ss.offsetWidth, Os = ss.offsetHeight, zs = Math.max(gC()[0], 6), hs = [];
            for (const Ds of [zs, .2 * Es, .5 * Es - Os / 2, .33 * Es])
              for (const ss of [.5, .3, .7]) hs.push({
                left: Math.max(0, Math.min(os - Ps - 6, Math.max(6, os * ss - Ps / 2))),
                top: Ds
              });
            const ps = hs.map((ss => ({
                left: ss.left - 6,
                top: ss.top - 6,
                right: ss.left + Ps + 6,
                bottom: ss.top + Os + 6
              }))),
              xs = Ct(Cs, ts);
            return hs[(0, es.B)(ps, xs, {
              avoid: ts && null !== (ks = Cs[ts]) && void 0 !== ks ? ks : null
            })]
          }(ss, Gs.current, Vs.current))
        }), []),
        Fs = (0, os.useCallback)(((ss, Cs, ts) => {
          ns(Cs), ls(ts), Gs.current = ss, as()
        }), [as, ls]);
      return (0, os.useLayoutEffect)(as, [xs.selected, as]), (0, Qs.createPortal)((0, Ss.jsxs)("div", {
        ref: qs,
        className: "HudFullScreenEditor",
        children: [(0, Ss.jsx)(xt, {
          ...xs,
          maxHeight: window.innerHeight,
          fill: !0,
          onMeasured: Fs,
          onReady: ws,
          lockable: Os
        }), (0, Ss.jsxs)("div", {
          ref: Hs,
          className: "HudFullScreenToolbar",
          style: null === Xs ? void 0 : {
            left: Xs.left,
            top: Xs.top,
            transform: "none"
          },
          children: [(0, Ss.jsx)("div", {
            ref: Ts,
            className: "HudFullScreenControls",
            children: (0, Ss.jsx)(nC, {
              selected: fs,
              layout: xs.layout.hudLayouts[xs.orientation],
              actionButtons: xs.actionButtons,
              keyNames: xs.keyNames,
              overlaps: us,
              scaleCaps: vs,
              onScale: Cs,
              onHidden: ts,
              onReset: Es,
              locked: Ps,
              lockable: Os,
              onLocked: zs,
              joystickFixed: xs.joystickFixed
            })
          }), (0, Ss.jsx)(hs.c, {
            className: "HudFullScreenDone",
            onClick: ps,
            padDefaultFocus: !0,
            children: Ds("hudLayout:done")
          })]
        })]
      }), document.body)
    }
    var Ht = ts(11143);
    const Tt = [{
      colour: ts(3901).b,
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

    function Mt(ss) {
      let {
        colour: Cs,
        previewApi: ts
      } = ss;
      const {
        t: Es
      } = (0, ks.F)(), [Ps, Os] = (0, os.useState)(null), zs = (0, os.useRef)(null), hs = (0, os.useRef)(), ps = (0, os.useRef)(!1), xs = (0, os.useCallback)((() => {
        clearTimeout(hs.current), null !== zs.current && ((0, ls.Y)(zs.current), zs.current = null)
      }), []);
      return (0, os.useEffect)((() => xs), [xs]), (0, Ss.jsx)(Ht.e, {
        label: Es("hudLayout:keyColour"),
        value: null !== Ps && void 0 !== Ps ? Ps : Cs,
        swatches: Tt.map((ss => ({
          colour: ss.colour,
          label: Es(`hudLayout:keyColour_${ss.name}`)
        }))),
        customLabel: Es("hudLayout:keyColourCustom"),
        onChange: ss => {
          var Cs;
          zs.current = ss, Os(ss), null === (Cs = ts.current) || void 0 === Cs || Cs.setKeyStyle({
            hudKeyColour: ss
          }), clearTimeout(hs.current), hs.current = setTimeout((() => {
            xs(), Os(null)
          }), 250), ps.current || (ps.current = !0, (0, ns.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: "colour"
          }))
        }
      })
    }
    const wt = ss => `${Math.round(100*ss)}%`;

    function Xt(ss) {
      let {
        info: Cs,
        tuple: ts,
        props: os
      } = ss;
      const {
        t: Es
      } = (0, ks.F)();
      return (0, Ss.jsx)(qs.j, {
        name: Es("hudLayout:size"),
        min: ls.l,
        max: ls.h,
        step: uC,
        initValue: ts[2],
        disabled: os.locked.has(Cs.id),
        selectableMax: os.scaleCaps[Cs.id],
        cappedNote: Es("hudLayout:sizeCapped"),
        format: wt,
        onChange: ss => {
          os.onScalePreview(Cs.id, ss)
        },
        onChangeComplete: ss => {
          os.onScale(Cs.id, ss)
        }
      })
    }

    function At(ss) {
      const {
        t: Cs
      } = (0, ks.F)(), {
        present: ts,
        elements: Es,
        selected: Ps,
        onSelect: Os,
        onHidden: hs,
        onReset: ps,
        note: xs,
        actionButtons: Ds,
        keyNames: qs,
        sizeBesidePreview: fs,
        locked: Hs,
        lockable: Ts,
        onLocked: Ms
      } = ss, {
        rowIconsOpen: ws,
        onRowIconsOpen: Xs
      } = ss, As = (0, os.useRef)(null), us = null !== Ps && (ws || !(0, ls.S)(Ps));
      return (0, os.useEffect)((() => {
        var ss;
        const Cs = Ps ? null === (ss = As.current) || void 0 === ss ? void 0 : ss.querySelector(`[data-hud-row="${Ps}"]`) : null;
        if (!Cs) return;
        const ts = Cs.closest(".SettingsMenuRight"),
          ks = performance.now();
        let os = null;
        const Es = () => {
            clearInterval(zs), null === ts || void 0 === ts || ts.removeEventListener("scroll", Os)
          },
          Os = () => {
            dC() || Es()
          },
          zs = setInterval((() => {
            const ss = performance.now();
            ss - ks > 1500 ? Es() : dC() ? os = null : null === os ? os = ss : ss - os >= 150 && (Es(), function(ss) {
              var Cs;
              const ts = ss.closest(".SettingsMenuRight"),
                ks = null === (Cs = ss.closest(".HudLayoutSettings")) || void 0 === Cs ? void 0 : Cs.querySelector(".HudLayoutPreviewBox");
              if (!ts || !ks) return;
              const os = ks.getBoundingClientRect().bottom + 8,
                Es = ts.getBoundingClientRect().bottom - 8,
                Ps = ss.getBoundingClientRect();
              Ps.top < os ? ts.scrollBy({
                top: Ps.top - os,
                behavior: "smooth"
              }) : Ps.bottom > Es && ts.scrollBy({
                top: Math.min(Ps.bottom - Es, Ps.top - os),
                behavior: "smooth"
              })
            }(Cs))
          }), 50);
        return null === ts || void 0 === ts || ts.addEventListener("scroll", Os, {
          passive: !0
        }), Es
      }), [Ps, us]), (0, Ss.jsx)("div", {
        ref: As,
        className: "SettingBoxGroup HudElementList",
        children: cs.h.filter((ss => ts.has(ss.id) && (ws || !(0, ls.S)(ss.id)))).map((ts => {
          const ks = (0, ls.H)(Es, ts.id),
            os = (0, ls.u)(Es, ts.id),
            As = ts.id === Ps,
            us = ts.scale && !fs,
            ns = xs(ts.id, As);
          return (0, Ss.jsxs)("div", {
            "data-hud-row": ts.id,
            className: zs()("SettingBox HudElementRow", {
              Open: As,
              Hidden: os,
              Child: void 0 !== ts.parent,
              Grandchild: (0, cs.r)(ts.id).length > 1
            }),
            children: [(0, Ss.jsxs)("div", {
              className: "HudElementRowHead",
              children: [(0, Ss.jsx)("button", {
                type: "button",
                className: "HudElementRowName",
                "aria-expanded": us ? As : void 0,
                onClick: () => {
                  Os(ts.id)
                },
                children: (0, Ss.jsxs)("span", {
                  className: "HudElementRowLabel",
                  children: [(0, cs.x)(ts.id, Ds, Cs, qs), ts.scale && 1 !== ks[2] && !(As && us) && (0, Ss.jsxs)(Ss.Fragment, {
                    children: [" ", (0, Ss.jsx)("span", {
                      className: "HudElementRowSize",
                      children: wt(ks[2])
                    })]
                  }), us && (0, Ss.jsxs)(Ss.Fragment, {
                    children: [" ", (0, Ss.jsx)("span", {
                      className: "HudElementRowChevron",
                      children: "\u25be"
                    })]
                  })]
                })
              }), (0, Ss.jsx)(gs, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: ts.id,
                actionButtons: Ds,
                keyNames: qs,
                locked: Hs.has(ts.id),
                lockable: Ts(ts.id),
                onLocked: Ms
              }), "menu" === ts.id && (0, Ss.jsx)(Us, {
                className: "HudElementRowIcon",
                open: ws,
                name: (0, cs.x)(ts.id, Ds, Cs, qs),
                onToggle: Xs
              }), "menu" !== ts.id && (0, Ss.jsx)(Rs, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: ts.id,
                elements: Es,
                actionButtons: Ds,
                keyNames: qs,
                onHidden: hs
              }), (0, Ss.jsx)(Ls, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                onlyWhenMoved: !0,
                locked: Hs.has(ts.id),
                id: ts.id,
                elements: Es,
                actionButtons: Ds,
                keyNames: qs,
                onReset: ps
              })]
            }), As && us && (0, Ss.jsx)(Xt, {
              info: ts,
              tuple: ks,
              props: ss
            }), ns && (0, Ss.jsx)("div", {
              className: "HudElementNote",
              children: ns
            })]
          }, ts.id)
        }))
      })
    }

    function St(ss) {
      let {
        preview: Cs,
        quick: ts,
        onFullScreen: Es,
        resting: Ps,
        onSidePanel: Os
      } = ss;
      const {
        t: zs
      } = (0, ks.F)(), ps = pt(), xs = (0, os.useRef)(null), {
        width: Ds
      } = (0, ds.e)(xs), qs = Math.floor(ps.width * Math.min(1, Cs.maxHeight / ps.height)), fs = Ds - qs - 12, Hs = fs >= 130, Ts = Ds > 0;
      (0, os.useEffect)((() => {
        Ts && Os(Hs)
      }), [Ts, Hs, Os]);
      const Ms = (0, es.J)(Hs ? qs : Ds, ps.width, ps.height, Cs.maxHeight),
        ws = Ps ? (0, Ss.jsx)("div", {
          className: "HudPreviewResting",
          style: {
            height: ps.height * Ms
          }
        }) : (0, Ss.jsx)(xt, {
          ...Cs
        }),
        Xs = ss => (0, Ss.jsxs)(hs.P, {
          className: "HudLayoutFullScreenButton",
          ariaLabel: zs("hudLayout:fullScreen"),
          analyticsClick: {
            id: "hud_layout.full_screen"
          },
          onClick: Es,
          children: [(0, Ss.jsx)(bs.c, {
            name: "expand"
          }), ss && (0, Ss.jsx)("span", {
            children: zs("hudLayout:fullScreen")
          })]
        });
      return (0, Ss.jsxs)("div", {
        ref: xs,
        className: "SettingBox HudLayoutPreviewBox",
        children: [Ds > 0 && Hs && (0, Ss.jsxs)("div", {
          className: "HudLayoutPreviewRow",
          children: [(0, Ss.jsx)("div", {
            style: {
              width: qs
            },
            children: ws
          }), (0, Ss.jsx)("div", {
            className: "HudLayoutSidePanel",
            children: (0, Ss.jsx)(nC, {
              selected: Cs.selected,
              ...ts,
              joystickFixed: Cs.joystickFixed,
              extra: Xs(!Cs.selected || fs >= 278)
            })
          })]
        }), Ds > 0 && !Hs && (0, Ss.jsxs)(Ss.Fragment, {
          children: [ws, (0, Ss.jsx)("div", {
            className: "HudLayoutCornerButton",
            children: Xs(!1)
          })]
        })]
      })
    }
    var ut = ts(5831),
      nt = ts(3886),
      vt = ts(3829);
    const lt = ss => {
      const Cs = sC.r * ("sides" === ss ? window.innerWidth : window.innerHeight);
      return Math.min(64, 2 * Math.floor(Cs / 2))
    };

    function Vt(ss, Cs, ts) {
      const [ks, os, Es, Ps] = ss;
      return "sides" === Cs ? [ks, ts, Es, ts] : [ts, os, ts, Ps]
    }
    const Gt = [null, null, null, null],
      Ft = ss => `${ss}px`;

    function Bt(ss) {
      let {
        safe: Cs,
        onPreview: ts,
        onCommit: Es
      } = ss;
      const {
        t: Ps
      } = (0, ks.F)(), Os = (0, sC.D)(null !== Cs && void 0 !== Cs ? Cs : Gt, window.innerWidth, window.innerHeight, UC(document).map(Math.round)), zs = (0, os.useRef)(null !== Cs && void 0 !== Cs ? Cs : Gt);
      zs.current = null !== Cs && void 0 !== Cs ? Cs : Gt;
      const ps = ss => {
        const Cs = Math.min(lt(ss), "sides" === ss ? Math.max(Os[1], Os[3]) : Math.max(Os[0], Os[2]));
        return (0, Ss.jsx)(qs.j, {
          name: Ps("sides" === ss ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
          min: 0,
          max: lt(ss),
          step: 2,
          initValue: Cs,
          format: Ft,
          onChange: Cs => {
            ts(Vt(zs.current, ss, Cs))
          },
          onChangeComplete: ks => {
            if (ks === Cs) return void ts(zs.current);
            const os = Vt(zs.current, ss, ks);
            zs.current = os, Es(os), (0, ns.reportAnalyticsClick)({
              id: "hud_layout.safe_zone",
              value: ss
            })
          }
        })
      };
      return (0, Ss.jsxs)("div", {
        className: "SettingBoxGroup HudSafeZone",
        children: [(0, Ss.jsxs)("div", {
          className: "SettingBox HudSafeZoneHeader",
          children: [(0, Ss.jsx)("div", {
            children: Ps("hudLayout:safeZone")
          }), (0, Ss.jsx)(hs.P, {
            active: null === Cs,
            pressed: null === Cs,
            onClick: () => {
              Es(null)
            },
            children: Ps("hudLayout:safeZoneAuto")
          })]
        }), ps("sides"), ps("ends")]
      })
    }
    const bt = {
      cluster: "hudLayout:clusterNote",
      inventory: "hudLayout:inventoryNote",
      menu: "hudLayout:menuNote",
      arrows: "hudLayout:arrowsNote",
      sprint: "hudLayout:sprintNote",
      effects: "hudLayout:effectsNote",
      zoom: "hudLayout:zoomNote",
      drop: "hudLayout:dropNote"
    };

    function ct() {
      const {
        t: ss
      } = (0, ks.F)(), Cs = (0, ls.pb)(), {
        clientEscMenuOptions: ts
      } = (0, ps.j)(["clientEscMenuOptions"]), Es = (0, Vs.k)(), Ps = Cs.hudLayouts[Es], [Os, zs] = (0, os.useState)(null), {
        rowIconsOpen: xs,
        onRowIconsOpen: Ds,
        select: fs
      } = function(ss, Cs) {
        const [ts, ks] = (0, os.useState)((() => ls.I.some((Cs => void 0 !== ss.hudElements[Cs] || ss.hudLocked.includes(Cs))))), Es = (0, os.useCallback)((ss => {
          Cs(ss), (0, ls.S)(ss) && ks(!0)
        }), [Cs]);
        return {
          rowIconsOpen: ts,
          onRowIconsOpen: ks,
          select: Es
        }
      }(Ps, zs), [Hs, Ts] = (0, os.useState)([]), [Ms, ws] = (0, os.useState)(null), [Xs, As] = SC(), us = (0, os.useCallback)(((ss, Cs, ts) => {
        Ts(Cs), As(ts);
        const ks = Object.keys(ss);
        ws((ss => (null === ss || void 0 === ss ? void 0 : ss.size) === ks.length && ks.every((Cs => ss.has(Cs))) ? ss : new Set(ks)))
      }), [As]), {
        gameState: vs
      } = (0, ps.j)(["gameState"]), Gs = (0, nt.j)(), Fs = (0, vt.p)(), [Bs] = (0, os.useState)((() => {
        var ss, Cs, ts, ks;
        return "inGame" === vs ? (0, kC.v)(document, Gs, {
          rightOfCamera: null !== (ss = null === (Cs = Fs.rightOfCamera) || void 0 === Cs ? void 0 : Cs.icon) && void 0 !== ss ? ss : null,
          leftEnd: null !== (ts = null === (ks = Fs.leftEnd) || void 0 === ks ? void 0 : ks.icon) && void 0 !== ts ? ts : null
        }) : kC.b
      })), bs = (0, os.useRef)(null), Ks = (0, os.useRef)(null), Rs = function(ss) {
        const [Cs, ts] = (0, os.useState)((() => .4 * window.innerHeight));
        return (0, os.useLayoutEffect)((() => {
          var Cs;
          const ks = null === (Cs = ss.current) || void 0 === Cs ? void 0 : Cs.closest(".SettingsMenuRight");
          if (!ks) return;
          const os = () => {
            const ss = ks.clientHeight < Kt ? .4 : .5;
            ts(Math.max(80, ks.clientHeight * ss - 24))
          };
          os();
          const Es = new ResizeObserver(os);
          return Es.observe(ks), () => {
            Es.disconnect()
          }
        }), [ss]), Cs
      }(Ks), Ls = (0, ut.n)(ts.joystickMode), gs = ts.touchActionButtons, Us = (0, os.useMemo)((() => (0, kC.r)(Bs, gs)), [Bs, gs]), ys = (0, os.useMemo)((() => new Set((0, kC.n)(Bs, gs).map((ss => kC.c[ss])))), [Bs, gs]);
      (0, os.useEffect)((() => {
        (0, ns.reportAnalyticsClick)({
          id: "hud_layout.open"
        })
      }), []);
      const [Ws, is] = (0, os.useState)(!1), [Qs, Is] = (0, os.useState)(!1), Ys = (0, os.useRef)(null);
      (0, Dt.c)(Ys, !Qs);
      const [ds, es] = (0, os.useState)(!1), Ns = (0, os.useCallback)((() => {
        es(!1)
      }), []), sC = (0, os.useMemo)((() => new Set(Ps.hudLocked)), [Ps.hudLocked]), CC = ss => {
        var Cs, ts;
        const ks = (0, ls.p)(),
          os = ss(ks);
        (0, ls.hb)(null !== (Cs = null === (ts = bs.current) || void 0 === ts ? void 0 : ts.keepLocks(ks, os)) && void 0 !== Cs ? Cs : os)
      }, tC = (ss, Cs) => {
        CC((ts => (0, ls.tb)(ts, Es, ss, Cs)))
      }, oC = (ss, Cs, ts) => {
        tC(ss, {
          dx: Cs,
          dy: ts
        }), (0, ns.reportAnalyticsClick)({
          id: "hud_layout.edit",
          value: `move:${ss}`
        })
      }, EC = (ss, Cs) => {
        CC((ts => (0, ls.vb)(ts, Es, ss, Cs)))
      }, PC = ss => {
        const Cs = cs.f[ss];
        return (Cs.move || Cs.scale) && ("joystick" !== ss || Ls) && !(0, ms.w)(ss, Ps.hudElements[ss])
      }, OC = ss => cs.f[ss].move && ("joystick" !== ss || Ls) && !sC.has(ss), zC = new Set(cs.h.map((ss => ss.id)).filter((ss => {
        const Cs = (0, ls.S)(ss) && !Bs.rowIcons.includes(ss) || ls.y[ss].hiddenByDefault && !(0, kC.m)(Bs, ss);
        return null === Ms || Ms.has(ss) || (0, ls.u)(Ps.hudElements, ss) && !Cs
      }))), hC = {
        present: zC,
        actionButtons: gs,
        keyNames: Us,
        scaleCaps: Xs,
        sizeBesidePreview: Ws,
        elements: Ps.hudElements,
        selected: Os,
        onSelect: fs,
        rowIconsOpen: xs,
        onRowIconsOpen: Ds,
        onScalePreview: (ss, Cs) => {
          var ts;
          null === (ts = bs.current) || void 0 === ts || ts.setScale(ss, Cs)
        },
        onScale: (ss, Cs) => {
          tC(ss, {
            scale: Cs
          }), (0, ns.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `size:${ss}`
          })
        },
        onHidden: (ss, Cs) => {
          tC(ss, {
            hidden: Cs
          }), (0, ns.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `${Cs?"hide":"show"}:${ss}`
          })
        },
        onReset: ss => {
          tC(ss, ls.c)
        },
        locked: sC,
        lockable: PC,
        onLocked: EC,
        note: (Cs, ts) => {
          const ks = ts && Hs.length > 0 ? ss("hudLayout:overlapsNote", {
            names: (0, cs.t)(Hs, gs, ss, Us)
          }) : null;
          if (ts && rs(Cs, Ls)) return (0, Ss.jsxs)(Ss.Fragment, {
            children: [ks && (0, Ss.jsx)("span", {
              children: ks
            }), (0, Ss.jsx)("span", {
              children: ss("hudLayout:floatingJoystickNote")
            }), !Ws && (0, Ss.jsx)(Zs, {})]
          });
          if (ks) return ks;
          const os = ts && sC.has(Cs) ? ss("hudLayout:lockedNote") : null,
            Es = ts && ys.has(Cs) ? ss("hudLayout:contextSlotNote") : null;
          if (os || Es) return (0, Ss.jsxs)(Ss.Fragment, {
            children: [os && (0, Ss.jsx)("span", {
              children: os
            }), Es && (0, Ss.jsx)("span", {
              children: Es
            })]
          });
          if (ts && (0, ms.w)(Cs, Ps.hudElements[Cs]) && OC(Cs)) return ss("hudLayout:rowIconNote");
          const Os = bt[Cs];
          return ts && Os ? ss(Os) : (0, cs.A)(Cs) && (0, ls.u)(Ps.hudElements, Cs) ? ss("hudLayout:inventoryHiddenNote", {
            name: (0, cs.x)(Cs, gs, ss, Us)
          }) : null
        }
      };
      return (0, Ss.jsxs)("div", {
        ref: Ks,
        className: "HudLayoutSettings",
        children: [(0, Ss.jsxs)("div", {
          ref: Ys,
          className: "HudLayoutBody",
          children: [(0, Ss.jsx)("div", {
            className: "HudLayoutOrientation",
            children: ss("landscape" === Es ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
          }), (0, Ss.jsx)(St, {
            preview: {
              layout: Cs,
              orientation: Es,
              selected: Os,
              onSelect: fs,
              onMove: oC,
              canMove: OC,
              actionButtons: gs,
              joystickFixed: Ls,
              presence: Bs,
              keyNames: Us,
              maxHeight: Rs,
              apiRef: bs,
              onMeasured: us,
              onReady: Is,
              lockable: PC
            },
            quick: {
              layout: Ps,
              actionButtons: gs,
              keyNames: Us,
              scaleCaps: Xs,
              overlaps: Hs,
              onScale: hC.onScale,
              onHidden: hC.onHidden,
              onReset: hC.onReset,
              locked: sC,
              lockable: PC,
              onLocked: EC
            },
            onFullScreen: () => {
              es(!0)
            },
            resting: ds,
            onSidePanel: is
          }), ds && (0, Ss.jsx)(ft, {
            layout: Cs,
            orientation: Es,
            selected: Os,
            onSelect: fs,
            onMove: oC,
            canMove: OC,
            actionButtons: gs,
            joystickFixed: Ls,
            presence: Bs,
            keyNames: Us,
            onScale: hC.onScale,
            onHidden: hC.onHidden,
            onReset: hC.onReset,
            locked: sC,
            lockable: PC,
            onLocked: EC,
            apiRef: bs,
            onClose: Ns
          }), (0, Ss.jsx)(Bt, {
            safe: Ps.hudSafe,
            onCommit: ss => {
              CC((Cs => (0, ls.wb)(Cs, Es, ss)))
            },
            onPreview: ss => {
              var Cs;
              null === (Cs = bs.current) || void 0 === Cs || Cs.setSafe(ss)
            }
          }), (0, Ss.jsx)(qs.d, {
            label: ss("hudLayout:snapCentre"),
            checked: Cs.hudSnapCentre,
            onClick: ss => {
              (0, ls.db)(ss)
            },
            circleInfoText: ss("hudLayout:snapCentreInfo")
          }), (0, Ss.jsx)(At, {
            ...hC
          }), (0, Ss.jsx)(qs.f, {
            label: ss("hudLayout:shape"),
            options: ls.J.map((Cs => ({
              value: Cs,
              label: ss(`hudLayout:shape_${Cs}`)
            }))),
            value: Cs.hudShape,
            onChange: ss => {
              CC((Cs => ({
                ...Cs,
                hudShape: ss
              }))), (0, ns.reportAnalyticsClick)({
                id: "hud_layout.shape",
                value: ss
              })
            }
          }), (0, Ss.jsx)(qs.j, {
            name: ss("hudLayout:opacity"),
            min: ls.f,
            max: 1,
            step: .05,
            initValue: Cs.hudKeyOpacity,
            format: ss => `${Math.round(100*ss)}%`,
            circleInfoText: ss("hudLayout:opacityInfo"),
            onChange: ss => {
              var Cs;
              null === (Cs = bs.current) || void 0 === Cs || Cs.setKeyStyle({
                hudKeyOpacity: ss
              })
            },
            onChangeComplete: ss => {
              (0, ls.ab)(ss), (0, ns.reportAnalyticsClick)({
                id: "hud_layout.edit",
                value: "opacity"
              })
            }
          }), (0, Ss.jsx)(Mt, {
            colour: Cs.hudKeyColour,
            previewApi: bs
          })]
        }), (0, Ss.jsx)(hs.H, {
          className: "HudLayoutResetAll",
          analyticsClick: {
            id: "hud_layout.reset_all"
          },
          onClick: () => {
            !async function() {
              const ss = as.NotificationProvider.showPromptPopup({
                title: "hudLayout:resetAllTitle",
                subtitle: "hudLayout:resetAllSubtitle",
                confirmText: "hudLayout:resetAllConfirm",
                cancelText: "general:cancel",
                destructive: !0
              });
              !0 === await ss.getResult() && (0, ls.U)()
            }()
          },
          children: ss("hudLayout:resetAll")
        })]
      })
    }
    const Kt = 350;
    const Rt = [function() {
      const {
        t: ss
      } = (0, ks.F)(), [Cs, ts] = (0, os.useState)(!1), Es = (0, os.useRef)(null);
      return (0, os.useEffect)((() => {
        var ss;
        Cs && (null === (ss = Es.current) || void 0 === ss || ss.scrollIntoView({
          block: "start",
          behavior: "smooth"
        }))
      }), [Cs]), (0, Ss.jsxs)("div", {
        className: "HudLayoutSection",
        children: [(0, Ss.jsx)(Fs.d, {
          ref: Es,
          icon: "arrows-up-down-left-right",
          title: ss("hudLayout:title"),
          sub: ss("hudLayout:entrySub"),
          expanded: Cs,
          onClick: () => {
            ts(!Cs)
          }
        }), Cs && (0, Ss.jsx)(ct, {})]
      })
    }, function() {
      const {
        t: ss
      } = (0, ks.F)(), {
        gameState: Cs
      } = (0, ps.j)(["gameState"]), ts = (0, vs.l)((0, fs.i)("runningSpeed"), (0, fs.i)("walkingSpeed")), os = !(0, ls.u)((0, Vs.g)().hudElements, "sprint");
      return "inGame" !== Cs || ts ? (0, Ss.jsx)(qs.d, {
        label: ss("touchSettings:sprintKey"),
        checked: os,
        onClick: ss => {
          (0, ls.V)("sprint", !ss), (0, ns.reportAnalyticsClick)({
            id: "touch_settings.sprint_key",
            value: ss ? "show" : "hide"
          })
        },
        circleInfoText: ss("touchSettings:sprintKeyInfo")
      }) : null
    }, function() {
      const {
        t: ss
      } = (0, ks.F)(), {
        joystickMode: Cs,
        touchSpeedCurve: ts,
        autorun: os,
        jumpLock: Es,
        touchEdgeGuard: Ps
      } = (0, ps.j)(["clientEscMenuOptions"]).clientEscMenuOptions;
      return (0, Ss.jsxs)(Ss.Fragment, {
        children: [(0, Ss.jsx)(qs.f, {
          label: ss("settingsMenu:joystick"),
          options: As.Eb.map((Cs => ({
            value: Cs,
            label: ss(us[Cs])
          }))),
          value: Cs,
          onChange: ss => {
            ps.c.setClientEscMenuOptions({
              joystickMode: ss
            })
          },
          circleInfoText: ss("settingsMenu:joystickInfo")
        }), (0, Ss.jsx)(qs.d, {
          label: ss("settingsMenu:preciseWalking"),
          checked: ts,
          onClick: ss => {
            ps.c.setClientEscMenuOptions({
              touchSpeedCurve: ss
            })
          },
          circleInfoText: ss("settingsMenu:preciseWalkingInfo")
        }), (0, Ss.jsx)(qs.d, {
          label: ss("settingsMenu:autoRun"),
          checked: os,
          onClick: ss => {
            ps.c.setClientEscMenuOptions({
              autorun: ss
            })
          },
          circleInfoText: ss("settingsMenu:autoRunInfo")
        }), (0, Ss.jsx)(qs.d, {
          label: ss("settingsMenu:jumpLock"),
          checked: Es,
          onClick: ss => {
            ps.c.setClientEscMenuOptions({
              jumpLock: ss
            })
          },
          circleInfoText: ss("settingsMenu:jumpLockInfo")
        }), (0, Ss.jsx)(qs.d, {
          label: ss("touchSettings:stopAtEdges"),
          checked: Ps,
          onClick: ss => {
            ps.c.setClientEscMenuOptions({
              touchEdgeGuard: ss
            })
          },
          circleInfoText: ss("touchSettings:stopAtEdgesInfo")
        })]
      })
    }, function() {
      return (0, Ss.jsx)(Xs.e, {})
    }, function() {
      const {
        t: ss
      } = (0, ks.F)(), {
        clientEscMenuOptions: Cs
      } = (0, ps.j)(["clientEscMenuOptions"]);
      return (0, Gs.c)() ? (0, Ss.jsx)(qs.d, {
        label: ss("settingsMenu:vibration"),
        checked: Cs.vibration,
        onClick: ss => {
          ps.c.setClientEscMenuOptions({
            vibration: ss
          })
        },
        circleInfoText: ss("settingsMenu:vibrationInfo")
      }) : null
    }];

    function Lt() {
      return (0, Ss.jsx)(Ss.Fragment, {
        children: Rt.map(((ss, Cs) => (0, Ss.jsx)(ss, {}, Cs)))
      })
    }
    var gt = ts(10974),
      Ut = ts(10967),
      yt = ts(2025);

    function Wt() {
      const {
        t: ss
      } = (0, ks.F)(), Cs = (0, gt.p)(), ts = Ut.f.filter((ss => void 0 !== Cs[ss])).length;
      return (0, Ss.jsx)("div", {
        className: "ControlsContainer QuickChatPhrasesSection",
        children: (0, Ss.jsxs)(Qt, {
          title: ss("quickChat:settingsTitle"),
          defaultOpen: !1,
          children: [Ut.f.map(((ss, ts) => (0, Ss.jsx)(it, {
            phraseKey: ss,
            number: ts + 1,
            custom: Cs[ss]
          }, ss))), ts > 1 && (0, Ss.jsx)(hs.H, {
            className: "QuickChatPhrasesResetAll",
            onClick: gt.h,
            children: ss("quickChat:resetAll")
          })]
        })
      })
    }

    function it(ss) {
      let {
        phraseKey: Cs,
        number: ts,
        custom: Es
      } = ss;
      const {
        t: Ps
      } = (0, ks.F)(), Os = Ps(Cs), zs = null !== Es && void 0 !== Es ? Es : Os, ps = (0, os.useRef)(null);
      return (0, os.useEffect)((() => {
        const ss = ps.current;
        return () => {
          var ts;
          ss && (null !== (ts = (0, gt.e)()[Cs]) && void 0 !== ts ? ts : Os) === zs && (0, gt.l)(Cs, ss.value, Os)
        }
      }), [Cs, Os, zs]), (0, Ss.jsxs)("div", {
        className: "ControlRow QuickChatPhraseRow",
        children: [(0, Ss.jsx)(yt.c, {
          domRef: ps,
          className: "QuickChatPhraseInput",
          defaultValue: zs,
          maxLength: tC.Bd,
          ariaLabel: Ps("quickChat:phraseNumber", {
            number: ts
          }),
          onEnter: () => {
            var ss;
            null === (ss = ps.current) || void 0 === ss || ss.blur()
          },
          onBlur: () => {
            var ss;
            const ts = ps.current;
            ts && ((0, gt.l)(Cs, ts.value, Os), ts.value = null !== (ss = (0, gt.e)()[Cs]) && void 0 !== ss ? ss : Os)
          }
        }, zs), (0, Ss.jsx)(hs.P, {
          className: "QuickChatPhraseReset",
          disabled: void 0 === Es,
          ariaLabel: Ps("quickChat:resetPhrase", {
            number: ts
          }),
          onClick: () => {
            (0, gt.j)(Cs)
          },
          children: (0, Ss.jsx)(bs.c, {
            name: "rotate-left"
          })
        })]
      })
    }
    var rt = ts(5749);

    function Zt() {
      const {
        t: ss
      } = (0, ks.F)(), {
        isTouchScreen: Cs,
        clientEscMenuOptions: ts,
        gameState: Ps
      } = (0, ps.j)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), Os = (0, fs.i)("ezBridging"), zs = (0, fs.i)("ezTowering"), Ts = "inGame" !== Ps || !0 === Os, Ms = (0, Hs.e)(), Xs = null !== Ms && ("inGame" !== Ps || !0 === zs), [, As] = (0, os.useReducer)((ss => ss + 1), 0), us = (0, ws.f)(), [ns, vs] = (0, os.useState)(rt.e);
      return (0, Ss.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [us && (0, Ss.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, Ss.jsx)("div", {
            children: ss("controller:settingsControlsNote")
          }), (0, Ss.jsx)(hs.P, {
            onClick: () => {
              ps.c.set({
                openSettingsCategory: "controller"
              })
            },
            children: ss("controller:settingsOpenController")
          })]
        }), (0, xs.isTouchscreen)() && !(0, xs.isMobile)() ? (0, Ss.jsx)(Ss.Fragment, {
          children: (0, Ss.jsx)(qs.d, {
            label: ss("settingsMenu:useTouchControls"),
            checked: ns,
            onClick: ss => {
              (0, rt.c)(ss), vs(ss)
            }
          })
        }) : null, Cs && (0, Ss.jsx)(Lt, {}), (Cs || us) && (0, Ss.jsx)(Wt, {}), Ts && (0, Ss.jsx)(qs.d, {
          label: ss("settingsMenu:ezBridging"),
          checked: ts.ezBridging,
          onClick: ss => {
            ps.c.setClientEscMenuOptions({
              ezBridging: ss
            })
          },
          circleInfoText: ss("settingsMenu:ezBridgingInfo")
        }), Xs && (0, Ss.jsx)(qs.d, {
          label: ss("settingsMenu:ezTowering"),
          checked: ts.ezTowering,
          onClick: ss => {
            ps.c.setClientEscMenuOptions({
              ezTowering: ss
            })
          },
          circleInfoText: ss("jump" === Ms ? "ezTowering:jumpInfo" : "settingsMenu:ezToweringInfo")
        }), (0, Ss.jsx)(qs.d, {
          label: ss("settingsMenu:crouchToggle"),
          checked: ts.crouchIsToggle,
          onClick: ss => {
            ps.c.setClientEscMenuOptions({
              crouchIsToggle: ss
            })
          },
          circleInfoText: ss("settingsMenu:crouchToggleInfo")
        }), (0, Ss.jsx)(qs.d, {
          label: ss("settingsMenu:hideUiToggle"),
          checked: ts.hideUiIsToggle,
          onClick: ss => {
            ps.c.setClientEscMenuOptions({
              hideUiIsToggle: ss
            })
          },
          circleInfoText: ss("settingsMenu:hideUiToggleInfo")
        }), "mouseOnly" !== (0, Ds.e)() && (0, Ss.jsx)(qs.j, {
          name: ss("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: ts.touchscreenSensitivity,
          onChange: ss => {
            ps.c.setClientEscMenuOptions({
              touchscreenSensitivity: ss
            })
          }
        }), !(0, xs.isMobile)() && (0, Ss.jsx)(qs.j, {
          name: ss("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: ts.mouseSensitivity,
          onChange: ss => {
            ps.c.setClientEscMenuOptions({
              mouseSensitivity: ss
            })
          }
        }), !(0, xs.isMobile)() && (0, Ss.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, Ss.jsx)("div", {
            className: "SliderText",
            children: ss("settingsMenu:keyBindings")
          }), Es.e.map((Cs => (0, Ss.jsx)(Qt, {
            title: ss(Cs.name.translationKey, Cs.name.params),
            defaultOpen: Es.i.has(Cs.id),
            children: Cs.actions.map((ss => (0, Ss.jsx)(Jt, {
              noaAction: ss,
              forceUpdate: As,
              clashesWith: Cs.clashesWith,
              showPadGlyph: us
            }, ss)))
          }, Cs.name.translationKey))), (0, Ss.jsx)(hs.H, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, Es.D)(), As()
            },
            children: ss("controls:resetBindings")
          })]
        })]
      })
    }

    function Qt(ss) {
      let {
        title: Cs,
        defaultOpen: ts,
        children: ks
      } = ss;
      const [Es, Ps] = (0, os.useState)(ts);
      return (0, Ss.jsxs)("div", {
        className: zs()("ControlsSection", {
          Collapsed: !Es
        }),
        children: [(0, Ss.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            Ps(!Es)
          },
          children: [(0, Ss.jsx)("div", {
            className: "ControlsSectionTitle",
            children: Cs
          }), (0, Ss.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), Es && (0, Ss.jsx)("div", {
          className: "ControlsSectionRows",
          children: ks
        })]
      })
    }

    function Jt(ss) {
      let {
        noaAction: Cs,
        forceUpdate: ts,
        clashesWith: Os,
        showPadGlyph: ps
      } = ss;
      const {
        t: xs
      } = (0, ks.F)(), Ds = (0, Ms.c)(Cs), [qs, fs] = (0, os.useState)(!1), [Hs, ws] = (0, os.useState)("controls:clickToEnterNewBinding"), [Xs, As] = (0, os.useState)(null), [us, ns] = (0, os.useState)(null), vs = (0, os.useRef)(null);
      (0, os.useEffect)((() => {
        qs && vs.current && vs.current.focus()
      }), [qs]);
      const ls = Es.p[Cs].filter((ss => Ps.f[ss]));
      let Vs = null;
      const Gs = [],
        as = Os.flatMap((ss => {
          var Cs, ts;
          return null !== (Cs = null === (ts = Es.e.find((Cs => Cs.id === ss))) || void 0 === ts ? void 0 : ts.actions) && void 0 !== Cs ? Cs : []
        }));
      for (const ks of as) {
        if (ks === Cs) continue;
        const ss = Es.p[ks];
        for (const Cs of ss) ls.includes(Cs) && Gs.push(xs(Es.s[ks].translationKey, Es.s[ks].params))
      }
      Gs.length > 0 && (Vs = xs("controls:sharedBindingsWarning") + " ", Vs += Gs.join(", "));
      const Fs = () => {
          fs(!1), As(null), ws("controls:clickToEnterNewBinding"), ns(null)
        },
        Bs = () => "BindingInput_" + Cs;
      return (0, Ss.jsxs)("div", {
        className: zs()("ControlRow", {
          WarningBorder: null !== Vs
        }),
        children: [(0, Ss.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, Ss.jsxs)("div", {
            className: "ControlName",
            children: [xs(Es.s[Cs].translationKey, Es.s[Cs].params), ps && Ds && (0, Ss.jsx)(Ts.e, {
              glyph: Ds,
              className: "ControlPadGlyph"
            })]
          }), (0, Ss.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, Ss.jsxs)("div", {
              className: "ControlBindingsList",
              children: [ls.map((ss => (0, Ss.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, Ss.jsx)("div", {
                  children: (0, Es.l)(ss)
                }), (0, Ss.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const ks = (0, Es.v)(Cs, ss);
                    ks.isError() ? ns(ks.asError().message) : ns(null), ts()
                  },
                  children: "\xd7"
                })]
              }, ss))), !qs && (0, Ss.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                onClick: () => {
                  fs(!0), ns(null)
                },
                children: (0, Ss.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), qs && (0, Ss.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, Ss.jsxs)("div", {
                className: "InputContainer",
                children: [(0, Ss.jsx)("div", {
                  className: "InputOverlay",
                  children: Xs ? (0, Es.l)(Xs) : (0, Ss.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: xs(Hs)
                  })
                }), (0, Ss.jsx)("input", {
                  ref: vs,
                  id: Bs(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: ss => {
                    if ("Escape" === ss.code) return Fs(), ss.preventDefault(), void ss.stopPropagation();
                    const Cs = ss.code;
                    Ps.c.includes(Cs) ? (ns(null), As(Cs)) : (ns("controls:keyIsReserved"), As(null)), ss.preventDefault(), ss.stopPropagation()
                  },
                  onMouseDown: ss => {
                    const Cs = "Mouse" + (ss.button + 1);
                    document.activeElement && document.activeElement.id === Bs() ? Ps.c.includes(Cs) ? (ns(null), As(Cs)) : (ns("controls:keyIsReserved"), As(null)) : ws("controls:enterNewBinding"), ss.stopPropagation()
                  },
                  onBlur: () => {
                    ws("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, Ss.jsx)(hs.c, {
                onPointerDown: ss => {
                  ss.preventDefault()
                },
                onClick: () => {
                  (0, Es.d)(Cs, Xs), ts(), Fs()
                },
                className: "ControlBindingAddButton",
                disabled: null === Xs,
                children: xs("general:add")
              }), (0, Ss.jsx)("div", {
                className: "ControlBindingAddCancel",
                onClick: () => {
                  Fs()
                },
                children: "\xd7"
              })]
            }), us && (0, Ss.jsx)("div", {
              className: "ControlBindingError",
              children: xs(us)
            })]
          })]
        }), Vs && (0, Ss.jsx)("div", {
          className: "ControlRowWarning",
          children: Vs
        })]
      })
    }
  },
  11095: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Ps
    });
    var ks = ts(49),
      os = ts(1679),
      Es = ts(1516);
    const Ps = (0, ks.forwardRef)((function(ss, Cs) {
      let {
        icon: ts,
        title: ks,
        sub: Ps,
        expanded: Os,
        onClick: zs
      } = ss;
      return (0, Es.jsxs)("button", {
        ref: Cs,
        type: "button",
        className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
        "aria-expanded": Os,
        onClick: zs,
        children: [(0, Es.jsx)(os.c, {
          name: ts,
          className: "FeaturedSettingsEntryIcon"
        }), (0, Es.jsxs)("span", {
          className: "FeaturedSettingsEntryText",
          children: [(0, Es.jsx)("span", {
            className: "FeaturedSettingsEntryTitle",
            children: ks
          }), (0, Es.jsx)("span", {
            className: "FeaturedSettingsEntrySub",
            children: Ps
          })]
        }), (0, Es.jsx)("span", {
          className: "FeaturedSettingsEntryChevron",
          children: "\u25be"
        })]
      })
    }))
  },
  11143: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ps
    });
    var ks = ts(1325),
      os = ts.n(ks),
      Es = ts(1516);

    function Ps(ss) {
      let {
        label: Cs,
        value: ts,
        swatches: ks,
        customLabel: Ps,
        onChange: Os
      } = ss;
      const zs = !ks.some((ss => ss.colour === ts));
      return (0, Es.jsxs)("div", {
        className: "SettingBox SettingsColourRow",
        children: [(0, Es.jsx)("div", {
          className: "SliderText",
          children: Cs
        }), (0, Es.jsxs)("div", {
          className: "SettingsSwatches",
          role: "radiogroup",
          "aria-label": Cs,
          children: [ks.map((ss => (0, Es.jsx)("button", {
            type: "button",
            role: "radio",
            "aria-checked": ss.colour === ts,
            "aria-label": ss.label,
            "data-pad-focusable": !0,
            className: os()("SettingsSwatch", {
              Selected: ss.colour === ts
            }),
            style: {
              background: ss.colour
            },
            onClick: () => {
              Os(ss.colour)
            }
          }, ss.colour))), (0, Es.jsx)("label", {
            className: os()("SettingsSwatch SettingsSwatchCustom", {
              Selected: zs
            }),
            style: zs ? {
              background: ts
            } : void 0,
            title: Ps,
            "data-pad-focusable": !0,
            children: (0, Es.jsx)("input", {
              type: "color",
              "aria-label": Ps,
              value: ts,
              onChange: ss => {
                Os(ss.target.value)
              }
            })
          })]
        })]
      })
    }
  },
  11134: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => os
    });
    var ks = ts(49);

    function os(ss, Cs) {
      (0, ks.useEffect)((() => {
        var ts;
        null === (ts = ss.current) || void 0 === ts || ts.toggleAttribute("inert", Cs)
      }), [ss, Cs])
    }
  },
  10861: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Ms,
      d: () => Ts,
      h: () => ps,
      i: () => ws,
      l: () => Xs,
      o: () => Ds
    });
    var ks = ts(2018),
      os = ts(2086);
    const Es = ss => ss >= 56320 && ss <= 57343,
      Ps = ss => ss >= 55296 && ss <= 56319,
      Os = (ss, Cs) => Cs >= 2 && Es(ss.charCodeAt(Cs - 1)) && Ps(ss.charCodeAt(Cs - 2)) ? Cs - 2 : Math.max(0, Cs - 1),
      zs = (ss, Cs) => {
        let ts;
        var ks, os;
        return ts = ss.start !== ss.end ? Cs < 0 ? ss.start : ss.end : Cs < 0 ? Os(ss.value, ss.start) : (ks = ss.value, (os = ss.start) + 1 < ks.length && Ps(ks.charCodeAt(os)) && Es(ks.charCodeAt(os + 1)) ? os + 2 : Math.min(ks.length, os + 1)), {
          value: ss.value,
          start: ts,
          end: ts
        }
      },
      hs = ["text", "search", "url", "email", "tel", "password", "number"],
      ps = ss => !(!(0, os.e)(ss) || ss.isContentEditable || ss.hasAttribute("data-pad-no-osk")) && (ss instanceof HTMLTextAreaElement || ss instanceof HTMLInputElement && hs.includes(ss.type)),
      xs = ss => null !== ss.selectionStart,
      Ds = ss => {
        var Cs, ts;
        const {
          value: ks
        } = ss;
        return {
          value: ks,
          start: null !== (Cs = ss.selectionStart) && void 0 !== Cs ? Cs : ks.length,
          end: null !== (ts = ss.selectionEnd) && void 0 !== ts ? ts : ks.length
        }
      },
      qs = (ss, Cs, ts) => {
        if (ss.readOnly) return;
        const os = ss instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(os, "value").set.call(ss, Cs.value), xs(ss) && ss.setSelectionRange(Cs.start, Cs.end), (0, ks.f)(ss, new InputEvent("input", {
          bubbles: !0,
          inputType: ts
        }))
      };
    let fs = !1;
    const Hs = (ss, Cs) => !!document.execCommand(ss, !1, Cs) || (fs || (fs = !0, console.warn(`execCommand("${ss}") failed; the on-screen keyboard is setting the value directly`)), !1),
      Ts = (ss, Cs) => {
        Hs("insertText", Cs) || qs(ss, function(ss, Cs) {
          let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
          const ks = ss.value.slice(0, ss.start),
            os = ss.value.slice(ss.end);
          let Es = ts < 0 ? Cs.length : Math.max(0, ts - ks.length - os.length);
          Es > 0 && Es < Cs.length && Ps(Cs.charCodeAt(Es - 1)) && Es--;
          const Os = Cs.slice(0, Es),
            zs = ks.length + Os.length;
          return {
            value: ks + Os + os,
            start: zs,
            end: zs
          }
        }(Ds(ss), Cs, ss.maxLength), "insertText")
      },
      Ms = ss => {
        Hs("delete") || qs(ss, (ss => {
          const Cs = ss.start === ss.end ? Os(ss.value, ss.start) : ss.start;
          return {
            value: ss.value.slice(0, Cs) + ss.value.slice(ss.end),
            start: Cs,
            end: Cs
          }
        })(Ds(ss)), "deleteContentBackward")
      },
      ws = (ss, Cs) => {
        if (!xs(ss)) return;
        const ts = zs(Ds(ss), Cs);
        ss.setSelectionRange(ts.start, ts.end)
      },
      Xs = ss => {
        xs(ss) && 0 === ss.selectionStart && 0 === ss.selectionEnd && ss.setSelectionRange(ss.value.length, ss.value.length)
      }
  },
  11031: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => zs
    });
    var ks = ts(12),
      os = ts(2701),
      Es = ts(1636),
      Ps = ts(1705),
      Os = ts(5625);
    const zs = async () => {
      if ((0, Ps.m)()) {
        if (!0 !== await Es.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            destructive: !0
          }).getResult() || "inGame" !== ks.c.get("gameState")) return
      }
      const ss = await (0, Os.c)();
      "stay" !== ss && "inGame" === ks.c.get("gameState") && ("save" === ss && (0, Os.k)(), (0, os.f)())
    }
  },
  11039: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => zs,
      h: () => Es,
      k: () => Ps,
      m: () => os,
      p: () => Os
    });
    var ks = ts(2389);
    const os = "controllerPadShopOpen",
      Es = ss => ks.t.includes(ss),
      Ps = ss => Object.values(ss).some((ss => !1 !== ss.canBuy && !ss.isRewardedAd)),
      Os = (ss, Cs, ts) => {
        var ks, os, Ps, Os;
        const zs = ss.filter((ss => !Es(ss))),
          hs = null !== Cs && ss.includes(Cs) ? Cs : null;
        return null !== hs && !Es(hs) && ts(hs) ? hs : null !== (ks = null !== (os = null !== (Ps = null !== (Os = zs.find(ts)) && void 0 !== Os ? Os : zs[0]) && void 0 !== Ps ? Ps : hs) && void 0 !== os ? os : ss[0]) && void 0 !== ks ? ks : null
      },
      zs = ss => ss.userInput || ss.isRewardedAd || "boolean" === typeof ss.isSelected ? null : JSON.stringify([ss.image, ss.cost, ss.currency, ss.amount, ss.customTitle, ss.buyButtonText, ss.description, ss.canBuy])
  },
  11072: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => hs,
      f: () => ps
    });
    var ks = ts(49),
      os = ts(1762),
      Es = ts(2344),
      Ps = ts(1717),
      Os = ts(1739),
      zs = ts(1516);
    const hs = () => {
        const ss = (0, Ps.n)();
        if ((0, ks.useEffect)((() => {
            (0, Ps.h)()
          }), []), !ss) return null;
        const {
          ControllerCategory: Cs
        } = ss;
        return (0, zs.jsx)(Os.b, {
          children: (0, zs.jsx)(Cs, {})
        })
      },
      ps = () => {
        var ss;
        const Cs = (0, Ps.n)(),
          [, ts] = (0, ks.useReducer)((ss => ss + 1), 0);
        return (0, os.e)(Es.d, ts), null !== (ss = null === Cs || void 0 === Cs ? void 0 : Cs.hasActivePad()) && void 0 !== ss && ss
      }
  },
  10850: (ss, Cs, ts) => {
    ts.d(Cs, {
      A: () => vs,
      E: () => hs,
      G: () => Vs,
      I: () => us,
      M: () => ns,
      N: () => Ts,
      R: () => zs,
      T: () => ps,
      d: () => Ms,
      f: () => ls,
      j: () => Ss,
      m: () => As,
      q: () => fs,
      t: () => Hs,
      v: () => Ds,
      x: () => qs
    });
    var ks = ts(14),
      os = ts(2018),
      Es = ts(10855),
      Ps = ts(10861),
      Os = ts(3755);
    const zs = ss => (0, Ps.h)(ss),
      hs = ss => {
        const Cs = ss.getBoundingClientRect();
        return {
          x: Cs.left + Cs.width / 2,
          y: Cs.top + Cs.height / 2
        }
      },
      ps = (ss, Cs, ts) => ({
        bubbles: !0,
        cancelable: !0,
        composed: !0,
        view: window,
        clientX: ss.x,
        clientY: ss.y,
        screenX: ss.x,
        screenY: ss.y,
        button: Cs,
        buttons: ts,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: !0
      }),
      xs = (ss, Cs) => {
        (0, os.f)(ss, Cs)
      },
      Ds = function(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const ks = 0 === ts ? 1 : 2;
        xs(ss, new PointerEvent("pointerdown", ps(Cs, ts, ks))), xs(ss, new MouseEvent("mousedown", ps(Cs, ts, ks)))
      },
      qs = function(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        xs(ss, new PointerEvent("pointerup", ps(Cs, ts, 0))), xs(ss, new MouseEvent("mouseup", ps(Cs, ts, 0)))
      },
      fs = function(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        Ds(ss, Cs, ts), qs(ss, Cs, ts), xs(ss, 0 === ts ? new MouseEvent("click", ps(Cs, 0, 0)) : new MouseEvent("contextmenu", ps(Cs, 2, 0)))
      },
      Hs = function(ss, Cs, ts) {
        let {
          leaveBelow: ks = null,
          enterBelow: os = null
        } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        if (ss !== Cs) {
          if (null !== ss && void 0 !== ss && ss.isConnected) {
            const os = {
              ...ps(ts, 0, 0),
              relatedTarget: Cs
            };
            xs(ss, new PointerEvent("pointerout", os)), xs(ss, new MouseEvent("mouseout", os));
            const Es = ss => !!Cs && ss.contains(Cs) || !!ks && ss.contains(ks);
            for (let Cs = ss; Cs && !Es(Cs); Cs = Cs.parentElement) xs(Cs, new PointerEvent("pointerleave", {
              ...os,
              bubbles: !1
            })), xs(Cs, new MouseEvent("mouseleave", {
              ...os,
              bubbles: !1
            }))
          }
          if (Cs) {
            const ks = {
              ...ps(ts, 0, 0),
              relatedTarget: ss
            };
            xs(Cs, new PointerEvent("pointerover", ks)), xs(Cs, new MouseEvent("mouseover", ks));
            const Es = [],
              Ps = Cs => !(null === ss || void 0 === ss || !ss.isConnected) && Cs.contains(ss) || !!os && Cs.contains(os);
            for (let ss = Cs; ss && !Ps(ss); ss = ss.parentElement) Es.push(ss);
            for (const ss of Es.reverse()) xs(ss, new PointerEvent("pointerenter", {
              ...ks,
              bubbles: !1
            })), xs(ss, new MouseEvent("mouseenter", {
              ...ks,
              bubbles: !1
            }));
            xs(Cs, new PointerEvent("pointermove", ps(ts, 0, 0))), xs(Cs, new MouseEvent("mousemove", ps(ts, 0, 0)))
          }
        } else Cs && (xs(Cs, new PointerEvent("pointermove", ps(ts, 0, 0))), xs(Cs, new MouseEvent("mousemove", ps(ts, 0, 0))))
      },
      Ts = ss => {
        ks.j.vx(Es.h, ss)
      },
      Ms = ss => {
        if (zs(ss)) return void Ts(ss);
        const Cs = ss.hasAttribute("data-pad-focusable") ? ss.querySelector("a[href]") : null,
          ts = null !== Cs && void 0 !== Cs ? Cs : ss;
        fs(ts, hs(ts))
      },
      ws = ".Dropdown-root.is-open",
      Xs = ss => {
        const Cs = ss.querySelector(".Dropdown-control");
        return Ms(Cs), Cs
      },
      As = ss => {
        var Cs;
        const ts = null !== (Cs = ss.closest(ws)) && void 0 !== Cs ? Cs : ss.querySelector(ws);
        return ts ? Xs(ts) : null
      },
      Ss = ss => {
        for (const Cs of document.querySelectorAll(ws)) Cs.contains(ss) || Xs(Cs)
      },
      us = ss => null !== ss.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
      ns = ss => {
        const Cs = ss ? document.elementFromPoint(ss.x, ss.y) : null;
        return !(null === Cs || void 0 === Cs || !Cs.closest("[data-pad-repeat]"))
      },
      vs = ss => {
        var Cs;
        return null !== (Cs = [...ss.querySelectorAll("[data-pad-back]")].find(Os.n)) && void 0 !== Cs ? Cs : null
      },
      ls = ss => {
        const Cs = vs(ss);
        return !!Cs && (Ms(Cs), !0)
      },
      Vs = ss => {
        var Cs, ts, ks, os;
        return null !== (Cs = null !== (ts = null !== (ks = ss.getAttribute("data-pad-key")) && void 0 !== ks ? ks : ss.getAttribute("href")) && void 0 !== ts ? ts : null === (os = ss.querySelector("a[href]")) || void 0 === os ? void 0 : os.getAttribute("href")) && void 0 !== Cs ? Cs : null
      }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);