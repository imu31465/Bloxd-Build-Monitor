export const id = 184;
export const ids = [184];
export const modules = {
  11692: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => KN
    });
    var tN = eN(21),
      ON = eN(1441),
      VN = eN(7421),
      uN = eN(1521);

    function KN(NN) {
      let {
        note: nN
      } = NN;
      const {
        t: eN
      } = (0, ON.D)(), {
        clientEscMenuOptions: KN
      } = (0, tN.s)(["clientEscMenuOptions"]);
      return (0, uN.jsx)(VN.e, {
        label: eN("touchSettings:actionButtons"),
        checked: KN.touchActionButtons,
        onClick: NN => {
          tN.d.setClientEscMenuOptions({
            touchActionButtons: NN
          })
        },
        circleInfoText: eN("touchSettings:actionButtonsInfo"),
        note: nN
      })
    }
  },
  11685: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => xe,
      i: () => le
    });
    var tN = eN(1441),
      ON = eN(77),
      VN = eN(2400),
      uN = eN(2409),
      KN = eN(1354),
      HN = eN.n(KN),
      FN = eN(1797),
      fN = eN(21),
      rN = eN(125),
      dN = eN(787),
      LN = eN(7421),
      BN = eN(4004),
      jN = eN(935),
      TN = eN(2412),
      hN = eN(2416),
      RN = eN(11689),
      XN = eN(11692),
      YN = eN(435),
      gN = eN(1521);
    const JN = {
      floating: "settingsMenu:joystickFloating",
      fixed_shown: "settingsMenu:joystickFixed",
      fixed_hidden: "settingsMenu:joystickHidden"
    };
    var iN = eN(1842),
      wN = eN(11700),
      ZN = eN(4064),
      bN = eN(4121);
    var GN = eN(11707);
    var sN = eN(1666),
      cN = eN(11711),
      oN = eN(1745),
      yN = eN(1709),
      CN = eN(11719);

    function MN(NN) {
      let {
        className: nN,
        keepPlace: eN
      } = NN;
      return eN ? (0, gN.jsx)("div", {
        className: HN()(nN, "Placeholder")
      }) : null
    }

    function DN(NN) {
      let {
        id: nN,
        elements: eN,
        actionButtons: ON,
        keyNames: VN,
        className: uN,
        keepPlace: KN,
        onHidden: HN
      } = NN;
      const {
        t: fN
      } = (0, tN.D)();
      if (!CN.j[nN].hide) return (0, gN.jsx)(MN, {
        className: uN,
        keepPlace: KN
      });
      const rN = (0, ZN.v)(eN, nN);
      return (0, gN.jsx)(FN.bb, {
        className: uN,
        ariaLabel: fN(rN ? "hudLayout:showElement" : "hudLayout:hideElement", {
          name: (0, CN.C)(nN, ON, fN, VN)
        }),
        pressed: !rN,
        onClick: () => {
          HN(nN, !rN)
        },
        children: (0, gN.jsx)(yN.d, {
          name: rN ? "eye-slash" : "eye"
        })
      })
    }

    function pN(NN) {
      let {
        id: nN,
        elements: eN,
        actionButtons: ON,
        keyNames: VN,
        className: uN,
        keepPlace: KN,
        onlyWhenMoved: HN,
        locked: fN,
        onReset: rN
      } = NN;
      const {
        t: dN
      } = (0, tN.D)(), LN = (0, ZN.N)(eN[nN]);
      return HN && LN ? (0, gN.jsx)(MN, {
        className: uN,
        keepPlace: KN
      }) : (0, gN.jsx)(FN.bb, {
        className: uN,
        disabled: LN || fN,
        ariaLabel: dN("hudLayout:resetElement", {
          name: (0, CN.C)(nN, ON, dN, VN)
        }),
        analyticsClick: {
          id: "hud_layout.reset_element",
          value: nN
        },
        onClick: NN => {
          HN && kN(NN.currentTarget), rN(nN)
        },
        children: (0, gN.jsx)(yN.d, {
          name: "rotate-left"
        })
      })
    }

    function vN(NN) {
      let {
        id: nN,
        actionButtons: eN,
        keyNames: ON,
        className: VN,
        keepPlace: uN,
        locked: KN,
        lockable: HN,
        onLocked: fN
      } = NN;
      const {
        t: rN
      } = (0, tN.D)();
      return HN || KN ? (0, gN.jsx)(FN.bb, {
        className: VN,
        ariaLabel: rN(KN ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
          name: (0, CN.C)(nN, eN, rN, ON)
        }),
        pressed: KN,
        active: KN,
        analyticsClick: {
          id: "hud_layout.edit",
          value: `${KN?"unlock":"lock"}:${nN}`
        },
        onClick: () => {
          fN(nN, !KN)
        },
        children: (0, gN.jsx)(yN.d, {
          name: KN ? "lock" : "lock-open"
        })
      }) : (0, gN.jsx)(MN, {
        className: VN,
        keepPlace: uN
      })
    }

    function IN(NN) {
      let {
        className: nN,
        open: eN,
        name: ON,
        onToggle: VN
      } = NN;
      const {
        t: uN
      } = (0, tN.D)();
      return (0, gN.jsx)(FN.bb, {
        className: nN,
        ariaLabel: uN(eN ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
          name: ON
        }),
        pressed: eN,
        analyticsClick: {
          id: "hud_layout.children",
          value: eN ? "close" : "open"
        },
        onClick: () => {
          VN(!eN)
        },
        children: (0, gN.jsx)(yN.d, {
          name: eN ? "angle-up" : "angle-down"
        })
      })
    }

    function SN(NN, nN) {
      var eN;
      NN.contains(document.activeElement) && nN.focus({
        preventScroll: !0
      }), null === (eN = (0, oN.f)()) || void 0 === eN || eN.handOverPadFocus(NN, nN)
    }

    function kN(NN) {
      const nN = NN.closest("[data-hud-row]"),
        eN = null === nN || void 0 === nN ? void 0 : nN.querySelector(".HudElementRowName");
      return !(!nN || !eN) && (SN(nN, eN), !0)
    }
    const UN = "button:not(:disabled), [role=button]:not([aria-disabled='true'])";

    function QN(NN, nN) {
      return "joystick" === NN && !nN
    }

    function lN() {
      const {
        t: NN
      } = (0, tN.D)();
      return (0, gN.jsx)(FN.bb, {
        className: "HudFixJoystickButton",
        analyticsClick: {
          id: "hud_layout.fix_joystick"
        },
        onClick: NN => {
          const nN = NN.currentTarget;
          if (!kN(nN)) {
            const NN = function(NN) {
              var nN, eN;
              const tN = [NN.previousElementSibling, NN.nextElementSibling].find((NN => NN instanceof HTMLElement && NN.matches(UN)));
              return null !== (nN = null !== tN && void 0 !== tN ? tN : null === (eN = NN.closest(".HudLayoutSidePanel, .HudFullScreenToolbar")) || void 0 === eN ? void 0 : eN.querySelector(`:is(${UN}):not(.HudFixJoystickButton)`)) && void 0 !== nN ? nN : null
            }(nN);
            NN && SN(nN, NN)
          }
          fN.d.setClientEscMenuOptions({
            joystickMode: "fixed_shown"
          })
        },
        children: NN("hudLayout:fixJoystick")
      })
    }
    var xN = eN(99),
      aN = eN(1507),
      PN = eN(4651),
      EN = eN(5229),
      mN = eN(11721),
      WN = eN(11727),
      zN = eN(4119),
      qN = eN(4130),
      AN = eN(5629),
      Nn = eN(448),
      nn = eN(11735);
    const en = NN => ({
      [CN.g]: NN
    });

    function tn(NN) {
      let {
        id: nN,
        slot: eN,
        icon: tN,
        label: VN,
        hidden: uN,
        className: KN,
        face: FN
      } = NN;
      const fN = (0, ON.useRef)(null);
      return (0, ON.useLayoutEffect)((() => {
        FN && fN.current && (0, nn.l)(fN.current, FN)
      }), [FN]), (0, gN.jsxs)("div", {
        className: HN()("TouchKeyHit", `TouchSlot${eN}`, KN, {
          HudPreviewGhost: uN.has(nN)
        }),
        ...en(nN),
        children: [FN && (0, gN.jsx)("div", {
          ref: fN,
          className: HN()("TouchKey", {
            Labelled: FN.classList.contains("Labelled")
          })
        }), !FN && (0, gN.jsxs)("div", {
          className: HN()("TouchKey", {
            Labelled: void 0 !== VN
          }),
          children: [tN && (0, gN.jsx)(yN.d, {
            name: tN
          }), void 0 !== VN && (0, gN.jsx)("span", {
            className: "TouchKeyLabel",
            children: VN
          })]
        })]
      })
    }

    function On(NN) {
      let {
        item: nN,
        selected: eN
      } = NN;
      const tN = (0, ON.useRef)(null);
      return (0, ON.useLayoutEffect)((() => {
        tN.current && (0, nn.l)(tN.current, nN)
      }), [nN]), (0, gN.jsx)("div", {
        ref: tN,
        className: HN()("InvenItem", {
          Selected: eN
        })
      })
    }
    const Vn = {
        emotes: "face-smile",
        perspective: "video",
        scoreboard: "list",
        tasks: "bars",
        cosmetics: "shirt",
        invite: "user-plus",
        settings: "gear"
      },
      un = NN => void 0 === NN ? {} : {
        style: {
          "--parked": NN
        }
      };

    function Kn(NN) {
      let {
        id: nN,
        hidden: eN,
        parked: tN,
        unslotted: ON = !1
      } = NN;
      return (0, gN.jsx)("div", {
        className: HN()("TopRightIcon", qN.o[nN], {
          HudPreviewGhost: eN.has(nN),
          [zN.d]: void 0 !== tN,
          [zN.h]: ON
        }),
        ...un(tN),
        children: (0, gN.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          ...en(nN),
          children: (0, gN.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, gN.jsx)(yN.d, {
              name: Vn[nN]
            })
          })
        })
      })
    }

    function Hn(NN) {
      let {
        portraitPhone: nN,
        icons: eN,
        pinnedIcons: tN,
        hidden: VN,
        moved: uN,
        trayState: KN
      } = NN;
      const FN = nN ? (0, zN.O)(eN) : [],
        fN = eN.filter((NN => "settings" === NN)),
        rN = eN.filter((NN => "settings" !== NN && !FN.includes(NN))).reverse(),
        dN = FN.length > 0 && "gone" === KN,
        LN = [...fN, ...dN ? ["tray"] : [], ...rN].filter((NN => "tray" === NN || VN.has(NN) && !uN.has(NN))),
        BN = NN => {
          const nN = LN.indexOf(NN);
          return nN < 0 ? void 0 : nN
        },
        jN = (NN, nN) => (0, gN.jsx)(Kn, {
          id: NN,
          hidden: VN,
          parked: nN ? BN(NN) : void 0,
          unslotted: nN && VN.has(NN) && uN.has(NN)
        }, NN);
      return (0, gN.jsxs)("div", {
        className: HN()("TopRightIcons TouchInGame", {
          Column: nN
        }),
        children: [fN.map((NN => jN(NN, !0))), FN.length > 0 && (0, gN.jsxs)("div", {
          className: HN()("TopRightIcon TopRightTrayToggle Open", {
            [zN.d]: dN
          }),
          ...un(BN("tray")),
          children: [(0, gN.jsx)("div", {
            className: HN()("UiItemIcon SmallTextBold", {
              HudPreviewGhost: "filled" !== KN
            }),
            children: (0, gN.jsx)("div", {
              className: "ScaleOnHover",
              children: (0, gN.jsx)(yN.d, {
                name: "ellipsis"
              })
            })
          }), (0, gN.jsx)("div", {
            className: "TopRightTray",
            children: FN.map((NN => jN(NN, !1)))
          })]
        }), rN.map((NN => (0, gN.jsxs)(ON.Fragment, {
          children: ["perspective" === NN && null !== tN.rightOfCamera && (0, gN.jsx)(Fn, {
            icon: tN.rightOfCamera
          }), jN(NN, !0)]
        }, NN))), null !== tN.leftEnd && (0, gN.jsx)(Fn, {
          icon: tN.leftEnd
        })]
      })
    }

    function Fn(NN) {
      let {
        icon: nN
      } = NN;
      return (0, gN.jsx)("div", {
        className: "TopRightIcon",
        children: (0, gN.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          children: (0, gN.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, gN.jsx)(yN.d, {
              name: nN
            })
          })
        })
      })
    }

    function fn() {
      return (0, gN.jsx)("div", {
        className: "SocialBarContainer",
        children: (0, gN.jsx)("div", {
          className: "SocialBarOuter",
          children: (0, gN.jsx)("div", {
            className: "SocialBar",
            children: (0, gN.jsx)("div", {
              className: "CondensedSocialBarInner",
              children: (0, gN.jsx)("div", {
                className: "CondensedSectionsContainer",
                children: (0, gN.jsxs)("div", {
                  className: "CondensedSections",
                  children: [(0, gN.jsxs)("div", {
                    className: "CondensedSection CondensedSectionFriendRequests",
                    children: [(0, gN.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, gN.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, gN.jsx)(yN.d, {
                        name: "user-clock"
                      })
                    })]
                  }), (0, gN.jsx)("div", {
                    className: "SocialBarDividerContainer",
                    children: (0, gN.jsx)("div", {
                      className: "SocialBarDivider"
                    })
                  }), (0, gN.jsxs)("div", {
                    className: "CondensedSection CondensedSectionOnlineFriends",
                    children: [(0, gN.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, gN.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, gN.jsx)(yN.d, {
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
    const rn = [{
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

    function dn(NN) {
      let {
        ghost: nN
      } = NN;
      const {
        t: eN
      } = (0, tN.D)();
      return (0, gN.jsx)("div", {
        className: HN()("EffectInfosWrapper", {
          HudPreviewGhost: nN
        }),
        ...en("effects"),
        children: rn.map((NN => {
          let {
            icon: nN,
            labelKey: tN,
            level: ON,
            leftMs: VN
          } = NN;
          return (0, gN.jsxs)("div", {
            className: "EffectInfo",
            children: [(0, gN.jsx)("span", {
              className: "EffectInfoIcon HudPreviewEffectIcon",
              children: (0, gN.jsx)(yN.d, {
                name: nN
              })
            }), (0, gN.jsxs)("div", {
              className: HN()("EffectInfoRightSide", {
                Untimed: null === VN
              }),
              children: [(0, gN.jsxs)("div", {
                className: "EffectInfoNameWrapper",
                children: [(0, gN.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: eN(tN)
                }), ON > 1 && (0, gN.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: (0, Nn.Z)(ON)
                })]
              }), null !== VN && (0, gN.jsx)("div", {
                className: "EffectInfoDuration SmallTextLight",
                children: (0, Nn.sb)(VN)
              })]
            })]
          }, tN)
        }))
      })
    }
    const Ln = {
        J: "JumpKey",
        C: "CrouchKey"
      },
      Bn = {
        P: {
          icon: "crosshairs",
          labelKey: "touchKeys:scope"
        },
        X: {
          icon: "feather-pointed",
          labelKey: "touchKeys:fly"
        }
      },
      jn = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      Tn = {
        0: "swords",
        1: "hammer",
        2: "cube",
        3: "cubes",
        5: "cookie"
      };

    function hn(NN) {
      let {
        presence: nN,
        portraitPhone: eN,
        hidden: ON,
        actionButtons: VN,
        joystickFixed: uN,
        keysAbove: KN,
        auraBar: FN,
        trayState: fN,
        moved: dN
      } = NN;
      const {
        t: LN
      } = (0, tN.D)(), {
        faces: BN,
        items: jN
      } = nN, TN = NN => ({
        HudPreviewGhost: (0, CN.H)(NN).some((NN => ON.has(NN)))
      });
      return (0, gN.jsxs)("div", {
        className: "InGameUi HudPreviewInGameUi",
        children: [(0, gN.jsx)("div", {
          className: "InGameHeaderContainer Touchscreen",
          children: (0, gN.jsxs)("div", {
            className: "InGameHeader",
            children: [(0, gN.jsx)("div", {
              className: "InGameHeaderLogo",
              children: "bloxd.io"
            }), (0, gN.jsx)("div", {
              className: "InGameHeaderSpacer"
            }), (0, gN.jsx)("div", {
              className: "InGameHeaderGameName",
              children: LN("hudLayout:previewGameName")
            })]
          })
        }), (0, gN.jsx)("div", {
          className: "TopLeftElements",
          children: (0, gN.jsx)("div", {
            className: "InGameHeaderAndChat",
            children: (0, gN.jsxs)("div", {
              className: "Chat",
              children: [(0, gN.jsx)("div", {
                className: "ChatMessages HideScrollbar",
                children: [LN("hudLayout:previewChatLine"), LN("hudLayout:previewChatJoined", {
                  name: "Arthur"
                }), LN("hudLayout:previewChatJoined", {
                  name: "Alex"
                })].map((NN => (0, gN.jsx)("div", {
                  className: "MessageWrapper",
                  children: (0, gN.jsx)("div", {
                    className: "TextFromServer",
                    children: (0, gN.jsx)("div", {
                      className: "IndividualText",
                      children: NN
                    })
                  })
                }, NN)))
              }), (0, gN.jsxs)("div", {
                className: "ChatIcons",
                children: [(0, gN.jsx)("button", {
                  type: "button",
                  tabIndex: -1,
                  className: HN()("ChatIconWrapper SmallTextLight", TN("chat")),
                  ...en("chat"),
                  children: (0, gN.jsx)(yN.d, {
                    name: "comment-dots",
                    className: "ChatIcon"
                  })
                }), (0, gN.jsx)("div", {
                  className: "QuickChat",
                  children: (0, gN.jsx)("button", {
                    type: "button",
                    tabIndex: -1,
                    className: HN()("QuickChatIconWrapper SmallTextLight", TN("quickChat")),
                    ...en("quickChat"),
                    children: (0, gN.jsx)(yN.d, {
                      name: "comment-smile",
                      className: "QuickChatIcon"
                    })
                  })
                })]
              })]
            })
          })
        }), (0, gN.jsx)("div", {
          className: "RightElements RightElementsTouchscreen",
          children: (0, gN.jsxs)("div", {
            className: "TopRightElements",
            children: [(0, gN.jsx)("div", {
              className: "TopRightElementsLeft",
              children: (0, gN.jsx)("div", {
                className: "TopRightIconsContainer",
                ...en("menu"),
                children: (0, gN.jsx)(Hn, {
                  portraitPhone: eN,
                  icons: nN.rowIcons,
                  pinnedIcons: nN.pinnedIcons,
                  hidden: ON,
                  trayState: fN,
                  moved: dN
                })
              })
            }), rN.featureFlags.useSocialFeatures && (0, gN.jsx)("div", {
              className: "TopRightElementsRight",
              children: (0, gN.jsx)(fn, {})
            })]
          })
        }), (0, gN.jsx)("div", {
          className: "HudPreviewCrosshair"
        }), (0, gN.jsx)("div", {
          className: "TouchInteractHit HudPreviewInteract",
          children: (0, gN.jsxs)("div", {
            className: "TouchInteractKey",
            ...en("interact"),
            children: [(0, gN.jsx)("div", {
              className: "TouchInteractIcon",
              children: (0, gN.jsx)(yN.d, {
                name: "hand-back-point-up"
              })
            }), (0, gN.jsx)("div", {
              children: LN("hudLayout:previewInteract")
            })]
          })
        }), (0, gN.jsx)("div", {
          className: "BottomCentre",
          children: (0, gN.jsxs)("div", {
            className: "BottomElements",
            children: [(0, gN.jsx)("div", {
              className: "BottomLeftElements Touch",
              children: (0, gN.jsx)(dn, {
                ghost: ON.has("effects")
              })
            }), (0, gN.jsxs)("div", {
              className: "BottomMiddleElements",
              children: [(0, gN.jsx)("div", {
                className: "BottomScreenStatBarList",
                ...en("hotbar"),
                children: (0, gN.jsx)("div", {
                  className: "BottomScreenStatBarWrapper",
                  children: (0, gN.jsxs)("div", {
                    className: "BottomScreenStatBarBackground",
                    children: [(0, gN.jsx)("div", {
                      className: "BottomScreenStatBar HealthBar",
                      style: {
                        transform: "scaleX(0.8)",
                        transformOrigin: "left center"
                      }
                    }), (0, gN.jsxs)("div", {
                      className: "BottomScreenStatBarText SmallTextBold",
                      children: [(0, gN.jsx)(yN.d, {
                        name: "heart"
                      }), " 80/100"]
                    })]
                  })
                })
              }), FN && (0, gN.jsxs)("div", {
                className: "AuraBarWrapper",
                children: [(0, gN.jsxs)("div", {
                  className: "AuraBarLabel SmallTextBold",
                  children: [(0, gN.jsx)("img", {
                    className: "AuraBarLabelImage",
                    src: (0, AN.f)("glint"),
                    alt: ""
                  }), (0, gN.jsx)("div", {
                    className: "AuraBarLabelText",
                    children: "0"
                  })]
                }), (0, gN.jsx)("div", {
                  className: "AuraBar",
                  children: (0, gN.jsx)("div", {
                    className: "AuraBarBackground",
                    style: {
                      width: "40%"
                    }
                  })
                })]
              }), (0, gN.jsx)("div", {
                className: "HotBarRow",
                children: (0, gN.jsx)("div", {
                  className: HN()("HotBarContainer Touch", {
                    KeysAbove: KN
                  }),
                  children: (0, gN.jsxs)("div", {
                    className: "HotBar",
                    ...en("hotbar"),
                    children: [(0, gN.jsxs)("div", {
                      className: HN()("TouchInventoryKeys", {
                        NoAuraBar: !FN
                      }),
                      children: [(0, gN.jsx)("div", {
                        className: HN()("TouchInventoryKey ShopKey", TN("shop"), {
                          Hidden: !nN.shop
                        }),
                        ...en("shop"),
                        children: (0, gN.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, gN.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, gN.jsx)(yN.d, {
                              name: "cart-shopping"
                            })
                          })
                        })
                      }), (0, gN.jsx)("div", {
                        className: HN()("TouchInventoryKey BagKey", TN("bag"), {
                          Hidden: !nN.bag
                        }),
                        ...en("bag"),
                        children: (0, gN.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, gN.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, gN.jsx)(yN.d, {
                              name: "backpack"
                            })
                          })
                        })
                      })]
                    }), (0, gN.jsxs)("div", {
                      className: "HotBarGameItemsContainer",
                      children: [null !== jN && jN.map(((NN, nN) => (0, gN.jsx)(On, {
                        item: NN,
                        selected: NN.classList.contains("Selected")
                      }, nN))), null === jN && jn.map((NN => {
                        const nN = Tn[NN];
                        return (0, gN.jsx)("div", {
                          className: HN()("InvenItem", {
                            Selected: 0 === NN
                          }),
                          children: nN && (0, gN.jsx)("div", {
                            className: "HudPreviewItem",
                            children: (0, gN.jsx)(yN.d, {
                              name: nN
                            })
                          })
                        }, NN)
                      }))]
                    })]
                  })
                })
              })]
            }), (0, gN.jsx)("div", {
              className: "BottomRightElements",
              children: (0, gN.jsxs)("div", {
                className: "TouchComponentsButtons",
                children: [null !== BN && nn.g.map((NN => {
                  const nN = BN[NN];
                  return !nN && "U" === NN && VN && BN.A ? (0, gN.jsx)(tn, {
                    id: "use",
                    slot: NN,
                    icon: "hand-back-point-up",
                    className: "HudPreviewContextSlot",
                    hidden: ON
                  }, NN) : nN && (0, gN.jsx)(tn, {
                    id: nn.f[NN],
                    slot: NN,
                    face: nN,
                    className: Ln[NN],
                    hidden: ON
                  }, NN)
                })), (0, nn.q)(nN, VN).map((NN => (0, gN.jsx)(tn, {
                  id: nn.f[NN],
                  slot: NN,
                  icon: Bn[NN].icon,
                  label: LN(Bn[NN].labelKey),
                  className: "HudPreviewContextSlot",
                  hidden: ON
                }, NN))), null === BN && (0, gN.jsxs)(gN.Fragment, {
                  children: [(0, gN.jsx)(tn, {
                    id: "jump",
                    slot: "J",
                    icon: "arrow-up-from-line",
                    className: "JumpKey",
                    hidden: ON
                  }), (0, gN.jsx)(tn, {
                    id: "crouch",
                    slot: "C",
                    icon: "arrow-down-to-line",
                    className: "CrouchKey",
                    hidden: ON
                  }), VN && (0, gN.jsxs)(gN.Fragment, {
                    children: [(0, gN.jsx)(tn, {
                      id: "attack",
                      slot: "A",
                      icon: "swords",
                      hidden: ON
                    }), (0, gN.jsx)(tn, {
                      id: "use",
                      slot: "U",
                      icon: "hand-back-point-up",
                      hidden: ON
                    })]
                  }), (0, nn.j)(VN).map((NN => (0, gN.jsx)(tn, {
                    id: nn.f[NN],
                    slot: NN,
                    icon: Bn[NN].icon,
                    label: LN(Bn[NN].labelKey),
                    hidden: ON
                  }, NN))), (0, gN.jsx)(tn, {
                    id: "game",
                    slot: "G",
                    icon: "bolt",
                    hidden: ON
                  }), (0, gN.jsx)(tn, {
                    id: "zoom",
                    slot: "Z",
                    icon: "magnifying-glass-plus",
                    hidden: ON
                  }), (0, gN.jsx)(tn, {
                    id: "drop",
                    slot: "D",
                    icon: "hand-holding-box",
                    hidden: ON
                  })]
                })]
              })
            })]
          })
        }), (0, gN.jsxs)("div", {
          className: "TouchMovementWrapper",
          children: [(0, gN.jsx)("div", {
            className: "JoystickZone HudPreviewJoystickZone",
            children: (0, gN.jsxs)("div", {
              className: HN()("Joystick Resting HudPreviewJoystick", {
                Floating: !uN
              }),
              ...en("joystick"),
              children: [(0, gN.jsx)("div", {
                className: "JoystickBase"
              }), (0, gN.jsx)("div", {
                className: "JoystickKnob"
              })]
            })
          }), nN.sprint && (0, gN.jsx)("div", {
            className: HN()("TouchSprintHit", TN("sprint"), {
              AtHome: !uN
            }),
            ...en("sprint"),
            children: (0, gN.jsx)("div", {
              className: "TouchKey TouchSprintKey Lit",
              children: (0, gN.jsx)(yN.d, {
                name: "person-running"
              })
            })
          })]
        })]
      })
    }

    function Rn() {
      const [NN, nN] = (0, ON.useState)({}), eN = (0, ON.useCallback)((NN => {
        nN((nN => [...new Set([...Object.keys(nN), ...Object.keys(NN)])].every((eN => nN[eN] === NN[eN])) ? nN : NN))
      }), []);
      return [NN, eN]
    }
    const Xn = .05;

    function Yn(NN) {
      var nN;
      let {
        selected: eN,
        layout: ON,
        actionButtons: VN,
        keyNames: uN,
        overlaps: KN,
        scaleCaps: fN,
        joystickFixed: rN,
        onScale: dN,
        onHidden: LN,
        onReset: BN,
        locked: jN,
        lockable: TN,
        onLocked: hN,
        extra: RN
      } = NN;
      const {
        t: XN
      } = (0, tN.D)(), YN = eN ? CN.j[eN] : null, JN = null !== eN && jN.has(eN), iN = eN ? (0, ZN.G)(ON.hudElements, eN)[2] : 1, wN = null !== (nN = eN && fN[eN]) && void 0 !== nN ? nN : ZN.h, bN = NN => {
        eN && dN(eN, Math.min(wN, Math.round(100 * (iN + .1 * NN)) / 100))
      };
      return (0, gN.jsxs)(gN.Fragment, {
        children: [(0, gN.jsxs)("div", {
          className: HN()("HudQuickName SmallTextBold", {
            Overlap: KN.length > 0
          }),
          children: [KN.length > 0 && (0, gN.jsx)(yN.d, {
            name: "triangle-exclamation"
          }), YN ? (0, CN.C)(YN.id, VN, XN, uN) : XN("hudLayout:fullScreenHint"), KN.length > 0 && (0, gN.jsx)("span", {
            className: "HudQuickOverlap",
            children: XN("hudLayout:overlapsShort", {
              names: (0, CN.y)(KN, VN, XN, uN)
            })
          })]
        }), YN && (0, gN.jsxs)("div", {
          className: "HudQuickSize",
          children: [(0, gN.jsx)(FN.bb, {
            disabled: JN || iN <= ZN.k,
            ariaLabel: XN("hudLayout:smaller"),
            onClick: () => {
              bN(-1)
            },
            children: (0, gN.jsx)(yN.d, {
              name: "minus"
            })
          }), (0, gN.jsx)("span", {
            className: "HudQuickSizeValue",
            children: `${Math.round(100*iN)}%`
          }), (0, gN.jsx)(FN.bb, {
            disabled: JN || iN >= wN,
            ariaLabel: XN("hudLayout:larger"),
            onClick: () => {
              bN(1)
            },
            children: (0, gN.jsx)(yN.d, {
              name: "plus"
            })
          })]
        }), (YN || RN) && (0, gN.jsxs)("div", {
          className: "HudQuickActions",
          children: [YN && (0, gN.jsxs)(gN.Fragment, {
            children: [(0, gN.jsx)(vN, {
              id: YN.id,
              actionButtons: VN,
              keyNames: uN,
              locked: JN,
              lockable: TN(YN.id),
              onLocked: hN
            }), (0, gN.jsx)(DN, {
              id: YN.id,
              elements: ON.hudElements,
              actionButtons: VN,
              keyNames: uN,
              onHidden: LN
            }), (0, gN.jsx)(pN, {
              id: YN.id,
              elements: ON.hudElements,
              actionButtons: VN,
              keyNames: uN,
              locked: JN,
              onReset: BN
            }), QN(YN.id, rN) && (0, gN.jsx)(lN, {})]
          }), RN]
        })]
      })
    }
    var gn = eN(1368),
      Jn = eN(6360);
    const wn = "HudPreviewDoc",
      Zn = {
        hotbar: "TouchHotbar",
        keysAbove: "TouchHotbarKeysAbove",
        hasShop: "TouchHotbarHasShop",
        hasBag: "TouchHotbarHasBag"
      },
      bn = new Set([wn, ...Object.values(Zn)]),
      Gn = new Set(ZN.B.map(qN.G)),
      sn = new Set(qN.j),
      cn = 'style, link[rel="stylesheet"]';

    function yn(NN, nN, eN, tN) {
      const ON = new Map,
        VN = new Set,
        uN = new URL(NN.baseURI).origin,
        KN = nN => {
          var eN;
          if ("LINK" !== nN.nodeName) return !0;
          const tN = null === (eN = nN.getAttribute("href")) || void 0 === eN ? void 0 : eN.trim();
          if (!tN) return !1;
          try {
            return new URL(tN, NN.baseURI).origin === uN
          } catch {
            return !1
          }
        };
      let HN = null;
      const FN = () => {
          HN !== (0 === VN.size) && (HN = 0 === VN.size, null === tN || void 0 === tN || tN(HN))
        },
        fN = NN => {
          const nN = NN.cloneNode(!0);
          if ("LINK" === nN.tagName) {
            VN.add(nN);
            const NN = () => {
              VN.delete(nN), FN()
            };
            nN.addEventListener("load", NN), nN.addEventListener("error", NN), eN && nN.addEventListener("load", eN)
          }
          return nN
        },
        rN = () => {
          const tN = function(NN) {
              const nN = [...NN.body.children].filter((NN => NN.matches(cn)));
              return [...NN.head.querySelectorAll(cn), ...nN]
            }(NN).filter(KN),
            uN = new Set(tN);
          for (const [NN, nN] of ON) uN.has(NN) || (nN.remove(), ON.delete(NN), VN.delete(nN));
          let HN = null;
          for (let NN = tN.length - 1; NN >= 0; NN--) {
            const VN = tN[NN];
            let uN = ON.get(VN);
            uN ? "STYLE" === VN.tagName && uN.textContent !== VN.textContent && (uN.textContent = VN.textContent, null === eN || void 0 === eN || eN()) : (uN = fN(VN), ON.set(VN, uN), nN.head.insertBefore(uN, HN)), HN = uN
          }
          FN()
        };
      rN();
      const dN = new MutationObserver(rN);
      return dN.observe(NN.head, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), dN.observe(NN.body, {
        childList: !0
      }), () => {
        dN.disconnect()
      }
    }

    function Cn(NN, nN, eN) {
      let {
        keysAbove: tN
      } = eN;
      const ON = [...NN.documentElement.classList].filter((NN => !bn.has(NN) && !sn.has(NN))),
        VN = [...nN.documentElement.classList].filter((NN => sn.has(NN))),
        uN = [wn, Zn.hotbar, Zn.hasShop, Zn.hasBag];
      tN && uN.push(Zn.keysAbove), nN.documentElement.className = [...ON, ...uN, ...VN].join(" ")
    }
    const Mn = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"];

    function Dn(NN, nN, eN, tN, ON) {
      const VN = (0, ZN.F)(eN, tN, "joystick"),
        uN = (0, qN.K)((0, qN.X)(eN, tN, ON), tN),
        KN = uN.classes.filter((NN => !Gn.has(NN))),
        HN = nN.documentElement,
        FN = eN.hudLayouts[tN].hudSafe,
        fN = (0, qN.O)(FN, window.innerWidth, window.innerHeight, pn(), FN ? (0, qN._)(nN) : 0);
      (0, qN.gb)({
        ...uN,
        classes: KN
      }, {
        vars: HN,
        safe: HN,
        classes: HN
      }), HN.style.setProperty("--preview-joystick-shift-left", `${fN[3]}px`), HN.style.setProperty("--preview-joystick-shift-bottom", `${fN[2]}px`), HN.style.setProperty("--preview-joystick-scale", String(VN[2])), (0, Jn.i)(HN, nN, eN, tN);
      for (const rN of Mn) HN.style.setProperty(rN, NN.documentElement.style.getPropertyValue(rN) || "0px")
    }

    function pn() {
      return (0, qN.T)(fN.d.get("notchSize"), window.innerWidth, window.innerHeight)
    }

    function vn(NN) {
      return (0, qN.z)(pn(), (0, qN._)(NN))
    }

    function In(NN, nN, eN) {
      const tN = NN.documentElement.style,
        ON = (0, qN.S)(nN),
        VN = tN.getPropertyValue(ON);
      try {
        return eN((NN => {
          tN.setProperty(ON, String(NN))
        }))
      } finally {
        "" === VN ? tN.removeProperty(ON) : tN.setProperty(ON, VN)
      }
    }

    function Sn(NN, nN) {
      const [eN, tN] = In(NN, "hotbar", (nN => {
        const eN = eN => {
          var tN, ON;
          return nN((0, qN.E)(eN, (0, qN.cb)())), null !== (tN = null === (ON = NN.querySelector(".HotBarGameItemsContainer")) || void 0 === ON ? void 0 : ON.getBoundingClientRect().width) && void 0 !== tN ? tN : 0
        };
        return [eN(1), eN(ZN.h)]
      }));
      return eN <= 0 ? ZN.h : Math.min(ZN.h, Math.max(1, Math.floor(tN / eN / nN + 1e-6) * nN))
    }
    const kn = 3,
      Un = .5,
      Qn = NN => NN.right - NN.left;
    const xn = (NN, nN) => Math.abs((0, mN.c)(NN).x - (0, mN.c)(nN).x) + Math.abs((0, mN.c)(NN).y - (0, mN.c)(nN).y) + Math.abs(Qn(NN) - Qn(nN));

    function an(NN, nN, eN, tN, ON) {
      let {
        canKeep: VN = () => !0,
        passes: uN = kn,
        before: KN
      } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
      const HN = nN.hudLayouts[eN].hudLocked.filter(VN);
      if (0 === HN.length) return nN;
      const FN = [...CN.d].filter((tN => !HN.includes(tN) && (0, ZN.F)(NN, eN, tN).join() === (0, ZN.F)(nN, eN, tN).join())),
        fN = NN => {
          const nN = (0, mN.L)(FN.flatMap((nN => NN[nN] ? [NN[nN]] : [])));
          return {
            ...NN,
            cluster: null !== nN && void 0 !== nN ? nN : void 0
          }
        };
      let rN = null;
      const dN = NN => {
          rN = NN;
          const nN = ON(NN);
          return nN && {
            ...nN,
            boxes: fN(nN.boxes)
          }
        },
        LN = KN ? {
          ...KN,
          boxes: fN(KN.boxes)
        } : dN(NN),
        BN = LN && dN(nN);
      if (!LN || !BN) return nN;
      const jN = LN.boxes;
      let TN = BN.boxes;
      const hN = LN.keysAbove !== BN.keysAbove,
        RN = hN || Boolean(LN.shopAlone) !== Boolean(BN.shopAlone),
        XN = new Set(HN.filter((NN => !(0, CN.D)(NN) || !("bag" === NN ? hN : RN))));
      let YN = nN;
      for (let iN = 0; iN < uN && XN.size > 0; iN++) {
        var gN, JN;
        const NN = new Map;
        for (const nN of XN) {
          const ON = jN[nN],
            VN = TN[nN],
            uN = ON && VN ? Pn((0, ZN.F)(YN, eN, nN), ON, VN, tN) : null;
          uN ? NN.set(nN, uN) : XN.delete(nN)
        }
        if (0 === NN.size) break;
        let ON = YN;
        for (const [nN, tN] of NN) ON = (0, ZN.jb)(ON, eN, nN, tN);
        const VN = null === (gN = dN(ON)) || void 0 === gN ? void 0 : gN.boxes;
        if (!VN) return nN;
        let uN = YN;
        for (const [nN, tN] of NN) {
          const NN = VN[nN];
          NN && xn(jN[nN], NN) < xn(jN[nN], TN[nN]) - Un ? uN = (0, ZN.jb)(uN, eN, nN, tN) : XN.delete(nN)
        }
        if (uN === YN) break;
        const KN = [...NN.keys()].every((NN => XN.has(NN)));
        YN = KN ? ON : uN;
        const HN = KN ? VN : null === (JN = dN(YN)) || void 0 === JN ? void 0 : JN.boxes;
        if (!HN) return nN;
        TN = HN
      }
      return rN !== YN && ON(YN), YN
    }

    function Pn(NN, nN, eN, tN) {
      let [ON, VN, uN] = NN;
      const KN = {};
      Qn(eN) > 0 && Math.abs(Qn(nN) - Qn(eN)) > Un && (KN.scale = Math.max(ZN.k, Math.min(ZN.h, uN * Qn(nN) / Qn(eN))));
      const HN = (0, mN.c)(nN).x - (0, mN.c)(eN).x,
        FN = (0, mN.c)(nN).y - (0, mN.c)(eN).y;
      return (Math.abs(HN) > Un || Math.abs(FN) > Un) && (KN.dx = ON + HN / tN.width, KN.dy = VN + FN / tN.height), void 0 === KN.scale && void 0 === KN.dx ? null : KN
    }
    let En = 0;

    function mn() {
      return En > 0
    }
    const Wn = NN => 0 === NN.dx && 0 === NN.dy,
      zn = .001,
      qn = NN => Math.abs(NN.dx) >= 5e-4 || Math.abs(NN.dy) >= 5e-4 ? NN : {
        dx: NN.dx,
        dy: NN.dy < 0 ? -.001 : zn
      };

    function An(NN) {
      let {
        preview: nN,
        stageRef: eN,
        ringRef: tN,
        centreLineRef: VN,
        snapCentre: uN,
        ready: KN,
        measure: HN,
        k: FN,
        viewport: fN,
        boxes: rN,
        pieces: dN,
        selected: LN,
        insets: BN,
        layout: jN,
        canMove: TN,
        onSelect: hN,
        onMove: RN
      } = NN;
      const XN = (0, ON.useRef)(null),
        YN = (0, ON.useCallback)((() => null !== XN.current), []),
        gN = (NN, nN) => {
          if (!nN) return null;
          const eN = (0, mN.c)(NN.origin),
            tN = (0, mN.c)(nN),
            ON = (NN.to.dx - NN.from.dx) * fN.width,
            VN = (NN.to.dy - NN.from.dy) * fN.height,
            uN = nN.right - nN.left,
            KN = nN.bottom - nN.top;
          return {
            skew: {
              x: tN.x - eN.x - ON,
              y: tN.y - eN.y - VN
            },
            box: {
              left: eN.x - uN / 2,
              top: eN.y - KN / 2,
              right: eN.x + uN / 2,
              bottom: eN.y + KN / 2
            }
          }
        },
        JN = (NN, eN) => {
          var ON;
          const uN = XN.current;
          if (!uN || uN.pointerId !== NN.pointerId) return;
          XN.current = null, null === (ON = VN.current) || void 0 === ON || ON.classList.remove("Shown", "Snapped");
          const KN = tN.current;
          if (KN && null !== uN.ringStyle && KN.setAttribute("style", uN.ringStyle), eN && uN.moved) {
            const NN = Wn(uN.to) ? null : HN(uN.id),
              nN = NN ? (0, mN.H)(NN, (0, mN.F)(fN.width, fN.height, BN)) : {
                x: 0,
                y: 0
              },
              eN = {
                dx: uN.to.dx + nN.x / fN.width,
                dy: uN.to.dy + nN.y / fN.height
              },
              tN = Wn(uN.to) ? eN : qn(eN);
            RN(uN.id, tN.dx, tN.dy)
          } else nN(uN.id, null), eN && uN.tapPick && hN(uN.tapPick)
        };
      return {
        busy: YN,
        handlers: {
          onPointerDown: NN => {
            var nN;
            if (!KN || XN.current || !NN.target.closest(".HudPreviewHandle")) return;
            const tN = eN.current.getBoundingClientRect(),
              ON = {
                x: (NN.clientX - tN.left) / FN,
                y: (NN.clientY - tN.top) / FN
              },
              VN = (0, mN.x)(ON, dN, 40 / FN),
              uN = null !== LN ? CN.r.get(LN) : void 0,
              HN = void 0 !== uN && null !== (0, mN.x)(ON, dN.filter((NN => {
                let {
                  id: nN
                } = NN;
                return uN.has(nN)
              })), 40 / FN),
              fN = "menu" === LN && void 0 !== rN.menu && (0, mN.e)(rN.menu, ON) && ("menu" === VN || null !== VN && (0, zN.F)(VN, jN.hudElements[VN])),
              BN = HN ? LN : fN ? "menu" : null,
              RN = null !== BN,
              YN = null !== BN && void 0 !== BN ? BN : VN;
            if (!YN) return;
            if (function(NN) {
                En++;
                const nN = eN => {
                  eN.pointerId === NN && (En = Math.max(0, En - 1), window.removeEventListener("pointerup", nN, !0), window.removeEventListener("pointercancel", nN, !0))
                };
                window.addEventListener("pointerup", nN, !0), window.addEventListener("pointercancel", nN, !0)
              }(NN.pointerId), !TN(YN)) return void hN(RN && VN ? VN : YN);
            hN(YN);
            const [gN, JN] = null !== (nN = jN.hudElements[YN]) && void 0 !== nN ? nN : [0, 0], iN = {
              dx: gN,
              dy: JN
            }, wN = {
              skew: {
                x: 0,
                y: 0
              },
              box: rN[YN]
            };
            XN.current = {
              id: YN,
              pointerId: NN.pointerId,
              startX: NN.clientX,
              startY: NN.clientY,
              origin: rN[YN],
              from: iN,
              to: iN,
              moved: !1,
              home: Wn(iN) ? {
                centre: (0, mN.c)(rN[YN]),
                anchor: wN
              } : null,
              away: Wn(iN) ? null : wN,
              anchor: wN,
              ringStyle: null,
              tapPick: RN ? VN : null
            }, NN.currentTarget.setPointerCapture(NN.pointerId)
          },
          onPointerMove: NN => {
            const eN = XN.current;
            if (!eN || eN.pointerId !== NN.pointerId) return;
            const ON = NN.clientX - eN.startX,
              KN = NN.clientY - eN.startY;
            if (!eN.moved && Math.hypot(ON, KN) < 5) return;
            const rN = !eN.moved;
            var dN, LN;
            (eN.moved = !0, rN) && (eN.ringStyle = null !== (dN = null === (LN = tN.current) || void 0 === LN ? void 0 : LN.getAttribute("style")) && void 0 !== dN ? dN : null);
            const jN = (0, mN.F)(fN.width, fN.height, BN);
            if (!eN.home) {
              var TN;
              eN.to = {
                dx: 0,
                dy: 0
              }, nN(eN.id, eN.to);
              const NN = HN(eN.id),
                tN = null !== (TN = gN(eN, NN)) && void 0 !== TN ? TN : {
                  skew: {
                    x: 0,
                    y: 0
                  },
                  box: eN.origin
                },
                ON = (0, mN.c)(eN.origin);
              eN.home = {
                centre: NN ? (0, mN.c)(NN) : {
                  x: ON.x - eN.from.dx * fN.width,
                  y: ON.y - eN.from.dy * fN.height
                },
                anchor: tN
              }
            }
            const hN = eN.home;
            let RN = !1;
            const YN = NN => {
                RN = !1;
                let tN = (0, mN.o)(NN.box, ON / FN, KN / FN, jN);
                const VN = fN.width / 2;
                if (uN && Math.abs((0, mN.c)(eN.origin).x + tN.x - VN) <= 8 / FN) {
                  const nN = VN - (0, mN.c)(eN.origin).x,
                    ON = (0, mN.o)(NN.box, nN, tN.y, jN);
                  RN = Math.abs(ON.x - nN) < .01, RN && (tN = ON)
                }
                const HN = (0, mN.w)(eN.from, tN.x - NN.skew.x, tN.y - NN.skew.y, fN.width, fN.height);
                eN.to = qn(HN), eN.anchor = NN, nN(eN.id, eN.to)
              },
              JN = (0, mN.o)(hN.anchor.box, ON / FN, KN / FN, jN),
              iN = VN.current,
              wN = (0, mN.c)(eN.origin),
              bN = ((0, ZN.Q)(eN.id) ? 20 : 6) / FN;
            if (Math.abs(wN.x + JN.x - hN.centre.x) <= bN && Math.abs(wN.y + JN.y - hN.centre.y) <= bN) eN.to = {
              dx: 0,
              dy: 0
            }, eN.anchor = hN.anchor, RN = uN && Math.abs(hN.centre.x - fN.width / 2) < 1, nN(eN.id, eN.to);
            else if (eN.away) YN(eN.away);
            else {
              var GN;
              YN(hN.anchor), eN.away = null !== (GN = gN(eN, HN(eN.id))) && void 0 !== GN ? GN : hN.anchor, YN(eN.away)
            }
            null === iN || void 0 === iN || iN.classList.add("Shown"), null === iN || void 0 === iN || iN.classList.toggle("Snapped", RN), (NN => {
              const nN = tN.current;
              if (nN) {
                const {
                  skew: eN,
                  box: tN
                } = NN.anchor;
                nN.style.left = tN.left * FN + "px", nN.style.top = tN.top * FN + "px", nN.style.width = (tN.right - tN.left) * FN + "px", nN.style.height = (tN.bottom - tN.top) * FN + "px", nN.style.translate = `${((NN.to.dx-NN.from.dx)*fN.width+eN.x)*FN}px ${((NN.to.dy-NN.from.dy)*fN.height+eN.y)*FN}px`
              }
            })(eN)
          },
          onPointerUp: NN => {
            JN(NN, !0)
          },
          onPointerCancel: NN => {
            JN(NN, !1)
          }
        }
      }
    }
    var Ne = eN(11744),
      ne = eN(11770);

    function ee(NN, nN) {
      return Object.keys(NN).filter((NN => NN !== nN)).map((nN => NN[nN]))
    }

    function te(NN) {
      return NN.map((NN => {
        let {
          id: nN,
          box: eN
        } = NN;
        return `${nN}:${eN.left},${eN.top},${eN.right},${eN.bottom}`
      })).join(";")
    }

    function Oe(NN) {
      const nN = [],
        eN = nN => (0, ZN.Q)(nN) && !NN.documentElement.classList.contains((0, qN.N)(nN));
      for (const KN of NN.querySelectorAll(`[${CN.g}]`)) {
        if (KN.matches(".TouchInventoryKey.Hidden")) continue;
        const NN = eN(KN.getAttribute(CN.g)) ? KN.querySelector(".ScaleOnHover") : null,
          tN = (null !== NN && void 0 !== NN ? NN : KN).getBoundingClientRect();
        (tN.width > 0 || tN.height > 0) && nN.push({
          id: KN.getAttribute(CN.g),
          box: (0, mN.f)(tN)
        })
      }
      const tN = NN => (0, mN.L)(nN.filter((nN => {
          let {
            id: eN
          } = nN;
          return NN(eN)
        })).map((NN => {
          let {
            box: nN
          } = NN;
          return nN
        }))),
        ON = {};
      for (const KN of new Set(nN.map((NN => NN.id)))) ON[KN] = tN((NN => NN === KN));
      for (const [KN, HN] of CN.r) {
        const NN = tN((NN => HN.has(NN)));
        NN && (ON[KN] = NN)
      }
      const VN = NN.querySelector(".TouchInventoryKeys"),
        uN = VN ? (0, mN.f)(VN.getBoundingClientRect()) : null;
      return {
        boxes: ON,
        pieces: nN,
        pairHome: uN
      }
    }

    function Ve(NN, nN, eN) {
      const tN = nN.right - nN.left,
        ON = nN.bottom - nN.top;
      return In(NN, "cluster", (nN => {
        const VN = eN => {
            nN(eN);
            const tN = [...NN.querySelectorAll(`[${CN.g}]:not(.HudPreviewGhost)`)].filter((NN => CN.d.has(NN.getAttribute(CN.g)))).map((NN => (0, mN.f)(NN.getBoundingClientRect()))),
              ON = (0, mN.L)(tN);
            return ON ? {
              w: ON.right - ON.left,
              h: ON.bottom - ON.top
            } : null
          },
          uN = NN => !NN || NN.w <= tN && NN.h <= ON,
          KN = VN(1),
          HN = VN(ZN.h);
        if (!KN || uN(HN)) return ZN.h;
        const FN = (NN, nN, eN) => nN > NN ? 1 + (eN - NN) * (ZN.h - 1) / (nN - NN) : ZN.h;
        let fN = Math.floor(Math.min(ZN.h, FN(KN.w, HN.w, tN), FN(KN.h, HN.h, ON)) / eN + 1e-6) * eN;
        for (; fN > 1 && !uN(VN(fN));) fN = Math.round(100 * (fN - eN)) / 100;
        return Math.max(1, fN)
      }))
    }

    function ue(NN) {
      Cn(document, NN, {
        keysAbove: !1
      });
      const nN = parseFloat(getComputedStyle(NN.documentElement).getPropertyValue("--touch-hotbar-ends-spare")),
        eN = Number.isFinite(nN) && nN < 0;
      return Cn(document, NN, {
        keysAbove: eN
      }), (0, Ne.e)(NN), eN
    }

    function Ke(NN) {
      const nN = NN.querySelector(".TouchInventoryKey.ShopKey");
      return null !== nN && "1" === getComputedStyle(nN).getPropertyValue("--touch-shop-above").trim()
    }

    function He(NN, nN) {
      let {
        layout: eN,
        orientation: tN,
        viewport: VN,
        replicaKey: uN,
        joystickFixed: KN,
        busy: HN
      } = nN;
      const [FN, fN] = (0, ON.useState)(null), [rN, dN] = (0, ON.useState)({
        boxes: {},
        pieces: []
      }), [LN, BN] = (0, ON.useState)({
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }), [jN, TN] = (0, ON.useState)(!1), [hN, RN] = (0, ON.useState)(!1), [XN, YN] = (0, ON.useState)(!1), gN = (0, ON.useCallback)((NN => {
        RN(NN), NN && YN(!0)
      }), []), JN = eN.hudLayouts[tN].hudSafe;
      (0, ON.useLayoutEffect)((() => {
        const nN = NN.current.contentDocument;
        nN.open(), nN.write("<!DOCTYPE html><html><head></head><body></body></html>"), nN.close(), fN(nN)
      }), [NN]);
      const iN = (0, ON.useCallback)((() => {
          FN && ((0, zN.I)(FN), dN(Oe(FN)), BN(function(NN, nN) {
            const eN = vn(NN),
              [tN, ON, VN, uN] = nN ? (0, qN.D)(nN, window.innerWidth, window.innerHeight, eN) : eN;
            return {
              top: tN,
              right: ON,
              bottom: VN,
              left: uN
            }
          }(FN, JN)))
        }), [FN, JN]),
        wN = (0, ON.useCallback)((() => {
          FN && TN(ue(FN))
        }), [FN]),
        ZN = (0, ON.useRef)((() => {}));
      return ZN.current = () => {
        wN(), HN() || iN()
      }, (0, ON.useLayoutEffect)((() => {
        if (FN) return yn(document, FN, (() => {
          ZN.current()
        }), gN)
      }), [FN, gN]), (0, ON.useLayoutEffect)(wN, [wN, VN]), (0, ON.useLayoutEffect)((() => {
        FN && (Cn(document, FN, {
          keysAbove: jN
        }), Dn(document, FN, eN, tN, KN), wN(), iN())
      }), [FN, eN, tN, jN, uN, KN, VN, iN, wN]), (0, ON.useEffect)((() => {
        var NN;
        if (!FN) return;
        const nN = new ResizeObserver((() => {
          HN() || iN()
        }));
        for (const eN of FN.querySelectorAll(`[${CN.g}]`)) nN.observe(eN);
        return null === (NN = FN.fonts) || void 0 === NN || NN.ready.then(iN), () => {
          nN.disconnect()
        }
      }), [FN, iN, HN, uN]), {
        doc: FN,
        boxes: rN.boxes,
        pieces: rN.pieces,
        insets: LN,
        keysAbove: jN,
        ready: hN,
        settled: XN
      }
    }
    const Fe = ["Above", "Below", "Left", "Right"];

    function fe(NN, nN, eN, tN, ON) {
      const VN = eN[NN],
        uN = (VN.left + VN.right) / 2,
        KN = (VN.top + VN.bottom) / 2,
        HN = (7.5 * nN.length + 14) / tN,
        FN = 18 / tN,
        fN = {
          Above: {
            left: uN - HN / 2,
            top: VN.top - FN,
            right: uN + HN / 2,
            bottom: VN.top
          },
          Below: {
            left: uN - HN / 2,
            top: VN.bottom,
            right: uN + HN / 2,
            bottom: VN.bottom + FN
          },
          Left: {
            left: VN.left - HN,
            top: KN - FN / 2,
            right: VN.left,
            bottom: KN + FN / 2
          },
          Right: {
            left: VN.right,
            top: KN - FN / 2,
            right: VN.right + HN,
            bottom: KN + FN / 2
          }
        },
        rN = ee(eN, NN),
        dN = {
          left: 0,
          top: 0,
          right: ON.width,
          bottom: ON.height
        };
      return Fe[(0, mN.t)(Fe.map((NN => fN[NN])), rN, {
        bounds: dN
      })]
    }

    function re() {
      const [NN, nN] = (0, PN.b)();
      return (0, ON.useMemo)((() => ({
        width: NN,
        height: nN
      })), [NN, nN])
    }

    function de(NN) {
      var nN;
      const {
        layout: eN,
        orientation: VN,
        selected: uN,
        onSelect: KN,
        onMove: FN,
        canMove: fN,
        actionButtons: rN,
        joystickFixed: dN,
        presence: LN,
        keyNames: jN,
        maxHeight: TN,
        fill: hN = !1,
        apiRef: RN
      } = NN, {
        t: XN
      } = (0, tN.D)(), YN = re(), JN = (null !== (nN = (0, BN.f)("maxAuraLevel")) && void 0 !== nN ? nN : 0) > 0, iN = eN.hudLayouts[VN], wN = (0, ON.useRef)(null), bN = (0, ON.useRef)(null), GN = (0, ON.useRef)(null), sN = (0, ON.useRef)(null), cN = (0, ON.useRef)(null), oN = (0, ON.useRef)(null), MN = (0, EN.e)(wN).width, DN = hN ? 1 : MN > 0 ? (0, mN.B)(MN, YN.width, YN.height, TN) : 0, pN = (0, ON.useRef)((() => !1)), vN = (0, ON.useCallback)((() => pN.current()), []), IN = `${rN}:${dN}:${JN}`, {
        doc: SN,
        boxes: kN,
        pieces: UN,
        insets: QN,
        keysAbove: lN,
        ready: aN,
        settled: PN
      } = He(GN, {
        layout: eN,
        orientation: VN,
        viewport: YN,
        replicaKey: IN,
        joystickFixed: dN,
        busy: vN
      }), AN = (0, ON.useCallback)((function(NN) {
        SN && function(NN, nN, eN, tN, ON) {
          Dn(document, NN, nN, eN, tN), "shop" === ON ? ue(NN) : (0, ne.c)(NN)
        }(SN, NN, VN, dN, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
      }), [SN, VN, dN]), Nn = (0, ON.useCallback)((NN => {
        if (!SN || !PN) return null;
        AN(NN);
        const nN = ue(SN),
          eN = function(NN, nN) {
            let {
              boxes: eN,
              pieces: tN,
              pairHome: ON
            } = NN;
            const VN = tN.find((NN => CN.q.has(NN.id)));
            if (!VN || !ON) return eN;
            const uN = (0, mN.c)(ON),
              KN = nN(VN.id),
              HN = Qn(VN.box) / KN / 2,
              FN = (VN.box.bottom - VN.box.top) / KN / 2;
            return {
              ...eN,
              inventory: {
                left: uN.x - HN,
                top: uN.y - FN,
                right: uN.x + HN,
                bottom: uN.y + FN
              }
            }
          }(Oe(SN), (nN => (0, ZN.F)(NN, VN, nN)[2]));
        return {
          boxes: eN,
          keysAbove: nN,
          shopAlone: Ke(SN)
        }
      }), [SN, PN, AN, VN]), nn = (0, ON.useRef)(null), en = (0, ON.useRef)(null), tn = (0, ON.useRef)(eN);
      tn.current = eN;
      const On = (0, ON.useCallback)((() => {
        null !== nn.current && (cancelAnimationFrame(nn.current), nn.current = null)
      }), []);
      (0, ON.useEffect)((() => On), [eN, On]);
      const Vn = (0, ON.useRef)(-1 / 0),
        {
          lockable: un
        } = NN,
        Kn = (0, ON.useCallback)((function(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (AN(NN, nN), Vn.current = performance.now(), !PN || 0 === eN.hudLayouts[VN].hudLocked.length) return;
          const tN = eN;
          On(), nn.current = requestAnimationFrame((() => {
            var eN;
            if (nn.current = null, tn.current !== tN) return;
            const ON = (null === (eN = en.current) || void 0 === eN ? void 0 : eN.from) === tN ? en.current.measured : Nn(tN);
            ON && (en.current = {
              from: tN,
              measured: ON
            }), AN(ON ? an(tN, NN, VN, YN, Nn, {
              canKeep: un,
              passes: 1,
              before: ON
            }) : NN, nN)
          }))
        }), [AN, PN, eN, VN, YN, Nn, un, On]),
        Hn = An({
          preview: (NN, nN) => {
            nN ? Kn((0, ZN.jb)(eN, VN, NN, nN), NN) : (On(), AN(eN, NN))
          },
          stageRef: bN,
          ringRef: sN,
          centreLineRef: cN,
          snapCentre: eN.hudSnapCentre,
          ready: PN,
          measure: NN => {
            const nN = SN && aN ? Oe(SN).boxes[NN] : void 0;
            return nN && (0, mN.i)(nN, YN.width, YN.height) ? nN : null
          },
          k: DN,
          viewport: YN,
          boxes: kN,
          pieces: UN,
          selected: uN,
          insets: QN,
          layout: iN,
          canMove: fN,
          onSelect: KN,
          onMove: (NN, nN, eN) => {
            On(), FN(NN, nN, eN)
          }
        });
      (0, ON.useLayoutEffect)((() => {
        pN.current = Hn.busy
      }), [Hn.busy]);
      const Fn = (0, ON.useRef)([]),
        fn = (0, ON.useRef)(iN.hudElements);
      (0, ON.useEffect)((() => {
        for (const ON of Object.keys(iN.hudElements)) {
          var NN, nN, eN, tN;
          (null !== (NN = null === (nN = iN.hudElements[ON]) || void 0 === nN ? void 0 : nN[2]) && void 0 !== NN ? NN : 1) > (null !== (eN = null === (tN = fn.current[ON]) || void 0 === tN ? void 0 : tN[2]) && void 0 !== eN ? eN : 1) && fN(ON) && !(0, zN.F)(ON, iN.hudElements[ON]) && Fn.current.push(...(0, CN.F)(ON, lN, fN))
        }
        fn.current = iN.hudElements
      }), [iN.hudElements, fN, lN]), (0, ON.useEffect)((() => {
        if (!aN) return;
        const NN = (0, mN.F)(YN.width, YN.height, QN);
        for (const eN of (0, CN.E)(Fn.current.splice(0), kN, NN, fN)) {
          const tN = kN[eN];
          if (!tN || Hn.busy() || !(0, mN.i)(tN, YN.width, YN.height)) continue;
          const ON = (0, mN.H)(tN, NN);
          if (0 !== ON.x || 0 !== ON.y) {
            var nN;
            const [NN, tN] = null !== (nN = iN.hudElements[eN]) && void 0 !== nN ? nN : [0, 0];
            FN(eN, NN + ON.x / YN.width, tN + ON.y / YN.height)
          }
        }
      }), [kN, aN]), (0, ON.useImperativeHandle)(RN, (() => ({
        setScale: (NN, nN) => {
          Kn((0, ZN.jb)(eN, VN, NN, {
            scale: nN
          }))
        },
        setKeyStyle: NN => {
          AN({
            ...eN,
            ...NN
          })
        },
        keepLocks: (NN, nN) => (On(), an(NN, nN, VN, YN, Nn, {
          canKeep: un
        })),
        setSafe: NN => {
          const nN = (0, qN.D)(NN, YN.width, YN.height, vn(null !== SN && void 0 !== SN ? SN : document));
          Kn((0, ZN.pb)(eN, VN, NN)), oN.current && (oN.current.style.inset = nN.map((NN => NN * DN + "px")).join(" "))
        }
      })), [AN, Kn, Nn, On, un, SN, eN, VN, YN, DN]);
      const rn = (0, ZN.r)(iN.hudElements),
        dn = uN ? kN[uN] : void 0,
        Ln = uN ? (0, CN.C)(uN, rN, XN, jN) : "",
        Bn = (0, gn.k)(YN.width, YN.height),
        jn = uN ? (0, WN.c)(uN, UN, iN, Bn) : [],
        Tn = new Set((0, zN.y)(iN.hudElements)),
        Rn = (0, zN.R)(iN, (0, zN.O)(LN.rowIcons)).state,
        Yn = jn.join(),
        Jn = (0, ON.useRef)(NN.onReady);
      Jn.current = NN.onReady, (0, ON.useEffect)((() => {
        var NN;
        null === (NN = Jn.current) || void 0 === NN || NN.call(Jn, PN)
      }), [PN]);
      const wn = (0, ON.useRef)(NN.onMeasured);
      (0, ON.useLayoutEffect)((() => {
        wn.current = NN.onMeasured
      }));
      const Zn = (0, ON.useRef)({
          layout: null,
          input: "",
          caps: {}
        }),
        bn = [te(UN), YN.width, YN.height, QN.top, QN.right, QN.bottom, QN.left, aN, IN].join("|");
      (0, ON.useEffect)((() => {
        const NN = Yn ? Yn.split(",") : [],
          nN = () => {
            var nN;
            null === (nN = wn.current) || void 0 === nN || nN.call(wn, kN, NN, Zn.current.caps)
          };
        let eN;
        const tN = () => {
          const NN = tn.current;
          if (!SN || NN === Zn.current.layout && bn === Zn.current.input) return !1;
          const ON = Vn.current + 250 - performance.now();
          return NN === Zn.current.layout && (ON > 0 || vN()) ? (eN = setTimeout((() => {
            tN() && nN()
          }), Math.max(ON, 62.5)), !1) : (Zn.current = {
            layout: NN,
            input: bn,
            caps: {
              hotbar: Sn(SN, Xn),
              cluster: Ve(SN, (0, mN.F)(YN.width, YN.height, QN), Xn)
            }
          }, !0)
        };
        return tN(), nN(), () => {
          clearTimeout(eN)
        }
      }), [kN, Yn, SN, YN, QN, bn, vN]);
      const Gn = NN => ({
        left: NN.left * DN,
        top: NN.top * DN,
        width: (NN.right - NN.left) * DN,
        height: (NN.bottom - NN.top) * DN
      });
      return (0, gN.jsx)("div", {
        ref: wN,
        className: HN()("HudPreviewBox", {
          Fill: hN
        }),
        style: {
          height: YN.height * DN
        },
        children: (0, gN.jsxs)("div", {
          ref: bN,
          className: "HudPreviewStage",
          style: {
            width: YN.width * DN,
            height: YN.height * DN
          },
          children: [(0, gN.jsx)("iframe", {
            ref: GN,
            className: "HudPreviewFrame",
            title: XN("hudLayout:preview"),
            "aria-hidden": !0,
            tabIndex: -1,
            style: {
              width: YN.width,
              height: YN.height,
              transform: `scale(${DN})`
            }
          }), SN && (0, xN.createPortal)((0, gN.jsx)(hn, {
            presence: LN,
            portraitPhone: Bn,
            hidden: rn,
            actionButtons: rN,
            joystickFixed: dN,
            keysAbove: lN,
            auraBar: JN,
            trayState: Rn,
            moved: Tn
          }), SN.body), (0, gN.jsxs)("div", {
            className: "HudPreviewOverlay",
            ...Hn.handlers,
            children: [(0, gN.jsx)("div", {
              ref: oN,
              className: "HudPreviewSafeZone",
              style: {
                top: QN.top * DN,
                right: QN.right * DN,
                bottom: QN.bottom * DN,
                left: QN.left * DN
              }
            }), UN.map(((NN, nN) => {
              let {
                id: eN,
                box: tN
              } = NN;
              return (0, gN.jsx)("div", {
                className: "HudPreviewHandle",
                style: Gn((0, mN.s)(tN, 40 / DN))
              }, `${eN}:${nN}`)
            })), iN.hudLocked.map((NN => {
              const nN = kN[NN];
              return nN && (0, gN.jsx)("span", {
                className: "HudPreviewLockBadge",
                style: {
                  left: nN.right * DN,
                  top: nN.top * DN
                },
                children: (0, gN.jsx)(yN.d, {
                  name: "lock"
                })
              }, NN)
            })), (0, gN.jsx)("div", {
              ref: cN,
              className: "HudPreviewCentreLine",
              style: {
                left: YN.width / 2 * DN
              }
            }), uN && dn && (0, gN.jsx)("div", {
              ref: sN,
              className: HN()("HudPreviewRing", {
                Fixed: !fN(uN),
                Overlap: jn.length > 0
              }),
              style: Gn(dn),
              children: (0, gN.jsx)("span", {
                className: HN()("HudPreviewRingLabel", fe(uN, Ln, kN, DN, YN)),
                children: Ln
              })
            })]
          })]
        })
      })
    }
    var Le = eN(5236);
    const Be = "hudFullScreen";

    function je(NN) {
      let {
        onScale: nN,
        onHidden: eN,
        onReset: VN,
        locked: uN,
        lockable: KN,
        onLocked: HN,
        onClose: fN,
        ...rN
      } = NN;
      const {
        t: dN
      } = (0, tN.D)(), LN = (0, ON.useRef)(null);
      (0, aN.p)("popup", LN, fN),
      function(NN) {
        const nN = (0, ON.useRef)(NN);
        nN.current = NN, (0, ON.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [Be]: !0
          }, "");
          let NN = !1;
          const eN = () => {
            NN = !0, nN.current()
          };
          return window.addEventListener("popstate", eN), () => {
            var nN;
            window.removeEventListener("popstate", eN), !NN && null !== (nN = window.history.state) && void 0 !== nN && nN[Be] && window.history.back()
          }
        }), [])
      }(fN), (0, ON.useEffect)((() => {
        function NN(NN) {
          "Escape" === NN.key && (NN.stopPropagation(), fN())
        }
        return window.addEventListener("keydown", NN, !0), () => {
          window.removeEventListener("keydown", NN, !0)
        }
      }), [fN]);
      const {
        selected: BN
      } = rN, jN = (0, ON.useRef)(null), TN = (0, ON.useRef)(null), [hN, RN] = (0, ON.useState)(!1);
      (0, Le.b)(TN, !hN);
      const [XN, YN] = (0, ON.useState)(null), [JN, iN] = (0, ON.useState)([]), [wN, ZN] = Rn(), bN = (0, ON.useRef)(rN.selected);
      bN.current = rN.selected;
      const GN = (0, ON.useRef)({}),
        sN = (0, ON.useCallback)((() => {
          const NN = jN.current;
          NN && YN(function(NN, nN, eN) {
            var tN;
            const {
              innerWidth: ON,
              innerHeight: VN
            } = window, uN = NN.offsetWidth, KN = NN.offsetHeight, HN = Math.max(pn()[0], 6), FN = [];
            for (const dN of [HN, .2 * VN, .5 * VN - KN / 2, .33 * VN])
              for (const NN of [.5, .3, .7]) FN.push({
                left: Math.max(0, Math.min(ON - uN - 6, Math.max(6, ON * NN - uN / 2))),
                top: dN
              });
            const fN = FN.map((NN => ({
                left: NN.left - 6,
                top: NN.top - 6,
                right: NN.left + uN + 6,
                bottom: NN.top + KN + 6
              }))),
              rN = ee(nN, eN);
            return FN[(0, mN.t)(fN, rN, {
              avoid: eN && null !== (tN = nN[eN]) && void 0 !== tN ? tN : null
            })]
          }(NN, GN.current, bN.current))
        }), []),
        cN = (0, ON.useCallback)(((NN, nN, eN) => {
          iN(nN), ZN(eN), GN.current = NN, sN()
        }), [sN, ZN]);
      return (0, ON.useLayoutEffect)(sN, [rN.selected, sN]), (0, xN.createPortal)((0, gN.jsxs)("div", {
        ref: LN,
        className: "HudFullScreenEditor",
        children: [(0, gN.jsx)(de, {
          ...rN,
          maxHeight: window.innerHeight,
          fill: !0,
          onMeasured: cN,
          onReady: RN,
          lockable: KN
        }), (0, gN.jsxs)("div", {
          ref: jN,
          className: "HudFullScreenToolbar",
          style: null === XN ? void 0 : {
            left: XN.left,
            top: XN.top,
            transform: "none"
          },
          children: [(0, gN.jsx)("div", {
            ref: TN,
            className: "HudFullScreenControls",
            children: (0, gN.jsx)(Yn, {
              selected: BN,
              layout: rN.layout.hudLayouts[rN.orientation],
              actionButtons: rN.actionButtons,
              keyNames: rN.keyNames,
              overlaps: JN,
              scaleCaps: wN,
              onScale: nN,
              onHidden: eN,
              onReset: VN,
              locked: uN,
              lockable: KN,
              onLocked: HN,
              joystickFixed: rN.joystickFixed
            })
          }), (0, gN.jsx)(FN.f, {
            className: "HudFullScreenDone",
            onClick: fN,
            padDefaultFocus: !0,
            children: dN("hudLayout:done")
          })]
        })]
      }), document.body)
    }
    var Te = eN(11774);
    const he = [{
      colour: eN(4071).d,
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

    function Re(NN) {
      let {
        colour: nN,
        previewApi: eN
      } = NN;
      const {
        t: VN
      } = (0, tN.D)(), [uN, KN] = (0, ON.useState)(null), HN = (0, ON.useRef)(null), FN = (0, ON.useRef)(), fN = (0, ON.useRef)(!1), rN = (0, ON.useCallback)((() => {
        clearTimeout(FN.current), null !== HN.current && ((0, ZN.X)(HN.current), HN.current = null)
      }), []);
      return (0, ON.useEffect)((() => rN), [rN]), (0, gN.jsx)(Te.b, {
        label: VN("hudLayout:keyColour"),
        value: null !== uN && void 0 !== uN ? uN : nN,
        swatches: he.map((NN => ({
          colour: NN.colour,
          label: VN(`hudLayout:keyColour_${NN.name}`)
        }))),
        customLabel: VN("hudLayout:keyColourCustom"),
        onChange: NN => {
          var nN;
          HN.current = NN, KN(NN), null === (nN = eN.current) || void 0 === nN || nN.setKeyStyle({
            hudKeyColour: NN
          }), clearTimeout(FN.current), FN.current = setTimeout((() => {
            rN(), KN(null)
          }), 250), fN.current || (fN.current = !0, (0, iN.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: "colour"
          }))
        }
      })
    }
    const Xe = NN => `${Math.round(100*NN)}%`;

    function Ye(NN) {
      let {
        info: nN,
        tuple: eN,
        props: ON
      } = NN;
      const {
        t: VN
      } = (0, tN.D)();
      return (0, gN.jsx)(LN.i, {
        name: VN("hudLayout:size"),
        min: ZN.k,
        max: ZN.h,
        step: Xn,
        initValue: eN[2],
        disabled: ON.locked.has(nN.id),
        selectableMax: ON.scaleCaps[nN.id],
        cappedNote: VN("hudLayout:sizeCapped"),
        format: Xe,
        onChange: NN => {
          ON.onScalePreview(nN.id, NN)
        },
        onChangeComplete: NN => {
          ON.onScale(nN.id, NN)
        }
      })
    }

    function ge(NN) {
      const {
        t: nN
      } = (0, tN.D)(), {
        present: eN,
        elements: VN,
        selected: uN,
        onSelect: KN,
        onHidden: FN,
        onReset: fN,
        note: rN,
        actionButtons: dN,
        keyNames: LN,
        sizeBesidePreview: BN,
        locked: jN,
        lockable: TN,
        onLocked: hN
      } = NN, {
        rowIconsOpen: RN,
        onRowIconsOpen: XN
      } = NN, YN = (0, ON.useRef)(null), JN = null !== uN && (RN || !(0, ZN.Q)(uN));
      return (0, ON.useEffect)((() => {
        var NN;
        const nN = uN ? null === (NN = YN.current) || void 0 === NN ? void 0 : NN.querySelector(`[data-hud-row="${uN}"]`) : null;
        if (!nN) return;
        const eN = nN.closest(".SettingsMenuRight"),
          tN = performance.now();
        let ON = null;
        const VN = () => {
            clearInterval(HN), null === eN || void 0 === eN || eN.removeEventListener("scroll", KN)
          },
          KN = () => {
            mn() || VN()
          },
          HN = setInterval((() => {
            const NN = performance.now();
            NN - tN > 1500 ? VN() : mn() ? ON = null : null === ON ? ON = NN : NN - ON >= 150 && (VN(), function(NN) {
              var nN;
              const eN = NN.closest(".SettingsMenuRight"),
                tN = null === (nN = NN.closest(".HudLayoutSettings")) || void 0 === nN ? void 0 : nN.querySelector(".HudLayoutPreviewBox");
              if (!eN || !tN) return;
              const ON = tN.getBoundingClientRect().bottom + 8,
                VN = eN.getBoundingClientRect().bottom - 8,
                uN = NN.getBoundingClientRect();
              uN.top < ON ? eN.scrollBy({
                top: uN.top - ON,
                behavior: "smooth"
              }) : uN.bottom > VN && eN.scrollBy({
                top: Math.min(uN.bottom - VN, uN.top - ON),
                behavior: "smooth"
              })
            }(nN))
          }), 50);
        return null === eN || void 0 === eN || eN.addEventListener("scroll", KN, {
          passive: !0
        }), VN
      }), [uN, JN]), (0, gN.jsx)("div", {
        ref: YN,
        className: "SettingBoxGroup HudElementList",
        children: CN.n.filter((NN => eN.has(NN.id) && (RN || !(0, ZN.Q)(NN.id)))).map((eN => {
          const tN = (0, ZN.G)(VN, eN.id),
            ON = (0, ZN.v)(VN, eN.id),
            YN = eN.id === uN,
            JN = !BN,
            iN = rN(eN.id, YN);
          return (0, gN.jsxs)("div", {
            "data-hud-row": eN.id,
            className: HN()("SettingBox HudElementRow", {
              Open: YN,
              Hidden: ON,
              Child: void 0 !== eN.parent,
              Grandchild: (0, CN.v)(eN.id).length > 1
            }),
            children: [(0, gN.jsxs)("div", {
              className: "HudElementRowHead",
              children: [(0, gN.jsx)("button", {
                type: "button",
                className: "HudElementRowName",
                "aria-expanded": JN ? YN : void 0,
                onClick: () => {
                  KN(eN.id)
                },
                children: (0, gN.jsxs)("span", {
                  className: "HudElementRowLabel",
                  children: [(0, CN.C)(eN.id, dN, nN, LN), 1 !== tN[2] && !(YN && JN) && (0, gN.jsxs)(gN.Fragment, {
                    children: [" ", (0, gN.jsx)("span", {
                      className: "HudElementRowSize",
                      children: Xe(tN[2])
                    })]
                  }), JN && (0, gN.jsxs)(gN.Fragment, {
                    children: [" ", (0, gN.jsx)("span", {
                      className: "HudElementRowChevron",
                      children: "\u25be"
                    })]
                  })]
                })
              }), (0, gN.jsx)(vN, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: eN.id,
                actionButtons: dN,
                keyNames: LN,
                locked: jN.has(eN.id),
                lockable: TN(eN.id),
                onLocked: hN
              }), "menu" === eN.id && (0, gN.jsx)(IN, {
                className: "HudElementRowIcon",
                open: RN,
                name: (0, CN.C)(eN.id, dN, nN, LN),
                onToggle: XN
              }), "menu" !== eN.id && (0, gN.jsx)(DN, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: eN.id,
                elements: VN,
                actionButtons: dN,
                keyNames: LN,
                onHidden: FN
              }), (0, gN.jsx)(pN, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                onlyWhenMoved: !0,
                locked: jN.has(eN.id),
                id: eN.id,
                elements: VN,
                actionButtons: dN,
                keyNames: LN,
                onReset: fN
              })]
            }), YN && JN && (0, gN.jsx)(Ye, {
              info: eN,
              tuple: tN,
              props: NN
            }), iN && (0, gN.jsx)("div", {
              className: "HudElementNote",
              children: iN
            })]
          }, eN.id)
        }))
      })
    }

    function Je(NN) {
      let {
        preview: nN,
        quick: eN,
        onFullScreen: VN,
        resting: uN,
        onSidePanel: KN
      } = NN;
      const {
        t: HN
      } = (0, tN.D)(), fN = re(), rN = (0, ON.useRef)(null), {
        width: dN
      } = (0, EN.e)(rN), LN = Math.floor(fN.width * Math.min(1, nN.maxHeight / fN.height)), BN = dN - LN - 12, jN = BN >= 130, TN = dN > 0;
      (0, ON.useEffect)((() => {
        TN && KN(jN)
      }), [TN, jN, KN]);
      const hN = (0, mN.B)(jN ? LN : dN, fN.width, fN.height, nN.maxHeight),
        RN = uN ? (0, gN.jsx)("div", {
          className: "HudPreviewResting",
          style: {
            height: fN.height * hN
          }
        }) : (0, gN.jsx)(de, {
          ...nN
        }),
        XN = NN => (0, gN.jsxs)(FN.bb, {
          className: "HudLayoutFullScreenButton",
          ariaLabel: HN("hudLayout:fullScreen"),
          analyticsClick: {
            id: "hud_layout.full_screen"
          },
          onClick: VN,
          children: [(0, gN.jsx)(yN.d, {
            name: "expand"
          }), NN && (0, gN.jsx)("span", {
            children: HN("hudLayout:fullScreen")
          })]
        });
      return (0, gN.jsxs)("div", {
        ref: rN,
        className: "SettingBox HudLayoutPreviewBox",
        children: [dN > 0 && jN && (0, gN.jsxs)("div", {
          className: "HudLayoutPreviewRow",
          children: [(0, gN.jsx)("div", {
            style: {
              width: LN
            },
            children: RN
          }), (0, gN.jsx)("div", {
            className: "HudLayoutSidePanel",
            children: (0, gN.jsx)(Yn, {
              selected: nN.selected,
              ...eN,
              joystickFixed: nN.joystickFixed,
              extra: XN(!nN.selected || BN >= 278)
            })
          })]
        }), dN > 0 && !jN && (0, gN.jsxs)(gN.Fragment, {
          children: [RN, (0, gN.jsx)("div", {
            className: "HudLayoutCornerButton",
            children: XN(!1)
          })]
        })]
      })
    }
    var ie = eN(6351),
      we = eN(4061),
      Ze = eN(3987);
    const be = NN => {
      const nN = qN.s * ("sides" === NN ? window.innerWidth : window.innerHeight);
      return Math.min(64, 2 * Math.floor(nN / 2))
    };

    function Ge(NN, nN, eN) {
      const [tN, ON, VN, uN] = NN;
      return "sides" === nN ? [tN, eN, VN, eN] : [eN, ON, eN, uN]
    }
    const se = [null, null, null, null],
      ce = NN => `${NN}px`;

    function oe(NN) {
      let {
        safe: nN,
        onPreview: eN,
        onCommit: VN
      } = NN;
      const {
        t: uN
      } = (0, tN.D)(), KN = (0, qN.D)(null !== nN && void 0 !== nN ? nN : se, window.innerWidth, window.innerHeight, vn(document).map(Math.round)), HN = (0, ON.useRef)(null !== nN && void 0 !== nN ? nN : se);
      HN.current = null !== nN && void 0 !== nN ? nN : se;
      const fN = NN => {
        const nN = Math.min(be(NN), "sides" === NN ? Math.max(KN[1], KN[3]) : Math.max(KN[0], KN[2]));
        return (0, gN.jsx)(LN.i, {
          name: uN("sides" === NN ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
          min: 0,
          max: be(NN),
          step: 2,
          initValue: nN,
          format: ce,
          onChange: nN => {
            eN(Ge(HN.current, NN, nN))
          },
          onChangeComplete: tN => {
            if (tN === nN) return void eN(HN.current);
            const ON = Ge(HN.current, NN, tN);
            HN.current = ON, VN(ON), (0, iN.reportAnalyticsClick)({
              id: "hud_layout.safe_zone",
              value: NN
            })
          }
        })
      };
      return (0, gN.jsxs)("div", {
        className: "SettingBoxGroup HudSafeZone",
        children: [(0, gN.jsxs)("div", {
          className: "SettingBox HudSafeZoneHeader",
          children: [(0, gN.jsx)("div", {
            children: uN("hudLayout:safeZone")
          }), (0, gN.jsx)(FN.bb, {
            active: null === nN,
            pressed: null === nN,
            onClick: () => {
              VN(null)
            },
            children: uN("hudLayout:safeZoneAuto")
          })]
        }), fN("sides"), fN("ends")]
      })
    }
    const ye = {
      cluster: "hudLayout:clusterNote",
      inventory: "hudLayout:inventoryNote",
      menu: "hudLayout:menuNote",
      sprint: "hudLayout:sprintNote",
      effects: "hudLayout:effectsNote",
      zoom: "hudLayout:zoomNote",
      drop: "hudLayout:dropNote"
    };

    function Ce() {
      const {
        t: NN
      } = (0, tN.D)(), nN = (0, ZN.ib)(), {
        clientEscMenuOptions: eN
      } = (0, fN.s)(["clientEscMenuOptions"]), VN = (0, bN.k)(), uN = nN.hudLayouts[VN], [KN, HN] = (0, ON.useState)(null), {
        rowIconsOpen: rN,
        onRowIconsOpen: dN,
        select: BN
      } = function(NN, nN) {
        const [eN, tN] = (0, ON.useState)((() => ZN.J.some((nN => void 0 !== NN.hudElements[nN] || NN.hudLocked.includes(nN))))), VN = (0, ON.useCallback)((NN => {
          nN(NN), (0, ZN.Q)(NN) && tN(!0)
        }), [nN]);
        return {
          rowIconsOpen: eN,
          onRowIconsOpen: tN,
          select: VN
        }
      }(uN, HN), [jN, TN] = (0, ON.useState)([]), [hN, RN] = (0, ON.useState)(null), [XN, YN] = Rn(), JN = (0, ON.useCallback)(((NN, nN, eN) => {
        TN(nN), YN(eN);
        const tN = Object.keys(NN);
        RN((NN => (null === NN || void 0 === NN ? void 0 : NN.size) === tN.length && tN.every((nN => NN.has(nN))) ? NN : new Set(tN)))
      }), [YN]), {
        gameState: wN
      } = (0, fN.s)(["gameState"]), GN = (0, we.g)(), cN = (0, Ze.o)(), [oN] = (0, ON.useState)((() => {
        var NN, nN, eN, tN;
        return "inGame" === wN ? (0, nn.w)(document, GN, {
          rightOfCamera: null !== (NN = null === (nN = cN.rightOfCamera) || void 0 === nN ? void 0 : nN.icon) && void 0 !== NN ? NN : null,
          leftEnd: null !== (eN = null === (tN = cN.leftEnd) || void 0 === tN ? void 0 : tN.icon) && void 0 !== eN ? eN : null
        }) : nn.d
      })), yN = (0, ON.useRef)(null), MN = (0, ON.useRef)(null), DN = function(NN) {
        const [nN, eN] = (0, ON.useState)((() => .4 * window.innerHeight));
        return (0, ON.useLayoutEffect)((() => {
          var nN;
          const tN = null === (nN = NN.current) || void 0 === nN ? void 0 : nN.closest(".SettingsMenuRight");
          if (!tN) return;
          const ON = () => {
            const NN = tN.clientHeight < Me ? .4 : .5;
            eN(Math.max(80, tN.clientHeight * NN - 24))
          };
          ON();
          const VN = new ResizeObserver(ON);
          return VN.observe(tN), () => {
            VN.disconnect()
          }
        }), [NN]), nN
      }(MN), pN = (0, ie.t)(eN.joystickMode), vN = eN.touchActionButtons, IN = (0, ON.useMemo)((() => (0, nn.t)(oN, vN)), [oN, vN]), SN = (0, ON.useMemo)((() => new Set((0, nn.q)(oN, vN).map((NN => nn.f[NN])))), [oN, vN]);
      (0, ON.useEffect)((() => {
        (0, iN.reportAnalyticsClick)({
          id: "hud_layout.open"
        })
      }), []);
      const [kN, UN] = (0, ON.useState)(!1), [xN, aN] = (0, ON.useState)(!1), PN = (0, ON.useRef)(null);
      (0, Le.b)(PN, !xN);
      const [EN, mN] = (0, ON.useState)(!1), WN = (0, ON.useCallback)((() => {
        mN(!1)
      }), []), qN = (0, ON.useMemo)((() => new Set(uN.hudLocked)), [uN.hudLocked]), AN = NN => {
        var nN, eN;
        const tN = (0, ZN.n)(),
          ON = NN(tN);
        (0, ZN.cb)(null !== (nN = null === (eN = yN.current) || void 0 === eN ? void 0 : eN.keepLocks(tN, ON)) && void 0 !== nN ? nN : ON)
      }, Nn = (NN, nN) => {
        AN((eN => (0, ZN.jb)(eN, VN, NN, nN)))
      }, en = (NN, nN, eN) => {
        Nn(NN, {
          dx: nN,
          dy: eN
        }), (0, iN.reportAnalyticsClick)({
          id: "hud_layout.edit",
          value: `move:${NN}`
        })
      }, tn = (NN, nN) => {
        AN((eN => (0, ZN.nb)(eN, VN, NN, nN)))
      }, On = NN => ("joystick" !== NN || pN) && !(0, zN.F)(NN, uN.hudElements[NN]), Vn = NN => ("joystick" !== NN || pN) && !qN.has(NN), un = new Set(CN.n.map((NN => NN.id)).filter((NN => {
        const nN = (0, ZN.Q)(NN) && !oN.rowIcons.includes(NN) || ZN.z[NN].hiddenByDefault && !(0, nn.p)(oN, NN);
        return null === hN || hN.has(NN) || (0, ZN.v)(uN.hudElements, NN) && !nN
      }))), Kn = {
        present: un,
        actionButtons: vN,
        keyNames: IN,
        scaleCaps: XN,
        sizeBesidePreview: kN,
        elements: uN.hudElements,
        selected: KN,
        onSelect: BN,
        rowIconsOpen: rN,
        onRowIconsOpen: dN,
        onScalePreview: (NN, nN) => {
          var eN;
          null === (eN = yN.current) || void 0 === eN || eN.setScale(NN, nN)
        },
        onScale: (NN, nN) => {
          Nn(NN, {
            scale: nN
          }), (0, iN.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `size:${NN}`
          })
        },
        onHidden: (NN, nN) => {
          Nn(NN, {
            hidden: nN
          }), (0, iN.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `${nN?"hide":"show"}:${NN}`
          })
        },
        onReset: NN => {
          Nn(NN, ZN.b)
        },
        locked: qN,
        lockable: On,
        onLocked: tn,
        note: (nN, eN) => {
          const tN = eN && jN.length > 0 ? NN("hudLayout:overlapsNote", {
            names: (0, CN.y)(jN, vN, NN, IN)
          }) : null;
          if (eN && QN(nN, pN)) return (0, gN.jsxs)(gN.Fragment, {
            children: [tN && (0, gN.jsx)("span", {
              children: tN
            }), (0, gN.jsx)("span", {
              children: NN("hudLayout:floatingJoystickNote")
            }), !kN && (0, gN.jsx)(lN, {})]
          });
          if (tN) return tN;
          const ON = eN && qN.has(nN) ? NN("hudLayout:lockedNote") : null,
            VN = eN && SN.has(nN) ? NN("hudLayout:contextSlotNote") : null;
          if (ON || VN) return (0, gN.jsxs)(gN.Fragment, {
            children: [ON && (0, gN.jsx)("span", {
              children: ON
            }), VN && (0, gN.jsx)("span", {
              children: VN
            })]
          });
          if (eN && (0, zN.F)(nN, uN.hudElements[nN]) && Vn(nN)) return NN("hudLayout:rowIconNote");
          const KN = ye[nN];
          return eN && KN ? NN(KN) : (0, CN.D)(nN) && (0, ZN.v)(uN.hudElements, nN) ? NN("hudLayout:inventoryHiddenNote", {
            name: (0, CN.C)(nN, vN, NN, IN)
          }) : null
        }
      };
      return (0, gN.jsxs)("div", {
        ref: MN,
        className: "HudLayoutSettings",
        children: [(0, gN.jsxs)("div", {
          ref: PN,
          className: "HudLayoutBody",
          children: [(0, gN.jsx)("div", {
            className: "HudLayoutOrientation",
            children: NN("landscape" === VN ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
          }), (0, gN.jsx)(Je, {
            preview: {
              layout: nN,
              orientation: VN,
              selected: KN,
              onSelect: BN,
              onMove: en,
              canMove: Vn,
              actionButtons: vN,
              joystickFixed: pN,
              presence: oN,
              keyNames: IN,
              maxHeight: DN,
              apiRef: yN,
              onMeasured: JN,
              onReady: aN,
              lockable: On
            },
            quick: {
              layout: uN,
              actionButtons: vN,
              keyNames: IN,
              scaleCaps: XN,
              overlaps: jN,
              onScale: Kn.onScale,
              onHidden: Kn.onHidden,
              onReset: Kn.onReset,
              locked: qN,
              lockable: On,
              onLocked: tn
            },
            onFullScreen: () => {
              mN(!0)
            },
            resting: EN,
            onSidePanel: UN
          }), EN && (0, gN.jsx)(je, {
            layout: nN,
            orientation: VN,
            selected: KN,
            onSelect: BN,
            onMove: en,
            canMove: Vn,
            actionButtons: vN,
            joystickFixed: pN,
            presence: oN,
            keyNames: IN,
            onScale: Kn.onScale,
            onHidden: Kn.onHidden,
            onReset: Kn.onReset,
            locked: qN,
            lockable: On,
            onLocked: tn,
            apiRef: yN,
            onClose: WN
          }), (0, gN.jsx)(oe, {
            safe: uN.hudSafe,
            onCommit: NN => {
              AN((nN => (0, ZN.pb)(nN, VN, NN)))
            },
            onPreview: NN => {
              var nN;
              null === (nN = yN.current) || void 0 === nN || nN.setSafe(NN)
            }
          }), (0, gN.jsx)(LN.e, {
            label: NN("hudLayout:snapCentre"),
            checked: nN.hudSnapCentre,
            onClick: NN => {
              (0, ZN.$)(NN)
            },
            circleInfoText: NN("hudLayout:snapCentreInfo")
          }), (0, gN.jsx)(ge, {
            ...Kn
          }), (0, gN.jsx)(LN.h, {
            label: NN("hudLayout:shape"),
            options: ZN.L.map((nN => ({
              value: nN,
              label: NN(`hudLayout:shape_${nN}`)
            }))),
            value: nN.hudShape,
            onChange: NN => {
              AN((nN => ({
                ...nN,
                hudShape: NN
              }))), (0, iN.reportAnalyticsClick)({
                id: "hud_layout.shape",
                value: NN
              })
            }
          }), (0, gN.jsx)(LN.i, {
            name: NN("hudLayout:opacity"),
            min: ZN.d,
            max: 1,
            step: .05,
            initValue: nN.hudKeyOpacity,
            format: NN => `${Math.round(100*NN)}%`,
            circleInfoText: NN("hudLayout:opacityInfo"),
            onChange: NN => {
              var nN;
              null === (nN = yN.current) || void 0 === nN || nN.setKeyStyle({
                hudKeyOpacity: NN
              })
            },
            onChangeComplete: NN => {
              (0, ZN.Z)(NN), (0, iN.reportAnalyticsClick)({
                id: "hud_layout.edit",
                value: "opacity"
              })
            }
          }), (0, gN.jsx)(Re, {
            colour: nN.hudKeyColour,
            previewApi: yN
          })]
        }), (0, gN.jsx)(FN.T, {
          className: "HudLayoutResetAll",
          analyticsClick: {
            id: "hud_layout.reset_all"
          },
          onClick: () => {
            !async function() {
              const NN = sN.NotificationProvider.showPromptPopup({
                title: "hudLayout:resetAllTitle",
                subtitle: "hudLayout:resetAllSubtitle",
                confirmText: "hudLayout:resetAllConfirm",
                cancelText: "general:cancel",
                destructive: !0
              });
              !0 === await NN.getResult() && (0, ZN.S)()
            }()
          },
          children: NN("hudLayout:resetAll")
        })]
      })
    }
    const Me = 350;
    const De = [function() {
      const {
        t: NN
      } = (0, tN.D)(), [nN, eN] = (0, ON.useState)(!1), VN = (0, ON.useRef)(null);
      return (0, ON.useEffect)((() => {
        var NN;
        nN && (null === (NN = VN.current) || void 0 === NN || NN.scrollIntoView({
          block: "start",
          behavior: "smooth"
        }))
      }), [nN]), (0, gN.jsxs)("div", {
        className: "HudLayoutSection",
        children: [(0, gN.jsx)(cN.b, {
          ref: VN,
          icon: "arrows-up-down-left-right",
          title: NN("hudLayout:title"),
          sub: NN("hudLayout:entrySub"),
          expanded: nN,
          onClick: () => {
            eN(!nN)
          }
        }), nN && (0, gN.jsx)(Ce, {})]
      })
    }, function() {
      const {
        t: NN
      } = (0, tN.D)(), {
        gameState: nN
      } = (0, fN.s)(["gameState"]), eN = (0, wN.i)((0, BN.k)("runningSpeed"), (0, BN.k)("walkingSpeed")), ON = !(0, ZN.v)((0, bN.g)().hudElements, "sprint");
      return "inGame" !== nN || eN ? (0, gN.jsx)(LN.e, {
        label: NN("touchSettings:sprintKey"),
        checked: ON,
        onClick: NN => {
          (0, ZN.W)("sprint", !NN), (0, iN.reportAnalyticsClick)({
            id: "touch_settings.sprint_key",
            value: NN ? "show" : "hide"
          })
        },
        circleInfoText: NN("touchSettings:sprintKeyInfo")
      }) : null
    }, function() {
      const {
        t: NN
      } = (0, tN.D)(), {
        joystickMode: nN,
        touchSpeedCurve: eN,
        autorun: ON,
        jumpLock: VN,
        touchEdgeGuard: uN
      } = (0, fN.s)(["clientEscMenuOptions"]).clientEscMenuOptions;
      return (0, gN.jsxs)(gN.Fragment, {
        children: [(0, gN.jsx)(LN.h, {
          label: NN("settingsMenu:joystick"),
          options: YN.Fb.map((nN => ({
            value: nN,
            label: NN(JN[nN])
          }))),
          value: nN,
          onChange: NN => {
            fN.d.setClientEscMenuOptions({
              joystickMode: NN
            })
          },
          circleInfoText: NN("settingsMenu:joystickInfo")
        }), (0, gN.jsx)(LN.e, {
          label: NN("settingsMenu:preciseWalking"),
          checked: eN,
          onClick: NN => {
            fN.d.setClientEscMenuOptions({
              touchSpeedCurve: NN
            })
          },
          circleInfoText: NN("settingsMenu:preciseWalkingInfo")
        }), (0, gN.jsx)(LN.e, {
          label: NN("settingsMenu:autoRun"),
          checked: ON,
          onClick: NN => {
            fN.d.setClientEscMenuOptions({
              autorun: NN
            })
          },
          circleInfoText: NN("settingsMenu:autoRunInfo")
        }), (0, gN.jsx)(LN.e, {
          label: NN("settingsMenu:jumpLock"),
          checked: VN,
          onClick: NN => {
            fN.d.setClientEscMenuOptions({
              jumpLock: NN
            })
          },
          circleInfoText: NN("settingsMenu:jumpLockInfo")
        }), (0, gN.jsx)(LN.e, {
          label: NN("touchSettings:stopAtEdges"),
          checked: uN,
          onClick: NN => {
            fN.d.setClientEscMenuOptions({
              touchEdgeGuard: NN
            })
          },
          circleInfoText: NN("touchSettings:stopAtEdgesInfo")
        })]
      })
    }, function() {
      return (0, gN.jsx)(XN.b, {})
    }, function() {
      const {
        t: NN
      } = (0, tN.D)(), {
        clientEscMenuOptions: nN
      } = (0, fN.s)(["clientEscMenuOptions"]);
      return (0, GN.e)() ? (0, gN.jsx)(LN.e, {
        label: NN("settingsMenu:vibration"),
        checked: nN.vibration,
        onClick: NN => {
          fN.d.setClientEscMenuOptions({
            vibration: NN
          })
        },
        circleInfoText: NN("settingsMenu:vibrationInfo")
      }) : null
    }];

    function pe() {
      return (0, gN.jsx)(gN.Fragment, {
        children: De.map(((NN, nN) => (0, gN.jsx)(NN, {}, nN)))
      })
    }
    var ve = eN(11588),
      Ie = eN(11580),
      Se = eN(2092);

    function ke() {
      const {
        t: NN
      } = (0, tN.D)(), nN = (0, ve.q)(), eN = Ie.f.filter((NN => void 0 !== nN[NN])).length;
      return (0, gN.jsx)("div", {
        className: "ControlsContainer QuickChatPhrasesSection",
        children: (0, gN.jsxs)(xe, {
          title: NN("quickChat:settingsTitle"),
          defaultOpen: !1,
          children: [Ie.f.map(((NN, eN) => (0, gN.jsx)(Ue, {
            phraseKey: NN,
            number: eN + 1,
            custom: nN[NN]
          }, NN))), eN > 1 && (0, gN.jsx)(FN.T, {
            className: "QuickChatPhrasesResetAll",
            onClick: ve.g,
            children: NN("quickChat:resetAll")
          })]
        })
      })
    }

    function Ue(NN) {
      let {
        phraseKey: nN,
        number: eN,
        custom: VN
      } = NN;
      const {
        t: uN
      } = (0, tN.D)(), KN = uN(nN), HN = null !== VN && void 0 !== VN ? VN : KN, fN = (0, ON.useRef)(null);
      return (0, ON.useEffect)((() => {
        const NN = fN.current;
        return () => {
          var eN;
          NN && (null !== (eN = (0, ve.e)()[nN]) && void 0 !== eN ? eN : KN) === HN && (0, ve.n)(nN, NN.value, KN)
        }
      }), [nN, KN, HN]), (0, gN.jsxs)("div", {
        className: "ControlRow QuickChatPhraseRow",
        children: [(0, gN.jsx)(Se.d, {
          domRef: fN,
          className: "QuickChatPhraseInput",
          defaultValue: HN,
          maxLength: Nn.Qd,
          ariaLabel: uN("quickChat:phraseNumber", {
            number: eN
          }),
          onEnter: () => {
            var NN;
            null === (NN = fN.current) || void 0 === NN || NN.blur()
          },
          onBlur: () => {
            var NN;
            const eN = fN.current;
            eN && ((0, ve.n)(nN, eN.value, KN), eN.value = null !== (NN = (0, ve.e)()[nN]) && void 0 !== NN ? NN : KN)
          }
        }, HN), (0, gN.jsx)(FN.bb, {
          className: "QuickChatPhraseReset",
          disabled: void 0 === VN,
          ariaLabel: uN("quickChat:resetPhrase", {
            number: eN
          }),
          onClick: () => {
            (0, ve.j)(nN)
          },
          children: (0, gN.jsx)(yN.d, {
            name: "rotate-left"
          })
        })]
      })
    }
    var Qe = eN(6274);

    function le() {
      const {
        t: NN
      } = (0, tN.D)(), {
        isTouchScreen: nN,
        clientEscMenuOptions: eN,
        gameState: uN
      } = (0, fN.s)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), KN = (0, BN.k)("ezBridging"), HN = (0, BN.k)("ezTowering"), TN = "inGame" !== uN || !0 === KN, hN = (0, jN.g)(), XN = null !== hN && ("inGame" !== uN || !0 === HN), [, YN] = (0, ON.useReducer)((NN => NN + 1), 0), JN = (0, RN.f)(), [iN, wN] = (0, ON.useState)(Qe.f);
      return (0, gN.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [JN && (0, gN.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, gN.jsx)("div", {
            children: NN("controller:settingsControlsNote")
          }), (0, gN.jsx)(FN.bb, {
            onClick: () => {
              fN.d.set({
                openSettingsCategory: "controller"
              })
            },
            children: NN("controller:settingsOpenController")
          })]
        }), (0, rN.isTouchscreen)() && !(0, rN.isMobile)() ? (0, gN.jsx)(gN.Fragment, {
          children: (0, gN.jsx)(LN.e, {
            label: NN("settingsMenu:useTouchControls"),
            checked: iN,
            onClick: NN => {
              (0, Qe.e)(NN), wN(NN)
            }
          })
        }) : null, nN && (0, gN.jsx)(pe, {}), (nN || JN) && (0, gN.jsx)(ke, {}), TN && (0, gN.jsx)(LN.e, {
          label: NN("settingsMenu:ezBridging"),
          checked: eN.ezBridging,
          onClick: NN => {
            fN.d.setClientEscMenuOptions({
              ezBridging: NN
            })
          },
          circleInfoText: NN("settingsMenu:ezBridgingInfo")
        }), XN && (0, gN.jsx)(LN.e, {
          label: NN("settingsMenu:ezTowering"),
          checked: eN.ezTowering,
          onClick: NN => {
            fN.d.setClientEscMenuOptions({
              ezTowering: NN
            })
          },
          circleInfoText: NN("jump" === hN ? "ezTowering:jumpInfo" : "settingsMenu:ezToweringInfo")
        }), (0, gN.jsx)(LN.e, {
          label: NN("settingsMenu:crouchToggle"),
          checked: eN.crouchIsToggle,
          onClick: NN => {
            fN.d.setClientEscMenuOptions({
              crouchIsToggle: NN
            })
          },
          circleInfoText: NN("settingsMenu:crouchToggleInfo")
        }), (0, gN.jsx)(LN.e, {
          label: NN("settingsMenu:hideUiToggle"),
          checked: eN.hideUiIsToggle,
          onClick: NN => {
            fN.d.setClientEscMenuOptions({
              hideUiIsToggle: NN
            })
          },
          circleInfoText: NN("settingsMenu:hideUiToggleInfo")
        }), "mouseOnly" !== (0, dN.b)() && (0, gN.jsx)(LN.i, {
          name: NN("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: eN.touchscreenSensitivity,
          onChange: NN => {
            fN.d.setClientEscMenuOptions({
              touchscreenSensitivity: NN
            })
          }
        }), !(0, rN.isMobile)() && (0, gN.jsx)(LN.i, {
          name: NN("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: eN.mouseSensitivity,
          onChange: NN => {
            fN.d.setClientEscMenuOptions({
              mouseSensitivity: NN
            })
          }
        }), !(0, rN.isMobile)() && (0, gN.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, gN.jsx)("div", {
            className: "SliderText",
            children: NN("settingsMenu:keyBindings")
          }), VN.e.map((nN => (0, gN.jsx)(xe, {
            title: NN(nN.name.translationKey, nN.name.params),
            defaultOpen: VN.i.has(nN.id),
            children: nN.actions.map((NN => (0, gN.jsx)(ae, {
              noaAction: NN,
              forceUpdate: YN,
              clashesWith: nN.clashesWith,
              showPadGlyph: JN
            }, NN)))
          }, nN.name.translationKey))), (0, gN.jsx)(FN.T, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, VN.C)(), YN()
            },
            children: NN("controls:resetBindings")
          })]
        })]
      })
    }

    function xe(NN) {
      let {
        title: nN,
        defaultOpen: eN,
        children: tN
      } = NN;
      const [VN, uN] = (0, ON.useState)(eN);
      return (0, gN.jsxs)("div", {
        className: HN()("ControlsSection", {
          Collapsed: !VN
        }),
        children: [(0, gN.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            uN(!VN)
          },
          children: [(0, gN.jsx)("div", {
            className: "ControlsSectionTitle",
            children: nN
          }), (0, gN.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), VN && (0, gN.jsx)("div", {
          className: "ControlsSectionRows",
          children: tN
        })]
      })
    }

    function ae(NN) {
      let {
        noaAction: nN,
        forceUpdate: eN,
        clashesWith: KN,
        showPadGlyph: fN
      } = NN;
      const {
        t: rN
      } = (0, tN.D)(), dN = (0, hN.d)(nN), [LN, BN] = (0, ON.useState)(!1), [jN, RN] = (0, ON.useState)("controls:clickToEnterNewBinding"), [XN, YN] = (0, ON.useState)(null), [JN, iN] = (0, ON.useState)(null), wN = (0, ON.useRef)(null);
      (0, ON.useEffect)((() => {
        LN && wN.current && wN.current.focus()
      }), [LN]);
      const ZN = VN.s[nN].filter((NN => uN.i[NN]));
      let bN = null;
      const GN = [],
        sN = KN.flatMap((NN => {
          var nN, eN;
          return null !== (nN = null === (eN = VN.e.find((nN => nN.id === NN))) || void 0 === eN ? void 0 : eN.actions) && void 0 !== nN ? nN : []
        }));
      for (const tN of sN) {
        if (tN === nN) continue;
        const NN = VN.s[tN];
        for (const nN of NN) ZN.includes(nN) && GN.push(rN(VN.w[tN].translationKey, VN.w[tN].params))
      }
      GN.length > 0 && (bN = rN("controls:sharedBindingsWarning") + " ", bN += GN.join(", "));
      const cN = () => {
          BN(!1), YN(null), RN("controls:clickToEnterNewBinding"), iN(null)
        },
        oN = () => "BindingInput_" + nN;
      return (0, gN.jsxs)("div", {
        className: HN()("ControlRow", {
          WarningBorder: null !== bN
        }),
        children: [(0, gN.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, gN.jsxs)("div", {
            className: "ControlName",
            children: [rN(VN.w[nN].translationKey, VN.w[nN].params), fN && dN && (0, gN.jsx)(TN.d, {
              glyph: dN,
              className: "ControlPadGlyph"
            })]
          }), (0, gN.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, gN.jsxs)("div", {
              className: "ControlBindingsList",
              children: [ZN.map((NN => (0, gN.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, gN.jsx)("div", {
                  children: (0, VN.l)(NN)
                }), (0, gN.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const tN = (0, VN.y)(nN, NN);
                    tN.isError() ? iN(tN.asError().message) : iN(null), eN()
                  },
                  children: "\xd7"
                })]
              }, NN))), !LN && (0, gN.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                onClick: () => {
                  BN(!0), iN(null)
                },
                children: (0, gN.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), LN && (0, gN.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, gN.jsxs)("div", {
                className: "InputContainer",
                children: [(0, gN.jsx)("div", {
                  className: "InputOverlay",
                  children: XN ? (0, VN.l)(XN) : (0, gN.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: rN(jN)
                  })
                }), (0, gN.jsx)("input", {
                  ref: wN,
                  id: oN(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: NN => {
                    if ("Escape" === NN.code) return cN(), NN.preventDefault(), void NN.stopPropagation();
                    const nN = NN.code;
                    uN.c.includes(nN) ? (iN(null), YN(nN)) : (iN("controls:keyIsReserved"), YN(null)), NN.preventDefault(), NN.stopPropagation()
                  },
                  onMouseDown: NN => {
                    const nN = "Mouse" + (NN.button + 1);
                    document.activeElement && document.activeElement.id === oN() ? uN.c.includes(nN) ? (iN(null), YN(nN)) : (iN("controls:keyIsReserved"), YN(null)) : RN("controls:enterNewBinding"), NN.stopPropagation()
                  },
                  onBlur: () => {
                    RN("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, gN.jsx)(FN.f, {
                onPointerDown: NN => {
                  NN.preventDefault()
                },
                onClick: () => {
                  (0, VN.b)(nN, XN), eN(), cN()
                },
                className: "ControlBindingAddButton",
                disabled: null === XN,
                children: rN("general:add")
              }), (0, gN.jsx)("div", {
                className: "ControlBindingAddCancel",
                onClick: () => {
                  cN()
                },
                children: "\xd7"
              })]
            }), JN && (0, gN.jsx)("div", {
              className: "ControlBindingError",
              children: rN(JN)
            })]
          })]
        }), bN && (0, gN.jsx)("div", {
          className: "ControlRowWarning",
          children: bN
        })]
      })
    }
  },
  11711: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => uN
    });
    var tN = eN(77),
      ON = eN(1709),
      VN = eN(1521);
    const uN = (0, tN.forwardRef)((function(NN, nN) {
      let {
        icon: eN,
        title: tN,
        sub: uN,
        expanded: KN,
        onClick: HN
      } = NN;
      return (0, VN.jsxs)("button", {
        ref: nN,
        type: "button",
        className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
        "aria-expanded": KN,
        onClick: HN,
        children: [(0, VN.jsx)(ON.d, {
          name: eN,
          className: "FeaturedSettingsEntryIcon"
        }), (0, VN.jsxs)("span", {
          className: "FeaturedSettingsEntryText",
          children: [(0, VN.jsx)("span", {
            className: "FeaturedSettingsEntryTitle",
            children: tN
          }), (0, VN.jsx)("span", {
            className: "FeaturedSettingsEntrySub",
            children: uN
          })]
        }), (0, VN.jsx)("span", {
          className: "FeaturedSettingsEntryChevron",
          children: "\u25be"
        })]
      })
    }))
  },
  11774: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => uN
    });
    var tN = eN(1354),
      ON = eN.n(tN),
      VN = eN(1521);

    function uN(NN) {
      let {
        label: nN,
        value: eN,
        swatches: tN,
        customLabel: uN,
        onChange: KN
      } = NN;
      const HN = !tN.some((NN => NN.colour === eN));
      return (0, VN.jsxs)("div", {
        className: "SettingBox SettingsColourRow",
        children: [(0, VN.jsx)("div", {
          className: "SliderText",
          children: nN
        }), (0, VN.jsxs)("div", {
          className: "SettingsSwatches",
          role: "radiogroup",
          "aria-label": nN,
          children: [tN.map((NN => (0, VN.jsx)("button", {
            type: "button",
            role: "radio",
            "aria-checked": NN.colour === eN,
            "aria-label": NN.label,
            "data-pad-focusable": !0,
            className: ON()("SettingsSwatch", {
              Selected: NN.colour === eN
            }),
            style: {
              background: NN.colour
            },
            onClick: () => {
              KN(NN.colour)
            }
          }, NN.colour))), (0, VN.jsx)("label", {
            className: ON()("SettingsSwatch SettingsSwatchCustom", {
              Selected: HN
            }),
            style: HN ? {
              background: eN
            } : void 0,
            title: uN,
            "data-pad-focusable": !0,
            children: (0, VN.jsx)("input", {
              type: "color",
              "aria-label": uN,
              value: eN,
              onChange: NN => {
                KN(NN.target.value)
              }
            })
          })]
        })]
      })
    }
  },
  11467: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => hN,
      i: () => TN,
      j: () => fN,
      k: () => RN,
      m: () => XN,
      o: () => dN
    });
    var tN = eN(2082),
      ON = eN(2161);
    const VN = NN => NN >= 56320 && NN <= 57343,
      uN = NN => NN >= 55296 && NN <= 56319,
      KN = (NN, nN) => nN >= 2 && VN(NN.charCodeAt(nN - 1)) && uN(NN.charCodeAt(nN - 2)) ? nN - 2 : Math.max(0, nN - 1),
      HN = (NN, nN) => {
        let eN;
        var tN, ON;
        return eN = NN.start !== NN.end ? nN < 0 ? NN.start : NN.end : nN < 0 ? KN(NN.value, NN.start) : (tN = NN.value, (ON = NN.start) + 1 < tN.length && uN(tN.charCodeAt(ON)) && VN(tN.charCodeAt(ON + 1)) ? ON + 2 : Math.min(tN.length, ON + 1)), {
          value: NN.value,
          start: eN,
          end: eN
        }
      },
      FN = ["text", "search", "url", "email", "tel", "password", "number"],
      fN = NN => !(!(0, ON.d)(NN) || NN.isContentEditable || NN.hasAttribute("data-pad-no-osk")) && (NN instanceof HTMLTextAreaElement || NN instanceof HTMLInputElement && FN.includes(NN.type)),
      rN = NN => null !== NN.selectionStart,
      dN = NN => {
        var nN, eN;
        const {
          value: tN
        } = NN;
        return {
          value: tN,
          start: null !== (nN = NN.selectionStart) && void 0 !== nN ? nN : tN.length,
          end: null !== (eN = NN.selectionEnd) && void 0 !== eN ? eN : tN.length
        }
      },
      LN = (NN, nN, eN) => {
        if (NN.readOnly) return;
        const ON = NN instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(ON, "value").set.call(NN, nN.value), rN(NN) && NN.setSelectionRange(nN.start, nN.end), (0, tN.d)(NN, new InputEvent("input", {
          bubbles: !0,
          inputType: eN
        }))
      };
    let BN = !1;
    const jN = (NN, nN) => !!document.execCommand(NN, !1, nN) || (BN || (BN = !0, console.warn(`execCommand("${NN}") failed; the on-screen keyboard is setting the value directly`)), !1),
      TN = (NN, nN) => {
        jN("insertText", nN) || LN(NN, function(NN, nN) {
          let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
          const tN = NN.value.slice(0, NN.start),
            ON = NN.value.slice(NN.end);
          let VN = eN < 0 ? nN.length : Math.max(0, eN - tN.length - ON.length);
          VN > 0 && VN < nN.length && uN(nN.charCodeAt(VN - 1)) && VN--;
          const KN = nN.slice(0, VN),
            HN = tN.length + KN.length;
          return {
            value: tN + KN + ON,
            start: HN,
            end: HN
          }
        }(dN(NN), nN, NN.maxLength), "insertText")
      },
      hN = NN => {
        jN("delete") || LN(NN, (NN => {
          const nN = NN.start === NN.end ? KN(NN.value, NN.start) : NN.start;
          return {
            value: NN.value.slice(0, nN) + NN.value.slice(NN.end),
            start: nN,
            end: nN
          }
        })(dN(NN)), "deleteContentBackward")
      },
      RN = (NN, nN) => {
        if (!rN(NN)) return;
        const eN = HN(dN(NN), nN);
        NN.setSelectionRange(eN.start, eN.end)
      },
      XN = NN => {
        rN(NN) && 0 === NN.selectionStart && 0 === NN.selectionEnd && NN.setSelectionRange(NN.value.length, NN.value.length)
      }
  },
  11664: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => HN
    });
    var tN = eN(21),
      ON = eN(2761),
      VN = eN(1666),
      uN = eN(1729),
      KN = eN(6167);
    const HN = async () => {
      if ((0, uN.g)()) {
        if (!0 !== await VN.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            destructive: !0
          }).getResult() || "inGame" !== tN.d.get("gameState")) return
      }
      const NN = await (0, KN.e)();
      "stay" !== NN && "inGame" === tN.d.get("gameState") && ("save" === NN && (0, KN.l)(), (0, ON.g)())
    }
  },
  11670: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => HN,
      g: () => VN,
      j: () => uN,
      k: () => ON,
      o: () => KN
    });
    var tN = eN(2473);
    const ON = "controllerPadShopOpen",
      VN = NN => tN.n.includes(NN),
      uN = NN => Object.values(NN).some((NN => !1 !== NN.canBuy && !NN.isRewardedAd)),
      KN = (NN, nN, eN) => {
        var tN, ON, uN, KN;
        const HN = NN.filter((NN => !VN(NN))),
          FN = null !== nN && NN.includes(nN) ? nN : null;
        return null !== FN && !VN(FN) && eN(FN) ? FN : null !== (tN = null !== (ON = null !== (uN = null !== (KN = HN.find(eN)) && void 0 !== KN ? KN : HN[0]) && void 0 !== uN ? uN : FN) && void 0 !== ON ? ON : NN[0]) && void 0 !== tN ? tN : null
      },
      HN = NN => NN.userInput || NN.isRewardedAd || "boolean" === typeof NN.isSelected ? null : JSON.stringify([NN.image, NN.cost, NN.currency, NN.amount, NN.customTitle, NN.buyButtonText, NN.description, NN.canBuy])
  },
  11689: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => FN,
      f: () => fN
    });
    var tN = eN(77),
      ON = eN(1791),
      VN = eN(2419),
      uN = eN(1745),
      KN = eN(1778),
      HN = eN(1521);
    const FN = () => {
        const NN = (0, uN.r)();
        if ((0, tN.useEffect)((() => {
            (0, uN.l)()
          }), []), !NN) return null;
        const {
          ControllerCategory: nN
        } = NN;
        return (0, HN.jsx)(KN.b, {
          children: (0, HN.jsx)(nN, {})
        })
      },
      fN = () => {
        var NN;
        const nN = (0, uN.r)(),
          [, eN] = (0, tN.useReducer)((NN => NN + 1), 0);
        return (0, ON.e)(VN.d, eN), null !== (NN = null === nN || void 0 === nN ? void 0 : nN.hasActivePad()) && void 0 !== NN && NN
      }
  },
  11449: (NN, nN, eN) => {
    eN.d(nN, {
      A: () => JN,
      B: () => iN,
      E: () => TN,
      F: () => HN,
      G: () => fN,
      c: () => hN,
      e: () => ZN,
      f: () => gN,
      i: () => YN,
      l: () => BN,
      n: () => jN,
      o: () => dN,
      q: () => LN,
      u: () => wN,
      w: () => FN,
      y: () => bN
    });
    var tN = eN(27),
      ON = eN(2082),
      VN = eN(11458),
      uN = eN(11467),
      KN = eN(2929);
    const HN = NN => (0, uN.j)(NN),
      FN = NN => {
        const nN = NN.getBoundingClientRect();
        return {
          x: nN.left + nN.width / 2,
          y: nN.top + nN.height / 2
        }
      },
      fN = (NN, nN, eN) => ({
        bubbles: !0,
        cancelable: !0,
        composed: !0,
        view: window,
        clientX: NN.x,
        clientY: NN.y,
        screenX: NN.x,
        screenY: NN.y,
        button: nN,
        buttons: eN,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: !0
      }),
      rN = (NN, nN) => {
        (0, ON.d)(NN, nN)
      },
      dN = function(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const tN = 0 === eN ? 1 : 2;
        rN(NN, new PointerEvent("pointerdown", fN(nN, eN, tN))), rN(NN, new MouseEvent("mousedown", fN(nN, eN, tN)))
      },
      LN = function(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        rN(NN, new PointerEvent("pointerup", fN(nN, eN, 0))), rN(NN, new MouseEvent("mouseup", fN(nN, eN, 0)))
      },
      BN = function(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        dN(NN, nN, eN), LN(NN, nN, eN), rN(NN, 0 === eN ? new MouseEvent("click", fN(nN, 0, 0)) : new MouseEvent("contextmenu", fN(nN, 2, 0)))
      },
      jN = function(NN, nN, eN) {
        let {
          leaveBelow: tN = null,
          enterBelow: ON = null
        } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        if (NN !== nN) {
          if (null !== NN && void 0 !== NN && NN.isConnected) {
            const ON = {
              ...fN(eN, 0, 0),
              relatedTarget: nN
            };
            rN(NN, new PointerEvent("pointerout", ON)), rN(NN, new MouseEvent("mouseout", ON));
            const VN = NN => !!nN && NN.contains(nN) || !!tN && NN.contains(tN);
            for (let nN = NN; nN && !VN(nN); nN = nN.parentElement) rN(nN, new PointerEvent("pointerleave", {
              ...ON,
              bubbles: !1
            })), rN(nN, new MouseEvent("mouseleave", {
              ...ON,
              bubbles: !1
            }))
          }
          if (nN) {
            const tN = {
              ...fN(eN, 0, 0),
              relatedTarget: NN
            };
            rN(nN, new PointerEvent("pointerover", tN)), rN(nN, new MouseEvent("mouseover", tN));
            const VN = [],
              uN = nN => !(null === NN || void 0 === NN || !NN.isConnected) && nN.contains(NN) || !!ON && nN.contains(ON);
            for (let NN = nN; NN && !uN(NN); NN = NN.parentElement) VN.push(NN);
            for (const NN of VN.reverse()) rN(NN, new PointerEvent("pointerenter", {
              ...tN,
              bubbles: !1
            })), rN(NN, new MouseEvent("mouseenter", {
              ...tN,
              bubbles: !1
            }));
            rN(nN, new PointerEvent("pointermove", fN(eN, 0, 0))), rN(nN, new MouseEvent("mousemove", fN(eN, 0, 0)))
          }
        } else nN && (rN(nN, new PointerEvent("pointermove", fN(eN, 0, 0))), rN(nN, new MouseEvent("mousemove", fN(eN, 0, 0))))
      },
      TN = NN => {
        tN.k.dr(VN.f, NN)
      },
      hN = NN => {
        if (HN(NN)) return void TN(NN);
        const nN = NN.hasAttribute("data-pad-focusable") ? NN.querySelector("a[href]") : null,
          eN = null !== nN && void 0 !== nN ? nN : NN;
        BN(eN, FN(eN))
      },
      RN = ".Dropdown-root.is-open",
      XN = NN => {
        const nN = NN.querySelector(".Dropdown-control");
        return hN(nN), nN
      },
      YN = NN => {
        var nN;
        const eN = null !== (nN = NN.closest(RN)) && void 0 !== nN ? nN : NN.querySelector(RN);
        return eN ? XN(eN) : null
      },
      gN = NN => {
        for (const nN of document.querySelectorAll(RN)) nN.contains(NN) || XN(nN)
      },
      JN = NN => null !== NN.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
      iN = NN => {
        const nN = NN ? document.elementFromPoint(NN.x, NN.y) : null;
        return !(null === nN || void 0 === nN || !nN.closest("[data-pad-repeat]"))
      },
      wN = NN => {
        var nN;
        return null !== (nN = [...NN.querySelectorAll("[data-pad-back]")].find(KN.q)) && void 0 !== nN ? nN : null
      },
      ZN = NN => {
        const nN = wN(NN);
        return !!nN && (hN(nN), !0)
      },
      bN = NN => {
        var nN, eN, tN, ON;
        return null !== (nN = null !== (eN = null !== (tN = NN.getAttribute("data-pad-key")) && void 0 !== tN ? tN : NN.getAttribute("href")) && void 0 !== eN ? eN : null === (ON = NN.querySelector("a[href]")) || void 0 === ON ? void 0 : ON.getAttribute("href")) && void 0 !== nN ? nN : null
      }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);