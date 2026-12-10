export const id = 184;
export const ids = [184];
export const modules = {
  11421: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Ks
    });
    var us = Gs(22),
      ns = Gs(1389),
      cs = Gs(7275),
      Es = Gs(1481);

    function Ks(ss) {
      let {
        note: ws
      } = ss;
      const {
        t: Gs
      } = (0, ns.B)(), {
        clientEscMenuOptions: Ks
      } = (0, us.t)(["clientEscMenuOptions"]);
      return (0, Es.jsx)(cs.d, {
        label: Gs("touchSettings:actionButtons"),
        checked: Ks.touchActionButtons,
        onClick: ss => {
          us.e.setClientEscMenuOptions({
            touchActionButtons: ss
          })
        },
        circleInfoText: Gs("touchSettings:actionButtonsInfo"),
        note: ws
      })
    }
  },
  11414: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => vG,
      d: () => pG
    });
    var us = Gs(1389),
      ns = Gs(67),
      cs = Gs(2287),
      Es = Gs(2289),
      Ks = Gs(1294),
      bs = Gs.n(Ks),
      os = Gs(1733),
      Zs = Gs(22),
      Us = Gs(100),
      Ps = Gs(750),
      xs = Gs(7275),
      qs = Gs(3882),
      ks = Gs(890),
      Qs = Gs(2294),
      Ms = Gs(2301),
      ls = Gs(11417),
      Cs = Gs(11421),
      ms = Gs(405),
      gs = Gs(1481);
    const rs = {
      floating: "settingsMenu:joystickFloating",
      fixed_shown: "settingsMenu:joystickFixed",
      fixed_hidden: "settingsMenu:joystickHidden"
    };
    var Ds = Gs(1781),
      ys = Gs(11426),
      Fs = Gs(3949),
      zs = Gs(4014);
    var Os = Gs(11432);
    var Is = Gs(1618),
      es = Gs(11439),
      Bs = Gs(1690),
      Hs = Gs(1656),
      Ts = Gs(11448);

    function hs(ss) {
      let {
        className: ws,
        keepPlace: Gs
      } = ss;
      return Gs ? (0, gs.jsx)("div", {
        className: bs()(ws, "Placeholder")
      }) : null
    }

    function Ss(ss) {
      let {
        id: ws,
        elements: Gs,
        actionButtons: ns,
        keyNames: cs,
        className: Es,
        keepPlace: Ks,
        onHidden: bs
      } = ss;
      const {
        t: Zs
      } = (0, us.B)();
      if (!Ts.i[ws].hide) return (0, gs.jsx)(hs, {
        className: Es,
        keepPlace: Ks
      });
      const Us = (0, Fs.o)(Gs, ws);
      return (0, gs.jsx)(os.cb, {
        className: Es,
        ariaLabel: Zs(Us ? "hudLayout:showElement" : "hudLayout:hideElement", {
          name: (0, Ts.r)(ws, ns, Zs, cs)
        }),
        pressed: !Us,
        onClick: () => {
          bs(ws, !Us)
        },
        children: (0, gs.jsx)(Hs.e, {
          name: Us ? "eye-slash" : "eye"
        })
      })
    }

    function ts(ss) {
      let {
        id: ws,
        elements: Gs,
        actionButtons: ns,
        keyNames: cs,
        className: Es,
        keepPlace: Ks,
        onlyWhenMoved: bs,
        locked: Zs,
        onReset: Us
      } = ss;
      const {
        t: Ps
      } = (0, us.B)(), xs = (0, Fs.J)(Gs[ws]);
      return bs && xs ? (0, gs.jsx)(hs, {
        className: Es,
        keepPlace: Ks
      }) : (0, gs.jsx)(os.cb, {
        className: Es,
        disabled: xs || Zs,
        ariaLabel: Ps("hudLayout:resetElement", {
          name: (0, Ts.r)(ws, ns, Ps, cs)
        }),
        analyticsClick: {
          id: "hud_layout.reset_element",
          value: ws
        },
        onClick: ss => {
          bs && Ls(ss.currentTarget), Us(ws)
        },
        children: (0, gs.jsx)(Hs.e, {
          name: "rotate-left"
        })
      })
    }

    function Rs(ss) {
      let {
        id: ws,
        actionButtons: Gs,
        keyNames: ns,
        className: cs,
        keepPlace: Es,
        locked: Ks,
        lockable: bs,
        onLocked: Zs
      } = ss;
      const {
        t: Us
      } = (0, us.B)();
      return bs || Ks ? (0, gs.jsx)(os.cb, {
        className: cs,
        ariaLabel: Us(Ks ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
          name: (0, Ts.r)(ws, Gs, Us, ns)
        }),
        pressed: Ks,
        active: Ks,
        analyticsClick: {
          id: "hud_layout.edit",
          value: `${Ks?"unlock":"lock"}:${ws}`
        },
        onClick: () => {
          Zs(ws, !Ks)
        },
        children: (0, gs.jsx)(Hs.e, {
          name: Ks ? "lock" : "lock-open"
        })
      }) : (0, gs.jsx)(hs, {
        className: cs,
        keepPlace: Es
      })
    }

    function Ws(ss) {
      let {
        className: ws,
        open: Gs,
        name: ns,
        onToggle: cs
      } = ss;
      const {
        t: Es
      } = (0, us.B)();
      return (0, gs.jsx)(os.cb, {
        className: ws,
        ariaLabel: Es(Gs ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
          name: ns
        }),
        pressed: Gs,
        analyticsClick: {
          id: "hud_layout.children",
          value: Gs ? "close" : "open"
        },
        onClick: () => {
          cs(!Gs)
        },
        children: (0, gs.jsx)(Hs.e, {
          name: Gs ? "angle-up" : "angle-down"
        })
      })
    }

    function Vs(ss, ws) {
      var Gs;
      ss.contains(document.activeElement) && ws.focus({
        preventScroll: !0
      }), null === (Gs = (0, Bs.d)()) || void 0 === Gs || Gs.handOverPadFocus(ss, ws)
    }

    function Ls(ss) {
      const ws = ss.closest("[data-hud-row]"),
        Gs = null === ws || void 0 === ws ? void 0 : ws.querySelector(".HudElementRowName");
      return !(!ws || !Gs) && (Vs(ws, Gs), !0)
    }
    const ps = "button:not(:disabled), [role=button]:not([aria-disabled='true'])";

    function vs(ss, ws) {
      return "joystick" === ss && !ws
    }

    function Ys() {
      const {
        t: ss
      } = (0, us.B)();
      return (0, gs.jsx)(os.cb, {
        className: "HudFixJoystickButton",
        analyticsClick: {
          id: "hud_layout.fix_joystick"
        },
        onClick: ss => {
          const ws = ss.currentTarget;
          if (!Ls(ws)) {
            const ss = function(ss) {
              var ws, Gs;
              const us = [ss.previousElementSibling, ss.nextElementSibling].find((ss => ss instanceof HTMLElement && ss.matches(ps)));
              return null !== (ws = null !== us && void 0 !== us ? us : null === (Gs = ss.closest(".HudLayoutSidePanel, .HudFullScreenToolbar")) || void 0 === Gs ? void 0 : Gs.querySelector(`:is(${ps}):not(.HudFixJoystickButton)`)) && void 0 !== ws ? ws : null
            }(ws);
            ss && Vs(ws, ss)
          }
          Zs.e.setClientEscMenuOptions({
            joystickMode: "fixed_shown"
          })
        },
        children: ss("hudLayout:fixJoystick")
      })
    }
    var as = Gs(81),
      fs = Gs(1469),
      Ns = Gs(4504),
      Xs = Gs(5103),
      As = Gs(11452),
      ds = Gs(11454),
      is = Gs(4010),
      sw = Gs(4020),
      ww = Gs(5490),
      Gw = Gs(418),
      uw = Gs(11462);
    const nw = ss => ({
      [Ts.h]: ss
    });

    function Ew(ss) {
      let {
        id: ws,
        slot: Gs,
        icon: us,
        label: cs,
        hidden: Es,
        className: Ks,
        face: os
      } = ss;
      const Zs = (0, ns.useRef)(null);
      return (0, ns.useLayoutEffect)((() => {
        os && Zs.current && (0, uw.u)(Zs.current, os)
      }), [os]), (0, gs.jsxs)("div", {
        className: bs()("TouchKeyHit", `TouchSlot${Gs}`, Ks, {
          HudPreviewGhost: Es.has(ws)
        }),
        ...nw(ws),
        children: [os && (0, gs.jsx)("div", {
          ref: Zs,
          className: bs()("TouchKey", {
            Labelled: os.classList.contains("Labelled")
          })
        }), !os && (0, gs.jsxs)("div", {
          className: bs()("TouchKey", {
            Labelled: void 0 !== cs
          }),
          children: [us && (0, gs.jsx)(Hs.e, {
            name: us
          }), void 0 !== cs && (0, gs.jsx)("span", {
            className: "TouchKeyLabel",
            children: cs
          })]
        })]
      })
    }

    function Jw(ss) {
      let {
        item: ws,
        selected: Gs
      } = ss;
      const us = (0, ns.useRef)(null);
      return (0, ns.useLayoutEffect)((() => {
        us.current && (0, uw.u)(us.current, ws)
      }), [ws]), (0, gs.jsx)("div", {
        ref: us,
        className: bs()("InvenItem", {
          Selected: Gs
        })
      })
    }
    const Kw = {
        emotes: "face-smile",
        perspective: "video",
        scoreboard: "list",
        tasks: "bars",
        cosmetics: "shirt",
        invite: "user-plus",
        settings: "gear"
      },
      jw = ss => void 0 === ss ? {} : {
        style: {
          "--parked": ss
        }
      };

    function bw(ss) {
      let {
        id: ws,
        hidden: Gs,
        parked: us,
        unslotted: ns = !1
      } = ss;
      return (0, gs.jsx)("div", {
        className: bs()("TopRightIcon", sw.n[ws], {
          HudPreviewGhost: Gs.has(ws),
          [is.c]: void 0 !== us,
          [is.e]: ns
        }),
        ...jw(us),
        children: (0, gs.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          ...nw(ws),
          children: (0, gs.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, gs.jsx)(Hs.e, {
              name: Kw[ws]
            })
          })
        })
      })
    }

    function ow(ss) {
      let {
        portraitPhone: ws,
        icons: Gs,
        pinnedIcons: us,
        hidden: cs,
        moved: Es,
        trayState: Ks
      } = ss;
      const os = ws ? (0, is.F)(Gs) : [],
        Zs = Gs.filter((ss => "settings" === ss)),
        Us = Gs.filter((ss => "settings" !== ss && !os.includes(ss))).reverse(),
        Ps = os.length > 0 && "gone" === Ks,
        xs = [...Zs, ...Ps ? ["tray"] : [], ...Us].filter((ss => "tray" === ss || cs.has(ss) && !Es.has(ss))),
        qs = ss => {
          const ws = xs.indexOf(ss);
          return ws < 0 ? void 0 : ws
        },
        ks = (ss, ws) => (0, gs.jsx)(bw, {
          id: ss,
          hidden: cs,
          parked: ws ? qs(ss) : void 0,
          unslotted: ws && cs.has(ss) && Es.has(ss)
        }, ss);
      return (0, gs.jsxs)("div", {
        className: bs()("TopRightIcons TouchInGame", {
          Column: ws
        }),
        children: [Zs.map((ss => ks(ss, !0))), os.length > 0 && (0, gs.jsxs)("div", {
          className: bs()("TopRightIcon TopRightTrayToggle Open", {
            [is.c]: Ps
          }),
          ...jw(qs("tray")),
          children: [(0, gs.jsx)("div", {
            className: bs()("UiItemIcon SmallTextBold", {
              HudPreviewGhost: "filled" !== Ks
            }),
            children: (0, gs.jsx)("div", {
              className: "ScaleOnHover",
              children: (0, gs.jsx)(Hs.e, {
                name: "ellipsis"
              })
            })
          }), (0, gs.jsx)("div", {
            className: "TopRightTray",
            children: os.map((ss => ks(ss, !1)))
          })]
        }), Us.map((ss => (0, gs.jsxs)(ns.Fragment, {
          children: ["perspective" === ss && null !== us.rightOfCamera && (0, gs.jsx)(Zw, {
            icon: us.rightOfCamera
          }), ks(ss, !0)]
        }, ss))), null !== us.leftEnd && (0, gs.jsx)(Zw, {
          icon: us.leftEnd
        })]
      })
    }

    function Zw(ss) {
      let {
        icon: ws
      } = ss;
      return (0, gs.jsx)("div", {
        className: "TopRightIcon",
        children: (0, gs.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          children: (0, gs.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, gs.jsx)(Hs.e, {
              name: ws
            })
          })
        })
      })
    }

    function Uw() {
      return (0, gs.jsx)("div", {
        className: "SocialBarContainer",
        children: (0, gs.jsx)("div", {
          className: "SocialBarOuter",
          children: (0, gs.jsx)("div", {
            className: "SocialBar",
            children: (0, gs.jsx)("div", {
              className: "CondensedSocialBarInner",
              children: (0, gs.jsx)("div", {
                className: "CondensedSectionsContainer",
                children: (0, gs.jsxs)("div", {
                  className: "CondensedSections",
                  children: [(0, gs.jsxs)("div", {
                    className: "CondensedSection CondensedSectionFriendRequests",
                    children: [(0, gs.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, gs.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, gs.jsx)(Hs.e, {
                        name: "user-clock"
                      })
                    })]
                  }), (0, gs.jsx)("div", {
                    className: "SocialBarDividerContainer",
                    children: (0, gs.jsx)("div", {
                      className: "SocialBarDivider"
                    })
                  }), (0, gs.jsxs)("div", {
                    className: "CondensedSection CondensedSectionOnlineFriends",
                    children: [(0, gs.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, gs.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, gs.jsx)(Hs.e, {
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
    const Pw = [{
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

    function xw(ss) {
      let {
        ghost: ws
      } = ss;
      const {
        t: Gs
      } = (0, us.B)();
      return (0, gs.jsx)("div", {
        className: bs()("EffectInfosWrapper", {
          HudPreviewGhost: ws
        }),
        ...nw("effects"),
        children: Pw.map((ss => {
          let {
            icon: ws,
            labelKey: us,
            level: ns,
            leftMs: cs
          } = ss;
          return (0, gs.jsxs)("div", {
            className: "EffectInfo",
            children: [(0, gs.jsx)("span", {
              className: "EffectInfoIcon HudPreviewEffectIcon",
              children: (0, gs.jsx)(Hs.e, {
                name: ws
              })
            }), (0, gs.jsxs)("div", {
              className: bs()("EffectInfoRightSide", {
                Untimed: null === cs
              }),
              children: [(0, gs.jsxs)("div", {
                className: "EffectInfoNameWrapper",
                children: [(0, gs.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: Gs(us)
                }), ns > 1 && (0, gs.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: (0, Gw.S)(ns)
                })]
              }), null !== cs && (0, gs.jsx)("div", {
                className: "EffectInfoDuration SmallTextLight",
                children: (0, Gw.kb)(cs)
              })]
            })]
          }, us)
        }))
      })
    }
    const qw = {
        J: "JumpKey",
        C: "CrouchKey"
      },
      kw = {
        P: {
          icon: "crosshairs",
          labelKey: "touchKeys:scope"
        },
        X: {
          icon: "feather-pointed",
          labelKey: "touchKeys:fly"
        }
      },
      Qw = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      Mw = {
        0: "swords",
        1: "hammer",
        2: "cube",
        3: "cubes",
        5: "cookie"
      };

    function lw(ss) {
      let {
        presence: ws,
        portraitPhone: Gs,
        hidden: ns,
        actionButtons: cs,
        joystickFixed: Es,
        keysAbove: Ks,
        auraBar: os,
        trayState: Zs,
        moved: Ps
      } = ss;
      const {
        t: xs
      } = (0, us.B)(), {
        faces: qs,
        items: ks
      } = ws, Qs = ss => ({
        HudPreviewGhost: (0, Ts.B)(ss).some((ss => ns.has(ss)))
      });
      return (0, gs.jsxs)("div", {
        className: "InGameUi HudPreviewInGameUi",
        children: [(0, gs.jsx)("div", {
          className: "InGameHeaderContainer Touchscreen",
          children: (0, gs.jsxs)("div", {
            className: "InGameHeader",
            children: [(0, gs.jsx)("div", {
              className: "InGameHeaderLogo",
              children: "bloxd.io"
            }), (0, gs.jsx)("div", {
              className: "InGameHeaderSpacer"
            }), (0, gs.jsx)("div", {
              className: "InGameHeaderGameName",
              children: xs("hudLayout:previewGameName")
            })]
          })
        }), (0, gs.jsx)("div", {
          className: "TopLeftElements",
          children: (0, gs.jsx)("div", {
            className: "InGameHeaderAndChat",
            children: (0, gs.jsxs)("div", {
              className: "Chat",
              children: [(0, gs.jsx)("div", {
                className: "ChatMessages HideScrollbar",
                children: [xs("hudLayout:previewChatLine"), xs("hudLayout:previewChatJoined", {
                  name: "Arthur"
                }), xs("hudLayout:previewChatJoined", {
                  name: "Alex"
                })].map((ss => (0, gs.jsx)("div", {
                  className: "MessageWrapper",
                  children: (0, gs.jsx)("div", {
                    className: "TextFromServer",
                    children: (0, gs.jsx)("div", {
                      className: "IndividualText",
                      children: ss
                    })
                  })
                }, ss)))
              }), (0, gs.jsxs)("div", {
                className: "ChatIcons",
                children: [(0, gs.jsx)("button", {
                  type: "button",
                  tabIndex: -1,
                  className: bs()("ChatIconWrapper SmallTextLight", Qs("chat")),
                  ...nw("chat"),
                  children: (0, gs.jsx)(Hs.e, {
                    name: "comment-dots",
                    className: "ChatIcon"
                  })
                }), (0, gs.jsx)("div", {
                  className: "QuickChat",
                  children: (0, gs.jsx)("button", {
                    type: "button",
                    tabIndex: -1,
                    className: bs()("QuickChatIconWrapper SmallTextLight", Qs("quickChat")),
                    ...nw("quickChat"),
                    children: (0, gs.jsx)(Hs.e, {
                      name: "comment-smile",
                      className: "QuickChatIcon"
                    })
                  })
                })]
              })]
            })
          })
        }), (0, gs.jsx)("div", {
          className: "RightElements RightElementsTouchscreen",
          children: (0, gs.jsxs)("div", {
            className: "TopRightElements",
            children: [(0, gs.jsx)("div", {
              className: "TopRightElementsLeft",
              children: (0, gs.jsx)("div", {
                className: "TopRightIconsContainer",
                ...nw("menu"),
                children: (0, gs.jsx)(ow, {
                  portraitPhone: Gs,
                  icons: ws.rowIcons,
                  pinnedIcons: ws.pinnedIcons,
                  hidden: ns,
                  trayState: Zs,
                  moved: Ps
                })
              })
            }), Us.featureFlags.useSocialFeatures && (0, gs.jsx)("div", {
              className: "TopRightElementsRight",
              children: (0, gs.jsx)(Uw, {})
            })]
          })
        }), (0, gs.jsx)("div", {
          className: "HudPreviewCrosshair"
        }), (0, gs.jsx)("div", {
          className: "TouchInteractHit HudPreviewInteract",
          children: (0, gs.jsxs)("div", {
            className: "TouchInteractKey",
            ...nw("interact"),
            children: [(0, gs.jsx)("div", {
              className: "TouchInteractIcon",
              children: (0, gs.jsx)(Hs.e, {
                name: "hand-back-point-up"
              })
            }), (0, gs.jsx)("div", {
              children: xs("hudLayout:previewInteract")
            })]
          })
        }), (0, gs.jsx)("div", {
          className: "BottomCentre",
          children: (0, gs.jsxs)("div", {
            className: "BottomElements",
            children: [(0, gs.jsx)("div", {
              className: "BottomLeftElements Touch",
              children: (0, gs.jsx)(xw, {
                ghost: ns.has("effects")
              })
            }), (0, gs.jsxs)("div", {
              className: "BottomMiddleElements",
              children: [(0, gs.jsx)("div", {
                className: "BottomScreenStatBarList",
                ...nw("hotbar"),
                children: (0, gs.jsx)("div", {
                  className: "BottomScreenStatBarWrapper",
                  children: (0, gs.jsxs)("div", {
                    className: "BottomScreenStatBarBackground",
                    children: [(0, gs.jsx)("div", {
                      className: "BottomScreenStatBar HealthBar",
                      style: {
                        transform: "scaleX(0.8)",
                        transformOrigin: "left center"
                      }
                    }), (0, gs.jsxs)("div", {
                      className: "BottomScreenStatBarText SmallTextBold",
                      children: [(0, gs.jsx)(Hs.e, {
                        name: "heart"
                      }), " 80/100"]
                    })]
                  })
                })
              }), os && (0, gs.jsxs)("div", {
                className: "AuraBarWrapper",
                children: [(0, gs.jsxs)("div", {
                  className: "AuraBarLabel SmallTextBold",
                  children: [(0, gs.jsx)("img", {
                    className: "AuraBarLabelImage",
                    src: (0, ww.g)("glint"),
                    alt: ""
                  }), (0, gs.jsx)("div", {
                    className: "AuraBarLabelText",
                    children: "0"
                  })]
                }), (0, gs.jsx)("div", {
                  className: "AuraBar",
                  children: (0, gs.jsx)("div", {
                    className: "AuraBarBackground",
                    style: {
                      width: "40%"
                    }
                  })
                })]
              }), (0, gs.jsx)("div", {
                className: "HotBarRow",
                children: (0, gs.jsx)("div", {
                  className: bs()("HotBarContainer Touch", {
                    KeysAbove: Ks
                  }),
                  children: (0, gs.jsxs)("div", {
                    className: "HotBar",
                    ...nw("hotbar"),
                    children: [(0, gs.jsxs)("div", {
                      className: bs()("TouchInventoryKeys", {
                        NoAuraBar: !os
                      }),
                      children: [(0, gs.jsx)("div", {
                        className: bs()("TouchInventoryKey ShopKey", Qs("shop"), {
                          Hidden: !ws.shop
                        }),
                        ...nw("shop"),
                        children: (0, gs.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, gs.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, gs.jsx)(Hs.e, {
                              name: "cart-shopping"
                            })
                          })
                        })
                      }), (0, gs.jsx)("div", {
                        className: bs()("TouchInventoryKey BagKey", Qs("bag"), {
                          Hidden: !ws.bag
                        }),
                        ...nw("bag"),
                        children: (0, gs.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, gs.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, gs.jsx)(Hs.e, {
                              name: "backpack"
                            })
                          })
                        })
                      })]
                    }), (0, gs.jsxs)("div", {
                      className: "HotBarGameItemsContainer",
                      children: [null !== ks && ks.map(((ss, ws) => (0, gs.jsx)(Jw, {
                        item: ss,
                        selected: ss.classList.contains("Selected")
                      }, ws))), null === ks && Qw.map((ss => {
                        const ws = Mw[ss];
                        return (0, gs.jsx)("div", {
                          className: bs()("InvenItem", {
                            Selected: 0 === ss
                          }),
                          children: ws && (0, gs.jsx)("div", {
                            className: "HudPreviewItem",
                            children: (0, gs.jsx)(Hs.e, {
                              name: ws
                            })
                          })
                        }, ss)
                      }))]
                    })]
                  })
                })
              })]
            }), (0, gs.jsx)("div", {
              className: "BottomRightElements",
              children: (0, gs.jsxs)("div", {
                className: "TouchComponentsButtons",
                children: [null !== qs && uw.m.map((ss => {
                  const ws = qs[ss];
                  return !ws && "U" === ss && cs && qs.A ? (0, gs.jsx)(Ew, {
                    id: "use",
                    slot: ss,
                    icon: "hand-back-point-up",
                    className: "HudPreviewContextSlot",
                    hidden: ns
                  }, ss) : ws && (0, gs.jsx)(Ew, {
                    id: uw.i[ss],
                    slot: ss,
                    face: ws,
                    className: qw[ss],
                    hidden: ns
                  }, ss)
                })), (0, uw.y)(ws, cs).map((ss => (0, gs.jsx)(Ew, {
                  id: uw.i[ss],
                  slot: ss,
                  icon: kw[ss].icon,
                  label: xs(kw[ss].labelKey),
                  className: "HudPreviewContextSlot",
                  hidden: ns
                }, ss))), null === qs && (0, gs.jsxs)(gs.Fragment, {
                  children: [(0, gs.jsx)(Ew, {
                    id: "jump",
                    slot: "J",
                    icon: "arrow-up-from-line",
                    className: "JumpKey",
                    hidden: ns
                  }), (0, gs.jsx)(Ew, {
                    id: "crouch",
                    slot: "C",
                    icon: "arrow-down-to-line",
                    className: "CrouchKey",
                    hidden: ns
                  }), cs && (0, gs.jsxs)(gs.Fragment, {
                    children: [(0, gs.jsx)(Ew, {
                      id: "attack",
                      slot: "A",
                      icon: "swords",
                      hidden: ns
                    }), (0, gs.jsx)(Ew, {
                      id: "use",
                      slot: "U",
                      icon: "hand-back-point-up",
                      hidden: ns
                    })]
                  }), (0, uw.q)(cs).map((ss => (0, gs.jsx)(Ew, {
                    id: uw.i[ss],
                    slot: ss,
                    icon: kw[ss].icon,
                    label: xs(kw[ss].labelKey),
                    hidden: ns
                  }, ss))), (0, gs.jsx)(Ew, {
                    id: "game",
                    slot: "G",
                    icon: "bolt",
                    hidden: ns
                  }), (0, gs.jsx)(Ew, {
                    id: "zoom",
                    slot: "Z",
                    icon: "magnifying-glass-plus",
                    hidden: ns
                  }), (0, gs.jsx)(Ew, {
                    id: "drop",
                    slot: "D",
                    icon: "hand-holding-box",
                    hidden: ns
                  })]
                })]
              })
            })]
          })
        }), (0, gs.jsxs)("div", {
          className: "TouchMovementWrapper",
          children: [(0, gs.jsx)("div", {
            className: "JoystickZone HudPreviewJoystickZone",
            children: (0, gs.jsxs)("div", {
              className: bs()("Joystick Resting HudPreviewJoystick", {
                Floating: !Es
              }),
              ...nw("joystick"),
              children: [(0, gs.jsx)("div", {
                className: "JoystickBase"
              }), (0, gs.jsx)("div", {
                className: "JoystickKnob"
              })]
            })
          }), ws.sprint && (0, gs.jsx)("div", {
            className: bs()("TouchSprintHit", Qs("sprint"), {
              AtHome: !Es
            }),
            ...nw("sprint"),
            children: (0, gs.jsx)("div", {
              className: "TouchKey TouchSprintKey Lit",
              children: (0, gs.jsx)(Hs.e, {
                name: "person-running"
              })
            })
          })]
        })]
      })
    }

    function Cw() {
      const [ss, ws] = (0, ns.useState)({}), Gs = (0, ns.useCallback)((ss => {
        ws((ws => [...new Set([...Object.keys(ws), ...Object.keys(ss)])].every((Gs => ws[Gs] === ss[Gs])) ? ws : ss))
      }), []);
      return [ss, Gs]
    }
    const mw = .05;

    function gw(ss) {
      var ws;
      let {
        selected: Gs,
        layout: ns,
        actionButtons: cs,
        keyNames: Es,
        overlaps: Ks,
        scaleCaps: Zs,
        joystickFixed: Us,
        onScale: Ps,
        onHidden: xs,
        onReset: qs,
        locked: ks,
        lockable: Qs,
        onLocked: Ms,
        extra: ls
      } = ss;
      const {
        t: Cs
      } = (0, us.B)(), ms = Gs ? Ts.i[Gs] : null, rs = null !== Gs && ks.has(Gs), Ds = Gs ? (0, Fs.B)(ns.hudElements, Gs)[2] : 1, ys = null !== (ws = Gs && Zs[Gs]) && void 0 !== ws ? ws : Fs.e, zs = ss => {
        Gs && Ps(Gs, Math.min(ys, Math.round(100 * (Ds + .1 * ss)) / 100))
      };
      return (0, gs.jsxs)(gs.Fragment, {
        children: [(0, gs.jsxs)("div", {
          className: bs()("HudQuickName SmallTextBold", {
            Overlap: Ks.length > 0
          }),
          children: [Ks.length > 0 && (0, gs.jsx)(Hs.e, {
            name: "triangle-exclamation"
          }), ms ? (0, Ts.r)(ms.id, cs, Cs, Es) : Cs("hudLayout:fullScreenHint"), Ks.length > 0 && (0, gs.jsx)("span", {
            className: "HudQuickOverlap",
            children: Cs("hudLayout:overlapsShort", {
              names: (0, Ts.p)(Ks, cs, Cs, Es)
            })
          })]
        }), ms && (0, gs.jsxs)("div", {
          className: "HudQuickSize",
          children: [(0, gs.jsx)(os.cb, {
            disabled: rs || Ds <= Fs.h,
            ariaLabel: Cs("hudLayout:smaller"),
            onClick: () => {
              zs(-1)
            },
            children: (0, gs.jsx)(Hs.e, {
              name: "minus"
            })
          }), (0, gs.jsx)("span", {
            className: "HudQuickSizeValue",
            children: `${Math.round(100*Ds)}%`
          }), (0, gs.jsx)(os.cb, {
            disabled: rs || Ds >= ys,
            ariaLabel: Cs("hudLayout:larger"),
            onClick: () => {
              zs(1)
            },
            children: (0, gs.jsx)(Hs.e, {
              name: "plus"
            })
          })]
        }), (ms || ls) && (0, gs.jsxs)("div", {
          className: "HudQuickActions",
          children: [ms && (0, gs.jsxs)(gs.Fragment, {
            children: [(0, gs.jsx)(Rs, {
              id: ms.id,
              actionButtons: cs,
              keyNames: Es,
              locked: rs,
              lockable: Qs(ms.id),
              onLocked: Ms
            }), (0, gs.jsx)(Ss, {
              id: ms.id,
              elements: ns.hudElements,
              actionButtons: cs,
              keyNames: Es,
              onHidden: xs
            }), (0, gs.jsx)(ts, {
              id: ms.id,
              elements: ns.hudElements,
              actionButtons: cs,
              keyNames: Es,
              locked: rs,
              onReset: qs
            }), vs(ms.id, Us) && (0, gs.jsx)(Ys, {})]
          }), ls]
        })]
      })
    }
    var rw = Gs(1307),
      Dw = Gs(6192);
    const yw = "HudPreviewDoc",
      Fw = {
        hotbar: "TouchHotbar",
        keysAbove: "TouchHotbarKeysAbove",
        hasShop: "TouchHotbarHasShop",
        hasBag: "TouchHotbarHasBag"
      },
      zw = new Set([yw, ...Object.values(Fw)]),
      Ow = new Set(Fs.v.map(sw.C)),
      Iw = new Set(sw.j),
      ew = 'style, link[rel="stylesheet"]';

    function Bw(ss, ws, Gs, us) {
      const ns = new Map,
        cs = new Set,
        Es = new URL(ss.baseURI).origin,
        Ks = ws => {
          var Gs;
          if ("LINK" !== ws.nodeName) return !0;
          const us = null === (Gs = ws.getAttribute("href")) || void 0 === Gs ? void 0 : Gs.trim();
          if (!us) return !1;
          try {
            return new URL(us, ss.baseURI).origin === Es
          } catch {
            return !1
          }
        };
      let bs = null;
      const os = () => {
          bs !== (0 === cs.size) && (bs = 0 === cs.size, null === us || void 0 === us || us(bs))
        },
        Zs = ss => {
          const ws = ss.cloneNode(!0);
          if ("LINK" === ws.tagName) {
            cs.add(ws);
            const ss = () => {
              cs.delete(ws), os()
            };
            ws.addEventListener("load", ss), ws.addEventListener("error", ss), Gs && ws.addEventListener("load", Gs)
          }
          return ws
        },
        Us = () => {
          const us = function(ss) {
              const ws = [...ss.body.children].filter((ss => ss.matches(ew)));
              return [...ss.head.querySelectorAll(ew), ...ws]
            }(ss).filter(Ks),
            Es = new Set(us);
          for (const [ss, ws] of ns) Es.has(ss) || (ws.remove(), ns.delete(ss), cs.delete(ws));
          let bs = null;
          for (let ss = us.length - 1; ss >= 0; ss--) {
            const cs = us[ss];
            let Es = ns.get(cs);
            Es ? "STYLE" === cs.tagName && Es.textContent !== cs.textContent && (Es.textContent = cs.textContent, null === Gs || void 0 === Gs || Gs()) : (Es = Zs(cs), ns.set(cs, Es), ws.head.insertBefore(Es, bs)), bs = Es
          }
          os()
        };
      Us();
      const Ps = new MutationObserver(Us);
      return Ps.observe(ss.head, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), Ps.observe(ss.body, {
        childList: !0
      }), () => {
        Ps.disconnect()
      }
    }

    function Hw(ss, ws, Gs) {
      let {
        keysAbove: us
      } = Gs;
      const ns = [...ss.documentElement.classList].filter((ss => !zw.has(ss) && !Iw.has(ss))),
        cs = [...ws.documentElement.classList].filter((ss => Iw.has(ss))),
        Es = [yw, Fw.hotbar, Fw.hasShop, Fw.hasBag];
      us && Es.push(Fw.keysAbove), ws.documentElement.className = [...ns, ...Es, ...cs].join(" ")
    }
    const Tw = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"];

    function hw(ss, ws, Gs, us, ns) {
      const cs = (0, Fs.x)(Gs, us, "joystick"),
        Es = (0, sw.D)((0, sw.P)(Gs, us, ns), us),
        Ks = Es.classes.filter((ss => !Ow.has(ss))),
        bs = ws.documentElement,
        os = Gs.hudLayouts[us].hudSafe,
        Zs = (0, sw.J)(os, window.innerWidth, window.innerHeight, Sw(), os ? (0, sw.T)(ws) : 0);
      (0, sw.V)({
        ...Es,
        classes: Ks
      }, {
        vars: bs,
        safe: bs,
        classes: bs
      }), bs.style.setProperty("--preview-joystick-shift-left", `${Zs[3]}px`), bs.style.setProperty("--preview-joystick-shift-bottom", `${Zs[2]}px`), bs.style.setProperty("--preview-joystick-scale", String(cs[2])), (0, Dw.f)(bs, ws, Gs, us);
      for (const Us of Tw) bs.style.setProperty(Us, ss.documentElement.style.getPropertyValue(Us) || "0px")
    }

    function Sw() {
      return (0, sw.N)(Zs.e.get("notchSize"), window.innerWidth, window.innerHeight)
    }

    function tw(ss) {
      return (0, sw.u)(Sw(), (0, sw.T)(ss))
    }

    function Rw(ss, ws, Gs) {
      const us = ss.documentElement.style,
        ns = (0, sw.L)(ws),
        cs = us.getPropertyValue(ns);
      try {
        return Gs((ss => {
          us.setProperty(ns, String(ss))
        }))
      } finally {
        "" === cs ? us.removeProperty(ns) : us.setProperty(ns, cs)
      }
    }

    function Ww(ss, ws) {
      const [Gs, us] = Rw(ss, "hotbar", (ws => {
        const Gs = Gs => {
          var us, ns;
          return ws((0, sw.z)(Gs, (0, sw.U)())), null !== (us = null === (ns = ss.querySelector(".HotBarGameItemsContainer")) || void 0 === ns ? void 0 : ns.getBoundingClientRect().width) && void 0 !== us ? us : 0
        };
        return [Gs(1), Gs(Fs.e)]
      }));
      return Gs <= 0 ? Fs.e : Math.min(Fs.e, Math.max(1, Math.floor(us / Gs / ws + 1e-6) * ws))
    }
    const Vw = 3,
      Lw = .5,
      pw = ss => ss.right - ss.left;
    const vw = (ss, ws) => Math.abs((0, As.b)(ss).x - (0, As.b)(ws).x) + Math.abs((0, As.b)(ss).y - (0, As.b)(ws).y) + Math.abs(pw(ss) - pw(ws));

    function Yw(ss, ws, Gs, us, ns) {
      let {
        canKeep: cs = () => !0,
        passes: Es = Vw,
        before: Ks
      } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
      const bs = ws.hudLayouts[Gs].hudLocked.filter(cs);
      if (0 === bs.length) return ws;
      const os = [...Ts.e].filter((us => !bs.includes(us) && (0, Fs.x)(ss, Gs, us).join() === (0, Fs.x)(ws, Gs, us).join())),
        Zs = ss => {
          const ws = (0, As.L)(os.flatMap((ws => ss[ws] ? [ss[ws]] : [])));
          return {
            ...ss,
            cluster: null !== ws && void 0 !== ws ? ws : void 0
          }
        };
      let Us = null;
      const Ps = ss => {
          Us = ss;
          const ws = ns(ss);
          return ws && {
            ...ws,
            boxes: Zs(ws.boxes)
          }
        },
        xs = Ks ? {
          ...Ks,
          boxes: Zs(Ks.boxes)
        } : Ps(ss),
        qs = xs && Ps(ws);
      if (!xs || !qs) return ws;
      const ks = xs.boxes;
      let Qs = qs.boxes;
      const Ms = xs.keysAbove !== qs.keysAbove,
        ls = Ms || Boolean(xs.shopAlone) !== Boolean(qs.shopAlone),
        Cs = new Set(bs.filter((ss => !(0, Ts.t)(ss) || !("bag" === ss ? Ms : ls))));
      let ms = ws;
      for (let Ds = 0; Ds < Es && Cs.size > 0; Ds++) {
        var gs, rs;
        const ss = new Map;
        for (const ws of Cs) {
          const ns = ks[ws],
            cs = Qs[ws],
            Es = ns && cs ? aw((0, Fs.x)(ms, Gs, ws), ns, cs, us) : null;
          Es ? ss.set(ws, Es) : Cs.delete(ws)
        }
        if (0 === ss.size) break;
        let ns = ms;
        for (const [ws, us] of ss) ns = (0, Fs.fb)(ns, Gs, ws, us);
        const cs = null === (gs = Ps(ns)) || void 0 === gs ? void 0 : gs.boxes;
        if (!cs) return ws;
        let Es = ms;
        for (const [ws, us] of ss) {
          const ss = cs[ws];
          ss && vw(ks[ws], ss) < vw(ks[ws], Qs[ws]) - Lw ? Es = (0, Fs.fb)(Es, Gs, ws, us) : Cs.delete(ws)
        }
        if (Es === ms) break;
        const Ks = [...ss.keys()].every((ss => Cs.has(ss)));
        ms = Ks ? ns : Es;
        const bs = Ks ? cs : null === (rs = Ps(ms)) || void 0 === rs ? void 0 : rs.boxes;
        if (!bs) return ws;
        Qs = bs
      }
      return Us !== ms && ns(ms), ms
    }

    function aw(ss, ws, Gs, us) {
      let [ns, cs, Es] = ss;
      const Ks = {};
      pw(Gs) > 0 && Math.abs(pw(ws) - pw(Gs)) > Lw && (Ks.scale = Math.max(Fs.h, Math.min(Fs.e, Es * pw(ws) / pw(Gs))));
      const bs = (0, As.b)(ws).x - (0, As.b)(Gs).x,
        os = (0, As.b)(ws).y - (0, As.b)(Gs).y;
      return (Math.abs(bs) > Lw || Math.abs(os) > Lw) && (Ks.dx = ns + bs / us.width, Ks.dy = cs + os / us.height), void 0 === Ks.scale && void 0 === Ks.dx ? null : Ks
    }
    let fw = 0;

    function Nw() {
      return fw > 0
    }
    const Xw = ss => 0 === ss.dx && 0 === ss.dy,
      Aw = .001,
      dw = ss => Math.abs(ss.dx) >= 5e-4 || Math.abs(ss.dy) >= 5e-4 ? ss : {
        dx: ss.dx,
        dy: ss.dy < 0 ? -.001 : Aw
      };

    function iw(ss) {
      let {
        preview: ws,
        stageRef: Gs,
        ringRef: us,
        centreLineRef: cs,
        snapCentre: Es,
        ready: Ks,
        measure: bs,
        k: os,
        viewport: Zs,
        boxes: Us,
        pieces: Ps,
        selected: xs,
        insets: qs,
        layout: ks,
        canMove: Qs,
        onSelect: Ms,
        onMove: ls
      } = ss;
      const Cs = (0, ns.useRef)(null),
        ms = (0, ns.useCallback)((() => null !== Cs.current), []),
        gs = (ss, ws) => {
          if (!ws) return null;
          const Gs = (0, As.b)(ss.origin),
            us = (0, As.b)(ws),
            ns = (ss.to.dx - ss.from.dx) * Zs.width,
            cs = (ss.to.dy - ss.from.dy) * Zs.height,
            Es = ws.right - ws.left,
            Ks = ws.bottom - ws.top;
          return {
            skew: {
              x: us.x - Gs.x - ns,
              y: us.y - Gs.y - cs
            },
            box: {
              left: Gs.x - Es / 2,
              top: Gs.y - Ks / 2,
              right: Gs.x + Es / 2,
              bottom: Gs.y + Ks / 2
            }
          }
        },
        rs = (ss, Gs) => {
          var ns;
          const Es = Cs.current;
          if (!Es || Es.pointerId !== ss.pointerId) return;
          Cs.current = null, null === (ns = cs.current) || void 0 === ns || ns.classList.remove("Shown", "Snapped");
          const Ks = us.current;
          if (Ks && null !== Es.ringStyle && Ks.setAttribute("style", Es.ringStyle), Gs && Es.moved) {
            const ss = Xw(Es.to) ? null : bs(Es.id),
              ws = ss ? (0, As.H)(ss, (0, As.D)(Zs.width, Zs.height, qs)) : {
                x: 0,
                y: 0
              },
              Gs = {
                dx: Es.to.dx + ws.x / Zs.width,
                dy: Es.to.dy + ws.y / Zs.height
              },
              us = Xw(Es.to) ? Gs : dw(Gs);
            ls(Es.id, us.dx, us.dy)
          } else ws(Es.id, null), Gs && Es.tapPick && Ms(Es.tapPick)
        };
      return {
        busy: ms,
        handlers: {
          onPointerDown: ss => {
            var ws;
            if (!Ks || Cs.current || !ss.target.closest(".HudPreviewHandle")) return;
            const us = Gs.current.getBoundingClientRect(),
              ns = {
                x: (ss.clientX - us.left) / os,
                y: (ss.clientY - us.top) / os
              },
              cs = (0, As.y)(ns, Ps, 40 / os),
              Es = null !== xs ? Ts.m.get(xs) : void 0,
              bs = void 0 !== Es && null !== (0, As.y)(ns, Ps.filter((ss => {
                let {
                  id: ws
                } = ss;
                return Es.has(ws)
              })), 40 / os),
              Zs = "menu" === xs && void 0 !== Us.menu && (0, As.c)(Us.menu, ns) && ("menu" === cs || null !== cs && (0, is.y)(cs, ks.hudElements[cs])),
              qs = bs ? xs : Zs ? "menu" : null,
              ls = null !== qs,
              ms = null !== qs && void 0 !== qs ? qs : cs;
            if (!ms) return;
            if (function(ss) {
                fw++;
                const ws = Gs => {
                  Gs.pointerId === ss && (fw = Math.max(0, fw - 1), window.removeEventListener("pointerup", ws, !0), window.removeEventListener("pointercancel", ws, !0))
                };
                window.addEventListener("pointerup", ws, !0), window.addEventListener("pointercancel", ws, !0)
              }(ss.pointerId), !Qs(ms)) return void Ms(ls && cs ? cs : ms);
            Ms(ms);
            const [gs, rs] = null !== (ws = ks.hudElements[ms]) && void 0 !== ws ? ws : [0, 0], Ds = {
              dx: gs,
              dy: rs
            }, ys = {
              skew: {
                x: 0,
                y: 0
              },
              box: Us[ms]
            };
            Cs.current = {
              id: ms,
              pointerId: ss.pointerId,
              startX: ss.clientX,
              startY: ss.clientY,
              origin: Us[ms],
              from: Ds,
              to: Ds,
              moved: !1,
              home: Xw(Ds) ? {
                centre: (0, As.b)(Us[ms]),
                anchor: ys
              } : null,
              away: Xw(Ds) ? null : ys,
              anchor: ys,
              ringStyle: null,
              tapPick: ls ? cs : null
            }, ss.currentTarget.setPointerCapture(ss.pointerId)
          },
          onPointerMove: ss => {
            const Gs = Cs.current;
            if (!Gs || Gs.pointerId !== ss.pointerId) return;
            const ns = ss.clientX - Gs.startX,
              Ks = ss.clientY - Gs.startY;
            if (!Gs.moved && Math.hypot(ns, Ks) < 5) return;
            const Us = !Gs.moved;
            var Ps, xs;
            (Gs.moved = !0, Us) && (Gs.ringStyle = null !== (Ps = null === (xs = us.current) || void 0 === xs ? void 0 : xs.getAttribute("style")) && void 0 !== Ps ? Ps : null);
            const ks = (0, As.D)(Zs.width, Zs.height, qs);
            if (!Gs.home) {
              var Qs;
              Gs.to = {
                dx: 0,
                dy: 0
              }, ws(Gs.id, Gs.to);
              const ss = bs(Gs.id),
                us = null !== (Qs = gs(Gs, ss)) && void 0 !== Qs ? Qs : {
                  skew: {
                    x: 0,
                    y: 0
                  },
                  box: Gs.origin
                },
                ns = (0, As.b)(Gs.origin);
              Gs.home = {
                centre: ss ? (0, As.b)(ss) : {
                  x: ns.x - Gs.from.dx * Zs.width,
                  y: ns.y - Gs.from.dy * Zs.height
                },
                anchor: us
              }
            }
            const Ms = Gs.home;
            let ls = !1;
            const ms = ss => {
                ls = !1;
                let us = (0, As.o)(ss.box, ns / os, Ks / os, ks);
                const cs = Zs.width / 2;
                if (Es && Math.abs((0, As.b)(Gs.origin).x + us.x - cs) <= 8 / os) {
                  const ws = cs - (0, As.b)(Gs.origin).x,
                    ns = (0, As.o)(ss.box, ws, us.y, ks);
                  ls = Math.abs(ns.x - ws) < .01, ls && (us = ns)
                }
                const bs = (0, As.x)(Gs.from, us.x - ss.skew.x, us.y - ss.skew.y, Zs.width, Zs.height);
                Gs.to = dw(bs), Gs.anchor = ss, ws(Gs.id, Gs.to)
              },
              rs = (0, As.o)(Ms.anchor.box, ns / os, Ks / os, ks),
              Ds = cs.current,
              ys = (0, As.b)(Gs.origin),
              zs = ((0, Fs.P)(Gs.id) ? 20 : 6) / os;
            if (Math.abs(ys.x + rs.x - Ms.centre.x) <= zs && Math.abs(ys.y + rs.y - Ms.centre.y) <= zs) Gs.to = {
              dx: 0,
              dy: 0
            }, Gs.anchor = Ms.anchor, ls = Es && Math.abs(Ms.centre.x - Zs.width / 2) < 1, ws(Gs.id, Gs.to);
            else if (Gs.away) ms(Gs.away);
            else {
              var Os;
              ms(Ms.anchor), Gs.away = null !== (Os = gs(Gs, bs(Gs.id))) && void 0 !== Os ? Os : Ms.anchor, ms(Gs.away)
            }
            null === Ds || void 0 === Ds || Ds.classList.add("Shown"), null === Ds || void 0 === Ds || Ds.classList.toggle("Snapped", ls), (ss => {
              const ws = us.current;
              if (ws) {
                const {
                  skew: Gs,
                  box: us
                } = ss.anchor;
                ws.style.left = us.left * os + "px", ws.style.top = us.top * os + "px", ws.style.width = (us.right - us.left) * os + "px", ws.style.height = (us.bottom - us.top) * os + "px", ws.style.translate = `${((ss.to.dx-ss.from.dx)*Zs.width+Gs.x)*os}px ${((ss.to.dy-ss.from.dy)*Zs.height+Gs.y)*os}px`
              }
            })(Gs)
          },
          onPointerUp: ss => {
            rs(ss, !0)
          },
          onPointerCancel: ss => {
            rs(ss, !1)
          }
        }
      }
    }
    var sG = Gs(11470),
      wG = Gs(11487);

    function GG(ss, ws) {
      return Object.keys(ss).filter((ss => ss !== ws)).map((ws => ss[ws]))
    }

    function uG(ss) {
      return ss.map((ss => {
        let {
          id: ws,
          box: Gs
        } = ss;
        return `${ws}:${Gs.left},${Gs.top},${Gs.right},${Gs.bottom}`
      })).join(";")
    }

    function nG(ss) {
      const ws = [],
        Gs = ws => (0, Fs.P)(ws) && !ss.documentElement.classList.contains((0, sw.H)(ws));
      for (const Ks of ss.querySelectorAll(`[${Ts.h}]`)) {
        if (Ks.matches(".TouchInventoryKey.Hidden")) continue;
        const ss = Gs(Ks.getAttribute(Ts.h)) ? Ks.querySelector(".ScaleOnHover") : null,
          us = (null !== ss && void 0 !== ss ? ss : Ks).getBoundingClientRect();
        (us.width > 0 || us.height > 0) && ws.push({
          id: Ks.getAttribute(Ts.h),
          box: (0, As.f)(us)
        })
      }
      const us = ss => (0, As.L)(ws.filter((ws => {
          let {
            id: Gs
          } = ws;
          return ss(Gs)
        })).map((ss => {
          let {
            box: ws
          } = ss;
          return ws
        }))),
        ns = {};
      for (const Ks of new Set(ws.map((ss => ss.id)))) ns[Ks] = us((ss => ss === Ks));
      for (const [Ks, bs] of Ts.m) {
        const ss = us((ss => bs.has(ss)));
        ss && (ns[Ks] = ss)
      }
      const cs = ss.querySelector(".TouchInventoryKeys"),
        Es = cs ? (0, As.f)(cs.getBoundingClientRect()) : null;
      return {
        boxes: ns,
        pieces: ws,
        pairHome: Es
      }
    }

    function cG(ss, ws, Gs) {
      const us = ws.right - ws.left,
        ns = ws.bottom - ws.top;
      return Rw(ss, "cluster", (ws => {
        const cs = Gs => {
            ws(Gs);
            const us = [...ss.querySelectorAll(`[${Ts.h}]:not(.HudPreviewGhost)`)].filter((ss => Ts.e.has(ss.getAttribute(Ts.h)))).map((ss => (0, As.f)(ss.getBoundingClientRect()))),
              ns = (0, As.L)(us);
            return ns ? {
              w: ns.right - ns.left,
              h: ns.bottom - ns.top
            } : null
          },
          Es = ss => !ss || ss.w <= us && ss.h <= ns,
          Ks = cs(1),
          bs = cs(Fs.e);
        if (!Ks || Es(bs)) return Fs.e;
        const os = (ss, ws, Gs) => ws > ss ? 1 + (Gs - ss) * (Fs.e - 1) / (ws - ss) : Fs.e;
        let Zs = Math.floor(Math.min(Fs.e, os(Ks.w, bs.w, us), os(Ks.h, bs.h, ns)) / Gs + 1e-6) * Gs;
        for (; Zs > 1 && !Es(cs(Zs));) Zs = Math.round(100 * (Zs - Gs)) / 100;
        return Math.max(1, Zs)
      }))
    }

    function EG(ss) {
      Hw(document, ss, {
        keysAbove: !1
      });
      const ws = parseFloat(getComputedStyle(ss.documentElement).getPropertyValue("--touch-hotbar-ends-spare")),
        Gs = Number.isFinite(ws) && ws < 0;
      return Hw(document, ss, {
        keysAbove: Gs
      }), (0, sG.e)(ss), Gs
    }

    function JG(ss) {
      const ws = ss.querySelector(".TouchInventoryKey.ShopKey");
      return null !== ws && "1" === getComputedStyle(ws).getPropertyValue("--touch-shop-above").trim()
    }

    function KG(ss, ws) {
      let {
        layout: Gs,
        orientation: us,
        viewport: cs,
        replicaKey: Es,
        joystickFixed: Ks,
        busy: bs
      } = ws;
      const [os, Zs] = (0, ns.useState)(null), [Us, Ps] = (0, ns.useState)({
        boxes: {},
        pieces: []
      }), [xs, qs] = (0, ns.useState)({
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }), [ks, Qs] = (0, ns.useState)(!1), [Ms, ls] = (0, ns.useState)(!1), [Cs, ms] = (0, ns.useState)(!1), gs = (0, ns.useCallback)((ss => {
        ls(ss), ss && ms(!0)
      }), []), rs = Gs.hudLayouts[us].hudSafe;
      (0, ns.useLayoutEffect)((() => {
        const ws = ss.current.contentDocument;
        ws.open(), ws.write("<!DOCTYPE html><html><head></head><body></body></html>"), ws.close(), Zs(ws)
      }), [ss]);
      const Ds = (0, ns.useCallback)((() => {
          os && ((0, is.A)(os), Ps(nG(os)), qs(function(ss, ws) {
            const Gs = tw(ss),
              [us, ns, cs, Es] = ws ? (0, sw.y)(ws, window.innerWidth, window.innerHeight, Gs) : Gs;
            return {
              top: us,
              right: ns,
              bottom: cs,
              left: Es
            }
          }(os, rs)))
        }), [os, rs]),
        ys = (0, ns.useCallback)((() => {
          os && Qs(EG(os))
        }), [os]),
        Fs = (0, ns.useRef)((() => {}));
      return Fs.current = () => {
        ys(), bs() || Ds()
      }, (0, ns.useLayoutEffect)((() => {
        if (os) return Bw(document, os, (() => {
          Fs.current()
        }), gs)
      }), [os, gs]), (0, ns.useLayoutEffect)(ys, [ys, cs]), (0, ns.useLayoutEffect)((() => {
        os && (Hw(document, os, {
          keysAbove: ks
        }), hw(document, os, Gs, us, Ks), ys(), Ds())
      }), [os, Gs, us, ks, Es, Ks, cs, Ds, ys]), (0, ns.useEffect)((() => {
        var ss;
        if (!os) return;
        const ws = new ResizeObserver((() => {
          bs() || Ds()
        }));
        for (const Gs of os.querySelectorAll(`[${Ts.h}]`)) ws.observe(Gs);
        return null === (ss = os.fonts) || void 0 === ss || ss.ready.then(Ds), () => {
          ws.disconnect()
        }
      }), [os, Ds, bs, Es]), {
        doc: os,
        boxes: Us.boxes,
        pieces: Us.pieces,
        insets: xs,
        keysAbove: ks,
        ready: Ms,
        settled: Cs
      }
    }
    const jG = ["Above", "Below", "Left", "Right"];

    function bG(ss, ws, Gs, us, ns) {
      const cs = Gs[ss],
        Es = (cs.left + cs.right) / 2,
        Ks = (cs.top + cs.bottom) / 2,
        bs = (7.5 * ws.length + 14) / us,
        os = 18 / us,
        Zs = {
          Above: {
            left: Es - bs / 2,
            top: cs.top - os,
            right: Es + bs / 2,
            bottom: cs.top
          },
          Below: {
            left: Es - bs / 2,
            top: cs.bottom,
            right: Es + bs / 2,
            bottom: cs.bottom + os
          },
          Left: {
            left: cs.left - bs,
            top: Ks - os / 2,
            right: cs.left,
            bottom: Ks + os / 2
          },
          Right: {
            left: cs.right,
            top: Ks - os / 2,
            right: cs.right + bs,
            bottom: Ks + os / 2
          }
        },
        Us = GG(Gs, ss),
        Ps = {
          left: 0,
          top: 0,
          right: ns.width,
          bottom: ns.height
        };
      return jG[(0, As.u)(jG.map((ss => Zs[ss])), Us, {
        bounds: Ps
      })]
    }

    function oG() {
      const [ss, ws] = (0, Ns.e)();
      return (0, ns.useMemo)((() => ({
        width: ss,
        height: ws
      })), [ss, ws])
    }

    function ZG(ss) {
      var ws;
      const {
        layout: Gs,
        orientation: cs,
        selected: Es,
        onSelect: Ks,
        onMove: os,
        canMove: Zs,
        actionButtons: Us,
        joystickFixed: Ps,
        presence: xs,
        keyNames: ks,
        maxHeight: Qs,
        fill: Ms = !1,
        apiRef: ls
      } = ss, {
        t: Cs
      } = (0, us.B)(), ms = oG(), rs = (null !== (ws = (0, qs.f)("maxAuraLevel")) && void 0 !== ws ? ws : 0) > 0, Ds = Gs.hudLayouts[cs], ys = (0, ns.useRef)(null), zs = (0, ns.useRef)(null), Os = (0, ns.useRef)(null), Is = (0, ns.useRef)(null), es = (0, ns.useRef)(null), Bs = (0, ns.useRef)(null), hs = (0, Xs.e)(ys).width, Ss = Ms ? 1 : hs > 0 ? (0, As.z)(hs, ms.width, ms.height, Qs) : 0, ts = (0, ns.useRef)((() => !1)), Rs = (0, ns.useCallback)((() => ts.current()), []), Ws = `${Us}:${Ps}:${rs}`, {
        doc: Vs,
        boxes: Ls,
        pieces: ps,
        insets: vs,
        keysAbove: Ys,
        ready: fs,
        settled: Ns
      } = KG(Os, {
        layout: Gs,
        orientation: cs,
        viewport: ms,
        replicaKey: Ws,
        joystickFixed: Ps,
        busy: Rs
      }), ww = (0, ns.useCallback)((function(ss) {
        Vs && function(ss, ws, Gs, us, ns) {
          hw(document, ss, ws, Gs, us), "shop" === ns ? EG(ss) : (0, wG.c)(ss)
        }(Vs, ss, cs, Ps, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
      }), [Vs, cs, Ps]), Gw = (0, ns.useCallback)((ss => {
        if (!Vs || !Ns) return null;
        ww(ss);
        const ws = EG(Vs),
          Gs = function(ss, ws) {
            let {
              boxes: Gs,
              pieces: us,
              pairHome: ns
            } = ss;
            const cs = us.find((ss => Ts.k.has(ss.id)));
            if (!cs || !ns) return Gs;
            const Es = (0, As.b)(ns),
              Ks = ws(cs.id),
              bs = pw(cs.box) / Ks / 2,
              os = (cs.box.bottom - cs.box.top) / Ks / 2;
            return {
              ...Gs,
              inventory: {
                left: Es.x - bs,
                top: Es.y - os,
                right: Es.x + bs,
                bottom: Es.y + os
              }
            }
          }(nG(Vs), (ws => (0, Fs.x)(ss, cs, ws)[2]));
        return {
          boxes: Gs,
          keysAbove: ws,
          shopAlone: JG(Vs)
        }
      }), [Vs, Ns, ww, cs]), uw = (0, ns.useRef)(null), nw = (0, ns.useRef)(null), Ew = (0, ns.useRef)(Gs);
      Ew.current = Gs;
      const Jw = (0, ns.useCallback)((() => {
        null !== uw.current && (cancelAnimationFrame(uw.current), uw.current = null)
      }), []);
      (0, ns.useEffect)((() => Jw), [Gs, Jw]);
      const Kw = (0, ns.useRef)(-1 / 0),
        {
          lockable: jw
        } = ss,
        bw = (0, ns.useCallback)((function(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (ww(ss, ws), Kw.current = performance.now(), !Ns || 0 === Gs.hudLayouts[cs].hudLocked.length) return;
          const us = Gs;
          Jw(), uw.current = requestAnimationFrame((() => {
            var Gs;
            if (uw.current = null, Ew.current !== us) return;
            const ns = (null === (Gs = nw.current) || void 0 === Gs ? void 0 : Gs.from) === us ? nw.current.measured : Gw(us);
            ns && (nw.current = {
              from: us,
              measured: ns
            }), ww(ns ? Yw(us, ss, cs, ms, Gw, {
              canKeep: jw,
              passes: 1,
              before: ns
            }) : ss, ws)
          }))
        }), [ww, Ns, Gs, cs, ms, Gw, jw, Jw]),
        ow = iw({
          preview: (ss, ws) => {
            ws ? bw((0, Fs.fb)(Gs, cs, ss, ws), ss) : (Jw(), ww(Gs, ss))
          },
          stageRef: zs,
          ringRef: Is,
          centreLineRef: es,
          snapCentre: Gs.hudSnapCentre,
          ready: Ns,
          measure: ss => {
            const ws = Vs && fs ? nG(Vs).boxes[ss] : void 0;
            return ws && (0, As.i)(ws, ms.width, ms.height) ? ws : null
          },
          k: Ss,
          viewport: ms,
          boxes: Ls,
          pieces: ps,
          selected: Es,
          insets: vs,
          layout: Ds,
          canMove: Zs,
          onSelect: Ks,
          onMove: (ss, ws, Gs) => {
            Jw(), os(ss, ws, Gs)
          }
        });
      (0, ns.useLayoutEffect)((() => {
        ts.current = ow.busy
      }), [ow.busy]);
      const Zw = (0, ns.useRef)([]),
        Uw = (0, ns.useRef)(Ds.hudElements);
      (0, ns.useEffect)((() => {
        for (const ns of Object.keys(Ds.hudElements)) {
          var ss, ws, Gs, us;
          (null !== (ss = null === (ws = Ds.hudElements[ns]) || void 0 === ws ? void 0 : ws[2]) && void 0 !== ss ? ss : 1) > (null !== (Gs = null === (us = Uw.current[ns]) || void 0 === us ? void 0 : us[2]) && void 0 !== Gs ? Gs : 1) && Zs(ns) && !(0, is.y)(ns, Ds.hudElements[ns]) && Zw.current.push(...(0, Ts.y)(ns, Ys, Zs))
        }
        Uw.current = Ds.hudElements
      }), [Ds.hudElements, Zs, Ys]), (0, ns.useEffect)((() => {
        if (!fs) return;
        const ss = (0, As.D)(ms.width, ms.height, vs);
        for (const Gs of (0, Ts.u)(Zw.current.splice(0), Ls, ss, Zs)) {
          const us = Ls[Gs];
          if (!us || ow.busy() || !(0, As.i)(us, ms.width, ms.height)) continue;
          const ns = (0, As.H)(us, ss);
          if (0 !== ns.x || 0 !== ns.y) {
            var ws;
            const [ss, us] = null !== (ws = Ds.hudElements[Gs]) && void 0 !== ws ? ws : [0, 0];
            os(Gs, ss + ns.x / ms.width, us + ns.y / ms.height)
          }
        }
      }), [Ls, fs]), (0, ns.useImperativeHandle)(ls, (() => ({
        setScale: (ss, ws) => {
          bw((0, Fs.fb)(Gs, cs, ss, {
            scale: ws
          }))
        },
        setKeyStyle: ss => {
          ww({
            ...Gs,
            ...ss
          })
        },
        keepLocks: (ss, ws) => (Jw(), Yw(ss, ws, cs, ms, Gw, {
          canKeep: jw
        })),
        setSafe: ss => {
          const ws = (0, sw.y)(ss, ms.width, ms.height, tw(null !== Vs && void 0 !== Vs ? Vs : document));
          bw((0, Fs.lb)(Gs, cs, ss)), Bs.current && (Bs.current.style.inset = ws.map((ss => ss * Ss + "px")).join(" "))
        }
      })), [ww, bw, Gw, Jw, jw, Vs, Gs, cs, ms, Ss]);
      const Pw = (0, Fs.m)(Ds.hudElements),
        xw = Es ? Ls[Es] : void 0,
        qw = Es ? (0, Ts.r)(Es, Us, Cs, ks) : "",
        kw = (0, rw.l)(ms.width, ms.height),
        Qw = Es ? (0, ds.d)(Es, ps, Ds, kw) : [],
        Mw = new Set((0, is.u)(Ds.hudElements)),
        Cw = (0, is.J)(Ds, (0, is.F)(xs.rowIcons)).state,
        gw = Qw.join(),
        Dw = (0, ns.useRef)(ss.onReady);
      Dw.current = ss.onReady, (0, ns.useEffect)((() => {
        var ss;
        null === (ss = Dw.current) || void 0 === ss || ss.call(Dw, Ns)
      }), [Ns]);
      const yw = (0, ns.useRef)(ss.onMeasured);
      (0, ns.useLayoutEffect)((() => {
        yw.current = ss.onMeasured
      }));
      const Fw = (0, ns.useRef)({
          layout: null,
          input: "",
          caps: {}
        }),
        zw = [uG(ps), ms.width, ms.height, vs.top, vs.right, vs.bottom, vs.left, fs, Ws].join("|");
      (0, ns.useEffect)((() => {
        const ss = gw ? gw.split(",") : [],
          ws = () => {
            var ws;
            null === (ws = yw.current) || void 0 === ws || ws.call(yw, Ls, ss, Fw.current.caps)
          };
        let Gs;
        const us = () => {
          const ss = Ew.current;
          if (!Vs || ss === Fw.current.layout && zw === Fw.current.input) return !1;
          const ns = Kw.current + 250 - performance.now();
          return ss === Fw.current.layout && (ns > 0 || Rs()) ? (Gs = setTimeout((() => {
            us() && ws()
          }), Math.max(ns, 62.5)), !1) : (Fw.current = {
            layout: ss,
            input: zw,
            caps: {
              hotbar: Ww(Vs, mw),
              cluster: cG(Vs, (0, As.D)(ms.width, ms.height, vs), mw)
            }
          }, !0)
        };
        return us(), ws(), () => {
          clearTimeout(Gs)
        }
      }), [Ls, gw, Vs, ms, vs, zw, Rs]);
      const Ow = ss => ({
        left: ss.left * Ss,
        top: ss.top * Ss,
        width: (ss.right - ss.left) * Ss,
        height: (ss.bottom - ss.top) * Ss
      });
      return (0, gs.jsx)("div", {
        ref: ys,
        className: bs()("HudPreviewBox", {
          Fill: Ms
        }),
        style: {
          height: ms.height * Ss
        },
        children: (0, gs.jsxs)("div", {
          ref: zs,
          className: "HudPreviewStage",
          style: {
            width: ms.width * Ss,
            height: ms.height * Ss
          },
          children: [(0, gs.jsx)("iframe", {
            ref: Os,
            className: "HudPreviewFrame",
            title: Cs("hudLayout:preview"),
            "aria-hidden": !0,
            tabIndex: -1,
            style: {
              width: ms.width,
              height: ms.height,
              transform: `scale(${Ss})`
            }
          }), Vs && (0, as.createPortal)((0, gs.jsx)(lw, {
            presence: xs,
            portraitPhone: kw,
            hidden: Pw,
            actionButtons: Us,
            joystickFixed: Ps,
            keysAbove: Ys,
            auraBar: rs,
            trayState: Cw,
            moved: Mw
          }), Vs.body), (0, gs.jsxs)("div", {
            className: "HudPreviewOverlay",
            ...ow.handlers,
            children: [(0, gs.jsx)("div", {
              ref: Bs,
              className: "HudPreviewSafeZone",
              style: {
                top: vs.top * Ss,
                right: vs.right * Ss,
                bottom: vs.bottom * Ss,
                left: vs.left * Ss
              }
            }), ps.map(((ss, ws) => {
              let {
                id: Gs,
                box: us
              } = ss;
              return (0, gs.jsx)("div", {
                className: "HudPreviewHandle",
                style: Ow((0, As.s)(us, 40 / Ss))
              }, `${Gs}:${ws}`)
            })), Ds.hudLocked.map((ss => {
              const ws = Ls[ss];
              return ws && (0, gs.jsx)("span", {
                className: "HudPreviewLockBadge",
                style: {
                  left: ws.right * Ss,
                  top: ws.top * Ss
                },
                children: (0, gs.jsx)(Hs.e, {
                  name: "lock"
                })
              }, ss)
            })), (0, gs.jsx)("div", {
              ref: es,
              className: "HudPreviewCentreLine",
              style: {
                left: ms.width / 2 * Ss
              }
            }), Es && xw && (0, gs.jsx)("div", {
              ref: Is,
              className: bs()("HudPreviewRing", {
                Fixed: !Zs(Es),
                Overlap: Qw.length > 0
              }),
              style: Ow(xw),
              children: (0, gs.jsx)("span", {
                className: bs()("HudPreviewRingLabel", bG(Es, qw, Ls, Ss, ms)),
                children: qw
              })
            })]
          })]
        })
      })
    }
    var UG = Gs(5111);
    const PG = "hudFullScreen";

    function xG(ss) {
      let {
        onScale: ws,
        onHidden: Gs,
        onReset: cs,
        locked: Es,
        lockable: Ks,
        onLocked: bs,
        onClose: Zs,
        ...Us
      } = ss;
      const {
        t: Ps
      } = (0, us.B)(), xs = (0, ns.useRef)(null);
      (0, fs.m)("popup", xs, Zs),
      function(ss) {
        const ws = (0, ns.useRef)(ss);
        ws.current = ss, (0, ns.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [PG]: !0
          }, "");
          let ss = !1;
          const Gs = () => {
            ss = !0, ws.current()
          };
          return window.addEventListener("popstate", Gs), () => {
            var ws;
            window.removeEventListener("popstate", Gs), !ss && null !== (ws = window.history.state) && void 0 !== ws && ws[PG] && window.history.back()
          }
        }), [])
      }(Zs), (0, ns.useEffect)((() => {
        function ss(ss) {
          "Escape" === ss.key && (ss.stopPropagation(), Zs())
        }
        return window.addEventListener("keydown", ss, !0), () => {
          window.removeEventListener("keydown", ss, !0)
        }
      }), [Zs]);
      const {
        selected: qs
      } = Us, ks = (0, ns.useRef)(null), Qs = (0, ns.useRef)(null), [Ms, ls] = (0, ns.useState)(!1);
      (0, UG.c)(Qs, !Ms);
      const [Cs, ms] = (0, ns.useState)(null), [rs, Ds] = (0, ns.useState)([]), [ys, Fs] = Cw(), zs = (0, ns.useRef)(Us.selected);
      zs.current = Us.selected;
      const Os = (0, ns.useRef)({}),
        Is = (0, ns.useCallback)((() => {
          const ss = ks.current;
          ss && ms(function(ss, ws, Gs) {
            var us;
            const {
              innerWidth: ns,
              innerHeight: cs
            } = window, Es = ss.offsetWidth, Ks = ss.offsetHeight, bs = Math.max(Sw()[0], 6), os = [];
            for (const Ps of [bs, .2 * cs, .5 * cs - Ks / 2, .33 * cs])
              for (const ss of [.5, .3, .7]) os.push({
                left: Math.max(0, Math.min(ns - Es - 6, Math.max(6, ns * ss - Es / 2))),
                top: Ps
              });
            const Zs = os.map((ss => ({
                left: ss.left - 6,
                top: ss.top - 6,
                right: ss.left + Es + 6,
                bottom: ss.top + Ks + 6
              }))),
              Us = GG(ws, Gs);
            return os[(0, As.u)(Zs, Us, {
              avoid: Gs && null !== (us = ws[Gs]) && void 0 !== us ? us : null
            })]
          }(ss, Os.current, zs.current))
        }), []),
        es = (0, ns.useCallback)(((ss, ws, Gs) => {
          Ds(ws), Fs(Gs), Os.current = ss, Is()
        }), [Is, Fs]);
      return (0, ns.useLayoutEffect)(Is, [Us.selected, Is]), (0, as.createPortal)((0, gs.jsxs)("div", {
        ref: xs,
        className: "HudFullScreenEditor",
        children: [(0, gs.jsx)(ZG, {
          ...Us,
          maxHeight: window.innerHeight,
          fill: !0,
          onMeasured: es,
          onReady: ls,
          lockable: Ks
        }), (0, gs.jsxs)("div", {
          ref: ks,
          className: "HudFullScreenToolbar",
          style: null === Cs ? void 0 : {
            left: Cs.left,
            top: Cs.top,
            transform: "none"
          },
          children: [(0, gs.jsx)("div", {
            ref: Qs,
            className: "HudFullScreenControls",
            children: (0, gs.jsx)(gw, {
              selected: qs,
              layout: Us.layout.hudLayouts[Us.orientation],
              actionButtons: Us.actionButtons,
              keyNames: Us.keyNames,
              overlaps: rs,
              scaleCaps: ys,
              onScale: ws,
              onHidden: Gs,
              onReset: cs,
              locked: Es,
              lockable: Ks,
              onLocked: bs,
              joystickFixed: Us.joystickFixed
            })
          }), (0, gs.jsx)(os.h, {
            className: "HudFullScreenDone",
            onClick: Zs,
            padDefaultFocus: !0,
            children: Ps("hudLayout:done")
          })]
        })]
      }), document.body)
    }
    var qG = Gs(11491);
    const kG = [{
      colour: Gs(3952).d,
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

    function QG(ss) {
      let {
        colour: ws,
        previewApi: Gs
      } = ss;
      const {
        t: cs
      } = (0, us.B)(), [Es, Ks] = (0, ns.useState)(null), bs = (0, ns.useRef)(null), os = (0, ns.useRef)(), Zs = (0, ns.useRef)(!1), Us = (0, ns.useCallback)((() => {
        clearTimeout(os.current), null !== bs.current && ((0, Fs.U)(bs.current), bs.current = null)
      }), []);
      return (0, ns.useEffect)((() => Us), [Us]), (0, gs.jsx)(qG.b, {
        label: cs("hudLayout:keyColour"),
        value: null !== Es && void 0 !== Es ? Es : ws,
        swatches: kG.map((ss => ({
          colour: ss.colour,
          label: cs(`hudLayout:keyColour_${ss.name}`)
        }))),
        customLabel: cs("hudLayout:keyColourCustom"),
        onChange: ss => {
          var ws;
          bs.current = ss, Ks(ss), null === (ws = Gs.current) || void 0 === ws || ws.setKeyStyle({
            hudKeyColour: ss
          }), clearTimeout(os.current), os.current = setTimeout((() => {
            Us(), Ks(null)
          }), 250), Zs.current || (Zs.current = !0, (0, Ds.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: "colour"
          }))
        }
      })
    }
    const MG = ss => `${Math.round(100*ss)}%`;

    function lG(ss) {
      let {
        info: ws,
        tuple: Gs,
        props: ns
      } = ss;
      const {
        t: cs
      } = (0, us.B)();
      return (0, gs.jsx)(xs.k, {
        name: cs("hudLayout:size"),
        min: Fs.h,
        max: Fs.e,
        step: mw,
        initValue: Gs[2],
        disabled: ns.locked.has(ws.id),
        selectableMax: ns.scaleCaps[ws.id],
        cappedNote: cs("hudLayout:sizeCapped"),
        format: MG,
        onChange: ss => {
          ns.onScalePreview(ws.id, ss)
        },
        onChangeComplete: ss => {
          ns.onScale(ws.id, ss)
        }
      })
    }

    function CG(ss) {
      const {
        t: ws
      } = (0, us.B)(), {
        present: Gs,
        elements: cs,
        selected: Es,
        onSelect: Ks,
        onHidden: os,
        onReset: Zs,
        note: Us,
        actionButtons: Ps,
        keyNames: xs,
        sizeBesidePreview: qs,
        locked: ks,
        lockable: Qs,
        onLocked: Ms
      } = ss, {
        rowIconsOpen: ls,
        onRowIconsOpen: Cs
      } = ss, ms = (0, ns.useRef)(null), rs = null !== Es && (ls || !(0, Fs.P)(Es));
      return (0, ns.useEffect)((() => {
        var ss;
        const ws = Es ? null === (ss = ms.current) || void 0 === ss ? void 0 : ss.querySelector(`[data-hud-row="${Es}"]`) : null;
        if (!ws) return;
        const Gs = ws.closest(".SettingsMenuRight"),
          us = performance.now();
        let ns = null;
        const cs = () => {
            clearInterval(bs), null === Gs || void 0 === Gs || Gs.removeEventListener("scroll", Ks)
          },
          Ks = () => {
            Nw() || cs()
          },
          bs = setInterval((() => {
            const ss = performance.now();
            ss - us > 1500 ? cs() : Nw() ? ns = null : null === ns ? ns = ss : ss - ns >= 150 && (cs(), function(ss) {
              var ws;
              const Gs = ss.closest(".SettingsMenuRight"),
                us = null === (ws = ss.closest(".HudLayoutSettings")) || void 0 === ws ? void 0 : ws.querySelector(".HudLayoutPreviewBox");
              if (!Gs || !us) return;
              const ns = us.getBoundingClientRect().bottom + 8,
                cs = Gs.getBoundingClientRect().bottom - 8,
                Es = ss.getBoundingClientRect();
              Es.top < ns ? Gs.scrollBy({
                top: Es.top - ns,
                behavior: "smooth"
              }) : Es.bottom > cs && Gs.scrollBy({
                top: Math.min(Es.bottom - cs, Es.top - ns),
                behavior: "smooth"
              })
            }(ws))
          }), 50);
        return null === Gs || void 0 === Gs || Gs.addEventListener("scroll", Ks, {
          passive: !0
        }), cs
      }), [Es, rs]), (0, gs.jsx)("div", {
        ref: ms,
        className: "SettingBoxGroup HudElementList",
        children: Ts.j.filter((ss => Gs.has(ss.id) && (ls || !(0, Fs.P)(ss.id)))).map((Gs => {
          const us = (0, Fs.B)(cs, Gs.id),
            ns = (0, Fs.o)(cs, Gs.id),
            ms = Gs.id === Es,
            rs = !qs,
            Ds = Us(Gs.id, ms);
          return (0, gs.jsxs)("div", {
            "data-hud-row": Gs.id,
            className: bs()("SettingBox HudElementRow", {
              Open: ms,
              Hidden: ns,
              Child: void 0 !== Gs.parent,
              Grandchild: (0, Ts.n)(Gs.id).length > 1
            }),
            children: [(0, gs.jsxs)("div", {
              className: "HudElementRowHead",
              children: [(0, gs.jsx)("button", {
                type: "button",
                className: "HudElementRowName",
                "aria-expanded": rs ? ms : void 0,
                onClick: () => {
                  Ks(Gs.id)
                },
                children: (0, gs.jsxs)("span", {
                  className: "HudElementRowLabel",
                  children: [(0, Ts.r)(Gs.id, Ps, ws, xs), 1 !== us[2] && !(ms && rs) && (0, gs.jsxs)(gs.Fragment, {
                    children: [" ", (0, gs.jsx)("span", {
                      className: "HudElementRowSize",
                      children: MG(us[2])
                    })]
                  }), rs && (0, gs.jsxs)(gs.Fragment, {
                    children: [" ", (0, gs.jsx)("span", {
                      className: "HudElementRowChevron",
                      children: "\u25be"
                    })]
                  })]
                })
              }), (0, gs.jsx)(Rs, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: Gs.id,
                actionButtons: Ps,
                keyNames: xs,
                locked: ks.has(Gs.id),
                lockable: Qs(Gs.id),
                onLocked: Ms
              }), "menu" === Gs.id && (0, gs.jsx)(Ws, {
                className: "HudElementRowIcon",
                open: ls,
                name: (0, Ts.r)(Gs.id, Ps, ws, xs),
                onToggle: Cs
              }), "menu" !== Gs.id && (0, gs.jsx)(Ss, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: Gs.id,
                elements: cs,
                actionButtons: Ps,
                keyNames: xs,
                onHidden: os
              }), (0, gs.jsx)(ts, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                onlyWhenMoved: !0,
                locked: ks.has(Gs.id),
                id: Gs.id,
                elements: cs,
                actionButtons: Ps,
                keyNames: xs,
                onReset: Zs
              })]
            }), ms && rs && (0, gs.jsx)(lG, {
              info: Gs,
              tuple: us,
              props: ss
            }), Ds && (0, gs.jsx)("div", {
              className: "HudElementNote",
              children: Ds
            })]
          }, Gs.id)
        }))
      })
    }

    function mG(ss) {
      let {
        preview: ws,
        quick: Gs,
        onFullScreen: cs,
        resting: Es,
        onSidePanel: Ks
      } = ss;
      const {
        t: bs
      } = (0, us.B)(), Zs = oG(), Us = (0, ns.useRef)(null), {
        width: Ps
      } = (0, Xs.e)(Us), xs = Math.floor(Zs.width * Math.min(1, ws.maxHeight / Zs.height)), qs = Ps - xs - 12, ks = qs >= 130, Qs = Ps > 0;
      (0, ns.useEffect)((() => {
        Qs && Ks(ks)
      }), [Qs, ks, Ks]);
      const Ms = (0, As.z)(ks ? xs : Ps, Zs.width, Zs.height, ws.maxHeight),
        ls = Es ? (0, gs.jsx)("div", {
          className: "HudPreviewResting",
          style: {
            height: Zs.height * Ms
          }
        }) : (0, gs.jsx)(ZG, {
          ...ws
        }),
        Cs = ss => (0, gs.jsxs)(os.cb, {
          className: "HudLayoutFullScreenButton",
          ariaLabel: bs("hudLayout:fullScreen"),
          analyticsClick: {
            id: "hud_layout.full_screen"
          },
          onClick: cs,
          children: [(0, gs.jsx)(Hs.e, {
            name: "expand"
          }), ss && (0, gs.jsx)("span", {
            children: bs("hudLayout:fullScreen")
          })]
        });
      return (0, gs.jsxs)("div", {
        ref: Us,
        className: "SettingBox HudLayoutPreviewBox",
        children: [Ps > 0 && ks && (0, gs.jsxs)("div", {
          className: "HudLayoutPreviewRow",
          children: [(0, gs.jsx)("div", {
            style: {
              width: xs
            },
            children: ls
          }), (0, gs.jsx)("div", {
            className: "HudLayoutSidePanel",
            children: (0, gs.jsx)(gw, {
              selected: ws.selected,
              ...Gs,
              joystickFixed: ws.joystickFixed,
              extra: Cs(!ws.selected || qs >= 278)
            })
          })]
        }), Ps > 0 && !ks && (0, gs.jsxs)(gs.Fragment, {
          children: [ls, (0, gs.jsx)("div", {
            className: "HudLayoutCornerButton",
            children: Cs(!1)
          })]
        })]
      })
    }
    var gG = Gs(6184),
      rG = Gs(3947),
      DG = Gs(3864);
    const yG = ss => {
      const ws = sw.r * ("sides" === ss ? window.innerWidth : window.innerHeight);
      return Math.min(64, 2 * Math.floor(ws / 2))
    };

    function FG(ss, ws, Gs) {
      const [us, ns, cs, Es] = ss;
      return "sides" === ws ? [us, Gs, cs, Gs] : [Gs, ns, Gs, Es]
    }
    const zG = [null, null, null, null],
      OG = ss => `${ss}px`;

    function IG(ss) {
      let {
        safe: ws,
        onPreview: Gs,
        onCommit: cs
      } = ss;
      const {
        t: Es
      } = (0, us.B)(), Ks = (0, sw.y)(null !== ws && void 0 !== ws ? ws : zG, window.innerWidth, window.innerHeight, tw(document).map(Math.round)), bs = (0, ns.useRef)(null !== ws && void 0 !== ws ? ws : zG);
      bs.current = null !== ws && void 0 !== ws ? ws : zG;
      const Zs = ss => {
        const ws = Math.min(yG(ss), "sides" === ss ? Math.max(Ks[1], Ks[3]) : Math.max(Ks[0], Ks[2]));
        return (0, gs.jsx)(xs.k, {
          name: Es("sides" === ss ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
          min: 0,
          max: yG(ss),
          step: 2,
          initValue: ws,
          format: OG,
          onChange: ws => {
            Gs(FG(bs.current, ss, ws))
          },
          onChangeComplete: us => {
            if (us === ws) return void Gs(bs.current);
            const ns = FG(bs.current, ss, us);
            bs.current = ns, cs(ns), (0, Ds.reportAnalyticsClick)({
              id: "hud_layout.safe_zone",
              value: ss
            })
          }
        })
      };
      return (0, gs.jsxs)("div", {
        className: "SettingBoxGroup HudSafeZone",
        children: [(0, gs.jsxs)("div", {
          className: "SettingBox HudSafeZoneHeader",
          children: [(0, gs.jsx)("div", {
            children: Es("hudLayout:safeZone")
          }), (0, gs.jsx)(os.cb, {
            active: null === ws,
            pressed: null === ws,
            onClick: () => {
              cs(null)
            },
            children: Es("hudLayout:safeZoneAuto")
          })]
        }), Zs("sides"), Zs("ends")]
      })
    }
    const eG = {
      cluster: "hudLayout:clusterNote",
      inventory: "hudLayout:inventoryNote",
      menu: "hudLayout:menuNote",
      sprint: "hudLayout:sprintNote",
      effects: "hudLayout:effectsNote",
      zoom: "hudLayout:zoomNote",
      drop: "hudLayout:dropNote"
    };

    function BG() {
      const {
        t: ss
      } = (0, us.B)(), ws = (0, Fs.bb)(), {
        clientEscMenuOptions: Gs
      } = (0, Zs.t)(["clientEscMenuOptions"]), cs = (0, zs.i)(), Es = ws.hudLayouts[cs], [Ks, bs] = (0, ns.useState)(null), {
        rowIconsOpen: Us,
        onRowIconsOpen: Ps,
        select: qs
      } = function(ss, ws) {
        const [Gs, us] = (0, ns.useState)((() => Fs.F.some((ws => void 0 !== ss.hudElements[ws] || ss.hudLocked.includes(ws))))), cs = (0, ns.useCallback)((ss => {
          ws(ss), (0, Fs.P)(ss) && us(!0)
        }), [ws]);
        return {
          rowIconsOpen: Gs,
          onRowIconsOpen: us,
          select: cs
        }
      }(Es, bs), [ks, Qs] = (0, ns.useState)([]), [Ms, ls] = (0, ns.useState)(null), [Cs, ms] = Cw(), rs = (0, ns.useCallback)(((ss, ws, Gs) => {
        Qs(ws), ms(Gs);
        const us = Object.keys(ss);
        ls((ss => (null === ss || void 0 === ss ? void 0 : ss.size) === us.length && us.every((ws => ss.has(ws))) ? ss : new Set(us)))
      }), [ms]), {
        gameState: ys
      } = (0, Zs.t)(["gameState"]), Os = (0, rG.h)(), es = (0, DG.r)(), [Bs] = (0, ns.useState)((() => {
        var ss, ws, Gs, us;
        return "inGame" === ys ? (0, uw.A)(document, Os, {
          rightOfCamera: null !== (ss = null === (ws = es.rightOfCamera) || void 0 === ws ? void 0 : ws.icon) && void 0 !== ss ? ss : null,
          leftEnd: null !== (Gs = null === (us = es.leftEnd) || void 0 === us ? void 0 : us.icon) && void 0 !== Gs ? Gs : null
        }) : uw.e
      })), Hs = (0, ns.useRef)(null), hs = (0, ns.useRef)(null), Ss = function(ss) {
        const [ws, Gs] = (0, ns.useState)((() => .4 * window.innerHeight));
        return (0, ns.useLayoutEffect)((() => {
          var ws;
          const us = null === (ws = ss.current) || void 0 === ws ? void 0 : ws.closest(".SettingsMenuRight");
          if (!us) return;
          const ns = () => {
            const ss = us.clientHeight < HG ? .4 : .5;
            Gs(Math.max(80, us.clientHeight * ss - 24))
          };
          ns();
          const cs = new ResizeObserver(ns);
          return cs.observe(us), () => {
            cs.disconnect()
          }
        }), [ss]), ws
      }(hs), ts = (0, gG.s)(Gs.joystickMode), Rs = Gs.touchActionButtons, Ws = (0, ns.useMemo)((() => (0, uw.z)(Bs, Rs)), [Bs, Rs]), Vs = (0, ns.useMemo)((() => new Set((0, uw.y)(Bs, Rs).map((ss => uw.i[ss])))), [Bs, Rs]);
      (0, ns.useEffect)((() => {
        (0, Ds.reportAnalyticsClick)({
          id: "hud_layout.open"
        })
      }), []);
      const [Ls, ps] = (0, ns.useState)(!1), [as, fs] = (0, ns.useState)(!1), Ns = (0, ns.useRef)(null);
      (0, UG.c)(Ns, !as);
      const [Xs, As] = (0, ns.useState)(!1), ds = (0, ns.useCallback)((() => {
        As(!1)
      }), []), sw = (0, ns.useMemo)((() => new Set(Es.hudLocked)), [Es.hudLocked]), ww = ss => {
        var ws, Gs;
        const us = (0, Fs.l)(),
          ns = ss(us);
        (0, Fs.Z)(null !== (ws = null === (Gs = Hs.current) || void 0 === Gs ? void 0 : Gs.keepLocks(us, ns)) && void 0 !== ws ? ws : ns)
      }, Gw = (ss, ws) => {
        ww((Gs => (0, Fs.fb)(Gs, cs, ss, ws)))
      }, nw = (ss, ws, Gs) => {
        Gw(ss, {
          dx: ws,
          dy: Gs
        }), (0, Ds.reportAnalyticsClick)({
          id: "hud_layout.edit",
          value: `move:${ss}`
        })
      }, Ew = (ss, ws) => {
        ww((Gs => (0, Fs.jb)(Gs, cs, ss, ws)))
      }, Jw = ss => ("joystick" !== ss || ts) && !(0, is.y)(ss, Es.hudElements[ss]), Kw = ss => ("joystick" !== ss || ts) && !sw.has(ss), jw = new Set(Ts.j.map((ss => ss.id)).filter((ss => {
        const ws = (0, Fs.P)(ss) && !Bs.rowIcons.includes(ss) || Fs.r[ss].hiddenByDefault && !(0, uw.w)(Bs, ss);
        return null === Ms || Ms.has(ss) || (0, Fs.o)(Es.hudElements, ss) && !ws
      }))), bw = {
        present: jw,
        actionButtons: Rs,
        keyNames: Ws,
        scaleCaps: Cs,
        sizeBesidePreview: Ls,
        elements: Es.hudElements,
        selected: Ks,
        onSelect: qs,
        rowIconsOpen: Us,
        onRowIconsOpen: Ps,
        onScalePreview: (ss, ws) => {
          var Gs;
          null === (Gs = Hs.current) || void 0 === Gs || Gs.setScale(ss, ws)
        },
        onScale: (ss, ws) => {
          Gw(ss, {
            scale: ws
          }), (0, Ds.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `size:${ss}`
          })
        },
        onHidden: (ss, ws) => {
          Gw(ss, {
            hidden: ws
          }), (0, Ds.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `${ws?"hide":"show"}:${ss}`
          })
        },
        onReset: ss => {
          Gw(ss, Fs.b)
        },
        locked: sw,
        lockable: Jw,
        onLocked: Ew,
        note: (ws, Gs) => {
          const us = Gs && ks.length > 0 ? ss("hudLayout:overlapsNote", {
            names: (0, Ts.p)(ks, Rs, ss, Ws)
          }) : null;
          if (Gs && vs(ws, ts)) return (0, gs.jsxs)(gs.Fragment, {
            children: [us && (0, gs.jsx)("span", {
              children: us
            }), (0, gs.jsx)("span", {
              children: ss("hudLayout:floatingJoystickNote")
            }), !Ls && (0, gs.jsx)(Ys, {})]
          });
          if (us) return us;
          const ns = Gs && sw.has(ws) ? ss("hudLayout:lockedNote") : null,
            cs = Gs && Vs.has(ws) ? ss("hudLayout:contextSlotNote") : null;
          if (ns || cs) return (0, gs.jsxs)(gs.Fragment, {
            children: [ns && (0, gs.jsx)("span", {
              children: ns
            }), cs && (0, gs.jsx)("span", {
              children: cs
            })]
          });
          if (Gs && (0, is.y)(ws, Es.hudElements[ws]) && Kw(ws)) return ss("hudLayout:rowIconNote");
          const Ks = eG[ws];
          return Gs && Ks ? ss(Ks) : (0, Ts.t)(ws) && (0, Fs.o)(Es.hudElements, ws) ? ss("hudLayout:inventoryHiddenNote", {
            name: (0, Ts.r)(ws, Rs, ss, Ws)
          }) : null
        }
      };
      return (0, gs.jsxs)("div", {
        ref: hs,
        className: "HudLayoutSettings",
        children: [(0, gs.jsxs)("div", {
          ref: Ns,
          className: "HudLayoutBody",
          children: [(0, gs.jsx)("div", {
            className: "HudLayoutOrientation",
            children: ss("landscape" === cs ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
          }), (0, gs.jsx)(mG, {
            preview: {
              layout: ws,
              orientation: cs,
              selected: Ks,
              onSelect: qs,
              onMove: nw,
              canMove: Kw,
              actionButtons: Rs,
              joystickFixed: ts,
              presence: Bs,
              keyNames: Ws,
              maxHeight: Ss,
              apiRef: Hs,
              onMeasured: rs,
              onReady: fs,
              lockable: Jw
            },
            quick: {
              layout: Es,
              actionButtons: Rs,
              keyNames: Ws,
              scaleCaps: Cs,
              overlaps: ks,
              onScale: bw.onScale,
              onHidden: bw.onHidden,
              onReset: bw.onReset,
              locked: sw,
              lockable: Jw,
              onLocked: Ew
            },
            onFullScreen: () => {
              As(!0)
            },
            resting: Xs,
            onSidePanel: ps
          }), Xs && (0, gs.jsx)(xG, {
            layout: ws,
            orientation: cs,
            selected: Ks,
            onSelect: qs,
            onMove: nw,
            canMove: Kw,
            actionButtons: Rs,
            joystickFixed: ts,
            presence: Bs,
            keyNames: Ws,
            onScale: bw.onScale,
            onHidden: bw.onHidden,
            onReset: bw.onReset,
            locked: sw,
            lockable: Jw,
            onLocked: Ew,
            apiRef: Hs,
            onClose: ds
          }), (0, gs.jsx)(IG, {
            safe: Es.hudSafe,
            onCommit: ss => {
              ww((ws => (0, Fs.lb)(ws, cs, ss)))
            },
            onPreview: ss => {
              var ws;
              null === (ws = Hs.current) || void 0 === ws || ws.setSafe(ss)
            }
          }), (0, gs.jsx)(xs.d, {
            label: ss("hudLayout:snapCentre"),
            checked: ws.hudSnapCentre,
            onClick: ss => {
              (0, Fs.Y)(ss)
            },
            circleInfoText: ss("hudLayout:snapCentreInfo")
          }), (0, gs.jsx)(CG, {
            ...bw
          }), (0, gs.jsx)(xs.h, {
            label: ss("hudLayout:shape"),
            options: Fs.G.map((ws => ({
              value: ws,
              label: ss(`hudLayout:shape_${ws}`)
            }))),
            value: ws.hudShape,
            onChange: ss => {
              ww((ws => ({
                ...ws,
                hudShape: ss
              }))), (0, Ds.reportAnalyticsClick)({
                id: "hud_layout.shape",
                value: ss
              })
            }
          }), (0, gs.jsx)(xs.k, {
            name: ss("hudLayout:opacity"),
            min: Fs.d,
            max: 1,
            step: .05,
            initValue: ws.hudKeyOpacity,
            format: ss => `${Math.round(100*ss)}%`,
            circleInfoText: ss("hudLayout:opacityInfo"),
            onChange: ss => {
              var ws;
              null === (ws = Hs.current) || void 0 === ws || ws.setKeyStyle({
                hudKeyOpacity: ss
              })
            },
            onChangeComplete: ss => {
              (0, Fs.V)(ss), (0, Ds.reportAnalyticsClick)({
                id: "hud_layout.edit",
                value: "opacity"
              })
            }
          }), (0, gs.jsx)(QG, {
            colour: ws.hudKeyColour,
            previewApi: Hs
          })]
        }), (0, gs.jsx)(os.X, {
          className: "HudLayoutResetAll",
          analyticsClick: {
            id: "hud_layout.reset_all"
          },
          onClick: () => {
            !async function() {
              const ss = Is.NotificationProvider.showPromptPopup({
                title: "hudLayout:resetAllTitle",
                subtitle: "hudLayout:resetAllSubtitle",
                confirmText: "hudLayout:resetAllConfirm",
                cancelText: "general:cancel",
                destructive: !0
              });
              !0 === await ss.getResult() && (0, Fs.Q)()
            }()
          },
          children: ss("hudLayout:resetAll")
        })]
      })
    }
    const HG = 350;
    const TG = [function() {
      const {
        t: ss
      } = (0, us.B)(), [ws, Gs] = (0, ns.useState)(!1), cs = (0, ns.useRef)(null);
      return (0, ns.useEffect)((() => {
        var ss;
        ws && (null === (ss = cs.current) || void 0 === ss || ss.scrollIntoView({
          block: "start",
          behavior: "smooth"
        }))
      }), [ws]), (0, gs.jsxs)("div", {
        className: "HudLayoutSection",
        children: [(0, gs.jsx)(es.c, {
          ref: cs,
          icon: "arrows-up-down-left-right",
          title: ss("hudLayout:title"),
          sub: ss("hudLayout:entrySub"),
          expanded: ws,
          onClick: () => {
            Gs(!ws)
          }
        }), ws && (0, gs.jsx)(BG, {})]
      })
    }, function() {
      const {
        t: ss
      } = (0, us.B)(), {
        gameState: ws
      } = (0, Zs.t)(["gameState"]), Gs = (0, ys.m)((0, qs.i)("runningSpeed"), (0, qs.i)("walkingSpeed")), ns = !(0, Fs.o)((0, zs.h)().hudElements, "sprint");
      return "inGame" !== ws || Gs ? (0, gs.jsx)(xs.d, {
        label: ss("touchSettings:sprintKey"),
        checked: ns,
        onClick: ss => {
          (0, Fs.R)("sprint", !ss), (0, Ds.reportAnalyticsClick)({
            id: "touch_settings.sprint_key",
            value: ss ? "show" : "hide"
          })
        },
        circleInfoText: ss("touchSettings:sprintKeyInfo")
      }) : null
    }, function() {
      const {
        t: ss
      } = (0, us.B)(), {
        joystickMode: ws,
        touchSpeedCurve: Gs,
        autorun: ns,
        jumpLock: cs,
        touchEdgeGuard: Es
      } = (0, Zs.t)(["clientEscMenuOptions"]).clientEscMenuOptions;
      return (0, gs.jsxs)(gs.Fragment, {
        children: [(0, gs.jsx)(xs.h, {
          label: ss("settingsMenu:joystick"),
          options: ms.Bb.map((ws => ({
            value: ws,
            label: ss(rs[ws])
          }))),
          value: ws,
          onChange: ss => {
            Zs.e.setClientEscMenuOptions({
              joystickMode: ss
            })
          },
          circleInfoText: ss("settingsMenu:joystickInfo")
        }), (0, gs.jsx)(xs.d, {
          label: ss("settingsMenu:preciseWalking"),
          checked: Gs,
          onClick: ss => {
            Zs.e.setClientEscMenuOptions({
              touchSpeedCurve: ss
            })
          },
          circleInfoText: ss("settingsMenu:preciseWalkingInfo")
        }), (0, gs.jsx)(xs.d, {
          label: ss("settingsMenu:autoRun"),
          checked: ns,
          onClick: ss => {
            Zs.e.setClientEscMenuOptions({
              autorun: ss
            })
          },
          circleInfoText: ss("settingsMenu:autoRunInfo")
        }), (0, gs.jsx)(xs.d, {
          label: ss("settingsMenu:jumpLock"),
          checked: cs,
          onClick: ss => {
            Zs.e.setClientEscMenuOptions({
              jumpLock: ss
            })
          },
          circleInfoText: ss("settingsMenu:jumpLockInfo")
        }), (0, gs.jsx)(xs.d, {
          label: ss("touchSettings:stopAtEdges"),
          checked: Es,
          onClick: ss => {
            Zs.e.setClientEscMenuOptions({
              touchEdgeGuard: ss
            })
          },
          circleInfoText: ss("touchSettings:stopAtEdgesInfo")
        })]
      })
    }, function() {
      return (0, gs.jsx)(Cs.c, {})
    }, function() {
      const {
        t: ss
      } = (0, us.B)(), {
        clientEscMenuOptions: ws
      } = (0, Zs.t)(["clientEscMenuOptions"]);
      return (0, Os.d)() ? (0, gs.jsx)(xs.d, {
        label: ss("settingsMenu:vibration"),
        checked: ws.vibration,
        onClick: ss => {
          Zs.e.setClientEscMenuOptions({
            vibration: ss
          })
        },
        circleInfoText: ss("settingsMenu:vibrationInfo")
      }) : null
    }];

    function hG() {
      return (0, gs.jsx)(gs.Fragment, {
        children: TG.map(((ss, ws) => (0, gs.jsx)(ss, {}, ws)))
      })
    }
    var SG = Gs(11317),
      tG = Gs(11314),
      RG = Gs(2034);

    function WG() {
      const {
        t: ss
      } = (0, us.B)(), ws = (0, SG.q)(), Gs = tG.d.filter((ss => void 0 !== ws[ss])).length;
      return (0, gs.jsx)("div", {
        className: "ControlsContainer QuickChatPhrasesSection",
        children: (0, gs.jsxs)(vG, {
          title: ss("quickChat:settingsTitle"),
          defaultOpen: !1,
          children: [tG.d.map(((ss, Gs) => (0, gs.jsx)(VG, {
            phraseKey: ss,
            number: Gs + 1,
            custom: ws[ss]
          }, ss))), Gs > 1 && (0, gs.jsx)(os.X, {
            className: "QuickChatPhrasesResetAll",
            onClick: SG.f,
            children: ss("quickChat:resetAll")
          })]
        })
      })
    }

    function VG(ss) {
      let {
        phraseKey: ws,
        number: Gs,
        custom: cs
      } = ss;
      const {
        t: Es
      } = (0, us.B)(), Ks = Es(ws), bs = null !== cs && void 0 !== cs ? cs : Ks, Zs = (0, ns.useRef)(null);
      return (0, ns.useEffect)((() => {
        const ss = Zs.current;
        return () => {
          var Gs;
          ss && (null !== (Gs = (0, SG.e)()[ws]) && void 0 !== Gs ? Gs : Ks) === bs && (0, SG.n)(ws, ss.value, Ks)
        }
      }), [ws, Ks, bs]), (0, gs.jsxs)("div", {
        className: "ControlRow QuickChatPhraseRow",
        children: [(0, gs.jsx)(RG.c, {
          domRef: Zs,
          className: "QuickChatPhraseInput",
          defaultValue: bs,
          maxLength: Gw.sd,
          ariaLabel: Es("quickChat:phraseNumber", {
            number: Gs
          }),
          onEnter: () => {
            var ss;
            null === (ss = Zs.current) || void 0 === ss || ss.blur()
          },
          onBlur: () => {
            var ss;
            const Gs = Zs.current;
            Gs && ((0, SG.n)(ws, Gs.value, Ks), Gs.value = null !== (ss = (0, SG.e)()[ws]) && void 0 !== ss ? ss : Ks)
          }
        }, bs), (0, gs.jsx)(os.cb, {
          className: "QuickChatPhraseReset",
          disabled: void 0 === cs,
          ariaLabel: Es("quickChat:resetPhrase", {
            number: Gs
          }),
          onClick: () => {
            (0, SG.j)(ws)
          },
          children: (0, gs.jsx)(Hs.e, {
            name: "rotate-left"
          })
        })]
      })
    }
    var LG = Gs(6110);

    function pG() {
      const {
        t: ss
      } = (0, us.B)(), {
        isTouchScreen: ws,
        clientEscMenuOptions: Gs,
        gameState: Es
      } = (0, Zs.t)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), Ks = (0, qs.i)("ezBridging"), bs = (0, qs.i)("ezTowering"), Qs = "inGame" !== Es || !0 === Ks, Ms = (0, ks.c)(), Cs = null !== Ms && ("inGame" !== Es || !0 === bs), [, ms] = (0, ns.useReducer)((ss => ss + 1), 0), rs = (0, ls.i)(), [Ds, ys] = (0, ns.useState)(LG.h);
      return (0, gs.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [rs && (0, gs.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, gs.jsx)("div", {
            children: ss("controller:settingsControlsNote")
          }), (0, gs.jsx)(os.cb, {
            onClick: () => {
              Zs.e.set({
                openSettingsCategory: "controller"
              })
            },
            children: ss("controller:settingsOpenController")
          })]
        }), (0, Us.isTouchscreen)() && !(0, Us.isMobile)() ? (0, gs.jsx)(gs.Fragment, {
          children: (0, gs.jsx)(xs.d, {
            label: ss("settingsMenu:useTouchControls"),
            checked: Ds,
            onClick: ss => {
              (0, LG.d)(ss), ys(ss)
            }
          })
        }) : null, ws && (0, gs.jsx)(hG, {}), (ws || rs) && (0, gs.jsx)(WG, {}), Qs && (0, gs.jsx)(xs.d, {
          label: ss("settingsMenu:ezBridging"),
          checked: Gs.ezBridging,
          onClick: ss => {
            Zs.e.setClientEscMenuOptions({
              ezBridging: ss
            })
          },
          circleInfoText: ss("settingsMenu:ezBridgingInfo")
        }), Cs && (0, gs.jsx)(xs.d, {
          label: ss("settingsMenu:ezTowering"),
          checked: Gs.ezTowering,
          onClick: ss => {
            Zs.e.setClientEscMenuOptions({
              ezTowering: ss
            })
          },
          circleInfoText: ss("jump" === Ms ? "ezTowering:jumpInfo" : "settingsMenu:ezToweringInfo")
        }), (0, gs.jsx)(xs.d, {
          label: ss("settingsMenu:crouchToggle"),
          checked: Gs.crouchIsToggle,
          onClick: ss => {
            Zs.e.setClientEscMenuOptions({
              crouchIsToggle: ss
            })
          },
          circleInfoText: ss("settingsMenu:crouchToggleInfo")
        }), (0, gs.jsx)(xs.d, {
          label: ss("settingsMenu:hideUiToggle"),
          checked: Gs.hideUiIsToggle,
          onClick: ss => {
            Zs.e.setClientEscMenuOptions({
              hideUiIsToggle: ss
            })
          },
          circleInfoText: ss("settingsMenu:hideUiToggleInfo")
        }), "mouseOnly" !== (0, Ps.b)() && (0, gs.jsx)(xs.k, {
          name: ss("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: Gs.touchscreenSensitivity,
          onChange: ss => {
            Zs.e.setClientEscMenuOptions({
              touchscreenSensitivity: ss
            })
          }
        }), !(0, Us.isMobile)() && (0, gs.jsx)(xs.k, {
          name: ss("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: Gs.mouseSensitivity,
          onChange: ss => {
            Zs.e.setClientEscMenuOptions({
              mouseSensitivity: ss
            })
          }
        }), !(0, Us.isMobile)() && (0, gs.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, gs.jsx)("div", {
            className: "SliderText",
            children: ss("settingsMenu:keyBindings")
          }), cs.e.map((ws => (0, gs.jsx)(vG, {
            title: ss(ws.name.translationKey, ws.name.params),
            defaultOpen: cs.f.has(ws.id),
            children: ws.actions.map((ss => (0, gs.jsx)(YG, {
              noaAction: ss,
              forceUpdate: ms,
              clashesWith: ws.clashesWith,
              showPadGlyph: rs
            }, ss)))
          }, ws.name.translationKey))), (0, gs.jsx)(os.X, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, cs.A)(), ms()
            },
            children: ss("controls:resetBindings")
          })]
        })]
      })
    }

    function vG(ss) {
      let {
        title: ws,
        defaultOpen: Gs,
        children: us
      } = ss;
      const [cs, Es] = (0, ns.useState)(Gs);
      return (0, gs.jsxs)("div", {
        className: bs()("ControlsSection", {
          Collapsed: !cs
        }),
        children: [(0, gs.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            Es(!cs)
          },
          children: [(0, gs.jsx)("div", {
            className: "ControlsSectionTitle",
            children: ws
          }), (0, gs.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), cs && (0, gs.jsx)("div", {
          className: "ControlsSectionRows",
          children: us
        })]
      })
    }

    function YG(ss) {
      let {
        noaAction: ws,
        forceUpdate: Gs,
        clashesWith: Ks,
        showPadGlyph: Zs
      } = ss;
      const {
        t: Us
      } = (0, us.B)(), Ps = (0, Ms.e)(ws), [xs, qs] = (0, ns.useState)(!1), [ks, ls] = (0, ns.useState)("controls:clickToEnterNewBinding"), [Cs, ms] = (0, ns.useState)(null), [rs, Ds] = (0, ns.useState)(null), ys = (0, ns.useRef)(null);
      (0, ns.useEffect)((() => {
        xs && ys.current && ys.current.focus()
      }), [xs]);
      const Fs = cs.q[ws].filter((ss => Es.j[ss]));
      let zs = null;
      const Os = [],
        Is = Ks.flatMap((ss => {
          var ws, Gs;
          return null !== (ws = null === (Gs = cs.e.find((ws => ws.id === ss))) || void 0 === Gs ? void 0 : Gs.actions) && void 0 !== ws ? ws : []
        }));
      for (const us of Is) {
        if (us === ws) continue;
        const ss = cs.q[us];
        for (const ws of ss) Fs.includes(ws) && Os.push(Us(cs.u[us].translationKey, cs.u[us].params))
      }
      Os.length > 0 && (zs = Us("controls:sharedBindingsWarning") + " ", zs += Os.join(", "));
      const es = () => {
          qs(!1), ms(null), ls("controls:clickToEnterNewBinding"), Ds(null)
        },
        Bs = () => "BindingInput_" + ws;
      return (0, gs.jsxs)("div", {
        className: bs()("ControlRow", {
          WarningBorder: null !== zs
        }),
        children: [(0, gs.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, gs.jsxs)("div", {
            className: "ControlName",
            children: [Us(cs.u[ws].translationKey, cs.u[ws].params), Zs && Ps && (0, gs.jsx)(Qs.d, {
              glyph: Ps,
              className: "ControlPadGlyph"
            })]
          }), (0, gs.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, gs.jsxs)("div", {
              className: "ControlBindingsList",
              children: [Fs.map((ss => (0, gs.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, gs.jsx)("div", {
                  children: (0, cs.k)(ss)
                }), (0, gs.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const us = (0, cs.x)(ws, ss);
                    us.isError() ? Ds(us.asError().message) : Ds(null), Gs()
                  },
                  children: "\xd7"
                })]
              }, ss))), !xs && (0, gs.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                onClick: () => {
                  qs(!0), Ds(null)
                },
                children: (0, gs.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), xs && (0, gs.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, gs.jsxs)("div", {
                className: "InputContainer",
                children: [(0, gs.jsx)("div", {
                  className: "InputOverlay",
                  children: Cs ? (0, cs.k)(Cs) : (0, gs.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: Us(ks)
                  })
                }), (0, gs.jsx)("input", {
                  ref: ys,
                  id: Bs(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: ss => {
                    if ("Escape" === ss.code) return es(), ss.preventDefault(), void ss.stopPropagation();
                    const ws = ss.code;
                    Es.d.includes(ws) ? (Ds(null), ms(ws)) : (Ds("controls:keyIsReserved"), ms(null)), ss.preventDefault(), ss.stopPropagation()
                  },
                  onMouseDown: ss => {
                    const ws = "Mouse" + (ss.button + 1);
                    document.activeElement && document.activeElement.id === Bs() ? Es.d.includes(ws) ? (Ds(null), ms(ws)) : (Ds("controls:keyIsReserved"), ms(null)) : ls("controls:enterNewBinding"), ss.stopPropagation()
                  },
                  onBlur: () => {
                    ls("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, gs.jsx)(os.h, {
                onPointerDown: ss => {
                  ss.preventDefault()
                },
                onClick: () => {
                  (0, cs.b)(ws, Cs), Gs(), es()
                },
                className: "ControlBindingAddButton",
                disabled: null === Cs,
                children: Us("general:add")
              }), (0, gs.jsx)("div", {
                className: "ControlBindingAddCancel",
                onClick: () => {
                  es()
                },
                children: "\xd7"
              })]
            }), rs && (0, gs.jsx)("div", {
              className: "ControlBindingError",
              children: Us(rs)
            })]
          })]
        }), zs && (0, gs.jsx)("div", {
          className: "ControlRowWarning",
          children: zs
        })]
      })
    }
  },
  11439: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Es
    });
    var us = Gs(67),
      ns = Gs(1656),
      cs = Gs(1481);
    const Es = (0, us.forwardRef)((function(ss, ws) {
      let {
        icon: Gs,
        title: us,
        sub: Es,
        expanded: Ks,
        onClick: bs
      } = ss;
      return (0, cs.jsxs)("button", {
        ref: ws,
        type: "button",
        className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
        "aria-expanded": Ks,
        onClick: bs,
        children: [(0, cs.jsx)(ns.e, {
          name: Gs,
          className: "FeaturedSettingsEntryIcon"
        }), (0, cs.jsxs)("span", {
          className: "FeaturedSettingsEntryText",
          children: [(0, cs.jsx)("span", {
            className: "FeaturedSettingsEntryTitle",
            children: us
          }), (0, cs.jsx)("span", {
            className: "FeaturedSettingsEntrySub",
            children: Es
          })]
        }), (0, cs.jsx)("span", {
          className: "FeaturedSettingsEntryChevron",
          children: "\u25be"
        })]
      })
    }))
  },
  11491: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Es
    });
    var us = Gs(1294),
      ns = Gs.n(us),
      cs = Gs(1481);

    function Es(ss) {
      let {
        label: ws,
        value: Gs,
        swatches: us,
        customLabel: Es,
        onChange: Ks
      } = ss;
      const bs = !us.some((ss => ss.colour === Gs));
      return (0, cs.jsxs)("div", {
        className: "SettingBox SettingsColourRow",
        children: [(0, cs.jsx)("div", {
          className: "SliderText",
          children: ws
        }), (0, cs.jsxs)("div", {
          className: "SettingsSwatches",
          role: "radiogroup",
          "aria-label": ws,
          children: [us.map((ss => (0, cs.jsx)("button", {
            type: "button",
            role: "radio",
            "aria-checked": ss.colour === Gs,
            "aria-label": ss.label,
            "data-pad-focusable": !0,
            className: ns()("SettingsSwatch", {
              Selected: ss.colour === Gs
            }),
            style: {
              background: ss.colour
            },
            onClick: () => {
              Ks(ss.colour)
            }
          }, ss.colour))), (0, cs.jsx)("label", {
            className: ns()("SettingsSwatch SettingsSwatchCustom", {
              Selected: bs
            }),
            style: bs ? {
              background: Gs
            } : void 0,
            title: Es,
            "data-pad-focusable": !0,
            children: (0, cs.jsx)("input", {
              type: "color",
              "aria-label": Es,
              value: Gs,
              onChange: ss => {
                Ks(ss.target.value)
              }
            })
          })]
        })]
      })
    }
  },
  11206: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Ms,
      h: () => Qs,
      j: () => Zs,
      k: () => ls,
      m: () => Cs,
      n: () => Ps
    });
    var us = Gs(2016),
      ns = Gs(2099);
    const cs = ss => ss >= 56320 && ss <= 57343,
      Es = ss => ss >= 55296 && ss <= 56319,
      Ks = (ss, ws) => ws >= 2 && cs(ss.charCodeAt(ws - 1)) && Es(ss.charCodeAt(ws - 2)) ? ws - 2 : Math.max(0, ws - 1),
      bs = (ss, ws) => {
        let Gs;
        var us, ns;
        return Gs = ss.start !== ss.end ? ws < 0 ? ss.start : ss.end : ws < 0 ? Ks(ss.value, ss.start) : (us = ss.value, (ns = ss.start) + 1 < us.length && Es(us.charCodeAt(ns)) && cs(us.charCodeAt(ns + 1)) ? ns + 2 : Math.min(us.length, ns + 1)), {
          value: ss.value,
          start: Gs,
          end: Gs
        }
      },
      os = ["text", "search", "url", "email", "tel", "password", "number"],
      Zs = ss => !(!(0, ns.e)(ss) || ss.isContentEditable || ss.hasAttribute("data-pad-no-osk")) && (ss instanceof HTMLTextAreaElement || ss instanceof HTMLInputElement && os.includes(ss.type)),
      Us = ss => null !== ss.selectionStart,
      Ps = ss => {
        var ws, Gs;
        const {
          value: us
        } = ss;
        return {
          value: us,
          start: null !== (ws = ss.selectionStart) && void 0 !== ws ? ws : us.length,
          end: null !== (Gs = ss.selectionEnd) && void 0 !== Gs ? Gs : us.length
        }
      },
      xs = (ss, ws, Gs) => {
        if (ss.readOnly) return;
        const ns = ss instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(ns, "value").set.call(ss, ws.value), Us(ss) && ss.setSelectionRange(ws.start, ws.end), (0, us.f)(ss, new InputEvent("input", {
          bubbles: !0,
          inputType: Gs
        }))
      };
    let qs = !1;
    const ks = (ss, ws) => !!document.execCommand(ss, !1, ws) || (qs || (qs = !0, console.warn(`execCommand("${ss}") failed; the on-screen keyboard is setting the value directly`)), !1),
      Qs = (ss, ws) => {
        ks("insertText", ws) || xs(ss, function(ss, ws) {
          let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
          const us = ss.value.slice(0, ss.start),
            ns = ss.value.slice(ss.end);
          let cs = Gs < 0 ? ws.length : Math.max(0, Gs - us.length - ns.length);
          cs > 0 && cs < ws.length && Es(ws.charCodeAt(cs - 1)) && cs--;
          const Ks = ws.slice(0, cs),
            bs = us.length + Ks.length;
          return {
            value: us + Ks + ns,
            start: bs,
            end: bs
          }
        }(Ps(ss), ws, ss.maxLength), "insertText")
      },
      Ms = ss => {
        ks("delete") || xs(ss, (ss => {
          const ws = ss.start === ss.end ? Ks(ss.value, ss.start) : ss.start;
          return {
            value: ss.value.slice(0, ws) + ss.value.slice(ss.end),
            start: ws,
            end: ws
          }
        })(Ps(ss)), "deleteContentBackward")
      },
      ls = (ss, ws) => {
        if (!Us(ss)) return;
        const Gs = bs(Ps(ss), ws);
        ss.setSelectionRange(Gs.start, Gs.end)
      },
      Cs = ss => {
        Us(ss) && 0 === ss.selectionStart && 0 === ss.selectionEnd && ss.setSelectionRange(ss.value.length, ss.value.length)
      }
  },
  11395: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => bs
    });
    var us = Gs(22),
      ns = Gs(2649),
      cs = Gs(1618),
      Es = Gs(1675),
      Ks = Gs(5996);
    const bs = async () => {
      if ((0, Es.n)()) {
        if (!0 !== await cs.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            destructive: !0
          }).getResult() || "inGame" !== us.e.get("gameState")) return
      }
      const ss = await (0, Ks.d)();
      "stay" !== ss && "inGame" === us.e.get("gameState") && ("save" === ss && (0, Ks.i)(), (0, ns.i)())
    }
  },
  11399: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => bs,
      f: () => cs,
      g: () => Es,
      i: () => ns,
      j: () => Ks
    });
    var us = Gs(2344);
    const ns = "controllerPadShopOpen",
      cs = ss => us.n.includes(ss),
      Es = ss => Object.values(ss).some((ss => !1 !== ss.canBuy && !ss.isRewardedAd)),
      Ks = (ss, ws, Gs) => {
        var us, ns, Es, Ks;
        const bs = ss.filter((ss => !cs(ss))),
          os = null !== ws && ss.includes(ws) ? ws : null;
        return null !== os && !cs(os) && Gs(os) ? os : null !== (us = null !== (ns = null !== (Es = null !== (Ks = bs.find(Gs)) && void 0 !== Ks ? Ks : bs[0]) && void 0 !== Es ? Es : os) && void 0 !== ns ? ns : ss[0]) && void 0 !== us ? us : null
      },
      bs = ss => ss.userInput || ss.isRewardedAd || "boolean" === typeof ss.isSelected ? null : JSON.stringify([ss.image, ss.cost, ss.currency, ss.amount, ss.customTitle, ss.buyButtonText, ss.description, ss.canBuy])
  },
  11417: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => os,
      i: () => Zs
    });
    var us = Gs(67),
      ns = Gs(1730),
      cs = Gs(2307),
      Es = Gs(1690),
      Ks = Gs(1710),
      bs = Gs(1481);
    const os = () => {
        const ss = (0, Es.o)();
        if ((0, us.useEffect)((() => {
            (0, Es.i)()
          }), []), !ss) return null;
        const {
          ControllerCategory: ws
        } = ss;
        return (0, bs.jsx)(Ks.d, {
          children: (0, bs.jsx)(ws, {})
        })
      },
      Zs = () => {
        var ss;
        const ws = (0, Es.o)(),
          [, Gs] = (0, us.useReducer)((ss => ss + 1), 0);
        return (0, ns.i)(cs.e, Gs), null !== (ss = null === ws || void 0 === ws ? void 0 : ws.hasActivePad()) && void 0 !== ss && ss
      }
  },
  11198: (ss, ws, Gs) => {
    Gs.d(ws, {
      C: () => zs,
      E: () => rs,
      I: () => Ds,
      K: () => Qs,
      L: () => bs,
      P: () => Zs,
      b: () => Ms,
      d: () => Fs,
      e: () => gs,
      i: () => ms,
      m: () => qs,
      o: () => ks,
      r: () => Ps,
      t: () => xs,
      x: () => ys,
      y: () => os
    });
    var us = Gs(25),
      ns = Gs(2016),
      cs = Gs(11204),
      Es = Gs(11206),
      Ks = Gs(2785);
    const bs = ss => (0, Es.j)(ss),
      os = ss => {
        const ws = ss.getBoundingClientRect();
        return {
          x: ws.left + ws.width / 2,
          y: ws.top + ws.height / 2
        }
      },
      Zs = (ss, ws, Gs) => ({
        bubbles: !0,
        cancelable: !0,
        composed: !0,
        view: window,
        clientX: ss.x,
        clientY: ss.y,
        screenX: ss.x,
        screenY: ss.y,
        button: ws,
        buttons: Gs,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: !0
      }),
      Us = (ss, ws) => {
        (0, ns.f)(ss, ws)
      },
      Ps = function(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const us = 0 === Gs ? 1 : 2;
        Us(ss, new PointerEvent("pointerdown", Zs(ws, Gs, us))), Us(ss, new MouseEvent("mousedown", Zs(ws, Gs, us)))
      },
      xs = function(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        Us(ss, new PointerEvent("pointerup", Zs(ws, Gs, 0))), Us(ss, new MouseEvent("mouseup", Zs(ws, Gs, 0)))
      },
      qs = function(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        Ps(ss, ws, Gs), xs(ss, ws, Gs), Us(ss, 0 === Gs ? new MouseEvent("click", Zs(ws, 0, 0)) : new MouseEvent("contextmenu", Zs(ws, 2, 0)))
      },
      ks = function(ss, ws, Gs) {
        let {
          leaveBelow: us = null,
          enterBelow: ns = null
        } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        if (ss !== ws) {
          if (null !== ss && void 0 !== ss && ss.isConnected) {
            const ns = {
              ...Zs(Gs, 0, 0),
              relatedTarget: ws
            };
            Us(ss, new PointerEvent("pointerout", ns)), Us(ss, new MouseEvent("mouseout", ns));
            const cs = ss => !!ws && ss.contains(ws) || !!us && ss.contains(us);
            for (let ws = ss; ws && !cs(ws); ws = ws.parentElement) Us(ws, new PointerEvent("pointerleave", {
              ...ns,
              bubbles: !1
            })), Us(ws, new MouseEvent("mouseleave", {
              ...ns,
              bubbles: !1
            }))
          }
          if (ws) {
            const us = {
              ...Zs(Gs, 0, 0),
              relatedTarget: ss
            };
            Us(ws, new PointerEvent("pointerover", us)), Us(ws, new MouseEvent("mouseover", us));
            const cs = [],
              Es = ws => !(null === ss || void 0 === ss || !ss.isConnected) && ws.contains(ss) || !!ns && ws.contains(ns);
            for (let ss = ws; ss && !Es(ss); ss = ss.parentElement) cs.push(ss);
            for (const ss of cs.reverse()) Us(ss, new PointerEvent("pointerenter", {
              ...us,
              bubbles: !1
            })), Us(ss, new MouseEvent("mouseenter", {
              ...us,
              bubbles: !1
            }));
            Us(ws, new PointerEvent("pointermove", Zs(Gs, 0, 0))), Us(ws, new MouseEvent("mousemove", Zs(Gs, 0, 0)))
          }
        } else ws && (Us(ws, new PointerEvent("pointermove", Zs(Gs, 0, 0))), Us(ws, new MouseEvent("mousemove", Zs(Gs, 0, 0))))
      },
      Qs = ss => {
        us.j.bo(cs.c, ss)
      },
      Ms = ss => {
        if (bs(ss)) return void Qs(ss);
        const ws = ss.hasAttribute("data-pad-focusable") ? ss.querySelector("a[href]") : null,
          Gs = null !== ws && void 0 !== ws ? ws : ss;
        qs(Gs, os(Gs))
      },
      ls = ".Dropdown-root.is-open",
      Cs = ss => {
        const ws = ss.querySelector(".Dropdown-control");
        return Ms(ws), ws
      },
      ms = ss => {
        var ws;
        const Gs = null !== (ws = ss.closest(ls)) && void 0 !== ws ? ws : ss.querySelector(ls);
        return Gs ? Cs(Gs) : null
      },
      gs = ss => {
        for (const ws of document.querySelectorAll(ls)) ws.contains(ss) || Cs(ws)
      },
      rs = ss => null !== ss.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
      Ds = ss => {
        const ws = ss ? document.elementFromPoint(ss.x, ss.y) : null;
        return !(null === ws || void 0 === ws || !ws.closest("[data-pad-repeat]"))
      },
      ys = ss => {
        var ws;
        return null !== (ws = [...ss.querySelectorAll("[data-pad-back]")].find(Ks.n)) && void 0 !== ws ? ws : null
      },
      Fs = ss => {
        const ws = ys(ss);
        return !!ws && (Ms(ws), !0)
      },
      zs = ss => {
        var ws, Gs, us, ns;
        return null !== (ws = null !== (Gs = null !== (us = ss.getAttribute("data-pad-key")) && void 0 !== us ? us : ss.getAttribute("href")) && void 0 !== Gs ? Gs : null === (ns = ss.querySelector("a[href]")) || void 0 === ns ? void 0 : ns.getAttribute("href")) && void 0 !== ws ? ws : null
      }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);