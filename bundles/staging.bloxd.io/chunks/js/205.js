export const id = 205;
export const ids = [205];
export const modules = {
  12554: (kk, Rk, jk) => {
    function rk(kk) {
      return !(!kk.lobbyLeaderboardInfo && !kk.lobbyManage)
    }

    function Yk(kk, Rk) {
      return "inGame" === kk && rk(Rk)
    }
    jk.d(Rk, {
      b: () => rk,
      f: () => Yk
    })
  },
  12781: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Tk
    });
    var rk = jk(21),
      Yk = jk(1528),
      Qk = jk(10170),
      wk = jk(1413);

    function Tk(kk) {
      let {
        note: Rk
      } = kk;
      const {
        t: jk
      } = (0, Yk.D)(), {
        clientEscMenuOptions: Tk
      } = (0, rk.p)(["clientEscMenuOptions"]);
      return (0, wk.jsx)(Qk.d, {
        label: jk("touchSettings:actionButtons"),
        checked: Tk.touchActionButtons,
        onClick: kk => {
          rk.c.setClientEscMenuOptions({
            touchActionButtons: kk
          })
        },
        circleInfoText: jk("touchSettings:actionButtonsInfo"),
        note: Rk
      })
    }
  },
  12772: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Yr,
      d: () => rr
    });
    var rk = jk(1528),
      Yk = jk(76),
      Qk = jk(2584),
      wk = jk(2588),
      Tk = jk(1383),
      ck = jk.n(Tk),
      yk = jk(1606),
      Uk = jk(1970),
      Ak = jk(21),
      Ck = jk(117),
      Ek = jk(796),
      Gk = jk(10170),
      Lk = jk(4311),
      Dk = jk(2590),
      bk = jk(2596),
      Bk = jk(12776),
      Ik = jk(12781),
      dk = jk(460),
      lk = jk(1413);
    const Sk = {
      floating: "settingsMenu:joystickFloating",
      fixed_shown: "settingsMenu:joystickFixed",
      fixed_hidden: "settingsMenu:joystickHidden"
    };

    function qk() {
      const {
        t: kk
      } = (0, rk.D)(), {
        joystickMode: Rk,
        touchSpeedCurve: jk,
        autorun: Yk,
        jumpLock: Qk,
        touchEdgeGuard: wk
      } = (0, Ak.p)(["clientEscMenuOptions"]).clientEscMenuOptions;
      return (0, lk.jsxs)(lk.Fragment, {
        children: [(0, lk.jsx)(Gk.f, {
          label: kk("settingsMenu:joystick"),
          options: dk.Jb.map((Rk => ({
            value: Rk,
            label: kk(Sk[Rk])
          }))),
          value: Rk,
          onChange: kk => {
            Ak.c.setClientEscMenuOptions({
              joystickMode: kk
            })
          },
          circleInfoText: kk("settingsMenu:joystickInfo")
        }), (0, lk.jsx)(Gk.d, {
          label: kk("settingsMenu:preciseWalking"),
          checked: jk,
          onClick: kk => {
            Ak.c.setClientEscMenuOptions({
              touchSpeedCurve: kk
            })
          },
          circleInfoText: kk("settingsMenu:preciseWalkingInfo")
        }), (0, lk.jsx)(Gk.d, {
          label: kk("settingsMenu:autoRun"),
          checked: Yk,
          onClick: kk => {
            Ak.c.setClientEscMenuOptions({
              autorun: kk
            })
          },
          circleInfoText: kk("settingsMenu:autoRunInfo")
        }), (0, lk.jsx)(Gk.d, {
          label: kk("settingsMenu:jumpLock"),
          checked: Qk,
          onClick: kk => {
            Ak.c.setClientEscMenuOptions({
              jumpLock: kk
            })
          },
          circleInfoText: kk("settingsMenu:jumpLockInfo")
        }), (0, lk.jsx)(Gk.d, {
          label: kk("touchSettings:stopAtEdges"),
          checked: wk,
          onClick: kk => {
            Ak.c.setClientEscMenuOptions({
              touchEdgeGuard: kk
            })
          },
          circleInfoText: kk("touchSettings:stopAtEdgesInfo")
        })]
      })
    }
    var nk = jk(1995),
      Kk = jk(12784),
      ak = jk(4362),
      pk = jk(4431);

    function zk() {
      const {
        t: kk
      } = (0, rk.D)(), {
        gameState: Rk
      } = (0, Ak.p)(["gameState"]), jk = (0, Kk.h)((0, Lk.i)("runningSpeed"), (0, Lk.i)("walkingSpeed")), Yk = !(0, ak.v)((0, pk.c)().hudElements, "sprint");
      return "inGame" !== Rk || jk ? (0, lk.jsx)(Gk.d, {
        label: kk("touchSettings:sprintKey"),
        checked: Yk,
        onClick: kk => {
          (0, ak.V)("sprint", !kk), (0, nk.reportAnalyticsClick)({
            id: "touch_settings.sprint_key",
            value: kk ? "show" : "hide"
          })
        },
        circleInfoText: kk("touchSettings:sprintKeyInfo")
      }) : null
    }
    var Fk = jk(12790);

    function Hk() {
      const {
        t: kk
      } = (0, rk.D)(), {
        clientEscMenuOptions: Rk
      } = (0, Ak.p)(["clientEscMenuOptions"]);
      return (0, Fk.c)() ? (0, lk.jsx)(Gk.d, {
        label: kk("settingsMenu:vibration"),
        checked: Rk.vibration,
        onClick: kk => {
          Ak.c.setClientEscMenuOptions({
            vibration: kk
          })
        },
        circleInfoText: kk("settingsMenu:vibrationInfo")
      }) : null
    }
    var Zk = jk(94),
      tk = jk(12798),
      Xk = jk(1867),
      xk = jk(1833),
      Jk = jk(1907),
      Nk = jk(12806);

    function vk(kk) {
      let {
        className: Rk,
        keepPlace: jk
      } = kk;
      return jk ? (0, lk.jsx)("div", {
        className: ck()(Rk, "Placeholder")
      }) : null
    }

    function fk(kk) {
      let {
        id: Rk,
        elements: jk,
        actionButtons: Yk,
        keyNames: Qk,
        className: wk,
        keepPlace: Tk,
        onHidden: ck
      } = kk;
      const {
        t: yk
      } = (0, rk.D)();
      if (!Nk.g[Rk].hide) return (0, lk.jsx)(vk, {
        className: wk,
        keepPlace: Tk
      });
      const Ak = (0, ak.v)(jk, Rk);
      return (0, lk.jsx)(Uk._, {
        className: wk,
        ariaLabel: yk(Ak ? "hudLayout:showElement" : "hudLayout:hideElement", {
          name: (0, Nk.q)(Rk, Yk, yk, Qk)
        }),
        pressed: !Ak,
        onClick: () => {
          ck(Rk, !Ak)
        },
        children: (0, lk.jsx)(Xk.e, {
          name: Ak ? "eye-slash" : "eye"
        })
      })
    }

    function ik(kk) {
      let {
        id: Rk,
        elements: jk,
        actionButtons: Yk,
        keyNames: Qk,
        className: wk,
        keepPlace: Tk,
        onlyWhenMoved: ck,
        locked: yk,
        onReset: Ak
      } = kk;
      const {
        t: Ck
      } = (0, rk.D)(), Ek = (0, ak.K)(jk[Rk]);
      return ck && Ek ? (0, lk.jsx)(vk, {
        className: wk,
        keepPlace: Tk
      }) : (0, lk.jsx)(Uk._, {
        className: wk,
        disabled: Ek || yk,
        ariaLabel: Ck("hudLayout:resetElement", {
          name: (0, Nk.q)(Rk, Yk, Ck, Qk)
        }),
        analyticsClick: {
          id: "hud_layout.reset_element",
          value: Rk
        },
        onClick: kk => {
          ck && uk(kk.currentTarget), Ak(Rk)
        },
        children: (0, lk.jsx)(Xk.e, {
          name: "rotate-left"
        })
      })
    }

    function Vk(kk) {
      let {
        id: Rk,
        actionButtons: jk,
        keyNames: Yk,
        className: Qk,
        keepPlace: wk,
        locked: Tk,
        lockable: ck,
        onLocked: yk
      } = kk;
      const {
        t: Ak
      } = (0, rk.D)();
      return ck || Tk ? (0, lk.jsx)(Uk._, {
        className: Qk,
        ariaLabel: Ak(Tk ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
          name: (0, Nk.q)(Rk, jk, Ak, Yk)
        }),
        pressed: Tk,
        active: Tk,
        analyticsClick: {
          id: "hud_layout.edit",
          value: `${Tk?"unlock":"lock"}:${Rk}`
        },
        onClick: () => {
          yk(Rk, !Tk)
        },
        children: (0, lk.jsx)(Xk.e, {
          name: Tk ? "lock" : "lock-open"
        })
      }) : (0, lk.jsx)(vk, {
        className: Qk,
        keepPlace: wk
      })
    }

    function sk(kk) {
      let {
        className: Rk,
        open: jk,
        name: Yk,
        onToggle: Qk
      } = kk;
      const {
        t: wk
      } = (0, rk.D)();
      return (0, lk.jsx)(Uk._, {
        className: Rk,
        ariaLabel: wk(jk ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
          name: Yk
        }),
        pressed: jk,
        analyticsClick: {
          id: "hud_layout.children",
          value: jk ? "close" : "open"
        },
        onClick: () => {
          Qk(!jk)
        },
        children: (0, lk.jsx)(Xk.e, {
          name: jk ? "angle-up" : "angle-down"
        })
      })
    }

    function uk(kk) {
      const Rk = kk.closest("[data-hud-row]"),
        jk = null === Rk || void 0 === Rk ? void 0 : Rk.querySelector(".HudElementRowName");
      Rk && jk && function(kk, Rk) {
        var jk;
        kk.contains(document.activeElement) && Rk.focus({
          preventScroll: !0
        }), null === (jk = (0, Jk.c)()) || void 0 === jk || jk.handOverPadFocus(kk, Rk)
      }(Rk, jk)
    }

    function Pk() {
      const {
        t: kk
      } = (0, rk.D)();
      return (0, lk.jsx)(Uk._, {
        className: "HudFixJoystickButton",
        analyticsClick: {
          id: "hud_layout.fix_joystick"
        },
        onClick: kk => {
          uk(kk.currentTarget), Ak.c.setClientEscMenuOptions({
            joystickMode: "fixed_shown"
          })
        },
        children: kk("hudLayout:fixJoystick")
      })
    }
    var mk = jk(1618),
      hk = jk(5015),
      gk = jk(5675),
      ek = jk(12815),
      Wk = jk(12824);
    const Ok = 1.65,
      Mk = .68,
      kR = 1,
      RR = 14,
      jR = /[\u2e80-\ua4cf\uac00-\ud7af\uf900-\ufaff\uff00-\uffef\u{20000}-\u{3fffd}\p{Extended_Pictographic}]/u,
      rR = 5,
      YR = ["Above", "Below", "Left", "Right"],
      QR = (kk, Rk) => kk.left <= Rk.left && kk.top <= Rk.top && kk.right >= Rk.right && kk.bottom >= Rk.bottom;
    var wR = jk(4428),
      TR = jk(4435),
      cR = jk(6164),
      yR = jk(472),
      UR = jk(12828);
    const AR = kk => ({
      [Nk.d]: kk
    });

    function CR(kk) {
      let {
        id: Rk,
        slot: jk,
        icon: rk,
        label: Qk,
        hidden: wk,
        className: Tk,
        face: yk
      } = kk;
      const Uk = (0, Yk.useRef)(null);
      return (0, Yk.useLayoutEffect)((() => {
        yk && Uk.current && (0, UR.k)(Uk.current, yk)
      }), [yk]), (0, lk.jsxs)("div", {
        className: ck()("TouchKeyHit", `TouchSlot${jk}`, Tk, {
          HudPreviewGhost: wk.has(Rk)
        }),
        ...AR(Rk),
        children: [yk && (0, lk.jsx)("div", {
          ref: Uk,
          className: ck()("TouchKey", {
            Labelled: yk.classList.contains("Labelled")
          })
        }), !yk && (0, lk.jsxs)("div", {
          className: ck()("TouchKey", {
            Labelled: void 0 !== Qk
          }),
          children: [rk && (0, lk.jsx)(Xk.e, {
            name: rk
          }), void 0 !== Qk && (0, lk.jsx)("span", {
            className: "TouchKeyLabel",
            children: Qk
          })]
        })]
      })
    }

    function ER(kk) {
      let {
        item: Rk,
        selected: jk
      } = kk;
      const rk = (0, Yk.useRef)(null);
      return (0, Yk.useLayoutEffect)((() => {
        rk.current && (0, UR.k)(rk.current, Rk)
      }), [Rk]), (0, lk.jsx)("div", {
        ref: rk,
        className: ck()("InvenItem", {
          Selected: jk
        })
      })
    }
    const GR = {
      emotes: "face-smile",
      perspective: "video",
      settings: "gear"
    };

    function LR(kk) {
      let {
        id: Rk,
        hidden: jk,
        parked: rk,
        unslotted: Yk
      } = kk;
      return (0, lk.jsx)("div", {
        className: ck()("TopRightIcon", TR.s[Rk], {
          HudPreviewGhost: jk.has(Rk),
          [wR.d]: void 0 !== rk,
          [wR.f]: Yk
        }),
        style: void 0 === rk ? void 0 : {
          "--parked": rk
        },
        children: (0, lk.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          ...AR(Rk),
          children: (0, lk.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, lk.jsx)(Xk.e, {
              name: GR[Rk]
            })
          })
        })
      })
    }

    function DR(kk) {
      let {
        portraitPhone: Rk,
        hidden: jk,
        moved: rk
      } = kk;
      const Yk = [...ak.F].reverse(),
        Qk = Yk.filter((kk => jk.has(kk) && !rk.has(kk)));
      return (0, lk.jsx)("div", {
        className: ck()("TopRightIcons TouchInGame", {
          Column: Rk
        }),
        children: Yk.map((kk => {
          const Rk = Qk.indexOf(kk);
          return (0, lk.jsx)(LR, {
            id: kk,
            hidden: jk,
            parked: Rk < 0 ? void 0 : Rk,
            unslotted: jk.has(kk) && rk.has(kk)
          }, kk)
        }))
      })
    }

    function bR() {
      return (0, lk.jsx)("div", {
        className: "SocialBarContainer",
        children: (0, lk.jsx)("div", {
          className: "SocialBarOuter",
          children: (0, lk.jsx)("div", {
            className: "SocialBar",
            children: (0, lk.jsx)("div", {
              className: "CondensedSocialBarInner",
              children: (0, lk.jsx)("div", {
                className: "CondensedSectionsContainer",
                children: (0, lk.jsxs)("div", {
                  className: "CondensedSections",
                  children: [(0, lk.jsxs)("div", {
                    className: "CondensedSection CondensedSectionFriendRequests",
                    children: [(0, lk.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, lk.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, lk.jsx)(Xk.e, {
                        name: "user-clock"
                      })
                    })]
                  }), (0, lk.jsx)("div", {
                    className: "SocialBarDividerContainer",
                    children: (0, lk.jsx)("div", {
                      className: "SocialBarDivider"
                    })
                  }), (0, lk.jsxs)("div", {
                    className: "CondensedSection CondensedSectionOnlineFriends",
                    children: [(0, lk.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, lk.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, lk.jsx)(Xk.e, {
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
    const BR = [{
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

    function IR(kk) {
      let {
        ghost: Rk
      } = kk;
      const {
        t: jk
      } = (0, rk.D)();
      return (0, lk.jsx)("div", {
        className: ck()("EffectInfosWrapper", {
          HudPreviewGhost: Rk
        }),
        ...AR("effects"),
        children: BR.map((kk => {
          let {
            icon: Rk,
            labelKey: rk,
            level: Yk,
            leftMs: Qk
          } = kk;
          return (0, lk.jsxs)("div", {
            className: "EffectInfo",
            children: [(0, lk.jsx)("span", {
              className: "EffectInfoIcon HudPreviewEffectIcon",
              children: (0, lk.jsx)(Xk.e, {
                name: Rk
              })
            }), (0, lk.jsxs)("div", {
              className: ck()("EffectInfoRightSide", {
                Untimed: null === Qk
              }),
              children: [(0, lk.jsxs)("div", {
                className: "EffectInfoNameWrapper",
                children: [(0, lk.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: jk(rk)
                }), Yk > 1 && (0, lk.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: (0, yR.K)(Yk)
                })]
              }), null !== Qk && (0, lk.jsx)("div", {
                className: "EffectInfoDuration SmallTextLight",
                children: (0, yR.db)(Qk)
              })]
            })]
          }, rk)
        }))
      })
    }
    const dR = {
        J: "JumpKey",
        C: "CrouchKey"
      },
      lR = {
        P: {
          icon: "crosshairs",
          labelKey: "touchKeys:scope"
        },
        X: {
          icon: "feather-pointed",
          labelKey: "touchKeys:fly"
        }
      },
      SR = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      qR = {
        0: "swords",
        1: "hammer",
        2: "cube",
        3: "cubes",
        5: "cookie"
      };

    function nR(kk) {
      let {
        presence: Rk,
        portraitPhone: jk,
        hidden: Yk,
        actionButtons: Qk,
        joystickFixed: wk,
        keysAbove: Tk,
        auraBar: Uk,
        moved: Ak
      } = kk;
      const {
        t: Ek
      } = (0, rk.D)(), {
        faces: Gk,
        items: Lk
      } = Rk, Dk = kk => ({
        HudPreviewGhost: (0, Nk.z)(kk).some((kk => Yk.has(kk)))
      });
      return (0, lk.jsxs)("div", {
        className: "InGameUi HudPreviewInGameUi",
        children: [(0, lk.jsx)("div", {
          className: "InGameHeaderContainer Touchscreen",
          children: (0, lk.jsxs)("div", {
            className: "InGameHeader",
            children: [(0, lk.jsx)("div", {
              className: "InGameHeaderLogo",
              children: "bloxd.io"
            }), (0, lk.jsx)("div", {
              className: "InGameHeaderSpacer"
            }), (0, lk.jsx)("div", {
              className: "InGameHeaderGameName",
              children: Ek("hudLayout:previewGameName")
            })]
          })
        }), (0, lk.jsx)("div", {
          className: "TopLeftElements",
          children: (0, lk.jsx)("div", {
            className: "InGameHeaderAndChat",
            children: (0, lk.jsxs)("div", {
              className: "Chat",
              children: [(0, lk.jsx)("div", {
                className: "ChatMessages HideScrollbar",
                children: [Ek("hudLayout:previewChatLine"), Ek("hudLayout:previewChatJoined", {
                  name: "Arthur"
                }), Ek("hudLayout:previewChatJoined", {
                  name: "Alex"
                })].map((kk => (0, lk.jsx)("div", {
                  className: "MessageWrapper",
                  children: (0, lk.jsx)("div", {
                    className: "TextFromServer",
                    children: (0, lk.jsx)("div", {
                      className: "IndividualText",
                      children: kk
                    })
                  })
                }, kk)))
              }), (0, lk.jsxs)("div", {
                className: "ChatIcons",
                children: [(0, lk.jsx)("button", {
                  type: "button",
                  tabIndex: -1,
                  className: ck()("ChatIconWrapper SmallTextLight", Dk("chat")),
                  ...AR("chat"),
                  children: (0, lk.jsx)(Xk.e, {
                    name: "comment-dots",
                    className: "ChatIcon"
                  })
                }), (0, lk.jsx)("div", {
                  className: "QuickChat",
                  children: (0, lk.jsx)("button", {
                    type: "button",
                    tabIndex: -1,
                    className: ck()("QuickChatIconWrapper SmallTextLight", Dk("quickChat")),
                    ...AR("quickChat"),
                    children: (0, lk.jsx)(Xk.e, {
                      name: "comment-smile",
                      className: "QuickChatIcon"
                    })
                  })
                })]
              })]
            })
          })
        }), (0, lk.jsx)("div", {
          className: "RightElements RightElementsTouchscreen",
          children: (0, lk.jsxs)("div", {
            className: "TopRightElements",
            children: [(0, lk.jsx)("div", {
              className: "TopRightElementsLeft",
              children: (0, lk.jsx)("div", {
                className: "TopRightIconsContainer",
                ...AR("menu"),
                children: (0, lk.jsx)(DR, {
                  portraitPhone: jk,
                  hidden: Yk,
                  moved: Ak
                })
              })
            }), Ck.featureFlags.useSocialFeatures && (0, lk.jsx)("div", {
              className: "TopRightElementsRight",
              children: (0, lk.jsx)(bR, {})
            })]
          })
        }), (0, lk.jsx)("div", {
          className: "HudPreviewCrosshair"
        }), (0, lk.jsx)("div", {
          className: "TouchInteractHit HudPreviewInteract",
          children: (0, lk.jsxs)("div", {
            className: "TouchInteractKey",
            ...AR("interact"),
            children: [(0, lk.jsx)("div", {
              className: "TouchInteractIcon",
              children: (0, lk.jsx)(Xk.e, {
                name: "hand-back-point-up"
              })
            }), (0, lk.jsx)("div", {
              children: Ek("hudLayout:previewInteract")
            })]
          })
        }), (0, lk.jsx)("div", {
          className: "BottomCentre",
          children: (0, lk.jsxs)("div", {
            className: "BottomElements",
            children: [(0, lk.jsx)("div", {
              className: "BottomLeftElements Touch",
              children: (0, lk.jsx)(IR, {
                ghost: Yk.has("effects")
              })
            }), (0, lk.jsxs)("div", {
              className: "BottomMiddleElements",
              children: [(0, lk.jsx)("div", {
                className: "BottomScreenStatBarList",
                ...AR("hotbar"),
                children: (0, lk.jsx)("div", {
                  className: "BottomScreenStatBarWrapper",
                  children: (0, lk.jsxs)("div", {
                    className: "BottomScreenStatBarBackground",
                    children: [(0, lk.jsx)("div", {
                      className: "BottomScreenStatBar HealthBar",
                      style: {
                        transform: "scaleX(0.8)",
                        transformOrigin: "left center"
                      }
                    }), (0, lk.jsxs)("div", {
                      className: "BottomScreenStatBarText SmallTextBold",
                      children: [(0, lk.jsx)(Xk.e, {
                        name: "heart"
                      }), " 80/100"]
                    })]
                  })
                })
              }), Uk && (0, lk.jsxs)("div", {
                className: "AuraBarWrapper",
                children: [(0, lk.jsxs)("div", {
                  className: "AuraBarLabel SmallTextBold",
                  children: [(0, lk.jsx)("img", {
                    className: "AuraBarLabelImage",
                    src: (0, cR.g)("glint"),
                    alt: ""
                  }), (0, lk.jsx)("div", {
                    className: "AuraBarLabelText",
                    children: "0"
                  })]
                }), (0, lk.jsx)(yk.b, {
                  level: 2,
                  surface: "page",
                  className: "AuraBar",
                  children: (0, lk.jsx)("div", {
                    className: "AuraBarBackground",
                    style: {
                      width: "40%"
                    }
                  })
                })]
              }), (0, lk.jsx)("div", {
                className: "HotBarRow",
                children: (0, lk.jsx)("div", {
                  className: ck()("HotBarContainer Touch", {
                    KeysAbove: Tk
                  }),
                  children: (0, lk.jsxs)("div", {
                    className: "HotBar",
                    ...AR("hotbar"),
                    children: [(0, lk.jsxs)("div", {
                      className: ck()("TouchInventoryKeys", {
                        NoAuraBar: !Uk
                      }),
                      children: [(0, lk.jsx)("div", {
                        className: ck()("TouchInventoryKey ShopKey", Dk("shop"), {
                          Hidden: !Rk.shop
                        }),
                        ...AR("shop"),
                        children: (0, lk.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, lk.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, lk.jsx)(Xk.e, {
                              name: "cart-shopping"
                            })
                          })
                        })
                      }), (0, lk.jsx)("div", {
                        className: ck()("TouchInventoryKey BagKey", Dk("bag"), {
                          Hidden: !Rk.bag
                        }),
                        ...AR("bag"),
                        children: (0, lk.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, lk.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, lk.jsx)(Xk.e, {
                              name: "backpack"
                            })
                          })
                        })
                      })]
                    }), (0, lk.jsxs)("div", {
                      className: "HotBarGameItemsContainer",
                      children: [null !== Lk && Lk.map(((kk, Rk) => (0, lk.jsx)(ER, {
                        item: kk,
                        selected: kk.classList.contains("Selected")
                      }, Rk))), null === Lk && SR.map((kk => {
                        const Rk = qR[kk];
                        return (0, lk.jsx)("div", {
                          className: ck()("InvenItem", {
                            Selected: 0 === kk
                          }),
                          children: Rk && (0, lk.jsx)("div", {
                            className: "HudPreviewItem",
                            children: (0, lk.jsx)(Xk.e, {
                              name: Rk
                            })
                          })
                        }, kk)
                      }))]
                    })]
                  })
                })
              })]
            }), (0, lk.jsx)("div", {
              className: "BottomRightElements",
              children: (0, lk.jsxs)("div", {
                className: "TouchComponentsButtons",
                children: [null !== Gk && UR.g.map((kk => {
                  const Rk = Gk[kk];
                  return !Rk && "U" === kk && Qk && Gk.A ? (0, lk.jsx)(CR, {
                    id: "use",
                    slot: kk,
                    icon: "hand-back-point-up",
                    className: "HudPreviewContextSlot",
                    hidden: Yk
                  }, kk) : Rk && (0, lk.jsx)(CR, {
                    id: UR.d[kk],
                    slot: kk,
                    face: Rk,
                    className: dR[kk],
                    hidden: Yk
                  }, kk)
                })), (0, UR.q)(Rk, Qk).map((kk => (0, lk.jsx)(CR, {
                  id: UR.d[kk],
                  slot: kk,
                  icon: lR[kk].icon,
                  label: Ek(lR[kk].labelKey),
                  className: "HudPreviewContextSlot",
                  hidden: Yk
                }, kk))), null === Gk && (0, lk.jsxs)(lk.Fragment, {
                  children: [(0, lk.jsx)(CR, {
                    id: "jump",
                    slot: "J",
                    icon: "arrow-up-from-line",
                    className: "JumpKey",
                    hidden: Yk
                  }), (0, lk.jsx)(CR, {
                    id: "crouch",
                    slot: "C",
                    icon: "arrow-down-to-line",
                    className: "CrouchKey",
                    hidden: Yk
                  }), Qk && (0, lk.jsxs)(lk.Fragment, {
                    children: [(0, lk.jsx)(CR, {
                      id: "attack",
                      slot: "A",
                      icon: "swords",
                      hidden: Yk
                    }), (0, lk.jsx)(CR, {
                      id: "use",
                      slot: "U",
                      icon: "hand-back-point-up",
                      hidden: Yk
                    })]
                  }), (0, UR.i)(Qk).map((kk => (0, lk.jsx)(CR, {
                    id: UR.d[kk],
                    slot: kk,
                    icon: lR[kk].icon,
                    label: Ek(lR[kk].labelKey),
                    hidden: Yk
                  }, kk))), (0, lk.jsx)(CR, {
                    id: "game",
                    slot: "G",
                    icon: "bolt",
                    hidden: Yk
                  }), (0, lk.jsx)(CR, {
                    id: "zoom",
                    slot: "Z",
                    icon: "magnifying-glass-plus",
                    hidden: Yk
                  }), (0, lk.jsx)(CR, {
                    id: "drop",
                    slot: "D",
                    icon: "hand-holding-box",
                    hidden: Yk
                  })]
                })]
              })
            })]
          })
        }), (0, lk.jsxs)("div", {
          className: "TouchMovementWrapper",
          children: [(0, lk.jsx)("div", {
            className: "JoystickZone HudPreviewJoystickZone",
            children: (0, lk.jsxs)("div", {
              className: ck()("Joystick Resting HudPreviewJoystick", {
                Floating: !wk
              }),
              ...AR("joystick"),
              children: [(0, lk.jsx)("div", {
                className: "JoystickBase"
              }), (0, lk.jsx)("div", {
                className: "JoystickKnob"
              })]
            })
          }), Rk.sprint && (0, lk.jsx)("div", {
            className: ck()("TouchSprintHit", Dk("sprint"), {
              AtHome: !wk
            }),
            ...AR("sprint"),
            children: (0, lk.jsx)("div", {
              className: "TouchKey TouchSprintKey Lit",
              children: (0, lk.jsx)(Xk.e, {
                name: "person-running"
              })
            })
          })]
        })]
      })
    }
    var KR = jk(1445),
      aR = jk(6908),
      pR = jk(6910);
    const zR = "HudPreviewDoc",
      FR = {
        hotbar: "TouchHotbar",
        keysAbove: "TouchHotbarKeysAbove",
        bagOnly: "TouchHotbarBagOnly",
        hasShop: "TouchHotbarHasShop",
        hasBag: "TouchHotbarHasBag"
      },
      HR = new Set([zR, ...Object.values(FR), ...Object.values(pR.b)]),
      ZR = new Set(ak.A.map(TR.G)),
      oR = new Set(TR.m),
      tR = 'style, link[rel="stylesheet"]';

    function XR(kk, Rk, jk, rk) {
      const Yk = new Map,
        Qk = new Set,
        wk = new URL(kk.baseURI).origin,
        Tk = Rk => {
          var jk;
          if ("LINK" !== Rk.nodeName) return !0;
          const rk = null === (jk = Rk.getAttribute("href")) || void 0 === jk ? void 0 : jk.trim();
          if (!rk) return !1;
          try {
            return new URL(rk, kk.baseURI).origin === wk
          } catch {
            return !1
          }
        };
      let ck = null;
      const yk = () => {
          ck !== (0 === Qk.size) && (ck = 0 === Qk.size, null === rk || void 0 === rk || rk(ck))
        },
        Uk = kk => {
          const Rk = kk.cloneNode(!0);
          if ("LINK" === Rk.tagName) {
            Qk.add(Rk);
            const kk = () => {
              Qk.delete(Rk), yk()
            };
            Rk.addEventListener("load", kk), Rk.addEventListener("error", kk), jk && Rk.addEventListener("load", jk)
          }
          return Rk
        },
        Ak = () => {
          const rk = function(kk) {
              const Rk = [...kk.body.children].filter((kk => kk.matches(tR)));
              return [...kk.head.querySelectorAll(tR), ...Rk]
            }(kk).filter(Tk),
            wk = new Set(rk);
          for (const [kk, Rk] of Yk) wk.has(kk) || (Rk.remove(), Yk.delete(kk), Qk.delete(Rk));
          let ck = null;
          for (let kk = rk.length - 1; kk >= 0; kk--) {
            const Qk = rk[kk];
            let wk = Yk.get(Qk);
            wk ? "STYLE" === Qk.tagName && wk.textContent !== Qk.textContent && (wk.textContent = Qk.textContent, null === jk || void 0 === jk || jk()) : (wk = Uk(Qk), Yk.set(Qk, wk), Rk.head.insertBefore(wk, ck)), ck = wk
          }
          yk()
        };
      Ak();
      const Ck = new MutationObserver(Ak);
      return Ck.observe(kk.head, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), Ck.observe(kk.body, {
        childList: !0
      }), () => {
        Ck.disconnect()
      }
    }

    function xR(kk, Rk, jk) {
      const rk = [...kk.documentElement.classList].filter((kk => !HR.has(kk) && !oR.has(kk))),
        Yk = [...Rk.documentElement.classList].filter((kk => oR.has(kk))),
        Qk = [zR, FR.hotbar, FR.hasShop, FR.hasBag, ...Object.values(pR.b)];
      "above" === jk ? Qk.push(FR.keysAbove) : "bagOnly" === jk && Qk.push(FR.bagOnly), Rk.documentElement.className = [...rk, ...Qk, ...Yk].join(" ")
    }
    const JR = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"],
      NR = ["--in-game-zoom", "--ui-size"];

    function vR(kk, Rk, jk, rk, Yk) {
      const Qk = (0, ak.D)(jk, rk, "joystick"),
        wk = (0, TR.H)((0, TR.U)(jk, rk, Yk), rk),
        Tk = wk.classes.filter((kk => !ZR.has(kk))),
        ck = Rk.documentElement,
        yk = jk.hudLayouts[rk].hudSafe,
        Uk = (0, TR.N)(yk, window.innerWidth, window.innerHeight, fR(), yk ? (0, TR.V)(Rk) : 0);
      (0, TR.Y)({
        ...wk,
        classes: Tk
      }, {
        vars: ck,
        safe: ck,
        classes: ck
      }), ck.style.setProperty("--preview-joystick-shift-left", `${Uk[3]}px`), ck.style.setProperty("--preview-joystick-shift-bottom", `${Uk[2]}px`), ck.style.setProperty("--preview-joystick-scale", String(Qk[2])), (0, aR.i)(ck, Rk, jk, rk);
      for (const Ak of JR) ck.style.setProperty(Ak, kk.documentElement.style.getPropertyValue(Ak) || "0px");
      for (const Ak of NR) ck.style.setProperty(Ak, kk.documentElement.style.getPropertyValue(Ak))
    }

    function fR() {
      return (0, TR.T)(Ak.c.get("notchSize"), window.innerWidth, window.innerHeight)
    }

    function iR(kk) {
      return (0, TR.C)(fR(), (0, TR.V)(kk))
    }

    function VR(kk, Rk, jk) {
      const rk = kk.documentElement.style,
        Yk = (0, TR.Q)(Rk),
        Qk = rk.getPropertyValue(Yk);
      try {
        return jk((kk => {
          rk.setProperty(Yk, String(kk))
        }))
      } finally {
        "" === Qk ? rk.removeProperty(Yk) : rk.setProperty(Yk, Qk)
      }
    }

    function sR(kk, Rk) {
      const [jk, rk] = VR(kk, "hotbar", (Rk => {
        const jk = jk => {
          var rk, Yk;
          return Rk(jk), null !== (rk = null === (Yk = kk.querySelector(".HotBarGameItemsContainer")) || void 0 === Yk ? void 0 : Yk.getBoundingClientRect().width) && void 0 !== rk ? rk : 0
        };
        return [jk(1), jk(ak.h)]
      }));
      return jk <= 0 ? ak.h : Math.min(ak.h, Math.max(1, Math.floor(rk / jk / Rk + 1e-6) * Rk))
    }
    const uR = 3,
      PR = .5,
      mR = kk => kk.right - kk.left;
    const hR = (kk, Rk) => Math.abs((0, ek.e)(kk).x - (0, ek.e)(Rk).x) + Math.abs((0, ek.e)(kk).y - (0, ek.e)(Rk).y) + Math.abs(mR(kk) - mR(Rk));

    function gR(kk, Rk, jk, rk, Yk) {
      let {
        canKeep: Qk = () => !0,
        passes: wk = uR,
        before: Tk
      } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
      const ck = Rk.hudLayouts[jk].hudLocked.filter(Qk);
      if (0 === ck.length) return Rk;
      const yk = [...Nk.b].filter((rk => !ck.includes(rk) && (0, ak.D)(kk, jk, rk).join() === (0, ak.D)(Rk, jk, rk).join())),
        Uk = kk => {
          const Rk = (0, ek.J)(yk.flatMap((Rk => kk[Rk] ? [kk[Rk]] : [])));
          return {
            ...kk,
            cluster: null !== Rk && void 0 !== Rk ? Rk : void 0
          }
        };
      let Ak = null;
      const Ck = kk => {
          Ak = kk;
          const Rk = Yk(kk);
          return Rk && {
            ...Rk,
            boxes: Uk(Rk.boxes)
          }
        },
        Ek = Tk ? {
          ...Tk,
          boxes: Uk(Tk.boxes)
        } : Ck(kk),
        Gk = Ek && Ck(Rk);
      if (!Ek || !Gk) return Rk;
      const Lk = Ek.boxes;
      let Dk = Gk.boxes;
      const bk = Ek.keysAbove !== Gk.keysAbove,
        Bk = bk || Boolean(Ek.shopAlone) !== Boolean(Gk.shopAlone),
        Ik = new Set(ck.filter((kk => !(0, Nk.u)(kk) || !("bag" === kk ? bk : Bk))));
      let dk = Rk;
      for (let qk = 0; qk < wk && Ik.size > 0; qk++) {
        var lk, Sk;
        const kk = new Map;
        for (const Rk of Ik) {
          const Yk = Lk[Rk],
            Qk = Dk[Rk],
            wk = Yk && Qk ? eR((0, ak.D)(dk, jk, Rk), Yk, Qk, rk) : null;
          wk ? kk.set(Rk, wk) : Ik.delete(Rk)
        }
        if (0 === kk.size) break;
        let Yk = dk;
        for (const [Rk, rk] of kk) Yk = (0, ak.jb)(Yk, jk, Rk, rk);
        const Qk = null === (lk = Ck(Yk)) || void 0 === lk ? void 0 : lk.boxes;
        if (!Qk) return Rk;
        let wk = dk;
        for (const [Rk, rk] of kk) {
          const kk = Qk[Rk];
          kk && hR(Lk[Rk], kk) < hR(Lk[Rk], Dk[Rk]) - PR ? wk = (0, ak.jb)(wk, jk, Rk, rk) : Ik.delete(Rk)
        }
        if (wk === dk) break;
        const Tk = [...kk.keys()].every((kk => Ik.has(kk)));
        dk = Tk ? Yk : wk;
        const ck = Tk ? Qk : null === (Sk = Ck(dk)) || void 0 === Sk ? void 0 : Sk.boxes;
        if (!ck) return Rk;
        Dk = ck
      }
      return Ak !== dk && Yk(dk), dk
    }

    function eR(kk, Rk, jk, rk) {
      let [Yk, Qk, wk] = kk;
      const Tk = {};
      mR(jk) > 0 && Math.abs(mR(Rk) - mR(jk)) > PR && (Tk.scale = Math.max(ak.i, Math.min(ak.h, wk * mR(Rk) / mR(jk))));
      const ck = (0, ek.e)(Rk).x - (0, ek.e)(jk).x,
        yk = (0, ek.e)(Rk).y - (0, ek.e)(jk).y;
      return (Math.abs(ck) > PR || Math.abs(yk) > PR) && (Tk.dx = Yk + ck / rk.width, Tk.dy = Qk + yk / rk.height), void 0 === Tk.scale && void 0 === Tk.dx ? null : Tk
    }
    const WR = 40,
      OR = 5,
      MR = 6,
      kj = WR / 2,
      Rj = 8;
    let jj = 0;

    function rj() {
      return jj > 0
    }
    const Yj = kk => 0 === kk.dx && 0 === kk.dy,
      Qj = .001,
      wj = kk => Math.abs(kk.dx) >= 5e-4 || Math.abs(kk.dy) >= 5e-4 ? kk : {
        dx: kk.dx,
        dy: kk.dy < 0 ? -.001 : Qj
      };

    function Tj(kk) {
      let {
        preview: Rk,
        stageRef: jk,
        ringRef: rk,
        centreLineRef: Qk,
        snapCentre: wk,
        ready: Tk,
        measure: ck,
        k: yk,
        viewport: Uk,
        boxes: Ak,
        pieces: Ck,
        selected: Ek,
        insets: Gk,
        layout: Lk,
        canMove: Dk,
        onSelect: bk,
        onMove: Bk
      } = kk;
      const Ik = (0, Yk.useRef)(null),
        dk = (0, Yk.useCallback)((() => null !== Ik.current), []),
        lk = (kk, Rk) => {
          if (!Rk) return null;
          const jk = (0, ek.e)(kk.origin),
            rk = (0, ek.e)(Rk),
            Yk = (kk.to.dx - kk.from.dx) * Uk.width,
            Qk = (kk.to.dy - kk.from.dy) * Uk.height,
            wk = Rk.right - Rk.left,
            Tk = Rk.bottom - Rk.top;
          return {
            skew: {
              x: rk.x - jk.x - Yk,
              y: rk.y - jk.y - Qk
            },
            box: {
              left: jk.x - wk / 2,
              top: jk.y - Tk / 2,
              right: jk.x + wk / 2,
              bottom: jk.y + Tk / 2
            }
          }
        },
        Sk = (kk, jk) => {
          var Yk;
          const wk = Ik.current;
          if (!wk || wk.pointerId !== kk.pointerId) return;
          Ik.current = null, null === (Yk = Qk.current) || void 0 === Yk || Yk.classList.remove("Shown", "Snapped");
          const Tk = rk.current;
          if (Tk && null !== wk.ringStyle && Tk.setAttribute("style", wk.ringStyle), jk && wk.moved) {
            const kk = Yj(wk.to) ? null : ck(wk.id),
              Rk = kk ? (0, ek.H)(kk, (0, ek.F)(Uk.width, Uk.height, Gk)) : {
                x: 0,
                y: 0
              },
              jk = {
                dx: wk.to.dx + Rk.x / Uk.width,
                dy: wk.to.dy + Rk.y / Uk.height
              },
              rk = Yj(wk.to) ? jk : wj(jk);
            Bk(wk.id, rk.dx, rk.dy)
          } else Rk(wk.id, null), jk && wk.tapPick && bk(wk.tapPick)
        };
      return {
        busy: dk,
        handlers: {
          onPointerDown: kk => {
            var Rk;
            if (!Tk || Ik.current || !kk.target.closest(".HudPreviewHandle")) return;
            const rk = jk.current.getBoundingClientRect(),
              Yk = {
                x: (kk.clientX - rk.left) / yk,
                y: (kk.clientY - rk.top) / yk
              },
              Qk = (0, ek.D)(Yk, Ck, WR / yk),
              wk = null !== Ek ? Nk.l.get(Ek) : void 0,
              ck = void 0 !== wk && null !== (0, ek.D)(Yk, Ck.filter((kk => {
                let {
                  id: Rk
                } = kk;
                return wk.has(Rk)
              })), WR / yk),
              Uk = "menu" === Ek && void 0 !== Ak.menu && (0, ek.i)(Ak.menu, Yk) && ("menu" === Qk || null !== Qk && (0, wR.t)(Qk, Lk.hudElements[Qk])),
              Gk = ck ? Ek : Uk ? "menu" : null,
              Bk = null !== Gk,
              dk = null !== Gk && void 0 !== Gk ? Gk : Qk;
            if (!dk) return;
            if (function(kk) {
                jj++;
                const Rk = jk => {
                  jk.pointerId === kk && (jj = Math.max(0, jj - 1), window.removeEventListener("pointerup", Rk, !0), window.removeEventListener("pointercancel", Rk, !0))
                };
                window.addEventListener("pointerup", Rk, !0), window.addEventListener("pointercancel", Rk, !0)
              }(kk.pointerId), !Dk(dk)) return void bk(Bk && Qk ? Qk : dk);
            bk(dk);
            const [lk, Sk] = null !== (Rk = Lk.hudElements[dk]) && void 0 !== Rk ? Rk : [0, 0], qk = {
              dx: lk,
              dy: Sk
            }, nk = {
              skew: {
                x: 0,
                y: 0
              },
              box: Ak[dk]
            };
            Ik.current = {
              id: dk,
              pointerId: kk.pointerId,
              startX: kk.clientX,
              startY: kk.clientY,
              origin: Ak[dk],
              from: qk,
              to: qk,
              moved: !1,
              home: Yj(qk) ? {
                centre: (0, ek.e)(Ak[dk]),
                anchor: nk
              } : null,
              away: Yj(qk) ? null : nk,
              anchor: nk,
              ringStyle: null,
              tapPick: Bk ? Qk : null
            }, kk.currentTarget.setPointerCapture(kk.pointerId)
          },
          onPointerMove: kk => {
            const jk = Ik.current;
            if (!jk || jk.pointerId !== kk.pointerId) return;
            const Yk = kk.clientX - jk.startX,
              Tk = kk.clientY - jk.startY;
            if (!jk.moved && Math.hypot(Yk, Tk) < OR) return;
            const Ak = !jk.moved;
            var Ck, Ek;
            (jk.moved = !0, Ak) && (jk.ringStyle = null !== (Ck = null === (Ek = rk.current) || void 0 === Ek ? void 0 : Ek.getAttribute("style")) && void 0 !== Ck ? Ck : null);
            const Lk = (0, ek.F)(Uk.width, Uk.height, Gk);
            if (!jk.home) {
              var Dk;
              jk.to = {
                dx: 0,
                dy: 0
              }, Rk(jk.id, jk.to);
              const kk = ck(jk.id),
                rk = null !== (Dk = lk(jk, kk)) && void 0 !== Dk ? Dk : {
                  skew: {
                    x: 0,
                    y: 0
                  },
                  box: jk.origin
                },
                Yk = (0, ek.e)(jk.origin);
              jk.home = {
                centre: kk ? (0, ek.e)(kk) : {
                  x: Yk.x - jk.from.dx * Uk.width,
                  y: Yk.y - jk.from.dy * Uk.height
                },
                anchor: rk
              }
            }
            const bk = jk.home;
            let Bk = !1;
            const dk = kk => {
                Bk = !1;
                let rk = (0, ek.s)(kk.box, Yk / yk, Tk / yk, Lk);
                const Qk = Uk.width / 2;
                if (wk && Math.abs((0, ek.e)(jk.origin).x + rk.x - Qk) <= Rj / yk) {
                  const Rk = Qk - (0, ek.e)(jk.origin).x,
                    Yk = (0, ek.s)(kk.box, Rk, rk.y, Lk);
                  Bk = Math.abs(Yk.x - Rk) < .01, Bk && (rk = Yk)
                }
                const ck = (0, ek.y)(jk.from, rk.x - kk.skew.x, rk.y - kk.skew.y, Uk.width, Uk.height);
                jk.to = wj(ck), jk.anchor = kk, Rk(jk.id, jk.to)
              },
              Sk = (0, ek.s)(bk.anchor.box, Yk / yk, Tk / yk, Lk),
              qk = Qk.current,
              nk = (0, ek.e)(jk.origin),
              Kk = ((0, ak.P)(jk.id) ? kj : MR) / yk;
            if (Math.abs(nk.x + Sk.x - bk.centre.x) <= Kk && Math.abs(nk.y + Sk.y - bk.centre.y) <= Kk) jk.to = {
              dx: 0,
              dy: 0
            }, jk.anchor = bk.anchor, Bk = wk && Math.abs(bk.centre.x - Uk.width / 2) < 1, Rk(jk.id, jk.to);
            else if (jk.away) dk(jk.away);
            else {
              var pk;
              dk(bk.anchor), jk.away = null !== (pk = lk(jk, ck(jk.id))) && void 0 !== pk ? pk : bk.anchor, dk(jk.away)
            }
            null === qk || void 0 === qk || qk.classList.add("Shown"), null === qk || void 0 === qk || qk.classList.toggle("Snapped", Bk), (kk => {
              const Rk = rk.current;
              if (Rk) {
                const {
                  skew: jk,
                  box: rk
                } = kk.anchor;
                Rk.style.left = rk.left * yk + "px", Rk.style.top = rk.top * yk + "px", Rk.style.width = (rk.right - rk.left) * yk + "px", Rk.style.height = (rk.bottom - rk.top) * yk + "px", Rk.style.translate = `${((kk.to.dx-kk.from.dx)*Uk.width+jk.x)*yk}px ${((kk.to.dy-kk.from.dy)*Uk.height+jk.y)*yk}px`
              }
            })(jk)
          },
          onPointerUp: kk => {
            Sk(kk, !0)
          },
          onPointerCancel: kk => {
            Sk(kk, !1)
          }
        }
      }
    }
    var cj = jk(10195),
      yj = jk(12836),
      Uj = jk(12858),
      Aj = jk(12861),
      Cj = jk(12866);
    const Ej = "<!DOCTYPE html><html><head></head><body></body></html>";

    function Gj(kk) {
      return kk.map((kk => {
        let {
          id: Rk,
          box: jk
        } = kk;
        return `${Rk}:${jk.left},${jk.top},${jk.right},${jk.bottom}`
      })).join(";")
    }

    function Lj(kk) {
      const Rk = [],
        jk = Rk => (0, ak.P)(Rk) && !kk.documentElement.classList.contains((0, TR.K)(Rk));
      for (const Tk of kk.querySelectorAll(`[${Nk.d}]`)) {
        if (Tk.matches(".TouchInventoryKey.Hidden")) continue;
        const kk = jk(Tk.getAttribute(Nk.d)) ? Tk.querySelector(".ScaleOnHover") : null,
          rk = (null !== kk && void 0 !== kk ? kk : Tk).getBoundingClientRect();
        (rk.width > 0 || rk.height > 0) && Rk.push({
          id: Tk.getAttribute(Nk.d),
          box: (0, ek.k)(rk)
        })
      }
      const rk = kk => (0, ek.J)(Rk.filter((Rk => {
          let {
            id: jk
          } = Rk;
          return kk(jk)
        })).map((kk => {
          let {
            box: Rk
          } = kk;
          return Rk
        }))),
        Yk = {};
      for (const Tk of new Set(Rk.map((kk => kk.id)))) Yk[Tk] = rk((kk => kk === Tk));
      for (const [Tk, ck] of Nk.l) {
        const kk = rk((kk => ck.has(kk)));
        kk && (Yk[Tk] = kk)
      }
      const Qk = kk.querySelector(".TouchInventoryKeys"),
        wk = Qk ? (0, ek.k)(Qk.getBoundingClientRect()) : null;
      return {
        boxes: Yk,
        pieces: Rk,
        pairHome: wk
      }
    }

    function Dj(kk, Rk, jk) {
      const rk = Rk.right - Rk.left,
        Yk = Rk.bottom - Rk.top;
      return VR(kk, "cluster", (Rk => {
        const Qk = jk => {
            Rk(jk);
            const rk = [...kk.querySelectorAll(`[${Nk.d}]:not(.HudPreviewGhost)`)].filter((kk => Nk.b.has(kk.getAttribute(Nk.d)))).map((kk => (0, ek.k)(kk.getBoundingClientRect()))),
              Yk = (0, ek.J)(rk);
            return Yk ? {
              w: Yk.right - Yk.left,
              h: Yk.bottom - Yk.top
            } : null
          },
          wk = kk => !kk || kk.w <= rk && kk.h <= Yk,
          Tk = Qk(1),
          ck = Qk(ak.h);
        if (!Tk || wk(ck)) return ak.h;
        const yk = (kk, Rk, jk) => Rk > kk ? 1 + (jk - kk) * (ak.h - 1) / (Rk - kk) : ak.h;
        let Uk = Math.floor(Math.min(ak.h, yk(Tk.w, ck.w, rk), yk(Tk.h, ck.h, Yk)) / jk + 1e-6) * jk;
        for (; Uk > 1 && !wk(Qk(Uk));) Uk = Math.round(100 * (Uk - jk)) / 100;
        return Math.max(1, Uk)
      }))
    }

    function bj(kk) {
      xR(document, kk, "ends");
      const Rk = (0, Cj.b)(kk);
      return xR(document, kk, Rk), (0, Uj.c)(kk, {
        inGame: !1
      }), Rk
    }

    function Bj(kk) {
      return "above" === bj(kk)
    }

    function Ij(kk) {
      const Rk = kk.querySelector(".TouchInventoryKey.ShopKey");
      return null !== Rk && "1" === getComputedStyle(Rk).getPropertyValue("--touch-shop-above").trim()
    }

    function dj(kk, Rk) {
      let {
        layout: jk,
        orientation: rk,
        viewport: Qk,
        replicaKey: wk,
        joystickFixed: Tk,
        busy: ck
      } = Rk;
      const [yk, Uk] = (0, Yk.useState)(null), [Ak, Ck] = (0, Yk.useState)({
        boxes: {},
        pieces: []
      }), [Ek, Gk] = (0, Yk.useState)({
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }), [Lk, Dk] = (0, Yk.useState)("ends"), [bk, Bk] = (0, Yk.useState)(!1), [Ik, dk] = (0, Yk.useState)(!1), lk = (0, Yk.useCallback)((kk => {
        Bk(kk), kk && dk(!0)
      }), []), Sk = jk.hudLayouts[rk].hudSafe;
      (0, Yk.useLayoutEffect)((() => function(kk, Rk) {
        const jk = kk.contentDocument;
        try {
          jk.open(), jk.write(Ej), jk.close()
        } catch {
          const jk = () => {
            const rk = kk.contentDocument;
            "about:srcdoc" === (null === rk || void 0 === rk ? void 0 : rk.URL) && "complete" === rk.readyState && (kk.removeEventListener("load", jk), Rk(rk))
          };
          return kk.addEventListener("load", jk), kk.srcdoc = Ej, () => {
            kk.removeEventListener("load", jk)
          }
        }
        return Rk(jk), () => {}
      }(kk.current, Uk)), [kk]);
      const qk = (0, Yk.useCallback)((() => {
          yk && ((0, wR.v)(yk), Ck(Lj(yk)), Gk(function(kk, Rk) {
            const jk = iR(kk),
              [rk, Yk, Qk, wk] = Rk ? (0, TR.F)(Rk, window.innerWidth, window.innerHeight, jk) : jk;
            return {
              top: rk,
              right: Yk,
              bottom: Qk,
              left: wk
            }
          }(yk, Sk)))
        }), [yk, Sk]),
        nk = (0, Yk.useCallback)((() => {
          yk && Dk(bj(yk))
        }), [yk]),
        Kk = (0, Yk.useRef)((() => {}));
      return Kk.current = () => {
        nk(), ck() || qk()
      }, (0, Yk.useLayoutEffect)((() => {
        if (yk) return XR(document, yk, (() => {
          Kk.current()
        }), lk)
      }), [yk, lk]), (0, Yk.useLayoutEffect)(nk, [nk, Qk]), (0, Yk.useLayoutEffect)((() => {
        yk && (xR(document, yk, Lk), vR(document, yk, jk, rk, Tk), nk(), qk())
      }), [yk, jk, rk, Lk, wk, Tk, Qk, qk, nk]), (0, Yk.useEffect)((() => {
        var kk;
        if (!yk) return;
        const Rk = new ResizeObserver((() => {
          ck() || qk()
        }));
        for (const jk of yk.querySelectorAll(`[${Nk.d}]`)) Rk.observe(jk);
        return null === (kk = yk.fonts) || void 0 === kk || kk.ready.then(qk), () => {
          Rk.disconnect()
        }
      }), [yk, qk, ck, wk]), {
        doc: yk,
        boxes: Ak.boxes,
        pieces: Ak.pieces,
        insets: Ek,
        keysAbove: "above" === Lk,
        ready: bk,
        settled: Ik
      }
    }
    const lj = 250;

    function Sj(kk) {
      var Rk;
      const {
        layout: jk,
        orientation: Qk,
        selected: wk,
        onSelect: Tk,
        onMove: yk,
        canMove: Uk,
        actionButtons: Ak,
        joystickFixed: Ck,
        presence: Ek,
        keyNames: Gk,
        maxHeight: Dk,
        apiRef: bk
      } = kk, {
        t: Bk
      } = (0, rk.D)(), Ik = function() {
        const [kk, Rk] = (0, hk.c)();
        return (0, Yk.useMemo)((() => ({
          width: kk,
          height: Rk
        })), [kk, Rk])
      }(), dk = (null !== (Rk = (0, Lk.g)("maxAuraLevel")) && void 0 !== Rk ? Rk : 0) > 0, Sk = jk.hudLayouts[Qk], qk = (0, Yk.useRef)(null), nk = (0, Yk.useRef)(null), Kk = (0, Yk.useRef)(null), pk = (0, Yk.useRef)(null), zk = (0, Yk.useRef)(null), Fk = (0, Yk.useRef)(null), Hk = (0, gk.e)(qk).width, tk = Hk > 0 ? (0, ek.E)(Hk, Ik.width, Ik.height, Dk) : 0, xk = (0, Yk.useRef)((() => !1)), Jk = (0, Yk.useCallback)((() => xk.current()), []), vk = `${Ak}:${Ck}:${dk}`, {
        doc: fk,
        boxes: ik,
        pieces: Vk,
        insets: sk,
        keysAbove: uk,
        ready: Pk,
        settled: mk
      } = dj(Kk, {
        layout: jk,
        orientation: Qk,
        viewport: Ik,
        replicaKey: vk,
        joystickFixed: Ck,
        busy: Jk
      }), cR = (0, Yk.useCallback)((function(kk) {
        fk && function(kk, Rk, jk, rk, Yk) {
          vR(document, kk, Rk, jk, rk), "shop" === Yk ? Bj(kk) : ("bag" !== Yk && "inventory" !== Yk && "hotbar" !== Yk || (0, yj.c)(kk), (0, Aj.j)(kk))
        }(fk, kk, Qk, Ck, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
      }), [fk, Qk, Ck]), yR = (0, Yk.useCallback)((kk => {
        if (!fk || !mk) return null;
        cR(kk);
        const Rk = Bj(fk),
          jk = function(kk, Rk) {
            let {
              boxes: jk,
              pieces: rk,
              pairHome: Yk
            } = kk;
            const Qk = rk.find((kk => Nk.k.has(kk.id)));
            if (!Qk || !Yk) return jk;
            const wk = (0, ek.e)(Yk),
              Tk = Rk(Qk.id),
              ck = mR(Qk.box) / Tk / 2,
              yk = (Qk.box.bottom - Qk.box.top) / Tk / 2;
            return {
              ...jk,
              inventory: {
                left: wk.x - ck,
                top: wk.y - yk,
                right: wk.x + ck,
                bottom: wk.y + yk
              }
            }
          }(Lj(fk), (Rk => (0, ak.D)(kk, Qk, Rk)[2]));
        return {
          boxes: jk,
          keysAbove: Rk,
          shopAlone: Ij(fk)
        }
      }), [fk, mk, cR, Qk]), UR = (0, Yk.useRef)(null), AR = (0, Yk.useRef)(null), CR = (0, Yk.useRef)(jk);
      CR.current = jk;
      const ER = (0, Yk.useCallback)((() => {
        null !== UR.current && (cancelAnimationFrame(UR.current), UR.current = null)
      }), []);
      (0, Yk.useEffect)((() => ER), [jk, ER]);
      const GR = (0, Yk.useRef)(-1 / 0),
        {
          lockable: LR
        } = kk,
        DR = (0, Yk.useCallback)((function(kk) {
          let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (cR(kk, Rk), GR.current = performance.now(), !mk || 0 === jk.hudLayouts[Qk].hudLocked.length) return;
          const rk = jk;
          ER(), UR.current = requestAnimationFrame((() => {
            var jk;
            if (UR.current = null, CR.current !== rk) return;
            const Yk = (null === (jk = AR.current) || void 0 === jk ? void 0 : jk.from) === rk ? AR.current.measured : yR(rk);
            Yk && (AR.current = {
              from: rk,
              measured: Yk
            }), cR(Yk ? gR(rk, kk, Qk, Ik, yR, {
              canKeep: LR,
              passes: 1,
              before: Yk
            }) : kk, Rk)
          }))
        }), [cR, mk, jk, Qk, Ik, yR, LR, ER]),
        bR = Tj({
          preview: (kk, Rk) => {
            Rk ? DR((0, ak.jb)(jk, Qk, kk, Rk), kk) : (ER(), cR(jk, kk))
          },
          stageRef: nk,
          ringRef: pk,
          centreLineRef: zk,
          snapCentre: jk.hudSnapCentre,
          ready: mk,
          measure: kk => {
            const Rk = fk && Pk ? Lj(fk).boxes[kk] : void 0;
            return Rk && (0, ek.m)(Rk, Ik.width, Ik.height) ? Rk : null
          },
          k: tk,
          viewport: Ik,
          boxes: ik,
          pieces: Vk,
          selected: wk,
          insets: sk,
          layout: Sk,
          canMove: Uk,
          onSelect: Tk,
          onMove: (kk, Rk, jk) => {
            ER(), yk(kk, Rk, jk)
          }
        });
      (0, Yk.useLayoutEffect)((() => {
        xk.current = bR.busy
      }), [bR.busy]);
      const BR = (0, Yk.useRef)([]),
        IR = (0, Yk.useRef)(Sk.hudElements);
      (0, Yk.useEffect)((() => {
        for (const Yk of Object.keys(Sk.hudElements)) {
          var kk, Rk, jk, rk;
          (null !== (kk = null === (Rk = Sk.hudElements[Yk]) || void 0 === Rk ? void 0 : Rk[2]) && void 0 !== kk ? kk : 1) > (null !== (jk = null === (rk = IR.current[Yk]) || void 0 === rk ? void 0 : rk[2]) && void 0 !== jk ? jk : 1) && Uk(Yk) && !(0, wR.t)(Yk, Sk.hudElements[Yk]) && BR.current.push(...(0, Nk.y)(Yk, uk, Uk))
        }
        IR.current = Sk.hudElements
      }), [Sk.hudElements, Uk, uk]), (0, Yk.useEffect)((() => {
        if (!Pk) return;
        const kk = (0, ek.F)(Ik.width, Ik.height, sk);
        for (const jk of (0, Nk.w)(BR.current.splice(0), ik, kk, Uk)) {
          const rk = ik[jk];
          if (!rk || bR.busy() || !(0, ek.m)(rk, Ik.width, Ik.height)) continue;
          const Yk = (0, ek.H)(rk, kk);
          if (0 !== Yk.x || 0 !== Yk.y) {
            var Rk;
            const [kk, rk] = null !== (Rk = Sk.hudElements[jk]) && void 0 !== Rk ? Rk : [0, 0];
            yk(jk, kk + Yk.x / Ik.width, rk + Yk.y / Ik.height, !0)
          }
        }
      }), [ik, Pk]), (0, Yk.useImperativeHandle)(bk, (() => ({
        setScale: (kk, Rk) => {
          DR((0, ak.jb)(jk, Qk, kk, {
            scale: Rk
          }))
        },
        setKeyStyle: kk => {
          cR({
            ...jk,
            ...kk
          })
        },
        keepLocks: (kk, Rk) => (ER(), gR(kk, Rk, Qk, Ik, yR, {
          canKeep: LR
        })),
        setSafe: kk => {
          const Rk = (0, TR.F)(kk, Ik.width, Ik.height, iR(null !== fk && void 0 !== fk ? fk : document));
          DR((0, ak.lb)(jk, Qk, kk)), Fk.current && (Fk.current.style.inset = Rk.map((kk => kk * tk + "px")).join(" "))
        }
      })), [cR, DR, yR, ER, LR, fk, jk, Qk, Ik, tk]);
      const dR = (0, ak.t)(Sk.hudElements),
        lR = wk ? ik[wk] : void 0,
        SR = wk ? (0, Nk.q)(wk, Ak, Bk, Gk) : "",
        qR = Math.max(11, .8 * parseFloat(getComputedStyle(document.documentElement).fontSize)),
        aR = wk && lR ? function(kk, Rk, jk, rk, Yk, Qk, wk) {
          var Tk;
          const ck = (Rk.left + Rk.right) / 2,
            yk = (Rk.top + Rk.bottom) / 2,
            Uk = ([...jk].reduce(((kk, Rk) => kk + (jR.test(Rk) ? kR : Mk)), 0) * wk + RR) / Yk,
            Ak = Ok * wk / Yk,
            Ck = rR / Yk,
            Ek = {
              Above: {
                left: ck - Uk / 2,
                top: Rk.top - Ck - Ak,
                right: ck + Uk / 2,
                bottom: Rk.top - Ck
              },
              Below: {
                left: ck - Uk / 2,
                top: Rk.bottom + Ck,
                right: ck + Uk / 2,
                bottom: Rk.bottom + Ck + Ak
              },
              Left: {
                left: Rk.left - Ck - Uk,
                top: yk - Ak / 2,
                right: Rk.left - Ck,
                bottom: yk + Ak / 2
              },
              Right: {
                left: Rk.right + Ck,
                top: yk - Ak / 2,
                right: Rk.right + Ck + Uk,
                bottom: yk + Ak / 2
              }
            },
            Gk = (0, Nk.m)(kk),
            Lk = rk.filter((jk => {
              let {
                id: rk,
                box: Yk
              } = jk;
              return rk !== kk && !(Gk.includes(rk) && QR(Yk, Rk))
            }));
          return null !== (Tk = YR.find((kk => {
            const Rk = Ek[kk];
            return Rk.left >= 0 && Rk.top >= 0 && Rk.right <= Qk.width && Rk.bottom <= Qk.height && !Lk.some((kk => {
              let {
                box: jk
              } = kk;
              return (0, ek.p)(Rk, jk, 0)
            }))
          }))) && void 0 !== Tk ? Tk : null
        }(wk, lR, SR, Vk, tk, Ik, qR) : null,
        pR = wk ? (0, Wk.d)(wk, Vk, Sk) : [],
        zR = new Set((0, wR.r)(Sk.hudElements)),
        FR = pR.join(),
        HR = (0, Yk.useRef)(kk.onReady);
      HR.current = kk.onReady, (0, Yk.useEffect)((() => {
        var kk;
        null === (kk = HR.current) || void 0 === kk || kk.call(HR, mk)
      }), [mk]);
      const ZR = (0, Yk.useRef)(kk.onMeasured);
      (0, Yk.useLayoutEffect)((() => {
        ZR.current = kk.onMeasured
      }));
      const oR = (0, Yk.useRef)({
          layout: null,
          input: "",
          caps: {}
        }),
        tR = [Gj(Vk), Ik.width, Ik.height, sk.top, sk.right, sk.bottom, sk.left, Pk, vk].join("|");
      (0, Yk.useEffect)((() => {
        const kk = FR ? FR.split(",") : [],
          Rk = () => {
            var Rk;
            null === (Rk = ZR.current) || void 0 === Rk || Rk.call(ZR, ik, kk, oR.current.caps)
          };
        let jk;
        const rk = () => {
          const kk = CR.current;
          if (!fk || kk === oR.current.layout && tR === oR.current.input) return !1;
          const Yk = GR.current + lj - performance.now();
          return kk === oR.current.layout && (Yk > 0 || Jk()) ? (jk = setTimeout((() => {
            rk() && Rk()
          }), Math.max(Yk, lj / 4)), !1) : (oR.current = {
            layout: kk,
            input: tR,
            caps: {
              hotbar: sR(fk, ak.k),
              cluster: Dj(fk, (0, ek.F)(Ik.width, Ik.height, sk), ak.k)
            }
          }, !0)
        };
        return rk(), Rk(), () => {
          clearTimeout(jk)
        }
      }), [ik, FR, fk, Ik, sk, tR, Jk]);
      const XR = kk => ({
        left: kk.left * tk,
        top: kk.top * tk,
        width: (kk.right - kk.left) * tk,
        height: (kk.bottom - kk.top) * tk
      });
      return (0, lk.jsx)("div", {
        ref: qk,
        className: "HudPreviewBox",
        style: {
          height: Ik.height * tk
        },
        children: (0, lk.jsxs)("div", {
          ref: nk,
          className: "HudPreviewStage",
          style: {
            width: Ik.width * tk,
            height: Ik.height * tk
          },
          children: [(0, lk.jsx)("iframe", {
            ref: Kk,
            className: "HudPreviewFrame",
            title: Bk("hudLayout:preview"),
            "aria-hidden": !0,
            tabIndex: -1,
            style: {
              width: Ik.width,
              height: Ik.height,
              transform: `scale(${tk})`
            }
          }), fk && (0, Zk.createPortal)((0, lk.jsx)(nR, {
            presence: Ek,
            portraitPhone: (0, KR.q)(Ik.width, Ik.height),
            hidden: dR,
            actionButtons: Ak,
            joystickFixed: Ck,
            keysAbove: uk,
            auraBar: dk,
            moved: zR
          }), fk.body), (0, lk.jsxs)("div", {
            className: "HudPreviewOverlay",
            ...bR.handlers,
            ...cj.d,
            children: [(0, lk.jsx)("div", {
              ref: Fk,
              className: "HudPreviewSafeZone",
              style: {
                top: sk.top * tk,
                right: sk.right * tk,
                bottom: sk.bottom * tk,
                left: sk.left * tk
              }
            }), Vk.map(((kk, Rk) => {
              let {
                id: jk,
                box: rk
              } = kk;
              return (0, lk.jsx)("div", {
                className: "HudPreviewHandle",
                style: XR((0, ek.w)(rk, WR / tk))
              }, `${jk}:${Rk}`)
            })), Sk.hudLocked.map((kk => {
              const Rk = ik[kk];
              return Rk && (0, lk.jsx)("span", {
                className: "HudPreviewLockBadge",
                style: {
                  left: Rk.right * tk,
                  top: Rk.top * tk
                },
                children: (0, lk.jsx)(Xk.e, {
                  name: "lock"
                })
              }, kk)
            })), (0, lk.jsx)("div", {
              ref: zk,
              className: "HudPreviewCentreLine",
              style: {
                left: Ik.width / 2 * tk
              }
            }), wk && lR && (0, lk.jsx)("div", {
              ref: pk,
              className: ck()("HudPreviewRing", {
                Fixed: !Uk(wk),
                Overlap: pR.length > 0
              }),
              style: XR(lR),
              children: aR && (0, lk.jsx)("span", {
                className: ck()("HudPreviewRingLabel", aR),
                children: SR
              })
            })]
          })]
        })
      })
    }
    var qj = jk(5680);
    const nj = "hudFullScreen";

    function Kj(kk) {
      let {
        onClose: Rk,
        onUndo: jk,
        undoSteps: Qk,
        closePopup: wk,
        children: Tk,
        ...yk
      } = kk;
      const {
        t: Ak
      } = (0, rk.D)(), Ck = (0, Yk.useRef)(null);
      (0, mk.y)("popup", Ck, Rk),
      function(kk) {
        const Rk = (0, Yk.useRef)(kk);
        Rk.current = kk, (0, Yk.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [nj]: !0
          }, "");
          let kk = !1;
          const jk = () => {
            kk = !0, Rk.current()
          };
          return window.addEventListener("popstate", jk), () => {
            var Rk;
            window.removeEventListener("popstate", jk), !kk && null !== (Rk = window.history.state) && void 0 !== Rk && Rk[nj] && window.history.back()
          }
        }), [])
      }(Rk), (0, Yk.useEffect)((() => {
        function kk(kk) {
          if ("Escape" === kk.key) {
            if (kk.stopPropagation(), kk.repeat) return;
            (null !== wk && void 0 !== wk ? wk : Rk)()
          }
        }
        return window.addEventListener("keydown", kk, !0), () => {
          window.removeEventListener("keydown", kk, !0)
        }
      }), [Rk, wk]);
      const [Ek, Gk] = (0, Yk.useState)(!1), {
        onReady: Lk
      } = yk, Dk = (0, Yk.useCallback)((kk => {
        Gk(kk), null === Lk || void 0 === Lk || Lk(kk)
      }), [Lk]), bk = (0, Yk.useRef)(null), Bk = (0, Yk.useRef)(null);
      (0, qj.e)(bk, !Ek), (0, qj.e)(Bk, !Ek);
      const Ik = (0, Yk.useRef)(null),
        dk = (0, gk.e)(Ik).height;
      return (0, Zk.createPortal)((0, lk.jsxs)("div", {
        ref: Ck,
        className: ck()("HudFullScreenEditor TooltipLayer", {
          Upright: "portrait" === yk.orientation
        }),
        children: [(0, lk.jsxs)("div", {
          className: "HudEditorSide",
          children: [(0, lk.jsxs)("div", {
            className: "HudEditorHead",
            children: [(0, lk.jsx)("div", {
              ref: bk,
              children: (0, lk.jsx)(Uk._, {
                className: "HudEditorUndo",
                disabled: 0 === Qk,
                analyticsClick: {
                  id: "hud_layout.undo"
                },
                onClick: jk,
                children: Ak("hudLayout:undo")
              })
            }), (0, lk.jsx)(Uk.d, {
              className: "HudEditorDone",
              onClick: Rk,
              padDefaultFocus: !0,
              children: Ak("hudLayout:done")
            })]
          }), (0, lk.jsx)("div", {
            ref: Bk,
            className: "HudEditorScroll",
            children: Tk
          })]
        }), (0, lk.jsx)("div", {
          ref: Ik,
          className: "HudEditorStage",
          children: dk > 0 && (0, lk.jsx)(Sj, {
            ...yk,
            maxHeight: dk,
            onReady: Dk
          })
        })]
      }), document.body)
    }
    var aj = jk(12874);
    const pj = [{
        colour: jk(4365).b,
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
      zj = 250;

    function Fj(kk) {
      let {
        colour: Rk,
        previewApi: jk,
        flushRef: Qk
      } = kk;
      const {
        t: wk
      } = (0, rk.D)(), [Tk, ck] = (0, Yk.useState)(null), yk = (0, Yk.useRef)(null), Uk = (0, Yk.useRef)(), Ak = (0, Yk.useRef)(!1), Ck = (0, Yk.useCallback)((() => {
        clearTimeout(Uk.current), null !== yk.current && ((0, ak.Y)(yk.current), yk.current = null)
      }), []);
      (0, Yk.useEffect)((() => Ck), [Ck]);
      const Ek = (0, Yk.useCallback)((() => {
        Ck(), ck(null)
      }), [Ck]);
      return (0, Yk.useImperativeHandle)(Qk, (() => Ek), [Ek]), (0, lk.jsx)(aj.c, {
        label: wk("hudLayout:keyColour"),
        value: null !== Tk && void 0 !== Tk ? Tk : Rk,
        swatches: pj.map((kk => ({
          colour: kk.colour,
          label: wk(`hudLayout:keyColour_${kk.name}`)
        }))),
        customLabel: wk("hudLayout:keyColourCustom"),
        onChange: kk => {
          var Rk;
          yk.current = kk, ck(kk), null === (Rk = jk.current) || void 0 === Rk || Rk.setKeyStyle({
            hudKeyColour: kk
          }), clearTimeout(Uk.current), Uk.current = setTimeout(Ek, zj), Ak.current || (Ak.current = !0, (0, nk.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: "colour"
          }))
        }
      })
    }
    const Hj = ".HudEditorScroll",
      Zj = 150,
      oj = 1500;
    const tj = kk => `${Math.round(100*kk)}%`;

    function Xj(kk) {
      let {
        info: Rk,
        tuple: jk,
        props: Yk
      } = kk;
      const {
        t: Qk
      } = (0, rk.D)();
      return (0, lk.jsx)(Gk.g, {
        name: Qk("hudLayout:size"),
        min: ak.i,
        max: ak.h,
        step: ak.k,
        initValue: jk[2],
        disabled: Yk.locked.has(Rk.id),
        selectableMax: Yk.scaleCaps[Rk.id],
        cappedNote: Qk("hudLayout:sizeCapped"),
        format: tj,
        onChange: kk => {
          Yk.onScalePreview(Rk.id, kk)
        },
        onChangeComplete: kk => {
          Yk.onScale(Rk.id, kk)
        }
      })
    }

    function xj(kk) {
      const {
        t: Rk
      } = (0, rk.D)(), {
        present: jk,
        elements: Qk,
        selected: wk,
        onSelect: Tk,
        onHidden: yk,
        onReset: Uk,
        note: Ak,
        actionButtons: Ck,
        keyNames: Ek,
        locked: Gk,
        lockable: Lk,
        onLocked: Dk
      } = kk, {
        rowIconsOpen: bk,
        onRowIconsOpen: Bk
      } = kk, Ik = (0, Yk.useRef)(null), dk = null !== wk && (bk || !(0, ak.P)(wk));
      return (0, Yk.useEffect)((() => {
        var kk;
        const Rk = wk ? null === (kk = Ik.current) || void 0 === kk ? void 0 : kk.querySelector(`[data-hud-row="${wk}"]`) : null;
        if (!Rk) return;
        const jk = Rk.closest(Hj),
          rk = performance.now();
        let Yk = null;
        const Qk = () => {
            clearInterval(ck), null === jk || void 0 === jk || jk.removeEventListener("scroll", Tk)
          },
          Tk = () => {
            rj() || Qk()
          },
          ck = setInterval((() => {
            const kk = performance.now();
            kk - rk > oj ? Qk() : rj() ? Yk = null : null === Yk ? Yk = kk : kk - Yk >= Zj && (Qk(), function(kk) {
              const Rk = kk.closest(Hj);
              if (!Rk) return;
              const {
                top: jk,
                bottom: rk
              } = Rk.getBoundingClientRect(), Yk = jk + 8, Qk = rk - 8, wk = kk.getBoundingClientRect();
              wk.top < Yk ? Rk.scrollBy({
                top: wk.top - Yk,
                behavior: "smooth"
              }) : wk.bottom > Qk && Rk.scrollBy({
                top: Math.min(wk.bottom - Qk, wk.top - Yk),
                behavior: "smooth"
              })
            }(Rk))
          }), 50);
        return null === jk || void 0 === jk || jk.addEventListener("scroll", Tk, {
          passive: !0
        }), Qk
      }), [wk, dk]), (0, lk.jsx)("div", {
        ref: Ik,
        className: "SettingBoxGroup HudElementList",
        children: Nk.h.filter((kk => jk.has(kk.id) && (bk || !(0, ak.P)(kk.id)))).map((jk => {
          const rk = (0, ak.E)(Qk, jk.id),
            Yk = (0, ak.v)(Qk, jk.id),
            Ik = jk.id === wk,
            dk = Ak(jk.id, Ik);
          return (0, lk.jsxs)("div", {
            "data-hud-row": jk.id,
            className: ck()("SettingBox HudElementRow", {
              Open: Ik,
              Hidden: Yk,
              Child: void 0 !== jk.parent,
              Grandchild: (0, Nk.m)(jk.id).length > 1
            }),
            children: [(0, lk.jsxs)("div", {
              className: "HudElementRowHead",
              children: [(0, lk.jsx)("button", {
                type: "button",
                className: "HudElementRowName",
                "aria-expanded": Ik,
                onClick: () => {
                  Tk(jk.id)
                },
                children: (0, lk.jsxs)("span", {
                  className: "HudElementRowLabel",
                  children: [(0, Nk.q)(jk.id, Ck, Rk, Ek), 1 !== rk[2] && !Ik && (0, lk.jsxs)(lk.Fragment, {
                    children: [" ", (0, lk.jsx)("span", {
                      className: "HudElementRowSize",
                      children: tj(rk[2])
                    })]
                  }), " ", (0, lk.jsx)("span", {
                    className: "HudElementRowChevron",
                    children: "\u25be"
                  })]
                })
              }), (0, lk.jsx)(Vk, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: jk.id,
                actionButtons: Ck,
                keyNames: Ek,
                locked: Gk.has(jk.id),
                lockable: Lk(jk.id),
                onLocked: Dk
              }), "menu" === jk.id && (0, lk.jsx)(sk, {
                className: "HudElementRowIcon",
                open: bk,
                name: (0, Nk.q)(jk.id, Ck, Rk, Ek),
                onToggle: Bk
              }), "menu" !== jk.id && (0, lk.jsx)(fk, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: jk.id,
                elements: Qk,
                actionButtons: Ck,
                keyNames: Ek,
                onHidden: yk
              }), (0, lk.jsx)(ik, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                onlyWhenMoved: !0,
                locked: Gk.has(jk.id),
                id: jk.id,
                elements: Qk,
                actionButtons: Ck,
                keyNames: Ek,
                onReset: Uk
              })]
            }), Ik && (0, lk.jsx)(Xj, {
              info: jk,
              tuple: rk,
              props: kk
            }), dk && (0, lk.jsx)("div", {
              className: "HudElementNote",
              children: dk
            })]
          }, jk.id)
        }))
      })
    }
    var Jj = jk(6905);
    const Nj = 2,
      vj = kk => {
        const Rk = TR.u * ("sides" === kk ? window.innerWidth : window.innerHeight);
        return Math.min(64, Math.floor(Rk / Nj) * Nj)
      };

    function fj(kk, Rk, jk) {
      const [rk, Yk, Qk, wk] = kk;
      return "sides" === Rk ? [rk, jk, Qk, jk] : [jk, Yk, jk, wk]
    }
    const ij = [null, null, null, null],
      Vj = kk => `${kk}px`;

    function sj(kk) {
      let {
        safe: Rk,
        onPreview: jk,
        onCommit: Qk
      } = kk;
      const {
        t: wk
      } = (0, rk.D)(), Tk = (0, TR.F)(null !== Rk && void 0 !== Rk ? Rk : ij, window.innerWidth, window.innerHeight, iR(document).map(Math.round)), ck = (0, Yk.useRef)(null !== Rk && void 0 !== Rk ? Rk : ij);
      ck.current = null !== Rk && void 0 !== Rk ? Rk : ij;
      const yk = kk => {
        const Rk = Math.min(vj(kk), "sides" === kk ? Math.max(Tk[1], Tk[3]) : Math.max(Tk[0], Tk[2]));
        return (0, lk.jsx)(Gk.g, {
          name: wk("sides" === kk ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
          min: 0,
          max: vj(kk),
          step: Nj,
          initValue: Rk,
          format: Vj,
          onChange: Rk => {
            jk(fj(ck.current, kk, Rk))
          },
          onChangeComplete: rk => {
            if (rk === Rk) return void jk(ck.current);
            const Yk = fj(ck.current, kk, rk);
            ck.current = Yk, Qk(Yk), (0, nk.reportAnalyticsClick)({
              id: "hud_layout.safe_zone",
              value: kk
            })
          }
        })
      };
      return (0, lk.jsxs)("div", {
        className: "SettingBoxGroup HudSafeZone",
        children: [(0, lk.jsxs)("div", {
          className: "SettingBox HudSafeZoneHeader",
          children: [(0, lk.jsx)("div", {
            children: wk("hudLayout:safeZone")
          }), (0, lk.jsx)(Uk._, {
            active: null === Rk,
            pressed: null === Rk,
            onClick: () => {
              Qk(null)
            },
            children: wk("hudLayout:safeZoneAuto")
          })]
        }), yk("sides"), yk("ends")]
      })
    }
    const uj = 50;
    const Pj = {
      cluster: "hudLayout:clusterNote",
      inventory: "hudLayout:inventoryNote",
      menu: "hudLayout:menuNote",
      sprint: "hudLayout:sprintNote",
      effects: "hudLayout:effectsNote",
      zoom: "hudLayout:zoomNote",
      drop: "hudLayout:dropNote"
    };

    function mj(kk) {
      let {
        onClose: Rk
      } = kk;
      const {
        t: jk
      } = (0, rk.D)(), Qk = (0, ak.ib)(), {
        clientEscMenuOptions: wk
      } = (0, Ak.p)(["clientEscMenuOptions"]), Tk = (0, pk.e)(), ck = Qk.hudLayouts[Tk], [yk, Ck] = (0, Yk.useState)(null), {
        rowIconsOpen: Ek,
        onRowIconsOpen: Lk,
        select: Dk
      } = function(kk, Rk) {
        const [jk, rk] = (0, Yk.useState)((() => ak.F.some((Rk => void 0 !== kk.hudElements[Rk] || kk.hudLocked.includes(Rk))))), Qk = (0, Yk.useCallback)((kk => {
          Rk(kk), (0, ak.P)(kk) && rk(!0)
        }), [Rk]);
        return {
          rowIconsOpen: jk,
          onRowIconsOpen: rk,
          select: Qk
        }
      }(ck, Ck), [bk, Bk] = (0, Yk.useState)([]), [Ik, dk] = (0, Yk.useState)(null), [Sk, qk] = function() {
        const [kk, Rk] = (0, Yk.useState)({}), jk = (0, Yk.useCallback)((kk => {
          Rk((Rk => [...new Set([...Object.keys(Rk), ...Object.keys(kk)])].every((jk => Rk[jk] === kk[jk])) ? Rk : kk))
        }), []);
        return [kk, jk]
      }(), Kk = (0, Yk.useCallback)(((kk, Rk, jk) => {
        Bk(Rk), qk(jk);
        const rk = Object.keys(kk);
        dk((kk => (null === kk || void 0 === kk ? void 0 : kk.size) === rk.length && rk.every((Rk => kk.has(Rk))) ? kk : new Set(rk)))
      }), [qk]), {
        gameState: zk
      } = (0, Ak.p)(["gameState"]), [Fk] = (0, Yk.useState)((() => "inGame" === zk ? (0, UR.v)(document) : UR.b)), Hk = (0, Yk.useRef)(null), Zk = (0, Jj.q)(wk.joystickMode), tk = wk.touchActionButtons, xk = (0, Yk.useMemo)((() => (0, UR.r)(Fk, tk)), [Fk, tk]), Jk = (0, Yk.useMemo)((() => new Set((0, UR.q)(Fk, tk).map((kk => UR.d[kk])))), [Fk, tk]);
      (0, Yk.useEffect)((() => {
        (0, nk.reportAnalyticsClick)({
          id: "hud_layout.open"
        })
      }), []);
      const vk = function(kk, Rk) {
          const jk = (0, Yk.useRef)([]),
            rk = (0, Yk.useRef)(kk),
            [Qk, wk] = (0, Yk.useState)(0),
            Tk = (0, Yk.useCallback)((kk => {
              kk !== rk.current && (jk.current.push(rk.current), jk.current.length > uj && jk.current.shift(), rk.current = kk, wk(jk.current.length))
            }), []);
          (0, Yk.useEffect)((() => {
            Tk((0, ak.r)())
          }), [kk, Tk]), (0, Yk.useEffect)((() => {
            jk.current = [], wk(0)
          }), [Rk]);
          const ck = (0, Yk.useCallback)((kk => {
            Tk((0, ak.r)()), kk() && (rk.current = (0, ak.r)())
          }), [Tk]);
          return {
            steps: Qk,
            onUndo: (0, Yk.useCallback)((() => {
              Tk((0, ak.r)());
              const kk = jk.current.pop();
              wk(jk.current.length), kk && ck((() => (0, ak.db)(kk)))
            }), [Tk, ck]),
            amend: ck
          }
        }(Qk, Tk),
        fk = (0, Yk.useRef)(null),
        [ik, Vk] = (0, Yk.useState)(!1),
        sk = (0, Yk.useCallback)((() => {
          Vk(!1)
        }), []),
        uk = (0, Yk.useMemo)((() => new Set(ck.hudLocked)), [ck.hudLocked]),
        mk = kk => {
          var Rk, jk;
          const rk = (0, ak.r)(),
            Yk = kk(rk);
          return (0, ak.db)(null !== (Rk = null === (jk = Hk.current) || void 0 === jk ? void 0 : jk.keepLocks(rk, Yk)) && void 0 !== Rk ? Rk : Yk)
        },
        hk = (kk, Rk) => mk((jk => (0, ak.jb)(jk, Tk, kk, Rk))),
        gk = kk => ("joystick" !== kk || Zk) && !(0, wR.t)(kk, ck.hudElements[kk]),
        ek = kk => ("joystick" !== kk || Zk) && !uk.has(kk),
        Wk = new Set(Nk.h.map((kk => kk.id)).filter((kk => {
          const Rk = ak.x[kk].hiddenByDefault && !(0, UR.m)(Fk, kk);
          return null === Ik || Ik.has(kk) || (0, ak.v)(ck.hudElements, kk) && !Rk
        }))),
        Ok = {
          present: Wk,
          actionButtons: tk,
          keyNames: xk,
          scaleCaps: Sk,
          elements: ck.hudElements,
          selected: yk,
          onSelect: Dk,
          rowIconsOpen: Ek,
          onRowIconsOpen: Lk,
          onScalePreview: (kk, Rk) => {
            var jk;
            null === (jk = Hk.current) || void 0 === jk || jk.setScale(kk, Rk)
          },
          onScale: (kk, Rk) => {
            hk(kk, {
              scale: Rk
            }), (0, nk.reportAnalyticsClick)({
              id: "hud_layout.edit",
              value: `size:${kk}`
            })
          },
          onHidden: (kk, Rk) => {
            hk(kk, {
              hidden: Rk
            }), (0, nk.reportAnalyticsClick)({
              id: "hud_layout.edit",
              value: `${Rk?"hide":"show"}:${kk}`
            })
          },
          onReset: kk => {
            hk(kk, ak.e)
          },
          locked: uk,
          lockable: gk,
          onLocked: (kk, Rk) => {
            mk((jk => (0, ak.kb)(jk, Tk, kk, Rk)))
          },
          note: (kk, Rk) => {
            const rk = Rk && bk.length > 0 ? (0, lk.jsxs)("span", {
              className: "HudElementOverlap",
              children: [(0, lk.jsx)(Xk.e, {
                name: "triangle-exclamation"
              }), jk("hudLayout:overlapsNote", {
                names: (0, Nk.o)(bk, tk, jk, xk)
              })]
            }) : null;
            if (Rk && function(kk, Rk) {
                return "joystick" === kk && !Rk
              }(kk, Zk)) return (0, lk.jsxs)(lk.Fragment, {
              children: [rk, (0, lk.jsx)("span", {
                children: jk("hudLayout:floatingJoystickNote")
              }), (0, lk.jsx)(Pk, {})]
            });
            if (rk) return rk;
            const Yk = Rk && uk.has(kk) ? jk("hudLayout:lockedNote") : null,
              Qk = Rk && Jk.has(kk) ? jk("hudLayout:contextSlotNote") : null;
            if (Yk || Qk) return (0, lk.jsxs)(lk.Fragment, {
              children: [Yk && (0, lk.jsx)("span", {
                children: Yk
              }), Qk && (0, lk.jsx)("span", {
                children: Qk
              })]
            });
            if (Rk && (0, wR.t)(kk, ck.hudElements[kk]) && ek(kk)) return jk("hudLayout:rowIconNote");
            const wk = Pj[kk];
            return Rk && wk ? jk(wk) : (0, Nk.u)(kk) && (0, ak.v)(ck.hudElements, kk) ? jk("hudLayout:inventoryHiddenNote", {
              name: (0, Nk.q)(kk, tk, jk, xk)
            }) : null
          }
        };
      return (0, lk.jsxs)(Kj, {
        layout: Qk,
        orientation: Tk,
        selected: yk,
        onSelect: Dk,
        onMove: function(kk, Rk, jk) {
          arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? vk.amend((() => hk(kk, {
            dx: Rk,
            dy: jk
          }))) : (hk(kk, {
            dx: Rk,
            dy: jk
          }), (0, nk.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `move:${kk}`
          }))
        },
        canMove: ek,
        actionButtons: tk,
        joystickFixed: Zk,
        presence: Fk,
        keyNames: xk,
        apiRef: Hk,
        onMeasured: Kk,
        lockable: gk,
        onClose: Rk,
        onUndo: () => {
          var kk;
          null === (kk = fk.current) || void 0 === kk || kk.call(fk), vk.onUndo()
        },
        undoSteps: vk.steps,
        closePopup: ik ? sk : null,
        children: [(0, lk.jsxs)("div", {
          className: "HudLayoutSettings",
          children: [(0, lk.jsx)("div", {
            className: "HudLayoutHint",
            children: jk("hudLayout:editorHint")
          }), (0, lk.jsx)("div", {
            className: "HudLayoutOrientation",
            children: jk("landscape" === Tk ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
          }), (0, lk.jsx)(xj, {
            ...Ok
          }), (0, lk.jsx)("div", {
            className: "HudLayoutHeading",
            children: jk("hudLayout:lookHeading")
          }), (0, lk.jsx)(Fj, {
            colour: Qk.hudKeyColour,
            flushRef: fk,
            previewApi: Hk
          }), (0, lk.jsx)(Gk.g, {
            name: jk("hudLayout:opacity"),
            min: ak.f,
            max: 1,
            step: .05,
            initValue: Qk.hudKeyOpacity,
            format: kk => `${Math.round(100*kk)}%`,
            circleInfoText: jk("hudLayout:opacityInfo"),
            onChange: kk => {
              var Rk;
              null === (Rk = Hk.current) || void 0 === Rk || Rk.setKeyStyle({
                hudKeyOpacity: kk
              })
            },
            onChangeComplete: kk => {
              (0, ak.Z)(kk), (0, nk.reportAnalyticsClick)({
                id: "hud_layout.edit",
                value: "opacity"
              })
            }
          }), (0, lk.jsx)(Gk.f, {
            label: jk("hudLayout:shape"),
            options: ak.G.map((kk => ({
              value: kk,
              label: jk(`hudLayout:shape_${kk}`)
            }))),
            value: Qk.hudShape,
            onChange: kk => {
              mk((Rk => ({
                ...Rk,
                hudShape: kk
              }))), (0, nk.reportAnalyticsClick)({
                id: "hud_layout.shape",
                value: kk
              })
            }
          }), (0, lk.jsx)("div", {
            className: "HudLayoutHeading",
            children: jk("hudLayout:layoutHeading")
          }), (0, lk.jsx)(sj, {
            safe: ck.hudSafe,
            onCommit: kk => {
              mk((Rk => (0, ak.lb)(Rk, Tk, kk)))
            },
            onPreview: kk => {
              var Rk;
              null === (Rk = Hk.current) || void 0 === Rk || Rk.setSafe(kk)
            }
          }), (0, lk.jsx)(Gk.d, {
            label: jk("hudLayout:snapCentre"),
            checked: Qk.hudSnapCentre,
            onClick: kk => {
              (0, ak.$)(kk)
            },
            circleInfoText: jk("hudLayout:snapCentreInfo")
          }), (0, lk.jsx)(Uk.T, {
            className: "HudLayoutResetAll",
            analyticsClick: {
              id: "hud_layout.reset_all"
            },
            onClick: () => {
              Vk(!0)
            },
            children: jk("hudLayout:resetAll")
          })]
        }), ik && (0, lk.jsx)(hj, {
          close: sk
        })]
      })
    }

    function hj(kk) {
      let {
        close: Rk
      } = kk;
      return (0, Zk.createPortal)((0, lk.jsx)(xk.d, {
        close: Rk,
        disableExitButton: !0,
        body: (0, lk.jsx)(xk.k, {
          title: "hudLayout:resetAllTitle",
          subtitle: "hudLayout:resetAllSubtitle",
          tone: "destructive",
          confirm: {
            text: "hudLayout:resetAllConfirm",
            onClick: () => {
              Rk(), (0, ak.S)()
            }
          },
          cancel: {
            text: "general:cancel",
            onClick: Rk
          }
        })
      }), document.body)
    }

    function gj() {
      const {
        t: kk
      } = (0, rk.D)(), [Rk, jk] = (0, Yk.useState)(!1), Qk = (0, Yk.useCallback)((() => {
        jk(!1)
      }), []);
      return (0, lk.jsxs)(lk.Fragment, {
        children: [(0, lk.jsx)(tk.c, {
          icon: "arrows-up-down-left-right",
          title: kk("hudLayout:title"),
          sub: kk("hudLayout:entrySub"),
          onClick: () => {
            jk(!0)
          }
        }), Rk && (0, lk.jsx)(mj, {
          onClose: Qk
        })]
      })
    }

    function ej() {
      return (0, lk.jsxs)(lk.Fragment, {
        children: [(0, lk.jsx)(gj, {}), (0, lk.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, lk.jsx)(zk, {}), (0, lk.jsx)(qk, {}), (0, lk.jsx)(Ik.c, {}), (0, lk.jsx)(Hk, {})]
        })]
      })
    }
    var Wj = jk(12663),
      Oj = jk(12654),
      Mj = jk(2307);

    function kr() {
      const {
        t: kk
      } = (0, rk.D)(), Rk = (0, Wj.r)(), jk = Oj.i.filter((kk => void 0 !== Rk[kk])).length;
      return (0, lk.jsx)("div", {
        className: "ControlsContainer QuickChatPhrasesSection",
        children: (0, lk.jsxs)(Yr, {
          title: kk("quickChat:settingsTitle"),
          defaultOpen: !1,
          children: [Oj.i.map(((kk, jk) => (0, lk.jsx)(Rr, {
            phraseKey: kk,
            number: jk + 1,
            custom: Rk[kk]
          }, kk))), jk > 1 && (0, lk.jsx)(Uk.T, {
            className: "QuickChatPhrasesResetAll",
            onClick: Wj.g,
            children: kk("quickChat:resetAll")
          })]
        })
      })
    }

    function Rr(kk) {
      let {
        phraseKey: Rk,
        number: jk,
        custom: Qk
      } = kk;
      const {
        t: wk
      } = (0, rk.D)(), Tk = wk(Rk), ck = null !== Qk && void 0 !== Qk ? Qk : Tk, Ak = (0, Yk.useRef)(null);
      return (0, Yk.useEffect)((() => {
        const kk = Ak.current;
        return () => {
          var jk;
          kk && (null !== (jk = (0, Wj.e)()[Rk]) && void 0 !== jk ? jk : Tk) === ck && (0, Wj.o)(Rk, kk.value, Tk)
        }
      }), [Rk, Tk, ck]), (0, lk.jsxs)(yk.b, {
        level: 3,
        surface: "panel",
        className: "ControlRow QuickChatPhraseRow",
        "data-replay-mask-input": !0,
        children: [(0, lk.jsx)(Mj.d, {
          domRef: Ak,
          className: "QuickChatPhraseInput",
          defaultValue: ck,
          maxLength: yR.ed,
          ariaLabel: wk("quickChat:phraseNumber", {
            number: jk
          }),
          onEnter: () => {
            var kk;
            null === (kk = Ak.current) || void 0 === kk || kk.blur()
          },
          onBlur: () => {
            var kk;
            const jk = Ak.current;
            jk && ((0, Wj.o)(Rk, jk.value, Tk), jk.value = null !== (kk = (0, Wj.e)()[Rk]) && void 0 !== kk ? kk : Tk)
          }
        }, ck), (0, lk.jsx)(Uk._, {
          className: "QuickChatPhraseReset",
          disabled: void 0 === Qk,
          ariaLabel: wk("quickChat:resetPhrase", {
            number: jk
          }),
          onClick: () => {
            (0, Wj.k)(Rk)
          },
          children: (0, lk.jsx)(Xk.e, {
            name: "rotate-left"
          })
        })]
      })
    }
    var jr = jk(6825);

    function rr() {
      const {
        t: kk
      } = (0, rk.D)(), {
        isTouchScreen: Rk,
        clientEscMenuOptions: jk,
        gameState: wk
      } = (0, Ak.p)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), Tk = (0, Lk.i)("ezBridging"), ck = (0, Lk.i)("ezTowering"), yk = "inGame" !== wk || !0 === Tk, Dk = "inGame" !== wk || !0 === ck, [, bk] = (0, Yk.useReducer)((kk => kk + 1), 0), Ik = (0, Bk.e)(), [dk, Sk] = (0, Yk.useState)(jr.i);
      return (0, lk.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [Ik && (0, lk.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, lk.jsx)("div", {
            children: kk("controller:settingsControlsNote")
          }), (0, lk.jsx)(Uk._, {
            onClick: () => {
              Ak.c.set({
                openSettingsCategory: "controller"
              })
            },
            children: kk("controller:settingsOpenController")
          })]
        }), (0, Ck.isTouchscreen)() && !(0, Ck.isMobile)() && (0, lk.jsx)(Gk.d, {
          label: kk("settingsMenu:useTouchControls"),
          checked: dk,
          onClick: kk => {
            (0, jr.e)(kk), Sk(kk)
          }
        }), Rk && (0, lk.jsx)(ej, {}), "mouseOnly" !== (0, Ek.b)() && (0, lk.jsx)(Gk.g, {
          name: kk("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: jk.touchscreenSensitivity,
          onChange: kk => {
            Ak.c.setClientEscMenuOptions({
              touchscreenSensitivity: kk
            })
          }
        }), !(0, Ck.isMobile)() && (0, lk.jsx)(Gk.g, {
          name: kk("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: jk.mouseSensitivity,
          onChange: kk => {
            Ak.c.setClientEscMenuOptions({
              mouseSensitivity: kk
            })
          }
        }), (0, lk.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [yk && (0, lk.jsx)(Gk.d, {
            label: kk("settingsMenu:ezBridging"),
            checked: jk.ezBridging,
            onClick: kk => {
              Ak.c.setClientEscMenuOptions({
                ezBridging: kk
              })
            },
            circleInfoText: kk("settingsMenu:ezBridgingInfo")
          }), Dk && (0, lk.jsx)(Gk.d, {
            label: kk("settingsMenu:ezTowering"),
            checked: jk.ezTowering,
            onClick: kk => {
              Ak.c.setClientEscMenuOptions({
                ezTowering: kk
              })
            },
            circleInfoText: kk("settingsMenu:ezToweringInfo")
          }), (0, lk.jsx)(Gk.d, {
            label: kk("settingsMenu:disableBunnyHopping"),
            checked: jk.disableBunnyHopping,
            onClick: kk => {
              Ak.c.setClientEscMenuOptions({
                disableBunnyHopping: kk
              })
            }
          }), (0, lk.jsx)(Gk.d, {
            label: kk("settingsMenu:crouchToggle"),
            checked: jk.crouchIsToggle,
            onClick: kk => {
              Ak.c.setClientEscMenuOptions({
                crouchIsToggle: kk
              })
            },
            circleInfoText: kk("settingsMenu:crouchToggleInfo")
          }), (0, lk.jsx)(Gk.d, {
            label: kk("settingsMenu:hideUiToggle"),
            checked: jk.hideUiIsToggle,
            onClick: kk => {
              Ak.c.setClientEscMenuOptions({
                hideUiIsToggle: kk
              })
            },
            circleInfoText: kk("settingsMenu:hideUiToggleInfo")
          })]
        }), (Rk || Ik) && (0, lk.jsx)(kr, {}), !(0, Ck.isMobile)() && (0, lk.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, lk.jsx)("div", {
            className: "SliderText",
            children: kk("settingsMenu:keyBindings")
          }), Qk.h.map((Rk => (0, lk.jsx)(Yr, {
            title: kk(Rk.name.translationKey, Rk.name.params),
            defaultOpen: Qk.i.has(Rk.id),
            children: Rk.actions.map((kk => (0, lk.jsx)(Qr, {
              noaAction: kk,
              forceUpdate: bk,
              clashesWith: Rk.clashesWith,
              showPadGlyph: Ik
            }, kk)))
          }, Rk.name.translationKey))), (0, lk.jsx)(Uk.T, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, Qk.E)(), bk()
            },
            children: kk("controls:resetBindings")
          })]
        })]
      })
    }

    function Yr(kk) {
      let {
        title: Rk,
        defaultOpen: jk,
        children: rk
      } = kk;
      const [Qk, wk] = (0, Yk.useState)(jk);
      return (0, lk.jsxs)("div", {
        className: ck()("ControlsSection", {
          Collapsed: !Qk
        }),
        children: [(0, lk.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            wk(!Qk)
          },
          children: [(0, lk.jsx)("div", {
            className: "ControlsSectionTitle",
            children: Rk
          }), (0, lk.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), Qk && (0, lk.jsx)("div", {
          className: "ControlsSectionRows",
          children: rk
        })]
      })
    }

    function Qr(kk) {
      let {
        noaAction: Rk,
        forceUpdate: jk,
        clashesWith: Tk,
        showPadGlyph: Ak
      } = kk;
      const {
        t: Ck
      } = (0, rk.D)(), Ek = (0, bk.e)(Rk), [Gk, Lk] = (0, Yk.useState)(!1), [Bk, Ik] = (0, Yk.useState)("controls:clickToEnterNewBinding"), [dk, Sk] = (0, Yk.useState)(null), [qk, nk] = (0, Yk.useState)(null), Kk = (0, Yk.useRef)(null);
      (0, Yk.useEffect)((() => {
        Gk && Kk.current && Kk.current.focus()
      }), [Gk]);
      const ak = Qk.x[Rk].filter((kk => wk.h[kk]));
      let pk = null;
      const zk = [],
        Fk = Tk.flatMap((kk => {
          var Rk, jk;
          return null !== (Rk = null === (jk = Qk.h.find((Rk => Rk.id === kk))) || void 0 === jk ? void 0 : jk.actions) && void 0 !== Rk ? Rk : []
        }));
      for (const rk of Fk) {
        if (rk === Rk) continue;
        const kk = Qk.x[rk];
        for (const Rk of kk) ak.includes(Rk) && zk.push(Ck(Qk.A[rk].translationKey, Qk.A[rk].params))
      }
      zk.length > 0 && (pk = Ck("controls:sharedBindingsWarning") + " ", pk += zk.join(", "));
      const Hk = () => {
          Lk(!1), Sk(null), Ik("controls:clickToEnterNewBinding"), nk(null)
        },
        Zk = () => "BindingInput_" + Rk;
      return (0, lk.jsxs)(yk.b, {
        level: 3,
        surface: "panel",
        className: ck()("ControlRow", {
          WarningBorder: null !== pk
        }),
        children: [(0, lk.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, lk.jsxs)("div", {
            className: "ControlName",
            children: [Ck(Qk.A[Rk].translationKey, Qk.A[Rk].params), Ak && Ek && (0, lk.jsx)(Dk.e, {
              glyph: Ek,
              className: "ControlPadGlyph"
            })]
          }), (0, lk.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, lk.jsxs)("div", {
              className: "ControlBindingsList",
              children: [ak.map((kk => (0, lk.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, lk.jsx)("div", {
                  children: (0, Qk.n)(kk)
                }), (0, lk.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const rk = (0, Qk.B)(Rk, kk);
                    rk.isError() ? nk(rk.asError().message) : nk(null), jk()
                  },
                  children: "\xd7"
                })]
              }, kk))), !Gk && (0, lk.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                onClick: () => {
                  Lk(!0), nk(null)
                },
                children: (0, lk.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), Gk && (0, lk.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, lk.jsxs)("div", {
                className: "InputContainer",
                children: [(0, lk.jsx)("div", {
                  className: "InputOverlay",
                  children: dk ? (0, Qk.n)(dk) : (0, lk.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: Ck(Bk)
                  })
                }), (0, lk.jsx)("input", {
                  ref: Kk,
                  id: Zk(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: kk => {
                    if ("Escape" === kk.code) return Hk(), kk.preventDefault(), void kk.stopPropagation();
                    const Rk = kk.code;
                    wk.c.includes(Rk) ? (nk(null), Sk(Rk)) : (nk("controls:keyIsReserved"), Sk(null)), kk.preventDefault(), kk.stopPropagation()
                  },
                  onMouseDown: kk => {
                    const Rk = "Mouse" + (kk.button + 1);
                    document.activeElement && document.activeElement.id === Zk() ? wk.c.includes(Rk) ? (nk(null), Sk(Rk)) : (nk("controls:keyIsReserved"), Sk(null)) : Ik("controls:enterNewBinding"), kk.stopPropagation()
                  },
                  onBlur: () => {
                    Ik("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, lk.jsx)(Uk.d, {
                onPointerDown: kk => {
                  kk.preventDefault()
                },
                onClick: () => {
                  (0, Qk.e)(Rk, dk), jk(), Hk()
                },
                className: "ControlBindingAddButton",
                disabled: null === dk,
                children: Ck("general:add")
              }), (0, lk.jsx)("div", {
                className: "ControlBindingAddCancel",
                onClick: () => {
                  Hk()
                },
                children: "\xd7"
              })]
            }), qk && (0, lk.jsx)("div", {
              className: "ControlBindingError",
              children: Ck(qk)
            })]
          })]
        }), pk && (0, lk.jsx)("div", {
          className: "ControlRowWarning",
          children: pk
        })]
      })
    }
  },
  12798: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => wk
    });
    var rk = jk(76),
      Yk = jk(1867),
      Qk = jk(1413);
    const wk = (0, rk.forwardRef)((function(kk, Rk) {
      let {
        icon: jk,
        title: rk,
        sub: wk,
        expanded: Tk,
        onClick: ck
      } = kk;
      return (0, Qk.jsxs)("button", {
        ref: Rk,
        type: "button",
        className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
        "aria-expanded": Tk,
        onClick: ck,
        children: [(0, Qk.jsx)(Yk.e, {
          name: jk,
          className: "FeaturedSettingsEntryIcon"
        }), (0, Qk.jsxs)("span", {
          className: "FeaturedSettingsEntryText",
          children: [(0, Qk.jsx)("span", {
            className: "FeaturedSettingsEntryTitle",
            children: rk
          }), (0, Qk.jsx)("span", {
            className: "FeaturedSettingsEntrySub",
            children: wk
          })]
        }), (0, Qk.jsx)("span", {
          className: "FeaturedSettingsEntryChevron",
          children: "\u25be"
        })]
      })
    }))
  },
  12874: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => wk
    });
    var rk = jk(1383),
      Yk = jk.n(rk),
      Qk = jk(1413);

    function wk(kk) {
      let {
        label: Rk,
        value: jk,
        swatches: rk,
        customLabel: wk,
        onChange: Tk
      } = kk;
      const ck = !rk.some((kk => kk.colour === jk));
      return (0, Qk.jsxs)("div", {
        className: "SettingBox SettingsColourRow",
        children: [(0, Qk.jsx)("div", {
          className: "SliderText",
          children: Rk
        }), (0, Qk.jsxs)("div", {
          className: "SettingsSwatches",
          role: "radiogroup",
          "aria-label": Rk,
          children: [rk.map((kk => (0, Qk.jsx)("button", {
            type: "button",
            role: "radio",
            "aria-checked": kk.colour === jk,
            "aria-label": kk.label,
            "data-pad-focusable": !0,
            className: Yk()("SettingsSwatch", {
              Selected: kk.colour === jk
            }),
            style: {
              background: kk.colour
            },
            onClick: () => {
              Tk(kk.colour)
            }
          }, kk.colour))), (0, Qk.jsx)("label", {
            className: Yk()("SettingsSwatch SettingsSwatchCustom", {
              Selected: ck
            }),
            style: ck ? {
              background: jk
            } : void 0,
            title: wk,
            "data-pad-focusable": !0,
            children: (0, Qk.jsx)("input", {
              type: "color",
              "aria-label": wk,
              value: jk,
              onChange: kk => {
                Tk(kk.target.value)
              }
            })
          })]
        })]
      })
    }
  },
  10170: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => bk,
      f: () => qk,
      g: () => Bk,
      k: () => Sk
    });
    var rk = jk(76),
      Yk = jk(10174),
      Qk = jk(6816),
      wk = jk(1842),
      Tk = jk(5055),
      ck = jk(1383),
      yk = jk.n(ck),
      Uk = jk(21),
      Ak = jk(2194),
      Ck = jk(1828),
      Ek = jk(2375),
      Gk = jk(10164),
      Lk = jk(10195),
      Dk = jk(1413);

    function bk(kk) {
      let {
        label: Rk,
        onClick: jk,
        checked: rk,
        circleInfoText: Yk,
        className: Tk,
        disabled: ck,
        note: Uk
      } = kk;
      return (0, Dk.jsxs)("div", {
        "aria-disabled": ck || void 0,
        "data-pad-focusable": !0,
        className: yk()("SettingBox CheckboxContainer", {
          [Tk]: Tk,
          SettingBoxDisabled: ck
        }),
        onClick: () => {
          ck || jk(!rk)
        },
        children: [(0, Dk.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, Dk.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, Dk.jsx)(Qk.c, {
              className: "SettingsCheckbox",
              checked: rk,
              disabled: ck,
              onChange: () => {}
            })
          }), (0, Dk.jsxs)("div", {
            className: "CheckboxText",
            children: [Rk, Yk && (0, Dk.jsx)("span", {
              onClick: kk => kk.stopPropagation(),
              children: (0, Dk.jsx)(wk.b, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: Yk
              })
            })]
          })]
        }), Uk && (0, Dk.jsx)("div", {
          className: "SettingNote",
          children: Uk
        })]
      })
    }

    function Bk(kk) {
      let {
        name: Rk,
        onChange: jk,
        min: Yk,
        max: Qk,
        step: Tk,
        initValue: ck,
        circleInfoText: Uk,
        format: Ak,
        formatLabel: Ck = Ak,
        className: Ek,
        padStep: Gk,
        disabled: Lk = !1,
        selectableMax: bk,
        cappedNote: Bk,
        cappedNoteOnPush: Ik = !1,
        note: dk,
        onChangeComplete: Sk,
        labelAction: qk
      } = kk;
      const [nk, Kk] = (0, rk.useState)(ck), ak = (0, rk.useRef)(ck), [pk, zk] = (0, rk.useState)(!1);
      (0, rk.useEffect)((() => {
        ck !== ak.current && zk(!1), ak.current = ck, Kk(ck)
      }), [ck]), (0, rk.useEffect)((() => {
        zk(!1)
      }), [bk]);
      const Fk = void 0 !== bk && bk < Qk,
        Hk = Fk ? {
          "--slider-selectable": (bk - Yk) / (Qk - Yk)
        } : void 0,
        Zk = Fk && Bk && (!Ik || pk) ? Bk : dk,
        tk = (0, Dk.jsxs)("div", {
          className: "SliderText",
          children: [`${Rk}: ${Ck?Ck(nk):nk}`, Uk && (0, Dk.jsx)(wk.b, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Uk
          })]
        });
      return (0, Dk.jsxs)("div", {
        className: yk()("SettingBox SettingsSliderDiv", {
          [Ek]: Ek,
          SettingBoxDisabled: Lk,
          SliderCapped: Fk
        }),
        style: Hk,
        children: [void 0 === qk && tk, void 0 !== qk && (0, Dk.jsxs)("div", {
          className: "SliderHeader",
          children: [tk, qk]
        }), (0, Dk.jsx)("div", {
          className: "SliderDiv",
          children: (0, Dk.jsx)(lk, {
            value: nk,
            min: Yk,
            max: Qk,
            step: Tk,
            onChange: kk => {
              if (Fk && kk > bk && zk(!0), Fk && kk >= bk && nk === bk) return;
              const Rk = Fk ? Math.min(kk, bk) : kk;
              Fk && Rk < bk && zk(!1), ak.current = Rk, Kk(Rk), jk(Rk)
            },
            onChangeComplete: Sk && (() => {
              Sk(ak.current)
            }),
            format: Ak,
            padStep: Gk,
            disabled: Lk
          })
        }), Zk && (0, Dk.jsx)("div", {
          className: "SettingNote",
          children: Zk
        })]
      })
    }
    const Ik = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function dk(kk) {
      var Rk;
      return (null !== (Rk = String(kk).split(".")[1]) && void 0 !== Rk ? Rk : "").length
    }

    function lk(kk) {
      let {
        value: Rk,
        min: jk,
        max: Qk,
        step: wk,
        onChange: Tk,
        orientation: ck,
        reverse: yk,
        setIsChanging: Uk,
        tooltip: Ak,
        labels: Ck,
        handleLabel: Ek,
        format: bk,
        onChangeStart: Bk,
        onChangeComplete: lk,
        padStep: Sk,
        disabled: qk = !1
      } = kk;
      const nk = (0, rk.useRef)(null),
        Kk = (0, rk.useRef)(null);
      (0, rk.useLayoutEffect)((() => {
        var kk, Rk, jk;
        const rk = null !== (kk = null === (Rk = nk.current) || void 0 === Rk ? void 0 : Rk.querySelector(".rangeslider")) && void 0 !== kk ? kk : null;
        null === rk || void 0 === rk || rk.setAttribute("data-pad-slider", ""), null === rk || void 0 === rk || rk.setAttribute("data-pad-focusable", ""), null === rk || void 0 === rk || null === (jk = rk.querySelector(".rangeslider__handle")) || void 0 === jk || jk.setAttribute("data-pad-slider-handle", ""), Kk.current = rk
      }), []), (0, rk.useLayoutEffect)((() => {
        var kk, Rk;
        qk ? null === (kk = Kk.current) || void 0 === kk || kk.setAttribute("aria-disabled", "true") : null === (Rk = Kk.current) || void 0 === Rk || Rk.removeAttribute("aria-disabled")
      }), [qk]);
      const ak = Math.max(dk(wk), dk(jk)),
        pk = kk => {
          if (kk >= Qk) return Qk;
          if (kk <= jk) return jk;
          const Rk = Number((Math.round((kk - jk) / wk) * wk + jk).toFixed(ak));
          return Math.min(Qk, Math.max(jk, Rk))
        },
        zk = (0, rk.useRef)(lk);
      zk.current = lk, (0, rk.useEffect)((() => {
        const kk = nk.current;
        if (!kk) return;
        const Rk = kk => {
          var Rk;
          Ik.has(kk.key) && (null === (Rk = zk.current) || void 0 === Rk || Rk.call(zk))
        };
        return kk.addEventListener("keyup", Rk), () => {
          kk.removeEventListener("keyup", Rk)
        }
      }), []);
      const Fk = (0, rk.useRef)(null),
        Hk = (0, rk.useRef)((() => {}));
      Hk.current = () => {
        null === Uk || void 0 === Uk || Uk(!1), null === lk || void 0 === lk || lk()
      }, (0, rk.useLayoutEffect)((() => {
        const kk = Fk.current,
          Rk = nk.current;
        let jk = !1;
        const rk = () => {
            kk.state.active && kk.handleEnd()
          },
          Yk = kk => {
            jk = Array.from(kk.touches).some((kk => kk.target instanceof Node && Rk.contains(kk.target))), "touchcancel" !== kk.type || jk || rk()
          },
          Qk = () => {
            jk || document.hasFocus() || rk()
          },
          wk = kk => {
            jk || kk.buttons !== 1 << [0, 2, 1][kk.button] || rk()
          };
        return Rk.addEventListener("touchstart", Yk, !0), Rk.addEventListener("touchend", Yk, !0), Rk.addEventListener("touchcancel", Yk, !0), window.addEventListener("blur", Qk), document.addEventListener("mousedown", wk, !0), () => {
          Rk.removeEventListener("touchstart", Yk, !0), Rk.removeEventListener("touchend", Yk, !0), Rk.removeEventListener("touchcancel", Yk, !0), window.removeEventListener("blur", Qk), document.removeEventListener("mousedown", wk, !0), document.removeEventListener("mousemove", kk.handleDrag), document.removeEventListener("mouseup", kk.handleEnd), kk.state.active && Hk.current()
        }
      }), []);
      const Zk = (0, rk.useRef)(!1);
      return (0, Gk.c)(Kk, {
        adjust: kk => {
          if (qk) return;
          const rk = null !== Sk && void 0 !== Sk ? Sk : Math.max(wk, Math.round((Qk - jk) / 20 / wk) * wk),
            Yk = pk(Rk + kk * rk * (yk ? -1 : 1));
          Yk !== Rk && (null === Bk || void 0 === Bk || Bk(), Tk(Yk), null === lk || void 0 === lk || lk())
        },
        setFraction: kk => {
          if (qk) return;
          const rk = pk(jk + (yk ? 1 - kk : kk) * (Qk - jk));
          rk !== Rk && (Zk.current || (Zk.current = !0, null === Bk || void 0 === Bk || Bk()), Tk(rk))
        },
        endDrag: () => {
          Zk.current && (Zk.current = !1, null === lk || void 0 === lk || lk())
        }
      }), (0, Dk.jsx)("div", {
        ref: nk,
        style: {
          display: "contents"
        },
        ...Lk.d,
        children: (0, Dk.jsx)(Yk.b, {
          ref: Fk,
          value: Rk,
          min: jk,
          max: Qk,
          step: wk,
          onChange: (kk, Rk) => {
            if ("keydown" !== Rk.type) {
              if ("mousemove" === Rk.type && 0 === Rk.buttons) return void Fk.current.handleEnd();
              if (Fk.current.state.limit <= 0) return
            }
            Tk(pk(kk))
          },
          orientation: ck,
          reverse: yk,
          tooltip: Ak,
          labels: Ck,
          handleLabel: Ek,
          format: bk,
          onChangeStart: () => {
            null === Bk || void 0 === Bk || Bk(), null === Uk || void 0 === Uk || Uk(!0)
          },
          onChangeComplete: () => {
            Hk.current()
          }
        })
      })
    }
    async function Sk() {
      const kk = Ck.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: "",
        unlockPointerKey: "reloadToApplyPopup",
        padStartsOn: "inGame" !== Uk.c.get("gameState") || (0, Ak.w)() ? "confirm" : "cancel"
      });
      !0 === await kk.getResult() && (0, Ek.reloadBloxd)()
    }

    function qk(kk) {
      let {
        label: Rk,
        options: jk,
        value: rk,
        onChange: Yk,
        circleInfoText: Qk
      } = kk;
      return (0, Dk.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, Dk.jsxs)("div", {
          className: "SliderText",
          children: [Rk, Qk && (0, Dk.jsx)(wk.b, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Qk
          })]
        }), (0, Dk.jsx)(Tk.c, {
          ariaLabel: Rk,
          options: jk,
          value: rk,
          onChange: Yk
        })]
      })
    }
  },
  12531: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => bk,
      c: () => Dk,
      d: () => Uk,
      g: () => Bk,
      i: () => Ik,
      m: () => Ck
    });
    var rk = jk(2293),
      Yk = jk(2378);
    const Qk = kk => kk >= 56320 && kk <= 57343,
      wk = kk => kk >= 55296 && kk <= 56319,
      Tk = (kk, Rk) => Rk >= 2 && Qk(kk.charCodeAt(Rk - 1)) && wk(kk.charCodeAt(Rk - 2)) ? Rk - 2 : Math.max(0, Rk - 1),
      ck = (kk, Rk) => {
        let jk;
        var rk, Yk;
        return jk = kk.start !== kk.end ? Rk < 0 ? kk.start : kk.end : Rk < 0 ? Tk(kk.value, kk.start) : (rk = kk.value, (Yk = kk.start) + 1 < rk.length && wk(rk.charCodeAt(Yk)) && Qk(rk.charCodeAt(Yk + 1)) ? Yk + 2 : Math.min(rk.length, Yk + 1)), {
          value: kk.value,
          start: jk,
          end: jk
        }
      },
      yk = ["text", "search", "url", "email", "tel", "password", "number"],
      Uk = kk => !(!(0, Yk.f)(kk) || kk.isContentEditable || kk.hasAttribute("data-pad-no-osk")) && (kk instanceof HTMLTextAreaElement || kk instanceof HTMLInputElement && yk.includes(kk.type)),
      Ak = kk => null !== kk.selectionStart,
      Ck = kk => {
        var Rk, jk;
        const {
          value: rk
        } = kk;
        return {
          value: rk,
          start: null !== (Rk = kk.selectionStart) && void 0 !== Rk ? Rk : rk.length,
          end: null !== (jk = kk.selectionEnd) && void 0 !== jk ? jk : rk.length
        }
      },
      Ek = (kk, Rk, jk) => {
        if (kk.readOnly) return;
        const Yk = kk instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(Yk, "value").set.call(kk, Rk.value), Ak(kk) && kk.setSelectionRange(Rk.start, Rk.end), (0, rk.f)(kk, new InputEvent("input", {
          bubbles: !0,
          inputType: jk
        }))
      };
    let Gk = !1;
    const Lk = (kk, Rk) => !!document.execCommand(kk, !1, Rk) || (Gk || (Gk = !0, console.warn(`execCommand("${kk}") failed; the on-screen keyboard is setting the value directly`)), !1),
      Dk = (kk, Rk) => {
        Lk("insertText", Rk) || Ek(kk, function(kk, Rk) {
          let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
          const rk = kk.value.slice(0, kk.start),
            Yk = kk.value.slice(kk.end);
          let Qk = jk < 0 ? Rk.length : Math.max(0, jk - rk.length - Yk.length);
          Qk > 0 && Qk < Rk.length && wk(Rk.charCodeAt(Qk - 1)) && Qk--;
          const Tk = Rk.slice(0, Qk),
            ck = rk.length + Tk.length;
          return {
            value: rk + Tk + Yk,
            start: ck,
            end: ck
          }
        }(Ck(kk), Rk, kk.maxLength), "insertText")
      },
      bk = kk => {
        Lk("delete") || Ek(kk, (kk => {
          const Rk = kk.start === kk.end ? Tk(kk.value, kk.start) : kk.start;
          return {
            value: kk.value.slice(0, Rk) + kk.value.slice(kk.end),
            start: Rk,
            end: Rk
          }
        })(Ck(kk)), "deleteContentBackward")
      },
      Bk = (kk, Rk) => {
        if (!Ak(kk)) return;
        const jk = ck(Ck(kk), Rk);
        kk.setSelectionRange(jk.start, jk.end)
      },
      Ik = kk => {
        Ak(kk) && 0 === kk.selectionStart && 0 === kk.selectionEnd && kk.setSelectionRange(kk.value.length, kk.value.length)
      }
  },
  12764: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => ck,
      f: () => Qk,
      h: () => wk,
      i: () => Yk,
      m: () => Tk
    });
    var rk = jk(2640);
    const Yk = "controllerPadShopOpen",
      Qk = kk => rk.r.includes(kk),
      wk = kk => Object.values(kk).some((kk => !1 !== kk.canBuy && !kk.isRewardedAd)),
      Tk = (kk, Rk, jk) => {
        var rk, Yk, wk, Tk;
        const ck = kk.filter((kk => !Qk(kk))),
          yk = null !== Rk && kk.includes(Rk) ? Rk : null;
        return null !== yk && !Qk(yk) && jk(yk) ? yk : null !== (rk = null !== (Yk = null !== (wk = null !== (Tk = ck.find(jk)) && void 0 !== Tk ? Tk : ck[0]) && void 0 !== wk ? wk : yk) && void 0 !== Yk ? Yk : kk[0]) && void 0 !== rk ? rk : null
      },
      ck = kk => kk.userInput || kk.isRewardedAd || "boolean" === typeof kk.isSelected ? null : JSON.stringify([kk.image, kk.cost, kk.currency, kk.amount, kk.customTitle, kk.buyButtonText, kk.description, kk.canBuy])
  },
  12776: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => yk,
      e: () => Uk
    });
    var rk = jk(76),
      Yk = jk(1963),
      Qk = jk(2602),
      wk = jk(1907),
      Tk = jk(1939),
      ck = jk(1413);
    const yk = () => {
        const kk = (0, wk.p)();
        if ((0, rk.useEffect)((() => {
            (0, wk.h)()
          }), []), !kk) return null;
        const {
          ControllerCategory: Rk
        } = kk;
        return (0, ck.jsx)(Tk.c, {
          children: (0, ck.jsx)(Rk, {})
        })
      },
      Uk = () => {
        var kk;
        const Rk = (0, wk.p)(),
          [, jk] = (0, rk.useReducer)((kk => kk + 1), 0);
        return (0, Yk.e)(Qk.b, jk), null !== (kk = null === Rk || void 0 === Rk ? void 0 : Rk.hasActivePad()) && void 0 !== kk && kk
      }
  },
  12515: (kk, Rk, jk) => {
    jk.d(Rk, {
      A: () => yk,
      D: () => ak,
      G: () => Sk,
      J: () => qk,
      M: () => Dk,
      Q: () => ck,
      S: () => Uk,
      c: () => bk,
      f: () => Kk,
      g: () => lk,
      i: () => dk,
      k: () => Gk,
      n: () => Lk,
      p: () => Ck,
      t: () => Ek,
      x: () => nk
    });
    var rk = jk(29),
      Yk = jk(2293),
      Qk = jk(12524),
      wk = jk(12531),
      Tk = jk(3168);
    const ck = kk => (0, wk.d)(kk),
      yk = kk => {
        const Rk = kk.getBoundingClientRect();
        return {
          x: Rk.left + Rk.width / 2,
          y: Rk.top + Rk.height / 2
        }
      },
      Uk = (kk, Rk, jk) => ({
        bubbles: !0,
        cancelable: !0,
        composed: !0,
        view: window,
        clientX: kk.x,
        clientY: kk.y,
        screenX: kk.x,
        screenY: kk.y,
        button: Rk,
        buttons: jk,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: !0
      }),
      Ak = (kk, Rk) => {
        (0, Yk.f)(kk, Rk)
      },
      Ck = function(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const rk = 0 === jk ? 1 : 2;
        Ak(kk, new PointerEvent("pointerdown", Uk(Rk, jk, rk))), Ak(kk, new MouseEvent("mousedown", Uk(Rk, jk, rk)))
      },
      Ek = function(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        Ak(kk, new PointerEvent("pointerup", Uk(Rk, jk, 0))), Ak(kk, new MouseEvent("mouseup", Uk(Rk, jk, 0)))
      },
      Gk = function(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        Ck(kk, Rk, jk), Ek(kk, Rk, jk), Ak(kk, 0 === jk ? new MouseEvent("click", Uk(Rk, 0, 0)) : new MouseEvent("contextmenu", Uk(Rk, 2, 0)))
      },
      Lk = function(kk, Rk, jk) {
        let {
          leaveBelow: rk = null,
          enterBelow: Yk = null
        } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        if (kk !== Rk) {
          if (null !== kk && void 0 !== kk && kk.isConnected) {
            const Yk = {
              ...Uk(jk, 0, 0),
              relatedTarget: Rk
            };
            Ak(kk, new PointerEvent("pointerout", Yk)), Ak(kk, new MouseEvent("mouseout", Yk));
            const Qk = kk => !!Rk && kk.contains(Rk) || !!rk && kk.contains(rk);
            for (let Rk = kk; Rk && !Qk(Rk); Rk = Rk.parentElement) Ak(Rk, new PointerEvent("pointerleave", {
              ...Yk,
              bubbles: !1
            })), Ak(Rk, new MouseEvent("mouseleave", {
              ...Yk,
              bubbles: !1
            }))
          }
          if (Rk) {
            const rk = {
              ...Uk(jk, 0, 0),
              relatedTarget: kk
            };
            Ak(Rk, new PointerEvent("pointerover", rk)), Ak(Rk, new MouseEvent("mouseover", rk));
            const Qk = [],
              wk = Rk => !(null === kk || void 0 === kk || !kk.isConnected) && Rk.contains(kk) || !!Yk && Rk.contains(Yk);
            for (let kk = Rk; kk && !wk(kk); kk = kk.parentElement) Qk.push(kk);
            for (const kk of Qk.reverse()) Ak(kk, new PointerEvent("pointerenter", {
              ...rk,
              bubbles: !1
            })), Ak(kk, new MouseEvent("mouseenter", {
              ...rk,
              bubbles: !1
            }));
            Ak(Rk, new PointerEvent("pointermove", Uk(jk, 0, 0))), Ak(Rk, new MouseEvent("mousemove", Uk(jk, 0, 0)))
          }
        } else Rk && (Ak(Rk, new PointerEvent("pointermove", Uk(jk, 0, 0))), Ak(Rk, new MouseEvent("mousemove", Uk(jk, 0, 0))))
      },
      Dk = kk => {
        rk.l.EA(Qk.i, kk)
      },
      bk = kk => {
        if (ck(kk)) return void Dk(kk);
        const Rk = kk.hasAttribute("data-pad-focusable") ? kk.querySelector("a[href]") : null,
          jk = null !== Rk && void 0 !== Rk ? Rk : kk;
        Gk(jk, yk(jk))
      },
      Bk = ".Dropdown-root.is-open",
      Ik = kk => {
        const Rk = kk.querySelector(".Dropdown-control");
        return bk(Rk), Rk
      },
      dk = kk => {
        var Rk;
        const jk = null !== (Rk = kk.closest(Bk)) && void 0 !== Rk ? Rk : kk.querySelector(Bk);
        return jk ? Ik(jk) : null
      },
      lk = kk => {
        for (const Rk of document.querySelectorAll(Bk)) Rk.contains(kk) || Ik(Rk)
      },
      Sk = kk => null !== kk.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
      qk = kk => {
        const Rk = kk ? document.elementFromPoint(kk.x, kk.y) : null;
        return !(null === Rk || void 0 === Rk || !Rk.closest("[data-pad-repeat]"))
      },
      nk = kk => {
        var Rk;
        return null !== (Rk = [...kk.querySelectorAll("[data-pad-back]")].find(Tk.v)) && void 0 !== Rk ? Rk : null
      },
      Kk = kk => {
        const Rk = nk(kk);
        return !!Rk && (bk(Rk), !0)
      },
      ak = kk => {
        var Rk, jk, rk, Yk;
        return null !== (Rk = null !== (jk = null !== (rk = kk.getAttribute("data-pad-key")) && void 0 !== rk ? rk : kk.getAttribute("href")) && void 0 !== jk ? jk : null === (Yk = kk.querySelector("a[href]")) || void 0 === Yk ? void 0 : Yk.getAttribute("href")) && void 0 !== Rk ? Rk : null
      }
  },
  10164: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Qk,
      c: () => wk
    });
    var rk = jk(76);
    const Yk = new WeakMap,
      Qk = kk => {
        var Rk;
        const jk = kk.closest("[data-pad-slider]");
        return jk && null !== (Rk = Yk.get(jk)) && void 0 !== Rk ? Rk : null
      },
      wk = (kk, Rk) => {
        const jk = (0, rk.useRef)(Rk);
        jk.current = Rk, (0, rk.useEffect)((() => {
          if (kk.current) return ((kk, Rk) => (Yk.set(kk, Rk), () => {
            Yk.get(kk) === Rk && Yk.delete(kk)
          }))(kk.current, {
            adjust: kk => {
              jk.current.adjust(kk)
            },
            setFraction: kk => {
              jk.current.setFraction(kk)
            },
            endDrag: () => {
              jk.current.endDrag()
            }
          })
        }), [kk])
      }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);