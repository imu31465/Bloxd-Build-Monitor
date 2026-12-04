export const id = 179;
export const ids = [179];
export const modules = {
  10924: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Xs
    });
    var fs = xs(16),
      Bs = xs(1418),
      Gs = xs(6799),
      Ys = xs(1518);

    function Xs(ss) {
      let {
        note: ds
      } = ss;
      const {
        t: xs
      } = (0, Bs.I)(), {
        clientEscMenuOptions: Xs
      } = (0, fs.o)(["clientEscMenuOptions"]);
      return (0, Ys.jsx)(Gs.e, {
        label: xs("touchSettings:actionButtons"),
        checked: Xs.touchActionButtons,
        onClick: ss => {
          fs.c.setClientEscMenuOptions({
            touchActionButtons: ss
          })
        },
        circleInfoText: xs("touchSettings:actionButtonsInfo"),
        note: ds
      })
    }
  },
  10916: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Qd,
      e: () => Id
    });
    var fs = xs(1418),
      Bs = xs(66),
      Gs = xs(2330),
      Ys = xs(2342),
      Xs = xs(1311),
      rs = xs.n(Xs),
      Es = xs(1774),
      qs = xs(16),
      Ns = xs(117),
      Ks = xs(788),
      ws = xs(6799),
      Ls = xs(3847),
      Vs = xs(910),
      Fs = xs(2348),
      is = xs(2355),
      Os = xs(10918),
      ps = xs(10924),
      us = xs(447),
      gs = xs(1518);
    const es = {
      floating: "settingsMenu:joystickFloating",
      fixed_shown: "settingsMenu:joystickFixed",
      fixed_hidden: "settingsMenu:joystickHidden"
    };
    var Rs = xs(1807),
      Ss = xs(10927),
      bs = xs(3887),
      Ws = xs(3951);
    var cs = xs(10929);
    var Hs = xs(1636),
      vs = xs(10938),
      Us = xs(1725),
      Ts = xs(1676),
      ys = xs(10947);

    function Zs(ss) {
      let {
        className: ds,
        keepPlace: xs
      } = ss;
      return xs ? (0, gs.jsx)("div", {
        className: rs()(ds, "Placeholder")
      }) : null
    }

    function Cs(ss) {
      let {
        id: ds,
        elements: xs,
        actionButtons: Bs,
        keyNames: Gs,
        className: Ys,
        keepPlace: Xs,
        onHidden: rs
      } = ss;
      const {
        t: qs
      } = (0, fs.I)();
      if (!ys.j[ds].hide) return (0, gs.jsx)(Zs, {
        className: Ys,
        keepPlace: Xs
      });
      const Ns = (0, bs.u)(xs, ds);
      return (0, gs.jsx)(Es.Z, {
        className: Ys,
        ariaLabel: qs(Ns ? "hudLayout:showElement" : "hudLayout:hideElement", {
          name: (0, ys.v)(ds, Bs, qs, Gs)
        }),
        pressed: !Ns,
        onClick: () => {
          rs(ds, !Ns)
        },
        children: (0, gs.jsx)(Ts.e, {
          name: Ns ? "eye-slash" : "eye"
        })
      })
    }

    function As(ss) {
      let {
        id: ds,
        elements: xs,
        actionButtons: Bs,
        keyNames: Gs,
        className: Ys,
        keepPlace: Xs,
        onlyWhenMoved: rs,
        locked: qs,
        onReset: Ns
      } = ss;
      const {
        t: Ks
      } = (0, fs.I)(), ws = ys.j[ds], Ls = (0, bs.P)(xs[ds]);
      return !ws.move && !ws.scale || rs && Ls ? (0, gs.jsx)(Zs, {
        className: Ys,
        keepPlace: Xs
      }) : (0, gs.jsx)(Es.Z, {
        className: Ys,
        disabled: Ls || qs,
        ariaLabel: Ks("hudLayout:resetElement", {
          name: (0, ys.v)(ds, Bs, Ks, Gs)
        }),
        analyticsClick: {
          id: "hud_layout.reset_element",
          value: ds
        },
        onClick: ss => {
          rs && os(ss.currentTarget), Ns(ds)
        },
        children: (0, gs.jsx)(Ts.e, {
          name: "rotate-left"
        })
      })
    }

    function zs(ss) {
      let {
        id: ds,
        actionButtons: xs,
        keyNames: Bs,
        className: Gs,
        keepPlace: Ys,
        locked: Xs,
        lockable: rs,
        onLocked: qs
      } = ss;
      const {
        t: Ns
      } = (0, fs.I)();
      return rs || Xs ? (0, gs.jsx)(Es.Z, {
        className: Gs,
        ariaLabel: Ns(Xs ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
          name: (0, ys.v)(ds, xs, Ns, Bs)
        }),
        pressed: Xs,
        active: Xs,
        analyticsClick: {
          id: "hud_layout.edit",
          value: `${Xs?"unlock":"lock"}:${ds}`
        },
        onClick: () => {
          qs(ds, !Xs)
        },
        children: (0, gs.jsx)(Ts.e, {
          name: Xs ? "lock" : "lock-open"
        })
      }) : (0, gs.jsx)(Zs, {
        className: Gs,
        keepPlace: Ys
      })
    }

    function as(ss) {
      let {
        className: ds,
        open: xs,
        name: Bs,
        onToggle: Gs
      } = ss;
      const {
        t: Ys
      } = (0, fs.I)();
      return (0, gs.jsx)(Es.Z, {
        className: ds,
        ariaLabel: Ys(xs ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
          name: Bs
        }),
        pressed: xs,
        analyticsClick: {
          id: "hud_layout.children",
          value: xs ? "close" : "open"
        },
        onClick: () => {
          Gs(!xs)
        },
        children: (0, gs.jsx)(Ts.e, {
          name: xs ? "angle-up" : "angle-down"
        })
      })
    }

    function ls(ss, ds) {
      var xs;
      ss.contains(document.activeElement) && ds.focus({
        preventScroll: !0
      }), null === (xs = (0, Us.f)()) || void 0 === xs || xs.handOverPadFocus(ss, ds)
    }

    function os(ss) {
      const ds = ss.closest("[data-hud-row]"),
        xs = null === ds || void 0 === ds ? void 0 : ds.querySelector(".HudElementRowName");
      return !(!ds || !xs) && (ls(ds, xs), !0)
    }
    const ms = "button:not(:disabled), [role=button]:not([aria-disabled='true'])";

    function Is(ss, ds) {
      return "joystick" === ss && !ds
    }

    function Qs() {
      const {
        t: ss
      } = (0, fs.I)();
      return (0, gs.jsx)(Es.Z, {
        className: "HudFixJoystickButton",
        analyticsClick: {
          id: "hud_layout.fix_joystick"
        },
        onClick: ss => {
          const ds = ss.currentTarget;
          if (!os(ds)) {
            const ss = function(ss) {
              var ds, xs;
              const fs = [ss.previousElementSibling, ss.nextElementSibling].find((ss => ss instanceof HTMLElement && ss.matches(ms)));
              return null !== (ds = null !== fs && void 0 !== fs ? fs : null === (xs = ss.closest(".HudLayoutSidePanel, .HudFullScreenToolbar")) || void 0 === xs ? void 0 : xs.querySelector(`:is(${ms}):not(.HudFixJoystickButton)`)) && void 0 !== ds ? ds : null
            }(ds);
            ss && ls(ds, ss)
          }
          qs.c.setClientEscMenuOptions({
            joystickMode: "fixed_shown"
          })
        },
        children: ss("hudLayout:fixJoystick")
      })
    }
    var ks = xs(88),
      Ps = xs(1501),
      ns = xs(4986),
      Ms = xs(4454),
      ts = xs(10951),
      hs = xs(10953),
      Ds = xs(3948),
      sj = xs(3953),
      jj = xs(5046),
      dj = xs(456),
      xj = xs(10955);
    const fj = ss => ({
      [ys.f]: ss
    });

    function Jj(ss) {
      let {
        id: ds,
        slot: xs,
        icon: fs,
        label: Gs,
        hidden: Ys,
        className: Xs,
        face: Es
      } = ss;
      const qs = (0, Bs.useRef)(null);
      return (0, Bs.useLayoutEffect)((() => {
        Es && qs.current && (0, xj.q)(qs.current, Es)
      }), [Es]), (0, gs.jsxs)("div", {
        className: rs()("TouchKeyHit", `TouchSlot${xs}`, Xs, {
          HudPreviewGhost: Ys.has(ds)
        }),
        ...fj(ds),
        children: [Es && (0, gs.jsx)("div", {
          ref: qs,
          className: rs()("TouchKey", {
            Labelled: Es.classList.contains("Labelled")
          })
        }), !Es && (0, gs.jsxs)("div", {
          className: rs()("TouchKey", {
            Labelled: void 0 !== Gs
          }),
          children: [fs && (0, gs.jsx)(Ts.e, {
            name: fs
          }), void 0 !== Gs && (0, gs.jsx)("span", {
            className: "TouchKeyLabel",
            children: Gs
          })]
        })]
      })
    }

    function Bj(ss) {
      let {
        item: ds,
        selected: xs
      } = ss;
      const fs = (0, Bs.useRef)(null);
      return (0, Bs.useLayoutEffect)((() => {
        fs.current && (0, xj.q)(fs.current, ds)
      }), [ds]), (0, gs.jsx)("div", {
        ref: fs,
        className: rs()("InvenItem", {
          Selected: xs
        })
      })
    }
    const Gj = {
        emotes: "face-smile",
        perspective: "video",
        scoreboard: "list",
        tasks: "bars",
        cosmetics: "shirt",
        invite: "user-plus",
        settings: "gear"
      },
      Yj = ss => void 0 === ss ? {} : {
        style: {
          "--parked": ss
        }
      };

    function Xj(ss) {
      let {
        id: ds,
        hidden: xs,
        parked: fs,
        unslotted: Bs = !1
      } = ss;
      return (0, gs.jsx)("div", {
        className: rs()("TopRightIcon", sj.o[ds], {
          HudPreviewGhost: xs.has(ds),
          [Ds.b]: void 0 !== fs,
          [Ds.f]: Bs
        }),
        ...Yj(fs),
        children: (0, gs.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          ...fj(ds),
          children: (0, gs.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, gs.jsx)(Ts.e, {
              name: Gj[ds]
            })
          })
        })
      })
    }

    function rj(ss) {
      let {
        portraitPhone: ds,
        icons: xs,
        pinnedIcons: fs,
        hidden: Gs,
        moved: Ys,
        trayState: Xs
      } = ss;
      const Es = ds ? (0, Ds.J)(xs) : [],
        qs = xs.filter((ss => "settings" === ss)),
        Ns = xs.filter((ss => "settings" !== ss && !Es.includes(ss))).reverse(),
        Ks = Es.length > 0 && "gone" === Xs,
        ws = [...qs, ...Ks ? ["tray"] : [], ...Ns].filter((ss => "tray" === ss || Gs.has(ss) && !Ys.has(ss))),
        Ls = ss => {
          const ds = ws.indexOf(ss);
          return ds < 0 ? void 0 : ds
        },
        Vs = (ss, ds) => (0, gs.jsx)(Xj, {
          id: ss,
          hidden: Gs,
          parked: ds ? Ls(ss) : void 0,
          unslotted: ds && Gs.has(ss) && Ys.has(ss)
        }, ss);
      return (0, gs.jsxs)("div", {
        className: rs()("TopRightIcons TouchInGame", {
          Column: ds
        }),
        children: [qs.map((ss => Vs(ss, !0))), Es.length > 0 && (0, gs.jsxs)("div", {
          className: rs()("TopRightIcon TopRightTrayToggle Open", {
            [Ds.b]: Ks
          }),
          ...Yj(Ls("tray")),
          children: [(0, gs.jsx)("div", {
            className: rs()("UiItemIcon SmallTextBold", {
              HudPreviewGhost: "filled" !== Xs
            }),
            children: (0, gs.jsx)("div", {
              className: "ScaleOnHover",
              children: (0, gs.jsx)(Ts.e, {
                name: "ellipsis"
              })
            })
          }), (0, gs.jsx)("div", {
            className: "TopRightTray",
            children: Es.map((ss => Vs(ss, !1)))
          })]
        }), Ns.map((ss => (0, gs.jsxs)(Bs.Fragment, {
          children: ["perspective" === ss && null !== fs.rightOfCamera && (0, gs.jsx)(Ej, {
            icon: fs.rightOfCamera
          }), Vs(ss, !0)]
        }, ss))), null !== fs.leftEnd && (0, gs.jsx)(Ej, {
          icon: fs.leftEnd
        })]
      })
    }

    function Ej(ss) {
      let {
        icon: ds
      } = ss;
      return (0, gs.jsx)("div", {
        className: "TopRightIcon",
        children: (0, gs.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          children: (0, gs.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, gs.jsx)(Ts.e, {
              name: ds
            })
          })
        })
      })
    }

    function qj(ss) {
      let {
        next: ds,
        hidden: xs
      } = ss;
      return (0, gs.jsx)("div", {
        className: rs()("HotBarArrow", ds ? "Next" : "Previous", {
          HudPreviewGhost: xs
        }),
        ...fj("arrows"),
        children: (0, gs.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          children: (0, gs.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, gs.jsx)(Ts.e, {
              name: ds ? "caret-right" : "caret-left"
            })
          })
        })
      })
    }

    function Nj() {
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
                      children: (0, gs.jsx)(Ts.e, {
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
                      children: (0, gs.jsx)(Ts.e, {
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
    const Kj = [{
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

    function wj(ss) {
      let {
        ghost: ds
      } = ss;
      const {
        t: xs
      } = (0, fs.I)();
      return (0, gs.jsx)("div", {
        className: rs()("EffectInfosWrapper", {
          HudPreviewGhost: ds
        }),
        ...fj("effects"),
        children: Kj.map((ss => {
          let {
            icon: ds,
            labelKey: fs,
            level: Bs,
            leftMs: Gs
          } = ss;
          return (0, gs.jsxs)("div", {
            className: "EffectInfo",
            children: [(0, gs.jsx)("span", {
              className: "EffectInfoIcon HudPreviewEffectIcon",
              children: (0, gs.jsx)(Ts.e, {
                name: ds
              })
            }), (0, gs.jsxs)("div", {
              className: rs()("EffectInfoRightSide", {
                Untimed: null === Gs
              }),
              children: [(0, gs.jsxs)("div", {
                className: "EffectInfoNameWrapper",
                children: [(0, gs.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: xs(fs)
                }), Bs > 1 && (0, gs.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: (0, dj.X)(Bs)
                })]
              }), null !== Gs && (0, gs.jsx)("div", {
                className: "EffectInfoDuration SmallTextLight",
                children: (0, dj.wb)(Gs)
              })]
            })]
          }, fs)
        }))
      })
    }
    const Lj = {
        J: "JumpKey",
        C: "CrouchKey"
      },
      Vj = {
        P: {
          icon: "crosshairs",
          labelKey: "touchKeys:scope"
        },
        X: {
          icon: "feather-pointed",
          labelKey: "touchKeys:fly"
        }
      },
      Fj = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      ij = {
        0: "swords",
        1: "hammer",
        2: "cube",
        3: "cubes",
        5: "cookie"
      };

    function Oj(ss) {
      let {
        presence: ds,
        portraitPhone: xs,
        hidden: Bs,
        actionButtons: Gs,
        joystickFixed: Ys,
        keysAbove: Xs,
        auraBar: Es,
        trayState: qs,
        moved: Ks
      } = ss;
      const {
        t: ws
      } = (0, fs.I)(), {
        faces: Ls,
        items: Vs
      } = ds, Fs = ss => ({
        HudPreviewGhost: (0, ys.C)(ss).some((ss => Bs.has(ss)))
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
              children: ws("hudLayout:previewGameName")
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
                children: [ws("hudLayout:previewChatLine"), ws("hudLayout:previewChatJoined", {
                  name: "Arthur"
                }), ws("hudLayout:previewChatJoined", {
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
                  className: rs()("ChatIconWrapper SmallTextLight", Fs("chat")),
                  ...fj("chat"),
                  children: (0, gs.jsx)(Ts.e, {
                    name: "comment-dots",
                    className: "ChatIcon"
                  })
                }), (0, gs.jsx)("div", {
                  className: "QuickChat",
                  children: (0, gs.jsx)("button", {
                    type: "button",
                    tabIndex: -1,
                    className: rs()("QuickChatIconWrapper SmallTextLight", Fs("quickChat")),
                    ...fj("quickChat"),
                    children: (0, gs.jsx)(Ts.e, {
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
                ...fj("menu"),
                children: (0, gs.jsx)(rj, {
                  portraitPhone: xs,
                  icons: ds.rowIcons,
                  pinnedIcons: ds.pinnedIcons,
                  hidden: Bs,
                  trayState: qs,
                  moved: Ks
                })
              })
            }), Ns.featureFlags.useSocialFeatures && (0, gs.jsx)("div", {
              className: "TopRightElementsRight",
              children: (0, gs.jsx)(Nj, {})
            })]
          })
        }), (0, gs.jsx)("div", {
          className: "HudPreviewCrosshair"
        }), (0, gs.jsx)("div", {
          className: "TouchInteractHit HudPreviewInteract",
          children: (0, gs.jsxs)("div", {
            className: "TouchInteractKey",
            ...fj("interact"),
            children: [(0, gs.jsx)("div", {
              className: "TouchInteractIcon",
              children: (0, gs.jsx)(Ts.e, {
                name: "hand-back-point-up"
              })
            }), (0, gs.jsx)("div", {
              children: ws("hudLayout:previewInteract")
            })]
          })
        }), (0, gs.jsx)("div", {
          className: "BottomCentre",
          children: (0, gs.jsxs)("div", {
            className: "BottomElements",
            children: [(0, gs.jsx)("div", {
              className: "BottomLeftElements Touch",
              children: (0, gs.jsx)(wj, {
                ghost: Bs.has("effects")
              })
            }), (0, gs.jsxs)("div", {
              className: "BottomMiddleElements",
              children: [(0, gs.jsx)("div", {
                className: "BottomScreenStatBarList",
                ...fj("hotbar"),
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
                      children: [(0, gs.jsx)(Ts.e, {
                        name: "heart"
                      }), " 80/100"]
                    })]
                  })
                })
              }), Es && (0, gs.jsxs)("div", {
                className: "AuraBarWrapper",
                children: [(0, gs.jsxs)("div", {
                  className: "AuraBarLabel SmallTextBold",
                  children: [(0, gs.jsx)("img", {
                    className: "AuraBarLabelImage",
                    src: (0, jj.f)("glint"),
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
                  className: rs()("HotBarContainer Touch", {
                    KeysAbove: Xs
                  }),
                  children: (0, gs.jsxs)("div", {
                    className: "HotBar",
                    ...fj("hotbar"),
                    children: [(0, gs.jsxs)("div", {
                      className: rs()("TouchInventoryKeys", {
                        NoAuraBar: !Es
                      }),
                      children: [(0, gs.jsx)("div", {
                        className: rs()("TouchInventoryKey ShopKey", Fs("shop"), {
                          Hidden: !ds.shop
                        }),
                        ...fj("shop"),
                        children: (0, gs.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, gs.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, gs.jsx)(Ts.e, {
                              name: "cart-shopping"
                            })
                          })
                        })
                      }), (0, gs.jsx)("div", {
                        className: rs()("TouchInventoryKey BagKey", Fs("bag"), {
                          Hidden: !ds.bag
                        }),
                        ...fj("bag"),
                        children: (0, gs.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, gs.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, gs.jsx)(Ts.e, {
                              name: "backpack"
                            })
                          })
                        })
                      })]
                    }), (0, gs.jsx)(qj, {
                      next: !1,
                      hidden: Bs.has("arrows")
                    }), (0, gs.jsxs)("div", {
                      className: "HotBarGameItemsContainer",
                      children: [null !== Vs && Vs.map(((ss, ds) => (0, gs.jsx)(Bj, {
                        item: ss,
                        selected: ss.classList.contains("Selected")
                      }, ds))), null === Vs && Fj.map((ss => {
                        const ds = ij[ss];
                        return (0, gs.jsx)("div", {
                          className: rs()("InvenItem", {
                            Selected: 0 === ss
                          }),
                          children: ds && (0, gs.jsx)("div", {
                            className: "HudPreviewItem",
                            children: (0, gs.jsx)(Ts.e, {
                              name: ds
                            })
                          })
                        }, ss)
                      }))]
                    }), (0, gs.jsx)(qj, {
                      next: !0,
                      hidden: Bs.has("arrows")
                    })]
                  })
                })
              })]
            }), (0, gs.jsx)("div", {
              className: "BottomRightElements",
              children: (0, gs.jsxs)("div", {
                className: "TouchComponentsButtons",
                children: [null !== Ls && xj.k.map((ss => {
                  const ds = Ls[ss];
                  return ds && (0, gs.jsx)(Jj, {
                    id: xj.h[ss],
                    slot: ss,
                    face: ds,
                    className: Lj[ss],
                    hidden: Bs
                  }, ss)
                })), (0, xj.v)(ds, Gs).map((ss => (0, gs.jsx)(Jj, {
                  id: xj.h[ss],
                  slot: ss,
                  icon: Vj[ss].icon,
                  label: ws(Vj[ss].labelKey),
                  className: "HudPreviewContextSlot",
                  hidden: Bs
                }, ss))), null === Ls && (0, gs.jsxs)(gs.Fragment, {
                  children: [(0, gs.jsx)(Jj, {
                    id: "jump",
                    slot: "J",
                    icon: "arrow-up-from-line",
                    className: "JumpKey",
                    hidden: Bs
                  }), (0, gs.jsx)(Jj, {
                    id: "crouch",
                    slot: "C",
                    icon: "arrow-down-to-line",
                    className: "CrouchKey",
                    hidden: Bs
                  }), Gs && (0, gs.jsxs)(gs.Fragment, {
                    children: [(0, gs.jsx)(Jj, {
                      id: "attack",
                      slot: "A",
                      icon: "swords",
                      hidden: Bs
                    }), (0, gs.jsx)(Jj, {
                      id: "use",
                      slot: "U",
                      icon: "hand-back-point-up",
                      hidden: Bs
                    })]
                  }), (0, xj.m)(Gs).map((ss => (0, gs.jsx)(Jj, {
                    id: xj.h[ss],
                    slot: ss,
                    icon: Vj[ss].icon,
                    label: ws(Vj[ss].labelKey),
                    hidden: Bs
                  }, ss))), (0, gs.jsx)(Jj, {
                    id: "game",
                    slot: "G",
                    icon: "bolt",
                    hidden: Bs
                  }), (0, gs.jsx)(Jj, {
                    id: "zoom",
                    slot: "Z",
                    icon: "magnifying-glass-plus",
                    hidden: Bs
                  }), (0, gs.jsx)(Jj, {
                    id: "drop",
                    slot: "D",
                    icon: "hand-holding-box",
                    hidden: Bs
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
              className: rs()("Joystick Resting HudPreviewJoystick", {
                Floating: !Ys
              }),
              ...fj("joystick"),
              children: [(0, gs.jsx)("div", {
                className: "JoystickBase"
              }), (0, gs.jsx)("div", {
                className: "JoystickKnob"
              })]
            })
          }), ds.sprint && (0, gs.jsx)("div", {
            className: rs()("TouchSprintHit", Fs("sprint"), {
              AtHome: !Ys
            }),
            ...fj("sprint"),
            children: (0, gs.jsx)("div", {
              className: "TouchKey TouchSprintKey Lit",
              children: (0, gs.jsx)(Ts.e, {
                name: "person-running"
              })
            })
          })]
        })]
      })
    }

    function pj() {
      const [ss, ds] = (0, Bs.useState)({}), xs = (0, Bs.useCallback)((ss => {
        ds((ds => [...new Set([...Object.keys(ds), ...Object.keys(ss)])].every((xs => ds[xs] === ss[xs])) ? ds : ss))
      }), []);
      return [ss, xs]
    }
    const uj = .05;

    function gj(ss) {
      var ds;
      let {
        selected: xs,
        layout: Bs,
        actionButtons: Gs,
        keyNames: Ys,
        overlaps: Xs,
        scaleCaps: qs,
        joystickFixed: Ns,
        onScale: Ks,
        onHidden: ws,
        onReset: Ls,
        locked: Vs,
        lockable: Fs,
        onLocked: is,
        extra: Os
      } = ss;
      const {
        t: ps
      } = (0, fs.I)(), us = xs ? ys.j[xs] : null, es = null !== xs && Vs.has(xs), Rs = xs ? (0, bs.G)(Bs.hudElements, xs)[2] : 1, Ss = null !== (ds = xs && qs[xs]) && void 0 !== ds ? ds : bs.i, Ws = ss => {
        xs && Ks(xs, Math.min(Ss, Math.round(100 * (Rs + .1 * ss)) / 100))
      };
      return (0, gs.jsxs)(gs.Fragment, {
        children: [(0, gs.jsxs)("div", {
          className: rs()("HudQuickName SmallTextBold", {
            Overlap: Xs.length > 0
          }),
          children: [Xs.length > 0 && (0, gs.jsx)(Ts.e, {
            name: "triangle-exclamation"
          }), us ? (0, ys.v)(us.id, Gs, ps, Ys) : ps("hudLayout:fullScreenHint"), Xs.length > 0 && (0, gs.jsx)("span", {
            className: "HudQuickOverlap",
            children: ps("hudLayout:overlapsShort", {
              names: (0, ys.u)(Xs, Gs, ps, Ys)
            })
          })]
        }), (null === us || void 0 === us ? void 0 : us.scale) && (0, gs.jsxs)("div", {
          className: "HudQuickSize",
          children: [(0, gs.jsx)(Es.Z, {
            disabled: es || Rs <= bs.j,
            ariaLabel: ps("hudLayout:smaller"),
            onClick: () => {
              Ws(-1)
            },
            children: (0, gs.jsx)(Ts.e, {
              name: "minus"
            })
          }), (0, gs.jsx)("span", {
            className: "HudQuickSizeValue",
            children: `${Math.round(100*Rs)}%`
          }), (0, gs.jsx)(Es.Z, {
            disabled: es || Rs >= Ss,
            ariaLabel: ps("hudLayout:larger"),
            onClick: () => {
              Ws(1)
            },
            children: (0, gs.jsx)(Ts.e, {
              name: "plus"
            })
          })]
        }), (us || Os) && (0, gs.jsxs)("div", {
          className: "HudQuickActions",
          children: [us && (0, gs.jsxs)(gs.Fragment, {
            children: [(0, gs.jsx)(zs, {
              id: us.id,
              actionButtons: Gs,
              keyNames: Ys,
              locked: es,
              lockable: Fs(us.id),
              onLocked: is
            }), (0, gs.jsx)(Cs, {
              id: us.id,
              elements: Bs.hudElements,
              actionButtons: Gs,
              keyNames: Ys,
              onHidden: ws
            }), (0, gs.jsx)(As, {
              id: us.id,
              elements: Bs.hudElements,
              actionButtons: Gs,
              keyNames: Ys,
              locked: es,
              onReset: Ls
            }), Is(us.id, Ns) && (0, gs.jsx)(Qs, {})]
          }), Os]
        })]
      })
    }
    var ej = xs(1325),
      Rj = xs(5797);
    const Sj = "HudPreviewDoc",
      bj = {
        hotbar: "TouchHotbar",
        keysAbove: "TouchHotbarKeysAbove",
        hasShop: "TouchHotbarHasShop",
        hasBag: "TouchHotbarHasBag"
      },
      Wj = new Set([Sj, ...Object.values(bj)]),
      cj = new Set(bs.z.map(sj.D)),
      Hj = new Set(sj.i),
      vj = 'style, link[rel="stylesheet"]';

    function Uj(ss, ds, xs, fs) {
      const Bs = new Map,
        Gs = new Set,
        Ys = new URL(ss.baseURI).origin,
        Xs = ds => {
          var xs;
          if ("LINK" !== ds.nodeName) return !0;
          const fs = null === (xs = ds.getAttribute("href")) || void 0 === xs ? void 0 : xs.trim();
          if (!fs) return !1;
          try {
            return new URL(fs, ss.baseURI).origin === Ys
          } catch {
            return !1
          }
        };
      let rs = null;
      const Es = () => {
          rs !== (0 === Gs.size) && (rs = 0 === Gs.size, null === fs || void 0 === fs || fs(rs))
        },
        qs = ss => {
          const ds = ss.cloneNode(!0);
          if ("LINK" === ds.tagName) {
            Gs.add(ds);
            const ss = () => {
              Gs.delete(ds), Es()
            };
            ds.addEventListener("load", ss), ds.addEventListener("error", ss), xs && ds.addEventListener("load", xs)
          }
          return ds
        },
        Ns = () => {
          const fs = function(ss) {
              const ds = [...ss.body.children].filter((ss => ss.matches(vj)));
              return [...ss.head.querySelectorAll(vj), ...ds]
            }(ss).filter(Xs),
            Ys = new Set(fs);
          for (const [ss, ds] of Bs) Ys.has(ss) || (ds.remove(), Bs.delete(ss), Gs.delete(ds));
          let rs = null;
          for (let ss = fs.length - 1; ss >= 0; ss--) {
            const Gs = fs[ss];
            let Ys = Bs.get(Gs);
            Ys ? "STYLE" === Gs.tagName && Ys.textContent !== Gs.textContent && (Ys.textContent = Gs.textContent, null === xs || void 0 === xs || xs()) : (Ys = qs(Gs), Bs.set(Gs, Ys), ds.head.insertBefore(Ys, rs)), rs = Ys
          }
          Es()
        };
      Ns();
      const Ks = new MutationObserver(Ns);
      return Ks.observe(ss.head, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), Ks.observe(ss.body, {
        childList: !0
      }), () => {
        Ks.disconnect()
      }
    }

    function Tj(ss, ds, xs) {
      let {
        keysAbove: fs
      } = xs;
      const Bs = [...ss.documentElement.classList].filter((ss => !Wj.has(ss) && !Hj.has(ss))),
        Gs = [...ds.documentElement.classList].filter((ss => Hj.has(ss))),
        Ys = [Sj, bj.hotbar, bj.hasShop, bj.hasBag];
      fs && Ys.push(bj.keysAbove), ds.documentElement.className = [...Bs, ...Ys, ...Gs].join(" ")
    }
    const yj = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"];

    function Zj(ss, ds, xs, fs, Bs) {
      const Gs = (0, bs.C)(xs, fs, "joystick"),
        Ys = (0, sj.H)((0, sj.V)(xs, fs, Bs), fs),
        Xs = Ys.classes.filter((ss => !cj.has(ss))),
        rs = ds.documentElement,
        Es = xs.hudLayouts[fs].hudSafe,
        qs = (0, sj.O)(Es, window.innerWidth, window.innerHeight, Cj(), Es ? (0, sj.W)(ds) : 0);
      (0, sj._)({
        ...Ys,
        classes: Xs
      }, {
        vars: rs,
        safe: rs,
        classes: rs
      }), rs.style.setProperty("--preview-joystick-shift-left", `${qs[3]}px`), rs.style.setProperty("--preview-joystick-shift-bottom", `${qs[2]}px`), rs.style.setProperty("--preview-joystick-scale", String(Gs[2])), (0, Rj.e)(rs, ds, xs, fs);
      for (const Ns of yj) rs.style.setProperty(Ns, ss.documentElement.style.getPropertyValue(Ns) || "0px")
    }

    function Cj() {
      return (0, sj.T)(qs.c.get("notchSize"), window.innerWidth, window.innerHeight)
    }

    function Aj(ss) {
      return (0, sj.x)(Cj(), (0, sj.W)(ss))
    }

    function zj(ss, ds, xs) {
      const fs = ss.documentElement.style,
        Bs = (0, sj.Q)(ds),
        Gs = fs.getPropertyValue(Bs);
      try {
        return xs((ss => {
          fs.setProperty(Bs, String(ss))
        }))
      } finally {
        "" === Gs ? fs.removeProperty(Bs) : fs.setProperty(Bs, Gs)
      }
    }

    function aj(ss, ds) {
      const [xs, fs] = zj(ss, "hotbar", (ds => {
        const xs = xs => {
          var fs, Bs;
          return ds(xs), null !== (fs = null === (Bs = ss.querySelector(".HotBarGameItemsContainer")) || void 0 === Bs ? void 0 : Bs.getBoundingClientRect().width) && void 0 !== fs ? fs : 0
        };
        return [xs(1), xs(bs.i)]
      }));
      return xs <= 0 ? bs.i : Math.min(bs.i, Math.max(1, Math.floor(fs / xs / ds + 1e-6) * ds))
    }
    const lj = 3,
      oj = .5,
      mj = ss => ss.right - ss.left;
    const Ij = (ss, ds) => Math.abs((0, ts.d)(ss).x - (0, ts.d)(ds).x) + Math.abs((0, ts.d)(ss).y - (0, ts.d)(ds).y) + Math.abs(mj(ss) - mj(ds));

    function Qj(ss, ds, xs, fs, Bs) {
      let {
        canKeep: Gs = () => !0,
        passes: Ys = lj,
        before: Xs
      } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
      const rs = ds.hudLayouts[xs].hudLocked.filter(Gs);
      if (0 === rs.length) return ds;
      const Es = [...ys.c].filter((fs => !rs.includes(fs) && (0, bs.C)(ss, xs, fs).join() === (0, bs.C)(ds, xs, fs).join())),
        qs = ss => {
          const ds = (0, ts.L)(Es.flatMap((ds => ss[ds] ? [ss[ds]] : [])));
          return {
            ...ss,
            cluster: null !== ds && void 0 !== ds ? ds : void 0
          }
        };
      let Ns = null;
      const Ks = ss => {
          Ns = ss;
          const ds = Bs(ss);
          return ds && {
            ...ds,
            boxes: qs(ds.boxes)
          }
        },
        ws = Xs ? {
          ...Xs,
          boxes: qs(Xs.boxes)
        } : Ks(ss),
        Ls = ws && Ks(ds);
      if (!ws || !Ls) return ds;
      const Vs = ws.boxes;
      let Fs = Ls.boxes;
      const is = ws.keysAbove !== Ls.keysAbove,
        Os = is || Boolean(ws.shopAlone) !== Boolean(Ls.shopAlone),
        ps = new Set(rs.filter((ss => !(0, ys.y)(ss) || !("bag" === ss ? is : Os))));
      let us = ds;
      for (let Rs = 0; Rs < Ys && ps.size > 0; Rs++) {
        var gs, es;
        const ss = new Map;
        for (const ds of ps) {
          const Bs = Vs[ds],
            Gs = Fs[ds],
            Ys = Bs && Gs ? kj(ds, (0, bs.C)(us, xs, ds), Bs, Gs, fs) : null;
          Ys ? ss.set(ds, Ys) : ps.delete(ds)
        }
        if (0 === ss.size) break;
        let Bs = us;
        for (const [ds, fs] of ss) Bs = (0, bs.vb)(Bs, xs, ds, fs);
        const Gs = null === (gs = Ks(Bs)) || void 0 === gs ? void 0 : gs.boxes;
        if (!Gs) return ds;
        let Ys = us;
        for (const [ds, fs] of ss) {
          const ss = Gs[ds];
          ss && Ij(Vs[ds], ss) < Ij(Vs[ds], Fs[ds]) - oj ? Ys = (0, bs.vb)(Ys, xs, ds, fs) : ps.delete(ds)
        }
        if (Ys === us) break;
        const Xs = [...ss.keys()].every((ss => ps.has(ss)));
        us = Xs ? Bs : Ys;
        const rs = Xs ? Gs : null === (es = Ks(us)) || void 0 === es ? void 0 : es.boxes;
        if (!rs) return ds;
        Fs = rs
      }
      return Ns !== us && Bs(us), us
    }

    function kj(ss, ds, xs, fs, Bs) {
      let [Gs, Ys, Xs] = ds;
      const rs = bs.w[ss],
        Es = {};
      rs.scale && mj(fs) > 0 && Math.abs(mj(xs) - mj(fs)) > oj && (Es.scale = Math.max(bs.j, Math.min(bs.i, Xs * mj(xs) / mj(fs))));
      const qs = (0, ts.d)(xs).x - (0, ts.d)(fs).x,
        Ns = (0, ts.d)(xs).y - (0, ts.d)(fs).y;
      return rs.move && (Math.abs(qs) > oj || Math.abs(Ns) > oj) && (Es.dx = Gs + qs / Bs.width, Es.dy = Ys + Ns / Bs.height), void 0 === Es.scale && void 0 === Es.dx ? null : Es
    }
    let Pj = 0;

    function nj() {
      return Pj > 0
    }
    const Mj = ss => 0 === ss.dx && 0 === ss.dy,
      tj = .001,
      hj = ss => Math.abs(ss.dx) >= 5e-4 || Math.abs(ss.dy) >= 5e-4 ? ss : {
        dx: ss.dx,
        dy: ss.dy < 0 ? -.001 : tj
      };

    function Dj(ss) {
      let {
        preview: ds,
        stageRef: xs,
        ringRef: fs,
        centreLineRef: Gs,
        snapCentre: Ys,
        ready: Xs,
        measure: rs,
        k: Es,
        viewport: qs,
        boxes: Ns,
        pieces: Ks,
        selected: ws,
        insets: Ls,
        layout: Vs,
        canMove: Fs,
        onSelect: is,
        onMove: Os
      } = ss;
      const ps = (0, Bs.useRef)(null),
        us = (0, Bs.useCallback)((() => null !== ps.current), []),
        gs = (ss, ds) => {
          if (!ds) return null;
          const xs = (0, ts.d)(ss.origin),
            fs = (0, ts.d)(ds),
            Bs = (ss.to.dx - ss.from.dx) * qs.width,
            Gs = (ss.to.dy - ss.from.dy) * qs.height,
            Ys = ds.right - ds.left,
            Xs = ds.bottom - ds.top;
          return {
            skew: {
              x: fs.x - xs.x - Bs,
              y: fs.y - xs.y - Gs
            },
            box: {
              left: xs.x - Ys / 2,
              top: xs.y - Xs / 2,
              right: xs.x + Ys / 2,
              bottom: xs.y + Xs / 2
            }
          }
        },
        es = (ss, xs) => {
          var Bs;
          const Ys = ps.current;
          if (!Ys || Ys.pointerId !== ss.pointerId) return;
          ps.current = null, null === (Bs = Gs.current) || void 0 === Bs || Bs.classList.remove("Shown", "Snapped");
          const Xs = fs.current;
          if (Xs && null !== Ys.ringStyle && Xs.setAttribute("style", Ys.ringStyle), xs && Ys.moved) {
            const ss = Mj(Ys.to) ? null : rs(Ys.id),
              ds = ss ? (0, ts.J)(ss, (0, ts.I)(qs.width, qs.height, Ls)) : {
                x: 0,
                y: 0
              },
              xs = {
                dx: Ys.to.dx + ds.x / qs.width,
                dy: Ys.to.dy + ds.y / qs.height
              },
              fs = Mj(Ys.to) ? xs : hj(xs);
            Os(Ys.id, fs.dx, fs.dy)
          } else ds(Ys.id, null), xs && Ys.tapPick && is(Ys.tapPick)
        };
      return {
        busy: us,
        handlers: {
          onPointerDown: ss => {
            var ds;
            if (!Xs || ps.current || !ss.target.closest(".HudPreviewHandle")) return;
            const fs = xs.current.getBoundingClientRect(),
              Bs = {
                x: (ss.clientX - fs.left) / Es,
                y: (ss.clientY - fs.top) / Es
              },
              Gs = (0, ts.D)(Bs, Ks, 40 / Es),
              Ys = null !== ws ? ys.s.get(ws) : void 0,
              rs = void 0 !== Ys && null !== (0, ts.D)(Bs, Ks.filter((ss => {
                let {
                  id: ds
                } = ss;
                return Ys.has(ds)
              })), 40 / Es),
              qs = "menu" === ws && void 0 !== Ns.menu && (0, ts.f)(Ns.menu, Bs) && ("menu" === Gs || null !== Gs && (0, Ds.D)(Gs, Vs.hudElements[Gs])),
              Ls = rs ? ws : qs ? "menu" : null,
              Os = null !== Ls,
              us = null !== Ls && void 0 !== Ls ? Ls : Gs;
            if (!us) return;
            if (function(ss) {
                Pj++;
                const ds = xs => {
                  xs.pointerId === ss && (Pj = Math.max(0, Pj - 1), window.removeEventListener("pointerup", ds, !0), window.removeEventListener("pointercancel", ds, !0))
                };
                window.addEventListener("pointerup", ds, !0), window.addEventListener("pointercancel", ds, !0)
              }(ss.pointerId), !Fs(us)) return void is(Os && Gs ? Gs : us);
            is(us);
            const [gs, es] = null !== (ds = Vs.hudElements[us]) && void 0 !== ds ? ds : [0, 0], Rs = {
              dx: gs,
              dy: es
            }, Ss = {
              skew: {
                x: 0,
                y: 0
              },
              box: Ns[us]
            };
            ps.current = {
              id: us,
              pointerId: ss.pointerId,
              startX: ss.clientX,
              startY: ss.clientY,
              origin: Ns[us],
              from: Rs,
              to: Rs,
              moved: !1,
              home: Mj(Rs) ? {
                centre: (0, ts.d)(Ns[us]),
                anchor: Ss
              } : null,
              away: Mj(Rs) ? null : Ss,
              anchor: Ss,
              ringStyle: null,
              tapPick: Os ? Gs : null
            }, ss.currentTarget.setPointerCapture(ss.pointerId)
          },
          onPointerMove: ss => {
            const xs = ps.current;
            if (!xs || xs.pointerId !== ss.pointerId) return;
            const Bs = ss.clientX - xs.startX,
              Xs = ss.clientY - xs.startY;
            if (!xs.moved && Math.hypot(Bs, Xs) < 5) return;
            const Ns = !xs.moved;
            var Ks, ws;
            (xs.moved = !0, Ns) && (xs.ringStyle = null !== (Ks = null === (ws = fs.current) || void 0 === ws ? void 0 : ws.getAttribute("style")) && void 0 !== Ks ? Ks : null);
            const Vs = (0, ts.I)(qs.width, qs.height, Ls);
            if (!xs.home) {
              var Fs;
              xs.to = {
                dx: 0,
                dy: 0
              }, ds(xs.id, xs.to);
              const ss = rs(xs.id),
                fs = null !== (Fs = gs(xs, ss)) && void 0 !== Fs ? Fs : {
                  skew: {
                    x: 0,
                    y: 0
                  },
                  box: xs.origin
                },
                Bs = (0, ts.d)(xs.origin);
              xs.home = {
                centre: ss ? (0, ts.d)(ss) : {
                  x: Bs.x - xs.from.dx * qs.width,
                  y: Bs.y - xs.from.dy * qs.height
                },
                anchor: fs
              }
            }
            const is = xs.home;
            let Os = !1;
            const us = ss => {
                Os = !1;
                let fs = (0, ts.v)(ss.box, Bs / Es, Xs / Es, Vs);
                const Gs = qs.width / 2;
                if (Ys && Math.abs((0, ts.d)(xs.origin).x + fs.x - Gs) <= 8 / Es) {
                  const ds = Gs - (0, ts.d)(xs.origin).x,
                    Bs = (0, ts.v)(ss.box, ds, fs.y, Vs);
                  Os = Math.abs(Bs.x - ds) < .01, Os && (fs = Bs)
                }
                const rs = (0, ts.C)(xs.from, fs.x - ss.skew.x, fs.y - ss.skew.y, qs.width, qs.height);
                xs.to = hj(rs), xs.anchor = ss, ds(xs.id, xs.to)
              },
              es = (0, ts.v)(is.anchor.box, Bs / Es, Xs / Es, Vs),
              Rs = Gs.current,
              Ss = (0, ts.d)(xs.origin),
              Ws = ((0, bs.V)(xs.id) ? 20 : 6) / Es;
            if (Math.abs(Ss.x + es.x - is.centre.x) <= Ws && Math.abs(Ss.y + es.y - is.centre.y) <= Ws) xs.to = {
              dx: 0,
              dy: 0
            }, xs.anchor = is.anchor, Os = Ys && Math.abs(is.centre.x - qs.width / 2) < 1, ds(xs.id, xs.to);
            else if (xs.away) us(xs.away);
            else {
              var cs;
              us(is.anchor), xs.away = null !== (cs = gs(xs, rs(xs.id))) && void 0 !== cs ? cs : is.anchor, us(xs.away)
            }
            null === Rs || void 0 === Rs || Rs.classList.add("Shown"), null === Rs || void 0 === Rs || Rs.classList.toggle("Snapped", Os), (ss => {
              const ds = fs.current;
              if (ds) {
                const {
                  skew: xs,
                  box: fs
                } = ss.anchor;
                ds.style.left = fs.left * Es + "px", ds.style.top = fs.top * Es + "px", ds.style.width = (fs.right - fs.left) * Es + "px", ds.style.height = (fs.bottom - fs.top) * Es + "px", ds.style.translate = `${((ss.to.dx-ss.from.dx)*qs.width+xs.x)*Es}px ${((ss.to.dy-ss.from.dy)*qs.height+xs.y)*Es}px`
              }
            })(xs)
          },
          onPointerUp: ss => {
            es(ss, !0)
          },
          onPointerCancel: ss => {
            es(ss, !1)
          }
        }
      }
    }
    var sd = xs(10962);

    function jd(ss, ds) {
      return Object.keys(ss).filter((ss => ss !== ds)).map((ds => ss[ds]))
    }

    function dd(ss) {
      return ss.map((ss => {
        let {
          id: ds,
          box: xs
        } = ss;
        return `${ds}:${xs.left},${xs.top},${xs.right},${xs.bottom}`
      })).join(";")
    }

    function xd(ss) {
      const ds = [],
        xs = ds => (0, bs.V)(ds) && !ss.documentElement.classList.contains((0, sj.L)(ds));
      for (const Xs of ss.querySelectorAll(`[${ys.f}]`)) {
        if (Xs.matches(".TouchInventoryKey.Hidden")) continue;
        const ss = xs(Xs.getAttribute(ys.f)) ? Xs.querySelector(".ScaleOnHover") : null,
          fs = (null !== ss && void 0 !== ss ? ss : Xs).getBoundingClientRect();
        (fs.width > 0 || fs.height > 0) && ds.push({
          id: Xs.getAttribute(ys.f),
          box: (0, ts.j)(fs)
        })
      }
      const fs = ss => (0, ts.L)(ds.filter((ds => {
          let {
            id: xs
          } = ds;
          return ss(xs)
        })).map((ss => {
          let {
            box: ds
          } = ss;
          return ds
        }))),
        Bs = {};
      for (const Xs of new Set(ds.map((ss => ss.id)))) Bs[Xs] = fs((ss => ss === Xs));
      for (const [Xs, rs] of ys.s) {
        const ss = fs((ss => rs.has(ss)));
        ss && (Bs[Xs] = ss)
      }
      const Gs = ss.querySelector(".TouchInventoryKeys"),
        Ys = Gs ? (0, ts.j)(Gs.getBoundingClientRect()) : null;
      return {
        boxes: Bs,
        pieces: ds,
        pairHome: Ys
      }
    }

    function fd(ss, ds, xs) {
      const fs = ds.right - ds.left,
        Bs = ds.bottom - ds.top;
      return zj(ss, "cluster", (ds => {
        const Gs = xs => {
            ds(xs);
            const fs = [...ss.querySelectorAll(`[${ys.f}]:not(.HudPreviewGhost)`)].filter((ss => ys.c.has(ss.getAttribute(ys.f)))).map((ss => (0, ts.j)(ss.getBoundingClientRect()))),
              Bs = (0, ts.L)(fs);
            return Bs ? {
              w: Bs.right - Bs.left,
              h: Bs.bottom - Bs.top
            } : null
          },
          Ys = ss => !ss || ss.w <= fs && ss.h <= Bs,
          Xs = Gs(1),
          rs = Gs(bs.i);
        if (!Xs || Ys(rs)) return bs.i;
        const Es = (ss, ds, xs) => ds > ss ? 1 + (xs - ss) * (bs.i - 1) / (ds - ss) : bs.i;
        let qs = Math.floor(Math.min(bs.i, Es(Xs.w, rs.w, fs), Es(Xs.h, rs.h, Bs)) / xs + 1e-6) * xs;
        for (; qs > 1 && !Ys(Gs(qs));) qs = Math.round(100 * (qs - xs)) / 100;
        return Math.max(1, qs)
      }))
    }

    function Jd(ss) {
      Tj(document, ss, {
        keysAbove: !1
      });
      const ds = parseFloat(getComputedStyle(ss.documentElement).getPropertyValue("--touch-hotbar-ends-spare")),
        xs = Number.isFinite(ds) && ds < 0;
      return Tj(document, ss, {
        keysAbove: xs
      }), (0, sd.b)(ss), xs
    }

    function Bd(ss) {
      const ds = ss.querySelector(".TouchInventoryKey.ShopKey");
      return null !== ds && "1" === getComputedStyle(ds).getPropertyValue("--touch-shop-above").trim()
    }

    function Gd(ss, ds) {
      let {
        layout: xs,
        orientation: fs,
        viewport: Gs,
        replicaKey: Ys,
        joystickFixed: Xs,
        busy: rs
      } = ds;
      const [Es, qs] = (0, Bs.useState)(null), [Ns, Ks] = (0, Bs.useState)({
        boxes: {},
        pieces: []
      }), [ws, Ls] = (0, Bs.useState)({
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }), [Vs, Fs] = (0, Bs.useState)(!1), [is, Os] = (0, Bs.useState)(!1), [ps, us] = (0, Bs.useState)(!1), gs = (0, Bs.useCallback)((ss => {
        Os(ss), ss && us(!0)
      }), []), es = xs.hudLayouts[fs].hudSafe;
      (0, Bs.useLayoutEffect)((() => {
        const ds = ss.current.contentDocument;
        ds.open(), ds.write("<!DOCTYPE html><html><head></head><body></body></html>"), ds.close(), qs(ds)
      }), [ss]);
      const Rs = (0, Bs.useCallback)((() => {
          Es && ((0, Ds.G)(Es), Ks(xd(Es)), Ls(function(ss, ds) {
            const xs = Aj(ss),
              [fs, Bs, Gs, Ys] = ds ? (0, sj.A)(ds, window.innerWidth, window.innerHeight, xs) : xs;
            return {
              top: fs,
              right: Bs,
              bottom: Gs,
              left: Ys
            }
          }(Es, es)))
        }), [Es, es]),
        Ss = (0, Bs.useCallback)((() => {
          Es && Fs(Jd(Es))
        }), [Es]),
        bs = (0, Bs.useRef)((() => {}));
      return bs.current = () => {
        Ss(), rs() || Rs()
      }, (0, Bs.useLayoutEffect)((() => {
        if (Es) return Uj(document, Es, (() => {
          bs.current()
        }), gs)
      }), [Es, gs]), (0, Bs.useLayoutEffect)(Ss, [Ss, Gs]), (0, Bs.useLayoutEffect)((() => {
        Es && (Tj(document, Es, {
          keysAbove: Vs
        }), Zj(document, Es, xs, fs, Xs), Ss(), Rs())
      }), [Es, xs, fs, Vs, Ys, Xs, Gs, Rs, Ss]), (0, Bs.useEffect)((() => {
        var ss;
        if (!Es) return;
        const ds = new ResizeObserver((() => {
          rs() || Rs()
        }));
        for (const xs of Es.querySelectorAll(`[${ys.f}]`)) ds.observe(xs);
        return null === (ss = Es.fonts) || void 0 === ss || ss.ready.then(Rs), () => {
          ds.disconnect()
        }
      }), [Es, Rs, rs, Ys]), {
        doc: Es,
        boxes: Ns.boxes,
        pieces: Ns.pieces,
        insets: ws,
        keysAbove: Vs,
        ready: is,
        settled: ps
      }
    }
    const Yd = ["Above", "Below", "Left", "Right"];

    function Xd(ss, ds, xs, fs, Bs) {
      const Gs = xs[ss],
        Ys = (Gs.left + Gs.right) / 2,
        Xs = (Gs.top + Gs.bottom) / 2,
        rs = (7.5 * ds.length + 14) / fs,
        Es = 18 / fs,
        qs = {
          Above: {
            left: Ys - rs / 2,
            top: Gs.top - Es,
            right: Ys + rs / 2,
            bottom: Gs.top
          },
          Below: {
            left: Ys - rs / 2,
            top: Gs.bottom,
            right: Ys + rs / 2,
            bottom: Gs.bottom + Es
          },
          Left: {
            left: Gs.left - rs,
            top: Xs - Es / 2,
            right: Gs.left,
            bottom: Xs + Es / 2
          },
          Right: {
            left: Gs.right,
            top: Xs - Es / 2,
            right: Gs.right + rs,
            bottom: Xs + Es / 2
          }
        },
        Ns = jd(xs, ss),
        Ks = {
          left: 0,
          top: 0,
          right: Bs.width,
          bottom: Bs.height
        };
      return Yd[(0, ts.A)(Yd.map((ss => qs[ss])), Ns, {
        bounds: Ks
      })]
    }

    function rd() {
      const [ss, ds] = (0, ns.b)();
      return (0, Bs.useMemo)((() => ({
        width: ss,
        height: ds
      })), [ss, ds])
    }

    function Ed(ss) {
      var ds;
      const {
        layout: xs,
        orientation: Gs,
        selected: Ys,
        onSelect: Xs,
        onMove: Es,
        canMove: qs,
        actionButtons: Ns,
        joystickFixed: Ks,
        presence: ws,
        keyNames: Vs,
        maxHeight: Fs,
        fill: is = !1,
        apiRef: Os
      } = ss, {
        t: ps
      } = (0, fs.I)(), us = rd(), es = (null !== (ds = (0, Ls.g)("maxAuraLevel")) && void 0 !== ds ? ds : 0) > 0, Rs = xs.hudLayouts[Gs], Ss = (0, Bs.useRef)(null), Ws = (0, Bs.useRef)(null), cs = (0, Bs.useRef)(null), Hs = (0, Bs.useRef)(null), vs = (0, Bs.useRef)(null), Us = (0, Bs.useRef)(null), Zs = (0, Ms.b)(Ss).width, Cs = is ? 1 : Zs > 0 ? (0, ts.G)(Zs, us.width, us.height, Fs) : 0, As = (0, Bs.useRef)((() => !1)), zs = (0, Bs.useCallback)((() => As.current()), []), as = `${Ns}:${Ks}:${es}`, {
        doc: ls,
        boxes: os,
        pieces: ms,
        insets: Is,
        keysAbove: Qs,
        ready: Ps,
        settled: ns
      } = Gd(cs, {
        layout: xs,
        orientation: Gs,
        viewport: us,
        replicaKey: as,
        joystickFixed: Ks,
        busy: zs
      }), jj = (0, Bs.useCallback)((ss => {
        ls && Zj(document, ls, ss, Gs, Ks)
      }), [ls, Gs, Ks]), dj = (0, Bs.useCallback)((ss => {
        if (!ls || !ns) return null;
        jj(ss);
        const ds = Jd(ls),
          xs = function(ss, ds) {
            let {
              boxes: xs,
              pieces: fs,
              pairHome: Bs
            } = ss;
            const Gs = fs.find((ss => ys.o.has(ss.id)));
            if (!Gs || !Bs) return xs;
            const Ys = (0, ts.d)(Bs),
              Xs = ds(Gs.id),
              rs = mj(Gs.box) / Xs / 2,
              Es = (Gs.box.bottom - Gs.box.top) / Xs / 2;
            return {
              ...xs,
              inventory: {
                left: Ys.x - rs,
                top: Ys.y - Es,
                right: Ys.x + rs,
                bottom: Ys.y + Es
              }
            }
          }(xd(ls), (ds => (0, bs.C)(ss, Gs, ds)[2]));
        return {
          boxes: xs,
          keysAbove: ds,
          shopAlone: Bd(ls)
        }
      }), [ls, ns, jj, Gs]), xj = (0, Bs.useRef)(null), fj = (0, Bs.useRef)(null), Jj = (0, Bs.useRef)(xs);
      Jj.current = xs;
      const Bj = (0, Bs.useCallback)((() => {
        null !== xj.current && (cancelAnimationFrame(xj.current), xj.current = null)
      }), []);
      (0, Bs.useEffect)((() => Bj), [xs, Bj]);
      const Gj = (0, Bs.useRef)(-1 / 0),
        {
          lockable: Yj
        } = ss,
        Xj = (0, Bs.useCallback)((ss => {
          if (jj(ss), Gj.current = performance.now(), !ns || 0 === xs.hudLayouts[Gs].hudLocked.length) return;
          const ds = xs;
          Bj(), xj.current = requestAnimationFrame((() => {
            var xs;
            if (xj.current = null, Jj.current !== ds) return;
            const fs = (null === (xs = fj.current) || void 0 === xs ? void 0 : xs.from) === ds ? fj.current.measured : dj(ds);
            fs && (fj.current = {
              from: ds,
              measured: fs
            }), jj(fs ? Qj(ds, ss, Gs, us, dj, {
              canKeep: Yj,
              passes: 1,
              before: fs
            }) : ss)
          }))
        }), [jj, ns, xs, Gs, us, dj, Yj, Bj]),
        rj = Dj({
          preview: (ss, ds) => {
            ds ? Xj((0, bs.vb)(xs, Gs, ss, ds)) : (Bj(), jj(xs))
          },
          stageRef: Ws,
          ringRef: Hs,
          centreLineRef: vs,
          snapCentre: xs.hudSnapCentre,
          ready: ns,
          measure: ss => {
            const ds = ls && Ps ? xd(ls).boxes[ss] : void 0;
            return ds && (0, ts.n)(ds, us.width, us.height) ? ds : null
          },
          k: Cs,
          viewport: us,
          boxes: os,
          pieces: ms,
          selected: Ys,
          insets: Is,
          layout: Rs,
          canMove: qs,
          onSelect: Xs,
          onMove: (ss, ds, xs) => {
            Bj(), Es(ss, ds, xs)
          }
        });
      (0, Bs.useLayoutEffect)((() => {
        As.current = rj.busy
      }), [rj.busy]);
      const Ej = (0, Bs.useRef)([]),
        qj = (0, Bs.useRef)(Rs.hudElements);
      (0, Bs.useEffect)((() => {
        for (const Bs of Object.keys(Rs.hudElements)) {
          var ss, ds, xs, fs;
          (null !== (ss = null === (ds = Rs.hudElements[Bs]) || void 0 === ds ? void 0 : ds[2]) && void 0 !== ss ? ss : 1) > (null !== (xs = null === (fs = qj.current[Bs]) || void 0 === fs ? void 0 : fs[2]) && void 0 !== xs ? xs : 1) && qs(Bs) && !(0, Ds.D)(Bs, Rs.hudElements[Bs]) && Ej.current.push(...(0, ys.A)(Bs, Qs, qs))
        }
        qj.current = Rs.hudElements
      }), [Rs.hudElements, qs, Qs]), (0, Bs.useEffect)((() => {
        if (!Ps) return;
        const ss = (0, ts.I)(us.width, us.height, Is);
        for (const xs of (0, ys.z)(Ej.current.splice(0), os, ss, qs)) {
          const fs = os[xs];
          if (!fs || rj.busy() || !(0, ts.n)(fs, us.width, us.height)) continue;
          const Bs = (0, ts.J)(fs, ss);
          if (0 !== Bs.x || 0 !== Bs.y) {
            var ds;
            const [ss, fs] = null !== (ds = Rs.hudElements[xs]) && void 0 !== ds ? ds : [0, 0];
            Es(xs, ss + Bs.x / us.width, fs + Bs.y / us.height)
          }
        }
      }), [os, Ps]), (0, Bs.useImperativeHandle)(Os, (() => ({
        setScale: (ss, ds) => {
          Xj((0, bs.vb)(xs, Gs, ss, {
            scale: ds
          }))
        },
        setKeyStyle: ss => {
          jj({
            ...xs,
            ...ss
          })
        },
        keepLocks: (ss, ds) => (Bj(), Qj(ss, ds, Gs, us, dj, {
          canKeep: Yj
        })),
        setSafe: ss => {
          const ds = (0, sj.A)(ss, us.width, us.height, Aj(null !== ls && void 0 !== ls ? ls : document));
          Xj((0, bs.Ab)(xs, Gs, ss)), Us.current && (Us.current.style.inset = ds.map((ss => ss * Cs + "px")).join(" "))
        }
      })), [jj, Xj, dj, Bj, Yj, ls, xs, Gs, us, Cs]);
      const Nj = (0, bs.q)(Rs.hudElements),
        Kj = Ys ? os[Ys] : void 0,
        wj = Ys ? (0, ys.v)(Ys, Ns, ps, Vs) : "",
        Lj = (0, ej.h)(us.width, us.height),
        Vj = Ys ? (0, hs.c)(Ys, ms, Rs, Lj) : [],
        Fj = new Set((0, Ds.w)(Rs.hudElements)),
        ij = (0, Ds.K)(Rs, (0, Ds.J)(ws.rowIcons)).state,
        pj = Vj.join(),
        gj = (0, Bs.useRef)(ss.onReady);
      gj.current = ss.onReady, (0, Bs.useEffect)((() => {
        var ss;
        null === (ss = gj.current) || void 0 === ss || ss.call(gj, ns)
      }), [ns]);
      const Rj = (0, Bs.useRef)(ss.onMeasured);
      (0, Bs.useLayoutEffect)((() => {
        Rj.current = ss.onMeasured
      }));
      const Sj = (0, Bs.useRef)({
          layout: null,
          input: "",
          caps: {}
        }),
        bj = [dd(ms), us.width, us.height, Is.top, Is.right, Is.bottom, Is.left, Ps, as].join("|");
      (0, Bs.useEffect)((() => {
        const ss = pj ? pj.split(",") : [],
          ds = () => {
            var ds;
            null === (ds = Rj.current) || void 0 === ds || ds.call(Rj, os, ss, Sj.current.caps)
          };
        let xs;
        const fs = () => {
          const ss = Jj.current;
          if (!ls || ss === Sj.current.layout && bj === Sj.current.input) return !1;
          const Bs = Gj.current + 250 - performance.now();
          return ss === Sj.current.layout && (Bs > 0 || zs()) ? (xs = setTimeout((() => {
            fs() && ds()
          }), Math.max(Bs, 62.5)), !1) : (Sj.current = {
            layout: ss,
            input: bj,
            caps: {
              hotbar: aj(ls, uj),
              cluster: fd(ls, (0, ts.I)(us.width, us.height, Is), uj)
            }
          }, !0)
        };
        return fs(), ds(), () => {
          clearTimeout(xs)
        }
      }), [os, pj, ls, us, Is, bj, zs]);
      const Wj = ss => ({
        left: ss.left * Cs,
        top: ss.top * Cs,
        width: (ss.right - ss.left) * Cs,
        height: (ss.bottom - ss.top) * Cs
      });
      return (0, gs.jsx)("div", {
        ref: Ss,
        className: rs()("HudPreviewBox", {
          Fill: is
        }),
        style: {
          height: us.height * Cs
        },
        children: (0, gs.jsxs)("div", {
          ref: Ws,
          className: "HudPreviewStage",
          style: {
            width: us.width * Cs,
            height: us.height * Cs
          },
          children: [(0, gs.jsx)("iframe", {
            ref: cs,
            className: "HudPreviewFrame",
            title: ps("hudLayout:preview"),
            "aria-hidden": !0,
            tabIndex: -1,
            style: {
              width: us.width,
              height: us.height,
              transform: `scale(${Cs})`
            }
          }), ls && (0, ks.createPortal)((0, gs.jsx)(Oj, {
            presence: ws,
            portraitPhone: Lj,
            hidden: Nj,
            actionButtons: Ns,
            joystickFixed: Ks,
            keysAbove: Qs,
            auraBar: es,
            trayState: ij,
            moved: Fj
          }), ls.body), (0, gs.jsxs)("div", {
            className: "HudPreviewOverlay",
            ...rj.handlers,
            children: [(0, gs.jsx)("div", {
              ref: Us,
              className: "HudPreviewSafeZone",
              style: {
                top: Is.top * Cs,
                right: Is.right * Cs,
                bottom: Is.bottom * Cs,
                left: Is.left * Cs
              }
            }), ms.map(((ss, ds) => {
              let {
                id: xs,
                box: fs
              } = ss;
              return (0, gs.jsx)("div", {
                className: "HudPreviewHandle",
                style: Wj((0, ts.y)(fs, 40 / Cs))
              }, `${xs}:${ds}`)
            })), Rs.hudLocked.map((ss => {
              const ds = os[ss];
              return ds && (0, gs.jsx)("span", {
                className: "HudPreviewLockBadge",
                style: {
                  left: ds.right * Cs,
                  top: ds.top * Cs
                },
                children: (0, gs.jsx)(Ts.e, {
                  name: "lock"
                })
              }, ss)
            })), (0, gs.jsx)("div", {
              ref: vs,
              className: "HudPreviewCentreLine",
              style: {
                left: us.width / 2 * Cs
              }
            }), Ys && Kj && (0, gs.jsx)("div", {
              ref: Hs,
              className: rs()("HudPreviewRing", {
                Fixed: !qs(Ys),
                Overlap: Vj.length > 0
              }),
              style: Wj(Kj),
              children: (0, gs.jsx)("span", {
                className: rs()("HudPreviewRingLabel", Xd(Ys, wj, os, Cs, us)),
                children: wj
              })
            })]
          })]
        })
      })
    }
    var qd = xs(10969);
    const Nd = "hudFullScreen";

    function Kd(ss) {
      let {
        onScale: ds,
        onHidden: xs,
        onReset: Gs,
        locked: Ys,
        lockable: Xs,
        onLocked: rs,
        onClose: qs,
        ...Ns
      } = ss;
      const {
        t: Ks
      } = (0, fs.I)(), ws = (0, Bs.useRef)(null);
      (0, Ps.s)("popup", ws, qs),
      function(ss) {
        const ds = (0, Bs.useRef)(ss);
        ds.current = ss, (0, Bs.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [Nd]: !0
          }, "");
          let ss = !1;
          const xs = () => {
            ss = !0, ds.current()
          };
          return window.addEventListener("popstate", xs), () => {
            var ds;
            window.removeEventListener("popstate", xs), !ss && null !== (ds = window.history.state) && void 0 !== ds && ds[Nd] && window.history.back()
          }
        }), [])
      }(qs), (0, Bs.useEffect)((() => {
        function ss(ss) {
          "Escape" === ss.key && (ss.stopPropagation(), qs())
        }
        return window.addEventListener("keydown", ss, !0), () => {
          window.removeEventListener("keydown", ss, !0)
        }
      }), [qs]);
      const {
        selected: Ls
      } = Ns, Vs = (0, Bs.useRef)(null), Fs = (0, Bs.useRef)(null), [is, Os] = (0, Bs.useState)(!1);
      (0, qd.d)(Fs, !is);
      const [ps, us] = (0, Bs.useState)(null), [es, Rs] = (0, Bs.useState)([]), [Ss, bs] = pj(), Ws = (0, Bs.useRef)(Ns.selected);
      Ws.current = Ns.selected;
      const cs = (0, Bs.useRef)({}),
        Hs = (0, Bs.useCallback)((() => {
          const ss = Vs.current;
          ss && us(function(ss, ds, xs) {
            var fs;
            const {
              innerWidth: Bs,
              innerHeight: Gs
            } = window, Ys = ss.offsetWidth, Xs = ss.offsetHeight, rs = Math.max(Cj()[0], 6), Es = [];
            for (const Ks of [rs, .2 * Gs, .5 * Gs - Xs / 2, .33 * Gs])
              for (const ss of [.5, .3, .7]) Es.push({
                left: Math.max(0, Math.min(Bs - Ys - 6, Math.max(6, Bs * ss - Ys / 2))),
                top: Ks
              });
            const qs = Es.map((ss => ({
                left: ss.left - 6,
                top: ss.top - 6,
                right: ss.left + Ys + 6,
                bottom: ss.top + Xs + 6
              }))),
              Ns = jd(ds, xs);
            return Es[(0, ts.A)(qs, Ns, {
              avoid: xs && null !== (fs = ds[xs]) && void 0 !== fs ? fs : null
            })]
          }(ss, cs.current, Ws.current))
        }), []),
        vs = (0, Bs.useCallback)(((ss, ds, xs) => {
          Rs(ds), bs(xs), cs.current = ss, Hs()
        }), [Hs, bs]);
      return (0, Bs.useLayoutEffect)(Hs, [Ns.selected, Hs]), (0, ks.createPortal)((0, gs.jsxs)("div", {
        ref: ws,
        className: "HudFullScreenEditor",
        children: [(0, gs.jsx)(Ed, {
          ...Ns,
          maxHeight: window.innerHeight,
          fill: !0,
          onMeasured: vs,
          onReady: Os,
          lockable: Xs
        }), (0, gs.jsxs)("div", {
          ref: Vs,
          className: "HudFullScreenToolbar",
          style: null === ps ? void 0 : {
            left: ps.left,
            top: ps.top,
            transform: "none"
          },
          children: [(0, gs.jsx)("div", {
            ref: Fs,
            className: "HudFullScreenControls",
            children: (0, gs.jsx)(gj, {
              selected: Ls,
              layout: Ns.layout.hudLayouts[Ns.orientation],
              actionButtons: Ns.actionButtons,
              keyNames: Ns.keyNames,
              overlaps: es,
              scaleCaps: Ss,
              onScale: ds,
              onHidden: xs,
              onReset: Gs,
              locked: Ys,
              lockable: Xs,
              onLocked: rs,
              joystickFixed: Ns.joystickFixed
            })
          }), (0, gs.jsx)(Es.e, {
            className: "HudFullScreenDone",
            onClick: qs,
            padDefaultFocus: !0,
            children: Ks("hudLayout:done")
          })]
        })]
      }), document.body)
    }
    var wd = xs(10972);
    const Ld = [{
      colour: xs(3895).b,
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

    function Vd(ss) {
      let {
        colour: ds,
        previewApi: xs
      } = ss;
      const {
        t: Gs
      } = (0, fs.I)(), [Ys, Xs] = (0, Bs.useState)(null), rs = (0, Bs.useRef)(null), Es = (0, Bs.useRef)(), qs = (0, Bs.useRef)(!1), Ns = (0, Bs.useCallback)((() => {
        clearTimeout(Es.current), null !== rs.current && ((0, bs.db)(rs.current), rs.current = null)
      }), []);
      return (0, Bs.useEffect)((() => Ns), [Ns]), (0, gs.jsx)(wd.b, {
        label: Gs("hudLayout:keyColour"),
        value: null !== Ys && void 0 !== Ys ? Ys : ds,
        swatches: Ld.map((ss => ({
          colour: ss.colour,
          label: Gs(`hudLayout:keyColour_${ss.name}`)
        }))),
        customLabel: Gs("hudLayout:keyColourCustom"),
        onChange: ss => {
          var ds;
          rs.current = ss, Xs(ss), null === (ds = xs.current) || void 0 === ds || ds.setKeyStyle({
            hudKeyColour: ss
          }), clearTimeout(Es.current), Es.current = setTimeout((() => {
            Ns(), Xs(null)
          }), 250), qs.current || (qs.current = !0, (0, Rs.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: "colour"
          }))
        }
      })
    }
    const Fd = ss => `${Math.round(100*ss)}%`;

    function Od(ss) {
      let {
        info: ds,
        tuple: xs,
        props: Bs
      } = ss;
      const {
        t: Gs
      } = (0, fs.I)();
      return (0, gs.jsx)(ws.l, {
        name: Gs("hudLayout:size"),
        min: bs.j,
        max: bs.i,
        step: uj,
        initValue: xs[2],
        disabled: Bs.locked.has(ds.id),
        selectableMax: Bs.scaleCaps[ds.id],
        cappedNote: Gs("hudLayout:sizeCapped"),
        format: Fd,
        onChange: ss => {
          Bs.onScalePreview(ds.id, ss)
        },
        onChangeComplete: ss => {
          Bs.onScale(ds.id, ss)
        }
      })
    }

    function pd(ss) {
      const {
        t: ds
      } = (0, fs.I)(), {
        present: xs,
        elements: Gs,
        selected: Ys,
        onSelect: Xs,
        onHidden: Es,
        onReset: qs,
        note: Ns,
        actionButtons: Ks,
        keyNames: ws,
        sizeBesidePreview: Ls,
        locked: Vs,
        lockable: Fs,
        onLocked: is
      } = ss, {
        rowIconsOpen: Os,
        onRowIconsOpen: ps
      } = ss, us = (0, Bs.useRef)(null), es = null !== Ys && (Os || !(0, bs.V)(Ys));
      return (0, Bs.useEffect)((() => {
        var ss;
        const ds = Ys ? null === (ss = us.current) || void 0 === ss ? void 0 : ss.querySelector(`[data-hud-row="${Ys}"]`) : null;
        if (!ds) return;
        const xs = ds.closest(".SettingsMenuRight"),
          fs = performance.now();
        let Bs = null;
        const Gs = () => {
            clearInterval(rs), null === xs || void 0 === xs || xs.removeEventListener("scroll", Xs)
          },
          Xs = () => {
            nj() || Gs()
          },
          rs = setInterval((() => {
            const ss = performance.now();
            ss - fs > 1500 ? Gs() : nj() ? Bs = null : null === Bs ? Bs = ss : ss - Bs >= 150 && (Gs(), function(ss) {
              var ds;
              const xs = ss.closest(".SettingsMenuRight"),
                fs = null === (ds = ss.closest(".HudLayoutSettings")) || void 0 === ds ? void 0 : ds.querySelector(".HudLayoutPreviewBox");
              if (!xs || !fs) return;
              const Bs = fs.getBoundingClientRect().bottom + 8,
                Gs = xs.getBoundingClientRect().bottom - 8,
                Ys = ss.getBoundingClientRect();
              Ys.top < Bs ? xs.scrollBy({
                top: Ys.top - Bs,
                behavior: "smooth"
              }) : Ys.bottom > Gs && xs.scrollBy({
                top: Math.min(Ys.bottom - Gs, Ys.top - Bs),
                behavior: "smooth"
              })
            }(ds))
          }), 50);
        return null === xs || void 0 === xs || xs.addEventListener("scroll", Xs, {
          passive: !0
        }), Gs
      }), [Ys, es]), (0, gs.jsx)("div", {
        ref: us,
        className: "SettingBoxGroup HudElementList",
        children: ys.k.filter((ss => xs.has(ss.id) && (Os || !(0, bs.V)(ss.id)))).map((xs => {
          const fs = (0, bs.G)(Gs, xs.id),
            Bs = (0, bs.u)(Gs, xs.id),
            us = xs.id === Ys,
            es = xs.scale && !Ls,
            Rs = Ns(xs.id, us);
          return (0, gs.jsxs)("div", {
            "data-hud-row": xs.id,
            className: rs()("SettingBox HudElementRow", {
              Open: us,
              Hidden: Bs,
              Child: void 0 !== xs.parent,
              Grandchild: (0, ys.t)(xs.id).length > 1
            }),
            children: [(0, gs.jsxs)("div", {
              className: "HudElementRowHead",
              children: [(0, gs.jsx)("button", {
                type: "button",
                className: "HudElementRowName",
                "aria-expanded": es ? us : void 0,
                onClick: () => {
                  Xs(xs.id)
                },
                children: (0, gs.jsxs)("span", {
                  className: "HudElementRowLabel",
                  children: [(0, ys.v)(xs.id, Ks, ds, ws), xs.scale && 1 !== fs[2] && !(us && es) && (0, gs.jsxs)(gs.Fragment, {
                    children: [" ", (0, gs.jsx)("span", {
                      className: "HudElementRowSize",
                      children: Fd(fs[2])
                    })]
                  }), es && (0, gs.jsxs)(gs.Fragment, {
                    children: [" ", (0, gs.jsx)("span", {
                      className: "HudElementRowChevron",
                      children: "\u25be"
                    })]
                  })]
                })
              }), (0, gs.jsx)(zs, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: xs.id,
                actionButtons: Ks,
                keyNames: ws,
                locked: Vs.has(xs.id),
                lockable: Fs(xs.id),
                onLocked: is
              }), "menu" === xs.id && (0, gs.jsx)(as, {
                className: "HudElementRowIcon",
                open: Os,
                name: (0, ys.v)(xs.id, Ks, ds, ws),
                onToggle: ps
              }), "menu" !== xs.id && (0, gs.jsx)(Cs, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: xs.id,
                elements: Gs,
                actionButtons: Ks,
                keyNames: ws,
                onHidden: Es
              }), (0, gs.jsx)(As, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                onlyWhenMoved: !0,
                locked: Vs.has(xs.id),
                id: xs.id,
                elements: Gs,
                actionButtons: Ks,
                keyNames: ws,
                onReset: qs
              })]
            }), us && es && (0, gs.jsx)(Od, {
              info: xs,
              tuple: fs,
              props: ss
            }), Rs && (0, gs.jsx)("div", {
              className: "HudElementNote",
              children: Rs
            })]
          }, xs.id)
        }))
      })
    }

    function ud(ss) {
      let {
        preview: ds,
        quick: xs,
        onFullScreen: Gs,
        resting: Ys,
        onSidePanel: Xs
      } = ss;
      const {
        t: rs
      } = (0, fs.I)(), qs = rd(), Ns = (0, Bs.useRef)(null), {
        width: Ks
      } = (0, Ms.b)(Ns), ws = Math.floor(qs.width * Math.min(1, ds.maxHeight / qs.height)), Ls = Ks - ws - 12, Vs = Ls >= 130, Fs = Ks > 0;
      (0, Bs.useEffect)((() => {
        Fs && Xs(Vs)
      }), [Fs, Vs, Xs]);
      const is = (0, ts.G)(Vs ? ws : Ks, qs.width, qs.height, ds.maxHeight),
        Os = Ys ? (0, gs.jsx)("div", {
          className: "HudPreviewResting",
          style: {
            height: qs.height * is
          }
        }) : (0, gs.jsx)(Ed, {
          ...ds
        }),
        ps = ss => (0, gs.jsxs)(Es.Z, {
          className: "HudLayoutFullScreenButton",
          ariaLabel: rs("hudLayout:fullScreen"),
          analyticsClick: {
            id: "hud_layout.full_screen"
          },
          onClick: Gs,
          children: [(0, gs.jsx)(Ts.e, {
            name: "expand"
          }), ss && (0, gs.jsx)("span", {
            children: rs("hudLayout:fullScreen")
          })]
        });
      return (0, gs.jsxs)("div", {
        ref: Ns,
        className: "SettingBox HudLayoutPreviewBox",
        children: [Ks > 0 && Vs && (0, gs.jsxs)("div", {
          className: "HudLayoutPreviewRow",
          children: [(0, gs.jsx)("div", {
            style: {
              width: ws
            },
            children: Os
          }), (0, gs.jsx)("div", {
            className: "HudLayoutSidePanel",
            children: (0, gs.jsx)(gj, {
              selected: ds.selected,
              ...xs,
              joystickFixed: ds.joystickFixed,
              extra: ps(!ds.selected || Ls >= 278)
            })
          })]
        }), Ks > 0 && !Vs && (0, gs.jsxs)(gs.Fragment, {
          children: [Os, (0, gs.jsx)("div", {
            className: "HudLayoutCornerButton",
            children: ps(!1)
          })]
        })]
      })
    }
    var gd = xs(5790),
      ed = xs(3885),
      Rd = xs(3835);
    const Sd = ss => {
      const ds = sj.r * ("sides" === ss ? window.innerWidth : window.innerHeight);
      return Math.min(64, 2 * Math.floor(ds / 2))
    };

    function bd(ss, ds, xs) {
      const [fs, Bs, Gs, Ys] = ss;
      return "sides" === ds ? [fs, xs, Gs, xs] : [xs, Bs, xs, Ys]
    }
    const Wd = [null, null, null, null],
      cd = ss => `${ss}px`;

    function Hd(ss) {
      let {
        safe: ds,
        onPreview: xs,
        onCommit: Gs
      } = ss;
      const {
        t: Ys
      } = (0, fs.I)(), Xs = (0, sj.A)(null !== ds && void 0 !== ds ? ds : Wd, window.innerWidth, window.innerHeight, Aj(document).map(Math.round)), rs = (0, Bs.useRef)(null !== ds && void 0 !== ds ? ds : Wd);
      rs.current = null !== ds && void 0 !== ds ? ds : Wd;
      const qs = ss => {
        const ds = Math.min(Sd(ss), "sides" === ss ? Math.max(Xs[1], Xs[3]) : Math.max(Xs[0], Xs[2]));
        return (0, gs.jsx)(ws.l, {
          name: Ys("sides" === ss ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
          min: 0,
          max: Sd(ss),
          step: 2,
          initValue: ds,
          format: cd,
          onChange: ds => {
            xs(bd(rs.current, ss, ds))
          },
          onChangeComplete: fs => {
            if (fs === ds) return void xs(rs.current);
            const Bs = bd(rs.current, ss, fs);
            rs.current = Bs, Gs(Bs), (0, Rs.reportAnalyticsClick)({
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
            children: Ys("hudLayout:safeZone")
          }), (0, gs.jsx)(Es.Z, {
            active: null === ds,
            pressed: null === ds,
            onClick: () => {
              Gs(null)
            },
            children: Ys("hudLayout:safeZoneAuto")
          })]
        }), qs("sides"), qs("ends")]
      })
    }
    const vd = {
      cluster: "hudLayout:clusterNote",
      inventory: "hudLayout:inventoryNote",
      menu: "hudLayout:menuNote",
      arrows: "hudLayout:arrowsNote",
      sprint: "hudLayout:sprintNote",
      effects: "hudLayout:effectsNote",
      zoom: "hudLayout:zoomNote",
      drop: "hudLayout:dropNote"
    };

    function Ud() {
      const {
        t: ss
      } = (0, fs.I)(), ds = (0, bs.sb)(), {
        clientEscMenuOptions: xs
      } = (0, qs.o)(["clientEscMenuOptions"]), Gs = (0, Ws.g)(), Ys = ds.hudLayouts[Gs], [Xs, rs] = (0, Bs.useState)(null), {
        rowIconsOpen: Ns,
        onRowIconsOpen: Ks,
        select: Ls
      } = function(ss, ds) {
        const [xs, fs] = (0, Bs.useState)((() => bs.J.some((ds => void 0 !== ss.hudElements[ds] || ss.hudLocked.includes(ds))))), Gs = (0, Bs.useCallback)((ss => {
          ds(ss), (0, bs.V)(ss) && fs(!0)
        }), [ds]);
        return {
          rowIconsOpen: xs,
          onRowIconsOpen: fs,
          select: Gs
        }
      }(Ys, rs), [Vs, Fs] = (0, Bs.useState)([]), [is, Os] = (0, Bs.useState)(null), [ps, us] = pj(), es = (0, Bs.useCallback)(((ss, ds, xs) => {
        Fs(ds), us(xs);
        const fs = Object.keys(ss);
        Os((ss => (null === ss || void 0 === ss ? void 0 : ss.size) === fs.length && fs.every((ds => ss.has(ds))) ? ss : new Set(fs)))
      }), [us]), {
        gameState: Ss
      } = (0, qs.o)(["gameState"]), cs = (0, ed.j)(), vs = (0, Rd.p)(), [Us] = (0, Bs.useState)((() => {
        var ss, ds, xs, fs;
        return "inGame" === Ss ? (0, xj.C)(document, cs, {
          rightOfCamera: null !== (ss = null === (ds = vs.rightOfCamera) || void 0 === ds ? void 0 : ds.icon) && void 0 !== ss ? ss : null,
          leftEnd: null !== (xs = null === (fs = vs.leftEnd) || void 0 === fs ? void 0 : fs.icon) && void 0 !== xs ? xs : null
        }) : xj.d
      })), Ts = (0, Bs.useRef)(null), Zs = (0, Bs.useRef)(null), Cs = function(ss) {
        const [ds, xs] = (0, Bs.useState)((() => .4 * window.innerHeight));
        return (0, Bs.useLayoutEffect)((() => {
          var ds;
          const fs = null === (ds = ss.current) || void 0 === ds ? void 0 : ds.closest(".SettingsMenuRight");
          if (!fs) return;
          const Bs = () => {
            const ss = fs.clientHeight < Td ? .4 : .5;
            xs(Math.max(80, fs.clientHeight * ss - 24))
          };
          Bs();
          const Gs = new ResizeObserver(Bs);
          return Gs.observe(fs), () => {
            Gs.disconnect()
          }
        }), [ss]), ds
      }(Zs), As = (0, gd.u)(xs.joystickMode), zs = xs.touchActionButtons, as = (0, Bs.useMemo)((() => (0, xj.y)(Us, zs)), [Us, zs]), ls = (0, Bs.useMemo)((() => new Set((0, xj.v)(Us, zs).map((ss => xj.h[ss])))), [Us, zs]);
      (0, Bs.useEffect)((() => {
        (0, Rs.reportAnalyticsClick)({
          id: "hud_layout.open"
        })
      }), []);
      const [os, ms] = (0, Bs.useState)(!1), [ks, Ps] = (0, Bs.useState)(!1), ns = (0, Bs.useRef)(null);
      (0, qd.d)(ns, !ks);
      const [Ms, ts] = (0, Bs.useState)(!1), hs = (0, Bs.useCallback)((() => {
        ts(!1)
      }), []), sj = (0, Bs.useMemo)((() => new Set(Ys.hudLocked)), [Ys.hudLocked]), jj = ss => {
        var ds, xs;
        const fs = (0, bs.o)(),
          Bs = ss(fs);
        (0, bs.kb)(null !== (ds = null === (xs = Ts.current) || void 0 === xs ? void 0 : xs.keepLocks(fs, Bs)) && void 0 !== ds ? ds : Bs)
      }, dj = (ss, ds) => {
        jj((xs => (0, bs.vb)(xs, Gs, ss, ds)))
      }, fj = (ss, ds, xs) => {
        dj(ss, {
          dx: ds,
          dy: xs
        }), (0, Rs.reportAnalyticsClick)({
          id: "hud_layout.edit",
          value: `move:${ss}`
        })
      }, Jj = (ss, ds) => {
        jj((xs => (0, bs.xb)(xs, Gs, ss, ds)))
      }, Bj = ss => {
        const ds = ys.j[ss];
        return (ds.move || ds.scale) && ("joystick" !== ss || As) && !(0, Ds.D)(ss, Ys.hudElements[ss])
      }, Gj = ss => ys.j[ss].move && ("joystick" !== ss || As) && !sj.has(ss), Yj = new Set(ys.k.map((ss => ss.id)).filter((ss => {
        const ds = (0, bs.V)(ss) && !Us.rowIcons.includes(ss) || bs.w[ss].hiddenByDefault && !(0, xj.u)(Us, ss);
        return null === is || is.has(ss) || (0, bs.u)(Ys.hudElements, ss) && !ds
      }))), Xj = {
        present: Yj,
        actionButtons: zs,
        keyNames: as,
        scaleCaps: ps,
        sizeBesidePreview: os,
        elements: Ys.hudElements,
        selected: Xs,
        onSelect: Ls,
        rowIconsOpen: Ns,
        onRowIconsOpen: Ks,
        onScalePreview: (ss, ds) => {
          var xs;
          null === (xs = Ts.current) || void 0 === xs || xs.setScale(ss, ds)
        },
        onScale: (ss, ds) => {
          dj(ss, {
            scale: ds
          }), (0, Rs.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `size:${ss}`
          })
        },
        onHidden: (ss, ds) => {
          dj(ss, {
            hidden: ds
          }), (0, Rs.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `${ds?"hide":"show"}:${ss}`
          })
        },
        onReset: ss => {
          dj(ss, bs.d)
        },
        locked: sj,
        lockable: Bj,
        onLocked: Jj,
        note: (ds, xs) => {
          const fs = xs && Vs.length > 0 ? ss("hudLayout:overlapsNote", {
            names: (0, ys.u)(Vs, zs, ss, as)
          }) : null;
          if (xs && Is(ds, As)) return (0, gs.jsxs)(gs.Fragment, {
            children: [fs && (0, gs.jsx)("span", {
              children: fs
            }), (0, gs.jsx)("span", {
              children: ss("hudLayout:floatingJoystickNote")
            }), !os && (0, gs.jsx)(Qs, {})]
          });
          if (fs) return fs;
          const Bs = xs && sj.has(ds) ? ss("hudLayout:lockedNote") : null,
            Gs = xs && ls.has(ds) ? ss("hudLayout:contextSlotNote") : null;
          if (Bs || Gs) return (0, gs.jsxs)(gs.Fragment, {
            children: [Bs && (0, gs.jsx)("span", {
              children: Bs
            }), Gs && (0, gs.jsx)("span", {
              children: Gs
            })]
          });
          if (xs && (0, Ds.D)(ds, Ys.hudElements[ds]) && Gj(ds)) return ss("hudLayout:rowIconNote");
          const Xs = vd[ds];
          return xs && Xs ? ss(Xs) : (0, ys.y)(ds) && (0, bs.u)(Ys.hudElements, ds) ? ss("hudLayout:inventoryHiddenNote", {
            name: (0, ys.v)(ds, zs, ss, as)
          }) : null
        }
      };
      return (0, gs.jsxs)("div", {
        ref: Zs,
        className: "HudLayoutSettings",
        children: [(0, gs.jsxs)("div", {
          ref: ns,
          className: "HudLayoutBody",
          children: [(0, gs.jsx)("div", {
            className: "HudLayoutOrientation",
            children: ss("landscape" === Gs ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
          }), (0, gs.jsx)(ud, {
            preview: {
              layout: ds,
              orientation: Gs,
              selected: Xs,
              onSelect: Ls,
              onMove: fj,
              canMove: Gj,
              actionButtons: zs,
              joystickFixed: As,
              presence: Us,
              keyNames: as,
              maxHeight: Cs,
              apiRef: Ts,
              onMeasured: es,
              onReady: Ps,
              lockable: Bj
            },
            quick: {
              layout: Ys,
              actionButtons: zs,
              keyNames: as,
              scaleCaps: ps,
              overlaps: Vs,
              onScale: Xj.onScale,
              onHidden: Xj.onHidden,
              onReset: Xj.onReset,
              locked: sj,
              lockable: Bj,
              onLocked: Jj
            },
            onFullScreen: () => {
              ts(!0)
            },
            resting: Ms,
            onSidePanel: ms
          }), Ms && (0, gs.jsx)(Kd, {
            layout: ds,
            orientation: Gs,
            selected: Xs,
            onSelect: Ls,
            onMove: fj,
            canMove: Gj,
            actionButtons: zs,
            joystickFixed: As,
            presence: Us,
            keyNames: as,
            onScale: Xj.onScale,
            onHidden: Xj.onHidden,
            onReset: Xj.onReset,
            locked: sj,
            lockable: Bj,
            onLocked: Jj,
            apiRef: Ts,
            onClose: hs
          }), (0, gs.jsx)(Hd, {
            safe: Ys.hudSafe,
            onCommit: ss => {
              jj((ds => (0, bs.Ab)(ds, Gs, ss)))
            },
            onPreview: ss => {
              var ds;
              null === (ds = Ts.current) || void 0 === ds || ds.setSafe(ss)
            }
          }), (0, gs.jsx)(ws.e, {
            label: ss("hudLayout:snapCentre"),
            checked: ds.hudSnapCentre,
            onClick: ss => {
              (0, bs.ib)(ss)
            },
            circleInfoText: ss("hudLayout:snapCentreInfo")
          }), (0, gs.jsx)(pd, {
            ...Xj
          }), (0, gs.jsx)(ws.i, {
            label: ss("hudLayout:shape"),
            options: bs.N.map((ds => ({
              value: ds,
              label: ss(`hudLayout:shape_${ds}`)
            }))),
            value: ds.hudShape,
            onChange: ss => {
              jj((ds => ({
                ...ds,
                hudShape: ss
              }))), (0, Rs.reportAnalyticsClick)({
                id: "hud_layout.shape",
                value: ss
              })
            }
          }), (0, gs.jsx)(ws.l, {
            name: ss("hudLayout:opacity"),
            min: bs.h,
            max: 1,
            step: .05,
            initValue: ds.hudKeyOpacity,
            format: ss => `${Math.round(100*ss)}%`,
            circleInfoText: ss("hudLayout:opacityInfo"),
            onChange: ss => {
              var ds;
              null === (ds = Ts.current) || void 0 === ds || ds.setKeyStyle({
                hudKeyOpacity: ss
              })
            },
            onChangeComplete: ss => {
              (0, bs.gb)(ss), (0, Rs.reportAnalyticsClick)({
                id: "hud_layout.edit",
                value: "opacity"
              })
            }
          }), (0, gs.jsx)(Vd, {
            colour: ds.hudKeyColour,
            previewApi: Ts
          })]
        }), (0, gs.jsx)(Es.Q, {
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
              !0 === await ss.getResult() && (0, bs.Z)()
            }()
          },
          children: ss("hudLayout:resetAll")
        })]
      })
    }
    const Td = 350;
    const yd = [function() {
      const {
        t: ss
      } = (0, fs.I)(), [ds, xs] = (0, Bs.useState)(!1), Gs = (0, Bs.useRef)(null);
      return (0, Bs.useEffect)((() => {
        var ss;
        ds && (null === (ss = Gs.current) || void 0 === ss || ss.scrollIntoView({
          block: "start",
          behavior: "smooth"
        }))
      }), [ds]), (0, gs.jsxs)("div", {
        className: "HudLayoutSection",
        children: [(0, gs.jsx)(vs.c, {
          ref: Gs,
          icon: "arrows-up-down-left-right",
          title: ss("hudLayout:title"),
          sub: ss("hudLayout:entrySub"),
          expanded: ds,
          onClick: () => {
            xs(!ds)
          }
        }), ds && (0, gs.jsx)(Ud, {})]
      })
    }, function() {
      const {
        t: ss
      } = (0, fs.I)(), {
        gameState: ds
      } = (0, qs.o)(["gameState"]), xs = (0, Ss.l)((0, Ls.g)("runningSpeed"), (0, Ls.g)("walkingSpeed")), Bs = !(0, bs.u)((0, Ws.d)().hudElements, "sprint");
      return "inGame" !== ds || xs ? (0, gs.jsx)(ws.e, {
        label: ss("touchSettings:sprintKey"),
        checked: Bs,
        onClick: ss => {
          (0, bs.bb)("sprint", !ss), (0, Rs.reportAnalyticsClick)({
            id: "touch_settings.sprint_key",
            value: ss ? "show" : "hide"
          })
        },
        circleInfoText: ss("touchSettings:sprintKeyInfo")
      }) : null
    }, function() {
      const {
        t: ss
      } = (0, fs.I)(), {
        joystickMode: ds,
        touchSpeedCurve: xs,
        autorun: Bs,
        jumpLock: Gs,
        touchEdgeGuard: Ys
      } = (0, qs.o)(["clientEscMenuOptions"]).clientEscMenuOptions;
      return (0, gs.jsxs)(gs.Fragment, {
        children: [(0, gs.jsx)(ws.i, {
          label: ss("settingsMenu:joystick"),
          options: us.Ub.map((ds => ({
            value: ds,
            label: ss(es[ds])
          }))),
          value: ds,
          onChange: ss => {
            qs.c.setClientEscMenuOptions({
              joystickMode: ss
            })
          },
          circleInfoText: ss("settingsMenu:joystickInfo")
        }), (0, gs.jsx)(ws.e, {
          label: ss("settingsMenu:preciseWalking"),
          checked: xs,
          onClick: ss => {
            qs.c.setClientEscMenuOptions({
              touchSpeedCurve: ss
            })
          },
          circleInfoText: ss("settingsMenu:preciseWalkingInfo")
        }), (0, gs.jsx)(ws.e, {
          label: ss("settingsMenu:autoRun"),
          checked: Bs,
          onClick: ss => {
            qs.c.setClientEscMenuOptions({
              autorun: ss
            })
          },
          circleInfoText: ss("settingsMenu:autoRunInfo")
        }), (0, gs.jsx)(ws.e, {
          label: ss("settingsMenu:jumpLock"),
          checked: Gs,
          onClick: ss => {
            qs.c.setClientEscMenuOptions({
              jumpLock: ss
            })
          },
          circleInfoText: ss("settingsMenu:jumpLockInfo")
        }), (0, gs.jsx)(ws.e, {
          label: ss("touchSettings:stopAtEdges"),
          checked: Ys,
          onClick: ss => {
            qs.c.setClientEscMenuOptions({
              touchEdgeGuard: ss
            })
          },
          circleInfoText: ss("touchSettings:stopAtEdgesInfo")
        })]
      })
    }, function() {
      return (0, gs.jsx)(ps.c, {})
    }, function() {
      const {
        t: ss
      } = (0, fs.I)(), {
        clientEscMenuOptions: ds
      } = (0, qs.o)(["clientEscMenuOptions"]);
      return (0, cs.c)() ? (0, gs.jsx)(ws.e, {
        label: ss("settingsMenu:vibration"),
        checked: ds.vibration,
        onClick: ss => {
          qs.c.setClientEscMenuOptions({
            vibration: ss
          })
        },
        circleInfoText: ss("settingsMenu:vibrationInfo")
      }) : null
    }];

    function Zd() {
      return (0, gs.jsx)(gs.Fragment, {
        children: yd.map(((ss, ds) => (0, gs.jsx)(ss, {}, ds)))
      })
    }
    var Cd = xs(10849),
      Ad = xs(10842),
      zd = xs(2030);

    function ld() {
      const {
        t: ss
      } = (0, fs.I)(), ds = (0, Cd.o)(), xs = Ad.i.filter((ss => void 0 !== ds[ss])).length;
      return (0, gs.jsx)("div", {
        className: "ControlsContainer QuickChatPhrasesSection",
        children: (0, gs.jsxs)(Qd, {
          title: ss("quickChat:settingsTitle"),
          defaultOpen: !1,
          children: [Ad.i.map(((ss, xs) => (0, gs.jsx)(od, {
            phraseKey: ss,
            number: xs + 1,
            custom: ds[ss]
          }, ss))), xs > 1 && (0, gs.jsx)(Es.Q, {
            className: "QuickChatPhrasesResetAll",
            onClick: Cd.d,
            children: ss("quickChat:resetAll")
          })]
        })
      })
    }

    function od(ss) {
      let {
        phraseKey: ds,
        number: xs,
        custom: Gs
      } = ss;
      const {
        t: Ys
      } = (0, fs.I)(), Xs = Ys(ds), rs = null !== Gs && void 0 !== Gs ? Gs : Xs, qs = (0, Bs.useRef)(null);
      return (0, Bs.useEffect)((() => {
        const ss = qs.current;
        return () => {
          var xs;
          ss && (null !== (xs = (0, Cd.b)()[ds]) && void 0 !== xs ? xs : Xs) === rs && (0, Cd.k)(ds, ss.value, Xs)
        }
      }), [ds, Xs, rs]), (0, gs.jsxs)("div", {
        className: "ControlRow QuickChatPhraseRow",
        children: [(0, gs.jsx)(zd.e, {
          domRef: qs,
          className: "QuickChatPhraseInput",
          defaultValue: rs,
          maxLength: dj.Dd,
          ariaLabel: Ys("quickChat:phraseNumber", {
            number: xs
          }),
          onEnter: () => {
            var ss;
            null === (ss = qs.current) || void 0 === ss || ss.blur()
          },
          onBlur: () => {
            var ss;
            const xs = qs.current;
            xs && ((0, Cd.k)(ds, xs.value, Xs), xs.value = null !== (ss = (0, Cd.b)()[ds]) && void 0 !== ss ? ss : Xs)
          }
        }, rs), (0, gs.jsx)(Es.Z, {
          className: "QuickChatPhraseReset",
          disabled: void 0 === Gs,
          ariaLabel: Ys("quickChat:resetPhrase", {
            number: xs
          }),
          onClick: () => {
            (0, Cd.h)(ds)
          },
          children: (0, gs.jsx)(Ts.e, {
            name: "rotate-left"
          })
        })]
      })
    }
    var md = xs(5704);

    function Id() {
      const {
        t: ss
      } = (0, fs.I)(), {
        isTouchScreen: ds,
        clientEscMenuOptions: xs,
        gameState: Ys
      } = (0, qs.o)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), Xs = (0, Ls.g)("ezBridging"), rs = (0, Ls.g)("ezTowering"), Fs = "inGame" !== Ys || !0 === Xs, is = (0, Vs.f)(), ps = null !== is && ("inGame" !== Ys || !0 === rs), [, us] = (0, Bs.useReducer)((ss => ss + 1), 0), es = (0, Os.g)(), [Rs, Ss] = (0, Bs.useState)(md.f);
      return (0, gs.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [es && (0, gs.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, gs.jsx)("div", {
            children: ss("controller:settingsControlsNote")
          }), (0, gs.jsx)(Es.Z, {
            onClick: () => {
              qs.c.set({
                openSettingsCategory: "controller"
              })
            },
            children: ss("controller:settingsOpenController")
          })]
        }), (0, Ns.isTouchscreen)() && !(0, Ns.isMobile)() ? (0, gs.jsx)(gs.Fragment, {
          children: (0, gs.jsx)(ws.e, {
            label: ss("settingsMenu:useTouchControls"),
            checked: Rs,
            onClick: ss => {
              (0, md.c)(ss), Ss(ss)
            }
          })
        }) : null, ds && (0, gs.jsx)(Zd, {}), (ds || es) && (0, gs.jsx)(ld, {}), Fs && (0, gs.jsx)(ws.e, {
          label: ss("settingsMenu:ezBridging"),
          checked: xs.ezBridging,
          onClick: ss => {
            qs.c.setClientEscMenuOptions({
              ezBridging: ss
            })
          },
          circleInfoText: ss("settingsMenu:ezBridgingInfo")
        }), ps && (0, gs.jsx)(ws.e, {
          label: ss("settingsMenu:ezTowering"),
          checked: xs.ezTowering,
          onClick: ss => {
            qs.c.setClientEscMenuOptions({
              ezTowering: ss
            })
          },
          circleInfoText: ss("jump" === is ? "ezTowering:jumpInfo" : "settingsMenu:ezToweringInfo")
        }), (0, gs.jsx)(ws.e, {
          label: ss("settingsMenu:crouchToggle"),
          checked: xs.crouchIsToggle,
          onClick: ss => {
            qs.c.setClientEscMenuOptions({
              crouchIsToggle: ss
            })
          },
          circleInfoText: ss("settingsMenu:crouchToggleInfo")
        }), (0, gs.jsx)(ws.e, {
          label: ss("settingsMenu:hideUiToggle"),
          checked: xs.hideUiIsToggle,
          onClick: ss => {
            qs.c.setClientEscMenuOptions({
              hideUiIsToggle: ss
            })
          },
          circleInfoText: ss("settingsMenu:hideUiToggleInfo")
        }), "mouseOnly" !== (0, Ks.d)() && (0, gs.jsx)(ws.l, {
          name: ss("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: xs.touchscreenSensitivity,
          onChange: ss => {
            qs.c.setClientEscMenuOptions({
              touchscreenSensitivity: ss
            })
          }
        }), !(0, Ns.isMobile)() && (0, gs.jsx)(ws.l, {
          name: ss("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: xs.mouseSensitivity,
          onChange: ss => {
            qs.c.setClientEscMenuOptions({
              mouseSensitivity: ss
            })
          }
        }), !(0, Ns.isMobile)() && (0, gs.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, gs.jsx)("div", {
            className: "SliderText",
            children: ss("settingsMenu:keyBindings")
          }), Gs.i.map((ds => (0, gs.jsx)(Qd, {
            title: ss(ds.name.translationKey, ds.name.params),
            defaultOpen: Gs.k.has(ds.id),
            children: ds.actions.map((ss => (0, gs.jsx)(kd, {
              noaAction: ss,
              forceUpdate: us,
              clashesWith: ds.clashesWith,
              showPadGlyph: es
            }, ss)))
          }, ds.name.translationKey))), (0, gs.jsx)(Es.Q, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, Gs.I)(), us()
            },
            children: ss("controls:resetBindings")
          })]
        })]
      })
    }

    function Qd(ss) {
      let {
        title: ds,
        defaultOpen: xs,
        children: fs
      } = ss;
      const [Gs, Ys] = (0, Bs.useState)(xs);
      return (0, gs.jsxs)("div", {
        className: rs()("ControlsSection", {
          Collapsed: !Gs
        }),
        children: [(0, gs.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            Ys(!Gs)
          },
          children: [(0, gs.jsx)("div", {
            className: "ControlsSectionTitle",
            children: ds
          }), (0, gs.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), Gs && (0, gs.jsx)("div", {
          className: "ControlsSectionRows",
          children: fs
        })]
      })
    }

    function kd(ss) {
      let {
        noaAction: ds,
        forceUpdate: xs,
        clashesWith: Xs,
        showPadGlyph: qs
      } = ss;
      const {
        t: Ns
      } = (0, fs.I)(), Ks = (0, is.d)(ds), [ws, Ls] = (0, Bs.useState)(!1), [Vs, Os] = (0, Bs.useState)("controls:clickToEnterNewBinding"), [ps, us] = (0, Bs.useState)(null), [es, Rs] = (0, Bs.useState)(null), Ss = (0, Bs.useRef)(null);
      (0, Bs.useEffect)((() => {
        ws && Ss.current && Ss.current.focus()
      }), [ws]);
      const bs = Gs.v[ds].filter((ss => Ys.j[ss]));
      let Ws = null;
      const cs = [],
        Hs = Xs.flatMap((ss => {
          var ds, xs;
          return null !== (ds = null === (xs = Gs.i.find((ds => ds.id === ss))) || void 0 === xs ? void 0 : xs.actions) && void 0 !== ds ? ds : []
        }));
      for (const fs of Hs) {
        if (fs === ds) continue;
        const ss = Gs.v[fs];
        for (const ds of ss) bs.includes(ds) && cs.push(Ns(Gs.z[fs].translationKey, Gs.z[fs].params))
      }
      cs.length > 0 && (Ws = Ns("controls:sharedBindingsWarning") + " ", Ws += cs.join(", "));
      const vs = () => {
          Ls(!1), us(null), Os("controls:clickToEnterNewBinding"), Rs(null)
        },
        Us = () => "BindingInput_" + ds;
      return (0, gs.jsxs)("div", {
        className: rs()("ControlRow", {
          WarningBorder: null !== Ws
        }),
        children: [(0, gs.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, gs.jsxs)("div", {
            className: "ControlName",
            children: [Ns(Gs.z[ds].translationKey, Gs.z[ds].params), qs && Ks && (0, gs.jsx)(Fs.e, {
              glyph: Ks,
              className: "ControlPadGlyph"
            })]
          }), (0, gs.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, gs.jsxs)("div", {
              className: "ControlBindingsList",
              children: [bs.map((ss => (0, gs.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, gs.jsx)("div", {
                  children: (0, Gs.q)(ss)
                }), (0, gs.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const fs = (0, Gs.B)(ds, ss);
                    fs.isError() ? Rs(fs.asError().message) : Rs(null), xs()
                  },
                  children: "\xd7"
                })]
              }, ss))), !ws && (0, gs.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                onClick: () => {
                  Ls(!0), Rs(null)
                },
                children: (0, gs.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), ws && (0, gs.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, gs.jsxs)("div", {
                className: "InputContainer",
                children: [(0, gs.jsx)("div", {
                  className: "InputOverlay",
                  children: ps ? (0, Gs.q)(ps) : (0, gs.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: Ns(Vs)
                  })
                }), (0, gs.jsx)("input", {
                  ref: Ss,
                  id: Us(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: ss => {
                    if ("Escape" === ss.code) return vs(), ss.preventDefault(), void ss.stopPropagation();
                    const ds = ss.code;
                    Ys.e.includes(ds) ? (Rs(null), us(ds)) : (Rs("controls:keyIsReserved"), us(null)), ss.preventDefault(), ss.stopPropagation()
                  },
                  onMouseDown: ss => {
                    const ds = "Mouse" + (ss.button + 1);
                    document.activeElement && document.activeElement.id === Us() ? Ys.e.includes(ds) ? (Rs(null), us(ds)) : (Rs("controls:keyIsReserved"), us(null)) : Os("controls:enterNewBinding"), ss.stopPropagation()
                  },
                  onBlur: () => {
                    Os("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, gs.jsx)(Es.e, {
                onPointerDown: ss => {
                  ss.preventDefault()
                },
                onClick: () => {
                  (0, Gs.e)(ds, ps), xs(), vs()
                },
                className: "ControlBindingAddButton",
                disabled: null === ps,
                children: Ns("general:add")
              }), (0, gs.jsx)("div", {
                className: "ControlBindingAddCancel",
                onClick: () => {
                  vs()
                },
                children: "\xd7"
              })]
            }), es && (0, gs.jsx)("div", {
              className: "ControlBindingError",
              children: Ns(es)
            })]
          })]
        }), Ws && (0, gs.jsx)("div", {
          className: "ControlRowWarning",
          children: Ws
        })]
      })
    }
  },
  10938: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ys
    });
    var fs = xs(66),
      Bs = xs(1676),
      Gs = xs(1518);
    const Ys = (0, fs.forwardRef)((function(ss, ds) {
      let {
        icon: xs,
        title: fs,
        sub: Ys,
        expanded: Xs,
        onClick: rs
      } = ss;
      return (0, Gs.jsxs)("button", {
        ref: ds,
        type: "button",
        className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
        "aria-expanded": Xs,
        onClick: rs,
        children: [(0, Gs.jsx)(Bs.e, {
          name: xs,
          className: "FeaturedSettingsEntryIcon"
        }), (0, Gs.jsxs)("span", {
          className: "FeaturedSettingsEntryText",
          children: [(0, Gs.jsx)("span", {
            className: "FeaturedSettingsEntryTitle",
            children: fs
          }), (0, Gs.jsx)("span", {
            className: "FeaturedSettingsEntrySub",
            children: Ys
          })]
        }), (0, Gs.jsx)("span", {
          className: "FeaturedSettingsEntryChevron",
          children: "\u25be"
        })]
      })
    }))
  },
  10972: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ys
    });
    var fs = xs(1311),
      Bs = xs.n(fs),
      Gs = xs(1518);

    function Ys(ss) {
      let {
        label: ds,
        value: xs,
        swatches: fs,
        customLabel: Ys,
        onChange: Xs
      } = ss;
      const rs = !fs.some((ss => ss.colour === xs));
      return (0, Gs.jsxs)("div", {
        className: "SettingBox SettingsColourRow",
        children: [(0, Gs.jsx)("div", {
          className: "SliderText",
          children: ds
        }), (0, Gs.jsxs)("div", {
          className: "SettingsSwatches",
          role: "radiogroup",
          "aria-label": ds,
          children: [fs.map((ss => (0, Gs.jsx)("button", {
            type: "button",
            role: "radio",
            "aria-checked": ss.colour === xs,
            "aria-label": ss.label,
            "data-pad-focusable": !0,
            className: Bs()("SettingsSwatch", {
              Selected: ss.colour === xs
            }),
            style: {
              background: ss.colour
            },
            onClick: () => {
              Xs(ss.colour)
            }
          }, ss.colour))), (0, Gs.jsx)("label", {
            className: Bs()("SettingsSwatch SettingsSwatchCustom", {
              Selected: rs
            }),
            style: rs ? {
              background: xs
            } : void 0,
            title: Ys,
            "data-pad-focusable": !0,
            children: (0, Gs.jsx)("input", {
              type: "color",
              "aria-label": Ys,
              value: xs,
              onChange: ss => {
                Xs(ss.target.value)
              }
            })
          })]
        })]
      })
    }
  },
  10969: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Bs
    });
    var fs = xs(66);

    function Bs(ss, ds) {
      (0, fs.useEffect)((() => {
        var xs;
        null === (xs = ss.current) || void 0 === xs || xs.toggleAttribute("inert", ds)
      }), [ss, ds])
    }
  },
  10739: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => is,
      f: () => Fs,
      i: () => qs,
      j: () => Os,
      m: () => ps,
      q: () => Ks
    });
    var fs = xs(2017),
      Bs = xs(2106);
    const Gs = ss => ss >= 56320 && ss <= 57343,
      Ys = ss => ss >= 55296 && ss <= 56319,
      Xs = (ss, ds) => ds >= 2 && Gs(ss.charCodeAt(ds - 1)) && Ys(ss.charCodeAt(ds - 2)) ? ds - 2 : Math.max(0, ds - 1),
      rs = (ss, ds) => {
        let xs;
        var fs, Bs;
        return xs = ss.start !== ss.end ? ds < 0 ? ss.start : ss.end : ds < 0 ? Xs(ss.value, ss.start) : (fs = ss.value, (Bs = ss.start) + 1 < fs.length && Ys(fs.charCodeAt(Bs)) && Gs(fs.charCodeAt(Bs + 1)) ? Bs + 2 : Math.min(fs.length, Bs + 1)), {
          value: ss.value,
          start: xs,
          end: xs
        }
      },
      Es = ["text", "search", "url", "email", "tel", "password", "number"],
      qs = ss => !(!(0, Bs.c)(ss) || ss.isContentEditable || ss.hasAttribute("data-pad-no-osk")) && (ss instanceof HTMLTextAreaElement || ss instanceof HTMLInputElement && Es.includes(ss.type)),
      Ns = ss => null !== ss.selectionStart,
      Ks = ss => {
        var ds, xs;
        const {
          value: fs
        } = ss;
        return {
          value: fs,
          start: null !== (ds = ss.selectionStart) && void 0 !== ds ? ds : fs.length,
          end: null !== (xs = ss.selectionEnd) && void 0 !== xs ? xs : fs.length
        }
      },
      ws = (ss, ds, xs) => {
        if (ss.readOnly) return;
        const Bs = ss instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(Bs, "value").set.call(ss, ds.value), Ns(ss) && ss.setSelectionRange(ds.start, ds.end), (0, fs.h)(ss, new InputEvent("input", {
          bubbles: !0,
          inputType: xs
        }))
      };
    let Ls = !1;
    const Vs = (ss, ds) => !!document.execCommand(ss, !1, ds) || (Ls || (Ls = !0, console.warn(`execCommand("${ss}") failed; the on-screen keyboard is setting the value directly`)), !1),
      Fs = (ss, ds) => {
        Vs("insertText", ds) || ws(ss, function(ss, ds) {
          let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
          const fs = ss.value.slice(0, ss.start),
            Bs = ss.value.slice(ss.end);
          let Gs = xs < 0 ? ds.length : Math.max(0, xs - fs.length - Bs.length);
          Gs > 0 && Gs < ds.length && Ys(ds.charCodeAt(Gs - 1)) && Gs--;
          const Xs = ds.slice(0, Gs),
            rs = fs.length + Xs.length;
          return {
            value: fs + Xs + Bs,
            start: rs,
            end: rs
          }
        }(Ks(ss), ds, ss.maxLength), "insertText")
      },
      is = ss => {
        Vs("delete") || ws(ss, (ss => {
          const ds = ss.start === ss.end ? Xs(ss.value, ss.start) : ss.start;
          return {
            value: ss.value.slice(0, ds) + ss.value.slice(ss.end),
            start: ds,
            end: ds
          }
        })(Ks(ss)), "deleteContentBackward")
      },
      Os = (ss, ds) => {
        if (!Ns(ss)) return;
        const xs = rs(Ks(ss), ds);
        ss.setSelectionRange(xs.start, xs.end)
      },
      ps = ss => {
        Ns(ss) && 0 === ss.selectionStart && 0 === ss.selectionEnd && ss.setSelectionRange(ss.value.length, ss.value.length)
      }
  },
  10893: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => rs
    });
    var fs = xs(16),
      Bs = xs(2709),
      Gs = xs(1636),
      Ys = xs(1704),
      Xs = xs(5571);
    const rs = async () => {
      if ((0, Ys.j)()) {
        if (!0 !== await Gs.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            destructive: !0
          }).getResult() || "inGame" !== fs.c.get("gameState")) return
      }
      const ss = await (0, Xs.e)();
      "stay" !== ss && "inGame" === fs.c.get("gameState") && ("save" === ss && (0, Xs.m)(), (0, Bs.f)())
    }
  },
  10897: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => rs,
      e: () => Gs,
      g: () => Ys,
      k: () => Bs,
      l: () => Xs
    });
    var fs = xs(2400);
    const Bs = "controllerPadShopOpen",
      Gs = ss => fs.r.includes(ss),
      Ys = ss => Object.values(ss).some((ss => !1 !== ss.canBuy && !ss.isRewardedAd)),
      Xs = (ss, ds, xs) => {
        var fs, Bs, Ys, Xs;
        const rs = ss.filter((ss => !Gs(ss))),
          Es = null !== ds && ss.includes(ds) ? ds : null;
        return null !== Es && !Gs(Es) && xs(Es) ? Es : null !== (fs = null !== (Bs = null !== (Ys = null !== (Xs = rs.find(xs)) && void 0 !== Xs ? Xs : rs[0]) && void 0 !== Ys ? Ys : Es) && void 0 !== Bs ? Bs : ss[0]) && void 0 !== fs ? fs : null
      },
      rs = ss => ss.userInput || ss.isRewardedAd || "boolean" === typeof ss.isSelected ? null : JSON.stringify([ss.image, ss.cost, ss.currency, ss.amount, ss.customTitle, ss.buyButtonText, ss.description, ss.canBuy])
  },
  10918: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Es,
      g: () => qs
    });
    var fs = xs(66),
      Bs = xs(1765),
      Gs = xs(2364),
      Ys = xs(1725),
      Xs = xs(1751),
      rs = xs(1518);
    const Es = () => {
        const ss = (0, Ys.y)();
        if ((0, fs.useEffect)((() => {
            (0, Ys.n)()
          }), []), !ss) return null;
        const {
          ControllerCategory: ds
        } = ss;
        return (0, rs.jsx)(Xs.b, {
          children: (0, rs.jsx)(ds, {})
        })
      },
      qs = () => {
        var ss;
        const ds = (0, Ys.y)(),
          [, xs] = (0, fs.useReducer)((ss => ss + 1), 0);
        return (0, Bs.e)(Gs.b, xs), null !== (ss = null === ds || void 0 === ds ? void 0 : ds.hasActivePad()) && void 0 !== ss && ss
      }
  },
  10728: (ss, ds, xs) => {
    xs.d(ds, {
      D: () => Ws,
      F: () => es,
      J: () => Rs,
      N: () => Fs,
      P: () => rs,
      Q: () => qs,
      c: () => is,
      g: () => bs,
      j: () => gs,
      l: () => us,
      n: () => Ls,
      q: () => Vs,
      r: () => Ks,
      t: () => ws,
      w: () => Ss,
      z: () => Es
    });
    var fs = xs(19),
      Bs = xs(2017),
      Gs = xs(10733),
      Ys = xs(10739),
      Xs = xs(3773);
    const rs = ss => (0, Ys.i)(ss),
      Es = ss => {
        const ds = ss.getBoundingClientRect();
        return {
          x: ds.left + ds.width / 2,
          y: ds.top + ds.height / 2
        }
      },
      qs = (ss, ds, xs) => ({
        bubbles: !0,
        cancelable: !0,
        composed: !0,
        view: window,
        clientX: ss.x,
        clientY: ss.y,
        screenX: ss.x,
        screenY: ss.y,
        button: ds,
        buttons: xs,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: !0
      }),
      Ns = (ss, ds) => {
        (0, Bs.h)(ss, ds)
      },
      Ks = function(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const fs = 0 === xs ? 1 : 2;
        Ns(ss, new PointerEvent("pointerdown", qs(ds, xs, fs))), Ns(ss, new MouseEvent("mousedown", qs(ds, xs, fs)))
      },
      ws = function(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        Ns(ss, new PointerEvent("pointerup", qs(ds, xs, 0))), Ns(ss, new MouseEvent("mouseup", qs(ds, xs, 0)))
      },
      Ls = function(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        Ks(ss, ds, xs), ws(ss, ds, xs), Ns(ss, 0 === xs ? new MouseEvent("click", qs(ds, 0, 0)) : new MouseEvent("contextmenu", qs(ds, 2, 0)))
      },
      Vs = function(ss, ds, xs) {
        let {
          leaveBelow: fs = null,
          enterBelow: Bs = null
        } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        if (ss !== ds) {
          if (null !== ss && void 0 !== ss && ss.isConnected) {
            const Bs = {
              ...qs(xs, 0, 0),
              relatedTarget: ds
            };
            Ns(ss, new PointerEvent("pointerout", Bs)), Ns(ss, new MouseEvent("mouseout", Bs));
            const Gs = ss => !!ds && ss.contains(ds) || !!fs && ss.contains(fs);
            for (let ds = ss; ds && !Gs(ds); ds = ds.parentElement) Ns(ds, new PointerEvent("pointerleave", {
              ...Bs,
              bubbles: !1
            })), Ns(ds, new MouseEvent("mouseleave", {
              ...Bs,
              bubbles: !1
            }))
          }
          if (ds) {
            const fs = {
              ...qs(xs, 0, 0),
              relatedTarget: ss
            };
            Ns(ds, new PointerEvent("pointerover", fs)), Ns(ds, new MouseEvent("mouseover", fs));
            const Gs = [],
              Ys = ds => !(null === ss || void 0 === ss || !ss.isConnected) && ds.contains(ss) || !!Bs && ds.contains(Bs);
            for (let ss = ds; ss && !Ys(ss); ss = ss.parentElement) Gs.push(ss);
            for (const ss of Gs.reverse()) Ns(ss, new PointerEvent("pointerenter", {
              ...fs,
              bubbles: !1
            })), Ns(ss, new MouseEvent("mouseenter", {
              ...fs,
              bubbles: !1
            }));
            Ns(ds, new PointerEvent("pointermove", qs(xs, 0, 0))), Ns(ds, new MouseEvent("mousemove", qs(xs, 0, 0)))
          }
        } else ds && (Ns(ds, new PointerEvent("pointermove", qs(xs, 0, 0))), Ns(ds, new MouseEvent("mousemove", qs(xs, 0, 0))))
      },
      Fs = ss => {
        fs.k.EE(Gs.g, ss)
      },
      is = ss => {
        if (rs(ss)) return void Fs(ss);
        const ds = ss.hasAttribute("data-pad-focusable") ? ss.querySelector("a[href]") : null,
          xs = null !== ds && void 0 !== ds ? ds : ss;
        Ls(xs, Es(xs))
      },
      Os = ".Dropdown-root.is-open",
      ps = ss => {
        const ds = ss.querySelector(".Dropdown-control");
        return is(ds), ds
      },
      us = ss => {
        var ds;
        const xs = null !== (ds = ss.closest(Os)) && void 0 !== ds ? ds : ss.querySelector(Os);
        return xs ? ps(xs) : null
      },
      gs = ss => {
        for (const ds of document.querySelectorAll(Os)) ds.contains(ss) || ps(ds)
      },
      es = ss => null !== ss.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
      Rs = ss => {
        const ds = ss ? document.elementFromPoint(ss.x, ss.y) : null;
        return !(null === ds || void 0 === ds || !ds.closest("[data-pad-repeat]"))
      },
      Ss = ss => {
        var ds;
        return null !== (ds = [...ss.querySelectorAll("[data-pad-back]")].find(Xs.p)) && void 0 !== ds ? ds : null
      },
      bs = ss => {
        const ds = Ss(ss);
        return !!ds && (is(ds), !0)
      },
      Ws = ss => {
        var ds, xs, fs, Bs;
        return null !== (ds = null !== (xs = null !== (fs = ss.getAttribute("data-pad-key")) && void 0 !== fs ? fs : ss.getAttribute("href")) && void 0 !== xs ? xs : null === (Bs = ss.querySelector("a[href]")) || void 0 === Bs ? void 0 : Bs.getAttribute("href")) && void 0 !== ds ? ds : null
      }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);