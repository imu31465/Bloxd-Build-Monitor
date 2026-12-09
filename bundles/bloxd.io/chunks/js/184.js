export const id = 184;
export const ids = [184];
export const modules = {
  11207: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ne
    });
    var le = je(20),
      Me = je(1412),
      ae = je(7046),
      Re = je(1515);

    function ne(ee) {
      let {
        note: Qe
      } = ee;
      const {
        t: je
      } = (0, Me.F)(), {
        clientEscMenuOptions: ne
      } = (0, le.n)(["clientEscMenuOptions"]);
      return (0, Re.jsx)(ae.d, {
        label: je("touchSettings:actionButtons"),
        checked: ne.touchActionButtons,
        onClick: ee => {
          le.d.setClientEscMenuOptions({
            touchActionButtons: ee
          })
        },
        circleInfoText: je("touchSettings:actionButtonsInfo"),
        note: Qe
      })
    }
  },
  11194: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => bj,
      i: () => sj
    });
    var le = je(1412),
      Me = je(69),
      ae = je(2342),
      Re = je(2354),
      ne = je(1315),
      Ye = je.n(ne),
      re = je(1768),
      oe = je(20),
      Ke = je(117),
      ie = je(782),
      Ae = je(7046),
      we = je(3888),
      fe = je(918),
      Ne = je(2359),
      Pe = je(2366),
      me = je(11203),
      pe = je(11207),
      ce = je(439),
      ve = je(1515);
    const Se = {
      floating: "settingsMenu:joystickFloating",
      fixed_shown: "settingsMenu:joystickFixed",
      fixed_hidden: "settingsMenu:joystickHidden"
    };
    var he = je(1815),
      Ge = je(11213),
      Fe = je(3940),
      ge = je(4e3);
    var te = je(11222);
    var Be = je(1638),
      ze = je(11227),
      Le = je(1726),
      Te = je(1676),
      Ue = je(11232);

    function qe(ee) {
      let {
        className: Qe,
        keepPlace: je
      } = ee;
      return je ? (0, ve.jsx)("div", {
        className: Ye()(Qe, "Placeholder")
      }) : null
    }

    function Je(ee) {
      let {
        id: Qe,
        elements: je,
        actionButtons: Me,
        keyNames: ae,
        className: Re,
        keepPlace: ne,
        onHidden: Ye
      } = ee;
      const {
        t: oe
      } = (0, le.F)();
      if (!Ue.h[Qe].hide) return (0, ve.jsx)(qe, {
        className: Re,
        keepPlace: ne
      });
      const Ke = (0, Fe.w)(je, Qe);
      return (0, ve.jsx)(re.$, {
        className: Re,
        ariaLabel: oe(Ke ? "hudLayout:showElement" : "hudLayout:hideElement", {
          name: (0, Ue.B)(Qe, Me, oe, ae)
        }),
        pressed: !Ke,
        onClick: () => {
          Ye(Qe, !Ke)
        },
        children: (0, ve.jsx)(Te.e, {
          name: Ke ? "eye-slash" : "eye"
        })
      })
    }

    function We(ee) {
      let {
        id: Qe,
        elements: je,
        actionButtons: Me,
        keyNames: ae,
        className: Re,
        keepPlace: ne,
        onlyWhenMoved: Ye,
        locked: oe,
        onReset: Ke
      } = ee;
      const {
        t: ie
      } = (0, le.F)(), Ae = Ue.h[Qe], we = (0, Fe.J)(je[Qe]);
      return !Ae.move && !Ae.scale || Ye && we ? (0, ve.jsx)(qe, {
        className: Re,
        keepPlace: ne
      }) : (0, ve.jsx)(re.$, {
        className: Re,
        disabled: we || oe,
        ariaLabel: ie("hudLayout:resetElement", {
          name: (0, Ue.B)(Qe, Me, ie, ae)
        }),
        analyticsClick: {
          id: "hud_layout.reset_element",
          value: Qe
        },
        onClick: ee => {
          Ye && He(ee.currentTarget), Ke(Qe)
        },
        children: (0, ve.jsx)(Te.e, {
          name: "rotate-left"
        })
      })
    }

    function Ce(ee) {
      let {
        id: Qe,
        actionButtons: je,
        keyNames: Me,
        className: ae,
        keepPlace: Re,
        locked: ne,
        lockable: Ye,
        onLocked: oe
      } = ee;
      const {
        t: Ke
      } = (0, le.F)();
      return Ye || ne ? (0, ve.jsx)(re.$, {
        className: ae,
        ariaLabel: Ke(ne ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
          name: (0, Ue.B)(Qe, je, Ke, Me)
        }),
        pressed: ne,
        active: ne,
        analyticsClick: {
          id: "hud_layout.edit",
          value: `${ne?"unlock":"lock"}:${Qe}`
        },
        onClick: () => {
          oe(Qe, !ne)
        },
        children: (0, ve.jsx)(Te.e, {
          name: ne ? "lock" : "lock-open"
        })
      }) : (0, ve.jsx)(qe, {
        className: ae,
        keepPlace: Re
      })
    }

    function ye(ee) {
      let {
        className: Qe,
        open: je,
        name: Me,
        onToggle: ae
      } = ee;
      const {
        t: Re
      } = (0, le.F)();
      return (0, ve.jsx)(re.$, {
        className: Qe,
        ariaLabel: Re(je ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
          name: Me
        }),
        pressed: je,
        analyticsClick: {
          id: "hud_layout.children",
          value: je ? "close" : "open"
        },
        onClick: () => {
          ae(!je)
        },
        children: (0, ve.jsx)(Te.e, {
          name: je ? "angle-up" : "angle-down"
        })
      })
    }

    function Ie(ee, Qe) {
      var je;
      ee.contains(document.activeElement) && Qe.focus({
        preventScroll: !0
      }), null === (je = (0, Le.f)()) || void 0 === je || je.handOverPadFocus(ee, Qe)
    }

    function He(ee) {
      const Qe = ee.closest("[data-hud-row]"),
        je = null === Qe || void 0 === Qe ? void 0 : Qe.querySelector(".HudElementRowName");
      return !(!Qe || !je) && (Ie(Qe, je), !0)
    }
    const se = "button:not(:disabled), [role=button]:not([aria-disabled='true'])";

    function be(ee, Qe) {
      return "joystick" === ee && !Qe
    }

    function de() {
      const {
        t: ee
      } = (0, le.F)();
      return (0, ve.jsx)(re.$, {
        className: "HudFixJoystickButton",
        analyticsClick: {
          id: "hud_layout.fix_joystick"
        },
        onClick: ee => {
          const Qe = ee.currentTarget;
          if (!He(Qe)) {
            const ee = function(ee) {
              var Qe, je;
              const le = [ee.previousElementSibling, ee.nextElementSibling].find((ee => ee instanceof HTMLElement && ee.matches(se)));
              return null !== (Qe = null !== le && void 0 !== le ? le : null === (je = ee.closest(".HudLayoutSidePanel, .HudFullScreenToolbar")) || void 0 === je ? void 0 : je.querySelector(`:is(${se}):not(.HudFixJoystickButton)`)) && void 0 !== Qe ? Qe : null
            }(Qe);
            ee && Ie(Qe, ee)
          }
          oe.d.setClientEscMenuOptions({
            joystickMode: "fixed_shown"
          })
        },
        children: ee("hudLayout:fixJoystick")
      })
    }
    var ke = je(89),
      Oe = je(1504),
      Xe = je(4449),
      xe = je(4941),
      Ee = je(11239),
      Ve = je(11241),
      ue = je(3994),
      Ze = je(4005),
      De = je(5312),
      eQ = je(450),
      QQ = je(11249);
    const jQ = ee => ({
      [Ue.f]: ee
    });

    function lQ(ee) {
      let {
        id: Qe,
        slot: je,
        icon: le,
        label: ae,
        hidden: Re,
        className: ne,
        face: re
      } = ee;
      const oe = (0, Me.useRef)(null);
      return (0, Me.useLayoutEffect)((() => {
        re && oe.current && (0, QQ.s)(oe.current, re)
      }), [re]), (0, ve.jsxs)("div", {
        className: Ye()("TouchKeyHit", `TouchSlot${je}`, ne, {
          HudPreviewGhost: Re.has(Qe)
        }),
        ...jQ(Qe),
        children: [re && (0, ve.jsx)("div", {
          ref: oe,
          className: Ye()("TouchKey", {
            Labelled: re.classList.contains("Labelled")
          })
        }), !re && (0, ve.jsxs)("div", {
          className: Ye()("TouchKey", {
            Labelled: void 0 !== ae
          }),
          children: [le && (0, ve.jsx)(Te.e, {
            name: le
          }), void 0 !== ae && (0, ve.jsx)("span", {
            className: "TouchKeyLabel",
            children: ae
          })]
        })]
      })
    }

    function MQ(ee) {
      let {
        item: Qe,
        selected: je
      } = ee;
      const le = (0, Me.useRef)(null);
      return (0, Me.useLayoutEffect)((() => {
        le.current && (0, QQ.s)(le.current, Qe)
      }), [Qe]), (0, ve.jsx)("div", {
        ref: le,
        className: Ye()("InvenItem", {
          Selected: je
        })
      })
    }
    const aQ = {
        emotes: "face-smile",
        perspective: "video",
        scoreboard: "list",
        tasks: "bars",
        cosmetics: "shirt",
        invite: "user-plus",
        settings: "gear"
      },
      RQ = ee => void 0 === ee ? {} : {
        style: {
          "--parked": ee
        }
      };

    function nQ(ee) {
      let {
        id: Qe,
        hidden: je,
        parked: le,
        unslotted: Me = !1
      } = ee;
      return (0, ve.jsx)("div", {
        className: Ye()("TopRightIcon", Ze.m[Qe], {
          HudPreviewGhost: je.has(Qe),
          [ue.c]: void 0 !== le,
          [ue.g]: Me
        }),
        ...RQ(le),
        children: (0, ve.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          ...jQ(Qe),
          children: (0, ve.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, ve.jsx)(Te.e, {
              name: aQ[Qe]
            })
          })
        })
      })
    }

    function YQ(ee) {
      let {
        portraitPhone: Qe,
        icons: je,
        pinnedIcons: le,
        hidden: ae,
        moved: Re,
        trayState: ne
      } = ee;
      const re = Qe ? (0, ue.F)(je) : [],
        oe = je.filter((ee => "settings" === ee)),
        Ke = je.filter((ee => "settings" !== ee && !re.includes(ee))).reverse(),
        ie = re.length > 0 && "gone" === ne,
        Ae = [...oe, ...ie ? ["tray"] : [], ...Ke].filter((ee => "tray" === ee || ae.has(ee) && !Re.has(ee))),
        we = ee => {
          const Qe = Ae.indexOf(ee);
          return Qe < 0 ? void 0 : Qe
        },
        fe = (ee, Qe) => (0, ve.jsx)(nQ, {
          id: ee,
          hidden: ae,
          parked: Qe ? we(ee) : void 0,
          unslotted: Qe && ae.has(ee) && Re.has(ee)
        }, ee);
      return (0, ve.jsxs)("div", {
        className: Ye()("TopRightIcons TouchInGame", {
          Column: Qe
        }),
        children: [oe.map((ee => fe(ee, !0))), re.length > 0 && (0, ve.jsxs)("div", {
          className: Ye()("TopRightIcon TopRightTrayToggle Open", {
            [ue.c]: ie
          }),
          ...RQ(we("tray")),
          children: [(0, ve.jsx)("div", {
            className: Ye()("UiItemIcon SmallTextBold", {
              HudPreviewGhost: "filled" !== ne
            }),
            children: (0, ve.jsx)("div", {
              className: "ScaleOnHover",
              children: (0, ve.jsx)(Te.e, {
                name: "ellipsis"
              })
            })
          }), (0, ve.jsx)("div", {
            className: "TopRightTray",
            children: re.map((ee => fe(ee, !1)))
          })]
        }), Ke.map((ee => (0, ve.jsxs)(Me.Fragment, {
          children: ["perspective" === ee && null !== le.rightOfCamera && (0, ve.jsx)(rQ, {
            icon: le.rightOfCamera
          }), fe(ee, !0)]
        }, ee))), null !== le.leftEnd && (0, ve.jsx)(rQ, {
          icon: le.leftEnd
        })]
      })
    }

    function rQ(ee) {
      let {
        icon: Qe
      } = ee;
      return (0, ve.jsx)("div", {
        className: "TopRightIcon",
        children: (0, ve.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          children: (0, ve.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, ve.jsx)(Te.e, {
              name: Qe
            })
          })
        })
      })
    }

    function oQ(ee) {
      let {
        next: Qe,
        hidden: je
      } = ee;
      return (0, ve.jsx)("div", {
        className: Ye()("HotBarArrow", Qe ? "Next" : "Previous", {
          HudPreviewGhost: je
        }),
        ...jQ("arrows"),
        children: (0, ve.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          children: (0, ve.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, ve.jsx)(Te.e, {
              name: Qe ? "caret-right" : "caret-left"
            })
          })
        })
      })
    }

    function KQ() {
      return (0, ve.jsx)("div", {
        className: "SocialBarContainer",
        children: (0, ve.jsx)("div", {
          className: "SocialBarOuter",
          children: (0, ve.jsx)("div", {
            className: "SocialBar",
            children: (0, ve.jsx)("div", {
              className: "CondensedSocialBarInner",
              children: (0, ve.jsx)("div", {
                className: "CondensedSectionsContainer",
                children: (0, ve.jsxs)("div", {
                  className: "CondensedSections",
                  children: [(0, ve.jsxs)("div", {
                    className: "CondensedSection CondensedSectionFriendRequests",
                    children: [(0, ve.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, ve.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, ve.jsx)(Te.e, {
                        name: "user-clock"
                      })
                    })]
                  }), (0, ve.jsx)("div", {
                    className: "SocialBarDividerContainer",
                    children: (0, ve.jsx)("div", {
                      className: "SocialBarDivider"
                    })
                  }), (0, ve.jsxs)("div", {
                    className: "CondensedSection CondensedSectionOnlineFriends",
                    children: [(0, ve.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, ve.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, ve.jsx)(Te.e, {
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
    const iQ = [{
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

    function AQ(ee) {
      let {
        ghost: Qe
      } = ee;
      const {
        t: je
      } = (0, le.F)();
      return (0, ve.jsx)("div", {
        className: Ye()("EffectInfosWrapper", {
          HudPreviewGhost: Qe
        }),
        ...jQ("effects"),
        children: iQ.map((ee => {
          let {
            icon: Qe,
            labelKey: le,
            level: Me,
            leftMs: ae
          } = ee;
          return (0, ve.jsxs)("div", {
            className: "EffectInfo",
            children: [(0, ve.jsx)("span", {
              className: "EffectInfoIcon HudPreviewEffectIcon",
              children: (0, ve.jsx)(Te.e, {
                name: Qe
              })
            }), (0, ve.jsxs)("div", {
              className: Ye()("EffectInfoRightSide", {
                Untimed: null === ae
              }),
              children: [(0, ve.jsxs)("div", {
                className: "EffectInfoNameWrapper",
                children: [(0, ve.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: je(le)
                }), Me > 1 && (0, ve.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: (0, eQ.T)(Me)
                })]
              }), null !== ae && (0, ve.jsx)("div", {
                className: "EffectInfoDuration SmallTextLight",
                children: (0, eQ.mb)(ae)
              })]
            })]
          }, le)
        }))
      })
    }
    const wQ = {
        J: "JumpKey",
        C: "CrouchKey"
      },
      fQ = {
        P: {
          icon: "crosshairs",
          labelKey: "touchKeys:scope"
        },
        X: {
          icon: "feather-pointed",
          labelKey: "touchKeys:fly"
        }
      },
      NQ = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      PQ = {
        0: "swords",
        1: "hammer",
        2: "cube",
        3: "cubes",
        5: "cookie"
      };

    function mQ(ee) {
      let {
        presence: Qe,
        portraitPhone: je,
        hidden: Me,
        actionButtons: ae,
        joystickFixed: Re,
        keysAbove: ne,
        auraBar: re,
        trayState: oe,
        moved: ie
      } = ee;
      const {
        t: Ae
      } = (0, le.F)(), {
        faces: we,
        items: fe
      } = Qe, Ne = ee => ({
        HudPreviewGhost: (0, Ue.O)(ee).some((ee => Me.has(ee)))
      });
      return (0, ve.jsxs)("div", {
        className: "InGameUi HudPreviewInGameUi",
        children: [(0, ve.jsx)("div", {
          className: "InGameHeaderContainer Touchscreen",
          children: (0, ve.jsxs)("div", {
            className: "InGameHeader",
            children: [(0, ve.jsx)("div", {
              className: "InGameHeaderLogo",
              children: "bloxd.io"
            }), (0, ve.jsx)("div", {
              className: "InGameHeaderSpacer"
            }), (0, ve.jsx)("div", {
              className: "InGameHeaderGameName",
              children: Ae("hudLayout:previewGameName")
            })]
          })
        }), (0, ve.jsx)("div", {
          className: "TopLeftElements",
          children: (0, ve.jsx)("div", {
            className: "InGameHeaderAndChat",
            children: (0, ve.jsxs)("div", {
              className: "Chat",
              children: [(0, ve.jsx)("div", {
                className: "ChatMessages HideScrollbar",
                children: [Ae("hudLayout:previewChatLine"), Ae("hudLayout:previewChatJoined", {
                  name: "Arthur"
                }), Ae("hudLayout:previewChatJoined", {
                  name: "Alex"
                })].map((ee => (0, ve.jsx)("div", {
                  className: "MessageWrapper",
                  children: (0, ve.jsx)("div", {
                    className: "TextFromServer",
                    children: (0, ve.jsx)("div", {
                      className: "IndividualText",
                      children: ee
                    })
                  })
                }, ee)))
              }), (0, ve.jsxs)("div", {
                className: "ChatIcons",
                children: [(0, ve.jsx)("button", {
                  type: "button",
                  tabIndex: -1,
                  className: Ye()("ChatIconWrapper SmallTextLight", Ne("chat")),
                  ...jQ("chat"),
                  children: (0, ve.jsx)(Te.e, {
                    name: "comment-dots",
                    className: "ChatIcon"
                  })
                }), (0, ve.jsx)("div", {
                  className: "QuickChat",
                  children: (0, ve.jsx)("button", {
                    type: "button",
                    tabIndex: -1,
                    className: Ye()("QuickChatIconWrapper SmallTextLight", Ne("quickChat")),
                    ...jQ("quickChat"),
                    children: (0, ve.jsx)(Te.e, {
                      name: "comment-smile",
                      className: "QuickChatIcon"
                    })
                  })
                })]
              })]
            })
          })
        }), (0, ve.jsx)("div", {
          className: "RightElements RightElementsTouchscreen",
          children: (0, ve.jsxs)("div", {
            className: "TopRightElements",
            children: [(0, ve.jsx)("div", {
              className: "TopRightElementsLeft",
              children: (0, ve.jsx)("div", {
                className: "TopRightIconsContainer",
                ...jQ("menu"),
                children: (0, ve.jsx)(YQ, {
                  portraitPhone: je,
                  icons: Qe.rowIcons,
                  pinnedIcons: Qe.pinnedIcons,
                  hidden: Me,
                  trayState: oe,
                  moved: ie
                })
              })
            }), Ke.featureFlags.useSocialFeatures && (0, ve.jsx)("div", {
              className: "TopRightElementsRight",
              children: (0, ve.jsx)(KQ, {})
            })]
          })
        }), (0, ve.jsx)("div", {
          className: "HudPreviewCrosshair"
        }), (0, ve.jsx)("div", {
          className: "TouchInteractHit HudPreviewInteract",
          children: (0, ve.jsxs)("div", {
            className: "TouchInteractKey",
            ...jQ("interact"),
            children: [(0, ve.jsx)("div", {
              className: "TouchInteractIcon",
              children: (0, ve.jsx)(Te.e, {
                name: "hand-back-point-up"
              })
            }), (0, ve.jsx)("div", {
              children: Ae("hudLayout:previewInteract")
            })]
          })
        }), (0, ve.jsx)("div", {
          className: "BottomCentre",
          children: (0, ve.jsxs)("div", {
            className: "BottomElements",
            children: [(0, ve.jsx)("div", {
              className: "BottomLeftElements Touch",
              children: (0, ve.jsx)(AQ, {
                ghost: Me.has("effects")
              })
            }), (0, ve.jsxs)("div", {
              className: "BottomMiddleElements",
              children: [(0, ve.jsx)("div", {
                className: "BottomScreenStatBarList",
                ...jQ("hotbar"),
                children: (0, ve.jsx)("div", {
                  className: "BottomScreenStatBarWrapper",
                  children: (0, ve.jsxs)("div", {
                    className: "BottomScreenStatBarBackground",
                    children: [(0, ve.jsx)("div", {
                      className: "BottomScreenStatBar HealthBar",
                      style: {
                        transform: "scaleX(0.8)",
                        transformOrigin: "left center"
                      }
                    }), (0, ve.jsxs)("div", {
                      className: "BottomScreenStatBarText SmallTextBold",
                      children: [(0, ve.jsx)(Te.e, {
                        name: "heart"
                      }), " 80/100"]
                    })]
                  })
                })
              }), re && (0, ve.jsxs)("div", {
                className: "AuraBarWrapper",
                children: [(0, ve.jsxs)("div", {
                  className: "AuraBarLabel SmallTextBold",
                  children: [(0, ve.jsx)("img", {
                    className: "AuraBarLabelImage",
                    src: (0, De.f)("glint"),
                    alt: ""
                  }), (0, ve.jsx)("div", {
                    className: "AuraBarLabelText",
                    children: "0"
                  })]
                }), (0, ve.jsx)("div", {
                  className: "AuraBar",
                  children: (0, ve.jsx)("div", {
                    className: "AuraBarBackground",
                    style: {
                      width: "40%"
                    }
                  })
                })]
              }), (0, ve.jsx)("div", {
                className: "HotBarRow",
                children: (0, ve.jsx)("div", {
                  className: Ye()("HotBarContainer Touch", {
                    KeysAbove: ne
                  }),
                  children: (0, ve.jsxs)("div", {
                    className: "HotBar",
                    ...jQ("hotbar"),
                    children: [(0, ve.jsxs)("div", {
                      className: Ye()("TouchInventoryKeys", {
                        NoAuraBar: !re
                      }),
                      children: [(0, ve.jsx)("div", {
                        className: Ye()("TouchInventoryKey ShopKey", Ne("shop"), {
                          Hidden: !Qe.shop
                        }),
                        ...jQ("shop"),
                        children: (0, ve.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, ve.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, ve.jsx)(Te.e, {
                              name: "cart-shopping"
                            })
                          })
                        })
                      }), (0, ve.jsx)("div", {
                        className: Ye()("TouchInventoryKey BagKey", Ne("bag"), {
                          Hidden: !Qe.bag
                        }),
                        ...jQ("bag"),
                        children: (0, ve.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, ve.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, ve.jsx)(Te.e, {
                              name: "backpack"
                            })
                          })
                        })
                      })]
                    }), (0, ve.jsx)(oQ, {
                      next: !1,
                      hidden: Me.has("arrows")
                    }), (0, ve.jsxs)("div", {
                      className: "HotBarGameItemsContainer",
                      children: [null !== fe && fe.map(((ee, Qe) => (0, ve.jsx)(MQ, {
                        item: ee,
                        selected: ee.classList.contains("Selected")
                      }, Qe))), null === fe && NQ.map((ee => {
                        const Qe = PQ[ee];
                        return (0, ve.jsx)("div", {
                          className: Ye()("InvenItem", {
                            Selected: 0 === ee
                          }),
                          children: Qe && (0, ve.jsx)("div", {
                            className: "HudPreviewItem",
                            children: (0, ve.jsx)(Te.e, {
                              name: Qe
                            })
                          })
                        }, ee)
                      }))]
                    }), (0, ve.jsx)(oQ, {
                      next: !0,
                      hidden: Me.has("arrows")
                    })]
                  })
                })
              })]
            }), (0, ve.jsx)("div", {
              className: "BottomRightElements",
              children: (0, ve.jsxs)("div", {
                className: "TouchComponentsButtons",
                children: [null !== we && QQ.l.map((ee => {
                  const Qe = we[ee];
                  return !Qe && "U" === ee && ae && we.A ? (0, ve.jsx)(lQ, {
                    id: "use",
                    slot: ee,
                    icon: "hand-back-point-up",
                    className: "HudPreviewContextSlot",
                    hidden: Me
                  }, ee) : Qe && (0, ve.jsx)(lQ, {
                    id: QQ.h[ee],
                    slot: ee,
                    face: Qe,
                    className: wQ[ee],
                    hidden: Me
                  }, ee)
                })), (0, QQ.w)(Qe, ae).map((ee => (0, ve.jsx)(lQ, {
                  id: QQ.h[ee],
                  slot: ee,
                  icon: fQ[ee].icon,
                  label: Ae(fQ[ee].labelKey),
                  className: "HudPreviewContextSlot",
                  hidden: Me
                }, ee))), null === we && (0, ve.jsxs)(ve.Fragment, {
                  children: [(0, ve.jsx)(lQ, {
                    id: "jump",
                    slot: "J",
                    icon: "arrow-up-from-line",
                    className: "JumpKey",
                    hidden: Me
                  }), (0, ve.jsx)(lQ, {
                    id: "crouch",
                    slot: "C",
                    icon: "arrow-down-to-line",
                    className: "CrouchKey",
                    hidden: Me
                  }), ae && (0, ve.jsxs)(ve.Fragment, {
                    children: [(0, ve.jsx)(lQ, {
                      id: "attack",
                      slot: "A",
                      icon: "swords",
                      hidden: Me
                    }), (0, ve.jsx)(lQ, {
                      id: "use",
                      slot: "U",
                      icon: "hand-back-point-up",
                      hidden: Me
                    })]
                  }), (0, QQ.o)(ae).map((ee => (0, ve.jsx)(lQ, {
                    id: QQ.h[ee],
                    slot: ee,
                    icon: fQ[ee].icon,
                    label: Ae(fQ[ee].labelKey),
                    hidden: Me
                  }, ee))), (0, ve.jsx)(lQ, {
                    id: "game",
                    slot: "G",
                    icon: "bolt",
                    hidden: Me
                  }), (0, ve.jsx)(lQ, {
                    id: "zoom",
                    slot: "Z",
                    icon: "magnifying-glass-plus",
                    hidden: Me
                  }), (0, ve.jsx)(lQ, {
                    id: "drop",
                    slot: "D",
                    icon: "hand-holding-box",
                    hidden: Me
                  })]
                })]
              })
            })]
          })
        }), (0, ve.jsxs)("div", {
          className: "TouchMovementWrapper",
          children: [(0, ve.jsx)("div", {
            className: "JoystickZone HudPreviewJoystickZone",
            children: (0, ve.jsxs)("div", {
              className: Ye()("Joystick Resting HudPreviewJoystick", {
                Floating: !Re
              }),
              ...jQ("joystick"),
              children: [(0, ve.jsx)("div", {
                className: "JoystickBase"
              }), (0, ve.jsx)("div", {
                className: "JoystickKnob"
              })]
            })
          }), Qe.sprint && (0, ve.jsx)("div", {
            className: Ye()("TouchSprintHit", Ne("sprint"), {
              AtHome: !Re
            }),
            ...jQ("sprint"),
            children: (0, ve.jsx)("div", {
              className: "TouchKey TouchSprintKey Lit",
              children: (0, ve.jsx)(Te.e, {
                name: "person-running"
              })
            })
          })]
        })]
      })
    }

    function pQ() {
      const [ee, Qe] = (0, Me.useState)({}), je = (0, Me.useCallback)((ee => {
        Qe((Qe => [...new Set([...Object.keys(Qe), ...Object.keys(ee)])].every((je => Qe[je] === ee[je])) ? Qe : ee))
      }), []);
      return [ee, je]
    }
    const cQ = .05;

    function vQ(ee) {
      var Qe;
      let {
        selected: je,
        layout: Me,
        actionButtons: ae,
        keyNames: Re,
        overlaps: ne,
        scaleCaps: oe,
        joystickFixed: Ke,
        onScale: ie,
        onHidden: Ae,
        onReset: we,
        locked: fe,
        lockable: Ne,
        onLocked: Pe,
        extra: me
      } = ee;
      const {
        t: pe
      } = (0, le.F)(), ce = je ? Ue.h[je] : null, Se = null !== je && fe.has(je), he = je ? (0, Fe.F)(Me.hudElements, je)[2] : 1, Ge = null !== (Qe = je && oe[je]) && void 0 !== Qe ? Qe : Fe.j, ge = ee => {
        je && ie(je, Math.min(Ge, Math.round(100 * (he + .1 * ee)) / 100))
      };
      return (0, ve.jsxs)(ve.Fragment, {
        children: [(0, ve.jsxs)("div", {
          className: Ye()("HudQuickName SmallTextBold", {
            Overlap: ne.length > 0
          }),
          children: [ne.length > 0 && (0, ve.jsx)(Te.e, {
            name: "triangle-exclamation"
          }), ce ? (0, Ue.B)(ce.id, ae, pe, Re) : pe("hudLayout:fullScreenHint"), ne.length > 0 && (0, ve.jsx)("span", {
            className: "HudQuickOverlap",
            children: pe("hudLayout:overlapsShort", {
              names: (0, Ue.y)(ne, ae, pe, Re)
            })
          })]
        }), (null === ce || void 0 === ce ? void 0 : ce.scale) && (0, ve.jsxs)("div", {
          className: "HudQuickSize",
          children: [(0, ve.jsx)(re.$, {
            disabled: Se || he <= Fe.k,
            ariaLabel: pe("hudLayout:smaller"),
            onClick: () => {
              ge(-1)
            },
            children: (0, ve.jsx)(Te.e, {
              name: "minus"
            })
          }), (0, ve.jsx)("span", {
            className: "HudQuickSizeValue",
            children: `${Math.round(100*he)}%`
          }), (0, ve.jsx)(re.$, {
            disabled: Se || he >= Ge,
            ariaLabel: pe("hudLayout:larger"),
            onClick: () => {
              ge(1)
            },
            children: (0, ve.jsx)(Te.e, {
              name: "plus"
            })
          })]
        }), (ce || me) && (0, ve.jsxs)("div", {
          className: "HudQuickActions",
          children: [ce && (0, ve.jsxs)(ve.Fragment, {
            children: [(0, ve.jsx)(Ce, {
              id: ce.id,
              actionButtons: ae,
              keyNames: Re,
              locked: Se,
              lockable: Ne(ce.id),
              onLocked: Pe
            }), (0, ve.jsx)(Je, {
              id: ce.id,
              elements: Me.hudElements,
              actionButtons: ae,
              keyNames: Re,
              onHidden: Ae
            }), (0, ve.jsx)(We, {
              id: ce.id,
              elements: Me.hudElements,
              actionButtons: ae,
              keyNames: Re,
              locked: Se,
              onReset: we
            }), be(ce.id, Ke) && (0, ve.jsx)(de, {})]
          }), me]
        })]
      })
    }
    var SQ = je(1329),
      hQ = je(5994);
    const GQ = "HudPreviewDoc",
      FQ = {
        hotbar: "TouchHotbar",
        keysAbove: "TouchHotbarKeysAbove",
        hasShop: "TouchHotbarHasShop",
        hasBag: "TouchHotbarHasBag"
      },
      gQ = new Set([GQ, ...Object.values(FQ)]),
      tQ = new Set(Fe.z.map(Ze.w)),
      BQ = new Set(Ze.g),
      zQ = 'style, link[rel="stylesheet"]';

    function LQ(ee, Qe, je, le) {
      const Me = new Map,
        ae = new Set,
        Re = new URL(ee.baseURI).origin,
        ne = Qe => {
          var je;
          if ("LINK" !== Qe.nodeName) return !0;
          const le = null === (je = Qe.getAttribute("href")) || void 0 === je ? void 0 : je.trim();
          if (!le) return !1;
          try {
            return new URL(le, ee.baseURI).origin === Re
          } catch {
            return !1
          }
        };
      let Ye = null;
      const re = () => {
          Ye !== (0 === ae.size) && (Ye = 0 === ae.size, null === le || void 0 === le || le(Ye))
        },
        oe = ee => {
          const Qe = ee.cloneNode(!0);
          if ("LINK" === Qe.tagName) {
            ae.add(Qe);
            const ee = () => {
              ae.delete(Qe), re()
            };
            Qe.addEventListener("load", ee), Qe.addEventListener("error", ee), je && Qe.addEventListener("load", je)
          }
          return Qe
        },
        Ke = () => {
          const le = function(ee) {
              const Qe = [...ee.body.children].filter((ee => ee.matches(zQ)));
              return [...ee.head.querySelectorAll(zQ), ...Qe]
            }(ee).filter(ne),
            Re = new Set(le);
          for (const [ee, Qe] of Me) Re.has(ee) || (Qe.remove(), Me.delete(ee), ae.delete(Qe));
          let Ye = null;
          for (let ee = le.length - 1; ee >= 0; ee--) {
            const ae = le[ee];
            let Re = Me.get(ae);
            Re ? "STYLE" === ae.tagName && Re.textContent !== ae.textContent && (Re.textContent = ae.textContent, null === je || void 0 === je || je()) : (Re = oe(ae), Me.set(ae, Re), Qe.head.insertBefore(Re, Ye)), Ye = Re
          }
          re()
        };
      Ke();
      const ie = new MutationObserver(Ke);
      return ie.observe(ee.head, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), ie.observe(ee.body, {
        childList: !0
      }), () => {
        ie.disconnect()
      }
    }

    function TQ(ee, Qe, je) {
      let {
        keysAbove: le
      } = je;
      const Me = [...ee.documentElement.classList].filter((ee => !gQ.has(ee) && !BQ.has(ee))),
        ae = [...Qe.documentElement.classList].filter((ee => BQ.has(ee))),
        Re = [GQ, FQ.hotbar, FQ.hasShop, FQ.hasBag];
      le && Re.push(FQ.keysAbove), Qe.documentElement.className = [...Me, ...Re, ...ae].join(" ")
    }
    const UQ = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"];

    function qQ(ee, Qe, je, le, Me) {
      const ae = (0, Fe.C)(je, le, "joystick"),
        Re = (0, Ze.y)((0, Ze.J)(je, le, Me), le),
        ne = Re.classes.filter((ee => !tQ.has(ee))),
        Ye = Qe.documentElement,
        re = je.hudLayouts[le].hudSafe,
        oe = (0, Ze.D)(re, window.innerWidth, window.innerHeight, JQ(), re ? (0, Ze.L)(Qe) : 0);
      (0, Ze.P)({
        ...Re,
        classes: ne
      }, {
        vars: Ye,
        safe: Ye,
        classes: Ye
      }), Ye.style.setProperty("--preview-joystick-shift-left", `${oe[3]}px`), Ye.style.setProperty("--preview-joystick-shift-bottom", `${oe[2]}px`), Ye.style.setProperty("--preview-joystick-scale", String(ae[2])), (0, hQ.h)(Ye, Qe, je, le);
      for (const Ke of UQ) Ye.style.setProperty(Ke, ee.documentElement.style.getPropertyValue(Ke) || "0px")
    }

    function JQ() {
      return (0, Ze.F)(oe.d.get("notchSize"), window.innerWidth, window.innerHeight)
    }

    function WQ(ee) {
      return (0, Ze.s)(JQ(), (0, Ze.L)(ee))
    }

    function CQ(ee, Qe, je) {
      const le = ee.documentElement.style,
        Me = (0, Ze.E)(Qe),
        ae = le.getPropertyValue(Me);
      try {
        return je((ee => {
          le.setProperty(Me, String(ee))
        }))
      } finally {
        "" === ae ? le.removeProperty(Me) : le.setProperty(Me, ae)
      }
    }

    function yQ(ee, Qe) {
      const [je, le] = CQ(ee, "hotbar", (Qe => {
        const je = je => {
          var le, Me;
          return Qe(je), null !== (le = null === (Me = ee.querySelector(".HotBarGameItemsContainer")) || void 0 === Me ? void 0 : Me.getBoundingClientRect().width) && void 0 !== le ? le : 0
        };
        return [je(1), je(Fe.j)]
      }));
      return je <= 0 ? Fe.j : Math.min(Fe.j, Math.max(1, Math.floor(le / je / Qe + 1e-6) * Qe))
    }
    const IQ = 3,
      HQ = .5,
      sQ = ee => ee.right - ee.left;
    const bQ = (ee, Qe) => Math.abs((0, Ee.c)(ee).x - (0, Ee.c)(Qe).x) + Math.abs((0, Ee.c)(ee).y - (0, Ee.c)(Qe).y) + Math.abs(sQ(ee) - sQ(Qe));

    function dQ(ee, Qe, je, le, Me) {
      let {
        canKeep: ae = () => !0,
        passes: Re = IQ,
        before: ne
      } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
      const Ye = Qe.hudLayouts[je].hudLocked.filter(ae);
      if (0 === Ye.length) return Qe;
      const re = [...Ue.e].filter((le => !Ye.includes(le) && (0, Fe.C)(ee, je, le).join() === (0, Fe.C)(Qe, je, le).join())),
        oe = ee => {
          const Qe = (0, Ee.L)(re.flatMap((Qe => ee[Qe] ? [ee[Qe]] : [])));
          return {
            ...ee,
            cluster: null !== Qe && void 0 !== Qe ? Qe : void 0
          }
        };
      let Ke = null;
      const ie = ee => {
          Ke = ee;
          const Qe = Me(ee);
          return Qe && {
            ...Qe,
            boxes: oe(Qe.boxes)
          }
        },
        Ae = ne ? {
          ...ne,
          boxes: oe(ne.boxes)
        } : ie(ee),
        we = Ae && ie(Qe);
      if (!Ae || !we) return Qe;
      const fe = Ae.boxes;
      let Ne = we.boxes;
      const Pe = Ae.keysAbove !== we.keysAbove,
        me = Pe || Boolean(Ae.shopAlone) !== Boolean(we.shopAlone),
        pe = new Set(Ye.filter((ee => !(0, Ue.F)(ee) || !("bag" === ee ? Pe : me))));
      let ce = Qe;
      for (let he = 0; he < Re && pe.size > 0; he++) {
        var ve, Se;
        const ee = new Map;
        for (const Qe of pe) {
          const Me = fe[Qe],
            ae = Ne[Qe],
            Re = Me && ae ? kQ(Qe, (0, Fe.C)(ce, je, Qe), Me, ae, le) : null;
          Re ? ee.set(Qe, Re) : pe.delete(Qe)
        }
        if (0 === ee.size) break;
        let Me = ce;
        for (const [Qe, le] of ee) Me = (0, Fe.gb)(Me, je, Qe, le);
        const ae = null === (ve = ie(Me)) || void 0 === ve ? void 0 : ve.boxes;
        if (!ae) return Qe;
        let Re = ce;
        for (const [Qe, le] of ee) {
          const ee = ae[Qe];
          ee && bQ(fe[Qe], ee) < bQ(fe[Qe], Ne[Qe]) - HQ ? Re = (0, Fe.gb)(Re, je, Qe, le) : pe.delete(Qe)
        }
        if (Re === ce) break;
        const ne = [...ee.keys()].every((ee => pe.has(ee)));
        ce = ne ? Me : Re;
        const Ye = ne ? ae : null === (Se = ie(ce)) || void 0 === Se ? void 0 : Se.boxes;
        if (!Ye) return Qe;
        Ne = Ye
      }
      return Ke !== ce && Me(ce), ce
    }

    function kQ(ee, Qe, je, le, Me) {
      let [ae, Re, ne] = Qe;
      const Ye = Fe.x[ee],
        re = {};
      Ye.scale && sQ(le) > 0 && Math.abs(sQ(je) - sQ(le)) > HQ && (re.scale = Math.max(Fe.k, Math.min(Fe.j, ne * sQ(je) / sQ(le))));
      const oe = (0, Ee.c)(je).x - (0, Ee.c)(le).x,
        Ke = (0, Ee.c)(je).y - (0, Ee.c)(le).y;
      return Ye.move && (Math.abs(oe) > HQ || Math.abs(Ke) > HQ) && (re.dx = ae + oe / Me.width, re.dy = Re + Ke / Me.height), void 0 === re.scale && void 0 === re.dx ? null : re
    }
    let OQ = 0;

    function XQ() {
      return OQ > 0
    }
    const xQ = ee => 0 === ee.dx && 0 === ee.dy,
      EQ = .001,
      VQ = ee => Math.abs(ee.dx) >= 5e-4 || Math.abs(ee.dy) >= 5e-4 ? ee : {
        dx: ee.dx,
        dy: ee.dy < 0 ? -.001 : EQ
      };

    function uQ(ee) {
      let {
        preview: Qe,
        stageRef: je,
        ringRef: le,
        centreLineRef: ae,
        snapCentre: Re,
        ready: ne,
        measure: Ye,
        k: re,
        viewport: oe,
        boxes: Ke,
        pieces: ie,
        selected: Ae,
        insets: we,
        layout: fe,
        canMove: Ne,
        onSelect: Pe,
        onMove: me
      } = ee;
      const pe = (0, Me.useRef)(null),
        ce = (0, Me.useCallback)((() => null !== pe.current), []),
        ve = (ee, Qe) => {
          if (!Qe) return null;
          const je = (0, Ee.c)(ee.origin),
            le = (0, Ee.c)(Qe),
            Me = (ee.to.dx - ee.from.dx) * oe.width,
            ae = (ee.to.dy - ee.from.dy) * oe.height,
            Re = Qe.right - Qe.left,
            ne = Qe.bottom - Qe.top;
          return {
            skew: {
              x: le.x - je.x - Me,
              y: le.y - je.y - ae
            },
            box: {
              left: je.x - Re / 2,
              top: je.y - ne / 2,
              right: je.x + Re / 2,
              bottom: je.y + ne / 2
            }
          }
        },
        Se = (ee, je) => {
          var Me;
          const Re = pe.current;
          if (!Re || Re.pointerId !== ee.pointerId) return;
          pe.current = null, null === (Me = ae.current) || void 0 === Me || Me.classList.remove("Shown", "Snapped");
          const ne = le.current;
          if (ne && null !== Re.ringStyle && ne.setAttribute("style", Re.ringStyle), je && Re.moved) {
            const ee = xQ(Re.to) ? null : Ye(Re.id),
              Qe = ee ? (0, Ee.H)(ee, (0, Ee.F)(oe.width, oe.height, we)) : {
                x: 0,
                y: 0
              },
              je = {
                dx: Re.to.dx + Qe.x / oe.width,
                dy: Re.to.dy + Qe.y / oe.height
              },
              le = xQ(Re.to) ? je : VQ(je);
            me(Re.id, le.dx, le.dy)
          } else Qe(Re.id, null), je && Re.tapPick && Pe(Re.tapPick)
        };
      return {
        busy: ce,
        handlers: {
          onPointerDown: ee => {
            var Qe;
            if (!ne || pe.current || !ee.target.closest(".HudPreviewHandle")) return;
            const le = je.current.getBoundingClientRect(),
              Me = {
                x: (ee.clientX - le.left) / re,
                y: (ee.clientY - le.top) / re
              },
              ae = (0, Ee.A)(Me, ie, 40 / re),
              Re = null !== Ae ? Ue.r.get(Ae) : void 0,
              Ye = void 0 !== Re && null !== (0, Ee.A)(Me, ie.filter((ee => {
                let {
                  id: Qe
                } = ee;
                return Re.has(Qe)
              })), 40 / re),
              oe = "menu" === Ae && void 0 !== Ke.menu && (0, Ee.g)(Ke.menu, Me) && ("menu" === ae || null !== ae && (0, ue.y)(ae, fe.hudElements[ae])),
              we = Ye ? Ae : oe ? "menu" : null,
              me = null !== we,
              ce = null !== we && void 0 !== we ? we : ae;
            if (!ce) return;
            if (function(ee) {
                OQ++;
                const Qe = je => {
                  je.pointerId === ee && (OQ = Math.max(0, OQ - 1), window.removeEventListener("pointerup", Qe, !0), window.removeEventListener("pointercancel", Qe, !0))
                };
                window.addEventListener("pointerup", Qe, !0), window.addEventListener("pointercancel", Qe, !0)
              }(ee.pointerId), !Ne(ce)) return void Pe(me && ae ? ae : ce);
            Pe(ce);
            const [ve, Se] = null !== (Qe = fe.hudElements[ce]) && void 0 !== Qe ? Qe : [0, 0], he = {
              dx: ve,
              dy: Se
            }, Ge = {
              skew: {
                x: 0,
                y: 0
              },
              box: Ke[ce]
            };
            pe.current = {
              id: ce,
              pointerId: ee.pointerId,
              startX: ee.clientX,
              startY: ee.clientY,
              origin: Ke[ce],
              from: he,
              to: he,
              moved: !1,
              home: xQ(he) ? {
                centre: (0, Ee.c)(Ke[ce]),
                anchor: Ge
              } : null,
              away: xQ(he) ? null : Ge,
              anchor: Ge,
              ringStyle: null,
              tapPick: me ? ae : null
            }, ee.currentTarget.setPointerCapture(ee.pointerId)
          },
          onPointerMove: ee => {
            const je = pe.current;
            if (!je || je.pointerId !== ee.pointerId) return;
            const Me = ee.clientX - je.startX,
              ne = ee.clientY - je.startY;
            if (!je.moved && Math.hypot(Me, ne) < 5) return;
            const Ke = !je.moved;
            var ie, Ae;
            (je.moved = !0, Ke) && (je.ringStyle = null !== (ie = null === (Ae = le.current) || void 0 === Ae ? void 0 : Ae.getAttribute("style")) && void 0 !== ie ? ie : null);
            const fe = (0, Ee.F)(oe.width, oe.height, we);
            if (!je.home) {
              var Ne;
              je.to = {
                dx: 0,
                dy: 0
              }, Qe(je.id, je.to);
              const ee = Ye(je.id),
                le = null !== (Ne = ve(je, ee)) && void 0 !== Ne ? Ne : {
                  skew: {
                    x: 0,
                    y: 0
                  },
                  box: je.origin
                },
                Me = (0, Ee.c)(je.origin);
              je.home = {
                centre: ee ? (0, Ee.c)(ee) : {
                  x: Me.x - je.from.dx * oe.width,
                  y: Me.y - je.from.dy * oe.height
                },
                anchor: le
              }
            }
            const Pe = je.home;
            let me = !1;
            const ce = ee => {
                me = !1;
                let le = (0, Ee.p)(ee.box, Me / re, ne / re, fe);
                const ae = oe.width / 2;
                if (Re && Math.abs((0, Ee.c)(je.origin).x + le.x - ae) <= 8 / re) {
                  const Qe = ae - (0, Ee.c)(je.origin).x,
                    Me = (0, Ee.p)(ee.box, Qe, le.y, fe);
                  me = Math.abs(Me.x - Qe) < .01, me && (le = Me)
                }
                const Ye = (0, Ee.y)(je.from, le.x - ee.skew.x, le.y - ee.skew.y, oe.width, oe.height);
                je.to = VQ(Ye), je.anchor = ee, Qe(je.id, je.to)
              },
              Se = (0, Ee.p)(Pe.anchor.box, Me / re, ne / re, fe),
              he = ae.current,
              Ge = (0, Ee.c)(je.origin),
              ge = ((0, Fe.O)(je.id) ? 20 : 6) / re;
            if (Math.abs(Ge.x + Se.x - Pe.centre.x) <= ge && Math.abs(Ge.y + Se.y - Pe.centre.y) <= ge) je.to = {
              dx: 0,
              dy: 0
            }, je.anchor = Pe.anchor, me = Re && Math.abs(Pe.centre.x - oe.width / 2) < 1, Qe(je.id, je.to);
            else if (je.away) ce(je.away);
            else {
              var te;
              ce(Pe.anchor), je.away = null !== (te = ve(je, Ye(je.id))) && void 0 !== te ? te : Pe.anchor, ce(je.away)
            }
            null === he || void 0 === he || he.classList.add("Shown"), null === he || void 0 === he || he.classList.toggle("Snapped", me), (ee => {
              const Qe = le.current;
              if (Qe) {
                const {
                  skew: je,
                  box: le
                } = ee.anchor;
                Qe.style.left = le.left * re + "px", Qe.style.top = le.top * re + "px", Qe.style.width = (le.right - le.left) * re + "px", Qe.style.height = (le.bottom - le.top) * re + "px", Qe.style.translate = `${((ee.to.dx-ee.from.dx)*oe.width+je.x)*re}px ${((ee.to.dy-ee.from.dy)*oe.height+je.y)*re}px`
              }
            })(je)
          },
          onPointerUp: ee => {
            Se(ee, !0)
          },
          onPointerCancel: ee => {
            Se(ee, !1)
          }
        }
      }
    }
    var ZQ = je(11253),
      DQ = je(11278);

    function ej(ee, Qe) {
      return Object.keys(ee).filter((ee => ee !== Qe)).map((Qe => ee[Qe]))
    }

    function Qj(ee) {
      return ee.map((ee => {
        let {
          id: Qe,
          box: je
        } = ee;
        return `${Qe}:${je.left},${je.top},${je.right},${je.bottom}`
      })).join(";")
    }

    function jj(ee) {
      const Qe = [],
        je = Qe => (0, Fe.O)(Qe) && !ee.documentElement.classList.contains((0, Ze.z)(Qe));
      for (const ne of ee.querySelectorAll(`[${Ue.f}]`)) {
        if (ne.matches(".TouchInventoryKey.Hidden")) continue;
        const ee = je(ne.getAttribute(Ue.f)) ? ne.querySelector(".ScaleOnHover") : null,
          le = (null !== ee && void 0 !== ee ? ee : ne).getBoundingClientRect();
        (le.width > 0 || le.height > 0) && Qe.push({
          id: ne.getAttribute(Ue.f),
          box: (0, Ee.h)(le)
        })
      }
      const le = ee => (0, Ee.L)(Qe.filter((Qe => {
          let {
            id: je
          } = Qe;
          return ee(je)
        })).map((ee => {
          let {
            box: Qe
          } = ee;
          return Qe
        }))),
        Me = {};
      for (const ne of new Set(Qe.map((ee => ee.id)))) Me[ne] = le((ee => ee === ne));
      for (const [ne, Ye] of Ue.r) {
        const ee = le((ee => Ye.has(ee)));
        ee && (Me[ne] = ee)
      }
      const ae = ee.querySelector(".TouchInventoryKeys"),
        Re = ae ? (0, Ee.h)(ae.getBoundingClientRect()) : null;
      return {
        boxes: Me,
        pieces: Qe,
        pairHome: Re
      }
    }

    function lj(ee, Qe, je) {
      const le = Qe.right - Qe.left,
        Me = Qe.bottom - Qe.top;
      return CQ(ee, "cluster", (Qe => {
        const ae = je => {
            Qe(je);
            const le = [...ee.querySelectorAll(`[${Ue.f}]:not(.HudPreviewGhost)`)].filter((ee => Ue.e.has(ee.getAttribute(Ue.f)))).map((ee => (0, Ee.h)(ee.getBoundingClientRect()))),
              Me = (0, Ee.L)(le);
            return Me ? {
              w: Me.right - Me.left,
              h: Me.bottom - Me.top
            } : null
          },
          Re = ee => !ee || ee.w <= le && ee.h <= Me,
          ne = ae(1),
          Ye = ae(Fe.j);
        if (!ne || Re(Ye)) return Fe.j;
        const re = (ee, Qe, je) => Qe > ee ? 1 + (je - ee) * (Fe.j - 1) / (Qe - ee) : Fe.j;
        let oe = Math.floor(Math.min(Fe.j, re(ne.w, Ye.w, le), re(ne.h, Ye.h, Me)) / je + 1e-6) * je;
        for (; oe > 1 && !Re(ae(oe));) oe = Math.round(100 * (oe - je)) / 100;
        return Math.max(1, oe)
      }))
    }

    function Mj(ee) {
      TQ(document, ee, {
        keysAbove: !1
      });
      const Qe = parseFloat(getComputedStyle(ee.documentElement).getPropertyValue("--touch-hotbar-ends-spare")),
        je = Number.isFinite(Qe) && Qe < 0;
      return TQ(document, ee, {
        keysAbove: je
      }), (0, ZQ.d)(ee), je
    }

    function aj(ee) {
      const Qe = ee.querySelector(".TouchInventoryKey.ShopKey");
      return null !== Qe && "1" === getComputedStyle(Qe).getPropertyValue("--touch-shop-above").trim()
    }

    function Rj(ee, Qe) {
      let {
        layout: je,
        orientation: le,
        viewport: ae,
        replicaKey: Re,
        joystickFixed: ne,
        busy: Ye
      } = Qe;
      const [re, oe] = (0, Me.useState)(null), [Ke, ie] = (0, Me.useState)({
        boxes: {},
        pieces: []
      }), [Ae, we] = (0, Me.useState)({
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }), [fe, Ne] = (0, Me.useState)(!1), [Pe, me] = (0, Me.useState)(!1), [pe, ce] = (0, Me.useState)(!1), ve = (0, Me.useCallback)((ee => {
        me(ee), ee && ce(!0)
      }), []), Se = je.hudLayouts[le].hudSafe;
      (0, Me.useLayoutEffect)((() => {
        const Qe = ee.current.contentDocument;
        Qe.open(), Qe.write("<!DOCTYPE html><html><head></head><body></body></html>"), Qe.close(), oe(Qe)
      }), [ee]);
      const he = (0, Me.useCallback)((() => {
          re && ((0, ue.A)(re), ie(jj(re)), we(function(ee, Qe) {
            const je = WQ(ee),
              [le, Me, ae, Re] = Qe ? (0, Ze.v)(Qe, window.innerWidth, window.innerHeight, je) : je;
            return {
              top: le,
              right: Me,
              bottom: ae,
              left: Re
            }
          }(re, Se)))
        }), [re, Se]),
        Ge = (0, Me.useCallback)((() => {
          re && Ne(Mj(re))
        }), [re]),
        Fe = (0, Me.useRef)((() => {}));
      return Fe.current = () => {
        Ge(), Ye() || he()
      }, (0, Me.useLayoutEffect)((() => {
        if (re) return LQ(document, re, (() => {
          Fe.current()
        }), ve)
      }), [re, ve]), (0, Me.useLayoutEffect)(Ge, [Ge, ae]), (0, Me.useLayoutEffect)((() => {
        re && (TQ(document, re, {
          keysAbove: fe
        }), qQ(document, re, je, le, ne), Ge(), he())
      }), [re, je, le, fe, Re, ne, ae, he, Ge]), (0, Me.useEffect)((() => {
        var ee;
        if (!re) return;
        const Qe = new ResizeObserver((() => {
          Ye() || he()
        }));
        for (const je of re.querySelectorAll(`[${Ue.f}]`)) Qe.observe(je);
        return null === (ee = re.fonts) || void 0 === ee || ee.ready.then(he), () => {
          Qe.disconnect()
        }
      }), [re, he, Ye, Re]), {
        doc: re,
        boxes: Ke.boxes,
        pieces: Ke.pieces,
        insets: Ae,
        keysAbove: fe,
        ready: Pe,
        settled: pe
      }
    }
    const nj = ["Above", "Below", "Left", "Right"];

    function Yj(ee, Qe, je, le, Me) {
      const ae = je[ee],
        Re = (ae.left + ae.right) / 2,
        ne = (ae.top + ae.bottom) / 2,
        Ye = (7.5 * Qe.length + 14) / le,
        re = 18 / le,
        oe = {
          Above: {
            left: Re - Ye / 2,
            top: ae.top - re,
            right: Re + Ye / 2,
            bottom: ae.top
          },
          Below: {
            left: Re - Ye / 2,
            top: ae.bottom,
            right: Re + Ye / 2,
            bottom: ae.bottom + re
          },
          Left: {
            left: ae.left - Ye,
            top: ne - re / 2,
            right: ae.left,
            bottom: ne + re / 2
          },
          Right: {
            left: ae.right,
            top: ne - re / 2,
            right: ae.right + Ye,
            bottom: ne + re / 2
          }
        },
        Ke = ej(je, ee),
        ie = {
          left: 0,
          top: 0,
          right: Me.width,
          bottom: Me.height
        };
      return nj[(0, Ee.v)(nj.map((ee => oe[ee])), Ke, {
        bounds: ie
      })]
    }

    function rj() {
      const [ee, Qe] = (0, Xe.e)();
      return (0, Me.useMemo)((() => ({
        width: ee,
        height: Qe
      })), [ee, Qe])
    }

    function oj(ee) {
      var Qe;
      const {
        layout: je,
        orientation: ae,
        selected: Re,
        onSelect: ne,
        onMove: re,
        canMove: oe,
        actionButtons: Ke,
        joystickFixed: ie,
        presence: Ae,
        keyNames: fe,
        maxHeight: Ne,
        fill: Pe = !1,
        apiRef: me
      } = ee, {
        t: pe
      } = (0, le.F)(), ce = rj(), Se = (null !== (Qe = (0, we.e)("maxAuraLevel")) && void 0 !== Qe ? Qe : 0) > 0, he = je.hudLayouts[ae], Ge = (0, Me.useRef)(null), ge = (0, Me.useRef)(null), te = (0, Me.useRef)(null), Be = (0, Me.useRef)(null), ze = (0, Me.useRef)(null), Le = (0, Me.useRef)(null), qe = (0, xe.e)(Ge).width, Je = Pe ? 1 : qe > 0 ? (0, Ee.D)(qe, ce.width, ce.height, Ne) : 0, We = (0, Me.useRef)((() => !1)), Ce = (0, Me.useCallback)((() => We.current()), []), ye = `${Ke}:${ie}:${Se}`, {
        doc: Ie,
        boxes: He,
        pieces: se,
        insets: be,
        keysAbove: de,
        ready: Oe,
        settled: Xe
      } = Rj(te, {
        layout: je,
        orientation: ae,
        viewport: ce,
        replicaKey: ye,
        joystickFixed: ie,
        busy: Ce
      }), De = (0, Me.useCallback)((function(ee) {
        Ie && function(ee, Qe, je, le, Me) {
          qQ(document, ee, Qe, je, le), "shop" === Me ? Mj(ee) : (0, DQ.c)(ee)
        }(Ie, ee, ae, ie, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
      }), [Ie, ae, ie]), eQ = (0, Me.useCallback)((ee => {
        if (!Ie || !Xe) return null;
        De(ee);
        const Qe = Mj(Ie),
          je = function(ee, Qe) {
            let {
              boxes: je,
              pieces: le,
              pairHome: Me
            } = ee;
            const ae = le.find((ee => Ue.p.has(ee.id)));
            if (!ae || !Me) return je;
            const Re = (0, Ee.c)(Me),
              ne = Qe(ae.id),
              Ye = sQ(ae.box) / ne / 2,
              re = (ae.box.bottom - ae.box.top) / ne / 2;
            return {
              ...je,
              inventory: {
                left: Re.x - Ye,
                top: Re.y - re,
                right: Re.x + Ye,
                bottom: Re.y + re
              }
            }
          }(jj(Ie), (Qe => (0, Fe.C)(ee, ae, Qe)[2]));
        return {
          boxes: je,
          keysAbove: Qe,
          shopAlone: aj(Ie)
        }
      }), [Ie, Xe, De, ae]), QQ = (0, Me.useRef)(null), jQ = (0, Me.useRef)(null), lQ = (0, Me.useRef)(je);
      lQ.current = je;
      const MQ = (0, Me.useCallback)((() => {
        null !== QQ.current && (cancelAnimationFrame(QQ.current), QQ.current = null)
      }), []);
      (0, Me.useEffect)((() => MQ), [je, MQ]);
      const aQ = (0, Me.useRef)(-1 / 0),
        {
          lockable: RQ
        } = ee,
        nQ = (0, Me.useCallback)((function(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (De(ee, Qe), aQ.current = performance.now(), !Xe || 0 === je.hudLayouts[ae].hudLocked.length) return;
          const le = je;
          MQ(), QQ.current = requestAnimationFrame((() => {
            var je;
            if (QQ.current = null, lQ.current !== le) return;
            const Me = (null === (je = jQ.current) || void 0 === je ? void 0 : je.from) === le ? jQ.current.measured : eQ(le);
            Me && (jQ.current = {
              from: le,
              measured: Me
            }), De(Me ? dQ(le, ee, ae, ce, eQ, {
              canKeep: RQ,
              passes: 1,
              before: Me
            }) : ee, Qe)
          }))
        }), [De, Xe, je, ae, ce, eQ, RQ, MQ]),
        YQ = uQ({
          preview: (ee, Qe) => {
            Qe ? nQ((0, Fe.gb)(je, ae, ee, Qe), ee) : (MQ(), De(je, ee))
          },
          stageRef: ge,
          ringRef: Be,
          centreLineRef: ze,
          snapCentre: je.hudSnapCentre,
          ready: Xe,
          measure: ee => {
            const Qe = Ie && Oe ? jj(Ie).boxes[ee] : void 0;
            return Qe && (0, Ee.k)(Qe, ce.width, ce.height) ? Qe : null
          },
          k: Je,
          viewport: ce,
          boxes: He,
          pieces: se,
          selected: Re,
          insets: be,
          layout: he,
          canMove: oe,
          onSelect: ne,
          onMove: (ee, Qe, je) => {
            MQ(), re(ee, Qe, je)
          }
        });
      (0, Me.useLayoutEffect)((() => {
        We.current = YQ.busy
      }), [YQ.busy]);
      const rQ = (0, Me.useRef)([]),
        oQ = (0, Me.useRef)(he.hudElements);
      (0, Me.useEffect)((() => {
        for (const Me of Object.keys(he.hudElements)) {
          var ee, Qe, je, le;
          (null !== (ee = null === (Qe = he.hudElements[Me]) || void 0 === Qe ? void 0 : Qe[2]) && void 0 !== ee ? ee : 1) > (null !== (je = null === (le = oQ.current[Me]) || void 0 === le ? void 0 : le[2]) && void 0 !== je ? je : 1) && oe(Me) && !(0, ue.y)(Me, he.hudElements[Me]) && rQ.current.push(...(0, Ue.N)(Me, de, oe))
        }
        oQ.current = he.hudElements
      }), [he.hudElements, oe, de]), (0, Me.useEffect)((() => {
        if (!Oe) return;
        const ee = (0, Ee.F)(ce.width, ce.height, be);
        for (const je of (0, Ue.J)(rQ.current.splice(0), He, ee, oe)) {
          const le = He[je];
          if (!le || YQ.busy() || !(0, Ee.k)(le, ce.width, ce.height)) continue;
          const Me = (0, Ee.H)(le, ee);
          if (0 !== Me.x || 0 !== Me.y) {
            var Qe;
            const [ee, le] = null !== (Qe = he.hudElements[je]) && void 0 !== Qe ? Qe : [0, 0];
            re(je, ee + Me.x / ce.width, le + Me.y / ce.height)
          }
        }
      }), [He, Oe]), (0, Me.useImperativeHandle)(me, (() => ({
        setScale: (ee, Qe) => {
          nQ((0, Fe.gb)(je, ae, ee, {
            scale: Qe
          }))
        },
        setKeyStyle: ee => {
          De({
            ...je,
            ...ee
          })
        },
        keepLocks: (ee, Qe) => (MQ(), dQ(ee, Qe, ae, ce, eQ, {
          canKeep: RQ
        })),
        setSafe: ee => {
          const Qe = (0, Ze.v)(ee, ce.width, ce.height, WQ(null !== Ie && void 0 !== Ie ? Ie : document));
          nQ((0, Fe.kb)(je, ae, ee)), Le.current && (Le.current.style.inset = Qe.map((ee => ee * Je + "px")).join(" "))
        }
      })), [De, nQ, eQ, MQ, RQ, Ie, je, ae, ce, Je]);
      const KQ = (0, Fe.t)(he.hudElements),
        iQ = Re ? He[Re] : void 0,
        AQ = Re ? (0, Ue.B)(Re, Ke, pe, fe) : "",
        wQ = (0, SQ.j)(ce.width, ce.height),
        fQ = Re ? (0, Ve.f)(Re, se, he, wQ) : [],
        NQ = new Set((0, ue.u)(he.hudElements)),
        PQ = (0, ue.H)(he, (0, ue.F)(Ae.rowIcons)).state,
        pQ = fQ.join(),
        vQ = (0, Me.useRef)(ee.onReady);
      vQ.current = ee.onReady, (0, Me.useEffect)((() => {
        var ee;
        null === (ee = vQ.current) || void 0 === ee || ee.call(vQ, Xe)
      }), [Xe]);
      const hQ = (0, Me.useRef)(ee.onMeasured);
      (0, Me.useLayoutEffect)((() => {
        hQ.current = ee.onMeasured
      }));
      const GQ = (0, Me.useRef)({
          layout: null,
          input: "",
          caps: {}
        }),
        FQ = [Qj(se), ce.width, ce.height, be.top, be.right, be.bottom, be.left, Oe, ye].join("|");
      (0, Me.useEffect)((() => {
        const ee = pQ ? pQ.split(",") : [],
          Qe = () => {
            var Qe;
            null === (Qe = hQ.current) || void 0 === Qe || Qe.call(hQ, He, ee, GQ.current.caps)
          };
        let je;
        const le = () => {
          const ee = lQ.current;
          if (!Ie || ee === GQ.current.layout && FQ === GQ.current.input) return !1;
          const Me = aQ.current + 250 - performance.now();
          return ee === GQ.current.layout && (Me > 0 || Ce()) ? (je = setTimeout((() => {
            le() && Qe()
          }), Math.max(Me, 62.5)), !1) : (GQ.current = {
            layout: ee,
            input: FQ,
            caps: {
              hotbar: yQ(Ie, cQ),
              cluster: lj(Ie, (0, Ee.F)(ce.width, ce.height, be), cQ)
            }
          }, !0)
        };
        return le(), Qe(), () => {
          clearTimeout(je)
        }
      }), [He, pQ, Ie, ce, be, FQ, Ce]);
      const gQ = ee => ({
        left: ee.left * Je,
        top: ee.top * Je,
        width: (ee.right - ee.left) * Je,
        height: (ee.bottom - ee.top) * Je
      });
      return (0, ve.jsx)("div", {
        ref: Ge,
        className: Ye()("HudPreviewBox", {
          Fill: Pe
        }),
        style: {
          height: ce.height * Je
        },
        children: (0, ve.jsxs)("div", {
          ref: ge,
          className: "HudPreviewStage",
          style: {
            width: ce.width * Je,
            height: ce.height * Je
          },
          children: [(0, ve.jsx)("iframe", {
            ref: te,
            className: "HudPreviewFrame",
            title: pe("hudLayout:preview"),
            "aria-hidden": !0,
            tabIndex: -1,
            style: {
              width: ce.width,
              height: ce.height,
              transform: `scale(${Je})`
            }
          }), Ie && (0, ke.createPortal)((0, ve.jsx)(mQ, {
            presence: Ae,
            portraitPhone: wQ,
            hidden: KQ,
            actionButtons: Ke,
            joystickFixed: ie,
            keysAbove: de,
            auraBar: Se,
            trayState: PQ,
            moved: NQ
          }), Ie.body), (0, ve.jsxs)("div", {
            className: "HudPreviewOverlay",
            ...YQ.handlers,
            children: [(0, ve.jsx)("div", {
              ref: Le,
              className: "HudPreviewSafeZone",
              style: {
                top: be.top * Je,
                right: be.right * Je,
                bottom: be.bottom * Je,
                left: be.left * Je
              }
            }), se.map(((ee, Qe) => {
              let {
                id: je,
                box: le
              } = ee;
              return (0, ve.jsx)("div", {
                className: "HudPreviewHandle",
                style: gQ((0, Ee.t)(le, 40 / Je))
              }, `${je}:${Qe}`)
            })), he.hudLocked.map((ee => {
              const Qe = He[ee];
              return Qe && (0, ve.jsx)("span", {
                className: "HudPreviewLockBadge",
                style: {
                  left: Qe.right * Je,
                  top: Qe.top * Je
                },
                children: (0, ve.jsx)(Te.e, {
                  name: "lock"
                })
              }, ee)
            })), (0, ve.jsx)("div", {
              ref: ze,
              className: "HudPreviewCentreLine",
              style: {
                left: ce.width / 2 * Je
              }
            }), Re && iQ && (0, ve.jsx)("div", {
              ref: Be,
              className: Ye()("HudPreviewRing", {
                Fixed: !oe(Re),
                Overlap: fQ.length > 0
              }),
              style: gQ(iQ),
              children: (0, ve.jsx)("span", {
                className: Ye()("HudPreviewRingLabel", Yj(Re, AQ, He, Je, ce)),
                children: AQ
              })
            })]
          })]
        })
      })
    }
    var Kj = je(11284);
    const ij = "hudFullScreen";

    function Aj(ee) {
      let {
        onScale: Qe,
        onHidden: je,
        onReset: ae,
        locked: Re,
        lockable: ne,
        onLocked: Ye,
        onClose: oe,
        ...Ke
      } = ee;
      const {
        t: ie
      } = (0, le.F)(), Ae = (0, Me.useRef)(null);
      (0, Oe.u)("popup", Ae, oe),
      function(ee) {
        const Qe = (0, Me.useRef)(ee);
        Qe.current = ee, (0, Me.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [ij]: !0
          }, "");
          let ee = !1;
          const je = () => {
            ee = !0, Qe.current()
          };
          return window.addEventListener("popstate", je), () => {
            var Qe;
            window.removeEventListener("popstate", je), !ee && null !== (Qe = window.history.state) && void 0 !== Qe && Qe[ij] && window.history.back()
          }
        }), [])
      }(oe), (0, Me.useEffect)((() => {
        function ee(ee) {
          "Escape" === ee.key && (ee.stopPropagation(), oe())
        }
        return window.addEventListener("keydown", ee, !0), () => {
          window.removeEventListener("keydown", ee, !0)
        }
      }), [oe]);
      const {
        selected: we
      } = Ke, fe = (0, Me.useRef)(null), Ne = (0, Me.useRef)(null), [Pe, me] = (0, Me.useState)(!1);
      (0, Kj.d)(Ne, !Pe);
      const [pe, ce] = (0, Me.useState)(null), [Se, he] = (0, Me.useState)([]), [Ge, Fe] = pQ(), ge = (0, Me.useRef)(Ke.selected);
      ge.current = Ke.selected;
      const te = (0, Me.useRef)({}),
        Be = (0, Me.useCallback)((() => {
          const ee = fe.current;
          ee && ce(function(ee, Qe, je) {
            var le;
            const {
              innerWidth: Me,
              innerHeight: ae
            } = window, Re = ee.offsetWidth, ne = ee.offsetHeight, Ye = Math.max(JQ()[0], 6), re = [];
            for (const ie of [Ye, .2 * ae, .5 * ae - ne / 2, .33 * ae])
              for (const ee of [.5, .3, .7]) re.push({
                left: Math.max(0, Math.min(Me - Re - 6, Math.max(6, Me * ee - Re / 2))),
                top: ie
              });
            const oe = re.map((ee => ({
                left: ee.left - 6,
                top: ee.top - 6,
                right: ee.left + Re + 6,
                bottom: ee.top + ne + 6
              }))),
              Ke = ej(Qe, je);
            return re[(0, Ee.v)(oe, Ke, {
              avoid: je && null !== (le = Qe[je]) && void 0 !== le ? le : null
            })]
          }(ee, te.current, ge.current))
        }), []),
        ze = (0, Me.useCallback)(((ee, Qe, je) => {
          he(Qe), Fe(je), te.current = ee, Be()
        }), [Be, Fe]);
      return (0, Me.useLayoutEffect)(Be, [Ke.selected, Be]), (0, ke.createPortal)((0, ve.jsxs)("div", {
        ref: Ae,
        className: "HudFullScreenEditor",
        children: [(0, ve.jsx)(oj, {
          ...Ke,
          maxHeight: window.innerHeight,
          fill: !0,
          onMeasured: ze,
          onReady: me,
          lockable: ne
        }), (0, ve.jsxs)("div", {
          ref: fe,
          className: "HudFullScreenToolbar",
          style: null === pe ? void 0 : {
            left: pe.left,
            top: pe.top,
            transform: "none"
          },
          children: [(0, ve.jsx)("div", {
            ref: Ne,
            className: "HudFullScreenControls",
            children: (0, ve.jsx)(vQ, {
              selected: we,
              layout: Ke.layout.hudLayouts[Ke.orientation],
              actionButtons: Ke.actionButtons,
              keyNames: Ke.keyNames,
              overlaps: Se,
              scaleCaps: Ge,
              onScale: Qe,
              onHidden: je,
              onReset: ae,
              locked: Re,
              lockable: ne,
              onLocked: Ye,
              joystickFixed: Ke.joystickFixed
            })
          }), (0, ve.jsx)(re.i, {
            className: "HudFullScreenDone",
            onClick: oe,
            padDefaultFocus: !0,
            children: ie("hudLayout:done")
          })]
        })]
      }), document.body)
    }
    var wj = je(11288);
    const fj = [{
      colour: je(3943).b,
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

    function Nj(ee) {
      let {
        colour: Qe,
        previewApi: je
      } = ee;
      const {
        t: ae
      } = (0, le.F)(), [Re, ne] = (0, Me.useState)(null), Ye = (0, Me.useRef)(null), re = (0, Me.useRef)(), oe = (0, Me.useRef)(!1), Ke = (0, Me.useCallback)((() => {
        clearTimeout(re.current), null !== Ye.current && ((0, Fe.W)(Ye.current), Ye.current = null)
      }), []);
      return (0, Me.useEffect)((() => Ke), [Ke]), (0, ve.jsx)(wj.c, {
        label: ae("hudLayout:keyColour"),
        value: null !== Re && void 0 !== Re ? Re : Qe,
        swatches: fj.map((ee => ({
          colour: ee.colour,
          label: ae(`hudLayout:keyColour_${ee.name}`)
        }))),
        customLabel: ae("hudLayout:keyColourCustom"),
        onChange: ee => {
          var Qe;
          Ye.current = ee, ne(ee), null === (Qe = je.current) || void 0 === Qe || Qe.setKeyStyle({
            hudKeyColour: ee
          }), clearTimeout(re.current), re.current = setTimeout((() => {
            Ke(), ne(null)
          }), 250), oe.current || (oe.current = !0, (0, he.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: "colour"
          }))
        }
      })
    }
    const Pj = ee => `${Math.round(100*ee)}%`;

    function mj(ee) {
      let {
        info: Qe,
        tuple: je,
        props: Me
      } = ee;
      const {
        t: ae
      } = (0, le.F)();
      return (0, ve.jsx)(Ae.i, {
        name: ae("hudLayout:size"),
        min: Fe.k,
        max: Fe.j,
        step: cQ,
        initValue: je[2],
        disabled: Me.locked.has(Qe.id),
        selectableMax: Me.scaleCaps[Qe.id],
        cappedNote: ae("hudLayout:sizeCapped"),
        format: Pj,
        onChange: ee => {
          Me.onScalePreview(Qe.id, ee)
        },
        onChangeComplete: ee => {
          Me.onScale(Qe.id, ee)
        }
      })
    }

    function pj(ee) {
      const {
        t: Qe
      } = (0, le.F)(), {
        present: je,
        elements: ae,
        selected: Re,
        onSelect: ne,
        onHidden: re,
        onReset: oe,
        note: Ke,
        actionButtons: ie,
        keyNames: Ae,
        sizeBesidePreview: we,
        locked: fe,
        lockable: Ne,
        onLocked: Pe
      } = ee, {
        rowIconsOpen: me,
        onRowIconsOpen: pe
      } = ee, ce = (0, Me.useRef)(null), Se = null !== Re && (me || !(0, Fe.O)(Re));
      return (0, Me.useEffect)((() => {
        var ee;
        const Qe = Re ? null === (ee = ce.current) || void 0 === ee ? void 0 : ee.querySelector(`[data-hud-row="${Re}"]`) : null;
        if (!Qe) return;
        const je = Qe.closest(".SettingsMenuRight"),
          le = performance.now();
        let Me = null;
        const ae = () => {
            clearInterval(Ye), null === je || void 0 === je || je.removeEventListener("scroll", ne)
          },
          ne = () => {
            XQ() || ae()
          },
          Ye = setInterval((() => {
            const ee = performance.now();
            ee - le > 1500 ? ae() : XQ() ? Me = null : null === Me ? Me = ee : ee - Me >= 150 && (ae(), function(ee) {
              var Qe;
              const je = ee.closest(".SettingsMenuRight"),
                le = null === (Qe = ee.closest(".HudLayoutSettings")) || void 0 === Qe ? void 0 : Qe.querySelector(".HudLayoutPreviewBox");
              if (!je || !le) return;
              const Me = le.getBoundingClientRect().bottom + 8,
                ae = je.getBoundingClientRect().bottom - 8,
                Re = ee.getBoundingClientRect();
              Re.top < Me ? je.scrollBy({
                top: Re.top - Me,
                behavior: "smooth"
              }) : Re.bottom > ae && je.scrollBy({
                top: Math.min(Re.bottom - ae, Re.top - Me),
                behavior: "smooth"
              })
            }(Qe))
          }), 50);
        return null === je || void 0 === je || je.addEventListener("scroll", ne, {
          passive: !0
        }), ae
      }), [Re, Se]), (0, ve.jsx)("div", {
        ref: ce,
        className: "SettingBoxGroup HudElementList",
        children: Ue.l.filter((ee => je.has(ee.id) && (me || !(0, Fe.O)(ee.id)))).map((je => {
          const le = (0, Fe.F)(ae, je.id),
            Me = (0, Fe.w)(ae, je.id),
            ce = je.id === Re,
            Se = je.scale && !we,
            he = Ke(je.id, ce);
          return (0, ve.jsxs)("div", {
            "data-hud-row": je.id,
            className: Ye()("SettingBox HudElementRow", {
              Open: ce,
              Hidden: Me,
              Child: void 0 !== je.parent,
              Grandchild: (0, Ue.u)(je.id).length > 1
            }),
            children: [(0, ve.jsxs)("div", {
              className: "HudElementRowHead",
              children: [(0, ve.jsx)("button", {
                type: "button",
                className: "HudElementRowName",
                "aria-expanded": Se ? ce : void 0,
                onClick: () => {
                  ne(je.id)
                },
                children: (0, ve.jsxs)("span", {
                  className: "HudElementRowLabel",
                  children: [(0, Ue.B)(je.id, ie, Qe, Ae), je.scale && 1 !== le[2] && !(ce && Se) && (0, ve.jsxs)(ve.Fragment, {
                    children: [" ", (0, ve.jsx)("span", {
                      className: "HudElementRowSize",
                      children: Pj(le[2])
                    })]
                  }), Se && (0, ve.jsxs)(ve.Fragment, {
                    children: [" ", (0, ve.jsx)("span", {
                      className: "HudElementRowChevron",
                      children: "\u25be"
                    })]
                  })]
                })
              }), (0, ve.jsx)(Ce, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: je.id,
                actionButtons: ie,
                keyNames: Ae,
                locked: fe.has(je.id),
                lockable: Ne(je.id),
                onLocked: Pe
              }), "menu" === je.id && (0, ve.jsx)(ye, {
                className: "HudElementRowIcon",
                open: me,
                name: (0, Ue.B)(je.id, ie, Qe, Ae),
                onToggle: pe
              }), "menu" !== je.id && (0, ve.jsx)(Je, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: je.id,
                elements: ae,
                actionButtons: ie,
                keyNames: Ae,
                onHidden: re
              }), (0, ve.jsx)(We, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                onlyWhenMoved: !0,
                locked: fe.has(je.id),
                id: je.id,
                elements: ae,
                actionButtons: ie,
                keyNames: Ae,
                onReset: oe
              })]
            }), ce && Se && (0, ve.jsx)(mj, {
              info: je,
              tuple: le,
              props: ee
            }), he && (0, ve.jsx)("div", {
              className: "HudElementNote",
              children: he
            })]
          }, je.id)
        }))
      })
    }

    function cj(ee) {
      let {
        preview: Qe,
        quick: je,
        onFullScreen: ae,
        resting: Re,
        onSidePanel: ne
      } = ee;
      const {
        t: Ye
      } = (0, le.F)(), oe = rj(), Ke = (0, Me.useRef)(null), {
        width: ie
      } = (0, xe.e)(Ke), Ae = Math.floor(oe.width * Math.min(1, Qe.maxHeight / oe.height)), we = ie - Ae - 12, fe = we >= 130, Ne = ie > 0;
      (0, Me.useEffect)((() => {
        Ne && ne(fe)
      }), [Ne, fe, ne]);
      const Pe = (0, Ee.D)(fe ? Ae : ie, oe.width, oe.height, Qe.maxHeight),
        me = Re ? (0, ve.jsx)("div", {
          className: "HudPreviewResting",
          style: {
            height: oe.height * Pe
          }
        }) : (0, ve.jsx)(oj, {
          ...Qe
        }),
        pe = ee => (0, ve.jsxs)(re.$, {
          className: "HudLayoutFullScreenButton",
          ariaLabel: Ye("hudLayout:fullScreen"),
          analyticsClick: {
            id: "hud_layout.full_screen"
          },
          onClick: ae,
          children: [(0, ve.jsx)(Te.e, {
            name: "expand"
          }), ee && (0, ve.jsx)("span", {
            children: Ye("hudLayout:fullScreen")
          })]
        });
      return (0, ve.jsxs)("div", {
        ref: Ke,
        className: "SettingBox HudLayoutPreviewBox",
        children: [ie > 0 && fe && (0, ve.jsxs)("div", {
          className: "HudLayoutPreviewRow",
          children: [(0, ve.jsx)("div", {
            style: {
              width: Ae
            },
            children: me
          }), (0, ve.jsx)("div", {
            className: "HudLayoutSidePanel",
            children: (0, ve.jsx)(vQ, {
              selected: Qe.selected,
              ...je,
              joystickFixed: Qe.joystickFixed,
              extra: pe(!Qe.selected || we >= 278)
            })
          })]
        }), ie > 0 && !fe && (0, ve.jsxs)(ve.Fragment, {
          children: [me, (0, ve.jsx)("div", {
            className: "HudLayoutCornerButton",
            children: pe(!1)
          })]
        })]
      })
    }
    var vj = je(5986),
      Sj = je(3932),
      hj = je(3863);
    const Gj = ee => {
      const Qe = Ze.n * ("sides" === ee ? window.innerWidth : window.innerHeight);
      return Math.min(64, 2 * Math.floor(Qe / 2))
    };

    function Fj(ee, Qe, je) {
      const [le, Me, ae, Re] = ee;
      return "sides" === Qe ? [le, je, ae, je] : [je, Me, je, Re]
    }
    const gj = [null, null, null, null],
      tj = ee => `${ee}px`;

    function Bj(ee) {
      let {
        safe: Qe,
        onPreview: je,
        onCommit: ae
      } = ee;
      const {
        t: Re
      } = (0, le.F)(), ne = (0, Ze.v)(null !== Qe && void 0 !== Qe ? Qe : gj, window.innerWidth, window.innerHeight, WQ(document).map(Math.round)), Ye = (0, Me.useRef)(null !== Qe && void 0 !== Qe ? Qe : gj);
      Ye.current = null !== Qe && void 0 !== Qe ? Qe : gj;
      const oe = ee => {
        const Qe = Math.min(Gj(ee), "sides" === ee ? Math.max(ne[1], ne[3]) : Math.max(ne[0], ne[2]));
        return (0, ve.jsx)(Ae.i, {
          name: Re("sides" === ee ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
          min: 0,
          max: Gj(ee),
          step: 2,
          initValue: Qe,
          format: tj,
          onChange: Qe => {
            je(Fj(Ye.current, ee, Qe))
          },
          onChangeComplete: le => {
            if (le === Qe) return void je(Ye.current);
            const Me = Fj(Ye.current, ee, le);
            Ye.current = Me, ae(Me), (0, he.reportAnalyticsClick)({
              id: "hud_layout.safe_zone",
              value: ee
            })
          }
        })
      };
      return (0, ve.jsxs)("div", {
        className: "SettingBoxGroup HudSafeZone",
        children: [(0, ve.jsxs)("div", {
          className: "SettingBox HudSafeZoneHeader",
          children: [(0, ve.jsx)("div", {
            children: Re("hudLayout:safeZone")
          }), (0, ve.jsx)(re.$, {
            active: null === Qe,
            pressed: null === Qe,
            onClick: () => {
              ae(null)
            },
            children: Re("hudLayout:safeZoneAuto")
          })]
        }), oe("sides"), oe("ends")]
      })
    }
    const zj = {
      cluster: "hudLayout:clusterNote",
      inventory: "hudLayout:inventoryNote",
      menu: "hudLayout:menuNote",
      arrows: "hudLayout:arrowsNote",
      sprint: "hudLayout:sprintNote",
      effects: "hudLayout:effectsNote",
      zoom: "hudLayout:zoomNote",
      drop: "hudLayout:dropNote"
    };

    function Lj() {
      const {
        t: ee
      } = (0, le.F)(), Qe = (0, Fe.cb)(), {
        clientEscMenuOptions: je
      } = (0, oe.n)(["clientEscMenuOptions"]), ae = (0, ge.e)(), Re = Qe.hudLayouts[ae], [ne, Ye] = (0, Me.useState)(null), {
        rowIconsOpen: Ke,
        onRowIconsOpen: ie,
        select: we
      } = function(ee, Qe) {
        const [je, le] = (0, Me.useState)((() => Fe.G.some((Qe => void 0 !== ee.hudElements[Qe] || ee.hudLocked.includes(Qe))))), ae = (0, Me.useCallback)((ee => {
          Qe(ee), (0, Fe.O)(ee) && le(!0)
        }), [Qe]);
        return {
          rowIconsOpen: je,
          onRowIconsOpen: le,
          select: ae
        }
      }(Re, Ye), [fe, Ne] = (0, Me.useState)([]), [Pe, me] = (0, Me.useState)(null), [pe, ce] = pQ(), Se = (0, Me.useCallback)(((ee, Qe, je) => {
        Ne(Qe), ce(je);
        const le = Object.keys(ee);
        me((ee => (null === ee || void 0 === ee ? void 0 : ee.size) === le.length && le.every((Qe => ee.has(Qe))) ? ee : new Set(le)))
      }), [ce]), {
        gameState: Ge
      } = (0, oe.n)(["gameState"]), te = (0, Sj.l)(), ze = (0, hj.p)(), [Le] = (0, Me.useState)((() => {
        var ee, Qe, je, le;
        return "inGame" === Ge ? (0, QQ.B)(document, te, {
          rightOfCamera: null !== (ee = null === (Qe = ze.rightOfCamera) || void 0 === Qe ? void 0 : Qe.icon) && void 0 !== ee ? ee : null,
          leftEnd: null !== (je = null === (le = ze.leftEnd) || void 0 === le ? void 0 : le.icon) && void 0 !== je ? je : null
        }) : QQ.d
      })), Te = (0, Me.useRef)(null), qe = (0, Me.useRef)(null), Je = function(ee) {
        const [Qe, je] = (0, Me.useState)((() => .4 * window.innerHeight));
        return (0, Me.useLayoutEffect)((() => {
          var Qe;
          const le = null === (Qe = ee.current) || void 0 === Qe ? void 0 : Qe.closest(".SettingsMenuRight");
          if (!le) return;
          const Me = () => {
            const ee = le.clientHeight < Tj ? .4 : .5;
            je(Math.max(80, le.clientHeight * ee - 24))
          };
          Me();
          const ae = new ResizeObserver(Me);
          return ae.observe(le), () => {
            ae.disconnect()
          }
        }), [ee]), Qe
      }(qe), We = (0, vj.s)(je.joystickMode), Ce = je.touchActionButtons, ye = (0, Me.useMemo)((() => (0, QQ.z)(Le, Ce)), [Le, Ce]), Ie = (0, Me.useMemo)((() => new Set((0, QQ.w)(Le, Ce).map((ee => QQ.h[ee])))), [Le, Ce]);
      (0, Me.useEffect)((() => {
        (0, he.reportAnalyticsClick)({
          id: "hud_layout.open"
        })
      }), []);
      const [He, se] = (0, Me.useState)(!1), [ke, Oe] = (0, Me.useState)(!1), Xe = (0, Me.useRef)(null);
      (0, Kj.d)(Xe, !ke);
      const [xe, Ee] = (0, Me.useState)(!1), Ve = (0, Me.useCallback)((() => {
        Ee(!1)
      }), []), Ze = (0, Me.useMemo)((() => new Set(Re.hudLocked)), [Re.hudLocked]), De = ee => {
        var Qe, je;
        const le = (0, Fe.q)(),
          Me = ee(le);
        (0, Fe.Z)(null !== (Qe = null === (je = Te.current) || void 0 === je ? void 0 : je.keepLocks(le, Me)) && void 0 !== Qe ? Qe : Me)
      }, eQ = (ee, Qe) => {
        De((je => (0, Fe.gb)(je, ae, ee, Qe)))
      }, jQ = (ee, Qe, je) => {
        eQ(ee, {
          dx: Qe,
          dy: je
        }), (0, he.reportAnalyticsClick)({
          id: "hud_layout.edit",
          value: `move:${ee}`
        })
      }, lQ = (ee, Qe) => {
        De((je => (0, Fe.ib)(je, ae, ee, Qe)))
      }, MQ = ee => {
        const Qe = Ue.h[ee];
        return (Qe.move || Qe.scale) && ("joystick" !== ee || We) && !(0, ue.y)(ee, Re.hudElements[ee])
      }, aQ = ee => Ue.h[ee].move && ("joystick" !== ee || We) && !Ze.has(ee), RQ = new Set(Ue.l.map((ee => ee.id)).filter((ee => {
        const Qe = (0, Fe.O)(ee) && !Le.rowIcons.includes(ee) || Fe.x[ee].hiddenByDefault && !(0, QQ.v)(Le, ee);
        return null === Pe || Pe.has(ee) || (0, Fe.w)(Re.hudElements, ee) && !Qe
      }))), nQ = {
        present: RQ,
        actionButtons: Ce,
        keyNames: ye,
        scaleCaps: pe,
        sizeBesidePreview: He,
        elements: Re.hudElements,
        selected: ne,
        onSelect: we,
        rowIconsOpen: Ke,
        onRowIconsOpen: ie,
        onScalePreview: (ee, Qe) => {
          var je;
          null === (je = Te.current) || void 0 === je || je.setScale(ee, Qe)
        },
        onScale: (ee, Qe) => {
          eQ(ee, {
            scale: Qe
          }), (0, he.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `size:${ee}`
          })
        },
        onHidden: (ee, Qe) => {
          eQ(ee, {
            hidden: Qe
          }), (0, he.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `${Qe?"hide":"show"}:${ee}`
          })
        },
        onReset: ee => {
          eQ(ee, Fe.d)
        },
        locked: Ze,
        lockable: MQ,
        onLocked: lQ,
        note: (Qe, je) => {
          const le = je && fe.length > 0 ? ee("hudLayout:overlapsNote", {
            names: (0, Ue.y)(fe, Ce, ee, ye)
          }) : null;
          if (je && be(Qe, We)) return (0, ve.jsxs)(ve.Fragment, {
            children: [le && (0, ve.jsx)("span", {
              children: le
            }), (0, ve.jsx)("span", {
              children: ee("hudLayout:floatingJoystickNote")
            }), !He && (0, ve.jsx)(de, {})]
          });
          if (le) return le;
          const Me = je && Ze.has(Qe) ? ee("hudLayout:lockedNote") : null,
            ae = je && Ie.has(Qe) ? ee("hudLayout:contextSlotNote") : null;
          if (Me || ae) return (0, ve.jsxs)(ve.Fragment, {
            children: [Me && (0, ve.jsx)("span", {
              children: Me
            }), ae && (0, ve.jsx)("span", {
              children: ae
            })]
          });
          if (je && (0, ue.y)(Qe, Re.hudElements[Qe]) && aQ(Qe)) return ee("hudLayout:rowIconNote");
          const ne = zj[Qe];
          return je && ne ? ee(ne) : (0, Ue.F)(Qe) && (0, Fe.w)(Re.hudElements, Qe) ? ee("hudLayout:inventoryHiddenNote", {
            name: (0, Ue.B)(Qe, Ce, ee, ye)
          }) : null
        }
      };
      return (0, ve.jsxs)("div", {
        ref: qe,
        className: "HudLayoutSettings",
        children: [(0, ve.jsxs)("div", {
          ref: Xe,
          className: "HudLayoutBody",
          children: [(0, ve.jsx)("div", {
            className: "HudLayoutOrientation",
            children: ee("landscape" === ae ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
          }), (0, ve.jsx)(cj, {
            preview: {
              layout: Qe,
              orientation: ae,
              selected: ne,
              onSelect: we,
              onMove: jQ,
              canMove: aQ,
              actionButtons: Ce,
              joystickFixed: We,
              presence: Le,
              keyNames: ye,
              maxHeight: Je,
              apiRef: Te,
              onMeasured: Se,
              onReady: Oe,
              lockable: MQ
            },
            quick: {
              layout: Re,
              actionButtons: Ce,
              keyNames: ye,
              scaleCaps: pe,
              overlaps: fe,
              onScale: nQ.onScale,
              onHidden: nQ.onHidden,
              onReset: nQ.onReset,
              locked: Ze,
              lockable: MQ,
              onLocked: lQ
            },
            onFullScreen: () => {
              Ee(!0)
            },
            resting: xe,
            onSidePanel: se
          }), xe && (0, ve.jsx)(Aj, {
            layout: Qe,
            orientation: ae,
            selected: ne,
            onSelect: we,
            onMove: jQ,
            canMove: aQ,
            actionButtons: Ce,
            joystickFixed: We,
            presence: Le,
            keyNames: ye,
            onScale: nQ.onScale,
            onHidden: nQ.onHidden,
            onReset: nQ.onReset,
            locked: Ze,
            lockable: MQ,
            onLocked: lQ,
            apiRef: Te,
            onClose: Ve
          }), (0, ve.jsx)(Bj, {
            safe: Re.hudSafe,
            onCommit: ee => {
              De((Qe => (0, Fe.kb)(Qe, ae, ee)))
            },
            onPreview: ee => {
              var Qe;
              null === (Qe = Te.current) || void 0 === Qe || Qe.setSafe(ee)
            }
          }), (0, ve.jsx)(Ae.d, {
            label: ee("hudLayout:snapCentre"),
            checked: Qe.hudSnapCentre,
            onClick: ee => {
              (0, Fe.Y)(ee)
            },
            circleInfoText: ee("hudLayout:snapCentreInfo")
          }), (0, ve.jsx)(pj, {
            ...nQ
          }), (0, ve.jsx)(Ae.h, {
            label: ee("hudLayout:shape"),
            options: Fe.H.map((Qe => ({
              value: Qe,
              label: ee(`hudLayout:shape_${Qe}`)
            }))),
            value: Qe.hudShape,
            onChange: ee => {
              De((Qe => ({
                ...Qe,
                hudShape: ee
              }))), (0, he.reportAnalyticsClick)({
                id: "hud_layout.shape",
                value: ee
              })
            }
          }), (0, ve.jsx)(Ae.i, {
            name: ee("hudLayout:opacity"),
            min: Fe.g,
            max: 1,
            step: .05,
            initValue: Qe.hudKeyOpacity,
            format: ee => `${Math.round(100*ee)}%`,
            circleInfoText: ee("hudLayout:opacityInfo"),
            onChange: ee => {
              var Qe;
              null === (Qe = Te.current) || void 0 === Qe || Qe.setKeyStyle({
                hudKeyOpacity: ee
              })
            },
            onChangeComplete: ee => {
              (0, Fe.X)(ee), (0, he.reportAnalyticsClick)({
                id: "hud_layout.edit",
                value: "opacity"
              })
            }
          }), (0, ve.jsx)(Nj, {
            colour: Qe.hudKeyColour,
            previewApi: Te
          })]
        }), (0, ve.jsx)(re.T, {
          className: "HudLayoutResetAll",
          analyticsClick: {
            id: "hud_layout.reset_all"
          },
          onClick: () => {
            !async function() {
              const ee = Be.NotificationProvider.showPromptPopup({
                title: "hudLayout:resetAllTitle",
                subtitle: "hudLayout:resetAllSubtitle",
                confirmText: "hudLayout:resetAllConfirm",
                cancelText: "general:cancel",
                destructive: !0
              });
              !0 === await ee.getResult() && (0, Fe.Q)()
            }()
          },
          children: ee("hudLayout:resetAll")
        })]
      })
    }
    const Tj = 350;
    const Uj = [function() {
      const {
        t: ee
      } = (0, le.F)(), [Qe, je] = (0, Me.useState)(!1), ae = (0, Me.useRef)(null);
      return (0, Me.useEffect)((() => {
        var ee;
        Qe && (null === (ee = ae.current) || void 0 === ee || ee.scrollIntoView({
          block: "start",
          behavior: "smooth"
        }))
      }), [Qe]), (0, ve.jsxs)("div", {
        className: "HudLayoutSection",
        children: [(0, ve.jsx)(ze.c, {
          ref: ae,
          icon: "arrows-up-down-left-right",
          title: ee("hudLayout:title"),
          sub: ee("hudLayout:entrySub"),
          expanded: Qe,
          onClick: () => {
            je(!Qe)
          }
        }), Qe && (0, ve.jsx)(Lj, {})]
      })
    }, function() {
      const {
        t: ee
      } = (0, le.F)(), {
        gameState: Qe
      } = (0, oe.n)(["gameState"]), je = (0, Ge.h)((0, we.k)("runningSpeed"), (0, we.k)("walkingSpeed")), Me = !(0, Fe.w)((0, ge.d)().hudElements, "sprint");
      return "inGame" !== Qe || je ? (0, ve.jsx)(Ae.d, {
        label: ee("touchSettings:sprintKey"),
        checked: Me,
        onClick: ee => {
          (0, Fe.S)("sprint", !ee), (0, he.reportAnalyticsClick)({
            id: "touch_settings.sprint_key",
            value: ee ? "show" : "hide"
          })
        },
        circleInfoText: ee("touchSettings:sprintKeyInfo")
      }) : null
    }, function() {
      const {
        t: ee
      } = (0, le.F)(), {
        joystickMode: Qe,
        touchSpeedCurve: je,
        autorun: Me,
        jumpLock: ae,
        touchEdgeGuard: Re
      } = (0, oe.n)(["clientEscMenuOptions"]).clientEscMenuOptions;
      return (0, ve.jsxs)(ve.Fragment, {
        children: [(0, ve.jsx)(Ae.h, {
          label: ee("settingsMenu:joystick"),
          options: ce.Fb.map((Qe => ({
            value: Qe,
            label: ee(Se[Qe])
          }))),
          value: Qe,
          onChange: ee => {
            oe.d.setClientEscMenuOptions({
              joystickMode: ee
            })
          },
          circleInfoText: ee("settingsMenu:joystickInfo")
        }), (0, ve.jsx)(Ae.d, {
          label: ee("settingsMenu:preciseWalking"),
          checked: je,
          onClick: ee => {
            oe.d.setClientEscMenuOptions({
              touchSpeedCurve: ee
            })
          },
          circleInfoText: ee("settingsMenu:preciseWalkingInfo")
        }), (0, ve.jsx)(Ae.d, {
          label: ee("settingsMenu:autoRun"),
          checked: Me,
          onClick: ee => {
            oe.d.setClientEscMenuOptions({
              autorun: ee
            })
          },
          circleInfoText: ee("settingsMenu:autoRunInfo")
        }), (0, ve.jsx)(Ae.d, {
          label: ee("settingsMenu:jumpLock"),
          checked: ae,
          onClick: ee => {
            oe.d.setClientEscMenuOptions({
              jumpLock: ee
            })
          },
          circleInfoText: ee("settingsMenu:jumpLockInfo")
        }), (0, ve.jsx)(Ae.d, {
          label: ee("touchSettings:stopAtEdges"),
          checked: Re,
          onClick: ee => {
            oe.d.setClientEscMenuOptions({
              touchEdgeGuard: ee
            })
          },
          circleInfoText: ee("touchSettings:stopAtEdgesInfo")
        })]
      })
    }, function() {
      return (0, ve.jsx)(pe.e, {})
    }, function() {
      const {
        t: ee
      } = (0, le.F)(), {
        clientEscMenuOptions: Qe
      } = (0, oe.n)(["clientEscMenuOptions"]);
      return (0, te.c)() ? (0, ve.jsx)(Ae.d, {
        label: ee("settingsMenu:vibration"),
        checked: Qe.vibration,
        onClick: ee => {
          oe.d.setClientEscMenuOptions({
            vibration: ee
          })
        },
        circleInfoText: ee("settingsMenu:vibrationInfo")
      }) : null
    }];

    function qj() {
      return (0, ve.jsx)(ve.Fragment, {
        children: Uj.map(((ee, Qe) => (0, ve.jsx)(ee, {}, Qe)))
      })
    }
    var Jj = je(11114),
      Wj = je(11105),
      Cj = je(2052);

    function yj() {
      const {
        t: ee
      } = (0, le.F)(), Qe = (0, Jj.p)(), je = Wj.g.filter((ee => void 0 !== Qe[ee])).length;
      return (0, ve.jsx)("div", {
        className: "ControlsContainer QuickChatPhrasesSection",
        children: (0, ve.jsxs)(bj, {
          title: ee("quickChat:settingsTitle"),
          defaultOpen: !1,
          children: [Wj.g.map(((ee, je) => (0, ve.jsx)(Ij, {
            phraseKey: ee,
            number: je + 1,
            custom: Qe[ee]
          }, ee))), je > 1 && (0, ve.jsx)(re.T, {
            className: "QuickChatPhrasesResetAll",
            onClick: Jj.g,
            children: ee("quickChat:resetAll")
          })]
        })
      })
    }

    function Ij(ee) {
      let {
        phraseKey: Qe,
        number: je,
        custom: ae
      } = ee;
      const {
        t: Re
      } = (0, le.F)(), ne = Re(Qe), Ye = null !== ae && void 0 !== ae ? ae : ne, oe = (0, Me.useRef)(null);
      return (0, Me.useEffect)((() => {
        const ee = oe.current;
        return () => {
          var je;
          ee && (null !== (je = (0, Jj.e)()[Qe]) && void 0 !== je ? je : ne) === Ye && (0, Jj.m)(Qe, ee.value, ne)
        }
      }), [Qe, ne, Ye]), (0, ve.jsxs)("div", {
        className: "ControlRow QuickChatPhraseRow",
        children: [(0, ve.jsx)(Cj.b, {
          domRef: oe,
          className: "QuickChatPhraseInput",
          defaultValue: Ye,
          maxLength: eQ.nd,
          ariaLabel: Re("quickChat:phraseNumber", {
            number: je
          }),
          onEnter: () => {
            var ee;
            null === (ee = oe.current) || void 0 === ee || ee.blur()
          },
          onBlur: () => {
            var ee;
            const je = oe.current;
            je && ((0, Jj.m)(Qe, je.value, ne), je.value = null !== (ee = (0, Jj.e)()[Qe]) && void 0 !== ee ? ee : ne)
          }
        }, Ye), (0, ve.jsx)(re.$, {
          className: "QuickChatPhraseReset",
          disabled: void 0 === ae,
          ariaLabel: Re("quickChat:resetPhrase", {
            number: je
          }),
          onClick: () => {
            (0, Jj.i)(Qe)
          },
          children: (0, ve.jsx)(Te.e, {
            name: "rotate-left"
          })
        })]
      })
    }
    var Hj = je(5913);

    function sj() {
      const {
        t: ee
      } = (0, le.F)(), {
        isTouchScreen: Qe,
        clientEscMenuOptions: je,
        gameState: Re
      } = (0, oe.n)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), ne = (0, we.k)("ezBridging"), Ye = (0, we.k)("ezTowering"), Ne = "inGame" !== Re || !0 === ne, Pe = (0, fe.i)(), pe = null !== Pe && ("inGame" !== Re || !0 === Ye), [, ce] = (0, Me.useReducer)((ee => ee + 1), 0), Se = (0, me.f)(), [he, Ge] = (0, Me.useState)(Hj.i);
      return (0, ve.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [Se && (0, ve.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, ve.jsx)("div", {
            children: ee("controller:settingsControlsNote")
          }), (0, ve.jsx)(re.$, {
            onClick: () => {
              oe.d.set({
                openSettingsCategory: "controller"
              })
            },
            children: ee("controller:settingsOpenController")
          })]
        }), (0, Ke.isTouchscreen)() && !(0, Ke.isMobile)() ? (0, ve.jsx)(ve.Fragment, {
          children: (0, ve.jsx)(Ae.d, {
            label: ee("settingsMenu:useTouchControls"),
            checked: he,
            onClick: ee => {
              (0, Hj.e)(ee), Ge(ee)
            }
          })
        }) : null, Qe && (0, ve.jsx)(qj, {}), (Qe || Se) && (0, ve.jsx)(yj, {}), Ne && (0, ve.jsx)(Ae.d, {
          label: ee("settingsMenu:ezBridging"),
          checked: je.ezBridging,
          onClick: ee => {
            oe.d.setClientEscMenuOptions({
              ezBridging: ee
            })
          },
          circleInfoText: ee("settingsMenu:ezBridgingInfo")
        }), pe && (0, ve.jsx)(Ae.d, {
          label: ee("settingsMenu:ezTowering"),
          checked: je.ezTowering,
          onClick: ee => {
            oe.d.setClientEscMenuOptions({
              ezTowering: ee
            })
          },
          circleInfoText: ee("jump" === Pe ? "ezTowering:jumpInfo" : "settingsMenu:ezToweringInfo")
        }), (0, ve.jsx)(Ae.d, {
          label: ee("settingsMenu:crouchToggle"),
          checked: je.crouchIsToggle,
          onClick: ee => {
            oe.d.setClientEscMenuOptions({
              crouchIsToggle: ee
            })
          },
          circleInfoText: ee("settingsMenu:crouchToggleInfo")
        }), (0, ve.jsx)(Ae.d, {
          label: ee("settingsMenu:hideUiToggle"),
          checked: je.hideUiIsToggle,
          onClick: ee => {
            oe.d.setClientEscMenuOptions({
              hideUiIsToggle: ee
            })
          },
          circleInfoText: ee("settingsMenu:hideUiToggleInfo")
        }), "mouseOnly" !== (0, ie.c)() && (0, ve.jsx)(Ae.i, {
          name: ee("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: je.touchscreenSensitivity,
          onChange: ee => {
            oe.d.setClientEscMenuOptions({
              touchscreenSensitivity: ee
            })
          }
        }), !(0, Ke.isMobile)() && (0, ve.jsx)(Ae.i, {
          name: ee("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: je.mouseSensitivity,
          onChange: ee => {
            oe.d.setClientEscMenuOptions({
              mouseSensitivity: ee
            })
          }
        }), !(0, Ke.isMobile)() && (0, ve.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, ve.jsx)("div", {
            className: "SliderText",
            children: ee("settingsMenu:keyBindings")
          }), ae.f.map((Qe => (0, ve.jsx)(bj, {
            title: ee(Qe.name.translationKey, Qe.name.params),
            defaultOpen: ae.i.has(Qe.id),
            children: Qe.actions.map((ee => (0, ve.jsx)(dj, {
              noaAction: ee,
              forceUpdate: ce,
              clashesWith: Qe.clashesWith,
              showPadGlyph: Se
            }, ee)))
          }, Qe.name.translationKey))), (0, ve.jsx)(re.T, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, ae.z)(), ce()
            },
            children: ee("controls:resetBindings")
          })]
        })]
      })
    }

    function bj(ee) {
      let {
        title: Qe,
        defaultOpen: je,
        children: le
      } = ee;
      const [ae, Re] = (0, Me.useState)(je);
      return (0, ve.jsxs)("div", {
        className: Ye()("ControlsSection", {
          Collapsed: !ae
        }),
        children: [(0, ve.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            Re(!ae)
          },
          children: [(0, ve.jsx)("div", {
            className: "ControlsSectionTitle",
            children: Qe
          }), (0, ve.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), ae && (0, ve.jsx)("div", {
          className: "ControlsSectionRows",
          children: le
        })]
      })
    }

    function dj(ee) {
      let {
        noaAction: Qe,
        forceUpdate: je,
        clashesWith: ne,
        showPadGlyph: oe
      } = ee;
      const {
        t: Ke
      } = (0, le.F)(), ie = (0, Pe.d)(Qe), [Ae, we] = (0, Me.useState)(!1), [fe, me] = (0, Me.useState)("controls:clickToEnterNewBinding"), [pe, ce] = (0, Me.useState)(null), [Se, he] = (0, Me.useState)(null), Ge = (0, Me.useRef)(null);
      (0, Me.useEffect)((() => {
        Ae && Ge.current && Ge.current.focus()
      }), [Ae]);
      const Fe = ae.r[Qe].filter((ee => Re.l[ee]));
      let ge = null;
      const te = [],
        Be = ne.flatMap((ee => {
          var Qe, je;
          return null !== (Qe = null === (je = ae.f.find((Qe => Qe.id === ee))) || void 0 === je ? void 0 : je.actions) && void 0 !== Qe ? Qe : []
        }));
      for (const le of Be) {
        if (le === Qe) continue;
        const ee = ae.r[le];
        for (const Qe of ee) Fe.includes(Qe) && te.push(Ke(ae.t[le].translationKey, ae.t[le].params))
      }
      te.length > 0 && (ge = Ke("controls:sharedBindingsWarning") + " ", ge += te.join(", "));
      const ze = () => {
          we(!1), ce(null), me("controls:clickToEnterNewBinding"), he(null)
        },
        Le = () => "BindingInput_" + Qe;
      return (0, ve.jsxs)("div", {
        className: Ye()("ControlRow", {
          WarningBorder: null !== ge
        }),
        children: [(0, ve.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, ve.jsxs)("div", {
            className: "ControlName",
            children: [Ke(ae.t[Qe].translationKey, ae.t[Qe].params), oe && ie && (0, ve.jsx)(Ne.e, {
              glyph: ie,
              className: "ControlPadGlyph"
            })]
          }), (0, ve.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, ve.jsxs)("div", {
              className: "ControlBindingsList",
              children: [Fe.map((ee => (0, ve.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, ve.jsx)("div", {
                  children: (0, ae.k)(ee)
                }), (0, ve.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const le = (0, ae.v)(Qe, ee);
                    le.isError() ? he(le.asError().message) : he(null), je()
                  },
                  children: "\xd7"
                })]
              }, ee))), !Ae && (0, ve.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                onClick: () => {
                  we(!0), he(null)
                },
                children: (0, ve.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), Ae && (0, ve.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, ve.jsxs)("div", {
                className: "InputContainer",
                children: [(0, ve.jsx)("div", {
                  className: "InputOverlay",
                  children: pe ? (0, ae.k)(pe) : (0, ve.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: Ke(fe)
                  })
                }), (0, ve.jsx)("input", {
                  ref: Ge,
                  id: Le(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: ee => {
                    if ("Escape" === ee.code) return ze(), ee.preventDefault(), void ee.stopPropagation();
                    const Qe = ee.code;
                    Re.d.includes(Qe) ? (he(null), ce(Qe)) : (he("controls:keyIsReserved"), ce(null)), ee.preventDefault(), ee.stopPropagation()
                  },
                  onMouseDown: ee => {
                    const Qe = "Mouse" + (ee.button + 1);
                    document.activeElement && document.activeElement.id === Le() ? Re.d.includes(Qe) ? (he(null), ce(Qe)) : (he("controls:keyIsReserved"), ce(null)) : me("controls:enterNewBinding"), ee.stopPropagation()
                  },
                  onBlur: () => {
                    me("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, ve.jsx)(re.i, {
                onPointerDown: ee => {
                  ee.preventDefault()
                },
                onClick: () => {
                  (0, ae.e)(Qe, pe), je(), ze()
                },
                className: "ControlBindingAddButton",
                disabled: null === pe,
                children: Ke("general:add")
              }), (0, ve.jsx)("div", {
                className: "ControlBindingAddCancel",
                onClick: () => {
                  ze()
                },
                children: "\xd7"
              })]
            }), Se && (0, ve.jsx)("div", {
              className: "ControlBindingError",
              children: Ke(Se)
            })]
          })]
        }), ge && (0, ve.jsx)("div", {
          className: "ControlRowWarning",
          children: ge
        })]
      })
    }
  },
  11227: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Re
    });
    var le = je(69),
      Me = je(1676),
      ae = je(1515);
    const Re = (0, le.forwardRef)((function(ee, Qe) {
      let {
        icon: je,
        title: le,
        sub: Re,
        expanded: ne,
        onClick: Ye
      } = ee;
      return (0, ae.jsxs)("button", {
        ref: Qe,
        type: "button",
        className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
        "aria-expanded": ne,
        onClick: Ye,
        children: [(0, ae.jsx)(Me.e, {
          name: je,
          className: "FeaturedSettingsEntryIcon"
        }), (0, ae.jsxs)("span", {
          className: "FeaturedSettingsEntryText",
          children: [(0, ae.jsx)("span", {
            className: "FeaturedSettingsEntryTitle",
            children: le
          }), (0, ae.jsx)("span", {
            className: "FeaturedSettingsEntrySub",
            children: Re
          })]
        }), (0, ae.jsx)("span", {
          className: "FeaturedSettingsEntryChevron",
          children: "\u25be"
        })]
      })
    }))
  },
  11288: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Re
    });
    var le = je(1315),
      Me = je.n(le),
      ae = je(1515);

    function Re(ee) {
      let {
        label: Qe,
        value: je,
        swatches: le,
        customLabel: Re,
        onChange: ne
      } = ee;
      const Ye = !le.some((ee => ee.colour === je));
      return (0, ae.jsxs)("div", {
        className: "SettingBox SettingsColourRow",
        children: [(0, ae.jsx)("div", {
          className: "SliderText",
          children: Qe
        }), (0, ae.jsxs)("div", {
          className: "SettingsSwatches",
          role: "radiogroup",
          "aria-label": Qe,
          children: [le.map((ee => (0, ae.jsx)("button", {
            type: "button",
            role: "radio",
            "aria-checked": ee.colour === je,
            "aria-label": ee.label,
            "data-pad-focusable": !0,
            className: Me()("SettingsSwatch", {
              Selected: ee.colour === je
            }),
            style: {
              background: ee.colour
            },
            onClick: () => {
              ne(ee.colour)
            }
          }, ee.colour))), (0, ae.jsx)("label", {
            className: Me()("SettingsSwatch SettingsSwatchCustom", {
              Selected: Ye
            }),
            style: Ye ? {
              background: je
            } : void 0,
            title: Re,
            "data-pad-focusable": !0,
            children: (0, ae.jsx)("input", {
              type: "color",
              "aria-label": Re,
              value: je,
              onChange: ee => {
                ne(ee.target.value)
              }
            })
          })]
        })]
      })
    }
  },
  11284: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Me
    });
    var le = je(69);

    function Me(ee, Qe) {
      (0, le.useEffect)((() => {
        var je;
        null === (je = ee.current) || void 0 === je || je.toggleAttribute("inert", Qe)
      }), [ee, Qe])
    }
  },
  10993: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Pe,
      g: () => Ne,
      h: () => oe,
      l: () => me,
      p: () => pe,
      s: () => ie
    });
    var le = je(2043),
      Me = je(2121);
    const ae = ee => ee >= 56320 && ee <= 57343,
      Re = ee => ee >= 55296 && ee <= 56319,
      ne = (ee, Qe) => Qe >= 2 && ae(ee.charCodeAt(Qe - 1)) && Re(ee.charCodeAt(Qe - 2)) ? Qe - 2 : Math.max(0, Qe - 1),
      Ye = (ee, Qe) => {
        let je;
        var le, Me;
        return je = ee.start !== ee.end ? Qe < 0 ? ee.start : ee.end : Qe < 0 ? ne(ee.value, ee.start) : (le = ee.value, (Me = ee.start) + 1 < le.length && Re(le.charCodeAt(Me)) && ae(le.charCodeAt(Me + 1)) ? Me + 2 : Math.min(le.length, Me + 1)), {
          value: ee.value,
          start: je,
          end: je
        }
      },
      re = ["text", "search", "url", "email", "tel", "password", "number"],
      oe = ee => !(!(0, Me.d)(ee) || ee.isContentEditable || ee.hasAttribute("data-pad-no-osk")) && (ee instanceof HTMLTextAreaElement || ee instanceof HTMLInputElement && re.includes(ee.type)),
      Ke = ee => null !== ee.selectionStart,
      ie = ee => {
        var Qe, je;
        const {
          value: le
        } = ee;
        return {
          value: le,
          start: null !== (Qe = ee.selectionStart) && void 0 !== Qe ? Qe : le.length,
          end: null !== (je = ee.selectionEnd) && void 0 !== je ? je : le.length
        }
      },
      Ae = (ee, Qe, je) => {
        if (ee.readOnly) return;
        const Me = ee instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(Me, "value").set.call(ee, Qe.value), Ke(ee) && ee.setSelectionRange(Qe.start, Qe.end), (0, le.e)(ee, new InputEvent("input", {
          bubbles: !0,
          inputType: je
        }))
      };
    let we = !1;
    const fe = (ee, Qe) => !!document.execCommand(ee, !1, Qe) || (we || (we = !0, console.warn(`execCommand("${ee}") failed; the on-screen keyboard is setting the value directly`)), !1),
      Ne = (ee, Qe) => {
        fe("insertText", Qe) || Ae(ee, function(ee, Qe) {
          let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
          const le = ee.value.slice(0, ee.start),
            Me = ee.value.slice(ee.end);
          let ae = je < 0 ? Qe.length : Math.max(0, je - le.length - Me.length);
          ae > 0 && ae < Qe.length && Re(Qe.charCodeAt(ae - 1)) && ae--;
          const ne = Qe.slice(0, ae),
            Ye = le.length + ne.length;
          return {
            value: le + ne + Me,
            start: Ye,
            end: Ye
          }
        }(ie(ee), Qe, ee.maxLength), "insertText")
      },
      Pe = ee => {
        fe("delete") || Ae(ee, (ee => {
          const Qe = ee.start === ee.end ? ne(ee.value, ee.start) : ee.start;
          return {
            value: ee.value.slice(0, Qe) + ee.value.slice(ee.end),
            start: Qe,
            end: Qe
          }
        })(ie(ee)), "deleteContentBackward")
      },
      me = (ee, Qe) => {
        if (!Ke(ee)) return;
        const je = Ye(ie(ee), Qe);
        ee.setSelectionRange(je.start, je.end)
      },
      pe = ee => {
        Ke(ee) && 0 === ee.selectionStart && 0 === ee.selectionEnd && ee.setSelectionRange(ee.value.length, ee.value.length)
      }
  },
  11178: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Ye
    });
    var le = je(20),
      Me = je(2716),
      ae = je(1638),
      Re = je(1704),
      ne = je(5799);
    const Ye = async () => {
      if ((0, Re.k)()) {
        if (!0 !== await ae.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            destructive: !0
          }).getResult() || "inGame" !== le.d.get("gameState")) return
      }
      const ee = await (0, ne.c)();
      "stay" !== ee && "inGame" === le.d.get("gameState") && ("save" === ee && (0, ne.f)(), (0, Me.f)())
    }
  },
  11180: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Ye,
      c: () => ae,
      g: () => Re,
      i: () => Me,
      j: () => ne
    });
    var le = je(2412);
    const Me = "controllerPadShopOpen",
      ae = ee => le.r.includes(ee),
      Re = ee => Object.values(ee).some((ee => !1 !== ee.canBuy && !ee.isRewardedAd)),
      ne = (ee, Qe, je) => {
        var le, Me, Re, ne;
        const Ye = ee.filter((ee => !ae(ee))),
          re = null !== Qe && ee.includes(Qe) ? Qe : null;
        return null !== re && !ae(re) && je(re) ? re : null !== (le = null !== (Me = null !== (Re = null !== (ne = Ye.find(je)) && void 0 !== ne ? ne : Ye[0]) && void 0 !== Re ? Re : re) && void 0 !== Me ? Me : ee[0]) && void 0 !== le ? le : null
      },
      Ye = ee => ee.userInput || ee.isRewardedAd || "boolean" === typeof ee.isSelected ? null : JSON.stringify([ee.image, ee.cost, ee.currency, ee.amount, ee.customTitle, ee.buyButtonText, ee.description, ee.canBuy])
  },
  11203: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => re,
      f: () => oe
    });
    var le = je(69),
      Me = je(1765),
      ae = je(2375),
      Re = je(1726),
      ne = je(1750),
      Ye = je(1515);
    const re = () => {
        const ee = (0, Re.v)();
        if ((0, le.useEffect)((() => {
            (0, Re.l)()
          }), []), !ee) return null;
        const {
          ControllerCategory: Qe
        } = ee;
        return (0, Ye.jsx)(ne.e, {
          children: (0, Ye.jsx)(Qe, {})
        })
      },
      oe = () => {
        var ee;
        const Qe = (0, Re.v)(),
          [, je] = (0, le.useReducer)((ee => ee + 1), 0);
        return (0, Me.e)(ae.e, je), null !== (ee = null === Qe || void 0 === Qe ? void 0 : Qe.hasActivePad()) && void 0 !== ee && ee
      }
  },
  10984: (ee, Qe, je) => {
    je.d(Qe, {
      D: () => ge,
      E: () => Se,
      I: () => he,
      L: () => Ne,
      N: () => Ye,
      O: () => oe,
      b: () => Pe,
      f: () => Fe,
      g: () => ve,
      h: () => ce,
      k: () => we,
      m: () => fe,
      q: () => ie,
      u: () => Ae,
      w: () => Ge,
      z: () => re
    });
    var le = je(28),
      Me = je(2043),
      ae = je(10986),
      Re = je(10993),
      ne = je(2785);
    const Ye = ee => (0, Re.h)(ee),
      re = ee => {
        const Qe = ee.getBoundingClientRect();
        return {
          x: Qe.left + Qe.width / 2,
          y: Qe.top + Qe.height / 2
        }
      },
      oe = (ee, Qe, je) => ({
        bubbles: !0,
        cancelable: !0,
        composed: !0,
        view: window,
        clientX: ee.x,
        clientY: ee.y,
        screenX: ee.x,
        screenY: ee.y,
        button: Qe,
        buttons: je,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: !0
      }),
      Ke = (ee, Qe) => {
        (0, Me.e)(ee, Qe)
      },
      ie = function(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const le = 0 === je ? 1 : 2;
        Ke(ee, new PointerEvent("pointerdown", oe(Qe, je, le))), Ke(ee, new MouseEvent("mousedown", oe(Qe, je, le)))
      },
      Ae = function(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        Ke(ee, new PointerEvent("pointerup", oe(Qe, je, 0))), Ke(ee, new MouseEvent("mouseup", oe(Qe, je, 0)))
      },
      we = function(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        ie(ee, Qe, je), Ae(ee, Qe, je), Ke(ee, 0 === je ? new MouseEvent("click", oe(Qe, 0, 0)) : new MouseEvent("contextmenu", oe(Qe, 2, 0)))
      },
      fe = function(ee, Qe, je) {
        let {
          leaveBelow: le = null,
          enterBelow: Me = null
        } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        if (ee !== Qe) {
          if (null !== ee && void 0 !== ee && ee.isConnected) {
            const Me = {
              ...oe(je, 0, 0),
              relatedTarget: Qe
            };
            Ke(ee, new PointerEvent("pointerout", Me)), Ke(ee, new MouseEvent("mouseout", Me));
            const ae = ee => !!Qe && ee.contains(Qe) || !!le && ee.contains(le);
            for (let Qe = ee; Qe && !ae(Qe); Qe = Qe.parentElement) Ke(Qe, new PointerEvent("pointerleave", {
              ...Me,
              bubbles: !1
            })), Ke(Qe, new MouseEvent("mouseleave", {
              ...Me,
              bubbles: !1
            }))
          }
          if (Qe) {
            const le = {
              ...oe(je, 0, 0),
              relatedTarget: ee
            };
            Ke(Qe, new PointerEvent("pointerover", le)), Ke(Qe, new MouseEvent("mouseover", le));
            const ae = [],
              Re = Qe => !(null === ee || void 0 === ee || !ee.isConnected) && Qe.contains(ee) || !!Me && Qe.contains(Me);
            for (let ee = Qe; ee && !Re(ee); ee = ee.parentElement) ae.push(ee);
            for (const ee of ae.reverse()) Ke(ee, new PointerEvent("pointerenter", {
              ...le,
              bubbles: !1
            })), Ke(ee, new MouseEvent("mouseenter", {
              ...le,
              bubbles: !1
            }));
            Ke(Qe, new PointerEvent("pointermove", oe(je, 0, 0))), Ke(Qe, new MouseEvent("mousemove", oe(je, 0, 0)))
          }
        } else Qe && (Ke(Qe, new PointerEvent("pointermove", oe(je, 0, 0))), Ke(Qe, new MouseEvent("mousemove", oe(je, 0, 0))))
      },
      Ne = ee => {
        le.i.iK(ae.f, ee)
      },
      Pe = ee => {
        if (Ye(ee)) return void Ne(ee);
        const Qe = ee.hasAttribute("data-pad-focusable") ? ee.querySelector("a[href]") : null,
          je = null !== Qe && void 0 !== Qe ? Qe : ee;
        we(je, re(je))
      },
      me = ".Dropdown-root.is-open",
      pe = ee => {
        const Qe = ee.querySelector(".Dropdown-control");
        return Pe(Qe), Qe
      },
      ce = ee => {
        var Qe;
        const je = null !== (Qe = ee.closest(me)) && void 0 !== Qe ? Qe : ee.querySelector(me);
        return je ? pe(je) : null
      },
      ve = ee => {
        for (const Qe of document.querySelectorAll(me)) Qe.contains(ee) || pe(Qe)
      },
      Se = ee => null !== ee.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
      he = ee => {
        const Qe = ee ? document.elementFromPoint(ee.x, ee.y) : null;
        return !(null === Qe || void 0 === Qe || !Qe.closest("[data-pad-repeat]"))
      },
      Ge = ee => {
        var Qe;
        return null !== (Qe = [...ee.querySelectorAll("[data-pad-back]")].find(ne.m)) && void 0 !== Qe ? Qe : null
      },
      Fe = ee => {
        const Qe = Ge(ee);
        return !!Qe && (Pe(Qe), !0)
      },
      ge = ee => {
        var Qe, je, le, Me;
        return null !== (Qe = null !== (je = null !== (le = ee.getAttribute("data-pad-key")) && void 0 !== le ? le : ee.getAttribute("href")) && void 0 !== je ? je : null === (Me = ee.querySelector("a[href]")) || void 0 === Me ? void 0 : Me.getAttribute("href")) && void 0 !== Qe ? Qe : null
      }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);