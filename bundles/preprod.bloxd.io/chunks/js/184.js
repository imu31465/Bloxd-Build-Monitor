export const id = 184;
export const ids = [184];
export const modules = {
  11514: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Ut
    });
    var Lt = ht(22),
      Rt = ht(1418),
      At = ht(7327),
      bt = ht(1504);

    function Ut(tt) {
      let {
        note: pt
      } = tt;
      const {
        t: ht
      } = (0, Rt.A)(), {
        clientEscMenuOptions: Ut
      } = (0, Lt.l)(["clientEscMenuOptions"]);
      return (0, bt.jsx)(At.c, {
        label: ht("touchSettings:actionButtons"),
        checked: Ut.touchActionButtons,
        onClick: tt => {
          Lt.b.setClientEscMenuOptions({
            touchActionButtons: tt
          })
        },
        circleInfoText: ht("touchSettings:actionButtonsInfo"),
        note: pt
      })
    }
  },
  11501: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => wh,
      e: () => Nh
    });
    var Lt = ht(1418),
      Rt = ht(64),
      At = ht(2363),
      bt = ht(2370),
      Ut = ht(1330),
      Gt = ht.n(Ut),
      et = ht(1762),
      kt = ht(22),
      mt = ht(97),
      Tt = ht(764),
      Ot = ht(7327),
      rt = ht(3941),
      ft = ht(914),
      Kt = ht(2376),
      it = ht(2378),
      qt = ht(11506),
      ot = ht(11514),
      It = ht(424),
      Qt = ht(1504);
    const Yt = {
      floating: "settingsMenu:joystickFloating",
      fixed_shown: "settingsMenu:joystickFixed",
      fixed_hidden: "settingsMenu:joystickHidden"
    };
    var Bt = ht(1797),
      Dt = ht(11523),
      Mt = ht(4e3),
      Ct = ht(4073);
    var jt = ht(11528);
    var lt = ht(1631),
      Xt = ht(11531),
      st = ht(1716),
      dt = ht(1679),
      Wt = ht(11537);

    function ut(tt) {
      let {
        className: pt,
        keepPlace: ht
      } = tt;
      return ht ? (0, Qt.jsx)("div", {
        className: Gt()(pt, "Placeholder")
      }) : null
    }

    function Pt(tt) {
      let {
        id: pt,
        elements: ht,
        actionButtons: Rt,
        keyNames: At,
        className: bt,
        keepPlace: Ut,
        onHidden: Gt
      } = tt;
      const {
        t: kt
      } = (0, Lt.A)();
      if (!Wt.h[pt].hide) return (0, Qt.jsx)(ut, {
        className: bt,
        keepPlace: Ut
      });
      const mt = (0, Mt.w)(ht, pt);
      return (0, Qt.jsx)(et.S, {
        className: bt,
        ariaLabel: kt(mt ? "hudLayout:showElement" : "hudLayout:hideElement", {
          name: (0, Wt.t)(pt, Rt, kt, At)
        }),
        pressed: !mt,
        onClick: () => {
          Gt(pt, !mt)
        },
        children: (0, Qt.jsx)(dt.e, {
          name: mt ? "eye-slash" : "eye"
        })
      })
    }

    function gt(tt) {
      let {
        id: pt,
        elements: ht,
        actionButtons: Rt,
        keyNames: At,
        className: bt,
        keepPlace: Ut,
        onlyWhenMoved: Gt,
        locked: kt,
        onReset: mt
      } = tt;
      const {
        t: Tt
      } = (0, Lt.A)(), Ot = (0, Mt.P)(ht[pt]);
      return Gt && Ot ? (0, Qt.jsx)(ut, {
        className: bt,
        keepPlace: Ut
      }) : (0, Qt.jsx)(et.S, {
        className: bt,
        disabled: Ot || kt,
        ariaLabel: Tt("hudLayout:resetElement", {
          name: (0, Wt.t)(pt, Rt, Tt, At)
        }),
        analyticsClick: {
          id: "hud_layout.reset_element",
          value: pt
        },
        onClick: tt => {
          Gt && Zt(tt.currentTarget), mt(pt)
        },
        children: (0, Qt.jsx)(dt.e, {
          name: "rotate-left"
        })
      })
    }

    function Ft(tt) {
      let {
        id: pt,
        actionButtons: ht,
        keyNames: Rt,
        className: At,
        keepPlace: bt,
        locked: Ut,
        lockable: Gt,
        onLocked: kt
      } = tt;
      const {
        t: mt
      } = (0, Lt.A)();
      return Gt || Ut ? (0, Qt.jsx)(et.S, {
        className: At,
        ariaLabel: mt(Ut ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
          name: (0, Wt.t)(pt, ht, mt, Rt)
        }),
        pressed: Ut,
        active: Ut,
        analyticsClick: {
          id: "hud_layout.edit",
          value: `${Ut?"unlock":"lock"}:${pt}`
        },
        onClick: () => {
          kt(pt, !Ut)
        },
        children: (0, Qt.jsx)(dt.e, {
          name: Ut ? "lock" : "lock-open"
        })
      }) : (0, Qt.jsx)(ut, {
        className: At,
        keepPlace: bt
      })
    }

    function nt(tt) {
      let {
        className: pt,
        open: ht,
        name: Rt,
        onToggle: At
      } = tt;
      const {
        t: bt
      } = (0, Lt.A)();
      return (0, Qt.jsx)(et.S, {
        className: pt,
        ariaLabel: bt(ht ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
          name: Rt
        }),
        pressed: ht,
        analyticsClick: {
          id: "hud_layout.children",
          value: ht ? "close" : "open"
        },
        onClick: () => {
          At(!ht)
        },
        children: (0, Qt.jsx)(dt.e, {
          name: ht ? "angle-up" : "angle-down"
        })
      })
    }

    function vt(tt, pt) {
      var ht;
      tt.contains(document.activeElement) && pt.focus({
        preventScroll: !0
      }), null === (ht = (0, st.g)()) || void 0 === ht || ht.handOverPadFocus(tt, pt)
    }

    function Zt(tt) {
      const pt = tt.closest("[data-hud-row]"),
        ht = null === pt || void 0 === pt ? void 0 : pt.querySelector(".HudElementRowName");
      return !(!pt || !ht) && (vt(pt, ht), !0)
    }
    const yt = "button:not(:disabled), [role=button]:not([aria-disabled='true'])";

    function Nt(tt, pt) {
      return "joystick" === tt && !pt
    }

    function wt() {
      const {
        t: tt
      } = (0, Lt.A)();
      return (0, Qt.jsx)(et.S, {
        className: "HudFixJoystickButton",
        analyticsClick: {
          id: "hud_layout.fix_joystick"
        },
        onClick: tt => {
          const pt = tt.currentTarget;
          if (!Zt(pt)) {
            const tt = function(tt) {
              var pt, ht;
              const Lt = [tt.previousElementSibling, tt.nextElementSibling].find((tt => tt instanceof HTMLElement && tt.matches(yt)));
              return null !== (pt = null !== Lt && void 0 !== Lt ? Lt : null === (ht = tt.closest(".HudLayoutSidePanel, .HudFullScreenToolbar")) || void 0 === ht ? void 0 : ht.querySelector(`:is(${yt}):not(.HudFixJoystickButton)`)) && void 0 !== pt ? pt : null
            }(pt);
            tt && vt(pt, tt)
          }
          kt.b.setClientEscMenuOptions({
            joystickMode: "fixed_shown"
          })
        },
        children: tt("hudLayout:fixJoystick")
      })
    }
    var xt = ht(77),
      Ht = ht(1490),
      Vt = ht(4547),
      ct = ht(5143),
      zt = ht(11541),
      Et = ht(11544),
      St = ht(4066),
      Jt = ht(4079),
      tp = ht(5543),
      pp = ht(432),
      hp = ht(11549);
    const Lp = tt => ({
      [Wt.e]: tt
    });

    function Rp(tt) {
      let {
        id: pt,
        slot: ht,
        icon: Lt,
        label: At,
        hidden: bt,
        className: Ut,
        face: et
      } = tt;
      const kt = (0, Rt.useRef)(null);
      return (0, Rt.useLayoutEffect)((() => {
        et && kt.current && (0, hp.q)(kt.current, et)
      }), [et]), (0, Qt.jsxs)("div", {
        className: Gt()("TouchKeyHit", `TouchSlot${ht}`, Ut, {
          HudPreviewGhost: bt.has(pt)
        }),
        ...Lp(pt),
        children: [et && (0, Qt.jsx)("div", {
          ref: kt,
          className: Gt()("TouchKey", {
            Labelled: et.classList.contains("Labelled")
          })
        }), !et && (0, Qt.jsxs)("div", {
          className: Gt()("TouchKey", {
            Labelled: void 0 !== At
          }),
          children: [Lt && (0, Qt.jsx)(dt.e, {
            name: Lt
          }), void 0 !== At && (0, Qt.jsx)("span", {
            className: "TouchKeyLabel",
            children: At
          })]
        })]
      })
    }

    function Ap(tt) {
      let {
        item: pt,
        selected: ht
      } = tt;
      const Lt = (0, Rt.useRef)(null);
      return (0, Rt.useLayoutEffect)((() => {
        Lt.current && (0, hp.q)(Lt.current, pt)
      }), [pt]), (0, Qt.jsx)("div", {
        ref: Lt,
        className: Gt()("InvenItem", {
          Selected: ht
        })
      })
    }
    const bp = {
        emotes: "face-smile",
        perspective: "video",
        scoreboard: "list",
        tasks: "bars",
        cosmetics: "shirt",
        invite: "user-plus",
        settings: "gear"
      },
      Up = tt => void 0 === tt ? {} : {
        style: {
          "--parked": tt
        }
      };

    function Gp(tt) {
      let {
        id: pt,
        hidden: ht,
        parked: Lt,
        unslotted: Rt = !1
      } = tt;
      return (0, Qt.jsx)("div", {
        className: Gt()("TopRightIcon", Jt.q[pt], {
          HudPreviewGhost: ht.has(pt),
          [St.b]: void 0 !== Lt,
          [St.e]: Rt
        }),
        ...Up(Lt),
        children: (0, Qt.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          ...Lp(pt),
          children: (0, Qt.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, Qt.jsx)(dt.e, {
              name: bp[pt]
            })
          })
        })
      })
    }

    function ep(tt) {
      let {
        portraitPhone: pt,
        icons: ht,
        pinnedIcons: Lt,
        hidden: At,
        moved: bt,
        trayState: Ut
      } = tt;
      const et = pt ? (0, St.G)(ht) : [],
        kt = ht.filter((tt => "settings" === tt)),
        mt = ht.filter((tt => "settings" !== tt && !et.includes(tt))).reverse(),
        Tt = et.length > 0 && "gone" === Ut,
        Ot = [...kt, ...Tt ? ["tray"] : [], ...mt].filter((tt => "tray" === tt || At.has(tt) && !bt.has(tt))),
        rt = tt => {
          const pt = Ot.indexOf(tt);
          return pt < 0 ? void 0 : pt
        },
        ft = (tt, pt) => (0, Qt.jsx)(Gp, {
          id: tt,
          hidden: At,
          parked: pt ? rt(tt) : void 0,
          unslotted: pt && At.has(tt) && bt.has(tt)
        }, tt);
      return (0, Qt.jsxs)("div", {
        className: Gt()("TopRightIcons TouchInGame", {
          Column: pt
        }),
        children: [kt.map((tt => ft(tt, !0))), et.length > 0 && (0, Qt.jsxs)("div", {
          className: Gt()("TopRightIcon TopRightTrayToggle Open", {
            [St.b]: Tt
          }),
          ...Up(rt("tray")),
          children: [(0, Qt.jsx)("div", {
            className: Gt()("UiItemIcon SmallTextBold", {
              HudPreviewGhost: "filled" !== Ut
            }),
            children: (0, Qt.jsx)("div", {
              className: "ScaleOnHover",
              children: (0, Qt.jsx)(dt.e, {
                name: "ellipsis"
              })
            })
          }), (0, Qt.jsx)("div", {
            className: "TopRightTray",
            children: et.map((tt => ft(tt, !1)))
          })]
        }), mt.map((tt => (0, Qt.jsxs)(Rt.Fragment, {
          children: ["perspective" === tt && null !== Lt.rightOfCamera && (0, Qt.jsx)(kp, {
            icon: Lt.rightOfCamera
          }), ft(tt, !0)]
        }, tt))), null !== Lt.leftEnd && (0, Qt.jsx)(kp, {
          icon: Lt.leftEnd
        })]
      })
    }

    function kp(tt) {
      let {
        icon: pt
      } = tt;
      return (0, Qt.jsx)("div", {
        className: "TopRightIcon",
        children: (0, Qt.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          children: (0, Qt.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, Qt.jsx)(dt.e, {
              name: pt
            })
          })
        })
      })
    }

    function mp() {
      return (0, Qt.jsx)("div", {
        className: "SocialBarContainer",
        children: (0, Qt.jsx)("div", {
          className: "SocialBarOuter",
          children: (0, Qt.jsx)("div", {
            className: "SocialBar",
            children: (0, Qt.jsx)("div", {
              className: "CondensedSocialBarInner",
              children: (0, Qt.jsx)("div", {
                className: "CondensedSectionsContainer",
                children: (0, Qt.jsxs)("div", {
                  className: "CondensedSections",
                  children: [(0, Qt.jsxs)("div", {
                    className: "CondensedSection CondensedSectionFriendRequests",
                    children: [(0, Qt.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, Qt.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, Qt.jsx)(dt.e, {
                        name: "user-clock"
                      })
                    })]
                  }), (0, Qt.jsx)("div", {
                    className: "SocialBarDividerContainer",
                    children: (0, Qt.jsx)("div", {
                      className: "SocialBarDivider"
                    })
                  }), (0, Qt.jsxs)("div", {
                    className: "CondensedSection CondensedSectionOnlineFriends",
                    children: [(0, Qt.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, Qt.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, Qt.jsx)(dt.e, {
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
    const Tp = [{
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

    function Op(tt) {
      let {
        ghost: pt
      } = tt;
      const {
        t: ht
      } = (0, Lt.A)();
      return (0, Qt.jsx)("div", {
        className: Gt()("EffectInfosWrapper", {
          HudPreviewGhost: pt
        }),
        ...Lp("effects"),
        children: Tp.map((tt => {
          let {
            icon: pt,
            labelKey: Lt,
            level: Rt,
            leftMs: At
          } = tt;
          return (0, Qt.jsxs)("div", {
            className: "EffectInfo",
            children: [(0, Qt.jsx)("span", {
              className: "EffectInfoIcon HudPreviewEffectIcon",
              children: (0, Qt.jsx)(dt.e, {
                name: pt
              })
            }), (0, Qt.jsxs)("div", {
              className: Gt()("EffectInfoRightSide", {
                Untimed: null === At
              }),
              children: [(0, Qt.jsxs)("div", {
                className: "EffectInfoNameWrapper",
                children: [(0, Qt.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: ht(Lt)
                }), Rt > 1 && (0, Qt.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: (0, pp.P)(Rt)
                })]
              }), null !== At && (0, Qt.jsx)("div", {
                className: "EffectInfoDuration SmallTextLight",
                children: (0, pp.jb)(At)
              })]
            })]
          }, Lt)
        }))
      })
    }
    const rp = {
        J: "JumpKey",
        C: "CrouchKey"
      },
      fp = {
        P: {
          icon: "crosshairs",
          labelKey: "touchKeys:scope"
        },
        X: {
          icon: "feather-pointed",
          labelKey: "touchKeys:fly"
        }
      },
      Kp = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      ip = {
        0: "swords",
        1: "hammer",
        2: "cube",
        3: "cubes",
        5: "cookie"
      };

    function qp(tt) {
      let {
        presence: pt,
        portraitPhone: ht,
        hidden: Rt,
        actionButtons: At,
        joystickFixed: bt,
        keysAbove: Ut,
        auraBar: et,
        trayState: kt,
        moved: Tt
      } = tt;
      const {
        t: Ot
      } = (0, Lt.A)(), {
        faces: rt,
        items: ft
      } = pt, Kt = tt => ({
        HudPreviewGhost: (0, Wt.B)(tt).some((tt => Rt.has(tt)))
      });
      return (0, Qt.jsxs)("div", {
        className: "InGameUi HudPreviewInGameUi",
        children: [(0, Qt.jsx)("div", {
          className: "InGameHeaderContainer Touchscreen",
          children: (0, Qt.jsxs)("div", {
            className: "InGameHeader",
            children: [(0, Qt.jsx)("div", {
              className: "InGameHeaderLogo",
              children: "bloxd.io"
            }), (0, Qt.jsx)("div", {
              className: "InGameHeaderSpacer"
            }), (0, Qt.jsx)("div", {
              className: "InGameHeaderGameName",
              children: Ot("hudLayout:previewGameName")
            })]
          })
        }), (0, Qt.jsx)("div", {
          className: "TopLeftElements",
          children: (0, Qt.jsx)("div", {
            className: "InGameHeaderAndChat",
            children: (0, Qt.jsxs)("div", {
              className: "Chat",
              children: [(0, Qt.jsx)("div", {
                className: "ChatMessages HideScrollbar",
                children: [Ot("hudLayout:previewChatLine"), Ot("hudLayout:previewChatJoined", {
                  name: "Arthur"
                }), Ot("hudLayout:previewChatJoined", {
                  name: "Alex"
                })].map((tt => (0, Qt.jsx)("div", {
                  className: "MessageWrapper",
                  children: (0, Qt.jsx)("div", {
                    className: "TextFromServer",
                    children: (0, Qt.jsx)("div", {
                      className: "IndividualText",
                      children: tt
                    })
                  })
                }, tt)))
              }), (0, Qt.jsxs)("div", {
                className: "ChatIcons",
                children: [(0, Qt.jsx)("button", {
                  type: "button",
                  tabIndex: -1,
                  className: Gt()("ChatIconWrapper SmallTextLight", Kt("chat")),
                  ...Lp("chat"),
                  children: (0, Qt.jsx)(dt.e, {
                    name: "comment-dots",
                    className: "ChatIcon"
                  })
                }), (0, Qt.jsx)("div", {
                  className: "QuickChat",
                  children: (0, Qt.jsx)("button", {
                    type: "button",
                    tabIndex: -1,
                    className: Gt()("QuickChatIconWrapper SmallTextLight", Kt("quickChat")),
                    ...Lp("quickChat"),
                    children: (0, Qt.jsx)(dt.e, {
                      name: "comment-smile",
                      className: "QuickChatIcon"
                    })
                  })
                })]
              })]
            })
          })
        }), (0, Qt.jsx)("div", {
          className: "RightElements RightElementsTouchscreen",
          children: (0, Qt.jsxs)("div", {
            className: "TopRightElements",
            children: [(0, Qt.jsx)("div", {
              className: "TopRightElementsLeft",
              children: (0, Qt.jsx)("div", {
                className: "TopRightIconsContainer",
                ...Lp("menu"),
                children: (0, Qt.jsx)(ep, {
                  portraitPhone: ht,
                  icons: pt.rowIcons,
                  pinnedIcons: pt.pinnedIcons,
                  hidden: Rt,
                  trayState: kt,
                  moved: Tt
                })
              })
            }), mt.featureFlags.useSocialFeatures && (0, Qt.jsx)("div", {
              className: "TopRightElementsRight",
              children: (0, Qt.jsx)(mp, {})
            })]
          })
        }), (0, Qt.jsx)("div", {
          className: "HudPreviewCrosshair"
        }), (0, Qt.jsx)("div", {
          className: "TouchInteractHit HudPreviewInteract",
          children: (0, Qt.jsxs)("div", {
            className: "TouchInteractKey",
            ...Lp("interact"),
            children: [(0, Qt.jsx)("div", {
              className: "TouchInteractIcon",
              children: (0, Qt.jsx)(dt.e, {
                name: "hand-back-point-up"
              })
            }), (0, Qt.jsx)("div", {
              children: Ot("hudLayout:previewInteract")
            })]
          })
        }), (0, Qt.jsx)("div", {
          className: "BottomCentre",
          children: (0, Qt.jsxs)("div", {
            className: "BottomElements",
            children: [(0, Qt.jsx)("div", {
              className: "BottomLeftElements Touch",
              children: (0, Qt.jsx)(Op, {
                ghost: Rt.has("effects")
              })
            }), (0, Qt.jsxs)("div", {
              className: "BottomMiddleElements",
              children: [(0, Qt.jsx)("div", {
                className: "BottomScreenStatBarList",
                ...Lp("hotbar"),
                children: (0, Qt.jsx)("div", {
                  className: "BottomScreenStatBarWrapper",
                  children: (0, Qt.jsxs)("div", {
                    className: "BottomScreenStatBarBackground",
                    children: [(0, Qt.jsx)("div", {
                      className: "BottomScreenStatBar HealthBar",
                      style: {
                        transform: "scaleX(0.8)",
                        transformOrigin: "left center"
                      }
                    }), (0, Qt.jsxs)("div", {
                      className: "BottomScreenStatBarText SmallTextBold",
                      children: [(0, Qt.jsx)(dt.e, {
                        name: "heart"
                      }), " 80/100"]
                    })]
                  })
                })
              }), et && (0, Qt.jsxs)("div", {
                className: "AuraBarWrapper",
                children: [(0, Qt.jsxs)("div", {
                  className: "AuraBarLabel SmallTextBold",
                  children: [(0, Qt.jsx)("img", {
                    className: "AuraBarLabelImage",
                    src: (0, tp.f)("glint"),
                    alt: ""
                  }), (0, Qt.jsx)("div", {
                    className: "AuraBarLabelText",
                    children: "0"
                  })]
                }), (0, Qt.jsx)("div", {
                  className: "AuraBar",
                  children: (0, Qt.jsx)("div", {
                    className: "AuraBarBackground",
                    style: {
                      width: "40%"
                    }
                  })
                })]
              }), (0, Qt.jsx)("div", {
                className: "HotBarRow",
                children: (0, Qt.jsx)("div", {
                  className: Gt()("HotBarContainer Touch", {
                    KeysAbove: Ut
                  }),
                  children: (0, Qt.jsxs)("div", {
                    className: "HotBar",
                    ...Lp("hotbar"),
                    children: [(0, Qt.jsxs)("div", {
                      className: Gt()("TouchInventoryKeys", {
                        NoAuraBar: !et
                      }),
                      children: [(0, Qt.jsx)("div", {
                        className: Gt()("TouchInventoryKey ShopKey", Kt("shop"), {
                          Hidden: !pt.shop
                        }),
                        ...Lp("shop"),
                        children: (0, Qt.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, Qt.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, Qt.jsx)(dt.e, {
                              name: "cart-shopping"
                            })
                          })
                        })
                      }), (0, Qt.jsx)("div", {
                        className: Gt()("TouchInventoryKey BagKey", Kt("bag"), {
                          Hidden: !pt.bag
                        }),
                        ...Lp("bag"),
                        children: (0, Qt.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, Qt.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, Qt.jsx)(dt.e, {
                              name: "backpack"
                            })
                          })
                        })
                      })]
                    }), (0, Qt.jsxs)("div", {
                      className: "HotBarGameItemsContainer",
                      children: [null !== ft && ft.map(((tt, pt) => (0, Qt.jsx)(Ap, {
                        item: tt,
                        selected: tt.classList.contains("Selected")
                      }, pt))), null === ft && Kp.map((tt => {
                        const pt = ip[tt];
                        return (0, Qt.jsx)("div", {
                          className: Gt()("InvenItem", {
                            Selected: 0 === tt
                          }),
                          children: pt && (0, Qt.jsx)("div", {
                            className: "HudPreviewItem",
                            children: (0, Qt.jsx)(dt.e, {
                              name: pt
                            })
                          })
                        }, tt)
                      }))]
                    })]
                  })
                })
              })]
            }), (0, Qt.jsx)("div", {
              className: "BottomRightElements",
              children: (0, Qt.jsxs)("div", {
                className: "TouchComponentsButtons",
                children: [null !== rt && hp.i.map((tt => {
                  const pt = rt[tt];
                  return !pt && "U" === tt && At && rt.A ? (0, Qt.jsx)(Rp, {
                    id: "use",
                    slot: tt,
                    icon: "hand-back-point-up",
                    className: "HudPreviewContextSlot",
                    hidden: Rt
                  }, tt) : pt && (0, Qt.jsx)(Rp, {
                    id: hp.h[tt],
                    slot: tt,
                    face: pt,
                    className: rp[tt],
                    hidden: Rt
                  }, tt)
                })), (0, hp.v)(pt, At).map((tt => (0, Qt.jsx)(Rp, {
                  id: hp.h[tt],
                  slot: tt,
                  icon: fp[tt].icon,
                  label: Ot(fp[tt].labelKey),
                  className: "HudPreviewContextSlot",
                  hidden: Rt
                }, tt))), null === rt && (0, Qt.jsxs)(Qt.Fragment, {
                  children: [(0, Qt.jsx)(Rp, {
                    id: "jump",
                    slot: "J",
                    icon: "arrow-up-from-line",
                    className: "JumpKey",
                    hidden: Rt
                  }), (0, Qt.jsx)(Rp, {
                    id: "crouch",
                    slot: "C",
                    icon: "arrow-down-to-line",
                    className: "CrouchKey",
                    hidden: Rt
                  }), At && (0, Qt.jsxs)(Qt.Fragment, {
                    children: [(0, Qt.jsx)(Rp, {
                      id: "attack",
                      slot: "A",
                      icon: "swords",
                      hidden: Rt
                    }), (0, Qt.jsx)(Rp, {
                      id: "use",
                      slot: "U",
                      icon: "hand-back-point-up",
                      hidden: Rt
                    })]
                  }), (0, hp.m)(At).map((tt => (0, Qt.jsx)(Rp, {
                    id: hp.h[tt],
                    slot: tt,
                    icon: fp[tt].icon,
                    label: Ot(fp[tt].labelKey),
                    hidden: Rt
                  }, tt))), (0, Qt.jsx)(Rp, {
                    id: "game",
                    slot: "G",
                    icon: "bolt",
                    hidden: Rt
                  }), (0, Qt.jsx)(Rp, {
                    id: "zoom",
                    slot: "Z",
                    icon: "magnifying-glass-plus",
                    hidden: Rt
                  }), (0, Qt.jsx)(Rp, {
                    id: "drop",
                    slot: "D",
                    icon: "hand-holding-box",
                    hidden: Rt
                  })]
                })]
              })
            })]
          })
        }), (0, Qt.jsxs)("div", {
          className: "TouchMovementWrapper",
          children: [(0, Qt.jsx)("div", {
            className: "JoystickZone HudPreviewJoystickZone",
            children: (0, Qt.jsxs)("div", {
              className: Gt()("Joystick Resting HudPreviewJoystick", {
                Floating: !bt
              }),
              ...Lp("joystick"),
              children: [(0, Qt.jsx)("div", {
                className: "JoystickBase"
              }), (0, Qt.jsx)("div", {
                className: "JoystickKnob"
              })]
            })
          }), pt.sprint && (0, Qt.jsx)("div", {
            className: Gt()("TouchSprintHit", Kt("sprint"), {
              AtHome: !bt
            }),
            ...Lp("sprint"),
            children: (0, Qt.jsx)("div", {
              className: "TouchKey TouchSprintKey Lit",
              children: (0, Qt.jsx)(dt.e, {
                name: "person-running"
              })
            })
          })]
        })]
      })
    }

    function op() {
      const [tt, pt] = (0, Rt.useState)({}), ht = (0, Rt.useCallback)((tt => {
        pt((pt => [...new Set([...Object.keys(pt), ...Object.keys(tt)])].every((ht => pt[ht] === tt[ht])) ? pt : tt))
      }), []);
      return [tt, ht]
    }
    const Ip = .05;

    function Qp(tt) {
      var pt;
      let {
        selected: ht,
        layout: Rt,
        actionButtons: At,
        keyNames: bt,
        overlaps: Ut,
        scaleCaps: kt,
        joystickFixed: mt,
        onScale: Tt,
        onHidden: Ot,
        onReset: rt,
        locked: ft,
        lockable: Kt,
        onLocked: it,
        extra: qt
      } = tt;
      const {
        t: ot
      } = (0, Lt.A)(), It = ht ? Wt.h[ht] : null, Yt = null !== ht && ft.has(ht), Bt = ht ? (0, Mt.H)(Rt.hudElements, ht)[2] : 1, Dt = null !== (pt = ht && kt[ht]) && void 0 !== pt ? pt : Mt.j, Ct = tt => {
        ht && Tt(ht, Math.min(Dt, Math.round(100 * (Bt + .1 * tt)) / 100))
      };
      return (0, Qt.jsxs)(Qt.Fragment, {
        children: [(0, Qt.jsxs)("div", {
          className: Gt()("HudQuickName SmallTextBold", {
            Overlap: Ut.length > 0
          }),
          children: [Ut.length > 0 && (0, Qt.jsx)(dt.e, {
            name: "triangle-exclamation"
          }), It ? (0, Wt.t)(It.id, At, ot, bt) : ot("hudLayout:fullScreenHint"), Ut.length > 0 && (0, Qt.jsx)("span", {
            className: "HudQuickOverlap",
            children: ot("hudLayout:overlapsShort", {
              names: (0, Wt.r)(Ut, At, ot, bt)
            })
          })]
        }), It && (0, Qt.jsxs)("div", {
          className: "HudQuickSize",
          children: [(0, Qt.jsx)(et.S, {
            disabled: Yt || Bt <= Mt.m,
            ariaLabel: ot("hudLayout:smaller"),
            onClick: () => {
              Ct(-1)
            },
            children: (0, Qt.jsx)(dt.e, {
              name: "minus"
            })
          }), (0, Qt.jsx)("span", {
            className: "HudQuickSizeValue",
            children: `${Math.round(100*Bt)}%`
          }), (0, Qt.jsx)(et.S, {
            disabled: Yt || Bt >= Dt,
            ariaLabel: ot("hudLayout:larger"),
            onClick: () => {
              Ct(1)
            },
            children: (0, Qt.jsx)(dt.e, {
              name: "plus"
            })
          })]
        }), (It || qt) && (0, Qt.jsxs)("div", {
          className: "HudQuickActions",
          children: [It && (0, Qt.jsxs)(Qt.Fragment, {
            children: [(0, Qt.jsx)(Ft, {
              id: It.id,
              actionButtons: At,
              keyNames: bt,
              locked: Yt,
              lockable: Kt(It.id),
              onLocked: it
            }), (0, Qt.jsx)(Pt, {
              id: It.id,
              elements: Rt.hudElements,
              actionButtons: At,
              keyNames: bt,
              onHidden: Ot
            }), (0, Qt.jsx)(gt, {
              id: It.id,
              elements: Rt.hudElements,
              actionButtons: At,
              keyNames: bt,
              locked: Yt,
              onReset: rt
            }), Nt(It.id, mt) && (0, Qt.jsx)(wt, {})]
          }), qt]
        })]
      })
    }
    var Yp = ht(1339),
      Bp = ht(6278);
    const Dp = "HudPreviewDoc",
      Mp = {
        hotbar: "TouchHotbar",
        keysAbove: "TouchHotbarKeysAbove",
        hasShop: "TouchHotbarHasShop",
        hasBag: "TouchHotbarHasBag"
      },
      Cp = new Set([Dp, ...Object.values(Mp)]),
      jp = new Set(Mt.A.map(Jt.F)),
      lp = new Set(Jt.j),
      Xp = 'style, link[rel="stylesheet"]';

    function sp(tt, pt, ht, Lt) {
      const Rt = new Map,
        At = new Set,
        bt = new URL(tt.baseURI).origin,
        Ut = pt => {
          var ht;
          if ("LINK" !== pt.nodeName) return !0;
          const Lt = null === (ht = pt.getAttribute("href")) || void 0 === ht ? void 0 : ht.trim();
          if (!Lt) return !1;
          try {
            return new URL(Lt, tt.baseURI).origin === bt
          } catch {
            return !1
          }
        };
      let Gt = null;
      const et = () => {
          Gt !== (0 === At.size) && (Gt = 0 === At.size, null === Lt || void 0 === Lt || Lt(Gt))
        },
        kt = tt => {
          const pt = tt.cloneNode(!0);
          if ("LINK" === pt.tagName) {
            At.add(pt);
            const tt = () => {
              At.delete(pt), et()
            };
            pt.addEventListener("load", tt), pt.addEventListener("error", tt), ht && pt.addEventListener("load", ht)
          }
          return pt
        },
        mt = () => {
          const Lt = function(tt) {
              const pt = [...tt.body.children].filter((tt => tt.matches(Xp)));
              return [...tt.head.querySelectorAll(Xp), ...pt]
            }(tt).filter(Ut),
            bt = new Set(Lt);
          for (const [tt, pt] of Rt) bt.has(tt) || (pt.remove(), Rt.delete(tt), At.delete(pt));
          let Gt = null;
          for (let tt = Lt.length - 1; tt >= 0; tt--) {
            const At = Lt[tt];
            let bt = Rt.get(At);
            bt ? "STYLE" === At.tagName && bt.textContent !== At.textContent && (bt.textContent = At.textContent, null === ht || void 0 === ht || ht()) : (bt = kt(At), Rt.set(At, bt), pt.head.insertBefore(bt, Gt)), Gt = bt
          }
          et()
        };
      mt();
      const Tt = new MutationObserver(mt);
      return Tt.observe(tt.head, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), Tt.observe(tt.body, {
        childList: !0
      }), () => {
        Tt.disconnect()
      }
    }

    function dp(tt, pt, ht) {
      let {
        keysAbove: Lt
      } = ht;
      const Rt = [...tt.documentElement.classList].filter((tt => !Cp.has(tt) && !lp.has(tt))),
        At = [...pt.documentElement.classList].filter((tt => lp.has(tt))),
        bt = [Dp, Mp.hotbar, Mp.hasShop, Mp.hasBag];
      Lt && bt.push(Mp.keysAbove), pt.documentElement.className = [...Rt, ...bt, ...At].join(" ")
    }
    const Wp = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"];

    function Pp(tt, pt, ht, Lt, Rt) {
      const At = (0, Mt.D)(ht, Lt, "joystick"),
        bt = (0, Jt.I)((0, Jt.V)(ht, Lt, Rt), Lt),
        Ut = bt.classes.filter((tt => !jp.has(tt))),
        Gt = pt.documentElement,
        et = ht.hudLayouts[Lt].hudSafe,
        kt = (0, Jt.N)(et, window.innerWidth, window.innerHeight, gp(), et ? (0, Jt.Y)(pt) : 0);
      (0, Jt.cb)({
        ...bt,
        classes: Ut
      }, {
        vars: Gt,
        safe: Gt,
        classes: Gt
      }), Gt.style.setProperty("--preview-joystick-shift-left", `${kt[3]}px`), Gt.style.setProperty("--preview-joystick-shift-bottom", `${kt[2]}px`), Gt.style.setProperty("--preview-joystick-scale", String(At[2])), (0, Bp.h)(Gt, pt, ht, Lt);
      for (const mt of Wp) Gt.style.setProperty(mt, tt.documentElement.style.getPropertyValue(mt) || "0px")
    }

    function gp() {
      return (0, Jt.S)(kt.b.get("notchSize"), window.innerWidth, window.innerHeight)
    }

    function Fp(tt) {
      return (0, Jt.x)(gp(), (0, Jt.Y)(tt))
    }

    function np(tt, pt, ht) {
      const Lt = tt.documentElement.style,
        Rt = (0, Jt.O)(pt),
        At = Lt.getPropertyValue(Rt);
      try {
        return ht((tt => {
          Lt.setProperty(Rt, String(tt))
        }))
      } finally {
        "" === At ? Lt.removeProperty(Rt) : Lt.setProperty(Rt, At)
      }
    }

    function vp(tt, pt) {
      const [ht, Lt] = np(tt, "hotbar", (pt => {
        const ht = ht => {
          var Lt, Rt;
          return pt((0, Jt.C)(ht, (0, Jt.ab)())), null !== (Lt = null === (Rt = tt.querySelector(".HotBarGameItemsContainer")) || void 0 === Rt ? void 0 : Rt.getBoundingClientRect().width) && void 0 !== Lt ? Lt : 0
        };
        return [ht(1), ht(Mt.j)]
      }));
      return ht <= 0 ? Mt.j : Math.min(Mt.j, Math.max(1, Math.floor(Lt / ht / pt + 1e-6) * pt))
    }
    const Zp = 3,
      yp = .5,
      Np = tt => tt.right - tt.left;
    const wp = (tt, pt) => Math.abs((0, zt.c)(tt).x - (0, zt.c)(pt).x) + Math.abs((0, zt.c)(tt).y - (0, zt.c)(pt).y) + Math.abs(Np(tt) - Np(pt));

    function xp(tt, pt, ht, Lt, Rt) {
      let {
        canKeep: At = () => !0,
        passes: bt = Zp,
        before: Ut
      } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
      const Gt = pt.hudLayouts[ht].hudLocked.filter(At);
      if (0 === Gt.length) return pt;
      const et = [...Wt.c].filter((Lt => !Gt.includes(Lt) && (0, Mt.D)(tt, ht, Lt).join() === (0, Mt.D)(pt, ht, Lt).join())),
        kt = tt => {
          const pt = (0, zt.C)(et.flatMap((pt => tt[pt] ? [tt[pt]] : [])));
          return {
            ...tt,
            cluster: null !== pt && void 0 !== pt ? pt : void 0
          }
        };
      let mt = null;
      const Tt = tt => {
          mt = tt;
          const pt = Rt(tt);
          return pt && {
            ...pt,
            boxes: kt(pt.boxes)
          }
        },
        Ot = Ut ? {
          ...Ut,
          boxes: kt(Ut.boxes)
        } : Tt(tt),
        rt = Ot && Tt(pt);
      if (!Ot || !rt) return pt;
      const ft = Ot.boxes;
      let Kt = rt.boxes;
      const it = Ot.keysAbove !== rt.keysAbove,
        qt = it || Boolean(Ot.shopAlone) !== Boolean(rt.shopAlone),
        ot = new Set(Gt.filter((tt => !(0, Wt.v)(tt) || !("bag" === tt ? it : qt))));
      let It = pt;
      for (let Bt = 0; Bt < bt && ot.size > 0; Bt++) {
        var Qt, Yt;
        const tt = new Map;
        for (const pt of ot) {
          const Rt = ft[pt],
            At = Kt[pt],
            bt = Rt && At ? Hp((0, Mt.D)(It, ht, pt), Rt, At, Lt) : null;
          bt ? tt.set(pt, bt) : ot.delete(pt)
        }
        if (0 === tt.size) break;
        let Rt = It;
        for (const [pt, Lt] of tt) Rt = (0, Mt.mb)(Rt, ht, pt, Lt);
        const At = null === (Qt = Tt(Rt)) || void 0 === Qt ? void 0 : Qt.boxes;
        if (!At) return pt;
        let bt = It;
        for (const [pt, Lt] of tt) {
          const tt = At[pt];
          tt && wp(ft[pt], tt) < wp(ft[pt], Kt[pt]) - yp ? bt = (0, Mt.mb)(bt, ht, pt, Lt) : ot.delete(pt)
        }
        if (bt === It) break;
        const Ut = [...tt.keys()].every((tt => ot.has(tt)));
        It = Ut ? Rt : bt;
        const Gt = Ut ? At : null === (Yt = Tt(It)) || void 0 === Yt ? void 0 : Yt.boxes;
        if (!Gt) return pt;
        Kt = Gt
      }
      return mt !== It && Rt(It), It
    }

    function Hp(tt, pt, ht, Lt) {
      let [Rt, At, bt] = tt;
      const Ut = {};
      Np(ht) > 0 && Math.abs(Np(pt) - Np(ht)) > yp && (Ut.scale = Math.max(Mt.m, Math.min(Mt.j, bt * Np(pt) / Np(ht))));
      const Gt = (0, zt.c)(pt).x - (0, zt.c)(ht).x,
        et = (0, zt.c)(pt).y - (0, zt.c)(ht).y;
      return (Math.abs(Gt) > yp || Math.abs(et) > yp) && (Ut.dx = Rt + Gt / Lt.width, Ut.dy = At + et / Lt.height), void 0 === Ut.scale && void 0 === Ut.dx ? null : Ut
    }
    let Vp = 0;

    function cp() {
      return Vp > 0
    }
    const zp = tt => 0 === tt.dx && 0 === tt.dy,
      ap = .001,
      Ep = tt => Math.abs(tt.dx) >= 5e-4 || Math.abs(tt.dy) >= 5e-4 ? tt : {
        dx: tt.dx,
        dy: tt.dy < 0 ? -.001 : ap
      };

    function Sp(tt) {
      let {
        preview: pt,
        stageRef: ht,
        ringRef: Lt,
        centreLineRef: At,
        snapCentre: bt,
        ready: Ut,
        measure: Gt,
        k: et,
        viewport: kt,
        boxes: mt,
        pieces: Tt,
        selected: Ot,
        insets: rt,
        layout: ft,
        canMove: Kt,
        onSelect: it,
        onMove: qt
      } = tt;
      const ot = (0, Rt.useRef)(null),
        It = (0, Rt.useCallback)((() => null !== ot.current), []),
        Qt = (tt, pt) => {
          if (!pt) return null;
          const ht = (0, zt.c)(tt.origin),
            Lt = (0, zt.c)(pt),
            Rt = (tt.to.dx - tt.from.dx) * kt.width,
            At = (tt.to.dy - tt.from.dy) * kt.height,
            bt = pt.right - pt.left,
            Ut = pt.bottom - pt.top;
          return {
            skew: {
              x: Lt.x - ht.x - Rt,
              y: Lt.y - ht.y - At
            },
            box: {
              left: ht.x - bt / 2,
              top: ht.y - Ut / 2,
              right: ht.x + bt / 2,
              bottom: ht.y + Ut / 2
            }
          }
        },
        Yt = (tt, ht) => {
          var Rt;
          const bt = ot.current;
          if (!bt || bt.pointerId !== tt.pointerId) return;
          ot.current = null, null === (Rt = At.current) || void 0 === Rt || Rt.classList.remove("Shown", "Snapped");
          const Ut = Lt.current;
          if (Ut && null !== bt.ringStyle && Ut.setAttribute("style", bt.ringStyle), ht && bt.moved) {
            const tt = zp(bt.to) ? null : Gt(bt.id),
              pt = tt ? (0, zt.B)(tt, (0, zt.z)(kt.width, kt.height, rt)) : {
                x: 0,
                y: 0
              },
              ht = {
                dx: bt.to.dx + pt.x / kt.width,
                dy: bt.to.dy + pt.y / kt.height
              },
              Lt = zp(bt.to) ? ht : Ep(ht);
            qt(bt.id, Lt.dx, Lt.dy)
          } else pt(bt.id, null), ht && bt.tapPick && it(bt.tapPick)
        };
      return {
        busy: It,
        handlers: {
          onPointerDown: tt => {
            var pt;
            if (!Ut || ot.current || !tt.target.closest(".HudPreviewHandle")) return;
            const Lt = ht.current.getBoundingClientRect(),
              Rt = {
                x: (tt.clientX - Lt.left) / et,
                y: (tt.clientY - Lt.top) / et
              },
              At = (0, zt.t)(Rt, Tt, 40 / et),
              bt = null !== Ot ? Wt.o.get(Ot) : void 0,
              Gt = void 0 !== bt && null !== (0, zt.t)(Rt, Tt.filter((tt => {
                let {
                  id: pt
                } = tt;
                return bt.has(pt)
              })), 40 / et),
              kt = "menu" === Ot && void 0 !== mt.menu && (0, zt.f)(mt.menu, Rt) && ("menu" === At || null !== At && (0, St.w)(At, ft.hudElements[At])),
              rt = Gt ? Ot : kt ? "menu" : null,
              qt = null !== rt,
              It = null !== rt && void 0 !== rt ? rt : At;
            if (!It) return;
            if (function(tt) {
                Vp++;
                const pt = ht => {
                  ht.pointerId === tt && (Vp = Math.max(0, Vp - 1), window.removeEventListener("pointerup", pt, !0), window.removeEventListener("pointercancel", pt, !0))
                };
                window.addEventListener("pointerup", pt, !0), window.addEventListener("pointercancel", pt, !0)
              }(tt.pointerId), !Kt(It)) return void it(qt && At ? At : It);
            it(It);
            const [Qt, Yt] = null !== (pt = ft.hudElements[It]) && void 0 !== pt ? pt : [0, 0], Bt = {
              dx: Qt,
              dy: Yt
            }, Dt = {
              skew: {
                x: 0,
                y: 0
              },
              box: mt[It]
            };
            ot.current = {
              id: It,
              pointerId: tt.pointerId,
              startX: tt.clientX,
              startY: tt.clientY,
              origin: mt[It],
              from: Bt,
              to: Bt,
              moved: !1,
              home: zp(Bt) ? {
                centre: (0, zt.c)(mt[It]),
                anchor: Dt
              } : null,
              away: zp(Bt) ? null : Dt,
              anchor: Dt,
              ringStyle: null,
              tapPick: qt ? At : null
            }, tt.currentTarget.setPointerCapture(tt.pointerId)
          },
          onPointerMove: tt => {
            const ht = ot.current;
            if (!ht || ht.pointerId !== tt.pointerId) return;
            const Rt = tt.clientX - ht.startX,
              Ut = tt.clientY - ht.startY;
            if (!ht.moved && Math.hypot(Rt, Ut) < 5) return;
            const mt = !ht.moved;
            var Tt, Ot;
            (ht.moved = !0, mt) && (ht.ringStyle = null !== (Tt = null === (Ot = Lt.current) || void 0 === Ot ? void 0 : Ot.getAttribute("style")) && void 0 !== Tt ? Tt : null);
            const ft = (0, zt.z)(kt.width, kt.height, rt);
            if (!ht.home) {
              var Kt;
              ht.to = {
                dx: 0,
                dy: 0
              }, pt(ht.id, ht.to);
              const tt = Gt(ht.id),
                Lt = null !== (Kt = Qt(ht, tt)) && void 0 !== Kt ? Kt : {
                  skew: {
                    x: 0,
                    y: 0
                  },
                  box: ht.origin
                },
                Rt = (0, zt.c)(ht.origin);
              ht.home = {
                centre: tt ? (0, zt.c)(tt) : {
                  x: Rt.x - ht.from.dx * kt.width,
                  y: Rt.y - ht.from.dy * kt.height
                },
                anchor: Lt
              }
            }
            const it = ht.home;
            let qt = !1;
            const It = tt => {
                qt = !1;
                let Lt = (0, zt.m)(tt.box, Rt / et, Ut / et, ft);
                const At = kt.width / 2;
                if (bt && Math.abs((0, zt.c)(ht.origin).x + Lt.x - At) <= 8 / et) {
                  const pt = At - (0, zt.c)(ht.origin).x,
                    Rt = (0, zt.m)(tt.box, pt, Lt.y, ft);
                  qt = Math.abs(Rt.x - pt) < .01, qt && (Lt = Rt)
                }
                const Gt = (0, zt.q)(ht.from, Lt.x - tt.skew.x, Lt.y - tt.skew.y, kt.width, kt.height);
                ht.to = Ep(Gt), ht.anchor = tt, pt(ht.id, ht.to)
              },
              Yt = (0, zt.m)(it.anchor.box, Rt / et, Ut / et, ft),
              Bt = At.current,
              Dt = (0, zt.c)(ht.origin),
              Ct = ((0, Mt.V)(ht.id) ? 20 : 6) / et;
            if (Math.abs(Dt.x + Yt.x - it.centre.x) <= Ct && Math.abs(Dt.y + Yt.y - it.centre.y) <= Ct) ht.to = {
              dx: 0,
              dy: 0
            }, ht.anchor = it.anchor, qt = bt && Math.abs(it.centre.x - kt.width / 2) < 1, pt(ht.id, ht.to);
            else if (ht.away) It(ht.away);
            else {
              var jt;
              It(it.anchor), ht.away = null !== (jt = Qt(ht, Gt(ht.id))) && void 0 !== jt ? jt : it.anchor, It(ht.away)
            }
            null === Bt || void 0 === Bt || Bt.classList.add("Shown"), null === Bt || void 0 === Bt || Bt.classList.toggle("Snapped", qt), (tt => {
              const pt = Lt.current;
              if (pt) {
                const {
                  skew: ht,
                  box: Lt
                } = tt.anchor;
                pt.style.left = Lt.left * et + "px", pt.style.top = Lt.top * et + "px", pt.style.width = (Lt.right - Lt.left) * et + "px", pt.style.height = (Lt.bottom - Lt.top) * et + "px", pt.style.translate = `${((tt.to.dx-tt.from.dx)*kt.width+ht.x)*et}px ${((tt.to.dy-tt.from.dy)*kt.height+ht.y)*et}px`
              }
            })(ht)
          },
          onPointerUp: tt => {
            Yt(tt, !0)
          },
          onPointerCancel: tt => {
            Yt(tt, !1)
          }
        }
      }
    }
    var Jp = ht(11556),
      th = ht(11585);

    function ph(tt, pt) {
      return Object.keys(tt).filter((tt => tt !== pt)).map((pt => tt[pt]))
    }

    function hh(tt) {
      return tt.map((tt => {
        let {
          id: pt,
          box: ht
        } = tt;
        return `${pt}:${ht.left},${ht.top},${ht.right},${ht.bottom}`
      })).join(";")
    }

    function Lh(tt) {
      const pt = [],
        ht = pt => (0, Mt.V)(pt) && !tt.documentElement.classList.contains((0, Jt.J)(pt));
      for (const Ut of tt.querySelectorAll(`[${Wt.e}]`)) {
        if (Ut.matches(".TouchInventoryKey.Hidden")) continue;
        const tt = ht(Ut.getAttribute(Wt.e)) ? Ut.querySelector(".ScaleOnHover") : null,
          Lt = (null !== tt && void 0 !== tt ? tt : Ut).getBoundingClientRect();
        (Lt.width > 0 || Lt.height > 0) && pt.push({
          id: Ut.getAttribute(Wt.e),
          box: (0, zt.j)(Lt)
        })
      }
      const Lt = tt => (0, zt.C)(pt.filter((pt => {
          let {
            id: ht
          } = pt;
          return tt(ht)
        })).map((tt => {
          let {
            box: pt
          } = tt;
          return pt
        }))),
        Rt = {};
      for (const Ut of new Set(pt.map((tt => tt.id)))) Rt[Ut] = Lt((tt => tt === Ut));
      for (const [Ut, Gt] of Wt.o) {
        const tt = Lt((tt => Gt.has(tt)));
        tt && (Rt[Ut] = tt)
      }
      const At = tt.querySelector(".TouchInventoryKeys"),
        bt = At ? (0, zt.j)(At.getBoundingClientRect()) : null;
      return {
        boxes: Rt,
        pieces: pt,
        pairHome: bt
      }
    }

    function Rh(tt, pt, ht) {
      const Lt = pt.right - pt.left,
        Rt = pt.bottom - pt.top;
      return np(tt, "cluster", (pt => {
        const At = ht => {
            pt(ht);
            const Lt = [...tt.querySelectorAll(`[${Wt.e}]:not(.HudPreviewGhost)`)].filter((tt => Wt.c.has(tt.getAttribute(Wt.e)))).map((tt => (0, zt.j)(tt.getBoundingClientRect()))),
              Rt = (0, zt.C)(Lt);
            return Rt ? {
              w: Rt.right - Rt.left,
              h: Rt.bottom - Rt.top
            } : null
          },
          bt = tt => !tt || tt.w <= Lt && tt.h <= Rt,
          Ut = At(1),
          Gt = At(Mt.j);
        if (!Ut || bt(Gt)) return Mt.j;
        const et = (tt, pt, ht) => pt > tt ? 1 + (ht - tt) * (Mt.j - 1) / (pt - tt) : Mt.j;
        let kt = Math.floor(Math.min(Mt.j, et(Ut.w, Gt.w, Lt), et(Ut.h, Gt.h, Rt)) / ht + 1e-6) * ht;
        for (; kt > 1 && !bt(At(kt));) kt = Math.round(100 * (kt - ht)) / 100;
        return Math.max(1, kt)
      }))
    }

    function Ah(tt) {
      dp(document, tt, {
        keysAbove: !1
      });
      const pt = parseFloat(getComputedStyle(tt.documentElement).getPropertyValue("--touch-hotbar-ends-spare")),
        ht = Number.isFinite(pt) && pt < 0;
      return dp(document, tt, {
        keysAbove: ht
      }), (0, Jp.e)(tt), ht
    }

    function bh(tt) {
      const pt = tt.querySelector(".TouchInventoryKey.ShopKey");
      return null !== pt && "1" === getComputedStyle(pt).getPropertyValue("--touch-shop-above").trim()
    }

    function Uh(tt, pt) {
      let {
        layout: ht,
        orientation: Lt,
        viewport: At,
        replicaKey: bt,
        joystickFixed: Ut,
        busy: Gt
      } = pt;
      const [et, kt] = (0, Rt.useState)(null), [mt, Tt] = (0, Rt.useState)({
        boxes: {},
        pieces: []
      }), [Ot, rt] = (0, Rt.useState)({
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }), [ft, Kt] = (0, Rt.useState)(!1), [it, qt] = (0, Rt.useState)(!1), [ot, It] = (0, Rt.useState)(!1), Qt = (0, Rt.useCallback)((tt => {
        qt(tt), tt && It(!0)
      }), []), Yt = ht.hudLayouts[Lt].hudSafe;
      (0, Rt.useLayoutEffect)((() => {
        const pt = tt.current.contentDocument;
        pt.open(), pt.write("<!DOCTYPE html><html><head></head><body></body></html>"), pt.close(), kt(pt)
      }), [tt]);
      const Bt = (0, Rt.useCallback)((() => {
          et && ((0, St.y)(et), Tt(Lh(et)), rt(function(tt, pt) {
            const ht = Fp(tt),
              [Lt, Rt, At, bt] = pt ? (0, Jt.z)(pt, window.innerWidth, window.innerHeight, ht) : ht;
            return {
              top: Lt,
              right: Rt,
              bottom: At,
              left: bt
            }
          }(et, Yt)))
        }), [et, Yt]),
        Dt = (0, Rt.useCallback)((() => {
          et && Kt(Ah(et))
        }), [et]),
        Mt = (0, Rt.useRef)((() => {}));
      return Mt.current = () => {
        Dt(), Gt() || Bt()
      }, (0, Rt.useLayoutEffect)((() => {
        if (et) return sp(document, et, (() => {
          Mt.current()
        }), Qt)
      }), [et, Qt]), (0, Rt.useLayoutEffect)(Dt, [Dt, At]), (0, Rt.useLayoutEffect)((() => {
        et && (dp(document, et, {
          keysAbove: ft
        }), Pp(document, et, ht, Lt, Ut), Dt(), Bt())
      }), [et, ht, Lt, ft, bt, Ut, At, Bt, Dt]), (0, Rt.useEffect)((() => {
        var tt;
        if (!et) return;
        const pt = new ResizeObserver((() => {
          Gt() || Bt()
        }));
        for (const ht of et.querySelectorAll(`[${Wt.e}]`)) pt.observe(ht);
        return null === (tt = et.fonts) || void 0 === tt || tt.ready.then(Bt), () => {
          pt.disconnect()
        }
      }), [et, Bt, Gt, bt]), {
        doc: et,
        boxes: mt.boxes,
        pieces: mt.pieces,
        insets: Ot,
        keysAbove: ft,
        ready: it,
        settled: ot
      }
    }
    const Gh = ["Above", "Below", "Left", "Right"];

    function eh(tt, pt, ht, Lt, Rt) {
      const At = ht[tt],
        bt = (At.left + At.right) / 2,
        Ut = (At.top + At.bottom) / 2,
        Gt = (7.5 * pt.length + 14) / Lt,
        et = 18 / Lt,
        kt = {
          Above: {
            left: bt - Gt / 2,
            top: At.top - et,
            right: bt + Gt / 2,
            bottom: At.top
          },
          Below: {
            left: bt - Gt / 2,
            top: At.bottom,
            right: bt + Gt / 2,
            bottom: At.bottom + et
          },
          Left: {
            left: At.left - Gt,
            top: Ut - et / 2,
            right: At.left,
            bottom: Ut + et / 2
          },
          Right: {
            left: At.right,
            top: Ut - et / 2,
            right: At.right + Gt,
            bottom: Ut + et / 2
          }
        },
        mt = ph(ht, tt),
        Tt = {
          left: 0,
          top: 0,
          right: Rt.width,
          bottom: Rt.height
        };
      return Gh[(0, zt.p)(Gh.map((tt => kt[tt])), mt, {
        bounds: Tt
      })]
    }

    function kh() {
      const [tt, pt] = (0, Vt.c)();
      return (0, Rt.useMemo)((() => ({
        width: tt,
        height: pt
      })), [tt, pt])
    }

    function mh(tt) {
      var pt;
      const {
        layout: ht,
        orientation: At,
        selected: bt,
        onSelect: Ut,
        onMove: et,
        canMove: kt,
        actionButtons: mt,
        joystickFixed: Tt,
        presence: Ot,
        keyNames: ft,
        maxHeight: Kt,
        fill: it = !1,
        apiRef: qt
      } = tt, {
        t: ot
      } = (0, Lt.A)(), It = kh(), Yt = (null !== (pt = (0, rt.g)("maxAuraLevel")) && void 0 !== pt ? pt : 0) > 0, Bt = ht.hudLayouts[At], Dt = (0, Rt.useRef)(null), Ct = (0, Rt.useRef)(null), jt = (0, Rt.useRef)(null), lt = (0, Rt.useRef)(null), Xt = (0, Rt.useRef)(null), st = (0, Rt.useRef)(null), ut = (0, ct.e)(Dt).width, Pt = it ? 1 : ut > 0 ? (0, zt.x)(ut, It.width, It.height, Kt) : 0, gt = (0, Rt.useRef)((() => !1)), Ft = (0, Rt.useCallback)((() => gt.current()), []), nt = `${mt}:${Tt}:${Yt}`, {
        doc: vt,
        boxes: Zt,
        pieces: yt,
        insets: Nt,
        keysAbove: wt,
        ready: Ht,
        settled: Vt
      } = Uh(jt, {
        layout: ht,
        orientation: At,
        viewport: It,
        replicaKey: nt,
        joystickFixed: Tt,
        busy: Ft
      }), tp = (0, Rt.useCallback)((function(tt) {
        vt && function(tt, pt, ht, Lt, Rt) {
          Pp(document, tt, pt, ht, Lt), "shop" === Rt ? Ah(tt) : (0, th.e)(tt)
        }(vt, tt, At, Tt, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
      }), [vt, At, Tt]), pp = (0, Rt.useCallback)((tt => {
        if (!vt || !Vt) return null;
        tp(tt);
        const pt = Ah(vt),
          ht = function(tt, pt) {
            let {
              boxes: ht,
              pieces: Lt,
              pairHome: Rt
            } = tt;
            const At = Lt.find((tt => Wt.n.has(tt.id)));
            if (!At || !Rt) return ht;
            const bt = (0, zt.c)(Rt),
              Ut = pt(At.id),
              Gt = Np(At.box) / Ut / 2,
              et = (At.box.bottom - At.box.top) / Ut / 2;
            return {
              ...ht,
              inventory: {
                left: bt.x - Gt,
                top: bt.y - et,
                right: bt.x + Gt,
                bottom: bt.y + et
              }
            }
          }(Lh(vt), (pt => (0, Mt.D)(tt, At, pt)[2]));
        return {
          boxes: ht,
          keysAbove: pt,
          shopAlone: bh(vt)
        }
      }), [vt, Vt, tp, At]), hp = (0, Rt.useRef)(null), Lp = (0, Rt.useRef)(null), Rp = (0, Rt.useRef)(ht);
      Rp.current = ht;
      const Ap = (0, Rt.useCallback)((() => {
        null !== hp.current && (cancelAnimationFrame(hp.current), hp.current = null)
      }), []);
      (0, Rt.useEffect)((() => Ap), [ht, Ap]);
      const bp = (0, Rt.useRef)(-1 / 0),
        {
          lockable: Up
        } = tt,
        Gp = (0, Rt.useCallback)((function(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (tp(tt, pt), bp.current = performance.now(), !Vt || 0 === ht.hudLayouts[At].hudLocked.length) return;
          const Lt = ht;
          Ap(), hp.current = requestAnimationFrame((() => {
            var ht;
            if (hp.current = null, Rp.current !== Lt) return;
            const Rt = (null === (ht = Lp.current) || void 0 === ht ? void 0 : ht.from) === Lt ? Lp.current.measured : pp(Lt);
            Rt && (Lp.current = {
              from: Lt,
              measured: Rt
            }), tp(Rt ? xp(Lt, tt, At, It, pp, {
              canKeep: Up,
              passes: 1,
              before: Rt
            }) : tt, pt)
          }))
        }), [tp, Vt, ht, At, It, pp, Up, Ap]),
        ep = Sp({
          preview: (tt, pt) => {
            pt ? Gp((0, Mt.mb)(ht, At, tt, pt), tt) : (Ap(), tp(ht, tt))
          },
          stageRef: Ct,
          ringRef: lt,
          centreLineRef: Xt,
          snapCentre: ht.hudSnapCentre,
          ready: Vt,
          measure: tt => {
            const pt = vt && Ht ? Lh(vt).boxes[tt] : void 0;
            return pt && (0, zt.k)(pt, It.width, It.height) ? pt : null
          },
          k: Pt,
          viewport: It,
          boxes: Zt,
          pieces: yt,
          selected: bt,
          insets: Nt,
          layout: Bt,
          canMove: kt,
          onSelect: Ut,
          onMove: (tt, pt, ht) => {
            Ap(), et(tt, pt, ht)
          }
        });
      (0, Rt.useLayoutEffect)((() => {
        gt.current = ep.busy
      }), [ep.busy]);
      const kp = (0, Rt.useRef)([]),
        mp = (0, Rt.useRef)(Bt.hudElements);
      (0, Rt.useEffect)((() => {
        for (const Rt of Object.keys(Bt.hudElements)) {
          var tt, pt, ht, Lt;
          (null !== (tt = null === (pt = Bt.hudElements[Rt]) || void 0 === pt ? void 0 : pt[2]) && void 0 !== tt ? tt : 1) > (null !== (ht = null === (Lt = mp.current[Rt]) || void 0 === Lt ? void 0 : Lt[2]) && void 0 !== ht ? ht : 1) && kt(Rt) && !(0, St.w)(Rt, Bt.hudElements[Rt]) && kp.current.push(...(0, Wt.x)(Rt, wt, kt))
        }
        mp.current = Bt.hudElements
      }), [Bt.hudElements, kt, wt]), (0, Rt.useEffect)((() => {
        if (!Ht) return;
        const tt = (0, zt.z)(It.width, It.height, Nt);
        for (const ht of (0, Wt.w)(kp.current.splice(0), Zt, tt, kt)) {
          const Lt = Zt[ht];
          if (!Lt || ep.busy() || !(0, zt.k)(Lt, It.width, It.height)) continue;
          const Rt = (0, zt.B)(Lt, tt);
          if (0 !== Rt.x || 0 !== Rt.y) {
            var pt;
            const [tt, Lt] = null !== (pt = Bt.hudElements[ht]) && void 0 !== pt ? pt : [0, 0];
            et(ht, tt + Rt.x / It.width, Lt + Rt.y / It.height)
          }
        }
      }), [Zt, Ht]), (0, Rt.useImperativeHandle)(qt, (() => ({
        setScale: (tt, pt) => {
          Gp((0, Mt.mb)(ht, At, tt, {
            scale: pt
          }))
        },
        setKeyStyle: tt => {
          tp({
            ...ht,
            ...tt
          })
        },
        keepLocks: (tt, pt) => (Ap(), xp(tt, pt, At, It, pp, {
          canKeep: Up
        })),
        setSafe: tt => {
          const pt = (0, Jt.z)(tt, It.width, It.height, Fp(null !== vt && void 0 !== vt ? vt : document));
          Gp((0, Mt.ob)(ht, At, tt)), st.current && (st.current.style.inset = pt.map((tt => tt * Pt + "px")).join(" "))
        }
      })), [tp, Gp, pp, Ap, Up, vt, ht, At, It, Pt]);
      const Tp = (0, Mt.s)(Bt.hudElements),
        Op = bt ? Zt[bt] : void 0,
        rp = bt ? (0, Wt.t)(bt, mt, ot, ft) : "",
        fp = (0, Yp.q)(It.width, It.height),
        Kp = bt ? (0, Et.g)(bt, yt, Bt, fp) : [],
        ip = new Set((0, St.u)(Bt.hudElements)),
        op = (0, St.K)(Bt, (0, St.G)(Ot.rowIcons)).state,
        Qp = Kp.join(),
        Bp = (0, Rt.useRef)(tt.onReady);
      Bp.current = tt.onReady, (0, Rt.useEffect)((() => {
        var tt;
        null === (tt = Bp.current) || void 0 === tt || tt.call(Bp, Vt)
      }), [Vt]);
      const Dp = (0, Rt.useRef)(tt.onMeasured);
      (0, Rt.useLayoutEffect)((() => {
        Dp.current = tt.onMeasured
      }));
      const Mp = (0, Rt.useRef)({
          layout: null,
          input: "",
          caps: {}
        }),
        Cp = [hh(yt), It.width, It.height, Nt.top, Nt.right, Nt.bottom, Nt.left, Ht, nt].join("|");
      (0, Rt.useEffect)((() => {
        const tt = Qp ? Qp.split(",") : [],
          pt = () => {
            var pt;
            null === (pt = Dp.current) || void 0 === pt || pt.call(Dp, Zt, tt, Mp.current.caps)
          };
        let ht;
        const Lt = () => {
          const tt = Rp.current;
          if (!vt || tt === Mp.current.layout && Cp === Mp.current.input) return !1;
          const Rt = bp.current + 250 - performance.now();
          return tt === Mp.current.layout && (Rt > 0 || Ft()) ? (ht = setTimeout((() => {
            Lt() && pt()
          }), Math.max(Rt, 62.5)), !1) : (Mp.current = {
            layout: tt,
            input: Cp,
            caps: {
              hotbar: vp(vt, Ip),
              cluster: Rh(vt, (0, zt.z)(It.width, It.height, Nt), Ip)
            }
          }, !0)
        };
        return Lt(), pt(), () => {
          clearTimeout(ht)
        }
      }), [Zt, Qp, vt, It, Nt, Cp, Ft]);
      const jp = tt => ({
        left: tt.left * Pt,
        top: tt.top * Pt,
        width: (tt.right - tt.left) * Pt,
        height: (tt.bottom - tt.top) * Pt
      });
      return (0, Qt.jsx)("div", {
        ref: Dt,
        className: Gt()("HudPreviewBox", {
          Fill: it
        }),
        style: {
          height: It.height * Pt
        },
        children: (0, Qt.jsxs)("div", {
          ref: Ct,
          className: "HudPreviewStage",
          style: {
            width: It.width * Pt,
            height: It.height * Pt
          },
          children: [(0, Qt.jsx)("iframe", {
            ref: jt,
            className: "HudPreviewFrame",
            title: ot("hudLayout:preview"),
            "aria-hidden": !0,
            tabIndex: -1,
            style: {
              width: It.width,
              height: It.height,
              transform: `scale(${Pt})`
            }
          }), vt && (0, xt.createPortal)((0, Qt.jsx)(qp, {
            presence: Ot,
            portraitPhone: fp,
            hidden: Tp,
            actionButtons: mt,
            joystickFixed: Tt,
            keysAbove: wt,
            auraBar: Yt,
            trayState: op,
            moved: ip
          }), vt.body), (0, Qt.jsxs)("div", {
            className: "HudPreviewOverlay",
            ...ep.handlers,
            children: [(0, Qt.jsx)("div", {
              ref: st,
              className: "HudPreviewSafeZone",
              style: {
                top: Nt.top * Pt,
                right: Nt.right * Pt,
                bottom: Nt.bottom * Pt,
                left: Nt.left * Pt
              }
            }), yt.map(((tt, pt) => {
              let {
                id: ht,
                box: Lt
              } = tt;
              return (0, Qt.jsx)("div", {
                className: "HudPreviewHandle",
                style: jp((0, zt.o)(Lt, 40 / Pt))
              }, `${ht}:${pt}`)
            })), Bt.hudLocked.map((tt => {
              const pt = Zt[tt];
              return pt && (0, Qt.jsx)("span", {
                className: "HudPreviewLockBadge",
                style: {
                  left: pt.right * Pt,
                  top: pt.top * Pt
                },
                children: (0, Qt.jsx)(dt.e, {
                  name: "lock"
                })
              }, tt)
            })), (0, Qt.jsx)("div", {
              ref: Xt,
              className: "HudPreviewCentreLine",
              style: {
                left: It.width / 2 * Pt
              }
            }), bt && Op && (0, Qt.jsx)("div", {
              ref: lt,
              className: Gt()("HudPreviewRing", {
                Fixed: !kt(bt),
                Overlap: Kp.length > 0
              }),
              style: jp(Op),
              children: (0, Qt.jsx)("span", {
                className: Gt()("HudPreviewRingLabel", eh(bt, rp, Zt, Pt, It)),
                children: rp
              })
            })]
          })]
        })
      })
    }
    var Th = ht(5152);
    const Oh = "hudFullScreen";

    function rh(tt) {
      let {
        onScale: pt,
        onHidden: ht,
        onReset: At,
        locked: bt,
        lockable: Ut,
        onLocked: Gt,
        onClose: kt,
        ...mt
      } = tt;
      const {
        t: Tt
      } = (0, Lt.A)(), Ot = (0, Rt.useRef)(null);
      (0, Ht.q)("popup", Ot, kt),
      function(tt) {
        const pt = (0, Rt.useRef)(tt);
        pt.current = tt, (0, Rt.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [Oh]: !0
          }, "");
          let tt = !1;
          const ht = () => {
            tt = !0, pt.current()
          };
          return window.addEventListener("popstate", ht), () => {
            var pt;
            window.removeEventListener("popstate", ht), !tt && null !== (pt = window.history.state) && void 0 !== pt && pt[Oh] && window.history.back()
          }
        }), [])
      }(kt), (0, Rt.useEffect)((() => {
        function tt(tt) {
          "Escape" === tt.key && (tt.stopPropagation(), kt())
        }
        return window.addEventListener("keydown", tt, !0), () => {
          window.removeEventListener("keydown", tt, !0)
        }
      }), [kt]);
      const {
        selected: rt
      } = mt, ft = (0, Rt.useRef)(null), Kt = (0, Rt.useRef)(null), [it, qt] = (0, Rt.useState)(!1);
      (0, Th.b)(Kt, !it);
      const [ot, It] = (0, Rt.useState)(null), [Yt, Bt] = (0, Rt.useState)([]), [Dt, Mt] = op(), Ct = (0, Rt.useRef)(mt.selected);
      Ct.current = mt.selected;
      const jt = (0, Rt.useRef)({}),
        lt = (0, Rt.useCallback)((() => {
          const tt = ft.current;
          tt && It(function(tt, pt, ht) {
            var Lt;
            const {
              innerWidth: Rt,
              innerHeight: At
            } = window, bt = tt.offsetWidth, Ut = tt.offsetHeight, Gt = Math.max(gp()[0], 6), et = [];
            for (const Tt of [Gt, .2 * At, .5 * At - Ut / 2, .33 * At])
              for (const tt of [.5, .3, .7]) et.push({
                left: Math.max(0, Math.min(Rt - bt - 6, Math.max(6, Rt * tt - bt / 2))),
                top: Tt
              });
            const kt = et.map((tt => ({
                left: tt.left - 6,
                top: tt.top - 6,
                right: tt.left + bt + 6,
                bottom: tt.top + Ut + 6
              }))),
              mt = ph(pt, ht);
            return et[(0, zt.p)(kt, mt, {
              avoid: ht && null !== (Lt = pt[ht]) && void 0 !== Lt ? Lt : null
            })]
          }(tt, jt.current, Ct.current))
        }), []),
        Xt = (0, Rt.useCallback)(((tt, pt, ht) => {
          Bt(pt), Mt(ht), jt.current = tt, lt()
        }), [lt, Mt]);
      return (0, Rt.useLayoutEffect)(lt, [mt.selected, lt]), (0, xt.createPortal)((0, Qt.jsxs)("div", {
        ref: Ot,
        className: "HudFullScreenEditor",
        children: [(0, Qt.jsx)(mh, {
          ...mt,
          maxHeight: window.innerHeight,
          fill: !0,
          onMeasured: Xt,
          onReady: qt,
          lockable: Ut
        }), (0, Qt.jsxs)("div", {
          ref: ft,
          className: "HudFullScreenToolbar",
          style: null === ot ? void 0 : {
            left: ot.left,
            top: ot.top,
            transform: "none"
          },
          children: [(0, Qt.jsx)("div", {
            ref: Kt,
            className: "HudFullScreenControls",
            children: (0, Qt.jsx)(Qp, {
              selected: rt,
              layout: mt.layout.hudLayouts[mt.orientation],
              actionButtons: mt.actionButtons,
              keyNames: mt.keyNames,
              overlaps: Yt,
              scaleCaps: Dt,
              onScale: pt,
              onHidden: ht,
              onReset: At,
              locked: bt,
              lockable: Ut,
              onLocked: Gt,
              joystickFixed: mt.joystickFixed
            })
          }), (0, Qt.jsx)(et.e, {
            className: "HudFullScreenDone",
            onClick: kt,
            padDefaultFocus: !0,
            children: Tt("hudLayout:done")
          })]
        })]
      }), document.body)
    }
    var fh = ht(11592);
    const Kh = [{
      colour: ht(4006).c,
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

    function ih(tt) {
      let {
        colour: pt,
        previewApi: ht
      } = tt;
      const {
        t: At
      } = (0, Lt.A)(), [bt, Ut] = (0, Rt.useState)(null), Gt = (0, Rt.useRef)(null), et = (0, Rt.useRef)(), kt = (0, Rt.useRef)(!1), mt = (0, Rt.useCallback)((() => {
        clearTimeout(et.current), null !== Gt.current && ((0, Mt.ab)(Gt.current), Gt.current = null)
      }), []);
      return (0, Rt.useEffect)((() => mt), [mt]), (0, Qt.jsx)(fh.d, {
        label: At("hudLayout:keyColour"),
        value: null !== bt && void 0 !== bt ? bt : pt,
        swatches: Kh.map((tt => ({
          colour: tt.colour,
          label: At(`hudLayout:keyColour_${tt.name}`)
        }))),
        customLabel: At("hudLayout:keyColourCustom"),
        onChange: tt => {
          var pt;
          Gt.current = tt, Ut(tt), null === (pt = ht.current) || void 0 === pt || pt.setKeyStyle({
            hudKeyColour: tt
          }), clearTimeout(et.current), et.current = setTimeout((() => {
            mt(), Ut(null)
          }), 250), kt.current || (kt.current = !0, (0, Bt.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: "colour"
          }))
        }
      })
    }
    const qh = tt => `${Math.round(100*tt)}%`;

    function oh(tt) {
      let {
        info: pt,
        tuple: ht,
        props: Rt
      } = tt;
      const {
        t: At
      } = (0, Lt.A)();
      return (0, Qt.jsx)(Ot.j, {
        name: At("hudLayout:size"),
        min: Mt.m,
        max: Mt.j,
        step: Ip,
        initValue: ht[2],
        disabled: Rt.locked.has(pt.id),
        selectableMax: Rt.scaleCaps[pt.id],
        cappedNote: At("hudLayout:sizeCapped"),
        format: qh,
        onChange: tt => {
          Rt.onScalePreview(pt.id, tt)
        },
        onChangeComplete: tt => {
          Rt.onScale(pt.id, tt)
        }
      })
    }

    function Ih(tt) {
      const {
        t: pt
      } = (0, Lt.A)(), {
        present: ht,
        elements: At,
        selected: bt,
        onSelect: Ut,
        onHidden: et,
        onReset: kt,
        note: mt,
        actionButtons: Tt,
        keyNames: Ot,
        sizeBesidePreview: rt,
        locked: ft,
        lockable: Kt,
        onLocked: it
      } = tt, {
        rowIconsOpen: qt,
        onRowIconsOpen: ot
      } = tt, It = (0, Rt.useRef)(null), Yt = null !== bt && (qt || !(0, Mt.V)(bt));
      return (0, Rt.useEffect)((() => {
        var tt;
        const pt = bt ? null === (tt = It.current) || void 0 === tt ? void 0 : tt.querySelector(`[data-hud-row="${bt}"]`) : null;
        if (!pt) return;
        const ht = pt.closest(".SettingsMenuRight"),
          Lt = performance.now();
        let Rt = null;
        const At = () => {
            clearInterval(Gt), null === ht || void 0 === ht || ht.removeEventListener("scroll", Ut)
          },
          Ut = () => {
            cp() || At()
          },
          Gt = setInterval((() => {
            const tt = performance.now();
            tt - Lt > 1500 ? At() : cp() ? Rt = null : null === Rt ? Rt = tt : tt - Rt >= 150 && (At(), function(tt) {
              var pt;
              const ht = tt.closest(".SettingsMenuRight"),
                Lt = null === (pt = tt.closest(".HudLayoutSettings")) || void 0 === pt ? void 0 : pt.querySelector(".HudLayoutPreviewBox");
              if (!ht || !Lt) return;
              const Rt = Lt.getBoundingClientRect().bottom + 8,
                At = ht.getBoundingClientRect().bottom - 8,
                bt = tt.getBoundingClientRect();
              bt.top < Rt ? ht.scrollBy({
                top: bt.top - Rt,
                behavior: "smooth"
              }) : bt.bottom > At && ht.scrollBy({
                top: Math.min(bt.bottom - At, bt.top - Rt),
                behavior: "smooth"
              })
            }(pt))
          }), 50);
        return null === ht || void 0 === ht || ht.addEventListener("scroll", Ut, {
          passive: !0
        }), At
      }), [bt, Yt]), (0, Qt.jsx)("div", {
        ref: It,
        className: "SettingBoxGroup HudElementList",
        children: Wt.k.filter((tt => ht.has(tt.id) && (qt || !(0, Mt.V)(tt.id)))).map((ht => {
          const Lt = (0, Mt.H)(At, ht.id),
            Rt = (0, Mt.w)(At, ht.id),
            It = ht.id === bt,
            Yt = !rt,
            Bt = mt(ht.id, It);
          return (0, Qt.jsxs)("div", {
            "data-hud-row": ht.id,
            className: Gt()("SettingBox HudElementRow", {
              Open: It,
              Hidden: Rt,
              Child: void 0 !== ht.parent,
              Grandchild: (0, Wt.p)(ht.id).length > 1
            }),
            children: [(0, Qt.jsxs)("div", {
              className: "HudElementRowHead",
              children: [(0, Qt.jsx)("button", {
                type: "button",
                className: "HudElementRowName",
                "aria-expanded": Yt ? It : void 0,
                onClick: () => {
                  Ut(ht.id)
                },
                children: (0, Qt.jsxs)("span", {
                  className: "HudElementRowLabel",
                  children: [(0, Wt.t)(ht.id, Tt, pt, Ot), 1 !== Lt[2] && !(It && Yt) && (0, Qt.jsxs)(Qt.Fragment, {
                    children: [" ", (0, Qt.jsx)("span", {
                      className: "HudElementRowSize",
                      children: qh(Lt[2])
                    })]
                  }), Yt && (0, Qt.jsxs)(Qt.Fragment, {
                    children: [" ", (0, Qt.jsx)("span", {
                      className: "HudElementRowChevron",
                      children: "\u25be"
                    })]
                  })]
                })
              }), (0, Qt.jsx)(Ft, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: ht.id,
                actionButtons: Tt,
                keyNames: Ot,
                locked: ft.has(ht.id),
                lockable: Kt(ht.id),
                onLocked: it
              }), "menu" === ht.id && (0, Qt.jsx)(nt, {
                className: "HudElementRowIcon",
                open: qt,
                name: (0, Wt.t)(ht.id, Tt, pt, Ot),
                onToggle: ot
              }), "menu" !== ht.id && (0, Qt.jsx)(Pt, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: ht.id,
                elements: At,
                actionButtons: Tt,
                keyNames: Ot,
                onHidden: et
              }), (0, Qt.jsx)(gt, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                onlyWhenMoved: !0,
                locked: ft.has(ht.id),
                id: ht.id,
                elements: At,
                actionButtons: Tt,
                keyNames: Ot,
                onReset: kt
              })]
            }), It && Yt && (0, Qt.jsx)(oh, {
              info: ht,
              tuple: Lt,
              props: tt
            }), Bt && (0, Qt.jsx)("div", {
              className: "HudElementNote",
              children: Bt
            })]
          }, ht.id)
        }))
      })
    }

    function Qh(tt) {
      let {
        preview: pt,
        quick: ht,
        onFullScreen: At,
        resting: bt,
        onSidePanel: Ut
      } = tt;
      const {
        t: Gt
      } = (0, Lt.A)(), kt = kh(), mt = (0, Rt.useRef)(null), {
        width: Tt
      } = (0, ct.e)(mt), Ot = Math.floor(kt.width * Math.min(1, pt.maxHeight / kt.height)), rt = Tt - Ot - 12, ft = rt >= 130, Kt = Tt > 0;
      (0, Rt.useEffect)((() => {
        Kt && Ut(ft)
      }), [Kt, ft, Ut]);
      const it = (0, zt.x)(ft ? Ot : Tt, kt.width, kt.height, pt.maxHeight),
        qt = bt ? (0, Qt.jsx)("div", {
          className: "HudPreviewResting",
          style: {
            height: kt.height * it
          }
        }) : (0, Qt.jsx)(mh, {
          ...pt
        }),
        ot = tt => (0, Qt.jsxs)(et.S, {
          className: "HudLayoutFullScreenButton",
          ariaLabel: Gt("hudLayout:fullScreen"),
          analyticsClick: {
            id: "hud_layout.full_screen"
          },
          onClick: At,
          children: [(0, Qt.jsx)(dt.e, {
            name: "expand"
          }), tt && (0, Qt.jsx)("span", {
            children: Gt("hudLayout:fullScreen")
          })]
        });
      return (0, Qt.jsxs)("div", {
        ref: mt,
        className: "SettingBox HudLayoutPreviewBox",
        children: [Tt > 0 && ft && (0, Qt.jsxs)("div", {
          className: "HudLayoutPreviewRow",
          children: [(0, Qt.jsx)("div", {
            style: {
              width: Ot
            },
            children: qt
          }), (0, Qt.jsx)("div", {
            className: "HudLayoutSidePanel",
            children: (0, Qt.jsx)(Qp, {
              selected: pt.selected,
              ...ht,
              joystickFixed: pt.joystickFixed,
              extra: ot(!pt.selected || rt >= 278)
            })
          })]
        }), Tt > 0 && !ft && (0, Qt.jsxs)(Qt.Fragment, {
          children: [qt, (0, Qt.jsx)("div", {
            className: "HudLayoutCornerButton",
            children: ot(!1)
          })]
        })]
      })
    }
    var Yh = ht(6271),
      Bh = ht(3995),
      Dh = ht(3925);
    const Mh = tt => {
      const pt = Jt.u * ("sides" === tt ? window.innerWidth : window.innerHeight);
      return Math.min(64, 2 * Math.floor(pt / 2))
    };

    function Ch(tt, pt, ht) {
      const [Lt, Rt, At, bt] = tt;
      return "sides" === pt ? [Lt, ht, At, ht] : [ht, Rt, ht, bt]
    }
    const jh = [null, null, null, null],
      lh = tt => `${tt}px`;

    function Xh(tt) {
      let {
        safe: pt,
        onPreview: ht,
        onCommit: At
      } = tt;
      const {
        t: bt
      } = (0, Lt.A)(), Ut = (0, Jt.z)(null !== pt && void 0 !== pt ? pt : jh, window.innerWidth, window.innerHeight, Fp(document).map(Math.round)), Gt = (0, Rt.useRef)(null !== pt && void 0 !== pt ? pt : jh);
      Gt.current = null !== pt && void 0 !== pt ? pt : jh;
      const kt = tt => {
        const pt = Math.min(Mh(tt), "sides" === tt ? Math.max(Ut[1], Ut[3]) : Math.max(Ut[0], Ut[2]));
        return (0, Qt.jsx)(Ot.j, {
          name: bt("sides" === tt ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
          min: 0,
          max: Mh(tt),
          step: 2,
          initValue: pt,
          format: lh,
          onChange: pt => {
            ht(Ch(Gt.current, tt, pt))
          },
          onChangeComplete: Lt => {
            if (Lt === pt) return void ht(Gt.current);
            const Rt = Ch(Gt.current, tt, Lt);
            Gt.current = Rt, At(Rt), (0, Bt.reportAnalyticsClick)({
              id: "hud_layout.safe_zone",
              value: tt
            })
          }
        })
      };
      return (0, Qt.jsxs)("div", {
        className: "SettingBoxGroup HudSafeZone",
        children: [(0, Qt.jsxs)("div", {
          className: "SettingBox HudSafeZoneHeader",
          children: [(0, Qt.jsx)("div", {
            children: bt("hudLayout:safeZone")
          }), (0, Qt.jsx)(et.S, {
            active: null === pt,
            pressed: null === pt,
            onClick: () => {
              At(null)
            },
            children: bt("hudLayout:safeZoneAuto")
          })]
        }), kt("sides"), kt("ends")]
      })
    }
    const sh = {
      cluster: "hudLayout:clusterNote",
      inventory: "hudLayout:inventoryNote",
      menu: "hudLayout:menuNote",
      sprint: "hudLayout:sprintNote",
      effects: "hudLayout:effectsNote",
      zoom: "hudLayout:zoomNote",
      drop: "hudLayout:dropNote"
    };

    function dh() {
      const {
        t: tt
      } = (0, Lt.A)(), pt = (0, Mt.kb)(), {
        clientEscMenuOptions: ht
      } = (0, kt.l)(["clientEscMenuOptions"]), At = (0, Ct.d)(), bt = pt.hudLayouts[At], [Ut, Gt] = (0, Rt.useState)(null), {
        rowIconsOpen: mt,
        onRowIconsOpen: Tt,
        select: rt
      } = function(tt, pt) {
        const [ht, Lt] = (0, Rt.useState)((() => Mt.I.some((pt => void 0 !== tt.hudElements[pt] || tt.hudLocked.includes(pt))))), At = (0, Rt.useCallback)((tt => {
          pt(tt), (0, Mt.V)(tt) && Lt(!0)
        }), [pt]);
        return {
          rowIconsOpen: ht,
          onRowIconsOpen: Lt,
          select: At
        }
      }(bt, Gt), [ft, Kt] = (0, Rt.useState)([]), [it, qt] = (0, Rt.useState)(null), [ot, It] = op(), Yt = (0, Rt.useCallback)(((tt, pt, ht) => {
        Kt(pt), It(ht);
        const Lt = Object.keys(tt);
        qt((tt => (null === tt || void 0 === tt ? void 0 : tt.size) === Lt.length && Lt.every((pt => tt.has(pt))) ? tt : new Set(Lt)))
      }), [It]), {
        gameState: Dt
      } = (0, kt.l)(["gameState"]), jt = (0, Bh.g)(), Xt = (0, Dh.k)(), [st] = (0, Rt.useState)((() => {
        var tt, pt, ht, Lt;
        return "inGame" === Dt ? (0, hp.B)(document, jt, {
          rightOfCamera: null !== (tt = null === (pt = Xt.rightOfCamera) || void 0 === pt ? void 0 : pt.icon) && void 0 !== tt ? tt : null,
          leftEnd: null !== (ht = null === (Lt = Xt.leftEnd) || void 0 === Lt ? void 0 : Lt.icon) && void 0 !== ht ? ht : null
        }) : hp.e
      })), dt = (0, Rt.useRef)(null), ut = (0, Rt.useRef)(null), Pt = function(tt) {
        const [pt, ht] = (0, Rt.useState)((() => .4 * window.innerHeight));
        return (0, Rt.useLayoutEffect)((() => {
          var pt;
          const Lt = null === (pt = tt.current) || void 0 === pt ? void 0 : pt.closest(".SettingsMenuRight");
          if (!Lt) return;
          const Rt = () => {
            const tt = Lt.clientHeight < Wh ? .4 : .5;
            ht(Math.max(80, Lt.clientHeight * tt - 24))
          };
          Rt();
          const At = new ResizeObserver(Rt);
          return At.observe(Lt), () => {
            At.disconnect()
          }
        }), [tt]), pt
      }(ut), gt = (0, Yh.o)(ht.joystickMode), Ft = ht.touchActionButtons, nt = (0, Rt.useMemo)((() => (0, hp.x)(st, Ft)), [st, Ft]), vt = (0, Rt.useMemo)((() => new Set((0, hp.v)(st, Ft).map((tt => hp.h[tt])))), [st, Ft]);
      (0, Rt.useEffect)((() => {
        (0, Bt.reportAnalyticsClick)({
          id: "hud_layout.open"
        })
      }), []);
      const [Zt, yt] = (0, Rt.useState)(!1), [xt, Ht] = (0, Rt.useState)(!1), Vt = (0, Rt.useRef)(null);
      (0, Th.b)(Vt, !xt);
      const [ct, zt] = (0, Rt.useState)(!1), Et = (0, Rt.useCallback)((() => {
        zt(!1)
      }), []), Jt = (0, Rt.useMemo)((() => new Set(bt.hudLocked)), [bt.hudLocked]), tp = tt => {
        var pt, ht;
        const Lt = (0, Mt.r)(),
          Rt = tt(Lt);
        (0, Mt.fb)(null !== (pt = null === (ht = dt.current) || void 0 === ht ? void 0 : ht.keepLocks(Lt, Rt)) && void 0 !== pt ? pt : Rt)
      }, pp = (tt, pt) => {
        tp((ht => (0, Mt.mb)(ht, At, tt, pt)))
      }, Lp = (tt, pt, ht) => {
        pp(tt, {
          dx: pt,
          dy: ht
        }), (0, Bt.reportAnalyticsClick)({
          id: "hud_layout.edit",
          value: `move:${tt}`
        })
      }, Rp = (tt, pt) => {
        tp((ht => (0, Mt.nb)(ht, At, tt, pt)))
      }, Ap = tt => ("joystick" !== tt || gt) && !(0, St.w)(tt, bt.hudElements[tt]), bp = tt => ("joystick" !== tt || gt) && !Jt.has(tt), Up = new Set(Wt.k.map((tt => tt.id)).filter((tt => {
        const pt = (0, Mt.V)(tt) && !st.rowIcons.includes(tt) || Mt.x[tt].hiddenByDefault && !(0, hp.r)(st, tt);
        return null === it || it.has(tt) || (0, Mt.w)(bt.hudElements, tt) && !pt
      }))), Gp = {
        present: Up,
        actionButtons: Ft,
        keyNames: nt,
        scaleCaps: ot,
        sizeBesidePreview: Zt,
        elements: bt.hudElements,
        selected: Ut,
        onSelect: rt,
        rowIconsOpen: mt,
        onRowIconsOpen: Tt,
        onScalePreview: (tt, pt) => {
          var ht;
          null === (ht = dt.current) || void 0 === ht || ht.setScale(tt, pt)
        },
        onScale: (tt, pt) => {
          pp(tt, {
            scale: pt
          }), (0, Bt.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `size:${tt}`
          })
        },
        onHidden: (tt, pt) => {
          pp(tt, {
            hidden: pt
          }), (0, Bt.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `${pt?"hide":"show"}:${tt}`
          })
        },
        onReset: tt => {
          pp(tt, Mt.c)
        },
        locked: Jt,
        lockable: Ap,
        onLocked: Rp,
        note: (pt, ht) => {
          const Lt = ht && ft.length > 0 ? tt("hudLayout:overlapsNote", {
            names: (0, Wt.r)(ft, Ft, tt, nt)
          }) : null;
          if (ht && Nt(pt, gt)) return (0, Qt.jsxs)(Qt.Fragment, {
            children: [Lt && (0, Qt.jsx)("span", {
              children: Lt
            }), (0, Qt.jsx)("span", {
              children: tt("hudLayout:floatingJoystickNote")
            }), !Zt && (0, Qt.jsx)(wt, {})]
          });
          if (Lt) return Lt;
          const Rt = ht && Jt.has(pt) ? tt("hudLayout:lockedNote") : null,
            At = ht && vt.has(pt) ? tt("hudLayout:contextSlotNote") : null;
          if (Rt || At) return (0, Qt.jsxs)(Qt.Fragment, {
            children: [Rt && (0, Qt.jsx)("span", {
              children: Rt
            }), At && (0, Qt.jsx)("span", {
              children: At
            })]
          });
          if (ht && (0, St.w)(pt, bt.hudElements[pt]) && bp(pt)) return tt("hudLayout:rowIconNote");
          const Ut = sh[pt];
          return ht && Ut ? tt(Ut) : (0, Wt.v)(pt) && (0, Mt.w)(bt.hudElements, pt) ? tt("hudLayout:inventoryHiddenNote", {
            name: (0, Wt.t)(pt, Ft, tt, nt)
          }) : null
        }
      };
      return (0, Qt.jsxs)("div", {
        ref: ut,
        className: "HudLayoutSettings",
        children: [(0, Qt.jsxs)("div", {
          ref: Vt,
          className: "HudLayoutBody",
          children: [(0, Qt.jsx)("div", {
            className: "HudLayoutOrientation",
            children: tt("landscape" === At ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
          }), (0, Qt.jsx)(Qh, {
            preview: {
              layout: pt,
              orientation: At,
              selected: Ut,
              onSelect: rt,
              onMove: Lp,
              canMove: bp,
              actionButtons: Ft,
              joystickFixed: gt,
              presence: st,
              keyNames: nt,
              maxHeight: Pt,
              apiRef: dt,
              onMeasured: Yt,
              onReady: Ht,
              lockable: Ap
            },
            quick: {
              layout: bt,
              actionButtons: Ft,
              keyNames: nt,
              scaleCaps: ot,
              overlaps: ft,
              onScale: Gp.onScale,
              onHidden: Gp.onHidden,
              onReset: Gp.onReset,
              locked: Jt,
              lockable: Ap,
              onLocked: Rp
            },
            onFullScreen: () => {
              zt(!0)
            },
            resting: ct,
            onSidePanel: yt
          }), ct && (0, Qt.jsx)(rh, {
            layout: pt,
            orientation: At,
            selected: Ut,
            onSelect: rt,
            onMove: Lp,
            canMove: bp,
            actionButtons: Ft,
            joystickFixed: gt,
            presence: st,
            keyNames: nt,
            onScale: Gp.onScale,
            onHidden: Gp.onHidden,
            onReset: Gp.onReset,
            locked: Jt,
            lockable: Ap,
            onLocked: Rp,
            apiRef: dt,
            onClose: Et
          }), (0, Qt.jsx)(Xh, {
            safe: bt.hudSafe,
            onCommit: tt => {
              tp((pt => (0, Mt.ob)(pt, At, tt)))
            },
            onPreview: tt => {
              var pt;
              null === (pt = dt.current) || void 0 === pt || pt.setSafe(tt)
            }
          }), (0, Qt.jsx)(Ot.c, {
            label: tt("hudLayout:snapCentre"),
            checked: pt.hudSnapCentre,
            onClick: tt => {
              (0, Mt.eb)(tt)
            },
            circleInfoText: tt("hudLayout:snapCentreInfo")
          }), (0, Qt.jsx)(Ih, {
            ...Gp
          }), (0, Qt.jsx)(Ot.g, {
            label: tt("hudLayout:shape"),
            options: Mt.L.map((pt => ({
              value: pt,
              label: tt(`hudLayout:shape_${pt}`)
            }))),
            value: pt.hudShape,
            onChange: tt => {
              tp((pt => ({
                ...pt,
                hudShape: tt
              }))), (0, Bt.reportAnalyticsClick)({
                id: "hud_layout.shape",
                value: tt
              })
            }
          }), (0, Qt.jsx)(Ot.j, {
            name: tt("hudLayout:opacity"),
            min: Mt.g,
            max: 1,
            step: .05,
            initValue: pt.hudKeyOpacity,
            format: tt => `${Math.round(100*tt)}%`,
            circleInfoText: tt("hudLayout:opacityInfo"),
            onChange: tt => {
              var pt;
              null === (pt = dt.current) || void 0 === pt || pt.setKeyStyle({
                hudKeyOpacity: tt
              })
            },
            onChangeComplete: tt => {
              (0, Mt.bb)(tt), (0, Bt.reportAnalyticsClick)({
                id: "hud_layout.edit",
                value: "opacity"
              })
            }
          }), (0, Qt.jsx)(ih, {
            colour: pt.hudKeyColour,
            previewApi: dt
          })]
        }), (0, Qt.jsx)(et.J, {
          className: "HudLayoutResetAll",
          analyticsClick: {
            id: "hud_layout.reset_all"
          },
          onClick: () => {
            !async function() {
              const tt = lt.NotificationProvider.showPromptPopup({
                title: "hudLayout:resetAllTitle",
                subtitle: "hudLayout:resetAllSubtitle",
                confirmText: "hudLayout:resetAllConfirm",
                cancelText: "general:cancel",
                destructive: !0
              });
              !0 === await tt.getResult() && (0, Mt.X)()
            }()
          },
          children: tt("hudLayout:resetAll")
        })]
      })
    }
    const Wh = 350;
    const uh = [function() {
      const {
        t: tt
      } = (0, Lt.A)(), [pt, ht] = (0, Rt.useState)(!1), At = (0, Rt.useRef)(null);
      return (0, Rt.useEffect)((() => {
        var tt;
        pt && (null === (tt = At.current) || void 0 === tt || tt.scrollIntoView({
          block: "start",
          behavior: "smooth"
        }))
      }), [pt]), (0, Qt.jsxs)("div", {
        className: "HudLayoutSection",
        children: [(0, Qt.jsx)(Xt.c, {
          ref: At,
          icon: "arrows-up-down-left-right",
          title: tt("hudLayout:title"),
          sub: tt("hudLayout:entrySub"),
          expanded: pt,
          onClick: () => {
            ht(!pt)
          }
        }), pt && (0, Qt.jsx)(dh, {})]
      })
    }, function() {
      const {
        t: tt
      } = (0, Lt.A)(), {
        gameState: pt
      } = (0, kt.l)(["gameState"]), ht = (0, Dt.i)((0, rt.j)("runningSpeed"), (0, rt.j)("walkingSpeed")), Rt = !(0, Mt.w)((0, Ct.c)().hudElements, "sprint");
      return "inGame" !== pt || ht ? (0, Qt.jsx)(Ot.c, {
        label: tt("touchSettings:sprintKey"),
        checked: Rt,
        onClick: tt => {
          (0, Mt.Y)("sprint", !tt), (0, Bt.reportAnalyticsClick)({
            id: "touch_settings.sprint_key",
            value: tt ? "show" : "hide"
          })
        },
        circleInfoText: tt("touchSettings:sprintKeyInfo")
      }) : null
    }, function() {
      const {
        t: tt
      } = (0, Lt.A)(), {
        joystickMode: pt,
        touchSpeedCurve: ht,
        autorun: Rt,
        jumpLock: At,
        touchEdgeGuard: bt
      } = (0, kt.l)(["clientEscMenuOptions"]).clientEscMenuOptions;
      return (0, Qt.jsxs)(Qt.Fragment, {
        children: [(0, Qt.jsx)(Ot.g, {
          label: tt("settingsMenu:joystick"),
          options: It.Db.map((pt => ({
            value: pt,
            label: tt(Yt[pt])
          }))),
          value: pt,
          onChange: tt => {
            kt.b.setClientEscMenuOptions({
              joystickMode: tt
            })
          },
          circleInfoText: tt("settingsMenu:joystickInfo")
        }), (0, Qt.jsx)(Ot.c, {
          label: tt("settingsMenu:preciseWalking"),
          checked: ht,
          onClick: tt => {
            kt.b.setClientEscMenuOptions({
              touchSpeedCurve: tt
            })
          },
          circleInfoText: tt("settingsMenu:preciseWalkingInfo")
        }), (0, Qt.jsx)(Ot.c, {
          label: tt("settingsMenu:autoRun"),
          checked: Rt,
          onClick: tt => {
            kt.b.setClientEscMenuOptions({
              autorun: tt
            })
          },
          circleInfoText: tt("settingsMenu:autoRunInfo")
        }), (0, Qt.jsx)(Ot.c, {
          label: tt("settingsMenu:jumpLock"),
          checked: At,
          onClick: tt => {
            kt.b.setClientEscMenuOptions({
              jumpLock: tt
            })
          },
          circleInfoText: tt("settingsMenu:jumpLockInfo")
        }), (0, Qt.jsx)(Ot.c, {
          label: tt("touchSettings:stopAtEdges"),
          checked: bt,
          onClick: tt => {
            kt.b.setClientEscMenuOptions({
              touchEdgeGuard: tt
            })
          },
          circleInfoText: tt("touchSettings:stopAtEdgesInfo")
        })]
      })
    }, function() {
      return (0, Qt.jsx)(ot.b, {})
    }, function() {
      const {
        t: tt
      } = (0, Lt.A)(), {
        clientEscMenuOptions: pt
      } = (0, kt.l)(["clientEscMenuOptions"]);
      return (0, jt.e)() ? (0, Qt.jsx)(Ot.c, {
        label: tt("settingsMenu:vibration"),
        checked: pt.vibration,
        onClick: tt => {
          kt.b.setClientEscMenuOptions({
            vibration: tt
          })
        },
        circleInfoText: tt("settingsMenu:vibrationInfo")
      }) : null
    }];

    function Ph() {
      return (0, Qt.jsx)(Qt.Fragment, {
        children: uh.map(((tt, pt) => (0, Qt.jsx)(tt, {}, pt)))
      })
    }
    var gh = ht(11403),
      Fh = ht(11397),
      nh = ht(2084);

    function vh() {
      const {
        t: tt
      } = (0, Lt.A)(), pt = (0, gh.l)(), ht = Fh.f.filter((tt => void 0 !== pt[tt])).length;
      return (0, Qt.jsx)("div", {
        className: "ControlsContainer QuickChatPhrasesSection",
        children: (0, Qt.jsxs)(wh, {
          title: tt("quickChat:settingsTitle"),
          defaultOpen: !1,
          children: [Fh.f.map(((tt, ht) => (0, Qt.jsx)(Zh, {
            phraseKey: tt,
            number: ht + 1,
            custom: pt[tt]
          }, tt))), ht > 1 && (0, Qt.jsx)(et.J, {
            className: "QuickChatPhrasesResetAll",
            onClick: gh.f,
            children: tt("quickChat:resetAll")
          })]
        })
      })
    }

    function Zh(tt) {
      let {
        phraseKey: pt,
        number: ht,
        custom: At
      } = tt;
      const {
        t: bt
      } = (0, Lt.A)(), Ut = bt(pt), Gt = null !== At && void 0 !== At ? At : Ut, kt = (0, Rt.useRef)(null);
      return (0, Rt.useEffect)((() => {
        const tt = kt.current;
        return () => {
          var ht;
          tt && (null !== (ht = (0, gh.b)()[pt]) && void 0 !== ht ? ht : Ut) === Gt && (0, gh.j)(pt, tt.value, Ut)
        }
      }), [pt, Ut, Gt]), (0, Qt.jsxs)("div", {
        className: "ControlRow QuickChatPhraseRow",
        children: [(0, Qt.jsx)(nh.b, {
          domRef: kt,
          className: "QuickChatPhraseInput",
          defaultValue: Gt,
          maxLength: pp.td,
          ariaLabel: bt("quickChat:phraseNumber", {
            number: ht
          }),
          onEnter: () => {
            var tt;
            null === (tt = kt.current) || void 0 === tt || tt.blur()
          },
          onBlur: () => {
            var tt;
            const ht = kt.current;
            ht && ((0, gh.j)(pt, ht.value, Ut), ht.value = null !== (tt = (0, gh.b)()[pt]) && void 0 !== tt ? tt : Ut)
          }
        }, Gt), (0, Qt.jsx)(et.S, {
          className: "QuickChatPhraseReset",
          disabled: void 0 === At,
          ariaLabel: bt("quickChat:resetPhrase", {
            number: ht
          }),
          onClick: () => {
            (0, gh.i)(pt)
          },
          children: (0, Qt.jsx)(dt.e, {
            name: "rotate-left"
          })
        })]
      })
    }
    var yh = ht(6183);

    function Nh() {
      const {
        t: tt
      } = (0, Lt.A)(), {
        isTouchScreen: pt,
        clientEscMenuOptions: ht,
        gameState: bt
      } = (0, kt.l)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), Ut = (0, rt.j)("ezBridging"), Gt = (0, rt.j)("ezTowering"), Kt = "inGame" !== bt || !0 === Ut, it = (0, ft.e)(), ot = null !== it && ("inGame" !== bt || !0 === Gt), [, It] = (0, Rt.useReducer)((tt => tt + 1), 0), Yt = (0, qt.h)(), [Bt, Dt] = (0, Rt.useState)(yh.f);
      return (0, Qt.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [Yt && (0, Qt.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, Qt.jsx)("div", {
            children: tt("controller:settingsControlsNote")
          }), (0, Qt.jsx)(et.S, {
            onClick: () => {
              kt.b.set({
                openSettingsCategory: "controller"
              })
            },
            children: tt("controller:settingsOpenController")
          })]
        }), (0, mt.isTouchscreen)() && !(0, mt.isMobile)() ? (0, Qt.jsx)(Qt.Fragment, {
          children: (0, Qt.jsx)(Ot.c, {
            label: tt("settingsMenu:useTouchControls"),
            checked: Bt,
            onClick: tt => {
              (0, yh.e)(tt), Dt(tt)
            }
          })
        }) : null, pt && (0, Qt.jsx)(Ph, {}), (pt || Yt) && (0, Qt.jsx)(vh, {}), Kt && (0, Qt.jsx)(Ot.c, {
          label: tt("settingsMenu:ezBridging"),
          checked: ht.ezBridging,
          onClick: tt => {
            kt.b.setClientEscMenuOptions({
              ezBridging: tt
            })
          },
          circleInfoText: tt("settingsMenu:ezBridgingInfo")
        }), ot && (0, Qt.jsx)(Ot.c, {
          label: tt("settingsMenu:ezTowering"),
          checked: ht.ezTowering,
          onClick: tt => {
            kt.b.setClientEscMenuOptions({
              ezTowering: tt
            })
          },
          circleInfoText: tt("jump" === it ? "ezTowering:jumpInfo" : "settingsMenu:ezToweringInfo")
        }), (0, Qt.jsx)(Ot.c, {
          label: tt("settingsMenu:crouchToggle"),
          checked: ht.crouchIsToggle,
          onClick: tt => {
            kt.b.setClientEscMenuOptions({
              crouchIsToggle: tt
            })
          },
          circleInfoText: tt("settingsMenu:crouchToggleInfo")
        }), (0, Qt.jsx)(Ot.c, {
          label: tt("settingsMenu:hideUiToggle"),
          checked: ht.hideUiIsToggle,
          onClick: tt => {
            kt.b.setClientEscMenuOptions({
              hideUiIsToggle: tt
            })
          },
          circleInfoText: tt("settingsMenu:hideUiToggleInfo")
        }), "mouseOnly" !== (0, Tt.d)() && (0, Qt.jsx)(Ot.j, {
          name: tt("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: ht.touchscreenSensitivity,
          onChange: tt => {
            kt.b.setClientEscMenuOptions({
              touchscreenSensitivity: tt
            })
          }
        }), !(0, mt.isMobile)() && (0, Qt.jsx)(Ot.j, {
          name: tt("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: ht.mouseSensitivity,
          onChange: tt => {
            kt.b.setClientEscMenuOptions({
              mouseSensitivity: tt
            })
          }
        }), !(0, mt.isMobile)() && (0, Qt.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, Qt.jsx)("div", {
            className: "SliderText",
            children: tt("settingsMenu:keyBindings")
          }), At.f.map((pt => (0, Qt.jsx)(wh, {
            title: tt(pt.name.translationKey, pt.name.params),
            defaultOpen: At.j.has(pt.id),
            children: pt.actions.map((tt => (0, Qt.jsx)(xh, {
              noaAction: tt,
              forceUpdate: It,
              clashesWith: pt.clashesWith,
              showPadGlyph: Yt
            }, tt)))
          }, pt.name.translationKey))), (0, Qt.jsx)(et.J, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, At.D)(), It()
            },
            children: tt("controls:resetBindings")
          })]
        })]
      })
    }

    function wh(tt) {
      let {
        title: pt,
        defaultOpen: ht,
        children: Lt
      } = tt;
      const [At, bt] = (0, Rt.useState)(ht);
      return (0, Qt.jsxs)("div", {
        className: Gt()("ControlsSection", {
          Collapsed: !At
        }),
        children: [(0, Qt.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            bt(!At)
          },
          children: [(0, Qt.jsx)("div", {
            className: "ControlsSectionTitle",
            children: pt
          }), (0, Qt.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), At && (0, Qt.jsx)("div", {
          className: "ControlsSectionRows",
          children: Lt
        })]
      })
    }

    function xh(tt) {
      let {
        noaAction: pt,
        forceUpdate: ht,
        clashesWith: Ut,
        showPadGlyph: kt
      } = tt;
      const {
        t: mt
      } = (0, Lt.A)(), Tt = (0, it.d)(pt), [Ot, rt] = (0, Rt.useState)(!1), [ft, qt] = (0, Rt.useState)("controls:clickToEnterNewBinding"), [ot, It] = (0, Rt.useState)(null), [Yt, Bt] = (0, Rt.useState)(null), Dt = (0, Rt.useRef)(null);
      (0, Rt.useEffect)((() => {
        Ot && Dt.current && Dt.current.focus()
      }), [Ot]);
      const Mt = At.v[pt].filter((tt => bt.g[tt]));
      let Ct = null;
      const jt = [],
        lt = Ut.flatMap((tt => {
          var pt, ht;
          return null !== (pt = null === (ht = At.f.find((pt => pt.id === tt))) || void 0 === ht ? void 0 : ht.actions) && void 0 !== pt ? pt : []
        }));
      for (const Lt of lt) {
        if (Lt === pt) continue;
        const tt = At.v[Lt];
        for (const pt of tt) Mt.includes(pt) && jt.push(mt(At.y[Lt].translationKey, At.y[Lt].params))
      }
      jt.length > 0 && (Ct = mt("controls:sharedBindingsWarning") + " ", Ct += jt.join(", "));
      const Xt = () => {
          rt(!1), It(null), qt("controls:clickToEnterNewBinding"), Bt(null)
        },
        st = () => "BindingInput_" + pt;
      return (0, Qt.jsxs)("div", {
        className: Gt()("ControlRow", {
          WarningBorder: null !== Ct
        }),
        children: [(0, Qt.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, Qt.jsxs)("div", {
            className: "ControlName",
            children: [mt(At.y[pt].translationKey, At.y[pt].params), kt && Tt && (0, Qt.jsx)(Kt.d, {
              glyph: Tt,
              className: "ControlPadGlyph"
            })]
          }), (0, Qt.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, Qt.jsxs)("div", {
              className: "ControlBindingsList",
              children: [Mt.map((tt => (0, Qt.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, Qt.jsx)("div", {
                  children: (0, At.n)(tt)
                }), (0, Qt.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const Lt = (0, At.A)(pt, tt);
                    Lt.isError() ? Bt(Lt.asError().message) : Bt(null), ht()
                  },
                  children: "\xd7"
                })]
              }, tt))), !Ot && (0, Qt.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                onClick: () => {
                  rt(!0), Bt(null)
                },
                children: (0, Qt.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), Ot && (0, Qt.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, Qt.jsxs)("div", {
                className: "InputContainer",
                children: [(0, Qt.jsx)("div", {
                  className: "InputOverlay",
                  children: ot ? (0, At.n)(ot) : (0, Qt.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: mt(ft)
                  })
                }), (0, Qt.jsx)("input", {
                  ref: Dt,
                  id: st(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: tt => {
                    if ("Escape" === tt.code) return Xt(), tt.preventDefault(), void tt.stopPropagation();
                    const pt = tt.code;
                    bt.b.includes(pt) ? (Bt(null), It(pt)) : (Bt("controls:keyIsReserved"), It(null)), tt.preventDefault(), tt.stopPropagation()
                  },
                  onMouseDown: tt => {
                    const pt = "Mouse" + (tt.button + 1);
                    document.activeElement && document.activeElement.id === st() ? bt.b.includes(pt) ? (Bt(null), It(pt)) : (Bt("controls:keyIsReserved"), It(null)) : qt("controls:enterNewBinding"), tt.stopPropagation()
                  },
                  onBlur: () => {
                    qt("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, Qt.jsx)(et.e, {
                onPointerDown: tt => {
                  tt.preventDefault()
                },
                onClick: () => {
                  (0, At.d)(pt, ot), ht(), Xt()
                },
                className: "ControlBindingAddButton",
                disabled: null === ot,
                children: mt("general:add")
              }), (0, Qt.jsx)("div", {
                className: "ControlBindingAddCancel",
                onClick: () => {
                  Xt()
                },
                children: "\xd7"
              })]
            }), Yt && (0, Qt.jsx)("div", {
              className: "ControlBindingError",
              children: mt(Yt)
            })]
          })]
        }), Ct && (0, Qt.jsx)("div", {
          className: "ControlRowWarning",
          children: Ct
        })]
      })
    }
  },
  11531: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => bt
    });
    var Lt = ht(64),
      Rt = ht(1679),
      At = ht(1504);
    const bt = (0, Lt.forwardRef)((function(tt, pt) {
      let {
        icon: ht,
        title: Lt,
        sub: bt,
        expanded: Ut,
        onClick: Gt
      } = tt;
      return (0, At.jsxs)("button", {
        ref: pt,
        type: "button",
        className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
        "aria-expanded": Ut,
        onClick: Gt,
        children: [(0, At.jsx)(Rt.e, {
          name: ht,
          className: "FeaturedSettingsEntryIcon"
        }), (0, At.jsxs)("span", {
          className: "FeaturedSettingsEntryText",
          children: [(0, At.jsx)("span", {
            className: "FeaturedSettingsEntryTitle",
            children: Lt
          }), (0, At.jsx)("span", {
            className: "FeaturedSettingsEntrySub",
            children: bt
          })]
        }), (0, At.jsx)("span", {
          className: "FeaturedSettingsEntryChevron",
          children: "\u25be"
        })]
      })
    }))
  },
  11592: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => bt
    });
    var Lt = ht(1330),
      Rt = ht.n(Lt),
      At = ht(1504);

    function bt(tt) {
      let {
        label: pt,
        value: ht,
        swatches: Lt,
        customLabel: bt,
        onChange: Ut
      } = tt;
      const Gt = !Lt.some((tt => tt.colour === ht));
      return (0, At.jsxs)("div", {
        className: "SettingBox SettingsColourRow",
        children: [(0, At.jsx)("div", {
          className: "SliderText",
          children: pt
        }), (0, At.jsxs)("div", {
          className: "SettingsSwatches",
          role: "radiogroup",
          "aria-label": pt,
          children: [Lt.map((tt => (0, At.jsx)("button", {
            type: "button",
            role: "radio",
            "aria-checked": tt.colour === ht,
            "aria-label": tt.label,
            "data-pad-focusable": !0,
            className: Rt()("SettingsSwatch", {
              Selected: tt.colour === ht
            }),
            style: {
              background: tt.colour
            },
            onClick: () => {
              Ut(tt.colour)
            }
          }, tt.colour))), (0, At.jsx)("label", {
            className: Rt()("SettingsSwatch SettingsSwatchCustom", {
              Selected: Gt
            }),
            style: Gt ? {
              background: ht
            } : void 0,
            title: bt,
            "data-pad-focusable": !0,
            children: (0, At.jsx)("input", {
              type: "color",
              "aria-label": bt,
              value: ht,
              onChange: tt => {
                Ut(tt.target.value)
              }
            })
          })]
        })]
      })
    }
  },
  11283: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => it,
      f: () => Kt,
      i: () => kt,
      j: () => qt,
      k: () => ot,
      o: () => Tt
    });
    var Lt = ht(2071),
      Rt = ht(2178);
    const At = tt => tt >= 56320 && tt <= 57343,
      bt = tt => tt >= 55296 && tt <= 56319,
      Ut = (tt, pt) => pt >= 2 && At(tt.charCodeAt(pt - 1)) && bt(tt.charCodeAt(pt - 2)) ? pt - 2 : Math.max(0, pt - 1),
      Gt = (tt, pt) => {
        let ht;
        var Lt, Rt;
        return ht = tt.start !== tt.end ? pt < 0 ? tt.start : tt.end : pt < 0 ? Ut(tt.value, tt.start) : (Lt = tt.value, (Rt = tt.start) + 1 < Lt.length && bt(Lt.charCodeAt(Rt)) && At(Lt.charCodeAt(Rt + 1)) ? Rt + 2 : Math.min(Lt.length, Rt + 1)), {
          value: tt.value,
          start: ht,
          end: ht
        }
      },
      et = ["text", "search", "url", "email", "tel", "password", "number"],
      kt = tt => !(!(0, Rt.d)(tt) || tt.isContentEditable || tt.hasAttribute("data-pad-no-osk")) && (tt instanceof HTMLTextAreaElement || tt instanceof HTMLInputElement && et.includes(tt.type)),
      mt = tt => null !== tt.selectionStart,
      Tt = tt => {
        var pt, ht;
        const {
          value: Lt
        } = tt;
        return {
          value: Lt,
          start: null !== (pt = tt.selectionStart) && void 0 !== pt ? pt : Lt.length,
          end: null !== (ht = tt.selectionEnd) && void 0 !== ht ? ht : Lt.length
        }
      },
      Ot = (tt, pt, ht) => {
        if (tt.readOnly) return;
        const Rt = tt instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(Rt, "value").set.call(tt, pt.value), mt(tt) && tt.setSelectionRange(pt.start, pt.end), (0, Lt.d)(tt, new InputEvent("input", {
          bubbles: !0,
          inputType: ht
        }))
      };
    let rt = !1;
    const ft = (tt, pt) => !!document.execCommand(tt, !1, pt) || (rt || (rt = !0, console.warn(`execCommand("${tt}") failed; the on-screen keyboard is setting the value directly`)), !1),
      Kt = (tt, pt) => {
        ft("insertText", pt) || Ot(tt, function(tt, pt) {
          let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
          const Lt = tt.value.slice(0, tt.start),
            Rt = tt.value.slice(tt.end);
          let At = ht < 0 ? pt.length : Math.max(0, ht - Lt.length - Rt.length);
          At > 0 && At < pt.length && bt(pt.charCodeAt(At - 1)) && At--;
          const Ut = pt.slice(0, At),
            Gt = Lt.length + Ut.length;
          return {
            value: Lt + Ut + Rt,
            start: Gt,
            end: Gt
          }
        }(Tt(tt), pt, tt.maxLength), "insertText")
      },
      it = tt => {
        ft("delete") || Ot(tt, (tt => {
          const pt = tt.start === tt.end ? Ut(tt.value, tt.start) : tt.start;
          return {
            value: tt.value.slice(0, pt) + tt.value.slice(tt.end),
            start: pt,
            end: pt
          }
        })(Tt(tt)), "deleteContentBackward")
      },
      qt = (tt, pt) => {
        if (!mt(tt)) return;
        const ht = Gt(Tt(tt), pt);
        tt.setSelectionRange(ht.start, ht.end)
      },
      ot = tt => {
        mt(tt) && 0 === tt.selectionStart && 0 === tt.selectionEnd && tt.setSelectionRange(tt.value.length, tt.value.length)
      }
  },
  11473: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Gt
    });
    var Lt = ht(22),
      Rt = ht(2689),
      At = ht(1631),
      bt = ht(1702),
      Ut = ht(6070);
    const Gt = async () => {
      if ((0, bt.j)()) {
        if (!0 !== await At.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            destructive: !0
          }).getResult() || "inGame" !== Lt.b.get("gameState")) return
      }
      const tt = await (0, Ut.e)();
      "stay" !== tt && "inGame" === Lt.b.get("gameState") && ("save" === tt && (0, Ut.h)(), (0, Rt.f)())
    }
  },
  11479: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Gt,
      g: () => At,
      k: () => bt,
      m: () => Rt,
      p: () => Ut
    });
    var Lt = ht(2422);
    const Rt = "controllerPadShopOpen",
      At = tt => Lt.r.includes(tt),
      bt = tt => Object.values(tt).some((tt => !1 !== tt.canBuy && !tt.isRewardedAd)),
      Ut = (tt, pt, ht) => {
        var Lt, Rt, bt, Ut;
        const Gt = tt.filter((tt => !At(tt))),
          et = null !== pt && tt.includes(pt) ? pt : null;
        return null !== et && !At(et) && ht(et) ? et : null !== (Lt = null !== (Rt = null !== (bt = null !== (Ut = Gt.find(ht)) && void 0 !== Ut ? Ut : Gt[0]) && void 0 !== bt ? bt : et) && void 0 !== Rt ? Rt : tt[0]) && void 0 !== Lt ? Lt : null
      },
      Gt = tt => tt.userInput || tt.isRewardedAd || "boolean" === typeof tt.isSelected ? null : JSON.stringify([tt.image, tt.cost, tt.currency, tt.amount, tt.customTitle, tt.buyButtonText, tt.description, tt.canBuy])
  },
  11506: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => et,
      h: () => kt
    });
    var Lt = ht(64),
      Rt = ht(1760),
      At = ht(2385),
      bt = ht(1716),
      Ut = ht(1742),
      Gt = ht(1504);
    const et = () => {
        const tt = (0, bt.u)();
        if ((0, Lt.useEffect)((() => {
            (0, bt.k)()
          }), []), !tt) return null;
        const {
          ControllerCategory: pt
        } = tt;
        return (0, Gt.jsx)(Ut.b, {
          children: (0, Gt.jsx)(pt, {})
        })
      },
      kt = () => {
        var tt;
        const pt = (0, bt.u)(),
          [, ht] = (0, Lt.useReducer)((tt => tt + 1), 0);
        return (0, Rt.e)(At.d, ht), null !== (tt = null === pt || void 0 === pt ? void 0 : pt.hasActivePad()) && void 0 !== tt && tt
      }
  },
  11276: (tt, pt, ht) => {
    ht.d(pt, {
      A: () => Dt,
      E: () => et,
      I: () => Ct,
      J: () => Yt,
      M: () => Bt,
      N: () => Kt,
      Q: () => Gt,
      S: () => kt,
      c: () => it,
      g: () => Mt,
      h: () => Qt,
      l: () => It,
      p: () => rt,
      q: () => ft,
      u: () => Tt,
      x: () => Ot
    });
    var Lt = ht(26),
      Rt = ht(2071),
      At = ht(11280),
      bt = ht(11283),
      Ut = ht(2828);
    const Gt = tt => (0, bt.i)(tt),
      et = tt => {
        const pt = tt.getBoundingClientRect();
        return {
          x: pt.left + pt.width / 2,
          y: pt.top + pt.height / 2
        }
      },
      kt = (tt, pt, ht) => ({
        bubbles: !0,
        cancelable: !0,
        composed: !0,
        view: window,
        clientX: tt.x,
        clientY: tt.y,
        screenX: tt.x,
        screenY: tt.y,
        button: pt,
        buttons: ht,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: !0
      }),
      mt = (tt, pt) => {
        (0, Rt.d)(tt, pt)
      },
      Tt = function(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const Lt = 0 === ht ? 1 : 2;
        mt(tt, new PointerEvent("pointerdown", kt(pt, ht, Lt))), mt(tt, new MouseEvent("mousedown", kt(pt, ht, Lt)))
      },
      Ot = function(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        mt(tt, new PointerEvent("pointerup", kt(pt, ht, 0))), mt(tt, new MouseEvent("mouseup", kt(pt, ht, 0)))
      },
      rt = function(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        Tt(tt, pt, ht), Ot(tt, pt, ht), mt(tt, 0 === ht ? new MouseEvent("click", kt(pt, 0, 0)) : new MouseEvent("contextmenu", kt(pt, 2, 0)))
      },
      ft = function(tt, pt, ht) {
        let {
          leaveBelow: Lt = null,
          enterBelow: Rt = null
        } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        if (tt !== pt) {
          if (null !== tt && void 0 !== tt && tt.isConnected) {
            const Rt = {
              ...kt(ht, 0, 0),
              relatedTarget: pt
            };
            mt(tt, new PointerEvent("pointerout", Rt)), mt(tt, new MouseEvent("mouseout", Rt));
            const At = tt => !!pt && tt.contains(pt) || !!Lt && tt.contains(Lt);
            for (let pt = tt; pt && !At(pt); pt = pt.parentElement) mt(pt, new PointerEvent("pointerleave", {
              ...Rt,
              bubbles: !1
            })), mt(pt, new MouseEvent("mouseleave", {
              ...Rt,
              bubbles: !1
            }))
          }
          if (pt) {
            const Lt = {
              ...kt(ht, 0, 0),
              relatedTarget: tt
            };
            mt(pt, new PointerEvent("pointerover", Lt)), mt(pt, new MouseEvent("mouseover", Lt));
            const At = [],
              bt = pt => !(null === tt || void 0 === tt || !tt.isConnected) && pt.contains(tt) || !!Rt && pt.contains(Rt);
            for (let tt = pt; tt && !bt(tt); tt = tt.parentElement) At.push(tt);
            for (const tt of At.reverse()) mt(tt, new PointerEvent("pointerenter", {
              ...Lt,
              bubbles: !1
            })), mt(tt, new MouseEvent("mouseenter", {
              ...Lt,
              bubbles: !1
            }));
            mt(pt, new PointerEvent("pointermove", kt(ht, 0, 0))), mt(pt, new MouseEvent("mousemove", kt(ht, 0, 0)))
          }
        } else pt && (mt(pt, new PointerEvent("pointermove", kt(ht, 0, 0))), mt(pt, new MouseEvent("mousemove", kt(ht, 0, 0))))
      },
      Kt = tt => {
        Lt.m.bm(At.f, tt)
      },
      it = tt => {
        if (Gt(tt)) return void Kt(tt);
        const pt = tt.hasAttribute("data-pad-focusable") ? tt.querySelector("a[href]") : null,
          ht = null !== pt && void 0 !== pt ? pt : tt;
        rt(ht, et(ht))
      },
      qt = ".Dropdown-root.is-open",
      ot = tt => {
        const pt = tt.querySelector(".Dropdown-control");
        return it(pt), pt
      },
      It = tt => {
        var pt;
        const ht = null !== (pt = tt.closest(qt)) && void 0 !== pt ? pt : tt.querySelector(qt);
        return ht ? ot(ht) : null
      },
      Qt = tt => {
        for (const pt of document.querySelectorAll(qt)) pt.contains(tt) || ot(pt)
      },
      Yt = tt => null !== tt.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
      Bt = tt => {
        const pt = tt ? document.elementFromPoint(tt.x, tt.y) : null;
        return !(null === pt || void 0 === pt || !pt.closest("[data-pad-repeat]"))
      },
      Dt = tt => {
        var pt;
        return null !== (pt = [...tt.querySelectorAll("[data-pad-back]")].find(Ut.p)) && void 0 !== pt ? pt : null
      },
      Mt = tt => {
        const pt = Dt(tt);
        return !!pt && (it(pt), !0)
      },
      Ct = tt => {
        var pt, ht, Lt, Rt;
        return null !== (pt = null !== (ht = null !== (Lt = tt.getAttribute("data-pad-key")) && void 0 !== Lt ? Lt : tt.getAttribute("href")) && void 0 !== ht ? ht : null === (Rt = tt.querySelector("a[href]")) || void 0 === Rt ? void 0 : Rt.getAttribute("href")) && void 0 !== pt ? pt : null
      }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);