export const id = 175;
export const ids = [175];
export const modules = {
  10256: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => KC
    });
    var oC = lC(22),
      aC = lC(1312),
      PC = lC(6157),
      AC = lC(1431);

    function KC(CC) {
      let {
        note: DC
      } = CC;
      const {
        t: lC
      } = (0, aC.E)(), {
        clientEscMenuOptions: KC
      } = (0, oC.n)(["clientEscMenuOptions"]);
      return (0, AC.jsx)(PC.c, {
        label: lC("touchSettings:actionButtons"),
        checked: KC.touchActionButtons,
        onClick: CC => {
          oC.e.setClientEscMenuOptions({
            touchActionButtons: CC
          })
        },
        circleInfoText: lC("touchSettings:actionButtonsInfo"),
        note: DC
      })
    }
  },
  10250: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => Ol,
      e: () => Jl
    });
    var oC = lC(1312),
      aC = lC(81),
      PC = lC(2282),
      AC = lC(2296),
      KC = lC(1214),
      LC = lC.n(KC),
      vC = lC(1700),
      bC = lC(22),
      cC = lC(125),
      hC = lC(141),
      kC = lC(6157),
      QC = lC(3564),
      rC = lC(305),
      yC = lC(2305),
      iC = lC(2310),
      XC = lC(10253),
      RC = lC(10256),
      EC = lC(368),
      xC = lC(1431);
    const nC = {
      floating: "settingsMenu:joystickFloating",
      fixed_shown: "settingsMenu:joystickFixed",
      fixed_hidden: "settingsMenu:joystickHidden"
    };
    var wC = lC(1727),
      uC = lC(10262),
      jC = lC(3613),
      SC = lC(3686);
    var BC = lC(10265);
    var sC = lC(1607),
      ZC = lC(10270),
      UC = lC(1654),
      TC = lC(1581),
      dC = lC(10274);

    function MC(CC) {
      let {
        className: DC,
        keepPlace: lC
      } = CC;
      return lC ? (0, xC.jsx)("div", {
        className: LC()(DC, "Placeholder")
      }) : null
    }

    function IC(CC) {
      let {
        id: DC,
        elements: lC,
        actionButtons: aC,
        keyNames: PC,
        className: AC,
        keepPlace: KC,
        onHidden: LC
      } = CC;
      const {
        t: bC
      } = (0, oC.E)();
      if (!dC.j[DC].hide) return (0, xC.jsx)(MC, {
        className: AC,
        keepPlace: KC
      });
      const cC = (0, jC.x)(lC, DC);
      return (0, xC.jsx)(vC.P, {
        className: AC,
        ariaLabel: bC(cC ? "hudLayout:showElement" : "hudLayout:hideElement", {
          name: (0, dC.x)(DC, aC, bC, PC)
        }),
        pressed: !cC,
        onClick: () => {
          LC(DC, !cC)
        },
        children: (0, xC.jsx)(TC.b, {
          name: cC ? "eye-slash" : "eye"
        })
      })
    }

    function eC(CC) {
      let {
        id: DC,
        elements: lC,
        actionButtons: aC,
        keyNames: PC,
        className: AC,
        keepPlace: KC,
        onlyWhenMoved: LC,
        locked: bC,
        onReset: cC
      } = CC;
      const {
        t: hC
      } = (0, oC.E)(), kC = dC.j[DC], QC = (0, jC.P)(lC[DC]);
      return !kC.move && !kC.scale || LC && QC ? (0, xC.jsx)(MC, {
        className: AC,
        keepPlace: KC
      }) : (0, xC.jsx)(vC.P, {
        className: AC,
        disabled: QC || bC,
        ariaLabel: hC("hudLayout:resetElement", {
          name: (0, dC.x)(DC, aC, hC, PC)
        }),
        analyticsClick: {
          id: "hud_layout.reset_element",
          value: DC
        },
        onClick: CC => {
          LC && JC(CC.currentTarget), cC(DC)
        },
        children: (0, xC.jsx)(TC.b, {
          name: "rotate-left"
        })
      })
    }

    function qC(CC) {
      let {
        id: DC,
        actionButtons: lC,
        keyNames: aC,
        className: PC,
        keepPlace: AC,
        locked: KC,
        lockable: LC,
        onLocked: bC
      } = CC;
      const {
        t: cC
      } = (0, oC.E)();
      return LC || KC ? (0, xC.jsx)(vC.P, {
        className: PC,
        ariaLabel: cC(KC ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
          name: (0, dC.x)(DC, lC, cC, aC)
        }),
        pressed: KC,
        active: KC,
        analyticsClick: {
          id: "hud_layout.edit",
          value: `${KC?"unlock":"lock"}:${DC}`
        },
        onClick: () => {
          bC(DC, !KC)
        },
        children: (0, xC.jsx)(TC.b, {
          name: KC ? "lock" : "lock-open"
        })
      }) : (0, xC.jsx)(MC, {
        className: PC,
        keepPlace: AC
      })
    }

    function tC(CC) {
      let {
        className: DC,
        open: lC,
        name: aC,
        onToggle: PC
      } = CC;
      const {
        t: AC
      } = (0, oC.E)();
      return (0, xC.jsx)(vC.P, {
        className: DC,
        ariaLabel: AC(lC ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
          name: aC
        }),
        pressed: lC,
        analyticsClick: {
          id: "hud_layout.children",
          value: lC ? "close" : "open"
        },
        onClick: () => {
          PC(!lC)
        },
        children: (0, xC.jsx)(TC.b, {
          name: lC ? "angle-up" : "angle-down"
        })
      })
    }

    function FC(CC, DC) {
      var lC;
      CC.contains(document.activeElement) && DC.focus({
        preventScroll: !0
      }), null === (lC = (0, UC.d)()) || void 0 === lC || lC.handOverPadFocus(CC, DC)
    }

    function JC(CC) {
      const DC = CC.closest("[data-hud-row]"),
        lC = null === DC || void 0 === DC ? void 0 : DC.querySelector(".HudElementRowName");
      return !(!DC || !lC) && (FC(DC, lC), !0)
    }
    const OC = "button:not(:disabled), [role=button]:not([aria-disabled='true'])";

    function VC(CC, DC) {
      return "joystick" === CC && !DC
    }

    function HC() {
      const {
        t: CC
      } = (0, oC.E)();
      return (0, xC.jsx)(vC.P, {
        className: "HudFixJoystickButton",
        analyticsClick: {
          id: "hud_layout.fix_joystick"
        },
        onClick: CC => {
          const DC = CC.currentTarget;
          if (!JC(DC)) {
            const CC = function(CC) {
              var DC, lC;
              const oC = [CC.previousElementSibling, CC.nextElementSibling].find((CC => CC instanceof HTMLElement && CC.matches(OC)));
              return null !== (DC = null !== oC && void 0 !== oC ? oC : null === (lC = CC.closest(".HudLayoutSidePanel, .HudFullScreenToolbar")) || void 0 === lC ? void 0 : lC.querySelector(`:is(${OC}):not(.HudFixJoystickButton)`)) && void 0 !== DC ? DC : null
            }(DC);
            CC && FC(DC, CC)
          }
          bC.e.setClientEscMenuOptions({
            joystickMode: "fixed_shown"
          })
        },
        children: CC("hudLayout:fixJoystick")
      })
    }
    var WC = lC(100),
      mC = lC(1413),
      fC = lC(4542),
      GC = lC(4038),
      gC = lC(10281),
      zC = lC(10290),
      YC = lC(3671),
      NC = lC(3691),
      pC = lC(4595),
      CD = lC(382),
      DD = lC(10294);
    const lD = CC => ({
      [dC.f]: CC
    });

    function oD(CC) {
      let {
        id: DC,
        slot: lC,
        icon: oC,
        label: PC,
        hidden: AC,
        className: KC,
        face: vC
      } = CC;
      const bC = (0, aC.useRef)(null);
      return (0, aC.useLayoutEffect)((() => {
        vC && bC.current && (0, DD.l)(bC.current, vC)
      }), [vC]), (0, xC.jsxs)("div", {
        className: LC()("TouchKeyHit", `TouchSlot${lC}`, KC, {
          HudPreviewGhost: AC.has(DC)
        }),
        ...lD(DC),
        children: [vC && (0, xC.jsx)("div", {
          ref: bC,
          className: LC()("TouchKey", {
            Labelled: vC.classList.contains("Labelled")
          })
        }), !vC && (0, xC.jsxs)("div", {
          className: LC()("TouchKey", {
            Labelled: void 0 !== PC
          }),
          children: [oC && (0, xC.jsx)(TC.b, {
            name: oC
          }), void 0 !== PC && (0, xC.jsx)("span", {
            className: "TouchKeyLabel",
            children: PC
          })]
        })]
      })
    }

    function aD(CC) {
      let {
        item: DC,
        selected: lC
      } = CC;
      const oC = (0, aC.useRef)(null);
      return (0, aC.useLayoutEffect)((() => {
        oC.current && (0, DD.l)(oC.current, DC)
      }), [DC]), (0, xC.jsx)("div", {
        ref: oC,
        className: LC()("InvenItem", {
          Selected: lC
        })
      })
    }
    const PD = {
        emotes: "face-smile",
        perspective: "video",
        scoreboard: "list",
        tasks: "bars",
        cosmetics: "shirt",
        invite: "user-plus",
        settings: "gear"
      },
      AD = CC => void 0 === CC ? {} : {
        style: {
          "--parked": CC
        }
      };

    function KD(CC) {
      let {
        id: DC,
        hidden: lC,
        parked: oC,
        unslotted: aC = !1
      } = CC;
      return (0, xC.jsx)("div", {
        className: LC()("TopRightIcon", NC.l[DC], {
          HudPreviewGhost: lC.has(DC),
          [YC.e]: void 0 !== oC,
          [YC.h]: aC
        }),
        ...AD(oC),
        children: (0, xC.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          ...lD(DC),
          children: (0, xC.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, xC.jsx)(TC.b, {
              name: PD[DC]
            })
          })
        })
      })
    }

    function LD(CC) {
      let {
        portraitPhone: DC,
        icons: lC,
        pinnedIcons: oC,
        hidden: PC,
        moved: AC,
        trayState: KC
      } = CC;
      const vC = DC ? (0, YC.J)(lC) : [],
        bC = lC.filter((CC => "settings" === CC)),
        cC = lC.filter((CC => "settings" !== CC && !vC.includes(CC))).reverse(),
        hC = vC.length > 0 && "gone" === KC,
        kC = [...bC, ...hC ? ["tray"] : [], ...cC].filter((CC => "tray" === CC || PC.has(CC) && !AC.has(CC))),
        QC = CC => {
          const DC = kC.indexOf(CC);
          return DC < 0 ? void 0 : DC
        },
        rC = (CC, DC) => (0, xC.jsx)(KD, {
          id: CC,
          hidden: PC,
          parked: DC ? QC(CC) : void 0,
          unslotted: DC && PC.has(CC) && AC.has(CC)
        }, CC);
      return (0, xC.jsxs)("div", {
        className: LC()("TopRightIcons TouchInGame", {
          Column: DC
        }),
        children: [bC.map((CC => rC(CC, !0))), vC.length > 0 && (0, xC.jsxs)("div", {
          className: LC()("TopRightIcon TopRightTrayToggle Open", {
            [YC.e]: hC
          }),
          ...AD(QC("tray")),
          children: [(0, xC.jsx)("div", {
            className: LC()("UiItemIcon SmallTextBold", {
              HudPreviewGhost: "filled" !== KC
            }),
            children: (0, xC.jsx)("div", {
              className: "ScaleOnHover",
              children: (0, xC.jsx)(TC.b, {
                name: "ellipsis"
              })
            })
          }), (0, xC.jsx)("div", {
            className: "TopRightTray",
            children: vC.map((CC => rC(CC, !1)))
          })]
        }), cC.map((CC => (0, xC.jsxs)(aC.Fragment, {
          children: ["perspective" === CC && null !== oC.rightOfCamera && (0, xC.jsx)(vD, {
            icon: oC.rightOfCamera
          }), rC(CC, !0)]
        }, CC))), null !== oC.leftEnd && (0, xC.jsx)(vD, {
          icon: oC.leftEnd
        })]
      })
    }

    function vD(CC) {
      let {
        icon: DC
      } = CC;
      return (0, xC.jsx)("div", {
        className: "TopRightIcon",
        children: (0, xC.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          children: (0, xC.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, xC.jsx)(TC.b, {
              name: DC
            })
          })
        })
      })
    }

    function bD(CC) {
      let {
        next: DC,
        hidden: lC
      } = CC;
      return (0, xC.jsx)("div", {
        className: LC()("HotBarArrow", DC ? "Next" : "Previous", {
          HudPreviewGhost: lC
        }),
        ...lD("arrows"),
        children: (0, xC.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          children: (0, xC.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, xC.jsx)(TC.b, {
              name: DC ? "caret-right" : "caret-left"
            })
          })
        })
      })
    }

    function cD() {
      return (0, xC.jsx)("div", {
        className: "SocialBarContainer",
        children: (0, xC.jsx)("div", {
          className: "SocialBarOuter",
          children: (0, xC.jsx)("div", {
            className: "SocialBar",
            children: (0, xC.jsx)("div", {
              className: "CondensedSocialBarInner",
              children: (0, xC.jsx)("div", {
                className: "CondensedSectionsContainer",
                children: (0, xC.jsxs)("div", {
                  className: "CondensedSections",
                  children: [(0, xC.jsxs)("div", {
                    className: "CondensedSection CondensedSectionFriendRequests",
                    children: [(0, xC.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, xC.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, xC.jsx)(TC.b, {
                        name: "user-clock"
                      })
                    })]
                  }), (0, xC.jsx)("div", {
                    className: "SocialBarDividerContainer",
                    children: (0, xC.jsx)("div", {
                      className: "SocialBarDivider"
                    })
                  }), (0, xC.jsxs)("div", {
                    className: "CondensedSection CondensedSectionOnlineFriends",
                    children: [(0, xC.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, xC.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, xC.jsx)(TC.b, {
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
    const hD = [{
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

    function kD(CC) {
      let {
        ghost: DC
      } = CC;
      const {
        t: lC
      } = (0, oC.E)();
      return (0, xC.jsx)("div", {
        className: LC()("EffectInfosWrapper", {
          HudPreviewGhost: DC
        }),
        ...lD("effects"),
        children: hD.map((CC => {
          let {
            icon: DC,
            labelKey: oC,
            level: aC,
            leftMs: PC
          } = CC;
          return (0, xC.jsxs)("div", {
            className: "EffectInfo",
            children: [(0, xC.jsx)("span", {
              className: "EffectInfoIcon HudPreviewEffectIcon",
              children: (0, xC.jsx)(TC.b, {
                name: DC
              })
            }), (0, xC.jsxs)("div", {
              className: LC()("EffectInfoRightSide", {
                Untimed: null === PC
              }),
              children: [(0, xC.jsxs)("div", {
                className: "EffectInfoNameWrapper",
                children: [(0, xC.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: lC(oC)
                }), aC > 1 && (0, xC.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: (0, CD.P)(aC)
                })]
              }), null !== PC && (0, xC.jsx)("div", {
                className: "EffectInfoDuration SmallTextLight",
                children: (0, CD.bb)(PC)
              })]
            })]
          }, oC)
        }))
      })
    }
    const QD = {
        J: "JumpKey",
        C: "CrouchKey"
      },
      rD = {
        P: {
          icon: "crosshairs",
          labelKey: "touchKeys:scope"
        },
        X: {
          icon: "feather-pointed",
          labelKey: "touchKeys:fly"
        }
      },
      yD = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      iD = {
        0: "swords",
        1: "hammer",
        2: "cube",
        3: "cubes",
        5: "cookie"
      };

    function XD(CC) {
      let {
        presence: DC,
        portraitPhone: lC,
        hidden: aC,
        actionButtons: PC,
        joystickFixed: AC,
        keysAbove: KC,
        auraBar: vC,
        trayState: bC,
        moved: hC
      } = CC;
      const {
        t: kC
      } = (0, oC.E)(), {
        faces: QC,
        items: rC
      } = DC, yC = CC => ({
        HudPreviewGhost: (0, dC.G)(CC).some((CC => aC.has(CC)))
      });
      return (0, xC.jsxs)("div", {
        className: "InGameUi HudPreviewInGameUi",
        children: [(0, xC.jsx)("div", {
          className: "InGameHeaderContainer Touchscreen",
          children: (0, xC.jsxs)("div", {
            className: "InGameHeader",
            children: [(0, xC.jsx)("div", {
              className: "InGameHeaderLogo",
              children: "bloxd.io"
            }), (0, xC.jsx)("div", {
              className: "InGameHeaderSpacer"
            }), (0, xC.jsx)("div", {
              className: "InGameHeaderGameName",
              children: kC("hudLayout:previewGameName")
            })]
          })
        }), (0, xC.jsx)("div", {
          className: "TopLeftElements",
          children: (0, xC.jsx)("div", {
            className: "InGameHeaderAndChat",
            children: (0, xC.jsxs)("div", {
              className: "Chat",
              children: [(0, xC.jsx)("div", {
                className: "ChatMessages HideScrollbar",
                children: [kC("hudLayout:previewChatLine"), kC("hudLayout:previewChatJoined", {
                  name: "Arthur"
                }), kC("hudLayout:previewChatJoined", {
                  name: "Alex"
                })].map((CC => (0, xC.jsx)("div", {
                  className: "MessageWrapper",
                  children: (0, xC.jsx)("div", {
                    className: "TextFromServer",
                    children: (0, xC.jsx)("div", {
                      className: "IndividualText",
                      children: CC
                    })
                  })
                }, CC)))
              }), (0, xC.jsxs)("div", {
                className: "ChatIcons",
                children: [(0, xC.jsx)("button", {
                  type: "button",
                  tabIndex: -1,
                  className: LC()("ChatIconWrapper SmallTextLight", yC("chat")),
                  ...lD("chat"),
                  children: (0, xC.jsx)(TC.b, {
                    name: "comment-dots",
                    className: "ChatIcon"
                  })
                }), (0, xC.jsx)("div", {
                  className: "QuickChat",
                  children: (0, xC.jsx)("button", {
                    type: "button",
                    tabIndex: -1,
                    className: LC()("QuickChatIconWrapper SmallTextLight", yC("quickChat")),
                    ...lD("quickChat"),
                    children: (0, xC.jsx)(TC.b, {
                      name: "comment-smile",
                      className: "QuickChatIcon"
                    })
                  })
                })]
              })]
            })
          })
        }), (0, xC.jsx)("div", {
          className: "RightElements RightElementsTouchscreen",
          children: (0, xC.jsxs)("div", {
            className: "TopRightElements",
            children: [(0, xC.jsx)("div", {
              className: "TopRightElementsLeft",
              children: (0, xC.jsx)("div", {
                className: "TopRightIconsContainer",
                ...lD("menu"),
                children: (0, xC.jsx)(LD, {
                  portraitPhone: lC,
                  icons: DC.rowIcons,
                  pinnedIcons: DC.pinnedIcons,
                  hidden: aC,
                  trayState: bC,
                  moved: hC
                })
              })
            }), cC.featureFlags.useSocialFeatures && (0, xC.jsx)("div", {
              className: "TopRightElementsRight",
              children: (0, xC.jsx)(cD, {})
            })]
          })
        }), (0, xC.jsx)("div", {
          className: "HudPreviewCrosshair"
        }), (0, xC.jsx)("div", {
          className: "TouchInteractHit HudPreviewInteract",
          children: (0, xC.jsxs)("div", {
            className: "TouchInteractKey",
            ...lD("interact"),
            children: [(0, xC.jsx)("div", {
              className: "TouchInteractIcon",
              children: (0, xC.jsx)(TC.b, {
                name: "hand-back-point-up"
              })
            }), (0, xC.jsx)("div", {
              children: kC("hudLayout:previewInteract")
            })]
          })
        }), (0, xC.jsx)("div", {
          className: "BottomCentre",
          children: (0, xC.jsxs)("div", {
            className: "BottomElements",
            children: [(0, xC.jsx)("div", {
              className: "BottomLeftElements Touch",
              children: (0, xC.jsx)(kD, {
                ghost: aC.has("effects")
              })
            }), (0, xC.jsxs)("div", {
              className: "BottomMiddleElements",
              children: [(0, xC.jsx)("div", {
                className: "BottomScreenStatBarList",
                ...lD("hotbar"),
                children: (0, xC.jsx)("div", {
                  className: "BottomScreenStatBarWrapper",
                  children: (0, xC.jsxs)("div", {
                    className: "BottomScreenStatBarBackground",
                    children: [(0, xC.jsx)("div", {
                      className: "BottomScreenStatBar HealthBar",
                      style: {
                        transform: "scaleX(0.8)",
                        transformOrigin: "left center"
                      }
                    }), (0, xC.jsxs)("div", {
                      className: "BottomScreenStatBarText SmallTextBold",
                      children: [(0, xC.jsx)(TC.b, {
                        name: "heart"
                      }), " 80/100"]
                    })]
                  })
                })
              }), vC && (0, xC.jsxs)("div", {
                className: "AuraBarWrapper",
                children: [(0, xC.jsxs)("div", {
                  className: "AuraBarLabel SmallTextBold",
                  children: [(0, xC.jsx)("img", {
                    className: "AuraBarLabelImage",
                    src: (0, pC.f)("glint"),
                    alt: ""
                  }), (0, xC.jsx)("div", {
                    className: "AuraBarLabelText",
                    children: "0"
                  })]
                }), (0, xC.jsx)("div", {
                  className: "AuraBar",
                  children: (0, xC.jsx)("div", {
                    className: "AuraBarBackground",
                    style: {
                      width: "40%"
                    }
                  })
                })]
              }), (0, xC.jsx)("div", {
                className: "HotBarRow",
                children: (0, xC.jsx)("div", {
                  className: LC()("HotBarContainer Touch", {
                    KeysAbove: KC
                  }),
                  children: (0, xC.jsxs)("div", {
                    className: "HotBar",
                    ...lD("hotbar"),
                    children: [(0, xC.jsxs)("div", {
                      className: LC()("TouchInventoryKeys", {
                        NoAuraBar: !vC
                      }),
                      children: [(0, xC.jsx)("div", {
                        className: LC()("TouchInventoryKey ShopKey", yC("shop"), {
                          Hidden: !DC.shop
                        }),
                        ...lD("shop"),
                        children: (0, xC.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, xC.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, xC.jsx)(TC.b, {
                              name: "cart-shopping"
                            })
                          })
                        })
                      }), (0, xC.jsx)("div", {
                        className: LC()("TouchInventoryKey BagKey", yC("bag"), {
                          Hidden: !DC.bag
                        }),
                        ...lD("bag"),
                        children: (0, xC.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, xC.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, xC.jsx)(TC.b, {
                              name: "backpack"
                            })
                          })
                        })
                      })]
                    }), (0, xC.jsx)(bD, {
                      next: !1,
                      hidden: aC.has("arrows")
                    }), (0, xC.jsxs)("div", {
                      className: "HotBarGameItemsContainer",
                      children: [null !== rC && rC.map(((CC, DC) => (0, xC.jsx)(aD, {
                        item: CC,
                        selected: CC.classList.contains("Selected")
                      }, DC))), null === rC && yD.map((CC => {
                        const DC = iD[CC];
                        return (0, xC.jsx)("div", {
                          className: LC()("InvenItem", {
                            Selected: 0 === CC
                          }),
                          children: DC && (0, xC.jsx)("div", {
                            className: "HudPreviewItem",
                            children: (0, xC.jsx)(TC.b, {
                              name: DC
                            })
                          })
                        }, CC)
                      }))]
                    }), (0, xC.jsx)(bD, {
                      next: !0,
                      hidden: aC.has("arrows")
                    })]
                  })
                })
              })]
            }), (0, xC.jsx)("div", {
              className: "BottomRightElements",
              children: (0, xC.jsxs)("div", {
                className: "TouchComponentsButtons",
                children: [null !== QC && DD.h.map((CC => {
                  const DC = QC[CC];
                  return DC && (0, xC.jsx)(oD, {
                    id: DD.g[CC],
                    slot: CC,
                    face: DC,
                    className: QD[CC],
                    hidden: aC
                  }, CC)
                })), (0, DD.r)(DC, PC).map((CC => (0, xC.jsx)(oD, {
                  id: DD.g[CC],
                  slot: CC,
                  icon: rD[CC].icon,
                  label: kC(rD[CC].labelKey),
                  className: "HudPreviewContextSlot",
                  hidden: aC
                }, CC))), null === QC && (0, xC.jsxs)(xC.Fragment, {
                  children: [(0, xC.jsx)(oD, {
                    id: "jump",
                    slot: "J",
                    icon: "arrow-up-from-line",
                    className: "JumpKey",
                    hidden: aC
                  }), (0, xC.jsx)(oD, {
                    id: "crouch",
                    slot: "C",
                    icon: "arrow-down-to-line",
                    className: "CrouchKey",
                    hidden: aC
                  }), PC && (0, xC.jsxs)(xC.Fragment, {
                    children: [(0, xC.jsx)(oD, {
                      id: "attack",
                      slot: "A",
                      icon: "swords",
                      hidden: aC
                    }), (0, xC.jsx)(oD, {
                      id: "use",
                      slot: "U",
                      icon: "hand-back-point-up",
                      hidden: aC
                    })]
                  }), (0, DD.k)(PC).map((CC => (0, xC.jsx)(oD, {
                    id: DD.g[CC],
                    slot: CC,
                    icon: rD[CC].icon,
                    label: kC(rD[CC].labelKey),
                    hidden: aC
                  }, CC))), (0, xC.jsx)(oD, {
                    id: "game",
                    slot: "G",
                    icon: "bolt",
                    hidden: aC
                  }), (0, xC.jsx)(oD, {
                    id: "zoom",
                    slot: "Z",
                    icon: "magnifying-glass-plus",
                    hidden: aC
                  }), (0, xC.jsx)(oD, {
                    id: "drop",
                    slot: "D",
                    icon: "hand-holding-box",
                    hidden: aC
                  })]
                })]
              })
            })]
          })
        }), (0, xC.jsxs)("div", {
          className: "TouchMovementWrapper",
          children: [(0, xC.jsx)("div", {
            className: "JoystickZone HudPreviewJoystickZone",
            children: (0, xC.jsxs)("div", {
              className: LC()("Joystick Resting HudPreviewJoystick", {
                Floating: !AC
              }),
              ...lD("joystick"),
              children: [(0, xC.jsx)("div", {
                className: "JoystickBase"
              }), (0, xC.jsx)("div", {
                className: "JoystickKnob"
              })]
            })
          }), DC.sprint && (0, xC.jsx)("div", {
            className: LC()("TouchSprintHit", yC("sprint"), {
              AtHome: !AC
            }),
            ...lD("sprint"),
            children: (0, xC.jsx)("div", {
              className: "TouchKey TouchSprintKey Lit",
              children: (0, xC.jsx)(TC.b, {
                name: "person-running"
              })
            })
          })]
        })]
      })
    }

    function RD() {
      const [CC, DC] = (0, aC.useState)({}), lC = (0, aC.useCallback)((CC => {
        DC((DC => [...new Set([...Object.keys(DC), ...Object.keys(CC)])].every((lC => DC[lC] === CC[lC])) ? DC : CC))
      }), []);
      return [CC, lC]
    }
    const ED = .05;

    function xD(CC) {
      var DC;
      let {
        selected: lC,
        layout: aC,
        actionButtons: PC,
        keyNames: AC,
        overlaps: KC,
        scaleCaps: bC,
        joystickFixed: cC,
        onScale: hC,
        onHidden: kC,
        onReset: QC,
        locked: rC,
        lockable: yC,
        onLocked: iC,
        extra: XC
      } = CC;
      const {
        t: RC
      } = (0, oC.E)(), EC = lC ? dC.j[lC] : null, nC = null !== lC && rC.has(lC), wC = lC ? (0, jC.G)(aC.hudElements, lC)[2] : 1, uC = null !== (DC = lC && bC[lC]) && void 0 !== DC ? DC : jC.k, SC = CC => {
        lC && hC(lC, Math.min(uC, Math.round(100 * (wC + .1 * CC)) / 100))
      };
      return (0, xC.jsxs)(xC.Fragment, {
        children: [(0, xC.jsxs)("div", {
          className: LC()("HudQuickName SmallTextBold", {
            Overlap: KC.length > 0
          }),
          children: [KC.length > 0 && (0, xC.jsx)(TC.b, {
            name: "triangle-exclamation"
          }), EC ? (0, dC.x)(EC.id, PC, RC, AC) : RC("hudLayout:fullScreenHint"), KC.length > 0 && (0, xC.jsx)("span", {
            className: "HudQuickOverlap",
            children: RC("hudLayout:overlapsShort", {
              names: (0, dC.u)(KC, PC, RC, AC)
            })
          })]
        }), (null === EC || void 0 === EC ? void 0 : EC.scale) && (0, xC.jsxs)("div", {
          className: "HudQuickSize",
          children: [(0, xC.jsx)(vC.P, {
            disabled: nC || wC <= jC.o,
            ariaLabel: RC("hudLayout:smaller"),
            onClick: () => {
              SC(-1)
            },
            children: (0, xC.jsx)(TC.b, {
              name: "minus"
            })
          }), (0, xC.jsx)("span", {
            className: "HudQuickSizeValue",
            children: `${Math.round(100*wC)}%`
          }), (0, xC.jsx)(vC.P, {
            disabled: nC || wC >= uC,
            ariaLabel: RC("hudLayout:larger"),
            onClick: () => {
              SC(1)
            },
            children: (0, xC.jsx)(TC.b, {
              name: "plus"
            })
          })]
        }), (EC || XC) && (0, xC.jsxs)("div", {
          className: "HudQuickActions",
          children: [EC && (0, xC.jsxs)(xC.Fragment, {
            children: [(0, xC.jsx)(qC, {
              id: EC.id,
              actionButtons: PC,
              keyNames: AC,
              locked: nC,
              lockable: yC(EC.id),
              onLocked: iC
            }), (0, xC.jsx)(IC, {
              id: EC.id,
              elements: aC.hudElements,
              actionButtons: PC,
              keyNames: AC,
              onHidden: kC
            }), (0, xC.jsx)(eC, {
              id: EC.id,
              elements: aC.hudElements,
              actionButtons: PC,
              keyNames: AC,
              locked: nC,
              onReset: QC
            }), VC(EC.id, cC) && (0, xC.jsx)(HC, {})]
          }), XC]
        })]
      })
    }
    var nD = lC(1223),
      wD = lC(5460);
    const uD = "HudPreviewDoc",
      jD = {
        hotbar: "TouchHotbar",
        keysAbove: "TouchHotbarKeysAbove",
        hasShop: "TouchHotbarHasShop",
        hasBag: "TouchHotbarHasBag"
      },
      SD = new Set([uD, ...Object.values(jD)]),
      BD = new Set(jC.B.map(NC.x)),
      sD = new Set(NC.g),
      ZD = 'style, link[rel="stylesheet"]';

    function UD(CC, DC, lC, oC) {
      const aC = new Map,
        PC = new Set,
        AC = new URL(CC.baseURI).origin,
        KC = DC => {
          var lC;
          if ("LINK" !== DC.nodeName) return !0;
          const oC = null === (lC = DC.getAttribute("href")) || void 0 === lC ? void 0 : lC.trim();
          if (!oC) return !1;
          try {
            return new URL(oC, CC.baseURI).origin === AC
          } catch {
            return !1
          }
        };
      let LC = null;
      const vC = () => {
          LC !== (0 === PC.size) && (LC = 0 === PC.size, null === oC || void 0 === oC || oC(LC))
        },
        bC = CC => {
          const DC = CC.cloneNode(!0);
          if ("LINK" === DC.tagName) {
            PC.add(DC);
            const CC = () => {
              PC.delete(DC), vC()
            };
            DC.addEventListener("load", CC), DC.addEventListener("error", CC), lC && DC.addEventListener("load", lC)
          }
          return DC
        },
        cC = () => {
          const oC = function(CC) {
              const DC = [...CC.body.children].filter((CC => CC.matches(ZD)));
              return [...CC.head.querySelectorAll(ZD), ...DC]
            }(CC).filter(KC),
            AC = new Set(oC);
          for (const [CC, DC] of aC) AC.has(CC) || (DC.remove(), aC.delete(CC), PC.delete(DC));
          let LC = null;
          for (let CC = oC.length - 1; CC >= 0; CC--) {
            const PC = oC[CC];
            let AC = aC.get(PC);
            AC ? "STYLE" === PC.tagName && AC.textContent !== PC.textContent && (AC.textContent = PC.textContent, null === lC || void 0 === lC || lC()) : (AC = bC(PC), aC.set(PC, AC), DC.head.insertBefore(AC, LC)), LC = AC
          }
          vC()
        };
      cC();
      const hC = new MutationObserver(cC);
      return hC.observe(CC.head, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), hC.observe(CC.body, {
        childList: !0
      }), () => {
        hC.disconnect()
      }
    }

    function TD(CC, DC, lC) {
      let {
        keysAbove: oC
      } = lC;
      const aC = [...CC.documentElement.classList].filter((CC => !SD.has(CC) && !sD.has(CC))),
        PC = [...DC.documentElement.classList].filter((CC => sD.has(CC))),
        AC = [uD, jD.hotbar, jD.hasShop, jD.hasBag];
      oC && AC.push(jD.keysAbove), DC.documentElement.className = [...aC, ...AC, ...PC].join(" ")
    }
    const dD = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"];

    function MD(CC, DC, lC, oC, aC) {
      const PC = (0, jC.D)(lC, oC, "joystick"),
        AC = (0, NC.z)((0, NC.J)(lC, oC, aC), oC),
        KC = AC.classes.filter((CC => !BD.has(CC))),
        LC = DC.documentElement,
        vC = lC.hudLayouts[oC].hudSafe,
        bC = (0, NC.C)(vC, window.innerWidth, window.innerHeight, ID(), vC ? (0, NC.L)(DC) : 0);
      (0, NC.N)({
        ...AC,
        classes: KC
      }, {
        vars: LC,
        safe: LC,
        classes: LC
      }), LC.style.setProperty("--preview-joystick-shift-left", `${bC[3]}px`), LC.style.setProperty("--preview-joystick-shift-bottom", `${bC[2]}px`), LC.style.setProperty("--preview-joystick-scale", String(PC[2])), (0, wD.d)(LC, DC, lC, oC);
      for (const cC of dD) LC.style.setProperty(cC, CC.documentElement.style.getPropertyValue(cC) || "0px")
    }

    function ID() {
      return (0, NC.I)(bC.e.get("notchSize"), window.innerWidth, window.innerHeight)
    }

    function eD(CC) {
      return (0, NC.q)(ID(), (0, NC.L)(CC))
    }

    function qD(CC, DC, lC) {
      const oC = CC.documentElement.style,
        aC = (0, NC.F)(DC),
        PC = oC.getPropertyValue(aC);
      try {
        return lC((CC => {
          oC.setProperty(aC, String(CC))
        }))
      } finally {
        "" === PC ? oC.removeProperty(aC) : oC.setProperty(aC, PC)
      }
    }

    function tD(CC, DC) {
      const [lC, oC] = qD(CC, "hotbar", (DC => {
        const lC = lC => {
          var oC, aC;
          return DC(lC), null !== (oC = null === (aC = CC.querySelector(".HotBarGameItemsContainer")) || void 0 === aC ? void 0 : aC.getBoundingClientRect().width) && void 0 !== oC ? oC : 0
        };
        return [lC(1), lC(jC.k)]
      }));
      return lC <= 0 ? jC.k : Math.min(jC.k, Math.max(1, Math.floor(oC / lC / DC + 1e-6) * DC))
    }
    const FD = 3,
      JD = .5,
      OD = CC => CC.right - CC.left;
    const VD = (CC, DC) => Math.abs((0, gC.c)(CC).x - (0, gC.c)(DC).x) + Math.abs((0, gC.c)(CC).y - (0, gC.c)(DC).y) + Math.abs(OD(CC) - OD(DC));

    function HD(CC, DC, lC, oC, aC) {
      let {
        canKeep: PC = () => !0,
        passes: AC = FD,
        before: KC
      } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
      const LC = DC.hudLayouts[lC].hudLocked.filter(PC);
      if (0 === LC.length) return DC;
      const vC = [...dC.e].filter((oC => !LC.includes(oC) && (0, jC.D)(CC, lC, oC).join() === (0, jC.D)(DC, lC, oC).join())),
        bC = CC => {
          const DC = (0, gC.O)(vC.flatMap((DC => CC[DC] ? [CC[DC]] : [])));
          return {
            ...CC,
            cluster: null !== DC && void 0 !== DC ? DC : void 0
          }
        };
      let cC = null;
      const hC = CC => {
          cC = CC;
          const DC = aC(CC);
          return DC && {
            ...DC,
            boxes: bC(DC.boxes)
          }
        },
        kC = KC ? {
          ...KC,
          boxes: bC(KC.boxes)
        } : hC(CC),
        QC = kC && hC(DC);
      if (!kC || !QC) return DC;
      const rC = kC.boxes;
      let yC = QC.boxes;
      const iC = kC.keysAbove !== QC.keysAbove,
        XC = iC || Boolean(kC.shopAlone) !== Boolean(QC.shopAlone),
        RC = new Set(LC.filter((CC => !(0, dC.A)(CC) || !("bag" === CC ? iC : XC))));
      let EC = DC;
      for (let wC = 0; wC < AC && RC.size > 0; wC++) {
        var xC, nC;
        const CC = new Map;
        for (const DC of RC) {
          const aC = rC[DC],
            PC = yC[DC],
            AC = aC && PC ? WD(DC, (0, jC.D)(EC, lC, DC), aC, PC, oC) : null;
          AC ? CC.set(DC, AC) : RC.delete(DC)
        }
        if (0 === CC.size) break;
        let aC = EC;
        for (const [DC, oC] of CC) aC = (0, jC.lb)(aC, lC, DC, oC);
        const PC = null === (xC = hC(aC)) || void 0 === xC ? void 0 : xC.boxes;
        if (!PC) return DC;
        let AC = EC;
        for (const [DC, oC] of CC) {
          const CC = PC[DC];
          CC && VD(rC[DC], CC) < VD(rC[DC], yC[DC]) - JD ? AC = (0, jC.lb)(AC, lC, DC, oC) : RC.delete(DC)
        }
        if (AC === EC) break;
        const KC = [...CC.keys()].every((CC => RC.has(CC)));
        EC = KC ? aC : AC;
        const LC = KC ? PC : null === (nC = hC(EC)) || void 0 === nC ? void 0 : nC.boxes;
        if (!LC) return DC;
        yC = LC
      }
      return cC !== EC && aC(EC), EC
    }

    function WD(CC, DC, lC, oC, aC) {
      let [PC, AC, KC] = DC;
      const LC = jC.z[CC],
        vC = {};
      LC.scale && OD(oC) > 0 && Math.abs(OD(lC) - OD(oC)) > JD && (vC.scale = Math.max(jC.o, Math.min(jC.k, KC * OD(lC) / OD(oC))));
      const bC = (0, gC.c)(lC).x - (0, gC.c)(oC).x,
        cC = (0, gC.c)(lC).y - (0, gC.c)(oC).y;
      return LC.move && (Math.abs(bC) > JD || Math.abs(cC) > JD) && (vC.dx = PC + bC / aC.width, vC.dy = AC + cC / aC.height), void 0 === vC.scale && void 0 === vC.dx ? null : vC
    }
    let mD = 0;

    function fD() {
      return mD > 0
    }
    const GD = CC => 0 === CC.dx && 0 === CC.dy,
      gD = .001,
      zD = CC => Math.abs(CC.dx) >= 5e-4 || Math.abs(CC.dy) >= 5e-4 ? CC : {
        dx: CC.dx,
        dy: CC.dy < 0 ? -.001 : gD
      };

    function YD(CC) {
      let {
        preview: DC,
        stageRef: lC,
        ringRef: oC,
        centreLineRef: PC,
        snapCentre: AC,
        ready: KC,
        measure: LC,
        k: vC,
        viewport: bC,
        boxes: cC,
        pieces: hC,
        selected: kC,
        insets: QC,
        layout: rC,
        canMove: yC,
        onSelect: iC,
        onMove: XC
      } = CC;
      const RC = (0, aC.useRef)(null),
        EC = (0, aC.useCallback)((() => null !== RC.current), []),
        xC = (CC, DC) => {
          if (!DC) return null;
          const lC = (0, gC.c)(CC.origin),
            oC = (0, gC.c)(DC),
            aC = (CC.to.dx - CC.from.dx) * bC.width,
            PC = (CC.to.dy - CC.from.dy) * bC.height,
            AC = DC.right - DC.left,
            KC = DC.bottom - DC.top;
          return {
            skew: {
              x: oC.x - lC.x - aC,
              y: oC.y - lC.y - PC
            },
            box: {
              left: lC.x - AC / 2,
              top: lC.y - KC / 2,
              right: lC.x + AC / 2,
              bottom: lC.y + KC / 2
            }
          }
        },
        nC = (CC, lC) => {
          var aC;
          const AC = RC.current;
          if (!AC || AC.pointerId !== CC.pointerId) return;
          RC.current = null, null === (aC = PC.current) || void 0 === aC || aC.classList.remove("Shown", "Snapped");
          const KC = oC.current;
          if (KC && null !== AC.ringStyle && KC.setAttribute("style", AC.ringStyle), lC && AC.moved) {
            const CC = GD(AC.to) ? null : LC(AC.id),
              DC = CC ? (0, gC.K)(CC, (0, gC.G)(bC.width, bC.height, QC)) : {
                x: 0,
                y: 0
              },
              lC = {
                dx: AC.to.dx + DC.x / bC.width,
                dy: AC.to.dy + DC.y / bC.height
              },
              oC = GD(AC.to) ? lC : zD(lC);
            XC(AC.id, oC.dx, oC.dy)
          } else DC(AC.id, null), lC && AC.tapPick && iC(AC.tapPick)
        };
      return {
        busy: EC,
        handlers: {
          onPointerDown: CC => {
            var DC;
            if (!KC || RC.current || !CC.target.closest(".HudPreviewHandle")) return;
            const oC = lC.current.getBoundingClientRect(),
              aC = {
                x: (CC.clientX - oC.left) / vC,
                y: (CC.clientY - oC.top) / vC
              },
              PC = (0, gC.z)(aC, hC, 40 / vC),
              AC = null !== kC ? dC.r.get(kC) : void 0,
              LC = void 0 !== AC && null !== (0, gC.z)(aC, hC.filter((CC => {
                let {
                  id: DC
                } = CC;
                return AC.has(DC)
              })), 40 / vC),
              bC = "menu" === kC && void 0 !== cC.menu && (0, gC.f)(cC.menu, aC) && ("menu" === PC || null !== PC && (0, YC.y)(PC, rC.hudElements[PC])),
              QC = LC ? kC : bC ? "menu" : null,
              XC = null !== QC,
              EC = null !== QC && void 0 !== QC ? QC : PC;
            if (!EC) return;
            if (function(CC) {
                mD++;
                const DC = lC => {
                  lC.pointerId === CC && (mD = Math.max(0, mD - 1), window.removeEventListener("pointerup", DC, !0), window.removeEventListener("pointercancel", DC, !0))
                };
                window.addEventListener("pointerup", DC, !0), window.addEventListener("pointercancel", DC, !0)
              }(CC.pointerId), !yC(EC)) return void iC(XC && PC ? PC : EC);
            iC(EC);
            const [xC, nC] = null !== (DC = rC.hudElements[EC]) && void 0 !== DC ? DC : [0, 0], wC = {
              dx: xC,
              dy: nC
            }, uC = {
              skew: {
                x: 0,
                y: 0
              },
              box: cC[EC]
            };
            RC.current = {
              id: EC,
              pointerId: CC.pointerId,
              startX: CC.clientX,
              startY: CC.clientY,
              origin: cC[EC],
              from: wC,
              to: wC,
              moved: !1,
              home: GD(wC) ? {
                centre: (0, gC.c)(cC[EC]),
                anchor: uC
              } : null,
              away: GD(wC) ? null : uC,
              anchor: uC,
              ringStyle: null,
              tapPick: XC ? PC : null
            }, CC.currentTarget.setPointerCapture(CC.pointerId)
          },
          onPointerMove: CC => {
            const lC = RC.current;
            if (!lC || lC.pointerId !== CC.pointerId) return;
            const aC = CC.clientX - lC.startX,
              KC = CC.clientY - lC.startY;
            if (!lC.moved && Math.hypot(aC, KC) < 5) return;
            const cC = !lC.moved;
            var hC, kC;
            (lC.moved = !0, cC) && (lC.ringStyle = null !== (hC = null === (kC = oC.current) || void 0 === kC ? void 0 : kC.getAttribute("style")) && void 0 !== hC ? hC : null);
            const rC = (0, gC.G)(bC.width, bC.height, QC);
            if (!lC.home) {
              var yC;
              lC.to = {
                dx: 0,
                dy: 0
              }, DC(lC.id, lC.to);
              const CC = LC(lC.id),
                oC = null !== (yC = xC(lC, CC)) && void 0 !== yC ? yC : {
                  skew: {
                    x: 0,
                    y: 0
                  },
                  box: lC.origin
                },
                aC = (0, gC.c)(lC.origin);
              lC.home = {
                centre: CC ? (0, gC.c)(CC) : {
                  x: aC.x - lC.from.dx * bC.width,
                  y: aC.y - lC.from.dy * bC.height
                },
                anchor: oC
              }
            }
            const iC = lC.home;
            let XC = !1;
            const EC = CC => {
                XC = !1;
                let oC = (0, gC.p)(CC.box, aC / vC, KC / vC, rC);
                const PC = bC.width / 2;
                if (AC && Math.abs((0, gC.c)(lC.origin).x + oC.x - PC) <= 8 / vC) {
                  const DC = PC - (0, gC.c)(lC.origin).x,
                    aC = (0, gC.p)(CC.box, DC, oC.y, rC);
                  XC = Math.abs(aC.x - DC) < .01, XC && (oC = aC)
                }
                const LC = (0, gC.x)(lC.from, oC.x - CC.skew.x, oC.y - CC.skew.y, bC.width, bC.height);
                lC.to = zD(LC), lC.anchor = CC, DC(lC.id, lC.to)
              },
              nC = (0, gC.p)(iC.anchor.box, aC / vC, KC / vC, rC),
              wC = PC.current,
              uC = (0, gC.c)(lC.origin),
              SC = ((0, jC.S)(lC.id) ? 20 : 6) / vC;
            if (Math.abs(uC.x + nC.x - iC.centre.x) <= SC && Math.abs(uC.y + nC.y - iC.centre.y) <= SC) lC.to = {
              dx: 0,
              dy: 0
            }, lC.anchor = iC.anchor, XC = AC && Math.abs(iC.centre.x - bC.width / 2) < 1, DC(lC.id, lC.to);
            else if (lC.away) EC(lC.away);
            else {
              var BC;
              EC(iC.anchor), lC.away = null !== (BC = xC(lC, LC(lC.id))) && void 0 !== BC ? BC : iC.anchor, EC(lC.away)
            }
            null === wC || void 0 === wC || wC.classList.add("Shown"), null === wC || void 0 === wC || wC.classList.toggle("Snapped", XC), (CC => {
              const DC = oC.current;
              if (DC) {
                const {
                  skew: lC,
                  box: oC
                } = CC.anchor;
                DC.style.left = oC.left * vC + "px", DC.style.top = oC.top * vC + "px", DC.style.width = (oC.right - oC.left) * vC + "px", DC.style.height = (oC.bottom - oC.top) * vC + "px", DC.style.translate = `${((CC.to.dx-CC.from.dx)*bC.width+lC.x)*vC}px ${((CC.to.dy-CC.from.dy)*bC.height+lC.y)*vC}px`
              }
            })(lC)
          },
          onPointerUp: CC => {
            nC(CC, !0)
          },
          onPointerCancel: CC => {
            nC(CC, !1)
          }
        }
      }
    }
    var ND = lC(10296);

    function pD(CC, DC) {
      return Object.keys(CC).filter((CC => CC !== DC)).map((DC => CC[DC]))
    }

    function Cl(CC) {
      return CC.map((CC => {
        let {
          id: DC,
          box: lC
        } = CC;
        return `${DC}:${lC.left},${lC.top},${lC.right},${lC.bottom}`
      })).join(";")
    }

    function Dl(CC) {
      const DC = [],
        lC = DC => (0, jC.S)(DC) && !CC.documentElement.classList.contains((0, NC.A)(DC));
      for (const KC of CC.querySelectorAll(`[${dC.f}]`)) {
        const CC = lC(KC.getAttribute(dC.f)) ? KC.querySelector(".ScaleOnHover") : null,
          oC = (null !== CC && void 0 !== CC ? CC : KC).getBoundingClientRect();
        (oC.width > 0 || oC.height > 0) && DC.push({
          id: KC.getAttribute(dC.f),
          box: (0, gC.i)(oC)
        })
      }
      const oC = CC => (0, gC.O)(DC.filter((DC => {
          let {
            id: lC
          } = DC;
          return CC(lC)
        })).map((CC => {
          let {
            box: DC
          } = CC;
          return DC
        }))),
        aC = {};
      for (const KC of new Set(DC.map((CC => CC.id)))) aC[KC] = oC((CC => CC === KC));
      for (const [KC, LC] of dC.r) {
        const CC = oC((CC => LC.has(CC)));
        CC && (aC[KC] = CC)
      }
      const PC = CC.querySelector(".TouchInventoryKeys"),
        AC = PC ? (0, gC.i)(PC.getBoundingClientRect()) : null;
      return {
        boxes: aC,
        pieces: DC,
        pairHome: AC
      }
    }

    function ll(CC, DC, lC) {
      const oC = DC.right - DC.left,
        aC = DC.bottom - DC.top;
      return qD(CC, "cluster", (DC => {
        const PC = lC => {
            DC(lC);
            const oC = [...CC.querySelectorAll(`[${dC.f}]:not(.HudPreviewGhost)`)].filter((CC => dC.e.has(CC.getAttribute(dC.f)))).map((CC => (0, gC.i)(CC.getBoundingClientRect()))),
              aC = (0, gC.O)(oC);
            return aC ? {
              w: aC.right - aC.left,
              h: aC.bottom - aC.top
            } : null
          },
          AC = CC => !CC || CC.w <= oC && CC.h <= aC,
          KC = PC(1),
          LC = PC(jC.k);
        if (!KC || AC(LC)) return jC.k;
        const vC = (CC, DC, lC) => DC > CC ? 1 + (lC - CC) * (jC.k - 1) / (DC - CC) : jC.k;
        let bC = Math.floor(Math.min(jC.k, vC(KC.w, LC.w, oC), vC(KC.h, LC.h, aC)) / lC + 1e-6) * lC;
        for (; bC > 1 && !AC(PC(bC));) bC = Math.round(100 * (bC - lC)) / 100;
        return Math.max(1, bC)
      }))
    }

    function ol(CC) {
      TD(document, CC, {
        keysAbove: !1
      });
      const DC = parseFloat(getComputedStyle(CC.documentElement).getPropertyValue("--touch-hotbar-ends-spare")),
        lC = Number.isFinite(DC) && DC < 0;
      return TD(document, CC, {
        keysAbove: lC
      }), (0, ND.e)(CC), lC
    }

    function al(CC) {
      const DC = CC.querySelector(".TouchInventoryKey.ShopKey");
      return null !== DC && "1" === getComputedStyle(DC).getPropertyValue("--touch-shop-above").trim()
    }

    function Pl(CC, DC) {
      let {
        layout: lC,
        orientation: oC,
        viewport: PC,
        replicaKey: AC,
        joystickFixed: KC,
        busy: LC
      } = DC;
      const [vC, bC] = (0, aC.useState)(null), [cC, hC] = (0, aC.useState)({
        boxes: {},
        pieces: []
      }), [kC, QC] = (0, aC.useState)({
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }), [rC, yC] = (0, aC.useState)(!1), [iC, XC] = (0, aC.useState)(!1), [RC, EC] = (0, aC.useState)(!1), xC = (0, aC.useCallback)((CC => {
        XC(CC), CC && EC(!0)
      }), []), nC = lC.hudLayouts[oC].hudSafe;
      (0, aC.useLayoutEffect)((() => {
        const DC = CC.current.contentDocument;
        DC.open(), DC.write("<!DOCTYPE html><html><head></head><body></body></html>"), DC.close(), bC(DC)
      }), [CC]);
      const wC = (0, aC.useCallback)((() => {
          vC && ((0, YC.B)(vC), hC(Dl(vC)), QC(function(CC, DC) {
            const lC = eD(CC),
              [oC, aC, PC, AC] = DC ? (0, NC.t)(DC, window.innerWidth, window.innerHeight, lC) : lC;
            return {
              top: oC,
              right: aC,
              bottom: PC,
              left: AC
            }
          }(vC, nC)))
        }), [vC, nC]),
        uC = (0, aC.useCallback)((() => {
          vC && yC(ol(vC))
        }), [vC]),
        jC = (0, aC.useRef)((() => {}));
      return jC.current = () => {
        uC(), LC() || wC()
      }, (0, aC.useLayoutEffect)((() => {
        if (vC) return UD(document, vC, (() => {
          jC.current()
        }), xC)
      }), [vC, xC]), (0, aC.useLayoutEffect)(uC, [uC, PC]), (0, aC.useLayoutEffect)((() => {
        vC && (TD(document, vC, {
          keysAbove: rC
        }), MD(document, vC, lC, oC, KC), uC(), wC())
      }), [vC, lC, oC, rC, AC, KC, PC, wC, uC]), (0, aC.useEffect)((() => {
        var CC;
        if (!vC) return;
        const DC = new ResizeObserver((() => {
          LC() || wC()
        }));
        for (const lC of vC.querySelectorAll(`[${dC.f}]`)) DC.observe(lC);
        return null === (CC = vC.fonts) || void 0 === CC || CC.ready.then(wC), () => {
          DC.disconnect()
        }
      }), [vC, wC, LC, AC]), {
        doc: vC,
        boxes: cC.boxes,
        pieces: cC.pieces,
        insets: kC,
        keysAbove: rC,
        ready: iC,
        settled: RC
      }
    }
    const Al = ["Above", "Below", "Left", "Right"];

    function Kl(CC, DC, lC, oC, aC) {
      const PC = lC[CC],
        AC = (PC.left + PC.right) / 2,
        KC = (PC.top + PC.bottom) / 2,
        LC = (7.5 * DC.length + 14) / oC,
        vC = 18 / oC,
        bC = {
          Above: {
            left: AC - LC / 2,
            top: PC.top - vC,
            right: AC + LC / 2,
            bottom: PC.top
          },
          Below: {
            left: AC - LC / 2,
            top: PC.bottom,
            right: AC + LC / 2,
            bottom: PC.bottom + vC
          },
          Left: {
            left: PC.left - LC,
            top: KC - vC / 2,
            right: PC.left,
            bottom: KC + vC / 2
          },
          Right: {
            left: PC.right,
            top: KC - vC / 2,
            right: PC.right + LC,
            bottom: KC + vC / 2
          }
        },
        cC = pD(lC, CC),
        hC = {
          left: 0,
          top: 0,
          right: aC.width,
          bottom: aC.height
        };
      return Al[(0, gC.w)(Al.map((CC => bC[CC])), cC, {
        bounds: hC
      })]
    }

    function Ll() {
      const [CC, DC] = (0, fC.b)();
      return (0, aC.useMemo)((() => ({
        width: CC,
        height: DC
      })), [CC, DC])
    }

    function vl(CC) {
      var DC;
      const {
        layout: lC,
        orientation: PC,
        selected: AC,
        onSelect: KC,
        onMove: vC,
        canMove: bC,
        actionButtons: cC,
        joystickFixed: hC,
        presence: kC,
        keyNames: rC,
        maxHeight: yC,
        fill: iC = !1,
        apiRef: XC
      } = CC, {
        t: RC
      } = (0, oC.E)(), EC = Ll(), nC = (null !== (DC = (0, QC.h)("maxAuraLevel")) && void 0 !== DC ? DC : 0) > 0, wC = lC.hudLayouts[PC], uC = (0, aC.useRef)(null), SC = (0, aC.useRef)(null), BC = (0, aC.useRef)(null), sC = (0, aC.useRef)(null), ZC = (0, aC.useRef)(null), UC = (0, aC.useRef)(null), MC = (0, GC.e)(uC).width, IC = iC ? 1 : MC > 0 ? (0, gC.D)(MC, EC.width, EC.height, yC) : 0, eC = (0, aC.useRef)((() => !1)), qC = (0, aC.useCallback)((() => eC.current()), []), tC = `${cC}:${hC}:${nC}`, {
        doc: FC,
        boxes: JC,
        pieces: OC,
        insets: VC,
        keysAbove: HC,
        ready: mC,
        settled: fC
      } = Pl(BC, {
        layout: lC,
        orientation: PC,
        viewport: EC,
        replicaKey: tC,
        joystickFixed: hC,
        busy: qC
      }), pC = (0, aC.useCallback)((CC => {
        FC && MD(document, FC, CC, PC, hC)
      }), [FC, PC, hC]), CD = (0, aC.useCallback)((CC => {
        if (!FC || !fC) return null;
        pC(CC);
        const DC = ol(FC),
          lC = function(CC, DC) {
            let {
              boxes: lC,
              pieces: oC,
              pairHome: aC
            } = CC;
            const PC = oC.find((CC => dC.o.has(CC.id)));
            if (!PC || !aC) return lC;
            const AC = (0, gC.c)(aC),
              KC = DC(PC.id),
              LC = OD(PC.box) / KC / 2,
              vC = (PC.box.bottom - PC.box.top) / KC / 2;
            return {
              ...lC,
              inventory: {
                left: AC.x - LC,
                top: AC.y - vC,
                right: AC.x + LC,
                bottom: AC.y + vC
              }
            }
          }(Dl(FC), (DC => (0, jC.D)(CC, PC, DC)[2]));
        return {
          boxes: lC,
          keysAbove: DC,
          shopAlone: al(FC)
        }
      }), [FC, fC, pC, PC]), DD = (0, aC.useRef)(null), lD = (0, aC.useRef)(null), oD = (0, aC.useRef)(lC);
      oD.current = lC;
      const aD = (0, aC.useCallback)((() => {
        null !== DD.current && (cancelAnimationFrame(DD.current), DD.current = null)
      }), []);
      (0, aC.useEffect)((() => aD), [lC, aD]);
      const PD = (0, aC.useRef)(-1 / 0),
        {
          lockable: AD
        } = CC,
        KD = (0, aC.useCallback)((CC => {
          if (pC(CC), PD.current = performance.now(), !fC || 0 === lC.hudLayouts[PC].hudLocked.length) return;
          const DC = lC;
          aD(), DD.current = requestAnimationFrame((() => {
            var lC;
            if (DD.current = null, oD.current !== DC) return;
            const oC = (null === (lC = lD.current) || void 0 === lC ? void 0 : lC.from) === DC ? lD.current.measured : CD(DC);
            oC && (lD.current = {
              from: DC,
              measured: oC
            }), pC(oC ? HD(DC, CC, PC, EC, CD, {
              canKeep: AD,
              passes: 1,
              before: oC
            }) : CC)
          }))
        }), [pC, fC, lC, PC, EC, CD, AD, aD]),
        LD = YD({
          preview: (CC, DC) => {
            DC ? KD((0, jC.lb)(lC, PC, CC, DC)) : (aD(), pC(lC))
          },
          stageRef: SC,
          ringRef: sC,
          centreLineRef: ZC,
          snapCentre: lC.hudSnapCentre,
          ready: fC,
          measure: CC => {
            const DC = FC && mC ? Dl(FC).boxes[CC] : void 0;
            return DC && (0, gC.k)(DC, EC.width, EC.height) ? DC : null
          },
          k: IC,
          viewport: EC,
          boxes: JC,
          pieces: OC,
          selected: AC,
          insets: VC,
          layout: wC,
          canMove: bC,
          onSelect: KC,
          onMove: (CC, DC, lC) => {
            aD(), vC(CC, DC, lC)
          }
        });
      (0, aC.useLayoutEffect)((() => {
        eC.current = LD.busy
      }), [LD.busy]);
      const vD = (0, aC.useRef)([]),
        bD = (0, aC.useRef)(wC.hudElements);
      (0, aC.useEffect)((() => {
        for (const aC of Object.keys(wC.hudElements)) {
          var CC, DC, lC, oC;
          (null !== (CC = null === (DC = wC.hudElements[aC]) || void 0 === DC ? void 0 : DC[2]) && void 0 !== CC ? CC : 1) > (null !== (lC = null === (oC = bD.current[aC]) || void 0 === oC ? void 0 : oC[2]) && void 0 !== lC ? lC : 1) && bC(aC) && !(0, YC.y)(aC, wC.hudElements[aC]) && vD.current.push(...(0, dC.F)(aC, HC, bC))
        }
        bD.current = wC.hudElements
      }), [wC.hudElements, bC, HC]), (0, aC.useEffect)((() => {
        if (!mC) return;
        const CC = (0, gC.G)(EC.width, EC.height, VC);
        for (const lC of (0, dC.E)(vD.current.splice(0), JC, CC, bC)) {
          const oC = JC[lC];
          if (!oC || LD.busy() || !(0, gC.k)(oC, EC.width, EC.height)) continue;
          const aC = (0, gC.K)(oC, CC);
          if (0 !== aC.x || 0 !== aC.y) {
            var DC;
            const [CC, oC] = null !== (DC = wC.hudElements[lC]) && void 0 !== DC ? DC : [0, 0];
            vC(lC, CC + aC.x / EC.width, oC + aC.y / EC.height)
          }
        }
      }), [JC, mC]), (0, aC.useImperativeHandle)(XC, (() => ({
        setScale: (CC, DC) => {
          KD((0, jC.lb)(lC, PC, CC, {
            scale: DC
          }))
        },
        setKeyStyle: CC => {
          pC({
            ...lC,
            ...CC
          })
        },
        keepLocks: (CC, DC) => (aD(), HD(CC, DC, PC, EC, CD, {
          canKeep: AD
        })),
        setSafe: CC => {
          const DC = (0, NC.t)(CC, EC.width, EC.height, eD(null !== FC && void 0 !== FC ? FC : document));
          KD((0, jC.ob)(lC, PC, CC)), UC.current && (UC.current.style.inset = DC.map((CC => CC * IC + "px")).join(" "))
        }
      })), [pC, KD, CD, aD, AD, FC, lC, PC, EC, IC]);
      const cD = (0, jC.v)(wC.hudElements),
        hD = AC ? JC[AC] : void 0,
        kD = AC ? (0, dC.x)(AC, cC, RC, rC) : "",
        QD = (0, nD.d)(EC.width, EC.height),
        rD = AC ? (0, zC.e)(AC, OC, wC, QD) : [],
        yD = new Set((0, YC.t)(wC.hudElements)),
        iD = (0, YC.K)(wC, (0, YC.J)(kC.rowIcons)).state,
        RD = rD.join(),
        xD = (0, aC.useRef)(CC.onReady);
      xD.current = CC.onReady, (0, aC.useEffect)((() => {
        var CC;
        null === (CC = xD.current) || void 0 === CC || CC.call(xD, fC)
      }), [fC]);
      const wD = (0, aC.useRef)(CC.onMeasured);
      (0, aC.useLayoutEffect)((() => {
        wD.current = CC.onMeasured
      }));
      const uD = (0, aC.useRef)({
          layout: null,
          input: "",
          caps: {}
        }),
        jD = [Cl(OC), EC.width, EC.height, VC.top, VC.right, VC.bottom, VC.left, mC, tC].join("|");
      (0, aC.useEffect)((() => {
        const CC = RD ? RD.split(",") : [],
          DC = () => {
            var DC;
            null === (DC = wD.current) || void 0 === DC || DC.call(wD, JC, CC, uD.current.caps)
          };
        let lC;
        const oC = () => {
          const CC = oD.current;
          if (!FC || CC === uD.current.layout && jD === uD.current.input) return !1;
          const aC = PD.current + 250 - performance.now();
          return CC === uD.current.layout && (aC > 0 || qC()) ? (lC = setTimeout((() => {
            oC() && DC()
          }), Math.max(aC, 62.5)), !1) : (uD.current = {
            layout: CC,
            input: jD,
            caps: {
              hotbar: tD(FC, ED),
              cluster: ll(FC, (0, gC.G)(EC.width, EC.height, VC), ED)
            }
          }, !0)
        };
        return oC(), DC(), () => {
          clearTimeout(lC)
        }
      }), [JC, RD, FC, EC, VC, jD, qC]);
      const SD = CC => ({
        left: CC.left * IC,
        top: CC.top * IC,
        width: (CC.right - CC.left) * IC,
        height: (CC.bottom - CC.top) * IC
      });
      return (0, xC.jsx)("div", {
        ref: uC,
        className: LC()("HudPreviewBox", {
          Fill: iC
        }),
        style: {
          height: EC.height * IC
        },
        children: (0, xC.jsxs)("div", {
          ref: SC,
          className: "HudPreviewStage",
          style: {
            width: EC.width * IC,
            height: EC.height * IC
          },
          children: [(0, xC.jsx)("iframe", {
            ref: BC,
            className: "HudPreviewFrame",
            title: RC("hudLayout:preview"),
            "aria-hidden": !0,
            tabIndex: -1,
            style: {
              width: EC.width,
              height: EC.height,
              transform: `scale(${IC})`
            }
          }), FC && (0, WC.createPortal)((0, xC.jsx)(XD, {
            presence: kC,
            portraitPhone: QD,
            hidden: cD,
            actionButtons: cC,
            joystickFixed: hC,
            keysAbove: HC,
            auraBar: nC,
            trayState: iD,
            moved: yD
          }), FC.body), (0, xC.jsxs)("div", {
            className: "HudPreviewOverlay",
            ...LD.handlers,
            children: [(0, xC.jsx)("div", {
              ref: UC,
              className: "HudPreviewSafeZone",
              style: {
                top: VC.top * IC,
                right: VC.right * IC,
                bottom: VC.bottom * IC,
                left: VC.left * IC
              }
            }), OC.map(((CC, DC) => {
              let {
                id: lC,
                box: oC
              } = CC;
              return (0, xC.jsx)("div", {
                className: "HudPreviewHandle",
                style: SD((0, gC.t)(oC, 40 / IC))
              }, `${lC}:${DC}`)
            })), wC.hudLocked.map((CC => {
              const DC = JC[CC];
              return DC && (0, xC.jsx)("span", {
                className: "HudPreviewLockBadge",
                style: {
                  left: DC.right * IC,
                  top: DC.top * IC
                },
                children: (0, xC.jsx)(TC.b, {
                  name: "lock"
                })
              }, CC)
            })), (0, xC.jsx)("div", {
              ref: ZC,
              className: "HudPreviewCentreLine",
              style: {
                left: EC.width / 2 * IC
              }
            }), AC && hD && (0, xC.jsx)("div", {
              ref: sC,
              className: LC()("HudPreviewRing", {
                Fixed: !bC(AC),
                Overlap: rD.length > 0
              }),
              style: SD(hD),
              children: (0, xC.jsx)("span", {
                className: LC()("HudPreviewRingLabel", Kl(AC, kD, JC, IC, EC)),
                children: kD
              })
            })]
          })]
        })
      })
    }

    function bl(CC, DC) {
      (0, aC.useEffect)((() => {
        var lC;
        null === (lC = CC.current) || void 0 === lC || lC.toggleAttribute("inert", DC)
      }), [CC, DC])
    }
    const cl = "hudFullScreen";

    function hl(CC) {
      let {
        onScale: DC,
        onHidden: lC,
        onReset: PC,
        locked: AC,
        lockable: KC,
        onLocked: LC,
        onClose: bC,
        ...cC
      } = CC;
      const {
        t: hC
      } = (0, oC.E)(), kC = (0, aC.useRef)(null);
      (0, mC.r)("popup", kC, bC),
      function(CC) {
        const DC = (0, aC.useRef)(CC);
        DC.current = CC, (0, aC.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [cl]: !0
          }, "");
          let CC = !1;
          const lC = () => {
            CC = !0, DC.current()
          };
          return window.addEventListener("popstate", lC), () => {
            var DC;
            window.removeEventListener("popstate", lC), !CC && null !== (DC = window.history.state) && void 0 !== DC && DC[cl] && window.history.back()
          }
        }), [])
      }(bC), (0, aC.useEffect)((() => {
        function CC(CC) {
          "Escape" === CC.key && (CC.stopPropagation(), bC())
        }
        return window.addEventListener("keydown", CC, !0), () => {
          window.removeEventListener("keydown", CC, !0)
        }
      }), [bC]);
      const {
        selected: QC
      } = cC, rC = (0, aC.useRef)(null), yC = (0, aC.useRef)(null), [iC, XC] = (0, aC.useState)(!1);
      bl(yC, !iC);
      const [RC, EC] = (0, aC.useState)(null), [nC, wC] = (0, aC.useState)([]), [uC, jC] = RD(), SC = (0, aC.useRef)(cC.selected);
      SC.current = cC.selected;
      const BC = (0, aC.useRef)({}),
        sC = (0, aC.useCallback)((() => {
          const CC = rC.current;
          CC && EC(function(CC, DC, lC) {
            var oC;
            const {
              innerWidth: aC,
              innerHeight: PC
            } = window, AC = CC.offsetWidth, KC = CC.offsetHeight, LC = Math.max(ID()[0], 6), vC = [];
            for (const hC of [LC, .2 * PC, .5 * PC - KC / 2, .33 * PC])
              for (const CC of [.5, .3, .7]) vC.push({
                left: Math.max(0, Math.min(aC - AC - 6, Math.max(6, aC * CC - AC / 2))),
                top: hC
              });
            const bC = vC.map((CC => ({
                left: CC.left - 6,
                top: CC.top - 6,
                right: CC.left + AC + 6,
                bottom: CC.top + KC + 6
              }))),
              cC = pD(DC, lC);
            return vC[(0, gC.w)(bC, cC, {
              avoid: lC && null !== (oC = DC[lC]) && void 0 !== oC ? oC : null
            })]
          }(CC, BC.current, SC.current))
        }), []),
        ZC = (0, aC.useCallback)(((CC, DC, lC) => {
          wC(DC), jC(lC), BC.current = CC, sC()
        }), [sC, jC]);
      return (0, aC.useLayoutEffect)(sC, [cC.selected, sC]), (0, WC.createPortal)((0, xC.jsxs)("div", {
        ref: kC,
        className: "HudFullScreenEditor",
        children: [(0, xC.jsx)(vl, {
          ...cC,
          maxHeight: window.innerHeight,
          fill: !0,
          onMeasured: ZC,
          onReady: XC,
          lockable: KC
        }), (0, xC.jsxs)("div", {
          ref: rC,
          className: "HudFullScreenToolbar",
          style: null === RC ? void 0 : {
            left: RC.left,
            top: RC.top,
            transform: "none"
          },
          children: [(0, xC.jsx)("div", {
            ref: yC,
            className: "HudFullScreenControls",
            children: (0, xC.jsx)(xD, {
              selected: QC,
              layout: cC.layout.hudLayouts[cC.orientation],
              actionButtons: cC.actionButtons,
              keyNames: cC.keyNames,
              overlaps: nC,
              scaleCaps: uC,
              onScale: DC,
              onHidden: lC,
              onReset: PC,
              locked: AC,
              lockable: KC,
              onLocked: LC,
              joystickFixed: cC.joystickFixed
            })
          }), (0, xC.jsx)(vC.f, {
            className: "HudFullScreenDone",
            onClick: bC,
            padDefaultFocus: !0,
            children: hC("hudLayout:done")
          })]
        })]
      }), document.body)
    }
    var kl = lC(10304);
    const Ql = [{
      colour: lC(3619).d,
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

    function rl(CC) {
      let {
        colour: DC,
        previewApi: lC
      } = CC;
      const {
        t: PC
      } = (0, oC.E)(), [AC, KC] = (0, aC.useState)(null), LC = (0, aC.useRef)(null), vC = (0, aC.useRef)(), bC = (0, aC.useRef)(!1), cC = (0, aC.useCallback)((() => {
        clearTimeout(vC.current), null !== LC.current && ((0, jC._)(LC.current), LC.current = null)
      }), []);
      return (0, aC.useEffect)((() => cC), [cC]), (0, xC.jsx)(kl.b, {
        label: PC("hudLayout:keyColour"),
        value: null !== AC && void 0 !== AC ? AC : DC,
        swatches: Ql.map((CC => ({
          colour: CC.colour,
          label: PC(`hudLayout:keyColour_${CC.name}`)
        }))),
        customLabel: PC("hudLayout:keyColourCustom"),
        onChange: CC => {
          var DC;
          LC.current = CC, KC(CC), null === (DC = lC.current) || void 0 === DC || DC.setKeyStyle({
            hudKeyColour: CC
          }), clearTimeout(vC.current), vC.current = setTimeout((() => {
            cC(), KC(null)
          }), 250), bC.current || (bC.current = !0, (0, wC.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: "colour"
          }))
        }
      })
    }
    const yl = CC => `${Math.round(100*CC)}%`;

    function il(CC) {
      let {
        info: DC,
        tuple: lC,
        props: aC
      } = CC;
      const {
        t: PC
      } = (0, oC.E)();
      return (0, xC.jsx)(kC.f, {
        name: PC("hudLayout:size"),
        min: jC.o,
        max: jC.k,
        step: ED,
        initValue: lC[2],
        disabled: aC.locked.has(DC.id),
        selectableMax: aC.scaleCaps[DC.id],
        cappedNote: PC("hudLayout:sizeCapped"),
        format: yl,
        onChange: CC => {
          aC.onScalePreview(DC.id, CC)
        },
        onChangeComplete: CC => {
          aC.onScale(DC.id, CC)
        }
      })
    }

    function Xl(CC) {
      const {
        t: DC
      } = (0, oC.E)(), {
        present: lC,
        elements: PC,
        selected: AC,
        onSelect: KC,
        onHidden: vC,
        onReset: bC,
        note: cC,
        actionButtons: hC,
        keyNames: kC,
        sizeBesidePreview: QC,
        locked: rC,
        lockable: yC,
        onLocked: iC
      } = CC, {
        rowIconsOpen: XC,
        onRowIconsOpen: RC
      } = CC, EC = (0, aC.useRef)(null), nC = null !== AC && (XC || !(0, jC.S)(AC));
      return (0, aC.useEffect)((() => {
        var CC;
        const DC = AC ? null === (CC = EC.current) || void 0 === CC ? void 0 : CC.querySelector(`[data-hud-row="${AC}"]`) : null;
        if (!DC) return;
        const lC = DC.closest(".SettingsMenuRight"),
          oC = performance.now();
        let aC = null;
        const PC = () => {
            clearInterval(LC), null === lC || void 0 === lC || lC.removeEventListener("scroll", KC)
          },
          KC = () => {
            fD() || PC()
          },
          LC = setInterval((() => {
            const CC = performance.now();
            CC - oC > 1500 ? PC() : fD() ? aC = null : null === aC ? aC = CC : CC - aC >= 150 && (PC(), function(CC) {
              var DC;
              const lC = CC.closest(".SettingsMenuRight"),
                oC = null === (DC = CC.closest(".HudLayoutSettings")) || void 0 === DC ? void 0 : DC.querySelector(".HudLayoutPreviewBox");
              if (!lC || !oC) return;
              const aC = oC.getBoundingClientRect().bottom + 8,
                PC = lC.getBoundingClientRect().bottom - 8,
                AC = CC.getBoundingClientRect();
              AC.top < aC ? lC.scrollBy({
                top: AC.top - aC,
                behavior: "smooth"
              }) : AC.bottom > PC && lC.scrollBy({
                top: Math.min(AC.bottom - PC, AC.top - aC),
                behavior: "smooth"
              })
            }(DC))
          }), 50);
        return null === lC || void 0 === lC || lC.addEventListener("scroll", KC, {
          passive: !0
        }), PC
      }), [AC, nC]), (0, xC.jsx)("div", {
        ref: EC,
        className: "SettingBoxGroup HudElementList",
        children: dC.m.filter((CC => lC.has(CC.id) && (XC || !(0, jC.S)(CC.id)))).map((lC => {
          const oC = (0, jC.G)(PC, lC.id),
            aC = (0, jC.x)(PC, lC.id),
            EC = lC.id === AC,
            nC = lC.scale && !QC,
            wC = cC(lC.id, EC);
          return (0, xC.jsxs)("div", {
            "data-hud-row": lC.id,
            className: LC()("SettingBox HudElementRow", {
              Open: EC,
              Hidden: aC,
              Child: void 0 !== lC.parent,
              Grandchild: (0, dC.t)(lC.id).length > 1
            }),
            children: [(0, xC.jsxs)("div", {
              className: "HudElementRowHead",
              children: [(0, xC.jsx)("button", {
                type: "button",
                className: "HudElementRowName",
                "aria-expanded": nC ? EC : void 0,
                onClick: () => {
                  KC(lC.id)
                },
                children: (0, xC.jsxs)("span", {
                  className: "HudElementRowLabel",
                  children: [(0, dC.x)(lC.id, hC, DC, kC), lC.scale && 1 !== oC[2] && !(EC && nC) && (0, xC.jsxs)(xC.Fragment, {
                    children: [" ", (0, xC.jsx)("span", {
                      className: "HudElementRowSize",
                      children: yl(oC[2])
                    })]
                  }), nC && (0, xC.jsxs)(xC.Fragment, {
                    children: [" ", (0, xC.jsx)("span", {
                      className: "HudElementRowChevron",
                      children: "\u25be"
                    })]
                  })]
                })
              }), (0, xC.jsx)(qC, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: lC.id,
                actionButtons: hC,
                keyNames: kC,
                locked: rC.has(lC.id),
                lockable: yC(lC.id),
                onLocked: iC
              }), "menu" === lC.id && (0, xC.jsx)(tC, {
                className: "HudElementRowIcon",
                open: XC,
                name: (0, dC.x)(lC.id, hC, DC, kC),
                onToggle: RC
              }), "menu" !== lC.id && (0, xC.jsx)(IC, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: lC.id,
                elements: PC,
                actionButtons: hC,
                keyNames: kC,
                onHidden: vC
              }), (0, xC.jsx)(eC, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                onlyWhenMoved: !0,
                locked: rC.has(lC.id),
                id: lC.id,
                elements: PC,
                actionButtons: hC,
                keyNames: kC,
                onReset: bC
              })]
            }), EC && nC && (0, xC.jsx)(il, {
              info: lC,
              tuple: oC,
              props: CC
            }), wC && (0, xC.jsx)("div", {
              className: "HudElementNote",
              children: wC
            })]
          }, lC.id)
        }))
      })
    }

    function Rl(CC) {
      let {
        preview: DC,
        quick: lC,
        onFullScreen: PC,
        resting: AC,
        onSidePanel: KC
      } = CC;
      const {
        t: LC
      } = (0, oC.E)(), bC = Ll(), cC = (0, aC.useRef)(null), {
        width: hC
      } = (0, GC.e)(cC), kC = Math.floor(bC.width * Math.min(1, DC.maxHeight / bC.height)), QC = hC - kC - 12, rC = QC >= 130, yC = hC > 0;
      (0, aC.useEffect)((() => {
        yC && KC(rC)
      }), [yC, rC, KC]);
      const iC = (0, gC.D)(rC ? kC : hC, bC.width, bC.height, DC.maxHeight),
        XC = AC ? (0, xC.jsx)("div", {
          className: "HudPreviewResting",
          style: {
            height: bC.height * iC
          }
        }) : (0, xC.jsx)(vl, {
          ...DC
        }),
        RC = CC => (0, xC.jsxs)(vC.P, {
          className: "HudLayoutFullScreenButton",
          ariaLabel: LC("hudLayout:fullScreen"),
          analyticsClick: {
            id: "hud_layout.full_screen"
          },
          onClick: PC,
          children: [(0, xC.jsx)(TC.b, {
            name: "expand"
          }), CC && (0, xC.jsx)("span", {
            children: LC("hudLayout:fullScreen")
          })]
        });
      return (0, xC.jsxs)("div", {
        ref: cC,
        className: "SettingBox HudLayoutPreviewBox",
        children: [hC > 0 && rC && (0, xC.jsxs)("div", {
          className: "HudLayoutPreviewRow",
          children: [(0, xC.jsx)("div", {
            style: {
              width: kC
            },
            children: XC
          }), (0, xC.jsx)("div", {
            className: "HudLayoutSidePanel",
            children: (0, xC.jsx)(xD, {
              selected: DC.selected,
              ...lC,
              joystickFixed: DC.joystickFixed,
              extra: RC(!DC.selected || QC >= 278)
            })
          })]
        }), hC > 0 && !rC && (0, xC.jsxs)(xC.Fragment, {
          children: [XC, (0, xC.jsx)("div", {
            className: "HudLayoutCornerButton",
            children: RC(!1)
          })]
        })]
      })
    }
    var El = lC(5454),
      xl = lC(3608),
      nl = lC(3554);
    const wl = CC => {
      const DC = NC.n * ("sides" === CC ? window.innerWidth : window.innerHeight);
      return Math.min(64, 2 * Math.floor(DC / 2))
    };

    function ul(CC, DC, lC) {
      const [oC, aC, PC, AC] = CC;
      return "sides" === DC ? [oC, lC, PC, lC] : [lC, aC, lC, AC]
    }
    const jl = [null, null, null, null],
      Sl = CC => `${CC}px`;

    function Bl(CC) {
      let {
        safe: DC,
        onPreview: lC,
        onCommit: PC
      } = CC;
      const {
        t: AC
      } = (0, oC.E)(), KC = (0, NC.t)(null !== DC && void 0 !== DC ? DC : jl, window.innerWidth, window.innerHeight, eD(document).map(Math.round)), LC = (0, aC.useRef)(null !== DC && void 0 !== DC ? DC : jl);
      LC.current = null !== DC && void 0 !== DC ? DC : jl;
      const bC = CC => {
        const DC = Math.min(wl(CC), "sides" === CC ? Math.max(KC[1], KC[3]) : Math.max(KC[0], KC[2]));
        return (0, xC.jsx)(kC.f, {
          name: AC("sides" === CC ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
          min: 0,
          max: wl(CC),
          step: 2,
          initValue: DC,
          format: Sl,
          onChange: DC => {
            lC(ul(LC.current, CC, DC))
          },
          onChangeComplete: oC => {
            if (oC === DC) return void lC(LC.current);
            const aC = ul(LC.current, CC, oC);
            LC.current = aC, PC(aC), (0, wC.reportAnalyticsClick)({
              id: "hud_layout.safe_zone",
              value: CC
            })
          }
        })
      };
      return (0, xC.jsxs)("div", {
        className: "SettingBoxGroup HudSafeZone",
        children: [(0, xC.jsxs)("div", {
          className: "SettingBox HudSafeZoneHeader",
          children: [(0, xC.jsx)("div", {
            children: AC("hudLayout:safeZone")
          }), (0, xC.jsx)(vC.P, {
            active: null === DC,
            pressed: null === DC,
            onClick: () => {
              PC(null)
            },
            children: AC("hudLayout:safeZoneAuto")
          })]
        }), bC("sides"), bC("ends")]
      })
    }
    const sl = {
      cluster: "hudLayout:clusterNote",
      inventory: "hudLayout:inventoryNote",
      menu: "hudLayout:menuNote",
      arrows: "hudLayout:arrowsNote",
      sprint: "hudLayout:sprintNote",
      effects: "hudLayout:effectsNote",
      zoom: "hudLayout:zoomNote",
      drop: "hudLayout:dropNote"
    };

    function Zl() {
      const {
        t: CC
      } = (0, oC.E)(), DC = (0, jC.ib)(), {
        clientEscMenuOptions: lC
      } = (0, bC.n)(["clientEscMenuOptions"]), PC = (0, SC.i)(), AC = DC.hudLayouts[PC], [KC, LC] = (0, aC.useState)(null), {
        rowIconsOpen: cC,
        onRowIconsOpen: hC,
        select: QC
      } = function(CC, DC) {
        const [lC, oC] = (0, aC.useState)((() => jC.K.some((DC => void 0 !== CC.hudElements[DC] || CC.hudLocked.includes(DC))))), PC = (0, aC.useCallback)((CC => {
          DC(CC), (0, jC.S)(CC) && oC(!0)
        }), [DC]);
        return {
          rowIconsOpen: lC,
          onRowIconsOpen: oC,
          select: PC
        }
      }(AC, LC), [rC, yC] = (0, aC.useState)([]), [iC, XC] = (0, aC.useState)(null), [RC, EC] = RD(), nC = (0, aC.useCallback)(((CC, DC, lC) => {
        yC(DC), EC(lC);
        const oC = Object.keys(CC);
        XC((CC => (null === CC || void 0 === CC ? void 0 : CC.size) === oC.length && oC.every((DC => CC.has(DC))) ? CC : new Set(oC)))
      }), [EC]), {
        gameState: uC
      } = (0, bC.n)(["gameState"]), BC = (0, xl.i)(), ZC = (0, nl.p)(), [UC] = (0, aC.useState)((() => {
        var CC, DC, lC, oC;
        return "inGame" === uC ? (0, DD.t)(document, BC, {
          rightOfCamera: null !== (CC = null === (DC = ZC.rightOfCamera) || void 0 === DC ? void 0 : DC.icon) && void 0 !== CC ? CC : null,
          leftEnd: null !== (lC = null === (oC = ZC.leftEnd) || void 0 === oC ? void 0 : oC.icon) && void 0 !== lC ? lC : null
        }) : DD.d
      })), TC = (0, aC.useRef)(null), MC = (0, aC.useRef)(null), IC = function(CC) {
        const [DC, lC] = (0, aC.useState)((() => .4 * window.innerHeight));
        return (0, aC.useLayoutEffect)((() => {
          var DC;
          const oC = null === (DC = CC.current) || void 0 === DC ? void 0 : DC.closest(".SettingsMenuRight");
          if (!oC) return;
          const aC = () => {
            const CC = oC.clientHeight < Ul ? .4 : .5;
            lC(Math.max(80, oC.clientHeight * CC - 24))
          };
          aC();
          const PC = new ResizeObserver(aC);
          return PC.observe(oC), () => {
            PC.disconnect()
          }
        }), [CC]), DC
      }(MC), eC = (0, El.s)(lC.joystickMode), qC = lC.touchActionButtons, tC = (0, aC.useMemo)((() => (0, DD.s)(UC, qC)), [UC, qC]), FC = (0, aC.useMemo)((() => new Set((0, DD.r)(UC, qC).map((CC => DD.g[CC])))), [UC, qC]);
      (0, aC.useEffect)((() => {
        (0, wC.reportAnalyticsClick)({
          id: "hud_layout.open"
        })
      }), []);
      const [JC, OC] = (0, aC.useState)(!1), [WC, mC] = (0, aC.useState)(!1), fC = (0, aC.useRef)(null);
      bl(fC, !WC);
      const [GC, gC] = (0, aC.useState)(!1), zC = (0, aC.useCallback)((() => {
        gC(!1)
      }), []), NC = (0, aC.useMemo)((() => new Set(AC.hudLocked)), [AC.hudLocked]), pC = CC => {
        var DC, lC;
        const oC = (0, jC.s)(),
          aC = CC(oC);
        (0, jC.eb)(null !== (DC = null === (lC = TC.current) || void 0 === lC ? void 0 : lC.keepLocks(oC, aC)) && void 0 !== DC ? DC : aC)
      }, CD = (CC, DC) => {
        pC((lC => (0, jC.lb)(lC, PC, CC, DC)))
      }, lD = (CC, DC, lC) => {
        CD(CC, {
          dx: DC,
          dy: lC
        }), (0, wC.reportAnalyticsClick)({
          id: "hud_layout.edit",
          value: `move:${CC}`
        })
      }, oD = (CC, DC) => {
        pC((lC => (0, jC.nb)(lC, PC, CC, DC)))
      }, aD = CC => {
        const DC = dC.j[CC];
        return (DC.move || DC.scale) && ("joystick" !== CC || eC) && !(0, YC.y)(CC, AC.hudElements[CC])
      }, PD = CC => dC.j[CC].move && ("joystick" !== CC || eC) && !NC.has(CC), AD = new Set(dC.m.map((CC => CC.id)).filter((CC => {
        const DC = (0, jC.S)(CC) && !UC.rowIcons.includes(CC) || jC.z[CC].hiddenByDefault && !(0, DD.n)(UC, CC);
        return null === iC || iC.has(CC) || (0, jC.x)(AC.hudElements, CC) && !DC
      }))), KD = {
        present: AD,
        actionButtons: qC,
        keyNames: tC,
        scaleCaps: RC,
        sizeBesidePreview: JC,
        elements: AC.hudElements,
        selected: KC,
        onSelect: QC,
        rowIconsOpen: cC,
        onRowIconsOpen: hC,
        onScalePreview: (CC, DC) => {
          var lC;
          null === (lC = TC.current) || void 0 === lC || lC.setScale(CC, DC)
        },
        onScale: (CC, DC) => {
          CD(CC, {
            scale: DC
          }), (0, wC.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `size:${CC}`
          })
        },
        onHidden: (CC, DC) => {
          CD(CC, {
            hidden: DC
          }), (0, wC.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `${DC?"hide":"show"}:${CC}`
          })
        },
        onReset: CC => {
          CD(CC, jC.e)
        },
        locked: NC,
        lockable: aD,
        onLocked: oD,
        note: (DC, lC) => {
          const oC = lC && rC.length > 0 ? CC("hudLayout:overlapsNote", {
            names: (0, dC.u)(rC, qC, CC, tC)
          }) : null;
          if (lC && VC(DC, eC)) return (0, xC.jsxs)(xC.Fragment, {
            children: [oC && (0, xC.jsx)("span", {
              children: oC
            }), (0, xC.jsx)("span", {
              children: CC("hudLayout:floatingJoystickNote")
            }), !JC && (0, xC.jsx)(HC, {})]
          });
          if (oC) return oC;
          const aC = lC && NC.has(DC) ? CC("hudLayout:lockedNote") : null,
            PC = lC && FC.has(DC) ? CC("hudLayout:contextSlotNote") : null;
          if (aC || PC) return (0, xC.jsxs)(xC.Fragment, {
            children: [aC && (0, xC.jsx)("span", {
              children: aC
            }), PC && (0, xC.jsx)("span", {
              children: PC
            })]
          });
          if (lC && (0, YC.y)(DC, AC.hudElements[DC]) && PD(DC)) return CC("hudLayout:rowIconNote");
          const KC = sl[DC];
          return lC && KC ? CC(KC) : (0, dC.A)(DC) && (0, jC.x)(AC.hudElements, DC) ? CC("hudLayout:inventoryHiddenNote", {
            name: (0, dC.x)(DC, qC, CC, tC)
          }) : null
        }
      };
      return (0, xC.jsxs)("div", {
        ref: MC,
        className: "HudLayoutSettings",
        children: [(0, xC.jsxs)("div", {
          ref: fC,
          className: "HudLayoutBody",
          children: [(0, xC.jsx)("div", {
            className: "HudLayoutOrientation",
            children: CC("landscape" === PC ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
          }), (0, xC.jsx)(Rl, {
            preview: {
              layout: DC,
              orientation: PC,
              selected: KC,
              onSelect: QC,
              onMove: lD,
              canMove: PD,
              actionButtons: qC,
              joystickFixed: eC,
              presence: UC,
              keyNames: tC,
              maxHeight: IC,
              apiRef: TC,
              onMeasured: nC,
              onReady: mC,
              lockable: aD
            },
            quick: {
              layout: AC,
              actionButtons: qC,
              keyNames: tC,
              scaleCaps: RC,
              overlaps: rC,
              onScale: KD.onScale,
              onHidden: KD.onHidden,
              onReset: KD.onReset,
              locked: NC,
              lockable: aD,
              onLocked: oD
            },
            onFullScreen: () => {
              gC(!0)
            },
            resting: GC,
            onSidePanel: OC
          }), GC && (0, xC.jsx)(hl, {
            layout: DC,
            orientation: PC,
            selected: KC,
            onSelect: QC,
            onMove: lD,
            canMove: PD,
            actionButtons: qC,
            joystickFixed: eC,
            presence: UC,
            keyNames: tC,
            onScale: KD.onScale,
            onHidden: KD.onHidden,
            onReset: KD.onReset,
            locked: NC,
            lockable: aD,
            onLocked: oD,
            apiRef: TC,
            onClose: zC
          }), (0, xC.jsx)(Bl, {
            safe: AC.hudSafe,
            onCommit: CC => {
              pC((DC => (0, jC.ob)(DC, PC, CC)))
            },
            onPreview: CC => {
              var DC;
              null === (DC = TC.current) || void 0 === DC || DC.setSafe(CC)
            }
          }), (0, xC.jsx)(kC.c, {
            label: CC("hudLayout:snapCentre"),
            checked: DC.hudSnapCentre,
            onClick: CC => {
              (0, jC.db)(CC)
            },
            circleInfoText: CC("hudLayout:snapCentreInfo")
          }), (0, xC.jsx)(Xl, {
            ...KD
          }), (0, xC.jsx)(kC.d, {
            label: CC("hudLayout:shape"),
            options: jC.M.map((DC => ({
              value: DC,
              label: CC(`hudLayout:shape_${DC}`)
            }))),
            value: DC.hudShape,
            onChange: CC => {
              pC((DC => ({
                ...DC,
                hudShape: CC
              }))), (0, wC.reportAnalyticsClick)({
                id: "hud_layout.shape",
                value: CC
              })
            }
          }), (0, xC.jsx)(kC.f, {
            name: CC("hudLayout:opacity"),
            min: jC.i,
            max: 1,
            step: .05,
            initValue: DC.hudKeyOpacity,
            format: CC => `${Math.round(100*CC)}%`,
            circleInfoText: CC("hudLayout:opacityInfo"),
            onChange: CC => {
              var DC;
              null === (DC = TC.current) || void 0 === DC || DC.setKeyStyle({
                hudKeyOpacity: CC
              })
            },
            onChangeComplete: CC => {
              (0, jC.ab)(CC), (0, wC.reportAnalyticsClick)({
                id: "hud_layout.edit",
                value: "opacity"
              })
            }
          }), (0, xC.jsx)(rl, {
            colour: DC.hudKeyColour,
            previewApi: TC
          })]
        }), (0, xC.jsx)(vC.J, {
          className: "HudLayoutResetAll",
          analyticsClick: {
            id: "hud_layout.reset_all"
          },
          onClick: () => {
            !async function() {
              const CC = sC.NotificationProvider.showPromptPopup({
                title: "hudLayout:resetAllTitle",
                subtitle: "hudLayout:resetAllSubtitle",
                confirmText: "hudLayout:resetAllConfirm",
                cancelText: "general:cancel",
                destructive: !0
              });
              !0 === await CC.getResult() && (0, jC.T)()
            }()
          },
          children: CC("hudLayout:resetAll")
        })]
      })
    }
    const Ul = 350;
    const Tl = [function() {
      const {
        t: CC
      } = (0, oC.E)(), [DC, lC] = (0, aC.useState)(!1), PC = (0, aC.useRef)(null);
      return (0, aC.useEffect)((() => {
        var CC;
        DC && (null === (CC = PC.current) || void 0 === CC || CC.scrollIntoView({
          block: "start",
          behavior: "smooth"
        }))
      }), [DC]), (0, xC.jsxs)("div", {
        className: "HudLayoutSection",
        children: [(0, xC.jsx)(ZC.d, {
          ref: PC,
          icon: "arrows-up-down-left-right",
          title: CC("hudLayout:title"),
          sub: CC("hudLayout:entrySub"),
          expanded: DC,
          onClick: () => {
            lC(!DC)
          }
        }), DC && (0, xC.jsx)(Zl, {})]
      })
    }, function() {
      const {
        t: CC
      } = (0, oC.E)(), {
        gameState: DC
      } = (0, bC.n)(["gameState"]), lC = (0, uC.n)((0, QC.h)("runningSpeed"), (0, QC.h)("walkingSpeed")), aC = !(0, jC.x)((0, SC.f)().hudElements, "sprint");
      return "inGame" !== DC || lC ? (0, xC.jsx)(kC.c, {
        label: CC("touchSettings:sprintKey"),
        checked: aC,
        onClick: CC => {
          (0, jC.X)("sprint", !CC), (0, wC.reportAnalyticsClick)({
            id: "touch_settings.sprint_key",
            value: CC ? "show" : "hide"
          })
        },
        circleInfoText: CC("touchSettings:sprintKeyInfo")
      }) : null
    }, function() {
      const {
        t: CC
      } = (0, oC.E)(), {
        joystickMode: DC,
        touchSpeedCurve: lC,
        autorun: aC,
        jumpLock: PC,
        touchEdgeGuard: AC
      } = (0, bC.n)(["clientEscMenuOptions"]).clientEscMenuOptions;
      return (0, xC.jsxs)(xC.Fragment, {
        children: [(0, xC.jsx)(kC.d, {
          label: CC("settingsMenu:joystick"),
          options: EC.zb.map((DC => ({
            value: DC,
            label: CC(nC[DC])
          }))),
          value: DC,
          onChange: CC => {
            bC.e.setClientEscMenuOptions({
              joystickMode: CC
            })
          },
          circleInfoText: CC("settingsMenu:joystickInfo")
        }), (0, xC.jsx)(kC.c, {
          label: CC("settingsMenu:preciseWalking"),
          checked: lC,
          onClick: CC => {
            bC.e.setClientEscMenuOptions({
              touchSpeedCurve: CC
            })
          },
          circleInfoText: CC("settingsMenu:preciseWalkingInfo")
        }), (0, xC.jsx)(kC.c, {
          label: CC("settingsMenu:autoRun"),
          checked: aC,
          onClick: CC => {
            bC.e.setClientEscMenuOptions({
              autorun: CC
            })
          },
          circleInfoText: CC("settingsMenu:autoRunInfo")
        }), (0, xC.jsx)(kC.c, {
          label: CC("settingsMenu:jumpLock"),
          checked: PC,
          onClick: CC => {
            bC.e.setClientEscMenuOptions({
              jumpLock: CC
            })
          },
          circleInfoText: CC("settingsMenu:jumpLockInfo")
        }), (0, xC.jsx)(kC.c, {
          label: CC("touchSettings:stopAtEdges"),
          checked: AC,
          onClick: CC => {
            bC.e.setClientEscMenuOptions({
              touchEdgeGuard: CC
            })
          },
          circleInfoText: CC("touchSettings:stopAtEdgesInfo")
        })]
      })
    }, function() {
      return (0, xC.jsx)(RC.c, {})
    }, function() {
      const {
        t: CC
      } = (0, oC.E)(), {
        clientEscMenuOptions: DC
      } = (0, bC.n)(["clientEscMenuOptions"]);
      return (0, BC.c)() ? (0, xC.jsx)(kC.c, {
        label: CC("settingsMenu:vibration"),
        checked: DC.vibration,
        onClick: CC => {
          bC.e.setClientEscMenuOptions({
            vibration: CC
          })
        },
        circleInfoText: CC("settingsMenu:vibrationInfo")
      }) : null
    }];

    function dl() {
      return (0, xC.jsx)(xC.Fragment, {
        children: Tl.map(((CC, DC) => (0, xC.jsx)(CC, {}, DC)))
      })
    }
    var Ml = lC(10176),
      Il = lC(10168),
      el = lC(1929);

    function ql() {
      const {
        t: CC
      } = (0, oC.E)(), DC = (0, Ml.k)(), lC = Il.e.filter((CC => void 0 !== DC[CC])).length;
      return (0, xC.jsx)("div", {
        className: "ControlsContainer QuickChatPhrasesSection",
        children: (0, xC.jsxs)(Ol, {
          title: CC("quickChat:settingsTitle"),
          defaultOpen: !1,
          children: [Il.e.map(((CC, lC) => (0, xC.jsx)(tl, {
            phraseKey: CC,
            number: lC + 1,
            custom: DC[CC]
          }, CC))), lC > 1 && (0, xC.jsx)(vC.J, {
            className: "QuickChatPhrasesResetAll",
            onClick: Ml.e,
            children: CC("quickChat:resetAll")
          })]
        })
      })
    }

    function tl(CC) {
      let {
        phraseKey: DC,
        number: lC,
        custom: PC
      } = CC;
      const {
        t: AC
      } = (0, oC.E)(), KC = AC(DC), LC = null !== PC && void 0 !== PC ? PC : KC, bC = (0, aC.useRef)(null);
      return (0, aC.useEffect)((() => {
        const CC = bC.current;
        return () => {
          var lC;
          CC && (null !== (lC = (0, Ml.c)()[DC]) && void 0 !== lC ? lC : KC) === LC && (0, Ml.j)(DC, CC.value, KC)
        }
      }), [DC, KC, LC]), (0, xC.jsxs)("div", {
        className: "ControlRow QuickChatPhraseRow",
        children: [(0, xC.jsx)(el.c, {
          domRef: bC,
          className: "QuickChatPhraseInput",
          defaultValue: LC,
          maxLength: CD.kd,
          ariaLabel: AC("quickChat:phraseNumber", {
            number: lC
          }),
          onEnter: () => {
            var CC;
            null === (CC = bC.current) || void 0 === CC || CC.blur()
          },
          onBlur: () => {
            var CC;
            const lC = bC.current;
            lC && ((0, Ml.j)(DC, lC.value, KC), lC.value = null !== (CC = (0, Ml.c)()[DC]) && void 0 !== CC ? CC : KC)
          }
        }, LC), (0, xC.jsx)(vC.P, {
          className: "QuickChatPhraseReset",
          disabled: void 0 === PC,
          ariaLabel: AC("quickChat:resetPhrase", {
            number: lC
          }),
          onClick: () => {
            (0, Ml.f)(DC)
          },
          children: (0, xC.jsx)(TC.b, {
            name: "rotate-left"
          })
        })]
      })
    }
    var Fl = lC(5387);

    function Jl() {
      const {
        t: CC
      } = (0, oC.E)(), {
        isTouchScreen: DC,
        clientEscMenuOptions: lC,
        gameState: AC
      } = (0, bC.n)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), KC = (0, QC.h)("ezBridging"), LC = (0, QC.h)("ezTowering"), yC = "inGame" !== AC || !0 === KC, iC = (0, rC.f)(), RC = null !== iC && ("inGame" !== AC || !0 === LC), [, EC] = (0, aC.useReducer)((CC => CC + 1), 0), nC = (0, XC.f)(), [wC, uC] = (0, aC.useState)(Fl.d);
      return (0, xC.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [nC && (0, xC.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, xC.jsx)("div", {
            children: CC("controller:settingsControlsNote")
          }), (0, xC.jsx)(vC.P, {
            onClick: () => {
              bC.e.set({
                openSettingsCategory: "controller"
              })
            },
            children: CC("controller:settingsOpenController")
          })]
        }), (0, cC.isTouchscreen)() && !(0, cC.isMobile)() ? (0, xC.jsx)(xC.Fragment, {
          children: (0, xC.jsx)(kC.c, {
            label: CC("settingsMenu:useTouchControls"),
            checked: wC,
            onClick: CC => {
              (0, Fl.c)(CC), uC(CC)
            }
          })
        }) : null, DC && (0, xC.jsx)(dl, {}), (DC || nC) && (0, xC.jsx)(ql, {}), yC && (0, xC.jsx)(kC.c, {
          label: CC("settingsMenu:ezBridging"),
          checked: lC.ezBridging,
          onClick: CC => {
            bC.e.setClientEscMenuOptions({
              ezBridging: CC
            })
          },
          circleInfoText: CC("settingsMenu:ezBridgingInfo")
        }), RC && (0, xC.jsx)(kC.c, {
          label: CC("settingsMenu:ezTowering"),
          checked: lC.ezTowering,
          onClick: CC => {
            bC.e.setClientEscMenuOptions({
              ezTowering: CC
            })
          },
          circleInfoText: CC("jump" === iC ? "ezTowering:jumpInfo" : "settingsMenu:ezToweringInfo")
        }), (0, xC.jsx)(kC.c, {
          label: CC("settingsMenu:crouchToggle"),
          checked: lC.crouchIsToggle,
          onClick: CC => {
            bC.e.setClientEscMenuOptions({
              crouchIsToggle: CC
            })
          },
          circleInfoText: CC("settingsMenu:crouchToggleInfo")
        }), (0, xC.jsx)(kC.c, {
          label: CC("settingsMenu:hideUiToggle"),
          checked: lC.hideUiIsToggle,
          onClick: CC => {
            bC.e.setClientEscMenuOptions({
              hideUiIsToggle: CC
            })
          },
          circleInfoText: CC("settingsMenu:hideUiToggleInfo")
        }), "mouseOnly" !== (0, hC.c)() && (0, xC.jsx)(kC.f, {
          name: CC("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: lC.touchscreenSensitivity,
          onChange: CC => {
            bC.e.setClientEscMenuOptions({
              touchscreenSensitivity: CC
            })
          }
        }), !(0, cC.isMobile)() && (0, xC.jsx)(kC.f, {
          name: CC("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: lC.mouseSensitivity,
          onChange: CC => {
            bC.e.setClientEscMenuOptions({
              mouseSensitivity: CC
            })
          }
        }), !(0, cC.isMobile)() && (0, xC.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, xC.jsx)("div", {
            className: "SliderText",
            children: CC("settingsMenu:keyBindings")
          }), PC.d.map((DC => (0, xC.jsx)(Ol, {
            title: CC(DC.name.translationKey, DC.name.params),
            defaultOpen: PC.g.has(DC.id),
            children: DC.actions.map((CC => (0, xC.jsx)(Vl, {
              noaAction: CC,
              forceUpdate: EC,
              clashesWith: DC.clashesWith,
              showPadGlyph: nC
            }, CC)))
          }, DC.name.translationKey))), (0, xC.jsx)(vC.J, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, PC.I)(), EC()
            },
            children: CC("controls:resetBindings")
          })]
        })]
      })
    }

    function Ol(CC) {
      let {
        title: DC,
        defaultOpen: lC,
        children: oC
      } = CC;
      const [PC, AC] = (0, aC.useState)(lC);
      return (0, xC.jsxs)("div", {
        className: LC()("ControlsSection", {
          Collapsed: !PC
        }),
        children: [(0, xC.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            AC(!PC)
          },
          children: [(0, xC.jsx)("div", {
            className: "ControlsSectionTitle",
            children: DC
          }), (0, xC.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), PC && (0, xC.jsx)("div", {
          className: "ControlsSectionRows",
          children: oC
        })]
      })
    }

    function Vl(CC) {
      let {
        noaAction: DC,
        forceUpdate: lC,
        clashesWith: KC,
        showPadGlyph: bC
      } = CC;
      const {
        t: cC
      } = (0, oC.E)(), hC = (0, iC.b)(DC), [kC, QC] = (0, aC.useState)(!1), [rC, XC] = (0, aC.useState)("controls:clickToEnterNewBinding"), [RC, EC] = (0, aC.useState)(null), [nC, wC] = (0, aC.useState)(null), uC = (0, aC.useRef)(null);
      (0, aC.useEffect)((() => {
        kC && uC.current && uC.current.focus()
      }), [kC]);
      const jC = PC.x[DC].filter((CC => AC.i[CC]));
      let SC = null;
      const BC = [],
        sC = KC.flatMap((CC => {
          var DC, lC;
          return null !== (DC = null === (lC = PC.d.find((DC => DC.id === CC))) || void 0 === lC ? void 0 : lC.actions) && void 0 !== DC ? DC : []
        }));
      for (const oC of sC) {
        if (oC === DC) continue;
        const CC = PC.x[oC];
        for (const DC of CC) jC.includes(DC) && BC.push(cC(PC.z[oC].translationKey, PC.z[oC].params))
      }
      BC.length > 0 && (SC = cC("controls:sharedBindingsWarning") + " ", SC += BC.join(", "));
      const ZC = () => {
          QC(!1), EC(null), XC("controls:clickToEnterNewBinding"), wC(null)
        },
        UC = () => "BindingInput_" + DC;
      return (0, xC.jsxs)("div", {
        className: LC()("ControlRow", {
          WarningBorder: null !== SC
        }),
        children: [(0, xC.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, xC.jsxs)("div", {
            className: "ControlName",
            children: [cC(PC.z[DC].translationKey, PC.z[DC].params), bC && hC && (0, xC.jsx)(yC.d, {
              glyph: hC,
              className: "ControlPadGlyph"
            })]
          }), (0, xC.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, xC.jsxs)("div", {
              className: "ControlBindingsList",
              children: [jC.map((CC => (0, xC.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, xC.jsx)("div", {
                  children: (0, PC.n)(CC)
                }), (0, xC.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const oC = (0, PC.D)(DC, CC);
                    oC.isError() ? wC(oC.asError().message) : wC(null), lC()
                  },
                  children: "\xd7"
                })]
              }, CC))), !kC && (0, xC.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                onClick: () => {
                  QC(!0), wC(null)
                },
                children: (0, xC.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), kC && (0, xC.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, xC.jsxs)("div", {
                className: "InputContainer",
                children: [(0, xC.jsx)("div", {
                  className: "InputOverlay",
                  children: RC ? (0, PC.n)(RC) : (0, xC.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: cC(rC)
                  })
                }), (0, xC.jsx)("input", {
                  ref: uC,
                  id: UC(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: CC => {
                    if ("Escape" === CC.code) return ZC(), CC.preventDefault(), void CC.stopPropagation();
                    const DC = CC.code;
                    AC.e.includes(DC) ? (wC(null), EC(DC)) : (wC("controls:keyIsReserved"), EC(null)), CC.preventDefault(), CC.stopPropagation()
                  },
                  onMouseDown: CC => {
                    const DC = "Mouse" + (CC.button + 1);
                    document.activeElement && document.activeElement.id === UC() ? AC.e.includes(DC) ? (wC(null), EC(DC)) : (wC("controls:keyIsReserved"), EC(null)) : XC("controls:enterNewBinding"), CC.stopPropagation()
                  },
                  onBlur: () => {
                    XC("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, xC.jsx)(vC.f, {
                onPointerDown: CC => {
                  CC.preventDefault()
                },
                onClick: () => {
                  (0, PC.c)(DC, RC), lC(), ZC()
                },
                className: "ControlBindingAddButton",
                disabled: null === RC,
                children: cC("general:add")
              }), (0, xC.jsx)("div", {
                className: "ControlBindingAddCancel",
                onClick: () => {
                  ZC()
                },
                children: "\xd7"
              })]
            }), nC && (0, xC.jsx)("div", {
              className: "ControlBindingError",
              children: cC(nC)
            })]
          })]
        }), SC && (0, xC.jsx)("div", {
          className: "ControlRowWarning",
          children: SC
        })]
      })
    }
  },
  10270: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => AC
    });
    var oC = lC(81),
      aC = lC(1581),
      PC = lC(1431);
    const AC = (0, oC.forwardRef)((function(CC, DC) {
      let {
        icon: lC,
        title: oC,
        sub: AC,
        expanded: KC,
        onClick: LC
      } = CC;
      return (0, PC.jsxs)("button", {
        ref: DC,
        type: "button",
        className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
        "aria-expanded": KC,
        onClick: LC,
        children: [(0, PC.jsx)(aC.b, {
          name: lC,
          className: "FeaturedSettingsEntryIcon"
        }), (0, PC.jsxs)("span", {
          className: "FeaturedSettingsEntryText",
          children: [(0, PC.jsx)("span", {
            className: "FeaturedSettingsEntryTitle",
            children: oC
          }), (0, PC.jsx)("span", {
            className: "FeaturedSettingsEntrySub",
            children: AC
          })]
        }), (0, PC.jsx)("span", {
          className: "FeaturedSettingsEntryChevron",
          children: "\u25be"
        })]
      })
    }))
  },
  10304: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => AC
    });
    var oC = lC(1214),
      aC = lC.n(oC),
      PC = lC(1431);

    function AC(CC) {
      let {
        label: DC,
        value: lC,
        swatches: oC,
        customLabel: AC,
        onChange: KC
      } = CC;
      const LC = !oC.some((CC => CC.colour === lC));
      return (0, PC.jsxs)("div", {
        className: "SettingBox SettingsColourRow",
        children: [(0, PC.jsx)("div", {
          className: "SliderText",
          children: DC
        }), (0, PC.jsxs)("div", {
          className: "SettingsSwatches",
          role: "radiogroup",
          "aria-label": DC,
          children: [oC.map((CC => (0, PC.jsx)("button", {
            type: "button",
            role: "radio",
            "aria-checked": CC.colour === lC,
            "aria-label": CC.label,
            "data-pad-focusable": !0,
            className: aC()("SettingsSwatch", {
              Selected: CC.colour === lC
            }),
            style: {
              background: CC.colour
            },
            onClick: () => {
              KC(CC.colour)
            }
          }, CC.colour))), (0, PC.jsx)("label", {
            className: aC()("SettingsSwatch SettingsSwatchCustom", {
              Selected: LC
            }),
            style: LC ? {
              background: lC
            } : void 0,
            title: AC,
            "data-pad-focusable": !0,
            children: (0, PC.jsx)("input", {
              type: "color",
              "aria-label": AC,
              value: lC,
              onChange: CC => {
                KC(CC.target.value)
              }
            })
          })]
        })]
      })
    }
  },
  10078: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => iC,
      i: () => yC,
      l: () => bC,
      o: () => XC,
      p: () => RC,
      q: () => hC
    });
    var oC = lC(1920),
      aC = lC(2011);
    const PC = CC => CC >= 56320 && CC <= 57343,
      AC = CC => CC >= 55296 && CC <= 56319,
      KC = (CC, DC) => DC >= 2 && PC(CC.charCodeAt(DC - 1)) && AC(CC.charCodeAt(DC - 2)) ? DC - 2 : Math.max(0, DC - 1),
      LC = (CC, DC) => {
        let lC;
        var oC, aC;
        return lC = CC.start !== CC.end ? DC < 0 ? CC.start : CC.end : DC < 0 ? KC(CC.value, CC.start) : (oC = CC.value, (aC = CC.start) + 1 < oC.length && AC(oC.charCodeAt(aC)) && PC(oC.charCodeAt(aC + 1)) ? aC + 2 : Math.min(oC.length, aC + 1)), {
          value: CC.value,
          start: lC,
          end: lC
        }
      },
      vC = ["text", "search", "url", "email", "tel", "password", "number"],
      bC = CC => !(!(0, aC.b)(CC) || CC.isContentEditable || CC.hasAttribute("data-pad-no-osk")) && (CC instanceof HTMLTextAreaElement || CC instanceof HTMLInputElement && vC.includes(CC.type)),
      cC = CC => null !== CC.selectionStart,
      hC = CC => {
        var DC, lC;
        const {
          value: oC
        } = CC;
        return {
          value: oC,
          start: null !== (DC = CC.selectionStart) && void 0 !== DC ? DC : oC.length,
          end: null !== (lC = CC.selectionEnd) && void 0 !== lC ? lC : oC.length
        }
      },
      kC = (CC, DC, lC) => {
        if (CC.readOnly) return;
        const aC = CC instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(aC, "value").set.call(CC, DC.value), cC(CC) && CC.setSelectionRange(DC.start, DC.end), (0, oC.g)(CC, new InputEvent("input", {
          bubbles: !0,
          inputType: lC
        }))
      };
    let QC = !1;
    const rC = (CC, DC) => !!document.execCommand(CC, !1, DC) || (QC || (QC = !0, console.warn(`execCommand("${CC}") failed; the on-screen keyboard is setting the value directly`)), !1),
      yC = (CC, DC) => {
        rC("insertText", DC) || kC(CC, function(CC, DC) {
          let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
          const oC = CC.value.slice(0, CC.start),
            aC = CC.value.slice(CC.end);
          let PC = lC < 0 ? DC.length : Math.max(0, lC - oC.length - aC.length);
          PC > 0 && PC < DC.length && AC(DC.charCodeAt(PC - 1)) && PC--;
          const KC = DC.slice(0, PC),
            LC = oC.length + KC.length;
          return {
            value: oC + KC + aC,
            start: LC,
            end: LC
          }
        }(hC(CC), DC, CC.maxLength), "insertText")
      },
      iC = CC => {
        rC("delete") || kC(CC, (CC => {
          const DC = CC.start === CC.end ? KC(CC.value, CC.start) : CC.start;
          return {
            value: CC.value.slice(0, DC) + CC.value.slice(CC.end),
            start: DC,
            end: DC
          }
        })(hC(CC)), "deleteContentBackward")
      },
      XC = (CC, DC) => {
        if (!cC(CC)) return;
        const lC = LC(hC(CC), DC);
        CC.setSelectionRange(lC.start, lC.end)
      },
      RC = CC => {
        cC(CC) && 0 === CC.selectionStart && 0 === CC.selectionEnd && CC.setSelectionRange(CC.value.length, CC.value.length)
      }
  },
  10226: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => LC
    });
    var oC = lC(22),
      aC = lC(2458),
      PC = lC(1607),
      AC = lC(1642),
      KC = lC(5276);
    const LC = async () => {
      if ((0, AC.i)()) {
        if (!0 !== await PC.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            destructive: !0
          }).getResult() || "inGame" !== oC.e.get("gameState")) return
      }
      const CC = await (0, KC.d)();
      "stay" !== CC && "inGame" === oC.e.get("gameState") && ("save" === CC && (0, KC.j)(), (0, aC.d)())
    }
  },
  10232: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => LC,
      g: () => PC,
      j: () => AC,
      m: () => aC,
      q: () => KC
    });
    var oC = lC(2243);
    const aC = "controllerPadShopOpen",
      PC = CC => oC.j.includes(CC),
      AC = CC => Object.values(CC).some((CC => !1 !== CC.canBuy && !CC.isRewardedAd)),
      KC = (CC, DC, lC) => {
        var oC, aC, AC, KC;
        const LC = CC.filter((CC => !PC(CC))),
          vC = null !== DC && CC.includes(DC) ? DC : null;
        return null !== vC && !PC(vC) && lC(vC) ? vC : null !== (oC = null !== (aC = null !== (AC = null !== (KC = LC.find(lC)) && void 0 !== KC ? KC : LC[0]) && void 0 !== AC ? AC : vC) && void 0 !== aC ? aC : CC[0]) && void 0 !== oC ? oC : null
      },
      LC = CC => CC.userInput || CC.isRewardedAd || "boolean" === typeof CC.isSelected ? null : JSON.stringify([CC.image, CC.cost, CC.currency, CC.amount, CC.customTitle, CC.buyButtonText, CC.description, CC.canBuy])
  },
  10253: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => vC,
      f: () => bC
    });
    var oC = lC(81),
      aC = lC(1692),
      PC = lC(2314),
      AC = lC(1654),
      KC = lC(1667),
      LC = lC(1431);
    const vC = () => {
        const CC = (0, AC.p)();
        if ((0, oC.useEffect)((() => {
            (0, AC.h)()
          }), []), !CC) return null;
        const {
          ControllerCategory: DC
        } = CC;
        return (0, LC.jsx)(KC.d, {
          children: (0, LC.jsx)(DC, {})
        })
      },
      bC = () => {
        var CC;
        const DC = (0, AC.p)(),
          [, lC] = (0, oC.useReducer)((CC => CC + 1), 0);
        return (0, aC.h)(PC.c, lC), null !== (CC = null === DC || void 0 === DC ? void 0 : DC.hasActivePad()) && void 0 !== CC && CC
      }
  },
  10064: (CC, DC, lC) => {
    lC.d(DC, {
      A: () => uC,
      E: () => vC,
      H: () => SC,
      I: () => nC,
      L: () => wC,
      O: () => yC,
      P: () => LC,
      R: () => bC,
      e: () => iC,
      h: () => jC,
      l: () => xC,
      o: () => EC,
      q: () => QC,
      s: () => rC,
      v: () => hC,
      z: () => kC
    });
    var oC = lC(29),
      aC = lC(1920),
      PC = lC(10070),
      AC = lC(10078),
      KC = lC(3489);
    const LC = CC => (0, AC.l)(CC),
      vC = CC => {
        const DC = CC.getBoundingClientRect();
        return {
          x: DC.left + DC.width / 2,
          y: DC.top + DC.height / 2
        }
      },
      bC = (CC, DC, lC) => ({
        bubbles: !0,
        cancelable: !0,
        composed: !0,
        view: window,
        clientX: CC.x,
        clientY: CC.y,
        screenX: CC.x,
        screenY: CC.y,
        button: DC,
        buttons: lC,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: !0
      }),
      cC = (CC, DC) => {
        (0, aC.g)(CC, DC)
      },
      hC = function(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const oC = 0 === lC ? 1 : 2;
        cC(CC, new PointerEvent("pointerdown", bC(DC, lC, oC))), cC(CC, new MouseEvent("mousedown", bC(DC, lC, oC)))
      },
      kC = function(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        cC(CC, new PointerEvent("pointerup", bC(DC, lC, 0))), cC(CC, new MouseEvent("mouseup", bC(DC, lC, 0)))
      },
      QC = function(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        hC(CC, DC, lC), kC(CC, DC, lC), cC(CC, 0 === lC ? new MouseEvent("click", bC(DC, 0, 0)) : new MouseEvent("contextmenu", bC(DC, 2, 0)))
      },
      rC = function(CC, DC, lC) {
        let {
          leaveBelow: oC = null,
          enterBelow: aC = null
        } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        if (CC !== DC) {
          if (null !== CC && void 0 !== CC && CC.isConnected) {
            const aC = {
              ...bC(lC, 0, 0),
              relatedTarget: DC
            };
            cC(CC, new PointerEvent("pointerout", aC)), cC(CC, new MouseEvent("mouseout", aC));
            const PC = CC => !!DC && CC.contains(DC) || !!oC && CC.contains(oC);
            for (let DC = CC; DC && !PC(DC); DC = DC.parentElement) cC(DC, new PointerEvent("pointerleave", {
              ...aC,
              bubbles: !1
            })), cC(DC, new MouseEvent("mouseleave", {
              ...aC,
              bubbles: !1
            }))
          }
          if (DC) {
            const oC = {
              ...bC(lC, 0, 0),
              relatedTarget: CC
            };
            cC(DC, new PointerEvent("pointerover", oC)), cC(DC, new MouseEvent("mouseover", oC));
            const PC = [],
              AC = DC => !(null === CC || void 0 === CC || !CC.isConnected) && DC.contains(CC) || !!aC && DC.contains(aC);
            for (let CC = DC; CC && !AC(CC); CC = CC.parentElement) PC.push(CC);
            for (const CC of PC.reverse()) cC(CC, new PointerEvent("pointerenter", {
              ...oC,
              bubbles: !1
            })), cC(CC, new MouseEvent("mouseenter", {
              ...oC,
              bubbles: !1
            }));
            cC(DC, new PointerEvent("pointermove", bC(lC, 0, 0))), cC(DC, new MouseEvent("mousemove", bC(lC, 0, 0)))
          }
        } else DC && (cC(DC, new PointerEvent("pointermove", bC(lC, 0, 0))), cC(DC, new MouseEvent("mousemove", bC(lC, 0, 0))))
      },
      yC = CC => {
        oC.h.zb(PC.g, CC)
      },
      iC = CC => {
        if (LC(CC)) return void yC(CC);
        const DC = CC.hasAttribute("data-pad-focusable") ? CC.querySelector("a[href]") : null,
          lC = null !== DC && void 0 !== DC ? DC : CC;
        QC(lC, vC(lC))
      },
      XC = ".Dropdown-root.is-open",
      RC = CC => {
        const DC = CC.querySelector(".Dropdown-control");
        return iC(DC), DC
      },
      EC = CC => {
        var DC;
        const lC = null !== (DC = CC.closest(XC)) && void 0 !== DC ? DC : CC.querySelector(XC);
        return lC ? RC(lC) : null
      },
      xC = CC => {
        for (const DC of document.querySelectorAll(XC)) DC.contains(CC) || RC(DC)
      },
      nC = CC => null !== CC.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
      wC = CC => {
        const DC = CC ? document.elementFromPoint(CC.x, CC.y) : null;
        return !(null === DC || void 0 === DC || !DC.closest("[data-pad-repeat]"))
      },
      uC = CC => {
        var DC;
        return null !== (DC = [...CC.querySelectorAll("[data-pad-back]")].find(KC.n)) && void 0 !== DC ? DC : null
      },
      jC = CC => {
        const DC = uC(CC);
        return !!DC && (iC(DC), !0)
      },
      SC = CC => {
        var DC, lC, oC, aC;
        return null !== (DC = null !== (lC = null !== (oC = CC.getAttribute("data-pad-key")) && void 0 !== oC ? oC : CC.getAttribute("href")) && void 0 !== lC ? lC : null === (aC = CC.querySelector("a[href]")) || void 0 === aC ? void 0 : aC.getAttribute("href")) && void 0 !== DC ? DC : null
      }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);