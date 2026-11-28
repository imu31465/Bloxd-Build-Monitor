export const id = 179;
export const ids = [179];
export const modules = {
  10032: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Dt
    });
    var dt = bt(16),
      qt = bt(1204),
      Kt = bt(5922),
      Wt = bt(1317);

    function Dt(tt) {
      let {
        note: jt
      } = tt;
      const {
        t: bt
      } = (0, qt.J)(), {
        clientEscMenuOptions: Dt
      } = (0, dt.m)(["clientEscMenuOptions"]);
      return (0, Wt.jsx)(Kt.e, {
        label: bt("touchSettings:actionButtons"),
        checked: Dt.touchActionButtons,
        onClick: tt => {
          dt.e.setClientEscMenuOptions({
            touchActionButtons: tt
          })
        },
        circleInfoText: bt("touchSettings:actionButtonsInfo"),
        note: jt
      })
    }
  },
  10019: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => ub,
      i: () => Pb
    });
    var dt = bt(1204),
      qt = bt(44),
      Kt = bt(2116),
      Wt = bt(2123),
      Dt = bt(1116),
      Qt = bt.n(Dt),
      Ct = bt(1545),
      Jt = bt(16),
      Vt = bt(75),
      pt = bt(92),
      It = bt(5922),
      Tt = bt(3364),
      nt = bt(269),
      ot = bt(2126),
      rt = bt(2134),
      it = bt(10026),
      Rt = bt(10032),
      zt = bt(331),
      lt = bt(1317);
    const Bt = {
      floating: "settingsMenu:joystickFloating",
      fixed_shown: "settingsMenu:joystickFixed",
      fixed_hidden: "settingsMenu:joystickHidden"
    };
    var Yt = bt(1572),
      Nt = bt(10040),
      vt = bt(3422),
      Ot = bt(3503);
    var St = bt(10047);
    var Mt = bt(1461),
      Ht = bt(10055),
      ct = bt(1511),
      st = bt(1434),
      mt = bt(10059);

    function et(tt) {
      let {
        className: jt,
        keepPlace: bt
      } = tt;
      return bt ? (0, lt.jsx)("div", {
        className: Qt()(jt, "Placeholder")
      }) : null
    }

    function Ut(tt) {
      let {
        id: jt,
        elements: bt,
        actionButtons: qt,
        keyNames: Kt,
        className: Wt,
        keepPlace: Dt,
        onHidden: Qt
      } = tt;
      const {
        t: Jt
      } = (0, dt.J)();
      if (!mt.j[jt].hide) return (0, lt.jsx)(et, {
        className: Wt,
        keepPlace: Dt
      });
      const Vt = (0, vt.t)(bt, jt);
      return (0, lt.jsx)(Ct.P, {
        className: Wt,
        ariaLabel: Jt(Vt ? "hudLayout:showElement" : "hudLayout:hideElement", {
          name: (0, mt.x)(jt, qt, Jt, Kt)
        }),
        pressed: !Vt,
        onClick: () => {
          Qt(jt, !Vt)
        },
        children: (0, lt.jsx)(st.d, {
          name: Vt ? "eye-slash" : "eye"
        })
      })
    }

    function Gt(tt) {
      let {
        id: jt,
        elements: bt,
        actionButtons: qt,
        keyNames: Kt,
        className: Wt,
        keepPlace: Dt,
        onlyWhenMoved: Qt,
        locked: Jt,
        onReset: Vt
      } = tt;
      const {
        t: pt
      } = (0, dt.J)(), It = mt.j[jt], Tt = (0, vt.M)(bt[jt]);
      return !It.move && !It.scale || Qt && Tt ? (0, lt.jsx)(et, {
        className: Wt,
        keepPlace: Dt
      }) : (0, lt.jsx)(Ct.P, {
        className: Wt,
        disabled: Tt || Jt,
        ariaLabel: pt("hudLayout:resetElement", {
          name: (0, mt.x)(jt, qt, pt, Kt)
        }),
        analyticsClick: {
          id: "hud_layout.reset_element",
          value: jt
        },
        onClick: tt => {
          Qt && Pt(tt.currentTarget), Vt(jt)
        },
        children: (0, lt.jsx)(st.d, {
          name: "rotate-left"
        })
      })
    }

    function xt(tt) {
      let {
        id: jt,
        actionButtons: bt,
        keyNames: qt,
        className: Kt,
        keepPlace: Wt,
        locked: Dt,
        lockable: Qt,
        onLocked: Jt
      } = tt;
      const {
        t: Vt
      } = (0, dt.J)();
      return Qt || Dt ? (0, lt.jsx)(Ct.P, {
        className: Kt,
        ariaLabel: Vt(Dt ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
          name: (0, mt.x)(jt, bt, Vt, qt)
        }),
        pressed: Dt,
        active: Dt,
        analyticsClick: {
          id: "hud_layout.edit",
          value: `${Dt?"unlock":"lock"}:${jt}`
        },
        onClick: () => {
          Jt(jt, !Dt)
        },
        children: (0, lt.jsx)(st.d, {
          name: Dt ? "lock" : "lock-open"
        })
      }) : (0, lt.jsx)(et, {
        className: Kt,
        keepPlace: Wt
      })
    }

    function ht(tt) {
      let {
        className: jt,
        open: bt,
        name: qt,
        onToggle: Kt
      } = tt;
      const {
        t: Wt
      } = (0, dt.J)();
      return (0, lt.jsx)(Ct.P, {
        className: jt,
        ariaLabel: Wt(bt ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
          name: qt
        }),
        pressed: bt,
        analyticsClick: {
          id: "hud_layout.children",
          value: bt ? "close" : "open"
        },
        onClick: () => {
          Kt(!bt)
        },
        children: (0, lt.jsx)(st.d, {
          name: bt ? "angle-up" : "angle-down"
        })
      })
    }

    function Zt(tt, jt) {
      var bt;
      tt.contains(document.activeElement) && jt.focus({
        preventScroll: !0
      }), null === (bt = (0, ct.g)()) || void 0 === bt || bt.handOverPadFocus(tt, jt)
    }

    function Pt(tt) {
      const jt = tt.closest("[data-hud-row]"),
        bt = null === jt || void 0 === jt ? void 0 : jt.querySelector(".HudElementRowName");
      return !(!jt || !bt) && (Zt(jt, bt), !0)
    }
    const ut = "button:not(:disabled), [role=button]:not([aria-disabled='true'])";

    function gt(tt, jt) {
      return "joystick" === tt && !jt
    }

    function Xt() {
      const {
        t: tt
      } = (0, dt.J)();
      return (0, lt.jsx)(Ct.P, {
        className: "HudFixJoystickButton",
        analyticsClick: {
          id: "hud_layout.fix_joystick"
        },
        onClick: tt => {
          const jt = tt.currentTarget;
          if (!Pt(jt)) {
            const tt = function(tt) {
              var jt, bt;
              const dt = [tt.previousElementSibling, tt.nextElementSibling].find((tt => tt instanceof HTMLElement && tt.matches(ut)));
              return null !== (jt = null !== dt && void 0 !== dt ? dt : null === (bt = tt.closest(".HudLayoutSidePanel, .HudFullScreenToolbar")) || void 0 === bt ? void 0 : bt.querySelector(`:is(${ut}):not(.HudFixJoystickButton)`)) && void 0 !== jt ? jt : null
            }(jt);
            tt && Zt(jt, tt)
          }
          Jt.e.setClientEscMenuOptions({
            joystickMode: "fixed_shown"
          })
        },
        children: tt("hudLayout:fixJoystick")
      })
    }
    var Et = bt(64),
      Ft = bt(1308),
      yt = bt(4334),
      Lt = bt(3886),
      kt = bt(10064),
      ft = bt(10069),
      wt = bt(3495),
      At = bt(3518),
      tj = bt(4381),
      jj = bt(348),
      bj = bt(10077);
    const dj = tt => ({
      [mt.g]: tt
    });

    function qj(tt) {
      let {
        id: jt,
        slot: bt,
        icon: dt,
        label: Kt,
        hidden: Wt,
        className: Dt,
        face: Ct
      } = tt;
      const Jt = (0, qt.useRef)(null);
      return (0, qt.useLayoutEffect)((() => {
        Ct && Jt.current && (0, bj.p)(Jt.current, Ct)
      }), [Ct]), (0, lt.jsxs)("div", {
        className: Qt()("TouchKeyHit", `TouchSlot${bt}`, Dt, {
          HudPreviewGhost: Wt.has(jt)
        }),
        ...dj(jt),
        children: [Ct && (0, lt.jsx)("div", {
          ref: Jt,
          className: Qt()("TouchKey", {
            Labelled: Ct.classList.contains("Labelled")
          })
        }), !Ct && (0, lt.jsxs)("div", {
          className: Qt()("TouchKey", {
            Labelled: void 0 !== Kt
          }),
          children: [dt && (0, lt.jsx)(st.d, {
            name: dt
          }), void 0 !== Kt && (0, lt.jsx)("span", {
            className: "TouchKeyLabel",
            children: Kt
          })]
        })]
      })
    }

    function Kj(tt) {
      let {
        item: jt,
        selected: bt
      } = tt;
      const dt = (0, qt.useRef)(null);
      return (0, qt.useLayoutEffect)((() => {
        dt.current && (0, bj.p)(dt.current, jt)
      }), [jt]), (0, lt.jsx)("div", {
        ref: dt,
        className: Qt()("InvenItem", {
          Selected: bt
        })
      })
    }
    const Wj = {
        emotes: "face-smile",
        perspective: "video",
        scoreboard: "list",
        tasks: "bars",
        cosmetics: "shirt",
        invite: "user-plus",
        settings: "gear"
      },
      Dj = tt => void 0 === tt ? {} : {
        style: {
          "--parked": tt
        }
      };

    function aj(tt) {
      let {
        id: jt,
        hidden: bt,
        parked: dt,
        unslotted: qt = !1
      } = tt;
      return (0, lt.jsx)("div", {
        className: Qt()("TopRightIcon", At.m[jt], {
          HudPreviewGhost: bt.has(jt),
          [wt.b]: void 0 !== dt,
          [wt.c]: qt
        }),
        ...Dj(dt),
        children: (0, lt.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          ...dj(jt),
          children: (0, lt.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, lt.jsx)(st.d, {
              name: Wj[jt]
            })
          })
        })
      })
    }

    function Qj(tt) {
      let {
        portraitPhone: jt,
        icons: bt,
        pinnedIcons: dt,
        hidden: Kt,
        moved: Wt,
        trayState: Dt
      } = tt;
      const Ct = jt ? (0, wt.v)(bt) : [],
        Jt = bt.filter((tt => "settings" === tt)),
        Vt = bt.filter((tt => "settings" !== tt && !Ct.includes(tt))).reverse(),
        pt = Ct.length > 0 && "gone" === Dt,
        It = [...Jt, ...pt ? ["tray"] : [], ...Vt].filter((tt => "tray" === tt || Kt.has(tt) && !Wt.has(tt))),
        Tt = tt => {
          const jt = It.indexOf(tt);
          return jt < 0 ? void 0 : jt
        },
        nt = (tt, jt) => (0, lt.jsx)(aj, {
          id: tt,
          hidden: Kt,
          parked: jt ? Tt(tt) : void 0,
          unslotted: jt && Kt.has(tt) && Wt.has(tt)
        }, tt);
      return (0, lt.jsxs)("div", {
        className: Qt()("TopRightIcons TouchInGame", {
          Column: jt
        }),
        children: [Jt.map((tt => nt(tt, !0))), Ct.length > 0 && (0, lt.jsxs)("div", {
          className: Qt()("TopRightIcon TopRightTrayToggle Open", {
            [wt.b]: pt
          }),
          ...Dj(Tt("tray")),
          children: [(0, lt.jsx)("div", {
            className: Qt()("UiItemIcon SmallTextBold", {
              HudPreviewGhost: "filled" !== Dt
            }),
            children: (0, lt.jsx)("div", {
              className: "ScaleOnHover",
              children: (0, lt.jsx)(st.d, {
                name: "ellipsis"
              })
            })
          }), (0, lt.jsx)("div", {
            className: "TopRightTray",
            children: Ct.map((tt => nt(tt, !1)))
          })]
        }), Vt.map((tt => (0, lt.jsxs)(qt.Fragment, {
          children: ["perspective" === tt && null !== dt.rightOfCamera && (0, lt.jsx)(Cj, {
            icon: dt.rightOfCamera
          }), nt(tt, !0)]
        }, tt))), null !== dt.leftEnd && (0, lt.jsx)(Cj, {
          icon: dt.leftEnd
        })]
      })
    }

    function Cj(tt) {
      let {
        icon: jt
      } = tt;
      return (0, lt.jsx)("div", {
        className: "TopRightIcon",
        children: (0, lt.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          children: (0, lt.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, lt.jsx)(st.d, {
              name: jt
            })
          })
        })
      })
    }

    function Jj(tt) {
      let {
        next: jt,
        hidden: bt
      } = tt;
      return (0, lt.jsx)("div", {
        className: Qt()("HotBarArrow", jt ? "Next" : "Previous", {
          HudPreviewGhost: bt
        }),
        ...dj("arrows"),
        children: (0, lt.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          children: (0, lt.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, lt.jsx)(st.d, {
              name: jt ? "caret-right" : "caret-left"
            })
          })
        })
      })
    }

    function Vj() {
      return (0, lt.jsx)("div", {
        className: "SocialBarContainer",
        children: (0, lt.jsx)("div", {
          className: "SocialBarOuter",
          children: (0, lt.jsx)("div", {
            className: "SocialBar",
            children: (0, lt.jsx)("div", {
              className: "CondensedSocialBarInner",
              children: (0, lt.jsx)("div", {
                className: "CondensedSectionsContainer",
                children: (0, lt.jsxs)("div", {
                  className: "CondensedSections",
                  children: [(0, lt.jsxs)("div", {
                    className: "CondensedSection CondensedSectionFriendRequests",
                    children: [(0, lt.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, lt.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, lt.jsx)(st.d, {
                        name: "user-clock"
                      })
                    })]
                  }), (0, lt.jsx)("div", {
                    className: "SocialBarDividerContainer",
                    children: (0, lt.jsx)("div", {
                      className: "SocialBarDivider"
                    })
                  }), (0, lt.jsxs)("div", {
                    className: "CondensedSection CondensedSectionOnlineFriends",
                    children: [(0, lt.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, lt.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, lt.jsx)(st.d, {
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
    const pj = [{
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

    function Ij(tt) {
      let {
        ghost: jt
      } = tt;
      const {
        t: bt
      } = (0, dt.J)();
      return (0, lt.jsx)("div", {
        className: Qt()("EffectInfosWrapper", {
          HudPreviewGhost: jt
        }),
        ...dj("effects"),
        children: pj.map((tt => {
          let {
            icon: jt,
            labelKey: dt,
            level: qt,
            leftMs: Kt
          } = tt;
          return (0, lt.jsxs)("div", {
            className: "EffectInfo",
            children: [(0, lt.jsx)("span", {
              className: "EffectInfoIcon HudPreviewEffectIcon",
              children: (0, lt.jsx)(st.d, {
                name: jt
              })
            }), (0, lt.jsxs)("div", {
              className: Qt()("EffectInfoRightSide", {
                Untimed: null === Kt
              }),
              children: [(0, lt.jsxs)("div", {
                className: "EffectInfoNameWrapper",
                children: [(0, lt.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: bt(dt)
                }), qt > 1 && (0, lt.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: (0, jj.S)(qt)
                })]
              }), null !== Kt && (0, lt.jsx)("div", {
                className: "EffectInfoDuration SmallTextLight",
                children: (0, jj.fb)(Kt)
              })]
            })]
          }, dt)
        }))
      })
    }
    const Tj = {
        J: "JumpKey",
        C: "CrouchKey"
      },
      nj = {
        P: {
          icon: "crosshairs",
          labelKey: "touchKeys:scope"
        },
        X: {
          icon: "feather-pointed",
          labelKey: "touchKeys:fly"
        }
      },
      oj = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      rj = {
        0: "swords",
        1: "hammer",
        2: "cube",
        3: "cubes",
        5: "cookie"
      };

    function ij(tt) {
      let {
        presence: jt,
        portraitPhone: bt,
        hidden: qt,
        actionButtons: Kt,
        joystickFixed: Wt,
        keysAbove: Dt,
        auraBar: Ct,
        trayState: Jt,
        moved: pt
      } = tt;
      const {
        t: It
      } = (0, dt.J)(), {
        faces: Tt,
        items: nt
      } = jt, ot = tt => ({
        HudPreviewGhost: (0, mt.K)(tt).some((tt => qt.has(tt)))
      });
      return (0, lt.jsxs)("div", {
        className: "InGameUi HudPreviewInGameUi",
        children: [(0, lt.jsx)("div", {
          className: "InGameHeaderContainer Touchscreen",
          children: (0, lt.jsxs)("div", {
            className: "InGameHeader",
            children: [(0, lt.jsx)("div", {
              className: "InGameHeaderLogo",
              children: "bloxd.io"
            }), (0, lt.jsx)("div", {
              className: "InGameHeaderSpacer"
            }), (0, lt.jsx)("div", {
              className: "InGameHeaderGameName",
              children: It("hudLayout:previewGameName")
            })]
          })
        }), (0, lt.jsx)("div", {
          className: "TopLeftElements",
          children: (0, lt.jsx)("div", {
            className: "InGameHeaderAndChat",
            children: (0, lt.jsxs)("div", {
              className: "Chat",
              children: [(0, lt.jsx)("div", {
                className: "ChatMessages HideScrollbar",
                children: [It("hudLayout:previewChatLine"), It("hudLayout:previewChatJoined", {
                  name: "Arthur"
                }), It("hudLayout:previewChatJoined", {
                  name: "Alex"
                })].map((tt => (0, lt.jsx)("div", {
                  className: "MessageWrapper",
                  children: (0, lt.jsx)("div", {
                    className: "TextFromServer",
                    children: (0, lt.jsx)("div", {
                      className: "IndividualText",
                      children: tt
                    })
                  })
                }, tt)))
              }), (0, lt.jsxs)("div", {
                className: "ChatIcons",
                children: [(0, lt.jsx)("button", {
                  type: "button",
                  tabIndex: -1,
                  className: Qt()("ChatIconWrapper SmallTextLight", ot("chat")),
                  ...dj("chat"),
                  children: (0, lt.jsx)(st.d, {
                    name: "comment-dots",
                    className: "ChatIcon"
                  })
                }), (0, lt.jsx)("div", {
                  className: "QuickChat",
                  children: (0, lt.jsx)("button", {
                    type: "button",
                    tabIndex: -1,
                    className: Qt()("QuickChatIconWrapper SmallTextLight", ot("quickChat")),
                    ...dj("quickChat"),
                    children: (0, lt.jsx)(st.d, {
                      name: "comment-smile",
                      className: "QuickChatIcon"
                    })
                  })
                })]
              })]
            })
          })
        }), (0, lt.jsx)("div", {
          className: "RightElements RightElementsTouchscreen",
          children: (0, lt.jsxs)("div", {
            className: "TopRightElements",
            children: [(0, lt.jsx)("div", {
              className: "TopRightElementsLeft",
              children: (0, lt.jsx)("div", {
                className: "TopRightIconsContainer",
                ...dj("menu"),
                children: (0, lt.jsx)(Qj, {
                  portraitPhone: bt,
                  icons: jt.rowIcons,
                  pinnedIcons: jt.pinnedIcons,
                  hidden: qt,
                  trayState: Jt,
                  moved: pt
                })
              })
            }), Vt.featureFlags.useSocialFeatures && (0, lt.jsx)("div", {
              className: "TopRightElementsRight",
              children: (0, lt.jsx)(Vj, {})
            })]
          })
        }), (0, lt.jsx)("div", {
          className: "HudPreviewCrosshair"
        }), (0, lt.jsx)("div", {
          className: "TouchInteractHit HudPreviewInteract",
          children: (0, lt.jsxs)("div", {
            className: "TouchInteractKey",
            ...dj("interact"),
            children: [(0, lt.jsx)("div", {
              className: "TouchInteractIcon",
              children: (0, lt.jsx)(st.d, {
                name: "hand-back-point-up"
              })
            }), (0, lt.jsx)("div", {
              children: It("hudLayout:previewInteract")
            })]
          })
        }), (0, lt.jsx)("div", {
          className: "BottomCentre",
          children: (0, lt.jsxs)("div", {
            className: "BottomElements",
            children: [(0, lt.jsx)("div", {
              className: "BottomLeftElements Touch",
              children: (0, lt.jsx)(Ij, {
                ghost: qt.has("effects")
              })
            }), (0, lt.jsxs)("div", {
              className: "BottomMiddleElements",
              children: [(0, lt.jsx)("div", {
                className: "BottomScreenStatBarList",
                ...dj("hotbar"),
                children: (0, lt.jsx)("div", {
                  className: "BottomScreenStatBarWrapper",
                  children: (0, lt.jsxs)("div", {
                    className: "BottomScreenStatBarBackground",
                    children: [(0, lt.jsx)("div", {
                      className: "BottomScreenStatBar HealthBar",
                      style: {
                        transform: "scaleX(0.8)",
                        transformOrigin: "left center"
                      }
                    }), (0, lt.jsxs)("div", {
                      className: "BottomScreenStatBarText SmallTextBold",
                      children: [(0, lt.jsx)(st.d, {
                        name: "heart"
                      }), " 80/100"]
                    })]
                  })
                })
              }), Ct && (0, lt.jsxs)("div", {
                className: "AuraBarWrapper",
                children: [(0, lt.jsxs)("div", {
                  className: "AuraBarLabel SmallTextBold",
                  children: [(0, lt.jsx)("img", {
                    className: "AuraBarLabelImage",
                    src: (0, tj.f)("glint"),
                    alt: ""
                  }), (0, lt.jsx)("div", {
                    className: "AuraBarLabelText",
                    children: "0"
                  })]
                }), (0, lt.jsx)("div", {
                  className: "AuraBar",
                  children: (0, lt.jsx)("div", {
                    className: "AuraBarBackground",
                    style: {
                      width: "40%"
                    }
                  })
                })]
              }), (0, lt.jsx)("div", {
                className: "HotBarRow",
                children: (0, lt.jsx)("div", {
                  className: Qt()("HotBarContainer Touch", {
                    KeysAbove: Dt
                  }),
                  children: (0, lt.jsxs)("div", {
                    className: "HotBar",
                    ...dj("hotbar"),
                    children: [(0, lt.jsxs)("div", {
                      className: Qt()("TouchInventoryKeys", {
                        NoAuraBar: !Ct
                      }),
                      children: [(0, lt.jsx)("div", {
                        className: Qt()("TouchInventoryKey ShopKey", ot("shop"), {
                          Hidden: !jt.shop
                        }),
                        ...dj("shop"),
                        children: (0, lt.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, lt.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, lt.jsx)(st.d, {
                              name: "cart-shopping"
                            })
                          })
                        })
                      }), (0, lt.jsx)("div", {
                        className: Qt()("TouchInventoryKey BagKey", ot("bag"), {
                          Hidden: !jt.bag
                        }),
                        ...dj("bag"),
                        children: (0, lt.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, lt.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, lt.jsx)(st.d, {
                              name: "backpack"
                            })
                          })
                        })
                      })]
                    }), (0, lt.jsx)(Jj, {
                      next: !1,
                      hidden: qt.has("arrows")
                    }), (0, lt.jsxs)("div", {
                      className: "HotBarGameItemsContainer",
                      children: [null !== nt && nt.map(((tt, jt) => (0, lt.jsx)(Kj, {
                        item: tt,
                        selected: tt.classList.contains("Selected")
                      }, jt))), null === nt && oj.map((tt => {
                        const jt = rj[tt];
                        return (0, lt.jsx)("div", {
                          className: Qt()("InvenItem", {
                            Selected: 0 === tt
                          }),
                          children: jt && (0, lt.jsx)("div", {
                            className: "HudPreviewItem",
                            children: (0, lt.jsx)(st.d, {
                              name: jt
                            })
                          })
                        }, tt)
                      }))]
                    }), (0, lt.jsx)(Jj, {
                      next: !0,
                      hidden: qt.has("arrows")
                    })]
                  })
                })
              })]
            }), (0, lt.jsx)("div", {
              className: "BottomRightElements",
              children: (0, lt.jsxs)("div", {
                className: "TouchComponentsButtons",
                children: [null !== Tt && bj.i.map((tt => {
                  const jt = Tt[tt];
                  return jt && (0, lt.jsx)(qj, {
                    id: bj.h[tt],
                    slot: tt,
                    face: jt,
                    className: Tj[tt],
                    hidden: qt
                  }, tt)
                })), (0, bj.t)(jt, Kt).map((tt => (0, lt.jsx)(qj, {
                  id: bj.h[tt],
                  slot: tt,
                  icon: nj[tt].icon,
                  label: It(nj[tt].labelKey),
                  className: "HudPreviewContextSlot",
                  hidden: qt
                }, tt))), null === Tt && (0, lt.jsxs)(lt.Fragment, {
                  children: [(0, lt.jsx)(qj, {
                    id: "jump",
                    slot: "J",
                    icon: "arrow-up-from-line",
                    className: "JumpKey",
                    hidden: qt
                  }), (0, lt.jsx)(qj, {
                    id: "crouch",
                    slot: "C",
                    icon: "arrow-down-to-line",
                    className: "CrouchKey",
                    hidden: qt
                  }), Kt && (0, lt.jsxs)(lt.Fragment, {
                    children: [(0, lt.jsx)(qj, {
                      id: "attack",
                      slot: "A",
                      icon: "swords",
                      hidden: qt
                    }), (0, lt.jsx)(qj, {
                      id: "use",
                      slot: "U",
                      icon: "hand-back-point-up",
                      hidden: qt
                    })]
                  }), (0, bj.m)(Kt).map((tt => (0, lt.jsx)(qj, {
                    id: bj.h[tt],
                    slot: tt,
                    icon: nj[tt].icon,
                    label: It(nj[tt].labelKey),
                    hidden: qt
                  }, tt))), (0, lt.jsx)(qj, {
                    id: "game",
                    slot: "G",
                    icon: "bolt",
                    hidden: qt
                  }), (0, lt.jsx)(qj, {
                    id: "zoom",
                    slot: "Z",
                    icon: "magnifying-glass-plus",
                    hidden: qt
                  }), (0, lt.jsx)(qj, {
                    id: "drop",
                    slot: "D",
                    icon: "hand-holding-box",
                    hidden: qt
                  })]
                })]
              })
            })]
          })
        }), (0, lt.jsxs)("div", {
          className: "TouchMovementWrapper",
          children: [(0, lt.jsx)("div", {
            className: "JoystickZone HudPreviewJoystickZone",
            children: (0, lt.jsxs)("div", {
              className: Qt()("Joystick Resting HudPreviewJoystick", {
                Floating: !Wt
              }),
              ...dj("joystick"),
              children: [(0, lt.jsx)("div", {
                className: "JoystickBase"
              }), (0, lt.jsx)("div", {
                className: "JoystickKnob"
              })]
            })
          }), jt.sprint && (0, lt.jsx)("div", {
            className: Qt()("TouchSprintHit", ot("sprint"), {
              AtHome: !Wt
            }),
            ...dj("sprint"),
            children: (0, lt.jsx)("div", {
              className: "TouchKey TouchSprintKey Lit",
              children: (0, lt.jsx)(st.d, {
                name: "person-running"
              })
            })
          })]
        })]
      })
    }

    function Rj() {
      const [tt, jt] = (0, qt.useState)({}), bt = (0, qt.useCallback)((tt => {
        jt((jt => [...new Set([...Object.keys(jt), ...Object.keys(tt)])].every((bt => jt[bt] === tt[bt])) ? jt : tt))
      }), []);
      return [tt, bt]
    }
    const zj = .05;

    function lj(tt) {
      var jt;
      let {
        selected: bt,
        layout: qt,
        actionButtons: Kt,
        keyNames: Wt,
        overlaps: Dt,
        scaleCaps: Jt,
        joystickFixed: Vt,
        onScale: pt,
        onHidden: It,
        onReset: Tt,
        locked: nt,
        lockable: ot,
        onLocked: rt,
        extra: it
      } = tt;
      const {
        t: Rt
      } = (0, dt.J)(), zt = bt ? mt.j[bt] : null, Bt = null !== bt && nt.has(bt), Yt = bt ? (0, vt.E)(qt.hudElements, bt)[2] : 1, Nt = null !== (jt = bt && Jt[bt]) && void 0 !== jt ? jt : vt.f, Ot = tt => {
        bt && pt(bt, Math.min(Nt, Math.round(100 * (Yt + .1 * tt)) / 100))
      };
      return (0, lt.jsxs)(lt.Fragment, {
        children: [(0, lt.jsxs)("div", {
          className: Qt()("HudQuickName SmallTextBold", {
            Overlap: Dt.length > 0
          }),
          children: [Dt.length > 0 && (0, lt.jsx)(st.d, {
            name: "triangle-exclamation"
          }), zt ? (0, mt.x)(zt.id, Kt, Rt, Wt) : Rt("hudLayout:fullScreenHint"), Dt.length > 0 && (0, lt.jsx)("span", {
            className: "HudQuickOverlap",
            children: Rt("hudLayout:overlapsShort", {
              names: (0, mt.v)(Dt, Kt, Rt, Wt)
            })
          })]
        }), (null === zt || void 0 === zt ? void 0 : zt.scale) && (0, lt.jsxs)("div", {
          className: "HudQuickSize",
          children: [(0, lt.jsx)(Ct.P, {
            disabled: Bt || Yt <= vt.g,
            ariaLabel: Rt("hudLayout:smaller"),
            onClick: () => {
              Ot(-1)
            },
            children: (0, lt.jsx)(st.d, {
              name: "minus"
            })
          }), (0, lt.jsx)("span", {
            className: "HudQuickSizeValue",
            children: `${Math.round(100*Yt)}%`
          }), (0, lt.jsx)(Ct.P, {
            disabled: Bt || Yt >= Nt,
            ariaLabel: Rt("hudLayout:larger"),
            onClick: () => {
              Ot(1)
            },
            children: (0, lt.jsx)(st.d, {
              name: "plus"
            })
          })]
        }), (zt || it) && (0, lt.jsxs)("div", {
          className: "HudQuickActions",
          children: [zt && (0, lt.jsxs)(lt.Fragment, {
            children: [(0, lt.jsx)(xt, {
              id: zt.id,
              actionButtons: Kt,
              keyNames: Wt,
              locked: Bt,
              lockable: ot(zt.id),
              onLocked: rt
            }), (0, lt.jsx)(Ut, {
              id: zt.id,
              elements: qt.hudElements,
              actionButtons: Kt,
              keyNames: Wt,
              onHidden: It
            }), (0, lt.jsx)(Gt, {
              id: zt.id,
              elements: qt.hudElements,
              actionButtons: Kt,
              keyNames: Wt,
              locked: Bt,
              onReset: Tt
            }), gt(zt.id, Vt) && (0, lt.jsx)(Xt, {})]
          }), it]
        })]
      })
    }
    var Bj = bt(1122),
      Yj = bt(5163);
    const Nj = "HudPreviewDoc",
      vj = {
        hotbar: "TouchHotbar",
        keysAbove: "TouchHotbarKeysAbove",
        hasShop: "TouchHotbarHasShop",
        hasBag: "TouchHotbarHasBag"
      },
      Oj = new Set([Nj, ...Object.values(vj)]),
      Sj = new Set(vt.x.map(At.F)),
      Mj = new Set(At.h),
      Hj = 'style, link[rel="stylesheet"]';

    function cj(tt, jt, bt, dt) {
      const qt = new Map,
        Kt = new Set,
        Wt = new URL(tt.baseURI).origin,
        Dt = jt => {
          var bt;
          if ("LINK" !== jt.nodeName) return !0;
          const dt = null === (bt = jt.getAttribute("href")) || void 0 === bt ? void 0 : bt.trim();
          if (!dt) return !1;
          try {
            return new URL(dt, tt.baseURI).origin === Wt
          } catch {
            return !1
          }
        };
      let Qt = null;
      const Ct = () => {
          Qt !== (0 === Kt.size) && (Qt = 0 === Kt.size, null === dt || void 0 === dt || dt(Qt))
        },
        Jt = tt => {
          const jt = tt.cloneNode(!0);
          if ("LINK" === jt.tagName) {
            Kt.add(jt);
            const tt = () => {
              Kt.delete(jt), Ct()
            };
            jt.addEventListener("load", tt), jt.addEventListener("error", tt), bt && jt.addEventListener("load", bt)
          }
          return jt
        },
        Vt = () => {
          const dt = function(tt) {
              const jt = [...tt.body.children].filter((tt => tt.matches(Hj)));
              return [...tt.head.querySelectorAll(Hj), ...jt]
            }(tt).filter(Dt),
            Wt = new Set(dt);
          for (const [tt, jt] of qt) Wt.has(tt) || (jt.remove(), qt.delete(tt), Kt.delete(jt));
          let Qt = null;
          for (let tt = dt.length - 1; tt >= 0; tt--) {
            const Kt = dt[tt];
            let Wt = qt.get(Kt);
            Wt ? "STYLE" === Kt.tagName && Wt.textContent !== Kt.textContent && (Wt.textContent = Kt.textContent, null === bt || void 0 === bt || bt()) : (Wt = Jt(Kt), qt.set(Kt, Wt), jt.head.insertBefore(Wt, Qt)), Qt = Wt
          }
          Ct()
        };
      Vt();
      const pt = new MutationObserver(Vt);
      return pt.observe(tt.head, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), pt.observe(tt.body, {
        childList: !0
      }), () => {
        pt.disconnect()
      }
    }

    function sj(tt, jt, bt) {
      let {
        keysAbove: dt
      } = bt;
      const qt = [...tt.documentElement.classList].filter((tt => !Oj.has(tt) && !Mj.has(tt))),
        Kt = [...jt.documentElement.classList].filter((tt => Mj.has(tt))),
        Wt = [Nj, vj.hotbar, vj.hasShop, vj.hasBag];
      dt && Wt.push(vj.keysAbove), jt.documentElement.className = [...qt, ...Wt, ...Kt].join(" ")
    }
    const mj = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"];

    function ej(tt, jt, bt, dt, qt) {
      const Kt = (0, vt.A)(bt, dt, "joystick"),
        Wt = (0, At.I)((0, At.U)(bt, dt, qt), dt),
        Dt = Wt.classes.filter((tt => !Sj.has(tt))),
        Qt = jt.documentElement,
        Ct = bt.hudLayouts[dt].hudSafe,
        Jt = (0, At.L)(Ct, window.innerWidth, window.innerHeight, Uj(), Ct ? (0, At.X)(jt) : 0);
      (0, At.Z)({
        ...Wt,
        classes: Dt
      }, {
        vars: Qt,
        safe: Qt,
        classes: Qt
      }), Qt.style.setProperty("--preview-joystick-shift-left", `${Jt[3]}px`), Qt.style.setProperty("--preview-joystick-shift-bottom", `${Jt[2]}px`), Qt.style.setProperty("--preview-joystick-scale", String(Kt[2])), (0, Yj.c)(Qt, jt, bt, dt);
      for (const Vt of mj) Qt.style.setProperty(Vt, tt.documentElement.style.getPropertyValue(Vt) || "0px")
    }

    function Uj() {
      return (0, At.R)(Jt.e.get("notchSize"), window.innerWidth, window.innerHeight)
    }

    function Gj(tt) {
      return (0, At.y)(Uj(), (0, At.X)(tt))
    }

    function xj(tt, jt, bt) {
      const dt = tt.documentElement.style,
        qt = (0, At.N)(jt),
        Kt = dt.getPropertyValue(qt);
      try {
        return bt((tt => {
          dt.setProperty(qt, String(tt))
        }))
      } finally {
        "" === Kt ? dt.removeProperty(qt) : dt.setProperty(qt, Kt)
      }
    }

    function hj(tt, jt) {
      const [bt, dt] = xj(tt, "hotbar", (jt => {
        const bt = bt => {
          var dt, qt;
          return jt(bt), null !== (dt = null === (qt = tt.querySelector(".HotBarGameItemsContainer")) || void 0 === qt ? void 0 : qt.getBoundingClientRect().width) && void 0 !== dt ? dt : 0
        };
        return [bt(1), bt(vt.f)]
      }));
      return bt <= 0 ? vt.f : Math.min(vt.f, Math.max(1, Math.floor(dt / bt / jt + 1e-6) * jt))
    }
    const Zj = 3,
      Pj = .5,
      uj = tt => tt.right - tt.left;
    const gj = (tt, jt) => Math.abs((0, kt.e)(tt).x - (0, kt.e)(jt).x) + Math.abs((0, kt.e)(tt).y - (0, kt.e)(jt).y) + Math.abs(uj(tt) - uj(jt));

    function Xj(tt, jt, bt, dt, qt) {
      let {
        canKeep: Kt = () => !0,
        passes: Wt = Zj,
        before: Dt
      } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
      const Qt = jt.hudLayouts[bt].hudLocked.filter(Kt);
      if (0 === Qt.length) return jt;
      const Ct = [...mt.d].filter((dt => !Qt.includes(dt) && (0, vt.A)(tt, bt, dt).join() === (0, vt.A)(jt, bt, dt).join())),
        Jt = tt => {
          const jt = (0, kt.O)(Ct.flatMap((jt => tt[jt] ? [tt[jt]] : [])));
          return {
            ...tt,
            cluster: null !== jt && void 0 !== jt ? jt : void 0
          }
        };
      let Vt = null;
      const pt = tt => {
          Vt = tt;
          const jt = qt(tt);
          return jt && {
            ...jt,
            boxes: Jt(jt.boxes)
          }
        },
        It = Dt ? {
          ...Dt,
          boxes: Jt(Dt.boxes)
        } : pt(tt),
        Tt = It && pt(jt);
      if (!It || !Tt) return jt;
      const nt = It.boxes;
      let ot = Tt.boxes;
      const rt = It.keysAbove !== Tt.keysAbove,
        it = rt || Boolean(It.shopAlone) !== Boolean(Tt.shopAlone),
        Rt = new Set(Qt.filter((tt => !(0, mt.B)(tt) || !("bag" === tt ? rt : it))));
      let zt = jt;
      for (let Yt = 0; Yt < Wt && Rt.size > 0; Yt++) {
        var lt, Bt;
        const tt = new Map;
        for (const jt of Rt) {
          const qt = nt[jt],
            Kt = ot[jt],
            Wt = qt && Kt ? Ej(jt, (0, vt.A)(zt, bt, jt), qt, Kt, dt) : null;
          Wt ? tt.set(jt, Wt) : Rt.delete(jt)
        }
        if (0 === tt.size) break;
        let qt = zt;
        for (const [jt, dt] of tt) qt = (0, vt.ub)(qt, bt, jt, dt);
        const Kt = null === (lt = pt(qt)) || void 0 === lt ? void 0 : lt.boxes;
        if (!Kt) return jt;
        let Wt = zt;
        for (const [jt, dt] of tt) {
          const tt = Kt[jt];
          tt && gj(nt[jt], tt) < gj(nt[jt], ot[jt]) - Pj ? Wt = (0, vt.ub)(Wt, bt, jt, dt) : Rt.delete(jt)
        }
        if (Wt === zt) break;
        const Dt = [...tt.keys()].every((tt => Rt.has(tt)));
        zt = Dt ? qt : Wt;
        const Qt = Dt ? Kt : null === (Bt = pt(zt)) || void 0 === Bt ? void 0 : Bt.boxes;
        if (!Qt) return jt;
        ot = Qt
      }
      return Vt !== zt && qt(zt), zt
    }

    function Ej(tt, jt, bt, dt, qt) {
      let [Kt, Wt, Dt] = jt;
      const Qt = vt.v[tt],
        Ct = {};
      Qt.scale && uj(dt) > 0 && Math.abs(uj(bt) - uj(dt)) > Pj && (Ct.scale = Math.max(vt.g, Math.min(vt.f, Dt * uj(bt) / uj(dt))));
      const Jt = (0, kt.e)(bt).x - (0, kt.e)(dt).x,
        Vt = (0, kt.e)(bt).y - (0, kt.e)(dt).y;
      return Qt.move && (Math.abs(Jt) > Pj || Math.abs(Vt) > Pj) && (Ct.dx = Kt + Jt / qt.width, Ct.dy = Wt + Vt / qt.height), void 0 === Ct.scale && void 0 === Ct.dx ? null : Ct
    }
    let Fj = 0;

    function yj() {
      return Fj > 0
    }
    const Lj = tt => 0 === tt.dx && 0 === tt.dy,
      kj = .001,
      fj = tt => Math.abs(tt.dx) >= 5e-4 || Math.abs(tt.dy) >= 5e-4 ? tt : {
        dx: tt.dx,
        dy: tt.dy < 0 ? -.001 : kj
      };

    function wj(tt) {
      let {
        preview: jt,
        stageRef: bt,
        ringRef: dt,
        centreLineRef: Kt,
        snapCentre: Wt,
        ready: Dt,
        measure: Qt,
        k: Ct,
        viewport: Jt,
        boxes: Vt,
        pieces: pt,
        selected: It,
        insets: Tt,
        layout: nt,
        canMove: ot,
        onSelect: rt,
        onMove: it
      } = tt;
      const Rt = (0, qt.useRef)(null),
        zt = (0, qt.useCallback)((() => null !== Rt.current), []),
        lt = (tt, jt) => {
          if (!jt) return null;
          const bt = (0, kt.e)(tt.origin),
            dt = (0, kt.e)(jt),
            qt = (tt.to.dx - tt.from.dx) * Jt.width,
            Kt = (tt.to.dy - tt.from.dy) * Jt.height,
            Wt = jt.right - jt.left,
            Dt = jt.bottom - jt.top;
          return {
            skew: {
              x: dt.x - bt.x - qt,
              y: dt.y - bt.y - Kt
            },
            box: {
              left: bt.x - Wt / 2,
              top: bt.y - Dt / 2,
              right: bt.x + Wt / 2,
              bottom: bt.y + Dt / 2
            }
          }
        },
        Bt = (tt, bt) => {
          var qt;
          const Wt = Rt.current;
          if (!Wt || Wt.pointerId !== tt.pointerId) return;
          Rt.current = null, null === (qt = Kt.current) || void 0 === qt || qt.classList.remove("Shown", "Snapped");
          const Dt = dt.current;
          if (Dt && null !== Wt.ringStyle && Dt.setAttribute("style", Wt.ringStyle), bt && Wt.moved) {
            const tt = Lj(Wt.to) ? null : Qt(Wt.id),
              jt = tt ? (0, kt.K)(tt, (0, kt.G)(Jt.width, Jt.height, Tt)) : {
                x: 0,
                y: 0
              },
              bt = {
                dx: Wt.to.dx + jt.x / Jt.width,
                dy: Wt.to.dy + jt.y / Jt.height
              },
              dt = Lj(Wt.to) ? bt : fj(bt);
            it(Wt.id, dt.dx, dt.dy)
          } else jt(Wt.id, null), bt && Wt.tapPick && rt(Wt.tapPick)
        };
      return {
        busy: zt,
        handlers: {
          onPointerDown: tt => {
            var jt;
            if (!Dt || Rt.current || !tt.target.closest(".HudPreviewHandle")) return;
            const dt = bt.current.getBoundingClientRect(),
              qt = {
                x: (tt.clientX - dt.left) / Ct,
                y: (tt.clientY - dt.top) / Ct
              },
              Kt = (0, kt.B)(qt, pt, 40 / Ct),
              Wt = null !== It ? mt.o.get(It) : void 0,
              Qt = void 0 !== Wt && null !== (0, kt.B)(qt, pt.filter((tt => {
                let {
                  id: jt
                } = tt;
                return Wt.has(jt)
              })), 40 / Ct),
              Jt = "menu" === It && void 0 !== Vt.menu && (0, kt.f)(Vt.menu, qt) && ("menu" === Kt || null !== Kt && (0, wt.n)(Kt, nt.hudElements[Kt])),
              Tt = Qt ? It : Jt ? "menu" : null,
              it = null !== Tt,
              zt = null !== Tt && void 0 !== Tt ? Tt : Kt;
            if (!zt) return;
            if (function(tt) {
                Fj++;
                const jt = bt => {
                  bt.pointerId === tt && (Fj = Math.max(0, Fj - 1), window.removeEventListener("pointerup", jt, !0), window.removeEventListener("pointercancel", jt, !0))
                };
                window.addEventListener("pointerup", jt, !0), window.addEventListener("pointercancel", jt, !0)
              }(tt.pointerId), !ot(zt)) return void rt(it && Kt ? Kt : zt);
            rt(zt);
            const [lt, Bt] = null !== (jt = nt.hudElements[zt]) && void 0 !== jt ? jt : [0, 0], Yt = {
              dx: lt,
              dy: Bt
            }, Nt = {
              skew: {
                x: 0,
                y: 0
              },
              box: Vt[zt]
            };
            Rt.current = {
              id: zt,
              pointerId: tt.pointerId,
              startX: tt.clientX,
              startY: tt.clientY,
              origin: Vt[zt],
              from: Yt,
              to: Yt,
              moved: !1,
              home: Lj(Yt) ? {
                centre: (0, kt.e)(Vt[zt]),
                anchor: Nt
              } : null,
              away: Lj(Yt) ? null : Nt,
              anchor: Nt,
              ringStyle: null,
              tapPick: it ? Kt : null
            }, tt.currentTarget.setPointerCapture(tt.pointerId)
          },
          onPointerMove: tt => {
            const bt = Rt.current;
            if (!bt || bt.pointerId !== tt.pointerId) return;
            const qt = tt.clientX - bt.startX,
              Dt = tt.clientY - bt.startY;
            if (!bt.moved && Math.hypot(qt, Dt) < 5) return;
            const Vt = !bt.moved;
            var pt, It;
            (bt.moved = !0, Vt) && (bt.ringStyle = null !== (pt = null === (It = dt.current) || void 0 === It ? void 0 : It.getAttribute("style")) && void 0 !== pt ? pt : null);
            const nt = (0, kt.G)(Jt.width, Jt.height, Tt);
            if (!bt.home) {
              var ot;
              bt.to = {
                dx: 0,
                dy: 0
              }, jt(bt.id, bt.to);
              const tt = Qt(bt.id),
                dt = null !== (ot = lt(bt, tt)) && void 0 !== ot ? ot : {
                  skew: {
                    x: 0,
                    y: 0
                  },
                  box: bt.origin
                },
                qt = (0, kt.e)(bt.origin);
              bt.home = {
                centre: tt ? (0, kt.e)(tt) : {
                  x: qt.x - bt.from.dx * Jt.width,
                  y: qt.y - bt.from.dy * Jt.height
                },
                anchor: dt
              }
            }
            const rt = bt.home;
            let it = !1;
            const zt = tt => {
                it = !1;
                let dt = (0, kt.r)(tt.box, qt / Ct, Dt / Ct, nt);
                const Kt = Jt.width / 2;
                if (Wt && Math.abs((0, kt.e)(bt.origin).x + dt.x - Kt) <= 8 / Ct) {
                  const jt = Kt - (0, kt.e)(bt.origin).x,
                    qt = (0, kt.r)(tt.box, jt, dt.y, nt);
                  it = Math.abs(qt.x - jt) < .01, it && (dt = qt)
                }
                const Qt = (0, kt.A)(bt.from, dt.x - tt.skew.x, dt.y - tt.skew.y, Jt.width, Jt.height);
                bt.to = fj(Qt), bt.anchor = tt, jt(bt.id, bt.to)
              },
              Bt = (0, kt.r)(rt.anchor.box, qt / Ct, Dt / Ct, nt),
              Yt = Kt.current,
              Nt = (0, kt.e)(bt.origin),
              Ot = ((0, vt.S)(bt.id) ? 20 : 6) / Ct;
            if (Math.abs(Nt.x + Bt.x - rt.centre.x) <= Ot && Math.abs(Nt.y + Bt.y - rt.centre.y) <= Ot) bt.to = {
              dx: 0,
              dy: 0
            }, bt.anchor = rt.anchor, it = Wt && Math.abs(rt.centre.x - Jt.width / 2) < 1, jt(bt.id, bt.to);
            else if (bt.away) zt(bt.away);
            else {
              var St;
              zt(rt.anchor), bt.away = null !== (St = lt(bt, Qt(bt.id))) && void 0 !== St ? St : rt.anchor, zt(bt.away)
            }
            null === Yt || void 0 === Yt || Yt.classList.add("Shown"), null === Yt || void 0 === Yt || Yt.classList.toggle("Snapped", it), (tt => {
              const jt = dt.current;
              if (jt) {
                const {
                  skew: bt,
                  box: dt
                } = tt.anchor;
                jt.style.left = dt.left * Ct + "px", jt.style.top = dt.top * Ct + "px", jt.style.width = (dt.right - dt.left) * Ct + "px", jt.style.height = (dt.bottom - dt.top) * Ct + "px", jt.style.translate = `${((tt.to.dx-tt.from.dx)*Jt.width+bt.x)*Ct}px ${((tt.to.dy-tt.from.dy)*Jt.height+bt.y)*Ct}px`
              }
            })(bt)
          },
          onPointerUp: tt => {
            Bt(tt, !0)
          },
          onPointerCancel: tt => {
            Bt(tt, !1)
          }
        }
      }
    }
    var Aj = bt(10080);

    function tb(tt, jt) {
      return Object.keys(tt).filter((tt => tt !== jt)).map((jt => tt[jt]))
    }

    function jb(tt) {
      return tt.map((tt => {
        let {
          id: jt,
          box: bt
        } = tt;
        return `${jt}:${bt.left},${bt.top},${bt.right},${bt.bottom}`
      })).join(";")
    }

    function bb(tt) {
      const jt = [],
        bt = jt => (0, vt.S)(jt) && !tt.documentElement.classList.contains((0, At.K)(jt));
      for (const Dt of tt.querySelectorAll(`[${mt.g}]`)) {
        const tt = bt(Dt.getAttribute(mt.g)) ? Dt.querySelector(".ScaleOnHover") : null,
          dt = (null !== tt && void 0 !== tt ? tt : Dt).getBoundingClientRect();
        (dt.width > 0 || dt.height > 0) && jt.push({
          id: Dt.getAttribute(mt.g),
          box: (0, kt.h)(dt)
        })
      }
      const dt = tt => (0, kt.O)(jt.filter((jt => {
          let {
            id: bt
          } = jt;
          return tt(bt)
        })).map((tt => {
          let {
            box: jt
          } = tt;
          return jt
        }))),
        qt = {};
      for (const Dt of new Set(jt.map((tt => tt.id)))) qt[Dt] = dt((tt => tt === Dt));
      for (const [Dt, Qt] of mt.o) {
        const tt = dt((tt => Qt.has(tt)));
        tt && (qt[Dt] = tt)
      }
      const Kt = tt.querySelector(".TouchInventoryKeys"),
        Wt = Kt ? (0, kt.h)(Kt.getBoundingClientRect()) : null;
      return {
        boxes: qt,
        pieces: jt,
        pairHome: Wt
      }
    }

    function db(tt, jt, bt) {
      const dt = jt.right - jt.left,
        qt = jt.bottom - jt.top;
      return xj(tt, "cluster", (jt => {
        const Kt = bt => {
            jt(bt);
            const dt = [...tt.querySelectorAll(`[${mt.g}]:not(.HudPreviewGhost)`)].filter((tt => mt.d.has(tt.getAttribute(mt.g)))).map((tt => (0, kt.h)(tt.getBoundingClientRect()))),
              qt = (0, kt.O)(dt);
            return qt ? {
              w: qt.right - qt.left,
              h: qt.bottom - qt.top
            } : null
          },
          Wt = tt => !tt || tt.w <= dt && tt.h <= qt,
          Dt = Kt(1),
          Qt = Kt(vt.f);
        if (!Dt || Wt(Qt)) return vt.f;
        const Ct = (tt, jt, bt) => jt > tt ? 1 + (bt - tt) * (vt.f - 1) / (jt - tt) : vt.f;
        let Jt = Math.floor(Math.min(vt.f, Ct(Dt.w, Qt.w, dt), Ct(Dt.h, Qt.h, qt)) / bt + 1e-6) * bt;
        for (; Jt > 1 && !Wt(Kt(Jt));) Jt = Math.round(100 * (Jt - bt)) / 100;
        return Math.max(1, Jt)
      }))
    }

    function qb(tt) {
      sj(document, tt, {
        keysAbove: !1
      });
      const jt = parseFloat(getComputedStyle(tt.documentElement).getPropertyValue("--touch-hotbar-ends-spare")),
        bt = Number.isFinite(jt) && jt < 0;
      return sj(document, tt, {
        keysAbove: bt
      }), (0, Aj.c)(tt), bt
    }

    function Kb(tt) {
      const jt = tt.querySelector(".TouchInventoryKey.ShopKey");
      return null !== jt && "1" === getComputedStyle(jt).getPropertyValue("--touch-shop-above").trim()
    }

    function Wb(tt, jt) {
      let {
        layout: bt,
        orientation: dt,
        viewport: Kt,
        replicaKey: Wt,
        joystickFixed: Dt,
        busy: Qt
      } = jt;
      const [Ct, Jt] = (0, qt.useState)(null), [Vt, pt] = (0, qt.useState)({
        boxes: {},
        pieces: []
      }), [It, Tt] = (0, qt.useState)({
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }), [nt, ot] = (0, qt.useState)(!1), [rt, it] = (0, qt.useState)(!1), [Rt, zt] = (0, qt.useState)(!1), lt = (0, qt.useCallback)((tt => {
        it(tt), tt && zt(!0)
      }), []), Bt = bt.hudLayouts[dt].hudSafe;
      (0, qt.useLayoutEffect)((() => {
        const jt = tt.current.contentDocument;
        jt.open(), jt.write("<!DOCTYPE html><html><head></head><body></body></html>"), jt.close(), Jt(jt)
      }), [tt]);
      const Yt = (0, qt.useCallback)((() => {
          Ct && ((0, wt.p)(Ct), pt(bb(Ct)), Tt(function(tt, jt) {
            const bt = Gj(tt),
              [dt, qt, Kt, Wt] = jt ? (0, At.B)(jt, window.innerWidth, window.innerHeight, bt) : bt;
            return {
              top: dt,
              right: qt,
              bottom: Kt,
              left: Wt
            }
          }(Ct, Bt)))
        }), [Ct, Bt]),
        Nt = (0, qt.useCallback)((() => {
          Ct && ot(qb(Ct))
        }), [Ct]),
        vt = (0, qt.useRef)((() => {}));
      return vt.current = () => {
        Nt(), Qt() || Yt()
      }, (0, qt.useLayoutEffect)((() => {
        if (Ct) return cj(document, Ct, (() => {
          vt.current()
        }), lt)
      }), [Ct, lt]), (0, qt.useLayoutEffect)(Nt, [Nt, Kt]), (0, qt.useLayoutEffect)((() => {
        Ct && (sj(document, Ct, {
          keysAbove: nt
        }), ej(document, Ct, bt, dt, Dt), Nt(), Yt())
      }), [Ct, bt, dt, nt, Wt, Dt, Kt, Yt, Nt]), (0, qt.useEffect)((() => {
        var tt;
        if (!Ct) return;
        const jt = new ResizeObserver((() => {
          Qt() || Yt()
        }));
        for (const bt of Ct.querySelectorAll(`[${mt.g}]`)) jt.observe(bt);
        return null === (tt = Ct.fonts) || void 0 === tt || tt.ready.then(Yt), () => {
          jt.disconnect()
        }
      }), [Ct, Yt, Qt, Wt]), {
        doc: Ct,
        boxes: Vt.boxes,
        pieces: Vt.pieces,
        insets: It,
        keysAbove: nt,
        ready: rt,
        settled: Rt
      }
    }
    const Db = ["Above", "Below", "Left", "Right"];

    function ab(tt, jt, bt, dt, qt) {
      const Kt = bt[tt],
        Wt = (Kt.left + Kt.right) / 2,
        Dt = (Kt.top + Kt.bottom) / 2,
        Qt = (7.5 * jt.length + 14) / dt,
        Ct = 18 / dt,
        Jt = {
          Above: {
            left: Wt - Qt / 2,
            top: Kt.top - Ct,
            right: Wt + Qt / 2,
            bottom: Kt.top
          },
          Below: {
            left: Wt - Qt / 2,
            top: Kt.bottom,
            right: Wt + Qt / 2,
            bottom: Kt.bottom + Ct
          },
          Left: {
            left: Kt.left - Qt,
            top: Dt - Ct / 2,
            right: Kt.left,
            bottom: Dt + Ct / 2
          },
          Right: {
            left: Kt.right,
            top: Dt - Ct / 2,
            right: Kt.right + Qt,
            bottom: Dt + Ct / 2
          }
        },
        Vt = tb(bt, tt),
        pt = {
          left: 0,
          top: 0,
          right: qt.width,
          bottom: qt.height
        };
      return Db[(0, kt.y)(Db.map((tt => Jt[tt])), Vt, {
        bounds: pt
      })]
    }

    function Qb() {
      const [tt, jt] = (0, yt.c)();
      return (0, qt.useMemo)((() => ({
        width: tt,
        height: jt
      })), [tt, jt])
    }

    function Cb(tt) {
      var jt;
      const {
        layout: bt,
        orientation: Kt,
        selected: Wt,
        onSelect: Dt,
        onMove: Ct,
        canMove: Jt,
        actionButtons: Vt,
        joystickFixed: pt,
        presence: It,
        keyNames: nt,
        maxHeight: ot,
        fill: rt = !1,
        apiRef: it
      } = tt, {
        t: Rt
      } = (0, dt.J)(), zt = Qb(), Bt = (null !== (jt = (0, Tt.h)("maxAuraLevel")) && void 0 !== jt ? jt : 0) > 0, Yt = bt.hudLayouts[Kt], Nt = (0, qt.useRef)(null), Ot = (0, qt.useRef)(null), St = (0, qt.useRef)(null), Mt = (0, qt.useRef)(null), Ht = (0, qt.useRef)(null), ct = (0, qt.useRef)(null), et = (0, Lt.c)(Nt).width, Ut = rt ? 1 : et > 0 ? (0, kt.C)(et, zt.width, zt.height, ot) : 0, Gt = (0, qt.useRef)((() => !1)), xt = (0, qt.useCallback)((() => Gt.current()), []), ht = `${Vt}:${pt}:${Bt}`, {
        doc: Zt,
        boxes: Pt,
        pieces: ut,
        insets: gt,
        keysAbove: Xt,
        ready: Ft,
        settled: yt
      } = Wb(St, {
        layout: bt,
        orientation: Kt,
        viewport: zt,
        replicaKey: ht,
        joystickFixed: pt,
        busy: xt
      }), tj = (0, qt.useCallback)((tt => {
        Zt && ej(document, Zt, tt, Kt, pt)
      }), [Zt, Kt, pt]), jj = (0, qt.useCallback)((tt => {
        if (!Zt || !yt) return null;
        tj(tt);
        const jt = qb(Zt),
          bt = function(tt, jt) {
            let {
              boxes: bt,
              pieces: dt,
              pairHome: qt
            } = tt;
            const Kt = dt.find((tt => mt.m.has(tt.id)));
            if (!Kt || !qt) return bt;
            const Wt = (0, kt.e)(qt),
              Dt = jt(Kt.id),
              Qt = uj(Kt.box) / Dt / 2,
              Ct = (Kt.box.bottom - Kt.box.top) / Dt / 2;
            return {
              ...bt,
              inventory: {
                left: Wt.x - Qt,
                top: Wt.y - Ct,
                right: Wt.x + Qt,
                bottom: Wt.y + Ct
              }
            }
          }(bb(Zt), (jt => (0, vt.A)(tt, Kt, jt)[2]));
        return {
          boxes: bt,
          keysAbove: jt,
          shopAlone: Kb(Zt)
        }
      }), [Zt, yt, tj, Kt]), bj = (0, qt.useRef)(null), dj = (0, qt.useRef)(null), qj = (0, qt.useRef)(bt);
      qj.current = bt;
      const Kj = (0, qt.useCallback)((() => {
        null !== bj.current && (cancelAnimationFrame(bj.current), bj.current = null)
      }), []);
      (0, qt.useEffect)((() => Kj), [bt, Kj]);
      const Wj = (0, qt.useRef)(-1 / 0),
        {
          lockable: Dj
        } = tt,
        aj = (0, qt.useCallback)((tt => {
          if (tj(tt), Wj.current = performance.now(), !yt || 0 === bt.hudLayouts[Kt].hudLocked.length) return;
          const jt = bt;
          Kj(), bj.current = requestAnimationFrame((() => {
            var bt;
            if (bj.current = null, qj.current !== jt) return;
            const dt = (null === (bt = dj.current) || void 0 === bt ? void 0 : bt.from) === jt ? dj.current.measured : jj(jt);
            dt && (dj.current = {
              from: jt,
              measured: dt
            }), tj(dt ? Xj(jt, tt, Kt, zt, jj, {
              canKeep: Dj,
              passes: 1,
              before: dt
            }) : tt)
          }))
        }), [tj, yt, bt, Kt, zt, jj, Dj, Kj]),
        Qj = wj({
          preview: (tt, jt) => {
            jt ? aj((0, vt.ub)(bt, Kt, tt, jt)) : (Kj(), tj(bt))
          },
          stageRef: Ot,
          ringRef: Mt,
          centreLineRef: Ht,
          snapCentre: bt.hudSnapCentre,
          ready: yt,
          measure: tt => {
            const jt = Zt && Ft ? bb(Zt).boxes[tt] : void 0;
            return jt && (0, kt.l)(jt, zt.width, zt.height) ? jt : null
          },
          k: Ut,
          viewport: zt,
          boxes: Pt,
          pieces: ut,
          selected: Wt,
          insets: gt,
          layout: Yt,
          canMove: Jt,
          onSelect: Dt,
          onMove: (tt, jt, bt) => {
            Kj(), Ct(tt, jt, bt)
          }
        });
      (0, qt.useLayoutEffect)((() => {
        Gt.current = Qj.busy
      }), [Qj.busy]);
      const Cj = (0, qt.useRef)([]),
        Jj = (0, qt.useRef)(Yt.hudElements);
      (0, qt.useEffect)((() => {
        for (const qt of Object.keys(Yt.hudElements)) {
          var tt, jt, bt, dt;
          (null !== (tt = null === (jt = Yt.hudElements[qt]) || void 0 === jt ? void 0 : jt[2]) && void 0 !== tt ? tt : 1) > (null !== (bt = null === (dt = Jj.current[qt]) || void 0 === dt ? void 0 : dt[2]) && void 0 !== bt ? bt : 1) && Jt(qt) && !(0, wt.n)(qt, Yt.hudElements[qt]) && Cj.current.push(...(0, mt.H)(qt, Xt, Jt))
        }
        Jj.current = Yt.hudElements
      }), [Yt.hudElements, Jt, Xt]), (0, qt.useEffect)((() => {
        if (!Ft) return;
        const tt = (0, kt.G)(zt.width, zt.height, gt);
        for (const bt of (0, mt.F)(Cj.current.splice(0), Pt, tt, Jt)) {
          const dt = Pt[bt];
          if (!dt || Qj.busy() || !(0, kt.l)(dt, zt.width, zt.height)) continue;
          const qt = (0, kt.K)(dt, tt);
          if (0 !== qt.x || 0 !== qt.y) {
            var jt;
            const [tt, dt] = null !== (jt = Yt.hudElements[bt]) && void 0 !== jt ? jt : [0, 0];
            Ct(bt, tt + qt.x / zt.width, dt + qt.y / zt.height)
          }
        }
      }), [Pt, Ft]), (0, qt.useImperativeHandle)(it, (() => ({
        setScale: (tt, jt) => {
          aj((0, vt.ub)(bt, Kt, tt, {
            scale: jt
          }))
        },
        setKeyStyle: tt => {
          tj({
            ...bt,
            ...tt
          })
        },
        keepLocks: (tt, jt) => (Kj(), Xj(tt, jt, Kt, zt, jj, {
          canKeep: Dj
        })),
        setSafe: tt => {
          const jt = (0, At.B)(tt, zt.width, zt.height, Gj(null !== Zt && void 0 !== Zt ? Zt : document));
          aj((0, vt.Bb)(bt, Kt, tt)), ct.current && (ct.current.style.inset = jt.map((tt => tt * Ut + "px")).join(" "))
        }
      })), [tj, aj, jj, Kj, Dj, Zt, bt, Kt, zt, Ut]);
      const Vj = (0, vt.q)(Yt.hudElements),
        pj = Wt ? Pt[Wt] : void 0,
        Ij = Wt ? (0, mt.x)(Wt, Vt, Rt, nt) : "",
        Tj = (0, Bj.d)(zt.width, zt.height),
        nj = Wt ? (0, ft.h)(Wt, ut, Yt, Tj) : [],
        oj = new Set((0, wt.l)(Yt.hudElements)),
        rj = (0, wt.w)(Yt, (0, wt.v)(It.rowIcons)).state,
        Rj = nj.join(),
        lj = (0, qt.useRef)(tt.onReady);
      lj.current = tt.onReady, (0, qt.useEffect)((() => {
        var tt;
        null === (tt = lj.current) || void 0 === tt || tt.call(lj, yt)
      }), [yt]);
      const Yj = (0, qt.useRef)(tt.onMeasured);
      (0, qt.useLayoutEffect)((() => {
        Yj.current = tt.onMeasured
      }));
      const Nj = (0, qt.useRef)({
          layout: null,
          input: "",
          caps: {}
        }),
        vj = [jb(ut), zt.width, zt.height, gt.top, gt.right, gt.bottom, gt.left, Ft, ht].join("|");
      (0, qt.useEffect)((() => {
        const tt = Rj ? Rj.split(",") : [],
          jt = () => {
            var jt;
            null === (jt = Yj.current) || void 0 === jt || jt.call(Yj, Pt, tt, Nj.current.caps)
          };
        let bt;
        const dt = () => {
          const tt = qj.current;
          if (!Zt || tt === Nj.current.layout && vj === Nj.current.input) return !1;
          const qt = Wj.current + 250 - performance.now();
          return tt === Nj.current.layout && (qt > 0 || xt()) ? (bt = setTimeout((() => {
            dt() && jt()
          }), Math.max(qt, 62.5)), !1) : (Nj.current = {
            layout: tt,
            input: vj,
            caps: {
              hotbar: hj(Zt, zj),
              cluster: db(Zt, (0, kt.G)(zt.width, zt.height, gt), zj)
            }
          }, !0)
        };
        return dt(), jt(), () => {
          clearTimeout(bt)
        }
      }), [Pt, Rj, Zt, zt, gt, vj, xt]);
      const Oj = tt => ({
        left: tt.left * Ut,
        top: tt.top * Ut,
        width: (tt.right - tt.left) * Ut,
        height: (tt.bottom - tt.top) * Ut
      });
      return (0, lt.jsx)("div", {
        ref: Nt,
        className: Qt()("HudPreviewBox", {
          Fill: rt
        }),
        style: {
          height: zt.height * Ut
        },
        children: (0, lt.jsxs)("div", {
          ref: Ot,
          className: "HudPreviewStage",
          style: {
            width: zt.width * Ut,
            height: zt.height * Ut
          },
          children: [(0, lt.jsx)("iframe", {
            ref: St,
            className: "HudPreviewFrame",
            title: Rt("hudLayout:preview"),
            "aria-hidden": !0,
            tabIndex: -1,
            style: {
              width: zt.width,
              height: zt.height,
              transform: `scale(${Ut})`
            }
          }), Zt && (0, Et.createPortal)((0, lt.jsx)(ij, {
            presence: It,
            portraitPhone: Tj,
            hidden: Vj,
            actionButtons: Vt,
            joystickFixed: pt,
            keysAbove: Xt,
            auraBar: Bt,
            trayState: rj,
            moved: oj
          }), Zt.body), (0, lt.jsxs)("div", {
            className: "HudPreviewOverlay",
            ...Qj.handlers,
            children: [(0, lt.jsx)("div", {
              ref: ct,
              className: "HudPreviewSafeZone",
              style: {
                top: gt.top * Ut,
                right: gt.right * Ut,
                bottom: gt.bottom * Ut,
                left: gt.left * Ut
              }
            }), ut.map(((tt, jt) => {
              let {
                id: bt,
                box: dt
              } = tt;
              return (0, lt.jsx)("div", {
                className: "HudPreviewHandle",
                style: Oj((0, kt.u)(dt, 40 / Ut))
              }, `${bt}:${jt}`)
            })), Yt.hudLocked.map((tt => {
              const jt = Pt[tt];
              return jt && (0, lt.jsx)("span", {
                className: "HudPreviewLockBadge",
                style: {
                  left: jt.right * Ut,
                  top: jt.top * Ut
                },
                children: (0, lt.jsx)(st.d, {
                  name: "lock"
                })
              }, tt)
            })), (0, lt.jsx)("div", {
              ref: Ht,
              className: "HudPreviewCentreLine",
              style: {
                left: zt.width / 2 * Ut
              }
            }), Wt && pj && (0, lt.jsx)("div", {
              ref: Mt,
              className: Qt()("HudPreviewRing", {
                Fixed: !Jt(Wt),
                Overlap: nj.length > 0
              }),
              style: Oj(pj),
              children: (0, lt.jsx)("span", {
                className: Qt()("HudPreviewRingLabel", ab(Wt, Ij, Pt, Ut, zt)),
                children: Ij
              })
            })]
          })]
        })
      })
    }

    function Jb(tt, jt) {
      (0, qt.useEffect)((() => {
        var bt;
        null === (bt = tt.current) || void 0 === bt || bt.toggleAttribute("inert", jt)
      }), [tt, jt])
    }
    const Vb = "hudFullScreen";

    function pb(tt) {
      let {
        onScale: jt,
        onHidden: bt,
        onReset: Kt,
        locked: Wt,
        lockable: Dt,
        onLocked: Qt,
        onClose: Jt,
        ...Vt
      } = tt;
      const {
        t: pt
      } = (0, dt.J)(), It = (0, qt.useRef)(null);
      (0, Ft.m)("popup", It, Jt),
      function(tt) {
        const jt = (0, qt.useRef)(tt);
        jt.current = tt, (0, qt.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [Vb]: !0
          }, "");
          let tt = !1;
          const bt = () => {
            tt = !0, jt.current()
          };
          return window.addEventListener("popstate", bt), () => {
            var jt;
            window.removeEventListener("popstate", bt), !tt && null !== (jt = window.history.state) && void 0 !== jt && jt[Vb] && window.history.back()
          }
        }), [])
      }(Jt), (0, qt.useEffect)((() => {
        function tt(tt) {
          "Escape" === tt.key && (tt.stopPropagation(), Jt())
        }
        return window.addEventListener("keydown", tt, !0), () => {
          window.removeEventListener("keydown", tt, !0)
        }
      }), [Jt]);
      const {
        selected: Tt
      } = Vt, nt = (0, qt.useRef)(null), ot = (0, qt.useRef)(null), [rt, it] = (0, qt.useState)(!1);
      Jb(ot, !rt);
      const [Rt, zt] = (0, qt.useState)(null), [Bt, Yt] = (0, qt.useState)([]), [Nt, vt] = Rj(), Ot = (0, qt.useRef)(Vt.selected);
      Ot.current = Vt.selected;
      const St = (0, qt.useRef)({}),
        Mt = (0, qt.useCallback)((() => {
          const tt = nt.current;
          tt && zt(function(tt, jt, bt) {
            var dt;
            const {
              innerWidth: qt,
              innerHeight: Kt
            } = window, Wt = tt.offsetWidth, Dt = tt.offsetHeight, Qt = Math.max(Uj()[0], 6), Ct = [];
            for (const pt of [Qt, .2 * Kt, .5 * Kt - Dt / 2, .33 * Kt])
              for (const tt of [.5, .3, .7]) Ct.push({
                left: Math.max(0, Math.min(qt - Wt - 6, Math.max(6, qt * tt - Wt / 2))),
                top: pt
              });
            const Jt = Ct.map((tt => ({
                left: tt.left - 6,
                top: tt.top - 6,
                right: tt.left + Wt + 6,
                bottom: tt.top + Dt + 6
              }))),
              Vt = tb(jt, bt);
            return Ct[(0, kt.y)(Jt, Vt, {
              avoid: bt && null !== (dt = jt[bt]) && void 0 !== dt ? dt : null
            })]
          }(tt, St.current, Ot.current))
        }), []),
        Ht = (0, qt.useCallback)(((tt, jt, bt) => {
          Yt(jt), vt(bt), St.current = tt, Mt()
        }), [Mt, vt]);
      return (0, qt.useLayoutEffect)(Mt, [Vt.selected, Mt]), (0, Et.createPortal)((0, lt.jsxs)("div", {
        ref: It,
        className: "HudFullScreenEditor",
        children: [(0, lt.jsx)(Cb, {
          ...Vt,
          maxHeight: window.innerHeight,
          fill: !0,
          onMeasured: Ht,
          onReady: it,
          lockable: Dt
        }), (0, lt.jsxs)("div", {
          ref: nt,
          className: "HudFullScreenToolbar",
          style: null === Rt ? void 0 : {
            left: Rt.left,
            top: Rt.top,
            transform: "none"
          },
          children: [(0, lt.jsx)("div", {
            ref: ot,
            className: "HudFullScreenControls",
            children: (0, lt.jsx)(lj, {
              selected: Tt,
              layout: Vt.layout.hudLayouts[Vt.orientation],
              actionButtons: Vt.actionButtons,
              keyNames: Vt.keyNames,
              overlaps: Bt,
              scaleCaps: Nt,
              onScale: jt,
              onHidden: bt,
              onReset: Kt,
              locked: Wt,
              lockable: Dt,
              onLocked: Qt,
              joystickFixed: Vt.joystickFixed
            })
          }), (0, lt.jsx)(Ct.f, {
            className: "HudFullScreenDone",
            onClick: Jt,
            padDefaultFocus: !0,
            children: pt("hudLayout:done")
          })]
        })]
      }), document.body)
    }
    var Ib = bt(10092);
    const Tb = [{
      colour: bt(3428).d,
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

    function nb(tt) {
      let {
        colour: jt,
        previewApi: bt
      } = tt;
      const {
        t: Kt
      } = (0, dt.J)(), [Wt, Dt] = (0, qt.useState)(null), Qt = (0, qt.useRef)(null), Ct = (0, qt.useRef)(), Jt = (0, qt.useRef)(!1), Vt = (0, qt.useCallback)((() => {
        clearTimeout(Ct.current), null !== Qt.current && ((0, vt.ab)(Qt.current), Qt.current = null)
      }), []);
      return (0, qt.useEffect)((() => Vt), [Vt]), (0, lt.jsx)(Ib.b, {
        label: Kt("hudLayout:keyColour"),
        value: null !== Wt && void 0 !== Wt ? Wt : jt,
        swatches: Tb.map((tt => ({
          colour: tt.colour,
          label: Kt(`hudLayout:keyColour_${tt.name}`)
        }))),
        customLabel: Kt("hudLayout:keyColourCustom"),
        onChange: tt => {
          var jt;
          Qt.current = tt, Dt(tt), null === (jt = bt.current) || void 0 === jt || jt.setKeyStyle({
            hudKeyColour: tt
          }), clearTimeout(Ct.current), Ct.current = setTimeout((() => {
            Vt(), Dt(null)
          }), 250), Jt.current || (Jt.current = !0, (0, Yt.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: "colour"
          }))
        }
      })
    }
    const ob = tt => `${Math.round(100*tt)}%`;

    function rb(tt) {
      let {
        info: jt,
        tuple: bt,
        props: qt
      } = tt;
      const {
        t: Kt
      } = (0, dt.J)();
      return (0, lt.jsx)(It.j, {
        name: Kt("hudLayout:size"),
        min: vt.g,
        max: vt.f,
        step: zj,
        initValue: bt[2],
        disabled: qt.locked.has(jt.id),
        selectableMax: qt.scaleCaps[jt.id],
        cappedNote: Kt("hudLayout:sizeCapped"),
        format: ob,
        onChange: tt => {
          qt.onScalePreview(jt.id, tt)
        },
        onChangeComplete: tt => {
          qt.onScale(jt.id, tt)
        }
      })
    }

    function ib(tt) {
      const {
        t: jt
      } = (0, dt.J)(), {
        present: bt,
        elements: Kt,
        selected: Wt,
        onSelect: Dt,
        onHidden: Ct,
        onReset: Jt,
        note: Vt,
        actionButtons: pt,
        keyNames: It,
        sizeBesidePreview: Tt,
        locked: nt,
        lockable: ot,
        onLocked: rt
      } = tt, {
        rowIconsOpen: it,
        onRowIconsOpen: Rt
      } = tt, zt = (0, qt.useRef)(null), Bt = null !== Wt && (it || !(0, vt.S)(Wt));
      return (0, qt.useEffect)((() => {
        var tt;
        const jt = Wt ? null === (tt = zt.current) || void 0 === tt ? void 0 : tt.querySelector(`[data-hud-row="${Wt}"]`) : null;
        if (!jt) return;
        const bt = jt.closest(".SettingsMenuRight"),
          dt = performance.now();
        let qt = null;
        const Kt = () => {
            clearInterval(Qt), null === bt || void 0 === bt || bt.removeEventListener("scroll", Dt)
          },
          Dt = () => {
            yj() || Kt()
          },
          Qt = setInterval((() => {
            const tt = performance.now();
            tt - dt > 1500 ? Kt() : yj() ? qt = null : null === qt ? qt = tt : tt - qt >= 150 && (Kt(), function(tt) {
              var jt;
              const bt = tt.closest(".SettingsMenuRight"),
                dt = null === (jt = tt.closest(".HudLayoutSettings")) || void 0 === jt ? void 0 : jt.querySelector(".HudLayoutPreviewBox");
              if (!bt || !dt) return;
              const qt = dt.getBoundingClientRect().bottom + 8,
                Kt = bt.getBoundingClientRect().bottom - 8,
                Wt = tt.getBoundingClientRect();
              Wt.top < qt ? bt.scrollBy({
                top: Wt.top - qt,
                behavior: "smooth"
              }) : Wt.bottom > Kt && bt.scrollBy({
                top: Math.min(Wt.bottom - Kt, Wt.top - qt),
                behavior: "smooth"
              })
            }(jt))
          }), 50);
        return null === bt || void 0 === bt || bt.addEventListener("scroll", Dt, {
          passive: !0
        }), Kt
      }), [Wt, Bt]), (0, lt.jsx)("div", {
        ref: zt,
        className: "SettingBoxGroup HudElementList",
        children: mt.k.filter((tt => bt.has(tt.id) && (it || !(0, vt.S)(tt.id)))).map((bt => {
          const dt = (0, vt.E)(Kt, bt.id),
            qt = (0, vt.t)(Kt, bt.id),
            zt = bt.id === Wt,
            Bt = bt.scale && !Tt,
            Yt = Vt(bt.id, zt);
          return (0, lt.jsxs)("div", {
            "data-hud-row": bt.id,
            className: Qt()("SettingBox HudElementRow", {
              Open: zt,
              Hidden: qt,
              Child: void 0 !== bt.parent,
              Grandchild: (0, mt.s)(bt.id).length > 1
            }),
            children: [(0, lt.jsxs)("div", {
              className: "HudElementRowHead",
              children: [(0, lt.jsx)("button", {
                type: "button",
                className: "HudElementRowName",
                "aria-expanded": Bt ? zt : void 0,
                onClick: () => {
                  Dt(bt.id)
                },
                children: (0, lt.jsxs)("span", {
                  className: "HudElementRowLabel",
                  children: [(0, mt.x)(bt.id, pt, jt, It), bt.scale && 1 !== dt[2] && !(zt && Bt) && (0, lt.jsxs)(lt.Fragment, {
                    children: [" ", (0, lt.jsx)("span", {
                      className: "HudElementRowSize",
                      children: ob(dt[2])
                    })]
                  }), Bt && (0, lt.jsxs)(lt.Fragment, {
                    children: [" ", (0, lt.jsx)("span", {
                      className: "HudElementRowChevron",
                      children: "\u25be"
                    })]
                  })]
                })
              }), (0, lt.jsx)(xt, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: bt.id,
                actionButtons: pt,
                keyNames: It,
                locked: nt.has(bt.id),
                lockable: ot(bt.id),
                onLocked: rt
              }), "menu" === bt.id && (0, lt.jsx)(ht, {
                className: "HudElementRowIcon",
                open: it,
                name: (0, mt.x)(bt.id, pt, jt, It),
                onToggle: Rt
              }), "menu" !== bt.id && (0, lt.jsx)(Ut, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: bt.id,
                elements: Kt,
                actionButtons: pt,
                keyNames: It,
                onHidden: Ct
              }), (0, lt.jsx)(Gt, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                onlyWhenMoved: !0,
                locked: nt.has(bt.id),
                id: bt.id,
                elements: Kt,
                actionButtons: pt,
                keyNames: It,
                onReset: Jt
              })]
            }), zt && Bt && (0, lt.jsx)(rb, {
              info: bt,
              tuple: dt,
              props: tt
            }), Yt && (0, lt.jsx)("div", {
              className: "HudElementNote",
              children: Yt
            })]
          }, bt.id)
        }))
      })
    }

    function Rb(tt) {
      let {
        preview: jt,
        quick: bt,
        onFullScreen: Kt,
        resting: Wt,
        onSidePanel: Dt
      } = tt;
      const {
        t: Qt
      } = (0, dt.J)(), Jt = Qb(), Vt = (0, qt.useRef)(null), {
        width: pt
      } = (0, Lt.c)(Vt), It = Math.floor(Jt.width * Math.min(1, jt.maxHeight / Jt.height)), Tt = pt - It - 12, nt = Tt >= 130, ot = pt > 0;
      (0, qt.useEffect)((() => {
        ot && Dt(nt)
      }), [ot, nt, Dt]);
      const rt = (0, kt.C)(nt ? It : pt, Jt.width, Jt.height, jt.maxHeight),
        it = Wt ? (0, lt.jsx)("div", {
          className: "HudPreviewResting",
          style: {
            height: Jt.height * rt
          }
        }) : (0, lt.jsx)(Cb, {
          ...jt
        }),
        Rt = tt => (0, lt.jsxs)(Ct.P, {
          className: "HudLayoutFullScreenButton",
          ariaLabel: Qt("hudLayout:fullScreen"),
          analyticsClick: {
            id: "hud_layout.full_screen"
          },
          onClick: Kt,
          children: [(0, lt.jsx)(st.d, {
            name: "expand"
          }), tt && (0, lt.jsx)("span", {
            children: Qt("hudLayout:fullScreen")
          })]
        });
      return (0, lt.jsxs)("div", {
        ref: Vt,
        className: "SettingBox HudLayoutPreviewBox",
        children: [pt > 0 && nt && (0, lt.jsxs)("div", {
          className: "HudLayoutPreviewRow",
          children: [(0, lt.jsx)("div", {
            style: {
              width: It
            },
            children: it
          }), (0, lt.jsx)("div", {
            className: "HudLayoutSidePanel",
            children: (0, lt.jsx)(lj, {
              selected: jt.selected,
              ...bt,
              joystickFixed: jt.joystickFixed,
              extra: Rt(!jt.selected || Tt >= 278)
            })
          })]
        }), pt > 0 && !nt && (0, lt.jsxs)(lt.Fragment, {
          children: [it, (0, lt.jsx)("div", {
            className: "HudLayoutCornerButton",
            children: Rt(!1)
          })]
        })]
      })
    }
    var zb = bt(5154),
      lb = bt(3413),
      Bb = bt(3352);
    const Yb = tt => {
      const jt = At.q * ("sides" === tt ? window.innerWidth : window.innerHeight);
      return Math.min(64, 2 * Math.floor(jt / 2))
    };

    function Nb(tt, jt, bt) {
      const [dt, qt, Kt, Wt] = tt;
      return "sides" === jt ? [dt, bt, Kt, bt] : [bt, qt, bt, Wt]
    }
    const vb = [null, null, null, null],
      Ob = tt => `${tt}px`;

    function Sb(tt) {
      let {
        safe: jt,
        onPreview: bt,
        onCommit: Kt
      } = tt;
      const {
        t: Wt
      } = (0, dt.J)(), Dt = (0, At.B)(null !== jt && void 0 !== jt ? jt : vb, window.innerWidth, window.innerHeight, Gj(document).map(Math.round)), Qt = (0, qt.useRef)(null !== jt && void 0 !== jt ? jt : vb);
      Qt.current = null !== jt && void 0 !== jt ? jt : vb;
      const Jt = tt => {
        const jt = Math.min(Yb(tt), "sides" === tt ? Math.max(Dt[1], Dt[3]) : Math.max(Dt[0], Dt[2]));
        return (0, lt.jsx)(It.j, {
          name: Wt("sides" === tt ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
          min: 0,
          max: Yb(tt),
          step: 2,
          initValue: jt,
          format: Ob,
          onChange: jt => {
            bt(Nb(Qt.current, tt, jt))
          },
          onChangeComplete: dt => {
            if (dt === jt) return void bt(Qt.current);
            const qt = Nb(Qt.current, tt, dt);
            Qt.current = qt, Kt(qt), (0, Yt.reportAnalyticsClick)({
              id: "hud_layout.safe_zone",
              value: tt
            })
          }
        })
      };
      return (0, lt.jsxs)("div", {
        className: "SettingBoxGroup HudSafeZone",
        children: [(0, lt.jsxs)("div", {
          className: "SettingBox HudSafeZoneHeader",
          children: [(0, lt.jsx)("div", {
            children: Wt("hudLayout:safeZone")
          }), (0, lt.jsx)(Ct.P, {
            active: null === jt,
            pressed: null === jt,
            onClick: () => {
              Kt(null)
            },
            children: Wt("hudLayout:safeZoneAuto")
          })]
        }), Jt("sides"), Jt("ends")]
      })
    }
    const Mb = {
      cluster: "hudLayout:clusterNote",
      inventory: "hudLayout:inventoryNote",
      menu: "hudLayout:menuNote",
      arrows: "hudLayout:arrowsNote",
      sprint: "hudLayout:sprintNote",
      effects: "hudLayout:effectsNote",
      zoom: "hudLayout:zoomNote",
      drop: "hudLayout:dropNote"
    };

    function Hb() {
      const {
        t: tt
      } = (0, dt.J)(), jt = (0, vt.sb)(), {
        clientEscMenuOptions: bt
      } = (0, Jt.m)(["clientEscMenuOptions"]), Kt = (0, Ot.h)(), Wt = jt.hudLayouts[Kt], [Dt, Qt] = (0, qt.useState)(null), {
        rowIconsOpen: Vt,
        onRowIconsOpen: pt,
        select: Tt
      } = function(tt, jt) {
        const [bt, dt] = (0, qt.useState)((() => vt.G.some((jt => void 0 !== tt.hudElements[jt] || tt.hudLocked.includes(jt))))), Kt = (0, qt.useCallback)((tt => {
          jt(tt), (0, vt.S)(tt) && dt(!0)
        }), [jt]);
        return {
          rowIconsOpen: bt,
          onRowIconsOpen: dt,
          select: Kt
        }
      }(Wt, Qt), [nt, ot] = (0, qt.useState)([]), [rt, it] = (0, qt.useState)(null), [Rt, zt] = Rj(), Bt = (0, qt.useCallback)(((tt, jt, bt) => {
        ot(jt), zt(bt);
        const dt = Object.keys(tt);
        it((tt => (null === tt || void 0 === tt ? void 0 : tt.size) === dt.length && dt.every((jt => tt.has(jt))) ? tt : new Set(dt)))
      }), [zt]), {
        gameState: Nt
      } = (0, Jt.m)(["gameState"]), St = (0, lb.h)(), Ht = (0, Bb.v)(), [ct] = (0, qt.useState)((() => {
        var tt, jt, bt, dt;
        return "inGame" === Nt ? (0, bj.A)(document, St, {
          rightOfCamera: null !== (tt = null === (jt = Ht.rightOfCamera) || void 0 === jt ? void 0 : jt.icon) && void 0 !== tt ? tt : null,
          leftEnd: null !== (bt = null === (dt = Ht.leftEnd) || void 0 === dt ? void 0 : dt.icon) && void 0 !== bt ? bt : null
        }) : bj.e
      })), st = (0, qt.useRef)(null), et = (0, qt.useRef)(null), Ut = function(tt) {
        const [jt, bt] = (0, qt.useState)((() => .4 * window.innerHeight));
        return (0, qt.useLayoutEffect)((() => {
          var jt;
          const dt = null === (jt = tt.current) || void 0 === jt ? void 0 : jt.closest(".SettingsMenuRight");
          if (!dt) return;
          const qt = () => {
            const tt = dt.clientHeight < cb ? .4 : .5;
            bt(Math.max(80, dt.clientHeight * tt - 24))
          };
          qt();
          const Kt = new ResizeObserver(qt);
          return Kt.observe(dt), () => {
            Kt.disconnect()
          }
        }), [tt]), jt
      }(et), Gt = (0, zb.l)(bt.joystickMode), xt = bt.touchActionButtons, ht = (0, qt.useMemo)((() => (0, bj.w)(ct, xt)), [ct, xt]), Zt = (0, qt.useMemo)((() => new Set((0, bj.t)(ct, xt).map((tt => bj.h[tt])))), [ct, xt]);
      (0, qt.useEffect)((() => {
        (0, Yt.reportAnalyticsClick)({
          id: "hud_layout.open"
        })
      }), []);
      const [Pt, ut] = (0, qt.useState)(!1), [Et, Ft] = (0, qt.useState)(!1), yt = (0, qt.useRef)(null);
      Jb(yt, !Et);
      const [Lt, kt] = (0, qt.useState)(!1), ft = (0, qt.useCallback)((() => {
        kt(!1)
      }), []), At = (0, qt.useMemo)((() => new Set(Wt.hudLocked)), [Wt.hudLocked]), tj = tt => {
        var jt, bt;
        const dt = (0, vt.o)(),
          qt = tt(dt);
        (0, vt.lb)(null !== (jt = null === (bt = st.current) || void 0 === bt ? void 0 : bt.keepLocks(dt, qt)) && void 0 !== jt ? jt : qt)
      }, jj = (tt, jt) => {
        tj((bt => (0, vt.ub)(bt, Kt, tt, jt)))
      }, dj = (tt, jt, bt) => {
        jj(tt, {
          dx: jt,
          dy: bt
        }), (0, Yt.reportAnalyticsClick)({
          id: "hud_layout.edit",
          value: `move:${tt}`
        })
      }, qj = (tt, jt) => {
        tj((bt => (0, vt.xb)(bt, Kt, tt, jt)))
      }, Kj = tt => {
        const jt = mt.j[tt];
        return (jt.move || jt.scale) && ("joystick" !== tt || Gt) && !(0, wt.n)(tt, Wt.hudElements[tt])
      }, Wj = tt => mt.j[tt].move && ("joystick" !== tt || Gt) && !At.has(tt), Dj = new Set(mt.k.map((tt => tt.id)).filter((tt => {
        const jt = (0, vt.S)(tt) && !ct.rowIcons.includes(tt) || vt.v[tt].hiddenByDefault && !(0, bj.r)(ct, tt);
        return null === rt || rt.has(tt) || (0, vt.t)(Wt.hudElements, tt) && !jt
      }))), aj = {
        present: Dj,
        actionButtons: xt,
        keyNames: ht,
        scaleCaps: Rt,
        sizeBesidePreview: Pt,
        elements: Wt.hudElements,
        selected: Dt,
        onSelect: Tt,
        rowIconsOpen: Vt,
        onRowIconsOpen: pt,
        onScalePreview: (tt, jt) => {
          var bt;
          null === (bt = st.current) || void 0 === bt || bt.setScale(tt, jt)
        },
        onScale: (tt, jt) => {
          jj(tt, {
            scale: jt
          }), (0, Yt.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `size:${tt}`
          })
        },
        onHidden: (tt, jt) => {
          jj(tt, {
            hidden: jt
          }), (0, Yt.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `${jt?"hide":"show"}:${tt}`
          })
        },
        onReset: tt => {
          jj(tt, vt.c)
        },
        locked: At,
        lockable: Kj,
        onLocked: qj,
        note: (jt, bt) => {
          const dt = bt && nt.length > 0 ? tt("hudLayout:overlapsNote", {
            names: (0, mt.v)(nt, xt, tt, ht)
          }) : null;
          if (bt && gt(jt, Gt)) return (0, lt.jsxs)(lt.Fragment, {
            children: [dt && (0, lt.jsx)("span", {
              children: dt
            }), (0, lt.jsx)("span", {
              children: tt("hudLayout:floatingJoystickNote")
            }), !Pt && (0, lt.jsx)(Xt, {})]
          });
          if (dt) return dt;
          const qt = bt && At.has(jt) ? tt("hudLayout:lockedNote") : null,
            Kt = bt && Zt.has(jt) ? tt("hudLayout:contextSlotNote") : null;
          if (qt || Kt) return (0, lt.jsxs)(lt.Fragment, {
            children: [qt && (0, lt.jsx)("span", {
              children: qt
            }), Kt && (0, lt.jsx)("span", {
              children: Kt
            })]
          });
          if (bt && (0, wt.n)(jt, Wt.hudElements[jt]) && Wj(jt)) return tt("hudLayout:rowIconNote");
          const Dt = Mb[jt];
          return bt && Dt ? tt(Dt) : (0, mt.B)(jt) && (0, vt.t)(Wt.hudElements, jt) ? tt("hudLayout:inventoryHiddenNote", {
            name: (0, mt.x)(jt, xt, tt, ht)
          }) : null
        }
      };
      return (0, lt.jsxs)("div", {
        ref: et,
        className: "HudLayoutSettings",
        children: [(0, lt.jsxs)("div", {
          ref: yt,
          className: "HudLayoutBody",
          children: [(0, lt.jsx)("div", {
            className: "HudLayoutOrientation",
            children: tt("landscape" === Kt ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
          }), (0, lt.jsx)(Rb, {
            preview: {
              layout: jt,
              orientation: Kt,
              selected: Dt,
              onSelect: Tt,
              onMove: dj,
              canMove: Wj,
              actionButtons: xt,
              joystickFixed: Gt,
              presence: ct,
              keyNames: ht,
              maxHeight: Ut,
              apiRef: st,
              onMeasured: Bt,
              onReady: Ft,
              lockable: Kj
            },
            quick: {
              layout: Wt,
              actionButtons: xt,
              keyNames: ht,
              scaleCaps: Rt,
              overlaps: nt,
              onScale: aj.onScale,
              onHidden: aj.onHidden,
              onReset: aj.onReset,
              locked: At,
              lockable: Kj,
              onLocked: qj
            },
            onFullScreen: () => {
              kt(!0)
            },
            resting: Lt,
            onSidePanel: ut
          }), Lt && (0, lt.jsx)(pb, {
            layout: jt,
            orientation: Kt,
            selected: Dt,
            onSelect: Tt,
            onMove: dj,
            canMove: Wj,
            actionButtons: xt,
            joystickFixed: Gt,
            presence: ct,
            keyNames: ht,
            onScale: aj.onScale,
            onHidden: aj.onHidden,
            onReset: aj.onReset,
            locked: At,
            lockable: Kj,
            onLocked: qj,
            apiRef: st,
            onClose: ft
          }), (0, lt.jsx)(Sb, {
            safe: Wt.hudSafe,
            onCommit: tt => {
              tj((jt => (0, vt.Bb)(jt, Kt, tt)))
            },
            onPreview: tt => {
              var jt;
              null === (jt = st.current) || void 0 === jt || jt.setSafe(tt)
            }
          }), (0, lt.jsx)(It.e, {
            label: tt("hudLayout:snapCentre"),
            checked: jt.hudSnapCentre,
            onClick: tt => {
              (0, vt.hb)(tt)
            },
            circleInfoText: tt("hudLayout:snapCentreInfo")
          }), (0, lt.jsx)(ib, {
            ...aj
          }), (0, lt.jsx)(It.g, {
            label: tt("hudLayout:shape"),
            options: vt.J.map((jt => ({
              value: jt,
              label: tt(`hudLayout:shape_${jt}`)
            }))),
            value: jt.hudShape,
            onChange: tt => {
              tj((jt => ({
                ...jt,
                hudShape: tt
              }))), (0, Yt.reportAnalyticsClick)({
                id: "hud_layout.shape",
                value: tt
              })
            }
          }), (0, lt.jsx)(It.j, {
            name: tt("hudLayout:opacity"),
            min: vt.e,
            max: 1,
            step: .05,
            initValue: jt.hudKeyOpacity,
            format: tt => `${Math.round(100*tt)}%`,
            circleInfoText: tt("hudLayout:opacityInfo"),
            onChange: tt => {
              var jt;
              null === (jt = st.current) || void 0 === jt || jt.setKeyStyle({
                hudKeyOpacity: tt
              })
            },
            onChangeComplete: tt => {
              (0, vt.db)(tt), (0, Yt.reportAnalyticsClick)({
                id: "hud_layout.edit",
                value: "opacity"
              })
            }
          }), (0, lt.jsx)(nb, {
            colour: jt.hudKeyColour,
            previewApi: st
          })]
        }), (0, lt.jsx)(Ct.H, {
          className: "HudLayoutResetAll",
          analyticsClick: {
            id: "hud_layout.reset_all"
          },
          onClick: () => {
            !async function() {
              const tt = Mt.NotificationProvider.showPromptPopup({
                title: "hudLayout:resetAllTitle",
                subtitle: "hudLayout:resetAllSubtitle",
                confirmText: "hudLayout:resetAllConfirm",
                cancelText: "general:cancel",
                destructive: !0
              });
              !0 === await tt.getResult() && (0, vt.W)()
            }()
          },
          children: tt("hudLayout:resetAll")
        })]
      })
    }
    const cb = 350;
    const sb = [function() {
      const {
        t: tt
      } = (0, dt.J)(), [jt, bt] = (0, qt.useState)(!1), Kt = (0, qt.useRef)(null);
      return (0, qt.useEffect)((() => {
        var tt;
        jt && (null === (tt = Kt.current) || void 0 === tt || tt.scrollIntoView({
          block: "start",
          behavior: "smooth"
        }))
      }), [jt]), (0, lt.jsxs)("div", {
        className: "HudLayoutSection",
        children: [(0, lt.jsx)(Ht.b, {
          ref: Kt,
          icon: "arrows-up-down-left-right",
          title: tt("hudLayout:title"),
          sub: tt("hudLayout:entrySub"),
          expanded: jt,
          onClick: () => {
            bt(!jt)
          }
        }), jt && (0, lt.jsx)(Hb, {})]
      })
    }, function() {
      const {
        t: tt
      } = (0, dt.J)(), {
        gameState: jt
      } = (0, Jt.m)(["gameState"]), bt = (0, Nt.m)((0, Tt.h)("runningSpeed"), (0, Tt.h)("walkingSpeed")), qt = !(0, vt.t)((0, Ot.f)().hudElements, "sprint");
      return "inGame" !== jt || bt ? (0, lt.jsx)(It.e, {
        label: tt("touchSettings:sprintKey"),
        checked: qt,
        onClick: tt => {
          (0, vt._)("sprint", !tt), (0, Yt.reportAnalyticsClick)({
            id: "touch_settings.sprint_key",
            value: tt ? "show" : "hide"
          })
        },
        circleInfoText: tt("touchSettings:sprintKeyInfo")
      }) : null
    }, function() {
      const {
        t: tt
      } = (0, dt.J)(), {
        joystickMode: jt,
        touchSpeedCurve: bt,
        autorun: qt,
        jumpLock: Kt,
        touchEdgeGuard: Wt
      } = (0, Jt.m)(["clientEscMenuOptions"]).clientEscMenuOptions;
      return (0, lt.jsxs)(lt.Fragment, {
        children: [(0, lt.jsx)(It.g, {
          label: tt("settingsMenu:joystick"),
          options: zt.Eb.map((jt => ({
            value: jt,
            label: tt(Bt[jt])
          }))),
          value: jt,
          onChange: tt => {
            Jt.e.setClientEscMenuOptions({
              joystickMode: tt
            })
          },
          circleInfoText: tt("settingsMenu:joystickInfo")
        }), (0, lt.jsx)(It.e, {
          label: tt("settingsMenu:preciseWalking"),
          checked: bt,
          onClick: tt => {
            Jt.e.setClientEscMenuOptions({
              touchSpeedCurve: tt
            })
          },
          circleInfoText: tt("settingsMenu:preciseWalkingInfo")
        }), (0, lt.jsx)(It.e, {
          label: tt("settingsMenu:autoRun"),
          checked: qt,
          onClick: tt => {
            Jt.e.setClientEscMenuOptions({
              autorun: tt
            })
          },
          circleInfoText: tt("settingsMenu:autoRunInfo")
        }), (0, lt.jsx)(It.e, {
          label: tt("settingsMenu:jumpLock"),
          checked: Kt,
          onClick: tt => {
            Jt.e.setClientEscMenuOptions({
              jumpLock: tt
            })
          },
          circleInfoText: tt("settingsMenu:jumpLockInfo")
        }), (0, lt.jsx)(It.e, {
          label: tt("touchSettings:stopAtEdges"),
          checked: Wt,
          onClick: tt => {
            Jt.e.setClientEscMenuOptions({
              touchEdgeGuard: tt
            })
          },
          circleInfoText: tt("touchSettings:stopAtEdgesInfo")
        })]
      })
    }, function() {
      return (0, lt.jsx)(Rt.d, {})
    }, function() {
      const {
        t: tt
      } = (0, dt.J)(), {
        clientEscMenuOptions: jt
      } = (0, Jt.m)(["clientEscMenuOptions"]);
      return (0, St.b)() ? (0, lt.jsx)(It.e, {
        label: tt("settingsMenu:vibration"),
        checked: jt.vibration,
        onClick: tt => {
          Jt.e.setClientEscMenuOptions({
            vibration: tt
          })
        },
        circleInfoText: tt("settingsMenu:vibrationInfo")
      }) : null
    }];

    function mb() {
      return (0, lt.jsx)(lt.Fragment, {
        children: sb.map(((tt, jt) => (0, lt.jsx)(tt, {}, jt)))
      })
    }
    var eb = bt(9947),
      Ub = bt(9940),
      Gb = bt(1814);

    function xb() {
      const {
        t: tt
      } = (0, dt.J)(), jt = (0, eb.p)(), bt = Ub.i.filter((tt => void 0 !== jt[tt])).length;
      return (0, lt.jsx)("div", {
        className: "ControlsContainer QuickChatPhrasesSection",
        children: (0, lt.jsxs)(ub, {
          title: tt("quickChat:settingsTitle"),
          defaultOpen: !1,
          children: [Ub.i.map(((tt, bt) => (0, lt.jsx)(hb, {
            phraseKey: tt,
            number: bt + 1,
            custom: jt[tt]
          }, tt))), bt > 1 && (0, lt.jsx)(Ct.H, {
            className: "QuickChatPhrasesResetAll",
            onClick: eb.g,
            children: tt("quickChat:resetAll")
          })]
        })
      })
    }

    function hb(tt) {
      let {
        phraseKey: jt,
        number: bt,
        custom: Kt
      } = tt;
      const {
        t: Wt
      } = (0, dt.J)(), Dt = Wt(jt), Qt = null !== Kt && void 0 !== Kt ? Kt : Dt, Jt = (0, qt.useRef)(null);
      return (0, qt.useEffect)((() => {
        const tt = Jt.current;
        return () => {
          var bt;
          tt && (null !== (bt = (0, eb.d)()[jt]) && void 0 !== bt ? bt : Dt) === Qt && (0, eb.m)(jt, tt.value, Dt)
        }
      }), [jt, Dt, Qt]), (0, lt.jsxs)("div", {
        className: "ControlRow QuickChatPhraseRow",
        children: [(0, lt.jsx)(Gb.c, {
          domRef: Jt,
          className: "QuickChatPhraseInput",
          defaultValue: Qt,
          maxLength: jj.dd,
          ariaLabel: Wt("quickChat:phraseNumber", {
            number: bt
          }),
          onEnter: () => {
            var tt;
            null === (tt = Jt.current) || void 0 === tt || tt.blur()
          },
          onBlur: () => {
            var tt;
            const bt = Jt.current;
            bt && ((0, eb.m)(jt, bt.value, Dt), bt.value = null !== (tt = (0, eb.d)()[jt]) && void 0 !== tt ? tt : Dt)
          }
        }, Qt), (0, lt.jsx)(Ct.P, {
          className: "QuickChatPhraseReset",
          disabled: void 0 === Kt,
          ariaLabel: Wt("quickChat:resetPhrase", {
            number: bt
          }),
          onClick: () => {
            (0, eb.k)(jt)
          },
          children: (0, lt.jsx)(st.d, {
            name: "rotate-left"
          })
        })]
      })
    }
    var Zb = bt(5092);

    function Pb() {
      const {
        t: tt
      } = (0, dt.J)(), {
        isTouchScreen: jt,
        clientEscMenuOptions: bt,
        gameState: Wt
      } = (0, Jt.m)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), Dt = (0, Tt.h)("ezBridging"), Qt = (0, Tt.h)("ezTowering"), ot = "inGame" !== Wt || !0 === Dt, rt = (0, nt.g)(), Rt = null !== rt && ("inGame" !== Wt || !0 === Qt), [, zt] = (0, qt.useReducer)((tt => tt + 1), 0), Bt = (0, it.g)(), [Yt, Nt] = (0, qt.useState)(Zb.g);
      return (0, lt.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [Bt && (0, lt.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, lt.jsx)("div", {
            children: tt("controller:settingsControlsNote")
          }), (0, lt.jsx)(Ct.P, {
            onClick: () => {
              Jt.e.set({
                openSettingsCategory: "controller"
              })
            },
            children: tt("controller:settingsOpenController")
          })]
        }), (0, Vt.isTouchscreen)() && !(0, Vt.isMobile)() ? (0, lt.jsx)(lt.Fragment, {
          children: (0, lt.jsx)(It.e, {
            label: tt("settingsMenu:useTouchControls"),
            checked: Yt,
            onClick: tt => {
              (0, Zb.d)(tt), Nt(tt)
            }
          })
        }) : null, jt && (0, lt.jsx)(mb, {}), (jt || Bt) && (0, lt.jsx)(xb, {}), ot && (0, lt.jsx)(It.e, {
          label: tt("settingsMenu:ezBridging"),
          checked: bt.ezBridging,
          onClick: tt => {
            Jt.e.setClientEscMenuOptions({
              ezBridging: tt
            })
          },
          circleInfoText: tt("settingsMenu:ezBridgingInfo")
        }), Rt && (0, lt.jsx)(It.e, {
          label: tt("settingsMenu:ezTowering"),
          checked: bt.ezTowering,
          onClick: tt => {
            Jt.e.setClientEscMenuOptions({
              ezTowering: tt
            })
          },
          circleInfoText: tt("jump" === rt ? "ezTowering:jumpInfo" : "settingsMenu:ezToweringInfo")
        }), (0, lt.jsx)(It.e, {
          label: tt("settingsMenu:crouchToggle"),
          checked: bt.crouchIsToggle,
          onClick: tt => {
            Jt.e.setClientEscMenuOptions({
              crouchIsToggle: tt
            })
          },
          circleInfoText: tt("settingsMenu:crouchToggleInfo")
        }), (0, lt.jsx)(It.e, {
          label: tt("settingsMenu:hideUiToggle"),
          checked: bt.hideUiIsToggle,
          onClick: tt => {
            Jt.e.setClientEscMenuOptions({
              hideUiIsToggle: tt
            })
          },
          circleInfoText: tt("settingsMenu:hideUiToggleInfo")
        }), "mouseOnly" !== (0, pt.b)() && (0, lt.jsx)(It.j, {
          name: tt("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: bt.touchscreenSensitivity,
          onChange: tt => {
            Jt.e.setClientEscMenuOptions({
              touchscreenSensitivity: tt
            })
          }
        }), !(0, Vt.isMobile)() && (0, lt.jsx)(It.j, {
          name: tt("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: bt.mouseSensitivity,
          onChange: tt => {
            Jt.e.setClientEscMenuOptions({
              mouseSensitivity: tt
            })
          }
        }), !(0, Vt.isMobile)() && (0, lt.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, lt.jsx)("div", {
            className: "SliderText",
            children: tt("settingsMenu:keyBindings")
          }), Kt.g.map((jt => (0, lt.jsx)(ub, {
            title: tt(jt.name.translationKey, jt.name.params),
            defaultOpen: Kt.k.has(jt.id),
            children: jt.actions.map((tt => (0, lt.jsx)(gb, {
              noaAction: tt,
              forceUpdate: zt,
              clashesWith: jt.clashesWith,
              showPadGlyph: Bt
            }, tt)))
          }, jt.name.translationKey))), (0, lt.jsx)(Ct.H, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, Kt.J)(), zt()
            },
            children: tt("controls:resetBindings")
          })]
        })]
      })
    }

    function ub(tt) {
      let {
        title: jt,
        defaultOpen: bt,
        children: dt
      } = tt;
      const [Kt, Wt] = (0, qt.useState)(bt);
      return (0, lt.jsxs)("div", {
        className: Qt()("ControlsSection", {
          Collapsed: !Kt
        }),
        children: [(0, lt.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            Wt(!Kt)
          },
          children: [(0, lt.jsx)("div", {
            className: "ControlsSectionTitle",
            children: jt
          }), (0, lt.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), Kt && (0, lt.jsx)("div", {
          className: "ControlsSectionRows",
          children: dt
        })]
      })
    }

    function gb(tt) {
      let {
        noaAction: jt,
        forceUpdate: bt,
        clashesWith: Dt,
        showPadGlyph: Jt
      } = tt;
      const {
        t: Vt
      } = (0, dt.J)(), pt = (0, rt.d)(jt), [It, Tt] = (0, qt.useState)(!1), [nt, it] = (0, qt.useState)("controls:clickToEnterNewBinding"), [Rt, zt] = (0, qt.useState)(null), [Bt, Yt] = (0, qt.useState)(null), Nt = (0, qt.useRef)(null);
      (0, qt.useEffect)((() => {
        It && Nt.current && Nt.current.focus()
      }), [It]);
      const vt = Kt.y[jt].filter((tt => Wt.j[tt]));
      let Ot = null;
      const St = [],
        Mt = Dt.flatMap((tt => {
          var jt, bt;
          return null !== (jt = null === (bt = Kt.g.find((jt => jt.id === tt))) || void 0 === bt ? void 0 : bt.actions) && void 0 !== jt ? jt : []
        }));
      for (const dt of Mt) {
        if (dt === jt) continue;
        const tt = Kt.y[dt];
        for (const jt of tt) vt.includes(jt) && St.push(Vt(Kt.A[dt].translationKey, Kt.A[dt].params))
      }
      St.length > 0 && (Ot = Vt("controls:sharedBindingsWarning") + " ", Ot += St.join(", "));
      const Ht = () => {
          Tt(!1), zt(null), it("controls:clickToEnterNewBinding"), Yt(null)
        },
        ct = () => "BindingInput_" + jt;
      return (0, lt.jsxs)("div", {
        className: Qt()("ControlRow", {
          WarningBorder: null !== Ot
        }),
        children: [(0, lt.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, lt.jsxs)("div", {
            className: "ControlName",
            children: [Vt(Kt.A[jt].translationKey, Kt.A[jt].params), Jt && pt && (0, lt.jsx)(ot.c, {
              glyph: pt,
              className: "ControlPadGlyph"
            })]
          }), (0, lt.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, lt.jsxs)("div", {
              className: "ControlBindingsList",
              children: [vt.map((tt => (0, lt.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, lt.jsx)("div", {
                  children: (0, Kt.p)(tt)
                }), (0, lt.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const dt = (0, Kt.C)(jt, tt);
                    dt.isError() ? Yt(dt.asError().message) : Yt(null), bt()
                  },
                  children: "\xd7"
                })]
              }, tt))), !It && (0, lt.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                onClick: () => {
                  Tt(!0), Yt(null)
                },
                children: (0, lt.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), It && (0, lt.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, lt.jsxs)("div", {
                className: "InputContainer",
                children: [(0, lt.jsx)("div", {
                  className: "InputOverlay",
                  children: Rt ? (0, Kt.p)(Rt) : (0, lt.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: Vt(nt)
                  })
                }), (0, lt.jsx)("input", {
                  ref: Nt,
                  id: ct(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: tt => {
                    if ("Escape" === tt.code) return Ht(), tt.preventDefault(), void tt.stopPropagation();
                    const jt = tt.code;
                    Wt.e.includes(jt) ? (Yt(null), zt(jt)) : (Yt("controls:keyIsReserved"), zt(null)), tt.preventDefault(), tt.stopPropagation()
                  },
                  onMouseDown: tt => {
                    const jt = "Mouse" + (tt.button + 1);
                    document.activeElement && document.activeElement.id === ct() ? Wt.e.includes(jt) ? (Yt(null), zt(jt)) : (Yt("controls:keyIsReserved"), zt(null)) : it("controls:enterNewBinding"), tt.stopPropagation()
                  },
                  onBlur: () => {
                    it("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, lt.jsx)(Ct.f, {
                onPointerDown: tt => {
                  tt.preventDefault()
                },
                onClick: () => {
                  (0, Kt.e)(jt, Rt), bt(), Ht()
                },
                className: "ControlBindingAddButton",
                disabled: null === Rt,
                children: Vt("general:add")
              }), (0, lt.jsx)("div", {
                className: "ControlBindingAddCancel",
                onClick: () => {
                  Ht()
                },
                children: "\xd7"
              })]
            }), Bt && (0, lt.jsx)("div", {
              className: "ControlBindingError",
              children: Vt(Bt)
            })]
          })]
        }), Ot && (0, lt.jsx)("div", {
          className: "ControlRowWarning",
          children: Ot
        })]
      })
    }
  },
  10055: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Wt
    });
    var dt = bt(44),
      qt = bt(1434),
      Kt = bt(1317);
    const Wt = (0, dt.forwardRef)((function(tt, jt) {
      let {
        icon: bt,
        title: dt,
        sub: Wt,
        expanded: Dt,
        onClick: Qt
      } = tt;
      return (0, Kt.jsxs)("button", {
        ref: jt,
        type: "button",
        className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
        "aria-expanded": Dt,
        onClick: Qt,
        children: [(0, Kt.jsx)(qt.d, {
          name: bt,
          className: "FeaturedSettingsEntryIcon"
        }), (0, Kt.jsxs)("span", {
          className: "FeaturedSettingsEntryText",
          children: [(0, Kt.jsx)("span", {
            className: "FeaturedSettingsEntryTitle",
            children: dt
          }), (0, Kt.jsx)("span", {
            className: "FeaturedSettingsEntrySub",
            children: Wt
          })]
        }), (0, Kt.jsx)("span", {
          className: "FeaturedSettingsEntryChevron",
          children: "\u25be"
        })]
      })
    }))
  },
  10092: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Wt
    });
    var dt = bt(1116),
      qt = bt.n(dt),
      Kt = bt(1317);

    function Wt(tt) {
      let {
        label: jt,
        value: bt,
        swatches: dt,
        customLabel: Wt,
        onChange: Dt
      } = tt;
      const Qt = !dt.some((tt => tt.colour === bt));
      return (0, Kt.jsxs)("div", {
        className: "SettingBox SettingsColourRow",
        children: [(0, Kt.jsx)("div", {
          className: "SliderText",
          children: jt
        }), (0, Kt.jsxs)("div", {
          className: "SettingsSwatches",
          role: "radiogroup",
          "aria-label": jt,
          children: [dt.map((tt => (0, Kt.jsx)("button", {
            type: "button",
            role: "radio",
            "aria-checked": tt.colour === bt,
            "aria-label": tt.label,
            "data-pad-focusable": !0,
            className: qt()("SettingsSwatch", {
              Selected: tt.colour === bt
            }),
            style: {
              background: tt.colour
            },
            onClick: () => {
              Dt(tt.colour)
            }
          }, tt.colour))), (0, Kt.jsx)("label", {
            className: qt()("SettingsSwatch SettingsSwatchCustom", {
              Selected: Qt
            }),
            style: Qt ? {
              background: bt
            } : void 0,
            title: Wt,
            "data-pad-focusable": !0,
            children: (0, Kt.jsx)("input", {
              type: "color",
              "aria-label": Wt,
              value: bt,
              onChange: tt => {
                Dt(tt.target.value)
              }
            })
          })]
        })]
      })
    }
  },
  9826: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => rt,
      i: () => ot,
      j: () => Jt,
      m: () => it,
      n: () => Rt,
      q: () => pt
    });
    var dt = bt(1799),
      qt = bt(1882);
    const Kt = tt => tt >= 56320 && tt <= 57343,
      Wt = tt => tt >= 55296 && tt <= 56319,
      Dt = (tt, jt) => jt >= 2 && Kt(tt.charCodeAt(jt - 1)) && Wt(tt.charCodeAt(jt - 2)) ? jt - 2 : Math.max(0, jt - 1),
      Qt = (tt, jt) => {
        let bt;
        var dt, qt;
        return bt = tt.start !== tt.end ? jt < 0 ? tt.start : tt.end : jt < 0 ? Dt(tt.value, tt.start) : (dt = tt.value, (qt = tt.start) + 1 < dt.length && Wt(dt.charCodeAt(qt)) && Kt(dt.charCodeAt(qt + 1)) ? qt + 2 : Math.min(dt.length, qt + 1)), {
          value: tt.value,
          start: bt,
          end: bt
        }
      },
      Ct = ["text", "search", "url", "email", "tel", "password", "number"],
      Jt = tt => !(!(0, qt.d)(tt) || tt.isContentEditable || tt.hasAttribute("data-pad-no-osk")) && (tt instanceof HTMLTextAreaElement || tt instanceof HTMLInputElement && Ct.includes(tt.type)),
      Vt = tt => null !== tt.selectionStart,
      pt = tt => {
        var jt, bt;
        const {
          value: dt
        } = tt;
        return {
          value: dt,
          start: null !== (jt = tt.selectionStart) && void 0 !== jt ? jt : dt.length,
          end: null !== (bt = tt.selectionEnd) && void 0 !== bt ? bt : dt.length
        }
      },
      It = (tt, jt, bt) => {
        if (tt.readOnly) return;
        const qt = tt instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(qt, "value").set.call(tt, jt.value), Vt(tt) && tt.setSelectionRange(jt.start, jt.end), (0, dt.h)(tt, new InputEvent("input", {
          bubbles: !0,
          inputType: bt
        }))
      };
    let Tt = !1;
    const nt = (tt, jt) => !!document.execCommand(tt, !1, jt) || (Tt || (Tt = !0, console.warn(`execCommand("${tt}") failed; the on-screen keyboard is setting the value directly`)), !1),
      ot = (tt, jt) => {
        nt("insertText", jt) || It(tt, function(tt, jt) {
          let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
          const dt = tt.value.slice(0, tt.start),
            qt = tt.value.slice(tt.end);
          let Kt = bt < 0 ? jt.length : Math.max(0, bt - dt.length - qt.length);
          Kt > 0 && Kt < jt.length && Wt(jt.charCodeAt(Kt - 1)) && Kt--;
          const Dt = jt.slice(0, Kt),
            Qt = dt.length + Dt.length;
          return {
            value: dt + Dt + qt,
            start: Qt,
            end: Qt
          }
        }(pt(tt), jt, tt.maxLength), "insertText")
      },
      rt = tt => {
        nt("delete") || It(tt, (tt => {
          const jt = tt.start === tt.end ? Dt(tt.value, tt.start) : tt.start;
          return {
            value: tt.value.slice(0, jt) + tt.value.slice(tt.end),
            start: jt,
            end: jt
          }
        })(pt(tt)), "deleteContentBackward")
      },
      it = (tt, jt) => {
        if (!Vt(tt)) return;
        const bt = Qt(pt(tt), jt);
        tt.setSelectionRange(bt.start, bt.end)
      },
      Rt = tt => {
        Vt(tt) && 0 === tt.selectionStart && 0 === tt.selectionEnd && tt.setSelectionRange(tt.value.length, tt.value.length)
      }
  },
  10002: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Qt
    });
    var dt = bt(16),
      qt = bt(2285),
      Kt = bt(1461),
      Wt = bt(1490),
      Dt = bt(4988);
    const Qt = async () => {
      if ((0, Wt.i)()) {
        if (!0 !== await Kt.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            destructive: !0
          }).getResult() || "inGame" !== dt.e.get("gameState")) return
      }
      const tt = await (0, Dt.c)();
      "stay" !== tt && "inGame" === dt.e.get("gameState") && ("save" === tt && (0, Dt.f)(), (0, qt.e)())
    }
  },
  10004: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Qt,
      e: () => Kt,
      g: () => Wt,
      j: () => qt,
      n: () => Dt
    });
    var dt = bt(2087);
    const qt = "controllerPadShopOpen",
      Kt = tt => dt.f.includes(tt),
      Wt = tt => Object.values(tt).some((tt => !1 !== tt.canBuy && !tt.isRewardedAd)),
      Dt = (tt, jt, bt) => {
        var dt, qt, Wt, Dt;
        const Qt = tt.filter((tt => !Kt(tt))),
          Ct = null !== jt && tt.includes(jt) ? jt : null;
        return null !== Ct && !Kt(Ct) && bt(Ct) ? Ct : null !== (dt = null !== (qt = null !== (Wt = null !== (Dt = Qt.find(bt)) && void 0 !== Dt ? Dt : Qt[0]) && void 0 !== Wt ? Wt : Ct) && void 0 !== qt ? qt : tt[0]) && void 0 !== dt ? dt : null
      },
      Qt = tt => tt.userInput || tt.isRewardedAd || "boolean" === typeof tt.isSelected ? null : JSON.stringify([tt.image, tt.cost, tt.currency, tt.amount, tt.customTitle, tt.buyButtonText, tt.description, tt.canBuy])
  },
  10026: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Ct,
      g: () => Jt
    });
    var dt = bt(44),
      qt = bt(1539),
      Kt = bt(2141),
      Wt = bt(1511),
      Dt = bt(1530),
      Qt = bt(1317);
    const Ct = () => {
        const tt = (0, Wt.v)();
        if ((0, dt.useEffect)((() => {
            (0, Wt.l)()
          }), []), !tt) return null;
        const {
          ControllerCategory: jt
        } = tt;
        return (0, Qt.jsx)(Dt.c, {
          children: (0, Qt.jsx)(jt, {})
        })
      },
      Jt = () => {
        var tt;
        const jt = (0, Wt.v)(),
          [, bt] = (0, dt.useReducer)((tt => tt + 1), 0);
        return (0, qt.g)(Kt.b, bt), null !== (tt = null === jt || void 0 === jt ? void 0 : jt.hasActivePad()) && void 0 !== tt && tt
      }
  },
  9816: (tt, jt, bt) => {
    bt.d(jt, {
      A: () => Bt,
      B: () => Yt,
      E: () => ot,
      F: () => Qt,
      I: () => Jt,
      b: () => rt,
      e: () => vt,
      f: () => lt,
      j: () => zt,
      k: () => Tt,
      m: () => nt,
      n: () => pt,
      p: () => It,
      s: () => Nt,
      u: () => Ct,
      x: () => Ot
    });
    var dt = bt(19),
      qt = bt(1799),
      Kt = bt(9820),
      Wt = bt(9826),
      Dt = bt(3283);
    const Qt = tt => (0, Wt.j)(tt),
      Ct = tt => {
        const jt = tt.getBoundingClientRect();
        return {
          x: jt.left + jt.width / 2,
          y: jt.top + jt.height / 2
        }
      },
      Jt = (tt, jt, bt) => ({
        bubbles: !0,
        cancelable: !0,
        composed: !0,
        view: window,
        clientX: tt.x,
        clientY: tt.y,
        screenX: tt.x,
        screenY: tt.y,
        button: jt,
        buttons: bt,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: !0
      }),
      Vt = (tt, jt) => {
        (0, qt.h)(tt, jt)
      },
      pt = function(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const dt = 0 === bt ? 1 : 2;
        Vt(tt, new PointerEvent("pointerdown", Jt(jt, bt, dt))), Vt(tt, new MouseEvent("mousedown", Jt(jt, bt, dt)))
      },
      It = function(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        Vt(tt, new PointerEvent("pointerup", Jt(jt, bt, 0))), Vt(tt, new MouseEvent("mouseup", Jt(jt, bt, 0)))
      },
      Tt = function(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        pt(tt, jt, bt), It(tt, jt, bt), Vt(tt, 0 === bt ? new MouseEvent("click", Jt(jt, 0, 0)) : new MouseEvent("contextmenu", Jt(jt, 2, 0)))
      },
      nt = function(tt, jt, bt) {
        let {
          leaveBelow: dt = null,
          enterBelow: qt = null
        } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        if (tt !== jt) {
          if (null !== tt && void 0 !== tt && tt.isConnected) {
            const qt = {
              ...Jt(bt, 0, 0),
              relatedTarget: jt
            };
            Vt(tt, new PointerEvent("pointerout", qt)), Vt(tt, new MouseEvent("mouseout", qt));
            const Kt = tt => !!jt && tt.contains(jt) || !!dt && tt.contains(dt);
            for (let jt = tt; jt && !Kt(jt); jt = jt.parentElement) Vt(jt, new PointerEvent("pointerleave", {
              ...qt,
              bubbles: !1
            })), Vt(jt, new MouseEvent("mouseleave", {
              ...qt,
              bubbles: !1
            }))
          }
          if (jt) {
            const dt = {
              ...Jt(bt, 0, 0),
              relatedTarget: tt
            };
            Vt(jt, new PointerEvent("pointerover", dt)), Vt(jt, new MouseEvent("mouseover", dt));
            const Kt = [],
              Wt = jt => !(null === tt || void 0 === tt || !tt.isConnected) && jt.contains(tt) || !!qt && jt.contains(qt);
            for (let tt = jt; tt && !Wt(tt); tt = tt.parentElement) Kt.push(tt);
            for (const tt of Kt.reverse()) Vt(tt, new PointerEvent("pointerenter", {
              ...dt,
              bubbles: !1
            })), Vt(tt, new MouseEvent("mouseenter", {
              ...dt,
              bubbles: !1
            }));
            Vt(jt, new PointerEvent("pointermove", Jt(bt, 0, 0))), Vt(jt, new MouseEvent("mousemove", Jt(bt, 0, 0)))
          }
        } else jt && (Vt(jt, new PointerEvent("pointermove", Jt(bt, 0, 0))), Vt(jt, new MouseEvent("mousemove", Jt(bt, 0, 0))))
      },
      ot = tt => {
        dt.k.kC(Kt.f, tt)
      },
      rt = tt => {
        if (Qt(tt)) return void ot(tt);
        const jt = tt.hasAttribute("data-pad-focusable") ? tt.querySelector("a[href]") : null,
          bt = null !== jt && void 0 !== jt ? jt : tt;
        Tt(bt, Ct(bt))
      },
      it = ".Dropdown-root.is-open",
      Rt = tt => {
        const jt = tt.querySelector(".Dropdown-control");
        return rt(jt), jt
      },
      zt = tt => {
        var jt;
        const bt = null !== (jt = tt.closest(it)) && void 0 !== jt ? jt : tt.querySelector(it);
        return bt ? Rt(bt) : null
      },
      lt = tt => {
        for (const jt of document.querySelectorAll(it)) jt.contains(tt) || Rt(jt)
      },
      Bt = tt => null !== tt.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
      Yt = tt => {
        const jt = tt ? document.elementFromPoint(tt.x, tt.y) : null;
        return !(null === jt || void 0 === jt || !jt.closest("[data-pad-repeat]"))
      },
      Nt = tt => {
        var jt;
        return null !== (jt = [...tt.querySelectorAll("[data-pad-back]")].find(Dt.r)) && void 0 !== jt ? jt : null
      },
      vt = tt => {
        const jt = Nt(tt);
        return !!jt && (rt(jt), !0)
      },
      Ot = tt => {
        var jt, bt, dt, qt;
        return null !== (jt = null !== (bt = null !== (dt = tt.getAttribute("data-pad-key")) && void 0 !== dt ? dt : tt.getAttribute("href")) && void 0 !== bt ? bt : null === (qt = tt.querySelector("a[href]")) || void 0 === qt ? void 0 : qt.getAttribute("href")) && void 0 !== jt ? jt : null
      }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);