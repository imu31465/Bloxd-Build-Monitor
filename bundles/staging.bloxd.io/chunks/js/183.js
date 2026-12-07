export const id = 183;
export const ids = [183];
export const modules = {
  11218: (xx, px, gx) => {
    gx.d(px, {
      c: () => Fx
    });
    var Zx = gx(24),
      Px = gx(1429),
      Ux = gx(7045),
      bx = gx(1526);

    function Fx(xx) {
      let {
        note: px
      } = xx;
      const {
        t: gx
      } = (0, Px.D)(), {
        clientEscMenuOptions: Fx
      } = (0, Zx.p)(["clientEscMenuOptions"]);
      return (0, bx.jsx)(Ux.b, {
        label: gx("touchSettings:actionButtons"),
        checked: Fx.touchActionButtons,
        onClick: xx => {
          Zx.e.setClientEscMenuOptions({
            touchActionButtons: xx
          })
        },
        circleInfoText: gx("touchSettings:actionButtonsInfo"),
        note: px
      })
    }
  },
  11206: (xx, px, gx) => {
    gx.d(px, {
      e: () => Gg,
      g: () => Mg
    });
    var Zx = gx(1429),
      Px = gx(74),
      Ux = gx(2378),
      bx = gx(2386),
      Fx = gx(1352),
      fx = gx.n(Fx),
      zx = gx(1770),
      kx = gx(24),
      sx = gx(110),
      ax = gx(806),
      wx = gx(7045),
      Nx = gx(3876),
      lx = gx(967),
      Ix = gx(2388),
      cx = gx(2395),
      vx = gx(11210),
      dx = gx(11218),
      Yx = gx(475),
      qx = gx(1526);
    const hx = {
      floating: "settingsMenu:joystickFloating",
      fixed_shown: "settingsMenu:joystickFixed",
      fixed_hidden: "settingsMenu:joystickHidden"
    };
    var nx = gx(1812),
      ox = gx(11221),
      Lx = gx(3929),
      Tx = gx(3993);
    var Cx = gx(11229);
    var Hx = gx(1648),
      Bx = gx(11234),
      ex = gx(1727),
      Xx = gx(1693),
      yx = gx(11240);

    function Dx(xx) {
      let {
        className: px,
        keepPlace: gx
      } = xx;
      return gx ? (0, qx.jsx)("div", {
        className: fx()(px, "Placeholder")
      }) : null
    }

    function Jx(xx) {
      let {
        id: px,
        elements: gx,
        actionButtons: Px,
        keyNames: Ux,
        className: bx,
        keepPlace: Fx,
        onHidden: fx
      } = xx;
      const {
        t: kx
      } = (0, Zx.D)();
      if (!yx.i[px].hide) return (0, qx.jsx)(Dx, {
        className: bx,
        keepPlace: Fx
      });
      const sx = (0, Lx.t)(gx, px);
      return (0, qx.jsx)(zx.S, {
        className: bx,
        ariaLabel: kx(sx ? "hudLayout:showElement" : "hudLayout:hideElement", {
          name: (0, yx.A)(px, Px, kx, Ux)
        }),
        pressed: !sx,
        onClick: () => {
          fx(px, !sx)
        },
        children: (0, qx.jsx)(Xx.b, {
          name: sx ? "eye-slash" : "eye"
        })
      })
    }

    function Qx(xx) {
      let {
        id: px,
        elements: gx,
        actionButtons: Px,
        keyNames: Ux,
        className: bx,
        keepPlace: Fx,
        onlyWhenMoved: fx,
        locked: kx,
        onReset: sx
      } = xx;
      const {
        t: ax
      } = (0, Zx.D)(), wx = yx.i[px], Nx = (0, Lx.M)(gx[px]);
      return !wx.move && !wx.scale || fx && Nx ? (0, qx.jsx)(Dx, {
        className: bx,
        keepPlace: Fx
      }) : (0, qx.jsx)(zx.S, {
        className: bx,
        disabled: Nx || kx,
        ariaLabel: ax("hudLayout:resetElement", {
          name: (0, yx.A)(px, Px, ax, Ux)
        }),
        analyticsClick: {
          id: "hud_layout.reset_element",
          value: px
        },
        onClick: xx => {
          fx && Ox(xx.currentTarget), sx(px)
        },
        children: (0, qx.jsx)(Xx.b, {
          name: "rotate-left"
        })
      })
    }

    function Kx(xx) {
      let {
        id: px,
        actionButtons: gx,
        keyNames: Px,
        className: Ux,
        keepPlace: bx,
        locked: Fx,
        lockable: fx,
        onLocked: kx
      } = xx;
      const {
        t: sx
      } = (0, Zx.D)();
      return fx || Fx ? (0, qx.jsx)(zx.S, {
        className: Ux,
        ariaLabel: sx(Fx ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
          name: (0, yx.A)(px, gx, sx, Px)
        }),
        pressed: Fx,
        active: Fx,
        analyticsClick: {
          id: "hud_layout.edit",
          value: `${Fx?"unlock":"lock"}:${px}`
        },
        onClick: () => {
          kx(px, !Fx)
        },
        children: (0, qx.jsx)(Xx.b, {
          name: Fx ? "lock" : "lock-open"
        })
      }) : (0, qx.jsx)(Dx, {
        className: Ux,
        keepPlace: bx
      })
    }

    function Wx(xx) {
      let {
        className: px,
        open: gx,
        name: Px,
        onToggle: Ux
      } = xx;
      const {
        t: bx
      } = (0, Zx.D)();
      return (0, qx.jsx)(zx.S, {
        className: px,
        ariaLabel: bx(gx ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
          name: Px
        }),
        pressed: gx,
        analyticsClick: {
          id: "hud_layout.children",
          value: gx ? "close" : "open"
        },
        onClick: () => {
          Ux(!gx)
        },
        children: (0, qx.jsx)(Xx.b, {
          name: gx ? "angle-up" : "angle-down"
        })
      })
    }

    function tx(xx, px) {
      var gx;
      xx.contains(document.activeElement) && px.focus({
        preventScroll: !0
      }), null === (gx = (0, ex.f)()) || void 0 === gx || gx.handOverPadFocus(xx, px)
    }

    function Ox(xx) {
      const px = xx.closest("[data-hud-row]"),
        gx = null === px || void 0 === px ? void 0 : px.querySelector(".HudElementRowName");
      return !(!px || !gx) && (tx(px, gx), !0)
    }
    const Vx = "button:not(:disabled), [role=button]:not([aria-disabled='true'])";

    function Mx(xx, px) {
      return "joystick" === xx && !px
    }

    function Gx() {
      const {
        t: xx
      } = (0, Zx.D)();
      return (0, qx.jsx)(zx.S, {
        className: "HudFixJoystickButton",
        analyticsClick: {
          id: "hud_layout.fix_joystick"
        },
        onClick: xx => {
          const px = xx.currentTarget;
          if (!Ox(px)) {
            const xx = function(xx) {
              var px, gx;
              const Zx = [xx.previousElementSibling, xx.nextElementSibling].find((xx => xx instanceof HTMLElement && xx.matches(Vx)));
              return null !== (px = null !== Zx && void 0 !== Zx ? Zx : null === (gx = xx.closest(".HudLayoutSidePanel, .HudFullScreenToolbar")) || void 0 === gx ? void 0 : gx.querySelector(`:is(${Vx}):not(.HudFixJoystickButton)`)) && void 0 !== px ? px : null
            }(px);
            xx && tx(px, xx)
          }
          kx.e.setClientEscMenuOptions({
            joystickMode: "fixed_shown"
          })
        },
        children: xx("hudLayout:fixJoystick")
      })
    }
    var Sx = gx(92),
      ux = gx(1511),
      ix = gx(4462),
      rx = gx(4833),
      mx = gx(11245),
      Ex = gx(11248),
      jx = gx(3985),
      Rx = gx(3995),
      Ax = gx(5206),
      xp = gx(488),
      pp = gx(11252);
    const gp = xx => ({
      [yx.f]: xx
    });

    function Zp(xx) {
      let {
        id: px,
        slot: gx,
        icon: Zx,
        label: Ux,
        hidden: bx,
        className: Fx,
        face: zx
      } = xx;
      const kx = (0, Px.useRef)(null);
      return (0, Px.useLayoutEffect)((() => {
        zx && kx.current && (0, pp.l)(kx.current, zx)
      }), [zx]), (0, qx.jsxs)("div", {
        className: fx()("TouchKeyHit", `TouchSlot${gx}`, Fx, {
          HudPreviewGhost: bx.has(px)
        }),
        ...gp(px),
        children: [zx && (0, qx.jsx)("div", {
          ref: kx,
          className: fx()("TouchKey", {
            Labelled: zx.classList.contains("Labelled")
          })
        }), !zx && (0, qx.jsxs)("div", {
          className: fx()("TouchKey", {
            Labelled: void 0 !== Ux
          }),
          children: [Zx && (0, qx.jsx)(Xx.b, {
            name: Zx
          }), void 0 !== Ux && (0, qx.jsx)("span", {
            className: "TouchKeyLabel",
            children: Ux
          })]
        })]
      })
    }

    function Pp(xx) {
      let {
        item: px,
        selected: gx
      } = xx;
      const Zx = (0, Px.useRef)(null);
      return (0, Px.useLayoutEffect)((() => {
        Zx.current && (0, pp.l)(Zx.current, px)
      }), [px]), (0, qx.jsx)("div", {
        ref: Zx,
        className: fx()("InvenItem", {
          Selected: gx
        })
      })
    }
    const Up = {
        emotes: "face-smile",
        perspective: "video",
        scoreboard: "list",
        tasks: "bars",
        cosmetics: "shirt",
        invite: "user-plus",
        settings: "gear"
      },
      bp = xx => void 0 === xx ? {} : {
        style: {
          "--parked": xx
        }
      };

    function Fp(xx) {
      let {
        id: px,
        hidden: gx,
        parked: Zx,
        unslotted: Px = !1
      } = xx;
      return (0, qx.jsx)("div", {
        className: fx()("TopRightIcon", Rx.r[px], {
          HudPreviewGhost: gx.has(px),
          [jx.d]: void 0 !== Zx,
          [jx.f]: Px
        }),
        ...bp(Zx),
        children: (0, qx.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          ...gp(px),
          children: (0, qx.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, qx.jsx)(Xx.b, {
              name: Up[px]
            })
          })
        })
      })
    }

    function fp(xx) {
      let {
        portraitPhone: px,
        icons: gx,
        pinnedIcons: Zx,
        hidden: Ux,
        moved: bx,
        trayState: Fx
      } = xx;
      const zx = px ? (0, jx.J)(gx) : [],
        kx = gx.filter((xx => "settings" === xx)),
        sx = gx.filter((xx => "settings" !== xx && !zx.includes(xx))).reverse(),
        ax = zx.length > 0 && "gone" === Fx,
        wx = [...kx, ...ax ? ["tray"] : [], ...sx].filter((xx => "tray" === xx || Ux.has(xx) && !bx.has(xx))),
        Nx = xx => {
          const px = wx.indexOf(xx);
          return px < 0 ? void 0 : px
        },
        lx = (xx, px) => (0, qx.jsx)(Fp, {
          id: xx,
          hidden: Ux,
          parked: px ? Nx(xx) : void 0,
          unslotted: px && Ux.has(xx) && bx.has(xx)
        }, xx);
      return (0, qx.jsxs)("div", {
        className: fx()("TopRightIcons TouchInGame", {
          Column: px
        }),
        children: [kx.map((xx => lx(xx, !0))), zx.length > 0 && (0, qx.jsxs)("div", {
          className: fx()("TopRightIcon TopRightTrayToggle Open", {
            [jx.d]: ax
          }),
          ...bp(Nx("tray")),
          children: [(0, qx.jsx)("div", {
            className: fx()("UiItemIcon SmallTextBold", {
              HudPreviewGhost: "filled" !== Fx
            }),
            children: (0, qx.jsx)("div", {
              className: "ScaleOnHover",
              children: (0, qx.jsx)(Xx.b, {
                name: "ellipsis"
              })
            })
          }), (0, qx.jsx)("div", {
            className: "TopRightTray",
            children: zx.map((xx => lx(xx, !1)))
          })]
        }), sx.map((xx => (0, qx.jsxs)(Px.Fragment, {
          children: ["perspective" === xx && null !== Zx.rightOfCamera && (0, qx.jsx)(zp, {
            icon: Zx.rightOfCamera
          }), lx(xx, !0)]
        }, xx))), null !== Zx.leftEnd && (0, qx.jsx)(zp, {
          icon: Zx.leftEnd
        })]
      })
    }

    function zp(xx) {
      let {
        icon: px
      } = xx;
      return (0, qx.jsx)("div", {
        className: "TopRightIcon",
        children: (0, qx.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          children: (0, qx.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, qx.jsx)(Xx.b, {
              name: px
            })
          })
        })
      })
    }

    function kp(xx) {
      let {
        next: px,
        hidden: gx
      } = xx;
      return (0, qx.jsx)("div", {
        className: fx()("HotBarArrow", px ? "Next" : "Previous", {
          HudPreviewGhost: gx
        }),
        ...gp("arrows"),
        children: (0, qx.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          children: (0, qx.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, qx.jsx)(Xx.b, {
              name: px ? "caret-right" : "caret-left"
            })
          })
        })
      })
    }

    function sp() {
      return (0, qx.jsx)("div", {
        className: "SocialBarContainer",
        children: (0, qx.jsx)("div", {
          className: "SocialBarOuter",
          children: (0, qx.jsx)("div", {
            className: "SocialBar",
            children: (0, qx.jsx)("div", {
              className: "CondensedSocialBarInner",
              children: (0, qx.jsx)("div", {
                className: "CondensedSectionsContainer",
                children: (0, qx.jsxs)("div", {
                  className: "CondensedSections",
                  children: [(0, qx.jsxs)("div", {
                    className: "CondensedSection CondensedSectionFriendRequests",
                    children: [(0, qx.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, qx.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, qx.jsx)(Xx.b, {
                        name: "user-clock"
                      })
                    })]
                  }), (0, qx.jsx)("div", {
                    className: "SocialBarDividerContainer",
                    children: (0, qx.jsx)("div", {
                      className: "SocialBarDivider"
                    })
                  }), (0, qx.jsxs)("div", {
                    className: "CondensedSection CondensedSectionOnlineFriends",
                    children: [(0, qx.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, qx.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, qx.jsx)(Xx.b, {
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
    const ap = [{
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

    function wp(xx) {
      let {
        ghost: px
      } = xx;
      const {
        t: gx
      } = (0, Zx.D)();
      return (0, qx.jsx)("div", {
        className: fx()("EffectInfosWrapper", {
          HudPreviewGhost: px
        }),
        ...gp("effects"),
        children: ap.map((xx => {
          let {
            icon: px,
            labelKey: Zx,
            level: Px,
            leftMs: Ux
          } = xx;
          return (0, qx.jsxs)("div", {
            className: "EffectInfo",
            children: [(0, qx.jsx)("span", {
              className: "EffectInfoIcon HudPreviewEffectIcon",
              children: (0, qx.jsx)(Xx.b, {
                name: px
              })
            }), (0, qx.jsxs)("div", {
              className: fx()("EffectInfoRightSide", {
                Untimed: null === Ux
              }),
              children: [(0, qx.jsxs)("div", {
                className: "EffectInfoNameWrapper",
                children: [(0, qx.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: gx(Zx)
                }), Px > 1 && (0, qx.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: (0, xp.O)(Px)
                })]
              }), null !== Ux && (0, qx.jsx)("div", {
                className: "EffectInfoDuration SmallTextLight",
                children: (0, xp.cb)(Ux)
              })]
            })]
          }, Zx)
        }))
      })
    }
    const Np = {
        J: "JumpKey",
        C: "CrouchKey"
      },
      lp = {
        P: {
          icon: "crosshairs",
          labelKey: "touchKeys:scope"
        },
        X: {
          icon: "feather-pointed",
          labelKey: "touchKeys:fly"
        }
      },
      Ip = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      cp = {
        0: "swords",
        1: "hammer",
        2: "cube",
        3: "cubes",
        5: "cookie"
      };

    function vp(xx) {
      let {
        presence: px,
        portraitPhone: gx,
        hidden: Px,
        actionButtons: Ux,
        joystickFixed: bx,
        keysAbove: Fx,
        auraBar: zx,
        trayState: kx,
        moved: ax
      } = xx;
      const {
        t: wx
      } = (0, Zx.D)(), {
        faces: Nx,
        items: lx
      } = px, Ix = xx => ({
        HudPreviewGhost: (0, yx.N)(xx).some((xx => Px.has(xx)))
      });
      return (0, qx.jsxs)("div", {
        className: "InGameUi HudPreviewInGameUi",
        children: [(0, qx.jsx)("div", {
          className: "InGameHeaderContainer Touchscreen",
          children: (0, qx.jsxs)("div", {
            className: "InGameHeader",
            children: [(0, qx.jsx)("div", {
              className: "InGameHeaderLogo",
              children: "bloxd.io"
            }), (0, qx.jsx)("div", {
              className: "InGameHeaderSpacer"
            }), (0, qx.jsx)("div", {
              className: "InGameHeaderGameName",
              children: wx("hudLayout:previewGameName")
            })]
          })
        }), (0, qx.jsx)("div", {
          className: "TopLeftElements",
          children: (0, qx.jsx)("div", {
            className: "InGameHeaderAndChat",
            children: (0, qx.jsxs)("div", {
              className: "Chat",
              children: [(0, qx.jsx)("div", {
                className: "ChatMessages HideScrollbar",
                children: [wx("hudLayout:previewChatLine"), wx("hudLayout:previewChatJoined", {
                  name: "Arthur"
                }), wx("hudLayout:previewChatJoined", {
                  name: "Alex"
                })].map((xx => (0, qx.jsx)("div", {
                  className: "MessageWrapper",
                  children: (0, qx.jsx)("div", {
                    className: "TextFromServer",
                    children: (0, qx.jsx)("div", {
                      className: "IndividualText",
                      children: xx
                    })
                  })
                }, xx)))
              }), (0, qx.jsxs)("div", {
                className: "ChatIcons",
                children: [(0, qx.jsx)("button", {
                  type: "button",
                  tabIndex: -1,
                  className: fx()("ChatIconWrapper SmallTextLight", Ix("chat")),
                  ...gp("chat"),
                  children: (0, qx.jsx)(Xx.b, {
                    name: "comment-dots",
                    className: "ChatIcon"
                  })
                }), (0, qx.jsx)("div", {
                  className: "QuickChat",
                  children: (0, qx.jsx)("button", {
                    type: "button",
                    tabIndex: -1,
                    className: fx()("QuickChatIconWrapper SmallTextLight", Ix("quickChat")),
                    ...gp("quickChat"),
                    children: (0, qx.jsx)(Xx.b, {
                      name: "comment-smile",
                      className: "QuickChatIcon"
                    })
                  })
                })]
              })]
            })
          })
        }), (0, qx.jsx)("div", {
          className: "RightElements RightElementsTouchscreen",
          children: (0, qx.jsxs)("div", {
            className: "TopRightElements",
            children: [(0, qx.jsx)("div", {
              className: "TopRightElementsLeft",
              children: (0, qx.jsx)("div", {
                className: "TopRightIconsContainer",
                ...gp("menu"),
                children: (0, qx.jsx)(fp, {
                  portraitPhone: gx,
                  icons: px.rowIcons,
                  pinnedIcons: px.pinnedIcons,
                  hidden: Px,
                  trayState: kx,
                  moved: ax
                })
              })
            }), sx.featureFlags.useSocialFeatures && (0, qx.jsx)("div", {
              className: "TopRightElementsRight",
              children: (0, qx.jsx)(sp, {})
            })]
          })
        }), (0, qx.jsx)("div", {
          className: "HudPreviewCrosshair"
        }), (0, qx.jsx)("div", {
          className: "TouchInteractHit HudPreviewInteract",
          children: (0, qx.jsxs)("div", {
            className: "TouchInteractKey",
            ...gp("interact"),
            children: [(0, qx.jsx)("div", {
              className: "TouchInteractIcon",
              children: (0, qx.jsx)(Xx.b, {
                name: "hand-back-point-up"
              })
            }), (0, qx.jsx)("div", {
              children: wx("hudLayout:previewInteract")
            })]
          })
        }), (0, qx.jsx)("div", {
          className: "BottomCentre",
          children: (0, qx.jsxs)("div", {
            className: "BottomElements",
            children: [(0, qx.jsx)("div", {
              className: "BottomLeftElements Touch",
              children: (0, qx.jsx)(wp, {
                ghost: Px.has("effects")
              })
            }), (0, qx.jsxs)("div", {
              className: "BottomMiddleElements",
              children: [(0, qx.jsx)("div", {
                className: "BottomScreenStatBarList",
                ...gp("hotbar"),
                children: (0, qx.jsx)("div", {
                  className: "BottomScreenStatBarWrapper",
                  children: (0, qx.jsxs)("div", {
                    className: "BottomScreenStatBarBackground",
                    children: [(0, qx.jsx)("div", {
                      className: "BottomScreenStatBar HealthBar",
                      style: {
                        transform: "scaleX(0.8)",
                        transformOrigin: "left center"
                      }
                    }), (0, qx.jsxs)("div", {
                      className: "BottomScreenStatBarText SmallTextBold",
                      children: [(0, qx.jsx)(Xx.b, {
                        name: "heart"
                      }), " 80/100"]
                    })]
                  })
                })
              }), zx && (0, qx.jsxs)("div", {
                className: "AuraBarWrapper",
                children: [(0, qx.jsxs)("div", {
                  className: "AuraBarLabel SmallTextBold",
                  children: [(0, qx.jsx)("img", {
                    className: "AuraBarLabelImage",
                    src: (0, Ax.e)("glint"),
                    alt: ""
                  }), (0, qx.jsx)("div", {
                    className: "AuraBarLabelText",
                    children: "0"
                  })]
                }), (0, qx.jsx)("div", {
                  className: "AuraBar",
                  children: (0, qx.jsx)("div", {
                    className: "AuraBarBackground",
                    style: {
                      width: "40%"
                    }
                  })
                })]
              }), (0, qx.jsx)("div", {
                className: "HotBarRow",
                children: (0, qx.jsx)("div", {
                  className: fx()("HotBarContainer Touch", {
                    KeysAbove: Fx
                  }),
                  children: (0, qx.jsxs)("div", {
                    className: "HotBar",
                    ...gp("hotbar"),
                    children: [(0, qx.jsxs)("div", {
                      className: fx()("TouchInventoryKeys", {
                        NoAuraBar: !zx
                      }),
                      children: [(0, qx.jsx)("div", {
                        className: fx()("TouchInventoryKey ShopKey", Ix("shop"), {
                          Hidden: !px.shop
                        }),
                        ...gp("shop"),
                        children: (0, qx.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, qx.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, qx.jsx)(Xx.b, {
                              name: "cart-shopping"
                            })
                          })
                        })
                      }), (0, qx.jsx)("div", {
                        className: fx()("TouchInventoryKey BagKey", Ix("bag"), {
                          Hidden: !px.bag
                        }),
                        ...gp("bag"),
                        children: (0, qx.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, qx.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, qx.jsx)(Xx.b, {
                              name: "backpack"
                            })
                          })
                        })
                      })]
                    }), (0, qx.jsx)(kp, {
                      next: !1,
                      hidden: Px.has("arrows")
                    }), (0, qx.jsxs)("div", {
                      className: "HotBarGameItemsContainer",
                      children: [null !== lx && lx.map(((xx, px) => (0, qx.jsx)(Pp, {
                        item: xx,
                        selected: xx.classList.contains("Selected")
                      }, px))), null === lx && Ip.map((xx => {
                        const px = cp[xx];
                        return (0, qx.jsx)("div", {
                          className: fx()("InvenItem", {
                            Selected: 0 === xx
                          }),
                          children: px && (0, qx.jsx)("div", {
                            className: "HudPreviewItem",
                            children: (0, qx.jsx)(Xx.b, {
                              name: px
                            })
                          })
                        }, xx)
                      }))]
                    }), (0, qx.jsx)(kp, {
                      next: !0,
                      hidden: Px.has("arrows")
                    })]
                  })
                })
              })]
            }), (0, qx.jsx)("div", {
              className: "BottomRightElements",
              children: (0, qx.jsxs)("div", {
                className: "TouchComponentsButtons",
                children: [null !== Nx && pp.g.map((xx => {
                  const px = Nx[xx];
                  return !px && "U" === xx && Ux && Nx.A ? (0, qx.jsx)(Zp, {
                    id: "use",
                    slot: xx,
                    icon: "hand-back-point-up",
                    className: "HudPreviewContextSlot",
                    hidden: Px
                  }, xx) : px && (0, qx.jsx)(Zp, {
                    id: pp.e[xx],
                    slot: xx,
                    face: px,
                    className: Np[xx],
                    hidden: Px
                  }, xx)
                })), (0, pp.r)(px, Ux).map((xx => (0, qx.jsx)(Zp, {
                  id: pp.e[xx],
                  slot: xx,
                  icon: lp[xx].icon,
                  label: wx(lp[xx].labelKey),
                  className: "HudPreviewContextSlot",
                  hidden: Px
                }, xx))), null === Nx && (0, qx.jsxs)(qx.Fragment, {
                  children: [(0, qx.jsx)(Zp, {
                    id: "jump",
                    slot: "J",
                    icon: "arrow-up-from-line",
                    className: "JumpKey",
                    hidden: Px
                  }), (0, qx.jsx)(Zp, {
                    id: "crouch",
                    slot: "C",
                    icon: "arrow-down-to-line",
                    className: "CrouchKey",
                    hidden: Px
                  }), Ux && (0, qx.jsxs)(qx.Fragment, {
                    children: [(0, qx.jsx)(Zp, {
                      id: "attack",
                      slot: "A",
                      icon: "swords",
                      hidden: Px
                    }), (0, qx.jsx)(Zp, {
                      id: "use",
                      slot: "U",
                      icon: "hand-back-point-up",
                      hidden: Px
                    })]
                  }), (0, pp.k)(Ux).map((xx => (0, qx.jsx)(Zp, {
                    id: pp.e[xx],
                    slot: xx,
                    icon: lp[xx].icon,
                    label: wx(lp[xx].labelKey),
                    hidden: Px
                  }, xx))), (0, qx.jsx)(Zp, {
                    id: "game",
                    slot: "G",
                    icon: "bolt",
                    hidden: Px
                  }), (0, qx.jsx)(Zp, {
                    id: "zoom",
                    slot: "Z",
                    icon: "magnifying-glass-plus",
                    hidden: Px
                  }), (0, qx.jsx)(Zp, {
                    id: "drop",
                    slot: "D",
                    icon: "hand-holding-box",
                    hidden: Px
                  })]
                })]
              })
            })]
          })
        }), (0, qx.jsxs)("div", {
          className: "TouchMovementWrapper",
          children: [(0, qx.jsx)("div", {
            className: "JoystickZone HudPreviewJoystickZone",
            children: (0, qx.jsxs)("div", {
              className: fx()("Joystick Resting HudPreviewJoystick", {
                Floating: !bx
              }),
              ...gp("joystick"),
              children: [(0, qx.jsx)("div", {
                className: "JoystickBase"
              }), (0, qx.jsx)("div", {
                className: "JoystickKnob"
              })]
            })
          }), px.sprint && (0, qx.jsx)("div", {
            className: fx()("TouchSprintHit", Ix("sprint"), {
              AtHome: !bx
            }),
            ...gp("sprint"),
            children: (0, qx.jsx)("div", {
              className: "TouchKey TouchSprintKey Lit",
              children: (0, qx.jsx)(Xx.b, {
                name: "person-running"
              })
            })
          })]
        })]
      })
    }

    function dp() {
      const [xx, px] = (0, Px.useState)({}), gx = (0, Px.useCallback)((xx => {
        px((px => [...new Set([...Object.keys(px), ...Object.keys(xx)])].every((gx => px[gx] === xx[gx])) ? px : xx))
      }), []);
      return [xx, gx]
    }
    const Yp = .05;

    function qp(xx) {
      var px;
      let {
        selected: gx,
        layout: Px,
        actionButtons: Ux,
        keyNames: bx,
        overlaps: Fx,
        scaleCaps: kx,
        joystickFixed: sx,
        onScale: ax,
        onHidden: wx,
        onReset: Nx,
        locked: lx,
        lockable: Ix,
        onLocked: cx,
        extra: vx
      } = xx;
      const {
        t: dx
      } = (0, Zx.D)(), Yx = gx ? yx.i[gx] : null, hx = null !== gx && lx.has(gx), nx = gx ? (0, Lx.F)(Px.hudElements, gx)[2] : 1, ox = null !== (px = gx && kx[gx]) && void 0 !== px ? px : Lx.l, Tx = xx => {
        gx && ax(gx, Math.min(ox, Math.round(100 * (nx + .1 * xx)) / 100))
      };
      return (0, qx.jsxs)(qx.Fragment, {
        children: [(0, qx.jsxs)("div", {
          className: fx()("HudQuickName SmallTextBold", {
            Overlap: Fx.length > 0
          }),
          children: [Fx.length > 0 && (0, qx.jsx)(Xx.b, {
            name: "triangle-exclamation"
          }), Yx ? (0, yx.A)(Yx.id, Ux, dx, bx) : dx("hudLayout:fullScreenHint"), Fx.length > 0 && (0, qx.jsx)("span", {
            className: "HudQuickOverlap",
            children: dx("hudLayout:overlapsShort", {
              names: (0, yx.y)(Fx, Ux, dx, bx)
            })
          })]
        }), (null === Yx || void 0 === Yx ? void 0 : Yx.scale) && (0, qx.jsxs)("div", {
          className: "HudQuickSize",
          children: [(0, qx.jsx)(zx.S, {
            disabled: hx || nx <= Lx.n,
            ariaLabel: dx("hudLayout:smaller"),
            onClick: () => {
              Tx(-1)
            },
            children: (0, qx.jsx)(Xx.b, {
              name: "minus"
            })
          }), (0, qx.jsx)("span", {
            className: "HudQuickSizeValue",
            children: `${Math.round(100*nx)}%`
          }), (0, qx.jsx)(zx.S, {
            disabled: hx || nx >= ox,
            ariaLabel: dx("hudLayout:larger"),
            onClick: () => {
              Tx(1)
            },
            children: (0, qx.jsx)(Xx.b, {
              name: "plus"
            })
          })]
        }), (Yx || vx) && (0, qx.jsxs)("div", {
          className: "HudQuickActions",
          children: [Yx && (0, qx.jsxs)(qx.Fragment, {
            children: [(0, qx.jsx)(Kx, {
              id: Yx.id,
              actionButtons: Ux,
              keyNames: bx,
              locked: hx,
              lockable: Ix(Yx.id),
              onLocked: cx
            }), (0, qx.jsx)(Jx, {
              id: Yx.id,
              elements: Px.hudElements,
              actionButtons: Ux,
              keyNames: bx,
              onHidden: wx
            }), (0, qx.jsx)(Qx, {
              id: Yx.id,
              elements: Px.hudElements,
              actionButtons: Ux,
              keyNames: bx,
              locked: hx,
              onReset: Nx
            }), Mx(Yx.id, sx) && (0, qx.jsx)(Gx, {})]
          }), vx]
        })]
      })
    }
    var hp = gx(1363),
      np = gx(5977);
    const op = "HudPreviewDoc",
      Lp = {
        hotbar: "TouchHotbar",
        keysAbove: "TouchHotbarKeysAbove",
        hasShop: "TouchHotbarHasShop",
        hasBag: "TouchHotbarHasBag"
      },
      Tp = new Set([op, ...Object.values(Lp)]),
      Cp = new Set(Lx.y.map(Rx.D)),
      Hp = new Set(Rx.l),
      Bp = 'style, link[rel="stylesheet"]';

    function ep(xx, px, gx, Zx) {
      const Px = new Map,
        Ux = new Set,
        bx = new URL(xx.baseURI).origin,
        Fx = px => {
          var gx;
          if ("LINK" !== px.nodeName) return !0;
          const Zx = null === (gx = px.getAttribute("href")) || void 0 === gx ? void 0 : gx.trim();
          if (!Zx) return !1;
          try {
            return new URL(Zx, xx.baseURI).origin === bx
          } catch {
            return !1
          }
        };
      let fx = null;
      const zx = () => {
          fx !== (0 === Ux.size) && (fx = 0 === Ux.size, null === Zx || void 0 === Zx || Zx(fx))
        },
        kx = xx => {
          const px = xx.cloneNode(!0);
          if ("LINK" === px.tagName) {
            Ux.add(px);
            const xx = () => {
              Ux.delete(px), zx()
            };
            px.addEventListener("load", xx), px.addEventListener("error", xx), gx && px.addEventListener("load", gx)
          }
          return px
        },
        sx = () => {
          const Zx = function(xx) {
              const px = [...xx.body.children].filter((xx => xx.matches(Bp)));
              return [...xx.head.querySelectorAll(Bp), ...px]
            }(xx).filter(Fx),
            bx = new Set(Zx);
          for (const [xx, px] of Px) bx.has(xx) || (px.remove(), Px.delete(xx), Ux.delete(px));
          let fx = null;
          for (let xx = Zx.length - 1; xx >= 0; xx--) {
            const Ux = Zx[xx];
            let bx = Px.get(Ux);
            bx ? "STYLE" === Ux.tagName && bx.textContent !== Ux.textContent && (bx.textContent = Ux.textContent, null === gx || void 0 === gx || gx()) : (bx = kx(Ux), Px.set(Ux, bx), px.head.insertBefore(bx, fx)), fx = bx
          }
          zx()
        };
      sx();
      const ax = new MutationObserver(sx);
      return ax.observe(xx.head, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), ax.observe(xx.body, {
        childList: !0
      }), () => {
        ax.disconnect()
      }
    }

    function Xp(xx, px, gx) {
      let {
        keysAbove: Zx
      } = gx;
      const Px = [...xx.documentElement.classList].filter((xx => !Tp.has(xx) && !Hp.has(xx))),
        Ux = [...px.documentElement.classList].filter((xx => Hp.has(xx))),
        bx = [op, Lp.hotbar, Lp.hasShop, Lp.hasBag];
      Zx && bx.push(Lp.keysAbove), px.documentElement.className = [...Px, ...bx, ...Ux].join(" ")
    }
    const yp = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"];

    function Dp(xx, px, gx, Zx, Px) {
      const Ux = (0, Lx.B)(gx, Zx, "joystick"),
        bx = (0, Rx.H)((0, Rx.S)(gx, Zx, Px), Zx),
        Fx = bx.classes.filter((xx => !Cp.has(xx))),
        fx = px.documentElement,
        zx = gx.hudLayouts[Zx].hudSafe,
        kx = (0, Rx.N)(zx, window.innerWidth, window.innerHeight, Jp(), zx ? (0, Rx.W)(px) : 0);
      (0, Rx.X)({
        ...bx,
        classes: Fx
      }, {
        vars: fx,
        safe: fx,
        classes: fx
      }), fx.style.setProperty("--preview-joystick-shift-left", `${kx[3]}px`), fx.style.setProperty("--preview-joystick-shift-bottom", `${kx[2]}px`), fx.style.setProperty("--preview-joystick-scale", String(Ux[2])), (0, np.f)(fx, px, gx, Zx);
      for (const sx of yp) fx.style.setProperty(sx, xx.documentElement.style.getPropertyValue(sx) || "0px")
    }

    function Jp() {
      return (0, Rx.P)(kx.e.get("notchSize"), window.innerWidth, window.innerHeight)
    }

    function Qp(xx) {
      return (0, Rx.x)(Jp(), (0, Rx.W)(xx))
    }

    function Kp(xx, px, gx) {
      const Zx = xx.documentElement.style,
        Px = (0, Rx.O)(px),
        Ux = Zx.getPropertyValue(Px);
      try {
        return gx((xx => {
          Zx.setProperty(Px, String(xx))
        }))
      } finally {
        "" === Ux ? Zx.removeProperty(Px) : Zx.setProperty(Px, Ux)
      }
    }

    function Wp(xx, px) {
      const [gx, Zx] = Kp(xx, "hotbar", (px => {
        const gx = gx => {
          var Zx, Px;
          return px(gx), null !== (Zx = null === (Px = xx.querySelector(".HotBarGameItemsContainer")) || void 0 === Px ? void 0 : Px.getBoundingClientRect().width) && void 0 !== Zx ? Zx : 0
        };
        return [gx(1), gx(Lx.l)]
      }));
      return gx <= 0 ? Lx.l : Math.min(Lx.l, Math.max(1, Math.floor(Zx / gx / px + 1e-6) * px))
    }
    const tp = 3,
      Op = .5,
      Vp = xx => xx.right - xx.left;
    const Mp = (xx, px) => Math.abs((0, mx.b)(xx).x - (0, mx.b)(px).x) + Math.abs((0, mx.b)(xx).y - (0, mx.b)(px).y) + Math.abs(Vp(xx) - Vp(px));

    function Gp(xx, px, gx, Zx, Px) {
      let {
        canKeep: Ux = () => !0,
        passes: bx = tp,
        before: Fx
      } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
      const fx = px.hudLayouts[gx].hudLocked.filter(Ux);
      if (0 === fx.length) return px;
      const zx = [...yx.c].filter((Zx => !fx.includes(Zx) && (0, Lx.B)(xx, gx, Zx).join() === (0, Lx.B)(px, gx, Zx).join())),
        kx = xx => {
          const px = (0, mx.C)(zx.flatMap((px => xx[px] ? [xx[px]] : [])));
          return {
            ...xx,
            cluster: null !== px && void 0 !== px ? px : void 0
          }
        };
      let sx = null;
      const ax = xx => {
          sx = xx;
          const px = Px(xx);
          return px && {
            ...px,
            boxes: kx(px.boxes)
          }
        },
        wx = Fx ? {
          ...Fx,
          boxes: kx(Fx.boxes)
        } : ax(xx),
        Nx = wx && ax(px);
      if (!wx || !Nx) return px;
      const lx = wx.boxes;
      let Ix = Nx.boxes;
      const cx = wx.keysAbove !== Nx.keysAbove,
        vx = cx || Boolean(wx.shopAlone) !== Boolean(Nx.shopAlone),
        dx = new Set(fx.filter((xx => !(0, yx.B)(xx) || !("bag" === xx ? cx : vx))));
      let Yx = px;
      for (let nx = 0; nx < bx && dx.size > 0; nx++) {
        var qx, hx;
        const xx = new Map;
        for (const px of dx) {
          const Px = lx[px],
            Ux = Ix[px],
            bx = Px && Ux ? Sp(px, (0, Lx.B)(Yx, gx, px), Px, Ux, Zx) : null;
          bx ? xx.set(px, bx) : dx.delete(px)
        }
        if (0 === xx.size) break;
        let Px = Yx;
        for (const [px, Zx] of xx) Px = (0, Lx.kb)(Px, gx, px, Zx);
        const Ux = null === (qx = ax(Px)) || void 0 === qx ? void 0 : qx.boxes;
        if (!Ux) return px;
        let bx = Yx;
        for (const [px, Zx] of xx) {
          const xx = Ux[px];
          xx && Mp(lx[px], xx) < Mp(lx[px], Ix[px]) - Op ? bx = (0, Lx.kb)(bx, gx, px, Zx) : dx.delete(px)
        }
        if (bx === Yx) break;
        const Fx = [...xx.keys()].every((xx => dx.has(xx)));
        Yx = Fx ? Px : bx;
        const fx = Fx ? Ux : null === (hx = ax(Yx)) || void 0 === hx ? void 0 : hx.boxes;
        if (!fx) return px;
        Ix = fx
      }
      return sx !== Yx && Px(Yx), Yx
    }

    function Sp(xx, px, gx, Zx, Px) {
      let [Ux, bx, Fx] = px;
      const fx = Lx.x[xx],
        zx = {};
      fx.scale && Vp(Zx) > 0 && Math.abs(Vp(gx) - Vp(Zx)) > Op && (zx.scale = Math.max(Lx.n, Math.min(Lx.l, Fx * Vp(gx) / Vp(Zx))));
      const kx = (0, mx.b)(gx).x - (0, mx.b)(Zx).x,
        sx = (0, mx.b)(gx).y - (0, mx.b)(Zx).y;
      return fx.move && (Math.abs(kx) > Op || Math.abs(sx) > Op) && (zx.dx = Ux + kx / Px.width, zx.dy = bx + sx / Px.height), void 0 === zx.scale && void 0 === zx.dx ? null : zx
    }
    let ip = 0;

    function rp() {
      return ip > 0
    }
    const mp = xx => 0 === xx.dx && 0 === xx.dy,
      Ep = .001,
      jp = xx => Math.abs(xx.dx) >= 5e-4 || Math.abs(xx.dy) >= 5e-4 ? xx : {
        dx: xx.dx,
        dy: xx.dy < 0 ? -.001 : Ep
      };

    function Rp(xx) {
      let {
        preview: px,
        stageRef: gx,
        ringRef: Zx,
        centreLineRef: Ux,
        snapCentre: bx,
        ready: Fx,
        measure: fx,
        k: zx,
        viewport: kx,
        boxes: sx,
        pieces: ax,
        selected: wx,
        insets: Nx,
        layout: lx,
        canMove: Ix,
        onSelect: cx,
        onMove: vx
      } = xx;
      const dx = (0, Px.useRef)(null),
        Yx = (0, Px.useCallback)((() => null !== dx.current), []),
        qx = (xx, px) => {
          if (!px) return null;
          const gx = (0, mx.b)(xx.origin),
            Zx = (0, mx.b)(px),
            Px = (xx.to.dx - xx.from.dx) * kx.width,
            Ux = (xx.to.dy - xx.from.dy) * kx.height,
            bx = px.right - px.left,
            Fx = px.bottom - px.top;
          return {
            skew: {
              x: Zx.x - gx.x - Px,
              y: Zx.y - gx.y - Ux
            },
            box: {
              left: gx.x - bx / 2,
              top: gx.y - Fx / 2,
              right: gx.x + bx / 2,
              bottom: gx.y + Fx / 2
            }
          }
        },
        hx = (xx, gx) => {
          var Px;
          const bx = dx.current;
          if (!bx || bx.pointerId !== xx.pointerId) return;
          dx.current = null, null === (Px = Ux.current) || void 0 === Px || Px.classList.remove("Shown", "Snapped");
          const Fx = Zx.current;
          if (Fx && null !== bx.ringStyle && Fx.setAttribute("style", bx.ringStyle), gx && bx.moved) {
            const xx = mp(bx.to) ? null : fx(bx.id),
              px = xx ? (0, mx.A)(xx, (0, mx.y)(kx.width, kx.height, Nx)) : {
                x: 0,
                y: 0
              },
              gx = {
                dx: bx.to.dx + px.x / kx.width,
                dy: bx.to.dy + px.y / kx.height
              },
              Zx = mp(bx.to) ? gx : jp(gx);
            vx(bx.id, Zx.dx, Zx.dy)
          } else px(bx.id, null), gx && bx.tapPick && cx(bx.tapPick)
        };
      return {
        busy: Yx,
        handlers: {
          onPointerDown: xx => {
            var px;
            if (!Fx || dx.current || !xx.target.closest(".HudPreviewHandle")) return;
            const Zx = gx.current.getBoundingClientRect(),
              Px = {
                x: (xx.clientX - Zx.left) / zx,
                y: (xx.clientY - Zx.top) / zx
              },
              Ux = (0, mx.u)(Px, ax, 40 / zx),
              bx = null !== wx ? yx.r.get(wx) : void 0,
              fx = void 0 !== bx && null !== (0, mx.u)(Px, ax.filter((xx => {
                let {
                  id: px
                } = xx;
                return bx.has(px)
              })), 40 / zx),
              kx = "menu" === wx && void 0 !== sx.menu && (0, mx.c)(sx.menu, Px) && ("menu" === Ux || null !== Ux && (0, jx.A)(Ux, lx.hudElements[Ux])),
              Nx = fx ? wx : kx ? "menu" : null,
              vx = null !== Nx,
              Yx = null !== Nx && void 0 !== Nx ? Nx : Ux;
            if (!Yx) return;
            if (function(xx) {
                ip++;
                const px = gx => {
                  gx.pointerId === xx && (ip = Math.max(0, ip - 1), window.removeEventListener("pointerup", px, !0), window.removeEventListener("pointercancel", px, !0))
                };
                window.addEventListener("pointerup", px, !0), window.addEventListener("pointercancel", px, !0)
              }(xx.pointerId), !Ix(Yx)) return void cx(vx && Ux ? Ux : Yx);
            cx(Yx);
            const [qx, hx] = null !== (px = lx.hudElements[Yx]) && void 0 !== px ? px : [0, 0], nx = {
              dx: qx,
              dy: hx
            }, ox = {
              skew: {
                x: 0,
                y: 0
              },
              box: sx[Yx]
            };
            dx.current = {
              id: Yx,
              pointerId: xx.pointerId,
              startX: xx.clientX,
              startY: xx.clientY,
              origin: sx[Yx],
              from: nx,
              to: nx,
              moved: !1,
              home: mp(nx) ? {
                centre: (0, mx.b)(sx[Yx]),
                anchor: ox
              } : null,
              away: mp(nx) ? null : ox,
              anchor: ox,
              ringStyle: null,
              tapPick: vx ? Ux : null
            }, xx.currentTarget.setPointerCapture(xx.pointerId)
          },
          onPointerMove: xx => {
            const gx = dx.current;
            if (!gx || gx.pointerId !== xx.pointerId) return;
            const Px = xx.clientX - gx.startX,
              Fx = xx.clientY - gx.startY;
            if (!gx.moved && Math.hypot(Px, Fx) < 5) return;
            const sx = !gx.moved;
            var ax, wx;
            (gx.moved = !0, sx) && (gx.ringStyle = null !== (ax = null === (wx = Zx.current) || void 0 === wx ? void 0 : wx.getAttribute("style")) && void 0 !== ax ? ax : null);
            const lx = (0, mx.y)(kx.width, kx.height, Nx);
            if (!gx.home) {
              var Ix;
              gx.to = {
                dx: 0,
                dy: 0
              }, px(gx.id, gx.to);
              const xx = fx(gx.id),
                Zx = null !== (Ix = qx(gx, xx)) && void 0 !== Ix ? Ix : {
                  skew: {
                    x: 0,
                    y: 0
                  },
                  box: gx.origin
                },
                Px = (0, mx.b)(gx.origin);
              gx.home = {
                centre: xx ? (0, mx.b)(xx) : {
                  x: Px.x - gx.from.dx * kx.width,
                  y: Px.y - gx.from.dy * kx.height
                },
                anchor: Zx
              }
            }
            const cx = gx.home;
            let vx = !1;
            const Yx = xx => {
                vx = !1;
                let Zx = (0, mx.n)(xx.box, Px / zx, Fx / zx, lx);
                const Ux = kx.width / 2;
                if (bx && Math.abs((0, mx.b)(gx.origin).x + Zx.x - Ux) <= 8 / zx) {
                  const px = Ux - (0, mx.b)(gx.origin).x,
                    Px = (0, mx.n)(xx.box, px, Zx.y, lx);
                  vx = Math.abs(Px.x - px) < .01, vx && (Zx = Px)
                }
                const fx = (0, mx.r)(gx.from, Zx.x - xx.skew.x, Zx.y - xx.skew.y, kx.width, kx.height);
                gx.to = jp(fx), gx.anchor = xx, px(gx.id, gx.to)
              },
              hx = (0, mx.n)(cx.anchor.box, Px / zx, Fx / zx, lx),
              nx = Ux.current,
              ox = (0, mx.b)(gx.origin),
              Tx = ((0, Lx.P)(gx.id) ? 20 : 6) / zx;
            if (Math.abs(ox.x + hx.x - cx.centre.x) <= Tx && Math.abs(ox.y + hx.y - cx.centre.y) <= Tx) gx.to = {
              dx: 0,
              dy: 0
            }, gx.anchor = cx.anchor, vx = bx && Math.abs(cx.centre.x - kx.width / 2) < 1, px(gx.id, gx.to);
            else if (gx.away) Yx(gx.away);
            else {
              var Cx;
              Yx(cx.anchor), gx.away = null !== (Cx = qx(gx, fx(gx.id))) && void 0 !== Cx ? Cx : cx.anchor, Yx(gx.away)
            }
            null === nx || void 0 === nx || nx.classList.add("Shown"), null === nx || void 0 === nx || nx.classList.toggle("Snapped", vx), (xx => {
              const px = Zx.current;
              if (px) {
                const {
                  skew: gx,
                  box: Zx
                } = xx.anchor;
                px.style.left = Zx.left * zx + "px", px.style.top = Zx.top * zx + "px", px.style.width = (Zx.right - Zx.left) * zx + "px", px.style.height = (Zx.bottom - Zx.top) * zx + "px", px.style.translate = `${((xx.to.dx-xx.from.dx)*kx.width+gx.x)*zx}px ${((xx.to.dy-xx.from.dy)*kx.height+gx.y)*zx}px`
              }
            })(gx)
          },
          onPointerUp: xx => {
            hx(xx, !0)
          },
          onPointerCancel: xx => {
            hx(xx, !1)
          }
        }
      }
    }
    var Ap = gx(11255),
      xg = gx(11280);

    function pg(xx, px) {
      return Object.keys(xx).filter((xx => xx !== px)).map((px => xx[px]))
    }

    function gg(xx) {
      return xx.map((xx => {
        let {
          id: px,
          box: gx
        } = xx;
        return `${px}:${gx.left},${gx.top},${gx.right},${gx.bottom}`
      })).join(";")
    }

    function Zg(xx) {
      const px = [],
        gx = px => (0, Lx.P)(px) && !xx.documentElement.classList.contains((0, Rx.K)(px));
      for (const Fx of xx.querySelectorAll(`[${yx.f}]`)) {
        if (Fx.matches(".TouchInventoryKey.Hidden")) continue;
        const xx = gx(Fx.getAttribute(yx.f)) ? Fx.querySelector(".ScaleOnHover") : null,
          Zx = (null !== xx && void 0 !== xx ? xx : Fx).getBoundingClientRect();
        (Zx.width > 0 || Zx.height > 0) && px.push({
          id: Fx.getAttribute(yx.f),
          box: (0, mx.e)(Zx)
        })
      }
      const Zx = xx => (0, mx.C)(px.filter((px => {
          let {
            id: gx
          } = px;
          return xx(gx)
        })).map((xx => {
          let {
            box: px
          } = xx;
          return px
        }))),
        Px = {};
      for (const Fx of new Set(px.map((xx => xx.id)))) Px[Fx] = Zx((xx => xx === Fx));
      for (const [Fx, fx] of yx.r) {
        const xx = Zx((xx => fx.has(xx)));
        xx && (Px[Fx] = xx)
      }
      const Ux = xx.querySelector(".TouchInventoryKeys"),
        bx = Ux ? (0, mx.e)(Ux.getBoundingClientRect()) : null;
      return {
        boxes: Px,
        pieces: px,
        pairHome: bx
      }
    }

    function Pg(xx, px, gx) {
      const Zx = px.right - px.left,
        Px = px.bottom - px.top;
      return Kp(xx, "cluster", (px => {
        const Ux = gx => {
            px(gx);
            const Zx = [...xx.querySelectorAll(`[${yx.f}]:not(.HudPreviewGhost)`)].filter((xx => yx.c.has(xx.getAttribute(yx.f)))).map((xx => (0, mx.e)(xx.getBoundingClientRect()))),
              Px = (0, mx.C)(Zx);
            return Px ? {
              w: Px.right - Px.left,
              h: Px.bottom - Px.top
            } : null
          },
          bx = xx => !xx || xx.w <= Zx && xx.h <= Px,
          Fx = Ux(1),
          fx = Ux(Lx.l);
        if (!Fx || bx(fx)) return Lx.l;
        const zx = (xx, px, gx) => px > xx ? 1 + (gx - xx) * (Lx.l - 1) / (px - xx) : Lx.l;
        let kx = Math.floor(Math.min(Lx.l, zx(Fx.w, fx.w, Zx), zx(Fx.h, fx.h, Px)) / gx + 1e-6) * gx;
        for (; kx > 1 && !bx(Ux(kx));) kx = Math.round(100 * (kx - gx)) / 100;
        return Math.max(1, kx)
      }))
    }

    function Ug(xx) {
      Xp(document, xx, {
        keysAbove: !1
      });
      const px = parseFloat(getComputedStyle(xx.documentElement).getPropertyValue("--touch-hotbar-ends-spare")),
        gx = Number.isFinite(px) && px < 0;
      return Xp(document, xx, {
        keysAbove: gx
      }), (0, Ap.e)(xx), gx
    }

    function bg(xx) {
      const px = xx.querySelector(".TouchInventoryKey.ShopKey");
      return null !== px && "1" === getComputedStyle(px).getPropertyValue("--touch-shop-above").trim()
    }

    function Fg(xx, px) {
      let {
        layout: gx,
        orientation: Zx,
        viewport: Ux,
        replicaKey: bx,
        joystickFixed: Fx,
        busy: fx
      } = px;
      const [zx, kx] = (0, Px.useState)(null), [sx, ax] = (0, Px.useState)({
        boxes: {},
        pieces: []
      }), [wx, Nx] = (0, Px.useState)({
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }), [lx, Ix] = (0, Px.useState)(!1), [cx, vx] = (0, Px.useState)(!1), [dx, Yx] = (0, Px.useState)(!1), qx = (0, Px.useCallback)((xx => {
        vx(xx), xx && Yx(!0)
      }), []), hx = gx.hudLayouts[Zx].hudSafe;
      (0, Px.useLayoutEffect)((() => {
        const px = xx.current.contentDocument;
        px.open(), px.write("<!DOCTYPE html><html><head></head><body></body></html>"), px.close(), kx(px)
      }), [xx]);
      const nx = (0, Px.useCallback)((() => {
          zx && ((0, jx.E)(zx), ax(Zg(zx)), Nx(function(xx, px) {
            const gx = Qp(xx),
              [Zx, Px, Ux, bx] = px ? (0, Rx.z)(px, window.innerWidth, window.innerHeight, gx) : gx;
            return {
              top: Zx,
              right: Px,
              bottom: Ux,
              left: bx
            }
          }(zx, hx)))
        }), [zx, hx]),
        ox = (0, Px.useCallback)((() => {
          zx && Ix(Ug(zx))
        }), [zx]),
        Lx = (0, Px.useRef)((() => {}));
      return Lx.current = () => {
        ox(), fx() || nx()
      }, (0, Px.useLayoutEffect)((() => {
        if (zx) return ep(document, zx, (() => {
          Lx.current()
        }), qx)
      }), [zx, qx]), (0, Px.useLayoutEffect)(ox, [ox, Ux]), (0, Px.useLayoutEffect)((() => {
        zx && (Xp(document, zx, {
          keysAbove: lx
        }), Dp(document, zx, gx, Zx, Fx), ox(), nx())
      }), [zx, gx, Zx, lx, bx, Fx, Ux, nx, ox]), (0, Px.useEffect)((() => {
        var xx;
        if (!zx) return;
        const px = new ResizeObserver((() => {
          fx() || nx()
        }));
        for (const gx of zx.querySelectorAll(`[${yx.f}]`)) px.observe(gx);
        return null === (xx = zx.fonts) || void 0 === xx || xx.ready.then(nx), () => {
          px.disconnect()
        }
      }), [zx, nx, fx, bx]), {
        doc: zx,
        boxes: sx.boxes,
        pieces: sx.pieces,
        insets: wx,
        keysAbove: lx,
        ready: cx,
        settled: dx
      }
    }
    const fg = ["Above", "Below", "Left", "Right"];

    function zg(xx, px, gx, Zx, Px) {
      const Ux = gx[xx],
        bx = (Ux.left + Ux.right) / 2,
        Fx = (Ux.top + Ux.bottom) / 2,
        fx = (7.5 * px.length + 14) / Zx,
        zx = 18 / Zx,
        kx = {
          Above: {
            left: bx - fx / 2,
            top: Ux.top - zx,
            right: bx + fx / 2,
            bottom: Ux.top
          },
          Below: {
            left: bx - fx / 2,
            top: Ux.bottom,
            right: bx + fx / 2,
            bottom: Ux.bottom + zx
          },
          Left: {
            left: Ux.left - fx,
            top: Fx - zx / 2,
            right: Ux.left,
            bottom: Fx + zx / 2
          },
          Right: {
            left: Ux.right,
            top: Fx - zx / 2,
            right: Ux.right + fx,
            bottom: Fx + zx / 2
          }
        },
        sx = pg(gx, xx),
        ax = {
          left: 0,
          top: 0,
          right: Px.width,
          bottom: Px.height
        };
      return fg[(0, mx.q)(fg.map((xx => kx[xx])), sx, {
        bounds: ax
      })]
    }

    function kg() {
      const [xx, px] = (0, ix.c)();
      return (0, Px.useMemo)((() => ({
        width: xx,
        height: px
      })), [xx, px])
    }

    function sg(xx) {
      var px;
      const {
        layout: gx,
        orientation: Ux,
        selected: bx,
        onSelect: Fx,
        onMove: zx,
        canMove: kx,
        actionButtons: sx,
        joystickFixed: ax,
        presence: wx,
        keyNames: lx,
        maxHeight: Ix,
        fill: cx = !1,
        apiRef: vx
      } = xx, {
        t: dx
      } = (0, Zx.D)(), Yx = kg(), hx = (null !== (px = (0, Nx.i)("maxAuraLevel")) && void 0 !== px ? px : 0) > 0, nx = gx.hudLayouts[Ux], ox = (0, Px.useRef)(null), Tx = (0, Px.useRef)(null), Cx = (0, Px.useRef)(null), Hx = (0, Px.useRef)(null), Bx = (0, Px.useRef)(null), ex = (0, Px.useRef)(null), Dx = (0, rx.c)(ox).width, Jx = cx ? 1 : Dx > 0 ? (0, mx.v)(Dx, Yx.width, Yx.height, Ix) : 0, Qx = (0, Px.useRef)((() => !1)), Kx = (0, Px.useCallback)((() => Qx.current()), []), Wx = `${sx}:${ax}:${hx}`, {
        doc: tx,
        boxes: Ox,
        pieces: Vx,
        insets: Mx,
        keysAbove: Gx,
        ready: ux,
        settled: ix
      } = Fg(Cx, {
        layout: gx,
        orientation: Ux,
        viewport: Yx,
        replicaKey: Wx,
        joystickFixed: ax,
        busy: Kx
      }), Ax = (0, Px.useCallback)((function(xx) {
        tx && function(xx, px, gx, Zx, Px) {
          Dp(document, xx, px, gx, Zx), "shop" === Px ? Ug(xx) : (0, xg.d)(xx)
        }(tx, xx, Ux, ax, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
      }), [tx, Ux, ax]), xp = (0, Px.useCallback)((xx => {
        if (!tx || !ix) return null;
        Ax(xx);
        const px = Ug(tx),
          gx = function(xx, px) {
            let {
              boxes: gx,
              pieces: Zx,
              pairHome: Px
            } = xx;
            const Ux = Zx.find((xx => yx.n.has(xx.id)));
            if (!Ux || !Px) return gx;
            const bx = (0, mx.b)(Px),
              Fx = px(Ux.id),
              fx = Vp(Ux.box) / Fx / 2,
              zx = (Ux.box.bottom - Ux.box.top) / Fx / 2;
            return {
              ...gx,
              inventory: {
                left: bx.x - fx,
                top: bx.y - zx,
                right: bx.x + fx,
                bottom: bx.y + zx
              }
            }
          }(Zg(tx), (px => (0, Lx.B)(xx, Ux, px)[2]));
        return {
          boxes: gx,
          keysAbove: px,
          shopAlone: bg(tx)
        }
      }), [tx, ix, Ax, Ux]), pp = (0, Px.useRef)(null), gp = (0, Px.useRef)(null), Zp = (0, Px.useRef)(gx);
      Zp.current = gx;
      const Pp = (0, Px.useCallback)((() => {
        null !== pp.current && (cancelAnimationFrame(pp.current), pp.current = null)
      }), []);
      (0, Px.useEffect)((() => Pp), [gx, Pp]);
      const Up = (0, Px.useRef)(-1 / 0),
        {
          lockable: bp
        } = xx,
        Fp = (0, Px.useCallback)((function(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (Ax(xx, px), Up.current = performance.now(), !ix || 0 === gx.hudLayouts[Ux].hudLocked.length) return;
          const Zx = gx;
          Pp(), pp.current = requestAnimationFrame((() => {
            var gx;
            if (pp.current = null, Zp.current !== Zx) return;
            const Px = (null === (gx = gp.current) || void 0 === gx ? void 0 : gx.from) === Zx ? gp.current.measured : xp(Zx);
            Px && (gp.current = {
              from: Zx,
              measured: Px
            }), Ax(Px ? Gp(Zx, xx, Ux, Yx, xp, {
              canKeep: bp,
              passes: 1,
              before: Px
            }) : xx, px)
          }))
        }), [Ax, ix, gx, Ux, Yx, xp, bp, Pp]),
        fp = Rp({
          preview: (xx, px) => {
            px ? Fp((0, Lx.kb)(gx, Ux, xx, px), xx) : (Pp(), Ax(gx, xx))
          },
          stageRef: Tx,
          ringRef: Hx,
          centreLineRef: Bx,
          snapCentre: gx.hudSnapCentre,
          ready: ix,
          measure: xx => {
            const px = tx && ux ? Zg(tx).boxes[xx] : void 0;
            return px && (0, mx.i)(px, Yx.width, Yx.height) ? px : null
          },
          k: Jx,
          viewport: Yx,
          boxes: Ox,
          pieces: Vx,
          selected: bx,
          insets: Mx,
          layout: nx,
          canMove: kx,
          onSelect: Fx,
          onMove: (xx, px, gx) => {
            Pp(), zx(xx, px, gx)
          }
        });
      (0, Px.useLayoutEffect)((() => {
        Qx.current = fp.busy
      }), [fp.busy]);
      const zp = (0, Px.useRef)([]),
        kp = (0, Px.useRef)(nx.hudElements);
      (0, Px.useEffect)((() => {
        for (const Px of Object.keys(nx.hudElements)) {
          var xx, px, gx, Zx;
          (null !== (xx = null === (px = nx.hudElements[Px]) || void 0 === px ? void 0 : px[2]) && void 0 !== xx ? xx : 1) > (null !== (gx = null === (Zx = kp.current[Px]) || void 0 === Zx ? void 0 : Zx[2]) && void 0 !== gx ? gx : 1) && kx(Px) && !(0, jx.A)(Px, nx.hudElements[Px]) && zp.current.push(...(0, yx.J)(Px, Gx, kx))
        }
        kp.current = nx.hudElements
      }), [nx.hudElements, kx, Gx]), (0, Px.useEffect)((() => {
        if (!ux) return;
        const xx = (0, mx.y)(Yx.width, Yx.height, Mx);
        for (const gx of (0, yx.F)(zp.current.splice(0), Ox, xx, kx)) {
          const Zx = Ox[gx];
          if (!Zx || fp.busy() || !(0, mx.i)(Zx, Yx.width, Yx.height)) continue;
          const Px = (0, mx.A)(Zx, xx);
          if (0 !== Px.x || 0 !== Px.y) {
            var px;
            const [xx, Zx] = null !== (px = nx.hudElements[gx]) && void 0 !== px ? px : [0, 0];
            zx(gx, xx + Px.x / Yx.width, Zx + Px.y / Yx.height)
          }
        }
      }), [Ox, ux]), (0, Px.useImperativeHandle)(vx, (() => ({
        setScale: (xx, px) => {
          Fp((0, Lx.kb)(gx, Ux, xx, {
            scale: px
          }))
        },
        setKeyStyle: xx => {
          Ax({
            ...gx,
            ...xx
          })
        },
        keepLocks: (xx, px) => (Pp(), Gp(xx, px, Ux, Yx, xp, {
          canKeep: bp
        })),
        setSafe: xx => {
          const px = (0, Rx.z)(xx, Yx.width, Yx.height, Qp(null !== tx && void 0 !== tx ? tx : document));
          Fp((0, Lx.sb)(gx, Ux, xx)), ex.current && (ex.current.style.inset = px.map((xx => xx * Jx + "px")).join(" "))
        }
      })), [Ax, Fp, xp, Pp, bp, tx, gx, Ux, Yx, Jx]);
      const sp = (0, Lx.s)(nx.hudElements),
        ap = bx ? Ox[bx] : void 0,
        wp = bx ? (0, yx.A)(bx, sx, dx, lx) : "",
        Np = (0, hp.l)(Yx.width, Yx.height),
        lp = bx ? (0, Ex.e)(bx, Vx, nx, Np) : [],
        Ip = new Set((0, jx.w)(nx.hudElements)),
        cp = (0, jx.N)(nx, (0, jx.J)(wx.rowIcons)).state,
        dp = lp.join(),
        qp = (0, Px.useRef)(xx.onReady);
      qp.current = xx.onReady, (0, Px.useEffect)((() => {
        var xx;
        null === (xx = qp.current) || void 0 === xx || xx.call(qp, ix)
      }), [ix]);
      const np = (0, Px.useRef)(xx.onMeasured);
      (0, Px.useLayoutEffect)((() => {
        np.current = xx.onMeasured
      }));
      const op = (0, Px.useRef)({
          layout: null,
          input: "",
          caps: {}
        }),
        Lp = [gg(Vx), Yx.width, Yx.height, Mx.top, Mx.right, Mx.bottom, Mx.left, ux, Wx].join("|");
      (0, Px.useEffect)((() => {
        const xx = dp ? dp.split(",") : [],
          px = () => {
            var px;
            null === (px = np.current) || void 0 === px || px.call(np, Ox, xx, op.current.caps)
          };
        let gx;
        const Zx = () => {
          const xx = Zp.current;
          if (!tx || xx === op.current.layout && Lp === op.current.input) return !1;
          const Px = Up.current + 250 - performance.now();
          return xx === op.current.layout && (Px > 0 || Kx()) ? (gx = setTimeout((() => {
            Zx() && px()
          }), Math.max(Px, 62.5)), !1) : (op.current = {
            layout: xx,
            input: Lp,
            caps: {
              hotbar: Wp(tx, Yp),
              cluster: Pg(tx, (0, mx.y)(Yx.width, Yx.height, Mx), Yp)
            }
          }, !0)
        };
        return Zx(), px(), () => {
          clearTimeout(gx)
        }
      }), [Ox, dp, tx, Yx, Mx, Lp, Kx]);
      const Tp = xx => ({
        left: xx.left * Jx,
        top: xx.top * Jx,
        width: (xx.right - xx.left) * Jx,
        height: (xx.bottom - xx.top) * Jx
      });
      return (0, qx.jsx)("div", {
        ref: ox,
        className: fx()("HudPreviewBox", {
          Fill: cx
        }),
        style: {
          height: Yx.height * Jx
        },
        children: (0, qx.jsxs)("div", {
          ref: Tx,
          className: "HudPreviewStage",
          style: {
            width: Yx.width * Jx,
            height: Yx.height * Jx
          },
          children: [(0, qx.jsx)("iframe", {
            ref: Cx,
            className: "HudPreviewFrame",
            title: dx("hudLayout:preview"),
            "aria-hidden": !0,
            tabIndex: -1,
            style: {
              width: Yx.width,
              height: Yx.height,
              transform: `scale(${Jx})`
            }
          }), tx && (0, Sx.createPortal)((0, qx.jsx)(vp, {
            presence: wx,
            portraitPhone: Np,
            hidden: sp,
            actionButtons: sx,
            joystickFixed: ax,
            keysAbove: Gx,
            auraBar: hx,
            trayState: cp,
            moved: Ip
          }), tx.body), (0, qx.jsxs)("div", {
            className: "HudPreviewOverlay",
            ...fp.handlers,
            children: [(0, qx.jsx)("div", {
              ref: ex,
              className: "HudPreviewSafeZone",
              style: {
                top: Mx.top * Jx,
                right: Mx.right * Jx,
                bottom: Mx.bottom * Jx,
                left: Mx.left * Jx
              }
            }), Vx.map(((xx, px) => {
              let {
                id: gx,
                box: Zx
              } = xx;
              return (0, qx.jsx)("div", {
                className: "HudPreviewHandle",
                style: Tp((0, mx.p)(Zx, 40 / Jx))
              }, `${gx}:${px}`)
            })), nx.hudLocked.map((xx => {
              const px = Ox[xx];
              return px && (0, qx.jsx)("span", {
                className: "HudPreviewLockBadge",
                style: {
                  left: px.right * Jx,
                  top: px.top * Jx
                },
                children: (0, qx.jsx)(Xx.b, {
                  name: "lock"
                })
              }, xx)
            })), (0, qx.jsx)("div", {
              ref: Bx,
              className: "HudPreviewCentreLine",
              style: {
                left: Yx.width / 2 * Jx
              }
            }), bx && ap && (0, qx.jsx)("div", {
              ref: Hx,
              className: fx()("HudPreviewRing", {
                Fixed: !kx(bx),
                Overlap: lp.length > 0
              }),
              style: Tp(ap),
              children: (0, qx.jsx)("span", {
                className: fx()("HudPreviewRingLabel", zg(bx, wp, Ox, Jx, Yx)),
                children: wp
              })
            })]
          })]
        })
      })
    }
    var ag = gx(11287);
    const wg = "hudFullScreen";

    function Ng(xx) {
      let {
        onScale: px,
        onHidden: gx,
        onReset: Ux,
        locked: bx,
        lockable: Fx,
        onLocked: fx,
        onClose: kx,
        ...sx
      } = xx;
      const {
        t: ax
      } = (0, Zx.D)(), wx = (0, Px.useRef)(null);
      (0, ux.s)("popup", wx, kx),
      function(xx) {
        const px = (0, Px.useRef)(xx);
        px.current = xx, (0, Px.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [wg]: !0
          }, "");
          let xx = !1;
          const gx = () => {
            xx = !0, px.current()
          };
          return window.addEventListener("popstate", gx), () => {
            var px;
            window.removeEventListener("popstate", gx), !xx && null !== (px = window.history.state) && void 0 !== px && px[wg] && window.history.back()
          }
        }), [])
      }(kx), (0, Px.useEffect)((() => {
        function xx(xx) {
          "Escape" === xx.key && (xx.stopPropagation(), kx())
        }
        return window.addEventListener("keydown", xx, !0), () => {
          window.removeEventListener("keydown", xx, !0)
        }
      }), [kx]);
      const {
        selected: Nx
      } = sx, lx = (0, Px.useRef)(null), Ix = (0, Px.useRef)(null), [cx, vx] = (0, Px.useState)(!1);
      (0, ag.c)(Ix, !cx);
      const [dx, Yx] = (0, Px.useState)(null), [hx, nx] = (0, Px.useState)([]), [ox, Lx] = dp(), Tx = (0, Px.useRef)(sx.selected);
      Tx.current = sx.selected;
      const Cx = (0, Px.useRef)({}),
        Hx = (0, Px.useCallback)((() => {
          const xx = lx.current;
          xx && Yx(function(xx, px, gx) {
            var Zx;
            const {
              innerWidth: Px,
              innerHeight: Ux
            } = window, bx = xx.offsetWidth, Fx = xx.offsetHeight, fx = Math.max(Jp()[0], 6), zx = [];
            for (const ax of [fx, .2 * Ux, .5 * Ux - Fx / 2, .33 * Ux])
              for (const xx of [.5, .3, .7]) zx.push({
                left: Math.max(0, Math.min(Px - bx - 6, Math.max(6, Px * xx - bx / 2))),
                top: ax
              });
            const kx = zx.map((xx => ({
                left: xx.left - 6,
                top: xx.top - 6,
                right: xx.left + bx + 6,
                bottom: xx.top + Fx + 6
              }))),
              sx = pg(px, gx);
            return zx[(0, mx.q)(kx, sx, {
              avoid: gx && null !== (Zx = px[gx]) && void 0 !== Zx ? Zx : null
            })]
          }(xx, Cx.current, Tx.current))
        }), []),
        Bx = (0, Px.useCallback)(((xx, px, gx) => {
          nx(px), Lx(gx), Cx.current = xx, Hx()
        }), [Hx, Lx]);
      return (0, Px.useLayoutEffect)(Hx, [sx.selected, Hx]), (0, Sx.createPortal)((0, qx.jsxs)("div", {
        ref: wx,
        className: "HudFullScreenEditor",
        children: [(0, qx.jsx)(sg, {
          ...sx,
          maxHeight: window.innerHeight,
          fill: !0,
          onMeasured: Bx,
          onReady: vx,
          lockable: Fx
        }), (0, qx.jsxs)("div", {
          ref: lx,
          className: "HudFullScreenToolbar",
          style: null === dx ? void 0 : {
            left: dx.left,
            top: dx.top,
            transform: "none"
          },
          children: [(0, qx.jsx)("div", {
            ref: Ix,
            className: "HudFullScreenControls",
            children: (0, qx.jsx)(qp, {
              selected: Nx,
              layout: sx.layout.hudLayouts[sx.orientation],
              actionButtons: sx.actionButtons,
              keyNames: sx.keyNames,
              overlaps: hx,
              scaleCaps: ox,
              onScale: px,
              onHidden: gx,
              onReset: Ux,
              locked: bx,
              lockable: Fx,
              onLocked: fx,
              joystickFixed: sx.joystickFixed
            })
          }), (0, qx.jsx)(zx.g, {
            className: "HudFullScreenDone",
            onClick: kx,
            padDefaultFocus: !0,
            children: ax("hudLayout:done")
          })]
        })]
      }), document.body)
    }
    var lg = gx(11295);
    const Ig = [{
      colour: gx(3933).b,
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

    function cg(xx) {
      let {
        colour: px,
        previewApi: gx
      } = xx;
      const {
        t: Ux
      } = (0, Zx.D)(), [bx, Fx] = (0, Px.useState)(null), fx = (0, Px.useRef)(null), zx = (0, Px.useRef)(), kx = (0, Px.useRef)(!1), sx = (0, Px.useCallback)((() => {
        clearTimeout(zx.current), null !== fx.current && ((0, Lx.U)(fx.current), fx.current = null)
      }), []);
      return (0, Px.useEffect)((() => sx), [sx]), (0, qx.jsx)(lg.d, {
        label: Ux("hudLayout:keyColour"),
        value: null !== bx && void 0 !== bx ? bx : px,
        swatches: Ig.map((xx => ({
          colour: xx.colour,
          label: Ux(`hudLayout:keyColour_${xx.name}`)
        }))),
        customLabel: Ux("hudLayout:keyColourCustom"),
        onChange: xx => {
          var px;
          fx.current = xx, Fx(xx), null === (px = gx.current) || void 0 === px || px.setKeyStyle({
            hudKeyColour: xx
          }), clearTimeout(zx.current), zx.current = setTimeout((() => {
            sx(), Fx(null)
          }), 250), kx.current || (kx.current = !0, (0, nx.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: "colour"
          }))
        }
      })
    }
    const vg = xx => `${Math.round(100*xx)}%`;

    function dg(xx) {
      let {
        info: px,
        tuple: gx,
        props: Px
      } = xx;
      const {
        t: Ux
      } = (0, Zx.D)();
      return (0, qx.jsx)(wx.h, {
        name: Ux("hudLayout:size"),
        min: Lx.n,
        max: Lx.l,
        step: Yp,
        initValue: gx[2],
        disabled: Px.locked.has(px.id),
        selectableMax: Px.scaleCaps[px.id],
        cappedNote: Ux("hudLayout:sizeCapped"),
        format: vg,
        onChange: xx => {
          Px.onScalePreview(px.id, xx)
        },
        onChangeComplete: xx => {
          Px.onScale(px.id, xx)
        }
      })
    }

    function Yg(xx) {
      const {
        t: px
      } = (0, Zx.D)(), {
        present: gx,
        elements: Ux,
        selected: bx,
        onSelect: Fx,
        onHidden: zx,
        onReset: kx,
        note: sx,
        actionButtons: ax,
        keyNames: wx,
        sizeBesidePreview: Nx,
        locked: lx,
        lockable: Ix,
        onLocked: cx
      } = xx, {
        rowIconsOpen: vx,
        onRowIconsOpen: dx
      } = xx, Yx = (0, Px.useRef)(null), hx = null !== bx && (vx || !(0, Lx.P)(bx));
      return (0, Px.useEffect)((() => {
        var xx;
        const px = bx ? null === (xx = Yx.current) || void 0 === xx ? void 0 : xx.querySelector(`[data-hud-row="${bx}"]`) : null;
        if (!px) return;
        const gx = px.closest(".SettingsMenuRight"),
          Zx = performance.now();
        let Px = null;
        const Ux = () => {
            clearInterval(fx), null === gx || void 0 === gx || gx.removeEventListener("scroll", Fx)
          },
          Fx = () => {
            rp() || Ux()
          },
          fx = setInterval((() => {
            const xx = performance.now();
            xx - Zx > 1500 ? Ux() : rp() ? Px = null : null === Px ? Px = xx : xx - Px >= 150 && (Ux(), function(xx) {
              var px;
              const gx = xx.closest(".SettingsMenuRight"),
                Zx = null === (px = xx.closest(".HudLayoutSettings")) || void 0 === px ? void 0 : px.querySelector(".HudLayoutPreviewBox");
              if (!gx || !Zx) return;
              const Px = Zx.getBoundingClientRect().bottom + 8,
                Ux = gx.getBoundingClientRect().bottom - 8,
                bx = xx.getBoundingClientRect();
              bx.top < Px ? gx.scrollBy({
                top: bx.top - Px,
                behavior: "smooth"
              }) : bx.bottom > Ux && gx.scrollBy({
                top: Math.min(bx.bottom - Ux, bx.top - Px),
                behavior: "smooth"
              })
            }(px))
          }), 50);
        return null === gx || void 0 === gx || gx.addEventListener("scroll", Fx, {
          passive: !0
        }), Ux
      }), [bx, hx]), (0, qx.jsx)("div", {
        ref: Yx,
        className: "SettingBoxGroup HudElementList",
        children: yx.j.filter((xx => gx.has(xx.id) && (vx || !(0, Lx.P)(xx.id)))).map((gx => {
          const Zx = (0, Lx.F)(Ux, gx.id),
            Px = (0, Lx.t)(Ux, gx.id),
            Yx = gx.id === bx,
            hx = gx.scale && !Nx,
            nx = sx(gx.id, Yx);
          return (0, qx.jsxs)("div", {
            "data-hud-row": gx.id,
            className: fx()("SettingBox HudElementRow", {
              Open: Yx,
              Hidden: Px,
              Child: void 0 !== gx.parent,
              Grandchild: (0, yx.v)(gx.id).length > 1
            }),
            children: [(0, qx.jsxs)("div", {
              className: "HudElementRowHead",
              children: [(0, qx.jsx)("button", {
                type: "button",
                className: "HudElementRowName",
                "aria-expanded": hx ? Yx : void 0,
                onClick: () => {
                  Fx(gx.id)
                },
                children: (0, qx.jsxs)("span", {
                  className: "HudElementRowLabel",
                  children: [(0, yx.A)(gx.id, ax, px, wx), gx.scale && 1 !== Zx[2] && !(Yx && hx) && (0, qx.jsxs)(qx.Fragment, {
                    children: [" ", (0, qx.jsx)("span", {
                      className: "HudElementRowSize",
                      children: vg(Zx[2])
                    })]
                  }), hx && (0, qx.jsxs)(qx.Fragment, {
                    children: [" ", (0, qx.jsx)("span", {
                      className: "HudElementRowChevron",
                      children: "\u25be"
                    })]
                  })]
                })
              }), (0, qx.jsx)(Kx, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: gx.id,
                actionButtons: ax,
                keyNames: wx,
                locked: lx.has(gx.id),
                lockable: Ix(gx.id),
                onLocked: cx
              }), "menu" === gx.id && (0, qx.jsx)(Wx, {
                className: "HudElementRowIcon",
                open: vx,
                name: (0, yx.A)(gx.id, ax, px, wx),
                onToggle: dx
              }), "menu" !== gx.id && (0, qx.jsx)(Jx, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: gx.id,
                elements: Ux,
                actionButtons: ax,
                keyNames: wx,
                onHidden: zx
              }), (0, qx.jsx)(Qx, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                onlyWhenMoved: !0,
                locked: lx.has(gx.id),
                id: gx.id,
                elements: Ux,
                actionButtons: ax,
                keyNames: wx,
                onReset: kx
              })]
            }), Yx && hx && (0, qx.jsx)(dg, {
              info: gx,
              tuple: Zx,
              props: xx
            }), nx && (0, qx.jsx)("div", {
              className: "HudElementNote",
              children: nx
            })]
          }, gx.id)
        }))
      })
    }

    function qg(xx) {
      let {
        preview: px,
        quick: gx,
        onFullScreen: Ux,
        resting: bx,
        onSidePanel: Fx
      } = xx;
      const {
        t: fx
      } = (0, Zx.D)(), kx = kg(), sx = (0, Px.useRef)(null), {
        width: ax
      } = (0, rx.c)(sx), wx = Math.floor(kx.width * Math.min(1, px.maxHeight / kx.height)), Nx = ax - wx - 12, lx = Nx >= 130, Ix = ax > 0;
      (0, Px.useEffect)((() => {
        Ix && Fx(lx)
      }), [Ix, lx, Fx]);
      const cx = (0, mx.v)(lx ? wx : ax, kx.width, kx.height, px.maxHeight),
        vx = bx ? (0, qx.jsx)("div", {
          className: "HudPreviewResting",
          style: {
            height: kx.height * cx
          }
        }) : (0, qx.jsx)(sg, {
          ...px
        }),
        dx = xx => (0, qx.jsxs)(zx.S, {
          className: "HudLayoutFullScreenButton",
          ariaLabel: fx("hudLayout:fullScreen"),
          analyticsClick: {
            id: "hud_layout.full_screen"
          },
          onClick: Ux,
          children: [(0, qx.jsx)(Xx.b, {
            name: "expand"
          }), xx && (0, qx.jsx)("span", {
            children: fx("hudLayout:fullScreen")
          })]
        });
      return (0, qx.jsxs)("div", {
        ref: sx,
        className: "SettingBox HudLayoutPreviewBox",
        children: [ax > 0 && lx && (0, qx.jsxs)("div", {
          className: "HudLayoutPreviewRow",
          children: [(0, qx.jsx)("div", {
            style: {
              width: wx
            },
            children: vx
          }), (0, qx.jsx)("div", {
            className: "HudLayoutSidePanel",
            children: (0, qx.jsx)(qp, {
              selected: px.selected,
              ...gx,
              joystickFixed: px.joystickFixed,
              extra: dx(!px.selected || Nx >= 278)
            })
          })]
        }), ax > 0 && !lx && (0, qx.jsxs)(qx.Fragment, {
          children: [vx, (0, qx.jsx)("div", {
            className: "HudLayoutCornerButton",
            children: dx(!1)
          })]
        })]
      })
    }
    var hg = gx(5970),
      ng = gx(3925),
      og = gx(3866);
    const Lg = xx => {
      const px = Rx.s * ("sides" === xx ? window.innerWidth : window.innerHeight);
      return Math.min(64, 2 * Math.floor(px / 2))
    };

    function Tg(xx, px, gx) {
      const [Zx, Px, Ux, bx] = xx;
      return "sides" === px ? [Zx, gx, Ux, gx] : [gx, Px, gx, bx]
    }
    const Cg = [null, null, null, null],
      Hg = xx => `${xx}px`;

    function Bg(xx) {
      let {
        safe: px,
        onPreview: gx,
        onCommit: Ux
      } = xx;
      const {
        t: bx
      } = (0, Zx.D)(), Fx = (0, Rx.z)(null !== px && void 0 !== px ? px : Cg, window.innerWidth, window.innerHeight, Qp(document).map(Math.round)), fx = (0, Px.useRef)(null !== px && void 0 !== px ? px : Cg);
      fx.current = null !== px && void 0 !== px ? px : Cg;
      const kx = xx => {
        const px = Math.min(Lg(xx), "sides" === xx ? Math.max(Fx[1], Fx[3]) : Math.max(Fx[0], Fx[2]));
        return (0, qx.jsx)(wx.h, {
          name: bx("sides" === xx ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
          min: 0,
          max: Lg(xx),
          step: 2,
          initValue: px,
          format: Hg,
          onChange: px => {
            gx(Tg(fx.current, xx, px))
          },
          onChangeComplete: Zx => {
            if (Zx === px) return void gx(fx.current);
            const Px = Tg(fx.current, xx, Zx);
            fx.current = Px, Ux(Px), (0, nx.reportAnalyticsClick)({
              id: "hud_layout.safe_zone",
              value: xx
            })
          }
        })
      };
      return (0, qx.jsxs)("div", {
        className: "SettingBoxGroup HudSafeZone",
        children: [(0, qx.jsxs)("div", {
          className: "SettingBox HudSafeZoneHeader",
          children: [(0, qx.jsx)("div", {
            children: bx("hudLayout:safeZone")
          }), (0, qx.jsx)(zx.S, {
            active: null === px,
            pressed: null === px,
            onClick: () => {
              Ux(null)
            },
            children: bx("hudLayout:safeZoneAuto")
          })]
        }), kx("sides"), kx("ends")]
      })
    }
    const eg = {
      cluster: "hudLayout:clusterNote",
      inventory: "hudLayout:inventoryNote",
      menu: "hudLayout:menuNote",
      arrows: "hudLayout:arrowsNote",
      sprint: "hudLayout:sprintNote",
      effects: "hudLayout:effectsNote",
      zoom: "hudLayout:zoomNote",
      drop: "hudLayout:dropNote"
    };

    function Xg() {
      const {
        t: xx
      } = (0, Zx.D)(), px = (0, Lx.gb)(), {
        clientEscMenuOptions: gx
      } = (0, kx.p)(["clientEscMenuOptions"]), Ux = (0, Tx.f)(), bx = px.hudLayouts[Ux], [Fx, fx] = (0, Px.useState)(null), {
        rowIconsOpen: sx,
        onRowIconsOpen: ax,
        select: Nx
      } = function(xx, px) {
        const [gx, Zx] = (0, Px.useState)((() => Lx.H.some((px => void 0 !== xx.hudElements[px] || xx.hudLocked.includes(px))))), Ux = (0, Px.useCallback)((xx => {
          px(xx), (0, Lx.P)(xx) && Zx(!0)
        }), [px]);
        return {
          rowIconsOpen: gx,
          onRowIconsOpen: Zx,
          select: Ux
        }
      }(bx, fx), [lx, Ix] = (0, Px.useState)([]), [cx, vx] = (0, Px.useState)(null), [dx, Yx] = dp(), hx = (0, Px.useCallback)(((xx, px, gx) => {
        Ix(px), Yx(gx);
        const Zx = Object.keys(xx);
        vx((xx => (null === xx || void 0 === xx ? void 0 : xx.size) === Zx.length && Zx.every((px => xx.has(px))) ? xx : new Set(Zx)))
      }), [Yx]), {
        gameState: ox
      } = (0, kx.p)(["gameState"]), Cx = (0, ng.h)(), Bx = (0, og.n)(), [ex] = (0, Px.useState)((() => {
        var xx, px, gx, Zx;
        return "inGame" === ox ? (0, pp.w)(document, Cx, {
          rightOfCamera: null !== (xx = null === (px = Bx.rightOfCamera) || void 0 === px ? void 0 : px.icon) && void 0 !== xx ? xx : null,
          leftEnd: null !== (gx = null === (Zx = Bx.leftEnd) || void 0 === Zx ? void 0 : Zx.icon) && void 0 !== gx ? gx : null
        }) : pp.d
      })), Xx = (0, Px.useRef)(null), Dx = (0, Px.useRef)(null), Jx = function(xx) {
        const [px, gx] = (0, Px.useState)((() => .4 * window.innerHeight));
        return (0, Px.useLayoutEffect)((() => {
          var px;
          const Zx = null === (px = xx.current) || void 0 === px ? void 0 : px.closest(".SettingsMenuRight");
          if (!Zx) return;
          const Px = () => {
            const xx = Zx.clientHeight < yg ? .4 : .5;
            gx(Math.max(80, Zx.clientHeight * xx - 24))
          };
          Px();
          const Ux = new ResizeObserver(Px);
          return Ux.observe(Zx), () => {
            Ux.disconnect()
          }
        }), [xx]), px
      }(Dx), Qx = (0, hg.v)(gx.joystickMode), Kx = gx.touchActionButtons, Wx = (0, Px.useMemo)((() => (0, pp.t)(ex, Kx)), [ex, Kx]), tx = (0, Px.useMemo)((() => new Set((0, pp.r)(ex, Kx).map((xx => pp.e[xx])))), [ex, Kx]);
      (0, Px.useEffect)((() => {
        (0, nx.reportAnalyticsClick)({
          id: "hud_layout.open"
        })
      }), []);
      const [Ox, Vx] = (0, Px.useState)(!1), [Sx, ux] = (0, Px.useState)(!1), ix = (0, Px.useRef)(null);
      (0, ag.c)(ix, !Sx);
      const [rx, mx] = (0, Px.useState)(!1), Ex = (0, Px.useCallback)((() => {
        mx(!1)
      }), []), Rx = (0, Px.useMemo)((() => new Set(bx.hudLocked)), [bx.hudLocked]), Ax = xx => {
        var px, gx;
        const Zx = (0, Lx.q)(),
          Px = xx(Zx);
        (0, Lx.ab)(null !== (px = null === (gx = Xx.current) || void 0 === gx ? void 0 : gx.keepLocks(Zx, Px)) && void 0 !== px ? px : Px)
      }, xp = (xx, px) => {
        Ax((gx => (0, Lx.kb)(gx, Ux, xx, px)))
      }, gp = (xx, px, gx) => {
        xp(xx, {
          dx: px,
          dy: gx
        }), (0, nx.reportAnalyticsClick)({
          id: "hud_layout.edit",
          value: `move:${xx}`
        })
      }, Zp = (xx, px) => {
        Ax((gx => (0, Lx.ob)(gx, Ux, xx, px)))
      }, Pp = xx => {
        const px = yx.i[xx];
        return (px.move || px.scale) && ("joystick" !== xx || Qx) && !(0, jx.A)(xx, bx.hudElements[xx])
      }, Up = xx => yx.i[xx].move && ("joystick" !== xx || Qx) && !Rx.has(xx), bp = new Set(yx.j.map((xx => xx.id)).filter((xx => {
        const px = (0, Lx.P)(xx) && !ex.rowIcons.includes(xx) || Lx.x[xx].hiddenByDefault && !(0, pp.p)(ex, xx);
        return null === cx || cx.has(xx) || (0, Lx.t)(bx.hudElements, xx) && !px
      }))), Fp = {
        present: bp,
        actionButtons: Kx,
        keyNames: Wx,
        scaleCaps: dx,
        sizeBesidePreview: Ox,
        elements: bx.hudElements,
        selected: Fx,
        onSelect: Nx,
        rowIconsOpen: sx,
        onRowIconsOpen: ax,
        onScalePreview: (xx, px) => {
          var gx;
          null === (gx = Xx.current) || void 0 === gx || gx.setScale(xx, px)
        },
        onScale: (xx, px) => {
          xp(xx, {
            scale: px
          }), (0, nx.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `size:${xx}`
          })
        },
        onHidden: (xx, px) => {
          xp(xx, {
            hidden: px
          }), (0, nx.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `${px?"hide":"show"}:${xx}`
          })
        },
        onReset: xx => {
          xp(xx, Lx.e)
        },
        locked: Rx,
        lockable: Pp,
        onLocked: Zp,
        note: (px, gx) => {
          const Zx = gx && lx.length > 0 ? xx("hudLayout:overlapsNote", {
            names: (0, yx.y)(lx, Kx, xx, Wx)
          }) : null;
          if (gx && Mx(px, Qx)) return (0, qx.jsxs)(qx.Fragment, {
            children: [Zx && (0, qx.jsx)("span", {
              children: Zx
            }), (0, qx.jsx)("span", {
              children: xx("hudLayout:floatingJoystickNote")
            }), !Ox && (0, qx.jsx)(Gx, {})]
          });
          if (Zx) return Zx;
          const Px = gx && Rx.has(px) ? xx("hudLayout:lockedNote") : null,
            Ux = gx && tx.has(px) ? xx("hudLayout:contextSlotNote") : null;
          if (Px || Ux) return (0, qx.jsxs)(qx.Fragment, {
            children: [Px && (0, qx.jsx)("span", {
              children: Px
            }), Ux && (0, qx.jsx)("span", {
              children: Ux
            })]
          });
          if (gx && (0, jx.A)(px, bx.hudElements[px]) && Up(px)) return xx("hudLayout:rowIconNote");
          const Fx = eg[px];
          return gx && Fx ? xx(Fx) : (0, yx.B)(px) && (0, Lx.t)(bx.hudElements, px) ? xx("hudLayout:inventoryHiddenNote", {
            name: (0, yx.A)(px, Kx, xx, Wx)
          }) : null
        }
      };
      return (0, qx.jsxs)("div", {
        ref: Dx,
        className: "HudLayoutSettings",
        children: [(0, qx.jsxs)("div", {
          ref: ix,
          className: "HudLayoutBody",
          children: [(0, qx.jsx)("div", {
            className: "HudLayoutOrientation",
            children: xx("landscape" === Ux ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
          }), (0, qx.jsx)(qg, {
            preview: {
              layout: px,
              orientation: Ux,
              selected: Fx,
              onSelect: Nx,
              onMove: gp,
              canMove: Up,
              actionButtons: Kx,
              joystickFixed: Qx,
              presence: ex,
              keyNames: Wx,
              maxHeight: Jx,
              apiRef: Xx,
              onMeasured: hx,
              onReady: ux,
              lockable: Pp
            },
            quick: {
              layout: bx,
              actionButtons: Kx,
              keyNames: Wx,
              scaleCaps: dx,
              overlaps: lx,
              onScale: Fp.onScale,
              onHidden: Fp.onHidden,
              onReset: Fp.onReset,
              locked: Rx,
              lockable: Pp,
              onLocked: Zp
            },
            onFullScreen: () => {
              mx(!0)
            },
            resting: rx,
            onSidePanel: Vx
          }), rx && (0, qx.jsx)(Ng, {
            layout: px,
            orientation: Ux,
            selected: Fx,
            onSelect: Nx,
            onMove: gp,
            canMove: Up,
            actionButtons: Kx,
            joystickFixed: Qx,
            presence: ex,
            keyNames: Wx,
            onScale: Fp.onScale,
            onHidden: Fp.onHidden,
            onReset: Fp.onReset,
            locked: Rx,
            lockable: Pp,
            onLocked: Zp,
            apiRef: Xx,
            onClose: Ex
          }), (0, qx.jsx)(Bg, {
            safe: bx.hudSafe,
            onCommit: xx => {
              Ax((px => (0, Lx.sb)(px, Ux, xx)))
            },
            onPreview: xx => {
              var px;
              null === (px = Xx.current) || void 0 === px || px.setSafe(xx)
            }
          }), (0, qx.jsx)(wx.b, {
            label: xx("hudLayout:snapCentre"),
            checked: px.hudSnapCentre,
            onClick: xx => {
              (0, Lx.$)(xx)
            },
            circleInfoText: xx("hudLayout:snapCentreInfo")
          }), (0, qx.jsx)(Yg, {
            ...Fp
          }), (0, qx.jsx)(wx.f, {
            label: xx("hudLayout:shape"),
            options: Lx.K.map((px => ({
              value: px,
              label: xx(`hudLayout:shape_${px}`)
            }))),
            value: px.hudShape,
            onChange: xx => {
              Ax((px => ({
                ...px,
                hudShape: xx
              }))), (0, nx.reportAnalyticsClick)({
                id: "hud_layout.shape",
                value: xx
              })
            }
          }), (0, qx.jsx)(wx.h, {
            name: xx("hudLayout:opacity"),
            min: Lx.i,
            max: 1,
            step: .05,
            initValue: px.hudKeyOpacity,
            format: xx => `${Math.round(100*xx)}%`,
            circleInfoText: xx("hudLayout:opacityInfo"),
            onChange: xx => {
              var px;
              null === (px = Xx.current) || void 0 === px || px.setKeyStyle({
                hudKeyOpacity: xx
              })
            },
            onChangeComplete: xx => {
              (0, Lx.X)(xx), (0, nx.reportAnalyticsClick)({
                id: "hud_layout.edit",
                value: "opacity"
              })
            }
          }), (0, qx.jsx)(cg, {
            colour: px.hudKeyColour,
            previewApi: Xx
          })]
        }), (0, qx.jsx)(zx.L, {
          className: "HudLayoutResetAll",
          analyticsClick: {
            id: "hud_layout.reset_all"
          },
          onClick: () => {
            !async function() {
              const xx = Hx.NotificationProvider.showPromptPopup({
                title: "hudLayout:resetAllTitle",
                subtitle: "hudLayout:resetAllSubtitle",
                confirmText: "hudLayout:resetAllConfirm",
                cancelText: "general:cancel",
                destructive: !0
              });
              !0 === await xx.getResult() && (0, Lx.R)()
            }()
          },
          children: xx("hudLayout:resetAll")
        })]
      })
    }
    const yg = 350;
    const Dg = [function() {
      const {
        t: xx
      } = (0, Zx.D)(), [px, gx] = (0, Px.useState)(!1), Ux = (0, Px.useRef)(null);
      return (0, Px.useEffect)((() => {
        var xx;
        px && (null === (xx = Ux.current) || void 0 === xx || xx.scrollIntoView({
          block: "start",
          behavior: "smooth"
        }))
      }), [px]), (0, qx.jsxs)("div", {
        className: "HudLayoutSection",
        children: [(0, qx.jsx)(Bx.b, {
          ref: Ux,
          icon: "arrows-up-down-left-right",
          title: xx("hudLayout:title"),
          sub: xx("hudLayout:entrySub"),
          expanded: px,
          onClick: () => {
            gx(!px)
          }
        }), px && (0, qx.jsx)(Xg, {})]
      })
    }, function() {
      const {
        t: xx
      } = (0, Zx.D)(), {
        gameState: px
      } = (0, kx.p)(["gameState"]), gx = (0, ox.j)((0, Nx.p)("runningSpeed"), (0, Nx.p)("walkingSpeed")), Px = !(0, Lx.t)((0, Tx.e)().hudElements, "sprint");
      return "inGame" !== px || gx ? (0, qx.jsx)(wx.b, {
        label: xx("touchSettings:sprintKey"),
        checked: Px,
        onClick: xx => {
          (0, Lx.T)("sprint", !xx), (0, nx.reportAnalyticsClick)({
            id: "touch_settings.sprint_key",
            value: xx ? "show" : "hide"
          })
        },
        circleInfoText: xx("touchSettings:sprintKeyInfo")
      }) : null
    }, function() {
      const {
        t: xx
      } = (0, Zx.D)(), {
        joystickMode: px,
        touchSpeedCurve: gx,
        autorun: Px,
        jumpLock: Ux,
        touchEdgeGuard: bx
      } = (0, kx.p)(["clientEscMenuOptions"]).clientEscMenuOptions;
      return (0, qx.jsxs)(qx.Fragment, {
        children: [(0, qx.jsx)(wx.f, {
          label: xx("settingsMenu:joystick"),
          options: Yx.wb.map((px => ({
            value: px,
            label: xx(hx[px])
          }))),
          value: px,
          onChange: xx => {
            kx.e.setClientEscMenuOptions({
              joystickMode: xx
            })
          },
          circleInfoText: xx("settingsMenu:joystickInfo")
        }), (0, qx.jsx)(wx.b, {
          label: xx("settingsMenu:preciseWalking"),
          checked: gx,
          onClick: xx => {
            kx.e.setClientEscMenuOptions({
              touchSpeedCurve: xx
            })
          },
          circleInfoText: xx("settingsMenu:preciseWalkingInfo")
        }), (0, qx.jsx)(wx.b, {
          label: xx("settingsMenu:autoRun"),
          checked: Px,
          onClick: xx => {
            kx.e.setClientEscMenuOptions({
              autorun: xx
            })
          },
          circleInfoText: xx("settingsMenu:autoRunInfo")
        }), (0, qx.jsx)(wx.b, {
          label: xx("settingsMenu:jumpLock"),
          checked: Ux,
          onClick: xx => {
            kx.e.setClientEscMenuOptions({
              jumpLock: xx
            })
          },
          circleInfoText: xx("settingsMenu:jumpLockInfo")
        }), (0, qx.jsx)(wx.b, {
          label: xx("touchSettings:stopAtEdges"),
          checked: bx,
          onClick: xx => {
            kx.e.setClientEscMenuOptions({
              touchEdgeGuard: xx
            })
          },
          circleInfoText: xx("touchSettings:stopAtEdgesInfo")
        })]
      })
    }, function() {
      return (0, qx.jsx)(dx.c, {})
    }, function() {
      const {
        t: xx
      } = (0, Zx.D)(), {
        clientEscMenuOptions: px
      } = (0, kx.p)(["clientEscMenuOptions"]);
      return (0, Cx.d)() ? (0, qx.jsx)(wx.b, {
        label: xx("settingsMenu:vibration"),
        checked: px.vibration,
        onClick: xx => {
          kx.e.setClientEscMenuOptions({
            vibration: xx
          })
        },
        circleInfoText: xx("settingsMenu:vibrationInfo")
      }) : null
    }];

    function Jg() {
      return (0, qx.jsx)(qx.Fragment, {
        children: Dg.map(((xx, px) => (0, qx.jsx)(xx, {}, px)))
      })
    }
    var Qg = gx(11133),
      Kg = gx(11131),
      Wg = gx(2074);

    function tg() {
      const {
        t: xx
      } = (0, Zx.D)(), px = (0, Qg.p)(), gx = Kg.e.filter((xx => void 0 !== px[xx])).length;
      return (0, qx.jsx)("div", {
        className: "ControlsContainer QuickChatPhrasesSection",
        children: (0, qx.jsxs)(Gg, {
          title: xx("quickChat:settingsTitle"),
          defaultOpen: !1,
          children: [Kg.e.map(((xx, gx) => (0, qx.jsx)(Og, {
            phraseKey: xx,
            number: gx + 1,
            custom: px[xx]
          }, xx))), gx > 1 && (0, qx.jsx)(zx.L, {
            className: "QuickChatPhrasesResetAll",
            onClick: Qg.h,
            children: xx("quickChat:resetAll")
          })]
        })
      })
    }

    function Og(xx) {
      let {
        phraseKey: px,
        number: gx,
        custom: Ux
      } = xx;
      const {
        t: bx
      } = (0, Zx.D)(), Fx = bx(px), fx = null !== Ux && void 0 !== Ux ? Ux : Fx, kx = (0, Px.useRef)(null);
      return (0, Px.useEffect)((() => {
        const xx = kx.current;
        return () => {
          var gx;
          xx && (null !== (gx = (0, Qg.d)()[px]) && void 0 !== gx ? gx : Fx) === fx && (0, Qg.l)(px, xx.value, Fx)
        }
      }), [px, Fx, fx]), (0, qx.jsxs)("div", {
        className: "ControlRow QuickChatPhraseRow",
        children: [(0, qx.jsx)(Wg.d, {
          domRef: kx,
          className: "QuickChatPhraseInput",
          defaultValue: fx,
          maxLength: xp.xd,
          ariaLabel: bx("quickChat:phraseNumber", {
            number: gx
          }),
          onEnter: () => {
            var xx;
            null === (xx = kx.current) || void 0 === xx || xx.blur()
          },
          onBlur: () => {
            var xx;
            const gx = kx.current;
            gx && ((0, Qg.l)(px, gx.value, Fx), gx.value = null !== (xx = (0, Qg.d)()[px]) && void 0 !== xx ? xx : Fx)
          }
        }, fx), (0, qx.jsx)(zx.S, {
          className: "QuickChatPhraseReset",
          disabled: void 0 === Ux,
          ariaLabel: bx("quickChat:resetPhrase", {
            number: gx
          }),
          onClick: () => {
            (0, Qg.k)(px)
          },
          children: (0, qx.jsx)(Xx.b, {
            name: "rotate-left"
          })
        })]
      })
    }
    var Vg = gx(5878);

    function Mg() {
      const {
        t: xx
      } = (0, Zx.D)(), {
        isTouchScreen: px,
        clientEscMenuOptions: gx,
        gameState: bx
      } = (0, kx.p)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), Fx = (0, Nx.p)("ezBridging"), fx = (0, Nx.p)("ezTowering"), Ix = "inGame" !== bx || !0 === Fx, cx = (0, lx.f)(), dx = null !== cx && ("inGame" !== bx || !0 === fx), [, Yx] = (0, Px.useReducer)((xx => xx + 1), 0), hx = (0, vx.f)(), [nx, ox] = (0, Px.useState)(Vg.i);
      return (0, qx.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [hx && (0, qx.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, qx.jsx)("div", {
            children: xx("controller:settingsControlsNote")
          }), (0, qx.jsx)(zx.S, {
            onClick: () => {
              kx.e.set({
                openSettingsCategory: "controller"
              })
            },
            children: xx("controller:settingsOpenController")
          })]
        }), (0, sx.isTouchscreen)() && !(0, sx.isMobile)() ? (0, qx.jsx)(qx.Fragment, {
          children: (0, qx.jsx)(wx.b, {
            label: xx("settingsMenu:useTouchControls"),
            checked: nx,
            onClick: xx => {
              (0, Vg.e)(xx), ox(xx)
            }
          })
        }) : null, px && (0, qx.jsx)(Jg, {}), (px || hx) && (0, qx.jsx)(tg, {}), Ix && (0, qx.jsx)(wx.b, {
          label: xx("settingsMenu:ezBridging"),
          checked: gx.ezBridging,
          onClick: xx => {
            kx.e.setClientEscMenuOptions({
              ezBridging: xx
            })
          },
          circleInfoText: xx("settingsMenu:ezBridgingInfo")
        }), dx && (0, qx.jsx)(wx.b, {
          label: xx("settingsMenu:ezTowering"),
          checked: gx.ezTowering,
          onClick: xx => {
            kx.e.setClientEscMenuOptions({
              ezTowering: xx
            })
          },
          circleInfoText: xx("jump" === cx ? "ezTowering:jumpInfo" : "settingsMenu:ezToweringInfo")
        }), (0, qx.jsx)(wx.b, {
          label: xx("settingsMenu:crouchToggle"),
          checked: gx.crouchIsToggle,
          onClick: xx => {
            kx.e.setClientEscMenuOptions({
              crouchIsToggle: xx
            })
          },
          circleInfoText: xx("settingsMenu:crouchToggleInfo")
        }), (0, qx.jsx)(wx.b, {
          label: xx("settingsMenu:hideUiToggle"),
          checked: gx.hideUiIsToggle,
          onClick: xx => {
            kx.e.setClientEscMenuOptions({
              hideUiIsToggle: xx
            })
          },
          circleInfoText: xx("settingsMenu:hideUiToggleInfo")
        }), "mouseOnly" !== (0, ax.d)() && (0, qx.jsx)(wx.h, {
          name: xx("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: gx.touchscreenSensitivity,
          onChange: xx => {
            kx.e.setClientEscMenuOptions({
              touchscreenSensitivity: xx
            })
          }
        }), !(0, sx.isMobile)() && (0, qx.jsx)(wx.h, {
          name: xx("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: gx.mouseSensitivity,
          onChange: xx => {
            kx.e.setClientEscMenuOptions({
              mouseSensitivity: xx
            })
          }
        }), !(0, sx.isMobile)() && (0, qx.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, qx.jsx)("div", {
            className: "SliderText",
            children: xx("settingsMenu:keyBindings")
          }), Ux.e.map((px => (0, qx.jsx)(Gg, {
            title: xx(px.name.translationKey, px.name.params),
            defaultOpen: Ux.h.has(px.id),
            children: px.actions.map((xx => (0, qx.jsx)(Sg, {
              noaAction: xx,
              forceUpdate: Yx,
              clashesWith: px.clashesWith,
              showPadGlyph: hx
            }, xx)))
          }, px.name.translationKey))), (0, qx.jsx)(zx.L, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, Ux.E)(), Yx()
            },
            children: xx("controls:resetBindings")
          })]
        })]
      })
    }

    function Gg(xx) {
      let {
        title: px,
        defaultOpen: gx,
        children: Zx
      } = xx;
      const [Ux, bx] = (0, Px.useState)(gx);
      return (0, qx.jsxs)("div", {
        className: fx()("ControlsSection", {
          Collapsed: !Ux
        }),
        children: [(0, qx.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            bx(!Ux)
          },
          children: [(0, qx.jsx)("div", {
            className: "ControlsSectionTitle",
            children: px
          }), (0, qx.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), Ux && (0, qx.jsx)("div", {
          className: "ControlsSectionRows",
          children: Zx
        })]
      })
    }

    function Sg(xx) {
      let {
        noaAction: px,
        forceUpdate: gx,
        clashesWith: Fx,
        showPadGlyph: kx
      } = xx;
      const {
        t: sx
      } = (0, Zx.D)(), ax = (0, cx.e)(px), [wx, Nx] = (0, Px.useState)(!1), [lx, vx] = (0, Px.useState)("controls:clickToEnterNewBinding"), [dx, Yx] = (0, Px.useState)(null), [hx, nx] = (0, Px.useState)(null), ox = (0, Px.useRef)(null);
      (0, Px.useEffect)((() => {
        wx && ox.current && ox.current.focus()
      }), [wx]);
      const Lx = Ux.r[px].filter((xx => bx.h[xx]));
      let Tx = null;
      const Cx = [],
        Hx = Fx.flatMap((xx => {
          var px, gx;
          return null !== (px = null === (gx = Ux.e.find((px => px.id === xx))) || void 0 === gx ? void 0 : gx.actions) && void 0 !== px ? px : []
        }));
      for (const Zx of Hx) {
        if (Zx === px) continue;
        const xx = Ux.r[Zx];
        for (const px of xx) Lx.includes(px) && Cx.push(sx(Ux.v[Zx].translationKey, Ux.v[Zx].params))
      }
      Cx.length > 0 && (Tx = sx("controls:sharedBindingsWarning") + " ", Tx += Cx.join(", "));
      const Bx = () => {
          Nx(!1), Yx(null), vx("controls:clickToEnterNewBinding"), nx(null)
        },
        ex = () => "BindingInput_" + px;
      return (0, qx.jsxs)("div", {
        className: fx()("ControlRow", {
          WarningBorder: null !== Tx
        }),
        children: [(0, qx.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, qx.jsxs)("div", {
            className: "ControlName",
            children: [sx(Ux.v[px].translationKey, Ux.v[px].params), kx && ax && (0, qx.jsx)(Ix.d, {
              glyph: ax,
              className: "ControlPadGlyph"
            })]
          }), (0, qx.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, qx.jsxs)("div", {
              className: "ControlBindingsList",
              children: [Lx.map((xx => (0, qx.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, qx.jsx)("div", {
                  children: (0, Ux.m)(xx)
                }), (0, qx.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const Zx = (0, Ux.y)(px, xx);
                    Zx.isError() ? nx(Zx.asError().message) : nx(null), gx()
                  },
                  children: "\xd7"
                })]
              }, xx))), !wx && (0, qx.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                onClick: () => {
                  Nx(!0), nx(null)
                },
                children: (0, qx.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), wx && (0, qx.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, qx.jsxs)("div", {
                className: "InputContainer",
                children: [(0, qx.jsx)("div", {
                  className: "InputOverlay",
                  children: dx ? (0, Ux.m)(dx) : (0, qx.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: sx(lx)
                  })
                }), (0, qx.jsx)("input", {
                  ref: ox,
                  id: ex(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: xx => {
                    if ("Escape" === xx.code) return Bx(), xx.preventDefault(), void xx.stopPropagation();
                    const px = xx.code;
                    bx.c.includes(px) ? (nx(null), Yx(px)) : (nx("controls:keyIsReserved"), Yx(null)), xx.preventDefault(), xx.stopPropagation()
                  },
                  onMouseDown: xx => {
                    const px = "Mouse" + (xx.button + 1);
                    document.activeElement && document.activeElement.id === ex() ? bx.c.includes(px) ? (nx(null), Yx(px)) : (nx("controls:keyIsReserved"), Yx(null)) : vx("controls:enterNewBinding"), xx.stopPropagation()
                  },
                  onBlur: () => {
                    vx("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, qx.jsx)(zx.g, {
                onPointerDown: xx => {
                  xx.preventDefault()
                },
                onClick: () => {
                  (0, Ux.c)(px, dx), gx(), Bx()
                },
                className: "ControlBindingAddButton",
                disabled: null === dx,
                children: sx("general:add")
              }), (0, qx.jsx)("div", {
                className: "ControlBindingAddCancel",
                onClick: () => {
                  Bx()
                },
                children: "\xd7"
              })]
            }), hx && (0, qx.jsx)("div", {
              className: "ControlBindingError",
              children: sx(hx)
            })]
          })]
        }), Tx && (0, qx.jsx)("div", {
          className: "ControlRowWarning",
          children: Tx
        })]
      })
    }
  },
  11234: (xx, px, gx) => {
    gx.d(px, {
      b: () => bx
    });
    var Zx = gx(74),
      Px = gx(1693),
      Ux = gx(1526);
    const bx = (0, Zx.forwardRef)((function(xx, px) {
      let {
        icon: gx,
        title: Zx,
        sub: bx,
        expanded: Fx,
        onClick: fx
      } = xx;
      return (0, Ux.jsxs)("button", {
        ref: px,
        type: "button",
        className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
        "aria-expanded": Fx,
        onClick: fx,
        children: [(0, Ux.jsx)(Px.b, {
          name: gx,
          className: "FeaturedSettingsEntryIcon"
        }), (0, Ux.jsxs)("span", {
          className: "FeaturedSettingsEntryText",
          children: [(0, Ux.jsx)("span", {
            className: "FeaturedSettingsEntryTitle",
            children: Zx
          }), (0, Ux.jsx)("span", {
            className: "FeaturedSettingsEntrySub",
            children: bx
          })]
        }), (0, Ux.jsx)("span", {
          className: "FeaturedSettingsEntryChevron",
          children: "\u25be"
        })]
      })
    }))
  },
  11295: (xx, px, gx) => {
    gx.d(px, {
      d: () => bx
    });
    var Zx = gx(1352),
      Px = gx.n(Zx),
      Ux = gx(1526);

    function bx(xx) {
      let {
        label: px,
        value: gx,
        swatches: Zx,
        customLabel: bx,
        onChange: Fx
      } = xx;
      const fx = !Zx.some((xx => xx.colour === gx));
      return (0, Ux.jsxs)("div", {
        className: "SettingBox SettingsColourRow",
        children: [(0, Ux.jsx)("div", {
          className: "SliderText",
          children: px
        }), (0, Ux.jsxs)("div", {
          className: "SettingsSwatches",
          role: "radiogroup",
          "aria-label": px,
          children: [Zx.map((xx => (0, Ux.jsx)("button", {
            type: "button",
            role: "radio",
            "aria-checked": xx.colour === gx,
            "aria-label": xx.label,
            "data-pad-focusable": !0,
            className: Px()("SettingsSwatch", {
              Selected: xx.colour === gx
            }),
            style: {
              background: xx.colour
            },
            onClick: () => {
              Fx(xx.colour)
            }
          }, xx.colour))), (0, Ux.jsx)("label", {
            className: Px()("SettingsSwatch SettingsSwatchCustom", {
              Selected: fx
            }),
            style: fx ? {
              background: gx
            } : void 0,
            title: bx,
            "data-pad-focusable": !0,
            children: (0, Ux.jsx)("input", {
              type: "color",
              "aria-label": bx,
              value: gx,
              onChange: xx => {
                Fx(xx.target.value)
              }
            })
          })]
        })]
      })
    }
  },
  11287: (xx, px, gx) => {
    gx.d(px, {
      c: () => Px
    });
    var Zx = gx(74);

    function Px(xx, px) {
      (0, Zx.useEffect)((() => {
        var gx;
        null === (gx = xx.current) || void 0 === gx || gx.toggleAttribute("inert", px)
      }), [xx, px])
    }
  },
  11013: (xx, px, gx) => {
    gx.d(px, {
      d: () => cx,
      f: () => Ix,
      g: () => kx,
      i: () => vx,
      m: () => dx,
      o: () => ax
    });
    var Zx = gx(2064),
      Px = gx(2166);
    const Ux = xx => xx >= 56320 && xx <= 57343,
      bx = xx => xx >= 55296 && xx <= 56319,
      Fx = (xx, px) => px >= 2 && Ux(xx.charCodeAt(px - 1)) && bx(xx.charCodeAt(px - 2)) ? px - 2 : Math.max(0, px - 1),
      fx = (xx, px) => {
        let gx;
        var Zx, Px;
        return gx = xx.start !== xx.end ? px < 0 ? xx.start : xx.end : px < 0 ? Fx(xx.value, xx.start) : (Zx = xx.value, (Px = xx.start) + 1 < Zx.length && bx(Zx.charCodeAt(Px)) && Ux(Zx.charCodeAt(Px + 1)) ? Px + 2 : Math.min(Zx.length, Px + 1)), {
          value: xx.value,
          start: gx,
          end: gx
        }
      },
      zx = ["text", "search", "url", "email", "tel", "password", "number"],
      kx = xx => !(!(0, Px.c)(xx) || xx.isContentEditable || xx.hasAttribute("data-pad-no-osk")) && (xx instanceof HTMLTextAreaElement || xx instanceof HTMLInputElement && zx.includes(xx.type)),
      sx = xx => null !== xx.selectionStart,
      ax = xx => {
        var px, gx;
        const {
          value: Zx
        } = xx;
        return {
          value: Zx,
          start: null !== (px = xx.selectionStart) && void 0 !== px ? px : Zx.length,
          end: null !== (gx = xx.selectionEnd) && void 0 !== gx ? gx : Zx.length
        }
      },
      wx = (xx, px, gx) => {
        if (xx.readOnly) return;
        const Px = xx instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(Px, "value").set.call(xx, px.value), sx(xx) && xx.setSelectionRange(px.start, px.end), (0, Zx.f)(xx, new InputEvent("input", {
          bubbles: !0,
          inputType: gx
        }))
      };
    let Nx = !1;
    const lx = (xx, px) => !!document.execCommand(xx, !1, px) || (Nx || (Nx = !0, console.warn(`execCommand("${xx}") failed; the on-screen keyboard is setting the value directly`)), !1),
      Ix = (xx, px) => {
        lx("insertText", px) || wx(xx, function(xx, px) {
          let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
          const Zx = xx.value.slice(0, xx.start),
            Px = xx.value.slice(xx.end);
          let Ux = gx < 0 ? px.length : Math.max(0, gx - Zx.length - Px.length);
          Ux > 0 && Ux < px.length && bx(px.charCodeAt(Ux - 1)) && Ux--;
          const Fx = px.slice(0, Ux),
            fx = Zx.length + Fx.length;
          return {
            value: Zx + Fx + Px,
            start: fx,
            end: fx
          }
        }(ax(xx), px, xx.maxLength), "insertText")
      },
      cx = xx => {
        lx("delete") || wx(xx, (xx => {
          const px = xx.start === xx.end ? Fx(xx.value, xx.start) : xx.start;
          return {
            value: xx.value.slice(0, px) + xx.value.slice(xx.end),
            start: px,
            end: px
          }
        })(ax(xx)), "deleteContentBackward")
      },
      vx = (xx, px) => {
        if (!sx(xx)) return;
        const gx = fx(ax(xx), px);
        xx.setSelectionRange(gx.start, gx.end)
      },
      dx = xx => {
        sx(xx) && 0 === xx.selectionStart && 0 === xx.selectionEnd && xx.setSelectionRange(xx.value.length, xx.value.length)
      }
  },
  11187: (xx, px, gx) => {
    gx.d(px, {
      c: () => fx
    });
    var Zx = gx(24),
      Px = gx(2733),
      Ux = gx(1648),
      bx = gx(1715),
      Fx = gx(5768);
    const fx = async () => {
      if ((0, bx.j)()) {
        if (!0 !== await Ux.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            destructive: !0
          }).getResult() || "inGame" !== Zx.e.get("gameState")) return
      }
      const xx = await (0, Fx.c)();
      "stay" !== xx && "inGame" === Zx.e.get("gameState") && ("save" === xx && (0, Fx.h)(), (0, Px.f)())
    }
  },
  11193: (xx, px, gx) => {
    gx.d(px, {
      b: () => fx,
      d: () => Ux,
      g: () => bx,
      i: () => Px,
      l: () => Fx
    });
    var Zx = gx(2439);
    const Px = "controllerPadShopOpen",
      Ux = xx => Zx.v.includes(xx),
      bx = xx => Object.values(xx).some((xx => !1 !== xx.canBuy && !xx.isRewardedAd)),
      Fx = (xx, px, gx) => {
        var Zx, Px, bx, Fx;
        const fx = xx.filter((xx => !Ux(xx))),
          zx = null !== px && xx.includes(px) ? px : null;
        return null !== zx && !Ux(zx) && gx(zx) ? zx : null !== (Zx = null !== (Px = null !== (bx = null !== (Fx = fx.find(gx)) && void 0 !== Fx ? Fx : fx[0]) && void 0 !== bx ? bx : zx) && void 0 !== Px ? Px : xx[0]) && void 0 !== Zx ? Zx : null
      },
      fx = xx => xx.userInput || xx.isRewardedAd || "boolean" === typeof xx.isSelected ? null : JSON.stringify([xx.image, xx.cost, xx.currency, xx.amount, xx.customTitle, xx.buyButtonText, xx.description, xx.canBuy])
  },
  11210: (xx, px, gx) => {
    gx.d(px, {
      c: () => zx,
      f: () => kx
    });
    var Zx = gx(74),
      Px = gx(1764),
      Ux = gx(2404),
      bx = gx(1727),
      Fx = gx(1751),
      fx = gx(1526);
    const zx = () => {
        const xx = (0, bx.u)();
        if ((0, Zx.useEffect)((() => {
            (0, bx.l)()
          }), []), !xx) return null;
        const {
          ControllerCategory: px
        } = xx;
        return (0, fx.jsx)(Fx.d, {
          children: (0, fx.jsx)(px, {})
        })
      },
      kx = () => {
        var xx;
        const px = (0, bx.u)(),
          [, gx] = (0, Zx.useReducer)((xx => xx + 1), 0);
        return (0, Px.g)(Ux.b, gx), null !== (xx = null === px || void 0 === px ? void 0 : px.hasActivePad()) && void 0 !== xx && xx
      }
  },
  11007: (xx, px, gx) => {
    gx.d(px, {
      C: () => Tx,
      F: () => hx,
      J: () => nx,
      K: () => Ix,
      M: () => fx,
      O: () => kx,
      c: () => cx,
      e: () => Lx,
      i: () => qx,
      j: () => Yx,
      n: () => Nx,
      o: () => lx,
      s: () => ax,
      t: () => wx,
      x: () => ox,
      z: () => zx
    });
    var Zx = gx(32),
      Px = gx(2064),
      Ux = gx(11011),
      bx = gx(11013),
      Fx = gx(2810);
    const fx = xx => (0, bx.g)(xx),
      zx = xx => {
        const px = xx.getBoundingClientRect();
        return {
          x: px.left + px.width / 2,
          y: px.top + px.height / 2
        }
      },
      kx = (xx, px, gx) => ({
        bubbles: !0,
        cancelable: !0,
        composed: !0,
        view: window,
        clientX: xx.x,
        clientY: xx.y,
        screenX: xx.x,
        screenY: xx.y,
        button: px,
        buttons: gx,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: !0
      }),
      sx = (xx, px) => {
        (0, Px.f)(xx, px)
      },
      ax = function(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const Zx = 0 === gx ? 1 : 2;
        sx(xx, new PointerEvent("pointerdown", kx(px, gx, Zx))), sx(xx, new MouseEvent("mousedown", kx(px, gx, Zx)))
      },
      wx = function(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        sx(xx, new PointerEvent("pointerup", kx(px, gx, 0))), sx(xx, new MouseEvent("mouseup", kx(px, gx, 0)))
      },
      Nx = function(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        ax(xx, px, gx), wx(xx, px, gx), sx(xx, 0 === gx ? new MouseEvent("click", kx(px, 0, 0)) : new MouseEvent("contextmenu", kx(px, 2, 0)))
      },
      lx = function(xx, px, gx) {
        let {
          leaveBelow: Zx = null,
          enterBelow: Px = null
        } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        if (xx !== px) {
          if (null !== xx && void 0 !== xx && xx.isConnected) {
            const Px = {
              ...kx(gx, 0, 0),
              relatedTarget: px
            };
            sx(xx, new PointerEvent("pointerout", Px)), sx(xx, new MouseEvent("mouseout", Px));
            const Ux = xx => !!px && xx.contains(px) || !!Zx && xx.contains(Zx);
            for (let px = xx; px && !Ux(px); px = px.parentElement) sx(px, new PointerEvent("pointerleave", {
              ...Px,
              bubbles: !1
            })), sx(px, new MouseEvent("mouseleave", {
              ...Px,
              bubbles: !1
            }))
          }
          if (px) {
            const Zx = {
              ...kx(gx, 0, 0),
              relatedTarget: xx
            };
            sx(px, new PointerEvent("pointerover", Zx)), sx(px, new MouseEvent("mouseover", Zx));
            const Ux = [],
              bx = px => !(null === xx || void 0 === xx || !xx.isConnected) && px.contains(xx) || !!Px && px.contains(Px);
            for (let xx = px; xx && !bx(xx); xx = xx.parentElement) Ux.push(xx);
            for (const xx of Ux.reverse()) sx(xx, new PointerEvent("pointerenter", {
              ...Zx,
              bubbles: !1
            })), sx(xx, new MouseEvent("mouseenter", {
              ...Zx,
              bubbles: !1
            }));
            sx(px, new PointerEvent("pointermove", kx(gx, 0, 0))), sx(px, new MouseEvent("mousemove", kx(gx, 0, 0)))
          }
        } else px && (sx(px, new PointerEvent("pointermove", kx(gx, 0, 0))), sx(px, new MouseEvent("mousemove", kx(gx, 0, 0))))
      },
      Ix = xx => {
        Zx.m.Ak(Ux.c, xx)
      },
      cx = xx => {
        if (fx(xx)) return void Ix(xx);
        const px = xx.hasAttribute("data-pad-focusable") ? xx.querySelector("a[href]") : null,
          gx = null !== px && void 0 !== px ? px : xx;
        Nx(gx, zx(gx))
      },
      vx = ".Dropdown-root.is-open",
      dx = xx => {
        const px = xx.querySelector(".Dropdown-control");
        return cx(px), px
      },
      Yx = xx => {
        var px;
        const gx = null !== (px = xx.closest(vx)) && void 0 !== px ? px : xx.querySelector(vx);
        return gx ? dx(gx) : null
      },
      qx = xx => {
        for (const px of document.querySelectorAll(vx)) px.contains(xx) || dx(px)
      },
      hx = xx => null !== xx.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
      nx = xx => {
        const px = xx ? document.elementFromPoint(xx.x, xx.y) : null;
        return !(null === px || void 0 === px || !px.closest("[data-pad-repeat]"))
      },
      ox = xx => {
        var px;
        return null !== (px = [...xx.querySelectorAll("[data-pad-back]")].find(Fx.s)) && void 0 !== px ? px : null
      },
      Lx = xx => {
        const px = ox(xx);
        return !!px && (cx(px), !0)
      },
      Tx = xx => {
        var px, gx, Zx, Px;
        return null !== (px = null !== (gx = null !== (Zx = xx.getAttribute("data-pad-key")) && void 0 !== Zx ? Zx : xx.getAttribute("href")) && void 0 !== gx ? gx : null === (Px = xx.querySelector("a[href]")) || void 0 === Px ? void 0 : Px.getAttribute("href")) && void 0 !== px ? px : null
      }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);