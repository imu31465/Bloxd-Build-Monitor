export const id = 175;
export const ids = [175];
export const modules = {
  10352: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Jx
    });
    var rx = Ox(17),
      Kx = Ox(1360),
      hx = Ox(6192),
      cx = Ox(1484);

    function Jx(xx) {
      let {
        note: Hx
      } = xx;
      const {
        t: Ox
      } = (0, Kx.D)(), {
        clientEscMenuOptions: Jx
      } = (0, rx.k)(["clientEscMenuOptions"]);
      return (0, cx.jsx)(hx.b, {
        label: Ox("touchSettings:actionButtons"),
        checked: Jx.touchActionButtons,
        onClick: xx => {
          rx.b.setClientEscMenuOptions({
            touchActionButtons: xx
          })
        },
        circleInfoText: Ox("touchSettings:actionButtonsInfo"),
        note: Hx
      })
    }
  },
  10344: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => UO,
      f: () => RO
    });
    var rx = Ox(1360),
      Kx = Ox(64),
      hx = Ox(2379),
      cx = Ox(2389),
      Jx = Ox(1271),
      tx = Ox.n(Jx),
      Sx = Ox(1778),
      Dx = Ox(17),
      ox = Ox(99),
      ix = Ox(111),
      Xx = Ox(6192),
      Ix = Ox(3633),
      jx = Ox(308),
      Nx = Ox(2397),
      Ax = Ox(2399),
      fx = Ox(10350),
      Tx = Ox(10352),
      ax = Ox(390),
      Px = Ox(1484);
    const zx = {
      floating: "settingsMenu:joystickFloating",
      fixed_shown: "settingsMenu:joystickFixed",
      fixed_hidden: "settingsMenu:joystickHidden"
    };
    var Wx = Ox(1803),
      Yx = Ox(10354),
      Fx = Ox(3677),
      ux = Ox(3732);
    var dx = Ox(10360);
    var Gx = Ox(1662),
      bx = Ox(10368),
      Mx = Ox(1723),
      Qx = Ox(1641),
      mx = Ox(10374);

    function sx(xx) {
      let {
        className: Hx,
        keepPlace: Ox
      } = xx;
      return Ox ? (0, Px.jsx)("div", {
        className: tx()(Hx, "Placeholder")
      }) : null
    }

    function nx(xx) {
      let {
        id: Hx,
        elements: Ox,
        actionButtons: Kx,
        keyNames: hx,
        className: cx,
        keepPlace: Jx,
        onHidden: tx
      } = xx;
      const {
        t: Dx
      } = (0, rx.D)();
      if (!mx.j[Hx].hide) return (0, Px.jsx)(sx, {
        className: cx,
        keepPlace: Jx
      });
      const ox = (0, Fx.u)(Ox, Hx);
      return (0, Px.jsx)(Sx.R, {
        className: cx,
        ariaLabel: Dx(ox ? "hudLayout:showElement" : "hudLayout:hideElement", {
          name: (0, mx.z)(Hx, Kx, Dx, hx)
        }),
        pressed: !ox,
        onClick: () => {
          tx(Hx, !ox)
        },
        children: (0, Px.jsx)(Qx.e, {
          name: ox ? "eye-slash" : "eye"
        })
      })
    }

    function lx(xx) {
      let {
        id: Hx,
        elements: Ox,
        actionButtons: Kx,
        keyNames: hx,
        className: cx,
        keepPlace: Jx,
        onlyWhenMoved: tx,
        locked: Dx,
        onReset: ox
      } = xx;
      const {
        t: ix
      } = (0, rx.D)(), Xx = mx.j[Hx], Ix = (0, Fx.O)(Ox[Hx]);
      return !Xx.move && !Xx.scale || tx && Ix ? (0, Px.jsx)(sx, {
        className: cx,
        keepPlace: Jx
      }) : (0, Px.jsx)(Sx.R, {
        className: cx,
        disabled: Ix || Dx,
        ariaLabel: ix("hudLayout:resetElement", {
          name: (0, mx.z)(Hx, Kx, ix, hx)
        }),
        analyticsClick: {
          id: "hud_layout.reset_element",
          value: Hx
        },
        onClick: xx => {
          tx && Rx(xx.currentTarget), ox(Hx)
        },
        children: (0, Px.jsx)(Qx.e, {
          name: "rotate-left"
        })
      })
    }

    function ex(xx) {
      let {
        id: Hx,
        actionButtons: Ox,
        keyNames: Kx,
        className: hx,
        keepPlace: cx,
        locked: Jx,
        lockable: tx,
        onLocked: Dx
      } = xx;
      const {
        t: ox
      } = (0, rx.D)();
      return tx || Jx ? (0, Px.jsx)(Sx.R, {
        className: hx,
        ariaLabel: ox(Jx ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
          name: (0, mx.z)(Hx, Ox, ox, Kx)
        }),
        pressed: Jx,
        active: Jx,
        analyticsClick: {
          id: "hud_layout.edit",
          value: `${Jx?"unlock":"lock"}:${Hx}`
        },
        onClick: () => {
          Dx(Hx, !Jx)
        },
        children: (0, Px.jsx)(Qx.e, {
          name: Jx ? "lock" : "lock-open"
        })
      }) : (0, Px.jsx)(sx, {
        className: hx,
        keepPlace: cx
      })
    }

    function px(xx) {
      let {
        className: Hx,
        open: Ox,
        name: Kx,
        onToggle: hx
      } = xx;
      const {
        t: cx
      } = (0, rx.D)();
      return (0, Px.jsx)(Sx.R, {
        className: Hx,
        ariaLabel: cx(Ox ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
          name: Kx
        }),
        pressed: Ox,
        analyticsClick: {
          id: "hud_layout.children",
          value: Ox ? "close" : "open"
        },
        onClick: () => {
          hx(!Ox)
        },
        children: (0, Px.jsx)(Qx.e, {
          name: Ox ? "angle-up" : "angle-down"
        })
      })
    }

    function Ex(xx, Hx) {
      var Ox;
      xx.contains(document.activeElement) && Hx.focus({
        preventScroll: !0
      }), null === (Ox = (0, Mx.h)()) || void 0 === Ox || Ox.handOverPadFocus(xx, Hx)
    }

    function Rx(xx) {
      const Hx = xx.closest("[data-hud-row]"),
        Ox = null === Hx || void 0 === Hx ? void 0 : Hx.querySelector(".HudElementRowName");
      return !(!Hx || !Ox) && (Ex(Hx, Ox), !0)
    }
    const Ux = "button:not(:disabled), [role=button]:not([aria-disabled='true'])";

    function qx(xx, Hx) {
      return "joystick" === xx && !Hx
    }

    function Lx() {
      const {
        t: xx
      } = (0, rx.D)();
      return (0, Px.jsx)(Sx.R, {
        className: "HudFixJoystickButton",
        analyticsClick: {
          id: "hud_layout.fix_joystick"
        },
        onClick: xx => {
          const Hx = xx.currentTarget;
          if (!Rx(Hx)) {
            const xx = function(xx) {
              var Hx, Ox;
              const rx = [xx.previousElementSibling, xx.nextElementSibling].find((xx => xx instanceof HTMLElement && xx.matches(Ux)));
              return null !== (Hx = null !== rx && void 0 !== rx ? rx : null === (Ox = xx.closest(".HudLayoutSidePanel, .HudFullScreenToolbar")) || void 0 === Ox ? void 0 : Ox.querySelector(`:is(${Ux}):not(.HudFixJoystickButton)`)) && void 0 !== Hx ? Hx : null
            }(Hx);
            xx && Ex(Hx, xx)
          }
          Dx.b.setClientEscMenuOptions({
            joystickMode: "fixed_shown"
          })
        },
        children: xx("hudLayout:fixJoystick")
      })
    }
    var Vx = Ox(83),
      wx = Ox(1468),
      Bx = Ox(4603),
      Zx = Ox(4104),
      gx = Ox(10376),
      Cx = Ox(10384),
      kx = Ox(3724),
      yx = Ox(3735),
      vx = Ox(4662),
      xH = Ox(409),
      HH = Ox(10390);
    const OH = xx => ({
      [mx.f]: xx
    });

    function rH(xx) {
      let {
        id: Hx,
        slot: Ox,
        icon: rx,
        label: hx,
        hidden: cx,
        className: Jx,
        face: Sx
      } = xx;
      const Dx = (0, Kx.useRef)(null);
      return (0, Kx.useLayoutEffect)((() => {
        Sx && Dx.current && (0, HH.s)(Dx.current, Sx)
      }), [Sx]), (0, Px.jsxs)("div", {
        className: tx()("TouchKeyHit", `TouchSlot${Ox}`, Jx, {
          HudPreviewGhost: cx.has(Hx)
        }),
        ...OH(Hx),
        children: [Sx && (0, Px.jsx)("div", {
          ref: Dx,
          className: tx()("TouchKey", {
            Labelled: Sx.classList.contains("Labelled")
          })
        }), !Sx && (0, Px.jsxs)("div", {
          className: tx()("TouchKey", {
            Labelled: void 0 !== hx
          }),
          children: [rx && (0, Px.jsx)(Qx.e, {
            name: rx
          }), void 0 !== hx && (0, Px.jsx)("span", {
            className: "TouchKeyLabel",
            children: hx
          })]
        })]
      })
    }

    function KH(xx) {
      let {
        item: Hx,
        selected: Ox
      } = xx;
      const rx = (0, Kx.useRef)(null);
      return (0, Kx.useLayoutEffect)((() => {
        rx.current && (0, HH.s)(rx.current, Hx)
      }), [Hx]), (0, Px.jsx)("div", {
        ref: rx,
        className: tx()("InvenItem", {
          Selected: Ox
        })
      })
    }
    const hH = {
        emotes: "face-smile",
        perspective: "video",
        scoreboard: "list",
        tasks: "bars",
        cosmetics: "shirt",
        invite: "user-plus",
        settings: "gear"
      },
      cH = xx => void 0 === xx ? {} : {
        style: {
          "--parked": xx
        }
      };

    function JH(xx) {
      let {
        id: Hx,
        hidden: Ox,
        parked: rx,
        unslotted: Kx = !1
      } = xx;
      return (0, Px.jsx)("div", {
        className: tx()("TopRightIcon", yx.n[Hx], {
          HudPreviewGhost: Ox.has(Hx),
          [kx.c]: void 0 !== rx,
          [kx.g]: Kx
        }),
        ...cH(rx),
        children: (0, Px.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          ...OH(Hx),
          children: (0, Px.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, Px.jsx)(Qx.e, {
              name: hH[Hx]
            })
          })
        })
      })
    }

    function tH(xx) {
      let {
        portraitPhone: Hx,
        icons: Ox,
        pinnedIcons: rx,
        hidden: hx,
        moved: cx,
        trayState: Jx
      } = xx;
      const Sx = Hx ? (0, kx.y)(Ox) : [],
        Dx = Ox.filter((xx => "settings" === xx)),
        ox = Ox.filter((xx => "settings" !== xx && !Sx.includes(xx))).reverse(),
        ix = Sx.length > 0 && "gone" === Jx,
        Xx = [...Dx, ...ix ? ["tray"] : [], ...ox].filter((xx => "tray" === xx || hx.has(xx) && !cx.has(xx))),
        Ix = xx => {
          const Hx = Xx.indexOf(xx);
          return Hx < 0 ? void 0 : Hx
        },
        jx = (xx, Hx) => (0, Px.jsx)(JH, {
          id: xx,
          hidden: hx,
          parked: Hx ? Ix(xx) : void 0,
          unslotted: Hx && hx.has(xx) && cx.has(xx)
        }, xx);
      return (0, Px.jsxs)("div", {
        className: tx()("TopRightIcons TouchInGame", {
          Column: Hx
        }),
        children: [Dx.map((xx => jx(xx, !0))), Sx.length > 0 && (0, Px.jsxs)("div", {
          className: tx()("TopRightIcon TopRightTrayToggle Open", {
            [kx.c]: ix
          }),
          ...cH(Ix("tray")),
          children: [(0, Px.jsx)("div", {
            className: tx()("UiItemIcon SmallTextBold", {
              HudPreviewGhost: "filled" !== Jx
            }),
            children: (0, Px.jsx)("div", {
              className: "ScaleOnHover",
              children: (0, Px.jsx)(Qx.e, {
                name: "ellipsis"
              })
            })
          }), (0, Px.jsx)("div", {
            className: "TopRightTray",
            children: Sx.map((xx => jx(xx, !1)))
          })]
        }), ox.map((xx => (0, Px.jsxs)(Kx.Fragment, {
          children: ["perspective" === xx && null !== rx.rightOfCamera && (0, Px.jsx)(SH, {
            icon: rx.rightOfCamera
          }), jx(xx, !0)]
        }, xx))), null !== rx.leftEnd && (0, Px.jsx)(SH, {
          icon: rx.leftEnd
        })]
      })
    }

    function SH(xx) {
      let {
        icon: Hx
      } = xx;
      return (0, Px.jsx)("div", {
        className: "TopRightIcon",
        children: (0, Px.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          children: (0, Px.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, Px.jsx)(Qx.e, {
              name: Hx
            })
          })
        })
      })
    }

    function DH(xx) {
      let {
        next: Hx,
        hidden: Ox
      } = xx;
      return (0, Px.jsx)("div", {
        className: tx()("HotBarArrow", Hx ? "Next" : "Previous", {
          HudPreviewGhost: Ox
        }),
        ...OH("arrows"),
        children: (0, Px.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          children: (0, Px.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, Px.jsx)(Qx.e, {
              name: Hx ? "caret-right" : "caret-left"
            })
          })
        })
      })
    }

    function oH() {
      return (0, Px.jsx)("div", {
        className: "SocialBarContainer",
        children: (0, Px.jsx)("div", {
          className: "SocialBarOuter",
          children: (0, Px.jsx)("div", {
            className: "SocialBar",
            children: (0, Px.jsx)("div", {
              className: "CondensedSocialBarInner",
              children: (0, Px.jsx)("div", {
                className: "CondensedSectionsContainer",
                children: (0, Px.jsxs)("div", {
                  className: "CondensedSections",
                  children: [(0, Px.jsxs)("div", {
                    className: "CondensedSection CondensedSectionFriendRequests",
                    children: [(0, Px.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, Px.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, Px.jsx)(Qx.e, {
                        name: "user-clock"
                      })
                    })]
                  }), (0, Px.jsx)("div", {
                    className: "SocialBarDividerContainer",
                    children: (0, Px.jsx)("div", {
                      className: "SocialBarDivider"
                    })
                  }), (0, Px.jsxs)("div", {
                    className: "CondensedSection CondensedSectionOnlineFriends",
                    children: [(0, Px.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, Px.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, Px.jsx)(Qx.e, {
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
    const iH = [{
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

    function XH(xx) {
      let {
        ghost: Hx
      } = xx;
      const {
        t: Ox
      } = (0, rx.D)();
      return (0, Px.jsx)("div", {
        className: tx()("EffectInfosWrapper", {
          HudPreviewGhost: Hx
        }),
        ...OH("effects"),
        children: iH.map((xx => {
          let {
            icon: Hx,
            labelKey: rx,
            level: Kx,
            leftMs: hx
          } = xx;
          return (0, Px.jsxs)("div", {
            className: "EffectInfo",
            children: [(0, Px.jsx)("span", {
              className: "EffectInfoIcon HudPreviewEffectIcon",
              children: (0, Px.jsx)(Qx.e, {
                name: Hx
              })
            }), (0, Px.jsxs)("div", {
              className: tx()("EffectInfoRightSide", {
                Untimed: null === hx
              }),
              children: [(0, Px.jsxs)("div", {
                className: "EffectInfoNameWrapper",
                children: [(0, Px.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: Ox(rx)
                }), Kx > 1 && (0, Px.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: (0, xH.Q)(Kx)
                })]
              }), null !== hx && (0, Px.jsx)("div", {
                className: "EffectInfoDuration SmallTextLight",
                children: (0, xH.eb)(hx)
              })]
            })]
          }, rx)
        }))
      })
    }
    const IH = {
        J: "JumpKey",
        C: "CrouchKey"
      },
      jH = {
        P: {
          icon: "crosshairs",
          labelKey: "touchKeys:scope"
        },
        X: {
          icon: "feather-pointed",
          labelKey: "touchKeys:fly"
        }
      },
      NH = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      AH = {
        0: "swords",
        1: "hammer",
        2: "cube",
        3: "cubes",
        5: "cookie"
      };

    function fH(xx) {
      let {
        presence: Hx,
        portraitPhone: Ox,
        hidden: Kx,
        actionButtons: hx,
        joystickFixed: cx,
        keysAbove: Jx,
        auraBar: Sx,
        trayState: Dx,
        moved: ix
      } = xx;
      const {
        t: Xx
      } = (0, rx.D)(), {
        faces: Ix,
        items: jx
      } = Hx, Nx = xx => ({
        HudPreviewGhost: (0, mx.H)(xx).some((xx => Kx.has(xx)))
      });
      return (0, Px.jsxs)("div", {
        className: "InGameUi HudPreviewInGameUi",
        children: [(0, Px.jsx)("div", {
          className: "InGameHeaderContainer Touchscreen",
          children: (0, Px.jsxs)("div", {
            className: "InGameHeader",
            children: [(0, Px.jsx)("div", {
              className: "InGameHeaderLogo",
              children: "bloxd.io"
            }), (0, Px.jsx)("div", {
              className: "InGameHeaderSpacer"
            }), (0, Px.jsx)("div", {
              className: "InGameHeaderGameName",
              children: Xx("hudLayout:previewGameName")
            })]
          })
        }), (0, Px.jsx)("div", {
          className: "TopLeftElements",
          children: (0, Px.jsx)("div", {
            className: "InGameHeaderAndChat",
            children: (0, Px.jsxs)("div", {
              className: "Chat",
              children: [(0, Px.jsx)("div", {
                className: "ChatMessages HideScrollbar",
                children: [Xx("hudLayout:previewChatLine"), Xx("hudLayout:previewChatJoined", {
                  name: "Arthur"
                }), Xx("hudLayout:previewChatJoined", {
                  name: "Alex"
                })].map((xx => (0, Px.jsx)("div", {
                  className: "MessageWrapper",
                  children: (0, Px.jsx)("div", {
                    className: "TextFromServer",
                    children: (0, Px.jsx)("div", {
                      className: "IndividualText",
                      children: xx
                    })
                  })
                }, xx)))
              }), (0, Px.jsxs)("div", {
                className: "ChatIcons",
                children: [(0, Px.jsx)("button", {
                  type: "button",
                  tabIndex: -1,
                  className: tx()("ChatIconWrapper SmallTextLight", Nx("chat")),
                  ...OH("chat"),
                  children: (0, Px.jsx)(Qx.e, {
                    name: "comment-dots",
                    className: "ChatIcon"
                  })
                }), (0, Px.jsx)("div", {
                  className: "QuickChat",
                  children: (0, Px.jsx)("button", {
                    type: "button",
                    tabIndex: -1,
                    className: tx()("QuickChatIconWrapper SmallTextLight", Nx("quickChat")),
                    ...OH("quickChat"),
                    children: (0, Px.jsx)(Qx.e, {
                      name: "comment-smile",
                      className: "QuickChatIcon"
                    })
                  })
                })]
              })]
            })
          })
        }), (0, Px.jsx)("div", {
          className: "RightElements RightElementsTouchscreen",
          children: (0, Px.jsxs)("div", {
            className: "TopRightElements",
            children: [(0, Px.jsx)("div", {
              className: "TopRightElementsLeft",
              children: (0, Px.jsx)("div", {
                className: "TopRightIconsContainer",
                ...OH("menu"),
                children: (0, Px.jsx)(tH, {
                  portraitPhone: Ox,
                  icons: Hx.rowIcons,
                  pinnedIcons: Hx.pinnedIcons,
                  hidden: Kx,
                  trayState: Dx,
                  moved: ix
                })
              })
            }), ox.featureFlags.useSocialFeatures && (0, Px.jsx)("div", {
              className: "TopRightElementsRight",
              children: (0, Px.jsx)(oH, {})
            })]
          })
        }), (0, Px.jsx)("div", {
          className: "HudPreviewCrosshair"
        }), (0, Px.jsx)("div", {
          className: "TouchInteractHit HudPreviewInteract",
          children: (0, Px.jsxs)("div", {
            className: "TouchInteractKey",
            ...OH("interact"),
            children: [(0, Px.jsx)("div", {
              className: "TouchInteractIcon",
              children: (0, Px.jsx)(Qx.e, {
                name: "hand-back-point-up"
              })
            }), (0, Px.jsx)("div", {
              children: Xx("hudLayout:previewInteract")
            })]
          })
        }), (0, Px.jsx)("div", {
          className: "BottomCentre",
          children: (0, Px.jsxs)("div", {
            className: "BottomElements",
            children: [(0, Px.jsx)("div", {
              className: "BottomLeftElements Touch",
              children: (0, Px.jsx)(XH, {
                ghost: Kx.has("effects")
              })
            }), (0, Px.jsxs)("div", {
              className: "BottomMiddleElements",
              children: [(0, Px.jsx)("div", {
                className: "BottomScreenStatBarList",
                ...OH("hotbar"),
                children: (0, Px.jsx)("div", {
                  className: "BottomScreenStatBarWrapper",
                  children: (0, Px.jsxs)("div", {
                    className: "BottomScreenStatBarBackground",
                    children: [(0, Px.jsx)("div", {
                      className: "BottomScreenStatBar HealthBar",
                      style: {
                        transform: "scaleX(0.8)",
                        transformOrigin: "left center"
                      }
                    }), (0, Px.jsxs)("div", {
                      className: "BottomScreenStatBarText SmallTextBold",
                      children: [(0, Px.jsx)(Qx.e, {
                        name: "heart"
                      }), " 80/100"]
                    })]
                  })
                })
              }), Sx && (0, Px.jsxs)("div", {
                className: "AuraBarWrapper",
                children: [(0, Px.jsxs)("div", {
                  className: "AuraBarLabel SmallTextBold",
                  children: [(0, Px.jsx)("img", {
                    className: "AuraBarLabelImage",
                    src: (0, vx.f)("glint"),
                    alt: ""
                  }), (0, Px.jsx)("div", {
                    className: "AuraBarLabelText",
                    children: "0"
                  })]
                }), (0, Px.jsx)("div", {
                  className: "AuraBar",
                  children: (0, Px.jsx)("div", {
                    className: "AuraBarBackground",
                    style: {
                      width: "40%"
                    }
                  })
                })]
              }), (0, Px.jsx)("div", {
                className: "HotBarRow",
                children: (0, Px.jsx)("div", {
                  className: tx()("HotBarContainer Touch", {
                    KeysAbove: Jx
                  }),
                  children: (0, Px.jsxs)("div", {
                    className: "HotBar",
                    ...OH("hotbar"),
                    children: [(0, Px.jsxs)("div", {
                      className: tx()("TouchInventoryKeys", {
                        NoAuraBar: !Sx
                      }),
                      children: [(0, Px.jsx)("div", {
                        className: tx()("TouchInventoryKey ShopKey", Nx("shop"), {
                          Hidden: !Hx.shop
                        }),
                        ...OH("shop"),
                        children: (0, Px.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, Px.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, Px.jsx)(Qx.e, {
                              name: "cart-shopping"
                            })
                          })
                        })
                      }), (0, Px.jsx)("div", {
                        className: tx()("TouchInventoryKey BagKey", Nx("bag"), {
                          Hidden: !Hx.bag
                        }),
                        ...OH("bag"),
                        children: (0, Px.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, Px.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, Px.jsx)(Qx.e, {
                              name: "backpack"
                            })
                          })
                        })
                      })]
                    }), (0, Px.jsx)(DH, {
                      next: !1,
                      hidden: Kx.has("arrows")
                    }), (0, Px.jsxs)("div", {
                      className: "HotBarGameItemsContainer",
                      children: [null !== jx && jx.map(((xx, Hx) => (0, Px.jsx)(KH, {
                        item: xx,
                        selected: xx.classList.contains("Selected")
                      }, Hx))), null === jx && NH.map((xx => {
                        const Hx = AH[xx];
                        return (0, Px.jsx)("div", {
                          className: tx()("InvenItem", {
                            Selected: 0 === xx
                          }),
                          children: Hx && (0, Px.jsx)("div", {
                            className: "HudPreviewItem",
                            children: (0, Px.jsx)(Qx.e, {
                              name: Hx
                            })
                          })
                        }, xx)
                      }))]
                    }), (0, Px.jsx)(DH, {
                      next: !0,
                      hidden: Kx.has("arrows")
                    })]
                  })
                })
              })]
            }), (0, Px.jsx)("div", {
              className: "BottomRightElements",
              children: (0, Px.jsxs)("div", {
                className: "TouchComponentsButtons",
                children: [null !== Ix && HH.k.map((xx => {
                  const Hx = Ix[xx];
                  return Hx && (0, Px.jsx)(rH, {
                    id: HH.h[xx],
                    slot: xx,
                    face: Hx,
                    className: IH[xx],
                    hidden: Kx
                  }, xx)
                })), (0, HH.x)(Hx, hx).map((xx => (0, Px.jsx)(rH, {
                  id: HH.h[xx],
                  slot: xx,
                  icon: jH[xx].icon,
                  label: Xx(jH[xx].labelKey),
                  className: "HudPreviewContextSlot",
                  hidden: Kx
                }, xx))), null === Ix && (0, Px.jsxs)(Px.Fragment, {
                  children: [(0, Px.jsx)(rH, {
                    id: "jump",
                    slot: "J",
                    icon: "arrow-up-from-line",
                    className: "JumpKey",
                    hidden: Kx
                  }), (0, Px.jsx)(rH, {
                    id: "crouch",
                    slot: "C",
                    icon: "arrow-down-to-line",
                    className: "CrouchKey",
                    hidden: Kx
                  }), hx && (0, Px.jsxs)(Px.Fragment, {
                    children: [(0, Px.jsx)(rH, {
                      id: "attack",
                      slot: "A",
                      icon: "swords",
                      hidden: Kx
                    }), (0, Px.jsx)(rH, {
                      id: "use",
                      slot: "U",
                      icon: "hand-back-point-up",
                      hidden: Kx
                    })]
                  }), (0, HH.o)(hx).map((xx => (0, Px.jsx)(rH, {
                    id: HH.h[xx],
                    slot: xx,
                    icon: jH[xx].icon,
                    label: Xx(jH[xx].labelKey),
                    hidden: Kx
                  }, xx))), (0, Px.jsx)(rH, {
                    id: "game",
                    slot: "G",
                    icon: "bolt",
                    hidden: Kx
                  }), (0, Px.jsx)(rH, {
                    id: "zoom",
                    slot: "Z",
                    icon: "magnifying-glass-plus",
                    hidden: Kx
                  }), (0, Px.jsx)(rH, {
                    id: "drop",
                    slot: "D",
                    icon: "hand-holding-box",
                    hidden: Kx
                  })]
                })]
              })
            })]
          })
        }), (0, Px.jsxs)("div", {
          className: "TouchMovementWrapper",
          children: [(0, Px.jsx)("div", {
            className: "JoystickZone HudPreviewJoystickZone",
            children: (0, Px.jsxs)("div", {
              className: tx()("Joystick Resting HudPreviewJoystick", {
                Floating: !cx
              }),
              ...OH("joystick"),
              children: [(0, Px.jsx)("div", {
                className: "JoystickBase"
              }), (0, Px.jsx)("div", {
                className: "JoystickKnob"
              })]
            })
          }), Hx.sprint && (0, Px.jsx)("div", {
            className: tx()("TouchSprintHit", Nx("sprint"), {
              AtHome: !cx
            }),
            ...OH("sprint"),
            children: (0, Px.jsx)("div", {
              className: "TouchKey TouchSprintKey Lit",
              children: (0, Px.jsx)(Qx.e, {
                name: "person-running"
              })
            })
          })]
        })]
      })
    }

    function TH() {
      const [xx, Hx] = (0, Kx.useState)({}), Ox = (0, Kx.useCallback)((xx => {
        Hx((Hx => [...new Set([...Object.keys(Hx), ...Object.keys(xx)])].every((Ox => Hx[Ox] === xx[Ox])) ? Hx : xx))
      }), []);
      return [xx, Ox]
    }
    const aH = .05;

    function PH(xx) {
      var Hx;
      let {
        selected: Ox,
        layout: Kx,
        actionButtons: hx,
        keyNames: cx,
        overlaps: Jx,
        scaleCaps: Dx,
        joystickFixed: ox,
        onScale: ix,
        onHidden: Xx,
        onReset: Ix,
        locked: jx,
        lockable: Nx,
        onLocked: Ax,
        extra: fx
      } = xx;
      const {
        t: Tx
      } = (0, rx.D)(), ax = Ox ? mx.j[Ox] : null, zx = null !== Ox && jx.has(Ox), Wx = Ox ? (0, Fx.I)(Kx.hudElements, Ox)[2] : 1, Yx = null !== (Hx = Ox && Dx[Ox]) && void 0 !== Hx ? Hx : Fx.h, ux = xx => {
        Ox && ix(Ox, Math.min(Yx, Math.round(100 * (Wx + .1 * xx)) / 100))
      };
      return (0, Px.jsxs)(Px.Fragment, {
        children: [(0, Px.jsxs)("div", {
          className: tx()("HudQuickName SmallTextBold", {
            Overlap: Jx.length > 0
          }),
          children: [Jx.length > 0 && (0, Px.jsx)(Qx.e, {
            name: "triangle-exclamation"
          }), ax ? (0, mx.z)(ax.id, hx, Tx, cx) : Tx("hudLayout:fullScreenHint"), Jx.length > 0 && (0, Px.jsx)("span", {
            className: "HudQuickOverlap",
            children: Tx("hudLayout:overlapsShort", {
              names: (0, mx.v)(Jx, hx, Tx, cx)
            })
          })]
        }), (null === ax || void 0 === ax ? void 0 : ax.scale) && (0, Px.jsxs)("div", {
          className: "HudQuickSize",
          children: [(0, Px.jsx)(Sx.R, {
            disabled: zx || Wx <= Fx.l,
            ariaLabel: Tx("hudLayout:smaller"),
            onClick: () => {
              ux(-1)
            },
            children: (0, Px.jsx)(Qx.e, {
              name: "minus"
            })
          }), (0, Px.jsx)("span", {
            className: "HudQuickSizeValue",
            children: `${Math.round(100*Wx)}%`
          }), (0, Px.jsx)(Sx.R, {
            disabled: zx || Wx >= Yx,
            ariaLabel: Tx("hudLayout:larger"),
            onClick: () => {
              ux(1)
            },
            children: (0, Px.jsx)(Qx.e, {
              name: "plus"
            })
          })]
        }), (ax || fx) && (0, Px.jsxs)("div", {
          className: "HudQuickActions",
          children: [ax && (0, Px.jsxs)(Px.Fragment, {
            children: [(0, Px.jsx)(ex, {
              id: ax.id,
              actionButtons: hx,
              keyNames: cx,
              locked: zx,
              lockable: Nx(ax.id),
              onLocked: Ax
            }), (0, Px.jsx)(nx, {
              id: ax.id,
              elements: Kx.hudElements,
              actionButtons: hx,
              keyNames: cx,
              onHidden: Xx
            }), (0, Px.jsx)(lx, {
              id: ax.id,
              elements: Kx.hudElements,
              actionButtons: hx,
              keyNames: cx,
              locked: zx,
              onReset: Ix
            }), qx(ax.id, ox) && (0, Px.jsx)(Lx, {})]
          }), fx]
        })]
      })
    }
    var zH = Ox(1281),
      WH = Ox(5503);
    const YH = "HudPreviewDoc",
      FH = {
        hotbar: "TouchHotbar",
        keysAbove: "TouchHotbarKeysAbove",
        hasShop: "TouchHotbarHasShop",
        hasBag: "TouchHotbarHasBag"
      },
      uH = new Set([YH, ...Object.values(FH)]),
      dH = new Set(Fx.B.map(yx.D)),
      GH = new Set(yx.h),
      bH = 'style, link[rel="stylesheet"]';

    function MH(xx, Hx, Ox, rx) {
      const Kx = new Map,
        hx = new Set,
        cx = new URL(xx.baseURI).origin,
        Jx = Hx => {
          var Ox;
          if ("LINK" !== Hx.nodeName) return !0;
          const rx = null === (Ox = Hx.getAttribute("href")) || void 0 === Ox ? void 0 : Ox.trim();
          if (!rx) return !1;
          try {
            return new URL(rx, xx.baseURI).origin === cx
          } catch {
            return !1
          }
        };
      let tx = null;
      const Sx = () => {
          tx !== (0 === hx.size) && (tx = 0 === hx.size, null === rx || void 0 === rx || rx(tx))
        },
        Dx = xx => {
          const Hx = xx.cloneNode(!0);
          if ("LINK" === Hx.tagName) {
            hx.add(Hx);
            const xx = () => {
              hx.delete(Hx), Sx()
            };
            Hx.addEventListener("load", xx), Hx.addEventListener("error", xx), Ox && Hx.addEventListener("load", Ox)
          }
          return Hx
        },
        ox = () => {
          const rx = function(xx) {
              const Hx = [...xx.body.children].filter((xx => xx.matches(bH)));
              return [...xx.head.querySelectorAll(bH), ...Hx]
            }(xx).filter(Jx),
            cx = new Set(rx);
          for (const [xx, Hx] of Kx) cx.has(xx) || (Hx.remove(), Kx.delete(xx), hx.delete(Hx));
          let tx = null;
          for (let xx = rx.length - 1; xx >= 0; xx--) {
            const hx = rx[xx];
            let cx = Kx.get(hx);
            cx ? "STYLE" === hx.tagName && cx.textContent !== hx.textContent && (cx.textContent = hx.textContent, null === Ox || void 0 === Ox || Ox()) : (cx = Dx(hx), Kx.set(hx, cx), Hx.head.insertBefore(cx, tx)), tx = cx
          }
          Sx()
        };
      ox();
      const ix = new MutationObserver(ox);
      return ix.observe(xx.head, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), ix.observe(xx.body, {
        childList: !0
      }), () => {
        ix.disconnect()
      }
    }

    function QH(xx, Hx, Ox) {
      let {
        keysAbove: rx
      } = Ox;
      const Kx = [...xx.documentElement.classList].filter((xx => !uH.has(xx) && !GH.has(xx))),
        hx = [...Hx.documentElement.classList].filter((xx => GH.has(xx))),
        cx = [YH, FH.hotbar, FH.hasShop, FH.hasBag];
      rx && cx.push(FH.keysAbove), Hx.documentElement.className = [...Kx, ...cx, ...hx].join(" ")
    }
    const mH = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"];

    function sH(xx, Hx, Ox, rx, Kx) {
      const hx = (0, Fx.E)(Ox, rx, "joystick"),
        cx = (0, yx.H)((0, yx.V)(Ox, rx, Kx), rx),
        Jx = cx.classes.filter((xx => !dH.has(xx))),
        tx = Hx.documentElement,
        Sx = Ox.hudLayouts[rx].hudSafe,
        Dx = (0, yx.K)(Sx, window.innerWidth, window.innerHeight, nH(), Sx ? (0, yx.Y)(Hx) : 0);
      (0, yx.ab)({
        ...cx,
        classes: Jx
      }, {
        vars: tx,
        safe: tx,
        classes: tx
      }), tx.style.setProperty("--preview-joystick-shift-left", `${Dx[3]}px`), tx.style.setProperty("--preview-joystick-shift-bottom", `${Dx[2]}px`), tx.style.setProperty("--preview-joystick-scale", String(hx[2])), (0, WH.e)(tx, Hx, Ox, rx);
      for (const ox of mH) tx.style.setProperty(ox, xx.documentElement.style.getPropertyValue(ox) || "0px")
    }

    function nH() {
      return (0, yx.R)(Dx.b.get("notchSize"), window.innerWidth, window.innerHeight)
    }

    function lH(xx) {
      return (0, yx.w)(nH(), (0, yx.Y)(xx))
    }

    function eH(xx, Hx, Ox) {
      const rx = xx.documentElement.style,
        Kx = (0, yx.N)(Hx),
        hx = rx.getPropertyValue(Kx);
      try {
        return Ox((xx => {
          rx.setProperty(Kx, String(xx))
        }))
      } finally {
        "" === hx ? rx.removeProperty(Kx) : rx.setProperty(Kx, hx)
      }
    }

    function pH(xx, Hx) {
      const [Ox, rx] = eH(xx, "hotbar", (Hx => {
        const Ox = Ox => {
          var rx, Kx;
          return Hx(Ox), null !== (rx = null === (Kx = xx.querySelector(".HotBarGameItemsContainer")) || void 0 === Kx ? void 0 : Kx.getBoundingClientRect().width) && void 0 !== rx ? rx : 0
        };
        return [Ox(1), Ox(Fx.h)]
      }));
      return Ox <= 0 ? Fx.h : Math.min(Fx.h, Math.max(1, Math.floor(rx / Ox / Hx + 1e-6) * Hx))
    }
    const EH = 3,
      RH = .5,
      UH = xx => xx.right - xx.left;
    const qH = (xx, Hx) => Math.abs((0, gx.c)(xx).x - (0, gx.c)(Hx).x) + Math.abs((0, gx.c)(xx).y - (0, gx.c)(Hx).y) + Math.abs(UH(xx) - UH(Hx));

    function LH(xx, Hx, Ox, rx, Kx) {
      let {
        canKeep: hx = () => !0,
        passes: cx = EH,
        before: Jx
      } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
      const tx = Hx.hudLayouts[Ox].hudLocked.filter(hx);
      if (0 === tx.length) return Hx;
      const Sx = [...mx.c].filter((rx => !tx.includes(rx) && (0, Fx.E)(xx, Ox, rx).join() === (0, Fx.E)(Hx, Ox, rx).join())),
        Dx = xx => {
          const Hx = (0, gx.F)(Sx.flatMap((Hx => xx[Hx] ? [xx[Hx]] : [])));
          return {
            ...xx,
            cluster: null !== Hx && void 0 !== Hx ? Hx : void 0
          }
        };
      let ox = null;
      const ix = xx => {
          ox = xx;
          const Hx = Kx(xx);
          return Hx && {
            ...Hx,
            boxes: Dx(Hx.boxes)
          }
        },
        Xx = Jx ? {
          ...Jx,
          boxes: Dx(Jx.boxes)
        } : ix(xx),
        Ix = Xx && ix(Hx);
      if (!Xx || !Ix) return Hx;
      const jx = Xx.boxes;
      let Nx = Ix.boxes;
      const Ax = Xx.keysAbove !== Ix.keysAbove,
        fx = Ax || Boolean(Xx.shopAlone) !== Boolean(Ix.shopAlone),
        Tx = new Set(tx.filter((xx => !(0, mx.A)(xx) || !("bag" === xx ? Ax : fx))));
      let ax = Hx;
      for (let Wx = 0; Wx < cx && Tx.size > 0; Wx++) {
        var Px, zx;
        const xx = new Map;
        for (const Hx of Tx) {
          const Kx = jx[Hx],
            hx = Nx[Hx],
            cx = Kx && hx ? VH(Hx, (0, Fx.E)(ax, Ox, Hx), Kx, hx, rx) : null;
          cx ? xx.set(Hx, cx) : Tx.delete(Hx)
        }
        if (0 === xx.size) break;
        let Kx = ax;
        for (const [Hx, rx] of xx) Kx = (0, Fx.ob)(Kx, Ox, Hx, rx);
        const hx = null === (Px = ix(Kx)) || void 0 === Px ? void 0 : Px.boxes;
        if (!hx) return Hx;
        let cx = ax;
        for (const [Hx, rx] of xx) {
          const xx = hx[Hx];
          xx && qH(jx[Hx], xx) < qH(jx[Hx], Nx[Hx]) - RH ? cx = (0, Fx.ob)(cx, Ox, Hx, rx) : Tx.delete(Hx)
        }
        if (cx === ax) break;
        const Jx = [...xx.keys()].every((xx => Tx.has(xx)));
        ax = Jx ? Kx : cx;
        const tx = Jx ? hx : null === (zx = ix(ax)) || void 0 === zx ? void 0 : zx.boxes;
        if (!tx) return Hx;
        Nx = tx
      }
      return ox !== ax && Kx(ax), ax
    }

    function VH(xx, Hx, Ox, rx, Kx) {
      let [hx, cx, Jx] = Hx;
      const tx = Fx.y[xx],
        Sx = {};
      tx.scale && UH(rx) > 0 && Math.abs(UH(Ox) - UH(rx)) > RH && (Sx.scale = Math.max(Fx.l, Math.min(Fx.h, Jx * UH(Ox) / UH(rx))));
      const Dx = (0, gx.c)(Ox).x - (0, gx.c)(rx).x,
        ox = (0, gx.c)(Ox).y - (0, gx.c)(rx).y;
      return tx.move && (Math.abs(Dx) > RH || Math.abs(ox) > RH) && (Sx.dx = hx + Dx / Kx.width, Sx.dy = cx + ox / Kx.height), void 0 === Sx.scale && void 0 === Sx.dx ? null : Sx
    }
    let wH = 0;

    function BH() {
      return wH > 0
    }
    const ZH = xx => 0 === xx.dx && 0 === xx.dy,
      gH = .001,
      CH = xx => Math.abs(xx.dx) >= 5e-4 || Math.abs(xx.dy) >= 5e-4 ? xx : {
        dx: xx.dx,
        dy: xx.dy < 0 ? -.001 : gH
      };

    function kH(xx) {
      let {
        preview: Hx,
        stageRef: Ox,
        ringRef: rx,
        centreLineRef: hx,
        snapCentre: cx,
        ready: Jx,
        measure: tx,
        k: Sx,
        viewport: Dx,
        boxes: ox,
        pieces: ix,
        selected: Xx,
        insets: Ix,
        layout: jx,
        canMove: Nx,
        onSelect: Ax,
        onMove: fx
      } = xx;
      const Tx = (0, Kx.useRef)(null),
        ax = (0, Kx.useCallback)((() => null !== Tx.current), []),
        Px = (xx, Hx) => {
          if (!Hx) return null;
          const Ox = (0, gx.c)(xx.origin),
            rx = (0, gx.c)(Hx),
            Kx = (xx.to.dx - xx.from.dx) * Dx.width,
            hx = (xx.to.dy - xx.from.dy) * Dx.height,
            cx = Hx.right - Hx.left,
            Jx = Hx.bottom - Hx.top;
          return {
            skew: {
              x: rx.x - Ox.x - Kx,
              y: rx.y - Ox.y - hx
            },
            box: {
              left: Ox.x - cx / 2,
              top: Ox.y - Jx / 2,
              right: Ox.x + cx / 2,
              bottom: Ox.y + Jx / 2
            }
          }
        },
        zx = (xx, Ox) => {
          var Kx;
          const cx = Tx.current;
          if (!cx || cx.pointerId !== xx.pointerId) return;
          Tx.current = null, null === (Kx = hx.current) || void 0 === Kx || Kx.classList.remove("Shown", "Snapped");
          const Jx = rx.current;
          if (Jx && null !== cx.ringStyle && Jx.setAttribute("style", cx.ringStyle), Ox && cx.moved) {
            const xx = ZH(cx.to) ? null : tx(cx.id),
              Hx = xx ? (0, gx.C)(xx, (0, gx.z)(Dx.width, Dx.height, Ix)) : {
                x: 0,
                y: 0
              },
              Ox = {
                dx: cx.to.dx + Hx.x / Dx.width,
                dy: cx.to.dy + Hx.y / Dx.height
              },
              rx = ZH(cx.to) ? Ox : CH(Ox);
            fx(cx.id, rx.dx, rx.dy)
          } else Hx(cx.id, null), Ox && cx.tapPick && Ax(cx.tapPick)
        };
      return {
        busy: ax,
        handlers: {
          onPointerDown: xx => {
            var Hx;
            if (!Jx || Tx.current || !xx.target.closest(".HudPreviewHandle")) return;
            const rx = Ox.current.getBoundingClientRect(),
              Kx = {
                x: (xx.clientX - rx.left) / Sx,
                y: (xx.clientY - rx.top) / Sx
              },
              hx = (0, gx.v)(Kx, ix, 40 / Sx),
              cx = null !== Xx ? mx.o.get(Xx) : void 0,
              tx = void 0 !== cx && null !== (0, gx.v)(Kx, ix.filter((xx => {
                let {
                  id: Hx
                } = xx;
                return cx.has(Hx)
              })), 40 / Sx),
              Dx = "menu" === Xx && void 0 !== ox.menu && (0, gx.f)(ox.menu, Kx) && ("menu" === hx || null !== hx && (0, kx.v)(hx, jx.hudElements[hx])),
              Ix = tx ? Xx : Dx ? "menu" : null,
              fx = null !== Ix,
              ax = null !== Ix && void 0 !== Ix ? Ix : hx;
            if (!ax) return;
            if (function(xx) {
                wH++;
                const Hx = Ox => {
                  Ox.pointerId === xx && (wH = Math.max(0, wH - 1), window.removeEventListener("pointerup", Hx, !0), window.removeEventListener("pointercancel", Hx, !0))
                };
                window.addEventListener("pointerup", Hx, !0), window.addEventListener("pointercancel", Hx, !0)
              }(xx.pointerId), !Nx(ax)) return void Ax(fx && hx ? hx : ax);
            Ax(ax);
            const [Px, zx] = null !== (Hx = jx.hudElements[ax]) && void 0 !== Hx ? Hx : [0, 0], Wx = {
              dx: Px,
              dy: zx
            }, Yx = {
              skew: {
                x: 0,
                y: 0
              },
              box: ox[ax]
            };
            Tx.current = {
              id: ax,
              pointerId: xx.pointerId,
              startX: xx.clientX,
              startY: xx.clientY,
              origin: ox[ax],
              from: Wx,
              to: Wx,
              moved: !1,
              home: ZH(Wx) ? {
                centre: (0, gx.c)(ox[ax]),
                anchor: Yx
              } : null,
              away: ZH(Wx) ? null : Yx,
              anchor: Yx,
              ringStyle: null,
              tapPick: fx ? hx : null
            }, xx.currentTarget.setPointerCapture(xx.pointerId)
          },
          onPointerMove: xx => {
            const Ox = Tx.current;
            if (!Ox || Ox.pointerId !== xx.pointerId) return;
            const Kx = xx.clientX - Ox.startX,
              Jx = xx.clientY - Ox.startY;
            if (!Ox.moved && Math.hypot(Kx, Jx) < 5) return;
            const ox = !Ox.moved;
            var ix, Xx;
            (Ox.moved = !0, ox) && (Ox.ringStyle = null !== (ix = null === (Xx = rx.current) || void 0 === Xx ? void 0 : Xx.getAttribute("style")) && void 0 !== ix ? ix : null);
            const jx = (0, gx.z)(Dx.width, Dx.height, Ix);
            if (!Ox.home) {
              var Nx;
              Ox.to = {
                dx: 0,
                dy: 0
              }, Hx(Ox.id, Ox.to);
              const xx = tx(Ox.id),
                rx = null !== (Nx = Px(Ox, xx)) && void 0 !== Nx ? Nx : {
                  skew: {
                    x: 0,
                    y: 0
                  },
                  box: Ox.origin
                },
                Kx = (0, gx.c)(Ox.origin);
              Ox.home = {
                centre: xx ? (0, gx.c)(xx) : {
                  x: Kx.x - Ox.from.dx * Dx.width,
                  y: Kx.y - Ox.from.dy * Dx.height
                },
                anchor: rx
              }
            }
            const Ax = Ox.home;
            let fx = !1;
            const ax = xx => {
                fx = !1;
                let rx = (0, gx.n)(xx.box, Kx / Sx, Jx / Sx, jx);
                const hx = Dx.width / 2;
                if (cx && Math.abs((0, gx.c)(Ox.origin).x + rx.x - hx) <= 8 / Sx) {
                  const Hx = hx - (0, gx.c)(Ox.origin).x,
                    Kx = (0, gx.n)(xx.box, Hx, rx.y, jx);
                  fx = Math.abs(Kx.x - Hx) < .01, fx && (rx = Kx)
                }
                const tx = (0, gx.s)(Ox.from, rx.x - xx.skew.x, rx.y - xx.skew.y, Dx.width, Dx.height);
                Ox.to = CH(tx), Ox.anchor = xx, Hx(Ox.id, Ox.to)
              },
              zx = (0, gx.n)(Ax.anchor.box, Kx / Sx, Jx / Sx, jx),
              Wx = hx.current,
              Yx = (0, gx.c)(Ox.origin),
              ux = ((0, Fx.T)(Ox.id) ? 20 : 6) / Sx;
            if (Math.abs(Yx.x + zx.x - Ax.centre.x) <= ux && Math.abs(Yx.y + zx.y - Ax.centre.y) <= ux) Ox.to = {
              dx: 0,
              dy: 0
            }, Ox.anchor = Ax.anchor, fx = cx && Math.abs(Ax.centre.x - Dx.width / 2) < 1, Hx(Ox.id, Ox.to);
            else if (Ox.away) ax(Ox.away);
            else {
              var dx;
              ax(Ax.anchor), Ox.away = null !== (dx = Px(Ox, tx(Ox.id))) && void 0 !== dx ? dx : Ax.anchor, ax(Ox.away)
            }
            null === Wx || void 0 === Wx || Wx.classList.add("Shown"), null === Wx || void 0 === Wx || Wx.classList.toggle("Snapped", fx), (xx => {
              const Hx = rx.current;
              if (Hx) {
                const {
                  skew: Ox,
                  box: rx
                } = xx.anchor;
                Hx.style.left = rx.left * Sx + "px", Hx.style.top = rx.top * Sx + "px", Hx.style.width = (rx.right - rx.left) * Sx + "px", Hx.style.height = (rx.bottom - rx.top) * Sx + "px", Hx.style.translate = `${((xx.to.dx-xx.from.dx)*Dx.width+Ox.x)*Sx}px ${((xx.to.dy-xx.from.dy)*Dx.height+Ox.y)*Sx}px`
              }
            })(Ox)
          },
          onPointerUp: xx => {
            zx(xx, !0)
          },
          onPointerCancel: xx => {
            zx(xx, !1)
          }
        }
      }
    }
    var yH = Ox(10397);

    function vH(xx, Hx) {
      return Object.keys(xx).filter((xx => xx !== Hx)).map((Hx => xx[Hx]))
    }

    function xO(xx) {
      return xx.map((xx => {
        let {
          id: Hx,
          box: Ox
        } = xx;
        return `${Hx}:${Ox.left},${Ox.top},${Ox.right},${Ox.bottom}`
      })).join(";")
    }

    function HO(xx) {
      const Hx = [],
        Ox = Hx => (0, Fx.T)(Hx) && !xx.documentElement.classList.contains((0, yx.I)(Hx));
      for (const Jx of xx.querySelectorAll(`[${mx.f}]`)) {
        const xx = Ox(Jx.getAttribute(mx.f)) ? Jx.querySelector(".ScaleOnHover") : null,
          rx = (null !== xx && void 0 !== xx ? xx : Jx).getBoundingClientRect();
        (rx.width > 0 || rx.height > 0) && Hx.push({
          id: Jx.getAttribute(mx.f),
          box: (0, gx.j)(rx)
        })
      }
      const rx = xx => (0, gx.F)(Hx.filter((Hx => {
          let {
            id: Ox
          } = Hx;
          return xx(Ox)
        })).map((xx => {
          let {
            box: Hx
          } = xx;
          return Hx
        }))),
        Kx = {};
      for (const Jx of new Set(Hx.map((xx => xx.id)))) Kx[Jx] = rx((xx => xx === Jx));
      for (const [Jx, tx] of mx.o) {
        const xx = rx((xx => tx.has(xx)));
        xx && (Kx[Jx] = xx)
      }
      const hx = xx.querySelector(".TouchInventoryKeys"),
        cx = hx ? (0, gx.j)(hx.getBoundingClientRect()) : null;
      return {
        boxes: Kx,
        pieces: Hx,
        pairHome: cx
      }
    }

    function OO(xx, Hx, Ox) {
      const rx = Hx.right - Hx.left,
        Kx = Hx.bottom - Hx.top;
      return eH(xx, "cluster", (Hx => {
        const hx = Ox => {
            Hx(Ox);
            const rx = [...xx.querySelectorAll(`[${mx.f}]:not(.HudPreviewGhost)`)].filter((xx => mx.c.has(xx.getAttribute(mx.f)))).map((xx => (0, gx.j)(xx.getBoundingClientRect()))),
              Kx = (0, gx.F)(rx);
            return Kx ? {
              w: Kx.right - Kx.left,
              h: Kx.bottom - Kx.top
            } : null
          },
          cx = xx => !xx || xx.w <= rx && xx.h <= Kx,
          Jx = hx(1),
          tx = hx(Fx.h);
        if (!Jx || cx(tx)) return Fx.h;
        const Sx = (xx, Hx, Ox) => Hx > xx ? 1 + (Ox - xx) * (Fx.h - 1) / (Hx - xx) : Fx.h;
        let Dx = Math.floor(Math.min(Fx.h, Sx(Jx.w, tx.w, rx), Sx(Jx.h, tx.h, Kx)) / Ox + 1e-6) * Ox;
        for (; Dx > 1 && !cx(hx(Dx));) Dx = Math.round(100 * (Dx - Ox)) / 100;
        return Math.max(1, Dx)
      }))
    }

    function rO(xx) {
      QH(document, xx, {
        keysAbove: !1
      });
      const Hx = parseFloat(getComputedStyle(xx.documentElement).getPropertyValue("--touch-hotbar-ends-spare")),
        Ox = Number.isFinite(Hx) && Hx < 0;
      return QH(document, xx, {
        keysAbove: Ox
      }), (0, yH.d)(xx), Ox
    }

    function KO(xx) {
      const Hx = xx.querySelector(".TouchInventoryKey.ShopKey");
      return null !== Hx && "1" === getComputedStyle(Hx).getPropertyValue("--touch-shop-above").trim()
    }

    function hO(xx, Hx) {
      let {
        layout: Ox,
        orientation: rx,
        viewport: hx,
        replicaKey: cx,
        joystickFixed: Jx,
        busy: tx
      } = Hx;
      const [Sx, Dx] = (0, Kx.useState)(null), [ox, ix] = (0, Kx.useState)({
        boxes: {},
        pieces: []
      }), [Xx, Ix] = (0, Kx.useState)({
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }), [jx, Nx] = (0, Kx.useState)(!1), [Ax, fx] = (0, Kx.useState)(!1), [Tx, ax] = (0, Kx.useState)(!1), Px = (0, Kx.useCallback)((xx => {
        fx(xx), xx && ax(!0)
      }), []), zx = Ox.hudLayouts[rx].hudSafe;
      (0, Kx.useLayoutEffect)((() => {
        const Hx = xx.current.contentDocument;
        Hx.open(), Hx.write("<!DOCTYPE html><html><head></head><body></body></html>"), Hx.close(), Dx(Hx)
      }), [xx]);
      const Wx = (0, Kx.useCallback)((() => {
          Sx && ((0, kx.w)(Sx), ix(HO(Sx)), Ix(function(xx, Hx) {
            const Ox = lH(xx),
              [rx, Kx, hx, cx] = Hx ? (0, yx.z)(Hx, window.innerWidth, window.innerHeight, Ox) : Ox;
            return {
              top: rx,
              right: Kx,
              bottom: hx,
              left: cx
            }
          }(Sx, zx)))
        }), [Sx, zx]),
        Yx = (0, Kx.useCallback)((() => {
          Sx && Nx(rO(Sx))
        }), [Sx]),
        Fx = (0, Kx.useRef)((() => {}));
      return Fx.current = () => {
        Yx(), tx() || Wx()
      }, (0, Kx.useLayoutEffect)((() => {
        if (Sx) return MH(document, Sx, (() => {
          Fx.current()
        }), Px)
      }), [Sx, Px]), (0, Kx.useLayoutEffect)(Yx, [Yx, hx]), (0, Kx.useLayoutEffect)((() => {
        Sx && (QH(document, Sx, {
          keysAbove: jx
        }), sH(document, Sx, Ox, rx, Jx), Yx(), Wx())
      }), [Sx, Ox, rx, jx, cx, Jx, hx, Wx, Yx]), (0, Kx.useEffect)((() => {
        var xx;
        if (!Sx) return;
        const Hx = new ResizeObserver((() => {
          tx() || Wx()
        }));
        for (const Ox of Sx.querySelectorAll(`[${mx.f}]`)) Hx.observe(Ox);
        return null === (xx = Sx.fonts) || void 0 === xx || xx.ready.then(Wx), () => {
          Hx.disconnect()
        }
      }), [Sx, Wx, tx, cx]), {
        doc: Sx,
        boxes: ox.boxes,
        pieces: ox.pieces,
        insets: Xx,
        keysAbove: jx,
        ready: Ax,
        settled: Tx
      }
    }
    const cO = ["Above", "Below", "Left", "Right"];

    function JO(xx, Hx, Ox, rx, Kx) {
      const hx = Ox[xx],
        cx = (hx.left + hx.right) / 2,
        Jx = (hx.top + hx.bottom) / 2,
        tx = (7.5 * Hx.length + 14) / rx,
        Sx = 18 / rx,
        Dx = {
          Above: {
            left: cx - tx / 2,
            top: hx.top - Sx,
            right: cx + tx / 2,
            bottom: hx.top
          },
          Below: {
            left: cx - tx / 2,
            top: hx.bottom,
            right: cx + tx / 2,
            bottom: hx.bottom + Sx
          },
          Left: {
            left: hx.left - tx,
            top: Jx - Sx / 2,
            right: hx.left,
            bottom: Jx + Sx / 2
          },
          Right: {
            left: hx.right,
            top: Jx - Sx / 2,
            right: hx.right + tx,
            bottom: Jx + Sx / 2
          }
        },
        ox = vH(Ox, xx),
        ix = {
          left: 0,
          top: 0,
          right: Kx.width,
          bottom: Kx.height
        };
      return cO[(0, gx.r)(cO.map((xx => Dx[xx])), ox, {
        bounds: ix
      })]
    }

    function tO() {
      const [xx, Hx] = (0, Bx.e)();
      return (0, Kx.useMemo)((() => ({
        width: xx,
        height: Hx
      })), [xx, Hx])
    }

    function SO(xx) {
      var Hx;
      const {
        layout: Ox,
        orientation: hx,
        selected: cx,
        onSelect: Jx,
        onMove: Sx,
        canMove: Dx,
        actionButtons: ox,
        joystickFixed: ix,
        presence: Xx,
        keyNames: jx,
        maxHeight: Nx,
        fill: Ax = !1,
        apiRef: fx
      } = xx, {
        t: Tx
      } = (0, rx.D)(), ax = tO(), zx = (null !== (Hx = (0, Ix.k)("maxAuraLevel")) && void 0 !== Hx ? Hx : 0) > 0, Wx = Ox.hudLayouts[hx], Yx = (0, Kx.useRef)(null), ux = (0, Kx.useRef)(null), dx = (0, Kx.useRef)(null), Gx = (0, Kx.useRef)(null), bx = (0, Kx.useRef)(null), Mx = (0, Kx.useRef)(null), sx = (0, Zx.c)(Yx).width, nx = Ax ? 1 : sx > 0 ? (0, gx.x)(sx, ax.width, ax.height, Nx) : 0, lx = (0, Kx.useRef)((() => !1)), ex = (0, Kx.useCallback)((() => lx.current()), []), px = `${ox}:${ix}:${zx}`, {
        doc: Ex,
        boxes: Rx,
        pieces: Ux,
        insets: qx,
        keysAbove: Lx,
        ready: wx,
        settled: Bx
      } = hO(dx, {
        layout: Ox,
        orientation: hx,
        viewport: ax,
        replicaKey: px,
        joystickFixed: ix,
        busy: ex
      }), vx = (0, Kx.useCallback)((xx => {
        Ex && sH(document, Ex, xx, hx, ix)
      }), [Ex, hx, ix]), xH = (0, Kx.useCallback)((xx => {
        if (!Ex || !Bx) return null;
        vx(xx);
        const Hx = rO(Ex),
          Ox = function(xx, Hx) {
            let {
              boxes: Ox,
              pieces: rx,
              pairHome: Kx
            } = xx;
            const hx = rx.find((xx => mx.l.has(xx.id)));
            if (!hx || !Kx) return Ox;
            const cx = (0, gx.c)(Kx),
              Jx = Hx(hx.id),
              tx = UH(hx.box) / Jx / 2,
              Sx = (hx.box.bottom - hx.box.top) / Jx / 2;
            return {
              ...Ox,
              inventory: {
                left: cx.x - tx,
                top: cx.y - Sx,
                right: cx.x + tx,
                bottom: cx.y + Sx
              }
            }
          }(HO(Ex), (Hx => (0, Fx.E)(xx, hx, Hx)[2]));
        return {
          boxes: Ox,
          keysAbove: Hx,
          shopAlone: KO(Ex)
        }
      }), [Ex, Bx, vx, hx]), HH = (0, Kx.useRef)(null), OH = (0, Kx.useRef)(null), rH = (0, Kx.useRef)(Ox);
      rH.current = Ox;
      const KH = (0, Kx.useCallback)((() => {
        null !== HH.current && (cancelAnimationFrame(HH.current), HH.current = null)
      }), []);
      (0, Kx.useEffect)((() => KH), [Ox, KH]);
      const hH = (0, Kx.useRef)(-1 / 0),
        {
          lockable: cH
        } = xx,
        JH = (0, Kx.useCallback)((xx => {
          if (vx(xx), hH.current = performance.now(), !Bx || 0 === Ox.hudLayouts[hx].hudLocked.length) return;
          const Hx = Ox;
          KH(), HH.current = requestAnimationFrame((() => {
            var Ox;
            if (HH.current = null, rH.current !== Hx) return;
            const rx = (null === (Ox = OH.current) || void 0 === Ox ? void 0 : Ox.from) === Hx ? OH.current.measured : xH(Hx);
            rx && (OH.current = {
              from: Hx,
              measured: rx
            }), vx(rx ? LH(Hx, xx, hx, ax, xH, {
              canKeep: cH,
              passes: 1,
              before: rx
            }) : xx)
          }))
        }), [vx, Bx, Ox, hx, ax, xH, cH, KH]),
        tH = kH({
          preview: (xx, Hx) => {
            Hx ? JH((0, Fx.ob)(Ox, hx, xx, Hx)) : (KH(), vx(Ox))
          },
          stageRef: ux,
          ringRef: Gx,
          centreLineRef: bx,
          snapCentre: Ox.hudSnapCentre,
          ready: Bx,
          measure: xx => {
            const Hx = Ex && wx ? HO(Ex).boxes[xx] : void 0;
            return Hx && (0, gx.k)(Hx, ax.width, ax.height) ? Hx : null
          },
          k: nx,
          viewport: ax,
          boxes: Rx,
          pieces: Ux,
          selected: cx,
          insets: qx,
          layout: Wx,
          canMove: Dx,
          onSelect: Jx,
          onMove: (xx, Hx, Ox) => {
            KH(), Sx(xx, Hx, Ox)
          }
        });
      (0, Kx.useLayoutEffect)((() => {
        lx.current = tH.busy
      }), [tH.busy]);
      const SH = (0, Kx.useRef)([]),
        DH = (0, Kx.useRef)(Wx.hudElements);
      (0, Kx.useEffect)((() => {
        for (const Kx of Object.keys(Wx.hudElements)) {
          var xx, Hx, Ox, rx;
          (null !== (xx = null === (Hx = Wx.hudElements[Kx]) || void 0 === Hx ? void 0 : Hx[2]) && void 0 !== xx ? xx : 1) > (null !== (Ox = null === (rx = DH.current[Kx]) || void 0 === rx ? void 0 : rx[2]) && void 0 !== Ox ? Ox : 1) && Dx(Kx) && !(0, kx.v)(Kx, Wx.hudElements[Kx]) && SH.current.push(...(0, mx.G)(Kx, Lx, Dx))
        }
        DH.current = Wx.hudElements
      }), [Wx.hudElements, Dx, Lx]), (0, Kx.useEffect)((() => {
        if (!wx) return;
        const xx = (0, gx.z)(ax.width, ax.height, qx);
        for (const Ox of (0, mx.D)(SH.current.splice(0), Rx, xx, Dx)) {
          const rx = Rx[Ox];
          if (!rx || tH.busy() || !(0, gx.k)(rx, ax.width, ax.height)) continue;
          const Kx = (0, gx.C)(rx, xx);
          if (0 !== Kx.x || 0 !== Kx.y) {
            var Hx;
            const [xx, rx] = null !== (Hx = Wx.hudElements[Ox]) && void 0 !== Hx ? Hx : [0, 0];
            Sx(Ox, xx + Kx.x / ax.width, rx + Kx.y / ax.height)
          }
        }
      }), [Rx, wx]), (0, Kx.useImperativeHandle)(fx, (() => ({
        setScale: (xx, Hx) => {
          JH((0, Fx.ob)(Ox, hx, xx, {
            scale: Hx
          }))
        },
        setKeyStyle: xx => {
          vx({
            ...Ox,
            ...xx
          })
        },
        keepLocks: (xx, Hx) => (KH(), LH(xx, Hx, hx, ax, xH, {
          canKeep: cH
        })),
        setSafe: xx => {
          const Hx = (0, yx.z)(xx, ax.width, ax.height, lH(null !== Ex && void 0 !== Ex ? Ex : document));
          JH((0, Fx.sb)(Ox, hx, xx)), Mx.current && (Mx.current.style.inset = Hx.map((xx => xx * nx + "px")).join(" "))
        }
      })), [vx, JH, xH, KH, cH, Ex, Ox, hx, ax, nx]);
      const oH = (0, Fx.q)(Wx.hudElements),
        iH = cx ? Rx[cx] : void 0,
        XH = cx ? (0, mx.z)(cx, ox, Tx, jx) : "",
        IH = (0, zH.f)(ax.width, ax.height),
        jH = cx ? (0, Cx.h)(cx, Ux, Wx, IH) : [],
        NH = new Set((0, kx.n)(Wx.hudElements)),
        AH = (0, kx.B)(Wx, (0, kx.y)(Xx.rowIcons)).state,
        TH = jH.join(),
        PH = (0, Kx.useRef)(xx.onReady);
      PH.current = xx.onReady, (0, Kx.useEffect)((() => {
        var xx;
        null === (xx = PH.current) || void 0 === xx || xx.call(PH, Bx)
      }), [Bx]);
      const WH = (0, Kx.useRef)(xx.onMeasured);
      (0, Kx.useLayoutEffect)((() => {
        WH.current = xx.onMeasured
      }));
      const YH = (0, Kx.useRef)({
          layout: null,
          input: "",
          caps: {}
        }),
        FH = [xO(Ux), ax.width, ax.height, qx.top, qx.right, qx.bottom, qx.left, wx, px].join("|");
      (0, Kx.useEffect)((() => {
        const xx = TH ? TH.split(",") : [],
          Hx = () => {
            var Hx;
            null === (Hx = WH.current) || void 0 === Hx || Hx.call(WH, Rx, xx, YH.current.caps)
          };
        let Ox;
        const rx = () => {
          const xx = rH.current;
          if (!Ex || xx === YH.current.layout && FH === YH.current.input) return !1;
          const Kx = hH.current + 250 - performance.now();
          return xx === YH.current.layout && (Kx > 0 || ex()) ? (Ox = setTimeout((() => {
            rx() && Hx()
          }), Math.max(Kx, 62.5)), !1) : (YH.current = {
            layout: xx,
            input: FH,
            caps: {
              hotbar: pH(Ex, aH),
              cluster: OO(Ex, (0, gx.z)(ax.width, ax.height, qx), aH)
            }
          }, !0)
        };
        return rx(), Hx(), () => {
          clearTimeout(Ox)
        }
      }), [Rx, TH, Ex, ax, qx, FH, ex]);
      const uH = xx => ({
        left: xx.left * nx,
        top: xx.top * nx,
        width: (xx.right - xx.left) * nx,
        height: (xx.bottom - xx.top) * nx
      });
      return (0, Px.jsx)("div", {
        ref: Yx,
        className: tx()("HudPreviewBox", {
          Fill: Ax
        }),
        style: {
          height: ax.height * nx
        },
        children: (0, Px.jsxs)("div", {
          ref: ux,
          className: "HudPreviewStage",
          style: {
            width: ax.width * nx,
            height: ax.height * nx
          },
          children: [(0, Px.jsx)("iframe", {
            ref: dx,
            className: "HudPreviewFrame",
            title: Tx("hudLayout:preview"),
            "aria-hidden": !0,
            tabIndex: -1,
            style: {
              width: ax.width,
              height: ax.height,
              transform: `scale(${nx})`
            }
          }), Ex && (0, Vx.createPortal)((0, Px.jsx)(fH, {
            presence: Xx,
            portraitPhone: IH,
            hidden: oH,
            actionButtons: ox,
            joystickFixed: ix,
            keysAbove: Lx,
            auraBar: zx,
            trayState: AH,
            moved: NH
          }), Ex.body), (0, Px.jsxs)("div", {
            className: "HudPreviewOverlay",
            ...tH.handlers,
            children: [(0, Px.jsx)("div", {
              ref: Mx,
              className: "HudPreviewSafeZone",
              style: {
                top: qx.top * nx,
                right: qx.right * nx,
                bottom: qx.bottom * nx,
                left: qx.left * nx
              }
            }), Ux.map(((xx, Hx) => {
              let {
                id: Ox,
                box: rx
              } = xx;
              return (0, Px.jsx)("div", {
                className: "HudPreviewHandle",
                style: uH((0, gx.p)(rx, 40 / nx))
              }, `${Ox}:${Hx}`)
            })), Wx.hudLocked.map((xx => {
              const Hx = Rx[xx];
              return Hx && (0, Px.jsx)("span", {
                className: "HudPreviewLockBadge",
                style: {
                  left: Hx.right * nx,
                  top: Hx.top * nx
                },
                children: (0, Px.jsx)(Qx.e, {
                  name: "lock"
                })
              }, xx)
            })), (0, Px.jsx)("div", {
              ref: bx,
              className: "HudPreviewCentreLine",
              style: {
                left: ax.width / 2 * nx
              }
            }), cx && iH && (0, Px.jsx)("div", {
              ref: Gx,
              className: tx()("HudPreviewRing", {
                Fixed: !Dx(cx),
                Overlap: jH.length > 0
              }),
              style: uH(iH),
              children: (0, Px.jsx)("span", {
                className: tx()("HudPreviewRingLabel", JO(cx, XH, Rx, nx, ax)),
                children: XH
              })
            })]
          })]
        })
      })
    }

    function DO(xx, Hx) {
      (0, Kx.useEffect)((() => {
        var Ox;
        null === (Ox = xx.current) || void 0 === Ox || Ox.toggleAttribute("inert", Hx)
      }), [xx, Hx])
    }
    const oO = "hudFullScreen";

    function iO(xx) {
      let {
        onScale: Hx,
        onHidden: Ox,
        onReset: hx,
        locked: cx,
        lockable: Jx,
        onLocked: tx,
        onClose: Dx,
        ...ox
      } = xx;
      const {
        t: ix
      } = (0, rx.D)(), Xx = (0, Kx.useRef)(null);
      (0, wx.m)("popup", Xx, Dx),
      function(xx) {
        const Hx = (0, Kx.useRef)(xx);
        Hx.current = xx, (0, Kx.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [oO]: !0
          }, "");
          let xx = !1;
          const Ox = () => {
            xx = !0, Hx.current()
          };
          return window.addEventListener("popstate", Ox), () => {
            var Hx;
            window.removeEventListener("popstate", Ox), !xx && null !== (Hx = window.history.state) && void 0 !== Hx && Hx[oO] && window.history.back()
          }
        }), [])
      }(Dx), (0, Kx.useEffect)((() => {
        function xx(xx) {
          "Escape" === xx.key && (xx.stopPropagation(), Dx())
        }
        return window.addEventListener("keydown", xx, !0), () => {
          window.removeEventListener("keydown", xx, !0)
        }
      }), [Dx]);
      const {
        selected: Ix
      } = ox, jx = (0, Kx.useRef)(null), Nx = (0, Kx.useRef)(null), [Ax, fx] = (0, Kx.useState)(!1);
      DO(Nx, !Ax);
      const [Tx, ax] = (0, Kx.useState)(null), [zx, Wx] = (0, Kx.useState)([]), [Yx, Fx] = TH(), ux = (0, Kx.useRef)(ox.selected);
      ux.current = ox.selected;
      const dx = (0, Kx.useRef)({}),
        Gx = (0, Kx.useCallback)((() => {
          const xx = jx.current;
          xx && ax(function(xx, Hx, Ox) {
            var rx;
            const {
              innerWidth: Kx,
              innerHeight: hx
            } = window, cx = xx.offsetWidth, Jx = xx.offsetHeight, tx = Math.max(nH()[0], 6), Sx = [];
            for (const ix of [tx, .2 * hx, .5 * hx - Jx / 2, .33 * hx])
              for (const xx of [.5, .3, .7]) Sx.push({
                left: Math.max(0, Math.min(Kx - cx - 6, Math.max(6, Kx * xx - cx / 2))),
                top: ix
              });
            const Dx = Sx.map((xx => ({
                left: xx.left - 6,
                top: xx.top - 6,
                right: xx.left + cx + 6,
                bottom: xx.top + Jx + 6
              }))),
              ox = vH(Hx, Ox);
            return Sx[(0, gx.r)(Dx, ox, {
              avoid: Ox && null !== (rx = Hx[Ox]) && void 0 !== rx ? rx : null
            })]
          }(xx, dx.current, ux.current))
        }), []),
        bx = (0, Kx.useCallback)(((xx, Hx, Ox) => {
          Wx(Hx), Fx(Ox), dx.current = xx, Gx()
        }), [Gx, Fx]);
      return (0, Kx.useLayoutEffect)(Gx, [ox.selected, Gx]), (0, Vx.createPortal)((0, Px.jsxs)("div", {
        ref: Xx,
        className: "HudFullScreenEditor",
        children: [(0, Px.jsx)(SO, {
          ...ox,
          maxHeight: window.innerHeight,
          fill: !0,
          onMeasured: bx,
          onReady: fx,
          lockable: Jx
        }), (0, Px.jsxs)("div", {
          ref: jx,
          className: "HudFullScreenToolbar",
          style: null === Tx ? void 0 : {
            left: Tx.left,
            top: Tx.top,
            transform: "none"
          },
          children: [(0, Px.jsx)("div", {
            ref: Nx,
            className: "HudFullScreenControls",
            children: (0, Px.jsx)(PH, {
              selected: Ix,
              layout: ox.layout.hudLayouts[ox.orientation],
              actionButtons: ox.actionButtons,
              keyNames: ox.keyNames,
              overlaps: zx,
              scaleCaps: Yx,
              onScale: Hx,
              onHidden: Ox,
              onReset: hx,
              locked: cx,
              lockable: Jx,
              onLocked: tx,
              joystickFixed: ox.joystickFixed
            })
          }), (0, Px.jsx)(Sx.g, {
            className: "HudFullScreenDone",
            onClick: Dx,
            padDefaultFocus: !0,
            children: ix("hudLayout:done")
          })]
        })]
      }), document.body)
    }
    var XO = Ox(10410);
    const IO = [{
      colour: Ox(3684).e,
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

    function jO(xx) {
      let {
        colour: Hx,
        previewApi: Ox
      } = xx;
      const {
        t: hx
      } = (0, rx.D)(), [cx, Jx] = (0, Kx.useState)(null), tx = (0, Kx.useRef)(null), Sx = (0, Kx.useRef)(), Dx = (0, Kx.useRef)(!1), ox = (0, Kx.useCallback)((() => {
        clearTimeout(Sx.current), null !== tx.current && ((0, Fx.$)(tx.current), tx.current = null)
      }), []);
      return (0, Kx.useEffect)((() => ox), [ox]), (0, Px.jsx)(XO.e, {
        label: hx("hudLayout:keyColour"),
        value: null !== cx && void 0 !== cx ? cx : Hx,
        swatches: IO.map((xx => ({
          colour: xx.colour,
          label: hx(`hudLayout:keyColour_${xx.name}`)
        }))),
        customLabel: hx("hudLayout:keyColourCustom"),
        onChange: xx => {
          var Hx;
          tx.current = xx, Jx(xx), null === (Hx = Ox.current) || void 0 === Hx || Hx.setKeyStyle({
            hudKeyColour: xx
          }), clearTimeout(Sx.current), Sx.current = setTimeout((() => {
            ox(), Jx(null)
          }), 250), Dx.current || (Dx.current = !0, (0, Wx.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: "colour"
          }))
        }
      })
    }
    const NO = xx => `${Math.round(100*xx)}%`;

    function AO(xx) {
      let {
        info: Hx,
        tuple: Ox,
        props: Kx
      } = xx;
      const {
        t: hx
      } = (0, rx.D)();
      return (0, Px.jsx)(Xx.j, {
        name: hx("hudLayout:size"),
        min: Fx.l,
        max: Fx.h,
        step: aH,
        initValue: Ox[2],
        disabled: Kx.locked.has(Hx.id),
        selectableMax: Kx.scaleCaps[Hx.id],
        cappedNote: hx("hudLayout:sizeCapped"),
        format: NO,
        onChange: xx => {
          Kx.onScalePreview(Hx.id, xx)
        },
        onChangeComplete: xx => {
          Kx.onScale(Hx.id, xx)
        }
      })
    }

    function fO(xx) {
      const {
        t: Hx
      } = (0, rx.D)(), {
        present: Ox,
        elements: hx,
        selected: cx,
        onSelect: Jx,
        onHidden: Sx,
        onReset: Dx,
        note: ox,
        actionButtons: ix,
        keyNames: Xx,
        sizeBesidePreview: Ix,
        locked: jx,
        lockable: Nx,
        onLocked: Ax
      } = xx, {
        rowIconsOpen: fx,
        onRowIconsOpen: Tx
      } = xx, ax = (0, Kx.useRef)(null), zx = null !== cx && (fx || !(0, Fx.T)(cx));
      return (0, Kx.useEffect)((() => {
        var xx;
        const Hx = cx ? null === (xx = ax.current) || void 0 === xx ? void 0 : xx.querySelector(`[data-hud-row="${cx}"]`) : null;
        if (!Hx) return;
        const Ox = Hx.closest(".SettingsMenuRight"),
          rx = performance.now();
        let Kx = null;
        const hx = () => {
            clearInterval(tx), null === Ox || void 0 === Ox || Ox.removeEventListener("scroll", Jx)
          },
          Jx = () => {
            BH() || hx()
          },
          tx = setInterval((() => {
            const xx = performance.now();
            xx - rx > 1500 ? hx() : BH() ? Kx = null : null === Kx ? Kx = xx : xx - Kx >= 150 && (hx(), function(xx) {
              var Hx;
              const Ox = xx.closest(".SettingsMenuRight"),
                rx = null === (Hx = xx.closest(".HudLayoutSettings")) || void 0 === Hx ? void 0 : Hx.querySelector(".HudLayoutPreviewBox");
              if (!Ox || !rx) return;
              const Kx = rx.getBoundingClientRect().bottom + 8,
                hx = Ox.getBoundingClientRect().bottom - 8,
                cx = xx.getBoundingClientRect();
              cx.top < Kx ? Ox.scrollBy({
                top: cx.top - Kx,
                behavior: "smooth"
              }) : cx.bottom > hx && Ox.scrollBy({
                top: Math.min(cx.bottom - hx, cx.top - Kx),
                behavior: "smooth"
              })
            }(Hx))
          }), 50);
        return null === Ox || void 0 === Ox || Ox.addEventListener("scroll", Jx, {
          passive: !0
        }), hx
      }), [cx, zx]), (0, Px.jsx)("div", {
        ref: ax,
        className: "SettingBoxGroup HudElementList",
        children: mx.k.filter((xx => Ox.has(xx.id) && (fx || !(0, Fx.T)(xx.id)))).map((Ox => {
          const rx = (0, Fx.I)(hx, Ox.id),
            Kx = (0, Fx.u)(hx, Ox.id),
            ax = Ox.id === cx,
            zx = Ox.scale && !Ix,
            Wx = ox(Ox.id, ax);
          return (0, Px.jsxs)("div", {
            "data-hud-row": Ox.id,
            className: tx()("SettingBox HudElementRow", {
              Open: ax,
              Hidden: Kx,
              Child: void 0 !== Ox.parent,
              Grandchild: (0, mx.s)(Ox.id).length > 1
            }),
            children: [(0, Px.jsxs)("div", {
              className: "HudElementRowHead",
              children: [(0, Px.jsx)("button", {
                type: "button",
                className: "HudElementRowName",
                "aria-expanded": zx ? ax : void 0,
                onClick: () => {
                  Jx(Ox.id)
                },
                children: (0, Px.jsxs)("span", {
                  className: "HudElementRowLabel",
                  children: [(0, mx.z)(Ox.id, ix, Hx, Xx), Ox.scale && 1 !== rx[2] && !(ax && zx) && (0, Px.jsxs)(Px.Fragment, {
                    children: [" ", (0, Px.jsx)("span", {
                      className: "HudElementRowSize",
                      children: NO(rx[2])
                    })]
                  }), zx && (0, Px.jsxs)(Px.Fragment, {
                    children: [" ", (0, Px.jsx)("span", {
                      className: "HudElementRowChevron",
                      children: "\u25be"
                    })]
                  })]
                })
              }), (0, Px.jsx)(ex, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: Ox.id,
                actionButtons: ix,
                keyNames: Xx,
                locked: jx.has(Ox.id),
                lockable: Nx(Ox.id),
                onLocked: Ax
              }), "menu" === Ox.id && (0, Px.jsx)(px, {
                className: "HudElementRowIcon",
                open: fx,
                name: (0, mx.z)(Ox.id, ix, Hx, Xx),
                onToggle: Tx
              }), "menu" !== Ox.id && (0, Px.jsx)(nx, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: Ox.id,
                elements: hx,
                actionButtons: ix,
                keyNames: Xx,
                onHidden: Sx
              }), (0, Px.jsx)(lx, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                onlyWhenMoved: !0,
                locked: jx.has(Ox.id),
                id: Ox.id,
                elements: hx,
                actionButtons: ix,
                keyNames: Xx,
                onReset: Dx
              })]
            }), ax && zx && (0, Px.jsx)(AO, {
              info: Ox,
              tuple: rx,
              props: xx
            }), Wx && (0, Px.jsx)("div", {
              className: "HudElementNote",
              children: Wx
            })]
          }, Ox.id)
        }))
      })
    }

    function TO(xx) {
      let {
        preview: Hx,
        quick: Ox,
        onFullScreen: hx,
        resting: cx,
        onSidePanel: Jx
      } = xx;
      const {
        t: tx
      } = (0, rx.D)(), Dx = tO(), ox = (0, Kx.useRef)(null), {
        width: ix
      } = (0, Zx.c)(ox), Xx = Math.floor(Dx.width * Math.min(1, Hx.maxHeight / Dx.height)), Ix = ix - Xx - 12, jx = Ix >= 130, Nx = ix > 0;
      (0, Kx.useEffect)((() => {
        Nx && Jx(jx)
      }), [Nx, jx, Jx]);
      const Ax = (0, gx.x)(jx ? Xx : ix, Dx.width, Dx.height, Hx.maxHeight),
        fx = cx ? (0, Px.jsx)("div", {
          className: "HudPreviewResting",
          style: {
            height: Dx.height * Ax
          }
        }) : (0, Px.jsx)(SO, {
          ...Hx
        }),
        Tx = xx => (0, Px.jsxs)(Sx.R, {
          className: "HudLayoutFullScreenButton",
          ariaLabel: tx("hudLayout:fullScreen"),
          analyticsClick: {
            id: "hud_layout.full_screen"
          },
          onClick: hx,
          children: [(0, Px.jsx)(Qx.e, {
            name: "expand"
          }), xx && (0, Px.jsx)("span", {
            children: tx("hudLayout:fullScreen")
          })]
        });
      return (0, Px.jsxs)("div", {
        ref: ox,
        className: "SettingBox HudLayoutPreviewBox",
        children: [ix > 0 && jx && (0, Px.jsxs)("div", {
          className: "HudLayoutPreviewRow",
          children: [(0, Px.jsx)("div", {
            style: {
              width: Xx
            },
            children: fx
          }), (0, Px.jsx)("div", {
            className: "HudLayoutSidePanel",
            children: (0, Px.jsx)(PH, {
              selected: Hx.selected,
              ...Ox,
              joystickFixed: Hx.joystickFixed,
              extra: Tx(!Hx.selected || Ix >= 278)
            })
          })]
        }), ix > 0 && !jx && (0, Px.jsxs)(Px.Fragment, {
          children: [fx, (0, Px.jsx)("div", {
            className: "HudLayoutCornerButton",
            children: Tx(!1)
          })]
        })]
      })
    }
    var aO = Ox(5495),
      PO = Ox(3673),
      zO = Ox(3618);
    const WO = xx => {
      const Hx = yx.r * ("sides" === xx ? window.innerWidth : window.innerHeight);
      return Math.min(64, 2 * Math.floor(Hx / 2))
    };

    function YO(xx, Hx, Ox) {
      const [rx, Kx, hx, cx] = xx;
      return "sides" === Hx ? [rx, Ox, hx, Ox] : [Ox, Kx, Ox, cx]
    }
    const FO = [null, null, null, null],
      uO = xx => `${xx}px`;

    function dO(xx) {
      let {
        safe: Hx,
        onPreview: Ox,
        onCommit: hx
      } = xx;
      const {
        t: cx
      } = (0, rx.D)(), Jx = (0, yx.z)(null !== Hx && void 0 !== Hx ? Hx : FO, window.innerWidth, window.innerHeight, lH(document).map(Math.round)), tx = (0, Kx.useRef)(null !== Hx && void 0 !== Hx ? Hx : FO);
      tx.current = null !== Hx && void 0 !== Hx ? Hx : FO;
      const Dx = xx => {
        const Hx = Math.min(WO(xx), "sides" === xx ? Math.max(Jx[1], Jx[3]) : Math.max(Jx[0], Jx[2]));
        return (0, Px.jsx)(Xx.j, {
          name: cx("sides" === xx ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
          min: 0,
          max: WO(xx),
          step: 2,
          initValue: Hx,
          format: uO,
          onChange: Hx => {
            Ox(YO(tx.current, xx, Hx))
          },
          onChangeComplete: rx => {
            if (rx === Hx) return void Ox(tx.current);
            const Kx = YO(tx.current, xx, rx);
            tx.current = Kx, hx(Kx), (0, Wx.reportAnalyticsClick)({
              id: "hud_layout.safe_zone",
              value: xx
            })
          }
        })
      };
      return (0, Px.jsxs)("div", {
        className: "SettingBoxGroup HudSafeZone",
        children: [(0, Px.jsxs)("div", {
          className: "SettingBox HudSafeZoneHeader",
          children: [(0, Px.jsx)("div", {
            children: cx("hudLayout:safeZone")
          }), (0, Px.jsx)(Sx.R, {
            active: null === Hx,
            pressed: null === Hx,
            onClick: () => {
              hx(null)
            },
            children: cx("hudLayout:safeZoneAuto")
          })]
        }), Dx("sides"), Dx("ends")]
      })
    }
    const GO = {
      cluster: "hudLayout:clusterNote",
      inventory: "hudLayout:inventoryNote",
      menu: "hudLayout:menuNote",
      arrows: "hudLayout:arrowsNote",
      sprint: "hudLayout:sprintNote",
      effects: "hudLayout:effectsNote",
      zoom: "hudLayout:zoomNote",
      drop: "hudLayout:dropNote"
    };

    function bO() {
      const {
        t: xx
      } = (0, rx.D)(), Hx = (0, Fx.lb)(), {
        clientEscMenuOptions: Ox
      } = (0, Dx.k)(["clientEscMenuOptions"]), hx = (0, ux.g)(), cx = Hx.hudLayouts[hx], [Jx, tx] = (0, Kx.useState)(null), {
        rowIconsOpen: ox,
        onRowIconsOpen: ix,
        select: Ix
      } = function(xx, Hx) {
        const [Ox, rx] = (0, Kx.useState)((() => Fx.J.some((Hx => void 0 !== xx.hudElements[Hx] || xx.hudLocked.includes(Hx))))), hx = (0, Kx.useCallback)((xx => {
          Hx(xx), (0, Fx.T)(xx) && rx(!0)
        }), [Hx]);
        return {
          rowIconsOpen: Ox,
          onRowIconsOpen: rx,
          select: hx
        }
      }(cx, tx), [jx, Nx] = (0, Kx.useState)([]), [Ax, fx] = (0, Kx.useState)(null), [Tx, ax] = TH(), zx = (0, Kx.useCallback)(((xx, Hx, Ox) => {
        Nx(Hx), ax(Ox);
        const rx = Object.keys(xx);
        fx((xx => (null === xx || void 0 === xx ? void 0 : xx.size) === rx.length && rx.every((Hx => xx.has(Hx))) ? xx : new Set(rx)))
      }), [ax]), {
        gameState: Yx
      } = (0, Dx.k)(["gameState"]), dx = (0, PO.j)(), bx = (0, zO.o)(), [Mx] = (0, Kx.useState)((() => {
        var xx, Hx, Ox, rx;
        return "inGame" === Yx ? (0, HH.B)(document, dx, {
          rightOfCamera: null !== (xx = null === (Hx = bx.rightOfCamera) || void 0 === Hx ? void 0 : Hx.icon) && void 0 !== xx ? xx : null,
          leftEnd: null !== (Ox = null === (rx = bx.leftEnd) || void 0 === rx ? void 0 : rx.icon) && void 0 !== Ox ? Ox : null
        }) : HH.e
      })), Qx = (0, Kx.useRef)(null), sx = (0, Kx.useRef)(null), nx = function(xx) {
        const [Hx, Ox] = (0, Kx.useState)((() => .4 * window.innerHeight));
        return (0, Kx.useLayoutEffect)((() => {
          var Hx;
          const rx = null === (Hx = xx.current) || void 0 === Hx ? void 0 : Hx.closest(".SettingsMenuRight");
          if (!rx) return;
          const Kx = () => {
            const xx = rx.clientHeight < MO ? .4 : .5;
            Ox(Math.max(80, rx.clientHeight * xx - 24))
          };
          Kx();
          const hx = new ResizeObserver(Kx);
          return hx.observe(rx), () => {
            hx.disconnect()
          }
        }), [xx]), Hx
      }(sx), lx = (0, aO.l)(Ox.joystickMode), ex = Ox.touchActionButtons, px = (0, Kx.useMemo)((() => (0, HH.A)(Mx, ex)), [Mx, ex]), Ex = (0, Kx.useMemo)((() => new Set((0, HH.x)(Mx, ex).map((xx => HH.h[xx])))), [Mx, ex]);
      (0, Kx.useEffect)((() => {
        (0, Wx.reportAnalyticsClick)({
          id: "hud_layout.open"
        })
      }), []);
      const [Rx, Ux] = (0, Kx.useState)(!1), [Vx, wx] = (0, Kx.useState)(!1), Bx = (0, Kx.useRef)(null);
      DO(Bx, !Vx);
      const [Zx, gx] = (0, Kx.useState)(!1), Cx = (0, Kx.useCallback)((() => {
        gx(!1)
      }), []), yx = (0, Kx.useMemo)((() => new Set(cx.hudLocked)), [cx.hudLocked]), vx = xx => {
        var Hx, Ox;
        const rx = (0, Fx.p)(),
          Kx = xx(rx);
        (0, Fx.hb)(null !== (Hx = null === (Ox = Qx.current) || void 0 === Ox ? void 0 : Ox.keepLocks(rx, Kx)) && void 0 !== Hx ? Hx : Kx)
      }, xH = (xx, Hx) => {
        vx((Ox => (0, Fx.ob)(Ox, hx, xx, Hx)))
      }, OH = (xx, Hx, Ox) => {
        xH(xx, {
          dx: Hx,
          dy: Ox
        }), (0, Wx.reportAnalyticsClick)({
          id: "hud_layout.edit",
          value: `move:${xx}`
        })
      }, rH = (xx, Hx) => {
        vx((Ox => (0, Fx.rb)(Ox, hx, xx, Hx)))
      }, KH = xx => {
        const Hx = mx.j[xx];
        return (Hx.move || Hx.scale) && ("joystick" !== xx || lx) && !(0, kx.v)(xx, cx.hudElements[xx])
      }, hH = xx => mx.j[xx].move && ("joystick" !== xx || lx) && !yx.has(xx), cH = new Set(mx.k.map((xx => xx.id)).filter((xx => {
        const Hx = (0, Fx.T)(xx) && !Mx.rowIcons.includes(xx) || Fx.y[xx].hiddenByDefault && !(0, HH.t)(Mx, xx);
        return null === Ax || Ax.has(xx) || (0, Fx.u)(cx.hudElements, xx) && !Hx
      }))), JH = {
        present: cH,
        actionButtons: ex,
        keyNames: px,
        scaleCaps: Tx,
        sizeBesidePreview: Rx,
        elements: cx.hudElements,
        selected: Jx,
        onSelect: Ix,
        rowIconsOpen: ox,
        onRowIconsOpen: ix,
        onScalePreview: (xx, Hx) => {
          var Ox;
          null === (Ox = Qx.current) || void 0 === Ox || Ox.setScale(xx, Hx)
        },
        onScale: (xx, Hx) => {
          xH(xx, {
            scale: Hx
          }), (0, Wx.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `size:${xx}`
          })
        },
        onHidden: (xx, Hx) => {
          xH(xx, {
            hidden: Hx
          }), (0, Wx.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `${Hx?"hide":"show"}:${xx}`
          })
        },
        onReset: xx => {
          xH(xx, Fx.d)
        },
        locked: yx,
        lockable: KH,
        onLocked: rH,
        note: (Hx, Ox) => {
          const rx = Ox && jx.length > 0 ? xx("hudLayout:overlapsNote", {
            names: (0, mx.v)(jx, ex, xx, px)
          }) : null;
          if (Ox && qx(Hx, lx)) return (0, Px.jsxs)(Px.Fragment, {
            children: [rx && (0, Px.jsx)("span", {
              children: rx
            }), (0, Px.jsx)("span", {
              children: xx("hudLayout:floatingJoystickNote")
            }), !Rx && (0, Px.jsx)(Lx, {})]
          });
          if (rx) return rx;
          const Kx = Ox && yx.has(Hx) ? xx("hudLayout:lockedNote") : null,
            hx = Ox && Ex.has(Hx) ? xx("hudLayout:contextSlotNote") : null;
          if (Kx || hx) return (0, Px.jsxs)(Px.Fragment, {
            children: [Kx && (0, Px.jsx)("span", {
              children: Kx
            }), hx && (0, Px.jsx)("span", {
              children: hx
            })]
          });
          if (Ox && (0, kx.v)(Hx, cx.hudElements[Hx]) && hH(Hx)) return xx("hudLayout:rowIconNote");
          const Jx = GO[Hx];
          return Ox && Jx ? xx(Jx) : (0, mx.A)(Hx) && (0, Fx.u)(cx.hudElements, Hx) ? xx("hudLayout:inventoryHiddenNote", {
            name: (0, mx.z)(Hx, ex, xx, px)
          }) : null
        }
      };
      return (0, Px.jsxs)("div", {
        ref: sx,
        className: "HudLayoutSettings",
        children: [(0, Px.jsxs)("div", {
          ref: Bx,
          className: "HudLayoutBody",
          children: [(0, Px.jsx)("div", {
            className: "HudLayoutOrientation",
            children: xx("landscape" === hx ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
          }), (0, Px.jsx)(TO, {
            preview: {
              layout: Hx,
              orientation: hx,
              selected: Jx,
              onSelect: Ix,
              onMove: OH,
              canMove: hH,
              actionButtons: ex,
              joystickFixed: lx,
              presence: Mx,
              keyNames: px,
              maxHeight: nx,
              apiRef: Qx,
              onMeasured: zx,
              onReady: wx,
              lockable: KH
            },
            quick: {
              layout: cx,
              actionButtons: ex,
              keyNames: px,
              scaleCaps: Tx,
              overlaps: jx,
              onScale: JH.onScale,
              onHidden: JH.onHidden,
              onReset: JH.onReset,
              locked: yx,
              lockable: KH,
              onLocked: rH
            },
            onFullScreen: () => {
              gx(!0)
            },
            resting: Zx,
            onSidePanel: Ux
          }), Zx && (0, Px.jsx)(iO, {
            layout: Hx,
            orientation: hx,
            selected: Jx,
            onSelect: Ix,
            onMove: OH,
            canMove: hH,
            actionButtons: ex,
            joystickFixed: lx,
            presence: Mx,
            keyNames: px,
            onScale: JH.onScale,
            onHidden: JH.onHidden,
            onReset: JH.onReset,
            locked: yx,
            lockable: KH,
            onLocked: rH,
            apiRef: Qx,
            onClose: Cx
          }), (0, Px.jsx)(dO, {
            safe: cx.hudSafe,
            onCommit: xx => {
              vx((Hx => (0, Fx.sb)(Hx, hx, xx)))
            },
            onPreview: xx => {
              var Hx;
              null === (Hx = Qx.current) || void 0 === Hx || Hx.setSafe(xx)
            }
          }), (0, Px.jsx)(Xx.b, {
            label: xx("hudLayout:snapCentre"),
            checked: Hx.hudSnapCentre,
            onClick: xx => {
              (0, Fx.gb)(xx)
            },
            circleInfoText: xx("hudLayout:snapCentreInfo")
          }), (0, Px.jsx)(fO, {
            ...JH
          }), (0, Px.jsx)(Xx.f, {
            label: xx("hudLayout:shape"),
            options: Fx.N.map((Hx => ({
              value: Hx,
              label: xx(`hudLayout:shape_${Hx}`)
            }))),
            value: Hx.hudShape,
            onChange: xx => {
              vx((Hx => ({
                ...Hx,
                hudShape: xx
              }))), (0, Wx.reportAnalyticsClick)({
                id: "hud_layout.shape",
                value: xx
              })
            }
          }), (0, Px.jsx)(Xx.j, {
            name: xx("hudLayout:opacity"),
            min: Fx.f,
            max: 1,
            step: .05,
            initValue: Hx.hudKeyOpacity,
            format: xx => `${Math.round(100*xx)}%`,
            circleInfoText: xx("hudLayout:opacityInfo"),
            onChange: xx => {
              var Hx;
              null === (Hx = Qx.current) || void 0 === Hx || Hx.setKeyStyle({
                hudKeyOpacity: xx
              })
            },
            onChangeComplete: xx => {
              (0, Fx.db)(xx), (0, Wx.reportAnalyticsClick)({
                id: "hud_layout.edit",
                value: "opacity"
              })
            }
          }), (0, Px.jsx)(jO, {
            colour: Hx.hudKeyColour,
            previewApi: Qx
          })]
        }), (0, Px.jsx)(Sx.M, {
          className: "HudLayoutResetAll",
          analyticsClick: {
            id: "hud_layout.reset_all"
          },
          onClick: () => {
            !async function() {
              const xx = Gx.NotificationProvider.showPromptPopup({
                title: "hudLayout:resetAllTitle",
                subtitle: "hudLayout:resetAllSubtitle",
                confirmText: "hudLayout:resetAllConfirm",
                cancelText: "general:cancel",
                destructive: !0
              });
              !0 === await xx.getResult() && (0, Fx.X)()
            }()
          },
          children: xx("hudLayout:resetAll")
        })]
      })
    }
    const MO = 350;
    const QO = [function() {
      const {
        t: xx
      } = (0, rx.D)(), [Hx, Ox] = (0, Kx.useState)(!1), hx = (0, Kx.useRef)(null);
      return (0, Kx.useEffect)((() => {
        var xx;
        Hx && (null === (xx = hx.current) || void 0 === xx || xx.scrollIntoView({
          block: "start",
          behavior: "smooth"
        }))
      }), [Hx]), (0, Px.jsxs)("div", {
        className: "HudLayoutSection",
        children: [(0, Px.jsx)(bx.b, {
          ref: hx,
          icon: "arrows-up-down-left-right",
          title: xx("hudLayout:title"),
          sub: xx("hudLayout:entrySub"),
          expanded: Hx,
          onClick: () => {
            Ox(!Hx)
          }
        }), Hx && (0, Px.jsx)(bO, {})]
      })
    }, function() {
      const {
        t: xx
      } = (0, rx.D)(), {
        gameState: Hx
      } = (0, Dx.k)(["gameState"]), Ox = (0, Yx.m)((0, Ix.k)("runningSpeed"), (0, Ix.k)("walkingSpeed")), Kx = !(0, Fx.u)((0, ux.e)().hudElements, "sprint");
      return "inGame" !== Hx || Ox ? (0, Px.jsx)(Xx.b, {
        label: xx("touchSettings:sprintKey"),
        checked: Kx,
        onClick: xx => {
          (0, Fx.Z)("sprint", !xx), (0, Wx.reportAnalyticsClick)({
            id: "touch_settings.sprint_key",
            value: xx ? "show" : "hide"
          })
        },
        circleInfoText: xx("touchSettings:sprintKeyInfo")
      }) : null
    }, function() {
      const {
        t: xx
      } = (0, rx.D)(), {
        joystickMode: Hx,
        touchSpeedCurve: Ox,
        autorun: Kx,
        jumpLock: hx,
        touchEdgeGuard: cx
      } = (0, Dx.k)(["clientEscMenuOptions"]).clientEscMenuOptions;
      return (0, Px.jsxs)(Px.Fragment, {
        children: [(0, Px.jsx)(Xx.f, {
          label: xx("settingsMenu:joystick"),
          options: ax.yb.map((Hx => ({
            value: Hx,
            label: xx(zx[Hx])
          }))),
          value: Hx,
          onChange: xx => {
            Dx.b.setClientEscMenuOptions({
              joystickMode: xx
            })
          },
          circleInfoText: xx("settingsMenu:joystickInfo")
        }), (0, Px.jsx)(Xx.b, {
          label: xx("settingsMenu:preciseWalking"),
          checked: Ox,
          onClick: xx => {
            Dx.b.setClientEscMenuOptions({
              touchSpeedCurve: xx
            })
          },
          circleInfoText: xx("settingsMenu:preciseWalkingInfo")
        }), (0, Px.jsx)(Xx.b, {
          label: xx("settingsMenu:autoRun"),
          checked: Kx,
          onClick: xx => {
            Dx.b.setClientEscMenuOptions({
              autorun: xx
            })
          },
          circleInfoText: xx("settingsMenu:autoRunInfo")
        }), (0, Px.jsx)(Xx.b, {
          label: xx("settingsMenu:jumpLock"),
          checked: hx,
          onClick: xx => {
            Dx.b.setClientEscMenuOptions({
              jumpLock: xx
            })
          },
          circleInfoText: xx("settingsMenu:jumpLockInfo")
        }), (0, Px.jsx)(Xx.b, {
          label: xx("touchSettings:stopAtEdges"),
          checked: cx,
          onClick: xx => {
            Dx.b.setClientEscMenuOptions({
              touchEdgeGuard: xx
            })
          },
          circleInfoText: xx("touchSettings:stopAtEdgesInfo")
        })]
      })
    }, function() {
      return (0, Px.jsx)(Tx.e, {})
    }, function() {
      const {
        t: xx
      } = (0, rx.D)(), {
        clientEscMenuOptions: Hx
      } = (0, Dx.k)(["clientEscMenuOptions"]);
      return (0, dx.d)() ? (0, Px.jsx)(Xx.b, {
        label: xx("settingsMenu:vibration"),
        checked: Hx.vibration,
        onClick: xx => {
          Dx.b.setClientEscMenuOptions({
            vibration: xx
          })
        },
        circleInfoText: xx("settingsMenu:vibrationInfo")
      }) : null
    }];

    function mO() {
      return (0, Px.jsx)(Px.Fragment, {
        children: QO.map(((xx, Hx) => (0, Px.jsx)(xx, {}, Hx)))
      })
    }
    var sO = Ox(10261),
      nO = Ox(10252),
      lO = Ox(2027);

    function eO() {
      const {
        t: xx
      } = (0, rx.D)(), Hx = (0, sO.p)(), Ox = nO.g.filter((xx => void 0 !== Hx[xx])).length;
      return (0, Px.jsx)("div", {
        className: "ControlsContainer QuickChatPhrasesSection",
        children: (0, Px.jsxs)(UO, {
          title: xx("quickChat:settingsTitle"),
          defaultOpen: !1,
          children: [nO.g.map(((xx, Ox) => (0, Px.jsx)(pO, {
            phraseKey: xx,
            number: Ox + 1,
            custom: Hx[xx]
          }, xx))), Ox > 1 && (0, Px.jsx)(Sx.M, {
            className: "QuickChatPhrasesResetAll",
            onClick: sO.i,
            children: xx("quickChat:resetAll")
          })]
        })
      })
    }

    function pO(xx) {
      let {
        phraseKey: Hx,
        number: Ox,
        custom: hx
      } = xx;
      const {
        t: cx
      } = (0, rx.D)(), Jx = cx(Hx), tx = null !== hx && void 0 !== hx ? hx : Jx, Dx = (0, Kx.useRef)(null);
      return (0, Kx.useEffect)((() => {
        const xx = Dx.current;
        return () => {
          var Ox;
          xx && (null !== (Ox = (0, sO.e)()[Hx]) && void 0 !== Ox ? Ox : Jx) === tx && (0, sO.o)(Hx, xx.value, Jx)
        }
      }), [Hx, Jx, tx]), (0, Px.jsxs)("div", {
        className: "ControlRow QuickChatPhraseRow",
        children: [(0, Px.jsx)(lO.b, {
          domRef: Dx,
          className: "QuickChatPhraseInput",
          defaultValue: tx,
          maxLength: xH.cd,
          ariaLabel: cx("quickChat:phraseNumber", {
            number: Ox
          }),
          onEnter: () => {
            var xx;
            null === (xx = Dx.current) || void 0 === xx || xx.blur()
          },
          onBlur: () => {
            var xx;
            const Ox = Dx.current;
            Ox && ((0, sO.o)(Hx, Ox.value, Jx), Ox.value = null !== (xx = (0, sO.e)()[Hx]) && void 0 !== xx ? xx : Jx)
          }
        }, tx), (0, Px.jsx)(Sx.R, {
          className: "QuickChatPhraseReset",
          disabled: void 0 === hx,
          ariaLabel: cx("quickChat:resetPhrase", {
            number: Ox
          }),
          onClick: () => {
            (0, sO.l)(Hx)
          },
          children: (0, Px.jsx)(Qx.e, {
            name: "rotate-left"
          })
        })]
      })
    }
    var EO = Ox(5424);

    function RO() {
      const {
        t: xx
      } = (0, rx.D)(), {
        isTouchScreen: Hx,
        clientEscMenuOptions: Ox,
        gameState: cx
      } = (0, Dx.k)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), Jx = (0, Ix.k)("ezBridging"), tx = (0, Ix.k)("ezTowering"), Nx = "inGame" !== cx || !0 === Jx, Ax = (0, jx.h)(), Tx = null !== Ax && ("inGame" !== cx || !0 === tx), [, ax] = (0, Kx.useReducer)((xx => xx + 1), 0), zx = (0, fx.h)(), [Wx, Yx] = (0, Kx.useState)(EO.c);
      return (0, Px.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [zx && (0, Px.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, Px.jsx)("div", {
            children: xx("controller:settingsControlsNote")
          }), (0, Px.jsx)(Sx.R, {
            onClick: () => {
              Dx.b.set({
                openSettingsCategory: "controller"
              })
            },
            children: xx("controller:settingsOpenController")
          })]
        }), (0, ox.isTouchscreen)() && !(0, ox.isMobile)() ? (0, Px.jsx)(Px.Fragment, {
          children: (0, Px.jsx)(Xx.b, {
            label: xx("settingsMenu:useTouchControls"),
            checked: Wx,
            onClick: xx => {
              (0, EO.b)(xx), Yx(xx)
            }
          })
        }) : null, Hx && (0, Px.jsx)(mO, {}), (Hx || zx) && (0, Px.jsx)(eO, {}), Nx && (0, Px.jsx)(Xx.b, {
          label: xx("settingsMenu:ezBridging"),
          checked: Ox.ezBridging,
          onClick: xx => {
            Dx.b.setClientEscMenuOptions({
              ezBridging: xx
            })
          },
          circleInfoText: xx("settingsMenu:ezBridgingInfo")
        }), Tx && (0, Px.jsx)(Xx.b, {
          label: xx("settingsMenu:ezTowering"),
          checked: Ox.ezTowering,
          onClick: xx => {
            Dx.b.setClientEscMenuOptions({
              ezTowering: xx
            })
          },
          circleInfoText: xx("jump" === Ax ? "ezTowering:jumpInfo" : "settingsMenu:ezToweringInfo")
        }), (0, Px.jsx)(Xx.b, {
          label: xx("settingsMenu:crouchToggle"),
          checked: Ox.crouchIsToggle,
          onClick: xx => {
            Dx.b.setClientEscMenuOptions({
              crouchIsToggle: xx
            })
          },
          circleInfoText: xx("settingsMenu:crouchToggleInfo")
        }), (0, Px.jsx)(Xx.b, {
          label: xx("settingsMenu:hideUiToggle"),
          checked: Ox.hideUiIsToggle,
          onClick: xx => {
            Dx.b.setClientEscMenuOptions({
              hideUiIsToggle: xx
            })
          },
          circleInfoText: xx("settingsMenu:hideUiToggleInfo")
        }), "mouseOnly" !== (0, ix.d)() && (0, Px.jsx)(Xx.j, {
          name: xx("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: Ox.touchscreenSensitivity,
          onChange: xx => {
            Dx.b.setClientEscMenuOptions({
              touchscreenSensitivity: xx
            })
          }
        }), !(0, ox.isMobile)() && (0, Px.jsx)(Xx.j, {
          name: xx("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: Ox.mouseSensitivity,
          onChange: xx => {
            Dx.b.setClientEscMenuOptions({
              mouseSensitivity: xx
            })
          }
        }), !(0, ox.isMobile)() && (0, Px.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, Px.jsx)("div", {
            className: "SliderText",
            children: xx("settingsMenu:keyBindings")
          }), hx.h.map((Hx => (0, Px.jsx)(UO, {
            title: xx(Hx.name.translationKey, Hx.name.params),
            defaultOpen: hx.j.has(Hx.id),
            children: Hx.actions.map((xx => (0, Px.jsx)(qO, {
              noaAction: xx,
              forceUpdate: ax,
              clashesWith: Hx.clashesWith,
              showPadGlyph: zx
            }, xx)))
          }, Hx.name.translationKey))), (0, Px.jsx)(Sx.M, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, hx.G)(), ax()
            },
            children: xx("controls:resetBindings")
          })]
        })]
      })
    }

    function UO(xx) {
      let {
        title: Hx,
        defaultOpen: Ox,
        children: rx
      } = xx;
      const [hx, cx] = (0, Kx.useState)(Ox);
      return (0, Px.jsxs)("div", {
        className: tx()("ControlsSection", {
          Collapsed: !hx
        }),
        children: [(0, Px.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            cx(!hx)
          },
          children: [(0, Px.jsx)("div", {
            className: "ControlsSectionTitle",
            children: Hx
          }), (0, Px.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), hx && (0, Px.jsx)("div", {
          className: "ControlsSectionRows",
          children: rx
        })]
      })
    }

    function qO(xx) {
      let {
        noaAction: Hx,
        forceUpdate: Ox,
        clashesWith: Jx,
        showPadGlyph: Dx
      } = xx;
      const {
        t: ox
      } = (0, rx.D)(), ix = (0, Ax.c)(Hx), [Xx, Ix] = (0, Kx.useState)(!1), [jx, fx] = (0, Kx.useState)("controls:clickToEnterNewBinding"), [Tx, ax] = (0, Kx.useState)(null), [zx, Wx] = (0, Kx.useState)(null), Yx = (0, Kx.useRef)(null);
      (0, Kx.useEffect)((() => {
        Xx && Yx.current && Yx.current.focus()
      }), [Xx]);
      const Fx = hx.v[Hx].filter((xx => cx.g[xx]));
      let ux = null;
      const dx = [],
        Gx = Jx.flatMap((xx => {
          var Hx, Ox;
          return null !== (Hx = null === (Ox = hx.h.find((Hx => Hx.id === xx))) || void 0 === Ox ? void 0 : Ox.actions) && void 0 !== Hx ? Hx : []
        }));
      for (const rx of Gx) {
        if (rx === Hx) continue;
        const xx = hx.v[rx];
        for (const Hx of xx) Fx.includes(Hx) && dx.push(ox(hx.w[rx].translationKey, hx.w[rx].params))
      }
      dx.length > 0 && (ux = ox("controls:sharedBindingsWarning") + " ", ux += dx.join(", "));
      const bx = () => {
          Ix(!1), ax(null), fx("controls:clickToEnterNewBinding"), Wx(null)
        },
        Mx = () => "BindingInput_" + Hx;
      return (0, Px.jsxs)("div", {
        className: tx()("ControlRow", {
          WarningBorder: null !== ux
        }),
        children: [(0, Px.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, Px.jsxs)("div", {
            className: "ControlName",
            children: [ox(hx.w[Hx].translationKey, hx.w[Hx].params), Dx && ix && (0, Px.jsx)(Nx.e, {
              glyph: ix,
              className: "ControlPadGlyph"
            })]
          }), (0, Px.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, Px.jsxs)("div", {
              className: "ControlBindingsList",
              children: [Fx.map((xx => (0, Px.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, Px.jsx)("div", {
                  children: (0, hx.r)(xx)
                }), (0, Px.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const rx = (0, hx.A)(Hx, xx);
                    rx.isError() ? Wx(rx.asError().message) : Wx(null), Ox()
                  },
                  children: "\xd7"
                })]
              }, xx))), !Xx && (0, Px.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                onClick: () => {
                  Ix(!0), Wx(null)
                },
                children: (0, Px.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), Xx && (0, Px.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, Px.jsxs)("div", {
                className: "InputContainer",
                children: [(0, Px.jsx)("div", {
                  className: "InputOverlay",
                  children: Tx ? (0, hx.r)(Tx) : (0, Px.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: ox(jx)
                  })
                }), (0, Px.jsx)("input", {
                  ref: Yx,
                  id: Mx(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: xx => {
                    if ("Escape" === xx.code) return bx(), xx.preventDefault(), void xx.stopPropagation();
                    const Hx = xx.code;
                    cx.c.includes(Hx) ? (Wx(null), ax(Hx)) : (Wx("controls:keyIsReserved"), ax(null)), xx.preventDefault(), xx.stopPropagation()
                  },
                  onMouseDown: xx => {
                    const Hx = "Mouse" + (xx.button + 1);
                    document.activeElement && document.activeElement.id === Mx() ? cx.c.includes(Hx) ? (Wx(null), ax(Hx)) : (Wx("controls:keyIsReserved"), ax(null)) : fx("controls:enterNewBinding"), xx.stopPropagation()
                  },
                  onBlur: () => {
                    fx("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, Px.jsx)(Sx.g, {
                onPointerDown: xx => {
                  xx.preventDefault()
                },
                onClick: () => {
                  (0, hx.d)(Hx, Tx), Ox(), bx()
                },
                className: "ControlBindingAddButton",
                disabled: null === Tx,
                children: ox("general:add")
              }), (0, Px.jsx)("div", {
                className: "ControlBindingAddCancel",
                onClick: () => {
                  bx()
                },
                children: "\xd7"
              })]
            }), zx && (0, Px.jsx)("div", {
              className: "ControlBindingError",
              children: ox(zx)
            })]
          })]
        }), ux && (0, Px.jsx)("div", {
          className: "ControlRowWarning",
          children: ux
        })]
      })
    }
  },
  10368: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => cx
    });
    var rx = Ox(64),
      Kx = Ox(1641),
      hx = Ox(1484);
    const cx = (0, rx.forwardRef)((function(xx, Hx) {
      let {
        icon: Ox,
        title: rx,
        sub: cx,
        expanded: Jx,
        onClick: tx
      } = xx;
      return (0, hx.jsxs)("button", {
        ref: Hx,
        type: "button",
        className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
        "aria-expanded": Jx,
        onClick: tx,
        children: [(0, hx.jsx)(Kx.e, {
          name: Ox,
          className: "FeaturedSettingsEntryIcon"
        }), (0, hx.jsxs)("span", {
          className: "FeaturedSettingsEntryText",
          children: [(0, hx.jsx)("span", {
            className: "FeaturedSettingsEntryTitle",
            children: rx
          }), (0, hx.jsx)("span", {
            className: "FeaturedSettingsEntrySub",
            children: cx
          })]
        }), (0, hx.jsx)("span", {
          className: "FeaturedSettingsEntryChevron",
          children: "\u25be"
        })]
      })
    }))
  },
  10410: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => cx
    });
    var rx = Ox(1271),
      Kx = Ox.n(rx),
      hx = Ox(1484);

    function cx(xx) {
      let {
        label: Hx,
        value: Ox,
        swatches: rx,
        customLabel: cx,
        onChange: Jx
      } = xx;
      const tx = !rx.some((xx => xx.colour === Ox));
      return (0, hx.jsxs)("div", {
        className: "SettingBox SettingsColourRow",
        children: [(0, hx.jsx)("div", {
          className: "SliderText",
          children: Hx
        }), (0, hx.jsxs)("div", {
          className: "SettingsSwatches",
          role: "radiogroup",
          "aria-label": Hx,
          children: [rx.map((xx => (0, hx.jsx)("button", {
            type: "button",
            role: "radio",
            "aria-checked": xx.colour === Ox,
            "aria-label": xx.label,
            "data-pad-focusable": !0,
            className: Kx()("SettingsSwatch", {
              Selected: xx.colour === Ox
            }),
            style: {
              background: xx.colour
            },
            onClick: () => {
              Jx(xx.colour)
            }
          }, xx.colour))), (0, hx.jsx)("label", {
            className: Kx()("SettingsSwatch SettingsSwatchCustom", {
              Selected: tx
            }),
            style: tx ? {
              background: Ox
            } : void 0,
            title: cx,
            "data-pad-focusable": !0,
            children: (0, hx.jsx)("input", {
              type: "color",
              "aria-label": cx,
              value: Ox,
              onChange: xx => {
                Jx(xx.target.value)
              }
            })
          })]
        })]
      })
    }
  },
  10144: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Ax,
      f: () => Nx,
      h: () => Dx,
      l: () => fx,
      o: () => Tx,
      s: () => ix
    });
    var rx = Ox(2019),
      Kx = Ox(2086);
    const hx = xx => xx >= 56320 && xx <= 57343,
      cx = xx => xx >= 55296 && xx <= 56319,
      Jx = (xx, Hx) => Hx >= 2 && hx(xx.charCodeAt(Hx - 1)) && cx(xx.charCodeAt(Hx - 2)) ? Hx - 2 : Math.max(0, Hx - 1),
      tx = (xx, Hx) => {
        let Ox;
        var rx, Kx;
        return Ox = xx.start !== xx.end ? Hx < 0 ? xx.start : xx.end : Hx < 0 ? Jx(xx.value, xx.start) : (rx = xx.value, (Kx = xx.start) + 1 < rx.length && cx(rx.charCodeAt(Kx)) && hx(rx.charCodeAt(Kx + 1)) ? Kx + 2 : Math.min(rx.length, Kx + 1)), {
          value: xx.value,
          start: Ox,
          end: Ox
        }
      },
      Sx = ["text", "search", "url", "email", "tel", "password", "number"],
      Dx = xx => !(!(0, Kx.d)(xx) || xx.isContentEditable || xx.hasAttribute("data-pad-no-osk")) && (xx instanceof HTMLTextAreaElement || xx instanceof HTMLInputElement && Sx.includes(xx.type)),
      ox = xx => null !== xx.selectionStart,
      ix = xx => {
        var Hx, Ox;
        const {
          value: rx
        } = xx;
        return {
          value: rx,
          start: null !== (Hx = xx.selectionStart) && void 0 !== Hx ? Hx : rx.length,
          end: null !== (Ox = xx.selectionEnd) && void 0 !== Ox ? Ox : rx.length
        }
      },
      Xx = (xx, Hx, Ox) => {
        if (xx.readOnly) return;
        const Kx = xx instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(Kx, "value").set.call(xx, Hx.value), ox(xx) && xx.setSelectionRange(Hx.start, Hx.end), (0, rx.f)(xx, new InputEvent("input", {
          bubbles: !0,
          inputType: Ox
        }))
      };
    let Ix = !1;
    const jx = (xx, Hx) => !!document.execCommand(xx, !1, Hx) || (Ix || (Ix = !0, console.warn(`execCommand("${xx}") failed; the on-screen keyboard is setting the value directly`)), !1),
      Nx = (xx, Hx) => {
        jx("insertText", Hx) || Xx(xx, function(xx, Hx) {
          let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
          const rx = xx.value.slice(0, xx.start),
            Kx = xx.value.slice(xx.end);
          let hx = Ox < 0 ? Hx.length : Math.max(0, Ox - rx.length - Kx.length);
          hx > 0 && hx < Hx.length && cx(Hx.charCodeAt(hx - 1)) && hx--;
          const Jx = Hx.slice(0, hx),
            tx = rx.length + Jx.length;
          return {
            value: rx + Jx + Kx,
            start: tx,
            end: tx
          }
        }(ix(xx), Hx, xx.maxLength), "insertText")
      },
      Ax = xx => {
        jx("delete") || Xx(xx, (xx => {
          const Hx = xx.start === xx.end ? Jx(xx.value, xx.start) : xx.start;
          return {
            value: xx.value.slice(0, Hx) + xx.value.slice(xx.end),
            start: Hx,
            end: Hx
          }
        })(ix(xx)), "deleteContentBackward")
      },
      fx = (xx, Hx) => {
        if (!ox(xx)) return;
        const Ox = tx(ix(xx), Hx);
        xx.setSelectionRange(Ox.start, Ox.end)
      },
      Tx = xx => {
        ox(xx) && 0 === xx.selectionStart && 0 === xx.selectionEnd && xx.setSelectionRange(xx.value.length, xx.value.length)
      }
  },
  10328: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => tx
    });
    var rx = Ox(17),
      Kx = Ox(2552),
      hx = Ox(1662),
      cx = Ox(1703),
      Jx = Ox(5321);
    const tx = async () => {
      if ((0, cx.j)()) {
        if (!0 !== await hx.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            destructive: !0
          }).getResult() || "inGame" !== rx.b.get("gameState")) return
      }
      const xx = await (0, Jx.e)();
      "stay" !== xx && "inGame" === rx.b.get("gameState") && ("save" === xx && (0, Jx.g)(), (0, Kx.e)())
    }
  },
  10333: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => tx,
      g: () => hx,
      h: () => cx,
      i: () => Kx,
      m: () => Jx
    });
    var rx = Ox(2343);
    const Kx = "controllerPadShopOpen",
      hx = xx => rx.e.includes(xx),
      cx = xx => Object.values(xx).some((xx => !1 !== xx.canBuy && !xx.isRewardedAd)),
      Jx = (xx, Hx, Ox) => {
        var rx, Kx, cx, Jx;
        const tx = xx.filter((xx => !hx(xx))),
          Sx = null !== Hx && xx.includes(Hx) ? Hx : null;
        return null !== Sx && !hx(Sx) && Ox(Sx) ? Sx : null !== (rx = null !== (Kx = null !== (cx = null !== (Jx = tx.find(Ox)) && void 0 !== Jx ? Jx : tx[0]) && void 0 !== cx ? cx : Sx) && void 0 !== Kx ? Kx : xx[0]) && void 0 !== rx ? rx : null
      },
      tx = xx => xx.userInput || xx.isRewardedAd || "boolean" === typeof xx.isSelected ? null : JSON.stringify([xx.image, xx.cost, xx.currency, xx.amount, xx.customTitle, xx.buyButtonText, xx.description, xx.canBuy])
  },
  10350: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Sx,
      h: () => Dx
    });
    var rx = Ox(64),
      Kx = Ox(1770),
      hx = Ox(2407),
      cx = Ox(1723),
      Jx = Ox(1748),
      tx = Ox(1484);
    const Sx = () => {
        const xx = (0, cx.s)();
        if ((0, rx.useEffect)((() => {
            (0, cx.k)()
          }), []), !xx) return null;
        const {
          ControllerCategory: Hx
        } = xx;
        return (0, tx.jsx)(Jx.d, {
          children: (0, tx.jsx)(Hx, {})
        })
      },
      Dx = () => {
        var xx;
        const Hx = (0, cx.s)(),
          [, Ox] = (0, rx.useReducer)((xx => xx + 1), 0);
        return (0, Kx.e)(hx.d, Ox), null !== (xx = null === Hx || void 0 === Hx ? void 0 : Hx.hasActivePad()) && void 0 !== xx && xx
      }
  },
  10132: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      A: () => ux,
      E: () => zx,
      F: () => Wx,
      G: () => Nx,
      K: () => tx,
      N: () => Dx,
      e: () => Ax,
      f: () => Fx,
      g: () => Px,
      h: () => ax,
      l: () => Ix,
      o: () => jx,
      q: () => ix,
      s: () => Xx,
      w: () => Yx,
      z: () => Sx
    });
    var rx = Ox(21),
      Kx = Ox(2019),
      hx = Ox(10137),
      cx = Ox(10144),
      Jx = Ox(3559);
    const tx = xx => (0, cx.h)(xx),
      Sx = xx => {
        const Hx = xx.getBoundingClientRect();
        return {
          x: Hx.left + Hx.width / 2,
          y: Hx.top + Hx.height / 2
        }
      },
      Dx = (xx, Hx, Ox) => ({
        bubbles: !0,
        cancelable: !0,
        composed: !0,
        view: window,
        clientX: xx.x,
        clientY: xx.y,
        screenX: xx.x,
        screenY: xx.y,
        button: Hx,
        buttons: Ox,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: !0
      }),
      ox = (xx, Hx) => {
        (0, Kx.f)(xx, Hx)
      },
      ix = function(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const rx = 0 === Ox ? 1 : 2;
        ox(xx, new PointerEvent("pointerdown", Dx(Hx, Ox, rx))), ox(xx, new MouseEvent("mousedown", Dx(Hx, Ox, rx)))
      },
      Xx = function(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        ox(xx, new PointerEvent("pointerup", Dx(Hx, Ox, 0))), ox(xx, new MouseEvent("mouseup", Dx(Hx, Ox, 0)))
      },
      Ix = function(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        ix(xx, Hx, Ox), Xx(xx, Hx, Ox), ox(xx, 0 === Ox ? new MouseEvent("click", Dx(Hx, 0, 0)) : new MouseEvent("contextmenu", Dx(Hx, 2, 0)))
      },
      jx = function(xx, Hx, Ox) {
        let {
          leaveBelow: rx = null,
          enterBelow: Kx = null
        } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        if (xx !== Hx) {
          if (null !== xx && void 0 !== xx && xx.isConnected) {
            const Kx = {
              ...Dx(Ox, 0, 0),
              relatedTarget: Hx
            };
            ox(xx, new PointerEvent("pointerout", Kx)), ox(xx, new MouseEvent("mouseout", Kx));
            const hx = xx => !!Hx && xx.contains(Hx) || !!rx && xx.contains(rx);
            for (let Hx = xx; Hx && !hx(Hx); Hx = Hx.parentElement) ox(Hx, new PointerEvent("pointerleave", {
              ...Kx,
              bubbles: !1
            })), ox(Hx, new MouseEvent("mouseleave", {
              ...Kx,
              bubbles: !1
            }))
          }
          if (Hx) {
            const rx = {
              ...Dx(Ox, 0, 0),
              relatedTarget: xx
            };
            ox(Hx, new PointerEvent("pointerover", rx)), ox(Hx, new MouseEvent("mouseover", rx));
            const hx = [],
              cx = Hx => !(null === xx || void 0 === xx || !xx.isConnected) && Hx.contains(xx) || !!Kx && Hx.contains(Kx);
            for (let xx = Hx; xx && !cx(xx); xx = xx.parentElement) hx.push(xx);
            for (const xx of hx.reverse()) ox(xx, new PointerEvent("pointerenter", {
              ...rx,
              bubbles: !1
            })), ox(xx, new MouseEvent("mouseenter", {
              ...rx,
              bubbles: !1
            }));
            ox(Hx, new PointerEvent("pointermove", Dx(Ox, 0, 0))), ox(Hx, new MouseEvent("mousemove", Dx(Ox, 0, 0)))
          }
        } else Hx && (ox(Hx, new PointerEvent("pointermove", Dx(Ox, 0, 0))), ox(Hx, new MouseEvent("mousemove", Dx(Ox, 0, 0))))
      },
      Nx = xx => {
        rx.j.ao(hx.g, xx)
      },
      Ax = xx => {
        if (tx(xx)) return void Nx(xx);
        const Hx = xx.hasAttribute("data-pad-focusable") ? xx.querySelector("a[href]") : null,
          Ox = null !== Hx && void 0 !== Hx ? Hx : xx;
        Ix(Ox, Sx(Ox))
      },
      fx = ".Dropdown-root.is-open",
      Tx = xx => {
        const Hx = xx.querySelector(".Dropdown-control");
        return Ax(Hx), Hx
      },
      ax = xx => {
        var Hx;
        const Ox = null !== (Hx = xx.closest(fx)) && void 0 !== Hx ? Hx : xx.querySelector(fx);
        return Ox ? Tx(Ox) : null
      },
      Px = xx => {
        for (const Hx of document.querySelectorAll(fx)) Hx.contains(xx) || Tx(Hx)
      },
      zx = xx => null !== xx.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
      Wx = xx => {
        const Hx = xx ? document.elementFromPoint(xx.x, xx.y) : null;
        return !(null === Hx || void 0 === Hx || !Hx.closest("[data-pad-repeat]"))
      },
      Yx = xx => {
        var Hx;
        return null !== (Hx = [...xx.querySelectorAll("[data-pad-back]")].find(Jx.q)) && void 0 !== Hx ? Hx : null
      },
      Fx = xx => {
        const Hx = Yx(xx);
        return !!Hx && (Ax(Hx), !0)
      },
      ux = xx => {
        var Hx, Ox, rx, Kx;
        return null !== (Hx = null !== (Ox = null !== (rx = xx.getAttribute("data-pad-key")) && void 0 !== rx ? rx : xx.getAttribute("href")) && void 0 !== Ox ? Ox : null === (Kx = xx.querySelector("a[href]")) || void 0 === Kx ? void 0 : Kx.getAttribute("href")) && void 0 !== Hx ? Hx : null
      }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);