export const id = 177;
export const ids = [177];
export const modules = {
  11387: (ff, tf, If) => {
    If.d(tf, {
      c: () => Ef
    });
    var bf = If(22),
      ef = If(1379),
      Lf = If(8814),
      nf = If(1474);

    function Ef(ff) {
      let {
        note: tf
      } = ff;
      const {
        t: If
      } = (0, ef.B)(), {
        clientEscMenuOptions: Ef
      } = (0, bf.m)(["clientEscMenuOptions"]);
      return (0, nf.jsx)(Lf.e, {
        label: If("touchSettings:actionButtons"),
        checked: Ef.touchActionButtons,
        onClick: ff => {
          bf.c.setClientEscMenuOptions({
            touchActionButtons: ff
          })
        },
        circleInfoText: If("touchSettings:actionButtonsInfo"),
        note: tf
      })
    }
  },
  11375: (ff, tf, If) => {
    If.d(tf, {
      e: () => MI,
      i: () => iI
    });
    var bf = If(1379),
      ef = If(77),
      Lf = If(2387),
      nf = If(2389),
      Ef = If(1293),
      af = If.n(Ef),
      df = If(1768),
      sf = If(22),
      Df = If(99),
      zf = If(766),
      uf = If(8814),
      Xf = If(3952),
      of = If(944),
      Cf = If(2395),
      wf = If(2399),
      Uf = If(11382),
      Jf = If(11387),
      rf = If(440),
      Tf = If(1474);
    const Of = {
      floating: "settingsMenu:joystickFloating",
      fixed_shown: "settingsMenu:joystickFixed",
      fixed_hidden: "settingsMenu:joystickHidden"
    };
    var kf = If(1799),
      Kf = If(11391),
      lf = If(4013),
      Bf = If(4080);
    var Qf = If(11398);
    var Yf = If(1641),
      Af = If(11406),
      Sf = If(1720),
      Vf = If(1686),
      jf = If(11413);

    function Rf(ff) {
      let {
        className: tf,
        keepPlace: If
      } = ff;
      return If ? (0, Tf.jsx)("div", {
        className: af()(tf, "Placeholder")
      }) : null
    }

    function Pf(ff) {
      let {
        id: tf,
        elements: If,
        actionButtons: ef,
        keyNames: Lf,
        className: nf,
        keepPlace: Ef,
        onHidden: af
      } = ff;
      const {
        t: sf
      } = (0, bf.B)();
      if (!jf.k[tf].hide) return (0, Tf.jsx)(Rf, {
        className: nf,
        keepPlace: Ef
      });
      const Df = (0, lf.s)(If, tf);
      return (0, Tf.jsx)(df.db, {
        className: nf,
        ariaLabel: sf(Df ? "hudLayout:showElement" : "hudLayout:hideElement", {
          name: (0, jf.B)(tf, ef, sf, Lf)
        }),
        pressed: !Df,
        onClick: () => {
          af(tf, !Df)
        },
        children: (0, Tf.jsx)(Vf.b, {
          name: Df ? "eye-slash" : "eye"
        })
      })
    }

    function yf(ff) {
      let {
        id: tf,
        elements: If,
        actionButtons: ef,
        keyNames: Lf,
        className: nf,
        keepPlace: Ef,
        onlyWhenMoved: af,
        locked: sf,
        onReset: Df
      } = ff;
      const {
        t: zf
      } = (0, bf.B)(), uf = (0, lf.K)(If[tf]);
      return af && uf ? (0, Tf.jsx)(Rf, {
        className: nf,
        keepPlace: Ef
      }) : (0, Tf.jsx)(df.db, {
        className: nf,
        disabled: uf || sf,
        ariaLabel: zf("hudLayout:resetElement", {
          name: (0, jf.B)(tf, ef, zf, Lf)
        }),
        analyticsClick: {
          id: "hud_layout.reset_element",
          value: tf
        },
        onClick: ff => {
          af && Nf(ff.currentTarget), Df(tf)
        },
        children: (0, Tf.jsx)(Vf.b, {
          name: "rotate-left"
        })
      })
    }

    function mf(ff) {
      let {
        id: tf,
        actionButtons: If,
        keyNames: ef,
        className: Lf,
        keepPlace: nf,
        locked: Ef,
        lockable: af,
        onLocked: sf
      } = ff;
      const {
        t: Df
      } = (0, bf.B)();
      return af || Ef ? (0, Tf.jsx)(df.db, {
        className: Lf,
        ariaLabel: Df(Ef ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
          name: (0, jf.B)(tf, If, Df, ef)
        }),
        pressed: Ef,
        active: Ef,
        analyticsClick: {
          id: "hud_layout.edit",
          value: `${Ef?"unlock":"lock"}:${tf}`
        },
        onClick: () => {
          sf(tf, !Ef)
        },
        children: (0, Tf.jsx)(Vf.b, {
          name: Ef ? "lock" : "lock-open"
        })
      }) : (0, Tf.jsx)(Rf, {
        className: Lf,
        keepPlace: nf
      })
    }

    function hf(ff) {
      let {
        className: tf,
        open: If,
        name: ef,
        onToggle: Lf
      } = ff;
      const {
        t: nf
      } = (0, bf.B)();
      return (0, Tf.jsx)(df.db, {
        className: tf,
        ariaLabel: nf(If ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
          name: ef
        }),
        pressed: If,
        analyticsClick: {
          id: "hud_layout.children",
          value: If ? "close" : "open"
        },
        onClick: () => {
          Lf(!If)
        },
        children: (0, Tf.jsx)(Vf.b, {
          name: If ? "angle-up" : "angle-down"
        })
      })
    }

    function vf(ff, tf) {
      var If;
      ff.contains(document.activeElement) && tf.focus({
        preventScroll: !0
      }), null === (If = (0, Sf.d)()) || void 0 === If || If.handOverPadFocus(ff, tf)
    }

    function Nf(ff) {
      const tf = ff.closest("[data-hud-row]"),
        If = null === tf || void 0 === tf ? void 0 : tf.querySelector(".HudElementRowName");
      return !(!tf || !If) && (vf(tf, If), !0)
    }
    const Gf = "button:not(:disabled), [role=button]:not([aria-disabled='true'])";

    function Zf(ff, tf) {
      return "joystick" === ff && !tf
    }

    function xf() {
      const {
        t: ff
      } = (0, bf.B)();
      return (0, Tf.jsx)(df.db, {
        className: "HudFixJoystickButton",
        analyticsClick: {
          id: "hud_layout.fix_joystick"
        },
        onClick: ff => {
          const tf = ff.currentTarget;
          if (!Nf(tf)) {
            const ff = function(ff) {
              var tf, If;
              const bf = [ff.previousElementSibling, ff.nextElementSibling].find((ff => ff instanceof HTMLElement && ff.matches(Gf)));
              return null !== (tf = null !== bf && void 0 !== bf ? bf : null === (If = ff.closest(".HudLayoutSidePanel, .HudFullScreenToolbar")) || void 0 === If ? void 0 : If.querySelector(`:is(${Gf}):not(.HudFixJoystickButton)`)) && void 0 !== tf ? tf : null
            }(tf);
            ff && vf(tf, ff)
          }
          sf.c.setClientEscMenuOptions({
            joystickMode: "fixed_shown"
          })
        },
        children: ff("hudLayout:fixJoystick")
      })
    }
    var Mf = If(88),
      Wf = If(1460),
      qf = If(4531),
      gf = If(5132),
      pf = If(11421),
      Ff = If(11429),
      Hf = If(4073),
      ft = If(4089),
      tt = If(5463),
      It = If(452),
      bt = If(11438);
    const et = ff => ({
      [jf.h]: ff
    });

    function Lt(ff) {
      let {
        id: tf,
        slot: If,
        icon: bf,
        label: Lf,
        hidden: nf,
        className: Ef,
        face: df
      } = ff;
      const sf = (0, ef.useRef)(null);
      return (0, ef.useLayoutEffect)((() => {
        df && sf.current && (0, bt.l)(sf.current, df)
      }), [df]), (0, Tf.jsxs)("div", {
        className: af()("TouchKeyHit", `TouchSlot${If}`, Ef, {
          HudPreviewGhost: nf.has(tf)
        }),
        ...et(tf),
        children: [df && (0, Tf.jsx)("div", {
          ref: sf,
          className: af()("TouchKey", {
            Labelled: df.classList.contains("Labelled")
          })
        }), !df && (0, Tf.jsxs)("div", {
          className: af()("TouchKey", {
            Labelled: void 0 !== Lf
          }),
          children: [bf && (0, Tf.jsx)(Vf.b, {
            name: bf
          }), void 0 !== Lf && (0, Tf.jsx)("span", {
            className: "TouchKeyLabel",
            children: Lf
          })]
        })]
      })
    }

    function nt(ff) {
      let {
        item: tf,
        selected: If
      } = ff;
      const bf = (0, ef.useRef)(null);
      return (0, ef.useLayoutEffect)((() => {
        bf.current && (0, bt.l)(bf.current, tf)
      }), [tf]), (0, Tf.jsx)("div", {
        ref: bf,
        className: af()("InvenItem", {
          Selected: If
        })
      })
    }
    const Et = {
        emotes: "face-smile",
        perspective: "video",
        scoreboard: "list",
        tasks: "bars",
        cosmetics: "shirt",
        invite: "user-plus",
        settings: "gear"
      },
      dt = ff => void 0 === ff ? {} : {
        style: {
          "--parked": ff
        }
      };

    function ct(ff) {
      let {
        id: tf,
        hidden: If,
        parked: bf,
        unslotted: ef = !1
      } = ff;
      return (0, Tf.jsx)("div", {
        className: af()("TopRightIcon", ft.n[tf], {
          HudPreviewGhost: If.has(tf),
          [Hf.e]: void 0 !== bf,
          [Hf.f]: ef
        }),
        ...dt(bf),
        children: (0, Tf.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          ...et(tf),
          children: (0, Tf.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, Tf.jsx)(Vf.b, {
              name: Et[tf]
            })
          })
        })
      })
    }

    function st(ff) {
      let {
        portraitPhone: tf,
        icons: If,
        pinnedIcons: bf,
        hidden: Lf,
        moved: nf,
        trayState: Ef
      } = ff;
      const df = tf ? (0, Hf.E)(If) : [],
        sf = If.filter((ff => "settings" === ff)),
        Df = If.filter((ff => "settings" !== ff && !df.includes(ff))).reverse(),
        zf = df.length > 0 && "gone" === Ef,
        uf = [...sf, ...zf ? ["tray"] : [], ...Df].filter((ff => "tray" === ff || Lf.has(ff) && !nf.has(ff))),
        Xf = ff => {
          const tf = uf.indexOf(ff);
          return tf < 0 ? void 0 : tf
        },
        of = (ff, tf) => (0, Tf.jsx)(ct, {
          id: ff,
          hidden: Lf,
          parked: tf ? Xf(ff) : void 0,
          unslotted: tf && Lf.has(ff) && nf.has(ff)
        }, ff);
      return (0, Tf.jsxs)("div", {
        className: af()("TopRightIcons TouchInGame", {
          Column: tf
        }),
        children: [sf.map((ff => of(ff, !0))), df.length > 0 && (0, Tf.jsxs)("div", {
          className: af()("TopRightIcon TopRightTrayToggle Open", {
            [Hf.e]: zf
          }),
          ...dt(Xf("tray")),
          children: [(0, Tf.jsx)("div", {
            className: af()("UiItemIcon SmallTextBold", {
              HudPreviewGhost: "filled" !== Ef
            }),
            children: (0, Tf.jsx)("div", {
              className: "ScaleOnHover",
              children: (0, Tf.jsx)(Vf.b, {
                name: "ellipsis"
              })
            })
          }), (0, Tf.jsx)("div", {
            className: "TopRightTray",
            children: df.map((ff => of(ff, !1)))
          })]
        }), Df.map((ff => (0, Tf.jsxs)(ef.Fragment, {
          children: ["perspective" === ff && null !== bf.rightOfCamera && (0, Tf.jsx)(Dt, {
            icon: bf.rightOfCamera
          }), of(ff, !0)]
        }, ff))), null !== bf.leftEnd && (0, Tf.jsx)(Dt, {
          icon: bf.leftEnd
        })]
      })
    }

    function Dt(ff) {
      let {
        icon: tf
      } = ff;
      return (0, Tf.jsx)("div", {
        className: "TopRightIcon",
        children: (0, Tf.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          children: (0, Tf.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, Tf.jsx)(Vf.b, {
              name: tf
            })
          })
        })
      })
    }

    function zt() {
      return (0, Tf.jsx)("div", {
        className: "SocialBarContainer",
        children: (0, Tf.jsx)("div", {
          className: "SocialBarOuter",
          children: (0, Tf.jsx)("div", {
            className: "SocialBar",
            children: (0, Tf.jsx)("div", {
              className: "CondensedSocialBarInner",
              children: (0, Tf.jsx)("div", {
                className: "CondensedSectionsContainer",
                children: (0, Tf.jsxs)("div", {
                  className: "CondensedSections",
                  children: [(0, Tf.jsxs)("div", {
                    className: "CondensedSection CondensedSectionFriendRequests",
                    children: [(0, Tf.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, Tf.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, Tf.jsx)(Vf.b, {
                        name: "user-clock"
                      })
                    })]
                  }), (0, Tf.jsx)("div", {
                    className: "SocialBarDividerContainer",
                    children: (0, Tf.jsx)("div", {
                      className: "SocialBarDivider"
                    })
                  }), (0, Tf.jsxs)("div", {
                    className: "CondensedSection CondensedSectionOnlineFriends",
                    children: [(0, Tf.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, Tf.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, Tf.jsx)(Vf.b, {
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
    const ut = [{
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

    function Xt(ff) {
      let {
        ghost: tf
      } = ff;
      const {
        t: If
      } = (0, bf.B)();
      return (0, Tf.jsx)("div", {
        className: af()("EffectInfosWrapper", {
          HudPreviewGhost: tf
        }),
        ...et("effects"),
        children: ut.map((ff => {
          let {
            icon: tf,
            labelKey: bf,
            level: ef,
            leftMs: Lf
          } = ff;
          return (0, Tf.jsxs)("div", {
            className: "EffectInfo",
            children: [(0, Tf.jsx)("span", {
              className: "EffectInfoIcon HudPreviewEffectIcon",
              children: (0, Tf.jsx)(Vf.b, {
                name: tf
              })
            }), (0, Tf.jsxs)("div", {
              className: af()("EffectInfoRightSide", {
                Untimed: null === Lf
              }),
              children: [(0, Tf.jsxs)("div", {
                className: "EffectInfoNameWrapper",
                children: [(0, Tf.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: If(bf)
                }), ef > 1 && (0, Tf.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: (0, It.L)(ef)
                })]
              }), null !== Lf && (0, Tf.jsx)("div", {
                className: "EffectInfoDuration SmallTextLight",
                children: (0, It.fb)(Lf)
              })]
            })]
          }, bf)
        }))
      })
    }
    const ot = {
        J: "JumpKey",
        C: "CrouchKey"
      },
      Ct = {
        P: {
          icon: "crosshairs",
          labelKey: "touchKeys:scope"
        },
        X: {
          icon: "feather-pointed",
          labelKey: "touchKeys:fly"
        }
      },
      wt = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      Ut = {
        0: "swords",
        1: "hammer",
        2: "cube",
        3: "cubes",
        5: "cookie"
      };

    function Jt(ff) {
      let {
        presence: tf,
        portraitPhone: If,
        hidden: ef,
        actionButtons: Lf,
        joystickFixed: nf,
        keysAbove: Ef,
        auraBar: df,
        trayState: sf,
        moved: zf
      } = ff;
      const {
        t: uf
      } = (0, bf.B)(), {
        faces: Xf,
        items: of
      } = tf, Cf = ff => ({
        HudPreviewGhost: (0, jf.M)(ff).some((ff => ef.has(ff)))
      });
      return (0, Tf.jsxs)("div", {
        className: "InGameUi HudPreviewInGameUi",
        children: [(0, Tf.jsx)("div", {
          className: "InGameHeaderContainer Touchscreen",
          children: (0, Tf.jsxs)("div", {
            className: "InGameHeader",
            children: [(0, Tf.jsx)("div", {
              className: "InGameHeaderLogo",
              children: "bloxd.io"
            }), (0, Tf.jsx)("div", {
              className: "InGameHeaderSpacer"
            }), (0, Tf.jsx)("div", {
              className: "InGameHeaderGameName",
              children: uf("hudLayout:previewGameName")
            })]
          })
        }), (0, Tf.jsx)("div", {
          className: "TopLeftElements",
          children: (0, Tf.jsx)("div", {
            className: "InGameHeaderAndChat",
            children: (0, Tf.jsxs)("div", {
              className: "Chat",
              children: [(0, Tf.jsx)("div", {
                className: "ChatMessages HideScrollbar",
                children: [uf("hudLayout:previewChatLine"), uf("hudLayout:previewChatJoined", {
                  name: "Arthur"
                }), uf("hudLayout:previewChatJoined", {
                  name: "Alex"
                })].map((ff => (0, Tf.jsx)("div", {
                  className: "MessageWrapper",
                  children: (0, Tf.jsx)("div", {
                    className: "TextFromServer",
                    children: (0, Tf.jsx)("div", {
                      className: "IndividualText",
                      children: ff
                    })
                  })
                }, ff)))
              }), (0, Tf.jsxs)("div", {
                className: "ChatIcons",
                children: [(0, Tf.jsx)("button", {
                  type: "button",
                  tabIndex: -1,
                  className: af()("ChatIconWrapper SmallTextLight", Cf("chat")),
                  ...et("chat"),
                  children: (0, Tf.jsx)(Vf.b, {
                    name: "comment-dots",
                    className: "ChatIcon"
                  })
                }), (0, Tf.jsx)("div", {
                  className: "QuickChat",
                  children: (0, Tf.jsx)("button", {
                    type: "button",
                    tabIndex: -1,
                    className: af()("QuickChatIconWrapper SmallTextLight", Cf("quickChat")),
                    ...et("quickChat"),
                    children: (0, Tf.jsx)(Vf.b, {
                      name: "comment-smile",
                      className: "QuickChatIcon"
                    })
                  })
                })]
              })]
            })
          })
        }), (0, Tf.jsx)("div", {
          className: "RightElements RightElementsTouchscreen",
          children: (0, Tf.jsxs)("div", {
            className: "TopRightElements",
            children: [(0, Tf.jsx)("div", {
              className: "TopRightElementsLeft",
              children: (0, Tf.jsx)("div", {
                className: "TopRightIconsContainer",
                ...et("menu"),
                children: (0, Tf.jsx)(st, {
                  portraitPhone: If,
                  icons: tf.rowIcons,
                  pinnedIcons: tf.pinnedIcons,
                  hidden: ef,
                  trayState: sf,
                  moved: zf
                })
              })
            }), Df.featureFlags.useSocialFeatures && (0, Tf.jsx)("div", {
              className: "TopRightElementsRight",
              children: (0, Tf.jsx)(zt, {})
            })]
          })
        }), (0, Tf.jsx)("div", {
          className: "HudPreviewCrosshair"
        }), (0, Tf.jsx)("div", {
          className: "TouchInteractHit HudPreviewInteract",
          children: (0, Tf.jsxs)("div", {
            className: "TouchInteractKey",
            ...et("interact"),
            children: [(0, Tf.jsx)("div", {
              className: "TouchInteractIcon",
              children: (0, Tf.jsx)(Vf.b, {
                name: "hand-back-point-up"
              })
            }), (0, Tf.jsx)("div", {
              children: uf("hudLayout:previewInteract")
            })]
          })
        }), (0, Tf.jsx)("div", {
          className: "BottomCentre",
          children: (0, Tf.jsxs)("div", {
            className: "BottomElements",
            children: [(0, Tf.jsx)("div", {
              className: "BottomLeftElements Touch",
              children: (0, Tf.jsx)(Xt, {
                ghost: ef.has("effects")
              })
            }), (0, Tf.jsxs)("div", {
              className: "BottomMiddleElements",
              children: [(0, Tf.jsx)("div", {
                className: "BottomScreenStatBarList",
                ...et("hotbar"),
                children: (0, Tf.jsx)("div", {
                  className: "BottomScreenStatBarWrapper",
                  children: (0, Tf.jsxs)("div", {
                    className: "BottomScreenStatBarBackground",
                    children: [(0, Tf.jsx)("div", {
                      className: "BottomScreenStatBar HealthBar",
                      style: {
                        transform: "scaleX(0.8)",
                        transformOrigin: "left center"
                      }
                    }), (0, Tf.jsxs)("div", {
                      className: "BottomScreenStatBarText SmallTextBold",
                      children: [(0, Tf.jsx)(Vf.b, {
                        name: "heart"
                      }), " 80/100"]
                    })]
                  })
                })
              }), df && (0, Tf.jsxs)("div", {
                className: "AuraBarWrapper",
                children: [(0, Tf.jsxs)("div", {
                  className: "AuraBarLabel SmallTextBold",
                  children: [(0, Tf.jsx)("img", {
                    className: "AuraBarLabelImage",
                    src: (0, tt.f)("glint"),
                    alt: ""
                  }), (0, Tf.jsx)("div", {
                    className: "AuraBarLabelText",
                    children: "0"
                  })]
                }), (0, Tf.jsx)("div", {
                  className: "AuraBar",
                  children: (0, Tf.jsx)("div", {
                    className: "AuraBarBackground",
                    style: {
                      width: "40%"
                    }
                  })
                })]
              }), (0, Tf.jsx)("div", {
                className: "HotBarRow",
                children: (0, Tf.jsx)("div", {
                  className: af()("HotBarContainer Touch", {
                    KeysAbove: Ef
                  }),
                  children: (0, Tf.jsxs)("div", {
                    className: "HotBar",
                    ...et("hotbar"),
                    children: [(0, Tf.jsxs)("div", {
                      className: af()("TouchInventoryKeys", {
                        NoAuraBar: !df
                      }),
                      children: [(0, Tf.jsx)("div", {
                        className: af()("TouchInventoryKey ShopKey", Cf("shop"), {
                          Hidden: !tf.shop
                        }),
                        ...et("shop"),
                        children: (0, Tf.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, Tf.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, Tf.jsx)(Vf.b, {
                              name: "cart-shopping"
                            })
                          })
                        })
                      }), (0, Tf.jsx)("div", {
                        className: af()("TouchInventoryKey BagKey", Cf("bag"), {
                          Hidden: !tf.bag
                        }),
                        ...et("bag"),
                        children: (0, Tf.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, Tf.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, Tf.jsx)(Vf.b, {
                              name: "backpack"
                            })
                          })
                        })
                      })]
                    }), (0, Tf.jsxs)("div", {
                      className: "HotBarGameItemsContainer",
                      children: [null !== of && of.map(((ff, tf) => (0, Tf.jsx)(nt, {
                        item: ff,
                        selected: ff.classList.contains("Selected")
                      }, tf))), null === of && wt.map((ff => {
                        const tf = Ut[ff];
                        return (0, Tf.jsx)("div", {
                          className: af()("InvenItem", {
                            Selected: 0 === ff
                          }),
                          children: tf && (0, Tf.jsx)("div", {
                            className: "HudPreviewItem",
                            children: (0, Tf.jsx)(Vf.b, {
                              name: tf
                            })
                          })
                        }, ff)
                      }))]
                    })]
                  })
                })
              })]
            }), (0, Tf.jsx)("div", {
              className: "BottomRightElements",
              children: (0, Tf.jsxs)("div", {
                className: "TouchComponentsButtons",
                children: [null !== Xf && bt.g.map((ff => {
                  const tf = Xf[ff];
                  return !tf && "U" === ff && Lf && Xf.A ? (0, Tf.jsx)(Lt, {
                    id: "use",
                    slot: ff,
                    icon: "hand-back-point-up",
                    className: "HudPreviewContextSlot",
                    hidden: ef
                  }, ff) : tf && (0, Tf.jsx)(Lt, {
                    id: bt.d[ff],
                    slot: ff,
                    face: tf,
                    className: ot[ff],
                    hidden: ef
                  }, ff)
                })), (0, bt.q)(tf, Lf).map((ff => (0, Tf.jsx)(Lt, {
                  id: bt.d[ff],
                  slot: ff,
                  icon: Ct[ff].icon,
                  label: uf(Ct[ff].labelKey),
                  className: "HudPreviewContextSlot",
                  hidden: ef
                }, ff))), null === Xf && (0, Tf.jsxs)(Tf.Fragment, {
                  children: [(0, Tf.jsx)(Lt, {
                    id: "jump",
                    slot: "J",
                    icon: "arrow-up-from-line",
                    className: "JumpKey",
                    hidden: ef
                  }), (0, Tf.jsx)(Lt, {
                    id: "crouch",
                    slot: "C",
                    icon: "arrow-down-to-line",
                    className: "CrouchKey",
                    hidden: ef
                  }), Lf && (0, Tf.jsxs)(Tf.Fragment, {
                    children: [(0, Tf.jsx)(Lt, {
                      id: "attack",
                      slot: "A",
                      icon: "swords",
                      hidden: ef
                    }), (0, Tf.jsx)(Lt, {
                      id: "use",
                      slot: "U",
                      icon: "hand-back-point-up",
                      hidden: ef
                    })]
                  }), (0, bt.h)(Lf).map((ff => (0, Tf.jsx)(Lt, {
                    id: bt.d[ff],
                    slot: ff,
                    icon: Ct[ff].icon,
                    label: uf(Ct[ff].labelKey),
                    hidden: ef
                  }, ff))), (0, Tf.jsx)(Lt, {
                    id: "game",
                    slot: "G",
                    icon: "bolt",
                    hidden: ef
                  }), (0, Tf.jsx)(Lt, {
                    id: "zoom",
                    slot: "Z",
                    icon: "magnifying-glass-plus",
                    hidden: ef
                  }), (0, Tf.jsx)(Lt, {
                    id: "drop",
                    slot: "D",
                    icon: "hand-holding-box",
                    hidden: ef
                  })]
                })]
              })
            })]
          })
        }), (0, Tf.jsxs)("div", {
          className: "TouchMovementWrapper",
          children: [(0, Tf.jsx)("div", {
            className: "JoystickZone HudPreviewJoystickZone",
            children: (0, Tf.jsxs)("div", {
              className: af()("Joystick Resting HudPreviewJoystick", {
                Floating: !nf
              }),
              ...et("joystick"),
              children: [(0, Tf.jsx)("div", {
                className: "JoystickBase"
              }), (0, Tf.jsx)("div", {
                className: "JoystickKnob"
              })]
            })
          }), tf.sprint && (0, Tf.jsx)("div", {
            className: af()("TouchSprintHit", Cf("sprint"), {
              AtHome: !nf
            }),
            ...et("sprint"),
            children: (0, Tf.jsx)("div", {
              className: "TouchKey TouchSprintKey Lit",
              children: (0, Tf.jsx)(Vf.b, {
                name: "person-running"
              })
            })
          })]
        })]
      })
    }

    function rt() {
      const [ff, tf] = (0, ef.useState)({}), If = (0, ef.useCallback)((ff => {
        tf((tf => [...new Set([...Object.keys(tf), ...Object.keys(ff)])].every((If => tf[If] === ff[If])) ? tf : ff))
      }), []);
      return [ff, If]
    }
    const Tt = .05;

    function Ot(ff) {
      var tf;
      let {
        selected: If,
        layout: ef,
        actionButtons: Lf,
        keyNames: nf,
        overlaps: Ef,
        scaleCaps: sf,
        joystickFixed: Df,
        onScale: zf,
        onHidden: uf,
        onReset: Xf,
        locked: of,
        lockable: Cf,
        onLocked: wf,
        extra: Uf
      } = ff;
      const {
        t: Jf
      } = (0, bf.B)(), rf = If ? jf.k[If] : null, Of = null !== If && of.has(If), kf = If ? (0, lf.E)(ef.hudElements, If)[2] : 1, Kf = null !== (tf = If && sf[If]) && void 0 !== tf ? tf : lf.g, Bf = ff => {
        If && zf(If, Math.min(Kf, Math.round(100 * (kf + .1 * ff)) / 100))
      };
      return (0, Tf.jsxs)(Tf.Fragment, {
        children: [(0, Tf.jsxs)("div", {
          className: af()("HudQuickName SmallTextBold", {
            Overlap: Ef.length > 0
          }),
          children: [Ef.length > 0 && (0, Tf.jsx)(Vf.b, {
            name: "triangle-exclamation"
          }), rf ? (0, jf.B)(rf.id, Lf, Jf, nf) : Jf("hudLayout:fullScreenHint"), Ef.length > 0 && (0, Tf.jsx)("span", {
            className: "HudQuickOverlap",
            children: Jf("hudLayout:overlapsShort", {
              names: (0, jf.x)(Ef, Lf, Jf, nf)
            })
          })]
        }), rf && (0, Tf.jsxs)("div", {
          className: "HudQuickSize",
          children: [(0, Tf.jsx)(df.db, {
            disabled: Of || kf <= lf.h,
            ariaLabel: Jf("hudLayout:smaller"),
            onClick: () => {
              Bf(-1)
            },
            children: (0, Tf.jsx)(Vf.b, {
              name: "minus"
            })
          }), (0, Tf.jsx)("span", {
            className: "HudQuickSizeValue",
            children: `${Math.round(100*kf)}%`
          }), (0, Tf.jsx)(df.db, {
            disabled: Of || kf >= Kf,
            ariaLabel: Jf("hudLayout:larger"),
            onClick: () => {
              Bf(1)
            },
            children: (0, Tf.jsx)(Vf.b, {
              name: "plus"
            })
          })]
        }), (rf || Uf) && (0, Tf.jsxs)("div", {
          className: "HudQuickActions",
          children: [rf && (0, Tf.jsxs)(Tf.Fragment, {
            children: [(0, Tf.jsx)(mf, {
              id: rf.id,
              actionButtons: Lf,
              keyNames: nf,
              locked: Of,
              lockable: Cf(rf.id),
              onLocked: wf
            }), (0, Tf.jsx)(Pf, {
              id: rf.id,
              elements: ef.hudElements,
              actionButtons: Lf,
              keyNames: nf,
              onHidden: uf
            }), (0, Tf.jsx)(yf, {
              id: rf.id,
              elements: ef.hudElements,
              actionButtons: Lf,
              keyNames: nf,
              locked: Of,
              onReset: Xf
            }), Zf(rf.id, Df) && (0, Tf.jsx)(xf, {})]
          }), Uf]
        })]
      })
    }
    var kt = If(1297),
      Kt = If(6213);
    const lt = "HudPreviewDoc",
      Bt = {
        hotbar: "TouchHotbar",
        keysAbove: "TouchHotbarKeysAbove",
        hasShop: "TouchHotbarHasShop",
        hasBag: "TouchHotbarHasBag"
      },
      Qt = new Set([lt, ...Object.values(Bt)]),
      Yt = new Set(lf.y.map(ft.G)),
      At = new Set(ft.j),
      St = 'style, link[rel="stylesheet"]';

    function Vt(ff, tf, If, bf) {
      const ef = new Map,
        Lf = new Set,
        nf = new URL(ff.baseURI).origin,
        Ef = tf => {
          var If;
          if ("LINK" !== tf.nodeName) return !0;
          const bf = null === (If = tf.getAttribute("href")) || void 0 === If ? void 0 : If.trim();
          if (!bf) return !1;
          try {
            return new URL(bf, ff.baseURI).origin === nf
          } catch {
            return !1
          }
        };
      let af = null;
      const df = () => {
          af !== (0 === Lf.size) && (af = 0 === Lf.size, null === bf || void 0 === bf || bf(af))
        },
        sf = ff => {
          const tf = ff.cloneNode(!0);
          if ("LINK" === tf.tagName) {
            Lf.add(tf);
            const ff = () => {
              Lf.delete(tf), df()
            };
            tf.addEventListener("load", ff), tf.addEventListener("error", ff), If && tf.addEventListener("load", If)
          }
          return tf
        },
        Df = () => {
          const bf = function(ff) {
              const tf = [...ff.body.children].filter((ff => ff.matches(St)));
              return [...ff.head.querySelectorAll(St), ...tf]
            }(ff).filter(Ef),
            nf = new Set(bf);
          for (const [ff, tf] of ef) nf.has(ff) || (tf.remove(), ef.delete(ff), Lf.delete(tf));
          let af = null;
          for (let ff = bf.length - 1; ff >= 0; ff--) {
            const Lf = bf[ff];
            let nf = ef.get(Lf);
            nf ? "STYLE" === Lf.tagName && nf.textContent !== Lf.textContent && (nf.textContent = Lf.textContent, null === If || void 0 === If || If()) : (nf = sf(Lf), ef.set(Lf, nf), tf.head.insertBefore(nf, af)), af = nf
          }
          df()
        };
      Df();
      const zf = new MutationObserver(Df);
      return zf.observe(ff.head, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), zf.observe(ff.body, {
        childList: !0
      }), () => {
        zf.disconnect()
      }
    }

    function jt(ff, tf, If) {
      let {
        keysAbove: bf
      } = If;
      const ef = [...ff.documentElement.classList].filter((ff => !Qt.has(ff) && !At.has(ff))),
        Lf = [...tf.documentElement.classList].filter((ff => At.has(ff))),
        nf = [lt, Bt.hotbar, Bt.hasShop, Bt.hasBag];
      bf && nf.push(Bt.keysAbove), tf.documentElement.className = [...ef, ...nf, ...Lf].join(" ")
    }
    const Rt = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"];

    function Pt(ff, tf, If, bf, ef) {
      const Lf = (0, lf.B)(If, bf, "joystick"),
        nf = (0, ft.K)((0, ft.$)(If, bf, ef), bf),
        Ef = nf.classes.filter((ff => !Yt.has(ff))),
        af = tf.documentElement,
        df = If.hudLayouts[bf].hudSafe,
        sf = (0, ft.R)(df, window.innerWidth, window.innerHeight, yt(), df ? (0, ft.cb)(tf) : 0);
      (0, ft.gb)({
        ...nf,
        classes: Ef
      }, {
        vars: af,
        safe: af,
        classes: af
      }), af.style.setProperty("--preview-joystick-shift-left", `${sf[3]}px`), af.style.setProperty("--preview-joystick-shift-bottom", `${sf[2]}px`), af.style.setProperty("--preview-joystick-scale", String(Lf[2])), (0, Kt.h)(af, tf, If, bf);
      for (const Df of Rt) af.style.setProperty(Df, ff.documentElement.style.getPropertyValue(Df) || "0px")
    }

    function yt() {
      return (0, ft.Y)(sf.c.get("notchSize"), window.innerWidth, window.innerHeight)
    }

    function mt(ff) {
      return (0, ft.y)(yt(), (0, ft.cb)(ff))
    }

    function ht(ff, tf, If) {
      const bf = ff.documentElement.style,
        ef = (0, ft.V)(tf),
        Lf = bf.getPropertyValue(ef);
      try {
        return If((ff => {
          bf.setProperty(ef, String(ff))
        }))
      } finally {
        "" === Lf ? bf.removeProperty(ef) : bf.setProperty(ef, Lf)
      }
    }

    function vt(ff, tf) {
      const [If, bf] = ht(ff, "hotbar", (tf => {
        const If = If => {
          var bf, ef;
          return tf((0, ft.D)(If, (0, ft.eb)())), null !== (bf = null === (ef = ff.querySelector(".HotBarGameItemsContainer")) || void 0 === ef ? void 0 : ef.getBoundingClientRect().width) && void 0 !== bf ? bf : 0
        };
        return [If(1), If(lf.g)]
      }));
      return If <= 0 ? lf.g : Math.min(lf.g, Math.max(1, Math.floor(bf / If / tf + 1e-6) * tf))
    }
    const Nt = 3,
      Gt = .5,
      Zt = ff => ff.right - ff.left;
    const xt = (ff, tf) => Math.abs((0, pf.e)(ff).x - (0, pf.e)(tf).x) + Math.abs((0, pf.e)(ff).y - (0, pf.e)(tf).y) + Math.abs(Zt(ff) - Zt(tf));

    function it(ff, tf, If, bf, ef) {
      let {
        canKeep: Lf = () => !0,
        passes: nf = Nt,
        before: Ef
      } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
      const af = tf.hudLayouts[If].hudLocked.filter(Lf);
      if (0 === af.length) return tf;
      const df = [...jf.d].filter((bf => !af.includes(bf) && (0, lf.B)(ff, If, bf).join() === (0, lf.B)(tf, If, bf).join())),
        sf = ff => {
          const tf = (0, pf.G)(df.flatMap((tf => ff[tf] ? [ff[tf]] : [])));
          return {
            ...ff,
            cluster: null !== tf && void 0 !== tf ? tf : void 0
          }
        };
      let Df = null;
      const zf = ff => {
          Df = ff;
          const tf = ef(ff);
          return tf && {
            ...tf,
            boxes: sf(tf.boxes)
          }
        },
        uf = Ef ? {
          ...Ef,
          boxes: sf(Ef.boxes)
        } : zf(ff),
        Xf = uf && zf(tf);
      if (!uf || !Xf) return tf;
      const of = uf.boxes;
      let Cf = Xf.boxes;
      const wf = uf.keysAbove !== Xf.keysAbove,
        Uf = wf || Boolean(uf.shopAlone) !== Boolean(Xf.shopAlone),
        Jf = new Set(af.filter((ff => !(0, jf.F)(ff) || !("bag" === ff ? wf : Uf))));
      let rf = tf;
      for (let kf = 0; kf < nf && Jf.size > 0; kf++) {
        var Tf, Of;
        const ff = new Map;
        for (const tf of Jf) {
          const ef = of [tf],
            Lf = Cf[tf],
            nf = ef && Lf ? Mt((0, lf.B)(rf, If, tf), ef, Lf, bf) : null;
          nf ? ff.set(tf, nf) : Jf.delete(tf)
        }
        if (0 === ff.size) break;
        let ef = rf;
        for (const [tf, bf] of ff) ef = (0, lf.fb)(ef, If, tf, bf);
        const Lf = null === (Tf = zf(ef)) || void 0 === Tf ? void 0 : Tf.boxes;
        if (!Lf) return tf;
        let nf = rf;
        for (const [tf, bf] of ff) {
          const ff = Lf[tf];
          ff && xt(of [tf], ff) < xt(of [tf], Cf[tf]) - Gt ? nf = (0, lf.fb)(nf, If, tf, bf) : Jf.delete(tf)
        }
        if (nf === rf) break;
        const Ef = [...ff.keys()].every((ff => Jf.has(ff)));
        rf = Ef ? ef : nf;
        const af = Ef ? Lf : null === (Of = zf(rf)) || void 0 === Of ? void 0 : Of.boxes;
        if (!af) return tf;
        Cf = af
      }
      return Df !== rf && ef(rf), rf
    }

    function Mt(ff, tf, If, bf) {
      let [ef, Lf, nf] = ff;
      const Ef = {};
      Zt(If) > 0 && Math.abs(Zt(tf) - Zt(If)) > Gt && (Ef.scale = Math.max(lf.h, Math.min(lf.g, nf * Zt(tf) / Zt(If))));
      const af = (0, pf.e)(tf).x - (0, pf.e)(If).x,
        df = (0, pf.e)(tf).y - (0, pf.e)(If).y;
      return (Math.abs(af) > Gt || Math.abs(df) > Gt) && (Ef.dx = ef + af / bf.width, Ef.dy = Lf + df / bf.height), void 0 === Ef.scale && void 0 === Ef.dx ? null : Ef
    }
    let Wt = 0;

    function qt() {
      return Wt > 0
    }
    const gt = ff => 0 === ff.dx && 0 === ff.dy,
      pt = .001,
      Ft = ff => Math.abs(ff.dx) >= 5e-4 || Math.abs(ff.dy) >= 5e-4 ? ff : {
        dx: ff.dx,
        dy: ff.dy < 0 ? -.001 : pt
      };

    function Ht(ff) {
      let {
        preview: tf,
        stageRef: If,
        ringRef: bf,
        centreLineRef: Lf,
        snapCentre: nf,
        ready: Ef,
        measure: af,
        k: df,
        viewport: sf,
        boxes: Df,
        pieces: zf,
        selected: uf,
        insets: Xf,
        layout: of,
        canMove: Cf,
        onSelect: wf,
        onMove: Uf
      } = ff;
      const Jf = (0, ef.useRef)(null),
        rf = (0, ef.useCallback)((() => null !== Jf.current), []),
        Tf = (ff, tf) => {
          if (!tf) return null;
          const If = (0, pf.e)(ff.origin),
            bf = (0, pf.e)(tf),
            ef = (ff.to.dx - ff.from.dx) * sf.width,
            Lf = (ff.to.dy - ff.from.dy) * sf.height,
            nf = tf.right - tf.left,
            Ef = tf.bottom - tf.top;
          return {
            skew: {
              x: bf.x - If.x - ef,
              y: bf.y - If.y - Lf
            },
            box: {
              left: If.x - nf / 2,
              top: If.y - Ef / 2,
              right: If.x + nf / 2,
              bottom: If.y + Ef / 2
            }
          }
        },
        Of = (ff, If) => {
          var ef;
          const nf = Jf.current;
          if (!nf || nf.pointerId !== ff.pointerId) return;
          Jf.current = null, null === (ef = Lf.current) || void 0 === ef || ef.classList.remove("Shown", "Snapped");
          const Ef = bf.current;
          if (Ef && null !== nf.ringStyle && Ef.setAttribute("style", nf.ringStyle), If && nf.moved) {
            const ff = gt(nf.to) ? null : af(nf.id),
              tf = ff ? (0, pf.E)(ff, (0, pf.B)(sf.width, sf.height, Xf)) : {
                x: 0,
                y: 0
              },
              If = {
                dx: nf.to.dx + tf.x / sf.width,
                dy: nf.to.dy + tf.y / sf.height
              },
              bf = gt(nf.to) ? If : Ft(If);
            Uf(nf.id, bf.dx, bf.dy)
          } else tf(nf.id, null), If && nf.tapPick && wf(nf.tapPick)
        };
      return {
        busy: rf,
        handlers: {
          onPointerDown: ff => {
            var tf;
            if (!Ef || Jf.current || !ff.target.closest(".HudPreviewHandle")) return;
            const bf = If.current.getBoundingClientRect(),
              ef = {
                x: (ff.clientX - bf.left) / df,
                y: (ff.clientY - bf.top) / df
              },
              Lf = (0, pf.v)(ef, zf, 40 / df),
              nf = null !== uf ? jf.u.get(uf) : void 0,
              af = void 0 !== nf && null !== (0, pf.v)(ef, zf.filter((ff => {
                let {
                  id: tf
                } = ff;
                return nf.has(tf)
              })), 40 / df),
              sf = "menu" === uf && void 0 !== Df.menu && (0, pf.f)(Df.menu, ef) && ("menu" === Lf || null !== Lf && (0, Hf.y)(Lf, of.hudElements[Lf])),
              Xf = af ? uf : sf ? "menu" : null,
              Uf = null !== Xf,
              rf = null !== Xf && void 0 !== Xf ? Xf : Lf;
            if (!rf) return;
            if (function(ff) {
                Wt++;
                const tf = If => {
                  If.pointerId === ff && (Wt = Math.max(0, Wt - 1), window.removeEventListener("pointerup", tf, !0), window.removeEventListener("pointercancel", tf, !0))
                };
                window.addEventListener("pointerup", tf, !0), window.addEventListener("pointercancel", tf, !0)
              }(ff.pointerId), !Cf(rf)) return void wf(Uf && Lf ? Lf : rf);
            wf(rf);
            const [Tf, Of] = null !== (tf = of.hudElements[rf]) && void 0 !== tf ? tf : [0, 0], kf = {
              dx: Tf,
              dy: Of
            }, Kf = {
              skew: {
                x: 0,
                y: 0
              },
              box: Df[rf]
            };
            Jf.current = {
              id: rf,
              pointerId: ff.pointerId,
              startX: ff.clientX,
              startY: ff.clientY,
              origin: Df[rf],
              from: kf,
              to: kf,
              moved: !1,
              home: gt(kf) ? {
                centre: (0, pf.e)(Df[rf]),
                anchor: Kf
              } : null,
              away: gt(kf) ? null : Kf,
              anchor: Kf,
              ringStyle: null,
              tapPick: Uf ? Lf : null
            }, ff.currentTarget.setPointerCapture(ff.pointerId)
          },
          onPointerMove: ff => {
            const If = Jf.current;
            if (!If || If.pointerId !== ff.pointerId) return;
            const ef = ff.clientX - If.startX,
              Ef = ff.clientY - If.startY;
            if (!If.moved && Math.hypot(ef, Ef) < 5) return;
            const Df = !If.moved;
            var zf, uf;
            (If.moved = !0, Df) && (If.ringStyle = null !== (zf = null === (uf = bf.current) || void 0 === uf ? void 0 : uf.getAttribute("style")) && void 0 !== zf ? zf : null);
            const of = (0, pf.B)(sf.width, sf.height, Xf);
            if (!If.home) {
              var Cf;
              If.to = {
                dx: 0,
                dy: 0
              }, tf(If.id, If.to);
              const ff = af(If.id),
                bf = null !== (Cf = Tf(If, ff)) && void 0 !== Cf ? Cf : {
                  skew: {
                    x: 0,
                    y: 0
                  },
                  box: If.origin
                },
                ef = (0, pf.e)(If.origin);
              If.home = {
                centre: ff ? (0, pf.e)(ff) : {
                  x: ef.x - If.from.dx * sf.width,
                  y: ef.y - If.from.dy * sf.height
                },
                anchor: bf
              }
            }
            const wf = If.home;
            let Uf = !1;
            const rf = ff => {
                Uf = !1;
                let bf = (0, pf.m)(ff.box, ef / df, Ef / df, of);
                const Lf = sf.width / 2;
                if (nf && Math.abs((0, pf.e)(If.origin).x + bf.x - Lf) <= 8 / df) {
                  const tf = Lf - (0, pf.e)(If.origin).x,
                    ef = (0, pf.m)(ff.box, tf, bf.y, of);
                  Uf = Math.abs(ef.x - tf) < .01, Uf && (bf = ef)
                }
                const af = (0, pf.s)(If.from, bf.x - ff.skew.x, bf.y - ff.skew.y, sf.width, sf.height);
                If.to = Ft(af), If.anchor = ff, tf(If.id, If.to)
              },
              Of = (0, pf.m)(wf.anchor.box, ef / df, Ef / df, of),
              kf = Lf.current,
              Kf = (0, pf.e)(If.origin),
              Bf = ((0, lf.O)(If.id) ? 20 : 6) / df;
            if (Math.abs(Kf.x + Of.x - wf.centre.x) <= Bf && Math.abs(Kf.y + Of.y - wf.centre.y) <= Bf) If.to = {
              dx: 0,
              dy: 0
            }, If.anchor = wf.anchor, Uf = nf && Math.abs(wf.centre.x - sf.width / 2) < 1, tf(If.id, If.to);
            else if (If.away) rf(If.away);
            else {
              var Qf;
              rf(wf.anchor), If.away = null !== (Qf = Tf(If, af(If.id))) && void 0 !== Qf ? Qf : wf.anchor, rf(If.away)
            }
            null === kf || void 0 === kf || kf.classList.add("Shown"), null === kf || void 0 === kf || kf.classList.toggle("Snapped", Uf), (ff => {
              const tf = bf.current;
              if (tf) {
                const {
                  skew: If,
                  box: bf
                } = ff.anchor;
                tf.style.left = bf.left * df + "px", tf.style.top = bf.top * df + "px", tf.style.width = (bf.right - bf.left) * df + "px", tf.style.height = (bf.bottom - bf.top) * df + "px", tf.style.translate = `${((ff.to.dx-ff.from.dx)*sf.width+If.x)*df}px ${((ff.to.dy-ff.from.dy)*sf.height+If.y)*df}px`
              }
            })(If)
          },
          onPointerUp: ff => {
            Of(ff, !0)
          },
          onPointerCancel: ff => {
            Of(ff, !1)
          }
        }
      }
    }
    var fI = If(11443),
      tI = If(11461),
      II = If(11468);
    const bI = "<!DOCTYPE html><html><head></head><body></body></html>";

    function eI(ff, tf) {
      return Object.keys(ff).filter((ff => ff !== tf)).map((tf => ff[tf]))
    }

    function LI(ff) {
      return ff.map((ff => {
        let {
          id: tf,
          box: If
        } = ff;
        return `${tf}:${If.left},${If.top},${If.right},${If.bottom}`
      })).join(";")
    }

    function nI(ff) {
      const tf = [],
        If = tf => (0, lf.O)(tf) && !ff.documentElement.classList.contains((0, ft.N)(tf));
      for (const Ef of ff.querySelectorAll(`[${jf.h}]`)) {
        if (Ef.matches(".TouchInventoryKey.Hidden")) continue;
        const ff = If(Ef.getAttribute(jf.h)) ? Ef.querySelector(".ScaleOnHover") : null,
          bf = (null !== ff && void 0 !== ff ? ff : Ef).getBoundingClientRect();
        (bf.width > 0 || bf.height > 0) && tf.push({
          id: Ef.getAttribute(jf.h),
          box: (0, pf.g)(bf)
        })
      }
      const bf = ff => (0, pf.G)(tf.filter((tf => {
          let {
            id: If
          } = tf;
          return ff(If)
        })).map((ff => {
          let {
            box: tf
          } = ff;
          return tf
        }))),
        ef = {};
      for (const Ef of new Set(tf.map((ff => ff.id)))) ef[Ef] = bf((ff => ff === Ef));
      for (const [Ef, af] of jf.u) {
        const ff = bf((ff => af.has(ff)));
        ff && (ef[Ef] = ff)
      }
      const Lf = ff.querySelector(".TouchInventoryKeys"),
        nf = Lf ? (0, pf.g)(Lf.getBoundingClientRect()) : null;
      return {
        boxes: ef,
        pieces: tf,
        pairHome: nf
      }
    }

    function EI(ff, tf, If) {
      const bf = tf.right - tf.left,
        ef = tf.bottom - tf.top;
      return ht(ff, "cluster", (tf => {
        const Lf = If => {
            tf(If);
            const bf = [...ff.querySelectorAll(`[${jf.h}]:not(.HudPreviewGhost)`)].filter((ff => jf.d.has(ff.getAttribute(jf.h)))).map((ff => (0, pf.g)(ff.getBoundingClientRect()))),
              ef = (0, pf.G)(bf);
            return ef ? {
              w: ef.right - ef.left,
              h: ef.bottom - ef.top
            } : null
          },
          nf = ff => !ff || ff.w <= bf && ff.h <= ef,
          Ef = Lf(1),
          af = Lf(lf.g);
        if (!Ef || nf(af)) return lf.g;
        const df = (ff, tf, If) => tf > ff ? 1 + (If - ff) * (lf.g - 1) / (tf - ff) : lf.g;
        let sf = Math.floor(Math.min(lf.g, df(Ef.w, af.w, bf), df(Ef.h, af.h, ef)) / If + 1e-6) * If;
        for (; sf > 1 && !nf(Lf(sf));) sf = Math.round(100 * (sf - If)) / 100;
        return Math.max(1, sf)
      }))
    }

    function aI(ff) {
      jt(document, ff, {
        keysAbove: !1
      });
      const tf = parseFloat(getComputedStyle(ff.documentElement).getPropertyValue("--touch-hotbar-ends-spare")),
        If = Number.isFinite(tf) && tf < 0;
      return jt(document, ff, {
        keysAbove: If
      }), (0, tI.b)(ff, {
        inGame: !1
      }), If
    }

    function dI(ff) {
      const tf = ff.querySelector(".TouchInventoryKey.ShopKey");
      return null !== tf && "1" === getComputedStyle(tf).getPropertyValue("--touch-shop-above").trim()
    }

    function cI(ff, tf) {
      let {
        layout: If,
        orientation: bf,
        viewport: Lf,
        replicaKey: nf,
        joystickFixed: Ef,
        busy: af
      } = tf;
      const [df, sf] = (0, ef.useState)(null), [Df, zf] = (0, ef.useState)({
        boxes: {},
        pieces: []
      }), [uf, Xf] = (0, ef.useState)({
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }), [of, Cf] = (0, ef.useState)(!1), [wf, Uf] = (0, ef.useState)(!1), [Jf, rf] = (0, ef.useState)(!1), Tf = (0, ef.useCallback)((ff => {
        Uf(ff), ff && rf(!0)
      }), []), Of = If.hudLayouts[bf].hudSafe;
      (0, ef.useLayoutEffect)((() => function(ff, tf) {
        const If = ff.contentDocument;
        try {
          If.open(), If.write(bI), If.close()
        } catch {
          const If = () => {
            const bf = ff.contentDocument;
            "about:srcdoc" === (null === bf || void 0 === bf ? void 0 : bf.URL) && "complete" === bf.readyState && (ff.removeEventListener("load", If), tf(bf))
          };
          return ff.addEventListener("load", If), ff.srcdoc = bI, () => {
            ff.removeEventListener("load", If)
          }
        }
        return tf(If), () => {}
      }(ff.current, sf)), [ff]);
      const kf = (0, ef.useCallback)((() => {
          df && ((0, Hf.z)(df), zf(nI(df)), Xf(function(ff, tf) {
            const If = mt(ff),
              [bf, ef, Lf, nf] = tf ? (0, ft.B)(tf, window.innerWidth, window.innerHeight, If) : If;
            return {
              top: bf,
              right: ef,
              bottom: Lf,
              left: nf
            }
          }(df, Of)))
        }), [df, Of]),
        Kf = (0, ef.useCallback)((() => {
          df && Cf(aI(df))
        }), [df]),
        lf = (0, ef.useRef)((() => {}));
      return lf.current = () => {
        Kf(), af() || kf()
      }, (0, ef.useLayoutEffect)((() => {
        if (df) return Vt(document, df, (() => {
          lf.current()
        }), Tf)
      }), [df, Tf]), (0, ef.useLayoutEffect)(Kf, [Kf, Lf]), (0, ef.useLayoutEffect)((() => {
        df && (jt(document, df, {
          keysAbove: of
        }), Pt(document, df, If, bf, Ef), Kf(), kf())
      }), [df, If, bf, of, nf, Ef, Lf, kf, Kf]), (0, ef.useEffect)((() => {
        var ff;
        if (!df) return;
        const tf = new ResizeObserver((() => {
          af() || kf()
        }));
        for (const If of df.querySelectorAll(`[${jf.h}]`)) tf.observe(If);
        return null === (ff = df.fonts) || void 0 === ff || ff.ready.then(kf), () => {
          tf.disconnect()
        }
      }), [df, kf, af, nf]), {
        doc: df,
        boxes: Df.boxes,
        pieces: Df.pieces,
        insets: uf,
        keysAbove: of,
        ready: wf,
        settled: Jf
      }
    }
    const sI = ["Above", "Below", "Left", "Right"];

    function DI(ff, tf, If, bf, ef) {
      const Lf = If[ff],
        nf = (Lf.left + Lf.right) / 2,
        Ef = (Lf.top + Lf.bottom) / 2,
        af = (7.5 * tf.length + 14) / bf,
        df = 18 / bf,
        sf = {
          Above: {
            left: nf - af / 2,
            top: Lf.top - df,
            right: nf + af / 2,
            bottom: Lf.top
          },
          Below: {
            left: nf - af / 2,
            top: Lf.bottom,
            right: nf + af / 2,
            bottom: Lf.bottom + df
          },
          Left: {
            left: Lf.left - af,
            top: Ef - df / 2,
            right: Lf.left,
            bottom: Ef + df / 2
          },
          Right: {
            left: Lf.right,
            top: Ef - df / 2,
            right: Lf.right + af,
            bottom: Ef + df / 2
          }
        },
        Df = eI(If, ff),
        zf = {
          left: 0,
          top: 0,
          right: ef.width,
          bottom: ef.height
        };
      return sI[(0, pf.q)(sI.map((ff => sf[ff])), Df, {
        bounds: zf
      })]
    }

    function zI() {
      const [ff, tf] = (0, qf.b)();
      return (0, ef.useMemo)((() => ({
        width: ff,
        height: tf
      })), [ff, tf])
    }

    function uI(ff) {
      var tf;
      const {
        layout: If,
        orientation: Lf,
        selected: nf,
        onSelect: Ef,
        onMove: df,
        canMove: sf,
        actionButtons: Df,
        joystickFixed: zf,
        presence: uf,
        keyNames: of,
        maxHeight: Cf,
        fill: wf = !1,
        apiRef: Uf
      } = ff, {
        t: Jf
      } = (0, bf.B)(), rf = zI(), Of = (null !== (tf = (0, Xf.f)("maxAuraLevel")) && void 0 !== tf ? tf : 0) > 0, kf = If.hudLayouts[Lf], Kf = (0, ef.useRef)(null), Bf = (0, ef.useRef)(null), Qf = (0, ef.useRef)(null), Yf = (0, ef.useRef)(null), Af = (0, ef.useRef)(null), Sf = (0, ef.useRef)(null), Rf = (0, gf.b)(Kf).width, Pf = wf ? 1 : Rf > 0 ? (0, pf.z)(Rf, rf.width, rf.height, Cf) : 0, yf = (0, ef.useRef)((() => !1)), mf = (0, ef.useCallback)((() => yf.current()), []), hf = `${Df}:${zf}:${Of}`, {
        doc: vf,
        boxes: Nf,
        pieces: Gf,
        insets: Zf,
        keysAbove: xf,
        ready: Wf,
        settled: qf
      } = cI(Qf, {
        layout: If,
        orientation: Lf,
        viewport: rf,
        replicaKey: hf,
        joystickFixed: zf,
        busy: mf
      }), tt = (0, ef.useCallback)((function(ff) {
        vf && function(ff, tf, If, bf, ef) {
          Pt(document, ff, tf, If, bf), "shop" === ef ? aI(ff) : ("bag" !== ef && "inventory" !== ef && "hotbar" !== ef || (0, fI.h)(ff), (0, II.d)(ff))
        }(vf, ff, Lf, zf, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
      }), [vf, Lf, zf]), It = (0, ef.useCallback)((ff => {
        if (!vf || !qf) return null;
        tt(ff);
        const tf = aI(vf),
          If = function(ff, tf) {
            let {
              boxes: If,
              pieces: bf,
              pairHome: ef
            } = ff;
            const Lf = bf.find((ff => jf.q.has(ff.id)));
            if (!Lf || !ef) return If;
            const nf = (0, pf.e)(ef),
              Ef = tf(Lf.id),
              af = Zt(Lf.box) / Ef / 2,
              df = (Lf.box.bottom - Lf.box.top) / Ef / 2;
            return {
              ...If,
              inventory: {
                left: nf.x - af,
                top: nf.y - df,
                right: nf.x + af,
                bottom: nf.y + df
              }
            }
          }(nI(vf), (tf => (0, lf.B)(ff, Lf, tf)[2]));
        return {
          boxes: If,
          keysAbove: tf,
          shopAlone: dI(vf)
        }
      }), [vf, qf, tt, Lf]), bt = (0, ef.useRef)(null), et = (0, ef.useRef)(null), Lt = (0, ef.useRef)(If);
      Lt.current = If;
      const nt = (0, ef.useCallback)((() => {
        null !== bt.current && (cancelAnimationFrame(bt.current), bt.current = null)
      }), []);
      (0, ef.useEffect)((() => nt), [If, nt]);
      const Et = (0, ef.useRef)(-1 / 0),
        {
          lockable: dt
        } = ff,
        ct = (0, ef.useCallback)((function(ff) {
          let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (tt(ff, tf), Et.current = performance.now(), !qf || 0 === If.hudLayouts[Lf].hudLocked.length) return;
          const bf = If;
          nt(), bt.current = requestAnimationFrame((() => {
            var If;
            if (bt.current = null, Lt.current !== bf) return;
            const ef = (null === (If = et.current) || void 0 === If ? void 0 : If.from) === bf ? et.current.measured : It(bf);
            ef && (et.current = {
              from: bf,
              measured: ef
            }), tt(ef ? it(bf, ff, Lf, rf, It, {
              canKeep: dt,
              passes: 1,
              before: ef
            }) : ff, tf)
          }))
        }), [tt, qf, If, Lf, rf, It, dt, nt]),
        st = Ht({
          preview: (ff, tf) => {
            tf ? ct((0, lf.fb)(If, Lf, ff, tf), ff) : (nt(), tt(If, ff))
          },
          stageRef: Bf,
          ringRef: Yf,
          centreLineRef: Af,
          snapCentre: If.hudSnapCentre,
          ready: qf,
          measure: ff => {
            const tf = vf && Wf ? nI(vf).boxes[ff] : void 0;
            return tf && (0, pf.j)(tf, rf.width, rf.height) ? tf : null
          },
          k: Pf,
          viewport: rf,
          boxes: Nf,
          pieces: Gf,
          selected: nf,
          insets: Zf,
          layout: kf,
          canMove: sf,
          onSelect: Ef,
          onMove: (ff, tf, If) => {
            nt(), df(ff, tf, If)
          }
        });
      (0, ef.useLayoutEffect)((() => {
        yf.current = st.busy
      }), [st.busy]);
      const Dt = (0, ef.useRef)([]),
        zt = (0, ef.useRef)(kf.hudElements);
      (0, ef.useEffect)((() => {
        for (const ef of Object.keys(kf.hudElements)) {
          var ff, tf, If, bf;
          (null !== (ff = null === (tf = kf.hudElements[ef]) || void 0 === tf ? void 0 : tf[2]) && void 0 !== ff ? ff : 1) > (null !== (If = null === (bf = zt.current[ef]) || void 0 === bf ? void 0 : bf[2]) && void 0 !== If ? If : 1) && sf(ef) && !(0, Hf.y)(ef, kf.hudElements[ef]) && Dt.current.push(...(0, jf.K)(ef, xf, sf))
        }
        zt.current = kf.hudElements
      }), [kf.hudElements, sf, xf]), (0, ef.useEffect)((() => {
        if (!Wf) return;
        const ff = (0, pf.B)(rf.width, rf.height, Zf);
        for (const If of (0, jf.G)(Dt.current.splice(0), Nf, ff, sf)) {
          const bf = Nf[If];
          if (!bf || st.busy() || !(0, pf.j)(bf, rf.width, rf.height)) continue;
          const ef = (0, pf.E)(bf, ff);
          if (0 !== ef.x || 0 !== ef.y) {
            var tf;
            const [ff, bf] = null !== (tf = kf.hudElements[If]) && void 0 !== tf ? tf : [0, 0];
            df(If, ff + ef.x / rf.width, bf + ef.y / rf.height)
          }
        }
      }), [Nf, Wf]), (0, ef.useImperativeHandle)(Uf, (() => ({
        setScale: (ff, tf) => {
          ct((0, lf.fb)(If, Lf, ff, {
            scale: tf
          }))
        },
        setKeyStyle: ff => {
          tt({
            ...If,
            ...ff
          })
        },
        keepLocks: (ff, tf) => (nt(), it(ff, tf, Lf, rf, It, {
          canKeep: dt
        })),
        setSafe: ff => {
          const tf = (0, ft.B)(ff, rf.width, rf.height, mt(null !== vf && void 0 !== vf ? vf : document));
          ct((0, lf.jb)(If, Lf, ff)), Sf.current && (Sf.current.style.inset = tf.map((ff => ff * Pf + "px")).join(" "))
        }
      })), [tt, ct, It, nt, dt, vf, If, Lf, rf, Pf]);
      const ut = (0, lf.q)(kf.hudElements),
        Xt = nf ? Nf[nf] : void 0,
        ot = nf ? (0, jf.B)(nf, Df, Jf, of) : "",
        Ct = (0, kt.l)(rf.width, rf.height),
        wt = nf ? (0, Ff.f)(nf, Gf, kf, Ct) : [],
        Ut = new Set((0, Hf.q)(kf.hudElements)),
        rt = (0, Hf.G)(kf, (0, Hf.E)(uf.rowIcons)).state,
        Ot = wt.join(),
        Kt = (0, ef.useRef)(ff.onReady);
      Kt.current = ff.onReady, (0, ef.useEffect)((() => {
        var ff;
        null === (ff = Kt.current) || void 0 === ff || ff.call(Kt, qf)
      }), [qf]);
      const lt = (0, ef.useRef)(ff.onMeasured);
      (0, ef.useLayoutEffect)((() => {
        lt.current = ff.onMeasured
      }));
      const Bt = (0, ef.useRef)({
          layout: null,
          input: "",
          caps: {}
        }),
        Qt = [LI(Gf), rf.width, rf.height, Zf.top, Zf.right, Zf.bottom, Zf.left, Wf, hf].join("|");
      (0, ef.useEffect)((() => {
        const ff = Ot ? Ot.split(",") : [],
          tf = () => {
            var tf;
            null === (tf = lt.current) || void 0 === tf || tf.call(lt, Nf, ff, Bt.current.caps)
          };
        let If;
        const bf = () => {
          const ff = Lt.current;
          if (!vf || ff === Bt.current.layout && Qt === Bt.current.input) return !1;
          const ef = Et.current + 250 - performance.now();
          return ff === Bt.current.layout && (ef > 0 || mf()) ? (If = setTimeout((() => {
            bf() && tf()
          }), Math.max(ef, 62.5)), !1) : (Bt.current = {
            layout: ff,
            input: Qt,
            caps: {
              hotbar: vt(vf, Tt),
              cluster: EI(vf, (0, pf.B)(rf.width, rf.height, Zf), Tt)
            }
          }, !0)
        };
        return bf(), tf(), () => {
          clearTimeout(If)
        }
      }), [Nf, Ot, vf, rf, Zf, Qt, mf]);
      const Yt = ff => ({
        left: ff.left * Pf,
        top: ff.top * Pf,
        width: (ff.right - ff.left) * Pf,
        height: (ff.bottom - ff.top) * Pf
      });
      return (0, Tf.jsx)("div", {
        ref: Kf,
        className: af()("HudPreviewBox", {
          Fill: wf
        }),
        style: {
          height: rf.height * Pf
        },
        children: (0, Tf.jsxs)("div", {
          ref: Bf,
          className: "HudPreviewStage",
          style: {
            width: rf.width * Pf,
            height: rf.height * Pf
          },
          children: [(0, Tf.jsx)("iframe", {
            ref: Qf,
            className: "HudPreviewFrame",
            title: Jf("hudLayout:preview"),
            "aria-hidden": !0,
            tabIndex: -1,
            style: {
              width: rf.width,
              height: rf.height,
              transform: `scale(${Pf})`
            }
          }), vf && (0, Mf.createPortal)((0, Tf.jsx)(Jt, {
            presence: uf,
            portraitPhone: Ct,
            hidden: ut,
            actionButtons: Df,
            joystickFixed: zf,
            keysAbove: xf,
            auraBar: Of,
            trayState: rt,
            moved: Ut
          }), vf.body), (0, Tf.jsxs)("div", {
            className: "HudPreviewOverlay",
            ...st.handlers,
            children: [(0, Tf.jsx)("div", {
              ref: Sf,
              className: "HudPreviewSafeZone",
              style: {
                top: Zf.top * Pf,
                right: Zf.right * Pf,
                bottom: Zf.bottom * Pf,
                left: Zf.left * Pf
              }
            }), Gf.map(((ff, tf) => {
              let {
                id: If,
                box: bf
              } = ff;
              return (0, Tf.jsx)("div", {
                className: "HudPreviewHandle",
                style: Yt((0, pf.n)(bf, 40 / Pf))
              }, `${If}:${tf}`)
            })), kf.hudLocked.map((ff => {
              const tf = Nf[ff];
              return tf && (0, Tf.jsx)("span", {
                className: "HudPreviewLockBadge",
                style: {
                  left: tf.right * Pf,
                  top: tf.top * Pf
                },
                children: (0, Tf.jsx)(Vf.b, {
                  name: "lock"
                })
              }, ff)
            })), (0, Tf.jsx)("div", {
              ref: Af,
              className: "HudPreviewCentreLine",
              style: {
                left: rf.width / 2 * Pf
              }
            }), nf && Xt && (0, Tf.jsx)("div", {
              ref: Yf,
              className: af()("HudPreviewRing", {
                Fixed: !sf(nf),
                Overlap: wt.length > 0
              }),
              style: Yt(Xt),
              children: (0, Tf.jsx)("span", {
                className: af()("HudPreviewRingLabel", DI(nf, ot, Nf, Pf, rf)),
                children: ot
              })
            })]
          })]
        })
      })
    }
    var XI = If(5135);
    const oI = "hudFullScreen";

    function CI(ff) {
      let {
        onScale: tf,
        onHidden: If,
        onReset: Lf,
        locked: nf,
        lockable: Ef,
        onLocked: af,
        onClose: sf,
        ...Df
      } = ff;
      const {
        t: zf
      } = (0, bf.B)(), uf = (0, ef.useRef)(null);
      (0, Wf.r)("popup", uf, sf),
      function(ff) {
        const tf = (0, ef.useRef)(ff);
        tf.current = ff, (0, ef.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [oI]: !0
          }, "");
          let ff = !1;
          const If = () => {
            ff = !0, tf.current()
          };
          return window.addEventListener("popstate", If), () => {
            var tf;
            window.removeEventListener("popstate", If), !ff && null !== (tf = window.history.state) && void 0 !== tf && tf[oI] && window.history.back()
          }
        }), [])
      }(sf), (0, ef.useEffect)((() => {
        function ff(ff) {
          "Escape" === ff.key && (ff.stopPropagation(), sf())
        }
        return window.addEventListener("keydown", ff, !0), () => {
          window.removeEventListener("keydown", ff, !0)
        }
      }), [sf]);
      const {
        selected: Xf
      } = Df, of = (0, ef.useRef)(null), Cf = (0, ef.useRef)(null), [wf, Uf] = (0, ef.useState)(!1);
      (0, XI.d)(Cf, !wf);
      const [Jf, rf] = (0, ef.useState)(null), [Of, kf] = (0, ef.useState)([]), [Kf, lf] = rt(), Bf = (0, ef.useRef)(Df.selected);
      Bf.current = Df.selected;
      const Qf = (0, ef.useRef)({}),
        Yf = (0, ef.useCallback)((() => {
          const ff = of.current;
          ff && rf(function(ff, tf, If) {
            var bf;
            const {
              innerWidth: ef,
              innerHeight: Lf
            } = window, nf = ff.offsetWidth, Ef = ff.offsetHeight, af = Math.max(yt()[0], 6), df = [];
            for (const zf of [af, .2 * Lf, .5 * Lf - Ef / 2, .33 * Lf])
              for (const ff of [.5, .3, .7]) df.push({
                left: Math.max(0, Math.min(ef - nf - 6, Math.max(6, ef * ff - nf / 2))),
                top: zf
              });
            const sf = df.map((ff => ({
                left: ff.left - 6,
                top: ff.top - 6,
                right: ff.left + nf + 6,
                bottom: ff.top + Ef + 6
              }))),
              Df = eI(tf, If);
            return df[(0, pf.q)(sf, Df, {
              avoid: If && null !== (bf = tf[If]) && void 0 !== bf ? bf : null
            })]
          }(ff, Qf.current, Bf.current))
        }), []),
        Af = (0, ef.useCallback)(((ff, tf, If) => {
          kf(tf), lf(If), Qf.current = ff, Yf()
        }), [Yf, lf]);
      return (0, ef.useLayoutEffect)(Yf, [Df.selected, Yf]), (0, Mf.createPortal)((0, Tf.jsxs)("div", {
        ref: uf,
        className: "HudFullScreenEditor",
        children: [(0, Tf.jsx)(uI, {
          ...Df,
          maxHeight: window.innerHeight,
          fill: !0,
          onMeasured: Af,
          onReady: Uf,
          lockable: Ef
        }), (0, Tf.jsxs)("div", {
          ref: of,
          className: "HudFullScreenToolbar",
          style: null === Jf ? void 0 : {
            left: Jf.left,
            top: Jf.top,
            transform: "none"
          },
          children: [(0, Tf.jsx)("div", {
            ref: Cf,
            className: "HudFullScreenControls",
            children: (0, Tf.jsx)(Ot, {
              selected: Xf,
              layout: Df.layout.hudLayouts[Df.orientation],
              actionButtons: Df.actionButtons,
              keyNames: Df.keyNames,
              overlaps: Of,
              scaleCaps: Kf,
              onScale: tf,
              onHidden: If,
              onReset: Lf,
              locked: nf,
              lockable: Ef,
              onLocked: af,
              joystickFixed: Df.joystickFixed
            })
          }), (0, Tf.jsx)(df.i, {
            className: "HudFullScreenDone",
            onClick: sf,
            padDefaultFocus: !0,
            children: zf("hudLayout:done")
          })]
        })]
      }), document.body)
    }
    var wI = If(11476);
    const UI = [{
      colour: If(4020).d,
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

    function JI(ff) {
      let {
        colour: tf,
        previewApi: If
      } = ff;
      const {
        t: Lf
      } = (0, bf.B)(), [nf, Ef] = (0, ef.useState)(null), af = (0, ef.useRef)(null), df = (0, ef.useRef)(), sf = (0, ef.useRef)(!1), Df = (0, ef.useCallback)((() => {
        clearTimeout(df.current), null !== af.current && ((0, lf.S)(af.current), af.current = null)
      }), []);
      return (0, ef.useEffect)((() => Df), [Df]), (0, Tf.jsx)(wI.b, {
        label: Lf("hudLayout:keyColour"),
        value: null !== nf && void 0 !== nf ? nf : tf,
        swatches: UI.map((ff => ({
          colour: ff.colour,
          label: Lf(`hudLayout:keyColour_${ff.name}`)
        }))),
        customLabel: Lf("hudLayout:keyColourCustom"),
        onChange: ff => {
          var tf;
          af.current = ff, Ef(ff), null === (tf = If.current) || void 0 === tf || tf.setKeyStyle({
            hudKeyColour: ff
          }), clearTimeout(df.current), df.current = setTimeout((() => {
            Df(), Ef(null)
          }), 250), sf.current || (sf.current = !0, (0, kf.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: "colour"
          }))
        }
      })
    }
    const rI = ff => `${Math.round(100*ff)}%`;

    function TI(ff) {
      let {
        info: tf,
        tuple: If,
        props: ef
      } = ff;
      const {
        t: Lf
      } = (0, bf.B)();
      return (0, Tf.jsx)(uf.k, {
        name: Lf("hudLayout:size"),
        min: lf.h,
        max: lf.g,
        step: Tt,
        initValue: If[2],
        disabled: ef.locked.has(tf.id),
        selectableMax: ef.scaleCaps[tf.id],
        cappedNote: Lf("hudLayout:sizeCapped"),
        format: rI,
        onChange: ff => {
          ef.onScalePreview(tf.id, ff)
        },
        onChangeComplete: ff => {
          ef.onScale(tf.id, ff)
        }
      })
    }

    function OI(ff) {
      const {
        t: tf
      } = (0, bf.B)(), {
        present: If,
        elements: Lf,
        selected: nf,
        onSelect: Ef,
        onHidden: df,
        onReset: sf,
        note: Df,
        actionButtons: zf,
        keyNames: uf,
        sizeBesidePreview: Xf,
        locked: of,
        lockable: Cf,
        onLocked: wf
      } = ff, {
        rowIconsOpen: Uf,
        onRowIconsOpen: Jf
      } = ff, rf = (0, ef.useRef)(null), Of = null !== nf && (Uf || !(0, lf.O)(nf));
      return (0, ef.useEffect)((() => {
        var ff;
        const tf = nf ? null === (ff = rf.current) || void 0 === ff ? void 0 : ff.querySelector(`[data-hud-row="${nf}"]`) : null;
        if (!tf) return;
        const If = tf.closest(".SettingsMenuRight"),
          bf = performance.now();
        let ef = null;
        const Lf = () => {
            clearInterval(af), null === If || void 0 === If || If.removeEventListener("scroll", Ef)
          },
          Ef = () => {
            qt() || Lf()
          },
          af = setInterval((() => {
            const ff = performance.now();
            ff - bf > 1500 ? Lf() : qt() ? ef = null : null === ef ? ef = ff : ff - ef >= 150 && (Lf(), function(ff) {
              var tf;
              const If = ff.closest(".SettingsMenuRight"),
                bf = null === (tf = ff.closest(".HudLayoutSettings")) || void 0 === tf ? void 0 : tf.querySelector(".HudLayoutPreviewBox");
              if (!If || !bf) return;
              const ef = bf.getBoundingClientRect().bottom + 8,
                Lf = If.getBoundingClientRect().bottom - 8,
                nf = ff.getBoundingClientRect();
              nf.top < ef ? If.scrollBy({
                top: nf.top - ef,
                behavior: "smooth"
              }) : nf.bottom > Lf && If.scrollBy({
                top: Math.min(nf.bottom - Lf, nf.top - ef),
                behavior: "smooth"
              })
            }(tf))
          }), 50);
        return null === If || void 0 === If || If.addEventListener("scroll", Ef, {
          passive: !0
        }), Lf
      }), [nf, Of]), (0, Tf.jsx)("div", {
        ref: rf,
        className: "SettingBoxGroup HudElementList",
        children: jf.n.filter((ff => If.has(ff.id) && (Uf || !(0, lf.O)(ff.id)))).map((If => {
          const bf = (0, lf.E)(Lf, If.id),
            ef = (0, lf.s)(Lf, If.id),
            rf = If.id === nf,
            Of = !Xf,
            kf = Df(If.id, rf);
          return (0, Tf.jsxs)("div", {
            "data-hud-row": If.id,
            className: af()("SettingBox HudElementRow", {
              Open: rf,
              Hidden: ef,
              Child: void 0 !== If.parent,
              Grandchild: (0, jf.v)(If.id).length > 1
            }),
            children: [(0, Tf.jsxs)("div", {
              className: "HudElementRowHead",
              children: [(0, Tf.jsx)("button", {
                type: "button",
                className: "HudElementRowName",
                "aria-expanded": Of ? rf : void 0,
                onClick: () => {
                  Ef(If.id)
                },
                children: (0, Tf.jsxs)("span", {
                  className: "HudElementRowLabel",
                  children: [(0, jf.B)(If.id, zf, tf, uf), 1 !== bf[2] && !(rf && Of) && (0, Tf.jsxs)(Tf.Fragment, {
                    children: [" ", (0, Tf.jsx)("span", {
                      className: "HudElementRowSize",
                      children: rI(bf[2])
                    })]
                  }), Of && (0, Tf.jsxs)(Tf.Fragment, {
                    children: [" ", (0, Tf.jsx)("span", {
                      className: "HudElementRowChevron",
                      children: "\u25be"
                    })]
                  })]
                })
              }), (0, Tf.jsx)(mf, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: If.id,
                actionButtons: zf,
                keyNames: uf,
                locked: of.has(If.id),
                lockable: Cf(If.id),
                onLocked: wf
              }), "menu" === If.id && (0, Tf.jsx)(hf, {
                className: "HudElementRowIcon",
                open: Uf,
                name: (0, jf.B)(If.id, zf, tf, uf),
                onToggle: Jf
              }), "menu" !== If.id && (0, Tf.jsx)(Pf, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: If.id,
                elements: Lf,
                actionButtons: zf,
                keyNames: uf,
                onHidden: df
              }), (0, Tf.jsx)(yf, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                onlyWhenMoved: !0,
                locked: of.has(If.id),
                id: If.id,
                elements: Lf,
                actionButtons: zf,
                keyNames: uf,
                onReset: sf
              })]
            }), rf && Of && (0, Tf.jsx)(TI, {
              info: If,
              tuple: bf,
              props: ff
            }), kf && (0, Tf.jsx)("div", {
              className: "HudElementNote",
              children: kf
            })]
          }, If.id)
        }))
      })
    }

    function kI(ff) {
      let {
        preview: tf,
        quick: If,
        onFullScreen: Lf,
        resting: nf,
        onSidePanel: Ef
      } = ff;
      const {
        t: af
      } = (0, bf.B)(), sf = zI(), Df = (0, ef.useRef)(null), {
        width: zf
      } = (0, gf.b)(Df), uf = Math.floor(sf.width * Math.min(1, tf.maxHeight / sf.height)), Xf = zf - uf - 12, of = Xf >= 130, Cf = zf > 0;
      (0, ef.useEffect)((() => {
        Cf && Ef(of)
      }), [Cf, of, Ef]);
      const wf = (0, pf.z)(of ? uf : zf, sf.width, sf.height, tf.maxHeight),
        Uf = nf ? (0, Tf.jsx)("div", {
          className: "HudPreviewResting",
          style: {
            height: sf.height * wf
          }
        }) : (0, Tf.jsx)(uI, {
          ...tf
        }),
        Jf = ff => (0, Tf.jsxs)(df.db, {
          className: "HudLayoutFullScreenButton",
          ariaLabel: af("hudLayout:fullScreen"),
          analyticsClick: {
            id: "hud_layout.full_screen"
          },
          onClick: Lf,
          children: [(0, Tf.jsx)(Vf.b, {
            name: "expand"
          }), ff && (0, Tf.jsx)("span", {
            children: af("hudLayout:fullScreen")
          })]
        });
      return (0, Tf.jsxs)("div", {
        ref: Df,
        className: "SettingBox HudLayoutPreviewBox",
        children: [zf > 0 && of && (0, Tf.jsxs)("div", {
          className: "HudLayoutPreviewRow",
          children: [(0, Tf.jsx)("div", {
            style: {
              width: uf
            },
            children: Uf
          }), (0, Tf.jsx)("div", {
            className: "HudLayoutSidePanel",
            children: (0, Tf.jsx)(Ot, {
              selected: tf.selected,
              ...If,
              joystickFixed: tf.joystickFixed,
              extra: Jf(!tf.selected || Xf >= 278)
            })
          })]
        }), zf > 0 && !of && (0, Tf.jsxs)(Tf.Fragment, {
          children: [Uf, (0, Tf.jsx)("div", {
            className: "HudLayoutCornerButton",
            children: Jf(!1)
          })]
        })]
      })
    }
    var KI = If(6206),
      lI = If(4004),
      BI = If(3942);
    const QI = ff => {
      const tf = ft.q * ("sides" === ff ? window.innerWidth : window.innerHeight);
      return Math.min(64, 2 * Math.floor(tf / 2))
    };

    function YI(ff, tf, If) {
      const [bf, ef, Lf, nf] = ff;
      return "sides" === tf ? [bf, If, Lf, If] : [If, ef, If, nf]
    }
    const AI = [null, null, null, null],
      SI = ff => `${ff}px`;

    function VI(ff) {
      let {
        safe: tf,
        onPreview: If,
        onCommit: Lf
      } = ff;
      const {
        t: nf
      } = (0, bf.B)(), Ef = (0, ft.B)(null !== tf && void 0 !== tf ? tf : AI, window.innerWidth, window.innerHeight, mt(document).map(Math.round)), af = (0, ef.useRef)(null !== tf && void 0 !== tf ? tf : AI);
      af.current = null !== tf && void 0 !== tf ? tf : AI;
      const sf = ff => {
        const tf = Math.min(QI(ff), "sides" === ff ? Math.max(Ef[1], Ef[3]) : Math.max(Ef[0], Ef[2]));
        return (0, Tf.jsx)(uf.k, {
          name: nf("sides" === ff ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
          min: 0,
          max: QI(ff),
          step: 2,
          initValue: tf,
          format: SI,
          onChange: tf => {
            If(YI(af.current, ff, tf))
          },
          onChangeComplete: bf => {
            if (bf === tf) return void If(af.current);
            const ef = YI(af.current, ff, bf);
            af.current = ef, Lf(ef), (0, kf.reportAnalyticsClick)({
              id: "hud_layout.safe_zone",
              value: ff
            })
          }
        })
      };
      return (0, Tf.jsxs)("div", {
        className: "SettingBoxGroup HudSafeZone",
        children: [(0, Tf.jsxs)("div", {
          className: "SettingBox HudSafeZoneHeader",
          children: [(0, Tf.jsx)("div", {
            children: nf("hudLayout:safeZone")
          }), (0, Tf.jsx)(df.db, {
            active: null === tf,
            pressed: null === tf,
            onClick: () => {
              Lf(null)
            },
            children: nf("hudLayout:safeZoneAuto")
          })]
        }), sf("sides"), sf("ends")]
      })
    }
    const jI = {
      cluster: "hudLayout:clusterNote",
      inventory: "hudLayout:inventoryNote",
      menu: "hudLayout:menuNote",
      sprint: "hudLayout:sprintNote",
      effects: "hudLayout:effectsNote",
      zoom: "hudLayout:zoomNote",
      drop: "hudLayout:dropNote"
    };

    function RI() {
      const {
        t: ff
      } = (0, bf.B)(), tf = (0, lf.bb)(), {
        clientEscMenuOptions: If
      } = (0, sf.m)(["clientEscMenuOptions"]), Lf = (0, Bf.i)(), nf = tf.hudLayouts[Lf], [Ef, af] = (0, ef.useState)(null), {
        rowIconsOpen: Df,
        onRowIconsOpen: zf,
        select: Xf
      } = function(ff, tf) {
        const [If, bf] = (0, ef.useState)((() => lf.G.some((tf => void 0 !== ff.hudElements[tf] || ff.hudLocked.includes(tf))))), Lf = (0, ef.useCallback)((ff => {
          tf(ff), (0, lf.O)(ff) && bf(!0)
        }), [tf]);
        return {
          rowIconsOpen: If,
          onRowIconsOpen: bf,
          select: Lf
        }
      }(nf, af), [of, Cf] = (0, ef.useState)([]), [wf, Uf] = (0, ef.useState)(null), [Jf, rf] = rt(), Of = (0, ef.useCallback)(((ff, tf, If) => {
        Cf(tf), rf(If);
        const bf = Object.keys(ff);
        Uf((ff => (null === ff || void 0 === ff ? void 0 : ff.size) === bf.length && bf.every((tf => ff.has(tf))) ? ff : new Set(bf)))
      }), [rf]), {
        gameState: Kf
      } = (0, sf.m)(["gameState"]), Qf = (0, lI.g)(), Af = (0, BI.p)(), [Sf] = (0, ef.useState)((() => {
        var ff, tf, If, bf;
        return "inGame" === Kf ? (0, bt.x)(document, Qf, {
          rightOfCamera: null !== (ff = null === (tf = Af.rightOfCamera) || void 0 === tf ? void 0 : tf.icon) && void 0 !== ff ? ff : null,
          leftEnd: null !== (If = null === (bf = Af.leftEnd) || void 0 === bf ? void 0 : bf.icon) && void 0 !== If ? If : null
        }) : bt.c
      })), Vf = (0, ef.useRef)(null), Rf = (0, ef.useRef)(null), Pf = function(ff) {
        const [tf, If] = (0, ef.useState)((() => .4 * window.innerHeight));
        return (0, ef.useLayoutEffect)((() => {
          var tf;
          const bf = null === (tf = ff.current) || void 0 === tf ? void 0 : tf.closest(".SettingsMenuRight");
          if (!bf) return;
          const ef = () => {
            const ff = bf.clientHeight < PI ? .4 : .5;
            If(Math.max(80, bf.clientHeight * ff - 24))
          };
          ef();
          const Lf = new ResizeObserver(ef);
          return Lf.observe(bf), () => {
            Lf.disconnect()
          }
        }), [ff]), tf
      }(Rf), yf = (0, KI.t)(If.joystickMode), mf = If.touchActionButtons, hf = (0, ef.useMemo)((() => (0, bt.u)(Sf, mf)), [Sf, mf]), vf = (0, ef.useMemo)((() => new Set((0, bt.q)(Sf, mf).map((ff => bt.d[ff])))), [Sf, mf]);
      (0, ef.useEffect)((() => {
        (0, kf.reportAnalyticsClick)({
          id: "hud_layout.open"
        })
      }), []);
      const [Nf, Gf] = (0, ef.useState)(!1), [Mf, Wf] = (0, ef.useState)(!1), qf = (0, ef.useRef)(null);
      (0, XI.d)(qf, !Mf);
      const [gf, pf] = (0, ef.useState)(!1), Ff = (0, ef.useCallback)((() => {
        pf(!1)
      }), []), ft = (0, ef.useMemo)((() => new Set(nf.hudLocked)), [nf.hudLocked]), tt = ff => {
        var tf, If;
        const bf = (0, lf.o)(),
          ef = ff(bf);
        (0, lf.Y)(null !== (tf = null === (If = Vf.current) || void 0 === If ? void 0 : If.keepLocks(bf, ef)) && void 0 !== tf ? tf : ef)
      }, It = (ff, tf) => {
        tt((If => (0, lf.fb)(If, Lf, ff, tf)))
      }, et = (ff, tf, If) => {
        It(ff, {
          dx: tf,
          dy: If
        }), (0, kf.reportAnalyticsClick)({
          id: "hud_layout.edit",
          value: `move:${ff}`
        })
      }, Lt = (ff, tf) => {
        tt((If => (0, lf.gb)(If, Lf, ff, tf)))
      }, nt = ff => ("joystick" !== ff || yf) && !(0, Hf.y)(ff, nf.hudElements[ff]), Et = ff => ("joystick" !== ff || yf) && !ft.has(ff), dt = new Set(jf.n.map((ff => ff.id)).filter((ff => {
        const tf = (0, lf.O)(ff) && !Sf.rowIcons.includes(ff) || lf.w[ff].hiddenByDefault && !(0, bt.n)(Sf, ff);
        return null === wf || wf.has(ff) || (0, lf.s)(nf.hudElements, ff) && !tf
      }))), ct = {
        present: dt,
        actionButtons: mf,
        keyNames: hf,
        scaleCaps: Jf,
        sizeBesidePreview: Nf,
        elements: nf.hudElements,
        selected: Ef,
        onSelect: Xf,
        rowIconsOpen: Df,
        onRowIconsOpen: zf,
        onScalePreview: (ff, tf) => {
          var If;
          null === (If = Vf.current) || void 0 === If || If.setScale(ff, tf)
        },
        onScale: (ff, tf) => {
          It(ff, {
            scale: tf
          }), (0, kf.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `size:${ff}`
          })
        },
        onHidden: (ff, tf) => {
          It(ff, {
            hidden: tf
          }), (0, kf.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `${tf?"hide":"show"}:${ff}`
          })
        },
        onReset: ff => {
          It(ff, lf.c)
        },
        locked: ft,
        lockable: nt,
        onLocked: Lt,
        note: (tf, If) => {
          const bf = If && of.length > 0 ? ff("hudLayout:overlapsNote", {
            names: (0, jf.x)(of, mf, ff, hf)
          }) : null;
          if (If && Zf(tf, yf)) return (0, Tf.jsxs)(Tf.Fragment, {
            children: [bf && (0, Tf.jsx)("span", {
              children: bf
            }), (0, Tf.jsx)("span", {
              children: ff("hudLayout:floatingJoystickNote")
            }), !Nf && (0, Tf.jsx)(xf, {})]
          });
          if (bf) return bf;
          const ef = If && ft.has(tf) ? ff("hudLayout:lockedNote") : null,
            Lf = If && vf.has(tf) ? ff("hudLayout:contextSlotNote") : null;
          if (ef || Lf) return (0, Tf.jsxs)(Tf.Fragment, {
            children: [ef && (0, Tf.jsx)("span", {
              children: ef
            }), Lf && (0, Tf.jsx)("span", {
              children: Lf
            })]
          });
          if (If && (0, Hf.y)(tf, nf.hudElements[tf]) && Et(tf)) return ff("hudLayout:rowIconNote");
          const Ef = jI[tf];
          return If && Ef ? ff(Ef) : (0, jf.F)(tf) && (0, lf.s)(nf.hudElements, tf) ? ff("hudLayout:inventoryHiddenNote", {
            name: (0, jf.B)(tf, mf, ff, hf)
          }) : null
        }
      };
      return (0, Tf.jsxs)("div", {
        ref: Rf,
        className: "HudLayoutSettings",
        children: [(0, Tf.jsxs)("div", {
          ref: qf,
          className: "HudLayoutBody",
          children: [(0, Tf.jsx)("div", {
            className: "HudLayoutOrientation",
            children: ff("landscape" === Lf ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
          }), (0, Tf.jsx)(kI, {
            preview: {
              layout: tf,
              orientation: Lf,
              selected: Ef,
              onSelect: Xf,
              onMove: et,
              canMove: Et,
              actionButtons: mf,
              joystickFixed: yf,
              presence: Sf,
              keyNames: hf,
              maxHeight: Pf,
              apiRef: Vf,
              onMeasured: Of,
              onReady: Wf,
              lockable: nt
            },
            quick: {
              layout: nf,
              actionButtons: mf,
              keyNames: hf,
              scaleCaps: Jf,
              overlaps: of,
              onScale: ct.onScale,
              onHidden: ct.onHidden,
              onReset: ct.onReset,
              locked: ft,
              lockable: nt,
              onLocked: Lt
            },
            onFullScreen: () => {
              pf(!0)
            },
            resting: gf,
            onSidePanel: Gf
          }), gf && (0, Tf.jsx)(CI, {
            layout: tf,
            orientation: Lf,
            selected: Ef,
            onSelect: Xf,
            onMove: et,
            canMove: Et,
            actionButtons: mf,
            joystickFixed: yf,
            presence: Sf,
            keyNames: hf,
            onScale: ct.onScale,
            onHidden: ct.onHidden,
            onReset: ct.onReset,
            locked: ft,
            lockable: nt,
            onLocked: Lt,
            apiRef: Vf,
            onClose: Ff
          }), (0, Tf.jsx)(VI, {
            safe: nf.hudSafe,
            onCommit: ff => {
              tt((tf => (0, lf.jb)(tf, Lf, ff)))
            },
            onPreview: ff => {
              var tf;
              null === (tf = Vf.current) || void 0 === tf || tf.setSafe(ff)
            }
          }), (0, Tf.jsx)(uf.e, {
            label: ff("hudLayout:snapCentre"),
            checked: tf.hudSnapCentre,
            onClick: ff => {
              (0, lf.X)(ff)
            },
            circleInfoText: ff("hudLayout:snapCentreInfo")
          }), (0, Tf.jsx)(OI, {
            ...ct
          }), (0, Tf.jsx)(uf.i, {
            label: ff("hudLayout:shape"),
            options: lf.I.map((tf => ({
              value: tf,
              label: ff(`hudLayout:shape_${tf}`)
            }))),
            value: tf.hudShape,
            onChange: ff => {
              tt((tf => ({
                ...tf,
                hudShape: ff
              }))), (0, kf.reportAnalyticsClick)({
                id: "hud_layout.shape",
                value: ff
              })
            }
          }), (0, Tf.jsx)(uf.k, {
            name: ff("hudLayout:opacity"),
            min: lf.e,
            max: 1,
            step: .05,
            initValue: tf.hudKeyOpacity,
            format: ff => `${Math.round(100*ff)}%`,
            circleInfoText: ff("hudLayout:opacityInfo"),
            onChange: ff => {
              var tf;
              null === (tf = Vf.current) || void 0 === tf || tf.setKeyStyle({
                hudKeyOpacity: ff
              })
            },
            onChangeComplete: ff => {
              (0, lf.T)(ff), (0, kf.reportAnalyticsClick)({
                id: "hud_layout.edit",
                value: "opacity"
              })
            }
          }), (0, Tf.jsx)(JI, {
            colour: tf.hudKeyColour,
            previewApi: Vf
          })]
        }), (0, Tf.jsx)(df.V, {
          className: "HudLayoutResetAll",
          analyticsClick: {
            id: "hud_layout.reset_all"
          },
          onClick: () => {
            !async function() {
              const ff = Yf.NotificationProvider.showPromptPopup({
                title: "hudLayout:resetAllTitle",
                subtitle: "hudLayout:resetAllSubtitle",
                confirmText: "hudLayout:resetAllConfirm",
                cancelText: "general:cancel",
                destructive: !0
              });
              !0 === await ff.getResult() && (0, lf.Q)()
            }()
          },
          children: ff("hudLayout:resetAll")
        })]
      })
    }
    const PI = 350;
    const yI = [function() {
      const {
        t: ff
      } = (0, bf.B)(), [tf, If] = (0, ef.useState)(!1), Lf = (0, ef.useRef)(null);
      return (0, ef.useEffect)((() => {
        var ff;
        tf && (null === (ff = Lf.current) || void 0 === ff || ff.scrollIntoView({
          block: "start",
          behavior: "smooth"
        }))
      }), [tf]), (0, Tf.jsxs)("div", {
        className: "HudLayoutSection",
        children: [(0, Tf.jsx)(Af.b, {
          ref: Lf,
          icon: "arrows-up-down-left-right",
          title: ff("hudLayout:title"),
          sub: ff("hudLayout:entrySub"),
          expanded: tf,
          onClick: () => {
            If(!tf)
          }
        }), tf && (0, Tf.jsx)(RI, {})]
      })
    }, function() {
      const {
        t: ff
      } = (0, bf.B)(), {
        gameState: tf
      } = (0, sf.m)(["gameState"]), If = (0, Kf.k)((0, Xf.j)("runningSpeed"), (0, Xf.j)("walkingSpeed")), ef = !(0, lf.s)((0, Bf.f)().hudElements, "sprint");
      return "inGame" !== tf || If ? (0, Tf.jsx)(uf.e, {
        label: ff("touchSettings:sprintKey"),
        checked: ef,
        onClick: ff => {
          (0, lf.R)("sprint", !ff), (0, kf.reportAnalyticsClick)({
            id: "touch_settings.sprint_key",
            value: ff ? "show" : "hide"
          })
        },
        circleInfoText: ff("touchSettings:sprintKeyInfo")
      }) : null
    }, function() {
      const {
        t: ff
      } = (0, bf.B)(), {
        joystickMode: tf,
        touchSpeedCurve: If,
        autorun: ef,
        jumpLock: Lf,
        touchEdgeGuard: nf
      } = (0, sf.m)(["clientEscMenuOptions"]).clientEscMenuOptions;
      return (0, Tf.jsxs)(Tf.Fragment, {
        children: [(0, Tf.jsx)(uf.i, {
          label: ff("settingsMenu:joystick"),
          options: rf.Hb.map((tf => ({
            value: tf,
            label: ff(Of[tf])
          }))),
          value: tf,
          onChange: ff => {
            sf.c.setClientEscMenuOptions({
              joystickMode: ff
            })
          },
          circleInfoText: ff("settingsMenu:joystickInfo")
        }), (0, Tf.jsx)(uf.e, {
          label: ff("settingsMenu:preciseWalking"),
          checked: If,
          onClick: ff => {
            sf.c.setClientEscMenuOptions({
              touchSpeedCurve: ff
            })
          },
          circleInfoText: ff("settingsMenu:preciseWalkingInfo")
        }), (0, Tf.jsx)(uf.e, {
          label: ff("settingsMenu:autoRun"),
          checked: ef,
          onClick: ff => {
            sf.c.setClientEscMenuOptions({
              autorun: ff
            })
          },
          circleInfoText: ff("settingsMenu:autoRunInfo")
        }), (0, Tf.jsx)(uf.e, {
          label: ff("settingsMenu:jumpLock"),
          checked: Lf,
          onClick: ff => {
            sf.c.setClientEscMenuOptions({
              jumpLock: ff
            })
          },
          circleInfoText: ff("settingsMenu:jumpLockInfo")
        }), (0, Tf.jsx)(uf.e, {
          label: ff("touchSettings:stopAtEdges"),
          checked: nf,
          onClick: ff => {
            sf.c.setClientEscMenuOptions({
              touchEdgeGuard: ff
            })
          },
          circleInfoText: ff("touchSettings:stopAtEdgesInfo")
        })]
      })
    }, function() {
      return (0, Tf.jsx)(Jf.c, {})
    }, function() {
      const {
        t: ff
      } = (0, bf.B)(), {
        clientEscMenuOptions: tf
      } = (0, sf.m)(["clientEscMenuOptions"]);
      return (0, Qf.d)() ? (0, Tf.jsx)(uf.e, {
        label: ff("settingsMenu:vibration"),
        checked: tf.vibration,
        onClick: ff => {
          sf.c.setClientEscMenuOptions({
            vibration: ff
          })
        },
        circleInfoText: ff("settingsMenu:vibrationInfo")
      }) : null
    }];

    function mI() {
      return (0, Tf.jsx)(Tf.Fragment, {
        children: yI.map(((ff, tf) => (0, Tf.jsx)(ff, {}, tf)))
      })
    }
    var hI = If(11282),
      vI = If(11276),
      NI = If(2061);

    function GI() {
      const {
        t: ff
      } = (0, bf.B)(), tf = (0, hI.o)(), If = vI.f.filter((ff => void 0 !== tf[ff])).length;
      return (0, Tf.jsx)("div", {
        className: "ControlsContainer QuickChatPhrasesSection",
        children: (0, Tf.jsxs)(MI, {
          title: ff("quickChat:settingsTitle"),
          defaultOpen: !1,
          children: [vI.f.map(((ff, If) => (0, Tf.jsx)(ZI, {
            phraseKey: ff,
            number: If + 1,
            custom: tf[ff]
          }, ff))), If > 1 && (0, Tf.jsx)(df.V, {
            className: "QuickChatPhrasesResetAll",
            onClick: hI.g,
            children: ff("quickChat:resetAll")
          })]
        })
      })
    }

    function ZI(ff) {
      let {
        phraseKey: tf,
        number: If,
        custom: Lf
      } = ff;
      const {
        t: nf
      } = (0, bf.B)(), Ef = nf(tf), af = null !== Lf && void 0 !== Lf ? Lf : Ef, sf = (0, ef.useRef)(null);
      return (0, ef.useEffect)((() => {
        const ff = sf.current;
        return () => {
          var If;
          ff && (null !== (If = (0, hI.c)()[tf]) && void 0 !== If ? If : Ef) === af && (0, hI.m)(tf, ff.value, Ef)
        }
      }), [tf, Ef, af]), (0, Tf.jsxs)("div", {
        className: "ControlRow QuickChatPhraseRow",
        children: [(0, Tf.jsx)(NI.d, {
          domRef: sf,
          className: "QuickChatPhraseInput",
          defaultValue: af,
          maxLength: It.Vc,
          ariaLabel: nf("quickChat:phraseNumber", {
            number: If
          }),
          onEnter: () => {
            var ff;
            null === (ff = sf.current) || void 0 === ff || ff.blur()
          },
          onBlur: () => {
            var ff;
            const If = sf.current;
            If && ((0, hI.m)(tf, If.value, Ef), If.value = null !== (ff = (0, hI.c)()[tf]) && void 0 !== ff ? ff : Ef)
          }
        }, af), (0, Tf.jsx)(df.db, {
          className: "QuickChatPhraseReset",
          disabled: void 0 === Lf,
          ariaLabel: nf("quickChat:resetPhrase", {
            number: If
          }),
          onClick: () => {
            (0, hI.i)(tf)
          },
          children: (0, Tf.jsx)(Vf.b, {
            name: "rotate-left"
          })
        })]
      })
    }
    var xI = If(6123);

    function iI() {
      const {
        t: ff
      } = (0, bf.B)(), {
        isTouchScreen: tf,
        clientEscMenuOptions: If,
        gameState: nf
      } = (0, sf.m)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), Ef = (0, Xf.j)("ezBridging"), af = (0, Xf.j)("ezTowering"), Cf = "inGame" !== nf || !0 === Ef, wf = (0, of.h)(), Jf = null !== wf && ("inGame" !== nf || !0 === af), [, rf] = (0, ef.useReducer)((ff => ff + 1), 0), Of = (0, Uf.e)(), [kf, Kf] = (0, ef.useState)(xI.c);
      return (0, Tf.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [Of && (0, Tf.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, Tf.jsx)("div", {
            children: ff("controller:settingsControlsNote")
          }), (0, Tf.jsx)(df.db, {
            onClick: () => {
              sf.c.set({
                openSettingsCategory: "controller"
              })
            },
            children: ff("controller:settingsOpenController")
          })]
        }), (0, Df.isTouchscreen)() && !(0, Df.isMobile)() ? (0, Tf.jsx)(Tf.Fragment, {
          children: (0, Tf.jsx)(uf.e, {
            label: ff("settingsMenu:useTouchControls"),
            checked: kf,
            onClick: ff => {
              (0, xI.b)(ff), Kf(ff)
            }
          })
        }) : null, tf && (0, Tf.jsx)(mI, {}), (tf || Of) && (0, Tf.jsx)(GI, {}), Cf && (0, Tf.jsx)(uf.e, {
          label: ff("settingsMenu:ezBridging"),
          checked: If.ezBridging,
          onClick: ff => {
            sf.c.setClientEscMenuOptions({
              ezBridging: ff
            })
          },
          circleInfoText: ff("settingsMenu:ezBridgingInfo")
        }), Jf && (0, Tf.jsx)(uf.e, {
          label: ff("settingsMenu:ezTowering"),
          checked: If.ezTowering,
          onClick: ff => {
            sf.c.setClientEscMenuOptions({
              ezTowering: ff
            })
          },
          circleInfoText: ff("jump" === wf ? "ezTowering:jumpInfo" : "settingsMenu:ezToweringInfo")
        }), (0, Tf.jsx)(uf.e, {
          label: ff("settingsMenu:crouchToggle"),
          checked: If.crouchIsToggle,
          onClick: ff => {
            sf.c.setClientEscMenuOptions({
              crouchIsToggle: ff
            })
          },
          circleInfoText: ff("settingsMenu:crouchToggleInfo")
        }), (0, Tf.jsx)(uf.e, {
          label: ff("settingsMenu:hideUiToggle"),
          checked: If.hideUiIsToggle,
          onClick: ff => {
            sf.c.setClientEscMenuOptions({
              hideUiIsToggle: ff
            })
          },
          circleInfoText: ff("settingsMenu:hideUiToggleInfo")
        }), "mouseOnly" !== (0, zf.e)() && (0, Tf.jsx)(uf.k, {
          name: ff("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: If.touchscreenSensitivity,
          onChange: ff => {
            sf.c.setClientEscMenuOptions({
              touchscreenSensitivity: ff
            })
          }
        }), !(0, Df.isMobile)() && (0, Tf.jsx)(uf.k, {
          name: ff("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: If.mouseSensitivity,
          onChange: ff => {
            sf.c.setClientEscMenuOptions({
              mouseSensitivity: ff
            })
          }
        }), !(0, Df.isMobile)() && (0, Tf.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, Tf.jsx)("div", {
            className: "SliderText",
            children: ff("settingsMenu:keyBindings")
          }), Lf.f.map((tf => (0, Tf.jsx)(MI, {
            title: ff(tf.name.translationKey, tf.name.params),
            defaultOpen: Lf.j.has(tf.id),
            children: tf.actions.map((ff => (0, Tf.jsx)(WI, {
              noaAction: ff,
              forceUpdate: rf,
              clashesWith: tf.clashesWith,
              showPadGlyph: Of
            }, ff)))
          }, tf.name.translationKey))), (0, Tf.jsx)(df.V, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, Lf.C)(), rf()
            },
            children: ff("controls:resetBindings")
          })]
        })]
      })
    }

    function MI(ff) {
      let {
        title: tf,
        defaultOpen: If,
        children: bf
      } = ff;
      const [Lf, nf] = (0, ef.useState)(If);
      return (0, Tf.jsxs)("div", {
        className: af()("ControlsSection", {
          Collapsed: !Lf
        }),
        children: [(0, Tf.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            nf(!Lf)
          },
          children: [(0, Tf.jsx)("div", {
            className: "ControlsSectionTitle",
            children: tf
          }), (0, Tf.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), Lf && (0, Tf.jsx)("div", {
          className: "ControlsSectionRows",
          children: bf
        })]
      })
    }

    function WI(ff) {
      let {
        noaAction: tf,
        forceUpdate: If,
        clashesWith: Ef,
        showPadGlyph: sf
      } = ff;
      const {
        t: Df
      } = (0, bf.B)(), zf = (0, wf.b)(tf), [uf, Xf] = (0, ef.useState)(!1), [of, Uf] = (0, ef.useState)("controls:clickToEnterNewBinding"), [Jf, rf] = (0, ef.useState)(null), [Of, kf] = (0, ef.useState)(null), Kf = (0, ef.useRef)(null);
      (0, ef.useEffect)((() => {
        uf && Kf.current && Kf.current.focus()
      }), [uf]);
      const lf = Lf.v[tf].filter((ff => nf.g[ff]));
      let Bf = null;
      const Qf = [],
        Yf = Ef.flatMap((ff => {
          var tf, If;
          return null !== (tf = null === (If = Lf.f.find((tf => tf.id === ff))) || void 0 === If ? void 0 : If.actions) && void 0 !== tf ? tf : []
        }));
      for (const bf of Yf) {
        if (bf === tf) continue;
        const ff = Lf.v[bf];
        for (const tf of ff) lf.includes(tf) && Qf.push(Df(Lf.w[bf].translationKey, Lf.w[bf].params))
      }
      Qf.length > 0 && (Bf = Df("controls:sharedBindingsWarning") + " ", Bf += Qf.join(", "));
      const Af = () => {
          Xf(!1), rf(null), Uf("controls:clickToEnterNewBinding"), kf(null)
        },
        Sf = () => "BindingInput_" + tf;
      return (0, Tf.jsxs)("div", {
        className: af()("ControlRow", {
          WarningBorder: null !== Bf
        }),
        children: [(0, Tf.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, Tf.jsxs)("div", {
            className: "ControlName",
            children: [Df(Lf.w[tf].translationKey, Lf.w[tf].params), sf && zf && (0, Tf.jsx)(Cf.e, {
              glyph: zf,
              className: "ControlPadGlyph"
            })]
          }), (0, Tf.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, Tf.jsxs)("div", {
              className: "ControlBindingsList",
              children: [lf.map((ff => (0, Tf.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, Tf.jsx)("div", {
                  children: (0, Lf.o)(ff)
                }), (0, Tf.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const bf = (0, Lf.y)(tf, ff);
                    bf.isError() ? kf(bf.asError().message) : kf(null), If()
                  },
                  children: "\xd7"
                })]
              }, ff))), !uf && (0, Tf.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                onClick: () => {
                  Xf(!0), kf(null)
                },
                children: (0, Tf.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), uf && (0, Tf.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, Tf.jsxs)("div", {
                className: "InputContainer",
                children: [(0, Tf.jsx)("div", {
                  className: "InputOverlay",
                  children: Jf ? (0, Lf.o)(Jf) : (0, Tf.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: Df(of)
                  })
                }), (0, Tf.jsx)("input", {
                  ref: Kf,
                  id: Sf(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: ff => {
                    if ("Escape" === ff.code) return Af(), ff.preventDefault(), void ff.stopPropagation();
                    const tf = ff.code;
                    nf.c.includes(tf) ? (kf(null), rf(tf)) : (kf("controls:keyIsReserved"), rf(null)), ff.preventDefault(), ff.stopPropagation()
                  },
                  onMouseDown: ff => {
                    const tf = "Mouse" + (ff.button + 1);
                    document.activeElement && document.activeElement.id === Sf() ? nf.c.includes(tf) ? (kf(null), rf(tf)) : (kf("controls:keyIsReserved"), rf(null)) : Uf("controls:enterNewBinding"), ff.stopPropagation()
                  },
                  onBlur: () => {
                    Uf("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, Tf.jsx)(df.i, {
                onPointerDown: ff => {
                  ff.preventDefault()
                },
                onClick: () => {
                  (0, Lf.b)(tf, Jf), If(), Af()
                },
                className: "ControlBindingAddButton",
                disabled: null === Jf,
                children: Df("general:add")
              }), (0, Tf.jsx)("div", {
                className: "ControlBindingAddCancel",
                onClick: () => {
                  Af()
                },
                children: "\xd7"
              })]
            }), Of && (0, Tf.jsx)("div", {
              className: "ControlBindingError",
              children: Df(Of)
            })]
          })]
        }), Bf && (0, Tf.jsx)("div", {
          className: "ControlRowWarning",
          children: Bf
        })]
      })
    }
  },
  11406: (ff, tf, If) => {
    If.d(tf, {
      b: () => nf
    });
    var bf = If(77),
      ef = If(1686),
      Lf = If(1474);
    const nf = (0, bf.forwardRef)((function(ff, tf) {
      let {
        icon: If,
        title: bf,
        sub: nf,
        expanded: Ef,
        onClick: af
      } = ff;
      return (0, Lf.jsxs)("button", {
        ref: tf,
        type: "button",
        className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
        "aria-expanded": Ef,
        onClick: af,
        children: [(0, Lf.jsx)(ef.b, {
          name: If,
          className: "FeaturedSettingsEntryIcon"
        }), (0, Lf.jsxs)("span", {
          className: "FeaturedSettingsEntryText",
          children: [(0, Lf.jsx)("span", {
            className: "FeaturedSettingsEntryTitle",
            children: bf
          }), (0, Lf.jsx)("span", {
            className: "FeaturedSettingsEntrySub",
            children: nf
          })]
        }), (0, Lf.jsx)("span", {
          className: "FeaturedSettingsEntryChevron",
          children: "\u25be"
        })]
      })
    }))
  },
  11476: (ff, tf, If) => {
    If.d(tf, {
      b: () => nf
    });
    var bf = If(1293),
      ef = If.n(bf),
      Lf = If(1474);

    function nf(ff) {
      let {
        label: tf,
        value: If,
        swatches: bf,
        customLabel: nf,
        onChange: Ef
      } = ff;
      const af = !bf.some((ff => ff.colour === If));
      return (0, Lf.jsxs)("div", {
        className: "SettingBox SettingsColourRow",
        children: [(0, Lf.jsx)("div", {
          className: "SliderText",
          children: tf
        }), (0, Lf.jsxs)("div", {
          className: "SettingsSwatches",
          role: "radiogroup",
          "aria-label": tf,
          children: [bf.map((ff => (0, Lf.jsx)("button", {
            type: "button",
            role: "radio",
            "aria-checked": ff.colour === If,
            "aria-label": ff.label,
            "data-pad-focusable": !0,
            className: ef()("SettingsSwatch", {
              Selected: ff.colour === If
            }),
            style: {
              background: ff.colour
            },
            onClick: () => {
              Ef(ff.colour)
            }
          }, ff.colour))), (0, Lf.jsx)("label", {
            className: ef()("SettingsSwatch SettingsSwatchCustom", {
              Selected: af
            }),
            style: af ? {
              background: If
            } : void 0,
            title: nf,
            "data-pad-focusable": !0,
            children: (0, Lf.jsx)("input", {
              type: "color",
              "aria-label": nf,
              value: If,
              onChange: ff => {
                Ef(ff.target.value)
              }
            })
          })]
        })]
      })
    }
  },
  8814: (ff, tf, If) => {
    If.d(tf, {
      e: () => Xf,
      i: () => rf,
      k: () => of,
      m: () => Jf
    });
    var bf = If(77),
      ef = If(8821),
      Lf = If(6115),
      nf = If(1651),
      Ef = If(4573),
      af = If(1293),
      df = If.n(af),
      sf = If(1641),
      Df = If(2142),
      zf = If(8808),
      uf = If(1474);

    function Xf(ff) {
      let {
        label: tf,
        onClick: If,
        checked: bf,
        circleInfoText: ef,
        className: Ef,
        disabled: af,
        note: sf
      } = ff;
      return (0, uf.jsxs)("div", {
        "aria-disabled": af || void 0,
        "data-pad-focusable": !0,
        className: df()("SettingBox CheckboxContainer", {
          [Ef]: Ef,
          SettingBoxDisabled: af
        }),
        onClick: () => {
          af || If(!bf)
        },
        children: [(0, uf.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, uf.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, uf.jsx)(Lf.c, {
              className: "SettingsCheckbox",
              checked: bf,
              disabled: af,
              onChange: () => {}
            })
          }), (0, uf.jsxs)("div", {
            className: "CheckboxText",
            children: [tf, ef && (0, uf.jsx)("span", {
              onClick: ff => ff.stopPropagation(),
              children: (0, uf.jsx)(nf.b, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: ef
              })
            })]
          })]
        }), sf && (0, uf.jsx)("div", {
          className: "SettingNote",
          children: sf
        })]
      })
    }

    function of(ff) {
      let {
        name: tf,
        onChange: If,
        min: ef,
        max: Lf,
        step: Ef,
        initValue: af,
        circleInfoText: sf,
        format: Df,
        formatLabel: zf = Df,
        className: Xf,
        padStep: of,
        disabled: Cf = !1,
        selectableMax: wf,
        cappedNote: Jf,
        cappedNoteOnPush: rf = !1,
        note: Tf,
        onChangeComplete: Of,
        labelAction: kf
      } = ff;
      const [Kf, lf] = (0, bf.useState)(af), Bf = (0, bf.useRef)(af), [Qf, Yf] = (0, bf.useState)(!1);
      (0, bf.useEffect)((() => {
        af !== Bf.current && Yf(!1), Bf.current = af, lf(af)
      }), [af]), (0, bf.useEffect)((() => {
        Yf(!1)
      }), [wf]);
      const Af = void 0 !== wf && wf < Lf,
        Sf = Af ? {
          "--slider-selectable": (wf - ef) / (Lf - ef)
        } : void 0,
        Vf = Af && Jf && (!rf || Qf) ? Jf : Tf,
        jf = (0, uf.jsxs)("div", {
          className: "SliderText",
          children: [`${tf}: ${zf?zf(Kf):Kf}`, sf && (0, uf.jsx)(nf.b, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: sf
          })]
        });
      return (0, uf.jsxs)("div", {
        className: df()("SettingBox SettingsSliderDiv", {
          [Xf]: Xf,
          SettingBoxDisabled: Cf,
          SliderCapped: Af
        }),
        style: Sf,
        children: [void 0 === kf && jf, void 0 !== kf && (0, uf.jsxs)("div", {
          className: "SliderHeader",
          children: [jf, kf]
        }), (0, uf.jsx)("div", {
          className: "SliderDiv",
          children: (0, uf.jsx)(Uf, {
            value: Kf,
            min: ef,
            max: Lf,
            step: Ef,
            onChange: ff => {
              if (Af && ff > wf && Yf(!0), Af && ff >= wf && Kf === wf) return;
              const tf = Af ? Math.min(ff, wf) : ff;
              Af && tf < wf && Yf(!1), Bf.current = tf, lf(tf), If(tf)
            },
            onChangeComplete: Of && (() => {
              Of(Bf.current)
            }),
            format: Df,
            padStep: of,
            disabled: Cf
          })
        }), Vf && (0, uf.jsx)("div", {
          className: "SettingNote",
          children: Vf
        })]
      })
    }
    const Cf = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function wf(ff) {
      var tf;
      return (null !== (tf = String(ff).split(".")[1]) && void 0 !== tf ? tf : "").length
    }

    function Uf(ff) {
      let {
        value: tf,
        min: If,
        max: Lf,
        step: nf,
        onChange: Ef,
        orientation: af,
        reverse: df,
        setIsChanging: sf,
        tooltip: Df,
        labels: Xf,
        handleLabel: of,
        format: Uf,
        onChangeStart: Jf,
        onChangeComplete: rf,
        padStep: Tf,
        disabled: Of = !1
      } = ff;
      const kf = (0, bf.useRef)(null),
        Kf = (0, bf.useRef)(null);
      (0, bf.useLayoutEffect)((() => {
        var ff, tf, If;
        const bf = null !== (ff = null === (tf = kf.current) || void 0 === tf ? void 0 : tf.querySelector(".rangeslider")) && void 0 !== ff ? ff : null;
        null === bf || void 0 === bf || bf.setAttribute("data-pad-slider", ""), null === bf || void 0 === bf || bf.setAttribute("data-pad-focusable", ""), null === bf || void 0 === bf || null === (If = bf.querySelector(".rangeslider__handle")) || void 0 === If || If.setAttribute("data-pad-slider-handle", ""), Kf.current = bf
      }), []), (0, bf.useLayoutEffect)((() => {
        var ff, tf;
        Of ? null === (ff = Kf.current) || void 0 === ff || ff.setAttribute("aria-disabled", "true") : null === (tf = Kf.current) || void 0 === tf || tf.removeAttribute("aria-disabled")
      }), [Of]);
      const lf = Math.max(wf(nf), wf(If)),
        Bf = ff => {
          if (ff >= Lf) return Lf;
          if (ff <= If) return If;
          const tf = Number((Math.round((ff - If) / nf) * nf + If).toFixed(lf));
          return Math.min(Lf, Math.max(If, tf))
        },
        Qf = (0, bf.useRef)(rf);
      Qf.current = rf, (0, bf.useEffect)((() => {
        const ff = kf.current;
        if (!ff) return;
        const tf = ff => {
          var tf;
          Cf.has(ff.key) && (null === (tf = Qf.current) || void 0 === tf || tf.call(Qf))
        };
        return ff.addEventListener("keyup", tf), () => {
          ff.removeEventListener("keyup", tf)
        }
      }), []);
      const Yf = (0, bf.useRef)(null),
        Af = (0, bf.useRef)((() => {}));
      Af.current = () => {
        null === sf || void 0 === sf || sf(!1), null === rf || void 0 === rf || rf()
      }, (0, bf.useLayoutEffect)((() => {
        const ff = Yf.current,
          tf = kf.current;
        let If = !1;
        const bf = () => {
            ff.state.active && ff.handleEnd()
          },
          ef = ff => {
            If = Array.from(ff.touches).some((ff => ff.target instanceof Node && tf.contains(ff.target))), "touchcancel" !== ff.type || If || bf()
          },
          Lf = () => {
            If || document.hasFocus() || bf()
          },
          nf = ff => {
            If || ff.buttons !== 1 << [0, 2, 1][ff.button] || bf()
          };
        return tf.addEventListener("touchstart", ef, !0), tf.addEventListener("touchend", ef, !0), tf.addEventListener("touchcancel", ef, !0), window.addEventListener("blur", Lf), document.addEventListener("mousedown", nf, !0), () => {
          tf.removeEventListener("touchstart", ef, !0), tf.removeEventListener("touchend", ef, !0), tf.removeEventListener("touchcancel", ef, !0), window.removeEventListener("blur", Lf), document.removeEventListener("mousedown", nf, !0), document.removeEventListener("mousemove", ff.handleDrag), document.removeEventListener("mouseup", ff.handleEnd), ff.state.active && Af.current()
        }
      }), []);
      const Sf = (0, bf.useRef)(!1);
      return (0, zf.c)(Kf, {
        adjust: ff => {
          if (Of) return;
          const bf = null !== Tf && void 0 !== Tf ? Tf : Math.max(nf, Math.round((Lf - If) / 20 / nf) * nf),
            ef = Bf(tf + ff * bf * (df ? -1 : 1));
          ef !== tf && (null === Jf || void 0 === Jf || Jf(), Ef(ef), null === rf || void 0 === rf || rf())
        },
        setFraction: ff => {
          if (Of) return;
          const bf = Bf(If + (df ? 1 - ff : ff) * (Lf - If));
          bf !== tf && (Sf.current || (Sf.current = !0, null === Jf || void 0 === Jf || Jf()), Ef(bf))
        },
        endDrag: () => {
          Sf.current && (Sf.current = !1, null === rf || void 0 === rf || rf())
        }
      }), (0, uf.jsx)("div", {
        ref: kf,
        style: {
          display: "contents"
        },
        children: (0, uf.jsx)(ef.d, {
          ref: Yf,
          value: tf,
          min: If,
          max: Lf,
          step: nf,
          onChange: (ff, tf) => {
            if ("keydown" !== tf.type) {
              if ("mousemove" === tf.type && 0 === tf.buttons) return void Yf.current.handleEnd();
              if (Yf.current.state.limit <= 0) return
            }
            Ef(Bf(ff))
          },
          orientation: af,
          reverse: df,
          tooltip: Df,
          labels: Xf,
          handleLabel: of,
          format: Uf,
          onChangeStart: () => {
            null === Jf || void 0 === Jf || Jf(), null === sf || void 0 === sf || sf(!0)
          },
          onChangeComplete: () => {
            Af.current()
          }
        })
      })
    }
    async function Jf() {
      const ff = sf.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await ff.getResult() && (0, Df.reloadBloxd)()
    }

    function rf(ff) {
      let {
        label: tf,
        options: If,
        value: bf,
        onChange: ef,
        circleInfoText: Lf
      } = ff;
      return (0, uf.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, uf.jsxs)("div", {
          className: "SliderText",
          children: [tf, Lf && (0, uf.jsx)(nf.b, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Lf
          })]
        }), (0, uf.jsx)(Ef.b, {
          ariaLabel: tf,
          options: If,
          value: bf,
          onChange: ef
        })]
      })
    }
  },
  11174: (ff, tf, If) => {
    If.d(tf, {
      e: () => wf,
      i: () => Cf,
      j: () => sf,
      k: () => Uf,
      o: () => Jf,
      q: () => zf
    });
    var bf = If(2047),
      ef = If(2149);
    const Lf = ff => ff >= 56320 && ff <= 57343,
      nf = ff => ff >= 55296 && ff <= 56319,
      Ef = (ff, tf) => tf >= 2 && Lf(ff.charCodeAt(tf - 1)) && nf(ff.charCodeAt(tf - 2)) ? tf - 2 : Math.max(0, tf - 1),
      af = (ff, tf) => {
        let If;
        var bf, ef;
        return If = ff.start !== ff.end ? tf < 0 ? ff.start : ff.end : tf < 0 ? Ef(ff.value, ff.start) : (bf = ff.value, (ef = ff.start) + 1 < bf.length && nf(bf.charCodeAt(ef)) && Lf(bf.charCodeAt(ef + 1)) ? ef + 2 : Math.min(bf.length, ef + 1)), {
          value: ff.value,
          start: If,
          end: If
        }
      },
      df = ["text", "search", "url", "email", "tel", "password", "number"],
      sf = ff => !(!(0, ef.e)(ff) || ff.isContentEditable || ff.hasAttribute("data-pad-no-osk")) && (ff instanceof HTMLTextAreaElement || ff instanceof HTMLInputElement && df.includes(ff.type)),
      Df = ff => null !== ff.selectionStart,
      zf = ff => {
        var tf, If;
        const {
          value: bf
        } = ff;
        return {
          value: bf,
          start: null !== (tf = ff.selectionStart) && void 0 !== tf ? tf : bf.length,
          end: null !== (If = ff.selectionEnd) && void 0 !== If ? If : bf.length
        }
      },
      uf = (ff, tf, If) => {
        if (ff.readOnly) return;
        const ef = ff instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(ef, "value").set.call(ff, tf.value), Df(ff) && ff.setSelectionRange(tf.start, tf.end), (0, bf.f)(ff, new InputEvent("input", {
          bubbles: !0,
          inputType: If
        }))
      };
    let Xf = !1;
    const of = (ff, tf) => !!document.execCommand(ff, !1, tf) || (Xf || (Xf = !0, console.warn(`execCommand("${ff}") failed; the on-screen keyboard is setting the value directly`)), !1), Cf = (ff, tf) => {
      of("insertText", tf) || uf(ff, function(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        const bf = ff.value.slice(0, ff.start),
          ef = ff.value.slice(ff.end);
        let Lf = If < 0 ? tf.length : Math.max(0, If - bf.length - ef.length);
        Lf > 0 && Lf < tf.length && nf(tf.charCodeAt(Lf - 1)) && Lf--;
        const Ef = tf.slice(0, Lf),
          af = bf.length + Ef.length;
        return {
          value: bf + Ef + ef,
          start: af,
          end: af
        }
      }(zf(ff), tf, ff.maxLength), "insertText")
    }, wf = ff => {
      of("delete") || uf(ff, (ff => {
        const tf = ff.start === ff.end ? Ef(ff.value, ff.start) : ff.start;
        return {
          value: ff.value.slice(0, tf) + ff.value.slice(ff.end),
          start: tf,
          end: tf
        }
      })(zf(ff)), "deleteContentBackward")
    }, Uf = (ff, tf) => {
      if (!Df(ff)) return;
      const If = af(zf(ff), tf);
      ff.setSelectionRange(If.start, If.end)
    }, Jf = ff => {
      Df(ff) && 0 === ff.selectionStart && 0 === ff.selectionEnd && ff.setSelectionRange(ff.value.length, ff.value.length)
    }
  },
  11354: (ff, tf, If) => {
    If.d(tf, {
      e: () => af
    });
    var bf = If(22),
      ef = If(2744),
      Lf = If(1641),
      nf = If(1708),
      Ef = If(5989);
    const af = async () => {
      if ((0, nf.i)()) {
        if (!0 !== await Lf.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            destructive: !0
          }).getResult() || "inGame" !== bf.c.get("gameState")) return
      }
      const ff = await (0, Ef.d)();
      "stay" !== ff && "inGame" === bf.c.get("gameState") && ("save" === ff && (0, Ef.j)(), (0, ef.h)())
    }
  },
  11362: (ff, tf, If) => {
    If.d(tf, {
      e: () => af,
      h: () => Lf,
      k: () => nf,
      o: () => ef,
      q: () => Ef
    });
    var bf = If(2441);
    const ef = "controllerPadShopOpen",
      Lf = ff => bf.p.includes(ff),
      nf = ff => Object.values(ff).some((ff => !1 !== ff.canBuy && !ff.isRewardedAd)),
      Ef = (ff, tf, If) => {
        var bf, ef, nf, Ef;
        const af = ff.filter((ff => !Lf(ff))),
          df = null !== tf && ff.includes(tf) ? tf : null;
        return null !== df && !Lf(df) && If(df) ? df : null !== (bf = null !== (ef = null !== (nf = null !== (Ef = af.find(If)) && void 0 !== Ef ? Ef : af[0]) && void 0 !== nf ? nf : df) && void 0 !== ef ? ef : ff[0]) && void 0 !== bf ? bf : null
      },
      af = ff => ff.userInput || ff.isRewardedAd || "boolean" === typeof ff.isSelected ? null : JSON.stringify([ff.image, ff.cost, ff.currency, ff.amount, ff.customTitle, ff.buyButtonText, ff.description, ff.canBuy])
  },
  11382: (ff, tf, If) => {
    If.d(tf, {
      b: () => df,
      e: () => sf
    });
    var bf = If(77),
      ef = If(1761),
      Lf = If(2408),
      nf = If(1720),
      Ef = If(1742),
      af = If(1474);
    const df = () => {
        const ff = (0, nf.n)();
        if ((0, bf.useEffect)((() => {
            (0, nf.j)()
          }), []), !ff) return null;
        const {
          ControllerCategory: tf
        } = ff;
        return (0, af.jsx)(Ef.d, {
          children: (0, af.jsx)(tf, {})
        })
      },
      sf = () => {
        var ff;
        const tf = (0, nf.n)(),
          [, If] = (0, bf.useReducer)((ff => ff + 1), 0);
        return (0, ef.e)(Lf.e, If), null !== (ff = null === tf || void 0 === tf ? void 0 : tf.hasActivePad()) && void 0 !== ff && ff
      }
  },
  11161: (ff, tf, If) => {
    If.d(tf, {
      A: () => Kf,
      B: () => df,
      E: () => Bf,
      G: () => Of,
      H: () => kf,
      K: () => Cf,
      O: () => af,
      Q: () => sf,
      b: () => wf,
      f: () => lf,
      j: () => Tf,
      n: () => rf,
      r: () => Xf,
      s: () => of,
      u: () => zf,
      y: () => uf
    });
    var bf = If(28),
      ef = If(2047),
      Lf = If(11169),
      nf = If(11174),
      Ef = If(2884);
    const af = ff => (0, nf.j)(ff),
      df = ff => {
        const tf = ff.getBoundingClientRect();
        return {
          x: tf.left + tf.width / 2,
          y: tf.top + tf.height / 2
        }
      },
      sf = (ff, tf, If) => ({
        bubbles: !0,
        cancelable: !0,
        composed: !0,
        view: window,
        clientX: ff.x,
        clientY: ff.y,
        screenX: ff.x,
        screenY: ff.y,
        button: tf,
        buttons: If,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: !0
      }),
      Df = (ff, tf) => {
        (0, ef.f)(ff, tf)
      },
      zf = function(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const bf = 0 === If ? 1 : 2;
        Df(ff, new PointerEvent("pointerdown", sf(tf, If, bf))), Df(ff, new MouseEvent("mousedown", sf(tf, If, bf)))
      },
      uf = function(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        Df(ff, new PointerEvent("pointerup", sf(tf, If, 0))), Df(ff, new MouseEvent("mouseup", sf(tf, If, 0)))
      },
      Xf = function(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        zf(ff, tf, If), uf(ff, tf, If), Df(ff, 0 === If ? new MouseEvent("click", sf(tf, 0, 0)) : new MouseEvent("contextmenu", sf(tf, 2, 0)))
      },
      of = function(ff, tf, If) {
        let {
          leaveBelow: bf = null,
          enterBelow: ef = null
        } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        if (ff !== tf) {
          if (null !== ff && void 0 !== ff && ff.isConnected) {
            const ef = {
              ...sf(If, 0, 0),
              relatedTarget: tf
            };
            Df(ff, new PointerEvent("pointerout", ef)), Df(ff, new MouseEvent("mouseout", ef));
            const Lf = ff => !!tf && ff.contains(tf) || !!bf && ff.contains(bf);
            for (let tf = ff; tf && !Lf(tf); tf = tf.parentElement) Df(tf, new PointerEvent("pointerleave", {
              ...ef,
              bubbles: !1
            })), Df(tf, new MouseEvent("mouseleave", {
              ...ef,
              bubbles: !1
            }))
          }
          if (tf) {
            const bf = {
              ...sf(If, 0, 0),
              relatedTarget: ff
            };
            Df(tf, new PointerEvent("pointerover", bf)), Df(tf, new MouseEvent("mouseover", bf));
            const Lf = [],
              nf = tf => !(null === ff || void 0 === ff || !ff.isConnected) && tf.contains(ff) || !!ef && tf.contains(ef);
            for (let ff = tf; ff && !nf(ff); ff = ff.parentElement) Lf.push(ff);
            for (const ff of Lf.reverse()) Df(ff, new PointerEvent("pointerenter", {
              ...bf,
              bubbles: !1
            })), Df(ff, new MouseEvent("mouseenter", {
              ...bf,
              bubbles: !1
            }));
            Df(tf, new PointerEvent("pointermove", sf(If, 0, 0))), Df(tf, new MouseEvent("mousemove", sf(If, 0, 0)))
          }
        } else tf && (Df(tf, new PointerEvent("pointermove", sf(If, 0, 0))), Df(tf, new MouseEvent("mousemove", sf(If, 0, 0))))
      },
      Cf = ff => {
        bf.f.Os(Lf.f, ff)
      },
      wf = ff => {
        if (af(ff)) return void Cf(ff);
        const tf = ff.hasAttribute("data-pad-focusable") ? ff.querySelector("a[href]") : null,
          If = null !== tf && void 0 !== tf ? tf : ff;
        Xf(If, df(If))
      },
      Uf = ".Dropdown-root.is-open",
      Jf = ff => {
        const tf = ff.querySelector(".Dropdown-control");
        return wf(tf), tf
      },
      rf = ff => {
        var tf;
        const If = null !== (tf = ff.closest(Uf)) && void 0 !== tf ? tf : ff.querySelector(Uf);
        return If ? Jf(If) : null
      },
      Tf = ff => {
        for (const tf of document.querySelectorAll(Uf)) tf.contains(ff) || Jf(tf)
      },
      Of = ff => null !== ff.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
      kf = ff => {
        const tf = ff ? document.elementFromPoint(ff.x, ff.y) : null;
        return !(null === tf || void 0 === tf || !tf.closest("[data-pad-repeat]"))
      },
      Kf = ff => {
        var tf;
        return null !== (tf = [...ff.querySelectorAll("[data-pad-back]")].find(Ef.n)) && void 0 !== tf ? tf : null
      },
      lf = ff => {
        const tf = Kf(ff);
        return !!tf && (wf(tf), !0)
      },
      Bf = ff => {
        var tf, If, bf, ef;
        return null !== (tf = null !== (If = null !== (bf = ff.getAttribute("data-pad-key")) && void 0 !== bf ? bf : ff.getAttribute("href")) && void 0 !== If ? If : null === (ef = ff.querySelector("a[href]")) || void 0 === ef ? void 0 : ef.getAttribute("href")) && void 0 !== tf ? tf : null
      }
  },
  8808: (ff, tf, If) => {
    If.d(tf, {
      b: () => Lf,
      c: () => nf
    });
    var bf = If(77);
    const ef = new WeakMap,
      Lf = ff => {
        var tf;
        const If = ff.closest("[data-pad-slider]");
        return If && null !== (tf = ef.get(If)) && void 0 !== tf ? tf : null
      },
      nf = (ff, tf) => {
        const If = (0, bf.useRef)(tf);
        If.current = tf, (0, bf.useEffect)((() => {
          if (ff.current) return ((ff, tf) => (ef.set(ff, tf), () => {
            ef.get(ff) === tf && ef.delete(ff)
          }))(ff.current, {
            adjust: ff => {
              If.current.adjust(ff)
            },
            setFraction: ff => {
              If.current.setFraction(ff)
            },
            endDrag: () => {
              If.current.endDrag()
            }
          })
        }), [ff])
      }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);