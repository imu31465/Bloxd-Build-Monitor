export const id = 205;
export const ids = [205];
export const modules = {
  12669: (ee, Pe, Ne) => {
    function Me(ee) {
      return !(!ee.lobbyLeaderboardInfo && !ee.lobbyManage)
    }

    function qe(ee, Pe) {
      return "inGame" === ee && Me(Pe)
    }
    Ne.d(Pe, {
      e: () => Me,
      g: () => qe
    })
  },
  12878: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => te
    });
    var Me = Ne(23),
      qe = Ne(1535),
      ye = Ne(10286),
      Ye = Ne(1411);

    function te(ee) {
      let {
        note: Pe
      } = ee;
      const {
        t: Ne
      } = (0, qe.D)(), {
        clientEscMenuOptions: te
      } = (0, Me.m)(["clientEscMenuOptions"]);
      return (0, Ye.jsx)(ye.d, {
        label: Ne("touchSettings:actionButtons"),
        checked: te.touchActionButtons,
        onClick: ee => {
          Me.d.setClientEscMenuOptions({
            touchActionButtons: ee
          })
        },
        circleInfoText: Ne("touchSettings:actionButtonsInfo"),
        note: Pe
      })
    }
  },
  12866: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => MM,
      e: () => NM
    });
    var Me = Ne(1535),
      qe = Ne(64),
      ye = Ne(2617),
      Ye = Ne(2624),
      te = Ne(1373),
      le = Ne.n(te),
      se = Ne(1623),
      Qe = Ne(1974),
      xe = Ne(23),
      Re = Ne(99),
      Le = Ne(804),
      me = Ne(10286),
      he = Ne(4262),
      ue = Ne(2626),
      He = Ne(2632),
      Xe = Ne(12871),
      de = Ne(12878),
      Ve = Ne(449),
      Fe = Ne(1411);
    const Se = {
      floating: "settingsMenu:joystickFloating",
      fixed_shown: "settingsMenu:joystickFixed",
      fixed_hidden: "settingsMenu:joystickHidden"
    };

    function Ze() {
      const {
        t: ee
      } = (0, Me.D)(), {
        joystickMode: Pe,
        touchSpeedCurve: Ne,
        autorun: qe,
        jumpLock: ye,
        touchEdgeGuard: Ye
      } = (0, xe.m)(["clientEscMenuOptions"]).clientEscMenuOptions;
      return (0, Fe.jsxs)(Fe.Fragment, {
        children: [(0, Fe.jsx)(me.e, {
          label: ee("settingsMenu:joystick"),
          options: Ve.vb.map((Pe => ({
            value: Pe,
            label: ee(Se[Pe])
          }))),
          value: Pe,
          onChange: ee => {
            xe.d.setClientEscMenuOptions({
              joystickMode: ee
            })
          },
          circleInfoText: ee("settingsMenu:joystickInfo")
        }), (0, Fe.jsx)(me.d, {
          label: ee("settingsMenu:preciseWalking"),
          checked: Ne,
          onClick: ee => {
            xe.d.setClientEscMenuOptions({
              touchSpeedCurve: ee
            })
          },
          circleInfoText: ee("settingsMenu:preciseWalkingInfo")
        }), (0, Fe.jsx)(me.d, {
          label: ee("settingsMenu:autoRun"),
          checked: qe,
          onClick: ee => {
            xe.d.setClientEscMenuOptions({
              autorun: ee
            })
          },
          circleInfoText: ee("settingsMenu:autoRunInfo")
        }), (0, Fe.jsx)(me.d, {
          label: ee("settingsMenu:jumpLock"),
          checked: ye,
          onClick: ee => {
            xe.d.setClientEscMenuOptions({
              jumpLock: ee
            })
          },
          circleInfoText: ee("settingsMenu:jumpLockInfo")
        }), (0, Fe.jsx)(me.d, {
          label: ee("touchSettings:stopAtEdges"),
          checked: Ye,
          onClick: ee => {
            xe.d.setClientEscMenuOptions({
              touchEdgeGuard: ee
            })
          },
          circleInfoText: ee("touchSettings:stopAtEdgesInfo")
        })]
      })
    }
    var je = Ne(1993),
      Ke = Ne(12884),
      ze = Ne(4317),
      We = Ne(4397);

    function ke() {
      const {
        t: ee
      } = (0, Me.D)(), {
        gameState: Pe
      } = (0, xe.m)(["gameState"]), Ne = (0, Ke.h)((0, he.j)("runningSpeed"), (0, he.j)("walkingSpeed")), qe = !(0, ze.x)((0, We.d)().hudElements, "sprint");
      return "inGame" !== Pe || Ne ? (0, Fe.jsx)(me.d, {
        label: ee("touchSettings:sprintKey"),
        checked: qe,
        onClick: ee => {
          (0, ze.$)("sprint", !ee), (0, je.reportAnalyticsClick)({
            id: "touch_settings.sprint_key",
            value: ee ? "show" : "hide"
          })
        },
        circleInfoText: ee("touchSettings:sprintKeyInfo")
      }) : null
    }
    var De = Ne(12887);

    function Je() {
      const {
        t: ee
      } = (0, Me.D)(), {
        clientEscMenuOptions: Pe
      } = (0, xe.m)(["clientEscMenuOptions"]);
      return (0, De.d)() ? (0, Fe.jsx)(me.d, {
        label: ee("settingsMenu:vibration"),
        checked: Pe.vibration,
        onClick: ee => {
          xe.d.setClientEscMenuOptions({
            vibration: ee
          })
        },
        circleInfoText: ee("settingsMenu:vibrationInfo")
      }) : null
    }
    var ve = Ne(80),
      pe = Ne(12894),
      Ae = Ne(1874),
      ne = Ne(1838),
      Ue = Ne(1906),
      we = Ne(12900);

    function Ee(ee) {
      let {
        className: Pe,
        keepPlace: Ne
      } = ee;
      return Ne ? (0, Fe.jsx)("div", {
        className: le()(Pe, "Placeholder")
      }) : null
    }

    function Te(ee) {
      let {
        id: Pe,
        elements: Ne,
        actionButtons: qe,
        keyNames: ye,
        className: Ye,
        keepPlace: te,
        onHidden: le
      } = ee;
      const {
        t: se
      } = (0, Me.D)();
      if (!we.i[Pe].hide) return (0, Fe.jsx)(Ee, {
        className: Ye,
        keepPlace: te
      });
      const xe = (0, ze.x)(Ne, Pe);
      return (0, Fe.jsx)(Qe.Z, {
        className: Ye,
        ariaLabel: se(xe ? "hudLayout:showElement" : "hudLayout:hideElement", {
          name: (0, we.v)(Pe, qe, se, ye)
        }),
        pressed: !xe,
        onClick: () => {
          le(Pe, !xe)
        },
        children: (0, Fe.jsx)(Ae.b, {
          name: xe ? "eye-slash" : "eye"
        })
      })
    }

    function oe(ee) {
      let {
        id: Pe,
        elements: Ne,
        actionButtons: qe,
        keyNames: ye,
        className: Ye,
        keepPlace: te,
        onlyWhenMoved: le,
        locked: se,
        onReset: xe
      } = ee;
      const {
        t: Re
      } = (0, Me.D)(), Le = (0, ze.S)(Ne[Pe]);
      return le && Le ? (0, Fe.jsx)(Ee, {
        className: Ye,
        keepPlace: te
      }) : (0, Fe.jsx)(Qe.Z, {
        className: Ye,
        disabled: Le || se,
        ariaLabel: Re("hudLayout:resetElement", {
          name: (0, we.v)(Pe, qe, Re, ye)
        }),
        analyticsClick: {
          id: "hud_layout.reset_element",
          value: Pe
        },
        onClick: ee => {
          le && re(ee.currentTarget), xe(Pe)
        },
        children: (0, Fe.jsx)(Ae.b, {
          name: "rotate-left"
        })
      })
    }

    function ge(ee) {
      let {
        id: Pe,
        actionButtons: Ne,
        keyNames: qe,
        className: ye,
        keepPlace: Ye,
        locked: te,
        lockable: le,
        onLocked: se
      } = ee;
      const {
        t: xe
      } = (0, Me.D)();
      return le || te ? (0, Fe.jsx)(Qe.Z, {
        className: ye,
        ariaLabel: xe(te ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
          name: (0, we.v)(Pe, Ne, xe, qe)
        }),
        pressed: te,
        active: te,
        analyticsClick: {
          id: "hud_layout.edit",
          value: `${te?"unlock":"lock"}:${Pe}`
        },
        onClick: () => {
          se(Pe, !te)
        },
        children: (0, Fe.jsx)(Ae.b, {
          name: te ? "lock" : "lock-open"
        })
      }) : (0, Fe.jsx)(Ee, {
        className: ye,
        keepPlace: Ye
      })
    }

    function Ge(ee) {
      let {
        className: Pe,
        open: Ne,
        name: qe,
        onToggle: ye
      } = ee;
      const {
        t: Ye
      } = (0, Me.D)();
      return (0, Fe.jsx)(Qe.Z, {
        className: Pe,
        ariaLabel: Ye(Ne ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
          name: qe
        }),
        pressed: Ne,
        analyticsClick: {
          id: "hud_layout.children",
          value: Ne ? "close" : "open"
        },
        onClick: () => {
          ye(!Ne)
        },
        children: (0, Fe.jsx)(Ae.b, {
          name: Ne ? "angle-up" : "angle-down"
        })
      })
    }

    function re(ee) {
      const Pe = ee.closest("[data-hud-row]"),
        Ne = null === Pe || void 0 === Pe ? void 0 : Pe.querySelector(".HudElementRowName");
      Pe && Ne && function(ee, Pe) {
        var Ne;
        ee.contains(document.activeElement) && Pe.focus({
          preventScroll: !0
        }), null === (Ne = (0, Ue.d)()) || void 0 === Ne || Ne.handOverPadFocus(ee, Pe)
      }(Pe, Ne)
    }

    function Be() {
      const {
        t: ee
      } = (0, Me.D)();
      return (0, Fe.jsx)(Qe.Z, {
        className: "HudFixJoystickButton",
        analyticsClick: {
          id: "hud_layout.fix_joystick"
        },
        onClick: ee => {
          re(ee.currentTarget), xe.d.setClientEscMenuOptions({
            joystickMode: "fixed_shown"
          })
        },
        children: ee("hudLayout:fixJoystick")
      })
    }
    var Ce = Ne(1639),
      fe = Ne(5008),
      Ie = Ne(5714),
      ie = Ne(12905),
      Oe = Ne(12908);
    const ce = 1.65,
      ae = .68,
      be = 1,
      eP = 14,
      PP = /[\u2e80-\ua4cf\uac00-\ud7af\uf900-\ufaff\uff00-\uffef\u{20000}-\u{3fffd}\p{Extended_Pictographic}]/u,
      NP = 5,
      MP = ["Above", "Below", "Left", "Right"],
      qP = (ee, Pe) => ee.left <= Pe.left && ee.top <= Pe.top && ee.right >= Pe.right && ee.bottom >= Pe.bottom;
    var yP = Ne(4389),
      YP = Ne(4402),
      tP = Ne(6197),
      lP = Ne(459),
      sP = Ne(12915);
    const QP = ee => ({
      [we.f]: ee
    });

    function xP(ee) {
      let {
        id: Pe,
        slot: Ne,
        icon: Me,
        label: ye,
        hidden: Ye,
        className: te,
        face: se
      } = ee;
      const Qe = (0, qe.useRef)(null);
      return (0, qe.useLayoutEffect)((() => {
        se && Qe.current && (0, sP.m)(Qe.current, se)
      }), [se]), (0, Fe.jsxs)("div", {
        className: le()("TouchKeyHit", `TouchSlot${Ne}`, te, {
          HudPreviewGhost: Ye.has(Pe)
        }),
        ...QP(Pe),
        children: [se && (0, Fe.jsx)("div", {
          ref: Qe,
          className: le()("TouchKey", {
            Labelled: se.classList.contains("Labelled")
          })
        }), !se && (0, Fe.jsxs)("div", {
          className: le()("TouchKey", {
            Labelled: void 0 !== ye
          }),
          children: [Me && (0, Fe.jsx)(Ae.b, {
            name: Me
          }), void 0 !== ye && (0, Fe.jsx)("span", {
            className: "TouchKeyLabel",
            children: ye
          })]
        })]
      })
    }

    function RP(ee) {
      let {
        item: Pe,
        selected: Ne
      } = ee;
      const Me = (0, qe.useRef)(null);
      return (0, qe.useLayoutEffect)((() => {
        Me.current && (0, sP.m)(Me.current, Pe)
      }), [Pe]), (0, Fe.jsx)("div", {
        ref: Me,
        className: le()("InvenItem", {
          Selected: Ne
        })
      })
    }
    const LP = {
      emotes: "face-smile",
      perspective: "video",
      settings: "gear"
    };

    function mP(ee) {
      let {
        id: Pe,
        hidden: Ne,
        parked: Me,
        unslotted: qe
      } = ee;
      return (0, Fe.jsx)("div", {
        className: le()("TopRightIcon", YP.u[Pe], {
          HudPreviewGhost: Ne.has(Pe),
          [yP.e]: void 0 !== Me,
          [yP.i]: qe
        }),
        style: void 0 === Me ? void 0 : {
          "--parked": Me
        },
        children: (0, Fe.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          ...QP(Pe),
          children: (0, Fe.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, Fe.jsx)(Ae.b, {
              name: LP[Pe]
            })
          })
        })
      })
    }

    function hP(ee) {
      let {
        portraitPhone: Pe,
        hidden: Ne,
        moved: Me
      } = ee;
      const qe = [...ze.L].reverse(),
        ye = qe.filter((ee => Ne.has(ee) && !Me.has(ee)));
      return (0, Fe.jsx)("div", {
        className: le()("TopRightIcons TouchInGame", {
          Column: Pe
        }),
        children: qe.map((ee => {
          const Pe = ye.indexOf(ee);
          return (0, Fe.jsx)(mP, {
            id: ee,
            hidden: Ne,
            parked: Pe < 0 ? void 0 : Pe,
            unslotted: Ne.has(ee) && Me.has(ee)
          }, ee)
        }))
      })
    }

    function uP() {
      return (0, Fe.jsx)("div", {
        className: "SocialBarContainer",
        children: (0, Fe.jsx)("div", {
          className: "SocialBarOuter",
          children: (0, Fe.jsx)("div", {
            className: "SocialBar",
            children: (0, Fe.jsx)("div", {
              className: "CondensedSocialBarInner",
              children: (0, Fe.jsx)("div", {
                className: "CondensedSectionsContainer",
                children: (0, Fe.jsxs)("div", {
                  className: "CondensedSections",
                  children: [(0, Fe.jsxs)("div", {
                    className: "CondensedSection CondensedSectionFriendRequests",
                    children: [(0, Fe.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, Fe.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, Fe.jsx)(Ae.b, {
                        name: "user-clock"
                      })
                    })]
                  }), (0, Fe.jsx)("div", {
                    className: "SocialBarDividerContainer",
                    children: (0, Fe.jsx)("div", {
                      className: "SocialBarDivider"
                    })
                  }), (0, Fe.jsxs)("div", {
                    className: "CondensedSection CondensedSectionOnlineFriends",
                    children: [(0, Fe.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, Fe.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, Fe.jsx)(Ae.b, {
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
    const HP = [{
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

    function XP(ee) {
      let {
        ghost: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Me.D)();
      return (0, Fe.jsx)("div", {
        className: le()("EffectInfosWrapper", {
          HudPreviewGhost: Pe
        }),
        ...QP("effects"),
        children: HP.map((ee => {
          let {
            icon: Pe,
            labelKey: Me,
            level: qe,
            leftMs: ye
          } = ee;
          return (0, Fe.jsxs)("div", {
            className: "EffectInfo",
            children: [(0, Fe.jsx)("span", {
              className: "EffectInfoIcon HudPreviewEffectIcon",
              children: (0, Fe.jsx)(Ae.b, {
                name: Pe
              })
            }), (0, Fe.jsxs)("div", {
              className: le()("EffectInfoRightSide", {
                Untimed: null === ye
              }),
              children: [(0, Fe.jsxs)("div", {
                className: "EffectInfoNameWrapper",
                children: [(0, Fe.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: Ne(Me)
                }), qe > 1 && (0, Fe.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: (0, lP.H)(qe)
                })]
              }), null !== ye && (0, Fe.jsx)("div", {
                className: "EffectInfoDuration SmallTextLight",
                children: (0, lP.fb)(ye)
              })]
            })]
          }, Me)
        }))
      })
    }
    const dP = {
        J: "JumpKey",
        C: "CrouchKey"
      },
      VP = {
        P: {
          icon: "crosshairs",
          labelKey: "touchKeys:scope"
        },
        X: {
          icon: "feather-pointed",
          labelKey: "touchKeys:fly"
        }
      },
      FP = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      SP = {
        0: "swords",
        1: "hammer",
        2: "cube",
        3: "cubes",
        5: "cookie"
      };

    function ZP(ee) {
      let {
        presence: Pe,
        portraitPhone: Ne,
        hidden: qe,
        actionButtons: ye,
        joystickFixed: Ye,
        keysAbove: te,
        auraBar: Qe,
        moved: xe
      } = ee;
      const {
        t: Le
      } = (0, Me.D)(), {
        faces: me,
        items: he
      } = Pe, ue = ee => ({
        HudPreviewGhost: (0, we.F)(ee).some((ee => qe.has(ee)))
      });
      return (0, Fe.jsxs)("div", {
        className: "InGameUi HudPreviewInGameUi",
        children: [(0, Fe.jsx)("div", {
          className: "InGameHeaderContainer Touchscreen",
          children: (0, Fe.jsxs)("div", {
            className: "InGameHeader",
            children: [(0, Fe.jsx)("div", {
              className: "InGameHeaderLogo",
              children: "bloxd.io"
            }), (0, Fe.jsx)("div", {
              className: "InGameHeaderSpacer"
            }), (0, Fe.jsx)("div", {
              className: "InGameHeaderGameName",
              children: Le("hudLayout:previewGameName")
            })]
          })
        }), (0, Fe.jsx)("div", {
          className: "TopLeftElements",
          children: (0, Fe.jsx)("div", {
            className: "InGameHeaderAndChat",
            children: (0, Fe.jsxs)("div", {
              className: "Chat",
              children: [(0, Fe.jsx)("div", {
                className: "ChatMessages HideScrollbar",
                children: [Le("hudLayout:previewChatLine"), Le("hudLayout:previewChatJoined", {
                  name: "Arthur"
                }), Le("hudLayout:previewChatJoined", {
                  name: "Alex"
                })].map((ee => (0, Fe.jsx)("div", {
                  className: "MessageWrapper",
                  children: (0, Fe.jsx)("div", {
                    className: "TextFromServer",
                    children: (0, Fe.jsx)("div", {
                      className: "IndividualText",
                      children: ee
                    })
                  })
                }, ee)))
              }), (0, Fe.jsxs)("div", {
                className: "ChatIcons",
                children: [(0, Fe.jsx)("button", {
                  type: "button",
                  tabIndex: -1,
                  className: le()("ChatIconWrapper SmallTextLight", ue("chat")),
                  ...QP("chat"),
                  children: (0, Fe.jsx)(Ae.b, {
                    name: "comment-dots",
                    className: "ChatIcon"
                  })
                }), (0, Fe.jsx)("div", {
                  className: "QuickChat",
                  children: (0, Fe.jsx)("button", {
                    type: "button",
                    tabIndex: -1,
                    className: le()("QuickChatIconWrapper SmallTextLight", ue("quickChat")),
                    ...QP("quickChat"),
                    children: (0, Fe.jsx)(Ae.b, {
                      name: "comment-smile",
                      className: "QuickChatIcon"
                    })
                  })
                })]
              })]
            })
          })
        }), (0, Fe.jsx)("div", {
          className: "RightElements RightElementsTouchscreen",
          children: (0, Fe.jsxs)("div", {
            className: "TopRightElements",
            children: [(0, Fe.jsx)("div", {
              className: "TopRightElementsLeft",
              children: (0, Fe.jsx)("div", {
                className: "TopRightIconsContainer",
                ...QP("menu"),
                children: (0, Fe.jsx)(hP, {
                  portraitPhone: Ne,
                  hidden: qe,
                  moved: xe
                })
              })
            }), Re.featureFlags.useSocialFeatures && (0, Fe.jsx)("div", {
              className: "TopRightElementsRight",
              children: (0, Fe.jsx)(uP, {})
            })]
          })
        }), (0, Fe.jsx)("div", {
          className: "HudPreviewCrosshair"
        }), (0, Fe.jsx)("div", {
          className: "TouchInteractHit HudPreviewInteract",
          children: (0, Fe.jsxs)("div", {
            className: "TouchInteractKey",
            ...QP("interact"),
            children: [(0, Fe.jsx)("div", {
              className: "TouchInteractIcon",
              children: (0, Fe.jsx)(Ae.b, {
                name: "hand-back-point-up"
              })
            }), (0, Fe.jsx)("div", {
              children: Le("hudLayout:previewInteract")
            })]
          })
        }), (0, Fe.jsx)("div", {
          className: "BottomCentre",
          children: (0, Fe.jsxs)("div", {
            className: "BottomElements",
            children: [(0, Fe.jsx)("div", {
              className: "BottomLeftElements Touch",
              children: (0, Fe.jsx)(XP, {
                ghost: qe.has("effects")
              })
            }), (0, Fe.jsxs)("div", {
              className: "BottomMiddleElements",
              children: [(0, Fe.jsx)("div", {
                className: "BottomScreenStatBarList",
                ...QP("hotbar"),
                children: (0, Fe.jsx)("div", {
                  className: "BottomScreenStatBarWrapper",
                  children: (0, Fe.jsxs)("div", {
                    className: "BottomScreenStatBarBackground",
                    children: [(0, Fe.jsx)("div", {
                      className: "BottomScreenStatBar HealthBar",
                      style: {
                        transform: "scaleX(0.8)",
                        transformOrigin: "left center"
                      }
                    }), (0, Fe.jsxs)("div", {
                      className: "BottomScreenStatBarText SmallTextBold",
                      children: [(0, Fe.jsx)(Ae.b, {
                        name: "heart"
                      }), " 80/100"]
                    })]
                  })
                })
              }), Qe && (0, Fe.jsxs)("div", {
                className: "AuraBarWrapper",
                children: [(0, Fe.jsxs)("div", {
                  className: "AuraBarLabel SmallTextBold",
                  children: [(0, Fe.jsx)("img", {
                    className: "AuraBarLabelImage",
                    src: (0, tP.g)("glint"),
                    alt: ""
                  }), (0, Fe.jsx)("div", {
                    className: "AuraBarLabelText",
                    children: "0"
                  })]
                }), (0, Fe.jsx)(se.e, {
                  level: 2,
                  surface: "page",
                  className: "AuraBar",
                  children: (0, Fe.jsx)("div", {
                    className: "AuraBarBackground",
                    style: {
                      width: "40%"
                    }
                  })
                })]
              }), (0, Fe.jsx)("div", {
                className: "HotBarRow",
                children: (0, Fe.jsx)("div", {
                  className: le()("HotBarContainer Touch", {
                    KeysAbove: te
                  }),
                  children: (0, Fe.jsxs)("div", {
                    className: "HotBar",
                    ...QP("hotbar"),
                    children: [(0, Fe.jsxs)("div", {
                      className: le()("TouchInventoryKeys", {
                        NoAuraBar: !Qe
                      }),
                      children: [(0, Fe.jsx)("div", {
                        className: le()("TouchInventoryKey ShopKey", ue("shop"), {
                          Hidden: !Pe.shop
                        }),
                        ...QP("shop"),
                        children: (0, Fe.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, Fe.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, Fe.jsx)(Ae.b, {
                              name: "cart-shopping"
                            })
                          })
                        })
                      }), (0, Fe.jsx)("div", {
                        className: le()("TouchInventoryKey BagKey", ue("bag"), {
                          Hidden: !Pe.bag
                        }),
                        ...QP("bag"),
                        children: (0, Fe.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, Fe.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, Fe.jsx)(Ae.b, {
                              name: "backpack"
                            })
                          })
                        })
                      })]
                    }), (0, Fe.jsxs)("div", {
                      className: "HotBarGameItemsContainer",
                      children: [null !== he && he.map(((ee, Pe) => (0, Fe.jsx)(RP, {
                        item: ee,
                        selected: ee.classList.contains("Selected")
                      }, Pe))), null === he && FP.map((ee => {
                        const Pe = SP[ee];
                        return (0, Fe.jsx)("div", {
                          className: le()("InvenItem", {
                            Selected: 0 === ee
                          }),
                          children: Pe && (0, Fe.jsx)("div", {
                            className: "HudPreviewItem",
                            children: (0, Fe.jsx)(Ae.b, {
                              name: Pe
                            })
                          })
                        }, ee)
                      }))]
                    })]
                  })
                })
              })]
            }), (0, Fe.jsx)("div", {
              className: "BottomRightElements",
              children: (0, Fe.jsxs)("div", {
                className: "TouchComponentsButtons",
                children: [null !== me && sP.h.map((ee => {
                  const Pe = me[ee];
                  return !Pe && "U" === ee && ye && me.A ? (0, Fe.jsx)(xP, {
                    id: "use",
                    slot: ee,
                    icon: "hand-back-point-up",
                    className: "HudPreviewContextSlot",
                    hidden: qe
                  }, ee) : Pe && (0, Fe.jsx)(xP, {
                    id: sP.f[ee],
                    slot: ee,
                    face: Pe,
                    className: dP[ee],
                    hidden: qe
                  }, ee)
                })), (0, sP.s)(Pe, ye).map((ee => (0, Fe.jsx)(xP, {
                  id: sP.f[ee],
                  slot: ee,
                  icon: VP[ee].icon,
                  label: Le(VP[ee].labelKey),
                  className: "HudPreviewContextSlot",
                  hidden: qe
                }, ee))), null === me && (0, Fe.jsxs)(Fe.Fragment, {
                  children: [(0, Fe.jsx)(xP, {
                    id: "jump",
                    slot: "J",
                    icon: "arrow-up-from-line",
                    className: "JumpKey",
                    hidden: qe
                  }), (0, Fe.jsx)(xP, {
                    id: "crouch",
                    slot: "C",
                    icon: "arrow-down-to-line",
                    className: "CrouchKey",
                    hidden: qe
                  }), ye && (0, Fe.jsxs)(Fe.Fragment, {
                    children: [(0, Fe.jsx)(xP, {
                      id: "attack",
                      slot: "A",
                      icon: "swords",
                      hidden: qe
                    }), (0, Fe.jsx)(xP, {
                      id: "use",
                      slot: "U",
                      icon: "hand-back-point-up",
                      hidden: qe
                    })]
                  }), (0, sP.i)(ye).map((ee => (0, Fe.jsx)(xP, {
                    id: sP.f[ee],
                    slot: ee,
                    icon: VP[ee].icon,
                    label: Le(VP[ee].labelKey),
                    hidden: qe
                  }, ee))), (0, Fe.jsx)(xP, {
                    id: "game",
                    slot: "G",
                    icon: "bolt",
                    hidden: qe
                  }), (0, Fe.jsx)(xP, {
                    id: "zoom",
                    slot: "Z",
                    icon: "magnifying-glass-plus",
                    hidden: qe
                  }), (0, Fe.jsx)(xP, {
                    id: "drop",
                    slot: "D",
                    icon: "hand-holding-box",
                    hidden: qe
                  })]
                })]
              })
            })]
          })
        }), (0, Fe.jsxs)("div", {
          className: "TouchMovementWrapper",
          children: [(0, Fe.jsx)("div", {
            className: "JoystickZone HudPreviewJoystickZone",
            children: (0, Fe.jsxs)("div", {
              className: le()("Joystick Resting HudPreviewJoystick", {
                Floating: !Ye
              }),
              ...QP("joystick"),
              children: [(0, Fe.jsx)("div", {
                className: "JoystickBase"
              }), (0, Fe.jsx)("div", {
                className: "JoystickKnob"
              })]
            })
          }), Pe.sprint && (0, Fe.jsx)("div", {
            className: le()("TouchSprintHit", ue("sprint"), {
              AtHome: !Ye
            }),
            ...QP("sprint"),
            children: (0, Fe.jsx)("div", {
              className: "TouchKey TouchSprintKey Lit",
              children: (0, Fe.jsx)(Ae.b, {
                name: "person-running"
              })
            })
          })]
        })]
      })
    }
    var jP = Ne(1449),
      KP = Ne(6933),
      zP = Ne(6938);
    const WP = "HudPreviewDoc",
      kP = {
        hotbar: "TouchHotbar",
        keysAbove: "TouchHotbarKeysAbove",
        bagOnly: "TouchHotbarBagOnly",
        hasShop: "TouchHotbarHasShop",
        hasBag: "TouchHotbarHasBag"
      },
      DP = new Set([WP, ...Object.values(kP), ...Object.values(zP.e)]),
      JP = new Set(ze.D.map(YP.I)),
      vP = new Set(YP.j),
      pP = 'style, link[rel="stylesheet"]';

    function AP(ee, Pe, Ne, Me) {
      const qe = new Map,
        ye = new Set,
        Ye = new URL(ee.baseURI).origin,
        te = Pe => {
          var Ne;
          if ("LINK" !== Pe.nodeName) return !0;
          const Me = null === (Ne = Pe.getAttribute("href")) || void 0 === Ne ? void 0 : Ne.trim();
          if (!Me) return !1;
          try {
            return new URL(Me, ee.baseURI).origin === Ye
          } catch {
            return !1
          }
        };
      let le = null;
      const se = () => {
          le !== (0 === ye.size) && (le = 0 === ye.size, null === Me || void 0 === Me || Me(le))
        },
        Qe = ee => {
          const Pe = ee.cloneNode(!0);
          if ("LINK" === Pe.tagName) {
            ye.add(Pe);
            const ee = () => {
              ye.delete(Pe), se()
            };
            Pe.addEventListener("load", ee), Pe.addEventListener("error", ee), Ne && Pe.addEventListener("load", Ne)
          }
          return Pe
        },
        xe = () => {
          const Me = function(ee) {
              const Pe = [...ee.body.children].filter((ee => ee.matches(pP)));
              return [...ee.head.querySelectorAll(pP), ...Pe]
            }(ee).filter(te),
            Ye = new Set(Me);
          for (const [ee, Pe] of qe) Ye.has(ee) || (Pe.remove(), qe.delete(ee), ye.delete(Pe));
          let le = null;
          for (let ee = Me.length - 1; ee >= 0; ee--) {
            const ye = Me[ee];
            let Ye = qe.get(ye);
            Ye ? "STYLE" === ye.tagName && Ye.textContent !== ye.textContent && (Ye.textContent = ye.textContent, null === Ne || void 0 === Ne || Ne()) : (Ye = Qe(ye), qe.set(ye, Ye), Pe.head.insertBefore(Ye, le)), le = Ye
          }
          se()
        };
      xe();
      const Re = new MutationObserver(xe);
      return Re.observe(ee.head, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), Re.observe(ee.body, {
        childList: !0
      }), () => {
        Re.disconnect()
      }
    }

    function nP(ee, Pe, Ne) {
      const Me = [...ee.documentElement.classList].filter((ee => !DP.has(ee) && !vP.has(ee))),
        qe = [...Pe.documentElement.classList].filter((ee => vP.has(ee))),
        ye = [WP, kP.hotbar, kP.hasShop, kP.hasBag, ...Object.values(zP.e)];
      "above" === Ne ? ye.push(kP.keysAbove) : "bagOnly" === Ne && ye.push(kP.bagOnly), Pe.documentElement.className = [...Me, ...ye, ...qe].join(" ")
    }
    const UP = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"],
      wP = ["--in-game-zoom", "--ui-size"];

    function EP(ee, Pe, Ne, Me, qe) {
      const ye = (0, ze.G)(Ne, Me, "joystick"),
        Ye = (0, YP.J)((0, YP.Y)(Ne, Me, qe), Me),
        te = Ye.classes.filter((ee => !JP.has(ee))),
        le = Pe.documentElement,
        se = Ne.hudLayouts[Me].hudSafe,
        Qe = (0, YP.Q)(se, window.innerWidth, window.innerHeight, TP(), se ? (0, YP.Z)(Pe) : 0);
      (0, YP.ab)({
        ...Ye,
        classes: te
      }, {
        vars: le,
        safe: le,
        classes: le
      }), le.style.setProperty("--preview-joystick-shift-left", `${Qe[3]}px`), le.style.setProperty("--preview-joystick-shift-bottom", `${Qe[2]}px`), le.style.setProperty("--preview-joystick-scale", String(ye[2])), (0, KP.c)(le, Pe, Ne, Me);
      for (const xe of UP) le.style.setProperty(xe, ee.documentElement.style.getPropertyValue(xe) || "0px");
      for (const xe of wP) le.style.setProperty(xe, ee.documentElement.style.getPropertyValue(xe))
    }

    function TP() {
      return (0, YP.U)(xe.d.get("notchSize"), window.innerWidth, window.innerHeight)
    }

    function oP(ee) {
      return (0, YP.C)(TP(), (0, YP.Z)(ee))
    }

    function gP(ee, Pe, Ne) {
      const Me = ee.documentElement.style,
        qe = (0, YP.S)(Pe),
        ye = Me.getPropertyValue(qe);
      try {
        return Ne((ee => {
          Me.setProperty(qe, String(ee))
        }))
      } finally {
        "" === ye ? Me.removeProperty(qe) : Me.setProperty(qe, ye)
      }
    }

    function GP(ee, Pe) {
      const [Ne, Me] = gP(ee, "hotbar", (Pe => {
        const Ne = Ne => {
          var Me, qe;
          return Pe(Ne), null !== (Me = null === (qe = ee.querySelector(".HotBarGameItemsContainer")) || void 0 === qe ? void 0 : qe.getBoundingClientRect().width) && void 0 !== Me ? Me : 0
        };
        return [Ne(1), Ne(ze.j)]
      }));
      return Ne <= 0 ? ze.j : Math.min(ze.j, Math.max(1, Math.floor(Me / Ne / Pe + 1e-6) * Pe))
    }
    const rP = 3,
      BP = .5,
      CP = ee => ee.right - ee.left;
    const fP = (ee, Pe) => Math.abs((0, ie.b)(ee).x - (0, ie.b)(Pe).x) + Math.abs((0, ie.b)(ee).y - (0, ie.b)(Pe).y) + Math.abs(CP(ee) - CP(Pe));

    function IP(ee, Pe, Ne, Me, qe) {
      let {
        canKeep: ye = () => !0,
        passes: Ye = rP,
        before: te
      } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
      const le = Pe.hudLayouts[Ne].hudLocked.filter(ye);
      if (0 === le.length) return Pe;
      const se = [...we.b].filter((Me => !le.includes(Me) && (0, ze.G)(ee, Ne, Me).join() === (0, ze.G)(Pe, Ne, Me).join())),
        Qe = ee => {
          const Pe = (0, ie.N)(se.flatMap((Pe => ee[Pe] ? [ee[Pe]] : [])));
          return {
            ...ee,
            cluster: null !== Pe && void 0 !== Pe ? Pe : void 0
          }
        };
      let xe = null;
      const Re = ee => {
          xe = ee;
          const Pe = qe(ee);
          return Pe && {
            ...Pe,
            boxes: Qe(Pe.boxes)
          }
        },
        Le = te ? {
          ...te,
          boxes: Qe(te.boxes)
        } : Re(ee),
        me = Le && Re(Pe);
      if (!Le || !me) return Pe;
      const he = Le.boxes;
      let ue = me.boxes;
      const He = Le.keysAbove !== me.keysAbove,
        Xe = He || Boolean(Le.shopAlone) !== Boolean(me.shopAlone),
        de = new Set(le.filter((ee => !(0, we.y)(ee) || !("bag" === ee ? He : Xe))));
      let Ve = Pe;
      for (let Ze = 0; Ze < Ye && de.size > 0; Ze++) {
        var Fe, Se;
        const ee = new Map;
        for (const Pe of de) {
          const qe = he[Pe],
            ye = ue[Pe],
            Ye = qe && ye ? iP((0, ze.G)(Ve, Ne, Pe), qe, ye, Me) : null;
          Ye ? ee.set(Pe, Ye) : de.delete(Pe)
        }
        if (0 === ee.size) break;
        let qe = Ve;
        for (const [Pe, Me] of ee) qe = (0, ze.sb)(qe, Ne, Pe, Me);
        const ye = null === (Fe = Re(qe)) || void 0 === Fe ? void 0 : Fe.boxes;
        if (!ye) return Pe;
        let Ye = Ve;
        for (const [Pe, Me] of ee) {
          const ee = ye[Pe];
          ee && fP(he[Pe], ee) < fP(he[Pe], ue[Pe]) - BP ? Ye = (0, ze.sb)(Ye, Ne, Pe, Me) : de.delete(Pe)
        }
        if (Ye === Ve) break;
        const te = [...ee.keys()].every((ee => de.has(ee)));
        Ve = te ? qe : Ye;
        const le = te ? ye : null === (Se = Re(Ve)) || void 0 === Se ? void 0 : Se.boxes;
        if (!le) return Pe;
        ue = le
      }
      return xe !== Ve && qe(Ve), Ve
    }

    function iP(ee, Pe, Ne, Me) {
      let [qe, ye, Ye] = ee;
      const te = {};
      CP(Ne) > 0 && Math.abs(CP(Pe) - CP(Ne)) > BP && (te.scale = Math.max(ze.m, Math.min(ze.j, Ye * CP(Pe) / CP(Ne))));
      const le = (0, ie.b)(Pe).x - (0, ie.b)(Ne).x,
        se = (0, ie.b)(Pe).y - (0, ie.b)(Ne).y;
      return (Math.abs(le) > BP || Math.abs(se) > BP) && (te.dx = qe + le / Me.width, te.dy = ye + se / Me.height), void 0 === te.scale && void 0 === te.dx ? null : te
    }
    const OP = 40,
      cP = 5,
      aP = 6,
      bP = OP / 2,
      eN = 8;
    let PN = 0;

    function NN() {
      return PN > 0
    }
    const MN = ee => 0 === ee.dx && 0 === ee.dy,
      qN = .001,
      yN = ee => Math.abs(ee.dx) >= 5e-4 || Math.abs(ee.dy) >= 5e-4 ? ee : {
        dx: ee.dx,
        dy: ee.dy < 0 ? -.001 : qN
      };

    function YN(ee) {
      let {
        preview: Pe,
        stageRef: Ne,
        ringRef: Me,
        centreLineRef: ye,
        snapCentre: Ye,
        ready: te,
        measure: le,
        k: se,
        viewport: Qe,
        boxes: xe,
        pieces: Re,
        selected: Le,
        insets: me,
        layout: he,
        canMove: ue,
        onSelect: He,
        onMove: Xe
      } = ee;
      const de = (0, qe.useRef)(null),
        Ve = (0, qe.useCallback)((() => null !== de.current), []),
        Fe = (ee, Pe) => {
          if (!Pe) return null;
          const Ne = (0, ie.b)(ee.origin),
            Me = (0, ie.b)(Pe),
            qe = (ee.to.dx - ee.from.dx) * Qe.width,
            ye = (ee.to.dy - ee.from.dy) * Qe.height,
            Ye = Pe.right - Pe.left,
            te = Pe.bottom - Pe.top;
          return {
            skew: {
              x: Me.x - Ne.x - qe,
              y: Me.y - Ne.y - ye
            },
            box: {
              left: Ne.x - Ye / 2,
              top: Ne.y - te / 2,
              right: Ne.x + Ye / 2,
              bottom: Ne.y + te / 2
            }
          }
        },
        Se = (ee, Ne) => {
          var qe;
          const Ye = de.current;
          if (!Ye || Ye.pointerId !== ee.pointerId) return;
          de.current = null, null === (qe = ye.current) || void 0 === qe || qe.classList.remove("Shown", "Snapped");
          const te = Me.current;
          if (te && null !== Ye.ringStyle && te.setAttribute("style", Ye.ringStyle), Ne && Ye.moved) {
            const ee = MN(Ye.to) ? null : le(Ye.id),
              Pe = ee ? (0, ie.K)(ee, (0, ie.I)(Qe.width, Qe.height, me)) : {
                x: 0,
                y: 0
              },
              Ne = {
                dx: Ye.to.dx + Pe.x / Qe.width,
                dy: Ye.to.dy + Pe.y / Qe.height
              },
              Me = MN(Ye.to) ? Ne : yN(Ne);
            Xe(Ye.id, Me.dx, Me.dy)
          } else Pe(Ye.id, null), Ne && Ye.tapPick && He(Ye.tapPick)
        };
      return {
        busy: Ve,
        handlers: {
          onPointerDown: ee => {
            var Pe;
            if (!te || de.current || !ee.target.closest(".HudPreviewHandle")) return;
            const Me = Ne.current.getBoundingClientRect(),
              qe = {
                x: (ee.clientX - Me.left) / se,
                y: (ee.clientY - Me.top) / se
              },
              ye = (0, ie.E)(qe, Re, OP / se),
              Ye = null !== Le ? we.n.get(Le) : void 0,
              le = void 0 !== Ye && null !== (0, ie.E)(qe, Re.filter((ee => {
                let {
                  id: Pe
                } = ee;
                return Ye.has(Pe)
              })), OP / se),
              Qe = "menu" === Le && void 0 !== xe.menu && (0, ie.f)(xe.menu, qe) && ("menu" === ye || null !== ye && (0, yP.w)(ye, he.hudElements[ye])),
              me = le ? Le : Qe ? "menu" : null,
              Xe = null !== me,
              Ve = null !== me && void 0 !== me ? me : ye;
            if (!Ve) return;
            if (function(ee) {
                PN++;
                const Pe = Ne => {
                  Ne.pointerId === ee && (PN = Math.max(0, PN - 1), window.removeEventListener("pointerup", Pe, !0), window.removeEventListener("pointercancel", Pe, !0))
                };
                window.addEventListener("pointerup", Pe, !0), window.addEventListener("pointercancel", Pe, !0)
              }(ee.pointerId), !ue(Ve)) return void He(Xe && ye ? ye : Ve);
            He(Ve);
            const [Fe, Se] = null !== (Pe = he.hudElements[Ve]) && void 0 !== Pe ? Pe : [0, 0], Ze = {
              dx: Fe,
              dy: Se
            }, je = {
              skew: {
                x: 0,
                y: 0
              },
              box: xe[Ve]
            };
            de.current = {
              id: Ve,
              pointerId: ee.pointerId,
              startX: ee.clientX,
              startY: ee.clientY,
              origin: xe[Ve],
              from: Ze,
              to: Ze,
              moved: !1,
              home: MN(Ze) ? {
                centre: (0, ie.b)(xe[Ve]),
                anchor: je
              } : null,
              away: MN(Ze) ? null : je,
              anchor: je,
              ringStyle: null,
              tapPick: Xe ? ye : null
            }, ee.currentTarget.setPointerCapture(ee.pointerId)
          },
          onPointerMove: ee => {
            const Ne = de.current;
            if (!Ne || Ne.pointerId !== ee.pointerId) return;
            const qe = ee.clientX - Ne.startX,
              te = ee.clientY - Ne.startY;
            if (!Ne.moved && Math.hypot(qe, te) < cP) return;
            const xe = !Ne.moved;
            var Re, Le;
            (Ne.moved = !0, xe) && (Ne.ringStyle = null !== (Re = null === (Le = Me.current) || void 0 === Le ? void 0 : Le.getAttribute("style")) && void 0 !== Re ? Re : null);
            const he = (0, ie.I)(Qe.width, Qe.height, me);
            if (!Ne.home) {
              var ue;
              Ne.to = {
                dx: 0,
                dy: 0
              }, Pe(Ne.id, Ne.to);
              const ee = le(Ne.id),
                Me = null !== (ue = Fe(Ne, ee)) && void 0 !== ue ? ue : {
                  skew: {
                    x: 0,
                    y: 0
                  },
                  box: Ne.origin
                },
                qe = (0, ie.b)(Ne.origin);
              Ne.home = {
                centre: ee ? (0, ie.b)(ee) : {
                  x: qe.x - Ne.from.dx * Qe.width,
                  y: qe.y - Ne.from.dy * Qe.height
                },
                anchor: Me
              }
            }
            const He = Ne.home;
            let Xe = !1;
            const Ve = ee => {
                Xe = !1;
                let Me = (0, ie.q)(ee.box, qe / se, te / se, he);
                const ye = Qe.width / 2;
                if (Ye && Math.abs((0, ie.b)(Ne.origin).x + Me.x - ye) <= eN / se) {
                  const Pe = ye - (0, ie.b)(Ne.origin).x,
                    qe = (0, ie.q)(ee.box, Pe, Me.y, he);
                  Xe = Math.abs(qe.x - Pe) < .01, Xe && (Me = qe)
                }
                const le = (0, ie.A)(Ne.from, Me.x - ee.skew.x, Me.y - ee.skew.y, Qe.width, Qe.height);
                Ne.to = yN(le), Ne.anchor = ee, Pe(Ne.id, Ne.to)
              },
              Se = (0, ie.q)(He.anchor.box, qe / se, te / se, he),
              Ze = ye.current,
              je = (0, ie.b)(Ne.origin),
              Ke = ((0, ze.X)(Ne.id) ? bP : aP) / se;
            if (Math.abs(je.x + Se.x - He.centre.x) <= Ke && Math.abs(je.y + Se.y - He.centre.y) <= Ke) Ne.to = {
              dx: 0,
              dy: 0
            }, Ne.anchor = He.anchor, Xe = Ye && Math.abs(He.centre.x - Qe.width / 2) < 1, Pe(Ne.id, Ne.to);
            else if (Ne.away) Ve(Ne.away);
            else {
              var We;
              Ve(He.anchor), Ne.away = null !== (We = Fe(Ne, le(Ne.id))) && void 0 !== We ? We : He.anchor, Ve(Ne.away)
            }
            null === Ze || void 0 === Ze || Ze.classList.add("Shown"), null === Ze || void 0 === Ze || Ze.classList.toggle("Snapped", Xe), (ee => {
              const Pe = Me.current;
              if (Pe) {
                const {
                  skew: Ne,
                  box: Me
                } = ee.anchor;
                Pe.style.left = Me.left * se + "px", Pe.style.top = Me.top * se + "px", Pe.style.width = (Me.right - Me.left) * se + "px", Pe.style.height = (Me.bottom - Me.top) * se + "px", Pe.style.translate = `${((ee.to.dx-ee.from.dx)*Qe.width+Ne.x)*se}px ${((ee.to.dy-ee.from.dy)*Qe.height+Ne.y)*se}px`
              }
            })(Ne)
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
    var tN = Ne(10322),
      lN = Ne(12918),
      sN = Ne(12939),
      QN = Ne(12946),
      xN = Ne(12952);
    const RN = "<!DOCTYPE html><html><head></head><body></body></html>";

    function LN(ee) {
      return ee.map((ee => {
        let {
          id: Pe,
          box: Ne
        } = ee;
        return `${Pe}:${Ne.left},${Ne.top},${Ne.right},${Ne.bottom}`
      })).join(";")
    }

    function mN(ee) {
      const Pe = [],
        Ne = Pe => (0, ze.X)(Pe) && !ee.documentElement.classList.contains((0, YP.N)(Pe));
      for (const te of ee.querySelectorAll(`[${we.f}]`)) {
        if (te.matches(".TouchInventoryKey.Hidden")) continue;
        const ee = Ne(te.getAttribute(we.f)) ? te.querySelector(".ScaleOnHover") : null,
          Me = (null !== ee && void 0 !== ee ? ee : te).getBoundingClientRect();
        (Me.width > 0 || Me.height > 0) && Pe.push({
          id: te.getAttribute(we.f),
          box: (0, ie.h)(Me)
        })
      }
      const Me = ee => (0, ie.N)(Pe.filter((Pe => {
          let {
            id: Ne
          } = Pe;
          return ee(Ne)
        })).map((ee => {
          let {
            box: Pe
          } = ee;
          return Pe
        }))),
        qe = {};
      for (const te of new Set(Pe.map((ee => ee.id)))) qe[te] = Me((ee => ee === te));
      for (const [te, le] of we.n) {
        const ee = Me((ee => le.has(ee)));
        ee && (qe[te] = ee)
      }
      const ye = ee.querySelector(".TouchInventoryKeys"),
        Ye = ye ? (0, ie.h)(ye.getBoundingClientRect()) : null;
      return {
        boxes: qe,
        pieces: Pe,
        pairHome: Ye
      }
    }

    function hN(ee, Pe, Ne) {
      const Me = Pe.right - Pe.left,
        qe = Pe.bottom - Pe.top;
      return gP(ee, "cluster", (Pe => {
        const ye = Ne => {
            Pe(Ne);
            const Me = [...ee.querySelectorAll(`[${we.f}]:not(.HudPreviewGhost)`)].filter((ee => we.b.has(ee.getAttribute(we.f)))).map((ee => (0, ie.h)(ee.getBoundingClientRect()))),
              qe = (0, ie.N)(Me);
            return qe ? {
              w: qe.right - qe.left,
              h: qe.bottom - qe.top
            } : null
          },
          Ye = ee => !ee || ee.w <= Me && ee.h <= qe,
          te = ye(1),
          le = ye(ze.j);
        if (!te || Ye(le)) return ze.j;
        const se = (ee, Pe, Ne) => Pe > ee ? 1 + (Ne - ee) * (ze.j - 1) / (Pe - ee) : ze.j;
        let Qe = Math.floor(Math.min(ze.j, se(te.w, le.w, Me), se(te.h, le.h, qe)) / Ne + 1e-6) * Ne;
        for (; Qe > 1 && !Ye(ye(Qe));) Qe = Math.round(100 * (Qe - Ne)) / 100;
        return Math.max(1, Qe)
      }))
    }

    function uN(ee) {
      nP(document, ee, "ends");
      const Pe = (0, xN.b)(ee);
      return nP(document, ee, Pe), (0, sN.e)(ee, {
        inGame: !1
      }), Pe
    }

    function HN(ee) {
      return "above" === uN(ee)
    }

    function XN(ee) {
      const Pe = ee.querySelector(".TouchInventoryKey.ShopKey");
      return null !== Pe && "1" === getComputedStyle(Pe).getPropertyValue("--touch-shop-above").trim()
    }

    function dN(ee, Pe) {
      let {
        layout: Ne,
        orientation: Me,
        viewport: ye,
        replicaKey: Ye,
        joystickFixed: te,
        busy: le
      } = Pe;
      const [se, Qe] = (0, qe.useState)(null), [xe, Re] = (0, qe.useState)({
        boxes: {},
        pieces: []
      }), [Le, me] = (0, qe.useState)({
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }), [he, ue] = (0, qe.useState)("ends"), [He, Xe] = (0, qe.useState)(!1), [de, Ve] = (0, qe.useState)(!1), Fe = (0, qe.useCallback)((ee => {
        Xe(ee), ee && Ve(!0)
      }), []), Se = Ne.hudLayouts[Me].hudSafe;
      (0, qe.useLayoutEffect)((() => function(ee, Pe) {
        const Ne = ee.contentDocument;
        try {
          Ne.open(), Ne.write(RN), Ne.close()
        } catch {
          const Ne = () => {
            const Me = ee.contentDocument;
            "about:srcdoc" === (null === Me || void 0 === Me ? void 0 : Me.URL) && "complete" === Me.readyState && (ee.removeEventListener("load", Ne), Pe(Me))
          };
          return ee.addEventListener("load", Ne), ee.srcdoc = RN, () => {
            ee.removeEventListener("load", Ne)
          }
        }
        return Pe(Ne), () => {}
      }(ee.current, Qe)), [ee]);
      const Ze = (0, qe.useCallback)((() => {
          se && ((0, yP.z)(se), Re(mN(se)), me(function(ee, Pe) {
            const Ne = oP(ee),
              [Me, qe, ye, Ye] = Pe ? (0, YP.E)(Pe, window.innerWidth, window.innerHeight, Ne) : Ne;
            return {
              top: Me,
              right: qe,
              bottom: ye,
              left: Ye
            }
          }(se, Se)))
        }), [se, Se]),
        je = (0, qe.useCallback)((() => {
          se && ue(uN(se))
        }), [se]),
        Ke = (0, qe.useRef)((() => {}));
      return Ke.current = () => {
        je(), le() || Ze()
      }, (0, qe.useLayoutEffect)((() => {
        if (se) return AP(document, se, (() => {
          Ke.current()
        }), Fe)
      }), [se, Fe]), (0, qe.useLayoutEffect)(je, [je, ye]), (0, qe.useLayoutEffect)((() => {
        se && (nP(document, se, he), EP(document, se, Ne, Me, te), je(), Ze())
      }), [se, Ne, Me, he, Ye, te, ye, Ze, je]), (0, qe.useEffect)((() => {
        var ee;
        if (!se) return;
        const Pe = new ResizeObserver((() => {
          le() || Ze()
        }));
        for (const Ne of se.querySelectorAll(`[${we.f}]`)) Pe.observe(Ne);
        return null === (ee = se.fonts) || void 0 === ee || ee.ready.then(Ze), () => {
          Pe.disconnect()
        }
      }), [se, Ze, le, Ye]), {
        doc: se,
        boxes: xe.boxes,
        pieces: xe.pieces,
        insets: Le,
        keysAbove: "above" === he,
        ready: He,
        settled: de
      }
    }
    const VN = 250;

    function FN(ee) {
      var Pe;
      const {
        layout: Ne,
        orientation: ye,
        selected: Ye,
        onSelect: te,
        onMove: se,
        canMove: Qe,
        actionButtons: xe,
        joystickFixed: Re,
        presence: Le,
        keyNames: me,
        maxHeight: ue,
        apiRef: He
      } = ee, {
        t: Xe
      } = (0, Me.D)(), de = function() {
        const [ee, Pe] = (0, fe.d)();
        return (0, qe.useMemo)((() => ({
          width: ee,
          height: Pe
        })), [ee, Pe])
      }(), Ve = (null !== (Pe = (0, he.d)("maxAuraLevel")) && void 0 !== Pe ? Pe : 0) > 0, Se = Ne.hudLayouts[ye], Ze = (0, qe.useRef)(null), je = (0, qe.useRef)(null), Ke = (0, qe.useRef)(null), We = (0, qe.useRef)(null), ke = (0, qe.useRef)(null), De = (0, qe.useRef)(null), Je = (0, Ie.b)(Ze).width, pe = Je > 0 ? (0, ie.F)(Je, de.width, de.height, ue) : 0, ne = (0, qe.useRef)((() => !1)), Ue = (0, qe.useCallback)((() => ne.current()), []), Ee = `${xe}:${Re}:${Ve}`, {
        doc: Te,
        boxes: oe,
        pieces: ge,
        insets: Ge,
        keysAbove: re,
        ready: Be,
        settled: Ce
      } = dN(Ke, {
        layout: Ne,
        orientation: ye,
        viewport: de,
        replicaKey: Ee,
        joystickFixed: Re,
        busy: Ue
      }), tP = (0, qe.useCallback)((function(ee) {
        Te && function(ee, Pe, Ne, Me, qe) {
          EP(document, ee, Pe, Ne, Me), "shop" === qe ? HN(ee) : ("bag" !== qe && "inventory" !== qe && "hotbar" !== qe || (0, lN.e)(ee), (0, QN.m)(ee))
        }(Te, ee, ye, Re, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
      }), [Te, ye, Re]), lP = (0, qe.useCallback)((ee => {
        if (!Te || !Ce) return null;
        tP(ee);
        const Pe = HN(Te),
          Ne = function(ee, Pe) {
            let {
              boxes: Ne,
              pieces: Me,
              pairHome: qe
            } = ee;
            const ye = Me.find((ee => we.l.has(ee.id)));
            if (!ye || !qe) return Ne;
            const Ye = (0, ie.b)(qe),
              te = Pe(ye.id),
              le = CP(ye.box) / te / 2,
              se = (ye.box.bottom - ye.box.top) / te / 2;
            return {
              ...Ne,
              inventory: {
                left: Ye.x - le,
                top: Ye.y - se,
                right: Ye.x + le,
                bottom: Ye.y + se
              }
            }
          }(mN(Te), (Pe => (0, ze.G)(ee, ye, Pe)[2]));
        return {
          boxes: Ne,
          keysAbove: Pe,
          shopAlone: XN(Te)
        }
      }), [Te, Ce, tP, ye]), sP = (0, qe.useRef)(null), QP = (0, qe.useRef)(null), xP = (0, qe.useRef)(Ne);
      xP.current = Ne;
      const RP = (0, qe.useCallback)((() => {
        null !== sP.current && (cancelAnimationFrame(sP.current), sP.current = null)
      }), []);
      (0, qe.useEffect)((() => RP), [Ne, RP]);
      const LP = (0, qe.useRef)(-1 / 0),
        {
          lockable: mP
        } = ee,
        hP = (0, qe.useCallback)((function(ee) {
          let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (tP(ee, Pe), LP.current = performance.now(), !Ce || 0 === Ne.hudLayouts[ye].hudLocked.length) return;
          const Me = Ne;
          RP(), sP.current = requestAnimationFrame((() => {
            var Ne;
            if (sP.current = null, xP.current !== Me) return;
            const qe = (null === (Ne = QP.current) || void 0 === Ne ? void 0 : Ne.from) === Me ? QP.current.measured : lP(Me);
            qe && (QP.current = {
              from: Me,
              measured: qe
            }), tP(qe ? IP(Me, ee, ye, de, lP, {
              canKeep: mP,
              passes: 1,
              before: qe
            }) : ee, Pe)
          }))
        }), [tP, Ce, Ne, ye, de, lP, mP, RP]),
        uP = YN({
          preview: (ee, Pe) => {
            Pe ? hP((0, ze.sb)(Ne, ye, ee, Pe), ee) : (RP(), tP(Ne, ee))
          },
          stageRef: je,
          ringRef: We,
          centreLineRef: ke,
          snapCentre: Ne.hudSnapCentre,
          ready: Ce,
          measure: ee => {
            const Pe = Te && Be ? mN(Te).boxes[ee] : void 0;
            return Pe && (0, ie.l)(Pe, de.width, de.height) ? Pe : null
          },
          k: pe,
          viewport: de,
          boxes: oe,
          pieces: ge,
          selected: Ye,
          insets: Ge,
          layout: Se,
          canMove: Qe,
          onSelect: te,
          onMove: (ee, Pe, Ne) => {
            RP(), se(ee, Pe, Ne)
          }
        });
      (0, qe.useLayoutEffect)((() => {
        ne.current = uP.busy
      }), [uP.busy]);
      const HP = (0, qe.useRef)([]),
        XP = (0, qe.useRef)(Se.hudElements);
      (0, qe.useEffect)((() => {
        for (const qe of Object.keys(Se.hudElements)) {
          var ee, Pe, Ne, Me;
          (null !== (ee = null === (Pe = Se.hudElements[qe]) || void 0 === Pe ? void 0 : Pe[2]) && void 0 !== ee ? ee : 1) > (null !== (Ne = null === (Me = XP.current[qe]) || void 0 === Me ? void 0 : Me[2]) && void 0 !== Ne ? Ne : 1) && Qe(qe) && !(0, yP.w)(qe, Se.hudElements[qe]) && HP.current.push(...(0, we.E)(qe, re, Qe))
        }
        XP.current = Se.hudElements
      }), [Se.hudElements, Qe, re]), (0, qe.useEffect)((() => {
        if (!Be) return;
        const ee = (0, ie.I)(de.width, de.height, Ge);
        for (const Ne of (0, we.C)(HP.current.splice(0), oe, ee, Qe)) {
          const Me = oe[Ne];
          if (!Me || uP.busy() || !(0, ie.l)(Me, de.width, de.height)) continue;
          const qe = (0, ie.K)(Me, ee);
          if (0 !== qe.x || 0 !== qe.y) {
            var Pe;
            const [ee, Me] = null !== (Pe = Se.hudElements[Ne]) && void 0 !== Pe ? Pe : [0, 0];
            se(Ne, ee + qe.x / de.width, Me + qe.y / de.height, !0)
          }
        }
      }), [oe, Be]), (0, qe.useImperativeHandle)(He, (() => ({
        setScale: (ee, Pe) => {
          hP((0, ze.sb)(Ne, ye, ee, {
            scale: Pe
          }))
        },
        setKeyStyle: ee => {
          tP({
            ...Ne,
            ...ee
          })
        },
        keepLocks: (ee, Pe) => (RP(), IP(ee, Pe, ye, de, lP, {
          canKeep: mP
        })),
        setSafe: ee => {
          const Pe = (0, YP.E)(ee, de.width, de.height, oP(null !== Te && void 0 !== Te ? Te : document));
          hP((0, ze.wb)(Ne, ye, ee)), De.current && (De.current.style.inset = Pe.map((ee => ee * pe + "px")).join(" "))
        }
      })), [tP, hP, lP, RP, mP, Te, Ne, ye, de, pe]);
      const dP = (0, ze.w)(Se.hudElements),
        VP = Ye ? oe[Ye] : void 0,
        FP = Ye ? (0, we.v)(Ye, xe, Xe, me) : "",
        SP = Math.max(11, .8 * parseFloat(getComputedStyle(document.documentElement).fontSize)),
        KP = Ye && VP ? function(ee, Pe, Ne, Me, qe, ye, Ye) {
          var te;
          const le = (Pe.left + Pe.right) / 2,
            se = (Pe.top + Pe.bottom) / 2,
            Qe = ([...Ne].reduce(((ee, Pe) => ee + (PP.test(Pe) ? be : ae)), 0) * Ye + eP) / qe,
            xe = ce * Ye / qe,
            Re = NP / qe,
            Le = {
              Above: {
                left: le - Qe / 2,
                top: Pe.top - Re - xe,
                right: le + Qe / 2,
                bottom: Pe.top - Re
              },
              Below: {
                left: le - Qe / 2,
                top: Pe.bottom + Re,
                right: le + Qe / 2,
                bottom: Pe.bottom + Re + xe
              },
              Left: {
                left: Pe.left - Re - Qe,
                top: se - xe / 2,
                right: Pe.left - Re,
                bottom: se + xe / 2
              },
              Right: {
                left: Pe.right + Re,
                top: se - xe / 2,
                right: Pe.right + Re + Qe,
                bottom: se + xe / 2
              }
            },
            me = (0, we.q)(ee),
            he = Me.filter((Ne => {
              let {
                id: Me,
                box: qe
              } = Ne;
              return Me !== ee && !(me.includes(Me) && qP(qe, Pe))
            }));
          return null !== (te = MP.find((ee => {
            const Pe = Le[ee];
            return Pe.left >= 0 && Pe.top >= 0 && Pe.right <= ye.width && Pe.bottom <= ye.height && !he.some((ee => {
              let {
                box: Ne
              } = ee;
              return (0, ie.m)(Pe, Ne, 0)
            }))
          }))) && void 0 !== te ? te : null
        }(Ye, VP, FP, ge, pe, de, SP) : null,
        zP = Ye ? (0, Oe.h)(Ye, ge, Se) : [],
        WP = new Set((0, yP.t)(Se.hudElements)),
        kP = zP.join(),
        DP = (0, qe.useRef)(ee.onReady);
      DP.current = ee.onReady, (0, qe.useEffect)((() => {
        var ee;
        null === (ee = DP.current) || void 0 === ee || ee.call(DP, Ce)
      }), [Ce]);
      const JP = (0, qe.useRef)(ee.onMeasured);
      (0, qe.useLayoutEffect)((() => {
        JP.current = ee.onMeasured
      }));
      const vP = (0, qe.useRef)({
          layout: null,
          input: "",
          caps: {}
        }),
        pP = [LN(ge), de.width, de.height, Ge.top, Ge.right, Ge.bottom, Ge.left, Be, Ee].join("|");
      (0, qe.useEffect)((() => {
        const ee = kP ? kP.split(",") : [],
          Pe = () => {
            var Pe;
            null === (Pe = JP.current) || void 0 === Pe || Pe.call(JP, oe, ee, vP.current.caps)
          };
        let Ne;
        const Me = () => {
          const ee = xP.current;
          if (!Te || ee === vP.current.layout && pP === vP.current.input) return !1;
          const qe = LP.current + VN - performance.now();
          return ee === vP.current.layout && (qe > 0 || Ue()) ? (Ne = setTimeout((() => {
            Me() && Pe()
          }), Math.max(qe, VN / 4)), !1) : (vP.current = {
            layout: ee,
            input: pP,
            caps: {
              hotbar: GP(Te, ze.n),
              cluster: hN(Te, (0, ie.I)(de.width, de.height, Ge), ze.n)
            }
          }, !0)
        };
        return Me(), Pe(), () => {
          clearTimeout(Ne)
        }
      }), [oe, kP, Te, de, Ge, pP, Ue]);
      const AP = ee => ({
        left: ee.left * pe,
        top: ee.top * pe,
        width: (ee.right - ee.left) * pe,
        height: (ee.bottom - ee.top) * pe
      });
      return (0, Fe.jsx)("div", {
        ref: Ze,
        className: "HudPreviewBox",
        style: {
          height: de.height * pe
        },
        children: (0, Fe.jsxs)("div", {
          ref: je,
          className: "HudPreviewStage",
          style: {
            width: de.width * pe,
            height: de.height * pe
          },
          children: [(0, Fe.jsx)("iframe", {
            ref: Ke,
            className: "HudPreviewFrame",
            title: Xe("hudLayout:preview"),
            "aria-hidden": !0,
            tabIndex: -1,
            style: {
              width: de.width,
              height: de.height,
              transform: `scale(${pe})`
            }
          }), Te && (0, ve.createPortal)((0, Fe.jsx)(ZP, {
            presence: Le,
            portraitPhone: (0, jP.m)(de.width, de.height),
            hidden: dP,
            actionButtons: xe,
            joystickFixed: Re,
            keysAbove: re,
            auraBar: Ve,
            moved: WP
          }), Te.body), (0, Fe.jsxs)("div", {
            className: "HudPreviewOverlay",
            ...uP.handlers,
            ...tN.b,
            children: [(0, Fe.jsx)("div", {
              ref: De,
              className: "HudPreviewSafeZone",
              style: {
                top: Ge.top * pe,
                right: Ge.right * pe,
                bottom: Ge.bottom * pe,
                left: Ge.left * pe
              }
            }), ge.map(((ee, Pe) => {
              let {
                id: Ne,
                box: Me
              } = ee;
              return (0, Fe.jsx)("div", {
                className: "HudPreviewHandle",
                style: AP((0, ie.s)(Me, OP / pe))
              }, `${Ne}:${Pe}`)
            })), Se.hudLocked.map((ee => {
              const Pe = oe[ee];
              return Pe && (0, Fe.jsx)("span", {
                className: "HudPreviewLockBadge",
                style: {
                  left: Pe.right * pe,
                  top: Pe.top * pe
                },
                children: (0, Fe.jsx)(Ae.b, {
                  name: "lock"
                })
              }, ee)
            })), (0, Fe.jsx)("div", {
              ref: ke,
              className: "HudPreviewCentreLine",
              style: {
                left: de.width / 2 * pe
              }
            }), Ye && VP && (0, Fe.jsx)("div", {
              ref: We,
              className: le()("HudPreviewRing", {
                Fixed: !Qe(Ye),
                Overlap: zP.length > 0
              }),
              style: AP(VP),
              children: KP && (0, Fe.jsx)("span", {
                className: le()("HudPreviewRingLabel", KP),
                children: FP
              })
            })]
          })]
        })
      })
    }
    var SN = Ne(5718);
    const ZN = "hudFullScreen";

    function jN(ee) {
      let {
        onClose: Pe,
        onUndo: Ne,
        undoSteps: ye,
        closePopup: Ye,
        children: te,
        ...se
      } = ee;
      const {
        t: xe
      } = (0, Me.D)(), Re = (0, qe.useRef)(null);
      (0, Ce.m)("popup", Re, Pe),
      function(ee) {
        const Pe = (0, qe.useRef)(ee);
        Pe.current = ee, (0, qe.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [ZN]: !0
          }, "");
          let ee = !1;
          const Ne = () => {
            ee = !0, Pe.current()
          };
          return window.addEventListener("popstate", Ne), () => {
            var Pe;
            window.removeEventListener("popstate", Ne), !ee && null !== (Pe = window.history.state) && void 0 !== Pe && Pe[ZN] && window.history.back()
          }
        }), [])
      }(Pe), (0, qe.useEffect)((() => {
        function ee(ee) {
          if ("Escape" === ee.key) {
            if (ee.stopPropagation(), ee.repeat) return;
            (null !== Ye && void 0 !== Ye ? Ye : Pe)()
          }
        }
        return window.addEventListener("keydown", ee, !0), () => {
          window.removeEventListener("keydown", ee, !0)
        }
      }), [Pe, Ye]);
      const [Le, me] = (0, qe.useState)(!1), {
        onReady: he
      } = se, ue = (0, qe.useCallback)((ee => {
        me(ee), null === he || void 0 === he || he(ee)
      }), [he]), He = (0, qe.useRef)(null), Xe = (0, qe.useRef)(null);
      (0, SN.c)(He, !Le), (0, SN.c)(Xe, !Le);
      const de = (0, qe.useRef)(null),
        Ve = (0, Ie.b)(de).height;
      return (0, ve.createPortal)((0, Fe.jsxs)("div", {
        ref: Re,
        className: le()("HudFullScreenEditor TooltipLayer", {
          Upright: "portrait" === se.orientation
        }),
        children: [(0, Fe.jsxs)("div", {
          className: "HudEditorSide",
          children: [(0, Fe.jsxs)("div", {
            className: "HudEditorHead",
            children: [(0, Fe.jsx)("div", {
              ref: He,
              children: (0, Fe.jsx)(Qe.Z, {
                className: "HudEditorUndo",
                disabled: 0 === ye,
                analyticsClick: {
                  id: "hud_layout.undo"
                },
                onClick: Ne,
                children: xe("hudLayout:undo")
              })
            }), (0, Fe.jsx)(Qe.e, {
              className: "HudEditorDone",
              onClick: Pe,
              padDefaultFocus: !0,
              children: xe("hudLayout:done")
            })]
          }), (0, Fe.jsx)("div", {
            ref: Xe,
            className: "HudEditorScroll",
            children: te
          })]
        }), (0, Fe.jsx)("div", {
          ref: de,
          className: "HudEditorStage",
          children: Ve > 0 && (0, Fe.jsx)(FN, {
            ...se,
            maxHeight: Ve,
            onReady: ue
          })
        })]
      }), document.body)
    }
    var KN = Ne(12958);
    const zN = [{
        colour: Ne(4325).c,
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
      }],
      WN = 250;

    function kN(ee) {
      let {
        colour: Pe,
        previewApi: Ne,
        flushRef: ye
      } = ee;
      const {
        t: Ye
      } = (0, Me.D)(), [te, le] = (0, qe.useState)(null), se = (0, qe.useRef)(null), Qe = (0, qe.useRef)(), xe = (0, qe.useRef)(!1), Re = (0, qe.useCallback)((() => {
        clearTimeout(Qe.current), null !== se.current && ((0, ze.db)(se.current), se.current = null)
      }), []);
      (0, qe.useEffect)((() => Re), [Re]);
      const Le = (0, qe.useCallback)((() => {
        Re(), le(null)
      }), [Re]);
      return (0, qe.useImperativeHandle)(ye, (() => Le), [Le]), (0, Fe.jsx)(KN.b, {
        label: Ye("hudLayout:keyColour"),
        value: null !== te && void 0 !== te ? te : Pe,
        swatches: zN.map((ee => ({
          colour: ee.colour,
          label: Ye(`hudLayout:keyColour_${ee.name}`)
        }))),
        customLabel: Ye("hudLayout:keyColourCustom"),
        onChange: ee => {
          var Pe;
          se.current = ee, le(ee), null === (Pe = Ne.current) || void 0 === Pe || Pe.setKeyStyle({
            hudKeyColour: ee
          }), clearTimeout(Qe.current), Qe.current = setTimeout(Le, WN), xe.current || (xe.current = !0, (0, je.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: "colour"
          }))
        }
      })
    }
    const DN = ".HudEditorScroll",
      JN = 150,
      vN = 1500;
    const pN = ee => `${Math.round(100*ee)}%`;

    function AN(ee) {
      let {
        info: Pe,
        tuple: Ne,
        props: qe
      } = ee;
      const {
        t: ye
      } = (0, Me.D)();
      return (0, Fe.jsx)(me.i, {
        name: ye("hudLayout:size"),
        min: ze.m,
        max: ze.j,
        step: ze.n,
        initValue: Ne[2],
        disabled: qe.locked.has(Pe.id),
        selectableMax: qe.scaleCaps[Pe.id],
        cappedNote: ye("hudLayout:sizeCapped"),
        format: pN,
        onChange: ee => {
          qe.onScalePreview(Pe.id, ee)
        },
        onChangeComplete: ee => {
          qe.onScale(Pe.id, ee)
        }
      })
    }

    function nN(ee) {
      const {
        t: Pe
      } = (0, Me.D)(), {
        present: Ne,
        elements: ye,
        selected: Ye,
        onSelect: te,
        onHidden: se,
        onReset: Qe,
        note: xe,
        actionButtons: Re,
        keyNames: Le,
        locked: me,
        lockable: he,
        onLocked: ue
      } = ee, {
        rowIconsOpen: He,
        onRowIconsOpen: Xe
      } = ee, de = (0, qe.useRef)(null), Ve = null !== Ye && (He || !(0, ze.X)(Ye));
      return (0, qe.useEffect)((() => {
        var ee;
        const Pe = Ye ? null === (ee = de.current) || void 0 === ee ? void 0 : ee.querySelector(`[data-hud-row="${Ye}"]`) : null;
        if (!Pe) return;
        const Ne = Pe.closest(DN),
          Me = performance.now();
        let qe = null;
        const ye = () => {
            clearInterval(le), null === Ne || void 0 === Ne || Ne.removeEventListener("scroll", te)
          },
          te = () => {
            NN() || ye()
          },
          le = setInterval((() => {
            const ee = performance.now();
            ee - Me > vN ? ye() : NN() ? qe = null : null === qe ? qe = ee : ee - qe >= JN && (ye(), function(ee) {
              const Pe = ee.closest(DN);
              if (!Pe) return;
              const {
                top: Ne,
                bottom: Me
              } = Pe.getBoundingClientRect(), qe = Ne + 8, ye = Me - 8, Ye = ee.getBoundingClientRect();
              Ye.top < qe ? Pe.scrollBy({
                top: Ye.top - qe,
                behavior: "smooth"
              }) : Ye.bottom > ye && Pe.scrollBy({
                top: Math.min(Ye.bottom - ye, Ye.top - qe),
                behavior: "smooth"
              })
            }(Pe))
          }), 50);
        return null === Ne || void 0 === Ne || Ne.addEventListener("scroll", te, {
          passive: !0
        }), ye
      }), [Ye, Ve]), (0, Fe.jsx)("div", {
        ref: de,
        className: "SettingBoxGroup HudElementList",
        children: we.k.filter((ee => Ne.has(ee.id) && (He || !(0, ze.X)(ee.id)))).map((Ne => {
          const Me = (0, ze.H)(ye, Ne.id),
            qe = (0, ze.x)(ye, Ne.id),
            de = Ne.id === Ye,
            Ve = xe(Ne.id, de);
          return (0, Fe.jsxs)("div", {
            "data-hud-row": Ne.id,
            className: le()("SettingBox HudElementRow", {
              Open: de,
              Hidden: qe,
              Child: void 0 !== Ne.parent,
              Grandchild: (0, we.q)(Ne.id).length > 1
            }),
            children: [(0, Fe.jsxs)("div", {
              className: "HudElementRowHead",
              children: [(0, Fe.jsx)("button", {
                type: "button",
                className: "HudElementRowName",
                "aria-expanded": de,
                onClick: () => {
                  te(Ne.id)
                },
                children: (0, Fe.jsxs)("span", {
                  className: "HudElementRowLabel",
                  children: [(0, we.v)(Ne.id, Re, Pe, Le), 1 !== Me[2] && !de && (0, Fe.jsxs)(Fe.Fragment, {
                    children: [" ", (0, Fe.jsx)("span", {
                      className: "HudElementRowSize",
                      children: pN(Me[2])
                    })]
                  }), " ", (0, Fe.jsx)("span", {
                    className: "HudElementRowChevron",
                    children: "\u25be"
                  })]
                })
              }), (0, Fe.jsx)(ge, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: Ne.id,
                actionButtons: Re,
                keyNames: Le,
                locked: me.has(Ne.id),
                lockable: he(Ne.id),
                onLocked: ue
              }), "menu" === Ne.id && (0, Fe.jsx)(Ge, {
                className: "HudElementRowIcon",
                open: He,
                name: (0, we.v)(Ne.id, Re, Pe, Le),
                onToggle: Xe
              }), "menu" !== Ne.id && (0, Fe.jsx)(Te, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: Ne.id,
                elements: ye,
                actionButtons: Re,
                keyNames: Le,
                onHidden: se
              }), (0, Fe.jsx)(oe, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                onlyWhenMoved: !0,
                locked: me.has(Ne.id),
                id: Ne.id,
                elements: ye,
                actionButtons: Re,
                keyNames: Le,
                onReset: Qe
              })]
            }), de && (0, Fe.jsx)(AN, {
              info: Ne,
              tuple: Me,
              props: ee
            }), Ve && (0, Fe.jsx)("div", {
              className: "HudElementNote",
              children: Ve
            })]
          }, Ne.id)
        }))
      })
    }
    var UN = Ne(6924);
    const wN = 2,
      EN = ee => {
        const Pe = YP.v * ("sides" === ee ? window.innerWidth : window.innerHeight);
        return Math.min(64, Math.floor(Pe / wN) * wN)
      };

    function TN(ee, Pe, Ne) {
      const [Me, qe, ye, Ye] = ee;
      return "sides" === Pe ? [Me, Ne, ye, Ne] : [Ne, qe, Ne, Ye]
    }
    const oN = [null, null, null, null],
      gN = ee => `${ee}px`;

    function GN(ee) {
      let {
        safe: Pe,
        onPreview: Ne,
        onCommit: ye
      } = ee;
      const {
        t: Ye
      } = (0, Me.D)(), te = (0, YP.E)(null !== Pe && void 0 !== Pe ? Pe : oN, window.innerWidth, window.innerHeight, oP(document).map(Math.round)), le = (0, qe.useRef)(null !== Pe && void 0 !== Pe ? Pe : oN);
      le.current = null !== Pe && void 0 !== Pe ? Pe : oN;
      const se = ee => {
        const Pe = Math.min(EN(ee), "sides" === ee ? Math.max(te[1], te[3]) : Math.max(te[0], te[2]));
        return (0, Fe.jsx)(me.i, {
          name: Ye("sides" === ee ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
          min: 0,
          max: EN(ee),
          step: wN,
          initValue: Pe,
          format: gN,
          onChange: Pe => {
            Ne(TN(le.current, ee, Pe))
          },
          onChangeComplete: Me => {
            if (Me === Pe) return void Ne(le.current);
            const qe = TN(le.current, ee, Me);
            le.current = qe, ye(qe), (0, je.reportAnalyticsClick)({
              id: "hud_layout.safe_zone",
              value: ee
            })
          }
        })
      };
      return (0, Fe.jsxs)("div", {
        className: "SettingBoxGroup HudSafeZone",
        children: [(0, Fe.jsxs)("div", {
          className: "SettingBox HudSafeZoneHeader",
          children: [(0, Fe.jsx)("div", {
            children: Ye("hudLayout:safeZone")
          }), (0, Fe.jsx)(Qe.Z, {
            active: null === Pe,
            pressed: null === Pe,
            onClick: () => {
              ye(null)
            },
            children: Ye("hudLayout:safeZoneAuto")
          })]
        }), se("sides"), se("ends")]
      })
    }
    const rN = 50;
    const BN = {
      cluster: "hudLayout:clusterNote",
      inventory: "hudLayout:inventoryNote",
      menu: "hudLayout:menuNote",
      sprint: "hudLayout:sprintNote",
      effects: "hudLayout:effectsNote",
      zoom: "hudLayout:zoomNote",
      drop: "hudLayout:dropNote"
    };

    function CN(ee) {
      let {
        onClose: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Me.D)(), ye = (0, ze.qb)(), {
        clientEscMenuOptions: Ye
      } = (0, xe.m)(["clientEscMenuOptions"]), te = (0, We.f)(), le = ye.hudLayouts[te], [se, Re] = (0, qe.useState)(null), {
        rowIconsOpen: Le,
        onRowIconsOpen: he,
        select: ue
      } = function(ee, Pe) {
        const [Ne, Me] = (0, qe.useState)((() => ze.L.some((Pe => void 0 !== ee.hudElements[Pe] || ee.hudLocked.includes(Pe))))), ye = (0, qe.useCallback)((ee => {
          Pe(ee), (0, ze.X)(ee) && Me(!0)
        }), [Pe]);
        return {
          rowIconsOpen: Ne,
          onRowIconsOpen: Me,
          select: ye
        }
      }(le, Re), [He, Xe] = (0, qe.useState)([]), [de, Ve] = (0, qe.useState)(null), [Se, Ze] = function() {
        const [ee, Pe] = (0, qe.useState)({}), Ne = (0, qe.useCallback)((ee => {
          Pe((Pe => [...new Set([...Object.keys(Pe), ...Object.keys(ee)])].every((Ne => Pe[Ne] === ee[Ne])) ? Pe : ee))
        }), []);
        return [ee, Ne]
      }(), Ke = (0, qe.useCallback)(((ee, Pe, Ne) => {
        Xe(Pe), Ze(Ne);
        const Me = Object.keys(ee);
        Ve((ee => (null === ee || void 0 === ee ? void 0 : ee.size) === Me.length && Me.every((Pe => ee.has(Pe))) ? ee : new Set(Me)))
      }), [Ze]), {
        gameState: ke
      } = (0, xe.m)(["gameState"]), [De] = (0, qe.useState)((() => "inGame" === ke ? (0, sP.x)(document) : sP.c)), Je = (0, qe.useRef)(null), ve = (0, UN.p)(Ye.joystickMode), pe = Ye.touchActionButtons, ne = (0, qe.useMemo)((() => (0, sP.t)(De, pe)), [De, pe]), Ue = (0, qe.useMemo)((() => new Set((0, sP.s)(De, pe).map((ee => sP.f[ee])))), [De, pe]);
      (0, qe.useEffect)((() => {
        (0, je.reportAnalyticsClick)({
          id: "hud_layout.open"
        })
      }), []);
      const Ee = function(ee, Pe) {
          const Ne = (0, qe.useRef)([]),
            Me = (0, qe.useRef)(ee),
            [ye, Ye] = (0, qe.useState)(0),
            te = (0, qe.useCallback)((ee => {
              ee !== Me.current && (Ne.current.push(Me.current), Ne.current.length > rN && Ne.current.shift(), Me.current = ee, Ye(Ne.current.length))
            }), []);
          (0, qe.useEffect)((() => {
            te((0, ze.t)())
          }), [ee, te]), (0, qe.useEffect)((() => {
            Ne.current = [], Ye(0)
          }), [Pe]);
          const le = (0, qe.useCallback)((ee => {
            te((0, ze.t)()), ee() && (Me.current = (0, ze.t)())
          }), [te]);
          return {
            steps: ye,
            onUndo: (0, qe.useCallback)((() => {
              te((0, ze.t)());
              const ee = Ne.current.pop();
              Ye(Ne.current.length), ee && le((() => (0, ze.mb)(ee)))
            }), [te, le]),
            amend: le
          }
        }(ye, te),
        Te = (0, qe.useRef)(null),
        [oe, ge] = (0, qe.useState)(!1),
        Ge = (0, qe.useCallback)((() => {
          ge(!1)
        }), []),
        re = (0, qe.useMemo)((() => new Set(le.hudLocked)), [le.hudLocked]),
        Ce = ee => {
          var Pe, Ne;
          const Me = (0, ze.t)(),
            qe = ee(Me);
          return (0, ze.mb)(null !== (Pe = null === (Ne = Je.current) || void 0 === Ne ? void 0 : Ne.keepLocks(Me, qe)) && void 0 !== Pe ? Pe : qe)
        },
        fe = (ee, Pe) => Ce((Ne => (0, ze.sb)(Ne, te, ee, Pe))),
        Ie = ee => ("joystick" !== ee || ve) && !(0, yP.w)(ee, le.hudElements[ee]),
        ie = ee => ("joystick" !== ee || ve) && !re.has(ee),
        Oe = new Set(we.k.map((ee => ee.id)).filter((ee => {
          const Pe = ze.z[ee].hiddenByDefault && !(0, sP.p)(De, ee);
          return null === de || de.has(ee) || (0, ze.x)(le.hudElements, ee) && !Pe
        }))),
        ce = {
          present: Oe,
          actionButtons: pe,
          keyNames: ne,
          scaleCaps: Se,
          elements: le.hudElements,
          selected: se,
          onSelect: ue,
          rowIconsOpen: Le,
          onRowIconsOpen: he,
          onScalePreview: (ee, Pe) => {
            var Ne;
            null === (Ne = Je.current) || void 0 === Ne || Ne.setScale(ee, Pe)
          },
          onScale: (ee, Pe) => {
            fe(ee, {
              scale: Pe
            }), (0, je.reportAnalyticsClick)({
              id: "hud_layout.edit",
              value: `size:${ee}`
            })
          },
          onHidden: (ee, Pe) => {
            fe(ee, {
              hidden: Pe
            }), (0, je.reportAnalyticsClick)({
              id: "hud_layout.edit",
              value: `${Pe?"hide":"show"}:${ee}`
            })
          },
          onReset: ee => {
            fe(ee, ze.e)
          },
          locked: re,
          lockable: Ie,
          onLocked: (ee, Pe) => {
            Ce((Ne => (0, ze.tb)(Ne, te, ee, Pe)))
          },
          note: (ee, Pe) => {
            const Me = Pe && He.length > 0 ? (0, Fe.jsxs)("span", {
              className: "HudElementOverlap",
              children: [(0, Fe.jsx)(Ae.b, {
                name: "triangle-exclamation"
              }), Ne("hudLayout:overlapsNote", {
                names: (0, we.t)(He, pe, Ne, ne)
              })]
            }) : null;
            if (Pe && function(ee, Pe) {
                return "joystick" === ee && !Pe
              }(ee, ve)) return (0, Fe.jsxs)(Fe.Fragment, {
              children: [Me, (0, Fe.jsx)("span", {
                children: Ne("hudLayout:floatingJoystickNote")
              }), (0, Fe.jsx)(Be, {})]
            });
            if (Me) return Me;
            const qe = Pe && re.has(ee) ? Ne("hudLayout:lockedNote") : null,
              ye = Pe && Ue.has(ee) ? Ne("hudLayout:contextSlotNote") : null;
            if (qe || ye) return (0, Fe.jsxs)(Fe.Fragment, {
              children: [qe && (0, Fe.jsx)("span", {
                children: qe
              }), ye && (0, Fe.jsx)("span", {
                children: ye
              })]
            });
            if (Pe && (0, yP.w)(ee, le.hudElements[ee]) && ie(ee)) return Ne("hudLayout:rowIconNote");
            const Ye = BN[ee];
            return Pe && Ye ? Ne(Ye) : (0, we.y)(ee) && (0, ze.x)(le.hudElements, ee) ? Ne("hudLayout:inventoryHiddenNote", {
              name: (0, we.v)(ee, pe, Ne, ne)
            }) : null
          }
        };
      return (0, Fe.jsxs)(jN, {
        layout: ye,
        orientation: te,
        selected: se,
        onSelect: ue,
        onMove: function(ee, Pe, Ne) {
          arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? Ee.amend((() => fe(ee, {
            dx: Pe,
            dy: Ne
          }))) : (fe(ee, {
            dx: Pe,
            dy: Ne
          }), (0, je.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `move:${ee}`
          }))
        },
        canMove: ie,
        actionButtons: pe,
        joystickFixed: ve,
        presence: De,
        keyNames: ne,
        apiRef: Je,
        onMeasured: Ke,
        lockable: Ie,
        onClose: Pe,
        onUndo: () => {
          var ee;
          null === (ee = Te.current) || void 0 === ee || ee.call(Te), Ee.onUndo()
        },
        undoSteps: Ee.steps,
        closePopup: oe ? Ge : null,
        children: [(0, Fe.jsxs)("div", {
          className: "HudLayoutSettings",
          children: [(0, Fe.jsx)("div", {
            className: "HudLayoutHint",
            children: Ne("hudLayout:editorHint")
          }), (0, Fe.jsx)("div", {
            className: "HudLayoutOrientation",
            children: Ne("landscape" === te ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
          }), (0, Fe.jsx)(nN, {
            ...ce
          }), (0, Fe.jsx)("div", {
            className: "HudLayoutHeading",
            children: Ne("hudLayout:lookHeading")
          }), (0, Fe.jsx)(kN, {
            colour: ye.hudKeyColour,
            flushRef: Te,
            previewApi: Je
          }), (0, Fe.jsx)(me.i, {
            name: Ne("hudLayout:opacity"),
            min: ze.g,
            max: 1,
            step: .05,
            initValue: ye.hudKeyOpacity,
            format: ee => `${Math.round(100*ee)}%`,
            circleInfoText: Ne("hudLayout:opacityInfo"),
            onChange: ee => {
              var Pe;
              null === (Pe = Je.current) || void 0 === Pe || Pe.setKeyStyle({
                hudKeyOpacity: ee
              })
            },
            onChangeComplete: ee => {
              (0, ze.fb)(ee), (0, je.reportAnalyticsClick)({
                id: "hud_layout.edit",
                value: "opacity"
              })
            }
          }), (0, Fe.jsx)(me.e, {
            label: Ne("hudLayout:shape"),
            options: ze.P.map((ee => ({
              value: ee,
              label: Ne(`hudLayout:shape_${ee}`)
            }))),
            value: ye.hudShape,
            onChange: ee => {
              Ce((Pe => ({
                ...Pe,
                hudShape: ee
              }))), (0, je.reportAnalyticsClick)({
                id: "hud_layout.shape",
                value: ee
              })
            }
          }), (0, Fe.jsx)("div", {
            className: "HudLayoutHeading",
            children: Ne("hudLayout:layoutHeading")
          }), (0, Fe.jsx)(GN, {
            safe: le.hudSafe,
            onCommit: ee => {
              Ce((Pe => (0, ze.wb)(Pe, te, ee)))
            },
            onPreview: ee => {
              var Pe;
              null === (Pe = Je.current) || void 0 === Pe || Pe.setSafe(ee)
            }
          }), (0, Fe.jsx)(me.d, {
            label: Ne("hudLayout:snapCentre"),
            checked: ye.hudSnapCentre,
            onClick: ee => {
              (0, ze.jb)(ee)
            },
            circleInfoText: Ne("hudLayout:snapCentreInfo")
          }), (0, Fe.jsx)(Qe.R, {
            className: "HudLayoutResetAll",
            analyticsClick: {
              id: "hud_layout.reset_all"
            },
            onClick: () => {
              ge(!0)
            },
            children: Ne("hudLayout:resetAll")
          })]
        }), oe && (0, Fe.jsx)(fN, {
          close: Ge
        })]
      })
    }

    function fN(ee) {
      let {
        close: Pe
      } = ee;
      return (0, ve.createPortal)((0, Fe.jsx)(ne.d, {
        close: Pe,
        disableExitButton: !0,
        body: (0, Fe.jsx)(ne.m, {
          title: "hudLayout:resetAllTitle",
          subtitle: "hudLayout:resetAllSubtitle",
          tone: "destructive",
          confirm: {
            text: "hudLayout:resetAllConfirm",
            onClick: () => {
              Pe(), (0, ze.Y)()
            }
          },
          cancel: {
            text: "general:cancel",
            onClick: Pe
          }
        })
      }), document.body)
    }

    function IN() {
      const {
        t: ee
      } = (0, Me.D)(), [Pe, Ne] = (0, qe.useState)(!1), ye = (0, qe.useCallback)((() => {
        Ne(!1)
      }), []);
      return (0, Fe.jsxs)(Fe.Fragment, {
        children: [(0, Fe.jsx)(pe.b, {
          icon: "arrows-up-down-left-right",
          title: ee("hudLayout:title"),
          sub: ee("hudLayout:entrySub"),
          onClick: () => {
            Ne(!0)
          }
        }), Pe && (0, Fe.jsx)(CN, {
          onClose: ye
        })]
      })
    }

    function iN() {
      return (0, Fe.jsxs)(Fe.Fragment, {
        children: [(0, Fe.jsx)(IN, {}), (0, Fe.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Fe.jsx)(ke, {}), (0, Fe.jsx)(Ze, {}), (0, Fe.jsx)(de.d, {}), (0, Fe.jsx)(Je, {})]
        })]
      })
    }
    var ON = Ne(12779),
      cN = Ne(12772),
      aN = Ne(2327);

    function bN() {
      const {
        t: ee
      } = (0, Me.D)(), Pe = (0, ON.k)(), Ne = cN.g.filter((ee => void 0 !== Pe[ee])).length;
      return (0, Fe.jsx)("div", {
        className: "ControlsContainer QuickChatPhrasesSection",
        children: (0, Fe.jsxs)(MM, {
          title: ee("quickChat:settingsTitle"),
          defaultOpen: !1,
          children: [cN.g.map(((ee, Ne) => (0, Fe.jsx)(eM, {
            phraseKey: ee,
            number: Ne + 1,
            custom: Pe[ee]
          }, ee))), Ne > 1 && (0, Fe.jsx)(Qe.R, {
            className: "QuickChatPhrasesResetAll",
            onClick: ON.e,
            children: ee("quickChat:resetAll")
          })]
        })
      })
    }

    function eM(ee) {
      let {
        phraseKey: Pe,
        number: Ne,
        custom: ye
      } = ee;
      const {
        t: Ye
      } = (0, Me.D)(), te = Ye(Pe), le = null !== ye && void 0 !== ye ? ye : te, xe = (0, qe.useRef)(null);
      return (0, qe.useEffect)((() => {
        const ee = xe.current;
        return () => {
          var Ne;
          ee && (null !== (Ne = (0, ON.b)()[Pe]) && void 0 !== Ne ? Ne : te) === le && (0, ON.j)(Pe, ee.value, te)
        }
      }), [Pe, te, le]), (0, Fe.jsxs)(se.e, {
        level: 3,
        surface: "panel",
        className: "ControlRow QuickChatPhraseRow",
        "data-replay-mask-input": !0,
        children: [(0, Fe.jsx)(aN.b, {
          domRef: xe,
          className: "QuickChatPhraseInput",
          defaultValue: le,
          maxLength: lP.Hc,
          ariaLabel: Ye("quickChat:phraseNumber", {
            number: Ne
          }),
          onEnter: () => {
            var ee;
            null === (ee = xe.current) || void 0 === ee || ee.blur()
          },
          onBlur: () => {
            var ee;
            const Ne = xe.current;
            Ne && ((0, ON.j)(Pe, Ne.value, te), Ne.value = null !== (ee = (0, ON.b)()[Pe]) && void 0 !== ee ? ee : te)
          }
        }, le), (0, Fe.jsx)(Qe.Z, {
          className: "QuickChatPhraseReset",
          disabled: void 0 === ye,
          ariaLabel: Ye("quickChat:resetPhrase", {
            number: Ne
          }),
          onClick: () => {
            (0, ON.f)(Pe)
          },
          children: (0, Fe.jsx)(Ae.b, {
            name: "rotate-left"
          })
        })]
      })
    }
    var PM = Ne(6846);

    function NM() {
      const {
        t: ee
      } = (0, Me.D)(), {
        isTouchScreen: Pe,
        clientEscMenuOptions: Ne,
        gameState: Ye
      } = (0, xe.m)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), te = (0, he.j)("ezBridging"), le = (0, he.j)("ezTowering"), se = "inGame" !== Ye || !0 === te, ue = "inGame" !== Ye || !0 === le, [, He] = (0, qe.useReducer)((ee => ee + 1), 0), de = (0, Xe.d)(), [Ve, Se] = (0, qe.useState)(PM.f);
      return (0, Fe.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [de && (0, Fe.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, Fe.jsx)("div", {
            children: ee("controller:settingsControlsNote")
          }), (0, Fe.jsx)(Qe.Z, {
            onClick: () => {
              xe.d.set({
                openSettingsCategory: "controller"
              })
            },
            children: ee("controller:settingsOpenController")
          })]
        }), (0, Re.isTouchscreen)() && !(0, Re.isMobile)() && (0, Fe.jsx)(me.d, {
          label: ee("settingsMenu:useTouchControls"),
          checked: Ve,
          onClick: ee => {
            (0, PM.d)(ee), Se(ee)
          }
        }), Pe && (0, Fe.jsx)(iN, {}), "mouseOnly" !== (0, Le.d)() && (0, Fe.jsx)(me.i, {
          name: ee("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: Ne.touchscreenSensitivity,
          onChange: ee => {
            xe.d.setClientEscMenuOptions({
              touchscreenSensitivity: ee
            })
          }
        }), !(0, Re.isMobile)() && (0, Fe.jsx)(me.i, {
          name: ee("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: Ne.mouseSensitivity,
          onChange: ee => {
            xe.d.setClientEscMenuOptions({
              mouseSensitivity: ee
            })
          }
        }), (0, Fe.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [se && (0, Fe.jsx)(me.d, {
            label: ee("settingsMenu:ezBridging"),
            checked: Ne.ezBridging,
            onClick: ee => {
              xe.d.setClientEscMenuOptions({
                ezBridging: ee
              })
            },
            circleInfoText: ee("settingsMenu:ezBridgingInfo")
          }), ue && (0, Fe.jsx)(me.d, {
            label: ee("settingsMenu:ezTowering"),
            checked: Ne.ezTowering,
            onClick: ee => {
              xe.d.setClientEscMenuOptions({
                ezTowering: ee
              })
            },
            circleInfoText: ee("settingsMenu:ezToweringInfo")
          }), (0, Fe.jsx)(me.d, {
            label: ee("settingsMenu:disableBunnyHopping"),
            checked: Ne.disableBunnyHopping,
            onClick: ee => {
              xe.d.setClientEscMenuOptions({
                disableBunnyHopping: ee
              })
            }
          }), (0, Fe.jsx)(me.d, {
            label: ee("settingsMenu:crouchToggle"),
            checked: Ne.crouchIsToggle,
            onClick: ee => {
              xe.d.setClientEscMenuOptions({
                crouchIsToggle: ee
              })
            },
            circleInfoText: ee("settingsMenu:crouchToggleInfo")
          }), (0, Fe.jsx)(me.d, {
            label: ee("settingsMenu:hideUiToggle"),
            checked: Ne.hideUiIsToggle,
            onClick: ee => {
              xe.d.setClientEscMenuOptions({
                hideUiIsToggle: ee
              })
            },
            circleInfoText: ee("settingsMenu:hideUiToggleInfo")
          })]
        }), (Pe || de) && (0, Fe.jsx)(bN, {}), !(0, Re.isMobile)() && (0, Fe.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, Fe.jsx)("div", {
            className: "SliderText",
            children: ee("settingsMenu:keyBindings")
          }), ye.h.map((Pe => (0, Fe.jsx)(MM, {
            title: ee(Pe.name.translationKey, Pe.name.params),
            defaultOpen: ye.k.has(Pe.id),
            children: Pe.actions.map((ee => (0, Fe.jsx)(qM, {
              noaAction: ee,
              forceUpdate: He,
              clashesWith: Pe.clashesWith,
              showPadGlyph: de
            }, ee)))
          }, Pe.name.translationKey))), (0, Fe.jsx)(Qe.R, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, ye.N)(), He()
            },
            children: ee("controls:resetBindings")
          })]
        })]
      })
    }

    function MM(ee) {
      let {
        title: Pe,
        defaultOpen: Ne,
        children: Me
      } = ee;
      const [ye, Ye] = (0, qe.useState)(Ne);
      return (0, Fe.jsxs)("div", {
        className: le()("ControlsSection", {
          Collapsed: !ye
        }),
        children: [(0, Fe.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            Ye(!ye)
          },
          children: [(0, Fe.jsx)("div", {
            className: "ControlsSectionTitle",
            children: Pe
          }), (0, Fe.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), ye && (0, Fe.jsx)("div", {
          className: "ControlsSectionRows",
          children: Me
        })]
      })
    }

    function qM(ee) {
      let {
        noaAction: Pe,
        forceUpdate: Ne,
        clashesWith: te,
        showPadGlyph: xe
      } = ee;
      const {
        t: Re
      } = (0, Me.D)(), Le = (0, He.c)(Pe), [me, he] = (0, qe.useState)(!1), [Xe, de] = (0, qe.useState)("controls:clickToEnterNewBinding"), [Ve, Se] = (0, qe.useState)(null), [Ze, je] = (0, qe.useState)(null), Ke = (0, qe.useRef)(null);
      (0, qe.useEffect)((() => {
        me && Ke.current && Ke.current.focus()
      }), [me]);
      const ze = ye.D[Pe].filter((ee => Ye.i[ee]));
      let We = null;
      const ke = [],
        De = te.flatMap((ee => {
          var Pe, Ne;
          return null !== (Pe = null === (Ne = ye.h.find((Pe => Pe.id === ee))) || void 0 === Ne ? void 0 : Ne.actions) && void 0 !== Pe ? Pe : []
        }));
      for (const Me of De) {
        if (Me === Pe) continue;
        const ee = ye.D[Me];
        for (const Pe of ee) ze.includes(Pe) && ke.push(Re(ye.F[Me].translationKey, ye.F[Me].params))
      }
      ke.length > 0 && (We = Re("controls:sharedBindingsWarning") + " ", We += ke.join(", "));
      const Je = () => {
          he(!1), Se(null), de("controls:clickToEnterNewBinding"), je(null)
        },
        ve = () => "BindingInput_" + Pe;
      return (0, Fe.jsxs)(se.e, {
        level: 3,
        surface: "panel",
        className: le()("ControlRow", {
          WarningBorder: null !== We
        }),
        children: [(0, Fe.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, Fe.jsxs)("div", {
            className: "ControlName",
            children: [Re(ye.F[Pe].translationKey, ye.F[Pe].params), xe && Le && (0, Fe.jsx)(ue.d, {
              glyph: Le,
              className: "ControlPadGlyph"
            })]
          }), (0, Fe.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, Fe.jsxs)("div", {
              className: "ControlBindingsList",
              children: [ze.map((ee => (0, Fe.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, Fe.jsx)("div", {
                  children: (0, ye.r)(ee)
                }), (0, Fe.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const Me = (0, ye.I)(Pe, ee);
                    Me.isError() ? je(Me.asError().message) : je(null), Ne()
                  },
                  children: "\xd7"
                })]
              }, ee))), !me && (0, Fe.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                onClick: () => {
                  he(!0), je(null)
                },
                children: (0, Fe.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), me && (0, Fe.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, Fe.jsxs)("div", {
                className: "InputContainer",
                children: [(0, Fe.jsx)("div", {
                  className: "InputOverlay",
                  children: Ve ? (0, ye.r)(Ve) : (0, Fe.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: Re(Xe)
                  })
                }), (0, Fe.jsx)("input", {
                  ref: Ke,
                  id: ve(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: ee => {
                    if ("Escape" === ee.code) return Je(), ee.preventDefault(), void ee.stopPropagation();
                    const Pe = ee.code;
                    Ye.c.includes(Pe) ? (je(null), Se(Pe)) : (je("controls:keyIsReserved"), Se(null)), ee.preventDefault(), ee.stopPropagation()
                  },
                  onMouseDown: ee => {
                    const Pe = "Mouse" + (ee.button + 1);
                    document.activeElement && document.activeElement.id === ve() ? Ye.c.includes(Pe) ? (je(null), Se(Pe)) : (je("controls:keyIsReserved"), Se(null)) : de("controls:enterNewBinding"), ee.stopPropagation()
                  },
                  onBlur: () => {
                    de("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, Fe.jsx)(Qe.e, {
                onPointerDown: ee => {
                  ee.preventDefault()
                },
                onClick: () => {
                  (0, ye.e)(Pe, Ve), Ne(), Je()
                },
                className: "ControlBindingAddButton",
                disabled: null === Ve,
                children: Re("general:add")
              }), (0, Fe.jsx)("div", {
                className: "ControlBindingAddCancel",
                onClick: () => {
                  Je()
                },
                children: "\xd7"
              })]
            }), Ze && (0, Fe.jsx)("div", {
              className: "ControlBindingError",
              children: Re(Ze)
            })]
          })]
        }), We && (0, Fe.jsx)("div", {
          className: "ControlRowWarning",
          children: We
        })]
      })
    }
  },
  12894: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Ye
    });
    var Me = Ne(64),
      qe = Ne(1874),
      ye = Ne(1411);
    const Ye = (0, Me.forwardRef)((function(ee, Pe) {
      let {
        icon: Ne,
        title: Me,
        sub: Ye,
        expanded: te,
        onClick: le
      } = ee;
      return (0, ye.jsxs)("button", {
        ref: Pe,
        type: "button",
        className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
        "aria-expanded": te,
        onClick: le,
        children: [(0, ye.jsx)(qe.b, {
          name: Ne,
          className: "FeaturedSettingsEntryIcon"
        }), (0, ye.jsxs)("span", {
          className: "FeaturedSettingsEntryText",
          children: [(0, ye.jsx)("span", {
            className: "FeaturedSettingsEntryTitle",
            children: Me
          }), (0, ye.jsx)("span", {
            className: "FeaturedSettingsEntrySub",
            children: Ye
          })]
        }), (0, ye.jsx)("span", {
          className: "FeaturedSettingsEntryChevron",
          children: "\u25be"
        })]
      })
    }))
  },
  12958: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Ye
    });
    var Me = Ne(1373),
      qe = Ne.n(Me),
      ye = Ne(1411);

    function Ye(ee) {
      let {
        label: Pe,
        value: Ne,
        swatches: Me,
        customLabel: Ye,
        onChange: te
      } = ee;
      const le = !Me.some((ee => ee.colour === Ne));
      return (0, ye.jsxs)("div", {
        className: "SettingBox SettingsColourRow",
        children: [(0, ye.jsx)("div", {
          className: "SliderText",
          children: Pe
        }), (0, ye.jsxs)("div", {
          className: "SettingsSwatches",
          role: "radiogroup",
          "aria-label": Pe,
          children: [Me.map((ee => (0, ye.jsx)("button", {
            type: "button",
            role: "radio",
            "aria-checked": ee.colour === Ne,
            "aria-label": ee.label,
            "data-pad-focusable": !0,
            className: qe()("SettingsSwatch", {
              Selected: ee.colour === Ne
            }),
            style: {
              background: ee.colour
            },
            onClick: () => {
              te(ee.colour)
            }
          }, ee.colour))), (0, ye.jsx)("label", {
            className: qe()("SettingsSwatch SettingsSwatchCustom", {
              Selected: le
            }),
            style: le ? {
              background: Ne
            } : void 0,
            title: Ye,
            "data-pad-focusable": !0,
            children: (0, ye.jsx)("input", {
              type: "color",
              "aria-label": Ye,
              value: Ne,
              onChange: ee => {
                te(ee.target.value)
              }
            })
          })]
        })]
      })
    }
  },
  10286: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => He,
      e: () => Ze,
      i: () => Xe,
      m: () => Se
    });
    var Me = Ne(64),
      qe = Ne(10293),
      ye = Ne(6840),
      Ye = Ne(1847),
      te = Ne(5060),
      le = Ne(1373),
      se = Ne.n(le),
      Qe = Ne(23),
      xe = Ne(2197),
      Re = Ne(1834),
      Le = Ne(2398),
      me = Ne(10280),
      he = Ne(10322),
      ue = Ne(1411);

    function He(ee) {
      let {
        label: Pe,
        onClick: Ne,
        checked: Me,
        circleInfoText: qe,
        className: te,
        disabled: le,
        note: Qe
      } = ee;
      return (0, ue.jsxs)("div", {
        "aria-disabled": le || void 0,
        "data-pad-focusable": !0,
        className: se()("SettingBox CheckboxContainer", {
          [te]: te,
          SettingBoxDisabled: le
        }),
        onClick: () => {
          le || Ne(!Me)
        },
        children: [(0, ue.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, ue.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, ue.jsx)(ye.e, {
              className: "SettingsCheckbox",
              checked: Me,
              disabled: le,
              onChange: () => {}
            })
          }), (0, ue.jsxs)("div", {
            className: "CheckboxText",
            children: [Pe, qe && (0, ue.jsx)("span", {
              onClick: ee => ee.stopPropagation(),
              children: (0, ue.jsx)(Ye.e, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: qe
              })
            })]
          })]
        }), Qe && (0, ue.jsx)("div", {
          className: "SettingNote",
          children: Qe
        })]
      })
    }

    function Xe(ee) {
      let {
        name: Pe,
        onChange: Ne,
        min: qe,
        max: ye,
        step: te,
        initValue: le,
        circleInfoText: Qe,
        format: xe,
        formatLabel: Re = xe,
        className: Le,
        padStep: me,
        disabled: he = !1,
        selectableMax: He,
        cappedNote: Xe,
        cappedNoteOnPush: de = !1,
        note: Ve,
        onChangeComplete: Se,
        labelAction: Ze
      } = ee;
      const [je, Ke] = (0, Me.useState)(le), ze = (0, Me.useRef)(le), [We, ke] = (0, Me.useState)(!1);
      (0, Me.useEffect)((() => {
        le !== ze.current && ke(!1), ze.current = le, Ke(le)
      }), [le]), (0, Me.useEffect)((() => {
        ke(!1)
      }), [He]);
      const De = void 0 !== He && He < ye,
        Je = De ? {
          "--slider-selectable": (He - qe) / (ye - qe)
        } : void 0,
        ve = De && Xe && (!de || We) ? Xe : Ve,
        pe = (0, ue.jsxs)("div", {
          className: "SliderText",
          children: [`${Pe}: ${Re?Re(je):je}`, Qe && (0, ue.jsx)(Ye.e, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Qe
          })]
        });
      return (0, ue.jsxs)("div", {
        className: se()("SettingBox SettingsSliderDiv", {
          [Le]: Le,
          SettingBoxDisabled: he,
          SliderCapped: De
        }),
        style: Je,
        children: [void 0 === Ze && pe, void 0 !== Ze && (0, ue.jsxs)("div", {
          className: "SliderHeader",
          children: [pe, Ze]
        }), (0, ue.jsx)("div", {
          className: "SliderDiv",
          children: (0, ue.jsx)(Fe, {
            value: je,
            min: qe,
            max: ye,
            step: te,
            onChange: ee => {
              if (De && ee > He && ke(!0), De && ee >= He && je === He) return;
              const Pe = De ? Math.min(ee, He) : ee;
              De && Pe < He && ke(!1), ze.current = Pe, Ke(Pe), Ne(Pe)
            },
            onChangeComplete: Se && (() => {
              Se(ze.current)
            }),
            format: xe,
            padStep: me,
            disabled: he
          })
        }), ve && (0, ue.jsx)("div", {
          className: "SettingNote",
          children: ve
        })]
      })
    }
    const de = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function Ve(ee) {
      var Pe;
      return (null !== (Pe = String(ee).split(".")[1]) && void 0 !== Pe ? Pe : "").length
    }

    function Fe(ee) {
      let {
        value: Pe,
        min: Ne,
        max: ye,
        step: Ye,
        onChange: te,
        orientation: le,
        reverse: se,
        setIsChanging: Qe,
        tooltip: xe,
        labels: Re,
        handleLabel: Le,
        format: He,
        onChangeStart: Xe,
        onChangeComplete: Fe,
        padStep: Se,
        disabled: Ze = !1
      } = ee;
      const je = (0, Me.useRef)(null),
        Ke = (0, Me.useRef)(null);
      (0, Me.useLayoutEffect)((() => {
        var ee, Pe, Ne;
        const Me = null !== (ee = null === (Pe = je.current) || void 0 === Pe ? void 0 : Pe.querySelector(".rangeslider")) && void 0 !== ee ? ee : null;
        null === Me || void 0 === Me || Me.setAttribute("data-pad-slider", ""), null === Me || void 0 === Me || Me.setAttribute("data-pad-focusable", ""), null === Me || void 0 === Me || null === (Ne = Me.querySelector(".rangeslider__handle")) || void 0 === Ne || Ne.setAttribute("data-pad-slider-handle", ""), Ke.current = Me
      }), []), (0, Me.useLayoutEffect)((() => {
        var ee, Pe;
        Ze ? null === (ee = Ke.current) || void 0 === ee || ee.setAttribute("aria-disabled", "true") : null === (Pe = Ke.current) || void 0 === Pe || Pe.removeAttribute("aria-disabled")
      }), [Ze]);
      const ze = Math.max(Ve(Ye), Ve(Ne)),
        We = ee => {
          if (ee >= ye) return ye;
          if (ee <= Ne) return Ne;
          const Pe = Number((Math.round((ee - Ne) / Ye) * Ye + Ne).toFixed(ze));
          return Math.min(ye, Math.max(Ne, Pe))
        },
        ke = (0, Me.useRef)(Fe);
      ke.current = Fe, (0, Me.useEffect)((() => {
        const ee = je.current;
        if (!ee) return;
        const Pe = ee => {
          var Pe;
          de.has(ee.key) && (null === (Pe = ke.current) || void 0 === Pe || Pe.call(ke))
        };
        return ee.addEventListener("keyup", Pe), () => {
          ee.removeEventListener("keyup", Pe)
        }
      }), []);
      const De = (0, Me.useRef)(null),
        Je = (0, Me.useRef)((() => {}));
      Je.current = () => {
        null === Qe || void 0 === Qe || Qe(!1), null === Fe || void 0 === Fe || Fe()
      }, (0, Me.useLayoutEffect)((() => {
        const ee = De.current,
          Pe = je.current;
        let Ne = !1;
        const Me = () => {
            ee.state.active && ee.handleEnd()
          },
          qe = ee => {
            Ne = Array.from(ee.touches).some((ee => ee.target instanceof Node && Pe.contains(ee.target))), "touchcancel" !== ee.type || Ne || Me()
          },
          ye = () => {
            Ne || document.hasFocus() || Me()
          },
          Ye = ee => {
            Ne || ee.buttons !== 1 << [0, 2, 1][ee.button] || Me()
          };
        return Pe.addEventListener("touchstart", qe, !0), Pe.addEventListener("touchend", qe, !0), Pe.addEventListener("touchcancel", qe, !0), window.addEventListener("blur", ye), document.addEventListener("mousedown", Ye, !0), () => {
          Pe.removeEventListener("touchstart", qe, !0), Pe.removeEventListener("touchend", qe, !0), Pe.removeEventListener("touchcancel", qe, !0), window.removeEventListener("blur", ye), document.removeEventListener("mousedown", Ye, !0), document.removeEventListener("mousemove", ee.handleDrag), document.removeEventListener("mouseup", ee.handleEnd), ee.state.active && Je.current()
        }
      }), []);
      const ve = (0, Me.useRef)(!1);
      return (0, me.f)(Ke, {
        adjust: ee => {
          if (Ze) return;
          const Me = null !== Se && void 0 !== Se ? Se : Math.max(Ye, Math.round((ye - Ne) / 20 / Ye) * Ye),
            qe = We(Pe + ee * Me * (se ? -1 : 1));
          qe !== Pe && (null === Xe || void 0 === Xe || Xe(), te(qe), null === Fe || void 0 === Fe || Fe())
        },
        setFraction: ee => {
          if (Ze) return;
          const Me = We(Ne + (se ? 1 - ee : ee) * (ye - Ne));
          Me !== Pe && (ve.current || (ve.current = !0, null === Xe || void 0 === Xe || Xe()), te(Me))
        },
        endDrag: () => {
          ve.current && (ve.current = !1, null === Fe || void 0 === Fe || Fe())
        }
      }), (0, ue.jsx)("div", {
        ref: je,
        style: {
          display: "contents"
        },
        ...he.b,
        children: (0, ue.jsx)(qe.e, {
          ref: De,
          value: Pe,
          min: Ne,
          max: ye,
          step: Ye,
          onChange: (ee, Pe) => {
            if ("keydown" !== Pe.type) {
              if ("mousemove" === Pe.type && 0 === Pe.buttons) return void De.current.handleEnd();
              if (De.current.state.limit <= 0) return
            }
            te(We(ee))
          },
          orientation: le,
          reverse: se,
          tooltip: xe,
          labels: Re,
          handleLabel: Le,
          format: He,
          onChangeStart: () => {
            null === Xe || void 0 === Xe || Xe(), null === Qe || void 0 === Qe || Qe(!0)
          },
          onChangeComplete: () => {
            Je.current()
          }
        })
      })
    }
    async function Se() {
      const ee = Re.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: "",
        unlockPointerKey: "reloadToApplyPopup",
        padStartsOn: "inGame" !== Qe.d.get("gameState") || (0, xe.r)() ? "confirm" : "cancel"
      });
      !0 === await ee.getResult() && (0, Le.reloadBloxd)()
    }

    function Ze(ee) {
      let {
        label: Pe,
        options: Ne,
        value: Me,
        onChange: qe,
        circleInfoText: ye
      } = ee;
      return (0, ue.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, ue.jsxs)("div", {
          className: "SliderText",
          children: [Pe, ye && (0, ue.jsx)(Ye.e, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: ye
          })]
        }), (0, ue.jsx)(te.d, {
          ariaLabel: Pe,
          options: Ne,
          value: Me,
          onChange: qe
        })]
      })
    }
  },
  12641: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => He,
      e: () => ue,
      i: () => Qe,
      j: () => Xe,
      l: () => de,
      p: () => Re
    });
    var Me = Ne(2315),
      qe = Ne(2405);
    const ye = ee => ee >= 56320 && ee <= 57343,
      Ye = ee => ee >= 55296 && ee <= 56319,
      te = (ee, Pe) => Pe >= 2 && ye(ee.charCodeAt(Pe - 1)) && Ye(ee.charCodeAt(Pe - 2)) ? Pe - 2 : Math.max(0, Pe - 1),
      le = (ee, Pe) => {
        let Ne;
        var Me, qe;
        return Ne = ee.start !== ee.end ? Pe < 0 ? ee.start : ee.end : Pe < 0 ? te(ee.value, ee.start) : (Me = ee.value, (qe = ee.start) + 1 < Me.length && Ye(Me.charCodeAt(qe)) && ye(Me.charCodeAt(qe + 1)) ? qe + 2 : Math.min(Me.length, qe + 1)), {
          value: ee.value,
          start: Ne,
          end: Ne
        }
      },
      se = ["text", "search", "url", "email", "tel", "password", "number"],
      Qe = ee => !(!(0, qe.h)(ee) || ee.isContentEditable || ee.hasAttribute("data-pad-no-osk")) && (ee instanceof HTMLTextAreaElement || ee instanceof HTMLInputElement && se.includes(ee.type)),
      xe = ee => null !== ee.selectionStart,
      Re = ee => {
        var Pe, Ne;
        const {
          value: Me
        } = ee;
        return {
          value: Me,
          start: null !== (Pe = ee.selectionStart) && void 0 !== Pe ? Pe : Me.length,
          end: null !== (Ne = ee.selectionEnd) && void 0 !== Ne ? Ne : Me.length
        }
      },
      Le = (ee, Pe, Ne) => {
        if (ee.readOnly) return;
        const qe = ee instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(qe, "value").set.call(ee, Pe.value), xe(ee) && ee.setSelectionRange(Pe.start, Pe.end), (0, Me.f)(ee, new InputEvent("input", {
          bubbles: !0,
          inputType: Ne
        }))
      };
    let me = !1;
    const he = (ee, Pe) => !!document.execCommand(ee, !1, Pe) || (me || (me = !0, console.warn(`execCommand("${ee}") failed; the on-screen keyboard is setting the value directly`)), !1),
      ue = (ee, Pe) => {
        he("insertText", Pe) || Le(ee, function(ee, Pe) {
          let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
          const Me = ee.value.slice(0, ee.start),
            qe = ee.value.slice(ee.end);
          let ye = Ne < 0 ? Pe.length : Math.max(0, Ne - Me.length - qe.length);
          ye > 0 && ye < Pe.length && Ye(Pe.charCodeAt(ye - 1)) && ye--;
          const te = Pe.slice(0, ye),
            le = Me.length + te.length;
          return {
            value: Me + te + qe,
            start: le,
            end: le
          }
        }(Re(ee), Pe, ee.maxLength), "insertText")
      },
      He = ee => {
        he("delete") || Le(ee, (ee => {
          const Pe = ee.start === ee.end ? te(ee.value, ee.start) : ee.start;
          return {
            value: ee.value.slice(0, Pe) + ee.value.slice(ee.end),
            start: Pe,
            end: Pe
          }
        })(Re(ee)), "deleteContentBackward")
      },
      Xe = (ee, Pe) => {
        if (!xe(ee)) return;
        const Ne = le(Re(ee), Pe);
        ee.setSelectionRange(Ne.start, Ne.end)
      },
      de = ee => {
        xe(ee) && 0 === ee.selectionStart && 0 === ee.selectionEnd && ee.setSelectionRange(ee.value.length, ee.value.length)
      }
  },
  12855: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => le,
      f: () => ye,
      g: () => Ye,
      i: () => qe,
      j: () => te
    });
    var Me = Ne(2681);
    const qe = "controllerPadShopOpen",
      ye = ee => Me.m.includes(ee),
      Ye = ee => Object.values(ee).some((ee => !1 !== ee.canBuy && !ee.isRewardedAd)),
      te = (ee, Pe, Ne) => {
        var Me, qe, Ye, te;
        const le = ee.filter((ee => !ye(ee))),
          se = null !== Pe && ee.includes(Pe) ? Pe : null;
        return null !== se && !ye(se) && Ne(se) ? se : null !== (Me = null !== (qe = null !== (Ye = null !== (te = le.find(Ne)) && void 0 !== te ? te : le[0]) && void 0 !== Ye ? Ye : se) && void 0 !== qe ? qe : ee[0]) && void 0 !== Me ? Me : null
      },
      le = ee => ee.userInput || ee.isRewardedAd || "boolean" === typeof ee.isSelected ? null : JSON.stringify([ee.image, ee.cost, ee.currency, ee.amount, ee.customTitle, ee.buyButtonText, ee.description, ee.canBuy])
  },
  12871: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => se,
      d: () => Qe
    });
    var Me = Ne(64),
      qe = Ne(1966),
      ye = Ne(2638),
      Ye = Ne(1906),
      te = Ne(1944),
      le = Ne(1411);
    const se = () => {
        const ee = (0, Ye.l)();
        if ((0, Me.useEffect)((() => {
            (0, Ye.g)()
          }), []), !ee) return null;
        const {
          ControllerCategory: Pe
        } = ee;
        return (0, le.jsx)(te.e, {
          children: (0, le.jsx)(Pe, {})
        })
      },
      Qe = () => {
        var ee;
        const Pe = (0, Ye.l)(),
          [, Ne] = (0, Me.useReducer)((ee => ee + 1), 0);
        return (0, qe.i)(ye.d, Ne), null !== (ee = null === Pe || void 0 === Pe ? void 0 : Pe.hasActivePad()) && void 0 !== ee && ee
      }
  },
  12636: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      A: () => Se,
      C: () => Ze,
      G: () => ue,
      J: () => le,
      K: () => Qe,
      e: () => He,
      g: () => Ke,
      i: () => Fe,
      j: () => Ve,
      m: () => me,
      n: () => he,
      o: () => Re,
      p: () => Le,
      t: () => je,
      w: () => se,
      z: () => ze
    });
    var Me = Ne(29),
      qe = Ne(2315),
      ye = Ne(12638),
      Ye = Ne(12641),
      te = Ne(3186);
    const le = ee => (0, Ye.i)(ee),
      se = ee => {
        const Pe = ee.getBoundingClientRect();
        return {
          x: Pe.left + Pe.width / 2,
          y: Pe.top + Pe.height / 2
        }
      },
      Qe = (ee, Pe, Ne) => ({
        bubbles: !0,
        cancelable: !0,
        composed: !0,
        view: window,
        clientX: ee.x,
        clientY: ee.y,
        screenX: ee.x,
        screenY: ee.y,
        button: Pe,
        buttons: Ne,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: !0
      }),
      xe = (ee, Pe) => {
        (0, qe.f)(ee, Pe)
      },
      Re = function(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const Me = 0 === Ne ? 1 : 2;
        xe(ee, new PointerEvent("pointerdown", Qe(Pe, Ne, Me))), xe(ee, new MouseEvent("mousedown", Qe(Pe, Ne, Me)))
      },
      Le = function(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        xe(ee, new PointerEvent("pointerup", Qe(Pe, Ne, 0))), xe(ee, new MouseEvent("mouseup", Qe(Pe, Ne, 0)))
      },
      me = function(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        Re(ee, Pe, Ne), Le(ee, Pe, Ne), xe(ee, 0 === Ne ? new MouseEvent("click", Qe(Pe, 0, 0)) : new MouseEvent("contextmenu", Qe(Pe, 2, 0)))
      },
      he = function(ee, Pe, Ne) {
        let {
          leaveBelow: Me = null,
          enterBelow: qe = null
        } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        if (ee !== Pe) {
          if (null !== ee && void 0 !== ee && ee.isConnected) {
            const qe = {
              ...Qe(Ne, 0, 0),
              relatedTarget: Pe
            };
            xe(ee, new PointerEvent("pointerout", qe)), xe(ee, new MouseEvent("mouseout", qe));
            const ye = ee => !!Pe && ee.contains(Pe) || !!Me && ee.contains(Me);
            for (let Pe = ee; Pe && !ye(Pe); Pe = Pe.parentElement) xe(Pe, new PointerEvent("pointerleave", {
              ...qe,
              bubbles: !1
            })), xe(Pe, new MouseEvent("mouseleave", {
              ...qe,
              bubbles: !1
            }))
          }
          if (Pe) {
            const Me = {
              ...Qe(Ne, 0, 0),
              relatedTarget: ee
            };
            xe(Pe, new PointerEvent("pointerover", Me)), xe(Pe, new MouseEvent("mouseover", Me));
            const ye = [],
              Ye = Pe => !(null === ee || void 0 === ee || !ee.isConnected) && Pe.contains(ee) || !!qe && Pe.contains(qe);
            for (let ee = Pe; ee && !Ye(ee); ee = ee.parentElement) ye.push(ee);
            for (const ee of ye.reverse()) xe(ee, new PointerEvent("pointerenter", {
              ...Me,
              bubbles: !1
            })), xe(ee, new MouseEvent("mouseenter", {
              ...Me,
              bubbles: !1
            }));
            xe(Pe, new PointerEvent("pointermove", Qe(Ne, 0, 0))), xe(Pe, new MouseEvent("mousemove", Qe(Ne, 0, 0)))
          }
        } else Pe && (xe(Pe, new PointerEvent("pointermove", Qe(Ne, 0, 0))), xe(Pe, new MouseEvent("mousemove", Qe(Ne, 0, 0))))
      },
      ue = ee => {
        Me.l.Dx(ye.d, ee)
      },
      He = ee => {
        if (le(ee)) return void ue(ee);
        const Pe = ee.hasAttribute("data-pad-focusable") ? ee.querySelector("a[href]") : null,
          Ne = null !== Pe && void 0 !== Pe ? Pe : ee;
        me(Ne, se(Ne))
      },
      Xe = ".Dropdown-root.is-open",
      de = ee => {
        const Pe = ee.querySelector(".Dropdown-control");
        return He(Pe), Pe
      },
      Ve = ee => {
        var Pe;
        const Ne = null !== (Pe = ee.closest(Xe)) && void 0 !== Pe ? Pe : ee.querySelector(Xe);
        return Ne ? de(Ne) : null
      },
      Fe = ee => {
        for (const Pe of document.querySelectorAll(Xe)) Pe.contains(ee) || de(Pe)
      },
      Se = ee => null !== ee.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
      Ze = ee => {
        const Pe = ee ? document.elementFromPoint(ee.x, ee.y) : null;
        return !(null === Pe || void 0 === Pe || !Pe.closest("[data-pad-repeat]"))
      },
      je = ee => {
        var Pe;
        return null !== (Pe = [...ee.querySelectorAll("[data-pad-back]")].find(te.m)) && void 0 !== Pe ? Pe : null
      },
      Ke = ee => {
        const Pe = je(ee);
        return !!Pe && (He(Pe), !0)
      },
      ze = ee => {
        var Pe, Ne, Me, qe;
        return null !== (Pe = null !== (Ne = null !== (Me = ee.getAttribute("data-pad-key")) && void 0 !== Me ? Me : ee.getAttribute("href")) && void 0 !== Ne ? Ne : null === (qe = ee.querySelector("a[href]")) || void 0 === qe ? void 0 : qe.getAttribute("href")) && void 0 !== Pe ? Pe : null
      }
  },
  10280: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => ye,
      f: () => Ye
    });
    var Me = Ne(64);
    const qe = new WeakMap,
      ye = ee => {
        var Pe;
        const Ne = ee.closest("[data-pad-slider]");
        return Ne && null !== (Pe = qe.get(Ne)) && void 0 !== Pe ? Pe : null
      },
      Ye = (ee, Pe) => {
        const Ne = (0, Me.useRef)(Pe);
        Ne.current = Pe, (0, Me.useEffect)((() => {
          if (ee.current) return ((ee, Pe) => (qe.set(ee, Pe), () => {
            qe.get(ee) === Pe && qe.delete(ee)
          }))(ee.current, {
            adjust: ee => {
              Ne.current.adjust(ee)
            },
            setFraction: ee => {
              Ne.current.setFraction(ee)
            },
            endDrag: () => {
              Ne.current.endDrag()
            }
          })
        }), [ee])
      }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);