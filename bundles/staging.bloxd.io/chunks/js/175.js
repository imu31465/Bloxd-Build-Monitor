export const id = 175;
export const ids = [175];
export const modules = {
  10262: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ls
    });
    var Ts = fs(20),
      ws = fs(1260),
      Ds = fs(6123),
      Ks = fs(1357);

    function ls(ss) {
      let {
        note: Qs
      } = ss;
      const {
        t: fs
      } = (0, ws.D)(), {
        clientEscMenuOptions: ls
      } = (0, Ts.o)(["clientEscMenuOptions"]);
      return (0, Ks.jsx)(Ds.c, {
        label: fs("touchSettings:actionButtons"),
        checked: ls.touchActionButtons,
        onClick: ss => {
          Ts.d.setClientEscMenuOptions({
            touchActionButtons: ss
          })
        },
        circleInfoText: fs("touchSettings:actionButtonsInfo"),
        note: Qs
      })
    }
  },
  10251: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => gf,
      e: () => Yf
    });
    var Ts = fs(1260),
      ws = fs(53),
      Ds = fs(2207),
      Ks = fs(2216),
      ls = fs(1165),
      Fs = fs.n(ls),
      vs = fs(1602),
      Us = fs(20),
      Hs = fs(101),
      as = fs(109),
      Bs = fs(6123),
      Os = fs(3519),
      As = fs(272),
      Ms = fs(2221),
      ys = fs(2226),
      es = fs(10257),
      ns = fs(10262),
      Ns = fs(340),
      cs = fs(1357);
    const Gs = {
      floating: "settingsMenu:joystickFloating",
      fixed_shown: "settingsMenu:joystickFixed",
      fixed_hidden: "settingsMenu:joystickHidden"
    };
    var Cs = fs(1636),
      ks = fs(10266),
      hs = fs(3574),
      Zs = fs(3644);
    var Ls = fs(10270);
    var ds = fs(1521),
      ts = fs(10276),
      rs = fs(1559),
      us = fs(1500),
      Is = fs(10284);

    function ps(ss) {
      let {
        className: Qs,
        keepPlace: fs
      } = ss;
      return fs ? (0, cs.jsx)("div", {
        className: Fs()(Qs, "Placeholder")
      }) : null
    }

    function xs(ss) {
      let {
        id: Qs,
        elements: fs,
        actionButtons: ws,
        keyNames: Ds,
        className: Ks,
        keepPlace: ls,
        onHidden: Fs
      } = ss;
      const {
        t: Us
      } = (0, Ts.D)();
      if (!Is.j[Qs].hide) return (0, cs.jsx)(ps, {
        className: Ks,
        keepPlace: ls
      });
      const Hs = (0, hs.r)(fs, Qs);
      return (0, cs.jsx)(vs.P, {
        className: Ks,
        ariaLabel: Us(Hs ? "hudLayout:showElement" : "hudLayout:hideElement", {
          name: (0, Is.z)(Qs, ws, Us, Ds)
        }),
        pressed: !Hs,
        onClick: () => {
          Fs(Qs, !Hs)
        },
        children: (0, cs.jsx)(us.e, {
          name: Hs ? "eye-slash" : "eye"
        })
      })
    }

    function qs(ss) {
      let {
        id: Qs,
        elements: fs,
        actionButtons: ws,
        keyNames: Ds,
        className: Ks,
        keepPlace: ls,
        onlyWhenMoved: Fs,
        locked: Us,
        onReset: Hs
      } = ss;
      const {
        t: as
      } = (0, Ts.D)(), Bs = Is.j[Qs], Os = (0, hs.I)(fs[Qs]);
      return !Bs.move && !Bs.scale || Fs && Os ? (0, cs.jsx)(ps, {
        className: Ks,
        keepPlace: ls
      }) : (0, cs.jsx)(vs.P, {
        className: Ks,
        disabled: Os || Us,
        ariaLabel: as("hudLayout:resetElement", {
          name: (0, Is.z)(Qs, ws, as, Ds)
        }),
        analyticsClick: {
          id: "hud_layout.reset_element",
          value: Qs
        },
        onClick: ss => {
          Fs && Es(ss.currentTarget), Hs(Qs)
        },
        children: (0, cs.jsx)(us.e, {
          name: "rotate-left"
        })
      })
    }

    function ms(ss) {
      let {
        id: Qs,
        actionButtons: fs,
        keyNames: ws,
        className: Ds,
        keepPlace: Ks,
        locked: ls,
        lockable: Fs,
        onLocked: Us
      } = ss;
      const {
        t: Hs
      } = (0, Ts.D)();
      return Fs || ls ? (0, cs.jsx)(vs.P, {
        className: Ds,
        ariaLabel: Hs(ls ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
          name: (0, Is.z)(Qs, fs, Hs, ws)
        }),
        pressed: ls,
        active: ls,
        analyticsClick: {
          id: "hud_layout.edit",
          value: `${ls?"unlock":"lock"}:${Qs}`
        },
        onClick: () => {
          Us(Qs, !ls)
        },
        children: (0, cs.jsx)(us.e, {
          name: ls ? "lock" : "lock-open"
        })
      }) : (0, cs.jsx)(ps, {
        className: Ds,
        keepPlace: Ks
      })
    }

    function is(ss) {
      let {
        className: Qs,
        open: fs,
        name: ws,
        onToggle: Ds
      } = ss;
      const {
        t: Ks
      } = (0, Ts.D)();
      return (0, cs.jsx)(vs.P, {
        className: Qs,
        ariaLabel: Ks(fs ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
          name: ws
        }),
        pressed: fs,
        analyticsClick: {
          id: "hud_layout.children",
          value: fs ? "close" : "open"
        },
        onClick: () => {
          Ds(!fs)
        },
        children: (0, cs.jsx)(us.e, {
          name: fs ? "angle-up" : "angle-down"
        })
      })
    }

    function Vs(ss, Qs) {
      var fs;
      ss.contains(document.activeElement) && Qs.focus({
        preventScroll: !0
      }), null === (fs = (0, rs.f)()) || void 0 === fs || fs.handOverPadFocus(ss, Qs)
    }

    function Es(ss) {
      const Qs = ss.closest("[data-hud-row]"),
        fs = null === Qs || void 0 === Qs ? void 0 : Qs.querySelector(".HudElementRowName");
      return !(!Qs || !fs) && (Vs(Qs, fs), !0)
    }
    const zs = "button:not(:disabled), [role=button]:not([aria-disabled='true'])";

    function Ys(ss, Qs) {
      return "joystick" === ss && !Qs
    }

    function gs() {
      const {
        t: ss
      } = (0, Ts.D)();
      return (0, cs.jsx)(vs.P, {
        className: "HudFixJoystickButton",
        analyticsClick: {
          id: "hud_layout.fix_joystick"
        },
        onClick: ss => {
          const Qs = ss.currentTarget;
          if (!Es(Qs)) {
            const ss = function(ss) {
              var Qs, fs;
              const Ts = [ss.previousElementSibling, ss.nextElementSibling].find((ss => ss instanceof HTMLElement && ss.matches(zs)));
              return null !== (Qs = null !== Ts && void 0 !== Ts ? Ts : null === (fs = ss.closest(".HudLayoutSidePanel, .HudFullScreenToolbar")) || void 0 === fs ? void 0 : fs.querySelector(`:is(${zs}):not(.HudFixJoystickButton)`)) && void 0 !== Qs ? Qs : null
            }(Qs);
            ss && Vs(Qs, ss)
          }
          Us.d.setClientEscMenuOptions({
            joystickMode: "fixed_shown"
          })
        },
        children: ss("hudLayout:fixJoystick")
      })
    }
    var bs = fs(73),
      Ws = fs(1345),
      Xs = fs(4531),
      Rs = fs(4012),
      Ps = fs(10292),
      os = fs(10298),
      Ss = fs(3632),
      sQ = fs(3648),
      QQ = fs(4600),
      fQ = fs(351),
      TQ = fs(10306);
    const wQ = ss => ({
      [Is.f]: ss
    });

    function DQ(ss) {
      let {
        id: Qs,
        slot: fs,
        icon: Ts,
        label: Ds,
        hidden: Ks,
        className: ls,
        face: vs
      } = ss;
      const Us = (0, ws.useRef)(null);
      return (0, ws.useLayoutEffect)((() => {
        vs && Us.current && (0, TQ.m)(Us.current, vs)
      }), [vs]), (0, cs.jsxs)("div", {
        className: Fs()("TouchKeyHit", `TouchSlot${fs}`, ls, {
          HudPreviewGhost: Ks.has(Qs)
        }),
        ...wQ(Qs),
        children: [vs && (0, cs.jsx)("div", {
          ref: Us,
          className: Fs()("TouchKey", {
            Labelled: vs.classList.contains("Labelled")
          })
        }), !vs && (0, cs.jsxs)("div", {
          className: Fs()("TouchKey", {
            Labelled: void 0 !== Ds
          }),
          children: [Ts && (0, cs.jsx)(us.e, {
            name: Ts
          }), void 0 !== Ds && (0, cs.jsx)("span", {
            className: "TouchKeyLabel",
            children: Ds
          })]
        })]
      })
    }

    function KQ(ss) {
      let {
        item: Qs,
        selected: fs
      } = ss;
      const Ts = (0, ws.useRef)(null);
      return (0, ws.useLayoutEffect)((() => {
        Ts.current && (0, TQ.m)(Ts.current, Qs)
      }), [Qs]), (0, cs.jsx)("div", {
        ref: Ts,
        className: Fs()("InvenItem", {
          Selected: fs
        })
      })
    }
    const lQ = {
        emotes: "face-smile",
        perspective: "video",
        scoreboard: "list",
        tasks: "bars",
        cosmetics: "shirt",
        invite: "user-plus",
        settings: "gear"
      },
      FQ = ss => void 0 === ss ? {} : {
        style: {
          "--parked": ss
        }
      };

    function vQ(ss) {
      let {
        id: Qs,
        hidden: fs,
        parked: Ts,
        unslotted: ws = !1
      } = ss;
      return (0, cs.jsx)("div", {
        className: Fs()("TopRightIcon", sQ.k[Qs], {
          HudPreviewGhost: fs.has(Qs),
          [Ss.d]: void 0 !== Ts,
          [Ss.g]: ws
        }),
        ...FQ(Ts),
        children: (0, cs.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          ...wQ(Qs),
          children: (0, cs.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, cs.jsx)(us.e, {
              name: lQ[Qs]
            })
          })
        })
      })
    }

    function UQ(ss) {
      let {
        portraitPhone: Qs,
        icons: fs,
        pinnedIcons: Ts,
        hidden: Ds,
        moved: Ks,
        trayState: ls
      } = ss;
      const vs = Qs ? (0, Ss.E)(fs) : [],
        Us = fs.filter((ss => "settings" === ss)),
        Hs = fs.filter((ss => "settings" !== ss && !vs.includes(ss))).reverse(),
        as = vs.length > 0 && "gone" === ls,
        Bs = [...Us, ...as ? ["tray"] : [], ...Hs].filter((ss => "tray" === ss || Ds.has(ss) && !Ks.has(ss))),
        Os = ss => {
          const Qs = Bs.indexOf(ss);
          return Qs < 0 ? void 0 : Qs
        },
        As = (ss, Qs) => (0, cs.jsx)(vQ, {
          id: ss,
          hidden: Ds,
          parked: Qs ? Os(ss) : void 0,
          unslotted: Qs && Ds.has(ss) && Ks.has(ss)
        }, ss);
      return (0, cs.jsxs)("div", {
        className: Fs()("TopRightIcons TouchInGame", {
          Column: Qs
        }),
        children: [Us.map((ss => As(ss, !0))), vs.length > 0 && (0, cs.jsxs)("div", {
          className: Fs()("TopRightIcon TopRightTrayToggle Open", {
            [Ss.d]: as
          }),
          ...FQ(Os("tray")),
          children: [(0, cs.jsx)("div", {
            className: Fs()("UiItemIcon SmallTextBold", {
              HudPreviewGhost: "filled" !== ls
            }),
            children: (0, cs.jsx)("div", {
              className: "ScaleOnHover",
              children: (0, cs.jsx)(us.e, {
                name: "ellipsis"
              })
            })
          }), (0, cs.jsx)("div", {
            className: "TopRightTray",
            children: vs.map((ss => As(ss, !1)))
          })]
        }), Hs.map((ss => (0, cs.jsxs)(ws.Fragment, {
          children: ["perspective" === ss && null !== Ts.rightOfCamera && (0, cs.jsx)(HQ, {
            icon: Ts.rightOfCamera
          }), As(ss, !0)]
        }, ss))), null !== Ts.leftEnd && (0, cs.jsx)(HQ, {
          icon: Ts.leftEnd
        })]
      })
    }

    function HQ(ss) {
      let {
        icon: Qs
      } = ss;
      return (0, cs.jsx)("div", {
        className: "TopRightIcon",
        children: (0, cs.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          children: (0, cs.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, cs.jsx)(us.e, {
              name: Qs
            })
          })
        })
      })
    }

    function aQ(ss) {
      let {
        next: Qs,
        hidden: fs
      } = ss;
      return (0, cs.jsx)("div", {
        className: Fs()("HotBarArrow", Qs ? "Next" : "Previous", {
          HudPreviewGhost: fs
        }),
        ...wQ("arrows"),
        children: (0, cs.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          children: (0, cs.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, cs.jsx)(us.e, {
              name: Qs ? "caret-right" : "caret-left"
            })
          })
        })
      })
    }

    function BQ() {
      return (0, cs.jsx)("div", {
        className: "SocialBarContainer",
        children: (0, cs.jsx)("div", {
          className: "SocialBarOuter",
          children: (0, cs.jsx)("div", {
            className: "SocialBar",
            children: (0, cs.jsx)("div", {
              className: "CondensedSocialBarInner",
              children: (0, cs.jsx)("div", {
                className: "CondensedSectionsContainer",
                children: (0, cs.jsxs)("div", {
                  className: "CondensedSections",
                  children: [(0, cs.jsxs)("div", {
                    className: "CondensedSection CondensedSectionFriendRequests",
                    children: [(0, cs.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, cs.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, cs.jsx)(us.e, {
                        name: "user-clock"
                      })
                    })]
                  }), (0, cs.jsx)("div", {
                    className: "SocialBarDividerContainer",
                    children: (0, cs.jsx)("div", {
                      className: "SocialBarDivider"
                    })
                  }), (0, cs.jsxs)("div", {
                    className: "CondensedSection CondensedSectionOnlineFriends",
                    children: [(0, cs.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, cs.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, cs.jsx)(us.e, {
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
    const OQ = [{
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

    function AQ(ss) {
      let {
        ghost: Qs
      } = ss;
      const {
        t: fs
      } = (0, Ts.D)();
      return (0, cs.jsx)("div", {
        className: Fs()("EffectInfosWrapper", {
          HudPreviewGhost: Qs
        }),
        ...wQ("effects"),
        children: OQ.map((ss => {
          let {
            icon: Qs,
            labelKey: Ts,
            level: ws,
            leftMs: Ds
          } = ss;
          return (0, cs.jsxs)("div", {
            className: "EffectInfo",
            children: [(0, cs.jsx)("span", {
              className: "EffectInfoIcon HudPreviewEffectIcon",
              children: (0, cs.jsx)(us.e, {
                name: Qs
              })
            }), (0, cs.jsxs)("div", {
              className: Fs()("EffectInfoRightSide", {
                Untimed: null === Ds
              }),
              children: [(0, cs.jsxs)("div", {
                className: "EffectInfoNameWrapper",
                children: [(0, cs.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: fs(Ts)
                }), ws > 1 && (0, cs.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: (0, fQ.U)(ws)
                })]
              }), null !== Ds && (0, cs.jsx)("div", {
                className: "EffectInfoDuration SmallTextLight",
                children: (0, fQ.lb)(Ds)
              })]
            })]
          }, Ts)
        }))
      })
    }
    const MQ = {
        J: "JumpKey",
        C: "CrouchKey"
      },
      yQ = {
        P: {
          icon: "crosshairs",
          labelKey: "touchKeys:scope"
        },
        X: {
          icon: "feather-pointed",
          labelKey: "touchKeys:fly"
        }
      },
      eQ = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      nQ = {
        0: "swords",
        1: "hammer",
        2: "cube",
        3: "cubes",
        5: "cookie"
      };

    function NQ(ss) {
      let {
        presence: Qs,
        portraitPhone: fs,
        hidden: ws,
        actionButtons: Ds,
        joystickFixed: Ks,
        keysAbove: ls,
        auraBar: vs,
        trayState: Us,
        moved: as
      } = ss;
      const {
        t: Bs
      } = (0, Ts.D)(), {
        faces: Os,
        items: As
      } = Qs, Ms = ss => ({
        HudPreviewGhost: (0, Is.K)(ss).some((ss => ws.has(ss)))
      });
      return (0, cs.jsxs)("div", {
        className: "InGameUi HudPreviewInGameUi",
        children: [(0, cs.jsx)("div", {
          className: "InGameHeaderContainer Touchscreen",
          children: (0, cs.jsxs)("div", {
            className: "InGameHeader",
            children: [(0, cs.jsx)("div", {
              className: "InGameHeaderLogo",
              children: "bloxd.io"
            }), (0, cs.jsx)("div", {
              className: "InGameHeaderSpacer"
            }), (0, cs.jsx)("div", {
              className: "InGameHeaderGameName",
              children: Bs("hudLayout:previewGameName")
            })]
          })
        }), (0, cs.jsx)("div", {
          className: "TopLeftElements",
          children: (0, cs.jsx)("div", {
            className: "InGameHeaderAndChat",
            children: (0, cs.jsxs)("div", {
              className: "Chat",
              children: [(0, cs.jsx)("div", {
                className: "ChatMessages HideScrollbar",
                children: [Bs("hudLayout:previewChatLine"), Bs("hudLayout:previewChatJoined", {
                  name: "Arthur"
                }), Bs("hudLayout:previewChatJoined", {
                  name: "Alex"
                })].map((ss => (0, cs.jsx)("div", {
                  className: "MessageWrapper",
                  children: (0, cs.jsx)("div", {
                    className: "TextFromServer",
                    children: (0, cs.jsx)("div", {
                      className: "IndividualText",
                      children: ss
                    })
                  })
                }, ss)))
              }), (0, cs.jsxs)("div", {
                className: "ChatIcons",
                children: [(0, cs.jsx)("button", {
                  type: "button",
                  tabIndex: -1,
                  className: Fs()("ChatIconWrapper SmallTextLight", Ms("chat")),
                  ...wQ("chat"),
                  children: (0, cs.jsx)(us.e, {
                    name: "comment-dots",
                    className: "ChatIcon"
                  })
                }), (0, cs.jsx)("div", {
                  className: "QuickChat",
                  children: (0, cs.jsx)("button", {
                    type: "button",
                    tabIndex: -1,
                    className: Fs()("QuickChatIconWrapper SmallTextLight", Ms("quickChat")),
                    ...wQ("quickChat"),
                    children: (0, cs.jsx)(us.e, {
                      name: "comment-smile",
                      className: "QuickChatIcon"
                    })
                  })
                })]
              })]
            })
          })
        }), (0, cs.jsx)("div", {
          className: "RightElements RightElementsTouchscreen",
          children: (0, cs.jsxs)("div", {
            className: "TopRightElements",
            children: [(0, cs.jsx)("div", {
              className: "TopRightElementsLeft",
              children: (0, cs.jsx)("div", {
                className: "TopRightIconsContainer",
                ...wQ("menu"),
                children: (0, cs.jsx)(UQ, {
                  portraitPhone: fs,
                  icons: Qs.rowIcons,
                  pinnedIcons: Qs.pinnedIcons,
                  hidden: ws,
                  trayState: Us,
                  moved: as
                })
              })
            }), Hs.featureFlags.useSocialFeatures && (0, cs.jsx)("div", {
              className: "TopRightElementsRight",
              children: (0, cs.jsx)(BQ, {})
            })]
          })
        }), (0, cs.jsx)("div", {
          className: "HudPreviewCrosshair"
        }), (0, cs.jsx)("div", {
          className: "TouchInteractHit HudPreviewInteract",
          children: (0, cs.jsxs)("div", {
            className: "TouchInteractKey",
            ...wQ("interact"),
            children: [(0, cs.jsx)("div", {
              className: "TouchInteractIcon",
              children: (0, cs.jsx)(us.e, {
                name: "hand-back-point-up"
              })
            }), (0, cs.jsx)("div", {
              children: Bs("hudLayout:previewInteract")
            })]
          })
        }), (0, cs.jsx)("div", {
          className: "BottomCentre",
          children: (0, cs.jsxs)("div", {
            className: "BottomElements",
            children: [(0, cs.jsx)("div", {
              className: "BottomLeftElements Touch",
              children: (0, cs.jsx)(AQ, {
                ghost: ws.has("effects")
              })
            }), (0, cs.jsxs)("div", {
              className: "BottomMiddleElements",
              children: [(0, cs.jsx)("div", {
                className: "BottomScreenStatBarList",
                ...wQ("hotbar"),
                children: (0, cs.jsx)("div", {
                  className: "BottomScreenStatBarWrapper",
                  children: (0, cs.jsxs)("div", {
                    className: "BottomScreenStatBarBackground",
                    children: [(0, cs.jsx)("div", {
                      className: "BottomScreenStatBar HealthBar",
                      style: {
                        transform: "scaleX(0.8)",
                        transformOrigin: "left center"
                      }
                    }), (0, cs.jsxs)("div", {
                      className: "BottomScreenStatBarText SmallTextBold",
                      children: [(0, cs.jsx)(us.e, {
                        name: "heart"
                      }), " 80/100"]
                    })]
                  })
                })
              }), vs && (0, cs.jsxs)("div", {
                className: "AuraBarWrapper",
                children: [(0, cs.jsxs)("div", {
                  className: "AuraBarLabel SmallTextBold",
                  children: [(0, cs.jsx)("img", {
                    className: "AuraBarLabelImage",
                    src: (0, QQ.h)("glint"),
                    alt: ""
                  }), (0, cs.jsx)("div", {
                    className: "AuraBarLabelText",
                    children: "0"
                  })]
                }), (0, cs.jsx)("div", {
                  className: "AuraBar",
                  children: (0, cs.jsx)("div", {
                    className: "AuraBarBackground",
                    style: {
                      width: "40%"
                    }
                  })
                })]
              }), (0, cs.jsx)("div", {
                className: "HotBarRow",
                children: (0, cs.jsx)("div", {
                  className: Fs()("HotBarContainer Touch", {
                    KeysAbove: ls
                  }),
                  children: (0, cs.jsxs)("div", {
                    className: "HotBar",
                    ...wQ("hotbar"),
                    children: [(0, cs.jsxs)("div", {
                      className: Fs()("TouchInventoryKeys", {
                        NoAuraBar: !vs
                      }),
                      children: [(0, cs.jsx)("div", {
                        className: Fs()("TouchInventoryKey ShopKey", Ms("shop"), {
                          Hidden: !Qs.shop
                        }),
                        ...wQ("shop"),
                        children: (0, cs.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, cs.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, cs.jsx)(us.e, {
                              name: "cart-shopping"
                            })
                          })
                        })
                      }), (0, cs.jsx)("div", {
                        className: Fs()("TouchInventoryKey BagKey", Ms("bag"), {
                          Hidden: !Qs.bag
                        }),
                        ...wQ("bag"),
                        children: (0, cs.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, cs.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, cs.jsx)(us.e, {
                              name: "backpack"
                            })
                          })
                        })
                      })]
                    }), (0, cs.jsx)(aQ, {
                      next: !1,
                      hidden: ws.has("arrows")
                    }), (0, cs.jsxs)("div", {
                      className: "HotBarGameItemsContainer",
                      children: [null !== As && As.map(((ss, Qs) => (0, cs.jsx)(KQ, {
                        item: ss,
                        selected: ss.classList.contains("Selected")
                      }, Qs))), null === As && eQ.map((ss => {
                        const Qs = nQ[ss];
                        return (0, cs.jsx)("div", {
                          className: Fs()("InvenItem", {
                            Selected: 0 === ss
                          }),
                          children: Qs && (0, cs.jsx)("div", {
                            className: "HudPreviewItem",
                            children: (0, cs.jsx)(us.e, {
                              name: Qs
                            })
                          })
                        }, ss)
                      }))]
                    }), (0, cs.jsx)(aQ, {
                      next: !0,
                      hidden: ws.has("arrows")
                    })]
                  })
                })
              })]
            }), (0, cs.jsx)("div", {
              className: "BottomRightElements",
              children: (0, cs.jsxs)("div", {
                className: "TouchComponentsButtons",
                children: [null !== Os && TQ.h.map((ss => {
                  const Qs = Os[ss];
                  return Qs && (0, cs.jsx)(DQ, {
                    id: TQ.e[ss],
                    slot: ss,
                    face: Qs,
                    className: MQ[ss],
                    hidden: ws
                  }, ss)
                })), (0, TQ.s)(Qs, Ds).map((ss => (0, cs.jsx)(DQ, {
                  id: TQ.e[ss],
                  slot: ss,
                  icon: yQ[ss].icon,
                  label: Bs(yQ[ss].labelKey),
                  className: "HudPreviewContextSlot",
                  hidden: ws
                }, ss))), null === Os && (0, cs.jsxs)(cs.Fragment, {
                  children: [(0, cs.jsx)(DQ, {
                    id: "jump",
                    slot: "J",
                    icon: "arrow-up-from-line",
                    className: "JumpKey",
                    hidden: ws
                  }), (0, cs.jsx)(DQ, {
                    id: "crouch",
                    slot: "C",
                    icon: "arrow-down-to-line",
                    className: "CrouchKey",
                    hidden: ws
                  }), Ds && (0, cs.jsxs)(cs.Fragment, {
                    children: [(0, cs.jsx)(DQ, {
                      id: "attack",
                      slot: "A",
                      icon: "swords",
                      hidden: ws
                    }), (0, cs.jsx)(DQ, {
                      id: "use",
                      slot: "U",
                      icon: "hand-back-point-up",
                      hidden: ws
                    })]
                  }), (0, TQ.l)(Ds).map((ss => (0, cs.jsx)(DQ, {
                    id: TQ.e[ss],
                    slot: ss,
                    icon: yQ[ss].icon,
                    label: Bs(yQ[ss].labelKey),
                    hidden: ws
                  }, ss))), (0, cs.jsx)(DQ, {
                    id: "game",
                    slot: "G",
                    icon: "bolt",
                    hidden: ws
                  }), (0, cs.jsx)(DQ, {
                    id: "zoom",
                    slot: "Z",
                    icon: "magnifying-glass-plus",
                    hidden: ws
                  }), (0, cs.jsx)(DQ, {
                    id: "drop",
                    slot: "D",
                    icon: "hand-holding-box",
                    hidden: ws
                  })]
                })]
              })
            })]
          })
        }), (0, cs.jsxs)("div", {
          className: "TouchMovementWrapper",
          children: [(0, cs.jsx)("div", {
            className: "JoystickZone HudPreviewJoystickZone",
            children: (0, cs.jsxs)("div", {
              className: Fs()("Joystick Resting HudPreviewJoystick", {
                Floating: !Ks
              }),
              ...wQ("joystick"),
              children: [(0, cs.jsx)("div", {
                className: "JoystickBase"
              }), (0, cs.jsx)("div", {
                className: "JoystickKnob"
              })]
            })
          }), Qs.sprint && (0, cs.jsx)("div", {
            className: Fs()("TouchSprintHit", Ms("sprint"), {
              AtHome: !Ks
            }),
            ...wQ("sprint"),
            children: (0, cs.jsx)("div", {
              className: "TouchKey TouchSprintKey Lit",
              children: (0, cs.jsx)(us.e, {
                name: "person-running"
              })
            })
          })]
        })]
      })
    }

    function cQ() {
      const [ss, Qs] = (0, ws.useState)({}), fs = (0, ws.useCallback)((ss => {
        Qs((Qs => [...new Set([...Object.keys(Qs), ...Object.keys(ss)])].every((fs => Qs[fs] === ss[fs])) ? Qs : ss))
      }), []);
      return [ss, fs]
    }
    const GQ = .05;

    function jQ(ss) {
      var Qs;
      let {
        selected: fs,
        layout: ws,
        actionButtons: Ds,
        keyNames: Ks,
        overlaps: ls,
        scaleCaps: Us,
        joystickFixed: Hs,
        onScale: as,
        onHidden: Bs,
        onReset: Os,
        locked: As,
        lockable: Ms,
        onLocked: ys,
        extra: es
      } = ss;
      const {
        t: ns
      } = (0, Ts.D)(), Ns = fs ? Is.j[fs] : null, Gs = null !== fs && As.has(fs), Cs = fs ? (0, hs.B)(ws.hudElements, fs)[2] : 1, ks = null !== (Qs = fs && Us[fs]) && void 0 !== Qs ? Qs : hs.g, Zs = ss => {
        fs && as(fs, Math.min(ks, Math.round(100 * (Cs + .1 * ss)) / 100))
      };
      return (0, cs.jsxs)(cs.Fragment, {
        children: [(0, cs.jsxs)("div", {
          className: Fs()("HudQuickName SmallTextBold", {
            Overlap: ls.length > 0
          }),
          children: [ls.length > 0 && (0, cs.jsx)(us.e, {
            name: "triangle-exclamation"
          }), Ns ? (0, Is.z)(Ns.id, Ds, ns, Ks) : ns("hudLayout:fullScreenHint"), ls.length > 0 && (0, cs.jsx)("span", {
            className: "HudQuickOverlap",
            children: ns("hudLayout:overlapsShort", {
              names: (0, Is.w)(ls, Ds, ns, Ks)
            })
          })]
        }), (null === Ns || void 0 === Ns ? void 0 : Ns.scale) && (0, cs.jsxs)("div", {
          className: "HudQuickSize",
          children: [(0, cs.jsx)(vs.P, {
            disabled: Gs || Cs <= hs.h,
            ariaLabel: ns("hudLayout:smaller"),
            onClick: () => {
              Zs(-1)
            },
            children: (0, cs.jsx)(us.e, {
              name: "minus"
            })
          }), (0, cs.jsx)("span", {
            className: "HudQuickSizeValue",
            children: `${Math.round(100*Cs)}%`
          }), (0, cs.jsx)(vs.P, {
            disabled: Gs || Cs >= ks,
            ariaLabel: ns("hudLayout:larger"),
            onClick: () => {
              Zs(1)
            },
            children: (0, cs.jsx)(us.e, {
              name: "plus"
            })
          })]
        }), (Ns || es) && (0, cs.jsxs)("div", {
          className: "HudQuickActions",
          children: [Ns && (0, cs.jsxs)(cs.Fragment, {
            children: [(0, cs.jsx)(ms, {
              id: Ns.id,
              actionButtons: Ds,
              keyNames: Ks,
              locked: Gs,
              lockable: Ms(Ns.id),
              onLocked: ys
            }), (0, cs.jsx)(xs, {
              id: Ns.id,
              elements: ws.hudElements,
              actionButtons: Ds,
              keyNames: Ks,
              onHidden: Bs
            }), (0, cs.jsx)(qs, {
              id: Ns.id,
              elements: ws.hudElements,
              actionButtons: Ds,
              keyNames: Ks,
              locked: Gs,
              onReset: Os
            }), Ys(Ns.id, Hs) && (0, cs.jsx)(gs, {})]
          }), es]
        })]
      })
    }
    var CQ = fs(1176),
      kQ = fs(5455);
    const hQ = "HudPreviewDoc",
      ZQ = {
        hotbar: "TouchHotbar",
        keysAbove: "TouchHotbarKeysAbove",
        hasShop: "TouchHotbarHasShop",
        hasBag: "TouchHotbarHasBag"
      },
      LQ = new Set([hQ, ...Object.values(ZQ)]),
      dQ = new Set(hs.v.map(sQ.x)),
      tQ = new Set(sQ.h),
      JQ = 'style, link[rel="stylesheet"]';

    function rQ(ss, Qs, fs, Ts) {
      const ws = new Map,
        Ds = new Set,
        Ks = new URL(ss.baseURI).origin,
        ls = Qs => {
          var fs;
          if ("LINK" !== Qs.nodeName) return !0;
          const Ts = null === (fs = Qs.getAttribute("href")) || void 0 === fs ? void 0 : fs.trim();
          if (!Ts) return !1;
          try {
            return new URL(Ts, ss.baseURI).origin === Ks
          } catch {
            return !1
          }
        };
      let Fs = null;
      const vs = () => {
          Fs !== (0 === Ds.size) && (Fs = 0 === Ds.size, null === Ts || void 0 === Ts || Ts(Fs))
        },
        Us = ss => {
          const Qs = ss.cloneNode(!0);
          if ("LINK" === Qs.tagName) {
            Ds.add(Qs);
            const ss = () => {
              Ds.delete(Qs), vs()
            };
            Qs.addEventListener("load", ss), Qs.addEventListener("error", ss), fs && Qs.addEventListener("load", fs)
          }
          return Qs
        },
        Hs = () => {
          const Ts = function(ss) {
              const Qs = [...ss.body.children].filter((ss => ss.matches(JQ)));
              return [...ss.head.querySelectorAll(JQ), ...Qs]
            }(ss).filter(ls),
            Ks = new Set(Ts);
          for (const [ss, Qs] of ws) Ks.has(ss) || (Qs.remove(), ws.delete(ss), Ds.delete(Qs));
          let Fs = null;
          for (let ss = Ts.length - 1; ss >= 0; ss--) {
            const Ds = Ts[ss];
            let Ks = ws.get(Ds);
            Ks ? "STYLE" === Ds.tagName && Ks.textContent !== Ds.textContent && (Ks.textContent = Ds.textContent, null === fs || void 0 === fs || fs()) : (Ks = Us(Ds), ws.set(Ds, Ks), Qs.head.insertBefore(Ks, Fs)), Fs = Ks
          }
          vs()
        };
      Hs();
      const as = new MutationObserver(Hs);
      return as.observe(ss.head, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), as.observe(ss.body, {
        childList: !0
      }), () => {
        as.disconnect()
      }
    }

    function uQ(ss, Qs, fs) {
      let {
        keysAbove: Ts
      } = fs;
      const ws = [...ss.documentElement.classList].filter((ss => !LQ.has(ss) && !tQ.has(ss))),
        Ds = [...Qs.documentElement.classList].filter((ss => tQ.has(ss))),
        Ks = [hQ, ZQ.hotbar, ZQ.hasShop, ZQ.hasBag];
      Ts && Ks.push(ZQ.keysAbove), Qs.documentElement.className = [...ws, ...Ks, ...Ds].join(" ")
    }
    const IQ = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"];

    function pQ(ss, Qs, fs, Ts, ws) {
      const Ds = (0, hs.y)(fs, Ts, "joystick"),
        Ks = (0, sQ.z)((0, sQ.K)(fs, Ts, ws), Ts),
        ls = Ks.classes.filter((ss => !dQ.has(ss))),
        Fs = Qs.documentElement,
        vs = fs.hudLayouts[Ts].hudSafe,
        Us = (0, sQ.C)(vs, window.innerWidth, window.innerHeight, xQ(), vs ? (0, sQ.O)(Qs) : 0);
      (0, sQ.R)({
        ...Ks,
        classes: ls
      }, {
        vars: Fs,
        safe: Fs,
        classes: Fs
      }), Fs.style.setProperty("--preview-joystick-shift-left", `${Us[3]}px`), Fs.style.setProperty("--preview-joystick-shift-bottom", `${Us[2]}px`), Fs.style.setProperty("--preview-joystick-scale", String(Ds[2])), (0, kQ.d)(Fs, Qs, fs, Ts);
      for (const Hs of IQ) Fs.style.setProperty(Hs, ss.documentElement.style.getPropertyValue(Hs) || "0px")
    }

    function xQ() {
      return (0, sQ.G)(Us.d.get("notchSize"), window.innerWidth, window.innerHeight)
    }

    function qQ(ss) {
      return (0, sQ.t)(xQ(), (0, sQ.O)(ss))
    }

    function mQ(ss, Qs, fs) {
      const Ts = ss.documentElement.style,
        ws = (0, sQ.D)(Qs),
        Ds = Ts.getPropertyValue(ws);
      try {
        return fs((ss => {
          Ts.setProperty(ws, String(ss))
        }))
      } finally {
        "" === Ds ? Ts.removeProperty(ws) : Ts.setProperty(ws, Ds)
      }
    }

    function iQ(ss, Qs) {
      const [fs, Ts] = mQ(ss, "hotbar", (Qs => {
        const fs = fs => {
          var Ts, ws;
          return Qs(fs), null !== (Ts = null === (ws = ss.querySelector(".HotBarGameItemsContainer")) || void 0 === ws ? void 0 : ws.getBoundingClientRect().width) && void 0 !== Ts ? Ts : 0
        };
        return [fs(1), fs(hs.g)]
      }));
      return fs <= 0 ? hs.g : Math.min(hs.g, Math.max(1, Math.floor(Ts / fs / Qs + 1e-6) * Qs))
    }
    const VQ = 3,
      EQ = .5,
      zQ = ss => ss.right - ss.left;
    const YQ = (ss, Qs) => Math.abs((0, Ps.b)(ss).x - (0, Ps.b)(Qs).x) + Math.abs((0, Ps.b)(ss).y - (0, Ps.b)(Qs).y) + Math.abs(zQ(ss) - zQ(Qs));

    function gQ(ss, Qs, fs, Ts, ws) {
      let {
        canKeep: Ds = () => !0,
        passes: Ks = VQ,
        before: ls
      } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
      const Fs = Qs.hudLayouts[fs].hudLocked.filter(Ds);
      if (0 === Fs.length) return Qs;
      const vs = [...Is.e].filter((Ts => !Fs.includes(Ts) && (0, hs.y)(ss, fs, Ts).join() === (0, hs.y)(Qs, fs, Ts).join())),
        Us = ss => {
          const Qs = (0, Ps.J)(vs.flatMap((Qs => ss[Qs] ? [ss[Qs]] : [])));
          return {
            ...ss,
            cluster: null !== Qs && void 0 !== Qs ? Qs : void 0
          }
        };
      let Hs = null;
      const as = ss => {
          Hs = ss;
          const Qs = ws(ss);
          return Qs && {
            ...Qs,
            boxes: Us(Qs.boxes)
          }
        },
        Bs = ls ? {
          ...ls,
          boxes: Us(ls.boxes)
        } : as(ss),
        Os = Bs && as(Qs);
      if (!Bs || !Os) return Qs;
      const As = Bs.boxes;
      let Ms = Os.boxes;
      const ys = Bs.keysAbove !== Os.keysAbove,
        es = ys || Boolean(Bs.shopAlone) !== Boolean(Os.shopAlone),
        ns = new Set(Fs.filter((ss => !(0, Is.C)(ss) || !("bag" === ss ? ys : es))));
      let Ns = Qs;
      for (let Cs = 0; Cs < Ks && ns.size > 0; Cs++) {
        var cs, Gs;
        const ss = new Map;
        for (const Qs of ns) {
          const ws = As[Qs],
            Ds = Ms[Qs],
            Ks = ws && Ds ? bQ(Qs, (0, hs.y)(Ns, fs, Qs), ws, Ds, Ts) : null;
          Ks ? ss.set(Qs, Ks) : ns.delete(Qs)
        }
        if (0 === ss.size) break;
        let ws = Ns;
        for (const [Qs, Ts] of ss) ws = (0, hs.jb)(ws, fs, Qs, Ts);
        const Ds = null === (cs = as(ws)) || void 0 === cs ? void 0 : cs.boxes;
        if (!Ds) return Qs;
        let Ks = Ns;
        for (const [Qs, Ts] of ss) {
          const ss = Ds[Qs];
          ss && YQ(As[Qs], ss) < YQ(As[Qs], Ms[Qs]) - EQ ? Ks = (0, hs.jb)(Ks, fs, Qs, Ts) : ns.delete(Qs)
        }
        if (Ks === Ns) break;
        const ls = [...ss.keys()].every((ss => ns.has(ss)));
        Ns = ls ? ws : Ks;
        const Fs = ls ? Ds : null === (Gs = as(Ns)) || void 0 === Gs ? void 0 : Gs.boxes;
        if (!Fs) return Qs;
        Ms = Fs
      }
      return Hs !== Ns && ws(Ns), Ns
    }

    function bQ(ss, Qs, fs, Ts, ws) {
      let [Ds, Ks, ls] = Qs;
      const Fs = hs.s[ss],
        vs = {};
      Fs.scale && zQ(Ts) > 0 && Math.abs(zQ(fs) - zQ(Ts)) > EQ && (vs.scale = Math.max(hs.h, Math.min(hs.g, ls * zQ(fs) / zQ(Ts))));
      const Us = (0, Ps.b)(fs).x - (0, Ps.b)(Ts).x,
        Hs = (0, Ps.b)(fs).y - (0, Ps.b)(Ts).y;
      return Fs.move && (Math.abs(Us) > EQ || Math.abs(Hs) > EQ) && (vs.dx = Ds + Us / ws.width, vs.dy = Ks + Hs / ws.height), void 0 === vs.scale && void 0 === vs.dx ? null : vs
    }
    let WQ = 0;

    function XQ() {
      return WQ > 0
    }
    const RQ = ss => 0 === ss.dx && 0 === ss.dy,
      PQ = .001,
      oQ = ss => Math.abs(ss.dx) >= 5e-4 || Math.abs(ss.dy) >= 5e-4 ? ss : {
        dx: ss.dx,
        dy: ss.dy < 0 ? -.001 : PQ
      };

    function SQ(ss) {
      let {
        preview: Qs,
        stageRef: fs,
        ringRef: Ts,
        centreLineRef: Ds,
        snapCentre: Ks,
        ready: ls,
        measure: Fs,
        k: vs,
        viewport: Us,
        boxes: Hs,
        pieces: as,
        selected: Bs,
        insets: Os,
        layout: As,
        canMove: Ms,
        onSelect: ys,
        onMove: es
      } = ss;
      const ns = (0, ws.useRef)(null),
        Ns = (0, ws.useCallback)((() => null !== ns.current), []),
        cs = (ss, Qs) => {
          if (!Qs) return null;
          const fs = (0, Ps.b)(ss.origin),
            Ts = (0, Ps.b)(Qs),
            ws = (ss.to.dx - ss.from.dx) * Us.width,
            Ds = (ss.to.dy - ss.from.dy) * Us.height,
            Ks = Qs.right - Qs.left,
            ls = Qs.bottom - Qs.top;
          return {
            skew: {
              x: Ts.x - fs.x - ws,
              y: Ts.y - fs.y - Ds
            },
            box: {
              left: fs.x - Ks / 2,
              top: fs.y - ls / 2,
              right: fs.x + Ks / 2,
              bottom: fs.y + ls / 2
            }
          }
        },
        Gs = (ss, fs) => {
          var ws;
          const Ks = ns.current;
          if (!Ks || Ks.pointerId !== ss.pointerId) return;
          ns.current = null, null === (ws = Ds.current) || void 0 === ws || ws.classList.remove("Shown", "Snapped");
          const ls = Ts.current;
          if (ls && null !== Ks.ringStyle && ls.setAttribute("style", Ks.ringStyle), fs && Ks.moved) {
            const ss = RQ(Ks.to) ? null : Fs(Ks.id),
              Qs = ss ? (0, Ps.G)(ss, (0, Ps.D)(Us.width, Us.height, Os)) : {
                x: 0,
                y: 0
              },
              fs = {
                dx: Ks.to.dx + Qs.x / Us.width,
                dy: Ks.to.dy + Qs.y / Us.height
              },
              Ts = RQ(Ks.to) ? fs : oQ(fs);
            es(Ks.id, Ts.dx, Ts.dy)
          } else Qs(Ks.id, null), fs && Ks.tapPick && ys(Ks.tapPick)
        };
      return {
        busy: Ns,
        handlers: {
          onPointerDown: ss => {
            var Qs;
            if (!ls || ns.current || !ss.target.closest(".HudPreviewHandle")) return;
            const Ts = fs.current.getBoundingClientRect(),
              ws = {
                x: (ss.clientX - Ts.left) / vs,
                y: (ss.clientY - Ts.top) / vs
              },
              Ds = (0, Ps.y)(ws, as, 40 / vs),
              Ks = null !== Bs ? Is.r.get(Bs) : void 0,
              Fs = void 0 !== Ks && null !== (0, Ps.y)(ws, as.filter((ss => {
                let {
                  id: Qs
                } = ss;
                return Ks.has(Qs)
              })), 40 / vs),
              Us = "menu" === Bs && void 0 !== Hs.menu && (0, Ps.d)(Hs.menu, ws) && ("menu" === Ds || null !== Ds && (0, Ss.w)(Ds, As.hudElements[Ds])),
              Os = Fs ? Bs : Us ? "menu" : null,
              es = null !== Os,
              Ns = null !== Os && void 0 !== Os ? Os : Ds;
            if (!Ns) return;
            if (function(ss) {
                WQ++;
                const Qs = fs => {
                  fs.pointerId === ss && (WQ = Math.max(0, WQ - 1), window.removeEventListener("pointerup", Qs, !0), window.removeEventListener("pointercancel", Qs, !0))
                };
                window.addEventListener("pointerup", Qs, !0), window.addEventListener("pointercancel", Qs, !0)
              }(ss.pointerId), !Ms(Ns)) return void ys(es && Ds ? Ds : Ns);
            ys(Ns);
            const [cs, Gs] = null !== (Qs = As.hudElements[Ns]) && void 0 !== Qs ? Qs : [0, 0], Cs = {
              dx: cs,
              dy: Gs
            }, ks = {
              skew: {
                x: 0,
                y: 0
              },
              box: Hs[Ns]
            };
            ns.current = {
              id: Ns,
              pointerId: ss.pointerId,
              startX: ss.clientX,
              startY: ss.clientY,
              origin: Hs[Ns],
              from: Cs,
              to: Cs,
              moved: !1,
              home: RQ(Cs) ? {
                centre: (0, Ps.b)(Hs[Ns]),
                anchor: ks
              } : null,
              away: RQ(Cs) ? null : ks,
              anchor: ks,
              ringStyle: null,
              tapPick: es ? Ds : null
            }, ss.currentTarget.setPointerCapture(ss.pointerId)
          },
          onPointerMove: ss => {
            const fs = ns.current;
            if (!fs || fs.pointerId !== ss.pointerId) return;
            const ws = ss.clientX - fs.startX,
              ls = ss.clientY - fs.startY;
            if (!fs.moved && Math.hypot(ws, ls) < 5) return;
            const Hs = !fs.moved;
            var as, Bs;
            (fs.moved = !0, Hs) && (fs.ringStyle = null !== (as = null === (Bs = Ts.current) || void 0 === Bs ? void 0 : Bs.getAttribute("style")) && void 0 !== as ? as : null);
            const As = (0, Ps.D)(Us.width, Us.height, Os);
            if (!fs.home) {
              var Ms;
              fs.to = {
                dx: 0,
                dy: 0
              }, Qs(fs.id, fs.to);
              const ss = Fs(fs.id),
                Ts = null !== (Ms = cs(fs, ss)) && void 0 !== Ms ? Ms : {
                  skew: {
                    x: 0,
                    y: 0
                  },
                  box: fs.origin
                },
                ws = (0, Ps.b)(fs.origin);
              fs.home = {
                centre: ss ? (0, Ps.b)(ss) : {
                  x: ws.x - fs.from.dx * Us.width,
                  y: ws.y - fs.from.dy * Us.height
                },
                anchor: Ts
              }
            }
            const ys = fs.home;
            let es = !1;
            const Ns = ss => {
                es = !1;
                let Ts = (0, Ps.p)(ss.box, ws / vs, ls / vs, As);
                const Ds = Us.width / 2;
                if (Ks && Math.abs((0, Ps.b)(fs.origin).x + Ts.x - Ds) <= 8 / vs) {
                  const Qs = Ds - (0, Ps.b)(fs.origin).x,
                    ws = (0, Ps.p)(ss.box, Qs, Ts.y, As);
                  es = Math.abs(ws.x - Qs) < .01, es && (Ts = ws)
                }
                const Fs = (0, Ps.x)(fs.from, Ts.x - ss.skew.x, Ts.y - ss.skew.y, Us.width, Us.height);
                fs.to = oQ(Fs), fs.anchor = ss, Qs(fs.id, fs.to)
              },
              Gs = (0, Ps.p)(ys.anchor.box, ws / vs, ls / vs, As),
              Cs = Ds.current,
              ks = (0, Ps.b)(fs.origin),
              Zs = ((0, hs.N)(fs.id) ? 20 : 6) / vs;
            if (Math.abs(ks.x + Gs.x - ys.centre.x) <= Zs && Math.abs(ks.y + Gs.y - ys.centre.y) <= Zs) fs.to = {
              dx: 0,
              dy: 0
            }, fs.anchor = ys.anchor, es = Ks && Math.abs(ys.centre.x - Us.width / 2) < 1, Qs(fs.id, fs.to);
            else if (fs.away) Ns(fs.away);
            else {
              var Ls;
              Ns(ys.anchor), fs.away = null !== (Ls = cs(fs, Fs(fs.id))) && void 0 !== Ls ? Ls : ys.anchor, Ns(fs.away)
            }
            null === Cs || void 0 === Cs || Cs.classList.add("Shown"), null === Cs || void 0 === Cs || Cs.classList.toggle("Snapped", es), (ss => {
              const Qs = Ts.current;
              if (Qs) {
                const {
                  skew: fs,
                  box: Ts
                } = ss.anchor;
                Qs.style.left = Ts.left * vs + "px", Qs.style.top = Ts.top * vs + "px", Qs.style.width = (Ts.right - Ts.left) * vs + "px", Qs.style.height = (Ts.bottom - Ts.top) * vs + "px", Qs.style.translate = `${((ss.to.dx-ss.from.dx)*Us.width+fs.x)*vs}px ${((ss.to.dy-ss.from.dy)*Us.height+fs.y)*vs}px`
              }
            })(fs)
          },
          onPointerUp: ss => {
            Gs(ss, !0)
          },
          onPointerCancel: ss => {
            Gs(ss, !1)
          }
        }
      }
    }
    var sf = fs(10313);

    function Qf(ss, Qs) {
      return Object.keys(ss).filter((ss => ss !== Qs)).map((Qs => ss[Qs]))
    }

    function ff(ss) {
      return ss.map((ss => {
        let {
          id: Qs,
          box: fs
        } = ss;
        return `${Qs}:${fs.left},${fs.top},${fs.right},${fs.bottom}`
      })).join(";")
    }

    function Tf(ss) {
      const Qs = [],
        fs = Qs => (0, hs.N)(Qs) && !ss.documentElement.classList.contains((0, sQ.B)(Qs));
      for (const ls of ss.querySelectorAll(`[${Is.f}]`)) {
        const ss = fs(ls.getAttribute(Is.f)) ? ls.querySelector(".ScaleOnHover") : null,
          Ts = (null !== ss && void 0 !== ss ? ss : ls).getBoundingClientRect();
        (Ts.width > 0 || Ts.height > 0) && Qs.push({
          id: ls.getAttribute(Is.f),
          box: (0, Ps.h)(Ts)
        })
      }
      const Ts = ss => (0, Ps.J)(Qs.filter((Qs => {
          let {
            id: fs
          } = Qs;
          return ss(fs)
        })).map((ss => {
          let {
            box: Qs
          } = ss;
          return Qs
        }))),
        ws = {};
      for (const ls of new Set(Qs.map((ss => ss.id)))) ws[ls] = Ts((ss => ss === ls));
      for (const [ls, Fs] of Is.r) {
        const ss = Ts((ss => Fs.has(ss)));
        ss && (ws[ls] = ss)
      }
      const Ds = ss.querySelector(".TouchInventoryKeys"),
        Ks = Ds ? (0, Ps.h)(Ds.getBoundingClientRect()) : null;
      return {
        boxes: ws,
        pieces: Qs,
        pairHome: Ks
      }
    }

    function wf(ss, Qs, fs) {
      const Ts = Qs.right - Qs.left,
        ws = Qs.bottom - Qs.top;
      return mQ(ss, "cluster", (Qs => {
        const Ds = fs => {
            Qs(fs);
            const Ts = [...ss.querySelectorAll(`[${Is.f}]:not(.HudPreviewGhost)`)].filter((ss => Is.e.has(ss.getAttribute(Is.f)))).map((ss => (0, Ps.h)(ss.getBoundingClientRect()))),
              ws = (0, Ps.J)(Ts);
            return ws ? {
              w: ws.right - ws.left,
              h: ws.bottom - ws.top
            } : null
          },
          Ks = ss => !ss || ss.w <= Ts && ss.h <= ws,
          ls = Ds(1),
          Fs = Ds(hs.g);
        if (!ls || Ks(Fs)) return hs.g;
        const vs = (ss, Qs, fs) => Qs > ss ? 1 + (fs - ss) * (hs.g - 1) / (Qs - ss) : hs.g;
        let Us = Math.floor(Math.min(hs.g, vs(ls.w, Fs.w, Ts), vs(ls.h, Fs.h, ws)) / fs + 1e-6) * fs;
        for (; Us > 1 && !Ks(Ds(Us));) Us = Math.round(100 * (Us - fs)) / 100;
        return Math.max(1, Us)
      }))
    }

    function Df(ss) {
      uQ(document, ss, {
        keysAbove: !1
      });
      const Qs = parseFloat(getComputedStyle(ss.documentElement).getPropertyValue("--touch-hotbar-ends-spare")),
        fs = Number.isFinite(Qs) && Qs < 0;
      return uQ(document, ss, {
        keysAbove: fs
      }), (0, sf.e)(ss), fs
    }

    function Kf(ss) {
      const Qs = ss.querySelector(".TouchInventoryKey.ShopKey");
      return null !== Qs && "1" === getComputedStyle(Qs).getPropertyValue("--touch-shop-above").trim()
    }

    function lf(ss, Qs) {
      let {
        layout: fs,
        orientation: Ts,
        viewport: Ds,
        replicaKey: Ks,
        joystickFixed: ls,
        busy: Fs
      } = Qs;
      const [vs, Us] = (0, ws.useState)(null), [Hs, as] = (0, ws.useState)({
        boxes: {},
        pieces: []
      }), [Bs, Os] = (0, ws.useState)({
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }), [As, Ms] = (0, ws.useState)(!1), [ys, es] = (0, ws.useState)(!1), [ns, Ns] = (0, ws.useState)(!1), cs = (0, ws.useCallback)((ss => {
        es(ss), ss && Ns(!0)
      }), []), Gs = fs.hudLayouts[Ts].hudSafe;
      (0, ws.useLayoutEffect)((() => {
        const Qs = ss.current.contentDocument;
        Qs.open(), Qs.write("<!DOCTYPE html><html><head></head><body></body></html>"), Qs.close(), Us(Qs)
      }), [ss]);
      const Cs = (0, ws.useCallback)((() => {
          vs && ((0, Ss.y)(vs), as(Tf(vs)), Os(function(ss, Qs) {
            const fs = qQ(ss),
              [Ts, ws, Ds, Ks] = Qs ? (0, sQ.w)(Qs, window.innerWidth, window.innerHeight, fs) : fs;
            return {
              top: Ts,
              right: ws,
              bottom: Ds,
              left: Ks
            }
          }(vs, Gs)))
        }), [vs, Gs]),
        ks = (0, ws.useCallback)((() => {
          vs && Ms(Df(vs))
        }), [vs]),
        hs = (0, ws.useRef)((() => {}));
      return hs.current = () => {
        ks(), Fs() || Cs()
      }, (0, ws.useLayoutEffect)((() => {
        if (vs) return rQ(document, vs, (() => {
          hs.current()
        }), cs)
      }), [vs, cs]), (0, ws.useLayoutEffect)(ks, [ks, Ds]), (0, ws.useLayoutEffect)((() => {
        vs && (uQ(document, vs, {
          keysAbove: As
        }), pQ(document, vs, fs, Ts, ls), ks(), Cs())
      }), [vs, fs, Ts, As, Ks, ls, Ds, Cs, ks]), (0, ws.useEffect)((() => {
        var ss;
        if (!vs) return;
        const Qs = new ResizeObserver((() => {
          Fs() || Cs()
        }));
        for (const fs of vs.querySelectorAll(`[${Is.f}]`)) Qs.observe(fs);
        return null === (ss = vs.fonts) || void 0 === ss || ss.ready.then(Cs), () => {
          Qs.disconnect()
        }
      }), [vs, Cs, Fs, Ks]), {
        doc: vs,
        boxes: Hs.boxes,
        pieces: Hs.pieces,
        insets: Bs,
        keysAbove: As,
        ready: ys,
        settled: ns
      }
    }
    const Ff = ["Above", "Below", "Left", "Right"];

    function vf(ss, Qs, fs, Ts, ws) {
      const Ds = fs[ss],
        Ks = (Ds.left + Ds.right) / 2,
        ls = (Ds.top + Ds.bottom) / 2,
        Fs = (7.5 * Qs.length + 14) / Ts,
        vs = 18 / Ts,
        Us = {
          Above: {
            left: Ks - Fs / 2,
            top: Ds.top - vs,
            right: Ks + Fs / 2,
            bottom: Ds.top
          },
          Below: {
            left: Ks - Fs / 2,
            top: Ds.bottom,
            right: Ks + Fs / 2,
            bottom: Ds.bottom + vs
          },
          Left: {
            left: Ds.left - Fs,
            top: ls - vs / 2,
            right: Ds.left,
            bottom: ls + vs / 2
          },
          Right: {
            left: Ds.right,
            top: ls - vs / 2,
            right: Ds.right + Fs,
            bottom: ls + vs / 2
          }
        },
        Hs = Qf(fs, ss),
        as = {
          left: 0,
          top: 0,
          right: ws.width,
          bottom: ws.height
        };
      return Ff[(0, Ps.t)(Ff.map((ss => Us[ss])), Hs, {
        bounds: as
      })]
    }

    function Uf() {
      const [ss, Qs] = (0, Xs.c)();
      return (0, ws.useMemo)((() => ({
        width: ss,
        height: Qs
      })), [ss, Qs])
    }

    function Hf(ss) {
      var Qs;
      const {
        layout: fs,
        orientation: Ds,
        selected: Ks,
        onSelect: ls,
        onMove: vs,
        canMove: Us,
        actionButtons: Hs,
        joystickFixed: as,
        presence: Bs,
        keyNames: As,
        maxHeight: Ms,
        fill: ys = !1,
        apiRef: es
      } = ss, {
        t: ns
      } = (0, Ts.D)(), Ns = Uf(), Gs = (null !== (Qs = (0, Os.i)("maxAuraLevel")) && void 0 !== Qs ? Qs : 0) > 0, Cs = fs.hudLayouts[Ds], ks = (0, ws.useRef)(null), Zs = (0, ws.useRef)(null), Ls = (0, ws.useRef)(null), ds = (0, ws.useRef)(null), ts = (0, ws.useRef)(null), rs = (0, ws.useRef)(null), ps = (0, Rs.d)(ks).width, xs = ys ? 1 : ps > 0 ? (0, Ps.z)(ps, Ns.width, Ns.height, Ms) : 0, qs = (0, ws.useRef)((() => !1)), ms = (0, ws.useCallback)((() => qs.current()), []), is = `${Hs}:${as}:${Gs}`, {
        doc: Vs,
        boxes: Es,
        pieces: zs,
        insets: Ys,
        keysAbove: gs,
        ready: Ws,
        settled: Xs
      } = lf(Ls, {
        layout: fs,
        orientation: Ds,
        viewport: Ns,
        replicaKey: is,
        joystickFixed: as,
        busy: ms
      }), QQ = (0, ws.useCallback)((ss => {
        Vs && pQ(document, Vs, ss, Ds, as)
      }), [Vs, Ds, as]), fQ = (0, ws.useCallback)((ss => {
        if (!Vs || !Xs) return null;
        QQ(ss);
        const Qs = Df(Vs),
          fs = function(ss, Qs) {
            let {
              boxes: fs,
              pieces: Ts,
              pairHome: ws
            } = ss;
            const Ds = Ts.find((ss => Is.q.has(ss.id)));
            if (!Ds || !ws) return fs;
            const Ks = (0, Ps.b)(ws),
              ls = Qs(Ds.id),
              Fs = zQ(Ds.box) / ls / 2,
              vs = (Ds.box.bottom - Ds.box.top) / ls / 2;
            return {
              ...fs,
              inventory: {
                left: Ks.x - Fs,
                top: Ks.y - vs,
                right: Ks.x + Fs,
                bottom: Ks.y + vs
              }
            }
          }(Tf(Vs), (Qs => (0, hs.y)(ss, Ds, Qs)[2]));
        return {
          boxes: fs,
          keysAbove: Qs,
          shopAlone: Kf(Vs)
        }
      }), [Vs, Xs, QQ, Ds]), TQ = (0, ws.useRef)(null), wQ = (0, ws.useRef)(null), DQ = (0, ws.useRef)(fs);
      DQ.current = fs;
      const KQ = (0, ws.useCallback)((() => {
        null !== TQ.current && (cancelAnimationFrame(TQ.current), TQ.current = null)
      }), []);
      (0, ws.useEffect)((() => KQ), [fs, KQ]);
      const lQ = (0, ws.useRef)(-1 / 0),
        {
          lockable: FQ
        } = ss,
        vQ = (0, ws.useCallback)((ss => {
          if (QQ(ss), lQ.current = performance.now(), !Xs || 0 === fs.hudLayouts[Ds].hudLocked.length) return;
          const Qs = fs;
          KQ(), TQ.current = requestAnimationFrame((() => {
            var fs;
            if (TQ.current = null, DQ.current !== Qs) return;
            const Ts = (null === (fs = wQ.current) || void 0 === fs ? void 0 : fs.from) === Qs ? wQ.current.measured : fQ(Qs);
            Ts && (wQ.current = {
              from: Qs,
              measured: Ts
            }), QQ(Ts ? gQ(Qs, ss, Ds, Ns, fQ, {
              canKeep: FQ,
              passes: 1,
              before: Ts
            }) : ss)
          }))
        }), [QQ, Xs, fs, Ds, Ns, fQ, FQ, KQ]),
        UQ = SQ({
          preview: (ss, Qs) => {
            Qs ? vQ((0, hs.jb)(fs, Ds, ss, Qs)) : (KQ(), QQ(fs))
          },
          stageRef: Zs,
          ringRef: ds,
          centreLineRef: ts,
          snapCentre: fs.hudSnapCentre,
          ready: Xs,
          measure: ss => {
            const Qs = Vs && Ws ? Tf(Vs).boxes[ss] : void 0;
            return Qs && (0, Ps.i)(Qs, Ns.width, Ns.height) ? Qs : null
          },
          k: xs,
          viewport: Ns,
          boxes: Es,
          pieces: zs,
          selected: Ks,
          insets: Ys,
          layout: Cs,
          canMove: Us,
          onSelect: ls,
          onMove: (ss, Qs, fs) => {
            KQ(), vs(ss, Qs, fs)
          }
        });
      (0, ws.useLayoutEffect)((() => {
        qs.current = UQ.busy
      }), [UQ.busy]);
      const HQ = (0, ws.useRef)([]),
        aQ = (0, ws.useRef)(Cs.hudElements);
      (0, ws.useEffect)((() => {
        for (const ws of Object.keys(Cs.hudElements)) {
          var ss, Qs, fs, Ts;
          (null !== (ss = null === (Qs = Cs.hudElements[ws]) || void 0 === Qs ? void 0 : Qs[2]) && void 0 !== ss ? ss : 1) > (null !== (fs = null === (Ts = aQ.current[ws]) || void 0 === Ts ? void 0 : Ts[2]) && void 0 !== fs ? fs : 1) && Us(ws) && !(0, Ss.w)(ws, Cs.hudElements[ws]) && HQ.current.push(...(0, Is.G)(ws, gs, Us))
        }
        aQ.current = Cs.hudElements
      }), [Cs.hudElements, Us, gs]), (0, ws.useEffect)((() => {
        if (!Ws) return;
        const ss = (0, Ps.D)(Ns.width, Ns.height, Ys);
        for (const fs of (0, Is.D)(HQ.current.splice(0), Es, ss, Us)) {
          const Ts = Es[fs];
          if (!Ts || UQ.busy() || !(0, Ps.i)(Ts, Ns.width, Ns.height)) continue;
          const ws = (0, Ps.G)(Ts, ss);
          if (0 !== ws.x || 0 !== ws.y) {
            var Qs;
            const [ss, Ts] = null !== (Qs = Cs.hudElements[fs]) && void 0 !== Qs ? Qs : [0, 0];
            vs(fs, ss + ws.x / Ns.width, Ts + ws.y / Ns.height)
          }
        }
      }), [Es, Ws]), (0, ws.useImperativeHandle)(es, (() => ({
        setScale: (ss, Qs) => {
          vQ((0, hs.jb)(fs, Ds, ss, {
            scale: Qs
          }))
        },
        setKeyStyle: ss => {
          QQ({
            ...fs,
            ...ss
          })
        },
        keepLocks: (ss, Qs) => (KQ(), gQ(ss, Qs, Ds, Ns, fQ, {
          canKeep: FQ
        })),
        setSafe: ss => {
          const Qs = (0, sQ.w)(ss, Ns.width, Ns.height, qQ(null !== Vs && void 0 !== Vs ? Vs : document));
          vQ((0, hs.nb)(fs, Ds, ss)), rs.current && (rs.current.style.inset = Qs.map((ss => ss * xs + "px")).join(" "))
        }
      })), [QQ, vQ, fQ, KQ, FQ, Vs, fs, Ds, Ns, xs]);
      const BQ = (0, hs.p)(Cs.hudElements),
        OQ = Ks ? Es[Ks] : void 0,
        AQ = Ks ? (0, Is.z)(Ks, Hs, ns, As) : "",
        MQ = (0, CQ.f)(Ns.width, Ns.height),
        yQ = Ks ? (0, os.e)(Ks, zs, Cs, MQ) : [],
        eQ = new Set((0, Ss.s)(Cs.hudElements)),
        nQ = (0, Ss.F)(Cs, (0, Ss.E)(Bs.rowIcons)).state,
        cQ = yQ.join(),
        jQ = (0, ws.useRef)(ss.onReady);
      jQ.current = ss.onReady, (0, ws.useEffect)((() => {
        var ss;
        null === (ss = jQ.current) || void 0 === ss || ss.call(jQ, Xs)
      }), [Xs]);
      const kQ = (0, ws.useRef)(ss.onMeasured);
      (0, ws.useLayoutEffect)((() => {
        kQ.current = ss.onMeasured
      }));
      const hQ = (0, ws.useRef)({
          layout: null,
          input: "",
          caps: {}
        }),
        ZQ = [ff(zs), Ns.width, Ns.height, Ys.top, Ys.right, Ys.bottom, Ys.left, Ws, is].join("|");
      (0, ws.useEffect)((() => {
        const ss = cQ ? cQ.split(",") : [],
          Qs = () => {
            var Qs;
            null === (Qs = kQ.current) || void 0 === Qs || Qs.call(kQ, Es, ss, hQ.current.caps)
          };
        let fs;
        const Ts = () => {
          const ss = DQ.current;
          if (!Vs || ss === hQ.current.layout && ZQ === hQ.current.input) return !1;
          const ws = lQ.current + 250 - performance.now();
          return ss === hQ.current.layout && (ws > 0 || ms()) ? (fs = setTimeout((() => {
            Ts() && Qs()
          }), Math.max(ws, 62.5)), !1) : (hQ.current = {
            layout: ss,
            input: ZQ,
            caps: {
              hotbar: iQ(Vs, GQ),
              cluster: wf(Vs, (0, Ps.D)(Ns.width, Ns.height, Ys), GQ)
            }
          }, !0)
        };
        return Ts(), Qs(), () => {
          clearTimeout(fs)
        }
      }), [Es, cQ, Vs, Ns, Ys, ZQ, ms]);
      const LQ = ss => ({
        left: ss.left * xs,
        top: ss.top * xs,
        width: (ss.right - ss.left) * xs,
        height: (ss.bottom - ss.top) * xs
      });
      return (0, cs.jsx)("div", {
        ref: ks,
        className: Fs()("HudPreviewBox", {
          Fill: ys
        }),
        style: {
          height: Ns.height * xs
        },
        children: (0, cs.jsxs)("div", {
          ref: Zs,
          className: "HudPreviewStage",
          style: {
            width: Ns.width * xs,
            height: Ns.height * xs
          },
          children: [(0, cs.jsx)("iframe", {
            ref: Ls,
            className: "HudPreviewFrame",
            title: ns("hudLayout:preview"),
            "aria-hidden": !0,
            tabIndex: -1,
            style: {
              width: Ns.width,
              height: Ns.height,
              transform: `scale(${xs})`
            }
          }), Vs && (0, bs.createPortal)((0, cs.jsx)(NQ, {
            presence: Bs,
            portraitPhone: MQ,
            hidden: BQ,
            actionButtons: Hs,
            joystickFixed: as,
            keysAbove: gs,
            auraBar: Gs,
            trayState: nQ,
            moved: eQ
          }), Vs.body), (0, cs.jsxs)("div", {
            className: "HudPreviewOverlay",
            ...UQ.handlers,
            children: [(0, cs.jsx)("div", {
              ref: rs,
              className: "HudPreviewSafeZone",
              style: {
                top: Ys.top * xs,
                right: Ys.right * xs,
                bottom: Ys.bottom * xs,
                left: Ys.left * xs
              }
            }), zs.map(((ss, Qs) => {
              let {
                id: fs,
                box: Ts
              } = ss;
              return (0, cs.jsx)("div", {
                className: "HudPreviewHandle",
                style: LQ((0, Ps.r)(Ts, 40 / xs))
              }, `${fs}:${Qs}`)
            })), Cs.hudLocked.map((ss => {
              const Qs = Es[ss];
              return Qs && (0, cs.jsx)("span", {
                className: "HudPreviewLockBadge",
                style: {
                  left: Qs.right * xs,
                  top: Qs.top * xs
                },
                children: (0, cs.jsx)(us.e, {
                  name: "lock"
                })
              }, ss)
            })), (0, cs.jsx)("div", {
              ref: ts,
              className: "HudPreviewCentreLine",
              style: {
                left: Ns.width / 2 * xs
              }
            }), Ks && OQ && (0, cs.jsx)("div", {
              ref: ds,
              className: Fs()("HudPreviewRing", {
                Fixed: !Us(Ks),
                Overlap: yQ.length > 0
              }),
              style: LQ(OQ),
              children: (0, cs.jsx)("span", {
                className: Fs()("HudPreviewRingLabel", vf(Ks, AQ, Es, xs, Ns)),
                children: AQ
              })
            })]
          })]
        })
      })
    }

    function af(ss, Qs) {
      (0, ws.useEffect)((() => {
        var fs;
        null === (fs = ss.current) || void 0 === fs || fs.toggleAttribute("inert", Qs)
      }), [ss, Qs])
    }
    const Bf = "hudFullScreen";

    function Of(ss) {
      let {
        onScale: Qs,
        onHidden: fs,
        onReset: Ds,
        locked: Ks,
        lockable: ls,
        onLocked: Fs,
        onClose: Us,
        ...Hs
      } = ss;
      const {
        t: as
      } = (0, Ts.D)(), Bs = (0, ws.useRef)(null);
      (0, Ws.q)("popup", Bs, Us),
      function(ss) {
        const Qs = (0, ws.useRef)(ss);
        Qs.current = ss, (0, ws.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [Bf]: !0
          }, "");
          let ss = !1;
          const fs = () => {
            ss = !0, Qs.current()
          };
          return window.addEventListener("popstate", fs), () => {
            var Qs;
            window.removeEventListener("popstate", fs), !ss && null !== (Qs = window.history.state) && void 0 !== Qs && Qs[Bf] && window.history.back()
          }
        }), [])
      }(Us), (0, ws.useEffect)((() => {
        function ss(ss) {
          "Escape" === ss.key && (ss.stopPropagation(), Us())
        }
        return window.addEventListener("keydown", ss, !0), () => {
          window.removeEventListener("keydown", ss, !0)
        }
      }), [Us]);
      const {
        selected: Os
      } = Hs, As = (0, ws.useRef)(null), Ms = (0, ws.useRef)(null), [ys, es] = (0, ws.useState)(!1);
      af(Ms, !ys);
      const [ns, Ns] = (0, ws.useState)(null), [Gs, Cs] = (0, ws.useState)([]), [ks, hs] = cQ(), Zs = (0, ws.useRef)(Hs.selected);
      Zs.current = Hs.selected;
      const Ls = (0, ws.useRef)({}),
        ds = (0, ws.useCallback)((() => {
          const ss = As.current;
          ss && Ns(function(ss, Qs, fs) {
            var Ts;
            const {
              innerWidth: ws,
              innerHeight: Ds
            } = window, Ks = ss.offsetWidth, ls = ss.offsetHeight, Fs = Math.max(xQ()[0], 6), vs = [];
            for (const as of [Fs, .2 * Ds, .5 * Ds - ls / 2, .33 * Ds])
              for (const ss of [.5, .3, .7]) vs.push({
                left: Math.max(0, Math.min(ws - Ks - 6, Math.max(6, ws * ss - Ks / 2))),
                top: as
              });
            const Us = vs.map((ss => ({
                left: ss.left - 6,
                top: ss.top - 6,
                right: ss.left + Ks + 6,
                bottom: ss.top + ls + 6
              }))),
              Hs = Qf(Qs, fs);
            return vs[(0, Ps.t)(Us, Hs, {
              avoid: fs && null !== (Ts = Qs[fs]) && void 0 !== Ts ? Ts : null
            })]
          }(ss, Ls.current, Zs.current))
        }), []),
        ts = (0, ws.useCallback)(((ss, Qs, fs) => {
          Cs(Qs), hs(fs), Ls.current = ss, ds()
        }), [ds, hs]);
      return (0, ws.useLayoutEffect)(ds, [Hs.selected, ds]), (0, bs.createPortal)((0, cs.jsxs)("div", {
        ref: Bs,
        className: "HudFullScreenEditor",
        children: [(0, cs.jsx)(Hf, {
          ...Hs,
          maxHeight: window.innerHeight,
          fill: !0,
          onMeasured: ts,
          onReady: es,
          lockable: ls
        }), (0, cs.jsxs)("div", {
          ref: As,
          className: "HudFullScreenToolbar",
          style: null === ns ? void 0 : {
            left: ns.left,
            top: ns.top,
            transform: "none"
          },
          children: [(0, cs.jsx)("div", {
            ref: Ms,
            className: "HudFullScreenControls",
            children: (0, cs.jsx)(jQ, {
              selected: Os,
              layout: Hs.layout.hudLayouts[Hs.orientation],
              actionButtons: Hs.actionButtons,
              keyNames: Hs.keyNames,
              overlaps: Gs,
              scaleCaps: ks,
              onScale: Qs,
              onHidden: fs,
              onReset: Ds,
              locked: Ks,
              lockable: ls,
              onLocked: Fs,
              joystickFixed: Hs.joystickFixed
            })
          }), (0, cs.jsx)(vs.h, {
            className: "HudFullScreenDone",
            onClick: Us,
            padDefaultFocus: !0,
            children: as("hudLayout:done")
          })]
        })]
      }), document.body)
    }
    var Af = fs(10322);
    const Mf = [{
      colour: fs(3578).c,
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

    function yf(ss) {
      let {
        colour: Qs,
        previewApi: fs
      } = ss;
      const {
        t: Ds
      } = (0, Ts.D)(), [Ks, ls] = (0, ws.useState)(null), Fs = (0, ws.useRef)(null), vs = (0, ws.useRef)(), Us = (0, ws.useRef)(!1), Hs = (0, ws.useCallback)((() => {
        clearTimeout(vs.current), null !== Fs.current && ((0, hs.T)(Fs.current), Fs.current = null)
      }), []);
      return (0, ws.useEffect)((() => Hs), [Hs]), (0, cs.jsx)(Af.e, {
        label: Ds("hudLayout:keyColour"),
        value: null !== Ks && void 0 !== Ks ? Ks : Qs,
        swatches: Mf.map((ss => ({
          colour: ss.colour,
          label: Ds(`hudLayout:keyColour_${ss.name}`)
        }))),
        customLabel: Ds("hudLayout:keyColourCustom"),
        onChange: ss => {
          var Qs;
          Fs.current = ss, ls(ss), null === (Qs = fs.current) || void 0 === Qs || Qs.setKeyStyle({
            hudKeyColour: ss
          }), clearTimeout(vs.current), vs.current = setTimeout((() => {
            Hs(), ls(null)
          }), 250), Us.current || (Us.current = !0, (0, Cs.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: "colour"
          }))
        }
      })
    }
    const ef = ss => `${Math.round(100*ss)}%`;

    function nf(ss) {
      let {
        info: Qs,
        tuple: fs,
        props: ws
      } = ss;
      const {
        t: Ds
      } = (0, Ts.D)();
      return (0, cs.jsx)(Bs.f, {
        name: Ds("hudLayout:size"),
        min: hs.h,
        max: hs.g,
        step: GQ,
        initValue: fs[2],
        disabled: ws.locked.has(Qs.id),
        selectableMax: ws.scaleCaps[Qs.id],
        cappedNote: Ds("hudLayout:sizeCapped"),
        format: ef,
        onChange: ss => {
          ws.onScalePreview(Qs.id, ss)
        },
        onChangeComplete: ss => {
          ws.onScale(Qs.id, ss)
        }
      })
    }

    function Nf(ss) {
      const {
        t: Qs
      } = (0, Ts.D)(), {
        present: fs,
        elements: Ds,
        selected: Ks,
        onSelect: ls,
        onHidden: vs,
        onReset: Us,
        note: Hs,
        actionButtons: as,
        keyNames: Bs,
        sizeBesidePreview: Os,
        locked: As,
        lockable: Ms,
        onLocked: ys
      } = ss, {
        rowIconsOpen: es,
        onRowIconsOpen: ns
      } = ss, Ns = (0, ws.useRef)(null), Gs = null !== Ks && (es || !(0, hs.N)(Ks));
      return (0, ws.useEffect)((() => {
        var ss;
        const Qs = Ks ? null === (ss = Ns.current) || void 0 === ss ? void 0 : ss.querySelector(`[data-hud-row="${Ks}"]`) : null;
        if (!Qs) return;
        const fs = Qs.closest(".SettingsMenuRight"),
          Ts = performance.now();
        let ws = null;
        const Ds = () => {
            clearInterval(Fs), null === fs || void 0 === fs || fs.removeEventListener("scroll", ls)
          },
          ls = () => {
            XQ() || Ds()
          },
          Fs = setInterval((() => {
            const ss = performance.now();
            ss - Ts > 1500 ? Ds() : XQ() ? ws = null : null === ws ? ws = ss : ss - ws >= 150 && (Ds(), function(ss) {
              var Qs;
              const fs = ss.closest(".SettingsMenuRight"),
                Ts = null === (Qs = ss.closest(".HudLayoutSettings")) || void 0 === Qs ? void 0 : Qs.querySelector(".HudLayoutPreviewBox");
              if (!fs || !Ts) return;
              const ws = Ts.getBoundingClientRect().bottom + 8,
                Ds = fs.getBoundingClientRect().bottom - 8,
                Ks = ss.getBoundingClientRect();
              Ks.top < ws ? fs.scrollBy({
                top: Ks.top - ws,
                behavior: "smooth"
              }) : Ks.bottom > Ds && fs.scrollBy({
                top: Math.min(Ks.bottom - Ds, Ks.top - ws),
                behavior: "smooth"
              })
            }(Qs))
          }), 50);
        return null === fs || void 0 === fs || fs.addEventListener("scroll", ls, {
          passive: !0
        }), Ds
      }), [Ks, Gs]), (0, cs.jsx)("div", {
        ref: Ns,
        className: "SettingBoxGroup HudElementList",
        children: Is.n.filter((ss => fs.has(ss.id) && (es || !(0, hs.N)(ss.id)))).map((fs => {
          const Ts = (0, hs.B)(Ds, fs.id),
            ws = (0, hs.r)(Ds, fs.id),
            Ns = fs.id === Ks,
            Gs = fs.scale && !Os,
            Cs = Hs(fs.id, Ns);
          return (0, cs.jsxs)("div", {
            "data-hud-row": fs.id,
            className: Fs()("SettingBox HudElementRow", {
              Open: Ns,
              Hidden: ws,
              Child: void 0 !== fs.parent,
              Grandchild: (0, Is.s)(fs.id).length > 1
            }),
            children: [(0, cs.jsxs)("div", {
              className: "HudElementRowHead",
              children: [(0, cs.jsx)("button", {
                type: "button",
                className: "HudElementRowName",
                "aria-expanded": Gs ? Ns : void 0,
                onClick: () => {
                  ls(fs.id)
                },
                children: (0, cs.jsxs)("span", {
                  className: "HudElementRowLabel",
                  children: [(0, Is.z)(fs.id, as, Qs, Bs), fs.scale && 1 !== Ts[2] && !(Ns && Gs) && (0, cs.jsxs)(cs.Fragment, {
                    children: [" ", (0, cs.jsx)("span", {
                      className: "HudElementRowSize",
                      children: ef(Ts[2])
                    })]
                  }), Gs && (0, cs.jsxs)(cs.Fragment, {
                    children: [" ", (0, cs.jsx)("span", {
                      className: "HudElementRowChevron",
                      children: "\u25be"
                    })]
                  })]
                })
              }), (0, cs.jsx)(ms, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: fs.id,
                actionButtons: as,
                keyNames: Bs,
                locked: As.has(fs.id),
                lockable: Ms(fs.id),
                onLocked: ys
              }), "menu" === fs.id && (0, cs.jsx)(is, {
                className: "HudElementRowIcon",
                open: es,
                name: (0, Is.z)(fs.id, as, Qs, Bs),
                onToggle: ns
              }), "menu" !== fs.id && (0, cs.jsx)(xs, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: fs.id,
                elements: Ds,
                actionButtons: as,
                keyNames: Bs,
                onHidden: vs
              }), (0, cs.jsx)(qs, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                onlyWhenMoved: !0,
                locked: As.has(fs.id),
                id: fs.id,
                elements: Ds,
                actionButtons: as,
                keyNames: Bs,
                onReset: Us
              })]
            }), Ns && Gs && (0, cs.jsx)(nf, {
              info: fs,
              tuple: Ts,
              props: ss
            }), Cs && (0, cs.jsx)("div", {
              className: "HudElementNote",
              children: Cs
            })]
          }, fs.id)
        }))
      })
    }

    function Gf(ss) {
      let {
        preview: Qs,
        quick: fs,
        onFullScreen: Ds,
        resting: Ks,
        onSidePanel: ls
      } = ss;
      const {
        t: Fs
      } = (0, Ts.D)(), Us = Uf(), Hs = (0, ws.useRef)(null), {
        width: as
      } = (0, Rs.d)(Hs), Bs = Math.floor(Us.width * Math.min(1, Qs.maxHeight / Us.height)), Os = as - Bs - 12, As = Os >= 130, Ms = as > 0;
      (0, ws.useEffect)((() => {
        Ms && ls(As)
      }), [Ms, As, ls]);
      const ys = (0, Ps.z)(As ? Bs : as, Us.width, Us.height, Qs.maxHeight),
        es = Ks ? (0, cs.jsx)("div", {
          className: "HudPreviewResting",
          style: {
            height: Us.height * ys
          }
        }) : (0, cs.jsx)(Hf, {
          ...Qs
        }),
        ns = ss => (0, cs.jsxs)(vs.P, {
          className: "HudLayoutFullScreenButton",
          ariaLabel: Fs("hudLayout:fullScreen"),
          analyticsClick: {
            id: "hud_layout.full_screen"
          },
          onClick: Ds,
          children: [(0, cs.jsx)(us.e, {
            name: "expand"
          }), ss && (0, cs.jsx)("span", {
            children: Fs("hudLayout:fullScreen")
          })]
        });
      return (0, cs.jsxs)("div", {
        ref: Hs,
        className: "SettingBox HudLayoutPreviewBox",
        children: [as > 0 && As && (0, cs.jsxs)("div", {
          className: "HudLayoutPreviewRow",
          children: [(0, cs.jsx)("div", {
            style: {
              width: Bs
            },
            children: es
          }), (0, cs.jsx)("div", {
            className: "HudLayoutSidePanel",
            children: (0, cs.jsx)(jQ, {
              selected: Qs.selected,
              ...fs,
              joystickFixed: Qs.joystickFixed,
              extra: ns(!Qs.selected || Os >= 278)
            })
          })]
        }), as > 0 && !As && (0, cs.jsxs)(cs.Fragment, {
          children: [es, (0, cs.jsx)("div", {
            className: "HudLayoutCornerButton",
            children: ns(!1)
          })]
        })]
      })
    }
    var jf = fs(5446),
      Cf = fs(3565),
      kf = fs(3501);
    const hf = ss => {
      const Qs = sQ.o * ("sides" === ss ? window.innerWidth : window.innerHeight);
      return Math.min(64, 2 * Math.floor(Qs / 2))
    };

    function Zf(ss, Qs, fs) {
      const [Ts, ws, Ds, Ks] = ss;
      return "sides" === Qs ? [Ts, fs, Ds, fs] : [fs, ws, fs, Ks]
    }
    const Lf = [null, null, null, null],
      df = ss => `${ss}px`;

    function tf(ss) {
      let {
        safe: Qs,
        onPreview: fs,
        onCommit: Ds
      } = ss;
      const {
        t: Ks
      } = (0, Ts.D)(), ls = (0, sQ.w)(null !== Qs && void 0 !== Qs ? Qs : Lf, window.innerWidth, window.innerHeight, qQ(document).map(Math.round)), Fs = (0, ws.useRef)(null !== Qs && void 0 !== Qs ? Qs : Lf);
      Fs.current = null !== Qs && void 0 !== Qs ? Qs : Lf;
      const Us = ss => {
        const Qs = Math.min(hf(ss), "sides" === ss ? Math.max(ls[1], ls[3]) : Math.max(ls[0], ls[2]));
        return (0, cs.jsx)(Bs.f, {
          name: Ks("sides" === ss ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
          min: 0,
          max: hf(ss),
          step: 2,
          initValue: Qs,
          format: df,
          onChange: Qs => {
            fs(Zf(Fs.current, ss, Qs))
          },
          onChangeComplete: Ts => {
            if (Ts === Qs) return void fs(Fs.current);
            const ws = Zf(Fs.current, ss, Ts);
            Fs.current = ws, Ds(ws), (0, Cs.reportAnalyticsClick)({
              id: "hud_layout.safe_zone",
              value: ss
            })
          }
        })
      };
      return (0, cs.jsxs)("div", {
        className: "SettingBoxGroup HudSafeZone",
        children: [(0, cs.jsxs)("div", {
          className: "SettingBox HudSafeZoneHeader",
          children: [(0, cs.jsx)("div", {
            children: Ks("hudLayout:safeZone")
          }), (0, cs.jsx)(vs.P, {
            active: null === Qs,
            pressed: null === Qs,
            onClick: () => {
              Ds(null)
            },
            children: Ks("hudLayout:safeZoneAuto")
          })]
        }), Us("sides"), Us("ends")]
      })
    }
    const Jf = {
      cluster: "hudLayout:clusterNote",
      inventory: "hudLayout:inventoryNote",
      menu: "hudLayout:menuNote",
      arrows: "hudLayout:arrowsNote",
      sprint: "hudLayout:sprintNote",
      effects: "hudLayout:effectsNote",
      zoom: "hudLayout:zoomNote",
      drop: "hudLayout:dropNote"
    };

    function rf() {
      const {
        t: ss
      } = (0, Ts.D)(), Qs = (0, hs.ib)(), {
        clientEscMenuOptions: fs
      } = (0, Us.o)(["clientEscMenuOptions"]), Ds = (0, Zs.h)(), Ks = Qs.hudLayouts[Ds], [ls, Fs] = (0, ws.useState)(null), {
        rowIconsOpen: Hs,
        onRowIconsOpen: as,
        select: Os
      } = function(ss, Qs) {
        const [fs, Ts] = (0, ws.useState)((() => hs.D.some((Qs => void 0 !== ss.hudElements[Qs] || ss.hudLocked.includes(Qs))))), Ds = (0, ws.useCallback)((ss => {
          Qs(ss), (0, hs.N)(ss) && Ts(!0)
        }), [Qs]);
        return {
          rowIconsOpen: fs,
          onRowIconsOpen: Ts,
          select: Ds
        }
      }(Ks, Fs), [As, Ms] = (0, ws.useState)([]), [ys, es] = (0, ws.useState)(null), [ns, Ns] = cQ(), Gs = (0, ws.useCallback)(((ss, Qs, fs) => {
        Ms(Qs), Ns(fs);
        const Ts = Object.keys(ss);
        es((ss => (null === ss || void 0 === ss ? void 0 : ss.size) === Ts.length && Ts.every((Qs => ss.has(Qs))) ? ss : new Set(Ts)))
      }), [Ns]), {
        gameState: ks
      } = (0, Us.o)(["gameState"]), Ls = (0, Cf.d)(), ts = (0, kf.n)(), [rs] = (0, ws.useState)((() => {
        var ss, Qs, fs, Ts;
        return "inGame" === ks ? (0, TQ.v)(document, Ls, {
          rightOfCamera: null !== (ss = null === (Qs = ts.rightOfCamera) || void 0 === Qs ? void 0 : Qs.icon) && void 0 !== ss ? ss : null,
          leftEnd: null !== (fs = null === (Ts = ts.leftEnd) || void 0 === Ts ? void 0 : Ts.icon) && void 0 !== fs ? fs : null
        }) : TQ.d
      })), us = (0, ws.useRef)(null), ps = (0, ws.useRef)(null), xs = function(ss) {
        const [Qs, fs] = (0, ws.useState)((() => .4 * window.innerHeight));
        return (0, ws.useLayoutEffect)((() => {
          var Qs;
          const Ts = null === (Qs = ss.current) || void 0 === Qs ? void 0 : Qs.closest(".SettingsMenuRight");
          if (!Ts) return;
          const ws = () => {
            const ss = Ts.clientHeight < uf ? .4 : .5;
            fs(Math.max(80, Ts.clientHeight * ss - 24))
          };
          ws();
          const Ds = new ResizeObserver(ws);
          return Ds.observe(Ts), () => {
            Ds.disconnect()
          }
        }), [ss]), Qs
      }(ps), qs = (0, jf.v)(fs.joystickMode), ms = fs.touchActionButtons, is = (0, ws.useMemo)((() => (0, TQ.u)(rs, ms)), [rs, ms]), Vs = (0, ws.useMemo)((() => new Set((0, TQ.s)(rs, ms).map((ss => TQ.e[ss])))), [rs, ms]);
      (0, ws.useEffect)((() => {
        (0, Cs.reportAnalyticsClick)({
          id: "hud_layout.open"
        })
      }), []);
      const [Es, zs] = (0, ws.useState)(!1), [bs, Ws] = (0, ws.useState)(!1), Xs = (0, ws.useRef)(null);
      af(Xs, !bs);
      const [Rs, Ps] = (0, ws.useState)(!1), os = (0, ws.useCallback)((() => {
        Ps(!1)
      }), []), sQ = (0, ws.useMemo)((() => new Set(Ks.hudLocked)), [Ks.hudLocked]), QQ = ss => {
        var Qs, fs;
        const Ts = (0, hs.m)(),
          ws = ss(Ts);
        (0, hs.bb)(null !== (Qs = null === (fs = us.current) || void 0 === fs ? void 0 : fs.keepLocks(Ts, ws)) && void 0 !== Qs ? Qs : ws)
      }, fQ = (ss, Qs) => {
        QQ((fs => (0, hs.jb)(fs, Ds, ss, Qs)))
      }, wQ = (ss, Qs, fs) => {
        fQ(ss, {
          dx: Qs,
          dy: fs
        }), (0, Cs.reportAnalyticsClick)({
          id: "hud_layout.edit",
          value: `move:${ss}`
        })
      }, DQ = (ss, Qs) => {
        QQ((fs => (0, hs.mb)(fs, Ds, ss, Qs)))
      }, KQ = ss => {
        const Qs = Is.j[ss];
        return (Qs.move || Qs.scale) && ("joystick" !== ss || qs) && !(0, Ss.w)(ss, Ks.hudElements[ss])
      }, lQ = ss => Is.j[ss].move && ("joystick" !== ss || qs) && !sQ.has(ss), FQ = new Set(Is.n.map((ss => ss.id)).filter((ss => {
        const Qs = (0, hs.N)(ss) && !rs.rowIcons.includes(ss) || hs.s[ss].hiddenByDefault && !(0, TQ.o)(rs, ss);
        return null === ys || ys.has(ss) || (0, hs.r)(Ks.hudElements, ss) && !Qs
      }))), vQ = {
        present: FQ,
        actionButtons: ms,
        keyNames: is,
        scaleCaps: ns,
        sizeBesidePreview: Es,
        elements: Ks.hudElements,
        selected: ls,
        onSelect: Os,
        rowIconsOpen: Hs,
        onRowIconsOpen: as,
        onScalePreview: (ss, Qs) => {
          var fs;
          null === (fs = us.current) || void 0 === fs || fs.setScale(ss, Qs)
        },
        onScale: (ss, Qs) => {
          fQ(ss, {
            scale: Qs
          }), (0, Cs.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `size:${ss}`
          })
        },
        onHidden: (ss, Qs) => {
          fQ(ss, {
            hidden: Qs
          }), (0, Cs.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `${Qs?"hide":"show"}:${ss}`
          })
        },
        onReset: ss => {
          fQ(ss, hs.c)
        },
        locked: sQ,
        lockable: KQ,
        onLocked: DQ,
        note: (Qs, fs) => {
          const Ts = fs && As.length > 0 ? ss("hudLayout:overlapsNote", {
            names: (0, Is.w)(As, ms, ss, is)
          }) : null;
          if (fs && Ys(Qs, qs)) return (0, cs.jsxs)(cs.Fragment, {
            children: [Ts && (0, cs.jsx)("span", {
              children: Ts
            }), (0, cs.jsx)("span", {
              children: ss("hudLayout:floatingJoystickNote")
            }), !Es && (0, cs.jsx)(gs, {})]
          });
          if (Ts) return Ts;
          const ws = fs && sQ.has(Qs) ? ss("hudLayout:lockedNote") : null,
            Ds = fs && Vs.has(Qs) ? ss("hudLayout:contextSlotNote") : null;
          if (ws || Ds) return (0, cs.jsxs)(cs.Fragment, {
            children: [ws && (0, cs.jsx)("span", {
              children: ws
            }), Ds && (0, cs.jsx)("span", {
              children: Ds
            })]
          });
          if (fs && (0, Ss.w)(Qs, Ks.hudElements[Qs]) && lQ(Qs)) return ss("hudLayout:rowIconNote");
          const ls = Jf[Qs];
          return fs && ls ? ss(ls) : (0, Is.C)(Qs) && (0, hs.r)(Ks.hudElements, Qs) ? ss("hudLayout:inventoryHiddenNote", {
            name: (0, Is.z)(Qs, ms, ss, is)
          }) : null
        }
      };
      return (0, cs.jsxs)("div", {
        ref: ps,
        className: "HudLayoutSettings",
        children: [(0, cs.jsxs)("div", {
          ref: Xs,
          className: "HudLayoutBody",
          children: [(0, cs.jsx)("div", {
            className: "HudLayoutOrientation",
            children: ss("landscape" === Ds ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
          }), (0, cs.jsx)(Gf, {
            preview: {
              layout: Qs,
              orientation: Ds,
              selected: ls,
              onSelect: Os,
              onMove: wQ,
              canMove: lQ,
              actionButtons: ms,
              joystickFixed: qs,
              presence: rs,
              keyNames: is,
              maxHeight: xs,
              apiRef: us,
              onMeasured: Gs,
              onReady: Ws,
              lockable: KQ
            },
            quick: {
              layout: Ks,
              actionButtons: ms,
              keyNames: is,
              scaleCaps: ns,
              overlaps: As,
              onScale: vQ.onScale,
              onHidden: vQ.onHidden,
              onReset: vQ.onReset,
              locked: sQ,
              lockable: KQ,
              onLocked: DQ
            },
            onFullScreen: () => {
              Ps(!0)
            },
            resting: Rs,
            onSidePanel: zs
          }), Rs && (0, cs.jsx)(Of, {
            layout: Qs,
            orientation: Ds,
            selected: ls,
            onSelect: Os,
            onMove: wQ,
            canMove: lQ,
            actionButtons: ms,
            joystickFixed: qs,
            presence: rs,
            keyNames: is,
            onScale: vQ.onScale,
            onHidden: vQ.onHidden,
            onReset: vQ.onReset,
            locked: sQ,
            lockable: KQ,
            onLocked: DQ,
            apiRef: us,
            onClose: os
          }), (0, cs.jsx)(tf, {
            safe: Ks.hudSafe,
            onCommit: ss => {
              QQ((Qs => (0, hs.nb)(Qs, Ds, ss)))
            },
            onPreview: ss => {
              var Qs;
              null === (Qs = us.current) || void 0 === Qs || Qs.setSafe(ss)
            }
          }), (0, cs.jsx)(Bs.c, {
            label: ss("hudLayout:snapCentre"),
            checked: Qs.hudSnapCentre,
            onClick: ss => {
              (0, hs.Z)(ss)
            },
            circleInfoText: ss("hudLayout:snapCentreInfo")
          }), (0, cs.jsx)(Nf, {
            ...vQ
          }), (0, cs.jsx)(Bs.e, {
            label: ss("hudLayout:shape"),
            options: hs.H.map((Qs => ({
              value: Qs,
              label: ss(`hudLayout:shape_${Qs}`)
            }))),
            value: Qs.hudShape,
            onChange: ss => {
              QQ((Qs => ({
                ...Qs,
                hudShape: ss
              }))), (0, Cs.reportAnalyticsClick)({
                id: "hud_layout.shape",
                value: ss
              })
            }
          }), (0, cs.jsx)(Bs.f, {
            name: ss("hudLayout:opacity"),
            min: hs.d,
            max: 1,
            step: .05,
            initValue: Qs.hudKeyOpacity,
            format: ss => `${Math.round(100*ss)}%`,
            circleInfoText: ss("hudLayout:opacityInfo"),
            onChange: ss => {
              var Qs;
              null === (Qs = us.current) || void 0 === Qs || Qs.setKeyStyle({
                hudKeyOpacity: ss
              })
            },
            onChangeComplete: ss => {
              (0, hs.X)(ss), (0, Cs.reportAnalyticsClick)({
                id: "hud_layout.edit",
                value: "opacity"
              })
            }
          }), (0, cs.jsx)(yf, {
            colour: Qs.hudKeyColour,
            previewApi: us
          })]
        }), (0, cs.jsx)(vs.J, {
          className: "HudLayoutResetAll",
          analyticsClick: {
            id: "hud_layout.reset_all"
          },
          onClick: () => {
            !async function() {
              const ss = ds.NotificationProvider.showPromptPopup({
                title: "hudLayout:resetAllTitle",
                subtitle: "hudLayout:resetAllSubtitle",
                confirmText: "hudLayout:resetAllConfirm",
                cancelText: "general:cancel",
                destructive: !0
              });
              !0 === await ss.getResult() && (0, hs.O)()
            }()
          },
          children: ss("hudLayout:resetAll")
        })]
      })
    }
    const uf = 350;
    const If = [function() {
      const {
        t: ss
      } = (0, Ts.D)(), [Qs, fs] = (0, ws.useState)(!1), Ds = (0, ws.useRef)(null);
      return (0, ws.useEffect)((() => {
        var ss;
        Qs && (null === (ss = Ds.current) || void 0 === ss || ss.scrollIntoView({
          block: "start",
          behavior: "smooth"
        }))
      }), [Qs]), (0, cs.jsxs)("div", {
        className: "HudLayoutSection",
        children: [(0, cs.jsx)(ts.d, {
          ref: Ds,
          icon: "arrows-up-down-left-right",
          title: ss("hudLayout:title"),
          sub: ss("hudLayout:entrySub"),
          expanded: Qs,
          onClick: () => {
            fs(!Qs)
          }
        }), Qs && (0, cs.jsx)(rf, {})]
      })
    }, function() {
      const {
        t: ss
      } = (0, Ts.D)(), {
        gameState: Qs
      } = (0, Us.o)(["gameState"]), fs = (0, ks.l)((0, Os.i)("runningSpeed"), (0, Os.i)("walkingSpeed")), ws = !(0, hs.r)((0, Zs.g)().hudElements, "sprint");
      return "inGame" !== Qs || fs ? (0, cs.jsx)(Bs.c, {
        label: ss("touchSettings:sprintKey"),
        checked: ws,
        onClick: ss => {
          (0, hs.R)("sprint", !ss), (0, Cs.reportAnalyticsClick)({
            id: "touch_settings.sprint_key",
            value: ss ? "show" : "hide"
          })
        },
        circleInfoText: ss("touchSettings:sprintKeyInfo")
      }) : null
    }, function() {
      const {
        t: ss
      } = (0, Ts.D)(), {
        joystickMode: Qs,
        touchSpeedCurve: fs,
        autorun: ws,
        jumpLock: Ds,
        touchEdgeGuard: Ks
      } = (0, Us.o)(["clientEscMenuOptions"]).clientEscMenuOptions;
      return (0, cs.jsxs)(cs.Fragment, {
        children: [(0, cs.jsx)(Bs.e, {
          label: ss("settingsMenu:joystick"),
          options: Ns.Qb.map((Qs => ({
            value: Qs,
            label: ss(Gs[Qs])
          }))),
          value: Qs,
          onChange: ss => {
            Us.d.setClientEscMenuOptions({
              joystickMode: ss
            })
          },
          circleInfoText: ss("settingsMenu:joystickInfo")
        }), (0, cs.jsx)(Bs.c, {
          label: ss("settingsMenu:preciseWalking"),
          checked: fs,
          onClick: ss => {
            Us.d.setClientEscMenuOptions({
              touchSpeedCurve: ss
            })
          },
          circleInfoText: ss("settingsMenu:preciseWalkingInfo")
        }), (0, cs.jsx)(Bs.c, {
          label: ss("settingsMenu:autoRun"),
          checked: ws,
          onClick: ss => {
            Us.d.setClientEscMenuOptions({
              autorun: ss
            })
          },
          circleInfoText: ss("settingsMenu:autoRunInfo")
        }), (0, cs.jsx)(Bs.c, {
          label: ss("settingsMenu:jumpLock"),
          checked: Ds,
          onClick: ss => {
            Us.d.setClientEscMenuOptions({
              jumpLock: ss
            })
          },
          circleInfoText: ss("settingsMenu:jumpLockInfo")
        }), (0, cs.jsx)(Bs.c, {
          label: ss("touchSettings:stopAtEdges"),
          checked: Ks,
          onClick: ss => {
            Us.d.setClientEscMenuOptions({
              touchEdgeGuard: ss
            })
          },
          circleInfoText: ss("touchSettings:stopAtEdgesInfo")
        })]
      })
    }, function() {
      return (0, cs.jsx)(ns.c, {})
    }, function() {
      const {
        t: ss
      } = (0, Ts.D)(), {
        clientEscMenuOptions: Qs
      } = (0, Us.o)(["clientEscMenuOptions"]);
      return (0, Ls.c)() ? (0, cs.jsx)(Bs.c, {
        label: ss("settingsMenu:vibration"),
        checked: Qs.vibration,
        onClick: ss => {
          Us.d.setClientEscMenuOptions({
            vibration: ss
          })
        },
        circleInfoText: ss("settingsMenu:vibrationInfo")
      }) : null
    }];

    function pf() {
      return (0, cs.jsx)(cs.Fragment, {
        children: If.map(((ss, Qs) => (0, cs.jsx)(ss, {}, Qs)))
      })
    }
    var xf = fs(10162),
      qf = fs(10158),
      mf = fs(1839);

    function Vf() {
      const {
        t: ss
      } = (0, Ts.D)(), Qs = (0, xf.n)(), fs = qf.h.filter((ss => void 0 !== Qs[ss])).length;
      return (0, cs.jsx)("div", {
        className: "ControlsContainer QuickChatPhrasesSection",
        children: (0, cs.jsxs)(gf, {
          title: ss("quickChat:settingsTitle"),
          defaultOpen: !1,
          children: [qf.h.map(((ss, fs) => (0, cs.jsx)(Ef, {
            phraseKey: ss,
            number: fs + 1,
            custom: Qs[ss]
          }, ss))), fs > 1 && (0, cs.jsx)(vs.J, {
            className: "QuickChatPhrasesResetAll",
            onClick: xf.g,
            children: ss("quickChat:resetAll")
          })]
        })
      })
    }

    function Ef(ss) {
      let {
        phraseKey: Qs,
        number: fs,
        custom: Ds
      } = ss;
      const {
        t: Ks
      } = (0, Ts.D)(), ls = Ks(Qs), Fs = null !== Ds && void 0 !== Ds ? Ds : ls, Us = (0, ws.useRef)(null);
      return (0, ws.useEffect)((() => {
        const ss = Us.current;
        return () => {
          var fs;
          ss && (null !== (fs = (0, xf.e)()[Qs]) && void 0 !== fs ? fs : ls) === Fs && (0, xf.k)(Qs, ss.value, ls)
        }
      }), [Qs, ls, Fs]), (0, cs.jsxs)("div", {
        className: "ControlRow QuickChatPhraseRow",
        children: [(0, cs.jsx)(mf.e, {
          domRef: Us,
          className: "QuickChatPhraseInput",
          defaultValue: Fs,
          maxLength: fQ.td,
          ariaLabel: Ks("quickChat:phraseNumber", {
            number: fs
          }),
          onEnter: () => {
            var ss;
            null === (ss = Us.current) || void 0 === ss || ss.blur()
          },
          onBlur: () => {
            var ss;
            const fs = Us.current;
            fs && ((0, xf.k)(Qs, fs.value, ls), fs.value = null !== (ss = (0, xf.e)()[Qs]) && void 0 !== ss ? ss : ls)
          }
        }, Fs), (0, cs.jsx)(vs.P, {
          className: "QuickChatPhraseReset",
          disabled: void 0 === Ds,
          ariaLabel: Ks("quickChat:resetPhrase", {
            number: fs
          }),
          onClick: () => {
            (0, xf.i)(Qs)
          },
          children: (0, cs.jsx)(us.e, {
            name: "rotate-left"
          })
        })]
      })
    }
    var zf = fs(5376);

    function Yf() {
      const {
        t: ss
      } = (0, Ts.D)(), {
        isTouchScreen: Qs,
        clientEscMenuOptions: fs,
        gameState: Ks
      } = (0, Us.o)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), ls = (0, Os.i)("ezBridging"), Fs = (0, Os.i)("ezTowering"), Ms = "inGame" !== Ks || !0 === ls, ys = (0, As.h)(), ns = null !== ys && ("inGame" !== Ks || !0 === Fs), [, Ns] = (0, ws.useReducer)((ss => ss + 1), 0), Gs = (0, es.f)(), [Cs, ks] = (0, ws.useState)(zf.g);
      return (0, cs.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [Gs && (0, cs.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, cs.jsx)("div", {
            children: ss("controller:settingsControlsNote")
          }), (0, cs.jsx)(vs.P, {
            onClick: () => {
              Us.d.set({
                openSettingsCategory: "controller"
              })
            },
            children: ss("controller:settingsOpenController")
          })]
        }), (0, Hs.isTouchscreen)() && !(0, Hs.isMobile)() ? (0, cs.jsx)(cs.Fragment, {
          children: (0, cs.jsx)(Bs.c, {
            label: ss("settingsMenu:useTouchControls"),
            checked: Cs,
            onClick: ss => {
              (0, zf.d)(ss), ks(ss)
            }
          })
        }) : null, Qs && (0, cs.jsx)(pf, {}), (Qs || Gs) && (0, cs.jsx)(Vf, {}), Ms && (0, cs.jsx)(Bs.c, {
          label: ss("settingsMenu:ezBridging"),
          checked: fs.ezBridging,
          onClick: ss => {
            Us.d.setClientEscMenuOptions({
              ezBridging: ss
            })
          },
          circleInfoText: ss("settingsMenu:ezBridgingInfo")
        }), ns && (0, cs.jsx)(Bs.c, {
          label: ss("settingsMenu:ezTowering"),
          checked: fs.ezTowering,
          onClick: ss => {
            Us.d.setClientEscMenuOptions({
              ezTowering: ss
            })
          },
          circleInfoText: ss("jump" === ys ? "ezTowering:jumpInfo" : "settingsMenu:ezToweringInfo")
        }), (0, cs.jsx)(Bs.c, {
          label: ss("settingsMenu:crouchToggle"),
          checked: fs.crouchIsToggle,
          onClick: ss => {
            Us.d.setClientEscMenuOptions({
              crouchIsToggle: ss
            })
          },
          circleInfoText: ss("settingsMenu:crouchToggleInfo")
        }), (0, cs.jsx)(Bs.c, {
          label: ss("settingsMenu:hideUiToggle"),
          checked: fs.hideUiIsToggle,
          onClick: ss => {
            Us.d.setClientEscMenuOptions({
              hideUiIsToggle: ss
            })
          },
          circleInfoText: ss("settingsMenu:hideUiToggleInfo")
        }), "mouseOnly" !== (0, as.d)() && (0, cs.jsx)(Bs.f, {
          name: ss("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: fs.touchscreenSensitivity,
          onChange: ss => {
            Us.d.setClientEscMenuOptions({
              touchscreenSensitivity: ss
            })
          }
        }), !(0, Hs.isMobile)() && (0, cs.jsx)(Bs.f, {
          name: ss("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: fs.mouseSensitivity,
          onChange: ss => {
            Us.d.setClientEscMenuOptions({
              mouseSensitivity: ss
            })
          }
        }), !(0, Hs.isMobile)() && (0, cs.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, cs.jsx)("div", {
            className: "SliderText",
            children: ss("settingsMenu:keyBindings")
          }), Ds.f.map((Qs => (0, cs.jsx)(gf, {
            title: ss(Qs.name.translationKey, Qs.name.params),
            defaultOpen: Ds.i.has(Qs.id),
            children: Qs.actions.map((ss => (0, cs.jsx)(bf, {
              noaAction: ss,
              forceUpdate: Ns,
              clashesWith: Qs.clashesWith,
              showPadGlyph: Gs
            }, ss)))
          }, Qs.name.translationKey))), (0, cs.jsx)(vs.J, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, Ds.F)(), Ns()
            },
            children: ss("controls:resetBindings")
          })]
        })]
      })
    }

    function gf(ss) {
      let {
        title: Qs,
        defaultOpen: fs,
        children: Ts
      } = ss;
      const [Ds, Ks] = (0, ws.useState)(fs);
      return (0, cs.jsxs)("div", {
        className: Fs()("ControlsSection", {
          Collapsed: !Ds
        }),
        children: [(0, cs.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            Ks(!Ds)
          },
          children: [(0, cs.jsx)("div", {
            className: "ControlsSectionTitle",
            children: Qs
          }), (0, cs.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), Ds && (0, cs.jsx)("div", {
          className: "ControlsSectionRows",
          children: Ts
        })]
      })
    }

    function bf(ss) {
      let {
        noaAction: Qs,
        forceUpdate: fs,
        clashesWith: ls,
        showPadGlyph: Us
      } = ss;
      const {
        t: Hs
      } = (0, Ts.D)(), as = (0, ys.d)(Qs), [Bs, Os] = (0, ws.useState)(!1), [As, es] = (0, ws.useState)("controls:clickToEnterNewBinding"), [ns, Ns] = (0, ws.useState)(null), [Gs, Cs] = (0, ws.useState)(null), ks = (0, ws.useRef)(null);
      (0, ws.useEffect)((() => {
        Bs && ks.current && ks.current.focus()
      }), [Bs]);
      const hs = Ds.s[Qs].filter((ss => Ks.h[ss]));
      let Zs = null;
      const Ls = [],
        ds = ls.flatMap((ss => {
          var Qs, fs;
          return null !== (Qs = null === (fs = Ds.f.find((Qs => Qs.id === ss))) || void 0 === fs ? void 0 : fs.actions) && void 0 !== Qs ? Qs : []
        }));
      for (const Ts of ds) {
        if (Ts === Qs) continue;
        const ss = Ds.s[Ts];
        for (const Qs of ss) hs.includes(Qs) && Ls.push(Hs(Ds.v[Ts].translationKey, Ds.v[Ts].params))
      }
      Ls.length > 0 && (Zs = Hs("controls:sharedBindingsWarning") + " ", Zs += Ls.join(", "));
      const ts = () => {
          Os(!1), Ns(null), es("controls:clickToEnterNewBinding"), Cs(null)
        },
        rs = () => "BindingInput_" + Qs;
      return (0, cs.jsxs)("div", {
        className: Fs()("ControlRow", {
          WarningBorder: null !== Zs
        }),
        children: [(0, cs.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, cs.jsxs)("div", {
            className: "ControlName",
            children: [Hs(Ds.v[Qs].translationKey, Ds.v[Qs].params), Us && as && (0, cs.jsx)(Ms.d, {
              glyph: as,
              className: "ControlPadGlyph"
            })]
          }), (0, cs.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, cs.jsxs)("div", {
              className: "ControlBindingsList",
              children: [hs.map((ss => (0, cs.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, cs.jsx)("div", {
                  children: (0, Ds.l)(ss)
                }), (0, cs.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const Ts = (0, Ds.z)(Qs, ss);
                    Ts.isError() ? Cs(Ts.asError().message) : Cs(null), fs()
                  },
                  children: "\xd7"
                })]
              }, ss))), !Bs && (0, cs.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                onClick: () => {
                  Os(!0), Cs(null)
                },
                children: (0, cs.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), Bs && (0, cs.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, cs.jsxs)("div", {
                className: "InputContainer",
                children: [(0, cs.jsx)("div", {
                  className: "InputOverlay",
                  children: ns ? (0, Ds.l)(ns) : (0, cs.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: Hs(As)
                  })
                }), (0, cs.jsx)("input", {
                  ref: ks,
                  id: rs(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: ss => {
                    if ("Escape" === ss.code) return ts(), ss.preventDefault(), void ss.stopPropagation();
                    const Qs = ss.code;
                    Ks.e.includes(Qs) ? (Cs(null), Ns(Qs)) : (Cs("controls:keyIsReserved"), Ns(null)), ss.preventDefault(), ss.stopPropagation()
                  },
                  onMouseDown: ss => {
                    const Qs = "Mouse" + (ss.button + 1);
                    document.activeElement && document.activeElement.id === rs() ? Ks.e.includes(Qs) ? (Cs(null), Ns(Qs)) : (Cs("controls:keyIsReserved"), Ns(null)) : es("controls:enterNewBinding"), ss.stopPropagation()
                  },
                  onBlur: () => {
                    es("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, cs.jsx)(vs.h, {
                onPointerDown: ss => {
                  ss.preventDefault()
                },
                onClick: () => {
                  (0, Ds.e)(Qs, ns), fs(), ts()
                },
                className: "ControlBindingAddButton",
                disabled: null === ns,
                children: Hs("general:add")
              }), (0, cs.jsx)("div", {
                className: "ControlBindingAddCancel",
                onClick: () => {
                  ts()
                },
                children: "\xd7"
              })]
            }), Gs && (0, cs.jsx)("div", {
              className: "ControlBindingError",
              children: Hs(Gs)
            })]
          })]
        }), Zs && (0, cs.jsx)("div", {
          className: "ControlRowWarning",
          children: Zs
        })]
      })
    }
  },
  10276: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ks
    });
    var Ts = fs(53),
      ws = fs(1500),
      Ds = fs(1357);
    const Ks = (0, Ts.forwardRef)((function(ss, Qs) {
      let {
        icon: fs,
        title: Ts,
        sub: Ks,
        expanded: ls,
        onClick: Fs
      } = ss;
      return (0, Ds.jsxs)("button", {
        ref: Qs,
        type: "button",
        className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
        "aria-expanded": ls,
        onClick: Fs,
        children: [(0, Ds.jsx)(ws.e, {
          name: fs,
          className: "FeaturedSettingsEntryIcon"
        }), (0, Ds.jsxs)("span", {
          className: "FeaturedSettingsEntryText",
          children: [(0, Ds.jsx)("span", {
            className: "FeaturedSettingsEntryTitle",
            children: Ts
          }), (0, Ds.jsx)("span", {
            className: "FeaturedSettingsEntrySub",
            children: Ks
          })]
        }), (0, Ds.jsx)("span", {
          className: "FeaturedSettingsEntryChevron",
          children: "\u25be"
        })]
      })
    }))
  },
  10322: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ks
    });
    var Ts = fs(1165),
      ws = fs.n(Ts),
      Ds = fs(1357);

    function Ks(ss) {
      let {
        label: Qs,
        value: fs,
        swatches: Ts,
        customLabel: Ks,
        onChange: ls
      } = ss;
      const Fs = !Ts.some((ss => ss.colour === fs));
      return (0, Ds.jsxs)("div", {
        className: "SettingBox SettingsColourRow",
        children: [(0, Ds.jsx)("div", {
          className: "SliderText",
          children: Qs
        }), (0, Ds.jsxs)("div", {
          className: "SettingsSwatches",
          role: "radiogroup",
          "aria-label": Qs,
          children: [Ts.map((ss => (0, Ds.jsx)("button", {
            type: "button",
            role: "radio",
            "aria-checked": ss.colour === fs,
            "aria-label": ss.label,
            "data-pad-focusable": !0,
            className: ws()("SettingsSwatch", {
              Selected: ss.colour === fs
            }),
            style: {
              background: ss.colour
            },
            onClick: () => {
              ls(ss.colour)
            }
          }, ss.colour))), (0, Ds.jsx)("label", {
            className: ws()("SettingsSwatch SettingsSwatchCustom", {
              Selected: Fs
            }),
            style: Fs ? {
              background: fs
            } : void 0,
            title: Ks,
            "data-pad-focusable": !0,
            children: (0, Ds.jsx)("input", {
              type: "color",
              "aria-label": Ks,
              value: fs,
              onChange: ss => {
                ls(ss.target.value)
              }
            })
          })]
        })]
      })
    }
  },
  10047: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => ys,
      f: () => Ms,
      j: () => Us,
      k: () => es,
      o: () => ns,
      q: () => as
    });
    var Ts = fs(1826),
      ws = fs(1925);
    const Ds = ss => ss >= 56320 && ss <= 57343,
      Ks = ss => ss >= 55296 && ss <= 56319,
      ls = (ss, Qs) => Qs >= 2 && Ds(ss.charCodeAt(Qs - 1)) && Ks(ss.charCodeAt(Qs - 2)) ? Qs - 2 : Math.max(0, Qs - 1),
      Fs = (ss, Qs) => {
        let fs;
        var Ts, ws;
        return fs = ss.start !== ss.end ? Qs < 0 ? ss.start : ss.end : Qs < 0 ? ls(ss.value, ss.start) : (Ts = ss.value, (ws = ss.start) + 1 < Ts.length && Ks(Ts.charCodeAt(ws)) && Ds(Ts.charCodeAt(ws + 1)) ? ws + 2 : Math.min(Ts.length, ws + 1)), {
          value: ss.value,
          start: fs,
          end: fs
        }
      },
      vs = ["text", "search", "url", "email", "tel", "password", "number"],
      Us = ss => !(!(0, ws.e)(ss) || ss.isContentEditable || ss.hasAttribute("data-pad-no-osk")) && (ss instanceof HTMLTextAreaElement || ss instanceof HTMLInputElement && vs.includes(ss.type)),
      Hs = ss => null !== ss.selectionStart,
      as = ss => {
        var Qs, fs;
        const {
          value: Ts
        } = ss;
        return {
          value: Ts,
          start: null !== (Qs = ss.selectionStart) && void 0 !== Qs ? Qs : Ts.length,
          end: null !== (fs = ss.selectionEnd) && void 0 !== fs ? fs : Ts.length
        }
      },
      Bs = (ss, Qs, fs) => {
        if (ss.readOnly) return;
        const ws = ss instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(ws, "value").set.call(ss, Qs.value), Hs(ss) && ss.setSelectionRange(Qs.start, Qs.end), (0, Ts.f)(ss, new InputEvent("input", {
          bubbles: !0,
          inputType: fs
        }))
      };
    let Os = !1;
    const As = (ss, Qs) => !!document.execCommand(ss, !1, Qs) || (Os || (Os = !0, console.warn(`execCommand("${ss}") failed; the on-screen keyboard is setting the value directly`)), !1),
      Ms = (ss, Qs) => {
        As("insertText", Qs) || Bs(ss, function(ss, Qs) {
          let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
          const Ts = ss.value.slice(0, ss.start),
            ws = ss.value.slice(ss.end);
          let Ds = fs < 0 ? Qs.length : Math.max(0, fs - Ts.length - ws.length);
          Ds > 0 && Ds < Qs.length && Ks(Qs.charCodeAt(Ds - 1)) && Ds--;
          const ls = Qs.slice(0, Ds),
            Fs = Ts.length + ls.length;
          return {
            value: Ts + ls + ws,
            start: Fs,
            end: Fs
          }
        }(as(ss), Qs, ss.maxLength), "insertText")
      },
      ys = ss => {
        As("delete") || Bs(ss, (ss => {
          const Qs = ss.start === ss.end ? ls(ss.value, ss.start) : ss.start;
          return {
            value: ss.value.slice(0, Qs) + ss.value.slice(ss.end),
            start: Qs,
            end: Qs
          }
        })(as(ss)), "deleteContentBackward")
      },
      es = (ss, Qs) => {
        if (!Hs(ss)) return;
        const fs = Fs(as(ss), Qs);
        ss.setSelectionRange(fs.start, fs.end)
      },
      ns = ss => {
        Hs(ss) && 0 === ss.selectionStart && 0 === ss.selectionEnd && ss.setSelectionRange(ss.value.length, ss.value.length)
      }
  },
  10223: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Fs
    });
    var Ts = fs(20),
      ws = fs(2364),
      Ds = fs(1521),
      Ks = fs(1544),
      ls = fs(5267);
    const Fs = async () => {
      if ((0, Ks.i)()) {
        if (!0 !== await Ds.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            destructive: !0
          }).getResult() || "inGame" !== Ts.d.get("gameState")) return
      }
      const ss = await (0, ls.d)();
      "stay" !== ss && "inGame" === Ts.d.get("gameState") && ("save" === ss && (0, ls.i)(), (0, ws.f)())
    }
  },
  10231: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Fs,
      c: () => Ds,
      d: () => Ks,
      g: () => ws,
      k: () => ls
    });
    var Ts = fs(2178);
    const ws = "controllerPadShopOpen",
      Ds = ss => Ts.l.includes(ss),
      Ks = ss => Object.values(ss).some((ss => !1 !== ss.canBuy && !ss.isRewardedAd)),
      ls = (ss, Qs, fs) => {
        var Ts, ws, Ks, ls;
        const Fs = ss.filter((ss => !Ds(ss))),
          vs = null !== Qs && ss.includes(Qs) ? Qs : null;
        return null !== vs && !Ds(vs) && fs(vs) ? vs : null !== (Ts = null !== (ws = null !== (Ks = null !== (ls = Fs.find(fs)) && void 0 !== ls ? ls : Fs[0]) && void 0 !== Ks ? Ks : vs) && void 0 !== ws ? ws : ss[0]) && void 0 !== Ts ? Ts : null
      },
      Fs = ss => ss.userInput || ss.isRewardedAd || "boolean" === typeof ss.isSelected ? null : JSON.stringify([ss.image, ss.cost, ss.currency, ss.amount, ss.customTitle, ss.buyButtonText, ss.description, ss.canBuy])
  },
  10257: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => vs,
      f: () => Us
    });
    var Ts = fs(53),
      ws = fs(1600),
      Ds = fs(2235),
      Ks = fs(1559),
      ls = fs(1583),
      Fs = fs(1357);
    const vs = () => {
        const ss = (0, Ks.u)();
        if ((0, Ts.useEffect)((() => {
            (0, Ks.k)()
          }), []), !ss) return null;
        const {
          ControllerCategory: Qs
        } = ss;
        return (0, Fs.jsx)(ls.b, {
          children: (0, Fs.jsx)(Qs, {})
        })
      },
      Us = () => {
        var ss;
        const Qs = (0, Ks.u)(),
          [, fs] = (0, Ts.useReducer)((ss => ss + 1), 0);
        return (0, ws.f)(Ds.d, fs), null !== (ss = null === Qs || void 0 === Qs ? void 0 : Qs.hasActivePad()) && void 0 !== ss && ss
      }
  },
  10038: (ss, Qs, fs) => {
    fs.d(Qs, {
      A: () => Bs,
      D: () => ks,
      E: () => vs,
      G: () => Zs,
      I: () => Gs,
      M: () => Cs,
      Q: () => Ms,
      U: () => Fs,
      X: () => Us,
      e: () => ys,
      i: () => hs,
      j: () => cs,
      n: () => Ns,
      r: () => Os,
      t: () => As,
      w: () => as
    });
    var Ts = fs(28),
      ws = fs(1826),
      Ds = fs(10044),
      Ks = fs(10047),
      ls = fs(3431);
    const Fs = ss => (0, Ks.j)(ss),
      vs = ss => {
        const Qs = ss.getBoundingClientRect();
        return {
          x: Qs.left + Qs.width / 2,
          y: Qs.top + Qs.height / 2
        }
      },
      Us = (ss, Qs, fs) => ({
        bubbles: !0,
        cancelable: !0,
        composed: !0,
        view: window,
        clientX: ss.x,
        clientY: ss.y,
        screenX: ss.x,
        screenY: ss.y,
        button: Qs,
        buttons: fs,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: !0
      }),
      Hs = (ss, Qs) => {
        (0, ws.f)(ss, Qs)
      },
      as = function(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const Ts = 0 === fs ? 1 : 2;
        Hs(ss, new PointerEvent("pointerdown", Us(Qs, fs, Ts))), Hs(ss, new MouseEvent("mousedown", Us(Qs, fs, Ts)))
      },
      Bs = function(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        Hs(ss, new PointerEvent("pointerup", Us(Qs, fs, 0))), Hs(ss, new MouseEvent("mouseup", Us(Qs, fs, 0)))
      },
      Os = function(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        as(ss, Qs, fs), Bs(ss, Qs, fs), Hs(ss, 0 === fs ? new MouseEvent("click", Us(Qs, 0, 0)) : new MouseEvent("contextmenu", Us(Qs, 2, 0)))
      },
      As = function(ss, Qs, fs) {
        let {
          leaveBelow: Ts = null,
          enterBelow: ws = null
        } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        if (ss !== Qs) {
          if (null !== ss && void 0 !== ss && ss.isConnected) {
            const ws = {
              ...Us(fs, 0, 0),
              relatedTarget: Qs
            };
            Hs(ss, new PointerEvent("pointerout", ws)), Hs(ss, new MouseEvent("mouseout", ws));
            const Ds = ss => !!Qs && ss.contains(Qs) || !!Ts && ss.contains(Ts);
            for (let Qs = ss; Qs && !Ds(Qs); Qs = Qs.parentElement) Hs(Qs, new PointerEvent("pointerleave", {
              ...ws,
              bubbles: !1
            })), Hs(Qs, new MouseEvent("mouseleave", {
              ...ws,
              bubbles: !1
            }))
          }
          if (Qs) {
            const Ts = {
              ...Us(fs, 0, 0),
              relatedTarget: ss
            };
            Hs(Qs, new PointerEvent("pointerover", Ts)), Hs(Qs, new MouseEvent("mouseover", Ts));
            const Ds = [],
              Ks = Qs => !(null === ss || void 0 === ss || !ss.isConnected) && Qs.contains(ss) || !!ws && Qs.contains(ws);
            for (let ss = Qs; ss && !Ks(ss); ss = ss.parentElement) Ds.push(ss);
            for (const ss of Ds.reverse()) Hs(ss, new PointerEvent("pointerenter", {
              ...Ts,
              bubbles: !1
            })), Hs(ss, new MouseEvent("mouseenter", {
              ...Ts,
              bubbles: !1
            }));
            Hs(Qs, new PointerEvent("pointermove", Us(fs, 0, 0))), Hs(Qs, new MouseEvent("mousemove", Us(fs, 0, 0)))
          }
        } else Qs && (Hs(Qs, new PointerEvent("pointermove", Us(fs, 0, 0))), Hs(Qs, new MouseEvent("mousemove", Us(fs, 0, 0))))
      },
      Ms = ss => {
        Ts.k.oU(Ds.f, ss)
      },
      ys = ss => {
        if (Fs(ss)) return void Ms(ss);
        const Qs = ss.hasAttribute("data-pad-focusable") ? ss.querySelector("a[href]") : null,
          fs = null !== Qs && void 0 !== Qs ? Qs : ss;
        Os(fs, vs(fs))
      },
      es = ".Dropdown-root.is-open",
      ns = ss => {
        const Qs = ss.querySelector(".Dropdown-control");
        return ys(Qs), Qs
      },
      Ns = ss => {
        var Qs;
        const fs = null !== (Qs = ss.closest(es)) && void 0 !== Qs ? Qs : ss.querySelector(es);
        return fs ? ns(fs) : null
      },
      cs = ss => {
        for (const Qs of document.querySelectorAll(es)) Qs.contains(ss) || ns(Qs)
      },
      Gs = ss => null !== ss.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
      Cs = ss => {
        const Qs = ss ? document.elementFromPoint(ss.x, ss.y) : null;
        return !(null === Qs || void 0 === Qs || !Qs.closest("[data-pad-repeat]"))
      },
      ks = ss => {
        var Qs;
        return null !== (Qs = [...ss.querySelectorAll("[data-pad-back]")].find(ls.s)) && void 0 !== Qs ? Qs : null
      },
      hs = ss => {
        const Qs = ks(ss);
        return !!Qs && (ys(Qs), !0)
      },
      Zs = ss => {
        var Qs, fs, Ts, ws;
        return null !== (Qs = null !== (fs = null !== (Ts = ss.getAttribute("data-pad-key")) && void 0 !== Ts ? Ts : ss.getAttribute("href")) && void 0 !== fs ? fs : null === (ws = ss.querySelector("a[href]")) || void 0 === ws ? void 0 : ws.getAttribute("href")) && void 0 !== Qs ? Qs : null
      }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);