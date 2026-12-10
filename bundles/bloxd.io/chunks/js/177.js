export const id = 177;
export const ids = [177];
export const modules = {
  11413: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => dr
    });
    var mr = or(20),
      xr = or(1329),
      Vr = or(8896),
      Zr = or(1425);

    function dr(rr) {
      let {
        note: Wr
      } = rr;
      const {
        t: or
      } = (0, xr.v)(), {
        clientEscMenuOptions: dr
      } = (0, mr.s)(["clientEscMenuOptions"]);
      return (0, Zr.jsx)(Vr.b, {
        label: or("touchSettings:actionButtons"),
        checked: dr.touchActionButtons,
        onClick: rr => {
          mr.d.setClientEscMenuOptions({
            touchActionButtons: rr
          })
        },
        circleInfoText: or("touchSettings:actionButtonsInfo"),
        note: Wr
      })
    }
  },
  11404: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => To,
      e: () => uo
    });
    var mr = or(1329),
      xr = or(68),
      Vr = or(2298),
      Zr = or(2304),
      dr = or(1247),
      Rr = or.n(dr),
      gr = or(1733),
      Xr = or(20),
      nr = or(103),
      Sr = or(742),
      Er = or(8896),
      Br = or(3951),
      Nr = or(906),
      Ur = or(2309),
      zr = or(2316),
      Dr = or(11410),
      pr = or(11413),
      Kr = or(412),
      Lr = or(1425);
    const lr = {
      floating: "settingsMenu:joystickFloating",
      fixed_shown: "settingsMenu:joystickFixed",
      fixed_hidden: "settingsMenu:joystickHidden"
    };
    var Qr = or(1776),
      Fr = or(11417),
      ar = or(4004),
      Cr = or(4068);
    var Ar = or(11425);
    var fr = or(1604),
      wr = or(11430),
      Or = or(1686),
      kr = or(1644),
      hr = or(11437);

    function cr(rr) {
      let {
        className: Wr,
        keepPlace: or
      } = rr;
      return or ? (0, Lr.jsx)("div", {
        className: Rr()(Wr, "Placeholder")
      }) : null
    }

    function br(rr) {
      let {
        id: Wr,
        elements: or,
        actionButtons: xr,
        keyNames: Vr,
        className: Zr,
        keepPlace: dr,
        onHidden: Rr
      } = rr;
      const {
        t: Xr
      } = (0, mr.v)();
      if (!hr.h[Wr].hide) return (0, Lr.jsx)(cr, {
        className: Zr,
        keepPlace: dr
      });
      const nr = (0, ar.s)(or, Wr);
      return (0, Lr.jsx)(gr.cb, {
        className: Zr,
        ariaLabel: Xr(nr ? "hudLayout:showElement" : "hudLayout:hideElement", {
          name: (0, hr.x)(Wr, xr, Xr, Vr)
        }),
        pressed: !nr,
        onClick: () => {
          Rr(Wr, !nr)
        },
        children: (0, Lr.jsx)(kr.e, {
          name: nr ? "eye-slash" : "eye"
        })
      })
    }

    function Gr(rr) {
      let {
        id: Wr,
        elements: or,
        actionButtons: xr,
        keyNames: Vr,
        className: Zr,
        keepPlace: dr,
        onlyWhenMoved: Rr,
        locked: Xr,
        onReset: nr
      } = rr;
      const {
        t: Sr
      } = (0, mr.v)(), Er = (0, ar.G)(or[Wr]);
      return Rr && Er ? (0, Lr.jsx)(cr, {
        className: Zr,
        keepPlace: dr
      }) : (0, Lr.jsx)(gr.cb, {
        className: Zr,
        disabled: Er || Xr,
        ariaLabel: Sr("hudLayout:resetElement", {
          name: (0, hr.x)(Wr, xr, Sr, Vr)
        }),
        analyticsClick: {
          id: "hud_layout.reset_element",
          value: Wr
        },
        onClick: rr => {
          Rr && vr(rr.currentTarget), nr(Wr)
        },
        children: (0, Lr.jsx)(kr.e, {
          name: "rotate-left"
        })
      })
    }

    function tr(rr) {
      let {
        id: Wr,
        actionButtons: or,
        keyNames: xr,
        className: Vr,
        keepPlace: Zr,
        locked: dr,
        lockable: Rr,
        onLocked: Xr
      } = rr;
      const {
        t: nr
      } = (0, mr.v)();
      return Rr || dr ? (0, Lr.jsx)(gr.cb, {
        className: Vr,
        ariaLabel: nr(dr ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
          name: (0, hr.x)(Wr, or, nr, xr)
        }),
        pressed: dr,
        active: dr,
        analyticsClick: {
          id: "hud_layout.edit",
          value: `${dr?"unlock":"lock"}:${Wr}`
        },
        onClick: () => {
          Xr(Wr, !dr)
        },
        children: (0, Lr.jsx)(kr.e, {
          name: dr ? "lock" : "lock-open"
        })
      }) : (0, Lr.jsx)(cr, {
        className: Vr,
        keepPlace: Zr
      })
    }

    function er(rr) {
      let {
        className: Wr,
        open: or,
        name: xr,
        onToggle: Vr
      } = rr;
      const {
        t: Zr
      } = (0, mr.v)();
      return (0, Lr.jsx)(gr.cb, {
        className: Wr,
        ariaLabel: Zr(or ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
          name: xr
        }),
        pressed: or,
        analyticsClick: {
          id: "hud_layout.children",
          value: or ? "close" : "open"
        },
        onClick: () => {
          Vr(!or)
        },
        children: (0, Lr.jsx)(kr.e, {
          name: or ? "angle-up" : "angle-down"
        })
      })
    }

    function Ir(rr, Wr) {
      var or;
      rr.contains(document.activeElement) && Wr.focus({
        preventScroll: !0
      }), null === (or = (0, Or.f)()) || void 0 === or || or.handOverPadFocus(rr, Wr)
    }

    function vr(rr) {
      const Wr = rr.closest("[data-hud-row]"),
        or = null === Wr || void 0 === Wr ? void 0 : Wr.querySelector(".HudElementRowName");
      return !(!Wr || !or) && (Ir(Wr, or), !0)
    }
    const Mr = "button:not(:disabled), [role=button]:not([aria-disabled='true'])";

    function Jr(rr, Wr) {
      return "joystick" === rr && !Wr
    }

    function qr() {
      const {
        t: rr
      } = (0, mr.v)();
      return (0, Lr.jsx)(gr.cb, {
        className: "HudFixJoystickButton",
        analyticsClick: {
          id: "hud_layout.fix_joystick"
        },
        onClick: rr => {
          const Wr = rr.currentTarget;
          if (!vr(Wr)) {
            const rr = function(rr) {
              var Wr, or;
              const mr = [rr.previousElementSibling, rr.nextElementSibling].find((rr => rr instanceof HTMLElement && rr.matches(Mr)));
              return null !== (Wr = null !== mr && void 0 !== mr ? mr : null === (or = rr.closest(".HudLayoutSidePanel, .HudFullScreenToolbar")) || void 0 === or ? void 0 : or.querySelector(`:is(${Mr}):not(.HudFixJoystickButton)`)) && void 0 !== Wr ? Wr : null
            }(Wr);
            rr && Ir(Wr, rr)
          }
          Xr.d.setClientEscMenuOptions({
            joystickMode: "fixed_shown"
          })
        },
        children: rr("hudLayout:fixJoystick")
      })
    }
    var Hr = or(79),
      ur = or(1407),
      Tr = or(4571),
      Yr = or(5164),
      sr = or(11442),
      yr = or(11448),
      ir = or(4061),
      Pr = or(4074),
      jr = or(5505),
      rW = or(423),
      WW = or(11457);
    const oW = rr => ({
      [hr.f]: rr
    });

    function mW(rr) {
      let {
        id: Wr,
        slot: or,
        icon: mr,
        label: Vr,
        hidden: Zr,
        className: dr,
        face: gr
      } = rr;
      const Xr = (0, xr.useRef)(null);
      return (0, xr.useLayoutEffect)((() => {
        gr && Xr.current && (0, WW.q)(Xr.current, gr)
      }), [gr]), (0, Lr.jsxs)("div", {
        className: Rr()("TouchKeyHit", `TouchSlot${or}`, dr, {
          HudPreviewGhost: Zr.has(Wr)
        }),
        ...oW(Wr),
        children: [gr && (0, Lr.jsx)("div", {
          ref: Xr,
          className: Rr()("TouchKey", {
            Labelled: gr.classList.contains("Labelled")
          })
        }), !gr && (0, Lr.jsxs)("div", {
          className: Rr()("TouchKey", {
            Labelled: void 0 !== Vr
          }),
          children: [mr && (0, Lr.jsx)(kr.e, {
            name: mr
          }), void 0 !== Vr && (0, Lr.jsx)("span", {
            className: "TouchKeyLabel",
            children: Vr
          })]
        })]
      })
    }

    function xW(rr) {
      let {
        item: Wr,
        selected: or
      } = rr;
      const mr = (0, xr.useRef)(null);
      return (0, xr.useLayoutEffect)((() => {
        mr.current && (0, WW.q)(mr.current, Wr)
      }), [Wr]), (0, Lr.jsx)("div", {
        ref: mr,
        className: Rr()("InvenItem", {
          Selected: or
        })
      })
    }
    const VW = {
        emotes: "face-smile",
        perspective: "video",
        scoreboard: "list",
        tasks: "bars",
        cosmetics: "shirt",
        invite: "user-plus",
        settings: "gear"
      },
      ZW = rr => void 0 === rr ? {} : {
        style: {
          "--parked": rr
        }
      };

    function dW(rr) {
      let {
        id: Wr,
        hidden: or,
        parked: mr,
        unslotted: xr = !1
      } = rr;
      return (0, Lr.jsx)("div", {
        className: Rr()("TopRightIcon", Pr.l[Wr], {
          HudPreviewGhost: or.has(Wr),
          [ir.e]: void 0 !== mr,
          [ir.i]: xr
        }),
        ...ZW(mr),
        children: (0, Lr.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          ...oW(Wr),
          children: (0, Lr.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, Lr.jsx)(kr.e, {
              name: VW[Wr]
            })
          })
        })
      })
    }

    function RW(rr) {
      let {
        portraitPhone: Wr,
        icons: or,
        pinnedIcons: mr,
        hidden: Vr,
        moved: Zr,
        trayState: dr
      } = rr;
      const gr = Wr ? (0, ir.H)(or) : [],
        Xr = or.filter((rr => "settings" === rr)),
        nr = or.filter((rr => "settings" !== rr && !gr.includes(rr))).reverse(),
        Sr = gr.length > 0 && "gone" === dr,
        Er = [...Xr, ...Sr ? ["tray"] : [], ...nr].filter((rr => "tray" === rr || Vr.has(rr) && !Zr.has(rr))),
        Br = rr => {
          const Wr = Er.indexOf(rr);
          return Wr < 0 ? void 0 : Wr
        },
        Nr = (rr, Wr) => (0, Lr.jsx)(dW, {
          id: rr,
          hidden: Vr,
          parked: Wr ? Br(rr) : void 0,
          unslotted: Wr && Vr.has(rr) && Zr.has(rr)
        }, rr);
      return (0, Lr.jsxs)("div", {
        className: Rr()("TopRightIcons TouchInGame", {
          Column: Wr
        }),
        children: [Xr.map((rr => Nr(rr, !0))), gr.length > 0 && (0, Lr.jsxs)("div", {
          className: Rr()("TopRightIcon TopRightTrayToggle Open", {
            [ir.e]: Sr
          }),
          ...ZW(Br("tray")),
          children: [(0, Lr.jsx)("div", {
            className: Rr()("UiItemIcon SmallTextBold", {
              HudPreviewGhost: "filled" !== dr
            }),
            children: (0, Lr.jsx)("div", {
              className: "ScaleOnHover",
              children: (0, Lr.jsx)(kr.e, {
                name: "ellipsis"
              })
            })
          }), (0, Lr.jsx)("div", {
            className: "TopRightTray",
            children: gr.map((rr => Nr(rr, !1)))
          })]
        }), nr.map((rr => (0, Lr.jsxs)(xr.Fragment, {
          children: ["perspective" === rr && null !== mr.rightOfCamera && (0, Lr.jsx)(gW, {
            icon: mr.rightOfCamera
          }), Nr(rr, !0)]
        }, rr))), null !== mr.leftEnd && (0, Lr.jsx)(gW, {
          icon: mr.leftEnd
        })]
      })
    }

    function gW(rr) {
      let {
        icon: Wr
      } = rr;
      return (0, Lr.jsx)("div", {
        className: "TopRightIcon",
        children: (0, Lr.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          children: (0, Lr.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, Lr.jsx)(kr.e, {
              name: Wr
            })
          })
        })
      })
    }

    function XW() {
      return (0, Lr.jsx)("div", {
        className: "SocialBarContainer",
        children: (0, Lr.jsx)("div", {
          className: "SocialBarOuter",
          children: (0, Lr.jsx)("div", {
            className: "SocialBar",
            children: (0, Lr.jsx)("div", {
              className: "CondensedSocialBarInner",
              children: (0, Lr.jsx)("div", {
                className: "CondensedSectionsContainer",
                children: (0, Lr.jsxs)("div", {
                  className: "CondensedSections",
                  children: [(0, Lr.jsxs)("div", {
                    className: "CondensedSection CondensedSectionFriendRequests",
                    children: [(0, Lr.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, Lr.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, Lr.jsx)(kr.e, {
                        name: "user-clock"
                      })
                    })]
                  }), (0, Lr.jsx)("div", {
                    className: "SocialBarDividerContainer",
                    children: (0, Lr.jsx)("div", {
                      className: "SocialBarDivider"
                    })
                  }), (0, Lr.jsxs)("div", {
                    className: "CondensedSection CondensedSectionOnlineFriends",
                    children: [(0, Lr.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, Lr.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, Lr.jsx)(kr.e, {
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
    const nW = [{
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

    function SW(rr) {
      let {
        ghost: Wr
      } = rr;
      const {
        t: or
      } = (0, mr.v)();
      return (0, Lr.jsx)("div", {
        className: Rr()("EffectInfosWrapper", {
          HudPreviewGhost: Wr
        }),
        ...oW("effects"),
        children: nW.map((rr => {
          let {
            icon: Wr,
            labelKey: mr,
            level: xr,
            leftMs: Vr
          } = rr;
          return (0, Lr.jsxs)("div", {
            className: "EffectInfo",
            children: [(0, Lr.jsx)("span", {
              className: "EffectInfoIcon HudPreviewEffectIcon",
              children: (0, Lr.jsx)(kr.e, {
                name: Wr
              })
            }), (0, Lr.jsxs)("div", {
              className: Rr()("EffectInfoRightSide", {
                Untimed: null === Vr
              }),
              children: [(0, Lr.jsxs)("div", {
                className: "EffectInfoNameWrapper",
                children: [(0, Lr.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: or(mr)
                }), xr > 1 && (0, Lr.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: (0, rW.S)(xr)
                })]
              }), null !== Vr && (0, Lr.jsx)("div", {
                className: "EffectInfoDuration SmallTextLight",
                children: (0, rW.lb)(Vr)
              })]
            })]
          }, mr)
        }))
      })
    }
    const EW = {
        J: "JumpKey",
        C: "CrouchKey"
      },
      BW = {
        P: {
          icon: "crosshairs",
          labelKey: "touchKeys:scope"
        },
        X: {
          icon: "feather-pointed",
          labelKey: "touchKeys:fly"
        }
      },
      NW = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      UW = {
        0: "swords",
        1: "hammer",
        2: "cube",
        3: "cubes",
        5: "cookie"
      };

    function zW(rr) {
      let {
        presence: Wr,
        portraitPhone: or,
        hidden: xr,
        actionButtons: Vr,
        joystickFixed: Zr,
        keysAbove: dr,
        auraBar: gr,
        trayState: Xr,
        moved: Sr
      } = rr;
      const {
        t: Er
      } = (0, mr.v)(), {
        faces: Br,
        items: Nr
      } = Wr, Ur = rr => ({
        HudPreviewGhost: (0, hr.I)(rr).some((rr => xr.has(rr)))
      });
      return (0, Lr.jsxs)("div", {
        className: "InGameUi HudPreviewInGameUi",
        children: [(0, Lr.jsx)("div", {
          className: "InGameHeaderContainer Touchscreen",
          children: (0, Lr.jsxs)("div", {
            className: "InGameHeader",
            children: [(0, Lr.jsx)("div", {
              className: "InGameHeaderLogo",
              children: "bloxd.io"
            }), (0, Lr.jsx)("div", {
              className: "InGameHeaderSpacer"
            }), (0, Lr.jsx)("div", {
              className: "InGameHeaderGameName",
              children: Er("hudLayout:previewGameName")
            })]
          })
        }), (0, Lr.jsx)("div", {
          className: "TopLeftElements",
          children: (0, Lr.jsx)("div", {
            className: "InGameHeaderAndChat",
            children: (0, Lr.jsxs)("div", {
              className: "Chat",
              children: [(0, Lr.jsx)("div", {
                className: "ChatMessages HideScrollbar",
                children: [Er("hudLayout:previewChatLine"), Er("hudLayout:previewChatJoined", {
                  name: "Arthur"
                }), Er("hudLayout:previewChatJoined", {
                  name: "Alex"
                })].map((rr => (0, Lr.jsx)("div", {
                  className: "MessageWrapper",
                  children: (0, Lr.jsx)("div", {
                    className: "TextFromServer",
                    children: (0, Lr.jsx)("div", {
                      className: "IndividualText",
                      children: rr
                    })
                  })
                }, rr)))
              }), (0, Lr.jsxs)("div", {
                className: "ChatIcons",
                children: [(0, Lr.jsx)("button", {
                  type: "button",
                  tabIndex: -1,
                  className: Rr()("ChatIconWrapper SmallTextLight", Ur("chat")),
                  ...oW("chat"),
                  children: (0, Lr.jsx)(kr.e, {
                    name: "comment-dots",
                    className: "ChatIcon"
                  })
                }), (0, Lr.jsx)("div", {
                  className: "QuickChat",
                  children: (0, Lr.jsx)("button", {
                    type: "button",
                    tabIndex: -1,
                    className: Rr()("QuickChatIconWrapper SmallTextLight", Ur("quickChat")),
                    ...oW("quickChat"),
                    children: (0, Lr.jsx)(kr.e, {
                      name: "comment-smile",
                      className: "QuickChatIcon"
                    })
                  })
                })]
              })]
            })
          })
        }), (0, Lr.jsx)("div", {
          className: "RightElements RightElementsTouchscreen",
          children: (0, Lr.jsxs)("div", {
            className: "TopRightElements",
            children: [(0, Lr.jsx)("div", {
              className: "TopRightElementsLeft",
              children: (0, Lr.jsx)("div", {
                className: "TopRightIconsContainer",
                ...oW("menu"),
                children: (0, Lr.jsx)(RW, {
                  portraitPhone: or,
                  icons: Wr.rowIcons,
                  pinnedIcons: Wr.pinnedIcons,
                  hidden: xr,
                  trayState: Xr,
                  moved: Sr
                })
              })
            }), nr.featureFlags.useSocialFeatures && (0, Lr.jsx)("div", {
              className: "TopRightElementsRight",
              children: (0, Lr.jsx)(XW, {})
            })]
          })
        }), (0, Lr.jsx)("div", {
          className: "HudPreviewCrosshair"
        }), (0, Lr.jsx)("div", {
          className: "TouchInteractHit HudPreviewInteract",
          children: (0, Lr.jsxs)("div", {
            className: "TouchInteractKey",
            ...oW("interact"),
            children: [(0, Lr.jsx)("div", {
              className: "TouchInteractIcon",
              children: (0, Lr.jsx)(kr.e, {
                name: "hand-back-point-up"
              })
            }), (0, Lr.jsx)("div", {
              children: Er("hudLayout:previewInteract")
            })]
          })
        }), (0, Lr.jsx)("div", {
          className: "BottomCentre",
          children: (0, Lr.jsxs)("div", {
            className: "BottomElements",
            children: [(0, Lr.jsx)("div", {
              className: "BottomLeftElements Touch",
              children: (0, Lr.jsx)(SW, {
                ghost: xr.has("effects")
              })
            }), (0, Lr.jsxs)("div", {
              className: "BottomMiddleElements",
              children: [(0, Lr.jsx)("div", {
                className: "BottomScreenStatBarList",
                ...oW("hotbar"),
                children: (0, Lr.jsx)("div", {
                  className: "BottomScreenStatBarWrapper",
                  children: (0, Lr.jsxs)("div", {
                    className: "BottomScreenStatBarBackground",
                    children: [(0, Lr.jsx)("div", {
                      className: "BottomScreenStatBar HealthBar",
                      style: {
                        transform: "scaleX(0.8)",
                        transformOrigin: "left center"
                      }
                    }), (0, Lr.jsxs)("div", {
                      className: "BottomScreenStatBarText SmallTextBold",
                      children: [(0, Lr.jsx)(kr.e, {
                        name: "heart"
                      }), " 80/100"]
                    })]
                  })
                })
              }), gr && (0, Lr.jsxs)("div", {
                className: "AuraBarWrapper",
                children: [(0, Lr.jsxs)("div", {
                  className: "AuraBarLabel SmallTextBold",
                  children: [(0, Lr.jsx)("img", {
                    className: "AuraBarLabelImage",
                    src: (0, jr.g)("glint"),
                    alt: ""
                  }), (0, Lr.jsx)("div", {
                    className: "AuraBarLabelText",
                    children: "0"
                  })]
                }), (0, Lr.jsx)("div", {
                  className: "AuraBar",
                  children: (0, Lr.jsx)("div", {
                    className: "AuraBarBackground",
                    style: {
                      width: "40%"
                    }
                  })
                })]
              }), (0, Lr.jsx)("div", {
                className: "HotBarRow",
                children: (0, Lr.jsx)("div", {
                  className: Rr()("HotBarContainer Touch", {
                    KeysAbove: dr
                  }),
                  children: (0, Lr.jsxs)("div", {
                    className: "HotBar",
                    ...oW("hotbar"),
                    children: [(0, Lr.jsxs)("div", {
                      className: Rr()("TouchInventoryKeys", {
                        NoAuraBar: !gr
                      }),
                      children: [(0, Lr.jsx)("div", {
                        className: Rr()("TouchInventoryKey ShopKey", Ur("shop"), {
                          Hidden: !Wr.shop
                        }),
                        ...oW("shop"),
                        children: (0, Lr.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, Lr.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, Lr.jsx)(kr.e, {
                              name: "cart-shopping"
                            })
                          })
                        })
                      }), (0, Lr.jsx)("div", {
                        className: Rr()("TouchInventoryKey BagKey", Ur("bag"), {
                          Hidden: !Wr.bag
                        }),
                        ...oW("bag"),
                        children: (0, Lr.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, Lr.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, Lr.jsx)(kr.e, {
                              name: "backpack"
                            })
                          })
                        })
                      })]
                    }), (0, Lr.jsxs)("div", {
                      className: "HotBarGameItemsContainer",
                      children: [null !== Nr && Nr.map(((rr, Wr) => (0, Lr.jsx)(xW, {
                        item: rr,
                        selected: rr.classList.contains("Selected")
                      }, Wr))), null === Nr && NW.map((rr => {
                        const Wr = UW[rr];
                        return (0, Lr.jsx)("div", {
                          className: Rr()("InvenItem", {
                            Selected: 0 === rr
                          }),
                          children: Wr && (0, Lr.jsx)("div", {
                            className: "HudPreviewItem",
                            children: (0, Lr.jsx)(kr.e, {
                              name: Wr
                            })
                          })
                        }, rr)
                      }))]
                    })]
                  })
                })
              })]
            }), (0, Lr.jsx)("div", {
              className: "BottomRightElements",
              children: (0, Lr.jsxs)("div", {
                className: "TouchComponentsButtons",
                children: [null !== Br && WW.j.map((rr => {
                  const Wr = Br[rr];
                  return !Wr && "U" === rr && Vr && Br.A ? (0, Lr.jsx)(mW, {
                    id: "use",
                    slot: rr,
                    icon: "hand-back-point-up",
                    className: "HudPreviewContextSlot",
                    hidden: xr
                  }, rr) : Wr && (0, Lr.jsx)(mW, {
                    id: WW.f[rr],
                    slot: rr,
                    face: Wr,
                    className: EW[rr],
                    hidden: xr
                  }, rr)
                })), (0, WW.t)(Wr, Vr).map((rr => (0, Lr.jsx)(mW, {
                  id: WW.f[rr],
                  slot: rr,
                  icon: BW[rr].icon,
                  label: Er(BW[rr].labelKey),
                  className: "HudPreviewContextSlot",
                  hidden: xr
                }, rr))), null === Br && (0, Lr.jsxs)(Lr.Fragment, {
                  children: [(0, Lr.jsx)(mW, {
                    id: "jump",
                    slot: "J",
                    icon: "arrow-up-from-line",
                    className: "JumpKey",
                    hidden: xr
                  }), (0, Lr.jsx)(mW, {
                    id: "crouch",
                    slot: "C",
                    icon: "arrow-down-to-line",
                    className: "CrouchKey",
                    hidden: xr
                  }), Vr && (0, Lr.jsxs)(Lr.Fragment, {
                    children: [(0, Lr.jsx)(mW, {
                      id: "attack",
                      slot: "A",
                      icon: "swords",
                      hidden: xr
                    }), (0, Lr.jsx)(mW, {
                      id: "use",
                      slot: "U",
                      icon: "hand-back-point-up",
                      hidden: xr
                    })]
                  }), (0, WW.n)(Vr).map((rr => (0, Lr.jsx)(mW, {
                    id: WW.f[rr],
                    slot: rr,
                    icon: BW[rr].icon,
                    label: Er(BW[rr].labelKey),
                    hidden: xr
                  }, rr))), (0, Lr.jsx)(mW, {
                    id: "game",
                    slot: "G",
                    icon: "bolt",
                    hidden: xr
                  }), (0, Lr.jsx)(mW, {
                    id: "zoom",
                    slot: "Z",
                    icon: "magnifying-glass-plus",
                    hidden: xr
                  }), (0, Lr.jsx)(mW, {
                    id: "drop",
                    slot: "D",
                    icon: "hand-holding-box",
                    hidden: xr
                  })]
                })]
              })
            })]
          })
        }), (0, Lr.jsxs)("div", {
          className: "TouchMovementWrapper",
          children: [(0, Lr.jsx)("div", {
            className: "JoystickZone HudPreviewJoystickZone",
            children: (0, Lr.jsxs)("div", {
              className: Rr()("Joystick Resting HudPreviewJoystick", {
                Floating: !Zr
              }),
              ...oW("joystick"),
              children: [(0, Lr.jsx)("div", {
                className: "JoystickBase"
              }), (0, Lr.jsx)("div", {
                className: "JoystickKnob"
              })]
            })
          }), Wr.sprint && (0, Lr.jsx)("div", {
            className: Rr()("TouchSprintHit", Ur("sprint"), {
              AtHome: !Zr
            }),
            ...oW("sprint"),
            children: (0, Lr.jsx)("div", {
              className: "TouchKey TouchSprintKey Lit",
              children: (0, Lr.jsx)(kr.e, {
                name: "person-running"
              })
            })
          })]
        })]
      })
    }

    function DW() {
      const [rr, Wr] = (0, xr.useState)({}), or = (0, xr.useCallback)((rr => {
        Wr((Wr => [...new Set([...Object.keys(Wr), ...Object.keys(rr)])].every((or => Wr[or] === rr[or])) ? Wr : rr))
      }), []);
      return [rr, or]
    }
    const pW = .05;

    function KW(rr) {
      var Wr;
      let {
        selected: or,
        layout: xr,
        actionButtons: Vr,
        keyNames: Zr,
        overlaps: dr,
        scaleCaps: Xr,
        joystickFixed: nr,
        onScale: Sr,
        onHidden: Er,
        onReset: Br,
        locked: Nr,
        lockable: Ur,
        onLocked: zr,
        extra: Dr
      } = rr;
      const {
        t: pr
      } = (0, mr.v)(), Kr = or ? hr.h[or] : null, lr = null !== or && Nr.has(or), Qr = or ? (0, ar.D)(xr.hudElements, or)[2] : 1, Fr = null !== (Wr = or && Xr[or]) && void 0 !== Wr ? Wr : ar.g, Cr = rr => {
        or && Sr(or, Math.min(Fr, Math.round(100 * (Qr + .1 * rr)) / 100))
      };
      return (0, Lr.jsxs)(Lr.Fragment, {
        children: [(0, Lr.jsxs)("div", {
          className: Rr()("HudQuickName SmallTextBold", {
            Overlap: dr.length > 0
          }),
          children: [dr.length > 0 && (0, Lr.jsx)(kr.e, {
            name: "triangle-exclamation"
          }), Kr ? (0, hr.x)(Kr.id, Vr, pr, Zr) : pr("hudLayout:fullScreenHint"), dr.length > 0 && (0, Lr.jsx)("span", {
            className: "HudQuickOverlap",
            children: pr("hudLayout:overlapsShort", {
              names: (0, hr.w)(dr, Vr, pr, Zr)
            })
          })]
        }), Kr && (0, Lr.jsxs)("div", {
          className: "HudQuickSize",
          children: [(0, Lr.jsx)(gr.cb, {
            disabled: lr || Qr <= ar.k,
            ariaLabel: pr("hudLayout:smaller"),
            onClick: () => {
              Cr(-1)
            },
            children: (0, Lr.jsx)(kr.e, {
              name: "minus"
            })
          }), (0, Lr.jsx)("span", {
            className: "HudQuickSizeValue",
            children: `${Math.round(100*Qr)}%`
          }), (0, Lr.jsx)(gr.cb, {
            disabled: lr || Qr >= Fr,
            ariaLabel: pr("hudLayout:larger"),
            onClick: () => {
              Cr(1)
            },
            children: (0, Lr.jsx)(kr.e, {
              name: "plus"
            })
          })]
        }), (Kr || Dr) && (0, Lr.jsxs)("div", {
          className: "HudQuickActions",
          children: [Kr && (0, Lr.jsxs)(Lr.Fragment, {
            children: [(0, Lr.jsx)(tr, {
              id: Kr.id,
              actionButtons: Vr,
              keyNames: Zr,
              locked: lr,
              lockable: Ur(Kr.id),
              onLocked: zr
            }), (0, Lr.jsx)(br, {
              id: Kr.id,
              elements: xr.hudElements,
              actionButtons: Vr,
              keyNames: Zr,
              onHidden: Er
            }), (0, Lr.jsx)(Gr, {
              id: Kr.id,
              elements: xr.hudElements,
              actionButtons: Vr,
              keyNames: Zr,
              locked: lr,
              onReset: Br
            }), Jr(Kr.id, nr) && (0, Lr.jsx)(qr, {})]
          }), Dr]
        })]
      })
    }
    var LW = or(1259),
      lW = or(6210),
      QW = or(6217);
    const FW = "HudPreviewDoc",
      aW = {
        hotbar: "TouchHotbar",
        keysAbove: "TouchHotbarKeysAbove",
        hasShop: "TouchHotbarHasShop",
        hasBag: "TouchHotbarHasBag"
      },
      CW = new Set([FW, ...Object.values(aW), ...Object.values(QW.d)]),
      AW = new Set(ar.x.map(Pr.A)),
      fW = new Set(Pr.g),
      wW = 'style, link[rel="stylesheet"]';

    function OW(rr, Wr, or, mr) {
      const xr = new Map,
        Vr = new Set,
        Zr = new URL(rr.baseURI).origin,
        dr = Wr => {
          var or;
          if ("LINK" !== Wr.nodeName) return !0;
          const mr = null === (or = Wr.getAttribute("href")) || void 0 === or ? void 0 : or.trim();
          if (!mr) return !1;
          try {
            return new URL(mr, rr.baseURI).origin === Zr
          } catch {
            return !1
          }
        };
      let Rr = null;
      const gr = () => {
          Rr !== (0 === Vr.size) && (Rr = 0 === Vr.size, null === mr || void 0 === mr || mr(Rr))
        },
        Xr = rr => {
          const Wr = rr.cloneNode(!0);
          if ("LINK" === Wr.tagName) {
            Vr.add(Wr);
            const rr = () => {
              Vr.delete(Wr), gr()
            };
            Wr.addEventListener("load", rr), Wr.addEventListener("error", rr), or && Wr.addEventListener("load", or)
          }
          return Wr
        },
        nr = () => {
          const mr = function(rr) {
              const Wr = [...rr.body.children].filter((rr => rr.matches(wW)));
              return [...rr.head.querySelectorAll(wW), ...Wr]
            }(rr).filter(dr),
            Zr = new Set(mr);
          for (const [rr, Wr] of xr) Zr.has(rr) || (Wr.remove(), xr.delete(rr), Vr.delete(Wr));
          let Rr = null;
          for (let rr = mr.length - 1; rr >= 0; rr--) {
            const Vr = mr[rr];
            let Zr = xr.get(Vr);
            Zr ? "STYLE" === Vr.tagName && Zr.textContent !== Vr.textContent && (Zr.textContent = Vr.textContent, null === or || void 0 === or || or()) : (Zr = Xr(Vr), xr.set(Vr, Zr), Wr.head.insertBefore(Zr, Rr)), Rr = Zr
          }
          gr()
        };
      nr();
      const Sr = new MutationObserver(nr);
      return Sr.observe(rr.head, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), Sr.observe(rr.body, {
        childList: !0
      }), () => {
        Sr.disconnect()
      }
    }

    function kW(rr, Wr, or) {
      let {
        keysAbove: mr
      } = or;
      const xr = [...rr.documentElement.classList].filter((rr => !CW.has(rr) && !fW.has(rr))),
        Vr = [...Wr.documentElement.classList].filter((rr => fW.has(rr))),
        Zr = [FW, aW.hotbar, aW.hasShop, aW.hasBag, ...Object.values(QW.d)];
      mr && Zr.push(aW.keysAbove), Wr.documentElement.className = [...xr, ...Zr, ...Vr].join(" ")
    }
    const hW = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"];

    function cW(rr, Wr, or, mr, xr) {
      const Vr = (0, ar.B)(or, mr, "joystick"),
        Zr = (0, Pr.D)((0, Pr.R)(or, mr, xr), mr),
        dr = Zr.classes.filter((rr => !AW.has(rr))),
        Rr = Wr.documentElement,
        gr = or.hudLayouts[mr].hudSafe,
        Xr = (0, Pr.I)(gr, window.innerWidth, window.innerHeight, bW(), gr ? (0, Pr.S)(Wr) : 0);
      (0, Pr.W)({
        ...Zr,
        classes: dr
      }, {
        vars: Rr,
        safe: Rr,
        classes: Rr
      }), Rr.style.setProperty("--preview-joystick-shift-left", `${Xr[3]}px`), Rr.style.setProperty("--preview-joystick-shift-bottom", `${Xr[2]}px`), Rr.style.setProperty("--preview-joystick-scale", String(Vr[2])), (0, lW.d)(Rr, Wr, or, mr);
      for (const nr of hW) Rr.style.setProperty(nr, rr.documentElement.style.getPropertyValue(nr) || "0px")
    }

    function bW() {
      return (0, Pr.N)(Xr.d.get("notchSize"), window.innerWidth, window.innerHeight)
    }

    function GW(rr) {
      return (0, Pr.u)(bW(), (0, Pr.S)(rr))
    }

    function tW(rr, Wr, or) {
      const mr = rr.documentElement.style,
        xr = (0, Pr.K)(Wr),
        Vr = mr.getPropertyValue(xr);
      try {
        return or((rr => {
          mr.setProperty(xr, String(rr))
        }))
      } finally {
        "" === Vr ? mr.removeProperty(xr) : mr.setProperty(xr, Vr)
      }
    }

    function eW(rr, Wr) {
      const [or, mr] = tW(rr, "hotbar", (Wr => {
        const or = or => {
          var mr, xr;
          return Wr((0, Pr.y)(or, (0, Pr.V)())), null !== (mr = null === (xr = rr.querySelector(".HotBarGameItemsContainer")) || void 0 === xr ? void 0 : xr.getBoundingClientRect().width) && void 0 !== mr ? mr : 0
        };
        return [or(1), or(ar.g)]
      }));
      return or <= 0 ? ar.g : Math.min(ar.g, Math.max(1, Math.floor(mr / or / Wr + 1e-6) * Wr))
    }
    const IW = 3,
      vW = .5,
      MW = rr => rr.right - rr.left;
    const JW = (rr, Wr) => Math.abs((0, sr.c)(rr).x - (0, sr.c)(Wr).x) + Math.abs((0, sr.c)(rr).y - (0, sr.c)(Wr).y) + Math.abs(MW(rr) - MW(Wr));

    function qW(rr, Wr, or, mr, xr) {
      let {
        canKeep: Vr = () => !0,
        passes: Zr = IW,
        before: dr
      } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
      const Rr = Wr.hudLayouts[or].hudLocked.filter(Vr);
      if (0 === Rr.length) return Wr;
      const gr = [...hr.d].filter((mr => !Rr.includes(mr) && (0, ar.B)(rr, or, mr).join() === (0, ar.B)(Wr, or, mr).join())),
        Xr = rr => {
          const Wr = (0, sr.I)(gr.flatMap((Wr => rr[Wr] ? [rr[Wr]] : [])));
          return {
            ...rr,
            cluster: null !== Wr && void 0 !== Wr ? Wr : void 0
          }
        };
      let nr = null;
      const Sr = rr => {
          nr = rr;
          const Wr = xr(rr);
          return Wr && {
            ...Wr,
            boxes: Xr(Wr.boxes)
          }
        },
        Er = dr ? {
          ...dr,
          boxes: Xr(dr.boxes)
        } : Sr(rr),
        Br = Er && Sr(Wr);
      if (!Er || !Br) return Wr;
      const Nr = Er.boxes;
      let Ur = Br.boxes;
      const zr = Er.keysAbove !== Br.keysAbove,
        Dr = zr || Boolean(Er.shopAlone) !== Boolean(Br.shopAlone),
        pr = new Set(Rr.filter((rr => !(0, hr.A)(rr) || !("bag" === rr ? zr : Dr))));
      let Kr = Wr;
      for (let Qr = 0; Qr < Zr && pr.size > 0; Qr++) {
        var Lr, lr;
        const rr = new Map;
        for (const Wr of pr) {
          const xr = Nr[Wr],
            Vr = Ur[Wr],
            Zr = xr && Vr ? HW((0, ar.B)(Kr, or, Wr), xr, Vr, mr) : null;
          Zr ? rr.set(Wr, Zr) : pr.delete(Wr)
        }
        if (0 === rr.size) break;
        let xr = Kr;
        for (const [Wr, mr] of rr) xr = (0, ar.bb)(xr, or, Wr, mr);
        const Vr = null === (Lr = Sr(xr)) || void 0 === Lr ? void 0 : Lr.boxes;
        if (!Vr) return Wr;
        let Zr = Kr;
        for (const [Wr, mr] of rr) {
          const rr = Vr[Wr];
          rr && JW(Nr[Wr], rr) < JW(Nr[Wr], Ur[Wr]) - vW ? Zr = (0, ar.bb)(Zr, or, Wr, mr) : pr.delete(Wr)
        }
        if (Zr === Kr) break;
        const dr = [...rr.keys()].every((rr => pr.has(rr)));
        Kr = dr ? xr : Zr;
        const Rr = dr ? Vr : null === (lr = Sr(Kr)) || void 0 === lr ? void 0 : lr.boxes;
        if (!Rr) return Wr;
        Ur = Rr
      }
      return nr !== Kr && xr(Kr), Kr
    }

    function HW(rr, Wr, or, mr) {
      let [xr, Vr, Zr] = rr;
      const dr = {};
      MW(or) > 0 && Math.abs(MW(Wr) - MW(or)) > vW && (dr.scale = Math.max(ar.k, Math.min(ar.g, Zr * MW(Wr) / MW(or))));
      const Rr = (0, sr.c)(Wr).x - (0, sr.c)(or).x,
        gr = (0, sr.c)(Wr).y - (0, sr.c)(or).y;
      return (Math.abs(Rr) > vW || Math.abs(gr) > vW) && (dr.dx = xr + Rr / mr.width, dr.dy = Vr + gr / mr.height), void 0 === dr.scale && void 0 === dr.dx ? null : dr
    }
    let uW = 0;

    function TW() {
      return uW > 0
    }
    const YW = rr => 0 === rr.dx && 0 === rr.dy,
      sW = .001,
      yW = rr => Math.abs(rr.dx) >= 5e-4 || Math.abs(rr.dy) >= 5e-4 ? rr : {
        dx: rr.dx,
        dy: rr.dy < 0 ? -.001 : sW
      };

    function iW(rr) {
      let {
        preview: Wr,
        stageRef: or,
        ringRef: mr,
        centreLineRef: Vr,
        snapCentre: Zr,
        ready: dr,
        measure: Rr,
        k: gr,
        viewport: Xr,
        boxes: nr,
        pieces: Sr,
        selected: Er,
        insets: Br,
        layout: Nr,
        canMove: Ur,
        onSelect: zr,
        onMove: Dr
      } = rr;
      const pr = (0, xr.useRef)(null),
        Kr = (0, xr.useCallback)((() => null !== pr.current), []),
        Lr = (rr, Wr) => {
          if (!Wr) return null;
          const or = (0, sr.c)(rr.origin),
            mr = (0, sr.c)(Wr),
            xr = (rr.to.dx - rr.from.dx) * Xr.width,
            Vr = (rr.to.dy - rr.from.dy) * Xr.height,
            Zr = Wr.right - Wr.left,
            dr = Wr.bottom - Wr.top;
          return {
            skew: {
              x: mr.x - or.x - xr,
              y: mr.y - or.y - Vr
            },
            box: {
              left: or.x - Zr / 2,
              top: or.y - dr / 2,
              right: or.x + Zr / 2,
              bottom: or.y + dr / 2
            }
          }
        },
        lr = (rr, or) => {
          var xr;
          const Zr = pr.current;
          if (!Zr || Zr.pointerId !== rr.pointerId) return;
          pr.current = null, null === (xr = Vr.current) || void 0 === xr || xr.classList.remove("Shown", "Snapped");
          const dr = mr.current;
          if (dr && null !== Zr.ringStyle && dr.setAttribute("style", Zr.ringStyle), or && Zr.moved) {
            const rr = YW(Zr.to) ? null : Rr(Zr.id),
              Wr = rr ? (0, sr.F)(rr, (0, sr.E)(Xr.width, Xr.height, Br)) : {
                x: 0,
                y: 0
              },
              or = {
                dx: Zr.to.dx + Wr.x / Xr.width,
                dy: Zr.to.dy + Wr.y / Xr.height
              },
              mr = YW(Zr.to) ? or : yW(or);
            Dr(Zr.id, mr.dx, mr.dy)
          } else Wr(Zr.id, null), or && Zr.tapPick && zr(Zr.tapPick)
        };
      return {
        busy: Kr,
        handlers: {
          onPointerDown: rr => {
            var Wr;
            if (!dr || pr.current || !rr.target.closest(".HudPreviewHandle")) return;
            const mr = or.current.getBoundingClientRect(),
              xr = {
                x: (rr.clientX - mr.left) / gr,
                y: (rr.clientY - mr.top) / gr
              },
              Vr = (0, sr.z)(xr, Sr, 40 / gr),
              Zr = null !== Er ? hr.s.get(Er) : void 0,
              Rr = void 0 !== Zr && null !== (0, sr.z)(xr, Sr.filter((rr => {
                let {
                  id: Wr
                } = rr;
                return Zr.has(Wr)
              })), 40 / gr),
              Xr = "menu" === Er && void 0 !== nr.menu && (0, sr.f)(nr.menu, xr) && ("menu" === Vr || null !== Vr && (0, ir.y)(Vr, Nr.hudElements[Vr])),
              Br = Rr ? Er : Xr ? "menu" : null,
              Dr = null !== Br,
              Kr = null !== Br && void 0 !== Br ? Br : Vr;
            if (!Kr) return;
            if (function(rr) {
                uW++;
                const Wr = or => {
                  or.pointerId === rr && (uW = Math.max(0, uW - 1), window.removeEventListener("pointerup", Wr, !0), window.removeEventListener("pointercancel", Wr, !0))
                };
                window.addEventListener("pointerup", Wr, !0), window.addEventListener("pointercancel", Wr, !0)
              }(rr.pointerId), !Ur(Kr)) return void zr(Dr && Vr ? Vr : Kr);
            zr(Kr);
            const [Lr, lr] = null !== (Wr = Nr.hudElements[Kr]) && void 0 !== Wr ? Wr : [0, 0], Qr = {
              dx: Lr,
              dy: lr
            }, Fr = {
              skew: {
                x: 0,
                y: 0
              },
              box: nr[Kr]
            };
            pr.current = {
              id: Kr,
              pointerId: rr.pointerId,
              startX: rr.clientX,
              startY: rr.clientY,
              origin: nr[Kr],
              from: Qr,
              to: Qr,
              moved: !1,
              home: YW(Qr) ? {
                centre: (0, sr.c)(nr[Kr]),
                anchor: Fr
              } : null,
              away: YW(Qr) ? null : Fr,
              anchor: Fr,
              ringStyle: null,
              tapPick: Dr ? Vr : null
            }, rr.currentTarget.setPointerCapture(rr.pointerId)
          },
          onPointerMove: rr => {
            const or = pr.current;
            if (!or || or.pointerId !== rr.pointerId) return;
            const xr = rr.clientX - or.startX,
              dr = rr.clientY - or.startY;
            if (!or.moved && Math.hypot(xr, dr) < 5) return;
            const nr = !or.moved;
            var Sr, Er;
            (or.moved = !0, nr) && (or.ringStyle = null !== (Sr = null === (Er = mr.current) || void 0 === Er ? void 0 : Er.getAttribute("style")) && void 0 !== Sr ? Sr : null);
            const Nr = (0, sr.E)(Xr.width, Xr.height, Br);
            if (!or.home) {
              var Ur;
              or.to = {
                dx: 0,
                dy: 0
              }, Wr(or.id, or.to);
              const rr = Rr(or.id),
                mr = null !== (Ur = Lr(or, rr)) && void 0 !== Ur ? Ur : {
                  skew: {
                    x: 0,
                    y: 0
                  },
                  box: or.origin
                },
                xr = (0, sr.c)(or.origin);
              or.home = {
                centre: rr ? (0, sr.c)(rr) : {
                  x: xr.x - or.from.dx * Xr.width,
                  y: xr.y - or.from.dy * Xr.height
                },
                anchor: mr
              }
            }
            const zr = or.home;
            let Dr = !1;
            const Kr = rr => {
                Dr = !1;
                let mr = (0, sr.n)(rr.box, xr / gr, dr / gr, Nr);
                const Vr = Xr.width / 2;
                if (Zr && Math.abs((0, sr.c)(or.origin).x + mr.x - Vr) <= 8 / gr) {
                  const Wr = Vr - (0, sr.c)(or.origin).x,
                    xr = (0, sr.n)(rr.box, Wr, mr.y, Nr);
                  Dr = Math.abs(xr.x - Wr) < .01, Dr && (mr = xr)
                }
                const Rr = (0, sr.v)(or.from, mr.x - rr.skew.x, mr.y - rr.skew.y, Xr.width, Xr.height);
                or.to = yW(Rr), or.anchor = rr, Wr(or.id, or.to)
              },
              lr = (0, sr.n)(zr.anchor.box, xr / gr, dr / gr, Nr),
              Qr = Vr.current,
              Fr = (0, sr.c)(or.origin),
              Cr = ((0, ar.K)(or.id) ? 20 : 6) / gr;
            if (Math.abs(Fr.x + lr.x - zr.centre.x) <= Cr && Math.abs(Fr.y + lr.y - zr.centre.y) <= Cr) or.to = {
              dx: 0,
              dy: 0
            }, or.anchor = zr.anchor, Dr = Zr && Math.abs(zr.centre.x - Xr.width / 2) < 1, Wr(or.id, or.to);
            else if (or.away) Kr(or.away);
            else {
              var Ar;
              Kr(zr.anchor), or.away = null !== (Ar = Lr(or, Rr(or.id))) && void 0 !== Ar ? Ar : zr.anchor, Kr(or.away)
            }
            null === Qr || void 0 === Qr || Qr.classList.add("Shown"), null === Qr || void 0 === Qr || Qr.classList.toggle("Snapped", Dr), (rr => {
              const Wr = mr.current;
              if (Wr) {
                const {
                  skew: or,
                  box: mr
                } = rr.anchor;
                Wr.style.left = mr.left * gr + "px", Wr.style.top = mr.top * gr + "px", Wr.style.width = (mr.right - mr.left) * gr + "px", Wr.style.height = (mr.bottom - mr.top) * gr + "px", Wr.style.translate = `${((rr.to.dx-rr.from.dx)*Xr.width+or.x)*gr}px ${((rr.to.dy-rr.from.dy)*Xr.height+or.y)*gr}px`
              }
            })(or)
          },
          onPointerUp: rr => {
            lr(rr, !0)
          },
          onPointerCancel: rr => {
            lr(rr, !1)
          }
        }
      }
    }
    var PW = or(11460),
      jW = or(11491),
      ro = or(11493);
    const Wo = "<!DOCTYPE html><html><head></head><body></body></html>";

    function oo(rr, Wr) {
      return Object.keys(rr).filter((rr => rr !== Wr)).map((Wr => rr[Wr]))
    }

    function mo(rr) {
      return rr.map((rr => {
        let {
          id: Wr,
          box: or
        } = rr;
        return `${Wr}:${or.left},${or.top},${or.right},${or.bottom}`
      })).join(";")
    }

    function xo(rr) {
      const Wr = [],
        or = Wr => (0, ar.K)(Wr) && !rr.documentElement.classList.contains((0, Pr.H)(Wr));
      for (const dr of rr.querySelectorAll(`[${hr.f}]`)) {
        if (dr.matches(".TouchInventoryKey.Hidden")) continue;
        const rr = or(dr.getAttribute(hr.f)) ? dr.querySelector(".ScaleOnHover") : null,
          mr = (null !== rr && void 0 !== rr ? rr : dr).getBoundingClientRect();
        (mr.width > 0 || mr.height > 0) && Wr.push({
          id: dr.getAttribute(hr.f),
          box: (0, sr.g)(mr)
        })
      }
      const mr = rr => (0, sr.I)(Wr.filter((Wr => {
          let {
            id: or
          } = Wr;
          return rr(or)
        })).map((rr => {
          let {
            box: Wr
          } = rr;
          return Wr
        }))),
        xr = {};
      for (const dr of new Set(Wr.map((rr => rr.id)))) xr[dr] = mr((rr => rr === dr));
      for (const [dr, Rr] of hr.s) {
        const rr = mr((rr => Rr.has(rr)));
        rr && (xr[dr] = rr)
      }
      const Vr = rr.querySelector(".TouchInventoryKeys"),
        Zr = Vr ? (0, sr.g)(Vr.getBoundingClientRect()) : null;
      return {
        boxes: xr,
        pieces: Wr,
        pairHome: Zr
      }
    }

    function Vo(rr, Wr, or) {
      const mr = Wr.right - Wr.left,
        xr = Wr.bottom - Wr.top;
      return tW(rr, "cluster", (Wr => {
        const Vr = or => {
            Wr(or);
            const mr = [...rr.querySelectorAll(`[${hr.f}]:not(.HudPreviewGhost)`)].filter((rr => hr.d.has(rr.getAttribute(hr.f)))).map((rr => (0, sr.g)(rr.getBoundingClientRect()))),
              xr = (0, sr.I)(mr);
            return xr ? {
              w: xr.right - xr.left,
              h: xr.bottom - xr.top
            } : null
          },
          Zr = rr => !rr || rr.w <= mr && rr.h <= xr,
          dr = Vr(1),
          Rr = Vr(ar.g);
        if (!dr || Zr(Rr)) return ar.g;
        const gr = (rr, Wr, or) => Wr > rr ? 1 + (or - rr) * (ar.g - 1) / (Wr - rr) : ar.g;
        let Xr = Math.floor(Math.min(ar.g, gr(dr.w, Rr.w, mr), gr(dr.h, Rr.h, xr)) / or + 1e-6) * or;
        for (; Xr > 1 && !Zr(Vr(Xr));) Xr = Math.round(100 * (Xr - or)) / 100;
        return Math.max(1, Xr)
      }))
    }

    function Zo(rr) {
      kW(document, rr, {
        keysAbove: !1
      });
      const Wr = parseFloat(getComputedStyle(rr.documentElement).getPropertyValue("--touch-hotbar-ends-spare")),
        or = Number.isFinite(Wr) && Wr < 0;
      return kW(document, rr, {
        keysAbove: or
      }), (0, jW.e)(rr, {
        inGame: !1
      }), or
    }

    function Ro(rr) {
      const Wr = rr.querySelector(".TouchInventoryKey.ShopKey");
      return null !== Wr && "1" === getComputedStyle(Wr).getPropertyValue("--touch-shop-above").trim()
    }

    function go(rr, Wr) {
      let {
        layout: or,
        orientation: mr,
        viewport: Vr,
        replicaKey: Zr,
        joystickFixed: dr,
        busy: Rr
      } = Wr;
      const [gr, Xr] = (0, xr.useState)(null), [nr, Sr] = (0, xr.useState)({
        boxes: {},
        pieces: []
      }), [Er, Br] = (0, xr.useState)({
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }), [Nr, Ur] = (0, xr.useState)(!1), [zr, Dr] = (0, xr.useState)(!1), [pr, Kr] = (0, xr.useState)(!1), Lr = (0, xr.useCallback)((rr => {
        Dr(rr), rr && Kr(!0)
      }), []), lr = or.hudLayouts[mr].hudSafe;
      (0, xr.useLayoutEffect)((() => function(rr, Wr) {
        const or = rr.contentDocument;
        try {
          or.open(), or.write(Wo), or.close()
        } catch {
          const or = () => {
            const mr = rr.contentDocument;
            "about:srcdoc" === (null === mr || void 0 === mr ? void 0 : mr.URL) && "complete" === mr.readyState && (rr.removeEventListener("load", or), Wr(mr))
          };
          return rr.addEventListener("load", or), rr.srcdoc = Wo, () => {
            rr.removeEventListener("load", or)
          }
        }
        return Wr(or), () => {}
      }(rr.current, Xr)), [rr]);
      const Qr = (0, xr.useCallback)((() => {
          gr && ((0, ir.C)(gr), Sr(xo(gr)), Br(function(rr, Wr) {
            const or = GW(rr),
              [mr, xr, Vr, Zr] = Wr ? (0, Pr.w)(Wr, window.innerWidth, window.innerHeight, or) : or;
            return {
              top: mr,
              right: xr,
              bottom: Vr,
              left: Zr
            }
          }(gr, lr)))
        }), [gr, lr]),
        Fr = (0, xr.useCallback)((() => {
          gr && Ur(Zo(gr))
        }), [gr]),
        ar = (0, xr.useRef)((() => {}));
      return ar.current = () => {
        Fr(), Rr() || Qr()
      }, (0, xr.useLayoutEffect)((() => {
        if (gr) return OW(document, gr, (() => {
          ar.current()
        }), Lr)
      }), [gr, Lr]), (0, xr.useLayoutEffect)(Fr, [Fr, Vr]), (0, xr.useLayoutEffect)((() => {
        gr && (kW(document, gr, {
          keysAbove: Nr
        }), cW(document, gr, or, mr, dr), Fr(), Qr())
      }), [gr, or, mr, Nr, Zr, dr, Vr, Qr, Fr]), (0, xr.useEffect)((() => {
        var rr;
        if (!gr) return;
        const Wr = new ResizeObserver((() => {
          Rr() || Qr()
        }));
        for (const or of gr.querySelectorAll(`[${hr.f}]`)) Wr.observe(or);
        return null === (rr = gr.fonts) || void 0 === rr || rr.ready.then(Qr), () => {
          Wr.disconnect()
        }
      }), [gr, Qr, Rr, Zr]), {
        doc: gr,
        boxes: nr.boxes,
        pieces: nr.pieces,
        insets: Er,
        keysAbove: Nr,
        ready: zr,
        settled: pr
      }
    }
    const Xo = ["Above", "Below", "Left", "Right"];

    function no(rr, Wr, or, mr, xr) {
      const Vr = or[rr],
        Zr = (Vr.left + Vr.right) / 2,
        dr = (Vr.top + Vr.bottom) / 2,
        Rr = (7.5 * Wr.length + 14) / mr,
        gr = 18 / mr,
        Xr = {
          Above: {
            left: Zr - Rr / 2,
            top: Vr.top - gr,
            right: Zr + Rr / 2,
            bottom: Vr.top
          },
          Below: {
            left: Zr - Rr / 2,
            top: Vr.bottom,
            right: Zr + Rr / 2,
            bottom: Vr.bottom + gr
          },
          Left: {
            left: Vr.left - Rr,
            top: dr - gr / 2,
            right: Vr.left,
            bottom: dr + gr / 2
          },
          Right: {
            left: Vr.right,
            top: dr - gr / 2,
            right: Vr.right + Rr,
            bottom: dr + gr / 2
          }
        },
        nr = oo(or, rr),
        Sr = {
          left: 0,
          top: 0,
          right: xr.width,
          bottom: xr.height
        };
      return Xo[(0, sr.s)(Xo.map((rr => Xr[rr])), nr, {
        bounds: Sr
      })]
    }

    function So() {
      const [rr, Wr] = (0, Tr.e)();
      return (0, xr.useMemo)((() => ({
        width: rr,
        height: Wr
      })), [rr, Wr])
    }

    function Eo(rr) {
      var Wr;
      const {
        layout: or,
        orientation: Vr,
        selected: Zr,
        onSelect: dr,
        onMove: gr,
        canMove: Xr,
        actionButtons: nr,
        joystickFixed: Sr,
        presence: Er,
        keyNames: Nr,
        maxHeight: Ur,
        fill: zr = !1,
        apiRef: Dr
      } = rr, {
        t: pr
      } = (0, mr.v)(), Kr = So(), lr = (null !== (Wr = (0, Br.g)("maxAuraLevel")) && void 0 !== Wr ? Wr : 0) > 0, Qr = or.hudLayouts[Vr], Fr = (0, xr.useRef)(null), Cr = (0, xr.useRef)(null), Ar = (0, xr.useRef)(null), fr = (0, xr.useRef)(null), wr = (0, xr.useRef)(null), Or = (0, xr.useRef)(null), cr = (0, Yr.d)(Fr).width, br = zr ? 1 : cr > 0 ? (0, sr.B)(cr, Kr.width, Kr.height, Ur) : 0, Gr = (0, xr.useRef)((() => !1)), tr = (0, xr.useCallback)((() => Gr.current()), []), er = `${nr}:${Sr}:${lr}`, {
        doc: Ir,
        boxes: vr,
        pieces: Mr,
        insets: Jr,
        keysAbove: qr,
        ready: ur,
        settled: Tr
      } = go(Ar, {
        layout: or,
        orientation: Vr,
        viewport: Kr,
        replicaKey: er,
        joystickFixed: Sr,
        busy: tr
      }), jr = (0, xr.useCallback)((function(rr) {
        Ir && function(rr, Wr, or, mr, xr) {
          cW(document, rr, Wr, or, mr), "shop" === xr ? Zo(rr) : ("bag" !== xr && "inventory" !== xr && "hotbar" !== xr || (0, PW.i)(rr), (0, ro.e)(rr))
        }(Ir, rr, Vr, Sr, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
      }), [Ir, Vr, Sr]), rW = (0, xr.useCallback)((rr => {
        if (!Ir || !Tr) return null;
        jr(rr);
        const Wr = Zo(Ir),
          or = function(rr, Wr) {
            let {
              boxes: or,
              pieces: mr,
              pairHome: xr
            } = rr;
            const Vr = mr.find((rr => hr.o.has(rr.id)));
            if (!Vr || !xr) return or;
            const Zr = (0, sr.c)(xr),
              dr = Wr(Vr.id),
              Rr = MW(Vr.box) / dr / 2,
              gr = (Vr.box.bottom - Vr.box.top) / dr / 2;
            return {
              ...or,
              inventory: {
                left: Zr.x - Rr,
                top: Zr.y - gr,
                right: Zr.x + Rr,
                bottom: Zr.y + gr
              }
            }
          }(xo(Ir), (Wr => (0, ar.B)(rr, Vr, Wr)[2]));
        return {
          boxes: or,
          keysAbove: Wr,
          shopAlone: Ro(Ir)
        }
      }), [Ir, Tr, jr, Vr]), WW = (0, xr.useRef)(null), oW = (0, xr.useRef)(null), mW = (0, xr.useRef)(or);
      mW.current = or;
      const xW = (0, xr.useCallback)((() => {
        null !== WW.current && (cancelAnimationFrame(WW.current), WW.current = null)
      }), []);
      (0, xr.useEffect)((() => xW), [or, xW]);
      const VW = (0, xr.useRef)(-1 / 0),
        {
          lockable: ZW
        } = rr,
        dW = (0, xr.useCallback)((function(rr) {
          let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (jr(rr, Wr), VW.current = performance.now(), !Tr || 0 === or.hudLayouts[Vr].hudLocked.length) return;
          const mr = or;
          xW(), WW.current = requestAnimationFrame((() => {
            var or;
            if (WW.current = null, mW.current !== mr) return;
            const xr = (null === (or = oW.current) || void 0 === or ? void 0 : or.from) === mr ? oW.current.measured : rW(mr);
            xr && (oW.current = {
              from: mr,
              measured: xr
            }), jr(xr ? qW(mr, rr, Vr, Kr, rW, {
              canKeep: ZW,
              passes: 1,
              before: xr
            }) : rr, Wr)
          }))
        }), [jr, Tr, or, Vr, Kr, rW, ZW, xW]),
        RW = iW({
          preview: (rr, Wr) => {
            Wr ? dW((0, ar.bb)(or, Vr, rr, Wr), rr) : (xW(), jr(or, rr))
          },
          stageRef: Cr,
          ringRef: fr,
          centreLineRef: wr,
          snapCentre: or.hudSnapCentre,
          ready: Tr,
          measure: rr => {
            const Wr = Ir && ur ? xo(Ir).boxes[rr] : void 0;
            return Wr && (0, sr.j)(Wr, Kr.width, Kr.height) ? Wr : null
          },
          k: br,
          viewport: Kr,
          boxes: vr,
          pieces: Mr,
          selected: Zr,
          insets: Jr,
          layout: Qr,
          canMove: Xr,
          onSelect: dr,
          onMove: (rr, Wr, or) => {
            xW(), gr(rr, Wr, or)
          }
        });
      (0, xr.useLayoutEffect)((() => {
        Gr.current = RW.busy
      }), [RW.busy]);
      const gW = (0, xr.useRef)([]),
        XW = (0, xr.useRef)(Qr.hudElements);
      (0, xr.useEffect)((() => {
        for (const xr of Object.keys(Qr.hudElements)) {
          var rr, Wr, or, mr;
          (null !== (rr = null === (Wr = Qr.hudElements[xr]) || void 0 === Wr ? void 0 : Wr[2]) && void 0 !== rr ? rr : 1) > (null !== (or = null === (mr = XW.current[xr]) || void 0 === mr ? void 0 : mr[2]) && void 0 !== or ? or : 1) && Xr(xr) && !(0, ir.y)(xr, Qr.hudElements[xr]) && gW.current.push(...(0, hr.H)(xr, qr, Xr))
        }
        XW.current = Qr.hudElements
      }), [Qr.hudElements, Xr, qr]), (0, xr.useEffect)((() => {
        if (!ur) return;
        const rr = (0, sr.E)(Kr.width, Kr.height, Jr);
        for (const or of (0, hr.D)(gW.current.splice(0), vr, rr, Xr)) {
          const mr = vr[or];
          if (!mr || RW.busy() || !(0, sr.j)(mr, Kr.width, Kr.height)) continue;
          const xr = (0, sr.F)(mr, rr);
          if (0 !== xr.x || 0 !== xr.y) {
            var Wr;
            const [rr, mr] = null !== (Wr = Qr.hudElements[or]) && void 0 !== Wr ? Wr : [0, 0];
            gr(or, rr + xr.x / Kr.width, mr + xr.y / Kr.height)
          }
        }
      }), [vr, ur]), (0, xr.useImperativeHandle)(Dr, (() => ({
        setScale: (rr, Wr) => {
          dW((0, ar.bb)(or, Vr, rr, {
            scale: Wr
          }))
        },
        setKeyStyle: rr => {
          jr({
            ...or,
            ...rr
          })
        },
        keepLocks: (rr, Wr) => (xW(), qW(rr, Wr, Vr, Kr, rW, {
          canKeep: ZW
        })),
        setSafe: rr => {
          const Wr = (0, Pr.w)(rr, Kr.width, Kr.height, GW(null !== Ir && void 0 !== Ir ? Ir : document));
          dW((0, ar.db)(or, Vr, rr)), Or.current && (Or.current.style.inset = Wr.map((rr => rr * br + "px")).join(" "))
        }
      })), [jr, dW, rW, xW, ZW, Ir, or, Vr, Kr, br]);
      const nW = (0, ar.r)(Qr.hudElements),
        SW = Zr ? vr[Zr] : void 0,
        EW = Zr ? (0, hr.x)(Zr, nr, pr, Nr) : "",
        BW = (0, LW.g)(Kr.width, Kr.height),
        NW = Zr ? (0, yr.c)(Zr, Mr, Qr, BW) : [],
        UW = new Set((0, ir.v)(Qr.hudElements)),
        DW = (0, ir.K)(Qr, (0, ir.H)(Er.rowIcons)).state,
        KW = NW.join(),
        lW = (0, xr.useRef)(rr.onReady);
      lW.current = rr.onReady, (0, xr.useEffect)((() => {
        var rr;
        null === (rr = lW.current) || void 0 === rr || rr.call(lW, Tr)
      }), [Tr]);
      const QW = (0, xr.useRef)(rr.onMeasured);
      (0, xr.useLayoutEffect)((() => {
        QW.current = rr.onMeasured
      }));
      const FW = (0, xr.useRef)({
          layout: null,
          input: "",
          caps: {}
        }),
        aW = [mo(Mr), Kr.width, Kr.height, Jr.top, Jr.right, Jr.bottom, Jr.left, ur, er].join("|");
      (0, xr.useEffect)((() => {
        const rr = KW ? KW.split(",") : [],
          Wr = () => {
            var Wr;
            null === (Wr = QW.current) || void 0 === Wr || Wr.call(QW, vr, rr, FW.current.caps)
          };
        let or;
        const mr = () => {
          const rr = mW.current;
          if (!Ir || rr === FW.current.layout && aW === FW.current.input) return !1;
          const xr = VW.current + 250 - performance.now();
          return rr === FW.current.layout && (xr > 0 || tr()) ? (or = setTimeout((() => {
            mr() && Wr()
          }), Math.max(xr, 62.5)), !1) : (FW.current = {
            layout: rr,
            input: aW,
            caps: {
              hotbar: eW(Ir, pW),
              cluster: Vo(Ir, (0, sr.E)(Kr.width, Kr.height, Jr), pW)
            }
          }, !0)
        };
        return mr(), Wr(), () => {
          clearTimeout(or)
        }
      }), [vr, KW, Ir, Kr, Jr, aW, tr]);
      const CW = rr => ({
        left: rr.left * br,
        top: rr.top * br,
        width: (rr.right - rr.left) * br,
        height: (rr.bottom - rr.top) * br
      });
      return (0, Lr.jsx)("div", {
        ref: Fr,
        className: Rr()("HudPreviewBox", {
          Fill: zr
        }),
        style: {
          height: Kr.height * br
        },
        children: (0, Lr.jsxs)("div", {
          ref: Cr,
          className: "HudPreviewStage",
          style: {
            width: Kr.width * br,
            height: Kr.height * br
          },
          children: [(0, Lr.jsx)("iframe", {
            ref: Ar,
            className: "HudPreviewFrame",
            title: pr("hudLayout:preview"),
            "aria-hidden": !0,
            tabIndex: -1,
            style: {
              width: Kr.width,
              height: Kr.height,
              transform: `scale(${br})`
            }
          }), Ir && (0, Hr.createPortal)((0, Lr.jsx)(zW, {
            presence: Er,
            portraitPhone: BW,
            hidden: nW,
            actionButtons: nr,
            joystickFixed: Sr,
            keysAbove: qr,
            auraBar: lr,
            trayState: DW,
            moved: UW
          }), Ir.body), (0, Lr.jsxs)("div", {
            className: "HudPreviewOverlay",
            ...RW.handlers,
            children: [(0, Lr.jsx)("div", {
              ref: Or,
              className: "HudPreviewSafeZone",
              style: {
                top: Jr.top * br,
                right: Jr.right * br,
                bottom: Jr.bottom * br,
                left: Jr.left * br
              }
            }), Mr.map(((rr, Wr) => {
              let {
                id: or,
                box: mr
              } = rr;
              return (0, Lr.jsx)("div", {
                className: "HudPreviewHandle",
                style: CW((0, sr.r)(mr, 40 / br))
              }, `${or}:${Wr}`)
            })), Qr.hudLocked.map((rr => {
              const Wr = vr[rr];
              return Wr && (0, Lr.jsx)("span", {
                className: "HudPreviewLockBadge",
                style: {
                  left: Wr.right * br,
                  top: Wr.top * br
                },
                children: (0, Lr.jsx)(kr.e, {
                  name: "lock"
                })
              }, rr)
            })), (0, Lr.jsx)("div", {
              ref: wr,
              className: "HudPreviewCentreLine",
              style: {
                left: Kr.width / 2 * br
              }
            }), Zr && SW && (0, Lr.jsx)("div", {
              ref: fr,
              className: Rr()("HudPreviewRing", {
                Fixed: !Xr(Zr),
                Overlap: NW.length > 0
              }),
              style: CW(SW),
              children: (0, Lr.jsx)("span", {
                className: Rr()("HudPreviewRingLabel", no(Zr, EW, vr, br, Kr)),
                children: EW
              })
            })]
          })]
        })
      })
    }
    var Bo = or(5170);
    const No = "hudFullScreen";

    function Uo(rr) {
      let {
        onScale: Wr,
        onHidden: or,
        onReset: Vr,
        locked: Zr,
        lockable: dr,
        onLocked: Rr,
        onClose: Xr,
        ...nr
      } = rr;
      const {
        t: Sr
      } = (0, mr.v)(), Er = (0, xr.useRef)(null);
      (0, ur.s)("popup", Er, Xr),
      function(rr) {
        const Wr = (0, xr.useRef)(rr);
        Wr.current = rr, (0, xr.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [No]: !0
          }, "");
          let rr = !1;
          const or = () => {
            rr = !0, Wr.current()
          };
          return window.addEventListener("popstate", or), () => {
            var Wr;
            window.removeEventListener("popstate", or), !rr && null !== (Wr = window.history.state) && void 0 !== Wr && Wr[No] && window.history.back()
          }
        }), [])
      }(Xr), (0, xr.useEffect)((() => {
        function rr(rr) {
          "Escape" === rr.key && (rr.stopPropagation(), Xr())
        }
        return window.addEventListener("keydown", rr, !0), () => {
          window.removeEventListener("keydown", rr, !0)
        }
      }), [Xr]);
      const {
        selected: Br
      } = nr, Nr = (0, xr.useRef)(null), Ur = (0, xr.useRef)(null), [zr, Dr] = (0, xr.useState)(!1);
      (0, Bo.b)(Ur, !zr);
      const [pr, Kr] = (0, xr.useState)(null), [lr, Qr] = (0, xr.useState)([]), [Fr, ar] = DW(), Cr = (0, xr.useRef)(nr.selected);
      Cr.current = nr.selected;
      const Ar = (0, xr.useRef)({}),
        fr = (0, xr.useCallback)((() => {
          const rr = Nr.current;
          rr && Kr(function(rr, Wr, or) {
            var mr;
            const {
              innerWidth: xr,
              innerHeight: Vr
            } = window, Zr = rr.offsetWidth, dr = rr.offsetHeight, Rr = Math.max(bW()[0], 6), gr = [];
            for (const Sr of [Rr, .2 * Vr, .5 * Vr - dr / 2, .33 * Vr])
              for (const rr of [.5, .3, .7]) gr.push({
                left: Math.max(0, Math.min(xr - Zr - 6, Math.max(6, xr * rr - Zr / 2))),
                top: Sr
              });
            const Xr = gr.map((rr => ({
                left: rr.left - 6,
                top: rr.top - 6,
                right: rr.left + Zr + 6,
                bottom: rr.top + dr + 6
              }))),
              nr = oo(Wr, or);
            return gr[(0, sr.s)(Xr, nr, {
              avoid: or && null !== (mr = Wr[or]) && void 0 !== mr ? mr : null
            })]
          }(rr, Ar.current, Cr.current))
        }), []),
        wr = (0, xr.useCallback)(((rr, Wr, or) => {
          Qr(Wr), ar(or), Ar.current = rr, fr()
        }), [fr, ar]);
      return (0, xr.useLayoutEffect)(fr, [nr.selected, fr]), (0, Hr.createPortal)((0, Lr.jsxs)("div", {
        ref: Er,
        className: "HudFullScreenEditor",
        children: [(0, Lr.jsx)(Eo, {
          ...nr,
          maxHeight: window.innerHeight,
          fill: !0,
          onMeasured: wr,
          onReady: Dr,
          lockable: dr
        }), (0, Lr.jsxs)("div", {
          ref: Nr,
          className: "HudFullScreenToolbar",
          style: null === pr ? void 0 : {
            left: pr.left,
            top: pr.top,
            transform: "none"
          },
          children: [(0, Lr.jsx)("div", {
            ref: Ur,
            className: "HudFullScreenControls",
            children: (0, Lr.jsx)(KW, {
              selected: Br,
              layout: nr.layout.hudLayouts[nr.orientation],
              actionButtons: nr.actionButtons,
              keyNames: nr.keyNames,
              overlaps: lr,
              scaleCaps: Fr,
              onScale: Wr,
              onHidden: or,
              onReset: Vr,
              locked: Zr,
              lockable: dr,
              onLocked: Rr,
              joystickFixed: nr.joystickFixed
            })
          }), (0, Lr.jsx)(gr.e, {
            className: "HudFullScreenDone",
            onClick: Xr,
            padDefaultFocus: !0,
            children: Sr("hudLayout:done")
          })]
        })]
      }), document.body)
    }
    var zo = or(11499);
    const Do = [{
      colour: or(4008).e,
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

    function po(rr) {
      let {
        colour: Wr,
        previewApi: or
      } = rr;
      const {
        t: Vr
      } = (0, mr.v)(), [Zr, dr] = (0, xr.useState)(null), Rr = (0, xr.useRef)(null), gr = (0, xr.useRef)(), Xr = (0, xr.useRef)(!1), nr = (0, xr.useCallback)((() => {
        clearTimeout(gr.current), null !== Rr.current && ((0, ar.T)(Rr.current), Rr.current = null)
      }), []);
      return (0, xr.useEffect)((() => nr), [nr]), (0, Lr.jsx)(zo.e, {
        label: Vr("hudLayout:keyColour"),
        value: null !== Zr && void 0 !== Zr ? Zr : Wr,
        swatches: Do.map((rr => ({
          colour: rr.colour,
          label: Vr(`hudLayout:keyColour_${rr.name}`)
        }))),
        customLabel: Vr("hudLayout:keyColourCustom"),
        onChange: rr => {
          var Wr;
          Rr.current = rr, dr(rr), null === (Wr = or.current) || void 0 === Wr || Wr.setKeyStyle({
            hudKeyColour: rr
          }), clearTimeout(gr.current), gr.current = setTimeout((() => {
            nr(), dr(null)
          }), 250), Xr.current || (Xr.current = !0, (0, Qr.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: "colour"
          }))
        }
      })
    }
    const Ko = rr => `${Math.round(100*rr)}%`;

    function Lo(rr) {
      let {
        info: Wr,
        tuple: or,
        props: xr
      } = rr;
      const {
        t: Vr
      } = (0, mr.v)();
      return (0, Lr.jsx)(Er.i, {
        name: Vr("hudLayout:size"),
        min: ar.k,
        max: ar.g,
        step: pW,
        initValue: or[2],
        disabled: xr.locked.has(Wr.id),
        selectableMax: xr.scaleCaps[Wr.id],
        cappedNote: Vr("hudLayout:sizeCapped"),
        format: Ko,
        onChange: rr => {
          xr.onScalePreview(Wr.id, rr)
        },
        onChangeComplete: rr => {
          xr.onScale(Wr.id, rr)
        }
      })
    }

    function Qo(rr) {
      const {
        t: Wr
      } = (0, mr.v)(), {
        present: or,
        elements: Vr,
        selected: Zr,
        onSelect: dr,
        onHidden: gr,
        onReset: Xr,
        note: nr,
        actionButtons: Sr,
        keyNames: Er,
        sizeBesidePreview: Br,
        locked: Nr,
        lockable: Ur,
        onLocked: zr
      } = rr, {
        rowIconsOpen: Dr,
        onRowIconsOpen: pr
      } = rr, Kr = (0, xr.useRef)(null), lr = null !== Zr && (Dr || !(0, ar.K)(Zr));
      return (0, xr.useEffect)((() => {
        var rr;
        const Wr = Zr ? null === (rr = Kr.current) || void 0 === rr ? void 0 : rr.querySelector(`[data-hud-row="${Zr}"]`) : null;
        if (!Wr) return;
        const or = Wr.closest(".SettingsMenuRight"),
          mr = performance.now();
        let xr = null;
        const Vr = () => {
            clearInterval(Rr), null === or || void 0 === or || or.removeEventListener("scroll", dr)
          },
          dr = () => {
            TW() || Vr()
          },
          Rr = setInterval((() => {
            const rr = performance.now();
            rr - mr > 1500 ? Vr() : TW() ? xr = null : null === xr ? xr = rr : rr - xr >= 150 && (Vr(), function(rr) {
              var Wr;
              const or = rr.closest(".SettingsMenuRight"),
                mr = null === (Wr = rr.closest(".HudLayoutSettings")) || void 0 === Wr ? void 0 : Wr.querySelector(".HudLayoutPreviewBox");
              if (!or || !mr) return;
              const xr = mr.getBoundingClientRect().bottom + 8,
                Vr = or.getBoundingClientRect().bottom - 8,
                Zr = rr.getBoundingClientRect();
              Zr.top < xr ? or.scrollBy({
                top: Zr.top - xr,
                behavior: "smooth"
              }) : Zr.bottom > Vr && or.scrollBy({
                top: Math.min(Zr.bottom - Vr, Zr.top - xr),
                behavior: "smooth"
              })
            }(Wr))
          }), 50);
        return null === or || void 0 === or || or.addEventListener("scroll", dr, {
          passive: !0
        }), Vr
      }), [Zr, lr]), (0, Lr.jsx)("div", {
        ref: Kr,
        className: "SettingBoxGroup HudElementList",
        children: hr.l.filter((rr => or.has(rr.id) && (Dr || !(0, ar.K)(rr.id)))).map((or => {
          const mr = (0, ar.D)(Vr, or.id),
            xr = (0, ar.s)(Vr, or.id),
            Kr = or.id === Zr,
            lr = !Br,
            Qr = nr(or.id, Kr);
          return (0, Lr.jsxs)("div", {
            "data-hud-row": or.id,
            className: Rr()("SettingBox HudElementRow", {
              Open: Kr,
              Hidden: xr,
              Child: void 0 !== or.parent,
              Grandchild: (0, hr.v)(or.id).length > 1
            }),
            children: [(0, Lr.jsxs)("div", {
              className: "HudElementRowHead",
              children: [(0, Lr.jsx)("button", {
                type: "button",
                className: "HudElementRowName",
                "aria-expanded": lr ? Kr : void 0,
                onClick: () => {
                  dr(or.id)
                },
                children: (0, Lr.jsxs)("span", {
                  className: "HudElementRowLabel",
                  children: [(0, hr.x)(or.id, Sr, Wr, Er), 1 !== mr[2] && !(Kr && lr) && (0, Lr.jsxs)(Lr.Fragment, {
                    children: [" ", (0, Lr.jsx)("span", {
                      className: "HudElementRowSize",
                      children: Ko(mr[2])
                    })]
                  }), lr && (0, Lr.jsxs)(Lr.Fragment, {
                    children: [" ", (0, Lr.jsx)("span", {
                      className: "HudElementRowChevron",
                      children: "\u25be"
                    })]
                  })]
                })
              }), (0, Lr.jsx)(tr, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: or.id,
                actionButtons: Sr,
                keyNames: Er,
                locked: Nr.has(or.id),
                lockable: Ur(or.id),
                onLocked: zr
              }), "menu" === or.id && (0, Lr.jsx)(er, {
                className: "HudElementRowIcon",
                open: Dr,
                name: (0, hr.x)(or.id, Sr, Wr, Er),
                onToggle: pr
              }), "menu" !== or.id && (0, Lr.jsx)(br, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: or.id,
                elements: Vr,
                actionButtons: Sr,
                keyNames: Er,
                onHidden: gr
              }), (0, Lr.jsx)(Gr, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                onlyWhenMoved: !0,
                locked: Nr.has(or.id),
                id: or.id,
                elements: Vr,
                actionButtons: Sr,
                keyNames: Er,
                onReset: Xr
              })]
            }), Kr && lr && (0, Lr.jsx)(Lo, {
              info: or,
              tuple: mr,
              props: rr
            }), Qr && (0, Lr.jsx)("div", {
              className: "HudElementNote",
              children: Qr
            })]
          }, or.id)
        }))
      })
    }

    function Fo(rr) {
      let {
        preview: Wr,
        quick: or,
        onFullScreen: Vr,
        resting: Zr,
        onSidePanel: dr
      } = rr;
      const {
        t: Rr
      } = (0, mr.v)(), Xr = So(), nr = (0, xr.useRef)(null), {
        width: Sr
      } = (0, Yr.d)(nr), Er = Math.floor(Xr.width * Math.min(1, Wr.maxHeight / Xr.height)), Br = Sr - Er - 12, Nr = Br >= 130, Ur = Sr > 0;
      (0, xr.useEffect)((() => {
        Ur && dr(Nr)
      }), [Ur, Nr, dr]);
      const zr = (0, sr.B)(Nr ? Er : Sr, Xr.width, Xr.height, Wr.maxHeight),
        Dr = Zr ? (0, Lr.jsx)("div", {
          className: "HudPreviewResting",
          style: {
            height: Xr.height * zr
          }
        }) : (0, Lr.jsx)(Eo, {
          ...Wr
        }),
        pr = rr => (0, Lr.jsxs)(gr.cb, {
          className: "HudLayoutFullScreenButton",
          ariaLabel: Rr("hudLayout:fullScreen"),
          analyticsClick: {
            id: "hud_layout.full_screen"
          },
          onClick: Vr,
          children: [(0, Lr.jsx)(kr.e, {
            name: "expand"
          }), rr && (0, Lr.jsx)("span", {
            children: Rr("hudLayout:fullScreen")
          })]
        });
      return (0, Lr.jsxs)("div", {
        ref: nr,
        className: "SettingBox HudLayoutPreviewBox",
        children: [Sr > 0 && Nr && (0, Lr.jsxs)("div", {
          className: "HudLayoutPreviewRow",
          children: [(0, Lr.jsx)("div", {
            style: {
              width: Er
            },
            children: Dr
          }), (0, Lr.jsx)("div", {
            className: "HudLayoutSidePanel",
            children: (0, Lr.jsx)(KW, {
              selected: Wr.selected,
              ...or,
              joystickFixed: Wr.joystickFixed,
              extra: pr(!Wr.selected || Br >= 278)
            })
          })]
        }), Sr > 0 && !Nr && (0, Lr.jsxs)(Lr.Fragment, {
          children: [Dr, (0, Lr.jsx)("div", {
            className: "HudLayoutCornerButton",
            children: pr(!1)
          })]
        })]
      })
    }
    var ao = or(6205),
      Co = or(4e3),
      Ao = or(3928);
    const fo = rr => {
      const Wr = Pr.p * ("sides" === rr ? window.innerWidth : window.innerHeight);
      return Math.min(64, 2 * Math.floor(Wr / 2))
    };

    function wo(rr, Wr, or) {
      const [mr, xr, Vr, Zr] = rr;
      return "sides" === Wr ? [mr, or, Vr, or] : [or, xr, or, Zr]
    }
    const Oo = [null, null, null, null],
      ko = rr => `${rr}px`;

    function ho(rr) {
      let {
        safe: Wr,
        onPreview: or,
        onCommit: Vr
      } = rr;
      const {
        t: Zr
      } = (0, mr.v)(), dr = (0, Pr.w)(null !== Wr && void 0 !== Wr ? Wr : Oo, window.innerWidth, window.innerHeight, GW(document).map(Math.round)), Rr = (0, xr.useRef)(null !== Wr && void 0 !== Wr ? Wr : Oo);
      Rr.current = null !== Wr && void 0 !== Wr ? Wr : Oo;
      const Xr = rr => {
        const Wr = Math.min(fo(rr), "sides" === rr ? Math.max(dr[1], dr[3]) : Math.max(dr[0], dr[2]));
        return (0, Lr.jsx)(Er.i, {
          name: Zr("sides" === rr ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
          min: 0,
          max: fo(rr),
          step: 2,
          initValue: Wr,
          format: ko,
          onChange: Wr => {
            or(wo(Rr.current, rr, Wr))
          },
          onChangeComplete: mr => {
            if (mr === Wr) return void or(Rr.current);
            const xr = wo(Rr.current, rr, mr);
            Rr.current = xr, Vr(xr), (0, Qr.reportAnalyticsClick)({
              id: "hud_layout.safe_zone",
              value: rr
            })
          }
        })
      };
      return (0, Lr.jsxs)("div", {
        className: "SettingBoxGroup HudSafeZone",
        children: [(0, Lr.jsxs)("div", {
          className: "SettingBox HudSafeZoneHeader",
          children: [(0, Lr.jsx)("div", {
            children: Zr("hudLayout:safeZone")
          }), (0, Lr.jsx)(gr.cb, {
            active: null === Wr,
            pressed: null === Wr,
            onClick: () => {
              Vr(null)
            },
            children: Zr("hudLayout:safeZoneAuto")
          })]
        }), Xr("sides"), Xr("ends")]
      })
    }
    const co = {
      cluster: "hudLayout:clusterNote",
      inventory: "hudLayout:inventoryNote",
      menu: "hudLayout:menuNote",
      sprint: "hudLayout:sprintNote",
      effects: "hudLayout:effectsNote",
      zoom: "hudLayout:zoomNote",
      drop: "hudLayout:dropNote"
    };

    function bo() {
      const {
        t: rr
      } = (0, mr.v)(), Wr = (0, ar.ab)(), {
        clientEscMenuOptions: or
      } = (0, Xr.s)(["clientEscMenuOptions"]), Vr = (0, Cr.e)(), Zr = Wr.hudLayouts[Vr], [dr, Rr] = (0, xr.useState)(null), {
        rowIconsOpen: nr,
        onRowIconsOpen: Sr,
        select: Br
      } = function(rr, Wr) {
        const [or, mr] = (0, xr.useState)((() => ar.E.some((Wr => void 0 !== rr.hudElements[Wr] || rr.hudLocked.includes(Wr))))), Vr = (0, xr.useCallback)((rr => {
          Wr(rr), (0, ar.K)(rr) && mr(!0)
        }), [Wr]);
        return {
          rowIconsOpen: or,
          onRowIconsOpen: mr,
          select: Vr
        }
      }(Zr, Rr), [Nr, Ur] = (0, xr.useState)([]), [zr, Dr] = (0, xr.useState)(null), [pr, Kr] = DW(), lr = (0, xr.useCallback)(((rr, Wr, or) => {
        Ur(Wr), Kr(or);
        const mr = Object.keys(rr);
        Dr((rr => (null === rr || void 0 === rr ? void 0 : rr.size) === mr.length && mr.every((Wr => rr.has(Wr))) ? rr : new Set(mr)))
      }), [Kr]), {
        gameState: Fr
      } = (0, Xr.s)(["gameState"]), Ar = (0, Co.m)(), wr = (0, Ao.n)(), [Or] = (0, xr.useState)((() => {
        var rr, Wr, or, mr;
        return "inGame" === Fr ? (0, WW.x)(document, Ar, {
          rightOfCamera: null !== (rr = null === (Wr = wr.rightOfCamera) || void 0 === Wr ? void 0 : Wr.icon) && void 0 !== rr ? rr : null,
          leftEnd: null !== (or = null === (mr = wr.leftEnd) || void 0 === mr ? void 0 : mr.icon) && void 0 !== or ? or : null
        }) : WW.b
      })), kr = (0, xr.useRef)(null), cr = (0, xr.useRef)(null), br = function(rr) {
        const [Wr, or] = (0, xr.useState)((() => .4 * window.innerHeight));
        return (0, xr.useLayoutEffect)((() => {
          var Wr;
          const mr = null === (Wr = rr.current) || void 0 === Wr ? void 0 : Wr.closest(".SettingsMenuRight");
          if (!mr) return;
          const xr = () => {
            const rr = mr.clientHeight < Go ? .4 : .5;
            or(Math.max(80, mr.clientHeight * rr - 24))
          };
          xr();
          const Vr = new ResizeObserver(xr);
          return Vr.observe(mr), () => {
            Vr.disconnect()
          }
        }), [rr]), Wr
      }(cr), Gr = (0, ao.z)(or.joystickMode), tr = or.touchActionButtons, er = (0, xr.useMemo)((() => (0, WW.u)(Or, tr)), [Or, tr]), Ir = (0, xr.useMemo)((() => new Set((0, WW.t)(Or, tr).map((rr => WW.f[rr])))), [Or, tr]);
      (0, xr.useEffect)((() => {
        (0, Qr.reportAnalyticsClick)({
          id: "hud_layout.open"
        })
      }), []);
      const [vr, Mr] = (0, xr.useState)(!1), [Hr, ur] = (0, xr.useState)(!1), Tr = (0, xr.useRef)(null);
      (0, Bo.b)(Tr, !Hr);
      const [Yr, sr] = (0, xr.useState)(!1), yr = (0, xr.useCallback)((() => {
        sr(!1)
      }), []), Pr = (0, xr.useMemo)((() => new Set(Zr.hudLocked)), [Zr.hudLocked]), jr = rr => {
        var Wr, or;
        const mr = (0, ar.q)(),
          xr = rr(mr);
        (0, ar.Z)(null !== (Wr = null === (or = kr.current) || void 0 === or ? void 0 : or.keepLocks(mr, xr)) && void 0 !== Wr ? Wr : xr)
      }, rW = (rr, Wr) => {
        jr((or => (0, ar.bb)(or, Vr, rr, Wr)))
      }, oW = (rr, Wr, or) => {
        rW(rr, {
          dx: Wr,
          dy: or
        }), (0, Qr.reportAnalyticsClick)({
          id: "hud_layout.edit",
          value: `move:${rr}`
        })
      }, mW = (rr, Wr) => {
        jr((or => (0, ar.cb)(or, Vr, rr, Wr)))
      }, xW = rr => ("joystick" !== rr || Gr) && !(0, ir.y)(rr, Zr.hudElements[rr]), VW = rr => ("joystick" !== rr || Gr) && !Pr.has(rr), ZW = new Set(hr.l.map((rr => rr.id)).filter((rr => {
        const Wr = (0, ar.K)(rr) && !Or.rowIcons.includes(rr) || ar.v[rr].hiddenByDefault && !(0, WW.s)(Or, rr);
        return null === zr || zr.has(rr) || (0, ar.s)(Zr.hudElements, rr) && !Wr
      }))), dW = {
        present: ZW,
        actionButtons: tr,
        keyNames: er,
        scaleCaps: pr,
        sizeBesidePreview: vr,
        elements: Zr.hudElements,
        selected: dr,
        onSelect: Br,
        rowIconsOpen: nr,
        onRowIconsOpen: Sr,
        onScalePreview: (rr, Wr) => {
          var or;
          null === (or = kr.current) || void 0 === or || or.setScale(rr, Wr)
        },
        onScale: (rr, Wr) => {
          rW(rr, {
            scale: Wr
          }), (0, Qr.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `size:${rr}`
          })
        },
        onHidden: (rr, Wr) => {
          rW(rr, {
            hidden: Wr
          }), (0, Qr.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `${Wr?"hide":"show"}:${rr}`
          })
        },
        onReset: rr => {
          rW(rr, ar.b)
        },
        locked: Pr,
        lockable: xW,
        onLocked: mW,
        note: (Wr, or) => {
          const mr = or && Nr.length > 0 ? rr("hudLayout:overlapsNote", {
            names: (0, hr.w)(Nr, tr, rr, er)
          }) : null;
          if (or && Jr(Wr, Gr)) return (0, Lr.jsxs)(Lr.Fragment, {
            children: [mr && (0, Lr.jsx)("span", {
              children: mr
            }), (0, Lr.jsx)("span", {
              children: rr("hudLayout:floatingJoystickNote")
            }), !vr && (0, Lr.jsx)(qr, {})]
          });
          if (mr) return mr;
          const xr = or && Pr.has(Wr) ? rr("hudLayout:lockedNote") : null,
            Vr = or && Ir.has(Wr) ? rr("hudLayout:contextSlotNote") : null;
          if (xr || Vr) return (0, Lr.jsxs)(Lr.Fragment, {
            children: [xr && (0, Lr.jsx)("span", {
              children: xr
            }), Vr && (0, Lr.jsx)("span", {
              children: Vr
            })]
          });
          if (or && (0, ir.y)(Wr, Zr.hudElements[Wr]) && VW(Wr)) return rr("hudLayout:rowIconNote");
          const dr = co[Wr];
          return or && dr ? rr(dr) : (0, hr.A)(Wr) && (0, ar.s)(Zr.hudElements, Wr) ? rr("hudLayout:inventoryHiddenNote", {
            name: (0, hr.x)(Wr, tr, rr, er)
          }) : null
        }
      };
      return (0, Lr.jsxs)("div", {
        ref: cr,
        className: "HudLayoutSettings",
        children: [(0, Lr.jsxs)("div", {
          ref: Tr,
          className: "HudLayoutBody",
          children: [(0, Lr.jsx)("div", {
            className: "HudLayoutOrientation",
            children: rr("landscape" === Vr ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
          }), (0, Lr.jsx)(Fo, {
            preview: {
              layout: Wr,
              orientation: Vr,
              selected: dr,
              onSelect: Br,
              onMove: oW,
              canMove: VW,
              actionButtons: tr,
              joystickFixed: Gr,
              presence: Or,
              keyNames: er,
              maxHeight: br,
              apiRef: kr,
              onMeasured: lr,
              onReady: ur,
              lockable: xW
            },
            quick: {
              layout: Zr,
              actionButtons: tr,
              keyNames: er,
              scaleCaps: pr,
              overlaps: Nr,
              onScale: dW.onScale,
              onHidden: dW.onHidden,
              onReset: dW.onReset,
              locked: Pr,
              lockable: xW,
              onLocked: mW
            },
            onFullScreen: () => {
              sr(!0)
            },
            resting: Yr,
            onSidePanel: Mr
          }), Yr && (0, Lr.jsx)(Uo, {
            layout: Wr,
            orientation: Vr,
            selected: dr,
            onSelect: Br,
            onMove: oW,
            canMove: VW,
            actionButtons: tr,
            joystickFixed: Gr,
            presence: Or,
            keyNames: er,
            onScale: dW.onScale,
            onHidden: dW.onHidden,
            onReset: dW.onReset,
            locked: Pr,
            lockable: xW,
            onLocked: mW,
            apiRef: kr,
            onClose: yr
          }), (0, Lr.jsx)(ho, {
            safe: Zr.hudSafe,
            onCommit: rr => {
              jr((Wr => (0, ar.db)(Wr, Vr, rr)))
            },
            onPreview: rr => {
              var Wr;
              null === (Wr = kr.current) || void 0 === Wr || Wr.setSafe(rr)
            }
          }), (0, Lr.jsx)(Er.b, {
            label: rr("hudLayout:snapCentre"),
            checked: Wr.hudSnapCentre,
            onClick: rr => {
              (0, ar.Y)(rr)
            },
            circleInfoText: rr("hudLayout:snapCentreInfo")
          }), (0, Lr.jsx)(Qo, {
            ...dW
          }), (0, Lr.jsx)(Er.f, {
            label: rr("hudLayout:shape"),
            options: ar.F.map((Wr => ({
              value: Wr,
              label: rr(`hudLayout:shape_${Wr}`)
            }))),
            value: Wr.hudShape,
            onChange: rr => {
              jr((Wr => ({
                ...Wr,
                hudShape: rr
              }))), (0, Qr.reportAnalyticsClick)({
                id: "hud_layout.shape",
                value: rr
              })
            }
          }), (0, Lr.jsx)(Er.i, {
            name: rr("hudLayout:opacity"),
            min: ar.e,
            max: 1,
            step: .05,
            initValue: Wr.hudKeyOpacity,
            format: rr => `${Math.round(100*rr)}%`,
            circleInfoText: rr("hudLayout:opacityInfo"),
            onChange: rr => {
              var Wr;
              null === (Wr = kr.current) || void 0 === Wr || Wr.setKeyStyle({
                hudKeyOpacity: rr
              })
            },
            onChangeComplete: rr => {
              (0, ar.V)(rr), (0, Qr.reportAnalyticsClick)({
                id: "hud_layout.edit",
                value: "opacity"
              })
            }
          }), (0, Lr.jsx)(po, {
            colour: Wr.hudKeyColour,
            previewApi: kr
          })]
        }), (0, Lr.jsx)(gr.T, {
          className: "HudLayoutResetAll",
          analyticsClick: {
            id: "hud_layout.reset_all"
          },
          onClick: () => {
            !async function() {
              const rr = fr.NotificationProvider.showPromptPopup({
                title: "hudLayout:resetAllTitle",
                subtitle: "hudLayout:resetAllSubtitle",
                confirmText: "hudLayout:resetAllConfirm",
                cancelText: "general:cancel",
                destructive: !0
              });
              !0 === await rr.getResult() && (0, ar.O)()
            }()
          },
          children: rr("hudLayout:resetAll")
        })]
      })
    }
    const Go = 350;
    const to = [function() {
      const {
        t: rr
      } = (0, mr.v)(), [Wr, or] = (0, xr.useState)(!1), Vr = (0, xr.useRef)(null);
      return (0, xr.useEffect)((() => {
        var rr;
        Wr && (null === (rr = Vr.current) || void 0 === rr || rr.scrollIntoView({
          block: "start",
          behavior: "smooth"
        }))
      }), [Wr]), (0, Lr.jsxs)("div", {
        className: "HudLayoutSection",
        children: [(0, Lr.jsx)(wr.b, {
          ref: Vr,
          icon: "arrows-up-down-left-right",
          title: rr("hudLayout:title"),
          sub: rr("hudLayout:entrySub"),
          expanded: Wr,
          onClick: () => {
            or(!Wr)
          }
        }), Wr && (0, Lr.jsx)(bo, {})]
      })
    }, function() {
      const {
        t: rr
      } = (0, mr.v)(), {
        gameState: Wr
      } = (0, Xr.s)(["gameState"]), or = (0, Fr.l)((0, Br.n)("runningSpeed"), (0, Br.n)("walkingSpeed")), xr = !(0, ar.s)((0, Cr.c)().hudElements, "sprint");
      return "inGame" !== Wr || or ? (0, Lr.jsx)(Er.b, {
        label: rr("touchSettings:sprintKey"),
        checked: xr,
        onClick: rr => {
          (0, ar.P)("sprint", !rr), (0, Qr.reportAnalyticsClick)({
            id: "touch_settings.sprint_key",
            value: rr ? "show" : "hide"
          })
        },
        circleInfoText: rr("touchSettings:sprintKeyInfo")
      }) : null
    }, function() {
      const {
        t: rr
      } = (0, mr.v)(), {
        joystickMode: Wr,
        touchSpeedCurve: or,
        autorun: xr,
        jumpLock: Vr,
        touchEdgeGuard: Zr
      } = (0, Xr.s)(["clientEscMenuOptions"]).clientEscMenuOptions;
      return (0, Lr.jsxs)(Lr.Fragment, {
        children: [(0, Lr.jsx)(Er.f, {
          label: rr("settingsMenu:joystick"),
          options: Kr.ob.map((Wr => ({
            value: Wr,
            label: rr(lr[Wr])
          }))),
          value: Wr,
          onChange: rr => {
            Xr.d.setClientEscMenuOptions({
              joystickMode: rr
            })
          },
          circleInfoText: rr("settingsMenu:joystickInfo")
        }), (0, Lr.jsx)(Er.b, {
          label: rr("settingsMenu:preciseWalking"),
          checked: or,
          onClick: rr => {
            Xr.d.setClientEscMenuOptions({
              touchSpeedCurve: rr
            })
          },
          circleInfoText: rr("settingsMenu:preciseWalkingInfo")
        }), (0, Lr.jsx)(Er.b, {
          label: rr("settingsMenu:autoRun"),
          checked: xr,
          onClick: rr => {
            Xr.d.setClientEscMenuOptions({
              autorun: rr
            })
          },
          circleInfoText: rr("settingsMenu:autoRunInfo")
        }), (0, Lr.jsx)(Er.b, {
          label: rr("settingsMenu:jumpLock"),
          checked: Vr,
          onClick: rr => {
            Xr.d.setClientEscMenuOptions({
              jumpLock: rr
            })
          },
          circleInfoText: rr("settingsMenu:jumpLockInfo")
        }), (0, Lr.jsx)(Er.b, {
          label: rr("touchSettings:stopAtEdges"),
          checked: Zr,
          onClick: rr => {
            Xr.d.setClientEscMenuOptions({
              touchEdgeGuard: rr
            })
          },
          circleInfoText: rr("touchSettings:stopAtEdgesInfo")
        })]
      })
    }, function() {
      return (0, Lr.jsx)(pr.e, {})
    }, function() {
      const {
        t: rr
      } = (0, mr.v)(), {
        clientEscMenuOptions: Wr
      } = (0, Xr.s)(["clientEscMenuOptions"]);
      return (0, Ar.b)() ? (0, Lr.jsx)(Er.b, {
        label: rr("settingsMenu:vibration"),
        checked: Wr.vibration,
        onClick: rr => {
          Xr.d.setClientEscMenuOptions({
            vibration: rr
          })
        },
        circleInfoText: rr("settingsMenu:vibrationInfo")
      }) : null
    }];

    function eo() {
      return (0, Lr.jsx)(Lr.Fragment, {
        children: to.map(((rr, Wr) => (0, Lr.jsx)(rr, {}, Wr)))
      })
    }
    var Io = or(11305),
      vo = or(11300),
      Mo = or(2016);

    function Jo() {
      const {
        t: rr
      } = (0, mr.v)(), Wr = (0, Io.m)(), or = vo.f.filter((rr => void 0 !== Wr[rr])).length;
      return (0, Lr.jsx)("div", {
        className: "ControlsContainer QuickChatPhrasesSection",
        children: (0, Lr.jsxs)(To, {
          title: rr("quickChat:settingsTitle"),
          defaultOpen: !1,
          children: [vo.f.map(((rr, or) => (0, Lr.jsx)(qo, {
            phraseKey: rr,
            number: or + 1,
            custom: Wr[rr]
          }, rr))), or > 1 && (0, Lr.jsx)(gr.T, {
            className: "QuickChatPhrasesResetAll",
            onClick: Io.g,
            children: rr("quickChat:resetAll")
          })]
        })
      })
    }

    function qo(rr) {
      let {
        phraseKey: Wr,
        number: or,
        custom: Vr
      } = rr;
      const {
        t: Zr
      } = (0, mr.v)(), dr = Zr(Wr), Rr = null !== Vr && void 0 !== Vr ? Vr : dr, Xr = (0, xr.useRef)(null);
      return (0, xr.useEffect)((() => {
        const rr = Xr.current;
        return () => {
          var or;
          rr && (null !== (or = (0, Io.d)()[Wr]) && void 0 !== or ? or : dr) === Rr && (0, Io.i)(Wr, rr.value, dr)
        }
      }), [Wr, dr, Rr]), (0, Lr.jsxs)("div", {
        className: "ControlRow QuickChatPhraseRow",
        children: [(0, Lr.jsx)(Mo.e, {
          domRef: Xr,
          className: "QuickChatPhraseInput",
          defaultValue: Rr,
          maxLength: rW.Vc,
          ariaLabel: Zr("quickChat:phraseNumber", {
            number: or
          }),
          onEnter: () => {
            var rr;
            null === (rr = Xr.current) || void 0 === rr || rr.blur()
          },
          onBlur: () => {
            var rr;
            const or = Xr.current;
            or && ((0, Io.i)(Wr, or.value, dr), or.value = null !== (rr = (0, Io.d)()[Wr]) && void 0 !== rr ? rr : dr)
          }
        }, Rr), (0, Lr.jsx)(gr.cb, {
          className: "QuickChatPhraseReset",
          disabled: void 0 === Vr,
          ariaLabel: Zr("quickChat:resetPhrase", {
            number: or
          }),
          onClick: () => {
            (0, Io.h)(Wr)
          },
          children: (0, Lr.jsx)(kr.e, {
            name: "rotate-left"
          })
        })]
      })
    }
    var Ho = or(6144);

    function uo() {
      const {
        t: rr
      } = (0, mr.v)(), {
        isTouchScreen: Wr,
        clientEscMenuOptions: or,
        gameState: Zr
      } = (0, Xr.s)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), dr = (0, Br.n)("ezBridging"), Rr = (0, Br.n)("ezTowering"), Ur = "inGame" !== Zr || !0 === dr, zr = (0, Nr.d)(), pr = null !== zr && ("inGame" !== Zr || !0 === Rr), [, Kr] = (0, xr.useReducer)((rr => rr + 1), 0), lr = (0, Dr.g)(), [Qr, Fr] = (0, xr.useState)(Ho.h);
      return (0, Lr.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [lr && (0, Lr.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, Lr.jsx)("div", {
            children: rr("controller:settingsControlsNote")
          }), (0, Lr.jsx)(gr.cb, {
            onClick: () => {
              Xr.d.set({
                openSettingsCategory: "controller"
              })
            },
            children: rr("controller:settingsOpenController")
          })]
        }), (0, nr.isTouchscreen)() && !(0, nr.isMobile)() ? (0, Lr.jsx)(Lr.Fragment, {
          children: (0, Lr.jsx)(Er.b, {
            label: rr("settingsMenu:useTouchControls"),
            checked: Qr,
            onClick: rr => {
              (0, Ho.e)(rr), Fr(rr)
            }
          })
        }) : null, Wr && (0, Lr.jsx)(eo, {}), (Wr || lr) && (0, Lr.jsx)(Jo, {}), Ur && (0, Lr.jsx)(Er.b, {
          label: rr("settingsMenu:ezBridging"),
          checked: or.ezBridging,
          onClick: rr => {
            Xr.d.setClientEscMenuOptions({
              ezBridging: rr
            })
          },
          circleInfoText: rr("settingsMenu:ezBridgingInfo")
        }), pr && (0, Lr.jsx)(Er.b, {
          label: rr("settingsMenu:ezTowering"),
          checked: or.ezTowering,
          onClick: rr => {
            Xr.d.setClientEscMenuOptions({
              ezTowering: rr
            })
          },
          circleInfoText: rr("jump" === zr ? "ezTowering:jumpInfo" : "settingsMenu:ezToweringInfo")
        }), (0, Lr.jsx)(Er.b, {
          label: rr("settingsMenu:crouchToggle"),
          checked: or.crouchIsToggle,
          onClick: rr => {
            Xr.d.setClientEscMenuOptions({
              crouchIsToggle: rr
            })
          },
          circleInfoText: rr("settingsMenu:crouchToggleInfo")
        }), (0, Lr.jsx)(Er.b, {
          label: rr("settingsMenu:hideUiToggle"),
          checked: or.hideUiIsToggle,
          onClick: rr => {
            Xr.d.setClientEscMenuOptions({
              hideUiIsToggle: rr
            })
          },
          circleInfoText: rr("settingsMenu:hideUiToggleInfo")
        }), "mouseOnly" !== (0, Sr.e)() && (0, Lr.jsx)(Er.i, {
          name: rr("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: or.touchscreenSensitivity,
          onChange: rr => {
            Xr.d.setClientEscMenuOptions({
              touchscreenSensitivity: rr
            })
          }
        }), !(0, nr.isMobile)() && (0, Lr.jsx)(Er.i, {
          name: rr("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: or.mouseSensitivity,
          onChange: rr => {
            Xr.d.setClientEscMenuOptions({
              mouseSensitivity: rr
            })
          }
        }), !(0, nr.isMobile)() && (0, Lr.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, Lr.jsx)("div", {
            className: "SliderText",
            children: rr("settingsMenu:keyBindings")
          }), Vr.h.map((Wr => (0, Lr.jsx)(To, {
            title: rr(Wr.name.translationKey, Wr.name.params),
            defaultOpen: Vr.l.has(Wr.id),
            children: Wr.actions.map((rr => (0, Lr.jsx)(Yo, {
              noaAction: rr,
              forceUpdate: Kr,
              clashesWith: Wr.clashesWith,
              showPadGlyph: lr
            }, rr)))
          }, Wr.name.translationKey))), (0, Lr.jsx)(gr.T, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, Vr.L)(), Kr()
            },
            children: rr("controls:resetBindings")
          })]
        })]
      })
    }

    function To(rr) {
      let {
        title: Wr,
        defaultOpen: or,
        children: mr
      } = rr;
      const [Vr, Zr] = (0, xr.useState)(or);
      return (0, Lr.jsxs)("div", {
        className: Rr()("ControlsSection", {
          Collapsed: !Vr
        }),
        children: [(0, Lr.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            Zr(!Vr)
          },
          children: [(0, Lr.jsx)("div", {
            className: "ControlsSectionTitle",
            children: Wr
          }), (0, Lr.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), Vr && (0, Lr.jsx)("div", {
          className: "ControlsSectionRows",
          children: mr
        })]
      })
    }

    function Yo(rr) {
      let {
        noaAction: Wr,
        forceUpdate: or,
        clashesWith: dr,
        showPadGlyph: Xr
      } = rr;
      const {
        t: nr
      } = (0, mr.v)(), Sr = (0, zr.c)(Wr), [Er, Br] = (0, xr.useState)(!1), [Nr, Dr] = (0, xr.useState)("controls:clickToEnterNewBinding"), [pr, Kr] = (0, xr.useState)(null), [lr, Qr] = (0, xr.useState)(null), Fr = (0, xr.useRef)(null);
      (0, xr.useEffect)((() => {
        Er && Fr.current && Fr.current.focus()
      }), [Er]);
      const ar = Vr.B[Wr].filter((rr => Zr.f[rr]));
      let Cr = null;
      const Ar = [],
        fr = dr.flatMap((rr => {
          var Wr, or;
          return null !== (Wr = null === (or = Vr.h.find((Wr => Wr.id === rr))) || void 0 === or ? void 0 : or.actions) && void 0 !== Wr ? Wr : []
        }));
      for (const mr of fr) {
        if (mr === Wr) continue;
        const rr = Vr.B[mr];
        for (const Wr of rr) ar.includes(Wr) && Ar.push(nr(Vr.E[mr].translationKey, Vr.E[mr].params))
      }
      Ar.length > 0 && (Cr = nr("controls:sharedBindingsWarning") + " ", Cr += Ar.join(", "));
      const wr = () => {
          Br(!1), Kr(null), Dr("controls:clickToEnterNewBinding"), Qr(null)
        },
        Or = () => "BindingInput_" + Wr;
      return (0, Lr.jsxs)("div", {
        className: Rr()("ControlRow", {
          WarningBorder: null !== Cr
        }),
        children: [(0, Lr.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, Lr.jsxs)("div", {
            className: "ControlName",
            children: [nr(Vr.E[Wr].translationKey, Vr.E[Wr].params), Xr && Sr && (0, Lr.jsx)(Ur.b, {
              glyph: Sr,
              className: "ControlPadGlyph"
            })]
          }), (0, Lr.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, Lr.jsxs)("div", {
              className: "ControlBindingsList",
              children: [ar.map((rr => (0, Lr.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, Lr.jsx)("div", {
                  children: (0, Vr.r)(rr)
                }), (0, Lr.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const mr = (0, Vr.H)(Wr, rr);
                    mr.isError() ? Qr(mr.asError().message) : Qr(null), or()
                  },
                  children: "\xd7"
                })]
              }, rr))), !Er && (0, Lr.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                onClick: () => {
                  Br(!0), Qr(null)
                },
                children: (0, Lr.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), Er && (0, Lr.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, Lr.jsxs)("div", {
                className: "InputContainer",
                children: [(0, Lr.jsx)("div", {
                  className: "InputOverlay",
                  children: pr ? (0, Vr.r)(pr) : (0, Lr.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: nr(Nr)
                  })
                }), (0, Lr.jsx)("input", {
                  ref: Fr,
                  id: Or(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: rr => {
                    if ("Escape" === rr.code) return wr(), rr.preventDefault(), void rr.stopPropagation();
                    const Wr = rr.code;
                    Zr.c.includes(Wr) ? (Qr(null), Kr(Wr)) : (Qr("controls:keyIsReserved"), Kr(null)), rr.preventDefault(), rr.stopPropagation()
                  },
                  onMouseDown: rr => {
                    const Wr = "Mouse" + (rr.button + 1);
                    document.activeElement && document.activeElement.id === Or() ? Zr.c.includes(Wr) ? (Qr(null), Kr(Wr)) : (Qr("controls:keyIsReserved"), Kr(null)) : Dr("controls:enterNewBinding"), rr.stopPropagation()
                  },
                  onBlur: () => {
                    Dr("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, Lr.jsx)(gr.e, {
                onPointerDown: rr => {
                  rr.preventDefault()
                },
                onClick: () => {
                  (0, Vr.e)(Wr, pr), or(), wr()
                },
                className: "ControlBindingAddButton",
                disabled: null === pr,
                children: nr("general:add")
              }), (0, Lr.jsx)("div", {
                className: "ControlBindingAddCancel",
                onClick: () => {
                  wr()
                },
                children: "\xd7"
              })]
            }), lr && (0, Lr.jsx)("div", {
              className: "ControlBindingError",
              children: nr(lr)
            })]
          })]
        }), Cr && (0, Lr.jsx)("div", {
          className: "ControlRowWarning",
          children: Cr
        })]
      })
    }
  },
  11430: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Zr
    });
    var mr = or(68),
      xr = or(1644),
      Vr = or(1425);
    const Zr = (0, mr.forwardRef)((function(rr, Wr) {
      let {
        icon: or,
        title: mr,
        sub: Zr,
        expanded: dr,
        onClick: Rr
      } = rr;
      return (0, Vr.jsxs)("button", {
        ref: Wr,
        type: "button",
        className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
        "aria-expanded": dr,
        onClick: Rr,
        children: [(0, Vr.jsx)(xr.e, {
          name: or,
          className: "FeaturedSettingsEntryIcon"
        }), (0, Vr.jsxs)("span", {
          className: "FeaturedSettingsEntryText",
          children: [(0, Vr.jsx)("span", {
            className: "FeaturedSettingsEntryTitle",
            children: mr
          }), (0, Vr.jsx)("span", {
            className: "FeaturedSettingsEntrySub",
            children: Zr
          })]
        }), (0, Vr.jsx)("span", {
          className: "FeaturedSettingsEntryChevron",
          children: "\u25be"
        })]
      })
    }))
  },
  11499: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Zr
    });
    var mr = or(1247),
      xr = or.n(mr),
      Vr = or(1425);

    function Zr(rr) {
      let {
        label: Wr,
        value: or,
        swatches: mr,
        customLabel: Zr,
        onChange: dr
      } = rr;
      const Rr = !mr.some((rr => rr.colour === or));
      return (0, Vr.jsxs)("div", {
        className: "SettingBox SettingsColourRow",
        children: [(0, Vr.jsx)("div", {
          className: "SliderText",
          children: Wr
        }), (0, Vr.jsxs)("div", {
          className: "SettingsSwatches",
          role: "radiogroup",
          "aria-label": Wr,
          children: [mr.map((rr => (0, Vr.jsx)("button", {
            type: "button",
            role: "radio",
            "aria-checked": rr.colour === or,
            "aria-label": rr.label,
            "data-pad-focusable": !0,
            className: xr()("SettingsSwatch", {
              Selected: rr.colour === or
            }),
            style: {
              background: rr.colour
            },
            onClick: () => {
              dr(rr.colour)
            }
          }, rr.colour))), (0, Vr.jsx)("label", {
            className: xr()("SettingsSwatch SettingsSwatchCustom", {
              Selected: Rr
            }),
            style: Rr ? {
              background: or
            } : void 0,
            title: Zr,
            "data-pad-focusable": !0,
            children: (0, Vr.jsx)("input", {
              type: "color",
              "aria-label": Zr,
              value: or,
              onChange: rr => {
                dr(rr.target.value)
              }
            })
          })]
        })]
      })
    }
  },
  8896: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Br,
      f: () => Kr,
      i: () => Nr,
      l: () => pr
    });
    var mr = or(68),
      xr = or(8902),
      Vr = or(6137),
      Zr = or(1618),
      dr = or(4618),
      Rr = or(1247),
      gr = or.n(Rr),
      Xr = or(1604),
      nr = or(2083),
      Sr = or(8890),
      Er = or(1425);

    function Br(rr) {
      let {
        label: Wr,
        onClick: or,
        checked: mr,
        circleInfoText: xr,
        className: dr,
        disabled: Rr,
        note: Xr
      } = rr;
      return (0, Er.jsxs)("div", {
        "aria-disabled": Rr || void 0,
        "data-pad-focusable": !0,
        className: gr()("SettingBox CheckboxContainer", {
          [dr]: dr,
          SettingBoxDisabled: Rr
        }),
        onClick: () => {
          Rr || or(!mr)
        },
        children: [(0, Er.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, Er.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, Er.jsx)(Vr.e, {
              className: "SettingsCheckbox",
              checked: mr,
              disabled: Rr,
              onChange: () => {}
            })
          }), (0, Er.jsxs)("div", {
            className: "CheckboxText",
            children: [Wr, xr && (0, Er.jsx)("span", {
              onClick: rr => rr.stopPropagation(),
              children: (0, Er.jsx)(Zr.c, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: xr
              })
            })]
          })]
        }), Xr && (0, Er.jsx)("div", {
          className: "SettingNote",
          children: Xr
        })]
      })
    }

    function Nr(rr) {
      let {
        name: Wr,
        onChange: or,
        min: xr,
        max: Vr,
        step: dr,
        initValue: Rr,
        circleInfoText: Xr,
        format: nr,
        formatLabel: Sr = nr,
        className: Br,
        padStep: Nr,
        disabled: Ur = !1,
        selectableMax: zr,
        cappedNote: pr,
        cappedNoteOnPush: Kr = !1,
        note: Lr,
        onChangeComplete: lr,
        labelAction: Qr
      } = rr;
      const [Fr, ar] = (0, mr.useState)(Rr), Cr = (0, mr.useRef)(Rr), [Ar, fr] = (0, mr.useState)(!1);
      (0, mr.useEffect)((() => {
        Rr !== Cr.current && fr(!1), Cr.current = Rr, ar(Rr)
      }), [Rr]), (0, mr.useEffect)((() => {
        fr(!1)
      }), [zr]);
      const wr = void 0 !== zr && zr < Vr,
        Or = wr ? {
          "--slider-selectable": (zr - xr) / (Vr - xr)
        } : void 0,
        kr = wr && pr && (!Kr || Ar) ? pr : Lr,
        hr = (0, Er.jsxs)("div", {
          className: "SliderText",
          children: [`${Wr}: ${Sr?Sr(Fr):Fr}`, Xr && (0, Er.jsx)(Zr.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Xr
          })]
        });
      return (0, Er.jsxs)("div", {
        className: gr()("SettingBox SettingsSliderDiv", {
          [Br]: Br,
          SettingBoxDisabled: Ur,
          SliderCapped: wr
        }),
        style: Or,
        children: [void 0 === Qr && hr, void 0 !== Qr && (0, Er.jsxs)("div", {
          className: "SliderHeader",
          children: [hr, Qr]
        }), (0, Er.jsx)("div", {
          className: "SliderDiv",
          children: (0, Er.jsx)(Dr, {
            value: Fr,
            min: xr,
            max: Vr,
            step: dr,
            onChange: rr => {
              if (wr && rr > zr && fr(!0), wr && rr >= zr && Fr === zr) return;
              const Wr = wr ? Math.min(rr, zr) : rr;
              wr && Wr < zr && fr(!1), Cr.current = Wr, ar(Wr), or(Wr)
            },
            onChangeComplete: lr && (() => {
              lr(Cr.current)
            }),
            format: nr,
            padStep: Nr,
            disabled: Ur
          })
        }), kr && (0, Er.jsx)("div", {
          className: "SettingNote",
          children: kr
        })]
      })
    }
    const Ur = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function zr(rr) {
      var Wr;
      return (null !== (Wr = String(rr).split(".")[1]) && void 0 !== Wr ? Wr : "").length
    }

    function Dr(rr) {
      let {
        value: Wr,
        min: or,
        max: Vr,
        step: Zr,
        onChange: dr,
        orientation: Rr,
        reverse: gr,
        setIsChanging: Xr,
        tooltip: nr,
        labels: Br,
        handleLabel: Nr,
        format: Dr,
        onChangeStart: pr,
        onChangeComplete: Kr,
        padStep: Lr,
        disabled: lr = !1
      } = rr;
      const Qr = (0, mr.useRef)(null),
        Fr = (0, mr.useRef)(null);
      (0, mr.useLayoutEffect)((() => {
        var rr, Wr, or;
        const mr = null !== (rr = null === (Wr = Qr.current) || void 0 === Wr ? void 0 : Wr.querySelector(".rangeslider")) && void 0 !== rr ? rr : null;
        null === mr || void 0 === mr || mr.setAttribute("data-pad-slider", ""), null === mr || void 0 === mr || mr.setAttribute("data-pad-focusable", ""), null === mr || void 0 === mr || null === (or = mr.querySelector(".rangeslider__handle")) || void 0 === or || or.setAttribute("data-pad-slider-handle", ""), Fr.current = mr
      }), []), (0, mr.useLayoutEffect)((() => {
        var rr, Wr;
        lr ? null === (rr = Fr.current) || void 0 === rr || rr.setAttribute("aria-disabled", "true") : null === (Wr = Fr.current) || void 0 === Wr || Wr.removeAttribute("aria-disabled")
      }), [lr]);
      const ar = Math.max(zr(Zr), zr(or)),
        Cr = rr => {
          if (rr >= Vr) return Vr;
          if (rr <= or) return or;
          const Wr = Number((Math.round((rr - or) / Zr) * Zr + or).toFixed(ar));
          return Math.min(Vr, Math.max(or, Wr))
        },
        Ar = (0, mr.useRef)(Kr);
      Ar.current = Kr, (0, mr.useEffect)((() => {
        const rr = Qr.current;
        if (!rr) return;
        const Wr = rr => {
          var Wr;
          Ur.has(rr.key) && (null === (Wr = Ar.current) || void 0 === Wr || Wr.call(Ar))
        };
        return rr.addEventListener("keyup", Wr), () => {
          rr.removeEventListener("keyup", Wr)
        }
      }), []);
      const fr = (0, mr.useRef)(null),
        wr = (0, mr.useRef)((() => {}));
      wr.current = () => {
        null === Xr || void 0 === Xr || Xr(!1), null === Kr || void 0 === Kr || Kr()
      }, (0, mr.useLayoutEffect)((() => {
        const rr = fr.current,
          Wr = Qr.current;
        let or = !1;
        const mr = () => {
            rr.state.active && rr.handleEnd()
          },
          xr = rr => {
            or = Array.from(rr.touches).some((rr => rr.target instanceof Node && Wr.contains(rr.target))), "touchcancel" !== rr.type || or || mr()
          },
          Vr = () => {
            or || document.hasFocus() || mr()
          },
          Zr = rr => {
            or || rr.buttons !== 1 << [0, 2, 1][rr.button] || mr()
          };
        return Wr.addEventListener("touchstart", xr, !0), Wr.addEventListener("touchend", xr, !0), Wr.addEventListener("touchcancel", xr, !0), window.addEventListener("blur", Vr), document.addEventListener("mousedown", Zr, !0), () => {
          Wr.removeEventListener("touchstart", xr, !0), Wr.removeEventListener("touchend", xr, !0), Wr.removeEventListener("touchcancel", xr, !0), window.removeEventListener("blur", Vr), document.removeEventListener("mousedown", Zr, !0), document.removeEventListener("mousemove", rr.handleDrag), document.removeEventListener("mouseup", rr.handleEnd), rr.state.active && wr.current()
        }
      }), []);
      const Or = (0, mr.useRef)(!1);
      return (0, Sr.g)(Fr, {
        adjust: rr => {
          if (lr) return;
          const mr = null !== Lr && void 0 !== Lr ? Lr : Math.max(Zr, Math.round((Vr - or) / 20 / Zr) * Zr),
            xr = Cr(Wr + rr * mr * (gr ? -1 : 1));
          xr !== Wr && (null === pr || void 0 === pr || pr(), dr(xr), null === Kr || void 0 === Kr || Kr())
        },
        setFraction: rr => {
          if (lr) return;
          const mr = Cr(or + (gr ? 1 - rr : rr) * (Vr - or));
          mr !== Wr && (Or.current || (Or.current = !0, null === pr || void 0 === pr || pr()), dr(mr))
        },
        endDrag: () => {
          Or.current && (Or.current = !1, null === Kr || void 0 === Kr || Kr())
        }
      }), (0, Er.jsx)("div", {
        ref: Qr,
        style: {
          display: "contents"
        },
        children: (0, Er.jsx)(xr.c, {
          ref: fr,
          value: Wr,
          min: or,
          max: Vr,
          step: Zr,
          onChange: (rr, Wr) => {
            if ("keydown" !== Wr.type) {
              if ("mousemove" === Wr.type && 0 === Wr.buttons) return void fr.current.handleEnd();
              if (fr.current.state.limit <= 0) return
            }
            dr(Cr(rr))
          },
          orientation: Rr,
          reverse: gr,
          tooltip: nr,
          labels: Br,
          handleLabel: Nr,
          format: Dr,
          onChangeStart: () => {
            null === pr || void 0 === pr || pr(), null === Xr || void 0 === Xr || Xr(!0)
          },
          onChangeComplete: () => {
            wr.current()
          }
        })
      })
    }
    async function pr() {
      const rr = Xr.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await rr.getResult() && (0, nr.reloadBloxd)()
    }

    function Kr(rr) {
      let {
        label: Wr,
        options: or,
        value: mr,
        onChange: xr,
        circleInfoText: Vr
      } = rr;
      return (0, Er.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, Er.jsxs)("div", {
          className: "SliderText",
          children: [Wr, Vr && (0, Er.jsx)(Zr.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Vr
          })]
        }), (0, Er.jsx)(dr.e, {
          ariaLabel: Wr,
          options: or,
          value: mr,
          onChange: xr
        })]
      })
    }
  },
  11191: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => zr,
      h: () => Ur,
      i: () => Xr,
      j: () => Dr,
      k: () => pr,
      l: () => Sr
    });
    var mr = or(2e3),
      xr = or(2088);
    const Vr = rr => rr >= 56320 && rr <= 57343,
      Zr = rr => rr >= 55296 && rr <= 56319,
      dr = (rr, Wr) => Wr >= 2 && Vr(rr.charCodeAt(Wr - 1)) && Zr(rr.charCodeAt(Wr - 2)) ? Wr - 2 : Math.max(0, Wr - 1),
      Rr = (rr, Wr) => {
        let or;
        var mr, xr;
        return or = rr.start !== rr.end ? Wr < 0 ? rr.start : rr.end : Wr < 0 ? dr(rr.value, rr.start) : (mr = rr.value, (xr = rr.start) + 1 < mr.length && Zr(mr.charCodeAt(xr)) && Vr(mr.charCodeAt(xr + 1)) ? xr + 2 : Math.min(mr.length, xr + 1)), {
          value: rr.value,
          start: or,
          end: or
        }
      },
      gr = ["text", "search", "url", "email", "tel", "password", "number"],
      Xr = rr => !(!(0, xr.e)(rr) || rr.isContentEditable || rr.hasAttribute("data-pad-no-osk")) && (rr instanceof HTMLTextAreaElement || rr instanceof HTMLInputElement && gr.includes(rr.type)),
      nr = rr => null !== rr.selectionStart,
      Sr = rr => {
        var Wr, or;
        const {
          value: mr
        } = rr;
        return {
          value: mr,
          start: null !== (Wr = rr.selectionStart) && void 0 !== Wr ? Wr : mr.length,
          end: null !== (or = rr.selectionEnd) && void 0 !== or ? or : mr.length
        }
      },
      Er = (rr, Wr, or) => {
        if (rr.readOnly) return;
        const xr = rr instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(xr, "value").set.call(rr, Wr.value), nr(rr) && rr.setSelectionRange(Wr.start, Wr.end), (0, mr.i)(rr, new InputEvent("input", {
          bubbles: !0,
          inputType: or
        }))
      };
    let Br = !1;
    const Nr = (rr, Wr) => !!document.execCommand(rr, !1, Wr) || (Br || (Br = !0, console.warn(`execCommand("${rr}") failed; the on-screen keyboard is setting the value directly`)), !1),
      Ur = (rr, Wr) => {
        Nr("insertText", Wr) || Er(rr, function(rr, Wr) {
          let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
          const mr = rr.value.slice(0, rr.start),
            xr = rr.value.slice(rr.end);
          let Vr = or < 0 ? Wr.length : Math.max(0, or - mr.length - xr.length);
          Vr > 0 && Vr < Wr.length && Zr(Wr.charCodeAt(Vr - 1)) && Vr--;
          const dr = Wr.slice(0, Vr),
            Rr = mr.length + dr.length;
          return {
            value: mr + dr + xr,
            start: Rr,
            end: Rr
          }
        }(Sr(rr), Wr, rr.maxLength), "insertText")
      },
      zr = rr => {
        Nr("delete") || Er(rr, (rr => {
          const Wr = rr.start === rr.end ? dr(rr.value, rr.start) : rr.start;
          return {
            value: rr.value.slice(0, Wr) + rr.value.slice(rr.end),
            start: Wr,
            end: Wr
          }
        })(Sr(rr)), "deleteContentBackward")
      },
      Dr = (rr, Wr) => {
        if (!nr(rr)) return;
        const or = Rr(Sr(rr), Wr);
        rr.setSelectionRange(or.start, or.end)
      },
      pr = rr => {
        nr(rr) && 0 === rr.selectionStart && 0 === rr.selectionEnd && rr.setSelectionRange(rr.value.length, rr.value.length)
      }
  },
  11374: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Rr
    });
    var mr = or(20),
      xr = or(2652),
      Vr = or(1604),
      Zr = or(1667),
      dr = or(6002);
    const Rr = async () => {
      if ((0, Zr.k)()) {
        if (!0 !== await Vr.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            destructive: !0
          }).getResult() || "inGame" !== mr.d.get("gameState")) return
      }
      const rr = await (0, dr.c)();
      "stay" !== rr && "inGame" === mr.d.get("gameState") && ("save" === rr && (0, dr.k)(), (0, xr.h)())
    }
  },
  11380: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Rr,
      g: () => Vr,
      h: () => Zr,
      k: () => xr,
      m: () => dr
    });
    var mr = or(2356);
    const xr = "controllerPadShopOpen",
      Vr = rr => mr.l.includes(rr),
      Zr = rr => Object.values(rr).some((rr => !1 !== rr.canBuy && !rr.isRewardedAd)),
      dr = (rr, Wr, or) => {
        var mr, xr, Zr, dr;
        const Rr = rr.filter((rr => !Vr(rr))),
          gr = null !== Wr && rr.includes(Wr) ? Wr : null;
        return null !== gr && !Vr(gr) && or(gr) ? gr : null !== (mr = null !== (xr = null !== (Zr = null !== (dr = Rr.find(or)) && void 0 !== dr ? dr : Rr[0]) && void 0 !== Zr ? Zr : gr) && void 0 !== xr ? xr : rr[0]) && void 0 !== mr ? mr : null
      },
      Rr = rr => rr.userInput || rr.isRewardedAd || "boolean" === typeof rr.isSelected ? null : JSON.stringify([rr.image, rr.cost, rr.currency, rr.amount, rr.customTitle, rr.buyButtonText, rr.description, rr.canBuy])
  },
  11410: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => gr,
      g: () => Xr
    });
    var mr = or(68),
      xr = or(1725),
      Vr = or(2319),
      Zr = or(1686),
      dr = or(1712),
      Rr = or(1425);
    const gr = () => {
        const rr = (0, Zr.q)();
        if ((0, mr.useEffect)((() => {
            (0, Zr.k)()
          }), []), !rr) return null;
        const {
          ControllerCategory: Wr
        } = rr;
        return (0, Rr.jsx)(dr.c, {
          children: (0, Rr.jsx)(Wr, {})
        })
      },
      Xr = () => {
        var rr;
        const Wr = (0, Zr.q)(),
          [, or] = (0, mr.useReducer)((rr => rr + 1), 0);
        return (0, xr.e)(Vr.d, or), null !== (rr = null === Wr || void 0 === Wr ? void 0 : Wr.hasActivePad()) && void 0 !== rr && rr
      }
  },
  11186: (rr, Wr, or) => {
    or.d(Wr, {
      C: () => gr,
      E: () => Cr,
      G: () => lr,
      I: () => Qr,
      J: () => Ur,
      K: () => Rr,
      M: () => Xr,
      c: () => zr,
      f: () => ar,
      h: () => Lr,
      k: () => Kr,
      m: () => Br,
      n: () => Nr,
      q: () => Sr,
      u: () => Er,
      y: () => Fr
    });
    var mr = or(25),
      xr = or(2e3),
      Vr = or(11188),
      Zr = or(11191),
      dr = or(2798);
    const Rr = rr => (0, Zr.i)(rr),
      gr = rr => {
        const Wr = rr.getBoundingClientRect();
        return {
          x: Wr.left + Wr.width / 2,
          y: Wr.top + Wr.height / 2
        }
      },
      Xr = (rr, Wr, or) => ({
        bubbles: !0,
        cancelable: !0,
        composed: !0,
        view: window,
        clientX: rr.x,
        clientY: rr.y,
        screenX: rr.x,
        screenY: rr.y,
        button: Wr,
        buttons: or,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: !0
      }),
      nr = (rr, Wr) => {
        (0, xr.i)(rr, Wr)
      },
      Sr = function(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const mr = 0 === or ? 1 : 2;
        nr(rr, new PointerEvent("pointerdown", Xr(Wr, or, mr))), nr(rr, new MouseEvent("mousedown", Xr(Wr, or, mr)))
      },
      Er = function(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        nr(rr, new PointerEvent("pointerup", Xr(Wr, or, 0))), nr(rr, new MouseEvent("mouseup", Xr(Wr, or, 0)))
      },
      Br = function(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        Sr(rr, Wr, or), Er(rr, Wr, or), nr(rr, 0 === or ? new MouseEvent("click", Xr(Wr, 0, 0)) : new MouseEvent("contextmenu", Xr(Wr, 2, 0)))
      },
      Nr = function(rr, Wr, or) {
        let {
          leaveBelow: mr = null,
          enterBelow: xr = null
        } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        if (rr !== Wr) {
          if (null !== rr && void 0 !== rr && rr.isConnected) {
            const xr = {
              ...Xr(or, 0, 0),
              relatedTarget: Wr
            };
            nr(rr, new PointerEvent("pointerout", xr)), nr(rr, new MouseEvent("mouseout", xr));
            const Vr = rr => !!Wr && rr.contains(Wr) || !!mr && rr.contains(mr);
            for (let Wr = rr; Wr && !Vr(Wr); Wr = Wr.parentElement) nr(Wr, new PointerEvent("pointerleave", {
              ...xr,
              bubbles: !1
            })), nr(Wr, new MouseEvent("mouseleave", {
              ...xr,
              bubbles: !1
            }))
          }
          if (Wr) {
            const mr = {
              ...Xr(or, 0, 0),
              relatedTarget: rr
            };
            nr(Wr, new PointerEvent("pointerover", mr)), nr(Wr, new MouseEvent("mouseover", mr));
            const Vr = [],
              Zr = Wr => !(null === rr || void 0 === rr || !rr.isConnected) && Wr.contains(rr) || !!xr && Wr.contains(xr);
            for (let rr = Wr; rr && !Zr(rr); rr = rr.parentElement) Vr.push(rr);
            for (const rr of Vr.reverse()) nr(rr, new PointerEvent("pointerenter", {
              ...mr,
              bubbles: !1
            })), nr(rr, new MouseEvent("mouseenter", {
              ...mr,
              bubbles: !1
            }));
            nr(Wr, new PointerEvent("pointermove", Xr(or, 0, 0))), nr(Wr, new MouseEvent("mousemove", Xr(or, 0, 0)))
          }
        } else Wr && (nr(Wr, new PointerEvent("pointermove", Xr(or, 0, 0))), nr(Wr, new MouseEvent("mousemove", Xr(or, 0, 0))))
      },
      Ur = rr => {
        mr.l.Un(Vr.f, rr)
      },
      zr = rr => {
        if (Rr(rr)) return void Ur(rr);
        const Wr = rr.hasAttribute("data-pad-focusable") ? rr.querySelector("a[href]") : null,
          or = null !== Wr && void 0 !== Wr ? Wr : rr;
        Br(or, gr(or))
      },
      Dr = ".Dropdown-root.is-open",
      pr = rr => {
        const Wr = rr.querySelector(".Dropdown-control");
        return zr(Wr), Wr
      },
      Kr = rr => {
        var Wr;
        const or = null !== (Wr = rr.closest(Dr)) && void 0 !== Wr ? Wr : rr.querySelector(Dr);
        return or ? pr(or) : null
      },
      Lr = rr => {
        for (const Wr of document.querySelectorAll(Dr)) Wr.contains(rr) || pr(Wr)
      },
      lr = rr => null !== rr.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
      Qr = rr => {
        const Wr = rr ? document.elementFromPoint(rr.x, rr.y) : null;
        return !(null === Wr || void 0 === Wr || !Wr.closest("[data-pad-repeat]"))
      },
      Fr = rr => {
        var Wr;
        return null !== (Wr = [...rr.querySelectorAll("[data-pad-back]")].find(dr.s)) && void 0 !== Wr ? Wr : null
      },
      ar = rr => {
        const Wr = Fr(rr);
        return !!Wr && (zr(Wr), !0)
      },
      Cr = rr => {
        var Wr, or, mr, xr;
        return null !== (Wr = null !== (or = null !== (mr = rr.getAttribute("data-pad-key")) && void 0 !== mr ? mr : rr.getAttribute("href")) && void 0 !== or ? or : null === (xr = rr.querySelector("a[href]")) || void 0 === xr ? void 0 : xr.getAttribute("href")) && void 0 !== Wr ? Wr : null
      }
  },
  8890: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Vr,
      g: () => Zr
    });
    var mr = or(68);
    const xr = new WeakMap,
      Vr = rr => {
        var Wr;
        const or = rr.closest("[data-pad-slider]");
        return or && null !== (Wr = xr.get(or)) && void 0 !== Wr ? Wr : null
      },
      Zr = (rr, Wr) => {
        const or = (0, mr.useRef)(Wr);
        or.current = Wr, (0, mr.useEffect)((() => {
          if (rr.current) return ((rr, Wr) => (xr.set(rr, Wr), () => {
            xr.get(rr) === Wr && xr.delete(rr)
          }))(rr.current, {
            adjust: rr => {
              or.current.adjust(rr)
            },
            setFraction: rr => {
              or.current.setFraction(rr)
            },
            endDrag: () => {
              or.current.endDrag()
            }
          })
        }), [rr])
      }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);