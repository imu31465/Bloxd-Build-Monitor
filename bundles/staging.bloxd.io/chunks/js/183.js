export const id = 183;
export const ids = [183];
export const modules = {
  11596: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => ox
    });
    var Kx = Hx(25),
      rx = Hx(1391),
      vx = Hx(9104),
      Bx = Hx(1482);

    function ox(xx) {
      let {
        note: Ex
      } = xx;
      const {
        t: Hx
      } = (0, rx.J)(), {
        clientEscMenuOptions: ox
      } = (0, Kx.j)(["clientEscMenuOptions"]);
      return (0, Bx.jsx)(vx.d, {
        label: Hx("touchSettings:actionButtons"),
        checked: ox.touchActionButtons,
        onClick: xx => {
          Kx.d.setClientEscMenuOptions({
            touchActionButtons: xx
          })
        },
        circleInfoText: Hx("touchSettings:actionButtonsInfo"),
        note: Ex
      })
    }
  },
  11583: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => OH,
      d: () => LH
    });
    var Kx = Hx(1391),
      rx = Hx(76),
      vx = Hx(2407),
      Bx = Hx(2413),
      ox = Hx(1311),
      fx = Hx.n(ox),
      cx = Hx(1475),
      Tx = Hx(1772),
      px = Hx(25),
      hx = Hx(113),
      Px = Hx(771),
      Zx = Hx(9104),
      jx = Hx(4028),
      Yx = Hx(917),
      Sx = Hx(2420),
      dx = Hx(2426),
      Gx = Hx(11589),
      ux = Hx(11596),
      ax = Hx(452),
      Rx = Hx(1482);
    const tx = {
      floating: "settingsMenu:joystickFloating",
      fixed_shown: "settingsMenu:joystickFixed",
      fixed_hidden: "settingsMenu:joystickHidden"
    };
    var Ax = Hx(1811),
      bx = Hx(11598),
      Qx = Hx(4088),
      nx = Hx(4142);
    var wx = Hx(11604);
    var Dx = Hx(1662),
      Fx = Hx(11612),
      Xx = Hx(1729),
      qx = Hx(1700),
      gx = Hx(11614);

    function Vx(xx) {
      let {
        className: Ex,
        keepPlace: Hx
      } = xx;
      return Hx ? (0, Rx.jsx)("div", {
        className: fx()(Ex, "Placeholder")
      }) : null
    }

    function Ix(xx) {
      let {
        id: Ex,
        elements: Hx,
        actionButtons: rx,
        keyNames: vx,
        className: Bx,
        keepPlace: ox,
        onHidden: fx
      } = xx;
      const {
        t: cx
      } = (0, Kx.J)();
      if (!gx.i[Ex].hide) return (0, Rx.jsx)(Vx, {
        className: Bx,
        keepPlace: ox
      });
      const px = (0, Qx.v)(Hx, Ex);
      return (0, Rx.jsx)(Tx.ab, {
        className: Bx,
        ariaLabel: cx(px ? "hudLayout:showElement" : "hudLayout:hideElement", {
          name: (0, gx.A)(Ex, rx, cx, vx)
        }),
        pressed: !px,
        onClick: () => {
          fx(Ex, !px)
        },
        children: (0, Rx.jsx)(qx.c, {
          name: px ? "eye-slash" : "eye"
        })
      })
    }

    function lx(xx) {
      let {
        id: Ex,
        elements: Hx,
        actionButtons: rx,
        keyNames: vx,
        className: Bx,
        keepPlace: ox,
        onlyWhenMoved: fx,
        locked: cx,
        onReset: px
      } = xx;
      const {
        t: hx
      } = (0, Kx.J)(), Px = (0, Qx.R)(Hx[Ex]);
      return fx && Px ? (0, Rx.jsx)(Vx, {
        className: Bx,
        keepPlace: ox
      }) : (0, Rx.jsx)(Tx.ab, {
        className: Bx,
        disabled: Px || cx,
        ariaLabel: hx("hudLayout:resetElement", {
          name: (0, gx.A)(Ex, rx, hx, vx)
        }),
        analyticsClick: {
          id: "hud_layout.reset_element",
          value: Ex
        },
        onClick: xx => {
          fx && Mx(xx.currentTarget), px(Ex)
        },
        children: (0, Rx.jsx)(qx.c, {
          name: "rotate-left"
        })
      })
    }

    function yx(xx) {
      let {
        id: Ex,
        actionButtons: Hx,
        keyNames: rx,
        className: vx,
        keepPlace: Bx,
        locked: ox,
        lockable: fx,
        onLocked: cx
      } = xx;
      const {
        t: px
      } = (0, Kx.J)();
      return fx || ox ? (0, Rx.jsx)(Tx.ab, {
        className: vx,
        ariaLabel: px(ox ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
          name: (0, gx.A)(Ex, Hx, px, rx)
        }),
        pressed: ox,
        active: ox,
        analyticsClick: {
          id: "hud_layout.edit",
          value: `${ox?"unlock":"lock"}:${Ex}`
        },
        onClick: () => {
          cx(Ex, !ox)
        },
        children: (0, Rx.jsx)(qx.c, {
          name: ox ? "lock" : "lock-open"
        })
      }) : (0, Rx.jsx)(Vx, {
        className: vx,
        keepPlace: Bx
      })
    }

    function Ux(xx) {
      let {
        className: Ex,
        open: Hx,
        name: rx,
        onToggle: vx
      } = xx;
      const {
        t: Bx
      } = (0, Kx.J)();
      return (0, Rx.jsx)(Tx.ab, {
        className: Ex,
        ariaLabel: Bx(Hx ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
          name: rx
        }),
        pressed: Hx,
        analyticsClick: {
          id: "hud_layout.children",
          value: Hx ? "close" : "open"
        },
        onClick: () => {
          vx(!Hx)
        },
        children: (0, Rx.jsx)(qx.c, {
          name: Hx ? "angle-up" : "angle-down"
        })
      })
    }

    function kx(xx, Ex) {
      var Hx;
      xx.contains(document.activeElement) && Ex.focus({
        preventScroll: !0
      }), null === (Hx = (0, Xx.g)()) || void 0 === Hx || Hx.handOverPadFocus(xx, Ex)
    }

    function Mx(xx) {
      const Ex = xx.closest("[data-hud-row]"),
        Hx = null === Ex || void 0 === Ex ? void 0 : Ex.querySelector(".HudElementRowName");
      return !(!Ex || !Hx) && (kx(Ex, Hx), !0)
    }
    const Jx = "button:not(:disabled), [role=button]:not([aria-disabled='true'])";

    function ex(xx, Ex) {
      return "joystick" === xx && !Ex
    }

    function mx() {
      const {
        t: xx
      } = (0, Kx.J)();
      return (0, Rx.jsx)(Tx.ab, {
        className: "HudFixJoystickButton",
        analyticsClick: {
          id: "hud_layout.fix_joystick"
        },
        onClick: xx => {
          const Ex = xx.currentTarget;
          if (!Mx(Ex)) {
            const xx = function(xx) {
              var Ex, Hx;
              const Kx = [xx.previousElementSibling, xx.nextElementSibling].find((xx => xx instanceof HTMLElement && xx.matches(Jx)));
              return null !== (Ex = null !== Kx && void 0 !== Kx ? Kx : null === (Hx = xx.closest(".HudLayoutSidePanel, .HudFullScreenToolbar")) || void 0 === Hx ? void 0 : Hx.querySelector(`:is(${Jx}):not(.HudFixJoystickButton)`)) && void 0 !== Ex ? Ex : null
            }(Ex);
            xx && kx(Ex, xx)
          }
          px.d.setClientEscMenuOptions({
            joystickMode: "fixed_shown"
          })
        },
        children: xx("hudLayout:fixJoystick")
      })
    }
    var Lx = Hx(89),
      Ox = Hx(1497),
      Wx = Hx(4629),
      ix = Hx(5231),
      zx = Hx(11622),
      Nx = Hx(11631),
      Cx = Hx(4133),
      sx = Hx(4149),
      xE = Hx(5607),
      EE = Hx(468),
      HE = Hx(11634);
    const KE = xx => ({
      [gx.f]: xx
    });

    function rE(xx) {
      let {
        id: Ex,
        slot: Hx,
        icon: Kx,
        label: vx,
        hidden: Bx,
        className: ox,
        face: cx
      } = xx;
      const Tx = (0, rx.useRef)(null);
      return (0, rx.useLayoutEffect)((() => {
        cx && Tx.current && (0, HE.m)(Tx.current, cx)
      }), [cx]), (0, Rx.jsxs)("div", {
        className: fx()("TouchKeyHit", `TouchSlot${Hx}`, ox, {
          HudPreviewGhost: Bx.has(Ex)
        }),
        ...KE(Ex),
        children: [cx && (0, Rx.jsx)("div", {
          ref: Tx,
          className: fx()("TouchKey", {
            Labelled: cx.classList.contains("Labelled")
          })
        }), !cx && (0, Rx.jsxs)("div", {
          className: fx()("TouchKey", {
            Labelled: void 0 !== vx
          }),
          children: [Kx && (0, Rx.jsx)(qx.c, {
            name: Kx
          }), void 0 !== vx && (0, Rx.jsx)("span", {
            className: "TouchKeyLabel",
            children: vx
          })]
        })]
      })
    }

    function vE(xx) {
      let {
        item: Ex,
        selected: Hx
      } = xx;
      const Kx = (0, rx.useRef)(null);
      return (0, rx.useLayoutEffect)((() => {
        Kx.current && (0, HE.m)(Kx.current, Ex)
      }), [Ex]), (0, Rx.jsx)("div", {
        ref: Kx,
        className: fx()("InvenItem", {
          Selected: Hx
        })
      })
    }
    const BE = {
        emotes: "face-smile",
        perspective: "video",
        scoreboard: "list",
        tasks: "bars",
        cosmetics: "shirt",
        invite: "user-plus",
        settings: "gear"
      },
      oE = xx => void 0 === xx ? {} : {
        style: {
          "--parked": xx
        }
      };

    function fE(xx) {
      let {
        id: Ex,
        hidden: Hx,
        parked: Kx,
        unslotted: rx = !1
      } = xx;
      return (0, Rx.jsx)("div", {
        className: fx()("TopRightIcon", sx.s[Ex], {
          HudPreviewGhost: Hx.has(Ex),
          [Cx.d]: void 0 !== Kx,
          [Cx.g]: rx
        }),
        ...oE(Kx),
        children: (0, Rx.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          ...KE(Ex),
          children: (0, Rx.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, Rx.jsx)(qx.c, {
              name: BE[Ex]
            })
          })
        })
      })
    }

    function cE(xx) {
      let {
        portraitPhone: Ex,
        icons: Hx,
        pinnedIcons: Kx,
        hidden: vx,
        moved: Bx,
        trayState: ox
      } = xx;
      const cx = Ex ? (0, Cx.L)(Hx) : [],
        Tx = Hx.filter((xx => "settings" === xx)),
        px = Hx.filter((xx => "settings" !== xx && !cx.includes(xx))).reverse(),
        hx = cx.length > 0 && "gone" === ox,
        Px = [...Tx, ...hx ? ["tray"] : [], ...px].filter((xx => "tray" === xx || vx.has(xx) && !Bx.has(xx))),
        Zx = xx => {
          const Ex = Px.indexOf(xx);
          return Ex < 0 ? void 0 : Ex
        },
        jx = (xx, Ex) => (0, Rx.jsx)(fE, {
          id: xx,
          hidden: vx,
          parked: Ex ? Zx(xx) : void 0,
          unslotted: Ex && vx.has(xx) && Bx.has(xx)
        }, xx);
      return (0, Rx.jsxs)("div", {
        className: fx()("TopRightIcons TouchInGame", {
          Column: Ex
        }),
        children: [Tx.map((xx => jx(xx, !0))), cx.length > 0 && (0, Rx.jsxs)("div", {
          className: fx()("TopRightIcon TopRightTrayToggle Open", {
            [Cx.d]: hx
          }),
          ...oE(Zx("tray")),
          children: [(0, Rx.jsx)("div", {
            className: fx()("UiItemIcon SmallTextBold", {
              HudPreviewGhost: "filled" !== ox
            }),
            children: (0, Rx.jsx)("div", {
              className: "ScaleOnHover",
              children: (0, Rx.jsx)(qx.c, {
                name: "ellipsis"
              })
            })
          }), (0, Rx.jsx)("div", {
            className: "TopRightTray",
            children: cx.map((xx => jx(xx, !1)))
          })]
        }), px.map((xx => (0, Rx.jsxs)(rx.Fragment, {
          children: ["perspective" === xx && null !== Kx.rightOfCamera && (0, Rx.jsx)(TE, {
            icon: Kx.rightOfCamera
          }), jx(xx, !0)]
        }, xx))), null !== Kx.leftEnd && (0, Rx.jsx)(TE, {
          icon: Kx.leftEnd
        })]
      })
    }

    function TE(xx) {
      let {
        icon: Ex
      } = xx;
      return (0, Rx.jsx)("div", {
        className: "TopRightIcon",
        children: (0, Rx.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          children: (0, Rx.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, Rx.jsx)(qx.c, {
              name: Ex
            })
          })
        })
      })
    }

    function pE() {
      return (0, Rx.jsx)("div", {
        className: "SocialBarContainer",
        children: (0, Rx.jsx)("div", {
          className: "SocialBarOuter",
          children: (0, Rx.jsx)("div", {
            className: "SocialBar",
            children: (0, Rx.jsx)("div", {
              className: "CondensedSocialBarInner",
              children: (0, Rx.jsx)("div", {
                className: "CondensedSectionsContainer",
                children: (0, Rx.jsxs)("div", {
                  className: "CondensedSections",
                  children: [(0, Rx.jsxs)("div", {
                    className: "CondensedSection CondensedSectionFriendRequests",
                    children: [(0, Rx.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, Rx.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, Rx.jsx)(qx.c, {
                        name: "user-clock"
                      })
                    })]
                  }), (0, Rx.jsx)("div", {
                    className: "SocialBarDividerContainer",
                    children: (0, Rx.jsx)("div", {
                      className: "SocialBarDivider"
                    })
                  }), (0, Rx.jsxs)("div", {
                    className: "CondensedSection CondensedSectionOnlineFriends",
                    children: [(0, Rx.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, Rx.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, Rx.jsx)(qx.c, {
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
    const hE = [{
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

    function PE(xx) {
      let {
        ghost: Ex
      } = xx;
      const {
        t: Hx
      } = (0, Kx.J)();
      return (0, Rx.jsx)("div", {
        className: fx()("EffectInfosWrapper", {
          HudPreviewGhost: Ex
        }),
        ...KE("effects"),
        children: hE.map((xx => {
          let {
            icon: Ex,
            labelKey: Kx,
            level: rx,
            leftMs: vx
          } = xx;
          return (0, Rx.jsxs)("div", {
            className: "EffectInfo",
            children: [(0, Rx.jsx)("span", {
              className: "EffectInfoIcon HudPreviewEffectIcon",
              children: (0, Rx.jsx)(qx.c, {
                name: Ex
              })
            }), (0, Rx.jsxs)("div", {
              className: fx()("EffectInfoRightSide", {
                Untimed: null === vx
              }),
              children: [(0, Rx.jsxs)("div", {
                className: "EffectInfoNameWrapper",
                children: [(0, Rx.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: Hx(Kx)
                }), rx > 1 && (0, Rx.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: (0, EE.K)(rx)
                })]
              }), null !== vx && (0, Rx.jsx)("div", {
                className: "EffectInfoDuration SmallTextLight",
                children: (0, EE.db)(vx)
              })]
            })]
          }, Kx)
        }))
      })
    }
    const ZE = {
        J: "JumpKey",
        C: "CrouchKey"
      },
      jE = {
        P: {
          icon: "crosshairs",
          labelKey: "touchKeys:scope"
        },
        X: {
          icon: "feather-pointed",
          labelKey: "touchKeys:fly"
        }
      },
      YE = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      SE = {
        0: "swords",
        1: "hammer",
        2: "cube",
        3: "cubes",
        5: "cookie"
      };

    function dE(xx) {
      let {
        presence: Ex,
        portraitPhone: Hx,
        hidden: rx,
        actionButtons: vx,
        joystickFixed: Bx,
        keysAbove: ox,
        auraBar: Tx,
        trayState: px,
        moved: Px
      } = xx;
      const {
        t: Zx
      } = (0, Kx.J)(), {
        faces: jx,
        items: Yx
      } = Ex, Sx = xx => ({
        HudPreviewGhost: (0, gx.P)(xx).some((xx => rx.has(xx)))
      });
      return (0, Rx.jsxs)("div", {
        className: "InGameUi HudPreviewInGameUi",
        children: [(0, Rx.jsx)("div", {
          className: "InGameHeaderContainer Touchscreen",
          children: (0, Rx.jsxs)("div", {
            className: "InGameHeader",
            children: [(0, Rx.jsx)("div", {
              className: "InGameHeaderLogo",
              children: "bloxd.io"
            }), (0, Rx.jsx)("div", {
              className: "InGameHeaderSpacer"
            }), (0, Rx.jsx)("div", {
              className: "InGameHeaderGameName",
              children: Zx("hudLayout:previewGameName")
            })]
          })
        }), (0, Rx.jsx)("div", {
          className: "TopLeftElements",
          children: (0, Rx.jsx)("div", {
            className: "InGameHeaderAndChat",
            children: (0, Rx.jsxs)("div", {
              className: "Chat",
              children: [(0, Rx.jsx)("div", {
                className: "ChatMessages HideScrollbar",
                children: [Zx("hudLayout:previewChatLine"), Zx("hudLayout:previewChatJoined", {
                  name: "Arthur"
                }), Zx("hudLayout:previewChatJoined", {
                  name: "Alex"
                })].map((xx => (0, Rx.jsx)("div", {
                  className: "MessageWrapper",
                  children: (0, Rx.jsx)("div", {
                    className: "TextFromServer",
                    children: (0, Rx.jsx)("div", {
                      className: "IndividualText",
                      children: xx
                    })
                  })
                }, xx)))
              }), (0, Rx.jsxs)("div", {
                className: "ChatIcons",
                children: [(0, Rx.jsx)("button", {
                  type: "button",
                  tabIndex: -1,
                  className: fx()("ChatIconWrapper SmallTextLight", Sx("chat")),
                  ...KE("chat"),
                  children: (0, Rx.jsx)(qx.c, {
                    name: "comment-dots",
                    className: "ChatIcon"
                  })
                }), (0, Rx.jsx)("div", {
                  className: "QuickChat",
                  children: (0, Rx.jsx)("button", {
                    type: "button",
                    tabIndex: -1,
                    className: fx()("QuickChatIconWrapper SmallTextLight", Sx("quickChat")),
                    ...KE("quickChat"),
                    children: (0, Rx.jsx)(qx.c, {
                      name: "comment-smile",
                      className: "QuickChatIcon"
                    })
                  })
                })]
              })]
            })
          })
        }), (0, Rx.jsx)("div", {
          className: "RightElements RightElementsTouchscreen",
          children: (0, Rx.jsxs)("div", {
            className: "TopRightElements",
            children: [(0, Rx.jsx)("div", {
              className: "TopRightElementsLeft",
              children: (0, Rx.jsx)("div", {
                className: "TopRightIconsContainer",
                ...KE("menu"),
                children: (0, Rx.jsx)(cE, {
                  portraitPhone: Hx,
                  icons: Ex.rowIcons,
                  pinnedIcons: Ex.pinnedIcons,
                  hidden: rx,
                  trayState: px,
                  moved: Px
                })
              })
            }), hx.featureFlags.useSocialFeatures && (0, Rx.jsx)("div", {
              className: "TopRightElementsRight",
              children: (0, Rx.jsx)(pE, {})
            })]
          })
        }), (0, Rx.jsx)("div", {
          className: "HudPreviewCrosshair"
        }), (0, Rx.jsx)("div", {
          className: "TouchInteractHit HudPreviewInteract",
          children: (0, Rx.jsxs)("div", {
            className: "TouchInteractKey",
            ...KE("interact"),
            children: [(0, Rx.jsx)("div", {
              className: "TouchInteractIcon",
              children: (0, Rx.jsx)(qx.c, {
                name: "hand-back-point-up"
              })
            }), (0, Rx.jsx)("div", {
              children: Zx("hudLayout:previewInteract")
            })]
          })
        }), (0, Rx.jsx)("div", {
          className: "BottomCentre",
          children: (0, Rx.jsxs)("div", {
            className: "BottomElements",
            children: [(0, Rx.jsx)("div", {
              className: "BottomLeftElements Touch",
              children: (0, Rx.jsx)(PE, {
                ghost: rx.has("effects")
              })
            }), (0, Rx.jsxs)("div", {
              className: "BottomMiddleElements",
              children: [(0, Rx.jsx)("div", {
                className: "BottomScreenStatBarList",
                ...KE("hotbar"),
                children: (0, Rx.jsx)("div", {
                  className: "BottomScreenStatBarWrapper",
                  children: (0, Rx.jsxs)("div", {
                    className: "BottomScreenStatBarBackground",
                    children: [(0, Rx.jsx)("div", {
                      className: "BottomScreenStatBar HealthBar",
                      style: {
                        transform: "scaleX(0.8)",
                        transformOrigin: "left center"
                      }
                    }), (0, Rx.jsxs)("div", {
                      className: "BottomScreenStatBarText SmallTextBold",
                      children: [(0, Rx.jsx)(qx.c, {
                        name: "heart"
                      }), " 80/100"]
                    })]
                  })
                })
              }), Tx && (0, Rx.jsxs)("div", {
                className: "AuraBarWrapper",
                children: [(0, Rx.jsxs)("div", {
                  className: "AuraBarLabel SmallTextBold",
                  children: [(0, Rx.jsx)("img", {
                    className: "AuraBarLabelImage",
                    src: (0, xE.g)("glint"),
                    alt: ""
                  }), (0, Rx.jsx)("div", {
                    className: "AuraBarLabelText",
                    children: "0"
                  })]
                }), (0, Rx.jsx)(cx.b, {
                  level: 2,
                  surface: "page",
                  className: "AuraBar",
                  children: (0, Rx.jsx)("div", {
                    className: "AuraBarBackground",
                    style: {
                      width: "40%"
                    }
                  })
                })]
              }), (0, Rx.jsx)("div", {
                className: "HotBarRow",
                children: (0, Rx.jsx)("div", {
                  className: fx()("HotBarContainer Touch", {
                    KeysAbove: ox
                  }),
                  children: (0, Rx.jsxs)("div", {
                    className: "HotBar",
                    ...KE("hotbar"),
                    children: [(0, Rx.jsxs)("div", {
                      className: fx()("TouchInventoryKeys", {
                        NoAuraBar: !Tx
                      }),
                      children: [(0, Rx.jsx)("div", {
                        className: fx()("TouchInventoryKey ShopKey", Sx("shop"), {
                          Hidden: !Ex.shop
                        }),
                        ...KE("shop"),
                        children: (0, Rx.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, Rx.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, Rx.jsx)(qx.c, {
                              name: "cart-shopping"
                            })
                          })
                        })
                      }), (0, Rx.jsx)("div", {
                        className: fx()("TouchInventoryKey BagKey", Sx("bag"), {
                          Hidden: !Ex.bag
                        }),
                        ...KE("bag"),
                        children: (0, Rx.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, Rx.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, Rx.jsx)(qx.c, {
                              name: "backpack"
                            })
                          })
                        })
                      })]
                    }), (0, Rx.jsxs)("div", {
                      className: "HotBarGameItemsContainer",
                      children: [null !== Yx && Yx.map(((xx, Ex) => (0, Rx.jsx)(vE, {
                        item: xx,
                        selected: xx.classList.contains("Selected")
                      }, Ex))), null === Yx && YE.map((xx => {
                        const Ex = SE[xx];
                        return (0, Rx.jsx)("div", {
                          className: fx()("InvenItem", {
                            Selected: 0 === xx
                          }),
                          children: Ex && (0, Rx.jsx)("div", {
                            className: "HudPreviewItem",
                            children: (0, Rx.jsx)(qx.c, {
                              name: Ex
                            })
                          })
                        }, xx)
                      }))]
                    })]
                  })
                })
              })]
            }), (0, Rx.jsx)("div", {
              className: "BottomRightElements",
              children: (0, Rx.jsxs)("div", {
                className: "TouchComponentsButtons",
                children: [null !== jx && HE.g.map((xx => {
                  const Ex = jx[xx];
                  return !Ex && "U" === xx && vx && jx.A ? (0, Rx.jsx)(rE, {
                    id: "use",
                    slot: xx,
                    icon: "hand-back-point-up",
                    className: "HudPreviewContextSlot",
                    hidden: rx
                  }, xx) : Ex && (0, Rx.jsx)(rE, {
                    id: HE.d[xx],
                    slot: xx,
                    face: Ex,
                    className: ZE[xx],
                    hidden: rx
                  }, xx)
                })), (0, HE.o)(Ex, vx).map((xx => (0, Rx.jsx)(rE, {
                  id: HE.d[xx],
                  slot: xx,
                  icon: jE[xx].icon,
                  label: Zx(jE[xx].labelKey),
                  className: "HudPreviewContextSlot",
                  hidden: rx
                }, xx))), null === jx && (0, Rx.jsxs)(Rx.Fragment, {
                  children: [(0, Rx.jsx)(rE, {
                    id: "jump",
                    slot: "J",
                    icon: "arrow-up-from-line",
                    className: "JumpKey",
                    hidden: rx
                  }), (0, Rx.jsx)(rE, {
                    id: "crouch",
                    slot: "C",
                    icon: "arrow-down-to-line",
                    className: "CrouchKey",
                    hidden: rx
                  }), vx && (0, Rx.jsxs)(Rx.Fragment, {
                    children: [(0, Rx.jsx)(rE, {
                      id: "attack",
                      slot: "A",
                      icon: "swords",
                      hidden: rx
                    }), (0, Rx.jsx)(rE, {
                      id: "use",
                      slot: "U",
                      icon: "hand-back-point-up",
                      hidden: rx
                    })]
                  }), (0, HE.j)(vx).map((xx => (0, Rx.jsx)(rE, {
                    id: HE.d[xx],
                    slot: xx,
                    icon: jE[xx].icon,
                    label: Zx(jE[xx].labelKey),
                    hidden: rx
                  }, xx))), (0, Rx.jsx)(rE, {
                    id: "game",
                    slot: "G",
                    icon: "bolt",
                    hidden: rx
                  }), (0, Rx.jsx)(rE, {
                    id: "zoom",
                    slot: "Z",
                    icon: "magnifying-glass-plus",
                    hidden: rx
                  }), (0, Rx.jsx)(rE, {
                    id: "drop",
                    slot: "D",
                    icon: "hand-holding-box",
                    hidden: rx
                  })]
                })]
              })
            })]
          })
        }), (0, Rx.jsxs)("div", {
          className: "TouchMovementWrapper",
          children: [(0, Rx.jsx)("div", {
            className: "JoystickZone HudPreviewJoystickZone",
            children: (0, Rx.jsxs)("div", {
              className: fx()("Joystick Resting HudPreviewJoystick", {
                Floating: !Bx
              }),
              ...KE("joystick"),
              children: [(0, Rx.jsx)("div", {
                className: "JoystickBase"
              }), (0, Rx.jsx)("div", {
                className: "JoystickKnob"
              })]
            })
          }), Ex.sprint && (0, Rx.jsx)("div", {
            className: fx()("TouchSprintHit", Sx("sprint"), {
              AtHome: !Bx
            }),
            ...KE("sprint"),
            children: (0, Rx.jsx)("div", {
              className: "TouchKey TouchSprintKey Lit",
              children: (0, Rx.jsx)(qx.c, {
                name: "person-running"
              })
            })
          })]
        })]
      })
    }

    function GE() {
      const [xx, Ex] = (0, rx.useState)({}), Hx = (0, rx.useCallback)((xx => {
        Ex((Ex => [...new Set([...Object.keys(Ex), ...Object.keys(xx)])].every((Hx => Ex[Hx] === xx[Hx])) ? Ex : xx))
      }), []);
      return [xx, Hx]
    }
    const uE = .05;

    function aE(xx) {
      var Ex;
      let {
        selected: Hx,
        layout: rx,
        actionButtons: vx,
        keyNames: Bx,
        overlaps: ox,
        scaleCaps: cx,
        joystickFixed: px,
        onScale: hx,
        onHidden: Px,
        onReset: Zx,
        locked: jx,
        lockable: Yx,
        onLocked: Sx,
        extra: dx
      } = xx;
      const {
        t: Gx
      } = (0, Kx.J)(), ux = Hx ? gx.i[Hx] : null, ax = null !== Hx && jx.has(Hx), tx = Hx ? (0, Qx.F)(rx.hudElements, Hx)[2] : 1, Ax = null !== (Ex = Hx && cx[Hx]) && void 0 !== Ex ? Ex : Qx.h, bx = xx => {
        Hx && hx(Hx, Math.min(Ax, Math.round(100 * (tx + .1 * xx)) / 100))
      };
      return (0, Rx.jsxs)(Rx.Fragment, {
        children: [(0, Rx.jsxs)("div", {
          className: fx()("HudQuickName SmallTextBold", {
            Overlap: ox.length > 0
          }),
          children: [ox.length > 0 && (0, Rx.jsx)(qx.c, {
            name: "triangle-exclamation"
          }), ux ? (0, gx.A)(ux.id, vx, Gx, Bx) : Gx("hudLayout:fullScreenHint"), ox.length > 0 && (0, Rx.jsx)("span", {
            className: "HudQuickOverlap",
            children: Gx("hudLayout:overlapsShort", {
              names: (0, gx.x)(ox, vx, Gx, Bx)
            })
          })]
        }), ux && (0, Rx.jsxs)("div", {
          className: "HudQuickSize",
          children: [(0, Rx.jsx)(Tx.ab, {
            disabled: ax || tx <= Qx.l,
            ariaLabel: Gx("hudLayout:smaller"),
            onClick: () => {
              bx(-1)
            },
            children: (0, Rx.jsx)(qx.c, {
              name: "minus"
            })
          }), (0, Rx.jsx)("span", {
            className: "HudQuickSizeValue",
            children: `${Math.round(100*tx)}%`
          }), (0, Rx.jsx)(Tx.ab, {
            disabled: ax || tx >= Ax,
            ariaLabel: Gx("hudLayout:larger"),
            onClick: () => {
              bx(1)
            },
            children: (0, Rx.jsx)(qx.c, {
              name: "plus"
            })
          })]
        }), (ux || dx) && (0, Rx.jsxs)("div", {
          className: "HudQuickActions",
          children: [ux && (0, Rx.jsxs)(Rx.Fragment, {
            children: [(0, Rx.jsx)(yx, {
              id: ux.id,
              actionButtons: vx,
              keyNames: Bx,
              locked: ax,
              lockable: Yx(ux.id),
              onLocked: Sx
            }), (0, Rx.jsx)(Ix, {
              id: ux.id,
              elements: rx.hudElements,
              actionButtons: vx,
              keyNames: Bx,
              onHidden: Px
            }), (0, Rx.jsx)(lx, {
              id: ux.id,
              elements: rx.hudElements,
              actionButtons: vx,
              keyNames: Bx,
              locked: ax,
              onReset: Zx
            }), ex(ux.id, px) && (0, Rx.jsx)(mx, {})]
          }), dx]
        })]
      })
    }
    var RE = Hx(1319),
      tE = Hx(6349),
      AE = Hx(6351);
    const bE = "HudPreviewDoc",
      QE = {
        hotbar: "TouchHotbar",
        keysAbove: "TouchHotbarKeysAbove",
        hasShop: "TouchHotbarHasShop",
        hasBag: "TouchHotbarHasBag"
      },
      nE = new Set([bE, ...Object.values(QE), ...Object.values(AE.d)]),
      wE = new Set(Qx.B.map(sx.F)),
      DE = new Set(sx.l),
      FE = 'style, link[rel="stylesheet"]';

    function XE(xx, Ex, Hx, Kx) {
      const rx = new Map,
        vx = new Set,
        Bx = new URL(xx.baseURI).origin,
        ox = Ex => {
          var Hx;
          if ("LINK" !== Ex.nodeName) return !0;
          const Kx = null === (Hx = Ex.getAttribute("href")) || void 0 === Hx ? void 0 : Hx.trim();
          if (!Kx) return !1;
          try {
            return new URL(Kx, xx.baseURI).origin === Bx
          } catch {
            return !1
          }
        };
      let fx = null;
      const cx = () => {
          fx !== (0 === vx.size) && (fx = 0 === vx.size, null === Kx || void 0 === Kx || Kx(fx))
        },
        Tx = xx => {
          const Ex = xx.cloneNode(!0);
          if ("LINK" === Ex.tagName) {
            vx.add(Ex);
            const xx = () => {
              vx.delete(Ex), cx()
            };
            Ex.addEventListener("load", xx), Ex.addEventListener("error", xx), Hx && Ex.addEventListener("load", Hx)
          }
          return Ex
        },
        px = () => {
          const Kx = function(xx) {
              const Ex = [...xx.body.children].filter((xx => xx.matches(FE)));
              return [...xx.head.querySelectorAll(FE), ...Ex]
            }(xx).filter(ox),
            Bx = new Set(Kx);
          for (const [xx, Ex] of rx) Bx.has(xx) || (Ex.remove(), rx.delete(xx), vx.delete(Ex));
          let fx = null;
          for (let xx = Kx.length - 1; xx >= 0; xx--) {
            const vx = Kx[xx];
            let Bx = rx.get(vx);
            Bx ? "STYLE" === vx.tagName && Bx.textContent !== vx.textContent && (Bx.textContent = vx.textContent, null === Hx || void 0 === Hx || Hx()) : (Bx = Tx(vx), rx.set(vx, Bx), Ex.head.insertBefore(Bx, fx)), fx = Bx
          }
          cx()
        };
      px();
      const hx = new MutationObserver(px);
      return hx.observe(xx.head, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), hx.observe(xx.body, {
        childList: !0
      }), () => {
        hx.disconnect()
      }
    }

    function qE(xx, Ex, Hx) {
      let {
        keysAbove: Kx
      } = Hx;
      const rx = [...xx.documentElement.classList].filter((xx => !nE.has(xx) && !DE.has(xx))),
        vx = [...Ex.documentElement.classList].filter((xx => DE.has(xx))),
        Bx = [bE, QE.hotbar, QE.hasShop, QE.hasBag, ...Object.values(AE.d)];
      Kx && Bx.push(QE.keysAbove), Ex.documentElement.className = [...rx, ...Bx, ...vx].join(" ")
    }
    const gE = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"],
      VE = ["--ui-size"];

    function IE(xx, Ex, Hx, Kx, rx) {
      const vx = (0, Qx.E)(Hx, Kx, "joystick"),
        Bx = (0, sx.H)((0, sx.R)(Hx, Kx, rx), Kx),
        ox = Bx.classes.filter((xx => !wE.has(xx))),
        fx = Ex.documentElement,
        cx = Hx.hudLayouts[Kx].hudSafe,
        Tx = (0, sx.M)(cx, window.innerWidth, window.innerHeight, lE(), cx ? (0, sx.V)(Ex) : 0);
      (0, sx.Y)({
        ...Bx,
        classes: ox
      }, {
        vars: fx,
        safe: fx,
        classes: fx
      }), fx.style.setProperty("--preview-joystick-shift-left", `${Tx[3]}px`), fx.style.setProperty("--preview-joystick-shift-bottom", `${Tx[2]}px`), fx.style.setProperty("--preview-joystick-scale", String(vx[2])), (0, tE.f)(fx, Ex, Hx, Kx);
      for (const px of gE) fx.style.setProperty(px, xx.documentElement.style.getPropertyValue(px) || "0px");
      for (const px of VE) fx.style.setProperty(px, xx.documentElement.style.getPropertyValue(px))
    }

    function lE() {
      return (0, sx.Q)(px.d.get("notchSize"), window.innerWidth, window.innerHeight)
    }

    function yE(xx) {
      return (0, sx.z)(lE(), (0, sx.V)(xx))
    }

    function UE(xx, Ex, Hx) {
      const Kx = xx.documentElement.style,
        rx = (0, sx.P)(Ex),
        vx = Kx.getPropertyValue(rx);
      try {
        return Hx((xx => {
          Kx.setProperty(rx, String(xx))
        }))
      } finally {
        "" === vx ? Kx.removeProperty(rx) : Kx.setProperty(rx, vx)
      }
    }

    function kE(xx, Ex) {
      const [Hx, Kx] = UE(xx, "hotbar", (Ex => {
        const Hx = Hx => {
          var Kx, rx;
          return Ex((0, sx.E)(Hx, (0, sx.X)())), null !== (Kx = null === (rx = xx.querySelector(".HotBarGameItemsContainer")) || void 0 === rx ? void 0 : rx.getBoundingClientRect().width) && void 0 !== Kx ? Kx : 0
        };
        return [Hx(1), Hx(Qx.h)]
      }));
      return Hx <= 0 ? Qx.h : Math.min(Qx.h, Math.max(1, Math.floor(Kx / Hx / Ex + 1e-6) * Ex))
    }
    const ME = 3,
      JE = .5,
      eE = xx => xx.right - xx.left;
    const mE = (xx, Ex) => Math.abs((0, zx.b)(xx).x - (0, zx.b)(Ex).x) + Math.abs((0, zx.b)(xx).y - (0, zx.b)(Ex).y) + Math.abs(eE(xx) - eE(Ex));

    function LE(xx, Ex, Hx, Kx, rx) {
      let {
        canKeep: vx = () => !0,
        passes: Bx = ME,
        before: ox
      } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
      const fx = Ex.hudLayouts[Hx].hudLocked.filter(vx);
      if (0 === fx.length) return Ex;
      const cx = [...gx.d].filter((Kx => !fx.includes(Kx) && (0, Qx.E)(xx, Hx, Kx).join() === (0, Qx.E)(Ex, Hx, Kx).join())),
        Tx = xx => {
          const Ex = (0, zx.H)(cx.flatMap((Ex => xx[Ex] ? [xx[Ex]] : [])));
          return {
            ...xx,
            cluster: null !== Ex && void 0 !== Ex ? Ex : void 0
          }
        };
      let px = null;
      const hx = xx => {
          px = xx;
          const Ex = rx(xx);
          return Ex && {
            ...Ex,
            boxes: Tx(Ex.boxes)
          }
        },
        Px = ox ? {
          ...ox,
          boxes: Tx(ox.boxes)
        } : hx(xx),
        Zx = Px && hx(Ex);
      if (!Px || !Zx) return Ex;
      const jx = Px.boxes;
      let Yx = Zx.boxes;
      const Sx = Px.keysAbove !== Zx.keysAbove,
        dx = Sx || Boolean(Px.shopAlone) !== Boolean(Zx.shopAlone),
        Gx = new Set(fx.filter((xx => !(0, gx.E)(xx) || !("bag" === xx ? Sx : dx))));
      let ux = Ex;
      for (let tx = 0; tx < Bx && Gx.size > 0; tx++) {
        var ax, Rx;
        const xx = new Map;
        for (const Ex of Gx) {
          const rx = jx[Ex],
            vx = Yx[Ex],
            Bx = rx && vx ? OE((0, Qx.E)(ux, Hx, Ex), rx, vx, Kx) : null;
          Bx ? xx.set(Ex, Bx) : Gx.delete(Ex)
        }
        if (0 === xx.size) break;
        let rx = ux;
        for (const [Ex, Kx] of xx) rx = (0, Qx.ub)(rx, Hx, Ex, Kx);
        const vx = null === (ax = hx(rx)) || void 0 === ax ? void 0 : ax.boxes;
        if (!vx) return Ex;
        let Bx = ux;
        for (const [Ex, Kx] of xx) {
          const xx = vx[Ex];
          xx && mE(jx[Ex], xx) < mE(jx[Ex], Yx[Ex]) - JE ? Bx = (0, Qx.ub)(Bx, Hx, Ex, Kx) : Gx.delete(Ex)
        }
        if (Bx === ux) break;
        const ox = [...xx.keys()].every((xx => Gx.has(xx)));
        ux = ox ? rx : Bx;
        const fx = ox ? vx : null === (Rx = hx(ux)) || void 0 === Rx ? void 0 : Rx.boxes;
        if (!fx) return Ex;
        Yx = fx
      }
      return px !== ux && rx(ux), ux
    }

    function OE(xx, Ex, Hx, Kx) {
      let [rx, vx, Bx] = xx;
      const ox = {};
      eE(Hx) > 0 && Math.abs(eE(Ex) - eE(Hx)) > JE && (ox.scale = Math.max(Qx.l, Math.min(Qx.h, Bx * eE(Ex) / eE(Hx))));
      const fx = (0, zx.b)(Ex).x - (0, zx.b)(Hx).x,
        cx = (0, zx.b)(Ex).y - (0, zx.b)(Hx).y;
      return (Math.abs(fx) > JE || Math.abs(cx) > JE) && (ox.dx = rx + fx / Kx.width, ox.dy = vx + cx / Kx.height), void 0 === ox.scale && void 0 === ox.dx ? null : ox
    }
    let WE = 0;

    function iE() {
      return WE > 0
    }
    const zE = xx => 0 === xx.dx && 0 === xx.dy,
      NE = .001,
      CE = xx => Math.abs(xx.dx) >= 5e-4 || Math.abs(xx.dy) >= 5e-4 ? xx : {
        dx: xx.dx,
        dy: xx.dy < 0 ? -.001 : NE
      };

    function sE(xx) {
      let {
        preview: Ex,
        stageRef: Hx,
        ringRef: Kx,
        centreLineRef: vx,
        snapCentre: Bx,
        ready: ox,
        measure: fx,
        k: cx,
        viewport: Tx,
        boxes: px,
        pieces: hx,
        selected: Px,
        insets: Zx,
        layout: jx,
        canMove: Yx,
        onSelect: Sx,
        onMove: dx
      } = xx;
      const Gx = (0, rx.useRef)(null),
        ux = (0, rx.useCallback)((() => null !== Gx.current), []),
        ax = (xx, Ex) => {
          if (!Ex) return null;
          const Hx = (0, zx.b)(xx.origin),
            Kx = (0, zx.b)(Ex),
            rx = (xx.to.dx - xx.from.dx) * Tx.width,
            vx = (xx.to.dy - xx.from.dy) * Tx.height,
            Bx = Ex.right - Ex.left,
            ox = Ex.bottom - Ex.top;
          return {
            skew: {
              x: Kx.x - Hx.x - rx,
              y: Kx.y - Hx.y - vx
            },
            box: {
              left: Hx.x - Bx / 2,
              top: Hx.y - ox / 2,
              right: Hx.x + Bx / 2,
              bottom: Hx.y + ox / 2
            }
          }
        },
        Rx = (xx, Hx) => {
          var rx;
          const Bx = Gx.current;
          if (!Bx || Bx.pointerId !== xx.pointerId) return;
          Gx.current = null, null === (rx = vx.current) || void 0 === rx || rx.classList.remove("Shown", "Snapped");
          const ox = Kx.current;
          if (ox && null !== Bx.ringStyle && ox.setAttribute("style", Bx.ringStyle), Hx && Bx.moved) {
            const xx = zE(Bx.to) ? null : fx(Bx.id),
              Ex = xx ? (0, zx.F)(xx, (0, zx.D)(Tx.width, Tx.height, Zx)) : {
                x: 0,
                y: 0
              },
              Hx = {
                dx: Bx.to.dx + Ex.x / Tx.width,
                dy: Bx.to.dy + Ex.y / Tx.height
              },
              Kx = zE(Bx.to) ? Hx : CE(Hx);
            dx(Bx.id, Kx.dx, Kx.dy)
          } else Ex(Bx.id, null), Hx && Bx.tapPick && Sx(Bx.tapPick)
        };
      return {
        busy: ux,
        handlers: {
          onPointerDown: xx => {
            var Ex;
            if (!ox || Gx.current || !xx.target.closest(".HudPreviewHandle")) return;
            const Kx = Hx.current.getBoundingClientRect(),
              rx = {
                x: (xx.clientX - Kx.left) / cx,
                y: (xx.clientY - Kx.top) / cx
              },
              vx = (0, zx.v)(rx, hx, 40 / cx),
              Bx = null !== Px ? gx.q.get(Px) : void 0,
              fx = void 0 !== Bx && null !== (0, zx.v)(rx, hx.filter((xx => {
                let {
                  id: Ex
                } = xx;
                return Bx.has(Ex)
              })), 40 / cx),
              Tx = "menu" === Px && void 0 !== px.menu && (0, zx.c)(px.menu, rx) && ("menu" === vx || null !== vx && (0, Cx.G)(vx, jx.hudElements[vx])),
              Zx = fx ? Px : Tx ? "menu" : null,
              dx = null !== Zx,
              ux = null !== Zx && void 0 !== Zx ? Zx : vx;
            if (!ux) return;
            if (function(xx) {
                WE++;
                const Ex = Hx => {
                  Hx.pointerId === xx && (WE = Math.max(0, WE - 1), window.removeEventListener("pointerup", Ex, !0), window.removeEventListener("pointercancel", Ex, !0))
                };
                window.addEventListener("pointerup", Ex, !0), window.addEventListener("pointercancel", Ex, !0)
              }(xx.pointerId), !Yx(ux)) return void Sx(dx && vx ? vx : ux);
            Sx(ux);
            const [ax, Rx] = null !== (Ex = jx.hudElements[ux]) && void 0 !== Ex ? Ex : [0, 0], tx = {
              dx: ax,
              dy: Rx
            }, Ax = {
              skew: {
                x: 0,
                y: 0
              },
              box: px[ux]
            };
            Gx.current = {
              id: ux,
              pointerId: xx.pointerId,
              startX: xx.clientX,
              startY: xx.clientY,
              origin: px[ux],
              from: tx,
              to: tx,
              moved: !1,
              home: zE(tx) ? {
                centre: (0, zx.b)(px[ux]),
                anchor: Ax
              } : null,
              away: zE(tx) ? null : Ax,
              anchor: Ax,
              ringStyle: null,
              tapPick: dx ? vx : null
            }, xx.currentTarget.setPointerCapture(xx.pointerId)
          },
          onPointerMove: xx => {
            const Hx = Gx.current;
            if (!Hx || Hx.pointerId !== xx.pointerId) return;
            const rx = xx.clientX - Hx.startX,
              ox = xx.clientY - Hx.startY;
            if (!Hx.moved && Math.hypot(rx, ox) < 5) return;
            const px = !Hx.moved;
            var hx, Px;
            (Hx.moved = !0, px) && (Hx.ringStyle = null !== (hx = null === (Px = Kx.current) || void 0 === Px ? void 0 : Px.getAttribute("style")) && void 0 !== hx ? hx : null);
            const jx = (0, zx.D)(Tx.width, Tx.height, Zx);
            if (!Hx.home) {
              var Yx;
              Hx.to = {
                dx: 0,
                dy: 0
              }, Ex(Hx.id, Hx.to);
              const xx = fx(Hx.id),
                Kx = null !== (Yx = ax(Hx, xx)) && void 0 !== Yx ? Yx : {
                  skew: {
                    x: 0,
                    y: 0
                  },
                  box: Hx.origin
                },
                rx = (0, zx.b)(Hx.origin);
              Hx.home = {
                centre: xx ? (0, zx.b)(xx) : {
                  x: rx.x - Hx.from.dx * Tx.width,
                  y: rx.y - Hx.from.dy * Tx.height
                },
                anchor: Kx
              }
            }
            const Sx = Hx.home;
            let dx = !1;
            const ux = xx => {
                dx = !1;
                let Kx = (0, zx.i)(xx.box, rx / cx, ox / cx, jx);
                const vx = Tx.width / 2;
                if (Bx && Math.abs((0, zx.b)(Hx.origin).x + Kx.x - vx) <= 8 / cx) {
                  const Ex = vx - (0, zx.b)(Hx.origin).x,
                    rx = (0, zx.i)(xx.box, Ex, Kx.y, jx);
                  dx = Math.abs(rx.x - Ex) < .01, dx && (Kx = rx)
                }
                const fx = (0, zx.t)(Hx.from, Kx.x - xx.skew.x, Kx.y - xx.skew.y, Tx.width, Tx.height);
                Hx.to = CE(fx), Hx.anchor = xx, Ex(Hx.id, Hx.to)
              },
              Rx = (0, zx.i)(Sx.anchor.box, rx / cx, ox / cx, jx),
              tx = vx.current,
              Ax = (0, zx.b)(Hx.origin),
              bx = ((0, Qx.X)(Hx.id) ? 20 : 6) / cx;
            if (Math.abs(Ax.x + Rx.x - Sx.centre.x) <= bx && Math.abs(Ax.y + Rx.y - Sx.centre.y) <= bx) Hx.to = {
              dx: 0,
              dy: 0
            }, Hx.anchor = Sx.anchor, dx = Bx && Math.abs(Sx.centre.x - Tx.width / 2) < 1, Ex(Hx.id, Hx.to);
            else if (Hx.away) ux(Hx.away);
            else {
              var nx;
              ux(Sx.anchor), Hx.away = null !== (nx = ax(Hx, fx(Hx.id))) && void 0 !== nx ? nx : Sx.anchor, ux(Hx.away)
            }
            null === tx || void 0 === tx || tx.classList.add("Shown"), null === tx || void 0 === tx || tx.classList.toggle("Snapped", dx), (xx => {
              const Ex = Kx.current;
              if (Ex) {
                const {
                  skew: Hx,
                  box: Kx
                } = xx.anchor;
                Ex.style.left = Kx.left * cx + "px", Ex.style.top = Kx.top * cx + "px", Ex.style.width = (Kx.right - Kx.left) * cx + "px", Ex.style.height = (Kx.bottom - Kx.top) * cx + "px", Ex.style.translate = `${((xx.to.dx-xx.from.dx)*Tx.width+Hx.x)*cx}px ${((xx.to.dy-xx.from.dy)*Tx.height+Hx.y)*cx}px`
              }
            })(Hx)
          },
          onPointerUp: xx => {
            Rx(xx, !0)
          },
          onPointerCancel: xx => {
            Rx(xx, !1)
          }
        }
      }
    }
    var xH = Hx(11640),
      EH = Hx(11659),
      HH = Hx(11662);
    const KH = "<!DOCTYPE html><html><head></head><body></body></html>";

    function rH(xx, Ex) {
      return Object.keys(xx).filter((xx => xx !== Ex)).map((Ex => xx[Ex]))
    }

    function vH(xx) {
      return xx.map((xx => {
        let {
          id: Ex,
          box: Hx
        } = xx;
        return `${Ex}:${Hx.left},${Hx.top},${Hx.right},${Hx.bottom}`
      })).join(";")
    }

    function BH(xx) {
      const Ex = [],
        Hx = Ex => (0, Qx.X)(Ex) && !xx.documentElement.classList.contains((0, sx.J)(Ex));
      for (const ox of xx.querySelectorAll(`[${gx.f}]`)) {
        if (ox.matches(".TouchInventoryKey.Hidden")) continue;
        const xx = Hx(ox.getAttribute(gx.f)) ? ox.querySelector(".ScaleOnHover") : null,
          Kx = (null !== xx && void 0 !== xx ? xx : ox).getBoundingClientRect();
        (Kx.width > 0 || Kx.height > 0) && Ex.push({
          id: ox.getAttribute(gx.f),
          box: (0, zx.f)(Kx)
        })
      }
      const Kx = xx => (0, zx.H)(Ex.filter((Ex => {
          let {
            id: Hx
          } = Ex;
          return xx(Hx)
        })).map((xx => {
          let {
            box: Ex
          } = xx;
          return Ex
        }))),
        rx = {};
      for (const ox of new Set(Ex.map((xx => xx.id)))) rx[ox] = Kx((xx => xx === ox));
      for (const [ox, fx] of gx.q) {
        const xx = Kx((xx => fx.has(xx)));
        xx && (rx[ox] = xx)
      }
      const vx = xx.querySelector(".TouchInventoryKeys"),
        Bx = vx ? (0, zx.f)(vx.getBoundingClientRect()) : null;
      return {
        boxes: rx,
        pieces: Ex,
        pairHome: Bx
      }
    }

    function oH(xx, Ex, Hx) {
      const Kx = Ex.right - Ex.left,
        rx = Ex.bottom - Ex.top;
      return UE(xx, "cluster", (Ex => {
        const vx = Hx => {
            Ex(Hx);
            const Kx = [...xx.querySelectorAll(`[${gx.f}]:not(.HudPreviewGhost)`)].filter((xx => gx.d.has(xx.getAttribute(gx.f)))).map((xx => (0, zx.f)(xx.getBoundingClientRect()))),
              rx = (0, zx.H)(Kx);
            return rx ? {
              w: rx.right - rx.left,
              h: rx.bottom - rx.top
            } : null
          },
          Bx = xx => !xx || xx.w <= Kx && xx.h <= rx,
          ox = vx(1),
          fx = vx(Qx.h);
        if (!ox || Bx(fx)) return Qx.h;
        const cx = (xx, Ex, Hx) => Ex > xx ? 1 + (Hx - xx) * (Qx.h - 1) / (Ex - xx) : Qx.h;
        let Tx = Math.floor(Math.min(Qx.h, cx(ox.w, fx.w, Kx), cx(ox.h, fx.h, rx)) / Hx + 1e-6) * Hx;
        for (; Tx > 1 && !Bx(vx(Tx));) Tx = Math.round(100 * (Tx - Hx)) / 100;
        return Math.max(1, Tx)
      }))
    }

    function fH(xx) {
      qE(document, xx, {
        keysAbove: !1
      });
      const Ex = parseFloat(getComputedStyle(xx.documentElement).getPropertyValue("--touch-hotbar-ends-spare")),
        Hx = Number.isFinite(Ex) && Ex < 0;
      return qE(document, xx, {
        keysAbove: Hx
      }), (0, EH.c)(xx, {
        inGame: !1
      }), Hx
    }

    function cH(xx) {
      const Ex = xx.querySelector(".TouchInventoryKey.ShopKey");
      return null !== Ex && "1" === getComputedStyle(Ex).getPropertyValue("--touch-shop-above").trim()
    }

    function TH(xx, Ex) {
      let {
        layout: Hx,
        orientation: Kx,
        viewport: vx,
        replicaKey: Bx,
        joystickFixed: ox,
        busy: fx
      } = Ex;
      const [cx, Tx] = (0, rx.useState)(null), [px, hx] = (0, rx.useState)({
        boxes: {},
        pieces: []
      }), [Px, Zx] = (0, rx.useState)({
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }), [jx, Yx] = (0, rx.useState)(!1), [Sx, dx] = (0, rx.useState)(!1), [Gx, ux] = (0, rx.useState)(!1), ax = (0, rx.useCallback)((xx => {
        dx(xx), xx && ux(!0)
      }), []), Rx = Hx.hudLayouts[Kx].hudSafe;
      (0, rx.useLayoutEffect)((() => function(xx, Ex) {
        const Hx = xx.contentDocument;
        try {
          Hx.open(), Hx.write(KH), Hx.close()
        } catch {
          const Hx = () => {
            const Kx = xx.contentDocument;
            "about:srcdoc" === (null === Kx || void 0 === Kx ? void 0 : Kx.URL) && "complete" === Kx.readyState && (xx.removeEventListener("load", Hx), Ex(Kx))
          };
          return xx.addEventListener("load", Hx), xx.srcdoc = KH, () => {
            xx.removeEventListener("load", Hx)
          }
        }
        return Ex(Hx), () => {}
      }(xx.current, Tx)), [xx]);
      const tx = (0, rx.useCallback)((() => {
          cx && ((0, Cx.H)(cx), hx(BH(cx)), Zx(function(xx, Ex) {
            const Hx = yE(xx),
              [Kx, rx, vx, Bx] = Ex ? (0, sx.A)(Ex, window.innerWidth, window.innerHeight, Hx) : Hx;
            return {
              top: Kx,
              right: rx,
              bottom: vx,
              left: Bx
            }
          }(cx, Rx)))
        }), [cx, Rx]),
        Ax = (0, rx.useCallback)((() => {
          cx && Yx(fH(cx))
        }), [cx]),
        bx = (0, rx.useRef)((() => {}));
      return bx.current = () => {
        Ax(), fx() || tx()
      }, (0, rx.useLayoutEffect)((() => {
        if (cx) return XE(document, cx, (() => {
          bx.current()
        }), ax)
      }), [cx, ax]), (0, rx.useLayoutEffect)(Ax, [Ax, vx]), (0, rx.useLayoutEffect)((() => {
        cx && (qE(document, cx, {
          keysAbove: jx
        }), IE(document, cx, Hx, Kx, ox), Ax(), tx())
      }), [cx, Hx, Kx, jx, Bx, ox, vx, tx, Ax]), (0, rx.useEffect)((() => {
        var xx;
        if (!cx) return;
        const Ex = new ResizeObserver((() => {
          fx() || tx()
        }));
        for (const Hx of cx.querySelectorAll(`[${gx.f}]`)) Ex.observe(Hx);
        return null === (xx = cx.fonts) || void 0 === xx || xx.ready.then(tx), () => {
          Ex.disconnect()
        }
      }), [cx, tx, fx, Bx]), {
        doc: cx,
        boxes: px.boxes,
        pieces: px.pieces,
        insets: Px,
        keysAbove: jx,
        ready: Sx,
        settled: Gx
      }
    }
    const pH = ["Above", "Below", "Left", "Right"];

    function hH(xx, Ex, Hx, Kx, rx) {
      const vx = Hx[xx],
        Bx = (vx.left + vx.right) / 2,
        ox = (vx.top + vx.bottom) / 2,
        fx = (7.5 * Ex.length + 14) / Kx,
        cx = 18 / Kx,
        Tx = {
          Above: {
            left: Bx - fx / 2,
            top: vx.top - cx,
            right: Bx + fx / 2,
            bottom: vx.top
          },
          Below: {
            left: Bx - fx / 2,
            top: vx.bottom,
            right: Bx + fx / 2,
            bottom: vx.bottom + cx
          },
          Left: {
            left: vx.left - fx,
            top: ox - cx / 2,
            right: vx.left,
            bottom: ox + cx / 2
          },
          Right: {
            left: vx.right,
            top: ox - cx / 2,
            right: vx.right + fx,
            bottom: ox + cx / 2
          }
        },
        px = rH(Hx, xx),
        hx = {
          left: 0,
          top: 0,
          right: rx.width,
          bottom: rx.height
        };
      return pH[(0, zx.p)(pH.map((xx => Tx[xx])), px, {
        bounds: hx
      })]
    }

    function PH() {
      const [xx, Ex] = (0, Wx.d)();
      return (0, rx.useMemo)((() => ({
        width: xx,
        height: Ex
      })), [xx, Ex])
    }

    function ZH(xx) {
      var Ex;
      const {
        layout: Hx,
        orientation: vx,
        selected: Bx,
        onSelect: ox,
        onMove: cx,
        canMove: Tx,
        actionButtons: px,
        joystickFixed: hx,
        presence: Px,
        keyNames: Zx,
        maxHeight: Yx,
        fill: Sx = !1,
        apiRef: dx
      } = xx, {
        t: Gx
      } = (0, Kx.J)(), ux = PH(), ax = (null !== (Ex = (0, jx.f)("maxAuraLevel")) && void 0 !== Ex ? Ex : 0) > 0, tx = Hx.hudLayouts[vx], Ax = (0, rx.useRef)(null), bx = (0, rx.useRef)(null), nx = (0, rx.useRef)(null), wx = (0, rx.useRef)(null), Dx = (0, rx.useRef)(null), Fx = (0, rx.useRef)(null), Xx = (0, ix.d)(Ax).width, Vx = Sx ? 1 : Xx > 0 ? (0, zx.z)(Xx, ux.width, ux.height, Yx) : 0, Ix = (0, rx.useRef)((() => !1)), lx = (0, rx.useCallback)((() => Ix.current()), []), yx = `${px}:${hx}:${ax}`, {
        doc: Ux,
        boxes: kx,
        pieces: Mx,
        insets: Jx,
        keysAbove: ex,
        ready: mx,
        settled: Ox
      } = TH(nx, {
        layout: Hx,
        orientation: vx,
        viewport: ux,
        replicaKey: yx,
        joystickFixed: hx,
        busy: lx
      }), Wx = (0, rx.useCallback)((function(xx) {
        Ux && function(xx, Ex, Hx, Kx, rx) {
          IE(document, xx, Ex, Hx, Kx), "shop" === rx ? fH(xx) : ("bag" !== rx && "inventory" !== rx && "hotbar" !== rx || (0, xH.f)(xx), (0, HH.e)(xx))
        }(Ux, xx, vx, hx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
      }), [Ux, vx, hx]), xE = (0, rx.useCallback)((xx => {
        if (!Ux || !Ox) return null;
        Wx(xx);
        const Ex = fH(Ux),
          Hx = function(xx, Ex) {
            let {
              boxes: Hx,
              pieces: Kx,
              pairHome: rx
            } = xx;
            const vx = Kx.find((xx => gx.p.has(xx.id)));
            if (!vx || !rx) return Hx;
            const Bx = (0, zx.b)(rx),
              ox = Ex(vx.id),
              fx = eE(vx.box) / ox / 2,
              cx = (vx.box.bottom - vx.box.top) / ox / 2;
            return {
              ...Hx,
              inventory: {
                left: Bx.x - fx,
                top: Bx.y - cx,
                right: Bx.x + fx,
                bottom: Bx.y + cx
              }
            }
          }(BH(Ux), (Ex => (0, Qx.E)(xx, vx, Ex)[2]));
        return {
          boxes: Hx,
          keysAbove: Ex,
          shopAlone: cH(Ux)
        }
      }), [Ux, Ox, Wx, vx]), EE = (0, rx.useRef)(null), HE = (0, rx.useRef)(null), KE = (0, rx.useRef)(Hx);
      KE.current = Hx;
      const rE = (0, rx.useCallback)((() => {
        null !== EE.current && (cancelAnimationFrame(EE.current), EE.current = null)
      }), []);
      (0, rx.useEffect)((() => rE), [Hx, rE]);
      const vE = (0, rx.useRef)(-1 / 0),
        {
          lockable: BE
        } = xx,
        oE = (0, rx.useCallback)((function(xx) {
          let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (Wx(xx, Ex), vE.current = performance.now(), !Ox || 0 === Hx.hudLayouts[vx].hudLocked.length) return;
          const Kx = Hx;
          rE(), EE.current = requestAnimationFrame((() => {
            var Hx;
            if (EE.current = null, KE.current !== Kx) return;
            const rx = (null === (Hx = HE.current) || void 0 === Hx ? void 0 : Hx.from) === Kx ? HE.current.measured : xE(Kx);
            rx && (HE.current = {
              from: Kx,
              measured: rx
            }), Wx(rx ? LE(Kx, xx, vx, ux, xE, {
              canKeep: BE,
              passes: 1,
              before: rx
            }) : xx, Ex)
          }))
        }), [Wx, Ox, Hx, vx, ux, xE, BE, rE]),
        fE = sE({
          preview: (xx, Ex) => {
            Ex ? oE((0, Qx.ub)(Hx, vx, xx, Ex), xx) : (rE(), Wx(Hx, xx))
          },
          stageRef: bx,
          ringRef: wx,
          centreLineRef: Dx,
          snapCentre: Hx.hudSnapCentre,
          ready: Ox,
          measure: xx => {
            const Ex = Ux && mx ? BH(Ux).boxes[xx] : void 0;
            return Ex && (0, zx.g)(Ex, ux.width, ux.height) ? Ex : null
          },
          k: Vx,
          viewport: ux,
          boxes: kx,
          pieces: Mx,
          selected: Bx,
          insets: Jx,
          layout: tx,
          canMove: Tx,
          onSelect: ox,
          onMove: (xx, Ex, Hx) => {
            rE(), cx(xx, Ex, Hx)
          }
        });
      (0, rx.useLayoutEffect)((() => {
        Ix.current = fE.busy
      }), [fE.busy]);
      const cE = (0, rx.useRef)([]),
        TE = (0, rx.useRef)(tx.hudElements);
      (0, rx.useEffect)((() => {
        for (const rx of Object.keys(tx.hudElements)) {
          var xx, Ex, Hx, Kx;
          (null !== (xx = null === (Ex = tx.hudElements[rx]) || void 0 === Ex ? void 0 : Ex[2]) && void 0 !== xx ? xx : 1) > (null !== (Hx = null === (Kx = TE.current[rx]) || void 0 === Kx ? void 0 : Kx[2]) && void 0 !== Hx ? Hx : 1) && Tx(rx) && !(0, Cx.G)(rx, tx.hudElements[rx]) && cE.current.push(...(0, gx.L)(rx, ex, Tx))
        }
        TE.current = tx.hudElements
      }), [tx.hudElements, Tx, ex]), (0, rx.useEffect)((() => {
        if (!mx) return;
        const xx = (0, zx.D)(ux.width, ux.height, Jx);
        for (const Hx of (0, gx.H)(cE.current.splice(0), kx, xx, Tx)) {
          const Kx = kx[Hx];
          if (!Kx || fE.busy() || !(0, zx.g)(Kx, ux.width, ux.height)) continue;
          const rx = (0, zx.F)(Kx, xx);
          if (0 !== rx.x || 0 !== rx.y) {
            var Ex;
            const [xx, Kx] = null !== (Ex = tx.hudElements[Hx]) && void 0 !== Ex ? Ex : [0, 0];
            cx(Hx, xx + rx.x / ux.width, Kx + rx.y / ux.height)
          }
        }
      }), [kx, mx]), (0, rx.useImperativeHandle)(dx, (() => ({
        setScale: (xx, Ex) => {
          oE((0, Qx.ub)(Hx, vx, xx, {
            scale: Ex
          }))
        },
        setKeyStyle: xx => {
          Wx({
            ...Hx,
            ...xx
          })
        },
        keepLocks: (xx, Ex) => (rE(), LE(xx, Ex, vx, ux, xE, {
          canKeep: BE
        })),
        setSafe: xx => {
          const Ex = (0, sx.A)(xx, ux.width, ux.height, yE(null !== Ux && void 0 !== Ux ? Ux : document));
          oE((0, Qx.Cb)(Hx, vx, xx)), Fx.current && (Fx.current.style.inset = Ex.map((xx => xx * Vx + "px")).join(" "))
        }
      })), [Wx, oE, xE, rE, BE, Ux, Hx, vx, ux, Vx]);
      const pE = (0, Qx.s)(tx.hudElements),
        hE = Bx ? kx[Bx] : void 0,
        PE = Bx ? (0, gx.A)(Bx, px, Gx, Zx) : "",
        ZE = (0, RE.j)(ux.width, ux.height),
        jE = Bx ? (0, Nx.g)(Bx, Mx, tx, ZE) : [],
        YE = new Set((0, Cx.A)(tx.hudElements)),
        SE = (0, Cx.O)(tx, (0, Cx.L)(Px.rowIcons)).state,
        GE = jE.join(),
        aE = (0, rx.useRef)(xx.onReady);
      aE.current = xx.onReady, (0, rx.useEffect)((() => {
        var xx;
        null === (xx = aE.current) || void 0 === xx || xx.call(aE, Ox)
      }), [Ox]);
      const tE = (0, rx.useRef)(xx.onMeasured);
      (0, rx.useLayoutEffect)((() => {
        tE.current = xx.onMeasured
      }));
      const AE = (0, rx.useRef)({
          layout: null,
          input: "",
          caps: {}
        }),
        bE = [vH(Mx), ux.width, ux.height, Jx.top, Jx.right, Jx.bottom, Jx.left, mx, yx].join("|");
      (0, rx.useEffect)((() => {
        const xx = GE ? GE.split(",") : [],
          Ex = () => {
            var Ex;
            null === (Ex = tE.current) || void 0 === Ex || Ex.call(tE, kx, xx, AE.current.caps)
          };
        let Hx;
        const Kx = () => {
          const xx = KE.current;
          if (!Ux || xx === AE.current.layout && bE === AE.current.input) return !1;
          const rx = vE.current + 250 - performance.now();
          return xx === AE.current.layout && (rx > 0 || lx()) ? (Hx = setTimeout((() => {
            Kx() && Ex()
          }), Math.max(rx, 62.5)), !1) : (AE.current = {
            layout: xx,
            input: bE,
            caps: {
              hotbar: kE(Ux, uE),
              cluster: oH(Ux, (0, zx.D)(ux.width, ux.height, Jx), uE)
            }
          }, !0)
        };
        return Kx(), Ex(), () => {
          clearTimeout(Hx)
        }
      }), [kx, GE, Ux, ux, Jx, bE, lx]);
      const QE = xx => ({
        left: xx.left * Vx,
        top: xx.top * Vx,
        width: (xx.right - xx.left) * Vx,
        height: (xx.bottom - xx.top) * Vx
      });
      return (0, Rx.jsx)("div", {
        ref: Ax,
        className: fx()("HudPreviewBox", {
          Fill: Sx
        }),
        style: {
          height: ux.height * Vx
        },
        children: (0, Rx.jsxs)("div", {
          ref: bx,
          className: "HudPreviewStage",
          style: {
            width: ux.width * Vx,
            height: ux.height * Vx
          },
          children: [(0, Rx.jsx)("iframe", {
            ref: nx,
            className: "HudPreviewFrame",
            title: Gx("hudLayout:preview"),
            "aria-hidden": !0,
            tabIndex: -1,
            style: {
              width: ux.width,
              height: ux.height,
              transform: `scale(${Vx})`
            }
          }), Ux && (0, Lx.createPortal)((0, Rx.jsx)(dE, {
            presence: Px,
            portraitPhone: ZE,
            hidden: pE,
            actionButtons: px,
            joystickFixed: hx,
            keysAbove: ex,
            auraBar: ax,
            trayState: SE,
            moved: YE
          }), Ux.body), (0, Rx.jsxs)("div", {
            className: "HudPreviewOverlay",
            ...fE.handlers,
            children: [(0, Rx.jsx)("div", {
              ref: Fx,
              className: "HudPreviewSafeZone",
              style: {
                top: Jx.top * Vx,
                right: Jx.right * Vx,
                bottom: Jx.bottom * Vx,
                left: Jx.left * Vx
              }
            }), Mx.map(((xx, Ex) => {
              let {
                id: Hx,
                box: Kx
              } = xx;
              return (0, Rx.jsx)("div", {
                className: "HudPreviewHandle",
                style: QE((0, zx.m)(Kx, 40 / Vx))
              }, `${Hx}:${Ex}`)
            })), tx.hudLocked.map((xx => {
              const Ex = kx[xx];
              return Ex && (0, Rx.jsx)("span", {
                className: "HudPreviewLockBadge",
                style: {
                  left: Ex.right * Vx,
                  top: Ex.top * Vx
                },
                children: (0, Rx.jsx)(qx.c, {
                  name: "lock"
                })
              }, xx)
            })), (0, Rx.jsx)("div", {
              ref: Dx,
              className: "HudPreviewCentreLine",
              style: {
                left: ux.width / 2 * Vx
              }
            }), Bx && hE && (0, Rx.jsx)("div", {
              ref: wx,
              className: fx()("HudPreviewRing", {
                Fixed: !Tx(Bx),
                Overlap: jE.length > 0
              }),
              style: QE(hE),
              children: (0, Rx.jsx)("span", {
                className: fx()("HudPreviewRingLabel", hH(Bx, PE, kx, Vx, ux)),
                children: PE
              })
            })]
          })]
        })
      })
    }
    var jH = Hx(5239);
    const YH = "hudFullScreen";

    function SH(xx) {
      let {
        onScale: Ex,
        onHidden: Hx,
        onReset: vx,
        locked: Bx,
        lockable: ox,
        onLocked: fx,
        onClose: px,
        ...hx
      } = xx;
      const {
        t: Px
      } = (0, Kx.J)(), Zx = (0, rx.useRef)(null);
      (0, Ox.t)("popup", Zx, px),
      function(xx) {
        const Ex = (0, rx.useRef)(xx);
        Ex.current = xx, (0, rx.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [YH]: !0
          }, "");
          let xx = !1;
          const Hx = () => {
            xx = !0, Ex.current()
          };
          return window.addEventListener("popstate", Hx), () => {
            var Ex;
            window.removeEventListener("popstate", Hx), !xx && null !== (Ex = window.history.state) && void 0 !== Ex && Ex[YH] && window.history.back()
          }
        }), [])
      }(px), (0, rx.useEffect)((() => {
        function xx(xx) {
          "Escape" === xx.key && (xx.stopPropagation(), px())
        }
        return window.addEventListener("keydown", xx, !0), () => {
          window.removeEventListener("keydown", xx, !0)
        }
      }), [px]);
      const {
        selected: jx
      } = hx, Yx = (0, rx.useRef)(null), Sx = (0, rx.useRef)(null), [dx, Gx] = (0, rx.useState)(!1);
      (0, jH.e)(Sx, !dx);
      const [ux, ax] = (0, rx.useState)(null), [tx, Ax] = (0, rx.useState)([]), [bx, Qx] = GE(), nx = (0, rx.useRef)(hx.selected);
      nx.current = hx.selected;
      const wx = (0, rx.useRef)({}),
        Dx = (0, rx.useCallback)((() => {
          const xx = Yx.current;
          xx && ax(function(xx, Ex, Hx) {
            var Kx;
            const {
              innerWidth: rx,
              innerHeight: vx
            } = window, Bx = xx.offsetWidth, ox = xx.offsetHeight, fx = Math.max(lE()[0], 6), cx = [];
            for (const hx of [fx, .2 * vx, .5 * vx - ox / 2, .33 * vx])
              for (const xx of [.5, .3, .7]) cx.push({
                left: Math.max(0, Math.min(rx - Bx - 6, Math.max(6, rx * xx - Bx / 2))),
                top: hx
              });
            const Tx = cx.map((xx => ({
                left: xx.left - 6,
                top: xx.top - 6,
                right: xx.left + Bx + 6,
                bottom: xx.top + ox + 6
              }))),
              px = rH(Ex, Hx);
            return cx[(0, zx.p)(Tx, px, {
              avoid: Hx && null !== (Kx = Ex[Hx]) && void 0 !== Kx ? Kx : null
            })]
          }(xx, wx.current, nx.current))
        }), []),
        Fx = (0, rx.useCallback)(((xx, Ex, Hx) => {
          Ax(Ex), Qx(Hx), wx.current = xx, Dx()
        }), [Dx, Qx]);
      return (0, rx.useLayoutEffect)(Dx, [hx.selected, Dx]), (0, Lx.createPortal)((0, Rx.jsxs)("div", {
        ref: Zx,
        className: "HudFullScreenEditor",
        children: [(0, Rx.jsx)(ZH, {
          ...hx,
          maxHeight: window.innerHeight,
          fill: !0,
          onMeasured: Fx,
          onReady: Gx,
          lockable: ox
        }), (0, Rx.jsxs)(cx.b, {
          level: 2,
          surface: "hud",
          ref: Yx,
          className: "HudFullScreenToolbar",
          style: null === ux ? void 0 : {
            left: ux.left,
            top: ux.top,
            transform: "none"
          },
          children: [(0, Rx.jsx)("div", {
            ref: Sx,
            className: "HudFullScreenControls",
            children: (0, Rx.jsx)(aE, {
              selected: jx,
              layout: hx.layout.hudLayouts[hx.orientation],
              actionButtons: hx.actionButtons,
              keyNames: hx.keyNames,
              overlaps: tx,
              scaleCaps: bx,
              onScale: Ex,
              onHidden: Hx,
              onReset: vx,
              locked: Bx,
              lockable: ox,
              onLocked: fx,
              joystickFixed: hx.joystickFixed
            })
          }), (0, Rx.jsx)(Tx.f, {
            className: "HudFullScreenDone",
            onClick: px,
            padDefaultFocus: !0,
            children: Px("hudLayout:done")
          })]
        })]
      }), document.body)
    }
    var dH = Hx(11670);
    const GH = [{
      colour: Hx(4093).b,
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

    function uH(xx) {
      let {
        colour: Ex,
        previewApi: Hx
      } = xx;
      const {
        t: vx
      } = (0, Kx.J)(), [Bx, ox] = (0, rx.useState)(null), fx = (0, rx.useRef)(null), cx = (0, rx.useRef)(), Tx = (0, rx.useRef)(!1), px = (0, rx.useCallback)((() => {
        clearTimeout(cx.current), null !== fx.current && ((0, Qx.eb)(fx.current), fx.current = null)
      }), []);
      return (0, rx.useEffect)((() => px), [px]), (0, Rx.jsx)(dH.b, {
        label: vx("hudLayout:keyColour"),
        value: null !== Bx && void 0 !== Bx ? Bx : Ex,
        swatches: GH.map((xx => ({
          colour: xx.colour,
          label: vx(`hudLayout:keyColour_${xx.name}`)
        }))),
        customLabel: vx("hudLayout:keyColourCustom"),
        onChange: xx => {
          var Ex;
          fx.current = xx, ox(xx), null === (Ex = Hx.current) || void 0 === Ex || Ex.setKeyStyle({
            hudKeyColour: xx
          }), clearTimeout(cx.current), cx.current = setTimeout((() => {
            px(), ox(null)
          }), 250), Tx.current || (Tx.current = !0, (0, Ax.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: "colour"
          }))
        }
      })
    }
    const aH = xx => `${Math.round(100*xx)}%`;

    function RH(xx) {
      let {
        info: Ex,
        tuple: Hx,
        props: rx
      } = xx;
      const {
        t: vx
      } = (0, Kx.J)();
      return (0, Rx.jsx)(Zx.i, {
        name: vx("hudLayout:size"),
        min: Qx.l,
        max: Qx.h,
        step: uE,
        initValue: Hx[2],
        disabled: rx.locked.has(Ex.id),
        selectableMax: rx.scaleCaps[Ex.id],
        cappedNote: vx("hudLayout:sizeCapped"),
        format: aH,
        onChange: xx => {
          rx.onScalePreview(Ex.id, xx)
        },
        onChangeComplete: xx => {
          rx.onScale(Ex.id, xx)
        }
      })
    }

    function tH(xx) {
      const {
        t: Ex
      } = (0, Kx.J)(), {
        present: Hx,
        elements: vx,
        selected: Bx,
        onSelect: ox,
        onHidden: cx,
        onReset: Tx,
        note: px,
        actionButtons: hx,
        keyNames: Px,
        sizeBesidePreview: Zx,
        locked: jx,
        lockable: Yx,
        onLocked: Sx
      } = xx, {
        rowIconsOpen: dx,
        onRowIconsOpen: Gx
      } = xx, ux = (0, rx.useRef)(null), ax = null !== Bx && (dx || !(0, Qx.X)(Bx));
      return (0, rx.useEffect)((() => {
        var xx;
        const Ex = Bx ? null === (xx = ux.current) || void 0 === xx ? void 0 : xx.querySelector(`[data-hud-row="${Bx}"]`) : null;
        if (!Ex) return;
        const Hx = Ex.closest(".SettingsMenuRight"),
          Kx = performance.now();
        let rx = null;
        const vx = () => {
            clearInterval(fx), null === Hx || void 0 === Hx || Hx.removeEventListener("scroll", ox)
          },
          ox = () => {
            iE() || vx()
          },
          fx = setInterval((() => {
            const xx = performance.now();
            xx - Kx > 1500 ? vx() : iE() ? rx = null : null === rx ? rx = xx : xx - rx >= 150 && (vx(), function(xx) {
              var Ex;
              const Hx = xx.closest(".SettingsMenuRight"),
                Kx = null === (Ex = xx.closest(".HudLayoutSettings")) || void 0 === Ex ? void 0 : Ex.querySelector(".HudLayoutPreviewBox");
              if (!Hx || !Kx) return;
              const rx = Kx.getBoundingClientRect().bottom + 8,
                vx = Hx.getBoundingClientRect().bottom - 8,
                Bx = xx.getBoundingClientRect();
              Bx.top < rx ? Hx.scrollBy({
                top: Bx.top - rx,
                behavior: "smooth"
              }) : Bx.bottom > vx && Hx.scrollBy({
                top: Math.min(Bx.bottom - vx, Bx.top - rx),
                behavior: "smooth"
              })
            }(Ex))
          }), 50);
        return null === Hx || void 0 === Hx || Hx.addEventListener("scroll", ox, {
          passive: !0
        }), vx
      }), [Bx, ax]), (0, Rx.jsx)("div", {
        ref: ux,
        className: "SettingBoxGroup HudElementList",
        children: gx.l.filter((xx => Hx.has(xx.id) && (dx || !(0, Qx.X)(xx.id)))).map((Hx => {
          const Kx = (0, Qx.F)(vx, Hx.id),
            rx = (0, Qx.v)(vx, Hx.id),
            ux = Hx.id === Bx,
            ax = !Zx,
            tx = px(Hx.id, ux);
          return (0, Rx.jsxs)("div", {
            "data-hud-row": Hx.id,
            className: fx()("SettingBox HudElementRow", {
              Open: ux,
              Hidden: rx,
              Child: void 0 !== Hx.parent,
              Grandchild: (0, gx.u)(Hx.id).length > 1
            }),
            children: [(0, Rx.jsxs)("div", {
              className: "HudElementRowHead",
              children: [(0, Rx.jsx)("button", {
                type: "button",
                className: "HudElementRowName",
                "aria-expanded": ax ? ux : void 0,
                onClick: () => {
                  ox(Hx.id)
                },
                children: (0, Rx.jsxs)("span", {
                  className: "HudElementRowLabel",
                  children: [(0, gx.A)(Hx.id, hx, Ex, Px), 1 !== Kx[2] && !(ux && ax) && (0, Rx.jsxs)(Rx.Fragment, {
                    children: [" ", (0, Rx.jsx)("span", {
                      className: "HudElementRowSize",
                      children: aH(Kx[2])
                    })]
                  }), ax && (0, Rx.jsxs)(Rx.Fragment, {
                    children: [" ", (0, Rx.jsx)("span", {
                      className: "HudElementRowChevron",
                      children: "\u25be"
                    })]
                  })]
                })
              }), (0, Rx.jsx)(yx, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: Hx.id,
                actionButtons: hx,
                keyNames: Px,
                locked: jx.has(Hx.id),
                lockable: Yx(Hx.id),
                onLocked: Sx
              }), "menu" === Hx.id && (0, Rx.jsx)(Ux, {
                className: "HudElementRowIcon",
                open: dx,
                name: (0, gx.A)(Hx.id, hx, Ex, Px),
                onToggle: Gx
              }), "menu" !== Hx.id && (0, Rx.jsx)(Ix, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: Hx.id,
                elements: vx,
                actionButtons: hx,
                keyNames: Px,
                onHidden: cx
              }), (0, Rx.jsx)(lx, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                onlyWhenMoved: !0,
                locked: jx.has(Hx.id),
                id: Hx.id,
                elements: vx,
                actionButtons: hx,
                keyNames: Px,
                onReset: Tx
              })]
            }), ux && ax && (0, Rx.jsx)(RH, {
              info: Hx,
              tuple: Kx,
              props: xx
            }), tx && (0, Rx.jsx)("div", {
              className: "HudElementNote",
              children: tx
            })]
          }, Hx.id)
        }))
      })
    }

    function AH(xx) {
      let {
        preview: Ex,
        quick: Hx,
        onFullScreen: vx,
        resting: Bx,
        onSidePanel: ox
      } = xx;
      const {
        t: fx
      } = (0, Kx.J)(), cx = PH(), px = (0, rx.useRef)(null), {
        width: hx
      } = (0, ix.d)(px), Px = Math.floor(cx.width * Math.min(1, Ex.maxHeight / cx.height)), Zx = hx - Px - 12, jx = Zx >= 130, Yx = hx > 0;
      (0, rx.useEffect)((() => {
        Yx && ox(jx)
      }), [Yx, jx, ox]);
      const Sx = (0, zx.z)(jx ? Px : hx, cx.width, cx.height, Ex.maxHeight),
        dx = Bx ? (0, Rx.jsx)("div", {
          className: "HudPreviewResting",
          style: {
            height: cx.height * Sx
          }
        }) : (0, Rx.jsx)(ZH, {
          ...Ex
        }),
        Gx = xx => (0, Rx.jsxs)(Tx.ab, {
          className: "HudLayoutFullScreenButton",
          ariaLabel: fx("hudLayout:fullScreen"),
          analyticsClick: {
            id: "hud_layout.full_screen"
          },
          onClick: vx,
          children: [(0, Rx.jsx)(qx.c, {
            name: "expand"
          }), xx && (0, Rx.jsx)("span", {
            children: fx("hudLayout:fullScreen")
          })]
        });
      return (0, Rx.jsxs)("div", {
        ref: px,
        className: "SettingBox HudLayoutPreviewBox",
        children: [hx > 0 && jx && (0, Rx.jsxs)("div", {
          className: "HudLayoutPreviewRow",
          children: [(0, Rx.jsx)("div", {
            style: {
              width: Px
            },
            children: dx
          }), (0, Rx.jsx)("div", {
            className: "HudLayoutSidePanel",
            children: (0, Rx.jsx)(aE, {
              selected: Ex.selected,
              ...Hx,
              joystickFixed: Ex.joystickFixed,
              extra: Gx(!Ex.selected || Zx >= 278)
            })
          })]
        }), hx > 0 && !jx && (0, Rx.jsxs)(Rx.Fragment, {
          children: [dx, (0, Rx.jsx)("div", {
            className: "HudLayoutCornerButton",
            children: Gx(!1)
          })]
        })]
      })
    }
    var bH = Hx(6345),
      QH = Hx(4083),
      nH = Hx(4011);
    const wH = xx => {
      const Ex = sx.t * ("sides" === xx ? window.innerWidth : window.innerHeight);
      return Math.min(64, 2 * Math.floor(Ex / 2))
    };

    function DH(xx, Ex, Hx) {
      const [Kx, rx, vx, Bx] = xx;
      return "sides" === Ex ? [Kx, Hx, vx, Hx] : [Hx, rx, Hx, Bx]
    }
    const FH = [null, null, null, null],
      XH = xx => `${xx}px`;

    function qH(xx) {
      let {
        safe: Ex,
        onPreview: Hx,
        onCommit: vx
      } = xx;
      const {
        t: Bx
      } = (0, Kx.J)(), ox = (0, sx.A)(null !== Ex && void 0 !== Ex ? Ex : FH, window.innerWidth, window.innerHeight, yE(document).map(Math.round)), fx = (0, rx.useRef)(null !== Ex && void 0 !== Ex ? Ex : FH);
      fx.current = null !== Ex && void 0 !== Ex ? Ex : FH;
      const cx = xx => {
        const Ex = Math.min(wH(xx), "sides" === xx ? Math.max(ox[1], ox[3]) : Math.max(ox[0], ox[2]));
        return (0, Rx.jsx)(Zx.i, {
          name: Bx("sides" === xx ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
          min: 0,
          max: wH(xx),
          step: 2,
          initValue: Ex,
          format: XH,
          onChange: Ex => {
            Hx(DH(fx.current, xx, Ex))
          },
          onChangeComplete: Kx => {
            if (Kx === Ex) return void Hx(fx.current);
            const rx = DH(fx.current, xx, Kx);
            fx.current = rx, vx(rx), (0, Ax.reportAnalyticsClick)({
              id: "hud_layout.safe_zone",
              value: xx
            })
          }
        })
      };
      return (0, Rx.jsxs)("div", {
        className: "SettingBoxGroup HudSafeZone",
        children: [(0, Rx.jsxs)("div", {
          className: "SettingBox HudSafeZoneHeader",
          children: [(0, Rx.jsx)("div", {
            children: Bx("hudLayout:safeZone")
          }), (0, Rx.jsx)(Tx.ab, {
            active: null === Ex,
            pressed: null === Ex,
            onClick: () => {
              vx(null)
            },
            children: Bx("hudLayout:safeZoneAuto")
          })]
        }), cx("sides"), cx("ends")]
      })
    }
    const gH = {
      cluster: "hudLayout:clusterNote",
      inventory: "hudLayout:inventoryNote",
      menu: "hudLayout:menuNote",
      sprint: "hudLayout:sprintNote",
      effects: "hudLayout:effectsNote",
      zoom: "hudLayout:zoomNote",
      drop: "hudLayout:dropNote"
    };

    function VH() {
      const {
        t: xx
      } = (0, Kx.J)(), Ex = (0, Qx.qb)(), {
        clientEscMenuOptions: Hx
      } = (0, px.j)(["clientEscMenuOptions"]), vx = (0, nx.k)(), Bx = Ex.hudLayouts[vx], [ox, fx] = (0, rx.useState)(null), {
        rowIconsOpen: cx,
        onRowIconsOpen: hx,
        select: Px
      } = function(xx, Ex) {
        const [Hx, Kx] = (0, rx.useState)((() => Qx.J.some((Ex => void 0 !== xx.hudElements[Ex] || xx.hudLocked.includes(Ex))))), vx = (0, rx.useCallback)((xx => {
          Ex(xx), (0, Qx.X)(xx) && Kx(!0)
        }), [Ex]);
        return {
          rowIconsOpen: Hx,
          onRowIconsOpen: Kx,
          select: vx
        }
      }(Bx, fx), [jx, Yx] = (0, rx.useState)([]), [Sx, dx] = (0, rx.useState)(null), [Gx, ux] = GE(), ax = (0, rx.useCallback)(((xx, Ex, Hx) => {
        Yx(Ex), ux(Hx);
        const Kx = Object.keys(xx);
        dx((xx => (null === xx || void 0 === xx ? void 0 : xx.size) === Kx.length && Kx.every((Ex => xx.has(Ex))) ? xx : new Set(Kx)))
      }), [ux]), {
        gameState: tx
      } = (0, px.j)(["gameState"]), bx = (0, QH.i)(), wx = (0, nH.r)(), [Fx] = (0, rx.useState)((() => {
        var xx, Ex, Hx, Kx;
        return "inGame" === tx ? (0, HE.t)(document, bx, {
          rightOfCamera: null !== (xx = null === (Ex = wx.rightOfCamera) || void 0 === Ex ? void 0 : Ex.icon) && void 0 !== xx ? xx : null,
          leftEnd: null !== (Hx = null === (Kx = wx.leftEnd) || void 0 === Kx ? void 0 : Kx.icon) && void 0 !== Hx ? Hx : null
        }) : HE.c
      })), Xx = (0, rx.useRef)(null), qx = (0, rx.useRef)(null), Vx = function(xx) {
        const [Ex, Hx] = (0, rx.useState)((() => .4 * window.innerHeight));
        return (0, rx.useLayoutEffect)((() => {
          var Ex;
          const Kx = null === (Ex = xx.current) || void 0 === Ex ? void 0 : Ex.closest(".SettingsMenuRight");
          if (!Kx) return;
          const rx = () => {
            const xx = Kx.clientHeight < IH ? .4 : .5;
            Hx(Math.max(80, Kx.clientHeight * xx - 24))
          };
          rx();
          const vx = new ResizeObserver(rx);
          return vx.observe(Kx), () => {
            vx.disconnect()
          }
        }), [xx]), Ex
      }(qx), Ix = (0, bH.u)(Hx.joystickMode), lx = Hx.touchActionButtons, yx = (0, rx.useMemo)((() => (0, HE.q)(Fx, lx)), [Fx, lx]), Ux = (0, rx.useMemo)((() => new Set((0, HE.o)(Fx, lx).map((xx => HE.d[xx])))), [Fx, lx]);
      (0, rx.useEffect)((() => {
        (0, Ax.reportAnalyticsClick)({
          id: "hud_layout.open"
        })
      }), []);
      const [kx, Mx] = (0, rx.useState)(!1), [Jx, Lx] = (0, rx.useState)(!1), Ox = (0, rx.useRef)(null);
      (0, jH.e)(Ox, !Jx);
      const [Wx, ix] = (0, rx.useState)(!1), zx = (0, rx.useCallback)((() => {
        ix(!1)
      }), []), Nx = (0, rx.useMemo)((() => new Set(Bx.hudLocked)), [Bx.hudLocked]), sx = xx => {
        var Ex, Hx;
        const Kx = (0, Qx.p)(),
          rx = xx(Kx);
        (0, Qx.jb)(null !== (Ex = null === (Hx = Xx.current) || void 0 === Hx ? void 0 : Hx.keepLocks(Kx, rx)) && void 0 !== Ex ? Ex : rx)
      }, xE = (xx, Ex) => {
        sx((Hx => (0, Qx.ub)(Hx, vx, xx, Ex)))
      }, EE = (xx, Ex, Hx) => {
        xE(xx, {
          dx: Ex,
          dy: Hx
        }), (0, Ax.reportAnalyticsClick)({
          id: "hud_layout.edit",
          value: `move:${xx}`
        })
      }, KE = (xx, Ex) => {
        sx((Hx => (0, Qx.yb)(Hx, vx, xx, Ex)))
      }, rE = xx => ("joystick" !== xx || Ix) && !(0, Cx.G)(xx, Bx.hudElements[xx]), vE = xx => ("joystick" !== xx || Ix) && !Nx.has(xx), BE = new Set(gx.l.map((xx => xx.id)).filter((xx => {
        const Ex = (0, Qx.X)(xx) && !Fx.rowIcons.includes(xx) || Qx.z[xx].hiddenByDefault && !(0, HE.n)(Fx, xx);
        return null === Sx || Sx.has(xx) || (0, Qx.v)(Bx.hudElements, xx) && !Ex
      }))), oE = {
        present: BE,
        actionButtons: lx,
        keyNames: yx,
        scaleCaps: Gx,
        sizeBesidePreview: kx,
        elements: Bx.hudElements,
        selected: ox,
        onSelect: Px,
        rowIconsOpen: cx,
        onRowIconsOpen: hx,
        onScalePreview: (xx, Ex) => {
          var Hx;
          null === (Hx = Xx.current) || void 0 === Hx || Hx.setScale(xx, Ex)
        },
        onScale: (xx, Ex) => {
          xE(xx, {
            scale: Ex
          }), (0, Ax.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `size:${xx}`
          })
        },
        onHidden: (xx, Ex) => {
          xE(xx, {
            hidden: Ex
          }), (0, Ax.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `${Ex?"hide":"show"}:${xx}`
          })
        },
        onReset: xx => {
          xE(xx, Qx.b)
        },
        locked: Nx,
        lockable: rE,
        onLocked: KE,
        note: (Ex, Hx) => {
          const Kx = Hx && jx.length > 0 ? xx("hudLayout:overlapsNote", {
            names: (0, gx.x)(jx, lx, xx, yx)
          }) : null;
          if (Hx && ex(Ex, Ix)) return (0, Rx.jsxs)(Rx.Fragment, {
            children: [Kx && (0, Rx.jsx)("span", {
              children: Kx
            }), (0, Rx.jsx)("span", {
              children: xx("hudLayout:floatingJoystickNote")
            }), !kx && (0, Rx.jsx)(mx, {})]
          });
          if (Kx) return Kx;
          const rx = Hx && Nx.has(Ex) ? xx("hudLayout:lockedNote") : null,
            vx = Hx && Ux.has(Ex) ? xx("hudLayout:contextSlotNote") : null;
          if (rx || vx) return (0, Rx.jsxs)(Rx.Fragment, {
            children: [rx && (0, Rx.jsx)("span", {
              children: rx
            }), vx && (0, Rx.jsx)("span", {
              children: vx
            })]
          });
          if (Hx && (0, Cx.G)(Ex, Bx.hudElements[Ex]) && vE(Ex)) return xx("hudLayout:rowIconNote");
          const ox = gH[Ex];
          return Hx && ox ? xx(ox) : (0, gx.E)(Ex) && (0, Qx.v)(Bx.hudElements, Ex) ? xx("hudLayout:inventoryHiddenNote", {
            name: (0, gx.A)(Ex, lx, xx, yx)
          }) : null
        }
      };
      return (0, Rx.jsxs)("div", {
        ref: qx,
        className: "HudLayoutSettings",
        children: [(0, Rx.jsxs)("div", {
          ref: Ox,
          className: "HudLayoutBody",
          children: [(0, Rx.jsx)("div", {
            className: "HudLayoutOrientation",
            children: xx("landscape" === vx ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
          }), (0, Rx.jsx)(AH, {
            preview: {
              layout: Ex,
              orientation: vx,
              selected: ox,
              onSelect: Px,
              onMove: EE,
              canMove: vE,
              actionButtons: lx,
              joystickFixed: Ix,
              presence: Fx,
              keyNames: yx,
              maxHeight: Vx,
              apiRef: Xx,
              onMeasured: ax,
              onReady: Lx,
              lockable: rE
            },
            quick: {
              layout: Bx,
              actionButtons: lx,
              keyNames: yx,
              scaleCaps: Gx,
              overlaps: jx,
              onScale: oE.onScale,
              onHidden: oE.onHidden,
              onReset: oE.onReset,
              locked: Nx,
              lockable: rE,
              onLocked: KE
            },
            onFullScreen: () => {
              ix(!0)
            },
            resting: Wx,
            onSidePanel: Mx
          }), Wx && (0, Rx.jsx)(SH, {
            layout: Ex,
            orientation: vx,
            selected: ox,
            onSelect: Px,
            onMove: EE,
            canMove: vE,
            actionButtons: lx,
            joystickFixed: Ix,
            presence: Fx,
            keyNames: yx,
            onScale: oE.onScale,
            onHidden: oE.onHidden,
            onReset: oE.onReset,
            locked: Nx,
            lockable: rE,
            onLocked: KE,
            apiRef: Xx,
            onClose: zx
          }), (0, Rx.jsx)(qH, {
            safe: Bx.hudSafe,
            onCommit: xx => {
              sx((Ex => (0, Qx.Cb)(Ex, vx, xx)))
            },
            onPreview: xx => {
              var Ex;
              null === (Ex = Xx.current) || void 0 === Ex || Ex.setSafe(xx)
            }
          }), (0, Rx.jsx)(Zx.d, {
            label: xx("hudLayout:snapCentre"),
            checked: Ex.hudSnapCentre,
            onClick: xx => {
              (0, Qx.gb)(xx)
            },
            circleInfoText: xx("hudLayout:snapCentreInfo")
          }), (0, Rx.jsx)(tH, {
            ...oE
          }), (0, Rx.jsx)(Zx.h, {
            label: xx("hudLayout:shape"),
            options: Qx.N.map((Ex => ({
              value: Ex,
              label: xx(`hudLayout:shape_${Ex}`)
            }))),
            value: Ex.hudShape,
            onChange: xx => {
              sx((Ex => ({
                ...Ex,
                hudShape: xx
              }))), (0, Ax.reportAnalyticsClick)({
                id: "hud_layout.shape",
                value: xx
              })
            }
          }), (0, Rx.jsx)(Zx.i, {
            name: xx("hudLayout:opacity"),
            min: Qx.e,
            max: 1,
            step: .05,
            initValue: Ex.hudKeyOpacity,
            format: xx => `${Math.round(100*xx)}%`,
            circleInfoText: xx("hudLayout:opacityInfo"),
            onChange: xx => {
              var Ex;
              null === (Ex = Xx.current) || void 0 === Ex || Ex.setKeyStyle({
                hudKeyOpacity: xx
              })
            },
            onChangeComplete: xx => {
              (0, Qx.fb)(xx), (0, Ax.reportAnalyticsClick)({
                id: "hud_layout.edit",
                value: "opacity"
              })
            }
          }), (0, Rx.jsx)(uH, {
            colour: Ex.hudKeyColour,
            previewApi: Xx
          })]
        }), (0, Rx.jsx)(Tx.W, {
          className: "HudLayoutResetAll",
          analyticsClick: {
            id: "hud_layout.reset_all"
          },
          onClick: () => {
            !async function() {
              const xx = Dx.NotificationProvider.showPromptPopup({
                title: "hudLayout:resetAllTitle",
                subtitle: "hudLayout:resetAllSubtitle",
                confirmText: "hudLayout:resetAllConfirm",
                cancelText: "general:cancel",
                destructive: !0
              });
              !0 === await xx.getResult() && (0, Qx.Y)()
            }()
          },
          children: xx("hudLayout:resetAll")
        })]
      })
    }
    const IH = 350;
    const lH = [function() {
      const {
        t: xx
      } = (0, Kx.J)(), [Ex, Hx] = (0, rx.useState)(!1), vx = (0, rx.useRef)(null);
      return (0, rx.useEffect)((() => {
        var xx;
        Ex && (null === (xx = vx.current) || void 0 === xx || xx.scrollIntoView({
          block: "start",
          behavior: "smooth"
        }))
      }), [Ex]), (0, Rx.jsxs)("div", {
        className: "HudLayoutSection",
        children: [(0, Rx.jsx)(Fx.e, {
          ref: vx,
          icon: "arrows-up-down-left-right",
          title: xx("hudLayout:title"),
          sub: xx("hudLayout:entrySub"),
          expanded: Ex,
          onClick: () => {
            Hx(!Ex)
          }
        }), Ex && (0, Rx.jsx)(VH, {})]
      })
    }, function() {
      const {
        t: xx
      } = (0, Kx.J)(), {
        gameState: Ex
      } = (0, px.j)(["gameState"]), Hx = (0, bx.f)((0, jx.l)("runningSpeed"), (0, jx.l)("walkingSpeed")), rx = !(0, Qx.v)((0, nx.h)().hudElements, "sprint");
      return "inGame" !== Ex || Hx ? (0, Rx.jsx)(Zx.d, {
        label: xx("touchSettings:sprintKey"),
        checked: rx,
        onClick: xx => {
          (0, Qx.ab)("sprint", !xx), (0, Ax.reportAnalyticsClick)({
            id: "touch_settings.sprint_key",
            value: xx ? "show" : "hide"
          })
        },
        circleInfoText: xx("touchSettings:sprintKeyInfo")
      }) : null
    }, function() {
      const {
        t: xx
      } = (0, Kx.J)(), {
        joystickMode: Ex,
        touchSpeedCurve: Hx,
        autorun: rx,
        jumpLock: vx,
        touchEdgeGuard: Bx
      } = (0, px.j)(["clientEscMenuOptions"]).clientEscMenuOptions;
      return (0, Rx.jsxs)(Rx.Fragment, {
        children: [(0, Rx.jsx)(Zx.h, {
          label: xx("settingsMenu:joystick"),
          options: ax.Db.map((Ex => ({
            value: Ex,
            label: xx(tx[Ex])
          }))),
          value: Ex,
          onChange: xx => {
            px.d.setClientEscMenuOptions({
              joystickMode: xx
            })
          },
          circleInfoText: xx("settingsMenu:joystickInfo")
        }), (0, Rx.jsx)(Zx.d, {
          label: xx("settingsMenu:preciseWalking"),
          checked: Hx,
          onClick: xx => {
            px.d.setClientEscMenuOptions({
              touchSpeedCurve: xx
            })
          },
          circleInfoText: xx("settingsMenu:preciseWalkingInfo")
        }), (0, Rx.jsx)(Zx.d, {
          label: xx("settingsMenu:autoRun"),
          checked: rx,
          onClick: xx => {
            px.d.setClientEscMenuOptions({
              autorun: xx
            })
          },
          circleInfoText: xx("settingsMenu:autoRunInfo")
        }), (0, Rx.jsx)(Zx.d, {
          label: xx("settingsMenu:jumpLock"),
          checked: vx,
          onClick: xx => {
            px.d.setClientEscMenuOptions({
              jumpLock: xx
            })
          },
          circleInfoText: xx("settingsMenu:jumpLockInfo")
        }), (0, Rx.jsx)(Zx.d, {
          label: xx("touchSettings:stopAtEdges"),
          checked: Bx,
          onClick: xx => {
            px.d.setClientEscMenuOptions({
              touchEdgeGuard: xx
            })
          },
          circleInfoText: xx("touchSettings:stopAtEdgesInfo")
        })]
      })
    }, function() {
      return (0, Rx.jsx)(ux.c, {})
    }, function() {
      const {
        t: xx
      } = (0, Kx.J)(), {
        clientEscMenuOptions: Ex
      } = (0, px.j)(["clientEscMenuOptions"]);
      return (0, wx.c)() ? (0, Rx.jsx)(Zx.d, {
        label: xx("settingsMenu:vibration"),
        checked: Ex.vibration,
        onClick: xx => {
          px.d.setClientEscMenuOptions({
            vibration: xx
          })
        },
        circleInfoText: xx("settingsMenu:vibrationInfo")
      }) : null
    }];

    function yH() {
      return (0, Rx.jsx)(Rx.Fragment, {
        children: lH.map(((xx, Ex) => (0, Rx.jsx)(xx, {}, Ex)))
      })
    }
    var UH = Hx(11464),
      kH = Hx(11460),
      MH = Hx(2105);

    function JH() {
      const {
        t: xx
      } = (0, Kx.J)(), Ex = (0, UH.q)(), Hx = kH.d.filter((xx => void 0 !== Ex[xx])).length;
      return (0, Rx.jsx)("div", {
        className: "ControlsContainer QuickChatPhrasesSection",
        children: (0, Rx.jsxs)(OH, {
          title: xx("quickChat:settingsTitle"),
          defaultOpen: !1,
          children: [kH.d.map(((xx, Hx) => (0, Rx.jsx)(eH, {
            phraseKey: xx,
            number: Hx + 1,
            custom: Ex[xx]
          }, xx))), Hx > 1 && (0, Rx.jsx)(Tx.W, {
            className: "QuickChatPhrasesResetAll",
            onClick: UH.e,
            children: xx("quickChat:resetAll")
          })]
        })
      })
    }

    function eH(xx) {
      let {
        phraseKey: Ex,
        number: Hx,
        custom: vx
      } = xx;
      const {
        t: Bx
      } = (0, Kx.J)(), ox = Bx(Ex), fx = null !== vx && void 0 !== vx ? vx : ox, px = (0, rx.useRef)(null);
      return (0, rx.useEffect)((() => {
        const xx = px.current;
        return () => {
          var Hx;
          xx && (null !== (Hx = (0, UH.d)()[Ex]) && void 0 !== Hx ? Hx : ox) === fx && (0, UH.m)(Ex, xx.value, ox)
        }
      }), [Ex, ox, fx]), (0, Rx.jsxs)(cx.b, {
        level: 3,
        surface: "panel",
        className: "ControlRow QuickChatPhraseRow",
        children: [(0, Rx.jsx)(MH.b, {
          domRef: px,
          className: "QuickChatPhraseInput",
          defaultValue: fx,
          maxLength: EE.ed,
          ariaLabel: Bx("quickChat:phraseNumber", {
            number: Hx
          }),
          onEnter: () => {
            var xx;
            null === (xx = px.current) || void 0 === xx || xx.blur()
          },
          onBlur: () => {
            var xx;
            const Hx = px.current;
            Hx && ((0, UH.m)(Ex, Hx.value, ox), Hx.value = null !== (xx = (0, UH.d)()[Ex]) && void 0 !== xx ? xx : ox)
          }
        }, fx), (0, Rx.jsx)(Tx.ab, {
          className: "QuickChatPhraseReset",
          disabled: void 0 === vx,
          ariaLabel: Bx("quickChat:resetPhrase", {
            number: Hx
          }),
          onClick: () => {
            (0, UH.i)(Ex)
          },
          children: (0, Rx.jsx)(qx.c, {
            name: "rotate-left"
          })
        })]
      })
    }
    var mH = Hx(6261);

    function LH() {
      const {
        t: xx
      } = (0, Kx.J)(), {
        isTouchScreen: Ex,
        clientEscMenuOptions: Hx,
        gameState: Bx
      } = (0, px.j)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), ox = (0, jx.l)("ezBridging"), fx = (0, jx.l)("ezTowering"), cx = "inGame" !== Bx || !0 === ox, Sx = (0, Yx.h)(), dx = null !== Sx && ("inGame" !== Bx || !0 === fx), [, ux] = (0, rx.useReducer)((xx => xx + 1), 0), ax = (0, Gx.h)(), [tx, Ax] = (0, rx.useState)(mH.e);
      return (0, Rx.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [ax && (0, Rx.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, Rx.jsx)("div", {
            children: xx("controller:settingsControlsNote")
          }), (0, Rx.jsx)(Tx.ab, {
            onClick: () => {
              px.d.set({
                openSettingsCategory: "controller"
              })
            },
            children: xx("controller:settingsOpenController")
          })]
        }), (0, hx.isTouchscreen)() && !(0, hx.isMobile)() ? (0, Rx.jsx)(Rx.Fragment, {
          children: (0, Rx.jsx)(Zx.d, {
            label: xx("settingsMenu:useTouchControls"),
            checked: tx,
            onClick: xx => {
              (0, mH.b)(xx), Ax(xx)
            }
          })
        }) : null, Ex && (0, Rx.jsx)(yH, {}), (Ex || ax) && (0, Rx.jsx)(JH, {}), cx && (0, Rx.jsx)(Zx.d, {
          label: xx("settingsMenu:ezBridging"),
          checked: Hx.ezBridging,
          onClick: xx => {
            px.d.setClientEscMenuOptions({
              ezBridging: xx
            })
          },
          circleInfoText: xx("settingsMenu:ezBridgingInfo")
        }), dx && (0, Rx.jsx)(Zx.d, {
          label: xx("settingsMenu:ezTowering"),
          checked: Hx.ezTowering,
          onClick: xx => {
            px.d.setClientEscMenuOptions({
              ezTowering: xx
            })
          },
          circleInfoText: xx("jump" === Sx ? "ezTowering:jumpInfo" : "settingsMenu:ezToweringInfo")
        }), (0, Rx.jsx)(Zx.d, {
          label: xx("settingsMenu:crouchToggle"),
          checked: Hx.crouchIsToggle,
          onClick: xx => {
            px.d.setClientEscMenuOptions({
              crouchIsToggle: xx
            })
          },
          circleInfoText: xx("settingsMenu:crouchToggleInfo")
        }), (0, Rx.jsx)(Zx.d, {
          label: xx("settingsMenu:hideUiToggle"),
          checked: Hx.hideUiIsToggle,
          onClick: xx => {
            px.d.setClientEscMenuOptions({
              hideUiIsToggle: xx
            })
          },
          circleInfoText: xx("settingsMenu:hideUiToggleInfo")
        }), "mouseOnly" !== (0, Px.e)() && (0, Rx.jsx)(Zx.i, {
          name: xx("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: Hx.touchscreenSensitivity,
          onChange: xx => {
            px.d.setClientEscMenuOptions({
              touchscreenSensitivity: xx
            })
          }
        }), !(0, hx.isMobile)() && (0, Rx.jsx)(Zx.i, {
          name: xx("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: Hx.mouseSensitivity,
          onChange: xx => {
            px.d.setClientEscMenuOptions({
              mouseSensitivity: xx
            })
          }
        }), !(0, hx.isMobile)() && (0, Rx.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, Rx.jsx)("div", {
            className: "SliderText",
            children: xx("settingsMenu:keyBindings")
          }), vx.g.map((Ex => (0, Rx.jsx)(OH, {
            title: xx(Ex.name.translationKey, Ex.name.params),
            defaultOpen: vx.i.has(Ex.id),
            children: Ex.actions.map((xx => (0, Rx.jsx)(WH, {
              noaAction: xx,
              forceUpdate: ux,
              clashesWith: Ex.clashesWith,
              showPadGlyph: ax
            }, xx)))
          }, Ex.name.translationKey))), (0, Rx.jsx)(Tx.W, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, vx.H)(), ux()
            },
            children: xx("controls:resetBindings")
          })]
        })]
      })
    }

    function OH(xx) {
      let {
        title: Ex,
        defaultOpen: Hx,
        children: Kx
      } = xx;
      const [vx, Bx] = (0, rx.useState)(Hx);
      return (0, Rx.jsxs)("div", {
        className: fx()("ControlsSection", {
          Collapsed: !vx
        }),
        children: [(0, Rx.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            Bx(!vx)
          },
          children: [(0, Rx.jsx)("div", {
            className: "ControlsSectionTitle",
            children: Ex
          }), (0, Rx.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), vx && (0, Rx.jsx)("div", {
          className: "ControlsSectionRows",
          children: Kx
        })]
      })
    }

    function WH(xx) {
      let {
        noaAction: Ex,
        forceUpdate: Hx,
        clashesWith: ox,
        showPadGlyph: px
      } = xx;
      const {
        t: hx
      } = (0, Kx.J)(), Px = (0, dx.c)(Ex), [Zx, jx] = (0, rx.useState)(!1), [Yx, Gx] = (0, rx.useState)("controls:clickToEnterNewBinding"), [ux, ax] = (0, rx.useState)(null), [tx, Ax] = (0, rx.useState)(null), bx = (0, rx.useRef)(null);
      (0, rx.useEffect)((() => {
        Zx && bx.current && bx.current.focus()
      }), [Zx]);
      const Qx = vx.v[Ex].filter((xx => Bx.j[xx]));
      let nx = null;
      const wx = [],
        Dx = ox.flatMap((xx => {
          var Ex, Hx;
          return null !== (Ex = null === (Hx = vx.g.find((Ex => Ex.id === xx))) || void 0 === Hx ? void 0 : Hx.actions) && void 0 !== Ex ? Ex : []
        }));
      for (const Kx of Dx) {
        if (Kx === Ex) continue;
        const xx = vx.v[Kx];
        for (const Ex of xx) Qx.includes(Ex) && wx.push(hx(vx.y[Kx].translationKey, vx.y[Kx].params))
      }
      wx.length > 0 && (nx = hx("controls:sharedBindingsWarning") + " ", nx += wx.join(", "));
      const Fx = () => {
          jx(!1), ax(null), Gx("controls:clickToEnterNewBinding"), Ax(null)
        },
        Xx = () => "BindingInput_" + Ex;
      return (0, Rx.jsxs)(cx.b, {
        level: 3,
        surface: "panel",
        className: fx()("ControlRow", {
          WarningBorder: null !== nx
        }),
        children: [(0, Rx.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, Rx.jsxs)("div", {
            className: "ControlName",
            children: [hx(vx.y[Ex].translationKey, vx.y[Ex].params), px && Px && (0, Rx.jsx)(Sx.e, {
              glyph: Px,
              className: "ControlPadGlyph"
            })]
          }), (0, Rx.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, Rx.jsxs)("div", {
              className: "ControlBindingsList",
              children: [Qx.map((xx => (0, Rx.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, Rx.jsx)("div", {
                  children: (0, vx.l)(xx)
                }), (0, Rx.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const Kx = (0, vx.A)(Ex, xx);
                    Kx.isError() ? Ax(Kx.asError().message) : Ax(null), Hx()
                  },
                  children: "\xd7"
                })]
              }, xx))), !Zx && (0, Rx.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                onClick: () => {
                  jx(!0), Ax(null)
                },
                children: (0, Rx.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), Zx && (0, Rx.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, Rx.jsxs)("div", {
                className: "InputContainer",
                children: [(0, Rx.jsx)("div", {
                  className: "InputOverlay",
                  children: ux ? (0, vx.l)(ux) : (0, Rx.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: hx(Yx)
                  })
                }), (0, Rx.jsx)("input", {
                  ref: bx,
                  id: Xx(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: xx => {
                    if ("Escape" === xx.code) return Fx(), xx.preventDefault(), void xx.stopPropagation();
                    const Ex = xx.code;
                    Bx.e.includes(Ex) ? (Ax(null), ax(Ex)) : (Ax("controls:keyIsReserved"), ax(null)), xx.preventDefault(), xx.stopPropagation()
                  },
                  onMouseDown: xx => {
                    const Ex = "Mouse" + (xx.button + 1);
                    document.activeElement && document.activeElement.id === Xx() ? Bx.e.includes(Ex) ? (Ax(null), ax(Ex)) : (Ax("controls:keyIsReserved"), ax(null)) : Gx("controls:enterNewBinding"), xx.stopPropagation()
                  },
                  onBlur: () => {
                    Gx("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, Rx.jsx)(Tx.f, {
                onPointerDown: xx => {
                  xx.preventDefault()
                },
                onClick: () => {
                  (0, vx.e)(Ex, ux), Hx(), Fx()
                },
                className: "ControlBindingAddButton",
                disabled: null === ux,
                children: hx("general:add")
              }), (0, Rx.jsx)("div", {
                className: "ControlBindingAddCancel",
                onClick: () => {
                  Fx()
                },
                children: "\xd7"
              })]
            }), tx && (0, Rx.jsx)("div", {
              className: "ControlBindingError",
              children: hx(tx)
            })]
          })]
        }), nx && (0, Rx.jsx)("div", {
          className: "ControlRowWarning",
          children: nx
        })]
      })
    }
  },
  11612: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Bx
    });
    var Kx = Hx(76),
      rx = Hx(1700),
      vx = Hx(1482);
    const Bx = (0, Kx.forwardRef)((function(xx, Ex) {
      let {
        icon: Hx,
        title: Kx,
        sub: Bx,
        expanded: ox,
        onClick: fx
      } = xx;
      return (0, vx.jsxs)("button", {
        ref: Ex,
        type: "button",
        className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
        "aria-expanded": ox,
        onClick: fx,
        children: [(0, vx.jsx)(rx.c, {
          name: Hx,
          className: "FeaturedSettingsEntryIcon"
        }), (0, vx.jsxs)("span", {
          className: "FeaturedSettingsEntryText",
          children: [(0, vx.jsx)("span", {
            className: "FeaturedSettingsEntryTitle",
            children: Kx
          }), (0, vx.jsx)("span", {
            className: "FeaturedSettingsEntrySub",
            children: Bx
          })]
        }), (0, vx.jsx)("span", {
          className: "FeaturedSettingsEntryChevron",
          children: "\u25be"
        })]
      })
    }))
  },
  11670: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Bx
    });
    var Kx = Hx(1311),
      rx = Hx.n(Kx),
      vx = Hx(1482);

    function Bx(xx) {
      let {
        label: Ex,
        value: Hx,
        swatches: Kx,
        customLabel: Bx,
        onChange: ox
      } = xx;
      const fx = !Kx.some((xx => xx.colour === Hx));
      return (0, vx.jsxs)("div", {
        className: "SettingBox SettingsColourRow",
        children: [(0, vx.jsx)("div", {
          className: "SliderText",
          children: Ex
        }), (0, vx.jsxs)("div", {
          className: "SettingsSwatches",
          role: "radiogroup",
          "aria-label": Ex,
          children: [Kx.map((xx => (0, vx.jsx)("button", {
            type: "button",
            role: "radio",
            "aria-checked": xx.colour === Hx,
            "aria-label": xx.label,
            "data-pad-focusable": !0,
            className: rx()("SettingsSwatch", {
              Selected: xx.colour === Hx
            }),
            style: {
              background: xx.colour
            },
            onClick: () => {
              ox(xx.colour)
            }
          }, xx.colour))), (0, vx.jsx)("label", {
            className: rx()("SettingsSwatch SettingsSwatchCustom", {
              Selected: fx
            }),
            style: fx ? {
              background: Hx
            } : void 0,
            title: Bx,
            "data-pad-focusable": !0,
            children: (0, vx.jsx)("input", {
              type: "color",
              "aria-label": Bx,
              value: Hx,
              onChange: xx => {
                ox(xx.target.value)
              }
            })
          })]
        })]
      })
    }
  },
  9104: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Zx,
      h: () => ux,
      i: () => jx,
      k: () => Gx
    });
    var Kx = Hx(76),
      rx = Hx(9112),
      vx = Hx(6256),
      Bx = Hx(1670),
      ox = Hx(4667),
      fx = Hx(1311),
      cx = Hx.n(fx),
      Tx = Hx(1662),
      px = Hx(2185),
      hx = Hx(9095),
      Px = Hx(1482);

    function Zx(xx) {
      let {
        label: Ex,
        onClick: Hx,
        checked: Kx,
        circleInfoText: rx,
        className: ox,
        disabled: fx,
        note: Tx
      } = xx;
      return (0, Px.jsxs)("div", {
        "aria-disabled": fx || void 0,
        "data-pad-focusable": !0,
        className: cx()("SettingBox CheckboxContainer", {
          [ox]: ox,
          SettingBoxDisabled: fx
        }),
        onClick: () => {
          fx || Hx(!Kx)
        },
        children: [(0, Px.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, Px.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, Px.jsx)(vx.d, {
              className: "SettingsCheckbox",
              checked: Kx,
              disabled: fx,
              onChange: () => {}
            })
          }), (0, Px.jsxs)("div", {
            className: "CheckboxText",
            children: [Ex, rx && (0, Px.jsx)("span", {
              onClick: xx => xx.stopPropagation(),
              children: (0, Px.jsx)(Bx.d, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: rx
              })
            })]
          })]
        }), Tx && (0, Px.jsx)("div", {
          className: "SettingNote",
          children: Tx
        })]
      })
    }

    function jx(xx) {
      let {
        name: Ex,
        onChange: Hx,
        min: rx,
        max: vx,
        step: ox,
        initValue: fx,
        circleInfoText: Tx,
        format: px,
        formatLabel: hx = px,
        className: Zx,
        padStep: jx,
        disabled: Yx = !1,
        selectableMax: Sx,
        cappedNote: Gx,
        cappedNoteOnPush: ux = !1,
        note: ax,
        onChangeComplete: Rx,
        labelAction: tx
      } = xx;
      const [Ax, bx] = (0, Kx.useState)(fx), Qx = (0, Kx.useRef)(fx), [nx, wx] = (0, Kx.useState)(!1);
      (0, Kx.useEffect)((() => {
        fx !== Qx.current && wx(!1), Qx.current = fx, bx(fx)
      }), [fx]), (0, Kx.useEffect)((() => {
        wx(!1)
      }), [Sx]);
      const Dx = void 0 !== Sx && Sx < vx,
        Fx = Dx ? {
          "--slider-selectable": (Sx - rx) / (vx - rx)
        } : void 0,
        Xx = Dx && Gx && (!ux || nx) ? Gx : ax,
        qx = (0, Px.jsxs)("div", {
          className: "SliderText",
          children: [`${Ex}: ${hx?hx(Ax):Ax}`, Tx && (0, Px.jsx)(Bx.d, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Tx
          })]
        });
      return (0, Px.jsxs)("div", {
        className: cx()("SettingBox SettingsSliderDiv", {
          [Zx]: Zx,
          SettingBoxDisabled: Yx,
          SliderCapped: Dx
        }),
        style: Fx,
        children: [void 0 === tx && qx, void 0 !== tx && (0, Px.jsxs)("div", {
          className: "SliderHeader",
          children: [qx, tx]
        }), (0, Px.jsx)("div", {
          className: "SliderDiv",
          children: (0, Px.jsx)(dx, {
            value: Ax,
            min: rx,
            max: vx,
            step: ox,
            onChange: xx => {
              if (Dx && xx > Sx && wx(!0), Dx && xx >= Sx && Ax === Sx) return;
              const Ex = Dx ? Math.min(xx, Sx) : xx;
              Dx && Ex < Sx && wx(!1), Qx.current = Ex, bx(Ex), Hx(Ex)
            },
            onChangeComplete: Rx && (() => {
              Rx(Qx.current)
            }),
            format: px,
            padStep: jx,
            disabled: Yx
          })
        }), Xx && (0, Px.jsx)("div", {
          className: "SettingNote",
          children: Xx
        })]
      })
    }
    const Yx = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function Sx(xx) {
      var Ex;
      return (null !== (Ex = String(xx).split(".")[1]) && void 0 !== Ex ? Ex : "").length
    }

    function dx(xx) {
      let {
        value: Ex,
        min: Hx,
        max: vx,
        step: Bx,
        onChange: ox,
        orientation: fx,
        reverse: cx,
        setIsChanging: Tx,
        tooltip: px,
        labels: Zx,
        handleLabel: jx,
        format: dx,
        onChangeStart: Gx,
        onChangeComplete: ux,
        padStep: ax,
        disabled: Rx = !1
      } = xx;
      const tx = (0, Kx.useRef)(null),
        Ax = (0, Kx.useRef)(null);
      (0, Kx.useLayoutEffect)((() => {
        var xx, Ex, Hx;
        const Kx = null !== (xx = null === (Ex = tx.current) || void 0 === Ex ? void 0 : Ex.querySelector(".rangeslider")) && void 0 !== xx ? xx : null;
        null === Kx || void 0 === Kx || Kx.setAttribute("data-pad-slider", ""), null === Kx || void 0 === Kx || Kx.setAttribute("data-pad-focusable", ""), null === Kx || void 0 === Kx || null === (Hx = Kx.querySelector(".rangeslider__handle")) || void 0 === Hx || Hx.setAttribute("data-pad-slider-handle", ""), Ax.current = Kx
      }), []), (0, Kx.useLayoutEffect)((() => {
        var xx, Ex;
        Rx ? null === (xx = Ax.current) || void 0 === xx || xx.setAttribute("aria-disabled", "true") : null === (Ex = Ax.current) || void 0 === Ex || Ex.removeAttribute("aria-disabled")
      }), [Rx]);
      const bx = Math.max(Sx(Bx), Sx(Hx)),
        Qx = xx => {
          if (xx >= vx) return vx;
          if (xx <= Hx) return Hx;
          const Ex = Number((Math.round((xx - Hx) / Bx) * Bx + Hx).toFixed(bx));
          return Math.min(vx, Math.max(Hx, Ex))
        },
        nx = (0, Kx.useRef)(ux);
      nx.current = ux, (0, Kx.useEffect)((() => {
        const xx = tx.current;
        if (!xx) return;
        const Ex = xx => {
          var Ex;
          Yx.has(xx.key) && (null === (Ex = nx.current) || void 0 === Ex || Ex.call(nx))
        };
        return xx.addEventListener("keyup", Ex), () => {
          xx.removeEventListener("keyup", Ex)
        }
      }), []);
      const wx = (0, Kx.useRef)(null),
        Dx = (0, Kx.useRef)((() => {}));
      Dx.current = () => {
        null === Tx || void 0 === Tx || Tx(!1), null === ux || void 0 === ux || ux()
      }, (0, Kx.useLayoutEffect)((() => {
        const xx = wx.current,
          Ex = tx.current;
        let Hx = !1;
        const Kx = () => {
            xx.state.active && xx.handleEnd()
          },
          rx = xx => {
            Hx = Array.from(xx.touches).some((xx => xx.target instanceof Node && Ex.contains(xx.target))), "touchcancel" !== xx.type || Hx || Kx()
          },
          vx = () => {
            Hx || document.hasFocus() || Kx()
          },
          Bx = xx => {
            Hx || xx.buttons !== 1 << [0, 2, 1][xx.button] || Kx()
          };
        return Ex.addEventListener("touchstart", rx, !0), Ex.addEventListener("touchend", rx, !0), Ex.addEventListener("touchcancel", rx, !0), window.addEventListener("blur", vx), document.addEventListener("mousedown", Bx, !0), () => {
          Ex.removeEventListener("touchstart", rx, !0), Ex.removeEventListener("touchend", rx, !0), Ex.removeEventListener("touchcancel", rx, !0), window.removeEventListener("blur", vx), document.removeEventListener("mousedown", Bx, !0), document.removeEventListener("mousemove", xx.handleDrag), document.removeEventListener("mouseup", xx.handleEnd), xx.state.active && Dx.current()
        }
      }), []);
      const Fx = (0, Kx.useRef)(!1);
      return (0, hx.f)(Ax, {
        adjust: xx => {
          if (Rx) return;
          const Kx = null !== ax && void 0 !== ax ? ax : Math.max(Bx, Math.round((vx - Hx) / 20 / Bx) * Bx),
            rx = Qx(Ex + xx * Kx * (cx ? -1 : 1));
          rx !== Ex && (null === Gx || void 0 === Gx || Gx(), ox(rx), null === ux || void 0 === ux || ux())
        },
        setFraction: xx => {
          if (Rx) return;
          const Kx = Qx(Hx + (cx ? 1 - xx : xx) * (vx - Hx));
          Kx !== Ex && (Fx.current || (Fx.current = !0, null === Gx || void 0 === Gx || Gx()), ox(Kx))
        },
        endDrag: () => {
          Fx.current && (Fx.current = !1, null === ux || void 0 === ux || ux())
        }
      }), (0, Px.jsx)("div", {
        ref: tx,
        style: {
          display: "contents"
        },
        children: (0, Px.jsx)(rx.e, {
          ref: wx,
          value: Ex,
          min: Hx,
          max: vx,
          step: Bx,
          onChange: (xx, Ex) => {
            if ("keydown" !== Ex.type) {
              if ("mousemove" === Ex.type && 0 === Ex.buttons) return void wx.current.handleEnd();
              if (wx.current.state.limit <= 0) return
            }
            ox(Qx(xx))
          },
          orientation: fx,
          reverse: cx,
          tooltip: px,
          labels: Zx,
          handleLabel: jx,
          format: dx,
          onChangeStart: () => {
            null === Gx || void 0 === Gx || Gx(), null === Tx || void 0 === Tx || Tx(!0)
          },
          onChangeComplete: () => {
            Dx.current()
          }
        })
      })
    }
    async function Gx() {
      const xx = Tx.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await xx.getResult() && (0, px.reloadBloxd)()
    }

    function ux(xx) {
      let {
        label: Ex,
        options: Hx,
        value: Kx,
        onChange: rx,
        circleInfoText: vx
      } = xx;
      return (0, Px.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, Px.jsxs)("div", {
          className: "SliderText",
          children: [Ex, vx && (0, Px.jsx)(Bx.d, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: vx
          })]
        }), (0, Px.jsx)(ox.d, {
          ariaLabel: Ex,
          options: Hx,
          value: Kx,
          onChange: rx
        })]
      })
    }
  },
  11333: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Sx,
      g: () => Yx,
      k: () => Tx,
      n: () => dx,
      p: () => Gx,
      r: () => hx
    });
    var Kx = Hx(2090),
      rx = Hx(2192);
    const vx = xx => xx >= 56320 && xx <= 57343,
      Bx = xx => xx >= 55296 && xx <= 56319,
      ox = (xx, Ex) => Ex >= 2 && vx(xx.charCodeAt(Ex - 1)) && Bx(xx.charCodeAt(Ex - 2)) ? Ex - 2 : Math.max(0, Ex - 1),
      fx = (xx, Ex) => {
        let Hx;
        var Kx, rx;
        return Hx = xx.start !== xx.end ? Ex < 0 ? xx.start : xx.end : Ex < 0 ? ox(xx.value, xx.start) : (Kx = xx.value, (rx = xx.start) + 1 < Kx.length && Bx(Kx.charCodeAt(rx)) && vx(Kx.charCodeAt(rx + 1)) ? rx + 2 : Math.min(Kx.length, rx + 1)), {
          value: xx.value,
          start: Hx,
          end: Hx
        }
      },
      cx = ["text", "search", "url", "email", "tel", "password", "number"],
      Tx = xx => !(!(0, rx.d)(xx) || xx.isContentEditable || xx.hasAttribute("data-pad-no-osk")) && (xx instanceof HTMLTextAreaElement || xx instanceof HTMLInputElement && cx.includes(xx.type)),
      px = xx => null !== xx.selectionStart,
      hx = xx => {
        var Ex, Hx;
        const {
          value: Kx
        } = xx;
        return {
          value: Kx,
          start: null !== (Ex = xx.selectionStart) && void 0 !== Ex ? Ex : Kx.length,
          end: null !== (Hx = xx.selectionEnd) && void 0 !== Hx ? Hx : Kx.length
        }
      },
      Px = (xx, Ex, Hx) => {
        if (xx.readOnly) return;
        const rx = xx instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(rx, "value").set.call(xx, Ex.value), px(xx) && xx.setSelectionRange(Ex.start, Ex.end), (0, Kx.e)(xx, new InputEvent("input", {
          bubbles: !0,
          inputType: Hx
        }))
      };
    let Zx = !1;
    const jx = (xx, Ex) => !!document.execCommand(xx, !1, Ex) || (Zx || (Zx = !0, console.warn(`execCommand("${xx}") failed; the on-screen keyboard is setting the value directly`)), !1),
      Yx = (xx, Ex) => {
        jx("insertText", Ex) || Px(xx, function(xx, Ex) {
          let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
          const Kx = xx.value.slice(0, xx.start),
            rx = xx.value.slice(xx.end);
          let vx = Hx < 0 ? Ex.length : Math.max(0, Hx - Kx.length - rx.length);
          vx > 0 && vx < Ex.length && Bx(Ex.charCodeAt(vx - 1)) && vx--;
          const ox = Ex.slice(0, vx),
            fx = Kx.length + ox.length;
          return {
            value: Kx + ox + rx,
            start: fx,
            end: fx
          }
        }(hx(xx), Ex, xx.maxLength), "insertText")
      },
      Sx = xx => {
        jx("delete") || Px(xx, (xx => {
          const Ex = xx.start === xx.end ? ox(xx.value, xx.start) : xx.start;
          return {
            value: xx.value.slice(0, Ex) + xx.value.slice(xx.end),
            start: Ex,
            end: Ex
          }
        })(hx(xx)), "deleteContentBackward")
      },
      dx = (xx, Ex) => {
        if (!px(xx)) return;
        const Hx = fx(hx(xx), Ex);
        xx.setSelectionRange(Hx.start, Hx.end)
      },
      Gx = xx => {
        px(xx) && 0 === xx.selectionStart && 0 === xx.selectionEnd && xx.setSelectionRange(xx.value.length, xx.value.length)
      }
  },
  11570: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => fx
    });
    var Kx = Hx(25),
      rx = Hx(2782),
      vx = Hx(1662),
      Bx = Hx(1722),
      ox = Hx(6146);
    const fx = async () => {
      if ((0, Bx.k)()) {
        if (!0 !== await vx.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            destructive: !0
          }).getResult() || "inGame" !== Kx.d.get("gameState")) return
      }
      const xx = await (0, ox.e)();
      "stay" !== xx && "inGame" === Kx.d.get("gameState") && ("save" === xx && (0, ox.j)(), (0, rx.f)())
    }
  },
  11573: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => fx,
      f: () => vx,
      i: () => Bx,
      m: () => rx,
      q: () => ox
    });
    var Kx = Hx(2467);
    const rx = "controllerPadShopOpen",
      vx = xx => Kx.o.includes(xx),
      Bx = xx => Object.values(xx).some((xx => !1 !== xx.canBuy && !xx.isRewardedAd)),
      ox = (xx, Ex, Hx) => {
        var Kx, rx, Bx, ox;
        const fx = xx.filter((xx => !vx(xx))),
          cx = null !== Ex && xx.includes(Ex) ? Ex : null;
        return null !== cx && !vx(cx) && Hx(cx) ? cx : null !== (Kx = null !== (rx = null !== (Bx = null !== (ox = fx.find(Hx)) && void 0 !== ox ? ox : fx[0]) && void 0 !== Bx ? Bx : cx) && void 0 !== rx ? rx : xx[0]) && void 0 !== Kx ? Kx : null
      },
      fx = xx => xx.userInput || xx.isRewardedAd || "boolean" === typeof xx.isSelected ? null : JSON.stringify([xx.image, xx.cost, xx.currency, xx.amount, xx.customTitle, xx.buyButtonText, xx.description, xx.canBuy])
  },
  11589: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => cx,
      h: () => Tx
    });
    var Kx = Hx(76),
      rx = Hx(1766),
      vx = Hx(2433),
      Bx = Hx(1729),
      ox = Hx(1750),
      fx = Hx(1482);
    const cx = () => {
        const xx = (0, Bx.q)();
        if ((0, Kx.useEffect)((() => {
            (0, Bx.l)()
          }), []), !xx) return null;
        const {
          ControllerCategory: Ex
        } = xx;
        return (0, fx.jsx)(ox.c, {
          children: (0, fx.jsx)(Ex, {})
        })
      },
      Tx = () => {
        var xx;
        const Ex = (0, Bx.q)(),
          [, Hx] = (0, Kx.useReducer)((xx => xx + 1), 0);
        return (0, rx.g)(vx.d, Hx), null !== (xx = null === Ex || void 0 === Ex ? void 0 : Ex.hasActivePad()) && void 0 !== xx && xx
      }
  },
  11321: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      A: () => cx,
      E: () => Qx,
      F: () => Rx,
      H: () => tx,
      J: () => Yx,
      M: () => fx,
      P: () => Tx,
      b: () => Sx,
      d: () => bx,
      f: () => ax,
      j: () => ux,
      l: () => Zx,
      o: () => jx,
      q: () => hx,
      s: () => Px,
      w: () => Ax
    });
    var Kx = Hx(30),
      rx = Hx(2090),
      vx = Hx(11324),
      Bx = Hx(11333),
      ox = Hx(2922);
    const fx = xx => (0, Bx.k)(xx),
      cx = xx => {
        const Ex = xx.getBoundingClientRect();
        return {
          x: Ex.left + Ex.width / 2,
          y: Ex.top + Ex.height / 2
        }
      },
      Tx = (xx, Ex, Hx) => ({
        bubbles: !0,
        cancelable: !0,
        composed: !0,
        view: window,
        clientX: xx.x,
        clientY: xx.y,
        screenX: xx.x,
        screenY: xx.y,
        button: Ex,
        buttons: Hx,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: !0
      }),
      px = (xx, Ex) => {
        (0, rx.e)(xx, Ex)
      },
      hx = function(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const Kx = 0 === Hx ? 1 : 2;
        px(xx, new PointerEvent("pointerdown", Tx(Ex, Hx, Kx))), px(xx, new MouseEvent("mousedown", Tx(Ex, Hx, Kx)))
      },
      Px = function(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        px(xx, new PointerEvent("pointerup", Tx(Ex, Hx, 0))), px(xx, new MouseEvent("mouseup", Tx(Ex, Hx, 0)))
      },
      Zx = function(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        hx(xx, Ex, Hx), Px(xx, Ex, Hx), px(xx, 0 === Hx ? new MouseEvent("click", Tx(Ex, 0, 0)) : new MouseEvent("contextmenu", Tx(Ex, 2, 0)))
      },
      jx = function(xx, Ex, Hx) {
        let {
          leaveBelow: Kx = null,
          enterBelow: rx = null
        } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        if (xx !== Ex) {
          if (null !== xx && void 0 !== xx && xx.isConnected) {
            const rx = {
              ...Tx(Hx, 0, 0),
              relatedTarget: Ex
            };
            px(xx, new PointerEvent("pointerout", rx)), px(xx, new MouseEvent("mouseout", rx));
            const vx = xx => !!Ex && xx.contains(Ex) || !!Kx && xx.contains(Kx);
            for (let Ex = xx; Ex && !vx(Ex); Ex = Ex.parentElement) px(Ex, new PointerEvent("pointerleave", {
              ...rx,
              bubbles: !1
            })), px(Ex, new MouseEvent("mouseleave", {
              ...rx,
              bubbles: !1
            }))
          }
          if (Ex) {
            const Kx = {
              ...Tx(Hx, 0, 0),
              relatedTarget: xx
            };
            px(Ex, new PointerEvent("pointerover", Kx)), px(Ex, new MouseEvent("mouseover", Kx));
            const vx = [],
              Bx = Ex => !(null === xx || void 0 === xx || !xx.isConnected) && Ex.contains(xx) || !!rx && Ex.contains(rx);
            for (let xx = Ex; xx && !Bx(xx); xx = xx.parentElement) vx.push(xx);
            for (const xx of vx.reverse()) px(xx, new PointerEvent("pointerenter", {
              ...Kx,
              bubbles: !1
            })), px(xx, new MouseEvent("mouseenter", {
              ...Kx,
              bubbles: !1
            }));
            px(Ex, new PointerEvent("pointermove", Tx(Hx, 0, 0))), px(Ex, new MouseEvent("mousemove", Tx(Hx, 0, 0)))
          }
        } else Ex && (px(Ex, new PointerEvent("pointermove", Tx(Hx, 0, 0))), px(Ex, new MouseEvent("mousemove", Tx(Hx, 0, 0))))
      },
      Yx = xx => {
        Kx.l.ap(vx.h, xx)
      },
      Sx = xx => {
        if (fx(xx)) return void Yx(xx);
        const Ex = xx.hasAttribute("data-pad-focusable") ? xx.querySelector("a[href]") : null,
          Hx = null !== Ex && void 0 !== Ex ? Ex : xx;
        Zx(Hx, cx(Hx))
      },
      dx = ".Dropdown-root.is-open",
      Gx = xx => {
        const Ex = xx.querySelector(".Dropdown-control");
        return Sx(Ex), Ex
      },
      ux = xx => {
        var Ex;
        const Hx = null !== (Ex = xx.closest(dx)) && void 0 !== Ex ? Ex : xx.querySelector(dx);
        return Hx ? Gx(Hx) : null
      },
      ax = xx => {
        for (const Ex of document.querySelectorAll(dx)) Ex.contains(xx) || Gx(Ex)
      },
      Rx = xx => null !== xx.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
      tx = xx => {
        const Ex = xx ? document.elementFromPoint(xx.x, xx.y) : null;
        return !(null === Ex || void 0 === Ex || !Ex.closest("[data-pad-repeat]"))
      },
      Ax = xx => {
        var Ex;
        return null !== (Ex = [...xx.querySelectorAll("[data-pad-back]")].find(ox.r)) && void 0 !== Ex ? Ex : null
      },
      bx = xx => {
        const Ex = Ax(xx);
        return !!Ex && (Sx(Ex), !0)
      },
      Qx = xx => {
        var Ex, Hx, Kx, rx;
        return null !== (Ex = null !== (Hx = null !== (Kx = xx.getAttribute("data-pad-key")) && void 0 !== Kx ? Kx : xx.getAttribute("href")) && void 0 !== Hx ? Hx : null === (rx = xx.querySelector("a[href]")) || void 0 === rx ? void 0 : rx.getAttribute("href")) && void 0 !== Ex ? Ex : null
      }
  },
  9095: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => vx,
      f: () => Bx
    });
    var Kx = Hx(76);
    const rx = new WeakMap,
      vx = xx => {
        var Ex;
        const Hx = xx.closest("[data-pad-slider]");
        return Hx && null !== (Ex = rx.get(Hx)) && void 0 !== Ex ? Ex : null
      },
      Bx = (xx, Ex) => {
        const Hx = (0, Kx.useRef)(Ex);
        Hx.current = Ex, (0, Kx.useEffect)((() => {
          if (xx.current) return ((xx, Ex) => (rx.set(xx, Ex), () => {
            rx.get(xx) === Ex && rx.delete(xx)
          }))(xx.current, {
            adjust: xx => {
              Hx.current.adjust(xx)
            },
            setFraction: xx => {
              Hx.current.setFraction(xx)
            },
            endDrag: () => {
              Hx.current.endDrag()
            }
          })
        }), [xx])
      }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);