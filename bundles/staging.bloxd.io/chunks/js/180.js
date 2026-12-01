export const id = 180;
export const ids = [180];
export const modules = {
  10285: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => br
    });
    var pr = tr(26),
      sr = tr(1317),
      Kr = tr(6259),
      Cr = tr(1423);

    function br(rr) {
      let {
        note: Lr
      } = rr;
      const {
        t: tr
      } = (0, sr.z)(), {
        clientEscMenuOptions: br
      } = (0, pr.q)(["clientEscMenuOptions"]);
      return (0, Cr.jsx)(Kr.c, {
        label: tr("touchSettings:actionButtons"),
        checked: br.touchActionButtons,
        onClick: rr => {
          pr.d.setClientEscMenuOptions({
            touchActionButtons: rr
          })
        },
        circleInfoText: tr("touchSettings:actionButtonsInfo"),
        note: Lr
      })
    }
  },
  10273: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => dt,
      e: () => At
    });
    var pr = tr(1317),
      sr = tr(72),
      Kr = tr(2309),
      Cr = tr(2318),
      br = tr(1218),
      kr = tr.n(br),
      Sr = tr(1678),
      Rr = tr(26),
      Nr = tr(107),
      yr = tr(122),
      qr = tr(6259),
      Br = tr(3644),
      ar = tr(289),
      er = tr(2324),
      Zr = tr(2330),
      vr = tr(10278),
      wr = tr(10285),
      xr = tr(375),
      jr = tr(1423);
    const gr = {
      floating: "settingsMenu:joystickFloating",
      fixed_shown: "settingsMenu:joystickFixed",
      fixed_hidden: "settingsMenu:joystickHidden"
    };
    var cr = tr(1703),
      lr = tr(10293),
      fr = tr(3688),
      ur = tr(3745);
    var Hr = tr(10297);
    var Er = tr(1583),
      Yr = tr(10305),
      Fr = tr(1638),
      ir = tr(1554),
      nr = tr(10314);

    function Dr(rr) {
      let {
        className: Lr,
        keepPlace: tr
      } = rr;
      return tr ? (0, jr.jsx)("div", {
        className: kr()(Lr, "Placeholder")
      }) : null
    }

    function Tr(rr) {
      let {
        id: Lr,
        elements: tr,
        actionButtons: sr,
        keyNames: Kr,
        className: Cr,
        keepPlace: br,
        onHidden: kr
      } = rr;
      const {
        t: Rr
      } = (0, pr.z)();
      if (!nr.f[Lr].hide) return (0, jr.jsx)(Dr, {
        className: Cr,
        keepPlace: br
      });
      const Nr = (0, fr.z)(tr, Lr);
      return (0, jr.jsx)(Sr.I, {
        className: Cr,
        ariaLabel: Rr(Nr ? "hudLayout:showElement" : "hudLayout:hideElement", {
          name: (0, nr.w)(Lr, sr, Rr, Kr)
        }),
        pressed: !Nr,
        onClick: () => {
          kr(Lr, !Nr)
        },
        children: (0, jr.jsx)(ir.d, {
          name: Nr ? "eye-slash" : "eye"
        })
      })
    }

    function Jr(rr) {
      let {
        id: Lr,
        elements: tr,
        actionButtons: sr,
        keyNames: Kr,
        className: Cr,
        keepPlace: br,
        onlyWhenMoved: kr,
        locked: Rr,
        onReset: Nr
      } = rr;
      const {
        t: yr
      } = (0, pr.z)(), qr = nr.f[Lr], Br = (0, fr.R)(tr[Lr]);
      return !qr.move && !qr.scale || kr && Br ? (0, jr.jsx)(Dr, {
        className: Cr,
        keepPlace: br
      }) : (0, jr.jsx)(Sr.I, {
        className: Cr,
        disabled: Br || Rr,
        ariaLabel: yr("hudLayout:resetElement", {
          name: (0, nr.w)(Lr, sr, yr, Kr)
        }),
        analyticsClick: {
          id: "hud_layout.reset_element",
          value: Lr
        },
        onClick: rr => {
          kr && Or(rr.currentTarget), Nr(Lr)
        },
        children: (0, jr.jsx)(ir.d, {
          name: "rotate-left"
        })
      })
    }

    function Wr(rr) {
      let {
        id: Lr,
        actionButtons: tr,
        keyNames: sr,
        className: Kr,
        keepPlace: Cr,
        locked: br,
        lockable: kr,
        onLocked: Rr
      } = rr;
      const {
        t: Nr
      } = (0, pr.z)();
      return kr || br ? (0, jr.jsx)(Sr.I, {
        className: Kr,
        ariaLabel: Nr(br ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
          name: (0, nr.w)(Lr, tr, Nr, sr)
        }),
        pressed: br,
        active: br,
        analyticsClick: {
          id: "hud_layout.edit",
          value: `${br?"unlock":"lock"}:${Lr}`
        },
        onClick: () => {
          Rr(Lr, !br)
        },
        children: (0, jr.jsx)(ir.d, {
          name: br ? "lock" : "lock-open"
        })
      }) : (0, jr.jsx)(Dr, {
        className: Kr,
        keepPlace: Cr
      })
    }

    function Pr(rr) {
      let {
        className: Lr,
        open: tr,
        name: sr,
        onToggle: Kr
      } = rr;
      const {
        t: Cr
      } = (0, pr.z)();
      return (0, jr.jsx)(Sr.I, {
        className: Lr,
        ariaLabel: Cr(tr ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
          name: sr
        }),
        pressed: tr,
        analyticsClick: {
          id: "hud_layout.children",
          value: tr ? "close" : "open"
        },
        onClick: () => {
          Kr(!tr)
        },
        children: (0, jr.jsx)(ir.d, {
          name: tr ? "angle-up" : "angle-down"
        })
      })
    }

    function or(rr, Lr) {
      var tr;
      rr.contains(document.activeElement) && Lr.focus({
        preventScroll: !0
      }), null === (tr = (0, Fr.f)()) || void 0 === tr || tr.handOverPadFocus(rr, Lr)
    }

    function Or(rr) {
      const Lr = rr.closest("[data-hud-row]"),
        tr = null === Lr || void 0 === Lr ? void 0 : Lr.querySelector(".HudElementRowName");
      return !(!Lr || !tr) && (or(Lr, tr), !0)
    }
    const Ar = "button:not(:disabled), [role=button]:not([aria-disabled='true'])";

    function dr(rr, Lr) {
      return "joystick" === rr && !Lr
    }

    function Ir() {
      const {
        t: rr
      } = (0, pr.z)();
      return (0, jr.jsx)(Sr.I, {
        className: "HudFixJoystickButton",
        analyticsClick: {
          id: "hud_layout.fix_joystick"
        },
        onClick: rr => {
          const Lr = rr.currentTarget;
          if (!Or(Lr)) {
            const rr = function(rr) {
              var Lr, tr;
              const pr = [rr.previousElementSibling, rr.nextElementSibling].find((rr => rr instanceof HTMLElement && rr.matches(Ar)));
              return null !== (Lr = null !== pr && void 0 !== pr ? pr : null === (tr = rr.closest(".HudLayoutSidePanel, .HudFullScreenToolbar")) || void 0 === tr ? void 0 : tr.querySelector(`:is(${Ar}):not(.HudFixJoystickButton)`)) && void 0 !== Lr ? Lr : null
            }(Lr);
            rr && or(Lr, rr)
          }
          Rr.d.setClientEscMenuOptions({
            joystickMode: "fixed_shown"
          })
        },
        children: rr("hudLayout:fixJoystick")
      })
    }
    var Xr = tr(88),
      Mr = tr(1415),
      hr = tr(4643),
      mr = tr(4122),
      Gr = tr(10316),
      Qr = tr(10318),
      Vr = tr(3736),
      zr = tr(3754),
      Ur = tr(4712),
      rL = tr(388),
      LL = tr(10321);
    const tL = rr => ({
      [nr.e]: rr
    });

    function pL(rr) {
      let {
        id: Lr,
        slot: tr,
        icon: pr,
        label: Kr,
        hidden: Cr,
        className: br,
        face: Sr
      } = rr;
      const Rr = (0, sr.useRef)(null);
      return (0, sr.useLayoutEffect)((() => {
        Sr && Rr.current && (0, LL.n)(Rr.current, Sr)
      }), [Sr]), (0, jr.jsxs)("div", {
        className: kr()("TouchKeyHit", `TouchSlot${tr}`, br, {
          HudPreviewGhost: Cr.has(Lr)
        }),
        ...tL(Lr),
        children: [Sr && (0, jr.jsx)("div", {
          ref: Rr,
          className: kr()("TouchKey", {
            Labelled: Sr.classList.contains("Labelled")
          })
        }), !Sr && (0, jr.jsxs)("div", {
          className: kr()("TouchKey", {
            Labelled: void 0 !== Kr
          }),
          children: [pr && (0, jr.jsx)(ir.d, {
            name: pr
          }), void 0 !== Kr && (0, jr.jsx)("span", {
            className: "TouchKeyLabel",
            children: Kr
          })]
        })]
      })
    }

    function sL(rr) {
      let {
        item: Lr,
        selected: tr
      } = rr;
      const pr = (0, sr.useRef)(null);
      return (0, sr.useLayoutEffect)((() => {
        pr.current && (0, LL.n)(pr.current, Lr)
      }), [Lr]), (0, jr.jsx)("div", {
        ref: pr,
        className: kr()("InvenItem", {
          Selected: tr
        })
      })
    }
    const KL = {
        emotes: "face-smile",
        perspective: "video",
        scoreboard: "list",
        tasks: "bars",
        cosmetics: "shirt",
        invite: "user-plus",
        settings: "gear"
      },
      CL = rr => void 0 === rr ? {} : {
        style: {
          "--parked": rr
        }
      };

    function bL(rr) {
      let {
        id: Lr,
        hidden: tr,
        parked: pr,
        unslotted: sr = !1
      } = rr;
      return (0, jr.jsx)("div", {
        className: kr()("TopRightIcon", zr.p[Lr], {
          HudPreviewGhost: tr.has(Lr),
          [Vr.c]: void 0 !== pr,
          [Vr.e]: sr
        }),
        ...CL(pr),
        children: (0, jr.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          ...tL(Lr),
          children: (0, jr.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, jr.jsx)(ir.d, {
              name: KL[Lr]
            })
          })
        })
      })
    }

    function kL(rr) {
      let {
        portraitPhone: Lr,
        icons: tr,
        pinnedIcons: pr,
        hidden: Kr,
        moved: Cr,
        trayState: br
      } = rr;
      const Sr = Lr ? (0, Vr.C)(tr) : [],
        Rr = tr.filter((rr => "settings" === rr)),
        Nr = tr.filter((rr => "settings" !== rr && !Sr.includes(rr))).reverse(),
        yr = Sr.length > 0 && "gone" === br,
        qr = [...Rr, ...yr ? ["tray"] : [], ...Nr].filter((rr => "tray" === rr || Kr.has(rr) && !Cr.has(rr))),
        Br = rr => {
          const Lr = qr.indexOf(rr);
          return Lr < 0 ? void 0 : Lr
        },
        ar = (rr, Lr) => (0, jr.jsx)(bL, {
          id: rr,
          hidden: Kr,
          parked: Lr ? Br(rr) : void 0,
          unslotted: Lr && Kr.has(rr) && Cr.has(rr)
        }, rr);
      return (0, jr.jsxs)("div", {
        className: kr()("TopRightIcons TouchInGame", {
          Column: Lr
        }),
        children: [Rr.map((rr => ar(rr, !0))), Sr.length > 0 && (0, jr.jsxs)("div", {
          className: kr()("TopRightIcon TopRightTrayToggle Open", {
            [Vr.c]: yr
          }),
          ...CL(Br("tray")),
          children: [(0, jr.jsx)("div", {
            className: kr()("UiItemIcon SmallTextBold", {
              HudPreviewGhost: "filled" !== br
            }),
            children: (0, jr.jsx)("div", {
              className: "ScaleOnHover",
              children: (0, jr.jsx)(ir.d, {
                name: "ellipsis"
              })
            })
          }), (0, jr.jsx)("div", {
            className: "TopRightTray",
            children: Sr.map((rr => ar(rr, !1)))
          })]
        }), Nr.map((rr => (0, jr.jsxs)(sr.Fragment, {
          children: ["perspective" === rr && null !== pr.rightOfCamera && (0, jr.jsx)(SL, {
            icon: pr.rightOfCamera
          }), ar(rr, !0)]
        }, rr))), null !== pr.leftEnd && (0, jr.jsx)(SL, {
          icon: pr.leftEnd
        })]
      })
    }

    function SL(rr) {
      let {
        icon: Lr
      } = rr;
      return (0, jr.jsx)("div", {
        className: "TopRightIcon",
        children: (0, jr.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          children: (0, jr.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, jr.jsx)(ir.d, {
              name: Lr
            })
          })
        })
      })
    }

    function RL(rr) {
      let {
        next: Lr,
        hidden: tr
      } = rr;
      return (0, jr.jsx)("div", {
        className: kr()("HotBarArrow", Lr ? "Next" : "Previous", {
          HudPreviewGhost: tr
        }),
        ...tL("arrows"),
        children: (0, jr.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          children: (0, jr.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, jr.jsx)(ir.d, {
              name: Lr ? "caret-right" : "caret-left"
            })
          })
        })
      })
    }

    function NL() {
      return (0, jr.jsx)("div", {
        className: "SocialBarContainer",
        children: (0, jr.jsx)("div", {
          className: "SocialBarOuter",
          children: (0, jr.jsx)("div", {
            className: "SocialBar",
            children: (0, jr.jsx)("div", {
              className: "CondensedSocialBarInner",
              children: (0, jr.jsx)("div", {
                className: "CondensedSectionsContainer",
                children: (0, jr.jsxs)("div", {
                  className: "CondensedSections",
                  children: [(0, jr.jsxs)("div", {
                    className: "CondensedSection CondensedSectionFriendRequests",
                    children: [(0, jr.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, jr.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, jr.jsx)(ir.d, {
                        name: "user-clock"
                      })
                    })]
                  }), (0, jr.jsx)("div", {
                    className: "SocialBarDividerContainer",
                    children: (0, jr.jsx)("div", {
                      className: "SocialBarDivider"
                    })
                  }), (0, jr.jsxs)("div", {
                    className: "CondensedSection CondensedSectionOnlineFriends",
                    children: [(0, jr.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, jr.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, jr.jsx)(ir.d, {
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
    const yL = [{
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

    function qL(rr) {
      let {
        ghost: Lr
      } = rr;
      const {
        t: tr
      } = (0, pr.z)();
      return (0, jr.jsx)("div", {
        className: kr()("EffectInfosWrapper", {
          HudPreviewGhost: Lr
        }),
        ...tL("effects"),
        children: yL.map((rr => {
          let {
            icon: Lr,
            labelKey: pr,
            level: sr,
            leftMs: Kr
          } = rr;
          return (0, jr.jsxs)("div", {
            className: "EffectInfo",
            children: [(0, jr.jsx)("span", {
              className: "EffectInfoIcon HudPreviewEffectIcon",
              children: (0, jr.jsx)(ir.d, {
                name: Lr
              })
            }), (0, jr.jsxs)("div", {
              className: kr()("EffectInfoRightSide", {
                Untimed: null === Kr
              }),
              children: [(0, jr.jsxs)("div", {
                className: "EffectInfoNameWrapper",
                children: [(0, jr.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: tr(pr)
                }), sr > 1 && (0, jr.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: (0, rL.X)(sr)
                })]
              }), null !== Kr && (0, jr.jsx)("div", {
                className: "EffectInfoDuration SmallTextLight",
                children: (0, rL.pb)(Kr)
              })]
            })]
          }, pr)
        }))
      })
    }
    const BL = {
        J: "JumpKey",
        C: "CrouchKey"
      },
      aL = {
        P: {
          icon: "crosshairs",
          labelKey: "touchKeys:scope"
        },
        X: {
          icon: "feather-pointed",
          labelKey: "touchKeys:fly"
        }
      },
      eL = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      ZL = {
        0: "swords",
        1: "hammer",
        2: "cube",
        3: "cubes",
        5: "cookie"
      };

    function vL(rr) {
      let {
        presence: Lr,
        portraitPhone: tr,
        hidden: sr,
        actionButtons: Kr,
        joystickFixed: Cr,
        keysAbove: br,
        auraBar: Sr,
        trayState: Rr,
        moved: yr
      } = rr;
      const {
        t: qr
      } = (0, pr.z)(), {
        faces: Br,
        items: ar
      } = Lr, er = rr => ({
        HudPreviewGhost: (0, nr.J)(rr).some((rr => sr.has(rr)))
      });
      return (0, jr.jsxs)("div", {
        className: "InGameUi HudPreviewInGameUi",
        children: [(0, jr.jsx)("div", {
          className: "InGameHeaderContainer Touchscreen",
          children: (0, jr.jsxs)("div", {
            className: "InGameHeader",
            children: [(0, jr.jsx)("div", {
              className: "InGameHeaderLogo",
              children: "bloxd.io"
            }), (0, jr.jsx)("div", {
              className: "InGameHeaderSpacer"
            }), (0, jr.jsx)("div", {
              className: "InGameHeaderGameName",
              children: qr("hudLayout:previewGameName")
            })]
          })
        }), (0, jr.jsx)("div", {
          className: "TopLeftElements",
          children: (0, jr.jsx)("div", {
            className: "InGameHeaderAndChat",
            children: (0, jr.jsxs)("div", {
              className: "Chat",
              children: [(0, jr.jsx)("div", {
                className: "ChatMessages HideScrollbar",
                children: [qr("hudLayout:previewChatLine"), qr("hudLayout:previewChatJoined", {
                  name: "Arthur"
                }), qr("hudLayout:previewChatJoined", {
                  name: "Alex"
                })].map((rr => (0, jr.jsx)("div", {
                  className: "MessageWrapper",
                  children: (0, jr.jsx)("div", {
                    className: "TextFromServer",
                    children: (0, jr.jsx)("div", {
                      className: "IndividualText",
                      children: rr
                    })
                  })
                }, rr)))
              }), (0, jr.jsxs)("div", {
                className: "ChatIcons",
                children: [(0, jr.jsx)("button", {
                  type: "button",
                  tabIndex: -1,
                  className: kr()("ChatIconWrapper SmallTextLight", er("chat")),
                  ...tL("chat"),
                  children: (0, jr.jsx)(ir.d, {
                    name: "comment-dots",
                    className: "ChatIcon"
                  })
                }), (0, jr.jsx)("div", {
                  className: "QuickChat",
                  children: (0, jr.jsx)("button", {
                    type: "button",
                    tabIndex: -1,
                    className: kr()("QuickChatIconWrapper SmallTextLight", er("quickChat")),
                    ...tL("quickChat"),
                    children: (0, jr.jsx)(ir.d, {
                      name: "comment-smile",
                      className: "QuickChatIcon"
                    })
                  })
                })]
              })]
            })
          })
        }), (0, jr.jsx)("div", {
          className: "RightElements RightElementsTouchscreen",
          children: (0, jr.jsxs)("div", {
            className: "TopRightElements",
            children: [(0, jr.jsx)("div", {
              className: "TopRightElementsLeft",
              children: (0, jr.jsx)("div", {
                className: "TopRightIconsContainer",
                ...tL("menu"),
                children: (0, jr.jsx)(kL, {
                  portraitPhone: tr,
                  icons: Lr.rowIcons,
                  pinnedIcons: Lr.pinnedIcons,
                  hidden: sr,
                  trayState: Rr,
                  moved: yr
                })
              })
            }), Nr.featureFlags.useSocialFeatures && (0, jr.jsx)("div", {
              className: "TopRightElementsRight",
              children: (0, jr.jsx)(NL, {})
            })]
          })
        }), (0, jr.jsx)("div", {
          className: "HudPreviewCrosshair"
        }), (0, jr.jsx)("div", {
          className: "TouchInteractHit HudPreviewInteract",
          children: (0, jr.jsxs)("div", {
            className: "TouchInteractKey",
            ...tL("interact"),
            children: [(0, jr.jsx)("div", {
              className: "TouchInteractIcon",
              children: (0, jr.jsx)(ir.d, {
                name: "hand-back-point-up"
              })
            }), (0, jr.jsx)("div", {
              children: qr("hudLayout:previewInteract")
            })]
          })
        }), (0, jr.jsx)("div", {
          className: "BottomCentre",
          children: (0, jr.jsxs)("div", {
            className: "BottomElements",
            children: [(0, jr.jsx)("div", {
              className: "BottomLeftElements Touch",
              children: (0, jr.jsx)(qL, {
                ghost: sr.has("effects")
              })
            }), (0, jr.jsxs)("div", {
              className: "BottomMiddleElements",
              children: [(0, jr.jsx)("div", {
                className: "BottomScreenStatBarList",
                ...tL("hotbar"),
                children: (0, jr.jsx)("div", {
                  className: "BottomScreenStatBarWrapper",
                  children: (0, jr.jsxs)("div", {
                    className: "BottomScreenStatBarBackground",
                    children: [(0, jr.jsx)("div", {
                      className: "BottomScreenStatBar HealthBar",
                      style: {
                        transform: "scaleX(0.8)",
                        transformOrigin: "left center"
                      }
                    }), (0, jr.jsxs)("div", {
                      className: "BottomScreenStatBarText SmallTextBold",
                      children: [(0, jr.jsx)(ir.d, {
                        name: "heart"
                      }), " 80/100"]
                    })]
                  })
                })
              }), Sr && (0, jr.jsxs)("div", {
                className: "AuraBarWrapper",
                children: [(0, jr.jsxs)("div", {
                  className: "AuraBarLabel SmallTextBold",
                  children: [(0, jr.jsx)("img", {
                    className: "AuraBarLabelImage",
                    src: (0, Ur.d)("glint"),
                    alt: ""
                  }), (0, jr.jsx)("div", {
                    className: "AuraBarLabelText",
                    children: "0"
                  })]
                }), (0, jr.jsx)("div", {
                  className: "AuraBar",
                  children: (0, jr.jsx)("div", {
                    className: "AuraBarBackground",
                    style: {
                      width: "40%"
                    }
                  })
                })]
              }), (0, jr.jsx)("div", {
                className: "HotBarRow",
                children: (0, jr.jsx)("div", {
                  className: kr()("HotBarContainer Touch", {
                    KeysAbove: br
                  }),
                  children: (0, jr.jsxs)("div", {
                    className: "HotBar",
                    ...tL("hotbar"),
                    children: [(0, jr.jsxs)("div", {
                      className: kr()("TouchInventoryKeys", {
                        NoAuraBar: !Sr
                      }),
                      children: [(0, jr.jsx)("div", {
                        className: kr()("TouchInventoryKey ShopKey", er("shop"), {
                          Hidden: !Lr.shop
                        }),
                        ...tL("shop"),
                        children: (0, jr.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, jr.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, jr.jsx)(ir.d, {
                              name: "cart-shopping"
                            })
                          })
                        })
                      }), (0, jr.jsx)("div", {
                        className: kr()("TouchInventoryKey BagKey", er("bag"), {
                          Hidden: !Lr.bag
                        }),
                        ...tL("bag"),
                        children: (0, jr.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, jr.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, jr.jsx)(ir.d, {
                              name: "backpack"
                            })
                          })
                        })
                      })]
                    }), (0, jr.jsx)(RL, {
                      next: !1,
                      hidden: sr.has("arrows")
                    }), (0, jr.jsxs)("div", {
                      className: "HotBarGameItemsContainer",
                      children: [null !== ar && ar.map(((rr, Lr) => (0, jr.jsx)(sL, {
                        item: rr,
                        selected: rr.classList.contains("Selected")
                      }, Lr))), null === ar && eL.map((rr => {
                        const Lr = ZL[rr];
                        return (0, jr.jsx)("div", {
                          className: kr()("InvenItem", {
                            Selected: 0 === rr
                          }),
                          children: Lr && (0, jr.jsx)("div", {
                            className: "HudPreviewItem",
                            children: (0, jr.jsx)(ir.d, {
                              name: Lr
                            })
                          })
                        }, rr)
                      }))]
                    }), (0, jr.jsx)(RL, {
                      next: !0,
                      hidden: sr.has("arrows")
                    })]
                  })
                })
              })]
            }), (0, jr.jsx)("div", {
              className: "BottomRightElements",
              children: (0, jr.jsxs)("div", {
                className: "TouchComponentsButtons",
                children: [null !== Br && LL.j.map((rr => {
                  const Lr = Br[rr];
                  return Lr && (0, jr.jsx)(pL, {
                    id: LL.f[rr],
                    slot: rr,
                    face: Lr,
                    className: BL[rr],
                    hidden: sr
                  }, rr)
                })), (0, LL.s)(Lr, Kr).map((rr => (0, jr.jsx)(pL, {
                  id: LL.f[rr],
                  slot: rr,
                  icon: aL[rr].icon,
                  label: qr(aL[rr].labelKey),
                  className: "HudPreviewContextSlot",
                  hidden: sr
                }, rr))), null === Br && (0, jr.jsxs)(jr.Fragment, {
                  children: [(0, jr.jsx)(pL, {
                    id: "jump",
                    slot: "J",
                    icon: "arrow-up-from-line",
                    className: "JumpKey",
                    hidden: sr
                  }), (0, jr.jsx)(pL, {
                    id: "crouch",
                    slot: "C",
                    icon: "arrow-down-to-line",
                    className: "CrouchKey",
                    hidden: sr
                  }), Kr && (0, jr.jsxs)(jr.Fragment, {
                    children: [(0, jr.jsx)(pL, {
                      id: "attack",
                      slot: "A",
                      icon: "swords",
                      hidden: sr
                    }), (0, jr.jsx)(pL, {
                      id: "use",
                      slot: "U",
                      icon: "hand-back-point-up",
                      hidden: sr
                    })]
                  }), (0, LL.k)(Kr).map((rr => (0, jr.jsx)(pL, {
                    id: LL.f[rr],
                    slot: rr,
                    icon: aL[rr].icon,
                    label: qr(aL[rr].labelKey),
                    hidden: sr
                  }, rr))), (0, jr.jsx)(pL, {
                    id: "game",
                    slot: "G",
                    icon: "bolt",
                    hidden: sr
                  }), (0, jr.jsx)(pL, {
                    id: "zoom",
                    slot: "Z",
                    icon: "magnifying-glass-plus",
                    hidden: sr
                  }), (0, jr.jsx)(pL, {
                    id: "drop",
                    slot: "D",
                    icon: "hand-holding-box",
                    hidden: sr
                  })]
                })]
              })
            })]
          })
        }), (0, jr.jsxs)("div", {
          className: "TouchMovementWrapper",
          children: [(0, jr.jsx)("div", {
            className: "JoystickZone HudPreviewJoystickZone",
            children: (0, jr.jsxs)("div", {
              className: kr()("Joystick Resting HudPreviewJoystick", {
                Floating: !Cr
              }),
              ...tL("joystick"),
              children: [(0, jr.jsx)("div", {
                className: "JoystickBase"
              }), (0, jr.jsx)("div", {
                className: "JoystickKnob"
              })]
            })
          }), Lr.sprint && (0, jr.jsx)("div", {
            className: kr()("TouchSprintHit", er("sprint"), {
              AtHome: !Cr
            }),
            ...tL("sprint"),
            children: (0, jr.jsx)("div", {
              className: "TouchKey TouchSprintKey Lit",
              children: (0, jr.jsx)(ir.d, {
                name: "person-running"
              })
            })
          })]
        })]
      })
    }

    function wL() {
      const [rr, Lr] = (0, sr.useState)({}), tr = (0, sr.useCallback)((rr => {
        Lr((Lr => [...new Set([...Object.keys(Lr), ...Object.keys(rr)])].every((tr => Lr[tr] === rr[tr])) ? Lr : rr))
      }), []);
      return [rr, tr]
    }
    const xL = .05;

    function jL(rr) {
      var Lr;
      let {
        selected: tr,
        layout: sr,
        actionButtons: Kr,
        keyNames: Cr,
        overlaps: br,
        scaleCaps: Rr,
        joystickFixed: Nr,
        onScale: yr,
        onHidden: qr,
        onReset: Br,
        locked: ar,
        lockable: er,
        onLocked: Zr,
        extra: vr
      } = rr;
      const {
        t: wr
      } = (0, pr.z)(), xr = tr ? nr.f[tr] : null, gr = null !== tr && ar.has(tr), cr = tr ? (0, fr.K)(sr.hudElements, tr)[2] : 1, lr = null !== (Lr = tr && Rr[tr]) && void 0 !== Lr ? Lr : fr.k, ur = rr => {
        tr && yr(tr, Math.min(lr, Math.round(100 * (cr + .1 * rr)) / 100))
      };
      return (0, jr.jsxs)(jr.Fragment, {
        children: [(0, jr.jsxs)("div", {
          className: kr()("HudQuickName SmallTextBold", {
            Overlap: br.length > 0
          }),
          children: [br.length > 0 && (0, jr.jsx)(ir.d, {
            name: "triangle-exclamation"
          }), xr ? (0, nr.w)(xr.id, Kr, wr, Cr) : wr("hudLayout:fullScreenHint"), br.length > 0 && (0, jr.jsx)("span", {
            className: "HudQuickOverlap",
            children: wr("hudLayout:overlapsShort", {
              names: (0, nr.t)(br, Kr, wr, Cr)
            })
          })]
        }), (null === xr || void 0 === xr ? void 0 : xr.scale) && (0, jr.jsxs)("div", {
          className: "HudQuickSize",
          children: [(0, jr.jsx)(Sr.I, {
            disabled: gr || cr <= fr.n,
            ariaLabel: wr("hudLayout:smaller"),
            onClick: () => {
              ur(-1)
            },
            children: (0, jr.jsx)(ir.d, {
              name: "minus"
            })
          }), (0, jr.jsx)("span", {
            className: "HudQuickSizeValue",
            children: `${Math.round(100*cr)}%`
          }), (0, jr.jsx)(Sr.I, {
            disabled: gr || cr >= lr,
            ariaLabel: wr("hudLayout:larger"),
            onClick: () => {
              ur(1)
            },
            children: (0, jr.jsx)(ir.d, {
              name: "plus"
            })
          })]
        }), (xr || vr) && (0, jr.jsxs)("div", {
          className: "HudQuickActions",
          children: [xr && (0, jr.jsxs)(jr.Fragment, {
            children: [(0, jr.jsx)(Wr, {
              id: xr.id,
              actionButtons: Kr,
              keyNames: Cr,
              locked: gr,
              lockable: er(xr.id),
              onLocked: Zr
            }), (0, jr.jsx)(Tr, {
              id: xr.id,
              elements: sr.hudElements,
              actionButtons: Kr,
              keyNames: Cr,
              onHidden: qr
            }), (0, jr.jsx)(Jr, {
              id: xr.id,
              elements: sr.hudElements,
              actionButtons: Kr,
              keyNames: Cr,
              locked: gr,
              onReset: Br
            }), dr(xr.id, Nr) && (0, jr.jsx)(Ir, {})]
          }), vr]
        })]
      })
    }
    var gL = tr(1231),
      cL = tr(5528);
    const lL = "HudPreviewDoc",
      fL = {
        hotbar: "TouchHotbar",
        keysAbove: "TouchHotbarKeysAbove",
        hasShop: "TouchHotbarHasShop",
        hasBag: "TouchHotbarHasBag"
      },
      uL = new Set([lL, ...Object.values(fL)]),
      HL = new Set(fr.E.map(zr.D)),
      EL = new Set(zr.j),
      YL = 'style, link[rel="stylesheet"]';

    function FL(rr, Lr, tr, pr) {
      const sr = new Map,
        Kr = new Set,
        Cr = new URL(rr.baseURI).origin,
        br = Lr => {
          var tr;
          if ("LINK" !== Lr.nodeName) return !0;
          const pr = null === (tr = Lr.getAttribute("href")) || void 0 === tr ? void 0 : tr.trim();
          if (!pr) return !1;
          try {
            return new URL(pr, rr.baseURI).origin === Cr
          } catch {
            return !1
          }
        };
      let kr = null;
      const Sr = () => {
          kr !== (0 === Kr.size) && (kr = 0 === Kr.size, null === pr || void 0 === pr || pr(kr))
        },
        Rr = rr => {
          const Lr = rr.cloneNode(!0);
          if ("LINK" === Lr.tagName) {
            Kr.add(Lr);
            const rr = () => {
              Kr.delete(Lr), Sr()
            };
            Lr.addEventListener("load", rr), Lr.addEventListener("error", rr), tr && Lr.addEventListener("load", tr)
          }
          return Lr
        },
        Nr = () => {
          const pr = function(rr) {
              const Lr = [...rr.body.children].filter((rr => rr.matches(YL)));
              return [...rr.head.querySelectorAll(YL), ...Lr]
            }(rr).filter(br),
            Cr = new Set(pr);
          for (const [rr, Lr] of sr) Cr.has(rr) || (Lr.remove(), sr.delete(rr), Kr.delete(Lr));
          let kr = null;
          for (let rr = pr.length - 1; rr >= 0; rr--) {
            const Kr = pr[rr];
            let Cr = sr.get(Kr);
            Cr ? "STYLE" === Kr.tagName && Cr.textContent !== Kr.textContent && (Cr.textContent = Kr.textContent, null === tr || void 0 === tr || tr()) : (Cr = Rr(Kr), sr.set(Kr, Cr), Lr.head.insertBefore(Cr, kr)), kr = Cr
          }
          Sr()
        };
      Nr();
      const yr = new MutationObserver(Nr);
      return yr.observe(rr.head, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), yr.observe(rr.body, {
        childList: !0
      }), () => {
        yr.disconnect()
      }
    }

    function iL(rr, Lr, tr) {
      let {
        keysAbove: pr
      } = tr;
      const sr = [...rr.documentElement.classList].filter((rr => !uL.has(rr) && !EL.has(rr))),
        Kr = [...Lr.documentElement.classList].filter((rr => EL.has(rr))),
        Cr = [lL, fL.hotbar, fL.hasShop, fL.hasBag];
      pr && Cr.push(fL.keysAbove), Lr.documentElement.className = [...sr, ...Cr, ...Kr].join(" ")
    }
    const nL = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"];

    function DL(rr, Lr, tr, pr, sr) {
      const Kr = (0, fr.I)(tr, pr, "joystick"),
        Cr = (0, zr.F)((0, zr.T)(tr, pr, sr), pr),
        br = Cr.classes.filter((rr => !HL.has(rr))),
        kr = Lr.documentElement,
        Sr = tr.hudLayouts[pr].hudSafe,
        Rr = (0, zr.K)(Sr, window.innerWidth, window.innerHeight, TL(), Sr ? (0, zr.X)(Lr) : 0);
      (0, zr._)({
        ...Cr,
        classes: br
      }, {
        vars: kr,
        safe: kr,
        classes: kr
      }), kr.style.setProperty("--preview-joystick-shift-left", `${Rr[3]}px`), kr.style.setProperty("--preview-joystick-shift-bottom", `${Rr[2]}px`), kr.style.setProperty("--preview-joystick-scale", String(Kr[2])), (0, cL.e)(kr, Lr, tr, pr);
      for (const Nr of nL) kr.style.setProperty(Nr, rr.documentElement.style.getPropertyValue(Nr) || "0px")
    }

    function TL() {
      return (0, zr.Q)(Rr.d.get("notchSize"), window.innerWidth, window.innerHeight)
    }

    function JL(rr) {
      return (0, zr.x)(TL(), (0, zr.X)(rr))
    }

    function WL(rr, Lr, tr) {
      const pr = rr.documentElement.style,
        sr = (0, zr.N)(Lr),
        Kr = pr.getPropertyValue(sr);
      try {
        return tr((rr => {
          pr.setProperty(sr, String(rr))
        }))
      } finally {
        "" === Kr ? pr.removeProperty(sr) : pr.setProperty(sr, Kr)
      }
    }

    function PL(rr, Lr) {
      const [tr, pr] = WL(rr, "hotbar", (Lr => {
        const tr = tr => {
          var pr, sr;
          return Lr(tr), null !== (pr = null === (sr = rr.querySelector(".HotBarGameItemsContainer")) || void 0 === sr ? void 0 : sr.getBoundingClientRect().width) && void 0 !== pr ? pr : 0
        };
        return [tr(1), tr(fr.k)]
      }));
      return tr <= 0 ? fr.k : Math.min(fr.k, Math.max(1, Math.floor(pr / tr / Lr + 1e-6) * Lr))
    }
    const oL = 3,
      OL = .5,
      AL = rr => rr.right - rr.left;
    const dL = (rr, Lr) => Math.abs((0, Gr.c)(rr).x - (0, Gr.c)(Lr).x) + Math.abs((0, Gr.c)(rr).y - (0, Gr.c)(Lr).y) + Math.abs(AL(rr) - AL(Lr));

    function IL(rr, Lr, tr, pr, sr) {
      let {
        canKeep: Kr = () => !0,
        passes: Cr = oL,
        before: br
      } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
      const kr = Lr.hudLayouts[tr].hudLocked.filter(Kr);
      if (0 === kr.length) return Lr;
      const Sr = [...nr.d].filter((pr => !kr.includes(pr) && (0, fr.I)(rr, tr, pr).join() === (0, fr.I)(Lr, tr, pr).join())),
        Rr = rr => {
          const Lr = (0, Gr.K)(Sr.flatMap((Lr => rr[Lr] ? [rr[Lr]] : [])));
          return {
            ...rr,
            cluster: null !== Lr && void 0 !== Lr ? Lr : void 0
          }
        };
      let Nr = null;
      const yr = rr => {
          Nr = rr;
          const Lr = sr(rr);
          return Lr && {
            ...Lr,
            boxes: Rr(Lr.boxes)
          }
        },
        qr = br ? {
          ...br,
          boxes: Rr(br.boxes)
        } : yr(rr),
        Br = qr && yr(Lr);
      if (!qr || !Br) return Lr;
      const ar = qr.boxes;
      let er = Br.boxes;
      const Zr = qr.keysAbove !== Br.keysAbove,
        vr = Zr || Boolean(qr.shopAlone) !== Boolean(Br.shopAlone),
        wr = new Set(kr.filter((rr => !(0, nr.A)(rr) || !("bag" === rr ? Zr : vr))));
      let xr = Lr;
      for (let cr = 0; cr < Cr && wr.size > 0; cr++) {
        var jr, gr;
        const rr = new Map;
        for (const Lr of wr) {
          const sr = ar[Lr],
            Kr = er[Lr],
            Cr = sr && Kr ? XL(Lr, (0, fr.I)(xr, tr, Lr), sr, Kr, pr) : null;
          Cr ? rr.set(Lr, Cr) : wr.delete(Lr)
        }
        if (0 === rr.size) break;
        let sr = xr;
        for (const [Lr, pr] of rr) sr = (0, fr.qb)(sr, tr, Lr, pr);
        const Kr = null === (jr = yr(sr)) || void 0 === jr ? void 0 : jr.boxes;
        if (!Kr) return Lr;
        let Cr = xr;
        for (const [Lr, pr] of rr) {
          const rr = Kr[Lr];
          rr && dL(ar[Lr], rr) < dL(ar[Lr], er[Lr]) - OL ? Cr = (0, fr.qb)(Cr, tr, Lr, pr) : wr.delete(Lr)
        }
        if (Cr === xr) break;
        const br = [...rr.keys()].every((rr => wr.has(rr)));
        xr = br ? sr : Cr;
        const kr = br ? Kr : null === (gr = yr(xr)) || void 0 === gr ? void 0 : gr.boxes;
        if (!kr) return Lr;
        er = kr
      }
      return Nr !== xr && sr(xr), xr
    }

    function XL(rr, Lr, tr, pr, sr) {
      let [Kr, Cr, br] = Lr;
      const kr = fr.C[rr],
        Sr = {};
      kr.scale && AL(pr) > 0 && Math.abs(AL(tr) - AL(pr)) > OL && (Sr.scale = Math.max(fr.n, Math.min(fr.k, br * AL(tr) / AL(pr))));
      const Rr = (0, Gr.c)(tr).x - (0, Gr.c)(pr).x,
        Nr = (0, Gr.c)(tr).y - (0, Gr.c)(pr).y;
      return kr.move && (Math.abs(Rr) > OL || Math.abs(Nr) > OL) && (Sr.dx = Kr + Rr / sr.width, Sr.dy = Cr + Nr / sr.height), void 0 === Sr.scale && void 0 === Sr.dx ? null : Sr
    }
    let ML = 0;

    function hL() {
      return ML > 0
    }
    const mL = rr => 0 === rr.dx && 0 === rr.dy,
      GL = .001,
      QL = rr => Math.abs(rr.dx) >= 5e-4 || Math.abs(rr.dy) >= 5e-4 ? rr : {
        dx: rr.dx,
        dy: rr.dy < 0 ? -.001 : GL
      };

    function VL(rr) {
      let {
        preview: Lr,
        stageRef: tr,
        ringRef: pr,
        centreLineRef: Kr,
        snapCentre: Cr,
        ready: br,
        measure: kr,
        k: Sr,
        viewport: Rr,
        boxes: Nr,
        pieces: yr,
        selected: qr,
        insets: Br,
        layout: ar,
        canMove: er,
        onSelect: Zr,
        onMove: vr
      } = rr;
      const wr = (0, sr.useRef)(null),
        xr = (0, sr.useCallback)((() => null !== wr.current), []),
        jr = (rr, Lr) => {
          if (!Lr) return null;
          const tr = (0, Gr.c)(rr.origin),
            pr = (0, Gr.c)(Lr),
            sr = (rr.to.dx - rr.from.dx) * Rr.width,
            Kr = (rr.to.dy - rr.from.dy) * Rr.height,
            Cr = Lr.right - Lr.left,
            br = Lr.bottom - Lr.top;
          return {
            skew: {
              x: pr.x - tr.x - sr,
              y: pr.y - tr.y - Kr
            },
            box: {
              left: tr.x - Cr / 2,
              top: tr.y - br / 2,
              right: tr.x + Cr / 2,
              bottom: tr.y + br / 2
            }
          }
        },
        gr = (rr, tr) => {
          var sr;
          const Cr = wr.current;
          if (!Cr || Cr.pointerId !== rr.pointerId) return;
          wr.current = null, null === (sr = Kr.current) || void 0 === sr || sr.classList.remove("Shown", "Snapped");
          const br = pr.current;
          if (br && null !== Cr.ringStyle && br.setAttribute("style", Cr.ringStyle), tr && Cr.moved) {
            const rr = mL(Cr.to) ? null : kr(Cr.id),
              Lr = rr ? (0, Gr.I)(rr, (0, Gr.E)(Rr.width, Rr.height, Br)) : {
                x: 0,
                y: 0
              },
              tr = {
                dx: Cr.to.dx + Lr.x / Rr.width,
                dy: Cr.to.dy + Lr.y / Rr.height
              },
              pr = mL(Cr.to) ? tr : QL(tr);
            vr(Cr.id, pr.dx, pr.dy)
          } else Lr(Cr.id, null), tr && Cr.tapPick && Zr(Cr.tapPick)
        };
      return {
        busy: xr,
        handlers: {
          onPointerDown: rr => {
            var Lr;
            if (!br || wr.current || !rr.target.closest(".HudPreviewHandle")) return;
            const pr = tr.current.getBoundingClientRect(),
              sr = {
                x: (rr.clientX - pr.left) / Sr,
                y: (rr.clientY - pr.top) / Sr
              },
              Kr = (0, Gr.B)(sr, yr, 40 / Sr),
              Cr = null !== qr ? nr.o.get(qr) : void 0,
              kr = void 0 !== Cr && null !== (0, Gr.B)(sr, yr.filter((rr => {
                let {
                  id: Lr
                } = rr;
                return Cr.has(Lr)
              })), 40 / Sr),
              Rr = "menu" === qr && void 0 !== Nr.menu && (0, Gr.d)(Nr.menu, sr) && ("menu" === Kr || null !== Kr && (0, Vr.v)(Kr, ar.hudElements[Kr])),
              Br = kr ? qr : Rr ? "menu" : null,
              vr = null !== Br,
              xr = null !== Br && void 0 !== Br ? Br : Kr;
            if (!xr) return;
            if (function(rr) {
                ML++;
                const Lr = tr => {
                  tr.pointerId === rr && (ML = Math.max(0, ML - 1), window.removeEventListener("pointerup", Lr, !0), window.removeEventListener("pointercancel", Lr, !0))
                };
                window.addEventListener("pointerup", Lr, !0), window.addEventListener("pointercancel", Lr, !0)
              }(rr.pointerId), !er(xr)) return void Zr(vr && Kr ? Kr : xr);
            Zr(xr);
            const [jr, gr] = null !== (Lr = ar.hudElements[xr]) && void 0 !== Lr ? Lr : [0, 0], cr = {
              dx: jr,
              dy: gr
            }, lr = {
              skew: {
                x: 0,
                y: 0
              },
              box: Nr[xr]
            };
            wr.current = {
              id: xr,
              pointerId: rr.pointerId,
              startX: rr.clientX,
              startY: rr.clientY,
              origin: Nr[xr],
              from: cr,
              to: cr,
              moved: !1,
              home: mL(cr) ? {
                centre: (0, Gr.c)(Nr[xr]),
                anchor: lr
              } : null,
              away: mL(cr) ? null : lr,
              anchor: lr,
              ringStyle: null,
              tapPick: vr ? Kr : null
            }, rr.currentTarget.setPointerCapture(rr.pointerId)
          },
          onPointerMove: rr => {
            const tr = wr.current;
            if (!tr || tr.pointerId !== rr.pointerId) return;
            const sr = rr.clientX - tr.startX,
              br = rr.clientY - tr.startY;
            if (!tr.moved && Math.hypot(sr, br) < 5) return;
            const Nr = !tr.moved;
            var yr, qr;
            (tr.moved = !0, Nr) && (tr.ringStyle = null !== (yr = null === (qr = pr.current) || void 0 === qr ? void 0 : qr.getAttribute("style")) && void 0 !== yr ? yr : null);
            const ar = (0, Gr.E)(Rr.width, Rr.height, Br);
            if (!tr.home) {
              var er;
              tr.to = {
                dx: 0,
                dy: 0
              }, Lr(tr.id, tr.to);
              const rr = kr(tr.id),
                pr = null !== (er = jr(tr, rr)) && void 0 !== er ? er : {
                  skew: {
                    x: 0,
                    y: 0
                  },
                  box: tr.origin
                },
                sr = (0, Gr.c)(tr.origin);
              tr.home = {
                centre: rr ? (0, Gr.c)(rr) : {
                  x: sr.x - tr.from.dx * Rr.width,
                  y: sr.y - tr.from.dy * Rr.height
                },
                anchor: pr
              }
            }
            const Zr = tr.home;
            let vr = !1;
            const xr = rr => {
                vr = !1;
                let pr = (0, Gr.r)(rr.box, sr / Sr, br / Sr, ar);
                const Kr = Rr.width / 2;
                if (Cr && Math.abs((0, Gr.c)(tr.origin).x + pr.x - Kr) <= 8 / Sr) {
                  const Lr = Kr - (0, Gr.c)(tr.origin).x,
                    sr = (0, Gr.r)(rr.box, Lr, pr.y, ar);
                  vr = Math.abs(sr.x - Lr) < .01, vr && (pr = sr)
                }
                const kr = (0, Gr.A)(tr.from, pr.x - rr.skew.x, pr.y - rr.skew.y, Rr.width, Rr.height);
                tr.to = QL(kr), tr.anchor = rr, Lr(tr.id, tr.to)
              },
              gr = (0, Gr.r)(Zr.anchor.box, sr / Sr, br / Sr, ar),
              cr = Kr.current,
              lr = (0, Gr.c)(tr.origin),
              ur = ((0, fr.X)(tr.id) ? 20 : 6) / Sr;
            if (Math.abs(lr.x + gr.x - Zr.centre.x) <= ur && Math.abs(lr.y + gr.y - Zr.centre.y) <= ur) tr.to = {
              dx: 0,
              dy: 0
            }, tr.anchor = Zr.anchor, vr = Cr && Math.abs(Zr.centre.x - Rr.width / 2) < 1, Lr(tr.id, tr.to);
            else if (tr.away) xr(tr.away);
            else {
              var Hr;
              xr(Zr.anchor), tr.away = null !== (Hr = jr(tr, kr(tr.id))) && void 0 !== Hr ? Hr : Zr.anchor, xr(tr.away)
            }
            null === cr || void 0 === cr || cr.classList.add("Shown"), null === cr || void 0 === cr || cr.classList.toggle("Snapped", vr), (rr => {
              const Lr = pr.current;
              if (Lr) {
                const {
                  skew: tr,
                  box: pr
                } = rr.anchor;
                Lr.style.left = pr.left * Sr + "px", Lr.style.top = pr.top * Sr + "px", Lr.style.width = (pr.right - pr.left) * Sr + "px", Lr.style.height = (pr.bottom - pr.top) * Sr + "px", Lr.style.translate = `${((rr.to.dx-rr.from.dx)*Rr.width+tr.x)*Sr}px ${((rr.to.dy-rr.from.dy)*Rr.height+tr.y)*Sr}px`
              }
            })(tr)
          },
          onPointerUp: rr => {
            gr(rr, !0)
          },
          onPointerCancel: rr => {
            gr(rr, !1)
          }
        }
      }
    }
    var zL = tr(10323);

    function UL(rr, Lr) {
      return Object.keys(rr).filter((rr => rr !== Lr)).map((Lr => rr[Lr]))
    }

    function rt(rr) {
      return rr.map((rr => {
        let {
          id: Lr,
          box: tr
        } = rr;
        return `${Lr}:${tr.left},${tr.top},${tr.right},${tr.bottom}`
      })).join(";")
    }

    function Lt(rr) {
      const Lr = [],
        tr = Lr => (0, fr.X)(Lr) && !rr.documentElement.classList.contains((0, zr.G)(Lr));
      for (const br of rr.querySelectorAll(`[${nr.e}]`)) {
        const rr = tr(br.getAttribute(nr.e)) ? br.querySelector(".ScaleOnHover") : null,
          pr = (null !== rr && void 0 !== rr ? rr : br).getBoundingClientRect();
        (pr.width > 0 || pr.height > 0) && Lr.push({
          id: br.getAttribute(nr.e),
          box: (0, Gr.h)(pr)
        })
      }
      const pr = rr => (0, Gr.K)(Lr.filter((Lr => {
          let {
            id: tr
          } = Lr;
          return rr(tr)
        })).map((rr => {
          let {
            box: Lr
          } = rr;
          return Lr
        }))),
        sr = {};
      for (const br of new Set(Lr.map((rr => rr.id)))) sr[br] = pr((rr => rr === br));
      for (const [br, kr] of nr.o) {
        const rr = pr((rr => kr.has(rr)));
        rr && (sr[br] = rr)
      }
      const Kr = rr.querySelector(".TouchInventoryKeys"),
        Cr = Kr ? (0, Gr.h)(Kr.getBoundingClientRect()) : null;
      return {
        boxes: sr,
        pieces: Lr,
        pairHome: Cr
      }
    }

    function tt(rr, Lr, tr) {
      const pr = Lr.right - Lr.left,
        sr = Lr.bottom - Lr.top;
      return WL(rr, "cluster", (Lr => {
        const Kr = tr => {
            Lr(tr);
            const pr = [...rr.querySelectorAll(`[${nr.e}]:not(.HudPreviewGhost)`)].filter((rr => nr.d.has(rr.getAttribute(nr.e)))).map((rr => (0, Gr.h)(rr.getBoundingClientRect()))),
              sr = (0, Gr.K)(pr);
            return sr ? {
              w: sr.right - sr.left,
              h: sr.bottom - sr.top
            } : null
          },
          Cr = rr => !rr || rr.w <= pr && rr.h <= sr,
          br = Kr(1),
          kr = Kr(fr.k);
        if (!br || Cr(kr)) return fr.k;
        const Sr = (rr, Lr, tr) => Lr > rr ? 1 + (tr - rr) * (fr.k - 1) / (Lr - rr) : fr.k;
        let Rr = Math.floor(Math.min(fr.k, Sr(br.w, kr.w, pr), Sr(br.h, kr.h, sr)) / tr + 1e-6) * tr;
        for (; Rr > 1 && !Cr(Kr(Rr));) Rr = Math.round(100 * (Rr - tr)) / 100;
        return Math.max(1, Rr)
      }))
    }

    function pt(rr) {
      iL(document, rr, {
        keysAbove: !1
      });
      const Lr = parseFloat(getComputedStyle(rr.documentElement).getPropertyValue("--touch-hotbar-ends-spare")),
        tr = Number.isFinite(Lr) && Lr < 0;
      return iL(document, rr, {
        keysAbove: tr
      }), (0, zL.e)(rr), tr
    }

    function st(rr) {
      const Lr = rr.querySelector(".TouchInventoryKey.ShopKey");
      return null !== Lr && "1" === getComputedStyle(Lr).getPropertyValue("--touch-shop-above").trim()
    }

    function Kt(rr, Lr) {
      let {
        layout: tr,
        orientation: pr,
        viewport: Kr,
        replicaKey: Cr,
        joystickFixed: br,
        busy: kr
      } = Lr;
      const [Sr, Rr] = (0, sr.useState)(null), [Nr, yr] = (0, sr.useState)({
        boxes: {},
        pieces: []
      }), [qr, Br] = (0, sr.useState)({
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }), [ar, er] = (0, sr.useState)(!1), [Zr, vr] = (0, sr.useState)(!1), [wr, xr] = (0, sr.useState)(!1), jr = (0, sr.useCallback)((rr => {
        vr(rr), rr && xr(!0)
      }), []), gr = tr.hudLayouts[pr].hudSafe;
      (0, sr.useLayoutEffect)((() => {
        const Lr = rr.current.contentDocument;
        Lr.open(), Lr.write("<!DOCTYPE html><html><head></head><body></body></html>"), Lr.close(), Rr(Lr)
      }), [rr]);
      const cr = (0, sr.useCallback)((() => {
          Sr && ((0, Vr.y)(Sr), yr(Lt(Sr)), Br(function(rr, Lr) {
            const tr = JL(rr),
              [pr, sr, Kr, Cr] = Lr ? (0, zr.B)(Lr, window.innerWidth, window.innerHeight, tr) : tr;
            return {
              top: pr,
              right: sr,
              bottom: Kr,
              left: Cr
            }
          }(Sr, gr)))
        }), [Sr, gr]),
        lr = (0, sr.useCallback)((() => {
          Sr && er(pt(Sr))
        }), [Sr]),
        fr = (0, sr.useRef)((() => {}));
      return fr.current = () => {
        lr(), kr() || cr()
      }, (0, sr.useLayoutEffect)((() => {
        if (Sr) return FL(document, Sr, (() => {
          fr.current()
        }), jr)
      }), [Sr, jr]), (0, sr.useLayoutEffect)(lr, [lr, Kr]), (0, sr.useLayoutEffect)((() => {
        Sr && (iL(document, Sr, {
          keysAbove: ar
        }), DL(document, Sr, tr, pr, br), lr(), cr())
      }), [Sr, tr, pr, ar, Cr, br, Kr, cr, lr]), (0, sr.useEffect)((() => {
        var rr;
        if (!Sr) return;
        const Lr = new ResizeObserver((() => {
          kr() || cr()
        }));
        for (const tr of Sr.querySelectorAll(`[${nr.e}]`)) Lr.observe(tr);
        return null === (rr = Sr.fonts) || void 0 === rr || rr.ready.then(cr), () => {
          Lr.disconnect()
        }
      }), [Sr, cr, kr, Cr]), {
        doc: Sr,
        boxes: Nr.boxes,
        pieces: Nr.pieces,
        insets: qr,
        keysAbove: ar,
        ready: Zr,
        settled: wr
      }
    }
    const Ct = ["Above", "Below", "Left", "Right"];

    function bt(rr, Lr, tr, pr, sr) {
      const Kr = tr[rr],
        Cr = (Kr.left + Kr.right) / 2,
        br = (Kr.top + Kr.bottom) / 2,
        kr = (7.5 * Lr.length + 14) / pr,
        Sr = 18 / pr,
        Rr = {
          Above: {
            left: Cr - kr / 2,
            top: Kr.top - Sr,
            right: Cr + kr / 2,
            bottom: Kr.top
          },
          Below: {
            left: Cr - kr / 2,
            top: Kr.bottom,
            right: Cr + kr / 2,
            bottom: Kr.bottom + Sr
          },
          Left: {
            left: Kr.left - kr,
            top: br - Sr / 2,
            right: Kr.left,
            bottom: br + Sr / 2
          },
          Right: {
            left: Kr.right,
            top: br - Sr / 2,
            right: Kr.right + kr,
            bottom: br + Sr / 2
          }
        },
        Nr = UL(tr, rr),
        yr = {
          left: 0,
          top: 0,
          right: sr.width,
          bottom: sr.height
        };
      return Ct[(0, Gr.y)(Ct.map((rr => Rr[rr])), Nr, {
        bounds: yr
      })]
    }

    function kt() {
      const [rr, Lr] = (0, hr.d)();
      return (0, sr.useMemo)((() => ({
        width: rr,
        height: Lr
      })), [rr, Lr])
    }

    function St(rr) {
      var Lr;
      const {
        layout: tr,
        orientation: Kr,
        selected: Cr,
        onSelect: br,
        onMove: Sr,
        canMove: Rr,
        actionButtons: Nr,
        joystickFixed: yr,
        presence: qr,
        keyNames: ar,
        maxHeight: er,
        fill: Zr = !1,
        apiRef: vr
      } = rr, {
        t: wr
      } = (0, pr.z)(), xr = kt(), gr = (null !== (Lr = (0, Br.g)("maxAuraLevel")) && void 0 !== Lr ? Lr : 0) > 0, cr = tr.hudLayouts[Kr], lr = (0, sr.useRef)(null), ur = (0, sr.useRef)(null), Hr = (0, sr.useRef)(null), Er = (0, sr.useRef)(null), Yr = (0, sr.useRef)(null), Fr = (0, sr.useRef)(null), Dr = (0, mr.c)(lr).width, Tr = Zr ? 1 : Dr > 0 ? (0, Gr.D)(Dr, xr.width, xr.height, er) : 0, Jr = (0, sr.useRef)((() => !1)), Wr = (0, sr.useCallback)((() => Jr.current()), []), Pr = `${Nr}:${yr}:${gr}`, {
        doc: or,
        boxes: Or,
        pieces: Ar,
        insets: dr,
        keysAbove: Ir,
        ready: Mr,
        settled: hr
      } = Kt(Hr, {
        layout: tr,
        orientation: Kr,
        viewport: xr,
        replicaKey: Pr,
        joystickFixed: yr,
        busy: Wr
      }), Ur = (0, sr.useCallback)((rr => {
        or && DL(document, or, rr, Kr, yr)
      }), [or, Kr, yr]), rL = (0, sr.useCallback)((rr => {
        if (!or || !hr) return null;
        Ur(rr);
        const Lr = pt(or),
          tr = function(rr, Lr) {
            let {
              boxes: tr,
              pieces: pr,
              pairHome: sr
            } = rr;
            const Kr = pr.find((rr => nr.k.has(rr.id)));
            if (!Kr || !sr) return tr;
            const Cr = (0, Gr.c)(sr),
              br = Lr(Kr.id),
              kr = AL(Kr.box) / br / 2,
              Sr = (Kr.box.bottom - Kr.box.top) / br / 2;
            return {
              ...tr,
              inventory: {
                left: Cr.x - kr,
                top: Cr.y - Sr,
                right: Cr.x + kr,
                bottom: Cr.y + Sr
              }
            }
          }(Lt(or), (Lr => (0, fr.I)(rr, Kr, Lr)[2]));
        return {
          boxes: tr,
          keysAbove: Lr,
          shopAlone: st(or)
        }
      }), [or, hr, Ur, Kr]), LL = (0, sr.useRef)(null), tL = (0, sr.useRef)(null), pL = (0, sr.useRef)(tr);
      pL.current = tr;
      const sL = (0, sr.useCallback)((() => {
        null !== LL.current && (cancelAnimationFrame(LL.current), LL.current = null)
      }), []);
      (0, sr.useEffect)((() => sL), [tr, sL]);
      const KL = (0, sr.useRef)(-1 / 0),
        {
          lockable: CL
        } = rr,
        bL = (0, sr.useCallback)((rr => {
          if (Ur(rr), KL.current = performance.now(), !hr || 0 === tr.hudLayouts[Kr].hudLocked.length) return;
          const Lr = tr;
          sL(), LL.current = requestAnimationFrame((() => {
            var tr;
            if (LL.current = null, pL.current !== Lr) return;
            const pr = (null === (tr = tL.current) || void 0 === tr ? void 0 : tr.from) === Lr ? tL.current.measured : rL(Lr);
            pr && (tL.current = {
              from: Lr,
              measured: pr
            }), Ur(pr ? IL(Lr, rr, Kr, xr, rL, {
              canKeep: CL,
              passes: 1,
              before: pr
            }) : rr)
          }))
        }), [Ur, hr, tr, Kr, xr, rL, CL, sL]),
        kL = VL({
          preview: (rr, Lr) => {
            Lr ? bL((0, fr.qb)(tr, Kr, rr, Lr)) : (sL(), Ur(tr))
          },
          stageRef: ur,
          ringRef: Er,
          centreLineRef: Yr,
          snapCentre: tr.hudSnapCentre,
          ready: hr,
          measure: rr => {
            const Lr = or && Mr ? Lt(or).boxes[rr] : void 0;
            return Lr && (0, Gr.l)(Lr, xr.width, xr.height) ? Lr : null
          },
          k: Tr,
          viewport: xr,
          boxes: Or,
          pieces: Ar,
          selected: Cr,
          insets: dr,
          layout: cr,
          canMove: Rr,
          onSelect: br,
          onMove: (rr, Lr, tr) => {
            sL(), Sr(rr, Lr, tr)
          }
        });
      (0, sr.useLayoutEffect)((() => {
        Jr.current = kL.busy
      }), [kL.busy]);
      const SL = (0, sr.useRef)([]),
        RL = (0, sr.useRef)(cr.hudElements);
      (0, sr.useEffect)((() => {
        for (const sr of Object.keys(cr.hudElements)) {
          var rr, Lr, tr, pr;
          (null !== (rr = null === (Lr = cr.hudElements[sr]) || void 0 === Lr ? void 0 : Lr[2]) && void 0 !== rr ? rr : 1) > (null !== (tr = null === (pr = RL.current[sr]) || void 0 === pr ? void 0 : pr[2]) && void 0 !== tr ? tr : 1) && Rr(sr) && !(0, Vr.v)(sr, cr.hudElements[sr]) && SL.current.push(...(0, nr.F)(sr, Ir, Rr))
        }
        RL.current = cr.hudElements
      }), [cr.hudElements, Rr, Ir]), (0, sr.useEffect)((() => {
        if (!Mr) return;
        const rr = (0, Gr.E)(xr.width, xr.height, dr);
        for (const tr of (0, nr.E)(SL.current.splice(0), Or, rr, Rr)) {
          const pr = Or[tr];
          if (!pr || kL.busy() || !(0, Gr.l)(pr, xr.width, xr.height)) continue;
          const sr = (0, Gr.I)(pr, rr);
          if (0 !== sr.x || 0 !== sr.y) {
            var Lr;
            const [rr, pr] = null !== (Lr = cr.hudElements[tr]) && void 0 !== Lr ? Lr : [0, 0];
            Sr(tr, rr + sr.x / xr.width, pr + sr.y / xr.height)
          }
        }
      }), [Or, Mr]), (0, sr.useImperativeHandle)(vr, (() => ({
        setScale: (rr, Lr) => {
          bL((0, fr.qb)(tr, Kr, rr, {
            scale: Lr
          }))
        },
        setKeyStyle: rr => {
          Ur({
            ...tr,
            ...rr
          })
        },
        keepLocks: (rr, Lr) => (sL(), IL(rr, Lr, Kr, xr, rL, {
          canKeep: CL
        })),
        setSafe: rr => {
          const Lr = (0, zr.B)(rr, xr.width, xr.height, JL(null !== or && void 0 !== or ? or : document));
          bL((0, fr.vb)(tr, Kr, rr)), Fr.current && (Fr.current.style.inset = Lr.map((rr => rr * Tr + "px")).join(" "))
        }
      })), [Ur, bL, rL, sL, CL, or, tr, Kr, xr, Tr]);
      const NL = (0, fr.x)(cr.hudElements),
        yL = Cr ? Or[Cr] : void 0,
        qL = Cr ? (0, nr.w)(Cr, Nr, wr, ar) : "",
        BL = (0, gL.e)(xr.width, xr.height),
        aL = Cr ? (0, Qr.f)(Cr, Ar, cr, BL) : [],
        eL = new Set((0, Vr.q)(cr.hudElements)),
        ZL = (0, Vr.D)(cr, (0, Vr.C)(qr.rowIcons)).state,
        wL = aL.join(),
        jL = (0, sr.useRef)(rr.onReady);
      jL.current = rr.onReady, (0, sr.useEffect)((() => {
        var rr;
        null === (rr = jL.current) || void 0 === rr || rr.call(jL, hr)
      }), [hr]);
      const cL = (0, sr.useRef)(rr.onMeasured);
      (0, sr.useLayoutEffect)((() => {
        cL.current = rr.onMeasured
      }));
      const lL = (0, sr.useRef)({
          layout: null,
          input: "",
          caps: {}
        }),
        fL = [rt(Ar), xr.width, xr.height, dr.top, dr.right, dr.bottom, dr.left, Mr, Pr].join("|");
      (0, sr.useEffect)((() => {
        const rr = wL ? wL.split(",") : [],
          Lr = () => {
            var Lr;
            null === (Lr = cL.current) || void 0 === Lr || Lr.call(cL, Or, rr, lL.current.caps)
          };
        let tr;
        const pr = () => {
          const rr = pL.current;
          if (!or || rr === lL.current.layout && fL === lL.current.input) return !1;
          const sr = KL.current + 250 - performance.now();
          return rr === lL.current.layout && (sr > 0 || Wr()) ? (tr = setTimeout((() => {
            pr() && Lr()
          }), Math.max(sr, 62.5)), !1) : (lL.current = {
            layout: rr,
            input: fL,
            caps: {
              hotbar: PL(or, xL),
              cluster: tt(or, (0, Gr.E)(xr.width, xr.height, dr), xL)
            }
          }, !0)
        };
        return pr(), Lr(), () => {
          clearTimeout(tr)
        }
      }), [Or, wL, or, xr, dr, fL, Wr]);
      const uL = rr => ({
        left: rr.left * Tr,
        top: rr.top * Tr,
        width: (rr.right - rr.left) * Tr,
        height: (rr.bottom - rr.top) * Tr
      });
      return (0, jr.jsx)("div", {
        ref: lr,
        className: kr()("HudPreviewBox", {
          Fill: Zr
        }),
        style: {
          height: xr.height * Tr
        },
        children: (0, jr.jsxs)("div", {
          ref: ur,
          className: "HudPreviewStage",
          style: {
            width: xr.width * Tr,
            height: xr.height * Tr
          },
          children: [(0, jr.jsx)("iframe", {
            ref: Hr,
            className: "HudPreviewFrame",
            title: wr("hudLayout:preview"),
            "aria-hidden": !0,
            tabIndex: -1,
            style: {
              width: xr.width,
              height: xr.height,
              transform: `scale(${Tr})`
            }
          }), or && (0, Xr.createPortal)((0, jr.jsx)(vL, {
            presence: qr,
            portraitPhone: BL,
            hidden: NL,
            actionButtons: Nr,
            joystickFixed: yr,
            keysAbove: Ir,
            auraBar: gr,
            trayState: ZL,
            moved: eL
          }), or.body), (0, jr.jsxs)("div", {
            className: "HudPreviewOverlay",
            ...kL.handlers,
            children: [(0, jr.jsx)("div", {
              ref: Fr,
              className: "HudPreviewSafeZone",
              style: {
                top: dr.top * Tr,
                right: dr.right * Tr,
                bottom: dr.bottom * Tr,
                left: dr.left * Tr
              }
            }), Ar.map(((rr, Lr) => {
              let {
                id: tr,
                box: pr
              } = rr;
              return (0, jr.jsx)("div", {
                className: "HudPreviewHandle",
                style: uL((0, Gr.u)(pr, 40 / Tr))
              }, `${tr}:${Lr}`)
            })), cr.hudLocked.map((rr => {
              const Lr = Or[rr];
              return Lr && (0, jr.jsx)("span", {
                className: "HudPreviewLockBadge",
                style: {
                  left: Lr.right * Tr,
                  top: Lr.top * Tr
                },
                children: (0, jr.jsx)(ir.d, {
                  name: "lock"
                })
              }, rr)
            })), (0, jr.jsx)("div", {
              ref: Yr,
              className: "HudPreviewCentreLine",
              style: {
                left: xr.width / 2 * Tr
              }
            }), Cr && yL && (0, jr.jsx)("div", {
              ref: Er,
              className: kr()("HudPreviewRing", {
                Fixed: !Rr(Cr),
                Overlap: aL.length > 0
              }),
              style: uL(yL),
              children: (0, jr.jsx)("span", {
                className: kr()("HudPreviewRingLabel", bt(Cr, qL, Or, Tr, xr)),
                children: qL
              })
            })]
          })]
        })
      })
    }

    function Rt(rr, Lr) {
      (0, sr.useEffect)((() => {
        var tr;
        null === (tr = rr.current) || void 0 === tr || tr.toggleAttribute("inert", Lr)
      }), [rr, Lr])
    }
    const Nt = "hudFullScreen";

    function yt(rr) {
      let {
        onScale: Lr,
        onHidden: tr,
        onReset: Kr,
        locked: Cr,
        lockable: br,
        onLocked: kr,
        onClose: Rr,
        ...Nr
      } = rr;
      const {
        t: yr
      } = (0, pr.z)(), qr = (0, sr.useRef)(null);
      (0, Mr.u)("popup", qr, Rr),
      function(rr) {
        const Lr = (0, sr.useRef)(rr);
        Lr.current = rr, (0, sr.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [Nt]: !0
          }, "");
          let rr = !1;
          const tr = () => {
            rr = !0, Lr.current()
          };
          return window.addEventListener("popstate", tr), () => {
            var Lr;
            window.removeEventListener("popstate", tr), !rr && null !== (Lr = window.history.state) && void 0 !== Lr && Lr[Nt] && window.history.back()
          }
        }), [])
      }(Rr), (0, sr.useEffect)((() => {
        function rr(rr) {
          "Escape" === rr.key && (rr.stopPropagation(), Rr())
        }
        return window.addEventListener("keydown", rr, !0), () => {
          window.removeEventListener("keydown", rr, !0)
        }
      }), [Rr]);
      const {
        selected: Br
      } = Nr, ar = (0, sr.useRef)(null), er = (0, sr.useRef)(null), [Zr, vr] = (0, sr.useState)(!1);
      Rt(er, !Zr);
      const [wr, xr] = (0, sr.useState)(null), [gr, cr] = (0, sr.useState)([]), [lr, fr] = wL(), ur = (0, sr.useRef)(Nr.selected);
      ur.current = Nr.selected;
      const Hr = (0, sr.useRef)({}),
        Er = (0, sr.useCallback)((() => {
          const rr = ar.current;
          rr && xr(function(rr, Lr, tr) {
            var pr;
            const {
              innerWidth: sr,
              innerHeight: Kr
            } = window, Cr = rr.offsetWidth, br = rr.offsetHeight, kr = Math.max(TL()[0], 6), Sr = [];
            for (const yr of [kr, .2 * Kr, .5 * Kr - br / 2, .33 * Kr])
              for (const rr of [.5, .3, .7]) Sr.push({
                left: Math.max(0, Math.min(sr - Cr - 6, Math.max(6, sr * rr - Cr / 2))),
                top: yr
              });
            const Rr = Sr.map((rr => ({
                left: rr.left - 6,
                top: rr.top - 6,
                right: rr.left + Cr + 6,
                bottom: rr.top + br + 6
              }))),
              Nr = UL(Lr, tr);
            return Sr[(0, Gr.y)(Rr, Nr, {
              avoid: tr && null !== (pr = Lr[tr]) && void 0 !== pr ? pr : null
            })]
          }(rr, Hr.current, ur.current))
        }), []),
        Yr = (0, sr.useCallback)(((rr, Lr, tr) => {
          cr(Lr), fr(tr), Hr.current = rr, Er()
        }), [Er, fr]);
      return (0, sr.useLayoutEffect)(Er, [Nr.selected, Er]), (0, Xr.createPortal)((0, jr.jsxs)("div", {
        ref: qr,
        className: "HudFullScreenEditor",
        children: [(0, jr.jsx)(St, {
          ...Nr,
          maxHeight: window.innerHeight,
          fill: !0,
          onMeasured: Yr,
          onReady: vr,
          lockable: br
        }), (0, jr.jsxs)("div", {
          ref: ar,
          className: "HudFullScreenToolbar",
          style: null === wr ? void 0 : {
            left: wr.left,
            top: wr.top,
            transform: "none"
          },
          children: [(0, jr.jsx)("div", {
            ref: er,
            className: "HudFullScreenControls",
            children: (0, jr.jsx)(jL, {
              selected: Br,
              layout: Nr.layout.hudLayouts[Nr.orientation],
              actionButtons: Nr.actionButtons,
              keyNames: Nr.keyNames,
              overlaps: gr,
              scaleCaps: lr,
              onScale: Lr,
              onHidden: tr,
              onReset: Kr,
              locked: Cr,
              lockable: br,
              onLocked: kr,
              joystickFixed: Nr.joystickFixed
            })
          }), (0, jr.jsx)(Sr.d, {
            className: "HudFullScreenDone",
            onClick: Rr,
            padDefaultFocus: !0,
            children: yr("hudLayout:done")
          })]
        })]
      }), document.body)
    }
    var qt = tr(10337);
    const Bt = [{
      colour: tr(3694).d,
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

    function et(rr) {
      let {
        colour: Lr,
        previewApi: tr
      } = rr;
      const {
        t: Kr
      } = (0, pr.z)(), [Cr, br] = (0, sr.useState)(null), kr = (0, sr.useRef)(null), Sr = (0, sr.useRef)(), Rr = (0, sr.useRef)(!1), Nr = (0, sr.useCallback)((() => {
        clearTimeout(Sr.current), null !== kr.current && ((0, fr.bb)(kr.current), kr.current = null)
      }), []);
      return (0, sr.useEffect)((() => Nr), [Nr]), (0, jr.jsx)(qt.c, {
        label: Kr("hudLayout:keyColour"),
        value: null !== Cr && void 0 !== Cr ? Cr : Lr,
        swatches: Bt.map((rr => ({
          colour: rr.colour,
          label: Kr(`hudLayout:keyColour_${rr.name}`)
        }))),
        customLabel: Kr("hudLayout:keyColourCustom"),
        onChange: rr => {
          var Lr;
          kr.current = rr, br(rr), null === (Lr = tr.current) || void 0 === Lr || Lr.setKeyStyle({
            hudKeyColour: rr
          }), clearTimeout(Sr.current), Sr.current = setTimeout((() => {
            Nr(), br(null)
          }), 250), Rr.current || (Rr.current = !0, (0, cr.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: "colour"
          }))
        }
      })
    }
    const Zt = rr => `${Math.round(100*rr)}%`;

    function vt(rr) {
      let {
        info: Lr,
        tuple: tr,
        props: sr
      } = rr;
      const {
        t: Kr
      } = (0, pr.z)();
      return (0, jr.jsx)(qr.g, {
        name: Kr("hudLayout:size"),
        min: fr.n,
        max: fr.k,
        step: xL,
        initValue: tr[2],
        disabled: sr.locked.has(Lr.id),
        selectableMax: sr.scaleCaps[Lr.id],
        cappedNote: Kr("hudLayout:sizeCapped"),
        format: Zt,
        onChange: rr => {
          sr.onScalePreview(Lr.id, rr)
        },
        onChangeComplete: rr => {
          sr.onScale(Lr.id, rr)
        }
      })
    }

    function wt(rr) {
      const {
        t: Lr
      } = (0, pr.z)(), {
        present: tr,
        elements: Kr,
        selected: Cr,
        onSelect: br,
        onHidden: Sr,
        onReset: Rr,
        note: Nr,
        actionButtons: yr,
        keyNames: qr,
        sizeBesidePreview: Br,
        locked: ar,
        lockable: er,
        onLocked: Zr
      } = rr, {
        rowIconsOpen: vr,
        onRowIconsOpen: wr
      } = rr, xr = (0, sr.useRef)(null), gr = null !== Cr && (vr || !(0, fr.X)(Cr));
      return (0, sr.useEffect)((() => {
        var rr;
        const Lr = Cr ? null === (rr = xr.current) || void 0 === rr ? void 0 : rr.querySelector(`[data-hud-row="${Cr}"]`) : null;
        if (!Lr) return;
        const tr = Lr.closest(".SettingsMenuRight"),
          pr = performance.now();
        let sr = null;
        const Kr = () => {
            clearInterval(kr), null === tr || void 0 === tr || tr.removeEventListener("scroll", br)
          },
          br = () => {
            hL() || Kr()
          },
          kr = setInterval((() => {
            const rr = performance.now();
            rr - pr > 1500 ? Kr() : hL() ? sr = null : null === sr ? sr = rr : rr - sr >= 150 && (Kr(), function(rr) {
              var Lr;
              const tr = rr.closest(".SettingsMenuRight"),
                pr = null === (Lr = rr.closest(".HudLayoutSettings")) || void 0 === Lr ? void 0 : Lr.querySelector(".HudLayoutPreviewBox");
              if (!tr || !pr) return;
              const sr = pr.getBoundingClientRect().bottom + 8,
                Kr = tr.getBoundingClientRect().bottom - 8,
                Cr = rr.getBoundingClientRect();
              Cr.top < sr ? tr.scrollBy({
                top: Cr.top - sr,
                behavior: "smooth"
              }) : Cr.bottom > Kr && tr.scrollBy({
                top: Math.min(Cr.bottom - Kr, Cr.top - sr),
                behavior: "smooth"
              })
            }(Lr))
          }), 50);
        return null === tr || void 0 === tr || tr.addEventListener("scroll", br, {
          passive: !0
        }), Kr
      }), [Cr, gr]), (0, jr.jsx)("div", {
        ref: xr,
        className: "SettingBoxGroup HudElementList",
        children: nr.h.filter((rr => tr.has(rr.id) && (vr || !(0, fr.X)(rr.id)))).map((tr => {
          const pr = (0, fr.K)(Kr, tr.id),
            sr = (0, fr.z)(Kr, tr.id),
            xr = tr.id === Cr,
            gr = tr.scale && !Br,
            cr = Nr(tr.id, xr);
          return (0, jr.jsxs)("div", {
            "data-hud-row": tr.id,
            className: kr()("SettingBox HudElementRow", {
              Open: xr,
              Hidden: sr,
              Child: void 0 !== tr.parent,
              Grandchild: (0, nr.q)(tr.id).length > 1
            }),
            children: [(0, jr.jsxs)("div", {
              className: "HudElementRowHead",
              children: [(0, jr.jsx)("button", {
                type: "button",
                className: "HudElementRowName",
                "aria-expanded": gr ? xr : void 0,
                onClick: () => {
                  br(tr.id)
                },
                children: (0, jr.jsxs)("span", {
                  className: "HudElementRowLabel",
                  children: [(0, nr.w)(tr.id, yr, Lr, qr), tr.scale && 1 !== pr[2] && !(xr && gr) && (0, jr.jsxs)(jr.Fragment, {
                    children: [" ", (0, jr.jsx)("span", {
                      className: "HudElementRowSize",
                      children: Zt(pr[2])
                    })]
                  }), gr && (0, jr.jsxs)(jr.Fragment, {
                    children: [" ", (0, jr.jsx)("span", {
                      className: "HudElementRowChevron",
                      children: "\u25be"
                    })]
                  })]
                })
              }), (0, jr.jsx)(Wr, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: tr.id,
                actionButtons: yr,
                keyNames: qr,
                locked: ar.has(tr.id),
                lockable: er(tr.id),
                onLocked: Zr
              }), "menu" === tr.id && (0, jr.jsx)(Pr, {
                className: "HudElementRowIcon",
                open: vr,
                name: (0, nr.w)(tr.id, yr, Lr, qr),
                onToggle: wr
              }), "menu" !== tr.id && (0, jr.jsx)(Tr, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: tr.id,
                elements: Kr,
                actionButtons: yr,
                keyNames: qr,
                onHidden: Sr
              }), (0, jr.jsx)(Jr, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                onlyWhenMoved: !0,
                locked: ar.has(tr.id),
                id: tr.id,
                elements: Kr,
                actionButtons: yr,
                keyNames: qr,
                onReset: Rr
              })]
            }), xr && gr && (0, jr.jsx)(vt, {
              info: tr,
              tuple: pr,
              props: rr
            }), cr && (0, jr.jsx)("div", {
              className: "HudElementNote",
              children: cr
            })]
          }, tr.id)
        }))
      })
    }

    function xt(rr) {
      let {
        preview: Lr,
        quick: tr,
        onFullScreen: Kr,
        resting: Cr,
        onSidePanel: br
      } = rr;
      const {
        t: kr
      } = (0, pr.z)(), Rr = kt(), Nr = (0, sr.useRef)(null), {
        width: yr
      } = (0, mr.c)(Nr), qr = Math.floor(Rr.width * Math.min(1, Lr.maxHeight / Rr.height)), Br = yr - qr - 12, ar = Br >= 130, er = yr > 0;
      (0, sr.useEffect)((() => {
        er && br(ar)
      }), [er, ar, br]);
      const Zr = (0, Gr.D)(ar ? qr : yr, Rr.width, Rr.height, Lr.maxHeight),
        vr = Cr ? (0, jr.jsx)("div", {
          className: "HudPreviewResting",
          style: {
            height: Rr.height * Zr
          }
        }) : (0, jr.jsx)(St, {
          ...Lr
        }),
        wr = rr => (0, jr.jsxs)(Sr.I, {
          className: "HudLayoutFullScreenButton",
          ariaLabel: kr("hudLayout:fullScreen"),
          analyticsClick: {
            id: "hud_layout.full_screen"
          },
          onClick: Kr,
          children: [(0, jr.jsx)(ir.d, {
            name: "expand"
          }), rr && (0, jr.jsx)("span", {
            children: kr("hudLayout:fullScreen")
          })]
        });
      return (0, jr.jsxs)("div", {
        ref: Nr,
        className: "SettingBox HudLayoutPreviewBox",
        children: [yr > 0 && ar && (0, jr.jsxs)("div", {
          className: "HudLayoutPreviewRow",
          children: [(0, jr.jsx)("div", {
            style: {
              width: qr
            },
            children: vr
          }), (0, jr.jsx)("div", {
            className: "HudLayoutSidePanel",
            children: (0, jr.jsx)(jL, {
              selected: Lr.selected,
              ...tr,
              joystickFixed: Lr.joystickFixed,
              extra: wr(!Lr.selected || Br >= 278)
            })
          })]
        }), yr > 0 && !ar && (0, jr.jsxs)(jr.Fragment, {
          children: [vr, (0, jr.jsx)("div", {
            className: "HudLayoutCornerButton",
            children: wr(!1)
          })]
        })]
      })
    }
    var jt = tr(5522),
      gt = tr(3679),
      ct = tr(3629);
    const lt = rr => {
      const Lr = zr.t * ("sides" === rr ? window.innerWidth : window.innerHeight);
      return Math.min(64, 2 * Math.floor(Lr / 2))
    };

    function ft(rr, Lr, tr) {
      const [pr, sr, Kr, Cr] = rr;
      return "sides" === Lr ? [pr, tr, Kr, tr] : [tr, sr, tr, Cr]
    }
    const ut = [null, null, null, null],
      Ht = rr => `${rr}px`;

    function Et(rr) {
      let {
        safe: Lr,
        onPreview: tr,
        onCommit: Kr
      } = rr;
      const {
        t: Cr
      } = (0, pr.z)(), br = (0, zr.B)(null !== Lr && void 0 !== Lr ? Lr : ut, window.innerWidth, window.innerHeight, JL(document).map(Math.round)), kr = (0, sr.useRef)(null !== Lr && void 0 !== Lr ? Lr : ut);
      kr.current = null !== Lr && void 0 !== Lr ? Lr : ut;
      const Rr = rr => {
        const Lr = Math.min(lt(rr), "sides" === rr ? Math.max(br[1], br[3]) : Math.max(br[0], br[2]));
        return (0, jr.jsx)(qr.g, {
          name: Cr("sides" === rr ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
          min: 0,
          max: lt(rr),
          step: 2,
          initValue: Lr,
          format: Ht,
          onChange: Lr => {
            tr(ft(kr.current, rr, Lr))
          },
          onChangeComplete: pr => {
            if (pr === Lr) return void tr(kr.current);
            const sr = ft(kr.current, rr, pr);
            kr.current = sr, Kr(sr), (0, cr.reportAnalyticsClick)({
              id: "hud_layout.safe_zone",
              value: rr
            })
          }
        })
      };
      return (0, jr.jsxs)("div", {
        className: "SettingBoxGroup HudSafeZone",
        children: [(0, jr.jsxs)("div", {
          className: "SettingBox HudSafeZoneHeader",
          children: [(0, jr.jsx)("div", {
            children: Cr("hudLayout:safeZone")
          }), (0, jr.jsx)(Sr.I, {
            active: null === Lr,
            pressed: null === Lr,
            onClick: () => {
              Kr(null)
            },
            children: Cr("hudLayout:safeZoneAuto")
          })]
        }), Rr("sides"), Rr("ends")]
      })
    }
    const Yt = {
      cluster: "hudLayout:clusterNote",
      inventory: "hudLayout:inventoryNote",
      menu: "hudLayout:menuNote",
      arrows: "hudLayout:arrowsNote",
      sprint: "hudLayout:sprintNote",
      effects: "hudLayout:effectsNote",
      zoom: "hudLayout:zoomNote",
      drop: "hudLayout:dropNote"
    };

    function Ft() {
      const {
        t: rr
      } = (0, pr.z)(), Lr = (0, fr.nb)(), {
        clientEscMenuOptions: tr
      } = (0, Rr.q)(["clientEscMenuOptions"]), Kr = (0, ur.f)(), Cr = Lr.hudLayouts[Kr], [br, kr] = (0, sr.useState)(null), {
        rowIconsOpen: Nr,
        onRowIconsOpen: yr,
        select: Br
      } = function(rr, Lr) {
        const [tr, pr] = (0, sr.useState)((() => fr.N.some((Lr => void 0 !== rr.hudElements[Lr] || rr.hudLocked.includes(Lr))))), Kr = (0, sr.useCallback)((rr => {
          Lr(rr), (0, fr.X)(rr) && pr(!0)
        }), [Lr]);
        return {
          rowIconsOpen: tr,
          onRowIconsOpen: pr,
          select: Kr
        }
      }(Cr, kr), [ar, er] = (0, sr.useState)([]), [Zr, vr] = (0, sr.useState)(null), [wr, xr] = wL(), gr = (0, sr.useCallback)(((rr, Lr, tr) => {
        er(Lr), xr(tr);
        const pr = Object.keys(rr);
        vr((rr => (null === rr || void 0 === rr ? void 0 : rr.size) === pr.length && pr.every((Lr => rr.has(Lr))) ? rr : new Set(pr)))
      }), [xr]), {
        gameState: lr
      } = (0, Rr.q)(["gameState"]), Hr = (0, gt.g)(), Yr = (0, ct.l)(), [Fr] = (0, sr.useState)((() => {
        var rr, Lr, tr, pr;
        return "inGame" === lr ? (0, LL.A)(document, Hr, {
          rightOfCamera: null !== (rr = null === (Lr = Yr.rightOfCamera) || void 0 === Lr ? void 0 : Lr.icon) && void 0 !== rr ? rr : null,
          leftEnd: null !== (tr = null === (pr = Yr.leftEnd) || void 0 === pr ? void 0 : pr.icon) && void 0 !== tr ? tr : null
        }) : LL.c
      })), ir = (0, sr.useRef)(null), Dr = (0, sr.useRef)(null), Tr = function(rr) {
        const [Lr, tr] = (0, sr.useState)((() => .4 * window.innerHeight));
        return (0, sr.useLayoutEffect)((() => {
          var Lr;
          const pr = null === (Lr = rr.current) || void 0 === Lr ? void 0 : Lr.closest(".SettingsMenuRight");
          if (!pr) return;
          const sr = () => {
            const rr = pr.clientHeight < it ? .4 : .5;
            tr(Math.max(80, pr.clientHeight * rr - 24))
          };
          sr();
          const Kr = new ResizeObserver(sr);
          return Kr.observe(pr), () => {
            Kr.disconnect()
          }
        }), [rr]), Lr
      }(Dr), Jr = (0, jt.q)(tr.joystickMode), Wr = tr.touchActionButtons, Pr = (0, sr.useMemo)((() => (0, LL.w)(Fr, Wr)), [Fr, Wr]), or = (0, sr.useMemo)((() => new Set((0, LL.s)(Fr, Wr).map((rr => LL.f[rr])))), [Fr, Wr]);
      (0, sr.useEffect)((() => {
        (0, cr.reportAnalyticsClick)({
          id: "hud_layout.open"
        })
      }), []);
      const [Or, Ar] = (0, sr.useState)(!1), [Xr, Mr] = (0, sr.useState)(!1), hr = (0, sr.useRef)(null);
      Rt(hr, !Xr);
      const [mr, Gr] = (0, sr.useState)(!1), Qr = (0, sr.useCallback)((() => {
        Gr(!1)
      }), []), zr = (0, sr.useMemo)((() => new Set(Cr.hudLocked)), [Cr.hudLocked]), Ur = rr => {
        var Lr, tr;
        const pr = (0, fr.t)(),
          sr = rr(pr);
        (0, fr.lb)(null !== (Lr = null === (tr = ir.current) || void 0 === tr ? void 0 : tr.keepLocks(pr, sr)) && void 0 !== Lr ? Lr : sr)
      }, rL = (rr, Lr) => {
        Ur((tr => (0, fr.qb)(tr, Kr, rr, Lr)))
      }, tL = (rr, Lr, tr) => {
        rL(rr, {
          dx: Lr,
          dy: tr
        }), (0, cr.reportAnalyticsClick)({
          id: "hud_layout.edit",
          value: `move:${rr}`
        })
      }, pL = (rr, Lr) => {
        Ur((tr => (0, fr.tb)(tr, Kr, rr, Lr)))
      }, sL = rr => {
        const Lr = nr.f[rr];
        return (Lr.move || Lr.scale) && ("joystick" !== rr || Jr) && !(0, Vr.v)(rr, Cr.hudElements[rr])
      }, KL = rr => nr.f[rr].move && ("joystick" !== rr || Jr) && !zr.has(rr), CL = new Set(nr.h.map((rr => rr.id)).filter((rr => {
        const Lr = (0, fr.X)(rr) && !Fr.rowIcons.includes(rr) || fr.C[rr].hiddenByDefault && !(0, LL.q)(Fr, rr);
        return null === Zr || Zr.has(rr) || (0, fr.z)(Cr.hudElements, rr) && !Lr
      }))), bL = {
        present: CL,
        actionButtons: Wr,
        keyNames: Pr,
        scaleCaps: wr,
        sizeBesidePreview: Or,
        elements: Cr.hudElements,
        selected: br,
        onSelect: Br,
        rowIconsOpen: Nr,
        onRowIconsOpen: yr,
        onScalePreview: (rr, Lr) => {
          var tr;
          null === (tr = ir.current) || void 0 === tr || tr.setScale(rr, Lr)
        },
        onScale: (rr, Lr) => {
          rL(rr, {
            scale: Lr
          }), (0, cr.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `size:${rr}`
          })
        },
        onHidden: (rr, Lr) => {
          rL(rr, {
            hidden: Lr
          }), (0, cr.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `${Lr?"hide":"show"}:${rr}`
          })
        },
        onReset: rr => {
          rL(rr, fr.d)
        },
        locked: zr,
        lockable: sL,
        onLocked: pL,
        note: (Lr, tr) => {
          const pr = tr && ar.length > 0 ? rr("hudLayout:overlapsNote", {
            names: (0, nr.t)(ar, Wr, rr, Pr)
          }) : null;
          if (tr && dr(Lr, Jr)) return (0, jr.jsxs)(jr.Fragment, {
            children: [pr && (0, jr.jsx)("span", {
              children: pr
            }), (0, jr.jsx)("span", {
              children: rr("hudLayout:floatingJoystickNote")
            }), !Or && (0, jr.jsx)(Ir, {})]
          });
          if (pr) return pr;
          const sr = tr && zr.has(Lr) ? rr("hudLayout:lockedNote") : null,
            Kr = tr && or.has(Lr) ? rr("hudLayout:contextSlotNote") : null;
          if (sr || Kr) return (0, jr.jsxs)(jr.Fragment, {
            children: [sr && (0, jr.jsx)("span", {
              children: sr
            }), Kr && (0, jr.jsx)("span", {
              children: Kr
            })]
          });
          if (tr && (0, Vr.v)(Lr, Cr.hudElements[Lr]) && KL(Lr)) return rr("hudLayout:rowIconNote");
          const br = Yt[Lr];
          return tr && br ? rr(br) : (0, nr.A)(Lr) && (0, fr.z)(Cr.hudElements, Lr) ? rr("hudLayout:inventoryHiddenNote", {
            name: (0, nr.w)(Lr, Wr, rr, Pr)
          }) : null
        }
      };
      return (0, jr.jsxs)("div", {
        ref: Dr,
        className: "HudLayoutSettings",
        children: [(0, jr.jsxs)("div", {
          ref: hr,
          className: "HudLayoutBody",
          children: [(0, jr.jsx)("div", {
            className: "HudLayoutOrientation",
            children: rr("landscape" === Kr ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
          }), (0, jr.jsx)(xt, {
            preview: {
              layout: Lr,
              orientation: Kr,
              selected: br,
              onSelect: Br,
              onMove: tL,
              canMove: KL,
              actionButtons: Wr,
              joystickFixed: Jr,
              presence: Fr,
              keyNames: Pr,
              maxHeight: Tr,
              apiRef: ir,
              onMeasured: gr,
              onReady: Mr,
              lockable: sL
            },
            quick: {
              layout: Cr,
              actionButtons: Wr,
              keyNames: Pr,
              scaleCaps: wr,
              overlaps: ar,
              onScale: bL.onScale,
              onHidden: bL.onHidden,
              onReset: bL.onReset,
              locked: zr,
              lockable: sL,
              onLocked: pL
            },
            onFullScreen: () => {
              Gr(!0)
            },
            resting: mr,
            onSidePanel: Ar
          }), mr && (0, jr.jsx)(yt, {
            layout: Lr,
            orientation: Kr,
            selected: br,
            onSelect: Br,
            onMove: tL,
            canMove: KL,
            actionButtons: Wr,
            joystickFixed: Jr,
            presence: Fr,
            keyNames: Pr,
            onScale: bL.onScale,
            onHidden: bL.onHidden,
            onReset: bL.onReset,
            locked: zr,
            lockable: sL,
            onLocked: pL,
            apiRef: ir,
            onClose: Qr
          }), (0, jr.jsx)(Et, {
            safe: Cr.hudSafe,
            onCommit: rr => {
              Ur((Lr => (0, fr.vb)(Lr, Kr, rr)))
            },
            onPreview: rr => {
              var Lr;
              null === (Lr = ir.current) || void 0 === Lr || Lr.setSafe(rr)
            }
          }), (0, jr.jsx)(qr.c, {
            label: rr("hudLayout:snapCentre"),
            checked: Lr.hudSnapCentre,
            onClick: rr => {
              (0, fr.ib)(rr)
            },
            circleInfoText: rr("hudLayout:snapCentreInfo")
          }), (0, jr.jsx)(wt, {
            ...bL
          }), (0, jr.jsx)(qr.e, {
            label: rr("hudLayout:shape"),
            options: fr.Q.map((Lr => ({
              value: Lr,
              label: rr(`hudLayout:shape_${Lr}`)
            }))),
            value: Lr.hudShape,
            onChange: rr => {
              Ur((Lr => ({
                ...Lr,
                hudShape: rr
              }))), (0, cr.reportAnalyticsClick)({
                id: "hud_layout.shape",
                value: rr
              })
            }
          }), (0, jr.jsx)(qr.g, {
            name: rr("hudLayout:opacity"),
            min: fr.h,
            max: 1,
            step: .05,
            initValue: Lr.hudKeyOpacity,
            format: rr => `${Math.round(100*rr)}%`,
            circleInfoText: rr("hudLayout:opacityInfo"),
            onChange: rr => {
              var Lr;
              null === (Lr = ir.current) || void 0 === Lr || Lr.setKeyStyle({
                hudKeyOpacity: rr
              })
            },
            onChangeComplete: rr => {
              (0, fr.fb)(rr), (0, cr.reportAnalyticsClick)({
                id: "hud_layout.edit",
                value: "opacity"
              })
            }
          }), (0, jr.jsx)(et, {
            colour: Lr.hudKeyColour,
            previewApi: ir
          })]
        }), (0, jr.jsx)(Sr.F, {
          className: "HudLayoutResetAll",
          analyticsClick: {
            id: "hud_layout.reset_all"
          },
          onClick: () => {
            !async function() {
              const rr = Er.NotificationProvider.showPromptPopup({
                title: "hudLayout:resetAllTitle",
                subtitle: "hudLayout:resetAllSubtitle",
                confirmText: "hudLayout:resetAllConfirm",
                cancelText: "general:cancel",
                destructive: !0
              });
              !0 === await rr.getResult() && (0, fr.Y)()
            }()
          },
          children: rr("hudLayout:resetAll")
        })]
      })
    }
    const it = 350;
    const nt = [function() {
      const {
        t: rr
      } = (0, pr.z)(), [Lr, tr] = (0, sr.useState)(!1), Kr = (0, sr.useRef)(null);
      return (0, sr.useEffect)((() => {
        var rr;
        Lr && (null === (rr = Kr.current) || void 0 === rr || rr.scrollIntoView({
          block: "start",
          behavior: "smooth"
        }))
      }), [Lr]), (0, jr.jsxs)("div", {
        className: "HudLayoutSection",
        children: [(0, jr.jsx)(Yr.c, {
          ref: Kr,
          icon: "arrows-up-down-left-right",
          title: rr("hudLayout:title"),
          sub: rr("hudLayout:entrySub"),
          expanded: Lr,
          onClick: () => {
            tr(!Lr)
          }
        }), Lr && (0, jr.jsx)(Ft, {})]
      })
    }, function() {
      const {
        t: rr
      } = (0, pr.z)(), {
        gameState: Lr
      } = (0, Rr.q)(["gameState"]), tr = (0, lr.j)((0, Br.g)("runningSpeed"), (0, Br.g)("walkingSpeed")), sr = !(0, fr.z)((0, ur.c)().hudElements, "sprint");
      return "inGame" !== Lr || tr ? (0, jr.jsx)(qr.c, {
        label: rr("touchSettings:sprintKey"),
        checked: sr,
        onClick: rr => {
          (0, fr.Z)("sprint", !rr), (0, cr.reportAnalyticsClick)({
            id: "touch_settings.sprint_key",
            value: rr ? "show" : "hide"
          })
        },
        circleInfoText: rr("touchSettings:sprintKeyInfo")
      }) : null
    }, function() {
      const {
        t: rr
      } = (0, pr.z)(), {
        joystickMode: Lr,
        touchSpeedCurve: tr,
        autorun: sr,
        jumpLock: Kr,
        touchEdgeGuard: Cr
      } = (0, Rr.q)(["clientEscMenuOptions"]).clientEscMenuOptions;
      return (0, jr.jsxs)(jr.Fragment, {
        children: [(0, jr.jsx)(qr.e, {
          label: rr("settingsMenu:joystick"),
          options: xr.xb.map((Lr => ({
            value: Lr,
            label: rr(gr[Lr])
          }))),
          value: Lr,
          onChange: rr => {
            Rr.d.setClientEscMenuOptions({
              joystickMode: rr
            })
          },
          circleInfoText: rr("settingsMenu:joystickInfo")
        }), (0, jr.jsx)(qr.c, {
          label: rr("settingsMenu:preciseWalking"),
          checked: tr,
          onClick: rr => {
            Rr.d.setClientEscMenuOptions({
              touchSpeedCurve: rr
            })
          },
          circleInfoText: rr("settingsMenu:preciseWalkingInfo")
        }), (0, jr.jsx)(qr.c, {
          label: rr("settingsMenu:autoRun"),
          checked: sr,
          onClick: rr => {
            Rr.d.setClientEscMenuOptions({
              autorun: rr
            })
          },
          circleInfoText: rr("settingsMenu:autoRunInfo")
        }), (0, jr.jsx)(qr.c, {
          label: rr("settingsMenu:jumpLock"),
          checked: Kr,
          onClick: rr => {
            Rr.d.setClientEscMenuOptions({
              jumpLock: rr
            })
          },
          circleInfoText: rr("settingsMenu:jumpLockInfo")
        }), (0, jr.jsx)(qr.c, {
          label: rr("touchSettings:stopAtEdges"),
          checked: Cr,
          onClick: rr => {
            Rr.d.setClientEscMenuOptions({
              touchEdgeGuard: rr
            })
          },
          circleInfoText: rr("touchSettings:stopAtEdgesInfo")
        })]
      })
    }, function() {
      return (0, jr.jsx)(wr.b, {})
    }, function() {
      const {
        t: rr
      } = (0, pr.z)(), {
        clientEscMenuOptions: Lr
      } = (0, Rr.q)(["clientEscMenuOptions"]);
      return (0, Hr.b)() ? (0, jr.jsx)(qr.c, {
        label: rr("settingsMenu:vibration"),
        checked: Lr.vibration,
        onClick: rr => {
          Rr.d.setClientEscMenuOptions({
            vibration: rr
          })
        },
        circleInfoText: rr("settingsMenu:vibrationInfo")
      }) : null
    }];

    function Dt() {
      return (0, jr.jsx)(jr.Fragment, {
        children: nt.map(((rr, Lr) => (0, jr.jsx)(rr, {}, Lr)))
      })
    }
    var Tt = tr(10210),
      Jt = tr(10205),
      Wt = tr(1920);

    function Pt() {
      const {
        t: rr
      } = (0, pr.z)(), Lr = (0, Tt.l)(), tr = Jt.f.filter((rr => void 0 !== Lr[rr])).length;
      return (0, jr.jsx)("div", {
        className: "ControlsContainer QuickChatPhrasesSection",
        children: (0, jr.jsxs)(dt, {
          title: rr("quickChat:settingsTitle"),
          defaultOpen: !1,
          children: [Jt.f.map(((rr, tr) => (0, jr.jsx)(ot, {
            phraseKey: rr,
            number: tr + 1,
            custom: Lr[rr]
          }, rr))), tr > 1 && (0, jr.jsx)(Sr.F, {
            className: "QuickChatPhrasesResetAll",
            onClick: Tt.c,
            children: rr("quickChat:resetAll")
          })]
        })
      })
    }

    function ot(rr) {
      let {
        phraseKey: Lr,
        number: tr,
        custom: Kr
      } = rr;
      const {
        t: Cr
      } = (0, pr.z)(), br = Cr(Lr), kr = null !== Kr && void 0 !== Kr ? Kr : br, Rr = (0, sr.useRef)(null);
      return (0, sr.useEffect)((() => {
        const rr = Rr.current;
        return () => {
          var tr;
          rr && (null !== (tr = (0, Tt.b)()[Lr]) && void 0 !== tr ? tr : br) === kr && (0, Tt.j)(Lr, rr.value, br)
        }
      }), [Lr, br, kr]), (0, jr.jsxs)("div", {
        className: "ControlRow QuickChatPhraseRow",
        children: [(0, jr.jsx)(Wt.b, {
          domRef: Rr,
          className: "QuickChatPhraseInput",
          defaultValue: kr,
          maxLength: rL.yd,
          ariaLabel: Cr("quickChat:phraseNumber", {
            number: tr
          }),
          onEnter: () => {
            var rr;
            null === (rr = Rr.current) || void 0 === rr || rr.blur()
          },
          onBlur: () => {
            var rr;
            const tr = Rr.current;
            tr && ((0, Tt.j)(Lr, tr.value, br), tr.value = null !== (rr = (0, Tt.b)()[Lr]) && void 0 !== rr ? rr : br)
          }
        }, kr), (0, jr.jsx)(Sr.I, {
          className: "QuickChatPhraseReset",
          disabled: void 0 === Kr,
          ariaLabel: Cr("quickChat:resetPhrase", {
            number: tr
          }),
          onClick: () => {
            (0, Tt.f)(Lr)
          },
          children: (0, jr.jsx)(ir.d, {
            name: "rotate-left"
          })
        })]
      })
    }
    var Ot = tr(5431);

    function At() {
      const {
        t: rr
      } = (0, pr.z)(), {
        isTouchScreen: Lr,
        clientEscMenuOptions: tr,
        gameState: Cr
      } = (0, Rr.q)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), br = (0, Br.g)("ezBridging"), kr = (0, Br.g)("ezTowering"), er = "inGame" !== Cr || !0 === br, Zr = (0, ar.i)(), wr = null !== Zr && ("inGame" !== Cr || !0 === kr), [, xr] = (0, sr.useReducer)((rr => rr + 1), 0), gr = (0, vr.g)(), [cr, lr] = (0, sr.useState)(Ot.f);
      return (0, jr.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [gr && (0, jr.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, jr.jsx)("div", {
            children: rr("controller:settingsControlsNote")
          }), (0, jr.jsx)(Sr.I, {
            onClick: () => {
              Rr.d.set({
                openSettingsCategory: "controller"
              })
            },
            children: rr("controller:settingsOpenController")
          })]
        }), (0, Nr.isTouchscreen)() && !(0, Nr.isMobile)() ? (0, jr.jsx)(jr.Fragment, {
          children: (0, jr.jsx)(qr.c, {
            label: rr("settingsMenu:useTouchControls"),
            checked: cr,
            onClick: rr => {
              (0, Ot.e)(rr), lr(rr)
            }
          })
        }) : null, Lr && (0, jr.jsx)(Dt, {}), (Lr || gr) && (0, jr.jsx)(Pt, {}), er && (0, jr.jsx)(qr.c, {
          label: rr("settingsMenu:ezBridging"),
          checked: tr.ezBridging,
          onClick: rr => {
            Rr.d.setClientEscMenuOptions({
              ezBridging: rr
            })
          },
          circleInfoText: rr("settingsMenu:ezBridgingInfo")
        }), wr && (0, jr.jsx)(qr.c, {
          label: rr("settingsMenu:ezTowering"),
          checked: tr.ezTowering,
          onClick: rr => {
            Rr.d.setClientEscMenuOptions({
              ezTowering: rr
            })
          },
          circleInfoText: rr("jump" === Zr ? "ezTowering:jumpInfo" : "settingsMenu:ezToweringInfo")
        }), (0, jr.jsx)(qr.c, {
          label: rr("settingsMenu:crouchToggle"),
          checked: tr.crouchIsToggle,
          onClick: rr => {
            Rr.d.setClientEscMenuOptions({
              crouchIsToggle: rr
            })
          },
          circleInfoText: rr("settingsMenu:crouchToggleInfo")
        }), (0, jr.jsx)(qr.c, {
          label: rr("settingsMenu:hideUiToggle"),
          checked: tr.hideUiIsToggle,
          onClick: rr => {
            Rr.d.setClientEscMenuOptions({
              hideUiIsToggle: rr
            })
          },
          circleInfoText: rr("settingsMenu:hideUiToggleInfo")
        }), "mouseOnly" !== (0, yr.c)() && (0, jr.jsx)(qr.g, {
          name: rr("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: tr.touchscreenSensitivity,
          onChange: rr => {
            Rr.d.setClientEscMenuOptions({
              touchscreenSensitivity: rr
            })
          }
        }), !(0, Nr.isMobile)() && (0, jr.jsx)(qr.g, {
          name: rr("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: tr.mouseSensitivity,
          onChange: rr => {
            Rr.d.setClientEscMenuOptions({
              mouseSensitivity: rr
            })
          }
        }), !(0, Nr.isMobile)() && (0, jr.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, jr.jsx)("div", {
            className: "SliderText",
            children: rr("settingsMenu:keyBindings")
          }), Kr.f.map((Lr => (0, jr.jsx)(dt, {
            title: rr(Lr.name.translationKey, Lr.name.params),
            defaultOpen: Kr.i.has(Lr.id),
            children: Lr.actions.map((rr => (0, jr.jsx)(It, {
              noaAction: rr,
              forceUpdate: xr,
              clashesWith: Lr.clashesWith,
              showPadGlyph: gr
            }, rr)))
          }, Lr.name.translationKey))), (0, jr.jsx)(Sr.F, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, Kr.B)(), xr()
            },
            children: rr("controls:resetBindings")
          })]
        })]
      })
    }

    function dt(rr) {
      let {
        title: Lr,
        defaultOpen: tr,
        children: pr
      } = rr;
      const [Kr, Cr] = (0, sr.useState)(tr);
      return (0, jr.jsxs)("div", {
        className: kr()("ControlsSection", {
          Collapsed: !Kr
        }),
        children: [(0, jr.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            Cr(!Kr)
          },
          children: [(0, jr.jsx)("div", {
            className: "ControlsSectionTitle",
            children: Lr
          }), (0, jr.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), Kr && (0, jr.jsx)("div", {
          className: "ControlsSectionRows",
          children: pr
        })]
      })
    }

    function It(rr) {
      let {
        noaAction: Lr,
        forceUpdate: tr,
        clashesWith: br,
        showPadGlyph: Rr
      } = rr;
      const {
        t: Nr
      } = (0, pr.z)(), yr = (0, Zr.c)(Lr), [qr, Br] = (0, sr.useState)(!1), [ar, vr] = (0, sr.useState)("controls:clickToEnterNewBinding"), [wr, xr] = (0, sr.useState)(null), [gr, cr] = (0, sr.useState)(null), lr = (0, sr.useRef)(null);
      (0, sr.useEffect)((() => {
        qr && lr.current && lr.current.focus()
      }), [qr]);
      const fr = Kr.u[Lr].filter((rr => Cr.i[rr]));
      let ur = null;
      const Hr = [],
        Er = br.flatMap((rr => {
          var Lr, tr;
          return null !== (Lr = null === (tr = Kr.f.find((Lr => Lr.id === rr))) || void 0 === tr ? void 0 : tr.actions) && void 0 !== Lr ? Lr : []
        }));
      for (const pr of Er) {
        if (pr === Lr) continue;
        const rr = Kr.u[pr];
        for (const Lr of rr) fr.includes(Lr) && Hr.push(Nr(Kr.x[pr].translationKey, Kr.x[pr].params))
      }
      Hr.length > 0 && (ur = Nr("controls:sharedBindingsWarning") + " ", ur += Hr.join(", "));
      const Yr = () => {
          Br(!1), xr(null), vr("controls:clickToEnterNewBinding"), cr(null)
        },
        Fr = () => "BindingInput_" + Lr;
      return (0, jr.jsxs)("div", {
        className: kr()("ControlRow", {
          WarningBorder: null !== ur
        }),
        children: [(0, jr.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, jr.jsxs)("div", {
            className: "ControlName",
            children: [Nr(Kr.x[Lr].translationKey, Kr.x[Lr].params), Rr && yr && (0, jr.jsx)(er.c, {
              glyph: yr,
              className: "ControlPadGlyph"
            })]
          }), (0, jr.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, jr.jsxs)("div", {
              className: "ControlBindingsList",
              children: [fr.map((rr => (0, jr.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, jr.jsx)("div", {
                  children: (0, Kr.m)(rr)
                }), (0, jr.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const pr = (0, Kr.y)(Lr, rr);
                    pr.isError() ? cr(pr.asError().message) : cr(null), tr()
                  },
                  children: "\xd7"
                })]
              }, rr))), !qr && (0, jr.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                onClick: () => {
                  Br(!0), cr(null)
                },
                children: (0, jr.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), qr && (0, jr.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, jr.jsxs)("div", {
                className: "InputContainer",
                children: [(0, jr.jsx)("div", {
                  className: "InputOverlay",
                  children: wr ? (0, Kr.m)(wr) : (0, jr.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: Nr(ar)
                  })
                }), (0, jr.jsx)("input", {
                  ref: lr,
                  id: Fr(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: rr => {
                    if ("Escape" === rr.code) return Yr(), rr.preventDefault(), void rr.stopPropagation();
                    const Lr = rr.code;
                    Cr.b.includes(Lr) ? (cr(null), xr(Lr)) : (cr("controls:keyIsReserved"), xr(null)), rr.preventDefault(), rr.stopPropagation()
                  },
                  onMouseDown: rr => {
                    const Lr = "Mouse" + (rr.button + 1);
                    document.activeElement && document.activeElement.id === Fr() ? Cr.b.includes(Lr) ? (cr(null), xr(Lr)) : (cr("controls:keyIsReserved"), xr(null)) : vr("controls:enterNewBinding"), rr.stopPropagation()
                  },
                  onBlur: () => {
                    vr("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, jr.jsx)(Sr.d, {
                onPointerDown: rr => {
                  rr.preventDefault()
                },
                onClick: () => {
                  (0, Kr.b)(Lr, wr), tr(), Yr()
                },
                className: "ControlBindingAddButton",
                disabled: null === wr,
                children: Nr("general:add")
              }), (0, jr.jsx)("div", {
                className: "ControlBindingAddCancel",
                onClick: () => {
                  Yr()
                },
                children: "\xd7"
              })]
            }), gr && (0, jr.jsx)("div", {
              className: "ControlBindingError",
              children: Nr(gr)
            })]
          })]
        }), ur && (0, jr.jsx)("div", {
          className: "ControlRowWarning",
          children: ur
        })]
      })
    }
  },
  10305: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Cr
    });
    var pr = tr(72),
      sr = tr(1554),
      Kr = tr(1423);
    const Cr = (0, pr.forwardRef)((function(rr, Lr) {
      let {
        icon: tr,
        title: pr,
        sub: Cr,
        expanded: br,
        onClick: kr
      } = rr;
      return (0, Kr.jsxs)("button", {
        ref: Lr,
        type: "button",
        className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
        "aria-expanded": br,
        onClick: kr,
        children: [(0, Kr.jsx)(sr.d, {
          name: tr,
          className: "FeaturedSettingsEntryIcon"
        }), (0, Kr.jsxs)("span", {
          className: "FeaturedSettingsEntryText",
          children: [(0, Kr.jsx)("span", {
            className: "FeaturedSettingsEntryTitle",
            children: pr
          }), (0, Kr.jsx)("span", {
            className: "FeaturedSettingsEntrySub",
            children: Cr
          })]
        }), (0, Kr.jsx)("span", {
          className: "FeaturedSettingsEntryChevron",
          children: "\u25be"
        })]
      })
    }))
  },
  10337: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Cr
    });
    var pr = tr(1218),
      sr = tr.n(pr),
      Kr = tr(1423);

    function Cr(rr) {
      let {
        label: Lr,
        value: tr,
        swatches: pr,
        customLabel: Cr,
        onChange: br
      } = rr;
      const kr = !pr.some((rr => rr.colour === tr));
      return (0, Kr.jsxs)("div", {
        className: "SettingBox SettingsColourRow",
        children: [(0, Kr.jsx)("div", {
          className: "SliderText",
          children: Lr
        }), (0, Kr.jsxs)("div", {
          className: "SettingsSwatches",
          role: "radiogroup",
          "aria-label": Lr,
          children: [pr.map((rr => (0, Kr.jsx)("button", {
            type: "button",
            role: "radio",
            "aria-checked": rr.colour === tr,
            "aria-label": rr.label,
            "data-pad-focusable": !0,
            className: sr()("SettingsSwatch", {
              Selected: rr.colour === tr
            }),
            style: {
              background: rr.colour
            },
            onClick: () => {
              br(rr.colour)
            }
          }, rr.colour))), (0, Kr.jsx)("label", {
            className: sr()("SettingsSwatch SettingsSwatchCustom", {
              Selected: kr
            }),
            style: kr ? {
              background: tr
            } : void 0,
            title: Cr,
            "data-pad-focusable": !0,
            children: (0, Kr.jsx)("input", {
              type: "color",
              "aria-label": Cr,
              value: tr,
              onChange: rr => {
                br(rr.target.value)
              }
            })
          })]
        })]
      })
    }
  },
  10112: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Zr,
      h: () => er,
      i: () => Rr,
      m: () => vr,
      p: () => wr,
      t: () => yr
    });
    var pr = tr(1914),
      sr = tr(2003);
    const Kr = rr => rr >= 56320 && rr <= 57343,
      Cr = rr => rr >= 55296 && rr <= 56319,
      br = (rr, Lr) => Lr >= 2 && Kr(rr.charCodeAt(Lr - 1)) && Cr(rr.charCodeAt(Lr - 2)) ? Lr - 2 : Math.max(0, Lr - 1),
      kr = (rr, Lr) => {
        let tr;
        var pr, sr;
        return tr = rr.start !== rr.end ? Lr < 0 ? rr.start : rr.end : Lr < 0 ? br(rr.value, rr.start) : (pr = rr.value, (sr = rr.start) + 1 < pr.length && Cr(pr.charCodeAt(sr)) && Kr(pr.charCodeAt(sr + 1)) ? sr + 2 : Math.min(pr.length, sr + 1)), {
          value: rr.value,
          start: tr,
          end: tr
        }
      },
      Sr = ["text", "search", "url", "email", "tel", "password", "number"],
      Rr = rr => !(!(0, sr.d)(rr) || rr.isContentEditable || rr.hasAttribute("data-pad-no-osk")) && (rr instanceof HTMLTextAreaElement || rr instanceof HTMLInputElement && Sr.includes(rr.type)),
      Nr = rr => null !== rr.selectionStart,
      yr = rr => {
        var Lr, tr;
        const {
          value: pr
        } = rr;
        return {
          value: pr,
          start: null !== (Lr = rr.selectionStart) && void 0 !== Lr ? Lr : pr.length,
          end: null !== (tr = rr.selectionEnd) && void 0 !== tr ? tr : pr.length
        }
      },
      qr = (rr, Lr, tr) => {
        if (rr.readOnly) return;
        const sr = rr instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(sr, "value").set.call(rr, Lr.value), Nr(rr) && rr.setSelectionRange(Lr.start, Lr.end), (0, pr.h)(rr, new InputEvent("input", {
          bubbles: !0,
          inputType: tr
        }))
      };
    let Br = !1;
    const ar = (rr, Lr) => !!document.execCommand(rr, !1, Lr) || (Br || (Br = !0, console.warn(`execCommand("${rr}") failed; the on-screen keyboard is setting the value directly`)), !1),
      er = (rr, Lr) => {
        ar("insertText", Lr) || qr(rr, function(rr, Lr) {
          let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
          const pr = rr.value.slice(0, rr.start),
            sr = rr.value.slice(rr.end);
          let Kr = tr < 0 ? Lr.length : Math.max(0, tr - pr.length - sr.length);
          Kr > 0 && Kr < Lr.length && Cr(Lr.charCodeAt(Kr - 1)) && Kr--;
          const br = Lr.slice(0, Kr),
            kr = pr.length + br.length;
          return {
            value: pr + br + sr,
            start: kr,
            end: kr
          }
        }(yr(rr), Lr, rr.maxLength), "insertText")
      },
      Zr = rr => {
        ar("delete") || qr(rr, (rr => {
          const Lr = rr.start === rr.end ? br(rr.value, rr.start) : rr.start;
          return {
            value: rr.value.slice(0, Lr) + rr.value.slice(rr.end),
            start: Lr,
            end: Lr
          }
        })(yr(rr)), "deleteContentBackward")
      },
      vr = (rr, Lr) => {
        if (!Nr(rr)) return;
        const tr = kr(yr(rr), Lr);
        rr.setSelectionRange(tr.start, tr.end)
      },
      wr = rr => {
        Nr(rr) && 0 === rr.selectionStart && 0 === rr.selectionEnd && rr.setSelectionRange(rr.value.length, rr.value.length)
      }
  },
  10259: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => kr
    });
    var pr = tr(26),
      sr = tr(2512),
      Kr = tr(1583),
      Cr = tr(1622),
      br = tr(5322);
    const kr = async () => {
      if ((0, Cr.j)()) {
        if (!0 !== await Kr.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            destructive: !0
          }).getResult() || "inGame" !== pr.d.get("gameState")) return
      }
      const rr = await (0, br.b)();
      "stay" !== rr && "inGame" === pr.d.get("gameState") && ("save" === rr && (0, br.h)(), (0, sr.f)())
    }
  },
  10266: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => kr,
      f: () => Kr,
      g: () => Cr,
      h: () => sr,
      i: () => br
    });
    var pr = tr(2270);
    const sr = "controllerPadShopOpen",
      Kr = rr => pr.i.includes(rr),
      Cr = rr => Object.values(rr).some((rr => !1 !== rr.canBuy && !rr.isRewardedAd)),
      br = (rr, Lr, tr) => {
        var pr, sr, Cr, br;
        const kr = rr.filter((rr => !Kr(rr))),
          Sr = null !== Lr && rr.includes(Lr) ? Lr : null;
        return null !== Sr && !Kr(Sr) && tr(Sr) ? Sr : null !== (pr = null !== (sr = null !== (Cr = null !== (br = kr.find(tr)) && void 0 !== br ? br : kr[0]) && void 0 !== Cr ? Cr : Sr) && void 0 !== sr ? sr : rr[0]) && void 0 !== pr ? pr : null
      },
      kr = rr => rr.userInput || rr.isRewardedAd || "boolean" === typeof rr.isSelected ? null : JSON.stringify([rr.image, rr.cost, rr.currency, rr.amount, rr.customTitle, rr.buyButtonText, rr.description, rr.canBuy])
  },
  10278: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Sr,
      g: () => Rr
    });
    var pr = tr(72),
      sr = tr(1669),
      Kr = tr(2339),
      Cr = tr(1638),
      br = tr(1657),
      kr = tr(1423);
    const Sr = () => {
        const rr = (0, Cr.l)();
        if ((0, pr.useEffect)((() => {
            (0, Cr.i)()
          }), []), !rr) return null;
        const {
          ControllerCategory: Lr
        } = rr;
        return (0, kr.jsx)(br.e, {
          children: (0, kr.jsx)(Lr, {})
        })
      },
      Rr = () => {
        var rr;
        const Lr = (0, Cr.l)(),
          [, tr] = (0, pr.useReducer)((rr => rr + 1), 0);
        return (0, sr.d)(Kr.c, tr), null !== (rr = null === Lr || void 0 === Lr ? void 0 : Lr.hasActivePad()) && void 0 !== rr && rr
      }
  },
  10101: (rr, Lr, tr) => {
    tr.d(Lr, {
      A: () => Sr,
      E: () => ur,
      F: () => gr,
      G: () => cr,
      J: () => er,
      N: () => kr,
      R: () => Rr,
      d: () => Zr,
      g: () => fr,
      j: () => jr,
      m: () => xr,
      q: () => Br,
      t: () => ar,
      u: () => yr,
      w: () => qr,
      x: () => lr
    });
    var pr = tr(33),
      sr = tr(1914),
      Kr = tr(10109),
      Cr = tr(10112),
      br = tr(3561);
    const kr = rr => (0, Cr.i)(rr),
      Sr = rr => {
        const Lr = rr.getBoundingClientRect();
        return {
          x: Lr.left + Lr.width / 2,
          y: Lr.top + Lr.height / 2
        }
      },
      Rr = (rr, Lr, tr) => ({
        bubbles: !0,
        cancelable: !0,
        composed: !0,
        view: window,
        clientX: rr.x,
        clientY: rr.y,
        screenX: rr.x,
        screenY: rr.y,
        button: Lr,
        buttons: tr,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: !0
      }),
      Nr = (rr, Lr) => {
        (0, sr.h)(rr, Lr)
      },
      yr = function(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const pr = 0 === tr ? 1 : 2;
        Nr(rr, new PointerEvent("pointerdown", Rr(Lr, tr, pr))), Nr(rr, new MouseEvent("mousedown", Rr(Lr, tr, pr)))
      },
      qr = function(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        Nr(rr, new PointerEvent("pointerup", Rr(Lr, tr, 0))), Nr(rr, new MouseEvent("mouseup", Rr(Lr, tr, 0)))
      },
      Br = function(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        yr(rr, Lr, tr), qr(rr, Lr, tr), Nr(rr, 0 === tr ? new MouseEvent("click", Rr(Lr, 0, 0)) : new MouseEvent("contextmenu", Rr(Lr, 2, 0)))
      },
      ar = function(rr, Lr, tr) {
        let {
          leaveBelow: pr = null,
          enterBelow: sr = null
        } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        if (rr !== Lr) {
          if (null !== rr && void 0 !== rr && rr.isConnected) {
            const sr = {
              ...Rr(tr, 0, 0),
              relatedTarget: Lr
            };
            Nr(rr, new PointerEvent("pointerout", sr)), Nr(rr, new MouseEvent("mouseout", sr));
            const Kr = rr => !!Lr && rr.contains(Lr) || !!pr && rr.contains(pr);
            for (let Lr = rr; Lr && !Kr(Lr); Lr = Lr.parentElement) Nr(Lr, new PointerEvent("pointerleave", {
              ...sr,
              bubbles: !1
            })), Nr(Lr, new MouseEvent("mouseleave", {
              ...sr,
              bubbles: !1
            }))
          }
          if (Lr) {
            const pr = {
              ...Rr(tr, 0, 0),
              relatedTarget: rr
            };
            Nr(Lr, new PointerEvent("pointerover", pr)), Nr(Lr, new MouseEvent("mouseover", pr));
            const Kr = [],
              Cr = Lr => !(null === rr || void 0 === rr || !rr.isConnected) && Lr.contains(rr) || !!sr && Lr.contains(sr);
            for (let rr = Lr; rr && !Cr(rr); rr = rr.parentElement) Kr.push(rr);
            for (const rr of Kr.reverse()) Nr(rr, new PointerEvent("pointerenter", {
              ...pr,
              bubbles: !1
            })), Nr(rr, new MouseEvent("mouseenter", {
              ...pr,
              bubbles: !1
            }));
            Nr(Lr, new PointerEvent("pointermove", Rr(tr, 0, 0))), Nr(Lr, new MouseEvent("mousemove", Rr(tr, 0, 0)))
          }
        } else Lr && (Nr(Lr, new PointerEvent("pointermove", Rr(tr, 0, 0))), Nr(Lr, new MouseEvent("mousemove", Rr(tr, 0, 0))))
      },
      er = rr => {
        pr.l.qN(Kr.e, rr)
      },
      Zr = rr => {
        if (kr(rr)) return void er(rr);
        const Lr = rr.hasAttribute("data-pad-focusable") ? rr.querySelector("a[href]") : null,
          tr = null !== Lr && void 0 !== Lr ? Lr : rr;
        Br(tr, Sr(tr))
      },
      vr = ".Dropdown-root.is-open",
      wr = rr => {
        const Lr = rr.querySelector(".Dropdown-control");
        return Zr(Lr), Lr
      },
      xr = rr => {
        var Lr;
        const tr = null !== (Lr = rr.closest(vr)) && void 0 !== Lr ? Lr : rr.querySelector(vr);
        return tr ? wr(tr) : null
      },
      jr = rr => {
        for (const Lr of document.querySelectorAll(vr)) Lr.contains(rr) || wr(Lr)
      },
      gr = rr => null !== rr.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
      cr = rr => {
        const Lr = rr ? document.elementFromPoint(rr.x, rr.y) : null;
        return !(null === Lr || void 0 === Lr || !Lr.closest("[data-pad-repeat]"))
      },
      lr = rr => {
        var Lr;
        return null !== (Lr = [...rr.querySelectorAll("[data-pad-back]")].find(br.p)) && void 0 !== Lr ? Lr : null
      },
      fr = rr => {
        const Lr = lr(rr);
        return !!Lr && (Zr(Lr), !0)
      },
      ur = rr => {
        var Lr, tr, pr, sr;
        return null !== (Lr = null !== (tr = null !== (pr = rr.getAttribute("data-pad-key")) && void 0 !== pr ? pr : rr.getAttribute("href")) && void 0 !== tr ? tr : null === (sr = rr.querySelector("a[href]")) || void 0 === sr ? void 0 : sr.getAttribute("href")) && void 0 !== Lr ? Lr : null
      }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);