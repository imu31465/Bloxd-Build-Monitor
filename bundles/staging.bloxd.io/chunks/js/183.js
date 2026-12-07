export const id = 183;
export const ids = [183];
export const modules = {
  11056: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => rb
    });
    var Yb = Qb(23),
      Vb = Qb(1477),
      Hb = Qb(7026),
      Sb = Qb(1569);

    function rb(bb) {
      let {
        note: Lb
      } = bb;
      const {
        t: Qb
      } = (0, Vb.F)(), {
        clientEscMenuOptions: rb
      } = (0, Yb.m)(["clientEscMenuOptions"]);
      return (0, Sb.jsx)(Hb.c, {
        label: Qb("touchSettings:actionButtons"),
        checked: rb.touchActionButtons,
        onClick: bb => {
          Yb.c.setClientEscMenuOptions({
            touchActionButtons: bb
          })
        },
        circleInfoText: Qb("touchSettings:actionButtonsInfo"),
        note: Lb
      })
    }
  },
  11046: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => uQ,
      f: () => qQ
    });
    var Yb = Qb(1477),
      Vb = Qb(73),
      Hb = Qb(2383),
      Sb = Qb(2395),
      rb = Qb(1385),
      fb = Qb.n(rb),
      mb = Qb(1811),
      Ab = Qb(23),
      Fb = Qb(111),
      wb = Qb(787),
      Xb = Qb(7026),
      Gb = Qb(3813),
      Tb = Qb(967),
      kb = Qb(2404),
      ib = Qb(2407),
      ab = Qb(11051),
      lb = Qb(11056),
      Nb = Qb(430),
      sb = Qb(1569);
    const xb = {
      floating: "settingsMenu:joystickFloating",
      fixed_shown: "settingsMenu:joystickFixed",
      fixed_hidden: "settingsMenu:joystickHidden"
    };
    var zb = Qb(1852),
      Pb = Qb(11061),
      gb = Qb(3879),
      Jb = Qb(3954);
    var eb = Qb(11067);
    var Kb = Qb(1694),
      pb = Qb(11072),
      Mb = Qb(1763),
      ob = Qb(1729),
      jb = Qb(11077);

    function Ib(bb) {
      let {
        className: Lb,
        keepPlace: Qb
      } = bb;
      return Qb ? (0, sb.jsx)("div", {
        className: fb()(Lb, "Placeholder")
      }) : null
    }

    function Eb(bb) {
      let {
        id: Lb,
        elements: Qb,
        actionButtons: Vb,
        keyNames: Hb,
        className: Sb,
        keepPlace: rb,
        onHidden: fb
      } = bb;
      const {
        t: Ab
      } = (0, Yb.F)();
      if (!jb.d[Lb].hide) return (0, sb.jsx)(Ib, {
        className: Sb,
        keepPlace: rb
      });
      const Fb = (0, gb.t)(Qb, Lb);
      return (0, sb.jsx)(mb.ab, {
        className: Sb,
        ariaLabel: Ab(Fb ? "hudLayout:showElement" : "hudLayout:hideElement", {
          name: (0, jb.s)(Lb, Vb, Ab, Hb)
        }),
        pressed: !Fb,
        onClick: () => {
          fb(Lb, !Fb)
        },
        children: (0, sb.jsx)(ob.b, {
          name: Fb ? "eye-slash" : "eye"
        })
      })
    }

    function Ob(bb) {
      let {
        id: Lb,
        elements: Qb,
        actionButtons: Vb,
        keyNames: Hb,
        className: Sb,
        keepPlace: rb,
        onlyWhenMoved: fb,
        locked: Ab,
        onReset: Fb
      } = bb;
      const {
        t: wb
      } = (0, Yb.F)(), Xb = jb.d[Lb], Gb = (0, gb.M)(Qb[Lb]);
      return !Xb.move && !Xb.scale || fb && Gb ? (0, sb.jsx)(Ib, {
        className: Sb,
        keepPlace: rb
      }) : (0, sb.jsx)(mb.ab, {
        className: Sb,
        disabled: Gb || Ab,
        ariaLabel: wb("hudLayout:resetElement", {
          name: (0, jb.s)(Lb, Vb, wb, Hb)
        }),
        analyticsClick: {
          id: "hud_layout.reset_element",
          value: Lb
        },
        onClick: bb => {
          fb && Cb(bb.currentTarget), Fb(Lb)
        },
        children: (0, sb.jsx)(ob.b, {
          name: "rotate-left"
        })
      })
    }

    function Bb(bb) {
      let {
        id: Lb,
        actionButtons: Qb,
        keyNames: Vb,
        className: Hb,
        keepPlace: Sb,
        locked: rb,
        lockable: fb,
        onLocked: Ab
      } = bb;
      const {
        t: Fb
      } = (0, Yb.F)();
      return fb || rb ? (0, sb.jsx)(mb.ab, {
        className: Hb,
        ariaLabel: Fb(rb ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
          name: (0, jb.s)(Lb, Qb, Fb, Vb)
        }),
        pressed: rb,
        active: rb,
        analyticsClick: {
          id: "hud_layout.edit",
          value: `${rb?"unlock":"lock"}:${Lb}`
        },
        onClick: () => {
          Ab(Lb, !rb)
        },
        children: (0, sb.jsx)(ob.b, {
          name: rb ? "lock" : "lock-open"
        })
      }) : (0, sb.jsx)(Ib, {
        className: Hb,
        keepPlace: Sb
      })
    }

    function hb(bb) {
      let {
        className: Lb,
        open: Qb,
        name: Vb,
        onToggle: Hb
      } = bb;
      const {
        t: Sb
      } = (0, Yb.F)();
      return (0, sb.jsx)(mb.ab, {
        className: Lb,
        ariaLabel: Sb(Qb ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
          name: Vb
        }),
        pressed: Qb,
        analyticsClick: {
          id: "hud_layout.children",
          value: Qb ? "close" : "open"
        },
        onClick: () => {
          Hb(!Qb)
        },
        children: (0, sb.jsx)(ob.b, {
          name: Qb ? "angle-up" : "angle-down"
        })
      })
    }

    function tb(bb, Lb) {
      var Qb;
      bb.contains(document.activeElement) && Lb.focus({
        preventScroll: !0
      }), null === (Qb = (0, Mb.d)()) || void 0 === Qb || Qb.handOverPadFocus(bb, Lb)
    }

    function Cb(bb) {
      const Lb = bb.closest("[data-hud-row]"),
        Qb = null === Lb || void 0 === Lb ? void 0 : Lb.querySelector(".HudElementRowName");
      return !(!Lb || !Qb) && (tb(Lb, Qb), !0)
    }
    const qb = "button:not(:disabled), [role=button]:not([aria-disabled='true'])";

    function ub(bb, Lb) {
      return "joystick" === bb && !Lb
    }

    function cb() {
      const {
        t: bb
      } = (0, Yb.F)();
      return (0, sb.jsx)(mb.ab, {
        className: "HudFixJoystickButton",
        analyticsClick: {
          id: "hud_layout.fix_joystick"
        },
        onClick: bb => {
          const Lb = bb.currentTarget;
          if (!Cb(Lb)) {
            const bb = function(bb) {
              var Lb, Qb;
              const Yb = [bb.previousElementSibling, bb.nextElementSibling].find((bb => bb instanceof HTMLElement && bb.matches(qb)));
              return null !== (Lb = null !== Yb && void 0 !== Yb ? Yb : null === (Qb = bb.closest(".HudLayoutSidePanel, .HudFullScreenToolbar")) || void 0 === Qb ? void 0 : Qb.querySelector(`:is(${qb}):not(.HudFixJoystickButton)`)) && void 0 !== Lb ? Lb : null
            }(Lb);
            bb && tb(Lb, bb)
          }
          Ab.c.setClientEscMenuOptions({
            joystickMode: "fixed_shown"
          })
        },
        children: bb("hudLayout:fixJoystick")
      })
    }
    var yb = Qb(90),
      Wb = Qb(1551),
      Db = Qb(4409),
      Ub = Qb(4805),
      Zb = Qb(11082),
      nb = Qb(11089),
      vb = Qb(3945),
      Rb = Qb(3961),
      db = Qb(5228),
      bL = Qb(445),
      LL = Qb(11093);
    const QL = bb => ({
      [jb.c]: bb
    });

    function YL(bb) {
      let {
        id: Lb,
        slot: Qb,
        icon: Yb,
        label: Hb,
        hidden: Sb,
        className: rb,
        face: mb
      } = bb;
      const Ab = (0, Vb.useRef)(null);
      return (0, Vb.useLayoutEffect)((() => {
        mb && Ab.current && (0, LL.n)(Ab.current, mb)
      }), [mb]), (0, sb.jsxs)("div", {
        className: fb()("TouchKeyHit", `TouchSlot${Qb}`, rb, {
          HudPreviewGhost: Sb.has(Lb)
        }),
        ...QL(Lb),
        children: [mb && (0, sb.jsx)("div", {
          ref: Ab,
          className: fb()("TouchKey", {
            Labelled: mb.classList.contains("Labelled")
          })
        }), !mb && (0, sb.jsxs)("div", {
          className: fb()("TouchKey", {
            Labelled: void 0 !== Hb
          }),
          children: [Yb && (0, sb.jsx)(ob.b, {
            name: Yb
          }), void 0 !== Hb && (0, sb.jsx)("span", {
            className: "TouchKeyLabel",
            children: Hb
          })]
        })]
      })
    }

    function VL(bb) {
      let {
        item: Lb,
        selected: Qb
      } = bb;
      const Yb = (0, Vb.useRef)(null);
      return (0, Vb.useLayoutEffect)((() => {
        Yb.current && (0, LL.n)(Yb.current, Lb)
      }), [Lb]), (0, sb.jsx)("div", {
        ref: Yb,
        className: fb()("InvenItem", {
          Selected: Qb
        })
      })
    }
    const HL = {
        emotes: "face-smile",
        perspective: "video",
        scoreboard: "list",
        tasks: "bars",
        cosmetics: "shirt",
        invite: "user-plus",
        settings: "gear"
      },
      SL = bb => void 0 === bb ? {} : {
        style: {
          "--parked": bb
        }
      };

    function rL(bb) {
      let {
        id: Lb,
        hidden: Qb,
        parked: Yb,
        unslotted: Vb = !1
      } = bb;
      return (0, sb.jsx)("div", {
        className: fb()("TopRightIcon", Rb.j[Lb], {
          HudPreviewGhost: Qb.has(Lb),
          [vb.d]: void 0 !== Yb,
          [vb.g]: Vb
        }),
        ...SL(Yb),
        children: (0, sb.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          ...QL(Lb),
          children: (0, sb.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, sb.jsx)(ob.b, {
              name: HL[Lb]
            })
          })
        })
      })
    }

    function fL(bb) {
      let {
        portraitPhone: Lb,
        icons: Qb,
        pinnedIcons: Yb,
        hidden: Hb,
        moved: Sb,
        trayState: rb
      } = bb;
      const mb = Lb ? (0, vb.N)(Qb) : [],
        Ab = Qb.filter((bb => "settings" === bb)),
        Fb = Qb.filter((bb => "settings" !== bb && !mb.includes(bb))).reverse(),
        wb = mb.length > 0 && "gone" === rb,
        Xb = [...Ab, ...wb ? ["tray"] : [], ...Fb].filter((bb => "tray" === bb || Hb.has(bb) && !Sb.has(bb))),
        Gb = bb => {
          const Lb = Xb.indexOf(bb);
          return Lb < 0 ? void 0 : Lb
        },
        Tb = (bb, Lb) => (0, sb.jsx)(rL, {
          id: bb,
          hidden: Hb,
          parked: Lb ? Gb(bb) : void 0,
          unslotted: Lb && Hb.has(bb) && Sb.has(bb)
        }, bb);
      return (0, sb.jsxs)("div", {
        className: fb()("TopRightIcons TouchInGame", {
          Column: Lb
        }),
        children: [Ab.map((bb => Tb(bb, !0))), mb.length > 0 && (0, sb.jsxs)("div", {
          className: fb()("TopRightIcon TopRightTrayToggle Open", {
            [vb.d]: wb
          }),
          ...SL(Gb("tray")),
          children: [(0, sb.jsx)("div", {
            className: fb()("UiItemIcon SmallTextBold", {
              HudPreviewGhost: "filled" !== rb
            }),
            children: (0, sb.jsx)("div", {
              className: "ScaleOnHover",
              children: (0, sb.jsx)(ob.b, {
                name: "ellipsis"
              })
            })
          }), (0, sb.jsx)("div", {
            className: "TopRightTray",
            children: mb.map((bb => Tb(bb, !1)))
          })]
        }), Fb.map((bb => (0, sb.jsxs)(Vb.Fragment, {
          children: ["perspective" === bb && null !== Yb.rightOfCamera && (0, sb.jsx)(mL, {
            icon: Yb.rightOfCamera
          }), Tb(bb, !0)]
        }, bb))), null !== Yb.leftEnd && (0, sb.jsx)(mL, {
          icon: Yb.leftEnd
        })]
      })
    }

    function mL(bb) {
      let {
        icon: Lb
      } = bb;
      return (0, sb.jsx)("div", {
        className: "TopRightIcon",
        children: (0, sb.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          children: (0, sb.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, sb.jsx)(ob.b, {
              name: Lb
            })
          })
        })
      })
    }

    function AL(bb) {
      let {
        next: Lb,
        hidden: Qb
      } = bb;
      return (0, sb.jsx)("div", {
        className: fb()("HotBarArrow", Lb ? "Next" : "Previous", {
          HudPreviewGhost: Qb
        }),
        ...QL("arrows"),
        children: (0, sb.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          children: (0, sb.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, sb.jsx)(ob.b, {
              name: Lb ? "caret-right" : "caret-left"
            })
          })
        })
      })
    }

    function FL() {
      return (0, sb.jsx)("div", {
        className: "SocialBarContainer",
        children: (0, sb.jsx)("div", {
          className: "SocialBarOuter",
          children: (0, sb.jsx)("div", {
            className: "SocialBar",
            children: (0, sb.jsx)("div", {
              className: "CondensedSocialBarInner",
              children: (0, sb.jsx)("div", {
                className: "CondensedSectionsContainer",
                children: (0, sb.jsxs)("div", {
                  className: "CondensedSections",
                  children: [(0, sb.jsxs)("div", {
                    className: "CondensedSection CondensedSectionFriendRequests",
                    children: [(0, sb.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, sb.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, sb.jsx)(ob.b, {
                        name: "user-clock"
                      })
                    })]
                  }), (0, sb.jsx)("div", {
                    className: "SocialBarDividerContainer",
                    children: (0, sb.jsx)("div", {
                      className: "SocialBarDivider"
                    })
                  }), (0, sb.jsxs)("div", {
                    className: "CondensedSection CondensedSectionOnlineFriends",
                    children: [(0, sb.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, sb.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, sb.jsx)(ob.b, {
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
    const wL = [{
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

    function XL(bb) {
      let {
        ghost: Lb
      } = bb;
      const {
        t: Qb
      } = (0, Yb.F)();
      return (0, sb.jsx)("div", {
        className: fb()("EffectInfosWrapper", {
          HudPreviewGhost: Lb
        }),
        ...QL("effects"),
        children: wL.map((bb => {
          let {
            icon: Lb,
            labelKey: Yb,
            level: Vb,
            leftMs: Hb
          } = bb;
          return (0, sb.jsxs)("div", {
            className: "EffectInfo",
            children: [(0, sb.jsx)("span", {
              className: "EffectInfoIcon HudPreviewEffectIcon",
              children: (0, sb.jsx)(ob.b, {
                name: Lb
              })
            }), (0, sb.jsxs)("div", {
              className: fb()("EffectInfoRightSide", {
                Untimed: null === Hb
              }),
              children: [(0, sb.jsxs)("div", {
                className: "EffectInfoNameWrapper",
                children: [(0, sb.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: Qb(Yb)
                }), Vb > 1 && (0, sb.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: (0, bL.R)(Vb)
                })]
              }), null !== Hb && (0, sb.jsx)("div", {
                className: "EffectInfoDuration SmallTextLight",
                children: (0, bL.gb)(Hb)
              })]
            })]
          }, Yb)
        }))
      })
    }
    const GL = {
        J: "JumpKey",
        C: "CrouchKey"
      },
      TL = {
        P: {
          icon: "crosshairs",
          labelKey: "touchKeys:scope"
        },
        X: {
          icon: "feather-pointed",
          labelKey: "touchKeys:fly"
        }
      },
      kL = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      iL = {
        0: "swords",
        1: "hammer",
        2: "cube",
        3: "cubes",
        5: "cookie"
      };

    function aL(bb) {
      let {
        presence: Lb,
        portraitPhone: Qb,
        hidden: Vb,
        actionButtons: Hb,
        joystickFixed: Sb,
        keysAbove: rb,
        auraBar: mb,
        trayState: Ab,
        moved: wb
      } = bb;
      const {
        t: Xb
      } = (0, Yb.F)(), {
        faces: Gb,
        items: Tb
      } = Lb, kb = bb => ({
        HudPreviewGhost: (0, jb.D)(bb).some((bb => Vb.has(bb)))
      });
      return (0, sb.jsxs)("div", {
        className: "InGameUi HudPreviewInGameUi",
        children: [(0, sb.jsx)("div", {
          className: "InGameHeaderContainer Touchscreen",
          children: (0, sb.jsxs)("div", {
            className: "InGameHeader",
            children: [(0, sb.jsx)("div", {
              className: "InGameHeaderLogo",
              children: "bloxd.io"
            }), (0, sb.jsx)("div", {
              className: "InGameHeaderSpacer"
            }), (0, sb.jsx)("div", {
              className: "InGameHeaderGameName",
              children: Xb("hudLayout:previewGameName")
            })]
          })
        }), (0, sb.jsx)("div", {
          className: "TopLeftElements",
          children: (0, sb.jsx)("div", {
            className: "InGameHeaderAndChat",
            children: (0, sb.jsxs)("div", {
              className: "Chat",
              children: [(0, sb.jsx)("div", {
                className: "ChatMessages HideScrollbar",
                children: [Xb("hudLayout:previewChatLine"), Xb("hudLayout:previewChatJoined", {
                  name: "Arthur"
                }), Xb("hudLayout:previewChatJoined", {
                  name: "Alex"
                })].map((bb => (0, sb.jsx)("div", {
                  className: "MessageWrapper",
                  children: (0, sb.jsx)("div", {
                    className: "TextFromServer",
                    children: (0, sb.jsx)("div", {
                      className: "IndividualText",
                      children: bb
                    })
                  })
                }, bb)))
              }), (0, sb.jsxs)("div", {
                className: "ChatIcons",
                children: [(0, sb.jsx)("button", {
                  type: "button",
                  tabIndex: -1,
                  className: fb()("ChatIconWrapper SmallTextLight", kb("chat")),
                  ...QL("chat"),
                  children: (0, sb.jsx)(ob.b, {
                    name: "comment-dots",
                    className: "ChatIcon"
                  })
                }), (0, sb.jsx)("div", {
                  className: "QuickChat",
                  children: (0, sb.jsx)("button", {
                    type: "button",
                    tabIndex: -1,
                    className: fb()("QuickChatIconWrapper SmallTextLight", kb("quickChat")),
                    ...QL("quickChat"),
                    children: (0, sb.jsx)(ob.b, {
                      name: "comment-smile",
                      className: "QuickChatIcon"
                    })
                  })
                })]
              })]
            })
          })
        }), (0, sb.jsx)("div", {
          className: "RightElements RightElementsTouchscreen",
          children: (0, sb.jsxs)("div", {
            className: "TopRightElements",
            children: [(0, sb.jsx)("div", {
              className: "TopRightElementsLeft",
              children: (0, sb.jsx)("div", {
                className: "TopRightIconsContainer",
                ...QL("menu"),
                children: (0, sb.jsx)(fL, {
                  portraitPhone: Qb,
                  icons: Lb.rowIcons,
                  pinnedIcons: Lb.pinnedIcons,
                  hidden: Vb,
                  trayState: Ab,
                  moved: wb
                })
              })
            }), Fb.featureFlags.useSocialFeatures && (0, sb.jsx)("div", {
              className: "TopRightElementsRight",
              children: (0, sb.jsx)(FL, {})
            })]
          })
        }), (0, sb.jsx)("div", {
          className: "HudPreviewCrosshair"
        }), (0, sb.jsx)("div", {
          className: "TouchInteractHit HudPreviewInteract",
          children: (0, sb.jsxs)("div", {
            className: "TouchInteractKey",
            ...QL("interact"),
            children: [(0, sb.jsx)("div", {
              className: "TouchInteractIcon",
              children: (0, sb.jsx)(ob.b, {
                name: "hand-back-point-up"
              })
            }), (0, sb.jsx)("div", {
              children: Xb("hudLayout:previewInteract")
            })]
          })
        }), (0, sb.jsx)("div", {
          className: "BottomCentre",
          children: (0, sb.jsxs)("div", {
            className: "BottomElements",
            children: [(0, sb.jsx)("div", {
              className: "BottomLeftElements Touch",
              children: (0, sb.jsx)(XL, {
                ghost: Vb.has("effects")
              })
            }), (0, sb.jsxs)("div", {
              className: "BottomMiddleElements",
              children: [(0, sb.jsx)("div", {
                className: "BottomScreenStatBarList",
                ...QL("hotbar"),
                children: (0, sb.jsx)("div", {
                  className: "BottomScreenStatBarWrapper",
                  children: (0, sb.jsxs)("div", {
                    className: "BottomScreenStatBarBackground",
                    children: [(0, sb.jsx)("div", {
                      className: "BottomScreenStatBar HealthBar",
                      style: {
                        transform: "scaleX(0.8)",
                        transformOrigin: "left center"
                      }
                    }), (0, sb.jsxs)("div", {
                      className: "BottomScreenStatBarText SmallTextBold",
                      children: [(0, sb.jsx)(ob.b, {
                        name: "heart"
                      }), " 80/100"]
                    })]
                  })
                })
              }), mb && (0, sb.jsxs)("div", {
                className: "AuraBarWrapper",
                children: [(0, sb.jsxs)("div", {
                  className: "AuraBarLabel SmallTextBold",
                  children: [(0, sb.jsx)("img", {
                    className: "AuraBarLabelImage",
                    src: (0, db.f)("glint"),
                    alt: ""
                  }), (0, sb.jsx)("div", {
                    className: "AuraBarLabelText",
                    children: "0"
                  })]
                }), (0, sb.jsx)("div", {
                  className: "AuraBar",
                  children: (0, sb.jsx)("div", {
                    className: "AuraBarBackground",
                    style: {
                      width: "40%"
                    }
                  })
                })]
              }), (0, sb.jsx)("div", {
                className: "HotBarRow",
                children: (0, sb.jsx)("div", {
                  className: fb()("HotBarContainer Touch", {
                    KeysAbove: rb
                  }),
                  children: (0, sb.jsxs)("div", {
                    className: "HotBar",
                    ...QL("hotbar"),
                    children: [(0, sb.jsxs)("div", {
                      className: fb()("TouchInventoryKeys", {
                        NoAuraBar: !mb
                      }),
                      children: [(0, sb.jsx)("div", {
                        className: fb()("TouchInventoryKey ShopKey", kb("shop"), {
                          Hidden: !Lb.shop
                        }),
                        ...QL("shop"),
                        children: (0, sb.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, sb.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, sb.jsx)(ob.b, {
                              name: "cart-shopping"
                            })
                          })
                        })
                      }), (0, sb.jsx)("div", {
                        className: fb()("TouchInventoryKey BagKey", kb("bag"), {
                          Hidden: !Lb.bag
                        }),
                        ...QL("bag"),
                        children: (0, sb.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, sb.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, sb.jsx)(ob.b, {
                              name: "backpack"
                            })
                          })
                        })
                      })]
                    }), (0, sb.jsx)(AL, {
                      next: !1,
                      hidden: Vb.has("arrows")
                    }), (0, sb.jsxs)("div", {
                      className: "HotBarGameItemsContainer",
                      children: [null !== Tb && Tb.map(((bb, Lb) => (0, sb.jsx)(VL, {
                        item: bb,
                        selected: bb.classList.contains("Selected")
                      }, Lb))), null === Tb && kL.map((bb => {
                        const Lb = iL[bb];
                        return (0, sb.jsx)("div", {
                          className: fb()("InvenItem", {
                            Selected: 0 === bb
                          }),
                          children: Lb && (0, sb.jsx)("div", {
                            className: "HudPreviewItem",
                            children: (0, sb.jsx)(ob.b, {
                              name: Lb
                            })
                          })
                        }, bb)
                      }))]
                    }), (0, sb.jsx)(AL, {
                      next: !0,
                      hidden: Vb.has("arrows")
                    })]
                  })
                })
              })]
            }), (0, sb.jsx)("div", {
              className: "BottomRightElements",
              children: (0, sb.jsxs)("div", {
                className: "TouchComponentsButtons",
                children: [null !== Gb && LL.j.map((bb => {
                  const Lb = Gb[bb];
                  return !Lb && "U" === bb && Hb && Gb.A ? (0, sb.jsx)(YL, {
                    id: "use",
                    slot: bb,
                    icon: "hand-back-point-up",
                    className: "HudPreviewContextSlot",
                    hidden: Vb
                  }, bb) : Lb && (0, sb.jsx)(YL, {
                    id: LL.g[bb],
                    slot: bb,
                    face: Lb,
                    className: GL[bb],
                    hidden: Vb
                  }, bb)
                })), (0, LL.s)(Lb, Hb).map((bb => (0, sb.jsx)(YL, {
                  id: LL.g[bb],
                  slot: bb,
                  icon: TL[bb].icon,
                  label: Xb(TL[bb].labelKey),
                  className: "HudPreviewContextSlot",
                  hidden: Vb
                }, bb))), null === Gb && (0, sb.jsxs)(sb.Fragment, {
                  children: [(0, sb.jsx)(YL, {
                    id: "jump",
                    slot: "J",
                    icon: "arrow-up-from-line",
                    className: "JumpKey",
                    hidden: Vb
                  }), (0, sb.jsx)(YL, {
                    id: "crouch",
                    slot: "C",
                    icon: "arrow-down-to-line",
                    className: "CrouchKey",
                    hidden: Vb
                  }), Hb && (0, sb.jsxs)(sb.Fragment, {
                    children: [(0, sb.jsx)(YL, {
                      id: "attack",
                      slot: "A",
                      icon: "swords",
                      hidden: Vb
                    }), (0, sb.jsx)(YL, {
                      id: "use",
                      slot: "U",
                      icon: "hand-back-point-up",
                      hidden: Vb
                    })]
                  }), (0, LL.l)(Hb).map((bb => (0, sb.jsx)(YL, {
                    id: LL.g[bb],
                    slot: bb,
                    icon: TL[bb].icon,
                    label: Xb(TL[bb].labelKey),
                    hidden: Vb
                  }, bb))), (0, sb.jsx)(YL, {
                    id: "game",
                    slot: "G",
                    icon: "bolt",
                    hidden: Vb
                  }), (0, sb.jsx)(YL, {
                    id: "zoom",
                    slot: "Z",
                    icon: "magnifying-glass-plus",
                    hidden: Vb
                  }), (0, sb.jsx)(YL, {
                    id: "drop",
                    slot: "D",
                    icon: "hand-holding-box",
                    hidden: Vb
                  })]
                })]
              })
            })]
          })
        }), (0, sb.jsxs)("div", {
          className: "TouchMovementWrapper",
          children: [(0, sb.jsx)("div", {
            className: "JoystickZone HudPreviewJoystickZone",
            children: (0, sb.jsxs)("div", {
              className: fb()("Joystick Resting HudPreviewJoystick", {
                Floating: !Sb
              }),
              ...QL("joystick"),
              children: [(0, sb.jsx)("div", {
                className: "JoystickBase"
              }), (0, sb.jsx)("div", {
                className: "JoystickKnob"
              })]
            })
          }), Lb.sprint && (0, sb.jsx)("div", {
            className: fb()("TouchSprintHit", kb("sprint"), {
              AtHome: !Sb
            }),
            ...QL("sprint"),
            children: (0, sb.jsx)("div", {
              className: "TouchKey TouchSprintKey Lit",
              children: (0, sb.jsx)(ob.b, {
                name: "person-running"
              })
            })
          })]
        })]
      })
    }

    function lL() {
      const [bb, Lb] = (0, Vb.useState)({}), Qb = (0, Vb.useCallback)((bb => {
        Lb((Lb => [...new Set([...Object.keys(Lb), ...Object.keys(bb)])].every((Qb => Lb[Qb] === bb[Qb])) ? Lb : bb))
      }), []);
      return [bb, Qb]
    }
    const NL = .05;

    function sL(bb) {
      var Lb;
      let {
        selected: Qb,
        layout: Vb,
        actionButtons: Hb,
        keyNames: Sb,
        overlaps: rb,
        scaleCaps: Ab,
        joystickFixed: Fb,
        onScale: wb,
        onHidden: Xb,
        onReset: Gb,
        locked: Tb,
        lockable: kb,
        onLocked: ib,
        extra: ab
      } = bb;
      const {
        t: lb
      } = (0, Yb.F)(), Nb = Qb ? jb.d[Qb] : null, xb = null !== Qb && Tb.has(Qb), zb = Qb ? (0, gb.F)(Vb.hudElements, Qb)[2] : 1, Pb = null !== (Lb = Qb && Ab[Qb]) && void 0 !== Lb ? Lb : gb.g, Jb = bb => {
        Qb && wb(Qb, Math.min(Pb, Math.round(100 * (zb + .1 * bb)) / 100))
      };
      return (0, sb.jsxs)(sb.Fragment, {
        children: [(0, sb.jsxs)("div", {
          className: fb()("HudQuickName SmallTextBold", {
            Overlap: rb.length > 0
          }),
          children: [rb.length > 0 && (0, sb.jsx)(ob.b, {
            name: "triangle-exclamation"
          }), Nb ? (0, jb.s)(Nb.id, Hb, lb, Sb) : lb("hudLayout:fullScreenHint"), rb.length > 0 && (0, sb.jsx)("span", {
            className: "HudQuickOverlap",
            children: lb("hudLayout:overlapsShort", {
              names: (0, jb.q)(rb, Hb, lb, Sb)
            })
          })]
        }), (null === Nb || void 0 === Nb ? void 0 : Nb.scale) && (0, sb.jsxs)("div", {
          className: "HudQuickSize",
          children: [(0, sb.jsx)(mb.ab, {
            disabled: xb || zb <= gb.h,
            ariaLabel: lb("hudLayout:smaller"),
            onClick: () => {
              Jb(-1)
            },
            children: (0, sb.jsx)(ob.b, {
              name: "minus"
            })
          }), (0, sb.jsx)("span", {
            className: "HudQuickSizeValue",
            children: `${Math.round(100*zb)}%`
          }), (0, sb.jsx)(mb.ab, {
            disabled: xb || zb >= Pb,
            ariaLabel: lb("hudLayout:larger"),
            onClick: () => {
              Jb(1)
            },
            children: (0, sb.jsx)(ob.b, {
              name: "plus"
            })
          })]
        }), (Nb || ab) && (0, sb.jsxs)("div", {
          className: "HudQuickActions",
          children: [Nb && (0, sb.jsxs)(sb.Fragment, {
            children: [(0, sb.jsx)(Bb, {
              id: Nb.id,
              actionButtons: Hb,
              keyNames: Sb,
              locked: xb,
              lockable: kb(Nb.id),
              onLocked: ib
            }), (0, sb.jsx)(Eb, {
              id: Nb.id,
              elements: Vb.hudElements,
              actionButtons: Hb,
              keyNames: Sb,
              onHidden: Xb
            }), (0, sb.jsx)(Ob, {
              id: Nb.id,
              elements: Vb.hudElements,
              actionButtons: Hb,
              keyNames: Sb,
              locked: xb,
              onReset: Gb
            }), ub(Nb.id, Fb) && (0, sb.jsx)(cb, {})]
          }), ab]
        })]
      })
    }
    var xL = Qb(1395),
      zL = Qb(5963);
    const PL = "HudPreviewDoc",
      gL = {
        hotbar: "TouchHotbar",
        keysAbove: "TouchHotbarKeysAbove",
        hasShop: "TouchHotbarHasShop",
        hasBag: "TouchHotbarHasBag"
      },
      JL = new Set([PL, ...Object.values(gL)]),
      eL = new Set(gb.z.map(Rb.v)),
      KL = new Set(Rb.g),
      pL = 'style, link[rel="stylesheet"]';

    function ML(bb, Lb, Qb, Yb) {
      const Vb = new Map,
        Hb = new Set,
        Sb = new URL(bb.baseURI).origin,
        rb = Lb => {
          var Qb;
          if ("LINK" !== Lb.nodeName) return !0;
          const Yb = null === (Qb = Lb.getAttribute("href")) || void 0 === Qb ? void 0 : Qb.trim();
          if (!Yb) return !1;
          try {
            return new URL(Yb, bb.baseURI).origin === Sb
          } catch {
            return !1
          }
        };
      let fb = null;
      const mb = () => {
          fb !== (0 === Hb.size) && (fb = 0 === Hb.size, null === Yb || void 0 === Yb || Yb(fb))
        },
        Ab = bb => {
          const Lb = bb.cloneNode(!0);
          if ("LINK" === Lb.tagName) {
            Hb.add(Lb);
            const bb = () => {
              Hb.delete(Lb), mb()
            };
            Lb.addEventListener("load", bb), Lb.addEventListener("error", bb), Qb && Lb.addEventListener("load", Qb)
          }
          return Lb
        },
        Fb = () => {
          const Yb = function(bb) {
              const Lb = [...bb.body.children].filter((bb => bb.matches(pL)));
              return [...bb.head.querySelectorAll(pL), ...Lb]
            }(bb).filter(rb),
            Sb = new Set(Yb);
          for (const [bb, Lb] of Vb) Sb.has(bb) || (Lb.remove(), Vb.delete(bb), Hb.delete(Lb));
          let fb = null;
          for (let bb = Yb.length - 1; bb >= 0; bb--) {
            const Hb = Yb[bb];
            let Sb = Vb.get(Hb);
            Sb ? "STYLE" === Hb.tagName && Sb.textContent !== Hb.textContent && (Sb.textContent = Hb.textContent, null === Qb || void 0 === Qb || Qb()) : (Sb = Ab(Hb), Vb.set(Hb, Sb), Lb.head.insertBefore(Sb, fb)), fb = Sb
          }
          mb()
        };
      Fb();
      const wb = new MutationObserver(Fb);
      return wb.observe(bb.head, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), wb.observe(bb.body, {
        childList: !0
      }), () => {
        wb.disconnect()
      }
    }

    function oL(bb, Lb, Qb) {
      let {
        keysAbove: Yb
      } = Qb;
      const Vb = [...bb.documentElement.classList].filter((bb => !JL.has(bb) && !KL.has(bb))),
        Hb = [...Lb.documentElement.classList].filter((bb => KL.has(bb))),
        Sb = [PL, gL.hotbar, gL.hasShop, gL.hasBag];
      Yb && Sb.push(gL.keysAbove), Lb.documentElement.className = [...Vb, ...Sb, ...Hb].join(" ")
    }
    const jL = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"];

    function IL(bb, Lb, Qb, Yb, Vb) {
      const Hb = (0, gb.D)(Qb, Yb, "joystick"),
        Sb = (0, Rb.w)((0, Rb.G)(Qb, Yb, Vb), Yb),
        rb = Sb.classes.filter((bb => !eL.has(bb))),
        fb = Lb.documentElement,
        mb = Qb.hudLayouts[Yb].hudSafe,
        Ab = (0, Rb.A)(mb, window.innerWidth, window.innerHeight, EL(), mb ? (0, Rb.I)(Lb) : 0);
      (0, Rb.M)({
        ...Sb,
        classes: rb
      }, {
        vars: fb,
        safe: fb,
        classes: fb
      }), fb.style.setProperty("--preview-joystick-shift-left", `${Ab[3]}px`), fb.style.setProperty("--preview-joystick-shift-bottom", `${Ab[2]}px`), fb.style.setProperty("--preview-joystick-scale", String(Hb[2])), (0, zL.e)(fb, Lb, Qb, Yb);
      for (const Fb of jL) fb.style.setProperty(Fb, bb.documentElement.style.getPropertyValue(Fb) || "0px")
    }

    function EL() {
      return (0, Rb.D)(Ab.c.get("notchSize"), window.innerWidth, window.innerHeight)
    }

    function OL(bb) {
      return (0, Rb.p)(EL(), (0, Rb.I)(bb))
    }

    function BL(bb, Lb, Qb) {
      const Yb = bb.documentElement.style,
        Vb = (0, Rb.C)(Lb),
        Hb = Yb.getPropertyValue(Vb);
      try {
        return Qb((bb => {
          Yb.setProperty(Vb, String(bb))
        }))
      } finally {
        "" === Hb ? Yb.removeProperty(Vb) : Yb.setProperty(Vb, Hb)
      }
    }

    function hL(bb, Lb) {
      const [Qb, Yb] = BL(bb, "hotbar", (Lb => {
        const Qb = Qb => {
          var Yb, Vb;
          return Lb(Qb), null !== (Yb = null === (Vb = bb.querySelector(".HotBarGameItemsContainer")) || void 0 === Vb ? void 0 : Vb.getBoundingClientRect().width) && void 0 !== Yb ? Yb : 0
        };
        return [Qb(1), Qb(gb.g)]
      }));
      return Qb <= 0 ? gb.g : Math.min(gb.g, Math.max(1, Math.floor(Yb / Qb / Lb + 1e-6) * Lb))
    }
    const tL = 3,
      CL = .5,
      qL = bb => bb.right - bb.left;
    const uL = (bb, Lb) => Math.abs((0, Zb.c)(bb).x - (0, Zb.c)(Lb).x) + Math.abs((0, Zb.c)(bb).y - (0, Zb.c)(Lb).y) + Math.abs(qL(bb) - qL(Lb));

    function cL(bb, Lb, Qb, Yb, Vb) {
      let {
        canKeep: Hb = () => !0,
        passes: Sb = tL,
        before: rb
      } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
      const fb = Lb.hudLayouts[Qb].hudLocked.filter(Hb);
      if (0 === fb.length) return Lb;
      const mb = [...jb.b].filter((Yb => !fb.includes(Yb) && (0, gb.D)(bb, Qb, Yb).join() === (0, gb.D)(Lb, Qb, Yb).join())),
        Ab = bb => {
          const Lb = (0, Zb.M)(mb.flatMap((Lb => bb[Lb] ? [bb[Lb]] : [])));
          return {
            ...bb,
            cluster: null !== Lb && void 0 !== Lb ? Lb : void 0
          }
        };
      let Fb = null;
      const wb = bb => {
          Fb = bb;
          const Lb = Vb(bb);
          return Lb && {
            ...Lb,
            boxes: Ab(Lb.boxes)
          }
        },
        Xb = rb ? {
          ...rb,
          boxes: Ab(rb.boxes)
        } : wb(bb),
        Gb = Xb && wb(Lb);
      if (!Xb || !Gb) return Lb;
      const Tb = Xb.boxes;
      let kb = Gb.boxes;
      const ib = Xb.keysAbove !== Gb.keysAbove,
        ab = ib || Boolean(Xb.shopAlone) !== Boolean(Gb.shopAlone),
        lb = new Set(fb.filter((bb => !(0, jb.u)(bb) || !("bag" === bb ? ib : ab))));
      let Nb = Lb;
      for (let zb = 0; zb < Sb && lb.size > 0; zb++) {
        var sb, xb;
        const bb = new Map;
        for (const Lb of lb) {
          const Vb = Tb[Lb],
            Hb = kb[Lb],
            Sb = Vb && Hb ? yL(Lb, (0, gb.D)(Nb, Qb, Lb), Vb, Hb, Yb) : null;
          Sb ? bb.set(Lb, Sb) : lb.delete(Lb)
        }
        if (0 === bb.size) break;
        let Vb = Nb;
        for (const [Lb, Yb] of bb) Vb = (0, gb.pb)(Vb, Qb, Lb, Yb);
        const Hb = null === (sb = wb(Vb)) || void 0 === sb ? void 0 : sb.boxes;
        if (!Hb) return Lb;
        let Sb = Nb;
        for (const [Lb, Yb] of bb) {
          const bb = Hb[Lb];
          bb && uL(Tb[Lb], bb) < uL(Tb[Lb], kb[Lb]) - CL ? Sb = (0, gb.pb)(Sb, Qb, Lb, Yb) : lb.delete(Lb)
        }
        if (Sb === Nb) break;
        const rb = [...bb.keys()].every((bb => lb.has(bb)));
        Nb = rb ? Vb : Sb;
        const fb = rb ? Hb : null === (xb = wb(Nb)) || void 0 === xb ? void 0 : xb.boxes;
        if (!fb) return Lb;
        kb = fb
      }
      return Fb !== Nb && Vb(Nb), Nb
    }

    function yL(bb, Lb, Qb, Yb, Vb) {
      let [Hb, Sb, rb] = Lb;
      const fb = gb.x[bb],
        mb = {};
      fb.scale && qL(Yb) > 0 && Math.abs(qL(Qb) - qL(Yb)) > CL && (mb.scale = Math.max(gb.h, Math.min(gb.g, rb * qL(Qb) / qL(Yb))));
      const Ab = (0, Zb.c)(Qb).x - (0, Zb.c)(Yb).x,
        Fb = (0, Zb.c)(Qb).y - (0, Zb.c)(Yb).y;
      return fb.move && (Math.abs(Ab) > CL || Math.abs(Fb) > CL) && (mb.dx = Hb + Ab / Vb.width, mb.dy = Sb + Fb / Vb.height), void 0 === mb.scale && void 0 === mb.dx ? null : mb
    }
    let WL = 0;

    function DL() {
      return WL > 0
    }
    const UL = bb => 0 === bb.dx && 0 === bb.dy,
      ZL = .001,
      nL = bb => Math.abs(bb.dx) >= 5e-4 || Math.abs(bb.dy) >= 5e-4 ? bb : {
        dx: bb.dx,
        dy: bb.dy < 0 ? -.001 : ZL
      };

    function vL(bb) {
      let {
        preview: Lb,
        stageRef: Qb,
        ringRef: Yb,
        centreLineRef: Hb,
        snapCentre: Sb,
        ready: rb,
        measure: fb,
        k: mb,
        viewport: Ab,
        boxes: Fb,
        pieces: wb,
        selected: Xb,
        insets: Gb,
        layout: Tb,
        canMove: kb,
        onSelect: ib,
        onMove: ab
      } = bb;
      const lb = (0, Vb.useRef)(null),
        Nb = (0, Vb.useCallback)((() => null !== lb.current), []),
        sb = (bb, Lb) => {
          if (!Lb) return null;
          const Qb = (0, Zb.c)(bb.origin),
            Yb = (0, Zb.c)(Lb),
            Vb = (bb.to.dx - bb.from.dx) * Ab.width,
            Hb = (bb.to.dy - bb.from.dy) * Ab.height,
            Sb = Lb.right - Lb.left,
            rb = Lb.bottom - Lb.top;
          return {
            skew: {
              x: Yb.x - Qb.x - Vb,
              y: Yb.y - Qb.y - Hb
            },
            box: {
              left: Qb.x - Sb / 2,
              top: Qb.y - rb / 2,
              right: Qb.x + Sb / 2,
              bottom: Qb.y + rb / 2
            }
          }
        },
        xb = (bb, Qb) => {
          var Vb;
          const Sb = lb.current;
          if (!Sb || Sb.pointerId !== bb.pointerId) return;
          lb.current = null, null === (Vb = Hb.current) || void 0 === Vb || Vb.classList.remove("Shown", "Snapped");
          const rb = Yb.current;
          if (rb && null !== Sb.ringStyle && rb.setAttribute("style", Sb.ringStyle), Qb && Sb.moved) {
            const bb = UL(Sb.to) ? null : fb(Sb.id),
              Lb = bb ? (0, Zb.J)(bb, (0, Zb.H)(Ab.width, Ab.height, Gb)) : {
                x: 0,
                y: 0
              },
              Qb = {
                dx: Sb.to.dx + Lb.x / Ab.width,
                dy: Sb.to.dy + Lb.y / Ab.height
              },
              Yb = UL(Sb.to) ? Qb : nL(Qb);
            ab(Sb.id, Yb.dx, Yb.dy)
          } else Lb(Sb.id, null), Qb && Sb.tapPick && ib(Sb.tapPick)
        };
      return {
        busy: Nb,
        handlers: {
          onPointerDown: bb => {
            var Lb;
            if (!rb || lb.current || !bb.target.closest(".HudPreviewHandle")) return;
            const Yb = Qb.current.getBoundingClientRect(),
              Vb = {
                x: (bb.clientX - Yb.left) / mb,
                y: (bb.clientY - Yb.top) / mb
              },
              Hb = (0, Zb.C)(Vb, wb, 40 / mb),
              Sb = null !== Xb ? jb.l.get(Xb) : void 0,
              fb = void 0 !== Sb && null !== (0, Zb.C)(Vb, wb.filter((bb => {
                let {
                  id: Lb
                } = bb;
                return Sb.has(Lb)
              })), 40 / mb),
              Ab = "menu" === Xb && void 0 !== Fb.menu && (0, Zb.g)(Fb.menu, Vb) && ("menu" === Hb || null !== Hb && (0, vb.C)(Hb, Tb.hudElements[Hb])),
              Gb = fb ? Xb : Ab ? "menu" : null,
              ab = null !== Gb,
              Nb = null !== Gb && void 0 !== Gb ? Gb : Hb;
            if (!Nb) return;
            if (function(bb) {
                WL++;
                const Lb = Qb => {
                  Qb.pointerId === bb && (WL = Math.max(0, WL - 1), window.removeEventListener("pointerup", Lb, !0), window.removeEventListener("pointercancel", Lb, !0))
                };
                window.addEventListener("pointerup", Lb, !0), window.addEventListener("pointercancel", Lb, !0)
              }(bb.pointerId), !kb(Nb)) return void ib(ab && Hb ? Hb : Nb);
            ib(Nb);
            const [sb, xb] = null !== (Lb = Tb.hudElements[Nb]) && void 0 !== Lb ? Lb : [0, 0], zb = {
              dx: sb,
              dy: xb
            }, Pb = {
              skew: {
                x: 0,
                y: 0
              },
              box: Fb[Nb]
            };
            lb.current = {
              id: Nb,
              pointerId: bb.pointerId,
              startX: bb.clientX,
              startY: bb.clientY,
              origin: Fb[Nb],
              from: zb,
              to: zb,
              moved: !1,
              home: UL(zb) ? {
                centre: (0, Zb.c)(Fb[Nb]),
                anchor: Pb
              } : null,
              away: UL(zb) ? null : Pb,
              anchor: Pb,
              ringStyle: null,
              tapPick: ab ? Hb : null
            }, bb.currentTarget.setPointerCapture(bb.pointerId)
          },
          onPointerMove: bb => {
            const Qb = lb.current;
            if (!Qb || Qb.pointerId !== bb.pointerId) return;
            const Vb = bb.clientX - Qb.startX,
              rb = bb.clientY - Qb.startY;
            if (!Qb.moved && Math.hypot(Vb, rb) < 5) return;
            const Fb = !Qb.moved;
            var wb, Xb;
            (Qb.moved = !0, Fb) && (Qb.ringStyle = null !== (wb = null === (Xb = Yb.current) || void 0 === Xb ? void 0 : Xb.getAttribute("style")) && void 0 !== wb ? wb : null);
            const Tb = (0, Zb.H)(Ab.width, Ab.height, Gb);
            if (!Qb.home) {
              var kb;
              Qb.to = {
                dx: 0,
                dy: 0
              }, Lb(Qb.id, Qb.to);
              const bb = fb(Qb.id),
                Yb = null !== (kb = sb(Qb, bb)) && void 0 !== kb ? kb : {
                  skew: {
                    x: 0,
                    y: 0
                  },
                  box: Qb.origin
                },
                Vb = (0, Zb.c)(Qb.origin);
              Qb.home = {
                centre: bb ? (0, Zb.c)(bb) : {
                  x: Vb.x - Qb.from.dx * Ab.width,
                  y: Vb.y - Qb.from.dy * Ab.height
                },
                anchor: Yb
              }
            }
            const ib = Qb.home;
            let ab = !1;
            const Nb = bb => {
                ab = !1;
                let Yb = (0, Zb.r)(bb.box, Vb / mb, rb / mb, Tb);
                const Hb = Ab.width / 2;
                if (Sb && Math.abs((0, Zb.c)(Qb.origin).x + Yb.x - Hb) <= 8 / mb) {
                  const Lb = Hb - (0, Zb.c)(Qb.origin).x,
                    Vb = (0, Zb.r)(bb.box, Lb, Yb.y, Tb);
                  ab = Math.abs(Vb.x - Lb) < .01, ab && (Yb = Vb)
                }
                const fb = (0, Zb.y)(Qb.from, Yb.x - bb.skew.x, Yb.y - bb.skew.y, Ab.width, Ab.height);
                Qb.to = nL(fb), Qb.anchor = bb, Lb(Qb.id, Qb.to)
              },
              xb = (0, Zb.r)(ib.anchor.box, Vb / mb, rb / mb, Tb),
              zb = Hb.current,
              Pb = (0, Zb.c)(Qb.origin),
              Jb = ((0, gb.P)(Qb.id) ? 20 : 6) / mb;
            if (Math.abs(Pb.x + xb.x - ib.centre.x) <= Jb && Math.abs(Pb.y + xb.y - ib.centre.y) <= Jb) Qb.to = {
              dx: 0,
              dy: 0
            }, Qb.anchor = ib.anchor, ab = Sb && Math.abs(ib.centre.x - Ab.width / 2) < 1, Lb(Qb.id, Qb.to);
            else if (Qb.away) Nb(Qb.away);
            else {
              var eb;
              Nb(ib.anchor), Qb.away = null !== (eb = sb(Qb, fb(Qb.id))) && void 0 !== eb ? eb : ib.anchor, Nb(Qb.away)
            }
            null === zb || void 0 === zb || zb.classList.add("Shown"), null === zb || void 0 === zb || zb.classList.toggle("Snapped", ab), (bb => {
              const Lb = Yb.current;
              if (Lb) {
                const {
                  skew: Qb,
                  box: Yb
                } = bb.anchor;
                Lb.style.left = Yb.left * mb + "px", Lb.style.top = Yb.top * mb + "px", Lb.style.width = (Yb.right - Yb.left) * mb + "px", Lb.style.height = (Yb.bottom - Yb.top) * mb + "px", Lb.style.translate = `${((bb.to.dx-bb.from.dx)*Ab.width+Qb.x)*mb}px ${((bb.to.dy-bb.from.dy)*Ab.height+Qb.y)*mb}px`
              }
            })(Qb)
          },
          onPointerUp: bb => {
            xb(bb, !0)
          },
          onPointerCancel: bb => {
            xb(bb, !1)
          }
        }
      }
    }
    var RL = Qb(11098),
      dL = Qb(11127);

    function bQ(bb, Lb) {
      return Object.keys(bb).filter((bb => bb !== Lb)).map((Lb => bb[Lb]))
    }

    function LQ(bb) {
      return bb.map((bb => {
        let {
          id: Lb,
          box: Qb
        } = bb;
        return `${Lb}:${Qb.left},${Qb.top},${Qb.right},${Qb.bottom}`
      })).join(";")
    }

    function QQ(bb) {
      const Lb = [],
        Qb = Lb => (0, gb.P)(Lb) && !bb.documentElement.classList.contains((0, Rb.z)(Lb));
      for (const rb of bb.querySelectorAll(`[${jb.c}]`)) {
        if (rb.matches(".TouchInventoryKey.Hidden")) continue;
        const bb = Qb(rb.getAttribute(jb.c)) ? rb.querySelector(".ScaleOnHover") : null,
          Yb = (null !== bb && void 0 !== bb ? bb : rb).getBoundingClientRect();
        (Yb.width > 0 || Yb.height > 0) && Lb.push({
          id: rb.getAttribute(jb.c),
          box: (0, Zb.k)(Yb)
        })
      }
      const Yb = bb => (0, Zb.M)(Lb.filter((Lb => {
          let {
            id: Qb
          } = Lb;
          return bb(Qb)
        })).map((bb => {
          let {
            box: Lb
          } = bb;
          return Lb
        }))),
        Vb = {};
      for (const rb of new Set(Lb.map((bb => bb.id)))) Vb[rb] = Yb((bb => bb === rb));
      for (const [rb, fb] of jb.l) {
        const bb = Yb((bb => fb.has(bb)));
        bb && (Vb[rb] = bb)
      }
      const Hb = bb.querySelector(".TouchInventoryKeys"),
        Sb = Hb ? (0, Zb.k)(Hb.getBoundingClientRect()) : null;
      return {
        boxes: Vb,
        pieces: Lb,
        pairHome: Sb
      }
    }

    function YQ(bb, Lb, Qb) {
      const Yb = Lb.right - Lb.left,
        Vb = Lb.bottom - Lb.top;
      return BL(bb, "cluster", (Lb => {
        const Hb = Qb => {
            Lb(Qb);
            const Yb = [...bb.querySelectorAll(`[${jb.c}]:not(.HudPreviewGhost)`)].filter((bb => jb.b.has(bb.getAttribute(jb.c)))).map((bb => (0, Zb.k)(bb.getBoundingClientRect()))),
              Vb = (0, Zb.M)(Yb);
            return Vb ? {
              w: Vb.right - Vb.left,
              h: Vb.bottom - Vb.top
            } : null
          },
          Sb = bb => !bb || bb.w <= Yb && bb.h <= Vb,
          rb = Hb(1),
          fb = Hb(gb.g);
        if (!rb || Sb(fb)) return gb.g;
        const mb = (bb, Lb, Qb) => Lb > bb ? 1 + (Qb - bb) * (gb.g - 1) / (Lb - bb) : gb.g;
        let Ab = Math.floor(Math.min(gb.g, mb(rb.w, fb.w, Yb), mb(rb.h, fb.h, Vb)) / Qb + 1e-6) * Qb;
        for (; Ab > 1 && !Sb(Hb(Ab));) Ab = Math.round(100 * (Ab - Qb)) / 100;
        return Math.max(1, Ab)
      }))
    }

    function VQ(bb) {
      oL(document, bb, {
        keysAbove: !1
      });
      const Lb = parseFloat(getComputedStyle(bb.documentElement).getPropertyValue("--touch-hotbar-ends-spare")),
        Qb = Number.isFinite(Lb) && Lb < 0;
      return oL(document, bb, {
        keysAbove: Qb
      }), (0, RL.b)(bb), Qb
    }

    function HQ(bb) {
      const Lb = bb.querySelector(".TouchInventoryKey.ShopKey");
      return null !== Lb && "1" === getComputedStyle(Lb).getPropertyValue("--touch-shop-above").trim()
    }

    function SQ(bb, Lb) {
      let {
        layout: Qb,
        orientation: Yb,
        viewport: Hb,
        replicaKey: Sb,
        joystickFixed: rb,
        busy: fb
      } = Lb;
      const [mb, Ab] = (0, Vb.useState)(null), [Fb, wb] = (0, Vb.useState)({
        boxes: {},
        pieces: []
      }), [Xb, Gb] = (0, Vb.useState)({
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }), [Tb, kb] = (0, Vb.useState)(!1), [ib, ab] = (0, Vb.useState)(!1), [lb, Nb] = (0, Vb.useState)(!1), sb = (0, Vb.useCallback)((bb => {
        ab(bb), bb && Nb(!0)
      }), []), xb = Qb.hudLayouts[Yb].hudSafe;
      (0, Vb.useLayoutEffect)((() => {
        const Lb = bb.current.contentDocument;
        Lb.open(), Lb.write("<!DOCTYPE html><html><head></head><body></body></html>"), Lb.close(), Ab(Lb)
      }), [bb]);
      const zb = (0, Vb.useCallback)((() => {
          mb && ((0, vb.F)(mb), wb(QQ(mb)), Gb(function(bb, Lb) {
            const Qb = OL(bb),
              [Yb, Vb, Hb, Sb] = Lb ? (0, Rb.s)(Lb, window.innerWidth, window.innerHeight, Qb) : Qb;
            return {
              top: Yb,
              right: Vb,
              bottom: Hb,
              left: Sb
            }
          }(mb, xb)))
        }), [mb, xb]),
        Pb = (0, Vb.useCallback)((() => {
          mb && kb(VQ(mb))
        }), [mb]),
        gb = (0, Vb.useRef)((() => {}));
      return gb.current = () => {
        Pb(), fb() || zb()
      }, (0, Vb.useLayoutEffect)((() => {
        if (mb) return ML(document, mb, (() => {
          gb.current()
        }), sb)
      }), [mb, sb]), (0, Vb.useLayoutEffect)(Pb, [Pb, Hb]), (0, Vb.useLayoutEffect)((() => {
        mb && (oL(document, mb, {
          keysAbove: Tb
        }), IL(document, mb, Qb, Yb, rb), Pb(), zb())
      }), [mb, Qb, Yb, Tb, Sb, rb, Hb, zb, Pb]), (0, Vb.useEffect)((() => {
        var bb;
        if (!mb) return;
        const Lb = new ResizeObserver((() => {
          fb() || zb()
        }));
        for (const Qb of mb.querySelectorAll(`[${jb.c}]`)) Lb.observe(Qb);
        return null === (bb = mb.fonts) || void 0 === bb || bb.ready.then(zb), () => {
          Lb.disconnect()
        }
      }), [mb, zb, fb, Sb]), {
        doc: mb,
        boxes: Fb.boxes,
        pieces: Fb.pieces,
        insets: Xb,
        keysAbove: Tb,
        ready: ib,
        settled: lb
      }
    }
    const rQ = ["Above", "Below", "Left", "Right"];

    function fQ(bb, Lb, Qb, Yb, Vb) {
      const Hb = Qb[bb],
        Sb = (Hb.left + Hb.right) / 2,
        rb = (Hb.top + Hb.bottom) / 2,
        fb = (7.5 * Lb.length + 14) / Yb,
        mb = 18 / Yb,
        Ab = {
          Above: {
            left: Sb - fb / 2,
            top: Hb.top - mb,
            right: Sb + fb / 2,
            bottom: Hb.top
          },
          Below: {
            left: Sb - fb / 2,
            top: Hb.bottom,
            right: Sb + fb / 2,
            bottom: Hb.bottom + mb
          },
          Left: {
            left: Hb.left - fb,
            top: rb - mb / 2,
            right: Hb.left,
            bottom: rb + mb / 2
          },
          Right: {
            left: Hb.right,
            top: rb - mb / 2,
            right: Hb.right + fb,
            bottom: rb + mb / 2
          }
        },
        Fb = bQ(Qb, bb),
        wb = {
          left: 0,
          top: 0,
          right: Vb.width,
          bottom: Vb.height
        };
      return rQ[(0, Zb.x)(rQ.map((bb => Ab[bb])), Fb, {
        bounds: wb
      })]
    }

    function mQ() {
      const [bb, Lb] = (0, Db.e)();
      return (0, Vb.useMemo)((() => ({
        width: bb,
        height: Lb
      })), [bb, Lb])
    }

    function AQ(bb) {
      var Lb;
      const {
        layout: Qb,
        orientation: Hb,
        selected: Sb,
        onSelect: rb,
        onMove: mb,
        canMove: Ab,
        actionButtons: Fb,
        joystickFixed: wb,
        presence: Xb,
        keyNames: Tb,
        maxHeight: kb,
        fill: ib = !1,
        apiRef: ab
      } = bb, {
        t: lb
      } = (0, Yb.F)(), Nb = mQ(), xb = (null !== (Lb = (0, Gb.f)("maxAuraLevel")) && void 0 !== Lb ? Lb : 0) > 0, zb = Qb.hudLayouts[Hb], Pb = (0, Vb.useRef)(null), Jb = (0, Vb.useRef)(null), eb = (0, Vb.useRef)(null), Kb = (0, Vb.useRef)(null), pb = (0, Vb.useRef)(null), Mb = (0, Vb.useRef)(null), Ib = (0, Ub.c)(Pb).width, Eb = ib ? 1 : Ib > 0 ? (0, Zb.E)(Ib, Nb.width, Nb.height, kb) : 0, Ob = (0, Vb.useRef)((() => !1)), Bb = (0, Vb.useCallback)((() => Ob.current()), []), hb = `${Fb}:${wb}:${xb}`, {
        doc: tb,
        boxes: Cb,
        pieces: qb,
        insets: ub,
        keysAbove: cb,
        ready: Wb,
        settled: Db
      } = SQ(eb, {
        layout: Qb,
        orientation: Hb,
        viewport: Nb,
        replicaKey: hb,
        joystickFixed: wb,
        busy: Bb
      }), db = (0, Vb.useCallback)((function(bb) {
        tb && function(bb, Lb, Qb, Yb, Vb) {
          IL(document, bb, Lb, Qb, Yb), "shop" === Vb ? VQ(bb) : (0, dL.e)(bb)
        }(tb, bb, Hb, wb, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
      }), [tb, Hb, wb]), bL = (0, Vb.useCallback)((bb => {
        if (!tb || !Db) return null;
        db(bb);
        const Lb = VQ(tb),
          Qb = function(bb, Lb) {
            let {
              boxes: Qb,
              pieces: Yb,
              pairHome: Vb
            } = bb;
            const Hb = Yb.find((bb => jb.i.has(bb.id)));
            if (!Hb || !Vb) return Qb;
            const Sb = (0, Zb.c)(Vb),
              rb = Lb(Hb.id),
              fb = qL(Hb.box) / rb / 2,
              mb = (Hb.box.bottom - Hb.box.top) / rb / 2;
            return {
              ...Qb,
              inventory: {
                left: Sb.x - fb,
                top: Sb.y - mb,
                right: Sb.x + fb,
                bottom: Sb.y + mb
              }
            }
          }(QQ(tb), (Lb => (0, gb.D)(bb, Hb, Lb)[2]));
        return {
          boxes: Qb,
          keysAbove: Lb,
          shopAlone: HQ(tb)
        }
      }), [tb, Db, db, Hb]), LL = (0, Vb.useRef)(null), QL = (0, Vb.useRef)(null), YL = (0, Vb.useRef)(Qb);
      YL.current = Qb;
      const VL = (0, Vb.useCallback)((() => {
        null !== LL.current && (cancelAnimationFrame(LL.current), LL.current = null)
      }), []);
      (0, Vb.useEffect)((() => VL), [Qb, VL]);
      const HL = (0, Vb.useRef)(-1 / 0),
        {
          lockable: SL
        } = bb,
        rL = (0, Vb.useCallback)((function(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (db(bb, Lb), HL.current = performance.now(), !Db || 0 === Qb.hudLayouts[Hb].hudLocked.length) return;
          const Yb = Qb;
          VL(), LL.current = requestAnimationFrame((() => {
            var Qb;
            if (LL.current = null, YL.current !== Yb) return;
            const Vb = (null === (Qb = QL.current) || void 0 === Qb ? void 0 : Qb.from) === Yb ? QL.current.measured : bL(Yb);
            Vb && (QL.current = {
              from: Yb,
              measured: Vb
            }), db(Vb ? cL(Yb, bb, Hb, Nb, bL, {
              canKeep: SL,
              passes: 1,
              before: Vb
            }) : bb, Lb)
          }))
        }), [db, Db, Qb, Hb, Nb, bL, SL, VL]),
        fL = vL({
          preview: (bb, Lb) => {
            Lb ? rL((0, gb.pb)(Qb, Hb, bb, Lb), bb) : (VL(), db(Qb, bb))
          },
          stageRef: Jb,
          ringRef: Kb,
          centreLineRef: pb,
          snapCentre: Qb.hudSnapCentre,
          ready: Db,
          measure: bb => {
            const Lb = tb && Wb ? QQ(tb).boxes[bb] : void 0;
            return Lb && (0, Zb.m)(Lb, Nb.width, Nb.height) ? Lb : null
          },
          k: Eb,
          viewport: Nb,
          boxes: Cb,
          pieces: qb,
          selected: Sb,
          insets: ub,
          layout: zb,
          canMove: Ab,
          onSelect: rb,
          onMove: (bb, Lb, Qb) => {
            VL(), mb(bb, Lb, Qb)
          }
        });
      (0, Vb.useLayoutEffect)((() => {
        Ob.current = fL.busy
      }), [fL.busy]);
      const mL = (0, Vb.useRef)([]),
        AL = (0, Vb.useRef)(zb.hudElements);
      (0, Vb.useEffect)((() => {
        for (const Vb of Object.keys(zb.hudElements)) {
          var bb, Lb, Qb, Yb;
          (null !== (bb = null === (Lb = zb.hudElements[Vb]) || void 0 === Lb ? void 0 : Lb[2]) && void 0 !== bb ? bb : 1) > (null !== (Qb = null === (Yb = AL.current[Vb]) || void 0 === Yb ? void 0 : Yb[2]) && void 0 !== Qb ? Qb : 1) && Ab(Vb) && !(0, vb.C)(Vb, zb.hudElements[Vb]) && mL.current.push(...(0, jb.A)(Vb, cb, Ab))
        }
        AL.current = zb.hudElements
      }), [zb.hudElements, Ab, cb]), (0, Vb.useEffect)((() => {
        if (!Wb) return;
        const bb = (0, Zb.H)(Nb.width, Nb.height, ub);
        for (const Qb of (0, jb.w)(mL.current.splice(0), Cb, bb, Ab)) {
          const Yb = Cb[Qb];
          if (!Yb || fL.busy() || !(0, Zb.m)(Yb, Nb.width, Nb.height)) continue;
          const Vb = (0, Zb.J)(Yb, bb);
          if (0 !== Vb.x || 0 !== Vb.y) {
            var Lb;
            const [bb, Yb] = null !== (Lb = zb.hudElements[Qb]) && void 0 !== Lb ? Lb : [0, 0];
            mb(Qb, bb + Vb.x / Nb.width, Yb + Vb.y / Nb.height)
          }
        }
      }), [Cb, Wb]), (0, Vb.useImperativeHandle)(ab, (() => ({
        setScale: (bb, Lb) => {
          rL((0, gb.pb)(Qb, Hb, bb, {
            scale: Lb
          }))
        },
        setKeyStyle: bb => {
          db({
            ...Qb,
            ...bb
          })
        },
        keepLocks: (bb, Lb) => (VL(), cL(bb, Lb, Hb, Nb, bL, {
          canKeep: SL
        })),
        setSafe: bb => {
          const Lb = (0, Rb.s)(bb, Nb.width, Nb.height, OL(null !== tb && void 0 !== tb ? tb : document));
          rL((0, gb.tb)(Qb, Hb, bb)), Mb.current && (Mb.current.style.inset = Lb.map((bb => bb * Eb + "px")).join(" "))
        }
      })), [db, rL, bL, VL, SL, tb, Qb, Hb, Nb, Eb]);
      const FL = (0, gb.p)(zb.hudElements),
        wL = Sb ? Cb[Sb] : void 0,
        XL = Sb ? (0, jb.s)(Sb, Fb, lb, Tb) : "",
        GL = (0, xL.h)(Nb.width, Nb.height),
        TL = Sb ? (0, nb.g)(Sb, qb, zb, GL) : [],
        kL = new Set((0, vb.v)(zb.hudElements)),
        iL = (0, vb.P)(zb, (0, vb.N)(Xb.rowIcons)).state,
        lL = TL.join(),
        sL = (0, Vb.useRef)(bb.onReady);
      sL.current = bb.onReady, (0, Vb.useEffect)((() => {
        var bb;
        null === (bb = sL.current) || void 0 === bb || bb.call(sL, Db)
      }), [Db]);
      const zL = (0, Vb.useRef)(bb.onMeasured);
      (0, Vb.useLayoutEffect)((() => {
        zL.current = bb.onMeasured
      }));
      const PL = (0, Vb.useRef)({
          layout: null,
          input: "",
          caps: {}
        }),
        gL = [LQ(qb), Nb.width, Nb.height, ub.top, ub.right, ub.bottom, ub.left, Wb, hb].join("|");
      (0, Vb.useEffect)((() => {
        const bb = lL ? lL.split(",") : [],
          Lb = () => {
            var Lb;
            null === (Lb = zL.current) || void 0 === Lb || Lb.call(zL, Cb, bb, PL.current.caps)
          };
        let Qb;
        const Yb = () => {
          const bb = YL.current;
          if (!tb || bb === PL.current.layout && gL === PL.current.input) return !1;
          const Vb = HL.current + 250 - performance.now();
          return bb === PL.current.layout && (Vb > 0 || Bb()) ? (Qb = setTimeout((() => {
            Yb() && Lb()
          }), Math.max(Vb, 62.5)), !1) : (PL.current = {
            layout: bb,
            input: gL,
            caps: {
              hotbar: hL(tb, NL),
              cluster: YQ(tb, (0, Zb.H)(Nb.width, Nb.height, ub), NL)
            }
          }, !0)
        };
        return Yb(), Lb(), () => {
          clearTimeout(Qb)
        }
      }), [Cb, lL, tb, Nb, ub, gL, Bb]);
      const JL = bb => ({
        left: bb.left * Eb,
        top: bb.top * Eb,
        width: (bb.right - bb.left) * Eb,
        height: (bb.bottom - bb.top) * Eb
      });
      return (0, sb.jsx)("div", {
        ref: Pb,
        className: fb()("HudPreviewBox", {
          Fill: ib
        }),
        style: {
          height: Nb.height * Eb
        },
        children: (0, sb.jsxs)("div", {
          ref: Jb,
          className: "HudPreviewStage",
          style: {
            width: Nb.width * Eb,
            height: Nb.height * Eb
          },
          children: [(0, sb.jsx)("iframe", {
            ref: eb,
            className: "HudPreviewFrame",
            title: lb("hudLayout:preview"),
            "aria-hidden": !0,
            tabIndex: -1,
            style: {
              width: Nb.width,
              height: Nb.height,
              transform: `scale(${Eb})`
            }
          }), tb && (0, yb.createPortal)((0, sb.jsx)(aL, {
            presence: Xb,
            portraitPhone: GL,
            hidden: FL,
            actionButtons: Fb,
            joystickFixed: wb,
            keysAbove: cb,
            auraBar: xb,
            trayState: iL,
            moved: kL
          }), tb.body), (0, sb.jsxs)("div", {
            className: "HudPreviewOverlay",
            ...fL.handlers,
            children: [(0, sb.jsx)("div", {
              ref: Mb,
              className: "HudPreviewSafeZone",
              style: {
                top: ub.top * Eb,
                right: ub.right * Eb,
                bottom: ub.bottom * Eb,
                left: ub.left * Eb
              }
            }), qb.map(((bb, Lb) => {
              let {
                id: Qb,
                box: Yb
              } = bb;
              return (0, sb.jsx)("div", {
                className: "HudPreviewHandle",
                style: JL((0, Zb.u)(Yb, 40 / Eb))
              }, `${Qb}:${Lb}`)
            })), zb.hudLocked.map((bb => {
              const Lb = Cb[bb];
              return Lb && (0, sb.jsx)("span", {
                className: "HudPreviewLockBadge",
                style: {
                  left: Lb.right * Eb,
                  top: Lb.top * Eb
                },
                children: (0, sb.jsx)(ob.b, {
                  name: "lock"
                })
              }, bb)
            })), (0, sb.jsx)("div", {
              ref: pb,
              className: "HudPreviewCentreLine",
              style: {
                left: Nb.width / 2 * Eb
              }
            }), Sb && wL && (0, sb.jsx)("div", {
              ref: Kb,
              className: fb()("HudPreviewRing", {
                Fixed: !Ab(Sb),
                Overlap: TL.length > 0
              }),
              style: JL(wL),
              children: (0, sb.jsx)("span", {
                className: fb()("HudPreviewRingLabel", fQ(Sb, XL, Cb, Eb, Nb)),
                children: XL
              })
            })]
          })]
        })
      })
    }
    var FQ = Qb(11132);
    const wQ = "hudFullScreen";

    function XQ(bb) {
      let {
        onScale: Lb,
        onHidden: Qb,
        onReset: Hb,
        locked: Sb,
        lockable: rb,
        onLocked: fb,
        onClose: Ab,
        ...Fb
      } = bb;
      const {
        t: wb
      } = (0, Yb.F)(), Xb = (0, Vb.useRef)(null);
      (0, Wb.o)("popup", Xb, Ab),
      function(bb) {
        const Lb = (0, Vb.useRef)(bb);
        Lb.current = bb, (0, Vb.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [wQ]: !0
          }, "");
          let bb = !1;
          const Qb = () => {
            bb = !0, Lb.current()
          };
          return window.addEventListener("popstate", Qb), () => {
            var Lb;
            window.removeEventListener("popstate", Qb), !bb && null !== (Lb = window.history.state) && void 0 !== Lb && Lb[wQ] && window.history.back()
          }
        }), [])
      }(Ab), (0, Vb.useEffect)((() => {
        function bb(bb) {
          "Escape" === bb.key && (bb.stopPropagation(), Ab())
        }
        return window.addEventListener("keydown", bb, !0), () => {
          window.removeEventListener("keydown", bb, !0)
        }
      }), [Ab]);
      const {
        selected: Gb
      } = Fb, Tb = (0, Vb.useRef)(null), kb = (0, Vb.useRef)(null), [ib, ab] = (0, Vb.useState)(!1);
      (0, FQ.e)(kb, !ib);
      const [lb, Nb] = (0, Vb.useState)(null), [xb, zb] = (0, Vb.useState)([]), [Pb, gb] = lL(), Jb = (0, Vb.useRef)(Fb.selected);
      Jb.current = Fb.selected;
      const eb = (0, Vb.useRef)({}),
        Kb = (0, Vb.useCallback)((() => {
          const bb = Tb.current;
          bb && Nb(function(bb, Lb, Qb) {
            var Yb;
            const {
              innerWidth: Vb,
              innerHeight: Hb
            } = window, Sb = bb.offsetWidth, rb = bb.offsetHeight, fb = Math.max(EL()[0], 6), mb = [];
            for (const wb of [fb, .2 * Hb, .5 * Hb - rb / 2, .33 * Hb])
              for (const bb of [.5, .3, .7]) mb.push({
                left: Math.max(0, Math.min(Vb - Sb - 6, Math.max(6, Vb * bb - Sb / 2))),
                top: wb
              });
            const Ab = mb.map((bb => ({
                left: bb.left - 6,
                top: bb.top - 6,
                right: bb.left + Sb + 6,
                bottom: bb.top + rb + 6
              }))),
              Fb = bQ(Lb, Qb);
            return mb[(0, Zb.x)(Ab, Fb, {
              avoid: Qb && null !== (Yb = Lb[Qb]) && void 0 !== Yb ? Yb : null
            })]
          }(bb, eb.current, Jb.current))
        }), []),
        pb = (0, Vb.useCallback)(((bb, Lb, Qb) => {
          zb(Lb), gb(Qb), eb.current = bb, Kb()
        }), [Kb, gb]);
      return (0, Vb.useLayoutEffect)(Kb, [Fb.selected, Kb]), (0, yb.createPortal)((0, sb.jsxs)("div", {
        ref: Xb,
        className: "HudFullScreenEditor",
        children: [(0, sb.jsx)(AQ, {
          ...Fb,
          maxHeight: window.innerHeight,
          fill: !0,
          onMeasured: pb,
          onReady: ab,
          lockable: rb
        }), (0, sb.jsxs)("div", {
          ref: Tb,
          className: "HudFullScreenToolbar",
          style: null === lb ? void 0 : {
            left: lb.left,
            top: lb.top,
            transform: "none"
          },
          children: [(0, sb.jsx)("div", {
            ref: kb,
            className: "HudFullScreenControls",
            children: (0, sb.jsx)(sL, {
              selected: Gb,
              layout: Fb.layout.hudLayouts[Fb.orientation],
              actionButtons: Fb.actionButtons,
              keyNames: Fb.keyNames,
              overlaps: xb,
              scaleCaps: Pb,
              onScale: Lb,
              onHidden: Qb,
              onReset: Hb,
              locked: Sb,
              lockable: rb,
              onLocked: fb,
              joystickFixed: Fb.joystickFixed
            })
          }), (0, sb.jsx)(mb.e, {
            className: "HudFullScreenDone",
            onClick: Ab,
            padDefaultFocus: !0,
            children: wb("hudLayout:done")
          })]
        })]
      }), document.body)
    }
    var GQ = Qb(11138);
    const TQ = [{
      colour: Qb(3888).d,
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

    function kQ(bb) {
      let {
        colour: Lb,
        previewApi: Qb
      } = bb;
      const {
        t: Hb
      } = (0, Yb.F)(), [Sb, rb] = (0, Vb.useState)(null), fb = (0, Vb.useRef)(null), mb = (0, Vb.useRef)(), Ab = (0, Vb.useRef)(!1), Fb = (0, Vb.useCallback)((() => {
        clearTimeout(mb.current), null !== fb.current && ((0, gb.Y)(fb.current), fb.current = null)
      }), []);
      return (0, Vb.useEffect)((() => Fb), [Fb]), (0, sb.jsx)(GQ.d, {
        label: Hb("hudLayout:keyColour"),
        value: null !== Sb && void 0 !== Sb ? Sb : Lb,
        swatches: TQ.map((bb => ({
          colour: bb.colour,
          label: Hb(`hudLayout:keyColour_${bb.name}`)
        }))),
        customLabel: Hb("hudLayout:keyColourCustom"),
        onChange: bb => {
          var Lb;
          fb.current = bb, rb(bb), null === (Lb = Qb.current) || void 0 === Lb || Lb.setKeyStyle({
            hudKeyColour: bb
          }), clearTimeout(mb.current), mb.current = setTimeout((() => {
            Fb(), rb(null)
          }), 250), Ab.current || (Ab.current = !0, (0, zb.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: "colour"
          }))
        }
      })
    }
    const iQ = bb => `${Math.round(100*bb)}%`;

    function aQ(bb) {
      let {
        info: Lb,
        tuple: Qb,
        props: Vb
      } = bb;
      const {
        t: Hb
      } = (0, Yb.F)();
      return (0, sb.jsx)(Xb.j, {
        name: Hb("hudLayout:size"),
        min: gb.h,
        max: gb.g,
        step: NL,
        initValue: Qb[2],
        disabled: Vb.locked.has(Lb.id),
        selectableMax: Vb.scaleCaps[Lb.id],
        cappedNote: Hb("hudLayout:sizeCapped"),
        format: iQ,
        onChange: bb => {
          Vb.onScalePreview(Lb.id, bb)
        },
        onChangeComplete: bb => {
          Vb.onScale(Lb.id, bb)
        }
      })
    }

    function lQ(bb) {
      const {
        t: Lb
      } = (0, Yb.F)(), {
        present: Qb,
        elements: Hb,
        selected: Sb,
        onSelect: rb,
        onHidden: mb,
        onReset: Ab,
        note: Fb,
        actionButtons: wb,
        keyNames: Xb,
        sizeBesidePreview: Gb,
        locked: Tb,
        lockable: kb,
        onLocked: ib
      } = bb, {
        rowIconsOpen: ab,
        onRowIconsOpen: lb
      } = bb, Nb = (0, Vb.useRef)(null), xb = null !== Sb && (ab || !(0, gb.P)(Sb));
      return (0, Vb.useEffect)((() => {
        var bb;
        const Lb = Sb ? null === (bb = Nb.current) || void 0 === bb ? void 0 : bb.querySelector(`[data-hud-row="${Sb}"]`) : null;
        if (!Lb) return;
        const Qb = Lb.closest(".SettingsMenuRight"),
          Yb = performance.now();
        let Vb = null;
        const Hb = () => {
            clearInterval(fb), null === Qb || void 0 === Qb || Qb.removeEventListener("scroll", rb)
          },
          rb = () => {
            DL() || Hb()
          },
          fb = setInterval((() => {
            const bb = performance.now();
            bb - Yb > 1500 ? Hb() : DL() ? Vb = null : null === Vb ? Vb = bb : bb - Vb >= 150 && (Hb(), function(bb) {
              var Lb;
              const Qb = bb.closest(".SettingsMenuRight"),
                Yb = null === (Lb = bb.closest(".HudLayoutSettings")) || void 0 === Lb ? void 0 : Lb.querySelector(".HudLayoutPreviewBox");
              if (!Qb || !Yb) return;
              const Vb = Yb.getBoundingClientRect().bottom + 8,
                Hb = Qb.getBoundingClientRect().bottom - 8,
                Sb = bb.getBoundingClientRect();
              Sb.top < Vb ? Qb.scrollBy({
                top: Sb.top - Vb,
                behavior: "smooth"
              }) : Sb.bottom > Hb && Qb.scrollBy({
                top: Math.min(Sb.bottom - Hb, Sb.top - Vb),
                behavior: "smooth"
              })
            }(Lb))
          }), 50);
        return null === Qb || void 0 === Qb || Qb.addEventListener("scroll", rb, {
          passive: !0
        }), Hb
      }), [Sb, xb]), (0, sb.jsx)("div", {
        ref: Nb,
        className: "SettingBoxGroup HudElementList",
        children: jb.h.filter((bb => Qb.has(bb.id) && (ab || !(0, gb.P)(bb.id)))).map((Qb => {
          const Yb = (0, gb.F)(Hb, Qb.id),
            Vb = (0, gb.t)(Hb, Qb.id),
            Nb = Qb.id === Sb,
            xb = Qb.scale && !Gb,
            zb = Fb(Qb.id, Nb);
          return (0, sb.jsxs)("div", {
            "data-hud-row": Qb.id,
            className: fb()("SettingBox HudElementRow", {
              Open: Nb,
              Hidden: Vb,
              Child: void 0 !== Qb.parent,
              Grandchild: (0, jb.p)(Qb.id).length > 1
            }),
            children: [(0, sb.jsxs)("div", {
              className: "HudElementRowHead",
              children: [(0, sb.jsx)("button", {
                type: "button",
                className: "HudElementRowName",
                "aria-expanded": xb ? Nb : void 0,
                onClick: () => {
                  rb(Qb.id)
                },
                children: (0, sb.jsxs)("span", {
                  className: "HudElementRowLabel",
                  children: [(0, jb.s)(Qb.id, wb, Lb, Xb), Qb.scale && 1 !== Yb[2] && !(Nb && xb) && (0, sb.jsxs)(sb.Fragment, {
                    children: [" ", (0, sb.jsx)("span", {
                      className: "HudElementRowSize",
                      children: iQ(Yb[2])
                    })]
                  }), xb && (0, sb.jsxs)(sb.Fragment, {
                    children: [" ", (0, sb.jsx)("span", {
                      className: "HudElementRowChevron",
                      children: "\u25be"
                    })]
                  })]
                })
              }), (0, sb.jsx)(Bb, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: Qb.id,
                actionButtons: wb,
                keyNames: Xb,
                locked: Tb.has(Qb.id),
                lockable: kb(Qb.id),
                onLocked: ib
              }), "menu" === Qb.id && (0, sb.jsx)(hb, {
                className: "HudElementRowIcon",
                open: ab,
                name: (0, jb.s)(Qb.id, wb, Lb, Xb),
                onToggle: lb
              }), "menu" !== Qb.id && (0, sb.jsx)(Eb, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: Qb.id,
                elements: Hb,
                actionButtons: wb,
                keyNames: Xb,
                onHidden: mb
              }), (0, sb.jsx)(Ob, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                onlyWhenMoved: !0,
                locked: Tb.has(Qb.id),
                id: Qb.id,
                elements: Hb,
                actionButtons: wb,
                keyNames: Xb,
                onReset: Ab
              })]
            }), Nb && xb && (0, sb.jsx)(aQ, {
              info: Qb,
              tuple: Yb,
              props: bb
            }), zb && (0, sb.jsx)("div", {
              className: "HudElementNote",
              children: zb
            })]
          }, Qb.id)
        }))
      })
    }

    function NQ(bb) {
      let {
        preview: Lb,
        quick: Qb,
        onFullScreen: Hb,
        resting: Sb,
        onSidePanel: rb
      } = bb;
      const {
        t: fb
      } = (0, Yb.F)(), Ab = mQ(), Fb = (0, Vb.useRef)(null), {
        width: wb
      } = (0, Ub.c)(Fb), Xb = Math.floor(Ab.width * Math.min(1, Lb.maxHeight / Ab.height)), Gb = wb - Xb - 12, Tb = Gb >= 130, kb = wb > 0;
      (0, Vb.useEffect)((() => {
        kb && rb(Tb)
      }), [kb, Tb, rb]);
      const ib = (0, Zb.E)(Tb ? Xb : wb, Ab.width, Ab.height, Lb.maxHeight),
        ab = Sb ? (0, sb.jsx)("div", {
          className: "HudPreviewResting",
          style: {
            height: Ab.height * ib
          }
        }) : (0, sb.jsx)(AQ, {
          ...Lb
        }),
        lb = bb => (0, sb.jsxs)(mb.ab, {
          className: "HudLayoutFullScreenButton",
          ariaLabel: fb("hudLayout:fullScreen"),
          analyticsClick: {
            id: "hud_layout.full_screen"
          },
          onClick: Hb,
          children: [(0, sb.jsx)(ob.b, {
            name: "expand"
          }), bb && (0, sb.jsx)("span", {
            children: fb("hudLayout:fullScreen")
          })]
        });
      return (0, sb.jsxs)("div", {
        ref: Fb,
        className: "SettingBox HudLayoutPreviewBox",
        children: [wb > 0 && Tb && (0, sb.jsxs)("div", {
          className: "HudLayoutPreviewRow",
          children: [(0, sb.jsx)("div", {
            style: {
              width: Xb
            },
            children: ab
          }), (0, sb.jsx)("div", {
            className: "HudLayoutSidePanel",
            children: (0, sb.jsx)(sL, {
              selected: Lb.selected,
              ...Qb,
              joystickFixed: Lb.joystickFixed,
              extra: lb(!Lb.selected || Gb >= 278)
            })
          })]
        }), wb > 0 && !Tb && (0, sb.jsxs)(sb.Fragment, {
          children: [ab, (0, sb.jsx)("div", {
            className: "HudLayoutCornerButton",
            children: lb(!1)
          })]
        })]
      })
    }
    var sQ = Qb(5961),
      xQ = Qb(3873),
      zQ = Qb(3800);
    const PQ = bb => {
      const Lb = Rb.l * ("sides" === bb ? window.innerWidth : window.innerHeight);
      return Math.min(64, 2 * Math.floor(Lb / 2))
    };

    function gQ(bb, Lb, Qb) {
      const [Yb, Vb, Hb, Sb] = bb;
      return "sides" === Lb ? [Yb, Qb, Hb, Qb] : [Qb, Vb, Qb, Sb]
    }
    const JQ = [null, null, null, null],
      eQ = bb => `${bb}px`;

    function KQ(bb) {
      let {
        safe: Lb,
        onPreview: Qb,
        onCommit: Hb
      } = bb;
      const {
        t: Sb
      } = (0, Yb.F)(), rb = (0, Rb.s)(null !== Lb && void 0 !== Lb ? Lb : JQ, window.innerWidth, window.innerHeight, OL(document).map(Math.round)), fb = (0, Vb.useRef)(null !== Lb && void 0 !== Lb ? Lb : JQ);
      fb.current = null !== Lb && void 0 !== Lb ? Lb : JQ;
      const Ab = bb => {
        const Lb = Math.min(PQ(bb), "sides" === bb ? Math.max(rb[1], rb[3]) : Math.max(rb[0], rb[2]));
        return (0, sb.jsx)(Xb.j, {
          name: Sb("sides" === bb ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
          min: 0,
          max: PQ(bb),
          step: 2,
          initValue: Lb,
          format: eQ,
          onChange: Lb => {
            Qb(gQ(fb.current, bb, Lb))
          },
          onChangeComplete: Yb => {
            if (Yb === Lb) return void Qb(fb.current);
            const Vb = gQ(fb.current, bb, Yb);
            fb.current = Vb, Hb(Vb), (0, zb.reportAnalyticsClick)({
              id: "hud_layout.safe_zone",
              value: bb
            })
          }
        })
      };
      return (0, sb.jsxs)("div", {
        className: "SettingBoxGroup HudSafeZone",
        children: [(0, sb.jsxs)("div", {
          className: "SettingBox HudSafeZoneHeader",
          children: [(0, sb.jsx)("div", {
            children: Sb("hudLayout:safeZone")
          }), (0, sb.jsx)(mb.ab, {
            active: null === Lb,
            pressed: null === Lb,
            onClick: () => {
              Hb(null)
            },
            children: Sb("hudLayout:safeZoneAuto")
          })]
        }), Ab("sides"), Ab("ends")]
      })
    }
    const pQ = {
      cluster: "hudLayout:clusterNote",
      inventory: "hudLayout:inventoryNote",
      menu: "hudLayout:menuNote",
      arrows: "hudLayout:arrowsNote",
      sprint: "hudLayout:sprintNote",
      effects: "hudLayout:effectsNote",
      zoom: "hudLayout:zoomNote",
      drop: "hudLayout:dropNote"
    };

    function MQ() {
      const {
        t: bb
      } = (0, Yb.F)(), Lb = (0, gb.lb)(), {
        clientEscMenuOptions: Qb
      } = (0, Ab.m)(["clientEscMenuOptions"]), Hb = (0, Jb.h)(), Sb = Lb.hudLayouts[Hb], [rb, fb] = (0, Vb.useState)(null), {
        rowIconsOpen: Fb,
        onRowIconsOpen: wb,
        select: Gb
      } = function(bb, Lb) {
        const [Qb, Yb] = (0, Vb.useState)((() => gb.G.some((Lb => void 0 !== bb.hudElements[Lb] || bb.hudLocked.includes(Lb))))), Hb = (0, Vb.useCallback)((bb => {
          Lb(bb), (0, gb.P)(bb) && Yb(!0)
        }), [Lb]);
        return {
          rowIconsOpen: Qb,
          onRowIconsOpen: Yb,
          select: Hb
        }
      }(Sb, fb), [Tb, kb] = (0, Vb.useState)([]), [ib, ab] = (0, Vb.useState)(null), [lb, Nb] = lL(), xb = (0, Vb.useCallback)(((bb, Lb, Qb) => {
        kb(Lb), Nb(Qb);
        const Yb = Object.keys(bb);
        ab((bb => (null === bb || void 0 === bb ? void 0 : bb.size) === Yb.length && Yb.every((Lb => bb.has(Lb))) ? bb : new Set(Yb)))
      }), [Nb]), {
        gameState: Pb
      } = (0, Ab.m)(["gameState"]), eb = (0, xQ.i)(), pb = (0, zQ.u)(), [Mb] = (0, Vb.useState)((() => {
        var bb, Lb, Qb, Yb;
        return "inGame" === Pb ? (0, LL.z)(document, eb, {
          rightOfCamera: null !== (bb = null === (Lb = pb.rightOfCamera) || void 0 === Lb ? void 0 : Lb.icon) && void 0 !== bb ? bb : null,
          leftEnd: null !== (Qb = null === (Yb = pb.leftEnd) || void 0 === Yb ? void 0 : Yb.icon) && void 0 !== Qb ? Qb : null
        }) : LL.c
      })), ob = (0, Vb.useRef)(null), Ib = (0, Vb.useRef)(null), Eb = function(bb) {
        const [Lb, Qb] = (0, Vb.useState)((() => .4 * window.innerHeight));
        return (0, Vb.useLayoutEffect)((() => {
          var Lb;
          const Yb = null === (Lb = bb.current) || void 0 === Lb ? void 0 : Lb.closest(".SettingsMenuRight");
          if (!Yb) return;
          const Vb = () => {
            const bb = Yb.clientHeight < oQ ? .4 : .5;
            Qb(Math.max(80, Yb.clientHeight * bb - 24))
          };
          Vb();
          const Hb = new ResizeObserver(Vb);
          return Hb.observe(Yb), () => {
            Hb.disconnect()
          }
        }), [bb]), Lb
      }(Ib), Ob = (0, sQ.n)(Qb.joystickMode), Bb = Qb.touchActionButtons, hb = (0, Vb.useMemo)((() => (0, LL.w)(Mb, Bb)), [Mb, Bb]), tb = (0, Vb.useMemo)((() => new Set((0, LL.s)(Mb, Bb).map((bb => LL.g[bb])))), [Mb, Bb]);
      (0, Vb.useEffect)((() => {
        (0, zb.reportAnalyticsClick)({
          id: "hud_layout.open"
        })
      }), []);
      const [Cb, qb] = (0, Vb.useState)(!1), [yb, Wb] = (0, Vb.useState)(!1), Db = (0, Vb.useRef)(null);
      (0, FQ.e)(Db, !yb);
      const [Ub, Zb] = (0, Vb.useState)(!1), nb = (0, Vb.useCallback)((() => {
        Zb(!1)
      }), []), Rb = (0, Vb.useMemo)((() => new Set(Sb.hudLocked)), [Sb.hudLocked]), db = bb => {
        var Lb, Qb;
        const Yb = (0, gb.n)(),
          Vb = bb(Yb);
        (0, gb.eb)(null !== (Lb = null === (Qb = ob.current) || void 0 === Qb ? void 0 : Qb.keepLocks(Yb, Vb)) && void 0 !== Lb ? Lb : Vb)
      }, bL = (bb, Lb) => {
        db((Qb => (0, gb.pb)(Qb, Hb, bb, Lb)))
      }, QL = (bb, Lb, Qb) => {
        bL(bb, {
          dx: Lb,
          dy: Qb
        }), (0, zb.reportAnalyticsClick)({
          id: "hud_layout.edit",
          value: `move:${bb}`
        })
      }, YL = (bb, Lb) => {
        db((Qb => (0, gb.qb)(Qb, Hb, bb, Lb)))
      }, VL = bb => {
        const Lb = jb.d[bb];
        return (Lb.move || Lb.scale) && ("joystick" !== bb || Ob) && !(0, vb.C)(bb, Sb.hudElements[bb])
      }, HL = bb => jb.d[bb].move && ("joystick" !== bb || Ob) && !Rb.has(bb), SL = new Set(jb.h.map((bb => bb.id)).filter((bb => {
        const Lb = (0, gb.P)(bb) && !Mb.rowIcons.includes(bb) || gb.x[bb].hiddenByDefault && !(0, LL.r)(Mb, bb);
        return null === ib || ib.has(bb) || (0, gb.t)(Sb.hudElements, bb) && !Lb
      }))), rL = {
        present: SL,
        actionButtons: Bb,
        keyNames: hb,
        scaleCaps: lb,
        sizeBesidePreview: Cb,
        elements: Sb.hudElements,
        selected: rb,
        onSelect: Gb,
        rowIconsOpen: Fb,
        onRowIconsOpen: wb,
        onScalePreview: (bb, Lb) => {
          var Qb;
          null === (Qb = ob.current) || void 0 === Qb || Qb.setScale(bb, Lb)
        },
        onScale: (bb, Lb) => {
          bL(bb, {
            scale: Lb
          }), (0, zb.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `size:${bb}`
          })
        },
        onHidden: (bb, Lb) => {
          bL(bb, {
            hidden: Lb
          }), (0, zb.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `${Lb?"hide":"show"}:${bb}`
          })
        },
        onReset: bb => {
          bL(bb, gb.b)
        },
        locked: Rb,
        lockable: VL,
        onLocked: YL,
        note: (Lb, Qb) => {
          const Yb = Qb && Tb.length > 0 ? bb("hudLayout:overlapsNote", {
            names: (0, jb.q)(Tb, Bb, bb, hb)
          }) : null;
          if (Qb && ub(Lb, Ob)) return (0, sb.jsxs)(sb.Fragment, {
            children: [Yb && (0, sb.jsx)("span", {
              children: Yb
            }), (0, sb.jsx)("span", {
              children: bb("hudLayout:floatingJoystickNote")
            }), !Cb && (0, sb.jsx)(cb, {})]
          });
          if (Yb) return Yb;
          const Vb = Qb && Rb.has(Lb) ? bb("hudLayout:lockedNote") : null,
            Hb = Qb && tb.has(Lb) ? bb("hudLayout:contextSlotNote") : null;
          if (Vb || Hb) return (0, sb.jsxs)(sb.Fragment, {
            children: [Vb && (0, sb.jsx)("span", {
              children: Vb
            }), Hb && (0, sb.jsx)("span", {
              children: Hb
            })]
          });
          if (Qb && (0, vb.C)(Lb, Sb.hudElements[Lb]) && HL(Lb)) return bb("hudLayout:rowIconNote");
          const rb = pQ[Lb];
          return Qb && rb ? bb(rb) : (0, jb.u)(Lb) && (0, gb.t)(Sb.hudElements, Lb) ? bb("hudLayout:inventoryHiddenNote", {
            name: (0, jb.s)(Lb, Bb, bb, hb)
          }) : null
        }
      };
      return (0, sb.jsxs)("div", {
        ref: Ib,
        className: "HudLayoutSettings",
        children: [(0, sb.jsxs)("div", {
          ref: Db,
          className: "HudLayoutBody",
          children: [(0, sb.jsx)("div", {
            className: "HudLayoutOrientation",
            children: bb("landscape" === Hb ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
          }), (0, sb.jsx)(NQ, {
            preview: {
              layout: Lb,
              orientation: Hb,
              selected: rb,
              onSelect: Gb,
              onMove: QL,
              canMove: HL,
              actionButtons: Bb,
              joystickFixed: Ob,
              presence: Mb,
              keyNames: hb,
              maxHeight: Eb,
              apiRef: ob,
              onMeasured: xb,
              onReady: Wb,
              lockable: VL
            },
            quick: {
              layout: Sb,
              actionButtons: Bb,
              keyNames: hb,
              scaleCaps: lb,
              overlaps: Tb,
              onScale: rL.onScale,
              onHidden: rL.onHidden,
              onReset: rL.onReset,
              locked: Rb,
              lockable: VL,
              onLocked: YL
            },
            onFullScreen: () => {
              Zb(!0)
            },
            resting: Ub,
            onSidePanel: qb
          }), Ub && (0, sb.jsx)(XQ, {
            layout: Lb,
            orientation: Hb,
            selected: rb,
            onSelect: Gb,
            onMove: QL,
            canMove: HL,
            actionButtons: Bb,
            joystickFixed: Ob,
            presence: Mb,
            keyNames: hb,
            onScale: rL.onScale,
            onHidden: rL.onHidden,
            onReset: rL.onReset,
            locked: Rb,
            lockable: VL,
            onLocked: YL,
            apiRef: ob,
            onClose: nb
          }), (0, sb.jsx)(KQ, {
            safe: Sb.hudSafe,
            onCommit: bb => {
              db((Lb => (0, gb.tb)(Lb, Hb, bb)))
            },
            onPreview: bb => {
              var Lb;
              null === (Lb = ob.current) || void 0 === Lb || Lb.setSafe(bb)
            }
          }), (0, sb.jsx)(Xb.c, {
            label: bb("hudLayout:snapCentre"),
            checked: Lb.hudSnapCentre,
            onClick: bb => {
              (0, gb.db)(bb)
            },
            circleInfoText: bb("hudLayout:snapCentreInfo")
          }), (0, sb.jsx)(lQ, {
            ...rL
          }), (0, sb.jsx)(Xb.g, {
            label: bb("hudLayout:shape"),
            options: gb.I.map((Lb => ({
              value: Lb,
              label: bb(`hudLayout:shape_${Lb}`)
            }))),
            value: Lb.hudShape,
            onChange: bb => {
              db((Lb => ({
                ...Lb,
                hudShape: bb
              }))), (0, zb.reportAnalyticsClick)({
                id: "hud_layout.shape",
                value: bb
              })
            }
          }), (0, sb.jsx)(Xb.j, {
            name: bb("hudLayout:opacity"),
            min: gb.f,
            max: 1,
            step: .05,
            initValue: Lb.hudKeyOpacity,
            format: bb => `${Math.round(100*bb)}%`,
            circleInfoText: bb("hudLayout:opacityInfo"),
            onChange: bb => {
              var Lb;
              null === (Lb = ob.current) || void 0 === Lb || Lb.setKeyStyle({
                hudKeyOpacity: bb
              })
            },
            onChangeComplete: bb => {
              (0, gb.$)(bb), (0, zb.reportAnalyticsClick)({
                id: "hud_layout.edit",
                value: "opacity"
              })
            }
          }), (0, sb.jsx)(kQ, {
            colour: Lb.hudKeyColour,
            previewApi: ob
          })]
        }), (0, sb.jsx)(mb.S, {
          className: "HudLayoutResetAll",
          analyticsClick: {
            id: "hud_layout.reset_all"
          },
          onClick: () => {
            !async function() {
              const bb = Kb.NotificationProvider.showPromptPopup({
                title: "hudLayout:resetAllTitle",
                subtitle: "hudLayout:resetAllSubtitle",
                confirmText: "hudLayout:resetAllConfirm",
                cancelText: "general:cancel",
                destructive: !0
              });
              !0 === await bb.getResult() && (0, gb.S)()
            }()
          },
          children: bb("hudLayout:resetAll")
        })]
      })
    }
    const oQ = 350;
    const jQ = [function() {
      const {
        t: bb
      } = (0, Yb.F)(), [Lb, Qb] = (0, Vb.useState)(!1), Hb = (0, Vb.useRef)(null);
      return (0, Vb.useEffect)((() => {
        var bb;
        Lb && (null === (bb = Hb.current) || void 0 === bb || bb.scrollIntoView({
          block: "start",
          behavior: "smooth"
        }))
      }), [Lb]), (0, sb.jsxs)("div", {
        className: "HudLayoutSection",
        children: [(0, sb.jsx)(pb.e, {
          ref: Hb,
          icon: "arrows-up-down-left-right",
          title: bb("hudLayout:title"),
          sub: bb("hudLayout:entrySub"),
          expanded: Lb,
          onClick: () => {
            Qb(!Lb)
          }
        }), Lb && (0, sb.jsx)(MQ, {})]
      })
    }, function() {
      const {
        t: bb
      } = (0, Yb.F)(), {
        gameState: Lb
      } = (0, Ab.m)(["gameState"]), Qb = (0, Pb.j)((0, Gb.j)("runningSpeed"), (0, Gb.j)("walkingSpeed")), Vb = !(0, gb.t)((0, Jb.f)().hudElements, "sprint");
      return "inGame" !== Lb || Qb ? (0, sb.jsx)(Xb.c, {
        label: bb("touchSettings:sprintKey"),
        checked: Vb,
        onClick: bb => {
          (0, gb.V)("sprint", !bb), (0, zb.reportAnalyticsClick)({
            id: "touch_settings.sprint_key",
            value: bb ? "show" : "hide"
          })
        },
        circleInfoText: bb("touchSettings:sprintKeyInfo")
      }) : null
    }, function() {
      const {
        t: bb
      } = (0, Yb.F)(), {
        joystickMode: Lb,
        touchSpeedCurve: Qb,
        autorun: Vb,
        jumpLock: Hb,
        touchEdgeGuard: Sb
      } = (0, Ab.m)(["clientEscMenuOptions"]).clientEscMenuOptions;
      return (0, sb.jsxs)(sb.Fragment, {
        children: [(0, sb.jsx)(Xb.g, {
          label: bb("settingsMenu:joystick"),
          options: Nb.Bb.map((Lb => ({
            value: Lb,
            label: bb(xb[Lb])
          }))),
          value: Lb,
          onChange: bb => {
            Ab.c.setClientEscMenuOptions({
              joystickMode: bb
            })
          },
          circleInfoText: bb("settingsMenu:joystickInfo")
        }), (0, sb.jsx)(Xb.c, {
          label: bb("settingsMenu:preciseWalking"),
          checked: Qb,
          onClick: bb => {
            Ab.c.setClientEscMenuOptions({
              touchSpeedCurve: bb
            })
          },
          circleInfoText: bb("settingsMenu:preciseWalkingInfo")
        }), (0, sb.jsx)(Xb.c, {
          label: bb("settingsMenu:autoRun"),
          checked: Vb,
          onClick: bb => {
            Ab.c.setClientEscMenuOptions({
              autorun: bb
            })
          },
          circleInfoText: bb("settingsMenu:autoRunInfo")
        }), (0, sb.jsx)(Xb.c, {
          label: bb("settingsMenu:jumpLock"),
          checked: Hb,
          onClick: bb => {
            Ab.c.setClientEscMenuOptions({
              jumpLock: bb
            })
          },
          circleInfoText: bb("settingsMenu:jumpLockInfo")
        }), (0, sb.jsx)(Xb.c, {
          label: bb("touchSettings:stopAtEdges"),
          checked: Sb,
          onClick: bb => {
            Ab.c.setClientEscMenuOptions({
              touchEdgeGuard: bb
            })
          },
          circleInfoText: bb("touchSettings:stopAtEdgesInfo")
        })]
      })
    }, function() {
      return (0, sb.jsx)(lb.d, {})
    }, function() {
      const {
        t: bb
      } = (0, Yb.F)(), {
        clientEscMenuOptions: Lb
      } = (0, Ab.m)(["clientEscMenuOptions"]);
      return (0, eb.b)() ? (0, sb.jsx)(Xb.c, {
        label: bb("settingsMenu:vibration"),
        checked: Lb.vibration,
        onClick: bb => {
          Ab.c.setClientEscMenuOptions({
            vibration: bb
          })
        },
        circleInfoText: bb("settingsMenu:vibrationInfo")
      }) : null
    }];

    function IQ() {
      return (0, sb.jsx)(sb.Fragment, {
        children: jQ.map(((bb, Lb) => (0, sb.jsx)(bb, {}, Lb)))
      })
    }
    var EQ = Qb(10968),
      OQ = Qb(10961),
      BQ = Qb(2100);

    function hQ() {
      const {
        t: bb
      } = (0, Yb.F)(), Lb = (0, EQ.n)(), Qb = OQ.f.filter((bb => void 0 !== Lb[bb])).length;
      return (0, sb.jsx)("div", {
        className: "ControlsContainer QuickChatPhrasesSection",
        children: (0, sb.jsxs)(uQ, {
          title: bb("quickChat:settingsTitle"),
          defaultOpen: !1,
          children: [OQ.f.map(((bb, Qb) => (0, sb.jsx)(tQ, {
            phraseKey: bb,
            number: Qb + 1,
            custom: Lb[bb]
          }, bb))), Qb > 1 && (0, sb.jsx)(mb.S, {
            className: "QuickChatPhrasesResetAll",
            onClick: EQ.g,
            children: bb("quickChat:resetAll")
          })]
        })
      })
    }

    function tQ(bb) {
      let {
        phraseKey: Lb,
        number: Qb,
        custom: Hb
      } = bb;
      const {
        t: Sb
      } = (0, Yb.F)(), rb = Sb(Lb), fb = null !== Hb && void 0 !== Hb ? Hb : rb, Ab = (0, Vb.useRef)(null);
      return (0, Vb.useEffect)((() => {
        const bb = Ab.current;
        return () => {
          var Qb;
          bb && (null !== (Qb = (0, EQ.c)()[Lb]) && void 0 !== Qb ? Qb : rb) === fb && (0, EQ.j)(Lb, bb.value, rb)
        }
      }), [Lb, rb, fb]), (0, sb.jsxs)("div", {
        className: "ControlRow QuickChatPhraseRow",
        children: [(0, sb.jsx)(BQ.d, {
          domRef: Ab,
          className: "QuickChatPhraseInput",
          defaultValue: fb,
          maxLength: bL.jd,
          ariaLabel: Sb("quickChat:phraseNumber", {
            number: Qb
          }),
          onEnter: () => {
            var bb;
            null === (bb = Ab.current) || void 0 === bb || bb.blur()
          },
          onBlur: () => {
            var bb;
            const Qb = Ab.current;
            Qb && ((0, EQ.j)(Lb, Qb.value, rb), Qb.value = null !== (bb = (0, EQ.c)()[Lb]) && void 0 !== bb ? bb : rb)
          }
        }, fb), (0, sb.jsx)(mb.ab, {
          className: "QuickChatPhraseReset",
          disabled: void 0 === Hb,
          ariaLabel: Sb("quickChat:resetPhrase", {
            number: Qb
          }),
          onClick: () => {
            (0, EQ.i)(Lb)
          },
          children: (0, sb.jsx)(ob.b, {
            name: "rotate-left"
          })
        })]
      })
    }
    var CQ = Qb(5882);

    function qQ() {
      const {
        t: bb
      } = (0, Yb.F)(), {
        isTouchScreen: Lb,
        clientEscMenuOptions: Qb,
        gameState: Sb
      } = (0, Ab.m)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), rb = (0, Gb.j)("ezBridging"), fb = (0, Gb.j)("ezTowering"), kb = "inGame" !== Sb || !0 === rb, ib = (0, Tb.d)(), lb = null !== ib && ("inGame" !== Sb || !0 === fb), [, Nb] = (0, Vb.useReducer)((bb => bb + 1), 0), xb = (0, ab.h)(), [zb, Pb] = (0, Vb.useState)(CQ.f);
      return (0, sb.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [xb && (0, sb.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, sb.jsx)("div", {
            children: bb("controller:settingsControlsNote")
          }), (0, sb.jsx)(mb.ab, {
            onClick: () => {
              Ab.c.set({
                openSettingsCategory: "controller"
              })
            },
            children: bb("controller:settingsOpenController")
          })]
        }), (0, Fb.isTouchscreen)() && !(0, Fb.isMobile)() ? (0, sb.jsx)(sb.Fragment, {
          children: (0, sb.jsx)(Xb.c, {
            label: bb("settingsMenu:useTouchControls"),
            checked: zb,
            onClick: bb => {
              (0, CQ.b)(bb), Pb(bb)
            }
          })
        }) : null, Lb && (0, sb.jsx)(IQ, {}), (Lb || xb) && (0, sb.jsx)(hQ, {}), kb && (0, sb.jsx)(Xb.c, {
          label: bb("settingsMenu:ezBridging"),
          checked: Qb.ezBridging,
          onClick: bb => {
            Ab.c.setClientEscMenuOptions({
              ezBridging: bb
            })
          },
          circleInfoText: bb("settingsMenu:ezBridgingInfo")
        }), lb && (0, sb.jsx)(Xb.c, {
          label: bb("settingsMenu:ezTowering"),
          checked: Qb.ezTowering,
          onClick: bb => {
            Ab.c.setClientEscMenuOptions({
              ezTowering: bb
            })
          },
          circleInfoText: bb("jump" === ib ? "ezTowering:jumpInfo" : "settingsMenu:ezToweringInfo")
        }), (0, sb.jsx)(Xb.c, {
          label: bb("settingsMenu:crouchToggle"),
          checked: Qb.crouchIsToggle,
          onClick: bb => {
            Ab.c.setClientEscMenuOptions({
              crouchIsToggle: bb
            })
          },
          circleInfoText: bb("settingsMenu:crouchToggleInfo")
        }), (0, sb.jsx)(Xb.c, {
          label: bb("settingsMenu:hideUiToggle"),
          checked: Qb.hideUiIsToggle,
          onClick: bb => {
            Ab.c.setClientEscMenuOptions({
              hideUiIsToggle: bb
            })
          },
          circleInfoText: bb("settingsMenu:hideUiToggleInfo")
        }), "mouseOnly" !== (0, wb.b)() && (0, sb.jsx)(Xb.j, {
          name: bb("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: Qb.touchscreenSensitivity,
          onChange: bb => {
            Ab.c.setClientEscMenuOptions({
              touchscreenSensitivity: bb
            })
          }
        }), !(0, Fb.isMobile)() && (0, sb.jsx)(Xb.j, {
          name: bb("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: Qb.mouseSensitivity,
          onChange: bb => {
            Ab.c.setClientEscMenuOptions({
              mouseSensitivity: bb
            })
          }
        }), !(0, Fb.isMobile)() && (0, sb.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, sb.jsx)("div", {
            className: "SliderText",
            children: bb("settingsMenu:keyBindings")
          }), Hb.g.map((Lb => (0, sb.jsx)(uQ, {
            title: bb(Lb.name.translationKey, Lb.name.params),
            defaultOpen: Hb.h.has(Lb.id),
            children: Lb.actions.map((bb => (0, sb.jsx)(cQ, {
              noaAction: bb,
              forceUpdate: Nb,
              clashesWith: Lb.clashesWith,
              showPadGlyph: xb
            }, bb)))
          }, Lb.name.translationKey))), (0, sb.jsx)(mb.S, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, Hb.B)(), Nb()
            },
            children: bb("controls:resetBindings")
          })]
        })]
      })
    }

    function uQ(bb) {
      let {
        title: Lb,
        defaultOpen: Qb,
        children: Yb
      } = bb;
      const [Hb, Sb] = (0, Vb.useState)(Qb);
      return (0, sb.jsxs)("div", {
        className: fb()("ControlsSection", {
          Collapsed: !Hb
        }),
        children: [(0, sb.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            Sb(!Hb)
          },
          children: [(0, sb.jsx)("div", {
            className: "ControlsSectionTitle",
            children: Lb
          }), (0, sb.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), Hb && (0, sb.jsx)("div", {
          className: "ControlsSectionRows",
          children: Yb
        })]
      })
    }

    function cQ(bb) {
      let {
        noaAction: Lb,
        forceUpdate: Qb,
        clashesWith: rb,
        showPadGlyph: Ab
      } = bb;
      const {
        t: Fb
      } = (0, Yb.F)(), wb = (0, ib.c)(Lb), [Xb, Gb] = (0, Vb.useState)(!1), [Tb, ab] = (0, Vb.useState)("controls:clickToEnterNewBinding"), [lb, Nb] = (0, Vb.useState)(null), [xb, zb] = (0, Vb.useState)(null), Pb = (0, Vb.useRef)(null);
      (0, Vb.useEffect)((() => {
        Xb && Pb.current && Pb.current.focus()
      }), [Xb]);
      const gb = Hb.p[Lb].filter((bb => Sb.i[bb]));
      let Jb = null;
      const eb = [],
        Kb = rb.flatMap((bb => {
          var Lb, Qb;
          return null !== (Lb = null === (Qb = Hb.g.find((Lb => Lb.id === bb))) || void 0 === Qb ? void 0 : Qb.actions) && void 0 !== Lb ? Lb : []
        }));
      for (const Yb of Kb) {
        if (Yb === Lb) continue;
        const bb = Hb.p[Yb];
        for (const Lb of bb) gb.includes(Lb) && eb.push(Fb(Hb.t[Yb].translationKey, Hb.t[Yb].params))
      }
      eb.length > 0 && (Jb = Fb("controls:sharedBindingsWarning") + " ", Jb += eb.join(", "));
      const pb = () => {
          Gb(!1), Nb(null), ab("controls:clickToEnterNewBinding"), zb(null)
        },
        Mb = () => "BindingInput_" + Lb;
      return (0, sb.jsxs)("div", {
        className: fb()("ControlRow", {
          WarningBorder: null !== Jb
        }),
        children: [(0, sb.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, sb.jsxs)("div", {
            className: "ControlName",
            children: [Fb(Hb.t[Lb].translationKey, Hb.t[Lb].params), Ab && wb && (0, sb.jsx)(kb.e, {
              glyph: wb,
              className: "ControlPadGlyph"
            })]
          }), (0, sb.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, sb.jsxs)("div", {
              className: "ControlBindingsList",
              children: [gb.map((bb => (0, sb.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, sb.jsx)("div", {
                  children: (0, Hb.j)(bb)
                }), (0, sb.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const Yb = (0, Hb.u)(Lb, bb);
                    Yb.isError() ? zb(Yb.asError().message) : zb(null), Qb()
                  },
                  children: "\xd7"
                })]
              }, bb))), !Xb && (0, sb.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                onClick: () => {
                  Gb(!0), zb(null)
                },
                children: (0, sb.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), Xb && (0, sb.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, sb.jsxs)("div", {
                className: "InputContainer",
                children: [(0, sb.jsx)("div", {
                  className: "InputOverlay",
                  children: lb ? (0, Hb.j)(lb) : (0, sb.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: Fb(Tb)
                  })
                }), (0, sb.jsx)("input", {
                  ref: Pb,
                  id: Mb(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: bb => {
                    if ("Escape" === bb.code) return pb(), bb.preventDefault(), void bb.stopPropagation();
                    const Lb = bb.code;
                    Sb.d.includes(Lb) ? (zb(null), Nb(Lb)) : (zb("controls:keyIsReserved"), Nb(null)), bb.preventDefault(), bb.stopPropagation()
                  },
                  onMouseDown: bb => {
                    const Lb = "Mouse" + (bb.button + 1);
                    document.activeElement && document.activeElement.id === Mb() ? Sb.d.includes(Lb) ? (zb(null), Nb(Lb)) : (zb("controls:keyIsReserved"), Nb(null)) : ab("controls:enterNewBinding"), bb.stopPropagation()
                  },
                  onBlur: () => {
                    ab("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, sb.jsx)(mb.e, {
                onPointerDown: bb => {
                  bb.preventDefault()
                },
                onClick: () => {
                  (0, Hb.d)(Lb, lb), Qb(), pb()
                },
                className: "ControlBindingAddButton",
                disabled: null === lb,
                children: Fb("general:add")
              }), (0, sb.jsx)("div", {
                className: "ControlBindingAddCancel",
                onClick: () => {
                  pb()
                },
                children: "\xd7"
              })]
            }), xb && (0, sb.jsx)("div", {
              className: "ControlBindingError",
              children: Fb(xb)
            })]
          })]
        }), Jb && (0, sb.jsx)("div", {
          className: "ControlRowWarning",
          children: Jb
        })]
      })
    }
  },
  11072: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Sb
    });
    var Yb = Qb(73),
      Vb = Qb(1729),
      Hb = Qb(1569);
    const Sb = (0, Yb.forwardRef)((function(bb, Lb) {
      let {
        icon: Qb,
        title: Yb,
        sub: Sb,
        expanded: rb,
        onClick: fb
      } = bb;
      return (0, Hb.jsxs)("button", {
        ref: Lb,
        type: "button",
        className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
        "aria-expanded": rb,
        onClick: fb,
        children: [(0, Hb.jsx)(Vb.b, {
          name: Qb,
          className: "FeaturedSettingsEntryIcon"
        }), (0, Hb.jsxs)("span", {
          className: "FeaturedSettingsEntryText",
          children: [(0, Hb.jsx)("span", {
            className: "FeaturedSettingsEntryTitle",
            children: Yb
          }), (0, Hb.jsx)("span", {
            className: "FeaturedSettingsEntrySub",
            children: Sb
          })]
        }), (0, Hb.jsx)("span", {
          className: "FeaturedSettingsEntryChevron",
          children: "\u25be"
        })]
      })
    }))
  },
  11138: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Sb
    });
    var Yb = Qb(1385),
      Vb = Qb.n(Yb),
      Hb = Qb(1569);

    function Sb(bb) {
      let {
        label: Lb,
        value: Qb,
        swatches: Yb,
        customLabel: Sb,
        onChange: rb
      } = bb;
      const fb = !Yb.some((bb => bb.colour === Qb));
      return (0, Hb.jsxs)("div", {
        className: "SettingBox SettingsColourRow",
        children: [(0, Hb.jsx)("div", {
          className: "SliderText",
          children: Lb
        }), (0, Hb.jsxs)("div", {
          className: "SettingsSwatches",
          role: "radiogroup",
          "aria-label": Lb,
          children: [Yb.map((bb => (0, Hb.jsx)("button", {
            type: "button",
            role: "radio",
            "aria-checked": bb.colour === Qb,
            "aria-label": bb.label,
            "data-pad-focusable": !0,
            className: Vb()("SettingsSwatch", {
              Selected: bb.colour === Qb
            }),
            style: {
              background: bb.colour
            },
            onClick: () => {
              rb(bb.colour)
            }
          }, bb.colour))), (0, Hb.jsx)("label", {
            className: Vb()("SettingsSwatch SettingsSwatchCustom", {
              Selected: fb
            }),
            style: fb ? {
              background: Qb
            } : void 0,
            title: Sb,
            "data-pad-focusable": !0,
            children: (0, Hb.jsx)("input", {
              type: "color",
              "aria-label": Sb,
              value: Qb,
              onChange: bb => {
                rb(bb.target.value)
              }
            })
          })]
        })]
      })
    }
  },
  11132: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Vb
    });
    var Yb = Qb(73);

    function Vb(bb, Lb) {
      (0, Yb.useEffect)((() => {
        var Qb;
        null === (Qb = bb.current) || void 0 === Qb || Qb.toggleAttribute("inert", Lb)
      }), [bb, Lb])
    }
  },
  10873: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => ib,
      g: () => kb,
      i: () => Ab,
      j: () => ab,
      n: () => lb,
      o: () => wb
    });
    var Yb = Qb(2087),
      Vb = Qb(2173);
    const Hb = bb => bb >= 56320 && bb <= 57343,
      Sb = bb => bb >= 55296 && bb <= 56319,
      rb = (bb, Lb) => Lb >= 2 && Hb(bb.charCodeAt(Lb - 1)) && Sb(bb.charCodeAt(Lb - 2)) ? Lb - 2 : Math.max(0, Lb - 1),
      fb = (bb, Lb) => {
        let Qb;
        var Yb, Vb;
        return Qb = bb.start !== bb.end ? Lb < 0 ? bb.start : bb.end : Lb < 0 ? rb(bb.value, bb.start) : (Yb = bb.value, (Vb = bb.start) + 1 < Yb.length && Sb(Yb.charCodeAt(Vb)) && Hb(Yb.charCodeAt(Vb + 1)) ? Vb + 2 : Math.min(Yb.length, Vb + 1)), {
          value: bb.value,
          start: Qb,
          end: Qb
        }
      },
      mb = ["text", "search", "url", "email", "tel", "password", "number"],
      Ab = bb => !(!(0, Vb.b)(bb) || bb.isContentEditable || bb.hasAttribute("data-pad-no-osk")) && (bb instanceof HTMLTextAreaElement || bb instanceof HTMLInputElement && mb.includes(bb.type)),
      Fb = bb => null !== bb.selectionStart,
      wb = bb => {
        var Lb, Qb;
        const {
          value: Yb
        } = bb;
        return {
          value: Yb,
          start: null !== (Lb = bb.selectionStart) && void 0 !== Lb ? Lb : Yb.length,
          end: null !== (Qb = bb.selectionEnd) && void 0 !== Qb ? Qb : Yb.length
        }
      },
      Xb = (bb, Lb, Qb) => {
        if (bb.readOnly) return;
        const Vb = bb instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(Vb, "value").set.call(bb, Lb.value), Fb(bb) && bb.setSelectionRange(Lb.start, Lb.end), (0, Yb.e)(bb, new InputEvent("input", {
          bubbles: !0,
          inputType: Qb
        }))
      };
    let Gb = !1;
    const Tb = (bb, Lb) => !!document.execCommand(bb, !1, Lb) || (Gb || (Gb = !0, console.warn(`execCommand("${bb}") failed; the on-screen keyboard is setting the value directly`)), !1),
      kb = (bb, Lb) => {
        Tb("insertText", Lb) || Xb(bb, function(bb, Lb) {
          let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
          const Yb = bb.value.slice(0, bb.start),
            Vb = bb.value.slice(bb.end);
          let Hb = Qb < 0 ? Lb.length : Math.max(0, Qb - Yb.length - Vb.length);
          Hb > 0 && Hb < Lb.length && Sb(Lb.charCodeAt(Hb - 1)) && Hb--;
          const rb = Lb.slice(0, Hb),
            fb = Yb.length + rb.length;
          return {
            value: Yb + rb + Vb,
            start: fb,
            end: fb
          }
        }(wb(bb), Lb, bb.maxLength), "insertText")
      },
      ib = bb => {
        Tb("delete") || Xb(bb, (bb => {
          const Lb = bb.start === bb.end ? rb(bb.value, bb.start) : bb.start;
          return {
            value: bb.value.slice(0, Lb) + bb.value.slice(bb.end),
            start: Lb,
            end: Lb
          }
        })(wb(bb)), "deleteContentBackward")
      },
      ab = (bb, Lb) => {
        if (!Fb(bb)) return;
        const Qb = fb(wb(bb), Lb);
        bb.setSelectionRange(Qb.start, Qb.end)
      },
      lb = bb => {
        Fb(bb) && 0 === bb.selectionStart && 0 === bb.selectionEnd && bb.setSelectionRange(bb.value.length, bb.value.length)
      }
  },
  11025: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => fb
    });
    var Yb = Qb(23),
      Vb = Qb(2722),
      Hb = Qb(1694),
      Sb = Qb(1744),
      rb = Qb(5752);
    const fb = async () => {
      if ((0, Sb.m)()) {
        if (!0 !== await Hb.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            destructive: !0
          }).getResult() || "inGame" !== Yb.c.get("gameState")) return
      }
      const bb = await (0, rb.e)();
      "stay" !== bb && "inGame" === Yb.c.get("gameState") && ("save" === bb && (0, rb.i)(), (0, Vb.f)())
    }
  },
  11029: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => fb,
      e: () => Hb,
      g: () => Sb,
      k: () => Vb,
      m: () => rb
    });
    var Yb = Qb(2457);
    const Vb = "controllerPadShopOpen",
      Hb = bb => Yb.p.includes(bb),
      Sb = bb => Object.values(bb).some((bb => !1 !== bb.canBuy && !bb.isRewardedAd)),
      rb = (bb, Lb, Qb) => {
        var Yb, Vb, Sb, rb;
        const fb = bb.filter((bb => !Hb(bb))),
          mb = null !== Lb && bb.includes(Lb) ? Lb : null;
        return null !== mb && !Hb(mb) && Qb(mb) ? mb : null !== (Yb = null !== (Vb = null !== (Sb = null !== (rb = fb.find(Qb)) && void 0 !== rb ? rb : fb[0]) && void 0 !== Sb ? Sb : mb) && void 0 !== Vb ? Vb : bb[0]) && void 0 !== Yb ? Yb : null
      },
      fb = bb => bb.userInput || bb.isRewardedAd || "boolean" === typeof bb.isSelected ? null : JSON.stringify([bb.image, bb.cost, bb.currency, bb.amount, bb.customTitle, bb.buyButtonText, bb.description, bb.canBuy])
  },
  11051: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => mb,
      h: () => Ab
    });
    var Yb = Qb(73),
      Vb = Qb(1804),
      Hb = Qb(2412),
      Sb = Qb(1763),
      rb = Qb(1787),
      fb = Qb(1569);
    const mb = () => {
        const bb = (0, Sb.s)();
        if ((0, Yb.useEffect)((() => {
            (0, Sb.i)()
          }), []), !bb) return null;
        const {
          ControllerCategory: Lb
        } = bb;
        return (0, fb.jsx)(rb.d, {
          children: (0, fb.jsx)(Lb, {})
        })
      },
      Ab = () => {
        var bb;
        const Lb = (0, Sb.s)(),
          [, Qb] = (0, Yb.useReducer)((bb => bb + 1), 0);
        return (0, Vb.d)(Hb.c, Qb), null !== (bb = null === Lb || void 0 === Lb ? void 0 : Lb.hasActivePad()) && void 0 !== bb && bb
      }
  },
  10867: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      A: () => mb,
      B: () => Jb,
      F: () => xb,
      J: () => zb,
      N: () => kb,
      P: () => fb,
      T: () => Ab,
      e: () => ib,
      g: () => gb,
      j: () => sb,
      k: () => Nb,
      n: () => Gb,
      q: () => Tb,
      s: () => wb,
      v: () => Xb,
      w: () => Pb
    });
    var Yb = Qb(30),
      Vb = Qb(2087),
      Hb = Qb(10871),
      Sb = Qb(10873),
      rb = Qb(2778);
    const fb = bb => (0, Sb.i)(bb),
      mb = bb => {
        const Lb = bb.getBoundingClientRect();
        return {
          x: Lb.left + Lb.width / 2,
          y: Lb.top + Lb.height / 2
        }
      },
      Ab = (bb, Lb, Qb) => ({
        bubbles: !0,
        cancelable: !0,
        composed: !0,
        view: window,
        clientX: bb.x,
        clientY: bb.y,
        screenX: bb.x,
        screenY: bb.y,
        button: Lb,
        buttons: Qb,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: !0
      }),
      Fb = (bb, Lb) => {
        (0, Vb.e)(bb, Lb)
      },
      wb = function(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const Yb = 0 === Qb ? 1 : 2;
        Fb(bb, new PointerEvent("pointerdown", Ab(Lb, Qb, Yb))), Fb(bb, new MouseEvent("mousedown", Ab(Lb, Qb, Yb)))
      },
      Xb = function(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        Fb(bb, new PointerEvent("pointerup", Ab(Lb, Qb, 0))), Fb(bb, new MouseEvent("mouseup", Ab(Lb, Qb, 0)))
      },
      Gb = function(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        wb(bb, Lb, Qb), Xb(bb, Lb, Qb), Fb(bb, 0 === Qb ? new MouseEvent("click", Ab(Lb, 0, 0)) : new MouseEvent("contextmenu", Ab(Lb, 2, 0)))
      },
      Tb = function(bb, Lb, Qb) {
        let {
          leaveBelow: Yb = null,
          enterBelow: Vb = null
        } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        if (bb !== Lb) {
          if (null !== bb && void 0 !== bb && bb.isConnected) {
            const Vb = {
              ...Ab(Qb, 0, 0),
              relatedTarget: Lb
            };
            Fb(bb, new PointerEvent("pointerout", Vb)), Fb(bb, new MouseEvent("mouseout", Vb));
            const Hb = bb => !!Lb && bb.contains(Lb) || !!Yb && bb.contains(Yb);
            for (let Lb = bb; Lb && !Hb(Lb); Lb = Lb.parentElement) Fb(Lb, new PointerEvent("pointerleave", {
              ...Vb,
              bubbles: !1
            })), Fb(Lb, new MouseEvent("mouseleave", {
              ...Vb,
              bubbles: !1
            }))
          }
          if (Lb) {
            const Yb = {
              ...Ab(Qb, 0, 0),
              relatedTarget: bb
            };
            Fb(Lb, new PointerEvent("pointerover", Yb)), Fb(Lb, new MouseEvent("mouseover", Yb));
            const Hb = [],
              Sb = Lb => !(null === bb || void 0 === bb || !bb.isConnected) && Lb.contains(bb) || !!Vb && Lb.contains(Vb);
            for (let bb = Lb; bb && !Sb(bb); bb = bb.parentElement) Hb.push(bb);
            for (const bb of Hb.reverse()) Fb(bb, new PointerEvent("pointerenter", {
              ...Yb,
              bubbles: !1
            })), Fb(bb, new MouseEvent("mouseenter", {
              ...Yb,
              bubbles: !1
            }));
            Fb(Lb, new PointerEvent("pointermove", Ab(Qb, 0, 0))), Fb(Lb, new MouseEvent("mousemove", Ab(Qb, 0, 0)))
          }
        } else Lb && (Fb(Lb, new PointerEvent("pointermove", Ab(Qb, 0, 0))), Fb(Lb, new MouseEvent("mousemove", Ab(Qb, 0, 0))))
      },
      kb = bb => {
        Yb.i.YF(Hb.c, bb)
      },
      ib = bb => {
        if (fb(bb)) return void kb(bb);
        const Lb = bb.hasAttribute("data-pad-focusable") ? bb.querySelector("a[href]") : null,
          Qb = null !== Lb && void 0 !== Lb ? Lb : bb;
        Gb(Qb, mb(Qb))
      },
      ab = ".Dropdown-root.is-open",
      lb = bb => {
        const Lb = bb.querySelector(".Dropdown-control");
        return ib(Lb), Lb
      },
      Nb = bb => {
        var Lb;
        const Qb = null !== (Lb = bb.closest(ab)) && void 0 !== Lb ? Lb : bb.querySelector(ab);
        return Qb ? lb(Qb) : null
      },
      sb = bb => {
        for (const Lb of document.querySelectorAll(ab)) Lb.contains(bb) || lb(Lb)
      },
      xb = bb => null !== bb.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
      zb = bb => {
        const Lb = bb ? document.elementFromPoint(bb.x, bb.y) : null;
        return !(null === Lb || void 0 === Lb || !Lb.closest("[data-pad-repeat]"))
      },
      Pb = bb => {
        var Lb;
        return null !== (Lb = [...bb.querySelectorAll("[data-pad-back]")].find(rb.n)) && void 0 !== Lb ? Lb : null
      },
      gb = bb => {
        const Lb = Pb(bb);
        return !!Lb && (ib(Lb), !0)
      },
      Jb = bb => {
        var Lb, Qb, Yb, Vb;
        return null !== (Lb = null !== (Qb = null !== (Yb = bb.getAttribute("data-pad-key")) && void 0 !== Yb ? Yb : bb.getAttribute("href")) && void 0 !== Qb ? Qb : null === (Vb = bb.querySelector("a[href]")) || void 0 === Vb ? void 0 : Vb.getAttribute("href")) && void 0 !== Lb ? Lb : null
      }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);